// From a persona's voice to one sentence. Pure: the numbers and the random source are passed in.
import type { Moment } from '../cast/types'

export interface Facts {
  /** Local hour 0..23. */
  hour: number
  /** New characters learned today / still to learn today; review cards waiting; days away. */
  done?: number
  left?: number
  due?: number
  away?: number
  /** Who sat here before this one. */
  who?: string
}

/**
 * The line with its real numbers, or null when it names one there is nothing to say about: a number that is missing
 * or 0 retires the line. The hour is said the way people say it, 1 to 12.
 */
export function fill(line: string, facts: Facts): string | null {
  let said = true
  const out = line.replace(/\{(done|left|due|away|hour|who)\}/g, (_, key: keyof Facts) => {
    const n = key === 'hour' ? facts.hour % 12 || 12 : (facts[key] ?? 0)
    if (!n) said = false
    return String(n)
  })
  return said ? out : null
}

export interface Pick {
  /** Said a moment ago: take something else if there is anything else. */
  avoid: readonly string[]
  /** true = from the gentle first half, false = from the livelier second (see voice/r1.ts). */
  warm?: boolean
  /** Longest it may be, numbers filled in. */
  max?: number
  random: () => number
}

/** One line that fits, as written (fill it when it is shown). null = nothing fits. */
export function pickLine(lines: readonly string[], facts: Facts, { avoid, warm, max = Infinity, random }: Pick): string | null {
  const fits = (l: string) => {
    const text = fill(l, facts)
    return text !== null && text.length <= max
  }
  const all = lines.filter(fits)
  const half = warm === undefined ? all : (warm ? lines.slice(0, Math.ceil(lines.length / 2)) : lines.slice(Math.floor(lines.length / 2))).filter(fits)
  const fresh = (list: readonly string[]) => list.filter((l) => !avoid.includes(l))
  const from = [fresh(half), fresh(all), all].find((list) => list.length)
  return from ? from[Math.floor(random() * from.length)] : null
}

export interface Day {
  hour: number
  /** Late enough to be told to go to bed (soul/brain isNight). */
  night: boolean
  done: number
  left: number
  /** Days without a lesson, and whether that is long enough to be greeted as a return. */
  away: boolean
  /** Characters were learned while this screen was up. */
  learnedNow: boolean
  /** The last session went badly. */
  forgot: boolean
  /** Not yet greeted today. */
  greet: boolean
}

/** Which moment Hôm nay is in: what the headline talks about. */
export function todayMoment(d: Day): Moment {
  if (d.away && d.done === 0) return 'back'
  if (d.night) return 'late'
  if (d.left === 0 && d.done > 0) return 'done'
  if (d.learnedNow) return 'learned'
  if (d.forgot) return 'slips'
  if (d.hour >= 18 && d.done === 0 && d.left > 0) return 'evening'
  return d.greet ? 'hello' : 'idle'
}
