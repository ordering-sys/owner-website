const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')

const file = path.join(__dirname, '..', 'components/site/seasonal/zodiac-year.ts')
const { outputText } = ts.transpileModule(fs.readFileSync(file, 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } })
const zodiac = {}
new Function('module', 'exports', outputText)({ exports: zodiac }, zodiac)

test('zodiac animals follow the twelve-year cycle', () => {
  assert.equal(zodiac.zodiacAnimals.length, 12)
  assert.equal(zodiac.zodiacFor(2020).en, 'Rat')
  assert.equal(zodiac.zodiacFor(2024).en, 'Dragon')
  assert.equal(zodiac.zodiacFor(2026).en, 'Horse')
  assert.equal(zodiac.zodiacFor(2027).en, 'Goat')
  assert.equal(zodiac.zodiacFor(2027).km, 'មមែ')
  assert.equal(zodiac.zodiacFor(2027).hanzi, '羊')
  assert.equal(zodiac.zodiacFor(2031).en, 'Pig')
  assert.equal(zodiac.zodiacFor(2032).en, 'Rat')
  assert.equal(zodiac.zodiacFor(1900).en, 'Rat')
})

test('Khmer New Year: Buddhist Era and Khmer digits', () => {
  assert.equal(zodiac.buddhistEraFor(2027), 2571)
  assert.equal(zodiac.khmerDigits(2571), '២៥៧១')
  assert.equal(zodiac.khmerDigits('BE 2027'), 'BE ២០២៧')
})

test('the template greets the coming lunar year from July onwards', () => {
  assert.equal(zodiac.celebratedLunarYear(new Date(2026, 11, 20)), 2027) // a December preview
  assert.equal(zodiac.celebratedLunarYear(new Date(2027, 0, 25)), 2027) // the run-up in January
  assert.equal(zodiac.celebratedLunarYear(new Date(2027, 1, 6)), 2027) // New Year's Day, 6 Feb 2027
  assert.equal(zodiac.celebratedLunarYear(new Date(2027, 5, 30)), 2027)
  assert.equal(zodiac.celebratedLunarYear(new Date(2027, 6, 1)), 2028)
})
