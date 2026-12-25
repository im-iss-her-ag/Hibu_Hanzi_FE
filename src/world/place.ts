// Where in Xứ Mực one is, kept in the address (/muc?vuc=8&ai=742&so=1&lam=ngam): Back walks back, a link can be sent to a friend.
import { useCallback, useEffect, useState } from 'react'

export interface Place {
  /** 1..10; 0 = the map. */
  realm: number
  /** Somebody to walk up to. */
  who?: number
  /** The roll of everybody lies open over it. */
  roll?: boolean
  /** Playing hide and seek, or only looking. */
  doing?: 'tim' | 'ngam'
}
export const PATH = '/muc'
export const isWorld = (pathname: string): boolean => /^\/muc\/?$/.test(pathname)

export function readPlace(url: URL = new URL(window.location.href)): Place {
  const realm = Number(url.searchParams.get('vuc'))
  const who = Number(url.searchParams.get('ai'))
  const doing = url.searchParams.get('lam')
  return {
    realm: Number.isInteger(realm) && realm >= 1 && realm <= 10 ? realm : 0,
    who: Number.isInteger(who) && who >= 1 && who <= 1000 ? who : undefined,
    roll: url.searchParams.has('so') || undefined,
    doing: doing === 'tim' || doing === 'ngam' ? doing : undefined,
  }
}
export function placeUrl({ realm, who, roll, doing }: Place): string {
  const q = new URLSearchParams()
  if (realm) q.set('vuc', String(realm))
  if (who) q.set('ai', String(who))
  if (roll) q.set('so', '1')
  if (realm && doing) q.set('lam', doing)
  const s = q.toString()
  return PATH + (s ? `?${s}` : '')
}

export function usePlace(): { place: Place; go: (to: Place, instead?: boolean) => void; back: () => void } {
  const [place, setPlace] = useState(readPlace)
  useEffect(() => {
    const onPop = () => isWorld(window.location.pathname) && setPlace(readPlace())
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])
  /** `instead`: Back does not lead here again. */
  const go = useCallback((to: Place, instead = false) => {
    if (instead) window.history.replaceState(window.history.state, '', placeUrl(to))
    else window.history.pushState({ muc: (window.history.state?.muc ?? 0) + 1 }, '', placeUrl(to))
    setPlace(to)
  }, [])
  /** Close what was opened last: the address remembers how one came in, unless it was by a link. */
  const back = useCallback(() => {
    if (window.history.state?.muc) window.history.back()
    else {
      const to = { realm: readPlace().realm }
      window.history.replaceState(null, '', placeUrl(to))
      setPlace(to)
    }
  }, [])
  return { place, go, back }
}
