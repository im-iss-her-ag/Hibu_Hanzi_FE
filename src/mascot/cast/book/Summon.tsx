// The summoning: write the character (or ask for it), the ink gathers, somebody opens their eyes. See melt.ts for the
// ink; from the last stroke to the first words is under four seconds, and a tap or a key skips to the end.
import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import type { HanziWriterCanvas } from '../../../components/HanziWriterCanvas'
import { prefersReducedMotion } from '../../../hooks/useSwipe'
import { sfx } from '../../../motion/sfx'
import { haptic } from '../../../utils/haptic'
import { cachedStrokeData, fetchStrokeData } from '../../../utils/strokeData'
import { LivingMuc } from '../../soul/rig'
import { meet, setOnDuty } from '../duty'
import { person, type Person } from '../people'
import type { LookPart, Persona } from '../types'
import { charsOf } from '../unlock'
import { bornBox, createMelt, geometry, MELT, type Glyph } from './melt'

/** After the ink: the eyes open, then the face only this one makes, then the words. */
const FACE_MS = 380
const WORDS_MS = 680
/** A button that appears under a finger or a held key must not take that same press. */
const ARM_MS = 350
/** "Gọi ra" waits this long for stroke data before doing without it. */
const DATA_MS = 2500

type Phase = 'write' | 'melt' | 'born' | 'done'

export type Writer = typeof HanziWriterCanvas

export interface SummonProps {
  writer: Writer
  persona: Persona
  /** Pinyin and Hán Việt of the whole word it was born from. */
  reading: { pinyin: string; hanViet: string }
  /** They took the seat. */
  onSeated: () => void
  onLater: () => void
}

/** Where each character of the word stands in the square: written ones wait small in the corner for the last one. */
function glyphsAt(chars: readonly string[], size: number, written: boolean): Glyph[] {
  return chars.map((hanzi, i) => {
    const at = written
      ? i === chars.length - 1 ? { x: 0, y: 0, size } : { x: i * size * 0.26, y: 0, size: size * 0.28 }
      : { x: (i * size) / chars.length, y: (size - size / chars.length) / 2, size: size / chars.length }
    return { hanzi, data: cachedStrokeData(hanzi) ?? null, ...at }
  })
}

/** A character already written, drawn exactly as melt.ts will pick it up. */
function Inked({ g }: { g: Glyph }) {
  const { s, tx, ty } = geometry(g)
  return g.data
    ? <g transform={`translate(${tx} ${ty}) scale(${s} ${-s})`}>{g.data.strokes.map((d) => <path key={d} d={d} />)}</g>
    : <text x={g.x + g.size / 2} y={g.y + g.size / 2} fontSize={g.size * 0.78}>{g.hanzi}</text>
}

/** The tell-tale thing drops onto them instead of simply being there. */
function arriving(p: Person): Person['look'] {
  const { Item, Back } = p.look
  return {
    ...p.look,
    Item: (q: LookPart) => <g className="cast-item-in"><Item {...q} /></g>,
    Back: Back && ((q: LookPart) => <g className="cast-back-in"><Back {...q} /></g>),
  }
}

export function Summon({ writer: WriterCanvas, persona, reading, onSeated, onLater }: SummonProps) {
  const chars = useMemo(() => charsOf(persona.hanzi), [persona.hanzi])
  const [calm] = useState(prefersReducedMotion)
  const [phase, setPhase] = useState<Phase>('write')
  const [at, setAt] = useState(0)
  const [calling, setCalling] = useState(false)
  const [who, setWho] = useState<Person | null | undefined>(undefined)
  const [face, setFace] = useState(false)
  const [beads, setBeads] = useState<{ x: number; y: number; n: number }[]>([])
  const [size, setSize] = useState(0)
  const stage = useRef<HTMLDivElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)
  const primary = useRef<HTMLButtonElement>(null)
  const callButton = useRef<HTMLButtonElement>(null)
  /** Whether the characters were written here (the ink starts from where they are). */
  const byHand = useRef(false)
  const armedAt = useRef(0)
  const alive = useRef(true)

  useEffect(() => {
    alive.current = true
    void person(persona.id).then((p) => alive.current && setWho(p))
    return () => {
      alive.current = false
    }
  }, [persona.id])

  // The card that led here is gone: start on the way that needs no writing.
  useEffect(() => callButton.current?.focus({ preventScroll: true }), [])

  // The square's inner side, as the writer measures it.
  useEffect(() => {
    const el = stage.current?.querySelector('.st-tianzige')
    if (!el) return
    const measure = () => setSize(el.clientWidth)
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [at, phase === 'write'])

  const started = useRef(false)
  const begin = useCallback((written: boolean) => {
    if (started.current) return
    started.current = true
    byHand.current = written
    // The second tap of a double tap on "Gọi ra" must not skip what it asked for.
    if (!written) armedAt.current = performance.now() + ARM_MS
    meet(persona.id)
    setBeads([])
    setPhase(prefersReducedMotion() ? 'born' : 'melt')
  }, [persona.id])

  // One character done: the next one of the word, or the ink starts to run.
  const next = useRef(0)
  const completed = useCallback(() => {
    window.clearTimeout(next.current)
    next.current = window.setTimeout(() => {
      if (at < chars.length - 1) {
        setAt(at + 1)
        setBeads([])
      } else begin(true)
    }, at < chars.length - 1 ? 450 : 120)
  }, [at, chars.length, begin])
  useEffect(() => () => window.clearTimeout(next.current), [])

  const stroke = (n: number) => {
    const g = glyphsAt(chars, size, true)[chars.length - 1]
    const median = cachedStrokeData(chars[at])?.medians[n]
    if (!median || !size) return
    const { s, tx, ty } = geometry({ ...g, x: 0, y: 0, size })
    const [x, y] = median[median.length - 1]
    setBeads((b) => [...b.slice(-3), { x: tx + x * s, y: ty - y * s, n }])
  }

  /** "Gọi ra": the same, without writing. */
  const call = async () => {
    if (calling) return
    setCalling(true)
    const ctrl = new AbortController()
    const t = window.setTimeout(() => ctrl.abort(), DATA_MS)
    await Promise.all(chars.map((h) => cachedStrokeData(h) ?? fetchStrokeData(h, ctrl.signal).catch(() => null)))
    window.clearTimeout(t)
    if (alive.current) begin(false)
  }

  // The ink. Its last frame stays until the drawing has arrived to take its place.
  useEffect(() => {
    if (phase !== 'melt' || !canvas.current || !stage.current || !size) return
    const css = getComputedStyle(stage.current)
    const value = (name: string) => css.getPropertyValue(name).trim()
    const draw = createMelt(canvas.current, glyphsAt(chars, size, byHand.current), size, { ink: value('--ink'), muc: value('--muc-ink'), font: value('--font-han') })
    let frame = 0
    let from = 0
    let splashed = false
    draw(0)
    const tick = (now: number) => {
      from ||= now
      const t = now - from
      if (!splashed && t >= MELT.fall) {
        splashed = true
        sfx.squirt()
        haptic.stamp()
      }
      draw(Math.min(t, MELT.swell))
      if (t < MELT.swell) frame = requestAnimationFrame(tick)
      else setPhase('born')
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
  }, [phase, size, chars])

  // Reduced motion: the written character only fades away while they fade in.
  useEffect(() => {
    if (!calm || phase !== 'born' || !canvas.current || !stage.current || !size) return
    const css = getComputedStyle(stage.current)
    const ink = css.getPropertyValue('--ink').trim()
    createMelt(canvas.current, glyphsAt(chars, size, byHand.current), size, { ink, muc: ink, font: css.getPropertyValue('--font-han').trim() })(0)
  }, [calm, phase, size, chars])

  // Eyes, face, words.
  const arrived = who !== undefined
  useEffect(() => {
    if (phase !== 'born' || !arrived) return
    const a = window.setTimeout(() => setFace(true), calm ? 0 : FACE_MS)
    const b = window.setTimeout(() => setPhase('done'), calm ? 320 : WORDS_MS)
    return () => {
      window.clearTimeout(a)
      window.clearTimeout(b)
    }
  }, [phase, arrived, calm])

  const moving = phase === 'melt' || phase === 'born'
  const skip = useCallback(() => {
    if (performance.now() < armedAt.current) return
    setFace(true)
    setPhase('done')
  }, [])
  useEffect(() => {
    if (!moving) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === 'Tab' || e.ctrlKey || e.metaKey || e.altKey || e.key === 'Shift') return
      e.preventDefault()
      e.stopPropagation()
      if (!e.repeat) skip()
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => window.removeEventListener('keydown', onKey, { capture: true })
  }, [moving, skip])

  useEffect(() => {
    if (phase !== 'done') return
    armedAt.current = performance.now() + ARM_MS
    primary.current?.focus({ preventScroll: true })
    // A key still held from the skip repeats on whatever has the focus now.
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat && (e.key === 'Enter' || e.key === ' ')) e.preventDefault()
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => window.removeEventListener('keydown', onKey, { capture: true })
  }, [phase])

  const line = useMemo(() => {
    const lines = who?.voice.meet.filter((l) => !l.includes('{')) ?? []
    return lines.length ? lines[Math.floor(Math.random() * lines.length)] : persona.catchphrase
  }, [who, persona.catchphrase])
  const look = useMemo(() => (who ? arriving(who) : null), [who])
  const shown = phase === 'born' || phase === 'done'
  const box = bornBox(size)
  const press = (act: () => void) => () => {
    if (performance.now() >= armedAt.current) act()
  }
  const writing = phase === 'write'
  const done = phase === 'done'
  const small = glyphsAt(chars, size, true).slice(0, at)

  return (
    <>
      <div className="pm-body cast-summon" onClick={moving ? skip : undefined} data-phase={phase}>
        <div className="cast-summon-head">
          <p className="cast-summon-word">
            <span lang="zh">{persona.hanzi}</span>
            <span className="cast-py">{reading.pinyin}</span>
            <b>{reading.hanViet}</b>
          </p>
          <p className="cast-summon-note">
            {done
              ? 'Dấu của bạn đã đóng trong Sổ Họ Mực.'
              : chars.length > 1 && writing
                ? `Viết chữ thứ ${at + 1} trên ${chars.length}: ${chars[at]}. Sai nét cũng không sao.`
                : writing ? 'Viết chữ này để gọi người trong chữ ra. Sai nét cũng không sao.' : 'Chạm để xem ngay.'}
          </p>
        </div>

        <div className="cast-writing" ref={stage}>
          {writing ? (
            <WriterCanvas key={chars[at]} hanzi={chars[at]} defaultMode="quiz" ritual onStroke={stroke} onCompleteQuiz={completed} />
          ) : (
            // The same square without the writer, so nothing moves when the writing ends.
            <div className="st-stage">
              <div className="st-tianzige">
                <svg className="st-tianzige-grid" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                  <path d="M0 0 100 100M100 0 0 100M50 0V100M0 50H100" />
                </svg>
              </div>
            </div>
          )}
          <div className="cast-layer" style={{ width: size, height: size }}>
            {writing && (
              <svg className="cast-inked" viewBox={`0 0 ${size || 1} ${size || 1}`} aria-hidden="true">
                {small.map((g) => <Inked key={g.hanzi} g={g} />)}
                {beads.map((b) => <circle key={`${at}-${b.n}`} className="cast-bead" cx={b.x} cy={b.y} r={size / 42} style={{ transformOrigin: `${b.x}px ${b.y}px` }} />)}
              </svg>
            )}
            {(phase === 'melt' || (calm && shown)) && <canvas ref={canvas} className={`cast-melt${calm ? ' is-leaving' : byHand.current ? '' : ' is-called'}`} aria-hidden="true" />}
            {shown && arrived && (
              <span className={`cast-born${calm ? ' is-calm' : ''}`} style={{ left: box.left, top: box.top } as CSSProperties}>
                <LivingMuc cast={look} mood={face ? 'own' : 'idle'} size={box.height} still={calm} />
              </span>
            )}
          </div>
        </div>

        <div className="cast-words">
          {done && (
            <>
              <h3 className="cast-words-name">{persona.name}</h3>
              <p className="cast-bubble">{line}</p>
              {who === null && <p className="cast-summon-note">Chưa tải được hình của {persona.name}, Mực đứng tạm.</p>}
            </>
          )}
        </div>
        <p className="sr-only" role="status">{done ? `${persona.name} đã đến. ${line}` : ''}</p>
      </div>

      {(writing || done) && (
        <div className="pm-foot">
          {writing ? (
            <>
              <span className="pm-foot-start cast-foot-note">Không tiện viết?</span>
              <button type="button" ref={callButton} className="pm-btn" onClick={call} disabled={calling} data-autofocus aria-label={`Gọi ra ${persona.hanzi}, không cần viết`}>
                {calling ? 'Đang gọi…' : 'Gọi ra'}
              </button>
            </>
          ) : (
            <>
              <button type="button" className="pm-btn pm-btn-ghost" onClick={press(onLater)}>Để sau</button>
              <button
                type="button"
                ref={primary}
                className="pm-btn pm-btn-primary"
                onClick={press(() => {
                  setOnDuty(persona.id)
                  onSeated()
                })}
              >
                Mời ngồi ghế
              </button>
            </>
          )}
        </div>
      )}
      {moving && <div className="pm-foot cast-foot-wait" onClick={skip} aria-hidden="true" />}
    </>
  )
}
