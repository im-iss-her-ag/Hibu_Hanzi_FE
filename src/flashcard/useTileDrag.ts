// Dragging a sentence tile: a floating copy follows the pointer while the real tile holds its place in whichever
// row it would land in. Taps stay taps (6px threshold).
import { useEffect, useRef, useState, type MouseEvent as ReactMouseEvent, type PointerEvent as ReactPointerEvent, type RefObject } from 'react'
import { flipChildren } from '../motion/fx'
import { prefersReducedMotion } from '../hooks/useSwipe'
import { dropIndex } from './reorder'

const THRESHOLD = 6
const LIFT = 1.05
/** How far outside the answer row a tile still counts as over it. */
const REACH = 16

interface Options<T> {
  root: RefObject<HTMLElement | null>
  placed: T[]
  setPlaced: (next: T[]) => void
  enabled: boolean
}

export function useTileDrag<T extends { id: string }>({ root, placed, setPlaced, enabled }: Options<T>) {
  const [dragId, setDragId] = useState<string | null>(null)
  const live = useRef(placed)
  live.current = placed
  const commit = useRef(setPlaced)
  commit.current = setPlaced
  const release = useRef<(() => void) | null>(null)
  const dragged = useRef(false)

  useEffect(() => () => release.current?.(), [])

  const onPointerDown = (e: ReactPointerEvent<HTMLElement>, tile: T) => {
    dragged.current = false
    if (!enabled || !e.isPrimary || (e.pointerType === 'mouse' && e.button !== 0)) return
    release.current?.()
    const source = e.currentTarget
    const pointer = e.pointerId
    const x0 = e.clientX
    const y0 = e.clientY
    const origin = source.getBoundingClientRect()
    const before = live.current
    let copy: HTMLElement | null = null

    const place = (next: T[]) => {
      if (next.length === live.current.length && next.every((t, i) => t === live.current[i])) return
      live.current = next
      flipChildren(root.current, () => commit.current(next), 180)
    }

    const move = (ev: PointerEvent) => {
      if (ev.pointerId !== pointer) return
      const dx = ev.clientX - x0
      const dy = ev.clientY - y0
      if (!copy) {
        if (Math.hypot(dx, dy) < THRESHOLD) return
        dragged.current = true
        copy = source.cloneNode(true) as HTMLElement
        copy.classList.remove('is-hole')
        copy.classList.add('fc-float')
        copy.removeAttribute('data-tile')
        copy.removeAttribute('data-flip')
        copy.setAttribute('aria-hidden', 'true')
        Object.assign(copy.style, { left: `${origin.left}px`, top: `${origin.top}px`, width: `${origin.width}px`, height: `${origin.height}px` })
        document.body.append(copy)
        setDragId(tile.id)
      }
      ev.preventDefault()
      copy.style.transform = `translate(${dx}px, ${dy}px) scale(${LIFT})`

      const row = root.current?.querySelector<HTMLElement>('.fc-answer-row')
      if (!row) return
      const zone = row.getBoundingClientRect()
      const over = ev.clientX >= zone.left - REACH && ev.clientX <= zone.right + REACH && ev.clientY >= zone.top - REACH && ev.clientY <= zone.bottom + REACH
      const others = live.current.filter((t) => t.id !== tile.id)
      if (!over) {
        place(others)
        return
      }
      // Layout boxes, not the on-screen ones: a tile still sliding to its place must not move the target.
      const base = row.offsetParent?.getBoundingClientRect() ?? { left: 0, top: 0 }
      const boxes = others.map((t) => {
        const el = row.querySelector<HTMLElement>(`[data-tile="${t.id}"]`)!
        return { left: base.left + el.offsetLeft, top: base.top + el.offsetTop, width: el.offsetWidth, height: el.offsetHeight }
      })
      const at = dropIndex(boxes, live.current.findIndex((t) => t.id === tile.id), ev.clientX, ev.clientY)
      place([...others.slice(0, at), tile, ...others.slice(at)])
    }

    const stop = () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerup', up)
      window.removeEventListener('pointercancel', cancel)
      release.current = null
      copy?.remove()
    }

    const up = (ev: PointerEvent) => {
      if (ev.pointerId !== pointer) return
      const floating = copy
      copy = null
      stop()
      if (!floating) return
      const target = root.current?.querySelector<HTMLElement>(`[data-tile="${tile.id}"]`)
      const settle = () => {
        floating.remove()
        setDragId((id) => (id === tile.id ? null : id))
      }
      if (!target || prefersReducedMotion()) { settle(); return }
      const to = target.getBoundingClientRect()
      floating
        .animate(
          [{ transform: floating.style.transform }, { transform: `translate(${to.left - origin.left}px, ${to.top - origin.top}px) scale(1)` }],
          { duration: 160, easing: 'cubic-bezier(.16,1,.3,1)', fill: 'forwards' },
        )
        .finished.then(settle, settle)
    }

    const cancel = (ev: PointerEvent) => {
      if (ev.pointerId !== pointer) return
      stop()
      place(before)
      setDragId(null)
    }

    window.addEventListener('pointermove', move, { passive: false })
    window.addEventListener('pointerup', up)
    window.addEventListener('pointercancel', cancel)
    release.current = stop
  }

  /** The click that ends a drag is not a tap on the tile. Keyboard clicks (detail 0) always count. */
  const wasDrag = (e: ReactMouseEvent) => dragged.current && e.detail > 0

  return { dragId, onPointerDown, wasDrag }
}
