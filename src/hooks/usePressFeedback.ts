// Document-level press feedback: marks the pressed control with [data-pressed] so CSS can scale it
// (motion.css), even for a tap shorter than one frame. Passive listeners only: never preventDefault,
// never capture pointers, so hooks/useSwipe.ts keeps working.

const SELECTOR = 'button,[role=button],a[href],.tappable'
const MIN_VISIBLE_MS = 100
const MOVE_CANCEL_PX = 10

let installed = false
let lastInteraction: { el: HTMLElement; t: number } | null = null

const closestButton = (target: EventTarget | null): HTMLElement | null =>
  target instanceof Element ? (target.closest(SELECTOR) as HTMLElement | null) : null

/** The control the user most recently pressed (pointer or Enter/Space), if within maxAgeMs. */
export function getRecentTrigger(maxAgeMs = 1000): HTMLElement | null {
  if (!lastInteraction) return null
  if (performance.now() - lastInteraction.t > maxAgeMs) return null
  return lastInteraction.el.isConnected ? lastInteraction.el : null
}

export function installPressFeedback(): void {
  if (installed || typeof document === 'undefined') return
  installed = true

  let pressed: HTMLElement | null = null
  let downAt = 0
  let startX = 0
  let startY = 0

  const clear = () => {
    const el = pressed
    if (!el) return
    pressed = null
    const wait = Math.max(0, MIN_VISIBLE_MS - (performance.now() - downAt))
    if (wait === 0) el.removeAttribute('data-pressed')
    // Not cancelled by the next press: a second button tapped within MIN_VISIBLE_MS used to leave this one
    // stuck looking pressed. Only a new press of the SAME element keeps the mark.
    else window.setTimeout(() => { if (pressed !== el) el.removeAttribute('data-pressed') }, wait)
  }

  document.addEventListener('pointerdown', (e) => {
    const el = closestButton(e.target)
    if (el) lastInteraction = { el, t: performance.now() }
    if (pressed) { pressed.removeAttribute('data-pressed'); pressed = null }
    if (!el || (el as HTMLButtonElement).disabled || el.getAttribute('aria-disabled') === 'true') return
    pressed = el
    downAt = performance.now()
    startX = e.clientX
    startY = e.clientY
    el.setAttribute('data-pressed', '')
  }, { passive: true })

  document.addEventListener('pointermove', (e) => {
    if (pressed && Math.hypot(e.clientX - startX, e.clientY - startY) > MOVE_CANCEL_PX) clear()
  }, { passive: true })
  document.addEventListener('pointerup', clear, { passive: true })
  document.addEventListener('pointercancel', clear, { passive: true })

  document.addEventListener('keydown', (e) => {
    if (e.key !== 'Enter' && e.key !== ' ') return
    const el = closestButton(e.target)
    if (el) lastInteraction = { el, t: performance.now() }
  }, { passive: true })
}
