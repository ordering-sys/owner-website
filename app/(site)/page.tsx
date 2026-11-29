'use client'

import Link from 'next/link'
import type { CSSProperties } from 'react'
import { ArrowRight, MapPin, QrCode, UtensilsCrossed } from 'lucide-react'
import { CoffeeBeanRain } from '@/components/site/CoffeeBeanRain'
import { Hero3DShowcase } from '@/components/site/Hero3DShowcase'
import { MenuImage } from '@/components/site/MenuImage'
import { ShopPhoto } from '@/components/site/ShopPhoto'
import { customHeroImages } from '@/lib/shop-images'
import { useRestaurant } from '@/components/site/RestaurantProvider'
import { useGuestMenu } from '@/lib/use-guest-menu'
import { useTheme } from '@/lib/theme-context'
import { tableQs } from '@/lib/table-qs'
import { t } from '@/lib/i18n'
import { seasonalTemplates } from '@/lib/seasonal-template'
import { SeasonalIcon } from '@/components/site/SeasonalIcon'
import { HOME_MENU_GRID, MenuCardBones, SkeletonRegion } from '@/components/site/SiteSkeleton'
import { useSplashHold } from '@/components/site/SiteSplash'
import { TemplatePreviewContent } from '@/components/site/TemplatePreviewContent'
import { seasonalDecorFor } from '@/components/site/seasonal/registry'
import { categoryLabel } from '@/lib/category'

export default function OwnerHome() {
  const { visit, table, token, template, preview } = useRestaurant()
  const decor = seasonalDecorFor(template)
  const themed = decor !== null
  const { lang } = useTheme()
  const qs = tableQs(table, token)
  const restaurant = visit?.restaurant
  const { items, loading } = useGuestMenu(table, token)
  useSplashHold(loading)
  const featuredItems = items.filter(item => item.available).slice(0, 4)

  if (preview) return <TemplatePreviewContent />
  if (!table.trim() || !token.trim()) return <main className="mx-auto flex min-h-[calc(60*var(--vh))] max-w-lg flex-col items-center justify-center gap-5 px-6 py-12 text-center" style={{ color: 'var(--text-primary)' }}><QrCode size={48} style={{ color: 'var(--primary)' }} aria-hidden="true" /><h1 className="serif text-3xl font-bold">{lang === 'km' ? 'ស្កេន QR នៅតុ ដើម្បីបើកទំព័រដើម' : 'Scan your table QR to open Home'}</h1><p className="text-base leading-8" style={{ color: 'var(--text-secondary)' }}>{lang === 'km' ? 'QR កូដនៅតុរបស់អ្នកនឹងបើកទំព័រហាង និងម៉ឺនុយ។ សូមទាក់ទងបុគ្គលិក ប្រសិនបើអ្នកត្រូវការជំនួយ។' : 'The QR code on your table opens this restaurant’s home page and menu. Please ask a staff member if you need help.'}</p></main>

  return <main className="overflow-x-clip">
    <section className="hero-section">
      <div className="hero-bg" aria-hidden="true" />
      <div className="hero-grain" aria-hidden="true" />
      {!decor && <CoffeeBeanRain />}
      {decor && <decor.Hero />}
      <div className="hero-content mx-auto grid w-full max-w-6xl items-center gap-8 px-5 py-12 sm:px-6 sm:py-16 lg:grid-cols-2 lg:gap-12 lg:py-24">
      <div>
        <p className="label-overline mb-4">{t('heroBadge', lang)}</p>
        {decor ? <decor.Greeting lang={lang} className="mb-4" /> : template && <p className="seasonal-ribbon mb-4"><SeasonalIcon template={template} />{lang === 'km' ? seasonalTemplates[template].labelKm : seasonalTemplates[template].label}</p>}
        <h1 className="heading-hero max-w-xl" style={{ color: 'var(--text-primary)' }}>{restaurant?.name ?? t('cafeName', lang)}</h1>
        <p className="mt-5 max-w-xl text-base leading-8" style={{ color: 'var(--text-secondary)' }}>
          {restaurant?.description ?? t('storyDesc', lang)}
        </p>
        {table && <p className="mt-4 text-sm font-semibold" style={{ color: 'var(--primary)' }}>{t('tableSeated', lang)} {table}</p>}
        <div className="mt-8 flex flex-wrap gap-3">
          <Link href={`/order${qs}`} className="btn-primary inline-flex min-h-12 items-center gap-2 px-5">
            <UtensilsCrossed className="size-4" aria-hidden="true" /> {t('navOrderNow', lang)}
          </Link>
          <Link href={`/map${qs}`} className="btn-outline inline-flex min-h-12 items-center gap-2 px-5">
            <MapPin className="size-4" aria-hidden="true" /> {t('navMap', lang)}
          </Link>
        </div>
      </div>
      <Hero3DShowcase customImages={customHeroImages(restaurant?.heroImageUrl, restaurant?.heroSecondImageUrl)} />
      </div>
    </section>

    <section className="border-t" style={{ borderColor: 'var(--bg-border)' }} aria-labelledby="home-menu-title">
      <div className="mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="label-overline mb-2">{t('popularBadge', lang)}</p>
            <h2 id="home-menu-title" className="heading-section">{t('menuTitle', lang)}</h2>
          </div>
          <Link href={`/order${qs}`} className="footer-link inline-flex min-h-12 items-center gap-2 font-semibold">
            {t('viewFullMenu', lang)} <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </div>
        {loading ? <SkeletonRegion label={lang === 'km' ? 'កំពុងផ្ទុកម៉ឺនុយ' : 'Loading menu'}><MenuCardBones count={4} className={HOME_MENU_GRID} /></SkeletonRegion> :featuredItems.length > 0 ? <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {featuredItems.map((item, index) => <Link key={item.id} href={`/order${qs}`} data-tilt={themed ? '' : undefined} data-reveal={themed ? '' : undefined} className={`card card-hover group overflow-hidden rounded-xl border ${themed ? 'season-menu-card' : ''}`} style={themed ? { textDecoration: 'none', '--reveal-i': index } as CSSProperties : { borderColor: 'var(--bg-border)', textDecoration: 'none' }}>
            <div className="aspect-[4/3] overflow-hidden" style={{ background: 'var(--bg-elevated)' }}>
              <MenuImage src={item.image_url} alt={lang === 'km' ? item.name_km : item.name_en} className="size-full object-cover transition-transform duration-150 group-hover:scale-105">
                <div className="flex size-full items-center justify-center"><UtensilsCrossed className="size-8" style={{ color: 'var(--text-dim)' }} aria-hidden="true" /></div>
              </MenuImage>
            </div>
            {decor && <decor.MenuTag index={index} />}
            <div className="flex items-start justify-between gap-3 p-4">
              <div>
                <p className="mb-1 text-xs" style={{ color: 'var(--text-secondary)' }}>{categoryLabel(item, lang)}</p>
                <h3 className="font-semibold" style={{ color: 'var(--text-primary)' }}>{lang === 'km' ? item.name_km : item.name_en}</h3>
              </div>
              <span className="shrink-0 font-bold" style={{ color: 'var(--primary)' }}>${item.price.toFixed(2)}</span>
            </div>
          </Link>)}
        </div> : <p className="text-sm leading-7" style={{ color: 'var(--text-secondary)' }}>{lang === 'km' ? 'មិនទាន់មានមុខម្ហូបនៅឡើយទេ។' : 'No menu items are available yet.'}</p>}
      </div>
    </section>

    <section className={`border-t ${themed ? 'relative season-steps' : ''}`} style={themed ? { borderColor: 'var(--bg-border)' } : { borderColor: 'var(--bg-border)', background: 'var(--bg-surface)' }} aria-labelledby="home-how-title">
      {decor && <decor.SectionTopper />}
      <div className="relative mx-auto max-w-6xl px-5 py-12 sm:px-6 sm:py-16">
        <p className={`label-overline mb-2 ${themed ? 'season-label' : ''}`}>{decor && <decor.LabelMark />}{t('howBadge', lang)}</p>
        <h2 id="home-how-title" className={`heading-section ${themed ? 'mb-3' : 'mb-8'}`}>{t('howTitle', lang)}</h2>
        {decor && <div className="mb-8"><decor.HeadingRule /></div>}
        <div className="grid gap-4 md:grid-cols-3">
          {[
            { Icon: QrCode, title: t('how1Title', lang), description: t('how1Desc', lang) },
            { Icon: UtensilsCrossed, title: t('how2Title', lang), description: t('how2Desc', lang) },
            { Icon: ArrowRight, title: t('how3Title', lang), description: t('how3Desc', lang) },
          ].map(({ Icon, title, description }, index) => <article key={title} data-tilt={themed ? '' : undefined} data-reveal={themed ? '' : undefined} className={`home-step-card relative overflow-hidden rounded-xl border p-6 ${themed ? 'season-step-card' : ''}`} style={themed ? { '--reveal-i': index } as CSSProperties : { borderColor: 'var(--bg-border)', background: 'var(--bg-base)' }}>
            {decor ? <decor.StepArt index={index} /> : <Icon className="mb-5 size-6" style={{ color: 'var(--primary)' }} aria-hidden="true" />}
            <h3 className="relative z-10 mb-2 font-bold" style={{ color: 'var(--text-primary)' }}>{title}</h3>
            <p className="relative z-10 text-sm leading-6" style={{ color: 'var(--text-secondary)' }}>{description}</p>
          </article>)}
        </div>
      </div>
    </section>

    <section className={`border-t ${themed ? 'season-story' : ''}`} style={{ borderColor: 'var(--bg-border)' }} aria-labelledby="home-about-title">
      <div className={`mx-auto grid max-w-6xl items-center gap-8 px-5 py-12 sm:px-6 sm:py-16 md:grid-cols-2 md:gap-12 `}>
        {/* The frame decoration hangs past the photo's edges, so it sits outside the clipped image box. */}
        <div className="relative" data-reveal={themed ? '' : undefined}>
          <div className={`relative aspect-[4/3] overflow-hidden rounded-2xl border ${themed ? 'season-photo' : ''}`} style={{ borderColor: 'var(--bg-border)', background: 'var(--bg-surface)' }}>
            <ShopPhoto src={restaurant?.storyImageUrl} alt={lang === 'km' ? `រូបភាពហាង ${restaurant?.name ?? ''}`.trim() : `${restaurant?.name ?? 'Shop'} photo`} defaultAlt={lang === 'km' ? 'កាហ្វេនៅក្នុងពែង' : 'Coffee in a cup'} sizes="(max-width: 767px) 100vw, 50vw" />
          </div>
          {decor && <decor.PhotoDecor />}
        </div>
        <div data-reveal={themed ? '' : undefined} style={themed ? { '--reveal-i': 2 } as CSSProperties : undefined}>
          <p className={`label-overline mb-2 ${themed ? 'season-label' : ''}`}>{decor && <decor.LabelMark />}{t('storyBadge', lang)}</p>
          <h2 id="home-about-title" className={`heading-section ${themed ? 'mb-3' : 'mb-4'}`}>{restaurant?.name ?? t('storyTitle', lang)}</h2>
          {decor && <div className="mb-5"><decor.HeadingRule /></div>}
          <p className="mb-5 text-base leading-8" style={{ color: 'var(--text-secondary)' }}>{restaurant?.description ?? t('storyDesc', lang)}</p>
          {restaurant?.address && <p className="mb-5 flex items-start gap-2 text-sm leading-6" style={{ color: 'var(--text-secondary)' }}><MapPin className="mt-0.5 size-4 shrink-0" aria-hidden="true" />{restaurant.address}</p>}
          <div className="flex flex-wrap gap-3">
            <Link href={`/about${qs}`} className="btn-outline inline-flex min-h-12 items-center gap-2 px-5">{t('storyBtn', lang)} <ArrowRight className="size-4" aria-hidden="true" /></Link>
            <Link href={`/map${qs}`} className="btn-outline inline-flex min-h-12 items-center gap-2 px-5"><MapPin className="size-4" aria-hidden="true" />{t('navMap', lang)}</Link>
          </div>
        </div>
      </div>
    </section>
  </main>
}
