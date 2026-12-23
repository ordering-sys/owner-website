import type { ReactNode } from 'react'
import { VALENTINE_IMAGES, type ValentineSlot } from '@/components/site/valentine/images'

/** The Canva picture listed for one slot in ./images.ts, or null to keep the built-in drawing. */
export function themeImage(slot: ValentineSlot, images: Partial<Record<ValentineSlot, string>> = VALENTINE_IMAGES): string | null {
  return images[slot] ?? null
}

/** Renders the slot's Canva picture, or the built-in drawing when the slot has none. */
export function ThemeSlot({ slot, className = '', eager = false, images = VALENTINE_IMAGES, children }: { slot: ValentineSlot; className?: string; eager?: boolean; images?: Partial<Record<ValentineSlot, string>>; children: ReactNode }) {
  const url = themeImage(slot, images)
  if (!url) return <>{children}</>
  // Decorative pictures from public/: plain <img> keeps the size and transparency as exported.
  // eslint-disable-next-line @next/next/no-img-element
  return <img src={url} alt="" aria-hidden="true" draggable={false} decoding="async" loading={eager ? 'eager' : 'lazy'} fetchPriority={eager ? 'high' : undefined} className={`vl-slot-img ${className}`} />
}
