import type { CSSProperties } from 'react'
import { chedi, palm, prang, r1, rect, tieredRoof } from '@/components/site/seasonal/khmer-shapes'

/*
 * Pchum Ben artwork ("Lotus & Candlelight"): lotus flowers, small candles, a Khmer pagoda at
 * dusk and offering bowls. Hand-drawn inline SVG, no icon library. The pagoda is built from the
 * same Khmer shapes as the Water Festival and Khmer New Year scenes (seasonal/khmer-shapes.ts):
 * concave roof tiers with chovea hooks, a prang spire and chedis.
 *
 * The festival honours ancestors, so the art stays quiet: no bursts, no fast loops.
 * Candle flames are HTML layers (CandleFlame) animated with transform/opacity only, so they
 * keep glowing on phones; the SVG drawings never animate (see app/pchum-ben.css).
 * Colours that change with light/dark mode are CSS variables (--pb-wall, --pb-roof …).
 * No gradients with ids, so many copies on one page never clash. Everything is decorative.
 */

export const pb = {
  gold: '#d9b46a',
  goldLight: '#f3dfae',
  goldDeep: '#a8823a',
  brass: '#c79a45',
  maroon: '#6e1f2b',
  petalBack: '#d98797',
  petalMid: '#eba9b5',
  petalFront: '#f6cdd4',
  petalPale: '#fbe3e6',
  petalTip: '#c4566d',
  vein: '#c97586',
  pad: '#5d7f4c',
  padDark: '#47653a',
  padLight: '#7a9c62',
  stamen: '#f0c44c',
  wax: '#fbf1dc',
  waxShade: '#ecdcb8',
}

type ArtProps = { className?: string }

/* ── Candle light ─────────────────────────────────────────── */

/** A small flame with a soft halo: an HTML layer, so its slow flicker stays cheap on phones. */
export function CandleFlame({ delaySeconds = 0, className = '' }: { delaySeconds?: number; className?: string }) {
  return <span className={`pb-flame ${className}`} style={{ '--flame-delay': `${delaySeconds}s` } as CSSProperties} aria-hidden="true">
    <span className="pb-flame-halo" />
    <span className="pb-flame-core" />
  </span>
}

/** A beeswax candle with a drip, standing in a small brass lotus holder (flame added separately). */
export function CandleBody({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 40 60" className={`pb-art ${className}`} aria-hidden="true" focusable="false">
    <path d="M20 13.5V8.5" stroke="#3a2a22" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M14 14.5Q20 12.5 26 14.5V46H14Z" fill={pb.wax} />
    <path d="M22 14.5H26V46H22.5Z" fill={pb.waxShade} />
    <path d="M14 14.5Q17 16 18.5 15.2V22.5Q18.5 24.5 17.2 24.5Q16 24.5 16 22.5V16.5Q15 16 14 16.2Z" fill="#fffaf0" />
    <path d="M15.5 17V40" stroke="#fff" strokeWidth="1.3" strokeLinecap="round" opacity=".6" />
    {/* Brass holder: a small open lotus dish on a foot. */}
    <path d="M6 45Q10 51 20 51Q30 51 34 45Q30 47.5 26 46.5Q23 48 20 46.5Q17 48 14 46.5Q10 47.5 6 45Z" fill={pb.brass} />
    <path d="M9 46Q14 49.5 20 49.5Q26 49.5 31 46" fill="none" stroke={pb.goldLight} strokeWidth=".9" opacity=".7" />
    <path d="M16 51H24L25.5 55H14.5Z" fill={pb.goldDeep} />
    <path d="M11 55H29Q30 58 27 58H13Q10 58 11 55Z" fill={pb.brass} />
  </svg>
}

/** A lit candle as one HTML piece: body plus a flickering flame layer. */
export function LitCandle({ className = '', delaySeconds = 0 }: { className?: string; delaySeconds?: number }) {
  return <span className={`pb-candle ${className}`} aria-hidden="true">
    <CandleFlame delaySeconds={delaySeconds} />
    <CandleBody className="pb-candle-body" />
  </span>
}

/* ── Lotus ────────────────────────────────────────────────── */

/** One petal standing on (0,0): full body, a blushed tip and a fine centre vein. */
function petal(length: number, width: number) {
  const w = width
  const l = length
  return {
    body: `M0 0C${r1(-w)} ${r1(-l * 0.3)} ${r1(-w * 0.85)} ${r1(-l * 0.78)} 0 ${-l}C${r1(w * 0.85)} ${r1(-l * 0.78)} ${r1(w)} ${r1(-l * 0.3)} 0 0Z`,
    tip: `M${r1(-w * 0.5)} ${r1(-l * 0.76)}C${r1(-w * 0.32)} ${r1(-l * 0.9)} ${r1(-w * 0.08)} ${r1(-l * 0.98)} 0 ${-l}C${r1(w * 0.08)} ${r1(-l * 0.98)} ${r1(w * 0.32)} ${r1(-l * 0.9)} ${r1(w * 0.5)} ${r1(-l * 0.76)}Q0 ${r1(-l * 0.84)} ${r1(-w * 0.5)} ${r1(-l * 0.76)}Z`,
    vein: `M0 -3V${r1(-l * 0.8)}M0 ${r1(-l * 0.3)}Q${r1(-w * 0.4)} ${r1(-l * 0.5)} ${r1(-w * 0.45)} ${r1(-l * 0.66)}M0 ${r1(-l * 0.3)}Q${r1(w * 0.4)} ${r1(-l * 0.5)} ${r1(w * 0.45)} ${r1(-l * 0.66)}`,
  }
}

/* Petal rings from back to front: [angle, length, width, colour]. */
const petalRings: [number, number, number, string][] = [
  [-78, 22, 9, pb.petalMid], [78, 22, 9, pb.petalMid],
  [-56, 31, 11, pb.petalBack], [56, 31, 11, pb.petalBack],
  [-32, 38, 12, pb.petalMid], [32, 38, 12, pb.petalMid],
]
const frontPetals: [number, number, number, string][] = [[-15, 40, 12.5, pb.petalFront], [15, 40, 12.5, pb.petalFront], [0, 43, 12.5, pb.petalPale]]

/** A lotus pad seen at a low angle: notch, radiating veins and a light rim. */
function LotusPad({ cx = 50, cy = 61, rx = 40, ry = 7.5 }: { cx?: number; cy?: number; rx?: number; ry?: number }) {
  const veins = [-150, -120, -60, -30, 0, 30, 150, 180].map(angle => {
    const a = (angle * Math.PI) / 180
    return `M${cx} ${cy}L${r1(cx + Math.cos(a) * rx * 0.85)} ${r1(cy + Math.sin(a) * ry * 0.85)}`
  }).join('')
  return <g>
    <path d={`M${cx} ${cy}L${r1(cx - rx * 0.16)} ${r1(cy - ry)}C${r1(cx - rx * 0.7)} ${r1(cy - ry * 1.05)} ${cx - rx} ${r1(cy - ry * 0.5)} ${cx - rx} ${cy}C${cx - rx} ${r1(cy + ry * 0.75)} ${r1(cx - rx * 0.55)} ${cy + ry} ${cx} ${cy + ry}C${r1(cx + rx * 0.55)} ${cy + ry} ${cx + rx} ${r1(cy + ry * 0.75)} ${cx + rx} ${cy}C${cx + rx} ${r1(cy - ry * 0.5)} ${r1(cx + rx * 0.7)} ${r1(cy - ry * 1.05)} ${r1(cx + rx * 0.16)} ${r1(cy - ry)}Z`} fill={pb.pad} />
    <path d={`M${cx - rx + 2} ${cy + 1}C${r1(cx - rx * 0.6)} ${r1(cy + ry * 0.9)} ${r1(cx + rx * 0.6)} ${r1(cy + ry * 0.9)} ${cx + rx - 2} ${cy + 1}`} fill="none" stroke={pb.padDark} strokeWidth="2.2" opacity=".7" />
    <path d={veins} stroke={pb.padLight} strokeWidth=".8" opacity=".75" />
  </g>
}

/** The flower itself (in the 100 × 70 lotus box, standing on 50,57). */
function LotusFlower() {
  return <g transform="translate(50 57)">
    {petalRings.map(([angle, length, width, fill]) => {
      const p = petal(length, width)
      return <g key={angle} transform={`rotate(${angle})`}><path d={p.body} fill={fill} /><path d={p.tip} fill={pb.petalTip} opacity=".55" /><path d={p.vein} fill="none" stroke={pb.vein} strokeWidth=".7" opacity=".5" /></g>
    })}
    {/* Golden stamens just visible between the petals. */}
    <path d="M-9 -18l-1.6 -5M-5 -21l-.8 -5M5 -21l.8 -5M9 -18l1.6 -5" stroke={pb.stamen} strokeWidth="1.3" strokeLinecap="round" />
    {frontPetals.map(([angle, length, width, fill]) => {
      const p = petal(length, width)
      return <g key={angle} transform={`rotate(${angle})`}><path d={p.body} fill={fill} stroke={pb.petalMid} strokeWidth=".6" /><path d={p.tip} fill={pb.petalTip} opacity=".6" /><path d={p.vein} fill="none" stroke={pb.vein} strokeWidth=".7" opacity=".45" /></g>
    })}
  </g>
}

/** Open lotus on its pad. */
export function Lotus({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 100 70" className={`pb-art ${className}`} aria-hidden="true" focusable="false">
    <LotusPad />
    <LotusFlower />
  </svg>
}

/** Closed lotus bud on a short stem; used as a small mark. */
export function LotusBud({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 24 24" className={`pb-art ${className}`} aria-hidden="true" focusable="false">
    <path d="M12 23V16.5" stroke={pb.pad} strokeWidth="1.6" strokeLinecap="round" />
    <path d="M12 17.5C6.5 15.5 6.5 8 12 1.5C17.5 8 17.5 15.5 12 17.5Z" fill={pb.petalMid} />
    <path d="M12 17.5C9.2 14.5 9.4 8.5 12 3.5C14.6 8.5 14.8 14.5 12 17.5Z" fill={pb.petalFront} />
    <path d="M12 1.5C10.6 3.2 9.8 4.6 9.4 6C10.6 5.2 11.4 5 12 5C12.6 5 13.4 5.2 14.6 6C14.2 4.6 13.4 3.2 12 1.5Z" fill={pb.petalTip} opacity=".7" />
    <path d="M12 17.5C7.5 17.5 4.5 15 4 12C7.5 12.2 10.5 14 12 17.5ZM12 17.5C16.5 17.5 19.5 15 20 12C16.5 12.2 13.5 14 12 17.5Z" fill={pb.pad} />
  </svg>
}

/** Floating lotus lamp: a lotus on its pad with a lit candle in its heart (HTML piece). */
export function LotusLamp({ className = '', delaySeconds = 0 }: { className?: string; delaySeconds?: number }) {
  return <span className={`pb-lotus-lamp ${className}`} aria-hidden="true">
    <CandleFlame delaySeconds={delaySeconds} className="is-lamp" />
    <Lotus className="pb-lotus-lamp-art" />
  </span>
}

/* ── The pagoda ───────────────────────────────────────────── */

/* Built once, in a 460 × 250 box: stepped plinth and front stairs, a hall of cream walls with
   columns and arched doorways, a gold beam, three maroon roof tiers with gold edges and chovea
   hooks, a gold prang spire, and a chedi on each side. */
const temple = (() => {
  const cx = 230
  const base = 244
  const plinth = rect(cx - 160, base - 9, 320, 9) + rect(cx - 146, base - 18, 292, 9) + rect(cx - 132, base - 26, 264, 8)
  const stairs = `M${cx - 30} ${base}L${cx - 20} ${base - 26}H${cx + 20}L${cx + 30} ${base}Z`
  const stairLines = [6, 12, 18].map(dy => `M${r1(cx - 30 + dy * 0.38)} ${base - dy}H${r1(cx + 30 - dy * 0.38)}`).join('')
  const wallTop = base - 76
  const walls = rect(cx - 116, wallTop, 232, 50)
  let columns = ''
  for (const dx of [-112, -78, -44, 38, 72, 106]) columns += rect(cx + dx, wallTop, 6, 50)
  let doors = `M${cx - 13} ${base - 26}V${base - 54}A13 13 0 0 1 ${cx + 13} ${base - 54}V${base - 26}Z`
  for (const dx of [-61, -27, 55, 89]) doors += `M${cx + dx - 8} ${base - 30}V${base - 50}A8 8 0 0 1 ${cx + dx + 8} ${base - 50}V${base - 30}Z`
  const doorFrames = `M${cx - 17} ${base - 26}V${base - 54}A17 17 0 0 1 ${cx + 17} ${base - 54}V${base - 26}`
  const beam = rect(cx - 124, wallTop - 6, 248, 6)
  const roof = tieredRoof(cx, wallTop - 6, 152, 3, 34)
  const spire = prang(cx, roof.top + 3, 13, 66)
  const chedis = chedi(34, base, 1) + chedi(426, base, 1)
  // A low wall with lotus-bud posts in front of the hall.
  let posts = ''
  for (let x = 74; x <= 386; x += 24) if (Math.abs(x - cx) > 36) posts += `M${x - 3} ${base}V${base - 12}Q${x} ${base - 18} ${x + 3} ${base - 12}V${base}Z`
  return { plinth, stairs, stairLines, walls, columns, doors, doorFrames, beam, roof, spire, chedis, posts }
})()

/** The temple drawing itself (460 × 250 box), shared by the hero and the footer. */
export function TempleArt() {
  return <g>
    <path d={temple.chedis} fill="var(--pb-stone)" stroke="var(--pb-stone-line)" strokeWidth=".8" />
    <path d={temple.plinth} fill="var(--pb-stone)" stroke="var(--pb-stone-line)" strokeWidth=".8" />
    <path d={temple.walls} fill="var(--pb-wall)" />
    <path d={temple.columns} fill="var(--pb-column)" />
    <path d={temple.doors} fill="var(--pb-window)" />
    <path d={temple.doorFrames} fill="none" stroke={pb.gold} strokeWidth="2" />
    <path d={temple.beam} fill={pb.gold} />
    <path d={temple.roof.body} fill="var(--pb-roof)" />
    <path d={temple.roof.edge} fill="none" stroke={pb.gold} strokeWidth="2" />
    <path d={temple.spire} fill={pb.gold} stroke={pb.goldDeep} strokeWidth=".6" />
    <path d={temple.stairs} fill="var(--pb-stone)" stroke="var(--pb-stone-line)" strokeWidth=".8" />
    <path d={temple.stairLines} stroke="var(--pb-stone-line)" strokeWidth=".8" />
    <path d={temple.posts} fill="var(--pb-wall)" stroke="var(--pb-stone-line)" strokeWidth=".7" />
  </g>
}

/** The pagoda (wat) with its two chedis, in colour. */
export function Pagoda({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 460 250" className={`pb-art pb-pagoda ${className}`} aria-hidden="true" focusable="false">
    <TempleArt />
  </svg>
}

/* Hero: the pagoda among sugar palms, standing on the far bank of the pond (560 × 270). */
/* palm() draws small trees, so each is drawn at 1/2.4 size and scaled up: crowns stay in proportion. */
const PALM_SCALE = 2.4
const heroPalms = [[24, 196, 6], [64, 160, -5], [520, 184, -6], [546, 140, 4]].map(([x, h, lean]) => palm(x / PALM_SCALE, 262 / PALM_SCALE, h / PALM_SCALE, lean / PALM_SCALE))

export function HeroTemple({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 560 270" className={`pb-art ${className}`} aria-hidden="true" focusable="false">
    <path d="M0 262C90 250 190 248 280 250C370 248 470 250 560 262V270H0Z" fill="var(--pb-bank)" />
    <g transform={`scale(${PALM_SCALE})`}>
      <path d={heroPalms.map(tree => tree.trunk).join('')} fill="none" stroke="var(--pb-palm)" strokeWidth="1.4" strokeLinecap="round" />
      <path d={heroPalms.map(tree => tree.leaves).join('')} fill="var(--pb-palm)" />
    </g>
    <g transform="translate(50 18)"><TempleArt /></g>
  </svg>
}

/* ── Offerings ────────────────────────────────────────────── */

/** Offering bowl with bay ben (rice balls), a lotus and incense — the heart of Pchum Ben. */
export function OfferingBowl({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 130 120" className={`pb-art ${className}`} aria-hidden="true" focusable="false">
    {[[54, -5], [65, 0], [76, 5]].map(([x, lean]) => <g key={x}>
      <path d={`M${x} 52L${x + lean} 18`} stroke="#7a4a2a" strokeWidth="1.6" strokeLinecap="round" />
      <circle cx={x + lean} cy="18" r="1.7" fill="#f29a3a" />
      <path d={`M${x + lean} 15Q${x + lean - 5} 9 ${x + lean - 1} 3Q${x + lean + 3} -2 ${x + lean - 2} -7`} stroke="#d6cfc6" strokeWidth="1.2" fill="none" strokeLinecap="round" opacity=".65" />
    </g>)}
    {/* Rice balls heaped in the bowl, each with a little shade. */}
    {[[44, 60], [58, 57], [72, 57], [86, 60], [51, 50], [65, 47], [79, 50], [65, 39]].map(([cx, cy]) => <g key={`${cx}-${cy}`}>
      <circle cx={cx} cy={cy} r="8" fill="#fbf6ea" />
      <path d={`M${cx - 7} ${cy + 2}A8 8 0 0 0 ${cx + 7} ${cy + 3}A9 9 0 0 1 ${cx - 7} ${cy + 2}Z`} fill="#ead6b0" />
      {/* Warm outline so the white rice reads on cream backgrounds. */}
      <circle cx={cx} cy={cy} r="8" fill="none" stroke="#c49a5a" strokeWidth="1.3" />
    </g>)}
    {/* Gold bowl on a footed stand. */}
    <path d="M24 64H106C104 85 87 97 65 97C43 97 26 85 24 64Z" fill={pb.brass} />
    <path d="M84 70C82 84 74 92 62 96C80 96 98 86 100 70Z" fill={pb.goldDeep} opacity=".55" />
    <path d="M24 64H106V68.5H24Z" fill={pb.gold} />
    {[38, 52, 65, 78, 92].map(x => <path key={x} d={`M${x} 74Q${x + 3} 80 ${x} 86Q${x - 3} 80 ${x} 74Z`} fill={pb.goldLight} opacity=".55" />)}
    <path d="M54 97H76L80 108H50Z" fill={pb.goldDeep} />
    <path d="M40 108H90Q92 114 86 114H44Q38 114 40 108Z" fill={pb.brass} />
    {/* A lotus bud laid beside the bowl. */}
    <path d="M100 108L118 96" stroke={pb.pad} strokeWidth="2" strokeLinecap="round" />
    <path d="M117 97C115 88 119 80 126 76C128 84 124 93 117 97Z" fill={pb.petalMid} />
    <path d="M117 97C118 90 121 84 125 80" stroke={pb.petalTip} strokeWidth="1" fill="none" opacity=".7" />
  </svg>
}

/** Three candles together (contact page). */
export function CandleTrio({ className = '' }: ArtProps) {
  return <span className={`pb-candle-trio ${className}`} aria-hidden="true">
    <CandleTray className="pb-candle-tray" />
    <LitCandle className="is-a" delaySeconds={-1.2} />
    <LitCandle className="is-b" />
    <LitCandle className="is-c" delaySeconds={-2.4} />
  </span>
}

/* ── Map page ─────────────────────────────────────────────── */

const shrine = (() => {
  const body = chedi(70, 124, 1.25)
  // Gold bands on the three base steps and round the bell's waist.
  const bands = [1, 2, 3].map(i => `M${r1(70 - [30, 24, 19][i - 1] * 1.25)} ${r1(124 - i * 7.5 + 1)}h${r1([30, 24, 19][i - 1] * 2.5)}`).join('')
  // Marigold garlands swagged across the bell.
  let garland = ''
  for (let k = 0; k <= 10; k++) {
    const t = k / 10
    garland += `M${r1(54 + t * 32)} ${r1(84 + Math.sin(t * Math.PI) * 6)}h.1`
  }
  // The same rings and spire as chedi(), drawn again in gold over the white plaster.
  const bellBase = 124 - 18 * 1.25
  const gold = [6, 5, 4, 3].map((w, i) => rect(70 - w * 1.25, bellBase - (29 + i * 4) * 1.25, w * 2.5, 3.4 * 1.25)).join('')
    + `M${r1(70 - 2.2 * 1.25)} ${r1(bellBase - 44 * 1.25)}L70 ${r1(bellBase - 70 * 1.25)}L${r1(70 + 2.2 * 1.25)} ${r1(bellBase - 44 * 1.25)}Z`
  return { body, bands, garland, gold }
})()

/** A whitewashed chedi in the pagoda grounds, where families keep their ancestors' ashes: gold
 *  bands and spire, a lit niche, marigold garlands, a Buddhist flag and offerings at its foot. */
export function ChediShrine({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 140 140" className={`pb-art ${className}`} aria-hidden="true" focusable="false">
    <ellipse cx="70" cy="128" rx="60" ry="6" fill={pb.pad} opacity=".35" />
    {/* Flag pole with the five-colour Buddhist flag. */}
    <path d="M120 126V46" stroke="#7a5a3a" strokeWidth="2" strokeLinecap="round" />
    <circle cx="120" cy="45" r="2.2" fill={pb.gold} />
    {['#2a5bb8', '#f5c400', '#c8242c', '#f8f4ea', '#e8742a'].map((colour, i) => <path key={colour} d={`M121 ${50 + i * 4.4}h${16 - i * 1.4}v4.4h${-(16 - i * 1.4)}Z`} fill={colour} />)}
    <path d={shrine.body} fill="var(--pb-stone, #efe3cc)" stroke="var(--pb-stone-line, #c9b48c)" strokeWidth="1" strokeLinejoin="round" />
    <path d={shrine.bands} stroke={pb.gold} strokeWidth="1.6" />
    {/* Gold rings and spire over the white plaster. */}
    <path d={shrine.gold} fill={pb.gold} stroke={pb.goldDeep} strokeWidth=".6" />
    {/* The niche in the bell, warm with candle light. */}
    <path d="M64 101V93A6 6 0 0 1 76 93V101Z" fill={pb.maroon} />
    <path d="M66.5 101V94A3.5 3.5 0 0 1 73.5 94V101Z" fill="#f3c77a" />
    <path d="M70 96.5Q72 99 70 100.6Q68 99 70 96.5Z" fill="#fff6dc" />
    <path d={shrine.garland} stroke="#f0a42a" strokeWidth="3.2" strokeLinecap="round" />
    <path d="M54 84L52 92M86 84L88 92" stroke="#f0a42a" strokeWidth="2.6" strokeLinecap="round" />
    {/* Offerings at the foot: a banana-leaf cone on each side and a pair of small candles. */}
    {[22, 118].map(x => <g key={x}>
      <path d={`M${x - 7} 126L${x} 106L${x + 7} 126Z`} fill={pb.pad} />
      <path d={`M${x - 4} 120L${x} 110L${x + 4} 120M${x - 6} 126L${x} 114L${x + 6} 126`} fill="none" stroke={pb.padLight} strokeWidth="1" />
      <circle cx={x} cy="105" r="2.4" fill="#f0a42a" />
    </g>)}
    {[34, 106].map(x => <g key={x}>
      <path d={`M${x - 2.2} 126V114h4.4V126Z`} fill={pb.wax} stroke={pb.waxShade} strokeWidth=".6" />
      <circle cx={x} cy="109" r="5" fill="#ffd68a" opacity=".35" />
      <path d={`M${x} 107Q${x + 2.4} 110.5 ${x} 113Q${x - 2.4} 110.5 ${x} 107Z`} fill="#f29a3a" />
    </g>)}
  </svg>
}

/** A brass incense urn of sand: five lit sticks, smoke curling up, a jasmine garland on the rim. */
export function IncenseUrn({ className = '' }: ArtProps) {
  const sticks = [[46, -9], [55, -4], [64, 0], [73, 4], [82, 9]]
  return <svg viewBox="0 0 128 132" className={`pb-art ${className}`} aria-hidden="true" focusable="false">
    {sticks.map(([x, lean], i) => <g key={x}>
      <path d={`M${x} 66L${x + lean} 22`} stroke="#8a4a2a" strokeWidth="1.8" strokeLinecap="round" />
      <path d={`M${x + lean * 0.95} 26L${x + lean} 22`} stroke="#d0312d" strokeWidth="2.2" strokeLinecap="round" />
      <circle cx={x + lean} cy="21.5" r="1.6" fill="#ffb24a" />
      {i % 2 === 0 && <path d={`M${x + lean} 18C${x + lean - 6} 10 ${x + lean + 5} 4 ${x + lean - 1} -4`} fill="none" stroke="#cfc6bc" strokeWidth="1.3" strokeLinecap="round" opacity=".7" />}
    </g>)}
    {/* The urn: wide rim, round body with lotus-petal relief, on a stepped foot. */}
    <path d="M24 64H104V70H24Z" fill={pb.gold} />
    <path d="M28 70H100C102 92 88 106 64 106C40 106 26 92 28 70Z" fill={pb.brass} />
    <path d="M84 72C84 92 76 102 62 105C84 105 98 94 99 72Z" fill={pb.goldDeep} opacity=".5" />
    {[40, 52, 64, 76, 88].map(x => <path key={x} d={`M${x} 98C${x - 6} 92 ${x - 5} 84 ${x} 80C${x + 5} 84 ${x + 6} 92 ${x} 98Z`} fill="none" stroke={pb.goldLight} strokeWidth="1.1" opacity=".7" />)}
    <path d="M30 74Q64 79 98 74" fill="none" stroke={pb.goldLight} strokeWidth="1" opacity=".6" />
    <path d="M54 106H74L77 114H51Z" fill={pb.goldDeep} />
    <path d="M40 114H88Q91 121 85 121H43Q37 121 40 114Z" fill={pb.brass} />
    <ellipse cx="64" cy="126" rx="44" ry="3.6" fill={pb.maroon} opacity=".15" />
    {/* A jasmine garland hung over the rim, with a red rosebud tassel. */}
    <path d="M26 66Q46 80 64 70Q82 80 102 66" fill="none" stroke="#fffaf0" strokeWidth="4.2" strokeDasharray=".1 4.6" strokeLinecap="round" />
    <path d="M64 70V84" stroke="#fffaf0" strokeWidth="3.6" strokeDasharray=".1 4" strokeLinecap="round" />
    <circle cx="64" cy="87" r="3.2" fill="#c4384a" />
  </svg>
}

/** Brass tray the contact-page candles stand on, with a few loose lotus petals. */
export function CandleTray({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 160 24" preserveAspectRatio="none" className={`pb-art ${className}`} aria-hidden="true" focusable="false">
    <path d="M4 6H156Q152 16 140 17H20Q8 16 4 6Z" fill={pb.brass} />
    <path d="M4 6H156V9H4Z" fill={pb.gold} />
    <path d="M10 10Q80 15 150 10" fill="none" stroke={pb.goldLight} strokeWidth="1" opacity=".6" />
    <path d="M60 17H100L104 22H56Z" fill={pb.goldDeep} />
    {[[16, 4, -30], [144, 4, 30]].map(([x, y, a]) => <path key={x} d={`M${x} ${y}C${x - 4} ${y - 2} ${x - 4} ${y - 6} ${x} ${y - 8}C${x + 4} ${y - 6} ${x + 4} ${y - 2} ${x} ${y}Z`} fill={pb.petalMid} transform={`rotate(${a} ${x} ${y})`} />)}
  </svg>
}

/* ── Story photo ──────────────────────────────────────────── */

/** A closed bud on a tall stem, drawn into a larger picture at (x, y) = the bud's base. */
function budOnStem(x: number, base: number, y: number, lean: number) {
  return <g key={x}>
    <path d={`M${x} ${base}Q${x + lean * 0.4} ${r1((base + y) / 2)} ${x + lean} ${y}`} fill="none" stroke={pb.padDark} strokeWidth="2" strokeLinecap="round" />
    <g transform={`translate(${x + lean} ${y}) rotate(${lean * 0.8})`}>
      <path d="M0 0C-9 -3 -9 -16 0 -27C9 -16 9 -3 0 0Z" fill={pb.petalMid} />
      <path d="M0 0C-4.5 -5 -4.2 -15 0 -23C4.2 -15 4.5 -5 0 0Z" fill={pb.petalFront} />
      <path d="M-4 -19C-2 -23 2 -23 4 -19C2 -22 0 -26 0 -26Z" fill={pb.petalTip} opacity=".7" />
      <path d="M-6 -2C-9 -4 -10 -8 -9 -11M6 -2C9 -4 10 -8 9 -11" fill="none" stroke={pb.padDark} strokeWidth="1.2" strokeLinecap="round" />
    </g>
  </g>
}

/** A corner of lotus pond for the story photo (200 × 100): two pads, buds on tall stems and,
 *  in the 'flower' variant, an open lotus at the front. */
export function PhotoLotusPond({ className = '', variant = 'flower' }: ArtProps & { variant?: 'flower' | 'buds' }) {
  return <svg viewBox="0 0 200 100" className={`pb-art ${className}`} aria-hidden="true" focusable="false">
    <LotusPad cx={142} cy={86} rx={44} ry={8} />
    {variant === 'flower'
      ? budOnStem(150, 84, 44, 6)
      : <>{budOnStem(120, 88, 34, -8)}{budOnStem(150, 84, 50, 7)}</>}
    {/* A young leaf still rolled up, rising beside the buds. */}
    <path d="M178 86Q176 66 184 54C186 62 186 74 180 86Z" fill={pb.padLight} />
    <path d="M181 84Q180 70 184 58" fill="none" stroke={pb.padDark} strokeWidth=".8" opacity=".6" />
    <LotusPad cx={70} cy={88} rx={58} ry={10} />
    {variant === 'flower' && <g transform="translate(7.5 16.8) scale(1.25)"><LotusFlower /></g>}
  </svg>
}
