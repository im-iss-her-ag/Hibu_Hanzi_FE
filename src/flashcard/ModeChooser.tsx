import { useRef, useState } from 'react'
import type { AppMode } from './engine/types'
import { Muc } from '../mascot/Muc'
import { inkBurst } from '../motion/fx'
import { sfx } from '../motion/sfx'
import { enterWorld, worldThere } from '../world/nav'
import { getPlayPrefs } from '../motion/prefs'
import './ModeChooser.css'

// First visit. One idea in five seconds: a Vietnamese speaker already knows these words. Every pair below is a
// reviewed library entry whose Vietnamese meaning IS its Hán Việt reading. Kept tiny: this file is eager.
const WORDS: { han: [string, string]; hv: [string, string]; more: string }[] = [
  { han: ['学', '生'], hv: ['học', 'sinh'], more: 'xué sheng' },
  { han: ['国', '家'], hv: ['quốc', 'gia'], more: 'guó jiā' },
  { han: ['时', '间'], hv: ['thời', 'gian'], more: 'shí jiān' },
  { han: ['电', '话'], hv: ['điện', 'thoại'], more: 'diàn huà' },
  { han: ['生', '日'], hv: ['sinh', 'nhật'], more: 'shēng rì' },
]

export function ModeChooser({ onChoose }: { onChoose: (m: AppMode) => void }) {
  const [at, setAt] = useState(0)
  const [open, setOpen] = useState<[boolean, boolean]>([false, false])
  const w = WORDS[at]
  const known = open[0] && open[1]
  const muc = useRef<HTMLSpanElement>(null)
  const reveal = (i: 0 | 1) => {
    // The second tile: Mực celebrates the word the visitor already knew.
    if (!open[i] && open[1 - i]) {
      sfx.right(2)
      if (muc.current) inkBurst(muc.current, { count: 10, spread: 70 })
    }
    setOpen((o) => (i === 0 ? [true, o[1]] : [o[0], true]))
  }
  const next = () => {
    setAt((n) => (n + 1) % WORDS.length)
    setOpen([false, false])
  }
  return (
    <main className="mc-page">
      <div className="mc-wrap">
        <p className="mc-brand">
          <span className="mc-logo" lang="zh" aria-hidden="true">漢</span>
          Hibu Hanzi
        </p>
        <div className="mc-lead">
          <h1 className="mc-title">Bạn đọc được chữ Hán nhiều hơn bạn nghĩ</h1>
          <p className="mc-sub">Hơn 1.500 từ tiếng Trung trong kho này, chỉ cần đọc âm Hán Việt là hiểu ngay nghĩa.</p>
          <div className="mc-actions">
            <button type="button" className="mc-btn mc-btn-primary" onClick={() => onChoose('classic')}>Bắt đầu học</button>
            <button type="button" className="mc-btn" onClick={() => onChoose('flash')}>Học bằng flashcard</button>
          </div>
          <p className="mc-note">Miễn phí, không cần tài khoản.</p>
          {getPlayPrefs().mascot && worldThere() && <button type="button" className="mc-next" style={{ padding: 0 }} onClick={() => enterWorld()}>Chưa muốn học vội? Vào xem mực đã.</button>}
        </div>
        <div className="mc-try">
          <span className="mc-muc" ref={muc}>
            <Muc mood={known ? 'cheer' : 'wave'} />
          </span>
          <div className="mc-word" key={at}>
            {w.han.map((h, i) => (
              <button key={h} type="button" className="mc-tile" data-open={open[i] || undefined} onClick={() => reveal(i as 0 | 1)} aria-label={open[i] ? `${h}, âm Hán Việt: ${w.hv[i]}` : `Lật chữ ${h}`}>
                <svg className="mc-grid" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="M50 0V100M0 50H100M0 0L100 100M100 0L0 100" vectorEffect="non-scaling-stroke" /></svg>
                <span className="mc-han" lang="zh" aria-hidden="true">{h}</span>
                <span className="mc-hv" aria-hidden="true">{w.hv[i]}</span>
              </button>
            ))}
          </div>
          <p className="mc-say" role="status">
            {known ? <><strong>{w.hv.join(' ')}</strong>, đọc là <span lang="zh-Latn">{w.more}</span></> : open[0] || open[1] ? 'Còn một chữ nữa' : 'Chạm vào từng chữ để xem âm Hán Việt'}
          </p>
          <button type="button" className="mc-next" onClick={next} data-ready={known || undefined}>Từ khác</button>
        </div>
      </div>
    </main>
  )
}
