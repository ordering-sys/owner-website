import { useId } from 'react'

/*
 * Christmas characters drawn as inline SVG: a snowman and Santa's sleigh.
 * Moving parts (waving arms, blinking eyes, scarf, hat) carry class names that
 * app/christmas.css animates, so the markup stays static and SSR-safe.
 * These are filled shapes with real stroke widths, so they do NOT use `.xmas-art`
 * (that class switches strokes to non-scaling hairlines).
 * Purely decorative: callers place them inside an aria-hidden container.
 */

type ArtProps = { className?: string }

const colour = {
  red: '#c8414b',
  redDark: '#8f2731',
  snow: '#fbf8f3',
  snowShade: '#dbe6ea',
  skin: '#f3c6a5',
  coal: '#26232a',
  pine: '#1f5e46',
  gold: '#e0b45a',
  wood: '#6b4a2b',
  carrot: '#ee8a2e',
}

const safeId = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, '')

/** Snowman with a top hat, a scarf that flutters and one waving stick arm. */
export function ChristmasSnowman({ className = '' }: ArtProps) {
  const id = safeId(useId())
  return <svg viewBox="0 0 100 150" className={`xmas-character xmas-snowman ${className}`} focusable="false">
    <defs>
      <radialGradient id={`${id}-snow`} cx=".38" cy=".32" r=".75">
        <stop offset="0" stopColor="#ffffff" /><stop offset=".6" stopColor={colour.snow} /><stop offset="1" stopColor={colour.snowShade} />
      </radialGradient>
    </defs>

    <ellipse cx="50" cy="145" rx="34" ry="4" fill="rgb(0 0 0 / 14%)" />

    {/* Stick arms sit behind the body. */}
    <path d="M32 76L10 63M16 66.5L12 58.5" fill="none" stroke={colour.wood} strokeWidth="2.8" strokeLinecap="round" />
    <g className="xmas-snowman-arm">
      <path d="M68 76L88 59M83 63L85.5 54.5M86 61L94 60" fill="none" stroke={colour.wood} strokeWidth="2.8" strokeLinecap="round" />
    </g>

    <g className="xmas-snowman-body">
      <circle cx="50" cy="116" r="29" fill={`url(#${id}-snow)`} />
      <circle cx="50" cy="77" r="20.5" fill={`url(#${id}-snow)`} />
      <circle cx="50" cy="45" r="15" fill={`url(#${id}-snow)`} />

      <circle cx="50" cy="72" r="2.3" fill={colour.coal} />
      <circle cx="50" cy="82" r="2.3" fill={colour.coal} />
      <circle cx="50" cy="106" r="2.6" fill={colour.coal} />
      <circle cx="50" cy="118" r="2.6" fill={colour.coal} />

      <g className="xmas-blink">
        <circle cx="45" cy="42" r="1.9" fill={colour.coal} />
        <circle cx="55" cy="42" r="1.9" fill={colour.coal} />
      </g>
      <path d="M50 45.5L64 48.2L50 50Z" fill={colour.carrot} />
      {[[43.5, 52], [46.6, 54.2], [50, 55], [53.4, 54.2], [56.5, 52]].map(([cx, cy]) => <circle key={cx} cx={cx} cy={cy} r="1.05" fill={colour.coal} />)}

      {/* Scarf: the knot is fixed, the loose end flutters from its top edge. */}
      <g className="xmas-snowman-scarf">
        <path d="M55 60L63 60L66 85L58 87Z" fill={colour.red} />
        <path d="M56.5 68L63.5 67.5M57.5 76L64.5 75.5" stroke={colour.snow} strokeWidth="2.2" />
        <path d="M58.5 87L58 91M61 86.5L61 90.5M63.5 86L64 90" stroke={colour.red} strokeWidth="1.4" strokeLinecap="round" />
      </g>
      <path d="M35 56C42 62 58 62 65 56L66 62C58 68 42 68 34 62Z" fill={colour.red} />
      <path d="M40 60.5L40 65.5M50 62L50 67M60 60.5L60 65.5" stroke={colour.snow} strokeWidth="2.2" />

      <g className="xmas-snowman-hat">
        <rect x="34" y="29" width="32" height="4.5" rx="2.2" fill={colour.coal} />
        <rect x="39" y="10" width="22" height="21" rx="2" fill={colour.coal} />
        <rect x="39" y="24.5" width="22" height="4.5" fill={colour.red} />
        <path d="M54 25L61 22.5L59 27.5Z" fill={colour.pine} />
        <circle cx="54.5" cy="27" r="1.9" fill="#e0646c" />
      </g>
    </g>
  </svg>
}


const deer = { coat: '#8b5a35', belly: '#d2a679', dark: '#3a2416', antler: '#d9b27a', strap: '#c8414b' }

/** One galloping reindeer, facing right, centred on its body. */
function Reindeer({ x, y, delay }: { x: number; y: number; delay: string }) {
  return <g transform={`translate(${x} ${y})`}>
    <g className="xmas-reindeer" style={{ animationDelay: delay }}>
      {/* Front and back legs swing in opposite phase for a gallop. */}
      <path className="xmas-deer-legs is-back" d="M-12 3L-20 9L-25 8M-9 4L-12 13" fill="none" stroke={deer.coat} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path className="xmas-deer-legs is-front" d="M11 3L19 8L24 6M8 4L11 13" fill="none" stroke={deer.coat} strokeWidth="2.8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M-17 -3L-22 -7L-19 -1Z" fill={colour.snow} />
      <ellipse cx="0" cy="0" rx="17" ry="7.5" fill={deer.coat} />
      <ellipse cx="1" cy="3.6" rx="11.5" ry="3.2" fill={deer.belly} />
      <path d="M9 -4C14 -10 17 -16 21 -19L28.5 -18.5C31 -17 31.2 -14.6 29.4 -13.4L24 -12.2C21 -8 18 -2 14 2Z" fill={deer.coat} />
      <path d="M21 -19L17.5 -23.5L23.5 -20.5Z" fill={deer.coat} />
      <circle cx="30" cy="-15.4" r="1.7" fill={deer.dark} />
      <circle cx="24.6" cy="-16.6" r="1" fill={deer.dark} />
      <path d="M21.5 -20C20.5 -26 18 -29 14.5 -31M20 -25.5L15.8 -26.4M23.5 -20C25 -27 28 -30 31.5 -31M25.4 -25.6L29.6 -25.4" fill="none" stroke={deer.antler} strokeWidth="1.6" strokeLinecap="round" />
      <path d="M10.5 -6.5C12.5 -0.5 12.4 3.5 10.5 7" fill="none" stroke={deer.strap} strokeWidth="2.2" />
      <circle cx="12" cy="1" r="1.8" fill={colour.gold} />
    </g>
  </g>
}

/** Santa in a red sleigh with a sack of presents, pulled by two reindeer, trailing gold dust. */
export function ChristmasSleigh({ className = '' }: ArtProps) {
  const id = safeId(useId())
  return <svg viewBox="-30 -8 270 86" className={`xmas-character xmas-sleigh ${className}`} focusable="false">
    <defs>
      <linearGradient id={`${id}-sleigh`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#de5560" /><stop offset=".55" stopColor={colour.red} /><stop offset="1" stopColor={colour.redDark} />
      </linearGradient>
    </defs>

    {/* Gold dust trailing behind. */}
    {[[14, 54, 2.2], [2, 60, 1.8], [-9, 52, 1.5], [-20, 61, 1.3], [-4, 44, 1.2], [-28, 50, 1], [8, 66, 1.4], [-16, 42, .9]].map(([cx, cy, r], index) => <circle key={index} className="xmas-sleigh-dust" cx={cx} cy={cy} r={r} fill={colour.gold} style={{ animationDelay: `${-index * 0.7}s` }} />)}

    {/* Reins from Santa's hands to both reindeer. */}
    <path d="M97 37C120 44 140 44 160 39C176 35 190 34 206 32" fill="none" stroke={deer.strap} strokeWidth="1.3" />

    <Reindeer x={160} y={44} delay="-0.8s" />
    <Reindeer x={204} y={38} delay="0s" />

    {/* Sack of presents behind Santa. */}
    <circle cx="40" cy="28" r="12.5" fill="#8c5a33" />
    <rect x="31" y="11" width="10" height="10" rx="1" fill={colour.pine} />
    <path d="M36 11V21M31 16H41" stroke={colour.gold} strokeWidth="1.6" />
    <rect x="42" y="14" width="8.5" height="8.5" rx="1" fill={colour.gold} />
    <path d="M46.2 14V22.5" stroke={colour.red} strokeWidth="1.6" />

    {/* Santa. */}
    <path d="M50 40C50 26 58 20 66 20C74 20 80 26 80 40Z" fill={colour.red} />
    <path d="M74 29C82 31 88 35 95 37" fill="none" stroke={colour.red} strokeWidth="5.5" strokeLinecap="round" />
    <circle cx="97" cy="37.5" r="3" fill={colour.pine} />
    <circle cx="66" cy="15" r="6.2" fill={colour.skin} />
    <path d="M59.6 14.5C59 23 63 27.5 66 27.5C69 27.5 73 23 72.4 14.5C69 17.5 63 17.5 59.6 14.5Z" fill={colour.snow} />
    <circle cx="68.2" cy="13" r=".9" fill={colour.coal} />
    <path d="M59 11.5C60 4 66 0.5 72 2.5C76 4 79 7 80.5 11L76.4 12C74.6 9 72.5 8 70.5 9L73 11.5Z" fill={colour.red} />
    <rect x="58" y="9.8" width="16" height="4" rx="2" fill={colour.snow} />
    <circle cx="80.5" cy="11" r="2.6" fill={colour.snow} />

    {/* Sleigh body with a curled front, gold trim and runners. */}
    <path d="M22 28C21 22 27 20 31 24L36 37H96C104 37 108 33 112 29C116 26 122 28 119.5 33.5C116 46 106 59 92 59H42C31 59 24 50 22 40Z" fill={`url(#${id}-sleigh)`} />
    <path d="M30 47C52 51 82 51 106 44" fill="none" stroke={colour.gold} strokeWidth="2" strokeLinecap="round" />
    <circle cx="117" cy="31" r="2.2" fill={colour.gold} />
    <path d="M44 59L42 69M90 59L92 69M18 69H104C114 69 121 63 121 56" fill="none" stroke={colour.gold} strokeWidth="2.8" strokeLinecap="round" />
  </svg>
}
