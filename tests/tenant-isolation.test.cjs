const { test } = require('node:test')
const assert = require('node:assert/strict')
const fs = require('node:fs')
const path = require('node:path')
const ts = require('typescript')

function load(file, mocks = {}, globals = {}) {
  const { outputText } = ts.transpileModule(fs.readFileSync(path.join(__dirname, '..', file), 'utf8'), { compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020 } })
  const module = { exports: {} }
  new Function('require', 'module', 'exports', ...Object.keys(globals), outputText)(name => {
    // Pure helper with no imports: tests use the real one unless they mock it.
    if (name === '@/lib/category' && !(name in mocks)) return load('lib/category.ts')
    if (name === '@/lib/rate-limit' && !(name in mocks)) return { allow: () => true, clientIp: async () => 'test', limits: {}, RATE_LIMITED_MESSAGE: 'rate limited' }
    if (!(name in mocks)) throw new Error(`Unexpected import: ${name}`)
    return mocks[name]
  }, module, module.exports, ...Object.values(globals))
  return module.exports
}

const idA = '11111111-1111-4111-8111-111111111111'
const idB = '22222222-2222-4222-8222-222222222222'
const idOld = '33333333-3333-4333-8333-333333333333'
const fix = { latitude: 11.5, longitude: 104.9, accuracy: 10 }

function fixture() {
  const restaurants = [
    { id: 'a', name: 'Restaurant A', status: 'active', operations_enabled: true, public_description: 'A description', public_email: 'public-a@example.com', contact_email: 'private-owner-a@example.com', telegram_chat_id: 'chat-a', guest_wifi_ssid: 'A Wi-Fi', guest_wifi_password: 'a-secret' },
    { id: 'b', name: 'Restaurant B', status: 'active', operations_enabled: true, public_description: 'B description', public_email: 'public-b@example.com', telegram_chat_id: 'chat-b', guest_wifi_ssid: 'B Wi-Fi', guest_wifi_password: 'b-secret' },
  ]
  const rows = {
    restaurant_telegram_settings: [],
    platform_restaurants: restaurants,
    tables: ['a', 'b'].map(restaurant_id => ({ id: `table-${restaurant_id}`, restaurant_id, number: 'T1', token: `token-${restaurant_id}`, active: true, latitude: fix.latitude, longitude: fix.longitude, radius_meters: 100 })),
    menu_items: ['a', 'b'].map(restaurant_id => ({ id: `item-${restaurant_id}`, restaurant_id, name_en: `${restaurant_id} tea`, name_km: 'តែ', category: 'Tea', price: restaurant_id === 'a' ? 2 : 9, available: true, sugar_levels: [], default_sugar_level: null })),
    restaurant_telegram_settings: [],
    orders: [{ id: idB, restaurant_id: 'b', table_id: 'T1', status: 'preparing', total: 9, items: [], created_at: new Date(Date.now() - 60 * 60 * 1000).toISOString(), updated_at: new Date().toISOString() },
      { id: idOld, restaurant_id: 'b', table_id: 'T1', status: 'served', total: 9, items: [], created_at: new Date(Date.now() - 25 * 60 * 60 * 1000).toISOString(), updated_at: new Date().toISOString() }],
  }
  const sent = [], wifiReads = []
  let missingSugar = false
  // Current plan per restaurant, as returned by platform_restaurant_plan (null = ended).
  const plans = { a: { plan_name: 'Standard', days_left: 20, table_limit: 10 }, b: { plan_name: 'Standard', days_left: 20, table_limit: 10 } }
  let planError = null
  const db = { rpc(name, args) {
    assert.equal(name, 'platform_restaurant_plan')
    return { maybeSingle: async () => ({ data: planError ? null : plans[args.p_restaurant_id] ?? null, error: planError }) }
  }, from(table) {
    const filters = []
    let columns = '*', inserted
    const query = {
      select(value = '*') { columns = value; return this },
      eq(key, value) { filters.push(row => row[key] === value); return this },
      gte(key, value) { filters.push(row => row[key] >= value); return this },
      in(key, values) { filters.push(row => values.includes(row[key])); return this },
      order() { return this }, limit() { return this },
      insert(value) { inserted = value; return this },
      async maybeSingle() { const result = execute(); return { ...result, data: result.data?.[0] ?? null } },
      async single() { return this.maybeSingle() },
      then(resolve, reject) { return Promise.resolve(execute()).then(resolve, reject) },
    }
    function execute() {
      if (table === 'platform_restaurants' && columns.includes('guest_wifi_password')) wifiReads.push(true)
      if (missingSugar && columns.includes('sugar_levels')) return { data: null, error: { code: '42703', message: 'sugar_levels missing' } }
      // Tables a test does not set up behave like a database before their SQL is run.
      if (!rows[table]) return { data: null, error: { code: '42P01', message: `${table} missing` } }
      let data = rows[table].filter(row => filters.every(filter => filter(row)))
      if (inserted) {
        if (rows[table].some(row => row.id === inserted.id)) return { data: null, error: { code: '23505' } }
        rows[table].push({ ...inserted }); data = [inserted]
      }
      return { data: data.map(row => columns === '*' ? { ...row } : Object.fromEntries(columns.split(',').map(key => key.trim()).map(key => [key, row[key]]))), error: null }
    }
    return query
  } }
  const database = { createAdminClient: () => db }
  const location = load('lib/location.ts')
  const access = load('lib/table-access.ts', { 'server-only': {}, '@/lib/supabase/admin': database, './location': location })
  const sugar = load('lib/sugar.ts')
  const notify = { sendRestaurantTelegram: async (tenant, message) => { sent.push({ tenant, message }); return true } }
  const actions = load('types/restaurant-actions.ts', { '@/lib/table-access': access, '@/lib/supabase/admin': database, '@/lib/sugar': sugar, '@/lib/location': location, '@/lib/shop-images': load('lib/shop-images.ts') })
  // The site loads a table page with one action; these read its two halves so each check stays focused.
  const visit = { ...actions, getRestaurantVisit: async (n, t) => (await actions.getRestaurantPage(n, t)).visit, getGuestMenu: async (n, t) => (await actions.getRestaurantPage(n, t)).menu }
  const orders = load('types/order/actions.ts', { '@/lib/table-access': access, '@/lib/supabase/admin': database, '@/lib/sugar': sugar, '@/lib/telegram': notify })
  const tracking = load('app/(site)/tracking/[id]/actions.ts', { '@/lib/table-access': access, '@/lib/supabase/admin': database, '@/lib/telegram': notify })
  const wifi = load('types/table-access-actions.ts', { '@/lib/table-access': access, '@/lib/supabase/admin': database })
  return { rows, plans, sent, wifiReads, visit, orders, tracking, wifi, access, database, setMissingSugar(value) { missingSugar = value }, setPlanError(value) { planError = value } }
}

test('same table names in different restaurants resolve by verified QR; public profiles omit private settings', async () => {
  const f = fixture()
  const a = await f.visit.getRestaurantVisit('T1', 'token-a')
  const b = await f.visit.getRestaurantVisit('T1', 'token-b')
  assert.equal(a.data.restaurant.name, 'Restaurant A')
  assert.equal(b.data.restaurant.name, 'Restaurant B')
  assert(!JSON.stringify(a).includes('private-owner'))
  assert(!JSON.stringify(a).includes('a-secret'))
  assert(!JSON.stringify(a).includes('chat-a'))
  assert((await f.visit.getRestaurantVisit('T2', 'token-a')).error)
  assert((await f.visit.getGuestMenu('', '')).error)
  assert((await f.visit.getGuestMenu('T1', 'wrong-token')).error)
  assert.deepEqual((await f.visit.getGuestMenu('T1', 'token-a')).data.map(row => row.id), ['item-a'])
  f.setMissingSugar(true)
  assert.deepEqual((await f.visit.getGuestMenu('T1', 'token-b')).data.map(row => row.id), ['item-b'], 'legacy sugar fallback retains tenant filter')
})

test('website images come from the scanned restaurant only and unsafe links fall back to defaults', async () => {
  const f = fixture()
  const [rowA, rowB] = f.rows.platform_restaurants
  Object.assign(rowA, { public_hero_image_url: 'https://pub.r2.dev/shop-images/a/hero.png', public_hero_second_image_url: 'javascript:alert(1)', public_story_image_url: null })
  Object.assign(rowB, { public_hero_image_url: 'https://pub.r2.dev/shop-images/b/hero.png', public_story_image_url: 'https://pub.r2.dev/shop-images/b/story.jpg' })
  const a = (await f.visit.getRestaurantVisit('T1', 'token-a')).data.restaurant
  const b = (await f.visit.getRestaurantVisit('T1', 'token-b')).data.restaurant
  assert.equal(a.heroImageUrl, 'https://pub.r2.dev/shop-images/a/hero.png')
  assert.equal(a.heroSecondImageUrl, null, 'non-HTTPS link is dropped')
  assert.equal(a.storyImageUrl, null)
  assert.equal(b.storyImageUrl, 'https://pub.r2.dev/shop-images/b/story.jpg')
  assert(!JSON.stringify(a).includes('/shop-images/b/'))
})

test('ended or unverifiable subscriptions stop guest ordering without revealing billing', async () => {
  const f = fixture()
  f.plans.a = null
  const visit = await f.visit.getRestaurantVisit('T1', 'token-a')
  assert(visit.error && !visit.data)
  assert(!/subscription|plan/i.test(visit.error), 'guests do not see billing details')
  assert((await f.visit.getGuestMenu('T1', 'token-a')).error)
  await assert.rejects(() => f.access.checkTableAccess('T1', 'token-a', fix), /not accepting orders/)
  assert.equal((await f.visit.getRestaurantVisit('T1', 'token-b')).data.restaurant.name, 'Restaurant B', 'other restaurants keep working')
  f.setPlanError({ code: '42883' })
  assert((await f.visit.getRestaurantVisit('T1', 'token-b')).error, 'a missing database function fails closed')
})

test('unassigned, suspended, pending, inactive, rotated and unready visits fail closed', async () => {
  for (const status of ['pending', 'suspended']) {
    const f = fixture(); f.rows.platform_restaurants[0].status = status
    assert((await f.visit.getGuestMenu('T1', 'token-a')).error)
    await assert.rejects(() => f.access.checkTableAccess('T1', 'token-a', fix))
  }
  for (const mutate of [f => { f.rows.platform_restaurants[0].operations_enabled = false }, f => { f.rows.tables[0].restaurant_id = null }, f => { f.rows.tables[0].active = false }, f => { f.rows.tables[0].token = 'rotated' }]) {
    const f = fixture(); mutate(f)
    assert((await f.visit.getRestaurantVisit('T1', 'token-a')).error)
  }
})

test('orders use server tenant and prices, reject foreign items and scope idempotency conflicts', async () => {
  const f = fixture()
  const request = { tableId: 'T1', token: 'token-a', requestId: idA, location: fix, items: [{ ...f.rows.menu_items[0], price: 0, quantity: 2 }], restaurant_id: 'b' }
  assert.equal((await f.orders.submitOrder({ ...request, items: [{ ...f.rows.menu_items[1], quantity: 1 }] })).success, false)
  const result = await f.orders.submitOrder(request)
  assert.equal(result.success, true)
  const saved = f.rows.orders.find(row => row.id === idA)
  assert.equal(saved.restaurant_id, 'a')
  assert.equal(saved.total, 4)
  assert.equal(f.sent[0].tenant, 'a')
  assert.deepEqual(await f.orders.submitOrder(request), result)
  assert.equal(f.sent.length, 1)
  const conflict = await f.orders.submitOrder({ ...request, requestId: idB })
  assert.equal(conflict.success, false)
  assert(!('orderId' in conflict), 'foreign order IDs are never returned on conflict')
})

test('tracking and waiter calls require the matching restaurant AND table', async () => {
  const f = fixture()
  assert((await f.tracking.getTrackedOrder(idB, { table: 'T1', token: 'token-a' })).error)
  assert.equal((await f.tracking.getTrackedOrder(idB, { table: 'T1', token: 'token-b' })).data.id, idB)
  assert((await f.tracking.getTrackedOrder(idB, null)).error)
  assert((await f.tracking.getTrackedOrder(idOld, { table: 'T1', token: 'token-b' })).error, 'orders older than 24 hours are no longer tracked')
  await assert.rejects(() => f.tracking.sendWaiterAlert(idB, { table: 'T1', token: 'token-a', location: fix }))
  assert.equal(f.sent.length, 0)
  await f.tracking.sendWaiterAlert(idB, { table: 'T1', token: 'token-b', location: fix })
  assert.equal(f.sent[0].tenant, 'b')
  f.rows.tables.push({ ...f.rows.tables[1], id: 'b-t2', number: 'T2', token: 'token-b2' })
  assert((await f.tracking.getTrackedOrder(idB, { table: 'T2', token: 'token-b2' })).error)
  f.rows.platform_restaurants[1].status = 'suspended'
  assert((await f.tracking.getTrackedOrder(idB, { table: 'T1', token: 'token-b' })).error)
})

test('Wi-Fi credentials belong to the verified restaurant and require fresh GPS', async () => {
  const f = fixture()
  assert.equal((await f.wifi.getGuestWifi('T1', 'token-a', fix)).password, 'a-secret')
  assert.equal((await f.wifi.getGuestWifi('T1', 'token-b', fix)).password, 'b-secret')
  const count = f.wifiReads.length
  assert.equal((await f.wifi.getGuestWifi('T1', 'token-a', { ...fix, latitude: 20 })).success, false)
  assert.equal(f.wifiReads.length, count, 'no secret read occurs when GPS validation fails')
})

test('Telegram sends only to the configured restaurant chat and never falls back to global chats', async () => {
  const f = fixture(), deliveries = []
  const telegram = load('lib/telegram.ts', { 'server-only': {}, 'node:crypto': require('node:crypto'), '@/lib/supabase/admin': f.database, '@/lib/server-secret': { serverSecret: () => 'test-token' } }, {
    // lib/telegram.ts reads the Bot API body (`body.ok`), so the fake response needs json().
    fetch: async (_url, options) => { deliveries.push(JSON.parse(options.body)); return { ok: true, json: async () => ({ ok: true }) } },
  })
  assert.equal(await telegram.sendRestaurantTelegram('a', 'A order'), true)
  assert.equal(deliveries[0].chat_id, 'chat-a')
  f.rows.platform_restaurants[1].telegram_chat_id = null
  assert.equal(await telegram.sendRestaurantTelegram('b', 'B order'), false)
  assert.equal(deliveries.length, 1)
})

test('Telegram uses the bot a restaurant admin connected in the admin dashboard', async () => {
  const crypto = require('node:crypto')
  // Same format as admin-dashboard/lib/telegram-settings.ts encryptTelegramToken.
  const encrypt = (token, restaurantId, secret) => {
    const iv = crypto.randomBytes(12)
    const cipher = crypto.createCipheriv('aes-256-gcm', crypto.createHash('sha256').update(secret).digest(), iv)
    cipher.setAAD(Buffer.from(restaurantId))
    const encrypted = Buffer.concat([cipher.update(token, 'utf8'), cipher.final()])
    return [iv, cipher.getAuthTag(), encrypted].map(value => value.toString('base64url')).join('.')
  }
  const f = fixture(), deliveries = []
  const secrets = { NEXTAUTH_SECRET: 'shared-admin-secret' }
  const telegram = load('lib/telegram.ts', { 'node:crypto': crypto, 'server-only': {}, '@/lib/supabase/admin': f.database, '@/lib/server-secret': { serverSecret: name => secrets[name] } }, {
    fetch: async (url, options) => { deliveries.push({ url, body: JSON.parse(options.body) }); return { ok: true, json: async () => ({ ok: true }) } },
  })
  f.rows.restaurant_telegram_settings.push({ restaurant_id: 'a', token_encrypted: encrypt('123:restaurant-a-bot', 'a', 'shared-admin-secret'), chat_id: '-100555', enabled: true })
  assert.equal(await telegram.sendRestaurantTelegram('a', 'A order'), true)
  assert.equal(deliveries[0].url, 'https://api.telegram.org/bot123:restaurant-a-bot/sendMessage')
  assert.equal(deliveries[0].body.chat_id, '-100555')

  f.rows.restaurant_telegram_settings[0].enabled = false
  assert.equal(await telegram.sendRestaurantTelegram('a', 'Paused'), false)
  f.rows.restaurant_telegram_settings[0].enabled = true
  secrets.NEXTAUTH_SECRET = 'different-secret'
  assert.equal(await telegram.sendRestaurantTelegram('a', 'Wrong key'), false)
  assert.equal(deliveries.length, 1, 'paused alerts and wrong keys never fall back to another chat')
})

test('one page call verifies the QR once and returns only that restaurant’s visit and menu', async () => {
  const f = fixture()
  const a = await f.visit.getRestaurantPage('T1', 'token-a')
  assert.equal(a.visit.data.restaurant.name, 'Restaurant A')
  assert.deepEqual(a.menu.data.map(row => row.id), ['item-a'])
  assert(!JSON.stringify(a).includes('a-secret') && !JSON.stringify(a).includes('chat-a'))
  assert.deepEqual((await f.visit.getRestaurantPage('T1', 'token-b')).menu.data.map(row => row.id), ['item-b'])
  const wrong = await f.visit.getRestaurantPage('T1', 'wrong-token')
  assert(wrong.visit.error && wrong.menu.error && !wrong.visit.data && !wrong.menu.data)
  f.plans.a = null
  const closed = await f.visit.getRestaurantPage('T1', 'token-a')
  assert(closed.visit.error && !closed.menu.data, 'an ended plan hides both the shop and its menu')
  f.setMissingSugar(true)
  assert.deepEqual((await f.visit.getRestaurantPage('T1', 'token-b')).menu.data.map(row => row.id), ['item-b'], 'menu fallback still works')
})
