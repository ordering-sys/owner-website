import type { CSSProperties, ReactNode } from 'react'
import type { Order } from '@/lib/types'
import type { Lang } from '@/lib/i18n'

/*
 * Order-tracking visuals: one small hand-drawn icon family (24px grid, 1.8 stroke, round joins)
 * so every status reads as one set, plus the status hero and the progress track.
 *
 * Weight: inline SVG paths only — no icon font, images or animation library. Motion is CSS on HTML
 * wrappers using transform/opacity (the SVGs themselves never animate); lite profile trims it and
 * reduced motion turns it off (see `.track-*` in globals.css).
 */

type IconName = 'receipt' | 'pot' | 'cloche' | 'check' | 'cup' | 'cross' | 'alert'

const PATHS: Record<IconName, ReactNode> = {
  receipt: <><path d="M6 3h12v18l-2-1.4-2 1.4-2-1.4-2 1.4-2-1.4-2 1.4V3Z" /><path d="M9 8h6M9 11.5h6M9 15h3.5" /></>,
  pot: <><path d="M8 9.5a4 2.5 0 0 1 8 0" /><path d="M12 5.5V7" /><path d="M5 10h14" /><path d="M6 10v5.5A4.5 4.5 0 0 0 10.5 20h3a4.5 4.5 0 0 0 4.5-4.5V10" /><path d="M3 12.5h3M18 12.5h3" /></>,
  cloche: <><path d="M4.5 16.5a7.5 7.5 0 0 1 15 0" /><path d="M3 16.5h18" /><path d="M12 6.5V9" /><path d="M10.5 6.5h3" /><path d="M6 20h12" /></>,
  check: <path d="M5 12.5 9.5 17 19 7.5" />,
  cup: <><path d="M5 9h11v4.5A5.5 5.5 0 0 1 10.5 19h0A5.5 5.5 0 0 1 5 13.5V9Z" /><path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16" /><path d="M3.5 21.5h14" /></>,
  cross: <path d="M7 7l10 10M17 7 7 17" />,
  alert: <><path d="M10.3 4.2 2.9 17.3A2 2 0 0 0 4.6 20h14.8a2 2 0 0 0 1.7-2.7L13.7 4.2a2 2 0 0 0-3.4 0Z" /><path d="M12 9.5v4M12 16.8v.2" /></>,
}

export function TrackIcon({ name, size = 24, className }: { name: IconName; size?: number; className?: string }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">{PATHS[name]}</svg>
}

const HERO: Record<Order['status'], { icon: IconName; tone: string; en: string; km: string }> = {
  pending: { icon: 'receipt', tone: 'var(--blue-info)', en: 'We’ve received your order.', km: 'យើងបានទទួលការកុម្ម៉ង់របស់អ្នកហើយ។' },
  preparing: { icon: 'pot', tone: 'var(--amber-warn)', en: 'The kitchen is preparing it now.', km: 'ផ្ទះបាយកំពុងរៀបចំឥឡូវនេះ។' },
  ready: { icon: 'cloche', tone: 'var(--green-ok)', en: 'Your order is ready — enjoy!', km: 'ការកុម្ម៉ង់របស់អ្នករួចរាល់ហើយ — សូមអញ្ជើញ!' },
  completed: { icon: 'cup', tone: 'var(--primary)', en: 'Your order has been served.', km: 'ការកុម្ម៉ង់របស់អ្នកត្រូវបានបម្រើរួចហើយ។' },
  cancelled: { icon: 'cross', tone: 'var(--red-err)', en: 'This order was cancelled.', km: 'ការកុម្ម៉ង់នេះត្រូវបានបោះបង់។' },
}

/** Big status icon with a calm halo; steam while cooking, a ripple while waiting. */
export function StatusHero({ status, lang }: { status: Order['status']; lang: Lang }) {
  const hero = HERO[status] ?? HERO.pending
  const live = status === 'pending' || status === 'preparing'
  return <div className="flex flex-col items-center">
    <div className={`track-hero${live ? ' is-live' : ''}${status === 'ready' ? ' is-ready' : ''}`} style={{ '--tone': hero.tone } as CSSProperties} aria-hidden="true">
      {live && <span className="track-hero-ripple" />}
      {status === 'preparing' && <span className="track-steam"><i /><i /><i /></span>}
      <TrackIcon name={hero.icon} size={40} />
    </div>
    <p className="mt-3 text-sm" style={{ color: 'var(--text-secondary)' }}>{lang === 'km' ? hero.km : hero.en}</p>
  </div>
}

/**
 * Three-step progress. The track spans from the first step's centre to the last; the fill scales along
 * it (no width maths that can overflow) and a light runs along the fill while the order is in progress.
 */
export function OrderProgress({ currentIndex, steps }: { currentIndex: number; steps: { key: string; label: string }[] }) {
  const icons: IconName[] = ['receipt', 'pot', 'cloche']
  const last = steps.length - 1
  const progress = Math.min(Math.max(currentIndex, 0), last) / last
  const running = currentIndex >= 0 && currentIndex < last
  return <div className="relative mt-7">
    <div className="track-line" style={{ left: `${50 / steps.length}%`, right: `${50 / steps.length}%` }} aria-hidden="true">
      <span className={`track-fill${running ? ' is-running' : ''}`} style={{ transform: `scaleX(${progress})` }} />
    </div>
    <ol className="relative flex">
      {steps.map((step, index) => {
        const done = currentIndex > index
        const active = currentIndex === index
        return <li key={step.key} className="flex w-full flex-col items-center gap-2" aria-current={active ? 'step' : undefined}>
          <span className={`track-step${done ? ' is-done' : active ? ' is-active' : ''}`} aria-hidden="true">
            <TrackIcon name={done ? 'check' : icons[index] ?? 'receipt'} size={18} />
          </span>
          <span className="text-[11px] font-semibold" style={{ color: done || active ? 'var(--text-primary)' : 'var(--text-dim)' }}>{step.label}</span>
        </li>
      })}
    </ol>
  </div>
}
