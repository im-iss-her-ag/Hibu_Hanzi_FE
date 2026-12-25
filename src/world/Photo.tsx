// "Take it with you": the land as it stands, as a postcard. Its own chunk; photoDraw.ts draws.
import { X } from 'lucide-react'
import { useEffect, useRef, useState, type KeyboardEvent } from 'react'
import { createPortal } from 'react-dom'
import { useModalDialog } from '../utils/useModalA11y'
import type { Han } from './folk'
import { LANDS } from './names'
import { develop, png, snapshot, type Snap, type Words } from './photoDraw'
import { fileName, type Format } from './photoPlan'
import './photo.css'

export interface PhotoProps {
  /** The `.w-stage` on screen. */
  stage: HTMLElement
  realm: number
  /** Who is being talked to. */
  who: (Han & { name: string }) | null
  /** The words that stand in this landscape. */
  signs: readonly Han[]
  onClose: () => void
}

const FORMS: readonly (readonly [Format, string])[] = [['wide', 'Khổ ngang'], ['tall', 'Khổ dọc']]

/** Whoever is chosen; else the landscape word nearest the middle of what is in sight. */
function wordsOf({ stage, realm, who, signs }: Omit<PhotoProps, 'onClose'>): Words {
  const name = LANDS[realm - 1].name
  if (who) return { glyph: who.hanzi, pinyin: who.pinyin, hanViet: who.hanViet, means: who.means, name: who.name, realm: name }
  const frame = stage.getBoundingClientRect()
  const off = (el: Element) => {
    const r = el.getBoundingClientRect()
    return Math.abs(r.x + r.width / 2 - frame.x - frame.width / 2)
  }
  const near = [...stage.querySelectorAll('button.w-thing')].sort((a, b) => off(a) - off(b)).map((el) => signs.find((s) => s.hanzi === el.getAttribute('data-word'))).find(Boolean)
  const sign = near ?? signs[0] ?? { hanzi: '墨', pinyin: 'mò', hanViet: 'mặc', means: 'mực' }
  return { glyph: sign.hanzi, pinyin: sign.pinyin, hanViet: sign.hanViet, means: sign.means, realm: name }
}

export default function Photo(props: PhotoProps) {
  const { stage, onClose } = props
  const { ref, titleId, dialogProps } = useModalDialog<HTMLDivElement>(onClose)
  const [words] = useState(() => wordsOf(props))
  const [format, setFormat] = useState<Format>(() => (window.innerWidth >= window.innerHeight ? 'wide' : 'tall'))
  const [shot, setShot] = useState<{ file: File; url: string; format: Format } | null>(null)
  const [done, setDone] = useState<readonly [number, number]>([0, 1])
  const [note, setNote] = useState('')
  const [failed, setFailed] = useState(false)
  /** The moment the button was pressed, kept for both shapes. */
  const snap = useRef<Snap | null>(null)
  const name = fileName(words.realm)
  const [canSend] = useState(() => !!navigator.canShare?.({ files: [new File([''], 'a.png', { type: 'image/png' })] }))

  useEffect(() => {
    let alive = true
    setShot(null)
    setNote('')
    setFailed(false)
    setDone([0, 1])
    // After the dialog has been painted.
    const t = window.setTimeout(async () => {
      try {
        snap.current ??= snapshot(stage)
        const canvas = await develop(snap.current, format, words, (n, of) => alive && setDone([n, of]))
        const file = new File([await png(canvas)], name, { type: 'image/png' })
        if (alive) setShot({ file, url: URL.createObjectURL(file), format })
      } catch {
        if (alive) setFailed(true)
      }
    }, 50)
    return () => {
      alive = false
      window.clearTimeout(t)
    }
  }, [format, stage, words, name])
  useEffect(() => () => { if (shot) URL.revokeObjectURL(shot.url) }, [shot])

  const save = () => {
    const a = document.createElement('a')
    a.href = shot!.url
    a.download = name
    a.click()
    setNote('Đã lưu ảnh về máy.')
  }
  const send = async () => {
    try {
      await navigator.share({ files: [shot!.file] })
      setNote('Đã gửi đi.')
    } catch (e) {
      if ((e as DOMException).name !== 'AbortError') setNote('Máy chưa gửi được ảnh. Bạn bấm “Tải ảnh” nhé.')
    }
  }

  // Esc is taken here, before the window hears it: a card open underneath must not close as well.
  const escape = (e: KeyboardEvent) => {
    if (e.key !== 'Escape') return
    e.preventDefault()
    e.stopPropagation()
    if (!e.repeat) onClose()
  }

  return createPortal(
    <div className="pm-backdrop" onKeyDown={escape} onClick={(e) => { e.stopPropagation(); if (e.target === e.currentTarget) onClose() }}>
      <div ref={ref} {...dialogProps} className="pm-dialog pm-lg wd-photo">
        <div className="pm-header">
          <h2 id={titleId} className="pm-title">Chụp ảnh {words.realm}</h2>
          <div className="pm-header-actions">
            <button type="button" className="pm-icon-btn pm-close" onClick={onClose} aria-label="Đóng" title="Đóng (Esc)"><X size={18} /></button>
          </div>
        </div>
        <div className="pm-body wd-photo-body">
          <div className="wd-photo-view" aria-busy={!shot && !failed}>
            {shot && <img src={shot.url} alt={`Bưu thiếp ${words.realm}: ${words.glyph}, ${words.pinyin}, ${words.means}`} />}
            {!shot && !failed && (
              <p role="status">
                Đang tráng ảnh
                <progress value={done[0]} max={done[1] || 1} aria-label="Đang tráng ảnh" />
              </p>
            )}
            {failed && <p role="alert">Trình duyệt này chưa chụp được. Bạn chụp màn hình giúp nhé.</p>}
          </div>
          <div className="wd-photo-forms" role="group" aria-label="Khổ ảnh">
            {FORMS.map(([f, label]) => <button key={f} type="button" className="pm-chip" aria-pressed={format === f} data-autofocus={format === f || undefined} onClick={() => setFormat(f)}>{label}</button>)}
          </div>
          <p className="wd-photo-note" role="status">{note || 'Đúng cảnh đang thấy: giờ này, trời này, mấy bạn mực này.'}</p>
        </div>
        <div className="pm-foot">
          <button type="button" className={canSend ? 'pm-btn' : 'pm-btn pm-btn-primary'} onClick={save} disabled={!shot}>Tải ảnh</button>
          {canSend && <button type="button" className="pm-btn pm-btn-primary" onClick={() => void send()} disabled={!shot}>Chia sẻ</button>}
        </div>
      </div>
    </div>,
    document.body,
  )
}
