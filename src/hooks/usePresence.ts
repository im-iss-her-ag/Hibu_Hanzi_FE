import { useEffect, useRef, useState } from 'react'

export type PresenceState = 'enter' | 'open' | 'exit'

/**
 * Keeps an element mounted while its exit animation plays.
 * Unmount happens on animationend/transitionend of the node, or after `exitMs + 60` as a fallback
 * (animation:none / reduced motion never fire animationend).
 */
export function usePresence<T extends HTMLElement = HTMLElement>(open: boolean, opts: { exitMs?: number; onExited?: () => void } = {}) {
  const exitMs = opts.exitMs ?? 200
  const [mounted, setMounted] = useState(open)
  const [state, setState] = useState<PresenceState>(open ? 'open' : 'exit')
  const ref = useRef<T | null>(null)
  const onExited = useRef(opts.onExited)
  onExited.current = opts.onExited

  useEffect(() => {
    if (open) {
      setMounted(true)
      setState('enter')
      const r = requestAnimationFrame(() => requestAnimationFrame(() => setState('open')))
      return () => cancelAnimationFrame(r)
    }
    if (!mounted) return
    setState('exit')
    let done = false
    const finish = () => {
      if (done) return
      done = true
      setMounted(false)
      onExited.current?.()
    }
    const el = ref.current
    const onEnd = (e: Event) => { if (e.target === el) finish() }
    el?.addEventListener('animationend', onEnd)
    el?.addEventListener('transitionend', onEnd)
    const t = window.setTimeout(finish, exitMs + 60)
    return () => {
      window.clearTimeout(t)
      el?.removeEventListener('animationend', onEnd)
      el?.removeEventListener('transitionend', onEnd)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [open])

  return { mounted, state, ref, exiting: state === 'exit' }
}
