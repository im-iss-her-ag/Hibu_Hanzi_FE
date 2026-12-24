// Mực off his seat: held by a finger, thrown, stuck to a wall, swimming home, or leading a tour. One puppet on its own
// layer above everything. The frame loop runs only while he is out; at rest he is part of the page (see seat.tsx).
import { flushSync } from 'react-dom'
import { createRoot, type Root } from 'react-dom/client'
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { sfx } from '../../motion/sfx'
import { haptic } from '../../utils/haptic'
import { isModalOpen } from '../../utils/useModalA11y'
import { tellMuc } from '../bus'
import { onSeat } from '../cast/people'
import type { Box, Seat, Trip } from '../seats'
import { bubble, inkTheScreen, puff, splat, squirt } from './ink'
import { clamp, fall, shaker, SPLAT, swim, swing, turn, type Body, type Point, type Side, type Swim, type Swing } from './motion'
import { isLeading, LivingMuc, setLead, type RigLook, type RigProps, type SoulMood } from './rig'
import { temper } from './temper'

type Phase = 'home' | 'held' | 'air' | 'stuck' | 'pause' | 'swim' | 'blink' | 'led'

const RATIO = 120 / 130
/** Small seats would leave him hidden under the finger. */
const HELD_MIN = 88
const HELD_MAX = 128
const THROW_SPEED = 520
/** Gone here, there again: out, the jump, back in (ms). */
const BLINK_MS = 170

const mix = (a: number, b: number, t: number) => a + (b - a) * t
/** Pointing up or down he leans along with the arm, away from it or over it: steeper than the arm can go alone. */
const leanFor = (aim: number) => {
  const a = (aim * Math.PI) / 180
  return 16 * Math.sin(a) * (Math.cos(a) < 0 ? -1 : 1)
}
const out = (t: number) => 1 - (1 - clamp(t, 0, 1)) ** 3

function createFlyer() {
  let layer: HTMLDivElement | null = null
  let el!: HTMLDivElement
  let root!: Root

  let phase: Phase = 'home'
  let seat: Seat | null = null
  let rig: RigProps = {}
  /** Height the SVG is drawn at; `size` is what he measures now (a scale on top). */
  let drawn = 100
  let size = 100
  const b: Body = { x: 0, y: 0, vx: 0, vy: 0 }
  const sw: Swing = { angle: 0, spin: 0 }
  let angle = 0
  let spin = 0
  let sx = 1
  let sy = 1
  /** The side he is squashed against. */
  let against: Side | null = null
  let lag = 0
  let reach = 1

  let raf = 0
  let last = 0
  let since = 0
  let moodAt = 0
  let dizzyUntil = 0
  let trip: Trip = blank('carried')
  let after: (() => void) | null = null

  // held
  const hand = { x: 0, y: 0, vx: 0, vy: 0, id: -1, touch: false, px: 0, py: 0 }
  let samples: { x: number; y: number; t: number }[] = []
  let grip: Point = { x: 0, y: 0 }
  let fromSize = 100
  let shaken = shaker()
  // air
  let gentle = false
  let airFrom = 0
  /** When he was let go: a trip is a gag, not a journey. */
  let freeAt = 0
  // swim
  let path: Swim | null = null
  let goal: () => Point | null = () => null
  let swamFrom = 100
  let lastBubble = 0
  /** The tour has let go of him, but he is not home yet. */
  let releasing = false
  /** Blinking home: already there. */
  let jumped = false

  function blank(kind: Trip['kind']): Trip {
    return { kind, splats: 0, shaken: false, caught: 0, heldMs: 0, mood: 'fun' }
  }

  // ---------- drawing ----------

  function mount() {
    if (layer) {
      if (!layer.isConnected) document.body.append(layer)
      return
    }
    layer = document.createElement('div')
    layer.className = 'fly-layer'
    layer.setAttribute('aria-hidden', 'true')
    el = document.createElement('div')
    el.className = 'fly'
    el.dataset.testid = 'muc-flying'
    el.addEventListener('pointerdown', (e) => {
      if (!e.isPrimary || (phase !== 'air' && phase !== 'stuck')) return
      e.preventDefault()
      trip.caught++
      sfx.squeak()
      hold(e, { x: b.x - e.clientX, y: b.y - e.clientY })
    })
    layer.append(el)
    document.body.append(layer)
    root = createRoot(el)
  }
  const paint = () => root.render(<LivingMuc {...rig} size={drawn} />)
  const wearing = (mood: SoulMood) => rig.mood === mood
  function act(mood: SoulMood, patch: Partial<RigProps> = {}, now = performance.now()) {
    if (wearing(mood) && !Object.keys(patch).length) return
    moodAt = now
    // Picked up in his sleep: one eye open.
    const wear = rig.wear?.map((w) => (w === 'mask-on' ? 'mask-peek' : w))
    rig = { ...rig, wear, prop: null, ...patch, mood, still: false }
    paint()
  }
  function draw() {
    const h = size
    const w = size * RATIO
    let { x, y } = b
    if (against === 'floor') y += ((1 - sy) * h) / 2
    else if (against === 'ceiling') y -= ((1 - sy) * h) / 2
    else if (against === 'left') x -= ((1 - sx) * w) / 2
    else if (against === 'right') x += ((1 - sx) * w) / 2
    const k = size / drawn
    el.style.transform = `translate(${x - (drawn * RATIO) / 2}px, ${y - drawn / 2}px) scale(${sx * k}, ${sy * k}) rotate(${angle}deg)`
    el.style.setProperty('--lag', lag.toFixed(1))
    el.style.setProperty('--reach', reach.toFixed(3))
  }
  /** Shape goes back to normal like a spring (exponential, no overshoot needed at this size). */
  function relax(dt: number, tx = 1, ty = 1, rate = 14) {
    const k = 1 - Math.exp(-rate * dt)
    sx = mix(sx, tx, k)
    sy = mix(sy, ty, k)
  }
  function room() {
    const w = (size * RATIO) / 2
    const h = size / 2
    const bar = isModalOpen() ? null : document.querySelector('.tabbar')?.getBoundingClientRect()
    const floor = bar?.height ? bar.top : window.innerHeight
    return { left: w, top: h, right: Math.max(w, window.innerWidth - w), bottom: Math.max(h, floor - h) }
  }
  const centre = (r: Box): Point => ({ x: r.left + r.width / 2, y: r.top + r.height / 2 })

  // ---------- phases ----------

  function enter(p: Phase, now = performance.now()) {
    phase = p
    since = now
    el.classList.toggle('is-out', p !== 'home')
    el.classList.toggle('can-catch', p === 'air' || p === 'stuck')
    if (p !== 'home' && !raf) {
      last = now
      raf = requestAnimationFrame(frame)
    }
  }

  function start(s: Seat, box: Box, tilt: number, kind: Trip['kind']) {
    mount()
    seat = s
    trip = blank(kind)
    after = null
    size = box.height
    drawn = Math.max(size, HELD_MIN)
    const c = centre(box)
    Object.assign(b, { x: c.x, y: c.y, vx: 0, vy: 0 })
    angle = tilt
    Object.assign(sw, { angle: clamp(tilt, -72, 72), spin: 0 })
    sx = sy = reach = 1
    lag = 0
    against = null
    rig = { ...s.rig(), still: false }
  }

  function hold(e: PointerEvent | React.PointerEvent, offset: Point) {
    const now = performance.now()
    Object.assign(hand, { x: e.clientX, y: e.clientY, px: e.clientX, py: e.clientY, vx: 0, vy: 0, id: e.pointerId, touch: e.pointerType !== 'mouse' })
    samples = [{ x: e.clientX, y: e.clientY, t: now }]
    grip = offset
    fromSize = size
    against = null
    shaken = shaker()
    Object.assign(sw, { angle: clamp(turn(0, angle), -72, 72), spin: 0 })
    temper.add('grab')
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerup', onUp)
    window.addEventListener('pointercancel', onUp)
    act('scared', { look: { x: 0, y: -1 } })
    enter('held', now)
  }
  function letGo() {
    window.removeEventListener('pointermove', onMove)
    window.removeEventListener('pointerup', onUp)
    window.removeEventListener('pointercancel', onUp)
    hand.id = -1
  }
  function onMove(e: PointerEvent) {
    if (e.pointerId !== hand.id) return
    hand.x = e.clientX
    hand.y = e.clientY
    const t = performance.now()
    samples.push({ x: e.clientX, y: e.clientY, t })
    while (samples.length > 2 && t - samples[0].t > 90) samples.shift()
  }
  function onUp(e: PointerEvent) {
    if (e.pointerId !== hand.id) return
    letGo()
    const now = performance.now()
    trip.heldMs += now - since
    // Speed over the last moves only: the lift itself reports the same spot again and would slow the throw down.
    const a = samples[0]
    const z = samples[samples.length - 1]
    // Held still before letting go: nothing to throw with.
    const moving = z.t > a.t && now - z.t < 100
    const vx = moving ? ((z.x - a.x) / (z.t - a.t)) * 1000 : 0
    const vy = moving ? ((z.y - a.y) / (z.t - a.t)) * 1000 : 0
    const thrown = e.type === 'pointerup' && Math.hypot(vx, vy) > THROW_SPEED
    if (thrown) trip.kind = 'thrown'
    seat?.drop?.({ x: hand.x, y: hand.y }, thrown)
    // Nothing flies: an edge counts when he is let go against it.
    if (prefersReducedMotion()) {
      const r = room()
      const near = { left: b.x - r.left, right: r.right - b.x, ceiling: b.y - r.top, floor: r.bottom - b.y }
      for (const side of ['left', 'right', 'ceiling', 'floor'] as const) if (near[side] < 14) tellMuc({ type: 'hit', side })
      if (near.floor < 14) tellMuc({ type: 'laid' })
      return arrive()
    }
    gentle = !thrown
    airFrom = freeAt = now
    const k = thrown ? 1.15 : 0.5
    b.vx = vx * k
    b.vy = vy * k
    spin = clamp(b.vx * 0.3, -620, 620) * (thrown ? 1 : 0)
    if (thrown) {
      act(temper.add('throw') === 'fun' ? 'cheer' : 'scared')
      sfx.paper()
    }
    enter('air', now)
  }

  function held(dt: number, now: number) {
    const vx = (hand.x - hand.px) / dt
    const vy = (hand.y - hand.py) / dt
    hand.px = hand.x
    hand.py = hand.y
    const smoothX = mix(hand.vx, vx, 0.45)
    const ax = (smoothX - hand.vx) / dt
    hand.vx = smoothX
    hand.vy = mix(hand.vy, vy, 0.45)
    const calm = prefersReducedMotion()
    if (!calm) swing(sw, ax, dt)
    const k = calm ? 1 : out((now - since) / 170)
    size = mix(fromSize, clamp(fromSize, HELD_MIN, HELD_MAX), k)
    const hang = size * 0.45 + (hand.touch ? 16 : 0)
    const rad = (sw.angle * Math.PI) / 180
    b.x = hand.x + mix(grip.x, -Math.sin(rad) * hang, k)
    b.y = hand.y + mix(grip.y, Math.cos(rad) * hang, k)
    angle = calm ? 0 : sw.angle
    lag = clamp(-sw.spin * 0.07, -26, 26)
    reach = mix(reach, 1.12 + clamp(-hand.vy / 6000, -0.16, 0.2), 0.2)
    relax(dt)
    if (shaken(hand.vx, now)) {
      trip.shaken = true
      temper.add('shake')
      dizzyUntil = now + 2200
      squirt(b.x, b.y + size * 0.4, 90, 0.8)
      sfx.squirt()
      act('dizzy')
    }
    if (now - moodAt < 420) return
    const speed = Math.hypot(hand.vx, hand.vy)
    const up = { look: { x: 0, y: -1 } }
    const mood = temper.mood()
    const want: SoulMood = now < dizzyUntil ? 'dizzy' : speed > 1000 ? (mood === 'fun' ? 'cheer' : 'scared') : mood !== 'fun' ? 'pout' : now - since > 3500 ? 'bored' : 'idle'
    if (!wearing(want)) act(want, up)
  }

  function air(dt: number, now: number) {
    const r = room()
    const hit = fall(b, r, dt)
    angle += spin * dt
    if (!spin) angle += turn(angle, 0) * (1 - Math.exp(-9 * dt))
    const fast = Math.min(0.24, Math.abs(b.vy) / 7000)
    if (against && (hit === null || hit.side !== against) && Math.abs(1 - sy) < 0.1) against = null
    relax(dt, 1 - fast * 0.7, 1 + fast, 11)
    lag = clamp(-b.vx * 0.02, -24, 24)
    reach = mix(reach, 1 + clamp(-b.vy / 5000, -0.3, 0.3), 0.25)
    if (hit) {
      if (trip.kind === 'thrown' && hit.speed > 260) tellMuc({ type: 'hit', side: hit.side })
      if (hit.speed > SPLAT[hit.side] && trip.splats < 3 && now - freeAt < 2200) return stick(hit.side, now)
      if (hit.speed > 260) {
        const q = Math.min(0.34, hit.speed / 2600)
        against = hit.side
        const flat = hit.side === 'floor' || hit.side === 'ceiling'
        sx = flat ? 1 + q : 1 - q
        sy = flat ? 1 - q : 1 + q
        sfx.boing()
      }
      spin *= -0.35
      if (hit.side === 'floor') spin = 0
    }
    const landed = b.y >= r.bottom - 1 && Math.abs(b.vy) < 260
    if ((gentle && now - airFrom > 320) || landed || now - freeAt > 2800) leave(now)
  }

  function stick(side: Side, now: number) {
    against = side
    trip.splats++
    temper.add('splat')
    spin = 0
    angle = side === 'ceiling' ? 180 : 0
    const w = (size * RATIO) / 2
    splat(b.x + (side === 'left' ? -w : side === 'right' ? w : 0), b.y + (side === 'floor' ? size * 0.46 : side === 'ceiling' ? -size / 2 : 0), side, size)
    sfx.splat()
    haptic.stamp()
    act('splat')
    enter('stuck', now)
  }
  function stuck(dt: number, now: number) {
    const t = now - since
    lag = 0
    reach = 1
    const wall = against === 'left' || against === 'right'
    if (against === 'floor') {
      relax(dt, 1.5, 0.36, 40)
      if (t > 440) {
        dizzyUntil = now + 900
        act('dizzy')
        b.vx = 0
        b.vy = -760
        airFrom = now
        enter('air', now)
      }
      return
    }
    if (wall) {
      relax(dt, 0.5, 1.3, 40)
      // A beat, then down he goes, slowly at first.
      if (t > 460) b.y = Math.min(room().bottom, b.y + ((t - 460) / 1000) * 620 * dt)
      if (t > 1050) {
        b.vx = against === 'left' ? 140 : -140
        b.vy = 160
        act('scared')
        airFrom = now
        enter('air', now)
      }
      return
    }
    // The ceiling: he hangs there, has a look at you, and only then remembers to fall.
    if (t < 640) relax(dt, 1.4, 0.44, 40)
    else relax(dt, 0.9, 1.24, 12)
    if (t > 260 && t < 640 && wearing('splat')) act('idle', { look: { x: 0, y: -1 } })
    if (t > 860) {
      act('scared')
      b.vx = 0
      b.vy = 60
      airFrom = now
      enter('air', now)
    }
  }

  /** Enough: gather, squirt, go. If he is fed up, the screen gets it first. */
  function leave(now: number) {
    if (trip.kind === 'carried' && !trip.splats && b.y > room().bottom - 14) tellMuc({ type: 'laid' })
    b.vx = b.vy = 0
    spin = 0
    trip.mood = temper.mood()
    act('charge')
    enter('pause', now)
  }
  function pause(dt: number, now: number) {
    const t = now - since
    const fed = trip.mood === 'fed-up'
    angle += turn(angle, 0) * (1 - Math.exp(-12 * dt))
    against = null
    relax(dt, 1.14, 0.84, 16)
    lag = 0
    if (fed && t > 520 && wearing('charge')) {
      inkTheScreen()
      sfx.splat()
      haptic.error()
      temper.vent()
      act('scorn')
      sx = 0.8
      sy = 1.25
    }
    if (t > (fed ? 1050 : dizzyUntil > now ? 430 : 210)) setOff(now, trip.kind !== 'moved')
  }

  const home = (): Point | null => {
    const r = seat?.rect()
    return r ? centre(r) : null
  }
  /** Some do not swim home: they are simply there (Vô Ảnh). Never while it is Mực leading the way. */
  const blinks = () => {
    const look: RigLook | null | undefined = rig.cast === undefined ? (isLeading() ? null : onSeat()?.look) : rig.cast
    return !!look?.blink
  }
  function setOff(now: number, jet: boolean) {
    goal = home
    const to = goal()
    if (!to) return vanish()
    if (!blinks()) return swimTo(to, now, jet, seat!.tilt())
    against = null
    act('idle')
    puff(b.x, b.y, size)
    sfx.squirt()
    haptic.tap()
    jumped = false
    enter('blink', now)
  }
  /** t in blinks: fades out (0..1), is elsewhere, fades in (1.2..2.2), looks at you, sits down. */
  function blink(_dt: number, now: number) {
    const to = home()
    if (!to) return vanish()
    const t = (now - since) / BLINK_MS
    if (t >= 1 && !jumped) {
      jumped = true
      size = seat?.rect()?.height ?? size
      angle = seat?.tilt() ?? 0
      puff(to.x, to.y, size)
      // His own face: the eyes come first.
      act('own')
    }
    if (jumped) Object.assign(b, to)
    const seen = jumped ? clamp(t - 1.2, 0, 1) : clamp(1 - t, 0, 1)
    sx = sy = mix(0.7, 1, seen)
    el.style.opacity = seen.toFixed(2)
    if (t >= 4.2) arrive()
  }
  function swimTo(to: Point, now: number, jet: boolean, tilt: number) {
    path = swim(b, to, { tilt, floor: window.innerHeight - size / 2 })
    swamFrom = size
    against = null
    act('zoom')
    if (jet) {
      const p = path.at(0.12, to)
      const back = (Math.atan2(b.y - p.y, b.x - p.x) * 180) / Math.PI
      const rad = (back * Math.PI) / 180
      squirt(b.x + Math.cos(rad) * size * 0.3, b.y + Math.sin(rad) * size * 0.3, back)
      sfx.squirt()
      haptic.tap()
    }
    enter('swim', now)
  }
  function swimming(_dt: number, now: number) {
    const to = goal()
    if (!to || !path) return vanish()
    const t = Math.min(1, (now - since) / path.ms)
    const p = path.at(t, to)
    b.x = p.x
    b.y = p.y
    angle = p.angle
    const box = goal === home ? seat?.rect() : null
    // Changing screens he is on his new size early: the new screen is there to be read. Coming home he lands into it.
    if (box) size = mix(swamFrom, box.height, trip.kind === 'moved' ? out(t * 1.6) : t * t)
    const near = clamp((t - 0.75) / 0.25, 0, 1)
    sy = mix(1 + 0.2 * p.kick, 1, near)
    sx = mix(1 - 0.14 * p.kick, 1, near)
    lag = 0
    reach = 1 + 0.12 * p.kick
    if (now - lastBubble > 60 && t < 0.85) {
      lastBubble = now
      const rad = ((p.angle + 90) * Math.PI) / 180
      bubble(b.x + Math.cos(rad) * size * 0.5, b.y + Math.sin(rad) * size * 0.5)
    }
    if (t < 1) return
    if (goal === home) return arrive()
    enter('led', now)
    after?.()
    after = null
  }

  /** On tour: floats beside whatever he is pointing at. */
  function led(dt: number, now: number) {
    const to = goal()
    if (!to) return
    const k = 1 - Math.exp(-10 * dt)
    b.x = mix(b.x, to.x, k)
    const wave = prefersReducedMotion() ? 0 : Math.sin((now - since) / 420)
    b.y = mix(b.y, to.y + wave * 4, k)
    angle += turn(angle, wearing('point') ? leanFor(rig.aim ?? 0) : 0) * k
    lag = wave * 5
    reach = 1
    relax(dt)
  }

  function settle() {
    el.style.opacity = ''
    if (!releasing) return
    releasing = false
    setLead(false)
  }
  function arrive() {
    const s = seat
    trip.mood = trip.mood === 'fed-up' ? 'fed-up' : temper.mood()
    // Same frame: the page draws him again before the puppet goes.
    flushSync(() => s?.setAway(false))
    enter('home')
    settle()
    s?.land(trip)
    after?.()
    after = null
  }
  /** Nowhere to swim to: the seat takes him back, so that he is there when it shows again. */
  function vanish() {
    letGo()
    seat?.setAway(false)
    enter('home')
    settle()
    after?.()
    after = null
  }

  const steps: Record<Exclude<Phase, 'home'>, (dt: number, now: number) => void> = { held, air, stuck, pause, swim: swimming, blink, led }
  function frame(now: number) {
    raf = 0
    if (phase === 'home') return
    const dt = clamp((now - last) / 1000, 0.001, 0.034)
    last = now
    steps[phase](dt, now)
    if ((phase as Phase) === 'home') return
    draw()
    raf ||= requestAnimationFrame(frame)
  }

  return {
    /** Off his seat right now. */
    get busy() {
      return phase !== 'home'
    },
    /** Build the puppet ahead of time, so that the first grab does not stutter. */
    warm() {
      if (layer) return
      mount()
      paint()
    },
    /** The tour leads as Mực himself, whoever is on duty; let go, and the persona is back once he is home. */
    lead(on: boolean) {
      releasing = !on && phase !== 'home'
      if (!releasing) setLead(on)
    },
    /** The learner has pulled him off his seat: from here on the flyer follows that pointer by itself. */
    grab(s: Seat, e: PointerEvent | React.PointerEvent) {
      const box = s.rect()
      if (!box || phase !== 'home') return
      start(s, box, s.tilt(), 'carried')
      flushSync(paint)
      const c = centre(box)
      hold(e, { x: c.x - e.clientX, y: c.y - e.clientY })
      draw()
      flushSync(() => s.setAway(true))
      sfx.squeak()
      haptic.tap()
    },
    /** His seat moved to another screen or dialog: swim over. */
    move(from: Box, tilt: number, to: Seat) {
      if (phase !== 'home') {
        seat = to
        to.setAway(true)
        return
      }
      const box = to.rect()
      if (prefersReducedMotion() || document.hidden || (box && Math.hypot(centre(box).x - from.left - from.width / 2, centre(box).y - from.top - from.height / 2) < 30)) {
        to.setAway(false)
        return
      }
      to.setAway(true)
      start(to, from, tilt, 'moved')
      const now = performance.now()
      paint()
      act(blinks() ? 'idle' : 'zoom')
      draw()
      enter('pause', now)
      trip.mood = 'fun'
      since = now - 110 // the new screen gets a moment to lay itself out
    },
    /** Tour: leave the seat (if on it) and swim to a point. `at` is asked for on every frame. */
    leadTo(s: Seat, at: () => Point | null, height: number): Promise<void> {
      const now = performance.now()
      if (phase === 'home') {
        const box = s.rect()
        const c = box ? centre(box) : { x: window.innerWidth / 2, y: window.innerHeight + height }
        start(s, box ?? { left: c.x - 40, top: c.y - 44, width: 80, height: 88 }, s.tilt(), 'led')
        flushSync(paint)
        s.setAway(true)
      }
      after?.()
      goal = at
      const to = at()
      if (!to) return Promise.resolve()
      size = height
      if (prefersReducedMotion()) {
        b.x = to.x
        b.y = to.y
        angle = 0
        enter('led', now)
        draw()
        return Promise.resolve()
      }
      return new Promise((done) => {
        after = done
        swimTo(to, now, false, 0)
      })
    },
    /** Tour: change what he looks like while floating. */
    pose(patch: RigProps) {
      if (phase !== 'led' && phase !== 'swim') return
      act(patch.mood ?? 'idle', patch)
    },
    /** Tour over. */
    goHome(): Promise<void> {
      if (phase === 'home') return Promise.resolve()
      after?.()
      if (prefersReducedMotion() || document.hidden) {
        arrive()
        return Promise.resolve()
      }
      return new Promise((done) => {
        after = done
        setOff(performance.now(), true)
      })
    },
  }
}

export const flyer = createFlyer()
