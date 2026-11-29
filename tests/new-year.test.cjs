const test = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')

function loadCelebration() {
  const source = fs.readFileSync(path.join(__dirname, '..', 'components/site/new-year/celebration.ts'), 'utf8')
  const { outputText } = ts.transpileModule(source, { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2022 } })
  const module = { exports: {} }
  new Function('module', 'exports', outputText)(module, module.exports)
  return module.exports
}

const { celebrationYear, countdownTo, isCelebrationWeek } = loadCelebration()
// Local-time dates, exactly as a guest's browser would see them.
const at = (y, m, d, h = 0, min = 0, s = 0) => new Date(y, m - 1, d, h, min, s)

test('the celebrated year switches at the start of July', () => {
  assert.equal(celebrationYear(at(2026, 11, 23)), 2027, 'late November counts down to next year')
  assert.equal(celebrationYear(at(2026, 12, 31, 23, 59, 59)), 2027)
  assert.equal(celebrationYear(at(2027, 1, 1, 0, 0, 0)), 2027, 'on the day itself')
  assert.equal(celebrationYear(at(2027, 6, 30, 23, 59)), 2027, 'still celebrating 2027 until July')
  assert.equal(celebrationYear(at(2027, 7, 1)), 2028)
})

test('countdown measures to local midnight on January 1 and stops once it arrives', () => {
  assert.deepEqual(countdownTo(at(2026, 12, 31, 23, 59, 30)), { days: 0, hours: 0, minutes: 0, seconds: 30 })
  assert.deepEqual(countdownTo(at(2026, 12, 30, 22, 15, 0)), { days: 1, hours: 1, minutes: 45, seconds: 0 })
  assert.equal(countdownTo(at(2027, 1, 1, 0, 0, 0)), null, 'midnight itself shows the greeting, not 0s')
  assert.equal(countdownTo(at(2027, 3, 14)), null, 'after New Year there is nothing to count down')
  const november = countdownTo(at(2026, 11, 23, 12, 0, 0))
  assert.equal(november.days, 38)
  assert.equal(november.hours, 12)
})

test('New Year art uses no icon library and stays deterministic', () => {
  const dir = path.join(__dirname, '..', 'components/site/new-year')
  for (const file of fs.readdirSync(dir)) {
    const source = fs.readFileSync(path.join(dir, file), 'utf8')
    assert.doesNotMatch(source, /lucide-react|react-icons|@heroicons/, file)
    assert.doesNotMatch(source, /Math\.random/, `${file} must stay deterministic`)
  }
})

test('the fireworks finale runs from New Year midnight through January 7', () => {
  assert.equal(isCelebrationWeek(at(2026, 12, 31, 23, 59, 59)), false, 'not before midnight')
  assert.equal(isCelebrationWeek(at(2027, 1, 1, 0, 0, 0)), true, 'starts at midnight')
  assert.equal(isCelebrationWeek(at(2027, 1, 7, 23, 59)), true)
  assert.equal(isCelebrationWeek(at(2027, 1, 8, 0, 0)), false, 'ends after the first week')
  assert.equal(isCelebrationWeek(at(2026, 11, 23)), false)
})
