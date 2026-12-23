import { useState } from 'react'
import type { Word } from '../core'
import { speakChinese } from '../utils/speech'
import { shortSense } from '../learn-ui/text'
import { TonePinyin } from '../components/TonePinyin'
import './Readable.css'

/** One word as a card to turn over: Han on the front; Hán Việt, pinyin and meaning on the back. Turning it plays it. */
export function ReadableTile({ word, open, onToggle }: { word: Word; open: boolean; onToggle: () => void }) {
  const meaning = shortSense(word.meaningVi)
  // The back is filled on the first turn and stays for the turn back.
  const [seen, setSeen] = useState(open)
  if (open && !seen) setSeen(true)
  const length = Array.from(word.word).length
  const size = length <= 2 ? '' : length === 3 ? ' is-3' : ' is-long'
  return (
    <button
      type="button"
      className={`rd-tile${open ? ' is-open' : ''}`}
      aria-pressed={open}
      aria-label={open ? `${word.word}, ${word.hanViet ?? word.pinyin}: ${meaning}` : `${word.word}, xem Hán Việt và nghĩa`}
      onClick={() => {
        if (!open) speakChinese(word.word, 1, word.pinyin)
        onToggle()
      }}
    >
      <span className="rd-flip" aria-hidden="true">
        <span className="rd-face rd-front">
          <span className={`rd-han${size}`} lang="zh">{word.word}</span>
        </span>
        <span className="rd-face rd-back">
          {seen && (
            <>
              <span className="rd-back-han" lang="zh">{word.word}</span>
              {word.hanViet && <span className="rd-hv">{word.hanViet}</span>}
              <TonePinyin className="rd-py" pinyin={word.pinyin} />
              <span className="rd-mean">{meaning}</span>
            </>
          )}
        </span>
      </span>
    </button>
  )
}
