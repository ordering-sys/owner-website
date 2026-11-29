import { useId, type CSSProperties } from 'react'

/*
 * Christmas dressing for the lower home sections and the footer:
 * a holly sprig for section labels and
 * a decorated photo frame (fairy lights, wreath, a fir-and-holly sprig).
 * The footer village lives in Village.tsx.
 *
 * Inline SVG, deterministic geometry (identical server and client markup).
 * Moving parts carry classes animated in app/christmas.css and never a
 * transform attribute of their own. Decorative only: every piece is aria-hidden.
 */

const c = {
  holly: '#1d5a3f',
  hollyLight: '#2c7a59',
  berry: '#c8414b',
  berryDark: '#8f2731',
  gold: '#e0b45a',
  snow: '#fbf8f3',
}

const r1 = (value: number) => Math.round(value * 10) / 10
const jitter = (seed: number) => {
  const value = Math.sin(seed * 78.233) * 43758.5453
  return value - Math.floor(value)
}
const delay = (seconds: number) => ({ animationDelay: `${seconds}s` }) as CSSProperties

/** Two holly leaves and three berries; sized by the caller. */
function HollyShape() {
  return <>
    <path d="M12 12C7 5 0 6 -3 11C1 11 2 14 5 13C5 17 9 17 12 12Z" fill={c.holly} />
    <path d="M12 12C18 5 25 6 27 12C23 12 22 15 19 14C19 18 15 18 12 12Z" fill={c.hollyLight} />
    <circle cx="10" cy="13.5" r="2.7" fill={c.berry} />
    <circle cx="14.4" cy="14" r="2.7" fill={c.berry} />
    <circle cx="12.2" cy="10.4" r="2.5" fill={c.berryDark} />
  </>
}

/** Small holly sprig placed before a section label. */
export function ChristmasHolly({ className = '' }: { className?: string }) {
  return <svg viewBox="-4 2 32 18" className={`xmas-holly ${className}`} aria-hidden="true" focusable="false"><HollyShape /></svg>
}

const bulbColours = ['#ffcf6b', '#e0646c', '#7cc79e', '#fff1c2', '#7cc3e0']

/* Needles along a fir twig from (x0, y0) to (x1, y1): short strokes angled back on both sides. */
function firTwig(x0: number, y0: number, x1: number, y1: number, count: number) {
  const length = Math.hypot(x1 - x0, y1 - y0)
  const ux = (x1 - x0) / length
  const uy = (y1 - y0) / length
  let needles = ''
  for (let i = 1; i <= count; i++) {
    const t = i / (count + 1)
    const x = x0 + (x1 - x0) * t
    const y = y0 + (y1 - y0) * t
    const reach = 9 - t * 3
    for (const side of [-1, 1]) needles += `M${r1(x)} ${r1(y)}l${r1((-ux * 0.5 - uy * side) * reach)} ${r1((-uy * 0.5 + ux * side) * reach)}`
  }
  return { stem: `M${x0} ${y0}L${x1} ${y1}`, needles }
}
const sprigTwigs = [firTwig(10, 70, 120, 30, 12), firTwig(14, 74, 104, 74, 9), firTwig(40, 60, 70, 16, 6)]

/** Foot of the photo: two fir twigs, a pine cone, three holly leaves and a cluster of berries (130 × 90). */
function ChristmasPhotoSprig() {
  return <svg viewBox="0 0 130 90" className="xmas-photo-sprig" focusable="false">
    {sprigTwigs.map(({ stem, needles }) => <g key={stem}>
      <path d={needles} stroke={c.holly} strokeWidth="2.8" strokeLinecap="round" />
      <path d={stem} stroke="#6b4a2a" strokeWidth="1.6" strokeLinecap="round" />
    </g>)}
    {/* Pine cone: overlapping scales in two rows. */}
    <g transform="translate(92 60) rotate(-30)">
      <ellipse rx="9" ry="14" fill="#7a4e2a" />
      <path d="M-8 -6Q0 -2 8 -6M-9 0Q0 4 9 0M-8 6Q0 10 8 6M-5 11Q0 13 5 11M0 -14V14" fill="none" stroke="#a8743f" strokeWidth="1.2" />
    </g>
    {/* Holly over the twigs. */}
    <g transform="translate(22 42) scale(2.9)"><HollyShape /></g>
  </svg>
}


/** Fairy lights draped along the top of a photo, a wreath on the corner and a sprig of fir, holly and a pine cone at the foot. */
export function ChristmasPhotoDecor() {
  const swags = 5
  const width = 400
  const step = width / swags
  let wire = 'M0 4'
  const bulbs: [number, number][] = []
  const pins: number[] = [0]
  // Each swag is a cubic with level control points, so it hangs in a soft U rather than a V.
  const cubic = (a: number, b: number, c2: number, d: number, t: number) => (1 - t) ** 3 * a + 3 * (1 - t) ** 2 * t * b + 3 * (1 - t) * t * t * c2 + t ** 3 * d
  for (let i = 0; i < swags; i++) {
    const [x0, x1] = [step * i, step * (i + 1)]
    wire += `C${r1(x0 + step * 0.22)} 24 ${r1(x1 - step * 0.22)} 24 ${r1(x1)} 4`
    pins.push(x1)
    for (const t of [0.28, 0.5, 0.72]) {
      bulbs.push([r1(cubic(x0, x0 + step * 0.22, x1 - step * 0.22, x1, t)), r1(cubic(4, 24, 24, 4, t) + 3)])
    }
  }
  return <div className="xmas-photo-decor" aria-hidden="true">
    <svg viewBox={`0 0 ${width} 40`} className="xmas-photo-lights" focusable="false">
      <path d={wire} fill="none" style={{ stroke: 'var(--xmas-wire, #3a4a40)' }} strokeWidth=".9" opacity=".85" />
      {pins.map(x => <circle key={x} cx={r1(x)} cy="4" r="2.4" fill={c.gold} />)}
      {bulbs.map(([x, y], index) => <g key={x} transform={`translate(${x} ${y})`}>
        <g className="xmas-bulb" style={delay(index * 0.4)}>
          <circle r="7" fill={bulbColours[index % bulbColours.length]} opacity=".3" />
          <rect x="-1.6" y="-5" width="3.2" height="2.6" rx=".6" fill="#3a4a40" />
          <ellipse cy="1" rx="3" ry="4" fill={bulbColours[index % bulbColours.length]} />
        </g>
      </g>)}
    </svg>
    <span className="xmas-photo-wreath"><ChristmasWreath /></span>
    <ChristmasPhotoSprig />
  </div>
}

/** Round wreath of layered leaves, berries and a red bow; it sways gently from its hook. */
export function ChristmasWreath() {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const leaves = Array.from({ length: 40 }, (_, index) => {
    const angle = (index / 40) * 360 + jitter(index) * 6
    const radius = index % 2 ? 33 : 41
    const a = (angle * Math.PI) / 180
    return { x: r1(60 + Math.cos(a) * radius), y: r1(60 + Math.sin(a) * radius), rotate: r1(angle + 90 + (index % 2 ? 24 : -24)), dark: index % 3 === 0 }
  })
  const berries = Array.from({ length: 9 }, (_, index) => {
    const a = ((index / 9) * 360 - 70) * (Math.PI / 180)
    return { x: r1(60 + Math.cos(a) * 37), y: r1(60 + Math.sin(a) * 37) }
  })
  return <svg viewBox="0 0 120 128" className="xmas-wreath" aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`${id}-leaf`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#3f9a6c" /><stop offset="1" stopColor="#1f5e46" />
      </linearGradient>
    </defs>
    <g className="xmas-wreath-sway">
      <path d="M60 0V20" stroke={c.berry} strokeWidth="3" />
      <circle cx="60" cy="60" r="37" fill="none" stroke="#173f31" strokeWidth="14" />
      {leaves.map(({ x, y, rotate, dark }, index) => <ellipse key={index} cx="0" cy="0" rx="10" ry="4.4" fill={dark ? '#173f31' : `url(#${id}-leaf)`} transform={`translate(${x} ${y}) rotate(${rotate})`} />)}
      {berries.map(({ x, y }, index) => <g key={index}>
        <circle cx={x} cy={y} r="3.2" fill={c.berry} />
        <circle cx={r1(x - 1)} cy={r1(y - 1)} r=".9" fill="#ffd0d3" />
      </g>)}
      <path d="M60 98C48 86 36 92 40 100C43 106 52 103 60 98Z" fill="#b3303b" />
      <path d="M60 98C72 86 84 92 80 100C77 106 68 103 60 98Z" fill="#b3303b" />
      <path d="M58 99L50 124L55 120L58 126L61 100ZM62 99L70 122L65 119L62 125L59 100Z" fill="#8f2731" />
      <circle cx="60" cy="98.5" r="4" fill="#8f2731" />
    </g>
  </svg>
}

