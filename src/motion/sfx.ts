// Short sounds made with WebAudio: nothing to download. Quiet on purpose, and never before the first tap
// (browsers block it, and it would be rude). Plucks use the pentatonic scale, like a small guzheng.
import { getPlayPrefs } from './prefs'

type Ctor = typeof AudioContext
let ctx: AudioContext | null = null
let out: GainNode | null = null
let noise: AudioBuffer | null = null

function audio(): AudioContext | null {
  if (!getPlayPrefs().sound || typeof window === 'undefined' || document.hidden) return null
  if (navigator.userActivation && !navigator.userActivation.hasBeenActive) return null
  if (!ctx) {
    const AC = window.AudioContext ?? (window as unknown as { webkitAudioContext?: Ctor }).webkitAudioContext
    if (!AC) return null
    try {
      ctx = new AC()
    } catch {
      return null
    }
    out = ctx.createGain()
    out.gain.value = 0.16
    out.connect(ctx.destination)
  }
  if (ctx.state !== 'running') void ctx.resume().catch(() => {})
  return ctx
}

/** One plucked string: bright attack, quick decay. */
function pluck(freq: number, at: number, level = 1, len = 0.32) {
  if (!ctx || !out) return
  const t = ctx.currentTime + at
  const g = ctx.createGain()
  g.gain.setValueAtTime(0, t)
  g.gain.linearRampToValueAtTime(level, t + 0.006)
  g.gain.exponentialRampToValueAtTime(0.001, t + len)
  g.connect(out)
  for (const [mul, vol, type] of [[1, 1, 'triangle'], [2, 0.28, 'sine']] as const) {
    const o = ctx.createOscillator()
    const v = ctx.createGain()
    o.type = type
    o.frequency.value = freq * mul
    v.gain.value = vol
    o.connect(v).connect(g)
    o.start(t)
    o.stop(t + len + 0.02)
  }
}

/** Filtered noise: paper, or the body of a thump. */
function brush(at: number, len: number, freq: number, level: number) {
  if (!ctx || !out) return
  if (!noise) {
    noise = ctx.createBuffer(1, Math.ceil(ctx.sampleRate * 0.25), ctx.sampleRate)
    const d = noise.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
  }
  const t = ctx.currentTime + at
  const src = ctx.createBufferSource()
  const f = ctx.createBiquadFilter()
  const g = ctx.createGain()
  src.buffer = noise
  f.type = 'bandpass'
  f.frequency.value = freq
  f.Q.value = 0.8
  g.gain.setValueAtTime(level, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + len)
  src.connect(f).connect(g).connect(out)
  src.start(t)
  src.stop(t + len)
}

function thump(at: number, from: number, to: number, len: number, level: number, type: OscillatorType = 'sine') {
  if (!ctx || !out) return
  const t = ctx.currentTime + at
  const o = ctx.createOscillator()
  const g = ctx.createGain()
  o.type = type
  o.frequency.setValueAtTime(from, t)
  o.frequency.exponentialRampToValueAtTime(to, t + len)
  g.gain.setValueAtTime(level, t)
  g.gain.exponentialRampToValueAtTime(0.001, t + len)
  o.connect(g).connect(out)
  o.start(t)
  o.stop(t + len + 0.02)
}

const play = (make: () => void) => () => {
  if (audio()) make()
}

export const sfx = {
  /** A card turns or flies off. */
  paper: play(() => brush(0, 0.09, 2600, 0.35)),
  /** Right answer. `streak` (1, 2, 3 …) climbs the scale, up to an octave. */
  right: (streak = 1) => {
    if (!audio()) return
    const scale = [587.33, 659.25, 739.99, 880, 987.77]
    const i = Math.min(scale.length - 1, Math.max(0, streak - 1))
    pluck(scale[i], 0, 0.8)
    pluck(scale[i] * 1.5, 0.08, 0.7, 0.4)
  },
  /** Wrong answer: one soft wooden knock, never a buzzer. */
  wrong: play(() => {
    thump(0, 210, 130, 0.14, 0.9)
    brush(0, 0.04, 700, 0.4)
  }),
  /** The seal lands. */
  stamp: play(() => {
    thump(0, 150, 52, 0.18, 1.5)
    brush(0, 0.05, 420, 0.9)
  }),
  /** Something is finished: three rising notes. */
  finish: play(() => {
    pluck(587.33, 0, 0.7)
    pluck(739.99, 0.1, 0.7)
    pluck(880, 0.2, 0.7)
    pluck(1174.66, 0.32, 0.6, 0.7)
  }),
  // Mực: rubbery, small, never sharp.
  /** Picked up. */
  squeak: play(() => thump(0, 420, 980, 0.12, 0.35, 'triangle')),
  /** Bounces. */
  boing: play(() => thump(0, 170, 340, 0.13, 0.7, 'triangle')),
  /** Flat against something. */
  splat: play(() => {
    thump(0, 190, 60, 0.13, 1.1)
    brush(0, 0.12, 900, 0.9)
    brush(0.05, 0.1, 380, 0.7)
  }),
  /** Ink leaves. */
  squirt: play(() => {
    brush(0, 0.16, 1700, 0.7)
    thump(0, 620, 180, 0.16, 0.3, 'triangle')
  }),
  yawn: play(() => {
    thump(0, 300, 430, 0.24, 0.16, 'triangle')
    thump(0.22, 430, 190, 0.5, 0.16, 'triangle')
  }),
}
