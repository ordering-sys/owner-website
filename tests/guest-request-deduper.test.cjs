const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')

const source = fs.readFileSync(path.join(__dirname, '../lib/dedupe-guest-request.ts'), 'utf8')
const { outputText } = ts.transpileModule(source, {
  compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
})
const moduleValue = { exports: {} }
new Function('module', 'exports', outputText)(moduleValue, moduleValue.exports)
const { dedupeGuestRequest } = moduleValue.exports

test('shares only concurrent requests for the same action and table QR', async () => {
  let calls = 0
  let finish
  const load = () => { calls++; return new Promise(resolve => { finish = resolve }) }
  const first = dedupeGuestRequest('visit:["T1","secret"]', load)
  const duplicate = dedupeGuestRequest('visit:["T1","secret"]', load)
  assert.equal(first, duplicate)
  await Promise.resolve()
  assert.equal(calls, 1)

  const otherAction = dedupeGuestRequest('menu:["T1","secret"]', async () => 'menu')
  assert.equal(await otherAction, 'menu')
  finish('visit')
  assert.equal(await first, 'visit')
  assert.equal(await dedupeGuestRequest('visit:["T1","secret"]', async () => 'fresh'), 'fresh')
})

test('a failed request can be retried', async () => {
  await assert.rejects(dedupeGuestRequest('visit:failure', async () => { throw new Error('offline') }), /offline/)
  assert.equal(await dedupeGuestRequest('visit:failure', async () => 'online'), 'online')
})
