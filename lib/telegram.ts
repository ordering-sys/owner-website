import { createDecipheriv, createHash } from 'node:crypto'
import { serverSecret } from '@/lib/server-secret'
import 'server-only'
import { createAdminClient } from '@/lib/supabase/admin'

/**
 * Decrypt a bot token saved by the admin dashboard's Telegram settings
 * (same AES-GCM format and restaurant binding as admin-dashboard/lib/telegram-settings.ts).
 * Must use the same key as the admin app: TELEGRAM_ENCRYPTION_KEY, or NEXTAUTH_SECRET when unset.
 * Returns null, with a log that names the likely cause, when the key is missing or wrong.
 */
function decryptTelegramToken(value: string, restaurantId: string): string | null {
  const secret = serverSecret('TELEGRAM_ENCRYPTION_KEY') || serverSecret('NEXTAUTH_SECRET')
  if (!secret) {
    console.error('Telegram alert skipped: set TELEGRAM_ENCRYPTION_KEY to the same value the admin dashboard uses.')
    return null
  }
  try {
    const parts = value.split('.')
    if (parts.length !== 3) throw new Error('malformed')
    const [iv, tag, encrypted] = parts.map(part => Buffer.from(part, 'base64url'))
    // Require the full 16-byte GCM tag: Node otherwise accepts truncated tags, weakening tamper detection.
    if (iv.length !== 12 || tag.length !== 16) throw new Error('malformed')
    const decipher = createDecipheriv('aes-256-gcm', createHash('sha256').update(secret).digest(), iv, { authTagLength: 16 })
    decipher.setAAD(Buffer.from(restaurantId))
    decipher.setAuthTag(tag)
    return Buffer.concat([decipher.update(encrypted), decipher.final()]).toString('utf8')
  } catch {
    console.error('Telegram alert skipped: the bot token could not be decrypted. TELEGRAM_ENCRYPTION_KEY must match the admin dashboard.')
    return null
  }
}

/** All chats that should receive alerts (deduplicated). */
export function getTelegramAlertChatIds(): string[] {
  const ids = [
    process.env.TELEGRAM_CHAT_ID,
    process.env.TELEGRAM_ADMIN_CHAT_ID,
    process.env.TELEGRAM_KITCHEN_CHAT_ID,
  ].filter((id): id is string => Boolean(id?.trim()))

  return [...new Set(ids.map(id => id.trim()))]
}

async function sendTelegramToChat(
  botToken: string,
  chatId: string,
  message: string
) {
  const res = await fetch(
    `https://api.telegram.org/bot${botToken}/sendMessage`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        chat_id: chatId,
        text: message,
        parse_mode: 'HTML',
        link_preview_options: { is_disabled: true },
      }),
      signal: AbortSignal.timeout(10000),
      cache: 'no-store',
    }
  )

  if (!res.ok) {
    console.error(`Telegram message failed (chat ${chatId}): HTTP ${res.status}`)
    return false
  }
  const body = await res.json()
  return body.ok === true
}

/** Send the same message to admin, kitchen, and/or default staff chats. Returns true once at least one chat receives the text alert. */
export async function sendTelegram(message: string) {
  try {
    const botToken = serverSecret('TELEGRAM_BOT_TOKEN')
    const chatIds = getTelegramAlertChatIds()

    if (!botToken || chatIds.length === 0) {
      console.warn(
        'Telegram not configured (need TELEGRAM_BOT_TOKEN and at least one chat id)'
      )
      return false
    }

    const deliveries = await Promise.allSettled(
      chatIds.map(async (chatId) => {
        try { return await sendTelegramToChat(botToken, chatId, message) }
        catch {
          console.error(`Telegram alert could not be delivered (chat ${chatId})`)
          return false
        }
      })
    )
    return deliveries.some(result => result.status === 'fulfilled' && result.value)
  } catch {
    console.error('Telegram send failed')
    return false
  }
}

/**
 * Restaurant operations never use the shared environment chat IDs.
 * Uses the bot the restaurant admin connected in the admin dashboard (Notifications),
 * falling back to the older platform_restaurants.telegram_chat_id with the shared bot.
 */
export async function sendRestaurantTelegram(restaurantId: string, message: string, source = 'message') {
  try {
    const db = createAdminClient()
    const { data: settings, error: settingsError } = await db.from('restaurant_telegram_settings')
      .select('token_encrypted, chat_id, enabled').eq('restaurant_id', restaurantId).maybeSingle()
    // Only an absent migration may fall back to the legacy restaurant chat.
    // Permission errors and database outages must never bypass a saved pause.
    if (settingsError && !['42P01', 'PGRST205'].includes(settingsError.code)) return false
    if (settings) {
      if (!settings.enabled) return false
      // A missing or wrong key must never fall back to another bot or chat.
      const token = decryptTelegramToken(settings.token_encrypted, restaurantId)
      if (!token) { await recordDeliveryFailure(restaurantId, source, 'Bot token could not be decrypted (TELEGRAM_ENCRYPTION_KEY must match the admin)'); return false }
      const sent = await sendTelegramToChat(token, settings.chat_id, message)
      if (!sent) await recordDeliveryFailure(restaurantId, source, 'Telegram did not accept the message')
      return sent
    }
    const token = serverSecret('TELEGRAM_BOT_TOKEN')
    if (!token) return false
    const { data, error } = await db.from('platform_restaurants')
      .select('telegram_chat_id').eq('id', restaurantId).maybeSingle()
    if (error || !data?.telegram_chat_id) {
      console.warn('Telegram alert skipped: this restaurant has not connected a bot in the admin dashboard.')
      return false
    }
    const sent = await sendTelegramToChat(token, String(data.telegram_chat_id), message)
    if (!sent) await recordDeliveryFailure(restaurantId, source, 'Telegram did not accept the message')
    return sent
  } catch {
    console.error('Restaurant notification could not be delivered')
    await recordDeliveryFailure(restaurantId, source, 'Telegram could not be reached')
    return false
  }
}

/**
 * Keeps a failed shop message for the admin's Platform -> Health page
 * (admin-dashboard/database/PLATFORM-OPS-SETUP.sql; kept 30 days). Never throws.
 */
async function recordDeliveryFailure(restaurantId: string, source: string, detail: string) {
  try {
    const { error } = await createAdminClient().from('platform_delivery_failures')
      .insert({ restaurant_id: restaurantId, channel: 'telegram', source: source.slice(0, 40), detail: detail.slice(0, 300) })
    if (error && error.code !== '42P01' && error.code !== 'PGRST205') console.error('Delivery failure not recorded:', error.message)
  } catch {
    // Health logging must never break the message flow.
  }
}
