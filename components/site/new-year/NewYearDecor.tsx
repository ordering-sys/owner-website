import { t, type Lang } from '@/lib/i18n'
import type { PageScene, SeasonalDecor } from '@/components/site/seasonal/registry'
import { NewYearHeroScene } from '@/components/site/new-year/NewYearHeroScene'
import { NewYearGreeting } from '@/components/site/new-year/Greeting'
import { CitySkyline } from '@/components/site/new-year/City'
import { ChampagneBubbles, DecoDivider } from '@/components/site/new-year/Deco'
import { DiscoBall, NewYearBeads, NewYearGiftIcon, NewYearGlassIcon, NewYearGoldRule, NewYearPartyHat, NewYearPhotoDecor, NewYearSparkle, NewYearStarIcon } from '@/components/site/new-year/NewYearArt'
import { BalloonBunch, ChampagneBottle, ChampagneToast, HotAirBalloon, MidnightClock, PartyHorn, Sparkler, SparklerCupcake } from '@/components/site/new-year/PageScenes'

/* Page-level New Year decorations ("Midnight Gala", Art Deco), registered in components/site/seasonal/registry.ts. */

function NewYearSectionTopper() {
  return <DecoDivider className="ny-section-divider" />
}

const stepIcons = [NewYearStarIcon, NewYearGlassIcon, NewYearGiftIcon]

function NewYearStepArt({ index }: { index: number }) {
  const Icon = stepIcons[index % stepIcons.length]
  return <>
    <span className="ny-step-badge" aria-hidden="true"><span className="ny-step-badge-art"><Icon className="size-7" /></span></span>
    <span className="ny-step-watermark" aria-hidden="true"><Icon className="size-full" /></span>
  </>
}

/** Mirror ball hanging into the top-right corner of a featured menu card. */
function NewYearMenuTag({ index = 0 }: { index?: number }) {
  return <span className="ny-menu-tag" aria-hidden="true"><DiscoBall size="24px" length={`${10 + (index % 3) * 4}px`} delaySeconds={-index * 1.1} /></span>
}

function NewYearLabelMark() {
  return <NewYearSparkle className="ny-label-mark" />
}

const pageScenes = {
  about: { left: MidnightClock, leftRatio: '110 / 150', right: ChampagneBottle, rightRatio: '110 / 150' },
  contact: { left: PartyHorn, leftRatio: '130 / 110', right: BalloonBunch, rightRatio: '110 / 150' },
  map: { left: HotAirBalloon, leftRatio: '120 / 150', right: Sparkler, rightRatio: '90 / 150' },
} as const

/** Two scenes flanking a centred page title (same layout contract as the other templates). */
function NewYearPageArt({ scene }: { scene: PageScene }) {
  const { left: Left, leftRatio, right: Right, rightRatio } = pageScenes[scene]
  return <div className={`season-page-art is-${scene}`} aria-hidden="true">
    <span className="season-page-figure is-left" style={{ aspectRatio: leftRatio }}><Left className="size-full" /></span>
    <span className="season-page-figure is-right" style={{ aspectRatio: rightRatio }}><Right className="size-full" /></span>
  </div>
}

/** Midnight menu banner: a deco divider, starlight, a champagne toast and a sparkler cupcake. */
function NewYearBannerArt() {
  return <div className="ny-banner-art" aria-hidden="true">
    <DecoDivider className="ny-banner-divider" />
    <span className="ny-banner-stars" />
    <span className="season-banner-figure is-left" style={{ aspectRatio: '120 / 120' }}><ChampagneToast className="size-full" /></span>
    <span className="season-banner-figure is-right" style={{ aspectRatio: '110 / 130' }}><SparklerCupcake className="size-full" /></span>
  </div>
}

function NewYearFooterWish({ lang }: { lang: Lang }) {
  return <span className="ny-footer-wish"><NewYearSparkle className="size-4" />{t('nyFooterWish', lang)}</span>
}

function NewYearHeaderAccent() {
  return <NewYearBeads className="ny-header-beads" />
}

/** Everything the New Year template adds to the site. */
export const newYearDecor: SeasonalDecor = {
  Hero: NewYearHeroScene,
  Greeting: NewYearGreeting,
  SectionTopper: NewYearSectionTopper,
  StepArt: NewYearStepArt,
  MenuTag: NewYearMenuTag,
  LabelMark: NewYearLabelMark,
  HeadingRule: NewYearGoldRule,
  PhotoDecor: NewYearPhotoDecor,
  PageArt: NewYearPageArt,
  BannerArt: NewYearBannerArt,
  FooterScene: CitySkyline,
  FooterWish: NewYearFooterWish,
  HeaderAccent: NewYearHeaderAccent,
  LogoMark: NewYearPartyHat,
  Atmosphere: ChampagneBubbles,
}
