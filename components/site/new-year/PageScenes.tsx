import { useId, type CSSProperties, type ReactNode } from 'react'
import { ny } from '@/components/site/new-year/NewYearArt'

/*
 * One small New Year scene per page, so every page has its own character:
 *   menu banner → champagne toast + cupcake with a sparkler candle
 *   about       → midnight clock + champagne bottle popping its cork
 *   contact     → party horn + balloon bunch
 *   map         → hot-air balloon + sparkler
 *
 * Inline SVG with real stroke widths. Moving parts are groups with a class and NO
 * transform attribute (a CSS animation's transform would replace it); positioned parts
 * sit inside a translated parent. Motion lives in app/new-year.css. Decorative only.
 */

type ArtProps = { className?: string }

const delay = (seconds: number) => ({ animationDelay: `${seconds}s` }) as CSSProperties
const safeId = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, '')
const r1 = (value: number) => Math.round(value * 10) / 10

function Scene({ viewBox, name, className = '', children }: { viewBox: string; name: string; className?: string; children: ReactNode }) {
  return <svg viewBox={viewBox} className={`ny-scene ny-scene-${name} ${className}`} focusable="false">{children}</svg>
}

/** Rising bubbles; each sits at its own spot and floats up from there. */
function Bubbles({ spots }: { spots: [number, number, number][] }) {
  return <>{spots.map(([x, y, r], i) => <g key={i} transform={`translate(${x} ${y})`}>
    <circle className="ny-bubble" style={delay(-i * 0.6)} r={r} fill="none" stroke="#fff6dc" strokeWidth=".9" />
  </g>)}</>
}

/** Glass of champagne; the tilt comes from the caller's wrapper. */
function Flute({ id }: { id: string }) {
  return <>
    <path d="M-11 -46H11L9 -18C8 -7 4 -2 0 -2C-4 -2 -8 -7 -9 -18Z" fill="rgb(255 255 255 / 18%)" stroke="#fff6dc" strokeWidth="1.6" />
    <path d="M-9.6 -36H9.6L8.4 -18C7.5 -9 3.8 -4.5 0 -4.5C-3.8 -4.5 -7.5 -9 -8.4 -18Z" fill={`url(#${id}-bubbly)`} />
    <path d="M0 -2V24M-11 26H11" stroke="#fff6dc" strokeWidth="2" strokeLinecap="round" />
  </>
}

/* ── Menu banner ─────────────────────────────────────────── */

export function ChampagneToast({ className }: ArtProps) {
  const id = safeId(useId())
  return <Scene viewBox="0 0 120 120" name="toast" className={className}>
    <defs>
      <linearGradient id={`${id}-bubbly`} x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#fff1c2" /><stop offset="1" stopColor={ny.gold} /></linearGradient>
    </defs>
    <g transform="translate(46 84)"><g className="ny-flute is-left"><Flute id={id} /></g></g>
    <g transform="translate(76 84)"><g className="ny-flute is-right"><Flute id={id} /></g></g>
    <g transform="translate(61 30)">
      <g className="ny-clink">{[0, 60, 120, 180, 240, 300].map(a => <path key={a} d="M0 -4V-11" transform={`rotate(${a})`} stroke={ny.goldLight} strokeWidth="2" strokeLinecap="round" />)}</g>
    </g>
    <Bubbles spots={[[44, 64, 1.6], [48, 58, 1.2], [78, 62, 1.5], [74, 56, 1.1], [46, 70, 1]]} />
  </Scene>
}

export function SparklerCupcake({ className }: ArtProps) {
  return <Scene viewBox="0 0 110 130" name="cupcake" className={className}>
    <path d="M28 82H82L74 122H36Z" fill={ny.violet} />
    <path d="M38 82L42 122M50 82L52 122M62 82L60 122M74 82L68 122" stroke="#5b4fd6" strokeWidth="2" />
    <path d="M24 84C20 72 32 62 40 66C40 54 56 50 62 58C70 50 86 58 82 70C92 72 90 86 82 86H28C24 86 23 85 24 84Z" fill="#fff4f7" />
    {[[40, 72, ny.rose], [58, 66, ny.teal], [72, 76, ny.gold], [48, 80, ny.violet], [66, 82, ny.rose]].map(([x, y, fill], i) => <rect key={i} x={x as number} y={y as number} width="5" height="2" rx="1" fill={fill as string} transform={`rotate(${i * 37} ${x} ${y})`} />)}
    <path d="M55 58V22" stroke="#8a8f98" strokeWidth="2.4" strokeLinecap="round" />
    <g transform="translate(55 22)">
      <g className="ny-sparkler">
        {Array.from({ length: 12 }, (_, i) => <path key={i} d="M0 0L0 -13" transform={`rotate(${i * 30})`} stroke={i % 2 ? ny.goldLight : '#ffffff'} strokeWidth="1.6" strokeLinecap="round" />)}
        <circle r="3.6" fill="#fff6dc" />
      </g>
    </g>
  </Scene>
}

/* ── About ───────────────────────────────────────────────── */

export function MidnightClock({ className }: ArtProps) {
  return <Scene viewBox="0 0 110 150" name="clock" className={className}>
    <path d="M18 54C18 26 34 10 55 10C76 10 92 26 92 54V140H18Z" fill="#6b3b1a" />
    <path d="M24 56C24 32 38 18 55 18C72 18 86 32 86 56" fill="none" stroke={ny.gold} strokeWidth="2" />
    <circle cx="55" cy="52" r="24" fill={ny.cream} stroke={ny.gold} strokeWidth="3" />
    {Array.from({ length: 12 }, (_, i) => <path key={i} d="M55 30V34" transform={`rotate(${i * 30} 55 52)`} stroke={ny.night} strokeWidth={i % 3 ? 1.4 : 2.6} strokeLinecap="round" />)}
    <path d="M55 52V38" stroke={ny.night} strokeWidth="3" strokeLinecap="round" />
    <g transform="translate(55 52)">
      <path className="ny-clock-minute" d="M0 0V-19" stroke={ny.rose} strokeWidth="2" strokeLinecap="round" />
    </g>
    <circle cx="55" cy="52" r="2.6" fill={ny.gold} />
    <rect x="30" y="84" width="50" height="50" rx="4" fill="#4a2810" />
    <g transform="translate(55 86)">
      <g className="ny-clock-pendulum">
        <path d="M0 0V32" stroke={ny.gold} strokeWidth="1.6" />
        <circle cy="36" r="7" fill={ny.gold} />
      </g>
    </g>
    {[[12, 22], [98, 30], [14, 70], [100, 76]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>
      <path className="ny-twinkle" style={delay(-i * 0.8)} d="M0 -6L1.5 -1.5L6 0L1.5 1.5L0 6L-1.5 1.5L-6 0L-1.5 -1.5Z" fill={ny.gold} />
    </g>)}
  </Scene>
}

export function ChampagneBottle({ className }: ArtProps) {
  const id = safeId(useId())
  return <Scene viewBox="0 0 110 150" name="bottle" className={className}>
    <defs>
      <linearGradient id={`${id}-glass`} x1="0" y1="0" x2="1" y2="0"><stop offset="0" stopColor="#1d5a43" /><stop offset=".4" stopColor="#2f8a65" /><stop offset="1" stopColor="#123b2c" /></linearGradient>
    </defs>
    <g transform="rotate(-18 55 100)">
      <path d="M45 146V84C45 74 50 70 51 62V40H59V62C60 70 65 74 65 84V146Z" fill={`url(#${id}-glass)`} />
      <path d="M50 40H60V54H50Z" fill={ny.gold} />
      <rect x="45" y="96" width="20" height="24" rx="2" fill={ny.cream} />
      <path d="M49 104H61M49 110H58" stroke={ny.goldDeep} strokeWidth="1.6" />
    </g>
    <g transform="translate(46 34)">
      <g className="ny-cork">
        <rect x="-5" y="-9" width="10" height="11" rx="3" fill="#c9a26b" />
      </g>
    </g>
    <Bubbles spots={[[40, 34, 2.2], [52, 24, 1.8], [34, 22, 1.5], [46, 14, 1.3], [30, 32, 1.2]]} />
    {[[62, 18], [26, 12], [70, 36]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>
      <path className="ny-twinkle" style={delay(-i * 0.7)} d="M0 -5L1.2 -1.2L5 0L1.2 1.2L0 5L-1.2 1.2L-5 0L-1.2 -1.2Z" fill={ny.gold} />
    </g>)}
  </Scene>
}

/* ── Contact ─────────────────────────────────────────────── */

/* Foil fringe bursting from the horn's bell: strips fanned around the rim. */
const hornFringe = Array.from({ length: 11 }, (_, k) => {
  const t = k / 5 - 1
  const y = 78 + t * 20
  const length = 15 + (k % 3) * 5
  return { d: `M80 ${r1(y)}L${r1(80 + length)} ${r1(y + t * 13)}`, colour: [ny.gold, ny.violet, ny.teal, ny.rose][k % 4] }
})

/** Party horn: a striped paper cone with a gold mouthpiece and a burst of foil fringe. */
export function PartyHorn({ className }: ArtProps) {
  const id = safeId(useId())
  return <Scene viewBox="0 0 130 110" name="horn" className={className}>
    <defs><clipPath id={`${id}-cone`}><path d="M18 74L78 56V100L18 82Z" /></clipPath></defs>
    <g transform="rotate(-18 14 80)">
      {hornFringe.map(({ d, colour }) => <path key={d} d={d} stroke={colour} strokeWidth="2.6" strokeLinecap="round" />)}
      <path d="M18 74L78 56V100L18 82Z" fill={ny.rose} />
      <g clipPath={`url(#${id}-cone)`}>
        {[22, 36, 50, 64, 78].map(x => <path key={x} d={`M${x} 50l10 56`} stroke={ny.gold} strokeWidth="5" />)}
        <path d="M18 82L78 100V92L18 79Z" fill="#000" opacity=".12" />
      </g>
      <ellipse cx="78" cy="78" rx="4" ry="22" fill={ny.goldLight} stroke={ny.gold} strokeWidth="1.2" />
      <rect x="7" y="74" width="12" height="8" rx="2.5" fill="#fff6dc" stroke={ny.gold} strokeWidth="1.2" />
    </g>
    {[[88, 12, ny.gold], [112, 22, ny.teal], [72, 22, ny.rose], [122, 50, ny.violet], [104, 6, ny.rose], [118, 80, ny.gold]].map(([x, y, fill], i) => <g key={i} transform={`translate(${x} ${y})`}>
      <rect className="ny-float-bit" style={delay(-i * 0.6)} x="-3" y="-1.5" width="6" height="3" rx="1" fill={fill as string} />
    </g>)}
  </Scene>
}

export function BalloonBunch({ className }: ArtProps) {
  const id = safeId(useId())
  const balloons = [
    { x: 40, y: 40, fill: ny.rose, d: 0 },
    { x: 70, y: 32, fill: ny.violet, d: -1.2 },
    { x: 58, y: 62, fill: ny.gold, d: -2.1 },
  ]
  return <Scene viewBox="0 0 110 150" name="balloons" className={className}>
    <defs>
      <radialGradient id={`${id}-shine`} cx=".35" cy=".3" r=".7"><stop offset="0" stopColor="#ffffff" stopOpacity=".7" /><stop offset=".4" stopColor="#ffffff" stopOpacity="0" /></radialGradient>
    </defs>
    {balloons.map(({ x, y, fill, d }) => <g key={x} transform={`translate(${x} ${y})`}>
      <g className="ny-bunch-balloon" style={delay(d)}>
        <path d={`M0 22C-4 50 ${(55 - x) * 0.6} 76 ${55 - x} ${142 - y}`} fill="none" stroke="#8a8f98" strokeWidth="1" />
        <ellipse rx="17" ry="21" fill={fill} />
        <ellipse rx="17" ry="21" fill={`url(#${id}-shine)`} />
        <path d="M-3 21L3 21L0 25Z" fill={fill} />
      </g>
    </g>)}
    <g transform="translate(55 140)"><path d="M0 0C-8 -6 -14 -2 -10 3C-7 6 -3 3 0 0ZM0 0C8 -6 14 -2 10 3C7 6 3 3 0 0Z" fill={ny.gold} /></g>
  </Scene>
}

/* ── Map ─────────────────────────────────────────────────── */

export function HotAirBalloon({ className }: ArtProps) {
  return <Scene viewBox="0 0 120 150" name="airballoon" className={className}>
    {[[16, 104], [92, 118]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>
      <g className="ny-cloud" style={delay(-i * 3)}><path d="M0 0C0 -8 10 -10 14 -5C18 -12 30 -10 30 -2C36 -2 38 6 30 6H2C-4 6 -5 1 0 0Z" fill="#ffffff" opacity=".85" /></g>
    </g>)}
    <g className="ny-airballoon">
      <path d="M60 8C34 8 20 28 22 50C24 70 44 84 50 96H70C76 84 96 70 98 50C100 28 86 8 60 8Z" fill={ny.violet} />
      <path d="M60 8C50 8 42 28 44 50C46 70 52 84 54 96H66C68 84 74 70 76 50C78 28 70 8 60 8Z" fill={ny.gold} />
      <path d="M60 8C57 8 54 28 55 50C56 70 58 84 59 96H61C62 84 64 70 65 50C66 28 63 8 60 8Z" fill={ny.rose} />
      <path d="M22 50H98" stroke="#ffffff" strokeWidth="1.4" opacity=".5" />
      <path d="M50 96L52 110M70 96L68 110" stroke="#6b3b1a" strokeWidth="1.4" />
      <rect x="49" y="108" width="22" height="14" rx="3" fill="#8a5a2b" />
      <path d="M49 112H71" stroke="#6b3b1a" strokeWidth="1.2" />
    </g>
  </Scene>
}

/* Sparkler head: rays of uneven length that fork near the tip, with loose sparks beyond. */
const sparklerRays = Array.from({ length: 18 }, (_, i) => {
  const a = (i / 18) * Math.PI * 2 + (i % 2) * 0.08
  const length = 12 + ((i * 7) % 5) * 2.5
  const at = (d: number, turn = 0) => `${r1(Math.cos(a + turn) * d)} ${r1(Math.sin(a + turn) * d)}`
  return { d: `M${at(5)}L${at(length)}L${at(length + 6, 0.22)}M${at(length)}L${at(length + 6, -0.22)}`, colour: i % 3 ? ny.goldLight : '#ffffff' }
})
const sparklerDots = Array.from({ length: 10 }, (_, i) => {
  const a = (i / 10) * Math.PI * 2 + 0.3
  const d = 27 + (i % 3) * 3
  return { x: r1(Math.cos(a) * d), y: r1(Math.sin(a) * d) }
})

export function Sparkler({ className }: ArtProps) {
  return <Scene viewBox="0 0 90 150" name="sparkler" className={className}>
    <path d="M30 140L56 50" stroke="#8a8f98" strokeWidth="3" strokeLinecap="round" />
    {/* The burnt part of the wire just below the flame. */}
    <path d="M56 50L52 64" stroke="#4a4038" strokeWidth="3.4" strokeLinecap="round" />
    <path d="M26 142L34 116" stroke="#6b3b1a" strokeWidth="6" strokeLinecap="round" />
    <g transform="translate(57 46)">
      <circle className="ny-sparkler-glow" r="26" fill={ny.goldLight} opacity=".3" />
      <circle r="12" fill="#fff6dc" opacity=".55" />
      <g className="ny-sparkler">
        {/* Sparks fly out and split in two at the end, like a real sparkler. */}
        {sparklerRays.map(({ d, colour }) => <path key={d} d={d} fill="none" stroke={colour} strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />)}
        {sparklerDots.map(({ x, y }) => <circle key={`${x}-${y}`} cx={x} cy={y} r="1.1" fill="#fff6dc" />)}
        <circle r="4.5" fill="#fff6dc" />
      </g>
    </g>
    {[[24, 30], [74, 24], [80, 70], [20, 64]].map(([x, y], i) => <g key={i} transform={`translate(${x} ${y})`}>
      <circle className="ny-spark" style={delay(-i * 0.45)} r="1.8" fill={ny.goldLight} />
    </g>)}
  </Scene>
}
