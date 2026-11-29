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
const nearTowers = towers(97, 70, 30, 76, 34).filter(t => t.x < 1180 || t.x > 1420) // room for the Ferris wheel
const stars = Array.from({ length: 36 }, (_, i) => ({ x: r1(20 + i * 50 + jitter(i + 300) * 30), y: r1(6 + jitter(i + 310) * 50), r: r1(0.7 + jitter(i + 320) * 1.1) }))
// Burst centres sit low enough that the full sphere (radius ≈ 75 × size) stays inside the scene.
const bursts: { x: number; y: number; colour: number; size: number; kind: FireworkKind; delay: number }[] = [
  { x: 260, y: 62, colour: 0, size: 0.7, kind: 'peony', delay: 0.4 },
  { x: 640, y: 56, colour: 1, size: 0.75, kind: 'willow', delay: 1.6 },
  { x: 980, y: 66, colour: 2, size: 0.62, kind: 'ring', delay: 2.7 },
  { x: 1520, y: 58, colour: 3, size: 0.72, kind: 'peony', delay: 0.9 },
  { x: 1700, y: 70, colour: 4, size: 0.6, kind: 'willow', delay: 3.4 },
]

function Windows({ tower, index }: { tower: Tower; index: number }) {
  const cols = Math.max(2, Math.floor((tower.w - 8) / 9))
  const rows = Math.max(2, Math.floor((tower.h - 12) / 12))
  const cells = []
  for (let row = 0; row < rows; row++) for (let col = 0; col < cols; col++) {
    const seed = index * 31 + row * 7 + col
    if (jitter(seed) < 0.42) continue
    cells.push(<rect
      key={`${row}-${col}`}
      className="ny-city-window"
      style={{ '--d': `${r1((index * 0.07 + row * 0.05) % 2.4)}s` } as CSSProperties}
      x={tower.x + 5 + col * 9}
      y={GROUND - tower.h + 8 + row * 12}
      width="4.5"
      height="6"
      fill={jitter(seed + 1) > 0.8 ? '#ffd1e0' : '#ffe2a3'}
    />)
  }
  return <>{cells}</>
}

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
      {farTowers.map(t => <rect key={t.x} x={t.x} y={GROUND - t.h} width={t.w} height={t.h} fill="var(--ny-city-far)" />)}
    </g>

    <g className="ny-city-near">
      <FerrisWheel cx={1300} cy={GROUND - 64} r={52} />
      {nearTowers.map((t, i) => <g key={t.x}>
        <rect x={t.x} y={GROUND - t.h} width={t.w} height={t.h} fill="var(--ny-city-near)" />
        {t.spire && <path d={`M${t.x + t.w / 2 - 4} ${GROUND - t.h}L${t.x + t.w / 2} ${GROUND - t.h - 22}L${t.x + t.w / 2 + 4} ${GROUND - t.h}Z`} fill="var(--ny-city-near)" />}
        {t.spire && <circle className="ny-city-beacon" style={{ animationDelay: `${-i * 0.6}s` }} cx={t.x + t.w / 2} cy={GROUND - t.h - 22} r="2.2" fill={ny.rose} />}
        <Windows tower={t} index={i} />
      </g>)}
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

const heroBack = towers(211, 90, 26, 70, 18)
const heroFront = towers(353, 80, 16, 52, 22)

/** One building outline: a stepped top, sometimes a spire or an antenna. */
function towerPath({ x, w, h, spire }: Tower, base: number, seed: number) {
  const top = base - h
  const step = jitter(seed) > 0.55 ? Math.round(w * 0.25) : 0
  let d = `M${x} ${base}V${top + 6}H${x + step}V${top}H${x + w - step}V${top + 6}H${x + w}V${base}Z`
  if (spire) d += `M${x + w / 2 - 3} ${top}L${x + w / 2} ${top - 16}L${x + w / 2 + 3} ${top}Z`
  else if (jitter(seed + 1) > 0.7) d += `M${x + w / 2 - 0.8} ${top}V${top - 10}H${x + w / 2 + 0.8}V${top}Z`
  return d
}

/** Soft two-layer skyline for the bottom of the home hero, with a few warm windows. Static. */
export function HeroSkyline({ className = '' }: { className?: string }) {
  const base = 110
  const windows = heroFront.flatMap((t, i) => jitter(i + 500) > 0.55
    ? [{ x: t.x + 4 + Math.round(jitter(i + 510) * Math.max(0, t.w - 12)), y: base - t.h + 6 + Math.round(jitter(i + 520) * Math.max(0, t.h - 16)) }]
    : [])
  return <svg viewBox={`0 0 ${W} ${base}`} preserveAspectRatio="xMidYMax slice" className={`ny-hero-skyline ${className}`} aria-hidden="true" focusable="false">
    <path d={heroBack.map((t, i) => towerPath(t, base, i + 600)).join('')} fill="var(--ny-hero-skyline)" />
    <path d={heroFront.map((t, i) => towerPath(t, base, i + 700)).join('')} fill="var(--ny-hero-skyline-front)" />
    {windows.map(({ x, y }, i) => <rect key={i} className="ny-hero-window" style={{ animationDelay: `${-i * 0.43}s` }} x={x} y={y} width="3.5" height="4.5" fill="#ffe2a3" />)}
  </svg>
}
