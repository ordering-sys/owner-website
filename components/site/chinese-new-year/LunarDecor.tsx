import type { CSSProperties } from 'react'
import { chineseNewYearCorners } from '@/components/site/seasonal/CornerOrnaments'
import { t, type Lang } from '@/lib/i18n'
import type { PageScene, SeasonalDecor } from '@/components/site/seasonal/registry'
import { LunarHeroScene } from '@/components/site/chinese-new-year/HeroScene'
import { HeroRooftops } from '@/components/site/chinese-new-year/HeroRooftops'
import { CloudScrollRule } from '@/components/site/seasonal/HeadingRules'
import { SilkLanternMark } from '@/components/site/seasonal/LabelMarks'
import { LanternStreet } from '@/components/site/chinese-new-year/Street'
import { Paifang } from '@/components/site/chinese-new-year/Scenes'
import { ZodiacYearName } from '@/components/site/chinese-new-year/Zodiac'
import { BlossomLogoMark, CloudDivider, DumplingIcon, EnvelopeIcon, Firecrackers, FuCharm, Lantern, LanternCharm, LanternIcon, LanternString, LionDancer, LionHead, LunarPhotoDecor, Mandarins, PlumBlossom, RedEnvelope } from '@/components/site/chinese-new-year/LunarArt'

/*
 * Chinese New Year decorations ("Spring Lanterns"): red silk lanterns, the 福 charm, plum
 * blossom, firecrackers, red envelopes, mandarins and the lion dance. Registered in
 * components/site/seasonal/registry.ts (lazily, see ./lazy.ts).
 */

function LunarGreeting({ lang, className = '' }: { lang: Lang; className?: string }) {
  return <p className={`seasonal-ribbon cny-ribbon ${className}`}><PlumBlossom className="size-4 shrink-0" /><span>{t('cnyGreeting', lang)}<ZodiacYearName lang={lang} /></span></p>
}

function LunarSectionTopper() {
  return <CloudDivider className="cny-section-divider" />
}

const stepIcons = [LanternIcon, EnvelopeIcon, DumplingIcon]

function LunarStepArt({ index }: { index: number }) {
  // A different hand-drawn corner on each card.
  const Corner = chineseNewYearCorners[index % chineseNewYearCorners.length]
  const Icon = stepIcons[index % stepIcons.length]
  return <>
    <span className="cny-step-badge" aria-hidden="true"><span className="cny-step-badge-art"><Icon className="size-10" /></span></span>
    <span className="cny-step-watermark" aria-hidden="true"><Corner className="size-full" /></span>
  </>
}

function LunarMenuTag({ index = 0 }: { index?: number }) {
  return <span className="cny-menu-tag" aria-hidden="true"><LanternCharm length={`${10 + (index % 3) * 5}px`} delaySeconds={-index * 1.3} /></span>
}

const pageScenes = {
  about: { left: LionHead, leftRatio: '140 / 124', right: Mandarins, rightRatio: '130 / 110' },
  contact: { left: RedEnvelope, leftRatio: '70 / 92', right: Firecrackers, rightRatio: '64 / 140' },
  map: { left: Paifang, leftRatio: '140 / 132', right: Lantern, rightRatio: '60 / 100' },
} as const

function LunarPageArt({ scene }: { scene: PageScene }) {
  const { left: Left, leftRatio, right: Right, rightRatio } = pageScenes[scene]
  return <div className={`season-page-art is-${scene}`} aria-hidden="true">
    <span className="season-page-figure is-left" style={{ aspectRatio: leftRatio }}><Left className="size-full" /></span>
    <span className="season-page-figure is-right" style={{ aspectRatio: rightRatio }}><Right className="size-full" /></span>
  </div>
}

/** Red lacquer banner: gold clouds, shophouse roofs and a pagoda with lantern strings, a lantern
 *  and a 福 charm, and a lion dance prancing past. */
function LunarBannerArt() {
  return <div className="cny-banner-art" aria-hidden="true">
    <span className="cny-banner-clouds" />
    <HeroRooftops className="cny-banner-rooftops" />
    <span className="cny-banner-lane"><span className="cny-banner-lion"><LionDancer className="size-full" /></span></span>
    <span className="season-banner-figure is-left" style={{ aspectRatio: '60 / 100' }}><Lantern className="size-full" /></span>
    <span className="season-banner-figure is-right" style={{ aspectRatio: '64 / 112' }}><FuCharm className="size-full" /></span>
  </div>
}

function LunarFooterWish({ lang }: { lang: Lang }) {
  return <span className="cny-footer-wish"><PlumBlossom className="size-4" />{t('cnyFooterWish', lang)}</span>
}

function LunarHeaderAccent() {
  return <LanternString className="cny-header-lanterns" />
}

/* Site-wide: plum petals drifting down, with a few gold glints (composited spans). */
const petals = Array.from({ length: 16 }, (_, i) => {
  const seed = ((i * 7919) % 97) / 97 // a fixed 0..1 spread, the same on every render
  return {
    left: `${Math.round(((i * 37) % 100) + seed * 3)}%`,
    '--fall': `${(13 + seed * 9).toFixed(1)}s`,
    '--delay': `${(-seed * 20 - i * 0.7).toFixed(1)}s`,
    '--size': `${Math.round(8 + ((i * 5) % 7))}px`,
    '--sway': `${Math.round(((i * 29) % 60) - 30)}px`,
    '--spin': `${180 + ((i * 53) % 360)}deg`,
    '--still-y': `calc(${8 + ((i * 41) % 80)} * var(--vh))`,
  } as CSSProperties
})

function PetalDrift() {
  return <div className="cny-petals" aria-hidden="true">
    {petals.map((style, i) => <span key={i} className={`cny-petal${i % 5 === 4 ? ' is-gold' : ''}`} style={style} />)}
  </div>
}

export const chineseNewYearDecor: SeasonalDecor = {
  Hero: LunarHeroScene,
  Greeting: LunarGreeting,
  SectionTopper: LunarSectionTopper,
  StepArt: LunarStepArt,
  MenuTag: LunarMenuTag,
  LabelMark: SilkLanternMark,
  HeadingRule: CloudScrollRule,
  PhotoDecor: LunarPhotoDecor,
  PageArt: LunarPageArt,
  BannerArt: LunarBannerArt,
  FooterScene: LanternStreet,
  FooterWish: LunarFooterWish,
  HeaderAccent: LunarHeaderAccent,
  LogoMark: BlossomLogoMark,
  Atmosphere: PetalDrift,
}
