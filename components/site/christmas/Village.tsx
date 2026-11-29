import { useId, type CSSProperties } from 'react'
import { ChristmasSleigh } from '@/components/site/christmas/Characters'

/*
 * Storybook winter village for the top of the footer: houses of different colours, the town
 * tree, a church with a bell tower and lit rose window, picket fences and strings of lights.
 *
 * Four depth layers (sky, far forest, houses, foreground) are separate groups so
 * SeasonalScrollEffects can move them at different speeds while the page scrolls
 * (CSS reads the --p progress variable). When the village scrolls into view,
 * SeasonalScrollEffects sets [data-lit]: windows and lamps switch on one by one and
 * Santa's sleigh crosses the sky every ~16s while it stays in view. Snow falls over the town
 * throughout. Without script everything is simply lit and still.
 *
 * Deterministic geometry (identical server and client markup). Animated groups
 * never carry a transform attribute; positioned parts sit inside a translated parent.
 */

// Wide enough that, sized to the screen width, the sky is never cropped; phones show the centre of town.
const W = 1800
const H = 160
const GROUND = 140
const CENTRE = W / 2
const CHURCH = CENTRE + 170

const r1 = (value: number) => Math.round(value * 10) / 10
const jitter = (seed: number) => {
  const value = Math.sin(seed * 91.7) * 43758.5453
  return value - Math.floor(value)
}
const lit = (order: number) => ({ '--d': `${r1(order * 0.09)}s` }) as CSSProperties

const palette = [
  { wall: '#f3e3c7', side: '#d9c4a2', roof: '#8f2731' },
  { wall: '#c8414b', side: '#a3323b', roof: '#4a2a22' },
  { wall: '#b9743d', side: '#965a2c', roof: '#5b3a22' },
  { wall: '#2c7a59', side: '#21604a', roof: '#173f31' },
  { wall: '#e6edf0', side: '#c9d5da', roof: '#33475b' },
]

type HouseSpec = { x: number; w: number; h: number; roof: number; tone: number; chimney: boolean; lights: boolean }

const houses: HouseSpec[] = (() => {
  const list: HouseSpec[] = []
  let x = 14
  let i = 0
  while (x < W - 40) {
    const w = 58 + Math.round(jitter(i + 1) * 30)
    // Leave room in the middle of the street for the big tree.
    if (x + w > CENTRE - 60 && x < CENTRE + 60) { x = CENTRE + 64; continue }
    // ... and beside it for the village church.
    if (x + w > CHURCH - 70 && x < CHURCH + 70) { x = CHURCH + 74; continue }
    list.push({ x, w, h: 34 + Math.round(jitter(i + 2) * 18), roof: 20 + Math.round(jitter(i + 3) * 12), tone: i % palette.length, chimney: jitter(i + 4) > 0.4, lights: i % 2 === 0 })
    x += w + 34 + Math.round(jitter(i + 5) * 40)
    i++
  }
  return list
})()

function House({ spec, index }: { spec: HouseSpec; index: number }) {
  const { x, w, h, roof, tone, chimney, lights } = spec
  const colours = palette[tone]
  const top = GROUND - h
  const mid = x + w / 2
  const eave = 7
  const ridge = top - roof
  const roofPath = `M${x - eave} ${top + 2}L${mid} ${ridge}L${x + w + eave} ${top + 2}Z`
  const windows = w > 70 ? [0.22, 0.78] : [0.25, 0.75]
  return <g>
    {chimney && <>
      <rect x={r1(x + w * 0.68)} y={r1(ridge + roof * 0.25)} width="9" height={r1(roof * 0.6)} fill={colours.side} />
      <rect x={r1(x + w * 0.68 - 1.5)} y={r1(ridge + roof * 0.25 - 3)} width="12" height="4" rx="2" fill="#fbf8f3" />
      {[0, 1].map(puff => <g key={puff} transform={`translate(${r1(x + w * 0.68 + 4.5)} ${r1(ridge + roof * 0.25 - 6)})`}>
        <circle className="xmas-smoke" style={{ animationDelay: `${-(index * 0.9 + puff * 1.9)}s` }} r="4.5" fill="var(--xmas-smoke, #c7d3d8)" />
      </g>)}
    </>}
    <rect x={x} y={top} width={w} height={h} fill={colours.wall} />
    <rect x={r1(x + w * 0.72)} y={top} width={r1(w * 0.28)} height={h} fill={colours.side} />
    <path d={roofPath} fill={colours.roof} />
    {/* Thick snow on the roof with icicle drips under the eaves. */}
    <path d={`M${x - eave - 1} ${top + 1}L${mid} ${ridge - 2}L${x + w + eave + 1} ${top + 1}`} fill="none" stroke="#fbf8f3" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
    {[0.08, 0.3, 0.62, 0.9].map(at => <path key={at} d={`M${r1(x + w * at - 1.6)} ${top + 3}L${r1(x + w * at)} ${top + 8 + r1(jitter(x + at) * 4)}L${r1(x + w * at + 1.6)} ${top + 3}Z`} fill="#e3eef2" />)}
    {lights && [0.12, 0.32, 0.52, 0.72, 0.92].map((at, bulb) => <g key={at} transform={`translate(${r1(x - eave + (w + eave * 2) * at)} ${top + 6})`}>
      <circle className="xmas-bulb" style={{ animationDelay: `${bulb * 0.5 + index * 0.3}s` }} r="2" fill={['#ffcf6b', '#e0646c', '#7cc79e', '#7cc3e0', '#fff1c2'][bulb]} />
    </g>)}
    {windows.map((at, pane) => {
      const wx = r1(x + w * at - 6)
      const wy = r1(top + h * 0.28)
      return <g key={at}>
        <rect className="xmas-village-glow" style={lit(index * 2 + pane)} x={wx - 5} y={wy - 5} width="22" height="22" rx="6" fill="#ffd98a" />
        <rect x={wx} y={wy} width="12" height="12" rx="1.5" fill="#33414a" />
        <rect className="xmas-village-window" style={lit(index * 2 + pane)} x={wx} y={wy} width="12" height="12" rx="1.5" fill="var(--xmas-village-window, #f2b84b)" />
        <path d={`M${wx + 6} ${wy}V${wy + 12}M${wx} ${wy + 6}H${wx + 12}`} stroke={colours.side} strokeWidth="1.4" />
        <rect x={wx - 1.5} y={wy + 11.5} width="15" height="2.4" rx="1.2" fill="#fbf8f3" />
      </g>
    })}
    <path d={`M${r1(mid - 6)} ${GROUND}V${r1(GROUND - 13)}Q${r1(mid)} ${r1(GROUND - 19)} ${r1(mid + 6)} ${r1(GROUND - 13)}V${GROUND}Z`} fill="#6b3b1a" />
    <circle cx={r1(mid)} cy={r1(GROUND - 11)} r="3" fill="none" stroke="#2c7a59" strokeWidth="1.6" />
    <circle cx={r1(mid)} cy={r1(GROUND - 8.4)} r=".9" fill="#c8414b" />
  </g>
}

/** The village church: stone nave with a snowy gable roof, a bell tower and spire, a lit rose
 *  window and tall arched windows, and an arched door with a wreath. */
function Church() {
  const x = CHURCH
  const naveTop = GROUND - 46
  return <g>
    {/* Bell tower and spire behind the nave's front. */}
    <rect x={x - 46} y={GROUND - 74} width="24" height="74" fill="#e9e3d6" />
    <rect x={x - 36} y={GROUND - 66} width="4" height="8" rx="2" fill="#33414a" />
    <path d={`M${x - 49} ${GROUND - 74}L${x - 34} ${GROUND - 112}L${x - 19} ${GROUND - 74}Z`} fill="#33475b" />
    <path d={`M${x - 49} ${GROUND - 74}L${x - 34} ${GROUND - 112}`} stroke="#fbf8f3" strokeWidth="3" strokeLinecap="round" />
    <path d={`M${x - 34} ${GROUND - 112}V${GROUND - 124}M${x - 38} ${GROUND - 119}H${x - 30}`} stroke="#e0b45a" strokeWidth="2" strokeLinecap="round" />
    {/* Nave. */}
    <rect x={x - 26} y={naveTop} width="70" height="46" fill="#f3ede1" />
    <rect x={x + 26} y={naveTop} width="18" height="46" fill="#d9d1c2" />
    <path d={`M${x - 32} ${naveTop + 2}L${x + 9} ${naveTop - 30}L${x + 50} ${naveTop + 2}Z`} fill="#8f2731" />
    <path d={`M${x - 33} ${naveTop + 1}L${x + 9} ${naveTop - 32}L${x + 51} ${naveTop + 1}`} fill="none" stroke="#fbf8f3" strokeWidth="6" strokeLinejoin="round" strokeLinecap="round" />
    {/* Rose window, lit when the village lights up. */}
    <circle className="xmas-village-glow" style={lit(5)} cx={x + 9} cy={naveTop - 8} r="11" fill="#ffd98a" />
    <circle cx={x + 9} cy={naveTop - 8} r="6.5" fill="#33414a" />
    <circle className="xmas-village-window" style={lit(5)} cx={x + 9} cy={naveTop - 8} r="6.5" fill="var(--xmas-village-window, #f2b84b)" />
    <path d={`M${x + 2.5} ${naveTop - 8}H${x + 15.5}M${x + 9} ${naveTop - 14.5}V${naveTop - 1.5}`} stroke="#8f2731" strokeWidth="1.2" />
    {[x - 16, x + 28].map((wx, pane) => <g key={wx}>
      <path d={`M${wx} ${naveTop + 30}V${naveTop + 14}A4 4 0 0 1 ${wx + 8} ${naveTop + 14}V${naveTop + 30}Z`} fill="#33414a" />
      <path className="xmas-village-window" style={lit(6 + pane)} d={`M${wx} ${naveTop + 30}V${naveTop + 14}A4 4 0 0 1 ${wx + 8} ${naveTop + 14}V${naveTop + 30}Z`} fill="var(--xmas-village-window, #f2b84b)" />
    </g>)}
    {/* Arched door with a wreath. */}
    <path d={`M${x + 1} ${GROUND}V${GROUND - 16}A8 8 0 0 1 ${x + 17} ${GROUND - 16}V${GROUND}Z`} fill="#6b3b1a" />
    <circle cx={x + 9} cy={GROUND - 15} r="4" fill="none" stroke="#2c7a59" strokeWidth="2" />
    <circle cx={x + 9} cy={GROUND - 11.5} r="1.1" fill="#c8414b" />
  </g>
}

/** A white picket fence with snow along its top rail. */
function fence(from: number, to: number) {
  let pickets = ''
  for (let x = from; x <= to; x += 7) pickets += `M${x} ${GROUND + 2}V${GROUND - 11}L${x + 2} ${GROUND - 14}L${x + 4} ${GROUND - 11}V${GROUND + 2}Z`
  const rails = `M${from} ${GROUND - 8}H${to + 4}V${GROUND - 6}H${from}ZM${from} ${GROUND - 3}H${to + 4}V${GROUND - 1}H${from}Z`
  const snow = `M${from - 1} ${GROUND - 13}` + 'q3.5 -3 7 0q3.5 2 7 0'.repeat(Math.ceil((to - from) / 14)) + `v2.4H${from - 1}Z`
  return pickets + rails + '|' + snow
}
const fences = [[30, 150], [560, 690], [1460, 1590]].map(([from, to]) => fence(from, to).split('|'))

/* Strings of coloured lights hung between pairs of street lamps. */
const lightStrings = ([[200, 470], [1110, 1380]] as const).map(([a, b]) => {
  const y = GROUND - 40
  const sag = 16
  const bulbs = Array.from({ length: 13 }, (_, i) => {
    const t = (i + 1) / 14
    return { x: r1(a + (b - a) * t), y: r1(y + sag * 4 * t * (1 - t)) }
  })
  return { d: `M${a} ${y}Q${(a + b) / 2} ${y + sag * 2} ${b} ${y}`, bulbs }
})

function Pine({ x, h, colour, snow = true }: { x: number; h: number; colour: string; snow?: boolean }) {
  const w = h * 0.6
  const tiers = [0, 0.3, 0.55]
  return <g>
    {tiers.map((offset, tier) => {
      const tierTop = GROUND - h + h * offset
      const tierW = w * (0.55 + tier * 0.22)
      const tierBottom = tierTop + h * 0.45
      return <g key={tier}>
        <path d={`M${r1(x)} ${r1(tierTop)}L${r1(x + tierW / 2)} ${r1(tierBottom)}H${r1(x - tierW / 2)}Z`} fill={colour} />
        {snow && <path d={`M${r1(x)} ${r1(tierTop)}L${r1(x + tierW * 0.2)} ${r1(tierTop + h * 0.13)}Q${r1(x)} ${r1(tierTop + h * 0.17)} ${r1(x - tierW * 0.2)} ${r1(tierTop + h * 0.13)}Z`} fill="#fbf8f3" opacity=".9" />}
      </g>
    })}
  </g>
}

/** A gentle rolling line across the full width: base height plus a smooth wave. */
function rolling(base: number, amplitude: number, seed: number) {
  let d = `M0 ${base}`
  for (let x = 150; x <= W; x += 150) d += `Q${x - 75} ${r1(base - amplitude * (0.4 + jitter(seed + x) * 0.8))} ${x} ${r1(base - amplitude * jitter(seed + x * 2) * 0.4)}`
  return `${d}V${H}H0Z`
}

const farPines = Array.from({ length: 50 }, (_, i) => ({ x: r1(i * 36 + jitter(i + 70) * 20), h: r1(22 + jitter(i + 80) * 16) }))
const nearPines = [60, 300, 560, 760, 1060, 1300, 1520, 1760].map((x, i) => ({ x, h: r1(34 + jitter(i + 90) * 14) }))
const lamps = [200, 470, 700, 1110, 1380, 1620]
const stars = Array.from({ length: 32 }, (_, i) => ({ x: r1(20 + i * 56 + jitter(i + 100) * 30), y: r1(8 + jitter(i + 110) * 46), r: r1(0.8 + jitter(i + 120) * 1.1) }))
// Snow falling over the town: each flake has its own speed, drift and start offset.
const flakes = Array.from({ length: 40 }, (_, i) => ({
  x: r1(10 + i * 45 + jitter(i + 130) * 30),
  r: r1(1 + jitter(i + 140) * 1.6),
  style: { '--fall': `${r1(5 + jitter(i + 150) * 5)}s`, '--delay': `${r1(-jitter(i + 160) * 10)}s`, '--dx': `${r1((jitter(i + 170) - 0.5) * 30)}px` } as CSSProperties,
}))
const townTreeBulbs = [[-14, -48], [12, -42], [-8, -32], [6, -24], [-16, -16], [16, -14], [-2, -10]]

export function ChristmasVillage({ className = '' }: { className?: string }) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className={`xmas-scene xmas-village ${className}`} data-scroll-scene="" aria-hidden="true" focusable="false">
    <defs>
      {/* The snowy ground fades out at the bottom, so it melts into the footer with no band. */}
      <linearGradient id={`${id}-ground`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" style={{ stopColor: 'var(--xmas-village-snow, #fbf8f3)' }} />
        <stop offset=".5" style={{ stopColor: 'var(--xmas-village-snow, #fbf8f3)' }} />
        <stop offset="1" style={{ stopColor: 'var(--xmas-village-snow, #fbf8f3)', stopOpacity: 0 }} />
      </linearGradient>
    </defs>
    {/* Sky: moon, stars and a shooting star show at night (dark theme). */}
    <g className="xmas-village-sky">
      <g transform={`translate(${W - 150} 34)`}>
        <circle r="16" fill="#fff6dc" />
        <circle cx="7" cy="-5" r="14" fill="var(--xmas-section-b, #11221c)" />
      </g>
      {stars.map(({ x, y, r }, i) => <circle key={x} className="xmas-village-twinkle" style={{ animationDelay: `${-i * 0.37}s` }} cx={x} cy={y} r={r} fill="#fff6dc" />)}
      <g transform="translate(1250 14)">
        <path className="xmas-village-shooting" d="M0 0L-70 22" stroke="#fff6dc" strokeWidth="1.6" strokeLinecap="round" />
      </g>
    </g>

    <g className="xmas-village-snowfall">
      {flakes.map(({ x, r, style }) => <circle key={x} className="xmas-village-flake" style={style} cx={x} cy="0" r={r} />)}
    </g>

    {/* Santa crosses the sky every 12s while the village is lit: the outer group flies,
        the inner one bobs and rocks, and the reindeer gallop inside ChristmasSleigh. */}
    <g className="xmas-village-sleigh">
      <g className="xmas-village-sleigh-bob">
        <svg x="-260" y="10" width="190" height="60" viewBox="-30 -8 270 86" overflow="visible"><ChristmasSleigh /></svg>
      </g>
    </g>

    <g className="xmas-village-far">
      <path d={rolling(108, 22, 1)} style={{ fill: 'var(--xmas-village-hill)' }} />
      {farPines.map(pine => <Pine key={pine.x} x={pine.x} h={pine.h} colour="var(--xmas-village-far)" snow={false} />)}
    </g>

    <g className="xmas-village-mid">
      {houses.map((spec, index) => <House key={spec.x} spec={spec} index={index} />)}
      <Church />
      {/* Town tree with a star and twinkling lights. */}
      <g>
        <rect x={CENTRE - 5} y={GROUND - 12} width="10" height="12" fill="#5b3a22" />
        <Pine x={CENTRE} h={92} colour="#1f5e46" />
        {townTreeBulbs.map(([dx, dy], i) => <g key={i} transform={`translate(${CENTRE + dx} ${GROUND + dy})`}>
          <circle className="xmas-bulb" style={{ animationDelay: `${i * 0.45}s` }} r="2.6" fill={['#ffcf6b', '#e0646c', '#7cc3e0', '#fff1c2'][i % 4]} />
        </g>)}
        <g transform={`translate(${CENTRE} ${GROUND - 94})`}>
          <circle className="xmas-star-halo" r="11" fill="#e0b45a" opacity=".3" />
          <path className="xmas-village-star" d="M0 -8L2.3 -2.5L8 -2.5L3.4 1.1L5 7L0 3.6L-5 7L-3.4 1.1L-8 -2.5L-2.3 -2.5Z" fill="#e0b45a" />
        </g>
      </g>
    </g>

    <g className="xmas-village-near">
      {lightStrings.map(({ d, bulbs }, s) => <g key={d}>
        <path d={d} fill="none" stroke="#2b2f36" strokeWidth="1" opacity=".7" />
        {bulbs.map(({ x, y }, i) => <g key={x} transform={`translate(${x} ${y + 2})`}>
          <circle className="xmas-bulb" style={{ animationDelay: `${(i % 4) * 0.5 + s * 0.3}s` }} r="2" fill={['#ffcf6b', '#e0646c', '#7cc79e', '#7cc3e0'][i % 4]} />
        </g>)}
      </g>)}
      {fences.map(([pickets, snow]) => <g key={pickets.slice(0, 12)}>
        <path d={pickets} fill="var(--xmas-fence, #f3ede1)" stroke="var(--xmas-fence-line, #c9bfae)" strokeWidth=".6" />
        <path d={snow} fill="#fbf8f3" />
      </g>)}
      {lamps.map((x, i) => <g key={x}>
        <circle className="xmas-village-glow" style={lit(i * 3 + 2)} cx={x} cy={GROUND - 36} r="12" fill="#ffd98a" />
        <rect x={x - 1.2} y={GROUND - 34} width="2.4" height="34" fill="#2b2f36" />
        <path d={`M${x - 4} ${GROUND - 34}H${x + 4}L${x + 2.6} ${GROUND - 41}H${x - 2.6}Z`} fill="#2b2f36" />
        <rect className="xmas-village-window" style={lit(i * 3 + 2)} x={x - 2.4} y={GROUND - 40} width="4.8" height="5" fill="#ffe7a8" />
        <path d={`M${x - 3} ${GROUND - 26}Q${x} ${GROUND - 22} ${x + 3} ${GROUND - 26}`} fill="none" stroke="#c8414b" strokeWidth="2" />
      </g>)}
      {nearPines.map(pine => <Pine key={pine.x} x={pine.x} h={pine.h} colour="var(--xmas-village-tree)" />)}
      <path d={rolling(GROUND + 2, 6, 7)} fill={`url(#${id}-ground)`} />
    </g>
  </svg>
}
