import type { CSSProperties } from 'react'
import { t, type Lang } from '@/lib/i18n'
import type { PageScene, SeasonalDecor } from '@/components/site/seasonal/registry'
import { PchumHeroScene } from '@/components/site/pchum-ben/HeroScene'
import { CandleTrio, ChediShrine, IncenseUrn, LitCandle, TempleArt, Lotus, LotusBud, LotusLamp, OfferingBowl, Pagoda, PhotoLotusPond } from '@/components/site/pchum-ben/PchumArt'
import { KbachCorner, pchumBenCorners } from '@/components/site/seasonal/CornerOrnaments'
import { chedi, palm, r1 } from '@/components/site/seasonal/khmer-shapes'
import { BannerStars, PchumBannerScene } from '@/components/site/seasonal/BannerScenes'
import { LotusLineRule } from '@/components/site/seasonal/HeadingRules'
import { LotusCandleMark } from '@/components/site/seasonal/LabelMarks'

/*
 * Pchum Ben decorations ("Lotus & Candlelight"): lotus flowers, small candles, a pagoda at
 * dusk and offering bowls, in soft gold and deep maroon. Respectful and quiet rather than
 * festive. Registered in components/site/seasonal/registry.ts (lazily, see ./lazy.ts).
 */

function PchumGreeting({ lang, className = '' }: { lang: Lang; className?: string }) {
  return <p className={`seasonal-ribbon pb-ribbon ${className}`}><LotusBud className="size-4 shrink-0" />{t('pbGreeting', lang)}</p>
}

/** Thin gold line with a lotus bud in the middle. */
function PchumSectionTopper() {
  return <div className="pb-section-divider" aria-hidden="true"><span className="pb-divider-line" /><LotusBud className="pb-divider-bud" /><span className="pb-divider-line" /></div>
}

/* Each step gets a small painted picture (lotus, candle, offering bowl) and a gold kbach scroll in the corner. */
const stepPictures = [
  () => <Lotus className="pb-step-lotus" />,
  () => <LitCandle className="pb-step-candle" delaySeconds={-1.5} />,
  () => <OfferingBowl className="pb-step-bowl" />,
]

function PchumStepArt({ index }: { index: number }) {
  // A different hand-drawn corner on each card.
  const Corner = pchumBenCorners[index % pchumBenCorners.length]
  const Picture = stepPictures[index % stepPictures.length]
  return <>
    <span className="pb-step-badge" aria-hidden="true"><Picture /></span>
    <span className="pb-step-watermark" aria-hidden="true"><Corner className="size-full" /></span>
  </>
}

/** A small lit candle standing in the corner of a featured menu card. */
function PchumMenuTag({ index = 0 }: { index?: number }) {
  return <span className="pb-menu-tag" aria-hidden="true"><LitCandle delaySeconds={-index * 1.3} /></span>
}

/** Story photo: gold kbach scrolls at the top corners, and a corner of lotus pond at each lower
 *  corner (an open lotus with a lit candle on the left, buds on the right). */
function PchumPhotoDecor() {
  return <div className="pb-photo-decor" aria-hidden="true">
    <span className="pb-photo-scroll is-left"><KbachCorner className="size-full" /></span>
    <span className="pb-photo-scroll is-right"><KbachCorner className="size-full" /></span>
    <span className="pb-photo-pond is-left">
      <PhotoLotusPond className="size-full" />
      <LitCandle className="pb-photo-candle" delaySeconds={-1.6} />
    </span>
    <span className="pb-photo-pond is-right"><PhotoLotusPond className="size-full" variant="buds" /></span>
  </div>
}

function PchumPageArt({ scene }: { scene: PageScene }) {
  // A different pair on each page: the pagoda and offering bowl (about), candles and a lotus
  // lamp (contact), a family chedi and an incense urn (map).
  const left = scene === 'contact' ? <CandleTrio /> : scene === 'map' ? <ChediShrine className="size-full" /> : <Pagoda className="size-full" />
  const leftRatio = scene === 'contact' ? '120 / 80' : scene === 'map' ? '1 / 1' : '460 / 250'
  const right = scene === 'about' ? <OfferingBowl className="size-full" /> : scene === 'map' ? <IncenseUrn className="size-full" /> : <LotusLamp />
  const rightRatio = scene === 'about' ? '130 / 120' : scene === 'map' ? '128 / 132' : '100 / 90'
  return <div className={`season-page-art is-${scene}`} aria-hidden="true">
    <span className="season-page-figure is-left" style={{ aspectRatio: leftRatio }}>{left}</span>
    <span className="season-page-figure is-right" style={{ aspectRatio: rightRatio }}>{right}</span>
  </div>
}

const bannerCandles = [[19, 6], [27, 11], [33, 5], [41, 9], [46, 4], [55, 8], [61, 4], [68, 10], [74, 6], [81, 9]]

/** Dusk banner: first stars over the pagoda grounds (tree line, palms, chedis), the pagoda on
 *  one side, an offering bowl on the other, candles glowing along the grounds. */
function PchumBannerArt() {
  return <div className="pb-banner-art" aria-hidden="true">
    <span className="pb-banner-glow" />
    <BannerStars className="pb-banner-stars" warm="#f3c86e" />
    <PchumBannerScene className="pb-banner-scene" />
    {/* Candles set out unevenly along the grounds, as families place them. */}
    <span className="pb-banner-candles">{bannerCandles.map(([left, lift], i) => <span key={left} className="pb-banner-candle" style={{ left: `${left}%`, bottom: `${lift}px`, '--delay': `${(-i * 0.9).toFixed(1)}s` } as CSSProperties} />)}</span>
    <span className="season-banner-figure is-left" style={{ aspectRatio: '460 / 250' }}><Pagoda className="size-full" /></span>
    <span className="season-banner-figure is-right" style={{ aspectRatio: '130 / 120' }}><OfferingBowl className="size-full" /></span>
  </div>
}

/* Footer: the pagoda grounds at dusk (1800 × 200). A far tree line, sugar palms, the hall with
   its chedis in colour (the same Khmer shapes as the hero pagoda), sand stupas, and a lotus pond
   along the front with candles standing on the bank. Built once as a handful of paths. */
const G = 186
const grounds = (() => {
  const treeLine = `M0 ${G - 30}C80 ${G - 52} 150 ${G - 40} 230 ${G - 50}S390 ${G - 34} 470 ${G - 46}S640 ${G - 58} 720 ${G - 40}V${G}H0ZM1080 ${G - 40}C1160 ${G - 60} 1250 ${G - 44} 1330 ${G - 52}S1500 ${G - 36} 1580 ${G - 50}S1720 ${G - 40} 1800 ${G - 34}V${G}H1080Z`
  let trunks = ''
  let fronds = ''
  for (const [x, h, lean] of [[60, 120, 5], [150, 96, -4], [300, 110, 3], [1500, 104, -3], [1640, 124, 5], [1740, 92, -4]] as const) {
    const tree = palm(x / 1.8, G / 1.8, h / 1.8, lean / 1.8)
    trunks += tree.trunk
    fronds += tree.leaves
  }
  const chedis = chedi(640, G, 1.15) + chedi(1160, G, 1.15) + chedi(560, G, 0.8) + chedi(1240, G, 0.8)
  let stupas = ''
  for (const x of [470, 1330]) for (const [half, lift, height] of [[26, 0, 10], [19, 9, 9], [12, 17, 13]]) stupas += `M${x - half} ${G - lift}C${x - half * 0.8} ${G - lift - height} ${x + half * 0.8} ${G - lift - height} ${x + half} ${G - lift}Z`
  // Bodhi trees: a broad canopy of overlapping crowns on a thick trunk with hanging aerial roots,
  // its trunk wrapped in a coloured sash as at Cambodian pagodas. [x, scale]
  let bodhiCanopy = ''
  let bodhiLight = ''
  let bodhiTrunks = ''
  let bodhiRoots = ''
  let sashes = ''
  for (const [x, k] of [[400, 1], [1440, 0.78]] as const) {
    for (const [dx, dy, r] of [[-46, -92, 30], [-14, -112, 36], [26, -104, 34], [52, -84, 26], [-62, -70, 22], [4, -80, 30], [34, -70, 24]]) {
      const cxr = x + dx * k
      const cyr = G + dy * k
      bodhiCanopy += `M${r1(cxr - r * k)} ${r1(cyr)}a${r1(r * k)} ${r1(r * k)} 0 1 0 ${r1(r * k * 2)} 0a${r1(r * k)} ${r1(r * k)} 0 1 0 ${r1(-r * k * 2)} 0`
      // Light catching the upper-left of each crown gives the canopy volume.
      const hr = r * k * 0.55
      bodhiLight += `M${r1(cxr - r * k * 0.28 - hr)} ${r1(cyr - r * k * 0.3)}a${r1(hr)} ${r1(hr)} 0 1 0 ${r1(hr * 2)} 0a${r1(hr)} ${r1(hr)} 0 1 0 ${r1(-hr * 2)} 0`
    }
    bodhiTrunks += `M${r1(x - 9 * k)} ${G}C${r1(x - 7 * k)} ${r1(G - 30 * k)} ${r1(x - 12 * k)} ${r1(G - 50 * k)} ${r1(x - 22 * k)} ${r1(G - 70 * k)}L${r1(x - 14 * k)} ${r1(G - 72 * k)}C${r1(x - 4 * k)} ${r1(G - 56 * k)} ${r1(x + 4 * k)} ${r1(G - 56 * k)} ${r1(x + 14 * k)} ${r1(G - 74 * k)}L${r1(x + 21 * k)} ${r1(G - 70 * k)}C${r1(x + 12 * k)} ${r1(G - 50 * k)} ${r1(x + 8 * k)} ${r1(G - 30 * k)} ${r1(x + 10 * k)} ${G}Z`
    for (const dx of [-40, -28, 30, 44]) bodhiRoots += `M${r1(x + dx * k)} ${r1(G - 64 * k)}V${r1(G - (38 - (dx % 7)) * k)}`
    sashes += `M${r1(x - 9 * k)} ${r1(G - 24 * k)}h${r1(19 * k)}v${r1(5 * k)}h${r1(-19 * k)}Z`
  }

  // Two tall poles flying long Buddhist flags either side of the temple.
  const flagPoles = [700, 1100].map(x => `M${x} ${G}V${G - 120}`).join('')
  const flagStripes = [700, 1100].map(x => ['#2a5bb8', '#f5c400', '#c8242c', '#f8f4ea', '#e8742a'].map((colour, i) => ({ d: `M${x + 1.5} ${G - 116 + i * 9}h${14 - i}v9h${-(14 - i)}Z`, colour }))).flat()

  // Reeds at the pond's edges.
  let reeds = ''
  for (const x of [40, 64, 300, 330, 1490, 1520, 1760, 1784]) reeds += `M${x} 198Q${x - 3} 186 ${x - 6} 176M${x + 4} 198Q${x + 5} 188 ${x + 9} 180`

  return { treeLine, trunks, fronds, chedis, stupas, bodhiCanopy, bodhiLight, bodhiTrunks, bodhiRoots, sashes, flagPoles, flagStripes, reeds }
})()
const pondLotus = [[110, 0.42], [380, 0.5], [700, 0.36], [1110, 0.46], [1420, 0.4], [1700, 0.5]] as const
const pondPads = [[220, 12], [520, 9], [820, 11], [1000, 8], [1270, 12], [1560, 10]] as const
const footerCandles = [10, 24, 36, 63, 75, 89]

function PchumFooterScene({ className = '' }: { className?: string }) {
  return <div className={`pb-grounds ${className}`} aria-hidden="true">
    <svg viewBox="0 0 1800 200" preserveAspectRatio="xMidYMax slice" className="pb-grounds-art" focusable="false">
      <path d={grounds.treeLine} fill="var(--pb-far)" />
      {/* palm() draws small trees: drawn at 1/1.8 size and scaled up so the crowns stay in proportion. */}
      <g transform="scale(1.8)">
        <path d={grounds.trunks} fill="none" stroke="var(--pb-palm)" strokeWidth="1.7" strokeLinecap="round" />
        <path d={grounds.fronds} fill="var(--pb-palm)" />
      </g>
      {/* Bodhi trees. */}
      <path d={grounds.bodhiCanopy} fill="var(--pb-bodhi)" />
      <path d={grounds.bodhiLight} fill="var(--pb-bodhi-light)" />
      <path d={grounds.bodhiRoots} stroke="var(--pb-palm)" strokeWidth="1.2" opacity=".7" />
      <path d={grounds.bodhiTrunks} fill="var(--pb-palm)" />
      <path d={grounds.sashes} fill="#e8742a" />
      <path d={grounds.chedis} fill="var(--pb-stone)" stroke="var(--pb-stone-line)" strokeWidth=".8" />
      <path d={grounds.stupas} fill="var(--pb-stone)" stroke="var(--pb-stone-line)" strokeWidth=".8" />
      {/* Flag poles, then the temple itself — the same detailed drawing as the hero. */}
      <path d={grounds.flagPoles} stroke="var(--pb-palm)" strokeWidth="2.4" strokeLinecap="round" />
      {grounds.flagStripes.map(({ d, colour }) => <path key={d} d={d} fill={colour} />)}
      <g transform={`translate(${900 - 230 * 0.92} ${G - 244 * 0.92}) scale(.92)`}><TempleArt /></g>
      {/* Ground, then the pond with the doorways' light on the water. */}
      <path d={`M0 ${G}H1800V200H0Z`} fill="var(--pb-bank)" />
      <path d="M0 192Q450 189 900 191T1800 192V200H0Z" fill="var(--pb-pond)" />
      <path d="M876 193H924M866 196H934M884 199H916" stroke="var(--pb-window)" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
      <path d={grounds.reeds} fill="none" stroke="#5d7f4c" strokeWidth="1.6" strokeLinecap="round" />
      {pondPads.map(([x, rx]) => <ellipse key={x} cx={x} cy="196" rx={rx} ry="2.4" fill="#5d7f4c" />)}
      {pondLotus.map(([x, s]) => <g key={x} transform={`translate(${x - 50 * s} ${197 - 66 * s}) scale(${s})`}><use href="#pb-footer-lotus" /></g>)}
      <defs>
        <g id="pb-footer-lotus">
          <ellipse cx="50" cy="62" rx="36" ry="6" fill="#5d7f4c" />
          {[[-56, '#d98797'], [56, '#d98797'], [-30, '#eba9b5'], [30, '#eba9b5'], [-12, '#f6cdd4'], [12, '#f6cdd4'], [0, '#fbe3e6']].map(([angle, fill]) => <path key={angle} d="M50 58C40 46 41 26 50 16C59 26 60 46 50 58Z" fill={fill as string} stroke="#eba9b5" strokeWidth=".6" transform={`rotate(${angle} 50 58)`} />)}
        </g>
      </defs>
    </svg>
    <div className="pb-grounds-candles">
      {footerCandles.map((left, i) => <span key={left} className="pb-grounds-candle" style={{ left: `${left}%` }}><LitCandle delaySeconds={-i * 1.1} /></span>)}
    </div>
  </div>
}

function PchumFooterWish({ lang }: { lang: Lang }) {
  return <span className="pb-footer-wish"><LotusBud className="size-4" />{t('pbFooterWish', lang)}</span>
}

/** A fine gold line with small lotus-bud dots under the header. */
function PchumHeaderAccent() {
  return <span className="pb-header-accent" aria-hidden="true" />
}

function PchumLogoMark() {
  return <LotusBud className="pb-logo-lotus" />
}

/* Site-wide: a few candle lights floating up very slowly (composited spans). */
const floating = Array.from({ length: 12 }, (_, i) => {
  const seed = ((i * 7919) % 97) / 97 // a fixed 0..1 spread, the same on every render
  return {
    left: `${Math.round(((i * 37) % 96) + 2 + seed * 2)}%`,
    '--rise': `${(30 + seed * 16).toFixed(1)}s`,
    '--delay': `${(-seed * 40 - i * 2.5).toFixed(1)}s`,
    '--size': `${Math.round(5 + ((i * 7) % 5))}px`,
    '--sway': `${Math.round(((i * 23) % 24) - 12)}px`,
    '--still-y': `calc(${12 + ((i * 47) % 76)} * var(--vh))`,
  } as CSSProperties
})

function CandleLights() {
  return <div className="pb-floating" aria-hidden="true">
    {floating.map((style, i) => <span key={i} className="pb-floating-light" style={style} />)}
  </div>
}

export const pchumBenDecor: SeasonalDecor = {
  Hero: PchumHeroScene,
  Greeting: PchumGreeting,
  SectionTopper: PchumSectionTopper,
  StepArt: PchumStepArt,
  MenuTag: PchumMenuTag,
  LabelMark: LotusCandleMark,
  HeadingRule: LotusLineRule,
  PhotoDecor: PchumPhotoDecor,
  PageArt: PchumPageArt,
  BannerArt: PchumBannerArt,
  FooterScene: PchumFooterScene,
  FooterWish: PchumFooterWish,
  HeaderAccent: PchumHeaderAccent,
  LogoMark: PchumLogoMark,
  Atmosphere: CandleLights,
}
