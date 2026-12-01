import type { CSSProperties } from 'react'
import { t, type Lang } from '@/lib/i18n'
import type { PageScene, SeasonalDecor } from '@/components/site/seasonal/registry'
import { AngkorHeroScene } from '@/components/site/angkor-wat/HeroScene'
import { AngkorTemple, ApsaraDancer, BayonFace, SbekThomPuppet, LilyPond, NagaBalustrade, SugarPalms, TempleArt, WaterLilies } from '@/components/site/angkor-wat/AngkorArt'
import { angkorWatCorners, CarvedFrameCorner } from '@/components/site/seasonal/CornerOrnaments'
import { palm, r1 } from '@/components/site/seasonal/khmer-shapes'
import { AngkorBannerFrieze, KbachBand } from '@/components/site/seasonal/BannerScenes'
import { TempleFriezeRule } from '@/components/site/seasonal/HeadingRules'
import { TempleTowerMark } from '@/components/site/seasonal/LabelMarks'

/*
 * Angkor Wat decorations ("Golden Stone"): the temple and its five towers, a Bayon face, the
 * naga, carved lintels, water lilies and sugar palms, in ancient stone beige, sandstone gold
 * and deep temple brown. Elegant and peaceful; available all year. Registered in
 * components/site/seasonal/registry.ts (lazily, see ./lazy.ts).
 */

function AngkorGreeting({ lang, className = '' }: { lang: Lang; className?: string }) {
  return <p className={`seasonal-ribbon aw-ribbon ${className}`}><TempleTowerMark className="shrink-0" />{t('awGreeting', lang)}</p>
}

/** A carved lintel band: gold lines either side of a small tower. */
function AngkorSectionTopper() {
  return <div className="aw-section-divider" aria-hidden="true"><span className="aw-divider-line" /><TempleTowerMark className="aw-divider-tower" /><span className="aw-divider-line" /></div>
}

/* Each step gets a small stone picture and a different carved corner. */
const stepPictures = [
  () => <WaterLilies className="aw-step-lilies" />,
  () => <BayonFace className="aw-step-face" />,
  () => <SugarPalms className="aw-step-palms" />,
]

function AngkorStepArt({ index }: { index: number }) {
  const Corner = angkorWatCorners[index % angkorWatCorners.length]
  const Picture = stepPictures[index % stepPictures.length]
  return <>
    <span className="aw-step-badge" aria-hidden="true"><Picture /></span>
    <span className="aw-step-watermark" aria-hidden="true"><Corner className="size-full" /></span>
  </>
}

/** A small gold tower charm hanging in the corner of a featured menu card. */
function AngkorMenuTag({ index = 0 }: { index?: number }) {
  return <span className="aw-menu-tag" aria-hidden="true" style={{ '--sway-delay': `${-index * 1.7}s` } as CSSProperties}>
    <span className="aw-menu-cord" /><TempleTowerMark className="aw-menu-tower" />
  </span>
}

/** Story photo: carved gold frame corners at the top, water lilies at the lower corners. */
function AngkorPhotoDecor() {
  return <div className="aw-photo-decor" aria-hidden="true">
    <span className="aw-photo-corner is-left"><CarvedFrameCorner className="size-full" /></span>
    <span className="aw-photo-corner is-right"><CarvedFrameCorner className="size-full" /></span>
    <span className="aw-photo-lilies is-left"><WaterLilies className="size-full" /></span>
    <span className="aw-photo-lilies is-right"><WaterLilies className="size-full" bloom={false} /></span>
  </div>
}

// A different pair on each page: the temple and an Apsara dancer (about), a Bayon face and a
// Sbek Thom shadow puppet (contact), the naga balustrade and sugar palms (map).
const pageScenes = {
  about: { left: AngkorTemple, leftRatio: '600 / 240', right: ApsaraDancer, rightRatio: '100 / 150' },
  contact: { left: BayonFace, leftRatio: '120 / 130', right: SbekThomPuppet, rightRatio: '110 / 150' },
  map: { left: NagaBalustrade, leftRatio: '140 / 120', right: SugarPalms, rightRatio: '100 / 140' },
} as const

function AngkorPageArt({ scene }: { scene: PageScene }) {
  const { left: Left, leftRatio, right: Right, rightRatio } = pageScenes[scene]
  return <div className={`season-page-art is-${scene}`} aria-hidden="true">
    <span className="season-page-figure is-left" style={{ aspectRatio: leftRatio }}><Left className="size-full" /></span>
    <span className="season-page-figure is-right" style={{ aspectRatio: rightRatio }}><Right className="size-full" /></span>
  </div>
}

/** Temple-brown banner: Angkor Wat glowing behind the title, a carved frieze of war boats, gold
 *  lotus-petal borders, an Apsara dancer and a Sbek Thom shadow puppet. */
function AngkorBannerArt() {
  return <div className="aw-banner-art" aria-hidden="true">
    <span className="aw-banner-glow" />
    {/* Angkor Wat glowing softly behind the shop name, the carved frieze low in the stone, and
        gold lotus-petal borders top and bottom like a carved frame. */}
    <span className="aw-banner-temple"><AngkorTemple className="size-full" /></span>
    <AngkorBannerFrieze className="aw-banner-frieze" />
    <KbachBand className="aw-banner-band is-top" />
    <KbachBand className="aw-banner-band is-bottom" />
    <span className="season-banner-figure is-left" style={{ aspectRatio: '100 / 150' }}><ApsaraDancer className="size-full" /></span>
    <span className="season-banner-figure is-right" style={{ aspectRatio: '110 / 150' }}><SbekThomPuppet className="size-full" /></span>
  </div>
}

/* Footer: Angkor Wat at golden hour across the moat (1800 × 260). The sun sets behind the central
   tower; a forest line and clumps of sugar palms of many heights stand either side; the temple
   (the same drawing as the hero) rises over its terrace, the causeway runs to it between naga
   balustrades, and the moat in front holds its reflection, the gold light and the lilies.
   Built once from a handful of paths; nothing inside it animates. */
const FH = 260
const G = 212
const T_SCALE = 0.86
const moat = (() => {
  const forest = `M0 ${G - 34}C90 ${G - 58} 170 ${G - 44} 260 ${G - 56}S420 ${G - 40} 520 ${G - 52}S660 ${G - 38} 760 ${G - 46}V${G}H0ZM1040 ${G - 46}C1140 ${G - 36} 1240 ${G - 54} 1340 ${G - 44}S1520 ${G - 58} 1620 ${G - 42}S1740 ${G - 52} 1800 ${G - 36}V${G}H1040Z`
  // Sugar palms in clumps: tall, short and leaning, nearer to the temple and out to the edges.
  let trunks = ''
  let fronds = ''
  const clumps = [[40, 128, 4], [78, 96, -3], [150, 150, 3], [196, 104, -4], [330, 120, 2], [372, 88, -2], [520, 140, 4], [560, 102, -3], [610, 76, 2],
    [1190, 80, -2], [1236, 108, 3], [1280, 146, -4], [1420, 92, 2], [1462, 132, -3], [1604, 112, 4], [1650, 152, -2], [1700, 94, 3], [1768, 124, -3]]
  for (const [x, h, lean] of clumps) {
    const tree = palm(x / 1.8, G / 1.8, h / 1.8, lean / 1.8)
    trunks += tree.trunk
    fronds += tree.leaves
  }
  // The causeway from the near bank to the temple's gate, its naga balustrades ending in raised hoods.
  const causeway = `M842 ${FH}L880 ${G + 2}H920L958 ${FH}Z`
  let naga = `M842 ${FH}L880 ${G + 2}M958 ${FH}L920 ${G + 2}`
  for (const [x, dir] of [[842, -1], [958, 1]] as const) {
    for (const a of [-50, -25, 0, 25, 50]) {
      const rad = ((a - 90) * Math.PI) / 180
      naga += `M${x} ${FH - 8}L${r1(x + dir * 2 + Math.cos(rad) * 9)} ${r1(FH - 8 + Math.sin(rad) * 9)}`
    }
  }
  // Birds heading home over the forest.
  const birds = [[300, 54, 1], [332, 46, .8], [356, 60, .7], [1430, 40, 1], [1462, 52, .8]].map(([x, y, s]) => `M${x} ${y}q${r1(5 * s)} ${r1(-4 * s)} ${r1(10 * s)} 0q${r1(5 * s)} ${r1(-4 * s)} ${r1(10 * s)} 0`).join('')
  return { forest, trunks, fronds, causeway, naga, birds }
})()
const footerMotes = [12, 27, 41, 58, 72, 86]

function AngkorFooterScene({ className = '' }: { className?: string }) {
  const tx = r1(900 - 300 * T_SCALE)
  const ty = r1(G - 232 * T_SCALE)
  return <div className={`aw-moat aw-gilded ${className}`} aria-hidden="true">
    <svg viewBox={`0 0 1800 ${FH}`} preserveAspectRatio="xMidYMax slice" className="aw-moat-art" focusable="false">
      {/* The setting sun behind the central tower: soft rings of light, then the disc. */}
      {[[150, .08], [104, .12], [70, .18], [44, .3]].map(([r, o]) => <circle key={r} cx="900" cy={G - 150} r={r} fill="var(--aw-sun)" opacity={o} />)}
      <circle cx="900" cy={G - 150} r="26" fill="var(--aw-sun)" opacity=".85" />
      <path d={moat.birds} fill="none" stroke="var(--aw-palm)" strokeWidth="1.6" strokeLinecap="round" opacity=".7" />
      <path d={moat.forest} fill="var(--aw-far)" />
      <g transform="scale(1.8)">
        <path d={moat.trunks} fill="none" stroke="var(--aw-palm)" strokeWidth="1.5" strokeLinecap="round" />
        <path d={moat.fronds} fill="var(--aw-palm)" />
      </g>
      <g transform={`translate(${tx} ${ty}) scale(${T_SCALE})`}><TempleArt /></g>
      {/* Bank, then the moat: the temple's reflection, the sun's path of gold on the water. */}
      <path d={`M0 ${G - 2}H1800V${G + 4}H0Z`} fill="var(--aw-bank)" />
      <path d={`M0 ${G + 4}H1800V${FH}H0Z`} fill="var(--aw-water)" />
      <g transform={`translate(${tx} ${r1(2 * (G + 4) - ty)}) scale(${T_SCALE} ${-T_SCALE})`} opacity=".3"><TempleArt /></g>
      <path d={`M870 ${G + 12}H930M852 ${G + 20}H948M876 ${G + 28}H924M862 ${G + 36}H938`} stroke="var(--aw-gold)" strokeWidth="2" strokeLinecap="round" opacity=".55" />
      <path d={`M300 ${G + 18}H360M1440 ${G + 24}H1500M560 ${G + 32}H600M1220 ${G + 14}H1270`} stroke="var(--aw-light)" strokeWidth="1.2" strokeLinecap="round" opacity=".5" />
      <path d={moat.causeway} fill="var(--aw-stone)" />
      <path d={moat.naga} fill="none" stroke="var(--aw-shade)" strokeWidth="2.6" strokeLinecap="round" />
    </svg>
    <div className="aw-moat-lilies is-left"><LilyPond /></div>
    <div className="aw-moat-lilies is-right"><LilyPond /></div>
    <div className="aw-moat-motes">
      {footerMotes.map((left, i) => <span key={left} className="aw-mote is-footer" style={{ left: `${left}%`, '--rise': `${24 + (i % 3) * 5}s`, '--delay': `${-i * 3.4}s` } as CSSProperties} />)}
    </div>
  </div>
}

function AngkorFooterWish({ lang }: { lang: Lang }) {
  return <span className="aw-footer-wish"><TempleTowerMark className="size-4" />{t('awFooterWish', lang)}</span>
}

/** A fine double gold line with carved petals under the header. */
function AngkorHeaderAccent() {
  return <span className="aw-header-accent" aria-hidden="true" />
}

function AngkorLogoMark() {
  return <TempleTowerMark className="aw-logo-tower" />
}

/* Site-wide: a few gold motes drifting up very slowly through warm light (composited spans). */
const floating = Array.from({ length: 12 }, (_, i) => {
  const seed = ((i * 6007) % 89) / 89 // a fixed 0..1 spread, the same on every render
  return {
    left: `${Math.round(((i * 41) % 96) + 2 + seed * 2)}%`,
    '--rise': `${(34 + seed * 18).toFixed(1)}s`,
    '--delay': `${(-seed * 44 - i * 2.7).toFixed(1)}s`,
    '--size': `${Math.round(3 + ((i * 5) % 4))}px`,
    '--sway': `${Math.round(((i * 19) % 22) - 11)}px`,
    '--still-y': `calc(${10 + ((i * 53) % 78)} * var(--vh))`,
  } as CSSProperties
})

function GoldenMotes() {
  return <div className="aw-floating" aria-hidden="true">
    {floating.map((style, i) => <span key={i} className="aw-floating-mote" style={style} />)}
  </div>
}

export const angkorWatDecor: SeasonalDecor = {
  Hero: AngkorHeroScene,
  Greeting: AngkorGreeting,
  SectionTopper: AngkorSectionTopper,
  StepArt: AngkorStepArt,
  MenuTag: AngkorMenuTag,
  LabelMark: TempleTowerMark,
  HeadingRule: TempleFriezeRule,
  PhotoDecor: AngkorPhotoDecor,
  PageArt: AngkorPageArt,
  BannerArt: AngkorBannerArt,
  FooterScene: AngkorFooterScene,
  FooterWish: AngkorFooterWish,
  HeaderAccent: AngkorHeaderAccent,
  LogoMark: AngkorLogoMark,
  Atmosphere: GoldenMotes,
}
