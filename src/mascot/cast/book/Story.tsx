// Mực Mất Chữ, told on a small stage: one of them at a time, one line at a time, at the learner's own pace. First
// the acts with the clues found so far; then an act; then its clue, and its character to go and study.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { BundleCharacter } from '../../../core'
import { primaryReading } from '../../../core/lookup'
import { TonePinyin } from '../../../components/TonePinyin'
import { sfx } from '../../../motion/sfx'
import { LivingMuc } from '../../soul/rig'
import { useDeeds } from '../deeds'
import { useCast } from '../duty'
import { lookOf } from '../people'
import { REALMS } from '../roster'
import type { CastLook } from '../types'
import { ACTS, nextAct } from './acts'
import { Chevron } from './chevron'
import { Scene } from './scenes'
import { STORY, type Line, type Speaker } from './story'
import './story.css'

/** A tap that opened an act, or chose an answer, must not also turn the page. */
const ARM_MS = 250

interface StoryProps {
  characters: readonly BundleCharacter[]
  onStudy?: (hanzi: string) => void
  onRead: (act: number) => void
}

export default function Story({ characters, onStudy, onRead }: StoryProps) {
  const { story: read } = useDeeds()
  const { met } = useCast()
  const next = nextAct(met, read)
  const [act, setAct] = useState<number | null>(null)
  const close = useCallback(() => setAct(null), [])
  if (act !== null) return <Play key={act} act={act} characters={characters} onStudy={onStudy} onRead={onRead} onClose={close} onNext={nextAct(met, Math.max(read, act)) === act + 1 ? () => setAct(act + 1) : undefined} />

  return (
    <>
      <div className="pm-body cast-acts">
        <p className="cast-lead">Con mực nào trong họ cũng biết mình sinh ra từ chữ nào. Trừ một con.</p>
        <ol>
          {ACTS.map((title, i) => {
            const n = i + 1
            const open = n <= read || n === next
            return (
              <li key={title} data-read={n <= read || undefined} data-next={n === next || undefined}>
                <button type="button" disabled={!open} onClick={() => setAct(n)}>
                  <span className="cast-act-n" aria-hidden="true">{n}</span>
                  <span className="cast-me-text">
                    <b><span className="sr-only">Hồi {n}: </span>{open ? title : REALMS[i]}</b>
                    {n <= read + 1 && (
                      <span className="cast-sub">{n <= read ? STORY[i].clue : n === next ? 'Chưa đọc' : `Gặp một người ở vực ${REALMS[i]} để đọc tiếp`}</span>
                    )}
                  </span>
                  {open && <Chevron size={18} />}
                </button>
              </li>
            )
          })}
        </ol>
        <p className="cast-more">Ba hồi cuối còn đang viết.</p>
      </div>
      {next && (
        <div className="pm-foot">
          <button type="button" className="pm-btn pm-btn-primary" onClick={() => setAct(next)} autoFocus>Đọc hồi {next}</button>
        </div>
      )}
    </>
  )
}

function Play({ act, characters, onStudy, onRead, onClose, onNext }: StoryProps & { act: number; onClose: () => void; onNext?: () => void }) {
  const { han, clue, beats } = STORY[act - 1]
  // The act as it unrolls: an answer puts its own lines in.
  const [chosen, setChosen] = useState<readonly Line[]>([])
  const script = useMemo(() => beats.flatMap((b) => ('ask' in b ? [b, ...chosen] : [b])), [beats, chosen])
  const [at, setAt] = useState(0)
  const [looks, setLooks] = useState<Partial<Record<number, { look: CastLook; name: string }>>>({})
  const armed = useRef(0)
  const primary = useRef<HTMLButtonElement>(null)
  const done = at >= script.length
  const beat = done ? null : script[at]

  useEffect(() => {
    let alive = true
    const ids = new Set(beats.flatMap((b) => ('ask' in b ? [] : [b.by])).filter((b): b is Exclude<Speaker, 0 | null> => !!b))
    for (const id of ids) void lookOf(id).then((l) => l && alive && setLooks((s) => ({ ...s, [id]: l })))
    return () => {
      alive = false
    }
  }, [beats])
  useEffect(() => {
    if (done) onRead(act)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [done])

  const go = useCallback(() => {
    if (performance.now() < armed.current || (beat && 'ask' in beat)) return
    if (at === script.length - 1) sfx.stamp()
    setAt((n) => Math.min(n + 1, script.length))
  }, [beat, at, script.length])
  useEffect(() => {
    armed.current = performance.now() + ARM_MS
  }, [act])
  // The button stays where it is from line to line, so the focus does too.
  useEffect(() => primary.current?.focus({ preventScroll: true }), [beat && 'ask' in beat, done]) // eslint-disable-line react-hooks/exhaustive-deps

  // What stands on the stage stays there while a question is asked.
  const upTo = script.slice(0, at + 1).filter((b): b is Line => !('ask' in b))
  const line = upTo.at(-1)!
  const turned = upTo.some((l) => l.turn)
  const large = done ? han : beat && !('ask' in beat) ? beat.han : undefined
  const by = line.by
  const someone = by ? looks[by] : null
  const name = by === 0 ? 'Mực' : someone?.name

  return (
    <>
      <div className="pm-body cast-play" data-act={act} onClick={done ? undefined : go}>
        <div className="cast-stage-art" data-turned={turned || undefined}>
          <Scene act={act} />
          {!done && <span className="cast-far-along" aria-hidden="true" style={{ ['--p' as string]: (at + 1) / script.length }} />}
          {large ? (
            <div className="cast-big" key={large}>
              {Array.from(large).map((h) => <Big key={h} hanzi={h} characters={characters} />)}
            </div>
          ) : by !== null && !done && (by === 0 || someone) && (
            <div className="cast-actor" key={by} data-from={by === 0 ? 'left' : 'right'}>
              <LivingMuc cast={by === 0 ? null : someone!.look} mood={line.mood} size={150} />
            </div>
          )}
        </div>

        <div className="cast-say" aria-live="polite">
          {done ? (
            <>
              <p className="cast-clue-head">Manh mối thứ {['nhất', 'hai', 'ba', 'tư', 'năm', 'sáu', 'bảy'][act - 1]}</p>
              <p className="cast-clue">{clue}</p>
            </>
          ) : beat && 'ask' in beat ? (
            <p className="cast-tell">{beat.ask}</p>
          ) : (
            <>
              {name && <p className="cast-by">{name}</p>}
              <p key={at} className={by === null ? 'cast-tell' : 'cast-line'}>{line.say}</p>
            </>
          )}
        </div>

        {beat && 'ask' in beat && (
          <div className="cast-answers">
            {beat.answers.map(([label, ...then], i) => (
              <button
                key={label}
                type="button"
                className="pm-btn"
                autoFocus={i === 0}
                onClick={(e) => {
                  e.stopPropagation()
                  armed.current = performance.now() + ARM_MS
                  setChosen(then)
                  setAt((n) => n + 1)
                }}
              >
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
            {onStudy && <button type="button" className="pm-btn" onClick={() => onStudy(Array.from(han)[0])}>Mở chữ <span lang="zh">{Array.from(han)[0]}</span></button>}
            {onNext && <button type="button" ref={primary} className="pm-btn pm-btn-primary" onClick={onNext}>Hồi {act + 1}</button>}
          </>
        ) : (
          <>
            <button type="button" className="pm-btn pm-foot-start" onClick={onClose}>Dừng ở đây</button>
            {!(beat && 'ask' in beat) && <button type="button" ref={primary} className="pm-btn pm-btn-primary" onClick={go}>Tiếp</button>}
          </>
        )}
      </div>
    </>
  )
}

function Big({ hanzi, characters }: { hanzi: string; characters: readonly BundleCharacter[] }) {
  const c = characters.find((x) => x.hanzi === hanzi)
  const r = c && primaryReading(c)
  return (
    <span className="cast-big-one">
      <span lang="zh">{hanzi}</span>
      {r && <span className="cast-big-read"><TonePinyin pinyin={r.pinyin} /> <b>{r.hanViet}</b></span>}
    </span>
  )
}
