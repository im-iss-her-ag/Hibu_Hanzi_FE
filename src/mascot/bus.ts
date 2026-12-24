// The app tells Mực what just happened. Fire and forget: nothing in the app depends on anybody listening.

export type Where = 'learn' | 'review' | 'quiz' | 'flash'
export type MucEvent =
  | { type: 'answer'; where: Where; right: boolean }
  /** A session ended with this many right answers. */
  | { type: 'session'; where: Where; right: number; total: number }
  /** Another character was opened with the previous / next / random buttons (or keys). */
  | { type: 'browse'; how: 'step' | 'random' }
  /** Written out to the last stroke; sound-alikes opened; parts looked at; `n` example sentences of a word read. */
  | { type: 'did'; what: 'write' | 'homo' | 'parts' | 'read'; at: string; n?: number }
  /** Thrown against an edge of the screen; or put down at the very bottom, gently. */
  | { type: 'hit'; side: 'left' | 'right' | 'ceiling' | 'floor' }
  | { type: 'laid' }
  /** A new character was learned. */
  | { type: 'learned'; hanzi: string }

type Listener = (e: MucEvent) => void
const listeners = new Set<Listener>()

/** The last finished session, so Mực can still react to it on the next screen. */
export let lastSession: { where: Where; right: number; total: number; at: number } | null = null

export function tellMuc(e: MucEvent): void {
  if (e.type === 'session') lastSession = { where: e.where, right: e.right, total: e.total, at: Date.now() }
  listeners.forEach((l) => l(e))
}

export function onMuc(l: Listener): () => void {
  listeners.add(l)
  return () => void listeners.delete(l)
}

/** Tells `e` once `el` has been in full view long enough to be read. Returns the cleanup of an effect. */
export function tellWhenRead(el: Element | null, e: MucEvent, ms = 2500): (() => void) | undefined {
  if (!el || !window.IntersectionObserver) return
  let timer = 0
  const io = new IntersectionObserver(([x]) => {
    window.clearTimeout(timer)
    if (x.isIntersecting) timer = window.setTimeout(() => (io.disconnect(), tellMuc(e)), ms)
  }, { threshold: 0.6 })
  io.observe(el)
  return () => {
    window.clearTimeout(timer)
    io.disconnect()
  }
}
