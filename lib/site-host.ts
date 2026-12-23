import 'server-only'
import { headers } from 'next/headers'
import { createAdminClient } from '@/lib/supabase/admin'

/** Hosts that serve every shop: the shared Boktou address, previews and local development. */
export function isPlatformHost(host: string, env: Record<string, string | undefined> = process.env): boolean {
  if (host === 'localhost' || host === '127.0.0.1' || host.endsWith('.vercel.app')) return true
  const hosts = [env.NEXT_PUBLIC_SITE_URL, ...(env.PLATFORM_HOSTS ?? '').split(',')]
    .map(value => { try { return value?.includes('://') ? new URL(value).hostname : value?.trim() } catch { return '' } })
    .filter(Boolean)
  return hosts.some(value => value!.toLowerCase() === host)
}

/** No shop uses this address (never claimed, or removed by its owner). */
export class UnknownSiteError extends Error {
  constructor() { super('Unknown site'); this.name = 'UnknownSiteError' }
}

/**
 * The shop a free address or custom domain belongs to, or null on a shared platform host.
 * Throws UnknownSiteError for an unclaimed address, so it never falls back to serving any shop.
 * The domain is for branding only: callers still require the table QR token.
 */
export async function hostRestaurantId(): Promise<string | null> {
  const raw = (await headers()).get('host')
  if (!raw) return null
  const host = raw.toLowerCase().replace(/:\d+$/, '').replace(/\.$/, '')
  if (isPlatformHost(host)) return null
  const root = process.env.SHOP_SUBDOMAIN_ROOT?.trim().toLowerCase().replace(/^\.+|\.+$/g, '')
  const isFree = !!root && host.endsWith(`.${root}`)
  // Same columns the admin dashboard writes in Website > Domain.
  const { data, error } = await createAdminClient().from('platform_restaurants').select('id')
    .eq(isFree ? 'public_subdomain' : 'public_custom_domain', isFree ? host.slice(0, -root.length - 1) : host)
    .maybeSingle()
  if (error) throw new Error('Site lookup failed')
  if (!data?.id) throw new UnknownSiteError()
  return data.id as string
}
