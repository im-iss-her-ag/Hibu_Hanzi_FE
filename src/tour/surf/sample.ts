// The native sample, told to the drawing syllable by syllable so the squid can ride in time with it.
import { getSpeakingText, onSpeakingChange, speakChinese, stopChinese } from '../../utils/speech'
import type { SurfSyllable } from './types'
import type { Wave } from './waves'

export interface Ride {
  /** The wave being ridden, or waited for. */
  index: number
  /** 0 while the sound is still loading. */
  startedAt: number
  dur: number
}

// The recordings are slow teaching voices, about a second each; the system voice reading a whole word is quicker.
const recorded = (w: Wave) => ({ 1: 900, 2: 1150, 3: 1150, 4: 1000, 5: 500 }[w.tone])
const read = (w: Wave) => (w.tone === 5 ? 300 : 460)
/** What each recording really took, learned the first time it plays. */
const took = new Map<string, number>()

export function playSample(
  syllables: SurfSyllable[],
  waves: Wave[],
  audible: boolean,
  ride: { current: Ride | null },
  done: () => void,
): () => void {
  let off: (() => void) | null = null
  let timers: number[] = []
  let dead = false
  const later = (ms: number, fn: () => void) => void timers.push(window.setTimeout(fn, ms))
  const clear = () => {
    off?.()
    off = null
    timers.forEach(clearTimeout)
    timers = []
  }
  const end = () => {
    ride.current = null
    done()
  }

  /** Say `text` (or nothing) and ride waves [from, to). */
  const part = (from: number, to: number, text: string, hint: string | undefined, next: () => void) => {
    const length = (i: number) => (to - from > 1 ? read(waves[i]) : (took.get(text) ?? recorded(waves[i])))
    clear()
    ride.current = { index: from, startedAt: 0, dur: 0 }
    let began = false
    let over = false
    let total = 0
    for (let i = from; i < to; i++) total += length(i)
    let startedAt = 0
    const finish = () => {
      if (dead || over) return
      over = true
      clear()
      later(200, next)
    }
    const roll = (i: number) => {
      if (dead || over) return
      ride.current = { index: i, startedAt: performance.now(), dur: length(i) }
      if (i + 1 < to) later(length(i), () => roll(i + 1))
    }
    const begin = () => {
      if (began || dead) return
      began = true
      startedAt = performance.now()
      roll(from)
      // The sound says when it is over; this is the limit if it never does.
      later(audible ? total + 1200 : total + 100, finish)
    }
    if (!audible) return begin()
    let heard = false
    const listen = () => {
      if (getSpeakingText() === text) {
        heard = true
        begin()
      } else if (heard) {
        off?.()
        off = null
        const lasted = performance.now() - startedAt
        // A call that only stopped the sound tells nothing about its length.
        if (to - from === 1 && lasted > 300 && lasted < 2600) took.set(text, lasted)
        // Still give the ride time to be read.
        later(Math.max(0, startedAt + Math.min(total * 0.8, 800 * (to - from)) - performance.now()), finish)
      }
    }
    speakChinese(text, 1, hint)
    off = onSpeakingChange(listen)
    listen()
    // No sound came (no voice, offline): ride in silence rather than hang.
    later(1300, begin)
  }

  const one = (i: number) => (i >= syllables.length ? end() : part(i, i + 1, syllables[i].spoken, undefined, () => one(i + 1)))

  // No recording of a light syllable exists: a word that has one is read whole by the system voice.
  if (syllables.length > 1 && syllables.some((s) => s.tone === 5)) {
    part(0, syllables.length, syllables.map((s) => s.hanzi).join(''), syllables.map((s) => s.spoken).join(' '), end)
  } else if (syllables.length === 1 && syllables[0].tone === 5 && syllables[0].hanzi) {
    part(0, 1, syllables[0].hanzi, syllables[0].spoken, end)
  } else one(0)

  return () => {
    dead = true
    clear()
    ride.current = null
    if (audible) stopChinese()
  }
}
