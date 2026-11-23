'use client'

import { cartItemKey } from '@/lib/sugar'
import { remainingQuantity } from '@/lib/cart-limits'
import { MenuImage } from '@/components/site/MenuImage'
import { ProductDetailModal } from '@/components/site/ProductDetailModal'
import { useTableCart } from '@/components/site/TableCartProvider'

import { useState, type CSSProperties } from 'react'
import { useSearchParams } from 'next/navigation'
import { Plus, Minus, FileText, ChevronRight, QrCode, Flower2, Sparkles } from 'lucide-react'
import { useGuestMenu } from '@/lib/use-guest-menu'
import { useRestaurant } from '@/components/site/RestaurantProvider'
import type { MenuItem } from '@/lib/types'
import { useTheme } from '@/lib/theme-context'
import { t } from '@/lib/i18n'
import { GuestWifi } from '@/components/site/GuestWifi'
import { SeasonalIcon } from '@/components/site/SeasonalIcon'
import { seasonalTemplates } from '@/lib/seasonal-template'
import { seasonalDecorFor } from '@/components/site/seasonal/registry'

export default function OrderContent() {
  const searchParams = useSearchParams()
  const table        = searchParams.get('table')
  const token        = searchParams.get('token')
  const canOrder     = Boolean(table?.trim() && token?.trim())
  const { lang }     = useTheme()
  const { cart, addItem, updateQty } = useTableCart()

  const { visit, template } = useRestaurant()
  const khmerNewYear = template === 'khmer_new_year'
  const decor = seasonalDecorFor(template)
  const themed = decor !== null
  const { items: menuItems, loading, error: menuError, reload: loadMenu } = useGuestMenu(table, token)
  const [selectedCategory,  setSelectedCategory]  = useState<string>('all')
  const [detailItem,        setDetailItem]        = useState<MenuItem | null>(null)

  const addToCartWithNotes = (item: MenuItem, qty: number, notes: string, sugarLevel?: number) => {
    if (!canOrder) return
    addItem(item, qty, notes, sugarLevel)
  }

  const categories   = ['all', ...new Set(menuItems.map(i => i.category))]
  const filteredItems = selectedCategory === 'all'
    ? menuItems
    : menuItems.filter(i => i.category === selectedCategory)

  if (!canOrder) return <main className="mx-auto flex min-h-[calc(60*var(--vh))] max-w-lg flex-col items-center justify-center gap-5 px-6 py-12 text-center" style={{ color: 'var(--text-primary)' }}><QrCode size={48} style={{ color: 'var(--primary)' }} aria-hidden="true" /><h1 className="serif text-3xl font-bold">{lang === 'km' ? 'ស្កេន QR នៅតុ ដើម្បីកុម្ម៉ង់' : 'Scan your table QR to order'}</h1><p className="text-base leading-8" style={{ color: 'var(--text-secondary)' }}>{lang === 'km' ? 'QR កូដនៅតុរបស់អ្នកនឹងបើកម៉ឺនុយហាង និងភ្ជាប់ការកុម្ម៉ង់ទៅតុរបស់អ្នក។ សូមទាក់ទងបុគ្គលិក ប្រសិនបើអ្នកត្រូវការជំនួយ។' : 'The QR code on your table opens this shop’s menu and connects your order to your table. Please ask a staff member if you need help.'}</p></main>

  /* ── Skeleton ── */
  if (loading) {
    return (
      <div className="mx-auto max-w-6xl px-6 py-10 space-y-6">
        <div className="skeleton h-28 rounded-2xl" />
        <div className="flex gap-2">
          {[1,2,3,4].map(i => <div key={i} className="skeleton h-10 w-24 rounded-full" />)}
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {[1,2,3,4,5,6,7,8].map(i => <div key={i} className="skeleton h-60 rounded-xl" />)}
        </div>
      </div>
    )
  }

  return (
    <div className={`pb-32 ${khmerNewYear ? 'khmer-new-year-menu' : ''}`}>
      {/* ── Page hero banner ── */}
      <div className={`page-banner ${khmerNewYear ? 'khmer-new-year-banner' : ''} ${themed ? 'season-banner' : ''}`}>
        {decor && <decor.BannerArt />}
        <div className="hero-grain" aria-hidden="true" />
        {khmerNewYear && <>
          <div className="khmer-banner-art khmer-banner-art-left" aria-hidden="true"><Flower2 className="size-full" strokeWidth={1} /><Sparkles className="khmer-banner-sparkle" strokeWidth={1.5} /></div>
          <div className="khmer-banner-art khmer-banner-art-right" aria-hidden="true"><Flower2 className="size-full" strokeWidth={1} /><Sparkles className="khmer-banner-sparkle" strokeWidth={1.5} /></div>
        </>}
        <div className="relative z-10">
          {khmerNewYear && <span className="khmer-menu-season-label"><SeasonalIcon template="khmer_new_year" className="size-4" />{lang === 'km' ? seasonalTemplates.khmer_new_year.labelKm : seasonalTemplates.khmer_new_year.label}</span>}
          <div className="table-chip mb-4">
            <span className="w-1.5 h-1.5 rounded-full" style={{ background: 'var(--fresh)' }} aria-hidden="true" />
            {t('tableLabel', lang)} {table ?? '—'}
          </div>
          <h1 className="serif font-bold mb-2" style={{ fontSize: 'clamp(1.8rem,calc(5*var(--vw)),2.8rem)', color: '#edf0f4', lineHeight: 1.2 }}>
            {visit?.restaurant.name ?? t('menuTitle', lang)}
          </h1>
          <p style={{ color: 'rgba(237,240,244,0.58)', fontSize: '0.9rem' }}>
            {t('menuSubtitle', lang)}
          </p>
        </div>
      </div>

      {/* ── Content area ── */}
      <div className="mx-auto max-w-6xl px-4 pt-7 sm:px-6">
        <div className={khmerNewYear ? 'khmer-menu-wifi' : ''}><GuestWifi /></div>

        {khmerNewYear && <div className="khmer-menu-intro"><div><p className="khmer-menu-overline">{lang === 'km' ? 'ម៉ឺនុយ' : 'THE MENU'}</p><h2>{lang === 'km' ? 'ជ្រើសរើសមុខដែលអ្នកចូលចិត្ត' : 'Choose something lovely'}</h2></div><Flower2 className="size-7" strokeWidth={1.5} aria-hidden="true" /></div>}

        {/* Category pills */}
        <div
          className={`flex gap-2 overflow-x-auto no-scrollbar pb-2 mb-6 ${khmerNewYear ? 'khmer-menu-categories' : ''}`}
          role="tablist"
          aria-label="Menu categories"
        >
          {categories.map(cat => {
            const active = selectedCategory === cat
            return (
              <button
                key={cat}
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(cat)}
                className={`flex-shrink-0 min-h-11 px-5 py-2 rounded-full text-sm font-semibold transition-all ${themed ? `season-category${active ? ' is-active' : ''}` : ''}`}
                style={
                  themed ? undefined : active
                    ? { background: 'var(--primary)', color: 'var(--text-invert)', boxShadow: 'var(--shadow-primary)' }
                    : { background: 'var(--bg-surface)', border: '1px solid var(--bg-border)', color: 'var(--text-secondary)' }
                }
              >
                {khmerNewYear && active && <Flower2 className="mr-2 inline size-4 align-[-3px]" aria-hidden="true" />}
                {cat === 'all' ? t('allCategories', lang) : cat}
              </button>
            )
          })}
        </div>

        {menuError && <p role="alert" className="mb-4">{lang === 'km' ? 'មិនអាចទាញយកមុខម្ហូបបានទេ។ សូមព្យាយាមម្តងទៀត។' : 'Could not load the menu.'} <button onClick={() => void loadMenu()} className="underline">{lang === 'km' ? 'ព្យាយាមម្តងទៀត' : 'Try again'}</button></p>}
        {/* Menu grid */}
        <div className="grid grid-cols-1 min-[480px]:grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 sm:gap-4 mb-8">
          {filteredItems.map((item, index) => {
            const inCart  = cart.find(c => c.id === item.id)
            const inQty   = cart.filter(line => line.id === item.id).reduce((sum, line) => sum + line.quantity, 0)
            const addRemaining = remainingQuantity(cart, item, inCart?.notes ?? '', inCart?.sugar_level)


            return (
              <div
                key={item.id}
                className="hover-3d group w-full h-full cursor-pointer"
                onClick={() => setDetailItem(item)}
                data-reveal={themed ? '' : undefined}
                style={themed ? { '--reveal-i': index % 4 } as CSSProperties : undefined}
              >
                <article className={`card flex flex-col h-full overflow-hidden ${khmerNewYear ? 'khmer-menu-product' : ''} ${themed ? 'season-menu-card relative' : ''}`} style={{ zIndex: 2, pointerEvents: 'none' }}>
                  {/* ── Image — tap opens detail ── */}
                  <div
                    className="relative w-full overflow-hidden flex-shrink-0"
                    style={{ height: 150, background: 'var(--bg-elevated)' }}
                    onClick={() => setDetailItem(item)}
                    role="button"
                    tabIndex={0}
                    aria-label={`${lang === 'km' ? item.name_km : item.name_en} — ${t('tapForDetail', lang)}`}
                    onKeyDown={e => {
                      if (e.key === 'Enter' || e.key === ' ') {
                        e.preventDefault()
                        setDetailItem(item)
                      }
                    }}
                  >
                    <MenuImage src={item.image_url}
                        alt={lang === 'km' ? item.name_km : item.name_en}
                        className="w-full h-full object-cover"
                        loading="lazy">
                      <div className="w-full h-full dish-ph flex items-center justify-center" style={{ color: 'var(--primary)', opacity: 0.5 }}>
                        <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" aria-hidden="true">
                          <path d="M18 8h1a4 4 0 0 1 0 8h-1"/>
                          <path d="M2 8h16v9a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4V8z"/>
                        </svg>
                      </div>
                    </MenuImage>

                    {khmerNewYear && <span className="khmer-menu-product-flower" aria-hidden="true"><Flower2 className="size-5" strokeWidth={1.5} /></span>}

                    {/* Category tag */}
                    <span
                      className="tag-fresh absolute top-2 left-2"
                      style={{ backdropFilter: 'blur(6px)' }}
                    >
                      {item.category}
                    </span>

                    {/* In-cart badge */}
                    {inQty > 0 && (
                      <span
                        className="absolute top-2 right-2 w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-bold"
                        style={{ background: 'var(--primary)', color: 'var(--text-invert)', boxShadow: 'var(--shadow-primary)' }}
                        aria-label={`${inQty} in cart`}
                      >
                        {inQty}
                      </span>
                    )}

                    {/* "Tap for detail" hint overlay */}
                    <div
                      className="absolute bottom-0 left-0 right-0 flex items-center justify-center gap-1 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity"
                      style={{ background: 'rgba(0,0,0,0.5)', backdropFilter: 'blur(4px)' }}
                      aria-hidden="true"
                    >
                      <ChevronRight className="w-3 h-3" style={{ color: 'var(--fresh-light)' }} />
                      <span className="text-[10px] font-semibold" style={{ color: 'var(--fresh-light)' }}>
                        {t('tapForDetail', lang)}
                      </span>
                    </div>
                  </div>

                  {/* ── Info row ── */}
                  <div
                    className="p-3 flex flex-col gap-1.5 flex-1"
                    onClick={() => setDetailItem(item)}
                  >
                    <p className="font-semibold text-sm leading-snug line-clamp-1" style={{ color: 'var(--text-primary)' }}>
                      {lang === 'km' ? item.name_km : item.name_en}
                    </p>
                    <p className="text-[11px] line-clamp-1" style={{ color: 'var(--text-dim)' }}>
                      {lang === 'km' ? item.name_en : item.name_km}
                    </p>

                    {/* Notes indicator */}
                    {inCart?.notes && (
                      <div className="flex items-center gap-1">
                        <FileText className="w-3 h-3 flex-shrink-0" style={{ color: 'var(--fresh)' }} aria-hidden="true" />
                        <p className="text-[10px] truncate italic" style={{ color: 'var(--fresh)' }}>
                          {inCart.notes}
                        </p>
                      </div>
                    )}
                  </div>

                  {/* ── Price + quick-add row ── */}
                  <div
                    className="px-3 pb-3 flex flex-col items-stretch gap-2"
                    onClick={e => e.stopPropagation()}
                  >
                    <span className="font-bold text-sm" style={{ color: 'var(--primary)' }}>
                      ${item.price.toFixed(2)}
                    </span>

                    {!canOrder ? (
                      <span className="text-xs font-semibold text-right" style={{ color: 'var(--text-secondary)' }}>
                        {t('mustScanInShop', lang)}
                      </span>
                    ) : inQty > 0 && !item.sugar_levels?.length ? (
                      /* Inline stepper when already in cart */
                      <div className="qty-stepper self-end" role="group" aria-label={`Quantity of ${item.name_en}`}>
                        <button
                          onClick={() => inCart && updateQty(cartItemKey(inCart), -1)}
                          aria-label="Remove one"
                          style={{ pointerEvents: 'auto' }}
                        >
                          <Minus className="w-3.5 h-3.5" />
                        </button>
                        <span aria-live="polite">{inQty}</span>
                        <button
                          onClick={() => addToCartWithNotes(item, 1, inCart?.notes ?? '', inCart?.sugar_level)}
                          disabled={addRemaining === 0}
                          aria-label="Add one more"
                          style={{ pointerEvents: 'auto' }}
                        >
                          <Plus className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    ) : (
                      /* Add button → opens detail modal */
                      <button
                        onClick={() => setDetailItem(item)}
                        className="size-11 self-end flex items-center justify-center rounded-lg transition-all active:scale-90"
                        style={{
                          background: 'var(--primary)',
                          color: 'var(--text-invert)',
                          boxShadow: 'var(--shadow-primary)',
                          pointerEvents: 'auto',
                        }}
                        aria-label={`${t('addToCart', lang)} ${lang === 'km' ? item.name_km : item.name_en}`}
                      >
                        <Plus className="w-4 h-4" />
                      </button>
                    )}
                  </div>
                </article>
                {Array.from({ length: 8 }, (_, zone) => <div key={zone} aria-hidden="true" />)}
              </div>
            )
          })}
        </div>
        {!menuError && filteredItems.length === 0 && <div className={`menu-empty-state ${khmerNewYear ? 'khmer-menu-empty' : ''}`} role="status">
          {khmerNewYear && <Flower2 className="menu-empty-flower" strokeWidth={1.1} aria-hidden="true" />}
          <div className="relative z-10"><h3>{selectedCategory === 'all' ? (lang === 'km' ? 'មិនទាន់មានមុខម្ហូបនៅឡើយទេ' : 'The menu is coming soon') : (lang === 'km' ? 'មិនមានមុខម្ហូបក្នុងប្រភេទនេះទេ' : 'Nothing in this category yet')}</h3><p>{lang === 'km' ? 'សូមពិនិត្យមើលម្តងទៀតនៅពេលក្រោយ។' : 'Please check back shortly or choose another category.'}</p></div>
        </div>}
      </div>

      {/* ══════════════════════════════════════════════
          PRODUCT DETAIL MODAL
          ══════════════════════════════════════════════ */}
      {detailItem && (
        <ProductDetailModal
          key={detailItem.id}
          item={detailItem}
          canOrder={canOrder}
          lang={lang}
          cartQty={cart.filter(c => c.id === detailItem.id).reduce((sum, line) => sum + line.quantity, 0)}
          cart={cart}
          onClose={() => setDetailItem(null)}
          onAdd={(item, qty, notes, sugarLevel) => {
            addToCartWithNotes(item, qty, notes, sugarLevel)
            /* Keep modal open so user can see confirmation */
          }}
        />
      )}

    </div>
  )
}
