// The show on screen: the stage, the top bar, the step being played and the way out.
import { useEffect, useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { setPlayPrefs, usePlayPrefs } from '../../motion/prefs'
import { preloadScene, prepareScene } from '../../scenes'
import { stopChinese } from '../../utils/speech'
import { isModalOpen, useModalDialog } from '../../utils/useModalA11y'
import type { Word } from '../../core'
import type { LessonRun, LessonStep } from '../course/run-types'
import { micRefused } from '../course/mic'
import { prefetchDetails } from '../char/detail'
import { Backdrop, Valance } from './Backdrop'
import { CurtainCall } from './CurtainCall'
import { Prompter } from './Prompter'
import { Ticket } from './parts'
import { Book, Quiz, Watch, Words } from './steps'
import { Surfing } from './Surfing'
import '../tour.css'
import './show.css'

export interface ShowViewProps {
  run: LessonRun
  title: string
  /** 'level.chapter.lesson': its last number is shown on the opening. */
  lessonId: string
  words: readonly Word[]
  onExit: () => void
  onFinish: (learned: string[]) => void
}

/** The parts of a lesson; a ribbon announces each new one. */
function actOf(step: LessonStep) {
  if (step.kind === 'guess' || step.kind === 'reveal') return 'watch'
  return step.kind === 'quiz' ? step.phase : step.kind
}
const RIBBON: Record<string, string> = { recall: 'Hỏi lại nhé!', watch: 'Cảnh mới', drill: 'Nhắc vở', word: 'Ghép từ', book: 'Đóng vở', surf: 'Lướt sóng!' }

/** Something is being asked: the backdrop holds still. */
function asking(step: LessonStep) {
  if (step.kind === 'guess') return true
  if (step.kind === 'quiz') return step.chosen === null
  if (step.kind === 'word') return !step.solved
  if (step.kind === 'surf') return true
  return step.kind === 'book' && !step.flipped
}

function Opening({ title, number, count, onNext }: { title: string; number: string; count: number; onNext: () => void }) {
  const next = useRef(onNext)
  next.current = onNext
  useEffect(() => {
    const t = setTimeout(() => next.current(), 2200)
    return () => clearTimeout(t)
  }, [])
  return (
    <button type="button" className="tr-show-open" onClick={onNext} data-primary aria-label={`Bài ${number}: ${title}. Chạm để bắt đầu.`}>
      <span className="tr-show-rays" />
      <span className="tr-show-open-no">Bài {number}</span>
      <span className="tr-show-open-title">{title}</span>
      <span className="tr-show-open-cast">
        {Array.from({ length: count }, (_, i) => (
          <i key={i} style={{ '--i': i } as React.CSSProperties}>
            ?
          </i>
        ))}
      </span>
      <span className="tr-show-open-tip">Chạm để mở màn</span>
    </button>
  )
}

function Leaving({ onStay, onLeave }: { onStay: () => void; onLeave: () => void }) {
  const { ref, dialogProps, titleId } = useModalDialog<HTMLDivElement>(onStay, { lockScroll: false })
  return (
    <div className="tr-show-veil" onClick={(e) => e.target === e.currentTarget && onStay()}>
      <div className="tr-show-dialog" ref={ref} {...dialogProps}>
        <h2 id={titleId}>Nghỉ giữa chừng?</h2>
        <Prompter title="Diễn chưa xong mà!" act="wave" mood="oops">
          Thẻ đã đóng vở vẫn còn, phần dở thì diễn lại.
        </Prompter>
        <Ticket onClick={onStay}>Xem tiếp</Ticket>
        <button type="button" className="tr-show-soft" onClick={onLeave}>
          Thoát
        </button>
      </div>
    </div>
  )
}

export function ShowView({ run, title, lessonId, words, onExit, onFinish }: ShowViewProps) {
  const { step } = run
  const { sound } = usePlayPrefs()
  const root = useRef<HTMLDivElement>(null)
  const [leaving, setLeaving] = useState(false)

  // A ribbon when the lesson moves on to its next part (never on the first one).
  const act = actOf(step)
  const last = useRef(act)
  const [ribbon, setRibbon] = useState<{ text: string; n: number } | null>(null)
  useEffect(() => {
    const before = last.current
    last.current = act
    if (before === act || before === 'open' || !RIBBON[act]) return
    setRibbon((r) => ({ text: RIBBON[act], n: (r?.n ?? 0) + 1 }))
  }, [act])

  useEffect(() => {
    void preloadScene()
    return () => stopChinese()
  }, [])
  // The tips of the lesson's characters are fetched as it opens; without them their buttons just stay away.
  const client = useQueryClient()
  useEffect(() => prefetchDetails(client, run.chars), [])
  // Refused the microphone in the meantime: no sea.
  useEffect(() => {
    if (step.kind === 'surf' && micRefused()) run.next()
  }, [step.kind])
  // The scenes coming up are built in the page's idle time, after the one on screen.
  const ahead = run.scenes.join('')
  useEffect(() => {
    const later = step.kind === 'open' ? run.scenes : run.scenes.slice(1)
    const t = setTimeout(() => later.slice(0, 2).forEach((h) => void prepareScene(h)), step.kind === 'open' ? 0 : 900)
    return () => clearTimeout(t)
  }, [ahead, step.kind === 'open'])

  const close = () => {
    // Past the notebook everything is learned: nothing left to lose.
    if (step.kind === 'curtain' || step.kind === 'surf') onFinish(step.learned)
    else if (step.kind === 'open') onExit()
    else setLeaving(true)
  }

  // Numbers pick, Enter goes on, Escape asks to leave.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      // A dialog over the show (the sea) keeps its keys to itself.
      if (leaving || isModalOpen() || e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey || e.repeat) return
      if (e.key === 'Escape') {
        e.preventDefault()
        close()
        return
      }
      const onButton = e.target instanceof HTMLElement && !!e.target.closest('button')
      const selector = e.key === 'Enter' && !onButton ? '[data-primary]' : /^[1-9]$/.test(e.key) ? `[data-key="${e.key}"]` : null
      if (!selector) return
      const button = root.current?.querySelector<HTMLButtonElement>(selector)
      if (!button || button.disabled) return
      e.preventDefault()
      button.click()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  return (
    <div className="tr-show" ref={root} data-step={step.kind} data-still={asking(step) || undefined} data-leaving={leaving || undefined}>
      <Backdrop />
      <Valance />
      <header className="tr-show-bar">
        <button type="button" className="tr-show-round" onClick={close} aria-label="Thoát buổi diễn">
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M6 6L18 18M18 6L6 18" />
          </svg>
        </button>
        <div className="tr-show-reel" role="progressbar" aria-label="Tiến độ buổi diễn" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.round(run.progress * 100)}>
          <span>
            <i style={{ transform: `scaleX(${step.kind === 'curtain' ? 1 : run.progress})` }} />
          </span>
        </div>
        <button type="button" className="tr-show-round" onClick={() => setPlayPrefs({ sound: !sound })} aria-label={sound ? 'Tắt tiếng' : 'Bật tiếng'} aria-pressed={!sound}>
          <svg viewBox="0 0 24 24" aria-hidden="true">
            <path d="M4 9H8L13 5V19L8 15H4Z" className="tr-show-solid" />
            <path d={sound ? 'M16 9Q18.5 12 16 15M18.5 6.5Q23 12 18.5 17.5' : 'M16.5 9.5L21.5 14.5M21.5 9.5L16.5 14.5'} />
          </svg>
        </button>
      </header>

      <main className="tr-show-body">
        {step.kind === 'open' && <Opening title={step.title} number={lessonId.split('.').pop()!} count={run.chars.length} onNext={run.next} />}
        {(step.kind === 'guess' || step.kind === 'reveal') && <Watch key={`watch${step.index}`} step={step} run={run} />}
        {step.kind === 'quiz' && <Quiz key={step.key} step={step} run={run} />}
        {step.kind === 'word' && <Words key={step.key} step={step} run={run} />}
        {step.kind === 'book' && <Book key={step.key} step={step} run={run} />}
        {step.kind === 'surf' && <Surfing key={step.key} step={step} run={run} />}
        {step.kind === 'curtain' && <CurtainCall step={step} run={run} title={title} words={words} onDone={() => onFinish(step.learned)} />}
      </main>

      {ribbon && (
        <p className="tr-show-ribbon" key={ribbon.n} aria-hidden="true">
          {ribbon.text}
        </p>
      )}
      {leaving && <Leaving onStay={() => setLeaving(false)} onLeave={onExit} />}
    </div>
  )
}
