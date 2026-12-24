import { useCallback, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { createPortal } from 'react-dom'
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { dayKey, dueCount, getLearnData } from '../../learn/srs'
import { isModalOpen } from '../../utils/useModalA11y'
import { loadSoul, useSoul } from '../seats'
import { direct } from './direct'
import { find, usable } from './dom'
import { onTourRequest, takeTourRequest } from './start'
import { TOURS, type Step } from './steps'
import { dueOn, given, owed, recall, TOUR_KEY, viewed, type Flag, type Memory, type Tip } from './tips'
import './tour.css'

export interface TourProps {
  screen: 'today' | 'studio' | 'library' | 'stats' | 'flash'
  /** Phone shell (bottom tab bar). */
  phone: boolean
  /** A dialog or session is open: wait. */
  busy: boolean
  /** Nothing learned yet, first time here. */
  fresh: boolean
}

export type Scene =
  | { kind: 'offer' }
  /** "Later": he says where to find the tour and leaves. */
  | { kind: 'bye' }
  | { kind: 'walk'; steps: readonly Step[]; i: number }
  | { kind: 'tip'; tip: Tip }

const OFFER = 'Mình dẫn bạn đi một vòng nhé? Nửa phút thôi.'
const BYE = 'Lúc nào cần, bấm ⋯ rồi chọn Mực dẫn đường.'
const OFFER_AFTER_MS = 1200
const TIP_AFTER_MS = 3000
const DWELL_MS = 900
const BYE_MS = 3600
/** An unasked-for tip does not sit over the page for ever. */
const TIP_STAYS_MS = 12_000
/** How long to wait for Mực to be able to come when he is asked for. */
const PATIENCE_MS = 8000

// ---------- what is remembered ----------

function load(): Memory {
  try {
    return recall(localStorage.getItem(TOUR_KEY), Date.now())
  } catch {
    return recall(null, Date.now())
  }
}
function save(m: Memory): void {
  try {
    localStorage.setItem(TOUR_KEY, JSON.stringify(m))
  } catch {
    // storage blocked: remembered until the next load only
  }
}
const note = (flag: Flag) => {
  const m = load()
  if (!m[flag]) save({ ...m, [flag]: true })
}

const lineOf = (s: Scene): string => (s.kind === 'offer' ? OFFER : s.kind === 'bye' ? BYE : s.kind === 'walk' ? s.steps[s.i].say : s.tip.say)

/** Mực shows the way: see docs/ke-hoach-muc-song.md, section 7. */
export default function Tour({ screen, phone, busy, fresh }: TourProps): ReactNode {
  const soul = useSoul()
  const [scene, setScene] = useState<Scene | null>(null)
  const [asked, setAsked] = useState(false)
  const current = useRef<Scene | null>(null)
  const opener = useRef<Element | null>(null)
  const card = useRef<HTMLDivElement>(null)
  const main = useRef<HTMLButtonElement>(null)
  const dim = useRef<HTMLDivElement>(null)
  const ring = useRef<HTMLDivElement>(null)
  const arrow = useRef<HTMLDivElement>(null)
  /** How far the page was scrolled before the walk moved it. */
  const scrolled = useRef<[Element, number] | null>(null)
  /** The hole in the dimming, kept between stops so it can slide to the next. */
  const hole = useRef<{ left: number; top: number; width: number; height: number; radius: number } | null>(null)
  const latest = useRef({ screen, busy, fresh, soul })
  latest.current = { screen, busy, fresh, soul }

  const show = useCallback((next: Scene) => {
    if (!current.current) opener.current = document.activeElement
    current.current = next
    document.documentElement.dataset.mtour = next.kind
    setScene(next)
  }, [])

  /** Take the bubble, the dimming and the rest off the page. */
  const clear = useCallback(() => {
    current.current = null
    hole.current = null
    delete document.documentElement.dataset.mtour
    setScene(null)
  }, [])

  /** Focus back where it was and the page where it was: for when the learner closes it, not when the page moves on. */
  const restore = useCallback(() => {
    const from = opener.current
    if (card.current?.contains(document.activeElement) && from instanceof HTMLElement && from !== document.body && from.isConnected) {
      from.focus({ preventScroll: true })
    }
    const [pane, top] = scrolled.current ?? []
    scrolled.current = null
    if (pane?.isConnected && pane.scrollTop !== top) pane.scrollTo({ top, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }, [])

  const home = useCallback(() => void latest.current.soul?.flyer.goHome(), [])

  const end = useCallback((how: 'closed' | 'moved-on' = 'moved-on') => {
    if (!current.current) return
    if (how === 'closed') restore()
    scrolled.current = null
    clear()
    home()
  }, [clear, restore, home])
  const close = useCallback(() => end('closed'), [end])

  const next = useCallback(() => {
    const s = current.current
    if (s?.kind !== 'walk') return
    if (s.i < s.steps.length - 1) return show({ ...s, i: s.i + 1 })
    // Seen to the end: he takes his bow where he is, then goes.
    restore()
    clear()
    const flying = latest.current.soul?.flyer.busy
    if (flying) latest.current.soul?.flyer.pose({ mood: 'proud' })
    const wait = bow()
    if (flying) window.setTimeout(() => !current.current && home(), wait)
  }, [show, restore, clear, home])

  const answer = useCallback((yes: boolean) => {
    save({ ...load(), offer: yes ? 'yes' : 'later' })
  }, [])

  const walk = useCallback((): boolean => {
    const steps = TOURS[latest.current.screen].filter((s) => find(s.target))
    if (!steps.length) return false
    answer(true)
    const pane = document.querySelector('.main-scroll, .fc-root, .lib-page:not([hidden])')
    scrolled.current = pane ? [pane, pane.scrollTop] : null
    show({ kind: 'walk', steps, i: 0 })
    return true
  }, [answer, show])

  // Asked for from the menu: come as soon as there is a squid to come.
  useEffect(() => {
    const hear = () => {
      if (takeTourRequest()) setAsked(true)
    }
    hear()
    return onTourRequest(hear)
  }, [])
  useEffect(() => {
    if (!asked) return
    loadSoul() // does nothing once he is here; tries again if the first download failed
    let t = 0
    const since = Date.now()
    const go = () => {
      const { busy, soul } = latest.current
      // Whatever he was saying is put away first; he sets off once he is back.
      if (current.current) end()
      else if (soul && !busy && !soul.flyer.busy && !isModalOpen()) {
        walk()
        return setAsked(false)
      }
      if (Date.now() - since > PATIENCE_MS) return setAsked(false)
      t = window.setTimeout(go, 150)
    }
    go()
    return () => window.clearTimeout(t)
  }, [asked, walk, end])

  // It is Mực who shows the way, whoever is on duty.
  const leading = !!scene
  useEffect(() => {
    if (!soul || !leading) return
    soul.flyer.lead(true)
    return () => soul.flyer.lead(false)
  }, [soul, leading])

  // A new screen, or a dialog over this one: whatever he was showing is over. An offer left like that means "later".
  useEffect(() => {
    return () => {
      const s = current.current
      if (!s) return
      if (s.kind === 'offer') answer(false)
      end()
    }
  }, [screen, busy, phone, answer, end])

  // Switched off, or gone: send him home.
  useEffect(() => () => end(), [end])

  // The offer: first time on Hôm nay with nothing learned, once the page is calm.
  useEffect(() => {
    if (screen !== 'today' || !fresh || busy || !soul || scene || asked || load().offer) return
    let t = 0
    let touched = 0
    const touch = () => {
      touched = Date.now()
    }
    const tryIt = () => {
      if (current.current) return
      if (calm(soul.flyer.busy) && Date.now() - touched > OFFER_AFTER_MS && find(['[data-testid="today-view"] .td-muc .seat'])) show({ kind: 'offer' })
      else t = window.setTimeout(tryIt, OFFER_AFTER_MS)
    }
    t = window.setTimeout(tryIt, OFFER_AFTER_MS)
    const events = ['pointerdown', 'keydown', 'wheel'] as const
    events.forEach((e) => window.addEventListener(e, touch, { capture: true, passive: true }))
    return () => {
      window.clearTimeout(t)
      events.forEach((e) => window.removeEventListener(e, touch, { capture: true }))
    }
  }, [screen, fresh, busy, soul, scene, asked, show])

  // What the learner does, for the tips: the buttons used and the characters looked at.
  useEffect(() => {
    save(load())
    const click = (e: MouseEvent) => {
      const b = (e.target as Element).closest?.('button')
      if (!b) return
      if (b.matches('.st-segmented button:nth-child(3)')) note('wrote')
      else if (b.matches('[aria-label^="Phát âm"], [aria-label="Đọc chậm"]')) note('heard')
      else if (b.matches('.hp-trigger')) note('compared')
    }
    document.addEventListener('click', click, true)
    return () => document.removeEventListener('click', click, true)
  }, [])

  useEffect(() => {
    if (busy && new URLSearchParams(window.location.search).get('mode') === 'review') note('reviewed')
  }, [busy])

  // One tip at the right moment: looked for a little after the screen, the character or the last click.
  useEffect(() => {
    if (!soul || busy) return
    let due = 0
    let dwell = 0
    let typed = 0
    let hanzi: string | null = null

    const look = () => {
      if (current.current || !calm(soul.flyer.busy) || Date.now() - typed < 1500) return
      const data = getLearnData()
      const day = dayKey()
      const waiting = dueCount(data)
      let memory = dueOn(load(), day, waiting)
      if (data.revlog.length) memory = { ...memory, reviewed: true }
      save(memory)
      if (latest.current.screen === 'today' && latest.current.fresh && !memory.offer) return
      for (const tip of owed(memory, { now: Date.now(), day, screen: latest.current.screen, hanzi, due: waiting })) {
        const el = find(tip.target)
        if (!el || !usable(el)) continue
        save(given(memory, tip.id, day))
        show({ kind: 'tip', tip })
        return
      }
    }
    const soon = () => {
      window.clearTimeout(due)
      due = window.setTimeout(look, TIP_AFTER_MS)
    }
    // The title follows the character on screen, and changes for nothing else on the study screen.
    const read = () => {
      window.clearTimeout(dwell)
      soon()
      const c = screen === 'studio' ? new URLSearchParams(window.location.search).get('c') : null
      if (!c || c === hanzi) return
      dwell = window.setTimeout(() => {
        if (new URLSearchParams(window.location.search).get('c') !== c) return
        hanzi = c
        save(viewed(load(), c))
        soon()
      }, DWELL_MS)
    }
    const input = () => {
      typed = Date.now()
      soon()
    }
    const title = document.querySelector('title')
    const watch = new MutationObserver(read)
    if (title) watch.observe(title, { childList: true })
    read()
    window.addEventListener('pointerdown', input, { capture: true, passive: true })
    window.addEventListener('keydown', input, true)
    return () => {
      window.clearTimeout(due)
      window.clearTimeout(dwell)
      watch.disconnect()
      window.removeEventListener('pointerdown', input, true)
      window.removeEventListener('keydown', input, true)
    }
  }, [screen, busy, soul, show])

  const later = useCallback(() => {
    answer(false)
    show({ kind: 'bye' })
  }, [answer, show])

  // Keys and taps outside the bubble.
  useEffect(() => {
    if (!scene) return
    const mine = (t: EventTarget | null) => !!card.current?.contains(t as Node)
    const key = (e: KeyboardEvent) => {
      if (isModalOpen() || e.ctrlKey || e.metaKey || e.altKey) return
      const free = e.target === document.body || mine(e.target)
      const take = () => {
        e.preventDefault()
        e.stopPropagation()
      }
      if (e.key === 'Escape') {
        take()
        if (scene.kind === 'offer') later()
        else close()
      } else if (mine(e.target) && (e.key === 'Enter' || e.key === ' ')) {
        e.stopPropagation() // the button's own press, not the page's shortcut
      } else if (scene.kind === 'walk' && free && (e.key === 'Enter' || e.key === 'ArrowRight')) {
        take()
        if (!e.repeat) next()
      } else if (scene.kind === 'offer' && !['Tab', 'Shift'].includes(e.key)) {
        answer(false)
        end()
      }
    }
    const down = (e: PointerEvent) => {
      if (mine(e.target)) return
      if (scene.kind === 'offer') answer(false)
      if (scene.kind === 'offer' || scene.kind === 'bye') end()
    }
    // A tap that got through (the target in its hole, or anywhere during a tip) does its own job, and ends this.
    const click = (e: MouseEvent) => {
      if (mine(e.target) || e.target === dim.current || (scene.kind !== 'walk' && scene.kind !== 'tip')) return
      window.setTimeout(() => current.current === scene && end(), 0)
    }
    window.addEventListener('keydown', key, true)
    document.addEventListener('pointerdown', down, true)
    document.addEventListener('click', click, true)
    const stays = scene.kind === 'bye' ? BYE_MS : scene.kind === 'tip' ? TIP_STAYS_MS : 0
    // Not while a keyboard is inside the bubble.
    const gone = stays ? window.setTimeout(() => !mine(document.activeElement) && end(), stays) : 0
    return () => {
      window.clearTimeout(gone)
      window.removeEventListener('keydown', key, true)
      document.removeEventListener('pointerdown', down, true)
      document.removeEventListener('click', click, true)
    }
  }, [scene, next, end, close, later, answer])

  // The acting: where he and the bubble go, what he looks like there.
  useLayoutEffect(() => {
    if (!scene || !soul || !card.current) return
    return direct({ scene, soul, card: card.current, dim: dim.current, ring: ring.current, arrow: arrow.current, hole, skip: scene.kind === 'walk' ? next : end })
  }, [scene, soul, next, end])

  useLayoutEffect(() => {
    // A tip nobody asked for leaves focus where it is: a Space meant for the page must not press its button.
    if (!scene || scene.kind === 'tip') return
    const at = document.activeElement
    if (at === document.body || at === opener.current || card.current?.contains(at)) main.current?.focus({ preventScroll: true })
  }, [scene])

  const step = scene?.kind === 'walk' ? scene : null
  return createPortal(
    <>
      {step && <div ref={dim} className="tour-dim" data-testid="tour-dim" aria-hidden="true" onClick={(e) => e.detail < 2 && next()} />}
      {(step || scene?.kind === 'tip') && <div ref={ring} className={step ? 'tour-ring is-walk' : 'tour-ring'} aria-hidden="true" />}
      {step?.steps[step.i].trick === 'arrow' && (
        <div key={step.i} ref={arrow} className="tour-arrow" aria-hidden="true">
          <svg viewBox="0 0 60 24" preserveAspectRatio="none" focusable="false">
            <path d="M2 18C14 7 30 5 45 8l1-7 13 12-17 9 2-7C31 12 17 13 2 18Z" />
          </svg>
        </div>
      )}
      {scene && (
        <div ref={card} className="tour-bubble" role="dialog" aria-label="Mực dẫn đường" data-testid="tour-bubble">
          <div className="tour-card" key={step ? step.i : scene.kind}>
            <p>{lineOf(scene)}</p>
            {scene.kind !== 'bye' && (
              <div className="tour-row">
                {step && <span className="tour-count">{step.i + 1}/{step.steps.length}</span>}
                <button
                  type="button"
                  className="tour-quiet"
                  onClick={scene.kind === 'offer' ? later : close}
                >
                  {scene.kind === 'offer' ? 'Để sau' : scene.kind === 'tip' ? 'Biết rồi' : 'Thôi'}
                </button>
                <button
                  ref={main}
                  type="button"
                  className="tour-main"
                  onClick={(e) => {
                    if (scene.kind === 'offer') {
                      if (!walk()) end()
                    } else if (scene.kind === 'tip') {
                      const target = find(scene.tip.target)
                      end()
                      if (target instanceof HTMLElement) {
                        target.focus({ preventScroll: true })
                        target.click()
                      }
                    } else if (e.detail < 2) next()
                  }}
                >
                  {scene.kind === 'offer' ? 'Đi thôi' : scene.kind === 'tip' ? 'Để mình thử' : scene.i === scene.steps.length - 1 ? 'Xong' : 'Tiếp'}
                </button>
              </div>
            )}
          </div>
        </div>
      )}
      <span className="sr-only" role="status" data-testid="tour-said">
        {scene ? `${step ? `Bước ${step.i + 1} trên ${step.steps.length}. ` : ''}${lineOf(scene)}` : ''}
      </span>
    </>,
    document.body,
  )
}

/** Nothing in the way: safe to speak up. */
function calm(flying: boolean): boolean {
  return !flying && !document.hidden && !isModalOpen() &&
    !document.querySelector('.cp-bubble, .sh-popover[data-open], .st-writer[data-mode="quiz"], input:focus, textarea:focus')
}

/** A curtsy, wherever he is (floating or already in his seat). Returns how long it takes; 0 = not done. */
function bow(): number {
  if (prefersReducedMotion() || document.hidden) return 0
  const el = document.querySelector('.fly.is-out .muc') ?? document.querySelector('.td-muc .seat:not([data-away]) .seat-pose')
  if (!el) return 0
  // A wind-up back, then the head goes down and stays a beat.
  el.animate(
    [
      { rotate: '0deg', scale: '1 1' },
      { rotate: '-7deg', scale: '0.97 1.05', offset: 0.18 },
      { rotate: '30deg', scale: '1.04 0.9', offset: 0.45 },
      { rotate: '28deg', scale: '1.03 0.92', offset: 0.75 },
      { rotate: '0deg', scale: '1 1' },
    ].map((k) => ({ ...k, transformOrigin: '50% 85%' })),
    { duration: 760, easing: 'ease-in-out' },
  )
  return 760
}
