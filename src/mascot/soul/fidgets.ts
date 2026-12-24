// Small habits while he rests: now and then he does one, then goes back to what he was.
import { useEffect, useState } from 'react'
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { sfx } from '../../motion/sfx'
import { isModalOpen } from '../../utils/useModalA11y'
import { getSoul } from '../seats'
import type { SoulMood, Wear } from './rig'

export type FidgetName = 'yawn' | 'sip' | 'munch' | 'read' | 'bubble' | 'glance-left' | 'glance-right' | 'wave'

export interface Fidget {
  name: FidgetName
  /** How long one lasts: whole loops of its animation in rig.css. */
  ms: number
  mood?: SoulMood
  wear?: Wear
  look?: { x: number; y: number }
}

export const FIDGETS: Record<FidgetName, Fidget> = {
  yawn: { name: 'yawn', ms: 2400, mood: 'yawn' },
  sip: { name: 'sip', ms: 2800, mood: 'sip' },
  munch: { name: 'munch', ms: 2900, mood: 'munch' },
  read: { name: 'read', ms: 4000, mood: 'read', wear: 'glasses' },
  bubble: { name: 'bubble', ms: 3300, mood: 'bubble' },
  'glance-left': { name: 'glance-left', ms: 1500, look: { x: -1, y: 0 } },
  'glance-right': { name: 'glance-right', ms: 1500, look: { x: 1, y: 0 } },
  wave: { name: 'wave', ms: 2100, mood: 'wave' },
}

/** 9 to 20 seconds between two habits. */
export const fidgetGap = (random: number): number => 9000 + random * 11_000

/** Never the same one twice in a row (unless it is all he has). Repeats in the list make a habit likelier. */
export function nextFidget(list: readonly FidgetName[], last: FidgetName | null, random: number): FidgetName | null {
  const others = list.filter((n) => n !== last)
  const from = others.length ? others : list
  return from[Math.floor(random * from.length)] ?? null
}

const YAWN_HEARD_MS = 60_000

/**
 * The habit he is busy with, or null. Nothing while `active` is false, the tab is hidden, a dialog covers the page,
 * he is off his seat or the system asks for less motion. `touchedAt` is when the learner last touched him: only
 * then is a yawn worth a sound. `instead` may take a turn for something of its own (a persona showing off): true =
 * it did. Both functions must be stable.
 */
export function useFidget(active: boolean, list: readonly FidgetName[], touchedAt: () => number, instead?: () => boolean): Fidget | null {
  const [fidget, setFidget] = useState<Fidget | null>(null)
  const key = list.join()
  useEffect(() => {
    if (!active || !key || prefersReducedMotion()) return
    const habits = key.split(',') as FidgetName[]
    let timer = 0
    let last: FidgetName | null = null
    const wait = () => {
      timer = window.setTimeout(() => {
        const name = nextFidget(habits, last, Math.random())
        if (!name || isModalOpen() || getSoul()?.flyer.busy || instead?.()) return wait()
        last = name
        setFidget(FIDGETS[name])
        if (name === 'yawn' && Date.now() - touchedAt() < YAWN_HEARD_MS) sfx.yawn()
        timer = window.setTimeout(() => {
          setFidget(null)
          wait()
        }, FIDGETS[name].ms)
      }, fidgetGap(Math.random()))
    }
    const visibility = () => {
      window.clearTimeout(timer)
      setFidget(null)
      if (!document.hidden) wait()
    }
    document.addEventListener('visibilitychange', visibility)
    if (!document.hidden) wait()
    return () => {
      window.clearTimeout(timer)
      document.removeEventListener('visibilitychange', visibility)
      setFidget(null)
    }
  }, [active, key, touchedAt, instead])
  return active ? fidget : null
}
