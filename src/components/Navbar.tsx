import { useState, useRef, useEffect, useCallback } from 'react'
import { ReviewEntry } from './ReviewEntry'
import { TodayEntry } from '../today/TodayEntry'
import { Collapse } from './Collapse'
import { setPlayPrefs, usePlayPrefs } from '../motion/prefs'
import { sfx } from '../motion/sfx'
import { startTour } from '../mascot/tour/start'
import { openBook } from '../mascot/cast/book/open'
import { enterWorld, worldThere } from '../world/nav'
import type { BundleCharacter } from '../core'
import type { AppMode } from '../flashcard/engine/types'
import { BarChart3, BookMarked, DatabaseBackup, Moon, Sun, Search, MoreHorizontal, Keyboard, ChevronDown, LayoutGrid, Volume2, VolumeX, Signpost } from 'lucide-react'

interface NavbarProps {
  displayMode: 'modern' | 'components'
  onToggleDisplayMode: () => void
  isDarkMode: boolean
  onToggleDarkMode: () => void
  favoritesCount: number
  onOpenFavorites: () => void
  onOpenSearch: () => void
  onOpenPinyinChart: () => void
  onOpenReview?: () => void
  onOpenBackup?: () => void
  onOpenQuiz?: () => void
  onOpenToneTrainer?: () => void
  // "Học hôm nay": header entry (with what is left today as a badge) + stats / onboarding in the "…" menu.
  characters?: BundleCharacter[]
  todayActive?: boolean
  onOpenToday?: () => void
  onOpenStats?: () => void
  // "Danh sách" button: shown while the character list is not permanently visible (drawer / collapsed rail).
  showListButton?: boolean
  listOpen?: boolean
  onOpenList?: () => void
  // Widget launcher (PipWidget); rendered inside the overflow menu. It stays mounted while the menu is closed.
  widget?: React.ReactNode
  // Phones: the bottom tab bar carries Hôm nay / Ôn tập / Kho chữ, so the header keeps only logo, search and "…".
  phoneTabs?: boolean
  // Truyền thống | Flashcard switch. In 'flash' the classic-only controls are hidden (brand + theme stay).
  appMode?: AppMode
  onChangeAppMode?: (m: AppMode) => void
}

const SHORTCUTS: { keys: string[]; desc: string }[] = [
  { keys: ['Space'], desc: 'Chữ ngẫu nhiên' },
  { keys: ['←', '→'], desc: 'Chữ trước / sau (hoặc A, D)' },
  { keys: ['↑', '↓'], desc: 'Lên / xuống một hàng (hoặc W, S)' },
  { keys: ['Ctrl+←', 'Ctrl+→'], desc: 'Trang trước / sau' },
  { keys: ['Backspace'], desc: 'Quay lại chữ vừa xem' },
  { keys: ['1–6'], desc: 'Chuyển cấp HSK' },
  { keys: ['L'], desc: 'Mở / đóng danh sách chữ' },
  { keys: ['B'], desc: 'Bộ thủ' },
  { keys: ['M'], desc: 'Đổi Hiện đại / Thành phần' },
  { keys: ['G'], desc: 'Lưu / bỏ lưu' },
  { keys: ['K'], desc: 'Đánh dấu đã thuộc / chưa thuộc' },
  { keys: ['T'], desc: 'Học hôm nay' },
  { keys: ['R'], desc: 'Ôn tập' },
  { keys: ['F', 'Ctrl+K'], desc: 'Tìm kiếm' },
  { keys: ['P'], desc: 'Bảng Pinyin' },
  { keys: ['V'], desc: 'Nói thử thanh điệu' },
  { keys: ['H'], desc: 'Sổ Họ Mực' },
  { keys: ['Esc'], desc: 'Đóng cửa sổ' },
]

export function Navbar({
  displayMode,
  onToggleDisplayMode,
  isDarkMode,
  onToggleDarkMode,
  favoritesCount,
  onOpenFavorites,
  onOpenSearch,
  onOpenPinyinChart,
  onOpenReview,
  onOpenQuiz,
  onOpenToneTrainer,
  onOpenBackup,
  characters,
  todayActive = false,
  onOpenToday,
  onOpenStats,
  showListButton = false,
  listOpen = false,
  onOpenList,
  widget,
  phoneTabs = false,
  appMode,
  onChangeAppMode,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false)
  const [showShortcuts, setShowShortcuts] = useState(false)
  const play = usePlayPrefs()
  const toggleSound = () => {
    setPlayPrefs({ sound: !play.sound })
    if (!play.sound) sfx.right(1) // let the learner hear what was just turned on
  }
  const menuRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)
  const popoverRef = useRef<HTMLDivElement>(null)

  const closeMenu = useCallback((returnFocus = false) => {
    setMenuOpen(false)
    if (returnFocus) triggerRef.current?.focus()
  }, [])

  // Outside click closes the menu.
  useEffect(() => {
    if (!menuOpen) return
    const onDown = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenuOpen(false)
    }
    document.addEventListener('mousedown', onDown)
    return () => document.removeEventListener('mousedown', onDown)
  }, [menuOpen])

  // Move focus into the menu when it opens.
  useEffect(() => {
    if (!menuOpen) return
    // The menu flips from visibility:hidden in this same commit; focus() needs it rendered (and, under
    // reduced motion, the 0.01ms inherited-visibility transitions finished), so try next frame, then retry once.
    let t = 0
    const focusFirst = () => popoverRef.current?.querySelector<HTMLElement>('button:not(:disabled), a[href]')?.focus()
    const r = requestAnimationFrame(() => {
      focusFirst()
      if (!popoverRef.current?.contains(document.activeElement)) t = window.setTimeout(focusFirst, 50)
    })
    return () => { cancelAnimationFrame(r); window.clearTimeout(t) }
  }, [menuOpen])

  const focusables = () =>
    Array.from(
      popoverRef.current?.querySelectorAll<HTMLElement>('button:not(:disabled), a[href]') ?? [],
    ).filter((el) => el.getClientRects().length > 0 && !el.closest('[inert]')) // skip items hidden at this width (ArrowDown used to stall on them)

  const onMenuKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') {
      e.preventDefault()
      closeMenu(true)
    } else if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault()
      const items = focusables()
      if (items.length === 0) return
      const i = items.indexOf(document.activeElement as HTMLElement)
      const next = e.key === 'ArrowDown' ? (i + 1) % items.length : (i - 1 + items.length) % items.length
      items[next].focus()
    }
  }

  // Global shortcuts (Space, Tab...) must not hijack native button behaviour inside the header.
  const stopGlobalKeys = (e: React.KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Tab' || menuOpen) e.stopPropagation()
  }

  const flash = appMode === 'flash'
  const tip = (label: string, key?: string) => (key ? `${label} (${key})` : label)

  return (
    <header className="sh-header" onKeyDown={stopGlobalKeys}>
      <div className="sh-left">
        {showListButton && !flash && (
          <button
            type="button"
            className="sh-list-btn"
            onClick={onOpenList}
            aria-haspopup="dialog"
            aria-expanded={listOpen}
            aria-controls="app-rail"
            title={tip('Danh sách chữ', 'L')}
          >
            <LayoutGrid size={18} aria-hidden="true" />
            <span>Danh sách</span>
          </button>
        )}
        {onOpenToday && !flash ? (
          <button type="button" className="sh-brand sh-brand-btn" title="Hibu Hanzi" aria-label="Về trang Hôm nay" onClick={onOpenToday}>
            <span className="sh-logo" lang="zh" aria-hidden="true">漢</span>
            <span className="sh-brand-name" aria-hidden="true">Hibu Hanzi</span>
          </button>
        ) : (
          <div className="sh-brand" title="Hibu Hanzi">
            <span className="sh-logo" lang="zh" aria-hidden="true">漢</span>
            <span className="sh-brand-name">Hibu Hanzi</span>
          </div>
        )}
        {appMode && onChangeAppMode && (
          <div className="sh-mode" role="group" aria-label="Chế độ ứng dụng" data-mode={appMode}>
            <button type="button" aria-pressed={appMode === 'classic'} onClick={() => appMode !== 'classic' && onChangeAppMode('classic')}>
              <span className="sh-mode-long">Truyền thống</span><span className="sh-mode-short">Học</span>
            </button>
            <button type="button" aria-pressed={appMode === 'flash'} onClick={() => appMode !== 'flash' && onChangeAppMode('flash')}>
              Flashcard
            </button>
            {worldThere() && <button type="button" onClick={() => enterWorld()}>Xứ Mực</button>}
          </div>
        )}
      </div>

      {flash ? (
        <span aria-hidden="true" />
      ) : (
      <button
        type="button"
        className="sh-search"
        onClick={onOpenSearch}
        title={tip('Tìm chữ, pinyin, Hán Việt', 'F hoặc Ctrl+K')}
        aria-label="Tìm chữ, pinyin, Hán Việt"
        aria-keyshortcuts="Control+K F"
      >
        <Search size={18} aria-hidden="true" />
        <span className="sh-search-text">
          <span className="sh-search-long">Tìm chữ, pinyin, Hán Việt…</span>
          <span className="sh-search-short">Tìm chữ…</span>
        </span>
        <kbd className="sh-kbd">Ctrl K</kbd>
      </button>
      )}

      <div className="sh-actions">
        {flash ? (
          <>
          {play.mascot && (
            <button type="button" className="sh-icon-btn" onClick={startTour} title="Mực dẫn đường" aria-label="Mực dẫn đường">
              <Signpost size={18} aria-hidden="true" />
            </button>
          )}
          <button
            type="button"
            className="sh-icon-btn"
            aria-pressed={play.sound}
            onClick={toggleSound}
            title={play.sound ? 'Tắt âm thanh hiệu ứng' : 'Bật âm thanh hiệu ứng'}
            aria-label="Âm thanh hiệu ứng"
          >
            {play.sound ? <Volume2 size={18} aria-hidden="true" /> : <VolumeX size={18} aria-hidden="true" />}
          </button>
          <button
            type="button"
            className="sh-icon-btn"
            onClick={onToggleDarkMode}
            title={isDarkMode ? 'Giao diện sáng' : 'Giao diện tối'}
            aria-label={isDarkMode ? 'Giao diện sáng' : 'Giao diện tối'}
          >
            {isDarkMode ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
          </button>
          </>
        ) : (<>
        <button
          type="button"
          className="sh-icon-btn sh-only-sm"
          onClick={onOpenSearch}
          title={tip('Tìm kiếm', 'F')}
          aria-label="Tìm kiếm"
        >
          <Search size={18} aria-hidden="true" />
        </button>

        {!phoneTabs && onOpenToday && characters && <TodayEntry characters={characters} active={todayActive} onOpen={onOpenToday} />}

        {!phoneTabs && onOpenReview && <ReviewEntry onOpen={onOpenReview} />}

        {!phoneTabs && <button
          type="button"
          className="sh-icon-btn rv-entry"
          onClick={onOpenFavorites}
          title="Sổ tay chữ đã lưu"
          aria-label={`Sổ tay chữ đã lưu${favoritesCount > 0 ? ` (${favoritesCount})` : ''}`}
        >
          {/* A book, not a star: the star on the study sheet is the "Lưu" action, this opens the notebook. */}
          <BookMarked size={18} aria-hidden="true" />
          <span className="rv-entry-label" aria-hidden="true">Sổ tay</span>
          {favoritesCount > 0 && <span className="rv-entry-count" aria-hidden="true">{favoritesCount > 99 ? '99+' : favoritesCount}</span>}
        </button>}

        <div className="sh-menu" ref={menuRef} onKeyDown={onMenuKeyDown}>
          <button
            type="button"
            ref={triggerRef}
            className={`sh-icon-btn ${menuOpen ? 'is-open' : ''}`}
            onClick={() => setMenuOpen((v) => !v)}
            title="Thêm"
            aria-label="Thêm"
            aria-expanded={menuOpen}
            aria-controls="sh-menu-popover"
          >
            <MoreHorizontal size={18} aria-hidden="true" />
          </button>

          {/* Always mounted (data-open + inert when closed) so the PiP widget keeps running. */}
          <div
            id="sh-menu-popover"
            className="sh-popover"
            ref={popoverRef}
            role="group"
            aria-label="Thêm"
            data-open={menuOpen ? '' : undefined}
            inert={!menuOpen || undefined}
            onClick={(e) => {
              // Launching an item closes the menu; interactive settings keep it open.
              const el = (e.target as HTMLElement).closest<HTMLElement>('[data-menu-close]')
              if (el) closeMenu()
            }}
          >
            <div className="sh-menu-section">
              <span className="sh-menu-label">Chế độ hiển thị</span>
              <div className="sh-segmented" role="group" aria-label="Chế độ hiển thị chữ">
                <button
                  type="button"
                  title="Hiện đại: chữ in rõ nét, gọn gàng"
                  className={displayMode === 'modern' ? 'active' : ''}
                  aria-pressed={displayMode === 'modern'}
                  onClick={() => displayMode !== 'modern' && onToggleDisplayMode()}
                >
                  Hiện đại
                </button>
                <button
                  type="button"
                  title="Thành phần: tô màu bộ thủ trong chữ, chiết tự dùng nét bút lông"
                  className={displayMode === 'components' ? 'active' : ''}
                  aria-pressed={displayMode === 'components'}
                  onClick={() => displayMode !== 'components' && onToggleDisplayMode()}
                >
                  Thành phần
                </button>
              </div>
              <p className="sh-menu-hint">
                {displayMode === 'components'
                  ? 'Thành phần: tô màu bộ thủ trong chữ, chiết tự dùng nét bút lông.'
                  : 'Hiện đại: chữ in rõ nét. Chọn "Thành phần" để tô màu bộ thủ.'}
              </p>
            </div>

            {onOpenQuiz && (
              <div className="sh-menu-section">
                <button type="button" className="sh-menu-item" data-menu-close onClick={onOpenQuiz}>
                  <span className="sh-glyph" lang="zh" aria-hidden="true">漢</span>
                  <span>Đoán nghĩa qua Hán Việt</span>
                </button>
                {onOpenToneTrainer && (
                  <button type="button" className="sh-menu-item" data-menu-close onClick={onOpenToneTrainer}>
                    <span className="sh-glyph" lang="zh" aria-hidden="true">聲</span>
                    <span>Luyện thanh điệu (nói thử)</span>
                  </button>
                )}
              </div>
            )}

            {phoneTabs && (
              <div className="sh-menu-section">
                <button type="button" className="sh-menu-item" data-menu-close onClick={onOpenFavorites}>
                  <BookMarked size={16} aria-hidden="true" />
                  <span>Sổ tay chữ đã lưu{favoritesCount > 0 ? ` (${favoritesCount})` : ''}</span>
                </button>
              </div>
            )}

            <div className="sh-menu-section">
              <button type="button" className="sh-menu-item" data-menu-close onClick={onOpenPinyinChart}>
                <span className="sh-glyph" lang="zh" aria-hidden="true">拼</span>
                <span>Bảng Pinyin</span>
              </button>
              <button type="button" className="sh-menu-item" data-menu-close onClick={onToggleDarkMode}>
                {isDarkMode ? <Sun size={16} aria-hidden="true" /> : <Moon size={16} aria-hidden="true" />}
                <span>{isDarkMode ? 'Giao diện sáng' : 'Giao diện tối'}</span>
              </button>
            </div>

            <div className="sh-menu-section">
              <button
                type="button"
                className="sh-menu-item"
                role="switch"
                aria-checked={play.sound}
                onClick={toggleSound}
              >
                <span className="sh-glyph" lang="zh" aria-hidden="true">音</span>
                <span>Âm thanh hiệu ứng</span>
                <span className="sh-switch" aria-hidden="true" />
              </button>
              <button type="button" className="sh-menu-item" role="switch" aria-checked={play.mascot} onClick={() => setPlayPrefs({ mascot: !play.mascot })}>
                <span className="sh-glyph" lang="zh" aria-hidden="true">墨</span>
                <span>Mực đồng hành</span>
                <span className="sh-switch" aria-hidden="true" />
              </button>
              {play.mascot && (
                <button type="button" className="sh-menu-item" data-menu-close onClick={() => openBook()}>
                  <span className="sh-glyph" lang="zh" aria-hidden="true">族</span>
                  <span>Sổ Họ Mực</span>
                </button>
              )}
              {play.mascot && (
                <button
                  type="button"
                  className="sh-menu-item"
                  onClick={() => {
                    // Focus back on ⋯ first: that is where it returns when the walk ends.
                    closeMenu(true)
                    startTour()
                  }}
                >
                  <Signpost size={16} aria-hidden="true" />
                  <span>Mực dẫn đường</span>
                </button>
              )}
            </div>

            {onOpenStats && (
              <div className="sh-menu-section">
                <button type="button" className="sh-menu-item" data-menu-close data-testid="menu-stats" onClick={onOpenStats}>
                  <BarChart3 size={16} aria-hidden="true" />
                  <span>Thống kê học tập</span>
                </button>
              </div>
            )}

            {onOpenBackup && (
              <div className="sh-menu-section">
                <button type="button" className="sh-menu-item" data-menu-close onClick={onOpenBackup}>
                  <DatabaseBackup size={16} aria-hidden="true" />
                  <span>Sao lưu / khôi phục dữ liệu</span>
                </button>
              </div>
            )}

            {widget && <div className="sh-menu-section sh-menu-widget">{widget}</div>}

            <div className="sh-menu-section sh-menu-shortcuts">
              <button
                type="button"
                className="sh-menu-item"
               
                aria-expanded={showShortcuts}
                onClick={() => setShowShortcuts((v) => !v)}
              >
                <Keyboard size={16} aria-hidden="true" />
                <span>Phím tắt</span>
                <ChevronDown size={14} className={`sh-chevron ${showShortcuts ? 'is-open' : ''}`} aria-hidden="true" />
              </button>
              <Collapse open={showShortcuts} lazy>
                <ul className="sh-shortcuts">
                  {SHORTCUTS.filter((s) => play.mascot || s.keys[0] !== 'H').map((s) => (
                    <li key={s.desc}>
                      <span className="sh-keys">
                        {s.keys.map((k) => (
                          <kbd key={k} className="sh-kbd">{k}</kbd>
                        ))}
                      </span>
                      <span className="sh-desc">{s.desc}</span>
                    </li>
                  ))}
                </ul>
              </Collapse>
            </div>
          </div>
        </div>
        </>)}
      </div>
    </header>
  )
}
