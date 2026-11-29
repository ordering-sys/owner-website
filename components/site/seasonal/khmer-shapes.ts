/*
 * Khmer architecture and landscape shapes as SVG path data, shared by the Water Festival
 * riverfront and the Khmer New Year pagoda fair: concave roof tiers with chovea hooks, tiered
 * roofs, prang spires, chedis and sugar palms. Pure functions, deterministic output.
 */

export type Point = readonly [number, number]

export const r1 = (value: number) => Math.round(value * 10) / 10

export const jitter = (seed: number) => {
  const value = Math.sin(seed * 63.7) * 43758.5453
  return value - Math.floor(value)
}

export const closed = (points: readonly Point[]) => 'M' + points.map(([x, y]) => `${r1(x)} ${r1(y)}`).join('L') + 'Z'
export const rect = (x: number, y: number, w: number, h: number) => `M${r1(x)} ${r1(y)}h${r1(w)}v${r1(h)}h${r1(-w)}Z`
export const dot = (x: number, y: number, r: number) => `M${r1(x - r)} ${r1(y)}a${r} ${r} 0 1 0 ${r * 2} 0a${r} ${r} 0 1 0 ${-r * 2} 0`

/** A symmetric outline from its left half: offsets [dx <= 0, y] from the bottom up to the top centre. */
export function symmetric(cx: number, half: readonly Point[]) {
  const left = half.map(([dx, y]): Point => [cx + dx, y])
  const right = [...half].reverse().map(([dx, y]): Point => [cx - dx, y])
  return closed([...left, ...right])
}

/** One Khmer roof tier: concave slopes up to a short ridge, chovea hooks at the eaves and ridge. */
export function roofTier(cx: number, bottom: number, halfW: number, height: number) {
  const ridge = halfW * 0.16
  const top = bottom - height
  const left = `M${r1(cx - halfW)} ${r1(bottom)}Q${r1(cx - halfW * 0.45)} ${r1(bottom - height * 0.25)} ${r1(cx - ridge)} ${r1(top)}`
  const right = `M${r1(cx + halfW)} ${r1(bottom)}Q${r1(cx + halfW * 0.45)} ${r1(bottom - height * 0.25)} ${r1(cx + ridge)} ${r1(top)}`
  const body = `${left}H${r1(cx + ridge)}Q${r1(cx + halfW * 0.45)} ${r1(bottom - height * 0.25)} ${r1(cx + halfW)} ${r1(bottom)}Z`
  const eaves = `M${r1(cx - halfW)} ${r1(bottom)}l-5 -7l7 4.5ZM${r1(cx + halfW)} ${r1(bottom)}l5 -7l-7 4.5Z`
  const ridgeHooks = `M${r1(cx - ridge)} ${r1(top)}l-2.5 -6l4 5ZM${r1(cx + ridge)} ${r1(top)}l2.5 -6l-4 5Z`
  return { body: body + eaves + ridgeHooks, edge: left + right, top }
}

/** Stacked roof tiers, each narrower and higher than the last. */
export function tieredRoof(cx: number, bottom: number, halfW: number, tiers: number, tierH: number) {
  let body = ''
  let edge = ''
  let top = bottom
  for (let k = 0; k < tiers; k++) {
    const tier = roofTier(cx, bottom - k * tierH * 0.62, halfW * (1 - k * 0.24), tierH)
    body += tier.body
    edge += tier.edge
    top = tier.top
  }
  return { body, edge, top }
}

/** A prang spire: receding tiers rising to a needle. */
export function prang(cx: number, bottom: number, halfW: number, height: number) {
  const half: Point[] = []
  let y = bottom
  let w = halfW
  for (let k = 0; k < 5; k++) {
    const h = height * 0.09
    half.push([-w, y], [-w, y - h], [-w * 0.82, y - h])
    y -= h
    w *= 0.8
  }
  half.push([-w * 0.6, y], [0, bottom - height])
  return symmetric(cx, half)
}

/** A chedi: stepped base, bell, rings and spire. */
export function chedi(cx: number, base: number, s: number) {
  const steps = [30, 24, 19].map((w, i) => rect(cx - w * s, base - (i + 1) * 6 * s, w * 2 * s, 6 * s)).join('')
  const bellBase = base - 18 * s
  const bell = `M${r1(cx - 16 * s)} ${r1(bellBase)}C${r1(cx - 16 * s)} ${r1(bellBase - 20 * s)} ${r1(cx - 7 * s)} ${r1(bellBase - 26 * s)} ${r1(cx)} ${r1(bellBase - 27 * s)}C${r1(cx + 7 * s)} ${r1(bellBase - 26 * s)} ${r1(cx + 16 * s)} ${r1(bellBase - 20 * s)} ${r1(cx + 16 * s)} ${r1(bellBase)}Z`
  const rings = [6, 5, 4, 3].map((w, i) => rect(cx - w * s, bellBase - (29 + i * 4) * s, w * 2 * s, 3.4 * s)).join('')
  const spire = closed([[cx - 2.2 * s, bellBase - 44 * s], [cx, bellBase - 70 * s], [cx + 2.2 * s, bellBase - 44 * s]])
  return steps + bell + rings + spire
}

/** A sugar palm (ត្នោត): tall thin trunk, round crown of fan leaves. */
export function palm(x: number, base: number, h: number, lean: number) {
  const topX = x + lean
  const topY = base - h
  const trunk = `M${r1(x)} ${r1(base)}Q${r1(x + lean * 0.3)} ${r1(base - h * 0.55)} ${r1(topX)} ${r1(topY)}`
  const leaves = [-170, -148, -126, -104, -82, -60, -38, -14, 12, 168].map(angle => {
    const a = (angle * Math.PI) / 180
    const length = angle > 0 || angle < -160 ? 11 : 15
    const midX = topX + Math.cos(a) * length * 0.6
    const midY = topY + Math.sin(a) * length * 0.6
    const sideX = -Math.sin(a) * 3.4
    const sideY = Math.cos(a) * 3.4
    const tipX = topX + Math.cos(a) * length
    const tipY = topY + Math.sin(a) * length
    return `M${r1(topX)} ${r1(topY)}Q${r1(midX + sideX)} ${r1(midY + sideY)} ${r1(tipX)} ${r1(tipY)}Q${r1(midX - sideX)} ${r1(midY - sideY)} ${r1(topX)} ${r1(topY)}Z`
  }).join('')
  return { trunk, leaves }
}
