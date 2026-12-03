/**
 * iOS Safari 16.4+ Audio Session: speech.ts sets type='playback' (so the mute switch does not silence audio), but per the
 * W3C spec a microphone track is ENDED unless the type is 'play-and-record' or 'auto'. Every mic user wraps its capture in
 * beginCapture()/endCapture() (ref counted; call beginCapture synchronously inside the tap, before any await).
 */
type AS = { type: string }
const session = (): AS | null => (typeof navigator !== 'undefined' ? (navigator as unknown as { audioSession?: AS }).audioSession ?? null : null)

let count = 0
let prev = 'playback'

export function beginCapture(): void {
  if (count++ === 0) {
    const s = session()
    if (!s) return
    try {
      prev = s.type || 'playback'
      s.type = 'play-and-record'
    } catch { /* unsupported value */ }
  }
}

export function endCapture(): void {
  if (count === 0) return
  if (--count === 0) {
    const s = session()
    if (!s) return
    try { s.type = prev || 'playback' } catch { /* ignore */ }
  }
}
