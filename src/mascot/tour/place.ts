// Where Mực floats and where his bubble goes, so that neither covers what he is talking about or leaves the screen.
import type { Box } from '../seats'

export interface Size { width: number; height: number }
export interface Spot { muc: Box; bubble: Box }

export interface PlaceInput {
  view: Size
  target: Box
  muc: Size
  bubble: Size
  /** Room between Mực and the target. */
  gap?: number
  /** He stays where he is (in his seat): only the bubble needs a place. */
  seated?: Box
  /** Must stay clear (other buttons). */
  block?: readonly Box[]
  /** Better left clear (words being read). */
  avoid?: readonly Box[]
}

/** Nothing comes closer than this to the edge of the screen. */
export const MARGIN = 8
/** Between Mực and his bubble: the tail lives here. */
const TAIL = 10
/** His pointing arm only reads this far above or below level; steeper and it hides in his body. The flyer leans him the rest of the way. */
export const STEEPEST = 60
/** A wide target is pointed at near its closer end, not across its whole length. */
const REACH = 110

const right = (b: Box) => b.left + b.width
const bottom = (b: Box) => b.top + b.height
const clamp = (v: number, lo: number, hi: number) => Math.max(lo, Math.min(Math.max(lo, hi), v))
const cx = (b: Box) => b.left + b.width / 2
const cy = (b: Box) => b.top + b.height / 2

export const inflate = (b: Box, by: number): Box => ({ left: b.left - by, top: b.top - by, width: b.width + 2 * by, height: b.height + 2 * by })
export const overlap = (a: Box, b: Box): number =>
  Math.max(0, Math.min(right(a), right(b)) - Math.max(a.left, b.left)) * Math.max(0, Math.min(bottom(a), bottom(b)) - Math.max(a.top, b.top))
/** Shortest distance between the edges of two boxes; 0 when they touch or overlap. */
export const apart = (a: Box, b: Box): number =>
  Math.hypot(Math.max(0, a.left - right(b), b.left - right(a)), Math.max(0, a.top - bottom(b), b.top - bottom(a)))

const inside = (b: Box, view: Size) => b.left >= MARGIN - 0.5 && b.top >= MARGIN - 0.5 && right(b) <= view.width - MARGIN + 0.5 && bottom(b) <= view.height - MARGIN + 0.5
const fit = (left: number, top: number, s: Size, view: Size): Box => ({
  left: clamp(left, MARGIN, view.width - MARGIN - s.width),
  top: clamp(top, MARGIN, view.height - MARGIN - s.height),
  width: s.width,
  height: s.height,
})

/** Where Mực could float, with how much each side of the target is liked. */
function mucSpots({ view, target: t, muc, gap = 14 }: PlaceInput): [Box, number][] {
  const out: [Box, number][] = []
  const xs = [cx(t), t.left + muc.width / 2, right(t) - muc.width / 2, t.left - muc.width / 2, right(t) + muc.width / 2, t.left + t.width * 0.25, t.left + t.width * 0.75]
  const ys = [cy(t), t.top + muc.height / 2, bottom(t) - muc.height / 2, t.top, bottom(t)]
  const at = (x: number, y: number, bias: number) => out.push([fit(x - muc.width / 2, y - muc.height / 2, muc, view), bias])
  for (const x of xs) {
    at(x, bottom(t) + gap + muc.height / 2, 0)
    at(x, t.top - gap - muc.height / 2, 6)
  }
  for (const y of ys) {
    at(right(t) + gap + muc.width / 2, y, 4)
    at(t.left - gap - muc.width / 2, y, 8)
  }
  return out
}

function bubbleSpots(m: Box, size: Size, view: Size): Box[] {
  const out: Box[] = []
  for (const x of [cx(m) - size.width / 2, m.left - 4, right(m) + 4 - size.width]) {
    out.push(fit(x, bottom(m) + TAIL, size, view), fit(x, m.top - TAIL - size.height, size, view))
  }
  for (const y of [cy(m) - size.height / 2, m.top, bottom(m) - size.height]) {
    out.push(fit(right(m) + TAIL, y, size, view), fit(m.left - TAIL - size.width, y, size, view))
  }
  return out
}

export function place(input: PlaceInput): Spot | null {
  const { view, target, bubble, seated, block = [], avoid = [], gap = 14 } = input
  const keep = inflate(target, Math.min(gap, 8))
  const mucs: [Box, number][] = seated ? [[seated, 0]] : mucSpots(input)
  let best: Spot | null = null
  let score = Infinity
  for (const [m, bias] of mucs) {
    if (!seated && (!inside(m, view) || overlap(m, keep) > 0 || block.some((b) => overlap(m, b) > 0))) continue
    const dx = Math.abs(clamp(cx(target), cx(m) - REACH, cx(m) + REACH) - cx(m))
    const dy = Math.abs(cy(target) - cy(m))
    // Jammed against the edge of the screen looks squeezed.
    const jammed = m.top <= MARGIN || m.left <= MARGIN || right(m) >= view.width - MARGIN ? 14 : 0
    const mine = seated ? 0 : apart(m, target) + bias + jammed + (dy > dx * 1.2 ? 24 : 0)
    const room = inflate(m, TAIL - 2)
    for (const b of bubbleSpots(m, bubble, view)) {
      if (overlap(b, room) > 0 || overlap(b, keep) > 0 || block.some((o) => overlap(b, o) > 0)) continue
      // He stands between the bubble and the thing it is about, and the bubble stays close to his face.
      const s = mine + apart(m, b) * 2 + Math.hypot(cx(b) - cx(m), cy(b) - cy(m)) * 0.12 +
        (apart(b, target) < apart(m, target) ? 28 : 0) + avoid.reduce((sum, a) => sum + overlap(b, a), 0) / 250
      if (s < score) {
        score = s
        best = { muc: m, bubble: b }
      }
    }
  }
  return best
}

/** Which way he points (degrees, 0 = right, 90 = down) and looks from where he floats. */
export function aimFrom(muc: Box, target: Box): { aim: number; look: { x: number; y: number } } {
  const inset = Math.min(10, target.width / 2)
  const tx = clamp(clamp(cx(target), cx(muc) - REACH, cx(muc) + REACH), target.left + inset, right(target) - inset)
  const ty = cy(target)
  const length = Math.hypot(tx - cx(muc), ty - cy(muc)) || 1
  const look = { x: round((tx - cx(muc)) / length), y: round((ty - cy(muc)) / length) }
  const leftward = tx < cx(muc)
  // From the shoulder of the arm that points (rig.tsx), not from his middle.
  const sx = muc.left + muc.width * (leftward ? 29 / 120 : 91 / 120)
  const sy = muc.top + muc.height * (82 / 130)
  const rise = (Math.atan2(ty - sy, Math.max(12, leftward ? sx - tx : tx - sx)) * 180) / Math.PI
  const level = Math.round(clamp(rise, -STEEPEST, STEEPEST))
  return { aim: leftward ? 180 - level : level, look }
}
const round = (v: number) => Math.round(v * 10) / 10

/** A CSS clip-path for the whole screen with a rounded hole in it. */
export function holePath(view: Size, h: Box, radius: number): string {
  const r = Math.max(0, Math.min(radius, h.width / 2, h.height / 2))
  const n = (v: number) => Math.round(v * 10) / 10
  const arc = (x: number, y: number) => `A${n(r)} ${n(r)} 0 0 1 ${n(x)} ${n(y)}`
  return `path(evenodd, 'M0 0H${n(view.width)}V${n(view.height)}H0Z M${n(h.left + r)} ${n(h.top)}H${n(right(h) - r)}${arc(right(h), h.top + r)}V${n(bottom(h) - r)}${arc(right(h) - r, bottom(h))}H${n(h.left + r)}${arc(h.left, bottom(h) - r)}V${n(h.top + r)}${arc(h.left + r, h.top)}Z')`
}
