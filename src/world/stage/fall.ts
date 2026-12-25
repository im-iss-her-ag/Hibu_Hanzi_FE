// What comes down (or drifts by): one canvas over the whole stage. Stops when the tab is hidden or nothing falls.
import type { Sky, Weather } from '../types'

interface Bit { x: number; y: number; v: number; r: number; a: number; t: number; hue: number }
export interface Fall { set: (weather: Weather, sky: Sky, wind: number) => void; stop: () => void; resize: () => void }
type Air = 'land' | 'water' | 'sky' | 'space'

const AMOUNT: Partial<Record<Weather, number>> = { drizzle: 90, rain: 150, storm: 210, snow: 110, petals: 44, leaves: 34, wind: 16, fireflies: 42, meteors: 3 }
const PETAL = ['#f7b9c4', '#f2d3d8', '#fbe6e4']
const LEAF = ['#d99a3d', '#c96f34', '#a9793b', '#e0b65a']

/** `floor` = y, in px, from which drops splash. */
export function makeFall(canvas: HTMLCanvasElement, air: Air, floor: () => number): Fall {
  const g = canvas.getContext('2d')!
  let w = 0, h = 0, raf = 0, last = 0
  let weather: Weather = 'clear', sky: Sky = 'day', wind = 0.4
  let bits: Bit[] = []
  const rings: { x: number; y: number; t: number }[] = []
  const dark = () => sky === 'night' || sky === 'dusk'
  const born = (top: boolean): Bit => ({ x: Math.random() * (w + 160) - 80, y: top ? -20 - Math.random() * 60 : Math.random() * h, v: 0.7 + Math.random() * 0.6, r: Math.random(), a: Math.random() * 6.28, t: Math.random() * 6, hue: Math.floor(Math.random() * 12) })

  const wet = () => weather === 'rain' || weather === 'storm' || weather === 'drizzle'
  function frame(now: number) {
    raf = requestAnimationFrame(frame)
    const dt = Math.max(0, Math.min(0.05, (now - last) / 1000))
    last = now
    g.clearRect(0, 0, w, h)
    if (wet()) air === 'water' ? ripple(dt) : rain(dt)
    else if (weather === 'snow') snow(dt)
    else if (weather === 'petals' || weather === 'leaves') flutter(dt)
    else if (weather === 'fireflies') glow(dt)
    else if (weather === 'meteors') meteors(dt)
    else if (weather === 'wind') gusts(dt)
  }

  function rain(dt: number) {
    const fine = weather === 'drizzle'
    const slant = wind * (fine ? 60 : 130)
    const speed = fine ? 520 : 1150
    g.strokeStyle = dark() ? 'rgba(214,228,255,.42)' : 'rgba(74,96,128,.42)'
    g.lineWidth = fine ? 1 : 1.6
    g.lineCap = 'round'
    g.beginPath()
    for (const b of bits) {
      b.y += speed * b.v * dt
      b.x += slant * b.v * dt
      const len = (fine ? 9 : 20) * b.v
      const end = floor() + b.r * (h - floor())
      if (b.y > end) {
        if (!fine && rings.length < 60) rings.push({ x: b.x, y: end, t: 0 })
        Object.assign(b, born(true))
        b.x -= slant * 0.5
      }
      g.moveTo(b.x, b.y)
      g.lineTo(b.x - (slant / speed) * len, b.y - len)
    }
    g.stroke()
    drops(dt)
  }
  function drops(dt: number, speed = 3.2) {
    for (let i = rings.length - 1; i >= 0; i--) {
      const r = rings[i]
      r.t += dt * speed
      if (r.t >= 1) { rings.splice(i, 1); continue }
      g.globalAlpha = (1 - r.t) * 0.7
      g.beginPath()
      g.ellipse(r.x, r.y, 2 + r.t * 9, 1 + r.t * 3, 0, 0, 6.29)
      g.stroke()
    }
    g.globalAlpha = 1
  }
  /** Seen from below: rain only draws rings on the light surface. */
  function ripple(dt: number) {
    g.strokeStyle = 'rgba(255,255,255,.75)'
    g.lineWidth = 1.6
    if (Math.random() < dt * (weather === 'drizzle' ? 10 : 34) && rings.length < 60) rings.push({ x: Math.random() * w, y: 6 + Math.random() * h * 0.09, t: 0 })
    drops(dt, 1.6)
  }
  function snow(dt: number) {
    g.fillStyle = air === 'water' ? 'rgba(255,255,255,.55)' : '#ffffff'
    const speed = air === 'water' ? 16 : 46
    for (const b of bits) {
      b.t += dt
      b.y += speed * b.v * dt
      b.x += (Math.sin(b.t + b.a) * 16 + wind * 34) * dt
      if (b.y > h + 8 || b.x > w + 90) Object.assign(b, born(true))
      g.globalAlpha = 0.55 + b.r * 0.45
      g.beginPath()
      g.arc(b.x, b.y, (air === 'water' ? 1 : 1.6) + b.r * 2.6, 0, 6.29)
      g.fill()
    }
    g.globalAlpha = 1
  }
  function flutter(dt: number) {
    const leaf = weather === 'leaves'
    for (const b of bits) {
      b.t += dt * (1.2 + b.v)
      b.y += (leaf ? 74 : 52) * b.v * dt
      b.x += (Math.sin(b.t) * 46 + wind * 62) * dt
      b.a += dt * (0.8 + b.r * 1.6)
      if (b.y > h + 14 || b.x > w + 90) Object.assign(b, born(true))
      const s = (leaf ? 6.5 : 4.6) + b.r * (leaf ? 5 : 3)
      g.save()
      g.translate(b.x, b.y)
      g.rotate(b.a)
      g.scale(1, 0.35 + 0.65 * Math.abs(Math.cos(b.t)))
      g.fillStyle = (leaf ? LEAF : PETAL)[b.hue % (leaf ? 4 : 3)]
      g.beginPath()
      g.moveTo(-s, 0)
      g.quadraticCurveTo(0, -s * 0.9, s, 0)
      g.quadraticCurveTo(0, s * 0.9, -s, 0)
      g.fill()
      g.restore()
    }
  }
  function glow(dt: number) {
    for (const b of bits) {
      b.t += dt
      b.a += (Math.random() - 0.5) * dt * 4
      b.x += Math.cos(b.a) * 22 * dt + wind * 6 * dt
      b.y += Math.sin(b.a) * 16 * dt
      if (b.x < -20 || b.x > w + 20 || b.y < h * 0.3 || b.y > h) { b.x = Math.random() * w; b.y = h * (0.45 + Math.random() * 0.5) }
      const on = Math.max(0, Math.sin(b.t * (0.9 + b.r) + b.hue))
      g.fillStyle = air === 'water' ? '#a5f2e6' : air === 'space' ? '#ffe9b8' : '#ffe27a'
      g.globalAlpha = on * 0.22
      g.beginPath(); g.arc(b.x, b.y, 9, 0, 6.29); g.fill()
      g.globalAlpha = on
      g.beginPath(); g.arc(b.x, b.y, 2.3, 0, 6.29); g.fill()
    }
    g.globalAlpha = 1
  }
  function meteors(dt: number) {
    g.lineCap = 'round'
    for (const b of bits) {
      b.t -= dt
      if (b.t > 0) continue
      const p = -b.t / 0.9
      if (p >= 1) { Object.assign(b, born(false)); b.t = 0.6 + Math.random() * 4; b.x = Math.random() * w; b.y = Math.random() * h * 0.28; continue }
      const x = b.x + p * w * 0.3, y = b.y + p * h * 0.17
      g.strokeStyle = '#fff6d8'
      for (let i = 0; i < 4; i++) {
        g.globalAlpha = Math.sin(p * 3.14) * (1 - i * 0.24)
        g.lineWidth = 3.4 - i * 0.8
        g.beginPath(); g.moveTo(x - i * 15, y - i * 8.5); g.lineTo(x - (i + 1) * 15, y - (i + 1) * 8.5); g.stroke()
      }
    }
    g.globalAlpha = 1
  }
  function gusts(dt: number) {
    if (air === 'water') {
      g.strokeStyle = 'rgba(255,255,255,.6)'
      g.lineWidth = 1.6
      for (const b of bits) {
        b.x += 190 * b.v * dt
        b.y -= 14 * b.v * dt
        if (b.x > w + 20) { Object.assign(b, born(false)); b.x = -20 }
        g.beginPath(); g.arc(b.x, b.y, 2.5 + b.r * 5, 0, 6.29); g.stroke()
      }
      return
    }
    // A line of air that curls at its end, drawn and gone.
    g.strokeStyle = dark() ? 'rgba(255,255,255,.4)' : 'rgba(255,255,255,.8)'
    g.lineWidth = 2.4
    g.lineCap = 'round'
    for (const b of bits) {
      b.t += dt * 0.75
      const p = b.t % 3
      if (p > 1.5) { if (p > 2.96) { b.x = Math.random() * w * 0.8; b.y = h * (0.1 + Math.random() * 0.66); b.t = 0 } continue }
      const n = 26, from = Math.max(0, p - 0.55) * n, to = Math.min(1, p) * n, len = 150 + b.r * 160
      g.globalAlpha = Math.min(1, (1.5 - p) * 2.4)
      g.beginPath()
      for (let i = Math.floor(from); i <= to; i++) {
        const q = i / n
        const curl = Math.max(0, q - 0.72) / 0.28
        const x = b.x + Math.min(q, 0.72) * len + Math.sin(curl * 5.4) * 17, y = b.y + Math.sin(q * 5) * 7 - (1 - Math.cos(curl * 5.4)) * 13
        i === Math.floor(from) ? g.moveTo(x, y) : g.lineTo(x, y)
      }
      g.stroke()
    }
    g.globalAlpha = 1
  }

  const run = () => {
    const on = !!AMOUNT[weather] && !document.hidden
    if (on && !raf) { last = performance.now(); raf = requestAnimationFrame(frame) }
    if (!on && raf) { cancelAnimationFrame(raf); raf = 0 }
    if (!AMOUNT[weather]) g.clearRect(0, 0, w, h)
  }
  const resize = () => {
    const r = canvas.getBoundingClientRect()
    const k = Math.min(1.5, window.devicePixelRatio || 1)
    w = r.width; h = r.height
    canvas.width = Math.round(w * k); canvas.height = Math.round(h * k)
    g.setTransform(k, 0, 0, k, 0, 0)
  }
  resize()
  document.addEventListener('visibilitychange', run)
  return {
    set(next, s, blow) {
      sky = s
      wind = blow
      if (next !== weather || !bits.length) {
        weather = next
        rings.length = 0
        // A phone is narrower: as thick to look at, with fewer of them.
        const n = Math.round((AMOUNT[next] ?? 0) * (next === 'meteors' ? 1 : Math.min(1.25, Math.max(0.45, w / 1200))))
        bits = Array.from({ length: n }, () => born(false))
      }
      run()
    },
    resize,
    stop() {
      document.removeEventListener('visibilitychange', run)
      cancelAnimationFrame(raf)
      raf = 0
    },
  }
}
