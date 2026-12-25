// A sticker of any of the thousand: the book's sticker maker in a dialog of its own, with their name and their hello.
import { X } from 'lucide-react'
import type { KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import Sticker from '../mascot/cast/book/Sticker'
import { useModalDialog } from '../utils/useModalA11y'
import type { Dweller } from './people'
import './photo.css'

export default function DwellerSticker({ who, onClose }: { who: Dweller; onClose: () => void }) {
  const { ref, titleId, dialogProps } = useModalDialog<HTMLDivElement>(onClose)
  // Esc is taken here, before the window hears it: a card open underneath must not close as well.
  const escape = (e: KeyboardEvent) => {
    if (e.key !== 'Escape') return
    e.preventDefault()
    e.stopPropagation()
    if (!e.repeat) onClose()
  }
  return createPortal(
    <div className="pm-backdrop" onKeyDown={escape} onClick={(e) => { e.stopPropagation(); if (e.target === e.currentTarget) onClose() }}>
      <div ref={ref} {...dialogProps} className="pm-dialog pm-md wd-sticker">
        <div className="pm-header">
          <h2 id={titleId} className="pm-title">Nhãn dán {who.name}</h2>
          <div className="pm-header-actions">
            <button type="button" className="pm-icon-btn pm-close" onClick={onClose} aria-label="Đóng" title="Đóng (Esc)"><X size={18} /></button>
          </div>
        </div>
        <Sticker look={who.look} name={who.name} words={who.lines[0] ?? who.name} onBack={onClose} />
      </div>
    </div>,
    document.body,
  )
}
