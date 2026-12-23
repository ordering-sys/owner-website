const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')

const source = ts.transpileModule(fs.readFileSync(path.join(__dirname, '../lib/site-host.ts'), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText

function load(host, shops = [], dbError = null) {
  const exports = {}
  const db = { from: table => {
    assert.equal(table, 'platform_restaurants')
    const filters = {}
    return { select() { return this }, eq(key, value) { filters[key] = value; return this },
      maybeSingle: async () => ({ data: dbError ? null : shops.find(shop => Object.entries(filters).every(([key, value]) => shop[key] === value)) ?? null, error: dbError }) }
  } }
  new Function('require', 'exports', 'process', source)(name => {
    if (name === 'server-only') return {}
    if (name === 'next/headers') return { headers: async () => new Headers(host ? { host } : {}) }
    if (name === '@/lib/supabase/admin') return { createAdminClient: () => db }
    throw new Error(`Unexpected import: ${name}`)
  }, exports, { env: { NEXT_PUBLIC_SITE_URL: 'https://shop.boktou.com', SHOP_SUBDOMAIN_ROOT: 'shop.boktou.com' } })
  return exports
}

test('shared platform hosts serve every shop', async () => {
  for (const host of ['shop.boktou.com', 'SHOP.boktou.com', 'localhost:3003', 'owner-site-abc.vercel.app']) {
    assert.equal(await load(host).hostRestaurantId(), null, host)
  }
})

test('custom domains serve only their own shop', async () => {
  const shops = [{ id: 'r1', public_custom_domain: 'kopihouse.com' }]
  assert.equal(await load('kopihouse.com', shops).hostRestaurantId(), 'r1')
  assert.equal(await load('KopiHouse.com.', shops).hostRestaurantId(), 'r1')
  await assert.rejects(() => load('unknown.com', shops).hostRestaurantId(), { name: 'UnknownSiteError' })
})

test('free addresses stop working once removed', async () => {
  const shop = { id: 'r1', public_subdomain: 'kopihouse' }
  assert.equal(await load('kopihouse.shop.boktou.com', [shop]).hostRestaurantId(), 'r1')
  await assert.rejects(() => load('a.kopihouse.shop.boktou.com', [shop]).hostRestaurantId(), { name: 'UnknownSiteError' })
  shop.public_subdomain = null
  await assert.rejects(() => load('kopihouse.shop.boktou.com', [shop]).hostRestaurantId(), { name: 'UnknownSiteError' })
})

test('a database failure is not reported as an unknown address', async () => {
  await assert.rejects(() => load('kopihouse.com', [], { message: 'down' }).hostRestaurantId(), { message: 'Site lookup failed' })
})
