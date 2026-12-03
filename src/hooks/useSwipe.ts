import { useCallback, useEffect, useRef, useState } from 'react'
import type { PointerEvent as ReactPointerEvent } from 'react'

export type SwipeDir = 'left' | 'right' | 'up' | 'down'

export interface UseSwipeOptions {
  /** 'x' = horizontal only (vertical page scroll stays native), 'y' = vertical only. */
  axis?: 'x' | 'y'
  /** Distance in px that commits the swipe on release. */
  threshold?: number
  /** Velocity in px/ms that commits the swipe even below threshold (min 24px travel). */
  velocity?: number
  /** When false the hook does nothing. Use for Write mode, animations, modals. */
  enabled?: boolean
  /** Called when a swipe is committed. */
  onSwipe: (dir: SwipeDir) => void
  /** Extra selector of regions that must not start a swipe. */
  ignoreSelector?: string
  /**
   * Pointer types allowed to start a swipe (default: all). Pass ['mouse'] to disable touch/pen swipes
   * so the browser keeps native scrolling for fingers.
   */
  pointerTypes?: ReadonlyArray<'mouse' | 'pen' | 'touch'>
}

export interface SwipeState {
  /** Current drag offset along the axis (px). 0 when idle. */
  offset: number
  dragging: boolean
}

const DEFAULT_IGNORE =
  'button, a, input, textarea, select, canvas, [role="dialog"], [contenteditable="true"], [data-no-swipe]'

export function prefersReducedMotion(): boolean {
  return typeof window !== 'undefined' && !!window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
}

function insideScrollable(el: HTMLElement | null, stop: HTMLElement, axis: 'x' | 'y'): boolean {
  for (let n = el; n && n !== stop; n = n.parentElement) {
    const cs = getComputedStyle(n)
    const ov = axis === 'x' ? cs.overflowX : cs.overflowY
    if ((ov === 'auto' || ov === 'scroll') &&
        (axis === 'x' ? n.scrollWidth > n.clientWidth + 1 : n.scrollHeight > n.clientHeight + 1)) return true
  }
  return false
}

/**
 * Pointer-event swipe. Spread `bind` onto the element. The element should have
 * `touch-action: pan-y` (axis x) or `pan-x` (axis y) so the other axis scrolls natively.
 * Axis is locked after ~10px: if the movement is mostly on the other axis the gesture is dropped.
 */
export function useSwipe({
  axis = 'x', threshold = 70, velocity = 0.45, enabled = true, onSwipe, ignoreSelector,
  pointerTypes = ['mouse', 'pen', 'touch'],
}: UseSwipeOptions) {
  const [state, setState] = useState<SwipeState>({ offset: 0, dragging: false })
  const g = useRef<{ id: number; x: number; y: number; t: number; lock: 'yes' | 'no' | null; lastX: number; lastY: number; lastT: number } | null>(null)
  const cb = useRef(onSwipe)
  useEffect(() => { cb.current = onSwipe }, [onSwipe])

  useEffect(() => {
    if (!enabled) { g.current = null; setState({ offset: 0, dragging: false }) }
  }, [enabled])

  const end = useCallback((e: ReactPointerEvent<HTMLElement>, cancel: boolean) => {
    const s = g.current
    if (!s || s.id !== e.pointerId) return
    g.current = null
    setState({ offset: 0, dragging: false })
    if (cancel || s.lock !== 'yes') return
    const d = axis === 'x' ? e.clientX - s.x : e.clientY - s.y
    const dt = Math.max(1, e.timeStamp - s.lastT)
    const v = (axis === 'x' ? e.clientX - s.lastX : e.clientY - s.lastY) / dt
    const fast = Math.abs(v) >= velocity && Math.abs(d) >= 24 && Math.sign(v) === Math.sign(d)
    if (Math.abs(d) >= threshold || fast) {
      cb.current(axis === 'x' ? (d < 0 ? 'left' : 'right') : (d < 0 ? 'up' : 'down'))
    }
  }, [axis, threshold, velocity])

  const bind = {
    onPointerDown: (e: ReactPointerEvent<HTMLElement>) => {
      if (!enabled || !e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return
      if (!(pointerTypes as ReadonlyArray<string>).includes(e.pointerType)) return
      const t = e.target as HTMLElement
      // Only descendants of the bound element veto a swipe: an ancestor [role=dialog] (swipe card inside a modal) must not.
      const veto = (sel: string) => { const h = t.closest(sel); return !!h && e.currentTarget.contains(h) }
      if (veto(DEFAULT_IGNORE) || (ignoreSelector && veto(ignoreSelector))) return
      if (insideScrollable(t, e.currentTarget, axis)) return
      g.current = { id: e.pointerId, x: e.clientX, y: e.clientY, t: e.timeStamp, lock: null, lastX: e.clientX, lastY: e.clientY, lastT: e.timeStamp }
    },
    onPointerMove: (e: ReactPointerEvent<HTMLElement>) => {
      const s = g.current
      if (!s || s.id !== e.pointerId) return
      const dx = e.clientX - s.x, dy = e.clientY - s.y
      if (s.lock === null) {
        if (Math.hypot(dx, dy) < 10) return
        const along = axis === 'x' ? Math.abs(dx) : Math.abs(dy)
        const across = axis === 'x' ? Math.abs(dy) : Math.abs(dx)
        if (along < across * 1.2) { g.current = null; return }
        s.lock = 'yes'
        try { e.currentTarget.setPointerCapture(e.pointerId) } catch { /* ignore */ }
      }
      // keep a short velocity window
      if (e.timeStamp - s.lastT > 40) { s.lastX = e.clientX; s.lastY = e.clientY; s.lastT = e.timeStamp }
      setState({ offset: axis === 'x' ? dx : dy, dragging: true })
    },
    onPointerUp: (e: ReactPointerEvent<HTMLElement>) => end(e, false),
    onPointerCancel: (e: ReactPointerEvent<HTMLElement>) => end(e, true),
  }

  return { bind, ...state }
}
