import { useEffect, useRef, useState, type MouseEvent } from 'react'
import { createPortal } from 'react-dom'
import { Check, CalendarPlus, CalendarCheck, ListPlus } from 'lucide-react'
import { haptic } from '../utils/haptic'
import { flyGlyph } from '../motion/fx'
import { Presence } from './Presence'
import { addManyToReview, addToReview, getLearnData, isInReview, isKnown, isWordKey, removeFromReview, toggleKnown, useLearnSelector } from '../learn/srs'

const DAY = 86_400_000

const onScreen = (el: Element | null | undefined): el is Element => {
  if (!el) return false
  const r = el.getBoundingClientRect()
  const y = r.top + r.height / 2
  return r.width > 0 && y > 0 && y < window.innerHeight
}

/** Show where a character goes when it joins review: into the tab bar on phones, the header button on wider screens. */
function flyToReview(text: string, button: Element) {
  const target = [...document.querySelectorAll('.tabbar .tb-item:nth-child(3) .tb-icon, button.rv-entry[aria-label^="Ôn tập"]')].find(onScreen)
  if (!target) return
  const glyph = button.closest('.st-word') ? button.closest('.st-word')!.querySelector('.st-word-han') : document.querySelector('.st-tianzige')
  flyGlyph(text, onScreen(glyph) ? glyph : button, target, { size: isWordKey(text) ? 32 : 72 })
}

/**
 * "Đã thuộc" toggle + "Thêm vào ôn tập" for the current character (StudioCenter meta row).
 * For a multi-character word key only the review toggle shows: "đã thuộc" stays character-level.
 * `hskWords` (character view only) adds a one-tap "add the HSK words containing this character".
 */
export function LearnActions({ hanzi, hskWords, noData = false }: { hanzi: string; hskWords?: readonly string[]; noData?: boolean }) {
  const isWord = isWordKey(hanzi)
  const known = useLearnSelector((d) => isKnown(hanzi, d))
  const inReview = useLearnSelector((d) => isInReview(hanzi, d))
  const NO_DATA = 'Chưa có dữ liệu cho chữ này'

  // Both toggles change the review schedule silently, so say what just happened.
  const [toast, setToast] = useState<{ id: number; text: string } | null>(null)
  const timer = useRef<number | undefined>(undefined)
  const say = (text: string) => {
    window.clearTimeout(timer.current)
    setToast({ id: Date.now(), text })
    timer.current = window.setTimeout(() => setToast(null), 2800)
  }
  useEffect(() => () => window.clearTimeout(timer.current), [])
  // Keep the last text while the 160ms exit plays.
  const lastToast = useRef(toast)
  if (toast) lastToast.current = toast
  const shown = toast ?? lastToast.current

  // Brief settle (scale .9 -> 1) on the toggle that was just switched on; cleared when the animation ends.
  const [pop, setPop] = useState<'known' | 'review' | null>(null)
  const onKnown = () => {
    toggleKnown(hanzi)
    if (!known) { haptic.tap(); setPop('known') }
    if (known) return say(`Đã bỏ đánh dấu thuộc ${hanzi}`)
    const due = getLearnData().cards[hanzi]?.due
    const days = due ? Math.max(1, Math.round((due - Date.now()) / DAY)) : 30
    say(`Đã thuộc ${hanzi} — ôn lại sau ${days} ngày`)
  }
  const onReview = (e: MouseEvent<HTMLButtonElement>) => {
    if (inReview) {
      removeFromReview(hanzi)
      say(`Đã bỏ ${hanzi} khỏi danh sách ôn tập`)
    } else {
      addToReview(hanzi)
      haptic.tap()
      flyToReview(hanzi, e.currentTarget)
      setPop('review')
      say(`Đã thêm ${hanzi} vào ôn tập — mở “Ôn tập” để học`)
    }
  }

  const onAddWords = () => {
    const n = addManyToReview([...(hskWords ?? [])])
    say(n > 0 ? `Đã thêm ${n} từ HSK chứa ${hanzi} vào ôn tập` : `Các từ HSK chứa ${hanzi} đã có sẵn trong ôn tập`)
  }

  return (
    <>
      {!isWord && (
      <button
        type="button"
        className={`st-icon-btn la-btn kn-toggle${known ? ' on' : ''}${pop === 'known' ? ' la-pop' : ''}`}
        onAnimationEnd={(e) => { if (e.target === e.currentTarget || (e.target as HTMLElement).classList.contains('la-ic')) setPop(null) }}
        onClick={onKnown}
        title={noData ? NO_DATA : known ? 'Bỏ đánh dấu đã thuộc (K)' : 'Đánh dấu đã thuộc (K)'}
        aria-label={noData ? `Đã thuộc — ${NO_DATA}` : undefined}
        disabled={noData}
        aria-pressed={known}
      >
        <span className="la-ic la-ic-fade"><Check size={16} aria-hidden="true" /></span>
        <span className="la-label">Đã thuộc</span>
      </button>
      )}
      <button
        type="button"
        className={`st-icon-btn la-btn rv-add${inReview ? ' on' : ''}${pop === 'review' ? ' la-pop' : ''}`}
        onAnimationEnd={(e) => { if ((e.target as HTMLElement).classList.contains('la-ic')) setPop(null) }}
        onClick={onReview}
        title={noData ? NO_DATA : inReview ? 'Đang trong ôn tập — bấm để bỏ ra' : 'Thêm vào ôn tập'}
        aria-label={noData ? `Ôn tập — ${NO_DATA}` : inReview ? `Bỏ ${hanzi} khỏi ôn tập` : `Thêm ${hanzi} vào ôn tập`}
        disabled={noData}
        aria-pressed={inReview}
      >
        <span className="la-ic">
          <CalendarPlus className="la-ic-off" size={16} aria-hidden="true" />
          <CalendarCheck className="la-ic-on" size={16} aria-hidden="true" />
        </span>
        <span className="la-label" aria-hidden="true">Ôn tập</span>
      </button>
      {!isWord && !noData && !!hskWords?.length && (
        <button
          type="button"
          className="st-icon-btn la-btn rv-add-words"
          onClick={onAddWords}
          title={`Thêm cả ${hskWords.length} từ HSK chứa ${hanzi} vào ôn tập`}
          aria-label={`Thêm cả ${hskWords.length} từ HSK chứa ${hanzi} vào ôn tập`}
        >
          <ListPlus size={16} aria-hidden="true" />
          <span className="la-label" aria-hidden="true">Từ HSK</span>
        </button>
      )}
      {/* Portalled: inside the word banner, a containing block would pin the fixed toast to the banner. */}
      {createPortal(
        <div className="la-toast" role="status" aria-live="polite">
          <Presence show={toast !== null} exit={160}>
            <span key={shown?.id}>{shown?.text}</span>
          </Presence>
        </div>,
        document.body,
      )}
    </>
  )
}
