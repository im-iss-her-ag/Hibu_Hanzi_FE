// What Mực leaves behind: jets, stains on the walls, bubbles, and ink on your screen when he has had enough.
// Decoration on the shared effects layer: never takes a tap, cleans up after itself, off under "reduce motion".
import { cleanUp, getLayer, skip } from '../../motion/fx'
import type { Side } from './motion'

const INK = 'var(--muc-ink)'

/** Ink lands on the page behind him; only `inkTheScreen` is in front of everything. */
let wall: HTMLDivElement | null = null
function behind(): HTMLDivElement {
  if (!wall) {
    wall = document.createElement('div')
    wall.className = 'fx-layer ink-layer'
    wall.setAttribute('aria-hidden', 'true')
  }
  if (!wall.isConnected) document.body.append(wall)
  return wall
}
const rnd = (a: number, b: number) => a + Math.random() * (b - a)

function drop(x: number, y: number, size: number, frames: (at: (tx: number, ty: number, s: number) => string) => Keyframe[], timing: KeyframeAnimationOptions) {
  const d = document.createElement('span')
  d.className = 'ink-drop'
  d.style.cssText = `width:${size}px;height:${size}px;background:${INK}`
  behind().append(d)
  const at = (tx: number, ty: number, s: number) => `translate(${x - size / 2 + tx}px, ${y - size / 2 + ty}px) scale(${s})`
  cleanUp(d, d.animate(frames(at), { fill: 'both', ...timing }))
}

/** A jet of ink from a point. `angle` in degrees, 0 = right, 90 = down. */
export function squirt(x: number, y: number, angle: number, power = 1): void {
  if (skip()) return
  const rad = (angle * Math.PI) / 180
  // The cloud: a few fat puffs that swell and thin out where they are.
  for (let i = 0; i < 5; i++) {
    const far = (14 + i * 15) * power
    const off = rnd(-7, 7) * (1 + i * 0.4)
    const dx = Math.cos(rad) * far - Math.sin(rad) * off
    const dy = Math.sin(rad) * far + Math.cos(rad) * off
    drop(x, y, (18 + i * 4) * power, (at) => [
      { transform: at(0, 0, 0.3), opacity: 0.95 },
      { transform: at(dx, dy, 1), opacity: 0.85, offset: 0.3 },
      { transform: at(dx * 1.15, dy * 1.15 - 6, 1.7), opacity: 0 },
    ], { duration: 520 + i * 70, easing: 'cubic-bezier(.1,.8,.3,1)' })
  }
  for (let i = 0; i < 8; i++) {
    const a = rad + rnd(-0.5, 0.5)
    const far = rnd(70, 150) * power
    const dx = Math.cos(a) * far
    const dy = Math.sin(a) * far
    drop(x, y, rnd(4, 9), (at) => [
      { transform: at(0, 0, 0.6), opacity: 1 },
      { transform: at(dx * 0.8, dy * 0.8, 1), opacity: 1, offset: 0.5 },
      { transform: at(dx, dy + 46, 0.5), opacity: 0 },
    ], { duration: rnd(420, 680), easing: 'cubic-bezier(.1,.8,.3,1)' })
  }
}

/** Gone in smoke, or out of it: fat puffs rolling outwards from a point. Solid to the end, so that they read as one cloud of ink. */
export function puff(x: number, y: number, size: number): void {
  if (skip()) return
  for (let i = 0; i < 11; i++) {
    const a = (i / 10) * Math.PI * 2 + rnd(-0.25, 0.25)
    const far = i ? size * rnd(0.24, 0.5) : 0
    const dx = Math.cos(a) * far
    const dy = Math.sin(a) * far
    drop(x, y, size * (i ? rnd(0.28, 0.5) : 0.7), (at) => [
      { transform: at(0, 0, 0.5) },
      { transform: at(dx * 0.8, dy * 0.8, 1.15), offset: 0.3, easing: 'ease-in' },
      { transform: at(dx * 1.2, dy * 1.2 - 10, 0) },
    ], { duration: rnd(300, 560), easing: 'cubic-bezier(.1,.8,.3,1)' })
  }
}

/** A bubble in his wake. */
export function bubble(x: number, y: number): void {
  if (skip()) return
  const dx = rnd(-10, 10)
  drop(x, y, rnd(5, 12), (at) => [
    { transform: at(0, 0, 0.5), opacity: 0.55 },
    { transform: at(dx, -14, 1), opacity: 0.35, offset: 0.5 },
    { transform: at(dx * 1.4, -30, 0.2), opacity: 0 },
  ], { duration: rnd(420, 640), easing: 'ease-out' })
}

const NS = 'http://www.w3.org/2000/svg'
const node = (name: string, attrs: Record<string, string | number>) => {
  const n = document.createElementNS(NS, name)
  for (const [k, v] of Object.entries(attrs)) n.setAttribute(k, String(v))
  return n
}

/** A round, wobbly blot around 0,0 with a few arms: smooth curves through alternating radii. */
function blot(r: number, arms: number): string {
  const n = arms * 2
  const pts = Array.from({ length: n }, (_, i) => {
    const a = (i / n) * Math.PI * 2 + rnd(-0.12, 0.12)
    const len = r * (i % 2 ? rnd(0.62, 0.74) : rnd(0.86, 1.12))
    return [Math.cos(a) * len, Math.sin(a) * len]
  })
  const mid = (a: number[], b: number[]) => `${((a[0] + b[0]) / 2).toFixed(1)} ${((a[1] + b[1]) / 2).toFixed(1)}`
  let d = `M${mid(pts[n - 1], pts[0])}`
  pts.forEach((p, i) => (d += `Q${p[0].toFixed(1)} ${p[1].toFixed(1)} ${mid(p, pts[(i + 1) % n])}`))
  return `${d}Z`
}

function stain(host: HTMLElement, x: number, y: number, r: number, drips: number[], className = 'ink-stain'): { svg: SVGSVGElement; body: Element } {
  const svg = node('svg', { width: r * 4, height: r * 4, viewBox: `${-r * 2} ${-r * 2} ${r * 4} ${r * 4}` }) as SVGSVGElement
  svg.classList.add(className)
  svg.style.cssText = `left:${x - r * 2}px;top:${y - r * 2}px`
  const body = node('g', {})
  body.append(node('path', { d: blot(r, 7) }))
  for (let i = 0; i < 5; i++) {
    const a = rnd(0, Math.PI * 2)
    const far = r * rnd(1.15, 1.6)
    body.append(node('circle', { cx: Math.cos(a) * far, cy: Math.sin(a) * far, r: r * rnd(0.06, 0.15) }))
  }
  for (const at of drips) {
    const w = r * rnd(0.13, 0.2)
    const drip = node('rect', { x: at * r - w / 2, y: 0, width: w, height: r * rnd(1.2, 1.75), rx: w / 2, class: 'ink-drip' })
    body.append(drip)
  }
  svg.append(body)
  host.append(svg)
  return { svg, body }
}

const MAX_STAINS = 8

/** Where he hit something. Drips run down, so the ones on the floor have none. */
export function splat(x: number, y: number, side: Side, size: number): void {
  if (skip()) return
  const old = behind().querySelectorAll('.ink-stain')
  if (old.length >= MAX_STAINS) old[0].remove()
  const { svg, body } = stain(behind(), x, y, size * 0.46, side === 'floor' ? [] : [-0.35, 0.1, 0.5])
  if (side === 'floor') svg.style.transform = 'scaleY(.32)'
  body.animate([{ transform: 'scale(.2)' }, { transform: 'scale(1.12)' }, { transform: 'scale(1)' }], { duration: 220, easing: 'ease-out' })
  svg.querySelectorAll('.ink-drip').forEach((d, i) => d.animate([{ transform: 'scaleY(.1)' }, { transform: 'scaleY(1)' }], { duration: 1300 + i * 260, delay: 90 * i, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'backwards' }))
  cleanUp(svg, svg.animate([{ opacity: 0.92 }, { opacity: 0.92, offset: 0.55 }, { opacity: 0 }], { duration: 2600, fill: 'forwards' }))
}

/** Fed up: ink on the glass, in front of the page, gone in a second and a half. Taps go through it. */
export function inkTheScreen(): void {
  if (skip()) return
  const w = window.innerWidth
  const h = window.innerHeight
  const r = Math.min(w, h) * 0.3
  const spots: [number, number, number][] = [[0.52, 0.42, 1], [0.2, 0.24, 0.42], [0.8, 0.66, 0.5], [0.26, 0.72, 0.32]]
  spots.forEach(([px, py, k], i) => {
    const { svg, body } = stain(getLayer(), w * px, h * py, r * k, [-0.4, 0.05, 0.45], 'ink-glass')
    body.animate([{ transform: 'scale(0)' }, { transform: 'scale(1.1)' }, { transform: 'scale(1)' }], { duration: 200, delay: i * 45, easing: 'ease-out', fill: 'backwards' })
    svg.querySelectorAll('.ink-drip').forEach((d) => d.animate([{ transform: 'scaleY(.1)' }, { transform: 'scaleY(1)' }], { duration: 1200, easing: 'ease-out' }))
    cleanUp(svg, svg.animate([{ opacity: 1, transform: 'none' }, { opacity: 1, transform: 'translateY(8px)', offset: 0.5 }, { opacity: 0, transform: 'translateY(60px)' }], { duration: 1450, delay: i * 45, easing: 'ease-in', fill: 'both' }))
  })
}
