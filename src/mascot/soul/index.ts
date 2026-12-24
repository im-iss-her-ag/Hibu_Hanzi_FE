// Everything about Mực that can wait until the page is usable. Loaded once by seats.ts.
import { getDaily } from '../../learn/daily'
import { dayKey, dueCount, getLearnData } from '../../learn/srs'
import { onMuc } from '../bus'
import { ACTS } from '../cast/book/acts'
import { after, getDeeds, NO_STREAK, note } from '../cast/deeds'
import { onSeat, subscribeSeat } from '../cast/people'
import type { Soul } from '../seats'
import { flyer } from './flyer'
import * as ink from './ink'
import { LivingMuc } from './rig'
import { temper } from './temper'

// Learning something makes up for everything.
onMuc((e) => {
  if (e.type === 'learned') temper.add('lesson')
})

// What meeting people may depend on.
let streak = NO_STREAK
onMuc((e) => {
  if (e.type === 'browse') return
  const key = dayKey()
  const learn = getLearnData()
  const r = after(e, getDeeds(), streak, { key, hour: new Date().getHours(), due: dueCount(learn), goalMet: (learn.newIntroduced[key] ?? 0) >= getDaily().goal })
  streak = r.streak
  if (Object.keys(r.patch).length) note(r.patch)
})

// Somebody can only be found by leaving everything alone for a while, once the story is told.
const CALM_MS = 60_000
let calm = 0
const wait = () => {
  window.clearTimeout(calm)
  const d = getDeeds()
  if (d.calm) return BUSY.forEach((t) => window.removeEventListener(t, wait, { capture: true }))
  calm = window.setTimeout(() => (d.story >= ACTS.length && !document.hidden ? note({ calm: true }) : wait()), CALM_MS)
}
const BUSY = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchmove', 'scroll', 'visibilitychange'] as const
if (!getDeeds().calm) {
  BUSY.forEach((t) => window.addEventListener(t, wait, { capture: true, passive: true }))
  wait()
}

const idle = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 300))
idle(() => flyer.warm())

export const soul: Soul = { LivingMuc, flyer, temper, ink, onSeat, subscribeSeat }
