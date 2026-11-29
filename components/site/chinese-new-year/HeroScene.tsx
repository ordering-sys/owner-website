'use client'

import { useRef, type CSSProperties } from 'react'
import { FuCharm, Firecrackers, Lantern, LionHead, PlumBranch } from '@/components/site/chinese-new-year/LunarArt'
import { useHeroSceneMotion } from '@/components/site/seasonal/useHeroSceneMotion'
import { ZodiacSeal } from '@/components/site/chinese-new-year/Zodiac'
import { HeroRooftops } from '@/components/site/chinese-new-year/HeroRooftops'

/*
 * "Spring Lanterns" hero for Chinese New Year:
 * - red silk lanterns, a 福 charm and the zodiac seal of the year (羊 for 2027) hanging from
 *   the top edge, each swinging on its cord with a warm glow breathing behind it;
 * - a plum branch in blossom reaching in from the top-left corner;
 * - a string of firecrackers on the right, sparks crackling at its tip and bursts of red and
 *   gold paper popping from it;
 * - along the bottom, misty karst hills, a five-tier pagoda and a row of curved tiled roofs
 *   with glowing moon-gate windows and strings of small lanterns (static);
 * - a lion-dance head peeking up from the street, bobbing and nodding to the drum;
 * - gold glints twinkling in the air.
 * Every moving part is an HTML layer animated with transform/opacity (composited), so the
 * scene stays smooth on phones; layers drift with the mouse on desktop. Everything pauses
 * while the hero is off screen.
 */

/* wide: tablet and up only. phone: where it hangs on a phone, clear of the greeting on the left. */
type Hanging = { left: number; cord: number; size: number; swing: number; delay: number; kind?: 'fu' | 'zodiac'; wide?: boolean; phone?: number }

const hangings: Hanging[] = [
  { left: 44, cord: 22, size: 62, swing: 4.6, delay: -1.2, kind: 'zodiac', wide: true },
  { left: 56, cord: 70, size: 74, swing: 5.4, delay: -3.1, phone: 74 },
  { left: 68, cord: 18, size: 48, swing: 4.2, delay: -0.4, kind: 'fu', wide: true },
  { left: 80, cord: 96, size: 86, swing: 5.8, delay: -2.2, phone: 87 },
  { left: 92, cord: 40, size: 58, swing: 4.9, delay: -4, wide: true },
]

const glints = [[38, 30, 3.6, -0.6], [62, 44, 4.2, -2.4], [48, 70, 3.2, -1.4], [74, 62, 4.8, -3.6], [30, 54, 3.9, -2.9], [86, 28, 4.4, -1.1]]
const sparks = [[0, -10, 0], [9, -4, -0.25], [-8, -2, -0.5], [6, 8, -0.75], [-5, 9, -0.35]]

/* Paper bits popping from the firecrackers: a fixed fan of directions, red and gold. */
const bits = Array.from({ length: 12 }, (_, i) => {
  const angle = (-150 + i * 27) * (Math.PI / 180)
  const reach = 34 + ((i * 17) % 26)
  return { x: Math.round(Math.cos(angle) * reach), y: Math.round(Math.sin(angle) * reach + 30), spin: (i % 2 ? 1 : -1) * (200 + i * 30), gold: i % 3 === 0 }
})

const vars = (values: Record<string, string | number>) => values as CSSProperties

export function LunarHeroScene() {
  const sceneRef = useRef<HTMLDivElement>(null)
  // Pauses the scene off screen and drives the mouse parallax (--mx / --my).
  useHeroSceneMotion(sceneRef)

  return <div ref={sceneRef} className="cny-hero" aria-hidden="true">
    <div className="cny-layer" style={vars({ '--depth': 8 })}>
      {glints.map(([left, top, twinkle, delaySeconds]) => <span key={left} className="cny-glint" style={vars({ left: `${left}%`, top: `${top}%`, '--twinkle': `${twinkle}s`, '--twinkle-delay': `${delaySeconds}s` })} />)}
    </div>
    <div className="cny-layer" style={vars({ '--depth': 14 })}>
      <span className="cny-hero-plum"><PlumBranch className="size-full" /></span>
      {hangings.map(({ left, cord, size, swing, delay, kind, wide, phone }) => <span key={left} className={`cny-hang${kind ? ` is-${kind}` : ''}${wide ? ' is-wide-only' : ''}`} style={vars({ '--left': `${left}%`, '--left-phone': `${phone ?? left}%`, '--cord': cord, '--size': size, '--swing': `${swing}s`, animationDelay: `${delay}s` })}>
        <span className="cny-hang-cord" />
        <span className="cny-hang-glow" />
        {kind === 'fu' ? <FuCharm className="cny-hang-art" /> : kind === 'zodiac' ? <ZodiacSeal className="cny-hang-art" /> : <Lantern className="cny-hang-art" />}
      </span>)}
      <span className="cny-hero-crackers">
        <Firecrackers className="size-full" />
        <span className="cny-sparks">{sparks.map(([x, y, d], i) => <span key={i} className="cny-spark" style={vars({ '--x': `${x}px`, '--y': `${y}px`, animationDelay: `${d}s` })} />)}</span>
        <span className="cny-pop">{bits.map(({ x, y, spin, gold }, i) => <span key={i} className={`cny-bit${gold ? ' is-gold' : ''}`} style={vars({ '--x': `${x}px`, '--y': `${y}px`, '--spin': `${spin}deg` })} />)}</span>
      </span>
    </div>
    <div className="cny-hero-ground" />
    <HeroRooftops className="cny-hero-rooftops" />
    <span className="cny-lion-peek"><span className="cny-lion-bob"><LionHead className="size-full" /></span></span>
  </div>
}
