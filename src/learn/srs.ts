import { useRef, useSyncExternalStore } from 'react'
import { DEVICE_ID_RE, deviceId } from './device'

/**
 * Local-only learning state: "đã thuộc" set + a tiny fixed-ladder SRS.
 * Stored in localStorage "hibu_srs_v1" (versioned). No account, no network.
 */

export const SRS_KEY = 'hibu_srs_v1'
export const LADDER_DAYS = [1, 3, 7, 14, 30, 90, 180] as const
export const NEW_PER_DAY = 10
/** 5 lapses: after ~5 forgets on a 1d/3d/7d ladder a card has cost >10 reviews; Anki's default is 8 but with lax relearning steps. Surfacing the mnemonic earlier helps sooner. */
export const LEECH_LAPSES = 5
/** Marking a character known schedules a long check instead of never reviewing it again. */
export const KNOWN_START_STEP = 4 // 30 days
export const KNOWN_SPREAD_PER_DAY = 20
/** Extra 0..N days of deterministic jitter on a known item's first "Nhắc lại" so they never all fall due together. */
export const KNOWN_JITTER_DAYS = 14
/** At most this many "Nhắc lại" (known-character reminders) are mixed into one day's reviews. */
export const KNOWN_REMIND_PER_DAY = 3
/** Cards per review session; the end screen offers the next chunk. */
export const SESSION_SIZE = 20
const DAY = 86_400_000

export type CardState = 'new' | 'review'

export interface SrsCard {
  state: CardState
  /** epoch ms */
  due: number
  /** days */
  interval: number
  /** index into LADDER_DAYS (-1 = not reviewed yet) */
  step: number
  reps: number
  lapses: number
  /** epoch ms, null if never reviewed */
  lastReview: number | null
  added: number
  /**
   * epoch ms of the last change to this card (add / grade / known). Used by cross-device sync to
   * pick the newer copy. Optional for backward compatibility: normalize() fills it from
   * lastReview ?? added for data written by older builds.
   */
  m?: number
}

export interface RevlogEntry {
  h: string
  t: number
  /** 1 = Quên, 2 = Nhớ */
  g: 1 | 2
  i: number
}

export interface LearnData {
  version: 1
  cards: Record<string, SrsCard>
  /** hanzi -> epoch ms when marked known */
  known: Record<string, number>
  revlog: RevlogEntry[]
  /** yyyy-mm-dd -> number of new cards introduced that day */
  newIntroduced: Record<string, number>
  lastBackup: number | null
  /**
   * Tombstones (optional, absent in data from older builds): "c:<key>" = card removed from review,
   * "k:<hanzi>" = un-marked known, each -> epoch ms of the deletion. Merging keeps an item only if
   * its own time (card `m` / known time) is greater than the tombstone. Pruned after TOMB_TTL_MS.
   */
  del?: Record<string, number>
  /**
   * Per-device new-card counters (optional): deviceId -> yyyy-mm-dd -> count. The daily limit counts
   * across devices: merge sums the devices (legacy data without it falls back to max per day).
   * `newIntroduced` stays the effective total that the rest of the app reads.
   */
  nd?: Record<string, Record<string, number>>
}

const REVLOG_MAX = 5000
export const TOMB_TTL_MS = 180 * 86_400_000
export const cardTomb = (k: string) => `c:${k}`
export const knownTomb = (k: string) => `k:${k}`
const TOMB_RE = /^[ck]:/

function empty(): LearnData {
  return { version: 1, cards: {}, known: {}, revlog: [], newIntroduced: {}, lastBackup: null }
}

const MAX_T = 1e13 // ~year 2286; rejects absurd timestamps
const isRec = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v)
const num = (v: unknown, lo: number, hi: number): number | null =>
  typeof v === 'number' && Number.isFinite(v) && v >= lo && v <= hi ? v : null
const int = (v: unknown, lo: number, hi: number): number | null => {
  const n = num(v, lo, hi)
  return n === null ? null : Math.trunc(n)
}

/** Repair a possibly corrupt card; null if it is not an object. */
function sanitizeCard(c: unknown, now: number): SrsCard | null {
  if (!isRec(c)) return null
  const step = int(c.step, -1, LADDER_DAYS.length - 1) ?? -1
  const state: CardState = c.state === 'new' || c.state === 'review' ? c.state : step >= 0 ? 'review' : 'new'
  return {
    state,
    step,
    interval: num(c.interval, 0, 3650) ?? (step >= 0 ? LADDER_DAYS[step] : 0),
    due: num(c.due, 0, MAX_T) ?? now,
    reps: int(c.reps, 0, 1e6) ?? 0,
    lapses: int(c.lapses, 0, 1e6) ?? 0,
    lastReview: num(c.lastReview, 0, MAX_T),
    added: num(c.added, 0, MAX_T) ?? now,
    m: num(c.m, 0, MAX_T) ?? num(c.lastReview, 0, MAX_T) ?? num(c.added, 0, MAX_T) ?? now,
  }
}

export function normalize(raw: unknown): LearnData {
  const d = empty()
  if (!isRec(raw)) return d
  const now = Date.now()
  if (isRec(raw.cards)) {
    for (const [h, c] of Object.entries(raw.cards)) {
      if (h === '__proto__') continue
      const sc = sanitizeCard(c, now)
      if (sc) d.cards[h] = sc
    }
  }
  if (isRec(raw.known)) {
    for (const [h, t] of Object.entries(raw.known)) {
      const n = num(t, 0, MAX_T)
      if (h !== '__proto__' && n !== null) d.known[h] = n
    }
  }
  if (Array.isArray(raw.revlog)) {
    d.revlog = raw.revlog
      .filter(
        (e): e is RevlogEntry =>
          isRec(e) && typeof e.h === 'string' && num(e.t, 0, MAX_T) !== null && (e.g === 1 || e.g === 2) && typeof e.i === 'number',
      )
      .slice(-REVLOG_MAX)
  }
  if (isRec(raw.newIntroduced)) {
    for (const [k, n] of Object.entries(raw.newIntroduced)) {
      const v = int(n, 0, 1e4)
      if (/^\d{4}-\d{2}-\d{2}$/.test(k) && v !== null) d.newIntroduced[k] = v
    }
  }
  if (num(raw.lastBackup, 0, MAX_T) !== null) d.lastBackup = raw.lastBackup as number
  const del = sanitizeDel(raw.del, now)
  if (del) d.del = del
  const nd = sanitizeNd(raw.nd)
  if (nd) d.nd = nd
  return d
}

/** Tombstones: valid keys/times only, older than TOMB_TTL_MS dropped. undefined when empty. */
export function sanitizeDel(raw: unknown, now = Date.now()): Record<string, number> | undefined {
  if (!isRec(raw)) return undefined
  const out: Record<string, number> = {}
  let any = false
  for (const [k, t] of Object.entries(raw)) {
    const n = num(t, 0, MAX_T)
    if (n === null || !TOMB_RE.test(k) || k.length > 80 || n < now - TOMB_TTL_MS) continue
    out[k] = n
    any = true
  }
  return any ? out : undefined
}

/** Per-device day counters; undefined when empty. */
export function sanitizeNd(raw: unknown): Record<string, Record<string, number>> | undefined {
  if (!isRec(raw)) return undefined
  const out: Record<string, Record<string, number>> = {}
  let any = false
  for (const [dev, days] of Object.entries(raw)) {
    if (!DEVICE_ID_RE.test(dev) || !isRec(days)) continue
    for (const [k, n] of Object.entries(days)) {
      const v = int(n, 0, 1e4)
      if (/^\d{4}-\d{2}-\d{2}$/.test(k) && v !== null) {
        ;(out[dev] ??= {})[k] = v
        any = true
      }
    }
  }
  return any ? out : undefined
}

function load(): LearnData {
  let s: string | null = null
  try {
    s = localStorage.getItem(SRS_KEY)
    if (!s) return empty()
    const parsed: unknown = JSON.parse(s)
    // Future/unknown schema: keep a copy so a later commit cannot silently destroy it.
    if (isRec(parsed) && parsed.version !== 1) stash(s, '_unsupported')
    return normalize(parsed)
  } catch {
    if (s) stash(s, '_corrupt')
    return empty()
  }
}
function stash(raw: string, suffix: string) {
  try {
    localStorage.setItem(SRS_KEY + suffix, raw)
  } catch {
    /* ignore */
  }
}

let data: LearnData = typeof window === 'undefined' ? empty() : load()
const listeners = new Set<() => void>()

function commit(next: LearnData) {
  data = next
  try {
    localStorage.setItem(SRS_KEY, JSON.stringify(next))
  } catch {
    /* quota / private mode: keep in memory */
  }
  listeners.forEach((l) => l())
}

if (typeof window !== 'undefined') {
  // Keep tabs in sync.
  window.addEventListener('storage', (e) => {
    if (e.key === SRS_KEY || e.key === null) {
      data = load()
      listeners.forEach((l) => l())
    }
  })
}

export function getLearnData(): LearnData {
  return data
}
export function replaceLearnData(next: LearnData) {
  commit(normalize(next))
}
function subscribe(l: () => void) {
  listeners.add(l)
  return () => listeners.delete(l)
}
/** React hook: re-renders on any learn-state change. */
export function useLearnData(): LearnData {
  return useSyncExternalStore(subscribe, getLearnData, getLearnData)
}

/**
 * Slice subscription: re-renders only when selector(data) changes (Object.is, or `isEqual`).
 * grade() keeps unrelated sub-objects (known, newIntroduced...) by reference, so selecting such a
 * slice costs nothing per grade. The snapshot is cached per data object, so it is stable between
 * renders; when the selector result is "equal" the previous value is returned (no re-render).
 */
export function useLearnSelector<T>(selector: (d: LearnData) => T, isEqual: (a: T, b: T) => boolean = Object.is): T {
  const cache = useRef<{ d: LearnData; sel: (d: LearnData) => T; v: T } | null>(null)
  const get = (): T => {
    const c = cache.current
    if (c && c.d === data && c.sel === selector) return c.v
    const v = selector(data)
    const nv = c && isEqual(c.v, v) ? c.v : v
    cache.current = { d: data, sel: selector, v: nv }
    return nv
  }
  return useSyncExternalStore(subscribe, get, get)
}

/** Equality for selectors that return a Record whose values may change but whose key set is what matters. */
export function sameKeys(a: object, b: object): boolean {
  if (a === b) return true
  const ka = Object.keys(a)
  if (ka.length !== Object.keys(b).length) return false
  for (const k of ka) if (!Object.hasOwn(b, k)) return false
  return true
}

/**
 * New characters introduced on `day`. newIntroduced counts every new card, so the word cards (wrong
 * answers in Flashcard, words added by hand) first reviewed that day are taken off, as the revlog
 * shows them.
 */
export function newCharsOn(d: LearnData, day: string): number {
  const words = new Set<string>()
  for (const r of d.revlog) if (isWordKey(r.h) && dayKey(r.t) === day) words.add(r.h)
  if (words.size) for (const r of d.revlog) if (dayKey(r.t) < day) words.delete(r.h)
  return Math.max(0, (d.newIntroduced[day] ?? 0) - words.size)
}

export function dayKey(t = Date.now()): string {
  const d = new Date(t)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}
function endOfToday(now = Date.now()): number {
  const d = new Date(now)
  d.setHours(23, 59, 59, 999)
  return d.getTime()
}

// ---------- tombstones / per-device counters ----------

/** Time for an item (re)created now: strictly after any tombstone for it, so it survives merges. */
function liveTime(del: Record<string, number> | undefined, key: string, now: number): number {
  const t = del?.[key]
  return t !== undefined && t >= now ? t + 1 : now
}
function withTomb(d: LearnData, keys: string[], now: number): Record<string, number> | undefined {
  if (!keys.length) return d.del
  const del = { ...d.del }
  for (const k of keys) del[k] = Math.max(del[k] ?? 0, now)
  return del
}
/** Bump this device's counter for `day` (seeded from the legacy total so it is not lost). */
function bumpOwn(d: LearnData, day: string): { nd: Record<string, Record<string, number>>; prevOwn: number | undefined } {
  const dev = deviceId()
  const prevOwn = d.nd?.[dev]?.[day]
  let base = prevOwn
  if (base === undefined) {
    let others = 0
    for (const [o, days] of Object.entries(d.nd ?? {})) if (o !== dev) others += days[day] ?? 0
    base = Math.max(0, (d.newIntroduced[day] ?? 0) - others)
  }
  return { nd: { ...d.nd, [dev]: { ...d.nd?.[dev], [day]: base + 1 } }, prevOwn }
}
function pruneNd(nd: Record<string, Record<string, number>>, minDay: string) {
  for (const dev of Object.keys(nd)) {
    const days = { ...nd[dev] }
    for (const k of Object.keys(days)) if (k < minDay) delete days[k]
    if (Object.keys(days).length) nd[dev] = days
    else delete nd[dev]
  }
}

// ---------- known ----------

export function isKnown(h: string, d: { known: Record<string, number> } = data) {
  return Object.hasOwn(d.known, h)
}

/** Stable per-character 0..KNOWN_JITTER_DAYS offset (FNV-1a), so jitter is reproducible and needs no stored field. */
function jitterDays(h: string): number {
  let x = 2166136261
  for (let i = 0; i < h.length; i++) x = Math.imul(x ^ h.charCodeAt(i), 16777619)
  return (x >>> 0) % (KNOWN_JITTER_DAYS + 1)
}

export function setKnown(hanzi: string[], known: boolean) {
  const now = Date.now()
  const next: LearnData = { ...data, known: { ...data.known }, cards: { ...data.cards } }
  const tombs: string[] = []
  // Bulk marking (a whole HSK level) would make every check fall due on the same day 30 days later
  // ("1 / 300"). Spread them: at most KNOWN_SPREAD_PER_DAY checks land on any one day.
  let scheduled = 0
  for (const h of hanzi) {
    if (known) {
      if (Object.hasOwn(next.known, h)) continue
      const kt = liveTime(data.del, knownTomb(h), now)
      next.known[h] = kt
      const c = next.cards[h]
      // Schedule a long-interval check; never shorten an already longer interval.
      const step = Math.max(KNOWN_START_STEP, c?.step ?? -1)
      const interval = LADDER_DAYS[step]
      if (!c || c.state === 'new' || c.interval < interval) {
        const spread = Math.floor(scheduled++ / KNOWN_SPREAD_PER_DAY) + jitterDays(h)
        next.cards[h] = {
          state: 'review',
          step,
          interval,
          due: now + (interval + spread) * DAY,
          reps: c?.reps ?? 0,
          lapses: c?.lapses ?? 0,
          lastReview: c?.lastReview ?? null,
          added: c?.added ?? now,
          m: liveTime(data.del, cardTomb(h), kt),
        }
      }
    } else {
      if (Object.hasOwn(next.known, h)) tombs.push(knownTomb(h))
      delete next.known[h]
    }
  }
  const del = withTomb(data, tombs, now)
  if (del) next.del = del
  commit(next)
}

export function toggleKnown(h: string) {
  setKnown([h], !isKnown(h))
}

/** Restore exact previous known/cards entries for undo of a bulk action. */
export function snapshotFor(hanzi: string[]) {
  const known: Record<string, number | undefined> = {}
  const cards: Record<string, SrsCard | undefined> = {}
  for (const h of hanzi) {
    known[h] = data.known[h]
    cards[h] = data.cards[h]
  }
  return { known, cards }
}
export function restoreSnapshot(s: ReturnType<typeof snapshotFor>) {
  const next: LearnData = { ...data, known: { ...data.known }, cards: { ...data.cards } }
  const now = Date.now()
  const tombs: string[] = []
  for (const h of Object.keys(s.known)) {
    if (s.known[h] === undefined) {
      if (Object.hasOwn(next.known, h)) tombs.push(knownTomb(h))
      delete next.known[h]
    } else {
      const t = s.known[h]!
      const tomb = data.del?.[knownTomb(h)]
      next.known[h] = tomb !== undefined && t <= tomb ? liveTime(data.del, knownTomb(h), now) : t
    }
    if (s.cards[h] === undefined) {
      if (Object.hasOwn(next.cards, h)) tombs.push(cardTomb(h))
      delete next.cards[h]
    }
    // Fresh m: the undo is the newest change, so sync must not let the pre-undo copy win.
    else next.cards[h] = { ...s.cards[h]!, m: liveTime(data.del, cardTomb(h), now) }
  }
  const del = withTomb(data, tombs, now)
  if (del) next.del = del
  commit(next)
}

// ---------- srs ----------

export function isInReview(h: string, d: { cards: Record<string, SrsCard> } = data) {
  return Object.hasOwn(d.cards, h)
}

/**
 * Card keys are either one character ("好") or a multi-character word ("谢谢", "学生").
 * Word cards share the same SrsCard shape and scheduler; only the review UI differs.
 */
export function isWordKey(k: string): boolean {
  return Array.from(k).length > 1
}

const newCard = (now: number): SrsCard => ({ state: 'new', due: now, interval: 0, step: -1, reps: 0, lapses: 0, lastReview: null, added: now, m: now })

export function addToReview(h: string) {
  if (data.cards[h]) return
  const now = Date.now()
  const c = newCard(now)
  c.m = liveTime(data.del, cardTomb(h), now)
  commit({ ...data, cards: { ...data.cards, [h]: c } })
}

/** Adds every key not already in review (one commit); returns how many were added. */
export function addManyToReview(keys: string[]): number {
  const now = Date.now()
  const cards = { ...data.cards }
  let n = 0
  for (const k of keys) {
    if (!k || k === '__proto__' || Object.hasOwn(cards, k)) continue
    // Distinct `added` keeps the given order for the oldest-first new-card queue.
    const c = newCard(now + n++)
    c.m = liveTime(data.del, cardTomb(k), c.added)
    cards[k] = c
  }
  if (n) commit({ ...data, cards })
  return n
}

export function removeFromReview(h: string) {
  if (!data.cards[h]) return
  const cards = { ...data.cards }
  delete cards[h]
  commit({ ...data, cards, del: withTomb(data, [cardTomb(h)], Date.now()) })
}

export function isLeech(c: SrsCard | undefined) {
  return !!c && c.lapses >= LEECH_LAPSES
}

/** Pure scheduler: next card state after a grade. */
export function schedule(c: SrsCard, grade: 1 | 2, now = Date.now()): SrsCard {
  const base = { ...c, reps: c.reps + 1, lastReview: now, m: now }
  if (grade === 2) {
    const step = Math.min(c.step + 1, LADDER_DAYS.length - 1)
    const interval = LADDER_DAYS[step]
    return { ...base, state: 'review', step, interval, due: now + interval * DAY }
  }
  if (c.state === 'new') {
    // Not learned yet: show again in this session/today.
    return { ...base, step: -1, interval: 0, due: now + 10 * 60_000 }
  }
  // Lapse: drop back two rungs and re-check tomorrow.
  return { ...base, step: Math.max(-1, c.step - 2), interval: 1, due: now + DAY, lapses: c.lapses + 1 }
}

/** What one grade() changed, so undoGrade() can put it back exactly. */
export interface GradeUndo {
  h: string
  prev: SrsCard
  /** The revlog entry grade() appended (matched by h + t on undo). */
  entry: RevlogEntry
  /** Day counter touched by a first-ever review of a new card (undefined = untouched). */
  day?: { key: string; prev: number | undefined; /** this device's own counter before (nd) */ own?: { dev: string; prev: number | undefined } }
}

export function grade(h: string, g: 1 | 2): GradeUndo | null {
  const c = data.cards[h]
  if (!c) return null
  const now = Date.now()
  const wasNew = c.state === 'new' && c.reps === 0
  const next = schedule(c, g, now)
  const today = dayKey(now)
  const newIntroduced = wasNew ? { ...data.newIntroduced, [today]: (data.newIntroduced[today] ?? 0) + 1 } : data.newIntroduced
  // Keep only recent day counters.
  const minDay = dayKey(now - 7 * DAY)
  for (const k of Object.keys(newIntroduced)) if (k < minDay) delete newIntroduced[k]
  const bump = wasNew ? bumpOwn(data, today) : null
  if (bump) pruneNd(bump.nd, minDay)
  const entry: RevlogEntry = { h, t: now, g, i: next.interval }
  const day = wasNew ? { key: today, prev: data.newIntroduced[today], own: { dev: deviceId(), prev: bump!.prevOwn } } : undefined
  commit({
    ...data,
    ...(bump ? { nd: bump.nd } : {}),
    cards: { ...data.cards, [h]: next },
    newIntroduced,
    revlog: [...data.revlog, entry].slice(-REVLOG_MAX),
  })
  return { h, prev: c, entry, day }
}

/**
 * Reverts one grade(): restores the previous card object, the new-card day counter and removes the revlog entry.
 * The card gets a fresh `m` so cross-device sync treats the restored state as the newest edit.
 * Returns false (and changes nothing) when the card was modified or removed since the grade.
 */
export function undoGrade(u: GradeUndo): boolean {
  const cur = data.cards[u.h]
  if (!cur || cur.m !== u.entry.t) return false
  const newIntroduced = { ...data.newIntroduced }
  if (u.day) {
    if (u.day.prev === undefined) delete newIntroduced[u.day.key]
    else newIntroduced[u.day.key] = u.day.prev
  }
  let nd = data.nd
  if (u.day?.own && nd?.[u.day.own.dev]) {
    const days = { ...nd[u.day.own.dev] }
    if (u.day.own.prev === undefined) delete days[u.day.key]
    else days[u.day.key] = u.day.own.prev
    nd = { ...nd, [u.day.own.dev]: days }
  }
  let at = -1
  for (let i = data.revlog.length - 1; i >= 0 && at < 0; i--) if (data.revlog[i].h === u.entry.h && data.revlog[i].t === u.entry.t) at = i
  const revlog = at < 0 ? data.revlog : data.revlog.filter((_, i) => i !== at)
  commit({ ...data, cards: { ...data.cards, [u.h]: { ...u.prev, m: Math.max(Date.now(), u.entry.t + 1) } }, newIntroduced, revlog, ...(nd ? { nd } : {}) })
  return true
}

/**
 * Splits today's due cards into regular ones and "Nhắc lại" (known-character reminders: key is in
 * `known`). Reminders are capped per day (KNOWN_REMIND_PER_DAY minus those already graded today),
 * most overdue first, and only surface when there is at least one other card in the session, so a
 * reminder is never the whole session. Uses no new stored fields: old data behaves the same way.
 */
function splitDue(d: LearnData, now: number) {
  const cutoff = endOfToday(now)
  const due: [string, number][] = []
  const fresh: [string, number][] = []
  const remind: [string, number][] = []
  for (const [h, c] of Object.entries(d.cards)) {
    if (c.state === 'new' && c.reps === 0) fresh.push([h, c.added])
    else if (c.due <= cutoff) (Object.hasOwn(d.known, h) ? remind : due).push([h, c.due])
  }
  due.sort((a, b) => a[1] - b[1])
  fresh.sort((a, b) => a[1] - b[1])
  remind.sort((a, b) => a[1] - b[1])
  const today = dayKey(now)
  let doneToday = 0
  for (let i = d.revlog.length - 1; i >= 0; i--) {
    const r = d.revlog[i]
    if (dayKey(r.t) !== today) {
      if (r.t < now - 2 * DAY) break
      continue
    }
    if (Object.hasOwn(d.known, r.h)) doneToday++
  }
  const room = Math.max(0, NEW_PER_DAY - (d.newIntroduced[today] ?? 0))
  const freshKeys = fresh.slice(0, room).map((x) => x[0])
  const regular = [...due.map((x) => x[0]), ...freshKeys]
  const reminders = regular.length ? remind.slice(0, Math.max(0, KNOWN_REMIND_PER_DAY - doneToday)).map((x) => x[0]) : []
  return { due: due.map((x) => x[0]), freshKeys, regular, reminders }
}

/**
 * Today's queue: overdue/due review cards first (most overdue first), then up to
 * NEW_PER_DAY - introducedToday brand-new cards (oldest added first). "Nhắc lại" cards are woven in
 * evenly after the first card (never position 0).
 */
export function buildQueue(d = data, now = Date.now()): string[] {
  const { regular, reminders } = splitDue(d, now)
  if (!reminders.length) return regular
  const out = [...regular]
  // Insert from the back so earlier positions stay valid; slot i sits at ~(i+1)/(m+1) of the way through, min index 1.
  for (let i = reminders.length - 1; i >= 0; i--) {
    const at = Math.max(1, Math.round(((i + 1) * regular.length) / (reminders.length + 1)))
    out.splice(at, 0, reminders[i])
  }
  return out
}

/** Size of today's queue incl. capped "Nhắc lại" (same as buildQueue().length, so the badge matches "1 / N"). */
export function dueCount(d = data, now = Date.now()) {
  const s = splitDue(d, now)
  return s.regular.length + s.reminders.length
}

/** Next time something becomes due (for the empty state), or null. */
export function nextDueAt(d = data): number | null {
  let min: number | null = null
  for (const c of Object.values(d.cards)) {
    if (c.state === 'new' && c.reps === 0) continue
    if (!Number.isFinite(c.due)) continue
    if (min === null || c.due < min) min = c.due
  }
  return min
}

export function markBackedUp(t = Date.now()) {
  commit({ ...data, lastBackup: t })
}

// ---------- "Học hôm nay" (Team Today; additive) ----------

/** Subscribe to learn-state changes outside React (daily activity log). Returns an unsubscribe. */
export function subscribeLearnData(l: () => void): () => void {
  listeners.add(l)
  return () => {
    listeners.delete(l)
  }
}

/**
 * First guided exposure of a new character in "Học hôm nay". Counts toward today's new-card
 * allowance (newIntroduced) but writes no revlog entry: seeing a character is not a review, so it
 * must not inflate retention. remembered = first check tomorrow (step 0); otherwise the card joins
 * TODAY's review queue as an already-introduced new card (state 'new', reps 1, due now): it is not
 * limited by NEW_PER_DAY again, and "Quên" on it is not a lapse.
 */
export function introduceCard(h: string, remembered: boolean) {
  if (!h || h === '__proto__') return
  const prev = data.cards[h]
  // Already studied (graded or introduced): never reset its schedule.
  if (prev && (prev.reps > 0 || prev.state === 'review')) return
  const now = Date.now()
  const card: SrsCard = remembered
    ? { state: 'review', step: 0, interval: LADDER_DAYS[0], due: now + LADDER_DAYS[0] * DAY, reps: 1, lapses: 0, lastReview: now, added: prev?.added ?? now, m: now }
    : { state: 'new', step: -1, interval: 0, due: now, reps: 1, lapses: 0, lastReview: now, added: prev?.added ?? now, m: now }
  const today = dayKey(now)
  const newIntroduced = { ...data.newIntroduced, [today]: (data.newIntroduced[today] ?? 0) + 1 }
  const { nd } = bumpOwn(data, today)
  card.m = liveTime(data.del, cardTomb(h), now)
  commit({ ...data, cards: { ...data.cards, [h]: card }, newIntroduced, nd })
}
