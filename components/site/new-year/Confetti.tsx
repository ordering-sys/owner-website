import type { CSSProperties } from 'react'
import { ny } from '@/components/site/new-year/NewYearArt'

/*
 * Site-wide confetti for the New Year template: paper pieces that fall while tumbling
 * in 3D (rotate3d) at three depths, over a fine drifting gold dust; each piece has its own
 * colour, shape, speed, drift and start offset.
 * Deterministic values, so server and client markup match. Phones show fewer pieces;
 * reduced motion leaves a still scatter (see app/new-year.css).
 */

const colours = [ny.gold, ny.rose, ny.violet, ny.teal, ny.goldLight]
const shapes = ['rect', 'strip', 'dot'] as const
// Depth: far pieces are small and soft, near ones larger and bright (mixed within the first ten).
const depths = ['far', 'mid', 'near', 'mid', 'far', 'near', 'mid', 'far', 'mid', 'near'] as const

const pieces = Array.from({ length: 26 }, (_, i) => {
  const seed = (i * 7919) % 101 / 101 // a fixed 0..1 spread, the same on every render
  return {
    left: Math.round(((i * 37) % 100) * 10) / 10,
    shape: shapes[i % shapes.length],
    depth: depths[i % depths.length],
    style: {
      '--fall': `${(9 + seed * 9).toFixed(1)}s`,
      '--delay': `${(-seed * 18 - i * 0.3).toFixed(1)}s`,
      '--spin': `${(2.2 + ((i * 13) % 10) / 4).toFixed(2)}s`,
      '--dx': `${Math.round((((i * 29) % 40) - 20))}px`,
      '--tilt-x': `${(i * 31) % 3 - 1}`,
      '--tilt-y': `${(i * 17) % 2 ? 1 : 0.4}`,
      '--colour': colours[i % colours.length],
      '--still-y': `${(10 + ((i * 47) % 80))}vh`,
    } as CSSProperties,
  }
})

export function Confetti() {
  return <div className="ny-confetti" aria-hidden="true">
    <span className="ny-confetti-dust" />
    {pieces.map(({ left, shape, depth, style }, i) => <span key={i} className={`ny-confetti-piece is-${shape} is-${depth}`} style={{ ...style, left: `${left}%` }}>
      <span className="ny-confetti-paper" />
    </span>)}
  </div>
}
