import { useEffect, useRef } from 'react'
import { BookOpen, LayoutGrid, RotateCcw, Target } from 'lucide-react'
import { dueCount, useLearnSelector } from '../learn/srs'
import { useSlidingIndicator } from '../hooks/useSlidingIndicator'
import { prefersReducedMotion } from '../hooks/useSwipe'

export type TabKey = 'today' | 'studio' | 'review' | 'library'

interface BottomTabBarProps {
  active: TabKey | null
  onToday: () => void
  onStudio: () => void
  onReview: () => void
  onLibrary: () => void
}

const dueCountOf = (d: Parameters<typeof dueCount>[0]) => dueCount(d)

/** Phone (<768) floating bottom navigation. Hidden by CSS on wider screens. */
export function BottomTabBar({ active, onToday, onStudio, onReview, onLibrary }: BottomTabBarProps) {
  const due = useLearnSelector(dueCountOf)
  const navRef = useRef<HTMLElement>(null)
  useSlidingIndicator(navRef, active)
  // The count pops once when it goes up (a card was just added or came due).
  const badge = useRef<HTMLSpanElement>(null)
  const before = useRef(due)
  useEffect(() => {
    if (due > before.current && !prefersReducedMotion()) badge.current?.animate([{ scale: 1 }, { scale: 1.35, offset: 0.4 }, { scale: 1 }], { duration: 360, easing: 'ease-out' })
    before.current = due
  }, [due])
  const tab = (key: TabKey, label: string, icon: React.ReactNode, onClick: () => void, extra?: React.ReactNode, aria?: Record<string, unknown>) => (
    <button
      type="button"
      className={`tb-item${active === key ? ' is-active' : ''}`}
      data-tour={`tab-${key}`}
      aria-current={active === key ? 'page' : undefined}
      onClick={onClick}
      {...aria}
    >
      <span className="tb-icon">{icon}{extra}</span>
      <span className="tb-label">{label}</span>
    </button>
  )
  return (
    <nav ref={navRef} className="tabbar slide-ind" aria-label="Điều hướng chính">
      {tab('today', 'Hôm nay', <Target size={22} aria-hidden="true" />, onToday)}
      {tab('studio', 'Học', <BookOpen size={22} aria-hidden="true" />, onStudio)}
      {tab(
        'review',
        'Ôn tập',
        <RotateCcw size={22} aria-hidden="true" />,
        onReview,
        due > 0 ? <span ref={badge} className="tb-badge" aria-hidden="true">{due > 99 ? '99+' : due}</span> : undefined,
        { 'aria-label': `Ôn tập${due ? ` (${due} thẻ đến hạn)` : ''}` },
      )}
      {tab('library', 'Kho chữ', <LayoutGrid size={22} aria-hidden="true" />, onLibrary)}
    </nav>
  )
}
