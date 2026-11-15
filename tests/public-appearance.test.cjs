const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')

const source = fs.readFileSync(path.join(__dirname, '../lib/public-appearance.ts'), 'utf8')
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } })
const moduleUnderTest = { exports: {} }
new Function('require', 'module', 'exports', outputText)(require, moduleUnderTest, moduleUnderTest.exports)
const { readableAccent, publicAppearanceStyle } = moduleUnderTest.exports

function luminance(color) {
  const channels = [1, 3, 5].map(index => parseInt(color.slice(index, index + 2), 16) / 255)
    .map(value => value <= 0.04045 ? value / 12.92 : ((value + 0.055) / 1.055) ** 2.4)
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2]
}

test('custom accent remains readable in light and dark themes', () => {
  for (const color of ['#000000', '#ffffff', '#ff0000', '#00ff00', '#0000ff', '#777777']) {
    const dark = readableAccent(color, 'dark')
    const light = readableAccent(color, 'light')
    assert.ok(luminance(dark) >= 0.35, `${color} is too dark in dark mode`)
    assert.ok(luminance(light) <= 0.19, `${color} is too light in light mode`)
    const darkStyle = publicAppearanceStyle(color, '#336699', 'dark')
    const lightStyle = publicAppearanceStyle(color, '#336699', 'light')
    assert.match(darkStyle['--glass-tint'], /16%/)
    assert.match(lightStyle['--glass-tint'], /10%/)
  }
  assert.deepEqual(publicAppearanceStyle('not a color', null, 'dark'), {})
})
