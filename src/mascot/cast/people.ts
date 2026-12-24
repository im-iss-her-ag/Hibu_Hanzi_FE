// Fetches what a persona needs to appear: its data, its drawing, its lines. Part of the soul (never first load).
import { useSyncExternalStore } from 'react'
import { getCast, subscribeCast } from './duty'
import { realmOf, type CastLook, type Persona, type Voice } from './types'

export interface Person { persona: Persona; look: CastLook; voice: Voice }

const looks = import.meta.glob<{ LOOKS: Record<number, CastLook> }>('./look/r*.tsx')
const voices = import.meta.glob<{ VOICES: Record<number, Voice> }>('./voice/r*.ts')
const known = new Map<number, Person>()

/** null when this one has not been drawn yet, or the network is gone. */
export async function person(id: number): Promise<Person | null> {
  const had = known.get(id)
  if (had) return had
  const look = looks[`./look/r${realmOf(id)}.tsx`]
  const voice = voices[`./voice/r${realmOf(id)}.ts`]
  if (!look || !voice) return null
  try {
    // The roster too: whoever never leaves Mực never pays for the other hundred.
    const [{ LOOKS }, { VOICES }, { ROSTER }] = await Promise.all([look(), voice(), import('./roster')])
    if (!LOOKS[id] || !VOICES[id]) return null
    const p = { persona: ROSTER[id - 1], look: LOOKS[id], voice: VOICES[id] }
    known.set(id, p)
    return p
  } catch {
    return null
  }
}

// ---------- whoever is on the seat ----------

/** undefined = chosen, but still being fetched. */
let now: Person | null | undefined = null
const listeners = new Set<() => void>()
function show(p: Person | null | undefined) {
  if (now === p) return
  now = p
  listeners.forEach((l) => l())
}
function follow() {
  const { on } = getCast()
  if ((now?.persona.id ?? 0) === on) return
  if (!on) return show(null)
  if (known.has(on)) return show(known.get(on))
  // Whoever sat here stays until the new one is ready.
  if (!now) show(undefined)
  void person(on).then((p) => {
    if (getCast().on === on) show(p)
  })
}
subscribeCast(follow)
follow()

/** Who is on the seat: null = Mực himself (also when the chosen one could not be fetched). */
export const onSeat = (): Person | null | undefined => now
export function subscribeSeat(l: () => void): () => void {
  listeners.add(l)
  return () => void listeners.delete(l)
}
/** For code that is loaded with the soul. First-load code uses `useSeated` in seats.ts. */
export const usePersona = (): Person | null => useSyncExternalStore(subscribeSeat, onSeat, onSeat) ?? null
