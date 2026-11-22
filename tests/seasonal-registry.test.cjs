const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')
const React = require('react')
const { renderToStaticMarkup } = require('react-dom/server')

const root = path.join(__dirname, '..')
const cache = new Map()

/** Load a project module, resolving "@/..." imports to the real files (no mocks needed: decor is pure). */
function load(file) {
  if (cache.has(file)) return cache.get(file).exports
  const module = { exports: {} }
  cache.set(file, module)
  const { outputText } = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022, jsx: ts.JsxEmit.ReactJSX } })
  new Function('require', 'module', 'exports', outputText)(spec => {
    if (spec === 'react' || spec === 'react/jsx-runtime') return require(spec)
    if (!spec.startsWith('@/')) throw new Error(`Unexpected import ${spec} in ${path.relative(root, file)}`)
    const base = path.join(root, spec.slice(2))
    const resolved = ['.tsx', '.ts'].map(ext => base + ext).find(candidate => fs.existsSync(candidate))
    if (!resolved) throw new Error(`Cannot resolve ${spec}`)
    return load(resolved)
  }, module, module.exports)
  return module.exports
}

const { seasonalDecorFor } = load(path.join(root, 'components/site/seasonal/registry.ts'))
const PIECES = ['Hero', 'Greeting', 'SectionTopper', 'StepArt', 'MenuTag', 'LabelMark', 'HeadingRule', 'PhotoDecor', 'PageArt', 'BannerArt', 'FooterScene', 'FooterWish', 'HeaderAccent', 'LogoMark', 'Atmosphere']
const DESIGNED = ['christmas', 'new_year']

test('templates without a design keep the generic look', () => {
  assert.equal(seasonalDecorFor(null), null)
  assert.equal(seasonalDecorFor(undefined), null)
  for (const key of ['khmer_new_year', 'chinese_new_year', 'water_festival']) if (!DESIGNED.includes(key)) assert.equal(seasonalDecorFor(key), null, key)
})

for (const key of DESIGNED) {
  test(`${key}: supplies every decoration piece, rendering deterministic, mostly hidden markup`, () => {
    const decor = seasonalDecorFor(key)
    assert(decor, `${key} is registered`)
    assert.deepEqual(Object.keys(decor).sort(), [...PIECES].sort())
    const props = { Greeting: { lang: 'en' }, FooterWish: { lang: 'km' }, StepArt: { index: 1 }, MenuTag: { index: 2 }, PageArt: { scene: 'about' } }
    for (const piece of PIECES) {
      const render = () => renderToStaticMarkup(React.createElement(decor[piece], props[piece] ?? {}))
      const html = render()
      assert.equal(render(), html, `${key}.${piece} must render the same markup every time (hydration-safe)`)
      assert.doesNotMatch(html, /NaN|undefined|Infinity|<a |<button/, `${key}.${piece}`)
      if (!['Greeting', 'FooterWish'].includes(piece) && html) assert.match(html, /aria-hidden="true"/, `${key}.${piece} is decorative`)
    }
    for (const scene of ['about', 'contact', 'map']) assert.notEqual(renderToStaticMarkup(React.createElement(decor.PageArt, { scene })), '', `${key} has art for ${scene}`)
  })
}
