// Sound timing for the flashcard screens: an effect never talks over a spoken word.
import { getSpeakingText, onSpeakingChange } from '../utils/speech'

const EFFECT_MS = 420
let effectAt = -EFFECT_MS

/** Play an effect now, or right after the word being spoken (dropped if that takes too long). Returns a cancel. */
export function whenQuiet(effect: () => void, maxWait = 1200): () => void {
  const play = () => {
    effectAt = performance.now()
    effect()
  }
  if (getSpeakingText() === null) {
    play()
    return () => {}
  }
  const stop = () => {
    off()
    window.clearTimeout(timer)
  }
  const off = onSpeakingChange(() => {
    if (getSpeakingText() !== null) return
    stop()
    play()
  })
  const timer = window.setTimeout(stop, maxWait)
  return stop
}

/** How long a pronunciation should wait so the last effect has finished. */
export const effectGap = (): number => Math.max(0, EFFECT_MS - (performance.now() - effectAt))
