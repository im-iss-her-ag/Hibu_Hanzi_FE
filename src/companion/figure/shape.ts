// Ported from docs/muc-huong.html (the "Khối màu" row): one squid (w 1, h 1, seed 7), only what he uses.

/** x, y, softness. */
export type Point = [number, number, number?]
/** A tentacle's curve: from the root, bending through the middle point, to the tip. */
export type Limb = [Point, Point, Point]

const f = (n: number) => Math.round(n * 10) / 10

const rand = (s: number) => () => ((s = Math.imul(s ^ (s >>> 15), 2246822507) ^ Math.imul(s ^ (s >>> 13), 3266489909)) >>> 0) / 4294967296

/** A closed line through the points. */
export function outline(p: Point[]): string {
  const n = p.length
  const T = p.map((_, i) => {
    const a = p[(i + n - 1) % n]
    const b = p[(i + 1) % n]
    const d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1
    return [(b[0] - a[0]) / d, (b[1] - a[1]) / d]
  })
  let d = `M${f(p[0][0])} ${f(p[0][1])}`
  for (let i = 0; i < n; i++) {
    const j = (i + 1) % n
    const a = p[i]
    const b = p[j]
    const l = Math.hypot(b[0] - a[0], b[1] - a[1]) / 2.8
    const u = l * (a[2] ?? 1)
    const v = l * (b[2] ?? 1)
    d += `C${f(a[0] + T[i][0] * u)} ${f(a[1] + T[i][1] * u)} ${f(b[0] - T[j][0] * v)} ${f(b[1] - T[j][1] * v)} ${f(b[0])} ${f(b[1])}`
  }
  return d + 'Z'
}

/** Body and fins in one piece; the two sides differ a little, as if cut by hand. */
function mantle(): string {
  const r = rand(7 * 7919)
  const j = (k: number) => (r() - 0.5) * k
  const side: Point[] = [[12, -118.5, 1], [23, -108, 1], [32, -96, 0.9], [32.5, -87.5, 0.8], [23.5, -82.5, 0.5], [26, -68, 1], [31.5, -48, 1], [30.5, -31, 1], [20, -20, 1]]
  const half = (s: number) => side.map(([x, y, k], i): Point => [s * x + j(i ? 1.7 : 0.5), y + j(i ? 1.7 : 0.5), k])
  return outline([[j(1.5), -124, 1], ...half(1), [0, -18, 1], ...half(-1).reverse()])
}

export const BODY = mantle()

/** One tentacle: thick at the root, round at the tip, nothing on the end of it. */
export function arm([a, b, c]: Limb, w0: number, w1: number): string {
  const N = 9
  const L: Point[] = []
  const R: Point[] = []
  let dx = 0, dy = 0, w = 0, x = 0, y = 0
  for (let i = 0; i <= N; i++) {
    const t = i / N
    const u = 1 - t
    x = u * u * a[0] + 2 * u * t * b[0] + t * t * c[0]
    y = u * u * a[1] + 2 * u * t * b[1] + t * t * c[1]
    dx = 2 * u * (b[0] - a[0]) + 2 * t * (c[0] - b[0])
    dy = 2 * u * (b[1] - a[1]) + 2 * t * (c[1] - b[1])
    const d = Math.hypot(dx, dy) || 1
    dx /= d
    dy /= d
    w = w0 + (w1 - w0) * t
    L.push([x - dy * w, y + dx * w])
    R.unshift([x + dy * w, y - dx * w])
  }
  const cap = [-0.7, 0, 0.7].map((k): Point => [x + (dx * Math.cos(k * 1.5) + dy * Math.sin(k * 1.5)) * w, y + (dy * Math.cos(k * 1.5) - dx * Math.sin(k * 1.5)) * w])
  return outline([...L, ...cap, ...R])
}

/** Short tentacle i of 5 (k = -2..2, x = its root). */
export const LEGS = {
  stand: (x: number, k: number, t: number, i: number): Limb => [[x, -30], [x * 1.06, -14], [x * 1.3 + Math.sin(t * 1.3 + i) * 0.8, -4.4 - Math.abs(k) * 0.8]],
  sit: (x: number, k: number, t: number, i: number): Limb => [[x, -26], [x * 1.12, -10], [x * 1.16 + Math.sin(t * 1.5 + i * 1.1) * 2.4, 6 - Math.abs(k) * 2 + (i % 2) * 3]],
  loose: (x: number, k: number, t: number, i: number): Limb => [[x, -28], [x * 1.06, -13], [x * 1.12 + Math.sin(t * 1.5 + i * 1.1) * 2, -3 - Math.abs(k) + (i % 2) * 2]],
}

/** The two long tentacles, s = -1 left, 1 right. */
export const LONG = {
  stand: (s: number, t: number): Limb => [[s * 21, -35], [s * 38, -32], [s * 41 + Math.sin(t * 1.4 + s) * 1.6, -15]],
  sit: (s: number, t: number): Limb => [[s * 21, -32], [s * 40, -26], [s * 43 + Math.sin(t * 1.4 + s) * 1.6, -5]],
  loose: (s: number, t: number): Limb => [[s * 21, -34], [s * 34, -19], [s * 35 + Math.sin(t * 1.4 + s) * 1.6, -5]],
  up: (s: number, t: number): Limb => [[s * 23, -40], [s * 56, -44], [s * 47 + Math.sin(t * 16 + s) * 4, -84 + Math.cos(t * 16 + s) * 2]],
  wave: (s: number, t: number): Limb => [[s * 23, -42], [s * 55, -42], [s * (49 + Math.sin(t * 13) * 11), -84 + Math.abs(Math.sin(t * 13)) * 4]],
  hug: (s: number): Limb => [[s * 21, -34], [s * 37, -24], [s * 32, -8]],
}

/** Eyes, round their own centre. */
export const EYE = {
  idle: '<circle r="2.8"/>',
  calm: '<circle r="2.8"/>',
  happy: '<path d="M-4.4 1.8Q0-4.4 4.4 1.8"/>',
  sleepy: '<path d="M-4.4 0Q0 3.4 4.4 0"/>',
  oops: '<circle r="4.3"/>',
  // The left one; the right one is turned over.
  squint: '<path d="M-3.6-3.8 3.4 0-3.6 3.8"/>',
}

const SON = '#c93a2e', CHAM = '#2f5784', NGHE = '#d99a2b'

const flat = (d: string, c: string, more = '') => `<path d="${d}" fill="${c}"${more}/>`
const rounded = (c: string) => ` stroke="${c}" stroke-width="2" stroke-linejoin="round"`

/** The scarf: a band that the body cuts, and the short end of the cloth on his right. */
export const SCARF = flat('M-60-52Q0-42 60-52V-41Q0-31-60-41Z', SON)
export const SCARF_END = flat('M25-48 47-44 41.500-39.500 44.500-32.500 26-39Z', SON, rounded(SON))

/** Hats. `cut` is clipped to the head, `over` sits on top of it. */
export const HAT: Record<'night' | 'crown', { cut: string; over: string }> = {
  night: {
    cut: flat('M-70-150H70V-91Q0-84-70-91Z', CHAM) + flat('M-70-91Q0-84 70-91V-82Q0-75-70-82Z', NGHE),
    over: flat('M17-111C10-134-10-142-24-136C-38-130-48-122-54-108C-44-112-34-112-22-108L0-100Z', CHAM, rounded(CHAM)) + `<circle cx="-53" cy="-106" r="7" fill="${NGHE}"/>`,
  },
  crown: {
    cut: '',
    over: flat('M-23-105-28-134-12-121 0-141 12-121 28-135 23-105Q0-98-23-105Z', NGHE, rounded(NGHE).replace('"2"', '"3"')),
  },
}
