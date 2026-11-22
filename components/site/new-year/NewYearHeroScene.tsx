'use client'

import { useRef, type CSSProperties } from 'react'
import { DiscoBall, Firework, NewYearSparkle, YearBalloons } from '@/components/site/new-year/NewYearArt'
import { ChampagneTower, heroGlintStyle, TinselGarland, YearBannerPlane } from '@/components/site/new-year/HeroArt'
import { HeroSkyline } from '@/components/site/new-year/City'
import { celebrationYear } from '@/components/site/new-year/celebration'
import { Gift3D, HangingOrb, HangingStar3D, Sparkle } from '@/components/site/seasonal/Ornaments3D'
import { useHeroSceneMotion } from '@/components/site/seasonal/useHeroSceneMotion'

/*
 * Hero decoration, built like the Christmas hero:
 * - top-right corner: a gold tinsel garland with hanging mirror balls, a glass bauble and
 *   a turning 3D star, in three depth layers that drift with the mouse (desktop only);
 * - sky: fireworks rising and bursting, twinkling sparkles, and a small plane towing the
 *   year across now and then (tablet and up);
 * - ground: a soft skyline with a champagne tower, two turning 3D gifts and the gold year
 *   balloons tied to them (tablet and up).
 * Everything pauses while the hero is off screen.
 *
 * Corner positions are in % of the corner width and `cqw` units, so threads stay attached
 * to the garland at every screen size (same curve as the Christmas bough).
 */

const bursts = [
  { left: 52, top: 9, colour: 0, size: 1.05, delay: 0.2, dur: 5.4 },
  { left: 66, top: 42, colour: 1, size: 0.85, delay: 1.9, dur: 6.1 },
  { left: 86, top: 52, colour: 2, size: 0.75, delay: 3.3, dur: 5.7 },
  { left: 40, top: 6, colour: 3, size: 0.7, delay: 4.4, dur: 6.6 },
  { left: 8, top: 8, colour: 4, size: 0.65, delay: 2.6, dur: 6.3 },
]

const sparkles = [[48, 24, 3.6, -0.4], [60, 60, 4.4, -2.2], [94, 66, 3.9, -1.1], [72, 30, 4.8, -3.2], [30, 6, 3.3, -1.7]]

// Hanging points match the garland backbone (see HeroArt.tsx): left % of the corner, top in cqw.
const balls = [
  { left: 76.4, top: 7.3, length: 13, size: 11 },
  { left: 53.6, top: 13.6, length: 22, size: 9 },
  { left: 33.6, top: 16.8, length: 9, size: 7.5 },
]
const glints = [heroGlintStyle(68, 34, 3.4, -0.6), heroGlintStyle(44, 40, 4.2, -2.1), heroGlintStyle(88, 30, 3.8, -1.2), heroGlintStyle(24, 30, 4.6, -3.4), heroGlintStyle(96, 16, 3.1, -1.8)]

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

    <div className="ny-flyer"><span className="ny-flyer-path"><span className="ny-flyer-bob"><YearBannerPlane year={year} className="size-full" /></span></span></div>

    <div className="ny-hero-corner">
      <div className="ny-layer" style={depth(6)}><TinselGarland className="ny-hero-garland" /></div>
      <div className="ny-layer" style={depth(14)}>
        {balls.map(({ left, top, length, size }, i) => <span key={left} className="ny-corner-ball" style={{ left: `${left}%`, top: `${top}cqw` }}>
          <DiscoBall size={`${size}cqw`} length={`${length}cqw`} delaySeconds={-i * 1.4} />
        </span>)}
        <HangingOrb color="rose" size="8cqw" length="5cqw" swing={4.4} delay={-2.6} style={{ left: '63.6%', top: '11.2cqw' }} />
      </div>
      <div className="ny-layer" style={depth(22)}>
        <HangingStar3D size="12cqw" length="7cqw" swing={6.4} delay={-2} style={{ left: '20%', top: '16.4cqw' }} />
        {glints.map((style, index) => <Sparkle key={index} style={style} />)}
      </div>
    </div>

    <HeroSkyline className="ny-hero-city" />
    <div className="ny-hero-ground">
      <YearBalloons year={year} className="ny-ground-balloons" />
      <ChampagneTower className="ny-ground-tower" />
      <Gift3D size="54px" color="violet" ribbon="gold" turn={20} />
      <Gift3D size="38px" color="gold" ribbon="violet" turn={16} delay={-6} />
    </div>
  </div>
}
