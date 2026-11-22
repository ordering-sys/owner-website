import { useId } from 'react'

/*
 * A soft, full fir bough for the hero's top-right corner.
 *
 * Built from needle tufts: each tuft is a fan of tapered, filled needles shaded
 * light on top and dark underneath, so the branch has volume instead of reading
 * as a band of hairlines. Short twigs droop below the backbone, a snow drift
 * rests along the top, and warm fairy lights are strung through it.
 *
 * It keeps the backbone curve and 220×150 viewBox of ChristmasCornerBranch, so
 * the baubles in ChristmasHeroScene still hang from points on the branch.
 * Geometry is computed once at module load with no randomness, so server and
 * client markup are identical. Decorative only: the caller is aria-hidden.
 */

type Point = [number, number]
type Segment = [Point, Point, Point, Point]

// Backbone: two cubic segments, from the corner (right) to the tip (left).
const segments: Segment[] = [
  [[220, 6], [182, 10], [142, 25], [98, 33]],
  [[98, 33], [76, 37], [58, 38], [40, 36]],
]
const backbone = 'M220 6C182 10 142 25 98 33C76 37 58 38 40 36'

const r1 = (value: number) => Math.round(value * 10) / 10
const rad = (degrees: number) => (degrees * Math.PI) / 180

/** Repeatable 0..1 jitter so every render produces the same bough. */
const jitter = (seed: number) => {
  const value = Math.sin(seed * 12.9898) * 43758.5453
  return value - Math.floor(value)
}

function bezier([p0, p1, p2, p3]: Segment, t: number) {
  const u = 1 - t
  const point = [0, 1].map(i => u * u * u * p0[i] + 3 * u * u * t * p1[i] + 3 * u * t * t * p2[i] + t * t * t * p3[i]) as Point
  const tangent = [0, 1].map(i => 3 * u * u * (p1[i] - p0[i]) + 6 * u * t * (p2[i] - p1[i]) + 3 * t * t * (p3[i] - p2[i]))
  return { point, angle: (Math.atan2(tangent[1], tangent[0]) * 180) / Math.PI }
}

/** A point along the whole backbone: 0 is the corner, 1 is the tip (the first segment covers 72%). */
function along(progress: number) {
  const p = Math.min(Math.max(progress, 0), 1)
  return p < 0.72 ? bezier(segments[0], p / 0.72) : bezier(segments[1], (p - 0.72) / 0.28)
}

/** One tapered needle from the origin, pointing at `angle` degrees. */
function needle(length: number, angle: number, width: number) {
  const a = rad(angle)
  const [dx, dy] = [Math.cos(a), Math.sin(a)]
  const [nx, ny] = [-dy * width, dx * width]
  const [cx, cy] = [dx * length * 0.55, dy * length * 0.55]
  return `M${r1(nx)} ${r1(ny)}Q${r1(cx + nx * 0.6)} ${r1(cy + ny * 0.6)} ${r1(dx * length)} ${r1(dy * length)}Q${r1(cx - nx * 0.6)} ${r1(cy - ny * 0.6)} ${r1(-nx)} ${r1(-ny)}Z`
}

/** A tuft: needles fanned around +x, longest in the middle. */
function tuft(length: number, count = 7, spread = 46) {
  let d = ''
  for (let i = 0; i < count; i++) {
    const offset = count === 1 ? 0 : -spread + (2 * spread * i) / (count - 1)
    d += needle(length * (1 - (Math.abs(offset) / spread) * 0.32), offset, 1.05)
  }
  return d
}

type Tuft = { x: number; y: number; angle: number; d: string }

function buildBough() {
  const back: Tuft[] = []
  const mid: Tuft[] = []
  const front: Tuft[] = []
  const twigs: string[] = []

  // Overlapping tufts along the backbone, angled forward like a real fir.
  // A little scatter around the backbone keeps them from lining up like stamps.
  for (let i = 0; i <= 28; i++) {
    const progress = i / 28
    const { point: [bx, by], angle } = along(progress)
    const scatter = (jitter(i + 7) - 0.5) * 5
    const [x, y] = [bx + Math.sin(rad(angle)) * scatter, by - Math.cos(rad(angle)) * scatter]
    const size = 25 - progress * 12
    const wobble = (jitter(i + 1) - 0.5) * 18
    back.push({ x, y, angle: angle + 44 + wobble, d: tuft(size * 1.08, 9, 58) })
    back.push({ x, y, angle: angle - 52 - wobble, d: tuft(size * 1.12, 9, 58) })
    mid.push({ x, y, angle: angle + 18 + wobble * 0.5, d: tuft(size * 0.95, 9, 52) })
    mid.push({ x, y, angle: angle - 26 + wobble * 0.3, d: tuft(size * 0.9, 9, 52) })
    front.push({ x, y, angle: angle + (i % 2 ? 8 : -10) + wobble * 0.6, d: tuft(size * 0.62, 7, 44) })
  }

  // Drooping twigs between the ornaments give the branch a fuller, hanging shape.
  ;[0.1, 0.27, 0.42, 0.58, 0.8].forEach((progress, index) => {
    const { point: [x, y], angle } = along(progress)
    const heading = angle - 58 + (jitter(index + 30) - 0.5) * 14
    const length = 20 - progress * 8
    const [ex, ey] = [x + Math.cos(rad(heading)) * length, y + Math.sin(rad(heading)) * length]
    twigs.push(`M${r1(x)} ${r1(y)}Q${r1((x + ex) / 2 + 2)} ${r1((y + ey) / 2 - 1)} ${r1(ex)} ${r1(ey)}`)
    ;[0.45, 0.8, 1].forEach((step, stepIndex) => {
      const [tx, ty] = [x + (ex - x) * step, y + (ey - y) * step]
      const size = 12 - stepIndex * 2
      back.push({ x: tx, y: ty, angle: heading + 34, d: tuft(size) })
      mid.push({ x: tx, y: ty, angle: heading - 30, d: tuft(size * 0.95) })
      if (stepIndex === 2) front.push({ x: tx, y: ty, angle: heading, d: tuft(size * 0.75, 5, 36) })
    })
  })

  return { back, mid, front, twigs }
}

const bough = buildBough()

/**
 * Separate soft patches of snow resting on the branch, thinner towards the tip.
 * Each patch has a lumpy top edge and tapers to nothing at both ends.
 */
function buildSnow() {
  const patches: [number, number][] = [[0.03, 0.17], [0.23, 0.35], [0.41, 0.51], [0.57, 0.66], [0.74, 0.81]]
  return patches.map(([start, end], patch) => {
    const top: string[] = []
    const bottom: string[] = []
    const steps = 9
    for (let i = 0; i <= steps; i++) {
      const progress = start + ((end - start) * i) / steps
      const { point: [x, y], angle } = along(progress)
      let [ux, uy] = [Math.sin(rad(angle)), -Math.cos(rad(angle))]
      if (uy > 0) [ux, uy] = [-ux, -uy] // make the normal point up
      const taper = Math.sin((i / steps) * Math.PI)
      const lift = (3.2 + jitter(patch * 20 + i) * 2.4) * taper * (1 - progress * 0.4)
      top.push(`${r1(x + ux * (lift + 2.5))} ${r1(y + uy * (lift + 2.5))}`)
      bottom.unshift(`${r1(x + ux * 2)} ${r1(y + uy * 2)}`)
    }
    return `M${top.join('L')}L${bottom.join('L')}Z`
  }).join('')
}

const snowDrift = buildSnow()

/** Fairy-light wire sagging between the branch's anchor points, with bulbs. */
function buildLights() {
  const anchors = [0.04, 0.2, 0.36, 0.52, 0.68, 0.84].map(progress => along(progress).point)
  let wire = `M${r1(anchors[0][0])} ${r1(anchors[0][1] + 3)}`
  const bulbs: Point[] = []
  for (let i = 1; i < anchors.length; i++) {
    const [ax, ay] = anchors[i - 1]
    const [bx, by] = anchors[i]
    const [mx, my] = [(ax + bx) / 2, (ay + by) / 2 + 9]
    wire += `Q${r1(mx)} ${r1(my)} ${r1(bx)} ${r1(by + 3)}`
    bulbs.push([r1(mx), r1((ay + by) / 2 + 7.5)])
  }
  return { wire, bulbs }
}

const lights = buildLights()
const bulbColours = ['#ffe9a8', '#ffcf6b', '#ff9e7a', '#ffe9a8', '#ffcf6b']

const tone = {
  bark: '#5b3a22',
  snow: '#fbf8f3',
  snowShade: '#dbe6ea',
  cone: '#7a4e2a',
  coneEdge: '#b07a45',
  holly: '#1d5a3f',
  berry: '#c8414b',
  velvet: '#b3303b',
  velvetDark: '#7f1f29',
}

function TuftLayer({ items, fill }: { items: Tuft[]; fill: string }) {
  return <g fill={fill}>
    {items.map(({ x, y, angle, d }, index) => <path key={index} d={d} transform={`translate(${r1(x)} ${r1(y)}) rotate(${r1(angle)})`} />)}
  </g>
}

function PineCone({ x, y }: { x: number; y: number }) {
  return <g transform={`translate(${x} ${y})`}>
    <path d="M0 -9V0" stroke={tone.bark} strokeWidth="1.2" />
    <ellipse cx="0" cy="6" rx="4.4" ry="7" fill={tone.cone} />
    <path d="M-3.6 3.5Q0 6 3.6 3.5M-4 7Q0 9.5 4 7M-3 10.5Q0 12.5 3 10.5" fill="none" stroke={tone.coneEdge} strokeWidth="1" />
  </g>
}

/** Needle shading per tuft: light where the sky catches it, dark underneath. Colours come from CSS so dark mode can lift them. */
function Shade({ id, light, dark }: { id: string; light: string; dark: string }) {
  return <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
    <stop offset="0" style={{ stopColor: light }} />
    <stop offset="1" style={{ stopColor: dark }} />
  </linearGradient>
}

export function PineBough({ className = '' }: { className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return <svg viewBox="0 0 220 150" className={`xmas-bough ${className}`} focusable="false" overflow="visible">
    <defs>
      <Shade id={`${id}-back`} light="var(--xmas-needle-back-hi, #1f5a43)" dark="var(--xmas-needle-back, #0f3326)" />
      <Shade id={`${id}-mid`} light="var(--xmas-needle-hi, #3f9a6c)" dark="var(--xmas-needle, #1f5e46)" />
      <Shade id={`${id}-front`} light="var(--xmas-needle-tip, #6fbf92)" dark="var(--xmas-needle-hi, #3f9a6c)" />
    </defs>

    <TuftLayer items={bough.back} fill={`url(#${id}-back)`} />
    <path d={`${backbone}${bough.twigs.join('')}`} fill="none" stroke={tone.bark} strokeWidth="2" strokeLinecap="round" />
    <TuftLayer items={bough.mid} fill={`url(#${id}-mid)`} />

    {/* Fairy lights sit between the needle layers so the wire tucks in and out of the branch. */}
    <path d={lights.wire} fill="none" stroke="#2f3a33" strokeWidth=".8" opacity=".7" />
    {lights.bulbs.map(([x, y], index) => <g key={x} transform={`translate(${x} ${y})`}>
      <g className="xmas-bulb" style={{ animationDelay: `${index * 0.55}s` }}>
        <circle r="4.2" fill={bulbColours[index % bulbColours.length]} opacity=".32" />
        <circle r="1.9" fill={bulbColours[index % bulbColours.length]} />
      </g>
    </g>)}

    {/* Snow sits under the top tufts, so needle tips poke through it. */}
    <path d={snowDrift} fill={tone.snow} stroke={tone.snowShade} strokeWidth=".6" strokeLinejoin="round" />
    <TuftLayer items={bough.front} fill={`url(#${id}-front)`} />

    <PineCone x={190} y={20} />
    <PineCone x={91} y={44} />

    {/* Holly sprig and a velvet bow where the bough meets the corner. */}
    <g transform="translate(196 12)">
      <path d="M0 0C-6 -6 -14 -5 -18 1C-14 1 -12 4 -9 3C-8 6 -4 6 0 0Z" fill={tone.holly} />
      <path d="M0 0C6 -7 14 -7 18 -1C14 -1 12 2 9 1C8 4 4 5 0 0Z" fill={tone.holly} />
      <circle cx="-2" cy="2.5" r="2.4" fill={tone.berry} />
      <circle cx="2.4" cy="3" r="2.4" fill={tone.berry} />
      <circle cx="0.2" cy="-0.8" r="2.2" fill={tone.berry} />
    </g>
    {/* Position on the outer group, sway on the inner one: a CSS transform would replace the SVG translate. */}
    <g transform="translate(212 9)">
      <g className="xmas-bough-bow">
        <path d="M0 0C-9 -9 -16 -4 -12 2C-9 6 -4 3 0 0Z" fill={tone.velvet} />
        <path d="M0 0C9 -9 16 -4 12 2C9 6 4 3 0 0Z" fill={tone.velvet} />
        <path d="M-1 1L-7 16L-3.5 14L-2 18L1 2Z" fill={tone.velvetDark} />
        <path d="M1 1L6 15L2.8 13.5L1.2 17L-0.5 2Z" fill={tone.velvet} />
        <circle cx="0" cy="0.6" r="2.6" fill={tone.velvetDark} />
      </g>
    </g>
  </svg>
}
