// "Mẹo của Mực" inside a lesson: a button by the revealed character, and the card Mực brings out after misses.
import { useState } from 'react'
import { useTip } from '../char/detail'
import { HanText } from '../char/HanText'
import { Muc } from '../char/Host'

export function TipCard({ tip, title = 'Mẹo của Mực', onClose }: { tip: string; title?: string; onClose?: () => void }) {
  return (
    <div className="tr-show-tipcard" role="status">
      <div className="tr-show-tipcard-head">
        <Muc size={40} mood="happy" act="hop" />
        <b>{title}</b>
        {onClose && (
          <button type="button" onClick={onClose} aria-label="Đóng mẹo">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6L18 18M18 6L6 18" />
            </svg>
          </button>
        )}
      </div>
      <p data-long={tip.length > 90 || undefined}>
        <HanText text={tip} />
      </p>
    </div>
  )
}

/** On the boards under the scene; without a tip (not loaded, none, offline) there is nothing at all. */
export function TipPop({ hanzi }: { hanzi: string }) {
  const tip = useTip(hanzi)
  const [open, setOpen] = useState(false)
  if (!tip) return null
  return (
    <div
      className="tr-show-tippop"
      onKeyDown={(e) => {
        // Escape shuts the card, not the show.
        if (e.key !== 'Escape' || !open) return
        e.preventDefault()
        e.stopPropagation()
        setOpen(false)
      }}
    >
      {open && <TipCard tip={tip} onClose={() => setOpen(false)} />}
      <button type="button" className="tr-show-tipbtn" aria-expanded={open} onClick={() => setOpen((v) => !v)}>
        <svg viewBox="0 0 24 24" aria-hidden="true">
          <path d="M9 18H15M10 21H14M12 3A6 6 0 0 0 8.5 13.9Q9.5 14.8 9.5 16H14.5Q14.5 14.8 15.5 13.9A6 6 0 0 0 12 3Z" />
        </svg>
        Mẹo của Mực
      </button>
    </div>
  )
}
