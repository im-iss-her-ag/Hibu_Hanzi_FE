// The one in-memory copy of the flashcard store, so sync, backup import and other tabs update an open screen.
import { useSyncExternalStore } from 'react'
import { loadStore, saveStore } from './store'
import { isEmptyProgress, mergeProgress, progressOf, type FlashProgress } from './progress'
import { FLASH_STORE_KEY, type FlashStore } from './types'

let store: FlashStore | null = null
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

export function getFlash(): FlashStore {
  return (store ??= loadStore())
}

export function commitFlash(next: FlashStore): void {
  store = next
  saveStore(next)
  emit()
}

/** Progress for a backup or a sync upload; undefined when there is none yet. */
export function flashProgress(): FlashProgress | undefined {
  const p = progressOf(getFlash())
  return isEmptyProgress(p) ? undefined : p
}

/** Adds incoming progress to what is here. Missing input (older file or client) changes nothing. */
export function mergeFlash(incoming: FlashProgress | undefined): void {
  if (!incoming) return
  const cur = getFlash()
  const next = mergeProgress(progressOf(cur), incoming)
  if (JSON.stringify(next) !== JSON.stringify(progressOf(cur))) commitFlash({ ...cur, ...next })
}

/** Replaces progress (backup "Ghi đè", restore). Missing input keeps the current progress. */
export function replaceFlash(incoming: FlashProgress | undefined): void {
  if (incoming) commitFlash({ ...getFlash(), phases: incoming.phases, words: incoming.words })
}

export function subscribeFlash(l: () => void): () => void {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

export const useFlash = () => useSyncExternalStore(subscribeFlash, getFlash, getFlash)

if (typeof window !== 'undefined')
  window.addEventListener('storage', (e) => {
    if (e.key !== FLASH_STORE_KEY && e.key !== null) return
    store = null
    emit()
  })
