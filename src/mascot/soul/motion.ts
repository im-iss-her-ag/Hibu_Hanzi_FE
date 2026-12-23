// How Mực moves when he is off his seat. Cartoon rules, not physics: he hangs at the top of a throw, falls fast,
// sticks to walls. Pure numbers (px, seconds, degrees), so it can be tested; flyer.tsx draws the result.

/** Where his centre may be. */
export interface Room { left: number; top: number; right: number; bottom: number }
export interface Body { x: number; y: number; vx: number; vy: number }
export type Side = 'floor' | 'ceiling' | 'left' | 'right'
export interface Hit { side: Side; speed: number }

const GRAVITY = 2600
/** Near the top of an arc gravity lets go for a moment: the beat before the fall is what makes it funny. */
const HANG_SPEED = 240
const HANG = 0.4
const MAX_SPEED = 3000
/** Harder than this and he sticks instead of bouncing. The floor asks for more: only a throw does it, not a fall. */
export const SPLAT = { left: 700, right: 700, ceiling: 700, floor: 1750 } satisfies Record<Side, number>

export const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

/** One frame of flight. Moves the body, bounces it, and reports the hit. */
export function fall(b: Body, room: Room, dt: number): Hit | null {
  b.vy += GRAVITY * (Math.abs(b.vy) < HANG_SPEED ? HANG : 1) * dt
  b.vx *= Math.exp(-0.5 * dt)
  b.vx = clamp(b.vx, -MAX_SPEED, MAX_SPEED)
  b.vy = clamp(b.vy, -MAX_SPEED, MAX_SPEED)
  b.x += b.vx * dt
  b.y += b.vy * dt
  let hit: Hit | null = null
  if (b.x <= room.left || b.x >= room.right) {
    const left = b.x <= room.left
    b.x = left ? room.left : room.right
    const speed = Math.abs(b.vx)
    if (left ? b.vx < 0 : b.vx > 0) {
      hit = { side: left ? 'left' : 'right', speed }
      b.vx *= -0.5
    }
  }
  if (b.y <= room.top && b.vy < 0) {
    if (!hit || -b.vy > hit.speed) hit = { side: 'ceiling', speed: -b.vy }
    b.y = room.top
    b.vy *= -0.3
  } else if (b.y >= room.bottom && b.vy > 0) {
    if (!hit || b.vy > hit.speed) hit = { side: 'floor', speed: b.vy }
    b.y = room.bottom
    b.vy = Math.max(-520, b.vy * -0.45) // one small hop is enough
    b.vx *= 0.7
  }
  return hit
}

/** Hanging from a finger: `angle` in degrees, clockwise. `ax` is how hard the finger is pulling sideways (px/s²). */
export interface Swing { angle: number; spin: number }
const ROPE = 100
export function swing(s: Swing, ax: number, dt: number): void {
  const rad = (s.angle * Math.PI) / 180
  const pull = clamp(ax, -14_000, 14_000) / ROPE
  const acc = pull * Math.cos(rad) - (GRAVITY / ROPE) * 1.6 * Math.sin(rad)
  s.spin = (s.spin + ((acc * 180) / Math.PI) * dt) * Math.exp(-4.2 * dt)
  s.angle = clamp(s.angle + s.spin * dt, -72, 72)
}

/** True once the hand has gone back and forth fast enough, often enough. */
export function shaker(times = 5, within = 1000, speed = 650) {
  let turns: number[] = []
  let dir = 0
  return (vx: number, t: number): boolean => {
    if (Math.abs(vx) < speed) return false
    const d = Math.sign(vx)
    if (d === dir) return false
    dir = d
    turns = [...turns.filter((x) => t - x < within), t]
    if (turns.length <= times) return false
    turns = []
    return true
  }
}

export interface Point { x: number; y: number }
/** `angle` 0 = head up. `kick` 1 at the start of each stroke, 0 at its end. */
export interface SwimPose extends Point { angle: number; kick: number }
export interface Swim { ms: number; at: (t: number, to: Point) => SwimPose }

const mix = (a: number, b: number, t: number) => a + (b - a) * t
const smooth = (a: number, b: number, t: number) => {
  const k = clamp((t - a) / (b - a), 0, 1)
  return k * k * (3 - 2 * k)
}
/** Shortest way round. */
export const turn = (from: number, to: number) => ((((to - from) % 360) + 540) % 360) - 180

/**
 * A swim home (or to a button): head first along a curve, in strokes like a real squid's, straightening up at the end.
 * The goal is asked for on every frame, because seats move (scrolling, a dialog sliding in).
 */
export function swim(from: Point, to: Point, { heading, tilt = 0, floor = Infinity }: { heading?: Point; tilt?: number; floor?: number } = {}): Swim {
  const d = Math.hypot(to.x - from.x, to.y - from.y)
  const strokes = d < 260 ? 1 : d < 700 ? 2 : 3
  const ms = 300 + strokes * 130 + Math.min(260, d * 0.22)
  const side = to.x >= from.x ? 1 : -1
  const h = heading ?? { x: side * 0.35, y: -1 }
  const a = { x: from.x + h.x * d * 0.38, y: from.y + h.y * d * 0.38 }
  const at = (t: number, goal: Point): SwimPose => {
    const k = Math.min(0.999, t) * strokes
    const f = k - Math.floor(k)
    // Each stroke starts fast and glides; a straight share keeps him moving between strokes.
    const p = t >= 1 ? 1 : mix(t, (Math.floor(k) + 1 - (1 - f) ** 2.4) / strokes, 0.6)
    const b = { x: goal.x - side * d * 0.22, y: Math.min(floor, goal.y + Math.min(80, d * 0.18)) }
    const q = 1 - p
    const x = q ** 3 * from.x + 3 * q * q * p * a.x + 3 * q * p * p * b.x + p ** 3 * goal.x
    const y = q ** 3 * from.y + 3 * q * q * p * a.y + 3 * q * p * p * b.y + p ** 3 * goal.y
    const dx = 3 * q * q * (a.x - from.x) + 6 * q * p * (b.x - a.x) + 3 * p * p * (goal.x - b.x)
    const dy = 3 * q * q * (a.y - from.y) + 6 * q * p * (b.y - a.y) + 3 * p * p * (goal.y - b.y)
    const head = (Math.atan2(dx, -dy) * 180) / Math.PI
    return { x, y, angle: head + turn(head, tilt) * smooth(0.66, 1, p), kick: 1 - f }
  }
  return { ms, at }
}
