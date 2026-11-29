import type { CSSProperties } from 'react'
import { ChhoungBall, StarCharm, Villager, flagColours, kn } from '@/components/site/khmer-new-year/SongkranArt'
import { chedi, dot, jitter, palm, prang, r1, rect, tieredRoof } from '@/components/site/seasonal/khmer-shapes'

/*
 * Footer scene: a Khmer village at the New Year, in full colour: far mountains, rice-paddy
 * terraces on the hills, the pagoda with tiled roofs and naga-guarded stairs, bougainvillea and
 * rumduol along the fence. Light mode is the day (white
 * clouds, bursts of blessing water); dark mode is the night (stars and a crescent moon, lit doors
 * and windows, glowing star lanterns, fireworks instead of water), through CSS variables and
 * day-only / night-only layers. Soft green hills, the pagoda with its orange tiered roof,
 * white walls and two chedis, sand stupas in the courtyard, a wooden stilt house with its
 * ladder and water jar, an ox cart, banana and coconut trees, a wooden fence, green grass, and
 * Buddhist-flag bunting with paper stars overhead.
 * In the courtyard, the chhoung game: a line of girls facing a line of boys; the thrower's ball
 * flies to the catcher and back (an HTML layer placed over the drawing with the same maths the
 * SVG uses, so it lines up at every width). Star lanterns sway and blessing water bursts above. SeasonalScrollEffects marks the scene [data-lit]
 * while it is on screen and sets --p for gentle parallax. Built once as a handful of combined
 * paths, so it stays light on phones. Deterministic markup; decorative only.
 */

const W = 1800
const H = 240
const GROUND = 200

/** A ten-point star outline (static paper stars on the bunting). */
const starPath = (cx: number, cy: number, radius: number) => 'M' + Array.from({ length: 10 }, (_, i) => {
  const angle = ((-90 + i * 36) * Math.PI) / 180
  const r = i % 2 ? radius * 0.42 : radius
  return `${r1(cx + Math.cos(angle) * r)} ${r1(cy + Math.sin(angle) * r)}`
}).join('L') + 'Z'

/** A banana plant: a pale stem and broad leaves arching out, one bunch of fruit when bunch is set. */
function bananaTree(x: number, base: number, h: number, bunch = false) {
  const stem = `M${x - 4} ${base}C${x - 3} ${base - h * 0.5} ${x - 2} ${base - h * 0.75} ${x - 1.5} ${base - h}H${x + 1.5}C${x + 2} ${base - h * 0.75} ${x + 3} ${base - h * 0.5} ${x + 4} ${base}Z`
  let leaves = ''
  let ribs = ''
  for (const [angle, length, droop] of [[-150, 46, 18], [-120, 50, 10], [-70, 52, 8], [-35, 46, 16], [-178, 38, 22], [5, 36, 22]] as const) {
    const a = (angle * Math.PI) / 180
    const tipX = x + Math.cos(a) * length
    const tipY = base - h + Math.sin(a) * length + droop
    const midX = x + Math.cos(a) * length * 0.55
    const midY = base - h + Math.sin(a) * length * 0.55
    const nx = -Math.sin(a) * 9
    const ny = Math.cos(a) * 9
    leaves += `M${x} ${base - h}Q${r1(midX + nx)} ${r1(midY + ny - 4)} ${r1(tipX)} ${r1(tipY)}Q${r1(midX - nx)} ${r1(midY - ny - 4)} ${x} ${base - h}Z`
    ribs += `M${x} ${base - h}Q${r1(midX)} ${r1(midY - 4)} ${r1(tipX)} ${r1(tipY)}`
  }
  const fruit = bunch ? Array.from({ length: 6 }, (_, i) => `M${x + 6 + (i % 3) * 4} ${base - h * 0.55 + Math.floor(i / 3) * 6}q3 -1 4 4q-4 1 -4 -4Z`).join('') : ''
  return { stem, leaves, ribs, fruit }
}

/** A wooden stilt house: posts, plank walls, a window, a steep roof, a ladder and a water jar. */
function stiltHouse(x: number, base: number, s: number) {
  const X = (dx: number) => r1(x + dx * s)
  const Y = (dy: number) => r1(base - dy * s)
  let posts = ''
  for (const dx of [-62, -38, -14, 14, 38, 62]) posts += rect(X(dx - 2.5), Y(44), 5 * s, 44 * s)
  const floor = rect(X(-72), Y(50), 144 * s, 7 * s)
  const walls = rect(X(-62), Y(92), 124 * s, 42 * s)
  let planks = ''
  for (let dy = 56; dy < 92; dy += 6) planks += `M${X(-62)} ${Y(dy)}H${X(62)}`
  const window = rect(X(-24), Y(82), 20 * s, 18 * s) + rect(X(12), Y(82), 20 * s, 18 * s)
  const roof = `M${X(-84)} ${Y(90)}L${X(0)} ${Y(138)}L${X(84)} ${Y(90)}L${X(76)} ${Y(86)}L${X(0)} ${Y(128)}L${X(-76)} ${Y(86)}Z` + `M${X(-76)} ${Y(86)}L${X(0)} ${Y(128)}L${X(76)} ${Y(86)}Z`
  const roofLines = `M${X(-84)} ${Y(90)}L${X(0)} ${Y(138)}L${X(84)} ${Y(90)}M${X(-40)} ${Y(108)}L${X(-30)} ${Y(92)}M${X(40)} ${Y(108)}L${X(30)} ${Y(92)}`
  const ladder = `M${X(66)} ${Y(50)}L${X(92)} ${Y(0)}M${X(78)} ${Y(50)}L${X(104)} ${Y(0)}` + [10, 20, 30, 40].map(dy => `M${X(67 + dy * 0.5 + 0.4)} ${Y(50 - dy)}H${X(79 + dy * 0.5 + 0.4)}`).join('')
  const jar = `M${X(-96)} ${Y(0)}C${X(-108)} ${Y(4)} ${X(-108)} ${Y(22)} ${X(-98)} ${Y(24)}H${X(-86)}C${X(-76)} ${Y(22)} ${X(-76)} ${Y(4)} ${X(-88)} ${Y(0)}Z`
  return { posts, floor, walls, planks, window, roof, roofLines, ladder, jar }
}

const village = (() => {
  // Soft green hills far behind.
  const hills = `M0 ${GROUND - 34}C120 ${GROUND - 70} 240 ${GROUND - 46} 360 ${GROUND - 58}S600 ${GROUND - 88} 760 ${GROUND - 50}S1020 ${GROUND - 64} 1180 ${GROUND - 52}S1440 ${GROUND - 92} 1600 ${GROUND - 60}S1760 ${GROUND - 44} ${W} ${GROUND - 56}V${GROUND}H0Z`

  // The pagoda: plinth, white walls with doors, orange tiered roof, golden spire; two chedis.
  const cx = 900
  const plinth = rect(cx - 175, GROUND - 12, 350, 12) + rect(cx - 152, GROUND - 20, 304, 8)
  const walls = rect(cx - 132, GROUND - 58, 264, 38) + chedi(cx - 255, GROUND, 1.2) + chedi(cx + 255, GROUND, 1.2)
  let doors = ''
  for (let i = -5; i <= 5; i++) doors += `M${cx + i * 22 - 5} ${GROUND - 22}v-22a5 5 0 0 1 10 0v22Z`
  const roof = tieredRoof(cx, GROUND - 58, 162, 3, 25)
  const spire = prang(cx, roof.top + 4, 14, 62)

  // Sand stupas in the courtyard.
  let stupas = ''
  for (const [x, size] of [[740, 0.85], [1060, 0.85]] as const) {
    for (const [half, lift, height] of [[34, 0, 12], [26, 12, 10], [18, 22, 10], [10, 32, 16]]) {
      const bottom = GROUND - lift * size
      stupas += `M${r1(x - half * size)} ${r1(bottom)}C${r1(x - half * size * 0.8)} ${r1(bottom - height * size)} ${r1(x + half * size * 0.8)} ${r1(bottom - height * size)} ${r1(x + half * size)} ${r1(bottom)}Z`
    }
  }

  // Houses, the ox cart, trees.
  const houses = [stiltHouse(330, GROUND, 1), stiltHouse(1500, GROUND, 0.82)]
  const cartX = 1215
  let wheels = ''
  for (const wx of [cartX - 30, cartX + 30]) {
    wheels += `M${wx - 22} ${GROUND - 22}a22 22 0 1 0 44 0a22 22 0 1 0 -44 0M${wx - 18} ${GROUND - 22}a18 18 0 1 1 36 0a18 18 0 1 1 -36 0`
    for (let k = 0; k < 6; k++) {
      const a = (k * Math.PI) / 6
      wheels += `M${r1(wx - Math.cos(a) * 18)} ${r1(GROUND - 22 - Math.sin(a) * 18)}L${r1(wx + Math.cos(a) * 18)} ${r1(GROUND - 22 + Math.sin(a) * 18)}`
    }
  }
  const cart = `M${cartX - 58} ${GROUND - 50}H${cartX + 58}L${cartX + 50} ${GROUND - 30}H${cartX - 50}Z` + `M${cartX + 50} ${GROUND - 36}L${cartX + 120} ${GROUND - 26}L${cartX + 120} ${GROUND - 22}L${cartX + 50} ${GROUND - 31}Z`
  const cartRails = `M${cartX - 58} ${GROUND - 50}V${GROUND - 66}M${cartX - 20} ${GROUND - 50}V${GROUND - 66}M${cartX + 20} ${GROUND - 50}V${GROUND - 66}M${cartX + 58} ${GROUND - 50}V${GROUND - 66}M${cartX - 60} ${GROUND - 66}H${cartX + 60}`
  const bananas = [bananaTree(120, GROUND, 70, true), bananaTree(540, GROUND, 60), bananaTree(1360, GROUND, 66, true), bananaTree(1690, GROUND, 58)]
  let trunks = ''
  let fronds = ''
  for (const [x, h, lean] of [[40, 110, 5], [210, 96, -4], [620, 104, 4], [1640, 112, -5], [1770, 92, 3]] as const) {
    const tree = palm(x, GROUND, h, lean)
    trunks += tree.trunk
    fronds += tree.leaves
  }

  // Wooden picket fence along the front, open in front of the pagoda.
  let fence = ''
  let rails = ''
  for (const [from, to] of [[0, 660], [1140, W]] as const) {
    for (let x = from; x < to; x += 15) fence += `M${x} ${GROUND + 30}V${GROUND + 8}L${x + 4.5} ${GROUND + 3}L${x + 9} ${GROUND + 8}V${GROUND + 30}Z`
    rails += rect(from, GROUND + 12, to - from, 3) + rect(from, GROUND + 23, to - from, 3)
  }

  // Bunting and little paper stars overhead.
  const flags = ['', '', '', '', '']
  let strings = ''
  let stars = ''
  let n = 0
  for (const [y0, sag] of [[18, 26], [46, 20]] as const) {
    for (let x = -100; x < W; x += 300) {
      strings += `M${x} ${y0}Q${x + 150} ${y0 + sag * 2} ${x + 300} ${y0}`
      for (let k = 12; k < 300; k += 24) {
        const t = k / 300
        const y = y0 + sag * 4 * t * (1 - t)
        if (k === 156 && y0 === 18) { stars += starPath(x + k, y + 9, 9); continue }
        flags[n % 5] += `M${r1(x + k - 7)} ${r1(y)}L${r1(x + k + 7)} ${r1(y)}L${r1(x + k)} ${r1(y + 12)}Z`
        n++
      }
    }
  }

  const grassTufts = Array.from({ length: 40 }, (_, i) => {
    const x = 20 + i * 45 + jitter(i) * 20
    return `M${r1(x)} ${GROUND + 38}l3 -9l2 9l3 -7l2 7`
  }).join('')

  // A far blue-green mountain range behind the hills, for depth.
  const farHills = `M0 ${GROUND - 62}C140 ${GROUND - 96} 260 ${GROUND - 78} 420 ${GROUND - 92}S700 ${GROUND - 70} 880 ${GROUND - 84}S1180 ${GROUND - 100} 1360 ${GROUND - 80}S1640 ${GROUND - 94} ${W} ${GROUND - 74}V${GROUND}H0Z`

  // Rice-paddy terraces: gently curved bunds across the hills on both sides of the pagoda.
  let terraces = ''
  for (const [from, to] of [[0, 640], [1160, W]] as const) {
    for (const dy of [12, 22, 32, 42]) {
      terraces += `M${from} ${GROUND - dy}`
      for (let x = from; x < to; x += 80) terraces += `q40 ${r1((jitter(x + dy) - 0.5) * 6)} 80 0`
    }
  }

  // Roof tiles: short strokes down each tier, longest at the eaves (the slopes are concave).
  let roofTiles = ''
  for (let k = 0; k < 3; k++) {
    const bottom = GROUND - 58 - k * 25 * 0.62
    const halfW = 162 * (1 - k * 0.24)
    const ridge = halfW * 0.16
    for (let dx = -halfW + 8; dx <= halfW - 8; dx += 7) {
      const reach = Math.max(0, (halfW - Math.abs(dx)) / (halfW - ridge))
      const length = Math.min(1, reach) ** 2 * 25 * 0.85
      if (length > 2) roofTiles += `M${r1(cx + dx)} ${r1(bottom - 1.5)}v${r1(-length)}`
    }
  }

  // Central stairs up the plinth, guarded by naga balustrades with fanned heads at the bottom.
  const stairs = `M${cx - 26} ${GROUND}L${cx - 18} ${GROUND - 20}H${cx + 18}L${cx + 26} ${GROUND}Z`
  let stairLines = ''
  for (let y = GROUND - 4; y > GROUND - 20; y -= 4) stairLines += `M${r1(cx - 26 + (GROUND - y) * 0.4)} ${y}H${r1(cx + 26 - (GROUND - y) * 0.4)}`
  let naga = ''
  for (const side of [-1, 1]) {
    const x0 = cx + side * 30
    naga += `M${x0} ${GROUND - 2}L${r1(x0 - side * 8)} ${GROUND - 22}`
    // The fanned, many-headed naga hood rising at the foot of the stairs.
    for (const a of [-40, -20, 0, 20, 40]) {
      const rad = ((a - 90) * Math.PI) / 180
      naga += `M${x0} ${GROUND - 4}L${r1(x0 + Math.cos(rad) * 9)} ${r1(GROUND - 4 + Math.sin(rad) * 9)}`
    }
  }

  // Flowering bushes along the fence: pink bougainvillea and white rumduol.
  let bushLeaves = ''
  let bougainvillea = ''
  let rumduol = ''
  for (const [from, to] of [[20, 640], [1160, W - 20]] as const) {
    for (let x = from + 30; x < to; x += 95) {
      const y = GROUND + 6
      bushLeaves += dot(x - 8, y, 7) + dot(x + 6, y - 2, 8) + dot(x + 18, y + 1, 6)
      for (let k = 0; k < 6; k++) {
        const fx = x - 10 + k * 5.5
        const fy = y - 4 + (k % 2 ? -3 : 2)
        if (jitter(x + k) > 0.4) bougainvillea += dot(fx, fy, 2.4)
        else rumduol += dot(fx, fy, 1.8)
      }
    }
  }

  // Stepping stones across the sandy courtyard to the stairs.
  let stones = ''
  for (let k = 0; k < 5; k++) stones += `M${r1(cx - 9 + (k % 2 ? 6 : -6))} ${GROUND + 5 + k * 5}a9 2.6 0 1 0 18 0a9 2.6 0 1 0 -18 0`

  return { hills, farHills, terraces, plinth, walls, doors, roof, roofTiles, spire, stairs, stairLines, naga, stupas, houses, wheels, cart, cartRails, bananas, trunks, fronds, fence, rails, flags, strings, stars, grassTufts, bushLeaves, bougainvillea, rumduol, stones }
})()

/* The chhoung players (scene x, colours, pose). */
const girls: [number, [string, string], 'throw' | 'stand'][] = [[704, ['#c8242c', '#f2b632'], 'stand'], [734, ['#2a5bb8', '#f08aa6'], 'stand'], [764, ['#2f8a4c', '#f5c400'], 'throw']]
const boys: [number, [string, string], 'catch' | 'stand'][] = [[1036, ['#6a3fa0', '#f8f4ea'], 'catch'], [1066, ['#b8242c', '#f8f4ea'], 'stand'], [1096, ['#2a5bb8', '#f8f4ea'], 'stand']]

/* Sky details: day clouds and night stars (scene units). */
const skyClouds = [[320, 30, 1], [1180, 22, 0.8], [1560, 40, 0.7]].map(([x, y, s]) =>
  `M${x} ${y}a${14 * s} ${12 * s} 0 0 1 ${24 * s} -6a${16 * s} ${14 * s} 0 0 1 ${30 * s} 4a${12 * s} ${10 * s} 0 0 1 ${8 * s} ${18 * s}H${x - 6 * s}a${8 * s} ${8 * s} 0 0 1 ${6 * s} -16Z`).join('')
const skyStars = Array.from({ length: 46 }, (_, i) => {
  const x = 20 + ((i * 397) % 1760)
  const y = 6 + ((i * 53) % 70)
  const r = i % 4 === 0 ? 1.6 : 1
  return `M${x - r} ${y}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`
}).join('')

const hangingStars = [
  { left: 16, len: 14, hue: 0, delay: 0 },
  { left: 36, len: 26, hue: 2, delay: -1.6 },
  { left: 64, len: 22, hue: 1, delay: -0.8 },
  { left: 84, len: 12, hue: 3, delay: -2.3 },
]
const splashes = [
  { left: 30, top: 34, delay: 0 },
  { left: 70, top: 30, delay: 1.9 },
  { left: 50, top: 22, delay: 3.4 },
]
const drops = Array.from({ length: 12 }, (_, i) => {
  const a = (i / 12) * Math.PI * 2
  return { x: r1(Math.cos(a) * 15), y: r1(Math.sin(a) * 15), rot: r1((a * 180) / Math.PI + 90) }
})

export function PagodaFair({ className = '' }: { className?: string }) {
  const { houses, bananas } = village
  return <div className={`kny-fair ${className}`} data-scroll-scene="" aria-hidden="true">
    <svg viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="xMidYMax slice" className="kny-fair-art" focusable="false">
      <path className="kny-day-only" d={skyClouds} fill="#ffffff" opacity=".9" />
      <g className="kny-night-only">
        <path d={skyStars} fill="#fff6dc" opacity=".8" />
        <circle cx="1460" cy="34" r="14" fill="#fff1c9" />
        <circle cx="1467" cy="29" r="12.5" fill="var(--kny-night-sky)" />
      </g>
      <path d={village.farHills} fill="var(--kny-far-hill)" />
      <path d={village.hills} fill="var(--kny-hill)" />
      <path d={village.terraces} fill="none" stroke="var(--kny-terrace)" strokeWidth="1.3" strokeLinecap="round" />
      <g className="kny-fair-back">
        {/* The pagoda and its chedis. */}
        <path d={village.plinth} fill="var(--kny-plinth)" />
        <path d={village.walls} fill="var(--kny-wall)" stroke={kn.goldDeep} strokeWidth=".8" />
        <path d={village.doors} fill="var(--kny-window)" />
        <path d={village.roof.body} fill="var(--kny-roof)" />
        <path d={village.roof.edge} fill="none" stroke={kn.gold} strokeWidth="1.6" />
        <path d={village.spire} fill={kn.gold} />
        <path d={village.roofTiles} stroke="var(--kny-roof-tile)" strokeWidth="1" />
        <path d={village.stairs} fill="var(--kny-plinth)" stroke={kn.goldDeep} strokeWidth=".6" />
        <path d={village.stairLines} stroke={kn.goldDeep} strokeWidth=".7" opacity=".6" />
        <path d={village.naga} fill="none" stroke={kn.gold} strokeWidth="2.2" strokeLinecap="round" />
        <path d={village.stupas} fill={kn.sand} stroke={kn.sandDeep} strokeWidth="1" />
        {/* Trees behind the houses. */}
        <path d={village.trunks} fill="none" stroke="var(--kny-wood-dark)" strokeWidth="3" strokeLinecap="round" />
        <path d={village.fronds} fill="var(--kny-leaf)" />
        {bananas.map((b, i) => <g key={i}>
          <path d={b.stem} fill="var(--kny-leaf-light)" />
          <path d={b.leaves} fill="var(--kny-leaf)" />
          <path d={b.ribs} fill="none" stroke="var(--kny-leaf-light)" strokeWidth="1" />
          {b.fruit && <path d={b.fruit} fill="#f2c94c" stroke="#9a7a1a" strokeWidth=".5" />}
        </g>)}
        {/* Stilt houses. */}
        {houses.map((h, i) => <g key={i}>
          <path d={h.posts} fill="var(--kny-wood-dark)" />
          <path d={h.floor + h.walls} fill="var(--kny-wood)" />
          <path d={h.planks} fill="none" stroke="var(--kny-wood-dark)" strokeWidth=".8" opacity=".55" />
          <path d={h.window} fill="var(--kny-window)" />
          <path d={h.roof} fill="var(--kny-thatch)" />
          <path d={h.roofLines} fill="none" stroke="var(--kny-wood-dark)" strokeWidth="1.2" opacity=".6" />
          <path d={h.ladder} fill="none" stroke="var(--kny-wood-dark)" strokeWidth="2.2" strokeLinecap="round" />
          <path d={h.jar} fill="#b0623a" />
        </g>)}
        {/* The ox cart with its great spoked wheels. */}
        <path d={village.cart} fill="var(--kny-wood)" />
        <path d={village.cartRails} fill="none" stroke="var(--kny-wood-dark)" strokeWidth="2.4" strokeLinecap="round" />
        <path d={village.wheels} fill="none" stroke="var(--kny-wood-dark)" strokeWidth="2.6" fillRule="evenodd" />
      </g>
      {/* Bunting and paper stars overhead. */}
      <path d={village.strings} fill="none" stroke="var(--kny-edge)" strokeWidth="1" opacity=".6" />
      {village.flags.map((d, i) => <path key={i} d={d} fill={flagColours[i]} stroke={i === 3 ? '#d8cfc0' : 'none'} strokeWidth=".6" />)}
      <path d={village.stars} fill="#f5c400" stroke="#c43a9a" strokeWidth="1.2" strokeLinejoin="round" />
      {/* Grass, the sandy courtyard and the fence. */}
      <rect x="0" y={GROUND} width={W} height={H - GROUND} fill="var(--kny-grass)" />
      <path d={`M660 ${GROUND}C760 ${GROUND + 26} 1040 ${GROUND + 26} 1140 ${GROUND}Z`} fill="var(--kny-ground)" />
      <path d={village.grassTufts} fill="none" stroke="var(--kny-leaf)" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
      <path d={village.rails} fill="var(--kny-fence-dark)" />
      <path d={village.fence} fill="var(--kny-fence)" stroke="var(--kny-fence-dark)" strokeWidth=".8" />
      <path d={village.stones} fill="var(--kny-plinth)" opacity=".85" />
      <path d={village.bushLeaves} fill="var(--kny-leaf)" />
      <path d={village.bougainvillea} fill="#e0418a" />
      <path d={village.rumduol} fill="#fff6dc" />
      {girls.map(([x, colours, pose], i) => <Villager key={x} x={x} base={GROUND + 36} scale={1.15} kind="girl" pose={pose} colours={colours} skin={i} />)}
      {boys.map(([x, colours, pose], i) => <Villager key={x} x={x} base={GROUND + 36} scale={1.15} facing={-1} kind="boy" pose={pose} colours={colours} skin={i + 1} />)}
    </svg>
    <div className="kny-fair-layer">
      {hangingStars.map(({ left, len, hue, delay }) => <span key={left} className="kny-fair-star" style={{ left: `${left}%` }}><StarCharm length={`${len}px`} delaySeconds={delay} hue={hue} /></span>)}
      <span className="kny-splashes">
        {splashes.map(({ left, top, delay }) => <span key={left} className="kny-splash" style={{ left: `${left}%`, top: `${top}%`, '--delay': `${delay}s` } as CSSProperties}>
          <svg viewBox="-24 -24 48 48" focusable="false">
            {drops.map(({ x, y, rot }, i) => <path key={i} d="M0 -3.4C-2 0 -2 2.4 0 2.4C2 2.4 2 0 0 -3.4Z" fill={i % 3 ? 'var(--kny-burst-a)' : 'var(--kny-burst-b)'} transform={`translate(${x} ${y}) rotate(${rot})`} />)}
          </svg>
        </span>)}
      </span>
      <span className="kny-fair-toss"><span className="kny-arc"><span className="kny-spin"><ChhoungBall className="size-full" /></span></span></span>
    </div>
  </div>
}
