import 'server-only'
import { createAdminClient } from '@/lib/supabase/admin'
import { hostRestaurantId } from './site-host'
import { distanceMeters, validCoordinates, type LocationFix } from './location'

const closedMessage = 'This restaurant is not accepting orders right now. Please ask a staff member. / ហាងមិនទាន់អាចទទួលការកុម្ម៉ង់បានទេ។ សូមទាក់ទងបុគ្គលិក។'

const tableLockedMessage = 'This table is not taking orders right now. Please ask a staff member for another table. / តុនេះមិនទាន់ទទួលការកុម្ម៉ង់ទេ។ សូមសុំបុគ្គលិកសម្រាប់តុផ្សេង។'

export async function resolveTableAccess(number: string, token: string) {
  if (typeof number !== 'string' || typeof token !== 'string' || !number.trim() || !token.trim() || number.length > 100 || token.length > 256) throw new Error('Scan a valid table QR code. / សូមស្កេន QR កូដតុ។')
  const db = createAdminClient()
  const { data: table, error } = await db.from('tables')
    .select('id, number, restaurant_id, active, latitude, longitude, radius_meters')
    .eq('number', number).eq('token', token).eq('active', true).maybeSingle()
  if (error || !table || !table.restaurant_id) throw new Error('This QR code is unavailable. Please ask a staff member. / សូមទាក់ទងបុគ្គលិក។')
  // On a shop's custom domain, only that shop's table QR codes work.
  let siteRestaurant: string | null
  try { siteRestaurant = await hostRestaurantId() } catch { siteRestaurant = '' }
  if (siteRestaurant !== null && siteRestaurant !== table.restaurant_id) {
    throw new Error('This QR code belongs to a different shop. Please scan the code on your table. / QR កូដនេះជារបស់ហាងផ្សេង។ សូមស្កេន QR កូដនៅលើតុរបស់អ្នក។')
  }
  const { data: restaurant, error: restaurantError } = await db.from('platform_restaurants')
    .select('id, name, status, operations_enabled').eq('id', table.restaurant_id).maybeSingle()
  if (restaurantError || !restaurant || restaurant.status !== 'active' || restaurant.operations_enabled !== true) {
    throw new Error(closedMessage)
  }
  // The shop must also have a current plan (see admin-dashboard PLAN-ENFORCEMENT-SETUP.sql).
  // Guests see the same closed message; billing details stay private.
  const { data: plan, error: planError } = await db
    .rpc('platform_restaurant_plan', { p_restaurant_id: restaurant.id }).maybeSingle()
  if (planError || !plan) throw new Error(closedMessage)
  // After a downgrade, only the oldest open tables up to the plan's allowance take orders.
  // Same rule as admin-dashboard/lib/plan-lock.ts; keep the two in step.
  const tableLimit = Number((plan as { table_limit?: unknown }).table_limit)
  if (!Number.isFinite(tableLimit)) throw new Error(closedMessage)
  const { data: allowed, error: allowedError } = await db.from('tables').select('id')
    .eq('restaurant_id', table.restaurant_id).eq('active', true)
    .order('created_at', { ascending: true }).order('id', { ascending: true }).limit(Math.max(0, tableLimit))
  if (allowedError) throw new Error(closedMessage)
  if (!(allowed ?? []).some(row => row.id === table.id)) throw new Error(tableLockedMessage)
  // planId lets callers apply what the plan unlocks (custom colours, seasonal templates).
  return { ...table, restaurant: { id: restaurant.id, name: restaurant.name }, planId: String((plan as { plan_id?: unknown }).plan_id ?? '') }
}

export async function checkTableAccess(number: string, token: string, location?: LocationFix) {
  const table = await resolveTableAccess(number, token)
  if (table.latitude === null || table.longitude === null || !validCoordinates(table.latitude, table.longitude) ||
      !Number.isFinite(table.radius_meters) || table.radius_meters < 10 || table.radius_meters > 1000) {
    throw new Error('The table location has not been configured. Please ask a staff member. / សូមទាក់ទងបុគ្គលិក។')
  }
  if (!location || !validCoordinates(location.latitude, location.longitude) ||
      !Number.isFinite(location.accuracy) || location.accuracy < 0) {
    throw new Error('Please verify your location. / សូមផ្ទៀងផ្ទាត់ទីតាំងរបស់អ្នក។')
  }
  const allowedMeters = table.radius_meters.toLocaleString('en-US')
  if (location.accuracy > table.radius_meters) {
    // Say how precise the device's fix is and what this table needs, so guests (and staff
    // testing on a desktop, whose fix is often several kilometres) can see what to change.
    const accuracy = formatMeters(location.accuracy)
    throw new Error(`Location accuracy is about ${accuracy.en}, but this table needs ${allowedMeters} m or better. Use your phone's GPS or move near a window, then try again. / ទីតាំងរបស់អ្នកមានភាពត្រឹមត្រូវប្រហែល ${accuracy.km} ប៉ុន្តែតុនេះត្រូវការ ${allowedMeters} ម៉ែត្រ ឬល្អជាងនេះ។ សូមប្រើ GPS លើទូរស័ព្ទ ឬទៅជិតបង្អួច រួចព្យាយាមម្តងទៀត។`)
  }
  const distance = distanceMeters(table.latitude, table.longitude, location.latitude, location.longitude)
  if (distance > table.radius_meters) {
    const measured = formatMeters(distance)
    throw new Error(`You're about ${measured.en} from this table. Move within ${allowedMeters} m to order, then try again. / អ្នកនៅចម្ងាយប្រហែល ${measured.km} ពីតុនេះ។ សូមចូលមកក្នុងរង្វង់ ${allowedMeters} ម៉ែត្រ រួចព្យាយាមម្តងទៀត។`)
  }
  return table
}

/** "850 m" / "12.4 km" in English and Khmer (kilometres from 10 km up). */
function formatMeters(meters: number) {
  const useKilometers = meters >= 10_000
  const value = useKilometers
    ? new Intl.NumberFormat('en-US', { maximumFractionDigits: 1 }).format(meters / 1000)
    : Math.ceil(meters).toLocaleString('en-US')
  return { en: `${value} ${useKilometers ? 'km' : 'm'}`, km: `${value} ${useKilometers ? 'គីឡូម៉ែត្រ' : 'ម៉ែត្រ'}` }
}
