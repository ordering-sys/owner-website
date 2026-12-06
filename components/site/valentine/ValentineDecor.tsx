'use client'

import { useRef, type CSSProperties, type ComponentType } from 'react'
import { t, type Lang } from '@/lib/i18n'
import type { PageScene, SeasonalDecor } from '@/components/site/seasonal/registry'
import { useHeroSceneMotion } from '@/components/site/seasonal/useHeroSceneMotion'
import { CupidArrowRule, GlossyHeart, HeartBalloons, HeartMark, LeafBank, LoveLetter, RoseBloom, RoseGarland, RoseHead } from '@/components/site/valentine/ValentineArt'
import { ThemeSlot, themeImage } from '@/components/site/valentine/ThemeImage'
import type { ValentineSlot } from '@/components/site/valentine/images'

/*
 * Valentine decorations ("Love Letters"): a blush-pink afternoon by day and a candle-lit wine-red
 * evening by night — glossy hearts, roses, love letters and heart balloons. Registered in
 * components/site/seasonal/registry.ts (lazily, see ./lazy.ts).
 *
 * Every picture sits in a slot (ThemeSlot): a Canva picture listed in ./images.ts shows there,
 * the same for every shop; otherwise the built-in drawing does.
 */

type Art = ComponentType<{ className?: string }>

function RoseHeart({ className = '' }: { className?: string }) { return <GlossyHeart tone="rose" className={className} /> }
function BlushHeart({ className = '' }: { className?: string }) { return <GlossyHeart tone="blush" className={className} /> }
function GoldHeart({ className = '' }: { className?: string }) { return <GlossyHeart tone="gold" className={className} /> }

/* ── Hero ──────────────────────────────────────────────────── */
const heroHearts: { place: CSSProperties; size: string; depth: number; delay: number; Art: Art }[] = [
  { place: { left: '6%', top: '14%' }, size: 'clamp(40px, calc(4.5 * var(--vw)), 84px)', depth: 6, delay: 0, Art: BlushHeart },
  { place: { left: '44%', top: '8%' }, size: 'clamp(28px, calc(3 * var(--vw)), 56px)', depth: 3, delay: -2.4, Art: GoldHeart },
  { place: { right: '8%', top: '18%' }, size: 'clamp(56px, calc(6 * var(--vw)), 120px)', depth: 9, delay: -4.1, Art: RoseHeart },
  { place: { right: '30%', top: '42%' }, size: 'clamp(24px, calc(2.4 * var(--vw)), 44px)', depth: 4, delay: -1.2, Art: BlushHeart },
]

// [left %, bottom %, size, tone]: roses tucked along the leaves, bigger at the edges.
const heroRoses: [number, number, number, 'rose' | 'blush'][] = [[1, 30, 1.2, 'rose'], [9, 20, .9, 'blush'], [17, 34, .75, 'rose'], [62, 24, .7, 'blush'], [74, 34, .85, 'rose'], [86, 18, 1.1, 'blush'], [94, 32, .9, 'rose']]

function ValentineHeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null)
  useHeroSceneMotion(sceneRef)
  const custom = themeImage('hero')
  const stickers = Boolean(themeImage('hero_left') || themeImage('hero_right'))

  return <div ref={sceneRef} className={`vl-hero ${custom ? 'is-custom' : ''}`} aria-hidden="true">
    {custom
      ? <><ThemeSlot slot="hero" eager className="vl-hero-photo"><span /></ThemeSlot><span className="vl-hero-veil" /></>
      : <>
        <span className="vl-hero-glow" />
        <span className="vl-hero-bokeh" />
        {heroHearts.map(({ place, size, depth, delay, Art }, i) => <span key={i} className="vl-hero-heart" style={{ ...place, width: size, '--depth': depth, '--delay': `${delay}s` } as CSSProperties}><Art /></span>)}
        <span className="vl-hero-balloons" style={{ '--depth': 10 } as CSSProperties}><ThemeSlot slot="hero_balloons"><HeartBalloons /></ThemeSlot></span>
        <span className="vl-hero-letter" style={{ '--depth': 7 } as CSSProperties}><ThemeSlot slot="hero_letter"><LoveLetter /></ThemeSlot></span>
        <div className="vl-hero-bush" style={{ '--depth': 14 } as CSSProperties}>
          <LeafBank className="vl-hero-leaves" />
          {stickers
            ? <>
              <span className="vl-hero-sticker is-left"><ThemeSlot slot="hero_left"><span /></ThemeSlot></span>
              <span className="vl-hero-sticker is-right"><ThemeSlot slot="hero_right"><span /></ThemeSlot></span>
            </>
            : heroRoses.map(([left, bottom, width, tone], i) => <span key={i} className="vl-hero-rose" style={{ left: `${left}%`, bottom: `${bottom}%`, width: `calc(${width} * var(--rose-unit))` }}><RoseHead tone={tone} /></span>)}
        </div>
      </>}
  </div>
}

function ValentineGreeting({ lang, className = '' }: { lang: Lang; className?: string }) {
  return <p className={`seasonal-ribbon vl-ribbon ${className}`}><ValentineLabelMark />{t('vlGreeting', lang)}</p>
}

/** Three hearts on a short gold line, centred on the section's top edge. */
function ValentineSectionTopper() {
  return <div className="vl-section-divider" aria-hidden="true">
    <span className="vl-divider-line" />
    <BlushHeart className="vl-divider-heart" />
    <RoseHeart className="vl-divider-heart is-big" />
    <BlushHeart className="vl-divider-heart" />
    <span className="vl-divider-line" />
  </div>
}

/* Steps: a round blush badge holding a picture, and a soft heart in the corner. */
const steps: { slot: ValentineSlot; Art: Art }[] = [
  { slot: 'step_1', Art: LoveLetter },
  { slot: 'step_2', Art: RoseBloom },
  { slot: 'step_3', Art: RoseHeart },
]

function ValentineStepArt({ index }: { index: number }) {
  const { slot, Art } = steps[index % steps.length]
  return <>
    <span className="vl-step-badge" aria-hidden="true"><ThemeSlot slot={slot} className="vl-step-picture"><Art className="vl-step-picture" /></ThemeSlot></span>
    {!themeImage(slot) && <span className="vl-step-watermark" aria-hidden="true"><GlossyHeart tone="blush" /></span>}
  </>
}

/** A heart hanging on the corner of a featured menu card. */
function ValentineMenuTag({ index = 0 }: { index?: number }) {
  return <span className="vl-menu-tag" aria-hidden="true" style={{ '--delay': `${-index * 1.3}s` } as CSSProperties}><ThemeSlot slot="menu_tag"><RoseHeart /></ThemeSlot></span>
}

function ValentineLabelMark() {
  return <ThemeSlot slot="label_mark" className="season-label-mark"><HeartMark /></ThemeSlot>
}

/** Story photo: a rose over the top corner and a love letter at the foot (or the Canva sticker). */
function ValentinePhotoDecor() {
  const custom = themeImage('photo_decor')
  return <div className="vl-photo-decor" aria-hidden="true">
    {custom
      ? <span className="vl-photo-item is-custom"><ThemeSlot slot="photo_decor"><span /></ThemeSlot></span>
      : <>
        <span className="vl-photo-item is-rose"><RoseBloom /></span>
        <span className="vl-photo-item is-letter"><LoveLetter /></span>
        <span className="vl-photo-item is-heart"><GoldHeart /></span>
      </>}
  </div>
}

// A different pair on each page; the Canva page picture replaces the left one.
const pageScenes: Record<PageScene, { left: Art; leftRatio: string; right: Art; rightRatio: string }> = {
  about: { left: RoseBloom, leftRatio: '100 / 150', right: RoseHeart, rightRatio: '100 / 96' },
  contact: { left: LoveLetter, leftRatio: '120 / 86', right: BlushHeart, rightRatio: '100 / 96' },
  map: { left: HeartBalloons, leftRatio: '110 / 170', right: GoldHeart, rightRatio: '100 / 96' },
}

function ValentinePageArt({ scene }: { scene: PageScene }) {
  const { left: Left, leftRatio, right: Right, rightRatio } = pageScenes[scene]
  const custom = themeImage('page_art')
  return <div className={`season-page-art is-${scene}`} aria-hidden="true">
    <span className="season-page-figure is-left" style={{ aspectRatio: custom ? '1 / 1' : leftRatio }}><ThemeSlot slot="page_art" className="size-full object-contain"><Left className="size-full" /></ThemeSlot></span>
    <span className="season-page-figure is-right" style={{ aspectRatio: themeImage('page_art_right') ? '1 / 1' : rightRatio }}><ThemeSlot slot="page_art_right" className="size-full object-contain"><Right className="size-full" /></ThemeSlot></span>
  </div>
}

/* Menu banner: a wine-red evening in both themes (so its heading stays light), with hearts. */
function ValentineBannerArt() {
  const custom = themeImage('banner')
  return <div className="vl-banner-art" aria-hidden="true">
    {custom
      ? <ThemeSlot slot="banner" className="vl-banner-picture"><span /></ThemeSlot>
      : <>
        <span className="vl-banner-sparkles" />
        <span className="season-banner-figure is-left" style={{ aspectRatio: themeImage('banner_left') ? '1 / 1' : '110 / 170' }}><ThemeSlot slot="banner_left"><HeartBalloons className="size-full" /></ThemeSlot></span>
        <span className="season-banner-figure is-right" style={{ aspectRatio: themeImage('banner_right') ? '1 / 1' : '100 / 150' }}><ThemeSlot slot="banner_right"><RoseBloom className="size-full" /></ThemeSlot></span>
      </>}
  </div>
}

/* Footer: a rose garland under a row of hearts, or the Canva wide picture. */
function ValentineFooterScene({ className = '' }: { className?: string }) {
  const custom = themeImage('footer')
  return <div className={`vl-footer-scene ${custom ? 'is-custom' : ''} ${className}`} aria-hidden="true">
    {custom
      ? <ThemeSlot slot="footer" className="vl-footer-picture"><span /></ThemeSlot>
      : <>
        <span className="vl-footer-heart is-a"><BlushHeart /></span>
        <span className="vl-footer-heart is-b"><RoseHeart /></span>
        <span className="vl-footer-heart is-c"><GoldHeart /></span>
        <RoseGarland className="vl-footer-garland" />
      </>}
  </div>
}

function ValentineFooterWish({ lang }: { lang: Lang }) {
  return <span className="vl-footer-wish"><ValentineLabelMark />{t('vlFooterWish', lang)}</span>
}

/** A thin rose garland along the bottom of the header. */
function ValentineHeaderAccent() {
  return <span className="vl-header-accent" aria-hidden="true" />
}

function ValentineLogoMark() {
  return <span className="vl-logo-heart" aria-hidden="true"><ThemeSlot slot="logo_mark"><HeartMark /></ThemeSlot></span>
}

/* Site-wide: a few hearts (or the Canva floating icon) drifting up the page (composited spans). */
const floaties = Array.from({ length: 9 }, (_, i) => {
  const seed = ((i * 4999) % 89) / 89 // a fixed 0..1 spread, the same on every render
  return {
    left: `${Math.round(((i * 43) % 94) + 3 + seed * 2)}%`,
    '--rise': `${(28 + seed * 16).toFixed(1)}s`,
    '--delay': `${(-seed * 36 - i * 3.1).toFixed(1)}s`,
    '--size': `${Math.round(14 + ((i * 5) % 3) * 6)}px`,
    '--sway': `${Math.round(((i * 29) % 40) - 20)}px`,
    '--still-y': `calc(${12 + ((i * 41) % 74)} * var(--vh))`,
  } as CSSProperties
})

function ValentineFloaties() {
  return <div className="vl-floaties" aria-hidden="true">
    {floaties.map((style, i) => <span key={i} className="vl-floaty" style={style}><ThemeSlot slot="floating"><GlossyHeart tone={i % 3 === 0 ? 'rose' : i % 3 === 1 ? 'blush' : 'gold'} /></ThemeSlot></span>)}
  </div>
}

export const valentineDecor: SeasonalDecor = {
  Hero: ValentineHeroScene,
  Greeting: ValentineGreeting,
  SectionTopper: ValentineSectionTopper,
  StepArt: ValentineStepArt,
  MenuTag: ValentineMenuTag,
  LabelMark: ValentineLabelMark,
  HeadingRule: CupidArrowRule,
  PhotoDecor: ValentinePhotoDecor,
  PageArt: ValentinePageArt,
  BannerArt: ValentineBannerArt,
  FooterScene: ValentineFooterScene,
  FooterWish: ValentineFooterWish,
  HeaderAccent: ValentineHeaderAccent,
  LogoMark: ValentineLogoMark,
  Atmosphere: ValentineFloaties,
}
