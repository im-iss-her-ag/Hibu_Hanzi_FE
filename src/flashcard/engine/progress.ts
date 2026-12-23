// Flashcard progress as data that travels: backup files and cross-device sync. The chosen level is a
// device setting and stays behind. Pure.
import type { FlashStore, PhaseRecord, WordStat } from './types'

export interface FlashProgress {
  /** phaseKey() -> best / last score */
  phases: Record<string, PhaseRecord>
  /** Word.word -> right / wrong counts */
  words: Record<string, WordStat>
}

export const MAX_FLASH_WORDS = 20000
const MAX_PHASES = 1000
const PHASE_KEY = /^[1-6]:[1-9]\d{0,2}$/

const isObj = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null && !Array.isArray(x)
const inRange = (x: unknown, hi: number): x is number => typeof x === 'number' && Number.isFinite(x) && x >= 0 && x <= hi

export const isEmptyProgress = (p: FlashProgress) => Object.keys(p.phases).length === 0 && Object.keys(p.words).length === 0

/** Untrusted input (file, sync blob): bad entries are dropped; undefined when nothing valid is left. */
export function sanitizeProgress(raw: unknown): FlashProgress | undefined {
  if (!isObj(raw)) return undefined
  const out: FlashProgress = { phases: {}, words: {} }
  if (isObj(raw.phases))
    for (const [k, r] of Object.entries(raw.phases).slice(0, MAX_PHASES))
      if (PHASE_KEY.test(k) && isObj(r) && inRange(r.best, 100) && inRange(r.last, 100) && inRange(r.at, 1e13))
        out.phases[k] = { best: Math.round(r.best), last: Math.round(r.last), at: r.at }
  if (isObj(raw.words))
    for (const [k, s] of Object.entries(raw.words).slice(0, MAX_FLASH_WORDS))
      if (k !== '' && k !== '__proto__' && k.length <= 32 && isObj(s) && inRange(s.right, 1e6) && inRange(s.wrong, 1e6) && inRange(s.at, 1e13))
        out.words[k] = { right: Math.trunc(s.right), wrong: Math.trunc(s.wrong), at: s.at }
  return isEmptyProgress(out) ? undefined : out
}

function mergeRecords<T>(a: Record<string, T>, b: Record<string, T>, pick: (x: T, y: T) => T): Record<string, T> {
  const out: Record<string, T> = { ...a }
  for (const [k, v] of Object.entries(b)) out[k] = Object.hasOwn(out, k) ? pick(out[k], v) : v
  return out
}

const mergePhase = (a: PhaseRecord, b: PhaseRecord): PhaseRecord => ({
  best: Math.max(a.best, b.best),
  // "last" follows the newer attempt; the same instant falls back to the higher score.
  last: a.at === b.at ? Math.max(a.last, b.last) : a.at > b.at ? a.last : b.last,
  at: Math.max(a.at, b.at),
})

// Counters only grow, so the larger one already contains the smaller: merging twice never double counts.
const mergeWord = (a: WordStat, b: WordStat): WordStat => ({
  right: Math.max(a.right, b.right),
  wrong: Math.max(a.wrong, b.wrong),
  at: Math.max(a.at, b.at),
})

/** Union of two devices' progress: commutative and idempotent; nothing is ever removed. */
export function mergeProgress(a: FlashProgress, b: FlashProgress): FlashProgress {
  return { phases: mergeRecords(a.phases, b.phases, mergePhase), words: mergeRecords(a.words, b.words, mergeWord) }
}

export const progressOf = (s: FlashStore): FlashProgress => ({ phases: s.phases, words: s.words })
