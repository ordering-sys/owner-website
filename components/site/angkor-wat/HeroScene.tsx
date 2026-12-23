'use client'

import { useRef, type CSSProperties } from 'react'
import { AngkorTemple, LilyPond } from '@/components/site/angkor-wat/AngkorArt'
import { useHeroSceneMotion } from '@/components/site/seasonal/useHeroSceneMotion'

/*
 * "Golden Stone" hero for Angkor Wat: the temple stands large in the open middle of the hero,
 * behind the headline and the photo, softened so the text stays readable, with the sun rising
 * behind its central tower and its towers mirrored in the pool below among hand-drawn water
 * lilies. It rises gently out of the water on load and tilts a few degrees with the mouse; a
 * band of golden light passes slowly over the stone and a few gold motes drift up. All motion
 * is composited transform/opacity (no extra files); pauses off screen; still for visitors who
 * prefer reduced motion.
 */

const motes = [[14, 26, -3], [30, 32, -14], [47, 28, -8], [63, 34, -20], [78, 30, -11], [90, 36, -25]]
const depth = (value: number) => ({ '--depth': value }) as CSSProperties

export function AngkorHeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null)
  useHeroSceneMotion(sceneRef)

  return <div ref={sceneRef} className="aw-hero" aria-hidden="true">
    <div className="aw-motes">
      {motes.map(([left, rise, delaySeconds]) => <span key={left} className="aw-mote" style={{ left: `${left}%`, '--rise': `${rise}s`, '--delay': `${delaySeconds}s` } as CSSProperties} />)}
    </div>
    <div className="aw-horizon">
      <span className="aw-sun" />
      <div className="aw-layer" style={depth(6)}>
        <span className="aw-hero-temple aw-gilded"><AngkorTemple className="size-full" /></span>
      </div>
      <span className="aw-light-sweep" />
    </div>
    <div className="aw-pool">
      <span className="aw-hero-reflection aw-gilded"><AngkorTemple className="size-full" /></span>
      <span className="aw-pool-shine" />
      <span className="aw-pool-lilies"><LilyPond className="size-full" /></span>
    </div>
  </div>
}
