/*
 * Heading rules: the short decorated line under a section heading, one per festival. Each starts
 * with a small hand-drawn motif at the left (the headings are left-aligned) and runs out into a
 * line, instead of a repeating CSS pattern. Static inline SVG, deterministic markup; colours
 * come from each template's CSS variables so light and dark mode follow the theme.
 * Decorative only: aria-hidden.
 */

type RuleProps = { className?: string }

const r1 = (value: number) => Math.round(value * 10) / 10
const svgProps = { viewBox: '0 0 160 22', 'aria-hidden': true, focusable: 'false' } as const

/* ── Christmas: a candy cane lying along the line, hook to the left, with a sprig of holly ── */

const cane = 'M154 14H28C18 14 13 8 16 3.6C18.6 .2 24 1.4 24 5.4'

export function CandyCaneRule({ className = '' }: RuleProps) {
  return <svg {...svgProps} className={`season-heading-rule ${className}`}>
    <path d={cane} fill="none" stroke="var(--xmas-berry, #c8414b)" strokeWidth="6.6" strokeLinecap="round" opacity=".3" />
    <path d={cane} fill="none" stroke="#fffaf4" strokeWidth="5" strokeLinecap="round" />
    <path d={cane} fill="none" stroke="var(--xmas-berry, #c8414b)" strokeWidth="5" strokeDasharray="3.4 4" strokeLinecap="butt" />
    {/* Holly where the hook bends. */}
    <path d="M34 13C31 7 25 7 23 10C26 10 27 12 29 11.5C29 14.5 32 15 34 13Z" fill="#1d5a3f" />
    <path d="M34 13C38 7 44 7 45 11C42 11 41.5 13 39.5 12.5C39.5 15.5 36 15.5 34 13Z" fill="#2c7a59" />
    <circle cx="32.6" cy="14.2" r="2.3" fill="#c8414b" /><circle cx="36" cy="14.4" r="2.3" fill="#c8414b" /><circle cx="34.4" cy="11.6" r="2.1" fill="#8f2731" />
  </svg>
}

/* ── New Year: an Art Deco rule, a half sunburst and a diamond, then three stepped lines ── */

const sunburst = Array.from({ length: 7 }, (_, i) => {
  const a = Math.PI + (Math.PI * i) / 6
  return `M10 17L${r1(10 + Math.cos(a) * 9)} ${r1(17 + Math.sin(a) * 9)}`
}).join('')

export function DecoRule({ className = '' }: RuleProps) {
  return <svg {...svgProps} className={`season-heading-rule ${className}`} stroke="var(--ny-gold, #e0b04a)" strokeLinecap="round">
    <path d={sunburst} strokeWidth="1.2" />
    <path d="M1 17H19" strokeWidth="1.6" />
    <path d="M26 7.5L30 11.5L26 15.5L22 11.5Z" fill="var(--ny-gold, #e0b04a)" stroke="none" />
    <path d="M36 11.5H156" strokeWidth="1.8" />
    <path d="M36 7.5H118M36 15.5H96" strokeWidth=".9" opacity=".75" />
    <circle cx="156" cy="11.5" r="1.8" fill="var(--ny-gold, #e0b04a)" stroke="none" />
  </svg>
}

/* ── Water Festival: a lotus bud, then a flowing river line with two curling crests ── */

export function RiverRule({ className = '' }: RuleProps) {
  return <svg {...svgProps} className={`season-heading-rule ${className}`} fill="none" strokeLinecap="round">
    <path d="M9 19V13" stroke="#3f9a5c" strokeWidth="1.4" />
    <path d="M9 14C3 11 4 5 9 1C14 5 15 11 9 14Z" fill="#e86f9a" />
    <path d="M9 14C6.4 11 6.8 6 9 3C11.2 6 11.6 11 9 14Z" fill="#ffc2d6" />
    <path d="M20 13C38 5 52 19 72 11S110 5 128 12S148 13 156 10" stroke="var(--wf-gold, #e8b85a)" strokeWidth="1.8" />
    <path d="M46 10C47 5 54 4 55 8C55.6 10.6 52 11 51.6 9" stroke="var(--wf-gold, #e8b85a)" strokeWidth="1.5" />
    <path d="M100 8C101 3 108 2 109 6C109.6 8.6 106 9 105.6 7" stroke="var(--wf-gold, #e8b85a)" strokeWidth="1.5" />
    <path d="M24 18C44 12 60 21 80 16S118 12 140 17" stroke="#2fa3c4" strokeWidth="1" opacity=".55" />
  </svg>
}

/* ── Chinese New Year: an auspicious cloud scroll, a double line and a coin at the end ── */

export function CloudScrollRule({ className = '' }: RuleProps) {
  return <svg {...svgProps} className={`season-heading-rule ${className}`} strokeLinecap="round">
    {/* Xiangyun: three lobes, each curling into a spiral, with a tail sweeping right. */}
    <path d="M3 19C0.6 14 4.6 9.6 9.4 11C9.8 5 17.4 2.6 21 7.4C23.6 3.4 30.4 4.6 30.2 10.4C33.6 10.6 35 15.6 31.6 19Z" fill="var(--cny-gold, #e8b04a)" />
    <path d="M9.4 11C8.6 14.6 12.6 16 14.2 13.6C15.4 11.8 13.2 10.2 12 11.8M21 7.4C19.4 11 22.6 13 25 11.4C26.4 10.2 25.2 8.2 23.6 8.8M30.2 10.4C28.4 12.4 29.4 15 31.4 14.6" fill="none" stroke="var(--cny-band, #8e1218)" strokeWidth="1.1" strokeLinecap="round" />
    <path d="M31.6 19C35 19 37 16.6 38 14" fill="none" stroke="var(--cny-gold, #e8b04a)" strokeWidth="1.4" />
    <path d="M40 9.4H146M40 14H146" stroke="var(--cny-gold, #e8b04a)" strokeWidth="1.2" />
    <circle cx="152" cy="11.7" r="5.4" fill="var(--cny-gold, #e8b04a)" />
    <path d="M150 9.7h4v4h-4Z" fill="var(--cny-band, #8e1218)" />
  </svg>
}

/* ── Khmer New Year: Buddhist-flag pennants hung along a sagging cord ── */

const FLAG = ['#2a6fdb', '#f5c400', '#d22b2b', '#ffffff', '#f08a24']
const cordAt = (t: number) => ({ x: 4 + t * 152, y: 3 + Math.sin(t * Math.PI) * 6 })
const pennants = Array.from({ length: 12 }, (_, i) => {
  const t = (i + 0.5) / 12
  const { x, y } = cordAt(t)
  const half = 4.6 + (i % 3) * 0.5
  const drop = 9 + (i % 2) * 1.4
  const tilt = r1(Math.cos(t * Math.PI) * 6)
  return { d: `M${r1(x - half)} ${r1(y)}L${r1(x + half)} ${r1(y)}L${r1(x)} ${r1(y + drop)}Z`, colour: FLAG[i % 5], x: r1(x), y: r1(y), tilt }
})
const cordPath = `M4 3Q80 15 156 3`

export function PennantRule({ className = '' }: RuleProps) {
  return <svg {...svgProps} className={`season-heading-rule ${className}`}>
    <path d={cordPath} fill="none" stroke="var(--kny-edge, #a8761f)" strokeWidth="1" />
    {pennants.map(({ d, colour, x, y, tilt }) => <path key={d} d={d} fill={colour} stroke="#d8cfc0" strokeWidth={colour === '#ffffff' ? 0.6 : 0} transform={`rotate(${tilt} ${x} ${y})`} />)}
    <circle cx="4" cy="3" r="2" fill="var(--kny-edge, #a8761f)" /><circle cx="156" cy="3" r="2" fill="var(--kny-edge, #a8761f)" />
  </svg>
}

/* ── Pchum Ben: a small open lotus, then a fine gold line with a diamond, fading out ── */

export function LotusLineRule({ className = '' }: RuleProps) {
  return <svg {...svgProps} className={`season-heading-rule ${className}`}>
    <path d="M2 17H24" stroke="#5d7f4c" strokeWidth="1.6" strokeLinecap="round" />
    {[[-50, '#d98797'], [50, '#d98797'], [-24, '#eba9b5'], [24, '#eba9b5'], [0, '#f6cdd4']].map(([angle, fill]) => <path key={angle} d="M0 0C-4 -3 -3.6 -9 0 -13C3.6 -9 4 -3 0 0Z" fill={fill as string} stroke="#c97586" strokeWidth=".4" transform={`translate(13 16) rotate(${angle})`} />)}
    <path d="M30 11.5H84" stroke="var(--pb-gold, #d9b46a)" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M100 11.5H156" stroke="var(--pb-gold, #d9b46a)" strokeWidth="1.3" strokeLinecap="round" opacity=".55" />
    <path d="M92 7.5L96 11.5L92 15.5L88 11.5Z" fill="var(--pb-gold, #d9b46a)" />
    <circle cx="80" cy="11.5" r="1.4" fill="var(--pb-gold, #d9b46a)" /><circle cx="104" cy="11.5" r="1.4" fill="var(--pb-gold, #d9b46a)" />
  </svg>
}

/* ── Angkor Wat: the five towers in miniature, then a band of carved lotus petals ── */

const towerTips = [[6, 15, 3.4, 9], [11, 13, 3, 11], [16, 11, 4, 15], [21, 13, 3, 11], [26, 15, 3.4, 9]]
const petalBand = Array.from({ length: 15 }, (_, i) => 38 + i * 8)
  .map(x => `M${x} 15C${x - 3} 13 ${x - 3} 9 ${x} 7C${x + 3} 9 ${x + 3} 13 ${x} 15Z`).join('')

export function TempleFriezeRule({ className = '' }: RuleProps) {
  return <svg {...svgProps} className={`season-heading-rule ${className}`}>
    {towerTips.map(([x, base, half, h]) => <path key={x} d={`M${x - half} ${base + 4}V${base}C${x - half} ${base - h * 0.5} ${x - 1} ${base - h * 0.8} ${x} ${base - h}C${x + 1} ${base - h * 0.8} ${x + half} ${base - h * 0.5} ${x + half} ${base}V${base + 4}Z`} fill="var(--aw-gold, #c9a24e)" />)}
    <path d="M1 19.6H31" stroke="var(--aw-gold, #c9a24e)" strokeWidth="1.6" strokeLinecap="round" />
    <path d="M34 17.6H156M34 5H156" stroke="var(--aw-gold, #c9a24e)" strokeWidth="1" strokeLinecap="round" opacity=".7" />
    <path d={petalBand} fill="var(--aw-gold, #c9a24e)" opacity=".85" />
  </svg>
}
