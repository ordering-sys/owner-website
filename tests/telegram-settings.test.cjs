const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const crypto = require('node:crypto')
const http = require('node:http')
const ts = require('typescript')

function load(file, mocks, globals = {}) {
  const source = fs.readFileSync(file, 'utf8')
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } })
  const exports = {}
  new Function('require', 'exports', ...Object.keys(globals), outputText)(name => {
    // Pure helper with no imports: tests use the real one unless they mock it.
    if (name === '@/lib/category' && !(name in mocks)) return load('lib/category.ts')
    if (!(name in mocks)) throw new Error(`Unexpected import: ${name}`)
    return mocks[name]
  }, exports, ...Object.values(globals))
  return exports
}

test('owner alerts use admin-encrypted settings with tenant isolation, pause, and failure handling', async () => {
  const env = { TELEGRAM_ENCRYPTION_KEY: 'shared-test-secret', TELEGRAM_BOT_TOKEN: 'legacy-bot', TELEGRAM_CHAT_ID: 'global-chat' }
  const admin = load(path.join(__dirname, '../../admin-dashboard/lib/telegram-settings.ts'), {
    'server-only': {}, 'node:crypto': crypto, '@/lib/supabase/admin': {},
    '@/lib/i18n': { LocalizedError: class LocalizedError extends Error { constructor(text) { super(text.en); this.text = text } } },
  }, { process: { env } })
  const records = {
    a: { token_encrypted: admin.encryptTelegramToken('bot-a-token', 'a'), chat_id: 'chat-a', enabled: true },
    b: { token_encrypted: admin.encryptTelegramToken('bot-b-token', 'b'), chat_id: 'chat-b', enabled: true },
  }
  let databaseError = null, httpStatus = 200, apiOk = true
  const reads = [], sent = [], logs = []
  const server = http.createServer(async (req, res) => {
    let body = ''; for await (const chunk of req) body += chunk
    sent.push({ url: req.url, payload: JSON.parse(body) })
    res.writeHead(httpStatus, { 'Content-Type': 'application/json' })
    res.end(JSON.stringify({ ok: apiOk, description: 'upstream-body-with-sensitive-details' }))
  })
  await new Promise(resolve => server.listen(0, '127.0.0.1', resolve))
  try {
    const origin = `http://127.0.0.1:${server.address().port}`
    const db = { from(table) {
      let id
      return {
        select() { return this }, eq(key, value) { assert.equal(key, table === 'platform_restaurants' ? 'id' : 'restaurant_id'); id = value; return this },
        async maybeSingle() { reads.push({ table, id }); return table === 'restaurant_telegram_settings'
          ? { data: databaseError ? null : records[id] ?? null, error: databaseError }
          : { data: { telegram_chat_id: `legacy-${id}` }, error: null } },
      }
    } }
    const telegram = load(path.join(__dirname, '../lib/telegram.ts'), {
      'server-only': {}, 'node:crypto': crypto,
      '@/lib/server-secret': { serverSecret: name => env[name] },
      '@/lib/supabase/admin': { createAdminClient: () => db },
    }, { fetch: (url, init) => fetch(origin + new URL(url).pathname, init), console: { error: (...args) => logs.push(args.join(' ')), warn() {} } })
    assert.equal(await telegram.sendRestaurantTelegram('a', 'A new order'), true)
    assert.equal(sent.at(-1).url, '/botbot-a-token/sendMessage')
    assert.equal(sent.at(-1).payload.chat_id, 'chat-a')
    assert.equal(await telegram.sendRestaurantTelegram('b', 'B waiter request'), true)
    assert.equal(sent.at(-1).url, '/botbot-b-token/sendMessage')
    assert.equal(sent.at(-1).payload.chat_id, 'chat-b')
    records.a.enabled = false
    const count = sent.length
    assert.equal(await telegram.sendRestaurantTelegram('a', 'Paused'), false)
    assert.equal(sent.length, count, 'pause never falls back to legacy bot')
    records.a.enabled = true
    env.TELEGRAM_ENCRYPTION_KEY = 'wrong-key'
    assert.equal(await telegram.sendRestaurantTelegram('a', 'Wrong key'), false)
    assert.equal(sent.length, count)
    env.TELEGRAM_ENCRYPTION_KEY = 'shared-test-secret'
    const original = records.a.token_encrypted
    records.a.token_encrypted = records.b.token_encrypted
    assert.equal(await telegram.sendRestaurantTelegram('a', 'Forged ciphertext'), false)
    assert.equal(sent.length, count, 'restaurant-bound ciphertext cannot be swapped')
    records.a.token_encrypted = original
    for (const code of ['42501', 'PGRST000']) {
      databaseError = { code }
      const before = reads.length
      assert.equal(await telegram.sendRestaurantTelegram('a', 'Unavailable'), false)
      assert.equal(reads.length, before + 1, 'configuration failures do not read legacy destinations')
    }
    for (const code of ['42P01', 'PGRST205']) {
      databaseError = { code }
      assert.equal(await telegram.sendRestaurantTelegram('a', 'Legacy migration pending'), true)
      assert.equal(sent.at(-1).payload.chat_id, 'legacy-a')
    }
    databaseError = null
    assert.equal(await telegram.sendRestaurantTelegram('new-shop', 'Legacy connection'), true)
    assert.equal(sent.at(-1).payload.chat_id, 'legacy-new-shop')
    for (const status of [401, 403, 429, 500]) {
      httpStatus = status
      assert.equal(await telegram.sendRestaurantTelegram('a', 'Delivery failure'), false)
    }
    httpStatus = 200; apiOk = false
    assert.equal(await telegram.sendRestaurantTelegram('a', 'API rejection'), false)
    assert(!JSON.stringify(logs).includes('bot-a-token'))
    assert(!JSON.stringify(logs).includes('upstream-body-with-sensitive-details'))
    assert(!sent.some(call => call.payload.chat_id === 'global-chat'))
  } finally { await new Promise(resolve => server.close(resolve)) }
})
