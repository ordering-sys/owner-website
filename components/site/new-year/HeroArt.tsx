import { useId, type CSSProperties } from 'react'
import { ny } from '@/components/site/new-year/NewYearArt'

/*
 * Large pieces for the New Year hero: a gold tinsel garland for the top-right corner,
 * a champagne tower, and a small plane towing the year across the sky.
 *
 * The garland follows the same backbone curve (and 220×150 viewBox) as the Christmas
 * bough, so ornaments placed by percentage hang from points on it. Geometry is computed
 * once at module load with no randomness, so server and client markup match. Moving
 * parts carry classes animated in app/new-year.css and never a transform attribute.
 */

type Point = [number, number]
type Segment = [Point, Point, Point, Point]

const segments: Segment[] = [
  [[220, 6], [182, 10], [142, 25], [98, 33]],
  [[98, 33], [76, 37], [58, 38], [40, 36]],
]
const backbone = 'M220 6C182 10 142 25 98 33C76 37 58 38 40 36'

const r1 = (value: number) => Math.round(value * 10) / 10

function bezier([p0, p1, p2, p3]: Segment, t: number) {
  const u = 1 - t
  const point = [0, 1].map(i => u * u * u * p0[i] + 3 * u * u * t * p1[i] + 3 * u * t * t * p2[i] + t * t * t * p3[i]) as Point
  const tangent = [0, 1].map(i => 3 * u * u * (p1[i] - p0[i]) + 6 * u * t * (p2[i] - p1[i]) + 3 * t * t * (p3[i] - p2[i]))
  return { point, angle: Math.atan2(tangent[1], tangent[0]) }
}

function along(progress: number) {
  const p = Math.min(Math.max(progress, 0), 1)
  return p < 0.72 ? bezier(segments[0], p / 0.72) : bezier(segments[1], (p - 0.72) / 0.28)
}

/** Tinsel fringe: short strands fanning out all round the backbone, thinning towards the tip. */
const fringe = (() => {
  let gold = ''
  let light = ''
  for (let i = 0; i <= 170; i++) {
    const progress = i / 170
    const { point: [x, y], angle } = along(progress)
    const spread = (i % 6) * 60 + (i % 2) * 25
    const a = angle + (spread * Math.PI) / 180
    const length = (11 - progress * 5) * (0.7 + ((i * 37) % 10) / 22)
    const d = `M${r1(x)} ${r1(y)}L${r1(x + Math.cos(a) * length)} ${r1(y + Math.sin(a) * length)}`
    if (i % 3 === 0) light += d
    else gold += d
  }
  return { gold, light }
})()

/** Sparkle points on the tinsel; they twinkle in turn. */
const glints = Array.from({ length: 14 }, (_, i) => {
  const { point: [x, y] } = along(i / 13)
  return { x: r1(x + ((i * 13) % 7) - 3), y: r1(y + ((i * 7) % 7) - 3) }
})

/** Gold tinsel garland with a violet foil swag and a rosette at the corner. */
export function TinselGarland({ className = '' }: { className?: string }) {
  return <svg viewBox="0 0 220 150" className={`ny-garland ${className}`} aria-hidden="true" focusable="false" overflow="visible">
    {/* Foil streamer swag behind the tinsel. */}
    <path className="ny-garland-swag" d="M220 18C190 46 150 52 120 44S70 58 46 46" fill="none" stroke={ny.violet} strokeWidth="5" strokeLinecap="round" opacity=".85" />
    <path d="M220 18C190 46 150 52 120 44S70 58 46 46" fill="none" stroke="#c9c3ff" strokeWidth="1.2" strokeDasharray="3 7" strokeLinecap="round" opacity=".8" />
    <path d={backbone} fill="none" stroke="#b8862b" strokeWidth="4" strokeLinecap="round" />
    <path d={fringe.gold} stroke={ny.gold} strokeWidth="1.9" strokeLinecap="round" />
    <path d={fringe.light} stroke="#fff1c2" strokeWidth="1.3" strokeLinecap="round" />
    {glints.map(({ x, y }, i) => <g key={i} transform={`translate(${x} ${y})`}>
      <path className="ny-garland-glint" style={{ animationDelay: `${-i * 0.35}s` }} d="M0 -3.4L.8 -.8L3.4 0L.8 .8L0 3.4L-.8 .8L-3.4 0L-.8 -.8Z" fill="#ffffff" />
    </g>)}
    {/* Gold rosette where the garland meets the corner. */}
    <g transform="translate(210 10)">
      <g className="ny-garland-rosette">
        {Array.from({ length: 10 }, (_, i) => <path key={i} d="M0 0L-3 -11Q0 -14 3 -11Z" transform={`rotate(${i * 36})`} fill={i % 2 ? ny.gold : '#f7dc93'} />)}
        <circle r="4.6" fill={ny.violet} />
        <circle r="2" fill="#fff1c2" />
        <path d="M-2 3L-7 20L-3 17L-1 22L1 4ZM2 3L8 18L4 16L3 21L0 4Z" fill={ny.rose} />
      </g>
    </g>
  </svg>
}

/** Champagne tower: a pyramid of coupes with bubbles rising from the top glass. */
export function ChampagneTower({ className = '' }: { className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const rows = [[0], [-1, 1], [-2, 0, 2]]
  return <svg viewBox="0 0 120 120" className={`ny-tower ${className}`} aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`${id}-wine`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff1c2" /><stop offset="1" stopColor={ny.gold} /></linearGradient>
    </defs>
    {rows.map((row, level) => row.map(slot => {
      const cx = 60 + slot * 18
      const top = 34 + level * 26
      return <g key={`${level}-${slot}`}>
        <path d={`M${cx - 15} ${top}H${cx + 15}C${cx + 14} ${top + 9} ${cx + 6} ${top + 12} ${cx} ${top + 12}C${cx - 6} ${top + 12} ${cx - 14} ${top + 9} ${cx - 15} ${top}Z`} fill={`url(#${id}-wine)`} stroke="#fff6dc" strokeWidth="1.2" />
        <path d={`M${cx} ${top + 12}V${top + 22}M${cx - 6} ${top + 23}H${cx + 6}`} stroke="#fff6dc" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    }))}
    {/* Champagne spilling over the top glass. */}
    <path className="ny-tower-pour" d="M46 34C44 40 44 46 42 54M74 34C76 40 76 46 78 54" stroke="#f7dc93" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    {[[56, 28, 1.6], [62, 24, 1.3], [66, 30, 1.1], [52, 22, 1], [60, 16, 1.2]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y})`}>
      <circle className="ny-tower-bubble" style={{ animationDelay: `${-i * 0.55}s` }} r={r} fill="none" stroke="#fff6dc" strokeWidth=".9" />
    </g>)}
    <rect x="18" y="114" width="84" height="4" rx="2" fill="#b8862b" />
  </svg>
}

/** A small plane towing a waving banner with the year, facing right. */
export function YearBannerPlane({ year, className = '' }: { year: number; className?: string }) {
  return <svg viewBox="0 0 260 60" className={`ny-plane ${className}`} aria-hidden="true" focusable="false" overflow="visible">
    <path d="M150 30H178" stroke="#8a8f98" strokeWidth="1" />
    <g className="ny-plane-banner">
      <path d="M4 18C40 12 76 24 112 18C130 15 142 16 150 18V44C142 42 130 41 112 44C76 50 40 38 4 44Z" fill={ny.cream} stroke={ny.gold} strokeWidth="1.6" />
      <text x="77" y="38" textAnchor="middle" className="ny-plane-year" fill={ny.violet} suppressHydrationWarning>{year}</text>
      <path d="M4 18L-6 31L4 44Z" fill={ny.gold} />
    </g>
    <g transform="translate(178 30)">
      <g className="ny-plane-body">
        <path d="M0 0C0 -6 10 -8 26 -6C38 -4 46 -2 50 0C46 2 38 4 26 6C10 8 0 6 0 0Z" fill={ny.rose} />
        <path d="M16 -5L26 -20H32L28 -5ZM16 5L26 20H32L28 5Z" fill="#c43c62" />
        <path d="M0 0L-8 -10H-3L6 -3Z" fill="#c43c62" />
        <circle cx="36" cy="-1.5" r="3" fill="#cfe8ff" />
        <g transform="translate(51 0)"><g className="ny-plane-prop"><path d="M0 -9V9" stroke="#3a3f4a" strokeWidth="2.4" strokeLinecap="round" /></g></g>
      </g>
    </g>
  </svg>
}

export const heroGlintStyle = (left: number, top: number, twinkle: number, delay: number) =>
  ({ left: `${left}%`, top: `${top}cqw`, '--twinkle': `${twinkle}s`, '--twinkle-delay': `${delay}s` }) as CSSProperties
