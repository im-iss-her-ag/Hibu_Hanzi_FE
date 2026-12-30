// What happens to Mực once he is picked up: pure physics, in px and seconds, y down. Yard.tsx draws it.
// held → air (bounces, sticks to the edges with his suckers) → floor (gets up, dizzy) → leap (home by himself).
import type { Mood } from './types'

export interface World {
  w: number
  h: number
  /** his height */
  size: number
  /** how far his tentacles reach below his box when he stands */
  foot: number
}
type V = [number, number]
export type Phase = 'held' | 'air' | 'stuck' | 'floor' | 'leap' | 'home'

export interface Toss {
  phase: Phase
  /** seconds in this phase, and since he was let go */
  t: number
  loose: number
  /** centre of his box, angle (clockwise) */
  x: number
  y: number
  a: number
  vx: number
  vy: number
  va: number
  /** squash, a spring */
  q: number
  vq: number
  /** held: where on him the finger is, from his centre, unturned; and how the finger moves */
  grip: V
  finger: V
  pull: V
  /** stuck: the edge, as the direction from him to it */
  edge: V
  stuck: number
  from: { x: number; y: number; a: number; last: number; arch: number }
}

export interface Hit { x: number; y: number; power: number }

const G = 2400
const FASTEST = 2800
/** Hitting a wall or the ceiling faster than this, his suckers hold. */
export const STICKS = 1000
/** He is on his way home by then, whatever happens. */
const PATIENCE = 6
const TURN = Math.PI * 2

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v))
export const turn = ([x, y]: V, a: number): V => [x * Math.cos(a) - y * Math.sin(a), x * Math.sin(a) + y * Math.cos(a)]
const upright = (a: number) => Math.round(a / TURN) * TURN

/** Half his width and height as he lies now; the last one is down to the floor. */
export function reach(a: number, w: World): { x: number; y: number; down: number } {
  const [rx, ry] = [w.size * 0.3, w.size * 0.5]
  const [s, c] = [Math.sin(a), Math.cos(a)]
  const y = Math.hypot(rx * s, ry * c)
  return { x: Math.hypot(rx * c, ry * s), y, down: y + w.foot * Math.max(0, c) }
}

export const pickUp = (at: { x: number; y: number; a?: number; va?: number }, finger: V): Toss => {
  const a = at.a ?? 0
  return {
    phase: 'held', t: 0, loose: 0, x: at.x, y: at.y, a, vx: 0, vy: 0, va: at.va ?? 0, q: 0, vq: -2,
    grip: turn([finger[0] - at.x, finger[1] - at.y], -a), finger, pull: [0, 0], edge: [0, 0], stuck: 0,
    from: { x: 0, y: 0, a: 0, last: 1, arch: 0 },
  }
}

export function letGo(s: Toss, w: World, home: V): void {
  const d: V = [s.x - s.finger[0], s.y - s.finger[1]]
  let vx = s.pull[0] - s.va * d[1]
  let vy = s.pull[1] + s.va * d[0]
  const fast = Math.hypot(vx, vy)
  if (fast > FASTEST) [vx, vy] = [(vx * FASTEST) / fast, (vy * FASTEST) / fast]
  Object.assign(s, { vx, vy, va: clamp(s.va, -14, 14), loose: 0, stuck: 0 })
  // Put back about where he lives: no fall, he just sits down.
  if (fast < 350 && Math.hypot(s.x - home[0], s.y - home[1]) < w.size * 1.1) leap(s, home)
  else enter(s, 'air')
}

function enter(s: Toss, phase: Phase) {
  s.phase = phase
  s.t = 0
}

export function leap(s: Toss, home: V): void {
  const far = Math.hypot(home[0] - s.x, home[1] - s.y)
  s.from = { x: s.x, y: s.y, a: s.a - upright(s.a), last: clamp(0.26 + far / 1500, 0.26, 0.8), arch: clamp(far * 0.35, 8, 170) }
  s.vq -= 4
  enter(s, 'leap')
}

const land = (s: Toss, speed: number, hits: Hit[], x: number, y: number) => {
  s.vq += Math.min(9, speed / 190)
  if (speed > 700) hits.push({ x, y, power: Math.min(1, speed / FASTEST) })
}

/** One step. Returns the hard landings of this step. */
export function step(s: Toss, w: World, home: V, dt: number): Hit[] {
  const hits: Hit[] = []
  s.t += dt
  if (s.phase !== 'held') s.loose += dt
  if (s.loose > PATIENCE && s.phase !== 'leap' && s.phase !== 'home') leap(s, home)

  if (s.phase === 'held') {
    // A pendulum hung from the finger: held by the head he dangles, held by a tentacle he turns over.
    const r = turn([-s.grip[0], w.size * 0.08 - s.grip[1]], s.a)
    const inertia = r[0] ** 2 + r[1] ** 2 + (w.size * 0.3) ** 2
    // The finger's own speed drags on him like air: he trails behind it.
    const f: V = [-s.pull[0] * 1.8, G - s.pull[1] * 1.8]
    s.va += ((r[0] * f[1] - r[1] * f[0]) / inertia - 4 * s.va) * dt
    s.va = clamp(s.va, -20, 20)
    s.a += s.va * dt
    const g = turn(s.grip, s.a)
    s.x = s.finger[0] - g[0]
    s.y = s.finger[1] - g[1]
  } else if (s.phase === 'air') {
    s.vy += G * dt
    s.vx *= Math.exp(-0.25 * dt)
    s.va *= Math.exp(-0.5 * dt)
    s.x += s.vx * dt
    s.y += s.vy * dt
    s.a += s.va * dt
    const r = reach(s.a, w)
    const side = s.x < r.x ? -1 : s.x > w.w - r.x ? 1 : 0
    if (side) {
      s.x = side < 0 ? r.x : w.w - r.x
      s.y = Math.min(s.y, w.h - r.down)
      if (s.vx * side > 0) bump(s, s.vx * side, [side, 0], hits, side < 0 ? 0 : w.w, s.y)
    }
    if (s.phase === 'air' && s.y < r.y) {
      s.y = r.y
      if (s.vy < 0) bump(s, -s.vy, [0, -1], hits, s.x, 0)
    }
    if (s.phase === 'air' && s.y > w.h - r.down) {
      s.y = w.h - r.down
      if (s.vy > 0) {
        land(s, s.vy, hits, s.x, w.h)
        const small = s.vy < 420
        s.vy *= -0.42
        s.vx *= 0.75
        s.va = s.va * 0.4 + (s.vx / (w.size * 0.5)) * 0.4
        if (small) {
          s.vy = 0
          enter(s, 'floor')
        }
      }
    }
  } else if (s.phase === 'stuck') {
    // Tentacles to the edge, holding on; on a wall he slowly slides.
    const want = Math.atan2(-s.edge[0], s.edge[1])
    const off = want - s.a
    s.a += (off - Math.round(off / TURN) * TURN) * (1 - Math.exp(-28 * dt))
    const r = reach(s.a, w)
    if (s.edge[0]) {
      s.x = s.edge[0] < 0 ? r.x + w.foot : w.w - r.x - w.foot
      s.y = Math.min(s.y + (20 + 260 * s.t * s.t) * dt, w.h - r.down)
    } else s.y = r.y + w.foot
    if (s.t > 0.75) {
      Object.assign(s, { vx: -s.edge[0] * 130, vy: 0, va: s.edge[0] * 2.5 || 3 })
      enter(s, 'air')
    }
  } else if (s.phase === 'floor') {
    s.vx *= Math.exp(-7 * dt)
    s.va += (-150 * (s.a - upright(s.a)) - 15 * s.va) * dt
    s.a += s.va * dt
    s.x = clamp(s.x + s.vx * dt, reach(s.a, w).x, w.w - reach(s.a, w).x)
    s.y = w.h - reach(s.a, w).down
    if (s.t > 1.15) leap(s, home)
  } else if (s.phase === 'leap') {
    const u = Math.min(1, s.t / s.from.last)
    // Aims at where home is now: the page may have scrolled.
    s.x = s.from.x + (home[0] - s.from.x) * u
    s.y = s.from.y + (home[1] - s.from.y) * u - s.from.arch * 4 * u * (1 - u)
    s.a = s.from.a * (1 - u) ** 2
    if (u === 1) enter(s, 'home')
  }

  // Before a leap he crouches; in the hand he is a little stretched.
  const aim = s.phase === 'floor' && s.t > 0.95 ? 0.24 : s.phase === 'held' ? -0.07 : s.phase === 'stuck' ? 0.2 : 0
  s.vq += (-190 * (s.q - aim) - 13 * s.vq) * dt
  s.q = clamp(s.q + s.vq * dt, -0.25, 0.42)
  return hits
}

function bump(s: Toss, speed: number, edge: V, hits: Hit[], x: number, y: number) {
  land(s, speed, hits, x, y)
  if (speed > STICKS && !s.stuck) {
    s.stuck++
    s.edge = edge
    Object.assign(s, { vx: 0, vy: 0, va: 0 })
    return enter(s, 'stuck')
  }
  if (edge[0]) s.vx *= -0.55
  else s.vy *= -0.4
  s.va = -s.va * 0.6 + (edge[0] ? (s.vy / 400) * edge[0] : 0)
}

/** The wobble of a dizzy squid, on top of the angle. */
export const wobble = (s: Toss) => (s.phase === 'floor' && s.t < 1 ? Math.sin(s.t * 13) * 0.13 * (1 - s.t) : 0)

export function eyes(s: Toss): Mood {
  if (s.phase === 'held') return Math.cos(s.a) < -0.3 || Math.hypot(...s.pull) > 900 ? 'oops' : s.t < 0.35 ? 'oops' : 'happy'
  if (s.phase === 'air') return 'oops'
  if (s.phase === 'stuck') return 'squint'
  if (s.phase === 'floor') return s.t < 0.95 ? 'squint' : 'idle'
  return 'happy'
}
