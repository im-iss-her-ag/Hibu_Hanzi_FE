/*
 * The home screen: the land of chapter 1.1, a house and its yard. Every character learned leaves something or
 * someone here (src/tour/cast); the road has one stop per lesson and Mực stands at the next one.
 * Everything that moves is a CSS transform or opacity on a picture drawn once.
 */
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Figure } from '../../companion/figure/Figure'
import type { FigureHandle } from '../../companion/types'
import { CastArt } from '../cast/Cast'
import { castBeat, castPicture } from '../cast/art'
import type { LandProps, Lesson } from '../types'
import { place, type Field, type Placed } from './layout'
import { Far, Front, Ground, railY } from './scenery'
import '../tour.css'
import './land.css'

export type Hour = 'sang' | 'trua' | 'chieu' | 'dem'

/** Pictures that are not the whole scene of the character. */
const PICTURE: Record<string, string> = { 明: '明*', 天: '天*' }
/** Up in the air: no shadow, no sprout while they wait. */
const SKY = new Set(['天', '月'])
/** Far away: a seedling there would stand on the railway. */
const FAR = new Set(['车', '国'])
/** Their place shows what waits for them (hearth, table, pond, bed, cloth): no sprout needed. */
const HAS_PLACE = new Set(['火', '茶', '水', '花', '果'])
/** Big things seen as a faint shape long before their lesson. */
const LANDMARK = new Set(['家', '山'])
/** No more sleepers at once: a land of them would read as a debt. */
const MOST_ASLEEP = 10
const GROW_GAP = 460
const WALK = 1700

function hourNow(): Hour {
  if (document.documentElement.classList.contains('dark')) return 'dem'
  const h = new Date().getHours()
  return h >= 5 && h < 10 ? 'sang' : h >= 10 && h < 16 ? 'trua' : h >= 16 && h < 19 ? 'chieu' : 'dem'
}

/** The hour of the machine; the dark theme of the app is night. */
function useHour(forced?: Hour) {
  const [hour, setHour] = useState(hourNow)
  useEffect(() => {
    const tick = () => setHour(hourNow())
    const seen = new MutationObserver(tick)
    seen.observe(document.documentElement, { attributes: true, attributeFilter: ['class'] })
    const timer = window.setInterval(tick, 60_000)
    return () => {
      seen.disconnect()
      window.clearInterval(timer)
    }
  }, [])
  return forced ?? hour
}

const reduced = () => matchMedia('(prefers-reduced-motion: reduce)').matches

interface Size {
  w: number
  h: number
  field: Field
}

function useSize() {
  const root = useRef<HTMLDivElement>(null)
  const field = useRef<HTMLDivElement>(null)
  const [size, setSize] = useState<Size | null>(null)
  useLayoutEffect(() => {
    const measure = () => {
      const r = root.current!, f = field.current!
      if (!r.clientWidth || !r.clientHeight) return // hidden behind a show: keep the last size
      const next: Size = { w: r.clientWidth, h: r.clientHeight, field: { x: f.offsetLeft, y: f.offsetTop, w: f.offsetWidth, h: f.offsetHeight } }
      // The address bar of a phone coming and going is not worth drawing the land again.
      setSize((old) => (old && old.w === next.w && Math.abs(old.h - next.h) < 2 && Math.abs(old.field.h - next.field.h) < 2 && old.field.x === next.field.x ? old : next))
    }
    measure()
    const seen = new ResizeObserver(measure)
    seen.observe(root.current!)
    seen.observe(field.current!)
    return () => seen.disconnect()
  }, [])
  return { root, field, size }
}

const FLAME = 'M12 2c1 4 6 5.500 6 11.500A6 6 0 0 1 6 14c0-2.600 1.200-4 2.500-5 .1 1.800 1 2.800 2 3C9.600 8 10.500 4.500 12 2Z'

export function Land({ chapter, progress, current, streak, due, growing, onGrown, onPlay, onOpenChar, hour: forced }: LandProps & { hour?: Hour }) {
  const hour = useHour(forced)
  const { root, field, size } = useSize()
  const placed = useMemo(() => size && place(size.w, size.h, size.field), [size])

  const lessons = chapter.lessons
  const alive = useMemo(() => {
    const set = new Set<string>()
    for (const l of lessons) {
      const p = progress[l.id]
      for (const c of p?.done ? l.chars : (p?.learned ?? [])) set.add(c)
    }
    return set
  }, [lessons, progress])
  const lessonOf = useMemo(() => new Map(lessons.flatMap((l, i) => l.chars.map((c) => [c, i] as const))), [lessons])
  const asleep = useMemo(() => new Set(due.filter((c) => alive.has(c)).slice(0, MOST_ASLEEP)), [due, alive])

  const nowIndex = current ? lessons.findIndex((l) => l.id === current) : -1
  const lesson: Lesson | undefined = lessons[nowIndex]
  const home = nowIndex >= 0 ? nowIndex : lessons.length - 1

  /* ---- Growing: the new things rise one by one, then Mực walks on. ---- */
  const growKey = growing.join('')
  const [grown, setGrown] = useState({ key: '', n: 0 })
  const shown = growKey && grown.key === growKey ? grown.n : 0
  const waiting = useMemo(() => new Set([...growKey].slice(shown)), [growKey, shown])
  const rising = useMemo(() => new Set([...growKey].slice(0, shown)), [growKey, shown])
  const here = (c: string) => alive.has(c) && !waiting.has(c)

  const from = growKey ? (lessonOf.get(growKey[0]) ?? home) : home
  const [walked, setWalked] = useState('')
  const [walking, setWalking] = useState(false)
  const stop = growKey && walked !== growKey ? from : home

  const done = useRef(onGrown)
  useEffect(() => {
    done.current = onGrown
  })
  useEffect(() => {
    if (!growKey) return
    const n = [...growKey].length
    const timers: number[] = []
    const later = (ms: number, run: () => void) => timers.push(window.setTimeout(run, ms))
    if (reduced()) {
      setGrown({ key: growKey, n })
      setWalked(growKey)
      later(600, () => done.current())
    } else {
      setGrown({ key: growKey, n: 0 })
      setWalked('')
      for (let i = 1; i <= n; i++) later(350 + i * GROW_GAP, () => setGrown({ key: growKey, n: i }))
      const end = 350 + n * GROW_GAP + 700
      later(end, () => {
        setWalked(growKey)
        setWalking(true)
      })
      later(end + WALK + 250, () => {
        setWalking(false)
        done.current()
      })
    }
    return () => {
      timers.forEach(window.clearTimeout)
      setWalking(false)
    }
  }, [growKey])

  /* ---- Mực ---- */
  const squid = useRef<FigureHandle>(null)
  const body = useRef<HTMLButtonElement>(null)
  const was = useRef(stop)
  const squidSize = placed ? placed.board.squid * placed.size : 0
  const stand = (p: Placed, i: number): [number, number] => p.at(p.board.stops[i])
  const moveTo = (x: number, y: number) => `translate(${(x - squidSize / 2).toFixed(1)}px, ${(y - squidSize).toFixed(1)}px)`

  // He walks along the road, not across the flower beds.
  useLayoutEffect(() => {
    const before = was.current
    was.current = stop
    const el = body.current
    if (!el || !placed || before === stop || !walking || !el.animate) return
    const road = placed.board.road
    const step = before < stop ? 1 : -1
    const points: [number, number][] = []
    for (let i = before; i !== stop; i += step) {
      const [a, b] = [placed.at(road[i + 1]), placed.at(road[i + 1 + step])]
      for (let k = 0; k < 6; k++) points.push([a[0] + ((b[0] - a[0]) * k) / 6, a[1] + ((b[1] - a[1]) * k) / 6])
    }
    points.push(stand(placed, stop))
    const walk = el.animate(points.map(([x, y]) => ({ transform: moveTo(x, y) })), { duration: WALK, easing: 'cubic-bezier(.4,0,.5,1)', fill: 'backwards' })
    const hop = window.setTimeout(() => squid.current?.act('cheer'), WALK)
    return () => {
      walk.cancel()
      window.clearTimeout(hop)
    }
  }, [stop, walking])

  /* ---- A short word over whatever was touched. ---- */
  const [toast, setToast] = useState<{ text: string; x: number; y: number; n: number } | null>(null)
  const say = (text: string, x: number, y: number) => {
    setToast({ text, x: Math.max(116, Math.min(size!.w - 116, x)), y: Math.max(64, y), n: (toast?.n ?? 0) + 1 })
  }
  useEffect(() => {
    if (!toast) return
    const t = window.setTimeout(() => setToast(null), 2200)
    return () => window.clearTimeout(t)
  }, [toast])

  /* ---- The far layers lean a little after the pointer. ---- */
  useEffect(() => {
    const el = root.current!
    if (reduced()) return
    let frame = 0
    const move = (e: PointerEvent) => {
      if (frame) return
      frame = requestAnimationFrame(() => {
        frame = 0
        const x = e.clientX / window.innerWidth - 0.5
        for (const layer of el.querySelectorAll<SVGElement>('[data-depth]')) layer.style.translate = `${(-x * 22 * Number(layer.dataset.depth)).toFixed(1)}px 0`
      })
    }
    el.addEventListener('pointermove', move, { passive: true })
    return () => {
      el.removeEventListener('pointermove', move)
      cancelAnimationFrame(frame)
    }
  }, [root])

  const total = lessons.reduce((n, l) => n + l.chars.length, 0)
  const awake = lessons.reduce((n, l) => n + l.chars.filter(here).length, 0)
  const complete = !current && !growKey

  let world: ReactNode = null
  if (size && placed) {
    const { at, size: s, board, wide } = placed
    const things = lessons.flatMap((l) =>
      l.chars.map((c) => {
        const spot = board.spots[c]
        const pic = castPicture(PICTURE[c] ?? c)
        if (!spot || !pic) return null
        const [x, y] = at([spot[0], spot[1]])
        const h = spot[2] * s
        const w = h * pic.ratio
        const foot = SKY.has(c) ? 1 : pic.foot
        const bw = Math.max(44, w), bh = Math.max(44, h)
        const top = y - h * foot - (bh - h)
        const i = lessonOf.get(c)!
        const is = here(c)
        const sleeps = is && asleep.has(c)
        const next = !is && i === (growKey ? from : home)
        const look = is ? (sleeps ? 'sleep' : 'live') : next ? 'next' : LANDMARK.has(c) ? 'far' : 'later'
        const label = is ? (sleeps ? `Chữ ${c} đang ngủ gật, chạm để đánh thức` : `Chữ ${c}, chạm để xem diễn`) : `Chỗ của một chữ ở bài ${i + 1}`
        return (
          <button
            key={c}
            type="button"
            className={`tr-land-thing tr-land-${look}${rising.has(c) ? ' tr-land-rise' : ''}${SKY.has(c) ? ' tr-land-skything' : ''}`}
            data-c={c}
            style={{ left: x - bw / 2, top, width: bw, height: bh, zIndex: Math.round(y), '--tr-land-h': `${h}px`, '--tr-land-beat': castBeat(c).toFixed(3) } as CSSProperties}
            aria-label={label}
            tabIndex={look === 'later' || look === 'far' ? -1 : 0}
            onClick={() => (is ? onOpenChar(c) : say(i === home && current ? 'Mở màn để đánh thức chỗ này' : `Bài ${i + 1} thì chỗ này thức dậy`, x, y - h - 6))}
          >
            {look !== 'later' && (
              <span className="tr-land-pic" style={{ width: w, height: h }}>
                <CastArt char={PICTURE[c] ?? c} asleep={sleeps} />
              </span>
            )}
            {look === 'later' && !SKY.has(c) && !FAR.has(c) && !HAS_PLACE.has(c) && (
              <span className="tr-land-sprout" style={{ bottom: h * (foot - 1), width: Math.min(34, 26 * s), height: Math.min(34, 26 * s) }}>
                <svg viewBox="0 0 32 32" aria-hidden="true">
                  <ellipse cx="16" cy="27" rx="13" ry="4.500" style={{ fill: 'var(--tr-land-soil)' }} />
                  <path d="M16 27V16" stroke="#3f7d3a" strokeWidth="2.400" strokeLinecap="round" fill="none" />
                  <path d="M16 18c-1-6-6-7-9-6 0 5 4 8 9 6ZM16 16c1-6 6-8 9-7 0 5-4 9-9 7Z" fill="#6cb84a" />
                </svg>
              </span>
            )}
            {look === 'next' && !SKY.has(c) && <i className="tr-land-twinkle" />}
            {sleeps && (
              <span className="tr-land-zzz" aria-hidden="true">
                <i>z</i>
                <i>z</i>
                <i>Z</i>
              </span>
            )}
          </button>
        )
      }),
    )

    /* Sparks and the character's name over each thing as it rises. */
    const bursts = [...rising].map((c) => {
      const spot = board.spots[c]
      const [x, y] = at([spot[0], spot[1]])
      const h = spot[2] * s
      return (
        <span key={c} className="tr-land-burst" style={{ left: x, top: y - h * 0.45, '--tr-land-r': `${Math.max(36, h * 0.8)}px` } as CSSProperties} aria-hidden="true">
          <b />
          {Array.from({ length: 10 }, (_, i) => (
            <i key={i} style={{ '--tr-land-a': `${i * 36 + 8}deg` } as CSSProperties} />
          ))}
          <em lang="zh" style={{ top: -h * 0.55 - 38 }}>
            {c}
          </em>
        </span>
      )
    })

    const stops = board.stops.map((p, i) => {
      const [x, y] = at(p)
      const l = lessons[i]
      if (!l) return null
      const state = i === stop && current ? 'now' : progress[l.id]?.done ? 'done' : 'ahead'
      const open = state !== 'ahead'
      return (
        <button
          key={l.id}
          type="button"
          className={`tr-land-stop tr-land-stop-${state}`}
          style={{ left: x, top: y, zIndex: Math.round(y) - 6, '--tr-land-k': wide ? 1.35 * Math.min(1.25, Math.max(0.65, s)) : 0.86 * Math.min(1.25, Math.max(1, s)) } as CSSProperties}
          aria-label={state === 'now' ? `Mở màn bài ${i + 1}: ${l.title}` : state === 'done' ? `Diễn lại bài ${i + 1}: ${l.title}` : `Bài ${i + 1}: ${l.title}, chưa tới`}
          onClick={() => (open ? onPlay(l.id) : say(`${l.title}: học bài trước đã`, x, y - 24))}
        >
          <i />
          <b>
            {state === 'done' ? (
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M5 12.500l4.500 4.500L19 7.500" />
              </svg>
            ) : (
              i + 1
            )}
          </b>
        </button>
      )
    })

    const [sx, sy] = stand(placed, stop)
    const [fireX, fireY] = at([board.spots['火'][0], board.spots['火'][1]])
    const fireH = board.spots['火'][2] * s
    const [houseX, houseY] = at([board.spots['家'][0], board.spots['家'][1]])
    const houseH = board.spots['家'][2] * s
    const house = castPicture('家')!
    const [peakX, peakY] = at([board.spots['山'][0], board.spots['山'][1]])
    const peakH = board.spots['山'][2] * s
    const [sunX, sunY] = wide ? at([1085, 92]) : at([318, 40])
    const sun = (wide ? 84 : 44) * s

    world = (
      <>
        <div className="tr-land-sun" style={{ left: sunX, top: sunY, width: sun, height: sun }} aria-hidden="true">
          <span className="tr-land-rays" />
          <span className="tr-land-halo" />
          <span className="tr-land-disc" />
        </div>
        <div className="tr-land-stars" aria-hidden="true">
          <b />
          {Array.from({ length: 34 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 61.8) % 100}%`, top: ((i * 37) % 100) * 0.01 * (at([0, board.horizon])[1] - 40), '--tr-land-beat': ((i * 0.618) % 1).toFixed(3) } as CSSProperties} />
          ))}
        </div>
        <div className="tr-land-clouds" aria-hidden="true">
          {[0, 1, 2].map((i) => (
            <svg key={i} viewBox="0 0 120 48" style={{ top: size.field.y + [26, 58, 4][i] * s, width: [96, 66, 120][i] * (wide ? 1.5 : 1) * s, animationDuration: `${[96, 134, 160][i]}s`, animationDelay: `${[-20, -88, -120][i]}s` }}>
              <path d="M14 46C-2 46-2 24 16 24C16 8 40 2 50 16C58-2 92 2 92 22C116 18 124 46 102 46Z" />
            </svg>
          ))}
        </div>
        <Far w={size.w} h={size.h} placed={placed} />
        {here('火') && here('车') && (
          <div className="tr-land-train" style={{ top: railY(placed), '--tr-land-train': `${(wide ? 34 : 21) * s}px` } as CSSProperties} aria-hidden="true">
            <Train />
          </div>
        )}
        <Ground w={size.w} h={size.h} placed={placed} />

        {here('家') && <span className="tr-land-glow tr-land-glow-house" style={{ left: houseX, top: houseY - houseH * 0.36, width: houseH * 2, height: houseH * 1.5 }} aria-hidden="true" />}
        {here('火') && <span className="tr-land-glow" style={{ left: fireX, top: fireY - fireH * 0.3, width: fireH * 3.4, height: fireH * 2.6, zIndex: Math.round(fireY) - 1 }} aria-hidden="true" />}
        {here('山') && here('火') && <Puffs x={peakX - peakH * 0.02} y={peakY - peakH * 0.9} size={peakH * 0.13} z={Math.round(peakY) + 1} />}
        {here('家') && <Puffs x={houseX + houseH * house.ratio * 0.22} y={houseY - houseH * 0.98} size={houseH * 0.075} z={Math.round(houseY) + 1} />}

        {complete && <Garland w={size.w} house={[houseX, houseY, houseH]} />}
        {stops}
        {things}

        <button
          ref={body}
          type="button"
          className={`tr-land-squid${walking ? ' tr-land-walking' : ''}`}
          style={{ width: squidSize, height: squidSize, transform: moveTo(sx, sy), zIndex: Math.round(sy) + 2 }}
          // He stands on the stop of the next show: tapping him starts it, like tapping the stop.
          aria-label={current ? `Mực: mở màn bài ${nowIndex + 1}` : 'Mực'}
          tabIndex={current ? -1 : 0}
          onClick={() => {
            if (current && !growKey) return onPlay(current)
            squid.current?.act('wave')
            say('Cả nhà thức hết rồi!', sx, sy - squidSize - 4)
          }}
        >
          <span className="tr-land-squid-shadow" />
          <span className="tr-land-squid-bob">
            <Figure ref={squid} size={squidSize} mood={walking || growKey || complete ? 'happy' : 'idle'} />
          </span>
        </button>

        {bursts}

        <div className="tr-land-air" aria-hidden="true">
          {Array.from({ length: 16 }, (_, i) => (
            <i key={i} style={{ left: `${(i * 61.8 + 7) % 96}%`, '--tr-land-beat': ((i * 0.618) % 1).toFixed(3), '--tr-land-i': i } as CSSProperties} />
          ))}
        </div>
        {[0, 1].map((i) => {
          const [bx, by] = at(wide ? [[190, 410], [930, 420]][i] as [number, number] : [[58, 282], [306, 330]][i] as [number, number])
          return (
            <span key={i} className={`tr-land-butterfly tr-land-butterfly-${i}`} style={{ left: bx, top: by, width: 18 * s * (wide ? 1.7 : 1) }} aria-hidden="true">
              <svg viewBox="0 0 24 18">
                <path d="M12 9C9 0 0-1 1 6c0 5 7 5 11 3-4 2-9 4-7 7 3 3 7-2 7-7Z" />
                <path d="M12 9c3-9 12-10 11-3 0 5-7 5-11 3 4 2 9 4 7 7-3 3-7-2-7-7Z" />
              </svg>
            </span>
          )
        })}
        <Front w={size.w} h={size.h} placed={placed} />
      </>
    )
  }

  const bright = here('明')

  return (
    <div ref={root} className={`tr-land${placed?.wide ? ' tr-land-wide' : ''}`} data-hour={hour} data-bright={bright ? '' : undefined}>
      <div className="tr-land-world">
        {world}
        <div className="tr-land-mist" aria-hidden="true" />
      </div>
      <div ref={field} className="tr-land-field" aria-hidden="true" />

      <header className="tr-land-head">
        <div className="tr-land-title">
          <h1>{chapter.title}</h1>
          <p>
            <span className="tr-land-pips" aria-hidden="true">
              {lessons.map((l, i) => (
                <i key={l.id} className={progress[l.id]?.done ? 'tr-land-full' : i === nowIndex ? 'tr-land-here' : ''} />
              ))}
            </span>
            <span>
              <b>{awake}</b>/{total} chữ
            </span>
          </p>
        </div>
        <div className="tr-land-streak" aria-label={`Chuỗi ${streak} ngày`} role="img">
          <svg viewBox="0 0 24 24" aria-hidden="true" className={streak ? '' : 'tr-land-cold'}>
            <path d={FLAME} />
          </svg>
          <b>{streak}</b>
          <small>ngày</small>
        </div>
      </header>

      <div className="tr-land-card">
        <div className="tr-land-lesson">
          <p>
            <small>{lesson ? `Bài ${nowIndex + 1}` : 'Xong chương'}</small>
            <strong>{lesson ? lesson.title : 'Cả vùng đất đã thức'}</strong>
          </p>
          <div className="tr-land-chars" lang="zh">
            {(lesson ? lesson.chars : lessons[lessons.length - 1].chars).map((c) => (
              <span key={c} className={here(c) ? 'tr-land-known' : ''}>
                {c}
              </span>
            ))}
          </div>
        </div>
        <button type="button" className="tr-land-go" onClick={() => onPlay(lesson?.id ?? lessons[0].id)}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7 4.500v15l12.500-7.500Z" />
          </svg>
          <span>{lesson ? 'Mở màn' : 'Diễn lại'}</span>
        </button>
      </div>

      {toast && (
        <p key={toast.n} className="tr-land-toast" role="status" style={{ left: toast.x, top: toast.y }}>
          {toast.text}
        </p>
      )}
    </div>
  )
}

/** Steam or smoke: three round puffs rising in turn. */
function Puffs({ x, y, size, z }: { x: number; y: number; size: number; z: number }) {
  return (
    <span className="tr-land-puffs" style={{ left: x, top: y, zIndex: z, '--tr-land-puff': `${size}px` } as CSSProperties} aria-hidden="true">
      <i />
      <i />
      <i />
    </span>
  )
}

/** 火车: once fire and car are both learned, the train runs under the mountains. */
function Train() {
  const car = (x: number, body: string) => (
    <g transform={`translate(${x} 0)`}>
      <rect x="0" y="8" width="42" height="22" rx="5" fill={body} />
      <path d="M5 13h9v8H5ZM17 13h9v8h-9ZM29 13h8v8h-8Z" fill="#fff3d6" />
      <circle cx="10" cy="31" r="4.500" fill="#221a18" />
      <circle cx="32" cy="31" r="4.500" fill="#221a18" />
    </g>
  )
  return (
    <svg viewBox="0 0 190 36">
      {car(2, '#e2a72e')}
      {car(48, '#3d8f86')}
      {car(94, '#d8607a')}
      <g transform="translate(140 0)">
        <path d="M0 8h20V3h6v5h9q11 2 12 14v8H0Z" fill="#c93a2e" />
        <path d="M30-4h8l-1 12h-6Z" fill="#221a18" />
        <path d="M5 12h11v9H5Z" fill="#fff3d6" />
        <circle cx="11" cy="31" r="5" fill="#221a18" />
        <circle cx="36" cy="31" r="5" fill="#221a18" />
      </g>
    </svg>
  )
}

/** The whole chapter awake: strings of flags from the trees to the roof. */
function Garland({ w, house: [x, y, h] }: { w: number; house: [number, number, number] }) {
  const tones = ['#c93a2e', '#f2b632', '#3d8f86', '#d8607a', '#6b4fa0']
  const roof = y - h * 0.52
  const strings = [
    { from: [-6, y - h * 0.7], to: [x - h * 0.3, roof] },
    { from: [x + h * 0.3, roof], to: [w + 6, y - h * 0.7] },
  ] as const
  const flag = Math.max(10, Math.min(17, h * 0.11))
  return (
    <svg className="tr-land-garland" width={w} height={y} aria-hidden="true">
      {strings.map(({ from: [ax, ay], to: [bx, by] }, k) => {
        const mx = (ax + bx) / 2
        const my = (ay + by) / 2 + h * 0.16
        const n = Math.max(4, Math.round(Math.abs(bx - ax) / (flag * 2.3)))
        return (
          <g key={k}>
            <path d={`M${ax} ${ay}Q${mx} ${my} ${bx} ${by}`} fill="none" stroke="#7a4a2a" strokeWidth="1.8" />
            {Array.from({ length: n }, (_, i) => {
              const t = (i + 0.5) / n
              const px = (1 - t) * (1 - t) * ax + 2 * t * (1 - t) * mx + t * t * bx
              const py = (1 - t) * (1 - t) * ay + 2 * t * (1 - t) * my + t * t * by
              return <path key={i} className="tr-land-flag" d={`M${px - flag / 2} ${py - 1}h${flag}l${-flag / 2} ${flag * 1.15}Z`} fill={tones[(i + k * 2) % tones.length]} />
            })}
          </g>
        )
      })}
    </svg>
  )
}

export default Land
