import type { AppMode } from './engine/types'
import './ModeChooser.css'

/** First-visit, full-page choice between the classic study sheet and the Flashcard mode. Kept tiny: it is eager. */
export function ModeChooser({ onChoose }: { onChoose: (m: AppMode) => void }) {
  return (
    <main className="mc-page">
      <div className="mc-wrap">
        <div className="mc-brand">
          <span className="mc-logo" lang="zh" aria-hidden="true">漢</span>
          <h1 className="mc-title">Hibu Hanzi</h1>
        </div>
        <p className="mc-sub">Bạn muốn học theo cách nào? Có thể đổi bất cứ lúc nào ở thanh trên cùng.</p>
        <div className="mc-cards">
          <button type="button" className="mc-card" onClick={() => onChoose('classic')}>
            <span className="mc-glyph" lang="zh" aria-hidden="true">字</span>
            <span className="mc-name">Truyền thống</span>
            <span className="mc-desc">Tra chữ, bộ thủ, nét viết, từ ghép</span>
          </button>
          <button type="button" className="mc-card" onClick={() => onChoose('flash')}>
            <span className="mc-glyph" lang="zh" aria-hidden="true">卡</span>
            <span className="mc-name">Flashcard</span>
            <span className="mc-desc">Học theo phase 20 từ, lật thẻ, kiểm tra</span>
          </button>
        </div>
      </div>
    </main>
  )
}
