import { useCallback, useEffect, useRef, useSyncExternalStore } from 'react'

export interface OverlayLayer {
  id: string
  open: boolean
  close: () => void
}

// Dialogs that live inside a view (not in App) register themselves here, so Back closes them too.
let nested: readonly OverlayLayer[] = []
const nestedListeners = new Set<() => void>()
const setNested = (next: readonly OverlayLayer[]) => {
  nested = next
  nestedListeners.forEach((l) => l())
}
const subscribeNested = (l: () => void) => {
  nestedListeners.add(l)
  return () => void nestedListeners.delete(l)
}

/** For a dialog owned by a child component: while `open`, the browser / Android Back button calls `close`. */
export function useOverlayLayer(id: string, open: boolean, close: () => void): void {
  const closeRef = useRef(close)
  closeRef.current = close
  useEffect(() => {
    if (!open) return
    const layer: OverlayLayer = { id, open: true, close: () => closeRef.current() }
    setNested([...nested, layer])
    return () => setNested(nested.filter((l) => l !== layer))
  }, [id, open])
}

interface Entry {
  id: string
  tok: string
}

// Tokens are `id:serial`; the serial only ever grows (also across reloads), so any two entries can be put in order.
let lastSerial = 0
const newToken = (id: string) => `${id}:${(lastSerial = Math.max(lastSerial + 1, Date.now()))}`
const serial = (tok: string | undefined) => Number(tok?.split(':')[1]) || 0

/**
 * Gives every open overlay (dialog, drawer, bottom sheet) its own history entry so the browser /
 * Android Back button closes exactly one layer instead of leaving the app.
 *
 * - open  -> pushState({...state, ovd: depth, ovt: token}) on the same URL
 * - Back  -> popstate lands on an older entry than the overlay's: close the layers above it ("consumed")
 * - close by button / Esc -> a controlled history.go(-n) removes the entries; that popstate is ignored
 * - one overlay replaced by another in the same step (Học chữ mới -> Ôn tập) -> the new one takes the entry over
 *
 * `consumePop` must be called first in the app's own popstate handler; it returns true when the event
 * belonged to an overlay and must not be treated as character navigation.
 */
export function useOverlayHistory(own: OverlayLayer[]): { consumePop: (e: PopStateEvent) => boolean; releaseTop: () => { ovd?: number; ovt?: string } | null } {
  const inner = useSyncExternalStore(subscribeNested, () => nested, () => nested)
  const layers = [...own, ...inner]
  const ownRef = useRef(own)
  ownRef.current = own
  // Read live: a nested dialog that closed in this very commit is already gone here, but not yet from `inner`.
  const live = () => [...ownRef.current, ...nested]
  const stackRef = useRef<Entry[]>([])
  const ignoreRef = useRef(0)
  const syncRef = useRef<() => void>(() => {})

  // After a reload the browser restores an overlay entry's state. If that overlay is open again (review
  // via ?mode=review) adopt the entry as its own; otherwise strip the stale markers.
  useEffect(() => {
    const st = window.history.state as Record<string, unknown> | null
    if (!st || (st.ovd === undefined && st.ovt === undefined)) return
    const tok = typeof st.ovt === 'string' ? st.ovt : ''
    const id = tok.split(':')[0]
    if (live().some((l) => l.id === id && l.open)) {
      if (!stackRef.current.some((e) => e.tok === tok)) stackRef.current.push({ id, tok })
      return
    }
    const { ovd: _d, ovt: _t, ...rest } = st
    window.history.replaceState(rest, '')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const push = ({ id }: OverlayLayer) => {
    const tok = newToken(id)
    stackRef.current.push({ id, tok })
    window.history.pushState({ ...(window.history.state as object | null), ovd: stackRef.current.length, ovt: tok }, '')
  }

  syncRef.current = () => {
    if (ignoreRef.current > 0) return // a controlled traversal is still in flight
    const stack = stackRef.current
    const open = live().filter((l) => l.open)
    const openIds = new Set(open.map((l) => l.id))
    const opening = open.filter((l) => !stack.some((e) => e.id === l.id))

    const firstClosed = stack.findIndex((e) => !openIds.has(e.id))
    if (firstClosed >= 0) {
      const dropped = stack.slice(firstClosed)
      const allClosed = dropped.every((e) => !openIds.has(e.id))
      const top = stack[stack.length - 1]
      const st = window.history.state as { ovt?: string } | null
      if (allClosed && st?.ovt === top.tok) {
        if (dropped.length === 1 && opening.length > 0) {
          const next: Entry = { id: opening[0].id, tok: newToken(opening[0].id) }
          stack[firstClosed] = next
          const url = new URL(window.location.href)
          if (top.id === 'review') url.searchParams.delete('mode') // the entry's ?mode=review went with the review
          window.history.replaceState({ ...st, ovt: next.tok }, '', url)
          opening.slice(1).forEach(push)
          return
        }
        stack.length = firstClosed
        ignoreRef.current = 1
        window.history.go(-dropped.length)
        return // pushes for newly opened layers wait for the traversal (see consumePop)
      }
      // Something was pushed on top (e.g. a character picked from search) or a lower layer closed
      // first: forget the closed layers; their entries stay behind harmlessly.
      stackRef.current = stack.filter((e) => openIds.has(e.id))
    }

    opening.forEach(push)
  }

  const openKey = layers.filter((l) => l.open).map((l) => l.id).join('|')
  useEffect(() => {
    syncRef.current()
  }, [openKey])

  const consumePop = useCallback((e: PopStateEvent): boolean => {
    if (ignoreRef.current > 0) {
      ignoreRef.current--
      if (ignoreRef.current === 0) queueMicrotask(() => syncRef.current())
      return true
    }
    // By age, not by depth: an entry left behind by a closed overlay may sit in between.
    const at = serial((e.state as { ovt?: string } | null)?.ovt)
    const stack = stackRef.current
    let consumed = false
    while (stack.length && serial(stack[stack.length - 1].tok) > at) {
      const top = stack.pop()!
      live().find((l) => l.id === top.id)?.close()
      consumed = true
    }
    return consumed
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // A character was picked while the top overlay owns the current entry: the caller replaces that entry
  // with the character's, so the overlay gives it up (its later close must not history.back()).
  const releaseTop = useCallback((): { ovd?: number; ovt?: string } | null => {
    const stack = stackRef.current
    const top = stack[stack.length - 1]
    const st = window.history.state as { ovt?: string } | null
    if (!top || st?.ovt !== top.tok) return null
    stack.pop()
    const below = stack[stack.length - 1]
    return below ? { ovd: stack.length, ovt: below.tok } : {}
  }, [])

  return { consumePop, releaseTop }
}

/** Fields identifying the current overlay entry, so a replaceState does not wipe them. */
export function currentOverlayFields(): { ovd?: number; ovt?: string } {
  const st = window.history.state as { ovd?: number; ovt?: string } | null
  return st?.ovt ? { ovd: st.ovd, ovt: st.ovt } : {}
}
