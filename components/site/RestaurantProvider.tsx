'use client'

import { createContext, useContext, useEffect, useState, type ReactNode } from 'react'
import { usePathname, useSearchParams } from 'next/navigation'
import { QrCode } from 'lucide-react'
import { markRestaurantReady, rememberSplash } from '@/components/site/SiteSplash'
import { getRestaurantVisit } from '@/types/restaurant-actions'
import type { RestaurantVisit } from '@/lib/restaurant-types'
import { useTheme } from '@/lib/theme-context'
import { dedupeGuestRequest } from '@/lib/dedupe-guest-request'
import { publicAppearanceStyle } from '@/lib/public-appearance'
import { activeSeasonalTemplate, isSeasonalTemplateKey, seasonalTemplates, type SeasonalTemplateKey } from '@/lib/seasonal-template'

const RestaurantContext = createContext<{ visit: RestaurantVisit | null; table: string; token: string; template: SeasonalTemplateKey | null; preview: boolean }>({ visit: null, table: '', token: '', template: null, preview: false })
export function useRestaurant() { return useContext(RestaurantContext) }

export function RestaurantProvider({ children }: { children: ReactNode }) {
  const params = useSearchParams()
  const pathname = usePathname()
  const table = params.get('table') ?? ''
  const token = params.get('token') ?? ''
  const key = JSON.stringify([table, token])
  const hasQr = Boolean(table || token)
  const { lang, theme } = useTheme()
  const [state, setState] = useState<{ key: string; data?: RestaurantVisit; error?: string } | null>(null)
  const [retry, setRetry] = useState(0)
  const [now, setNow] = useState(() => Date.now())

  useEffect(() => {
    if (!hasQr) return
    let active = true
    let request = 0
    let lastRequestAt = 0
    async function refresh() {
      lastRequestAt = performance.now()
      const current = ++request
      try {
        const result = await dedupeGuestRequest(`visit:${key}`, () => getRestaurantVisit(table, token))
        if (active && current === request) setState({ key, ...result })
      } catch {
        if (active && current === request) setState({ key, error: 'Unable to connect. Please try again. / មិនអាចភ្ជាប់បានទេ។ សូមព្យាយាមម្តងទៀត។' })
      }
    }
    void refresh()
    const onVisible = () => {
      if (document.visibilityState === 'visible' && performance.now() - lastRequestAt >= 30_000) void refresh()
    }
    document.addEventListener('visibilitychange', onVisible)
    return () => { active = false; document.removeEventListener('visibilitychange', onVisible) }
  }, [hasQr, key, table, token, retry])

  const startsAt = state?.data?.restaurant.templateStartsAt ?? null
  const endsAt = state?.data?.restaurant.templateEndsAt ?? null
  useEffect(() => {
    const boundaries = [startsAt, endsAt].map(value => value ? Date.parse(value) : NaN)
      .filter(value => Number.isFinite(value) && value > Date.now())
    const next = Math.min(...boundaries)
    const timer = Number.isFinite(next) ? window.setTimeout(() => setNow(Date.now()), Math.min(next - Date.now() + 50, 2_147_483_647)) : null
    const onVisible = () => { if (document.visibilityState === 'visible') setNow(Date.now()) }
    document.addEventListener('visibilitychange', onVisible)
    return () => { if (timer !== null) window.clearTimeout(timer); document.removeEventListener('visibilitychange', onVisible) }
  }, [startsAt, endsAt, now])

  const current = state?.key === key ? state : null
  const visit = hasQr ? current?.data ?? null : null
  const requestedPreview = params.get('templatePreview')
  const preview = pathname === '/' && !hasQr && (requestedPreview === 'default' || isSeasonalTemplateKey(requestedPreview))
  const previewKey = preview && isSeasonalTemplateKey(requestedPreview) ? requestedPreview as SeasonalTemplateKey : null
  const template = previewKey ?? activeSeasonalTemplate(visit?.restaurant.templateKey, visit?.restaurant.templateStartsAt ?? null, visit?.restaurant.templateEndsAt ?? null, now)
  const seasonal = template ? seasonalTemplates[template] : null
  const appearance = publicAppearanceStyle(seasonal?.accent ?? visit?.restaurant.accentColor ?? null, seasonal?.glass ?? visit?.restaurant.glassColor ?? null, theme)
  if (seasonal) Object.assign(appearance, { '--seasonal-secondary-rgb': seasonal.secondaryRgb })

  // The first-load splash (SiteSplash, in the layout) stays up until the visit is resolved.
  const resolved = !hasQr || Boolean(current)
  useEffect(() => { if (resolved) markRestaurantReady() }, [resolved])
  // Remember this shop's name and colours so the next refresh opens on its own brand.
  const shopName = visit?.restaurant.name
  const appearanceKey = JSON.stringify(appearance)
  useEffect(() => { if (shopName) rememberSplash(shopName, theme, JSON.parse(appearanceKey)) }, [shopName, theme, appearanceKey])

  if (hasQr && !current) return null
  if (hasQr && !current?.data) return <main className="flex min-h-[calc(100*var(--vh))] flex-col items-center justify-center gap-5 px-6 text-center" style={{ color: 'var(--text-primary)', background: 'var(--bg-base)' }}><QrCode size={44} style={{ color: 'var(--primary)' }} /><h1 className="serif text-2xl font-bold">{lang === 'km' ? 'សូមស្កេន QR កូដនៅតុ' : 'Scan the QR on your table'}</h1><p role="alert" className="max-w-md text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>{current?.error}</p><button className="btn-primary min-h-12" onClick={() => setRetry(value => value + 1)}>{lang === 'km' ? 'ព្យាយាមម្តងទៀត' : 'Try again'}</button></main>
  return <RestaurantContext.Provider value={{ visit, table, token, template, preview }}><div className="restaurant-appearance" data-seasonal-template={template ?? undefined} style={appearance}>{children}</div></RestaurantContext.Provider>
}
