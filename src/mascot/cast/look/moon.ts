// The real moon, near enough (the mean synodic month is off by some hours at most): Chị Nguyệt wears tonight's.
const SYNODIC_DAYS = 29.530588853
/** A new moon: 6 January 2000, 18:14 UTC. */
const NEW_MOON = Date.UTC(2000, 0, 6, 18, 14)

/** 0 = new, 0.25 = first quarter, 0.5 = full. */
export function moonPhase(at: number): number {
  const turns = (at - NEW_MOON) / 86_400_000 / SYNODIC_DAYS
  return turns - Math.floor(turns)
}

/** How much of the disc is lit, 0..1. */
export const litShare = (phase: number) => (1 - Math.cos(2 * Math.PI * phase)) / 2
