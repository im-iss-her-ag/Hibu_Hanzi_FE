import { getLearnData, normalize, replaceLearnData } from './srs'
import type { LearnData } from './srs'
import { flashProgress, replaceFlash } from '../flashcard/engine/live'
import { sanitizeProgress, type FlashProgress } from '../flashcard/engine/progress'

/**
 * Safety net for destructive operations: one local snapshot (hibu_srs_v1_prev) taken right before an
 * import "Ghi đè" or a sync merge that would drop more than DROP_RATIO of cards / known entries.
 * Only one slot (the newest). Never synced and not part of backups; hibu_daily_v1 is not included.
 * Flashcard progress is kept alongside, because "Ghi đè" replaces it too.
 */

export const PREV_KEY = 'hibu_srs_v1_prev'
export const PREV_TTL_MS = 7 * 86_400_000
export const DROP_RATIO = 0.2
/** Below this many removed entries a drop is never "big" (tiny data sets are not worth a prompt). */
export const DROP_MIN = 5

export type SnapshotReason = 'overwrite' | 'sync' | 'restore'

interface Stored {
  t: number
  reason: SnapshotReason
  srs: LearnData
  favorites: string[]
  flash?: FlashProgress
}

export interface PrevSnapshot {
  t: number
  reason: SnapshotReason
  cards: number
  known: number
  favorites: number
}

/** Saves the current learn data. Returns false when it could not be stored (quota / blocked). Empty data is not saved (returns true: nothing to lose). */
export function saveSnapshot(reason: SnapshotReason, favorites: string[], now = Date.now()): boolean {
  const srs = getLearnData()
  const flash = flashProgress()
  if (!Object.keys(srs.cards).length && !Object.keys(srs.known).length && !flash) return true
  try {
    const s: Stored = { t: now, reason, srs, favorites: [...favorites], ...(flash ? { flash } : {}) }
    localStorage.setItem(PREV_KEY, JSON.stringify(s))
    return true
  } catch {
    return false
  }
}

function read(): Stored | null {
  try {
    const raw = localStorage.getItem(PREV_KEY)
    if (!raw) return null
    const o: unknown = JSON.parse(raw)
    if (!o || typeof o !== 'object') return null
    const r = o as Record<string, unknown>
    if (typeof r.t !== 'number' || !Number.isFinite(r.t)) return null
    const reason: SnapshotReason = r.reason === 'sync' || r.reason === 'restore' ? r.reason : 'overwrite'
    const favorites = Array.isArray(r.favorites) ? r.favorites.filter((x): x is string => typeof x === 'string') : []
    const flash = sanitizeProgress(r.flash)
    return { t: r.t, reason, srs: normalize(r.srs), favorites, ...(flash ? { flash } : {}) }
  } catch {
    return null
  }
}

/** The snapshot if it is younger than 7 days, else null (it is kept in storage until replaced). */
export function getPrevSnapshot(now = Date.now()): PrevSnapshot | null {
  const s = read()
  if (!s || now - s.t > PREV_TTL_MS || s.t > now + 60_000) return null
  return { t: s.t, reason: s.reason, cards: Object.keys(s.srs.cards).length, known: Object.keys(s.srs.known).length, favorites: s.favorites.length }
}

/**
 * Puts the snapshot back. The current state is snapshotted first, so a restore can itself be undone
 * once. Returns the favorites to restore, or null when there is no (valid, fresh) snapshot or the
 * current state could not be saved first.
 */
export function restorePrevSnapshot(currentFavorites: string[], now = Date.now()): string[] | null {
  const s = read()
  if (!s || !getPrevSnapshot(now)) return null
  const cur = getLearnData()
  if (!saveSnapshot('restore', currentFavorites, now)) return null
  replaceLearnData({ ...s.srs, lastBackup: cur.lastBackup })
  replaceFlash(s.flash)
  return s.favorites
}

export interface DropInfo {
  cardsBefore: number
  cardsAfter: number
  knownBefore: number
  knownAfter: number
}

const big = (before: number, after: number) => before - after >= DROP_MIN && (before - after) / before > DROP_RATIO

/** True when going from `before` to `after` removes more than 20% of the cards or of the known entries. */
export function isBigDrop(i: DropInfo): boolean {
  return big(i.cardsBefore, i.cardsAfter) || big(i.knownBefore, i.knownAfter)
}
