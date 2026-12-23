import { Suspense, useEffect, useMemo, useState } from 'react'
import { BookOpenText } from 'lucide-react'
import type { BundleCharacter, Word } from '../core'
import { useLearnData } from '../learn/srs'
import { countReadable, studiedChars } from '../learn/readable'
import { preloadable } from '../data/preloadable'
import { useOverlayLayer } from '../hooks/useOverlayHistory'
import './Readable.css'

const ReadableDialog = preloadable(() => import('./ReadableDialog').then((m) => m.ReadableDialog))

export interface ReadableStatProps {
  characters: BundleCharacter[]
  words: readonly Word[] | undefined
  onOpenCharacter: (hanzi: string) => void
}

/** Hôm nay: "N từ · Đọc được", the words the studied characters already spell. Renders nothing at 0. */
export function ReadableStat({ characters, words, onOpenCharacter }: ReadableStatProps) {
  const { cards, known } = useLearnData()
  const count = useMemo(() => countReadable(studiedChars({ cards, known }), words ?? []), [cards, known, words])
  const [open, setOpen] = useState(false)
  useOverlayLayer('readable', open, () => setOpen(false))
  // Fetched once the screen has settled: loaded on the tap itself, the dialog would show a third of a second late.
  useEffect(() => {
    if (count === 0) return
    const t = window.setTimeout(ReadableDialog.preload, 1500)
    return () => window.clearTimeout(t)
  }, [count])
  if (count === 0 || !words) return null
  return (
    <>
      <button
        type="button"
        className="td-card td-stat rd-stat"
        onClick={() => setOpen(true)}
        onPointerEnter={ReadableDialog.preload}
        onPointerDown={ReadableDialog.preload}
        onFocus={ReadableDialog.preload}
        aria-haspopup="dialog"
        aria-label={`Đọc được ${count} từ, xem danh sách`}
        data-testid="today-readable"
      >
        <BookOpenText className="td-stat-icon" size={20} aria-hidden="true" />
        <span className="td-stat-n"><b>{count}</b> từ</span>
        <span className="td-sub">Đọc được</span>
      </button>
      {open && (
        <Suspense fallback={null}>
          <ReadableDialog
            characters={characters}
            words={words}
            onClose={() => setOpen(false)}
            onOpenCharacter={(h) => {
              setOpen(false)
              onOpenCharacter(h)
            }}
          />
        </Suspense>
      )}
    </>
  )
}
