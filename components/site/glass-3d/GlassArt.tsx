import { useId } from 'react'

/*
 * Glass 3D artwork ("Crystal Light"): translucent glass shapes — an orb, a torus ring, a cube, a
 * prism, a capsule, a sparkle and a cut gem — drawn by hand as inline SVG (no icon library, no
 * image files). Each shape is lit from the top left: a bright specular spot and rim, a tinted
 * body that deepens towards the far edge, and the hidden back edges showing faintly through the
 * glass, which is what makes it read as solid glass rather than a flat icon.
 *
 * The drawings never animate; floating, drifting and tilting are done on the HTML element that
 * holds them, with transform/opacity only (app/glass-3d.css). Gradient ids come from useId, so
 * the markup is the same on server and client and two copies on one page never share an id.
 * Decorative only (aria-hidden).
 */

export type GlassHue = 'violet' | 'cyan' | 'pink' | 'amber'

type ArtProps = { className?: string; hue?: GlassHue }

/** Light, body and deep tones of each glass tint. */
const hues: Record<GlassHue, { light: string; mid: string; deep: string }> = {
  violet: { light: '#ece7ff', mid: '#9d8cff', deep: '#5443d0' },
  cyan: { light: '#dcf8ff', mid: '#5fd2ee', deep: '#1a86b2' },
  pink: { light: '#ffe4f2', mid: '#ff8fc8', deep: '#c93f88' },
  amber: { light: '#fff2d8', mid: '#ffc56a', deep: '#d98a22' },
}

/** A gradient-id prefix that is valid inside url(#…) and stable between server and client. */
function useGradientId() {
  return `g3${useId().replace(/[^a-zA-Z0-9_-]/g, '')}`
}

const svgProps = { 'aria-hidden': true, focusable: false } as const

/** The rim gradient shared by every shape: bright at the lit corner, almost clear in between. */
function Rim({ id }: { id: string }) {
  return <linearGradient id={id} x1="0" y1="0" x2="1" y2="1">
    <stop offset="0" stopColor="#fff" stopOpacity=".95" />
    <stop offset=".45" stopColor="#fff" stopOpacity=".12" />
    <stop offset="1" stopColor="#fff" stopOpacity=".55" />
  </linearGradient>
}

/* ── Orb ─────────────────────────────────────────────────── */
export function GlassOrb({ className = '', hue = 'violet' }: ArtProps) {
  const id = useGradientId()
  const c = hues[hue]
  return <svg viewBox="0 0 100 100" className={`g3-art ${className}`} {...svgProps}>
    <defs>
      <radialGradient id={`${id}b`} cx="34%" cy="28%" r="78%">
        <stop offset="0" stopColor="#fff" stopOpacity=".95" />
        <stop offset=".22" stopColor={c.light} stopOpacity=".85" />
        <stop offset=".68" stopColor={c.mid} stopOpacity=".62" />
        <stop offset="1" stopColor={c.deep} stopOpacity=".92" />
      </radialGradient>
      <Rim id={`${id}r`} />
    </defs>
    <circle cx="50" cy="50" r="44" fill={`url(#${id}b)`} />
    <circle cx="50" cy="50" r="43.2" fill="none" stroke={`url(#${id}r)`} strokeWidth="1.6" />
    {/* Light bent through the glass, pooling at the bottom. */}
    <path d="M28 76Q50 90 74 74" fill="none" stroke={c.light} strokeWidth="3.2" strokeLinecap="round" opacity=".75" />
    {/* Specular arc and spot. */}
    <path d="M17 44A34 34 0 0 1 46 15" fill="none" stroke="#fff" strokeWidth="4.5" strokeLinecap="round" opacity=".7" />
    <ellipse cx="34" cy="29" rx="7.5" ry="4.6" transform="rotate(-38 34 29)" fill="#fff" opacity=".92" />
    <circle cx="68" cy="66" r="2.2" fill="#fff" opacity=".7" />
  </svg>
}

/* ── Torus ring ──────────────────────────────────────────── */
export function GlassRing({ className = '', hue = 'cyan' }: ArtProps) {
  const id = useGradientId()
  const c = hues[hue]
  return <svg viewBox="0 0 120 100" className={`g3-art ${className}`} {...svgProps}>
    <defs>
      <linearGradient id={`${id}b`} x1="0" y1="0" x2=".8" y2="1">
        <stop offset="0" stopColor={c.light} stopOpacity=".95" />
        <stop offset=".45" stopColor={c.mid} stopOpacity=".6" />
        <stop offset="1" stopColor={c.deep} stopOpacity=".9" />
      </linearGradient>
      <Rim id={`${id}r`} />
    </defs>
    <g transform="rotate(-16 60 50)">
      {/* The ring: an outer ellipse with the hole cut out, seen from a little above. */}
      <path fillRule="evenodd" d="M10 50a50 32 0 1 0 100 0a50 32 0 1 0-100 0ZM34 46a26 13 0 1 0 52 0a26 13 0 1 0-52 0Z" fill={`url(#${id}b)`} />
      <path fillRule="evenodd" d="M10 50a50 32 0 1 0 100 0a50 32 0 1 0-100 0ZM34 46a26 13 0 1 0 52 0a26 13 0 1 0-52 0Z" fill="none" stroke={`url(#${id}r)`} strokeWidth="1.4" />
      {/* Inside of the far wall, in shade; the near inner edge catching light. */}
      <path d="M34 46A26 13 0 0 1 86 46" fill="none" stroke={c.deep} strokeWidth="3" opacity=".45" />
      <path d="M40 54A26 13 0 0 0 80 54" fill="none" stroke="#fff" strokeWidth="1.6" strokeLinecap="round" opacity=".55" />
      {/* Specular along the top-left of the tube, and light along the front. */}
      <path d="M14 40A50 32 0 0 1 58 18.5" fill="none" stroke="#fff" strokeWidth="4" strokeLinecap="round" opacity=".78" />
      <path d="M37 74A46 28 0 0 0 83 74" fill="none" stroke={c.light} strokeWidth="2.6" strokeLinecap="round" opacity=".7" />
      <ellipse cx="24" cy="31" rx="5" ry="2.8" transform="rotate(-28 24 31)" fill="#fff" opacity=".9" />
    </g>
  </svg>
}

/* ── Cube ────────────────────────────────────────────────── */
export function GlassCube({ className = '', hue = 'violet' }: ArtProps) {
  const id = useGradientId()
  const c = hues[hue]
  return <svg viewBox="0 0 100 100" className={`g3-art ${className}`} {...svgProps}>
    <defs>
      <linearGradient id={`${id}t`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".92" /><stop offset="1" stopColor={c.light} stopOpacity=".7" /></linearGradient>
      <linearGradient id={`${id}l`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor={c.mid} stopOpacity=".55" /><stop offset="1" stopColor={c.deep} stopOpacity=".72" /></linearGradient>
      <linearGradient id={`${id}d`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c.deep} stopOpacity=".7" /><stop offset="1" stopColor={c.deep} stopOpacity=".95" /></linearGradient>
    </defs>
    {/* Hidden back edges, faintly through the glass. */}
    <path d="M50 52L14 72M50 52L86 72M50 52V10" stroke="#fff" strokeWidth="1" strokeDasharray="2.5 3" opacity=".45" />
    <path d="M14 30L50 50V92L14 72Z" fill={`url(#${id}l)`} />
    <path d="M50 50L86 30V72L50 92Z" fill={`url(#${id}d)`} />
    <path d="M50 10L86 30L50 50L14 30Z" fill={`url(#${id}t)`} />
    <path d="M50 10L86 30V72L50 92L14 72V30ZM14 30L50 50L86 30M50 50V92" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" opacity=".8" />
    {/* Light along the front edge and a glint on the top. */}
    <path d="M16 33L48 51" stroke="#fff" strokeWidth="2.4" strokeLinecap="round" opacity=".7" />
    <path d="M40 20L58 26" stroke="#fff" strokeWidth="3" strokeLinecap="round" opacity=".8" />
    <path d="M54 86L82 70" stroke={c.light} strokeWidth="1.8" strokeLinecap="round" opacity=".6" />
  </svg>
}

/* ── Prism (pyramid) ─────────────────────────────────────── */
export function GlassPrism({ className = '', hue = 'pink' }: ArtProps) {
  const id = useGradientId()
  const c = hues[hue]
  return <svg viewBox="0 0 100 100" className={`g3-art ${className}`} {...svgProps}>
    <defs>
      <linearGradient id={`${id}l`} x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stopColor="#fff" stopOpacity=".9" /><stop offset=".5" stopColor={c.light} stopOpacity=".7" /><stop offset="1" stopColor={c.mid} stopOpacity=".7" /></linearGradient>
      <linearGradient id={`${id}r`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={c.mid} stopOpacity=".7" /><stop offset="1" stopColor={c.deep} stopOpacity=".95" /></linearGradient>
    </defs>
    <path d="M32 64L14 84M32 64L88 72M32 64L50 8" stroke="#fff" strokeWidth="1" strokeDasharray="2.5 3" opacity=".45" />
    <path d="M50 8L14 84L68 94Z" fill={`url(#${id}l)`} />
    <path d="M50 8L68 94L88 72Z" fill={`url(#${id}r)`} />
    <path d="M50 8L14 84L68 94L88 72ZM50 8L68 94" fill="none" stroke="#fff" strokeWidth="1.3" strokeLinejoin="round" opacity=".8" />
    <path d="M47 16L22 72" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" opacity=".72" />
    {/* A little rainbow where the light splits on the way out. */}
    <path d="M70 88L90 92M71 85L92 87" strokeWidth="1.6" strokeLinecap="round" stroke={hues.cyan.mid} opacity=".7" />
    <path d="M71 91L88 97" strokeWidth="1.6" strokeLinecap="round" stroke={hues.amber.mid} opacity=".7" />
  </svg>
}

/* ── Capsule ─────────────────────────────────────────────── */
export function GlassPill({ className = '', hue = 'amber' }: ArtProps) {
  const id = useGradientId()
  const c = hues[hue]
  return <svg viewBox="0 0 120 60" className={`g3-art ${className}`} {...svgProps}>
    <defs>
      <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#fff" stopOpacity=".92" />
        <stop offset=".35" stopColor={c.light} stopOpacity=".75" />
        <stop offset=".75" stopColor={c.mid} stopOpacity=".65" />
        <stop offset="1" stopColor={c.deep} stopOpacity=".92" />
      </linearGradient>
      <Rim id={`${id}r`} />
    </defs>
    <rect x="6" y="8" width="108" height="44" rx="22" fill={`url(#${id}b)`} />
    <rect x="6.7" y="8.7" width="106.6" height="42.6" rx="21.3" fill="none" stroke={`url(#${id}r)`} strokeWidth="1.4" />
    <path d="M24 17H90" stroke="#fff" strokeWidth="4.4" strokeLinecap="round" opacity=".8" />
    <path d="M30 45H96" stroke={c.light} strokeWidth="2.2" strokeLinecap="round" opacity=".7" />
    <circle cx="18" cy="22" r="2.6" fill="#fff" opacity=".9" />
  </svg>
}

/* ── Sparkle (a four-point glint) ────────────────────────── */
export function GlassSparkle({ className = '', hue = 'violet' }: ArtProps) {
  const id = useGradientId()
  const c = hues[hue]
  return <svg viewBox="0 0 100 100" className={`g3-art ${className}`} {...svgProps}>
    <defs>
      <radialGradient id={`${id}b`} cx="50%" cy="50%" r="50%"><stop offset="0" stopColor="#fff" /><stop offset=".55" stopColor={c.light} stopOpacity=".9" /><stop offset="1" stopColor={c.mid} stopOpacity=".8" /></radialGradient>
    </defs>
    <path d="M50 2C53 36 64 47 98 50C64 53 53 64 50 98C47 64 36 53 2 50C36 47 47 36 50 2Z" fill={`url(#${id}b)`} />
  </svg>
}

/* ── Cut gem (small mark beside labels) ──────────────────── */
export function GlassGemMark({ className = '' }: { className?: string }) {
  const id = useGradientId()
  return <svg viewBox="0 0 24 24" className={`season-label-mark g3-gem ${className}`} {...svgProps}>
    <defs>
      <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor={hues.cyan.mid} /><stop offset=".55" stopColor={hues.violet.mid} /><stop offset="1" stopColor={hues.pink.mid} /></linearGradient>
    </defs>
    <path d="M6 4H18L22 9.5L12 21L2 9.5Z" fill={`url(#${id}g)`} />
    <path d="M2 9.5H22M6 4L9 9.5L12 21L15 9.5L18 4M9 9.5L12 4L15 9.5" fill="none" stroke="#fff" strokeWidth=".9" strokeLinejoin="round" opacity=".75" />
    <path d="M7 5.5L5 9" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity=".9" />
  </svg>
}

/* ── Heading rule: an aurora line threaded with three glass beads ── */
export function GlassBeadRule({ className = '' }: { className?: string }) {
  const id = useGradientId()
  return <svg viewBox="0 0 168 14" className={`season-heading-rule g3-rule ${className}`} {...svgProps}>
    <defs>
      <linearGradient id={`${id}l`} gradientUnits="userSpaceOnUse" x1="2" y1="7" x2="166" y2="7"><stop offset="0" stopColor={hues.cyan.mid} stopOpacity="0" /><stop offset=".2" stopColor={hues.cyan.mid} /><stop offset=".5" stopColor={hues.violet.mid} /><stop offset=".8" stopColor={hues.pink.mid} /><stop offset="1" stopColor={hues.pink.mid} stopOpacity="0" /></linearGradient>
      <radialGradient id={`${id}b`} cx="35%" cy="30%" r="75%"><stop offset="0" stopColor="#fff" /><stop offset=".5" stopColor={hues.violet.light} /><stop offset="1" stopColor={hues.violet.mid} /></radialGradient>
    </defs>
    <path d="M2 7H166" stroke={`url(#${id}l)`} strokeWidth="1.6" strokeLinecap="round" />
    {[[60, 3.4], [84, 5.2], [108, 3.4]].map(([x, r]) => <g key={x}>
      <circle cx={x} cy="7" r={r} fill={`url(#${id}b)`} />
      <circle cx={x - r * 0.35} cy={7 - r * 0.4} r={r * 0.28} fill="#fff" />
    </g>)}
  </svg>
}
