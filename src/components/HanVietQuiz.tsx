import { haptic } from '../utils/haptic'
import { posSummary } from '../lib/wordSenses'
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { X, Volume2 } from 'lucide-react'
import type { BundleCharacter, Word } from '../core'
import { useModalDialog } from '../utils/useModalA11y'
import { speakChinese } from '../utils/speech'
import { TonePinyin } from './TonePinyin'
import {
  buildSession,
  eligibleWords,
  recordAnswer,
  wordsForScope,
  type QuizQuestion,
  type QuizScope,
} from '../learn/hanVietQuiz'
import { useLearnData } from '../learn/srs'
import { inkBurst } from '../motion/fx'
import { sfx } from '../motion/sfx'
import { Finale } from '../mascot/Finale'
import { markFor } from '../mascot/SealMark'
import { tellMuc } from '../mascot/bus'
import { SessionMuc } from '../mascot/session/SessionMuc'
import '../styles/quiz.css'

interface HanVietQuizProps {
  words: readonly Word[]
  characters: readonly BundleCharacter[]
  initialScope: QuizScope
  selectedLevel: number | null
  favorites: string[]
  onSelectWord: (word: string) => void
  onClose: () => void
}

type ScopeKey = 'char' | 'level' | 'learned' | 'favorites'

const CLASS_LABEL = { 'trong-suot': 'Trong suốt', 'mot-phan': 'Gợi ý một phần', 'can-nho': 'Cần nhớ nghĩa', lech: 'Lệch nghĩa', bay: 'Bẫy' } as const

function scopeKeyOf(s: QuizScope): ScopeKey {
  return s.kind
}

// Last scope the learner picked (level quizzes are not tied to the list's selected level).
const SCOPE_STORE = 'hibu_quiz_scope_v1'
type SavedScope = { key: 'level' | 'learned' | 'favorites'; level: number }
function readSavedScope(): SavedScope | null {
  try {
    const v = JSON.parse(localStorage.getItem(SCOPE_STORE) ?? 'null')
    if (v && ['level', 'learned', 'favorites'].includes(v.key) && v.level >= 1 && v.level <= 6) return v
  } catch { /* storage unavailable */ }
  return null
}
const QUIZ_LEVELS = [1, 2, 3, 4, 5, 6]

export function HanVietQuiz({
  words,
  characters,
  initialScope,
  selectedLevel,
  favorites,
  onSelectWord,
  onClose,
}: HanVietQuizProps) {
  const { ref: dialogRef, titleId, dialogProps } = useModalDialog<HTMLDivElement>(onClose)
  const saved = useMemo(readSavedScope, [])
  const [scopeKey, setScopeKey] = useState<ScopeKey>(() => {
    const k = scopeKeyOf(initialScope)
    if (k === 'char') return k
    if (saved && !(saved.key === 'favorites' && favorites.length === 0)) return saved.key
    return k
  })
  const [quizLevel, setQuizLevel] = useState<number>(() => saved?.level ?? selectedLevel ?? 1)
  useEffect(() => {
    if (scopeKey === 'char') return
    try { localStorage.setItem(SCOPE_STORE, JSON.stringify({ key: scopeKey, level: quizLevel })) } catch { /* ignore */ }
  }, [scopeKey, quizLevel])
  const [session, setSession] = useState<QuizQuestion[] | null>(null)
  const [index, setIndex] = useState(0)
  const [picked, setPicked] = useState<number | null>(null)
  const [results, setResults] = useState<boolean[]>([])
  const [hint, setHint] = useState(false)

  const learnData = useLearnData()
  // Known chars only count when they yield enough words for a session; otherwise fall back to the HSK range.
  const knownList = useMemo(() => {
    const k = Object.keys(learnData.known)
    if (!k.length) return null
    const n = eligibleWords(wordsForScope(words, { kind: 'learned', maxLevel: 0, known: k })).length
    return n >= 4 ? k : null
  }, [learnData, words])

  const scope = useMemo<QuizScope | null>(() => {
    switch (scopeKey) {
      case 'char':
        return initialScope.kind === 'char' ? initialScope : null
      case 'level':
        return { kind: 'level', level: quizLevel }
      case 'learned':
        return knownList ? { kind: 'learned', maxLevel: selectedLevel ?? 1, known: knownList } : { kind: 'learned', maxLevel: selectedLevel ?? 1 }
      case 'favorites':
        return { kind: 'favorites', hanzi: favorites }
    }
  }, [scopeKey, initialScope, selectedLevel, quizLevel, favorites, knownList])

  const count = useMemo(
    () => (scope ? eligibleWords(wordsForScope(words, scope)).length : 0),
    [words, scope],
  )

  const start = useCallback(() => {
    if (!scope) return
    const s = buildSession({ words, characters, scope })
    if (s.length === 0) return
    setSession(s)
    setIndex(0)
    setPicked(null)
    setResults([])
    setHint(false)
  }, [scope, words, characters])

  const retryMissed = useCallback(() => {
    if (!session) return
    const missed = session.filter((_, i) => results[i] === false)
    if (missed.length === 0) return
    setSession(missed)
    setIndex(0)
    setPicked(null)
    setResults([])
    setHint(false)
  }, [session, results])

  const q = session && index < session.length ? session[index] : null
  const done = session !== null && q === null
  const answered = picked !== null

  const optionsRef = useRef<HTMLDivElement>(null)
  const choose = useCallback(
    (i: number) => {
      if (!q || picked !== null) return
      const correct = i === q.answerIndex
      setPicked(i)
      if (correct) {
        haptic.tap()
        // The note climbs with the run of right answers.
        sfx.right(results.length - results.lastIndexOf(false))
        const spot = optionsRef.current?.children[i]?.querySelector('.hq-num')
        if (spot) inkBurst(spot, { count: 6, spread: 44 })
      } else {
        haptic.error()
        sfx.wrong()
      }
      setResults((r) => [...r, correct])
      tellMuc({ type: 'answer', where: 'quiz', right: correct })
      recordAnswer(q.word.word, correct)
    },
    [q, picked, results],
  )

  const next = useCallback(() => {
    if (!session || picked === null) return
    setIndex((i) => i + 1)
    setPicked(null)
  }, [session, picked])

  // Keep the latest handlers in a ref so the capture listener is attached once.
  const act = useRef({ start, choose, next, q, answered, session, done })
  act.current = { start, choose, next, q, answered, session, done }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const a = act.current
      const k = e.key
      const onButton = (e.target as HTMLElement | null)?.tagName === 'BUTTON'
      // Let a focused button keep native Space/Enter (scope radios, hint, mistakes, close).
      // Exception: the "start" screen's Enter, and Enter on the post-answer Next button (native click handles it).
      if ((k === ' ' || k === 'Enter') && onButton && (a.session || k === ' ')) {
        if (a.q && !a.answered) e.stopPropagation() // do not leak to App
        return
      }
      if ((k === ' ' || k === 'Enter') && e.repeat) {
        e.preventDefault()
        e.stopPropagation()
        return
      }
      let handled = false
      if (a.q && k >= '1' && k <= '4') {
        a.choose(Number(k) - 1)
        handled = true
      } else if (a.q && (k === 'h' || k === 'H')) {
        setHint((v) => !v)
        handled = true
      } else if (k === 'Enter' || k === ' ') {
        if (!a.session) a.start()
        else if (a.q && a.answered) a.next()
        handled = !!(!a.session || (a.q && a.answered) || k === ' ')
      } else if (k >= '1' && k <= '6') {
        handled = true // swallow App's HSK-level shortcuts while the quiz is open
      }
      if (handled) {
        e.stopPropagation()
        e.preventDefault()
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => {
      window.removeEventListener('keydown', onKey, true)
    }
  }, [])

  // Move focus to the explanation's "next" button once answered so SR/keyboard users land there.
  const nextRef = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (!answered) return
    nextRef.current?.focus({ preventScroll: false })
    // On phones the explanation sits below the fold: bring it into view so the learner sees why.
    const t = window.setTimeout(() => {
      document.querySelector('.hq-reveal')?.scrollIntoView({ block: 'nearest', behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' })
    }, 60)
    return () => window.clearTimeout(t)
  }, [answered])

  // Finishing removes the focused "Xem kết quả" button; land on the score so focus is not dropped to <body>.
  const scoreRef = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!done) return
    // The last explanation may have left the body scrolled: the seal is stamped at the top.
    scoreRef.current?.closest('.hq-body')?.scrollTo(0, 0)
    scoreRef.current?.focus({ preventScroll: true })
  }, [done])

  // A fresh round replaces the focused result button; land on the question so focus is not lost.
  const questionRef = useRef<HTMLDivElement>(null)
  const roundRef = useRef<QuizQuestion[] | null>(null)
  useEffect(() => {
    if (session && roundRef.current && roundRef.current !== session) questionRef.current?.focus()
    roundRef.current = session
  }, [session])

  const correctCount = results.filter(Boolean).length
  // Once per round.
  const told = useRef<QuizQuestion[] | null>(null)
  useEffect(() => {
    if (!done || !session || told.current === session) return
    told.current = session
    tellMuc({ type: 'session', where: 'quiz', right: correctCount, total: session.length })
  }, [done, session, correctCount])
  const mistakes = session ? session.filter((_, i) => results[i] === false) : []
  const total = session?.length ?? 0

  const scopes: { key: ScopeKey; label: string; disabled?: boolean }[] = []
  if (initialScope.kind === 'char') scopes.push({ key: 'char', label: `Chữ ${initialScope.hanzi}` })
  scopes.push({ key: 'level', label: 'Theo cấp HSK' })
  scopes.push({ key: 'learned', label: knownList ? `Đã thuộc (${knownList.length} chữ)` : (selectedLevel ?? 1) > 1 ? `Đã học (HSK 1–${selectedLevel})` : 'Đã học (HSK 1)' })
  scopes.push({ key: 'favorites', label: favorites.length === 0 ? 'Sổ tay (trống)' : 'Sổ tay', disabled: favorites.length === 0 })

  const liveText =
    q && picked !== null
      ? picked === q.answerIndex
        ? 'Đúng.'
        : `Chưa đúng. Đáp án: ${q.options[q.answerIndex]}.`
      : ''

  return (
    <div className="pm-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div
        className={`pm-dialog pm-md hq-dialog${session ? ' hq-playing' : ''}`}
        {...dialogProps}
        ref={dialogRef}
      >
        <div className="pm-header">
          <h2 className="pm-title" id={titleId}>Đoán nghĩa qua Hán Việt</h2>
          {q && (
            <span className="pm-meta">
              {index + 1}/{total}
            </span>
          )}
          {q && <SessionMuc where="quiz" noun="câu" card={index} left={total - index} />}
          <div className="pm-header-actions">
            <button type="button" className="pm-icon-btn pm-close" onClick={onClose} aria-label="Đóng" title="Đóng (Esc)">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="pm-body hq-body">
          <div className="hq-live" role="status" aria-live="polite">{liveText}</div>

          {!session && (
            <div className="pm-stack">
              <p className="pm-note">
                Nhìn âm Hán Việt của từng chữ rồi đoán nghĩa của cả từ. Có từ gần như đọc là hiểu, có từ nghĩa đã lệch đi, và vài từ dễ gây hiểu nhầm.
              </p>
              <div className="pm-section">
                <div className="pm-section-title" id="hq-scope-label">Phạm vi</div>
                <div className="pm-seg hq-scope" role="radiogroup" aria-labelledby="hq-scope-label">
                  {scopes.map((sc) => (
                    <button
                      key={sc.key}
                      type="button"
                      role="radio"
                      aria-checked={scopeKey === sc.key}
                      disabled={sc.disabled}
                      className="pm-seg-btn"
                      onClick={() => setScopeKey(sc.key)}
                    >
                      {sc.label}
                    </button>
                  ))}
                </div>
                {scopeKey === 'level' && (
                  <div className="pm-seg hq-levels" role="radiogroup" aria-label="Cấp HSK">
                    {QUIZ_LEVELS.map((lv) => (
                      <button
                        key={lv}
                        type="button"
                        role="radio"
                        aria-checked={quizLevel === lv}
                        aria-label={`HSK ${lv}`}
                        className="pm-seg-btn"
                        onClick={() => setQuizLevel(lv)}
                      >
                        {lv}
                      </button>
                    ))}
                  </div>
                )}
                <p className="pm-note hq-scope-count">
                  {count > 0 ? `${count} từ trong phạm vi này.` : 'Chưa có từ nào phù hợp trong phạm vi này. Hãy thử phạm vi khác.'}
                </p>
              </div>
            </div>
          )}

          {q && (
            <div className="hq-question" ref={questionRef} tabIndex={-1}>
              <div className="hq-progress" aria-hidden="true">
                <div className="hq-progress-fill" style={{ transform: `scaleX(${index / total})` }} />
              </div>

              <div className="hq-word" lang="zh">
                {q.parts.map((p, i) => (
                  <div className="hq-char" key={i}>
                    <span className="hq-han">{p.hanzi}</span>
                    <span className="hq-hv" lang="vi">{p.hanViet ?? '—'}</span>
                    {hint && <span className="hq-gloss" lang="vi">{p.meaning ?? '—'}</span>}
                  </div>
                ))}
              </div>

              <button
                type="button"
                className="pm-btn hq-hint"
                aria-pressed={hint}
                onClick={() => setHint((v) => !v)}
              >
                Gợi ý nghĩa từng chữ <span className="kbd">H</span>
              </button>

              <div ref={optionsRef} className="hq-options" role="group" aria-label="Chọn nghĩa của từ">
                {q.options.map((opt, i) => {
                  const isAnswer = i === q.answerIndex
                  const state = !answered ? '' : isAnswer ? ` is-correct${i === picked ? ' pl-pop' : ''}` : i === picked ? ' is-wrong pl-no' : ' is-dim'
                  return (
                    <button
                      key={i}
                      type="button"
                      className={`hq-option${state}`}
                      disabled={answered}
                      aria-disabled={answered}
                      onClick={() => choose(i)}
                    >
                      <span className="hq-num">{i + 1}</span>
                      <span className="hq-opt-text" lang="vi">{opt}</span>
                      {answered && isAnswer && <span className="hq-mark">✓ Đúng</span>}
                      {answered && !isAnswer && i === picked && <span className="hq-mark">✗ Chưa đúng</span>}
                    </button>
                  )
                })}
              </div>

              {answered && (
                <div className="hq-reveal">
                  <div className="hq-reveal-head">
                    <TonePinyin pinyin={q.word.pinyin} className="hq-pinyin" />
                    <button
                      type="button"
                      className="pm-icon-btn"
                      aria-label="Nghe phát âm"
                      title="Nghe phát âm"
                      onClick={() => speakChinese(q.word.word, 0.9, q.word.pinyin)}
                    >
                      <Volume2 size={18} />
                    </button>
                    <span className={`hq-badge hq-badge-${q.cls}`}>{CLASS_LABEL[q.cls]}</span>
                  </div>
                  <div className="hq-meaning" lang="vi">{q.word.meaningVi}</div>
                  {posSummary(q.word.pos) && <div className="hq-pos">{posSummary(q.word.pos)}</div>}

                  <ul className="hq-parts">
                    {q.parts.map((p, i) => (
                      <li key={i}>
                        <span className="hq-part-han" lang="zh">{p.hanzi}</span>
                        <span className="hq-part-hv" lang="vi">{p.hanViet ?? '—'}</span>
                        <span className="hq-part-mean" lang="vi">{p.meaning ?? ''}</span>
                      </li>
                    ))}
                  </ul>

                  {q.cls === 'bay' && q.trap ? (
                    <div className="hq-card hq-card-bay">
                      <div className="hq-card-title">Bẫy Hán Việt</div>
                      <div>Dễ hiểu nhầm là: <strong>{q.trap.literal}</strong></div>
                      <p>{q.trap.note}</p>
                    </div>
                  ) : q.cls === 'lech' ? (
                    <div className="hq-card hq-card-lech">
                      {q.trap ? (
                        <>
                          <div>Dễ hiểu theo nghĩa đen: <strong>{q.trap.literal}</strong></div>
                          <p>{q.trap.note}</p>
                        </>
                      ) : (
                        <p>Nghĩa của từ đã lệch đi so với nghĩa từng chữ ghép lại.</p>
                      )}
                    </div>
                  ) : q.cls === 'mot-phan' ? (
                    <p className="pm-note hq-note">Một phần âm Hán Việt gợi ra nghĩa; phần còn lại cần nhớ.</p>
                  ) : q.cls === 'can-nho' ? (
                    <p className="pm-note hq-note">Âm Hán Việt ít gợi ra nghĩa trong tiếng Việt hiện nay, nên hãy nhớ nghĩa của cả từ.</p>
                  ) : (
                    <p className="pm-note hq-note">Âm Hán Việt gần như chính là nghĩa.</p>
                  )}
                </div>
              )}
            </div>
          )}

          {done && (
            <div className="hq-summary">
              <Finale kind={markFor(Math.floor((correctCount * 100) / Math.max(1, total)))} />
              <div className="hq-score" ref={scoreRef} tabIndex={-1} role="status">Đúng {correctCount} / {total} từ</div>
              {mistakes.length > 0 ? (
                <>
                  <button type="button" className="pm-btn hq-retry" onClick={retryMissed}>Làm lại các từ sai ({mistakes.length})</button>
                  <div className="pm-section-title hq-mistakes-title">Các từ cần xem lại</div>
                  <ul className="hq-mistakes">
                    {mistakes.map((m) => (
                      <li key={m.word.id}>
                        <button
                          type="button"
                          className="hq-mistake"
                          onClick={() => {
                            onSelectWord(m.word.word)
                            onClose()
                          }}
                        >
                          <span className="hq-part-han" lang="zh">{m.word.word}</span>
                          <span className="hq-part-hv" lang="vi">{m.word.hanViet ?? m.parts.map((p) => p.hanViet ?? '—').join(' ')}</span>
                          <span className="hq-part-mean" lang="vi">{m.word.meaningVi}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                </>
              ) : (
                <p className="pm-note">Bạn đã nhớ hết các từ trong lượt này.</p>
              )}
            </div>
          )}
        </div>

        {!session && (
          <div className="pm-foot">
            <button type="button" className="pm-btn pm-btn-primary" onClick={start} disabled={count === 0}>
              Bắt đầu <span className="kbd">Enter</span>
            </button>
          </div>
        )}
        {q && (
          <div className="pm-foot">
            <button ref={nextRef} type="button" className="pm-btn pm-btn-primary" onClick={next} disabled={!answered}>
              {!answered ? 'Chọn một đáp án' : index + 1 >= total ? 'Xem kết quả' : 'Tiếp'}{answered && <> <span className="kbd">Enter</span></>}
            </button>
          </div>
        )}
        {done && (
          <div className="pm-foot">
            <button type="button" className="pm-btn" onClick={onClose}>Đóng</button>
            <button type="button" className="pm-btn pm-btn-primary" onClick={start}>Làm lượt mới</button>
          </div>
        )}
      </div>
    </div>
  )
}
