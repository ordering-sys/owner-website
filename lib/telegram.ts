import { createDecipheriv, createHash } from 'node:crypto'
import { serverSecret } from '@/lib/server-secret'
import 'server-only'
import { createAdminClient } from '@/lib/supabase/admin'

/** Same AES-GCM format and restaurant binding as admin-dashboard/lib/telegram-settings.ts. */
function decryptRestaurantToken(value: string, restaurantId: string): string {
  const secret = serverSecret('TELEGRAM_ENCRYPTION_KEY') || serverSecret('NEXTAUTH_SECRET')
  if (!secret) throw new Error('Telegram encryption key is not configured')
  const key = createHash('sha256').update(secret).digest()
  const [iv, tag, encrypted] = value.split('.').map(part => Buffer.from(part, 'base64url'))
  const cipher = createDecipheriv('aes-256-gcm', key, iv)
  cipher.setAAD(Buffer.from(restaurantId))
  cipher.setAuthTag(tag)
  return Buffer.concat([cipher.update(encrypted), cipher.final()]).toString('utf8')
}

/**
 * Decrypt a bot token saved by the admin dashboard's Telegram settings.
 * Must use the same key as the admin app: TELEGRAM_ENCRYPTION_KEY, or NEXTAUTH_SECRET when unset.
 */
function decryptTelegramToken(value: string, restaurantId: string): string | null {
  const secret = serverSecret('TELEGRAM_ENCRYPTION_KEY') || serverSecret('NEXTAUTH_SECRET')
  if (!secret) {
    console.error('Telegram alert skipped: set TELEGRAM_ENCRYPTION_KEY to the same value the admin dashboard uses.')
    return null
  }
  try {
    const [iv, tag, encrypted] = value.split('.').map(part => Buffer.from(part, 'base64url'))
    const decipher = createDecipheriv('aes-256-gcm', createHash('sha256').update(secret).digest(), iv)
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
export async function sendRestaurantTelegram(restaurantId: string, message: string) {
  try {
    const db = createAdminClient()
    const { data: settings, error: settingsError } = await db.from('restaurant_telegram_settings')
      .select('token_encrypted, chat_id, enabled').eq('restaurant_id', restaurantId).maybeSingle()
    // Only an absent migration may fall back to the legacy restaurant chat.
    // Permission errors and database outages must never bypass a saved pause.
    if (settingsError && !['42P01', 'PGRST205'].includes(settingsError.code)) return false
    if (settings) {
      if (!settings.enabled) return false
      const token = decryptRestaurantToken(settings.token_encrypted, restaurantId)
      return await sendTelegramToChat(token, settings.chat_id, message)
    }
    const token = serverSecret('TELEGRAM_BOT_TOKEN')
    if (!token) return false
    const { data, error } = await db.from('platform_restaurants')
      .select('telegram_chat_id').eq('id', restaurantId).maybeSingle()
    if (error || !data?.telegram_chat_id) {
      console.warn('Telegram alert skipped: this restaurant has not connected a bot in the admin dashboard.')
      return false
    }
    return await sendTelegramToChat(token, String(data.telegram_chat_id), message)
  } catch {
    console.error('Restaurant notification could not be delivered')
    return false
  }
}
