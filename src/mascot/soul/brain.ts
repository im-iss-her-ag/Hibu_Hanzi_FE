// How Mực looks at rest right now: hour + today's numbers + what the learner is doing → face, clothes, small habits.
// Pure and table-driven. Reactions to a single event (thrown, petted) are not here: they come and go on top of this.
import type { Festival } from './calendar'
import type { FidgetName } from './fidgets'
import type { Prop, SoulMood, Wear } from './rig'
import type { Mood3 } from './temper'

export type View = 'today' | 'studio' | 'library' | 'stats'

export interface BrainCtx {
  view: View
  /** Local hour 0..23. */
  hour: number
  festival: Festival | null
  /** Today's ink 0..1 (share of today's new characters) and how many of them are learned. */
  ink: number
  done: number
  firstVisit: boolean
  /** Days without a lesson; 0 as soon as today has any activity. */
  daysAway: number
  /** Seconds since any input at all. */
  idle: number
  /** Seconds on this character without doing anything but reading (study view; 0 elsewhere). */
  dwell: number
  /** 'fed-up' for a few seconds after a trip that was one too many. */
  temper: Mood3
  /** The last session has just gone badly (lines.ts badSession). */
  forgot: boolean
  /** Woken at night by a poke, a moment ago. */
  peeked: boolean
}

export interface Rest {
  mood: SoulMood
  wear: Wear[]
  prop: Prop | null
  /** Small habits that suit this moment (fidgets.ts). Empty: he holds still. */
  fidgets: readonly FidgetName[]
}

/** Seconds without input before he nods off. The study view waits for the whole dwell ladder first. */
export const NAP: Record<View, number> = { today: 90, studio: 300, library: 60, stats: 60 }
/** Staring at one character: looks bored, then scornful, then turns his back, then sleeps. */
export const DWELL = { bored: 90, scorn: 150, back: 240, nap: 300 } as const
export const AWAY_DAYS = 3

interface Look {
  mood: SoulMood
  wear?: readonly Wear[]
  fidgets?: readonly FidgetName[]
}

const GLANCE = ['glance-left', 'glance-right'] as const

/** His day. `to` is the first hour that no longer belongs to the row. */
const CLOCK: readonly (Look & { to: number })[] = [
  { to: 5, mood: 'sleep', wear: ['mask-on'] },
  { to: 8, mood: 'idle', wear: ['mask-up'], fidgets: ['yawn', 'yawn', 'wave', ...GLANCE] },
  { to: 11, mood: 'idle', fidgets: ['sip', 'sip', 'read', 'wave', ...GLANCE] },
  { to: 13, mood: 'idle', wear: ['leafhat'], fidgets: ['munch', 'munch', 'sip', ...GLANCE] },
  { to: 14, mood: 'sleepy', fidgets: ['yawn', 'sip'] },
  { to: 18, mood: 'idle', fidgets: ['read', 'bubble', 'bubble', 'sip', 'wave', ...GLANCE] },
  { to: 21, mood: 'idle', wear: ['band'], fidgets: ['read', 'bubble', 'wave', ...GLANCE] },
  { to: 23, mood: 'sleepy', wear: ['mask-up'], fidgets: ['yawn'] },
  { to: 24, mood: 'sleep', wear: ['mask-on'] },
]

export const clockAt = (hour: number) => CLOCK.find((row) => hour < row.to) ?? CLOCK[0]
export const isNight = (hour: number) => hour >= 23 || hour < 5

/** Highest first; the first rule that applies decides the face. A rule without `wear` keeps the hour's clothes. */
const RULES: readonly [(c: BrainCtx) => boolean, (c: BrainCtx) => Look][] = [
  [(c) => c.temper === 'fed-up', () => ({ mood: 'back' })],
  [(c) => c.daysAway >= AWAY_DAYS && c.done === 0, () => ({ mood: 'dry' })],
  [(c) => isNight(c.hour) && c.peeked, () => ({ mood: 'bored', wear: ['mask-peek'] })],
  [(c) => isNight(c.hour), () => ({ mood: 'sleep', wear: ['mask-on'] })],
  [(c) => c.idle >= NAP[c.view] || c.dwell >= DWELL.nap, () => ({ mood: 'sleep' })],
  [(c) => c.dwell >= DWELL.back, () => ({ mood: 'back' })],
  [(c) => c.dwell >= DWELL.scorn, () => ({ mood: 'scorn' })],
  [(c) => c.dwell >= DWELL.bored, () => ({ mood: 'bored' })],
  // A newcomer is greeted, whatever the hour: no yawning at them, no nagging.
  [(c) => c.firstVisit, () => ({ mood: 'wave', fidgets: ['wave', ...GLANCE] })],
  [(c) => c.hour >= 21, (c) => clockAt(c.hour)],
  // Not on the lantern's own two evenings: his hands are full.
  [(c) => c.hour >= 18 && c.ink < 0.5 && c.festival !== 'trungthu', () => ({ mood: 'nag', fidgets: GLANCE })],
  [(c) => c.forgot, () => ({ mood: 'sleepy', fidgets: ['yawn'] })],
  [(c) => c.ink >= 1 && c.done > 0, () => ({ mood: 'proud', fidgets: ['bubble', 'wave', 'sip'] })],
  // Nothing left to learn today (without having learned): content, not proud.
  [(c) => c.ink >= 1, (c) => ({ ...clockAt(c.hour), mood: 'happy' })],
]

/** Festivals only change what he wears on his head and holds. */
const DRESS: Record<Festival, { hat?: Wear; prop?: Prop }> = {
  noel: { hat: 'santa' },
  tet: { hat: 'turban', prop: 'envelope' },
  trungthu: { prop: 'lantern' },
}
const HATS: readonly Wear[] = ['leafhat', 'band', 'santa', 'turban']

/** The festival's hat and prop on top of what he already wears. */
export function dressed(wear: readonly Wear[], festival: Festival | null): { wear: Wear[]; prop: Prop | null } {
  const dress = festival ? DRESS[festival] : null
  // A mask pushed up sits where the khăn đóng would: two red things become one blob, so the mask wins.
  const hat = dress?.hat && !(dress.hat === 'turban' && wear.includes('mask-up')) ? dress.hat : null
  return { wear: hat ? [...wear.filter((w) => !HATS.includes(w)), hat] : [...wear], prop: dress?.prop ?? null }
}

export function restingLook(c: BrainCtx): Rest {
  const base = clockAt(c.hour)
  const look = RULES.find(([when]) => when(c))?.[1](c) ?? base
  const { wear: clothes, prop } = dressed(look.wear ?? base.wear ?? [], c.festival)
  // Turned away, nothing on his face shows.
  const wear = look.mood === 'back' ? clothes.filter((w) => HATS.includes(w)) : clothes
  return { mood: look.mood, wear, prop, fidgets: look.fidgets ?? [] }
}
