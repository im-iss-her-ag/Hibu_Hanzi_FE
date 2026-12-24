// The way into Sổ Họ Mực from Hôm nay. First load: it only knows whether there can be anything to say.
import { lazy, Suspense } from 'react'
import { useLearnSelector } from '../../../learn/srs'
import { useCast } from '../duty'

/** Also what ends a lesson (Finale). */
export const DoorRow = lazy(() => import('./DoorRow').catch(() => ({ default: () => null })))

export function CastDoor() {
  const begun = useLearnSelector((d) => Object.keys(d.cards).length + Object.keys(d.known).length > 0)
  const cast = useCast()
  return begun && <Suspense fallback={null}><DoorRow cast={cast} /></Suspense>
}
