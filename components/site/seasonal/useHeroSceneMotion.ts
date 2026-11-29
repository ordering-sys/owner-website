'use client'

import { useEffect, type RefObject } from 'react'
import { useFinePointerMotion } from '@/components/site/seasonal/useFinePointerMotion'

/**
 * Shared behaviour for a decorative hero scene:
 * - sets [data-paused] while the scene is off screen, so CSS can pause its animations;
 * - on mouse devices (and only without reduced motion), writes --mx / --my (-1 … 1)
 *   once per frame so depth layers can drift with the pointer.
 * Everything is cleaned up on unmount.
 */
export function useHeroSceneMotion(sceneRef: RefObject<HTMLElement | null>) {
  const parallax = useFinePointerMotion()

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene || typeof IntersectionObserver === 'undefined') return
    const observer = new IntersectionObserver(([entry]) => scene.toggleAttribute('data-paused', !entry.isIntersecting))
    observer.observe(scene)
    return () => observer.disconnect()
  }, [sceneRef])

  useEffect(() => {
    const scene = sceneRef.current
    if (!scene || !parallax) return
    let frame = 0
    let x = 0
    let y = 0
    const onPointerMove = (event: PointerEvent) => {
      x = (event.clientX / window.innerWidth) * 2 - 1
      y = (event.clientY / window.innerHeight) * 2 - 1
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        scene.style.setProperty('--mx', x.toFixed(3))
        scene.style.setProperty('--my', y.toFixed(3))
      })
    }
    window.addEventListener('pointermove', onPointerMove, { passive: true })
    return () => {
      window.removeEventListener('pointermove', onPointerMove)
      cancelAnimationFrame(frame)
      scene.style.removeProperty('--mx')
      scene.style.removeProperty('--my')
    }
  }, [parallax, sceneRef])
}
