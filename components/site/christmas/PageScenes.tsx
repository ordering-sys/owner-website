import { useId, type CSSProperties, type ReactNode } from 'react'

/*
 * One small Christmas scene per page, so every page has its own character:
 *   menu banner → gingerbread man + hot cocoa
 *   about       → twinkling tree + gingerbread house
 *   contact     → mailbox + winged letter
 *   map         → signpost with a robin + swinging lantern
 *
 * Inline SVG with real stroke widths (no `.xmas-art`). Every moving part is a
 * group with a class and NO transform attribute, because a CSS animation's
 * transform would replace it; positioned parts sit inside a translated parent.
 * Motion lives in app/christmas.css. Decorative only: callers are aria-hidden.
 */

type ArtProps = { className?: string }

const c = {
  red: '#c8414b',
  redDark: '#8f2731',
  pine: '#1f5e46',
  pineLight: '#2c7a59',
  gold: '#e0b45a',
  goldDark: '#b9862f',
  snow: '#fbf8f3',
  snowShade: '#dbe6ea',
  coal: '#26232a',
  metal: 'var(--xmas-metal, #2b2f36)',
  wood: '#7a5236',
  woodDark: '#5b3a22',
  ginger: '#b9743d',
  gingerDark: '#8f5426',
  glow: '#ffd98a',
  blue: '#7cc3e0',
}

const safeId = (id: string) => id.replace(/[^a-zA-Z0-9_-]/g, '')
const delay = (seconds: number) => ({ animationDelay: `${seconds}s` }) as CSSProperties

function Scene({ viewBox, name, className = '', children }: { viewBox: string; name: string; className?: string; children: ReactNode }) {
  return <svg viewBox={viewBox} className={`xmas-scene xmas-scene-${name} ${className}`} focusable="false">{children}</svg>
}

/** Red-and-white stripes: a white stroke with a dashed red stroke on top. */
function CandyCane({ d, width = 4 }: { d: string; width?: number }) {
  return <>
    <path d={d} fill="none" stroke={c.snow} strokeWidth={width} strokeLinecap="round" />
    <path d={d} fill="none" stroke={c.red} strokeWidth={width} strokeDasharray={`${width * 0.8} ${width * 0.8}`} />
  </>
}

/* ── Menu banner ─────────────────────────────────────────── */

export function GingerbreadMan({ className }: ArtProps) {
  return <Scene viewBox="0 0 100 130" name="ginger" className={className}>
    <ellipse cx="50" cy="126" rx="26" ry="3" fill="rgb(0 0 0 / 22%)" />
    <g className="xmas-ginger-hop">
      <g className="xmas-ginger-arm">
        <path d="M64 50C74 44 81 36 84 28C86 22 81 19 77 23C73 29 69 37 62 44Z" fill={c.ginger} />
        <path d="M77 27L80 30L83 26" fill="none" stroke={c.snow} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <path d="M36 44C26 47 18 53 14 59C11 64 15 69 20 66C25 63 29 60 33 58L31 92C24 104 21 112 24 117C28 123 35 121 39 115L50 100L61 115C65 121 72 123 76 117C79 112 76 104 69 92L67 58L64 44Z" fill={c.ginger} />
      <circle cx="50" cy="27" r="17" fill={c.ginger} />
      <path d="M13 61L16 64L19 60M25 113L28 116L31 112L34 116M66 112L69 116L72 112L75 115" fill="none" stroke={c.snow} strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" />
      <g className="xmas-blink">
        <circle cx="44" cy="24" r="2.2" fill={c.coal} />
        <circle cx="56" cy="24" r="2.2" fill={c.coal} />
      </g>
      <circle cx="40" cy="31" r="2.6" fill="#ec8f8f" opacity=".6" />
      <circle cx="60" cy="31" r="2.6" fill="#ec8f8f" opacity=".6" />
      <path d="M43 32Q50 38 57 32" fill="none" stroke={c.snow} strokeWidth="1.8" strokeLinecap="round" />
      <path d="M50 46L42 41.5V50.5ZM50 46L58 41.5V50.5Z" fill={c.red} />
      <circle cx="50" cy="46" r="2" fill={c.redDark} />
      <circle cx="50" cy="60" r="3" fill={c.red} />
      <circle cx="50" cy="71" r="3" fill={c.pineLight} />
      <circle cx="50" cy="82" r="3" fill={c.red} />
    </g>
  </Scene>
}

export function CocoaMug({ className }: ArtProps) {
  const id = safeId(useId())
  return <Scene viewBox="0 0 110 130" name="cocoa" className={className}>
    <defs>
      <linearGradient id={`${id}-mug`} x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#de5560" /><stop offset=".6" stopColor={c.red} /><stop offset="1" stopColor={c.redDark} />
      </linearGradient>
    </defs>
    {[38, 52, 66].map((x, index) => <path key={x} className="xmas-steam" style={delay(-index * 1.2)} d={`M${x} 38Q${x - 6} 30 ${x} 22Q${x + 6} 14 ${x} 6`} fill="none" stroke="var(--xmas-steam, #e8eef0)" strokeWidth="3" strokeLinecap="round" />)}
    <ellipse cx="52" cy="119" rx="42" ry="6" fill="#e8dccb" />
    <path d="M82 62Q100 62 100 80Q100 96 82 96" fill="none" stroke={c.redDark} strokeWidth="8" strokeLinecap="round" />
    <path d="M22 50H82V100Q82 116 66 116H38Q22 116 22 100Z" fill={`url(#${id}-mug)`} />
    <path d="M22 76H82V86H22Z" fill={c.snow} opacity=".92" />
    {[30, 42, 54, 66, 76].map(x => <path key={x} d={`M${x} 78L${x + 3} 81L${x} 84L${x - 3} 81Z`} fill={c.red} />)}
    <ellipse cx="52" cy="50" rx="30" ry="6.5" fill="#6b3b1a" />
    <g className="xmas-cane-sway"><CandyCane d="M72 54V30Q72 23 78 23Q84 23 84 29" /></g>
    {[[38, 46], [50, 44], [61, 47]].map(([x, y], index) => <g key={x} transform={`translate(${x} ${y})`}>
      <rect className="xmas-marshmallow" style={delay(-index * 0.9)} x="-5" y="-4" width="10" height="8" rx="2.5" fill={c.snow} stroke={c.snowShade} strokeWidth=".8" />
    </g>)}
  </Scene>
}

/* ── About ───────────────────────────────────────────────── */

const bulbs: [number, number, string][] = [
  [42, 66, c.red], [56, 72, c.gold], [70, 68, c.blue], [80, 63, c.snow],
  [30, 98, c.gold], [44, 105, c.blue], [60, 108, c.red], [76, 104, c.snow], [90, 97, c.gold],
  [24, 128, c.blue], [40, 135, c.red], [58, 138, c.gold], [76, 135, c.snow], [94, 127, c.red],
]

export function TwinkleTree({ className }: ArtProps) {
  const id = safeId(useId())
  return <Scene viewBox="0 0 120 160" name="tree" className={className}>
    <defs>
      <linearGradient id={`${id}-tree`} x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stopColor="#3a9068" /><stop offset=".55" stopColor={c.pineLight} /><stop offset="1" stopColor="#154434" />
      </linearGradient>
    </defs>
    <ellipse cx="60" cy="154" rx="44" ry="4.5" fill="rgb(0 0 0 / 14%)" />
    <g className="xmas-tree-sway">
      <rect x="53" y="132" width="14" height="18" rx="2" fill={c.woodDark} />
      <path d="M60 84L106 134Q83 142 60 136Q37 142 14 134Z" fill={`url(#${id}-tree)`} />
      <path d="M60 56L96 102Q78 108 60 103Q42 108 24 102Z" fill={`url(#${id}-tree)`} />
      <path d="M60 26L84 70Q72 75 60 71Q48 75 36 70Z" fill={`url(#${id}-tree)`} />
      <path d="M36 64Q58 78 82 62M22 96Q60 114 94 95M17 127Q60 146 101 125" fill="none" stroke={c.gold} strokeWidth="1.4" strokeDasharray="1 3" strokeLinecap="round" />
      {bulbs.map(([x, y, fill], index) => <g key={`${x}-${y}`} transform={`translate(${x} ${y})`}>
        <g className="xmas-bulb" style={delay(index * 0.27)}>
          <circle r="5" fill={fill} opacity=".28" />
          <circle r="2.6" fill={fill} />
        </g>
      </g>)}
      <g transform="translate(60 24)">
        <circle className="xmas-star-halo" r="15" fill={c.gold} opacity=".3" />
        <path className="xmas-tree-star" d="M0 -11L3.2 -3.5L11 -3.4L4.8 1.6L7 9.4L0 4.8L-7 9.4L-4.8 1.6L-11 -3.4L-3.2 -3.5Z" fill={c.gold} stroke={c.goldDark} strokeWidth=".8" />
      </g>
    </g>
    <rect x="20" y="136" width="20" height="15" rx="1.5" fill={c.red} />
    <path d="M30 136V151M20 143H40" stroke={c.gold} strokeWidth="2" />
    <rect x="80" y="139" width="17" height="12" rx="1.5" fill={c.pineLight} />
    <path d="M88.5 139V151M80 145H97" stroke={c.snow} strokeWidth="1.8" />
  </Scene>
}

export function GingerbreadHouse({ className }: ArtProps) {
  return <Scene viewBox="0 0 130 150" name="house" className={className}>
    <ellipse cx="65" cy="140" rx="56" ry="7" fill={c.snow} stroke={c.snowShade} strokeWidth="1" />
    {[0, 1, 2].map(index => <g key={index} transform="translate(95 16)">
      <circle className="xmas-smoke" style={delay(-index * 1.3)} r="5" fill="var(--xmas-smoke, #c7d3d8)" />
    </g>)}
    <rect x="88" y="22" width="14" height="28" fill={c.gingerDark} />
    <rect x="85" y="18" width="20" height="6" rx="3" fill={c.snow} />
    <rect x="22" y="64" width="86" height="72" rx="3" fill={c.ginger} />
    <path d="M12 72L65 26L118 72Z" fill={c.gingerDark} />
    <path d="M10 73L65 24L120 73" fill="none" stroke={c.snow} strokeWidth="7" strokeLinejoin="round" strokeLinecap="round" />
    {[[20, 77, 3.5], [31, 79, 2.6], [99, 79, 2.6], [110, 77, 3.5]].map(([x, y, r]) => <ellipse key={x} cx={x} cy={y} rx={r * 0.8} ry={r} fill={c.snow} />)}
    {[[48, 50, c.red], [65, 40, c.pineLight], [82, 50, c.gold], [56, 60, c.gold], [74, 60, c.red]].map(([x, y, fill], index) => <g key={index} transform={`translate(${x} ${y})`}>
      <circle className="xmas-bulb" style={delay(index * 0.6)} r="3.4" fill={fill as string} />
    </g>)}
    {[[30, 84], [84, 84]].map(([x, y], index) => <g key={x}>
      <rect className="xmas-window-glow" style={delay(-index * 1.7)} x={x - 4} y={y - 4} width="24" height="24" rx="4" fill={c.glow} opacity=".35" />
      <rect className="xmas-window" style={delay(-index * 1.7)} x={x} y={y} width="16" height="16" rx="2" fill={c.glow} />
      <path d={`M${x + 8} ${y}V${y + 16}M${x} ${y + 8}H${x + 16}`} stroke={c.snow} strokeWidth="1.8" />
      <rect x={x} y={y} width="16" height="16" rx="2" fill="none" stroke={c.snow} strokeWidth="2" />
    </g>)}
    <path d="M55 136V112Q55 101 65 101Q75 101 75 112V136Z" fill="#6b3b1a" stroke={c.snow} strokeWidth="2" />
    <circle cx="71" cy="121" r="1.6" fill={c.gold} />
    <CandyCane d="M45 136V114Q45 108 50 108Q55 108 55 113" width={3.5} />
    {[30, 40, 90, 100].map((x, index) => <path key={x} d={`M${x - 5} 136Q${x} 126 ${x + 5} 136Z`} fill={[c.red, c.pineLight, c.gold, c.red][index]} />)}
  </Scene>
}

/* ── Contact ─────────────────────────────────────────────── */

function Envelope({ seal = true }: { seal?: boolean }) {
  return <>
    <rect x="0" y="0" width="24" height="16" rx="1.5" fill={c.snow} stroke="#d9cbb5" strokeWidth="1" />
    <path d="M0.8 1L12 9L23.2 1" fill="none" stroke="#d9cbb5" strokeWidth="1" />
    {seal && <circle cx="12" cy="9" r="3" fill={c.red} />}
  </>
}

export function SnowyMailbox({ className }: ArtProps) {
  const id = safeId(useId())
  return <Scene viewBox="0 0 110 150" name="mailbox" className={className}>
    <defs>
      <linearGradient id={`${id}-box`} x1="0" y1="0" x2="0" y2="1">
        <stop offset="0" stopColor="#de5560" /><stop offset=".6" stopColor={c.red} /><stop offset="1" stopColor={c.redDark} />
      </linearGradient>
    </defs>
    <ellipse cx="55" cy="143" rx="40" ry="6" fill={c.snow} stroke={c.snowShade} strokeWidth="1" />
    <rect x="50" y="78" width="10" height="64" fill={c.wood} />
    <g className="xmas-mailbox-hop">
      <g transform="translate(8 40)">
        <g className="xmas-letter-peek"><g transform="rotate(-18)"><Envelope /></g></g>
      </g>
      <path d="M18 50Q18 30 40 30H78Q92 30 92 50V80H18Z" fill={`url(#${id}-box)`} />
      <path d="M18 50Q18 30 30 30V80H18Z" fill={c.redDark} opacity=".55" />
      <path d="M21 34Q30 24 44 28Q56 22 70 27Q84 23 91 37Q80 33 70 35Q56 31 44 35Q32 31 21 36Z" fill={c.snow} />
      <rect x="40" y="56" width="30" height="4" rx="2" fill={c.redDark} opacity=".6" />
      <g transform="translate(90 60)">
        <g className="xmas-mail-flag">
          <rect x="-1.5" y="-22" width="3" height="22" rx="1" fill={c.metal} />
          <path d="M1.5 -22H14L11 -18L14 -14H1.5Z" fill={c.gold} />
        </g>
      </g>
    </g>
  </Scene>
}

export function WingedLetter({ className }: ArtProps) {
  return <Scene viewBox="0 0 120 110" name="letter" className={className}>
    {[[22, 86], [12, 70], [32, 98]].map(([x, y], index) => <g key={x} transform={`translate(${x} ${y})`}>
      <path className="xmas-float-heart" style={delay(-index * 1.1)} d="M0 3C-6 -2 -4 -7 0 -4C4 -7 6 -2 0 3Z" fill={c.red} />
    </g>)}
    <g className="xmas-letter-fly">
      <g transform="translate(30 42)">
        <g className="xmas-wing is-left"><path d="M2 6C-10 -6 -22 -2 -24 4C-18 4 -16 8 -10 8C-14 12 -8 14 2 10Z" fill={c.snow} stroke={c.snowShade} strokeWidth="1" /></g>
      </g>
      <g transform="translate(90 42)">
        <g className="xmas-wing is-right"><path d="M-2 6C10 -6 22 -2 24 4C18 4 16 8 10 8C14 12 8 14 -2 10Z" fill={c.snow} stroke={c.snowShade} strokeWidth="1" /></g>
      </g>
      <rect x="30" y="40" width="60" height="40" rx="3" fill={c.snow} stroke="#d9cbb5" strokeWidth="1.2" />
      <path d="M31 79L60 58L89 79" fill="none" stroke="#d9cbb5" strokeWidth="1.2" />
      <g transform="translate(60 41)">
        <g className="xmas-letter-flap"><path d="M-29 0L0 22L29 0Z" fill="#f1e7d6" stroke="#d9cbb5" strokeWidth="1.2" strokeLinejoin="round" /></g>
      </g>
      <circle cx="60" cy="62" r="7" fill={c.red} />
      <path d="M60 65.5C56 62.5 57 59 60 60.8C63 59 64 62.5 60 65.5Z" fill="#f6c6c9" />
    </g>
  </Scene>
}

/* ── Map ─────────────────────────────────────────────────── */

export function RobinSignpost({ className }: ArtProps) {
  const boards = [
    { y: 40, d: 'M64 38H100L108 46L100 54H64Z', fill: c.red },
    { y: 62, d: 'M56 60H20L12 68L20 76H56Z', fill: c.pineLight },
    { y: 86, d: 'M64 84H96L104 92L96 100H64Z', fill: c.goldDark },
  ]
  return <Scene viewBox="0 0 120 160" name="signpost" className={className}>
    <ellipse cx="60" cy="152" rx="42" ry="6" fill={c.snow} stroke={c.snowShade} strokeWidth="1" />
    <rect x="55" y="26" width="10" height="126" rx="2" fill={c.wood} />
    {boards.map(({ d, fill }, index) => <g key={index} className={`xmas-sign-board ${index === 1 ? 'is-left' : 'is-right'}`} style={delay(-index * 1.4)}>
      <path d={d} fill={fill} />
      <path d={d.replace(/Z$/, '')} fill="none" stroke="rgb(0 0 0 / 18%)" strokeWidth="1" />
    </g>)}
    {boards.map(({ y }, index) => <ellipse key={y} cx={index === 1 ? 36 : 84} cy={y - 2} rx="18" ry="2.4" fill={c.snow} />)}
    <ellipse cx="60" cy="26" rx="8" ry="3" fill={c.snow} />
    <g transform="translate(60 18)">
      <g className="xmas-robin">
        <path className="xmas-robin-tail" d="M-6 2L-15 -2L-13 4Z" fill={c.woodDark} />
        <circle cx="0" cy="2" r="7" fill={c.wood} />
        <circle cx="3" cy="4" r="4.6" fill="#d9534f" />
        <g className="xmas-robin-head">
          <circle cx="4" cy="-6" r="4.6" fill={c.wood} />
          <path d="M8 -6.5L12.5 -5.5L8 -4.2Z" fill="#f0a030" />
          <circle cx="5.6" cy="-7" r=".9" fill={c.coal} />
        </g>
      </g>
    </g>
  </Scene>
}

export function SwingingLantern({ className }: ArtProps) {
  const id = safeId(useId())
  return <Scene viewBox="0 0 90 150" name="lantern" className={className}>
    <defs>
      <radialGradient id={`${id}-glow`}>
        <stop offset="0" stopColor={c.glow} stopOpacity=".75" /><stop offset="1" stopColor={c.glow} stopOpacity="0" />
      </radialGradient>
    </defs>
    <path d="M10 2H80" stroke={c.woodDark} strokeWidth="4" strokeLinecap="round" />
    <g className="xmas-lantern-swing">
      <circle className="xmas-lantern-glow" cx="45" cy="72" r="38" fill={`url(#${id}-glow)`} />
      <path d="M45 2V16" stroke={c.metal} strokeWidth="1.6" />
      <circle cx="45" cy="19" r="3.6" fill="none" stroke={c.metal} strokeWidth="1.8" />
      <path d="M28 32H62L55 22H35Z" fill={c.metal} />
      <rect x="29" y="32" width="32" height="54" rx="3" fill="#ffe8b0" opacity=".38" />
      <rect x="40" y="62" width="10" height="20" rx="1.5" fill={c.snow} />
      <g transform="translate(45 62)">
        <g className="xmas-flame">
          <path d="M0 -18Q7 -9 0 0Q-7 -9 0 -18Z" fill="#ffb84a" />
          <path d="M0 -12Q3.6 -6 0 -1Q-3.6 -6 0 -12Z" fill="#fff3c2" />
        </g>
      </g>
      <rect x="29" y="32" width="32" height="54" rx="3" fill="none" stroke={c.metal} strokeWidth="3" />
      <path d="M40 33V85M50 33V85" stroke={c.metal} strokeWidth="1.4" opacity=".7" />
      <path d="M26 86H64L58 95H32Z" fill={c.metal} />
      <path d="M45 26C40 20 33 21 31 25C35 25 36 28 39 27C40 30 43 30 45 26ZM45 26C50 20 57 21 59 25C55 25 54 28 51 27C50 30 47 30 45 26Z" fill={c.pineLight} />
      <circle cx="43.5" cy="26.5" r="2" fill={c.red} />
      <circle cx="46.8" cy="26.8" r="2" fill={c.red} />
    </g>
  </Scene>
}
