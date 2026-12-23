import { palm, r1, rect } from '@/components/site/seasonal/khmer-shapes'

/*
 * Angkor Wat artwork ("Golden Stone"): the temple with its five lotus-bud towers, galleries and
 * terraces, a Bayon stone face, the seven-headed naga, a carved lintel, water lilies and sugar
 * palms. Hand-drawn inline SVG, no icon library, deterministic markup (server = client).
 *
 * Stone colours that change with light/dark mode are CSS variables (--aw-stone, --aw-shade,
 * --aw-line, --aw-light); the SVG drawings never animate. Moving light and motes are HTML
 * layers animated with transform/opacity only (app/angkor-wat.css). Decorative only.
 */

export const aw = {
  gold: '#c9a24e',
  goldLight: '#f0d99a',
  goldDeep: '#8f6a24',
  brown: '#4a3324',
  stone: '#b49a78',
  stoneLight: '#e6d2ae',
  pad: '#5f7d4a',
  padDark: '#4a6339',
  padLight: '#7d9a62',
  lily: '#e07a96',
  lilyLight: '#f5b8c8',
  palm: '#3e3a26',
}

type ArtProps = { className?: string }

/* ── Shapes ───────────────────────────────────────────────── */

/** An Angkorian lotus-bud tower (prasat) standing on (cx, base), drawn as the real towers look:
 *  a doorway block with side wings whose roof ends curl up into horns, then nine carved tiers
 *  whose outline swells like a pine cone before closing to a slender finial. Each tier ends in a
 *  flame-shaped antefix curling outwards (the scalloped edge seen against the sky), and a stack of
 *  pointed-arch gables climbs the middle of the face. The right half is in shade (light from the
 *  left), which gives the stone its depth. */
export function lotusTower(cx: number, base: number, w: number, h: number) {
  const plinthH = h * 0.035
  const blockH = h * 0.17
  const roofY = base - blockH
  let body = rect(cx - w * 1.25, base - plinthH, w * 2.5, plinthH) + rect(cx - w, roofY, w * 2, blockH - plinthH)
  // Side wings: a lower roof either side whose ends curl up into horns.
  for (const d of [-1, 1]) {
    const x0 = cx + d * w
    const x1 = cx + d * w * 1.55
    const wy = roofY + blockH * 0.28
    body += `M${r1(x0)} ${r1(base - plinthH)}V${r1(wy)}H${r1(x1)}Q${r1(x1 + d * w * 0.12)} ${r1(wy - blockH * 0.05)} ${r1(x1 + d * w * 0.14)} ${r1(wy - blockH * 0.3)}Q${r1(x1 + d * w * 0.02)} ${r1(wy - blockH * 0.12)} ${r1(x1 - d * w * 0.08)} ${r1(wy + blockH * 0.12)}V${r1(base - plinthH)}Z`
  }
  body += rect(cx - w * 1.12, roofY - 1.2, w * 2.24, 1.6)
  let shade = rect(cx, roofY, w, blockH - plinthH) + rect(cx + w, roofY + blockH * 0.4, w * 0.47, blockH * 0.56)
  let bands = `M${r1(cx - w * 1.12)} ${r1(roofY + 0.4)}H${r1(cx + w * 1.12)}`
  let face = ''
  const tiers = 9
  const spireH = h * 0.74
  const tierH = spireH / tiers
  const ledge = tierH * 0.28
  // Pine-cone profile: swells to about a third of the way up, then closes in.
  const half = (t: number) => w * 0.86 * (1 + 0.3 * Math.sin(Math.PI * Math.min(t * 1.3, 1))) * Math.sqrt(Math.max(0, 1 - t ** 1.6)) * (1 - 0.08 * t)
  const arch = (x: number, y: number, a: number) => `M${r1(x - a)} ${r1(y)}Q${r1(x - a)} ${r1(y - a * 1.05)} ${r1(x)} ${r1(y - a * 1.9)}Q${r1(x + a)} ${r1(y - a * 1.05)} ${r1(x + a)} ${r1(y)}Z`
  let y = roofY - 1.2
  for (let k = 0; k < tiers; k++) {
    const hb = half((k / tiers) * 0.92)
    const ht = half(((k + 1) / tiers) * 0.92)
    const lx = hb * 1.06
    body += `M${r1(cx - lx)} ${r1(y)}H${r1(cx + lx)}V${r1(y - ledge)}H${r1(cx + hb)}L${r1(cx + ht)} ${r1(y - tierH)}H${r1(cx - ht)}L${r1(cx - hb)} ${r1(y - ledge)}H${r1(cx - lx)}Z`
    shade += `M${r1(cx)} ${r1(y)}H${r1(cx + lx)}V${r1(y - ledge)}H${r1(cx + hb)}L${r1(cx + ht)} ${r1(y - tierH)}H${r1(cx)}Z`
    bands += `M${r1(cx - lx)} ${r1(y - ledge)}H${r1(cx + lx)}`
    // Flame antefixes at both ends, leaning out and curling up.
    const fh = tierH * 1.15
    const fw = Math.max(1, hb * 0.2)
    for (const d of [-1, 1]) {
      const ex = cx + d * lx
      body += `M${r1(ex - d * fw)} ${r1(y - ledge)}Q${r1(ex + d * fw * 0.2)} ${r1(y - ledge - fh * 0.3)} ${r1(ex + d * fw * 0.9)} ${r1(y - ledge - fh)}Q${r1(ex + d * fw * 0.05)} ${r1(y - ledge - fh * 0.45)} ${r1(ex - d * fw * 0.1)} ${r1(y - ledge)}Z`
      // A smaller upright flame part-way along the ledge.
      const mx = cx + d * hb * 0.55
      body += `M${r1(mx - fw * 0.5)} ${r1(y - ledge)}L${r1(mx)} ${r1(y - ledge - fh * 0.6)}L${r1(mx + fw * 0.5)} ${r1(y - ledge)}Z`
    }
    // Pointed-arch gables stacked up the middle of the face.
    if (k % 2 === 0 && k < tiers - 2) face += arch(cx, y - ledge, hb * 0.36)
    y -= tierH
  }
  // The finial: a slender point.
  const top = half(0.92)
  const tipY = base - h
  body += `M${r1(cx - top)} ${r1(y)}Q${r1(cx - top * 0.35)} ${r1(y - (y - tipY) * 0.45)} ${r1(cx)} ${r1(tipY)}Q${r1(cx + top * 0.35)} ${r1(y - (y - tipY) * 0.45)} ${r1(cx + top)} ${r1(y)}Z`
  shade += `M${r1(cx)} ${r1(y)}H${r1(cx + top)}Q${r1(cx + top * 0.35)} ${r1(y - (y - tipY) * 0.45)} ${r1(cx)} ${r1(tipY)}Z`
  // Doorway under a tall pointed-arch porch gable.
  const door = `M${r1(cx - w * 0.24)} ${r1(base - plinthH)}V${r1(base - blockH * 0.58)}Q${r1(cx)} ${r1(base - blockH * 0.9)} ${r1(cx + w * 0.24)} ${r1(base - blockH * 0.58)}V${r1(base - plinthH)}Z`
  const porch = arch(cx, base - blockH * 0.45, w * 0.5)
  return { body, shade, bands, door, porch, face }
}

/** A gallery: a long colonnade under a two-tier curved roof. Each bay is a window with stone
 *  balusters; a band of shadow sits under the eaves. */
function gallery(x: number, top: number, w: number, h: number, step = 9) {
  const roofH = h * 0.42
  const ridgeH = roofH * 0.42
  const inset = Math.min(w * 0.03, 8)
  const ridge = `M${r1(x + inset - 2)} ${r1(top + ridgeH)}Q${r1(x + inset)} ${r1(top + 1)} ${r1(x + inset + 6)} ${r1(top)}H${r1(x + w - inset - 6)}Q${r1(x + w - inset)} ${r1(top + 1)} ${r1(x + w - inset + 2)} ${r1(top + ridgeH)}Z`
  const eave = `M${r1(x - 4)} ${r1(top + roofH)}Q${r1(x + 2)} ${r1(top + ridgeH + 1)} ${r1(x + 8)} ${r1(top + ridgeH)}H${r1(x + w - 8)}Q${r1(x + w - 2)} ${r1(top + ridgeH + 1)} ${r1(x + w + 4)} ${r1(top + roofH)}Z`
  const roof = ridge + eave
  const body = rect(x, top + roofH, w, h - roofH)
  const wallH = h - roofH
  const shade = rect(x, top + roofH, w, wallH * 0.2) + eave
  let openings = ''
  let balusters = ''
  for (let px = x + step * 0.55; px < x + w - step * 0.9; px += step) {
    const ow = step * 0.56
    const oy = top + roofH + wallH * 0.3
    const oh = wallH * 0.55
    openings += rect(px, oy, ow, oh)
    for (const bx of [0.3, 0.7]) balusters += `M${r1(px + ow * bx)} ${r1(oy + 0.6)}V${r1(oy + oh)}`
  }
  let tiles = ''
  for (let px = x + w * 0.04; px < x + w * 0.96; px += 3.5) tiles += `M${r1(px)} ${r1(top + ridgeH + 1)}V${r1(top + roofH - 0.8)}`
  return { body, roof, shade, openings, balusters, tiles }
}

/* ── The temple ───────────────────────────────────────────── */

/* Built once in a 600 × 240 box (base at 232): stepped terraces, the long outer gallery with
   the central entrance and corner pavilions, the raised inner galleries, and the five towers
   (centre tallest, the back pair smaller), with sugar palms either side. */
const TW = 600
const TB = 232
const templeShape = (() => {
  const terraces = rect(4, TB - 10, TW - 8, 10) + rect(14, TB - 14, TW - 28, 4)
  const outer = gallery(18, TB - 40, TW - 36, 26, 7)
  // Inner level, raised behind the outer gallery.
  const inner = gallery(150, TB - 72, 300, 32, 9)
  const innerBase = rect(140, TB - 40, 320, 4)
  // Towers: [cx, base, half width, height]; the two back towers first (they sit behind).
  const back = [[244, TB - 70, 19, 100], [356, TB - 70, 19, 100]].map(([cx, b, w, h]) => lotusTower(cx, b, w, h))
  const front = [[188, TB - 68, 23, 118], [412, TB - 68, 23, 118], [300, TB - 82, 29, 148]].map(([cx, b, w, h]) => lotusTower(cx, b, w, h))
  const podium = rect(262, TB - 82, 76, 12)
  // Entrance and corner pavilions on the outer gallery.
  const gate = lotusTower(300, TB - 14, 17, 72)
  const pavilions = [lotusTower(38, TB - 14, 14, 54), lotusTower(TW - 38, TB - 14, 14, 54)]
  const stairs = `M282 ${TB}L288 ${TB - 14}H312L318 ${TB}Z`
  let stairLines = ''
  for (let y = TB - 3; y > TB - 14; y -= 3) stairLines += `M${r1(282 + (TB - y) * 0.43)} ${y}H${r1(318 - (TB - y) * 0.43)}`
  // Sugar palms (palm() draws small trees: built at 1/1.6 and drawn scaled up).
  const palms = [[64, 96, 3], [112, 70, -2], [500, 84, 3], [548, 104, -3], [578, 66, 2]].map(([x, h, lean]) => palm(x / 1.6, TB / 1.6, h / 1.6, lean / 1.6))
  return { terraces, outer, inner, innerBase, back, front, podium, gate, pavilions, stairs, stairLines, palms }
})()

/** The temple drawing (600 × 240 box). Stone colours from CSS variables with fallbacks. */
export function TempleArt() {
  const s = templeShape
  const stone = 'var(--aw-stone, #b49a78)'
  const shade = 'var(--aw-shade, #8a7055)'
  const line = 'var(--aw-line, #6e5640)'
  const light = 'var(--aw-light, #e6d2ae)'
  const tower = (t: ReturnType<typeof lotusTower>, far = false) => <g key={t.body.slice(0, 16)}>
    <path d={t.body} fill={far ? shade : stone} />
    <path d={t.shade} fill={far ? line : shade} opacity={far ? '.35' : '.7'} />
    <path d={t.bands} stroke={line} strokeWidth=".6" opacity=".7" />
    {!far && <path d={t.face} fill={light} fillOpacity=".55" stroke={line} strokeWidth=".5" strokeLinejoin="round" />}
    {!far && <path d={t.porch} fill={stone} stroke={line} strokeWidth=".6" strokeLinejoin="round" />}
    <path d={t.door} fill={line} />
  </g>
  const hall = (g: ReturnType<typeof gallery>) => <>
    <path d={g.body} fill={stone} />
    <path d={g.roof} fill={shade} />
    <path d={g.tiles} stroke={line} strokeWidth=".45" opacity=".5" />
    <path d={g.shade} fill={line} opacity=".3" />
    <path d={g.openings} fill={line} opacity=".8" />
    <path d={g.balusters} stroke={stone} strokeWidth=".9" />
  </>
  return <g>
    <g transform="scale(1.6)">
      <path d={s.palms.map(p => p.trunk).join('')} fill="none" stroke="var(--aw-palm, #3e3a26)" strokeWidth="1.1" strokeLinecap="round" />
      <path d={s.palms.map(p => p.leaves).join('')} fill="var(--aw-palm, #3e3a26)" />
    </g>
    {s.back.map(t => tower(t, true))}
    {hall(s.inner)}
    <path d={s.innerBase} fill={shade} />
    <path d={s.podium} fill={shade} />
    {s.front.map(t => tower(t))}
    {hall(s.outer)}
    {[s.gate, ...s.pavilions].map(t => tower(t))}
    <path d={s.terraces} fill={shade} />
    <path d={s.stairs} fill={stone} />
    <path d={s.stairLines} stroke={line} strokeWidth=".6" opacity=".6" />
    <path d={`M4 ${TB - 10}H${TW - 4}`} stroke={light} strokeWidth="1" opacity=".45" />
  </g>
}

/** Angkor Wat on its own (page art and banner). */
export function AngkorTemple({ className = '' }: ArtProps) {
  return <svg viewBox={`0 0 ${TW} 240`} className={`aw-art aw-temple ${className}`} aria-hidden="true" focusable="false"><TempleArt /></svg>
}

/* ── Bayon face ───────────────────────────────────────────── */

/** A face tower of the Bayon: a stone face with a diadem, lowered eyes and the calm smile,
 *  built of fitted blocks, a lotus-bud crown above and a little lichen. */
export function BayonFace({ className = '' }: ArtProps) {
  const stone = 'var(--aw-stone, #b49a78)'
  const shade = 'var(--aw-shade, #8a7055)'
  const line = 'var(--aw-line, #6e5640)'
  return <svg viewBox="0 0 120 130" className={`aw-art ${className}`} aria-hidden="true" focusable="false">
    {/* Crown: receding tiers to a bud, then the face block and a plinth. */}
    <path d="M38 34H82L78 24H42ZM44 24H76L72 14H48ZM50 14H70L66 6H54ZM56 6H64L60 0Z" fill={shade} />
    <path d="M30 34H90V112H30Z" fill={stone} />
    <path d="M22 112H98V122H22ZM14 122H106V130H14Z" fill={shade} />
    {/* Joints between the stone blocks. */}
    <path d="M30 58H44M76 58H90M30 86H40M80 86H90M30 100H90M60 100V112M44 112V100M76 112V100" stroke={line} strokeWidth=".8" opacity=".5" />
    {/* Diadem of lotus petals. */}
    <path d="M32 44H88" stroke={line} strokeWidth="1.2" />
    {[38, 46, 54, 62, 70, 78].map(x => <path key={x} d={`M${x} 44C${x - 2} 40 ${x} 37 ${x + 2} 36C${x + 4} 37 ${x + 6} 40 ${x + 4} 44Z`} fill={shade} stroke={line} strokeWidth=".6" />)}
    {/* Ears with long lobes. */}
    <path d="M30 56C24 56 24 70 30 74M90 56C96 56 96 70 90 74" fill="none" stroke={line} strokeWidth="1.4" />
    {/* Brows, lowered eyes, broad nose and the smile. */}
    <path d="M40 54Q47 50 55 54M65 54Q73 50 80 54" fill="none" stroke={line} strokeWidth="1.4" strokeLinecap="round" />
    <path d="M42 60Q48 63 54 60M66 60Q72 63 78 60" fill="none" stroke={line} strokeWidth="1.5" strokeLinecap="round" />
    <path d="M60 58V72M54 76Q60 80 66 76Q64 72 60 72Q56 72 54 76Z" fill={shade} stroke={line} strokeWidth="1" strokeLinejoin="round" />
    <path d="M48 86Q60 94 72 86M52 88Q60 91 68 88" fill="none" stroke={line} strokeWidth="1.4" strokeLinecap="round" />
    {/* Light on the left cheek, lichen on the stone. */}
    <path d="M32 46H52V98H32Z" fill="var(--aw-light, #e6d2ae)" opacity=".16" />
    {[[36, 104, 3], [84, 96, 2.4], [40, 30, 2], [88, 40, 2.2], [70, 118, 2.6]].map(([x, y, r]) => <circle key={`${x}-${y}`} cx={x} cy={y} r={r} fill="#6f8a55" opacity=".55" />)}
  </svg>
}

/* ── Naga ─────────────────────────────────────────────────── */

/* Seven hooded heads fanned out over the end of the balustrade. */
const nagaHeads = [-66, -44, -22, 0, 22, 44, 66].map((angle, i) => {
  const a = ((angle - 90) * Math.PI) / 180
  const reach = i === 3 ? 36 : 31 - Math.abs(i - 3) * 1.5
  return { x: r1(88 + Math.cos(a) * reach), y: r1(56 + Math.sin(a) * reach), angle, big: i === 3 }
})

/** The seven-headed naga rearing at the end of the causeway balustrade, on a carved pedestal. */
export function NagaBalustrade({ className = '' }: ArtProps) {
  const stone = 'var(--aw-stone, #b49a78)'
  const shade = 'var(--aw-shade, #8a7055)'
  const line = 'var(--aw-line, #6e5640)'
  return <svg viewBox="0 0 140 120" className={`aw-art ${className}`} aria-hidden="true" focusable="false">
    {/* The body runs along the balustrade on short posts, then rises into the hood. */}
    <path d="M4 92C30 88 52 88 70 80C80 76 84 68 86 58L92 58C92 72 86 84 74 90C56 98 30 98 4 100Z" fill={stone} stroke={line} strokeWidth="1" />
    <path d="M8 95H70M14 92V100M30 91V99M46 90V98" stroke={line} strokeWidth=".7" opacity=".55" />
    {[14, 34, 54].map(x => <path key={x} d={`M${x - 4} 99H${x + 4}V112H${x - 4}Z`} fill={shade} />)}
    <path d="M0 112H140V120H0Z" fill={shade} />
    {nagaHeads.map(({ x, y, angle, big }) => <g key={angle} transform={`translate(${x} ${y}) rotate(${angle})`}>
      <path d={`M0 ${big ? -14 : -11}C${big ? 9 : 7} ${big ? -10 : -8} ${big ? 9 : 7} ${big ? 8 : 6} 0 ${big ? 12 : 10}C${big ? -9 : -7} ${big ? 8 : 6} ${big ? -9 : -7} ${big ? -10 : -8} 0 ${big ? -14 : -11}Z`} fill={stone} stroke={line} strokeWidth="1" />
      <path d={`M0 ${big ? -8 : -6}V${big ? 8 : 6}`} stroke={line} strokeWidth=".6" opacity=".5" />
      <circle cx={big ? -3.4 : -2.6} cy={big ? -4 : -3} r="1.1" fill={line} /><circle cx={big ? 3.4 : 2.6} cy={big ? -4 : -3} r="1.1" fill={line} />
    </g>)}
    {/* The hood's carved flame border. */}
    <path d="M58 40Q88 2 118 40" fill="none" stroke={aw.gold} strokeWidth="1.4" opacity=".55" />
  </svg>
}

/* ── Carved lintel ────────────────────────────────────────── */

/** A carved sandstone lintel: a central lotus medallion, kbach scrolls curling out to both
 *  sides and a row of hanging petals underneath. */
export function StoneLintel({ className = '' }: ArtProps) {
  const stone = 'var(--aw-stone, #b49a78)'
  const shade = 'var(--aw-shade, #8a7055)'
  const line = 'var(--aw-line, #6e5640)'
  const scroll = (dir: 1 | -1) => `M80 34C${80 + dir * 18} 20 ${80 + dir * 40} 22 ${80 + dir * 44} 34C${80 + dir * 47} 44 ${80 + dir * 36} 48 ${80 + dir * 32} 40C${80 + dir * 29} 34 ${80 + dir * 36} 30 ${80 + dir * 38} 35M${80 + dir * 44} 34C${80 + dir * 52} 22 ${80 + dir * 66} 24 ${80 + dir * 70} 34C${80 + dir * 72} 42 ${80 + dir * 64} 44 ${80 + dir * 62} 38`
  return <svg viewBox="0 0 160 70" className={`aw-art ${className}`} aria-hidden="true" focusable="false">
    <path d="M4 10H156V58H4Z" fill={stone} />
    <path d="M4 10H156V15H4ZM4 54H156V58H4Z" fill={shade} />
    <path d={scroll(1) + scroll(-1)} fill="none" stroke={line} strokeWidth="2" strokeLinecap="round" />
    {[[40, 26], [120, 26], [22, 44], [138, 44]].map(([x, y]) => <path key={`${x}-${y}`} d={`M${x} ${y}c-3 -4 -3 -8 0 -11c3 3 3 7 0 11Z`} fill={shade} stroke={line} strokeWidth=".6" />)}
    {/* Lotus medallion in the centre. */}
    <circle cx="80" cy="34" r="12" fill={shade} stroke={line} strokeWidth="1" />
    {[0, 45, 90, 135, 180, 225, 270, 315].map(angle => <path key={angle} d="M80 34C77.6 30 78 25 80 23C82 25 82.4 30 80 34Z" fill={stone} transform={`rotate(${angle} 80 34)`} />)}
    <circle cx="80" cy="34" r="3" fill={aw.gold} />
    {/* Hanging petals. */}
    {Array.from({ length: 19 }, (_, i) => 8 + i * 8).map(x => <path key={x} d={`M${x - 3} 58Q${x} 66 ${x + 3} 58Z`} fill={shade} />)}
    <path d="M4 10H156" stroke="var(--aw-light, #e6d2ae)" strokeWidth="1" opacity=".5" />
  </svg>
}

/* ── Water lilies and palms ───────────────────────────────── */

/** Pink water lilies as in the temple's pools: pads, pointed buds on stems and one open flower. */
export function WaterLilies({ className = '', bloom = true }: ArtProps & { bloom?: boolean }) {
  return <svg viewBox="0 0 140 90" className={`aw-art ${className}`} aria-hidden="true" focusable="false">
    {[[30, 80, 26, 6], [96, 82, 32, 7], [64, 86, 22, 4.5]].map(([cx, cy, rx, ry]) => <g key={cx}>
      <path d={`M${cx} ${cy}L${cx - 4} ${cy - ry}C${cx - rx} ${cy - ry} ${cx - rx} ${cy + ry} ${cx} ${cy + ry}C${cx + rx} ${cy + ry} ${cx + rx} ${cy - ry} ${cx + 4} ${cy - ry}Z`} fill={aw.pad} />
      <path d={`M${cx - rx + 4} ${cy + 1}Q${cx} ${cy + ry} ${cx + rx - 4} ${cy + 1}`} fill="none" stroke={aw.padDark} strokeWidth="1.4" opacity=".7" />
    </g>)}
    {[[18, 78, 38, -6], [50, 84, 30, 4], [118, 80, 34, 8], [84, 84, 46, -3]].map(([x, base, top, lean]) => <g key={x}>
      <path d={`M${x} ${base}Q${x + lean * 0.3} ${(base + top) / 2} ${x + lean} ${top}`} fill="none" stroke={aw.padDark} strokeWidth="1.6" strokeLinecap="round" />
      <path d={`M${x + lean} ${top}C${x + lean - 5} ${top - 4} ${x + lean - 3} ${top - 14} ${x + lean} ${top - 18}C${x + lean + 3} ${top - 14} ${x + lean + 5} ${top - 4} ${x + lean} ${top}Z`} fill={aw.lily} />
      <path d={`M${x + lean} ${top}C${x + lean - 2} ${top - 5} ${x + lean - 1} ${top - 12} ${x + lean} ${top - 15}C${x + lean + 1} ${top - 12} ${x + lean + 2} ${top - 5} ${x + lean} ${top}Z`} fill={aw.lilyLight} />
    </g>)}
    {bloom && <g transform="translate(96 76)">
      {[-70, -40, -14, 14, 40, 70].map((angle, i) => <path key={angle} d="M0 0C-5 -6 -4 -16 0 -20C4 -16 5 -6 0 0Z" fill={i % 2 ? aw.lily : aw.lilyLight} stroke="#c8587a" strokeWidth=".5" transform={`rotate(${angle})`} />)}
      <circle cy="-4" r="3" fill="#f2c94c" />
    </g>}
  </svg>
}

const palmPair = [palm(30 / 1.5, 138 / 1.5, 110 / 1.5, 6 / 1.5), palm(70 / 1.5, 138 / 1.5, 80 / 1.5, -5 / 1.5)]

/** Two sugar palms, one tall and one shorter, on a strip of grass. */
export function SugarPalms({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 100 140" className={`aw-art ${className}`} aria-hidden="true" focusable="false">
    <ellipse cx="50" cy="136" rx="44" ry="4" fill={aw.pad} opacity=".55" />
    <g transform="scale(1.5)">
      <path d={palmPair.map(p => p.trunk).join('')} fill="none" stroke="#6b5232" strokeWidth="1.6" strokeLinecap="round" />
      <path d={palmPair.map(p => p.leaves).join('')} fill="#5f7d4a" />
    </g>
  </svg>
}

/* ── A pond of water lilies, drawn as one natural band ────── */

const jit = (seed: number) => {
  const value = Math.sin(seed * 91.7) * 43758.5453
  return value - Math.floor(value)
}

/* Built once across 1200 × 60: pads of many sizes, some overlapping, each with its notch and a
   lighter rim; buds on stems of different heights leaning their own way, a few open flowers,
   and gaps of open water between the clumps. Nothing repeats exactly. */
const pond = (() => {
  let pads = ''
  let rims = ''
  let stems = ''
  let buds = ''
  let budLights = ''
  const blooms: { x: number; y: number; s: number }[] = []
  for (let x = 14, i = 0; x < 1200; i++) {
    // Open water between clumps.
    if (jit(i + 3) > 0.72) { x += 40 + jit(i + 5) * 50; continue }
    const rx = 10 + jit(i + 7) * 16
    const ry = rx * 0.24
    const cy = 50 + jit(i + 11) * 7
    const notch = jit(i + 13) > 0.5 ? 1 : -1
    pads += `M${r1(x)} ${r1(cy)}L${r1(x + notch * 3)} ${r1(cy - ry)}C${r1(x - rx)} ${r1(cy - ry)} ${r1(x - rx)} ${r1(cy + ry)} ${r1(x)} ${r1(cy + ry)}C${r1(x + rx)} ${r1(cy + ry)} ${r1(x + rx)} ${r1(cy - ry)} ${r1(x + notch * 7)} ${r1(cy - ry)}Z`
    rims += `M${r1(x - rx + 2)} ${r1(cy + 0.5)}Q${r1(x)} ${r1(cy + ry + 0.6)} ${r1(x + rx - 2)} ${r1(cy + 0.5)}`
    if (jit(i + 17) > 0.45) {
      const h = 14 + jit(i + 19) * 26
      const lean = (jit(i + 23) - 0.5) * 10
      const top = cy - h
      stems += `M${r1(x + 2)} ${r1(cy)}Q${r1(x + 2 + lean * 0.3)} ${r1(cy - h / 2)} ${r1(x + 2 + lean)} ${r1(top)}`
      if (jit(i + 29) > 0.84) blooms.push({ x: r1(x + 2 + lean), y: r1(top + 4), s: r1(0.8 + jit(i + 31) * 0.4) })
      else {
        const bx = x + 2 + lean
        buds += `M${r1(bx)} ${r1(top)}C${r1(bx - 3.6)} ${r1(top - 3)} ${r1(bx - 2.2)} ${r1(top - 10)} ${r1(bx)} ${r1(top - 13)}C${r1(bx + 2.2)} ${r1(top - 10)} ${r1(bx + 3.6)} ${r1(top - 3)} ${r1(bx)} ${r1(top)}Z`
        budLights += `M${r1(bx)} ${r1(top - 1)}C${r1(bx - 1.2)} ${r1(top - 4)} ${r1(bx - 0.6)} ${r1(top - 8)} ${r1(bx)} ${r1(top - 10)}`
      }
    }
    x += rx * (0.9 + jit(i + 37) * 0.9)
  }
  return { pads, rims, stems, buds, budLights, blooms }
})()

/** The lily band (1200 × 60, anchored to the bottom and cropped at the sides). */
export function LilyPond({ className = '' }: ArtProps) {
  return <svg viewBox="0 0 1200 60" preserveAspectRatio="xMidYMax slice" className={`aw-art ${className}`} aria-hidden="true" focusable="false">
    <path d={pond.stems} fill="none" stroke={aw.padDark} strokeWidth="1.4" strokeLinecap="round" />
    <path d={pond.pads} fill={aw.pad} />
    <path d={pond.rims} fill="none" stroke={aw.padDark} strokeWidth="1.2" opacity=".7" />
    <path d={pond.buds} fill={aw.lily} />
    <path d={pond.budLights} fill="none" stroke={aw.lilyLight} strokeWidth="1" strokeLinecap="round" />
    {pond.blooms.map(({ x, y, s }) => <g key={x} transform={`translate(${x} ${y}) scale(${s})`}>
      {[-64, -36, -12, 12, 36, 64].map((angle, i) => <path key={angle} d="M0 0C-4 -5 -3.4 -13 0 -16C3.4 -13 4 -5 0 0Z" fill={i % 2 ? aw.lily : aw.lilyLight} stroke="#c8587a" strokeWidth=".4" transform={`rotate(${angle})`} />)}
      <circle cy="-3" r="2.2" fill="#f2c94c" />
    </g>)}
  </svg>
}

/* ── Figures ──────────────────────────────────────────────── */

/* An Apsara dancer, in the classic pose: one leg lifted behind, one hand flexed up beside the
   tall crown, the other held out with the fingers bent back. Drawn in 100 × 150. */
const apsara = {
  crown: 'M50 4L53 14L56 16L54 22L57 26H43L46 22L44 16L47 14Z',
  head: 'M43 33a7 7.6 0 1 0 14 0a7 7.6 0 1 0 -14 0',
  body: 'M45 42C47 41 53 41 55 42L58 50C57 58 55 64 54 72H46C45 64 43 58 42 50Z',
  armUp: 'M43 47C36 46 31 42 30 34C29.6 31 30.4 27 32 24L34.6 25C33.4 28 33 31 33.6 34C34.6 40 38 42.6 44 43Z',
  handUp: 'M32 24C30 20 31 16 33 14C34 17 35 20 34.6 25Z',
  armOut: 'M56 47C63 49 70 55 77 55C80 55 82 53 83 51L85 53C84 56 81 58.6 77 58.6C69 58.6 62 54 55 51Z',
  handOut: 'M85 53C88 51 91 51 93 53C90 54 88 55 85 55Z',
  skirt: 'M46 72H54C58 82 62 94 63 106H37C38 94 42 82 46 72Z',
  pleat: 'M50 72V104M46 80Q50 84 54 80',
  legStand: 'M52 106L54 136H58L61 140H49L50 136Z',
  legLift: 'M41 106L36 118L42 126L47 124L43 117L46 108Z',
  jewels: 'M44 44Q50 49 56 44M44 72H56M30 30H34M77 54L80 56',
}

/** An Apsara dancer: a carved-sandstone figure with gold crown and ornaments. */
export function ApsaraDancer({ className = '' }: ArtProps) {
  const body = 'var(--aw-stone, #b49a78)'
  const line = 'var(--aw-line, #6e5640)'
  return <svg viewBox="0 0 100 150" className={`aw-art ${className}`} aria-hidden="true" focusable="false">
    <ellipse cx="54" cy="142" rx="24" ry="4" fill={line} opacity=".18" />
    {[apsara.armUp, apsara.handUp, apsara.armOut, apsara.handOut, apsara.legLift, apsara.legStand, apsara.body, apsara.head].map(d => <path key={d} d={d} fill={body} stroke={line} strokeWidth=".9" strokeLinejoin="round" />)}
    <path d={apsara.skirt} fill="var(--aw-shade, #8a7055)" stroke={line} strokeWidth=".9" strokeLinejoin="round" />
    <path d={apsara.pleat} fill="none" stroke={line} strokeWidth=".8" opacity=".7" />
    <path d={apsara.crown} fill={aw.gold} stroke={aw.goldDeep} strokeWidth=".7" strokeLinejoin="round" />
    <path d={apsara.jewels} fill="none" stroke={aw.gold} strokeWidth="1.8" strokeLinecap="round" />
    {/* Calm closed eyes and a faint smile. */}
    <path d="M46.6 33Q48 34 49.4 33M50.6 33Q52 34 53.4 33M48.4 37Q50 38 51.6 37" fill="none" stroke={line} strokeWidth=".7" strokeLinecap="round" />
  </svg>
}

/* A Sbek Thom panel: a leaf-shaped frame of perforated leather with a carved figure inside,
   held up on two bamboo sticks. Drawn in 110 × 150. */
const puppetFrame = 'M55 6C84 30 100 70 98 112H12C10 70 26 30 55 6Z'

/** Sbek Thom (ស្បែកធំ), the great shadow puppet: dark leather lit warm from behind, its frame and
 *  figure pierced with rows of tiny holes. */
export function SbekThomPuppet({ className = '' }: ArtProps) {
  const leather = '#3a2618'
  return <svg viewBox="0 0 110 150" className={`aw-art ${className}`} aria-hidden="true" focusable="false">
    {/* Warm light behind the screen. */}
    <path d={puppetFrame} fill="#e8c78a" opacity=".55" />
    <path d={puppetFrame} fill="none" stroke={leather} strokeWidth="6" strokeLinejoin="round" />
    <path d={puppetFrame} fill="none" stroke="#e8c78a" strokeWidth="1.2" strokeDasharray=".1 3.6" strokeLinecap="round" />
    {/* Kbach scrolls in the frame's lower corners. */}
    <path d="M14 110C14 92 26 86 32 94C36 100 30 106 26 102M96 110C96 92 84 86 78 94C74 100 80 106 84 102" fill="none" stroke={leather} strokeWidth="3.4" strokeLinecap="round" />
    {/* The figure: the Apsara's pose, cut from leather, its ornaments pierced through. */}
    <g transform="translate(12 6) scale(.86)" fill={leather}>
      {[apsara.armUp, apsara.handUp, apsara.armOut, apsara.handOut, apsara.legLift, apsara.legStand, apsara.body, apsara.head, apsara.skirt, apsara.crown].map(d => <path key={d} d={d} />)}
      <path d={apsara.jewels + apsara.pleat} fill="none" stroke="#e8c78a" strokeWidth="1.1" strokeDasharray=".1 2.6" strokeLinecap="round" />
      <path d="M40 90H60M38 98H62" fill="none" stroke="#e8c78a" strokeWidth="1" strokeDasharray=".1 2.4" strokeLinecap="round" />
    </g>
    <path d="M12 112H98" stroke={leather} strokeWidth="5" />
    {/* Bamboo sticks the dancer holds the panel up by. */}
    <path d="M36 112L32 150M74 112L78 150" stroke="#8a6a3a" strokeWidth="3" strokeLinecap="round" />
  </svg>
}

