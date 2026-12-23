// There is one Mực in the whole app. Every screen offers him a seat; he sits on the newest one and swims over when
// that changes. This file is the light part (first load): who has seats, and when his soul (faces, flight) arrives.
import { useSyncExternalStore } from 'react'
import type { RigProps, SoulMood } from './soul/rig'

export interface Box { left: number; top: number; width: number; height: number }

/** What happened between leaving a seat and sitting down again. */
export interface Trip {
  /** 'carried' = put down gently, 'thrown' = let go at speed, 'moved' = swam over from another seat, 'led' = back from a tour. */
  kind: 'carried' | 'thrown' | 'moved' | 'led'
  splats: number
  shaken: boolean
  /** Caught again in mid-air. */
  caught: number
  /** How long the learner held him. */
  heldMs: number
  /** Temper when he sat down. */
  mood: 'fun' | 'cross' | 'fed-up'
}

export interface Seat {
  /** Where he sits, in the viewport. Asked for on every frame while he swims there. null = not on screen. */
  rect: () => Box | null
  /** At rest he leans by this many degrees (peeking in from an edge). */
  tilt: () => number
  /** What he looks like at this seat. */
  rig: () => RigProps
  /** The seat is empty (he is out) or taken. */
  setAway: (away: boolean) => void
  /** He just sat down. */
  land: (trip: Trip) => void
  /** Let go at this point, before he swims back: the seat may move (other corner) or tuck itself away. */
  drop?: (at: { x: number; y: number }, thrown: boolean) => void
}

export interface Soul {
  LivingMuc: typeof import('./soul/rig').LivingMuc
  flyer: typeof import('./soul/flyer').flyer
  temper: typeof import('./soul/temper').temper
  ink: typeof import('./soul/ink')
}

let soul: Soul | null = null
let asked = false
const listeners = new Set<() => void>()

/** Fetch faces and flight. Call when the page is idle; until then (or offline) the plain drawing sits there. */
export function loadSoul(): void {
  if (asked) return
  asked = true
  import('./soul').then((m) => {
    soul = m.soul
    listeners.forEach((l) => l())
  }, () => {
    asked = false
  })
}

const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => void listeners.delete(l)
}
export const getSoul = (): Soul | null => soul
export const useSoul = (): Soul | null => useSyncExternalStore(subscribe, getSoul, getSoul)

// ---------- seats ----------

const seats: Seat[] = []
/** Where he was when his last seat went away: the next one that opens right after gets him swimming in from there. */
let left: { box: Box; tilt: number; at: number } | null = null
const FOLLOW_MS = 500

export const currentSeat = (): Seat | null => seats.at(-1) ?? null

function moveFrom(box: Box, tilt: number, to: Seat) {
  if (soul) soul.flyer.move(box, tilt, to)
}

/** Offer a seat. Returns the function that takes it away again. */
export function openSeat(seat: Seat): () => void {
  const before = currentSeat()
  const box = before?.rect() ?? null
  const from = box ? { box, tilt: before!.tilt(), at: Date.now() } : left
  seats.push(seat)
  before?.setAway(true)
  if (from && Date.now() - from.at < FOLLOW_MS) moveFrom(from.box, from.tilt, seat)
  return () => {
    const i = seats.indexOf(seat)
    if (i < 0) return
    const wasLast = i === seats.length - 1
    const last = wasLast ? seat.rect() : null
    seats.splice(i, 1)
    if (!wasLast) return
    left = last ? { box: last, tilt: seat.tilt(), at: Date.now() } : null
    const next = currentSeat()
    if (!next) return
    if (left && soul) moveFrom(left.box, left.tilt, next)
    else next.setAway(false)
  }
}

/** The plain drawing knows eight moods; the others fall back to the closest one until the soul has arrived. */
export const PLAIN: Partial<Record<SoulMood, 'sleep' | 'happy' | 'oops' | 'think' | 'cheer'>> = {
  sleepy: 'sleep', yawn: 'sleep', scorn: 'think', nag: 'think', bored: 'think', proud: 'happy', shy: 'happy', munch: 'happy', sip: 'happy', splat: 'oops', dizzy: 'oops', scared: 'oops',
}
