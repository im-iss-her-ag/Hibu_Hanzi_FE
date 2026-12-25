// "Ngắm cảnh": the land as a living picture, for a second screen or a tablet on a shelf. It lies over the walking page:
// the bars go away, the ground slides slowly by itself, a clock sits in a corner, and now and then one of those in sight
// is introduced with its character.
import { useEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { Clock, Maximize2, SkipForward, X } from 'lucide-react'
import { TonePinyin } from '../components/TonePinyin'
import { prefersReducedMotion } from '../hooks/useSwipe'
import { choose, freeCorner, isNight, nextWeather, passed, SPEED, start, step, type Box, type Glide } from './driftPlan'
import { sceneOf } from './land'
import type { Placed } from './people'
import { WIDTH, type Weather } from './types'
import './drift.css'

/** All it asks of the stage (`StageApi` has both). Each squid's button also carries `data-who="<id>"`. */
export interface DriftStage {
  /** The element whose `scrollLeft` moves the land. */
  scroller: () => HTMLElement | null
  hop: (id: number) => void
}
export interface DriftProps {
  api: RefObject<DriftStage | null>
  /** Who is out in this realm; empty while it is on its way. */
  people: readonly Placed[]
  realm: number
  onRealm: (realm: number) => void
  onWeather: (w: Weather) => void
  onLeave: () => void
  /** More buttons for the bar, e.g. the sound switch. */
  children?: ReactNode
}

const CLOCK = 'hibu_muc_drift_clock'
/** Seconds: an introduction, between two (twice that late at night), between two stills. */
const SHOW = 9, EVERY = 45, STILL = 40
const FADE = 1500
const spell = () => Math.round(360 + Math.random() * 240)
const time = (d: Date) => d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })

interface Intro { who: Placed['who']; corner: number; drop: number; out?: boolean }

export default function Drift(props: DriftProps) {
  const { children, onLeave } = props
  const root = useRef<HTMLDivElement>(null)
  const [bar, setBar] = useState(false)
  const [idle, setIdle] = useState(false)
  const [clock, setClock] = useState(() => {
    try { return localStorage.getItem(CLOCK) !== '0' } catch { return true }
  })
  const [now, setNow] = useState(() => new Date())
  const [veil, setVeil] = useState({ on: false, colour: '' })
  const [intro, setIntro] = useState<Intro | null>(null)
  const live = useRef({ ...props, clock })
  live.current = { ...props, clock }
  const act = useRef({ next: () => {}, stir: () => {} })

  useEffect(() => {
    const el = root.current!
    // Kept: by the time of the cleanup the element is already out of the page.
    const page = el.parentElement!
    const calm = prefersReducedMotion()
    let alive = true
    const timers: number[] = []
    const later = (ms: number, f: () => void) => {
      const t = window.setTimeout(f, ms)
      timers.push(t)
      return t
    }

    // ---------- the land under it ----------
    let box: HTMLElement | null = null
    let g: Glide = start(0, 0)
    let u = 1, end = 0, written = -1
    const measure = () => {
      if (!box) return
      u = box.scrollWidth / WIDTH.ground || 1
      end = Math.max(0, box.scrollWidth - box.clientWidth) / u
    }
    const take = (s: HTMLElement, x?: number) => {
      box = s
      measure()
      g = start(x ?? s.scrollLeft / u, end)
      s.scrollLeft = g.x * u
      written = -1
    }

    // ---------- from one picture to the next, through the colour of the sky ----------
    let phase: 'on' | 'out' | 'wait' = 'on'
    let target = 0, before = 0, waited = 0, at = -1
    const sky = () => (box?.parentElement ? getComputedStyle(box.parentElement).backgroundColor : '')
    const clear = () => {
      setVeil((v) => ({ ...v, on: false }))
      phase = 'on'
    }
    const travel = () => {
      const { realm, onRealm } = live.current
      before = realm
      target = (realm % 10) + 1
      phase = 'wait'
      waited = at = 0
      onRealm(target)
    }
    const through = (then: () => void) => {
      if (phase !== 'on' || !box) return
      phase = 'out'
      hush()
      setVeil({ on: true, colour: sky() })
      later(FADE, then)
    }
    const next = () => through(travel)
    // Screen by screen, the last one flush with the end.
    const still = () => through(() => {
      measure()
      const screen = box!.clientWidth / u
      if (at >= end) return travel()
      at = at < 0 ? 0 : Math.min(end, at + screen)
      box!.scrollLeft = at * u
      later(300, clear)
    })

    // ---------- introductions ----------
    const told = new Set<number>()
    /** The one spoken of wears a soft light (drift.css), which goes where it goes. */
    let seat: Element | null = null
    let introIn = 8, shown = 0
    const hush = () => {
      seat?.removeAttribute('data-told')
      seat = null
      shown = 0
      setIntro(null)
    }
    const introduce = () => {
      const view = el.getBoundingClientRect()
      const W = view.width, H = view.height
      // How far it will have gone to the left by the time the card leaves.
      const ahead = calm || g.rest > 0 ? 0 : g.dir * SHOW * SPEED * u
      const taken: Box[] = []
      const sight: { id: number; who: Placed['who']; node: Element; x: number; y: number; foot: number }[] = []
      for (const { who } of live.current.people) {
        const node = box!.querySelector(`[data-who="${who.id}"]`)
        if (!node || node.hasAttribute('data-off')) continue
        const r = node.getBoundingClientRect()
        const x = r.left + r.width / 2 - view.left
        if (x < -r.width || x > W + r.width) continue
        taken.push({ left: r.left - view.left - ahead / 2, top: r.top - view.top, right: r.right - view.left - ahead / 2, bottom: r.bottom - view.top })
        if (Math.min(x, x - ahead) > 30 && Math.max(x, x - ahead) < W - 30) sight.push({ id: who.id, who, node, x: x - ahead / 2, y: r.top - view.top + r.height * 0.4, foot: r.bottom - view.top })
      }
      // Rather somebody whose face nobody stands in front of.
      const open = sight.filter((s) => !taken.some((b) => b.bottom > s.foot && b.left < s.x && b.right > s.x && b.top < s.y))
      const one = choose(open.length ? open : sight, told, Math.random())
      if (!one) return
      told.add(one.id)
      seat = one.node
      seat.setAttribute('data-told', '')
      shown = SHOW
      live.current.api.current?.hop(one.id)
      // The top left card hangs under the clock.
      const drop = el.querySelector<HTMLElement>('.dr-clock')?.offsetHeight ?? 0
      setIntro({ who: one.who, drop, corner: freeCorner(taken, one, W, H, Math.min(272, W * 0.64), Math.min(220, H * 0.36), drop) })
    }
    // ---------- the frame: nothing here runs while the tab is hidden ----------
    let raf = 0, last = 0
    const frame = (t: number) => {
      raf = requestAnimationFrame(frame)
      const dt = Math.min(0.1, (t - last) / 1000 || 0)
      last = t
      if (phase === 'on' && box) {
        g = step(g, dt, end)
        // Written only when it reaches the next device pixel: about a dozen times a second.
        const px = Math.round(g.x * u * devicePixelRatio) / devicePixelRatio
        if (px !== written) {
          box.scrollLeft = written = px
          // Read here, a dozen times a second: a turned tablet changes the unit.
          measure()
        }
        if (passed(g)) next()
      }
    }
    if (!calm) raf = requestAnimationFrame(frame)

    // ---------- once a second: the clock, the weather, who is next ----------
    let weatherIn = spell(), stillIn = STILL
    const tick = () => {
      if (document.hidden) return
      const d = new Date()
      setNow(d)
      // The bars behind are hidden by CSS; keep keyboard and reader out of the land too.
      for (const s of page.children) if (s !== el) (s as HTMLElement).inert = true
      const { api, people, realm, onWeather, onRealm } = live.current
      const s = api.current?.scroller() ?? null
      if (phase === 'wait') {
        if (s && s !== box && realm === target && people.length) {
          take(s, 0)
          phase = 'out'
          weatherIn = spell()
          introIn = 6
          setVeil({ on: true, colour: sky() })
          later(900, clear)
        } else if (++waited === 25) {
          // It does not come (no network): back to where it was.
          onRealm((target = before))
        }
        return
      }
      if (phase !== 'on' || !s) return
      if (s !== box) take(s)
      const stage = s.parentElement!
      if (isNight(d) && stage.dataset.weather === 'storm') onWeather('rain')
      if (--weatherIn <= 0) {
        weatherIn = spell()
        sceneOf(realm).then((scene) => alive && onWeather(nextWeather(realm, scene.weather, new Date(), stage.dataset.weather, d.getMinutes())), () => {})
      }
      if (calm && --stillIn <= 0) {
        stillIn = STILL
        still()
      } else if (shown) {
        // Sooner if it has left the picture.
        const x = seat!.getBoundingClientRect().x
        if (--shown === 0 || x < 0 || x > window.innerWidth) hush()
        else if (shown === 1) setIntro((i) => i && { ...i, out: true })
      } else if (--introIn <= 0) {
        introIn = EVERY * (isNight(d) ? 2 : 1) - SHOW
        introduce()
      }
    }
    const beat = window.setInterval(tick, 1000)
    tick()

    // ---------- the bar and the pointer ----------
    let hideBar = 0, hidePointer = 0
    const stir = () => {
      setBar(true)
      window.clearTimeout(hideBar)
      hideBar = later(4000, () => { if (!el.querySelector('.dr-bar :focus-visible')) setBar(false) })
      setIdle(false)
      window.clearTimeout(hidePointer)
      hidePointer = later(3000, () => setIdle(true))
    }
    // Shown once on the way in, so that the way out is known.
    stir()
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return stir()
      e.preventDefault()
      live.current.onLeave()
    }
    window.addEventListener('keydown', key, true)
    el.focus()

    // ---------- the screen stays on ----------
    let lock: WakeLockSentinel | null = null
    const wake = () => {
      // Refused while the tab is hidden; asked again when it is back.
      navigator.wakeLock?.request('screen').then((l) => {
        if (alive) lock = l
        else void l.release()
      }, () => {})
    }
    const seen = () => { last = 0; wake() }
    wake()
    document.addEventListener('visibilitychange', seen)
    act.current = { next, stir }
    return () => {
      alive = false
      seat?.removeAttribute('data-told')
      cancelAnimationFrame(raf)
      window.clearInterval(beat)
      timers.forEach((t) => window.clearTimeout(t))
      window.removeEventListener('keydown', key, true)
      document.removeEventListener('visibilitychange', seen)
      void lock?.release()
      if (document.fullscreenElement) void document.exitFullscreen()
      for (const s of page.children) (s as HTMLElement).inert = false
    }
  }, [])

  const toggleClock = () => {
    try { localStorage.setItem(CLOCK, clock ? '0' : '1') } catch { /* private mode: it lasts as long as the page */ }
    setClock(!clock)
  }
  const toggleFull = () => void (document.fullscreenElement ? document.exitFullscreen() : document.documentElement.requestFullscreen().catch(() => {}))
  return (
    <div
      ref={root}
      className="dr"
      tabIndex={-1}
      data-night={isNight(now) || undefined}
      data-idle={idle || undefined}
      onPointerDown={() => act.current.stir()}
      onPointerMove={(e) => (e.movementX || e.movementY) && act.current.stir()}
    >
      {intro && (
        <div key={intro.who.id} className="dr-card" data-out={intro.out || undefined} style={{ [intro.corner > 1 ? 'bottom' : 'top']: intro.corner ? 0 : intro.drop, [intro.corner & 1 ? 'right' : 'left']: 0 }}>
          <b lang="zh">{intro.who.hanzi}</b>
          <TonePinyin pinyin={intro.who.pinyin} />
          <p>{intro.who.means}</p>
        </div>
      )}
      {clock && <time className="dr-clock">{time(now)}</time>}
      <div className="dr-wash" />
      <div className="dr-veil" data-on={veil.on || undefined} style={{ background: veil.colour || undefined }} />
      <div className="dr-bar" data-on={bar || undefined} role="toolbar" aria-label="Ngắm cảnh">
        <button type="button" className="wd-pill" onClick={onLeave}><X size={17} /> Thôi ngắm</button>
        <button type="button" className="wd-pill" aria-pressed={clock} onClick={toggleClock}><Clock size={17} /> Đồng hồ</button>
        <button type="button" className="wd-pill" onClick={() => act.current.next()}><SkipForward size={17} /> Vực sau</button>
        {document.fullscreenEnabled && <button type="button" className="wd-pill" aria-pressed={!!document.fullscreenElement} onClick={toggleFull}><Maximize2 size={17} /> Toàn màn hình</button>}
        {children}
      </div>
    </div>
  )
}
