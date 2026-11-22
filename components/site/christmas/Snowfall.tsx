import type { CSSProperties } from 'react'
import { ChristmasSnowflake, ChristmasSnowflakeFern, ChristmasSnowflakeRound } from '@/components/site/christmas/ChristmasArt'

/*
 * Christmas snowfall with three depth layers:
 *   far  — small, soft and slow (plus a CSS "snow dust" sheet behind everything)
 *   mid  — the main flakes
 *   near — large, crisp, faster, with a faint glow
 * 24 flakes on desktop; phones show only the first 10 (see christmas.css), so the
 * first 10 entries mix all three depths. Fixed values (no Math.random) keep the
 * server and client render identical. Reduced motion rests each flake at --still-y.
 */
type Depth = 'far' | 'mid' | 'near'
type Flake = { left: number; size: number; fall: number; delay: number; sway: number; dx: number; opacity: number; still: number; kind: 0 | 1 | 2; depth: Depth }

const flakes: Flake[] = [
  { left: 5, size: 20, fall: 9.5, delay: -2, sway: 4.2, dx: 16, opacity: 0.85, still: 12, kind: 0, depth: 'near' },
  { left: 16, size: 9, fall: 16, delay: -9, sway: 5.4, dx: 8, opacity: 0.5, still: 46, kind: 1, depth: 'far' },
  { left: 27, size: 15, fall: 12, delay: -5, sway: 3.8, dx: 14, opacity: 0.75, still: 78, kind: 2, depth: 'mid' },
  { left: 38, size: 8, fall: 17, delay: -1, sway: 4.8, dx: 7, opacity: 0.45, still: 30, kind: 0, depth: 'far' },
  { left: 50, size: 24, fall: 8.5, delay: -7, sway: 4.4, dx: 18, opacity: 0.88, still: 62, kind: 1, depth: 'near' },
  { left: 61, size: 14, fall: 12.5, delay: -12, sway: 5.8, dx: 12, opacity: 0.7, still: 18, kind: 2, depth: 'mid' },
  { left: 72, size: 9, fall: 16.5, delay: -4, sway: 4.1, dx: 8, opacity: 0.5, still: 88, kind: 0, depth: 'far' },
  { left: 83, size: 16, fall: 11.5, delay: -10, sway: 5.2, dx: 13, opacity: 0.72, still: 40, kind: 1, depth: 'mid' },
  { left: 92, size: 22, fall: 9, delay: -6, sway: 3.9, dx: 17, opacity: 0.85, still: 70, kind: 2, depth: 'near' },
  { left: 44, size: 13, fall: 13, delay: -14, sway: 6, dx: 11, opacity: 0.68, still: 54, kind: 0, depth: 'mid' },
  { left: 10, size: 8, fall: 17.5, delay: -11, sway: 4.6, dx: 7, opacity: 0.42, still: 84, kind: 2, depth: 'far' },
  { left: 21, size: 15, fall: 11, delay: -3, sway: 3.6, dx: 14, opacity: 0.74, still: 24, kind: 1, depth: 'mid' },
  { left: 33, size: 7, fall: 18, delay: -8, sway: 5.6, dx: 6, opacity: 0.4, still: 58, kind: 0, depth: 'far' },
  { left: 56, size: 14, fall: 12, delay: -13, sway: 4.5, dx: 12, opacity: 0.7, still: 8, kind: 2, depth: 'mid' },
  { left: 66, size: 26, fall: 8, delay: -2.5, sway: 3.7, dx: 19, opacity: 0.86, still: 50, kind: 0, depth: 'near' },
  { left: 77, size: 8, fall: 16, delay: -6.5, sway: 5.3, dx: 7, opacity: 0.45, still: 92, kind: 1, depth: 'far' },
  { left: 88, size: 13, fall: 13, delay: -15, sway: 4.3, dx: 11, opacity: 0.66, still: 34, kind: 0, depth: 'mid' },
  { left: 97, size: 9, fall: 17, delay: -4.5, sway: 6, dx: 8, opacity: 0.42, still: 66, kind: 2, depth: 'far' },
  { left: 2, size: 14, fall: 12.5, delay: -7.5, sway: 5, dx: 12, opacity: 0.7, still: 38, kind: 1, depth: 'mid' },
  { left: 47, size: 20, fall: 9.5, delay: -12.5, sway: 4, dx: 16, opacity: 0.82, still: 96, kind: 2, depth: 'near' },
  { left: 69, size: 8, fall: 17, delay: -1.5, sway: 5.9, dx: 7, opacity: 0.42, still: 14, kind: 1, depth: 'far' },
  { left: 80, size: 15, fall: 11.5, delay: -9.5, sway: 3.8, dx: 14, opacity: 0.74, still: 74, kind: 0, depth: 'mid' },
  { left: 29, size: 21, fall: 9, delay: -14.5, sway: 4.9, dx: 17, opacity: 0.84, still: 4, kind: 2, depth: 'near' },
  { left: 58, size: 9, fall: 16.5, delay: -5.5, sway: 5.5, dx: 8, opacity: 0.45, still: 82, kind: 1, depth: 'far' },
]

const flakeArt = [ChristmasSnowflake, ChristmasSnowflakeRound, ChristmasSnowflakeFern]

export function Snowfall() {
  return <div className="xmas-snowfall" aria-hidden="true">
    <span className="xmas-snow-dust" />
    {flakes.map((flake, index) => {
      const Art = flakeArt[flake.kind]
      const style = {
        left: `${flake.left}%`,
        width: flake.size,
        height: flake.size,
        '--fall': `${flake.fall}s`,
        '--delay': `${flake.delay}s`,
        '--o': flake.opacity,
        '--still-y': `${flake.still}vh`,
      } as CSSProperties
      return <span key={index} className={`xmas-flake is-${flake.depth}`} style={style}>
        <span className="xmas-flake-sway" style={{ '--sway': `${flake.sway}s`, '--dx': `${flake.dx}px` } as CSSProperties}><Art className="size-full" /></span>
      </span>
    })}
  </div>
}
