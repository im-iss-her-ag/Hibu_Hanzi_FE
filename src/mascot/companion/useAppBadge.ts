import { useEffect } from 'react'
import { dueCount, getLearnData, subscribeLearnData } from '../../learn/srs'

/** Installed app: the number of cards due on the app icon. Silent where the Badging API is missing. */
export function useAppBadge(): void {
  useEffect(() => {
    if (!('setAppBadge' in navigator)) return
    let last = -1
    const update = () => {
      const due = dueCount(getLearnData())
      if (due === last) return
      last = due
      void (due ? navigator.setAppBadge(due) : navigator.clearAppBadge()).catch(() => {})
    }
    update()
    const off = subscribeLearnData(update)
    // Cards come due as time passes, without any change to the data.
    const timer = window.setInterval(update, 60_000)
    document.addEventListener('visibilitychange', update)
    return () => {
      off()
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', update)
    }
  }, [])
}
