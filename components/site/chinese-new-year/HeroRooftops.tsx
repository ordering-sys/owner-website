/*
 * Bottom of the Chinese New Year hero: misty karst hills far away, a five-tier pagoda, and a
 * row of shophouse roofs — curved tiles, upturned eaves, gold ridges and glowing moon-gate
 * windows — with strings of small red lanterns hung between them. The lion head peeks up in
 * front. Static SVG (1800 × 170, anchored to the bottom), built once from a handful of
 * combined paths; colours come from the template's CSS variables. Decorative only.
 */

const W = 1800
const BASE = 170

const r1 = (value: number) => Math.round(value * 10) / 10
const jitter = (seed: number) => {
  const value = Math.sin(seed * 71.3) * 43758.5453
  return value - Math.floor(value)
}
const rect = (x: number, y: number, w: number, h: number) => `M${r1(x)} ${r1(y)}h${r1(w)}v${r1(h)}h${r1(-w)}Z`

/** A curved tiled roof over [left, right]: concave slopes, upturned eaves, and its gold ridge. */
function roof(left: number, right: number, bottom: number, h: number) {
  const w = right - left
  const body = `M${r1(left - 9)} ${r1(bottom - 7)}Q${r1(left + w * 0.14)} ${r1(bottom)} ${r1(left + w * 0.22)} ${r1(bottom - h)}H${r1(right - w * 0.22)}Q${r1(right - w * 0.14)} ${r1(bottom)} ${r1(right + 9)} ${r1(bottom - 7)}L${r1(right + 2)} ${r1(bottom + 2)}H${r1(left - 2)}Z`
  const ridge = `M${r1(left + w * 0.22 - 5)} ${r1(bottom - h)}H${r1(right - w * 0.22 + 5)}M${r1(left - 9)} ${r1(bottom - 7)}l-3 -6M${r1(right + 9)} ${r1(bottom - 7)}l3 -6`
  // Tile rows: short vertical strokes along the slope.
  let tiles = ''
  for (let x = left + w * 0.24; x < right - w * 0.24; x += 7) tiles += `M${r1(x)} ${r1(bottom - h + 2)}V${r1(bottom - 2)}`
  return { body, ridge, tiles }
}

const scene = (() => {
  // Karst hills: tall rounded peaks, softly overlapping.
  const hills = [[60, 70], [190, 96], [320, 64], [560, 84], [740, 58], [1020, 76], [1180, 104], [1320, 70], [1700, 88]].map(([x, h]) => {
    const w = 60 + (h % 30)
    return `M${x - w} ${BASE}C${x - w} ${BASE - h * 0.7} ${x - w * 0.45} ${BASE - h} ${x} ${BASE - h}C${x + w * 0.45} ${BASE - h} ${x + w} ${BASE - h * 0.7} ${x + w} ${BASE}Z`
  }).join('')

  // Shophouses along the street, leaving room for the pagoda on the right.
  let walls = ''
  let roofs = ''
  let ridges = ''
  let tiles = ''
  let windows = ''
  let lattice = ''
  const lots: [number, number, number][] = []
  for (let x = -20, i = 0; x < W; i++) {
    const w = 110 + Math.round(jitter(i) * 70)
    if (x + w > 1390 && x < 1620) { x = 1620; continue }
    const h = 40 + Math.round(jitter(i + 7) * 26)
    lots.push([x, w, h])
    x += w + 10
  }
  for (const [i, [x, w, h]] of lots.entries()) {
    const top = BASE - h
    walls += rect(x, top, w, h)
    const r = roof(x, x + w, top, 13 + jitter(i + 3) * 7)
    roofs += r.body
    ridges += r.ridge
    tiles += r.tiles
    // A round moon-gate window, or a pair of tall lattice windows.
    if (i % 2) {
      const cx = r1(x + w / 2)
      const cy = r1(top + h * 0.5)
      windows += `M${cx - 9} ${cy}a9 9 0 1 0 18 0a9 9 0 1 0 -18 0`
      lattice += `M${cx - 9} ${cy}a9 9 0 1 0 18 0a9 9 0 1 0 -18 0M${cx - 9} ${cy}H${cx + 9}M${cx} ${cy - 9}V${cy + 9}M${cx - 6.4} ${cy - 6.4}L${cx + 6.4} ${cy + 6.4}M${cx + 6.4} ${cy - 6.4}L${cx - 6.4} ${cy + 6.4}`
    } else for (const fx of [0.3, 0.62]) {
      const wx = x + w * fx
      const wh = Math.min(18, h - 18)
      windows += rect(wx, top + 10, 12, wh)
      lattice += rect(wx, top + 10, 12, wh) + `M${r1(wx + 6)} ${top + 10}V${r1(top + 10 + wh)}M${r1(wx)} ${r1(top + 10 + wh / 2)}H${r1(wx + 12)}`
    }
  }

  // The pagoda: five tiers, each a wall with a curved roof, narrowing upwards, then a spire.
  const px = 1505
  let pagodaWalls = ''
  let y = BASE
  for (let k = 0; k < 5; k++) {
    const half = 52 - k * 8
    const wallH = k === 0 ? 30 : 17
    pagodaWalls += rect(px - half, y - wallH, half * 2, wallH)
    const r = roof(px - half - 4, px + half + 4, y - wallH, 11)
    roofs += r.body
    ridges += r.ridge
    windows += rect(px - 5, y - wallH + 5, 10, wallH - 9)
    y -= wallH + 11
  }
  const spire = `M${px - 3} ${y}L${px} ${y - 22}L${px + 3} ${y}Z` + `M${px - 5} ${y - 4}h10v2.4h-10Z`

  // Strings of small lanterns between neighbouring roofs.
  let strings = ''
  let lanterns = ''
  for (let i = 0; i < lots.length - 1; i += 2) {
    const [x1, w1, h1] = lots[i]
    const [x2, , h2] = lots[i + 1]
    const ax = x1 + w1 * 0.7
    const ay = BASE - h1 - 4
    const bx = x2 + 30
    const by = BASE - h2 - 4
    const midY = Math.max(ay, by) + 16
    strings += `M${r1(ax)} ${r1(ay)}Q${r1((ax + bx) / 2)} ${r1(midY + 10)} ${r1(bx)} ${r1(by)}`
    for (const t of [0.25, 0.5, 0.75]) {
      const lx = (1 - t) * (1 - t) * ax + 2 * (1 - t) * t * ((ax + bx) / 2) + t * t * bx
      const ly = (1 - t) * (1 - t) * ay + 2 * (1 - t) * t * (midY + 10) + t * t * by
      lanterns += `M${r1(lx - 3.4)} ${r1(ly + 4)}a3.4 4.2 0 1 0 6.8 0a3.4 4.2 0 1 0 -6.8 0`
    }
  }
  return { hills, walls, roofs, ridges, tiles, windows, lattice, pagodaWalls, spire, strings, lanterns }
})()

export function HeroRooftops({ className = '' }: { className?: string }) {
  return <svg viewBox={`0 0 ${W} ${BASE}`} preserveAspectRatio="xMidYMax slice" className={`cny-rooftops ${className}`} aria-hidden="true" focusable="false">
    <path d={scene.hills} fill="var(--cny-hills)" />
    <path d={scene.walls + scene.pagodaWalls} fill="var(--cny-house)" />
    <path d={scene.windows} fill="var(--cny-window)" />
    <path d={scene.lattice} fill="none" stroke="var(--cny-lattice)" strokeWidth="1.3" />
    <path d={scene.roofs} fill="var(--cny-roof)" />
    <path d={scene.tiles} stroke="var(--cny-tile)" strokeWidth="1" />
    <path d={scene.ridges} fill="none" stroke="var(--cny-edge)" strokeWidth="2" strokeLinecap="round" />
    <path d={scene.spire} fill="var(--cny-edge)" />
    <path d={scene.strings} fill="none" stroke="var(--cny-edge)" strokeWidth="1" opacity=".8" />
    <path d={scene.lanterns} fill="#d8343b" />
  </svg>
}
