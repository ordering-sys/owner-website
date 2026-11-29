'use client'

import { useRef, type CSSProperties } from 'react'
import { AngkorSunrise, SampeahKids, SandStupa, StarCharm } from '@/components/site/khmer-new-year/SongkranArt'
import { useHeroSceneMotion } from '@/components/site/seasonal/useHeroSceneMotion'

/*
 * "Angkor Sunrise" hero for Khmer New Year. Light mode is New Year's day (the sun rising, white
 * clouds drifting); dark mode is New Year's night (a crescent moon and twinkling stars, Angkor lit
 * from below, the star lanterns glowing). Both share:
 * - paper star lanterns (ផ្កាយ) hanging from the top edge, swaying on their cords;
 * - the sun rising behind the central tower of Angkor Wat, its rays turning slowly, the temple
 *   mirrored in a shimmering pool;
 * - a sand stupa (ភ្នំខ្សាច់) dressed with strings of little flags in the corner, and two
 *   children beside it greeting the New Year with a sampeah;
 * - drops of blessing water sparkling over the pool.
 * Every moving part is an HTML layer animated with transform/opacity (composited), so the
 * scene stays smooth on phones; layers drift with the mouse on desktop. Everything pauses
 * while the hero is off screen.
 */

/* left / cord length / colour turn; phone: where it hangs on a phone (clear of the greeting), or hidden. */
const stars = [
  { left: 48, len: 18, hue: 0, delay: 0, phone: null },
  { left: 62, len: 52, hue: 2, delay: -1.7, phone: 78 },
  { left: 77, len: 12, hue: 1, delay: -0.6, phone: null },
  { left: 91, len: 40, hue: 3, delay: -2.4, phone: 93 },
]

/* Night sky: twinkling stars (left %, top %, twinkle s, delay s). Day sky: clouds (top %, size, speed s, delay s). */
const nightStars = [[8, 12, 3.2, 0], [22, 6, 4.1, -1.3], [34, 18, 3.6, -2.2], [41, 8, 4.4, -0.7], [55, 22, 3.1, -1.9], [70, 6, 3.9, -2.8], [84, 16, 4.6, -0.4], [96, 9, 3.4, -1.5], [16, 28, 4.2, -3.1], [62, 30, 3.7, -0.9]]
const clouds = [[10, 1, 95, 0], [22, 0.7, 120, -48], [6, 0.85, 105, -80]]

const sparkles = [[58, 0, 2.6], [66, -0.9, 3.1], [74, -1.7, 2.8], [82, -0.4, 3.4], [90, -2.2, 2.9]]

const vars = (values: Record<string, string | number>) => values as CSSProperties

export function SongkranHeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null)
  // Pauses the scene off screen and drives the mouse parallax (--mx / --my).
  useHeroSceneMotion(sceneRef)

  return <div ref={sceneRef} className="kny-hero" aria-hidden="true">
    <div className="kny-layer kny-night-only" style={vars({ '--depth': 3 })}>
      {nightStars.map(([left, top, twinkle, d]) => <span key={`${left}-${top}`} className="kny-night-star" style={vars({ left: `${left}%`, top: `${top}%`, '--twinkle': `${twinkle}s`, animationDelay: `${d}s` })} />)}
      <span className="kny-moon" />
    </div>
    <div className="kny-day-only kny-clouds">
      {clouds.map(([top, size, speed, d]) => <span key={top} className="kny-cloud" style={vars({ top: `${top}%`, '--s': size, animationDuration: `${speed}s`, animationDelay: `${d}s` })} />)}
    </div>
    <div className="kny-layer" style={vars({ '--depth': 6 })}>
      <span className="kny-rays" />
    </div>
    <div className="kny-layer" style={vars({ '--depth': 10 })}>
      {stars.map(({ left, len, hue, delay, phone }) => <span key={left} className={`kny-hero-star${phone === null ? ' is-wide-only' : ''}`} style={vars({ '--left': `${left}%`, '--left-phone': `${phone ?? left}%` })}>
        <StarCharm length={`${len}px`} delaySeconds={delay} hue={hue} />
      </span>)}
    </div>
    <div className="kny-layer" style={vars({ '--depth': 12 })}>
      <span className="kny-temple"><AngkorSunrise className="size-full" /></span>
      <span className="kny-shimmer" />
      {sparkles.map(([left, d, t]) => <span key={left} className="kny-sparkle" style={vars({ left: `${left}%`, animationDelay: `${d}s`, '--t': `${t}s` })} />)}
    </div>
    <span className="kny-hero-stupa"><SandStupa className="size-full" /></span>
    <span className="kny-hero-kids"><SampeahKids className="size-full" /></span>
  </div>
}
