const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')

function load(relative, dependencies = {}) {
  const filename = path.join(__dirname, '..', relative)
  const code = ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 },
  }).outputText
  const module = { exports: {} }
  new Function('require', 'module', 'exports', code)(name => {
    if (name === '@/lib/rate-limit' && !(name in dependencies)) return { allow: () => true, clientIp: async () => 'test', limits: {}, RATE_LIMITED_MESSAGE: 'rate limited' }
    if (name in dependencies) return dependencies[name]
    throw new Error(`Unexpected import: ${name}`)
  }, module, module.exports)
  return module.exports
}

const location = load('lib/location.ts')
const table = { id: 'table-id', restaurant_id: 'restaurant-a', number: 'T1', active: true, latitude: 11.5564, longitude: 104.9282, radius_meters: 100 }
const fix = { latitude: table.latitude, longitude: table.longitude, accuracy: 20 }

function access(row = table, databaseError = null, allowedIds = [table.id]) {
  const filters = {}
  const query = {
    select: () => query,
    eq: (key, value) => { filters[key] = value; return query },
    maybeSingle: async () => ({ data: row, error: databaseError }),
  }
  // The plan's table allowance: the oldest open tables of the restaurant (this table among them).
  const allowedTables = {
    select: () => allowedTables, eq: () => allowedTables, order: () => allowedTables, limit: () => allowedTables,
    then: (resolve, reject) => Promise.resolve({ data: allowedIds.map(id => ({ id })), error: null }).then(resolve, reject),
  }
  let tableQueries = 0
  const { checkTableAccess } = load('lib/table-access.ts', {
    'server-only': {}, './location': location,
    '@/lib/supabase/admin': { createAdminClient: () => ({ rpc: () => ({ maybeSingle: async () => ({ data: { plan_name: 'Standard', table_limit: 10 }, error: null }) }), from: name => name === 'tables' ? (tableQueries++ === 0 ? query : allowedTables) : {
      select() { return this }, eq() { return this }, maybeSingle: async () => ({ data: { id: 'restaurant-a', name: 'A', status: 'active', operations_enabled: true }, error: null }),
    } }) },
  })
  return { checkTableAccess, filters }
}

test('distance handles identical points, known distance and the date line', () => {
  assert.equal(location.distanceMeters(0, 0, 0, 0), 0)
  assert.ok(Math.abs(location.distanceMeters(0, 0, 0, 1) - 111195) < 1)
  assert.ok(location.distanceMeters(0, 179.9999, 0, -179.9999) < 23)
  assert.equal(location.validCoordinates(NaN, 0), false)
  assert.equal(location.validCoordinates(91, 0), false)
})

test('allows an accurate fix inside the radius and checks table, token and active status', async () => {
  const { checkTableAccess, filters } = access()
  assert.equal((await checkTableAccess('T1', 'secret', fix)).id, table.id)
  assert.deepEqual(filters, { number: 'T1', token: 'secret', active: true })
})

test('rejects missing, invalid, rotated or inactive QR codes and database failures', async () => {
  await assert.rejects(access().checkTableAccess('', '', fix))
  await assert.rejects(access(null).checkTableAccess('T1', 'old-token', fix))
  await assert.rejects(access(table, new Error('offline')).checkTableAccess('T1', 'secret', fix))
})

test('fails closed for unconfigured tables and missing or malformed GPS', async () => {
  await assert.rejects(access({ ...table, latitude: null }).checkTableAccess('T1', 'secret', fix))
  await assert.rejects(access().checkTableAccess('T1', 'secret'))
  for (const invalid of [{ ...fix, latitude: NaN }, { ...fix, longitude: 181 }, { ...fix, accuracy: -1 }]) {
    await assert.rejects(access().checkTableAccess('T1', 'secret', invalid))
  }
})

test('rejects outside locations and inaccurate fixes without expanding the radius', async () => {
  const outside = { ...fix, latitude: fix.latitude + 0.01 }
  const distance = Math.ceil(location.distanceMeters(table.latitude, table.longitude, outside.latitude, outside.longitude)).toLocaleString('en-US')
  await assert.rejects(access().checkTableAccess('T1', 'secret', outside), error => {
    assert.match(error.message, new RegExp(`about ${distance} m from this table`))
    assert.match(error.message, /within 100 m to order/)
    return true
  })
  const farAway = { ...fix, latitude: -20 }
  const farDistance = new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(
    location.distanceMeters(table.latitude, table.longitude, farAway.latitude, farAway.longitude) / 1000,
  )
  await assert.rejects(access().checkTableAccess('T1', 'secret', farAway), error => {
    assert.match(error.message, new RegExp(`about ${farDistance} km from this table`))
    assert.match(error.message, /within 100 m to order/)
    return true
  })
  await assert.rejects(access().checkTableAccess('T1', 'secret', { ...fix, accuracy: 101 }), error => {
    assert.match(error.message, /Location accuracy is about 101 m, but this table needs 100 m or better/)
    assert.match(error.message, / \/ .*101 ម៉ែត្រ.*100 ម៉ែត្រ/, 'Khmer half carries the same numbers')
    return true
  })
  // A desktop without GPS often reports a fix that is kilometres wide.
  await assert.rejects(access().checkTableAccess('T1', 'secret', { ...fix, accuracy: 15_000 }), /accuracy is about 15 km/)
  // The check itself is unchanged: a fix exactly as precise as the radius is accepted.
  await access().checkTableAccess('T1', 'secret', { ...fix, accuracy: 100 })
})

test('guest Wi-Fi details are returned only after table access succeeds', async () => {
  let checked = 0
  const authorized = load('types/table-access-actions.ts', {
    '@/lib/table-access': { checkTableAccess: async () => { checked++; return { restaurant_id: 'restaurant-a' } } },
    '@/lib/supabase/admin': { createAdminClient: () => ({ from: () => ({ select() { return this }, eq(key, value) { assert.equal(key, 'id'); assert.equal(value, 'restaurant-a'); return this }, maybeSingle: async () => ({ data: { guest_wifi_ssid: 'Cafe Guest', guest_wifi_password: 'guest-password' }, error: null }) }) }) },
  })
  assert.deepEqual(await authorized.getGuestWifi('T1', 'secret', fix), {
    success: true, ssid: 'Cafe Guest', password: 'guest-password',
  })
  assert.equal(checked, 1)

  let secretReads = 0
  const denied = load('types/table-access-actions.ts', {
    '@/lib/table-access': { checkTableAccess: async () => { throw new Error('Invalid QR') } },
    '@/lib/supabase/admin': { createAdminClient: () => { secretReads++; throw new Error('Must not read secrets') } },
  })
  assert.equal((await denied.getGuestWifi('T1', 'invalid', fix)).success, false)
  assert.equal(secretReads, 0)
})

test('refuses a table beyond the plan allowance after a downgrade', async () => {
  await assert.rejects(access(table, null, ['older-table']).checkTableAccess('T1', 'secret', fix), /not taking orders right now/)
})
