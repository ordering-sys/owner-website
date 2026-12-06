'use client'

import { useRef, type CSSProperties, type ComponentType } from 'react'
import { GlassCube, GlassOrb, GlassPill, GlassPrism, GlassRing, GlassSparkle, type GlassHue } from '@/components/site/glass-3d/GlassArt'
import { useHeroSceneMotion } from '@/components/site/seasonal/useHeroSceneMotion'

/*
 * "Crystal Light" hero for Glass 3D: soft aurora light behind everything, a glass grid floor
 * gliding slowly towards the viewer, and translucent glass shapes (an orb, a ring, a cube, a
 * prism, a capsule, sparkles) floating at different depths around the headline and the photo.
 * Each shape bobs and turns a little on its own beat and shifts with the mouse by its depth
 * (--mx/--my from useHeroSceneMotion), which gives real parallax. All motion is composited
 * transform/opacity, no image files; pauses off screen; still for reduced motion. On phones
 * only the larger shapes stay (app/glass-3d.css).
 */

type Shape = {
  Art: ComponentType<{ className?: string; hue?: GlassHue }>
  hue: GlassHue
  /** Position and size in the hero (CSS values). */
  place: CSSProperties
  /** Parallax strength: nearer shapes move more. */
  depth: number
  /** Float loop length and offset, so no two shapes move together. */
  float: number
  delay: number
  /** Hidden on small screens. */
  minor?: boolean
  /** Name used by the phone layout to move or hide it. */
  name?: string
}

const shapes: Shape[] = [
  { name: 'orb', Art: GlassOrb, hue: 'violet', place: { right: '6%', top: '9%', width: 'clamp(120px, calc(13 * var(--vw)), 220px)' }, depth: 10, float: 11, delay: -2 },
  { name: 'ring', Art: GlassRing, hue: 'cyan', place: { left: '-3%', bottom: '7%', width: 'clamp(130px, calc(14 * var(--vw)), 240px)' }, depth: 16, float: 13, delay: -6 },
  { name: 'cube', Art: GlassCube, hue: 'violet', place: { left: '41%', top: '8%', width: 'clamp(54px, calc(5.2 * var(--vw)), 92px)' }, depth: 6, float: 9, delay: -1 },
  { name: 'prism', Art: GlassPrism, hue: 'pink', place: { right: '3%', bottom: '14%', width: 'clamp(70px, calc(7 * var(--vw)), 120px)' }, depth: 14, float: 12, delay: -4 },
  { Art: GlassPill, hue: 'amber', place: { left: '44%', bottom: '9%', width: 'clamp(90px, calc(8.5 * var(--vw)), 150px)' }, depth: 20, float: 10, delay: -7, minor: true },
  { Art: GlassOrb, hue: 'pink', place: { left: '30%', top: '20%', width: 'clamp(26px, calc(2.6 * var(--vw)), 46px)' }, depth: 4, float: 8, delay: -3, minor: true },
  { Art: GlassOrb, hue: 'cyan', place: { right: '30%', bottom: '24%', width: 'clamp(30px, calc(3 * var(--vw)), 52px)' }, depth: 22, float: 9, delay: -5, minor: true },
  { Art: GlassSparkle, hue: 'violet', place: { left: '8%', top: '14%', width: 'clamp(18px, calc(1.8 * var(--vw)), 30px)' }, depth: 3, float: 7, delay: -2, minor: true },
  { Art: GlassSparkle, hue: 'cyan', place: { right: '22%', top: '6%', width: 'clamp(14px, calc(1.4 * var(--vw)), 24px)' }, depth: 5, float: 6, delay: -4, minor: true },
]

export function GlassHeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null)
  useHeroSceneMotion(sceneRef)

  return <div ref={sceneRef} className="g3-hero" aria-hidden="true">
    <div className="g3-aurora">
      <span className="g3-blob is-violet" />
      <span className="g3-blob is-cyan" />
      <span className="g3-blob is-pink" />
    </div>
    <div className="g3-floor"><span className="g3-floor-grid" /></div>
    {shapes.map(({ Art, hue, place, depth, float, delay, minor, name }, i) => <span
      key={i}
      className={`g3-shape${minor ? ' is-minor' : ''}${name ? ` is-${name}` : ''}`}
      style={{ ...place, '--depth': depth } as CSSProperties}
    >
      <span className="g3-shape-float" style={{ '--float': `${float}s`, '--delay': `${delay}s` } as CSSProperties}><Art hue={hue} /></span>
    </span>)}
  </div>
}
