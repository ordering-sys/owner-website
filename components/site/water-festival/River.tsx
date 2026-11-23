import type { CSSProperties } from 'react'
import { DragonBoat, Prateep, wf } from '@/components/site/water-festival/WaterArt'

/*
 * Footer scene: the riverfront at night. A far shore with pagoda roofs (SVG, static), and
 * HTML layers on top for what moves: illuminated floats that light up as the scene comes
 * into view, a dragon boat crossing, and flowing water. SeasonalScrollEffects marks the
 * scene [data-lit] while it is on screen and sets --p for gentle parallax.
 * Deterministic markup; decorative only.
 */

const W = 1800
const H = 170

const jitter = (seed: number) => {
  const value = Math.sin(seed * 63.7) * 43758.5453
  return value - Math.floor(value)
}

/** One Khmer roof: two steep tiers with upturned (chovea) tips above a wall line at y = base - 10. */
function roof(x: number, base: number, w: number, h: number) {
  const eave = base - 10
  const lower = `M${x - 6} ${eave}L${x + w / 2} ${eave - h}L${x + w + 6} ${eave}Z`
  const upper = `M${x + w * 0.24} ${eave - h * 0.45}L${x + w / 2} ${eave - h * 1.35}L${x + w * 0.76} ${eave - h * 0.45}Z`
  const tips = `M${x - 6} ${eave}L${x - 11} ${eave - 7}L${x - 2} ${eave - 3}ZM${x + w + 6} ${eave}L${x + w + 11} ${eave - 7}L${x + w + 2} ${eave - 3}Z`
  return lower + upper + tips
}

const shore = (() => {
  let d = ''
  let x = -20
  let i = 0
  while (x < W) {
    const w = 60 + Math.round(jitter(i) * 70)
    const h = 22 + Math.round(jitter(i + 9) * 30)
    if (jitter(i + 3) > 0.45) d += roof(x, 112, w, h) + `M${x} 112V${112 - 10}H${x + w}V112Z`
    else d += `M${x} 112V${112 - h * 0.6}H${x + w}V112Z`
    x += w + 10 + Math.round(jitter(i + 5) * 30)
    i++
  }
  return d
})()

const floats = [
  { left: 12, hue: 0, delay: 0 }, { left: 34, hue: 1, delay: 0.4 }, { left: 58, hue: 2, delay: 0.8 }, { left: 80, hue: 0, delay: 1.2 },
]

export function RiverFront({ className = '' }: { className?: string }) {
  return <div className={`wf-riverfront ${className}`} data-scroll-scene="" aria-hidden="true">
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="wf-riverfront-art" focusable="false">
      <g className="wf-shore">
        <path d={shore} fill="var(--wf-shore)" />
        {Array.from({ length: 40 }, (_, i) => <circle key={i} cx={20 + i * 45 + jitter(i + 40) * 20} cy={100 + jitter(i + 50) * 8} r="1.6" fill={i % 3 ? wf.goldLight : wf.lantern} opacity=".85" />)}
      </g>
      <rect x="0" y="112" width={W} height={H - 112} fill="var(--wf-water)" />
      <path d={`M0 118${Array.from({ length: 30 }, (_, i) => `Q${i * 60 + 30} ${i % 2 ? 114 : 122} ${(i + 1) * 60} 118`).join('')}`} fill="none" stroke={wf.teal} strokeWidth="1.2" opacity=".5" />
    </svg>
    <div className="wf-riverfront-layer">
      {floats.map(({ left, hue, delay }) => <span key={left} className="wf-front-float" style={{ left: `${left}%`, '--d': `${delay}s` } as CSSProperties}><Prateep className="size-full" hue={hue} /></span>)}
      <span className="wf-front-lane"><span className="wf-front-boat"><DragonBoat className="size-full" crew={10} /></span></span>
      <span className="wf-front-water" />
    </div>
  </div>
}
