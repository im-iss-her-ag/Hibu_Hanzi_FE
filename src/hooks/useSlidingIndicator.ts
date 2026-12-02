import { useLayoutEffect, type RefObject } from 'react'

const ACTIVE = '[aria-pressed=true],[aria-selected=true],[aria-current=page],.is-active'

/**
 * Publishes the active child's x offset and width as --ind-x / --ind-w (px) on the container, for the
 * `.slide-ind` CSS helper (motion.css). `.ind-ready` is added after the first measurement is painted
 * so nothing animates on first render.
 */
export function useSlidingIndicator(containerRef: RefObject<HTMLElement | null>, activeKey: unknown): void {
  useLayoutEffect(() => {
    const box = containerRef.current
    if (!box) return
    const measure = () => {
      const el = box.querySelector<HTMLElement>(ACTIVE)
      if (!el) { box.style.setProperty('--ind-w', '0px'); return }
      box.style.setProperty('--ind-x', `${el.offsetLeft}px`)
      box.style.setProperty('--ind-w', `${el.offsetWidth}px`)
    }
    measure()
    let raf = requestAnimationFrame(() => { raf = requestAnimationFrame(() => box.classList.add('ind-ready')) })
    const ro = typeof ResizeObserver !== 'undefined' ? new ResizeObserver(measure) : null
    ro?.observe(box)
    box.querySelectorAll('*').forEach((c) => { if (c.parentElement === box) ro?.observe(c) })
    let alive = true
    document.fonts?.ready.then(() => { if (alive) measure() }).catch(() => {})
    return () => { alive = false; cancelAnimationFrame(raf); ro?.disconnect() }
  }, [containerRef, activeKey])
}
