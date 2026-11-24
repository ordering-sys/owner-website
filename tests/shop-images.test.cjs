const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')

const { outputText } = ts.transpileModule(fs.readFileSync(path.join(__dirname, '../lib/shop-images.ts'), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } })
const mod = { exports: {} }
new Function('module', 'exports', outputText)(mod, mod.exports)
const { safeImageUrl, customHeroImages } = mod.exports

test('only public HTTPS image links are rendered', () => {
  assert.equal(safeImageUrl('https://pub-abc.r2.dev/shop-images/a/b.png'), 'https://pub-abc.r2.dev/shop-images/a/b.png')
  assert.equal(safeImageUrl('  https://cdn.example.com/x.webp  '), 'https://cdn.example.com/x.webp')
  const rejected = ['http://pub-abc.r2.dev/x.png', 'javascript:alert(1)', 'data:image/png;base64,AAAA', '//pub-abc.r2.dev/x.png', '/images/x.png', 'https://user:pass@host/x.png', '', '   ', null, undefined, 42, `https://a.dev/${'x'.repeat(2100)}`]
  for (const value of rejected) assert.equal(safeImageUrl(value), null, String(value).slice(0, 40))
})

test('hero images keep order and drop blanks and duplicates', () => {
  assert.deepEqual(customHeroImages(null, null), [])
  assert.deepEqual(customHeroImages('https://a/1.png', null), ['https://a/1.png'])
  assert.deepEqual(customHeroImages(null, 'https://a/2.png'), ['https://a/2.png'])
  assert.deepEqual(customHeroImages('https://a/1.png', 'https://a/2.png'), ['https://a/1.png', 'https://a/2.png'])
  assert.deepEqual(customHeroImages('https://a/1.png', 'https://a/1.png'), ['https://a/1.png'])
})
