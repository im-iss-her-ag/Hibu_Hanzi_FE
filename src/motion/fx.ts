// Imperative effects on top of the page. Each one is optional decoration: it no-ops under "reduce motion", cleans up
// after itself, and never blocks input or changes layout.
import { flushSync } from 'react-dom'
import { prefersReducedMotion } from '../hooks/useSwipe'

export type Spot = Element | { x: number; y: number }

let layer: HTMLDivElement | null = null
export function getLayer(): HTMLDivElement {
  if (!layer) {
    layer = document.createElement('div')
    layer.className = 'fx-layer'
    layer.setAttribute('aria-hidden', 'true')
  }
  if (!layer.isConnected) document.body.append(layer)
  return layer
}

function centre(spot: Spot): { x: number; y: number } {
  if (!(spot instanceof Element)) return spot
  const r = spot.getBoundingClientRect()
  return { x: r.left + r.width / 2, y: r.top + r.height / 2 }
}

export const skip = () => typeof document === 'undefined' || document.hidden || prefersReducedMotion() || !('animate' in Element.prototype)

/** Remove the node when its animation ends, however it ends. */
export const cleanUp = (node: Element, a: Animation) => {
  a.finished.then(() => node.remove(), () => node.remove())
}

const INKS = ['var(--seal)', 'var(--ink)', 'var(--tone-1)', 'var(--tone-2)', 'var(--tone-3)', 'var(--tone-4)']

/** A splash of ink drops from a point: the app's confetti. `count` 6 for one right answer, 18-24 for finishing. */
export function inkBurst(spot: Spot, { count = 8, spread = 90, colors = INKS }: { count?: number; spread?: number; colors?: string[] } = {}): void {
  if (skip()) return
  const { x, y } = centre(spot)
  const host = getLayer()
  for (let i = 0; i < Math.min(count, 28); i++) {
    const d = document.createElement('span')
    d.className = 'fx-drop'
    const size = 5 + Math.random() * 8
    const angle = (i / count) * Math.PI * 2 + (Math.random() - 0.5) * 0.7
    const far = spread * (0.55 + Math.random() * 0.75)
    const dx = Math.cos(angle) * far
    const dy = Math.sin(angle) * far - spread * 0.25
    d.style.cssText = `width:${size}px;height:${size * 1.25}px;background:${colors[i % colors.length]}`
    host.append(d)
    const at = (tx: number, ty: number, s: number) => `translate(${x - size / 2 + tx}px, ${y - size / 2 + ty}px) rotate(${angle + Math.PI / 2}rad) scale(${s})`
    cleanUp(
      d,
      d.animate(
        [
          { transform: at(0, 0, 0.3), opacity: 1 },
          { transform: at(dx * 0.85, dy * 0.85, 1), opacity: 1, offset: 0.45, easing: 'cubic-bezier(.4,0,1,1)' },
          { transform: at(dx, dy + spread * 0.7, 0.55), opacity: 0 },
        ],
        { duration: 620 + Math.random() * 320, easing: 'cubic-bezier(.1,.8,.3,1)', fill: 'both' },
      ),
    )
  }
}

/** A character travels in an arc from one element to another (a studied card into the review tab). */
export function flyGlyph(text: string, from: Spot, to: Spot, { size = 40, onLand }: { size?: number; onLand?: () => void } = {}): void {
  if (skip()) {
    onLand?.()
    return
  }
  const a = centre(from)
  const b = centre(to)
  const el = document.createElement('span')
  el.className = 'fx-fly'
  el.lang = 'zh'
  el.textContent = text
  el.style.fontSize = `${size}px`
  getLayer().append(el)
  const w = (size * Array.from(text).length) / 2
  const at = (px: number, py: number, s: number) => `translate(${px - w}px, ${py - size / 2}px) scale(${s})`
  const anim = el.animate(
    [
      { transform: at(a.x, a.y, 1), opacity: 1 },
      { transform: at((a.x + b.x) / 2, Math.min(a.y, b.y) - 40, 0.8), opacity: 1, offset: 0.5 },
      { transform: at(b.x, b.y, 0.35), opacity: 0.2 },
    ],
    { duration: 520, easing: 'cubic-bezier(.4,0,.3,1)', fill: 'both' },
  )
  cleanUp(el, anim)
  anim.finished.then(() => onLand?.(), () => {})
}

/**
 * FLIP: measure the children, let `change` move them, then slide each from where it was.
 * `change` runs synchronously (React updates inside it are flushed). Children need a stable data-flip key.
 */
export function flipChildren(host: Element | null, change: () => void, duration = 260): void {
  if (!host || skip()) {
    change()
    return
  }
  const items = () => [...host.querySelectorAll<HTMLElement>('[data-flip]')]
  const before = new Map(items().map((n) => [n.dataset.flip!, n.getBoundingClientRect()]))
  flushSync(change)
  for (const n of items()) {
    const old = before.get(n.dataset.flip!)
    if (!old) continue
    const now = n.getBoundingClientRect()
    const dx = old.left - now.left
    const dy = old.top - now.top
    if (Math.abs(dx) + Math.abs(dy) < 1) continue
    n.animate([{ transform: `translate(${dx}px, ${dy}px)` }, { transform: 'none' }], { duration, easing: 'cubic-bezier(.16,1,.3,1)' })
  }
}

/**
 * Opening a character from a small cell: a copy of the glyph grows from the cell into the big box, so the eye never
 * loses it. `change` runs synchronously and must bring the big glyph (`target`) on screen. A copy, not the View
 * Transitions API: that one swallows every tap until it ends. Returns whether the glyph is flying.
 */
export function morphGlyph(from: HTMLElement | null, target: string, change: () => void): boolean {
  if (!from || skip()) {
    change()
    return false
  }
  const a = centre(from)
  const small = parseFloat(getComputedStyle(from).fontSize)
  flushSync(change)
  const hero = document.querySelector<HTMLElement>(target)
  const cs = hero && getComputedStyle(hero)
  if (!hero || !cs || cs.display === 'none') return false
  const b = centre(hero)
  const big = parseFloat(cs.fontSize)
  const el = document.createElement('span')
  el.className = 'fx-fly'
  el.lang = 'zh'
  el.textContent = hero.textContent
  el.style.cssText = `font-size:${big}px;font-family:${cs.fontFamily};color:${cs.color}`
  getLayer().replaceChildren(el) // a second pick takes over from a glyph still in the air
  const at = (p: { x: number; y: number }, s: number) => `translate(${p.x - big / 2}px, ${p.y - big / 2}px) scale(${s})`
  const timing = { duration: 300, easing: 'cubic-bezier(.2,.9,.25,1)' }
  cleanUp(el, el.animate([{ transform: at(a, small / big) }, { transform: at(b, 1) }], timing))
  hero.animate([{ opacity: 0 }, { opacity: 0 }], timing)
  return true
}
