'use client'

import { useRef, type CSSProperties } from 'react'
import { CozyCottage, MushroomCluster, PuffyCloud, StoryButterfly, StoryGround, StoryHills, StoryMountains } from '@/components/site/wonder-cartoon/CartoonArt'
import { useHeroSceneMotion } from '@/components/site/seasonal/useHeroSceneMotion'

/*
 * "Storybook World" hero for Wonderful Cartoon: a cartoon valley seen from a winding road —
 * puffy clouds drifting across the sky, snowy peaks, hills of round trees and little pagodas,
 * the road with flowers along both sides, a cozy cottage at the left and spotted mushrooms at
 * the right, with butterflies about. In dark mode the same valley is an enchanted night: a moon
 * instead of the sun, twinkling stars, glowing windows and mushrooms, fireflies.
 *
 * Each layer shifts with the mouse by its depth (--mx/--my from useHeroSceneMotion), so the
 * valley has real parallax. All motion is composited transform/opacity, no image files;
 * pauses off screen; still for reduced motion.
 */

const depth = (value: number) => ({ '--depth': value }) as CSSProperties
const clouds = [
  { top: '8%', width: 'clamp(140px, calc(16 * var(--vw)), 280px)', drift: 70, delay: -10 },
  { top: '20%', width: 'clamp(100px, calc(11 * var(--vw)), 200px)', drift: 90, delay: -48 },
  { top: '4%', width: 'clamp(90px, calc(9 * var(--vw)), 170px)', drift: 110, delay: -80 },
]
const butterflies: { place: CSSProperties; delay: number; size: number }[] = [
  { place: { left: '30%', bottom: '30%' }, delay: -1, size: 34 },
  { place: { right: '24%', bottom: '38%' }, delay: -3.4, size: 28 },
  { place: { left: '52%', bottom: '22%' }, delay: -5.6, size: 24 },
]
const fireflies = [[12, 40], [22, 26], [35, 48], [48, 34], [60, 44], [70, 28], [82, 46], [90, 32]]

export function CartoonHeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null)
  useHeroSceneMotion(sceneRef)

  return <div ref={sceneRef} className="wc-hero" aria-hidden="true">
    <span className="wc-stars" />
    <span className="wc-sky-glow" />
    <span className="wc-sun-rays" />
    <span className="wc-sun" />
    {clouds.map(({ top, width, drift, delay }, i) => <span key={i} className="wc-cloud" style={{ top, width, '--drift': `${drift}s`, '--delay': `${delay}s` } as CSSProperties}><PuffyCloud /></span>)}
    <div className="wc-layer wc-layer-mountains" style={depth(3)}><StoryMountains className="size-full" /></div>
    <div className="wc-layer wc-layer-hills" style={depth(7)}><StoryHills className="size-full" /></div>
    <div className="wc-layer wc-layer-ground" style={depth(12)}><StoryGround className="size-full" /></div>
    <div className="wc-layer wc-layer-front" style={depth(18)}>
      <span className="wc-hero-cottage"><CozyCottage /></span>
      <span className="wc-hero-mushrooms"><MushroomCluster /></span>
    </div>
    {fireflies.map(([left, bottom], i) => <span key={left} className="wc-firefly" style={{ left: `${left}%`, bottom: `${bottom}%`, '--delay': `${-i * 0.9}s` } as CSSProperties} />)}
    {butterflies.map(({ delay, size, place }, i) => <span key={i} className="wc-butterfly" style={{ ...place, width: size, '--delay': `${delay}s` } as CSSProperties}><StoryButterfly /></span>)}
  </div>
}
