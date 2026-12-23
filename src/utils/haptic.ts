// Tiny vibration feedback for Android. No-op where navigator.vibrate is missing (iOS) or when the
// user asked for reduced motion.
const ok = (): boolean =>
  typeof navigator !== 'undefined' &&
  typeof navigator.vibrate === 'function' &&
  !(typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches)

export const haptic = {
  tap(): void {
    if (ok()) navigator.vibrate(8)
  },
  error(): void {
    if (ok()) navigator.vibrate([10, 40, 10])
  },
  /** The seal lands (end of a session). */
  stamp(): void {
    if (ok()) navigator.vibrate(20)
  },
}
