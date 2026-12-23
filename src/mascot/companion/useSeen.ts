import { useEffect, useState } from 'react'
import { isModalOpen } from '../../utils/useModalA11y'

/** What was last shown per key, so progress made on another screen still plays when the learner comes back. */
const shown = new Map<string, unknown>()

/**
 * The latest value the learner can actually see: while a dialog covers the page (or the tab is hidden) the old
 * one is kept, so the change animates after the dialog is gone. `value` is compared as JSON.
 */
export function useSeen<T>(key: string, value: T): T {
  const [seen, setSeen] = useState<T>(() => (shown.has(key) ? (shown.get(key) as T) : value))
  const next = JSON.stringify(value)
  const behind = next !== JSON.stringify(seen)
  useEffect(() => {
    if (!behind) {
      shown.set(key, seen)
      return
    }
    let clear = 0
    // Two quiet checks in a row: the dialog has finished leaving (and no other one is about to take its place).
    const id = window.setInterval(() => {
      clear = document.hidden || isModalOpen() ? 0 : clear + 1
      if (clear < 2) return
      window.clearInterval(id)
      setSeen(JSON.parse(next) as T)
    }, 160)
    return () => window.clearInterval(id)
  }, [key, next, behind, seen])
  return seen
}
