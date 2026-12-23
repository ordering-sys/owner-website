import type { CSSProperties, ComponentType } from 'react'
import { t, type Lang } from '@/lib/i18n'
import type { PageScene, SeasonalDecor } from '@/components/site/seasonal/registry'
import { CartoonHeroScene } from '@/components/site/wonder-cartoon/HeroScene'
import { CozyCottage, FlowerPathRule, MushroomCluster, MushroomMark, PagodaHouse, PuffyCloud, RoundTree, StoryButterfly, StoryGround, StoryHills } from '@/components/site/wonder-cartoon/CartoonArt'

/*
 * Wonderful Cartoon decorations ("Storybook World"): a sunny cartoon valley by day and an
 * enchanted glowing forest by night — puffy clouds, round trees, little pagodas, a cozy cottage,
 * spotted mushrooms and butterflies. Cheerful and soft; available all year. Cards look like
 * storybook stickers: rounded, with a thick outline and a solid offset shadow. Registered in
 * components/site/seasonal/registry.ts (lazily, see ./lazy.ts).
 */

type Art = ComponentType<{ className?: string }>

function CoralTree({ className = '' }: { className?: string }) { return <RoundTree tone="coral" className={className} /> }
function GreenTree({ className = '' }: { className?: string }) { return <RoundTree tone="green" className={className} /> }

function CartoonGreeting({ lang, className = '' }: { lang: Lang; className?: string }) {
  return <p className={`seasonal-ribbon wc-ribbon ${className}`}><MushroomMark className="shrink-0" />{t('wcGreeting', lang)}</p>
}

/** Three round trees on a little hill, centred on the section's top edge. */
function CartoonSectionTopper() {
  return <div className="wc-section-divider" aria-hidden="true">
    <span className="wc-divider-line" />
    <span className="wc-divider-trees">
      <RoundTree tone="green" className="wc-divider-tree" />
      <RoundTree tone="coral" className="wc-divider-tree is-big" />
      <RoundTree tone="lime" className="wc-divider-tree" />
    </span>
    <span className="wc-divider-line" />
  </div>
}

/* Each step: a round sticker badge with a picture, and a large soft one in the corner. */
const steps: { Art: Art; Mark: Art }[] = [
  { Art: CozyCottage, Mark: PuffyCloud },
  { Art: MushroomCluster, Mark: CoralTree },
  { Art: StoryButterfly, Mark: PagodaHouse },
]

function CartoonStepArt({ index }: { index: number }) {
  const { Art, Mark } = steps[index % steps.length]
  return <>
    <span className="wc-step-badge" aria-hidden="true"><Art className="wc-step-picture" /></span>
    <span className="wc-step-watermark" aria-hidden="true"><Mark /></span>
  </>
}

/** A butterfly resting on the corner of a featured menu card, fluttering now and then. */
function CartoonMenuTag({ index = 0 }: { index?: number }) {
  return <span className="wc-menu-tag" aria-hidden="true" style={{ '--delay': `${-index * 1.4}s` } as CSSProperties}><StoryButterfly /></span>
}

/** Story photo: a cloud over the top corner, mushrooms at the foot, a butterfly. */
function CartoonPhotoDecor() {
  return <div className="wc-photo-decor" aria-hidden="true">
    <span className="wc-photo-item is-cloud"><PuffyCloud /></span>
    <span className="wc-photo-item is-mushrooms"><MushroomCluster /></span>
    <span className="wc-photo-item is-butterfly"><StoryButterfly /></span>
  </div>
}

// A different pair on each page.
const pageScenes: Record<PageScene, { left: Art; leftRatio: string; right: Art; rightRatio: string }> = {
  about: { left: CozyCottage, leftRatio: '170 / 150', right: CoralTree, rightRatio: '80 / 120' },
  contact: { left: MushroomCluster, leftRatio: '140 / 124', right: StoryButterfly, rightRatio: '64 / 52' },
  map: { left: PagodaHouse, leftRatio: '60 / 92', right: GreenTree, rightRatio: '80 / 120' },
}

function CartoonPageArt({ scene }: { scene: PageScene }) {
  const { left: Left, leftRatio, right: Right, rightRatio } = pageScenes[scene]
  return <div className={`season-page-art is-${scene}`} aria-hidden="true">
    <span className="season-page-figure is-left" style={{ aspectRatio: leftRatio }}><Left className="size-full" /></span>
    <span className="season-page-figure is-right" style={{ aspectRatio: rightRatio }}><Right className="size-full" /></span>
  </div>
}

/* Menu banner: the enchanted forest at night (it stays dark in both themes, so the heading stays
   light): tall tree trunks, a glowing pond, glowing mushrooms and a butterfly, fireflies. */
const trunks = [[40, 10], [120, 16], [210, 8], [330, 20], [1270, 18], [1380, 10], [1480, 16], [1560, 9]]
const forest = trunks.map(([x, w]) => `M${x - w / 2} 200V0H${x + w / 2}V200Z`).join('')
const bannerFireflies = [[14, 30], [26, 62], [38, 22], [61, 70], [72, 28], [86, 58], [46, 50], [92, 24]]

function CartoonBannerArt() {
  return <div className="wc-banner-art wc-night" aria-hidden="true">
    <svg viewBox="0 0 1600 200" preserveAspectRatio="xMidYMax slice" className="wc-banner-forest" aria-hidden="true" focusable="false">
      <path d={forest} fill="#0d1236" opacity=".7" />
      <path d="M0 200V150C160 130 300 160 460 150S760 120 900 140S1300 160 1600 140V200Z" fill="#141a48" />
      <ellipse cx="800" cy="186" rx="360" ry="10" fill="#6fd3ff" opacity=".25" />
    </svg>
    {bannerFireflies.map(([left, top], i) => <span key={left} className="wc-firefly is-banner" style={{ left: `${left}%`, top: `${top}%`, '--delay': `${-i * 0.8}s` } as CSSProperties} />)}
    <span className="season-banner-figure is-left wc-banner-mushrooms" style={{ aspectRatio: '140 / 124' }}><MushroomCluster className="size-full" /></span>
    <span className="season-banner-figure is-right wc-banner-butterfly" style={{ aspectRatio: '64 / 52' }}><StoryButterfly className="size-full" /></span>
  </div>
}

/* Footer: the valley in a wide band — hills of round trees and pagodas, the road with flowers,
   the cottage and mushrooms in front, clouds and butterflies above. */
function CartoonFooterScene({ className = '' }: { className?: string }) {
  return <div className={`wc-valley ${className}`} aria-hidden="true">
    <span className="wc-valley-cloud is-a"><PuffyCloud /></span>
    <span className="wc-valley-cloud is-b"><PuffyCloud /></span>
    <StoryHills className="wc-valley-hills" />
    <StoryGround className="wc-valley-ground" />
    <span className="wc-valley-cottage"><CozyCottage /></span>
    <span className="wc-valley-mushrooms"><MushroomCluster /></span>
    <span className="wc-butterfly is-footer"><StoryButterfly /></span>
  </div>
}

function CartoonFooterWish({ lang }: { lang: Lang }) {
  return <span className="wc-footer-wish"><MushroomMark className="size-4" />{t('wcFooterWish', lang)}</span>
}

/** A soft rainbow ribbon under the header. */
function CartoonHeaderAccent() {
  return <span className="wc-header-accent" aria-hidden="true" />
}

function CartoonLogoMark() {
  return <span className="wc-logo-mushroom" aria-hidden="true"><MushroomMark /></span>
}

/* Site-wide: flower petals drifting by day, fireflies glowing by night (composited spans). */
const floaties = Array.from({ length: 10 }, (_, i) => {
  const seed = ((i * 4999) % 89) / 89 // a fixed 0..1 spread, the same on every render
  return {
    left: `${Math.round(((i * 43) % 94) + 3 + seed * 2)}%`,
    '--rise': `${(26 + seed * 16).toFixed(1)}s`,
    '--delay': `${(-seed * 36 - i * 2.9).toFixed(1)}s`,
    '--size': `${Math.round(6 + ((i * 5) % 3) * 2)}px`,
    '--sway': `${Math.round(((i * 29) % 40) - 20)}px`,
    '--still-y': `calc(${12 + ((i * 41) % 74)} * var(--vh))`,
  } as CSSProperties
})

function StoryFloaties() {
  return <div className="wc-floaties" aria-hidden="true">
    {floaties.map((style, i) => <span key={i} className="wc-floaty" style={style} />)}
  </div>
}

export const wonderCartoonDecor: SeasonalDecor = {
  Hero: CartoonHeroScene,
  Greeting: CartoonGreeting,
  SectionTopper: CartoonSectionTopper,
  StepArt: CartoonStepArt,
  MenuTag: CartoonMenuTag,
  LabelMark: MushroomMark,
  HeadingRule: FlowerPathRule,
  PhotoDecor: CartoonPhotoDecor,
  PageArt: CartoonPageArt,
  BannerArt: CartoonBannerArt,
  FooterScene: CartoonFooterScene,
  FooterWish: CartoonFooterWish,
  HeaderAccent: CartoonHeaderAccent,
  LogoMark: CartoonLogoMark,
  Atmosphere: StoryFloaties,
}
