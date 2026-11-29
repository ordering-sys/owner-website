import { useId, type CSSProperties } from 'react'
import { palm, r1 } from '@/components/site/seasonal/khmer-shapes'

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

/** Sand stupa (ភ្នំខ្សាច់) as built at the pagoda for the New Year: a smooth sand mountain with
 *  decorative bands, the Buddhist flag and a little gold parasol on a pole at the top, strings of
 *  small flags running from the top down to the ground, incense and candles on a banana-leaf mat. */
export function SandStupa({ className = '' }: ArtProps) {
  const id = safeId(useId())
  const anchors: [number, number][] = [[10, 116], [26, 120], [44, 123], [76, 123], [94, 120], [110, 116]]
  const streamers = anchors.map(([x, y], i) => {
    const cx = (60 + x) / 2
    const cy = (18 + y) / 2 - 6
    const flagsOnString = Array.from({ length: 5 }, (_, k) => {
      const t = (k + 1) / 6
      const px = (1 - t) * (1 - t) * 60 + 2 * (1 - t) * t * cx + t * t * x
      const py = (1 - t) * (1 - t) * 18 + 2 * (1 - t) * t * cy + t * t * y
      return { d: `M${r1(px - 3)} ${r1(py)}L${r1(px + 3)} ${r1(py)}L${r1(px)} ${r1(py + 5)}Z`, colour: flagColours[(i + k) % 5] }
    })
    return { line: `M60 18Q${r1(cx)} ${r1(cy)} ${x} ${y}`, flagsOnString }
  })
  return <svg viewBox="0 0 120 130" className={`kny-stupa ${className}`} focusable="false">
    <defs>
      <linearGradient id={`${id}-sand`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fbf0d8" /><stop offset=".55" stopColor={kn.sand} /><stop offset="1" stopColor={kn.sandDeep} />
      </linearGradient>
    </defs>
    {/* Banana-leaf mat and the offerings at the foot. */}
    <ellipse cx="60" cy="121" rx="54" ry="7" fill={kn.leaf} opacity=".85" />
    <path d="M10 121H110" stroke="#7bbf63" strokeWidth=".8" opacity=".8" />
    {/* The sand mountain with its bands. */}
    <path d="M16 118C32 112 44 82 52 52C55 40 65 40 68 52C76 82 88 112 104 118Z" fill={`url(#${id}-sand)`} stroke={kn.sandDeep} strokeWidth="1" />
    <path d="M30 104Q60 112 90 104" fill="none" stroke={kn.krama} strokeWidth="3" />
    <path d="M38 86Q60 92 82 86" fill="none" stroke={kn.gold} strokeWidth="2.6" />
    <path d="M45 70Q60 75 75 70" fill="none" stroke={kn.jasmine} strokeWidth="3" strokeDasharray=".1 4" strokeLinecap="round" />
    <path d="M24 112Q60 120 96 112" fill="none" stroke={kn.jasmine} strokeWidth="3.2" strokeDasharray=".1 5" strokeLinecap="round" />
    {/* Strings of little flags from the top of the pole to the ground. */}
    {streamers.map(({ line, flagsOnString }, i) => <g key={i}>
      <path d={line} fill="none" stroke={kn.stone} strokeWidth=".6" opacity=".7" />
      {flagsOnString.map(({ d, colour }, k) => <path key={k} d={d} fill={colour} stroke={colour === '#ffffff' ? '#d8cfc0' : 'none'} strokeWidth=".4" />)}
    </g>)}
    {/* Pole, gold parasol (chhatra) and the Buddhist flag. */}
    <path d="M60 48V4" stroke={kn.stone} strokeWidth="1.6" />
    <path d="M52 22Q60 16 68 22ZM54 18Q60 13 66 18Z" fill={kn.gold} stroke={kn.goldDeep} strokeWidth=".5" />
    <g className="kny-flag-flutter">
      {flagColours.map((colour, i) => <path key={i} d={`M${60 + i * 3} 4H${63 + i * 3}V13H${60 + i * 3}Z`} fill={colour} stroke={kn.stone} strokeWidth=".3" />)}
    </g>
    {/* Incense sticks and candles. */}
    <path d="M52 120V108M56 120V106M64 120V106M68 120V108" stroke={kn.saffronDeep} strokeWidth="1.2" />
    <circle cx="52" cy="107.5" r="1" fill={kn.saffron} /><circle cx="56" cy="105.5" r="1" fill={kn.saffron} /><circle cx="64" cy="105.5" r="1" fill={kn.saffron} /><circle cx="68" cy="107.5" r="1" fill={kn.saffron} />
    <path d="M44 121V113H47V121ZM73 121V113H76V121Z" fill="#fff7dc" /><path d="M45.5 112Q44 110 45.5 108Q47 110 45.5 112ZM74.5 112Q73 110 74.5 108Q76 110 74.5 112Z" fill={kn.gold} />
  </svg>
}

/* ── People: villagers in traditional dress ─────────────── */

export type VillagerPose = 'throw' | 'catch' | 'stand' | 'sampeah'

const SKIN = ['#c98a5c', '#b97a4c', '#d39a6a']

/** A villager drawn into a larger picture, standing on (x, base), facing right (facing = -1: left).
 *  Girls wear a sampot and a sash with flowers in the hair; boys a shirt, sampot chang kben and a
 *  krama. Simple, friendly shapes; no transform is ever animated on these. */
export function Villager({ x, base, scale = 1, facing = 1, kind, pose = 'stand', colours, skin = 0 }: {
  x: number; base: number; scale?: number; facing?: 1 | -1; kind: 'girl' | 'boy'; pose?: VillagerPose
  colours: [string, string]; skin?: number
}) {
  const [main, accent] = colours
  const tone = SKIN[skin % SKIN.length]
  const arm = (d: string) => <path d={d} fill="none" stroke={tone} strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
  return <g transform={`translate(${x} ${base}) scale(${scale * facing} ${scale})`}>
    {kind === 'girl'
      ? <>
        <path d="M-6.5 0L-5 -16H5L6.5 0Z" fill={main} />
        <path d="M-6 -2.5H6" stroke={accent} strokeWidth="1.2" />
        <path d="M-5.5 -16L-5 -27Q0 -29.5 5 -27L5.5 -16Z" fill={accent} />
        <path d="M-5 -27L5 -17" stroke={kn.gold} strokeWidth="2" />
      </>
      : <>
        <path d="M-4 -6V0H-1V-6ZM1 -6V0H4V-6Z" fill={tone} />
        <path d="M-6 -6L-5 -16H5L6 -6Q3 -4 0 -7Q-3 -4 -6 -6Z" fill={main} />
        <path d="M-5.5 -16L-5 -27Q0 -29.5 5 -27L5.5 -16Z" fill={accent} />
        <path d="M-5 -27L4 -18M-3 -27L5 -20" stroke={kn.krama} strokeWidth="1.6" />
      </>}
    {/* Arms by pose. */}
    {pose === 'throw' && <>{arm('M4.5 -25L9 -31L11 -38')}{arm('M-4.5 -25L-7 -17')}</>}
    {pose === 'catch' && <>{arm('M4.5 -25L10 -30L12 -36')}{arm('M-4.5 -25L-1 -31L2 -37')}</>}
    {pose === 'stand' && <>{arm('M4.5 -25L6.5 -17')}{arm('M-4.5 -25L-6.5 -17')}</>}
    {pose === 'sampeah' && <>{arm('M4.5 -25L1 -22')}{arm('M-4.5 -25L-1 -22')}<path d="M0 -21.5L-1.4 -25.5Q0 -28.5 1.4 -25.5Z" fill={tone} /></>}
    {/* Head, hair and a happy face. */}
    <circle cx="0" cy="-33.5" r="6" fill={tone} />
    {kind === 'girl'
      ? <><path d="M-6.2 -33C-6.4 -40 -1 -41.5 0 -41.5C1 -41.5 6.4 -40 6.2 -33C5 -36.5 2 -37.6 0 -37.6C-2 -37.6 -5 -36.5 -6.2 -33Z" fill="#2a1a12" /><circle cx="-1" cy="-42" r="2.8" fill="#2a1a12" /><circle cx="2" cy="-41.5" r="1.3" fill={kn.goldLight} /></>
      : <path d="M-6.2 -34C-6.4 -40.5 -1 -41.2 0 -41.2C1 -41.2 6.4 -40.5 6.2 -34C4.5 -36.5 1 -37 -1 -36.6C-3 -37 -5.5 -36 -6.2 -34Z" fill="#2a1a12" />}
    <circle cx="-2" cy="-33.2" r=".75" fill="#2a1a12" /><circle cx="2.2" cy="-33.2" r=".75" fill="#2a1a12" />
    <path d="M-1.4 -30.6Q0.2 -29.4 1.8 -30.6" fill="none" stroke="#7a3a2a" strokeWidth=".6" strokeLinecap="round" />
    <circle cx="-3.4" cy="-31.4" r="1" fill="#f08aa6" opacity=".45" /><circle cx="3.6" cy="-31.4" r="1" fill="#f08aa6" opacity=".45" />
  </g>
}

/** Two children greeting the New Year with a sampeah (hands joined), beside the sand stupa. */
export function SampeahKids({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 64 50" className={`kny-kids ${className}`} focusable="false">
    <ellipse cx="32" cy="48" rx="28" ry="2.6" fill={kn.ink} opacity=".12" />
    <Villager x={20} base={48} kind="girl" pose="sampeah" colours={['#c8242c', '#f2b632']} />
    <Villager x={44} base={48} kind="boy" pose="sampeah" colours={['#2a5bb8', '#f8f4ea']} skin={1} />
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

  // Carved detail, drawn darker over the stone: tier bands on every tower, the colonnade
  // windows along each gallery, the gateway and the central stairs.
  let shade = ''
  for (const [cx, base, w, h] of [[84, 82, 8, 36], [216, 82, 8, 36], [114, 71, 9, 46], [186, 71, 9, 46], [150, 66, 12, 64]]) {
    for (const [at, width] of [[0.18, 1], [0.32, 1.02], [0.46, 0.98], [0.6, 0.84], [0.72, 0.64], [0.82, 0.44]]) shade += `M${r1(cx - w * width)} ${r1(base - h * at)}h${r1(w * width * 2)}v1h${r1(-w * width * 2)}Z`
    shade += `M${r1(cx - 1.6)} ${base}v${r1(-h * 0.14)}a1.6 1.6 0 0 1 3.2 0v${r1(h * 0.14)}Z`
  }
  for (const [left, right, top, height] of [[26, 274, 88, 5], [66, 234, 77, 4.5], [98, 202, 67, 3.5]]) {
    for (let x = left + 3; x < right - 3; x += 5) if (Math.abs(x - 150) > 9) shade += `M${x} ${top}h1.6v${height}h-1.6Z`
  }
  shade += 'M143 94V87A7 7 0 0 1 157 87V94Z' // the western gateway
  let stairs = 'M145 71L143 82H157L155 71Z'
  for (let y = 72.5; y < 82; y += 2) stairs += `M${r1(144.8 - (y - 71) * 0.18)} ${y}H${r1(155.2 + (y - 71) * 0.18)}`

  // Light catching the roof ridges and the platform edges.
  const light = 'M18 87H282M58 76H242M90 66H210M0 94H300'

  // The causeway with its naga balustrades, running out towards the viewer.
  const causeway = 'M138 100L134 106H166L162 100Z'
  const naga = 'M118 99.5H138M162 99.5H182M118 99.5q-4 -1 -6 -5M182 99.5q4 -1 6 -5'

  // Sugar palms on both banks of the moat (palm() draws small trees: built at 1/1.4 and scaled up).
  const palms = [[10, 70, 3], [26, 54, -2], [276, 62, -3], [292, 74, 2]].map(([x, h, lean]) => palm(x / 1.4, 100 / 1.4, h / 1.4, lean / 1.4))
  return { body, shade, stairs, light, causeway, naga, palms, base: 100 }
})()

/** Angkor Wat at sunrise, mirrored in its pool. sun: draw the sun behind the central tower.
 *  soft: fade the pool out at its sides and bottom, so it sits on a page without a hard box. */
export function AngkorSunrise({ className = '', sun = true, soft = false }: ArtProps & { sun?: boolean; soft?: boolean }) {
  const id = safeId(useId())
  return <svg viewBox="0 0 300 150" className={`kny-angkor ${className}`} focusable="false">
    <defs>
      {soft && <>
        <radialGradient id={`${id}-fade-pool`} cx=".5" cy="0" r=".9">
          <stop offset=".45" stopColor="#fff" /><stop offset="1" stopColor="#fff" stopOpacity="0" />
        </radialGradient>
        <mask id={`${id}-fade`} maskContentUnits="userSpaceOnUse">
          <rect y="100" width="300" height="50" fill={`url(#${id}-fade-pool)`} />
        </mask>
      </>}
      <radialGradient id={`${id}-sun`}>
        <stop offset=".55" stopColor={kn.goldLight} /><stop offset=".72" stopColor={kn.gold} stopOpacity=".5" /><stop offset="1" stopColor={kn.gold} stopOpacity="0" />
      </radialGradient>
      <linearGradient id={`${id}-stone`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="var(--kny-stone-top, #8a6446)" /><stop offset="1" stopColor="var(--kny-stone, #4a3324)" />
      </linearGradient>
    </defs>
    {sun && <circle className="kny-sun-disc" cx="150" cy="30" r="30" fill={`url(#${id}-sun)`} />}
    <g transform="scale(1.4)">
      <path d={angkor.palms.map(p => p.trunk).join('')} fill="none" stroke="var(--kny-stone, #4a3324)" strokeWidth=".9" strokeLinecap="round" opacity=".75" />
      <path d={angkor.palms.map(p => p.leaves).join('')} fill="var(--kny-stone, #4a3324)" opacity=".75" />
    </g>
    <path d={angkor.body} fill={`url(#${id}-stone)`} />
    <path d={angkor.light} stroke="var(--kny-stone-light, #e2c39a)" strokeWidth=".8" opacity=".55" />
    <path d={angkor.shade} fill="var(--kny-stone-deep, #2e1e14)" opacity=".5" />
    <path d={angkor.stairs} fill="none" stroke="var(--kny-stone-deep, #2e1e14)" strokeWidth=".7" opacity=".55" />
    <path d={angkor.causeway} fill={`url(#${id}-stone)`} />
    <path d={angkor.naga} fill="none" stroke="var(--kny-stone-deep, #2e1e14)" strokeWidth="1.2" strokeLinecap="round" opacity=".6" />
    {/* The reflecting pool: a clean mirror image of the temple, broken by ripple lines. */}
    <g mask={soft ? `url(#${id}-fade)` : undefined}>
    <rect x="0" y="100" width="300" height="50" fill="var(--kny-pool, #6fb7d6)" opacity=".55" />
    <g transform="translate(0 200) scale(1 -1)" opacity=".3">
      <path d={angkor.body} fill={`url(#${id}-stone)`} />
      <path d={angkor.shade} fill="var(--kny-stone-deep, #2e1e14)" opacity=".5" />
    </g>
    {sun && <ellipse className="kny-sun-disc" cx="150" cy="130" rx="20" ry="4" fill={kn.goldLight} opacity=".55" />}
    <path d="M20 112H100M160 118H260M60 128H140M190 138H280" stroke="#fff" strokeWidth="1.2" strokeLinecap="round" opacity=".45" />
    </g>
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

/** Section divider: a gold cord hung with little Buddhist-flag pennants, around a rumduol. */
export function FlagDivider({ className = '' }: ArtProps) {
  const pennants = ['', '', '', '', '']
  let cord = ''
  for (const [from, to] of [[0, 560], [640, 1200]] as const) {
    cord += `M${from} 8`
    for (let x = from; x < to; x += 80) cord += `Q${x + 40} 16 ${Math.min(x + 80, to)} 8`
    for (let x = from + 10, i = 0; x < to - 4; x += 20, i++) {
      const t = ((x - from) % 80) / 80
      const y = 8 + 8 * 4 * t * (1 - t) * 0.5
      pennants[i % 5] += `M${r1(x - 6)} ${r1(y)}L${r1(x + 6)} ${r1(y)}L${r1(x)} ${r1(y + 11)}Z`
    }
  }
  return <svg viewBox="0 0 1200 32" preserveAspectRatio="xMidYMid slice" className={`kny-divider ${className}`} aria-hidden="true" focusable="false">
    <path d={cord} fill="none" stroke={kn.goldDeep} strokeWidth="1" opacity=".8" />
    {pennants.map((d, i) => <path key={i} d={d} fill={flagColours[i]} stroke={i === 3 ? '#d8cfc0' : 'none'} strokeWidth=".6" />)}
    {rumduolAt(600, 14, 12, 'center')}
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

/* The story-photo garland: a swag of jasmine buds strung in pairs, a marigold every few buds and
   three tassels (a rose bud on a short jasmine string) hanging at the ends and the middle. */
const garlandAt = (t: number) => ({ x: r1(6 + t * 388), y: r1(5 + Math.sin(t * Math.PI) * 22) })
const garlandBuds = Array.from({ length: 40 }, (_, i) => {
  const t = i / 39
  const { x, y } = garlandAt(t)
  const angle = r1(Math.cos(t * Math.PI) * -28)
  return { x, y, angle, marigold: i % 7 === 3 }
})
const garlandTassels = [0.02, 0.5, 0.98].map(t => garlandAt(t))

/** A sprig of rumduol for the photo corners (120 × 90): a twig, glossy leaves and three flowers. */
export function RumduolSprig({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 120 90" className={className} aria-hidden="true" focusable="false">
    <path d="M4 86Q40 70 70 52Q90 40 112 34M50 64Q52 46 62 32" fill="none" stroke="#6b4a2a" strokeWidth="2.2" strokeLinecap="round" />
    {[[30, 75, -60], [58, 58, -20], [86, 44, -70], [100, 38, 10], [56, 46, 40]].map(([x, y, a]) => <g key={x} transform={`translate(${x} ${y}) rotate(${a})`}>
      <path d="M0 0C-9 -8 -9 -24 0 -32C9 -24 9 -8 0 0Z" fill={kn.leaf} />
      <path d="M0 -2V-29" stroke="#7bbf63" strokeWidth=".9" />
    </g>)}
    {rumduolAt(64, 28, 14, 'a')}
    {rumduolAt(38, 64, 12, 'b')}
    {rumduolAt(100, 30, 11, 'c')}
  </svg>
}

/** Photo frame decoration: a jasmine garland swag along the top, rumduol sprigs at the corners. */
export function SongkranPhotoDecor() {
  return <div className="kny-photo-decor" aria-hidden="true">
    <svg viewBox="0 0 400 56" className="kny-photo-garland" focusable="false">
      <path d={`M${garlandAt(0).x} ${garlandAt(0).y}` + Array.from({ length: 20 }, (_, i) => { const p = garlandAt((i + 1) / 20); return `L${p.x} ${p.y}` }).join('')} fill="none" stroke="#c9b78e" strokeWidth=".8" />
      {garlandTassels.map(({ x, y }) => <g key={x}>
        <path d={`M${x} ${y}V${y + 20}`} stroke="#fffaf0" strokeWidth="3.4" strokeDasharray=".1 3.6" strokeLinecap="round" />
        <path d={`M${x} ${y + 21}c-3 0 -4 4 0 7c4 -3 3 -7 0 -7Z`} fill={kn.krama} />
        <path d={`M${x} ${y + 28}V${y + 31}`} stroke={kn.leaf} strokeWidth="1.2" />
      </g>)}
      {garlandBuds.map(({ x, y, angle, marigold }) => marigold
        ? <g key={x} transform={`translate(${x} ${y})`}><circle r="5" fill="#f08a1c" /><circle r="3" fill="#f6b32a" /><circle r="1.2" fill="#c66a10" /></g>
        : <g key={x} transform={`translate(${x} ${y}) rotate(${angle})`}>
          <path d="M-2.6 0C-4 -2 -3 -5.6 -1.2 -6.4C-.4 -4.6 -.6 -1.6 -2.6 0Z" fill={kn.jasmine} stroke="#d9ceb2" strokeWidth=".5" />
          <path d="M2.6 0C4 -2 3 -5.6 1.2 -6.4C.4 -4.6 .6 -1.6 2.6 0Z" fill={kn.jasmine} stroke="#d9ceb2" strokeWidth=".5" />
          <path d="M-2.6 .6C-1 3 1 3 2.6 .6" fill="none" stroke="#9fbf7a" strokeWidth="1" />
        </g>)}
    </svg>
    <span className="kny-photo-rumduol is-left"><RumduolSprig className="size-full" /></span>
    <span className="kny-photo-rumduol is-right"><RumduolSprig className="size-full" /></span>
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

/* Ox-cart wheel: rim, twelve spokes and the hub, built once. */
const cartWheel = (() => {
  const cx = 50
  const cy = 82
  let spokes = ''
  for (let i = 0; i < 12; i++) {
    const a = (i / 12) * Math.PI * 2
    spokes += `M${r1(cx + Math.cos(a) * 4)} ${r1(cy + Math.sin(a) * 4)}L${r1(cx + Math.cos(a) * 15)} ${r1(cy + Math.sin(a) * 15)}`
  }
  return { cx, cy, spokes }
})()

/** A Khmer ox cart (រទេះគោ) on its way to the pagoda for the New Year: a white ox, a cart with a
 *  curved thatch hood and a big spoked wheel, a Buddhist flag and a jasmine garland. */
export function OxCart({ className = '' }: ArtProps) {
  const thatch = '#c9a06a'
  const wood = '#8a5a2e'
  const woodDark = '#5e3a1a'
  const hide = '#f2ebdd'
  const hideShade = '#d9cdb6'
  const hideLine = '#a88a6a'
  return <svg viewBox="0 0 150 110" className={`kny-oxcart ${className}`} focusable="false">
    <ellipse cx="78" cy="100" rx="70" ry="5" fill={kn.ink} opacity=".12" />
    {/* Shaft from the cart to the yoke on the ox's neck. */}
    <path d="M80 70L124 50" stroke={wood} strokeWidth="3" strokeLinecap="round" />
    {/* Far legs of the ox, a shade darker. */}
    <path d="M100 72V96M122 72V96" stroke={hideShade} strokeWidth="4.2" strokeLinecap="round" />
    {/* The ox: humped back, dewlap, long face, small horns. */}
    <path d="M92 58C92 53 99 51 108 51C111 45 117 43 120 48L124 52L132 54L136 54C140 56 143 62 142 68C141 71 137 71 135 68L129 64C127 69 125 72 121 73L118 76H102C97 76 92 72 92 66Z" fill={hide} stroke={hideLine} strokeWidth="1" strokeLinejoin="round" />
    <path d="M100 74C110 77 116 76 120 72C116 72 108 72 100 70Z" fill={hideShade} />
    <path d="M133 54Q134 48 139 46M130 54Q129 49 125 47" fill="none" stroke={hideLine} strokeWidth="1.6" strokeLinecap="round" />
    <path d="M131 57L138 59L131 60.5Z" fill={hideShade} stroke={hideLine} strokeWidth=".6" />
    <circle cx="137" cy="60" r="1" fill={kn.ink} />
    <path d="M140 66.5h1.5" stroke={kn.ink} strokeWidth="1" strokeLinecap="round" />
    <path d="M92 58Q87 68 90 80" fill="none" stroke={hideLine} strokeWidth="1.2" strokeLinecap="round" />
    <path d="M88 79l2 3l2 -3" fill={hideLine} />
    {/* Near legs and hooves. */}
    <path d="M96 72V96M118 72V96" stroke={hide} strokeWidth="4.4" strokeLinecap="round" />
    <path d="M96 72V96M118 72V96" stroke={hideLine} strokeWidth=".6" opacity=".6" />
    <path d="M93.5 96h5M115.5 96h5M97.5 96h5M119.5 96h5" stroke={kn.ink} strokeWidth="2" strokeLinecap="round" />
    {/* Yoke, and a red tassel at the ox's throat. */}
    <path d="M119 47L127 53" stroke={woodDark} strokeWidth="3.4" strokeLinecap="round" />
    <path d="M128 64V70" stroke={kn.krama} strokeWidth="1.4" />
    <circle cx="128" cy="71" r="2" fill={kn.krama} />
    {/* The cart: plank bed, curved thatch hood with bamboo ribs, jasmine along the edge. */}
    <path d="M14 66H86L84 72H16Z" fill={wood} />
    <path d="M20 66C20 44 32 36 50 36C68 36 80 44 80 66Z" fill={thatch} />
    <path d="M26 66C26 48 36 42 50 42C64 42 74 48 74 66" fill="none" stroke="#a87e48" strokeWidth="1" />
    <path d="M32 66V48M41 66V40M50 66V37M59 66V40M68 66V48" stroke="#a87e48" strokeWidth="1" />
    <path d="M20 64C22 44 34 38 50 38C66 38 78 44 80 64" fill="none" stroke={kn.jasmine} strokeWidth="3" strokeDasharray=".1 4.4" strokeLinecap="round" />
    <path d="M16 72L10 76" stroke={woodDark} strokeWidth="2.4" strokeLinecap="round" />
    {/* Buddhist flag flown from the top of the hood. */}
    <path d="M50 36V14" stroke={woodDark} strokeWidth="1.4" />
    {[0, 1, 2, 3, 4].map(i => <path key={i} d={`M51 ${15 + i * 2.6}h${15 - i}v2.6h${-(15 - i)}Z`} fill={flagColours[i]} />)}
    {/* The big spoked wheel. */}
    <circle cx={cartWheel.cx} cy={cartWheel.cy} r="16" fill="none" stroke={woodDark} strokeWidth="3.4" />
    <circle cx={cartWheel.cx} cy={cartWheel.cy} r="13.4" fill="none" stroke={wood} strokeWidth="1" />
    <path d={cartWheel.spokes} stroke={wood} strokeWidth="1.6" />
    <circle cx={cartWheel.cx} cy={cartWheel.cy} r="4" fill={woodDark} />
    <circle cx={cartWheel.cx} cy={cartWheel.cy} r="1.6" fill={kn.gold} />
  </svg>
}
