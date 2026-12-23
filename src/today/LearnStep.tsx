import { Suspense, useCallback, useEffect, useId, useMemo, useRef, useState, type CSSProperties, type ReactNode } from 'react'
import { Volume2, X } from 'lucide-react'
import type { BundleCharacter, Component, Word } from '../core'
import { primaryReading } from '../core/lookup'
import { useModalDialog } from '../utils/useModalA11y'
import { haptic } from '../utils/haptic'
import { prefetchChinese, speakChinese, stopChinese } from '../utils/speech'
import { prefersReducedMotion, useSwipe, type SwipeDir } from '../hooks/useSwipe'
import { flyGlyph } from '../motion/fx'
import { sfx } from '../motion/sfx'
import { tellMuc } from '../mascot/bus'
import type { FinaleProps } from '../mascot/Finale'
import type { SessionMucProps } from '../mascot/session/SessionMuc'
import { preloadable } from '../data/preloadable'
import { buildQueue, getLearnData, setKnown } from '../learn/srs'
import { getDaily, learnNewToday, newCandidates } from '../learn/daily'
import { TonePinyin } from '../components/TonePinyin'
import { HanziWriterCanvas } from '../components/HanziWriterCanvas'
import { knownWords } from '../learn/knownWords'
import { newlyReadable, nextUnlock, studiedChars } from '../learn/readable'
import { ReadableTile } from './ReadableTile'
import { useInsight, usePrefetchInsight } from '../learn-ui/insight'
import { Mnemonic, PartsEquation } from '../learn-ui/Insight'
import '../styles/learn-step.css'

export interface LearnStepProps {
  queue: string[]
  characters: BundleCharacter[]
  words?: readonly Word[]
  components?: readonly Component[]
  onClose: () => void
  onFinished: () => void
  onOpenCharacter: (h: string) => void
}

// Only the last screen needs the seal: fetched while the session runs. If it cannot load, the words still arrive.
const Finale = preloadable<FinaleProps>(() =>
  import('../mascot/Finale').then(
    (m) => m.Finale,
    () => function NoFinale({ onLand }: FinaleProps) {
      useEffect(() => onLand?.())
      return null
    },
  ),
)

// Mực in the header: his own chunk. If it cannot load, the lesson goes on without him.
const SessionMuc = preloadable<SessionMucProps>(() => import('../mascot/session/SessionMuc').then((m) => m.SessionMuc, () => () => null))

const GUARD_MS = 280
const TILE_MAX = 6
const HINT_KEY = 'hibu_hint_swipe'

/** The swipe hint is for a touch screen's very first learn session. */
function wantsSwipeHint(): boolean {
  try {
    return !!window.matchMedia?.('(pointer: coarse)').matches && !localStorage.getItem(HINT_KEY)
  } catch {
    return false
  }
}

/** The card leaves toward the side it was swiped to: a copy flies on, so the next character is usable at once. */
function flyAway(card: HTMLElement, stage: HTMLElement, side: 1 | -1) {
  if (prefersReducedMotion() || !card.animate) return
  const from = card.style.transform
  card.style.transform = ''
  const at = card.getBoundingClientRect()
  card.style.transform = from
  const host = stage.getBoundingClientRect()
  const ghost = card.cloneNode(true) as HTMLElement
  ghost.querySelectorAll('[data-testid]').forEach((n) => n.removeAttribute('data-testid'))
  ghost.classList.add('ls-ghost')
  ghost.setAttribute('aria-hidden', 'true')
  ghost.inert = true
  Object.assign(ghost.style, { left: `${at.left - host.left}px`, top: `${at.top - host.top}px`, width: `${at.width}px`, height: `${at.height}px` })
  stage.append(ghost)
  const away = ghost.animate(
    [{ transform: from || 'none', opacity: 1 }, { transform: `translateX(${side * (host.width + 40)}px) rotate(${side * 8}deg)`, opacity: 0.3 }],
    { duration: 300, easing: 'cubic-bezier(.3, .2, .7, 1)', fill: 'forwards' },
  )
  away.finished.then(() => ghost.remove(), () => ghost.remove())
}

/** The scrolling body with a card that follows the finger sideways. Its own component: a drag re-renders only this. */
function SwipeCard({ children, onSwipe, onLean }: { children: ReactNode; onSwipe: (dir: SwipeDir, card: HTMLElement) => void; onLean: (side: 'left' | 'right' | null) => void }) {
  const card = useRef<HTMLDivElement>(null)
  const swipe = useSwipe({
    axis: 'x',
    threshold: 80,
    pointerTypes: ['touch', 'pen'],
    // In write mode the finger draws.
    ignoreSelector: '.ls-stroke:has(.st-writer[data-mode="quiz"])',
    onSwipe: (dir) => card.current && onSwipe(dir, card.current),
  })
  const x = swipe.dragging ? swipe.offset : 0
  const side = x > 0 ? 'right' : x < 0 ? 'left' : null
  const lean = Math.abs(x) >= 40 ? side : null
  useEffect(() => {
    onLean(lean)
    return () => onLean(null)
  }, [lean, onLean])
  const style = x
    ? ({ transform: `translateX(${x}px) rotate(${Math.max(-5, Math.min(5, x / 30))}deg)`, ['--ls-p' as string]: Math.min(1, Math.abs(x) / 90) } as CSSProperties)
    : undefined
  return (
    <div className="pm-body ls-body" {...swipe.bind}>
      <div ref={card} className={`ls-card${swipe.dragging ? ' is-dragging' : ''}`} data-side={side ?? undefined} style={style}>
        {children}
        <span className="ls-stamp ls-stamp-yes" aria-hidden="true">Đã nhớ</span>
        <span className="ls-stamp ls-stamp-add" aria-hidden="true">Thêm vào ôn</span>
      </div>
    </div>
  )
}

/** One new character: see it, Hán Việt, why it looks like this, memory aid, meaning and strokes; then decide how to review it. */
export function LearnStep({ queue, characters, words, components, onClose, onFinished, onOpenCharacter }: LearnStepProps) {
  const { ref: dialogRef, titleId, dialogProps } = useModalDialog<HTMLDivElement>(onClose)
  const byHanzi = useMemo(() => new Map(characters.map((c) => [c.hanzi, c])), [characters])

  const [list, setList] = useState<string[]>(() => [...queue])
  const [index, setIndex] = useState(0)
  const [skipped, setSkipped] = useState(0)
  const [learned, setLearned] = useState<string[]>([])
  const [knownList, setKnownList] = useState<string[]>([])
  // What the learner had studied when the session began: the recap shows only what this session opened.
  const [before] = useState(() => studiedChars(getLearnData()))
  const [lean, setLean] = useState<'left' | 'right' | null>(null)
  const [hint, setHint] = useState(wantsSwipeHint)
  const [landed, setLanded] = useState(false)
  const [turned, setTurned] = useState<ReadonlySet<string>>(new Set())
  const leadId = useId()

  const done = index >= list.length
  const hanzi = done ? null : list[index]
  const char = hanzi ? byHanzi.get(hanzi) : undefined
  const reading = char ? primaryReading(char) : null
  const nextReading = (() => {
    const n = list[index + 1]
    const c = n ? byHanzi.get(n) : undefined
    return c ? primaryReading(c) : null
  })()

  const insight = useInsight(hanzi, characters, components)
  usePrefetchInsight(list[index + 1])
  const already = useMemo(() => (hanzi ? knownWords(hanzi, words ?? [], reading?.hanViet) : []), [hanzi, words, reading?.hanViet])

  const stageRef = useRef<HTMLDivElement>(null)
  const glyphRef = useRef<HTMLDivElement>(null)
  const counterRef = useRef<HTMLSpanElement>(null)
  const shownAt = useRef(0)
  const addRef = useRef<HTMLButtonElement>(null)
  const finishRef = useRef<HTMLButtonElement>(null)

  const play = useCallback(() => {
    if (hanzi) speakChinese(hanzi, 1, reading?.pinyin)
  }, [hanzi, reading?.pinyin])

  // New character on screen: reset the double-press guard, say it once, warm the next one, keep focus on the primary answer.
  useEffect(() => {
    if (!hanzi) return
    shownAt.current = Date.now()
    prefetchChinese(reading?.pinyin, nextReading?.pinyin)
    const t = window.setTimeout(() => speakChinese(hanzi, 1, reading?.pinyin), 220)
    addRef.current?.focus({ preventScroll: true })
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hanzi])

  useEffect(() => {
    if (done) finishRef.current?.focus({ preventScroll: true })
  }, [done])
  useEffect(() => () => stopChinese(), [])
  useEffect(() => Finale.preload(), [])

  const popCounter = useCallback(() => {
    if (!prefersReducedMotion()) counterRef.current?.animate?.([{ scale: 1 }, { scale: 1.3 }, { scale: 1 }], { duration: 340, easing: 'cubic-bezier(.2,.9,.3,1)' })
  }, [])

  /** Feedback for an answer: paper, and the character goes where it was sent (a swipe already threw the whole card). */
  const sendOff = useCallback(
    (swiped: boolean) => {
      sfx.paper()
      const glyph = glyphRef.current
      if (swiped || prefersReducedMotion() || !glyph || !counterRef.current || !hanzi) popCounter()
      else flyGlyph(hanzi, glyph, counterRef.current, { size: parseFloat(getComputedStyle(glyph).fontSize), onLand: popCounter })
      if (hint) {
        setHint(false)
        try {
          localStorage.setItem(HINT_KEY, '1')
        } catch {
          // storage blocked: the hint simply shows again next time
        }
      }
    },
    [hanzi, hint, popCounter],
  )

  const answer = useCallback(
    (remembered: boolean, swiped = false): boolean => {
      if (!hanzi || Date.now() - shownAt.current < GUARD_MS) return false
      shownAt.current = Date.now()
      sendOff(swiped)
      learnNewToday(hanzi, remembered)
      // Putting it on the review pile is not a verdict: only "Đã nhớ" counts as a right answer.
      tellMuc({ type: 'learned', hanzi })
      if (remembered) tellMuc({ type: 'answer', where: 'learn', right: true })
      setLearned((l) => (l.includes(hanzi) ? l : [...l, hanzi]))
      setIndex((i) => i + 1)
      return true
    },
    [hanzi, sendOff],
  )

  const markKnown = useCallback(() => {
    if (!hanzi || Date.now() - shownAt.current < GUARD_MS) return
    shownAt.current = Date.now()
    haptic.tap()
    sendOff(false)
    setKnown([hanzi], true)
    setKnownList((l) => [...l, hanzi])
    // Marking "already known" does not count toward the goal: pull in the next candidate to keep the session's size.
    const have = new Set(list)
    const extra = newCandidates(getLearnData(), getDaily(), characters, list.length + 12).find((h) => !have.has(h))
    if (extra) setList((l) => [...l, extra])
    setSkipped((s) => s + 1)
    setIndex((i) => i + 1)
  }, [hanzi, list, characters, sendOff])

  const onSwipe = useCallback(
    (dir: SwipeDir, card: HTMLElement) => {
      const stage = stageRef.current
      if (stage && answer(dir === 'right', true)) {
        haptic.tap()
        flyAway(card, stage, dir === 'right' ? 1 : -1)
      }
    },
    [answer],
  )

  const state = useRef({ done, answer, markKnown })
  state.current = { done, answer, markKnown }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      const k = e.key
      if (k === 'Escape' || k === 'Tab') return
      const s = state.current
      const onButton = (e.target as HTMLElement | null)?.tagName === 'BUTTON'
      const swallow = () => {
        e.preventDefault()
        e.stopPropagation()
      }
      if (k === ' ' || k === 'Enter') {
        if (onButton) return // a focused button keeps its native Space / Enter behaviour
        swallow()
        if (e.repeat || s.done) return
        s.answer(false)
        return
      }
      if (k === '1' || k === '2') {
        swallow()
        if (e.repeat || s.done) return
        s.answer(k === '2')
      }
    }
    window.addEventListener('keydown', onKey, { capture: true })
    return () => window.removeEventListener('keydown', onKey, { capture: true })
  }, [])

  const position = Math.min(index + 1 - skipped, list.length - skipped)
  const totalShown = list.length - skipped
  const dueNow = done ? buildQueue(getLearnData()).length : 0
  const knownCount = knownList.length
  const recap = useMemo(() => {
    if (!done) return null
    const unlocked = newlyReadable(before, [...learned, ...knownList], words ?? [])
    if (unlocked.length) return { unlocked, next: null }
    const data = getLearnData()
    const next = nextUnlock(studiedChars(data), newCandidates(data, getDaily(), characters, 10), words ?? [])
    return { unlocked, next }
  }, [done, before, learned, knownList, words, characters])
  const unlocked = recap?.unlocked ?? []
  const nextHv = recap?.next ? byHanzi.get(recap.next.hanzi) : undefined
  const turn = (w: string) =>
    setTurned((s) => {
      const next = new Set(s)
      if (!next.delete(w)) next.add(w)
      return next
    })

  return (
    <div className="pm-backdrop">
      <div ref={dialogRef} {...dialogProps} className="pm-dialog pm-md ls-dialog" data-lean={lean ?? undefined} data-testid="learn-step">
        <div className="pm-header">
          <h2 id={titleId} className="pm-title">{done ? 'Xong phần học mới' : 'Học chữ mới'}</h2>
          {!done && totalShown > 0 && (
            <span ref={counterRef} className="pm-meta ls-progress" aria-live="polite" data-testid="learn-progress">
              {position} / {totalShown}
            </span>
          )}
          {!done && (
            <Suspense fallback={null}>
              <SessionMuc where="learn" noun="chữ" card={index} left={list.length - index} />
            </Suspense>
          )}
          <div className="pm-header-actions">
            <button type="button" className="pm-icon-btn pm-close" onClick={onClose} aria-label="Đóng" title="Đóng (Esc)">
              <X size={18} />
            </button>
          </div>
        </div>

        {totalShown > 0 && (
          <div className="ls-bar" aria-hidden="true">
            <div style={{ transform: `scaleX(${done ? 1 : (position - 1) / totalShown})` }} />
          </div>
        )}

        {done ? (
          <>
          <div className="pm-body ls-body ls-summary">
            {(learned.length > 0 || knownCount > 0) && (
              <Suspense fallback={<div className="ls-finale-wait" />}>
                <Finale kind="done" onLand={() => setLanded(true)} />
              </Suspense>
            )}
            <h3 className="ls-lead" id={leadId}>
              {unlocked.length > 0
                ? `Bạn vừa đọc thêm được ${unlocked.length} từ`
                : learned.length > 0 ? `Bạn vừa học ${learned.length} chữ mới` : knownCount > 0 ? 'Đã ghi nhận các chữ bạn đã thuộc' : 'Chưa có chữ mới nào'}
            </h3>
            {unlocked.length > 0 && (
              <div className="ls-unlock">
                <ul className="ls-tiles" aria-label="Từ mới đọc được" data-testid="learn-unlocked">
                  {unlocked.slice(0, TILE_MAX).map((w, i) => (
                    <li key={w.word} className={landed ? 'pl-arrive' : 'ls-wait'} style={{ ['--i' as string]: i }}>
                      <ReadableTile word={w} open={turned.has(w.word)} onToggle={() => turn(w.word)} />
                    </li>
                  ))}
                </ul>
                <p className="ls-note ls-more">
                  {unlocked.length > TILE_MAX && `và ${unlocked.length - TILE_MAX} từ khác. `}Chạm một từ để lật xem.
                </p>
              </div>
            )}
            {recap?.next && (
              <p className="ls-next" data-testid="learn-next-unlock">
                Thêm chữ <span lang="zh">{recap.next.hanzi}</span>
                {nextHv && primaryReading(nextHv)?.hanViet ? ` (${primaryReading(nextHv)!.hanViet})` : ''} nữa là đọc được{' '}
                <span lang="zh">{recap.next.word.word}</span>
                {recap.next.word.hanViet ? ` (${recap.next.word.hanViet})` : ''}.
              </p>
            )}
            {learned.length > 0 && (
              <ul className="ls-learned" aria-label="Các chữ vừa học">
                {learned.map((h) => {
                  const r = byHanzi.get(h) ? primaryReading(byHanzi.get(h)!) : null
                  return (
                    <li key={h}>
                      <button type="button" className="ls-chip" onClick={() => onOpenCharacter(h)} title={`Xem chi tiết chữ ${h}`}>
                        <span className="ls-chip-han" lang="zh">{h}</span>
                        <span className="ls-chip-hv">{r?.hanViet ? r.hanViet.toUpperCase() : r?.pinyin ?? ''}</span>
                      </button>
                    </li>
                  )
                })}
              </ul>
            )}
            {knownCount > 0 && learned.length > 0 && <p className="ls-note">Đã ghi nhận thêm {knownCount} chữ bạn biết rồi.</p>}
            <p className="ls-note">
              {dueNow > 0
                ? 'Ôn ngay khi còn nhớ sẽ giúp chữ ở lại lâu hơn.'
                : 'Những chữ bạn nhớ rồi sẽ được nhắc lại vào ngày mai.'}
            </p>
          </div>
          <div className="pm-foot pm-foot-answers">
            {dueNow > 0 ? (
              <button type="button" ref={finishRef} className="pm-btn pm-btn-primary" onClick={onFinished} aria-describedby={leadId} data-testid="learn-finish">
                Ôn ngay ({dueNow})
              </button>
            ) : (
              <button type="button" ref={finishRef} className="pm-btn pm-btn-primary" onClick={onClose} aria-describedby={leadId} data-testid="learn-finish">
                Xong
              </button>
            )}
          </div>
          </>
        ) : (
          <>
            <div ref={stageRef} className="ls-stage">
              <SwipeCard key={hanzi} onSwipe={onSwipe} onLean={setLean}>
              <div className="ls-main">
                <div className="ls-head">
                  <div ref={glyphRef} className="ls-glyph" lang="zh" data-testid="learn-char">{hanzi}</div>
                  <div className="ls-head-text">
                    {reading?.hanViet && <div className="ls-hv">{reading.hanViet.toUpperCase()}</div>}
                    {reading?.pinyin && (
                      <div className="ls-py">
                        <TonePinyin pinyin={reading.pinyin} />
                        <button type="button" className="pm-icon-btn ls-speak" onClick={play} aria-label="Nghe phát âm" title="Nghe phát âm">
                          <Volume2 size={18} />
                        </button>
                      </div>
                    )}
                  </div>
                  <button type="button" className="pm-btn pm-btn-ghost ls-known" onClick={markKnown} data-testid="learn-known" aria-label={`Biết rồi: bỏ qua chữ ${hanzi}, chỉ nhắc lại thỉnh thoảng`}>
                    Biết rồi
                  </button>
                </div>
                <PartsEquation parts={insight.parts} result={{ glyph: hanzi!, hanViet: reading?.hanViet, meaning: reading?.meaningVi }} />
                <Mnemonic text={insight.mnemonic} loading={insight.loading} />
                {reading?.meaningVi && <p className="ls-mean">{reading.meaningVi}</p>}
                {!reading && <p className="ls-mean">Chưa có dữ liệu cho chữ này.</p>}
                {already.length > 0 && (
                  <div className="ls-already" data-testid="learn-already">
                    <span className="ls-already-lead">Bạn đã biết</span>
                    {already.map((w) => (
                      <button key={w.word} type="button" className="ls-word" onClick={() => speakChinese(w.word, 1, w.pinyin)} title={`Nghe ${w.word}`}>
                        <span lang="zh" className="ls-word-han">{w.word}</span>
                        <span>{w.hanViet}</span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
              <div className="ls-stroke" role="group" aria-label="Thứ tự nét">
                <HanziWriterCanvas key={hanzi} hanzi={hanzi!} defaultMode="animate" />
              </div>
              </SwipeCard>
              {hint && <p className="ls-hint" aria-hidden="true">Vuốt phải: đã nhớ · vuốt trái: thêm vào ôn</p>}
            </div>

            <div className="pm-foot pm-foot-answers">
              <button type="button" ref={addRef} className="pm-btn pm-btn-primary ls-answer" onClick={() => answer(false)} data-testid="learn-add">
                <span className="ls-answer-main">
                  Thêm vào ôn <kbd>1</kbd>
                </span>
                <span className="ls-answer-sub">ôn lại ngay hôm nay</span>
              </button>
              <button type="button" className="pm-btn ls-answer ls-remember" onClick={() => answer(true)} data-testid="learn-remembered">
                <span className="ls-answer-main">
                  Đã nhớ <kbd>2</kbd>
                </span>
                <span className="ls-answer-sub">ôn lại ngày mai</span>
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  )
}
