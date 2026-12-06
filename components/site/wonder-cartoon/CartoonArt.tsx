/*
 * Wonderful Cartoon artwork ("Storybook World"): puffy clouds, peaked mountains, rolling hills
 * with round lollipop trees and little pagodas, a winding road, a cozy cottage, a cluster of
 * spotted mushrooms and butterflies. Hand-drawn inline SVG, no icon library, no image files,
 * deterministic markup (server = client).
 *
 * Every colour is a CSS variable (--wc-…, app/wonder-cartoon.css), so the same drawings are a
 * sunny valley in light mode and an enchanted night forest in dark mode (windows and mushrooms
 * glow). Shapes are shaded like a 3D cartoon, lit from the upper left: colour-free gradient
 * overlays (sphere, cylinder, vertical, mist) give balls, columns, walls and distance their volume. The drawings never animate; floating,
 * drifting and fluttering happen on the HTML element that holds them. Decorative only.
 */

import { useId } from 'react'

type ArtProps = { className?: string }

const svgProps = { 'aria-hidden': true, focusable: false } as const

/*
 * Volume: colour-free light/shadow gradients laid over a flat fill, so one set of definitions
 * shades any colour (and both day and night tokens):
 * - sphere: a highlight up-left fading to a shadowed rim (tree crowns, mushroom caps, wings);
 * - cylinder: lit on the left, shadowed on the right (stems, chimneys, towers);
 * - vertical: lit top, shadowed foot (walls, roofs, clouds, hills);
 * - mist: the haze colour rising from the foot (distance).
 * Ids come from useId, so every drawing on the page has its own.
 */
function useShadeId() {
  return `wc${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
}
function ShadeDefs({ id }: { id: string }) {
  return <defs>
    <radialGradient id={`${id}s`} cx=".36" cy=".3" r=".8">
      <stop offset="0" stopColor="#fff" stopOpacity=".55" />
      <stop offset=".4" stopColor="#fff" stopOpacity="0" />
      <stop offset=".75" stopColor="#000" stopOpacity=".06" />
      <stop offset="1" stopColor="#000" stopOpacity=".28" />
    </radialGradient>
    <linearGradient id={`${id}c`} x1="0" x2="1" y1="0" y2="0">
      <stop offset="0" stopColor="#fff" stopOpacity=".32" />
      <stop offset=".35" stopColor="#fff" stopOpacity=".06" />
      <stop offset=".7" stopColor="#000" stopOpacity=".06" />
      <stop offset="1" stopColor="#000" stopOpacity=".26" />
    </linearGradient>
    <linearGradient id={`${id}v`} x1="0" x2="0" y1="0" y2="1">
      <stop offset="0" stopColor="#fff" stopOpacity=".3" />
      <stop offset=".5" stopColor="#fff" stopOpacity="0" />
      <stop offset="1" stopColor="#000" stopOpacity=".2" />
    </linearGradient>
    <linearGradient id={`${id}m`} x1="0" x2="0" y1="0" y2="1">
      <stop offset=".35" style={{ stopColor: col.haze }} stopOpacity="0" />
      <stop offset="1" style={{ stopColor: col.haze }} stopOpacity=".7" />
    </linearGradient>
  </defs>
}
const shade = (id: string) => ({ sphere: `url(#${id}s)`, cyl: `url(#${id}c)`, vert: `url(#${id}v)`, mist: `url(#${id}m)` })

const v = (name: string, fallback: string) => `var(--wc-${name}, ${fallback})`
const col = {
  cloud: v('cloud', '#ffffff'),
  cloudShade: v('cloud-shade', '#cfe6f5'),
  mountFar: v('mountain-far', '#a9d3ea'),
  mount: v('mountain', '#6fb6c9'),
  mountShade: v('mountain-shade', '#4f97ad'),
  snow: v('snow', '#f4fbff'),
  hillFar: v('hill-far', '#8fd3a8'),
  hill: v('hill', '#58c08a'),
  grass: v('grass', '#7fd06a'),
  grassDark: v('grass-dark', '#4fae5a'),
  road: v('road', '#f4efe6'),
  roadEdge: v('road-edge', '#d9cdb8'),
  flower: v('flower', '#ff9a4d'),
  flower2: v('flower-2', '#ff6f8e'),
  coral: v('tree-coral', '#ff8576'),
  green: v('tree-green', '#5cc27a'),
  lime: v('tree-lime', '#b6dd52'),
  trunk: v('trunk', '#9a6b4f'),
  pagoda: v('pagoda', '#ee7a7a'),
  pagodaRoof: v('pagoda-roof', '#c9505a'),
  wall: v('house-wall', '#6fa3a8'),
  wallLight: v('house-wall-light', '#86b9bd'),
  roof: v('house-roof', '#f0a08e'),
  roofDark: v('house-roof-dark', '#d97f6d'),
  trim: v('house-trim', '#fff6ee'),
  brick: v('brick', '#c8705e'),
  window: v('window', '#ffe9b0'),
  door: v('door', '#e0745f'),
  cap: v('mush-cap', '#ff6f8e'),
  capDark: v('mush-cap-dark', '#d94f74'),
  spot: v('mush-spot', '#fff4f7'),
  stem: v('mush-stem', '#fff1df'),
  gill: v('mush-gill', '#f4cfc0'),
  haze: v('haze', '#eaf8ff'),
  wing: v('butterfly', '#ffb347'),
  wing2: v('butterfly-2', '#ffd27a'),
  body: v('butterfly-body', '#5a3b2e'),
}

const light = (o = 0.28) => ({ fill: '#fff', opacity: o })
const dark = (o = 0.14) => ({ fill: '#000', opacity: o })

/* ── Cloud ───────────────────────────────────────────────── */
const cloudPath = 'M22 86C6 86 4 64 20 60C16 40 42 30 56 42C62 18 100 10 116 32C130 18 160 24 160 48C182 44 196 62 186 78C184 84 178 86 170 86Z'

export function PuffyCloud({ className = '' }: ArtProps) {
  const id = useShadeId()
  const s = shade(id)
  return <svg viewBox="0 0 200 100" className={`wc-art ${className}`} {...svgProps}>
    <ShadeDefs id={id} />
    <path d={cloudPath} fill={col.cloud} />
    {/* Lit on top, shaded underneath, so the cloud reads as a soft round mass. */}
    <path d={cloudPath} fill={s.vert} opacity=".8" />
    <path d="M22 86C14 86 9 80 10 73C30 80 80 82 186 76C184 84 178 86 170 86Z" fill={col.cloudShade} />
    <path d="M64 40C72 26 96 22 108 34M30 58C34 50 44 46 52 50" fill="none" stroke="#fff" strokeWidth="5" strokeLinecap="round" opacity=".7" />
  </svg>
}

/* ── Round lollipop tree ─────────────────────────────────── */
export type TreeTone = 'coral' | 'green' | 'lime'
const treeFill: Record<TreeTone, string> = { coral: col.coral, green: col.green, lime: col.lime }

const crown = 'M14 52C6 40 14 20 30 20C34 6 56 6 60 20C76 20 80 42 70 52C74 66 58 76 46 70C38 78 20 74 18 64C12 62 10 56 14 52Z'

export function RoundTree({ className = '', tone = 'coral' }: ArtProps & { tone?: TreeTone }) {
  const id = useShadeId()
  const s = shade(id)
  return <svg viewBox="0 0 80 120" className={`wc-art ${className}`} {...svgProps}>
    <ShadeDefs id={id} />
    <ellipse cx="40" cy="116" rx="20" ry="3.5" {...dark(0.18)} />
    <path d="M40 116C40 100 38 86 42 70M41 92L30 80M41 84L50 74" fill="none" stroke={col.trunk} strokeWidth="5" strokeLinecap="round" />
    <path d="M43 116C43 100 41 86 44 72" fill="none" stroke="#000" strokeWidth="2" strokeLinecap="round" opacity=".16" />
    {/* The crown's shadow falling on the trunk. */}
    <path d="M42 70L41.4 82" stroke="#000" strokeWidth="5.4" strokeLinecap="round" opacity=".28" />
    {/* A ball of leaves: flat colour, then sphere shading (highlight up-left, darker rim). */}
    <path d={crown} fill={treeFill[tone]} />
    <path d={crown} fill={s.sphere} />
    <path d="M70 52C74 66 58 76 46 70C38 78 20 74 18 64C34 70 58 66 70 52Z" {...dark(0.1)} />
    <ellipse cx="32" cy="30" rx="11" ry="7" transform="rotate(-25 32 30)" {...light(0.36)} />
    <circle cx="26" cy="27" r="2.6" {...light(0.6)} />
    <path d="M24 46C28 42 34 42 38 46M50 34C54 30 60 30 64 34" fill="none" stroke="#000" strokeWidth="1.6" strokeLinecap="round" opacity=".1" />
  </svg>
}

/* ── Little pagoda house (as in the valley) ──────────────── */
const pagodaTiers: [number, number, number, number][] = [[14, 62, 32, 26], [18, 38, 24, 18], [22, 18, 16, 14]]

export function PagodaHouse({ className = '' }: ArtProps) {
  const id = useShadeId()
  const s = shade(id)
  return <svg viewBox="0 0 60 92" className={`wc-art ${className}`} {...svgProps}>
    <ShadeDefs id={id} />
    <ellipse cx="30" cy="89" rx="22" ry="3" {...dark(0.18)} />
    {/* Each storey is a box lit from the left; the eave above throws a band of shadow. */}
    {pagodaTiers.map(([x, y, w, h]) => <g key={y}>
      <rect x={x} y={y} width={w} height={h} fill={col.pagoda} />
      <rect x={x} y={y} width={w} height={h} fill={s.cyl} />
      <rect x={x} y={y} width={w} height="4" {...dark(0.18)} />
    </g>)}
    {/* Roofs with upturned eaves. */}
    <path d="M4 64Q12 62 16 56H44Q48 62 56 64Q54 60 52 60H8Q6 60 4 64Z" fill={col.pagodaRoof} />
    <path d="M8 40Q15 38 18 33H42Q45 38 52 40Q50 36 48 36H12Q10 36 8 40Z" fill={col.pagodaRoof} />
    <path d="M12 20Q19 18 22 13H38Q41 18 48 20Q46 16 44 16H16Q14 16 12 20Z" fill={col.pagodaRoof} />
    <path d="M30 2L32 13H28Z" fill={col.pagodaRoof} />
    <rect x="25" y="70" width="10" height="18" rx="5" fill={col.window} />
    <rect x="22" y="43" width="6" height="8" rx="1" fill={col.window} /><rect x="32" y="43" width="6" height="8" rx="1" fill={col.window} />
    <rect x="27" y="22" width="6" height="7" rx="1" fill={col.window} />
  </svg>
}

/* ── Cozy cottage ────────────────────────────────────────── */
export function CozyCottage({ className = '' }: ArtProps) {
  const id = useShadeId()
  const s = shade(id)
  return <svg viewBox="0 0 170 150" className={`wc-art ${className}`} {...svgProps}>
    <ShadeDefs id={id} />
    <ellipse cx="88" cy="144" rx="78" ry="6" {...dark(0.2)} />
    {/* Chimney behind the roof, a round brick column. */}
    <rect x="114" y="18" width="16" height="40" fill={col.brick} />
    <rect x="114" y="18" width="16" height="40" fill={s.cyl} />
    <rect x="111" y="14" width="22" height="7" rx="2" fill={col.brick} />
    <rect x="111" y="14" width="22" height="7" rx="2" fill={s.vert} />
    {/* Main house and its big roof; the roof's overhang shades the top of the wall. */}
    <rect x="22" y="70" width="128" height="72" fill={col.wall} />
    <rect x="22" y="70" width="128" height="72" fill={s.vert} />
    <rect x="100" y="70" width="50" height="72" {...dark(0.14)} />
    <rect x="22" y="76" width="128" height="9" {...dark(0.16)} />
    <path d="M12 76L76 18L160 76Z" fill={col.roof} />
    <path d="M12 76L76 18L160 76Z" fill={s.vert} />
    <path d="M76 18L160 76H130Z" {...dark(0.14)} />
    <path d="M12 76H160" stroke={col.roofDark} strokeWidth="5" strokeLinecap="round" />
    <path d="M44 56Q76 50 110 56M58 42Q78 38 96 42M30 68Q78 62 136 68" fill="none" stroke={col.roofDark} strokeWidth="1.6" opacity=".6" />
    {/* Front gable (nearer, so brighter) with an arched window. */}
    <rect x="28" y="66" width="56" height="76" fill={col.wallLight} />
    <rect x="28" y="66" width="56" height="76" fill={s.cyl} opacity=".7" />
    <path d="M28 78L56 44L84 78V86H28Z" {...dark(0.14)} />
    <path d="M18 78L56 30L94 78Z" fill={col.roof} />
    <path d="M18 78L56 30L94 78Z" fill={s.vert} />
    <path d="M56 30L94 78H80Z" {...dark(0.12)} />
    <path d="M18 78L56 30L94 78" fill="none" stroke={col.roofDark} strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" />
    {/* Windows are set into the wall: a glowing pane with a shaded rim. */}
    <path d="M48 70V58A8 8 0 0 1 64 58V70Z" fill={col.window} />
    <path d="M48 70V58A8 8 0 0 1 64 58V70Z" fill={s.sphere} opacity=".7" stroke={col.trim} strokeWidth="2.4" />
    <path d="M56 50V70M48 62H64" stroke={col.trim} strokeWidth="1.6" />
    {/* Door under a little porch roof that casts its shadow on it. */}
    <path d="M42 142V112A10 10 0 0 1 62 112V142Z" fill={col.door} />
    <path d="M42 142V112A10 10 0 0 1 62 112V142Z" fill={s.cyl} />
    <circle cx="58" cy="128" r="1.6" fill={col.trim} />
    <path d="M36 104H68V110H36Z" {...dark(0.18)} />
    <path d="M34 104H70L66 98H38Z" fill={col.roofDark} />
    {/* Bay window with panes and flowers. */}
    <rect x="98" y="94" width="42" height="32" rx="3" fill={col.window} />
    <rect x="98" y="94" width="42" height="32" rx="3" fill={s.sphere} opacity=".7" stroke={col.trim} strokeWidth="3" />
    <path d="M112 94V126M126 94V126M98 110H140" stroke={col.trim} strokeWidth="1.8" />
    <rect x="96" y="126" width="46" height="6" rx="2" fill={col.trim} />
    <rect x="96" y="130" width="46" height="4" {...dark(0.12)} />
    {[[100, 1], [107, 2], [114, 1], [121, 2], [128, 1], [135, 2]].map(([x, k]) => <circle key={x} cx={x} cy={124} r="3.2" fill={k === 1 ? col.flower2 : '#fff'} />)}
    {/* Window by the door, and round bushes along the wall. */}
    <rect x="70" y="112" width="12" height="16" rx="2" fill={col.window} />
    <rect x="70" y="112" width="12" height="16" rx="2" fill={s.sphere} opacity=".7" stroke={col.trim} strokeWidth="2" />
    {[[24, 138, 10], [86, 140, 8], [150, 138, 11], [160, 142, 7]].map(([x, y, r]) => <g key={x}>
      <circle cx={x} cy={y} r={r} fill={col.green} />
      <circle cx={x} cy={y} r={r} fill={s.sphere} />
    </g>)}
    {[[20, 132], [28, 134], [146, 132], [154, 135]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="2.2" fill={col.flower2} />)}
  </svg>
}

/* ── Spotted mushrooms ───────────────────────────────────── */
function mushroom(cx: number, base: number, s: number) {
  const capW = 30 * s
  const capH = 22 * s
  const stemW = 9 * s
  const stemH = 30 * s
  const capY = base - stemH
  return {
    stem: `M${cx - stemW} ${base}Q${cx - stemW * 1.2} ${capY + 4 * s} ${cx - stemW * 0.8} ${capY}H${cx + stemW * 0.8}Q${cx + stemW * 1.2} ${capY + 4 * s} ${cx + stemW} ${base}Z`,
    gill: `M${cx - capW * 0.92} ${capY}Q${cx} ${capY + 9 * s} ${cx + capW * 0.92} ${capY}Z`,
    cap: `M${cx - capW} ${capY + 1}C${cx - capW} ${capY - capH * 1.3} ${cx + capW} ${capY - capH * 1.3} ${cx + capW} ${capY + 1}Q${cx} ${capY + 6 * s} ${cx - capW} ${capY + 1}Z`,
    capShade: `M${cx + capW * 0.2} ${capY - capH * 0.95}C${cx + capW * 0.9} ${capY - capH * 0.8} ${cx + capW} ${capY - capH * 0.2} ${cx + capW} ${capY + 1}Q${cx + capW * 0.5} ${capY + 4 * s} ${cx + capW * 0.1} ${capY + 4.5 * s}C${cx + capW * 0.6} ${capY - capH * 0.3} ${cx + capW * 0.5} ${capY - capH * 0.7} ${cx + capW * 0.2} ${capY - capH * 0.95}Z`,
    spots: [[-0.5, -0.55, 4.2], [0.1, -0.78, 3.4], [0.55, -0.45, 3.8], [-0.15, -0.3, 2.6], [-0.78, -0.18, 2.2]].map(([dx, dy, r]) => [cx + dx * capW, capY + dy * capH, r * s] as const),
    shine: [cx - capW * 0.45, capY - capH * 0.72, capW * 0.22, capH * 0.12] as const,
  }
}
const mushrooms = [mushroom(92, 112, 1.3), mushroom(42, 114, 0.95), mushroom(70, 118, 0.6)]

export function MushroomCluster({ className = '' }: ArtProps) {
  const id = useShadeId()
  const s = shade(id)
  return <svg viewBox="0 0 140 124" className={`wc-art ${className}`} {...svgProps}>
    <ShadeDefs id={id} />
    <ellipse cx="72" cy="118" rx="62" ry="5" {...dark(0.2)} />
    {mushrooms.map((m, i) => <g key={i}>
      {/* A round stem, darker just under the cap where the cap shades it. */}
      <path d={m.stem} fill={col.stem} />
      <path d={m.stem} fill={s.cyl} />
      <path d={m.gill} fill={col.gill} />
      <path d={m.gill} {...dark(0.12)} />
      {/* A domed cap: sphere shading, with spots that sit on the dome. */}
      <path d={m.cap} fill={col.cap} />
      <path d={m.cap} fill={s.sphere} />
      <path d={m.capShade} fill={col.capDark} opacity=".35" />
      {m.spots.map(([x, y, r]) => <g key={`${x}-${y}`}>
        <ellipse cx={x + r * 0.2} cy={y + r * 0.25} rx={r} ry={r * 0.8} {...dark(0.14)} />
        <ellipse cx={x} cy={y} rx={r} ry={r * 0.8} fill={col.spot} opacity=".95" />
      </g>)}
      <ellipse cx={m.shine[0]} cy={m.shine[1]} rx={m.shine[2]} ry={m.shine[3]} transform={`rotate(-20 ${m.shine[0]} ${m.shine[1]})`} {...light(0.45)} />
    </g>)}
    {/* Grass tufts and tiny flowers at the foot. */}
    <path d="M8 118Q12 104 14 118M16 118Q22 100 22 118M118 118Q122 102 126 118M128 118Q134 106 134 118M52 120Q56 108 58 120" fill="none" stroke={col.grassDark} strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="24" cy="112" r="2.6" fill={col.flower} /><circle cx="116" cy="110" r="2.4" fill={col.flower2} />
  </svg>
}

/* ── Butterfly ───────────────────────────────────────────── */
const wings: [string, 'a' | 'b'][] = [
  ['M31 24C24 4 4 2 4 14C4 24 16 28 30 27Z', 'a'], ['M33 24C40 4 60 2 60 14C60 24 48 28 34 27Z', 'a'],
  ['M30 29C18 30 10 40 16 46C22 50 28 40 31 31Z', 'b'], ['M34 29C46 30 54 40 48 46C42 50 36 40 33 31Z', 'b'],
]

export function StoryButterfly({ className = '' }: ArtProps) {
  const id = useShadeId()
  const s = shade(id)
  return <svg viewBox="0 0 64 52" className={`wc-art ${className}`} {...svgProps}>
    <ShadeDefs id={id} />
    {wings.map(([d, k]) => <g key={d}>
      <path d={d} fill={k === 'a' ? col.wing : col.wing2} />
      <path d={d} fill={s.sphere} />
    </g>)}
    <circle cx="16" cy="14" r="4" fill="#fff" opacity=".55" /><circle cx="48" cy="14" r="4" fill="#fff" opacity=".55" />
    <circle cx="21" cy="40" r="2.4" fill="#fff" opacity=".5" /><circle cx="43" cy="40" r="2.4" fill="#fff" opacity=".5" />
    <path d="M32 20V40" stroke={col.body} strokeWidth="3.4" strokeLinecap="round" />
    <path d="M31 20Q27 10 23 8M33 20Q37 10 41 8" fill="none" stroke={col.body} strokeWidth="1.3" strokeLinecap="round" />
  </svg>
}

/* ── Mushroom mark (beside section labels) ───────────────── */
export function MushroomMark({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 24 24" className={`season-label-mark wc-mark ${className}`} {...svgProps}>
    <path d="M9.5 22Q9 16 10 13H14Q15 16 14.5 22Z" fill={col.stem} stroke={col.capDark} strokeWidth=".8" />
    <path d="M2.5 13C2.5 4 21.5 4 21.5 13Q12 15.5 2.5 13Z" fill={col.cap} />
    <circle cx="8" cy="9" r="1.7" fill={col.spot} /><circle cx="14" cy="7.4" r="1.4" fill={col.spot} /><circle cx="17" cy="10.6" r="1.3" fill={col.spot} />
  </svg>
}

/* ── Heading rule: a winding garden path with flowers ────── */
const ruleFlowers: [number, number, 'a' | 'b'][] = [[34, 4, 'a'], [62, 11, 'b'], [84, 3.6, 'a'], [106, 11, 'b'], [134, 4, 'a']]

export function FlowerPathRule({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 168 16" className={`season-heading-rule wc-rule ${className}`} {...svgProps}>
    <path d="M4 8C24 2 40 14 60 8S100 2 120 8S152 14 164 8" fill="none" stroke={col.grassDark} strokeWidth="2.6" strokeLinecap="round" />
    {ruleFlowers.map(([x, y, k]) => <g key={x}>
      {[0, 72, 144, 216, 288].map(a => <circle key={a} cx={x + Math.round(Math.cos((a * Math.PI) / 180) * 26) / 10} cy={y + Math.round(Math.sin((a * Math.PI) / 180) * 26) / 10} r="1.9" fill={k === 'a' ? col.flower2 : col.flower} />)}
      <circle cx={x} cy={y} r="1.5" fill="#ffe27a" />
    </g>)}
  </svg>
}

/* ── Landscapes (hero and footer backdrops) ──────────────── */

/** Far peaks with snow caps, tall and pointed like the valley in the reference. */
const farRange = 'M0 420V250L90 170L160 230L260 90L340 200L420 150L520 260L640 120L720 210L800 60L880 200L960 150L1060 250L1150 110L1240 220L1320 40L1400 200L1480 160L1600 240V420Z'
const nearRange = 'M0 420V300L120 230L200 290L330 180L430 300L560 240L690 320L1010 300L1130 220L1250 300L1380 200L1500 280L1600 250V420Z'
/* The sun is up-left of the peaks, so each peak's right-hand face is in shade: from the summit
   down the right ridge, then straight back down to the foot below the summit. */
const farShade = 'M260 90L340 200L300 420H262ZM640 120L720 210L680 420H642ZM800 60L880 200L840 420H802ZM1150 110L1240 220L1200 420H1152ZM1320 40L1400 200L1360 420H1322ZM90 170L160 230L130 420H92ZM420 150L520 260L470 420H422ZM1480 160L1600 240V420H1482Z'
const nearShade = 'M120 230L200 290L170 420H122ZM330 180L430 300L400 420H332ZM560 240L690 320L640 420H562ZM1130 220L1250 300L1210 420H1132ZM1380 200L1500 280L1460 420H1382Z'

export function StoryMountains({ className = '' }: ArtProps) {
  const id = useShadeId()
  const s = shade(id)
  return <svg viewBox="0 0 1600 420" preserveAspectRatio="xMidYMax slice" className={`wc-art ${className}`} {...svgProps}>
    <ShadeDefs id={id} />
    <path d={farRange} fill={col.mountFar} />
    <path d={farShade} fill={col.mountShade} opacity=".28" />
    <path d="M800 60L840 130L816 120L800 140L784 118L764 126ZM1320 40L1362 120L1336 110L1320 132L1302 108L1282 116ZM260 90L294 150L272 142L258 160L244 140L230 144ZM640 120L670 170L650 162L636 176L622 160Z" fill={col.snow} />
    {/* The shaded half of each snow cap. */}
    <path d="M800 60L840 130L816 120L800 140ZM1320 40L1362 120L1336 110L1320 132ZM260 90L294 150L272 142L258 160ZM640 120L670 170L650 162L636 176Z" fill={col.mountShade} opacity=".22" />
    {/* Haze: distant peaks fade into the sky towards their foot. */}
    <path d={farRange} fill={s.mist} />
    <path d={nearRange} fill={col.mount} />
    <path d={nearShade} fill={col.mountShade} opacity=".55" />
    <path d={nearRange} fill={s.mist} opacity=".6" />
  </svg>
}

/* Hills with round trees and little pagodas, and a waterfall in the middle distance. */
const hillTrees: [number, number, number, TreeTone][] = [
  [120, 150, 50, 'coral'], [190, 160, 40, 'green'], [300, 140, 56, 'coral'], [380, 158, 42, 'lime'], [470, 148, 48, 'coral'],
  [1110, 148, 48, 'coral'], [1190, 160, 40, 'green'], [1280, 138, 56, 'coral'], [1370, 156, 44, 'lime'], [1460, 146, 50, 'coral'], [1540, 160, 40, 'green'],
]
const hillPagodas: [number, number, number][] = [[240, 160, 46], [420, 150, 38], [1230, 156, 44], [1420, 150, 40]]

const farCrest = 'M0 170C120 130 260 120 400 150S620 180 760 160S1000 120 1160 140S1460 170 1600 140'
const nearCrest = 'M0 200C160 170 300 176 460 196S700 230 800 222S1060 186 1240 190S1500 210 1600 196'

export function StoryHills({ className = '' }: ArtProps) {
  const id = useShadeId()
  const s = shade(id)
  return <svg viewBox="0 0 1600 300" preserveAspectRatio="xMidYMax slice" className={`wc-art ${className}`} {...svgProps}>
    <ShadeDefs id={id} />
    {/* Rolling hills: sunlit along the crest, darker in the folds; the far row hazier. */}
    <path d={`M0 300V170${farCrest.slice(6)}V300Z`} fill={col.hillFar} />
    <path d={`M0 300V170${farCrest.slice(6)}V300Z`} fill={s.vert} />
    <path d={farCrest} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".28" />
    <path d={`M0 300V200${nearCrest.slice(6)}V300Z`} fill={col.hill} />
    <path d={`M0 300V200${nearCrest.slice(6)}V300Z`} fill={s.vert} />
    <path d={nearCrest} fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".24" />
    <path d="M0 300V250C200 230 500 236 800 248S1300 236 1600 244V300Z" {...dark(0.08)} />
    {hillPagodas.map(([x, y, s]) => { const h = s * 1.5; return <svg key={x} x={x - h * 0.33} y={y - h} width={h * 0.65} height={h}><PagodaHouse /></svg> })}
    {hillTrees.map(([x, y, s, tone]) => { const h = s * 1.5; return <svg key={x} x={x - h * 0.33} y={y - h * 0.9} width={h * 0.67} height={h}><RoundTree tone={tone} /></svg> })}
  </svg>
}

/** The near ground: grass, a road winding away into the valley with flowers along both sides. */
export function StoryGround({ className = '' }: ArtProps) {
  let flowers = ''
  let flowers2 = ''
  for (let i = 0; i < 26; i++) {
    const t = i / 25
    const y = 112 + t * 106
    const half = 8 + t * t * 150
    const sway = Math.sin(t * 3.2) * 60 * (1 - t)
    const r = (1.6 + t * 4).toFixed(1)
    flowers += `M${(800 + sway - half - 8 - t * 10).toFixed(1)} ${y.toFixed(1)}m-${r} 0a${r} ${r} 0 1 0 ${(+r * 2).toFixed(1)} 0a${r} ${r} 0 1 0 -${(+r * 2).toFixed(1)} 0`
    flowers2 += `M${(800 + sway + half + 8 + t * 10).toFixed(1)} ${y.toFixed(1)}m-${r} 0a${r} ${r} 0 1 0 ${(+r * 2).toFixed(1)} 0a${r} ${r} 0 1 0 -${(+r * 2).toFixed(1)} 0`
  }
  const id = useShadeId()
  const s = shade(id)
  const grass = 'M0 220V124C300 104 600 106 800 110S1300 104 1600 120V220Z'
  const road = 'M792 109C770 128 840 147 820 165C800 183 720 195 660 220H950C900 195 870 183 880 165C890 147 820 128 808 109Z'
  return <svg viewBox="0 0 1600 220" preserveAspectRatio="xMidYMax slice" className={`wc-art ${className}`} {...svgProps}>
    <ShadeDefs id={id} />
    <path d={grass} fill={col.grass} />
    <path d={grass} fill={s.vert} />
    <path d="M0 124C300 104 600 106 800 110S1300 104 1600 120" fill="none" stroke="#fff" strokeWidth="3" opacity=".3" />
    <path d="M0 220V178C400 166 1200 166 1600 178V220Z" fill={col.grassDark} opacity=".45" />
    {/* The road: narrow and hazy in the distance, widening and curving towards the viewer. */}
    <path d={road} fill={col.road} />
    <path d={road} fill={s.cyl} opacity=".6" />
    <path d="M792 109C770 128 840 147 820 165C800 183 720 195 660 220M808 109C820 128 890 147 880 165C870 183 900 195 950 220" fill="none" stroke={col.roadEdge} strokeWidth="3" />
    <path d={flowers} fill={col.flower} />
    <path d={flowers2} fill={col.flower} />
    {/* Round bushes at the edges, each a shaded ball sitting on its own shadow. */}
    {[[40, 200, 46], [110, 214, 34], [1500, 204, 44], [1570, 214, 36], [300, 210, 22], [1300, 212, 24]].map(([x, y, r]) => <g key={x}>
      <ellipse cx={x + r * 0.2} cy={y + r * 0.9} rx={r * 1.05} ry={r * 0.22} {...dark(0.2)} />
      <circle cx={x} cy={y} r={r} fill={col.green} />
      <circle cx={x} cy={y} r={r} fill={s.sphere} />
    </g>)}
  </svg>
}
