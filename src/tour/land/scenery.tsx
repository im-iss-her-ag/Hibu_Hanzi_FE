/*
 * The painted land behind the things: flat shapes, no outlines, colours from CSS variables so that the hour
 * changes without drawing anything again. Each <svg> is one still layer; CSS only slides whole layers.
 */
import { memo } from 'react'
import type { Placed, Point } from './layout'

type P = [number, number]

/** A smooth line through the points (Catmull-Rom). */
export const through = (p: P[]) => {
  let d = `M${p[0][0].toFixed(1)} ${p[0][1].toFixed(1)}`
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i], b = p[i], c = p[i + 1], e = p[i + 2] ?? c
    d += `C${(b[0] + (c[0] - a[0]) / 6).toFixed(1)} ${(b[1] + (c[1] - a[1]) / 6).toFixed(1)} ${(c[0] - (e[0] - b[0]) / 6).toFixed(1)} ${(c[1] - (e[1] - b[1]) / 6).toFixed(1)} ${c[0].toFixed(1)} ${c[1].toFixed(1)}`
  }
  return d
}

const sample = (p: P[], n: number) => {
  const out: P[] = []
  for (let i = 0; i < p.length - 1; i++) {
    const a = p[i - 1] ?? p[i], b = p[i], c = p[i + 1], e = p[i + 2] ?? c
    for (let k = 0; k < n; k++) {
      const t = k / n
      const q = [0, 1].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - e[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + e[j]) * t * t * t))
      out.push(q as P)
    }
  }
  out.push(p[p.length - 1])
  return out
}

/** A road that is wide when near (low) and narrow when far (high). */
const ribbon = (p: P[], near: number, far: number, grow = 1) => {
  const q = sample(p, 14)
  const ys = q.map((v) => v[1])
  const y0 = Math.min(...ys), y1 = Math.max(...ys)
  const left: P[] = [], right: P[] = []
  q.forEach((v, i) => {
    const a = q[Math.max(0, i - 1)], b = q[Math.min(q.length - 1, i + 1)]
    const dx = b[0] - a[0], dy = b[1] - a[1], len = Math.hypot(dx, dy) || 1
    const w = ((far + (near - far) * ((v[1] - y0) / (y1 - y0 || 1))) * grow) / 2
    left.push([v[0] - (dy / len) * w, v[1] + (dx / len) * w])
    right.unshift([v[0] + (dy / len) * w, v[1] - (dx / len) * w])
  })
  return 'M' + [...left, ...right].map((v) => `${v[0].toFixed(1)} ${v[1].toFixed(1)}`).join('L') + 'Z'
}

/** The same "random" numbers on every visit. */
const dice = (seed: number) => () => ((seed = (seed * 48271) % 2147483647) / 2147483647)

const MARGIN = 40

function Layer({ name, w, h, children }: { name: string; w: number; h: number; children: React.ReactNode }) {
  return (
    <svg className={`tr-land-layer tr-land-${name}`} width={w + MARGIN * 2} height={h} viewBox={`${-MARGIN} 0 ${w + MARGIN * 2} ${h}`} aria-hidden="true">
      {children}
    </svg>
  )
}

/** A ridge across the screen from heights given as parts of `rise` above `base`. */
const ridge = (w: number, h: number, base: number, rise: number, tops: number[]) => {
  const pts = tops.map((t, i): P => [-MARGIN + ((w + MARGIN * 2) * i) / (tops.length - 1), base - rise * t])
  return `${through(pts)}L${w + MARGIN} ${h}L${-MARGIN} ${h}Z`
}

interface Props {
  w: number
  h: number
  placed: Placed
}

/** Mountains and the far hill with the railway: these two drift. */
export const Far = memo(function Far({ w, h, placed }: Props) {
  const { wide, size: s, board, at } = placed
  const [, hz] = at([0, board.horizon])
  const rise = (wide ? 150 : 92) * s
  const rail = hz + (wide ? 22 : 10) * s
  const post = (wide ? 40 : 24) * s
  const r = dice(7)
  return (
    <>
      <Layer name="range2" w={w} h={h}>
        <path d={ridge(w, h, hz, rise, wide ? [0.3, 0.75, 0.35, 0.9, 0.45, 0.62, 0.3, 0.8, 0.5] : [0.45, 0.95, 0.4, 0.82, 0.55, 0.9])} style={{ fill: 'var(--tr-land-range2)' }} />
      </Layer>
      <Layer name="range1" w={w} h={h}>
        <path d={ridge(w, h, hz + 6 * s, rise * 0.72, wide ? [0.55, 0.2, 0.65, 0.25, 0.55, 0.2, 0.75, 0.3] : [0.3, 0.7, 0.2, 0.6, 0.25])} style={{ fill: 'var(--tr-land-range1)' }} />
      </Layer>
      <Layer name="hill" w={w} h={h}>
        <path d={ridge(w, h, hz + 8 * s, 14 * s, [0.6, 1, 0.35, 0.8, 0.3, 0.9, 0.55])} style={{ fill: 'var(--tr-land-hill)' }} />
        {Array.from({ length: wide ? 26 : 13 }, (_, i) => {
          const x = -10 + (w + 20) * ((i + r() * 0.8) / (wide ? 26 : 13))
          const k = (5 + r() * 6) * s * (wide ? 1.6 : 1)
          return <ellipse key={i} cx={x} cy={hz - k * 0.1 - r() * 8 * s} rx={k * 0.82} ry={k} style={{ fill: 'var(--tr-land-tree-far)' }} />
        })}
        {/* The viaduct of the far train. */}
        <g style={{ fill: 'var(--tr-land-bridge)' }}>
          {Array.from({ length: Math.ceil((w + MARGIN * 2) / post) }, (_, i) => (
            <path key={i} d={`M${-MARGIN + i * post} ${rail}h${post * 0.2}v${18 * s}h${-post * 0.2}ZM${-MARGIN + i * post + post * 0.2} ${rail}h${post * 0.8}v${7 * s}q${-post * 0.4} ${-7 * s} ${-post * 0.8} 0Z`} />
          ))}
          <rect x={-MARGIN} y={rail - 2.6 * s} width={w + MARGIN * 2} height={3.4 * s} />
        </g>
      </Layer>
    </>
  )
})

/** y of the far rail on screen. */
export const railY = (placed: Placed) => placed.at([0, placed.board.horizon])[1] + (placed.wide ? 22 : 10) * placed.size - 2 * placed.size

/** Meadow, road, yard: everything the things stand on. */
export const Ground = memo(function Ground({ w, h, placed }: Props) {
  const { wide, size: s, board, at } = placed
  const [, hz] = at([0, board.horizon])
  const k = wide ? 1.5 : 1
  const top = hz + (wide ? 44 : 24) * s
  const road = board.road.map((p) => at(p))
  const spot = (c: string): [number, number, number] => {
    const [x, y, hh] = board.spots[c]
    const [sx, sy] = at([x, y])
    return [sx, sy, hh * s]
  }
  const r = dice(20261231)
  const [hx, hy, hh] = spot('家')

  const field = (frac: number, wave: number[]) => {
    const y = top + (h - top) * frac
    const pts = wave.map((t, i): P => [-MARGIN + ((w + MARGIN * 2) * i) / (wave.length - 1), y + t * s * k])
    return `${through(pts)}L${w + MARGIN} ${h}L${-MARGIN} ${h}Z`
  }

  /** A run of fence posts between two x, standing on y. */
  const fence = (x0: number, x1: number, y: number, tall: number) => {
    const step = tall * 0.46
    const n = Math.max(2, Math.round((x1 - x0) / step))
    return (
      <g>
        <path d={`M${x0} ${y - tall * 0.68}H${x1}M${x0} ${y - tall * 0.3}H${x1}`} style={{ stroke: 'var(--tr-land-fence-shade)' }} strokeWidth={tall * 0.13} strokeLinecap="round" />
        {Array.from({ length: n + 1 }, (_, i) => {
          const x = x0 + ((x1 - x0) * i) / n
          return <path key={i} d={`M${x - tall * 0.1} ${y}V${y - tall * 0.86}L${x} ${y - tall}L${x + tall * 0.1} ${y - tall * 0.86}V${y}Z`} style={{ fill: 'var(--tr-land-fence)' }} />
        })}
      </g>
    )
  }

  const bush = (x: number, y: number, rr: number, key?: number) => (
    <g key={key}>
      <ellipse cx={x} cy={y} rx={rr * 1.5} ry={rr * 0.28} style={{ fill: 'var(--tr-land-shadow)' }} />
      <path d={`M${x - rr * 1.35} ${y}a${rr * 0.62} ${rr * 0.62} 0 0 1 ${rr * 0.55} ${-rr * 0.82}a${rr * 0.82} ${rr * 0.82} 0 0 1 ${rr * 1.5} ${-rr * 0.08}a${rr * 0.62} ${rr * 0.62} 0 0 1 ${rr * 0.65} ${rr * 0.9}Z`} style={{ fill: 'var(--tr-land-bush)' }} />
      <circle cx={x - rr * 0.35} cy={y - rr * 0.82} r={rr * 0.34} style={{ fill: 'var(--tr-land-bush-light)' }} />
    </g>
  )

  const tree = (x: number, y: number, rr: number) => (
    <g>
      <ellipse cx={x} cy={y} rx={rr * 0.95} ry={rr * 0.2} style={{ fill: 'var(--tr-land-shadow)' }} />
      <path d={`M${x - rr * 0.14} ${y}q${rr * 0.08} ${-rr * 0.7} 0 ${-rr * 1.4}h${rr * 0.28}q${-rr * 0.08} ${rr * 0.7} 0 ${rr * 1.4}Z`} style={{ fill: 'var(--tr-land-trunk)' }} />
      <g className="tr-land-crown">
        <circle cx={x} cy={y - rr * 2} r={rr} style={{ fill: 'var(--tr-land-leaf)' }} />
        <circle cx={x - rr * 0.72} cy={y - rr * 1.55} r={rr * 0.66} style={{ fill: 'var(--tr-land-leaf)' }} />
        <circle cx={x + rr * 0.74} cy={y - rr * 1.6} r={rr * 0.62} style={{ fill: 'var(--tr-land-leaf)' }} />
        <circle cx={x - rr * 0.28} cy={y - rr * 2.35} r={rr * 0.5} style={{ fill: 'var(--tr-land-leaf-light)' }} />
        {[[0.45, 1.9], [-0.5, 1.7], [0.1, 1.45], [0.75, 1.45]].map(([dx, dy], i) => (
          <circle key={i} cx={x + rr * dx} cy={y - rr * dy} r={rr * 0.1} style={{ fill: 'var(--tr-land-berry)' }} />
        ))}
      </g>
    </g>
  )

  /* Places that wait for their thing: they are there from the first day. */
  const hearth = (() => {
    const [x, y, hh2] = spot('火')
    const u = hh2 * 0.36
    return (
      <g>
        <ellipse cx={x} cy={y - u * 0.1} rx={u * 1.25} ry={u * 0.42} style={{ fill: 'var(--tr-land-soil)' }} />
        <path d={`M${x - u} ${y - u * 0.05}L${x + u * 0.8} ${y - u * 0.55}M${x + u} ${y - u * 0.05}L${x - u * 0.8} ${y - u * 0.55}`} stroke="#8a4a26" strokeWidth={u * 0.28} strokeLinecap="round" />
        {[-1.15, -0.7, -0.2, 0.32, 0.8, 1.18].map((d, i) => (
          <ellipse key={i} cx={x + d * u} cy={y + (1 - Math.abs(d) * 0.55) * u * 0.28 - u * 0.06} rx={u * 0.26} ry={u * 0.19} style={{ fill: i % 2 ? 'var(--tr-land-stone)' : 'var(--tr-land-stone2)' }} />
        ))}
      </g>
    )
  })()

  const table = (() => {
    const [x, y, hh2] = spot('茶')
    const u = hh2 * 0.5
    return (
      <g>
        <ellipse cx={x} cy={y + u * 0.34} rx={u * 1.15} ry={u * 0.2} style={{ fill: 'var(--tr-land-shadow)' }} />
        <path d={`M${x - u * 0.7} ${y}l${-u * 0.12} ${u * 0.38}M${x + u * 0.7} ${y}l${u * 0.12} ${u * 0.38}`} stroke="#8a4a26" strokeWidth={u * 0.2} strokeLinecap="round" />
        <rect x={x - u * 1.08} y={y - u * 0.14} width={u * 2.16} height={u * 0.26} rx={u * 0.13} fill="#d58c4e" />
      </g>
    )
  })()

  const pond = (() => {
    const [x, y, hh2] = spot('水')
    return (
      <g>
        <ellipse cx={x} cy={y - hh2 * 0.2} rx={hh2 * 0.98} ry={hh2 * 0.32} style={{ fill: 'var(--tr-land-bank)' }} />
        <ellipse cx={x} cy={y - hh2 * 0.18} rx={hh2 * 0.84} ry={hh2 * 0.23} style={{ fill: 'var(--tr-land-soil)' }} />
      </g>
    )
  })()

  const bed = (c: string, wide2: number) => {
    const [x, y, hh2] = spot(c)
    return <ellipse cx={x} cy={y - hh2 * 0.04} rx={hh2 * wide2} ry={hh2 * 0.14} style={{ fill: 'var(--tr-land-soil)' }} />
  }

  const cloth = (() => {
    const [x, y, hh2] = spot('果')
    const u = hh2 * 0.75
    return (
      <g>
        <path d={`M${x - u} ${y - hh2 * 0.2}H${x + u * 0.82}L${x + u} ${y + hh2 * 0.08}H${x - u * 1.12}Z`} fill="#fff3d6" />
        <path d={`M${x - u * 0.5} ${y - hh2 * 0.2}l${-u * 0.08} ${hh2 * 0.28}M${x + u * 0.36} ${y - hh2 * 0.2}l${u * 0.08} ${hh2 * 0.28}M${x - u * 1.06} ${y - hh2 * 0.05}H${x + u * 0.92}`} stroke="#d8564a" strokeWidth={hh2 * 0.045} />
      </g>
    )
  })()

  const [xa, ya] = spot('爸'), [xb] = spot('妈'), [x1, y1] = spot('子'), [x2] = spot('儿')
  const fy = Math.min(y1, ya) - (wide ? 34 : 24) * s
  const unit = (wide ? 1 : 0.62) * s

  return (
    <Layer name="ground" w={w} h={h}>
      <path d={field(0, [6, -6, 4, -10, 2, -6, 6])} style={{ fill: 'var(--tr-land-meadow)' }} />
      <path d={field(0.27, [-4, 8, -8, 6, -6, 8])} style={{ fill: 'var(--tr-land-meadow2)' }} />
      <path d={field(0.52, [10, -10, 6, -4, -12, 4])} style={{ fill: 'var(--tr-land-meadow3)' }} />
      <path d={field(0.78, [-8, 6, -10, 8, -6])} style={{ fill: 'var(--tr-land-meadow4)' }} />

      {/* Trees and bushes at the back, then the fence of the yard. */}
      {wide ? (
        <>
          {tree(w * 0.04, top + 92 * s, 48 * s)}
          {tree(w * 0.965, top + 80 * s, 56 * s)}
          {tree(w * 0.2, top + 40 * s, 30 * s)}
        </>
      ) : (
        <>
          {tree(12 * s, top + 44 * s, 26 * s)}
          {tree(w - 8 * s, top + 36 * s, 30 * s)}
        </>
      )}
      {fence(x1 - 60 * unit, xa + (hx - xa) * 0.35, fy, 30 * unit)}
      {fence(xb - (xb - hx) * 0.35, x2 + 60 * unit, fy, 30 * unit)}
      {bush(hx - hh * 0.56, hy - hh * 0.3, hh * 0.13)}
      {bush(hx + hh * 0.56, hy - hh * 0.28, hh * 0.15)}

      {/* The yard in front of the door. */}
      <ellipse cx={hx} cy={hy} rx={hh * 0.72} ry={hh * 0.13} style={{ fill: 'var(--tr-land-road-edge)' }} />

      <path d={ribbon(road, (wide ? 62 : 40) * s, (wide ? 22 : 14) * s, 1.3)} style={{ fill: 'var(--tr-land-road-edge)' }} />
      <path d={ribbon(road, (wide ? 62 : 40) * s, (wide ? 22 : 14) * s)} style={{ fill: 'var(--tr-land-road)' }} />
      <path d={through(road)} fill="none" style={{ stroke: 'var(--tr-land-road-edge)' }} strokeWidth={3 * s * k} strokeLinecap="round" strokeDasharray={`${1} ${13 * s * k}`} />
      <ellipse cx={hx} cy={hy - 2 * s} rx={hh * 0.5} ry={hh * 0.07} style={{ fill: 'var(--tr-land-road)' }} />

      {pond}
      {hearth}
      {cloth}
      {table}
      {bed('花', 0.62)}

      {/* Tufts, little flowers and pebbles. */}
      {Array.from({ length: wide ? 90 : 56 }, (_, i) => {
        const x = r() * w, t = r(), y = top + 14 * s + (h - top - 14 * s) * t, u = (2.6 + t * 4) * s * k * 0.9
        if (i % 4 === 0) {
          return (
            <g key={i} style={{ fill: i % 8 ? 'var(--tr-land-bloom)' : 'var(--tr-land-bloom2)' }}>
              {[0, 1, 2, 3, 4].map((j) => <circle key={j} cx={x + Math.cos(j * 1.257) * u * 0.62} cy={y + Math.sin(j * 1.257) * u * 0.5} r={u * 0.42} />)}
              <circle cx={x} cy={y} r={u * 0.34} fill="#f4b731" />
            </g>
          )
        }
        return <path key={i} d={`M${x - u * 1.4} ${y}q${u * 0.3} ${-u * 1.2} ${u * 0.6} ${-u * 0.3}q${u * 0.4} ${-u * 2} ${u * 0.9} ${0}q${u * 0.5} ${-u * 1.3} ${u * 1.3} ${u * 0.3}Z`} style={{ fill: 'var(--tr-land-tuft)' }} />
      })}
    </Layer>
  )
})

/** Big leaves in the two near corners, for depth. */
export const Front = memo(function Front({ w, h, placed }: Props) {
  const u = (placed.wide ? 118 : 88) * placed.size
  const leaf = (x: number, y: number, len: number, wid: number, deg: number, tone: string, key: number) => (
    <g key={key} transform={`translate(${x} ${y}) rotate(${deg})`}>
      <path d={`M0 0C${wid} ${-len * 0.25} ${wid * 0.8} ${-len * 0.78} 0 ${-len}C${-wid * 0.8} ${-len * 0.78} ${-wid} ${-len * 0.25} 0 0Z`} style={{ fill: `var(${tone})` }} />
      <path d={`M0 0V${-len * 0.8}`} style={{ stroke: 'var(--tr-land-vein)' }} strokeWidth={wid * 0.09} strokeLinecap="round" />
    </g>
  )
  const clump = (x: number, side: number) => (
    <g className={`tr-land-sway${side < 0 ? ' tr-land-sway-b' : ''}`}>
      {leaf(x, h + 8, u * 0.9, u * 0.2, side * 62, '--tr-land-front1', 0)}
      {leaf(x, h + 8, u * 1.15, u * 0.23, side * 30, '--tr-land-front2', 1)}
      {leaf(x, h + 8, u * 0.66, u * 0.17, side * 88, '--tr-land-front2', 2)}
      {leaf(x, h + 8, u * 0.8, u * 0.18, side * -4, '--tr-land-front1', 3)}
    </g>
  )
  return (
    <Layer name="front" w={w} h={h}>
      {clump(placed.wide ? -52 : -18, 1)}
      {clump(w + (placed.wide ? 52 : 18), -1)}
    </Layer>
  )
})

export type { Point }
