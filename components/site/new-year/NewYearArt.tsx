import { useId, type CSSProperties } from 'react'

/*
 * Shared New Year artwork ("Midnight Gold"): inline SVG and CSS only, no icon library.
 * Geometry is deterministic so server and client markup match. Moving parts carry
 * classes animated in app/new-year.css and never a transform attribute of their own;
 * positioned parts sit inside a translated parent.
 */

type ArtProps = { className?: string }

export const ny = {
  gold: '#e0b04f',
  goldLight: '#f7dc93',
  goldDeep: '#9a6b17',
  rose: '#e05780',
  violet: '#7d73d8',
  teal: '#3fb8c9',
  night: '#141a3d',
  cream: '#fffaf0',
}

const r1 = (value: number) => Math.round(value * 10) / 10
const delay = (seconds: number) => ({ animationDelay: `${seconds}s` }) as CSSProperties
const safeId = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, '')

/** Four-point gold sparkle. */
export function NewYearSparkle({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 24 24" className={`ny-sparkle-mark ${className}`} aria-hidden="true" focusable="false">
    <path d="M12 0C12.9 7.4 16.6 11.1 24 12C16.6 12.9 12.9 16.6 12 24C11.1 16.6 7.4 12.9 0 12C7.4 11.1 11.1 7.4 12 0Z" fill="currentColor" />
  </svg>
}

/* ── Step card icons ─────────────────────────────────────── */

export function NewYearStarIcon({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
    <path d="M16 3L19.6 11.7L29 12.4L21.8 18.5L24.1 27.6L16 22.6L7.9 27.6L10.2 18.5L3 12.4L12.4 11.7Z" fill="currentColor" />
    <circle cx="27" cy="5" r="1.6" fill="currentColor" opacity=".6" />
    <circle cx="5" cy="27" r="1.2" fill="currentColor" opacity=".5" />
  </svg>
}

export function NewYearGlassIcon({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
    <path d="M10 3H22L21 12C20.6 15.6 18.6 17.6 16 17.6C13.4 17.6 11.4 15.6 11 12Z" fill="none" stroke="currentColor" strokeWidth="2" strokeLinejoin="round" />
    <path d="M11.4 8.5H20.6L20.2 12C19.9 14.4 18.3 15.8 16 15.8C13.7 15.8 12.1 14.4 11.8 12Z" fill="currentColor" opacity=".45" />
    <path d="M16 17.6V27M11 28.5H21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    <circle cx="14.5" cy="11" r="1" fill="currentColor" /><circle cx="17.5" cy="13" r=".8" fill="currentColor" />
  </svg>
}

export function NewYearGiftIcon({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 32 32" className={className} aria-hidden="true" focusable="false">
    <rect x="5" y="13" width="22" height="15" rx="2" fill="none" stroke="currentColor" strokeWidth="2" />
    <rect x="3.5" y="9" width="25" height="5" rx="1.5" fill="currentColor" opacity=".35" stroke="currentColor" strokeWidth="2" />
    <path d="M16 9V28" stroke="currentColor" strokeWidth="2" />
    <path d="M16 9C13 4 8.5 5 9.5 8C10.2 9.5 13 9.3 16 9ZM16 9C19 4 23.5 5 22.5 8C21.8 9.5 19 9.3 16 9Z" fill="currentColor" />
  </svg>
}

/* ── Fireworks ───────────────────────────────────────────── */

const burstColours = [ny.gold, ny.rose, ny.violet, ny.teal, ny.goldLight]

export type FireworkKind = 'peony' | 'willow' | 'ring'

const at = (radius: number, angle: number) => ({ x: r1(Math.cos(angle) * radius), y: r1(Math.sin(angle) * radius) })

/** Fixed glitter points for the crackle after a burst (same on every render). */
const crackle = Array.from({ length: 9 }, (_, i) => at(14 + ((i * 17) % 30), (i * 2.39996) % (Math.PI * 2)))

/**
 * One firework. A trail rises, then the burst opens and falls away, an inner ring spins and
 * glitter crackles. Three kinds: `peony` (rays with bright tips), `willow` (long drooping gold
 * strands) and `ring` (a circle of stars). `--dur` and `--delay` (seconds) stagger a scene.
 *
 * Every moving part is its own HTML element animated with transform/opacity, so the whole
 * firework runs on the compositor — cheap enough for phones (the SVGs inside never animate).
 */
export function Firework({ colour = 0, size = 1, kind = 'peony', style }: { colour?: number; size?: number; kind?: FireworkKind; style?: CSSProperties }) {
  const main = kind === 'willow' ? ny.goldLight : burstColours[colour % burstColours.length]
  const second = kind === 'willow' ? ny.gold : burstColours[(colour + 2) % burstColours.length]
  const rayCount = kind === 'willow' ? 22 : 16
  const rays = Array.from({ length: rayCount }, (_, i) => {
    const angle = (i / rayCount) * Math.PI * 2
    return { from: at(kind === 'willow' ? 6 : 9, angle), to: at(kind === 'willow' ? 46 : 42, angle) }
  })
  const stars = kind === 'ring' ? Array.from({ length: 24 }, (_, i) => at(i % 2 ? 40 : 34, (i / 24) * Math.PI * 2)) : []
  const inner = Array.from({ length: 10 }, (_, i) => at(24, ((i + 0.5) / 10) * Math.PI * 2))

  return <span className={`ny-firework is-${kind}`} style={{ ...style, '--size': size } as CSSProperties}>
    <span className="ny-firework-trail" style={{ background: `linear-gradient(${main}, transparent)` }} />
    <svg viewBox="-50 -50 100 100" className="ny-firework-burst" focusable="false">
      {/* Soft halo instead of a blur filter: painted once, free to animate. */}
      <circle r="30" fill={main} opacity=".12" />
      <circle r="10" fill={main} opacity=".28" />
      {kind !== 'ring' && rays.map(({ from, to }, i) => <path key={i} d={`M${from.x} ${from.y}L${to.x} ${to.y}`} stroke={i % 2 ? main : second} strokeWidth={kind === 'willow' ? 1.1 : 1.8} strokeLinecap="round" opacity={kind === 'willow' ? 0.85 : 1} />)}
      {kind !== 'ring' && rays.map(({ to }, i) => <circle key={`t${i}`} cx={to.x} cy={to.y} r={kind === 'willow' ? 1.4 : 2.2} fill={i % 3 ? main : '#fff6dc'} />)}
      {stars.map(({ x, y }, i) => <circle key={`s${i}`} cx={x} cy={y} r={i % 2 ? 2.4 : 1.8} fill={i % 2 ? main : second} />)}
    </svg>
    <span className="ny-firework-inner"><svg viewBox="-50 -50 100 100" focusable="false">
      {inner.map(({ x, y }, i) => <circle key={i} cx={x} cy={y} r="3.4" fill={i % 2 ? second : '#fff6dc'} />)}
    </svg></span>
    <span className="ny-firework-crackle"><svg viewBox="-50 -50 100 100" focusable="false">
      {crackle.map(({ x, y }, i) => <circle key={i} cx={x} cy={y} r="1.3" fill="#ffffff" />)}
    </svg></span>
  </span>
}

/* ── "2027" foil balloons ────────────────────────────────── */

/** Gold foil number balloons spelling the year, each bobbing on its own string. */
export function YearBalloons({ year, className = '' }: { year: number; className?: string }) {
  const id = safeId(useId())
  const digits = String(year).split('')
  return <svg viewBox="0 0 230 170" className={`ny-year-balloons ${className}`} aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`${id}-foil`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#fff3c4" /><stop offset=".35" stopColor={ny.gold} /><stop offset=".6" stopColor="#fbe7a6" /><stop offset="1" stopColor={ny.goldDeep} />
      </linearGradient>
    </defs>
    {digits.map((digit, i) => {
      const x = 30 + i * 55
      const y = 70 + (i % 2) * 10
      return <g key={i} transform={`translate(${x} ${y})`}>
        <g className="ny-balloon" style={delay(-i * 0.9)}>
          <path d="M0 18C-4 40 6 58 0 86" fill="none" stroke={ny.goldDeep} strokeWidth="1" opacity=".7" />
          <text x="0" y="22" textAnchor="middle" className="ny-balloon-digit" fill={`url(#${id}-foil)`} stroke={ny.goldDeep} strokeWidth="1.6" paintOrder="stroke" suppressHydrationWarning>{digit}</text>
          <text x="-1.6" y="20.4" textAnchor="middle" className="ny-balloon-shine" fill="#ffffff" opacity=".45" suppressHydrationWarning>{digit}</text>
        </g>
      </g>
    })}
  </svg>
}

/* ── Small decorations ───────────────────────────────────── */

/** A string of tiny gold beads with twinkling points, along the header's bottom edge. */
export function NewYearBeads({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 1200 16" preserveAspectRatio="none" className={`ny-beads ${className}`} aria-hidden="true" focusable="false">
    <path d="M0 4Q150 12 300 4T600 4T900 4T1200 4" fill="none" stroke={ny.goldDeep} strokeWidth=".8" opacity=".55" vectorEffect="non-scaling-stroke" />
    {Array.from({ length: 30 }, (_, i) => <circle key={i} className="ny-bead" style={delay(-i * 0.3)} cx={20 + i * 40} cy={4 + Math.abs(Math.sin(((20 + i * 40) / 300) * Math.PI)) * 6} r="2" fill={i % 3 ? ny.gold : ny.goldLight} />)}
  </svg>
}

/** Mirror ball hanging from a thread; its facets slide by to read as turning. */
export function DiscoBall({ size = '24px', length = '12px', delaySeconds = 0 }: { size?: string; length?: string; delaySeconds?: number }) {
  return <span className="ny-discoball" style={{ '--size': size, '--len': length, animationDelay: `${delaySeconds}s` } as CSSProperties}>
    <span className="ny-discoball-thread" />
    <span className="ny-discoball-ball"><span className="ny-discoball-facets" /></span>
  </span>
}

/** Small party hat perched on the logo's corner. */
export function NewYearPartyHat() {
  return <span className="ny-logo-hat" aria-hidden="true">
    <svg viewBox="0 0 24 28" focusable="false">
      <path d="M12 2L21 24H3Z" fill={ny.violet} />
      <path d="M8.2 11.5L15.8 11.5M6.3 16.4L17.7 16.4M4.6 21L19.4 21" stroke={ny.gold} strokeWidth="1.6" />
      <rect x="2" y="23" width="20" height="3.4" rx="1.7" fill={ny.gold} />
      <circle cx="12" cy="2.6" r="2.6" fill={ny.rose} />
    </svg>
  </span>
}

/* Story-photo streamers: three ribbon swags, each drawn twice (the ribbon and a thin light edge)
   so they read as flat paper ribbon, with corkscrew ends hanging at both top corners. */
const photoStreamers = [
  { d: 'M-4 2C40 30 70 -6 110 22S170 10 196 26', colour: ny.violet, light: '#b9b2f0', cls: '' },
  { d: 'M404 2C360 32 330 -4 292 24S228 8 206 28', colour: ny.rose, light: '#ffc0d4', cls: ' is-b' },
  { d: 'M120 0C150 24 170 4 200 20S260 4 290 22', colour: ny.gold, light: ny.goldLight, cls: ' is-c' },
]
const corkscrew = (x: number, dir: number) => `M${x} 2c${-8 * dir} 7 ${8 * dir} 13 0 20c${-8 * dir} 7 ${8 * dir} 13 0 20c${-6 * dir} 5 ${6 * dir} 10 0 15`

/* Confetti gathered at the photo's top-right corner, half over the frame: [x, y, shape, colour, turn]. */
const cornerConfetti: [number, number, 'strip' | 'dot' | 'tri' | 'curl', string, number][] = [
  [10, 30, 'strip', ny.rose, 20], [26, 14, 'dot', ny.gold, 0], [40, 34, 'tri', ny.teal, -15], [56, 10, 'strip', ny.violet, -40],
  [70, 30, 'curl', ny.gold, 0], [84, 16, 'dot', ny.rose, 0], [46, 54, 'strip', ny.gold, 60], [74, 52, 'tri', ny.violet, 30],
  [90, 40, 'strip', ny.teal, -10], [20, 50, 'dot', ny.violet, 0], [60, 70, 'dot', ny.teal, 0], [86, 70, 'strip', ny.rose, 45],
]

function confettiPiece(shape: 'strip' | 'dot' | 'tri' | 'curl', fill: string) {
  if (shape === 'dot') return <circle r="2.6" fill={fill} />
  if (shape === 'tri') return <path d="M0 -3.4L3 2.2H-3Z" fill={fill} />
  if (shape === 'curl') return <path d="M-5 0q2.5 -4 5 0t5 0" fill="none" stroke={fill} strokeWidth="1.8" strokeLinecap="round" />
  return <rect x="-3.6" y="-1.4" width="7.2" height="2.8" rx=".6" fill={fill} />
}

/** Streamers draped over the photo's top, confetti spilling over a corner, and a party popper. */
export function NewYearPhotoDecor() {
  return <div className="ny-photo-decor" aria-hidden="true">
    <svg viewBox="0 0 400 60" className="ny-photo-streamers" focusable="false">
      {photoStreamers.map(({ d, colour, light, cls }) => <g key={d} className={`ny-streamer${cls}`}>
        <path d={d} fill="none" stroke={colour} strokeWidth="5" strokeLinecap="round" />
        <path d={d} fill="none" stroke={light} strokeWidth="1.3" strokeLinecap="round" transform="translate(0 -1.6)" opacity=".85" />
      </g>)}
      <path d={corkscrew(-2, 1)} fill="none" stroke={ny.violet} strokeWidth="4" strokeLinecap="round" />
      <path d={corkscrew(402, -1)} fill="none" stroke={ny.rose} strokeWidth="4" strokeLinecap="round" />
    </svg>
    <svg viewBox="0 0 100 80" className="ny-photo-confetti" focusable="false">
      {cornerConfetti.map(([x, y, shape, fill, turn], i) => <g key={i} transform={`translate(${x} ${y}) rotate(${turn})`}>
        <g className="ny-photo-bit" style={delay(-i * 0.4)}>{confettiPiece(shape, fill)}</g>
      </g>)}
    </svg>
    <svg viewBox="0 0 90 90" className="ny-photo-popper" focusable="false">
      {/* Striped paper cone, pointing up and out of the corner. */}
      <path d="M8 84L30 34L58 62Z" fill={ny.violet} />
      <path d="M14 70L38 42M21 77L47 51M11 79L27 44" stroke={ny.gold} strokeWidth="3.2" opacity=".9" />
      <path d="M30 34L58 62" stroke={ny.goldLight} strokeWidth="3" strokeLinecap="round" />
      {/* What it shot out: ribbon curls, confetti and two sparkles. */}
      <path d="M46 46C50 30 62 30 60 20C58 12 68 8 72 14" fill="none" stroke={ny.rose} strokeWidth="2.4" strokeLinecap="round" />
      <path d="M50 52C64 48 66 38 76 40C84 42 86 34 82 30" fill="none" stroke={ny.teal} strokeWidth="2.4" strokeLinecap="round" />
      {[[42, 22, ny.gold], [60, 36, ny.violet], [80, 52, ny.gold], [70, 26, ny.teal], [52, 12, ny.rose]].map(([x, y, fill], i) => <g key={i} transform={`translate(${x} ${y})`}>
        <circle className="ny-popper-bit" style={delay(-i * 0.5)} r="2.6" fill={fill as string} />
      </g>)}
      <path d="M86 18l1.4 3.6l3.6 1.4l-3.6 1.4l-1.4 3.6l-1.4 -3.6l-3.6 -1.4l3.6 -1.4ZM34 6l1 2.6l2.6 1l-2.6 1l-1 2.6l-1 -2.6l-2.6 -1l2.6 -1Z" fill={ny.goldLight} />
    </svg>
  </div>
}
