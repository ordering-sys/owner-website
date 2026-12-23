import type { ReactNode } from 'react'
import { chedi, jitter, palm, prang, r1, rect, tieredRoof } from '@/components/site/seasonal/khmer-shapes'

/*
 * Menu-banner backdrops: a hand-placed star field and, per festival, a low silhouette along the
 * bottom of the banner (pines and a chapel, the riverfront palace, Angkor at sunrise, the
 * pagoda grounds). Static SVG built once from a few combined paths; the silhouettes take their
 * colour from CSS (currentColor), so each banner tints them to sit back behind the title.
 * Nothing inside these SVGs animates; any twinkle is an opacity animation on the wrapper.
 * Decorative only: callers place them inside aria-hidden containers.
 */

type SceneProps = { className?: string }

const W = 1200
const H = 90

/* ── Stars ────────────────────────────────────────────────── */

/* Scattered with a golden-ratio walk plus jitter, so they never fall into a grid; a few are
   brighter four-point sparkles. Kept out of the bottom band where the silhouettes stand. */
const stars = Array.from({ length: 46 }, (_, i) => {
  const x = r1(((i * 0.618034) % 1) * W + (jitter(i + 7) - 0.5) * 40)
  const y = r1(8 + jitter(i + 31) * 120)
  return { x, y, r: r1(0.6 + jitter(i + 53) * 1.1), warm: jitter(i + 71) > 0.62 }
})
const sparkles = [[96, 46, 5], [318, 22, 4], [520, 64, 3.6], [742, 30, 4.4], [948, 58, 3.8], [1130, 26, 5]]
  .map(([x, y, s]) => `M${x} ${y - s}Q${x} ${y} ${x + s} ${y}Q${x} ${y} ${x} ${y + s}Q${x} ${y} ${x - s} ${y}Q${x} ${y} ${x} ${y - s}Z`).join('')
const coolStars = stars.filter(star => !star.warm).map(({ x, y, r }) => `M${r1(x - r)} ${y}a${r} ${r} 0 1 0 ${r1(r * 2)} 0a${r} ${r} 0 1 0 ${r1(-r * 2)} 0`).join('')
const warmStars = stars.filter(star => star.warm).map(({ x, y, r }) => `M${r1(x - r)} ${y}a${r} ${r} 0 1 0 ${r1(r * 2)} 0a${r} ${r} 0 1 0 ${r1(-r * 2)} 0`).join('')

/** A night sky of uneven stars and a few sparkles. warm: the gold used for the warmer stars. */
export function BannerStars({ className = '', warm = '#f2c97a' }: SceneProps & { warm?: string }) {
  return <svg viewBox={`0 0 ${W} 150`} preserveAspectRatio="xMidYMin slice" className={className} aria-hidden="true" focusable="false">
    <path d={coolStars} fill="#ffffff" opacity=".75" />
    <path d={warmStars} fill={warm} opacity=".8" />
    <path d={sparkles} fill="#fff6dc" opacity=".85" />
  </svg>
}

/* Sugar palms: palm() draws small trees, so a row is built at 1/PALM_SCALE and drawn scaled up
   (a crown big enough to read at banner size). [x, height, lean] in banner units. */
const PALM_SCALE = 1.8
function palmRow(list: readonly (readonly [number, number, number])[], base: number) {
  let leaves = ''
  let trunks = ''
  for (const [x, h, lean] of list) {
    const p = palm(x / PALM_SCALE, base / PALM_SCALE, h / PALM_SCALE, lean / PALM_SCALE)
    leaves += p.leaves
    trunks += p.trunk
  }
  return { leaves, trunks }
}

function Palms({ row, opacity }: { row: { leaves: string; trunks: string }; opacity: number }) {
  return <g transform={`scale(${PALM_SCALE})`} opacity={opacity}>
    <path d={row.trunks} fill="none" stroke="currentColor" strokeWidth="1.3" strokeLinecap="round" />
    <path d={row.leaves} fill="currentColor" />
  </g>
}

/** The shared frame for a bottom silhouette: full width, anchored to the bottom, cropped at the sides. */
function Silhouette({ className = '', children }: SceneProps & { children: ReactNode }) {
  return <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className={`season-banner-scene ${className}`} aria-hidden="true" focusable="false">{children}</svg>
}

/* ── Christmas: pine woods, a cottage and a little chapel with lit windows ── */

function pineShape(x: number, base: number, h: number) {
  let d = ''
  for (const [width, top, bottom] of [[0.42, 0.45, 1], [0.32, 0.22, 0.7], [0.22, 0, 0.42]]) {
    const yTop = r1(base - h * (1 - top))
    const yBottom = r1(base - h * (1 - bottom) - h * 0.08)
    d += `M${x} ${yTop}L${r1(x + h * width)} ${yBottom}H${r1(x - h * width)}Z`
  }
  return d + rect(x - h * 0.04, base - h * 0.1, h * 0.08, h * 0.1)
}

const woods = (() => {
  const hills = `M0 62C160 44 300 58 460 48S760 40 900 54S1100 44 ${W} 56V${H}H0Z`
  let back = ''
  let front = ''
  for (let x = 6, i = 0; x < W; i++) {
    const h = 34 + jitter(i + 3) * 26
    // Leave clearings for the cottage (310) and the chapel (890); odd trees stand further back.
    const inClearing = (x > 270 && x < 350) || (x > 850 && x < 930)
    if (!inClearing && i % 2) back += pineShape(r1(x), 66, r1(h * 0.8))
    else if (!inClearing) front += pineShape(r1(x), H, r1(h))
    x += 18 + jitter(i + 11) * 22
  }
  // Cottage at 310 and chapel at 890, both with warm windows.
  const buildings = rect(292, 66, 38, 24) + `M286 67L311 50L336 67Z` + rect(322, 52, 5, 10)
    + rect(870, 58, 40, 32) + `M864 59L890 40L916 59Z` + rect(884, 24, 12, 20) + `M882 25L890 12L898 25Z`
  const windows = rect(298, 72, 7, 7) + rect(316, 72, 7, 7) + `M885 90V76A5 5 0 0 1 895 76V90Z` + rect(887, 30, 6, 8)
  const snow = `M286 67L311 50L336 67L332 67L311 53.5L290 67ZM864 59L890 40L916 59L912 59L890 43.6L868 59Z`
  return { hills, back, front, buildings, windows, snow }
})()

export function ChristmasBannerScene({ className = '' }: SceneProps) {
  return <Silhouette className={className}>
    <path d={woods.hills} fill="currentColor" opacity=".55" />
    <path d={woods.back} fill="currentColor" opacity=".75" />
    <path d={woods.buildings} fill="currentColor" />
    <path d={woods.snow} fill="#eef6f2" opacity=".75" />
    <path d={woods.windows} fill="#ffd58a" />
    <path d={woods.front} fill="currentColor" />
  </Silhouette>
}

/* ── Water Festival: the riverfront palace, palms and lit promenade ── */

const riverfront = (() => {
  const bank = 70
  const promenade = rect(0, bank - 4, W, 4)
  // A palace hall on the right, a chedi and a pavilion on the left.
  const hallRoof = tieredRoof(885, bank - 22, 96, 3, 20)
  const hall = rect(810, bank - 22, 150, 22) + hallRoof.body + prang(885, hallRoof.top + 2, 7, 30)
  const pavilion = rect(206, bank - 14, 56, 14) + tieredRoof(234, bank - 14, 40, 2, 14).body
  const stupa = chedi(380, bank - 4, 0.75)
  const palms = palmRow([[60, 26, 2], [128, 32, -3], [310, 28, 3], [440, 24, -2], [800, 30, 2], [1040, 30, -3], [1120, 24, 2]], bank - 4)
  let lights = ''
  for (let x = 14; x < W; x += 34) lights += `M${x} ${bank - 6}a1.6 1.6 0 1 0 3.2 0a1.6 1.6 0 1 0 -3.2 0`
  // Lit windows of the hall and their long reflections in the river.
  const windows = [826, 846, 866, 904, 924, 944].map(x => rect(x, bank - 17, 6, 9)).join('')
  const streaks = [829, 849, 869, 907, 927, 947, 234].map((x, i) => `M${x} ${bank + 4}V${bank + 10 + (i % 3) * 4}`).join('')
  return { bank, promenade, hall, pavilion, stupa, palms, lights, windows, streaks }
})()

export function WaterBannerScene({ className = '' }: SceneProps) {
  return <Silhouette className={className}>
    <Palms row={riverfront.palms} opacity={0.85} />
    <path d={riverfront.hall + riverfront.pavilion + riverfront.stupa + riverfront.promenade} fill="currentColor" />
    <path d={riverfront.windows} fill="#ffcf72" />
    <path d={riverfront.lights} fill="#f7dc93" />
    <path d={riverfront.streaks} stroke="#f7dc93" strokeWidth="2.4" strokeLinecap="round" opacity=".35" />
  </Silhouette>
}

/* ── Khmer New Year: Angkor's five towers against the sunrise, palms either side ── */

const angkorLine = (() => {
  const base = H
  const cx = 600
  const terraces = rect(cx - 170, base - 12, 340, 12) + rect(cx - 140, base - 22, 280, 10) + rect(cx - 110, base - 30, 220, 8)
  const towers = prang(cx, base - 30, 15, 52) + prang(cx - 62, base - 22, 11, 44) + prang(cx + 62, base - 22, 11, 44)
    + prang(cx - 128, base - 12, 9, 34) + prang(cx + 128, base - 12, 9, 34)
  const palms = palmRow([[60, 42, 3], [130, 50, -2], [230, 36, 2], [370, 46, -3], [830, 44, 3], [960, 50, -2], [1060, 38, 2], [1150, 48, -3]], base)
  const fields = `M0 78C200 72 380 80 600 76S1000 72 ${W} 78V${H}H0Z`
  return { terraces, towers, palms, fields }
})()

export function SongkranBannerScene({ className = '' }: SceneProps) {
  return <Silhouette className={className}>
    <path d={angkorLine.fields} fill="currentColor" opacity=".7" />
    <Palms row={angkorLine.palms} opacity={0.9} />
    <path d={angkorLine.terraces + angkorLine.towers} fill="currentColor" />
  </Silhouette>
}

/* ── Pchum Ben: the pagoda grounds at dusk, tree line, palms and chedis ── */

const grounds = (() => {
  const trees = `M0 64C70 52 130 60 200 50S330 58 400 52S520 62 600 56S740 48 820 56S960 50 1040 58S1150 52 ${W} 60V${H}H0Z`
  const chedis = chedi(470, H, 0.8) + chedi(600, H, 1.05) + chedi(730, H, 0.8) + chedi(250, H, 0.6) + chedi(950, H, 0.6)
  const palms = palmRow([[80, 46, 3], [160, 38, -2], [340, 50, 2], [860, 48, -3], [1050, 42, 2], [1140, 50, -2]], H)
  return { trees, chedis, palms }
})()

export function PchumBannerScene({ className = '' }: SceneProps) {
  return <Silhouette className={className}>
    <path d={grounds.trees} fill="currentColor" opacity=".6" />
    <Palms row={grounds.palms} opacity={0.9} />
    <path d={grounds.chedis} fill="currentColor" />
  </Silhouette>
}

/* ── Angkor Wat: a bas-relief frieze of war boats, carved into the stone ── */

/** One carved boat: a long hull rising into a naga prow, rowers in a row, oars dipping below. */
function reliefBoat(x0: number, length: number, dir: 1 | -1) {
  const base = 70
  const x1 = x0 + length * dir
  const hull = `M${x0} ${base - 14}Q${r1(x0 + length * 0.5 * dir)} ${base + 4} ${r1(x1 - 20 * dir)} ${base - 12}Q${r1(x1)} ${base - 18} ${r1(x1 + 6 * dir)} ${base - 34}Q${r1(x1 + 12 * dir)} ${base - 40} ${r1(x1 + 4 * dir)} ${base - 42}Q${r1(x1 + 2 * dir)} ${base - 30} ${r1(x1 - 6 * dir)} ${base - 22}Q${r1(x0 + length * 0.5 * dir)} ${base - 8} ${x0} ${base - 20}Z`
  let rowers = ''
  let oars = ''
  for (let k = 1; k < length / 14 - 1; k++) {
    const x = x0 + k * 14 * dir
    rowers += `M${r1(x - 3.4)} ${base - 26}a3.4 3.4 0 1 0 6.8 0a3.4 3.4 0 1 0 -6.8 0` + rect(x - 3, base - 23, 6, 7)
    oars += `M${r1(x + 2 * dir)} ${base - 16}L${r1(x - 6 * dir)} ${base + 4}`
  }
  return { hull, rowers, oars }
}

const frieze = (() => {
  const boats = [reliefBoat(40, 360, 1), reliefBoat(1160, 360, -1)]
  let fish = ''
  for (const [x, y, dir] of [[120, 82, 1], [300, 86, -1], [900, 84, 1], [1060, 82, -1]] as const) fish += `M${x} ${y}q${8 * dir} -5 ${16 * dir} 0q${-8 * dir} 5 ${-16 * dir} 0Zm${16 * dir} 0l${5 * dir} -3v6Z`
  const blocks = [200, 400, 800, 1000].map(x => `M${x} 0V${H}`).join('') + `M0 30H${W}M0 60H${W}`
  return { boats, fish, blocks }
})()

/** The frieze, drawn twice: a dark offset for the carved edge, then the lit relief on top. */
export function AngkorBannerFrieze({ className = '' }: SceneProps) {
  const relief = (offset: number, colour: string, opacity: number) => <g transform={`translate(${offset} ${offset})`} fill={colour} opacity={opacity}>
    {frieze.boats.map(({ hull, rowers }) => <g key={hull.slice(0, 10)}><path d={hull} /><path d={rowers} /></g>)}
    <path d={frieze.boats.map(b => b.oars).join('')} stroke={colour} strokeWidth="1.6" strokeLinecap="round" />
    <path d={frieze.fish} />
  </g>
  return <Silhouette className={className}>
    <path d={frieze.blocks} stroke="currentColor" strokeWidth=".8" opacity=".35" />
    {relief(1.4, '#1c120b', 0.55)}
    {relief(0, 'currentColor', 1)}
  </Silhouette>
}

/* ── Angkor Wat: a carved border of lotus petals and beads, like a lintel's edge ── */

const kbachBand = (() => {
  let petals = ''
  let beads = ''
  for (let x = 6; x < W; x += 14) {
    petals += `M${x} 14C${x - 4.4} 11 ${x - 4} 4 ${x} 1C${x + 4} 4 ${x + 4.4} 11 ${x} 14Z`
    beads += `M${x + 6} 16.6a1.4 1.4 0 1 0 2.8 0a1.4 1.4 0 1 0 -2.8 0`
  }
  return { petals, beads }
})()

/** A gold band of carved lotus petals over a line of beads (1200 × 20). */
export function KbachBand({ className = '' }: SceneProps) {
  return <svg viewBox={`0 0 ${W} 20`} preserveAspectRatio="xMidYMid slice" className={className} aria-hidden="true" focusable="false">
    <path d={`M0 15.2H${W}M0 19H${W}`} stroke="currentColor" strokeWidth=".8" opacity=".8" />
    <path d={kbachBand.petals} fill="currentColor" opacity=".85" />
    <path d={kbachBand.beads} fill="currentColor" />
  </svg>
}
