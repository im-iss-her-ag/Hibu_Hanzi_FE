// Everything about Mực that can wait until the page is usable. Loaded once by seats.ts.
import { getDaily } from '../../learn/daily'
import { dayKey, dueCount, getLearnData } from '../../learn/srs'
import { onMuc } from '../bus'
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

const idle = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 300))
idle(() => flyer.warm())

export const soul: Soul = { LivingMuc, flyer, temper, ink, onSeat, subscribeSeat }
