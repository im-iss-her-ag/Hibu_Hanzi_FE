import { useEffect, useRef, useState, type ReactNode } from 'react'

interface CollapseProps {
  open: boolean
  id?: string
  className?: string
  /** Mount children only while open (and until collapse finishes). */
  lazy?: boolean
  /**
   * Ease the height when the content grows or shrinks while already open (e.g. a lazy fetch resolving).
   * The 1fr row does not transition content changes by itself, so this pins an explicit height from the
   * old size, transitions it to the new size (200ms) and clears it.
   */
  animateResize?: boolean
  children: ReactNode
}

const RESIZE_MS = 200

/**
 * Height animation via grid-template-rows 0fr -> 1fr (iOS Safari 16+, Chrome 107+, FF 66+; older: instant).
 */
export function Collapse({ open, id, className, lazy, animateResize, children }: CollapseProps) {
  const [render, setRender] = useState(open || !lazy)
  const rootRef = useRef<HTMLDivElement>(null)
  const boxRef = useRef<HTMLDivElement>(null)
  const openedAt = useRef(0)
  const openRef = useRef(open)
  openRef.current = open
  useEffect(() => {
    if (open) { openedAt.current = performance.now(); setRender(true); return }
    if (!lazy) return
    const t = window.setTimeout(() => setRender(false), 260)
    return () => window.clearTimeout(t)
  }, [open, lazy])

  useEffect(() => {
    if (!animateResize || typeof ResizeObserver === 'undefined') return
    const root = rootRef.current
    const box = boxRef.current
    if (!root || !box) return
    let last = box.offsetHeight
    let timer = 0
    let animating = false
    const clear = () => {
      window.clearTimeout(timer)
      animating = false
      root.style.height = ''
      root.style.transition = ''
    }
    const ro = new ResizeObserver(() => {
      const h = box.offsetHeight
      const prev = last
      last = h
      if (!openRef.current || performance.now() - openedAt.current < 300) return // the 0fr->1fr transition owns this
      if (Math.abs(h - prev) < 2 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
      const from = animating ? root.getBoundingClientRect().height : prev
      window.clearTimeout(timer)
      root.style.transition = 'none'
      root.style.height = `${from}px`
      void root.offsetHeight
      root.style.transition = `height ${RESIZE_MS}ms var(--ease-enter)`
      root.style.height = `${h}px`
      animating = true
      timer = window.setTimeout(clear, RESIZE_MS + 40)
    })
    ro.observe(box)
    return () => { ro.disconnect(); clear() }
  }, [animateResize])

  const body = render ? children : null
  return (
    <div ref={rootRef} id={id} className={`cx${className ? ' ' + className : ''}`} data-open={open ? '' : undefined} inert={!open || undefined}>
      <div className="cx-in">{animateResize ? <div ref={boxRef}>{body}</div> : body}</div>
    </div>
  )
}
