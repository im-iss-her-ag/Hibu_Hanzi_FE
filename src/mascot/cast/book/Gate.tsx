// The gate of a realm. Whoever keeps it stands in the lit doorway, only a shade with two eyes until they are called by
// name, and asks ten things about the people met there. Eight right open it; a wrong one costs nothing but the answer,
// and it can be tried again at once. Its own chunk.
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { Check, X } from 'lucide-react'
import type { BundleCharacter } from '../../../core'
import { TonePinyin } from '../../../components/TonePinyin'
import { sfx } from '../../../motion/sfx'
import { haptic } from '../../../utils/haptic'
import { tellMuc } from '../../bus'
import { LivingMuc, type SoulMood } from '../../soul/rig'
import { getDeeds, note } from '../deeds'
import { useCast } from '../duty'
import { person, type Person } from '../people'
import { REALMS } from '../roster'
import { realmOf } from '../types'
import type { Unlock } from '../unlock'
import { askedAt, PASS, questions, QUESTIONS, type Ask } from './gate'
import './gate.css'

const ON_MS = 900
/** A key still held, or the second tap of a double one, must not answer the next question. */
const ARM_MS = 220
const ASKED: Record<Ask, string> = { nghia: 'Chữ này nghĩa là gì?', hanviet: 'Âm Hán Việt của chữ này?', pinyin: 'Chữ này đọc thế nào?', chu: 'Chữ nào mang nghĩa này?' }
const pick = (lines: readonly string[] | undefined, n: number) => (lines?.length ? lines[n % lines.length] : '')

export default function Gate({ u, characters, onSummon, onStudy, onBack }: {
  u: Unlock
  characters: readonly BundleCharacter[]
  /** The gate stands open and the character is known: they can be called. */
  onSummon: () => void
  onStudy?: (hanzi: string) => void
  onBack: () => void
}) {
  const realm = realmOf(u.id)
  const { met } = useCast()
  const [round, setRound] = useState(0)
  // Drawn anew for every try; who is met does not change while standing here.
  const asked = useMemo(() => questions(askedAt(realm, met), characters), [realm, round, characters]) // eslint-disable-line react-hooks/exhaustive-deps
  const [who, setWho] = useState<Person | null>(null)
  const [at, setAt] = useState(-1)
  const [picked, setPicked] = useState<number | null>(null)
  const [right, setRight] = useState<readonly boolean[]>([])
  const armed = useRef(0)
  const main = useRef<HTMLButtonElement>(null)
  const q = at >= 0 && at < asked.length ? asked[at] : null
  const over = at >= asked.length && at >= 0
  const score = right.filter(Boolean).length
  const passed = over && score >= PASS
  const gate = who?.voice.gate

  useEffect(() => {
    let alive = true
    void person(u.id).then((p) => alive && setWho(p))
    return () => {
      alive = false
    }
  }, [u.id])

  const next = useCallback(() => {
    armed.current = performance.now() + ARM_MS
    setPicked(null)
    setAt((n) => n + 1)
  }, [])
  const answer = useCallback((i: number) => {
    if (!q || picked !== null || performance.now() < armed.current) return
    const ok = i === q.right
    setPicked(i)
    setRight((r) => [...r, ok])
    if (ok) sfx.right()
    else {
      sfx.wrong()
      haptic.error()
    }
    tellMuc({ type: 'answer', where: 'quiz', right: ok })
  }, [q, picked])
  // Right: on to the next one. Wrong: the answer stays until it has been read.
  useEffect(() => {
    if (picked === null || picked !== q?.right) return
    const t = window.setTimeout(next, ON_MS)
    return () => window.clearTimeout(t)
  }, [picked, q, next])
  useEffect(() => {
    if (!over) return
    tellMuc({ type: 'session', where: 'quiz', right: score, total: asked.length })
    if (score < PASS) return
    sfx.stamp()
    haptic.stamp()
    const { gate: open } = getDeeds()
    if (!open.includes(realm)) note({ gate: [...open, realm] })
  }, [over]) // eslint-disable-line react-hooks/exhaustive-deps
  const wrong = picked !== null && picked !== q?.right
  useEffect(() => {
    if (at < 0 || over || wrong) main.current?.focus({ preventScroll: true })
  }, [at < 0, over, wrong]) // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.repeat || e.ctrlKey || e.metaKey || e.altKey) return
      const n = Number(e.key)
      if (n >= 1 && n <= 4) answer(n - 1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [answer])

  const line = !gate ? '' : over ? (passed ? gate.pass : gate.fail) : picked === null ? (at <= 0 ? gate.open : '') : pick(wrong ? gate.wrong : gate.right, at)
  const mood: SoulMood = over ? (passed ? 'happy' : 'tender') : picked === null ? 'idle' : wrong ? 'think' : 'happy'
  const again = () => {
    setRound((n) => n + 1)
    setRight([])
    setPicked(null)
    armed.current = performance.now() + ARM_MS
    setAt(0)
  }
  const ready = u.state === 'ready'
  const lesson = u.state === 'locked' ? u.missing[0] : undefined

  return (
    <>
      <div className="pm-body cast-gate">
        <div className="cast-doorway" data-open={passed || undefined}>
          <span className="cast-doorlight" aria-hidden="true" />
          {who && (
            <span className="gate-shade">
              <LivingMuc cast={who.look} mood={mood} size={118} />
              <LivingMuc cast={who.look} mood={mood} size={118} className="is-eyes" />
            </span>
          )}
          {line && <p className="cast-bubble" key={line} aria-live="polite">{line}</p>}
        </div>

        {at >= 0 && (
          <ol className="cast-ticks" aria-label={`Đúng ${score} trên ${QUESTIONS}`}>
            {asked.map((_, i) => <li key={i} data-is={right[i] === undefined ? (i === at ? 'now' : undefined) : right[i] ? 'right' : 'wrong'} />)}
          </ol>
        )}

        {at < 0 && (
          <div className="cast-gate-say">
            <h3 className="cast-words-name">Cửa vực {REALMS[realm - 1]}</h3>
            <p>{QUESTIONS} câu về chữ của những người đã có dấu của bạn ở đây. Đúng {PASS} là cửa mở. Trượt thì thử lại ngay, không mất gì.</p>
          </div>
        )}

        {q && (
          <div className="cast-quiz">
            <p className="cast-sub">{ASKED[q.ask]}</p>
            <p className={q.ask === 'chu' ? 'cast-quiz-means' : 'cast-quiz-han'} lang={q.ask === 'chu' ? undefined : 'zh'}>{q.shown}</p>
            <div className="cast-options" data-ask={q.ask}>
              {q.options.map((o, i) => (
                <button
                  key={o}
                  type="button"
                  className="pm-btn"
                  aria-disabled={picked !== null || undefined}
                  data-is={picked === null ? undefined : i === q.right ? 'right' : i === picked ? 'wrong' : 'rest'}
                  onClick={() => answer(i)}
                  lang={q.ask === 'chu' ? 'zh' : undefined}
                >
                  {q.ask === 'pinyin' ? <TonePinyin pinyin={o} /> : o}
                  {picked !== null && i === q.right && <Check size={16} aria-label="đúng" />}
                  {i === picked && i !== q.right && <X size={16} aria-label="sai" />}
                </button>
              ))}
            </div>
          </div>
        )}

        {over && (
          <div className="cast-gate-say" role="status">
            <h3 className="cast-words-name">{passed ? 'Cửa mở rồi' : `Đúng ${score}, cần ${PASS}`}</h3>
            <p>
              {!passed ? 'Câu sai nào cũng vừa được xem đáp án, lần sau dễ hơn.'
                : ready ? 'Giờ chỉ còn viết tên người giữ cửa là có dấu.'
                  : <>Học nốt <span lang="zh">{u.state === 'locked' ? u.missing.join('、') : u.hanzi}</span> là viết được tên người giữ cửa.</>}
            </p>
          </div>
        )}
      </div>

      <div className="pm-foot">
        <button type="button" className="pm-btn pm-foot-start" onClick={onBack}>{over && !passed ? 'Để sau' : 'Quay lại'}</button>
        {at < 0 && <button type="button" ref={main} className="pm-btn pm-btn-primary" onClick={next} disabled={!asked.length} data-autofocus>Bắt đầu</button>}
        {wrong && <button type="button" ref={main} className="pm-btn pm-btn-primary" onClick={next}>Tiếp</button>}
        {over && !passed && <button type="button" ref={main} className="pm-btn pm-btn-primary" onClick={again}>Thử lại</button>}
        {passed && ready && <button type="button" ref={main} className="pm-btn pm-btn-primary" onClick={onSummon}>Viết tên</button>}
        {passed && lesson && onStudy && <button type="button" ref={main} className="pm-btn pm-btn-primary" onClick={() => onStudy(lesson)}>Mở chữ <span lang="zh">{lesson}</span></button>}
      </div>
    </>
  )
}
