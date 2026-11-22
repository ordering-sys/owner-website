'use client'

import { useEffect } from 'react'

/*
 * Scroll activity for the Christmas template, in both scroll directions:
 *
 * 1. Reveal: elements marked [data-xmas-reveal] fade and rise in as they enter the
 *    screen ([data-shown]) and reset once they are fully off screen, so scrolling
 *    back replays them. Content is only hidden after this script has measured the
 *    page and set [data-xmas-reveal-ready] on <html>; with no script, or with
 *    reduced motion, everything stays visible.
 * 2. Village: each .xmas-village gets [data-lit] while on screen (windows and lamps
 *    switch on, the sleigh flies) and a --p scroll progress (0 → 1) that CSS uses
 *    for layered parallax.
 *
 * One IntersectionObserver, one passive scroll listener throttled to a frame, and a
 * MutationObserver so content added by client navigation is picked up. All of it is
 * torn down on unmount (for example when the restaurant switches template).
 */

const READY = 'xmasRevealReady'

export function ChristmasScrollFx() {
  useEffect(() => {
    if (typeof IntersectionObserver === 'undefined') return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const root = document.documentElement
    const villages = new Set<HTMLElement | SVGElement>()
    let frame = 0

    const inView = (element: Element) => {
      const rect = element.getBoundingClientRect()
      return rect.bottom > 0 && rect.top < window.innerHeight
    }

    const updateVillages = () => {
      frame = 0
      const height = window.innerHeight
      // On a short page the village may never rise far; reaching the bottom of the page counts as settled.
      const atBottom = window.scrollY + height >= document.documentElement.scrollHeight - 2
      for (const village of villages) {
        const rect = village.getBoundingClientRect()
        // 0 when the village's top touches the bottom of the screen, 1 once it has risen 60% of the screen.
        const progress = atBottom ? 1 : Math.min(1, Math.max(0, (height - rect.top) / (height * 0.6)))
        village.style.setProperty('--p', progress.toFixed(3))
      }
    }
    const onScroll = () => { if (!frame) frame = requestAnimationFrame(updateVillages) }

    const observer = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (target.classList.contains('xmas-village')) {
          target.toggleAttribute('data-lit', isIntersecting)
          if (isIntersecting) villages.add(target as SVGElement)
          else villages.delete(target as SVGElement)
        } else {
          target.toggleAttribute('data-shown', isIntersecting)
        }
      }
      onScroll()
    }, { rootMargin: '0px 0px -8% 0px' })

    const watch = () => {
      for (const element of document.querySelectorAll('[data-xmas-reveal]:not([data-xmas-watched]), .xmas-village:not([data-xmas-watched])')) {
        element.setAttribute('data-xmas-watched', '')
        // Anything already on screen starts shown, so nothing blinks out on load.
        if (!element.classList.contains('xmas-village') && inView(element)) element.setAttribute('data-shown', '')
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
      for (const element of document.querySelectorAll('[data-xmas-watched]')) {
        element.removeAttribute('data-xmas-watched')
        element.removeAttribute('data-shown')
        element.removeAttribute('data-lit')
        ;(element as HTMLElement).style?.removeProperty('--p')
      }
    }
  }, [])
  return null
}
