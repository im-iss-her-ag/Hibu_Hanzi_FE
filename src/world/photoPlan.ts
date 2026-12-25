// The arithmetic of a photo of the land (photoDraw.ts draws from the page): where the camera stands, how the
// page's own CSS values read, how words break, and a still of the weather. No DOM here.
import type { Weather } from './types'

export interface Box { x: number; y: number; w: number; h: number }
export type Format = 'wide' | 'tall'
/** Picture in px, the paper strip under it, and how many units of the land stand one above the other. */
export const FORMATS: Readonly<Record<Format, { w: number; h: number; strip: number; units: number }>> = {
  wide: { w: 1600, h: 900, strip: 176, units: 720 },
  tall: { w: 1080, h: 1350, strip: 250, units: 860 },
}

/** `lo`..`hi`: where the layers end; `focus`: what to centre on; `top`: something high up that must be in. */
export interface Aim { bottom: number; height: number; u: number; lo: number; hi: number; focus: number; top?: number }
/** The camera, in the page's px: bottom edge on the stage's, centred on `focus`, never past the end of the land. */
export function camera(format: Format, at: Aim): Box {
  const f = FORMATS[format]
  const aspect = f.w / (f.h - f.strip)
  let h = Math.min(Math.max(f.units * at.u, at.bottom - (at.top ?? at.bottom)), at.height)
  let w = h * aspect
  if (w > at.hi - at.lo) {
    w = at.hi - at.lo
    h = w / aspect
  }
  return { x: Math.max(at.lo, Math.min(at.hi - w, at.focus - w / 2)), y: at.bottom - h, w, h }
}

export const meet = (a: Box, b: Box): Box | null => {
  const x = Math.max(a.x, b.x), y = Math.max(a.y, b.y)
  const w = Math.min(a.x + a.w, b.x + b.w) - x, h = Math.min(a.y + a.h, b.y + b.h) - y
  return w > 0 && h > 0 ? { x, y, w, h } : null
}

/** Splits at commas that are not inside brackets. */
function list(css: string): string[] {
  const out: string[] = []
  let deep = 0, from = 0
  for (let i = 0; i < css.length; i++) {
    if (css[i] === '(') deep++
    else if (css[i] === ')') deep--
    else if (css[i] === ',' && !deep) {
      out.push(css.slice(from, i).trim())
      from = i + 1
    }
  }
  out.push(css.slice(from).trim())
  return out
}
const COLOR = /^(?:[a-z-]+\((?:[^()]|\([^()]*\))*\)|#[0-9a-f]+|[a-z]+)/i

/** A computed `linear-gradient(…)` that runs top to bottom: its colours and where they stand, 0..1. */
export function stops(css: string): { color: string; at: number }[] {
  const inside = /^linear-gradient\((.*)\)$/s.exec(css.trim())?.[1]
  if (!inside) return []
  const parts = list(inside).filter((p) => !/^(to |-?[\d.]+(deg|turn|rad))/.test(p))
  return parts.flatMap((p, i) => {
    const color = COLOR.exec(p)?.[0]
    if (!color) return []
    const at = /([\d.]+)%\s*$/.exec(p.slice(color.length))?.[1]
    return [{ color, at: at === undefined ? i / Math.max(1, parts.length - 1) : Number(at) / 100 }]
  })
}

export interface Shadow { color: string; x: number; y: number; blur: number; spread: number; inset: boolean }
/** A computed `box-shadow`, in the order it is painted (the last written lies lowest). */
export function shadows(css: string): Shadow[] {
  if (!css || css === 'none') return []
  return list(css).reverse().map((one) => {
    const inset = /\binset\b/.test(one)
    const bare = one.replace(/\binset\b/, '').trim()
    const color = /(?:rgba?|hsla?|color|color-mix|oklab|oklch|lab|lch)\((?:[^()]|\([^()]*\))*\)|#[0-9a-f]+/i.exec(bare)?.[0] ?? '#000'
    const [x = 0, y = 0, blur = 0, spread = 0] = bare.replace(color, ' ').trim().split(/\s+/).map((v) => parseFloat(v) || 0)
    return { color, x, y, blur, spread, inset }
  })
}

/** Words into lines no wider than `most`, then as even as they can be without one more line. */
export function wrap(text: string, most: number, measure: (s: string) => number): string[] {
  const fill = (room: number) => {
    const out: string[] = []
    for (const word of text.split(/\s+/).filter(Boolean)) {
      const joined = out.length ? `${out[out.length - 1]} ${word}` : word
      if (out.length && measure(joined) <= room) out[out.length - 1] = joined
      else out.push(word)
    }
    return out
  }
  let rows = fill(most)
  for (let room = most - 6; rows.length > 1 && room > most / 2; room -= 6) {
    const tighter = fill(room)
    if (tighter.length > rows.length || tighter.some((r) => measure(r) > room)) break
    rows = tighter
  }
  return rows
}

/** Cut short with an ellipsis, at a word where there is one. */
export function clip(text: string, most: number, measure: (s: string) => number): string {
  if (measure(text) <= most) return text
  let cut = Array.from(text)
  while (cut.length > 1 && measure(`${cut.join('').trimEnd()}…`) > most) cut.pop()
  const s = cut.join('')
  const word = text[s.length] === ' ' ? s.length : s.lastIndexOf(' ')
  return `${s.slice(0, word > s.length / 2 ? word : s.length).replace(/[\s,;:.]+$/, '')}…`
}

export const fileName = (realm: string) =>
  `xu-muc-${realm.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[đĐ]/g, 'd').toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '')}.png`

// ---------- weather, caught in mid-air ----------
// The same kinds, colours and amounts as stage/fall.ts.
const AMOUNT: Partial<Record<Weather, number>> = { drizzle: 90, rain: 150, storm: 210, snow: 110, petals: 44, leaves: 34, wind: 16, fireflies: 42, meteors: 3 }
const PETAL = ['#f7b9c4', '#f2d3d8', '#fbe6e4']
const LEAF = ['#d99a3d', '#c96f34', '#a9793b', '#e0b65a']

export interface Falling { weather: Weather; dark: boolean; wind: number; air: string; box: Box; /** y from which drops splash */ floor: number }

export function drawWeather(g: CanvasRenderingContext2D, o: Falling, roll: () => number): void {
  const { weather, wind, air, box: { x, y, w, h } } = o
  if (!AMOUNT[weather]) return
  const n = Math.round(AMOUNT[weather]! * (weather === 'meteors' ? 1 : Math.min(1.25, Math.max(0.45, w / 1200))))
  const floor = Math.min(o.floor, y + h - 1)
  const at = (): [number, number] => [x + roll() * w, y + roll() * h]
  const ring = (cx: number, cy: number, t: number) => {
    g.globalAlpha = (1 - t) * 0.7
    g.beginPath()
    g.ellipse(cx, cy, 2 + t * 9, 1 + t * 3, 0, 0, 6.29)
    g.stroke()
    g.globalAlpha = 1
  }
  const dot = (cx: number, cy: number, r: number, alpha: number) => {
    g.globalAlpha = alpha
    g.beginPath()
    g.arc(cx, cy, r, 0, 6.29)
    g.fill()
    g.globalAlpha = 1
  }
  g.save()
  g.lineCap = 'round'
  if (weather === 'rain' || weather === 'storm' || weather === 'drizzle') {
    const fine = weather === 'drizzle'
    if (air === 'water') {
      g.strokeStyle = 'rgba(255,255,255,.75)'
      g.lineWidth = 1.6
      for (let i = 0; i < (fine ? 8 : 22); i++) ring(x + roll() * w, y + 6 + roll() * h * 0.09, roll())
    } else {
      const slope = (wind * (fine ? 60 : 130)) / (fine ? 520 : 1150)
      g.strokeStyle = o.dark ? 'rgba(214,228,255,.42)' : 'rgba(74,96,128,.42)'
      g.lineWidth = fine ? 1 : 1.6
      g.beginPath()
      for (let i = 0; i < n; i++) {
        const [px, py] = at()
        const len = (fine ? 9 : 20) * (0.7 + roll() * 0.6)
        g.moveTo(px, py)
        g.lineTo(px - slope * len, py - len)
      }
      g.stroke()
      if (!fine) for (let i = 0; i < n / 5; i++) ring(x + roll() * w, floor + roll() * (y + h - floor), roll())
    }
  } else if (weather === 'snow') {
    g.fillStyle = air === 'water' ? 'rgba(255,255,255,.55)' : '#ffffff'
    for (let i = 0; i < n; i++) {
      const [px, py] = at(), r = roll()
      dot(px, py, (air === 'water' ? 1 : 1.6) + r * 2.6, 0.55 + r * 0.45)
    }
  } else if (weather === 'petals' || weather === 'leaves') {
    const leaf = weather === 'leaves'
    for (let i = 0; i < n; i++) {
      const [px, py] = at()
      const s = (leaf ? 6.5 : 4.6) + roll() * (leaf ? 5 : 3)
      g.save()
      g.translate(px, py)
      g.rotate(roll() * 6.28)
      g.scale(1, 0.35 + 0.65 * roll())
      g.fillStyle = (leaf ? LEAF : PETAL)[Math.floor(roll() * (leaf ? 4 : 3))]
      g.beginPath()
      g.moveTo(-s, 0)
      g.quadraticCurveTo(0, -s * 0.9, s, 0)
      g.quadraticCurveTo(0, s * 0.9, -s, 0)
      g.fill()
      g.restore()
    }
  } else if (weather === 'fireflies') {
    g.fillStyle = air === 'water' ? '#a5f2e6' : air === 'space' ? '#ffe9b8' : '#ffe27a'
    for (let i = 0; i < n; i++) {
      const px = x + roll() * w, py = y + h * (0.45 + roll() * 0.5), on = roll()
      dot(px, py, 9, on * 0.22)
      dot(px, py, 2.3, on)
    }
  } else if (weather === 'meteors') {
    g.strokeStyle = '#fff6d8'
    for (let m = 0; m < n; m++) {
      const px = x + w * (0.08 + m * 0.3 + roll() * 0.18), py = y + h * (0.06 + roll() * 0.22)
      for (let i = 0; i < 4; i++) {
        g.globalAlpha = 1 - i * 0.24
        g.lineWidth = 3.4 - i * 0.8
        g.beginPath()
        g.moveTo(px - i * 15, py - i * 8.5)
        g.lineTo(px - (i + 1) * 15, py - (i + 1) * 8.5)
        g.stroke()
      }
    }
    g.globalAlpha = 1
  } else if (air === 'water') {
    g.strokeStyle = 'rgba(255,255,255,.6)'
    g.lineWidth = 1.6
    for (let i = 0; i < n; i++) {
      const [px, py] = at()
      g.beginPath()
      g.arc(px, py, 2.5 + roll() * 5, 0, 6.29)
      g.stroke()
    }
  } else {
    // Lines of air, each curling at its end.
    g.strokeStyle = o.dark ? 'rgba(255,255,255,.4)' : 'rgba(255,255,255,.8)'
    g.lineWidth = 2.4
    for (let m = 0; m < n / 2; m++) {
      const px = x + roll() * w * 0.85, py = y + h * (0.1 + roll() * 0.66), len = 150 + roll() * 160
      g.globalAlpha = 0.5 + roll() * 0.5
      g.beginPath()
      for (let i = 0; i <= 26; i++) {
        const q = i / 26, curl = Math.max(0, q - 0.72) / 0.28
        const cx = px + Math.min(q, 0.72) * len + Math.sin(curl * 5.4) * 17, cy = py + Math.sin(q * 5) * 7 - (1 - Math.cos(curl * 5.4)) * 13
        if (i) g.lineTo(cx, cy)
        else g.moveTo(cx, cy)
      }
      g.stroke()
    }
    g.globalAlpha = 1
  }
  g.restore()
}
