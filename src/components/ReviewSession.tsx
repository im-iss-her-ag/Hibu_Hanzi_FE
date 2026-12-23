import { useCallback, useEffect, useMemo, useRef, useState, type CSSProperties, type PointerEvent as ReactPointerEvent } from 'react'
import { X, Volume2 } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import type { BundleCharacter, Word } from '../core'
import { api } from '../api'
import { primaryReading } from '../core/lookup'
import { useModalDialog } from '../utils/useModalA11y'
import { speakChinese, prefetchChinese } from '../utils/speech'
import { buildQueue, dayKey, grade, isKnown, undoGrade, type GradeUndo, getLearnData, isLeech, isWordKey, NEW_PER_DAY, nextDueAt, SESSION_SIZE, useLearnSelector } from '../learn/srs'
import { TonePinyin } from './TonePinyin'
import { useInsight, usePrefetchInsight } from '../learn-ui/insight'
import { wordPairs } from '../learn-ui/text'
import { Mnemonic, PartsLine } from '../learn-ui/Insight'
import { haptic } from '../utils/haptic'
import { prefersReducedMotion, useSwipe, type SwipeDir } from '../hooks/useSwipe'
import { inkBurst } from '../motion/fx'
import { sfx } from '../motion/sfx'
import { useCountUp } from '../motion/useCountUp'
import { tellMuc } from '../mascot/bus'
import { SessionMuc } from '../mascot/session/SessionMuc'
import { Finale } from '../mascot/Finale'
import { markFor } from '../mascot/SealMark'

interface ReviewSessionProps {
  characters: BundleCharacter[]
  onClose: () => void
  onOpenCharacter?: (hanzi: string) => void
  /** Word list: lets word cards (谢谢, 学生) show pinyin / Hán Việt / meaning. Missing keys fall back to api.getWord. */
  words?: readonly Word[]
  /** Opens the word view for a word card. */
  onOpenWord?: (word: string) => void
}

/** "sau 10 phút", "sau 3 giờ", "ngày mai, 08:30", "sau 5 ngày (03/12)": a date alone hid that it was minutes away. */
function relTime(t: number, now = Date.now()): string {
  const diff = t - now
  if (diff <= 60_000) return 'ngay bây giờ'
  const min = Math.round(diff / 60_000)
  if (min < 60) return `sau ${min} phút`
  const d = new Date(t)
  const hm = d.toLocaleTimeString('vi-VN', { hour: '2-digit', minute: '2-digit' })
  const days = Math.round((new Date(d).setHours(0, 0, 0, 0) - new Date(now).setHours(0, 0, 0, 0)) / 86_400_000)
  if (days === 0) return `sau ${Math.round(min / 60)} giờ (lúc ${hm})`
  if (days === 1) return `ngày mai, lúc ${hm}`
  return `sau ${days} ngày (${d.toLocaleDateString('vi-VN', { day: '2-digit', month: '2-digit' })})`
}

const UNDO_MS = 4000

interface UndoRec {
  id: number
  hanzi: string
  g: 1 | 2
  index: number
  /** null in practice mode (no schedule was touched). */
  token: GradeUndo | null
  addedForgotten: boolean
  addedRequeue: boolean
  /** The run of "Nhớ" before this answer. */
  run: number
  /** false for the practice-only re-show of a forgotten review card: it touched neither the schedule nor the good/bad counters. */
  counted: boolean
}
let undoSeq = 0

export function ReviewSession({ characters, onClose, onOpenCharacter, words, onOpenWord }: ReviewSessionProps) {
  const { ref: dialogRef, titleId, dialogProps } = useModalDialog<HTMLDivElement>(onClose)
  // A long backlog is served in chunks of SESSION_SIZE; the end screen offers the next chunk.
  const [queue, setQueue] = useState<string[]>(() => buildQueue().slice(0, SESSION_SIZE))
  const [index, setIndex] = useState(0)
  const [revealed, setRevealed] = useState(false)
  const [good, setGood] = useState(0)
  const [bad, setBad] = useState(0)
  const [forgotten, setForgotten] = useState<string[]>([])
  // "Ôn lại" replays this session's forgotten characters as practice: no grades, schedule untouched.
  const [practice, setPractice] = useState(false)
  const requeued = useRef(new Set<string>())
  // Review cards forgotten this round: re-shown once at the end as a practice pass (the lapse is already scheduled).
  const reviewRequeued = useRef(new Set<string>())
  // Entries at index >= baseLen were appended by a requeue.
  const baseLen = useRef(0)
  const forgottenRef = useRef<string[]>([])
  forgottenRef.current = forgotten
  const indexRef = useRef(0)
  indexRef.current = index
  // One level of undo: the last answer, shown as a toast for UNDO_MS.
  const [undo, setUndo] = useState<UndoRec | null>(null)
  // "Nhớ" in a row, shown from 3 up. A miss just takes the number away.
  const [run, setRun] = useState(0)
  const runRef = useRef(0)
  runRef.current = run
  const yesRef = useRef<HTMLButtonElement>(null)
  const toldMuc = useRef(false)
  const startRound = (next: string[], asPractice: boolean) => {
    requeued.current = new Set()
    reviewRequeued.current = new Set()
    toldMuc.current = false
    baseLen.current = next.length
    setUndo(null)
    setQueue(next)
    setIndex(0)
    setRevealed(false)
    setGood(0)
    setBad(0)
    setRun(0)
    setForgotten([])
    setPractice(asPractice)
  }

  const byHanzi = useMemo(() => new Map(characters.map((c) => [c.hanzi, c])), [characters])
  const done = index >= queue.length
  const hanzi = done ? null : queue[index]
  if (baseLen.current === 0) baseLen.current = queue.length
  // Only the summary screen needs the whole store; while cards are shown just the current card is subscribed.
  const learn = useLearnSelector((d) => (done ? d : null))
  const isWord = !!hanzi && isWordKey(hanzi)
  const wordMap = useMemo(() => {
    const m = new Map<string, Word>()
    for (const w of words ?? []) {
      m.set(w.word, w)
      if (w.traditional && !m.has(w.traditional)) m.set(w.traditional, w)
    }
    return m
  }, [words])
  const listedWord = isWord ? wordMap.get(hanzi!) : undefined
  // A word that is not in the loaded list (older data, removed row): ask the API once.
  const wordFallback = useQuery({
    queryKey: ['word', hanzi],
    queryFn: () => api.getWord(hanzi!),
    enabled: isWord && !listedWord,
    retry: false,
  })
  const wordEntry = listedWord ?? wordFallback.data?.word
  const char = hanzi && !isWord ? byHanzi.get(hanzi) : undefined
  const reading: { pinyin: string; hanViet: string | null; meaningVi: string | null } | null = isWord
    ? wordEntry
      ? { pinyin: wordEntry.pinyin, hanViet: wordEntry.hanViet, meaningVi: wordEntry.meaningVi }
      : null
    : char
      ? primaryReading(char)
      : null
  useEffect(() => { prefetchChinese(reading?.pinyin) }, [reading?.pinyin])
  const card = useLearnSelector((d) => (hanzi ? d.cards[hanzi] : undefined))
  const leech = isLeech(card)
  // Already marked known: it comes back only as a gentle reminder, not a test.
  const knownCard = useLearnSelector((d) => (hanzi ? isKnown(hanzi, d) : false))
  // Parts and memory aid: asked for while the front is shown (and for the next card), rendered only after the flip.
  const insight = useInsight(hanzi && !isWord ? hanzi : null, characters)
  usePrefetchInsight(queue[index + 1])
  const pairs = isWord && wordEntry ? wordPairs(wordEntry) : null

  // Flipping the card also says the character or word: hearing it is half of remembering it.
  const revealedAt = useRef(0)
  const reveal = useCallback(() => {
    revealedAt.current = Date.now()
    sfx.paper()
    setRevealed(true)
    if (hanzi && reading?.pinyin) speakChinese(hanzi, 1, reading.pinyin)
  }, [hanzi, reading?.pinyin])
  const answer = useCallback(
    (g: 1 | 2) => {
      if (!hanzi) return
      const addedForgotten = g === 1 && !forgottenRef.current.includes(hanzi)
      if (addedForgotten) setForgotten((f) => [...f, hanzi])
      // Every answer that lands goes through here: remember how to undo it, and let the learner hear it.
      const rec = (token: GradeUndo | null, addedRequeue: boolean, counted = true) => {
        setUndo({ id: ++undoSeq, hanzi, g, index: indexRef.current, token, addedForgotten, addedRequeue, counted, run: runRef.current })
        const next = g === 2 ? runRef.current + 1 : 0
        setRun(next)
        tellMuc({ type: 'answer', where: 'review', right: g === 2 })
        if (g === 1) return sfx.wrong()
        sfx.right(next)
        if (yesRef.current) inkBurst(yesRef.current, { count: 6, spread: 52 })
      }
      // The requeued re-show of a forgotten review card is practice only: grading it again would count a
      // second review (and a "Nhớ" would advance a card that was just lapsed).
      if (!practice && indexRef.current >= baseLen.current && reviewRequeued.current.has(hanzi)) {
        rec(null, false, false)
        setIndex((i) => i + 1)
        setRevealed(false)
        return
      }
      if (practice) {
        rec(null, false)
        if (g === 2) setGood((n) => n + 1)
        else setBad((n) => n + 1)
        setIndex((i) => i + 1)
        setRevealed(false)
        return
      }
      const c = getLearnData().cards[hanzi]
      // Card removed meanwhile (other tab, backup overwrite): skip it without counting a grade.
      if (!c) {
        if (addedForgotten) setForgotten((f) => f.filter((x) => x !== hanzi))
        setIndex((i) => i + 1)
        setRevealed(false)
        return
      }
      const wasNew = c.state === 'new'
      const token = grade(hanzi, g)
      let addedRequeue = false
      if (g === 2) setGood((n) => n + 1)
      else {
        setBad((n) => n + 1)
        if (wasNew ? !requeued.current.has(hanzi) : !reviewRequeued.current.has(hanzi)) {
          // New card: graded again on the second pass (existing behaviour). Review card: practice pass.
          if (wasNew) requeued.current.add(hanzi)
          else reviewRequeued.current.add(hanzi)
          addedRequeue = true
          setQueue((q) => [...q, hanzi])
        }
      }
      rec(token, addedRequeue)
      setIndex((i) => i + 1)
      setRevealed(false)
    },
    [hanzi, practice],
  )

  // The answer buttons appear exactly where "Lật thẻ" was: a double-tap would grade the card unseen.
  const tapAnswer = (g: 1 | 2) => {
    if (Date.now() - revealedAt.current < 350) return
    if (g === 2) haptic.tap(); else haptic.error()
    answer(g)
  }
  const doUndo = useCallback(() => {
    const u = undo
    if (!u) return
    setUndo(null)
    // The card changed elsewhere meanwhile (sync, other tab): leave it alone, just drop the toast.
    if (u.token && !undoGrade(u.token)) return
    if (u.counted) {
      if (u.g === 2) setGood((n) => Math.max(0, n - 1))
      else setBad((n) => Math.max(0, n - 1))
    }
    setRun(u.run)
    if (u.addedForgotten) setForgotten((f) => f.filter((x) => x !== u.hanzi))
    if (u.addedRequeue) {
      requeued.current.delete(u.hanzi)
      reviewRequeued.current.delete(u.hanzi)
      setQueue((q) => (q.length > u.index + 1 && q[q.length - 1] === u.hanzi ? q.slice(0, -1) : q))
    }
    setIndex(u.index)
    setRevealed(true)
  }, [undo])
  useEffect(() => {
    if (!undo) return
    const t = window.setTimeout(() => setUndo((cur) => (cur?.id === undo.id ? null : cur)), UNDO_MS)
    return () => window.clearTimeout(t)
  }, [undo])

  const stateRef = useRef({ done, revealed, reveal, answer, undo: !!undo, doUndo })
  stateRef.current = { done, revealed, reveal, answer, undo: !!undo, doUndo }

  // Swipe: right = Nhớ, left = Quên (only once the answer is shown); on the front a swipe or tap flips the card.
  const [fly, setFly] = useState<'left' | 'right' | null>(null)
  const swipedAt = useRef(0)
  const flyTimer = useRef(0)
  useEffect(() => () => window.clearTimeout(flyTimer.current), [])
  // The hand's speed (px/ms) when it lets go, so a flung card keeps it.
  const hand = useRef({ x: 0, t: 0, v: 0 })
  const flight = useRef({ ms: 240, ease: 'var(--ease-in)', far: 0 })
  const track = (e: ReactPointerEvent<HTMLElement>) => {
    const h = hand.current
    const dt = e.timeStamp - h.t
    if (dt <= 0) return
    const v = (e.clientX - h.x) / dt
    hand.current = { x: e.clientX, t: e.timeStamp, v: dt < 100 ? 0.6 * v + 0.4 * h.v : 0 }
  }
  const onSwipe = (dir: SwipeDir) => {
swipedAt.current = Date.now()
    if (done || fly) return
    if (!revealed) { reveal(); return }
    if (Date.now() - revealedAt.current < 350) return
    const side = dir === 'left' ? 'left' : 'right'
    if (side === 'right') haptic.tap(); else haptic.error()
    const at = indexRef.current
    // Far enough to clear the dialog; the curve starts at the hand's speed and only then settles.
    const far = (dialogRef.current?.offsetWidth ?? 400) + 80
    const speed = Math.max(1.4, Math.min(4, Math.abs(hand.current.v)))
    const ms = Math.round(Math.max(180, Math.min(300, far / speed)))
    const slope = Math.min(3, (speed * ms) / far)
    flight.current = { ms, far, ease: `cubic-bezier(0.25, ${(0.25 * slope).toFixed(2)}, 0.6, 1)` }
    setFly(side)
    flyTimer.current = window.setTimeout(() => {
      setFly(null)
      if (indexRef.current === at) answer(side === 'right' ? 2 : 1)
    }, prefersReducedMotion() ? 120 : ms)
  }
  const swipe = useSwipe({ axis: 'x', threshold: 80, enabled: !done && !fly, onSwipe })
  const dragX = revealed && swipe.dragging ? swipe.offset : 0
  const dragP = Math.min(1, Math.abs(dragX) / 80)
  const cardStyle: CSSProperties = fly
    ? ({ '--rv-p': 1, '--rv-ms': `${flight.current.ms}ms`, '--rv-ease': flight.current.ease, translate: `${fly === 'right' ? flight.current.far : -flight.current.far}px 0`, rotate: `${fly === 'right' ? 8 : -8}deg` } as CSSProperties)
    : ({ '--rv-p': dragP, translate: dragX ? `${dragX}px 0` : undefined, rotate: dragX ? `${Math.max(-12, Math.min(12, dragX / 16))}deg` : undefined } as CSSProperties)
  const han = (
    <div className={`rv-han${isWord ? ` rv-han-word${Array.from(hanzi ?? '').length > 3 ? ' rv-han-long' : ''}` : ''}`} lang="zh">
      {hanzi}
    </div>
  )
  const answerBlock = (
    <div className="rv-answer" aria-live="polite">
      {reading?.hanViet && <div className={`rv-hv${isWord ? ' rv-hv-word' : ''}`}>{reading.hanViet.toUpperCase()}</div>}
      {reading?.pinyin && (
        <div className="rv-py">
          <TonePinyin pinyin={reading.pinyin} />
          <button
            type="button"
            className="pm-icon-btn press"
            aria-label="Nghe phát âm"
            onClick={() => speakChinese(hanzi!, 1, reading.pinyin)}
          >
            <Volume2 size={18} />
          </button>
        </div>
      )}
      {reading?.meaningVi && <div className="rv-mean">{reading.meaningVi}</div>}
      {!reading && (
        <div className="rv-mean">
          {isWord && wordFallback.isFetching ? 'Đang tải…' : isWord ? 'Chưa có dữ liệu cho từ này.' : 'Chưa có dữ liệu cho chữ này.'}
        </div>
      )}
      <PartsLine terms={isWord ? (pairs ?? []) : insight.parts} />
      {leech ? (
        <div className="rv-leech">
          <span className="label">{isWord ? 'Từ hay quên' : 'Chữ hay quên'}</span>
          {insight.mnemonic && <p>{insight.mnemonic}</p>}
          {insight.chietTu && <p>{insight.chietTu}</p>}
        </div>
      ) : (
        <Mnemonic className="rv-tip" text={insight.mnemonic} loading={insight.loading} />
      )}
      {(isWord ? onOpenWord : onOpenCharacter) && (
        <button type="button" className="rv-link" onClick={() => (isWord ? onOpenWord!(hanzi!) : onOpenCharacter!(hanzi!))}>
          Xem chi tiết
        </button>
      )}
    </div>
  )
  const side = fly ?? (dragX > 0 ? 'right' : dragX < 0 ? 'left' : null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const t = e.target as HTMLElement | null
      const typing = !!t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName))
      const isUndoKey = (e.key === 'z' || e.key === 'Z') ? (e.ctrlKey || e.metaKey) && !e.altKey && !e.shiftKey : (e.key === 'u' || e.key === 'U') && !e.ctrlKey && !e.metaKey && !e.altKey
      if (isUndoKey) {
        if (typing || !stateRef.current.undo) return
        e.preventDefault()
        e.stopPropagation()
        if (!e.repeat) stateRef.current.doUndo()
        return
      }
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key
      if (k === 'Escape' || k === 'Tab') return
      const s = stateRef.current
      const onButton = (e.target as HTMLElement | null)?.tagName === 'BUTTON'
      const swallow = () => {
        e.preventDefault()
        e.stopPropagation()
      }
      if (k === ' ' || k === 'Enter') {
        if (onButton && (k === 'Enter' || s.done || s.revealed)) return
        swallow()
        if (e.repeat || s.done) return
        if (!s.revealed) s.reveal()
        return
      }
      if (k === '1' || k === '2') {
        swallow()
        if (e.repeat || s.done || !s.revealed) return
        s.answer(k === '1' ? 1 : 2)
      }
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => window.removeEventListener('keydown', onKey, { capture: true })
  }, [])

  // Once per round, and not for the practice replay.
  useEffect(() => {
    if (!done || practice || toldMuc.current || good + bad === 0) return
    toldMuc.current = true
    tellMuc({ type: 'session', where: 'review', right: good, total: good + bad })
  }, [done, practice, good, bad])

  // The seal grades a real session; a handful of cards is just "done". Numbers count up once it has landed.
  const [landed, setLanded] = useState(false)
  useEffect(() => {
    if (!done) setLanded(false)
  }, [done])
  const goodShown = useCountUp(landed ? good : 0, { duration: 600 })
  const badShown = useCountUp(landed ? bad : 0, { duration: 600 })
  const graded = good + bad
  const mark = baseLen.current >= 5 && graded > 0 ? markFor(Math.floor((good * 100) / graded)) : 'done'

  const next = learn ? nextDueAt(learn) : null
  const hasCards = !!learn && Object.keys(learn.cards).length > 0
  const remaining = learn ? buildQueue(learn) : []
  // New cards waiting behind today's limit (the queue is empty although cards exist).
  const waitingNew = learn ? Object.values(learn.cards).filter((c) => c.state === 'new' && c.reps === 0).length : 0
  const newCapped = waitingNew > 0 && !!learn && (learn.newIntroduced[dayKey()] ?? 0) >= NEW_PER_DAY

  return (
    <div className="pm-backdrop">
      <div ref={dialogRef} {...dialogProps} className={`pm-dialog pm-sm rv-dialog${done && undo ? ' rv-dialog-toast-flow' : ''}`}>
        <div className="pm-header">
          <h2 id={titleId} className="pm-title">Ôn tập</h2>
          {!done && (
            <span className="pm-meta rv-progress" aria-live="polite">
              {practice && 'Ôn lại · '}
              {index + 1} / {queue.length}
            </span>
          )}
          {!done && run >= 3 && (
            <span key={run} className="rv-run pl-pop" data-testid="review-run">{run} liền</span>
          )}
          {!done && <SessionMuc where="review" noun="thẻ" card={index} left={queue.length - index} />}
          <div className="pm-header-actions">
            <button type="button" className="pm-icon-btn pm-close" onClick={onClose} aria-label="Đóng" title="Đóng (Esc)">
              <X size={18} />
            </button>
          </div>
        </div>

        {!done && (
          <div className="rv-bar" role="progressbar" aria-label="Tiến độ phiên ôn" aria-valuemin={0} aria-valuemax={queue.length} aria-valuenow={index}>
            <div className="rv-bar-fill" style={{ ["--rv-fill" as string]: index / Math.max(1, queue.length) }} />
          </div>
        )}
        <div className="rv-toast" aria-live="polite">
          {undo && (
            <div className="rv-toast-in" key={undo.id}>
              <span>{undo.g === 2 ? 'Đã ghi nhớ' : 'Đã ghi quên'}</span>
              <button type="button" className="rv-toast-btn" onClick={doUndo}>
                Hoàn tác <kbd>U</kbd>
              </button>
            </div>
          )}
        </div>

        {done ? (
          <>
          <div className="pm-body rv-body rv-summary">
            {queue.length === 0 ? (
              hasCards ? (
                <>
                  <p className="rv-lead">Hôm nay đã ôn xong</p>
                  <p className="rv-note">
                    {next ? `Lượt ôn tiếp theo: ${relTime(next)}.` : 'Chưa có lượt ôn tiếp theo.'}
                    {newCapped
                      ? ` Bạn đã học đủ ${NEW_PER_DAY} thẻ mới hôm nay; ${waitingNew} thẻ còn lại sẽ vào ôn từ ngày mai.`
                      : ' Trong lúc chờ, hãy học thêm chữ hoặc từ mới và bấm “Ôn tập” cạnh đó để thêm vào đây.'}
                  </p>
                </>
              ) : (
                <>
                  <p className="rv-lead">Chưa có chữ hay từ nào để ôn</p>
                  <p className="rv-note">
                    Khi học một chữ hay một từ, bấm nút “Ôn tập” (biểu tượng lịch) cạnh đó để thêm vào đây. Ứng dụng sẽ nhắc bạn
                    ôn lại đúng lúc sắp quên. Chữ đã biết thì bấm “Đã thuộc”: thỉnh thoảng bạn sẽ được “Nhắc lại” xen vào lúc ôn, không có bài kiểm tra.
                  </p>
                </>
              )
            ) : (
              <>
                <Finale kind={mark} onLand={() => setLanded(true)} />
                <p className="rv-lead">{practice ? 'Xong lượt ôn lại' : 'Xong phiên ôn'}</p>
                <div className="rv-counts">
                  <div className="rv-count">
                    <span className="rv-count-n">{goodShown}</span>
                    <span className="label">Nhớ</span>
                  </div>
                  <div className="rv-count">
                    <span className="rv-count-n">{badShown}</span>
                    <span className="label">Quên</span>
                  </div>
                </div>
                {forgotten.length > 0 && (
                  <div className="rv-forgot">
                    <span className="label">Cần xem lại</span>
                    <div className="rv-forgot-list">
                      {forgotten.map((h) => (
                        <button
                          key={h}
                          type="button"
                          lang="zh"
                          className={`rv-forgot-chip${isWordKey(h) ? ' rv-forgot-chip-word' : ''}`}
                          onClick={() => (isWordKey(h) ? onOpenWord?.(h) : onOpenCharacter?.(h))}
                          disabled={isWordKey(h) ? !onOpenWord : !onOpenCharacter}
                          title={isWordKey(h) ? `Mở từ ${h}` : `Mở chữ ${h}`}
                        >
                          {h}
                        </button>
                      ))}
                    </div>
                  </div>
                )}
                {!practice && (
                  <p className="rv-note">
                    {remaining.length > 0
                      ? `Còn ${remaining.length} thẻ cần ôn hôm nay.`
                      : next
                        ? `Lượt ôn tiếp theo: ${relTime(next)}.`
                        : 'Chưa có lượt ôn tiếp theo.'}
                  </p>
                )}
              </>
            )}
          </div>
          <div className="pm-foot pm-foot-answers rv-actions">
            {forgotten.length > 0 && (
              <button type="button" className="pm-btn" onClick={() => startRound(forgotten, true)}>
                Ôn lại {forgotten.length} thẻ quên
              </button>
            )}
            {remaining.length > 0 && queue.length > 0 ? (
              <button type="button" className="pm-btn pm-btn-primary" onClick={() => startRound(remaining.slice(0, SESSION_SIZE), false)} autoFocus>
                Tiếp {Math.min(SESSION_SIZE, remaining.length)} thẻ
              </button>
            ) : (
              <button type="button" className="pm-btn pm-btn-primary" onClick={onClose} autoFocus>
                Xong
              </button>
            )}
          </div>
          </>
        ) : (
          <>
            <div className="pm-body rv-body">
              <div
                key={index}
                {...swipe.bind}
                onPointerDown={(e) => {
                  hand.current = { x: e.clientX, t: e.timeStamp, v: 0 }
                  swipe.bind.onPointerDown(e)
                }}
                onPointerMove={(e) => {
                  track(e)
                  swipe.bind.onPointerMove(e)
                }}
                onPointerUp={(e) => {
                  // Held still before letting go: nothing to carry over.
                  if (e.timeStamp - hand.current.t > 80) hand.current.v = 0
                  swipe.bind.onPointerUp(e)
                }}
                className={`rv-card${revealed ? ' rv-card-back' : ''}${swipe.dragging ? ' is-dragging' : ''}${fly ? ' is-flying' : ''}${side ? ` rv-side-${side}` : ''}`}
                style={cardStyle}
                onClick={() => { if (!revealed && Date.now() - swipedAt.current > 300) reveal() }}
              >
                <span className="rv-stamp rv-stamp-yes" aria-hidden="true">Nhớ</span>
                <span className="rv-stamp rv-stamp-no" aria-hidden="true">Quên</span>
                {knownCard && <span className="rv-remind">Nhắc lại</span>}
                <div className="rv-flip">
                  <div className="rv-face rv-front" aria-hidden={revealed || undefined}>
                    {han}
                  </div>
                  <div className="rv-face rv-back" aria-hidden={!revealed || undefined}>
                    {han}
                    {revealed && answerBlock}
                  </div>
                </div>
              </div>
            </div>

            <div className="pm-foot pm-foot-answers rv-actions">
              {revealed ? (
                <>
                  <button type="button" className="pm-btn pm-btn-accent rv-forget press" onClick={() => tapAnswer(1)}>
                    Quên <kbd>1</kbd>
                  </button>
                  <button type="button" ref={yesRef} className="pm-btn pm-btn-primary press" onClick={() => tapAnswer(2)}>
                    Nhớ <kbd>2</kbd>
                  </button>
                </>
              ) : (
                <button type="button" className="pm-btn pm-btn-primary press" onClick={reveal} autoFocus>
                  Lật thẻ <kbd>Space</kbd>
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </div>
  )
}
