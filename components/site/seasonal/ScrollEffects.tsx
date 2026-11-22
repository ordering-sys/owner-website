'use client'

import { useEffect } from 'react'

/*
 * Scroll activity shared by every seasonal template, in both scroll directions.
 * Styles live in app/seasonal.css; templates opt in with attributes:
 *
 * 1. [data-reveal]: fades and rises in as it enters the screen ([data-shown]) and
 *    resets once fully off screen, so scrolling back replays it. Content is only
 *    hidden after this script has measured the page and set [data-reveal-ready] on
 *    <html>; with no script, or with reduced motion, everything stays visible.
 * 2. [data-scroll-scene]: gets [data-lit] while on screen and a --p scroll progress
 *    (0 → 1) that the template's CSS can use for layered parallax (e.g. the Christmas
 *    village switches on its lights and moves its layers).
 *
 * One IntersectionObserver, one passive scroll listener throttled to a frame, and a
 * MutationObserver so content added by client navigation is picked up. All of it is
 * torn down on unmount (for example when the restaurant switches template).
 */

const READY = 'revealReady' // → data-reveal-ready on <html>
const WATCHED = 'data-motion-watched'
const TARGETS = `[data-reveal]:not([${WATCHED}]), [data-scroll-scene]:not([${WATCHED}])`

export function SeasonalScrollEffects() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const root = document.documentElement
    const scenes = new Set<Element>()
    let frame = 0

    const inView = (element: Element) => {
      const rect = element.getBoundingClientRect()
      return rect.bottom > 0 && rect.top < window.innerHeight
    }

    const updateScenes = () => {
      frame = 0
      const height = window.innerHeight
      // On a short page a scene may never rise far; reaching the bottom of the page counts as settled.
      const atBottom = window.scrollY + height >= root.scrollHeight - 2
      for (const scene of scenes) {
        const rect = scene.getBoundingClientRect()
        // 0 when the scene's top touches the bottom of the screen, 1 once it has risen 60% of the screen.
        const progress = atBottom ? 1 : Math.min(1, Math.max(0, (height - rect.top) / (height * 0.6)))
        ;(scene as HTMLElement | SVGElement).style.setProperty('--p', progress.toFixed(3))
      }
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(updateScenes) }

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (target.hasAttribute('data-scroll-scene')) {
          target.toggleAttribute('data-lit', isIntersecting)
          if (isIntersecting) scenes.add(target)
          else scenes.delete(target)
        } else {
          target.toggleAttribute('data-shown', isIntersecting)
        }
      }
      onScroll()
    }, { rootMargin: '0px 0px -8% 0px' })

    const watch = () => {
      for (const element of document.querySelectorAll(TARGETS)) {
        element.setAttribute(WATCHED, '')
        // Anything already on screen starts shown, so nothing blinks out on load.
        if (element.hasAttribute('data-reveal') && inView(element)) element.setAttribute('data-shown', '')
        observer.observe(element)
      }
    }

    watch()
    root.dataset[READY] = ''

    let pending = 0
    const mutations = new MutationObserver(() => {
      if (!pending) pending = requestAnimationFrame(() => { pending = 0; watch() })
    })
    mutations.observe(document.body, { childList: true, subtree: true })
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })

    return () => {
      observer.disconnect()
      mutations.disconnect()
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      cancelAnimationFrame(frame)
      cancelAnimationFrame(pending)
      delete root.dataset[READY]
      for (const element of document.querySelectorAll(`[${WATCHED}]`)) {
        element.removeAttribute(WATCHED)
        element.removeAttribute('data-shown')
        element.removeAttribute('data-lit')
        ;(element as HTMLElement | SVGElement).style.removeProperty('--p')
      }
    }
  }, [])
  return null
}
