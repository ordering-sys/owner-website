'use client'

import { useRef, useSyncExternalStore, type CSSProperties } from 'react'
import { Firework, NewYearSparkle, YearBalloons, type FireworkKind } from '@/components/site/new-year/NewYearArt'
import { ChampagneTower, heroGlintStyle } from '@/components/site/new-year/HeroArt'
import { DecoCornerFan, DecoPendant } from '@/components/site/new-year/Deco'
import { HeroSkyline } from '@/components/site/new-year/City'
import { celebrationYear, isCelebrationWeek } from '@/components/site/new-year/celebration'
import { HangingStar3D, Sparkle } from '@/components/site/seasonal/Ornaments3D'
import { useHeroSceneMotion } from '@/components/site/seasonal/useHeroSceneMotion'

/*
 * "Midnight Gala" hero (Art Deco):
 * - a slow-glowing gold sunburst behind everything;
 * - top-right: a deco fan with hanging gold tassel pendants and a turning 3D star, in
 *   three depth layers that drift with the mouse (desktop only);
 * - sky: seven fireworks in three styles (a finale joins January 1–7) and sparkles;
 * - ground: a soft skyline, a champagne tower and the gold year balloons (tablet and up).
 * Everything pauses while the hero is off screen; the lite motion profile trims it further.
 *
 * Corner positions are in % of the corner width and `cqw` units so pendants stay under the fan.
 */

type Burst = { left: number; top: number; colour: number; size: number; kind: FireworkKind; delay: number; dur: number }

// Ordered by importance: phones and the lite profile keep only the first three (top of the sky).
// Delays are spread so two or three are open at any moment.
const bursts: Burst[] = [
  { left: 50, top: 10, colour: 0, size: 1, kind: 'peony', delay: 0.2, dur: 5.8 },
  { left: 36, top: 5, colour: 4, size: 0.85, kind: 'willow', delay: 2.4, dur: 6.8 },
  { left: 62, top: 4, colour: 3, size: 0.7, kind: 'ring', delay: 4.1, dur: 6.2 },
  { left: 70, top: 42, colour: 1, size: 0.85, kind: 'peony', delay: 1.3, dur: 6.1 },
  { left: 88, top: 58, colour: 2, size: 0.75, kind: 'willow', delay: 3.4, dur: 6.6 },
  { left: 58, top: 28, colour: 2, size: 0.65, kind: 'ring', delay: 5.2, dur: 5.6 },
  { left: 64, top: 66, colour: 3, size: 0.7, kind: 'peony', delay: 0.8, dur: 6.4 },
]

// January 1–7: a finale joins in (client only — it depends on the guest's clock).
const finale: Burst[] = [
  { left: 44, top: 18, colour: 1, size: 0.9, kind: 'willow', delay: 0.6, dur: 5.2 },
  { left: 78, top: 24, colour: 0, size: 0.8, kind: 'ring', delay: 1.9, dur: 5.4 },
  { left: 54, top: 52, colour: 4, size: 0.9, kind: 'peony', delay: 3.1, dur: 5 },
  { left: 92, top: 36, colour: 3, size: 0.7, kind: 'peony', delay: 4.3, dur: 5.6 },
]

const burstStyle = ({ left, top, delay, dur }: Burst) => ({ left: `${left}%`, top: `${top}%`, '--delay': `${delay}s`, '--dur': `${dur}s` }) as CSSProperties

const sparkles = [[46, 24, 3.6, -0.4], [62, 62, 4.4, -2.2], [94, 70, 3.9, -1.1], [74, 30, 4.8, -3.2], [28, 6, 3.3, -1.7]]

const pendants = [
  { left: 82, length: 16, size: 7, delay: -0.6 },
  { left: 62, length: 30, size: 8.5, delay: -2.1 },
  { left: 42, length: 12, size: 6.5, delay: -3.3 },
]
const glints = [heroGlintStyle(70, 30, 3.4, -0.6), heroGlintStyle(50, 44, 4.2, -2.1), heroGlintStyle(90, 40, 3.8, -1.2), heroGlintStyle(30, 34, 4.6, -3.4)]

// The date only matters on first render; nothing to subscribe to.
const noSubscription = () => () => {}

const depth = (value: number) => ({ '--depth': value }) as CSSProperties

export function NewYearHeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null)
  // Pauses the scene off screen and drives the mouse parallax (--mx / --my).
  useHeroSceneMotion(sceneRef)
  const year = celebrationYear(new Date())
  // Read from the guest's clock in the browser; the server always says "no", so markup matches.
  const celebrating = useSyncExternalStore(noSubscription, () => isCelebrationWeek(new Date()), () => false)

  return <div ref={sceneRef} className="ny-hero" aria-hidden="true">
    <div className="ny-sunburst" />

    <div className="ny-layer ny-hero-sky" style={depth(8)}>
      {bursts.map(burst => <Firework key={`${burst.left}-${burst.top}`} colour={burst.colour} size={burst.size} kind={burst.kind} style={burstStyle(burst)} />)}
      {celebrating && finale.map(burst => <Firework key={`finale-${burst.left}`} colour={burst.colour} size={burst.size} kind={burst.kind} style={burstStyle(burst)} />)}
      {sparkles.map(([left, top, twinkle, delay]) => <span key={left} className="ny-hero-sparkle" style={{ left: `${left}%`, top: `${top}%`, '--twinkle': `${twinkle}s`, '--twinkle-delay': `${delay}s` } as CSSProperties}>
        <NewYearSparkle className="size-full" />
      </span>)}
    </div>

    <div className="ny-hero-corner">
      <div className="ny-layer" style={depth(6)}><DecoCornerFan className="ny-hero-fan" /></div>
      <div className="ny-layer" style={depth(14)}>
        {pendants.map(({ left, length, size, delay }) => <DecoPendant key={left} size={`${size}cqw`} length={`${length}cqw`} delaySeconds={delay} style={{ left: `${left}%`, top: 0 }} />)}
      </div>
      <div className="ny-layer" style={depth(22)}>
        <HangingStar3D size="11cqw" length="22cqw" swing={6.4} delay={-2} style={{ left: '24%', top: 0 }} />
        {glints.map((style, index) => <Sparkle key={index} style={style} />)}
      </div>
    </div>

    <HeroSkyline className="ny-hero-city" />
    <div className="ny-hero-ground">
      <YearBalloons year={year} className="ny-ground-balloons" />
      <ChampagneTower className="ny-ground-tower" />
    </div>
  </div>
}
