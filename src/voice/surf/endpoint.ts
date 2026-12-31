/** When is a try over? A single syllable ends soon, a word waits a little for its next syllable. Pure. */
import type { PitchFrame, Tone } from '../types'

export const END_SHORT = 320
/** a word: all syllables heard apart / run together and already long / maybe still to come */
export const END_WORD = 400
export const END_RUN_ON = 500
export const END_LONG = 800
export const MAX_TRY = 6000

export class Endpoint {
  private voicedMs = 0
  private silentMs = 0
  private pieces = 0
  private lastT = 0

  reset() {
    this.voicedMs = this.silentMs = this.pieces = this.lastT = 0
  }

  /** Feed the frames of a running utterance in order; true = close it now. */
  push(f: PitchFrame, tones: Tone[]): boolean {
    const step = Math.max(0, f.t - this.lastT) || 20
    this.lastT = f.t
    if (f.hz != null) {
      if (!this.voicedMs || this.silentMs >= 60) this.pieces++
      this.voicedMs += step
      this.silentMs = 0
    } else this.silentMs += step
    if (this.voicedMs <= 60) return false
    const n = tones.length
    // one long first syllable must not look like a finished word: only length far beyond that counts
    const wait = n < 2 ? END_SHORT
      : this.pieces >= n ? END_WORD
        : this.voicedMs >= n * 380 ? END_RUN_ON
          : END_LONG
    return this.silentMs >= wait
  }
}
