// Mực the companion: the switch, the room he needs and which of the places shows him. Everything else
// (drawing, lines, reactions) arrives later with ./Body, which imports nothing of the app: what it needs is
// handed to it, so the first load is not cut into more files. See docs/muc-dong-hanh.md.
import { useEffect, useLayoutEffect, useState, useSyncExternalStore, type ComponentType, type CSSProperties } from 'react'
import { usePlayPrefs } from '../motion/prefs'
import { useMediaQuery } from '../hooks/useMediaQuery'
import type { MarkKind } from '../components/seal/marks'
import type { StudyFacts, TodayFacts } from './lines'
import './companion.css'

export type CompanionProps =
  | { at: 'today'; facts: TodayFacts }
  /** facts() is asked at the tap: what is true of the open character. */
  | { at: 'study'; hanzi: string; facts: () => StudyFacts }
  /** beat goes up once per answer; right and run describe that answer. */
  | { at: 'session'; beat: number; right: boolean; run: number }
  | { at: 'finale'; mark: MarkKind; landed: boolean }
  | { at: 'welcome'; beat: number }

export type BodyProps = CompanionProps & { size: number; phone: boolean; watching: boolean; shown: boolean }

/** A phone, upright or on its side. */
const PHONE = '(max-width: 767px), (max-height: 500px) and (pointer: coarse)'
/** Height on a phone / elsewhere. */
const SIZE = { today: [72, 92], study: [44, 60], session: [38, 44], finale: [84, 96], welcome: [64, 84] } as const

const listeners = new Set<() => void>()
const emit = () => listeners.forEach((l) => l())
const subscribe = (l: () => void) => {
  listeners.add(l)
  return () => void listeners.delete(l)
}

// One squid at a time: a dialog's place beats a page's, then the newest wins.
const places: { id: symbol; layer: number }[] = []
const top = () => places.reduce<(typeof places)[number] | undefined>((best, p) => (best && best.layer > p.layer ? best : p), undefined)?.id

function useOnTop(layer: number): boolean {
  const [id] = useState(() => Symbol())
  useLayoutEffect(() => {
    places.push({ id, layer })
    emit()
    return () => {
      places.splice(places.findIndex((p) => p.id === id), 1)
      emit()
    }
  }, [id, layer])
  return useSyncExternalStore(subscribe, () => top() === id)
}

/** A Tượng hình scene is running: the squid beside the character watches it. */
let scenes = 0
export function useSceneRunning(on: boolean): void {
  useEffect(() => {
    if (!on) return
    scenes++
    emit()
    return () => {
      scenes--
      emit()
    }
  }, [on])
}
const useWatchingScene = (): boolean => useSyncExternalStore(subscribe, () => scenes > 0)

let Body: ComponentType<BodyProps> | null = null

/** The later chunk, asked for when the browser is idle. If it cannot load, the room simply stays empty. */
function useBody() {
  const [Loaded, setLoaded] = useState(() => Body)
  useEffect(() => {
    if (Loaded) return
    let live = true
    const load = () =>
      void import('./Body').then(
        (m) => {
          Body = m.Body
          if (live) setLoaded(() => m.Body)
        },
        () => {},
      )
    const idle = window.requestIdleCallback ?? ((cb: () => void) => window.setTimeout(cb, 200))
    const cancel = window.cancelIdleCallback ?? window.clearTimeout
    const id = idle(load, { timeout: 1500 })
    return () => {
      live = false
      cancel(id)
    }
  }, [Loaded])
  return Loaded
}

function Place(props: CompanionProps) {
  const { at } = props
  const shown = useOnTop(at === 'session' || at === 'finale' ? 1 : 0)
  const Loaded = useBody()
  const phone = useMediaQuery(PHONE)
  const watching = useWatchingScene()
  const size = SIZE[at][phone ? 0 : 1]
  return (
    <div className={`mk mk-${at}`} style={{ '--mk': `${size}px` } as CSSProperties} data-off={!shown || undefined} aria-hidden={at === 'today' || at === 'study' ? undefined : true}>
      {Loaded && <Loaded {...props} size={size} phone={phone} watching={watching} shown={shown} />}
    </div>
  )
}

export function Companion(props: CompanionProps) {
  return usePlayPrefs().mascot ? <Place {...props} /> : null
}
