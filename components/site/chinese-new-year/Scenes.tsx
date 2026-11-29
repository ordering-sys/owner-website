import { cn } from '@/components/site/chinese-new-year/LunarArt'

/*
 * Chinese New Year inner-page scene: a paifang (memorial gate) hung with lanterns, for the
 * map page. Deterministic markup; decorative only.
 */

type ArtProps = { className?: string }

const HANZI_FONT = "'Noto Serif SC', 'Noto Serif CJK SC', 'Songti SC', 'SimSun', 'Microsoft YaHei', serif"

/** Paifang gate: red pillars on stone bases, a gold plaque, two tiers of upturned tiled roofs,
 *  and a lantern hanging under the beam. */
export function Paifang({ className = '' }: ArtProps) {
  const roof = (cx: number, bottom: number, half: number, h: number) =>
    `M${cx - half} ${bottom}Q${cx - half * 0.72} ${bottom - h * 0.25} ${cx - half * 0.62} ${bottom - h}H${cx + half * 0.62}Q${cx + half * 0.72} ${bottom - h * 0.25} ${cx + half} ${bottom}L${cx + half - 8} ${bottom + 2}H${cx - half + 8}Z`
  return <svg viewBox="0 0 140 132" className={`cny-scene ${className}`} focusable="false">
    <ellipse cx="70" cy="124" rx="62" ry="6" fill={cn.ink} opacity=".12" />
    {/* Pillars on stone bases. */}
    {[24, 116].map(x => <g key={x}>
      <rect x={x - 5} y="50" width="10" height="68" fill={cn.red} />
      <rect x={x - 8} y="112" width="16" height="10" rx="1.5" fill="#9aa3a6" />
      <path d={`M${x - 5} 60H${x + 5}`} stroke={cn.gold} strokeWidth="1.6" />
    </g>)}
    {/* Beams and plaque. */}
    <rect x="12" y="48" width="116" height="8" fill={cn.redDeep} />
    <path d="M12 52H128" stroke={cn.gold} strokeWidth="1.4" />
    <rect x="50" y="56" width="40" height="15" rx="1.5" fill={cn.gold} stroke={cn.redDeep} strokeWidth="1.6" />
    <text x="70" y="64" textAnchor="middle" dominantBaseline="central" fontSize="11" fontWeight="700" fontFamily={HANZI_FONT} fill={cn.redDeep}>福</text>
    {/* Two tiers of tiled roofs with upturned eaves and gold ridges. */}
    <path d={roof(70, 48, 66, 14)} fill={cn.jade} />
    <path d="M4 48Q10 44 12 36M136 48Q130 44 128 36" fill="none" stroke={cn.gold} strokeWidth="2.4" strokeLinecap="round" />
    <rect x="34" y="28" width="72" height="8" fill={cn.red} />
    <path d={roof(70, 28, 46, 13)} fill={cn.jade} />
    <path d="M24 28Q29 24 31 17M116 28Q111 24 109 17" fill="none" stroke={cn.gold} strokeWidth="2.2" strokeLinecap="round" />
    <path d="M42 15H98" stroke={cn.gold} strokeWidth="2.4" strokeLinecap="round" />
    <circle cx="70" cy="11" r="4" fill={cn.gold} />
    {/* Lantern under the beam; it glows on desktop. */}
    <path d="M70 71V78" stroke={cn.goldDeep} strokeWidth="1.2" />
    <ellipse className="cny-glow-pulse" cx="70" cy="90" rx="17" ry="14" fill="#ffb36b" opacity=".3" />
    <ellipse cx="70" cy="89" rx="11" ry="10" fill={cn.red} />
    <rect x="65" y="77" width="10" height="3" rx="1" fill={cn.gold} />
    <rect x="65" y="98" width="10" height="3" rx="1" fill={cn.gold} />
    <path d="M68 101H72L73 110H67Z" fill={cn.red} />
  </svg>
}
