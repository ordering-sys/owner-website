/*
 * Valentine artwork ("Love Letters"): glossy hearts, a rose in bloom, a sealed love letter, a heart
 * balloon bunch, a cupid's arrow and a rose garland. Hand-drawn inline SVG, no icon library, no
 * image files, deterministic markup (server = client).
 *
 * Every colour is a CSS variable (--vl-…, app/valentine.css), so the same drawings are a blush
 * afternoon in light mode and a candle-lit evening in dark mode. Shapes are lit from the upper left
 * by colour-free gradient overlays. The drawings never animate; floating and swaying happen on the
 * HTML element that holds them. Decorative only.
 *
 * Any of these can be replaced by a picture made in Canva, listed in ./images.ts
 * (see ./ValentineDecor.tsx).
 */

import { useId } from 'react'

type ArtProps = { className?: string }

const svgProps = { 'aria-hidden': true, focusable: false } as const

const HEART = 'M50 88C22 68 6 52 6 33C6 18 17 8 30 8C39 8 46 13 50 21C54 13 61 8 70 8C83 8 94 18 94 33C94 52 78 68 50 88Z'

function useShadeId() {
  return `vl${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
}

/** sphere: highlight up-left, shadowed rim. vertical: lit top, shadowed foot. */
function ShadeDefs({ id }: { id: string }) {
  return <defs>
    <radialGradient id={`${id}s`} cx=".34" cy=".28" r=".85">
      <stop offset="0" stopColor="#fff" stopOpacity=".6" />
      <stop offset=".38" stopColor="#fff" stopOpacity="0" />
      <stop offset=".75" stopColor="#000" stopOpacity=".05" />
      <stop offset="1" stopColor="#000" stopOpacity=".26" />
    </radialGradient>
    <linearGradient id={`${id}v`} x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff" stopOpacity=".28" />
      <stop offset=".55" stopColor="#fff" stopOpacity="0" />
      <stop offset="1" stopColor="#000" stopOpacity=".18" />
    </linearGradient>
  </defs>
}

/** A glossy heart. tone: rose (deep), blush (soft pink) or gold. */
export function GlossyHeart({ className = '', tone = 'rose' }: ArtProps & { tone?: 'rose' | 'blush' | 'gold' }) {
  const id = useShadeId()
  return <svg viewBox="0 0 100 96" className={`vl-art ${className}`} {...svgProps}>
    <ShadeDefs id={id} />
    <path d={HEART} fill={`var(--vl-heart-${tone})`} />
    <path d={HEART} fill={`url(#${id}s)`} />
    <path d="M22 26C24 19 30 16 36 17" fill="none" stroke="#fff" strokeOpacity=".75" strokeWidth="5" strokeLinecap="round" />
  </svg>
}

/** A small flat heart, for label marks and the logo badge. */
export function HeartMark({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 100 96" className={`vl-art season-label-mark ${className}`} {...svgProps}>
    <path d={HEART} fill="var(--vl-rose)" />
    <path d="M24 28C26 21 31 18 37 19" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="7" strokeLinecap="round" />
  </svg>
}

/** A rose in bloom on a stem with two leaves. */
export function RoseBloom({ className = '' }: ArtProps) {
  const id = useShadeId()
  return <svg viewBox="0 0 100 150" className={`vl-art ${className}`} {...svgProps}>
    <ShadeDefs id={id} />
    <path d="M50 66C50 90 46 118 50 148" fill="none" stroke="var(--vl-leaf-dark)" strokeWidth="5" strokeLinecap="round" />
    <path d="M49 104C34 92 18 96 12 104C24 114 40 114 49 104Z" fill="var(--vl-leaf)" />
    <path d="M51 122C64 108 80 110 88 118C78 128 62 130 51 122Z" fill="var(--vl-leaf)" />
    <path d="M49 104C34 92 18 96 12 104C24 114 40 114 49 104ZM51 122C64 108 80 110 88 118C78 128 62 130 51 122Z" fill={`url(#${id}v)`} />
    {/* Outer petals, then the cupped centre and its spiral. */}
    <path d="M50 74C26 74 14 58 18 38C22 26 30 22 36 24C38 14 46 8 50 8C54 8 62 14 64 24C70 22 78 26 82 38C86 58 74 74 50 74Z" fill="var(--vl-rose)" />
    <path d="M50 66C36 66 28 56 30 44C32 36 40 32 50 34C60 32 68 36 70 44C72 56 64 66 50 66Z" fill="var(--vl-rose-dark)" />
    <path d="M50 58C42 58 38 52 40 46C42 40 50 40 54 44C58 48 54 54 48 52" fill="none" stroke="var(--vl-rose)" strokeWidth="4" strokeLinecap="round" />
    <path d="M50 74C26 74 14 58 18 38C22 26 30 22 36 24C38 14 46 8 50 8C54 8 62 14 64 24C70 22 78 26 82 38C86 58 74 74 50 74Z" fill={`url(#${id}s)`} />
  </svg>
}

/** A love letter: a cream envelope with a heart wax seal. */
export function LoveLetter({ className = '' }: ArtProps) {
  const id = useShadeId()
  return <svg viewBox="0 0 120 86" className={`vl-art ${className}`} {...svgProps}>
    <ShadeDefs id={id} />
    <rect x="4" y="6" width="112" height="76" rx="8" fill="var(--vl-paper)" />
    <path d="M4 78L48 42M116 78L72 42" stroke="var(--vl-paper-line)" strokeWidth="3" />
    <path d="M6 10L60 50L114 10" fill="var(--vl-paper-flap)" stroke="var(--vl-paper-line)" strokeWidth="3" strokeLinejoin="round" />
    <rect x="4" y="6" width="112" height="76" rx="8" fill={`url(#${id}v)`} />
    <g transform="translate(46 36) scale(.28)">
      <path d={HEART} fill="var(--vl-rose)" />
      <path d={HEART} fill={`url(#${id}s)`} />
    </g>
  </svg>
}

/** Three heart balloons on curling strings, tied with a bow. */
export function HeartBalloons({ className = '' }: ArtProps) {
  const id = useShadeId()
  const balloons: [number, number, number, 'rose' | 'blush' | 'gold'][] = [[8, 22, .42, 'blush'], [34, 0, .5, 'rose'], [62, 26, .4, 'gold']]
  return <svg viewBox="0 0 110 170" className={`vl-art ${className}`} {...svgProps}>
    <ShadeDefs id={id} />
    <path d="M29 59C33 90 46 110 52 146M59 48C56 90 54 120 53 146M83 63C78 92 62 116 54 146" fill="none" stroke="var(--vl-string)" strokeWidth="1.6" />
    {balloons.map(([x, y, s, tone]) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
      <path d={HEART} fill={`var(--vl-heart-${tone})`} />
      <path d={HEART} fill={`url(#${id}s)`} />
      <path d="M22 26C24 19 30 16 36 17" fill="none" stroke="#fff" strokeOpacity=".7" strokeWidth="6" strokeLinecap="round" />
    </g>)}
    <path d="M53 146C44 140 38 146 42 152C46 156 52 150 53 146ZM53 146C62 140 68 146 64 152C60 156 54 150 53 146Z" fill="var(--vl-rose)" />
    <path d="M53 146L46 166M53 146L60 166" stroke="var(--vl-rose)" strokeWidth="3" strokeLinecap="round" />
  </svg>
}

/** Cupid's arrow through a small heart, used as the rule under section headings. */
export function CupidArrowRule({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 220 32" className={`vl-art season-heading-rule ${className}`} {...svgProps}>
    <path d="M14 16H206" stroke="var(--vl-gold)" strokeWidth="2.5" strokeLinecap="round" />
    <path d="M196 8L210 16L196 24" fill="none" stroke="var(--vl-gold)" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
    <path d="M14 16L4 8M14 16L4 24M22 16L12 8M22 16L12 24" stroke="var(--vl-gold)" strokeWidth="2" strokeLinecap="round" />
    <g transform="translate(94 1) scale(.32)">
      <path d={HEART} fill="var(--vl-rose)" />
    </g>
  </svg>
}

/** A garland of small roses and leaves along a curving vine (header and footer edges). */
export function RoseGarland({ className = '' }: ArtProps) {
  const roses = [60, 220, 380, 540, 700, 860, 1020, 1180, 1340, 1500]
  return <svg viewBox="0 0 1600 60" preserveAspectRatio="xMidYMid slice" className={`vl-art ${className}`} {...svgProps}>
    <path d={`M0 30${'q40 -18 80 0t80 0'.repeat(10)}`} fill="none" stroke="var(--vl-leaf-dark)" strokeWidth="2.5" />
    {roses.map((x, i) => <g key={x} transform={`translate(${x} ${i % 2 ? 34 : 26})`}>
      <path d="M-14 0C-22 -8 -30 -4 -32 2C-24 6 -18 6 -14 0ZM14 0C22 -8 30 -4 32 2C24 6 18 6 14 0Z" fill="var(--vl-leaf)" />
      <circle r="11" fill={i % 3 === 1 ? 'var(--vl-heart-blush)' : 'var(--vl-rose)'} />
      <path d="M0 6C-5 6 -7 1 -5 -3C-3 -7 4 -6 5 -2C6 2 1 4 -1 1" fill="none" stroke="var(--vl-rose-dark)" strokeWidth="2" strokeLinecap="round" />
    </g>)}
  </svg>
}

/** A rose head (no stem): layered petals around a cupped, spiralled centre. */
export function RoseHead({ className = '', tone = 'rose' }: ArtProps & { tone?: 'rose' | 'blush' }) {
  const id = useShadeId()
  const petal = tone === 'rose' ? 'var(--vl-rose)' : 'var(--vl-heart-blush)'
  return <svg viewBox="0 0 100 84" className={`vl-art ${className}`} {...svgProps}>
    <ShadeDefs id={id} />
    <path d="M10 46C2 58 14 76 30 70M90 46C98 58 86 76 70 70" fill="var(--vl-leaf)" />
    <path d="M50 80C22 80 6 62 10 42C13 30 22 24 30 26C32 14 42 6 50 6C58 6 68 14 70 26C78 24 87 30 90 42C94 62 78 80 50 80Z" fill={petal} />
    <path d="M22 50C24 64 36 72 50 72C64 72 76 64 78 50C70 58 60 60 50 60C40 60 30 58 22 50Z" fill="var(--vl-rose-dark)" opacity=".35" />
    <path d="M50 64C34 64 26 54 28 42C30 34 38 30 50 32C62 30 70 34 72 42C74 54 66 64 50 64Z" fill="var(--vl-rose-dark)" />
    <path d="M30 42C36 36 44 36 50 40C56 36 64 36 70 42" fill="none" stroke={petal} strokeWidth="5" strokeLinecap="round" />
    <path d="M50 56C42 56 38 50 41 45C44 40 52 41 54 45C56 49 52 52 48 50" fill="none" stroke={petal} strokeWidth="4" strokeLinecap="round" />
    <path d="M50 80C22 80 6 62 10 42C13 30 22 24 30 26C32 14 42 6 50 6C58 6 68 14 70 26C78 24 87 30 90 42C94 62 78 80 50 80Z" fill={`url(#${id}s)`} />
  </svg>
}

/** Hero foreground: a full-width bank of leaves along the bottom edge (stretches to any width). */
export function LeafBank({ className = '' }: ArtProps) {
  const id = useShadeId()
  return <svg viewBox="0 0 1600 140" preserveAspectRatio="none" className={`vl-art ${className}`} {...svgProps}>
    <ShadeDefs id={id} />
    <path d="M0 140V70C80 40 160 60 240 46S420 20 520 40S700 70 800 50S980 18 1080 36S1260 70 1360 52S1540 30 1600 48V140Z" fill="var(--vl-leaf-dark)" />
    <path d="M0 140V96C100 74 200 90 320 78S520 60 640 74S860 96 980 80S1200 62 1320 76S1520 94 1600 84V140Z" fill="var(--vl-leaf)" />
    <path d="M0 140V70C80 40 160 60 240 46S420 20 520 40S700 70 800 50S980 18 1080 36S1260 70 1360 52S1540 30 1600 48V140Z" fill={`url(#${id}v)`} />
  </svg>
}
