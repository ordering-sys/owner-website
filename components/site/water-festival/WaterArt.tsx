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

/** Khmer racing boat (ទូក ង): long hull, dragon head at the bow, a curled tail, crew paddling. */
export function DragonBoat({ className = '', crew = 12 }: ArtProps & { crew?: number }) {
  const id = safeId(useId())
  const seats = Array.from({ length: crew }, (_, i) => 70 + i * (150 / Math.max(1, crew - 1)))
  return <svg viewBox="0 0 300 90" className={`wf-dragon-boat ${className}`} focusable="false">
    <defs>
      <linearGradient id={`${id}-hull`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#d23a4c" /><stop offset=".6" stopColor={wf.hull} /><stop offset="1" stopColor={wf.hullDark} />
      </linearGradient>
    </defs>
    {/* Paddles behind the hull: one group, so it can sweep as the crew strokes. */}
    <g className="wf-paddles">
      {seats.map(x => <path key={x} d={`M${r1(x)} 48L${r1(x - 10)} 76`} stroke={wf.goldDeep} strokeWidth="2.2" strokeLinecap="round" />)}
    </g>
    {seats.map(x => <g key={`c${x}`}>
      <path d={`M${r1(x - 4)} 50Q${r1(x)} 38 ${r1(x + 4)} 50Z`} fill={wf.crew} />
      <circle cx={r1(x)} cy="36" r="3.4" fill="#5a3a24" />
      <path d={`M${r1(x - 4)} 34H${r1(x + 4)}`} stroke={wf.gold} strokeWidth="1.6" />
    </g>)}
    {/* Hull with gold trim. */}
    <path d="M30 50H250Q262 50 266 44L272 50Q268 64 248 66H52Q34 64 24 52Z" fill={`url(#${id}-hull)`} />
    <path d="M40 55H246" stroke={wf.gold} strokeWidth="1.6" strokeDasharray="6 4" />
    {/* Dragon head at the bow (right). */}
    <path d="M262 46C270 30 276 18 288 16C296 15 298 22 292 26C298 28 296 36 288 34C282 33 278 40 276 50Z" fill={`url(#${id}-hull)`} />
    <path d="M286 18L292 8L290 18M282 20L284 10" stroke={wf.gold} strokeWidth="1.6" strokeLinecap="round" />
    <circle cx="289" cy="22" r="1.6" fill={wf.goldLight} />
    <path d="M292 30L299 33" stroke={wf.gold} strokeWidth="1.4" strokeLinecap="round" />
    {/* Curled tail at the stern (left). */}
    <path d="M30 50C20 44 14 34 16 26C18 18 28 18 28 26C28 32 22 32 22 28" fill="none" stroke={wf.hull} strokeWidth="5" strokeLinecap="round" />
    <circle cx="22" cy="27" r="1.6" fill={wf.gold} />
  </svg>
}

/** Illuminated float (ប្រទីប): a barge carrying an arch of lights shaped like a temple roof. */
export function Prateep({ className = '', hue = 0 }: ArtProps & { hue?: number }) {
  const colours = [[wf.gold, wf.lotus], [wf.teal, wf.goldLight], [wf.lotus, wf.gold]][hue % 3]
  const lights = Array.from({ length: 19 }, (_, i) => {
    const t = i / 18
    const x = 20 + t * 120
    const y = 70 - Math.sin(t * Math.PI) * 44 - (Math.abs(t - 0.5) < 0.08 ? 14 : 0)
    return { x: r1(x), y: r1(y) }
  })
  return <svg viewBox="0 0 160 110" className={`wf-prateep ${className}`} focusable="false">
    <path d="M14 76H146L138 88H22Z" fill="#3a2a1e" />
    <path d="M20 76L80 22L140 76" fill="none" stroke={colours[0]} strokeWidth="1.2" opacity=".5" />
    <path d="M44 76L80 44L116 76" fill="none" stroke={colours[1]} strokeWidth="1" opacity=".45" />
    {lights.map(({ x, y }, i) => <g key={i} transform={`translate(${x} ${y})`}>
      <circle className="wf-float-light" style={delay(-i * 0.21)} r="3.4" fill={i % 2 ? colours[0] : colours[1]} />
    </g>)}
    {[40, 60, 80, 100, 120].map((x, i) => <circle key={x} cx={x} cy="82" r="2.4" fill={i % 2 ? colours[1] : colours[0]} />)}
    {/* Reflection on the water. */}
    <path d="M24 94H136M36 100H124M50 105H110" stroke={colours[0]} strokeWidth="2" strokeLinecap="round" opacity=".35" />
  </svg>
}

/** Full moon with the rabbit of the Khmer moon legend, for the moon salute (សំពះព្រះខែ). */
export function MoonRabbit({ className = '' }: ArtProps) {
  const id = safeId(useId())
  return <svg viewBox="0 0 120 120" className={`wf-moon ${className}`} focusable="false">
    <defs>
      <radialGradient id={`${id}-moon`} cx=".42" cy=".38" r=".7">
        <stop offset="0" stopColor="#fffbe8" /><stop offset=".7" stopColor={wf.moon} /><stop offset="1" stopColor="#efd99b" />
      </radialGradient>
    </defs>
    <circle cx="60" cy="60" r="56" fill={wf.moon} opacity=".14" />
    <circle cx="60" cy="60" r="44" fill={`url(#${id}-moon)`} />
    {/* Rabbit silhouette sitting on the moon. */}
    <path d="M52 76C44 76 40 70 42 64C44 58 50 56 54 58C54 52 56 44 58 40C60 38 62 40 61 44C60 48 60 52 61 56C64 50 68 44 70 44C72 44 72 46 70 50C68 54 66 58 66 60C72 62 74 70 70 74C68 76 62 76 52 76Z" fill="#d9bd76" opacity=".75" />
    <circle cx="78" cy="48" r="4" fill="#e9cf8c" opacity=".7" />
    <circle cx="44" cy="44" r="2.6" fill="#e9cf8c" opacity=".7" />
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

/** Wave rule under a heading (styled in CSS). */
export function WaveRule() {
  return <span className="wf-wave-rule" aria-hidden="true" />
}

/** Photo frame decoration: a string of lanterns along the top and lotus at the corners. */
export function WaterPhotoDecor() {
  const lanterns = Array.from({ length: 11 }, (_, i) => ({ x: 20 + i * 36, y: 6 + Math.sin((i / 10) * Math.PI) * 14 }))
  return <div className="wf-photo-decor" aria-hidden="true">
    <svg viewBox="0 0 400 50" className="wf-photo-lanterns" focusable="false">
      <path d={`M0 4${lanterns.map(({ x, y }) => `L${x} ${r1(y)}`).join('')}L400 4`} fill="none" stroke={wf.goldDeep} strokeWidth="1" opacity=".8" />
      {lanterns.map(({ x, y }, i) => <g key={x} transform={`translate(${x} ${r1(y)})`}>
        <rect className="wf-string-lantern" style={delay(-i * 0.5)} x="-5" y="1" width="10" height="14" rx="4" fill={[wf.lantern, wf.gold, wf.lotus][i % 3]} />
        <path d="M-3 15V19M3 15V19" stroke={wf.goldDeep} strokeWidth="1" />
      </g>)}
    </svg>
    <span className="wf-photo-lotus is-left"><LotusBud className="size-full" /></span>
    <span className="wf-photo-lotus is-right"><LotusBud className="size-full" /></span>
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
