// The land has a sound: WebAudio only, nothing to download, quiet, and never before a tap. A few layers of filtered
// noise (one looped buffer) with small things happening at random on top, so that no loop can be heard.
import { mixOf, voiceOf, type Kind, type Mix, type Spot } from './sound-plan'

const MASTER = 0.12
/** Time constant of a crossfade: settled in about a second and a half. */
const FADE = 0.4
const PENTA = [587.33, 659.25, 739.99, 880, 987.77]

const rand = (a: number, b: number) => a + Math.random() * (b - a)
const note = () => PENTA[Math.floor(Math.random() * PENTA.length)]

const buffers = new WeakMap<BaseAudioContext, AudioBuffer>()
function noise(ctx: BaseAudioContext): AudioBuffer {
  let b = buffers.get(ctx)
  if (!b) {
    b = ctx.createBuffer(1, ctx.sampleRate * 4, ctx.sampleRate)
    const d = b.getChannelData(0)
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1
    buffers.set(ctx, b)
  }
  return b
}

/** One place being heard: its own volume, so that two can cross. */
function scene(ctx: BaseAudioContext, out: AudioNode, mix: Mix) {
  const start = ctx.currentTime
  const bus = ctx.createGain()
  bus.gain.setValueAtTime(0, start)
  bus.gain.setTargetAtTime(1, start, FADE)
  bus.connect(out)
  const sources: AudioScheduledSourceNode[] = []

  const loop = (rate: number) => {
    const s = ctx.createBufferSource()
    s.buffer = noise(ctx)
    s.loop = true
    s.playbackRate.value = rate
    s.start(start, rand(0, 4))
    sources.push(s)
    return s
  }
  const filtered = (type: BiquadFilterType, freq: number, q: number, level: number) => {
    const f = ctx.createBiquadFilter()
    const g = ctx.createGain()
    f.type = type
    f.frequency.value = freq
    f.Q.value = q
    g.gain.value = level
    loop(rand(0.82, 1.18)).connect(f).connect(g).connect(bus)
    return { f, g }
  }

  const beds = mix.beds.map(([type, freq, q, level, depth, every]) => {
    let swell: (at: number, up: boolean) => void
    if (type === 'pad') {
      const g = ctx.createGain()
      g.gain.value = level
      g.connect(bus)
      const pair = ([['sine', 1], ['triangle', 3.006]] as const).map(([wave, mul]) => {
        const o = ctx.createOscillator()
        o.type = wave
        o.frequency.value = freq * 2 * mul
        o.connect(g)
        o.start(start)
        sources.push(o)
        return [o, mul] as const
      })
      swell = (at, up) => {
        const root = freq * 2 * [1, 1.122, 1.335, 1.498][Math.floor(Math.random() * 4)]
        for (const [o, mul] of pair) o.frequency.setTargetAtTime(root * mul, at, 2.5)
        g.gain.setTargetAtTime(level * (up ? 1 : 1 - depth), at, every * 0.35)
      }
    } else {
      const { f, g } = filtered(type, freq, q, level * (1 - depth / 2))
      swell = (at, up) => {
        g.gain.setTargetAtTime(level * (1 - depth * (up ? rand(0, 0.35) : rand(0.6, 1))), at, every * 0.3)
        f.frequency.setTargetAtTime(freq * (1 + depth * rand(-0.12, up ? 0.45 : 0.1)), at, every * 0.4)
      }
    }
    return { swell, every, next: start, up: Math.random() < 0.5 }
  })

  /** A pitched blip, ring or call. */
  const tone = (at: number, freq: number, len: number, level: number, type: OscillatorType = 'sine', to = freq, attack = 0.008) => {
    const o = ctx.createOscillator()
    const g = ctx.createGain()
    o.type = type
    o.frequency.setValueAtTime(freq, at)
    if (to !== freq) o.frequency.exponentialRampToValueAtTime(to, at + len)
    g.gain.setValueAtTime(0, at)
    g.gain.linearRampToValueAtTime(level, at + attack)
    g.gain.exponentialRampToValueAtTime(0.0005, at + len)
    o.connect(g).connect(bus)
    o.start(at)
    o.stop(at + len + 0.02)
    o.onended = () => g.disconnect()
  }
  // Clicks, drops and rustles share two filters, a low and a high one: nothing is made per drop of rain, and a filter
  // never leaps from one end to the other while ringing (that cracks).
  const hands: ReturnType<typeof filtered>[] = []
  const tick = (at: number, freq: number, len: number, level: number, q = 7, to?: number) => {
    const { f, g } = (hands[+(freq > 1800)] ??= filtered('bandpass', freq, q, 0))
    f.frequency.setValueAtTime(freq, at)
    f.Q.setValueAtTime(q, at)
    if (to) f.frequency.exponentialRampToValueAtTime(to, at + len)
    g.gain.setTargetAtTime(level * 6, at, to ? len / 4 : 0.0015)
    g.gain.setTargetAtTime(0, at + (to ? len / 2 : 0.006), len / 3)
  }

  const make: Record<Kind, (at: number, v: number) => void> = {
    chirp: (t, v) => {
      const f = rand(2300, 3800)
      for (let i = 0, n = rand(2, 5) | 0; i < n; i++) tone(t + i * rand(0.09, 0.13), f * rand(0.9, 1.1), 0.07, v, 'sine', f * rand(0.75, 1.45))
    },
    cricket: (t, v) => {
      const f = Math.random() < 0.5 ? 4200 : 4750
      for (let i = 0; i < 3; i++) tone(t + i * 0.052, f, 0.036, v * rand(0.7, 1))
    },
    owl: (t, v) => {
      const f = rand(340, 400)
      for (const [at, len] of [[0, 0.5], [0.85, 0.22], [1.15, 0.6]]) tone(t + at, f, len, v, 'sine', f * 0.9, 0.08)
    },
    rooster: (t, v) => {
      for (const [at, f, to, len] of [[0, 520, 700, 0.13], [0.18, 660, 700, 0.1], [0.32, 900, 1050, 0.18], [0.54, 980, 560, 0.55]]) tone(t + at, f, len, v * 0.6, 'sawtooth', to, 0.03)
    },
    cluck: (t, v) => {
      const n = rand(2, 6) | 0
      for (let i = 0; i < n; i++) tone(t + i * rand(0.17, 0.24), rand(620, 760), i === n - 1 ? 0.16 : 0.07, v, 'triangle', rand(360, 450))
    },
    chop: (t, v) => {
      for (let i = 0, n = rand(4, 9) | 0; i < n; i++) tick(t + i * 0.23, rand(620, 700), 0.05, v)
    },
    clink: (t, v) => {
      const f = rand(2300, 2900)
      tone(t, f, 0.5, v)
      tone(t, f * 1.51, 0.3, v * 0.6)
    },
    bikebell: (t, v) => {
      for (let i = 0; i < 2; i++) {
        tone(t + i * 0.16, 2100, 0.4, v)
        tone(t + i * 0.16, 2790, 0.3, v * 0.6)
      }
    },
    call: (t, v) => {
      const f = rand(380, 520)
      tone(t, f, 0.5, v, 'triangle', f * 1.25, 0.1)
      tone(t + 0.55, f * 1.2, 0.7, v * 0.8, 'triangle', f * 0.8, 0.06)
    },
    coin: (t, v) => {
      for (let i = 0; i < 3; i++) tone(t + i * rand(0.05, 0.09), rand(3200, 4600), 0.14, v)
    },
    type: (t, v) => {
      let at = t
      for (let i = 0, n = rand(5, 17) | 0; i < n; i++) tick((at += rand(0.08, 0.19)), rand(2400, 3400), 0.03, v, 4)
      if (Math.random() < 0.35) tone(at + 0.3, 1760, 0.9, v * 0.35)
    },
    bell: (t, v) => {
      const f = rand(196, 220)
      for (const [mul, level, len] of [[1, 1, 6], [1.006, 0.7, 5], [2.76, 0.35, 3]]) tone(t, f * mul, len, v * level)
    },
    chime: (t, v) => {
      let at = t
      for (let i = 0, n = rand(2, 5) | 0; i < n; i++) tone((at += rand(0.09, 0.4)), note() * 2, 1.3, v * rand(0.5, 1))
    },
    mo: (t, v) => {
      for (let i = 0, n = rand(4, 8) | 0; i < n; i++) tone(t + i * 0.62, 560, 0.09, v * (i ? 0.8 : 1), 'triangle', 470, 0.002)
    },
    drum: (t, v) => {
      for (const [at, level] of [[0, 1], [0.42, 0.55], [0.64, 0.8]]) {
        tone(t + at, 105, 0.7, v * level, 'sine', 52, 0.004)
        tone(t + at, 230, 0.09, v * level * 0.4, 'triangle', 90, 0.002)
      }
    },
    tune: (t, v) => {
      // Strings finding their A: one a little off, sliding in.
      tone(t, 220, 3.2, v, 'sawtooth', 220.6, 0.9)
      tone(t + 0.5, rand(322, 338), 2.8, v * 0.8, 'sawtooth', 330, 0.7)
    },
    scale: (t, v) => {
      const from = rand(0, 3) | 0
      const down = Math.random() < 0.4
      for (let i = 0, n = rand(2, 5) | 0; i < n; i++) tone(t + i * 0.17, PENTA[down ? 4 - i : (from + i) % 5] / 2, 0.45, v, 'triangle')
    },
    roll: (t, v) => {
      for (let i = 0; i < 18; i++) tick(t + i * 0.055, 240, 0.06, v * (0.3 + i / 24), 2)
    },
    clap: (t, v) => {
      tick(t, 1500, 0.03, v, 2)
      tick(t + 0.09, 1900, 0.08, v * 1.3, 2)
    },
    bubble: (t, v) => {
      let at = t
      for (let i = 0, n = rand(1, 5) | 0; i < n; i++) {
        const f = rand(260, 520)
        tone((at += rand(0.07, 0.2)), f, 0.09, v, 'sine', f * 2.4)
      }
    },
    whale: (t, v) => {
      tone(t, 180, 1.8, v, 'sine', 310, 0.5)
      tone(t + 1.6, 310, 2.4, v * 0.8, 'sine', 140, 0.3)
    },
    drip: (t, v) => {
      const f = rand(850, 1500)
      // The cave answers twice.
      for (let i = 0; i < 3; i++) tone(t + i * 0.21, f, 0.11, v * 0.4 ** i, 'sine', f * 1.9, 0.003)
    },
    pick: (t, v) => {
      for (let i = 0; i < 3; i++) {
        tick(t + i * 0.85, 3900, 0.05, v, 12)
        tone(t + i * 0.85, 1870, 0.3, v * 0.5)
      }
    },
    coo: (t, v) => {
      const f = rand(430, 500)
      tone(t, f, 0.3, v, 'triangle', f * 1.12, 0.07)
      tone(t + 0.42, f * 1.1, 0.14, v * 0.7, 'triangle', f, 0.04)
      tone(t + 0.6, f, 0.45, v, 'triangle', f * 0.9, 0.08)
    },
    flap: (t, v) => {
      let at = t
      for (let i = 0; i < 8; i++) tick((at += 0.11 - i * 0.006), 850, 0.07, v * (1 - i / 10), 1.2)
    },
    snip: (t, v) => {
      for (let i = 0, n = rand(2, 5) | 0; i < n; i++) {
        tick(t + i * 0.34, 6200, 0.025, v, 5)
        tick(t + i * 0.34 + 0.075, 4800, 0.03, v, 5)
      }
    },
    ping: (t, v) => {
      const f = note()
      for (let i = 0; i < 3; i++) tone(t + i * 0.55, f, 1.8, v * 0.45 ** i, 'sine', f, 0.02)
    },
    drop: (t, v) => tick(t, rand(1300, 4800), rand(0.02, 0.05), v * rand(0.25, 1), rand(5, 14)),
    rustle: (t, v) => {
      for (let i = 0, n = rand(5, 14) | 0; i < n; i++) tick(t + i * rand(0.03, 0.07), rand(3200, 6500), 0.05, v * rand(0.2, 0.7), 3)
    },
    shimmer: (t, v) => tone(t, rand(2600, 5200), rand(0.5, 1.1), v, 'sine', undefined, 0.2),
    whoosh: (t, v) => tick(t, 5200, 1.4, v / 2, 3, 600),
  }

  const events = mix.events.map(([kind, every, level]) => (
    // What tells a place from the others is heard soon after coming in.
    { kind, every, level, next: start + rand(0.2, Math.min(every, 4)) }
  ))

  return {
    pump(until: number) {
      const now = ctx.currentTime
      for (const b of beds) {
        for (b.next = Math.max(b.next, now); b.next < until; b.next += b.every * rand(0.6, 1.4)) b.swell(b.next, (b.up = !b.up))
      }
      for (const e of events) {
        for (e.next = Math.max(e.next, now); e.next < until; e.next += e.every * rand(0.5, 1.5)) make[e.kind](e.next, e.level)
      }
    },
    fade() {
      bus.gain.setTargetAtTime(0, ctx.currentTime, FADE)
      for (const s of sources) s.stop(ctx.currentTime + 2)
      sources[0].onended = () => bus.disconnect()
    },
    cut: () => bus.disconnect(),
  }
}

export function ambience(ctx: BaseAudioContext) {
  const master = ctx.createGain()
  master.gain.value = MASTER
  master.connect(ctx.destination)
  let now: ReturnType<typeof scene> | null = null
  let gone: ReturnType<typeof scene> | null = null
  let heard = ''
  return {
    set(spot: Spot) {
      const mix = mixOf(spot)
      const key = JSON.stringify(mix)
      if (key === heard) return
      heard = key
      // Never more than two places at once, however fast the weather is changed.
      gone?.cut()
      gone = now
      gone?.fade()
      now = scene(ctx, master, mix)
    },
    /** Schedule what happens up to this moment of the context's clock. */
    pump(until = ctx.currentTime + 0.7) {
      now?.pump(until)
    },
    /** Distant thunder, a little after the flash. */
    bolt(after = rand(1.1, 2.8)) {
      const t = ctx.currentTime + after
      const s = ctx.createBufferSource()
      const f = ctx.createBiquadFilter()
      const g = ctx.createGain()
      s.buffer = noise(ctx)
      s.loop = true
      s.playbackRate.value = 0.5
      f.type = 'lowpass'
      f.frequency.setValueAtTime(420, t)
      f.frequency.exponentialRampToValueAtTime(70, t + 4.5)
      g.gain.setValueAtTime(0, t)
      // It rolls: a few swells.
      let at = t
      for (const level of [2.6, 0.9, 2, 0.7, 1.1]) {
        g.gain.linearRampToValueAtTime(level * rand(0.7, 1.2), (at += rand(0.12, 0.3)))
        g.gain.linearRampToValueAtTime(level * 0.35, (at += rand(0.2, 0.55)))
      }
      g.gain.exponentialRampToValueAtTime(0.001, at + 2)
      s.connect(f).connect(g).connect(master)
      s.start(t)
      s.stop(at + 2)
      s.onended = () => g.disconnect()
    },
    babble(id: number, text: string, size?: number) {
      const { type, gap, notes } = voiceOf(id, text, size)
      const o = ctx.createOscillator()
      const g = ctx.createGain()
      const t = ctx.currentTime + 0.03
      const level = type === 'square' ? 0.3 : 0.9
      o.type = type
      g.gain.value = 0
      notes.forEach((f, i) => {
        const at = t + i * gap
        o.frequency.setValueAtTime(f, at)
        o.frequency.linearRampToValueAtTime(f * 1.07, at + gap * 0.7)
        g.gain.setValueAtTime(0, at)
        g.gain.linearRampToValueAtTime(level, at + 0.008)
        g.gain.linearRampToValueAtTime(0, at + gap * 0.8)
      })
      o.connect(g).connect(master)
      o.start(t)
      o.stop(t + notes.length * gap)
      o.onended = () => g.disconnect()
    },
    stop() {
      gone?.cut()
      gone = null
      now?.fade()
      now = null
      heard = ''
    },
  }
}

// ---------- the one that is heard on this device ----------

let ctx: AudioContext | null = null
let live: ReturnType<typeof ambience> | null = null
let wanted: Spot | null = null
let timer = 0
let leaving = 0

const rest = () => {
  window.clearInterval(timer)
  timer = 0
}
const onShow = () => {
  if (document.hidden) {
    rest()
    void ctx?.suspend()
  } else if (wanted) play(wanted)
}

/** Call from a tap, or after one: a browser starts no sound otherwise. */
export function play(spot: Spot): void {
  wanted = spot
  window.clearTimeout(leaving)
  if (document.hidden || (navigator.userActivation && !navigator.userActivation.hasBeenActive)) return
  if (!ctx) {
    try {
      ctx = new AudioContext()
    } catch {
      return
    }
    document.addEventListener('visibilitychange', onShow)
  }
  if (ctx.state !== 'running') void ctx.resume().catch(() => {})
  live ??= ambience(ctx)
  live.set(spot)
  live.pump()
  timer ||= window.setInterval(() => live?.pump(), 250)
}

/** Fade out. A `play` right after (another realm) takes over instead, and the two cross. */
export function hush(): void {
  window.clearTimeout(leaving)
  leaving = window.setTimeout(() => {
    wanted = null
    live?.stop()
    live = null
    rest()
    leaving = window.setTimeout(() => void ctx?.suspend(), 2100)
  }, 60)
}

/** The stage flashed. Silent when the sound is off. */
export const thunder = (): void => live?.bolt()
/** A squid speaks after a tap. Silent when the sound is off. */
export const babble = (id: number, text: string, size?: number): void => live?.babble(id, text, size)
