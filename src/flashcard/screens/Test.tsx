import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { ArrowLeft, ArrowRight } from 'lucide-react'
import { useModalDialog } from '../../utils/useModalA11y'
import { Muc } from '../../mascot/Muc'
import { inkBurst } from '../../motion/fx'
import { usePlayPrefs } from '../../motion/prefs'
import { sfx } from '../../motion/sfx'
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { haptic } from '../../utils/haptic'
import { whenQuiet } from '../feel'
import type { PointResult, Question, Word, WordExample } from '../engine/types'
import { buildTest } from '../engine/questions'
import { Cloze } from '../questions/Cloze'
import { Order } from '../questions/Order'
import { Match3 } from '../questions/Match3'
import { Listen } from '../questions/Listen'
import { MeaningPick } from '../questions/MeaningPick'

interface Props {
  words: Word[]
  /** null = examples unavailable (offline path). */
  examples: Map<string, WordExample[]> | null
  /** All words of the level (distractor pool). */
  pool: Word[]
  onFinish: (points: PointResult[], total: number) => void
  onExit: () => void
}

const AUTO_MS = 900
/** Height the result bar and Mực's head take at the bottom of the screen. */
const BAR_ROOM = 124
/** Right answers in a row before the bar says so. */
const STREAK_SHOWN = 3

/** The question that was just answered leaves to the left, as a copy, while the next one comes in. */
function sendOff(from: Element | null, to: HTMLElement | null) {
  if (!from || !to || prefersReducedMotion()) return
  const copy = from.cloneNode(true) as HTMLElement
  for (const n of copy.querySelectorAll('[data-tile], [data-flip], [data-col]')) {
    for (const a of ['data-tile', 'data-flip', 'data-col']) n.removeAttribute(a)
  }
  to.replaceChildren(copy)
  copy.animate([{ translate: '0', opacity: 1 }, { translate: '-48px', opacity: 0 }], { duration: 100, easing: 'cubic-bezier(0,0,.2,1)', fill: 'forwards' })
    .finished.then(() => copy.remove(), () => copy.remove())
}

function announce(q: Question, pts: PointResult[]): string {
  if (pts.every((p) => p.correct)) return 'Đúng'
  switch (q.kind) {
    case 'cloze':
    case 'order':
      return `Sai, đáp án: ${q.answer}`
    case 'listen':
    case 'meaning':
      return `Sai, đáp án: ${q.word.word} ${q.word.pinyin}`
    case 'match': {
      const bad = pts.filter((p) => !p.correct).map((p) => p.word)
      return `Còn sai ${bad.length} từ: ${bad.join(', ')}`
    }
  }
}

export function Test({ words, examples, pool, onFinish, onExit }: Props) {
  const plan = useMemo(() => buildTest({ words, examples, pool, rng: Math.random }), []) // eslint-disable-line react-hooks/exhaustive-deps
  const [idx, setIdx] = useState(0)
  const [points, setPoints] = useState<PointResult[]>([])
  const [resolved, setResolved] = useState<PointResult[] | null>(null)
  const [confirming, setConfirming] = useState(false)
  const resolvedRef = useRef<PointResult[] | null>(null)
  const pointsRef = useRef<PointResult[]>([])
  const headRef = useRef<HTMLDivElement>(null)
  const exitRef = useRef<HTMLDivElement>(null)
  const streakRef = useRef(0)
  /** Drops a verdict sound still waiting for the spoken word to end. */
  const hush = useRef(() => {})
  useEffect(() => () => hush.current(), [])
  const [streak, setStreak] = useState(0)
  const { mascot } = usePlayPrefs()
  const nextRef = useRef<HTMLButtonElement>(null)

  const q = plan.questions[idx]
  const answered = points.length
  const allRight = resolved !== null && resolved.every((p) => p.correct)

  const onResolve = useCallback((pts: PointResult[]) => {
    if (resolvedRef.current) return
    resolvedRef.current = pts
    pointsRef.current = [...pointsRef.current, ...pts]
    setPoints(pointsRef.current)
    setResolved(pts)
    const ok = pts.every((p) => p.correct)
    streakRef.current = ok ? streakRef.current + 1 : 0
    setStreak(streakRef.current)
    // The match question sounds each triple as it goes.
    if (q.kind === 'match') return
    if (ok) haptic.tap()
    else haptic.error()
    const n = streakRef.current
    hush.current = whenQuiet(ok ? () => sfx.right(n) : sfx.wrong)
  }, [q])

  const next = useCallback(() => {
    if (!resolvedRef.current) return
    resolvedRef.current = null
    setResolved(null)
    if (idx + 1 >= plan.questions.length) onFinish(pointsRef.current, plan.total)
    else {
      sendOff(headRef.current?.firstElementChild ?? null, exitRef.current)
      headRef.current?.closest('.fc-root')?.scrollTo(0, 0)
      setIdx(idx + 1)
    }
  }, [idx, plan, onFinish])

  // Correct → move on by itself; Tiếp / Enter / a click on the feedback skip the wait.
  useEffect(() => {
    if (!allRight || confirming) return
    const t = window.setTimeout(next, AUTO_MS)
    return () => window.clearTimeout(t)
  }, [allRight, confirming, next])

  // Focus: the Tiếp button after answering (Enter works natively), the prompt after moving on.
  useEffect(() => {
    if (resolved) nextRef.current?.focus({ preventScroll: true })
  }, [resolved])
  // Keep the right answer clear of the bar, and splash ink from it when it was the learner's own.
  useEffect(() => {
    if (!resolved) return
    const answer = headRef.current?.querySelector('.fc-option.is-correct, .fc-answer-row, .fc-match')
    const scroller = answer?.closest('.fc-root')
    if (!answer || !scroller) return
    const hidden = answer.getBoundingClientRect().bottom + BAR_ROOM - scroller.getBoundingClientRect().bottom
    if (hidden > 0) scroller.scrollBy(0, hidden)
    // The match grid has already splashed triple by triple.
    if (resolved.every((p) => p.correct) && !answer.matches('.fc-match')) inkBurst(answer, { count: 6, spread: 64 })
  }, [resolved])
  useEffect(() => {
    headRef.current?.focus({ preventScroll: true })
  }, [idx])

  useEffect(() => {
    if (!resolved || confirming) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Enter' || e.repeat) return
      const tag = (e.target as HTMLElement | null)?.tagName
      if (tag === 'BUTTON' || tag === 'A' || tag === 'INPUT') return
      e.preventDefault()
      next()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [resolved, confirming, next])

  const mood = !allRight ? 'oops' : streak === 5 || streak === 10 ? 'cheer' : 'happy'

  const exit = () => (answered >= 1 ? setConfirming(true) : onExit())

  const common = { paused: confirming, onResolve }
  const body = (() => {
    switch (q.kind) {
      case 'cloze': return <Cloze key={q.id} q={q} {...common} />
      case 'order': return <Order key={q.id} q={q} {...common} />
      case 'match': return <Match3 key={q.id} q={q} {...common} />
      case 'listen': return <Listen key={q.id} q={q} {...common} />
      case 'meaning': return <MeaningPick key={q.id} q={q} {...common} />
    }
  })()

  return (
    <div className="fc-wrap">
      <div className="fc-topbar">
        <button type="button" className="fc-btn fc-btn-ghost" onClick={exit}>
          <ArrowLeft size={18} aria-hidden="true" /> Thoát
        </button>
        <span className="fc-progress-label" aria-label={`Đã trả lời ${answered} trên ${plan.total} điểm`}>{answered}/{plan.total}</span>
      </div>
      <div className="fc-bar fc-bar-spring" aria-hidden="true"><span style={{ transform: `scaleX(${answered / plan.total})` }} /></div>
      {plan.offline && <p className="fc-notice">Không tải được câu ví dụ nên bài kiểm tra chỉ gồm câu hỏi về từ.</p>}

      <div className="fc-live" role="status" aria-live="polite">
        {resolved ? announce(q, resolved) : ''}
        {resolved && allRight && streak >= STREAK_SHOWN ? `, ${streak} câu liền` : ''}
      </div>

      <div className="fc-stage">
        <div className="fc-test-body" ref={headRef} tabIndex={-1} onClick={(e) => {
          if (allRight && !(e.target as HTMLElement).closest('button')) next()
        }}>
          {body}
        </div>
        <div className="fc-exit" ref={exitRef} aria-hidden="true" inert />
      </div>

      {resolved && (
        <div className={`fc-result-bar ${allRight ? 'is-correct' : 'is-wrong'}${mascot ? ' has-muc' : ''}`}>
          {mascot && (
            <span className="fc-peek" aria-hidden="true">
              <Muc mood={mood} size={56} look={{ x: -0.7, y: 0.6 }} />
            </span>
          )}
          <strong>{allRight ? 'Đúng' : 'Chưa đúng'}</strong>
          {allRight && streak >= STREAK_SHOWN && <span className="fc-streak pl-pop" aria-hidden="true">{streak} câu liền</span>}
          <button ref={nextRef} type="button" className="fc-btn fc-btn-primary" onClick={next}>
            {idx + 1 >= plan.questions.length ? 'Xem kết quả' : 'Tiếp'} <ArrowRight size={18} aria-hidden="true" />
          </button>
        </div>
      )}

      {confirming && <ExitConfirm answered={answered} onStay={() => setConfirming(false)} onLeave={onExit} />}
    </div>
  )
}

function ExitConfirm({ answered, onStay, onLeave }: { answered: number; onStay: () => void; onLeave: () => void }) {
  const { ref, titleId, dialogProps } = useModalDialog<HTMLDivElement>(onStay)
  return (
    <div className="pm-backdrop" onClick={onStay}>
      <div ref={ref} {...dialogProps} className="pm-dialog pm-sm" onClick={(e) => e.stopPropagation()}>
        <div className="pm-header">
          <h2 className="pm-title" id={titleId}>Thoát bài kiểm tra?</h2>
        </div>
        <div className="pm-body">
          <p>Bạn đã trả lời {answered} câu. Thoát bây giờ sẽ không lưu kết quả lần này.</p>
        </div>
        <div className="pm-foot">
          <button type="button" className="pm-btn" onClick={onLeave}>Thoát</button>
          <button type="button" className="pm-btn pm-btn-primary" autoFocus onClick={onStay}>Làm tiếp</button>
        </div>
      </div>
    </div>
  )
}
