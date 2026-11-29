'use client'

import { useRef, type CSSProperties } from 'react'
import { HeroTemple, LotusLamp } from '@/components/site/pchum-ben/PchumArt'
import { useHeroSceneMotion } from '@/components/site/seasonal/useHeroSceneMotion'

/*
 * "Lotus & Candlelight" hero for Pchum Ben: the pagoda among sugar palms against a soft gold
 * dusk, standing on the far bank of a still pond. Its lit doorways shimmer on the water, lotus
 * pads float, lotus lamps drift very slowly and a few candle lights rise gently. Calm by design: every loop is 6 seconds or slower, and all motion is
 * HTML layers animated with transform/opacity. Pauses off screen; the pagoda drifts a little
 * with the mouse on desktop.
 */

const lights = [[18, 22, -2], [34, 28, -11], [52, 25, -6], [66, 30, -17], [80, 26, -9]]
const depth = (value: number) => ({ '--depth': value }) as CSSProperties

export function PchumHeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null)
  useHeroSceneMotion(sceneRef)

  return <div ref={sceneRef} className="pb-hero" aria-hidden="true">
    <span className="pb-dusk-glow" />
    <div className="pb-layer" style={depth(8)}>
      <span className="pb-hero-pagoda"><HeroTemple className="size-full" /></span>
    </div>
    <div className="pb-hero-lights">
      {lights.map(([left, rise, delaySeconds]) => <span key={left} className="pb-rising-light" style={{ left: `${left}%`, '--rise': `${rise}s`, '--delay': `${delaySeconds}s` } as CSSProperties} />)}
    </div>
    <div className="pb-pond">
      <span className="pb-pond-shine" />
      <span className="pb-temple-reflection" />
      {[[38, 18], [55, 52], [74, 30], [93, 46]].map(([left, bottom]) => <span key={left} className="pb-pond-pad" style={{ left: `${left}%`, bottom: `${bottom}%` }} />)}
      <LotusLamp className="pb-pond-lamp is-a" />
      <LotusLamp className="pb-pond-lamp is-b" delaySeconds={-1.8} />
      <LotusLamp className="pb-pond-lamp is-c" delaySeconds={-3.1} />
    </div>
  </div>
}
