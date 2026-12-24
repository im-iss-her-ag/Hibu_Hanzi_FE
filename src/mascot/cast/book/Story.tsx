// Mực Mất Chữ and the side stories: the acts with the clues found so far, the shelf of tales, and the stage they are
// played on (Play.tsx). Its own chunk; each tale is another.
import { useCallback, useEffect, useState } from 'react'
import type { BundleCharacter } from '../../../core'
import { useDeeds } from '../deeds'
import { useCast } from '../duty'
import { REALMS, ROSTER } from '../roster'
import { ACTS, nextAct } from './acts'
import { Chevron } from './chevron'
import { Play } from './Play'
import { STORY, type Tale } from './story'
import type { Writer } from './Summon'
import { canRead, TALES } from './tales'
import './story.css'

const files = import.meta.glob<{ TALE: Tale }>('./tale/t*.ts')
const tale = (realm: number): Promise<Tale | null> => files[`./tale/t${realm}.ts`]?.().then((m) => m.TALE, () => null) ?? Promise.resolve(null)

const NTH = ['nhất', 'hai', 'ba', 'tư', 'năm', 'sáu', 'bảy', 'tám', 'chín', 'mười']

interface StoryProps {
  characters: readonly BundleCharacter[]
  writer: Writer
  onStudy?: (hanzi: string) => void
  onRead: (act: number) => void
  onTale: (realm: number) => void
  /** What is being played, for the title of the book; null = back on the list. */
  onTitle: (title: string | null) => void
}

export default function Story({ characters, writer, onStudy, onRead, onTale, onTitle }: StoryProps) {
  const { story: read, tales } = useDeeds()
  const { met } = useCast()
  const next = nextAct(met, read)
  const [on, setOn] = useState<{ act: number } | { tale: number } | null>(null)
  const close = useCallback(() => setOn(null), [])
  const title = on ? ('act' in on ? `Hồi ${on.act}: ${ACTS[on.act - 1]}` : TALES[on.tale - 1][1]) : null
  useEffect(() => {
    onTitle(title)
    return () => onTitle(null)
  }, [title, onTitle])

  if (on && 'act' in on) {
    const { act } = on
    const { han, clue, beats } = STORY[act - 1]
    const first = Array.from(han)[0]
    const more = nextAct(met, Math.max(read, act)) === act + 1
    return (
      <Play
        key={act}
        place={act}
        beats={beats}
        characters={characters}
        writer={writer}
        end={{ han, head: act === ACTS.length ? 'Lời giải' : `Manh mối thứ ${NTH[act - 1]}`, text: clue }}
        onDone={() => onRead(act)}
        onClose={close}
      >
        {onStudy && <button type="button" className="pm-btn" onClick={() => onStudy(first)}>Mở chữ <span lang="zh">{first}</span></button>}
        {more && <button type="button" className="pm-btn pm-btn-primary" autoFocus onClick={() => setOn({ act: act + 1 })}>Hồi {act + 1}</button>}
      </Play>
    )
  }
  if (on) return <Told key={on.tale} realm={on.tale} characters={characters} writer={writer} onRead={() => onTale(on.tale)} onClose={close} />

  return (
    <>
      <div className="pm-body cast-acts">
        <p className="cast-lead">{read < ACTS.length ? 'Con mực nào trong họ cũng biết mình sinh ra từ chữ nào. Trừ một con.' : 'Trang trắng giữa sổ đã có chữ. Nét đầu tiên hơi run.'}</p>
        <ol>
          {ACTS.map((title, i) => {
            const n = i + 1
            const open = n <= read || n === next
            const at = REALMS[i] ?? 'Hồi cuối'
            return (
              <li key={title} data-read={n <= read || undefined} data-next={n === next || undefined}>
                <button type="button" disabled={!open} onClick={() => setOn({ act: n })}>
                  <span className="cast-act-n" aria-hidden="true">{n}</span>
                  <span className="cast-me-text">
                    <b><span className="sr-only">Hồi {n}: </span>{open ? title : at}</b>
                    {n <= read + 1 && (
                      <span className="cast-sub">{n <= read ? STORY[i].clue : n === next ? 'Chưa đọc' : `Gặp một người ở vực ${at} để đọc tiếp`}</span>
                    )}
                  </span>
                  {open && <Chevron size={18} />}
                </button>
              </li>
            )
          })}
        </ol>

        <h3 className="cast-shelf">Ngoại truyện</h3>
        <p className="cast-sub">Chuyện riêng của người trong họ, có vài câu tiếng Trung để đọc thử.</p>
        <ol>
          {TALES.map(([who, title], i) => {
            const open = canRead(i + 1, met)
            // Whoever has not been found yet keeps their character to themselves.
            const wait = who.filter((id) => !met[id]).map((id) => (ROSTER[id - 1].tier === 'tieu' ? 'một người chưa lộ mặt' : ROSTER[id - 1].hanzi))
            return (
              <li key={title} data-read={tales.includes(i + 1) || undefined}>
                <button type="button" disabled={!open} onClick={() => setOn({ tale: i + 1 })}>
                  <span className="cast-act-n" lang="zh" aria-hidden="true">{open ? ROSTER[who[0] - 1].hanzi[0] : '·'}</span>
                  <span className="cast-me-text">
                    <b>{open ? title : REALMS[i]}</b>
                    <span className="cast-sub">{open ? who.map((id) => ROSTER[id - 1].name).join(' và ') : `Gặp ${wait.join(' và ')} để đọc`}</span>
                  </span>
                  {open && <Chevron size={18} />}
                </button>
              </li>
            )
          })}
        </ol>
      </div>
      {next && (
        <div className="pm-foot">
          <button type="button" className="pm-btn pm-btn-primary" onClick={() => setOn({ act: next })} autoFocus>Đọc hồi {next}</button>
        </div>
      )}
    </>
  )
}

/** A side story, fetched when it is opened. */
function Told({ realm, characters, writer, onRead, onClose }: Pick<StoryProps, 'characters' | 'writer'> & { realm: number; onRead: () => void; onClose: () => void }) {
  const [told, setTold] = useState<Tale | null | undefined>(undefined)
  const [tries, setTries] = useState(0)
  useEffect(() => {
    let alive = true
    void tale(realm).then((t) => alive && setTold(t))
    return () => {
      alive = false
    }
  }, [realm, tries])
  const [who, title, place = realm] = TALES[realm - 1]
  if (told) return <Play place={place} beats={told.beats} characters={characters} writer={writer} end={{ pair: who, head: title, text: told.end }} onDone={onRead} onClose={onClose} />
  return (
    <>
      <div className="pm-body cast-acts" aria-busy={told === undefined}>{told === null && <p className="cast-lead">Chưa tải được chuyện này. Kiểm tra mạng rồi thử lại nhé.</p>}</div>
      <div className="pm-foot">
        <button type="button" className="pm-btn pm-foot-start" onClick={onClose}>Các hồi</button>
        {told === null && <button type="button" className="pm-btn pm-btn-primary" onClick={() => { setTold(undefined); setTries((n) => n + 1) }}>Thử lại</button>}
      </div>
    </>
  )
}
