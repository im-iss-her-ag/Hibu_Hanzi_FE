import { useEffect, useState } from 'react'
import { X } from 'lucide-react'
import { Presence } from './Presence'
import { useLearnSelector, type LearnData } from '../learn/srs'
import { useSyncStatus } from '../learn/sync'
import '../styles/learn-sync.css'

/**
 * Gentle nudge to back up or turn on sync, for people who have real progress but no recent backup.
 * Quiet by design: appears once, 25 s after the app opens, never over a dialog, never when sync is on,
 * and dismissing it snoozes it for 7 days (localStorage).
 */

const SNOOZE_KEY = 'hibu_backup_nudge_until'
const DAY = 86_400_000
const STALE_AFTER = 14 * DAY
const MIN_ITEMS = 5
const DELAY_MS = 25_000

function snoozedUntil(): number {
  try {
    return Number(localStorage.getItem(SNOOZE_KEY)) || 0
  } catch {
    return 0
  }
}

interface Props {
  /** True while any dialog is open: the hint stays out of the way. */
  hidden: boolean
  onOpenBackup: () => void
}

const selItems = (d: LearnData) => Object.keys(d.cards).length + Object.keys(d.known).length
const selLastBackup = (d: LearnData) => d.lastBackup

export function BackupReminder({ hidden, onOpenBackup }: Props) {
  const items = useLearnSelector(selItems)
  const lastBackup = useLearnSelector(selLastBackup)
  const sync = useSyncStatus()
  const [ready, setReady] = useState(false)
  const [dismissed, setDismissed] = useState(false)

  useEffect(() => {
    const t = setTimeout(() => setReady(true), DELAY_MS)
    return () => clearTimeout(t)
  }, [])

  const stale = lastBackup === null || Date.now() - lastBackup > STALE_AFTER
  const visible = !(!ready || dismissed || hidden || sync.enabled || items < MIN_ITEMS || !stale || Date.now() < snoozedUntil())

  const snooze = () => {
    try {
      localStorage.setItem(SNOOZE_KEY, String(Date.now() + 7 * DAY))
    } catch {
      /* ignore */
    }
    setDismissed(true)
  }
  const open = () => {
    snooze()
    onOpenBackup()
  }

  return (
    <Presence show={visible} exit={160}>
    <div className="sy-nudge tx-fade" role="region" aria-label="Nhắc sao lưu">
      <p className="sy-nudge-text">
        <span className="sy-nudge-long">
          {lastBackup === null ? 'Bạn chưa sao lưu tiến độ học.' : 'Đã hơn 2 tuần bạn chưa sao lưu tiến độ học.'} Dữ liệu chỉ nằm trên thiết bị này.
        </span>
        <span className="sy-nudge-short">Chưa sao lưu tiến độ học</span>
      </p>
      <span className="sy-nudge-actions">
        <button type="button" className="pm-btn pm-btn-accent" onClick={open}>Sao lưu</button>
        <button type="button" className="pm-icon-btn" onClick={snooze} aria-label="Để sau (nhắc lại sau 7 ngày)" title="Để sau">
          <X size={16} />
        </button>
      </span>
    </div>
    </Presence>
  )
}
