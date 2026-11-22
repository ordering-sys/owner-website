'use client'

import { useEffect, useRef, type CSSProperties } from 'react'
import { ChristmasSnowDrift } from '@/components/site/christmas/ChristmasArt'
import { PineBough } from '@/components/site/christmas/PineBough'
import { ChristmasSleigh, ChristmasSnowman } from '@/components/site/christmas/Characters'
import { Gift3D, HangingOrb, HangingStar3D, Sparkle, type OrbColor } from '@/components/site/christmas/Ornaments3D'
import { useFinePointerMotion } from '@/components/site/christmas/useFinePointerMotion'

/*
 * Hero decoration: a full pine bough in the top-right corner with glass baubles and a 3D star,
 * a snowy ground line with a snowman and two turning gifts, and Santa's sleigh crossing
 * the sky now and then (tablet and up). Three depth layers drift with the mouse
 * (desktop only). Everything pauses while the hero is scrolled out of view.
 *
 * Positions are in % of the scene width and `cqw` units, so the branch, threads and
 * ornaments stay attached at every screen size.
 */

const orbs: { left: number; top: number; length: number; size: number; color: OrbColor; swing: number; delay: number }[] = [
  { left: 76.4, top: 7.3, length: 15, size: 12, color: 'berry', swing: 5.2, delay: -1 },
  { left: 63.6, top: 11.2, length: 5, size: 7, color: 'silver', swing: 4.1, delay: -2.6 },
  { left: 53.6, top: 13.6, length: 24, size: 10, color: 'gold', swing: 6.1, delay: -0.4 },
  { left: 33.6, top: 16.8, length: 10, size: 8.5, color: 'pine', swing: 4.6, delay: -3.1 },
]

const sparkle = (left: number, top: number, twinkle: number, delay: number) =>
  ({ left: `${left}%`, top: `${top}cqw`, '--twinkle': `${twinkle}s`, '--twinkle-delay': `${delay}s` }) as CSSProperties

const sparkles = [sparkle(12, 30, 3.4, -0.6), sparkle(44, 41, 4.2, -2.1), sparkle(88, 34, 3.8, -1.2), sparkle(70, 50, 4.6, -3.4), sparkle(27, 6, 3.1, -1.8), sparkle(94, 18, 4.9, -0.2)]

const layerDepth = (depth: number) => ({ '--depth': depth }) as CSSProperties

export function ChristmasHeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null)
  const parallax = useFinePointerMotion()

  // Stop every animation in the scene while the hero is off screen.
  useEffect(() => {
    const scene = sceneRef.current
    if (!scene || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => scene.toggleAttribute('data-paused', !entry.isIntersecting))
    observer.observe(scene)
    return () => observer.disconnect()
  }, [])

  // Mouse parallax: write two CSS variables once per frame; CSS moves the layers.
  useEffect(() => {
    const scene = sceneRef.current
    if (!scene || !parallax) return
    let frame = 0
    let x = 0
    let y = 0
    const onPointerMove = (event: PointerEvent) => {
      x = (event.clientX / window.innerWidth) * 2 - 1
      y = (event.clientY / window.innerHeight) * 2 - 1
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        scene.style.setProperty('--mx', x.toFixed(3))
        scene.style.setProperty('--my', y.toFixed(3))
      })
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      cancelAnimationFrame(frame)
      scene.style.removeProperty('--mx')
      scene.style.removeProperty('--my')
    }
  }, [parallax])

  return <div ref={sceneRef} className="xmas-hero" aria-hidden="true">
    <div className="xmas-sky"><span className="xmas-sleigh-path"><span className="xmas-sleigh-bob"><ChristmasSleigh className="size-full" /></span></span></div>
    <div className="xmas-hero-corner">
      <div className="xmas-layer" style={layerDepth(6)}>
        <PineBough className="xmas-hero-branch" />
      </div>
      <div className="xmas-layer" style={layerDepth(14)}>
        {orbs.map(orb => <HangingOrb key={orb.left} color={orb.color} size={`${orb.size}cqw`} length={`${orb.length}cqw`} swing={orb.swing} delay={orb.delay} style={{ left: `${orb.left}%`, top: `${orb.top}cqw` }} />)}
      </div>
      <div className="xmas-layer" style={layerDepth(22)}>
        <HangingStar3D size="12cqw" length="7cqw" swing={6.4} delay={-2} style={{ left: '20%', top: '16.4cqw' }} />
        {sparkles.map((style, index) => <Sparkle key={index} style={style} />)}
      </div>
    </div>
    <div className="xmas-hero-ground"><ChristmasSnowDrift className="size-full" /></div>
    <div className="xmas-hero-gifts">
      <ChristmasSnowman className="xmas-hero-snowman" />
      <Gift3D size="58px" color="berry" ribbon="gold" turn={20} />
      <Gift3D size="40px" color="pine" ribbon="snow" turn={16} delay={-6} className="is-small" />
    </div>
  </div>
}
