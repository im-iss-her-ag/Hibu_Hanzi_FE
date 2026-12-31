/**
 * Stand-in microphone for `?voicemock=1`: speaks the wanted syllables one after another, about every
 * 3.5 s. `&mocktone=1..4` says that tone for every syllable (to see a wrong answer); holding the
 * pointer (mockPointer) drives the pitch by hand.
 */
import { mockPointer } from '../mock'
import { TONE_TEMPLATES, type PitchEngine, type PitchFrame, type SpeakerRange, type Tone, type EngineState } from '../types'
import { chaoToHz } from '../scoring/chao'
import { contourAt } from '../scoring/nativeTemplates'

export interface SurfMockEngine extends PitchEngine {
  endUtterance(): void
}

const GAP = 90

export function createSurfMock(range: () => SpeakerRange, script: () => Tone[]): SurfMockEngine {
  let state: EngineState = 'idle'
  const frameL = new Set<(f: PitchFrame) => void>()
  const uttL = new Set<(f: PitchFrame[]) => void>()
  const stateL = new Set<(s: EngineState) => void>()
  let timer: ReturnType<typeof setInterval> | null = null
  let t0 = 0
  let start = -1
  let utt: PitchFrame[] = []
  let silentSince = 0
  let gen = 0
  const set = (s: EngineState) => {
    if (s === state) return
    state = s
    stateL.forEach((f) => f(s))
  }
  const forced = (): Tone | null => {
    const t = Number(new URLSearchParams(typeof location === 'undefined' ? '' : location.search).get('mocktone'))
    return t >= 1 && t <= 4 ? (t as Tone) : null
  }
  const scripted = (ms: number): number | null => {
    const tones = script()
    let at = 0
    for (let i = 0; i < tones.length; i++) {
      const tone = forced() ?? tones[i]
      const len = tone === 5 ? 180 : tone === 3 && i < tones.length - 1 ? 280 : 420
      if (ms >= at && ms < at + len) {
        const x = (ms - at) / len
        let y: number
        if (tone === 5) y = 2.8 - x
        else if (tone === 3 && i < tones.length - 1) y = 2.4 - 1.4 * x
        else y = contourAt(TONE_TEMPLATES[tone], x)
        return y + Math.sin(x * 9) * 0.1
      }
      at += len + GAP
    }
    return null
  }
  const end = () => {
    if (start < 0) return
    const frames = utt
    start = -1
    silentSince = 0
    utt = []
    set('listening')
    const voiced = frames.filter((f) => f.hz != null)
    if (voiced.length < 6) return
    const first = frames.indexOf(voiced[0])
    const last = frames.indexOf(voiced[voiced.length - 1])
    uttL.forEach((cb) => cb(frames.slice(first, last + 1)))
  }
  let script0 = ''
  const tick = () => {
    const now = performance.now()
    // another thing to say: begin the script from its start
    const sig = script().join()
    if (sig !== script0) { script0 = sig; t0 = now; start = -1; utt = []; set('listening') }
    const chao = mockPointer.active ? mockPointer.chao : scripted(((now - t0) % 3500) - 900)
    // an unmeasured voice sounds like the one useSurf will guess for these pitches
    const r = range()
    const hz = chao == null ? null : chaoToHz(chao, r.source === 'default' ? { lowHz: 160, highHz: 330, source: 'default' } : r)
    if (hz != null && start < 0) {
      start = now
      utt = []
      set('voiced')
    }
    const f: PitchFrame = {
      t: start < 0 ? 0 : now - start,
      hz,
      clarity: hz ? 0.92 : 0.1,
      level: hz ? 0.18 + Math.random() * 0.05 : 0.004 + Math.random() * 0.003,
    }
    frameL.forEach((cb) => cb(f))
    if (start >= 0) {
      utt.push(f)
      if (hz != null) silentSince = 0
      else if (!silentSince) silentSince = now
      else if (now - silentSince > 600) end()
    }
  }
  const sub = <T>(s: Set<T>, cb: T) => { s.add(cb); return () => { s.delete(cb) } }
  return {
    async start() {
      if (state !== 'idle') return
      const my = ++gen
      set('requesting-permission')
      await new Promise((r) => setTimeout(r, 200))
      if (my !== gen) return
      t0 = performance.now()
      timer = setInterval(tick, 20)
      set('listening')
    },
    stop() {
      gen++
      if (timer) clearInterval(timer)
      timer = null
      start = -1
      utt = []
      set('idle')
    },
    endUtterance: () => { end(); t0 = performance.now() },
    get state() { return state },
    get error() { return null },
    onFrame: (cb) => sub(frameL, cb),
    onUtterance: (cb) => sub(uttL, cb),
    onState: (cb) => sub(stateL, cb),
  }
}
