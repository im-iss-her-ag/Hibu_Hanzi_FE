// The way into Xứ Mực and out of it. Light: the first load knows the address, the land itself is another chunk.
// Lessons and land are two pages at two addresses; going from one to the other does not reload anything.
import { useSyncExternalStore } from 'react'
import { isWorld, placeUrl, type Place } from './place'

const listeners = new Set<() => void>()
function subscribe(l: () => void): () => void {
  listeners.add(l)
  window.addEventListener('popstate', l)
  return () => {
    listeners.delete(l)
    window.removeEventListener('popstate', l)
  }
}
const here = () => isWorld(window.location.pathname)
export const useInWorld = (): boolean => useSyncExternalStore(subscribe, here, () => false)

function travel(url: string, state: unknown) {
  window.history.pushState(state, '', url)
  listeners.forEach((l) => l())
}
/** Pages loaded from disk (the desktop app) have no addresses to go to. */
export const worldThere = (): boolean => window.location.protocol !== 'file:'
export const enterWorld = (to: Place = { realm: 0 }): void => travel(placeUrl(to), { muc: 1 })
/** To the lessons, or to the page of one character. */
export const leaveWorld = (hanzi?: string): void => travel(hanzi ? `/c/${encodeURIComponent(hanzi)}` : '/', null)
