import type { CSSProperties, ComponentType } from 'react'
import { t, type Lang } from '@/lib/i18n'
import type { PageScene, SeasonalDecor } from '@/components/site/seasonal/registry'
import { GlassHeroScene } from '@/components/site/glass-3d/HeroScene'
import { GlassBeadRule, GlassCube, GlassGemMark, GlassOrb, GlassPill, GlassPrism, GlassRing, GlassSparkle, type GlassHue } from '@/components/site/glass-3d/GlassArt'

/*
 * Glass 3D decorations ("Crystal Light"): frosted glass panels over soft aurora light, with
 * translucent 3D glass shapes floating around the page. Modern, calm and bright; available all
 * year. Registered in components/site/seasonal/registry.ts (lazily, see ./lazy.ts).
 */

type Art = ComponentType<{ className?: string; hue?: GlassHue }>

function GlassGreeting({ lang, className = '' }: { lang: Lang; className?: string }) {
  return <p className={`seasonal-ribbon g3-ribbon ${className}`}><GlassGemMark className="shrink-0" />{t('g3Greeting', lang)}</p>
}

/** An aurora hairline with a small glass orb resting in the middle. */
function GlassSectionTopper() {
  return <div className="g3-section-divider" aria-hidden="true">
    <span className="g3-divider-line" />
    <GlassOrb hue="violet" className="g3-divider-orb" />
    <span className="g3-divider-line" />
  </div>
}

/* Each step: a frosted badge holding a different glass shape, and a large faint one in the corner. */
const steps: { Art: Art; hue: GlassHue; Mark: Art; markHue: GlassHue }[] = [
  { Art: GlassOrb, hue: 'violet', Mark: GlassRing, markHue: 'cyan' },
  { Art: GlassCube, hue: 'cyan', Mark: GlassPrism, markHue: 'pink' },
  { Art: GlassPrism, hue: 'pink', Mark: GlassOrb, markHue: 'violet' },
]

function GlassStepArt({ index }: { index: number }) {
  const { Art, hue, Mark, markHue } = steps[index % steps.length]
  return <>
    <span className="g3-step-badge" aria-hidden="true"><Art hue={hue} className="g3-step-shape" /></span>
    <span className="g3-step-watermark" aria-hidden="true"><Mark hue={markHue} /></span>
  </>
}

/** A small glass orb bobbing above the corner of a featured menu card. */
const tagHues: GlassHue[] = ['violet', 'cyan', 'pink', 'amber']
function GlassMenuTag({ index = 0 }: { index?: number }) {
  return <span className="g3-menu-tag" aria-hidden="true" style={{ '--float-delay': `${-index * 1.3}s` } as CSSProperties}>
    <GlassOrb hue={tagHues[index % tagHues.length]} />
  </span>
}

/** Story photo: a glass orb over the top corner, a ring over the bottom corner, a sparkle. */
function GlassPhotoDecor() {
  return <div className="g3-photo-decor" aria-hidden="true">
    <span className="g3-photo-shape is-orb"><GlassOrb hue="violet" /></span>
    <span className="g3-photo-shape is-ring"><GlassRing hue="cyan" /></span>
    <span className="g3-photo-shape is-spark"><GlassSparkle hue="pink" /></span>
  </div>
}

// A different pair on each page.
const pageScenes: Record<PageScene, { left: Art; leftHue: GlassHue; leftRatio: string; right: Art; rightHue: GlassHue; rightRatio: string }> = {
  about: { left: GlassOrb, leftHue: 'violet', leftRatio: '1 / 1', right: GlassRing, rightHue: 'cyan', rightRatio: '120 / 100' },
  contact: { left: GlassCube, leftHue: 'cyan', leftRatio: '1 / 1', right: GlassPill, rightHue: 'amber', rightRatio: '120 / 60' },
  map: { left: GlassPrism, leftHue: 'pink', leftRatio: '1 / 1', right: GlassOrb, rightHue: 'cyan', rightRatio: '1 / 1' },
}

function GlassPageArt({ scene }: { scene: PageScene }) {
  const { left: Left, leftHue, leftRatio, right: Right, rightHue, rightRatio } = pageScenes[scene]
  return <div className={`season-page-art is-${scene}`} aria-hidden="true">
    <span className="season-page-figure is-left" style={{ aspectRatio: leftRatio }}><Left hue={leftHue} className="size-full" /></span>
    <span className="season-page-figure is-right" style={{ aspectRatio: rightRatio }}><Right hue={rightHue} className="size-full" /></span>
  </div>
}

/** Deep indigo banner: aurora light, a glass grid floor, a ring and a cube either side, small orbs. */
function GlassBannerArt() {
  return <div className="g3-banner-art" aria-hidden="true">
    <span className="g3-banner-glow is-violet" />
    <span className="g3-banner-glow is-cyan" />
    <div className="g3-floor is-banner"><span className="g3-floor-grid" /></div>
    <span className="g3-banner-orb is-a"><GlassOrb hue="pink" /></span>
    <span className="g3-banner-orb is-b"><GlassOrb hue="cyan" /></span>
    <span className="g3-banner-orb is-c"><GlassSparkle hue="violet" /></span>
    <span className="season-banner-figure is-left" style={{ aspectRatio: '120 / 100' }}><GlassRing hue="cyan" className="size-full" /></span>
    <span className="season-banner-figure is-right" style={{ aspectRatio: '1 / 1' }}><GlassCube hue="violet" className="size-full" /></span>
  </div>
}

/* Footer: a row of glass shapes resting on a glass floor under an aurora horizon, each with its
   soft contact shadow and a faint reflection in the floor. */
const footerShapes: { Art: Art; hue: GlassHue; left: number; size: number; ratio: string }[] = [
  { Art: GlassPrism, hue: 'pink', left: 7, size: 46, ratio: '1 / 1' },
  { Art: GlassOrb, hue: 'cyan', left: 19, size: 34, ratio: '1 / 1' },
  { Art: GlassPill, hue: 'amber', left: 32, size: 26, ratio: '120 / 60' },
  { Art: GlassRing, hue: 'violet', left: 50, size: 58, ratio: '120 / 100' },
  { Art: GlassCube, hue: 'cyan', left: 68, size: 44, ratio: '1 / 1' },
  { Art: GlassOrb, hue: 'pink', left: 81, size: 28, ratio: '1 / 1' },
  { Art: GlassPrism, hue: 'violet', left: 93, size: 38, ratio: '1 / 1' },
]

function GlassFooterScene({ className = '' }: { className?: string }) {
  return <div className={`g3-stage ${className}`} aria-hidden="true">
    <span className="g3-stage-aurora" />
    <div className="g3-floor is-footer"><span className="g3-floor-grid" /></div>
    {footerShapes.map(({ Art, hue, left, size, ratio }, i) => <span
      key={left}
      className={`g3-stage-item${i % 2 ? ' is-minor' : ''}`}
      style={{ left: `${left}%`, height: `${size}%`, aspectRatio: ratio, '--float-delay': `${-i * 1.6}s` } as CSSProperties}
    >
      <span className="g3-stage-shadow" />
      <span className="g3-stage-reflection"><Art hue={hue} className="size-full" /></span>
      <span className="g3-stage-shape"><Art hue={hue} className="size-full" /></span>
    </span>)}
  </div>
}

function GlassFooterWish({ lang }: { lang: Lang }) {
  return <span className="g3-footer-wish"><GlassGemMark className="size-4" />{t('g3FooterWish', lang)}</span>
}

/** An aurora line under the header with a slow glint passing along it. */
function GlassHeaderAccent() {
  return <span className="g3-header-accent" aria-hidden="true"><span className="g3-header-glint" /></span>
}

function GlassLogoMark() {
  return <span className="g3-logo-orb" aria-hidden="true"><GlassOrb hue="cyan" /></span>
}

/* Site-wide: a few small glass bubbles rising very slowly (composited spans, no SVG). */
const bubbles = Array.from({ length: 10 }, (_, i) => {
  const seed = ((i * 7919) % 97) / 97 // a fixed 0..1 spread, the same on every render
  return {
    left: `${Math.round(((i * 37) % 94) + 3 + seed * 2)}%`,
    '--rise': `${(30 + seed * 16).toFixed(1)}s`,
    '--delay': `${(-seed * 40 - i * 3.1).toFixed(1)}s`,
    '--size': `${Math.round(8 + ((i * 7) % 4) * 4)}px`,
    '--sway': `${Math.round(((i * 23) % 30) - 15)}px`,
    '--still-y': `calc(${12 + ((i * 47) % 74)} * var(--vh))`,
  } as CSSProperties
})

function GlassBubbles() {
  return <div className="g3-bubbles" aria-hidden="true">
    {bubbles.map((style, i) => <span key={i} className="g3-bubble" style={style} />)}
  </div>
}

export const glass3dDecor: SeasonalDecor = {
  Hero: GlassHeroScene,
  Greeting: GlassGreeting,
  SectionTopper: GlassSectionTopper,
  StepArt: GlassStepArt,
  MenuTag: GlassMenuTag,
  LabelMark: GlassGemMark,
  HeadingRule: GlassBeadRule,
  PhotoDecor: GlassPhotoDecor,
  PageArt: GlassPageArt,
  BannerArt: GlassBannerArt,
  FooterScene: GlassFooterScene,
  FooterWish: GlassFooterWish,
  HeaderAccent: GlassHeaderAccent,
  LogoMark: GlassLogoMark,
  Atmosphere: GlassBubbles,
}
