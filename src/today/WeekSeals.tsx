import { addDays, isActive, type DayActivity } from '../learn/daily'
import { dayKey } from '../learn/srs'

const SHORT = ['T2', 'T3', 'T4', 'T5', 'T6', 'T7', 'CN']
const LONG = ['thứ Hai', 'thứ Ba', 'thứ Tư', 'thứ Năm', 'thứ Sáu', 'thứ Bảy', 'Chủ nhật']

/** The current week, Monday first: a small vermilion print on every day the learner studied. */
export function WeekSeals({ days, now, todayActive, stamp }: { days: Record<string, DayActivity>; now: number; todayActive: boolean; stamp: boolean }) {
  const today = dayKey(now)
  const at = (new Date(now).getDay() + 6) % 7
  const week = SHORT.map((label, i) => {
    const done = i === at ? todayActive : i < at && isActive(days[addDays(today, i - at)])
    return { label, done, when: i < at ? 'past' : i === at ? 'today' : 'future' }
  })
  const studied = LONG.filter((_, i) => week[i].done)
  const summary = `Tuần này ${studied.length ? `đã học ${studied.join(', ')}` : 'chưa học ngày nào'}. Hôm nay ${todayActive ? 'đã học' : 'chưa học'}.`

  return (
    <div className="td-week" role="img" aria-label={summary}>
      {week.map((d, i) => (
        <span key={d.label} className={`td-day is-${d.when}${d.done ? ' is-done' : ''}${stamp && i === at ? ' is-stamping' : ''}`}>
          <span className="td-day-name">{d.label}</span>
          <span className="td-day-seal">
            {d.done && (
              // A hand-cut print: slightly uneven edges, 日 (nhật, a day) carved out of it.
              <svg viewBox="0 0 24 24">
                <path className="td-print" d="M3.2 1.6Q12 .8 21 1.8q1.6.2 1.6 1.8.8 8.8-.2 17-.2 1.6-1.8 1.8-8.8.8-17-.2-1.6-.2-1.8-1.8-.8-8.8.2-17 .2-1.6 1.4-1.8Z" />
                <path className="td-carve" d="M7.5 5.5h9v13h-9ZM7.5 12h9" />
              </svg>
            )}
          </span>
        </span>
      ))}
    </div>
  )
}
