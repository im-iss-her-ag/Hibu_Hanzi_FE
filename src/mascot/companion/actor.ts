// A persona's voice and its manner in a session: which line comes out, what was said a moment ago. It imports nothing
// the first load holds, so a session can fetch it without carrying a list of files to fetch along with it.
import { faceFor, type Happening } from '../cast/feel'
import { chooseIntent, warm, type Intent, type Situation } from '../cast/intent'
import type { Person } from '../cast/people'
import type { Moment } from '../cast/types'
// Types only: a value would split the session's own code into a chunk of its own, in the first load.
import type { Occasion, Words } from '../session/session'
import type { SoulMood } from '../soul/rig'
import { fill, pickLine, type Facts } from './speak'

const SOUL_KEY = 'hibu_soul_v1'
/** This many lines back are not said again while there is anything else. */
const REMEMBERED = 12

interface Memory {
  said: string[]
  /** id → the day it last said hello. */
  greeted: Record<string, string>
  /** When the own face was last shown, within the hour. */
  own: number[]
  trick: number
}

function read(): Memory {
  const empty: Memory = { said: [], greeted: {}, own: [], trick: 0 }
  try {
    const o = JSON.parse(localStorage.getItem(SOUL_KEY) ?? 'null') as Partial<Memory> | null
    if (!o || typeof o !== 'object') return empty
    return {
      said: Array.isArray(o.said) ? o.said.filter((l) => typeof l === 'string') : [],
      greeted: o.greeted && typeof o.greeted === 'object' ? o.greeted : {},
      own: Array.isArray(o.own) ? o.own.filter((t) => typeof t === 'number') : [],
      trick: typeof o.trick === 'number' ? o.trick : 0,
    }
  } catch {
    return empty
  }
}

export const memory = typeof window === 'undefined' ? { said: [], greeted: {}, own: [], trick: 0 } as Memory : read()
export function keep(patch: Partial<Memory>) {
  Object.assign(memory, patch)
  try {
    localStorage.setItem(SOUL_KEY, JSON.stringify(memory))
  } catch {
    // storage blocked: it remembers until the tab closes
  }
}

/** A line as written (`fill` it with the numbers when it is shown), or null. */
export const choose = (lines: readonly string[], facts: Facts, opts?: { warm?: boolean; max?: number }): string | null =>
  pickLine(lines, facts, { ...opts, avoid: memory.said, random: Math.random })

export function remember(line: string): void {
  keep({ said: [...memory.said.filter((l) => l !== line), line].slice(-REMEMBERED) })
}

/** Choose, remember, fill. */
export function speak(who: Person, moment: Moment, facts: Facts, opts?: { warm?: boolean; max?: number }): string | null {
  const line = choose(who.voice[moment], facts, opts)
  if (line === null) return null
  remember(line)
  return fill(line, facts)
}

let last: Intent | null = null
export function decide(who: Person, situation: Situation): Intent {
  last = chooseIntent(who.persona.dna, situation, last, Math.random)
  return last
}

// ---------- in a session ----------

/** What a session has to say, as one of the persona's moments. The others pass in silence. */
const MOMENT: Partial<Record<Occasion, Moment>> = {
  night: 'late', slip: 'slip', streakLost: 'slip', forgetful: 'slips', band: 'run', ten: 'run', stare: 'idle', thrown: 'thrown',
}
/** Silence is the usual answer there: even a persona with something to say often keeps it. */
const SPEAKS = 0.6

export interface Actor {
  words: Words
  /** The face for a moment Mực would meet with `mood`. */
  face: (mood: SoulMood) => SoulMood
}

/** `max` = the longest line the session's corner holds. */
export function sessionActor(who: Person, max: number): Actor {
  return {
    words: (occasion) => {
      const moment = MOMENT[occasion]
      if (!moment) return null
      const hour = new Date().getHours()
      const intent = decide(who, { hour, struggling: moment === 'slip' || moment === 'slips' })
      if (intent === 'im' || Math.random() >= SPEAKS) return null
      return speak(who, moment, { hour }, { max, warm: warm(intent) })
    },
    face: (mood) => sessionFace(who, mood),
  }
}

/** Mực's reactions, as what happened to the learner. Sleepy and yawning = much more forgotten than not. */
const FELT: Partial<Record<SoulMood, Happening>> = {
  oops: 'slip', sleepy: 'slips', happy: 'learned', cheer: 'run', proud: 'run', shy: 'petted', pout: 'thrown',
}
const BRIGHT: ReadonlySet<SoulMood> = new Set(['cheer', 'happy', 'proud', 'tender', 'shy'])

/** The persona's own reaction, as long as it still reads as what happened: right is never gloomy, wrong never glad. */
export function sessionFace(who: Person, plain: SoulMood): SoulMood {
  const event = FELT[plain]
  if (!event) return plain
  const mood = faceFor(who.persona, event)
  if (event === 'slip' || event === 'slips') return mood === 'idle' || mood === 'cheer' || mood === 'happy' || mood === 'proud' ? plain : mood
  if (event === 'learned' || event === 'run') return BRIGHT.has(mood) ? mood : plain
  return mood === 'idle' ? plain : mood
}
