import type { CSSProperties } from 'react'
import { waterFestivalCorners } from '@/components/site/seasonal/CornerOrnaments'
import { t, type Lang } from '@/lib/i18n'
import type { PageScene, SeasonalDecor } from '@/components/site/seasonal/registry'
import { WaterHeroScene } from '@/components/site/water-festival/HeroScene'
import { RiverFront } from '@/components/site/water-festival/River'
import { RiverRule } from '@/components/site/seasonal/HeadingRules'
import { FullMoonMark } from '@/components/site/seasonal/LabelMarks'
import { BannerStars, WaterBannerScene } from '@/components/site/seasonal/BannerScenes'
import { AkAmbokBowl, LotusKrathong, RiverPavilion } from '@/components/site/water-festival/Scenes'
import { BoatIcon, DragonBoat, FloatIcon, LanternString, LotusBud, LotusLamp, LotusLogoMark, MoonBowlIcon, MoonRabbit, NagaProw, Prateep, WaterPhotoDecor, WaveDivider } from '@/components/site/water-festival/WaterArt'

/*
 * Water Festival decorations ("River of Lights"): Bon Om Touk boat racing, Bandaet Prateep
 * illuminated floats, Sampeah Preah Khae moon salute and Ak Ambok. Registered in
 * components/site/seasonal/registry.ts (lazily, see ./lazy.ts).
 */

function WaterGreeting({ lang, className = '' }: { lang: Lang; className?: string }) {
  return <p className={`seasonal-ribbon wf-ribbon ${className}`}><LotusBud className="size-4 shrink-0" />{t('wfGreeting', lang)}</p>
}

function WaterSectionTopper() {
  return <WaveDivider className="wf-section-divider" />
}

const stepIcons = [BoatIcon, FloatIcon, MoonBowlIcon]

function WaterStepArt({ index }: { index: number }) {
  // A different hand-drawn corner on each card.
  const Corner = waterFestivalCorners[index % waterFestivalCorners.length]
  const Icon = stepIcons[index % stepIcons.length]
  return <>
    <span className="wf-step-badge" aria-hidden="true"><span className="wf-step-badge-art"><Icon className="size-10" /></span></span>
    <span className="wf-step-watermark" aria-hidden="true"><Corner className="size-full" /></span>
  </>
}

function WaterMenuTag({ index = 0 }: { index?: number }) {
  return <span className="wf-menu-tag" aria-hidden="true"><LotusLamp length={`${10 + (index % 3) * 4}px`} delaySeconds={-index * 1.2} /></span>
}

/** The illuminated float is drawn for the night river; on a page it gets a patch of night water
 *  behind it so its lights still glow in light mode. */
function NightPrateep({ className = '' }: { className?: string }) {
  return <span className={`wf-page-night ${className}`}><Prateep className="size-full" /></span>
}

const pageScenes = {
  about: { left: MoonRabbit, leftRatio: '1 / 1', right: AkAmbokBowl, rightRatio: '130 / 120' },
  contact: { left: NightPrateep, leftRatio: '160 / 110', right: LotusKrathong, rightRatio: '120 / 130' },
  map: { left: RiverPavilion, leftRatio: '1 / 1', right: NagaProw, rightRatio: '110 / 86' },
} as const

function WaterPageArt({ scene }: { scene: PageScene }) {
  const { left: Left, leftRatio, right: Right, rightRatio } = pageScenes[scene]
  return <div className={`season-page-art is-${scene}`} aria-hidden="true">
    <span className="season-page-figure is-left" style={{ aspectRatio: leftRatio }}><Left className="size-full" /></span>
    <span className="season-page-figure is-right" style={{ aspectRatio: rightRatio }}><Right className="size-full" /></span>
  </div>
}

/** Night river banner: stars, the lit riverfront palace, the moon, a krathong, and a dragon boat
 *  racing along the bottom. */
function WaterBannerArt() {
  return <div className="wf-banner-art" aria-hidden="true">
    <BannerStars className="wf-banner-stars" warm="#f7dc93" />
    <span className="wf-banner-water" />
    <WaterBannerScene className="wf-banner-scene" />
    <span className="wf-banner-lane"><span className="wf-banner-boat"><DragonBoat className="size-full" crew={10} team={1} /></span></span>
    <span className="season-banner-figure is-left" style={{ aspectRatio: '1 / 1' }}><MoonRabbit className="size-full" /></span>
    <span className="season-banner-figure is-right" style={{ aspectRatio: '120 / 130' }}><LotusKrathong className="size-full" /></span>
  </div>
}

function WaterFooterWish({ lang }: { lang: Lang }) {
  return <span className="wf-footer-wish"><LotusBud className="size-4" />{t('wfFooterWish', lang)}</span>
}

function WaterHeaderAccent() {
  return <LanternString className="wf-header-lanterns" />
}

/* Site-wide: warm lantern lights drifting slowly up from the river (composited spans). */
const glows = Array.from({ length: 18 }, (_, i) => {
  const seed = ((i * 7919) % 97) / 97 // a fixed 0..1 spread, the same on every render
  return {
    left: `${Math.round(((i * 43) % 100) + seed * 3)}%`,
    '--rise': `${(14 + seed * 10).toFixed(1)}s`,
    '--delay': `${(-seed * 22 - i * 0.6).toFixed(1)}s`,
    '--size': `${Math.round(5 + ((i * 11) % 8))}px`,
    '--wobble': `${Math.round(((i * 23) % 30) - 15)}px`,
    '--hue': ['#f2b84b', '#f29a3a', '#ffd88a'][i % 3],
    '--still-y': `calc(${10 + ((i * 47) % 80)} * var(--vh))`,
  } as CSSProperties
})

function RiverGlow() {
  return <div className="wf-glows" aria-hidden="true">
    {glows.map((style, i) => <span key={i} className="wf-glow" style={style} />)}
  </div>
}

export const waterFestivalDecor: SeasonalDecor = {
  Hero: WaterHeroScene,
  Greeting: WaterGreeting,
  SectionTopper: WaterSectionTopper,
  StepArt: WaterStepArt,
  MenuTag: WaterMenuTag,
  LabelMark: FullMoonMark,
  HeadingRule: RiverRule,
  PhotoDecor: WaterPhotoDecor,
  PageArt: WaterPageArt,
  BannerArt: WaterBannerArt,
  FooterScene: RiverFront,
  FooterWish: WaterFooterWish,
  HeaderAccent: WaterHeaderAccent,
  LogoMark: LotusLogoMark,
  Atmosphere: RiverGlow,
}
