// Who sits on Mực's seat, whom the learner has met, and for how many days they have studied together. Light: may be
// part of the first load. Device-only; everything but the choice itself can be worked out again from the lessons.
import { useSyncExternalStore } from 'react'

export interface CastSave {
  /** 0 = Mực himself. */
  on: number
  /** id → when they first met. Only ever grows. */
  met: Record<number, number>
  /** id → days studied with it on the seat. Only ever grows. */
  days: Record<number, number>
  /** Last day counted, so that a day counts once. */
  day: string
  /** Who sat here before `on`, until the newcomer has had a word about it. */
  was?: number
}

export const CAST_KEY = 'hibu_cast_v1'
const EMPTY: CastSave = { on: 0, met: {}, days: {}, day: '' }

const isId = (n: number) => Number.isInteger(n) && n >= 1 && n <= 100
function numbers(raw: unknown): Record<number, number> {
  const out: Record<number, number> = {}
  if (raw && typeof raw === 'object') {
    for (const [k, v] of Object.entries(raw)) if (isId(+k) && typeof v === 'number' && Number.isFinite(v) && v > 0) out[+k] = v
  }
  return out
}

export function parseCast(raw: string | null): CastSave {
  try {
    const o = raw ? (JSON.parse(raw) as Partial<CastSave> | null) : null
    if (!o || typeof o !== 'object') return EMPTY
    const met = numbers(o.met)
    // Nobody sits here before having been met.
    return { on: typeof o.on === 'number' && met[o.on] ? o.on : 0, met, days: numbers(o.days), day: typeof o.day === 'string' ? o.day : '', ...(typeof o.was === 'number' && (!o.was || met[o.was]) && { was: o.was }) }
  } catch {
    return EMPTY
  }
}

const read = (): CastSave => {
  try {
    return parseCast(localStorage.getItem(CAST_KEY))
  } catch {
    return EMPTY
  }
}

let save = typeof window === 'undefined' ? EMPTY : read()
const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== CAST_KEY && e.key !== null) return
    save = read()
    emit()
  })
}

function write(next: CastSave) {
  save = next
  try {
    localStorage.setItem(CAST_KEY, JSON.stringify(next))
  } catch {
    // storage blocked: it holds until the tab closes
  }
  emit()
}

export const getCast = (): CastSave => save
export function subscribeCast(l: () => void): () => void {
  listeners.add(l)
  return () => void listeners.delete(l)
}
export const useCast = (): CastSave => useSyncExternalStore(subscribeCast, getCast, getCast)

/** First meeting. Returns false when they already know each other. */
export function meet(id: number, now = Date.now()): boolean {
  if (!isId(id) || save.met[id]) return false
  write({ ...save, met: { ...save.met, [id]: now } })
  return true
}
/** Let someone take the seat; 0 gives it back to Mực. */
export function setOnDuty(id: number): void {
  if (id === save.on || (id !== 0 && !save.met[id])) return
  write({ ...save, on: id, was: save.on })
}
/** The remark about whoever sat here before has been made. */
export function shiftTold(): void {
  const { was, ...rest } = save
  if (was !== undefined) write(rest)
}
/** The learner did something today with this one on the seat. */
export function countDay(day: string): void {
  if (!save.on || save.day === day) return
  write({ ...save, day, days: { ...save.days, [save.on]: (save.days[save.on] ?? 0) + 1 } })
}

export type Bond = 'la' | 'quen' | 'than' | 'triky'
export const BOND_DAYS = { quen: 3, than: 10, triky: 30 } as const
export const bondOf = (days = 0): Bond => (days >= BOND_DAYS.triky ? 'triky' : days >= BOND_DAYS.than ? 'than' : days >= BOND_DAYS.quen ? 'quen' : 'la')
