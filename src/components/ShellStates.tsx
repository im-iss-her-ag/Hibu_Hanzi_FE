import { classifyError } from '../errors/classify'
import { Paper } from '../errors/Glyph'
import '../errors/errors.css'

// Loading: a calm skeleton that mirrors the study sheet's real geometry (meta row, tianzige + switch,
// info column, one anatomy section), so the swap to real content does not move anything.
export function SheetSkeleton() {
  return (
    <div className="sheet sheet-skeleton" role="status" aria-busy="true">
      <div className="sk-body" aria-hidden="true">
        <div className="sk-meta">
          <span className="sk-bar sk-meta-line" />
        </div>
        <div className="sk-hero">
          <div className="sk-stage">
            <div className="sk-tianzige" />
            <span className="sk-bar sk-switch" />
          </div>
          <div className="sk-info">
            <span className="sk-bar sk-label" />
            <span className="sk-bar sk-hv" />
            <span className="sk-bar sk-pinyin" />
            <span className="sk-bar sk-meaning" />
          </div>
        </div>
      </div>
      <div className="sk-section" aria-hidden="true">
        <div className="sk-head">
          <span className="sk-bar sk-label" />
          <span className="sk-rule" />
        </div>
        <div className="sk-row">
          <span className="sk-box" />
          <span className="sk-box" />
          <span className="sk-box" />
        </div>
      </div>
      <span className="sr-only">Đang tải dữ liệu…</span>
    </div>
  )
}

export function RailSkeleton() {
  return (
    <div className="rail-skeleton" aria-hidden="true">
      {Array.from({ length: 24 }, (_, i) => (
        <span key={i} />
      ))}
    </div>
  )
}

// Failures inside the app use the same language as the full error pages (src/errors): a character that means
// what happened, our own words, and a way on. Raw error text never reaches the learner.
const FAILURES = {
  offline: { han: '断', title: 'Mất mạng rồi', text: 'Kiểm tra kết nối rồi thử lại. Những gì bạn đã học vẫn được lưu trên máy này.' },
  busy: { han: '慢', title: 'Từ từ một chút', text: 'Máy bạn vừa gửi khá nhiều yêu cầu cùng lúc. Đợi khoảng một phút rồi thử lại.' },
  server: { han: '坏', title: 'Máy chủ đang trục trặc', text: 'Lỗi ở phía chúng tôi, không phải do bạn. Vài phút nữa hãy thử lại.' },
} as const

export function ErrorState({ error, onRetry }: { error: unknown; onRetry: () => void }) {
  const kind = classifyError(error, navigator.onLine)
  const state = kind === 'offline' || kind === 'busy' ? kind : 'server'
  const f = FAILURES[state]
  return (
    <div className="sheet er-inline" role="alert" data-state={state}>
      <Paper>
        <span className="er-inline-han" lang="zh">{f.han}</span>
        {state === 'offline' && <span className="er-inline-han" lang="zh">{f.han}</span>}
      </Paper>
      <h2>{f.title}</h2>
      <p>{f.text}</p>
      <div className="er-actions">
        <button type="button" className="er-btn er-btn-primary" onClick={onRetry}>Thử lại</button>
      </div>
    </div>
  )
}

export function EmptyState({ message, actionLabel, onAction }: { message: string; actionLabel: string; onAction: () => void }) {
  return (
    <div className="sheet er-inline" data-state="empty">
      <Paper><span className="er-inline-han" lang="zh">空</span></Paper>
      <p>{message}</p>
      <div className="er-actions">
        <button type="button" className="er-btn" onClick={onAction}>{actionLabel}</button>
      </div>
    </div>
  )
}

/** ?c= names a real character the library does not have: say so, instead of an empty study sheet. */
export function MissingCharacter({ hanzi, onSearch, onHome }: { hanzi: string; onSearch: () => void; onHome: () => void }) {
  return (
    <div className="sheet er-inline" data-state="missing">
      <Paper><span className="er-inline-han" lang="zh">{hanzi}</span></Paper>
      <h2>Kho chữ chưa có chữ này</h2>
      <p>Kho hiện gồm các chữ HSK 1 đến 6 đã được duyệt. Chữ bạn tìm có thể được bổ sung sau.</p>
      <div className="er-actions">
        <button type="button" className="er-btn er-btn-primary" onClick={onSearch}>Tìm chữ khác</button>
        <button type="button" className="er-btn" onClick={onHome}>Về Hôm nay</button>
      </div>
    </div>
  )
}
