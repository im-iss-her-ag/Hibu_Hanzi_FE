// The written character turns into the squid, as one body of ink: it gets wet, is drawn into a drop, the drop falls,
// splats and swells into Mực's outline. Every frame the ink is painted coarsely on a small hidden canvas, blurred
// (which is what makes separate bits run together like liquid), and its outline traced as a vector path.
import type { StrokeData } from '../../../utils/strokeData'
import { BODY, DOWN_L, DOWN_R, FIN_L, FIN_R, LEGS } from '../../shape'

/** One written character: its strokes (null = no data, the font's glyph then) and where it stands in the box. */
export interface Glyph { hanzi: string; data: StrokeData | null; x: number; y: number; size: number }

/** Ends of the five movements, ms. */
export const MELT = { wet: 280, flow: 1200, fall: 1440, splat: 1580, swell: 1980 } as const

/** Where the newborn's 120 x 130 box stands inside the writing square: the rig is put exactly there afterwards. */
export function bornBox(size: number) {
  const k = (size * 0.75) / 130
  return { left: size / 2 - 60 * k, top: size * 0.16, width: 120 * k, height: 130 * k, k }
}

const clamp = (x: number) => Math.max(0, Math.min(1, x))
const lerp = (a: number, b: number, t: number) => a + (b - a) * t
const out = (x: number) => 1 - (1 - x) ** 3
const inOut = (x: number) => (x < 0.5 ? 4 * x * x * x : 1 - (-2 * x + 2) ** 3 / 2)
const back = (x: number) => 1 + 2.2 * (x - 1) ** 3 + 1.2 * (x - 1) ** 2

interface Bit { x: number; y: number; r: number; /** 0 = leaves first .. 1 = last */ wait: number }

/** HanziWriter's own mapping of its 1024 box (y up, baseline at 900) with the padding the writer canvas uses. */
export function geometry(g: Glyph) {
  const pad = Math.round(g.size * 0.11)
  const s = (g.size - 2 * pad) / 1024
  return { s, tx: g.x + pad, ty: g.y + pad + (1024 - 124) * s }
}

/** Small discs filling the strokes: along each median, as wide as the stroke is there. */
function bits(g: Glyph, to: readonly [number, number], probe: CanvasRenderingContext2D): Bit[] {
  if (!g.data) return []
  const { s, tx, ty } = geometry(g)
  const n = g.data.strokes.length
  return g.data.medians.flatMap((median, i) => {
    const path = new Path2D(g.data!.strokes[i])
    const pts: { x: number; y: number; r: number; along: number }[] = []
    let along = 0
    for (let j = 1; j < median.length; j++) {
      const [ax, ay] = median[j - 1]
      const [bx, by] = median[j]
      const len = Math.hypot(bx - ax, by - ay)
      const steps = Math.max(1, Math.round(len / 26))
      const [nx, ny] = len ? [-(by - ay) / len, (bx - ax) / len] : [0, 0]
      for (let k = j === 1 ? 0 : 1; k <= steps; k++) {
        const x = ax + ((bx - ax) * k) / steps
        const y = ay + ((by - ay) * k) / steps
        let a = 0
        let b = 0
        while (a < 90 && probe.isPointInPath(path, x + nx * (a + 6), y + ny * (a + 6))) a += 6
        while (b < 90 && probe.isPointInPath(path, x - nx * (b + 6), y - ny * (b + 6))) b += 6
        const off = (a - b) / 2
        pts.push({ x: tx + (x + nx * off) * s, y: ty - (y + ny * off) * s, r: Math.max(2.4, ((a + b) / 2 + 4) * s), along: along + (len * k) / steps })
      }
      along += len
    }
    if (!pts.length) return []
    // The end nearer the drop leaves first, so the stroke is drawn out like a thread.
    const far = (p: { x: number; y: number }) => Math.hypot(p.x - to[0], p.y - to[1])
    const rev = far(pts[pts.length - 1]) < far(pts[0])
    return pts.map((p) => ({ x: p.x, y: p.y, r: p.r, wait: 0.2 * (i / Math.max(1, n - 1)) + 0.36 * (along ? (rev ? along - p.along : p.along) / along : 0) }))
  })
}

const CELLS = 150

/** Marching squares over `field` at `iso`, segments chained into loops so that holes stay holes. */
function trace(field: Float32Array, iso: number, cell: number): Path2D {
  const W = CELLS + 1
  const next = new Map<number, number>()
  const at = new Map<number, [number, number]>()
  // An edge of the grid: even = the one running right from a node, odd = the one running down.
  const point = (edge: number): [number, number] => {
    const node = edge >> 1
    const x = node % W
    const y = (node - x) / W
    const a = field[node]
    const t = (iso - a) / (field[node + (edge & 1 ? W : 1)] - a)
    return edge & 1 ? [x * cell, (y + t) * cell] : [(x + t) * cell, y * cell]
  }
  const link = (from: number, to: number) => {
    next.set(from, to)
    at.set(from, point(from))
    at.set(to, point(to))
  }
  for (let y = 0; y < CELLS; y++) {
    for (let x = 0; x < CELLS; x++) {
      const n = y * W + x
      const c = (field[n] > iso ? 1 : 0) | (field[n + 1] > iso ? 2 : 0) | (field[n + W + 1] > iso ? 4 : 0) | (field[n + W] > iso ? 8 : 0)
      if (c === 0 || c === 15) continue
      const T = n * 2
      const B = (n + W) * 2
      const L = n * 2 + 1
      const R = (n + 1) * 2 + 1
      // Directed, so that the inside is always on the same hand.
      switch (c) {
        case 1: link(T, L); break
        case 2: link(R, T); break
        case 3: link(R, L); break
        case 4: link(B, R); break
        case 5: link(T, L); link(B, R); break
        case 6: link(B, T); break
        case 7: link(B, L); break
        case 8: link(L, B); break
        case 9: link(T, B); break
        case 10: link(R, T); link(L, B); break
        case 11: link(R, B); break
        case 12: link(L, R); break
        case 13: link(T, R); break
        case 14: link(L, T); break
      }
    }
  }
  const path = new Path2D()
  for (const start of [...next.keys()]) {
    const loop: [number, number][] = []
    for (let k = start; next.has(k);) {
      loop.push(at.get(k)!)
      const to = next.get(k)!
      next.delete(k)
      k = to
    }
    if (loop.length < 3) continue
    // Curves through the midpoints: no facets however large it is drawn.
    const last = loop[loop.length - 1]
    path.moveTo((last[0] + loop[0][0]) / 2, (last[1] + loop[0][1]) / 2)
    for (let i = 0; i < loop.length; i++) {
      const a = loop[i]
      const b = loop[(i + 1) % loop.length]
      path.quadraticCurveTo(a[0], a[1], (a[0] + b[0]) / 2, (a[1] + b[1]) / 2)
    }
    path.closePath()
  }
  return path
}

/** Box blur of radius r, twice, rows then columns. */
function blur(field: Float32Array, tmp: Float32Array, r: number) {
  const R = Math.round(r)
  if (R < 1) return
  const W = CELLS + 1
  const run = (from: Float32Array, into: Float32Array, step: number, line: number) => {
    for (let i = 0; i < W; i++) {
      const o = i * line
      let sum = 0
      for (let j = -R; j < W; j++) {
        if (j + R < W) sum += from[o + (j + R) * step]
        if (j - R - 1 >= 0) sum -= from[o + (j - R - 1) * step]
        if (j >= 0) into[o + j * step] = sum / (2 * R + 1)
      }
    }
  }
  for (let pass = 0; pass < 2; pass++) {
    run(field, tmp, 1, W)
    run(tmp, field, W, 1)
  }
}

/**
 * `draw(t)` paints the ink at `t` ms (0 = the glyphs exactly as written, MELT.swell = the newborn's outline) in
 * `size` CSS px. All preparation happens here, before the first frame.
 */
export function createMelt(canvas: HTMLCanvasElement, glyphs: readonly Glyph[], size: number, colors: { ink: string; muc: string; font: string }): (t: number) => void {
  const dpr = Math.min(3, window.devicePixelRatio || 1)
  canvas.width = canvas.height = Math.round(size * dpr)
  const ctx = canvas.getContext('2d')!
  const small = document.createElement('canvas')
  small.width = small.height = CELLS + 1
  const pen = small.getContext('2d', { willReadFrequently: true })!
  const cell = size / CELLS
  const field = new Float32Array((CELLS + 1) ** 2)
  const tmp = new Float32Array(field.length)

  const box = bornBox(size)
  const k = box.k
  const gather = [size / 2, size * 0.37] as const
  const seat = [size / 2, box.top + 66 * k] as const
  const R = size * 0.15
  const ink = glyphs.map((g) => ({ g, at: geometry(g), paths: g.data?.strokes.map((d) => new Path2D(d)) ?? null, bits: bits(g, gather, pen) }))
  // How much ink each character brings; a glyph without strokes counts like its neighbours.
  const mass = ink.reduce((sum, c) => sum + c.bits.reduce((a, b) => a + b.r * b.r, 0), 0)
  const body = new Path2D(BODY)
  const fins = [new Path2D(FIN_L), new Path2D(FIN_R)]
  const legs = LEGS.map((d) => new Path2D(d))
  const arms = [DOWN_L, DOWN_R].map(([d, x, y]) => ({ path: new Path2D(d), x, y }))

  const disc = (x: number, y: number, r: number) => {
    if (r <= 0.2) return
    pen.beginPath()
    pen.arc(x, y, r, 0, Math.PI * 2)
    pen.fill()
  }
  const oval = (x: number, y: number, rx: number, ry: number) => {
    pen.beginPath()
    pen.ellipse(x, y, rx, ry, 0, 0, Math.PI * 2)
    pen.fill()
  }
  /** The glyphs as they stand; `swell` adds ink around every line. */
  const written = (on: CanvasRenderingContext2D, swell: number) => {
    for (const { g, at, paths } of ink) {
      on.save()
      if (paths) {
        on.translate(at.tx, at.ty)
        on.scale(at.s, -at.s)
        on.lineJoin = on.lineCap = 'round'
        on.lineWidth = swell
        for (const p of paths) {
          on.fill(p)
          if (swell) on.stroke(p)
        }
      } else glyphText(on, g, colors.font, swell * at.s)
      on.restore()
    }
  }
  /** Where a bit of ink is a fraction q of its way into the drop: a slow vortex. */
  const swirl = (x: number, y: number, q: number): [number, number] => {
    const dx = x - gather[0]
    const dy = y - gather[1]
    const r = Math.hypot(dx, dy) * (1 - q)
    const a = Math.atan2(dy, dx) + 1.5 * q * q
    return [gather[0] + Math.cos(a) * r, gather[1] + Math.sin(a) * r]
  }

  /** Draws the movement at `t` on the small canvas and says how liquid it is. */
  const pose = (t: number): number => {
    if (t < MELT.wet) {
      written(pen, 20 * (t / MELT.wet))
      return 2.4 * out(t / MELT.wet)
    }
    if (t < MELT.flow) {
      const u = (t - MELT.wet) / (MELT.flow - MELT.wet)
      let arrived = 0
      let pulled = 0
      for (const { g, bits: list } of ink) {
        if (!g.data) {
          // No strokes to follow: the whole glyph turns and shrinks into the drop.
          const q = inOut(clamp(u / 0.85))
          pen.save()
          pen.translate(gather[0], gather[1])
          pen.rotate(1.5 * q * q)
          pen.scale(1 - q, 1 - q)
          pen.translate(-gather[0], -gather[1])
          if (q < 0.96) glyphText(pen, g, colors.font, 3)
          pen.restore()
          pulled = q
          continue
        }
        for (const b of list) {
          const v = clamp((u - b.wait) / 0.46)
          const q = v * v * (1.6 - 0.6 * v)
          if (q >= 0.985) {
            arrived += b.r * b.r
            continue
          }
          const [x, y] = swirl(b.x, b.y, q)
          disc(x, y, b.r * (q <= 0 ? 1.08 : lerp(1.08, 0.7, q)))
        }
      }
      const full = mass ? Math.sqrt(arrived / mass) : pulled
      const r = R * Math.max(full, 0.42 * inOut(clamp(u * 1.3)))
      // Full, it cannot hang still: it quivers until it lets go.
      const quiver = 0.11 * Math.sin((u - 0.55) * 34) * clamp((u - 0.55) * 3)
      oval(gather[0], gather[1], r * (1 + quiver), r * (1 - quiver))
      return lerp(2.4, 3.4, u)
    }
    if (t < MELT.fall) {
      const w = (t - MELT.flow) / (MELT.fall - MELT.flow)
      const sway = Math.sin(clamp(w / 0.25) * Math.PI) * 0.12
      const drop = clamp((w - 0.12) / 0.88) ** 3
      const y = lerp(gather[1], seat[1] + R * 0.35, drop)
      oval(gather[0], y, R * (1 + sway - drop * 0.22), R * (1 - sway + drop * 0.2))
      // The tail it falls with.
      if (drop > 0) {
        disc(gather[0], y - R * (0.7 + drop * 0.5), R * 0.46 * Math.min(1, drop * 2))
        disc(gather[0], y - R * (1 + drop * 1.1), R * 0.2 * Math.min(1, drop * 2))
      }
      return 3
    }
    if (t < MELT.splat) {
      const w = (t - MELT.fall) / (MELT.splat - MELT.fall)
      const flat = Math.sin(w * Math.PI) * 0.5 + (1 - w) * 0.1
      oval(seat[0], seat[1] + R * (0.35 * (1 - w) + flat * 0.6), R * (1 + flat * 0.9), R * (1 - flat * 0.55))
      return 3
    }
    const u = clamp((t - MELT.splat) / (MELT.swell - MELT.splat))
    const grow = lerp(0.5, 1, back(clamp(u / 0.85)))
    const squat = 1 - clamp(u * 2.2)
    disc(seat[0], seat[1], R * (1 - out(clamp(u * 1.5))))
    pen.save()
    pen.translate(seat[0], seat[1])
    pen.scale(k * grow * (1 + 0.14 * squat), k * grow * (1 - 0.2 * squat + 0.1 * Math.sin(u * Math.PI)))
    pen.translate(-60, -66)
    pen.fill(body)
    pen.lineCap = 'round'
    const leg = back(clamp((u - 0.2) / 0.6))
    if (leg > 0) {
      pen.save()
      pen.translate(0, -(1 - clamp(leg)) * 14)
      pen.lineWidth = 11 * (0.4 + 0.6 * clamp(leg))
      for (const p of legs) pen.stroke(p)
      pen.restore()
    }
    const fin = back(clamp((u - 0.4) / 0.5))
    if (fin > 0.02) {
      pen.save()
      pen.translate(60, 30)
      pen.scale(fin, fin)
      pen.translate(-60, -30)
      for (const p of fins) pen.fill(p)
      pen.restore()
    }
    const arm = out(clamp((u - 0.45) / 0.5))
    if (arm > 0) {
      pen.lineWidth = 8.5
      for (const a of arms) {
        pen.setLineDash([36 * arm, 100])
        pen.stroke(a.path)
        pen.setLineDash([])
        disc(a.x, a.y, 7 * back(clamp((arm - 0.7) / 0.3)))
      }
    }
    pen.restore()
    return 4.5 * (1 - out(u))
  }

  return (t) => {
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    ctx.clearRect(0, 0, size, size)
    // The second coat turns writing ink into Mực's own shade.
    const shade = clamp((t - MELT.wet) / (MELT.fall - MELT.wet))
    const paint = (draw: () => void) => {
      ctx.fillStyle = ctx.strokeStyle = colors.ink
      ctx.globalAlpha = 1
      draw()
      if (shade > 0) {
        ctx.fillStyle = ctx.strokeStyle = colors.muc
        ctx.globalAlpha = shade
        draw()
      }
    }
    if (t < 30) return paint(() => written(ctx, 0))
    pen.setTransform(1, 0, 0, 1, 0, 0)
    pen.clearRect(0, 0, CELLS + 1, CELLS + 1)
    pen.setTransform(1 / cell, 0, 0, 1 / cell, 0, 0)
    pen.fillStyle = pen.strokeStyle = '#000'
    const wet = pose(t)
    // Droplets thrown out by the landing, pulled back in.
    const s = (t - MELT.fall) / 520
    if (s > 0 && s < 1) {
      for (const [a, far, r] of [[-2.7, 1.9, 0.2], [-0.5, 2.1, 0.16], [-2.2, 1.5, 0.11], [-1, 1.6, 0.13]]) {
        const go = Math.sin(s * Math.PI) * far * R
        disc(seat[0] + Math.cos(a) * go * 1.25, seat[1] + R * 0.6 + Math.sin(a) * go * 0.9 + s * s * R, R * r * (1 - s * 0.4))
      }
    }
    const pixels = pen.getImageData(0, 0, CELLS + 1, CELLS + 1).data
    for (let i = 0; i < field.length; i++) field[i] = pixels[i * 4 + 3] / 255
    blur(field, tmp, wet)
    // Ink that reaches the edge would leave its outline open, and an open outline tears: keep the border dry.
    for (let i = 0; i <= CELLS; i++) field[i] = field[CELLS * (CELLS + 1) + i] = field[i * (CELLS + 1)] = field[i * (CELLS + 1) + CELLS] = 0
    const shape = trace(field, wet > 1.5 ? 0.45 : 0.5, cell)
    paint(() => ctx.fill(shape))
  }
}

/** The font's glyph standing where the strokes would. */
function glyphText(on: CanvasRenderingContext2D, g: Glyph, font: string, swell: number) {
  on.font = `${g.size * 0.78}px ${font}`
  on.textAlign = 'center'
  on.textBaseline = 'middle'
  on.fillText(g.hanzi, g.x + g.size / 2, g.y + g.size / 2)
  if (swell) {
    on.lineWidth = swell
    on.lineJoin = 'round'
    on.strokeText(g.hanzi, g.x + g.size / 2, g.y + g.size / 2)
  }
}
