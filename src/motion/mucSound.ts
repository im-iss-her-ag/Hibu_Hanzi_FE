// The sound of Xứ Mực has a switch of its own (the speaker button there), off until somebody turns it on. Device-only.
import { useSyncExternalStore } from 'react'

export const MUC_SOUND_KEY = 'hibu_muc_sound'

const read = (): boolean => {
  try {
    return localStorage.getItem(MUC_SOUND_KEY) === '1'
  } catch {
    return false
  }
}

let on = read()
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== MUC_SOUND_KEY && e.key !== null) return
    on = read()
    emit()
  })
}

export function setMucSound(next: boolean): void {
  on = next
  try {
    localStorage.setItem(MUC_SOUND_KEY, next ? '1' : '0')
  } catch {
    // storage blocked: the choice holds until the tab closes
  }
  emit()
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => void listeners.delete(l)
}
const get = () => on

export const useMucSound = (): boolean => useSyncExternalStore(subscribe, get, get)
