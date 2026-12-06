'use server'

import { sendRestaurantTelegram } from '@/lib/telegram'
import { allow, clientIp, limits, RATE_LIMITED_MESSAGE } from '@/lib/rate-limit'
import { createAdminClient } from '@/lib/supabase/admin'
import { checkTableAccess, resolveTableAccess } from '@/lib/table-access'
import type { LocationFix } from '@/lib/location'
import type { GuestAccess } from '@/lib/restaurant-types'
import type { Order } from '@/lib/types'

/** A table QR token is long-lived, so tracking links stop working after one day. */
const TRACKING_WINDOW_MS = 24 * 60 * 60 * 1000

export async function getTrackedOrder(orderId: string, access: GuestAccess): Promise<{ data?: Order; error?: string }> {
  try {
    if (typeof orderId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(orderId) || !access) throw new Error('Invalid access')
    if (!await allow([{ key: `track:ip:${await clientIp()}`, ...limits.trackingPerIp }])) return { error: RATE_LIMITED_MESSAGE }
    const table = await resolveTableAccess(access.table, access.token)
    const { data, error } = await createAdminClient().from('orders')
      .select('id, table_id, items, total, status, created_at, updated_at')
      .eq('restaurant_id', table.restaurant_id).eq('table_id', table.number).eq('id', orderId)
      .gte('created_at', new Date(Date.now() - TRACKING_WINDOW_MS).toISOString()).maybeSingle()
    if (error || !data) throw new Error('Unavailable')
    return { data: data as Order }
  } catch {
    return { error: 'Order unavailable. Open the tracking link from your table visit. / សូមបើកតំណតាមដានពីការកុម្ម៉ង់របស់អ្នក។' }
  }
}

export async function sendWaiterAlert(orderId: string, access: { table: string; token: string; location: LocationFix }) {
  if (typeof orderId !== 'string' || !/^[0-9a-f]{8}-[0-9a-f-]{27,36}$/i.test(orderId)) {
    throw new Error('Invalid order')
  }
  if (!access || typeof access.table !== 'string' || typeof access.token !== 'string') throw new Error('Table access required')
  if (!await allow([
    { key: `waiter:order:${orderId}`, ...limits.waiterPerOrder },
    { key: `waiter:ip:${await clientIp()}`, ...limits.waiterPerIp },
  ])) throw new Error(RATE_LIMITED_MESSAGE)
  const tableAccess = await checkTableAccess(access.table, access.token, access.location)
  const supabase = createAdminClient()
  const { data: order, error } = await supabase.from('orders')
    .select('id, table_id, status').eq('restaurant_id', tableAccess.restaurant_id).eq('table_id', tableAccess.number).eq('id', orderId).single()
  if (error || !order || order.table_id !== tableAccess.number || !['preparing', 'ready'].includes(order.status)) {
    throw new Error('Order is unavailable for waiter calls')
  }
  const table = String(order.table_id).replace(/[&<>"']/g, char => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;',
  })[char]!)
  const delivered = await sendRestaurantTelegram(tableAccess.restaurant_id,
    `🔔 <b>ហៅបុគ្គលិក / Waiter Called</b>\n\n` +
    `📋 Order #${order.id.slice(0, 8)}\n` +
    `🪑 តុ / Table: ${table}\n\n` +
    `Customer needs assistance at the table.`,
    'waiter_call',
  )
  if (!delivered) throw new Error('Staff notification could not be delivered. Please try again.')
}
