/**
 * The new app, first land only (docs/ban-moi/ke-hoach.md, step 2): open it with /?ban=moi. It works on the same review
 * cards as the current app, which stays as it is; the three other tabs lead there until they are made.
 */
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState } from 'react'
import { BookOpen, Clapperboard, RotateCcw, UserRound } from 'lucide-react'
import { useBundle } from '../data/useBundle'
import { computeStreak, useDaily, useNow } from '../learn/daily'
import { dueCount, useLearnData } from '../learn/srs'
import { loadChapter } from './course/course'
import { chapterProgress, currentLesson, dueInChapter } from './course/progress'
import { Land } from './land/Land'
import { Peek } from './Peek'
import type { Chapter, LessonId } from './types'
import './tour.css'
import './tour-app.css'

const loadShow = () => import('./stage/Show')
const Show = lazy(loadShow)

const LAND = '1.1'

type Over = { kind: 'show'; lesson: LessonId } | { kind: 'peek'; hanzi: string } | null

const OTHERS = [
  { label: 'Ôn', href: '/?mode=review', Icon: RotateCcw },
  { label: 'Rạp', href: '/?view=library', Icon: Clapperboard },
  { label: 'Tôi', href: '/?view=stats', Icon: UserRound },
]

export default function TourApp() {
  const bundle = useBundle()
  const learn = useLearnData()
  const daily = useDaily()
  const now = useNow()
  const [chapter, setChapter] = useState<Chapter | null>(null)
  const [failed, setFailed] = useState(false)
  const [attempt, setAttempt] = useState(0)
  const [over, setOver] = useState<Over>(null)
  const [growing, setGrowing] = useState<string[]>([])

  useEffect(() => {
    document.title = 'Gánh hát Mực'
    void loadShow().catch(() => {}) // in memory before the first tap
  }, [])

  useEffect(() => {
    let gone = false
    setFailed(false)
    loadChapter(LAND).then(
      (c) => !gone && setChapter(c),
      () => !gone && setFailed(true),
    )
    return () => {
      gone = true
    }
  }, [attempt])

  // A show or a scene is one step of history: Back returns to the land.
  const open = useCallback((next: NonNullable<Over>) => {
    window.history.pushState({ tour: true }, '')
    setOver(next)
  }, [])
  const pushed = useRef(false)
  pushed.current = over !== null
  const close = useCallback(() => {
    if (pushed.current) window.history.back()
  }, [])
  useEffect(() => {
    const onPop = () => setOver(null)
    window.addEventListener('popstate', onPop)
    return () => window.removeEventListener('popstate', onPop)
  }, [])

  const characters = useMemo(() => new Map((bundle.data?.characters ?? []).map((c) => [c.hanzi, c])), [bundle.data])
  const progress = useMemo(() => (chapter ? chapterProgress(chapter, learn) : {}), [chapter, learn])
  const streak = useMemo(() => computeStreak(daily.days, now).current, [daily.days, now])
  const due = useMemo(() => (chapter ? dueInChapter(chapter, learn, now) : []), [chapter, learn, now])
  const dueAll = dueCount(learn)

  if (failed) {
    return (
      <div className="tr-app-wait" role="alert">
        <p>Chưa mở được vùng đất này.</p>
        <button type="button" className="tr-ticket" onClick={() => setAttempt((n) => n + 1)}>Thử lại</button>
      </div>
    )
  }
  // First visit without a connection: the sample lacks most characters of a lesson. The query keeps trying by itself.
  if (bundle.data?.offline) {
    return (
      <div className="tr-app-wait" role="alert">
        <p>Lần đầu vào cần có mạng để tải từ điển.<br />Có mạng là mình mở màn ngay.</p>
        <button type="button" className="tr-ticket" disabled={bundle.isFetching} onClick={() => void bundle.refetch()}>
          {bundle.isFetching ? 'Đang thử…' : 'Thử lại'}
        </button>
      </div>
    )
  }
  // The small built-in sample stands in until the dictionary is here: lessons need the real one.
  if (!chapter || !bundle.data || bundle.isPlaceholderData) return <div className="tr-app-wait" role="status">Đang dựng sân khấu…</div>

  const lesson = over?.kind === 'show' ? chapter.lessons.find((l) => l.id === over.lesson) : undefined
  const covered = over?.kind === 'show'

  return (
    <div className="tr-app">
      <div className="tr-app-land" inert={over !== null} hidden={covered}>
        <Land
          chapter={chapter}
          progress={progress}
          current={currentLesson(chapter, learn)}
          streak={streak}
          due={due}
          growing={growing}
          onGrown={() => setGrowing([])}
          onPlay={(id) => open({ kind: 'show', lesson: id })}
          onOpenChar={(hanzi) => open({ kind: 'peek', hanzi })}
        />
        <nav className="tr-app-nav" aria-label="Điều hướng chính">
          <button type="button" aria-current="page">
            <BookOpen size={22} aria-hidden="true" />
            <span>Học</span>
          </button>
          {OTHERS.map(({ label, href, Icon }) => (
            <a key={label} href={href} aria-label={label === 'Ôn' && dueAll > 0 ? `Ôn, ${dueAll} thẻ đến hạn` : undefined}>
              <Icon size={22} aria-hidden="true" />
              <span>{label}</span>
              {label === 'Ôn' && dueAll > 0 && <i aria-hidden="true">{dueAll > 99 ? '99+' : dueAll}</i>}
            </a>
          ))}
        </nav>
      </div>
      {lesson && (
        <Suspense fallback={<div className="tr-app-wait" role="status">Đang dựng sân khấu…</div>}>
          <Show
            chapter={chapter}
            lesson={lesson}
            characters={characters}
            words={bundle.data.words}
            onExit={close}
            onFinish={(learned) => {
              setGrowing(learned)
              close()
            }}
          />
        </Suspense>
      )}
      {over?.kind === 'peek' && <Peek hanzi={over.hanzi} characters={characters} onClose={close} />}
    </div>
  )
}
