import type { CSSProperties } from 'react'
import { DragonBoat, Prateep, wf } from '@/components/site/water-festival/WaterArt'

/*
 * Footer scene: Phnom Penh's riverfront on a festival night. A static SVG skyline: the Royal
 * Palace Throne Hall with its central spire, Chanchhaya Pavilion, a chedi, Independence
 * Monument, sugar palms and far pagoda roofs, strings of festival lights along the promenade,
 * a small full moon, and golden reflections on the water.
 * HTML layers on top for what moves: fireworks over the palace, illuminated floats that light
 * up as the scene comes into view, two racing boats and flowing water. SeasonalScrollEffects
 * marks the scene [data-lit] while it is on screen and sets --p for gentle parallax.
 * The skyline is drawn as a handful of combined paths so it stays light on phones.
 * Deterministic markup; decorative only.
 */

const W = 1800
const H = 240
const SHORE = 158 // the waterline

type Point = readonly [number, number]

const r1 = (value: number) => Math.round(value * 10) / 10

const jitter = (seed: number) => {
  const value = Math.sin(seed * 63.7) * 43758.5453
  return value - Math.floor(value)
}

const closed = (points: readonly Point[]) => 'M' + points.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L') + 'Z'
const rect = (x: number, y: number, w: number, h: number) => `M${r1(x)} ${r1(y)}h${r1(w)}v${r1(h)}h${r1(-w)}Z`
const dot = (x: number, y: number, r: number) => `M${r1(x - r)} ${r1(y)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`

/** A symmetric outline from its left half: offsets [dx <= 0, y] from the bottom up to the top centre. */
function symmetric(cx: number, half: readonly Point[]) {
  const left = half.map(([dx, y]): Point => [cx + dx, y])
  const right = [...half].reverse().map(([dx, y]): Point => [cx - dx, y])
  return closed([...left, ...right])
}

/** One Khmer roof tier: concave slopes up to a short ridge, chovea hooks at the eaves and ridge. */
function roofTier(cx: number, bottom: number, halfW: number, height: number) {
  const ridge = halfW * 0.16
  const top = bottom - height
  const left = `M${r1(cx - halfW)} ${r1(bottom)}Q${r1(cx - halfW * 0.45)} ${r1(bottom - height * 0.25)} ${r1(cx - ridge)} ${r1(top)}`
  const right = `M${r1(cx + halfW)} ${r1(bottom)}Q${r1(cx + halfW * 0.45)} ${r1(bottom - height * 0.25)} ${r1(cx + ridge)} ${r1(top)}`
  const body = `${left}H${r1(cx + ridge)}Q${r1(cx + halfW * 0.45)} ${r1(bottom - height * 0.25)} ${r1(cx + halfW)} ${r1(bottom)}Z`
  const eaves = `M${r1(cx - halfW)} ${r1(bottom)}l-5 -7l7 4.5ZM${r1(cx + halfW)} ${r1(bottom)}l5 -7l-7 4.5Z`
  const ridgeHooks = `M${r1(cx - ridge)} ${r1(top)}l-2.5 -6l4 5ZM${r1(cx + ridge)} ${r1(top)}l2.5 -6l-4 5Z`
  return { body: body + eaves + ridgeHooks, edge: left + right, top }
}

/** Stacked roof tiers, each narrower and higher than the last. */
function tieredRoof(cx: number, bottom: number, halfW: number, tiers: number, tierH: number) {
  let body = ''
  let edge = ''
  let top = bottom
  for (let k = 0; k < tiers; k++) {
    const tier = roofTier(cx, bottom - k * tierH * 0.62, halfW * (1 - k * 0.24), tierH)
    body += tier.body
    edge += tier.edge
    top = tier.top
  }
  return { body, edge, top }
}

/** A prang spire: receding tiers rising to a needle. */
function prang(cx: number, bottom: number, halfW: number, height: number) {
  const half: Point[] = []
  let y = bottom
  let w = halfW
  for (let k = 0; k < 5; k++) {
    const h = height * 0.09
    half.push([-w, y], [-w, y - h], [-w * 0.82, y - h])
    y -= h
    w *= 0.8
  }
  half.push([-w * 0.6, y], [0, bottom - height])
  return symmetric(cx, half)
}

/** A chedi: stepped base, bell, rings and spire. */
function chedi(cx: number, base: number, s: number) {
  const steps = [30, 24, 19].map((w, i) => rect(cx - w * s, base - (i + 1) * 6 * s, w * 2 * s, 6 * s)).join('')
  const bellBase = base - 18 * s
  const bell = `M${r1(cx - 16 * s)} ${r1(bellBase)}C${r1(cx - 16 * s)} ${r1(bellBase - 20 * s)} ${r1(cx - 7 * s)} ${r1(bellBase - 26 * s)} ${r1(cx)} ${r1(bellBase - 27 * s)}C${r1(cx + 7 * s)} ${r1(bellBase - 26 * s)} ${r1(cx + 16 * s)} ${r1(bellBase - 20 * s)} ${r1(cx + 16 * s)} ${r1(bellBase)}Z`
  const rings = [6, 5, 4, 3].map((w, i) => rect(cx - w * s, bellBase - (29 + i * 4) * s, w * 2 * s, 3.4 * s)).join('')
  const spire = closed([[cx - 2.2 * s, bellBase - 44 * s], [cx, bellBase - 70 * s], [cx + 2.2 * s, bellBase - 44 * s]])
  return steps + bell + rings + spire
}

/** Independence Monument: a lotus tower of tiers with naga heads curling from the corners. */
function monument(cx: number, base: number) {
  const half: Point[] = [[-38, base], [-38, base - 7], [-30, base - 7], [-30, base - 13]]
  let y = base - 13
  let w = 22
  for (let k = 0; k < 5; k++) {
    const h = 13 - k
    half.push([-w, y], [-w, y - h * 0.65], [-w - 5, y - h], [-w * 0.78, y - h])
    y -= h
    w *= 0.8
  }
  half.push([-w * 0.7, y], [-w * 0.9, y - 6], [0, y - 20])
  return symmetric(cx, half)
}

/** A sugar palm (ត្នោត): tall thin trunk, round crown of fan leaves. */
function palm(x: number, base: number, h: number, lean: number) {
  const topX = x + lean
  const topY = base - h
  const trunk = `M${r1(x)} ${r1(base)}Q${r1(x + lean * 0.3)} ${r1(base - h * 0.55)} ${r1(topX)} ${r1(topY)}`
  const leaves = [-170, -148, -126, -104, -82, -60, -38, -14, 12, 168].map(angle => {
    const a = (angle * Math.PI) / 180
    const length = angle > 0 || angle < -160 ? 11 : 15
    const midX = topX + Math.cos(a) * length * 0.6
    const midY = topY + Math.sin(a) * length * 0.6
    const sideX = -Math.sin(a) * 3.4
    const sideY = Math.cos(a) * 3.4
    const tipX = topX + Math.cos(a) * length
    const tipY = topY + Math.sin(a) * length
    return `M${r1(topX)} ${r1(topY)}Q${r1(midX + sideX)} ${r1(midY + sideY)} ${r1(tipX)} ${r1(tipY)}Q${r1(midX - sideX)} ${r1(midY - sideY)} ${r1(topX)} ${r1(topY)}Z`
  }).join('')
  return { trunk, leaves }
}

/* ── The skyline, built once ─────────────────────────────── */

const skyline = (() => {
  let landmarks = ''
  let edges = ''
  let windows = ''
  let glow = ''

  // Royal Palace Throne Hall (centre): platform, walls with arched windows, tiered roof, wings and spires.
  const palace = 900
  const palaceBase = SHORE - 6
  landmarks += rect(palace - 155, palaceBase - 10, 310, 10) + rect(palace - 120, palaceBase - 36, 240, 26)
  const hallRoof = tieredRoof(palace, palaceBase - 36, 140, 3, 22)
  landmarks += hallRoof.body + prang(palace, hallRoof.top + 4, 15, 58)
  edges += hallRoof.edge
  for (const side of [-1, 1]) {
    const wing = palace + side * 150
    landmarks += rect(wing - 32, palaceBase - 28, 64, 18)
    const wingRoof = tieredRoof(wing, palaceBase - 28, 42, 2, 14)
    landmarks += wingRoof.body + prang(wing, wingRoof.top + 2, 6, 26)
    edges += wingRoof.edge
  }
  for (let i = -5; i <= 5; i++) windows += `M${palace + i * 20 - 3} ${palaceBase - 14}v-10a3 3 0 0 1 6 0v10Z`

  // Chanchhaya Pavilion on the riverbank: open columns with a warm glow, two roof tiers, small spire.
  const pavilion = 660
  const pavilionBase = SHORE - 4
  landmarks += rect(pavilion - 62, pavilionBase - 8, 124, 8)
  for (let i = 0; i < 7; i++) landmarks += rect(pavilion - 50 + i * 16.3, pavilionBase - 32, 3, 24)
  const pavilionRoof = tieredRoof(pavilion, pavilionBase - 32, 66, 2, 16)
  landmarks += pavilionRoof.body + prang(pavilion, pavilionRoof.top + 2, 6, 22)
  edges += pavilionRoof.edge
  glow += rect(pavilion - 47, pavilionBase - 30, 94, 21)

  // Chedis and Independence Monument.
  landmarks += chedi(360, SHORE - 2, 1.15) + chedi(1575, SHORE - 2, 0.8) + monument(1262, SHORE - 2)
  windows += [1255, 1262, 1269].map(x => dot(x, SHORE - 20, 1.4)).join('')

  // Sugar palms.
  let trunks = ''
  let leaves = ''
  for (const [x, h, lean] of [[120, 74, 4], [150, 60, -3], [236, 86, 3], [262, 70, -4], [492, 80, 5], [524, 64, -2], [1098, 82, -4], [1126, 68, 3], [1395, 76, 4], [1690, 84, -3], [1718, 66, 4]] as const) {
    const tree = palm(x, SHORE - 2, h, lean)
    trunks += tree.trunk
    leaves += tree.leaves
  }

  // Far row of pagoda roofs and houses behind everything.
  let far = ''
  for (let x = -20, i = 0; x < W; i++) {
    const w = 46 + Math.round(jitter(i) * 50)
    const h = 12 + Math.round(jitter(i + 9) * 12)
    far += jitter(i + 3) > 0.4 ? roofTier(x + w / 2, SHORE - 14, w / 2 + 4, h).body + rect(x, SHORE - 14, w, 14) : rect(x, SHORE - 6 - h * 0.7, w, h * 0.7 + 6)
    x += w + 6 + Math.round(jitter(i + 5) * 24)
  }

  return { landmarks, edges, windows, glow, trunks, leaves, far }
})()

/* Strings of festival lights along the promenade: catenaries between posts, four colours,
   in three interleaved sets that twinkle in turn (desktop; still on phones). */
const lightColours = [wf.goldLight, wf.lotus, '#7fd3ea', wf.lantern]
const promenade = (() => {
  let posts = ''
  const sets = [0, 1, 2].map(() => lightColours.map(() => ''))
  let n = 0
  for (let x = 0; x < W; x += 100) {
    posts += `M${x} ${SHORE}V${SHORE - 16}`
    for (let k = 1; k < 8; k++) {
      const t = k / 8
      sets[n % 3][n % 4] += dot(x + t * 100, SHORE - 16 + 9 * 4 * t * (1 - t), 1.7)
      n++
    }
  }
  return { posts, sets }
})()

/* Golden reflections under the lit buildings, broken into ripples. */
const reflections = (() => {
  let gold = ''
  for (const [cx, width] of [[900, 130], [660, 60], [1262, 26], [360, 26]] as const) {
    for (let k = 0; k < 10; k++) {
      const w = width * (1 - k * 0.07) * (0.7 + jitter(cx + k) * 0.3)
      const offset = (jitter(cx * 2 + k) - 0.5) * 12
      gold += `M${r1(cx - w / 2 + offset)} ${SHORE + 5 + k * 7}h${r1(w)}`
    }
  }
  let colour = ''
  for (let x = 25; x < W; x += 50) colour += `M${x} ${SHORE + 6}v${8 + Math.round(jitter(x) * 10)}`
  return { gold, colour }
})()

const fireworks = [
  { left: 42, top: 16, hue: wf.goldLight, delay: 0 },
  { left: 57, top: 17, hue: wf.lotus, delay: 1.8 },
  { left: 23, top: 22, hue: '#7fd3ea', delay: 3.1 },
  { left: 74, top: 18, hue: wf.gold, delay: 4.2 },
]
const burstRays = Array.from({ length: 14 }, (_, i) => {
  const a = (i / 14) * Math.PI * 2
  return { x1: r1(Math.cos(a) * 6), y1: r1(Math.sin(a) * 6), x2: r1(Math.cos(a) * 16), y2: r1(Math.sin(a) * 16), dx: r1(Math.cos(a) * 18.5), dy: r1(Math.sin(a) * 18.5) }
})

const floats = [
  { left: 9, hue: 0, delay: 0 }, { left: 31, hue: 1, delay: 0.4 }, { left: 63, hue: 2, delay: 0.8 }, { left: 85, hue: 0, delay: 1.2 },
]

export function RiverFront({ className = '' }: { className?: string }) {
  return <div className={`wf-riverfront ${className}`} data-scroll-scene="" aria-hidden="true">
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="wf-riverfront-art" focusable="false">
      {/* Full moon of the moon salute, with a soft glow (one footer per page, so a fixed id is safe). */}
      <defs>
        <radialGradient id="wf-riverfront-moon-glow">
          <stop offset=".45" stopColor={wf.moon} stopOpacity=".45" /><stop offset="1" stopColor={wf.moon} stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="1612" cy="40" r="34" fill="url(#wf-riverfront-moon-glow)" />
      <circle cx="1612" cy="40" r="16" fill={wf.moon} opacity=".95" />
      <g className="wf-shore">
        <path d={skyline.far} fill="var(--wf-shore-far)" />
        <path d={skyline.trunks} fill="none" stroke="var(--wf-shore)" strokeWidth="2.6" strokeLinecap="round" />
        <path d={skyline.leaves} fill="var(--wf-shore)" />
        <path d={skyline.glow} fill={wf.goldLight} opacity=".4" />
        <path d={skyline.landmarks} fill="var(--wf-shore)" />
        <path d={skyline.windows} fill={wf.goldLight} opacity=".75" />
        <path d={skyline.edges} fill="none" stroke="var(--wf-edge)" strokeWidth="1.2" opacity=".85" />
      </g>
      {/* Embankment, promenade posts and light strings. */}
      <rect x="0" y={SHORE - 3} width={W} height="4" fill="var(--wf-shore)" />
      <path d={promenade.posts} stroke="var(--wf-shore)" strokeWidth="1.6" />
      {promenade.sets.map((colours, set) => <g key={set} className="wf-float-light" style={{ animationDelay: `${-set * 1.1}s` }}>
        {colours.map((d, i) => <path key={i} d={d} fill={lightColours[i]} />)}
      </g>)}
      {/* The river and its reflections. */}
      <rect x="0" y={SHORE} width={W} height={H - SHORE} fill="var(--wf-water)" />
      <path d={reflections.gold} stroke={wf.gold} strokeWidth="1.8" strokeLinecap="round" opacity=".42" />
      <path d={reflections.colour} stroke={wf.lotus} strokeWidth="1.6" strokeLinecap="round" opacity=".25" />
      <path d={`M0 ${SHORE + 2}${Array.from({ length: 30 }, (_, i) => `Q${i * 60 + 30} ${SHORE + (i % 2 ? -1 : 5)} ${(i + 1) * 60} ${SHORE + 2}`).join('')}`} fill="none" stroke={wf.teal} strokeWidth="1.2" opacity=".5" />
    </svg>
    <div className="wf-riverfront-layer">
      <span className="wf-front-fireworks">
        {fireworks.map(({ left, top, hue, delay }) => <span key={left} className="wf-burst" style={{ left: `${left}%`, top: `${top}%`, color: hue, '--delay': `${delay}s` } as CSSProperties}>
          <svg viewBox="-20 -20 40 40" focusable="false">
            {burstRays.map(({ x1, y1, x2, y2, dx, dy }, i) => <g key={i}><path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /><circle cx={dx} cy={dy} r="1.4" fill="currentColor" /></g>)}
          </svg>
        </span>)}
      </span>
      <span className="wf-front-lane"><span className="wf-front-boat is-far"><DragonBoat className="size-full" crew={10} team={1} /></span></span>
      {floats.map(({ left, hue, delay }) => <span key={left} className="wf-front-float" style={{ left: `${left}%`, '--d': `${delay}s` } as CSSProperties}><Prateep className="size-full" hue={hue} /></span>)}
      <span className="wf-front-lane"><span className="wf-front-boat is-near"><DragonBoat className="size-full" crew={10} /></span></span>
      <span className="wf-front-water" />
    </div>
  </div>
}
