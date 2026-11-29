'use client'

import type { ReactNode } from 'react'
import { useTheme } from '@/lib/theme-context'

/*
 * In-page loading bones for the guest site: warm amber-tinted shapes that mirror the real content
 * (menu cards, order page, tracking), so nothing jumps when it arrives. The first-load screen is
 * SiteSplash; these show on later in-site navigation (and under the splash on first load).
 *
 * Motion is transform/opacity only. Lite profile (phones, low-end) pulses the region instead of
 * sweeping each bone; reduced motion is static. Colours follow the theme and the shop accent.
 */

function Bone({ className = '' }: { className?: string }) {
  return <span className={`skeleton block ${className}`} />
}

/** Announces the loading state once; `delayed` waits 150ms so quick loads never flash. */
export function SkeletonRegion({ label, delayed = false, className = '', children }: {
  label?: string; delayed?: boolean; className?: string; children: ReactNode
}) {
  const { lang } = useTheme()
  return (
    <div className={`${delayed ? 'site-skeleton-in' : ''} ${className}`} role="status" aria-live="polite">
      <span className="sr-only">{label ?? (lang === 'km' ? 'កំពុងផ្ទុក…' : 'Loading…')}</span>
      <div className="site-skeleton-pulse" aria-hidden="true">{children}</div>
    </div>
  )
}

/** Same shape as the home / order menu card: 4:3 photo, category + name, price. */
export function MenuCardBones({ count, className }: { count: number; className: string }) {
  return <div className={className}>
    {Array.from({ length: count }, (_, i) => <div key={i} className="card overflow-hidden rounded-xl border" style={{ borderColor: 'var(--bg-border)' }}>
      <Bone className="aspect-[4/3] rounded-none" />
      <div className="flex items-start justify-between gap-3 p-4">
        <div className="min-w-0 flex-1"><Bone className="h-3 w-16" /><Bone className="mt-2 h-4 w-3/4" /></div>
        <Bone className="h-4 w-12" />
      </div>
    </div>)}
  </div>
}

export const HOME_MENU_GRID = 'grid gap-4 sm:grid-cols-2 lg:grid-cols-4'
const ORDER_MENU_GRID = 'grid grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4'

/** Order page: shop banner, category chips, menu grid. */
export function OrderBones() {
  return <div className="mx-auto max-w-6xl space-y-6 px-4 pt-7 pb-10 sm:px-6">
    <Bone className="h-28 rounded-2xl" />
    <div className="flex gap-2 overflow-hidden">{[0, 1, 2, 3].map(i => <Bone key={i} className="h-10 w-24 shrink-0 rounded-full" />)}</div>
    <MenuCardBones count={8} className={ORDER_MENU_GRID} />
  </div>
}

/** Order tracking: status header, progress timeline, order summary. */
export function TrackingBones() {
  return <div className="mx-auto max-w-lg space-y-4 px-4 py-8">
    <Bone className="h-24 rounded-2xl" />
    <div className="card rounded-2xl border p-5" style={{ borderColor: 'var(--bg-border)' }}>
      {[0, 1, 2, 3].map(i => <div key={i} className="flex items-center gap-4 py-3"><Bone className="size-10 shrink-0 rounded-full" /><div className="flex-1"><Bone className="h-4 w-1/2" /><Bone className="mt-2 h-3 w-1/3" /></div></div>)}
    </div>
    <Bone className="h-48 rounded-2xl" />
  </div>
}

/** Generic page (home hero, about, contact, map): heading, intro lines and two content cards. */
export function PageBones() {
  return <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
    <Bone className="mb-3 h-3 w-28" />
    <Bone className="h-10 w-72 max-w-[80%]" />
    <Bone className="mt-5 h-4 w-full max-w-xl" /><Bone className="mt-3 h-4 w-2/3 max-w-xl" />
    <div className="mt-10 grid gap-4 md:grid-cols-2"><Bone className="aspect-[4/3] rounded-2xl" /><div className="space-y-4"><Bone className="h-24 rounded-2xl" /><Bone className="h-24 rounded-2xl" /><Bone className="h-24 rounded-2xl" /></div></div>
  </div>
}
