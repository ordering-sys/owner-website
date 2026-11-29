import { useId, type CSSProperties } from 'react'

/*
 * Chinese New Year artwork — "Spring Lanterns": red lacquer and gold, paper-cut shapes.
 * Inline SVG only, no icon library. Deterministic markup (server = client).
 * Anything that moves on phones is animated on an HTML wrapper (transform/opacity); classes
 * inside the SVGs are desktop-only details that the lite profile keeps still.
 * Decorative: callers place these inside aria-hidden containers.
 */

type ArtProps = { className?: string }

export const cn = {
  red: '#c8282f',
  redDeep: '#8e1218',
  redLight: '#ff6b4a',
  gold: '#e8b04a',
  goldLight: '#f8dc8f',
  goldDeep: '#a3741c',
  jade: '#2f8a6a',
  plum: '#f08aa6',
  plumLight: '#ffd0dc',
  ink: '#3a1a12',
  branch: '#5a3326',
  cream: '#fff4e0',
  orange: '#f39a1f',
}

const r1 = (value: number) => Math.round(value * 10) / 10
const delay = (seconds: number) => ({ animationDelay: `${seconds}s` }) as CSSProperties
const safeId = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, '')
const FU_FONT = "'Noto Serif SC', 'Noto Serif CJK SC', 'Songti SC', 'SimSun', 'Microsoft YaHei', serif"

/* ── Signature pieces ────────────────────────────────────── */

/** Round red silk lantern: gold caps, ribs, a glowing centre and a red-and-gold tassel. */
export function Lantern({ className = '' }: ArtProps) {
  const id = safeId(useId())
  return <svg viewBox="0 0 60 100" className={`cny-lantern ${className}`} focusable="false">
    <defs>
      <radialGradient id={`${id}-silk`} cx=".5" cy=".45" r=".6">
        <stop offset="0" stopColor="#ffb36b" /><stop offset=".35" stopColor={cn.redLight} /><stop offset=".75" stopColor={cn.red} /><stop offset="1" stopColor={cn.redDeep} />
      </radialGradient>
    </defs>
    <path d="M30 0V11" stroke={cn.goldDeep} strokeWidth="1.4" />
    <rect x="19" y="10" width="22" height="7" rx="2" fill={cn.gold} />
    <ellipse cx="30" cy="43" rx="27" ry="25" fill={`url(#${id}-silk)`} />
    <path d="M30 18V68M18 20Q8 43 18 66M42 20Q52 43 42 66" fill="none" stroke={cn.redDeep} strokeWidth="1.2" opacity=".45" />
    <path d="M6 33Q30 26 54 33M6 53Q30 60 54 53" fill="none" stroke={cn.gold} strokeWidth="1.3" opacity=".85" />
    <rect x="19" y="66" width="22" height="7" rx="2" fill={cn.gold} />
    <circle cx="30" cy="77" r="2.6" fill={cn.gold} />
    <path d="M25 80H35L37 97H23Z" fill={cn.red} />
    <path d="M27 81V96M30 81V97M33 81V96" stroke={cn.goldLight} strokeWidth=".9" opacity=".8" />
  </svg>
}

/** Hanging 福 ("good fortune") diamond with a knot and tassel. */
export function FuCharm({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 64 112" className={`cny-fu ${className}`} focusable="false">
    <path d="M32 0V10" stroke={cn.goldDeep} strokeWidth="1.4" />
    <rect x="12" y="18" width="40" height="40" rx="3" transform="rotate(45 32 38)" fill={cn.red} stroke={cn.gold} strokeWidth="2.4" />
    <rect x="17" y="23" width="30" height="30" rx="2" transform="rotate(45 32 38)" fill="none" stroke={cn.goldLight} strokeWidth=".8" opacity=".8" />
    <text x="32" y="39" textAnchor="middle" dominantBaseline="central" fontSize="24" fontWeight="700" fontFamily={FU_FONT} fill={cn.goldLight}>福</text>
    <path d="M32 66V72" stroke={cn.gold} strokeWidth="1.6" />
    <path d="M26 72L32 78L38 72L32 66Z" fill={cn.gold} />
    <path d="M27 80H37L39 108H25Z" fill={cn.red} />
    <path d="M29 81V107M32 81V108M35 81V107" stroke={cn.goldLight} strokeWidth=".9" opacity=".8" />
  </svg>
}

/** A five-petal plum blossom (梅花), the flower of the new spring. */
export function PlumBlossom({ className = '' }: ArtProps) {
  return <svg viewBox="-12 -12 24 24" className={`cny-blossom ${className}`} aria-hidden="true" focusable="false">
    {[0, 72, 144, 216, 288].map(angle => {
      const a = ((angle - 90) * Math.PI) / 180
      return <circle key={angle} cx={r1(Math.cos(a) * 5.4)} cy={r1(Math.sin(a) * 5.4)} r="5" fill={cn.plum} />
    })}
    <circle r="3.6" fill={cn.plumLight} />
    <circle r="1.6" fill={cn.gold} />
  </svg>
}

/** Blossom drawn into a larger picture (no own svg). */
function blossom(x: number, y: number, size: number, key: string | number) {
  return <g key={key}>
    {[0, 72, 144, 216, 288].map(angle => {
      const a = ((angle - 90 + x) * Math.PI) / 180
      return <circle key={angle} cx={r1(x + Math.cos(a) * size)} cy={r1(y + Math.sin(a) * size)} r={r1(size * 0.92)} fill={cn.plum} />
    })}
    <circle cx={x} cy={y} r={r1(size * 0.65)} fill={cn.plumLight} />
    <circle cx={x} cy={y} r={r1(size * 0.28)} fill={cn.gold} />
  </g>
}

/** Plum branch reaching in from the top-left corner, in blossom. */
export function PlumBranch({ className = '' }: ArtProps) {
  const flowers: [number, number, number][] = [[52, 22, 6.5], [88, 40, 7.5], [120, 30, 6], [148, 62, 7], [176, 78, 6], [70, 64, 5.5], [200, 96, 5], [36, 44, 5]]
  const buds: [number, number][] = [[104, 18], [160, 50], [190, 108], [60, 86], [134, 82]]
  return <svg viewBox="0 0 220 130" className={`cny-plum ${className}`} focusable="false">
    <path d="M0 6C30 14 60 24 88 40C116 56 150 64 176 78C192 87 204 96 214 112" fill="none" stroke={cn.branch} strokeWidth="5" strokeLinecap="round" />
    <path d="M44 22C52 12 62 8 76 6M88 40C96 26 108 20 122 16M120 56C128 46 140 40 160 50M60 30C62 46 62 58 58 86M150 66C146 74 138 80 134 82M176 78C184 88 188 98 190 108" fill="none" stroke={cn.branch} strokeWidth="2.6" strokeLinecap="round" />
    {buds.map(([x, y]) => <ellipse key={`b${x}`} cx={x} cy={y} rx="3" ry="3.6" fill={cn.plum} />)}
    {flowers.map(([x, y, size], i) => blossom(x, y, size, i))}
  </svg>
}

/* Firecrackers braided in pairs down the cord, each pair splayed out a little further. */
const crackerPairs = Array.from({ length: 6 }, (_, i) => ({ y: 36 + i * 16, splay: 34 + (i % 2) * 6 }))

/** String of firecrackers (鞭炮): a red cord with a Chinese knot at the top, pairs of crackers
 *  braided down it, each with gold bands and a fuse, and a red tassel at the bottom. */
export function Firecrackers({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 64 140" className={`cny-crackers ${className}`} focusable="false">
    <path d="M32 0V128" stroke={cn.redDeep} strokeWidth="1.6" />
    {/* Chinese knot: a loop, a woven diamond, and two short tails. */}
    <path d="M32 2C26 2 26 10 32 10C38 10 38 2 32 2Z" fill="none" stroke={cn.red} strokeWidth="1.6" />
    <path d="M32 10L41 19L32 28L23 19Z" fill={cn.red} stroke={cn.goldDeep} strokeWidth=".8" />
    <path d="M27.5 14.5L36.5 23.5M36.5 14.5L27.5 23.5M30 12L39 21M34 12L25 21" stroke={cn.gold} strokeWidth=".8" opacity=".8" />
    {crackerPairs.map(({ y, splay }) => [-1, 1].map(side => <g key={`${y}${side}`} transform={`rotate(${side * splay} 32 ${y})`}>
      <path d={`M32 ${y}V${y - 4}`} stroke={cn.goldDeep} strokeWidth="1" />
      <rect x="27" y={y - 23} width="10" height="19" rx="2.2" fill={cn.red} />
      <rect x="33.4" y={y - 23} width="3.6" height="19" rx="1.6" fill={cn.redDeep} opacity=".55" />
      <path d={`M27 ${y - 19.6}H37M27 ${y - 7.4}H37`} stroke={cn.gold} strokeWidth="1.4" />
      <path d={`M32 ${y - 23}V${y - 27}`} stroke={cn.ink} strokeWidth="1" strokeLinecap="round" />
    </g>))}
    {/* Tassel. */}
    <path d="M28 124H36L35 128H29Z" fill={cn.gold} />
    <path d="M29 128L28 140M31 128L30.5 140M33 128L33.5 140M35 128L36 140" stroke={cn.red} strokeWidth="1.6" strokeLinecap="round" />
  </svg>
}

/** Red envelope (红包) with a gold coin seal. */
export function RedEnvelope({ className = '' }: ArtProps) {
  const id = safeId(useId())
  return <svg viewBox="0 0 70 92" className={`cny-envelope ${className}`} focusable="false">
    <defs>
      <linearGradient id={`${id}-paper`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#e2383d" /><stop offset="1" stopColor={cn.redDeep} />
      </linearGradient>
    </defs>
    <rect x="7" y="6" width="56" height="82" rx="5" fill={`url(#${id}-paper)`} />
    <path d="M7 12Q35 40 63 12V11Q63 6 58 6H12Q7 6 7 11Z" fill={cn.red} />
    <path d="M7 12Q35 40 63 12" fill="none" stroke={cn.gold} strokeWidth="1.4" />
    <circle cx="35" cy="34" r="10" fill={cn.gold} stroke={cn.goldDeep} strokeWidth="1" />
    <rect x="31.5" y="30.5" width="7" height="7" fill={cn.redDeep} />
    {/* A paper-cut band of auspicious clouds along the bottom, and a gold plum blossom. */}
    <path d="M13 82C13 77 18 75 21 78C22 73 29 73 30 78C32 74 38 74 40 78C41 73 48 73 49 78C52 75 57 77 57 82Z" fill={cn.gold} opacity=".9" />
    <path d="M21 78Q24 80 22 82M30 78Q33 80 31 82M40 78Q43 80 41 82M49 78Q52 80 50 82" fill="none" stroke={cn.redDeep} strokeWidth=".8" />
    <g transform="translate(35 60)">
      {[0, 72, 144, 216, 288].map(angle => <circle key={angle} cx={r1(Math.cos(((angle - 90) * Math.PI) / 180) * 4)} cy={r1(Math.sin(((angle - 90) * Math.PI) / 180) * 4)} r="2.8" fill={cn.gold} opacity=".85" />)}
      <circle r="1.8" fill={cn.redDeep} />
    </g>
    <rect x="9.5" y="8.5" width="51" height="77" rx="4" fill="none" stroke={cn.goldLight} strokeWidth=".7" opacity=".5" />
  </svg>
}

/** Bowl of mandarins (lucky gold) with leaves. */
export function Mandarins({ className = '' }: ArtProps) {
  const fruit: [number, number, number][] = [[44, 62, 15], [86, 62, 15], [65, 56, 16], [54, 44, 13], [77, 42, 13]]
  return <svg viewBox="0 0 130 110" className={`cny-mandarins ${className}`} focusable="false">
    <ellipse cx="65" cy="98" rx="50" ry="6" fill={cn.ink} opacity=".12" />
    {fruit.map(([x, y, r]) => <g key={`${x}-${y}`}>
      <circle cx={x} cy={y} r={r} fill={cn.orange} />
      <circle cx={x - r * 0.35} cy={y - r * 0.35} r={r * 0.3} fill="#ffd27a" opacity=".7" />
    </g>)}
    <path d="M70 30C76 22 86 20 92 24C86 30 78 32 70 30ZM60 30C56 22 48 20 42 22C46 28 54 32 60 30Z" fill={cn.jade} />
    <path d="M18 70H112C110 88 92 98 65 98C38 98 20 88 18 70Z" fill={cn.red} />
    <path d="M18 70H112" stroke={cn.gold} strokeWidth="2.4" />
    <path d="M30 82Q65 92 100 82" fill="none" stroke={cn.gold} strokeWidth="1.2" opacity=".8" />
  </svg>
}

/** Lion-dance head (舞狮), front view: big eyes, mirror, horn, furry brows and beard. */
export function LionHead({ className = '' }: ArtProps) {
  const id = safeId(useId())
  const fringe = Array.from({ length: 13 }, (_, i) => {
    const a = Math.PI * (0.95 + (i / 12) * 1.1)
    return [r1(70 + Math.cos(a) * 58), r1(66 + Math.sin(a) * 54)]
  })
  return <svg viewBox="0 0 140 124" className={`cny-lion-head ${className}`} focusable="false">
    <defs>
      <radialGradient id={`${id}-face`} cx=".5" cy=".35" r=".7">
        <stop offset="0" stopColor="#ef4b3c" /><stop offset=".7" stopColor={cn.red} /><stop offset="1" stopColor={cn.redDeep} />
      </radialGradient>
    </defs>
    {/* Fur fringe around the head. */}
    {fringe.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="9" fill={i % 2 ? cn.goldLight : '#fff6e6'} />)}
    {/* Small furry ears. */}
    <path d="M28 34L18 12L44 24Z" fill={cn.gold} /><path d="M112 34L122 12L96 24Z" fill={cn.gold} />
    <path d="M28 30L22 17L38 24Z" fill="#fff6e6" /><path d="M112 30L118 17L102 24Z" fill="#fff6e6" />
    <path d="M18 70C18 32 44 12 70 12C96 12 122 32 122 70C122 96 100 110 70 110C40 110 18 96 18 70Z" fill={`url(#${id}-face)`} />
    <path d="M30 40Q70 20 110 40" fill="none" stroke={cn.gold} strokeWidth="3" />
    {/* Horn and forehead mirror. */}
    <path d="M65 16L70 2L75 16Z" fill={cn.gold} />
    <circle cx="70" cy="30" r="7" fill="#e9f3f5" stroke={cn.gold} strokeWidth="2" />
    <circle cx="68" cy="28" r="2" fill="#fff" />
    {/* Furry brows. */}
    <path d="M30 48Q44 36 60 44M80 44Q96 36 110 48" fill="none" stroke="#fff6e6" strokeWidth="7" strokeLinecap="round" />
    {/* Eyes with gold rims; the lids blink on desktop. */}
    {[48, 92].map(x => <g key={x}>
      <circle cx={x} cy="58" r="12" fill="#fff" stroke={cn.gold} strokeWidth="2.4" />
      <circle cx={x + 1} cy="59" r="6.2" fill={cn.ink} />
      <circle cx={x + 3} cy="56.5" r="2" fill="#fff" />
      <path className="cny-blink" d={`M${x - 12.5} 58A12.5 12.5 0 0 1 ${x + 12.5} 58Z`} fill={cn.red} />
    </g>)}
    {/* Gold nose bulb and pom-pom cheeks. */}
    <path d="M58 70Q70 60 82 70Q84 80 70 82Q56 80 58 70Z" fill={cn.gold} />
    <ellipse cx="66" cy="69" rx="4" ry="2.4" fill="#fff6dc" opacity=".75" />
    <circle cx="26" cy="80" r="7" fill={cn.jade} /><circle cx="114" cy="80" r="7" fill={cn.jade} />
    {/* Wide open mouth with teeth and tongue, and a white beard. */}
    <path d="M34 84Q70 120 106 84Q70 96 34 84Z" fill={cn.redDeep} />
    <path d="M56 98Q70 110 84 98Q70 102 56 98Z" fill={cn.plum} />
    <path d="M42 87L47 94L52 89.5M88 89.5L93 94L98 87" fill="#fff" />
    <path d="M40 104Q48 116 56 106Q62 118 70 108Q78 118 84 106Q92 116 100 104" fill="none" stroke="#fff6e6" strokeWidth="6" strokeLinecap="round" />
  </svg>
}

/** Lion dance, side view, for the footer and banner: head, cloth body, two dancers' legs.
 *  Two layers so it can walk on every device: the legs layer shuffles (HTML transform),
 *  the body layer bobs on top. */
export function LionDancer({ className = '' }: ArtProps) {
  const id = safeId(useId())
  const scallops = Array.from({ length: 9 }, (_, i) => `M${30 + i * 15} 66q7.5 9 15 0`).join('')
  return <span className={`cny-lion-dancer ${className}`}>
    <span className="cny-lion-legs">
      <svg viewBox="0 0 200 110" focusable="false">
        {[[46, 0], [70, 1], [126, 0], [150, 1]].map(([x, phase]) => <g key={x}>
          <path d={`M${x} 64L${x + (phase ? 4 : -4)} 100`} stroke="#f2b84b" strokeWidth="9" strokeLinecap="round" />
          <path d={`M${x + (phase ? 4 : -4) - 6} 101H${x + (phase ? 4 : -4) + 7}`} stroke={cn.ink} strokeWidth="5" strokeLinecap="round" />
        </g>)}
      </svg>
    </span>
    <svg viewBox="0 0 200 110" className="cny-lion-body" focusable="false">
      <defs>
        <linearGradient id={`${id}-cloth`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ef4b3c" /><stop offset=".7" stopColor={cn.red} /><stop offset="1" stopColor={cn.redDeep} />
        </linearGradient>
      </defs>
      {/* Cloth body with gold scales and a fur trim. */}
      <path d="M22 66C20 44 40 30 70 30C100 30 120 34 140 40L150 66Z" fill={`url(#${id}-cloth)`} />
      <path d="M40 46q8 -6 16 0q8 -6 16 0q8 -6 16 0q8 -6 16 0q8 -6 16 0" fill="none" stroke={cn.gold} strokeWidth="1.6" opacity=".9" />
      <path d={scallops} fill="none" stroke="#fff6e6" strokeWidth="4" strokeLinecap="round" />
      <path d="M22 62C12 58 6 48 10 40C14 46 18 50 26 52Z" fill={cn.gold} />
      {/* Head, in profile, facing right. */}
      <path d="M134 36C138 16 156 6 174 10C190 14 198 28 196 44C194 58 184 66 170 68L140 66Z" fill={`url(#${id}-cloth)`} />
      <path d="M140 30Q160 16 186 20" fill="none" stroke="#fff6e6" strokeWidth="6" strokeLinecap="round" />
      <path d="M168 8L174 0L178 10Z" fill={cn.gold} />
      <circle cx="160" cy="22" r="4" fill="#e9f3f5" stroke={cn.gold} strokeWidth="1.4" />
      <circle cx="180" cy="34" r="7" fill="#fff" stroke={cn.gold} strokeWidth="1.8" />
      <circle cx="182" cy="35" r="3.6" fill={cn.ink} />
      <path d="M170 56Q186 64 198 52Q188 56 172 50Z" fill={cn.redDeep} />
      <path d="M168 60Q178 72 190 64" fill="none" stroke="#fff6e6" strokeWidth="5" strokeLinecap="round" />
      <ellipse cx="192" cy="45" rx="5" ry="4" fill={cn.gold} />
      <circle cx="150" cy="52" r="5" fill={cn.jade} />
    </svg>
  </span>
}

/** Ancient gold coin with a square hole. */
export function GoldCoin({ className = '' }: ArtProps) {
  return <svg viewBox="-20 -20 40 40" className={`cny-coin ${className}`} aria-hidden="true" focusable="false">
    <circle r="18" fill={cn.gold} stroke={cn.goldDeep} strokeWidth="1.6" />
    <circle r="13.5" fill="none" stroke={cn.goldDeep} strokeWidth="1.2" opacity=".7" />
    <rect x="-5" y="-5" width="10" height="10" fill={cn.redDeep} />
    {[[0, -9.5], [0, 9.5], [-9.5, 0], [9.5, 0]].map(([x, y]) => <circle key={`${x}${y}`} cx={x} cy={y} r="1.6" fill={cn.goldDeep} />)}
  </svg>
}

/* ── Small decorations ───────────────────────────────────── */

/** Section divider: auspicious clouds (祥云) scrolling out from a gold coin. */
export function CloudDivider({ className = '' }: ArtProps) {
  const cloud = (x: number, flip: number) => `M${x} 18c${-4 * flip} 0 ${-7 * flip} -3 ${-7 * flip} -6s${3 * flip} -6 ${7 * flip} -6c${2 * flip} -4 ${8 * flip} -5 ${11 * flip} -1c${4 * flip} -3 ${10 * flip} -1 ${10 * flip} 4c${4 * flip} 0 ${6 * flip} 3 ${6 * flip} 5s${-3 * flip} 4 ${-6 * flip} 4Z`
  let left = ''
  for (let x = 60; x < 540; x += 80) left += cloud(x, 1)
  let right = ''
  for (let x = 1140; x > 660; x -= 80) right += cloud(x, -1)
  return <svg viewBox="0 0 1200 32" preserveAspectRatio="xMidYMid slice" className={`cny-divider ${className}`} aria-hidden="true" focusable="false">
    <path d="M0 18H560M640 18H1200" stroke={cn.gold} strokeWidth="1" opacity=".55" />
    <path d={left + right} fill="none" stroke={cn.gold} strokeWidth="1.4" opacity=".8" />
    <g transform="translate(600 16)">
      <circle r="12" fill={cn.gold} stroke={cn.goldDeep} strokeWidth="1.2" />
      <rect x="-3.5" y="-3.5" width="7" height="7" fill={cn.red} />
    </g>
  </svg>
}

/** String of small red lanterns along the header's bottom edge; they glow in turn. */
export function LanternString({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 1200 24" preserveAspectRatio="none" className={`cny-lantern-string ${className}`} aria-hidden="true" focusable="false">
    <path d="M0 4Q150 12 300 4T600 4T900 4T1200 4" fill="none" stroke={cn.goldDeep} strokeWidth=".8" opacity=".6" vectorEffect="non-scaling-stroke" />
    {Array.from({ length: 24 }, (_, i) => {
      const x = 25 + i * 50
      const y = 5 + Math.abs(Math.sin((x / 300) * Math.PI)) * 6
      return <g key={i} transform={`translate(${x} ${r1(y)})`}>
        <rect className="cny-string-lantern" style={delay(-i * 0.4)} x="-4" y="1" width="8" height="9" rx="3.6" fill={i % 4 === 3 ? cn.gold : cn.red} />
        <path d="M-2 1H2M-2 10H2" stroke={cn.gold} strokeWidth="1" />
      </g>
    })}
  </svg>
}

/** Small lantern hanging in the corner of a menu card (the swing is on the HTML wrapper). */
export function LanternCharm({ length = '12px', delaySeconds = 0 }: { length?: string; delaySeconds?: number }) {
  return <span className="cny-charm" style={{ '--len': length, animationDelay: `${delaySeconds}s` } as CSSProperties}>
    <span className="cny-charm-thread" />
    <Lantern className="cny-charm-body" />
  </span>
}

/** Plum blossom on the logo's corner. */
export function BlossomLogoMark() {
  return <span className="cny-logo-blossom" aria-hidden="true"><PlumBlossom className="size-full" /></span>
}

/** Photo frame decoration: two lanterns hanging from the top corners and a blossom sprig. */
export function LunarPhotoDecor() {
  return <div className="cny-photo-decor" aria-hidden="true">
    <span className="cny-photo-lantern is-left"><Lantern className="size-full" /></span>
    <span className="cny-photo-lantern is-right"><Lantern className="size-full" /></span>
    <span className="cny-photo-plum"><PlumBranch className="size-full" /></span>
  </div>
}

/* ── Step-card icons (currentColor) ──────────────────────── */

export function LanternIcon({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
    <path d="M16 1V5" stroke="currentColor" strokeWidth="1.6" />
    <rect x="11" y="5" width="10" height="3" rx="1" fill="currentColor" />
    <ellipse cx="16" cy="16" rx="11" ry="9" fill="currentColor" opacity=".9" />
    <path d="M16 8V24M10.5 9Q7 16 10.5 23M21.5 9Q25 16 21.5 23" fill="none" stroke="#fff" strokeWidth="1" opacity=".45" />
    <rect x="11" y="24" width="10" height="3" rx="1" fill="currentColor" />
    <path d="M14 27H18L19 31H13Z" fill="currentColor" opacity=".7" />
  </svg>
}

export function EnvelopeIcon({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
    <rect x="6" y="3" width="20" height="27" rx="2.5" fill="currentColor" />
    <path d="M6 6Q16 16 26 6" fill="none" stroke="#fff" strokeWidth="1.4" opacity=".6" />
    <circle cx="16" cy="14" r="4" fill="#fff" opacity=".85" />
    <rect x="14.6" y="12.6" width="2.8" height="2.8" fill="currentColor" />
  </svg>
}

export function DumplingIcon({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
    <path d="M4 19H28C27 25 22 29 16 29C10 29 5 25 4 19Z" fill="currentColor" />
    <path d="M8 18C8 12 12 9 16 9C20 9 24 12 24 18Z" fill="currentColor" opacity=".55" />
    <path d="M11 11L12.5 14M16 9.5V13M21 11L19.5 14" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    <path d="M9 5Q11 3 9 1M15 6Q17 4 15 2" fill="none" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" opacity=".5" />
  </svg>
}
