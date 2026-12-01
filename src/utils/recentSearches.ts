// Search picks the user opened from the search box, newest first (shown when the box is empty).
// Stored as { k: 'c' | 'w', t: text } — enough to reopen a result the way it was opened; labels are
// looked up from the bundle at render time so they never go stale.
export const RECENT_SEARCH_KEY = 'hibu_recent_searches_v1'
export const RECENT_SEARCH_MAX = 8

export interface RecentSearch {
  k: 'c' | 'w'
  t: string
}

const same = (a: RecentSearch, b: RecentSearch) => a.k === b.k && a.t === b.t

export function loadRecentSearches(): RecentSearch[] {
  try {
    const raw: unknown = JSON.parse(localStorage.getItem(RECENT_SEARCH_KEY) ?? '[]')
    if (!Array.isArray(raw)) return []
    const out: RecentSearch[] = []
    for (const e of raw) {
      if (!e || typeof e !== 'object') continue
      const { k, t } = e as Record<string, unknown>
      if ((k === 'c' || k === 'w') && typeof t === 'string' && t) {
        const item: RecentSearch = { k, t }
        if (!out.some((o) => same(o, item))) out.push(item)
      }
    }
    return out.slice(0, RECENT_SEARCH_MAX)
  } catch {
    return []
  }
}

export function saveRecentSearches(list: readonly RecentSearch[]): void {
  try {
    if (list.length === 0) localStorage.removeItem(RECENT_SEARCH_KEY)
    else localStorage.setItem(RECENT_SEARCH_KEY, JSON.stringify(list.slice(0, RECENT_SEARCH_MAX)))
  } catch {
    /* private mode / blocked storage: recents just don't persist */
  }
}

/** Put `item` first, dropping any earlier copy; persists and returns the new list. */
export function pushRecentSearch(item: RecentSearch): RecentSearch[] {
  const next = [item, ...loadRecentSearches().filter((o) => !same(o, item))].slice(0, RECENT_SEARCH_MAX)
  saveRecentSearches(next)
  return next
}

export function removeRecentSearch(item: RecentSearch): RecentSearch[] {
  const next = loadRecentSearches().filter((o) => !same(o, item))
  saveRecentSearches(next)
  return next
}
