// The light part of Sổ Họ Mực: anyone can ask for it, the book itself loads when it opens.
import { useSyncExternalStore } from 'react'

/** Closed, open at the list, or open at one persona. */
export type BookState = null | { id: number | null }

let state: BookState = null
const listeners = new Set<() => void>()
function set(next: BookState) {
  state = next
  listeners.forEach((l) => l())
}
export const openBook = (id: number | null = null): void => set({ id })
export const closeBook = (): void => set(null)
export const useBook = (): BookState =>
  useSyncExternalStore((l) => {
    listeners.add(l)
    return () => void listeners.delete(l)
  }, () => state, () => state)
