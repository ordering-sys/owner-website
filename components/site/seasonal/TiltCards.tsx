'use client'

import { useEffect } from 'react'
import { useFinePointerMotion } from '@/components/site/seasonal/useFinePointerMotion'

/**
 * Shared by every seasonal template: one delegated listener that gives each `[data-tilt]`
 * card a soft 3D tilt and a light glare that follows the mouse (styles in app/seasonal.css).
 * Cheaper than a hook per card, and it writes CSS variables only, so React never
 * re-renders while the mouse moves.
 */
export function SeasonalTiltCards() {
  const enabled = useFinePointerMotion()

  useEffect(() => {
    if (!enabled) return
    let active: HTMLElement | null = null
    let frame = 0
    let pointerX = 0
    let pointerY = 0

    const release = (card: HTMLElement) => {
      card.removeAttribute('data-tilting')
      for (const name of ['--rx', '--ry', '--gx', '--gy']) card.style.removeProperty(name)
    }

    const paint = () => {
      frame = 0
      if (!active) return
      const box = active.getBoundingClientRect()
      const x = Math.min(Math.max((pointerX - box.left) / box.width, 0), 1)
      const y = Math.min(Math.max((pointerY - box.top) / box.height, 0), 1)
      active.style.setProperty('--rx', `${((0.5 - y) * 8).toFixed(2)}deg`)
      active.style.setProperty('--ry', `${((x - 0.5) * 10).toFixed(2)}deg`)
      active.style.setProperty('--gx', `${(x * 100).toFixed(1)}%`)
      active.style.setProperty('--gy', `${(y * 100).toFixed(1)}%`)
    }

    const onPointerMove = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse') return
      const target = event.target instanceof Element ? event.target : null
      const card = target?.closest<HTMLElement>('[data-tilt]') ?? null
      if (card !== active) {
        if (active) release(active)
        active = card
        active?.setAttribute('data-tilting', '')
      }
      if (!active) return
      pointerX = event.clientX
      pointerY = event.clientY
      if (!frame) frame = requestAnimationFrame(paint)
    }

    const onPointerLeavePage = () => {
      if (active) release(active)
      active = null
    }

    document.addEventListener('pointermove', onPointerMove, { passive: true })
    document.documentElement.addEventListener('pointerleave', onPointerLeavePage)
    return () => {
      document.removeEventListener('pointermove', onPointerMove)
      document.documentElement.removeEventListener('pointerleave', onPointerLeavePage)
      cancelAnimationFrame(frame)
      if (active) release(active)
    }
  }, [enabled])

  return null
}
