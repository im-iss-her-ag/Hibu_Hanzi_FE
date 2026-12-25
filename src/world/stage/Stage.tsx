// The land itself: sky, four layers that slide at their own speed, whatever moves by the wind, whoever is out, and what
// falls on all of it. Only the ground is really scrolled (so fingers, wheels and focus work as anywhere); the other
// layers follow it.
import { lazy, memo, Suspense, useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { prefersReducedMotion } from '../../hooks/useSwipe'
import type { SoulMood } from '../../mascot/soul/rig'
import { floorAt, type Dweller, type Placed } from '../people'
import { dice, GLOOM, WIND } from '../sky'
import { HEIGHT, WIDTH, type Chat, type Scene, type Sky, type Thing, type Weather } from '../types'
import { makeFall } from './fall'
import type { Gear } from './gear'
import { One, type Hand } from './One'
import './stage.css'

const Passing = lazy(() => import('./Passing'))

export interface StageProps {
  realm: number
  scene: Scene
  people: readonly Placed[]
  chats: readonly Chat[]
  sky: Sky
  weather: Weather
  /** Who is being talked to. */
  chosen: number | null
  onTap: (who: Dweller) => void
  onWord: (word: string) => void
  onAway: () => void
  /** It flashes. */
  onBolt?: () => void
  /** Other names for a screen reader, while the real ones would give a game away. */
  labels?: { who: (who: Dweller) => string; word: (word: string) => string }
  /** Left edge to open at, in ground units; by default the realm's best view. */
  from?: number
  /** Lets the owner ask for things: say a line, look for somebody. */
  api?: (api: StageApi | null) => void
}
export interface StageApi {
  say: (id: number, text: string) => void
  hop: (id: number) => void
  /** One of the hundred shows what it can do. */
  trick: (id: number) => Promise<boolean>
  /** Slide until this one is in the middle, or `at` across the screen (0..1); false when it is not out now. */
  find: (id: number, at?: number) => boolean
  face: (id: number, mood: SoulMood, ms: number) => void
  /** Everybody in sight turns the eyes to x (ground units). */
  look: (x: number, ms: number) => void
  /** Where across the screen somebody or a word of the landscape is: 0..1 when in sight, beyond that when not; null when not here. */
  where: (who: number | string) => number | null
  /** What scrolls, and all of the stage. */
  scroller: () => HTMLElement | null
  el: () => HTMLElement | null
}

const LAYERS = ['far', 'mid', 'front'] as const
type Layer = keyof typeof WIDTH
/** Units beyond the edge of the screen where things are already alive. */
const NEAR = 260

const Things = memo(function Things({ list, on, from, to, onWord, label }: { list: readonly Thing[]; on: Layer; from: number; to: number; onWord?: (word: string) => void; label?: (word: string) => string }) {
  return list.map((t, i) => {
    if ((t.on ?? 'ground') !== on) return null
    const off = t.move !== 'drift' && (t.x > to || t.x + t.w < from)
    const style: CSSProperties = { '--x': t.x, '--y': t.y - t.h, '--w': t.w, '--h': t.h, '--d': `${-((t.x * 7 + i * 131) % 60) / 10}s`, zIndex: on === 'ground' ? Math.round(t.y) : undefined } as CSSProperties
    const art = <svg viewBox={`0 0 ${t.w} ${t.h}`} aria-hidden="true"><t.Draw /></svg>
    return t.word && onWord
      ? <button key={i} type="button" className="w-thing" data-move={t.move} data-off={off || undefined} tabIndex={off ? -1 : 0} style={style} data-word={t.word} aria-label={label?.(t.word) ?? t.word} onClick={() => onWord(t.word!)}>{art}</button>
      : <div key={i} className="w-thing" data-move={t.move} data-off={off || undefined} style={style}>{art}</div>
  })
})
const Land = memo(function Land({ width, Draw }: { width: number; Draw: () => React.ReactNode }) {
  return <svg className="w-land" viewBox={`0 0 ${width} ${HEIGHT}`} aria-hidden="true"><Draw /></svg>
})

const STARS = (() => {
  const roll = dice(7)
  return Array.from({ length: 90 }, () => [roll() * 160, roll() * 62, 0.8 + roll() * 1.7, Math.floor(roll() * 3)] as const)
})()
const CLOUD = ['M14 44c-14 0-16-20 0-22 2-16 26-20 33-7 9-9 27-3 26 9 16-1 18 20 2 20Z', 'M10 40c-12-2-10-18 3-18C16 6 40 4 45 18c10-7 24-1 23 9 12 0 12 13 0 13Z', 'M16 42C0 42-2 24 13 22 18 4 44 6 47 19c12-6 25 2 23 12 13 1 11 11-2 11Z']

const SkyView = memo(function SkyView({ sky, air }: { sky: Sky; air: Scene['air'] }) {
  return (
    <div className="w-sky" aria-hidden="true">
      {/* Three pictures, not one: what twinkles inside a picture is painted again on every frame. */}
      <div className="w-stars">
        {[0, 1, 2].map((k) => <svg key={k} viewBox="0 0 160 100" preserveAspectRatio="xMidYMin slice" style={{ '--k': k } as CSSProperties}>{STARS.map(([x, y, r, g], i) => g === k && <circle key={i} cx={x} cy={y} r={r * 0.13} />)}</svg>)}
      </div>
      {air !== 'water' && air !== 'space' && <span className={sky === 'night' ? 'w-moon' : 'w-sun'} />}
      {air !== 'water' && air !== 'space' && [0, 1, 2, 3, 4].map((i) => <svg key={i} className="w-cloud" viewBox="0 0 92 50" style={{ '--i': i } as CSSProperties}><path d={CLOUD[i % 3]} /></svg>)}
    </div>
  )
})

const COVER: Partial<Record<Weather, SoulMood>> = { snow: 'happy', storm: 'scared', fog: 'think' }

export function Stage({ realm, scene, people, chats, sky, weather, chosen, onTap, onWord, onAway, onBolt, labels, from, api }: StageProps) {
  const stage = useRef<HTMLDivElement>(null)
  const scroll = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const layer = useRef<Partial<Record<Layer, HTMLDivElement | null>>>({})
  const hands = useRef(new Map<number, Hand>())
  const fall = useRef<ReturnType<typeof makeFall> | null>(null)
  const size = useRef({ u: 1, w: 0, h: 0 })
  /** What can be seen, in ground units, in coarse steps; and how far along the land that is, 0..1. */
  const [view, setView] = useState({ from: 0, to: 2000, t: 0 })
  /** What passes by is fetched when the land stands. */
  const [settled, setSettled] = useState(false)
  useEffect(() => {
    const t = window.setTimeout(() => setSettled(true), 1200)
    return () => window.clearTimeout(t)
  }, [])
  const floats = (scene.air ?? 'land') !== 'land' && scene.air !== 'sky'

  // ---------- sliding ----------
  const place = () => {
    const el = scroll.current
    if (!el) return
    const { u, w } = size.current
    const t = Math.max(0, Math.min(1, el.scrollLeft / Math.max(1, WIDTH.ground * u - w)))
    for (const k of LAYERS) {
      const l = layer.current[k]
      if (l) l.style.transform = `translate3d(${-t * Math.max(0, WIDTH[k] * u - w)}px,0,0)`
    }
    const left = Math.round(el.scrollLeft / u / 120) * 120
    setView((v) => (v.from === left && v.to === left + w / u ? v : { from: left, to: left + w / u, t }))
  }
  useLayoutEffect(() => {
    const el = stage.current!
    let first = true
    const fit = () => {
      const w = el.clientWidth, h = el.clientHeight
      const middle = first ? null : (scroll.current!.scrollLeft + size.current.w / 2) / size.current.u
      // Never narrower than the far layer; the sky is what gets cut then.
      const u = Math.max(h / HEIGHT, w / WIDTH.far)
      size.current = { u, w, h }
      el.style.setProperty('--u', `${u}px`)
      scroll.current!.scrollLeft = middle === null ? (from ?? scene.thumb) * u : middle * u - w / 2
      first = false
      fall.current?.resize()
      place()
    }
    fit()
    const watch = new ResizeObserver(fit)
    watch.observe(el)
    let raf = 0
    const onScroll = () => { raf ||= requestAnimationFrame(() => { raf = 0; place() }) }
    const s = scroll.current!
    s.addEventListener('scroll', onScroll, { passive: true })
    // A wheel that only goes up and down still walks along the land.
    const onWheel = (e: WheelEvent) => {
      if (e.ctrlKey || Math.abs(e.deltaX) > Math.abs(e.deltaY)) return
      e.preventDefault()
      s.scrollLeft += e.deltaY * (e.deltaMode ? 32 : 1)
    }
    s.addEventListener('wheel', onWheel, { passive: false })
    return () => {
      watch.disconnect()
      cancelAnimationFrame(raf)
      s.removeEventListener('scroll', onScroll)
      s.removeEventListener('wheel', onWheel)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene])

  // With a mouse the land is pulled by hand.
  const pull = useRef<{ x: number; left: number; moved: boolean } | null>(null)

  // ---------- weather ----------
  const wind = WIND[weather]
  useEffect(() => {
    const f = makeFall(canvas.current!, scene.air ?? 'land', () => size.current.h - (HEIGHT - 700) * size.current.u)
    fall.current = f
    return () => { f.stop(); fall.current = null }
  }, [scene])
  useEffect(() => {
    if (prefersReducedMotion()) return
    fall.current?.set(weather, sky, wind)
  }, [scene, weather, sky, wind])
  const [bolt, setBolt] = useState(0)
  useEffect(() => {
    if (weather !== 'storm' || prefersReducedMotion()) return
    let t = 0
    const next = () => {
      t = window.setTimeout(() => {
        if (!document.hidden) {
          setBolt((n) => n + 1)
          onBolt?.()
          hands.current.forEach((h) => { if (h.free() && Math.random() < 0.7) { h.hop(); h.face('scared', 1500) } })
        }
        next()
      }, 6000 + Math.random() * 9000)
    }
    next()
    return () => window.clearTimeout(t)
  }, [weather, onBolt])
  const gearOf = (p: Placed): Gear => {
    if (scene.air === 'water' || scene.air === 'space' || p.spot?.as === 'swim') return null
    const k = p.who.id % 7
    if (weather === 'rain' || weather === 'storm') return k < 3 ? 'leaf' : k === 3 ? 'paper' : null
    if (weather === 'drizzle') return k === 0 ? 'leaf' : k === 3 ? 'paper' : null
    return weather === 'snow' && p.who.look.slot !== 'head' && p.who.look.slot !== 'eyes' ? 'snow' : null
  }

  // ---------- they talk to each other ----------
  const seen = useRef(view)
  seen.current = view
  const quiet = useRef(chosen)
  quiet.current = chosen
  useEffect(() => {
    const id = new Map(people.map((p) => [p.who.hanzi, p.who.id]))
    const pairs = chats.filter(([a, b]) => id.has(a) && id.has(b))
    const timers: number[] = []
    let turn = Math.floor(Math.random() * 97)
    const later = (ms: number, f: () => void) => void timers.push(window.setTimeout(f, ms))
    const go = () => {
      if (document.hidden || quiet.current !== null) return later(2500, go)
      const { from: lo, to: hi } = seen.current
      const inView = (h?: Hand): h is Hand => !!h && h.free() && h.x() > lo + 40 && h.x() < hi - 40
      const chat = pairs.map((_, i) => pairs[(i + turn) % pairs.length]).find(([a, b]) => {
        const ha = hands.current.get(id.get(a)!), hb = hands.current.get(id.get(b)!)
        return inView(ha) && inView(hb) && Math.abs(ha.x() - hb.x()) < 420
      })
      turn++
      if (!chat) {
        // Nobody to talk to: a word to oneself.
        const alone = people.filter((p) => p.who.idle.length && inView(hands.current.get(p.who.id)))
        const p = alone[Math.floor(Math.random() * alone.length)]
        if (p) hands.current.get(p.who.id)!.say(p.who.idle[turn % p.who.idle.length])
        return later(6500 + Math.random() * 4000, go)
      }
      const [a, b, ...lines] = chat
      const two = [hands.current.get(id.get(a)!)!, hands.current.get(id.get(b)!)!]
      const gap = two[1].x() - two[0].x()
      const ms = Math.abs(gap) > 130 ? two[1].walkTo(two[0].x() + Math.sign(gap) * 104) : 0
      let at = Math.min(ms, 6000) + 250
      lines.forEach((l, i) => {
        const read = 1500 + l.length * 48
        later(at, () => { if (quiet.current === null) { two[i % 2].say(l, read); two[i % 2].hop() } })
        at += read + 200
      })
      later(at + 5000 + Math.random() * 5000, go)
    }
    later(2200, go)
    return () => timers.forEach((t) => window.clearTimeout(t))
  }, [people, chats])

  const self = useRef<StageApi | null>(null)
  useEffect(() => {
    self.current = {
      say: (i, text) => hands.current.get(i)?.say(text),
      hop: (i) => hands.current.get(i)?.hop(),
      trick: (i) => hands.current.get(i)?.trick() ?? Promise.resolve(false),
      face: (i, mood, ms) => hands.current.get(i)?.face(mood, ms),
      find: (i, at = 0.5) => {
        const h = hands.current.get(i)
        if (!h) return false
        scroll.current!.scrollTo({ left: h.x() * size.current.u - size.current.w * at, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
        return true
      },
      look: (x, ms) => {
        const { from: lo, to: hi } = seen.current
        hands.current.forEach((h) => { if (h.x() > lo && h.x() < hi) h.look(x, ms) })
      },
      where: (who) => {
        const thing = typeof who === 'string' ? scene.things.find((t) => t.word === who) : undefined
        const x = thing ? thing.x + thing.w / 2 : typeof who === 'number' ? hands.current.get(who)?.x() : undefined
        return x === undefined ? null : (x * size.current.u - scroll.current!.scrollLeft) / size.current.w
      },
      scroller: () => scroll.current,
      el: () => stage.current,
    }
    api?.(self.current)
    return () => api?.(null)
  }, [api, scene])

  const ground = useMemo(() => (x: number, depth: number) => floorAt(scene.floor, x) + depth, [scene])
  /** What of a layer is in sight, in its own units. */
  const slice = (k: Layer): [number, number] => {
    const { u, w } = size.current
    const left = (view.t * Math.max(0, WIDTH[k] * u - w)) / u
    return [left - NEAR, left + w / u + NEAR]
  }
  const back = (k: 'far' | 'mid' | 'front', Draw: () => React.ReactNode) => {
    const [lo, hi] = slice(k)
    return (
      <div ref={(el) => void (layer.current[k] = el)} className={`w-layer w-${k}`} style={{ '--span': WIDTH[k] } as CSSProperties}>
        <Land width={WIDTH[k]} Draw={Draw} />
        <Things list={scene.things} on={k} from={lo} to={hi} />
      </div>
    )
  }

  return (
    <div
      ref={stage}
      className={`w-stage lit w-r${realm}`}
      data-sky={sky}
      data-weather={weather}
      data-air={scene.air ?? 'land'}
      style={{ '--wind': wind, '--gloom': GLOOM[weather] } as CSSProperties}
    >
      <SkyView sky={sky} air={scene.air} />
      {back('far', scene.Far)}
      {back('mid', scene.Mid)}
      <div className="w-fog" aria-hidden="true"><i /><i /><i /></div>
      <div
        ref={scroll}
        className="w-scroll"
        tabIndex={-1}
        onPointerDown={(e) => {
          if (e.pointerType === 'mouse' && !(e.target as Element).closest('.w-one')) pull.current = { x: e.clientX, left: e.currentTarget.scrollLeft, moved: false }
        }}
        onPointerMove={(e) => {
          const p = pull.current
          if (!p) return
          if (!e.buttons) { pull.current = null; return }
          if (Math.abs(e.clientX - p.x) > 5) p.moved = true
          if (p.moved) e.currentTarget.scrollLeft = p.left - (e.clientX - p.x)
        }}
        onClickCapture={(e) => {
          if (pull.current?.moved) e.stopPropagation()
          pull.current = null
        }}
        onClick={(e) => !(e.target as Element).closest('button') && onAway()}
      >
        <div className="w-layer w-ground" style={{ '--span': WIDTH.ground } as CSSProperties}>
          <Land width={WIDTH.ground} Draw={scene.Ground} />
          <Things list={scene.things} on="ground" from={view.from - NEAR} to={view.to + NEAR} onWord={onWord} label={labels?.word} />
          {people.map((p) => (
            <One
              key={p.who.id}
              ref={(h) => { if (h) hands.current.set(p.who.id, h); else hands.current.delete(p.who.id) }}
              placed={p}
              ground={ground}
              floats={floats}
              live={p.x > view.from - NEAR && p.x < view.to + NEAR}
              chosen={chosen === p.who.id}
              gear={gearOf(p)}
              under={p.who.id % 3 === 0 ? COVER[weather] ?? null : null}
              onTap={() => onTap(p.who)}
              label={labels?.who(p.who)}
            />
          ))}
          {settled && <Suspense fallback={null}><Passing realm={realm} sky={sky} weather={weather} api={self} /></Suspense>}
        </div>
      </div>
      {back('front', scene.Front)}
      <div className="w-fog is-near" aria-hidden="true"><i /></div>
      <div className="w-gloom" aria-hidden="true" />
      <canvas ref={canvas} className="w-fall" aria-hidden="true" />
      {bolt > 0 && <div key={bolt} className="w-bolt" aria-hidden="true"><svg viewBox="0 0 60 200" style={{ left: `${(bolt * 37) % 80 + 8}%` }}><path d="M34 0 12 88h18L14 200l38-128H32L48 0Z" /></svg></div>}
    </div>
  )
}
