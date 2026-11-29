import type { CSSProperties } from 'react'
import { Firework, ny, type FireworkKind } from '@/components/site/new-year/NewYearArt'

/*
 * Night city for the New Year template.
 *
 * <CitySkyline> is the footer scene: an SVG drawing (sky, far towers, near towers with
 * windows, a turning Ferris wheel, a river glow) plus an HTML layer of fireworks above it.
 * Drawing groups are moved by SeasonalScrollEffects at
 * different speeds (--p). While it is on screen ([data-lit]) the windows switch on one
 * by one and fireworks burst over the roofs. Without script it is simply lit and still.
 * <HeroSkyline> is a lighter, static silhouette for the bottom of the home hero.
 *
 * Deterministic geometry; animated parts never carry a transform attribute.
 */

const W = 1800
const H = 170
const GROUND = 150

const r1 = (value: number) => Math.round(value * 10) / 10
const jitter = (seed: number) => {
  const value = Math.sin(seed * 57.31) * 43758.5453
  return value - Math.floor(value)
}

type Tower = { x: number; w: number; h: number; spire: boolean }

function towers(seed: number, count: number, minH: number, maxH: number, minW: number): Tower[] {
  const list: Tower[] = []
  let x = -10
  for (let i = 0; i < count && x < W; i++) {
    const w = minW + Math.round(jitter(seed + i) * 34)
    list.push({ x, w, h: Math.round(minH + jitter(seed + i * 3) * (maxH - minH)), spire: jitter(seed + i * 7) > 0.78 })
    x += w + Math.round(jitter(seed + i * 5) * 10)
  }
  return list
}

const farTowers = towers(11, 80, 40, 92, 26)
const stars = Array.from({ length: 36 }, (_, i) => ({ x: r1(20 + i * 50 + jitter(i + 300) * 30), y: r1(6 + jitter(i + 310) * 50), r: r1(0.7 + jitter(i + 320) * 1.1) }))
// Burst centres sit low enough that the full sphere (radius ≈ 75 × size) stays inside the scene.
const bursts: { x: number; y: number; colour: number; size: number; kind: FireworkKind; delay: number }[] = [
  { x: 260, y: 62, colour: 0, size: 0.7, kind: 'peony', delay: 0.4 },
  { x: 640, y: 56, colour: 1, size: 0.75, kind: 'willow', delay: 1.6 },
  { x: 980, y: 66, colour: 2, size: 0.62, kind: 'ring', delay: 2.7 },
  { x: 1520, y: 58, colour: 3, size: 0.72, kind: 'peony', delay: 0.9 },
  { x: 1700, y: 70, colour: 4, size: 0.6, kind: 'willow', delay: 3.4 },
]

function FerrisWheel({ cx, cy, r }: { cx: number; cy: number; r: number }) {
  const spokes = Array.from({ length: 12 }, (_, i) => {
    const a = (i / 12) * Math.PI * 2
    return { x: r1(cx + Math.cos(a) * r), y: r1(cy + Math.sin(a) * r), colour: [ny.gold, ny.rose, ny.teal, ny.violet][i % 4] }
  })
  return <g>
    <path d={`M${cx} ${cy}L${cx - r * 0.7} ${GROUND}M${cx} ${cy}L${cx + r * 0.7} ${GROUND}`} stroke="var(--ny-city-near)" strokeWidth="4" />
    <g className="ny-wheel">
      <circle cx={cx} cy={cy} r={r} fill="none" stroke="var(--ny-wheel)" strokeWidth="2.4" />
      <circle cx={cx} cy={cy} r={r * 0.72} fill="none" stroke="var(--ny-wheel)" strokeWidth="1" opacity=".7" />
      {spokes.map(({ x, y }, i) => <path key={i} d={`M${cx} ${cy}L${x} ${y}`} stroke="var(--ny-wheel)" strokeWidth="1" opacity=".8" />)}
      {spokes.map(({ x, y, colour }, i) => <circle key={`c${i}`} className="ny-wheel-light" style={{ animationDelay: `${-i * 0.3}s` }} cx={x} cy={y} r="4" fill={colour} />)}
    </g>
    <circle cx={cx} cy={cy} r="4" fill={ny.gold} />
  </g>
}

export function CitySkyline({ className = '' }: { className?: string }) {
  return <div className={`ny-city ${className}`} data-scroll-scene="" aria-hidden="true">
  <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="ny-city-art" focusable="false">
    <g className="ny-city-sky">
      {stars.map(({ x, y, r }, i) => <circle key={x} className="ny-city-star" style={{ animationDelay: `${-i * 0.41}s` }} cx={x} cy={y} r={r} fill="#fff6dc" />)}
      <g transform={`translate(${W - 120} 30)`}><circle r="14" fill="#fff6dc" opacity=".95" /><circle r="22" fill="#fff6dc" opacity=".12" /></g>
    </g>

    <g className="ny-city-far">
      <path d={farTowers.map((t, i) => towerPath(t, GROUND, i + 800)).join('')} fill="var(--ny-city-far)" />
    </g>

    <g className="ny-city-near">
      <FerrisWheel cx={1300} cy={GROUND - 64} r={52} />
      <path d={footBuildings.map(building => building.body).join('')} fill="var(--ny-city-near)" />
      <path d={footBuildings.map(building => building.piers).join('')} stroke="var(--ny-city-pier)" strokeWidth=".8" />
      <path d={footBuildings.map(building => building.trim).join('')} fill="none" stroke={ny.gold} strokeWidth="1.3" opacity=".85" />
      {footBuildings.map(({ tip }, i) => tip && <circle key={`b${i}`} className="ny-city-beacon" style={{ animationDelay: `${-i * 0.6}s` }} cx={tip.x} cy={tip.y} r="2.2" fill={ny.rose} />)}
      {footWindows.map(({ x, y, delay, pink }) => <rect key={`${x}-${y}`} className="ny-city-window" style={{ '--d': `${delay}s` } as CSSProperties} x={x - 2} y={y} width="4" height="5.5" fill={pink ? '#ffd1e0' : '#ffe2a3'} />)}
    </g>

    <g className="ny-city-river">
      <rect x="0" y={GROUND} width={W} height={H - GROUND} fill="var(--ny-river)" />
      {Array.from({ length: 22 }, (_, i) => <rect key={i} className="ny-river-glint" style={{ animationDelay: `${-i * 0.37}s` }} x={40 + i * 80 + jitter(i + 400) * 30} y={GROUND + 5 + (i % 3) * 4} width={18 + jitter(i + 410) * 24} height="1.6" rx=".8" fill={i % 3 ? ny.goldLight : '#ffd1e0'} />)}
    </g>
  </svg>
  {/* Fireworks over the roofs, as HTML layers above the drawing (composited, phone-friendly);
      they only fly while the city is on screen. */}
  <div className="ny-city-fireworks">
    {bursts.map(({ x, y, colour, size, kind, delay }) => <Firework key={x} colour={colour} size={size} kind={kind} style={{ left: `${r1((x / W) * 100)}%`, top: `${r1((y / H) * 100)}%`, '--delay': `${delay}s`, '--dur': '5.2s' } as CSSProperties} />)}
  </div>
  </div>
}


/** One building outline: a stepped top, sometimes a spire or an antenna. */
function towerPath({ x, w, h, spire }: Tower, base: number, seed: number) {
  const top = base - h
  const step = jitter(seed) > 0.55 ? Math.round(w * 0.25) : 0
  let d = `M${x} ${base}V${top + 6}H${x + step}V${top}H${x + w - step}V${top + 6}H${x + w}V${base}Z`
  if (spire) d += `M${x + w / 2 - 3} ${top}L${x + w / 2} ${top - 16}L${x + w / 2 + 3} ${top}Z`
  else if (jitter(seed + 1) > 0.7) d += `M${x + w / 2 - 0.8} ${top}V${top - 10}H${x + w / 2 + 0.8}V${top}Z`
  return d
}

/* ── Hero skyline ────────────────────────────────────────────
   An Art Deco city at the bottom of the home hero: a soft far row of plain towers, and in
   front a designed row of deco buildings — wedding-cake setbacks with needle spires, towers
   with sunburst crowns, stepped ziggurats and plain blocks — with columns of warm windows and
   gold trim on the crowns. Deterministic and static (a few windows twinkle on desktop). */

const HERO_BASE = 140
const heroBack = towers(211, 90, 40, 104, 18)

type DecoKind = 'setback' | 'crown' | 'ziggurat' | 'block'
type Deco = { x: number; w: number; h: number; kind: DecoKind }

const decoKinds: DecoKind[] = ['block', 'setback', 'block', 'ziggurat', 'crown', 'block', 'setback', 'block', 'crown', 'ziggurat']
/** A row of deco buildings across the scene; skip: an [from, to] range left open (e.g. for the Ferris wheel). */
function decoRow(seed: number, tallH: [number, number], lowH: [number, number], skip?: [number, number]): Deco[] {
  const list: Deco[] = []
  let x = -6
  for (let i = 0; x < W; i++) {
    const kind = decoKinds[i % decoKinds.length]
    const tall = kind === 'setback' || kind === 'crown'
    const w = (tall ? 46 : 34) + Math.round(jitter(seed + i) * 22)
    const [min, max] = tall ? tallH : lowH
    const h = min + Math.round(jitter(seed + i + 10) * (max - min))
    if (skip && x + w > skip[0] && x < skip[1]) { x = skip[1]; continue }
    list.push({ x, w, h, kind })
    x += w + 3 + Math.round(jitter(seed + i + 30) * 8)
  }
  return list
}

const heroFront = decoRow(400, [92, 126], [46, 76])

/** Outline, gold trim and the band where windows may go, for one deco building. */
function decoBuilding({ x, w, h, kind }: Deco, b = HERO_BASE) {
  const top = b - h
  let body = ''
  let trim = ''
  let windowTop = top + 8
  let tip: { x: number; y: number } | null = null
  if (kind === 'setback') {
    body += `M${x} ${b}V${r1(b - h * 0.68)}H${r1(x + w * 0.12)}V${r1(b - h * 0.84)}H${r1(x + w * 0.26)}V${top}H${r1(x + w * 0.74)}V${r1(b - h * 0.84)}H${r1(x + w * 0.88)}V${r1(b - h * 0.68)}H${x + w}V${b}Z`
    body += `M${r1(x + w / 2 - 2)} ${top}L${r1(x + w / 2)} ${top - 24}L${r1(x + w / 2 + 2)} ${top}Z`
    trim += `M${r1(x + w * 0.26)} ${top + 1.5}H${r1(x + w * 0.74)}M${r1(x + w * 0.12)} ${r1(b - h * 0.84 + 1.5)}H${r1(x + w * 0.88)}`
    windowTop = r1(b - h * 0.66)
    tip = { x: r1(x + w / 2), y: top - 24 }
  } else if (kind === 'crown') {
    const bodyTop = r1(b - h * 0.8)
    const cx = r1(x + w / 2)
    body += `M${x} ${b}V${bodyTop}H${x + w}V${b}Z`
    // Stepped crown of nested arches, each narrower, ending in a needle.
    for (const [k, inset] of [[0, 0.06], [1, 0.18], [2, 0.3]]) {
      const left = r1(x + w * inset)
      const right = r1(x + w * (1 - inset))
      const radius = r1((right - left) / 2)
      const baseY = r1(bodyTop - k * radius * 0.42)
      body += `M${left} ${baseY}A${radius} ${radius} 0 0 1 ${right} ${baseY}Z`
      trim += `M${left} ${baseY}A${radius} ${radius} 0 0 1 ${right} ${baseY}`
    }
    body += `M${cx - 1.6} ${r1(bodyTop - w * 0.42)}L${cx} ${r1(bodyTop - w * 0.42 - 26)}L${cx + 1.6} ${r1(bodyTop - w * 0.42)}Z`
    // Sunburst rays inside the lowest arch.
    for (const angle of [-60, -30, 0, 30, 60]) {
      const a = ((angle - 90) * Math.PI) / 180
      trim += `M${cx} ${bodyTop}L${r1(cx + Math.cos(a) * w * 0.34)} ${r1(bodyTop + Math.sin(a) * w * 0.34)}`
    }
    windowTop = bodyTop + 6
    tip = { x: cx, y: r1(bodyTop - w * 0.42 - 26) }
  } else if (kind === 'ziggurat') {
    const steps = 4
    let d = `M${x} ${b}`
    for (let k = 0; k < steps; k++) {
      const y = r1(b - h * (0.55 + (k * 0.45) / steps))
      d += `V${y}H${r1(x + w * ((k + 1) * 0.09))}`
    }
    d += `V${top}H${r1(x + w * (1 - steps * 0.09))}`
    for (let k = steps - 1; k >= 0; k--) {
      const y = r1(b - h * (0.55 + (k * 0.45) / steps))
      d += `V${y}H${r1(x + w * (1 - k * 0.09))}`
    }
    body += d + `V${b}Z`
    trim += `M${r1(x + w * 0.36)} ${top + 1.5}H${r1(x + w * 0.64)}`
    windowTop = r1(b - h * 0.52)
  } else {
    body += `M${x} ${b}V${top}H${x + w}V${b}Z`
    if (w > 40) body += `M${r1(x + w * 0.7)} ${top}V${top - 12}h1.4V${top}Z`
    windowTop = top + 6
  }
  // Deco piers: thin vertical lines down the main face.
  let piers = ''
  for (let px = x + 6; px < x + w - 4; px += 8) piers += `M${px} ${r1(windowTop - 2)}V${b}`
  return { body, trim, piers, windowTop, tip }
}

const heroBuildings = heroFront.map(building => decoBuilding(building))

/* Footer city: the same deco buildings, taller, leaving room for the Ferris wheel. Windows are
   separate rects so they can switch on one by one while the scene is on screen. */
const footFront = decoRow(900, [96, 132], [52, 86], [1225, 1380])
const footBuildings = footFront.map(building => decoBuilding(building, GROUND))
const footWindows = footFront.flatMap((building, i) => {
  const { windowTop } = footBuildings[i]
  const cells: { x: number; y: number; delay: number; pink: boolean }[] = []
  for (let px = building.x + 8; px < building.x + building.w - 5; px += 8) {
    for (let y = windowTop + 2; y < GROUND - 6; y += 9) {
      const seed = i * 131 + px * 3 + y
      if (jitter(seed) < 0.5) continue
      cells.push({ x: px, y: r1(y), delay: r1((i * 0.07 + (y - windowTop) * 0.004) % 2.4), pink: jitter(seed + 1) > 0.85 })
    }
  }
  return cells
})
const heroWindows = heroFront.flatMap((building, i) => {
  const { windowTop } = heroBuildings[i]
  const cells: { x: number; y: number; twinkle: boolean }[] = []
  for (let px = building.x + 8; px < building.x + building.w - 5; px += 8) {
    for (let y = windowTop + 2; y < HERO_BASE - 6; y += 8) {
      const seed = i * 97 + px * 3 + y
      if (jitter(seed) < 0.62) continue
      cells.push({ x: px, y: r1(y), twinkle: jitter(seed + 5) > 0.9 })
    }
  }
  return cells
})

/** Art Deco skyline for the bottom of the home hero. */
export function HeroSkyline({ className = '' }: { className?: string }) {
  return <svg viewBox={`0 0 ${W} ${HERO_BASE}`} preserveAspectRatio="xMidYMax slice" className={`ny-hero-skyline ${className}`} aria-hidden="true" focusable="false">
    <path d={heroBack.map((t, i) => towerPath(t, HERO_BASE, i + 600)).join('')} fill="var(--ny-hero-skyline)" />
    <path d={heroBuildings.map(building => building.body).join('')} fill="var(--ny-hero-skyline-front)" />
    <path d={heroBuildings.map(building => building.piers).join('')} stroke="var(--ny-hero-pier)" strokeWidth=".8" />
    <path d={heroBuildings.map(building => building.trim).join('')} fill="none" stroke={ny.gold} strokeWidth="1.2" opacity=".85" />
    <path d={heroWindows.filter(cell => !cell.twinkle).map(({ x, y }) => `M${x - 1.6} ${y}h3.2v4h-3.2Z`).join('')} fill="var(--ny-hero-window)" />
    {heroWindows.filter(cell => cell.twinkle).map(({ x, y }, i) => <rect key={`${x}-${y}`} className="ny-hero-window" style={{ animationDelay: `${-i * 0.43}s` }} x={x - 1.6} y={y} width="3.2" height="4" fill="var(--ny-hero-window)" />)}
    <path d={`M0 ${HERO_BASE - 1}H${W}`} stroke={ny.gold} strokeWidth="1.2" opacity=".5" />
  </svg>
}

