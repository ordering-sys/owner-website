/*
 * The festive Christmas menu banner: a cheerful red backdrop with snowy hills, a decorated tree
 * with a gold star and strings of lights, a stack of wrapped gifts, a snow-capped pine and a
 * snowman in a Santa hat and red scarf waving both mittens — plus the Santa hat that sits on the
 * shop logo. Hand-drawn inline SVG (no icon library, no image files), deterministic markup.
 * The drawings never animate; any movement is on the HTML element holding them (christmas.css).
 * Decorative only (aria-hidden).
 */

type ArtProps = { className?: string }

const svgProps = { 'aria-hidden': true, focusable: false } as const

const c = {
  pine: '#1f7a45',
  pineShade: '#16613a',
  pineLight: '#33a062',
  darkPine: '#1b5636',
  red: '#d6303e',
  redLight: '#ee4f5b',
  redDeep: '#a91f2c',
  gold: '#f4c447',
  goldDeep: '#d99a1d',
  blue: '#3b8fd8',
  snow: '#ffffff',
  snowShade: '#dfe9f3',
  trunk: '#7a4a2a',
  coal: '#2a2a2e',
  carrot: '#f08a24',
}

/** A five-point star centred on (cx, cy). */
function star(cx: number, cy: number, r: number, inner = 0.45) {
  let d = ''
  for (let i = 0; i < 10; i++) {
    const a = (Math.PI / 5) * i - Math.PI / 2
    const radius = i % 2 ? r * inner : r
    d += `${i ? 'L' : 'M'}${(cx + Math.cos(a) * radius).toFixed(1)} ${(cy + Math.sin(a) * radius).toFixed(1)}`
  }
  return `${d}Z`
}

/* ── Decorated tree ──────────────────────────────────────── */
const treeBaubles: [number, number, string][] = [
  [46, 62, c.red], [72, 70, c.gold], [40, 96, c.blue], [62, 100, c.red], [84, 92, c.snow],
  [30, 132, c.gold], [52, 136, c.snow], [74, 130, c.blue], [94, 136, c.red], [60, 50, c.snow],
]
const treeBulbs: [number, number][] = [[48, 74], [58, 77], [68, 75], [36, 108], [48, 113], [60, 115], [72, 113], [84, 108], [30, 144], [44, 150], [60, 152], [76, 150], [90, 145]]

export function FestiveTree({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 120 172" className={`xmas-art ${className}`} {...svgProps}>
    <ellipse cx="60" cy="166" rx="42" ry="5" fill="#000" opacity=".12" />
    <rect x="53" y="150" width="14" height="16" rx="2" fill={c.trunk} />
    {/* Three tiers, bottom first, each with a scalloped hem and its right side in shade. */}
    <path d="M60 78L106 154Q94 148 83 155Q72 148 60 156Q48 148 37 155Q26 148 14 154Z" fill={c.pine} />
    <path d="M60 78L106 154Q94 148 83 155Q72 148 60 156V78Z" fill={c.pineShade} />
    <path d="M60 46L94 118Q85 112 77 119Q68 112 60 120Q52 112 43 119Q35 112 26 118Z" fill={c.pine} />
    <path d="M60 46L94 118Q85 112 77 119Q68 112 60 120V46Z" fill={c.pineShade} />
    <path d="M60 18L82 82Q75 77 68 83Q64 78 60 84Q56 78 52 83Q45 77 38 82Z" fill={c.pine} />
    <path d="M60 18L82 82Q75 77 68 83Q64 78 60 84V18Z" fill={c.pineShade} />
    <path d="M58 22L40 80M58 50L28 116M58 82L16 152" stroke={c.pineLight} strokeWidth="2" strokeLinecap="round" opacity=".7" />
    {/* Strings of warm lights draped across each tier. */}
    <path d="M44 72Q60 82 76 70M32 104Q60 122 88 104M26 140Q60 160 94 140" fill="none" stroke="#f9e7a8" strokeWidth="1.2" opacity=".8" />
    {treeBulbs.map(([x, y]) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.9" fill="#ffe58a" />)}
    {treeBaubles.map(([x, y, fill]) => <g key={`${x}-${y}`}>
      <circle cx={x} cy={y} r="4.6" fill={fill} stroke={fill === c.snow ? c.snowShade : 'none'} strokeWidth=".8" />
      <circle cx={x - 1.5} cy={y - 1.6} r="1.3" fill="#fff" opacity=".85" />
    </g>)}
    {/* The star on top, with a soft glow. */}
    <circle cx="60" cy="16" r="15" fill={c.gold} opacity=".22" />
    <path d={star(60, 16, 12)} fill={c.gold} stroke={c.goldDeep} strokeWidth="1" strokeLinejoin="round" />
    <path d={star(60, 16, 6)} fill="#fff3c4" />
  </svg>
}

/* ── Wrapped gifts ───────────────────────────────────────── */
const giftDots: [number, number][] = [[18, 56], [30, 70], [18, 86], [30, 98], [62, 56], [72, 72], [62, 90], [72, 100], [16, 40], [76, 40]]

export function GiftStack({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 150 112" className={`xmas-art ${className}`} {...svgProps}>
    <ellipse cx="76" cy="108" rx="70" ry="4" fill="#000" opacity=".12" />
    {/* Red gift behind, white ribbon. */}
    <rect x="84" y="58" width="54" height="48" rx="2" fill={c.red} />
    <rect x="80" y="49" width="62" height="12" rx="2" fill={c.redLight} />
    <rect x="106" y="49" width="10" height="57" fill={c.snow} />
    <path d="M111 49C100 36 92 44 104 49ZM111 49C122 36 130 44 118 49Z" fill={c.snow} stroke={c.snowShade} strokeWidth="1" />
    <rect x="84" y="61" width="54" height="5" fill="#000" opacity=".1" />
    {/* Big green gift, white dots, red ribbon and bow. */}
    <rect x="10" y="44" width="72" height="62" rx="2" fill={c.pine} />
    <rect x="46" y="44" width="36" height="62" fill={c.pineShade} opacity=".55" />
    {giftDots.map(([x, y]) => <path key={`${x}-${y}`} d={star(x, y, 3.2)} fill={c.snow} opacity=".9" />)}
    <rect x="6" y="33" width="80" height="14" rx="2" fill={c.pineLight} />
    <rect x="41" y="33" width="10" height="73" fill={c.red} />
    <rect x="10" y="47" width="72" height="5" fill="#000" opacity=".12" />
    <path d="M46 33C30 14 18 26 40 33ZM46 33C62 14 74 26 52 33Z" fill={c.red} stroke={c.redDeep} strokeWidth="1" />
    <circle cx="46" cy="32" r="4" fill={c.redDeep} />
    {/* Small gold gift in front. */}
    <rect x="66" y="80" width="36" height="26" rx="2" fill={c.gold} />
    <rect x="63" y="74" width="42" height="9" rx="2" fill="#ffd76b" />
    <rect x="80" y="74" width="7" height="32" fill={c.red} />
    <path d="M83.5 74C76 64 70 70 80 74ZM83.5 74C91 64 97 70 87 74Z" fill={c.red} />
  </svg>
}

/* ── Snow-capped pine ────────────────────────────────────── */
export function SnowyPine({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 64 120" className={`xmas-art ${className}`} {...svgProps}>
    <rect x="28" y="100" width="8" height="14" fill={c.trunk} />
    <path d="M32 6L56 102H8Z" fill={c.darkPine} />
    <path d="M32 6L56 102H32Z" fill="#000" opacity=".15" />
    {/* Snow lying on each tier. */}
    <path d="M32 6L40 36Q35 32 32 35Q28 31 24 36Z" fill={c.snow} />
    <path d="M19 56Q26 46 32 52Q38 46 45 56Q38 53 32 57Q26 53 19 56Z" fill={c.snow} />
    <path d="M13 80Q22 70 32 76Q42 70 51 80Q42 77 32 81Q22 77 13 80Z" fill={c.snow} />
    <path d="M8 102Q20 92 32 98Q44 92 56 102Q44 99 32 103Q20 99 8 102Z" fill={c.snow} />
  </svg>
}

/* ── Snowman waving, in a Santa hat and scarf ────────────── */
export function WavingSnowman({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 150 172" className={`xmas-art ${className}`} {...svgProps}>
    <ellipse cx="75" cy="166" rx="40" ry="5" fill="#000" opacity=".12" />
    {/* Arms raised, red mittens. */}
    <path d="M46 116L22 86M104 116L128 86" stroke={c.snow} strokeWidth="11" strokeLinecap="round" />
    <path d="M46 116L22 86M104 116L128 86" stroke={c.snowShade} strokeWidth="11" strokeLinecap="round" opacity=".35" />
    {[[19, 80, -1], [131, 80, 1]].map(([x, y, d]) => <g key={x}>
      <ellipse cx={x} cy={y} rx="9" ry="10.5" fill={c.red} />
      <ellipse cx={x - d * 8} cy={y + 2} rx="3.6" ry="5" transform={`rotate(${d * -30} ${x - d * 8} ${y + 2})`} fill={c.red} />
      <rect x={x - 9} y={y + 7} width="18" height="5" rx="2.5" fill={c.snow} />
    </g>)}
    {/* Body and head, each shaded on the right. */}
    <circle cx="75" cy="128" r="36" fill={c.snow} />
    <path d="M90 95A36 36 0 0 1 75 164A60 60 0 0 0 90 95Z" fill={c.snowShade} />
    <circle cx="75" cy="68" r="27" fill={c.snow} />
    <path d="M86 44A27 27 0 0 1 82 94A44 44 0 0 0 86 44Z" fill={c.snowShade} />
    {[112, 126, 140].map(y => <circle key={y} cx="75" cy={y} r="3.4" fill={c.redDeep} />)}
    {/* Face: coal eyes and smile, rosy cheeks, carrot nose. */}
    <circle cx="65" cy="64" r="3.4" fill={c.coal} /><circle cx="64" cy="63" r="1" fill="#fff" />
    <circle cx="85" cy="64" r="3.4" fill={c.coal} /><circle cx="84" cy="63" r="1" fill="#fff" />
    <ellipse cx="58" cy="76" rx="5" ry="3" fill="#ff8fa3" opacity=".55" />
    <ellipse cx="92" cy="76" rx="5" ry="3" fill="#ff8fa3" opacity=".55" />
    {[[64, 80], [69, 83], [75, 84], [81, 83], [86, 80]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="1.5" fill={c.coal} />)}
    <path d="M75 70L101 75L75 76Z" fill={c.carrot} />
    <path d="M84 72V75M92 73.5V75" stroke="#c7681a" strokeWidth=".8" />
    {/* Red scarf with a hanging end and fringe. */}
    <path d="M48 90Q75 102 102 90L104 99Q75 112 46 99Z" fill={c.red} />
    <path d="M90 100L98 130L88 132L84 102Z" fill={c.redLight} />
    <path d="M88 132L87 137M91 131.5L91 136.5M94 131L95 136M97 130.5L98.5 135" stroke={c.redDeep} strokeWidth="1.4" strokeLinecap="round" />
    <path d="M52 96Q75 106 100 95" stroke={c.redDeep} strokeWidth="1.2" fill="none" opacity=".6" />
    {/* Santa hat, the tip flopping over to the right with a pom-pom. */}
    <path d="M52 46C54 22 76 8 96 14C110 18 118 30 120 44L110 46C108 36 102 30 94 30C99 35 102 41 102 46Z" fill={c.red} />
    <path d="M96 14C110 18 118 30 120 44L110 46C108 36 102 30 94 30Z" fill={c.redDeep} opacity=".45" />
    <circle cx="120" cy="46" r="7.5" fill={c.snow} />
    <circle cx="122" cy="48" r="4" fill={c.snowShade} opacity=".7" />
    <rect x="46" y="40" width="62" height="12" rx="6" fill={c.snow} />
    <path d="M50 51Q77 56 104 51" stroke={c.snowShade} strokeWidth="2.4" fill="none" />
  </svg>
}

/* ── Snowy hills (backdrop along the bottom of the banner) ── */
let distantPines = ''
for (let i = 0; i < 26; i++) {
  const x = 20 + i * 46 + ((i * 17) % 13)
  const h = 16 + ((i * 7) % 4) * 5
  const base = 66 + Math.round(Math.sin(i * 0.9) * 6)
  distantPines += `M${x} ${base - h}L${x + h * 0.36} ${base}H${x - h * 0.36}Z`
}

export function SnowHills({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 1200 120" preserveAspectRatio="xMidYMax slice" className={`xmas-art ${className}`} {...svgProps}>
    <path d={distantPines} fill="#8c1622" opacity=".55" />
    <path d="M0 70C150 46 300 54 430 68S700 44 860 60S1100 46 1200 62V120H0Z" fill="#fff" opacity=".6" />
    <path d="M0 92C200 72 380 98 600 88S1000 72 1200 94V120H0Z" fill="#fff" />
    <path d="M0 108C240 98 420 112 640 106S1000 98 1200 110V120H0Z" fill={c.snowShade} opacity=".7" />
  </svg>
}

/* ── Santa hat for the shop logo ─────────────────────────── */
export function SantaHat({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 64 52" className={`xmas-art ${className}`} {...svgProps}>
    <path d="M8 38C10 18 26 4 44 8C54 10 60 20 60 32L52 34C51 26 47 21 42 21C45 26 47 32 47 38Z" fill={c.red} />
    <path d="M44 8C54 10 60 20 60 32L52 34C51 26 47 21 42 21Z" fill={c.redDeep} opacity=".45" />
    <path d="M18 14C24 9 30 8 36 9" stroke={c.redLight} strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="59" cy="35" r="5.5" fill={c.snow} />
    {/* Fluffy trim: a row of small bumps. */}
    <path d="M3 40Q3 33 9 34Q11 29 17 32Q21 28 26 32Q31 28 35 32Q40 29 43 33Q49 31 50 37Q53 43 47 45Q43 49 37 46Q32 50 26 46Q20 50 15 46Q8 49 6 45Q1 44 3 40Z" fill={c.snow} />
    <path d="M6 44Q26 49 48 44" stroke={c.snowShade} strokeWidth="2" fill="none" />
  </svg>
}
