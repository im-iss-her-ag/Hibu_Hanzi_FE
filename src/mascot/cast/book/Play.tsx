// The stage: one of them at a time, one line at a time, at the learner's own pace. An act of Mực Mất Chữ and a side
// story are played the same way; only the last act hands the learner the brush, and only the side stories speak Chinese.
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from 'react'
import { Volume2 } from 'lucide-react'
import type { BundleCharacter } from '../../../core'
import { primaryReading } from '../../../core/lookup'
import { TonePinyin } from '../../../components/TonePinyin'
import { sfx } from '../../../motion/sfx'
import { haptic } from '../../../utils/haptic'
import { speakChinese, stopChinese } from '../../../utils/speech'
import { toneOf } from '../../../utils/tone'
import { LivingMuc } from '../../soul/rig'
import { lookOf } from '../people'
import type { CastLook } from '../types'
import { Scene } from './scenes'
import type { Beat, Line } from './story'
import type { Writer } from './Summon'

/** A tap that opened an act, or chose an answer, must not also turn the page. */
const ARM_MS = 250
/** The finished character is looked at for a moment before the story goes on. */
const WRITTEN_MS = 700

const isLine = (b: Beat | null | undefined): b is Line => !!b && 'by' in b

interface PlayProps {
  /** Whose stage: the scene of this act or realm. */
  place: number
  beats: readonly Beat[]
  characters: readonly BundleCharacter[]
  writer: Writer
  /** What stays on the stage and under it once all is said. */
  end: { han?: string; pair?: readonly [number, number]; head: string; text: string }
  onDone: () => void
  onClose: () => void
  /** The buttons at the end, after "Các hồi". */
  children?: ReactNode
}

export function Play({ place, beats, characters, writer: WriterCanvas, end, onDone, onClose, children }: PlayProps) {
  // The act as it unrolls: an answer puts its own lines in.
  const [chosen, setChosen] = useState<readonly Line[]>([])
  const script = useMemo(() => beats.flatMap((b): Beat[] => ('ask' in b ? [b, ...chosen] : [b])), [beats, chosen])
  const [at, setAt] = useState(0)
  const [looks, setLooks] = useState<Partial<Record<number, { look: CastLook; name: string }>>>({})
  const [strokes, setStrokes] = useState(0)
  const armed = useRef(0)
  const primary = useRef<HTMLButtonElement>(null)
  const done = at >= script.length
  const beat: Beat | null = done ? null : script[at]
  const ask = beat && 'ask' in beat ? beat : null
  const write = beat && 'write' in beat ? beat : null

  useEffect(() => {
    let alive = true
    const ids = new Set(beats.filter(isLine).map((b) => b.by).filter((id): id is number => !!id))
    for (const id of ids) void lookOf(id).then((l) => l && alive && setLooks((s) => ({ ...s, [id]: l })))
    return () => {
      alive = false
      stopChinese()
    }
  }, [beats])
  useEffect(() => {
    if (done) onDone()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done])

  const on = useCallback(() => {
    stopChinese()
    armed.current = performance.now() + ARM_MS
    setStrokes(0)
    setAt((n) => n + 1)
  }, [])
  const go = useCallback(() => {
    if (performance.now() < armed.current || !isLine(beat)) return
    if (at === script.length - 1) sfx.stamp()
    stopChinese()
    setAt((n) => n + 1)
  }, [beat, at, script.length])
  useEffect(() => {
    armed.current = performance.now() + ARM_MS
  }, [])
  // The button stays where it is from line to line, so the focus does too.
  useEffect(() => primary.current?.focus({ preventScroll: true }), [!!ask, !!write, done])

  const written = useRef(0)
  useEffect(() => () => window.clearTimeout(written.current), [])
  // Stable: the writer starts over whenever this changes.
  const completed = useCallback(() => {
    haptic.stamp()
    window.clearTimeout(written.current)
    written.current = window.setTimeout(on, WRITTEN_MS)
  }, [on])
  const skip = () => {
    window.clearTimeout(written.current)
    on()
  }

  // What stands on the stage stays there while a question is asked.
  const upTo = script.slice(0, at + 1).filter(isLine)
  const line = upTo.at(-1)!
  const turned = upTo.some((l) => l.turn)
  // From the line after the two halves closed up: his name is on the page.
  const named = upTo.some((l) => l.halves) && !(isLine(beat) && beat.halves)
  const large = done ? end.han : isLine(beat) ? beat.han : undefined
  const by = line.by
  const someone = by ? looks[by] : null
  const name = by === 0 ? 'Mực' : someone?.name

  return (
    <>
      <div className="pm-body cast-play" data-act={place} data-writing={write ? '' : undefined} onClick={isLine(beat) ? go : undefined}>
        {write ? (
          <>
            <p className="cast-tell">{write.say}</p>
            <div className="cast-writing">
              <WriterCanvas key={write.write} hanzi={write.write} defaultMode="quiz" ritual onStroke={() => setStrokes((n) => n + 1)} onCompleteQuiz={completed} />
              {/* It is his name: he cannot look away, and he cannot look. */}
              <span className="cast-watching"><LivingMuc cast={null} mood={!strokes ? 'shy' : strokes < 3 ? 'oops' : 'tender'} size={76} look={{ x: 1, y: 0.2 }} /></span>
            </div>
          </>
        ) : (
          <div className="cast-stage-art" data-turned={turned || undefined} data-named={named || undefined}>
            <Scene act={place} />
            {!done && <span className="cast-far-along" aria-hidden="true" style={{ ['--p' as string]: (at + 1) / script.length }} />}
            {done && named ? (
              // Beside the page with his name on it.
              <div className="cast-actor" data-from="left" data-side="left"><LivingMuc cast={null} mood="tender" size={150} look={{ x: 1, y: -0.8 }} /></div>
            ) : large ? (
              <div className="cast-big" key={large}>
                {Array.from(large).map((h) => <Big key={h} hanzi={h} halves={isLine(beat) ? beat.halves : undefined} characters={characters} />)}
              </div>
            ) : done && end.pair ? (
              end.pair.map((id, i) => looks[id] && (
                <div key={id} className="cast-actor" data-from={i ? 'right' : 'left'} data-side={i ? 'right' : 'left'}>
                  <LivingMuc cast={looks[id]!.look} mood={i ? 'happy' : 'tender'} size={128} />
                </div>
              ))
            ) : by !== null && !done && (by === 0 || someone) && (
              <div className="cast-actor" key={by} data-from={by === 0 ? 'left' : 'right'}>
                <LivingMuc cast={by === 0 ? null : someone!.look} mood={line.mood} size={150} />
              </div>
            )}
          </div>
        )}

        {!write && (
          <div className="cast-say" aria-live="polite">
            {done ? (
              <>
                <p className="cast-clue-head">{end.head}</p>
                <p className="cast-clue">{end.text}</p>
              </>
            ) : ask ? (
              <p className="cast-tell">{ask.ask}</p>
            ) : (
              <>
                {name && <p className="cast-by">{name}</p>}
                {line.zh ? <Said key={at} line={line} /> : <p key={at} className={by === null ? 'cast-tell' : 'cast-line'}>{line.say}</p>}
              </>
            )}
          </div>
        )}

        {ask && (
          <div className="cast-answers">
            {ask.answers.map(([label, ...then], i) => (
              <button key={label} type="button" className="pm-btn" autoFocus={i === 0} onClick={(e) => { e.stopPropagation(); setChosen(then); on() }}>
                {label}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="pm-foot">
        {done ? (
          <>
            <button type="button" className="pm-btn pm-foot-start" onClick={onClose}>Các hồi</button>
            {children}
          </>
        ) : (
          <>
            <button type="button" className="pm-btn pm-foot-start" onClick={onClose}>Dừng ở đây</button>
            {isLine(beat) && <button type="button" ref={primary} className="pm-btn pm-btn-primary" onClick={go}>Tiếp</button>}
            {write && <button type="button" ref={primary} className="pm-btn" onClick={skip}>Không tiện viết</button>}
          </>
        )}
      </div>
    </>
  )
}

/** A line in Chinese: each character with its sound above it, the meaning when it is asked for. */
function Said({ line }: { line: Line }) {
  const [plain, setPlain] = useState(false)
  const sounds = (line.py ?? '').split(/[^\p{L}\p{M}]+/u).filter(Boolean)
  let n = 0
  return (
    <>
      <p className="cast-zh" lang="zh">
        {Array.from(line.zh!).map((h, i) => {
          if (!/\p{Script=Han}/u.test(h)) return <span key={i}>{h}</span>
          const s = sounds[n++] ?? ''
          return <ruby key={i}>{h}<rt className={`py t${toneOf(s)}`}>{s}</rt></ruby>
        })}
      </p>
      <div className="cast-zh-help" onClick={(e) => e.stopPropagation()}>
        <button type="button" className="pm-icon-btn" onClick={() => speakChinese(line.zh!)} aria-label="Nghe câu này" title="Nghe câu này"><Volume2 size={18} /></button>
        {plain ? <p className="cast-zh-means">{line.say}</p> : <button type="button" className="pm-btn" onClick={() => setPlain(true)}>Xem nghĩa</button>}
      </div>
    </>
  )
}

function Big({ hanzi, halves, characters }: { hanzi: string; halves?: Line['halves']; characters: readonly BundleCharacter[] }) {
  const c = characters.find((x) => x.hanzi === hanzi)
  const r = c && primaryReading(c)
  return (
    <span className="cast-big-one" data-joined={halves ? '' : undefined}>
      <span lang="zh">
        {hanzi}
        {halves?.map((h) => <i key={h} aria-hidden="true">{h}</i>)}
      </span>
      {r && <span className="cast-big-read"><TonePinyin pinyin={r.pinyin} /> <b>{r.hanViet}</b></span>}
    </span>
  )
}
