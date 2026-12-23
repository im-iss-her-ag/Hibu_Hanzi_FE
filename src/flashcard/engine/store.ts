import type { FlashLevel, FlashStore, KVStorage, PhaseRecord, PointResult, SessionOutcome, WordStat } from './types'
import { FLASH_STORE_KEY, FLASH_STORE_VERSION } from './types'
import { phaseKey } from './phases'

export const PASS_PERCENT = 80

export function emptyStore(): FlashStore {
  return { v: FLASH_STORE_VERSION, level: 1, phases: {}, words: {} }
}

function defaultStorage(): KVStorage | null {
  try {
    if (typeof window !== 'undefined' && window.localStorage) return window.localStorage
  } catch {
    /* access denied */
  }
  return null
}

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)
const isNum = (x: unknown): x is number => typeof x === 'number' && Number.isFinite(x)
const isCount = (x: unknown): x is number => isNum(x) && x >= 0 && Number.isInteger(x)

function parseStore(raw: string): FlashStore | null {
  const data: unknown = JSON.parse(raw)
  if (!isObj(data) || data.v !== FLASH_STORE_VERSION) return null
  if (data.level !== 1 && data.level !== 2 && data.level !== 3) return null
  // Levels 4–6 live in `lv`: an older build rejects any `level` above 3 and would reset all progress.
  const lv = data.lv === 4 || data.lv === 5 || data.lv === 6 ? (data.lv as FlashLevel) : data.level
  if (!isObj(data.phases) || !isObj(data.words)) return null
  const out = emptyStore()
  out.level = lv
  for (const [k, r] of Object.entries(data.phases)) {
    if (k === '__proto__') return null
    if (!isObj(r) || !isNum(r.best) || !isNum(r.last) || !isNum(r.at)) return null
    if (r.best < 0 || r.best > 100 || r.last < 0 || r.last > 100) return null
    out.phases[k] = { best: Math.round(r.best), last: Math.round(r.last), at: r.at }
  }
  for (const [k, s] of Object.entries(data.words)) {
    if (k === '__proto__') return null
    if (!isObj(s) || !isCount(s.right) || !isCount(s.wrong) || !isNum(s.at)) return null
    out.words[k] = { right: s.right, wrong: s.wrong, at: s.at }
  }
  return out
}

/** Safe parse: missing, corrupt, malformed or wrong-version data all give an empty store. */
export function loadStore(storage?: KVStorage | null): FlashStore {
  const st = storage === undefined ? defaultStorage() : storage
  if (!st) return emptyStore()
  try {
    const raw = st.getItem(FLASH_STORE_KEY)
    if (!raw) return emptyStore()
    return parseStore(raw) ?? emptyStore()
  } catch {
    return emptyStore()
  }
}

export function saveStore(store: FlashStore, storage?: KVStorage | null): void {
  const st = storage === undefined ? defaultStorage() : storage
  if (!st) return
  const raw = store.level > 3 ? { ...store, level: 3, lv: store.level } : store
  try {
    st.setItem(FLASH_STORE_KEY, JSON.stringify(raw))
  } catch {
    /* quota exceeded or storage disabled */
  }
}

export function scorePercent(points: PointResult[]): number {
  if (!points.length) return 0
  return Math.round((100 * points.filter((p) => p.correct).length) / points.length)
}

export function wrongWords(points: PointResult[]): string[] {
  const out: string[] = []
  for (const p of points) if (!p.correct && !out.includes(p.word)) out.push(p.word)
  return out
}

export function phasePassed(r: PhaseRecord | undefined): boolean {
  return !!r && r.best >= PASS_PERCENT
}

/** Pure: returns a new store reflecting one finished session. */
export function applyOutcome(store: FlashStore, outcome: SessionOutcome, now: number = Date.now()): FlashStore {
  const next: FlashStore = { v: store.v, level: outcome.level as FlashLevel, phases: { ...store.phases }, words: { ...store.words } }
  const allRight = new Map<string, boolean>()
  for (const p of outcome.points) allRight.set(p.word, (allRight.get(p.word) ?? true) && p.correct)
  for (const [word, ok] of allRight) {
    const prev: WordStat = Object.prototype.hasOwnProperty.call(store.words, word) ? store.words[word] : { right: 0, wrong: 0, at: 0 }
    next.words[word] = { right: prev.right + (ok ? 1 : 0), wrong: prev.wrong + (ok ? 0 : 1), at: now }
  }
  if (outcome.phase !== null) {
    const key = phaseKey(outcome.level, outcome.phase)
    const pct = scorePercent(outcome.points)
    const prev = Object.prototype.hasOwnProperty.call(store.phases, key) ? store.phases[key] : undefined
    next.phases[key] = { best: Math.max(prev?.best ?? 0, pct), last: pct, at: now }
  }
  return next
}
