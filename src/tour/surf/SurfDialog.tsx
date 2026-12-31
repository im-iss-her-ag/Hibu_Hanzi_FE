// Mực lướt thanh in a dialog, for the current app and the word pages. Without a reading it practises the
// four tones freely: mā má mǎ mà.
import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useModalDialog } from '../../utils/useModalA11y'
import { Surf } from './Surf'
import '../tour.css'
import './surf.css'

const FREE = ['mā', 'má', 'mǎ', 'mà']

export function SurfDialog({ hanzi, pinyin, onClose }: { hanzi?: string; pinyin?: string; onClose(): void }) {
  const { ref, titleId, dialogProps } = useModalDialog<HTMLDivElement>(onClose, { initialFocus: '[data-primary]' })
  const free = !pinyin?.trim()
  const [tone, setTone] = useState(0)

  // Heard on the way down, before the page under the dialog: the show listens to Escape and the digits too.
  const close = useRef(onClose)
  close.current = onClose
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.ctrlKey || e.metaKey || e.altKey) return
      if (e.key === 'Escape') {
        e.preventDefault()
        if (!e.repeat) close.current()
      } else if (/^[1-9]$/.test(e.key)) {
        e.preventDefault()
        const k = Number(e.key)
        if (free && k <= 4) setTone(k - 1)
      }
    }
    window.addEventListener('keydown', onKey, true)
    return () => window.removeEventListener('keydown', onKey, true)
  }, [free])

  return createPortal(
    <div className="tr-surf-veil" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="tr-surf-dialog" ref={ref} tabIndex={-1} {...dialogProps}>
        <header>
          <h2 id={titleId}>Mực lướt thanh</h2>
          <button type="button" className="tr-surf-close" onClick={onClose} aria-label="Đóng">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M6 6L18 18M18 6L6 18" />
            </svg>
          </button>
        </header>
        {free && (
          <div className="tr-surf-tones" role="group" aria-label="Chọn thanh">
            {FREE.map((s, i) => (
              <button key={s} type="button" className={`tr-surf-t${i + 1}`} aria-pressed={tone === i} onClick={() => setTone(i)}>
                <b>{s}</b>
                <small>Thanh {i + 1}</small>
              </button>
            ))}
          </div>
        )}
        <div className="tr-surf-room">
          <Surf hanzi={free ? '' : (hanzi ?? '')} pinyin={free ? FREE[tone] : pinyin!} onNext={onClose} nextLabel="Xong" skipLabel="Đóng" />
        </div>
      </div>
    </div>,
    document.body,
  )
}
