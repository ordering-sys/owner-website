/*
 * Label marks: the small picture before a section label ("HOW IT WORKS"), one per festival.
 * Drawn for about 20px, so each is one clear object with a few details, not an icon-library
 * glyph: a bauble, a midnight clock, the full moon, a silk lantern, a rumduol sprig and a lit
 * candle. Each differs from its template's heading rule, so label and rule don't repeat.
 * Static inline SVG; fixed colours that read on light and dark backgrounds. Decorative only.
 */

type MarkProps = { className?: string }

const svgProps = { viewBox: '0 0 24 24', 'aria-hidden': true, focusable: 'false' } as const
const cls = (className: string) => `season-label-mark ${className}`

/** Christmas: a red glass bauble on its gold cap and hook, with a shine and a gold band. */
export function BaubleMark({ className = '' }: MarkProps) {
  return <svg {...svgProps} className={cls(className)}>
    <path d="M12 1.2C10.4 1.2 10.4 3.4 12 3.4" fill="none" stroke="#b8862b" strokeWidth="1" strokeLinecap="round" />
    <path d="M9.6 3.4H14.4V6H9.6Z" fill="#e0b45a" />
    <path d="M10.6 4.2V5.4M12 4.2V5.4M13.4 4.2V5.4" stroke="#a8761f" strokeWidth=".5" />
    <circle cx="12" cy="14.4" r="8.6" fill="#c8414b" />
    <path d="M3.6 13.2Q12 16.8 20.4 13.2" fill="none" stroke="#e0b45a" strokeWidth="1.3" />
    <path d="M7 10.4C7.8 8.6 9.6 7.4 11.4 7.2" fill="none" stroke="#fff" strokeWidth="1.4" strokeLinecap="round" opacity=".7" />
    <circle cx="16.4" cy="18.4" r="1.1" fill="#8f2731" opacity=".7" />
  </svg>
}

/** New Year: a clock at one minute to midnight, gold rim and hands nearly together at the top. */
export function MidnightClockMark({ className = '' }: MarkProps) {
  return <svg {...svgProps} className={cls(className)}>
    <circle cx="12" cy="12" r="10.6" fill="#e0b04a" />
    <circle cx="12" cy="12" r="8.6" fill="#fff8e6" />
    <path d="M12 4.6V6.2M19.4 12H17.8M12 19.4V17.8M4.6 12H6.2" stroke="#7a5a1c" strokeWidth="1.2" strokeLinecap="round" />
    <path d="M12 12L11.4 6.6M12 12L13.4 8.6" stroke="#1d2560" strokeWidth="1.3" strokeLinecap="round" />
    <circle cx="12" cy="12" r="1.2" fill="#d8406a" />
  </svg>
}

/** Water Festival: the full moon of the moon salute, with a soft halo and two quiet seas. */
export function FullMoonMark({ className = '' }: MarkProps) {
  return <svg {...svgProps} className={cls(className)}>
    <circle cx="12" cy="12" r="11.2" fill="none" stroke="#e8b85a" strokeWidth="1.2" opacity=".7" />
    <circle cx="12" cy="12" r="8.8" fill="#fbe3a2" stroke="#c99a3a" strokeWidth="1.4" />
    <ellipse cx="14.6" cy="9.6" rx="2.8" ry="2" fill="#e0bf72" />
    <ellipse cx="9" cy="14.6" rx="2.2" ry="1.6" fill="#e0bf72" />
    <circle cx="9" cy="8.6" r="1" fill="none" stroke="#c99a3a" strokeWidth=".7" />
  </svg>
}

/** Chinese New Year: a round red silk lantern, gold caps, ribs and a tassel. */
export function SilkLanternMark({ className = '' }: MarkProps) {
  return <svg {...svgProps} className={cls(className)}>
    <path d="M12 0V3" stroke="#a3741c" strokeWidth="1" />
    <path d="M8.6 3H15.4V5H8.6Z" fill="#e8b04a" />
    <ellipse cx="12" cy="11.6" rx="8.4" ry="6.8" fill="#c8282f" />
    <path d="M12 4.9V18.3M7.8 5.8Q4.6 11.6 7.8 17.4M16.2 5.8Q19.4 11.6 16.2 17.4" fill="none" stroke="#f8dc8f" strokeWidth=".8" opacity=".75" />
    <ellipse cx="12" cy="11.6" rx="3.4" ry="4.6" fill="#ff6b4a" opacity=".45" />
    <path d="M8.6 18.2H15.4V20H8.6Z" fill="#e8b04a" />
    <path d="M10.6 20L10 24M12 20V24M13.4 20L14 24" stroke="#c8282f" strokeWidth="1" strokeLinecap="round" />
  </svg>
}

/** Khmer New Year: a rumduol flower on its twig with two leaves. */
export function RumduolSprigMark({ className = '' }: MarkProps) {
  return <svg {...svgProps} className={cls(className)}>
    <path d="M2 22Q7 18 11 14" fill="none" stroke="#6b4a2a" strokeWidth="1.3" strokeLinecap="round" />
    <path d="M5.4 19.4C1.6 19 -.2 15.4 .6 12.2C4.4 13 6.2 16.2 5.4 19.4Z" fill="#3f8a4c" />
    <path d="M8.4 16.8C11.4 19.6 15.6 19.6 17.8 17.4C15 14.6 11 14.4 8.4 16.8Z" fill="#2f7a3c" />
    <path d="M5 19L1.6 13.4M9.4 16.9L16.4 17.4" stroke="#7bbf63" strokeWidth=".5" />
    <g transform="translate(14 10)">
      {[0, 120, 240].map(angle => <path key={angle} d="M0 -1.2C-3.4 -2.8 -4 -7.6 0 -9C4 -7.6 3.4 -2.8 0 -1.2Z" fill="#f5df9a" stroke="#d9b44a" strokeWidth=".7" transform={`rotate(${angle})`} />)}
      <circle r="3.4" fill="#ffe08a" stroke="#d9b44a" strokeWidth=".7" />
    </g>
  </svg>
}

/** Pchum Ben: a beeswax candle lit in a small brass lotus dish. */
export function LotusCandleMark({ className = '' }: MarkProps) {
  return <svg {...svgProps} className={cls(className)}>
    <circle cx="12" cy="5" r="4.6" fill="#ffd68a" opacity=".35" />
    <path d="M12 1.4Q14.4 4.6 12 7.6Q9.6 4.6 12 1.4Z" fill="#f29a3a" />
    <path d="M12 3.6Q13.2 5.4 12 6.8Q10.8 5.4 12 3.6Z" fill="#fff6dc" />
    <path d="M9.6 8.4H14.4V17H9.6Z" fill="#fbf1dc" stroke="#d9c49a" strokeWidth=".6" />
    <path d="M12 7.6V8.4" stroke="#3a2a22" strokeWidth=".8" />
    <path d="M3.4 16.4C5 19.6 8.4 20.6 12 20.6C15.6 20.6 19 19.6 20.6 16.4C18.6 17.4 16.8 17.2 15.6 16.6C14.6 17.8 13.2 17.8 12 17C10.8 17.8 9.4 17.8 8.4 16.6C7.2 17.2 5.4 17.4 3.4 16.4Z" fill="#c79a45" />
    <path d="M9.4 20.6H14.6L15.4 23H8.6Z" fill="#a8823a" />
  </svg>
}

/** Angkor Wat: one lotus-bud tower in warm sandstone, its tiers picked out, on a small base. */
export function TempleTowerMark({ className = '' }: MarkProps) {
  return <svg {...svgProps} className={cls(className)}>
    <path d="M7 23H17V20H7ZM8.4 20H15.6V16H8.4Z" fill="#8a7055" />
    <path d="M8.4 16C8 11.6 9.4 6.6 12 1.4C14.6 6.6 16 11.6 15.6 16Z" fill="#c9a24e" />
    <path d="M8.2 13.4H15.8M8.6 10.6H15.4M9.4 7.8H14.6M10.4 5H13.6" stroke="#8f6a24" strokeWidth=".8" />
    <path d="M10.6 20V18Q12 16.6 13.4 18V20Z" fill="#4a3324" />
    <path d="M9.4 15.6C9.2 12 10.2 8 12 4" fill="none" stroke="#f0d99a" strokeWidth=".8" opacity=".8" />
  </svg>
}
