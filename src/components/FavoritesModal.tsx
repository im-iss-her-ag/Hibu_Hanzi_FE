import { useState } from 'react'
import { X, Star, Trash2 } from 'lucide-react'
import type { BundleCharacter } from '../core'
import { RADICAL_CHARACTERS } from '../core'
import { useModalDialog } from '../utils/useModalA11y'
import { CharRowBody } from './CharRowBody'

interface FavoritesModalProps {
  favorites: string[]
  characters: readonly BundleCharacter[]
  onSelectHanzi: (hanzi: string) => void
  onRemoveFavorite: (hanzi: string) => void
  onClearAll: () => void
  onClose: () => void
}

export function FavoritesModal({
  favorites,
  characters,
  onSelectHanzi,
  onRemoveFavorite,
  onClearAll,
  onClose,
}: FavoritesModalProps) {
  const [confirmClear, setConfirmClear] = useState(false)
  const { ref: dialogRef, titleId, dialogProps } = useModalDialog<HTMLDivElement>(onClose)

  // Keep every saved entry: ones missing from the bundle render as a fallback row so counts stay honest.
  const entries = favorites.map((f) => ({
    hanzi: f,
    c: characters.find((c) => c.hanzi === f) ?? RADICAL_CHARACTERS.find((r) => r.hanzi === f) ?? null,
  }))
  const total = entries.length

  // ↑/↓ move between rows; Enter/click on the row opens the character.
  const onListKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    const opens = Array.from(e.currentTarget.querySelectorAll<HTMLElement>('.fm-open'))
    const i = opens.indexOf(document.activeElement as HTMLElement)
    const next = opens[e.key === 'ArrowDown' ? Math.min(opens.length - 1, i + 1) : Math.max(0, i - 1)]
    if (next) {
      e.preventDefault()
      next.focus()
    }
  }

  // Removing a row unmounts the focused button; hand focus to the row that took its place (or Close when empty).
  const removeAt = (hanzi: string, index: number) => {
    onRemoveFavorite(hanzi)
    requestAnimationFrame(() => {
      const root = dialogRef.current
      if (!root) return
      const rows = root.querySelectorAll<HTMLElement>('.fm-remove')
      const target = rows[Math.min(index, rows.length - 1)] ?? root.querySelector<HTMLElement>('.pm-close')
      target?.focus()
    })
  }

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
        className="pm-dialog pm-md fm-dialog"
        onClick={(e) => e.stopPropagation()}
        onTouchStart={(e) => e.stopPropagation()}
        onTouchEnd={(e) => e.stopPropagation()}
      >
        <div className="pm-header">
          <h2 className="pm-title" id={titleId}>Sổ tay</h2>
          <span className="pm-meta">{total} chữ</span>
          <div className="pm-header-actions">
            {favorites.length > 0 && !confirmClear && (
              <button type="button" className="pm-btn pm-btn-ghost" data-fm-clear onClick={() => setConfirmClear(true)} title="Xóa toàn bộ sổ tay">
                <Trash2 size={14} /> Xóa hết
              </button>
            )}
            <button type="button" className="pm-icon-btn pm-close" onClick={onClose} aria-label="Đóng" title="Đóng (Esc)">
              <X size={18} />
            </button>
          </div>
        </div>

        {confirmClear && (
          <div
            className="pm-confirm"
            role="alertdialog"
            aria-label="Xác nhận xóa hết"
            onKeyDown={(e) => {
              // Esc backs out of the confirmation first; the dialog only closes on the next Esc.
              if (e.key === 'Escape') {
                e.preventDefault()
                setConfirmClear(false)
                requestAnimationFrame(() => dialogRef.current?.querySelector<HTMLElement>('[data-fm-clear]')?.focus())
              }
            }}
          >
            <span>Xóa hết {total} chữ đã lưu? Không hoàn tác được.</span>
            <span className="pm-confirm-actions">
              <button type="button" className="pm-btn" autoFocus onClick={() => setConfirmClear(false)}>Hủy</button>
              <button
                type="button"
                className="pm-btn pm-btn-danger"
                onClick={() => {
                  onClearAll()
                  setConfirmClear(false)
                }}
              >
                Xóa hết
              </button>
            </span>
          </div>
        )}

        <div className="pm-body pm-body-flush">
          {total === 0 ? (
            <div className="pm-empty">
              <Star size={24} className="fm-empty-star" />
              <p className="pm-empty-title">Chưa có chữ nào trong sổ tay</p>
              <p>Mở một chữ, bấm nút <Star size={13} aria-hidden="true" style={{ verticalAlign: '-2px' }} /> <strong>Lưu</strong><span className="fm-kbd-hint"> (hoặc nhấn phím <kbd>G</kbd>)</span> để cất vào sổ tay và ôn sau.</p>
            </div>
          ) : (
            <div className="fm-list" onKeyDown={onListKeyDown}>
              {entries.map(({ hanzi, c }, idx) => (
                <div key={hanzi} className="fm-item">
                  {c ? (<button
                    type="button"
                    className="sm-row fm-open"
                    onClick={() => {
                      onSelectHanzi(c.hanzi)
                      onClose()
                    }}
                  >
                    <CharRowBody c={c} />
                    <span className="pm-tag sm-tag">{c.hsk3Level ? `HSK ${c.hsk3Level}` : 'Bộ'}</span>
                  </button>) : (
                    <div className="sm-row fm-open fm-missing">
                      <span className="sm-glyph" lang="zh">{hanzi}</span>
                      <span className="sm-mean fm-missing-note">Chưa có dữ liệu</span>
                    </div>
                  )}
                  <button
                    type="button"
                    className="pm-icon-btn fm-remove"
                    onClick={() => removeAt(hanzi, idx)}
                    title="Bỏ lưu"
                    aria-label={`Bỏ lưu ${hanzi}`}
                  >
                    <X size={16} />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
