import { useId, type CSSProperties } from 'react'
import { r1 } from '@/components/site/seasonal/khmer-shapes'

/*
 * Khmer New Year artwork — "Angkor Sunrise" (Choul Chnam Thmey, mid-April): saffron, gold,
 * sandstone and jasmine white. Rumduol (the national flower), krama checks, the five-colour
 * Buddhist flag of the pagoda fair, the sand stupa (ភ្នំខ្សាច់), the silver water-blessing bowl,
 * the chhoung ball game, jasmine garlands, and Angkor Wat at sunrise.
 * Inline SVG only, no icon library. Deterministic markup (server = client). Anything that
 * moves on phones is animated on an HTML wrapper (transform/opacity); classes inside the SVGs
 * are desktop-only details that the lite profile keeps still. Decorative: callers place these
 * inside aria-hidden containers.
 */

type ArtProps = { className?: string }

export const kn = {
  saffron: '#e8742a',
  saffronDeep: '#b8501a',
  gold: '#f2b632',
  goldLight: '#ffe08a',
  goldDeep: '#a8761f',
  sand: '#ecd9b6',
  sandDeep: '#c9a27a',
  stone: '#6e5238',
  krama: '#c8242c',
  jasmine: '#fffaf0',
  rumduol: '#f5df9a',
  rumduolDeep: '#d9b44a',
  leaf: '#3f8a4c',
  water: '#5fb3d9',
  waterDeep: '#2f7fa8',
  silver: '#d4dde4',
  silverDeep: '#8fa1ae',
  ink: '#3a2414',
}

/** The five colours of the Buddhist flag flown at the pagoda: blue, yellow, red, white, orange. */
export const flagColours = ['#2a6fdb', '#f5c400', '#d22b2b', '#ffffff', '#f08a24']

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` }) as CSSProperties
const safeId = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, '')

/* ── Signature pieces ────────────────────────────────────── */

/** Rumduol (រំដួល), Cambodia's national flower: three thick outer petals around a closed dome. */
export function Rumduol({ className = '' }: ArtProps) {
  return <svg viewBox="-12 -12 24 24" className={`kny-rumduol ${className}`} aria-hidden="true" focusable="false">
    {[0, 120, 240].map(angle => <path key={angle} d="M0 -1.5C-4.2 -3.5 -5 -9.5 0 -11.2C5 -9.5 4.2 -3.5 0 -1.5Z" fill={kn.rumduol} stroke={kn.rumduolDeep} strokeWidth=".7" transform={`rotate(${angle})`} />)}
    <circle r="4.4" fill={kn.goldLight} stroke={kn.rumduolDeep} strokeWidth=".7" />
    <path d="M0 -4.4V4.4M-3.8 -2.2L3.8 2.2M-3.8 2.2L3.8 -2.2" stroke={kn.rumduolDeep} strokeWidth=".5" opacity=".7" />
  </svg>
}

/** A rumduol drawn into a larger picture (no own svg). */
function rumduolAt(x: number, y: number, size: number, key: string | number) {
  return <g key={key} transform={`translate(${x} ${y}) scale(${size / 12})`}>
    {[0, 120, 240].map(angle => <path key={angle} d="M0 -1.5C-4.2 -3.5 -5 -9.5 0 -11.2C5 -9.5 4.2 -3.5 0 -1.5Z" fill={kn.rumduol} stroke={kn.rumduolDeep} strokeWidth=".8" transform={`rotate(${angle})`} />)}
    <circle r="4.4" fill={kn.goldLight} stroke={kn.rumduolDeep} strokeWidth=".8" />
  </g>
}

/** Chhoung (ឈូង): a ball of knotted krama with two long tails, thrown in the New Year game. */
export function ChhoungBall({ className = '' }: ArtProps) {
  const id = safeId(useId())
  return <svg viewBox="0 0 90 50" className={`kny-chhoung ${className}`} focusable="false">
    <defs>
      <pattern id={`${id}-krama`} width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
        <rect width="6" height="6" fill={kn.krama} /><rect width="3" height="3" fill={kn.jasmine} /><rect x="3" y="3" width="3" height="3" fill={kn.jasmine} opacity=".55" />
      </pattern>
    </defs>
    {/* Tails streaming behind the throw. */}
    <path d="M58 22C44 18 30 8 6 10C24 16 36 24 58 27Z" fill={`url(#${id}-krama)`} opacity=".95" />
    <path d="M58 30C42 34 26 44 4 40C22 38 38 30 58 26Z" fill={`url(#${id}-krama)`} opacity=".85" />
    <circle cx="70" cy="26" r="15" fill={`url(#${id}-krama)`} stroke={kn.saffronDeep} strokeWidth="1.2" />
    <path d="M58 24Q63 26 58 29" fill="none" stroke={kn.saffronDeep} strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="65" cy="20" r="4" fill="#fff" opacity=".35" />
  </svg>
}

/** Sand stupa (ភ្នំខ្សាច់) built at the pagoda: tiered sand mound, coloured flags, incense. */
export function SandStupa({ className = '' }: ArtProps) {
  const flags: [number, number, number][] = [[60, 6, 0], [38, 34, 1], [82, 34, 2], [24, 64, 4], [96, 64, 3]]
  return <svg viewBox="0 0 120 124" className={`kny-stupa ${className}`} focusable="false">
    <ellipse cx="60" cy="116" rx="56" ry="7" fill={kn.ink} opacity=".12" />
    <path d="M8 114C14 100 22 96 30 94H90C98 96 106 100 112 114Z" fill={kn.sand} stroke={kn.sandDeep} strokeWidth="1.2" />
    <path d="M22 94C26 82 32 78 38 76H82C88 78 94 82 98 94Z" fill={kn.sand} stroke={kn.sandDeep} strokeWidth="1.2" />
    <path d="M34 76C38 64 44 58 50 56H70C76 58 82 64 86 76Z" fill={kn.sand} stroke={kn.sandDeep} strokeWidth="1.2" />
    <path d="M46 56C49 44 54 34 60 20C66 34 71 44 74 56Z" fill={kn.sand} stroke={kn.sandDeep} strokeWidth="1.2" />
    <path d="M20 104H100M32 86H88M44 67H76" stroke={kn.sandDeep} strokeWidth="1" strokeDasharray="2 3" opacity=".8" />
    {/* Garland of jasmine around the base and a krama tied at the waist. */}
    <path d="M14 108Q60 118 106 108" fill="none" stroke={kn.jasmine} strokeWidth="3.4" strokeDasharray=".1 5" strokeLinecap="round" />
    <path d="M36 80Q60 86 84 80" fill="none" stroke={kn.krama} strokeWidth="3" />
    {/* Incense sticks and candles at the foot. */}
    <path d="M54 114V100M58 114V98M62 114V100M66 114V99" stroke={kn.saffronDeep} strokeWidth="1.2" />
    <circle cx="54" cy="99.5" r="1" fill={kn.saffron} /><circle cx="58" cy="97.5" r="1" fill={kn.saffron} /><circle cx="62" cy="99.5" r="1" fill={kn.saffron} /><circle cx="66" cy="98.5" r="1" fill={kn.saffron} />
    {/* Little flags on sticks: Buddhist flag colours. */}
    {flags.map(([x, y, colour], i) => <g key={x}>
      <path d={`M${x} ${y + 18}V${y}`} stroke={kn.stone} strokeWidth="1.2" />
      <path className="kny-flag-flutter" style={delay(-i * 0.4)} d={`M${x} ${y}L${x + 13} ${y + 3.5}L${x} ${y + 7}Z`} fill={flagColours[colour]} stroke={kn.stone} strokeWidth=".5" />
    </g>)}
  </svg>
}

/** Silver water-blessing bowl (ផ្តិល) with scented water and floating jasmine. */
export function BlessingBowl({ className = '' }: ArtProps) {
  const id = safeId(useId())
  return <svg viewBox="0 0 120 100" className={`kny-bowl ${className}`} focusable="false">
    <defs>
      <linearGradient id={`${id}-silver`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor={kn.silverDeep} /><stop offset=".45" stopColor="#f4f8fb" /><stop offset="1" stopColor={kn.silverDeep} />
      </linearGradient>
    </defs>
    <ellipse cx="60" cy="94" rx="40" ry="5" fill={kn.ink} opacity=".12" />
    {/* Pedestal and bowl with an embossed band. */}
    <path d="M46 92H74L70 80H50Z" fill={`url(#${id}-silver)`} />
    <path d="M14 44H106C104 68 86 82 60 82C34 82 16 68 14 44Z" fill={`url(#${id}-silver)`} stroke={kn.silverDeep} strokeWidth="1" />
    <path d="M18 56Q60 66 102 56" fill="none" stroke={kn.silverDeep} strokeWidth="1.2" strokeDasharray="4 3" />
    <ellipse cx="60" cy="44" rx="46" ry="8" fill={kn.water} />
    <ellipse cx="60" cy="44" rx="46" ry="8" fill="none" stroke={kn.silverDeep} strokeWidth="1.4" />
    {/* Floating jasmine and a rumduol. */}
    {[[42, 43, 3.4], [56, 46, 3], [76, 42, 3.4]].map(([x, y, r]) => <g key={x}>
      {[0, 72, 144, 216, 288].map(angle => <ellipse key={angle} cx={x} cy={y - r * 0.8} rx={r * 0.45} ry={r * 0.8} fill={kn.jasmine} transform={`rotate(${angle} ${x} ${y})`} />)}
      <circle cx={x} cy={y} r={r * 0.35} fill={kn.goldLight} />
    </g>)}
    {rumduolAt(66, 40, 5.5, 'r')}
    {/* Drops of the blessing, falling (desktop sparkle). */}
    {[[30, 20], [60, 12], [88, 24]].map(([x, y], i) => <path key={x} className="kny-drop" style={delay(-i * 0.7)} d={`M${x} ${y}C${x - 3} ${y + 5} ${x - 3} ${y + 9} ${x} ${y + 9}C${x + 3} ${y + 9} ${x + 3} ${y + 5} ${x} ${y}Z`} fill={kn.water} opacity=".85" />)}
  </svg>
}

/** A lotus-bud tower (prasat) of Angkor, with three faint tier lines cut into it. */
function budTower(cx: number, base: number, w: number, h: number) {
  return `M${cx - w} ${base}L${cx - w} ${r1(base - h * 0.32)}C${r1(cx - w * 1.18)} ${r1(base - h * 0.58)} ${r1(cx - w * 0.62)} ${r1(base - h * 0.86)} ${cx} ${r1(base - h)}C${r1(cx + w * 0.62)} ${r1(base - h * 0.86)} ${r1(cx + w * 1.18)} ${r1(base - h * 0.58)} ${cx + w} ${r1(base - h * 0.32)}L${cx + w} ${base}Z`
}

/* Angkor Wat from the west: low stepped galleries with sloping roofs, and five lotus-bud
   towers, the central one tallest. One path, drawn once. */
const angkor = (() => {
  const gallery = (left: number, right: number, bottom: number, wall: number, roof: number) =>
    `M${left} ${bottom}V${bottom - wall}H${right}V${bottom}ZM${left - 4} ${bottom - wall}L${left + 6} ${bottom - wall - roof}H${right - 6}L${right + 4} ${bottom - wall}Z`
  let body = 'M0 100V94H300V100Z' // causeway and moat edge
  body += gallery(22, 278, 94, 7, 5) // third gallery
  body += gallery(62, 238, 82, 6, 5) // second gallery
  body += gallery(94, 206, 71, 5, 4) // the Bakan platform
  body += budTower(84, 82, 8, 36) + budTower(216, 82, 8, 36)
  body += budTower(114, 71, 9, 46) + budTower(186, 71, 9, 46)
  body += budTower(150, 66, 12, 64)
  return { body, base: 100 }
})()

/** Angkor Wat at sunrise, mirrored in its pool. sun: draw the sun behind the central tower. */
export function AngkorSunrise({ className = '', sun = true }: ArtProps & { sun?: boolean }) {
  const id = safeId(useId())
  return <svg viewBox="0 0 300 150" className={`kny-angkor ${className}`} focusable="false">
    <defs>
      <radialGradient id={`${id}-sun`}>
        <stop offset=".55" stopColor={kn.goldLight} /><stop offset=".72" stopColor={kn.gold} stopOpacity=".5" /><stop offset="1" stopColor={kn.gold} stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-stone`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="var(--kny-stone-top, #8a6446)" /><stop offset="1" stopColor="var(--kny-stone, #4a3324)" />
      </linearGradient>
    </defs>
    {sun && <circle cx="150" cy="30" r="30" fill={`url(#${id}-sun)`} />}
    <path d={angkor.body} fill={`url(#${id}-stone)`} />
    {/* The reflecting pool. */}
    <rect x="0" y="100" width="300" height="50" fill="var(--kny-pool, #6fb7d6)" opacity=".55" />
    <path d={angkor.body} fill={`url(#${id}-stone)`} opacity=".28" transform="translate(0 200) scale(1 -1)" />
    {sun && <ellipse cx="150" cy="130" rx="20" ry="4" fill={kn.goldLight} opacity=".55" />}
    <path d="M20 112H100M160 118H260M60 128H140M190 138H280" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" opacity=".45" />
  </svg>
}

/** Buddhist flag on its pole, as flown at the pagoda for the New Year. */
export function FlagPole({ className = '' }: ArtProps) {
  const stripe = (i: number) => `M${18 + i * 12} 14H${30 + i * 12}V52H${18 + i * 12}Z`
  return <svg viewBox="0 0 100 130" className={`kny-flagpole ${className}`} focusable="false">
    <ellipse cx="18" cy="124" rx="16" ry="4" fill={kn.ink} opacity=".12" />
    <path d="M16 124V8" stroke={kn.stone} strokeWidth="3" strokeLinecap="round" />
    <circle cx="16" cy="7" r="3.4" fill={kn.gold} />
    <g className="kny-flag-flutter">
      {[0, 1, 2, 3, 4].map(i => <path key={i} d={stripe(i)} fill={flagColours[i]} stroke={kn.stone} strokeWidth=".4" />)}
      {[0, 1, 2, 3, 4].map(i => <path key={`h${i}`} d={`M78 ${14 + i * 7.6}H92V${21.6 + i * 7.6}H78Z`} fill={flagColours[i]} stroke={kn.stone} strokeWidth=".4" />)}
    </g>
    <path d="M10 124H24" stroke={kn.stone} strokeWidth="4" strokeLinecap="round" />
  </svg>
}

/* The paper star lantern (ផ្កាយ): five points, each folded into a light and a dark facet. */
const STAR_COLOURS: [string, string][] = [['#2a6fdb', '#1c4fa8'], ['#f5c400', '#c99a00'], ['#d22b2b', '#9e1c1c'], ['#2f9e5a', '#1f7340'], ['#c43a9a', '#8f2670']]
const starFacets = Array.from({ length: 5 }, (_, i) => {
  const at = (angle: number, radius: number) => `${r1(Math.cos((angle * Math.PI) / 180) * radius)} ${r1(Math.sin((angle * Math.PI) / 180) * radius)}`
  const tip = -90 + i * 72
  return { left: `M0 0L${at(tip - 36, 19)}L${at(tip, 46)}Z`, right: `M0 0L${at(tip, 46)}L${at(tip + 36, 19)}Z`, colours: STAR_COLOURS[i] }
})

/** Paper star lantern (ផ្កាយ), hung for the New Year: five coloured points, a glowing heart and
 *  paper streamers. hue rotates which colour sits at the top, so a string of stars varies. */
export function StarLantern({ className = '', hue = 0 }: ArtProps & { hue?: number }) {
  const id = safeId(useId())
  return <svg viewBox="-50 -56 100 140" className={`kny-star ${className}`} focusable="false">
    <defs>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0" stopColor="#fffbe6" /><stop offset=".5" stopColor={kn.goldLight} stopOpacity=".9" /><stop offset="1" stopColor={kn.gold} stopOpacity="0" />
      </radialGradient>
    </defs>
    <path d="M0 -56V-46" stroke={kn.goldDeep} strokeWidth="1.4" />
    {/* Paper streamers hanging from the two lower points. */}
    <g className="kny-streamers">
      {[-14, -7, 7, 14].map((x, i) => <path key={x} d={`M${x} 22Q${x + (i % 2 ? 3 : -3)} 44 ${x} 72`} fill="none" stroke={STAR_COLOURS[(i + hue + 2) % 5][0]} strokeWidth="3" strokeLinecap="round" />)}
    </g>
    {starFacets.map(({ left, right }, i) => {
      const [light, dark] = STAR_COLOURS[(i + hue) % 5]
      return <g key={i}><path d={left} fill={light} /><path d={right} fill={dark} /></g>
    })}
    <path d={starFacets.map(({ left, right }) => left + right).join('')} fill="none" stroke="#fff" strokeWidth=".9" strokeLinejoin="round" opacity=".85" />
    <circle r="17" fill={`url(#${id}-glow)`} />
    <circle r="7" fill="#fffbe6" />
  </svg>
}

/** A star lantern hanging on a cord (the swing is on the HTML wrapper). */
export function StarCharm({ length = '10px', delaySeconds = 0, hue = 0 }: { length?: string; delaySeconds?: number; hue?: number }) {
  return <span className="kny-star-charm" style={{ '--len': length, animationDelay: `${delaySeconds}s` } as CSSProperties}>
    <span className="kny-charm-thread" />
    <StarLantern className="kny-star-charm-body" hue={hue} />
  </span>
}

/** Jasmine garland (ភួងម្លិះ) with a rumduol pendant and tassel, as hung at shrines. */
export function JasmineGarland({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 40 110" className={`kny-garland-art ${className}`} focusable="false">
    <path d="M20 0V10" stroke={kn.goldDeep} strokeWidth="1.2" />
    {Array.from({ length: 9 }, (_, i) => <ellipse key={i} cx="20" cy={14 + i * 7} rx={5 - (i % 2) * 0.8} ry="3.6" fill={kn.jasmine} stroke="#e6dcc4" strokeWidth=".6" />)}
    <path d="M14 16H26M14 37H26M14 58H26" stroke={kn.krama} strokeWidth="1.4" />
    {rumduolAt(20, 84, 9, 'r')}
    <path d="M17 94H23L25 108H15Z" fill={kn.saffron} />
    <path d="M18 95V107M20 95V108M22 95V107" stroke={kn.goldLight} strokeWidth=".7" opacity=".8" />
  </svg>
}

/* ── Small decorations ───────────────────────────────────── */

/** Section divider: a krama-check band breaking around a rumduol. */
export function KramaDivider({ className = '' }: ArtProps) {
  let checks = ''
  for (let x = 0; x < 1200; x += 10) if (x < 560 || x > 640) checks += `M${x} 13h5v3h-5ZM${x + 5} 16h5v3h-5Z`
  return <svg viewBox="0 0 1200 32" preserveAspectRatio="xMidYMid slice" className={`kny-divider ${className}`} aria-hidden="true" focusable="false">
    <path d="M0 12.5H560M640 12.5H1200M0 19.5H560M640 19.5H1200" stroke={kn.goldDeep} strokeWidth=".8" opacity=".7" />
    <path d={checks} fill={kn.krama} opacity=".75" />
    {rumduolAt(600, 16, 13, 'center')}
  </svg>
}

/** Buddhist-flag bunting along the header's bottom edge (static triangles, a gentle shimmer). */
export function FlagBunting({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 1200 22" preserveAspectRatio="none" className={`kny-bunting ${className}`} aria-hidden="true" focusable="false">
    <path d="M0 3Q150 9 300 3T600 3T900 3T1200 3" fill="none" stroke={kn.goldDeep} strokeWidth=".8" opacity=".6" vectorEffect="non-scaling-stroke" />
    {Array.from({ length: 40 }, (_, i) => {
      const x = 15 + i * 30
      const y = 3 + Math.abs(Math.sin((x / 300) * Math.PI)) * 4.5
      return <path key={i} d={`M${x - 9} ${r1(y)}L${x + 9} ${r1(y)}L${x} ${r1(y + 13)}Z`} fill={flagColours[i % 5]} stroke={i % 5 === 3 ? '#d8cfc0' : 'none'} strokeWidth=".6" />
    })}
  </svg>
}

/** Small jasmine garland hanging in the corner of a menu card (the swing is on the HTML wrapper). */
export function GarlandCharm({ length = '10px', delaySeconds = 0 }: { length?: string; delaySeconds?: number }) {
  return <span className="kny-charm" style={{ '--len': length, animationDelay: `${delaySeconds}s` } as CSSProperties}>
    <span className="kny-charm-thread" />
    <JasmineGarland className="kny-charm-body" />
  </span>
}

/** Rumduol on the logo's corner. */
export function RumduolLogoMark() {
  return <span className="kny-logo-rumduol" aria-hidden="true"><Rumduol className="size-full" /></span>
}

/** Krama-check rule under a heading (styled in CSS). */
export function KramaRule() {
  return <span className="kny-krama-rule" aria-hidden="true" />
}

/** Photo frame decoration: a jasmine garland swag along the top, rumduol at the corners. */
export function SongkranPhotoDecor() {
  const beads = Array.from({ length: 23 }, (_, i) => ({ x: 10 + i * 17, y: 6 + Math.sin((i / 22) * Math.PI) * 22 }))
  return <div className="kny-photo-decor" aria-hidden="true">
    <svg viewBox="0 0 400 44" className="kny-photo-garland" focusable="false">
      {beads.map(({ x, y }, i) => <ellipse key={x} cx={x} cy={r1(y)} rx="5" ry="3.8" fill={i % 6 === 3 ? kn.krama : kn.jasmine} stroke="#e6dcc4" strokeWidth=".6" />)}
    </svg>
    <span className="kny-photo-rumduol is-left"><Rumduol className="size-full" /></span>
    <span className="kny-photo-rumduol is-right"><Rumduol className="size-full" /></span>
  </div>
}

/* ── Step-card icons (currentColor) ──────────────────────── */

export function ChhoungIcon({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
    <circle cx="21" cy="14" r="7" fill="currentColor" />
    <path d="M15 12C10 10 6 6 2 7C6 10 9 13 15 15ZM15 17C10 19 6 24 2 23C6 21 10 18 15 15.5Z" fill="currentColor" opacity=".55" />
    <path d="M18 9L24 19M24 9L18 19" stroke="#fff" strokeWidth="1.2" opacity=".5" />
  </svg>
}

export function BowlIcon({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
    <path d="M10 4C8.5 6.5 8.5 8 10 8C11.5 8 11.5 6.5 10 4ZM22 6C20.5 8.5 20.5 10 22 10C23.5 10 23.5 8.5 22 6Z" fill="currentColor" opacity=".6" />
    <path d="M4 14H28C27 21 22 25 16 25C10 25 5 21 4 14Z" fill="currentColor" />
    <path d="M12 29H20L19 25H13Z" fill="currentColor" />
  </svg>
}

export function StupaIcon({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
    <path d="M3 29C5 25 7 24 9 24H23C25 24 27 25 29 29ZM8 24C9 21 11 20 13 20H19C21 20 23 21 24 24ZM12 20C13 16 15 12 16 8C17 12 19 16 20 20Z" fill="currentColor" />
    <path d="M16 8V2L21 3.5L16 5" fill="currentColor" stroke="currentColor" strokeWidth="1" strokeLinejoin="round" />
  </svg>
}
