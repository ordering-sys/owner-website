'use client'

import { useRef, type CSSProperties } from 'react'
import { Firework, NewYearSparkle, YearBalloons } from '@/components/site/new-year/NewYearArt'
import { HeroSkyline } from '@/components/site/new-year/City'
import { celebrationYear } from '@/components/site/new-year/celebration'
import { useHeroSceneMotion } from '@/components/site/seasonal/useHeroSceneMotion'

/*
 * Hero decoration: fireworks rising and bursting across the sky, gold foil balloons
 * spelling the year in the top-right corner, twinkling sparkles and a soft skyline along
 * the bottom. Two depth layers drift with the mouse (desktop only); everything pauses
 * while the hero is off screen. Fireworks stay out of the text column on phones.
 */

const bursts = [
  { left: 58, top: 10, colour: 0, size: 1.1, delay: 0.2, dur: 5.4 },
  { left: 80, top: 34, colour: 1, size: 0.9, delay: 1.9, dur: 6.1 },
  { left: 92, top: 12, colour: 2, size: 0.75, delay: 3.3, dur: 5.7 },
  { left: 68, top: 46, colour: 3, size: 0.8, delay: 4.4, dur: 6.6 },
  { left: 8, top: 8, colour: 4, size: 0.7, delay: 2.6, dur: 6.3 },
]

const sparkles = [[52, 22, 3.6, -0.4], [74, 8, 4.4, -2.2], [96, 40, 3.9, -1.1], [62, 58, 4.8, -3.2], [30, 6, 3.3, -1.7], [86, 62, 4.1, -2.8]]

const depth = (value: number) => ({ '--depth': value }) as CSSProperties

export function NewYearHeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null)
  // Pauses the scene off screen and drives the mouse parallax (--mx / --my).
  useHeroSceneMotion(sceneRef)
  const year = celebrationYear(new Date())

  return <div ref={sceneRef} className="ny-hero" aria-hidden="true">
    <div className="ny-layer ny-hero-sky" style={depth(8)}>
      {bursts.map(({ left, top, colour, size, delay, dur }) => <Firework key={left} colour={colour} size={size} style={{ left: `${left}%`, top: `${top}%`, '--delay': `${delay}s`, '--dur': `${dur}s` } as CSSProperties} />)}
      {sparkles.map(([left, top, twinkle, delay]) => <span key={left} className="ny-hero-sparkle" style={{ left: `${left}%`, top: `${top}%`, '--twinkle': `${twinkle}s`, '--twinkle-delay': `${delay}s` } as CSSProperties}>
        <NewYearSparkle className="size-full" />
      </span>)}
    </div>
    <div className="ny-layer ny-hero-balloons" style={depth(18)}>
      <YearBalloons year={year} />
    </div>
    <HeroSkyline className="ny-hero-city" />
  </div>
}
