import { useId, type CSSProperties } from 'react'

/*
 * 3D ornaments shared by seasonal templates (glass baubles, an extruded star, gift cubes, glints),
 * built from CSS shading and 3D transforms — no images, no icon library. Styles: app/seasonal.css.
 * Sizes come in through CSS variables so the same piece works in the hero, a card or the logo.
 * All pieces are decorative; the caller wraps them in an aria-hidden container.
 */

export type OrbColor = 'berry' | 'gold' | 'pine' | 'silver' | 'violet' | 'rose'

type Hanging = { length?: string; size: string; swing?: number; delay?: number; className?: string; style?: CSSProperties }

function hangingStyle({ length = '0px', size, swing = 5, delay = 0, style }: Hanging): CSSProperties {
  return { ...style, '--len': length, '--size': size, '--swing': `${swing}s`, '--swing-delay': `${delay}s` } as CSSProperties
}

/** A glossy glass bauble with a metal cap, hanging on a thread and swinging gently. */
export function HangingOrb({ color, ...hanging }: Hanging & { color: OrbColor }) {
  return <span className={`orn-pendulum ${hanging.className ?? ''}`} style={hangingStyle(hanging)}>
    <span className="orn-thread" />
    <span className="orn-cap" />
    <span className={`orn-orb orn-orb-${color}`}><span className="orn-orb-band" /></span>
  </span>
}

/** Five stacked star faces spread along Z, so the star shows real thickness as it turns. */
export function HangingStar3D(hanging: Hanging) {
  const id = useId().replace(/[^a-zA-Z0-9_-]/g, '')
  return <span className={`orn-pendulum orn-pendulum-star ${hanging.className ?? ''}`} style={hangingStyle(hanging)}>
    <span className="orn-thread" />
    <span className="orn-star3d">
      {[0, 1, 2, 3, 4].map(layer => {
        const face = layer === 0 || layer === 4
        return <svg key={layer} viewBox="0 0 48 48" className="orn-star3d-face" style={{ '--layer': layer } as CSSProperties} focusable="false">
          {face && <defs><linearGradient id={`${id}-${layer}`} x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#fff3c9" /><stop offset=".45" stopColor="#f2c97a" /><stop offset="1" stopColor="#b9862f" /></linearGradient></defs>}
          <path d="M24 3L29.6 17.2L44.8 18.3L33.2 28.1L36.9 43L24 35L11.1 43L14.8 28.1L3.2 18.3L18.4 17.2Z" fill={face ? `url(#${id}-${layer})` : '#9a6d1f'} />
        </svg>
      })}
    </span>
  </span>
}

/** A wrapped present as a real CSS cube that turns slowly, with a standing bow. */
export function Gift3D({ size, color, ribbon, turn = 18, delay = 0, className = '' }: { size: string; color: OrbColor; ribbon: 'gold' | 'snow' | 'violet'; turn?: number; delay?: number; className?: string }) {
  const style = { '--s': size, '--turn': `${turn}s`, '--turn-delay': `${delay}s` } as CSSProperties
  return <span className={`orn-gift orn-gift-${color} orn-ribbon-${ribbon} ${className}`} style={style}>
    <span className="orn-gift-cube">
      {['front', 'back', 'right', 'left', 'top', 'bottom'].map(side => <span key={side} className={`orn-gift-face is-${side}`} />)}
      <span className="orn-gift-bow" />
    </span>
    <span className="orn-gift-shadow" />
  </span>
}

/** Four-point glint that twinkles in place. */
export function Sparkle({ style }: { style: CSSProperties }) {
  return <svg viewBox="0 0 24 24" className="orn-sparkle" style={style} focusable="false">
    <path d="M12 0C12.9 7.4 16.6 11.1 24 12C16.6 12.9 12.9 16.6 12 24C11.1 16.6 7.4 12.9 0 12C7.4 11.1 11.1 7.4 12 0Z" fill="currentColor" />
  </svg>
}
