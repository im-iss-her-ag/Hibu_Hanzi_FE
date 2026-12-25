// The learner's seal on whoever's name they have written. For the hundred it is the book's own seal (cast/duty), so
// only the neighbours are stored here. Device-only; light enough for the whole of the land.
import { useSyncExternalStore } from 'react'
import { getCast, meet, subscribeCast } from '../../mascot/cast/duty'
import { realmOfFolk } from '../types'

export const SEALS_KEY = 'hibu_muc_seals_v1'
/** id (101..1000) → the day its name was written, "2026-12-24". */
export type Seals = Readonly<Record<number, string>>

const neighbour = (id: number) => Number.isInteger(id) && id >= 101 && id <= 1000

export function parseSeals(raw: string | null): Seals {
  const out: Record<number, string> = {}
  try {
    const o: unknown = raw ? JSON.parse(raw) : null
    if (o && typeof o === 'object') {
      for (const [k, v] of Object.entries(o)) if (neighbour(+k) && typeof v === 'string' && /^\d{4}-\d\d-\d\d$/.test(v)) out[+k] = v
    }
  } catch {
    // unreadable: as if nothing was written
  }
  return out
}

/** The closest one out there whose name is still to be written. */
export function nearestUnsealed<P extends { who: { id: number }; x: number }>(people: readonly P[], id: number, has: (id: number) => boolean): P | undefined {
  const from = people.find((p) => p.who.id === id)?.x ?? 0
  return people.filter((p) => p.who.id !== id && !has(p.who.id)).sort((a, b) => Math.abs(a.x - from) - Math.abs(b.x - from))[0]
}

export const countIn = (ids: Iterable<number>, realm: number): number => [...ids].filter((id) => realmOfFolk(id) === realm).length

const read = (): Seals => {
  try {
    return parseSeals(localStorage.getItem(SEALS_KEY))
  } catch {
    return {}
  }
}
let own = read()
const listeners = new Set<() => void>()
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== SEALS_KEY && e.key !== null) return
    own = read()
    listeners.forEach((l) => l())
  })
}
function subscribe(l: () => void): () => void {
  listeners.add(l)
  const off = subscribeCast(l)
  return () => {
    listeners.delete(l)
    off()
  }
}

export const hasSeal = (id: number): boolean => (id <= 100 ? !!getCast().met[id] : !!own[id])

/** Returns false when it bore one already. */
export function seal(id: number, now = new Date()): boolean {
  if (id <= 100) return meet(id, now.getTime())
  if (!neighbour(id) || own[id]) return false
  own = { ...own, [id]: now.toLocaleDateString('sv') }
  try {
    localStorage.setItem(SEALS_KEY, JSON.stringify(own))
  } catch {
    // storage blocked: it holds until the tab closes
  }
  listeners.forEach((l) => l())
  return true
}

let last: { own: Seals; met: object; ids: ReadonlySet<number> } | null = null
/** Everybody who bears it; the same set until something changes. */
export function sealed(): ReadonlySet<number> {
  const { met } = getCast()
  if (last?.own !== own || last.met !== met) last = { own, met, ids: new Set([...Object.keys(met), ...Object.keys(own)].map(Number)) }
  return last.ids
}
export const sealsIn = (realm: number): number => countIn(sealed(), realm)

export const useSeals = (): ReadonlySet<number> => useSyncExternalStore(subscribe, sealed, sealed)
export function useHasSeal(id: number): boolean {
  const has = () => hasSeal(id)
  return useSyncExternalStore(subscribe, has, has)
}
export function useSealCount(realm: number): number {
  const count = () => sealsIn(realm)
  return useSyncExternalStore(subscribe, count, count)
}
