import { useId, type CSSProperties } from 'react'
import { ny } from '@/components/site/new-year/NewYearArt'

/*
 * Larger pieces for the New Year hero: the champagne tower on the ground, and a helper
 * for placing glints inside the corner (positions in % of the corner and cqw units).
 * Deterministic markup; moving parts carry classes animated in app/new-year.css.
 */

/** Champagne tower: a pyramid of coupes with bubbles rising from the top glass. */
export function ChampagneTower({ className = '' }: { className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  const rows = [[0], [-1, 1], [-2, 0, 2]]
  return <svg viewBox="0 0 120 120" className={`ny-tower ${className}`} aria-hidden="true" focusable="false">
    <defs>
      <linearGradient id={`${id}-wine`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff1c2" /><stop offset="1" stopColor={ny.gold} /></linearGradient>
    </defs>
    {rows.map((row, level) => row.map(slot => {
      const cx = 60 + slot * 18
      const top = 34 + level * 26
      return <g key={`${level}-${slot}`}>
        <path d={`M${cx - 15} ${top}H${cx + 15}C${cx + 14} ${top + 9} ${cx + 6} ${top + 12} ${cx} ${top + 12}C${cx - 6} ${top + 12} ${cx - 14} ${top + 9} ${cx - 15} ${top}Z`} fill={`url(#${id}-wine)`} stroke="#fff6dc" strokeWidth="1.2" />
        <path d={`M${cx} ${top + 12}V${top + 22}M${cx - 6} ${top + 23}H${cx + 6}`} stroke="#fff6dc" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    }))}
    {/* Champagne spilling over the top glass. */}
    <path className="ny-tower-pour" d="M46 34C44 40 44 46 42 54M74 34C76 40 76 46 78 54" stroke="#f7dc93" strokeWidth="1.6" strokeLinecap="round" fill="none" />
    {[[56, 28, 1.6], [62, 24, 1.3], [66, 30, 1.1], [52, 22, 1], [60, 16, 1.2]].map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y})`}>
      <circle className="ny-tower-bubble" style={{ animationDelay: `${-i * 0.55}s` }} r={r} fill="none" stroke="#fff6dc" strokeWidth=".9" />
    </g>)}
    <rect x="18" y="114" width="84" height="4" rx="2" fill="#b8862b" />
  </svg>
}


export const heroGlintStyle = (left: number, top: number, twinkle: number, delay: number) =>
  ({ left: `${left}%`, top: `${top}cqw`, '--twinkle': `${twinkle}s`, '--twinkle-delay': `${delay}s` }) as CSSProperties

