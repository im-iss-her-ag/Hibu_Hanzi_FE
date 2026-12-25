// Who this is: the character it was born from, how it is read, what it means, what it is up to.
import { useEffect, useRef, type ReactNode } from 'react'
import { Volume2, X } from 'lucide-react'
import { TonePinyin } from '../components/TonePinyin'
import { speakChinese } from '../utils/speech'
import { SealMark } from './write/Stamp'

export interface CardProps {
  hanzi: string
  pinyin: string
  hanViet: string
  means: string
  /** Its name and what it is doing; nothing for a word of the landscape. */
  name?: string
  does?: string
  /** Said of it in whole sentences, instead of `does`. */
  about?: string
  /** Whose seal to show beside the name. */
  seal?: number
  onClose: () => void
  children?: ReactNode
}

export function Card({ hanzi, pinyin, hanViet, means, name, does, about, seal, onClose, children }: CardProps) {
  const el = useRef<HTMLElement>(null)
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return
      e.preventDefault()
      onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  // Opened with the keyboard: go to it, and back to whoever it was about when it closes.
  useEffect(() => {
    const from = document.activeElement
    const card = el.current!
    if (!(from instanceof HTMLElement) || !from.matches('button:focus-visible')) return
    card.focus({ preventScroll: true })
    return () => {
      if (from.isConnected && (card.contains(document.activeElement) || document.activeElement === document.body)) from.focus({ preventScroll: true })
    }
  }, [])
  return (
    <section ref={el} tabIndex={-1} className="wd-card" aria-label={name ?? hanzi} key={hanzi}>
      <button type="button" className="wd-han" onClick={() => speakChinese(hanzi, 1, pinyin)} aria-label={`Nghe ${hanzi}`} data-n={Array.from(hanzi).length}>
        <span lang="zh">{hanzi}</span>
        <Volume2 size={16} aria-hidden="true" />
      </button>
      <div className="wd-text">
        <p className="wd-read"><TonePinyin pinyin={pinyin} /> <b>{hanViet}</b></p>
        <p className="wd-means">{means}</p>
        {name && <p className="wd-who"><b>{name}</b>{seal ? <> <SealMark id={seal} /></> : null}{does && <> {does}</>}</p>}
      </div>
      {about && <p className="wd-who wd-about">{about}</p>}
      {children && <div className="wd-acts">{children}</div>}
      <button type="button" className="wd-x" onClick={onClose} aria-label="Đóng"><X size={18} /></button>
    </section>
  )
}
