import type { CSSProperties } from 'react'
import { khmerNewYearCorners } from '@/components/site/seasonal/CornerOrnaments'
import { t, type Lang } from '@/lib/i18n'
import type { PageScene, SeasonalDecor } from '@/components/site/seasonal/registry'
import { SongkranHeroScene } from '@/components/site/khmer-new-year/HeroScene'
import { PagodaFair } from '@/components/site/khmer-new-year/PagodaFair'
import { PennantRule } from '@/components/site/seasonal/HeadingRules'
import { RumduolSprigMark } from '@/components/site/seasonal/LabelMarks'
import { SongkranBannerScene } from '@/components/site/seasonal/BannerScenes'
import { KhmerEra, KhmerYearName } from '@/components/site/khmer-new-year/KhmerYear'
import { AngkorSunrise, StarLantern, BlessingBowl, BowlIcon, ChhoungIcon, FlagBunting, FlagDivider, FlagPole, GarlandCharm, OxCart, Rumduol, RumduolLogoMark, SandStupa, SongkranPhotoDecor, StupaIcon } from '@/components/site/khmer-new-year/SongkranArt'

/*
 * Khmer New Year decorations ("Angkor Sunrise"): rumduol, krama, the Buddhist flag, sand
 * stupas, the water blessing, the chhoung game, jasmine garlands and Angkor Wat at sunrise.
 * Registered in components/site/seasonal/registry.ts (lazily, see ./lazy.ts).
 */

function SongkranGreeting({ lang, className = '' }: { lang: Lang; className?: string }) {
  return <p className={`seasonal-ribbon kny-ribbon ${className}`}><Rumduol className="size-4 shrink-0" /><span>{t('knyGreeting', lang)}<KhmerYearName lang={lang} /></span></p>
}

function SongkranSectionTopper() {
  return <FlagDivider className="kny-section-divider" />
}

const stepIcons = [ChhoungIcon, BowlIcon, StupaIcon]

function SongkranStepArt({ index }: { index: number }) {
  // A different hand-drawn corner on each card.
  const Corner = khmerNewYearCorners[index % khmerNewYearCorners.length]
  const Icon = stepIcons[index % stepIcons.length]
  return <>
    <span className="kny-step-badge" aria-hidden="true"><span className="kny-step-badge-art"><Icon className="size-10" /></span></span>
    <span className="kny-step-watermark" aria-hidden="true"><Corner className="size-full" /></span>
  </>
}

function SongkranMenuTag({ index = 0 }: { index?: number }) {
  return <span className="kny-menu-tag" aria-hidden="true"><GarlandCharm length={`${8 + (index % 3) * 5}px`} delaySeconds={-index * 1.2} /></span>
}

/** Angkor beside a page title: its pool fades out instead of ending in a hard box. */
function SoftAngkor({ className = '' }: { className?: string }) {
  return <AngkorSunrise className={className} soft />
}

// A different pair on each page; the ox cart is on its way to the pagoda (map).
const pageScenes = {
  about: { left: SoftAngkor, leftRatio: '300 / 150', right: SandStupa, rightRatio: '120 / 124' },
  contact: { left: StarLantern, leftRatio: '100 / 140', right: BlessingBowl, rightRatio: '120 / 100' },
  map: { left: OxCart, leftRatio: '150 / 110', right: FlagPole, rightRatio: '100 / 130' },
} as const

function SongkranPageArt({ scene }: { scene: PageScene }) {
  const { left: Left, leftRatio, right: Right, rightRatio } = pageScenes[scene]
  return <div className={`season-page-art is-${scene}`} aria-hidden="true">
    <span className="season-page-figure is-left" style={{ aspectRatio: leftRatio }}><Left className="size-full" /></span>
    <span className="season-page-figure is-right" style={{ aspectRatio: rightRatio }}><Right className="size-full" /></span>
  </div>
}

/** Saffron sunrise banner: the sun rising behind Angkor's towers and sugar palms, a paper star
 *  and the water-blessing bowl. */
function SongkranBannerArt() {
  return <div className="kny-banner-art" aria-hidden="true">
    <span className="kny-banner-sun" />
    <SongkranBannerScene className="kny-banner-scene" />
    <span className="season-banner-figure is-left" style={{ aspectRatio: '100 / 140' }}><StarLantern className="size-full" hue={2} /></span>
    <span className="season-banner-figure is-right" style={{ aspectRatio: '120 / 100' }}><BlessingBowl className="size-full" /></span>
  </div>
}

function SongkranFooterWish({ lang }: { lang: Lang }) {
  return <span className="kny-footer-wish"><Rumduol className="size-4" /><span>{t('knyFooterWish', lang)}<KhmerEra lang={lang} /></span></span>
}

function SongkranHeaderAccent() {
  return <FlagBunting className="kny-header-bunting" />
}

/* Site-wide: jasmine and rumduol petals drifting down, with a few drops of blessing water. */
const petals = Array.from({ length: 16 }, (_, i) => {
  const seed = ((i * 7919) % 97) / 97 // a fixed 0..1 spread, the same on every render
  return {
    left: `${Math.round(((i * 41) % 100) + seed * 3)}%`,
    '--fall': `${(14 + seed * 9).toFixed(1)}s`,
    '--delay': `${(-seed * 21 - i * 0.7).toFixed(1)}s`,
    '--size': `${Math.round(7 + ((i * 5) % 7))}px`,
    '--sway': `${Math.round(((i * 31) % 60) - 30)}px`,
    '--spin': `${160 + ((i * 47) % 360)}deg`,
    '--still-y': `calc(${8 + ((i * 43) % 80)} * var(--vh))`,
  } as CSSProperties
})

function PetalShower() {
  return <div className="kny-petals" aria-hidden="true">
    {petals.map((style, i) => <span key={i} className={`kny-petal${i % 4 === 1 ? ' is-rumduol' : i % 5 === 4 ? ' is-drop' : ''}`} style={style} />)}
  </div>
}

export const khmerNewYearDecor: SeasonalDecor = {
  Hero: SongkranHeroScene,
  Greeting: SongkranGreeting,
  SectionTopper: SongkranSectionTopper,
  StepArt: SongkranStepArt,
  MenuTag: SongkranMenuTag,
  LabelMark: RumduolSprigMark,
  HeadingRule: PennantRule,
  PhotoDecor: SongkranPhotoDecor,
  PageArt: SongkranPageArt,
  BannerArt: SongkranBannerArt,
  FooterScene: PagodaFair,
  FooterWish: SongkranFooterWish,
  HeaderAccent: SongkranHeaderAccent,
  LogoMark: RumduolLogoMark,
  Atmosphere: PetalShower,
}
