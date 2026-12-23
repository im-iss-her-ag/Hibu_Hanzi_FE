// One stop, acted out: where Mực floats and his bubble goes, the hole in the dimming, what he does there. Follows the
// target on every frame (scrolling, late content, rotation) and cleans up when the stop is over.
import type { RefObject } from 'react'
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { sfx } from '../../motion/sfx'
import { currentSeat, type Box, type Seat, type Soul } from '../seats'
import type { SoulMood } from '../soul/rig'
import { find, scrollerOf } from './dom'
import { aimFrom, holePath, inflate, MARGIN, overlap, place, type Spot } from './place'
import type { Scene } from './Tour'

export type Hole = Box & { radius: number }

interface Stage {
  scene: Scene
  soul: Soul
  card: HTMLElement
  dim: HTMLElement | null
  ring: HTMLElement | null
  arrow: HTMLElement | null
  hole: RefObject<Hole | null>
  /** The thing to point at is gone: move on. */
  skip: () => void
}

const PAD = 6
const SLIDE_MS = 320
const SCROLL_MS = 520
/** He points, then pulls the face that goes with the line, then points again. */
const FACE_AT = 2600
const BACK_AT = 4300

const SEAT = ['[data-testid="today-view"] .td-muc']
/** Offering a walk he floats up from his seat: as little as the words and the button around it allow. */
const LIFTS = [12, 40, 64]
/** What he and his bubble must leave alone then; a small screen gives up the page title, then the words. */
const BUTTONS = ['.sh-header', '.tabbar', '.td-cta', '.td-iconbtn']
const WORDS = [...BUTTONS, '.td-hero-text']
const KEEP = [...WORDS, '.td-heading']
const PREFER = ['.td-settings', '.td-upnext']
/** A tip arrives while the learner is busy reading: these are what they are reading. */
const READING = ['.sheet .st-tianzige', '.sheet .st-hv-line', '.sheet .st-pinyin-row', '.sheet .st-meaning', '.td-hero-text']

const boxOf = (el: Element): Box => {
  const r = el.getBoundingClientRect()
  return { left: r.left, top: r.top, width: r.width, height: r.height }
}
const boxes = (selectors: string[]) => selectors.flatMap((s) => [...document.querySelectorAll(s)].map(boxOf)).filter((b) => b.width)
const moved = (b: Box, dx: number, dy: number): Box => ({ ...b, left: b.left + dx, top: b.top + dy })
const onScreen = (b: Box, w: number, h: number): Box => ({
  ...b,
  left: Math.max(MARGIN, Math.min(w - MARGIN - b.width, b.left)),
  top: Math.max(MARGIN, Math.min(h - MARGIN - b.height, b.top)),
})
const viewport = () => ({ width: document.documentElement.clientWidth, height: window.innerHeight })

/** No screen offers him a seat (the current stop is folded away): he comes up from below and goes back there. */
function standIn(): Seat {
  return {
    rect: () => {
      const v = viewport()
      return { left: v.width / 2 - 40, top: v.height + 8, width: 81, height: 88 }
    },
    tilt: () => 0,
    rig: () => ({}),
    setAway: () => {},
    land: () => {},
  }
}

export function direct({ scene, soul, card, dim, ring, arrow, hole, skip }: Stage): () => void {
  const { flyer } = soul
  const still = prefersReducedMotion()
  const step = scene.kind === 'walk' ? scene.steps[scene.i] : null
  const tip = scene.kind === 'tip' ? scene.tip : null
  const selectors = step?.target ?? tip?.target ?? SEAT
  /** About his own seat: he sits in it, the bubble points at him. */
  const home = step?.trick === 'home'
  const pointing = !!(step || tip) && !home
  /** No target: he floats over his seat and talks to the learner. */
  const chatting = !step && !tip

  let el = find(selectors)
  if (!el) {
    queueMicrotask(skip)
    return () => {}
  }

  const sizeFor = () => {
    const v = viewport()
    return v.height < 500 ? 64 : v.width < 768 ? 88 : 104
  }
  const layout = (target: Box): Spot & { size: number } => {
    const view = viewport()
    const bubble = { width: card.offsetWidth, height: card.offsetHeight }
    const sizes = [sizeFor(), 72, 60]
    const at = (size: number) => ({ width: (size * 120) / 130, height: size })
    if (chatting) {
      // Just above his seat if there is room, anywhere beside it if not.
      const avoid = boxes(PREFER)
      for (const block of [boxes(KEEP), boxes(WORDS)]) {
        for (const size of sizes) {
          const muc = at(size)
          for (const lift of LIFTS) {
            const perch = onScreen({ left: target.left + (target.width - muc.width) / 2, top: target.top - lift, ...muc }, view.width, view.height)
            const spot = place({ view, muc, bubble, target: perch, seated: perch, block, avoid })
            if (spot) return { ...spot, size }
          }
        }
      }
      for (const block of [boxes(BUTTONS), []]) {
        const spot = place({ view, muc: at(sizes[1]), bubble, target, block, avoid })
        if (spot) return { ...spot, size: sizes[1] }
      }
    } else if (tip) {
      // Small, clear of what is being read if the screen allows it, and off the other buttons where it can be.
      for (const block of [boxes(READING), []]) {
        for (const size of sizes.slice(1)) {
          const spot = place({ view, muc: at(size), bubble, target, block, avoid: boxes(['button']) })
          if (spot) return { ...spot, size }
        }
      }
    } else {
      for (const size of sizes) {
        const spot = place({ view, muc: at(size), bubble, target, seated: home ? target : undefined, gap: step?.trick === 'arrow' ? 60 : 14 })
        if (spot) return { ...spot, size }
      }
    }
    // No room at all: the far end of the screen from the target.
    const low = target.top + target.height / 2 < view.height / 2
    const muc = { left: MARGIN, top: low ? view.height - MARGIN - 60 : MARGIN, ...at(60) }
    const bubbleAt = onScreen({ left: muc.left + muc.width + 10, top: muc.top, ...bubble }, view.width, view.height)
    return { muc: home ? target : muc, bubble: bubbleAt, size: 60 }
  }

  // ---------- bring it into view ----------

  let base = boxOf(el)
  let settle = 0
  /** Scrolls the target to where it can be seen with room beside it; `base` becomes where it will end up. */
  const reveal = () => {
    const scroller = step && el ? scrollerOf(el) : null
    if (!scroller) return
    const pane = boxOf(scroller)
    const bar = document.querySelector('.tabbar')?.getBoundingClientRect()
    const top = Math.max(0, pane.top)
    const bottom = Math.min(viewport().height, pane.top + pane.height, bar?.height ? bar.top : Infinity)
    const fits = (dy: number) => {
      const t = moved(base, 0, -dy)
      return t.top >= top + 4 && t.top + t.height <= bottom - 4 && !!place({ view: viewport(), target: t, muc: { width: 81, height: 88 }, bubble: { width: card.offsetWidth, height: card.offsetHeight } })
    }
    if (fits(0)) return
    const max = scroller.scrollHeight - scroller.clientHeight - scroller.scrollTop
    const wish = [base.top + base.height / 2 - (top + bottom) / 2, base.top - top - 12, base.top + base.height - bottom + 12]
      .map((d) => Math.max(-scroller.scrollTop, Math.min(max, d)))
    const dy = wish.find(fits) ?? wish[base.height > bottom - top - 24 ? 1 : 0]
    if (Math.abs(dy) <= 1) return
    scroller.scrollBy({ top: dy, behavior: still ? 'auto' : 'smooth' })
    base = moved(base, 0, -dy)
    settle = performance.now() + (still ? 0 : SCROLL_MS)
  }
  reveal()

  // ---------- following ----------

  let spot = layout(base)
  let muc = spot.muc
  let view = viewport()
  const bump = { x: 0, y: 0 }
  const radiusOf = (e: Element, b: Box) => Math.min((parseFloat(getComputedStyle(e).borderTopLeftRadius) || 10) + PAD, (b.height + 2 * PAD) / 2)
  let radius = radiusOf(el, base)
  const from = hole.current
  const slid = performance.now()
  let drawn = ''

  let mood: SoulMood = pointing ? 'point' : scene.kind === 'bye' ? 'wave' : 'happy'
  let posed = ''
  const pose = () => {
    const { aim, look } = aimFrom(muc, base)
    const key = `${mood}:${Math.round(aim / 6)}`
    if (key === posed || home) return
    posed = key
    flyer.pose({ mood, aim, look })
  }

  const draw = (now: number) => {
    const v = viewport()
    let target = base
    let bubble = spot.bubble
    if (now >= settle) {
      // Gone, or hidden by another layout.
      if (!el?.getClientRects().length) el = find(selectors)
      if (!el) return skip()
      const r = boxOf(el)
      const resized = v.width !== view.width || v.height !== view.height || Math.abs(r.width - base.width) > 2 || Math.abs(r.height - base.height) > 2
      const dx = r.left - base.left
      const dy = r.top - base.top
      muc = onScreen(moved(spot.muc, dx, dy), v.width, v.height)
      bubble = onScreen(moved(spot.bubble, dx, dy), v.width, v.height)
      target = r
      if (resized || (pointing && (overlap(muc, r) > 0 || overlap(bubble, r) > 0))) {
        const size = spot.size
        // Turned or resized, not just a browser bar folding away.
        const reshaped = v.width !== view.width || Math.abs(v.height - view.height) > 120
        view = v
        base = r
        radius = radiusOf(el, r)
        if (reshaped) reveal()
        spot = layout(base)
        muc = spot.muc
        bubble = spot.bubble
        posed = ''
        if (spot.size !== size && !home && flyer.busy) void flyer.leadTo(seat, at, spot.size)
      } else if (home) {
        muc = r
      }
    } else {
      // Scrolling into place, or squashed by the bonk: the hole follows the real thing, he and the bubble are already where they will be.
      target = el ? boxOf(el) : base
    }

    const t = still || !from ? 1 : Math.min(1, (now - slid) / SLIDE_MS)
    const k = 1 - (1 - t) ** 3
    // His hat sticks out of the seat's box.
    const goal = inflate(target, home ? PAD + 10 : PAD)
    const mix = (a: number, b: number) => a + (b - a) * k
    const h: Hole = from && t < 1
      ? { left: mix(from.left, goal.left), top: mix(from.top, goal.top), width: mix(from.width, goal.width), height: mix(from.height, goal.height), radius: mix(from.radius, radius) }
      : { ...goal, radius }

    // Only touch the page when something moved.
    const key = [h.left, h.top, h.width, h.height, bubble.left, bubble.top, muc.left, muc.top, v.width, v.height].map(Math.round).join()
    if (key === drawn) return
    drawn = key
    if (dim) {
      hole.current = h
      dim.style.clipPath = holePath(v, h, h.radius)
    }
    if (ring) Object.assign(ring.style, { translate: `${h.left}px ${h.top}px`, width: `${h.width}px`, height: `${h.height}px`, borderRadius: `${h.radius}px` })
    card.style.translate = `${Math.round(bubble.left)}px ${Math.round(bubble.top)}px`
    tail(card, bubble, muc)
    if (arrow) point(arrow, muc, target)
    if (flyer.busy) pose()
  }

  // ---------- him ----------

  const seat = currentSeat()?.rect() ? currentSeat()! : standIn()
  const at = () => ({ x: muc.left + muc.width / 2 + bump.x, y: muc.top + muc.height / 2 + bump.y })
  const timers: number[] = []
  let over = false
  const later = (ms: number, run: () => void) => timers.push(window.setTimeout(() => !over && run(), ms))
  const face = (m: SoulMood) => {
    mood = m
    posed = ''
    pose()
  }

  draw(performance.now())

  if (home) {
    void flyer.goHome()
  } else {
    const leaving = flyer.busy ? null : seat.rect()
    void flyer.leadTo(seat, at, spot.size).then(() => {
      if (over) return
      if (!step) return face(pointing ? 'point' : mood)
      if (step.trick === 'bump' && !still && el) {
        // Straight into it, a bonk, back off, and only then the arm.
        const { look } = aimFrom(muc, base)
        const reach = Math.hypot(base.left + base.width / 2 - at().x, base.top + base.height / 2 - at().y)
        const by = Math.min(reach, 34)
        bump.x = look.x * by
        bump.y = look.y * by
        face('zoom')
        later(150, () => {
          bump.x = bump.y = 0
          sfx.boing()
          face('oops')
          // The squash changes the box for a moment: not a reason to move him or the bubble.
          settle = performance.now() + 380
          el?.animate([{ scale: '1 1' }, { scale: '0.94 1.06' }, { scale: '1.03 0.97' }, { scale: '1 1' }], { duration: 340, easing: 'ease-out' })
        })
        later(620, () => face('point'))
      } else {
        face('point')
        if (step.trick === 'arrow' && arrow) {
          arrow.classList.add('is-shot')
          const { aim } = aimFrom(muc, base)
          soul.ink.squirt(at().x + Math.cos((aim * Math.PI) / 180) * spot.size * 0.45, at().y + Math.sin((aim * Math.PI) / 180) * spot.size * 0.3, aim, 0.45)
          sfx.squirt()
        }
      }
      later(FACE_AT, () => face(step.face))
      later(BACK_AT, () => face('point'))
    })
    // He shrinks or grows to his walking size on the way, not in one jump.
    const puppet = !still && leaving && Math.abs(leaving.height - spot.size) > 4 ? document.querySelector('.fly .muc') : null
    puppet?.animate([{ scale: String(leaving!.height / spot.size) }, { scale: '1' }], { duration: 420, easing: 'ease-out' })
  }

  let raf = requestAnimationFrame(function frame(now) {
    draw(now)
    // Picked up out of his seat: the learner is playing, the walk is over.
    if (home && flyer.busy && now > slid + 1500) return skip()
    raf = requestAnimationFrame(frame)
  })

  return () => {
    over = true
    cancelAnimationFrame(raf)
    timers.forEach((t) => window.clearTimeout(t))
  }
}

/** The little corner on the bubble that says who is talking. */
function tail(card: HTMLElement, bubble: Box, muc: Box) {
  const mx = muc.left + muc.width / 2
  const my = muc.top + muc.height * 0.55
  const side = bubble.top >= muc.top + muc.height ? 'up' : bubble.top + bubble.height <= muc.top ? 'down' : bubble.left >= muc.left + muc.width ? 'left' : 'right'
  card.dataset.tail = side
  const clamp = (v: number, max: number) => Math.max(20, Math.min(max - 20, v))
  card.style.setProperty('--tail', `${Math.round(side === 'up' || side === 'down' ? clamp(mx - bubble.left, bubble.width) : clamp(my - bubble.top, bubble.height))}px`)
}

/** The ink arrow fills the gap between him and the target. */
function point(arrow: HTMLElement, muc: Box, target: Box) {
  const x = muc.left + muc.width / 2
  const y = muc.top + muc.height / 2
  // The nearest spot on the target, a little in from its ends.
  const tx = Math.max(target.left + Math.min(28, target.width / 2), Math.min(target.left + target.width - Math.min(28, target.width / 2), x))
  const ty = Math.max(target.top, Math.min(target.top + target.height, y))
  const d = Math.hypot(tx - x, ty - y)
  const start = muc.width * 0.56
  const length = d - start - 8
  arrow.hidden = length < 20
  if (arrow.hidden) return
  arrow.style.width = `${length}px`
  arrow.style.translate = `${x + ((tx - x) / d) * start}px ${y + ((ty - y) / d) * start - 12}px`
  arrow.style.rotate = `${Math.atan2(ty - y, tx - x)}rad`
}
