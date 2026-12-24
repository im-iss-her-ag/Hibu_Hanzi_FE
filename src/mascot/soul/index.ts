// Everything about Mực that can wait until the page is usable. Loaded once by seats.ts.
import { onMuc } from '../bus'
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

const idle = window.requestIdleCallback ?? ((f: () => void) => window.setTimeout(f, 300))
idle(() => flyer.warm())

export const soul: Soul = { LivingMuc, flyer, temper, ink, onSeat, subscribeSeat }
