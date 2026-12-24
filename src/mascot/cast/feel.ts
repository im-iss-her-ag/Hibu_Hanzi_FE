// How a persona takes what just happened (bible, section 5). Pure: a point in (pleasure, arousal, dominance) starts
// from the DNA, an event pushes it, what the persona wants and fears bend the push, and it cools back down.
import type { SoulMood } from '../soul/rig'
import type { Fear, Persona, Want } from './types'

export type Point = readonly [v: number, n: number, u: number]

/** The sixteen, and where each sits. On a tie the earlier one wins. */
export const EMOTIONS = {
  'hớn hở': [0.7, 0.6, 0.3],
  vui: [0.55, 0.2, 0.15],
  'tự hào': [0.5, 0.3, 0.7],
  thương: [0.35, -0.1, -0.25],
  'bình thản': [0.3, -0.4, 0.25],
  'tò mò': [0.2, 0.45, -0.05],
  hoảng: [-0.45, 0.7, -0.55],
  lo: [-0.3, 0.3, -0.35],
  buồn: [-0.55, -0.3, -0.45],
  dỗi: [-0.4, 0.15, 0.15],
  giận: [-0.6, 0.7, 0.45],
  khinh: [-0.2, -0.1, 0.65],
  chán: [-0.4, -0.5, 0],
  'buồn ngủ': [0.05, -0.75, -0.3],
  thẹn: [0.25, 0.3, -0.55],
  thường: [0.1, 0, 0.1],
} satisfies Record<string, Point>
export type Emotion = keyof typeof EMOTIONS

/** Section 4: the face each emotion wears by default. */
export const MOOD_OF: Record<Emotion, SoulMood> = {
  'hớn hở': 'cheer', vui: 'happy', 'tự hào': 'proud', thương: 'tender', 'bình thản': 'idle', 'tò mò': 'think', hoảng: 'scared',
  lo: 'oops', buồn: 'sad', dỗi: 'pout', giận: 'angry', khinh: 'scorn', chán: 'bored', 'buồn ngủ': 'sleepy', thẹn: 'shy', thường: 'idle',
}

interface Push {
  by: Point
  /** The learner is doing well (1), struggling (-1), or neither. */
  learner: -1 | 0 | 1
  wants?: readonly Want[]
  fears?: readonly Fear[]
}

export const EVENTS = {
  learned: { by: [0.3, 0.15, 0.05], learner: 1, wants: ['tiến bộ', 'bền bỉ'] },
  run: { by: [0.4, 0.3, 0.15], learner: 1, wants: ['tiến bộ', 'được chú ý'] },
  done: { by: [0.45, 0.2, 0.25], learner: 1, wants: ['tiến bộ', 'bền bỉ', 'trật tự'] },
  /** One wrong answer. */
  slip: { by: [-0.12, 0.08, -0.05], learner: -1, fears: ['thất bại', 'hỗn loạn'] },
  /** Three in a row. */
  slips: { by: [-0.25, 0.15, -0.1], learner: -1, fears: ['thất bại', 'hỗn loạn'] },
  /** A long stare at one character. */
  stuck: { by: [-0.15, -0.3, 0.05], learner: 0, wants: ['yên tĩnh'], fears: ['buồn tẻ'] },
  back: { by: [0.3, 0.25, -0.05], learner: 1, wants: ['gắn bó', 'bền bỉ'] },
  thrown: { by: [-0.2, 0.5, -0.25], learner: 0, wants: ['phiêu lưu', 'được chú ý'], fears: ['mất mặt', 'hỗn loạn'] },
  petted: { by: [0.4, -0.1, -0.1], learner: 0, wants: ['gắn bó', 'được chú ý'], fears: ['mất mặt'] },
  hello: { by: [0.15, 0.1, 0], learner: 0, wants: ['gắn bó', 'được chú ý'] },
  /** Evening, and little or nothing learned yet. */
  evening: { by: [-0.12, 0, 0.1], learner: 0, fears: ['buồn tẻ'] },
} satisfies Record<string, Push>
export type Happening = keyof typeof EVENTS

/** The hard rule of section 5 covers a long stare too, though the formula treats it as nobody's mistake. */
export const struggling = (e: Happening): boolean => EVENTS[e].learner < 0 || e === 'stuck'

const clamp = (x: number) => Math.max(-1, Math.min(1, x))

/** Step 1: where this one rests. */
export const baseline = ({ dna: [v, n, u] }: Persona): Point => [(v - 3) * 0.25, (n - 3) * 0.25, (u - 3) * 0.25]

/** Step 2: where the event pushes it. */
export function moved(who: Persona, event: Happening): Point {
  const { by, learner, wants, fears }: Push = EVENTS[event]
  const [, n, , t] = who.dna
  let [dv, dn, du] = by
  if (wants?.includes(who.want)) {
    dv += 0.25
    du += 0.1
  }
  if (fears?.includes(who.fear)) {
    dv -= 0.25
    dn += 0.2
    du -= 0.15
  }
  // A kind one swallows the sadness to hold the learner up; a cold one bristles (at the card, see `faceFor`).
  if (learner < 0 && t >= 4) {
    dv += 0.1
    du += 0.05
  }
  if (learner < 0 && t <= 2) {
    dn += 0.1
    du += 0.15
  }
  const sensitivity = 0.7 + 0.15 * (n - 1)
  const base = baseline(who)
  return [clamp(base[0] + dv * sensitivity), clamp(base[1] + dn * sensitivity), clamp(base[2] + du * sensitivity)]
}

export function nearest(p: Point): Emotion {
  let best: Emotion = 'thường'
  let least = Infinity
  for (const [name, at] of Object.entries(EMOTIONS) as [Emotion, Point][]) {
    const d = (p[0] - at[0]) ** 2 + (p[1] - at[1]) ** 2 + (p[2] - at[2]) ** 2
    if (d < least) [best, least] = [name, d]
  }
  return best
}

export const feel = (who: Persona, event: Happening): Emotion => nearest(moved(who, event))

/** Seconds for half of a feeling to wear off: the orderly hold on to things. */
export const halfLife = ({ dna }: Persona): number => 20 + 15 * (dna[4] - 1)

/** Step 3: what is left of it after `seconds`. */
export function cooled(who: Persona, from: Point, seconds: number): Point {
  const base = baseline(who)
  const k = 0.5 ** (Math.max(0, seconds) / halfLife(who))
  return [base[0] + (from[0] - base[0]) * k, base[1] + (from[1] - base[1]) * k, base[2] + (from[2] - base[2]) * k]
}

const HARD: ReadonlySet<SoulMood> = new Set(['scorn', 'pout', 'angry'])

/**
 * The face for what just happened. While the learner struggles, a hard feeling is only ever anger with the eyes open
 * (a session keeps them on the card): shut eyes, a sneer or a bored look could only be meant for the learner.
 */
export function faceFor(who: Persona, event: Happening): SoulMood {
  const mood = MOOD_OF[feel(who, event)]
  // Of an evening the kind ones wait up; only the others sulk about it.
  if (event === 'evening' && who.dna[3] >= 4) return HARD.has(mood) || mood === 'bored' || mood === 'idle' ? 'tender' : mood
  if (!struggling(event)) return mood
  if (mood === 'bored') return 'oops'
  return HARD.has(mood) ? 'angry' : mood
}

/** Feelings a face may go on wearing while nothing happens. The rest show once, as a reaction. */
const GENTLE: ReadonlySet<Emotion> = new Set(['hớn hở', 'vui', 'tự hào', 'thương', 'bình thản', 'thường'])

/** The face for a quiet moment, `seconds` after the point was pushed there (Infinity = long since). */
export function restingMood(who: Persona, from: Point, seconds: number): SoulMood {
  const e = nearest(cooled(who, from, seconds))
  return GENTLE.has(e) ? MOOD_OF[e] : 'idle'
}
