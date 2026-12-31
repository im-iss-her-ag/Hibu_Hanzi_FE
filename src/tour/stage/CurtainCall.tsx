// The curtain call: the cast bows, the words that can now be read, and the way back to the land.
import { useEffect } from 'react'
import { sfx } from '../../motion/sfx'
import type { Word } from '../../core'
import type { CurtainStep, LessonRun } from '../course/run-types'
import { CastArt } from '../cast/Cast'
import { Curtain } from './Backdrop'
import { Han, Ticket, capital, say } from './parts'

const PETALS = ['#ffc53d', '#f06a8f', '#fff3d6', '#5fc2b0', '#e5493c']

export interface CurtainCallProps {
  step: CurtainStep
  run: LessonRun
  title: string
  words: readonly Word[]
  onDone: () => void
}

export function CurtainCall({ step, run, title, words, onDone }: CurtainCallProps) {
  useEffect(() => {
    const t = setTimeout(sfx.finish, 700)
    return () => clearTimeout(t)
  }, [])
  const built = step.words.map((w) => words.find((x) => x.word === w)).filter((w): w is Word => !!w)
  return (
    <div className="tr-show-call">
      <div className="tr-show-call-scroll">
        <header>
          <h2>Hạ màn!</h2>
          <p>{run.replay ? `Diễn lại: ${title}` : title}</p>
        </header>
        <ul className="tr-show-cast">
          {run.chars.map((c, i) => {
            const card = run.card(c)
            return (
              <li key={c} style={{ '--i': i } as React.CSSProperties}>
                <button type="button" onClick={() => say(c, card.pinyin)} aria-label={`${c}, ${card.hanViet}, ${card.meaning}`}>
                  <span className="tr-show-bow">
                    <CastArt char={c} />
                  </span>
                  <span className="tr-show-plate">
                    <Han>{c}</Han>
                    <span>
                      <b>{card.hanViet}</b>
                      <small>{card.meaning}</small>
                    </span>
                  </span>
                </button>
              </li>
            )
          })}
        </ul>
        {built.length > 0 && (
          <section className="tr-show-new">
            <h3>{run.replay ? 'Từ trong bài' : 'Giờ đọc được thêm'}</h3>
            <ul>
              {built.map((w, i) => (
                <li key={w.word} style={{ '--i': i } as React.CSSProperties}>
                  <button type="button" onClick={() => say(w.word)}>
                    <Han>{w.word}</Han>
                    <span>
                      <b>{capital(w.hanViet ?? '')}</b>
                      <small>{w.meaningVi.replace(/[(（][^()（）]*[)）]/g, '').split(/[;；]/)[0].trim()}</small>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>
      <footer>
        <Ticket onClick={onDone}>Về vùng đất</Ticket>
      </footer>
      <div className="tr-show-petals" aria-hidden="true">
        {Array.from({ length: 16 }, (_, i) => (
          <i key={i} style={{ '--x': `${(i * 41 + 3) % 100}%`, '--c': `${8 + (i % 4) * 3}px`, '--m': PETALS[i % 5], '--g': `${5 + (i % 5) * 0.9}s`, '--t': `${((i * 0.43) % 4).toFixed(2)}s` } as React.CSSProperties} />
        ))}
      </div>
      <div className="tr-show-drapes" aria-hidden="true">
        <svg viewBox="0 0 100 600" preserveAspectRatio="none">
          <rect width="60" height="600" className="tr-show-velvet" />
          <Curtain />
        </svg>
        <svg viewBox="0 0 100 600" preserveAspectRatio="none">
          <rect width="60" height="600" className="tr-show-velvet" />
          <Curtain />
        </svg>
      </div>
    </div>
  )
}
