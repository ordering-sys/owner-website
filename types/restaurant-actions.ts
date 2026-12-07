'use server'

import { resolveTableAccess } from '@/lib/table-access'
import { createAdminClient } from '@/lib/supabase/admin'
import { isSugarSchemaUnavailable } from '@/lib/sugar'
import { validCoordinates } from '@/lib/location'
import { safeImageUrl } from '@/lib/shop-images'
import type { RestaurantVisit } from '@/lib/restaurant-types'
import type { MenuItem } from '@/lib/types'
import { unifyCategories } from '@/lib/category'
import { allow, clientIp, limits, RATE_LIMITED_MESSAGE } from '@/lib/rate-limit'

type PublicRow = Record<string, string | null | undefined> | null

const PROFILE_COLUMNS = 'public_description, public_about_quote, public_address, public_phone, public_email, public_hours'
const APPEARANCE_COLUMNS = 'public_accent_color, public_glass_color'
const SEASONAL_COLUMNS = 'public_template_key, public_template_starts_at, public_template_ends_at'
// Added by PUBLIC-SHOP-IMAGES-SETUP.sql; until then the site keeps its default images.
const IMAGE_COLUMNS = 'public_hero_image_url, public_hero_second_image_url, public_story_image_url'

// Optional public profile fields never include owner contacts, Wi-Fi passwords,
// chat IDs, account information, or other restaurants' records.
// One read normally. If a setup script has not added some column yet, the single read fails,
// so fall back to one read per group: each missing group then just shows its defaults.
async function readPublicFields(restaurantId: string) {
  const db = createAdminClient()
  const all = await db.from('platform_restaurants')
    .select([PROFILE_COLUMNS, APPEARANCE_COLUMNS, SEASONAL_COLUMNS, IMAGE_COLUMNS].join(', ')).eq('id', restaurantId).maybeSingle()
  if (!all.error) {
    const row = all.data as PublicRow
    return { profile: row, appearance: row, seasonal: row, images: row }
  }
  const read = async (columns: string) => (await db.from('platform_restaurants').select(columns).eq('id', restaurantId).maybeSingle()).data as PublicRow
  const [profile, appearance, seasonal, images] = await Promise.all([PROFILE_COLUMNS, APPEARANCE_COLUMNS, SEASONAL_COLUMNS, IMAGE_COLUMNS].map(read))
  return { profile, appearance, seasonal, images }
}

type VerifiedTable = Awaited<ReturnType<typeof resolveTableAccess>>

const VISIT_ERROR = 'This restaurant QR is unavailable. Please scan the code on your table or ask a staff member. / សូមស្កេន QR កូដនៅតុ ឬទាក់ទងបុគ្គលិក។'
const MENU_ERROR = 'Unable to load this restaurant’s menu. Please scan your table QR again. / មិនអាចបើកម៉ឺនុយបានទេ។ សូមស្កេន QR ម្តងទៀត។'

async function buildVisit(table: VerifiedTable): Promise<RestaurantVisit> {
  const db = createAdminClient()
  // These three reads depend only on the verified table, so they run together.
  // What the shop's plan unlocks. Before PLAN-PERKS-SETUP.sql (query error) everything stays allowed.
  // perks is one list of names: 'custom_colors', 'template:<key>' (see admin-dashboard lib/perks.ts).
  // Platform-wide switch (admin "Themes & features"): anything not 'available' is off for every shop.
  // Before FEATURE-STATUS-SETUP.sql (query error) everything counts as available. The table is small,
  // so it is read whole instead of waiting for the shop's template key.
  const [publicFields, { data: plan, error: perksError }, { data: statusRows }] = await Promise.all([
    readPublicFields(table.restaurant_id),
    db.from('platform_plans').select('perks').eq('id', table.planId).maybeSingle(),
    db.from('platform_feature_status').select('key, status'),
  ])
  const { profile, appearance, seasonal, images } = publicFields
  const perks: unknown[] = Array.isArray(plan?.perks) ? plan.perks : []
  const templateKey = seasonal?.public_template_key ?? null
  const isOff = (key: string) => (statusRows ?? []).some(row => row.key === key && row.status !== 'available')
  const colorsAllowed = (Boolean(perksError) || perks.includes('custom_colors')) && !isOff('custom_colors')
  const templateAllowed = (Boolean(perksError) || (templateKey !== null && perks.includes(`template:${templateKey}`))) && !(templateKey && isOff(`template:${templateKey}`))
  const hasCoordinates = validCoordinates(table.latitude, table.longitude)
  return {
    restaurant: { ...table.restaurant, description: profile?.public_description ?? null, aboutQuote: profile?.public_about_quote ?? null, address: profile?.public_address ?? null, phone: profile?.public_phone ?? null, email: profile?.public_email ?? null, hours: profile?.public_hours ?? null, accentColor: colorsAllowed ? appearance?.public_accent_color ?? null : null, glassColor: colorsAllowed ? appearance?.public_glass_color ?? null : null, templateKey: templateAllowed ? templateKey : null, templateStartsAt: seasonal?.public_template_starts_at ?? null, templateEndsAt: seasonal?.public_template_ends_at ?? null, heroImageUrl: safeImageUrl(images?.public_hero_image_url), heroSecondImageUrl: safeImageUrl(images?.public_hero_second_image_url), storyImageUrl: safeImageUrl(images?.public_story_image_url) },
    table: { number: table.number, latitude: hasCoordinates ? table.latitude : null, longitude: hasCoordinates ? table.longitude : null },
  }
}

async function loadMenu(table: VerifiedTable): Promise<MenuItem[]> {
  const db = createAdminClient()
  // Normally one read with every column. Before the sugar or Khmer-category setup scripts it
  // fails, and the step-by-step reads below keep the menu working without those columns.
  const full = await db.from('menu_items')
    .select('id, name_km, name_en, description, price, category, category_km, image_url, available, sugar_levels, default_sugar_level')
    .eq('restaurant_id', table.restaurant_id).eq('available', true).order('category').order('name_en').limit(1000)
  if (!full.error) {
    const items = ((full.data ?? []) as MenuItem[]).map(item => ({ ...item, category_km: item.category_km ?? null }))
    return unifyCategories(items)
  }
  let { data, error } = await db.from('menu_items')
    .select('id, name_km, name_en, description, price, category, image_url, available, sugar_levels, default_sugar_level')
    .eq('restaurant_id', table.restaurant_id).eq('available', true).order('category').order('name_en').limit(1000)
  if (isSugarSchemaUnavailable(error)) {
    const legacy = await db.from('menu_items')
      .select('id, name_km, name_en, description, price, category, image_url, available')
      .eq('restaurant_id', table.restaurant_id).eq('available', true).order('category').order('name_en').limit(1000)
    data = legacy.data?.map(item => ({ ...item, sugar_levels: [], default_sugar_level: null })) ?? null
    error = legacy.error
  }
  if (error) throw error
  // One tab per category even if older items differ in case ("drink" / "Drink").
  // Khmer category names are read separately: before MENU-CATEGORY-KHMER-SETUP.sql the column is
  // missing and guests simply see the English category.
  const khmerNames = await db.from('menu_items').select('id, category_km').eq('restaurant_id', table.restaurant_id).eq('available', true).limit(1000)
  const categoryKm = new Map((khmerNames.error ? [] : khmerNames.data ?? []).map(row => [row.id, row.category_km as string | null]))
  const items = ((data ?? []) as MenuItem[]).map(item => ({ ...item, category_km: categoryKm.get(item.id) ?? null }))
  return unifyCategories(items)
}

/**
 * Everything a table page needs on load, in one call: the QR is rate-limited and verified once,
 * then the shop's public details and its menu are read together. A menu failure does not hide
 * the shop; the page shows the menu error and can retry.
 */
export async function getRestaurantPage(number: string, token: string): Promise<{ visit: { data?: RestaurantVisit; error?: string }; menu: { data?: MenuItem[]; error?: string } }> {
  try {
    if (!await allow([{ key: `menu:ip:${await clientIp()}`, ...limits.menuPerIp }])) return { visit: { error: RATE_LIMITED_MESSAGE }, menu: { error: RATE_LIMITED_MESSAGE } }
    const table = await resolveTableAccess(number, token)
    const [visit, menu] = await Promise.allSettled([buildVisit(table), loadMenu(table)])
    return {
      visit: visit.status === 'fulfilled' ? { data: visit.value } : { error: VISIT_ERROR },
      menu: menu.status === 'fulfilled' ? { data: menu.value } : { error: MENU_ERROR },
    }
  } catch {
    return { visit: { error: VISIT_ERROR }, menu: { error: MENU_ERROR } }
  }
}
