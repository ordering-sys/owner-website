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

/**
 * The shop a custom domain belongs to, or null on a shared platform host.
 * Throws for an unknown or unverified domain, so it never falls back to serving any shop.
 * The domain is for branding only: callers still require the table QR token.
 */
export async function hostRestaurantId(): Promise<string | null> {
  const raw = (await headers()).get('host')
  if (!raw) return null
  const host = raw.toLowerCase().replace(/:\d+$/, '').replace(/\.$/, '')
  if (isPlatformHost(host)) return null
  const { data, error } = await createAdminClient().from('restaurant_domains')
    .select('restaurant_id').eq('hostname', host).eq('status', 'active').maybeSingle()
  if (error || !data?.restaurant_id) throw new Error('Unknown site')
  return data.restaurant_id as string
}
