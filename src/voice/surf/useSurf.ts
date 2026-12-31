/** The session behind "Mực lướt thanh": microphone, warm-up, live pitch for the squid, one verdict per try. */
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { SurfLive, SurfPhase, SurfResult, SurfSession, SurfSyllable, UseSurf } from '../../tour/surf/types'
import type { EngineError, PitchFrame, SpeakerRange, Tone } from '../types'
import { createPitchEngine, type EngineHealth, type PitchEngineExt } from '../engine'
import { getRange, observeUtterance, saveRange } from '../engine/range'
import { hzToChao } from '../scoring/chao'
import { isMockVoice } from '../mock'
import { createSurfMock, type SurfMockEngine } from './mock'
import { buildTarget } from './target'
import { judge } from './verdict'
import { rangeFromWarmup, WARMUP } from './warmup'
import { canRetry, errorText } from './micText'
import { END_LONG, Endpoint, MAX_TRY } from './endpoint'

/** "Bỏ qua" holds until the page is reloaded. */
let warmupSkipped = false

const needsWarmup = () => !warmupSkipped && getRange().source === 'default'

interface Core {
  syllables: SurfSyllable[]
  key: string
  /** -1 = not warming up */
  warm: number
  warmUtts: PitchFrame[][]
  /** verdict showing: hear nothing */
  done: boolean
  hushed: boolean
  /** an utterance flushed now is thrown away */
  drop: boolean
  voiced: boolean
  range: SpeakerRange
  end: Endpoint
  /** levels heard between tries: the background */
  quiet: number[]
  stats: { n: number; max: number; noisy: number; since: number }
  onsetHz: number[]
}

/** A range to draw with when the voice was never measured: guessed from the first sounds. */
function guessRange(hz: number[]): SpeakerRange {
  const mid = [...hz].sort((a, b) => a - b)[hz.length >> 1]
  return mid > 165 ? { lowHz: 160, highHz: 330, source: 'default' } : { lowHz: 85, highHz: 180, source: 'default' }
}

export const useSurf: UseSurf = ({ hanzi, pinyin }): SurfSession => {
  const key = `${hanzi}|${pinyin}`
  const syllables = useMemo(() => buildTarget(hanzi, pinyin), [hanzi, pinyin])
  const [phase, setPhase] = useState<SurfPhase>('off')
  const [verdict, setVerdict] = useState<{ key: string; value: SurfResult } | null>(null)
  const [warmStep, setWarmStep] = useState(-1)
  const [hint, setHint] = useState<SurfSession['hint']>(null)
  const [health, setHealth] = useState<EngineHealth>('ok')
  const [errorCode, setErrorCode] = useState<EngineError | null>(null)

  const live = useRef<SurfLive>({ chao: null, t: 0, level: 0, trail: [] })
  const engine = useRef<PitchEngineExt | SurfMockEngine | null>(null)
  const core = useRef<Core>({
    syllables, key, warm: -1, warmUtts: [], done: false, hushed: false, drop: false, voiced: false,
    range: getRange(), end: new Endpoint(), quiet: [],
    stats: { n: 0, max: 0, noisy: 0, since: 0 }, onsetHz: [],
  })

  const clearLive = () => {
    const L = live.current
    L.chao = null
    L.t = 0
    L.trail = []
  }

  const sync = useCallback(() => {
    const eng = engine.current
    const c = core.current
    const s = eng?.state ?? 'idle'
    setPhase(
      s === 'error' ? 'error'
        : s === 'idle' ? 'off'
          : s === 'requesting-permission' ? 'asking'
            : c.done ? 'result'
              : c.warm >= 0 ? 'warmup'
                : c.voiced && !c.hushed ? 'voiced'
                  : 'ready',
    )
  }, [])

  /** Throws away whatever is being said right now. */
  const discard = useCallback(() => {
    const c = core.current
    c.drop = true
    engine.current?.endUtterance()
    c.drop = false
  }, [])

  useEffect(() => {
    const c = core.current
    const eng = isMockVoice()
      ? createSurfMock(getRange, () => (core.current.warm >= 0 ? [core.current.warm === 0 ? 1 : 3] : core.current.syllables.map((s) => s.tone)))
      : createPitchEngine({ endSilenceMs: END_LONG, maxUtteranceMs: MAX_TRY, adaptRange: false })
    engine.current = eng
    const real = eng as Partial<PitchEngineExt>

    const offState = eng.onState((s) => {
      if (s === 'error') setErrorCode(eng.error ?? 'unknown')
      c.voiced = s === 'voiced'
      if (s === 'voiced') {
        c.end.reset()
        if (!c.done && !c.hushed) { clearLive(); setHint(null) }
      } else {
        live.current.chao = null
        if (s === 'listening') c.stats = { n: 0, max: 0, noisy: 0, since: performance.now() }
        if (s === 'idle' || s === 'error') { setHealth('ok'); setHint(null); live.current.level = 0 }
      }
      sync()
    })
    const offHealth = real.onHealth?.(setHealth)

    const offFrame = eng.onFrame((f) => {
      const L = live.current
      L.level = Math.min(1, Math.sqrt(f.level) * 2.2)
      if (c.done || c.hushed) { L.chao = null; return }
      if (c.voiced) {
        if (f.hz != null && c.range.source === 'default' && c.onsetHz.length < 6) {
          c.onsetHz.push(f.hz)
          if (c.onsetHz.length === 6) c.range = guessRange(c.onsetHz)
        }
        L.chao = f.hz != null ? hzToChao(f.hz, c.range) : null
        L.t = f.t
        L.trail.push({ t: f.t, chao: L.chao })

        const tones: Tone[] = c.warm >= 0 ? [1] : c.syllables.map((x) => x.tone)
        if (c.end.push(f, tones)) eng.endUtterance()
      } else {
        L.chao = null
        c.quiet.push(f.level)
        if (c.quiet.length > 60) c.quiet.shift()
        const st = c.stats
        st.n++
        st.max = Math.max(st.max, f.level)
        if (f.level > 0.04 && f.clarity < 0.5) st.noisy++
        if (st.n % 25 === 0) {
          if (st.n > 100 && st.noisy / st.n > 0.6) setHint('noisy')
          else if (performance.now() - st.since > 4000 && st.max < 0.015) setHint('quiet')
          if (st.n > 150) c.stats = { n: 0, max: 0, noisy: 0, since: st.since }
        }
      }
    })

    const offUtterance = eng.onUtterance((frames) => {
      if (c.drop || c.done || c.hushed) return
      const voiced = frames.filter((f) => f.hz != null).length
      if (c.warm >= 0) {
        if (voiced < 8) return
        c.warmUtts.push(frames)
        if (c.warmUtts.length < WARMUP.length) c.warm++
        else {
          const range = rangeFromWarmup(c.warmUtts)
          c.warmUtts = []
          if (!range) c.warm = 0 // could not read it: ask again
          else {
            c.range = saveRange(range)
            c.warm = -1
            clearLive()
          }
        }
        setWarmStep(c.warm)
        sync()
        return
      }
      // a cough or a tap on the desk is not a try
      if (voiced < 5) return
      const floor = [...c.quiet].sort((a, b) => a - b)[c.quiet.length >> 1] ?? 0
      const value = judge(frames, c.syllables, { range: c.range, noise: floor })
      if (value.verdict !== 'unheard') {
        observeUtterance(frames)
        const stored = getRange()
        if (stored.source !== 'default') c.range = stored
      }
      c.done = true
      live.current.chao = null
      setHint(null)
      setVerdict({ key: c.key, value })
      sync()
    })

    return () => {
      offState()
      offHealth?.()
      offFrame()
      offUtterance()
      eng.stop()
      engine.current = null
    }
  }, [sync])

  // Another word: forget the verdict, keep listening.
  useEffect(() => {
    const c = core.current
    if (c.key === key) return
    discard()
    c.key = key
    c.syllables = syllables
    c.done = false
    setVerdict(null)
    if (c.warm < 0) clearLive()
    sync()
  }, [key, syllables, discard, sync])

  const start = useCallback(() => {
    const eng = engine.current
    if (!eng || eng.state === 'listening' || eng.state === 'voiced' || eng.state === 'requesting-permission') return
    const c = core.current
    setErrorCode(null)
    setVerdict(null)
    c.done = false
    c.drop = false
    c.range = getRange()
    c.onsetHz = []
    c.quiet = []
    c.warm = needsWarmup() ? 0 : -1
    c.warmUtts = []
    setWarmStep(c.warm)
    clearLive()
    // no await before this: the browser ties the microphone to the tap
    void eng.start().catch(() => {}).then(() => {
      if (engine.current !== eng) return
      if (eng.error) setErrorCode(eng.error)
      sync()
    })
  }, [sync])

  /** Closes the microphone without judging what was being said. */
  const close = useCallback(() => {
    const c = core.current
    c.drop = true
    engine.current?.stop()
    c.drop = false
    c.warm = -1
    setWarmStep(-1)
    setHint(null)
    sync()
  }, [sync])

  const stop = useCallback(() => {
    core.current.done = false
    setVerdict(null)
    clearLive()
    close()
  }, [close])

  const again = useCallback(() => {
    const s = engine.current?.state
    if (s !== 'listening' && s !== 'voiced') { start(); return }
    discard()
    core.current.done = false
    setVerdict(null)
    clearLive()
    sync()
  }, [start, discard, sync])

  const skipWarmup = useCallback(() => {
    warmupSkipped = true
    const c = core.current
    if (c.warm < 0) return
    discard()
    c.warm = -1
    c.warmUtts = []
    setWarmStep(-1)
    clearLive()
    sync()
  }, [discard, sync])

  const redoWarmup = useCallback(() => {
    warmupSkipped = false
    const c = core.current
    const s = engine.current?.state
    const open = s === 'listening' || s === 'voiced'
    if (open) discard()
    c.done = false
    c.warm = 0
    c.warmUtts = []
    setVerdict(null)
    setWarmStep(0)
    clearLive()
    if (!open) {
      start()
      c.warm = 0
      setWarmStep(0)
    }
    sync()
  }, [start, discard, sync])

  const setHushed = useCallback((on: boolean) => {
    const c = core.current
    if (c.hushed === on) return
    // on the way out, drop whatever the speaker left in the recording
    if (!on) discard()
    c.hushed = on
    if (on) {
      live.current.chao = null
      if (!c.done) clearLive()
    }
    sync()
  }, [discard, sync])

  // A hidden page never keeps the microphone (the real engine does this too).
  useEffect(() => {
    const onHide = () => { if (document.hidden) close() }
    document.addEventListener('visibilitychange', onHide)
    window.addEventListener('pagehide', close)
    return () => {
      document.removeEventListener('visibilitychange', onHide)
      window.removeEventListener('pagehide', close)
    }
  }, [close])

  const error = useMemo(
    () => (errorCode ? { code: errorCode, ...errorText(errorCode), canRetry: canRetry(errorCode) } : null),
    [errorCode],
  )
  const warmup = useMemo(
    () => (warmStep >= 0 ? { say: WARMUP[warmStep], step: warmStep + 1, total: WARMUP.length } : null),
    [warmStep],
  )

  return {
    phase,
    syllables,
    live,
    result: verdict?.key === key ? verdict.value : null,
    warmup,
    hint: health !== 'ok' ? health : hint,
    error,
    start,
    stop,
    again,
    skipWarmup,
    redoWarmup,
    setHushed,
  }
}
