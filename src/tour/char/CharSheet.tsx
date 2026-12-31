// Everything about one character, with Mực as the host: Tượng hình, Mực giải thích, Mẹo của Mực, Mực lướt thanh.
import { useEffect, useRef, useState } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { ArrowRight, Drama, Lightbulb, Puzzle, Volume2, Waves, X } from 'lucide-react'
import type { BundleCharacter } from '../../core'
import { speakChinese, stopChinese } from '../../utils/speech'
import { charCard } from '../course/engine'
import { prefetchDetails } from './detail'
import { ExplainPage, ScenePage, SurfPage, TipPage, ToneText, type PageProps } from './pages'
import '../tour.css'
import './sheet.css'

export type SheetPage = 'scene' | 'explain' | 'tip' | 'surf'

export interface CharSheetProps {
  hanzi: string
  characters: ReadonlyMap<string, BundleCharacter>
  onClose: () => void
  start?: SheetPage
}

const PAGES: { id: SheetPage; name: string; short: string; Icon: typeof Drama; Page: (p: PageProps) => React.ReactNode }[] = [
  { id: 'scene', name: 'Tượng hình', short: 'Tượng hình', Icon: Drama, Page: ScenePage },
  { id: 'explain', name: 'Mực giải thích', short: 'Giải thích', Icon: Puzzle, Page: ExplainPage },
  { id: 'tip', name: 'Mẹo của Mực', short: 'Mẹo nhớ', Icon: Lightbulb, Page: TipPage },
  { id: 'surf', name: 'Mực lướt thanh', short: 'Lướt thanh', Icon: Waves, Page: SurfPage },
]

/** A sideways drag of a finger turns the page; anything more upright is left to scrolling. */
function useSwipe(turn: (by: 1 | -1) => void) {
  const from = useRef<{ x: number; y: number; id: number; on: boolean } | null>(null)
  const dragged = useRef(false)
  const move = (el: HTMLElement, dx: number) => {
    el.style.translate = dx ? `${dx}px 0` : ''
  }
  const end = (e: React.PointerEvent<HTMLElement>, turning: boolean) => {
    const s = from.current
    if (!s || s.id !== e.pointerId) return
    from.current = null
    move(e.currentTarget, 0)
    const dx = e.clientX - s.x
    if (turning && s.on && Math.abs(dx) > 56) turn(dx < 0 ? 1 : -1)
  }
  return {
    onPointerDown: (e: React.PointerEvent<HTMLElement>) => {
      dragged.current = false
      if (e.pointerType !== 'mouse' && e.isPrimary) from.current = { x: e.clientX, y: e.clientY, id: e.pointerId, on: false }
    },
    onPointerMove: (e: React.PointerEvent<HTMLElement>) => {
      const s = from.current
      if (!s || s.id !== e.pointerId) return
      const dx = e.clientX - s.x
      if (!s.on) {
        if (Math.abs(dx) < 14 || Math.abs(dx) < Math.abs(e.clientY - s.y) * 1.3) return
        s.on = dragged.current = true
        e.currentTarget.setPointerCapture(e.pointerId)
      }
      move(e.currentTarget, dx * 0.45)
    },
    onPointerUp: (e: React.PointerEvent<HTMLElement>) => end(e, true),
    onPointerCancel: (e: React.PointerEvent<HTMLElement>) => end(e, false),
    // The finger that dragged did not mean to tap what was under it.
    onClickCapture: (e: React.MouseEvent) => {
      if (dragged.current) e.stopPropagation()
      dragged.current = false
    },
  }
}

export function CharSheet({ hanzi, characters, onClose, start = 'scene' }: CharSheetProps) {
  const card = charCard(characters, hanzi)
  const meaning = card.fullMeaning || card.meaning
  const box = useRef<HTMLDialogElement>(null)
  const tabs = useRef<(HTMLButtonElement | null)[]>([])
  const [at, setAt] = useState(() => Math.max(0, PAGES.findIndex((p) => p.id === start)))
  // Which side the new page comes in from; 0 on opening.
  const [from, setFrom] = useState(0)
  const client = useQueryClient()
  // Read while rendering: by the time the dialog opens the land is inert and the focus already gone.
  const [opener] = useState(() => document.activeElement as HTMLElement | null)

  useEffect(() => {
    const dialog = box.current!
    dialog.showModal()
    // On the sheet itself: arrows work at once and nothing wears a focus ring before a key is pressed.
    dialog.focus()
    prefetchDetails(client, [hanzi])
    return () => {
      stopChinese()
      dialog.close()
      opener?.focus()
    }
  }, [])

  const show = (next: number, focus = false) => {
    if (next < 0 || next >= PAGES.length || next === at) return
    setFrom(next > at ? 1 : -1)
    setAt(next)
    // What had the focus may be leaving with the old page.
    if (focus || box.current?.querySelector('[role="tabpanel"]')?.contains(document.activeElement)) tabs.current[next]?.focus()
  }
  const swipe = useSwipe((by) => show(at + by))

  const onKey = (e: React.KeyboardEvent) => {
    if (e.ctrlKey || e.metaKey || e.altKey || (e.target as HTMLElement).closest('input, textarea, select')) return
    const next = e.key === 'ArrowRight' ? at + 1 : e.key === 'ArrowLeft' ? at - 1 : e.key === 'Home' ? 0 : e.key === 'End' ? PAGES.length - 1 : null
    if (next === null) return
    e.preventDefault()
    show(next, true)
  }

  const { id, Page } = PAGES[at]
  const page: PageProps = { hanzi, characters, hanViet: card.hanViet, pinyin: card.pinyin, go: (p) => show(PAGES.findIndex((x) => x.id === p)) }

  return (
    <dialog
      ref={box}
      className="tr-show-sheet"
      tabIndex={-1}
      data-page={id}
      aria-label={`Chữ ${hanzi}${card.hanViet ? `, ${card.hanViet}` : ''}`}
      onKeyDown={onKey}
      onCancel={(e) => {
        e.preventDefault()
        onClose()
      }}
      onClick={(e) => e.target === box.current && onClose()}
    >
      <div className="tr-show-sheet-in">
        <header className="tr-show-sheet-head">
          <b className="tr-show-sheet-tile" lang="zh-Hans">{hanzi}</b>
          <div className="tr-show-sheet-info">
            <p>
              {card.hanViet && <strong>{card.hanViet}</strong>}
              {card.pinyin && <ToneText pinyin={card.pinyin} />}
            </p>
            <p className="tr-show-sheet-mean">{meaning}</p>
          </div>
          <button type="button" className="tr-show-sheet-round" data-say onClick={() => speakChinese(hanzi, 1, card.pinyin)} aria-label={`Nghe chữ ${hanzi}`}>
            <Volume2 size={22} aria-hidden="true" />
          </button>
          <button type="button" className="tr-show-sheet-round" onClick={onClose} aria-label="Đóng">
            <X size={22} aria-hidden="true" />
          </button>
        </header>

        <div className="tr-show-sheet-tabs" role="tablist" aria-label="Mực dẫn bạn">
          {PAGES.map((p, i) => (
            <button
              key={p.id}
              ref={(el) => {
                tabs.current[i] = el
              }}
              type="button"
              role="tab"
              id={`tr-show-tab-${p.id}`}
              aria-selected={i === at}
              aria-controls="tr-show-page"
              tabIndex={i === at ? 0 : -1}
              data-id={p.id}
              onClick={() => show(i)}
            >
              <p.Icon size={20} aria-hidden="true" />
              <span className="tr-show-sheet-short">{p.short}</span>
              <span className="tr-show-sheet-long">{p.name}</span>
            </button>
          ))}
        </div>

        <div className="tr-show-sheet-frame">
          <div key={id} className="tr-show-sheet-page" id="tr-show-page" role="tabpanel" aria-labelledby={`tr-show-tab-${id}`} data-from={from || undefined} {...swipe}>
            <Page {...page} />
          </div>
        </div>

        <footer className="tr-show-sheet-foot">
          <a href={`/c/${encodeURIComponent(hanzi)}`}>
            Nét, cách viết, từ ghép
            <ArrowRight size={18} aria-hidden="true" />
          </a>
        </footer>
      </div>
    </dialog>
  )
}
