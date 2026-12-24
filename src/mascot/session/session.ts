// What Mực does while a session runs: a pure function of what happened and what time it is. No timers in here;
// `nextChange` says when to look again.
import type { SoulMood, Wear } from '../soul/rig'

/** What the learner is looking at, as Mực calls it. */
export type Noun = 'chữ' | 'thẻ' | 'câu'

export const BORED_MS = 40_000
export const SCORN_MS = 70_000
export const SLEEP_MS = 120_000
export const BAND_AT = 5
export const BUBBLE_MS = 3200
export const SAY_GAP_MS = 45_000
export const SAY_MAX = 4
export const LINE_MAX = 34
/** Words said as the session opens wait until he has swum in. */
const ARRIVE_MS = 900
/** A press that causes a line must not also dismiss it. */
const SAME_PRESS_MS = 200
const WAKE_MS = 300
/** Forgetting a lot, he yawns this long into a card. */
const YAWN_AT = 12_000
const YAWN_MS = 2_000
const TILT = 11

export const LINES = {
  night: () => 'Giờ này còn học? Mình hé một mắt.',
  slip: (n: Noun) => `${cap(n)} này lươn lẹo thật.`,
  streakLost: () => 'Tiếc ghê, đang đà ngon thế.',
  forgetful: () => 'Học trước quên sau, y như mình.',
  band: (n: Noun) => `${BAND_AT} ${n} liền, mình đeo băng đây.`,
  ten: (n: Noun, run: number) => `${run} ${n} liền, mình phục đấy.`,
  last: (n: Noun) => `Còn đúng một ${n} nữa thôi.`,
  stare: (n: Noun, seconds: number) => `${cap(n)} này bạn ngắm ${seconds} giây rồi đấy.`,
  wake: () => 'Hả? Mình đâu có ngủ.',
  thrown: () => 'Đang học mà ném mình à?',
}
const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

export type Occasion = keyof typeof LINES
/** What is said for an occasion, null = nothing: Mực says `own`, a persona on the seat has its own words or none. */
export type Words = (occasion: Occasion, own: () => string) => string | null
const MUC: Words = (_, own) => own()

type Step = readonly [mood: SoulMood, ms: number]
interface Tally { run: number; answers: number; wrongs: number }

export interface Session extends Tally {
  noun: Noun
  /** Cards put in front of the learner so far. */
  cards: number
  writing: boolean
  /** Last sign of life: a new card, a press or a key. */
  since: number
  /** A short reaction playing over the watching face. */
  beat: { from: number; steps: readonly Step[] } | null
  bubble: { text: string; from: number } | null
  said: readonly string[]
  saidAt: number
  /** The tally before the last answer, for an undo. */
  before: Tally | null
  /** Goes up when he should hop. */
  hops: number
}

export type SessionEvent =
  | { type: 'card'; left: number }
  | { type: 'answer'; right: boolean }
  /** A new character put on the review pile without a verdict: he notes it down. */
  | { type: 'added' }
  | { type: 'undo' }
  /** A press, a key, a scroll. */
  | { type: 'act' }
  | { type: 'write'; on: boolean }
  | { type: 'poke'; how: 'tap' | 'pet' | 'squirt'; cross: boolean }
  /** Back on the seat after being thrown about. */
  | { type: 'landed'; thrown: boolean; splats: number; cross: boolean }
  /** Time passed (see nextChange). */
  | { type: 'tick' }
  /** The tab is visible again: nobody was staring meanwhile. */
  | { type: 'back' }

export function newSession(noun: Noun, now: number): Session {
  return { noun, cards: 0, run: 0, answers: 0, wrongs: 0, writing: false, since: now, beat: null, bubble: null, said: [], saidAt: -Infinity, before: null, hops: 0 }
}

export const isLate = (hour: number) => hour >= 23 || hour < 5
const forgetting = (s: Tally) => s.answers >= 5 && s.wrongs * 2 > s.answers

/** Rare words: one line per 45 s, four a session, none twice. Asked for only when there is room for one. */
function say(s: Session, words: Words, occasion: Occasion, own: () => string, now: number, wait = 0): Session {
  if (s.said.length >= SAY_MAX || now - s.saidAt < SAY_GAP_MS) return s
  const text = words(occasion, own)
  if (!text || s.said.includes(text)) return s
  return { ...s, bubble: { text, from: now + wait }, said: [...s.said, text], saidAt: now }
}

const beat = (s: Session, now: number, ...steps: Step[]): Session => ({ ...s, beat: { from: now, steps } })

/** The step playing now, and how long it still has. */
function playing(s: Session, now: number): { mood: SoulMood; left: number } | null {
  if (!s.beat) return null
  let t = now - s.beat.from
  for (const [mood, ms] of s.beat.steps) {
    if (t < ms) return { mood, left: ms - t }
    t -= ms
  }
  return null
}

/** Any sign of life. Woken from a doze, he starts. */
function stir(s: Session, words: Words, now: number): Session {
  const slept = now - s.since >= SLEEP_MS
  const bubble = s.bubble && now - s.bubble.from < SAME_PRESS_MS ? s.bubble : null
  const next = { ...s, since: now, bubble }
  return slept ? say(beat(next, now, ['scared', WAKE_MS]), words, 'wake', LINES.wake, now) : next
}

/** A reaction to an answer keeps the tail of a wake-up start in front of it. */
function react(s: Session, now: number, ...steps: Step[]): Session {
  const p = playing(s, now)
  return p?.mood === 'scared' ? beat(s, now, ['scared', p.left], ...steps) : beat(s, now, ...steps)
}

function answered(s: Session, words: Words, right: boolean, now: number): Session {
  const before: Tally = { run: s.run, answers: s.answers, wrongs: s.wrongs }
  const next: Session = { ...s, before, answers: s.answers + 1, run: right ? s.run + 1 : 0, wrongs: s.wrongs + (right ? 0 : 1) }
  if (right) {
    const { run } = next
    if (run % 10 === 0) return say(react(next, now, ['proud', 1400]), words, 'ten', () => LINES.ten(next.noun, run), now)
    if (run === BAND_AT) return say(react(next, now, ['cheer', 1000]), words, 'band', () => LINES.band(next.noun), now)
    return react(next, now, run === 3 ? ['cheer', 1000] : ['happy', 700])
  }
  // Much more forgotten than not: he nods off along with the learner, and yawns now and then.
  if (forgetting(next) && (!forgetting(before) || next.wrongs % 3 === 0)) {
    return say(react(next, now, ['oops', 600], ['yawn', 1800]), words, 'forgetful', LINES.forgetful, now)
  }
  const reacted = react(next, now, ['oops', 700], ['think', 1600])
  if (before.run >= 3) return say(reacted, words, 'streakLost', LINES.streakLost, now)
  return next.wrongs === 1 ? say(reacted, words, 'slip', () => LINES.slip(next.noun), now) : reacted
}

export function advance(s: Session, e: SessionEvent, now: number, hour: number, words: Words = MUC): Session {
  switch (e.type) {
    case 'card': {
      // The answer that brought this card has already stirred him.
      const next: Session = { ...s, cards: s.cards + 1, writing: false, since: now }
      if (s.cards === 0) return isLate(hour) ? say(next, words, 'night', LINES.night, now, ARRIVE_MS) : next
      return e.left === 1 ? say({ ...next, hops: s.hops + 1 }, words, 'last', () => LINES.last(s.noun), now) : next
    }
    case 'answer': return answered(stir(s, words, now), words, e.right, now)
    case 'added': return react(stir(s, words, now), now, ['write', 800])
    case 'undo': return { ...stir(s, words, now), ...s.before, before: null, beat: null }
    case 'act': return stir(s, words, now)
    case 'write': return s.writing === e.on ? s : { ...s, writing: e.on }
    case 'poke': {
      const next = stir(s, words, now)
      if (e.how === 'pet') return react(next, now, ['shy', 1200])
      return react(next, now, e.cross && e.how === 'tap' ? ['pout', 1200] : ['happy', 700])
    }
    case 'landed': {
      if (!e.thrown) return s
      const next = stir(s, words, now)
      const steps: Step[] = e.splats ? [['dizzy', 1000]] : []
      if (e.cross) steps.push(['pout', 1200])
      return say(steps.length ? react(next, now, ...steps) : next, words, 'thrown', LINES.thrown, now)
    }
    case 'tick': {
      const idle = now - s.since
      const stale = s.bubble && now >= s.bubble.from + BUBBLE_MS
      const next = stale ? { ...s, bubble: null } : { ...s }
      // Said once when the stare passes the mark; `say` refuses the same words again.
      return idle >= SCORN_MS && idle < SLEEP_MS ? say(next, words, 'stare', () => LINES.stare(s.noun, SCORN_MS / 1000), now) : next
    }
    case 'back': return { ...s, since: now, bubble: null }
  }
}

export interface Look {
  mood: SoulMood
  wear: Wear[]
  /** Degrees he leans, for a head tilt. */
  tilt: number
  say: string | null
}

export function nightWear(hour: number, asleep = false): Wear | null {
  if (isLate(hour)) return asleep ? 'mask-on' : 'mask-peek'
  return hour >= 21 ? 'mask-up' : null
}

function watching(s: Session, idle: number): SoulMood {
  if (idle >= SLEEP_MS) return 'sleep'
  if (idle >= SCORN_MS) return 'scorn'
  if (idle >= BORED_MS) return 'bored'
  if (s.writing) return 'write'
  if (!forgetting(s)) return 'idle'
  return idle >= YAWN_AT && idle < YAWN_AT + YAWN_MS ? 'yawn' : 'sleepy'
}

export function view(s: Session, now: number, hour: number): Look {
  const mood = playing(s, now)?.mood ?? watching(s, now - s.since)
  const mask = nightWear(hour, mood === 'sleep')
  // The headband sits where the mask does, and two reds on so small a face read as neither: a run on keeps him up,
  // sleep takes him back.
  const wear: Wear[] = mask === 'mask-on' ? [mask] : s.run >= BAND_AT ? ['band'] : mask ? [mask] : []
  const b = s.bubble
  return { mood, wear, tilt: mood === 'think' ? TILT : 0, say: b && now >= b.from && now < b.from + BUBBLE_MS ? b.text : null }
}

/** The next moment `view` can differ without anything happening. null = never. */
export function nextChange(s: Session, now: number): number | null {
  const times = [BORED_MS, SCORN_MS, SLEEP_MS].map((ms) => s.since + ms)
  if (forgetting(s)) times.push(s.since + YAWN_AT, s.since + YAWN_AT + YAWN_MS)
  if (s.bubble) times.push(s.bubble.from, s.bubble.from + BUBBLE_MS)
  let t = s.beat?.from ?? 0
  for (const [, ms] of s.beat?.steps ?? []) times.push((t += ms))
  const later = times.filter((x) => x > now)
  return later.length ? Math.min(...later) : null
}
