import type { LearnData, RevlogEntry, SrsCard } from './srs'
import { TOMB_TTL_MS, cardTomb, knownTomb, normalize } from './srs'
import { mergeDaily, normalizeDaily } from './daily'
import type { DailyData } from './daily'
import { mergeProgress, sanitizeProgress, type FlashProgress } from '../flashcard/engine/progress'

/**
 * Conflict-safe merge of learning data from two devices (cross-device sync) — pure, no storage.
 *
 * Three-way: `base` is the copy both sides last agreed on (the server state at this device's last
 * successful sync). With a base, a key that existed in base but is missing on one side was deleted
 * there, and the deletion propagates — unless the other side changed it after base (edit beats
 * delete, so no review progress is lost). Without a base (first sync, file import) it is a union.
 *
 *   cards          per key, newer `m` (last modified) wins; tie → more advanced card
 *   known          per key, earliest "marked known" time wins
 *   favorites      ordered set; local order first, then remote additions
 *   revlog         union by (h, t), sorted by time, capped like srs.ts
 *   newIntroduced  per day: max of the legacy totals, raised to the sum of the per-device counters `nd`
 *                  (each device's own count is max-merged, devices are summed => the daily limit counts
 *                  across devices; data without `nd` falls back to plain max)
 *   del            tombstones "c:key" / "k:hanzi" -> deletion time (max per key, pruned after 180 days);
 *                  an item survives only if its own time (card m / known time) is > its tombstone, so an
 *                  older file or a stale device cannot resurrect it, while a later re-add still works
 *   daily          hibu_daily_v1 (daily.ts mergeDaily): activity per day max, newest settings win
 *   flash          flashcard progress (progress.ts mergeProgress): a union, larger counters / best score win
 */

export interface SyncSnapshot {
  cards: Record<string, SrsCard>
  known: Record<string, number>
  revlog: RevlogEntry[]
  newIntroduced: Record<string, number>
  favorites: string[]
  /** Tombstones (see srs.ts LearnData.del); absent in older snapshots. */
  del?: Record<string, number>
  /** Per-device new-card counters (see srs.ts LearnData.nd); absent in older snapshots. */
  nd?: Record<string, Record<string, number>>
  /** "Học hôm nay" store; absent in snapshots written before it existed. */
  daily?: DailyData
  /** Flashcard progress; absent in snapshots from older clients (which never removes the local copy). */
  flash?: FlashProgress
}

const REVLOG_MAX = 5000

export const cardTime = (c: SrsCard) => c.m ?? c.lastReview ?? c.added

/** True when `a` should replace `b`. */
function newer(a: SrsCard, b: SrsCard): boolean {
  const ta = cardTime(a)
  const tb = cardTime(b)
  if (ta !== tb) return ta > tb
  const ra = a.lastReview ?? -1
  const rb = b.lastReview ?? -1
  if (ra !== rb) return ra > rb
  return a.step > b.step || (a.step === b.step && a.reps > b.reps)
}

const same = (a: SrsCard, b: SrsCard) => cardTime(a) === cardTime(b) && a.reps === b.reps && a.step === b.step && a.due === b.due

function mergeMap<V>(
  local: Record<string, V>,
  remote: Record<string, V>,
  base: Record<string, V> | null,
  pick: (l: V, r: V) => V,
  changedSince: (v: V, b: V) => boolean,
): Record<string, V> {
  const out: Record<string, V> = {}
  const keys = new Set([...Object.keys(local), ...Object.keys(remote)])
  for (const k of keys) {
    if (k === '__proto__') continue
    const inL = Object.hasOwn(local, k)
    const inR = Object.hasOwn(remote, k)
    const inB = !!base && Object.hasOwn(base, k)
    if (inL && inR) out[k] = pick(local[k], remote[k])
    else {
      const only = inL ? local[k] : remote[k]
      // Present in base but gone on one side = deleted there. Keep it only if the surviving side
      // changed it after base (edit beats delete).
      if (inB && !changedSince(only, base![k])) continue
      out[k] = only
    }
  }
  return out
}

function mergeDel(a?: Record<string, number>, b?: Record<string, number>): Record<string, number> | undefined {
  const out: Record<string, number> = {}
  const cutoff = Date.now() - TOMB_TTL_MS
  for (const src of [a, b])
    for (const [k, t] of Object.entries(src ?? {})) if (t >= cutoff && k !== '__proto__') out[k] = Math.max(out[k] ?? 0, t)
  return Object.keys(out).length ? out : undefined
}

/** Per device and day max (a device's own counter only grows); old days dropped. */
function mergeNd(a?: SyncSnapshot['nd'], b?: SyncSnapshot['nd']): SyncSnapshot['nd'] {
  const out: Record<string, Record<string, number>> = {}
  const minDay = dayKeyOf(Date.now() - 30 * 86_400_000)
  for (const src of [a, b])
    for (const [dev, days] of Object.entries(src ?? {}))
      for (const [d, n] of Object.entries(days)) if (d >= minDay && dev !== '__proto__') (out[dev] ??= {})[d] = Math.max(out[dev]?.[d] ?? 0, n)
  return Object.keys(out).length ? out : undefined
}
function dayKeyOf(t: number): string {
  const d = new Date(t)
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`
}

/** Drop items whose own time is not newer than their tombstone. */
function alive<V>(m: Record<string, V>, del: Record<string, number> | undefined, tomb: (k: string) => string, timeOf: (v: V) => number): Record<string, V> {
  if (!del) return m
  const out: Record<string, V> = {}
  for (const [k, v] of Object.entries(m)) {
    const t = del[tomb(k)]
    if (t === undefined || timeOf(v) > t) out[k] = v
  }
  return out
}

export function mergeSnapshots(local: SyncSnapshot, remote: SyncSnapshot, base: SyncSnapshot | null): SyncSnapshot {
  const del = mergeDel(local.del, remote.del)
  // Filter each side BEFORE picking, so a re-added item (newer than the tombstone) is not masked by a
  // stale copy on the other side (known keeps the earliest time, which would otherwise lose to the tombstone).
  const lCards = alive(local.cards, del, cardTomb, cardTime)
  const rCards = alive(remote.cards, del, cardTomb, cardTime)
  const lKnown = alive(local.known, del, knownTomb, (t) => t)
  const rKnown = alive(remote.known, del, knownTomb, (t) => t)
  const cards = mergeMap(
    lCards,
    rCards,
    base?.cards ?? null,
    (l, r) => (newer(r, l) ? r : l),
    (v, b) => !same(v, b),
  )
  const known = mergeMap(
    lKnown,
    rKnown,
    base?.known ?? null,
    (l, r) => Math.min(l, r),
    (v, b) => v !== b,
  )

  const baseFav = new Set(base?.favorites ?? [])
  const localFav = new Set(local.favorites)
  const remoteFav = new Set(remote.favorites)
  const favorites: string[] = []
  for (const f of [...local.favorites, ...remote.favorites]) {
    if (favorites.includes(f)) continue
    if (baseFav.has(f) && (!localFav.has(f) || !remoteFav.has(f))) continue // removed on one side
    favorites.push(f)
  }

  const seen = new Set<string>()
  const revlog: RevlogEntry[] = []
  for (const e of [...local.revlog, ...remote.revlog]) {
    const id = `${e.h}|${e.t}`
    if (seen.has(id)) continue
    seen.add(id)
    revlog.push(e)
  }
  // Same instant: order by character, so both devices end up with the identical list.
  revlog.sort((a, b) => a.t - b.t || (a.h < b.h ? -1 : a.h > b.h ? 1 : 0))

  const newIntroduced: Record<string, number> = { ...local.newIntroduced }
  for (const [d, n] of Object.entries(remote.newIntroduced)) newIntroduced[d] = Math.max(newIntroduced[d] ?? 0, n)
  const nd = mergeNd(local.nd, remote.nd)
  if (nd) {
    const sums: Record<string, number> = {}
    for (const days of Object.values(nd)) for (const [d, n] of Object.entries(days)) sums[d] = (sums[d] ?? 0) + n
    for (const [d, n] of Object.entries(sums)) newIntroduced[d] = Math.max(newIntroduced[d] ?? 0, n)
  }

  const out: SyncSnapshot = { cards, known, revlog: revlog.slice(-REVLOG_MAX), newIntroduced, favorites }
  if (del) out.del = del
  if (nd) out.nd = nd
  const daily = local.daily && remote.daily ? mergeDaily(local.daily, remote.daily) : (local.daily ?? remote.daily)
  if (daily) out.daily = daily
  const flash = local.flash && remote.flash ? mergeProgress(local.flash, remote.flash) : (local.flash ?? remote.flash)
  if (flash) out.flash = flash
  return out
}

/** Sanitize an untrusted snapshot (decrypted sync blob, backup file) through srs.normalize. */
export function sanitizeSnapshot(raw: unknown): SyncSnapshot {
  const r = (raw && typeof raw === 'object' ? raw : {}) as Record<string, unknown>
  const d = normalize({ version: 1, cards: r.cards, known: r.known, revlog: r.revlog, newIntroduced: r.newIntroduced, del: r.del, nd: r.nd })
  const favorites = Array.isArray(r.favorites)
    ? [...new Set(r.favorites.filter((x): x is string => typeof x === 'string' && x !== '' && x.length <= 64))]
    : []
  const out: SyncSnapshot = { cards: d.cards, known: d.known, revlog: d.revlog, newIntroduced: d.newIntroduced, favorites }
  if (d.del) out.del = d.del
  if (d.nd) out.nd = d.nd
  if (r.daily && typeof r.daily === 'object' && !Array.isArray(r.daily)) out.daily = normalizeDaily(r.daily)
  const flash = sanitizeProgress(r.flash)
  if (flash) out.flash = flash
  return out
}

export function snapshotOf(d: LearnData, favorites: string[], daily?: DailyData, flash?: FlashProgress): SyncSnapshot {
  const out: SyncSnapshot = { cards: d.cards, known: d.known, revlog: d.revlog, newIntroduced: d.newIntroduced, favorites: [...favorites] }
  if (d.del) out.del = d.del
  if (d.nd) out.nd = d.nd
  if (daily) out.daily = daily
  if (flash) out.flash = flash
  return out
}

/** Stable comparison, so an unchanged merge result does not trigger a write/upload. */
export function snapshotsEqual(a: SyncSnapshot, b: SyncSnapshot): boolean {
  return stableStringify(a) === stableStringify(b)
}
function stableStringify(v: unknown): string {
  if (Array.isArray(v)) return `[${v.map(stableStringify).join(',')}]`
  if (v && typeof v === 'object') {
    const o = v as Record<string, unknown>
    return `{${Object.keys(o)
      .filter((k) => o[k] !== undefined)
      .sort()
      .map((k) => `${JSON.stringify(k)}:${stableStringify(o[k])}`)
      .join(',')}}`
  }
  return JSON.stringify(v)
}
