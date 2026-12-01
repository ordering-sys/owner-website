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
    // Lazy pieces are recorded, not loaded: the registry test checks the wiring, the art is tested directly.
    if (spec === 'next/dynamic') return { default: loader => ({ lazy: true, loader }) }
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
const DESIGNED = ['christmas', 'new_year', 'water_festival', 'chinese_new_year', 'khmer_new_year', 'pchum_ben', 'angkor_wat']
// The eager decor objects behind each template's lazy entry.
const DECOR = {
  christmas: () => load(path.join(root, 'components/site/christmas/ChristmasDecor.tsx')).christmasDecor,
  new_year: () => load(path.join(root, 'components/site/new-year/NewYearDecor.tsx')).newYearDecor,
  water_festival: () => load(path.join(root, 'components/site/water-festival/WaterDecor.tsx')).waterFestivalDecor,
  chinese_new_year: () => load(path.join(root, 'components/site/chinese-new-year/LunarDecor.tsx')).chineseNewYearDecor,
  khmer_new_year: () => load(path.join(root, 'components/site/khmer-new-year/SongkranDecor.tsx')).khmerNewYearDecor,
  pchum_ben: () => load(path.join(root, 'components/site/pchum-ben/PchumDecor.tsx')).pchumBenDecor,
  angkor_wat: () => load(path.join(root, 'components/site/angkor-wat/AngkorDecor.tsx')).angkorWatDecor,
}

test('designed templates are registered lazily, one chunk per template', () => {
  for (const key of DESIGNED) {
    const entry = seasonalDecorFor(key)
    assert(entry, `${key} is registered`)
    assert.deepEqual(Object.keys(entry).sort(), [...PIECES].sort(), `${key} registers every piece`)
    for (const piece of PIECES) {
      assert.equal(entry[piece].piece.lazy, true, `${key}.${piece} is code-split`)
      // Each piece has its own Suspense boundary, so loading one ornament never blanks the whole page.
      assert.equal(entry[piece]({}).type, React.Suspense, `${key}.${piece} suspends locally`)
    }
  }
  for (const [file, module] of [['christmas/lazy.ts', 'christmas/ChristmasDecor'], ['new-year/lazy.ts', 'new-year/NewYearDecor'], ['water-festival/lazy.ts', 'water-festival/WaterDecor'], ['chinese-new-year/lazy.ts', 'chinese-new-year/LunarDecor'], ['khmer-new-year/lazy.ts', 'khmer-new-year/SongkranDecor'], ['pchum-ben/lazy.ts', 'pchum-ben/PchumDecor'], ['angkor-wat/lazy.ts', 'angkor-wat/AngkorDecor']]) {
    const source = fs.readFileSync(path.join(root, 'components/site', file), 'utf8')
    assert.equal(source.match(new RegExp(`import\\('@/components/site/${module}'\\)`, 'g')).length, PIECES.length, `${file} names its chunk literally for every piece`)
  }
})

test('templates without a design keep the generic look', () => {
  assert.equal(seasonalDecorFor(null), null)
  assert.equal(seasonalDecorFor(undefined), null)
  for (const key of ['khmer_new_year', 'chinese_new_year', 'water_festival']) if (!DESIGNED.includes(key)) assert.equal(seasonalDecorFor(key), null, key)
})

for (const key of DESIGNED) {
  test(`${key}: supplies every decoration piece, rendering deterministic, mostly hidden markup`, () => {
    const decor = DECOR[key]()
    assert(decor, `${key} has a decor object`)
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
