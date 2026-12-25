// What the lessons hold of the squid of a character: the switch and a place. The rest comes in its own chunk.
import { lazy, Suspense } from 'react'
import { usePlayPrefs } from '../../motion/prefs'
import { worldThere } from '../nav'
import type { KinProps } from './Kin'

const Kin = lazy(() => import('./Kin').catch(() => ({ default: () => null })))
/** The banner's size, before its chunk is here. */
const HOLD = <div aria-hidden="true" style={{ aspectRatio: 2.2, marginBottom: 72, borderRadius: 16, background: 'var(--surface-sunken)' }} />

export function KinSlot(props: KinProps) {
  return usePlayPrefs().mascot && worldThere() ? <Suspense fallback={props.at === 'banner' ? HOLD : null}><Kin {...props} /></Suspense> : null
}
