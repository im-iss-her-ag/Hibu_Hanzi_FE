// Finding the things Mực talks about on the page.

/** Laid out and not switched off. May still be scrolled out of view. */
function there(el: Element): boolean {
  const r = el.getBoundingClientRect()
  return r.width > 0 && r.height > 0 && r.right > 0 && r.left < window.innerWidth &&
    !el.closest('[inert], [hidden]') && getComputedStyle(el).visibility !== 'hidden'
}

/** The first element on screen, trying the selectors in order. */
export function find(selectors: readonly string[]): Element | null {
  for (const s of selectors) {
    for (const el of document.querySelectorAll(s)) if (there(el)) return el
  }
  return null
}

/** Can be pressed right where it is: enabled, fully in view and not under anything. */
export function usable(el: Element): boolean {
  if ((el as HTMLButtonElement).disabled || el.getAttribute('aria-disabled') === 'true') return false
  const r = el.getBoundingClientRect()
  if (r.top < 0 || r.bottom > window.innerHeight) return false
  const hit = document.elementFromPoint(r.left + r.width / 2, r.top + r.height / 2)
  return !!hit && (el === hit || el.contains(hit))
}

/** The pane that scrolls this element, if one has to. */
export function scrollerOf(el: Element): HTMLElement | null {
  for (let p = el.parentElement; p && p !== document.body; p = p.parentElement) {
    const o = getComputedStyle(p).overflowY
    if ((o === 'auto' || o === 'scroll') && p.scrollHeight > p.clientHeight + 1) return p
  }
  return null
}
