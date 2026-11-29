import type { CSSProperties } from 'react'
import { ny } from '@/components/site/new-year/NewYearArt'

/*
 * Art Deco pieces for the New Year "Midnight Gala" style: geometric gold fans,
 * dividers, tassel pendants and rising champagne bubbles.
 *
 * Mostly static line art on purpose: crisp gold geometry carries the style, and the few
 * moving parts are HTML elements animated with transform/opacity (composited, cheap on
 * low-end phones). Deterministic markup; decorative only (aria-hidden).
 */

const r1 = (value: number) => Math.round(value * 10) / 10

/** A quarter-circle deco fan for the top-right corner of the hero: rays, arcs and studs. */
export function DecoCornerFan({ className = '' }: { className?: string }) {
  const rays = Array.from({ length: 13 }, (_, i) => {
    const a = (Math.PI / 2) * (i / 12) + Math.PI / 2 // fan opens down-left from the corner
    return { x: r1(200 + Math.cos(a) * 190), y: r1(0 + Math.sin(a) * 190), mx: r1(200 + Math.cos(a) * 70), my: r1(Math.sin(a) * 70) }
  })
  return <svg viewBox="0 0 200 200" className={`ny-deco-fan ${className}`} aria-hidden="true" focusable="false">
    <g fill="none" stroke={ny.gold} strokeLinecap="round">
      {[60, 96, 132, 168].map((radius, i) => <path key={radius} d={`M${200 - radius} 0A${radius} ${radius} 0 0 0 200 ${radius}`} strokeWidth={i === 3 ? 1.6 : 1} opacity={i === 3 ? 0.9 : 0.55} />)}
      {rays.map(({ x, y, mx, my }, i) => <path key={i} d={`M${mx} ${my}L${x} ${y}`} strokeWidth={i % 3 ? 0.7 : 1.3} opacity={i % 3 ? 0.45 : 0.85} />)}
    </g>
    {rays.filter((_, i) => i % 3 === 0).map(({ x, y }, i) => <rect key={i} x={x - 3} y={y - 3} width="6" height="6" fill={ny.gold} transform={`rotate(45 ${x} ${y})`} />)}
    <path d="M200 0H156A44 44 0 0 0 200 44Z" fill={ny.gold} opacity=".2" />
    <path d="M200 0H170A30 30 0 0 0 200 30Z" fill={ny.gold} opacity=".85" />
  </svg>
}

/** Section divider: a gold line with fan motifs and a centre diamond. */
export function DecoDivider({ className = '' }: { className?: string }) {
  const fans = [200, 400, 800, 1000]
  return <svg viewBox="0 0 1200 28" preserveAspectRatio="xMidYMid slice" className={`ny-deco-divider ${className}`} aria-hidden="true" focusable="false">
    <path d="M0 14H560M640 14H1200" stroke={ny.gold} strokeWidth="1" opacity=".7" />
    <path d="M0 18H560M640 18H1200" stroke={ny.gold} strokeWidth=".6" opacity=".4" />
    {fans.map(x => <g key={x} transform={`translate(${x} 14)`} fill="none" stroke={ny.gold} strokeWidth="1">
      <path d="M-14 0A14 14 0 0 1 14 0" /><path d="M-9 0A9 9 0 0 1 9 0" /><path d="M0 0V-14M-7 0L-10 -10M7 0L10 -10" />
    </g>)}
    <g transform="translate(600 14)">
      <path d="M0 -12L12 0L0 12L-12 0Z" fill="none" stroke={ny.gold} strokeWidth="1.4" />
      <path d="M0 -6L6 0L0 6L-6 0Z" fill={ny.gold} />
      <path d="M-40 0H-20M20 0H40" stroke={ny.gold} strokeWidth="1.4" />
    </g>
  </svg>
}

/** A gold tassel pendant on a thread, swinging gently (the swing is on the HTML wrapper). */
export function DecoPendant({ size, length, delaySeconds = 0, style }: { size: string; length: string; delaySeconds?: number; style?: CSSProperties }) {
  return <span className="ny-pendant" style={{ ...style, '--size': size, '--len': length, animationDelay: `${delaySeconds}s` } as CSSProperties}>
    <span className="ny-pendant-thread" />
    <svg viewBox="0 0 24 44" className="ny-pendant-body" focusable="false">
      <path d="M12 0L22 12L12 24L2 12Z" fill={ny.gold} />
      <path d="M12 0L22 12L12 12Z" fill="#fff1c2" opacity=".7" />
      <path d="M12 24L2 12L12 12Z" fill="#9a6b17" opacity=".55" />
      <path d="M8 26H16L15 30H9Z" fill={ny.gold} />
      <path d="M9 30L7 44M11 30L10.5 44M13 30L13.5 44M15 30L17 44" stroke={ny.gold} strokeWidth="1.1" strokeLinecap="round" />
    </svg>
  </span>
}

/* ── Atmosphere: rising champagne bubbles and a few gold flecks ── */

const bubbles = Array.from({ length: 22 }, (_, i) => {
  const seed = ((i * 7919) % 97) / 97 // a fixed 0..1 spread, the same on every render
  const fleck = i % 5 === 4
  return {
    fleck,
    style: {
      left: `${r1(((i * 41) % 100) + seed * 3)}%`,
      '--rise': `${(10 + seed * 10).toFixed(1)}s`,
      '--delay': `${(-seed * 20 - i * 0.4).toFixed(1)}s`,
      '--size': `${fleck ? 5 : Math.round(6 + ((i * 13) % 14))}px`,
      '--wobble': `${Math.round(((i * 23) % 24) - 12)}px`,
      '--still-y': `${10 + ((i * 47) % 80)}vh`,
    } as CSSProperties,
  }
})

export function ChampagneBubbles() {
  return <div className="ny-bubbles" aria-hidden="true">
    {bubbles.map(({ fleck, style }, i) => <span key={i} className={`ny-bubble-rise ${fleck ? 'is-fleck' : ''}`} style={style} />)}
  </div>
}
