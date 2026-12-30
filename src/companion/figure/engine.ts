// The squid drawn into one <g>. Frames run only while an action plays; at rest there are none
// (breathing and blinking are CSS, see figure.css).
import type { Act, Drive, Mood, Outfit, Pose } from '../types'
import { arm, BODY, EYE, HAT, LEGS, LONG, SCARF, SCARF_END, type Limb } from './shape'

const NS = 'http://www.w3.org/2000/svg'
/** The sway terms of the curves are frozen at this time, so rest is one still drawing. */
const PHASE = 11.9
/** Sitting, the whole body drops by this much, to put its bottom on the edge. */
export const SIT = 15
/** Drawing units from the top of his head to y = 0. */
export const tallness = (pose: Pose) => (pose === 'sit' ? 124 - SIT : 124)
/** How fast the root, the bend and the tip of a tentacle reach their pose: the tip comes last. */
const FOLLOW = [22, 30, 17]
/** Seconds each action holds its pose; the spring may settle a little after. */
const LASTS: Record<Act, number> = { hop: 0.6, cheer: 1.15, nod: 0.62, oops: 1.2, wave: 1.35, stir: 1, land: 0.3 }

export interface State {
  pose: Pose
  outfit: Outfit
  mood: Mood
  size: number
  look?: { x: number; y: number }
}

let count = 0
/** The tip goes all the way, the bend a third of it. */
const sweep = (p: Limb, x: number, y: number) => {
  p[1][0] += x / 3
  p[1][1] += y / 3
  p[2][0] += x
  p[2][1] += y
}
const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches

function el<K extends keyof SVGElementTagNameMap>(parent: Element, tag: K, at: Record<string, string> = {}): SVGElementTagNameMap[K] {
  const e = document.createElementNS(NS, tag)
  for (const k in at) e.setAttribute(k, at[k])
  return parent.appendChild(e)
}

export class Squid {
  private root: SVGGElement
  private legs: SVGPathElement[]
  private cut: SVGGElement
  private scarfEnd: SVGGElement
  private hat: SVGGElement
  private face: SVGGElement
  private lookG: SVGGElement
  private eyes: SVGGElement[]
  private svg: SVGSVGElement
  private seen: IntersectionObserver

  private state: State = { pose: 'stand', outfit: 'scarf', mood: 'idle', size: 92 }
  private limbs: Limb[] = []
  private drawn: string[] = []
  private what: Act | null = null
  private at = 0
  private launched = 0
  private jy = 0
  private vy = 0
  private q = 0
  private vq = 0
  private frame = 0
  private driven: Drive | null = null
  private last = 0
  private visible = true
  private actEye: Mood | null = null
  private shownEye = ''
  private dressed: Outfit | null = null
  private eyeTimer = 0
  private stirTimer = 0

  constructor(host: SVGGElement) {
    this.svg = host.ownerSVGElement!
    const n = ++count
    this.root = el(host, 'g')
    const ink = el(this.root, 'g', { class: 'mf-ink' })
    this.legs = Array.from({ length: 7 }, () => el(ink, 'path'))
    el(ink, 'path', { d: BODY })
    const clip = el(this.root, 'clipPath', { id: `mf-clip-${n}` })
    el(clip, 'path', { d: BODY, transform: 'translate(0 -66) scale(1.022 1.012) translate(0 66)' })
    this.cut = el(this.root, 'g', { 'clip-path': `url(#mf-clip-${n})` })
    this.scarfEnd = el(this.root, 'g')
    this.scarfEnd.innerHTML = SCARF_END
    this.hat = el(this.root, 'g')
    this.face = el(this.root, 'g', { class: 'mf-face' })
    // Two squids on one page do not blink together.
    this.face.style.setProperty('--mf-delay', `${-(n % 5) * 0.9}s`)
    this.lookG = el(this.face, 'g', { class: 'mf-look' })
    this.eyes = [el(this.lookG, 'g'), el(this.lookG, 'g')]

    this.seen = new IntersectionObserver(([e]) => {
      this.visible = e.isIntersecting
      this.svg.toggleAttribute('data-off', !this.visible)
      if (!this.visible) this.rest()
    })
    this.seen.observe(this.svg)
    document.addEventListener('visibilitychange', this.onHide)
    this.scheduleStir()
  }

  destroy() {
    cancelAnimationFrame(this.frame)
    clearTimeout(this.eyeTimer)
    clearTimeout(this.stirTimer)
    this.seen.disconnect()
    document.removeEventListener('visibilitychange', this.onHide)
    this.root.remove()
  }

  set(next: State) {
    const posed = next.pose !== this.state.pose || !this.limbs.length
    this.state = next
    if (next.outfit !== this.dressed) {
      this.dressed = next.outfit
      const hat = next.outfit === 'scarf' ? null : HAT[next.outfit]
      this.cut.innerHTML = SCARF + (hat?.cut ?? '')
      this.hat.innerHTML = hat?.over ?? ''
    }
    // Small squids get bigger eyes, or the two dots vanish (38px: about 3px across).
    const px = next.size / tallness(next.pose)
    const grow = Math.min(1.7, Math.max(1, 1.45 / (2.8 * px)))
    this.eyes.forEach((e, i) => e.setAttribute('transform', `translate(${i ? 11.4 : -10.6} ${i ? -62.7 : -62}) scale(${grow.toFixed(2)})`))
    this.showEyes()
    if (posed) this.limbs = this.target()
    this.draw()
  }

  act(what: Act) {
    clearTimeout(this.eyeTimer)
    if (calm() || document.hidden || !this.visible) {
      // No movement: only the eyes answer, for a moment.
      this.actEye = what === 'oops' ? 'oops' : what === 'hop' || what === 'cheer' || what === 'wave' ? 'happy' : null
      this.showEyes()
      this.eyeTimer = window.setTimeout(() => ((this.actEye = null), this.showEyes()), 900)
      return
    }
    // Asked again while still crouching: let him take off.
    if (what === this.what && this.at < 0.1) return
    this.what = what
    this.at = 0
    this.launched = 0
    if (what === 'hop' || what === 'cheer') this.vq = Math.min(this.vq + 3.4, 4)
    if (what === 'land') this.vq = 5
    if (!this.frame) {
      this.last = performance.now()
      this.frame = requestAnimationFrame(this.run)
    }
  }

  /** One frame of being carried or thrown: the caller moves him, this bends him. */
  drive(now: Drive, dt: number) {
    cancelAnimationFrame(this.frame)
    this.frame = 0
    this.what = null
    this.jy = this.vy = 0
    this.driven = now
    this.q = now.q
    this.actEye = now.eye
    this.follow(this.target(), dt)
    this.showEyes()
    this.draw()
  }

  private onHide = () => {
    if (document.hidden) this.rest()
  }

  private scheduleStir() {
    clearTimeout(this.stirTimer)
    this.stirTimer = window.setTimeout(() => {
      if (!this.what && !this.driven && this.visible && !document.hidden && !calm()) this.act('stir')
      this.scheduleStir()
    }, 10000 + Math.random() * 8000)
  }

  /** Back to the still drawing at once. */
  private rest() {
    cancelAnimationFrame(this.frame)
    this.frame = 0
    this.what = null
    this.actEye = null
    this.jy = this.vy = this.q = this.vq = this.at = 0
    this.limbs = this.target()
    this.showEyes()
    this.draw()
  }

  private run = (ms: number) => {
    const dt = Math.min(0.033, Math.max(0, (ms - this.last) / 1000))
    this.last = ms
    this.at += dt
    const { what, at } = this

    // Take off after the crouch; a cheer adds a second, smaller jump.
    const jump = what === 'hop' ? [[0.09, -300]] : what === 'cheer' ? [[0.1, -330], [0.66, -200]] : []
    const next = jump[this.launched]
    if (next && at >= next[0]) {
      this.launched++
      if (this.jy === 0) {
        this.vy = next[1]
        this.vq = Math.max(this.vq - 4, -4)
      }
    }
    if (this.vy || this.jy < 0) {
      this.vy += 1300 * dt
      this.jy += this.vy * dt
      if (this.jy >= 0) {
        this.jy = this.vy = 0
        this.vq += 5
      }
    }
    // Where the spring wants to be: a nod is two dips, "oops" holds him small and then nods once.
    let aim = 0
    if (what === 'nod' && at < 0.6) aim = 0.16 * Math.sin((at / 0.3) * Math.PI) ** 2
    if (what === 'oops') aim = at < 0.55 ? 0.15 : at > 0.68 && at < 1 ? 0.13 * Math.sin(((at - 0.68) / 0.32) * Math.PI) : 0
    this.vq += (-190 * (this.q - aim) - 13 * this.vq) * dt
    this.q = Math.max(-0.3, Math.min(0.42, this.q + this.vq * dt))

    const off = this.follow(this.target(), dt)

    this.actEye = !what ? null : what === 'oops' ? (at < 0.65 ? 'oops' : 'happy') : what === 'nod' || what === 'stir' ? null : 'happy'
    this.showEyes()

    const still = what && at > LASTS[what] && !this.jy && !this.vy && Math.abs(this.q) < 0.004 && Math.abs(this.vq) < 0.05 && off < 0.2
    if (still || at > 3) return this.rest()
    this.draw()
    this.frame = requestAnimationFrame(this.run)
  }

  /** Tentacles ease toward their pose, so an action can cut into another without a jump. Returns how far off they are. */
  private follow(goal: Limb[], dt: number): number {
    const ease = FOLLOW.map((rate) => 1 - Math.exp(-rate * dt))
    let off = 0
    this.limbs.forEach((limb, i) =>
      limb.forEach((p, j) => {
        for (const k of [0, 1] as const) {
          const d = goal[i][j][k] - p[k]
          off = Math.max(off, Math.abs(d))
          p[k] += d * ease[j]
        }
      }),
    )
    return off
  }

  /** Where the seven tentacles want to be now. */
  private target(): Limb[] {
    const { what, at, driven } = this
    const pose = driven?.legs ?? this.state.pose
    const [tx, ty] = driven?.tip ?? [0, 0]
    const air = Math.min(1, -this.jy / 26)
    const on = what && at < LASTS[what]
    const stir = what === 'stir' && on ? Math.sin((at / LASTS.stir) * Math.PI) : 0
    const limbs: Limb[] = []
    for (let i = 0; i < 5; i++) {
      const k = i - 2
      const x = k * 8.4
      const p = LEGS[pose](x, k, PHASE, i)
      // In the air the short ones hang straight.
      p[2][0] += (x * 1.15 - p[2][0]) * air + Math.sin(at * 14 + i * 1.3) * 4.5 * stir
      p[2][1] += 9 * air - Math.max(0, Math.sin(at * 14 + i * 1.3)) * 4 * stir
      sweep(p, tx, ty)
      limbs.push(p)
    }
    for (const s of [-1, 1]) {
      let p: Limb
      if (what === 'cheer' && at > 0.06 && at < 1.05) p = LONG.up(s, at)
      else if (what === 'wave' && s < 0 && at < 1.2) p = LONG.wave(s, at)
      else if (what === 'oops' && at < 0.6) p = LONG.hug(s)
      else {
        p = LONG[pose](s, PHASE)
        // They trail behind the jump: low on the way up, high on the way down.
        p[2][1] -= Math.max(-12, Math.min(12, this.vy * 0.05))
        if (s > 0 && stir) {
          p[2][0] += Math.sin(at * 11) * 7 * stir
          p[2][1] -= 24 * stir
        }
        sweep(p, tx * 1.5, ty * 1.5)
      }
      limbs.push(p)
    }
    return limbs
  }

  private showEyes() {
    const eye = this.actEye ?? this.state.mood
    if (eye !== this.shownEye) {
      this.shownEye = eye
      this.eyes.forEach((e, i) => (e.innerHTML = eye === 'squint' && i ? `<g transform="scale(-1 1)">${EYE[eye]}</g>` : EYE[eye]))
      this.svg.dataset.eye = eye
    }
    // 3 units at most; "calm" looks down.
    let x = this.state.look?.x ?? 0
    let y = (this.state.look?.y ?? 0) + (eye === 'calm' ? 1 : 0)
    const far = Math.max(1, Math.hypot(x, y))
    x *= 3 / far
    y *= 3 / far
    this.lookG.style.transform = `translate(${x.toFixed(2)}px, ${y.toFixed(2)}px)`
  }

  private draw() {
    this.limbs.forEach((limb, i) => {
      const d = i < 5 ? arm(limb, 5.3, 3.9) : arm(limb, 3.9, 2.7)
      if (d !== this.drawn[i]) this.legs[i].setAttribute('d', (this.drawn[i] = d))
    })
    const { what, at, q, jy } = this
    const shake = what === 'oops' && at < 0.45 ? Math.sin(at * 55) * 2 * (1 - at / 0.45) : 0
    const tilt = what === 'wave' && at < 1.2 ? 4 * Math.min(1, at * 6, (1.2 - at) * 6) : 0
    const sit = this.state.pose === 'sit' ? SIT : 0
    this.root.setAttribute('transform', `translate(${shake.toFixed(1)} ${jy.toFixed(1)}) rotate(${tilt.toFixed(1)}) scale(${(1 + q * 0.75).toFixed(3)} ${(1 - q).toFixed(3)}) translate(0 ${sit})`)
    // The loose end of the scarf flaps with the jump.
    const flap = Math.max(-16, Math.min(22, (this.driven ? this.driven.tip[1] * 0.8 : -this.vy * 0.06) + q * 40))
    this.scarfEnd.setAttribute('transform', `rotate(${flap.toFixed(1)} 28 -44)`)
    this.face.setAttribute('transform', `translate(0 ${(what === 'nod' || what === 'oops' ? Math.max(0, q) * 22 : 0).toFixed(1)})`)
  }
}
