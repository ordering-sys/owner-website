import type { CSSProperties } from 'react'
import { LionDancer, cn } from '@/components/site/chinese-new-year/LunarArt'

/*
 * Footer scene: a Chinatown street on New Year's night. A static SVG street: shophouses with
 * curved tiled roofs and lit windows, a great paifang gate in the middle with its 新春大吉
 * ("a joyful new spring") plaque and red spring couplets (春联) on its pillars, and strings of
 * red lanterns hung across the street.
 * HTML layers on top for what moves: fireworks over the gate, and a lion dance (two dancers
 * under one lion) prancing along the street. SeasonalScrollEffects marks the scene [data-lit]
 * while it is on screen and sets --p for gentle parallax.
 * The street is drawn as a handful of combined paths so it stays light on phones.
 * Deterministic markup; decorative only.
 */

const W = 1800
const H = 240
const GROUND = 204

const r1 = (value: number) => Math.round(value * 10) / 10

const jitter = (seed: number) => {
  const value = Math.sin(seed * 63.7) * 43758.5453
  return value - Math.floor(value)
}

const rect = (x: number, y: number, w: number, h: number) => `M${r1(x)} ${r1(y)}h${r1(w)}v${r1(h)}h${r1(-w)}Z`
const dot = (x: number, y: number, r: number) => `M${r1(x - r)} ${r1(y)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`

/** A curved Chinese tiled roof over [left, right] with upturned eaves; returns body and ridge line. */
function tiledRoof(left: number, right: number, bottom: number, h: number) {
  const w = right - left
  const body = `M${r1(left - 8)} ${r1(bottom - 6)}Q${r1(left + w * 0.12)} ${r1(bottom)} ${r1(left + w * 0.2)} ${r1(bottom - h)}H${r1(right - w * 0.2)}Q${r1(right - w * 0.12)} ${r1(bottom)} ${r1(right + 8)} ${r1(bottom - 6)}L${r1(right + 2)} ${r1(bottom + 2)}H${r1(left - 2)}Z`
  const ridge = `M${r1(left + w * 0.2 - 4)} ${r1(bottom - h)}H${r1(right - w * 0.2 + 4)}M${r1(left - 8)} ${r1(bottom - 6)}l-3 -6M${r1(right + 8)} ${r1(bottom - 6)}l3 -6`
  return { body, ridge }
}

const street = (() => {
  let houses = ''
  let roofs = ''
  let ridges = ''
  let windows = ''
  let shutters = ''
  let tiles = ''
  let lattice = ''
  let couplets = ''
  let eaveLanterns = ''

  // Shophouses either side of the gate.
  const lots: [number, number][] = []
  for (let x = -10, i = 0; x < W; i++) {
    const w = 96 + Math.round(jitter(i) * 60)
    if (x + w > 700 && x < 1100) { x = 1100; continue }
    lots.push([x, w])
    x += w + 4
  }
  lots.forEach(([x, w], i) => {
    const floors = 2 + (jitter(i + 11) > 0.55 ? 1 : 0)
    const top = GROUND - floors * 34
    houses += rect(x, top, w, GROUND - top)
    const roofH = 14 + jitter(i + 3) * 6
    const roof = tiledRoof(x, x + w, top, roofH)
    roofs += roof.body
    ridges += roof.ridge
    // Rows of tiles: short strokes down the roof face.
    for (let tx = x + w * 0.22; tx < x + w * 0.78; tx += 6) tiles += `M${r1(tx)} ${r1(top - roofH + 2)}V${r1(top - 2)}`
    // A small lantern hanging under each end of the eave.
    for (const lx of [x + 8, x + w - 8]) eaveLanterns += `M${r1(lx)} ${top}v5` + `M${r1(lx - 3.6)} ${r1(top + 10)}a3.6 4.4 0 1 0 7.2 0a3.6 4.4 0 1 0 -7.2 0`
    const roundWindows = i % 3 === 1
    for (let f = 0; f < floors; f++) {
      const y = top + 8 + f * 34
      const columns = Math.max(2, Math.floor(w / 34))
      for (let c = 0; c < columns; c++) {
        const wx = x + 10 + c * ((w - 20) / columns)
        const ww = (w - 20) / columns - 8
        if (f === floors - 1 && c === Math.floor(columns / 2)) {
          shutters += rect(wx, y + 4, ww, 22)
          // Red spring couplets on either side of the shop's shutters.
          couplets += rect(wx - 6, y + 2, 4, 24) + rect(wx + ww + 2, y + 2, 4, 24)
        } else if (jitter(i * 7 + f * 3 + c) > 0.3) {
          if (roundWindows && f < floors - 1) {
            const cx = r1(wx + ww / 2)
            const cy = y + 10
            const rr = Math.min(8, ww / 2)
            windows += `M${r1(cx - rr)} ${cy}a${rr} ${rr} 0 1 0 ${rr * 2} 0a${rr} ${rr} 0 1 0 ${-rr * 2} 0`
            lattice += `M${r1(cx - rr)} ${cy}a${rr} ${rr} 0 1 0 ${rr * 2} 0a${rr} ${rr} 0 1 0 ${-rr * 2} 0M${r1(cx - rr)} ${cy}H${r1(cx + rr)}M${cx} ${r1(cy - rr)}V${r1(cy + rr)}`
          } else {
            windows += rect(wx, y + 2, ww, 16)
            lattice += rect(wx, y + 2, ww, 16) + `M${r1(wx + ww / 2)} ${y + 2}V${y + 18}M${r1(wx)} ${y + 10}H${r1(wx + ww)}`
          }
        }
      }
      if (f < floors - 1) ridges += `M${x + 4} ${y + 26}H${x + w - 4}`
    }
  })

  // The great gate (paifang) in the middle of the street.
  const gate = 900
  let gateBody = ''
  for (const dx of [-150, -60, 60, 150]) gateBody += rect(gate + dx - 7, 86, 14, GROUND - 86)
  gateBody += rect(gate - 168, 80, 336, 12) + rect(gate - 70, 58, 140, 10)
  const gateRoofs = [tiledRoof(gate - 170, gate + 170, 80, 22), tiledRoof(gate - 72, gate + 72, 58, 20), tiledRoof(gate - 186, gate - 112, 98, 12), tiledRoof(gate + 112, gate + 186, 98, 12)]
  const plaque = rect(gate - 46, 92, 92, 22)

  // Misty karst hills far behind the street.
  const hills = [[80, 120], [260, 150], [430, 104], [620, 136], [1180, 128], [1360, 156], [1540, 110], [1720, 140]].map(([hx, hh]) => {
    const hw = 70 + (hh % 40)
    return `M${hx - hw} ${GROUND}C${hx - hw} ${GROUND - hh * 0.7} ${r1(hx - hw * 0.45)} ${GROUND - hh} ${hx} ${GROUND - hh}C${r1(hx + hw * 0.45)} ${GROUND - hh} ${hx + hw} ${GROUND - hh * 0.7} ${hx + hw} ${GROUND}Z`
  }).join('')

  return {
    houses, roofs, ridges, windows, shutters, tiles, lattice, couplets, eaveLanterns, hills,
    gateBody, gateRoofs: gateRoofs.map(r => r.body).join(''), gateRidges: gateRoofs.map(r => r.ridge).join(''), plaque,
  }
})()

/* Strings of red lanterns hung across the street, in three sets that glow in turn (desktop). */
const lanternSets = (() => {
  const sets = ['', '', '']
  let strings = ''
  let n = 0
  for (const [y0, sag, step, offset] of [[40, 26, 60, 10], [70, 20, 52, 36]] as const) {
    for (let x = -60; x < W; x += 300) {
      strings += `M${x} ${y0}Q${x + 150} ${y0 + sag * 2} ${x + 300} ${y0}`
      for (let k = offset; k < 300; k += step) {
        const t = k / 300
        const y = y0 + sag * 4 * t * (1 - t)
        sets[n % 3] += `M${r1(x + k - 5)} ${r1(y + 3)}a5 6 0 1 0 10 0a5 6 0 1 0 -10 0`
        n++
      }
    }
  }
  return { strings, sets }
})()

const HANZI_FONT = "'Noto Serif SC', 'Noto Serif CJK SC', 'Songti SC', 'SimSun', 'Microsoft YaHei', serif"
/* Spring couplets on the gate's inner pillars: "spring returns to the land" / "fortune fills the world". */
const couplets = [{ x: 840, text: '春回大地' }, { x: 960, text: '福满人间' }]

const fireworks = [
  { left: 44, top: 14, hue: cn.goldLight, delay: 0 },
  { left: 56, top: 9, hue: '#ff7a6b', delay: 1.6 },
  { left: 28, top: 18, hue: cn.gold, delay: 3 },
  { left: 72, top: 15, hue: cn.plum, delay: 4.1 },
]
const burstRays = Array.from({ length: 16 }, (_, i) => {
  const a = (i / 16) * Math.PI * 2
  return { x1: r1(Math.cos(a) * 5), y1: r1(Math.sin(a) * 5), x2: r1(Math.cos(a) * 15), y2: r1(Math.sin(a) * 15), dx: r1(Math.cos(a) * 18), dy: r1(Math.sin(a) * 18) }
})

export function LanternStreet({ className = '' }: { className?: string }) {
  return <div className={`cny-street ${className}`} data-scroll-scene="" aria-hidden="true">
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="cny-street-art" focusable="false">
      <path d={street.hills} fill="var(--cny-hills)" />
      <g className="cny-street-back">
        <path d={street.houses} fill="var(--cny-house)" />
        <path d={street.windows} fill="var(--cny-window)" opacity=".85" />
        <path d={street.lattice} fill="none" stroke="var(--cny-lattice)" strokeWidth="1.3" />
        <path d={street.shutters} fill={cn.red} opacity=".75" />
        <path d={street.couplets} fill="#d8343b" />
        <path d={street.roofs} fill="var(--cny-roof)" />
        <path d={street.tiles} stroke="var(--cny-tile)" strokeWidth="1" />
        <path d={street.ridges} fill="none" stroke="var(--cny-edge)" strokeWidth="1.4" opacity=".8" />
        <path d={street.eaveLanterns} fill="#d8343b" stroke="var(--cny-edge)" strokeWidth=".8" />
        {/* The gate. */}
        <path d={street.gateBody} fill={cn.red} />
        <path d={street.gateRoofs} fill="var(--cny-roof)" />
        <path d={street.gateRidges} fill="none" stroke={cn.gold} strokeWidth="2" />
        <path d={street.plaque} fill={cn.gold} />
        <text x="900" y="103.5" textAnchor="middle" dominantBaseline="central" fontSize="15" fontWeight="700" letterSpacing="3" fontFamily={HANZI_FONT} fill={cn.redDeep}>新春大吉</text>
        {couplets.map(({ x, text }) => <g key={x}>
          <rect x={x - 11} y="120" width="22" height="78" rx="1.5" fill="#d8343b" stroke={cn.gold} strokeWidth="1" />
          {[...text].map((char, i) => <text key={i} x={x} y={130 + i * 18} textAnchor="middle" dominantBaseline="central" fontSize="14" fontWeight="700" fontFamily={HANZI_FONT} fill={cn.goldLight}>{char}</text>)}
        </g>)}
      </g>
      {/* Lantern strings across the street. */}
      <path d={lanternSets.strings} fill="none" stroke="var(--cny-edge)" strokeWidth="1" opacity=".6" />
      {lanternSets.sets.map((d, i) => <g key={i} className="cny-glow-pulse" style={{ animationDelay: `${-i * 1.1}s` }}>
        <path d={d} fill={i === 1 ? '#e8463f' : cn.red} />
      </g>)}
      {/* The street. */}
      <rect x="0" y={GROUND} width={W} height={H - GROUND} fill="var(--cny-ground)" />
      <path d={`M0 ${GROUND}H${W}`} stroke={cn.gold} strokeWidth="1.2" opacity=".5" />
      <path d={Array.from({ length: 36 }, (_, i) => dot(25 + i * 50, GROUND + 14 + (i % 2) * 8, 1.4)).join('')} fill={cn.red} opacity=".5" />
    </svg>
    <div className="cny-street-layer">
      <span className="cny-street-fireworks">
        {fireworks.map(({ left, top, hue, delay }) => <span key={left} className="cny-burst" style={{ left: `${left}%`, top: `${top}%`, color: hue, '--delay': `${delay}s` } as CSSProperties}>
          <svg viewBox="-20 -20 40 40" focusable="false">
            {burstRays.map(({ x1, y1, x2, y2, dx, dy }, i) => <g key={i}><path d={`M${x1} ${y1}L${x2} ${y2}`} stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" /><circle cx={dx} cy={dy} r="1.4" fill="currentColor" /></g>)}
          </svg>
        </span>)}
      </span>
      <span className="cny-lion-lane"><span className="cny-lion-run"><LionDancer className="size-full" /></span></span>
    </div>
  </div>
}
