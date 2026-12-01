import { useCallback } from 'react'
import { Target } from 'lucide-react'
import type { BundleCharacter } from '../core'
import { useLearnSelector } from '../learn/srs'
import { buildTodayPlan, useDaily, useNow } from '../learn/daily'

/** Header entry "Hôm nay": icon + label, with the number of things still to do today as a small badge. */
export function TodayEntry({ characters, active, onOpen }: { characters: BundleCharacter[]; active: boolean; onOpen: () => void }) {
  const daily = useDaily()
  const now = useNow()
  // A number: the badge only re-renders when "what is left" really changes.
  const left = useLearnSelector(
    useCallback(
      (learn) => {
        const p = buildTodayPlan(learn, daily, characters, now)
        return p.newQueue.length + p.dueLeft
      },
      [daily, characters, now],
    ),
  )
  const label = left > 0 ? `Học hôm nay: còn ${left} việc` : 'Học hôm nay'
  return (
    <button
      type="button"
      className={`sh-icon-btn rv-entry sh-today${active ? ' is-open' : ''}`}
      onClick={onOpen}
      title={`${label} (T)`}
      aria-label={label}
      aria-current={active ? 'page' : undefined}
      data-testid="nav-today"
    >
      <Target size={18} aria-hidden="true" />
      <span className="rv-entry-label sh-today-label" aria-hidden="true">Hôm nay</span>
      {left > 0 && <span className="rv-entry-count" aria-hidden="true">{left > 99 ? '99+' : left}</span>}
    </button>
  )
}
