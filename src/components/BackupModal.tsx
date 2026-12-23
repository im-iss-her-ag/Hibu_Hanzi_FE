import { useEffect, useMemo, useState } from 'react'
import { X, Download, Upload, ChevronDown } from 'lucide-react'
import { useModalDialog } from '../utils/useModalA11y'
import { useLearnData } from '../learn/srs'
import { MAX_BACKUP_BYTES, applyBackup, downloadBackup, parseBackup, requestPersist } from '../learn/backup'
import type { BackupFile } from '../learn/backup'
import { SyncSection } from './SyncSection'
import { useSyncStatus } from '../learn/sync'
import { useFlash } from '../flashcard/engine/live'
import { getPrevSnapshot, restorePrevSnapshot } from '../learn/safety'

interface BackupModalProps {
  favorites: string[]
  onFavoritesChange: (next: string[]) => void
  onClose: () => void
}

export function BackupModal({ favorites, onFavoritesChange, onClose }: BackupModalProps) {
  const { ref: dialogRef, titleId, dialogProps } = useModalDialog<HTMLDivElement>(onClose)
  const d = useLearnData()
  const syncOn = useSyncStatus().enabled
  const [persist, setPersist] = useState<boolean | null>(null)
  const [pending, setPending] = useState<BackupFile | null>(null)
  const [confirmOver, setConfirmOver] = useState(false)
  const [reading, setReading] = useState(false)
  const [msg, setMsg] = useState<{ kind: 'ok' | 'err'; text: string; at: 'dl' | 'imp' } | null>(null)
  const [syncOpen, setSyncOpen] = useState(syncOn)
  const [confirmRestore, setConfirmRestore] = useState(false)
  const [restoreMsg, setRestoreMsg] = useState<{ kind: 'ok' | 'err'; text: string } | null>(null)
  // Re-read when the learn data changes (an overwrite / sync merge saves a snapshot just before it).
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const prev = useMemo(() => getPrevSnapshot(), [d, msg])

  useEffect(() => {
    let alive = true
    requestPersist().then((r) => alive && setPersist(r))
    return () => {
      alive = false
    }
  }, [])

  const onFile = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const f = e.target.files?.[0]
    e.target.value = ''
    setConfirmOver(false)
    setPending(null)
    if (!f) return
    if (f.size > MAX_BACKUP_BYTES) {
      setMsg({ kind: 'err', text: 'File sao lưu quá lớn (tối đa 5 MB).', at: 'imp' })
      return
    }
    setReading(true)
    setMsg(null)
    try {
      const text = await f.text()
      // Let the browser paint the "Đang đọc…" state before the synchronous parse/validation.
      await new Promise<void>((r) => requestAnimationFrame(() => setTimeout(r, 0)))
      setPending(parseBackup(text))
    } catch (err) {
      setMsg({ kind: 'err', text: err instanceof Error ? err.message : 'Không đọc được file.', at: 'imp' })
    } finally {
      setReading(false)
    }
  }

  const apply = (mode: 'merge' | 'overwrite') => {
    if (!pending) return
    try {
      onFavoritesChange(applyBackup(pending, mode, favorites))
      setMsg({ kind: 'ok', at: 'imp', text: mode === 'merge' ? 'Đã gộp dữ liệu từ file sao lưu.' : 'Đã ghi đè bằng dữ liệu từ file sao lưu.' })
    } catch (err) {
      setMsg({ kind: 'err', text: err instanceof Error && err.message.startsWith('Không lưu được bản dự phòng') ? err.message : 'Không áp dụng được file sao lưu.', at: 'imp' })
    }
    setPending(null)
    setConfirmOver(false)
  }

  const doRestore = () => {
    const favs = restorePrevSnapshot(favorites)
    setConfirmRestore(false)
    if (favs) {
      onFavoritesChange(favs)
      setRestoreMsg({ kind: 'ok', text: 'Đã khôi phục bản trước. Bản vừa thay thế cũng được lưu lại, bạn có thể khôi phục ngược lại.' })
    } else setRestoreMsg({ kind: 'err', text: 'Không khôi phục được (không còn bản trước hoặc bộ nhớ đầy).' })
  }

  const nKnown = Object.keys(d.known).length
  const nReview = Object.keys(d.cards).length
  const nFlash = Object.keys(useFlash().words).length
  const stat = (known: number, review: number, fav: number, flash = 0) => (
    <span className="bk-counts">
      <span><b>{known}</b> đã thuộc</span>
      <span><b>{review}</b> trong ôn tập</span>
      <span><b>{fav}</b> đã lưu</span>
      {flash > 0 && <span><b>{flash}</b> từ flashcard</span>}
    </span>
  )

  return (
    <div
      className="pm-backdrop"
      onClick={onClose}
      onTouchStart={(e) => e.stopPropagation()}
      onTouchEnd={(e) => e.stopPropagation()}
    >
      <div
        ref={dialogRef}
        {...dialogProps}
        className="pm-dialog pm-sm bk-dialog"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
      >
        <div className="pm-header">
          <h2 className="pm-title" id={titleId}>Sao lưu</h2>
          <div className="pm-header-actions">
            <button type="button" className="pm-icon-btn pm-close" onClick={onClose} aria-label="Đóng" title="Đóng (Esc)">
              <X size={18} />
            </button>
          </div>
        </div>
        <div className="pm-body pm-stack bk-body">
          <section className="pm-section" aria-label="Dữ liệu hiện có">
            <h3 className="pm-section-title">Dữ liệu hiện có</h3>
            {stat(nKnown, nReview, favorites.length, nFlash)}
            <p className="bk-meta">
              {d.lastBackup ? `Sao lưu lần cuối: ${new Date(d.lastBackup).toLocaleString('vi-VN')}` : 'Chưa sao lưu'}
              {persist === false ? '. Trình duyệt có thể xoá dữ liệu khi thiếu dung lượng' : ''}
            </p>
            <button type="button" className={`pm-btn${pending ? '' : ' pm-btn-accent'}`} onClick={() => { downloadBackup(favorites); setMsg({ kind: 'ok', text: 'Đã tạo file sao lưu.', at: 'dl' }) }}>
              <Download size={14} /> Tải file sao lưu
            </button>
            <div className={`bk-msg bk-msg-in${msg?.at === 'dl' && msg.kind === 'err' ? ' bk-msg-err' : ''}`} role="status" aria-live="polite">
              {msg?.at === 'dl' ? msg.text : ''}
            </div>
            <p className="bk-meta">Dữ liệu học chỉ nằm trên thiết bị này, không có tài khoản. Hãy tải file sao lưu định kỳ{syncOn ? ' phòng khi mất mã đồng bộ.' : ', hoặc bật đồng bộ bên dưới.'}</p>
          </section>

          <section className="pm-section" aria-label="Nhập từ file">
            <h3 className="pm-section-title">Nhập từ file</h3>
            <label className="pm-btn bk-file" aria-busy={reading}>
              <Upload size={14} /> {reading ? 'Đang đọc…' : 'Nhập file sao lưu'}
              <input type="file" accept="application/json,.json" onChange={onFile} disabled={reading} className="bk-file-input" />
            </label>
            {pending && (
              <div className="bk-preview">
                <div className="bk-meta">File chứa:</div>
                {stat(Object.keys(pending.known).length, Object.keys(pending.srs.cards).length, pending.favorites.length, Object.keys(pending.flash?.words ?? {}).length)}
                {pending.exportedAt > 0 && <div className="bk-meta">Tạo lúc {new Date(pending.exportedAt).toLocaleString('vi-VN')}</div>}
                {confirmOver ? (
                  <div
                    className="pm-confirm"
                    role="alertdialog"
                    aria-label="Xác nhận ghi đè"
                    onKeyDown={(e) => {
                      // Esc backs out of the confirmation first; the dialog only closes on the next Esc.
                      if (e.key === 'Escape') {
                        e.preventDefault()
                        setConfirmOver(false)
                        requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>('[data-bk-over]')?.focus())
                      }
                    }}
                  >
                    <span>
                      Ghi đè sẽ thay toàn bộ dữ liệu hiện có trên máy này ({nKnown} đã thuộc, {nReview} trong ôn tập). Không hoàn tác được.
                      {syncOn && ' Đồng bộ đang bật: phần bị ghi đè cũng sẽ bị xoá trên các thiết bị khác ở lần đồng bộ tới. Hãy dùng "Gộp" nếu không chắc.'}
                    </span>
                    <span className="pm-confirm-actions">
                      <button type="button" className="pm-btn" autoFocus onClick={() => setConfirmOver(false)}>Hủy</button>
                      <button type="button" className="pm-btn pm-btn-danger" onClick={() => apply('overwrite')}>Ghi đè</button>
                    </span>
                  </div>
                ) : (
                  <span className="bk-actions">
                    <button type="button" className="pm-btn pm-btn-accent" onClick={() => apply('merge')}>Gộp (giữ lần ôn mới nhất)</button>
                    <button type="button" className="pm-btn" data-bk-over onClick={() => setConfirmOver(true)}>Ghi đè</button>
                  </span>
                )}
              </div>
            )}
            <div className={`bk-msg bk-msg-in${msg?.at === 'imp' && msg.kind === 'err' ? ' bk-msg-err' : ''}`} role="status" aria-live="polite">
              {msg?.at === 'imp' ? msg.text : ''}
            </div>
          </section>

          {(prev || restoreMsg) && (
            <section className="pm-section" aria-label="Khôi phục bản trước">
              <h3 className="pm-section-title">Khôi phục bản trước</h3>
              {prev && (
                <>
                  <p className="bk-meta">
                    Bản lưu tự động {new Date(prev.t).toLocaleString('vi-VN')}, trước khi {prev.reason === 'sync' ? 'gộp đồng bộ' : prev.reason === 'restore' ? 'khôi phục' : 'ghi đè / nhập file'}. Giữ 7 ngày.
                  </p>
                  {stat(prev.known, prev.cards, prev.favorites)}
                  {confirmRestore ? (
                    <div
                      className="pm-confirm"
                      role="alertdialog"
                      aria-label="Xác nhận khôi phục bản trước"
                      onKeyDown={(e) => {
                        if (e.key === 'Escape') {
                          e.preventDefault()
                          setConfirmRestore(false)
                        }
                      }}
                    >
                      <span>
                        Thay dữ liệu hiện tại ({nKnown} đã thuộc, {nReview} trong ôn tập) bằng bản này ({prev.known} đã thuộc, {prev.cards} trong ôn tập). Dữ liệu hiện tại được lưu lại để khôi phục ngược nếu cần.
                        {syncOn && ' Đồng bộ đang bật: kết quả sẽ được gộp với các thiết bị khác ở lần đồng bộ tới.'}
                      </span>
                      <span className="pm-confirm-actions">
                        <button type="button" className="pm-btn" autoFocus onClick={() => setConfirmRestore(false)}>Hủy</button>
                        <button type="button" className="pm-btn pm-btn-danger" onClick={doRestore}>Khôi phục</button>
                      </span>
                    </div>
                  ) : (
                    <button type="button" className="pm-btn" onClick={() => { setConfirmRestore(true); setRestoreMsg(null) }}>Khôi phục bản trước</button>
                  )}
                </>
              )}
              <div className={`bk-msg bk-msg-in${restoreMsg?.kind === 'err' ? ' bk-msg-err' : ''}`} role="status" aria-live="polite">
                {restoreMsg?.text}
              </div>
            </section>
          )}

          <details className="bk-sync" open={syncOpen} onToggle={(e) => setSyncOpen(e.currentTarget.open)}>
            <summary className="bk-sync-sum">
              <span>Đồng bộ giữa các thiết bị</span>
              {syncOn && <span className="bk-sync-on">Đang bật</span>}
              <ChevronDown size={16} className="bk-sync-chev" aria-hidden="true" />
            </summary>
            <SyncSection />
          </details>
        </div>
      </div>
    </div>
  )
}
