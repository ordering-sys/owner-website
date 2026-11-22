const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')

function loadThemeBoot() {
  const source = fs.readFileSync(path.join(__dirname, '..', 'lib/theme-boot.ts'), 'utf8')
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } })
  const module = { exports: {} }
  new Function('module', 'exports', outputText)(module, module.exports)
  return module.exports
}

/** Run the inline head script against a fake browser and return the theme it put on <html>. */
function runBootScript({ saved, prefersDark, storageThrows = false }) {
  const { THEME_BOOT_SCRIPT } = loadThemeBoot()
  const attributes = {}
  const window = { matchMedia: query => ({ matches: query === '(prefers-color-scheme: dark)' && prefersDark }) }
  const localStorage = { getItem: () => { if (storageThrows) throw new Error('blocked'); return saved ?? null } }
  const document = { documentElement: { setAttribute: (name, value) => { attributes[name] = value } } }
  new Function('window', 'localStorage', 'document', THEME_BOOT_SCRIPT)(window, localStorage, document)
  return attributes['data-theme']
}

test('theme boot script applies the saved theme before first paint', () => {
  assert.equal(runBootScript({ saved: 'light', prefersDark: true }), 'light')
  assert.equal(runBootScript({ saved: 'dark', prefersDark: false }), 'dark')
})

test('theme boot script falls back to the system theme for missing, invalid or blocked storage', () => {
  assert.equal(runBootScript({ saved: null, prefersDark: false }), 'light')
  assert.equal(runBootScript({ saved: 'purple', prefersDark: true }), 'dark')
  assert.equal(runBootScript({ storageThrows: true, prefersDark: false }), 'light')
})

test('the root layout runs the theme boot script in <head>', () => {
  const layout = fs.readFileSync(path.join(__dirname, '..', 'app/layout.tsx'), 'utf8')
  assert.match(layout, /<head>[\s\S]*dangerouslySetInnerHTML=\{\{ __html: THEME_BOOT_SCRIPT \}\}[\s\S]*<\/head>/)
  assert.match(layout, /suppressHydrationWarning/)
})
