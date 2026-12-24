import { Fragment, useEffect, useRef, type ReactNode } from 'react'
import { Volume2 } from 'lucide-react'
import { useWordExamples } from '../lib/wordExamples'
import { tellWhenRead } from '../mascot/bus'
import { speakChinese } from '../utils/speech'

const HAN_RUN = /([㐀-鿿豈-﫿]+)/

// Han runs inside the Vietnamese usage note are set in the Han face.
function Prose({ text }: { text: string }) {
  return (
    <>
      {text.split(HAN_RUN).map((chunk, i) =>
        i % 2 === 1 ? <span key={i} className="anat-han" lang="zh">{chunk}</span> : <Fragment key={i}>{chunk}</Fragment>,
      )}
    </>
  )
}

// Marks every occurrence of `word` in `zh`. If the word never appears whole (a separable verb such as
// 帮忙 → 帮我一个忙), marks its characters in order instead.
export function highlightWord(zh: string, word: string): ReactNode[] {
  const chars = Array.from(zh)
  const marked = new Array<boolean>(chars.length).fill(false)
  const target = Array.from(word)
  let found = false
  for (let i = 0; target.length && i + target.length <= chars.length; i++) {
    if (target.every((c, k) => chars[i + k] === c)) {
      for (let k = 0; k < target.length; k++) marked[i + k] = true
      found = true
      i += target.length - 1
    }
  }
  if (!found) {
    let t = 0
    for (let i = 0; i < chars.length && t < target.length; i++) if (chars[i] === target[t]) { marked[i] = true; t++ }
  }
  const out: ReactNode[] = []
  let run = ''
  let runMarked = false
  const flush = () => {
    if (!run) return
    out.push(runMarked ? <mark key={out.length} className="wx-hl">{run}</mark> : <Fragment key={out.length}>{run}</Fragment>)
    run = ''
  }
  chars.forEach((c, i) => {
    if (marked[i] !== runMarked) { flush(); runMarked = marked[i] }
    run += c
  })
  flush()
  return out
}

const stop = (e: { stopPropagation: () => void }) => e.stopPropagation()

export function WordExamples({ word, enabled = true, siblings, id, className }: { word: string; enabled?: boolean; siblings?: readonly string[]; id?: string; className?: string }) {
  const { status, data, retry } = useWordExamples(word, enabled, siblings)
  const list = useRef<HTMLUListElement>(null)
  const n = data?.examples.length ?? 0
  useEffect(() => tellWhenRead(list.current, { type: 'did', what: 'read', at: word, n }), [word, n, status])
  const empty = status === 'ready' && !data?.usage && !data?.examples.length

  return (
    <div className={className ? `wx ${className}` : 'wx'} id={id} onClick={stop} onKeyDown={stop}>
      <div aria-live="polite" className="wx-status">
        {status === 'loading' && <span className="wx-muted">Đang tải ví dụ…</span>}
        {status === 'error' && (
          <span className="wx-muted">
            Không tải được ví dụ.{' '}
            <button type="button" className="wx-retry" onClick={retry}>Thử lại</button>
          </span>
        )}
        {empty && <span className="wx-muted">Chưa có câu ví dụ</span>}
      </div>
      {status === 'ready' && data && (
        <>
          {data.usage && <p className="wx-usage"><Prose text={data.usage} /></p>}
          {data.examples.length > 0 && (
            <ul ref={list} className="wx-list">
              {data.examples.map((ex, i) => (
                <li key={i} className="wx-ex">
                  <span className="wx-text">
                    <span className="wx-zh" lang="zh">{highlightWord(ex.zh, word)}</span>
                    <span className="wx-py">{ex.pinyin}</span>
                    <span className="wx-vi">{ex.vi}</span>
                  </span>
                  <button type="button" className="wx-speak" onClick={() => speakChinese(ex.zh)} aria-label={`Nghe câu: ${ex.zh}`} title="Nghe câu">
                    <Volume2 size={15} aria-hidden="true" />
                  </button>
                </li>
              ))}
            </ul>
          )}
        </>
      )}
    </div>
  )
}
