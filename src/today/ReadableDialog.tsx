import { Fragment, useMemo, useState } from 'react'
import { X } from 'lucide-react'
import type { BundleCharacter, Word } from '../core'
import { useModalDialog } from '../utils/useModalA11y'
import { useLearnData } from '../learn/srs'
import { readableWords, studiedSince } from '../learn/readable'
import { ReadableTile } from './ReadableTile'
import './ReadableDialog.css'

// The first page stays small so the dialog opens at once on a slow phone.
const FIRST = 30
const PAGE = 60
type Sort = 'new' | 'level'

const levelName = (w: Word) => (w.hsk3Level === null ? 'Ngoài HSK' : w.hsk3Level === 7 ? 'HSK 7–9' : `HSK ${w.hsk3Level}`)

/** The learner's readable words as a self-test: look at the characters, then turn the card to check. */
export function ReadableDialog({ characters, words, onClose, onOpenCharacter }: { characters: BundleCharacter[]; words: readonly Word[]; onClose: () => void; onOpenCharacter: (hanzi: string) => void }) {
  const { ref, titleId, dialogProps } = useModalDialog<HTMLDivElement>(onClose)
  const { cards, known } = useLearnData()
  const [sort, setSort] = useState<Sort>('new')
  const [pages, setPages] = useState(1)
  // "Hiện hết" turns every card; a tap turns one card back the other way.
  const [all, setAll] = useState(false)
  const [turned, setTurned] = useState<ReadonlySet<string>>(new Set())
  const [last, setLast] = useState<Word | null>(null)

  const lists = useMemo(() => {
    const since = studiedSince({ cards, known })
    const level = readableWords(new Set(since.keys()), words)
    // A word became readable when its last character was met.
    const at = new Map(level.map((w) => [w, Math.max(...Array.from(w.word, (g) => since.get(g)!))]))
    return { level, new: [...level].sort((a, b) => at.get(b)! - at.get(a)!) }
  }, [cards, known, words])
  const list = lists[sort]
  const shown = list.slice(0, FIRST + (pages - 1) * PAGE)
  const inLibrary = useMemo(() => new Set(characters.map((c) => c.hanzi)), [characters])

  const toggle = (w: Word) => {
    setTurned((s) => {
      const next = new Set(s)
      if (!next.delete(w.word)) next.add(w.word)
      return next
    })
    setLast(w)
  }
  const pick = (s: Sort) => {
    setSort(s)
    setPages(1)
  }

  return (
    <div className="pm-backdrop" onPointerDown={(e) => e.target === e.currentTarget && onClose()}>
      {/* App shortcuts (R, F, P…) must not act behind this dialog. */}
      <div ref={ref} {...dialogProps} tabIndex={-1} className="pm-dialog pm-md rd-dialog" data-testid="readable-dialog" onKeyDown={(e) => e.key !== 'Escape' && e.key !== 'Tab' && e.stopPropagation()}>
        <div className="pm-header">
          <h2 id={titleId} className="pm-title">Đọc được {list.length} từ</h2>
          <div className="pm-header-actions">
            <button type="button" className="pm-icon-btn pm-close" onClick={onClose} aria-label="Đóng" title="Đóng (Esc)">
              <X size={18} />
            </button>
          </div>
        </div>

        <div className="rd-bar">
          <div className="pm-seg" role="group" aria-label="Sắp xếp">
            <button type="button" className="pm-seg-btn" aria-pressed={sort === 'new'} onClick={() => pick('new')}>Mới nhất</button>
            <button type="button" className="pm-seg-btn" aria-pressed={sort === 'level'} onClick={() => pick('level')}>Theo cấp</button>
          </div>
          <button
            type="button"
            className="pm-btn"
            aria-pressed={all}
            onClick={() => {
              setAll(!all)
              setTurned(new Set())
            }}
          >
            {all ? 'Che lại' : 'Hiện hết'}
          </button>
        </div>

        <div key={sort} className="pm-body rd-body">
          <ul className="rd-grid">
            {shown.map((w, i) => (
              <Fragment key={w.word}>
                {sort === 'level' && w.hsk3Level !== shown[i - 1]?.hsk3Level && (
                  <li className="rd-level"><h3 className="pm-section-title">{levelName(w)}</h3></li>
                )}
                <li className="rd-cell">
                  <ReadableTile word={w} open={all !== turned.has(w.word)} onToggle={() => toggle(w)} />
                </li>
              </Fragment>
            ))}
          </ul>
          {shown.length < list.length && (
            <button type="button" className="pm-btn rd-more" onClick={() => setPages((p) => p + 1)}>
              Xem thêm {Math.min(PAGE, list.length - shown.length)} từ
            </button>
          )}
        </div>

        <div className="pm-foot rd-foot">
          {last ? (
            <>
              <span className="rd-foot-lead">Xem chữ</span>
              {[...new Set(Array.from(last.word))].filter((g) => inLibrary.has(g)).map((g) => (
                <button key={g} type="button" className="rd-char" lang="zh" onClick={() => onOpenCharacter(g)} aria-label={`Xem chi tiết chữ ${g}`}>{g}</button>
              ))}
            </>
          ) : (
            <span className="rd-foot-lead">Chạm một từ để xem cách đọc và nghĩa.</span>
          )}
        </div>
      </div>
    </div>
  )
}
