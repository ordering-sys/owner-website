const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const React = require('react')

function load(file, mocks = {}) {
  const { outputText } = ts.transpileModule(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), {
    fileName: file, compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX },
  })
  const loaded = { exports: {} }
  new Function('require', 'module', 'exports', outputText)(name => {
    if (name === 'react/jsx-runtime') return require('react/jsx-runtime')
    if (!(name in mocks)) throw new Error(`Unexpected import: ${name}`)
    return mocks[name]
  }, loaded, loaded.exports)
  return loaded.exports
}
const routes = load('lib/public-routes.ts')

test('owner homepage always opens ordering and retains existing QR credentials', async () => {
  assert.equal(routes.orderEntryHref({}), '/order')
  const table = 'តុ 1 & 2', token = 'abc+/?#&='
  const url = new URL(routes.orderEntryHref({ table, token }), 'https://orders.example')
  assert.equal(url.pathname, '/order')
  assert.equal(url.searchParams.get('table'), table)
  assert.equal(url.searchParams.get('token'), token)
  assert.equal(routes.orderEntryHref({ token: ['one', 'two'], next: 'https://other.example' }), '/order?token=one')
  const Page = load('app/(site)/page.tsx', {
    'next/navigation': { redirect: destination => { throw new Error(`REDIRECT ${destination}`) } },
    '@/lib/public-routes': routes,
  }).default
  await assert.rejects(() => Page({ searchParams: Promise.resolve({}) }), /REDIRECT \/order$/)
})

test('owner website always mounts restaurant verification and the shop layout', () => {
  const Layout = load('app/(site)/layout.tsx', {
    react: React,
    ...Object.fromEntries(['TableLocationGate', 'TableCartProvider', 'SiteFooter', 'SiteHeader', 'MobileBottomNav', 'RestaurantProvider'].map(name => [`@/components/site/${name}`, { [name]: name }])),
  }).default
  const result = Layout({ children: 'Shop content' })
  assert.equal(result.type, React.Suspense)
  assert.equal(result.props.children.type, 'RestaurantProvider')
})
