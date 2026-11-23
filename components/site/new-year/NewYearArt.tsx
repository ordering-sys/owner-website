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

/** Shimmering gold rule under a heading. */
export function NewYearGoldRule() {
  return <span className="ny-gold-rule" aria-hidden="true" />
}

/** Streamers draped over the photo's top corners, a party popper and a scatter of confetti. */
export function NewYearPhotoDecor() {
  const confetti = Array.from({ length: 14 }, (_, i) => ({ x: r1(8 + (i * 37) % 84), y: r1(4 + ((i * 53) % 30)), fill: burstColours[i % burstColours.length] }))
  return <div className="ny-photo-decor" aria-hidden="true">
    <svg viewBox="0 0 400 60" className="ny-photo-streamers" focusable="false">
      <path className="ny-streamer" d="M-4 2C40 30 70 -6 110 22S170 10 196 26" fill="none" stroke={ny.violet} strokeWidth="4" strokeLinecap="round" />
      <path className="ny-streamer is-b" d="M404 2C360 32 330 -4 292 24S228 8 206 28" fill="none" stroke={ny.rose} strokeWidth="4" strokeLinecap="round" />
      <path className="ny-streamer is-c" d="M120 0C150 24 170 4 200 20S260 4 290 22" fill="none" stroke={ny.gold} strokeWidth="3" strokeLinecap="round" />
    </svg>
    <svg viewBox="0 0 100 60" className="ny-photo-confetti" focusable="false">
      {confetti.map(({ x, y, fill }, i) => <g key={i} transform={`translate(${x} ${y})`}>
        <rect className="ny-photo-bit" style={delay(-i * 0.4)} x="-1.6" y="-.8" width="3.2" height="1.6" rx=".4" fill={fill} />
      </g>)}
    </svg>
    <svg viewBox="0 0 64 64" className="ny-photo-popper" focusable="false">
      <path d="M6 58L22 20L44 42Z" fill={ny.gold} />
      <path d="M11 47L28 27M16 54L36 34" stroke={ny.goldDeep} strokeWidth="2" />
      <path d="M22 20L44 42" stroke={ny.goldDeep} strokeWidth="2.4" strokeLinecap="round" />
      {[[40, 12, ny.rose], [52, 22, ny.violet], [34, 4, ny.teal], [56, 8, ny.gold]].map(([x, y, fill], i) => <g key={i} transform={`translate(${x} ${y})`}>
        <circle className="ny-popper-bit" style={delay(-i * 0.5)} r="2.6" fill={fill as string} />
      </g>)}
    </svg>
  </div>
}
