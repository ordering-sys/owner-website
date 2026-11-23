import { useId, type CSSProperties } from 'react'

/*
 * Water Festival artwork — "River of Lights" (Bon Om Touk, Bandaet Prateep, Sampeah Preah Khae,
 * Ak Ambok). Inline SVG only, no icon library. Deterministic markup (server = client).
 * Moving parts carry classes animated in app/water-festival.css and never a transform
 * attribute of their own. Decorative: callers place these inside aria-hidden containers.
 */

type ArtProps = { className?: string }

export const wf = {
  river: '#0b2a3a',
  riverDeep: '#061c27',
  teal: '#2fa3c4',
  gold: '#e8b85a',
  goldLight: '#f7dc93',
  goldDeep: '#a8761f',
  lotus: '#e86f9a',
  lotusLight: '#ffc2d6',
  lantern: '#f29a3a',
  hull: '#b3283a',
  hullDark: '#7a1826',
  crew: '#2fa3c4',
  leaf: '#3f9a5c',
  moon: '#fff1c9',
}

const r1 = (value: number) => Math.round(value * 10) / 10
const delay = (seconds: number) => ({ animationDelay: `${seconds}s` }) as CSSProperties
const safeId = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, '')

/* ── Signature pieces ────────────────────────────────────── */

/** Khmer racing boat (ទូក ង): a long slender hull painted with a gold kbach band, a naga head
 *  with a flame crest at the bow, a curled tail and pennant at the stern, a dancer calling the
 *  stroke at the front, the crew in matching shirts and a steersman standing at the back. */
export function DragonBoat({ className = '', crew = 12 }: ArtProps & { crew?: number }) {
  const id = safeId(useId())
  const seats = Array.from({ length: crew }, (_, i) => r1(64 + i * (166 / Math.max(1, crew - 1))))
  return <svg viewBox="0 0 300 90" className={`wf-dragon-boat ${className}`} focusable="false">
    <defs>
      <linearGradient id={`${id}-hull`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#d8404f" /><stop offset=".55" stopColor={wf.hull} /><stop offset="1" stopColor={wf.hullDark} />
      </linearGradient>
      <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={wf.goldLight} /><stop offset="1" stopColor={wf.goldDeep} />
      </linearGradient>
    </defs>
    {/* Steering oar and the paddles sit behind the hull; the paddles sweep together as one stroke. */}
    <path d="M40 30L12 78" stroke={wf.goldDeep} strokeWidth="2" strokeLinecap="round" />
    <g className="wf-paddles">
      {seats.map(x => <path key={x} d={`M${r1(x + 3)} 44L${r1(x - 7)} 74L${r1(x - 9.5)} 80L${r1(x - 5)} 79Z`} fill={wf.goldDeep} stroke={wf.goldDeep} strokeWidth="1.6" strokeLinejoin="round" />)}
    </g>
    {seats.map(x => <path key={`s${x}`} d={`M${r1(x - 15)} 77q3 -3 6 0`} stroke="#e8f7fb" strokeWidth="1.2" strokeLinecap="round" fill="none" opacity=".55" />)}
    {/* Crew: leaning into the stroke, matching shirts, red krama headbands. */}
    {seats.map(x => <g key={`c${x}`}>
      <path d={`M${r1(x - 4)} 55L${r1(x - 2)} 42Q${r1(x + 2)} 38 ${r1(x + 6)} 42L${r1(x + 5)} 55Z`} fill={wf.crew} />
      <path d={`M${r1(x + 5)} 43L${r1(x + 1)} 50`} stroke="#8a5a3a" strokeWidth="1.8" strokeLinecap="round" />
      <circle cx={r1(x + 3)} cy="35" r="3.3" fill="#8a5a3a" />
      <path d={`M${r1(x - 0.5)} 33.5H${r1(x + 6.5)}`} stroke={wf.hull} strokeWidth="2" />
    </g>)}
    {/* Steersman (stern) and the dancer calling the stroke (bow). */}
    <path d="M34 55L35 40Q38 35 42 39L42 55Z" fill={wf.gold} /><circle cx="38.5" cy="32" r="3.4" fill="#8a5a3a" /><path d="M41 41L41 32" stroke="#8a5a3a" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M244 55L245 40Q248 35 252 39L252 55Z" fill={wf.gold} /><circle cx="248.5" cy="32" r="3.4" fill="#8a5a3a" />
    <path d="M245 40L239 30M252 40L258 30" stroke="#8a5a3a" strokeWidth="1.8" strokeLinecap="round" />
    {/* Stern: curled tail and pennant. */}
    <path d="M24 54C14 46 10 34 14 22C17 13 27 12 28 20C29 26 22 27 21 22" fill="none" stroke={wf.hull} strokeWidth="5" strokeLinecap="round" />
    <path d="M14 22C17 13 27 12 28 20" fill="none" stroke={wf.gold} strokeWidth="1.2" />
    <path d="M30 52V8" stroke={wf.goldDeep} strokeWidth="1.4" />
    <path d="M30 8L50 12L42 15L50 18L30 22Z" fill={wf.hull} stroke={wf.gold} strokeWidth=".8" />
    {/* Hull with a gold kbach band and a painted eye at the bow. */}
    <path d="M20 50Q34 55 62 55H238Q262 54 274 46L270 59Q258 67 236 68H64Q34 67 22 58Z" fill={`url(#${id}-hull)`} />
    <path d="M30 57.5Q44 60 64 60H238Q256 59.5 266 55" fill="none" stroke={`url(#${id}-gold)`} strokeWidth="5" />
    {Array.from({ length: 21 }, (_, i) => r1(52 + i * 9.5)).map(x => <path key={x} d={`M${x} 59.6l2.6 -2.2 2.6 2.2 -2.6 2.2Z`} fill={wf.hullDark} />)}
    <path d="M30 63.5Q60 65 70 65H232Q252 64.5 262 61" fill="none" stroke={wf.gold} strokeWidth=".9" opacity=".8" />
    <ellipse cx="262" cy="56.5" rx="3.4" ry="2.2" fill="#fff6dc" /><circle cx="263" cy="56.5" r="1.3" fill="#1a1a1a" />
    {/* Naga head with a flame crest (bow). */}
    <path d="M262 54C270 46 272 34 274 26C276 15 285 9 293 11C299 12 300 18 295 20L299 23C295 26 290 25 287 24C284 31 282 42 276 52Z" fill={`url(#${id}-hull)`} />
    <path d="M273 44L264 41L272 36L263 31L273 28L266 22L276 20L271 13L280 13L278 6L285 10L287 4L289 11L282 16L277 24L275 34Z" fill={`url(#${id}-gold)`} stroke={wf.goldDeep} strokeWidth=".6" strokeLinejoin="round" />
    <circle cx="289" cy="15.5" r="1.7" fill={wf.goldLight} /><circle cx="289.3" cy="15.5" r=".8" fill="#1a1a1a" />
    <path d="M295 20.5L300 21" stroke={wf.goldLight} strokeWidth="1" strokeLinecap="round" />
    <path d="M278 32Q282 32 285 26" fill="none" stroke={wf.gold} strokeWidth="1" />
  </svg>
}

/* ── Illuminated floats (ប្រទីប): designs drawn in lights ─── */

type Point = readonly [number, number]

/** Evenly spaced lights along a polyline. */
function lightsAlong(points: readonly Point[], spacing: number) {
  const lights: { x: number; y: number }[] = []
  for (let i = 0; i < points.length - 1; i++) {
    const [x1, y1] = points[i]
    const [x2, y2] = points[i + 1]
    const steps = Math.max(1, Math.round(Math.hypot(x2 - x1, y2 - y1) / spacing))
    for (let k = 0; k < steps; k++) lights.push({ x: r1(x1 + ((x2 - x1) * k) / steps), y: r1(y1 + ((y2 - y1) * k) / steps) })
  }
  const [lastX, lastY] = points[points.length - 1]
  lights.push({ x: r1(lastX), y: r1(lastY) })
  return lights
}

const polyline = (points: readonly Point[]) => 'M' + points.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L')

/** A lotus-bud tower (prasat) outline standing on y = base. */
function tower(cx: number, w: number, base: number, h: number): Point[] {
  return [[cx - w, base], [cx - w, base - h * 0.38], [cx - w * 1.12, base - h * 0.52], [cx - w * 0.72, base - h * 0.8], [cx, base - h], [cx + w * 0.72, base - h * 0.8], [cx + w * 1.12, base - h * 0.52], [cx + w, base - h * 0.38], [cx + w, base]]
}

/** Angkor Wat: five towers above two galleries. */
const angkor: Point[][] = [
  [[16, 74], [16, 64], [144, 64], [144, 74]],
  [[38, 64], [38, 56], [122, 56], [122, 64]],
  tower(30, 6, 64, 22), tower(130, 6, 64, 22), tower(54, 7, 56, 28), tower(106, 7, 56, 28), tower(80, 9, 56, 46),
]

/** The seven-headed naga: seven heads fanned on a hood above a rising neck, the body
 *  undulating along the rail on both sides like a temple balustrade. */
const nagaHeads = Array.from({ length: 7 }, (_, i): Point[] => {
  const angle = Math.PI * (1.14 + i * 0.12) // fanned evenly across the top
  const at = (radius: number, side: number): Point => [80 + Math.cos(angle) * radius - Math.sin(angle) * side, 52 + Math.sin(angle) * radius + Math.cos(angle) * side]
  return [at(15, -4), at(25, -5.5), at(33, -3), at(36, 0), at(33, 3), at(25, 5.5), at(15, 4)]
})
const naga: Point[][] = [
  ...nagaHeads,
  Array.from({ length: 15 }, (_, i): Point => [80 + Math.cos(Math.PI * (1.14 + i * 0.051)) * 15, 52 + Math.sin(Math.PI * (1.14 + i * 0.051)) * 15]),
  [[74, 72], [74, 54]], [[86, 72], [86, 54]],
  Array.from({ length: 16 }, (_, i): Point => [70 - i * 3.6, 70 - Math.sin(i * 0.8) * 3.5]),
  Array.from({ length: 16 }, (_, i): Point => [90 + i * 3.6, 70 - Math.sin(i * 0.8) * 3.5]),
]

/** One lotus petal from the flower's base, tilted by angle (radians from upright). */
function petal(cx: number, base: number, angle: number, length: number, width: number): Point[] {
  const cos = Math.cos(angle)
  const sin = Math.sin(angle)
  const at = (along: number, across: number): Point => [cx + along * sin + across * cos, base - along * cos + across * sin]
  return [at(0, -width * 0.35), at(length * 0.35, -width), at(length * 0.75, -width * 0.7), at(length, 0), at(length * 0.75, width * 0.7), at(length * 0.35, width), at(0, width * 0.35)]
}

/** A lotus in bloom: five petals. */
const lotusBloom: Point[][] = [petal(80, 74, 0, 50, 13), petal(80, 74, -0.62, 44, 12), petal(80, 74, 0.62, 44, 12), petal(80, 74, -1.15, 36, 10), petal(80, 74, 1.15, 36, 10)]

const floatDesigns = [
  { outline: angkor, colours: [wf.gold, wf.goldLight] },
  { outline: naga, colours: [wf.teal, wf.goldLight] },
  { outline: lotusBloom, colours: [wf.lotus, wf.lotusLight] },
].map(({ outline, colours }) => {
  const lights = outline.flatMap(points => lightsAlong(points, 5.2))
  // Three interleaved sets of lights that pulse in turn: a gentle chase from three animated nodes.
  return { colours, path: outline.map(polyline).join(''), sets: [0, 1, 2].map(set => lights.filter((_, i) => i % 3 === set)) }
})

/** Illuminated float (ប្រទីប): a barge carrying a design drawn in lights, reflected on the river.
 *  hue picks the design: 0 Angkor Wat, 1 the seven-headed naga, 2 a lotus in bloom. */
export function Prateep({ className = '', hue = 0 }: ArtProps & { hue?: number }) {
  const { colours, path, sets } = floatDesigns[hue % floatDesigns.length]
  return <svg viewBox="0 0 160 110" className={`wf-prateep ${className}`} focusable="false">
    <path className="wf-prateep-halo" d={path} fill="none" stroke={colours[0]} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" opacity=".16" />
    <path d={path} fill="none" stroke={colours[1]} strokeWidth=".8" strokeLinejoin="round" opacity=".55" />
    {sets.map((lights, set) => <g key={set} className="wf-float-light" style={delay(-set * 1.1)} fill={set === 1 ? colours[0] : colours[1]}>
      {lights.map(({ x, y }) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.9" />)}
    </g>)}
    {/* Barge with a row of lamps along its rail. */}
    <path d="M8 76H152L144 88H16Z" fill="#2e2219" />
    <path d="M8 76H152" stroke={wf.goldDeep} strokeWidth="1.4" />
    {Array.from({ length: 12 }, (_, i) => 20 + i * 11).map((x, i) => <circle key={x} cx={x} cy="82" r="1.8" fill={i % 2 ? colours[0] : colours[1]} />)}
    {/* Coloured light streaks reflected on the water. */}
    {[30, 50, 80, 110, 130].map((x, i) => <path key={x} d={`M${x} 93V${i === 2 ? 108 : 101 + (i % 2) * 3}`} stroke={i % 2 ? colours[1] : colours[0]} strokeWidth="3" strokeLinecap="round" opacity=".3" />)}
    <path d="M22 93H138" stroke={colours[0]} strokeWidth="1.5" strokeLinecap="round" opacity=".25" />
  </svg>
}

/** Full moon of the moon salute (សំពះព្រះខែ), with the rabbit of the Khmer moon legend,
 *  a soft glow and a halo of gold lotus petals. */
export function MoonRabbit({ className = '' }: ArtProps) {
  const id = safeId(useId())
  return <svg viewBox="0 0 120 120" className={`wf-moon ${className}`} focusable="false">
    <defs>
      <radialGradient id={`${id}-glow`}>
        <stop offset=".7" stopColor={wf.moon} stopOpacity=".5" /><stop offset="1" stopColor={wf.moon} stopOpacity="0" />
      </radialGradient>
      <radialGradient id={`${id}-moon`} cx=".42" cy=".38" r=".7">
        <stop offset="0" stopColor="#fffcee" /><stop offset=".65" stopColor={wf.moon} /><stop offset="1" stopColor="#f0d690" />
      </radialGradient>
    </defs>
    <circle cx="60" cy="60" r="60" fill={`url(#${id}-glow)`} />
    <circle cx="60" cy="60" r="49.5" fill="none" stroke={wf.gold} strokeWidth=".7" opacity=".6" />
    {Array.from({ length: 24 }, (_, i) => i * 15).map(angle => <path key={angle} d="M60 4.5Q62.4 7.5 60 10.5Q57.6 7.5 60 4.5Z" fill={wf.gold} opacity=".7" transform={`rotate(${angle} 60 60)`} />)}
    <circle cx="60" cy="60" r="44" fill={`url(#${id}-moon)`} />
    {/* Soft lunar seas. */}
    <ellipse cx="80" cy="44" rx="9" ry="6" fill="#ecd598" opacity=".45" />
    <ellipse cx="38" cy="42" rx="6" ry="4.5" fill="#ecd598" opacity=".4" />
    <ellipse cx="82" cy="80" rx="7" ry="5" fill="#ecd598" opacity=".35" />
    {/* The rabbit, sitting in profile. */}
    <g fill="#cfae62" opacity=".8">
      <ellipse cx="62" cy="72" rx="14" ry="10.5" />
      <circle cx="48.5" cy="62" r="7" />
      <path d="M50 57C49 47 52 38 56 35C58.5 37 57 47 53.5 57Z" />
      <path d="M53 58C56 49 61 43 65 42C66 45 62 52 56 60Z" />
      <circle cx="76.5" cy="70" r="3.8" />
      <ellipse cx="50.5" cy="80.5" rx="4.5" ry="2.2" />
    </g>
    <circle cx="46" cy="61" r="1" fill="#fff6dc" />
  </svg>
}

/* ── Small decorations ───────────────────────────────────── */

/** A lotus bud: label mark and logo mark. */
export function LotusBud({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 24 24" className={`wf-lotus-bud ${className}`} aria-hidden="true" focusable="false">
    <path d="M12 3C15 7 16 11 12 17C8 11 9 7 12 3Z" fill={wf.lotus} />
    <path d="M12 17C7 15 4 12 4 8C8 9 11 12 12 17ZM12 17C17 15 20 12 20 8C16 9 13 12 12 17Z" fill={wf.lotusLight} />
    <path d="M12 17V22M9 20C10 19 11 19 12 20" stroke={wf.leaf} strokeWidth="1.6" strokeLinecap="round" fill="none" />
  </svg>
}

/** Section divider: a gold line breaking into waves around a lotus. */
export function WaveDivider({ className = '' }: ArtProps) {
  let waves = ''
  for (let x = 0; x < 520; x += 40) waves += `M${x} 16Q${x + 10} 8 ${x + 20} 16T${x + 40} 16`
  let right = ''
  for (let x = 680; x < 1200; x += 40) right += `M${x} 16Q${x + 10} 8 ${x + 20} 16T${x + 40} 16`
  return <svg viewBox="0 0 1200 32" preserveAspectRatio="xMidYMid slice" className={`wf-divider ${className}`} aria-hidden="true" focusable="false">
    <path d={waves + right} fill="none" stroke={wf.teal} strokeWidth="1.4" opacity=".6" />
    <path d="M520 16H560M640 16H680" stroke={wf.gold} strokeWidth="1.4" />
    <g transform="translate(600 16)">
      <path d="M0 -12C6 -6 6 2 0 8C-6 2 -6 -6 0 -12Z" fill={wf.lotus} />
      <path d="M0 8C-9 6 -15 0 -15 -6C-8 -5 -2 0 0 8ZM0 8C9 6 15 0 15 -6C8 -5 2 0 0 8Z" fill={wf.lotusLight} />
    </g>
  </svg>
}

/** String of small warm lanterns along the header's bottom edge; they glow in turn. */
export function LanternString({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 1200 22" preserveAspectRatio="none" className={`wf-lantern-string ${className}`} aria-hidden="true" focusable="false">
    <path d="M0 4Q150 12 300 4T600 4T900 4T1200 4" fill="none" stroke={wf.goldDeep} strokeWidth=".8" opacity=".55" vectorEffect="non-scaling-stroke" />
    {Array.from({ length: 24 }, (_, i) => {
      const x = 25 + i * 50
      const y = 5 + Math.abs(Math.sin((x / 300) * Math.PI)) * 6
      return <g key={i} transform={`translate(${x} ${r1(y)})`}>
        <rect className="wf-string-lantern" style={delay(-i * 0.4)} x="-3" y="0" width="6" height="9" rx="2.5" fill={[wf.lantern, wf.gold, wf.lotus][i % 3]} />
      </g>
    })}
  </svg>
}

/** Small hanging lotus lamp for the corner of a menu card (the swing is on the HTML wrapper). */
export function LotusLamp({ length = '12px', delaySeconds = 0 }: { length?: string; delaySeconds?: number }) {
  return <span className="wf-lamp" style={{ '--len': length, animationDelay: `${delaySeconds}s` } as CSSProperties}>
    <span className="wf-lamp-thread" />
    <svg viewBox="0 0 24 30" className="wf-lamp-body" focusable="false">
      <ellipse cx="12" cy="10" rx="9" ry="3" fill={wf.goldLight} opacity=".35" />
      <path d="M12 2C14.5 5 15 8 12 11C9 8 9.5 5 12 2Z" fill={wf.lantern} />
      <path d="M12 12C7 18 6 24 12 28C18 24 17 18 12 12Z" fill={wf.lotus} />
      <path d="M12 28C6 27 3 23 3 18C7 19 10 22 12 28ZM12 28C18 27 21 23 21 18C17 19 14 22 12 28Z" fill={wf.lotusLight} />
    </svg>
  </span>
}

/** Lotus on the logo's corner. */
export function LotusLogoMark() {
  return <span className="wf-logo-lotus" aria-hidden="true"><LotusBud className="size-full" /></span>
}

/** Wave rule under a heading (styled in CSS). */
export function WaveRule() {
  return <span className="wf-wave-rule" aria-hidden="true" />
}

/** Photo frame decoration: a string of lanterns along the top and lotus at the corners. */
export function WaterPhotoDecor() {
  const lanterns = Array.from({ length: 11 }, (_, i) => ({ x: 20 + i * 36, y: 6 + Math.sin((i / 10) * Math.PI) * 14 }))
  return <div className="wf-photo-decor" aria-hidden="true">
    <svg viewBox="0 0 400 50" className="wf-photo-lanterns" focusable="false">
      <path d={`M0 4${lanterns.map(({ x, y }) => `L${x} ${r1(y)}`).join('')}L400 4`} fill="none" stroke={wf.goldDeep} strokeWidth="1" opacity=".8" />
      {lanterns.map(({ x, y }, i) => <g key={x} transform={`translate(${x} ${r1(y)})`}>
        <rect className="wf-string-lantern" style={delay(-i * 0.5)} x="-5" y="1" width="10" height="14" rx="4" fill={[wf.lantern, wf.gold, wf.lotus][i % 3]} />
        <path d="M-3 15V19M3 15V19" stroke={wf.goldDeep} strokeWidth="1" />
      </g>)}
    </svg>
    <span className="wf-photo-lotus is-left"><LotusBud className="size-full" /></span>
    <span className="wf-photo-lotus is-right"><LotusBud className="size-full" /></span>
  </div>
}

/* ── Step-card icons (currentColor) ──────────────────────── */

export function BoatIcon({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
    <path d="M3 18H25L28 15L29 18C28 22 25 23 23 23H7C5 23 3.5 21 3 18Z" fill="currentColor" />
    <path d="M26 15C27 10 29 8 30 9" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    <path d="M8 18L6 26M13 18L11 26M18 18L16 26" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" opacity=".6" />
    <circle cx="9" cy="14" r="1.6" fill="currentColor" /><circle cx="14" cy="14" r="1.6" fill="currentColor" /><circle cx="19" cy="14" r="1.6" fill="currentColor" />
  </svg>
}

export function FloatIcon({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
    <path d="M4 22H28L26 26H6Z" fill="currentColor" />
    <path d="M6 22L16 8L26 22" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" />
    {[[9, 18], [12.5, 13], [16, 8], [19.5, 13], [23, 18]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.9" fill="currentColor" />)}
    <path d="M7 29H25" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" opacity=".5" />
  </svg>
}

export function MoonBowlIcon({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
    <circle cx="22" cy="8" r="5" fill="currentColor" opacity=".55" />
    <path d="M4 18H28C27 24 22 28 16 28C10 28 5 24 4 18Z" fill="currentColor" />
    <path d="M7 18C9 14 13 13 16 14C19 13 23 14 25 18" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
  </svg>
}
