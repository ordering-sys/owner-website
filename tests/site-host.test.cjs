const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')

const source = ts.transpileModule(fs.readFileSync(path.join(__dirname, '../lib/site-host.ts'), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText

function load(host, domains = {}) {
  const exports = {}
  const db = { from: () => {
    const filters = {}
    return { select() { return this }, eq(key, value) { filters[key] = value; return this },
      maybeSingle: async () => ({ data: domains[filters.hostname] && filters.status === 'active' && domains[filters.hostname].status === 'active' ? { restaurant_id: domains[filters.hostname].restaurant_id } : null, error: null }) }
  } }
  new Function('require', 'exports', 'process', source)(name => {
    if (name === 'server-only') return {}
    if (name === 'next/headers') return { headers: async () => new Headers(host ? { host } : {}) }
    if (name === '@/lib/supabase/admin') return { createAdminClient: () => db }
    throw new Error(`Unexpected import: ${name}`)
  }, exports, { env: { NEXT_PUBLIC_SITE_URL: 'https://shop.boktou.com' } })
  return exports
}

test('shared platform hosts serve every shop', async () => {
  for (const host of ['shop.boktou.com', 'SHOP.boktou.com', 'localhost:3003', 'owner-site-abc.vercel.app']) {
    assert.equal(await load(host).hostRestaurantId(), null, host)
  }
})

test('custom domains serve only their own shop, and only once active', async () => {
  const domains = { 'kopihouse.com': { restaurant_id: 'r1', status: 'active' }, 'pending.com': { restaurant_id: 'r2', status: 'pending' } }
  assert.equal(await load('kopihouse.com', domains).hostRestaurantId(), 'r1')
  assert.equal(await load('KopiHouse.com.', domains).hostRestaurantId(), 'r1')
  await assert.rejects(() => load('pending.com', domains).hostRestaurantId())
  await assert.rejects(() => load('unknown.com', domains).hostRestaurantId())
})
