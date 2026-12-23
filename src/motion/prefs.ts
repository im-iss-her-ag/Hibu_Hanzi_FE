// Two switches the learner owns: short sound effects, and the companion that talks. (Movement follows the
// system's "reduce motion" setting; there is no third switch.) Device-only: not part of backup or sync.
import { useSyncExternalStore } from 'react'

export interface PlayPrefs {
  sound: boolean
  mascot: boolean
}

export const PLAY_KEY = 'hibu_play_v1'
const DEFAULTS: PlayPrefs = { sound: true, mascot: true }

export function parsePrefs(raw: string | null): PlayPrefs {
  try {
    const o = raw ? (JSON.parse(raw) as Partial<PlayPrefs> | null) : null
    return { sound: o?.sound !== false, mascot: o?.mascot !== false }
  } catch {
    return DEFAULTS
  }
}

const read = (): PlayPrefs => {
  try {
    return parsePrefs(localStorage.getItem(PLAY_KEY))
  } catch {
    return DEFAULTS
  }
}

let prefs = read()
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())

if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== PLAY_KEY && e.key !== null) return
    prefs = read()
    emit()
  })
}

export const getPlayPrefs = (): PlayPrefs => prefs

export function setPlayPrefs(patch: Partial<PlayPrefs>): void {
  prefs = { ...prefs, ...patch }
  try {
    localStorage.setItem(PLAY_KEY, JSON.stringify(prefs))
  } catch {
    // storage blocked: the choice holds until the tab closes
  }
  emit()
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => void listeners.delete(l)
}

export const usePlayPrefs = (): PlayPrefs => useSyncExternalStore(subscribe, getPlayPrefs, getPlayPrefs)
