'use client'

import { useRef, type CSSProperties } from 'react'
import { DragonBoat, MoonRabbit, Prateep } from '@/components/site/water-festival/WaterArt'
import { LotusKrathong } from '@/components/site/water-festival/Scenes'
import { useHeroSceneMotion } from '@/components/site/seasonal/useHeroSceneMotion'

/*
 * "River of Lights" hero for the Water Festival:
 * - the full moon of the moon salute (with the rabbit of the legend) in the top-right corner,
 *   its reflection shimmering on the water;
 * - a river along the bottom: flowing wave bands, two illuminated floats (ប្រទីប) bobbing,
 *   small candle boats drifting, and two racing boats (ទូក ង) in rival colours dueling across
 *   the river, the lead changing hands, each crew paddling and surging with every stroke;
 * - twinkling stars.
 * Every moving part is an HTML layer animated with transform/opacity (composited), so the
 * scene stays smooth on phones; the moon and stars drift with the mouse on desktop.
 * Everything pauses while the hero is off screen.
 */

const stars = [[48, 8, 3.4, -0.4], [58, 22, 4.2, -2.1], [36, 5, 3.8, -1.2], [66, 12, 4.6, -3.4], [30, 18, 3.1, -1.8], [74, 30, 4.4, -0.9]]

const depth = (value: number) => ({ '--depth': value }) as CSSProperties

export function WaterHeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null)
  // Pauses the scene off screen and drives the mouse parallax (--mx / --my).
  useHeroSceneMotion(sceneRef)

  return <div ref={sceneRef} className="wf-hero" aria-hidden="true">
    <div className="wf-layer wf-hero-sky" style={depth(10)}>
      {stars.map(([left, top, twinkle, delaySeconds]) => <span key={left} className="wf-star" style={{ left: `${left}%`, top: `${top}%`, '--twinkle': `${twinkle}s`, '--twinkle-delay': `${delaySeconds}s` } as CSSProperties} />)}
    </div>
    <div className="wf-layer wf-hero-moon" style={depth(18)}>
      <MoonRabbit className="size-full" />
    </div>

    <div className="wf-river">
      <span className="wf-moon-path" />
      <span className="wf-wave is-far" />
      <span className="wf-boat-lane"><span className="wf-boat-run is-far"><span className="wf-boat-bob"><DragonBoat className="size-full" team={1} /></span></span></span>
      <span className="wf-wave is-mid" />
      <span className="wf-float is-a"><Prateep className="size-full" /></span>
      <span className="wf-float is-b"><Prateep className="size-full" hue={1} /></span>
      <span className="wf-candle is-a"><LotusKrathong className="size-full" /></span>
      <span className="wf-candle is-b"><LotusKrathong className="size-full" /></span>
      <span className="wf-boat-lane"><span className="wf-boat-run is-near"><span className="wf-boat-bob"><DragonBoat className="size-full" /></span></span></span>
      <span className="wf-wave is-near" />
    </div>
  </div>
}
