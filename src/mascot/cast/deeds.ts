// What the learner has done that the lessons do not record: characters written out, word families looked into,
// examples read. Only for meeting people (unlock.ts); device-only, and it only ever grows. Loaded with the soul.
import { useSyncExternalStore } from 'react'
import type { MucEvent } from '../bus'

export const DEEDS_KEY = 'hibu_deeds_v1'
/** More than any condition asks for. */
const MAX = 40

export interface Deeds {
  /** Characters written stroke by stroke to the end; whose sound-alikes were opened; whose parts were looked at. */
  write: string[]
  homo: string[]
  parts: string[]
  /** Word → example sentences shown long enough to be read. */
  read: Record<string, number>
  /** Days on which nothing due was left; on which the learning was done before eight in the evening; the goal met. */
  clear: string[]
  early: string[]
  goal: string[]
  /** Most right answers in a row within one session. */
  run: number
  /** Three wrong in a row, and still the session was finished. */
  rain: boolean
  /** Caught the ninja blinking. */
  found: boolean
  /** Most words readable so far. */
  words: number
  /** Realms whose gate was passed; whose riddles were solved (persona ids). */
  gate: number[]
  riddle: number[]
  /** Most times one character was written out in one sitting; most edges of the screen hit in one. */
  again: number
  edges: number
  /** Laid down at the bottom of the screen without a bump; a minute of doing nothing. */
  laid: boolean
  calm: boolean
  /** Side stories read (by realm). */
  tales: number[]
  /** Whoever has already been announced as waiting. */
  told: number[]
  /** Acts of the story read. */
  story: number
}
export const NO_DEEDS: Deeds = { write: [], homo: [], parts: [], read: {}, clear: [], early: [], goal: [], run: 0, rain: false, found: false, words: 0, gate: [], riddle: [], again: 0, edges: 0, laid: false, calm: false, tales: [], told: [], story: 0 }

const strings = (v: unknown): string[] => (Array.isArray(v) ? [...new Set(v.filter((x): x is string => typeof x === 'string' && x.length < 12))].slice(0, MAX) : [])
const ids = (v: unknown): number[] => (Array.isArray(v) ? [...new Set(v.filter((n): n is number => Number.isInteger(n) && n >= 1 && n <= 100))] : [])
const count = (v: unknown): number => (typeof v === 'number' && Number.isFinite(v) && v > 0 ? Math.trunc(v) : 0)

export function parseDeeds(raw: string | null): Deeds {
  try {
    const o = raw ? (JSON.parse(raw) as Partial<Record<keyof Deeds, unknown>> | null) : null
    if (!o || typeof o !== 'object') return NO_DEEDS
    const read = o.read && typeof o.read === 'object' ? Object.entries(o.read).filter(([w, n]) => w.length < 12 && count(n)).slice(0, MAX) : []
    return {
      write: strings(o.write), homo: strings(o.homo), parts: strings(o.parts), clear: strings(o.clear), early: strings(o.early), goal: strings(o.goal),
      read: Object.fromEntries(read.map(([w, n]) => [w, count(n)])),
      run: count(o.run), words: count(o.words), story: count(o.story), rain: o.rain === true, found: o.found === true,
      gate: ids(o.gate), riddle: ids(o.riddle), tales: ids(o.tales), told: ids(o.told),
      again: count(o.again), edges: count(o.edges), laid: o.laid === true, calm: o.calm === true,
    }
  } catch {
    return NO_DEEDS
  }
}

const load = (): Deeds => {
  try {
    return parseDeeds(localStorage.getItem(DEEDS_KEY))
  } catch {
    return NO_DEEDS
  }
}
let save = typeof window === 'undefined' ? NO_DEEDS : load()
const listeners = new Set<() => void>()
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => {
    if (e.key !== DEEDS_KEY && e.key !== null) return
    save = load()
    listeners.forEach((l) => l())
  })
}
export const getDeeds = (): Deeds => save
export const useDeeds = (): Deeds => useSyncExternalStore((l) => (listeners.add(l), () => void listeners.delete(l)), getDeeds, getDeeds)

export function note(patch: Partial<Deeds>): void {
  save = { ...save, ...patch }
  try {
    localStorage.setItem(DEEDS_KEY, JSON.stringify(save))
  } catch {
    // storage blocked: it holds until the tab closes
  }
  listeners.forEach((l) => l())
}

/** The list with `x` in it, or null when it is there already or the list is long enough. */
const added = (list: readonly string[], x: string) => (list.includes(x) || list.length >= MAX ? null : [...list, x])

// ---------- what each event changes; pure ----------

export interface Streak {
  where: string
  right: number
  wrong: number
  storm: boolean
  /** Of this sitting (the app open, the same day): how often each character was written, which edges were hit. */
  sitting: { key: string; wrote: Readonly<Record<string, number>>; hit: readonly string[] }
}
export const NO_STREAK: Streak = { where: '', right: 0, wrong: 0, storm: false, sitting: { key: '', wrote: {}, hit: [] } }
/** How the day stands at the moment of the event. */
export interface Day { key: string; hour: number; due: number; goalMet: boolean }

export function after(e: MucEvent, d: Deeds, s: Streak, day: Day): { patch: Partial<Deeds>; streak: Streak } {
  const patch: Partial<Deeds> = {}
  const put = (k: 'write' | 'homo' | 'parts' | 'clear' | 'early' | 'goal', x: string) => {
    const next = added(d[k], x)
    if (next) patch[k] = next
  }
  const sitting = s.sitting.key === day.key ? s.sitting : { ...NO_STREAK.sitting, key: day.key }
  let streak = { ...s, sitting }
  if (e.type === 'did' && e.what === 'write') {
    const n = (sitting.wrote[e.at] ?? 0) + 1
    streak.sitting = { ...sitting, wrote: { ...sitting.wrote, [e.at]: n } }
    if (n > d.again) patch.again = n
  }
  if (e.type === 'hit' && !sitting.hit.includes(e.side)) {
    streak.sitting = { ...sitting, hit: [...sitting.hit, e.side] }
    if (streak.sitting.hit.length > d.edges) patch.edges = streak.sitting.hit.length
  }
  if (e.type === 'laid' && !d.laid) patch.laid = true
  if (e.type === 'did') {
    if (e.what !== 'read') put(e.what, e.at)
    else if ((d.read[e.at] ?? 0) < e.n! && (d.read[e.at] || Object.keys(d.read).length < MAX)) patch.read = { ...d.read, [e.at]: e.n! }
  } else if (e.type === 'answer' && e.where !== 'learn') {
    // A lesson has no wrong answers, so it neither makes nor breaks a run.
    const from = s.where === e.where ? s : NO_STREAK
    const wrong = e.right ? 0 : from.wrong + 1
    streak = { ...streak, where: e.where, right: e.right ? from.right + 1 : 0, wrong, storm: from.storm || wrong >= 3 }
    if (streak.right > d.run) patch.run = streak.right
  } else if (e.type === 'session') {
    if (s.storm && s.where === e.where && !d.rain) patch.rain = true
    if (e.where === 'review' && !day.due) put('clear', day.key)
    if (day.hour < 20) put('early', day.key)
    streak = { ...NO_STREAK, sitting }
  }
  if (e.type === 'learned' && day.goalMet) {
    put('goal', day.key)
    if (day.hour < 20) put('early', day.key)
  }
  return { patch, streak }
}
