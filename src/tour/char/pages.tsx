// The four pages of the character sheet: act it out, explain it, whisper the tip, surf its tone.
import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react'
import { useQueryClient } from '@tanstack/react-query'
import { RotateCcw } from 'lucide-react'
import { ApiError, type BundleCharacter } from '../../core'
import { primaryReading } from '../../core/lookup'
import { parseChietTuRoles, type ComponentRole } from '../../lib/chietTuRoles'
import { hasScene } from '../../scenes'
import { pinyinSyllables } from '../../utils/tone'
import { Scene } from '../stage/Scene'
import { originOf, tipsOf, useCharDetail, useSlow } from './detail'
import { HanText } from './HanText'
import { Host, Muc } from './Host'
import { LazyPart } from './LazyPart'

export function ToneText({ pinyin, className = '' }: { pinyin: string; className?: string }) {
  return (
    <span className={`tr-show-sheet-py ${className}`}>
      {pinyinSyllables(pinyin).map((s, i) => (
        <span key={i} data-tone={s.tone}>
          {s.text}
        </span>
      ))}
    </span>
  )
}

export interface PageProps {
  hanzi: string
  hanViet: string
  pinyin: string
  characters: ReadonlyMap<string, BundleCharacter>
  /** Turn to another page. */
  go: (page: 'scene' | 'explain' | 'tip' | 'surf') => void
}

const capital = (s: string) => s.charAt(0).toLocaleUpperCase('vi') + s.slice(1)

export function ScenePage({ hanzi, hanViet }: PageProps) {
  const [run, setRun] = useState(0)
  const acted = hasScene(hanzi)
  return (
    <div className="tr-show-sheet-theatre">
      <div className="tr-show-sheet-arch">
        {acted ? (
          <Scene key={run} hanzi={hanzi} hold="end" />
        ) : (
          <b className="tr-show-sheet-noact" lang="zh-Hans">{hanzi}</b>
        )}
      </div>
      <Host act="wave">
        <p>{acted ? <>Xem mình diễn chữ <b>{capital(hanViet) || hanzi}</b> nè!</> : 'Chữ này mình chưa có buổi diễn.'}</p>
        {acted && (
          <button type="button" className="tr-show-sheet-btn" onClick={() => setRun((n) => n + 1)}>
            <RotateCcw size={18} aria-hidden="true" />
            Xem lại
          </button>
        )}
      </Host>
    </div>
  )
}

/** Offline, the dictionary answers from its short built-in copy: a gap in it is not a gap in the book. */
const shortCopy = (missing: boolean) => missing && !navigator.onLine

/** What Mực says while the dictionary has not answered in full. */
function Waiting({ hanzi, query }: { hanzi: string; query: ReturnType<typeof useCharDetail> }) {
  const client = useQueryClient()
  const loading = query.isFetching || query.isPending
  const slow = useSlow(loading)
  const offline = !navigator.onLine
  // Answered, but from the short copy: nothing more to wait for.
  const short = !loading && !query.isError && !!query.data
  const retry = async () => {
    // A request still hanging would be handed back again: drop it first.
    await client.cancelQueries({ queryKey: ['detail', hanzi] })
    void query.refetch()
  }
  let line: string
  if (!loading) {
    line = short
      ? 'Mất mạng nên mình chỉ có sổ rút gọn. Có mạng rồi thử lại nhé.'
      : offline
        ? 'Mất mạng rồi, mình chưa mở được sổ. Có mạng thì thử lại nhé.'
      : query.error instanceof ApiError && query.error.status === 404
        ? 'Sổ của mình chưa có ghi chép cho chữ này.'
        : query.isError
          ? 'Mình chưa lấy được sổ. Thử lại giúp mình nhé.'
          : 'Sổ của mình chưa có ghi chép cho chữ này.'
  } else line = slow ? 'Mạng hơi chậm, đợi mình tí nhé…' : 'Đợi tí, mình đang lật sổ…'
  return (
    <Host mood={loading ? 'idle' : 'oops'} act={loading ? 'nod' : 'oops'} beat={`${loading}-${slow}`}>
      <p role="status">{line}</p>
      {loading && (
        <span className="tr-show-sheet-dots" aria-hidden="true">
          <i />
          <i />
          <i />
        </span>
      )}
      {(!loading || slow) && (
        <button type="button" className="tr-show-sheet-btn" onClick={() => void retry()}>
          <RotateCcw size={18} aria-hidden="true" />
          Thử lại
        </button>
      )}
    </Host>
  )
}

/** Marks a scrolling page that goes on below what is seen. */
function useMore() {
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => {
    const el = box.current!
    const check = () => el.toggleAttribute('data-more', el.scrollHeight - el.scrollTop - el.clientHeight > 4)
    const sizes = new ResizeObserver(check)
    const watch = () => {
      for (const child of el.children) sizes.observe(child)
      check()
    }
    sizes.observe(el)
    // The story arrives later than the page.
    const added = new MutationObserver(watch)
    added.observe(el, { childList: true })
    el.addEventListener('scroll', check, { passive: true })
    watch()
    return () => {
      sizes.disconnect()
      added.disconnect()
      el.removeEventListener('scroll', check)
    }
  }, [])
  return box
}

const ROLE: Record<ComponentRole, string> = { semantic: 'gợi nghĩa', phonetic: 'gợi âm' }

export function ExplainPage({ hanzi, hanViet, characters, go }: PageProps) {
  const query = useCharDetail(hanzi)
  const [run, setRun] = useState(0)
  const detail = query.data
  const parts = detail?.parts ?? []
  const radical = detail?.radical ?? null
  const origin = originOf(detail)
  const roles = useMemo(
    () => (detail && detail.character.chietTuType !== 'mnemonic' ? parseChietTuRoles(detail.character.chietTu, (detail.parts ?? []).map((p) => p.part)) : new Map<string, ComponentRole>()),
    [detail],
  )
  const order = parts.map((p) => p.part)
  const n = parts.length
  const scroller = useMore()

  return (
    <div className="tr-show-sheet-class" ref={scroller}>
      <div className="tr-show-sheet-board" key={`${run}-${!!detail}`} style={{ '--n': n } as CSSProperties} data-parts={n}>
        {n > 0 ? (
          <>
            <div className="tr-show-sheet-split">
              <b className="tr-show-sheet-whole" lang="zh-Hans" aria-hidden="true">{hanzi}</b>
              <ul className="tr-show-sheet-pieces" aria-label={`Các mảnh của chữ ${hanzi}`}>
                {parts.map((p, i) => {
                  const role = roles.get(p.part)
                  const other = characters.get(p.part)
                  const pinyin = p.pinyin ?? (other && primaryReading(other)?.pinyin)
                  // Where the card sits, counted from the middle of its row: it flies out from there.
                  const perRow = n > 3 ? 3 : n
                  const row = Math.floor(i / perRow)
                  const inRow = Math.min(perRow, n - row * perRow)
                  return (
                    <li key={i} data-c={order.indexOf(p.part) % 4} style={{ '--i': i, '--from': (inRow - 1) / 2 - (i % perRow) } as CSSProperties}>
                      <b lang="zh-Hans">{p.part}</b>
                      {p.hanViet && <strong>{p.hanViet}</strong>}
                      {pinyin && <ToneText pinyin={pinyin} />}
                      {p.meaningVi && <span>{p.meaningVi}</span>}
                      {role ? <em data-role={role}>{ROLE[role]}</em> : p.kind === 'radical' ? <em>bộ thủ</em> : null}
                    </li>
                  )
                })}
              </ul>
            </div>
            <div className="tr-show-sheet-sum" role="img" aria-label={`${order.join(' cộng ')} thành ${hanzi}`}>
              {parts.map((p, i) => (
                <span key={i} style={{ '--i': i } as CSSProperties}>
                  {i > 0 && <i>+</i>}
                  <b data-c={order.indexOf(p.part) % 4} lang="zh-Hans">{p.part}</b>
                </span>
              ))}
              <i className="tr-show-sheet-eq">=</i>
              <strong lang="zh-Hans">{hanzi}</strong>
            </div>
            <button type="button" className="tr-show-sheet-chalkbtn" onClick={() => setRun((r) => r + 1)} aria-label="Tách lại">
              <RotateCcw size={16} aria-hidden="true" />
              Tách lại
            </button>
          </>
        ) : (
          <div className="tr-show-sheet-solo">
            <strong lang="zh-Hans">{hanzi}</strong>
            {detail && <p>Một khối liền, không tách được.</p>}
            {detail && radical && (
              <p className="tr-show-sheet-rad">
                {radical.part === hanzi ? (
                  'Bản thân nó là một bộ thủ.'
                ) : (
                  <>
                    Thuộc bộ <b lang="zh-Hans">{radical.part}</b>
                    {radical.hanViet && ` (${radical.hanViet}${radical.meaningVi ? `, ${radical.meaningVi}` : ''})`}
                  </>
                )}
              </p>
            )}
          </div>
        )}
      </div>

      {!detail || shortCopy(!origin) ? (
        <Waiting hanzi={hanzi} query={query} />
      ) : origin ? (
        <Host act="nod" beat={run}>
          <p className="tr-show-sheet-lead">{capital(hanViet) || hanzi} từ đâu ra? Nghe mình kể:</p>
          <p className="tr-show-sheet-text"><HanText text={origin} order={order} /></p>
        </Host>
      ) : (
        <Host mood="calm">
          <p>Chuyện gốc của chữ này mình chưa có.</p>
          {tipsOf(detail).length > 0 && (
            <button type="button" className="tr-show-sheet-btn" onClick={() => go('tip')}>
              Xem mẹo của mình
            </button>
          )}
        </Host>
      )}
    </div>
  )
}

export function TipPage({ hanzi, go }: PageProps) {
  const query = useCharDetail(hanzi)
  const detail = query.data
  const tips = tipsOf(detail)
  const order = detail?.parts?.map((p) => p.part) ?? []
  return (
    <div className="tr-show-sheet-night">
      <div className="tr-show-sheet-stars" aria-hidden="true">
        {Array.from({ length: 14 }, (_, i) => (
          <i key={i} style={{ '--x': `${(i * 37 + 7) % 100}%`, '--y': `${(i * 53 + 5) % 100}%`, '--d': `${(i % 5) * 0.45}s` } as CSSProperties} />
        ))}
      </div>
      {!detail || shortCopy(!tips.length) ? (
        <Waiting hanzi={hanzi} query={query} />
      ) : (
        <div className="tr-show-sheet-whisper">
          <div className="tr-show-sheet-bubble" data-empty={tips.length === 0 || undefined}>
            {tips.length ? (
              <>
                <p className="tr-show-sheet-psst">Psst… ghé tai mình mách nè!</p>
                {tips.map((t, i) => (
                  <p key={i} className="tr-show-sheet-tip" data-long={t.length > 90 || undefined}><HanText text={t} order={order} /></p>
                ))}
              </>
            ) : (
              <>
                <p className="tr-show-sheet-psst">Thú thật nhé…</p>
                <p className="tr-show-sheet-tip">Chữ này mình chưa có mẹo. Xem mình diễn nó là nhớ liền!</p>
                <button type="button" className="tr-show-sheet-btn" onClick={() => go('scene')}>
                  Xem Tượng hình
                </button>
              </>
            )}
          </div>
          <div className="tr-show-sheet-leaner">
            <span className="tr-show-sheet-waves" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="tr-show-sheet-lean">
              <Muc size={112} mood={tips.length ? 'happy' : 'oops'} act={tips.length ? 'hop' : 'oops'} />
            </span>
          </div>
        </div>
      )}
    </div>
  )
}

// Its own chunk: the sea and the listening come only when this page is turned to.
const loadSurf = () => import('../surf/Surf').then((m) => m.Surf)

function SurfWait() {
  return (
    <div className="tr-show-sheet-surfwait" role="status">
      <Muc size={96} act="hop" />
      <p>Sóng đang dâng, đợi mình tí nhé…</p>
    </div>
  )
}

export function SurfPage({ hanzi, pinyin }: PageProps) {
  return (
    <div className="tr-show-sheet-sea">
      {pinyin ? (
        <LazyPart
          load={loadSurf}
          props={{ hanzi, pinyin }}
          wait={<SurfWait />}
          failed={(retry) => (
            <div className="tr-show-sheet-surfwait" role="alert">
              <Muc size={96} mood="oops" act="oops" />
              <p>Mình chưa ra được tới biển. Kiểm tra mạng rồi thử lại, hoặc tải lại trang nhé.</p>
              <button type="button" className="tr-show-sheet-btn" onClick={retry}>
                <RotateCcw size={18} aria-hidden="true" />
                Thử lại
              </button>
            </div>
          )}
        />
      ) : (
        <p className="tr-show-sheet-surfwait">Chữ này mình chưa có cách đọc để lướt.</p>
      )}
    </div>
  )
}
