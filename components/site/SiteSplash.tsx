'use client'

import { useEffect, useState, useSyncExternalStore } from 'react'
import { usePathname } from 'next/navigation'
import { useTheme } from '@/lib/theme-context'
import { OrderBones, PageBones, SkeletonRegion, TrackingBones } from '@/components/site/SiteSkeleton'

/*
 * The guest site's one and only first-load screen.
 *
 * It is mounted ONCE (in the site layout, outside every Suspense boundary) and stays up until the
 * page is genuinely ready: the shop is known (`markRestaurantReady`) and no page is still holding it
 * (`useSplashHold` — home/order wait for the menu, tracking for the order). Then it fades out once and
 * never returns; later in-site navigation uses the in-page skeletons instead. One mount means the
 * animation never restarts, and nothing underneath (an empty page with the footer) ever shows.
 *
 * After a visit we remember the shop's name and accent colour. The whole site renders in the browser
 * (ThemeProvider waits for mount), so the splash reads them on its very first frame and a refresh
 * opens on the shop's own brand instead of a generic screen.
 */

let restaurantReady = false
let holds = 0
let finished = false
const listeners = new Set<() => void>()
const emit = () => listeners.forEach(listener => listener())
const subscribe = (listener: () => void) => { listeners.add(listener); return () => { listeners.delete(listener) } }
const isBusy = () => !finished && (!restaurantReady || holds > 0)

/** Called by RestaurantProvider once the visit (or its error / no-QR state) is resolved. */
export function markRestaurantReady() {
  if (restaurantReady) return
  restaurantReady = true
  emit()
}

/** Keeps the first-load splash up while `active` (e.g. the page's main data is loading). No-op afterwards. */
export function useSplashHold(active: boolean) {
  useEffect(() => {
    if (!active || finished) return
    holds += 1
    emit()
    return () => { holds -= 1; emit() }
  }, [active])
}

/**
 * Suspense fallback for the page area. On first load it holds the splash (and reserves the screen so
 * the footer stays below). Later, if a page waits while loading during in-site navigation, it shows
 * that page's skeleton rather than an empty dark area.
 */
export function PageHoldFallback() {
  useSplashHold(true)
  const busy = useSyncExternalStore(subscribe, isBusy, () => true)
  const pathname = usePathname() ?? '/'
  return <div className="min-h-[calc(100*var(--vh))]" data-page-hold="">
    {!busy && <SkeletonRegion delayed>{pathname.startsWith('/order') ? <OrderBones /> : pathname.startsWith('/tracking') ? <TrackingBones /> : <PageBones />}</SkeletonRegion>}
  </div>
}

const CACHE_KEY = 'guest-splash-v1'
const BRAND_VARS = ['--primary', '--primary-light', '--primary-dark', '--brand-rgb'] as const
type SplashCache = { name?: string; theme?: string; vars?: Record<string, string> }

/** Remember the shop's name and accent so the next first-load screen shows them before React loads. */
export function rememberSplash(name: string | undefined, theme: string, style: Record<string, unknown>) {
  const vars: Record<string, string> = {}
  for (const key of BRAND_VARS) if (typeof style[key] === 'string') vars[key] = style[key] as string
  try { localStorage.setItem(CACHE_KEY, JSON.stringify({ name, theme, vars } satisfies SplashCache)) } catch { /* storage unavailable */ }
}

const readCache = () => { try { return localStorage.getItem(CACHE_KEY) } catch { return null } }

export function SiteSplash() {
  const { lang, theme } = useTheme()
  const busy = useSyncExternalStore(subscribe, isBusy, () => true)
  const cachedRaw = useSyncExternalStore(subscribe, readCache, () => null)
  const [gone, setGone] = useState(false)

  useEffect(() => {
    if (busy) return
    finished = true
    const timer = window.setTimeout(() => setGone(true), 360)
    return () => window.clearTimeout(timer)
  }, [busy])

  // Safety net: never trap a guest behind the splash if something upstream stalls.
  useEffect(() => {
    const timer = window.setTimeout(() => { finished = true; emit() }, 12_000)
    return () => window.clearTimeout(timer)
  }, [])

  if (gone) return null
  let cached: SplashCache | null = null
  try { cached = cachedRaw ? JSON.parse(cachedRaw) as SplashCache : null } catch { cached = null }
  const style = cached?.vars && cached.theme === theme ? cached.vars : undefined
  const km = lang === 'km'

  return (
    <div id="site-splash" className={`site-splash${busy ? '' : ' is-leaving'}`} style={style} role="status" aria-live="polite" aria-busy={busy}>
      <div className="site-splash-mark" aria-hidden="true">
        <span className="site-splash-ripple" />
        <span className="site-splash-ripple" />
        <span className="site-splash-logo">
          <span className="site-splash-steam"><i /><i /><i /></span>
          <svg viewBox="0 0 52 52" width="40" height="40" fill="none">
            <path d="M10 16h24l-3 20H13L10 16z" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" />
            <path d="M34 20h4a4 4 0 0 1 0 8h-4" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            <path d="M7 41h30" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
          </svg>
        </span>
      </div>
      <p id="site-splash-name" className="site-splash-name serif">{cached?.name || (km ? 'សូមស្វាគមន៍' : 'Welcome')}</p>
      <p className="site-splash-label">{km ? 'កំពុងរៀបចំតុរបស់អ្នក…' : 'Preparing your table…'}</p>
      <span className="site-splash-progress" aria-hidden="true"><i /></span>
    </div>
  )
}
