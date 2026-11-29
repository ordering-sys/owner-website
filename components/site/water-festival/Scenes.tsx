import type { CSSProperties } from 'react'
import { wf } from '@/components/site/water-festival/WaterArt'

/*
 * Water Festival page scenes that are not shared with the hero:
 *   Ak Ambok bowl (អកអំបុក), lotus candle boat (ក្រទង/ប្រទីបតូច) and a riverside pavilion.
 * Moving parts are groups with a class and no transform attribute; positioned parts sit
 * inside a translated parent. Motion lives in app/water-festival.css. Decorative only.
 */

type ArtProps = { className?: string }
const delay = (seconds: number) => ({ animationDelay: `${seconds}s` }) as CSSProperties

/** Bowl of Ak Ambok (flattened green rice) with banana and coconut, steam rising. */
export function AkAmbokBowl({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 130 120" className={`wf-scene ${className}`} focusable="false">
    {[46, 64, 82].map((x, i) => <g key={x} transform={`translate(${x} 40)`}>
      <path className="wf-steam" style={delay(-i * 1.1)} d="M0 0Q-5 -8 0 -16Q5 -24 0 -32" fill="none" stroke="#e8eef0" strokeWidth="2.6" strokeLinecap="round" />
    </g>)}
    {/* Banana leaf under the bowl. */}
    <path d="M6 100C30 84 100 84 124 100C100 112 30 112 6 100Z" fill={wf.leaf} />
    <path d="M10 100H120" stroke="#2c7a46" strokeWidth="1.2" />
    {/* Ak Ambok heaped in the bowl. */}
    <path d="M26 66C30 50 50 44 65 44C80 44 100 50 104 66Z" fill="#9cc46a" />
    {Array.from({ length: 14 }, (_, i) => <ellipse key={i} cx={34 + (i * 37) % 64} cy={52 + (i * 13) % 12} rx="3.2" ry="1.4" fill={i % 2 ? '#b8d98a' : '#7aa84c'} transform={`rotate(${(i * 29) % 60 - 30} ${34 + (i * 37) % 64} ${52 + (i * 13) % 12})`} />)}
    <path d="M22 64H108C106 82 90 96 65 96C40 96 24 82 22 64Z" fill="#c98a4b" />
    <path d="M24 70H106" stroke="#a86a30" strokeWidth="2" />
    {/* Banana and a coconut half beside the bowl. */}
    <path d="M100 88C110 78 122 78 126 84C118 84 110 88 104 94Z" fill="#f2cf4a" />
    <circle cx="16" cy="90" r="11" fill="#6b4226" />
    <ellipse cx="16" cy="87" rx="8" ry="5" fill="#f7f2e6" />
  </svg>
}

/** Banana-leaf candle boat with a lotus, a flickering candle and incense. */
export function LotusKrathong({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 120 130" className={`wf-scene ${className}`} focusable="false">
    {[[50, 46], [70, 44]].map(([x, y], i) => <g key={x} transform={`translate(${x} ${y})`}>
      <path className="wf-incense-smoke" style={delay(-i * 1.4)} d="M0 0Q-4 -8 0 -14Q4 -20 0 -28" fill="none" stroke="#cfd8dc" strokeWidth="1.6" strokeLinecap="round" />
    </g>)}
    <path d="M50 46V70M70 44V70" stroke="#8a4a2a" strokeWidth="1.6" />
    <circle cx="50" cy="46" r="1.4" fill={wf.lantern} /><circle cx="70" cy="44" r="1.4" fill={wf.lantern} />
    <rect x="56" y="56" width="8" height="20" rx="2" fill="#fbf3e2" />
    <g transform="translate(60 56)">
      <g className="wf-flame">
        <path d="M0 -14Q6 -6 0 0Q-6 -6 0 -14Z" fill={wf.lantern} />
        <path d="M0 -9Q3 -4 0 -1Q-3 -4 0 -9Z" fill="#fff1c2" />
      </g>
    </g>
    {/* Lotus petals around the candle. */}
    {[-60, -30, 0, 30, 60].map((a, i) => <path key={a} d="M60 82C52 72 54 62 60 58C66 62 68 72 60 82Z" fill={i % 2 ? wf.lotusLight : wf.lotus} transform={`rotate(${a} 60 82)`} />)}
    {/* Banana-leaf boat. */}
    <path d="M14 84H106C104 100 86 110 60 110C34 110 16 100 14 84Z" fill={wf.leaf} />
    <path d="M18 88L28 104M34 88L40 108M50 88L52 110M70 88L68 110M86 88L80 108M102 88L92 104" stroke="#2c7a46" strokeWidth="1.6" />
    <g className="wf-ripple-group">
      <path d="M8 118H112M24 124H96" stroke={wf.teal} strokeWidth="2" strokeLinecap="round" opacity=".55" />
    </g>
  </svg>
}

/** Riverside pavilion with a tiered Khmer roof, lit for the festival, reflected in the water. */
export function RiverPavilion({ className = '' }: ArtProps) {
  const lights = Array.from({ length: 9 }, (_, i) => 24 + i * 12)
  return <svg viewBox="0 0 140 140" className={`wf-scene ${className}`} focusable="false">
    {/* The river: a soft pool with the pavilion's golden reflection. */}
    <ellipse cx="70" cy="122" rx="66" ry="13" fill={wf.teal} opacity=".2" />
    <path d="M42 116H98M50 122H90M58 128H82" stroke={wf.gold} strokeWidth="2" strokeLinecap="round" opacity=".45" />
    {/* Warm glow inside, columns and a stepped platform. */}
    <rect x="34" y="78" width="72" height="26" fill={wf.goldLight} opacity=".32" />
    {[34, 52, 70, 88, 106].map(x => <rect key={x} x={x - 2.5} y="78" width="5" height="26" fill="#f3e3c7" />)}
    <path d="M24 104H116L111 109H29ZM31 109H109L105 113H35Z" fill="#8a5a2b" />
    {/* Two concave roof tiers with chovea hooks, a gold beam and a small spire, like Chanchhaya Pavilion. */}
    <path d="M14 74Q40 68 57 50H83Q100 68 126 74Z" fill="#c9443a" />
    <path d="M34 54Q52 48 63 32H77Q88 48 106 54Z" fill="#b3283a" />
    <path d="M14 74l-7 -9l10 5.5ZM126 74l7 -9l-10 5.5ZM34 54l-6 -8l9 4.5ZM106 54l6 -8l-9 4.5ZM63 32l-3 -7l5 6ZM77 32l3 -7l-5 6Z" fill={wf.gold} />
    <path d="M14 74Q40 68 57 50M126 74Q100 68 83 50M34 54Q52 48 63 32M106 54Q88 48 77 32" fill="none" stroke={wf.gold} strokeWidth="1.4" />
    <path d="M18 74H122V78.5H18Z" fill={wf.gold} />
    <path d="M65.5 32L67 24H68.6L70 6L71.4 24H73L74.5 32Z" fill={wf.gold} />
    {lights.map((x, i) => <g key={x} transform={`translate(${x + 4} 82)`}>
      <circle className="wf-float-light" style={delay(-i * 0.3)} r="2.2" fill={i % 2 ? wf.goldLight : wf.lantern} />
    </g>)}
  </svg>
}
