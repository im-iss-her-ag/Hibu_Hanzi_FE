// App mode (Truyền thống | Flashcard): stored in localStorage, overridable with ?m=flash|classic.
import { APP_MODE_KEY, type AppMode } from './engine/types'

const isMode = (v: unknown): v is AppMode => v === 'classic' || v === 'flash'

export function readAppMode(): AppMode | null {
  try {
    const v = window.localStorage.getItem(APP_MODE_KEY)
    return isMode(v) ? v : null
  } catch {
    return null
  }
}

export function saveAppMode(m: AppMode): void {
  try {
    window.localStorage.setItem(APP_MODE_KEY, m)
  } catch {
    /* private mode / quota: the choice just is not remembered */
  }
}

const CHARACTER_PATH = /^\/(?:c|hanzi)\/[^/]+\/?$/

/**
 * A link to one character opens that character, not the welcome page and not Flashcard. `?c=` alone does not
 * move a Flashcard learner: the app leaves it in the address bar, so it says nothing about what they opened.
 */
export function modeForLink(url: Pick<URL, 'pathname' | 'searchParams'>, stored: AppMode | null): AppMode | null {
  if (CHARACTER_PATH.test(url.pathname)) return 'classic'
  if (stored === null && (url.searchParams.get('c') || url.searchParams.get('hanzi'))) return 'classic'
  return stored
}

/**
 * `?m=` wins (and is saved, then dropped from the URL); then a link to a character (this visit only, not saved);
 * then the stored value; otherwise null (chooser).
 */
export function initialAppMode(): AppMode | null {
  if (typeof window === 'undefined') return null
  try {
    const url = new URL(window.location.href)
    const q = url.searchParams.get('m')
    if (q !== null) {
      url.searchParams.delete('m')
      window.history.replaceState(window.history.state, '', url)
      if (isMode(q)) {
        saveAppMode(q)
        return q
      }
    }
  } catch {
    /* ignore a malformed URL */
  }
  return modeForLink(new URL(window.location.href), readAppMode())
}
