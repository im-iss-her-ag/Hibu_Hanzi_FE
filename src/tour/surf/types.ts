/**
 * "Mực lướt thanh": the voice steers the squid along the wave of a tone. Contract between
 *   src/voice/surf/   what to say, microphone, splitting a word, the verdict (no drawing)
 *   src/tour/surf/    the sea, the squid, the words on screen (no measuring)
 * Change it only by agreement with the lead.
 */
import type { ContourPoint, EngineError, Tone } from '../../voice/types'

export interface SurfSyllable {
  /** '' when practising a bare syllable. */
  hanzi: string
  /** As in the dictionary: 'nǐ'. */
  written: string
  /** As it is said here, after sandhi: 'ní' in 你好. */
  spoken: string
  tone: Tone
  /** Also accepted, where the spoken form is uncertain. */
  alt: Tone | null
}

/** Three levels and "not heard"; never a number: the machine is not that exact. */
export type Verdict = 'good' | 'near' | 'again' | 'unheard'

export interface SyllableResult {
  verdict: Verdict
  detected: Tone | null
  /** What was said, x 0..1 within the syllable, y 1..5 (Chao). */
  contour: ContourPoint[]
}

export interface SurfResult {
  /** The worst of its syllables. */
  verdict: Verdict
  syllables: SyllableResult[]
  /** One sentence, about the syllable to mend first. */
  tip: string
}

/** Read on every animation frame, never through React state. */
export interface SurfLive {
  /** Pitch now, 1..5 (may overshoot a little); null = no voice. */
  chao: number | null
  /** ms since the voice began; 0 while waiting. */
  t: number
  /** 0..1 */
  level: number
  /** The run so far, for the trail. */
  trail: { t: number; chao: number | null }[]
}

export type SurfPhase =
  | 'off' // microphone not asked for yet, or closed
  | 'asking' // the browser shows its permission question
  | 'warmup' // learning how high and low this voice goes
  | 'ready' // listening, waiting for the voice
  | 'voiced' // speaking now
  | 'result' // verdict in; the microphone stays open but does not judge until again()
  | 'error'

export interface SurfSession {
  phase: SurfPhase
  syllables: SurfSyllable[]
  live: { readonly current: SurfLive }
  result: SurfResult | null
  /** 'warmup': what to say now, and how far along. */
  warmup: { say: string; step: number; total: number } | null
  /** Something is off with the sound while listening. */
  hint: 'quiet' | 'noisy' | 'muted' | 'interrupted' | null
  error: { code: EngineError; title: string; body: string; canRetry: boolean } | null
  /** Opens the microphone (from a tap). */
  start: () => void
  /** Closes it. */
  stop: () => void
  /** Clears the verdict and listens again. */
  again: () => void
  skipWarmup: () => void
  redoWarmup: () => void
  /** The sample is playing: nothing heard meanwhile is judged. */
  setHushed: (on: boolean) => void
}

/** src/voice/surf/useSurf.ts */
export type UseSurf = (target: { hanzi: string; pinyin: string }) => SurfSession

/** src/tour/surf/Surf.tsx: fills its parent. */
export interface SurfProps {
  hanzi: string
  pinyin: string
  /** Every verdict but 'unheard'. */
  onResult?: (verdict: Verdict) => void
  /** Shown as the way on once there is a verdict, and as the way out before. */
  onNext?: () => void
  nextLabel?: string
  skipLabel?: string
}
