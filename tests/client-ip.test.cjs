const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')

const source = ts.transpileModule(fs.readFileSync(path.join(__dirname, '../lib/rate-limit.ts'), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText

function load({ env = {}, requestHeaders = {}, rpc } = {}) {
  const exports = {}
  new Function('require', 'exports', 'process', source)(name => {
    if (name === 'server-only') return {}
    if (name === 'node:crypto') return require('node:crypto')
    if (name === 'next/headers') return { headers: async () => new Headers(requestHeaders) }
    if (name === '@/lib/supabase/admin') return { createAdminClient: () => ({ rpc }) }
    throw new Error(`Unexpected import: ${name}`)
  }, exports, { env })
  return exports
}

const clientIp = (env, requestHeaders) => load({ env, requestHeaders }).clientIp()

test('on Vercel, a client-sent cf-connecting-ip cannot replace the platform IP', async () => {
  assert.equal(await clientIp({ VERCEL: '1' }, { 'cf-connecting-ip': '6.6.6.6', 'x-real-ip': '1.1.1.1' }), '1.1.1.1')
  assert.equal(await clientIp({ VERCEL: '1' }, { 'x-vercel-forwarded-for': '2.2.2.2, 9.9.9.9', 'x-real-ip': '1.1.1.1' }), '2.2.2.2')
})

test('self-hosted apps trust only the configured proxy header', async () => {
  assert.equal(await clientIp({ TRUSTED_IP_HEADER: 'CF-Connecting-IP' }, { 'cf-connecting-ip': '3.3.3.3', 'x-real-ip': '1.1.1.1' }), '3.3.3.3')
  assert.equal(await clientIp({ TRUSTED_IP_HEADER: 'cf-connecting-ip' }, { 'x-real-ip': '1.1.1.1' }), 'unknown')
  assert.equal(await clientIp({}, { 'cf-connecting-ip': '6.6.6.6' }), 'unknown')
})

test('limits are counted in the shared database with hashed keys', async () => {
  const calls = []
  const limiter = load({ rpc: async (name, args) => { calls.push({ name, args }); return { data: false, error: null } } })
  assert.equal(await limiter.allow([{ key: 'order:ip:1.2.3.4', limit: 6, windowMs: 60000 }]), false)
  assert.equal(calls[0].name, 'guest_rate_limit_allow')
  assert.match(calls[0].args.p_keys[0], /^[0-9a-f]{64}$/)
  assert(!calls[0].args.p_keys[0].includes('1.2.3.4'), 'client IPs are never stored')
  assert.deepEqual([calls[0].args.p_limits, calls[0].args.p_window_ms], [[6], [60000]])
})

test('falls back to per-instance memory when the shared counters are unavailable', async () => {
  const limiter = load({ rpc: async () => ({ data: null, error: { code: 'PGRST202' } }) })
  const warn = console.warn
  console.warn = () => {}
  try {
    const rule = [{ key: 'fallback', limit: 2, windowMs: 60000 }]
    assert.deepEqual([await limiter.allow(rule), await limiter.allow(rule), await limiter.allow(rule)], [true, true, false])
  } finally { console.warn = warn }
})
