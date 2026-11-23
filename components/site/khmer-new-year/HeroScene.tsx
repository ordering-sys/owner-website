'use client'

import { useRef, type CSSProperties } from 'react'
import { AngkorSunrise, ChhoungBall, SandStupa } from '@/components/site/khmer-new-year/SongkranArt'
import { useHeroSceneMotion } from '@/components/site/seasonal/useHeroSceneMotion'

/*
 * "Angkor Sunrise" hero for Khmer New Year:
 * - the sun rising behind the central tower of Angkor Wat, its rays turning slowly, the temple
 *   mirrored in a shimmering pool;
 * - two chhoung balls (ឈូង) tossed back and forth in high arcs, as in the New Year game;
 * - a sand stupa (ភ្នំខ្សាច់) with little Buddhist flags in the corner;
 * - drops of blessing water sparkling over the pool.
 * Every moving part is an HTML layer animated with transform/opacity (composited), so the
 * scene stays smooth on phones; layers drift with the mouse on desktop. Everything pauses
 * while the hero is off screen.
 */

const sparkles = [[58, 0, 2.6], [66, -0.9, 3.1], [74, -1.7, 2.8], [82, -0.4, 3.4], [90, -2.2, 2.9]]

const vars = (values: Record<string, string | number>) => values as CSSProperties

export function SongkranHeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null)
  // Pauses the scene off screen and drives the mouse parallax (--mx / --my).
  useHeroSceneMotion(sceneRef)

  return <div ref={sceneRef} className="kny-hero" aria-hidden="true">
    <div className="kny-layer" style={vars({ '--depth': 6 })}>
      <span className="kny-rays" />
    </div>
    <div className="kny-layer" style={vars({ '--depth': 12 })}>
      <span className="kny-temple"><AngkorSunrise className="size-full" /></span>
      <span className="kny-shimmer" />
      {sparkles.map(([left, d, t]) => <span key={left} className="kny-sparkle" style={vars({ left: `${left}%`, animationDelay: `${d}s`, '--t': `${t}s` })} />)}
    </div>
    <span className="kny-hero-stupa"><SandStupa className="size-full" /></span>
    {/* Two players' throws: one outward, one coming back, crossing high over the pool. */}
    <span className="kny-toss is-a"><span className="kny-arc"><span className="kny-spin"><ChhoungBall className="size-full" /></span></span></span>
    <span className="kny-toss is-b"><span className="kny-arc"><span className="kny-spin"><ChhoungBall className="size-full" /></span></span></span>
  </div>
}
