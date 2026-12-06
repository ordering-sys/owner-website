import 'server-only'
import { createHash } from 'node:crypto'
import { headers } from 'next/headers'
import { createAdminClient } from '@/lib/supabase/admin'

/**
 * Fixed-window rate limiter. `allow` counts in Supabase so every serverless instance
 * shares the same limits; this in-memory limiter is only the fallback when the
 * shared counters are unavailable.
 */

type Bucket = { count: number; resetAt: number }

const MAX_KEYS = 50_000
const buckets = new Map<string, Bucket>()

function prune(now: number) {
  for (const [key, bucket] of buckets) {
    if (bucket.resetAt <= now) buckets.delete(key)
  }
  // Still full of live keys: drop the oldest tenth so memory stays bounded.
  if (buckets.size >= MAX_KEYS) {
    let drop = Math.ceil(MAX_KEYS / 10)
    for (const key of buckets.keys()) {
      if (drop-- <= 0) break
      buckets.delete(key)
    }
  }
}

/** Counts one hit for `key`. Returns false when the key is over `limit` within `windowMs`. */
export function hit(key: string, limit: number, windowMs: number, now = Date.now()): boolean {
  const bucket = buckets.get(key)
  if (!bucket || bucket.resetAt <= now) {
    if (buckets.size >= MAX_KEYS) prune(now)
    buckets.set(key, { count: 1, resetAt: now + windowMs })
    return true
  }
  bucket.count += 1
  return bucket.count <= limit
}

/**
 * The client IP, read only from headers the hosting platform sets itself.
 *
 * Vercel overwrites x-vercel-forwarded-for, x-real-ip and x-forwarded-for with the real
 * client IP, but passes other headers (such as cf-connecting-ip) through from the client,
 * so those must never be trusted there. Elsewhere, TRUSTED_IP_HEADER names the one header
 * your proxy overwrites (for example cf-connecting-ip behind Cloudflare).
 */
export async function clientIp(): Promise<string> {
  const h = await headers()
  const first = (name: string) => h.get(name)?.split(',')[0]?.trim()
  let ip: string | undefined
  if (process.env.VERCEL) {
    ip = first('x-vercel-forwarded-for') || first('x-real-ip') || first('x-forwarded-for')
  } else {
    const trusted = process.env.TRUSTED_IP_HEADER?.trim().toLowerCase()
    ip = trusted ? first(trusted) : first('x-real-ip') || first('x-forwarded-for')
  }
  return (ip || 'unknown').slice(0, 64)
}

export const RATE_LIMITED_MESSAGE = 'Too many requests. Please wait a moment and try again. / សំណើច្រើនពេក។ សូមរង់ចាំបន្តិច រួចព្យាយាមម្តងទៀត។'

/** `id` names the setting the super admin can change in admin-dashboard /platform/rate-limits. */
type Rule = { key: string; limit: number; windowMs: number; id?: string }
type Setting = { limit: number; windowMs: number; enabled: boolean }

const SETTINGS_REFRESH_MS = 30_000
let settingsCache: { at: number; values: Map<string, Setting> } | null = null

/**
 * The super admin's limits (platform_rate_limits, admin-dashboard/database/RATE-LIMIT-SETTINGS-SETUP.sql),
 * read at most every 30 seconds. Missing table or row = the defaults in `limits` below.
 * A saved value outside a sane range is ignored, so a bad row can never lock guests out.
 */
async function rateLimitSettings(): Promise<Map<string, Setting>> {
  if (settingsCache && Date.now() - settingsCache.at < SETTINGS_REFRESH_MS) return settingsCache.values
  const values = new Map<string, Setting>()
  try {
    const { data, error } = await createAdminClient().from('platform_rate_limits').select('key, max_attempts, window_seconds, enabled').like('key', 'guest_%').limit(100)
    if (!error) for (const row of data ?? []) {
      const limit = Number(row.max_attempts)
      const seconds = Number(row.window_seconds)
      if (typeof row.key !== 'string' || !Number.isInteger(limit) || limit < 1 || limit > 100_000 || !Number.isInteger(seconds) || seconds < 10 || seconds > 86_400) continue
      values.set(row.key, { limit, windowMs: seconds * 1000, enabled: row.enabled !== false })
    }
  } catch {
    return settingsCache?.values ?? values
  }
  settingsCache = { at: Date.now(), values }
  return values
}

/** Applies the super admin's settings; drops rules that are switched off. */
async function applySettings(rules: Rule[]): Promise<Rule[]> {
  if (!rules.some(rule => rule.id)) return rules
  const settings = await rateLimitSettings()
  return rules.flatMap(rule => {
    const setting = rule.id ? settings.get(rule.id) : undefined
    if (!setting) return [rule]
    return setting.enabled ? [{ ...rule, limit: setting.limit, windowMs: setting.windowMs }] : []
  })
}

function allowInMemory(rules: Rule[]): boolean {
  let ok = true
  for (const rule of rules) {
    if (!hit(rule.key, rule.limit, rule.windowMs)) ok = false
  }
  return ok
}

let warnedFallback = false

/**
 * True when every rule still has room. Every rule is counted, so none can be probed alone.
 * Uses the shared Supabase counters (database/RATE-LIMIT-SETUP.sql) so limits hold across
 * all serverless instances; falls back to this instance's memory if the database is unavailable.
 */
export async function allow(requested: Rule[]): Promise<boolean> {
  // Without a real client IP every guest of every shop would share one "unknown" counter and
  // block each other, so per-IP rules are skipped then (per-table and per-order rules still apply).
  const rules = await applySettings(requested.filter(rule => !rule.key.endsWith(':ip:unknown')))
  if (!rules.length) return true
  try {
    const { data, error } = await createAdminClient().rpc('guest_rate_limit_allow', {
      // Hashed so the table never stores client IPs or table tokens.
      p_keys: rules.map(rule => createHash('sha256').update(rule.key).digest('hex')),
      p_limits: rules.map(rule => rule.limit),
      p_window_ms: rules.map(rule => rule.windowMs),
    })
    if (error || typeof data !== 'boolean') throw error ?? new Error('unexpected result')
    return data
  } catch {
    if (!warnedFallback) {
      warnedFallback = true
      console.warn('Shared rate limit unavailable (apply database/RATE-LIMIT-SETUP.sql); using per-instance memory limits.')
    }
    return allowInMemory(rules)
  }
}

const MINUTE = 60_000

/**
 * Limits per action. Per-IP numbers are generous on purpose: every guest in a
 * café shares the shop's Wi-Fi IP. The tracking page polls every 5 s (12/min per guest).
 * These are defaults: the super admin can change each one by its `id`. Keep the ids and
 * defaults the same as admin-dashboard lib/rate-limit-rules.ts.
 */
export const limits = {
  orderPerTable: { id: 'guest_order_table', limit: 6, windowMs: MINUTE },
  // Per-IP limits count every guest on the shop's Wi-Fi together: high enough for a full café.
  orderPerIp: { id: 'guest_order_network', limit: 60, windowMs: MINUTE },
  waiterPerOrder: { id: 'guest_waiter_order', limit: 2, windowMs: MINUTE },
  waiterPerIp: { id: 'guest_waiter_network', limit: 40, windowMs: MINUTE },
  tableCheckPerIp: { id: 'guest_table_check', limit: 120, windowMs: MINUTE },
  menuPerIp: { id: 'guest_menu', limit: 300, windowMs: MINUTE },
  // About 12 checks a minute per guest (every 5 s): 1,200 covers about 100 guests on one Wi-Fi.
  trackingPerIp: { id: 'guest_tracking', limit: 1200, windowMs: MINUTE },
}
