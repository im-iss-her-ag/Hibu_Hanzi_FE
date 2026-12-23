// Geometry of the winding learning path: where each stop sits and the brush stroke that joins them. Pure.

/** Sideways offset of each stop in units of the amplitude: a slow S that repeats every 8 stops. */
const WAVE = [0, 0.7, 1, 0.7, 0, -0.7, -1, -0.7]

export const waveAt = (i: number): number => WAVE[i % WAVE.length]

/** The side of the node that has room for the label: away from the lean, or from where the path goes next. */
export function labelSide(i: number): 'left' | 'right' {
  return (waveAt(i) || waveAt(i + 1)) > 0 ? 'left' : 'right'
}

export const ROW_H = 112
/** The current stop is taller: a bigger node with Mực beside it. */
export const CURRENT_ROW_H = 132

/** Row heights and node centres (px from the top) for `count` stops; `current` is -1 when none is current. */
export function rows(count: number, current: number): { heights: number[]; centres: number[]; total: number } {
  const heights: number[] = []
  const centres: number[] = []
  let total = 0
  for (let i = 0; i < count; i++) {
    const h = i === current ? CURRENT_ROW_H : ROW_H
    heights.push(h)
    centres.push(total + h / 2)
    total += h
  }
  return { heights, centres, total }
}

export interface Point { x: number; y: number }

const n1 = (v: number) => Math.round(v * 10) / 10

/** The S-curve from a to b (leaves and arrives vertically), with the unit normal at t. */
function curve(a: Point, b: Point) {
  const h = (b.y - a.y) / 2
  return (t: number) => {
    const u = 1 - t
    const x = a.x * (u * u * u + 3 * u * u * t) + b.x * (3 * u * t * t + t * t * t)
    const y = a.y * u * u * u + 3 * u * u * t * (a.y + h) + 3 * u * t * t * (b.y - h) + b.y * t * t * t
    const dx = 6 * u * t * (b.x - a.x)
    const dy = 3 * u * u * h + 6 * u * t * (b.y - a.y - 2 * h) + 3 * t * t * h
    const len = Math.hypot(dx, dy) || 1
    return { x, y, nx: -dy / len, ny: dx / len }
  }
}

const STEPS = 16

/** A filled brush stroke: pressed in the middle, lifted at both ends (which hide under the nodes). */
export function brushStroke(a: Point, b: Point, weight = 1): string {
  const at = curve(a, b)
  const left: string[] = []
  const right: string[] = []
  for (let i = 0; i <= STEPS; i++) {
    const t = i / STEPS
    const p = at(t)
    const w = (3 + 4 * Math.sin(Math.PI * t ** 0.8)) * weight
    left.push(`${n1(p.x + p.nx * w)} ${n1(p.y + p.ny * w)}`)
    right.push(`${n1(p.x - p.nx * w * 0.8)} ${n1(p.y - p.ny * w * 0.8)}`)
  }
  return `M${left.join('L')}L${right.reverse().join('L')}Z`
}

/** The dry hairs of the brush: a thin broken-off line running just beside the stroke. */
export function dryStreak(a: Point, b: Point, side: 1 | -1): string {
  const at = curve(a, b)
  const pts: string[] = []
  for (let i = 4; i <= 11; i++) {
    const p = at(i / STEPS)
    pts.push(`${n1(p.x + p.nx * 9.5 * side)} ${n1(p.y + p.ny * 9.5 * side)}`)
  }
  return `M${pts.join('L')}`
}
