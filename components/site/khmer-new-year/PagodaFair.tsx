import type { CSSProperties } from 'react'
import { ChhoungBall, flagColours, kn } from '@/components/site/khmer-new-year/SongkranArt'
import { chedi, dot, jitter, palm, prang, r1, rect, tieredRoof } from '@/components/site/seasonal/khmer-shapes'

/*
 * Footer scene: the pagoda fair on New Year's evening. A static SVG: the vihear with its tiered
 * roof and spire, two chedis, sand stupas (ភ្នំខ្សាច់) dressed with flags in the courtyard,
 * sugar palms, and strings of Buddhist-flag bunting overhead.
 * HTML layers on top for what moves: chhoung balls tossed across the courtyard and bursts of
 * blessing water. SeasonalScrollEffects marks the scene [data-lit] while it is on screen and
 * sets --p for gentle parallax. A handful of combined paths, so it stays light on phones.
 * Deterministic markup; decorative only.
 */

const W = 1800
const H = 240
const GROUND = 198

const fair = (() => {
  let temple = ''
  let edges = ''
  let windows = ''
  let stupas = ''
  let stupaLines = ''
  const flags = ['', '', '', '', '']
  let trunks = ''
  let leaves = ''

  // The vihear: stepped platform, walls with arched windows, three-tier roof and a spire.
  const cx = 900
  temple += rect(cx - 170, GROUND - 12, 340, 12) + rect(cx - 150, GROUND - 20, 300, 8) + rect(cx - 130, GROUND - 52, 260, 32)
  const roof = tieredRoof(cx, GROUND - 52, 160, 3, 24)
  temple += roof.body + prang(cx, roof.top + 4, 14, 60)
  edges += roof.edge
  for (let i = -5; i <= 5; i++) windows += `M${cx + i * 22 - 4} ${GROUND - 26}v-16a4 4 0 0 1 8 0v16Z`

  // Two chedis flanking it.
  temple += chedi(cx - 250, GROUND, 1.25) + chedi(cx + 250, GROUND, 1.25)

  // Sand stupas in the courtyard, each with flags on sticks.
  for (const [x, s] of [[520, 1], [640, 0.8], [1160, 0.8], [1280, 1], [360, 0.75], [1440, 0.75]] as const) {
    const tiers = [[34, 0, 12], [26, 12, 10], [18, 22, 10], [10, 32, 16]]
    for (const [half, lift, height] of tiers) {
      const bottom = GROUND - lift * s
      stupas += `M${r1(x - half * s)} ${r1(bottom)}C${r1(x - half * s * 0.8)} ${r1(bottom - height * s)} ${r1(x + half * s * 0.8)} ${r1(bottom - height * s)} ${r1(x + half * s)} ${r1(bottom)}Z`
    }
    stupaLines += `M${r1(x - 30 * s)} ${r1(GROUND - 5 * s)}H${r1(x + 30 * s)}M${r1(x - 22 * s)} ${r1(GROUND - 16 * s)}H${r1(x + 22 * s)}`
    for (const [dx, top, colour] of [[0, 62, 0], [-16, 40, 2], [16, 40, 4]] as const) {
      const fx = x + dx * s
      const fy = GROUND - top * s
      stupaLines += `M${r1(fx)} ${r1(fy + 16 * s)}V${r1(fy)}`
      flags[colour] += `M${r1(fx)} ${r1(fy)}l${r1(12 * s)} ${r1(3.5 * s)}l${r1(-12 * s)} ${r1(3.5 * s)}Z`
    }
  }

  // Sugar palms around the grounds.
  for (const [x, h, lean] of [[110, 92, 4], [150, 74, -3], [260, 100, 3], [1560, 96, -3], [1610, 78, 4], [1720, 90, -2], [1780, 70, 3], [40, 70, -2]] as const) {
    const tree = palm(x, GROUND, h, lean)
    trunks += tree.trunk
    leaves += tree.leaves
  }

  // Bunting strings: triangles in the five flag colours along catenaries.
  let strings = ''
  let n = 0
  for (const [y0, sag] of [[26, 30], [58, 22]] as const) {
    for (let x = -100; x < W; x += 300) {
      strings += `M${x} ${y0}Q${x + 150} ${y0 + sag * 2} ${x + 300} ${y0}`
      for (let k = 12; k < 300; k += 24) {
        const t = k / 300
        const y = y0 + sag * 4 * t * (1 - t)
        flags[n % 5] += `M${r1(x + k - 7)} ${r1(y)}L${r1(x + k + 7)} ${r1(y)}L${r1(x + k)} ${r1(y + 12)}Z`
        n++
      }
    }
  }
  return { temple, edges, windows, stupas, stupaLines, flags, strings, trunks, leaves }
})()

const splashes = [
  { left: 30, top: 30, delay: 0 },
  { left: 68, top: 24, delay: 1.9 },
  { left: 48, top: 18, delay: 3.4 },
]
const drops = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2
  return { x: r1(Math.cos(a) * 15), y: r1(Math.sin(a) * 15), rot: r1((a * 180) / Math.PI + 90) }
})

export function PagodaFair({ className = '' }: { className?: string }) {
  return <div className={`kny-fair ${className}`} data-scroll-scene="" aria-hidden="true">
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="kny-fair-art" focusable="false">
      <g className="kny-fair-back">
        <path d={fair.trunks} fill="none" stroke="var(--kny-silhouette)" strokeWidth="2.6" strokeLinecap="round" />
        <path d={fair.leaves} fill="var(--kny-silhouette)" />
        <path d={fair.temple} fill="var(--kny-temple)" />
        <path d={fair.windows} fill={kn.goldLight} opacity=".75" />
        <path d={fair.edges} fill="none" stroke={kn.gold} strokeWidth="1.4" />
      </g>
      <path d={fair.strings} fill="none" stroke="var(--kny-edge)" strokeWidth="1" opacity=".6" />
      {fair.flags.map((d, i) => <path key={i} d={d} fill={flagColours[i]} stroke={i === 3 ? '#d8cfc0' : 'none'} strokeWidth=".6" />)}
      {/* The sandy courtyard and the sand stupas on it. */}
      <rect x="0" y={GROUND} width={W} height={H - GROUND} fill="var(--kny-ground)" />
      <path d={fair.stupas} fill={kn.sand} stroke={kn.sandDeep} strokeWidth="1" />
      <path d={fair.stupaLines} fill="none" stroke={kn.stone} strokeWidth="1" opacity=".7" />
      <path d={Array.from({ length: 36 }, (_, i) => dot(25 + i * 50 + jitter(i) * 20, GROUND + 14 + (i % 3) * 8, 1.4)).join('')} fill={kn.sandDeep} opacity=".6" />
    </svg>
    <div className="kny-fair-layer">
      <span className="kny-splashes">
        {splashes.map(({ left, top, delay }) => <span key={left} className="kny-splash" style={{ left: `${left}%`, top: `${top}%`, '--delay': `${delay}s` } as CSSProperties}>
          <svg viewBox="-24 -24 48 48" focusable="false">
            {drops.map(({ x, y, rot }, i) => <path key={i} d="M0 -3.4C-2 0 -2 2.4 0 2.4C2 2.4 2 0 0 -3.4Z" fill={i % 3 ? kn.water : '#dff3fb'} transform={`translate(${x} ${y}) rotate(${rot})`} />)}
          </svg>
        </span>)}
      </span>
      <span className="kny-fair-toss is-a"><span className="kny-arc"><span className="kny-spin"><ChhoungBall className="size-full" /></span></span></span>
      <span className="kny-fair-toss is-b"><span className="kny-arc"><span className="kny-spin"><ChhoungBall className="size-full" /></span></span></span>
    </div>
  </div>
}
