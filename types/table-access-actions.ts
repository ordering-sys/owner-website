'use server'

import { checkTableAccess } from '@/lib/table-access'
import type { LocationFix } from '@/lib/location'
import { createAdminClient } from '@/lib/supabase/admin'
import { allow, clientIp, limits, RATE_LIMITED_MESSAGE } from '@/lib/rate-limit'

export async function verifyTableLocation(number: string, token: string, location: LocationFix) {
  try {
    if (!await allow([{ key: `table:ip:${await clientIp()}`, ...limits.tableCheckPerIp }])) return { success: false, error: RATE_LIMITED_MESSAGE }
    await checkTableAccess(number, token, location)
    return { success: true, error: '' }
  } catch (error) {
    return { success: false, error: error instanceof Error ? error.message : 'Unable to verify location.' }
  }
}

export async function getGuestWifi(number: string, token: string, location: LocationFix) {
  try {
    if (!await allow([{ key: `table:ip:${await clientIp()}`, ...limits.tableCheckPerIp }])) return { success: false, ssid: '', password: '' }
    const table = await checkTableAccess(number, token, location)
    const { data, error } = await createAdminClient().from('platform_restaurants')
      .select('guest_wifi_ssid, guest_wifi_password').eq('id', table.restaurant_id).maybeSingle()
    if (error) return { success: false, ssid: '', password: '' }
    const ssid = data?.guest_wifi_ssid?.trim()
    const password = data?.guest_wifi_password?.trim()
    if (!ssid || !password) return { success: false, ssid: '', password: '' }
    return { success: true, ssid, password }
  } catch {
    return { success: false, ssid: '', password: '' }
  }
}
