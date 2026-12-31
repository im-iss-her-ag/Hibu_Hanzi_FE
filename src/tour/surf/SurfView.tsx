// "Mực lướt thanh" as it is seen: the sea, the waves of the tones, the squid and what he says.
// All measuring happens behind `session`; this file only draws it.
import { useEffect, useMemo, useRef, useState } from 'react'
import { getPlayPrefs } from '../../motion/prefs'
import type { Mood } from '../../companion/types'
import { Course } from './Course'
import { createFx, type Fx } from './fx'
import { Rider, type RiderHandle } from './Rider'
import { playSample, type Ride } from './sample'
import { Sea, Strip } from './Sea'
import type { SurfPhase, SurfProps, SurfResult, SurfSession, Verdict } from './types'
import { restOf, useRide } from './useRide'
import { heightAt, layout, shapeOfTone, wavesOf, type Geo, type Wave } from './waves'
import '../tour.css'
import './surf.css'

const SEEN_KEY = 'tr-surf-mic'

const VERDICT_TITLE: Record<Verdict, string> = { good: 'Chuẩn rồi!', near: 'Gần đúng!', again: 'Thử lại nhé!', unheard: 'Mình chưa nghe rõ' }

const HINTS: Record<NonNullable<SurfSession['hint']>, string> = {
  quiet: 'Nhỏ quá! Bạn nói to hơn, hoặc lại gần micro nhé.',
  noisy: 'Chỗ này hơi ồn. Tìm chỗ yên hơn cho mình nhé.',
  muted: 'Micro đang bị tắt tiếng. Bạn bật lại giúp mình nhé.',
  interrupted: 'Âm thanh vừa bị ngắt. Chờ mình một chút nhé.',
}

const TONE_TIPS = {
  1: 'Giữ giọng cao và đều, lướt một đường thẳng.',
  2: 'Đi từ lưng chừng phóng lên cao, như hỏi “hả?”.',
  3: 'Lặn thật thấp chạm viên ngọc rồi mới ngoi lên.',
  4: 'Từ trên cao đổ xuống, thật dứt khoát.',
  5: 'Đọc thật nhẹ và ngắn thôi.',
}

function useCalm() {
  const [calm, setCalm] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  useEffect(() => {
    const q = window.matchMedia('(prefers-reduced-motion: reduce)')
    const on = () => setCalm(q.matches)
    q.addEventListener('change', on)
    return () => q.removeEventListener('change', on)
  }, [])
  return calm
}

const Icon = ({ d }: { d: string }) => (
  <svg viewBox="0 0 24 24" aria-hidden="true">
    <path d={d} />
  </svg>
)
const EAR = 'M4 9H8L13 5V19L8 15H4ZM16 8.5Q19.5 12 16 15.5M18.5 6Q24 12 18.5 18'
const MIC = 'M9 6a3 3 0 0 1 6 0v5a3 3 0 0 1-6 0ZM5.5 11a6.5 6.5 0 0 0 13 0M12 17.5V21M8.5 21h7'
const AGAIN = 'M19.5 12a7.5 7.5 0 1 1-2.4-5.5M18 2.5v4.6h-4.6'

/** The learner's line over each wave, and an arrow where it strays furthest. */
function Heard({ geo, waves, result, session }: { geo: Geo; waves: Wave[]; result: SurfResult; session: SurfSession }) {
  return (
    <>
      {result.syllables.slice(0, geo.segs.length).map((r, i) => {
        if (r.contour.length < 2) return null
        const { x0, x1 } = geo.segs[i]
        const at = (x: number) => x0 + (x1 - x0) * x
        const d = r.contour.map((c, k) => `${k ? 'L' : 'M'}${at(c.x).toFixed(1)} ${geo.y(c.y).toFixed(1)}`).join('')
        const alt = session.syllables[i]?.alt
        const shape = alt && r.detected === alt ? shapeOfTone(alt) : waves[i].shape
        let worst: { x: number; from: number; to: number } | null = null
        if (r.verdict === 'near' || r.verdict === 'again') {
          let far = 0.7
          for (const c of r.contour) {
            // Not at the very end, where the squid stands.
            if (c.x < 0.04 || c.x > (i === geo.segs.length - 1 ? 0.7 : 0.94)) continue
            const want = heightAt(shape, c.x)
            if (Math.abs(want - c.y) > far) {
              far = Math.abs(want - c.y)
              worst = { x: at(c.x), from: geo.y(c.y), to: geo.y(want) }
            }
          }
        }
        const way = worst && Math.sign(worst.to - worst.from)
        return (
          <g key={i}>
            <path className="tr-surf-mine-rim" d={d} />
            <path className="tr-surf-mine" d={d} />
            {worst && way && Math.abs(worst.to - worst.from) > 20 ? (
              <g className="tr-surf-miss" transform={`translate(${worst.x} ${worst.from + way * 9})`}>
                <path d={`M-5 0H5V${way * (Math.abs(worst.to - worst.from) - 26)}H12L0 ${way * (Math.abs(worst.to - worst.from) - 11)}L-12 ${way * (Math.abs(worst.to - worst.from) - 26)}H-5Z`} />
              </g>
            ) : null}
          </g>
        )
      })}
    </>
  )
}

export function SurfView({ hanzi, pinyin, onResult, onNext, nextLabel = 'Đi tiếp', skipLabel = 'Bỏ qua', session }: SurfProps & { session: SurfSession }) {
  const root = useRef<HTMLDivElement>(null)
  const stage = useRef<HTMLDivElement>(null)
  const rider = useRef<RiderHandle>(null)
  const ride = useRef<Ride | null>(null)
  const trail = useRef<SVGGElement>(null)
  const chip = useRef<HTMLDivElement>(null)
  const fxHost = useRef<HTMLDivElement>(null)
  const fx = useRef<Fx | null>(null)
  const calm = useCalm()
  const { phase, syllables, result } = session
  const key = `${hanzi}|${pinyin}`
  const waves = useMemo(() => wavesOf(syllables), [syllables])

  const [size, setSize] = useState<{ w: number; h: number } | null>(null)
  /** The host gives little height: the panel closes up. */
  const [tight, setTight] = useState(false)
  useEffect(() => {
    const el = stage.current!
    const see = new ResizeObserver(() => {
      const w = el.clientWidth
      const h = el.clientHeight
      if (w && h) setSize((s) => (s?.w === w && s.h === h ? s : { w, h }))
      if (root.current!.clientHeight) setTight(root.current!.clientHeight < 520)
    })
    see.observe(el)
    see.observe(root.current!)
    return () => see.disconnect()
  }, [])
  const geo = useMemo(() => (size && syllables.length ? layout(size.w, size.h, syllables.length) : null), [size, syllables.length])

  useEffect(() => {
    const made = createFx(fxHost.current!)
    fx.current = made
    return () => made.destroy()
  }, [])

  // ---------- the sample ----------
  const [demo, setDemo] = useState(false)
  const stopSample = useRef<(() => void) | null>(null)
  const heard = useRef(false)
  const now = useRef(session)
  now.current = session
  const quiet = () => {
    stopSample.current?.()
    stopSample.current = null
    setDemo(false)
    now.current.setHushed(false)
  }
  /** `asked`: a tap on the button is heard even with the sound switched off. */
  const listen = (asked = true) => {
    if (!waves.length) return
    stopSample.current?.()
    heard.current = true
    setDemo(true)
    now.current.setHushed(true)
    stopSample.current = playSample(now.current.syllables, waves, asked || getPlayPrefs().sound, ride, () => {
      stopSample.current = null
      setDemo(false)
      now.current.setHushed(false)
    })
  }
  useEffect(() => {
    heard.current = false
    return quiet
  }, [key])
  // The first time the microphone is ready, Mực shows the way before asking.
  useEffect(() => {
    if (phase !== 'ready' || heard.current) return
    const t = window.setTimeout(() => !heard.current && listen(false), 350)
    return () => window.clearTimeout(t)
  }, [phase, key, waves])
  useEffect(() => {
    if (result) quiet()
  }, [result])

  // ---------- the microphone ----------
  const [seenMic] = useState(() => {
    try {
      return !!localStorage.getItem(SEEN_KEY)
    } catch {
      return false
    }
  })
  const openMic = () => {
    quiet()
    try {
      localStorage.setItem(SEEN_KEY, '1')
    } catch {
      // storage blocked: the longer words are said again next time
    }
    session.start()
  }
  const sayAgain = () => {
    quiet()
    heard.current = true
    session.again()
  }

  const verdict = result?.verdict ?? null
  const mood: Mood = demo ? 'happy' : verdict === 'good' ? 'happy' : verdict === 'again' ? 'oops' : verdict === 'unheard' || phase === 'error' ? 'calm' : 'idle'
  const pos = useRide({ geo, waves, phase, demo, result, mood, session, calm }, { root, rider, ride, trail, level: chip, fx })

  // ---------- the verdict ----------
  const told = useRef<SurfResult | null>(null)
  useEffect(() => {
    if (!result || told.current === result) return
    told.current = result
    if (result.verdict !== 'unheard') onResult?.(result.verdict)
  }, [result])
  useEffect(() => {
    if (!result || !geo) return
    // Let him arrive at the end of the last wave first.
    const t = window.setTimeout(() => {
      const r = rider.current
      const el = r?.hop
      if (!r || !el) return
      const { x, y } = pos.current
      const s = geo.s
      const up = Math.max(s * 0.18, Math.min(s * 0.62, y - s * 1.25))
      const move = (frames: Keyframe[], duration: number) => !calm && el.animate(frames, { duration, easing: 'ease-in-out' })
      if (result.verdict === 'good') {
        r.act('cheer')
        move(
          [
            { transform: 'translateY(0) rotate(0)' },
            { transform: 'translateY(6%) rotate(0) scale(1.12, 0.86)', offset: 0.12 },
            { transform: `translateY(${-up}px) rotate(-180deg)`, offset: 0.45 },
            { transform: `translateY(${-up * 0.6}px) rotate(-360deg)`, offset: 0.68 },
            { transform: 'translateY(0) rotate(-360deg) scale(1.14, 0.84)', offset: 0.86 },
            { transform: 'translateY(0) rotate(-360deg)' },
          ],
          1050,
        )
        if (!calm) fx.current?.confetti(x, y - s * 0.6)
      } else if (result.verdict === 'near') {
        r.act('nod')
        move([{ transform: 'translateY(0)' }, { transform: `translateY(${-up * 0.45}px) rotate(8deg)`, offset: 0.4 }, { transform: 'translateY(0) scale(1.1, 0.9)', offset: 0.75 }, { transform: 'translateY(0)' }], 620)
        if (!calm) window.setTimeout(() => fx.current?.splash(x, y, 8, s * 0.45), 440)
      } else if (result.verdict === 'again') {
        // A cartoon wipe-out: head over heels into the wave, then up again. Never faded.
        r.act('oops')
        move(
          [
            { transform: 'translateY(0) rotate(0)' },
            { transform: `translateY(${-up * 0.5}px) rotate(-24deg)`, offset: 0.18 },
            { transform: `translateY(${s * 0.9}px) rotate(165deg)`, offset: 0.46 },
            { transform: `translateY(${s * 0.72}px) rotate(190deg)`, offset: 0.62 },
            { transform: `translateY(${-up * 0.35}px) rotate(348deg)`, offset: 0.84 },
            { transform: 'translateY(0) rotate(360deg)' },
          ],
          1150,
        )
        if (!calm) window.setTimeout(() => fx.current?.splash(x, y + s * 0.45, 16, s * 0.75), 480)
      } else {
        move([0, -13, 11, -8, 5, 0].map((a) => ({ transform: `rotate(${a}deg)` })), 900)
      }
    }, 420)
    return () => window.clearTimeout(t)
  }, [result])

  // ---------- keys ----------
  const keys = useRef({ sayAgain, listen })
  keys.current = { sayAgain, listen }
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const el = root.current
      if (!el || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.repeat || !el.clientWidth) return
      if (e.target instanceof HTMLElement && e.target.closest('button, a, input, textarea, select')) return
      if (e.key === 'Enter') {
        const b = el.querySelector<HTMLButtonElement>('[data-primary]')
        if (!b || b.disabled) return
        e.preventDefault()
        b.click()
      } else if (e.key === ' ') {
        e.preventDefault()
        if (now.current.result) keys.current.sayAgain()
        else if (now.current.phase === 'ready') keys.current.listen()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  // ---------- what Mực says ----------
  const shown: SurfPhase | 'demo' = demo ? 'demo' : phase
  const tone = syllables[0]?.tone ?? 1
  const listening = phase === 'ready' || phase === 'voiced' || phase === 'warmup'
  const hint = listening && !demo && session.hint ? HINTS[session.hint] : null
  let title: string
  let text: React.ReactNode
  if (result && !demo) {
    title = VERDICT_TITLE[result.verdict]
    text = result.verdict === 'unheard' ? result.tip || 'Bạn nói to hơn một chút, gần micro hơn nhé.' : result.tip
  } else if (shown === 'demo') {
    title = 'Nghe mình lướt nè!'
    text = 'Để ý chỗ mình lên, chỗ mình xuống.'
  } else if (shown === 'off') {
    title = seenMic ? 'Lướt thanh thôi!' : 'Cùng lướt thanh nhé!'
    text = seenMic ? 'Bật micro, mình lướt theo giọng bạn. Tiếng nói không rời máy.' : 'Bạn nói, mình bay lên lặn xuống theo giọng. Tiếng nói ở lại trong máy bạn, không gửi đi đâu.'
  } else if (shown === 'asking') {
    title = 'Cho mình nghe nhé?'
    text = 'Bạn bấm “Cho phép” khi trình duyệt hỏi. Tiếng nói không rời máy.'
  } else if (shown === 'error') {
    title = session.error?.title ?? 'Không mở được micro'
    text = session.error?.body
  } else if (shown === 'warmup') {
    title = 'Làm quen giọng đã'
    text = session.warmup && (
      <>
        Bạn đọc to giúp mình:{' '}
        <strong className="tr-surf-say-word">{session.warmup.say}</strong>
        <span className="tr-surf-steps" aria-label={`Bước ${session.warmup.step} trên ${session.warmup.total}`}>
          {Array.from({ length: session.warmup.total }, (_, i) => (
            <i key={i} data-on={i < session.warmup!.step || undefined} />
          ))}
        </span>
      </>
    )
  } else if (shown === 'voiced') {
    title = 'Mình đang lướt đây!'
    text = 'Nói xong bạn ngừng một nhịp nhé.'
  } else {
    title = 'Đến lượt bạn!'
    text = syllables.length > 1 ? 'Nói liền cả từ, mình lướt hết mấy con sóng.' : TONE_TIPS[tone]
  }

  const listenButton = (round?: boolean) => (
    <button type="button" className={round ? 'tr-surf-btn tr-surf-round' : 'tr-surf-btn'} onClick={() => listen()} disabled={demo} aria-label={round ? 'Nghe mẫu' : undefined}>
      <Icon d={EAR} />
      {!round && 'Nghe mẫu'}
    </button>
  )
  const primary = (label: string, run: () => void, icon?: string, disabled?: boolean) => (
    <button type="button" className="tr-ticket tr-surf-main" onClick={run} data-primary disabled={disabled}>
      {icon && <Icon d={icon} />}
      {label}
    </button>
  )
  const leave = () => {
    quiet()
    onNext?.()
  }

  let actions: React.ReactNode
  let skip = !!onNext
  if (result) {
    skip = false
    actions = (
      <>
        {listenButton(true)}
        {onNext ? (
          <>
            <button type="button" className="tr-surf-btn" onClick={sayAgain}>
              <Icon d={AGAIN} />
              Nói lại
            </button>
            {primary(nextLabel, leave)}
          </>
        ) : (
          primary('Nói lại', sayAgain, AGAIN)
        )}
      </>
    )
  } else if (phase === 'off' || phase === 'asking') {
    actions = (
      <>
        {listenButton()}
        {primary('Bật micro', openMic, MIC, phase === 'asking')}
      </>
    )
  } else if (phase === 'error') {
    const retry = session.error?.canRetry ?? true
    skip = skip && retry
    actions = (
      <>
        {listenButton()}
        {retry ? primary('Thử lại', openMic, AGAIN) : onNext && primary(skipLabel, leave)}
      </>
    )
  } else if (phase === 'warmup') {
    actions = (
      <button type="button" className="tr-surf-btn tr-surf-wide" onClick={session.skipWarmup}>
        Vào lướt luôn
      </button>
    )
  } else {
    actions = (
      <button type="button" className="tr-surf-btn tr-surf-wide" onClick={() => listen()} disabled={demo}>
        <Icon d={EAR} />
        Nghe mẫu
      </button>
    )
  }

  const legend = !!result && !demo && result.syllables.some((r) => r.contour.length > 1)

  return (
    <div className="tr-surf" ref={root} data-phase={shown} data-verdict={(!demo && verdict) || undefined} data-tight={tight || undefined} data-way={onNext ? '' : undefined}>
      <div className="tr-surf-stage" ref={stage} style={geo ? ({ '--s': `${geo.s}px`, '--w': `${geo.w}px`, '--h': `${geo.h}px`, '--sea': `${geo.seaH}px` } as React.CSSProperties) : undefined}>
        <Sea />
        {geo && (
          <>
            <Course geo={geo} waves={waves} syllables={syllables} />
            <Strip cls="tr-surf-front" />
            <svg className="tr-surf-over" width={geo.w} height={geo.h} viewBox={`0 0 ${geo.w} ${geo.h}`} aria-hidden="true">
              <g ref={trail} className="tr-surf-trail">
                <path className="tr-surf-mine-rim" />
                <path className="tr-surf-mine" />
              </g>
              {result && <Heard geo={geo} waves={waves} result={result} session={session} />}
            </svg>
          </>
        )}
        <div className="tr-surf-fx" ref={fxHost} aria-hidden="true" />
        {geo && <Rider ref={rider} size={geo.s} mood={mood} />}
        {geo && !demo && verdict === 'unheard' && (
          <span className="tr-surf-huh" style={{ left: restOf(geo, waves, result)[0], top: restOf(geo, waves, result)[1] - geo.s * 1.3 }} aria-hidden="true">
            ?
          </span>
        )}
        <div className="tr-surf-chip" ref={chip} aria-hidden="true">
          {legend ? (
            <>
              <span className="tr-surf-key model">Mẫu</span>
              <span className="tr-surf-key mine">Giọng bạn</span>
            </>
          ) : demo ? (
            <span>Tiếng mẫu</span>
          ) : phase === 'ready' || phase === 'voiced' || phase === 'warmup' ? (
            <>
              <span className="tr-surf-level">
                <i />
                <i />
                <i />
                <i />
              </span>
              <span>{phase === 'voiced' ? 'Nghe thấy rồi' : 'Mình đang nghe'}</span>
            </>
          ) : null}
        </div>
      </div>

      <div className="tr-surf-panel">
        <div className="tr-surf-say" role="status" aria-live="polite">
          <b>{title}</b>
          {(hint || text) && <p data-hint={hint ? '' : undefined}>{hint ?? text}</p>}
        </div>
        <div className="tr-surf-actions">{actions}</div>
        <div className="tr-surf-more">
          {phase === 'ready' && !result && !demo && !tight && (
            <button type="button" onClick={session.redoWarmup}>
              Đo lại giọng
            </button>
          )}
          {skip && (
            <button type="button" onClick={leave}>
              {skipLabel}
            </button>
          )}
        </div>
      </div>
    </div>
  )
}
