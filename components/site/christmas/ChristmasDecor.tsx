import type { Lang } from '@/lib/i18n'
import { BannerStars, ChristmasBannerScene } from '@/components/site/seasonal/BannerScenes'
import { christmasCorners } from '@/components/site/seasonal/CornerOrnaments'
import { t } from '@/lib/i18n'
import { ChristmasCandle, ChristmasGift, ChristmasLights, ChristmasSnowDrift, ChristmasSnowflake, ChristmasTree } from '@/components/site/christmas/ChristmasArt'
import { CocoaMug, GingerbreadHouse, GingerbreadMan, RobinSignpost, SnowyMailbox, SwingingLantern, TwinkleTree, WingedLetter } from '@/components/site/christmas/PageScenes'
import { ChristmasHeroScene } from '@/components/site/christmas/ChristmasHeroScene'
import { HangingOrb } from '@/components/site/seasonal/Ornaments3D'
import { ChristmasHolly, ChristmasPhotoDecor } from '@/components/site/christmas/SectionDecor'
import { CandyCaneRule } from '@/components/site/seasonal/HeadingRules'
import { BaubleMark } from '@/components/site/seasonal/LabelMarks'
import { ChristmasVillage } from '@/components/site/christmas/Village'
import { Snowfall } from '@/components/site/christmas/Snowfall'
import type { PageScene, SeasonalDecor } from '@/components/site/seasonal/registry'

/* Page-level Christmas decorations shared by the live home page and the admin preview. */

export function ChristmasGreeting({ lang, className = '' }: { lang: Lang; className?: string }) {
  return <p className={`seasonal-ribbon xmas-ribbon ${className}`}><ChristmasSnowflake className="xmas-ribbon-flake size-4 shrink-0" />{t('xmasGreeting', lang)}</p>
}

export function ChristmasHero() {
  return <ChristmasHeroScene />
}

/** A string of lights hanging from the top edge of a section (the section must be `relative`). */
export function ChristmasGarland() {
  return <ChristmasLights className="xmas-section-garland" />
}

const stepArt = [ChristmasTree, ChristmasGift, ChristmasCandle]

export function ChristmasStepArt({ index }: { index: number }) {
  // A different hand-drawn corner on each card.
  const Corner = christmasCorners[index % christmasCorners.length]
  const Art = stepArt[index % stepArt.length]
  return <>
    <span className="xmas-step-badge" aria-hidden="true"><span className="xmas-step-badge-art"><Art className="size-10" /></span></span>
    <span className="xmas-step-watermark" aria-hidden="true"><Corner className="size-full" /></span>
  </>
}

const menuOrbColors = ['berry', 'gold', 'pine', 'silver'] as const

/** Glass bauble hanging into the top-right corner of a menu card; colour rotates per card. */
export function ChristmasMenuTag({ index = 0 }: { index?: number }) {
  return <span className="xmas-menu-tag" aria-hidden="true">
    <HangingOrb color={menuOrbColors[index % menuOrbColors.length]} size="24px" length="12px" swing={5 + (index % 3) * 0.7} delay={-index * 1.3} />
  </span>
}



/* Each page gets its own pair, so no two pages repeat the same characters.
   `ratio` is the artwork's viewBox width / height, used to size the wrapper. */
const pageScenes = {
  about: { left: TwinkleTree, leftRatio: '120 / 160', right: GingerbreadHouse, rightRatio: '130 / 150' },
  contact: { left: SnowyMailbox, leftRatio: '110 / 150', right: WingedLetter, rightRatio: '120 / 110' },
  map: { left: RobinSignpost, leftRatio: '120 / 160', right: SwingingLantern, rightRatio: '90 / 150' },
} as const

/**
 * Two small scenes flanking a centred page title.
 * Phones: a small pair in the flow above the title. md+: absolutely placed at the
 * sides of the header, which reserves side padding through `.season-page-head`.
 */
export function ChristmasPageArt({ scene }: { scene: PageScene }) {
  const { left: Left, leftRatio, right: Right, rightRatio } = pageScenes[scene]
  return <div className={`season-page-art is-${scene}`} aria-hidden="true">
    <span className="season-page-figure is-left" style={{ aspectRatio: leftRatio }}><Left className="size-full" /></span>
    <span className="season-page-figure is-right" style={{ aspectRatio: rightRatio }}><Right className="size-full" /></span>
  </div>
}

/** Winter-night menu banner: lights, stars, pine woods with a cottage and a chapel, a snow bank,
 *  a gingerbread man and a mug of cocoa. */
export function ChristmasBannerArt() {
  return <div className="xmas-banner-art" aria-hidden="true">
    <ChristmasLights className="xmas-banner-lights" />
    <BannerStars className="xmas-banner-stars" />
    <ChristmasBannerScene className="xmas-banner-scene" />
    <ChristmasSnowDrift className="xmas-banner-drift" />
    <span className="season-banner-figure is-left" style={{ aspectRatio: '100 / 130' }}><GingerbreadMan className="size-full" /></span>
    <span className="season-banner-figure is-right" style={{ aspectRatio: '110 / 130' }}><CocoaMug className="size-full" /></span>
  </div>
}

export { ChristmasHolly, ChristmasPhotoDecor }

/** String of lights along the bottom edge of the site header. */
export function ChristmasHeaderLights() {
  return <ChristmasLights className="xmas-header-lights" />
}

/** Glass bauble hanging from the logo's corner. */
export function ChristmasLogoBauble() {
  return <span className="xmas-logo-bauble" aria-hidden="true"><HangingOrb color="berry" size="15px" length="3px" /></span>
}

export function ChristmasFooterWish({ lang }: { lang: Lang }) {
  return <span className="xmas-footer-wish"><ChristmasHolly />{t('xmasFooterWish', lang)}</span>
}

/** Everything the Christmas template adds to the site, for components/site/seasonal/registry.ts. */
export const christmasDecor: SeasonalDecor = {
  Hero: ChristmasHero,
  Greeting: ChristmasGreeting,
  SectionTopper: ChristmasGarland,
  StepArt: ChristmasStepArt,
  MenuTag: ChristmasMenuTag,
  LabelMark: BaubleMark,
  HeadingRule: CandyCaneRule,
  PhotoDecor: ChristmasPhotoDecor,
  PageArt: ChristmasPageArt,
  BannerArt: ChristmasBannerArt,
  FooterScene: ChristmasVillage,
  FooterWish: ChristmasFooterWish,
  HeaderAccent: ChristmasHeaderLights,
  LogoMark: ChristmasLogoBauble,
  Atmosphere: Snowfall,
}
