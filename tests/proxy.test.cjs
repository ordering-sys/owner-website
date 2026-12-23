const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')

const source = ts.transpileModule(fs.readFileSync(path.join(__dirname, '../proxy.ts'), 'utf8'), {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 },
}).outputText
class UnknownSiteError extends Error {}

function run(hostRestaurantId) {
  const exports = {}
  new Function('require', 'exports', 'console', source)(name => {
    if (name === 'next/server') return { NextResponse: { next: () => 'next', rewrite: (url, init) => ({ path: url.pathname, status: init.status }) } }
    if (name === './lib/site-host') return { hostRestaurantId, UnknownSiteError }
    throw new Error(`Unexpected import: ${name}`)
  }, exports, { error() {} })
  return exports.proxy({ url: 'https://kopihouse.shop.boktou.com/order' })
}

test('only an address no shop uses gets a 404', async () => {
  assert.equal(await run(async () => null), 'next')
  assert.equal(await run(async () => 'r1'), 'next')
  assert.deepEqual(await run(async () => { throw new UnknownSiteError() }), { path: '/_not-found', status: 404 })
  assert.equal(await run(async () => { throw new Error('Site lookup failed') }), 'next')
})
