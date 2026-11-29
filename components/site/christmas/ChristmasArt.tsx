import { useId, type ReactNode } from 'react'

/*
 * Warm Nordic Christmas — hand-drawn inline SVG artwork. No icon library.
 *
 * Style rules (keep every piece consistent):
 * - 48×48 grid (wide pieces excepted), strokes use currentColor at 1.75px.
 *   `.xmas-art *` sets vector-effect: non-scaling-stroke in globals.css,
 *   so the line weight stays 1.75px from 16px badges up to 300px watermarks.
 * - Fills are soft tints from --xmas-* tokens; light comes from the top-left.
 * - Every SVG is decorative: aria-hidden and not focusable.
 */

type ArtProps = { className?: string }
type Tone = 'soft' | 'solid'

const ink = {
  leaf: 'var(--xmas-leaf, #1f5e46)',
  berry: 'var(--xmas-berry, #c23b45)',
  gold: 'var(--xmas-gold, #b9862f)',
  snow: 'var(--xmas-snow, #fbf8f3)',
  frost: 'var(--xmas-frost, #e8f1f2)',
}

function Svg({ className, viewBox = '0 0 48 48', children }: ArtProps & { viewBox?: string; children: ReactNode }) {
  return <svg viewBox={viewBox} fill="none" stroke="currentColor" strokeWidth={1.75} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false" className={`xmas-art ${className ?? ''}`}>{children}</svg>
}

/** A pair of soft needle-leaves pointing "up" from (0,0); place with translate/rotate/scale. */
function LeafPair({ x, y, angle, scale = 1 }: { x: number; y: number; angle: number; scale?: number }) {
  return <g transform={`translate(${x} ${y}) rotate(${angle}) scale(${scale})`}>
    <path d="M0 0C-5-1-8-6-8-10C-3-9-1-5 0 0Z" style={{ fill: ink.leaf }} fillOpacity={0.28} />
    <path d="M0 0C5-1 8-6 8-10C3-9 1-5 0 0Z" style={{ fill: ink.leaf }} fillOpacity={0.2} />
  </g>
}

/** Round bauble with cap, hanging loop, band and a top-left highlight. */
function BaubleShape({ cx, cy, r, fill, tone = 'soft' }: { cx: number; cy: number; r: number; fill: string; tone?: Tone }) {
  const capW = r * 0.62
  return <g>
    <circle cx={cx} cy={cy - r - capW * 0.55} r={r * 0.17} />
    <rect x={cx - capW / 2} y={cy - r - capW * 0.38} width={capW} height={capW * 0.42} rx={capW * 0.12} style={{ fill: ink.gold }} fillOpacity={tone === 'solid' ? 0.85 : 0.35} />
    <circle cx={cx} cy={cy} r={r} style={{ fill: fill }} fillOpacity={tone === 'solid' ? 0.88 : 0.22} />
    <path d={`M${cx - r * 0.93} ${cy + r * 0.12}C${cx - r * 0.4} ${cy + r * 0.42} ${cx + r * 0.4} ${cy + r * 0.42} ${cx + r * 0.93} ${cy + r * 0.12}`} />
    <path d={`M${cx - r * 0.58} ${cy - r * 0.3}A${r * 0.68} ${r * 0.68} 0 0 1 ${cx - r * 0.18} ${cy - r * 0.64}`} style={{ stroke: ink.snow }} strokeOpacity={0.9} strokeWidth={2.25} />
  </g>
}

export function ChristmasPineSprig({ className }: ArtProps) {
  return <Svg className={className}>
    <path d="M12 41C18 32 26 21 36 8" />
    <LeafPair x={16} y={35} angle={36} scale={1.15} />
    <LeafPair x={21} y={28} angle={37} scale={1.05} />
    <LeafPair x={26} y={21} angle={38} scale={0.95} />
    <LeafPair x={31} y={14} angle={40} scale={0.8} />
    <path d="M36 8C35 5 36 3 38 2C39 5 38 7 36 8Z" style={{ fill: ink.leaf }} fillOpacity={0.3} />
  </Svg>
}

export function ChristmasBauble({ className, tone = 'soft' }: ArtProps & { tone?: Tone }) {
  return <Svg className={className}><BaubleShape cx={24} cy={29} r={14.5} fill={ink.berry} tone={tone} /></Svg>
}

export function ChristmasStar({ className }: ArtProps) {
  return <Svg className={className}>
    <path d="M24 7L28.7 18.5L41.1 19.4L31.6 27.5L34.6 39.6L24 33L13.4 39.6L16.4 27.5L6.9 19.4L19.3 18.5Z" style={{ fill: ink.gold }} fillOpacity={0.32} />
    <path d="M19.5 21.5L22.5 13.5" style={{ stroke: ink.snow }} strokeOpacity={0.9} strokeWidth={2.25} />
  </Svg>
}

const sixArms = [0, 60, 120, 180, 240, 300]

/** Classic flake: six arms with V tips. */
export function ChristmasSnowflake({ className }: ArtProps) {
  return <Svg className={className}>
    {sixArms.map(a => <g key={a} transform={`rotate(${a} 24 24)`}><path d="M24 24V6" /><path d="M19.5 10.5L24 14L28.5 10.5" /></g>)}
    <circle cx={24} cy={24} r={3.5} style={{ fill: ink.frost }} fillOpacity={0.5} />
  </Svg>
}

/** Soft flake: six arms ending in round crystals. */
export function ChristmasSnowflakeRound({ className }: ArtProps) {
  return <Svg className={className}>
    {sixArms.map(a => <g key={a} transform={`rotate(${a} 24 24)`}><path d="M24 24V10" /><circle cx={24} cy={7.5} r={2.5} style={{ fill: ink.frost }} fillOpacity={0.6} /></g>)}
    <path d="M24 17L30 20.5V27.5L24 31L18 27.5V20.5Z" style={{ fill: ink.frost }} fillOpacity={0.45} />
  </Svg>
}

/** Fern flake: six arms with outward branches. */
export function ChristmasSnowflakeFern({ className }: ArtProps) {
  return <Svg className={className}>
    {sixArms.map(a => <g key={a} transform={`rotate(${a} 24 24)`}><path d="M24 24V5" /><path d="M24 17L19 12M24 17L29 12" /></g>)}
    <circle cx={24} cy={24} r={2.75} style={{ fill: ink.frost }} fillOpacity={0.6} />
  </Svg>
}

export function ChristmasGift({ className }: ArtProps) {
  return <Svg className={className}>
    <rect x={9} y={21} width={30} height={20} rx={2.5} style={{ fill: ink.berry }} fillOpacity={0.2} />
    <rect x={7} y={15} width={34} height={7} rx={2} style={{ fill: ink.berry }} fillOpacity={0.3} />
    <rect x={21.5} y={15} width={5} height={26} style={{ fill: ink.gold }} fillOpacity={0.5} stroke="none" />
    <path d="M24 15V41" />
    <path d="M24 15C19 7 12 10 16 14C18 15.5 21 15 24 15Z" style={{ fill: ink.gold }} fillOpacity={0.35} />
    <path d="M24 15C29 7 36 10 32 14C30 15.5 27 15 24 15Z" style={{ fill: ink.gold }} fillOpacity={0.35} />
    <path d="M11.5 18.5H16" style={{ stroke: ink.snow }} strokeOpacity={0.9} strokeWidth={2.25} />
  </Svg>
}

export function ChristmasCandle({ className }: ArtProps) {
  return <Svg className={className}>
    <circle cx={24} cy={11} r={7.5} style={{ fill: ink.gold }} fillOpacity={0.12} stroke="none" />
    <path d="M24 5.5C28 9.5 28.5 13.5 24 16C19.5 13.5 20 9.5 24 5.5Z" style={{ fill: ink.gold }} fillOpacity={0.55} />
    <path d="M24 16V20" />
    <rect x={17} y={20} width={14} height={21} rx={2} style={{ fill: ink.berry }} fillOpacity={0.2} />
    <path d="M17 24.5C19 24.5 19 28 21 28C23 28 23 24.5 25 24.5" />
    <path d="M20 31V37" style={{ stroke: ink.snow }} strokeOpacity={0.9} strokeWidth={2.25} />
    <path d="M12 41H36" />
  </Svg>
}

export function ChristmasHolly({ className }: ArtProps) {
  return <Svg className={className}>
    <path d="M23 26Q18 15 5 12Q8 16 7 19Q11 19 12 22Q15 21 17 25Q20 24 23 26Z" style={{ fill: ink.leaf }} fillOpacity={0.28} />
    <path d="M23 26L9 15" />
    <path d="M25 26Q30 15 43 12Q40 16 41 19Q37 19 36 22Q33 21 31 25Q28 24 25 26Z" style={{ fill: ink.leaf }} fillOpacity={0.2} />
    <path d="M25 26L39 15" />
    <circle cx={24} cy={30} r={4.5} style={{ fill: ink.berry }} fillOpacity={0.6} />
    <circle cx={18.5} cy={35} r={4} style={{ fill: ink.berry }} fillOpacity={0.6} />
    <circle cx={29.5} cy={35.5} r={4} style={{ fill: ink.berry }} fillOpacity={0.6} />
  </Svg>
}

export function ChristmasGingerbreadHouse({ className }: ArtProps) {
  return <Svg className={className}>
    <path d="M31 13V7.5H35V17" />
    <path d="M11 22V41H37V22" style={{ fill: ink.gold }} fillOpacity={0.22} />
    <path d="M7 24L24 8L41 24" style={{ fill: ink.gold }} fillOpacity={0.1} />
    <path d="M11 25.5Q13.2 28 15.4 25.5Q17.6 28 19.8 25.5Q22 28 24.2 25.5Q26.4 28 28.6 25.5Q30.8 28 33 25.5Q35.2 28 37 25.5" />
    <path d="M20 41V34A4 4 0 0 1 28 34V41" style={{ fill: ink.berry }} fillOpacity={0.22} />
    <rect x={14} y={30} width={4.5} height={4.5} rx={1} style={{ fill: ink.gold }} fillOpacity={0.45} />
    <rect x={29.5} y={30} width={4.5} height={4.5} rx={1} style={{ fill: ink.gold }} fillOpacity={0.45} />
  </Svg>
}

export function ChristmasTree({ className }: ArtProps) {
  return <Svg className={className}>
    <path d="M24 6L33 17H28.5L36 28H31L39 39H9L17 28H12L19.5 17H15Z" style={{ fill: ink.leaf }} fillOpacity={0.25} />
    <path d="M21 39V44H27V39" />
    <circle cx={20} cy={24} r={1.75} style={{ fill: ink.berry }} stroke="none" />
    <circle cx={28} cy={31} r={1.75} style={{ fill: ink.gold }} stroke="none" />
    <circle cx={19} cy={34} r={1.75} style={{ fill: ink.berry }} stroke="none" />
    <path d="M19 16.5L22 12.5" style={{ stroke: ink.snow }} strokeOpacity={0.9} strokeWidth={2.25} />
  </Svg>
}

/** Full-width string of lights. Renders at its real pixel size via SVG patterns. */
export function ChristmasLights({ className }: ArtProps) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const bulb = (x: number, color: string) => <>
    <rect x={x - 2} y={6.5} width={4} height={3} rx={1} fill="currentColor" />
    <path d={`M${x} 9.5C${x - 3} 11.5 ${x - 3} 16 ${x} 18C${x + 3} 16 ${x + 3} 11.5 ${x} 9.5Z`} style={{ fill: color }} fillOpacity={0.9} strokeWidth={1} />
  </>
  return <svg width="100%" height="20" aria-hidden="true" focusable="false" className={`xmas-art ${className ?? ''}`} stroke="currentColor" fill="none" strokeLinecap="round" strokeLinejoin="round">
    <defs>
      <pattern id={`${id}-a`} width={128} height={20} patternUnits="userSpaceOnUse">
        <path d="M0 3Q32 11 64 3Q96 11 128 3" strokeWidth={1.25} />
        {bulb(32, ink.berry)}
      </pattern>
      <pattern id={`${id}-b`} width={128} height={20} patternUnits="userSpaceOnUse">{bulb(96, ink.gold)}</pattern>
    </defs>
    <rect width="100%" height="20" fill={`url(#${id}-a)`} stroke="none" className="xmas-twinkle-alt" />
    <rect width="100%" height="20" fill={`url(#${id}-b)`} stroke="none" className="xmas-twinkle" />
  </svg>
}

/** Wide snow drift that sits on a top edge and stretches to any width. */
export function ChristmasSnowDrift({ className }: ArtProps) {
  return <svg viewBox="0 0 1200 40" preserveAspectRatio="none" aria-hidden="true" focusable="false" className={`xmas-art ${className ?? ''}`}>
    <path d="M0 0H1200V24C1150 34 1090 18 1020 27C940 37 870 19 790 28C710 37 640 17 550 27C460 36 390 19 310 28C230 37 150 18 70 27C40 30 18 27 0 25Z" style={{ fill: 'var(--xmas-drift-back, #e8f1f2)' }} />
    <path d="M0 0H1200V16C1140 28 1080 10 1010 20C930 32 860 12 780 22C700 32 630 10 540 20C450 30 380 12 300 22C220 32 140 10 60 20C30 24 12 20 0 18Z" style={{ fill: 'var(--xmas-drift, #fbf8f3)' }} />
  </svg>
}

/**
 * Hero corner: pine branch from the top-right. Pass `withBaubles={false}` when the
 * baubles are drawn separately (the 3D hero scene hangs real CSS ornaments instead).
 */
export function ChristmasCornerBranch({ className, withBaubles = true }: ArtProps & { withBaubles?: boolean }) {
  const leaves: [number, number, number, number][] = [
    [214, 7, -96, 1.7], [196, 9, -100, 1.65], [178, 13, -102, 1.6], [160, 18, -104, 1.55], [142, 23, -104, 1.5],
    [124, 28, -103, 1.45], [106, 32, -101, 1.35], [88, 35, -98, 1.25], [70, 37, -95, 1.15], [54, 37, -92, 1.05],
  ]
  // A smaller side twig above the main branch gives the corner more depth.
  const twig: [number, number, number, number][] = [[146, 15, -60, 1.05], [136, 9, -70, 0.95], [125, 5, -80, 0.85]]
  return <Svg className={className} viewBox="0 0 220 150">
    <path d="M220 6C182 10 142 25 98 33C76 37 58 38 40 36" />
    {leaves.map(([x, y, a, s]) => <LeafPair key={`${x}-${y}`} x={x} y={y} angle={a} scale={s} />)}
    <path d="M152 21C145 13 134 6 118 4" />
    {twig.map(([x, y, a, s]) => <LeafPair key={`twig-${x}`} x={x} y={y} angle={a} scale={s} />)}
    {withBaubles && <>
      <path d="M168 16V52" strokeWidth={1.25} />
      <BaubleShape cx={168} cy={68} r={12} fill={ink.berry} tone="solid" />
      <path d="M118 30V80" strokeWidth={1.25} />
      <BaubleShape cx={118} cy={95} r={10} fill={ink.gold} tone="solid" />
      <path d="M74 37V56" strokeWidth={1.25} />
      <BaubleShape cx={74} cy={68} r={7.5} fill={ink.leaf} tone="solid" />
    </>}
  </Svg>
}

/* ── Hero ground: a small winter landscape ───────────────────
   A far tree line, two rolling snowy hills with snow-capped pines and a cottage with a lit
   window, and a front snow drift for the snowman and gifts to stand on (1800 × 150, drawn
   upright, anchored to the bottom). Static; colours come from CSS variables. */

const round1 = (value: number) => Math.round(value * 10) / 10

/** A pine: three stacked tiers, each with a scalloped snow cap, on a short trunk. */
function pine(x: number, base: number, h: number) {
  let tiers = ''
  let snow = ''
  for (const [k, width, top, bottom] of [[0, 0.5, 0.42, 1], [1, 0.38, 0.22, 0.66], [2, 0.26, 0, 0.4]] as const) {
    const w = h * width
    const yTop = round1(base - h * 0.12 - (h * 0.88) * (1 - top))
    const yBottom = round1(base - h * 0.12 - (h * 0.88) * (1 - bottom))
    tiers += `M${x} ${yTop}L${round1(x + w)} ${yBottom}H${round1(x - w)}Z`
    // Snow resting on the tier: a band near its top with a wavy lower edge.
    const capY = round1(yTop + (yBottom - yTop) * (k === 2 ? 0.45 : 0.32))
    const capW = round1(w * ((capY - yTop) / (yBottom - yTop)))
    snow += `M${x} ${yTop}L${round1(x + capW)} ${capY}Q${round1(x + capW * 0.5)} ${round1(capY + 3)} ${x} ${capY}Q${round1(x - capW * 0.5)} ${round1(capY + 3)} ${round1(x - capW)} ${capY}Z`
  }
  const trunk = `M${round1(x - h * 0.05)} ${base}V${round1(base - h * 0.14)}H${round1(x + h * 0.05)}V${base}Z`
  return { tiers, snow, trunk }
}

const winter = (() => {
  const farLine = Array.from({ length: 60 }, (_, i) => {
    const x = i * 31 + ((i * 17) % 9)
    const h = 16 + ((i * 7) % 11)
    return `M${x} 104L${x + 7} ${104 - h}L${x + 14} 104Z`
  }).join('')
  const hillBack = 'M0 150V96C160 78 300 70 460 84C600 96 700 104 840 92C1000 78 1160 72 1320 86C1480 100 1640 96 1800 84V150Z'
  const hillFront = 'M0 150V122C200 108 380 104 560 114C760 126 940 128 1120 118C1320 106 1540 108 1800 120V150Z'
  const pines = [[90, 104, 58], [130, 108, 44], [330, 98, 50], [372, 100, 38], [690, 108, 46], [1210, 92, 54], [1258, 96, 40], [1560, 106, 48], [1610, 110, 36]].map(([x, base, h]) => pine(x, base, h))
  return { farLine, hillBack, hillFront, pines }
})()

export function ChristmasWinterGround({ className }: ArtProps) {
  return <svg viewBox="0 0 1800 150" preserveAspectRatio="xMidYMax slice" aria-hidden="true" focusable="false" className={`xmas-art ${className ?? ''}`}>
    <path d={winter.farLine} style={{ fill: 'var(--xmas-far-pines, #cfe0e2)' }} />
    <path d={winter.hillBack} style={{ fill: 'var(--xmas-hill-back, #e8f1f2)' }} />
    {/* A cottage on the far hill, its window lit. */}
    <g transform="translate(470 58)">
      <path d="M0 30V12H34V30Z" style={{ fill: 'var(--xmas-cottage, #b5553f)' }} />
      <path d="M-4 13L17 -2L38 13Z" style={{ fill: 'var(--xmas-cottage-roof, #5d3a2c)' }} />
      <path d="M-5 13Q2 8 8 9Q14 4 17 -2Q22 6 28 8Q34 8 39 13Q30 11 17 3Q6 11 -5 13Z" fill="#ffffff" />
      <path d="M24 2V-6H29V6Z" style={{ fill: 'var(--xmas-cottage-roof, #5d3a2c)' }} />
      <rect x="6" y="17" width="8" height="7" rx="1" fill="#ffd98a" />
      <rect x="21" y="18" width="7" height="12" rx="1" style={{ fill: 'var(--xmas-cottage-roof, #5d3a2c)' }} />
    </g>
    <path d={winter.pines.map(p => p.trunk).join('')} style={{ fill: 'var(--xmas-cottage-roof, #5d3a2c)' }} />
    <path d={winter.pines.map(p => p.tiers).join('')} style={{ fill: 'var(--xmas-pine, #2f6e55)' }} />
    <path d={winter.pines.map(p => p.snow).join('')} fill="#ffffff" opacity=".95" />
    <path d={winter.hillFront} style={{ fill: 'var(--xmas-drift, #fbf8f3)' }} />
    <path d="M0 122C200 108 380 104 560 114C760 126 940 128 1120 118C1320 106 1540 108 1800 120" fill="none" stroke="#ffffff" strokeWidth="2" opacity=".8" />
  </svg>
}
