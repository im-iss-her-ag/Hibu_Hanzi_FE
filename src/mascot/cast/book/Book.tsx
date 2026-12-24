// Sổ Họ Mực: the family register. Everybody the learner has met stands on the page; whoever is waiting is still a
// character with a drop trembling from it; the others are faint ink, and a tap tells the way to them. Its own chunk,
// loaded when the app is idle or first opened; the story in it is another.
import { Suspense, useCallback, useEffect, useMemo, useRef, useState, type KeyboardEvent, type RefObject } from 'react'
import { Check, X } from 'lucide-react'
import type { BundleCharacter, Word } from '../../../core'
import { primaryReading, readingInWord } from '../../../core/lookup'
import { TonePinyin } from '../../../components/TonePinyin'
import { prefersReducedMotion, useSwipe } from '../../../hooks/useSwipe'
import { useOverlayLayer } from '../../../hooks/useOverlayHistory'
import { sfx } from '../../../motion/sfx'
import { haptic } from '../../../utils/haptic'
import { useModalDialog } from '../../../utils/useModalA11y'
import { LivingMuc } from '../../soul/rig'
import { note, useDeeds } from '../deeds'
import { BOND_DAYS, bondOf, setInk, setOnDuty, useCast, type Bond } from '../duty'
import { useLife } from '../life'
import { person, type Person } from '../people'
import { REALMS, ROSTER } from '../roster'
import { realmOf, type Tier } from '../types'
import { lessonsOf, PEOPLE, unlocks, type Unlock } from '../unlock'
import { ACTS, nextAct } from './acts'
import { Chevron } from './chevron'
import { closeBook, useBook } from './open'
import { AHEAD_MS, Gate, Riddle, Sticker, Story } from './parts'
import { rankOf, type Rank } from './rank'
import { Summon, type Writer } from './Summon'
import './book.css'

const BOND_NAME: Record<Bond, string> = { la: 'Lạ', quen: 'Quen', than: 'Thân', triky: 'Tri kỷ' }
/** The five shades of ink (墨分五色), palest first. */
const SHADE: Record<Tier, [han: string, name: string, means: string]> = {
  thanh: ['清', 'Thanh', 'trong'], dam: ['淡', 'Đạm', 'nhạt'], trong: ['重', 'Trọng', 'nặng'], nong: ['浓', 'Nồng', 'đậm'], tieu: ['焦', 'Tiêu', 'cháy'],
}
/** Said when Mực is tapped here: still changing the subject. */
const MUC_LINES = ['Chữ của mình á? Ờ… hôm nay trời đẹp nhỉ.', 'Cả họ đông đủ rồi, còn mình thì đứng dẫn đường.', 'Đọc sổ thì đọc, đừng dò chữ của mình.']
const MUC_ABOUT = 'Cả họ con nào cũng biết mình sinh ra từ chữ nào, trừ Mực. Hỏi tới là nói lảng sang chuyện khác. Vậy mà vẫn đứng ra dẫn đường cho bạn.'
/** And once the learner has written his name for him (the last act). */
const NAMED_LINES = ['Chữ 墨. Bạn viết đấy, đẹp nhất sổ.', 'Mình bảo mình là Mực từ đầu rồi mà. Có ai nghe đâu.', 'Ai hỏi thì mình bảo: tên mình là do người ta viết tặng.']
const NAMED_ABOUT = 'Đen 黑 đè lên đất 土 thành 墨, mực để viết. Con mực trong tiếng Trung là 墨鱼, mặc ngư: con cá mang mực. Trang của Mực trong gia phả giờ có một chữ, nét đầu hơi run.'
const POSE_MS = 2400

type View = { kind: 'list' | 'story' } | { kind: 'page' | 'summon' | 'gate' | 'riddle' | 'sticker'; id: number }
const whose = (v: View) => ('id' in v ? v.id : null)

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
  const cast = useCast()
  const life = useLife(words)
  const all = useMemo(() => unlocks(life, PEOPLE), [life])

  // What it was opened with; null again while the closing animation still shows it.
  const now = useBook()
  const showing = now !== null
  useEffect(() => {
    const t = window.setTimeout(() => [Story, Gate, Riddle, Sticker].forEach((part) => part.preload()), AHEAD_MS)
    return () => window.clearTimeout(t)
  }, [])

  /** Where a request for somebody leads. */
  const viewOf = (id: number | null): View => {
    if (id === 0) return { kind: 'page', id }
    const u = all.find((x) => x.id === id)
    return u && u.state !== 'locked' ? { kind: u.state === 'met' ? 'page' : 'summon', id: u.id } : { kind: 'list' }
  }
  const [view, setView] = useState<View>(() => (now?.story ? { kind: 'story' } : viewOf(now?.id ?? null)))
  /** A page opened from the list goes back to it; one opened from outside closes the book. */
  const [fromList, setFromList] = useState(() => view.kind === 'list')
  const last = useRef<number | null>(null)
  /** Where the list was left; null = not been there yet. */
  const listTop = useRef<number | null>(null)
  const body = useRef<HTMLDivElement>(null)

  const open = useCallback((id: number) => {
    listTop.current = body.current?.scrollTop ?? 0
    last.current = id
    setFromList(true)
    setView(viewOf(id))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all])
  // A sticker is made from somebody's page and goes back to it.
  const back = useCallback(() => setView((v) => (v.kind === 'sticker' ? { kind: 'page', id: v.id } : { kind: 'list' })), [])
  const nested = view.kind !== 'list' && (fromList || view.kind === 'sticker')
  // One history entry for the book, one for a page in it. Both go in the same step, also while the closing
  // animation still shows the page.
  useOverlayLayer('book', showing, closeBook)
  useOverlayLayer('book-page', nested && showing, back)
  useOverlayLayer('book-sticker', view.kind === 'sticker' && fromList && showing, back)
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
  /** The button is there also when the book was opened straight at a page: the list has no other way in from here. */
  const toList = () => {
    if (!nested) last.current = view.kind === 'story' ? -1 : whose(view)
    back()
  }
  const { ref, dialogProps, titleId } = useModalDialog<HTMLDivElement>(escape)

  // Back on the list: where you were, on whom you were.
  useEffect(() => {
    if (view.kind !== 'list' || last.current === null) return
    const one = ref.current?.querySelector<HTMLElement>(`[data-id="${last.current}"]`)
    if (listTop.current === null) one?.scrollIntoView({ block: 'center' })
    else if (body.current) body.current.scrollTop = listTop.current
    one?.focus({ preventScroll: true })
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

  // Drawings of those in sight: a realm is fetched when it scrolls near, a page with its neighbours.
  const [drawn, setDrawn] = useState<Record<number, Person>>({})
  /** Here, but not on the page yet: one is put up per frame, so that a realm coming near never holds up the scroll. */
  const waiting = useRef<Person[]>([])
  const frame = useRef(0)
  const draw = useCallback((ids: readonly number[]) => {
    const put = () => {
      const p = waiting.current.shift()
      frame.current = waiting.current.length ? requestAnimationFrame(put) : 0
      if (p) setDrawn((d) => (d[p.persona.id] ? d : { ...d, [p.persona.id]: p }))
    }
    for (const id of ids) {
      if (!id) continue
      void person(id).then((p) => {
        if (!p) return
        waiting.current.push(p)
        frame.current ||= requestAnimationFrame(put)
      })
    }
  }, [])
  useEffect(() => () => cancelAnimationFrame(frame.current), [])
  const current = whose(view)
  useEffect(() => {
    const i = view.kind === 'page' ? met.indexOf(current!) : -1
    if (i >= 0) draw([met[i], met[(i + 1) % met.length], met[(i + met.length - 1) % met.length]])
  }, [view.kind, current, met, draw])

  const [playing, setPlaying] = useState<string | null>(null)
  const title = { list: 'Sổ Họ Mực', story: playing ?? 'Mực Mất Chữ', summon: 'Gọi bằng chữ', gate: 'Cửa vực', riddle: 'Câu đố', sticker: 'Nhãn dán', page: current ? REALMS[realmOf(current) - 1] : 'Người dẫn đường' }[view.kind]
  const at = current ? all[current - 1] : undefined
  const named = life.deeds.story >= ACTS.length

  return (
    <div className="pm-backdrop cast-backdrop">
      <div ref={ref} {...dialogProps} className="pm-dialog pm-lg cast-book" data-view={view.kind} onKeyDown={onKeyDown}>
        <div className="pm-header">
          {view.kind !== 'list' && (
            <button type="button" className="pm-icon-btn cast-back" onClick={toList} aria-label="Về sổ" title={nested ? 'Về sổ (Esc)' : 'Về sổ'}>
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
          <List
            bodyRef={body}
            all={all}
            drawn={drawn}
            onDraw={draw}
            onDuty={cast.on}
            onOpen={open}
            onStudy={study}
            asking={last.current}
            onTry={(kind, id) => {
              listTop.current = body.current?.scrollTop ?? 0
              last.current = id
              setFromList(true)
              setView({ kind, id })
            }}
            onStory={() => {
              listTop.current = body.current?.scrollTop ?? 0
              last.current = -1
              setFromList(true)
              setView({ kind: 'story' })
            }}
          />
        )}
        {view.kind === 'story' && (
          <Suspense fallback={<div className="pm-body" />}>
            <Story
              characters={characters}
              writer={writer}
              onStudy={study}
              onTitle={setPlaying}
              onRead={(act) => act > life.deeds.story && note({ story: act })}
              onTale={(realm) => !life.deeds.tales.includes(realm) && note({ tales: [...life.deeds.tales, realm] })}
            />
          </Suspense>
        )}
        {view.kind === 'page' && (
          <Page
            key={view.id}
            id={view.id}
            who={drawn[view.id]}
            reading={readingOf(view.id ? ROSTER[view.id - 1].hanzi : '墨', characters, words)}
            named={named}
            inks={!!cast.met[90]}
            onSticker={() => setView({ kind: 'sticker', id: view.id })}
            days={cast.days[view.id] ?? 0}
            onDuty={cast.on === view.id}
            onStudy={study}
            onTurn={met.length > 1 ? turn : undefined}
            rank={current && realmOf(current) === 4 ? rankOf(life.learn, characters) : null}
          />
        )}
        {(view.kind === 'gate' || view.kind === 'riddle' || view.kind === 'sticker') && (
          <Suspense fallback={<div className="pm-body" />}>
            {view.kind === 'sticker'
              ? (!view.id || drawn[view.id]) && <Sticker look={view.id ? drawn[view.id].look : null} name={view.id ? ROSTER[view.id - 1].name : 'Mực'} words={view.id ? ROSTER[view.id - 1].catchphrase : 'Hôm nay học chữ gì nào?'} onBack={back} />
              : (() => {
                  const Door = view.kind === 'gate' ? Gate : Riddle
                  return <Door key={view.id} u={at!} characters={characters} onSummon={() => setView({ kind: 'summon', id: view.id })} onStudy={study} onBack={back} />
                })()}
          </Suspense>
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

const RING = { la: 0, quen: 1, than: 2, triky: 3 } as const

function List({ bodyRef, all, drawn, onDraw, onDuty, onOpen, onStudy, asking, onTry, onStory }: {
  bodyRef: RefObject<HTMLDivElement | null>
  all: Unlock[]
  drawn: Record<number, Person>
  onDraw: (ids: readonly number[]) => void
  onDuty: number
  onOpen: (id: number) => void
  onStudy?: (hanzi: string) => void
  /** Whose way was open when the learner left for a gate or a riddle: open again on coming back. */
  asking: number | null
  onTry: (kind: 'gate' | 'riddle', id: number) => void
  onStory: () => void
}) {
  const cast = useCast()
  const read = useDeeds().story
  const act = nextAct(cast.met, read)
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
  /** Whose way is being shown. */
  const [asked, setAsked] = useState<number | null>(asking)
  const begun = Object.keys(cast.met).length > 0

  // Each realm asks for its drawings as it comes near.
  useEffect(() => {
    const root = bodyRef.current
    if (!root) return
    const io = new IntersectionObserver((seen) => {
      for (const e of seen) {
        if (!e.isIntersecting) continue
        io.unobserve(e.target)
        onDraw((e.target as HTMLElement).dataset.met!.split(',').map(Number))
      }
    }, { root, rootMargin: '400px' })
    root.querySelectorAll('[data-met]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [bodyRef, onDraw, cast.met])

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

      {begun && (
        <button type="button" className="cast-tale" data-id={-1} data-new={act !== null || undefined} onClick={onStory}>
          <span className="cast-tale-page" aria-hidden="true" />
          <span className="cast-me-text">
            <b>Mực Mất Chữ</b>
            <span className="cast-sub">
              {act ? `Hồi ${act} chưa đọc: ${ACTS[act - 1]}` : read < ACTS.length ? `Gặp một người ở vực ${REALMS[read]} để đọc hồi ${read + 1}` : 'Đã có lời giải. Còn mười ngoại truyện nữa.'}
            </span>
          </span>
          <Chevron size={18} />
        </button>
      )}

      {REALMS.map((realm, i) => {
        const here = all.filter((u) => realmOf(u.id) === i + 1)
        const met = here.filter((u) => u.state === 'met')
        const stand = here.filter((u) => u.state !== 'locked')
        const far = here.filter((u) => u.state === 'locked')
        const way = far.find((u) => u.id === asked)
        return (
          <section key={realm} className="cast-realm" data-met={met.map((u) => u.id).join() || undefined} aria-label={`Vực ${realm}, đã gặp ${met.length} trên ${here.length}`}>
            <h3 className="cast-realm-name">
              {realm}
              <span>{met.length}/{here.length}</span>
            </h3>
            {stand.length > 0 && (
              <ul className="cast-people">
                {stand.map((u) => (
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
                            : <span className="cast-han" lang="zh" data-long={u.hanzi.length > 2 || undefined}>{u.hanzi}</span>}
                        </span>
                        <b className="cast-name-sm">{ROSTER[u.id - 1].name}</b>
                        <span className={onDuty === u.id ? 'cast-tag' : 'cast-sub'}>
                          {onDuty === u.id ? 'Đang ngồi ghế' : <span lang="zh">{u.hanzi}</span>}
                          <Bonds n={RING[bondOf(cast.days[u.id])]} />
                        </span>
                      </button>
                    ) : (
                      <button type="button" className="cast-one is-ready" data-id={u.id} onClick={() => onOpen(u.id)} aria-label={`Viết ${u.hanzi} để gọi ra`}>
                        <span className="cast-stand">
                          <span className="cast-han" lang="zh" data-long={u.hanzi.length > 2 || undefined}>{u.hanzi}</span>
                          <span className="cast-drip" aria-hidden="true" />
                        </span>
                        <span className="cast-call">Viết để gọi</span>
                      </button>
                    )}
                  </li>
                ))}
              </ul>
            )}
            {far.length > 0 && (
              <ul className="cast-far">
                {far.map((u) => (
                  <li key={u.id}>
                    <button
                      type="button"
                      className="cast-chip"
                      data-id={u.id}
                      data-near={(!u.missing.length && !u.hint) || undefined}
                      aria-expanded={asked === u.id}
                      aria-label={u.state === 'locked' && u.hint ? `Người chưa lộ mặt của vực ${realm}` : `Cách gặp ${u.hanzi}`}
                      onClick={() => setAsked((a) => (a === u.id ? null : u.id))}
                      lang={u.state === 'locked' && u.hint ? undefined : 'zh'}
                    >
                      {u.state === 'locked' && u.hint ? '?' : u.hanzi}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {way && <Way key={way.id} u={way} onStudy={onStudy} onTry={onTry} />}
          </section>
        )
      })}

    </div>
  )
}

/** One drop for each step closer: Quen, Thân, Tri kỷ. */
function Bonds({ n }: { n: number }) {
  return n ? <span className="cast-drops" aria-hidden="true">{Array.from({ length: n }, (_, i) => <i key={i} />)}</span> : null
}

/** How to get to somebody: the character first, then whatever else they ask. Of the hidden ones, only what is whispered
 * about them, and the next thing to try. */
function Way({ u, onStudy, onTry }: { u: Extract<Unlock, { state: 'locked' }>; onStudy?: (hanzi: string) => void; onTry: (kind: 'gate' | 'riddle', id: number) => void }) {
  const chars = lessonsOf(u.hanzi)
  const next = u.missing[0] ?? chars[0]
  const go = u.need?.go
  const box = useRef<HTMLDivElement>(null)
  // Asked for by a tap at the edge of the page: it must not open below it.
  useEffect(() => box.current?.scrollIntoView({ block: 'nearest', behavior: prefersReducedMotion() ? 'auto' : 'smooth' }), [])
  return (
    <div className="cast-way" ref={box}>
      {u.hint && <p className="cast-whisper">{u.hint}</p>}
      <ol>
        {!u.hint && (
          <li data-done={!u.missing.length || undefined}>
            {!u.missing.length && <Check size={16} aria-hidden="true" />}
            <span>{u.missing.length ? 'Học' : 'Đã học'} <span lang="zh">{(u.missing.length ? u.missing : chars).join('、')}</span></span>
          </li>
        )}
        {u.need && (
          <li>
            <span>{u.need.text}</span>
            {u.need.of > 1 && (
              <span className="cast-gauge" style={{ ['--p' as string]: u.need.have / u.need.of }}>
                <i aria-hidden="true" />{u.need.have}/{u.need.of}
              </span>
            )}
          </li>
        )}
        <li>{u.hint ? 'Biết tên rồi thì viết để gọi ra' : 'Viết tên để gọi ra'}</li>
        {u.or && <li className="cast-or">{u.or}</li>}
      </ol>
      {go
        ? <button type="button" className="pm-btn pm-btn-accent" onClick={() => onTry(go, u.id)}>{go === 'gate' ? 'Tới cửa vực' : 'Giải thử'}</button>
        : !u.hint && onStudy && (
          <button type="button" className="pm-btn pm-btn-accent" onClick={() => onStudy(next)}>
            Mở chữ <span lang="zh">{next}</span>
          </button>
        )}
    </div>
  )
}

function Page({ id, who, reading, named, inks, days, onDuty, onStudy, onSticker, onTurn, rank }: {
  id: number
  who: Person | undefined
  reading: { pinyin: string; hanViet: string }
  /** Mực knows his character by now; before that his page keeps quiet about it. */
  named: boolean
  /** The rainbow has shown him his five shades. */
  inks: boolean
  days: number
  onDuty: boolean
  onStudy?: (hanzi: string) => void
  onSticker: () => void
  onTurn?: (by: 1 | -1) => void
  /** How far the learner has cultivated: only the immortals' realm speaks of it. */
  rank: Rank | null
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
  const ahead = bond === 'la' ? 'quen' : bond === 'quen' ? 'than' : bond === 'than' ? 'triky' : null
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
    const lines = (persona ? who?.voice.idle.filter((l) => !l.includes('{')) : named ? NAMED_LINES : MUC_LINES) ?? []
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
              ? <LivingMuc cast={who?.look ?? null} mood={pose?.face ? (persona ? 'own' : 'proud') : bond === 'triky' && persona ? 'near' : 'idle'} size={188} />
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
          {!persona && !named && <p className="cast-tier"><span className="cast-blank" aria-hidden="true" />Chữ gốc: trang trắng</p>}
          {(persona || named) && <button type="button" className="cast-char" disabled={!onStudy} onClick={() => onStudy?.(Array.from(hanzi)[0])} aria-label={`${onStudy ? 'Xem chữ' : 'Chữ'} ${hanzi}, ${reading.pinyin}, ${reading.hanViet}`} title={onStudy && 'Mở chữ này để học'}>
            <span lang="zh">{hanzi}</span>
            <TonePinyin className="cast-py" pinyin={reading.pinyin} />
            <b>{reading.hanViet}</b>
          </button>}
          {persona && (
            <p className="cast-tier">
              <span className="cast-swatch" data-tier={persona.tier} aria-hidden="true" />
              Mực {shadeName} <span lang="zh">{shade}</span> ({means})
            </p>
          )}
          {persona && <p className="cast-catch">“{persona.catchphrase}”</p>}
          <p className="cast-about">{persona ? who?.voice.about : named ? NAMED_ABOUT : MUC_ABOUT}</p>
          {!persona && inks && <Inks />}
          {persona && (
            <>
              <p className="cast-bond">
                <b>{BOND_NAME[bond]}</b> · {days ? `đã học cùng ${days} ngày` : 'chưa học cùng ngày nào'}
                {ahead && `, thêm ${BOND_DAYS[ahead] - days} ngày nữa là ${BOND_NAME[ahead]}`}
              </p>
              {bond === 'triky' && who && <p className="cast-dear">“{who.voice.dear}”</p>}
              <p className="cast-secret">
                {days >= BOND_DAYS.than
                  ? <><b>Chuyện chỉ kể người thân.</b> {persona.secret}</>
                  : `Học cùng ${BOND_DAYS.than} ngày sẽ được nghe một chuyện riêng.`}
              </p>
              {rank && (
                <p className="cast-secret">
                  <b>Cảnh giới của bạn.</b> {rank.name} <span lang="zh">{rank.han}</span>
                  {rank.next && `, còn ${rank.left} chữ HSK ${rank.level} nữa thì lên ${rank.next}`}
                </p>
              )}
            </>
          )}
        </div>
        <p className="sr-only" role="status">{said}</p>
      </div>

      <div className="pm-foot">
        <button type="button" className="pm-btn" onClick={onSticker} disabled={!!persona && !who}>Nhãn dán</button>
        <button type="button" ref={primary} className="pm-btn pm-btn-primary" onClick={seat} aria-disabled={onDuty || undefined}>
          {onDuty ? 'Đang ngồi ghế' : persona ? 'Mời ngồi ghế' : 'Mời Mực về'}
        </button>
      </div>
    </>
  )
}

/** 墨分五色: any of the five for Mực himself. */
function Inks() {
  const { ink = 4 } = useCast()
  return (
    <fieldset className="cast-inks">
      <legend>Năm sắc của Mực</legend>
      {Object.entries(SHADE).map(([tier, [han, name, means]], i) => (
        <label key={tier} title={`${name}, ${means}`}>
          <input type="radio" name="muc-ink" checked={ink === i + 1} onChange={() => (setInk(i + 1), sfx.paper())} />
          <span className="cast-swatch" data-tier={tier} aria-hidden="true" />
          <span>{name} <span lang="zh">{han}</span></span>
        </label>
      ))}
    </fieldset>
  )
}
