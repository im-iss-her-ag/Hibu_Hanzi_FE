import { useEffect, useRef, useState } from 'react'
import { prefersReducedMotion } from '../hooks/useSwipe'

/** Counts from 0 (or the previous value) to `value`. The final number is exact; reduced motion shows it at once. */
export function useCountUp(value: number, { duration = 700, delay = 0 }: { duration?: number; delay?: number } = {}): number {
  const [shown, setShown] = useState(() => (prefersReducedMotion() ? value : 0))
  const from = useRef(0)
  useEffect(() => {
    if (prefersReducedMotion() || from.current === value) {
      from.current = value
      setShown(value)
      return
    }
    const start = from.current
    let raf = 0
    let t0 = 0
    const step = (t: number) => {
      t0 ||= t
      const p = Math.min(1, (t - t0) / duration)
      const n = Math.round(start + (value - start) * (1 - (1 - p) ** 3))
      from.current = n
      setShown(n)
      if (p < 1) raf = requestAnimationFrame(step)
    }
    const timer = window.setTimeout(() => { raf = requestAnimationFrame(step) }, delay)
    return () => {
      window.clearTimeout(timer)
      cancelAnimationFrame(raf)
    }
  }, [value, duration, delay])
  return shown
}
