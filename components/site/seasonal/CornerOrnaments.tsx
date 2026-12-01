/*
 * Hand-drawn corner ornaments for the "how it works" step cards: three per festival, a different
 * one on each card, none shared between festivals. Each sits in
 * the card's lower-right corner (120 × 120 box, drawn from the corner outward) and replaces the
 * faded copy of the step icon the cards used to show. Lines and leaves use currentColor, so each
 * template tints them from its stylesheet; accents (berries, scale fills) read CSS variables
 * with fallbacks. No icon library, no animation, decorative only.
 */

type OrnamentProps = { className?: string }
const svgProps = { viewBox: '0 0 120 120', 'aria-hidden': true, focusable: 'false' } as const

/* Khmer kbach scroll: a curling stem with flame-shaped leaves (Khmer New Year). */
const kbachLeaves = [[34, 76, -28], [46, 94, -48], [66, 108, -70], [92, 115, -84], [52, 46, 20], [80, 34, 80]]

export function KbachCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className}>
    <path d="M118 118C78 117 46 100 34 72C26 52 34 32 52 27C67 23 80 33 80 46C80 57 71 64 62 61C54 58 53 49 59 45" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" />
    <path d="M118 118C108 98 106 78 112 58" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    {kbachLeaves.map(([x, y, angle]) => <path key={x} d={`M${x} ${y}c-4 -7 -4 -15 1 -22c3 7 4 14 -1 22Z`} fill="currentColor" transform={`rotate(${angle} ${x} ${y})`} />)}
    <circle cx="112" cy="54" r="3.4" fill="currentColor" />
  </svg>
}

/* Holly: three spiky leaves with a midrib, and a cluster of berries (Christmas). */
const hollyLeaf = 'M0 0L5 -3.5L8 -8.5L12 -4.5L17 -9.5L20 -4.5L26 -8.5L28 -3L36 0L28 3L26 8.5L20 4.5L17 9.5L12 4.5L8 8.5L5 3.5Z'

export function HollyCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className}>
    {/* Three leaves fanning up and left from the berries, each with a clear spiky outline and midrib. */}
    {[-178, -135, -92].map(angle => <g key={angle} transform={`translate(104 104) rotate(${angle}) scale(1.75)`}>
      <path d={hollyLeaf} fill="currentColor" fillOpacity=".5" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M3 0H32" stroke="currentColor" strokeWidth="1.1" />
    </g>)}
    {[[100, 100, 6.5], [111, 95, 5.5], [95, 111, 5.5]].map(([cx, cy, r]) => <g key={cx}>
      <circle cx={cx} cy={cy} r={r} fill="var(--orn-berry, #c8323c)" />
      <circle cx={cx - r * 0.35} cy={cy - r * 0.35} r={r * 0.28} fill="#fff" opacity=".7" />
    </g>)}
  </svg>
}

/* Art Deco sunburst fan opening from the corner (New Year). */
const fanRays = Array.from({ length: 9 }, (_, i) => {
  const a = Math.PI + (Math.PI / 2) * (i / 8)
  const round = (v: number) => Math.round(v * 10) / 10
  return `M${round(120 + Math.cos(a) * 34)} ${round(120 + Math.sin(a) * 34)}L${round(120 + Math.cos(a) * 108)} ${round(120 + Math.sin(a) * 108)}`
})

export function DecoFanCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className} fill="none" stroke="currentColor" strokeLinecap="round">
    {[34, 60, 86, 110].map(r => <path key={r} d={`M${120 - r} 120A${r} ${r} 0 0 1 120 ${120 - r}`} strokeWidth={r === 34 ? 2 : 1.4} />)}
    {fanRays.map((d, i) => <path key={d} d={d} strokeWidth={i % 2 ? 1 : 1.8} />)}
    <path d="M120 120H96A24 24 0 0 1 120 96Z" fill="currentColor" stroke="none" />
    {[[86, 34], [60, 60], [34, 86]].map(([x, y]) => <path key={x} d={`M${x} ${y - 4}L${x + 4} ${y}L${x} ${y + 4}L${x - 4} ${y}Z`} fill="currentColor" stroke="none" />)}
  </svg>
}

/* Overlapping wave scales stacked into the corner (Water Festival). Back rows first, each scale
   filled with the card colour so the rows overlap like the classic pattern. */
const waveScales = [[120, 72], [96, 72], [108, 84], [84, 84], [120, 96], [96, 96], [72, 96], [108, 108], [84, 108], [60, 108], [120, 120], [96, 120], [72, 120], [48, 120]]

export function WaveCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className}>
    {waveScales.map(([cx, cy]) => <g key={`${cx}-${cy}`}>
      <path d={`M${cx - 16} ${cy}A16 16 0 0 1 ${cx + 16} ${cy}Z`} fill="var(--orn-fill, #fbf7ef)" stroke="currentColor" strokeWidth="1.6" />
      <path d={`M${cx - 11} ${cy}A11 11 0 0 1 ${cx + 11} ${cy}M${cx - 6} ${cy}A6 6 0 0 1 ${cx + 6} ${cy}`} fill="none" stroke="currentColor" strokeWidth="1.2" />
    </g>)}
  </svg>
}

/* Auspicious cloud scrolls (xiangyun) drifting out of the corner (Chinese New Year). */
export function CloudScrollCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
    <path d="M120 116H64C50 116 44 104 51 95C58 86 72 90 71 100C70 106 62 106 61 101" />
    <path d="M78 116C70 108 74 98 84 98H120" />
    <path d="M120 84H90C80 84 76 75 81 69C86 63 96 66 95 73C94 77 89 78 88 74" />
    <path d="M120 54H106C99 54 96 48 100 43C104 39 110 41 109 46" />
    <path d="M58 118C40 118 30 108 32 98" strokeWidth="1.6" />
    <circle cx="40" cy="86" r="2.6" fill="currentColor" stroke="none" />
  </svg>
}

/* ── Second and third ornaments per festival ─────────────────
   Each card in a row gets a different ornament, and no two festivals share one. */

const round1 = (value: number) => Math.round(value * 10) / 10

/* Christmas: a pine sprig with two hanging cones. */
const pineNeedles = Array.from({ length: 11 }, (_, i) => {
  const t = i / 10
  const x = 118 - t * 66
  const y = 118 - t * 56 - Math.sin(t * Math.PI) * 10
  return `M${round1(x)} ${round1(y)}l-7 -9M${round1(x)} ${round1(y)}l-10 3`
}).join('')

export function PineSprigCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className} fill="none" stroke="currentColor" strokeLinecap="round">
    <g transform="translate(120 120) scale(1.1) translate(-120 -120)">
    <path d="M118 118Q86 104 52 62" strokeWidth="3" />
    <path d={pineNeedles} strokeWidth="2.2" />
    {[[94, 98], [78, 106]].map(([x, y]) => <g key={x}>
      <path d={`M${x} ${y - 14}V${y - 8}`} strokeWidth="1.2" />
      <ellipse cx={x} cy={y} rx="6" ry="9" fill="var(--orn-cone, #8a5a33)" stroke="none" />
      <path d={`M${x - 5} ${y - 4}L${x} ${y - 1}L${x + 5} ${y - 4}M${x - 5.5} ${y + 2}L${x} ${y + 5}L${x + 5.5} ${y + 2}`} stroke="#fff" strokeWidth="1" opacity=".55" />
    </g>)}
    </g>
  </svg>
}

/* Christmas: two bells tied with a ribbon bow. */
const bell = 'M-12 8C-12 -6 -8 -15 0 -15C8 -15 12 -6 12 8L15 12H-15Z'

export function BellsCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className}>
    {[[78, 92, -16], [100, 98, 14]].map(([x, y, angle]) => <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={bell} fill="currentColor" fillOpacity=".55" stroke="currentColor" strokeWidth="1.3" strokeLinejoin="round" />
      <path d="M-9 3H9" stroke="currentColor" strokeWidth="1.1" />
      <circle cy="15" r="3.4" fill="currentColor" />
    </g>)}
    <path d="M89 70C80 60 72 66 78 72C82 76 88 72 89 70C90 72 96 76 100 72C106 66 98 60 89 70Z" fill="var(--orn-berry, #c8323c)" />
    <path d="M89 70L82 84M89 70L96 84" stroke="var(--orn-berry, #c8323c)" strokeWidth="2.2" strokeLinecap="round" />
  </svg>
}

/* New Year: a stepped Art Deco frame of nested corners with diamonds and a small sunburst. */
export function DecoStepsCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className} fill="none" stroke="currentColor" strokeLinecap="square">
    {[28, 48, 68, 88, 108].map((r, i) => <path key={r} d={`M${120 - r} 120V${120 - r + 10}H${120 - r + 10}V${120 - r}H120`} strokeWidth={i % 2 ? 1.1 : 1.9} />)}
    {[38, 78].map(r => <path key={r} d={`M${120 - r} ${120 - r - 5}L${120 - r + 5} ${120 - r}L${120 - r} ${120 - r + 5}L${120 - r - 5} ${120 - r}Z`} fill="currentColor" stroke="none" />)}
    {Array.from({ length: 5 }, (_, i) => {
      const a = Math.PI + (Math.PI / 2) * (i / 4)
      return <path key={i} d={`M120 120L${round1(120 + Math.cos(a) * 18)} ${round1(120 + Math.sin(a) * 18)}`} strokeWidth="1.4" />
    })}
  </svg>
}

/* New Year: two firework bursts, rays ending in dots. */
function burst(cx: number, cy: number, r: number, rays: number) {
  return Array.from({ length: rays }, (_, i) => {
    const a = (i / rays) * Math.PI * 2
    return { line: `M${round1(cx + Math.cos(a) * r * 0.3)} ${round1(cy + Math.sin(a) * r * 0.3)}L${round1(cx + Math.cos(a) * r)} ${round1(cy + Math.sin(a) * r)}`, x: round1(cx + Math.cos(a) * r * 1.14), y: round1(cy + Math.sin(a) * r * 1.14) }
  })
}
const bursts = [...burst(86, 86, 26, 14), ...burst(108, 46, 12, 10)]

export function FireworksCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className} stroke="currentColor" strokeLinecap="round">
    {bursts.map(({ line, x, y }) => <g key={line}><path d={line} strokeWidth="1.5" /><circle cx={x} cy={y} r="1.6" fill="currentColor" stroke="none" /></g>)}
    <path d="M86 118V112M108 118V66" strokeWidth="1" strokeDasharray="2 4" />
  </svg>
}

/* Water Festival: lotus pads floating, a lotus flower and a bud. */
export function LotusPadsCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className} stroke="currentColor" strokeWidth="2" strokeLinejoin="round">
    <g transform="translate(120 120) scale(1.3) translate(-120 -120)">
    <path d="M100 112L86 104C78 112 86 122 100 122C116 122 122 112 116 104Z" fill="currentColor" fillOpacity=".55" />
    <path d="M62 116L54 110C48 116 52 122 62 122C72 122 76 116 72 110Z" fill="currentColor" fillOpacity=".55" />
    <path d="M96 88C90 80 92 70 96 64C100 70 102 80 96 88ZM96 88C88 86 84 80 84 74C90 76 94 80 96 88ZM96 88C104 86 108 80 108 74C102 76 98 80 96 88Z" fill="currentColor" fillOpacity=".8" />
    <path d="M96 88V102M66 92V110" fill="none" />
    <path d="M66 92C62 86 62 80 66 76C70 80 70 86 66 92Z" fill="currentColor" fillOpacity=".8" />
    </g>
  </svg>
}

/* Water Festival: two curling waves breaking towards the corner, with foam. */
export function CurlingWavesCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
    <path d="M24 120C38 100 64 88 86 94C102 98 108 112 98 116C90 119 84 110 92 106" />
    <path d="M44 120C56 108 72 104 84 108" strokeWidth="1.4" />
    <path d="M70 76C78 62 96 56 110 62C120 66 120 78 112 80C106 81 104 74 109 72" />
    <path d="M86 78C92 72 100 70 106 72" strokeWidth="1.4" />
    {[[30, 112], [62, 98], [100, 58]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2" fill="currentColor" stroke="none" />)}
  </svg>
}

/* Chinese New Year: a plum twig with five-petal blossoms. */
const plumBlossoms = [[70, 74, 7], [92, 92, 8], [104, 64, 6], [58, 100, 5.5]]

export function PlumTwigCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className}>
    <g transform="translate(120 120) scale(1.2) translate(-120 -120)">
    <path d="M118 118Q92 96 72 76Q62 64 50 60M92 92Q100 78 104 64M84 100Q70 100 58 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
    {plumBlossoms.map(([x, y, r]) => <g key={x}>
      {[0, 72, 144, 216, 288].map(angle => {
        const a = ((angle - 90) * Math.PI) / 180
        return <circle key={angle} cx={round1(x + Math.cos(a) * r * 0.85)} cy={round1(y + Math.sin(a) * r * 0.85)} r={round1(r * 0.6)} fill="currentColor" fillOpacity=".75" />
      })}
      <circle cx={x} cy={y} r={round1(r * 0.32)} fill="currentColor" />
    </g>)}
    </g>
  </svg>
}

/* Chinese New Year: a key-fret border running along the card's bottom and right edges. */
function fret(x: number, y: number) {
  return `M${x} ${y}V${y - 14}H${x + 14}V${y - 4}H${x + 5}V${y - 9}H${x + 9}`
}
const frets = [...[38, 58, 78, 98].map(x => fret(x, 116)), ...[96, 76, 56, 36].map(y => fret(100, y))].join('')

export function KeyFretCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="miter">
    <path d={frets} />
    <path d="M30 120H120V30" strokeWidth="1.2" />
  </svg>
}

/* Khmer New Year: a branch of rumduol flowers (three thick petals) with leaves. */
export function RumduolBranchCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className}>
    <g transform="translate(120 120) scale(1.2) translate(-120 -120)">
    <path d="M118 118Q94 100 80 82Q70 70 56 64M90 94Q100 84 104 70" fill="none" stroke="currentColor" strokeWidth="2.8" strokeLinecap="round" />
    {[[70, 92, 30], [100, 104, -20], [64, 74, -50]].map(([x, y, a]) => <path key={x} d={`M${x} ${y}c-12 -2 -18 -10 -16 -16c10 0 16 8 16 16Z`} fill="currentColor" fillOpacity=".65" transform={`rotate(${a} ${x} ${y})`} />)}
    {[[56, 62, 9], [104, 68, 8], [82, 82, 7]].map(([x, y, r]) => <g key={x} transform={`translate(${x} ${y})`}>
      {[0, 120, 240].map(angle => <path key={angle} d={`M0 ${round1(-r * 0.15)}C${round1(-r * 0.4)} ${round1(-r * 0.35)} ${round1(-r * 0.45)} ${round1(-r * 0.9)} 0 ${-r}C${round1(r * 0.45)} ${round1(-r * 0.9)} ${round1(r * 0.4)} ${round1(-r * 0.35)} 0 ${round1(-r * 0.15)}Z`} fill="currentColor" fillOpacity=".95" transform={`rotate(${angle})`} />)}
      <circle r={round1(r * 0.35)} fill="currentColor" />
    </g>)}
    </g>
  </svg>
}

/* Khmer New Year: a corner of krama, the checked scarf, with its fringe along the edge. */
const kramaCells = (() => {
  const cells: { x: number; y: number; dark: boolean }[] = []
  for (let gx = 0; gx < 8; gx++) for (let gy = 0; gy < 8; gy++) {
    const x = 120 - (gx + 1) * 10
    const y = 120 - (gy + 1) * 10
    if (Math.hypot(120 - (x + 5), 120 - (y + 5)) > 74) continue
    cells.push({ x, y, dark: gx % 2 === 0 || gy % 2 === 0 })
  }
  return cells
})()
const kramaFringe = Array.from({ length: 11 }, (_, i) => {
  const a = Math.PI + (Math.PI / 2) * ((i + 0.5) / 11)
  return `M${round1(120 + Math.cos(a) * 78)} ${round1(120 + Math.sin(a) * 78)}L${round1(120 + Math.cos(a) * 90)} ${round1(120 + Math.sin(a) * 90)}`
}).join('')

export function KramaCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className}>
    {kramaCells.map(({ x, y, dark }) => <rect key={`${x}-${y}`} x={x} y={y} width="10" height="10" fill="currentColor" fillOpacity={dark ? 0.45 : 0.15} />)}
    <path d={kramaFringe} stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
}

/* Pchum Ben: a lotus stalk rising from the corner, a closed bud and a broad leaf. */
export function LotusStalkCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className} stroke="currentColor" strokeLinecap="round">
    <g transform="translate(120 120) scale(1.1) translate(-120 -120)">
    <path d="M110 120Q104 84 84 50M118 120Q114 104 100 96" fill="none" strokeWidth="2.8" />
    <path d="M84 50C74 42 74 26 82 16C92 24 94 40 84 50Z" fill="currentColor" fillOpacity=".8" strokeWidth="1.2" />
    <path d="M84 50C80 40 80 30 82 22" fill="none" strokeWidth="1" />
    <path d="M100 96C84 92 64 96 56 106C70 112 90 108 100 96Z" fill="currentColor" fillOpacity=".6" strokeWidth="1.2" />
    <path d="M100 96L64 104M86 98L78 92M80 100L74 108" fill="none" strokeWidth="1" />
    </g>
  </svg>
}

/* Pchum Ben: three incense sticks in a small holder, smoke curling upward. */
export function IncenseCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className} fill="none" stroke="currentColor" strokeLinecap="round">
    <g transform="translate(120 120) scale(1.15) translate(-120 -120)">
    <path d="M78 120V112C78 106 82 104 90 104H102C110 104 114 106 114 112V120Z" fill="currentColor" fillOpacity=".65" strokeWidth="1.4" />
    {[[88, 58], [96, 52], [104, 60]].map(([x, top]) => <g key={x}>
      <path d={`M${x} 104L${x + (x - 96) * 0.2} ${top}`} strokeWidth="2.2" />
      <circle cx={x + (x - 96) * 0.2} cy={top} r="1.8" fill="currentColor" stroke="none" />
      <path d={`M${x + (x - 96) * 0.2} ${top - 4}C${x - 6} ${top - 14} ${x + 6} ${top - 22} ${x} ${top - 32}C${x - 5} ${top - 40} ${x + 3} ${top - 46} ${x - 2} ${top - 52}`} strokeWidth="1.6" opacity=".9" />
    </g>)}
    </g>
  </svg>
}

/* Pchum Ben: a bodhi leaf, heart-shaped with a long drip tip and fine veins. */
export function BodhiLeafCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className} stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
    <g transform="translate(84 84) rotate(-40)">
      {/* Heart-shaped blade, the drip tip pointing up and away from the stem. */}
      <path d="M0 30C-20 20 -28 2 -24 -10C-20 -22 -8 -22 0 -12C8 -22 20 -22 24 -10C28 2 20 20 0 30Z" transform="rotate(180)" fill="currentColor" fillOpacity=".35" strokeWidth="1.4" />
      <path d="M0 -30L0 -46" strokeWidth="1.6" />
      <path d="M0 12V-28M0 2L-14 -6M0 2L14 -6M0 -10L-12 -18M0 -10L12 -18M0 -20L-7 -25M0 -20L7 -25" fill="none" strokeWidth="1" />
      <path d="M0 12V30" strokeWidth="2" />
    </g>
  </svg>
}

/* One ornament per card, different on each card and for each festival. */
export const christmasCorners = [HollyCorner, PineSprigCorner, BellsCorner]
export const newYearCorners = [DecoFanCorner, DecoStepsCorner, FireworksCorner]
export const waterFestivalCorners = [WaveCorner, LotusPadsCorner, CurlingWavesCorner]
export const chineseNewYearCorners = [CloudScrollCorner, PlumTwigCorner, KeyFretCorner]
export const khmerNewYearCorners = [KbachCorner, RumduolBranchCorner, KramaCorner]
export const pchumBenCorners = [LotusStalkCorner, IncenseCorner, BodhiLeafCorner]

/* Angkor Wat: a lotus-bud tower outline rising from the corner, with its tier lines. */
export function TowerOutlineCorner({ className = '' }: OrnamentProps) {
  const tiers = [[100, 16], [88, 14], [77, 12], [67, 10], [58, 8], [50, 6]]
  return <svg {...svgProps} className={className} fill="none" stroke="currentColor" strokeLinejoin="round">
    <path d="M70 120V100H112V120" strokeWidth="2.2" />
    {tiers.map(([y, half]) => <path key={y} d={`M${91 - half - 2} ${y}H${91 + half + 2}`} strokeWidth="1.8" />)}
    <path d="M73 100Q70 70 91 28Q112 70 109 100" strokeWidth="2.2" />
    <path d="M91 28V16" strokeWidth="2" strokeLinecap="round" />
    <path d="M86 120V110Q91 104 96 110V120" fill="currentColor" fillOpacity=".4" strokeWidth="1.4" />
  </svg>
}

/* Angkor Wat: the fanned hood of a seven-headed naga in the corner. */
export function NagaHoodCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className} stroke="currentColor" strokeLinejoin="round">
    {[-60, -40, -20, 0, 20, 40, 60].map(angle => <g key={angle} transform={`translate(96 104) rotate(${angle - 45})`}>
      <path d="M0 -40C8 -36 8 -22 0 -18C-8 -22 -8 -36 0 -40Z" fill="currentColor" fillOpacity=".45" strokeWidth="1.4" />
      <path d="M0 -18V0" strokeWidth="1.2" fill="none" />
    </g>)}
    <path d="M60 120C76 112 90 110 96 104" fill="none" strokeWidth="3" strokeLinecap="round" />
  </svg>
}

/* Angkor Wat: a corner of carved frame, a double border with a kbach curl and a lotus bud. */
export function CarvedFrameCorner({ className = '' }: OrnamentProps) {
  return <svg {...svgProps} className={className} fill="none" stroke="currentColor" strokeLinecap="round">
    <path d="M20 112H112V20M32 104H104V32" strokeWidth="2" />
    <path d="M104 104C84 100 72 88 70 72C68 60 76 52 86 54C94 56 94 66 88 68" strokeWidth="2" />
    <path d="M104 104C100 86 102 72 110 62" strokeWidth="1.6" />
    {[[60, 100, -60], [76, 84, -40], [96, 68, -15]].map(([x, y, a]) => <path key={x} d={`M${x} ${y}c-4 -6 -4 -13 1 -19c3 6 4 13 -1 19Z`} fill="currentColor" fillOpacity=".55" transform={`rotate(${a} ${x} ${y})`} strokeWidth="1" />)}
    <circle cx="110" cy="58" r="3.4" fill="currentColor" stroke="none" />
  </svg>
}

export const angkorWatCorners = [TowerOutlineCorner, NagaHoodCorner, CarvedFrameCorner]
