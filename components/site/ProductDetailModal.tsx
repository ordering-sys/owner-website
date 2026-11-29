'use client'

import { MenuImage } from '@/components/site/MenuImage'
import { useEffect, useRef, useState } from 'react'
import { Check, ShoppingCart, Plus, Minus, X, FileText, Coffee } from 'lucide-react'
import type { CartItem, MenuItem } from '@/lib/types'
import { remainingQuantity } from '@/lib/cart-limits'
import { t } from '@/lib/i18n'
import { categoryLabel } from '@/lib/category'

interface DetailModalProps {
  item: MenuItem
  lang: 'en' | 'km'
  cartQty: number
  cart: CartItem[]
  canOrder: boolean
  onClose: () => void
  onAdd?: (item: MenuItem, qty: number, notes: string, sugarLevel?: number) => void
}

/*
 * Menu item detail. Phones: a bottom sheet with a short photo. From 768px: photo on the left,
 * details on the right, so everything fits without scrolling. The quantity stepper and the Add
 * button (with the line total) live together in the footer, so they are always in view. Cart limits
 * (lib/cart-limits) cap the stepper; the description and note only take space when used.
 */
export function ProductDetailModal({ item, lang, cartQty, cart, canOrder, onClose, onAdd }: DetailModalProps) {
  const [sugarLevel, setSugarLevel] = useState<number | undefined>(item.default_sugar_level ?? item.sugar_levels?.[0])
  const [qty, setQty] = useState(1)
  const [notes, setNotes] = useState('')
  const [noteOpen, setNoteOpen] = useState(false)
  const [added, setAdded] = useState(false)
  const closeButtonRef = useRef<HTMLButtonElement>(null)
  const addedTimer = useRef<number | null>(null)

  /* Lock page scroll and move focus into the dialog; restore both on close. */
  useEffect(() => {
    const prev = document.body.style.overflow
    const previousFocus = document.activeElement instanceof HTMLElement ? document.activeElement : null
    document.body.style.overflow = 'hidden'
    closeButtonRef.current?.focus()
    return () => {
      document.body.style.overflow = prev
      if (addedTimer.current !== null) window.clearTimeout(addedTimer.current)
      previousFocus?.focus()
    }
  }, [])

  const sugarLevels = item.sugar_levels ?? []
  const remaining = remainingQuantity(cart, item, notes, sugarLevel)
  const selectedQty = Math.min(qty, Math.max(1, remaining))
  const subtotal = (item.price * selectedQty).toFixed(2)
  const primaryName = lang === 'km' ? item.name_km : item.name_en
  const secondaryName = lang === 'km' ? item.name_en : item.name_km
  const canAdd = canOrder && item.available && Boolean(onAdd) && remaining > 0
  const sugarText = (level: number) => level === 0 ? t('noSugar', lang) : `${level}${t('sugarPercent', lang)}`

  function handleAdd() {
    if (!canAdd || !onAdd) return
    onAdd(item, selectedQty, notes, sugarLevel)
    setAdded(true)
    if (addedTimer.current !== null) window.clearTimeout(addedTimer.current)
    addedTimer.current = window.setTimeout(() => setAdded(false), 1800)
  }

  /* Changing options can change how many more fit in the cart; keep the stepper within it. */
  function clampTo(nextNotes: string, nextSugar: number | undefined) {
    setQty(current => Math.min(current, Math.max(1, remainingQuantity(cart, item, nextNotes, nextSugar))))
  }

  return (
    <div className="modal-backdrop anim-fade" role="dialog" aria-modal="true" aria-label={primaryName}
      onKeyDown={e => e.key === 'Escape' && onClose()}>
      <div className="absolute inset-0" style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(2px)' }} onClick={onClose} aria-hidden="true" />

      <div className="modal-panel product-modal">
        <button ref={closeButtonRef} type="button" onClick={onClose} className="product-modal-close" aria-label={t('detailClose', lang)}>
          <X className="size-4" aria-hidden="true" />
        </button>

        {/* ── Photo ── */}
        <div className="product-modal-media">
          <MenuImage src={item.image_url} alt={primaryName} className="size-full object-cover">
            <div className="flex size-full flex-col items-center justify-center gap-2" style={{ color: 'var(--text-dim)' }}>
              <Coffee className="size-12 opacity-40" aria-hidden="true" />
              <span className="text-xs">{categoryLabel(item, lang)}</span>
            </div>
          </MenuImage>
        </div>

        <div className="product-modal-main">
          {/* ── Details (scrolls if needed) ── */}
          <div className="product-modal-body">
            <div className="flex flex-wrap items-center gap-2">
              <span className="tag-fresh">{categoryLabel(item, lang)}</span>
              {cartQty > 0 && (
                <span className="inline-flex items-center gap-1 rounded-full px-2 py-0.5 text-[11px] font-bold" style={{ background: 'var(--primary-glow)', color: 'var(--primary)' }}>
                  <ShoppingCart className="size-3" aria-hidden="true" />{cartQty} {t('inCartBadge', lang)}
                </span>
              )}
              {!item.available && (
                <span className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] font-bold" style={{ background: 'rgb(224 82 82 / 12%)', color: 'var(--red-err)' }}>
                  <span className="size-1.5 rounded-full" style={{ background: 'var(--red-err)' }} aria-hidden="true" />{t('unavailable', lang)}
                </span>
              )}
            </div>

            {/* Name (and the other-language name) on the left, price on the right. */}
            <div className="mt-2.5 flex items-start justify-between gap-4">
              <div className="min-w-0">
                <h2 className="serif text-xl font-bold leading-snug" style={{ color: 'var(--text-primary)' }}>{primaryName}</h2>
                {secondaryName && secondaryName !== primaryName && <p className="mt-0.5 text-sm" style={{ color: 'var(--text-secondary)' }}>{secondaryName}</p>}
              </div>
              <p className="serif shrink-0 text-xl font-bold tabular-nums" style={{ color: 'var(--primary)' }}>${item.price.toFixed(2)}</p>
            </div>

            {item.description && <p className="mt-3 text-sm leading-relaxed" style={{ color: 'var(--text-secondary)' }}>{item.description}</p>}

            {sugarLevels.length > 0 && (
              <fieldset className="mt-5">
                <legend className="flex w-full items-baseline justify-between gap-3 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                  {t('sugarLevel', lang)}
                  {sugarLevel !== undefined && <span className="text-xs font-medium" style={{ color: 'var(--primary)' }}>{sugarText(sugarLevel)}</span>}
                </legend>
                <div className="product-sugar mt-2" style={{ gridTemplateColumns: `repeat(${sugarLevels.length}, minmax(0, 1fr))` }}>
                  {sugarLevels.map(level => (
                    <button key={level} type="button" aria-pressed={sugarLevel === level} aria-label={sugarText(level)}
                      onClick={() => { setSugarLevel(level); clampTo(notes, level) }}>
                      {level}%
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            <div className="mt-3">
              {noteOpen || notes ? (
                <label className="block">
                  <span className="mb-2 flex items-center gap-2 text-sm font-semibold" style={{ color: 'var(--text-primary)' }}>
                    <FileText className="size-4" style={{ color: 'var(--fresh)' }} aria-hidden="true" />
                    {t('notesLabel', lang)}
                    <span className="ml-auto text-[11px] font-normal" style={{ color: 'var(--text-dim)' }}>{notes.length}/200</span>
                  </span>
                  <textarea className="notes-textarea" rows={2} maxLength={200} autoFocus={!notes}
                    placeholder={t('notesPlaceholder', lang)} value={notes}
                    onChange={e => { setNotes(e.target.value); clampTo(e.target.value, sugarLevel) }} />
                  <span className="mt-1 block text-[11px]" style={{ color: 'var(--text-dim)' }}>{t('notesHint', lang)}</span>
                </label>
              ) : (
                <button type="button" onClick={() => setNoteOpen(true)} className="product-note-toggle">
                  <Plus className="size-4" aria-hidden="true" />{t('addNote', lang)}
                </button>
              )}
            </div>
          </div>

          {/* ── Footer: quantity + add, always visible ── */}
          <div className="product-modal-footer">
            {canOrder && item.available && remaining === 0 && !added && (
              <p role="status" className="mb-2 text-xs" style={{ color: 'var(--text-secondary)' }}>{t('limitReached', lang)}</p>
            )}
            <div className="flex items-center gap-3">
              {canOrder && item.available && (
                <div className="qty-stepper shrink-0" role="group" aria-label={t('detailQty', lang)}>
                  <button type="button" onClick={() => setQty(Math.max(1, selectedQty - 1))} disabled={selectedQty <= 1}
                    aria-label={lang === 'km' ? 'បន្ថយបរិមាណ' : 'Decrease quantity'} style={{ opacity: selectedQty <= 1 ? 0.35 : 1 }}>
                    <Minus className="size-4" aria-hidden="true" />
                  </button>
                  <span aria-live="polite" aria-atomic="true">{selectedQty}</span>
                  <button type="button" onClick={() => setQty(current => Math.min(current + 1, remaining))} disabled={selectedQty >= remaining}
                    aria-label={lang === 'km' ? 'បង្កើនបរិមាណ' : 'Increase quantity'} style={{ opacity: selectedQty >= remaining ? 0.35 : 1 }}>
                    <Plus className="size-4" aria-hidden="true" />
                  </button>
                </div>
              )}
              <button type="button" onClick={handleAdd} disabled={!canAdd} className="btn-fresh product-add flex-1" aria-live="polite">
                {!canOrder ? t('mustScanInShop', lang)
                  : !item.available ? t('unavailable', lang)
                    : added ? <><Check className="size-5" aria-hidden="true" /> {t('detailAddMore', lang)}</>
                      : <span className="whitespace-nowrap">
                          {/* Short label on phones so it never wraps; the full one from sm up. */}
                          <span className="sm:hidden">{t('addShort', lang)}</span>
                          <span className="hidden sm:inline">{t('detailAddToOrder', lang)}</span>
                          <span className="tabular-nums opacity-90"> · ${subtotal}</span>
                        </span>}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
