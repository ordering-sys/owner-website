const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')

const source = fs.readFileSync(path.join(__dirname, '../lib/seasonal-template.ts'), 'utf8')
const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } })
const loaded = { exports: {} }
new Function('require', 'module', 'exports', outputText)(require, loaded, loaded.exports)
const { activeSeasonalTemplate, seasonalTemplateKeys } = loaded.exports

test('each locked template can run indefinitely until reset', () => {
  for (const key of seasonalTemplateKeys) assert.equal(activeSeasonalTemplate(key, null, null, Date.now()), key)
  assert.equal(activeSeasonalTemplate(null, null, null, Date.now()), null)
})

test('scheduled template appears only between its start and end, then returns to normal', () => {
  const start = '2027-04-01T00:00:00.000Z'
  const end = '2027-04-10T00:00:00.000Z'
  assert.equal(activeSeasonalTemplate('khmer_new_year', start, end, Date.parse(start) - 1), null)
  assert.equal(activeSeasonalTemplate('khmer_new_year', start, end, Date.parse(start)), 'khmer_new_year')
  assert.equal(activeSeasonalTemplate('khmer_new_year', start, end, Date.parse(end) - 1), 'khmer_new_year')
  assert.equal(activeSeasonalTemplate('khmer_new_year', start, end, Date.parse(end)), null)
  assert.equal(activeSeasonalTemplate('water_festival', start, null, Date.parse(start)), null)
  assert.equal(activeSeasonalTemplate('invalid', null, null, Date.parse(start)), null)
})
