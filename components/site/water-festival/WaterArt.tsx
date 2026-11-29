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

/** Racing team colours: hull gradient, shirts, krama headbands, offering sashes. */
const teams = [
  { hull: ['#d8404f', wf.hull, wf.hullDark], shirt: wf.crew, collar: '#1d6f8a', band: '#d8404f', sashes: ['#f2b84b', '#f4efe6', '#3f9a5c'] },
  { hull: ['#3a7fc4', '#245a99', '#163a66'], shirt: '#f2b84b', collar: '#b5781f', band: '#f4efe6', sashes: ['#d8404f', '#f2b84b', '#f4efe6'] },
] as const

const skin = '#8a5a3a'
const wood = '#b07a32'
const woodDark = '#7a5220'

/** A pointed kbach petal (flame / lotus leaf) from (x, y), pointing at angle (degrees, 0 = right). */
function kbach(x: number, y: number, angle: number, length: number, width: number) {
  const a = (angle * Math.PI) / 180
  const along = (d: number, side: number): string => `${r1(x + Math.cos(a) * d - Math.sin(a) * side)} ${r1(y + Math.sin(a) * d + Math.cos(a) * side)}`
  // Leans slightly to one side and curls at the tip, like the flames of Khmer ornament.
  return `M${along(0, -width / 2)}Q${along(length * 0.45, -width)} ${along(length, width * 0.25)}Q${along(length * 0.5, width * 0.7)} ${along(0, width / 2)}Z`
}

/* The bow: a swan-like neck rising from the hull to an Angkor-style naga head. */
const neck = 'M256 57C268 55 273 46 274 36C275 27 277 20 281 17L285 21C282 25 281 31 280.5 38C280 50 274 60 262 63Z'
const head = 'M279 21C278.5 14.5 283 10 289 9.8C294.5 9.6 298.5 12.6 300 16.6L296.4 17.6C294.6 18.6 292.4 19.6 290.6 20.6L293.4 22.6C289.6 24.4 284 24.6 279 21Z'
const crest = [-160, -138, -116, -94, -72].map((angle, i) => kbach(282, 15.5, angle, i === 2 ? 13 : 10.5, 4.6)).join('')
const mane = [[276.2, 26, 196], [275.6, 33, 192], [275.4, 40, 188], [274.2, 47, 186]].map(([x, y, angle]) => kbach(x, y, angle, 6.5, 3.4)).join('')
/* The stern: a slender tail sweeping up into a kbach curl. */
const tail = 'M44 60C30 59 21 50 18 38C16 30 17 22 21 18C23 16 26 16 27 18C23 22 22 30 24 38C27 48 34 54 46 56Z'
const hullPath = 'M28 54Q42 58.5 70 58.5H236Q254 58.5 266 54L263 62.5Q254 67.5 236 67.5H70Q44 67.5 34 62.5Z'
const lotusBand = Array.from({ length: 28 }, (_, i) => r1(56 + i * 7.2)).map(x => `M${x} 63.2Q${r1(x - 2.6)} 61 ${x} 59.4Q${r1(x + 2.6)} 61 ${x} 63.2Z`).join('')

/** Khmer racing boat (ទូក ង), drawn as two layers so it can row on every device:
 *  - the crew layer (people, paddles, splashes) rocks through each stroke as one HTML element
 *    (a composited transform, smooth on phones too);
 *  - the hull layer on top: a long slender hull with a gold lotus-petal band and a painted eye,
 *    a swan-like bow rising to an Angkor-style naga head with a fan crest and a flame mane,
 *    offering sashes tied round the neck, a tail sweeping up into a kbach curl, and a pennant
 *    (team 0) or a tiered parasol (team 1) at the stern.
 *  team picks the colours, so two boats can race each other. */
export function DragonBoat({ className = '', crew = 12, team = 0 }: ArtProps & { crew?: number; team?: number }) {
  const id = safeId(useId())
  const colours = teams[team % teams.length]
  const seats = Array.from({ length: crew }, (_, i) => r1(68 + i * (164 / Math.max(1, crew - 1))))
  const gold = `url(#${id}-gold)`
  const hull = `url(#${id}-hull)`
  return <span className={`wf-dragon-boat ${className}`}>
    <span className="wf-boat-wake" />
    <span className="wf-boat-crew">
      <svg viewBox="0 0 300 90" focusable="false">
        {/* Steersman at the stern with the long steering oar. */}
        <path d="M52 30L24 82" stroke={wood} strokeWidth="2" strokeLinecap="round" />
        <path d="M45 58L47 41Q50 36 54 39L55 58Z" fill={colours.shirt} />
        <circle cx="50.5" cy="33" r="3.4" fill={skin} />
        <path d="M47 31.5H54M47.5 31.5L43 33.5" stroke={colours.band} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M53.5 41L52 32" stroke={skin} strokeWidth="1.8" strokeLinecap="round" />
        {/* Paddlers: leaning into the stroke, team shirts, krama headbands with the tails flying back. */}
        {seats.map(x => <g key={x}>
          <path d={`M${r1(x + 9)} 44L${r1(x - 4)} 72`} stroke={wood} strokeWidth="1.7" strokeLinecap="round" />
          <path d={`M${r1(x - 4)} 72L${r1(x - 8)} 81L${r1(x - 4)} 82.5L${r1(x - 1)} 73Z`} fill={woodDark} />
          <path d={`M${r1(x - 11)} 81q2 -3 4 0M${r1(x - 3)} 82q2 -2.5 4 0`} stroke="#eaf8fc" strokeWidth="1.1" strokeLinecap="round" fill="none" opacity=".7" />
          <path d={`M${r1(x - 4)} 59L${r1(x - 3)} 44Q${r1(x + 1)} 39 ${r1(x + 6)} 42L${r1(x + 5)} 59Z`} fill={colours.shirt} />
          <path d={`M${r1(x - 1)} 42L${r1(x + 6)} 43.5`} stroke={colours.collar} strokeWidth="1.4" strokeLinecap="round" />
          <path d={`M${r1(x + 5)} 43L${r1(x + 9)} 46L${r1(x + 7)} 50`} stroke={skin} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
          <circle cx={r1(x + 4)} cy="36" r="3.2" fill={skin} />
          <path d={`M${r1(x + 0.8)} 34.6H${r1(x + 7.2)}M${r1(x + 1.2)} 34.8L${r1(x - 3)} 36.6`} stroke={colours.band} strokeWidth="1.5" strokeLinecap="round" />
        </g>)}
        {/* The caller dancing at the bow, arms raised to set the rhythm. */}
        <path d="M241 58L243 41Q246 36 250 40L251 58Z" fill={colours.shirt} />
        <circle cx="246.5" cy="33" r="3.4" fill={skin} />
        <path d="M243 31.5H250M243.5 31.5L239 33" stroke={colours.band} strokeWidth="1.6" strokeLinecap="round" />
        <path d="M243.5 41L238 33L239 27M250 41L255 33L254 27" stroke={skin} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      </svg>
    </span>
    <svg viewBox="0 0 300 90" className="wf-boat-hull" focusable="false">
      <defs>
        <linearGradient id={`${id}-hull`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={colours.hull[0]} /><stop offset=".55" stopColor={colours.hull[1]} /><stop offset="1" stopColor={colours.hull[2]} />
        </linearGradient>
        <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor={wf.goldLight} /><stop offset=".6" stopColor={wf.gold} /><stop offset="1" stopColor={wf.goldDeep} />
        </linearGradient>
      </defs>
      {/* Stern: pennant or tiered parasol, then the tail sweeping up into a kbach curl. */}
      {team % 2 === 0
        ? <><path d="M36 56V8" stroke={wf.goldDeep} strokeWidth="1.4" /><path d="M36 8L56 12L48 15L56 18L36 22Z" fill={colours.hull[1]} stroke={wf.gold} strokeWidth=".8" /></>
        : <><path d="M58 56V6" stroke={wf.goldDeep} strokeWidth="1.4" />
          <path d="M47 17Q58 10 69 17ZM49.5 12Q58 6.5 66.5 12ZM52.5 7.5Q58 3.5 63.5 7.5Z" fill={gold} stroke={wf.goldDeep} strokeWidth=".6" />
          <path d="M48 17.5v2M52 17.5v2M56 17.5v2M60 17.5v2M64 17.5v2M68 17.5v2" stroke={wf.gold} strokeWidth=".9" /></>}
      <path d={tail} fill={hull} />
      <path d="M44 58.5C31 57 22.5 49 20 38C18 30 19 23 22.5 19" fill="none" stroke={wf.gold} strokeWidth=".9" />
      <path d={kbach(23, 17.5, 210, 7, 4)} fill={gold} />
      <circle cx="23.6" cy="17.8" r="1.6" fill={wf.goldLight} />
      {/* Long slender hull: gold rails, a band of lotus petals, a painted eye at the bow. */}
      <path d={hullPath} fill={hull} />
      <path d="M30 58Q44 60.6 70 60.6H236Q254 60.6 264 57" fill="none" stroke={colours.hull[2]} strokeWidth="5.2" />
      <path d={lotusBand} fill={gold} />
      <path d="M30 58.6Q44 59.2 70 59.2H236Q254 59.2 265 55M33 63.6Q44 64.4 70 64.4H236Q252 64.4 262 61" fill="none" stroke={wf.gold} strokeWidth=".8" />
      <path d="M258.5 59.8Q261 57.4 264 59.6Q261 61.6 258.5 59.8Z" fill="#fff6dc" /><circle cx="261.4" cy="59.7" r="1" fill="#1a1a1a" />
      {/* Bow: neck with a flame mane and offering sashes, crowned by the naga head. */}
      <path d={mane} fill={gold} stroke={wf.goldDeep} strokeWidth=".4" />
      <path d={neck} fill={hull} />
      <path d="M262 63C274 60 280 50 280.5 38C281 31 282 25 285 21" fill="none" stroke={wf.gold} strokeWidth=".9" />
      <path d="M271.5 50L281 45.6M270 54L280 50.2" stroke={colours.sashes[0]} strokeWidth="2.4" />
      <path d="M272.6 47L280.8 43" stroke={colours.sashes[1]} strokeWidth="1.6" />
      <path className="wf-sash" d="M271.5 50.4Q265 53.5 259 51.5Q255.5 50.5 252 52.5M270 54.4Q264 57.5 258.5 56" fill="none" stroke={colours.sashes[0]} strokeWidth="1.5" strokeLinecap="round" />
      <path className="wf-sash" d="M272.6 47.4Q267 49.5 262 47.6" fill="none" stroke={colours.sashes[2]} strokeWidth="1.3" strokeLinecap="round" />
      <path d={crest} fill={gold} stroke={wf.goldDeep} strokeWidth=".5" />
      <path d={head} fill={hull} stroke={wf.goldDeep} strokeWidth=".5" />
      <path d="M281 20.6C285 22.2 289 21.6 292.4 19.6" fill="none" stroke={wf.gold} strokeWidth=".9" />
      <path d="M284 11.4Q288 9.4 293 10.6" fill="none" stroke={wf.goldLight} strokeWidth=".9" />
      <ellipse cx="290.2" cy="14.2" rx="2" ry="1.4" fill="#fff6dc" /><circle cx="290.7" cy="14.2" r=".9" fill="#1a1a1a" />
      <path d="M296 17.8L297.2 19.4L298 17.4" fill="#fff6dc" />
    </svg>
  </span>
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
    {/* A soft moonlit halo (two faint rings), not sun rays: this is the full moon of the moon salute. */}
    <circle cx="60" cy="60" r="51" fill="none" stroke={wf.moon} strokeWidth="2.4" opacity=".35" />
    <circle cx="60" cy="60" r="56.5" fill="none" stroke={wf.moon} strokeWidth="1.2" opacity=".2" />
    <circle cx="60" cy="60" r="44" fill={`url(#${id}-moon)`} />
    {/* A few small craters for texture. */}
    {[[30, 58, 2.6], [44, 30, 2], [72, 26, 1.8], [92, 60, 2.4], [70, 96, 2], [36, 84, 1.6]].map(([cx, cy, r]) => <circle key={`${cx}-${cy}`} cx={cx} cy={cy} r={r} fill="none" stroke="#e3c47e" strokeWidth=".9" opacity=".55" />)}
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

/* Story-photo lanterns hung along a sagging cord: [x, y] of each lantern's cap. */
const photoLanterns = Array.from({ length: 9 }, (_, i) => ({ x: 28 + i * 43, y: r1(6 + Math.sin((i / 8) * Math.PI) * 16) }))
const photoCord = 'M0 3' + photoLanterns.map(({ x, y }, i) => {
  const prevX = i === 0 ? 0 : photoLanterns[i - 1].x
  return `Q${r1((prevX + x) / 2)} ${r1(y + 6)} ${x} ${y}`
}).join('') + `Q${r1((photoLanterns[photoLanterns.length - 1].x + 400) / 2)} 14 400 3`

/** One ribbed paper lantern: gold caps, a round body with ribs, a soft glow and a tassel. */
function paperLantern(colour: string, key: number) {
  return <g key={key}>
    <circle cy="13" r="12" fill={colour} opacity=".22" />
    <path d="M-3 1H3V4H-3Z" fill={wf.goldDeep} />
    <path d="M-7 13C-7 7 -4.5 4 0 4C4.5 4 7 7 7 13C7 19 4.5 22 0 22C-4.5 22 -7 19 -7 13Z" fill={colour} />
    <path d="M0 4.5V21.5M-3.6 5.4Q-6 13 -3.6 20.6M3.6 5.4Q6 13 3.6 20.6" fill="none" stroke="#fff6dc" strokeWidth=".7" opacity=".55" />
    <path d="M-3 22H3V24.5H-3Z" fill={wf.goldDeep} />
    <path d="M0 24.5V30M-1.2 26V30M1.2 26V30" stroke={colour} strokeWidth=".9" />
  </g>
}

/** A corner of lotus for the story photo (150 × 90): pads, an open flower and a tall bud. */
export function PhotoLotusCorner({ className = '' }: ArtProps) {
  const petals: [number, number, string][] = [[-70, 26, wf.lotus], [70, 26, wf.lotus], [-45, 32, wf.lotus], [45, 32, wf.lotus], [-20, 35, wf.lotusLight], [20, 35, wf.lotusLight], [0, 37, '#ffe3ec']]
  return <svg viewBox="0 0 150 90" className={className} aria-hidden="true" focusable="false">
    {/* Back pad, a bud on a tall stem, then the front pad and the open flower. */}
    <path d="M100 80L94 73C78 72 70 78 72 82C76 88 120 88 128 83C134 78 122 72 106 73Z" fill="#2c7a46" />
    <path d="M112 80Q116 50 110 30" fill="none" stroke="#2c7a46" strokeWidth="2" strokeLinecap="round" />
    <path d="M110 31C102 26 102 12 110 2C118 12 118 26 110 31Z" fill={wf.lotus} />
    <path d="M110 31C106 24 106 14 110 7C114 14 114 24 110 31Z" fill={wf.lotusLight} />
    <path d="M60 84L50 75C26 74 10 80 12 85C16 92 104 92 112 86C118 80 98 74 70 75Z" fill={wf.leaf} />
    <path d="M18 85Q60 90 106 85M60 84L30 80M60 84L90 79M60 84L44 89M60 84L80 89" fill="none" stroke="#7cc98f" strokeWidth=".9" opacity=".7" />
    <g transform="translate(58 78)">
      {petals.map(([angle, length, fill]) => <path key={angle} d={`M0 0C-11 -${r1(length * 0.3)} -9 -${r1(length * 0.8)} 0 -${length}C9 -${r1(length * 0.8)} 11 -${r1(length * 0.3)} 0 0Z`} fill={fill} stroke="#d4527f" strokeWidth=".6" transform={`rotate(${angle})`} />)}
      <path d="M-5 -24l-1 -5M0 -26v-5M5 -24l1 -5" stroke={wf.gold} strokeWidth="1.3" strokeLinecap="round" />
    </g>
  </svg>
}

/** Photo frame decoration: a cord of paper lanterns along the top and lotus at the lower corners. */
export function WaterPhotoDecor() {
  return <div className="wf-photo-decor" aria-hidden="true">
    <svg viewBox="0 0 400 50" className="wf-photo-lanterns" focusable="false">
      <path d={photoCord} fill="none" stroke={wf.goldDeep} strokeWidth="1" opacity=".85" />
      {photoLanterns.map(({ x, y }, i) => <g key={x} transform={`translate(${x} ${y})`}>
        <g className="wf-string-lantern" style={delay(-i * 0.5)}>{paperLantern([wf.lantern, wf.gold, wf.lotus][i % 3], i)}</g>
      </g>)}
    </svg>
    <span className="wf-photo-lotus is-left"><PhotoLotusCorner className="size-full" /></span>
    <span className="wf-photo-lotus is-right"><PhotoLotusCorner className="size-full" /></span>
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

/** The bow of a racing boat, close up (map page): the naga head on its tall neck, gold crest and
 *  mane, offering sashes, the painted eye and the caller dancing at the front, cutting the water.
 *  The hull fades out to the left, as if the rest of the long boat runs out of the picture. */
export function NagaProw({ className = '' }: ArtProps) {
  const id = safeId(useId())
  const colours = teams[0]
  const gold = `url(#${id}-gold)`
  const hull = `url(#${id}-hull)`
  return <svg viewBox="196 -4 110 86" className={`wf-scene ${className}`} focusable="false">
    <defs>
      <linearGradient id={`${id}-hull`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={colours.hull[0]} /><stop offset=".55" stopColor={colours.hull[1]} /><stop offset="1" stopColor={colours.hull[2]} />
      </linearGradient>
      <linearGradient id={`${id}-gold`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor={wf.goldLight} /><stop offset=".6" stopColor={wf.gold} /><stop offset="1" stopColor={wf.goldDeep} />
      </linearGradient>
      <linearGradient id={`${id}-fade`} x1="196" y1="0" x2="236" y2="0" gradientUnits="userSpaceOnUse">
        <stop offset="0" stopColor="#fff" stopOpacity="0" /><stop offset="1" stopColor="#fff" />
      </linearGradient>
      <mask id={`${id}-mask`} maskUnits="userSpaceOnUse" x="196" y="-4" width="110" height="86">
        <rect x="196" y="-4" width="110" height="86" fill={`url(#${id}-fade)`} />
      </mask>
    </defs>
    {/* The river, and the bow wave spreading back along the hull. */}
    <path d="M196 72Q230 66 262 66Q276 66 296 72" fill="none" stroke={wf.teal} strokeWidth="2" strokeLinecap="round" opacity=".45" mask={`url(#${id}-mask)`} />
    <path d="M214 78H286M236 82H272" stroke={wf.teal} strokeWidth="1.6" strokeLinecap="round" opacity=".35" />
    <g mask={`url(#${id}-mask)`}>
      {/* The caller at the bow, arms raised to set the rhythm. */}
      <path d="M241 58L243 41Q246 36 250 40L251 58Z" fill={colours.shirt} />
      <circle cx="246.5" cy="33" r="3.4" fill={skin} />
      <path d="M243 31.5H250M243.5 31.5L239 33" stroke={colours.band} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M243.5 41L238 33L239 27M250 41L255 33L254 27" stroke={skin} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" fill="none" />
      <path d={hullPath} fill={hull} />
      <path d="M200 60.6H236Q254 60.6 264 57" fill="none" stroke={colours.hull[2]} strokeWidth="5.2" />
      <path d={lotusBand} fill={gold} />
      <path d="M200 59.2H236Q254 59.2 265 55M200 64.4H236Q252 64.4 262 61" fill="none" stroke={wf.gold} strokeWidth=".8" />
    </g>
    <path d="M258.5 59.8Q261 57.4 264 59.6Q261 61.6 258.5 59.8Z" fill="#fff6dc" /><circle cx="261.4" cy="59.7" r="1" fill="#1a1a1a" />
    {/* Spray where the bow cuts the water. */}
    <path d="M266 64q4 -3 7 -1M268 67q5 -2 9 1" fill="none" stroke="#eaf8fc" strokeWidth="1.2" strokeLinecap="round" opacity=".8" />
    {[[274, 60, 1.1], [278, 63, .9], [271, 58, .8]].map(([x, y, r]) => <circle key={x} cx={x} cy={y} r={r} fill={wf.teal} opacity=".55" />)}
    {/* Neck with a flame mane and offering sashes, crowned by the naga head. */}
    <path d={mane} fill={gold} stroke={wf.goldDeep} strokeWidth=".4" />
    <path d={neck} fill={hull} />
    <path d="M262 63C274 60 280 50 280.5 38C281 31 282 25 285 21" fill="none" stroke={wf.gold} strokeWidth=".9" />
    <path d="M271.5 50L281 45.6M270 54L280 50.2" stroke={colours.sashes[0]} strokeWidth="2.4" />
    <path d="M272.6 47L280.8 43" stroke={colours.sashes[1]} strokeWidth="1.6" />
    <path d="M271.5 50.4Q265 53.5 259 51.5Q255.5 50.5 252 52.5M270 54.4Q264 57.5 258.5 56" fill="none" stroke={colours.sashes[0]} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M272.6 47.4Q267 49.5 262 47.6" fill="none" stroke={colours.sashes[2]} strokeWidth="1.3" strokeLinecap="round" />
    <path d={crest} fill={gold} stroke={wf.goldDeep} strokeWidth=".5" />
    <path d={head} fill={hull} stroke={wf.goldDeep} strokeWidth=".5" />
    <path d="M281 20.6C285 22.2 289 21.6 292.4 19.6" fill="none" stroke={wf.gold} strokeWidth=".9" />
    <path d="M284 11.4Q288 9.4 293 10.6" fill="none" stroke={wf.goldLight} strokeWidth=".9" />
    <ellipse cx="290.2" cy="14.2" rx="2" ry="1.4" fill="#fff6dc" /><circle cx="290.7" cy="14.2" r=".9" fill="#1a1a1a" />
    <path d="M296 17.8L297.2 19.4L298 17.4" fill="#fff6dc" />
  </svg>
}
