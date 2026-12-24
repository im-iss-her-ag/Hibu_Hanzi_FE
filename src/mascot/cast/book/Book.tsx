// Sổ Họ Mực: the family register. Everybody the learner has met stands on the page; whoever is waiting is still a
// character with a drop trembling from it; the others are faint ink. Its own chunk, loaded when first opened.
import { useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent } from 'react'
import { X } from 'lucide-react'
import type { BundleCharacter, Word } from '../../../core'
import { primaryReading, readingInWord } from '../../../core/lookup'
import { TonePinyin } from '../../../components/TonePinyin'
import { prefersReducedMotion, useSwipe } from '../../../hooks/useSwipe'
import { useOverlayLayer } from '../../../hooks/useOverlayHistory'
import { useLearnData } from '../../../learn/srs'
import { sfx } from '../../../motion/sfx'
import { haptic } from '../../../utils/haptic'
import { useModalDialog } from '../../../utils/useModalA11y'
import { LivingMuc } from '../../soul/rig'
import { BOND_DAYS, bondOf, setOnDuty, useCast, type Bond } from '../duty'
import { person, type Person } from '../people'
import { READY, REALMS, ROSTER } from '../roster'
import { realmOf, type Tier } from '../types'
import { PEOPLE, unlocks, type Unlock } from '../unlock'
import { ABOUT } from './about'
import { Chevron } from './chevron'
import { closeBook, useBook } from './open'
import { Summon, type Writer } from './Summon'
import './book.css'

const BOND_NAME: Record<Bond, string> = { la: 'Lạ', quen: 'Quen', than: 'Thân', triky: 'Tri kỷ' }
/** The five shades of ink (墨分五色), palest first. */
const SHADE: Record<Tier, [han: string, name: string, means: string]> = {
  thanh: ['清', 'Thanh', 'trong'], dam: ['淡', 'Đạm', 'nhạt'], trong: ['重', 'Trọng', 'nặng'], nong: ['浓', 'Nồng', 'đậm'], tieu: ['焦', 'Tiêu', 'cháy'],
}
/** Said when Mực is tapped here: still changing the subject. */
const MUC_LINES = ['Chữ của mình á? Ờ… hôm nay trời đẹp nhỉ.', 'Cả họ đông đủ rồi, còn mình thì đứng dẫn đường.', 'Đọc sổ thì đọc, đừng dò chữ của mình.']
const POSE_MS = 2400

type View = { kind: 'list' } | { kind: 'page' | 'summon'; id: number }

export interface BookProps {
  characters: readonly BundleCharacter[]
  words: readonly Word[]
  /** Missing while a lesson or a review lies underneath: the character cannot be opened over it. */
  onOpenCharacter?: (hanzi: string) => void
  writer: Writer
}

function readingOf(hanzi: string, characters: readonly BundleCharacter[], words: readonly Word[]) {
  const word = words.find((w) => w.word === hanzi)
  const each = Array.from(hanzi).map((h, i) => {
    const c = characters.find((x) => x.hanzi === h)
    if (!c) return null
    return word ? readingInWord(c, word, i) : primaryReading(c)
  })
  return {
    pinyin: word?.pinyin ?? each.map((r) => r?.pinyin ?? '').join(' ').trim(),
    hanViet: (word?.hanViet ?? each.map((r) => r?.hanViet ?? '').join(' ').trim()).toLocaleUpperCase('vi'),
  }
}

export function Book({ characters, words, onOpenCharacter, writer }: BookProps) {
  const learn = useLearnData()
  const cast = useCast()
  const all = useMemo(() => unlocks(learn, cast, PEOPLE), [learn, cast])

  // What it was opened with; null again while the closing animation still shows it.
  const now = useBook()
  const showing = now !== null

  /** Where a request for somebody leads. */
  const viewOf = (id: number | null): View => {
    if (id === 0) return { kind: 'page', id }
    const u = all.find((x) => x.id === id)
    return u && u.state !== 'locked' ? { kind: u.state === 'met' ? 'page' : 'summon', id: u.id } : { kind: 'list' }
  }
  const [view, setView] = useState<View>(() => viewOf(now?.id ?? null))
  /** A page opened from the list goes back to it; one opened from outside closes the book. */
  const [fromList, setFromList] = useState(() => view.kind === 'list')
  const last = useRef<number | null>(null)
  const listTop = useRef(0)
  const body = useRef<HTMLDivElement>(null)

  const open = useCallback((id: number) => {
    listTop.current = body.current?.scrollTop ?? 0
    last.current = id
    setFromList(true)
    setView(viewOf(id))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all])
  const back = useCallback(() => setView({ kind: 'list' }), [])
  const nested = view.kind !== 'list' && fromList
  // One history entry for the book, one for a page in it. Both go in the same step, also while the closing
  // animation still shows the page.
  useOverlayLayer('book', showing, closeBook)
  useOverlayLayer('book-page', nested && showing, back)
  // The book gives its entries back first; otherwise closing it would take the character away again.
  const study = onOpenCharacter && ((hanzi: string) => {
    const go = () => {
      window.removeEventListener('popstate', go)
      window.clearTimeout(late)
      window.setTimeout(() => onOpenCharacter(hanzi))
    }
    const late = window.setTimeout(go, 500)
    window.addEventListener('popstate', go)
    closeBook()
  })
  const escape = () => (nested ? back() : closeBook())
  const { ref, dialogProps, titleId } = useModalDialog<HTMLDivElement>(escape)

  // Back on the list: where you were, on whom you were.
  useEffect(() => {
    if (view.kind !== 'list' || last.current === null) return
    if (body.current) body.current.scrollTop = listTop.current
    ref.current?.querySelector<HTMLElement>(`[data-id="${last.current}"]`)?.focus({ preventScroll: true })
  }, [view.kind, ref])

  // Those who have been met can be leafed through.
  const met = useMemo(() => [0, ...all.filter((u) => u.state === 'met').map((u) => u.id)], [all])
  const turn = useCallback((by: 1 | -1) => {
    setView((v) => {
      if (v.kind !== 'page') return v
      const i = met.indexOf(v.id)
      last.current = met[(i + by + met.length) % met.length]
      return { kind: 'page', id: last.current }
    })
  }, [met])
  const onKeyDown = (e: KeyboardEvent) => {
    if (view.kind !== 'page' || met.length < 2 || e.ctrlKey || e.metaKey || e.altKey) return
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return
    e.preventDefault()
    turn(e.key === 'ArrowRight' ? 1 : -1)
  }

  // Drawings of those on the page.
  const [drawn, setDrawn] = useState<Record<number, Person>>({})
  useEffect(() => {
    let alive = true
    for (const id of met.slice(1)) {
      void person(id).then((p) => p && alive && setDrawn((d) => (d[id] ? d : { ...d, [id]: p })))
    }
    return () => {
      alive = false
    }
  }, [met])

  const title = view.kind === 'list' ? 'Sổ Họ Mực' : view.kind === 'summon' ? 'Gọi bằng chữ' : view.id ? REALMS[realmOf(view.id) - 1] : 'Người dẫn đường'
  const current = view.kind === 'list' ? null : view.id

  return (
    <div className="pm-backdrop cast-backdrop">
      <div ref={ref} {...dialogProps} className="pm-dialog pm-lg cast-book" data-view={view.kind} onKeyDown={onKeyDown}>
        <div className="pm-header">
          {nested && (
            <button type="button" className="pm-icon-btn cast-back" onClick={back} aria-label="Về sổ" title="Về sổ (Esc)">
              <Chevron back />
            </button>
          )}
          <h2 id={titleId} className="pm-title">{title}</h2>
          <div className="pm-header-actions">
            <button type="button" className="pm-icon-btn pm-close" onClick={closeBook} aria-label="Đóng" title={nested ? 'Đóng' : 'Đóng (Esc)'}>
              <X size={18} />
            </button>
          </div>
        </div>

        {view.kind === 'list' && (
          <List bodyRef={body} all={all} drawn={drawn} onDuty={cast.on} onOpen={open} onStudy={study} />
        )}
        {view.kind === 'page' && (
          <Page
            key={view.id}
            id={view.id}
            who={drawn[view.id]}
            reading={view.id ? readingOf(ROSTER[view.id - 1].hanzi, characters, words) : readingOf('墨', characters, words)}
            days={cast.days[view.id] ?? 0}
            onDuty={cast.on === view.id}
            onStudy={study}
            onTurn={met.length > 1 ? turn : undefined}
          />
        )}
        {view.kind === 'summon' && current !== null && (
          <Summon
            key={current}
            writer={writer}
            persona={ROSTER[current - 1]}
            reading={readingOf(ROSTER[current - 1].hanzi, characters, words)}
            onSeated={() => {
              last.current = current
              setView({ kind: 'page', id: current })
            }}
            onLater={escape}
          />
        )}
      </div>
    </div>
  )
}

function List({ bodyRef, all, drawn, onDuty, onOpen, onStudy }: {
  bodyRef: React.RefObject<HTMLDivElement | null>
  all: Unlock[]
  drawn: Record<number, Person>
  onDuty: number
  onOpen: (id: number) => void
  onStudy?: (hanzi: string) => void
}) {
  // One moves at a time: the one in focus, else the one on the seat.
  const [focused, setFocused] = useState<number | null>(null)
  const moving = focused ?? onDuty
  const watch = (id: number) => ({
    'data-id': id,
    onPointerEnter: () => setFocused(id),
    onPointerLeave: () => setFocused(null),
    onFocus: () => setFocused(id),
    onBlur: () => setFocused(null),
  })
  return (
    <div className="pm-body cast-list" ref={bodyRef}>
      <button type="button" className="cast-me" {...watch(0)} onClick={() => onOpen(0)} data-autofocus>
        <LivingMuc cast={null} size={92} still={moving !== 0} />
        <span className="cast-me-text">
          <b className="cast-me-name">Mực</b>
          <span className="cast-sub">Người dẫn đường của cả sổ</span>
          {onDuty === 0 && <span className="cast-tag">Đang ngồi ghế</span>}
        </span>
      </button>

      <div className="cast-realms">
        {REALMS.map((realm, i) => {
          const here = all.filter((u) => realmOf(u.id) === i + 1)
          if (!here.length) return null
          return (
            <section key={realm} className="cast-realm" style={{ ['--n' as string]: here.length }} aria-label={`Vực ${realm}`}>
              <h3 className="cast-realm-name">{realm}</h3>
              <ul className="cast-people">
                {here.map((u) => (
                  <li key={u.id}>
                    {u.state === 'met' ? (
                      <button
                        type="button"
                        className="cast-one is-met"
                        {...watch(u.id)}
                        onClick={() => onOpen(u.id)}
                        aria-label={`${ROSTER[u.id - 1].name}, chữ ${u.hanzi}${onDuty === u.id ? ', đang ngồi ghế' : ''}`}
                      >
                        <span className="cast-stand">
                          {drawn[u.id]
                            ? <LivingMuc cast={drawn[u.id].look} size={96} still={moving !== u.id} />
                            : <span className="cast-han" lang="zh">{u.hanzi}</span>}
                        </span>
                        <b className="cast-name-sm">{ROSTER[u.id - 1].name}</b>
                        <span className={onDuty === u.id ? 'cast-tag' : 'cast-sub'}>
                          {onDuty === u.id ? 'Đang ngồi ghế' : <span lang="zh">{u.hanzi}</span>}
                        </span>
                      </button>
                    ) : u.state === 'ready' ? (
                      <button type="button" className="cast-one is-ready" data-id={u.id} onClick={() => onOpen(u.id)} aria-label={`Viết ${u.hanzi} để gọi ra`}>
                        <span className="cast-stand">
                          <span className="cast-han" lang="zh" data-long={u.hanzi.length > 2 || undefined}>{u.hanzi}</span>
                          <span className="cast-drip" aria-hidden="true" />
                        </span>
                        <span className="cast-call">Viết để gọi</span>
                      </button>
                    ) : (
                      <button type="button" className="cast-one is-locked" disabled={!onStudy} onClick={() => onStudy?.(u.missing[0])} aria-label={`Học ${u.missing.join(' và ')} để gặp${onStudy ? `. Mở chữ ${u.missing[0]}` : ''}`}>
                        <span className="cast-stand">
                          <span className="cast-han" lang="zh" data-long={u.hanzi.length > 2 || undefined}>{u.hanzi}</span>
                        </span>
                        <span className="cast-sub">Học <span lang="zh">{u.missing.join('、')}</span> để gặp</span>
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            </section>
          )
        })}
      </div>

      <p className="cast-more">{100 - READY.length} người nữa đang mài mực.</p>
    </div>
  )
}

function Page({ id, who, reading, days, onDuty, onStudy, onTurn }: {
  id: number
  who: Person | undefined
  reading: { pinyin: string; hanViet: string }
  days: number
  onDuty: boolean
  onStudy?: (hanzi: string) => void
  onTurn?: (by: 1 | -1) => void
}) {
  const persona = id ? ROSTER[id - 1] : null
  const name = persona?.name ?? 'Mực'
  const hanzi = persona?.hanzi ?? '墨'
  const [pose, setPose] = useState<{ n: number; line: string; face: boolean } | null>(null)
  const [said, setSaid] = useState('')
  const figure = useRef<HTMLDivElement>(null)
  const primary = useRef<HTMLButtonElement>(null)
  const taps = useRef(0)
  const bond = bondOf(days)
  const [shade, shadeName, means] = SHADE[persona?.tier ?? 'thanh']

  useEffect(() => primary.current?.focus({ preventScroll: true }), [])
  useEffect(() => {
    if (!pose) return
    const t = window.setTimeout(() => setPose(null), POSE_MS)
    return () => window.clearTimeout(t)
  }, [pose])

  const hop = () => {
    if (prefersReducedMotion()) return
    figure.current?.animate(
      [{ translate: '0 0', scale: '1 1' }, { translate: '0 6px', scale: '1.12 .84', offset: 0.18 }, { translate: '0 -34px', scale: '.92 1.1', offset: 0.46 }, { translate: '0 0', scale: '1 1', offset: 0.7 }, { translate: '0 3px', scale: '1.08 .9', offset: 0.82 }, { translate: '0 0', scale: '1 1' }],
      { duration: 640, easing: 'ease-out' },
    )
  }
  const poke = () => {
    hop()
    const lines = (persona ? who?.voice.idle.filter((l) => !l.includes('{')) : MUC_LINES) ?? []
    const line = lines.length ? lines[taps.current % lines.length] : persona?.catchphrase ?? ''
    taps.current++
    setPose({ n: taps.current, line, face: true })
  }
  const seat = () => {
    if (onDuty) return
    setOnDuty(id)
    sfx.stamp()
    haptic.stamp()
    hop()
    setSaid(`${name} đã ngồi vào ghế.`)
  }

  const swipe = useSwipe({ axis: 'x', enabled: !!onTurn, onSwipe: (d) => onTurn?.(d === 'left' ? 1 : -1) })

  return (
    <>
      <div className="pm-body cast-page" {...swipe.bind}>
        <div className="cast-hero">
          {onTurn && (
            <button type="button" className="pm-icon-btn cast-turn is-prev" onClick={() => onTurn(-1)} aria-label="Người trước" title="Người trước (←)">
              <Chevron back />
            </button>
          )}
          <p className="cast-bubble" data-on={pose ? '' : undefined} aria-live="polite">{pose?.line}</p>
          <div
            ref={figure}
            className="cast-figure"
            role="button"
            tabIndex={0}
            aria-label={`${name}, chạm để làm mặt`}
            onClick={poke}
            onKeyDown={(e) => {
              if (e.key !== 'Enter' && e.key !== ' ') return
              e.preventDefault()
              poke()
            }}
          >
            {!persona || who
              ? <LivingMuc cast={who?.look ?? null} mood={pose?.face ? (persona ? 'own' : 'proud') : 'idle'} size={188} />
              : <span className="cast-han" lang="zh">{hanzi}</span>}
          </div>
          {onDuty && <span className="cast-seal" lang="zh" aria-hidden="true">坐</span>}
          {onTurn && (
            <button type="button" className="pm-icon-btn cast-turn is-next" onClick={() => onTurn(1)} aria-label="Người sau" title="Người sau (→)">
              <Chevron />
            </button>
          )}
        </div>

        <div className="cast-text">
          <h3 className="cast-name">{name}</h3>
          <button type="button" className="cast-char" disabled={!onStudy} onClick={() => onStudy?.(Array.from(hanzi)[0])} aria-label={`${onStudy ? 'Xem chữ' : 'Chữ'} ${hanzi}, ${reading.pinyin}, ${reading.hanViet}`} title={onStudy && 'Mở chữ này để học'}>
            <span lang="zh">{hanzi}</span>
            <TonePinyin className="cast-py" pinyin={reading.pinyin} />
            <b>{reading.hanViet}</b>
          </button>
          {persona && (
            <p className="cast-tier">
              <span className="cast-swatch" data-tier={persona.tier} aria-hidden="true" />
              Mực {shadeName} <span lang="zh">{shade}</span> ({means})
            </p>
          )}
          {persona && <p className="cast-catch">“{persona.catchphrase}”</p>}
          <p className="cast-about">{ABOUT[id]}</p>
          {persona && (
            <>
              <p className="cast-bond">
                <b>{BOND_NAME[bond]}</b> · {days ? `đã học cùng ${days} ngày` : 'chưa học cùng ngày nào'}
              </p>
              <p className="cast-secret">
                {days >= BOND_DAYS.than
                  ? <><b>Chuyện chỉ kể người thân.</b> {persona.secret}</>
                  : `Học cùng ${BOND_DAYS.than} ngày sẽ được nghe một chuyện riêng.`}
              </p>
            </>
          )}
        </div>
        <p className="sr-only" role="status">{said}</p>
      </div>

      <div className="pm-foot">
        <button type="button" ref={primary} className="pm-btn pm-btn-primary" onClick={seat} aria-disabled={onDuty || undefined}>
          {onDuty ? 'Đang ngồi ghế' : persona ? 'Mời ngồi ghế' : 'Mời Mực về'}
        </button>
      </div>
    </>
  )
}
