// Pure rules for keeping the cached dictionary bundle up to date (GET /bundle?since=<version>).
import type { Bundle } from '../core/types'

export type BundleFetcher = (since?: string) => Promise<unknown>

const isObject = (x: unknown): x is Record<string, unknown> => typeof x === 'object' && x !== null
const every = (x: unknown, ok: (row: Record<string, unknown>) => boolean) =>
  Array.isArray(x) && x.every((row) => isObject(row) && ok(row))

/** Shape check for anything coming from the network or from storage. */
export function isBundle(x: unknown): x is Bundle {
  return (
    isObject(x) &&
    typeof x.version === 'string' &&
    x.version !== '' &&
    every(x.characters, (c) => typeof c.hanzi === 'string' && Array.isArray(c.readings) && Array.isArray(c.parts)) &&
    every(x.words, (w) => typeof w.word === 'string') &&
    every(x.components, (k) => typeof k.form === 'string')
  )
}

/** A bundle worth showing on its own (a delta may legitimately be empty, a full bundle may not). */
export const isFullBundle = (x: unknown): x is Bundle => isBundle(x) && x.characters.length > 0 && !x.offline

/** Versions are increasing integers written as strings; anything else is not comparable. */
export function isOlder(version: string, than: string): boolean {
  if (!/^\d+$/.test(version) || !/^\d+$/.test(than)) return false
  return version.length !== than.length ? version.length < than.length : version < than
}

function upsert<T>(base: T[], changed: T[], removed: string[], key: (row: T) => string): T[] {
  if (changed.length === 0 && removed.length === 0) return base
  const gone = new Set(removed)
  const next = new Map(changed.map((row) => [key(row), row]))
  const out: T[] = []
  for (const row of base) {
    const k = key(row)
    const replacement = next.get(k)
    // A row both removed and sent again was re-created: the new copy wins.
    if (replacement) {
      out.push(replacement)
      next.delete(k)
    } else if (!gone.has(k)) out.push(row)
  }
  return out.concat([...next.values()])
}

/** Applies a delta. Returns `base` itself when nothing changed, so callers can skip work. */
export function mergeBundle(base: Bundle, delta: Bundle): Bundle {
  const characters = upsert(base.characters, delta.characters, delta.removed?.characters ?? [], (c) => c.hanzi)
  const words = upsert(base.words, delta.words, delta.removed?.words ?? [], (w) => w.word)
  // Components are always sent in full.
  const components =
    JSON.stringify(base.components) === JSON.stringify(delta.components) ? base.components : delta.components
  if (characters === base.characters && words === base.words && components === base.components && delta.version === base.version) {
    return base
  }
  return { version: delta.version, characters, words, components, removed: { characters: [], words: [] } }
}

export async function fetchFull(fetchBundle: BundleFetcher): Promise<Bundle> {
  const full = await fetchBundle()
  if (!isFullBundle(full)) throw new Error('unusable bundle')
  return full
}

/** The server refused the `since` value itself (not a rate limit or an outage). */
function rejectedSince(error: unknown): boolean {
  const status = isObject(error) ? error.status : undefined
  return typeof status === 'number' && status >= 400 && status < 500 && status !== 429
}

/**
 * Brings `cached` up to date: delta when possible, full download when the server rejects our version,
 * answers with something unusable or is behind us (re-seeded database). Network errors are thrown.
 */
export async function refreshBundle(cached: Bundle, fetchBundle: BundleFetcher): Promise<Bundle> {
  let delta: unknown
  try {
    delta = await fetchBundle(cached.version)
  } catch (error) {
    if (!rejectedSince(error)) throw error
    return fetchFull(fetchBundle)
  }
  if (!isBundle(delta) || isOlder(delta.version, cached.version)) return fetchFull(fetchBundle)
  return mergeBundle(cached, delta)
}
