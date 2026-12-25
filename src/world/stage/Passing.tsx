// Things that happen to somebody who stays, and what the land wears on feast days. It lives inside the ground layer of
// the stage, so its coordinates are ground units and it scrolls with the land. Load it lazily.
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type MouseEvent, type RefObject } from 'react'
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { BODY, FIN_L, FIN_R, LEGS } from '../../mascot/shape'
import type { Sky, Weather } from '../types'
import type { Act, Actor, Plays } from './acts/kit'
import { BURST, DRESS } from './dress'
import { ACTS, dressOf, nextEvent, xAt, type Dress } from './passing'
import './passing.css'

/** What it asks of the stage; `look` turns the eyes of everybody in sight to x (ground units) for a while. */
export type Onlookers = RefObject<{ hop: (id: number) => void; look?: (x: number, ms: number) => void } | null>

export interface PassingProps {
  realm: number
  sky: Sky
  weather: Weather
  api?: Onlookers
  /** The day to dress for; default today. */
  date?: Date
  /** For the lab: play this one at once. */
  play?: string
}

/** One file for each realm; only what is about to play is fetched. */
const realms = import.meta.glob<{ default: Plays }>('./acts/r*.ts')

const circles = (d: string) => d.replace(/@([\d.]+),([\d.]+),([\d.]+)/g, (_, x, y, r) => `M${x - r} ${y}a${r} ${r} 0 1 0 ${2 * r} 0a${r} ${r} 0 1 0 ${-2 * r} 0`)

function Art({ art }: { art: string }) {
  return art.split('|').map((token, i) => {
    const [kind, ...rest] = token.split(' ')
    if (kind === 'q') {
      const [c, x, y, s] = rest
      return (
        <g key={i} className={`p-${c}`} transform={`translate(${x} ${y}) scale(${s})`}>
          <path d={BODY + FIN_L + FIN_R} />
          <path className="p-legs" d={LEGS.join('')} />
          <path className="p-w" d={circles('@46,64,11@74,64,11')} />
          <path className="p-k" d={circles('@45,66,5@73,66,5')} />
        </g>
      )
    }
    if (kind === 't') {
      const [c, x, y, size, text] = rest
      return <text key={i} className={`han p-${c}`} x={x} y={y} fontSize={size}>{text}</text>
    }
    return <path key={i} className={`p-${kind}`} d={circles(rest.join(' '))} />
  })
}

const Picture = ({ art, w, h }: { art: string; w: number; h: number }) => <svg viewBox={`0 0 ${w} ${h}`} aria-hidden="true"><Art art={art} /></svg>

/** A bubble that stays on the screen, like the squids' own. */
function Said({ text }: { text: string }) {
  const el = useRef<HTMLSpanElement>(null)
  useLayoutEffect(() => {
    const b = el.current!
    const r = b.getBoundingClientRect()
    const room = b.closest('.w-stage')!.getBoundingClientRect()
    const shift = r.left < room.left + 8 ? room.left + 8 - r.left : r.right > room.right - 8 ? room.right - 8 - r.right : 0
    b.style.setProperty('--shift', `${Math.max(-r.width / 2 + 18, Math.min(r.width / 2 - 18, shift))}px`)
  }, [text])
  return <span ref={el} className="w-said" role="status">{text}</span>
}

/** A line that goes away by itself. */
function useLine<T extends { text: string }>() {
  const [line, setLine] = useState<T | null>(null)
  useEffect(() => {
    if (!line) return
    const t = window.setTimeout(() => setLine(null), Math.min(4600, 1400 + line.text.length * 45))
    return () => window.clearTimeout(t)
  }, [line])
  return [line, setLine] as const
}

const jump = (e: MouseEvent<HTMLElement>) => {
  if (!prefersReducedMotion()) e.currentTarget.animate([{ translate: '0 0' }, { translate: '0 -28%' }, { translate: '0 0' }], { duration: 420, easing: 'ease-out' })
}
const units = (n: number) => `calc(var(--u) * ${Math.round(n)})`

function Show({ act, cx, ms, api }: { act: Act; cx: number; ms: number; api?: Onlookers }) {
  const [name, tap, cast, says] = act
  const els = useRef<(HTMLDivElement | null)[]>([])
  const [line, setLine] = useLine<{ who: number; text: string }>()
  const start = useRef(0)
  const look = (actor: Actor) => api?.current?.look?.(cx + xAt(actor[3], (performance.now() - start.current) / ms), 1100)

  useLayoutEffect(() => {
    const timing: KeyframeAnimationOptions = { duration: ms, fill: 'both' }
    const running = cast.flatMap(([, w, h, keys], i) => {
      const el = els.current[i]!
      return [
        // Hidden, not only clear: what cannot be seen must not catch a finger.
        el.animate(keys.map(([offset, x, y, , , o = 1]) => ({ offset, opacity: o, visibility: o ? 'visible' : 'hidden', transform: `translate(${units(cx + x - w / 2)}, ${units(y - h)})` })), timing),
        el.firstElementChild!.animate(keys.map(([offset, , , r = 0, s = 1]) => ({ offset, transform: s < 0 ? `scale(${s}, ${-s}) rotate(${r}deg)` : `rotate(${r}deg) scale(${s})` })), timing),
      ]
    })
    return () => running.forEach((a) => a.cancel())
  }, [cast, cx, ms])

  useEffect(() => {
    start.current = performance.now()
    const timers = says.map(([t, who, text]) => window.setTimeout(() => setLine({ who, text }), t * ms))
    const watch = window.setInterval(() => look(cast[0]), 900)
    return () => {
      timers.forEach((t) => window.clearTimeout(t))
      window.clearInterval(watch)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [says, ms])

  return cast.map((actor, i) => {
    const [art, w, h, keys, motion, z] = actor
    return (
      <div key={i} ref={(el) => void (els.current[i] = el)} className="p-a" style={{ '--w': w, '--h': h, zIndex: z ?? Math.round(keys[0][2]) } as CSSProperties}>
        <div className="p-r">
          <button type="button" className={`p-hit ${motion ?? ''}`} tabIndex={i ? -1 : 0} aria-label={name} onClick={(e) => { jump(e); setLine({ who: i, text: tap }); look(actor) }}>
            <Picture art={art} w={w} h={h} />
          </button>
        </div>
        {line?.who === i && <Said text={line.text} />}
      </div>
    )
  })
}

/** Still things of the day: strings high above every head, props at the back where everybody walks in front. */
function Decor({ days, night, floats }: { days: readonly Dress[]; night: boolean; floats: boolean }) {
  const [line, setLine] = useLine<{ at: number; text: string }>()
  const hang = days.flatMap((d) => DRESS[d].hang ?? [])[0]
  const props = days.flatMap((d) => (DRESS[d].prop ? [DRESS[d].prop] : []))
  const fire = night && (days.includes('tet') || days.includes('tetduong'))
  const at = (x: number, y: number, w: number, h: number, z: number) => ({ '--w': w, '--h': h, left: units(x), top: units(y - h), zIndex: z }) as CSSProperties
  return (
    <>
      {hang && Array.from({ length: 8 }, (_, i) => (
        <div key={i} className="p-a p-hang" style={at(i * 400, 232, 400, 140, 1)}><Picture art={hang} w={400} h={140} /></div>
      ))}
      {fire && Array.from({ length: 9 }, (_, i) => (
        <div key={i} className="p-a p-boom" style={{ ...at(90 + i * 330, 250 + ((i * 97) % 190), 120, 120, 1), '--d': `${(i * 0.73) % 3}s` } as CSSProperties}>
          <svg viewBox="0 0 120 120" aria-hidden="true"><path className={`p-${'YRC'[i % 3]}`} d={BURST} /></svg>
        </div>
      ))}
      {props.length > 0 && Array.from({ length: 4 }, (_, i) => {
        const [art, w, h, text] = props[i % props.length]
        // Taller than the squids who walk in front of it, or nobody would know it is there.
        return (
          <div key={i} className="p-a" style={at(330 + i * 750, 738, w * 1.3, h * 1.3, 699)}>
            <button type="button" className={`p-hit ${floats ? 'm-bob' : ''}`} tabIndex={i === 1 ? 0 : -1} aria-label={text.slice(0, text.indexOf(','))} onClick={(e) => { jump(e); setLine({ at: i, text }) }}>
              <Picture art={art} w={w} h={h} />
            </button>
            {line?.at === i && <Said text={line.text} />}
          </div>
        )
      })}
    </>
  )
}

/** While developing: ?ngay=2027-02-06 (and &gio=21) shows a day, ?dien=ga plays one of them at once. */
const lab = import.meta.env.DEV ? new URLSearchParams(location.search) : null
const LAB_DAY = lab?.get('ngay') ? new Date(`${lab.get('ngay')}T${(lab.get('gio') ?? '10').padStart(2, '0')}:00`) : undefined

export default function Passing({ realm, sky, weather, api, date = LAB_DAY, play = lab?.get('dien') ?? undefined }: PassingProps) {
  const root = useRef<HTMLDivElement>(null)
  const [show, setShow] = useState<{ act: Act; cx: number; ms: number; n: number } | null>(null)
  const latest = useRef({ sky, weather, date })
  latest.current = { sky, weather, date }
  const today = (date ?? new Date()).toDateString() + (sky === 'night')
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const days = useMemo(() => dressOf(date ?? new Date()), [today])

  useEffect(() => {
    if (prefersReducedMotion()) return
    const past: string[] = []
    let t = 0
    /** Grows with every stop, so that a file which arrives late plays nothing. */
    let turn = 0
    const stop = () => {
      turn++
      window.clearTimeout(t)
      setShow(null)
    }
    const run = async (id: string, ms: number) => {
      const mine = turn
      const realmOfIt = ACTS.find((a) => a[0] === id)![1]
      const plays = await realms[`./acts/r${realmOfIt}.ts`]().then((m) => m.default, () => null)
      const el = root.current?.closest('.w-scroll')
      if (mine !== turn || !el) return
      const u = Number.parseFloat(getComputedStyle(root.current!).getPropertyValue('--u')) || 1
      const half = el.clientWidth / u / 2
      const n = past.push(id)
      // No network: nothing passes, and the next one is tried later.
      if (!plays) return wait()
      setShow({ act: plays[id](Math.max(200, half)), ms, cx: el.scrollLeft / u + half, n })
      t = window.setTimeout(() => { setShow(null); wait() }, ms)
    }
    const wait = () => {
      const now = latest.current
      const next = nextEvent({ realm, sky: now.sky, weather: now.weather, past }, now.date ?? new Date(), Math.random)
      if (next) t = window.setTimeout(() => void run(next.id, next.ms), next.wait)
    }
    const seen = () => {
      stop()
      if (!document.hidden) wait()
    }
    document.addEventListener('visibilitychange', seen)
    const asked = ACTS.find((a) => a[0] === play)
    if (asked) t = window.setTimeout(() => void run(asked[0], asked[2] * 1000), 50)
    else if (!document.hidden) wait()
    return () => {
      stop()
      document.removeEventListener('visibilitychange', seen)
    }
  }, [realm, play])

  return (
    <div ref={root} className={`p-root ${days.map((d) => `p-on-${d}`).join(' ')}`}>
      <Decor days={days} night={sky === 'night'} floats={realm === 7 || realm >= 9} />
      {show && <Show key={show.n} act={show.act} cx={show.cx} ms={show.ms} api={api} />}
    </div>
  )
}
