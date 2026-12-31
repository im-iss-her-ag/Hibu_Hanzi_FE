// Small pieces every step of the show uses.
import { pinyinSyllables } from '../../utils/tone'
import { speakChinese } from '../../utils/speech'
import { getPlayPrefs } from '../../motion/prefs'

/** Reads aloud unless the sound is off. */
export function say(text: string, pinyin?: string) {
  if (getPlayPrefs().sound) speakChinese(text, 1, pinyin)
}

export const capital = (s: string) => s.charAt(0).toLocaleUpperCase('vi') + s.slice(1)

export function Han({ children, className = '' }: { children: string; className?: string }) {
  return (
    <span className={`tr-show-han ${className}`} lang="zh-Hans">
      {children}
    </span>
  )
}

/** Hán Việt dropping in letter by letter. */
export function HanViet({ text }: { text: string }) {
  let k = 0
  return (
    <div className="tr-show-hv" aria-label={text}>
      {text.split(' ').map((word, w) => (
        <b key={w} aria-hidden="true">
          {[...word.toLocaleUpperCase('vi')].map((letter) => (
            <i key={k} style={{ '--k': k++ } as React.CSSProperties}>
              {letter}
            </i>
          ))}
        </b>
      ))}
    </div>
  )
}

/** Pinyin with tone colours; a tap says it (even with the sound switched off: it was asked for). */
export function PinyinChip({ text, pinyin }: { text: string; pinyin: string }) {
  if (!pinyin) return null
  return (
    <button type="button" className="tr-show-py" onClick={() => speakChinese(text, 1, pinyin)} aria-label={`Nghe: ${pinyin}`}>
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 9H8L13 5V19L8 15H4ZM15.5 8.5Q19 12 15.5 15.5L14 14Q16 12 14 10Z" fill="currentColor" />
      </svg>
      {pinyinSyllables(pinyin).map((s, i) => (
        <span key={i} className={`tr-show-t${s.tone}`}>
          {s.text}
        </span>
      ))}
    </button>
  )
}

export function Ticket({ children, onClick, small }: { children: React.ReactNode; onClick: () => void; small?: boolean }) {
  return (
    <button type="button" className={`tr-ticket ${small ? 'tr-show-ticket-small' : ''}`} onClick={onClick} data-primary>
      {children}
    </button>
  )
}
