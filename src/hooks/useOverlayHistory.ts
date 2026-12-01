import { useCallback, useEffect, useRef } from 'react'

export interface OverlayLayer {
  id: string
  open: boolean
  close: () => void
}

interface Entry {
  id: string
  tok: string
}

/**
 * Gives every open overlay (dialog, drawer, bottom sheet) its own history entry so the browser /
 * Android Back button closes exactly one layer instead of leaving the app.
 *
 * - open  -> pushState({...state, ovd: depth, ovt: token}) on the same URL
 * - Back  -> popstate lands below the overlay's depth: close the layers above it ("consumed")
 * - close by button / Esc -> a controlled history.go(-n) removes the entries; that popstate is ignored
 *
 * `consumePop` must be called first in the app's own popstate handler; it returns true when the event
 * belonged to an overlay and must not be treated as character navigation.
 */
export function useOverlayHistory(layers: OverlayLayer[]): { consumePop: (e: PopStateEvent) => boolean; releaseTop: () => { ovd?: number; ovt?: string } | null } {
  const layersRef = useRef(layers)
  layersRef.current = layers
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
    if (layersRef.current.some((l) => l.id === id && l.open)) {
      if (!stackRef.current.some((e) => e.tok === tok)) stackRef.current.push({ id, tok })
      return
    }
    const { ovd: _d, ovt: _t, ...rest } = st
    window.history.replaceState(rest, '')
  }, [])

  syncRef.current = () => {
    if (ignoreRef.current > 0) return // a controlled traversal is still in flight
    const stack = stackRef.current
    const openIds = new Set(layersRef.current.filter((l) => l.open).map((l) => l.id))

    const firstClosed = stack.findIndex((e) => !openIds.has(e.id))
    if (firstClosed >= 0) {
      const dropped = stack.slice(firstClosed)
      const allClosed = dropped.every((e) => !openIds.has(e.id))
      const top = stack[stack.length - 1]
      const st = window.history.state as { ovt?: string } | null
      if (allClosed && st?.ovt === top.tok) {
        stack.length = firstClosed
        ignoreRef.current = 1
        window.history.go(-dropped.length)
        return // pushes for newly opened layers wait for the traversal (see consumePop)
      }
      // Something was pushed on top (e.g. a character picked from search) or a lower layer closed
      // first: forget the closed layers; their entries stay behind harmlessly.
      stackRef.current = stack.filter((e) => openIds.has(e.id))
    }

    const st0 = window.history.state as Record<string, unknown> | null
    for (const l of layersRef.current) {
      if (!l.open || stackRef.current.some((e) => e.id === l.id)) continue
      const tok = `${l.id}:${Date.now()}:${stackRef.current.length}`
      stackRef.current.push({ id: l.id, tok })
      const base = (window.history.state ?? st0 ?? {}) as Record<string, unknown>
      window.history.pushState({ ...base, ovd: stackRef.current.length, ovt: tok }, '')
    }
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
    const depth = (e.state as { ovd?: number } | null)?.ovd ?? 0
    const stack = stackRef.current
    if (depth < stack.length) {
      while (stack.length > depth) {
        const top = stack.pop()!
        layersRef.current.find((l) => l.id === top.id)?.close()
      }
      return true
    }
    return false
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
