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

export async function getRestaurantVisit(number: string, token: string): Promise<{ data?: RestaurantVisit; error?: string }> {
  try {
    if (!await allow([{ key: `menu:ip:${await clientIp()}`, ...limits.menuPerIp }])) return { error: RATE_LIMITED_MESSAGE }
    const table = await resolveTableAccess(number, token)
    // Optional public profile fields never include owner contacts, Wi-Fi passwords,
    // chat IDs, account information, or other restaurants' records.
    const { data: profile } = await createAdminClient().from('platform_restaurants')
      .select('public_description, public_about_quote, public_address, public_phone, public_email, public_hours').eq('id', table.restaurant_id).maybeSingle()
    const { data: appearance } = await createAdminClient().from('platform_restaurants')
      .select('public_accent_color, public_glass_color').eq('id', table.restaurant_id).maybeSingle()
    const { data: seasonal } = await createAdminClient().from('platform_restaurants')
      .select('public_template_key, public_template_starts_at, public_template_ends_at').eq('id', table.restaurant_id).maybeSingle()
    // Separate query: if PUBLIC-SHOP-IMAGES-SETUP.sql is not applied yet, the site keeps its default images.
    const { data: images } = await createAdminClient().from('platform_restaurants')
      .select('public_hero_image_url, public_hero_second_image_url, public_story_image_url').eq('id', table.restaurant_id).maybeSingle()
    // What the shop's plan unlocks. Before PLAN-PERKS-SETUP.sql (query error) everything stays allowed.
    // perks is one list of names: 'custom_colors', 'template:<key>' (see admin-dashboard lib/perks.ts).
    const { data: plan, error: perksError } = await createAdminClient().from('platform_plans')
      .select('perks').eq('id', table.planId).maybeSingle()
    const perks: unknown[] = Array.isArray(plan?.perks) ? plan.perks : []
    const templateKey = seasonal?.public_template_key ?? null
    // Platform-wide switch (admin "Themes & features"): anything not 'available' is off for every shop.
    // Before FEATURE-STATUS-SETUP.sql (query error) everything counts as available.
    const { data: statusRows } = await createAdminClient().from('platform_feature_status')
      .select('key, status').in('key', ['custom_colors', ...(templateKey ? [`template:${templateKey}`] : [])])
    const isOff = (key: string) => (statusRows ?? []).some(row => row.key === key && row.status !== 'available')
    const colorsAllowed = (Boolean(perksError) || perks.includes('custom_colors')) && !isOff('custom_colors')
    const templateAllowed = (Boolean(perksError) || (templateKey !== null && perks.includes(`template:${templateKey}`))) && !(templateKey && isOff(`template:${templateKey}`))
    const hasCoordinates = validCoordinates(table.latitude, table.longitude)
    return { data: {
      restaurant: { ...table.restaurant, description: profile?.public_description ?? null, aboutQuote: profile?.public_about_quote ?? null, address: profile?.public_address ?? null, phone: profile?.public_phone ?? null, email: profile?.public_email ?? null, hours: profile?.public_hours ?? null, accentColor: colorsAllowed ? appearance?.public_accent_color ?? null : null, glassColor: colorsAllowed ? appearance?.public_glass_color ?? null : null, templateKey: templateAllowed ? templateKey : null, templateStartsAt: seasonal?.public_template_starts_at ?? null, templateEndsAt: seasonal?.public_template_ends_at ?? null, heroImageUrl: safeImageUrl(images?.public_hero_image_url), heroSecondImageUrl: safeImageUrl(images?.public_hero_second_image_url), storyImageUrl: safeImageUrl(images?.public_story_image_url) },
      table: { number: table.number, latitude: hasCoordinates ? table.latitude : null, longitude: hasCoordinates ? table.longitude : null },
    } }
  } catch {
    return { error: 'This restaurant QR is unavailable. Please scan the code on your table or ask a staff member. / សូមស្កេន QR កូដនៅតុ ឬទាក់ទងបុគ្គលិក។' }
  }
}

export async function getGuestMenu(number: string, token: string): Promise<{ data?: MenuItem[]; error?: string }> {
  try {
    if (!await allow([{ key: `menu:ip:${await clientIp()}`, ...limits.menuPerIp }])) return { error: RATE_LIMITED_MESSAGE }
    const table = await resolveTableAccess(number, token)
    const db = createAdminClient()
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
    return { data: unifyCategories(items) }
  } catch {
    return { error: 'Unable to load this restaurant’s menu. Please scan your table QR again. / មិនអាចបើកម៉ឺនុយបានទេ។ សូមស្កេន QR ម្តងទៀត។' }
  }
}
