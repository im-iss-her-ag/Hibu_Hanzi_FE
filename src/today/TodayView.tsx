import { useEffect, useMemo, useRef, useState } from 'react'
import { ArrowRight, BarChart3, Check, ChevronDown, Flame, Sprout } from 'lucide-react'
import type { BundleCharacter, Component, HskLevel, Word } from '../core'
import { primaryReading } from '../core/lookup'
import { TonePinyin } from '../components/TonePinyin'
import { isWordKey, nextDueAt, useLearnData } from '../learn/srs'
import {
  GOAL_OPTIONS,
  buildTodayPlan,
  computeStreak,
  newCandidates,
  updateDaily,
  useDaily,
  useNow,
  type DailyGoal,
} from '../learn/daily'
import { LearnStep } from './LearnStep'
import '../styles/today.css'

export interface TodayViewProps {
  characters: BundleCharacter[]
  /** For the Hán Việt / chiết tự help in the learn step (both come with the bundle, no request needed). */
  words?: Word[]
  components?: Component[]
  onStartReview: () => void
  onOpenStats: () => void
  /** @deprecated no longer used by Hôm nay */
  onOpenStudio?: () => void
  onOpenCharacter: (h: string) => void
  /** Optional: tells the app shell when the guided learn dialog is open (so global shortcuts stay quiet). */
  onLearnOpenChange?: (open: boolean) => void
}

const RING_R = 54
const RING_C = 2 * Math.PI * RING_R
const LEVELS: HskLevel[] = [1, 2, 3, 4, 5, 6]

function relDue(t: number, now: number): string {
  const m = Math.round((t - now) / 60_000)
  if (m <= 1) return 'ngay bây giờ'
  if (m < 60) return `sau ${m} phút`
  const h = Math.round(m / 60)
  if (h < 24) return `sau ${h} giờ`
  const d = Math.round(h / 24)
  return d <= 1 ? 'ngày mai' : `sau ${d} ngày`
}

export function TodayView({ characters, words, components, onStartReview, onOpenStats, onOpenCharacter, onLearnOpenChange }: TodayViewProps) {
  const learn = useLearnData()
  const daily = useDaily()
  const now = useNow()
  const plan = useMemo(() => buildTodayPlan(learn, daily, characters, now), [learn, daily, characters, now])
  const streak = useMemo(() => computeStreak(daily.days, now), [daily.days, now])
  const [learnQueue, setLearnQueue] = useState<string[] | null>(null)
  const learnOpen = learnQueue !== null

  const cbRef = useRef(onLearnOpenChange)
  cbRef.current = onLearnOpenChange
  useEffect(() => {
    cbRef.current?.(learnOpen)
  }, [learnOpen])
  useEffect(() => () => cbRef.current?.(false), [])

  // Brand-new learner: no cards, no marks, no activity. Show an invitation, not a dashboard of zeros.
  const fresh = useMemo(
    () => Object.keys(learn.cards).length === 0 && Object.keys(learn.known).length === 0 && Object.keys(daily.days).length === 0,
    [learn.cards, learn.known, daily.days],
  )

  const more = useMemo(
    () => (plan.next === 'done' ? newCandidates(learn, daily, characters, 5) : []),
    [plan.next, learn, daily, characters],
  )
  const due = useMemo(() => nextDueAt(learn), [learn])

  const byHanzi = useMemo(() => new Map(characters.map((c) => [c.hanzi, c])), [characters])
  const learnedCount = useMemo(() => {
    const set = new Set<string>()
    for (const [h, c] of Object.entries(learn.cards)) if (!isWordKey(h) && c.reps > 0) set.add(h)
    for (const h of Object.keys(learn.known)) if (!isWordKey(h)) set.add(h)
    return set.size
  }, [learn.cards, learn.known])

  // Ring = new characters today (same measure as "Còn N chữ"); reviews live in the review card only.
  const doneN = Math.min(plan.newDone, plan.goal)
  const total = doneN + plan.newQueue.length
  const ringProgress = total > 0 ? doneN / total : 0
  const pct = Math.round(ringProgress * 100)
  // Ring animates from empty on mount, and from its previous value afterwards: paint at the old/full-offset value first, apply the new one two frames later.
  const [ringShown, setRingShown] = useState(0)
  useEffect(() => {
    let id2 = 0
    const id1 = requestAnimationFrame(() => { id2 = requestAnimationFrame(() => setRingShown(ringProgress)) })
    return () => { cancelAnimationFrame(id1); cancelAnimationFrame(id2) }
  }, [ringProgress])
  const complete = plan.newQueue.length === 0 && doneN > 0
  const nextChar = plan.newQueue[0]
  const hasDue = plan.dueLeft > 0
  // Due cards that were all first learned today are a quick recap, not a backlog: keep "Học tiếp" primary.
  const oldDue = useMemo(() => {
    const start = new Date(now)
    start.setHours(0, 0, 0, 0)
    const inNew = new Set(plan.newQueue)
    let n = 0
    for (const [h, c] of Object.entries(learn.cards)) if (c.due <= now && !inNew.has(h) && c.added < start.getTime()) n++
    return n
  }, [learn.cards, now, plan.newQueue])
  const reviewFirst = hasDue && (oldDue > 0 || plan.newQueue.length === 0)
  const upcoming = plan.newQueue.slice(0, 6)
  const dueTop = useMemo(() => {
    const items: string[] = []
    const inNew = new Set(plan.newQueue)
    for (const [h, c] of Object.entries(learn.cards)) {
      if (!isWordKey(h) && c.due <= now && !inNew.has(h)) items.push(h)
      if (items.length >= 4) break
    }
    return items
  }, [learn.cards, now, plan.newQueue])

  const doneSummary = [plan.newDone > 0 && `học ${plan.newDone} chữ mới`, plan.reviewedToday > 0 && `ôn ${plan.reviewedToday} thẻ`]
    .filter(Boolean)
    .join(' và ')
  const dateLabel = new Date(now).toLocaleDateString('vi-VN', { weekday: 'long', day: 'numeric', month: 'numeric' })

  const startLearn = () => setLearnQueue(plan.newQueue)

  const sourceValue = daily.track === 'hanviet' ? 'hanviet' : `hsk-${daily.level}`
  const onSource = (v: string) => {
    if (v === 'hanviet') updateDaily({ track: 'hanviet' })
    else updateDaily({ track: 'hsk', level: Number(v.slice(4)) as HskLevel })
  }

  const goalRefs = useRef<(HTMLButtonElement | null)[]>([])
  const onGoalKey = (e: React.KeyboardEvent, i: number) => {
    let n = i
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') n = (i + 1) % GOAL_OPTIONS.length
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') n = (i - 1 + GOAL_OPTIONS.length) % GOAL_OPTIONS.length
    else return
    e.preventDefault()
    updateDaily({ goal: GOAL_OPTIONS[n] })
    goalRefs.current[n]?.focus()
  }

  // newCandidates draws from the chosen level UP to HSK 6, so "exhausted" means that whole range is learned:
  // a higher level cannot help, a lower one (or the Hán Việt list) can.
  const exhaustedNote = (() => {
    if (!plan.exhausted) return null
    const left = plan.newQueue.length
    const lead = (what: string) => (left > 0 ? `Chỉ còn ${left} chữ mới ${what}.` : `Đã học hết chữ mới ${what}.`)
    if (daily.track === 'hanviet') return { text: lead('trong danh sách Hán Việt'), prev: null as null | HskLevel }
    if (daily.level > 1) return { text: lead(`từ HSK ${daily.level} trở lên`), prev: (daily.level - 1) as HskLevel }
    return { text: lead('ở các cấp HSK'), prev: null as null | HskLevel }
  })()

  const settings = (
    <section className="td-card td-settings" aria-label="Cài đặt học hằng ngày">
      <div className="td-field">
        <span className="td-field-label" id="td-goal-label">Chữ mới mỗi ngày</span>
        <div className="td-seg" role="radiogroup" aria-labelledby="td-goal-label" data-testid="today-goal">
          {GOAL_OPTIONS.map((g, i) => {
            const on = daily.goal === g
            return (
              <button
                key={g}
                ref={(el) => {
                  goalRefs.current[i] = el
                }}
                type="button"
                role="radio"
                aria-checked={on}
                data-value={g}
                tabIndex={on ? 0 : -1}
                className={`td-seg-btn${on ? ' on' : ''}`}
                onClick={() => updateDaily({ goal: g as DailyGoal })}
                onKeyDown={(e) => onGoalKey(e, i)}
              >
                {g}
              </button>
            )
          })}
        </div>
      </div>
      <div className="td-field">
        <label className="td-field-label" htmlFor="td-source">Cấp độ</label>
        <div className="td-select-wrap">
          <select id="td-source" className="td-select" value={sourceValue} onChange={(e) => onSource(e.target.value)} data-testid="today-source">
            {LEVELS.map((l) => (
              <option key={l} value={`hsk-${l}`}>HSK {l}</option>
            ))}
            <option value="hanviet">Hán Việt</option>
          </select>
          <ChevronDown className="td-select-chev" size={16} aria-hidden="true" />
        </div>
      </div>
    </section>
  )

  const learnLabel = nextChar ? (fresh || doneN === 0 ? 'Bắt đầu' : 'Học tiếp') : ''
  const learnBtnInner = (
    <>
      <span>{learnLabel}{fresh || doneN === 0 ? ':' : ''}</span>
      <span className="td-cta-han" lang="zh-Hans">{nextChar}</span>
      <ArrowRight size={18} aria-hidden="true" />
    </>
  )

  return (
    <div className="td" data-testid="today-view">
      <div className="pg">
        <header className="pg-head">
          <h1 className="pg-title">{complete && !hasDue ? 'Hôm nay xong rồi' : 'Hôm nay'}</h1>
          <p className="pg-sub td-date">{dateLabel}</p>
          <button type="button" className="td-iconbtn" onClick={onOpenStats} aria-label="Thống kê" title="Thống kê" data-testid="today-stats">
            <BarChart3 size={20} aria-hidden="true" />
          </button>
        </header>

        <div className="td-cols">
          <div className="td-primary">
            {reviewFirst && (
              <section className="td-card td-review" aria-label="Thẻ cần ôn" data-testid="today-review">
                <div className="td-review-stack" aria-hidden="true">
                  {dueTop.slice(0, 1).map((h) => (
                    <span key={h} className="td-review-han" lang="zh-Hans">{h}</span>
                  ))}
                </div>
                <div className="td-review-text">
                  <p className="td-review-title" data-testid="today-due-count"><b>{plan.dueLeft}</b> thẻ cần ôn</p>
                  {dueTop.length > 0 && <p className="td-sub" lang="zh-Hans">{dueTop.join(' · ')}</p>}
                </div>
                <button type="button" className="td-cta td-cta-sm" onClick={onStartReview} data-testid="today-next">
                  Ôn ngay
                </button>
              </section>
            )}

            <section className="td-card td-hero" aria-label="Tiến độ hôm nay">
              <div className="td-hero-top">
                <div
                  className="td-ring"
                  role="progressbar"
                  aria-label="Tiến độ hôm nay"
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-valuenow={pct}
                  aria-valuetext={total > 0 ? `Đã học ${doneN} trên ${total} chữ mới` : 'Không còn chữ mới'}
                  data-testid="today-ring"
                >
                  <svg viewBox="0 0 120 120" aria-hidden="true">
                    <circle className="td-ring-track" cx="60" cy="60" r={RING_R} />
                    <circle
                      className="td-ring-bar"
                      cx="60"
                      cy="60"
                      r={RING_R}
                      strokeDasharray={RING_C}
                      strokeDashoffset={RING_C * (1 - ringShown)}
                      transform="rotate(-90 60 60)"
                    />
                  </svg>
                  <div className="td-ring-text" aria-hidden="true">
                    {complete ? (
                      <Check size={34} strokeWidth={2.25} />
                    ) : total === 0 ? (
                      <span className="td-ring-n">–</span>
                    ) : (
                      <>
                        <span className="td-ring-n">{doneN}</span>
                        <span className="td-ring-of">/ {total}</span>
                      </>
                    )}
                  </div>
                </div>
                <div className="td-hero-text">
                  <p className="td-big" data-testid="today-new-count">
                    {plan.newQueue.length > 0 ? (
                      <>Còn <b>{plan.newQueue.length}</b> chữ</>
                    ) : doneN > 0 ? (
                      'Xong chữ mới'
                    ) : (
                      'Hết chữ mới'
                    )}
                  </p>
                  <p className="td-sub">{plan.newDone > 0 ? `Đã học ${Math.min(plan.newDone, plan.goal)}/${plan.goal} chữ mới` : `Mục tiêu ${plan.goal} chữ mới`}</p>
                </div>
              </div>

              {nextChar && (
                <button
                  type="button"
                  className={`td-cta${reviewFirst ? ' td-cta-tonal' : ''}`}
                  onClick={startLearn}
                  data-testid={reviewFirst ? 'today-learn' : 'today-next'}
                >
                  {learnBtnInner}
                </button>
              )}
              {hasDue && !reviewFirst && (
                <button type="button" className="td-btn td-recap" onClick={onStartReview} data-testid="today-review-recent">
                  Ôn {plan.dueLeft} chữ vừa học
                </button>
              )}
              {plan.next === 'done' && (
                <div className="td-done" data-testid="today-done">
                  <p className="td-done-text">
                    {doneSummary ? `Hôm nay: ${doneSummary}.` : plan.exhausted ? 'Chưa có chữ nào để học hoặc ôn.' : 'Không có chữ nào cần học hoặc ôn.'}
                    {due !== null && ` Lượt ôn kế tiếp: ${relDue(due, now)}.`}
                  </p>
                  <div className="td-done-actions">
                    {more.length > 0 && (
                      <button type="button" className="td-cta td-cta-sm" onClick={() => setLearnQueue(more)} data-testid="today-more">
                        Học thêm {more.length} chữ
                      </button>
                    )}
                    <button type="button" className="td-btn" onClick={onOpenStats}>
                      Xem thống kê
                    </button>
                  </div>
                </div>
              )}
              {exhaustedNote && (
                <div className="td-note" role="status">
                  <p className="td-note-text">{exhaustedNote.text}</p>
                  {exhaustedNote.prev && (
                    <button type="button" className="td-btn" onClick={() => updateDaily({ track: 'hsk', level: exhaustedNote.prev! })}>
                      Về HSK {exhaustedNote.prev}
                    </button>
                  )}
                </div>
              )}
            </section>

            {upcoming.length > 1 && (
              <section className="td-upnext" aria-labelledby="td-up-h">
                <h2 id="td-up-h" className="td-h">Sắp học</h2>
                <ul className="td-strip">
                  {upcoming.map((h) => {
                    const c = byHanzi.get(h)
                    const r = c ? primaryReading(c) : null
                    return (
                      <li key={h}>
                        <button type="button" className="td-chip" onClick={() => onOpenCharacter(h)} aria-label={`Xem chữ ${h}`}>
                          <span className="td-chip-han" lang="zh-Hans">{h}</span>
                          {r?.pinyin ? <TonePinyin className="td-chip-py" pinyin={r.pinyin} /> : <span className="td-chip-py" />}
                        </button>
                      </li>
                    )
                  })}
                </ul>
              </section>
            )}
          </div>

          <div className="td-secondary">
            {!fresh && (
              <div className="td-stats" data-testid="today-streak">
                <section className="td-card td-stat" aria-label="Chuỗi ngày học">
                  <Flame className={`td-stat-icon${streak.current > 0 ? '' : ' off'}`} size={20} aria-hidden="true" />
                  {streak.current > 0 ? (
                    <p className="td-stat-n"><b>{streak.current}</b> ngày</p>
                  ) : (
                    <p className="td-stat-n td-stat-off">Chuỗi đã dừng</p>
                  )}
                  <p className="td-sub">
                    {streak.atRisk
                      ? 'Học hôm nay để giữ chuỗi'
                      : streak.current > 0
                        ? streak.todayActive
                          ? 'Hôm nay đã tính'
                          : 'Chuỗi học liên tục'
                        : 'Học hôm nay để bắt đầu lại'}
                  </p>
                </section>
                <section className="td-card td-stat" aria-label="Số chữ đã học">
                  <Sprout className="td-stat-icon td-stat-leaf" size={20} aria-hidden="true" />
                  <p className="td-stat-n"><b>{learnedCount}</b> chữ</p>
                  <p className="td-sub">Đã học</p>
                </section>
              </div>
            )}
            {settings}
          </div>
        </div>
      </div>

      {learnQueue && (
        <LearnStep
          queue={learnQueue}
          characters={characters}
          words={words}
          components={components}
          onClose={() => setLearnQueue(null)}
          onFinished={() => {
            setLearnQueue(null)
            onStartReview()
          }}
          onOpenCharacter={(h) => {
            setLearnQueue(null)
            onOpenCharacter(h)
          }}
        />
      )}
    </div>
  )
}
