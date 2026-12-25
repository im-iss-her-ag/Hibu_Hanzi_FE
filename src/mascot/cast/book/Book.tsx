// Sổ Họ Mực: the family register. All hundred stand on the page from the first day. Whose name the learner has written
// bears a red seal; a drop trembles under those whose name can be written now, and each page tells the way to its seal.
// Its own chunk, loaded when the app is idle or first opened; the story in it is another.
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

  const [view, setView] = useState<View>(() => {
    if (now?.story) return { kind: 'story' }
    const id = now?.id ?? null
    return id === null || id > all.length ? { kind: 'list' } : { kind: now?.write && all[id - 1]?.state === 'ready' ? 'summon' : 'page', id }
  })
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
    setView({ kind: 'page', id })
  }, [])
  /** Things done on somebody's page, that go back to it. */
  const deeper = view.kind === 'sticker' || view.kind === 'summon' || view.kind === 'gate' || view.kind === 'riddle'
  const back = useCallback(() => setView((v) => ('id' in v && v.kind !== 'page' ? { kind: 'page', id: v.id } : { kind: 'list' })), [])
  const nested = view.kind !== 'list' && (fromList || deeper)
  // One history entry for the book, one for a page in it. Both go in the same step, also while the closing
  // animation still shows the page.
  useOverlayLayer('book', showing, closeBook)
  useOverlayLayer('book-page', nested && showing, back)
  useOverlayLayer('book-deeper', deeper && fromList && showing, back)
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

  // Mực and the hundred, one page after the other.
  const count = all.length + 1
  const turn = useCallback((by: 1 | -1) => {
    setView((v) => {
      if (v.kind !== 'page') return v
      last.current = (v.id + by + count) % count
      return { kind: 'page', id: last.current }
    })
  }, [count])
  const onKeyDown = (e: KeyboardEvent) => {
    if (view.kind !== 'page' || e.ctrlKey || e.metaKey || e.altKey) return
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
    if (current !== null) draw([current, (current + 1) % count, (current + count - 1) % count])
  }, [current, count, draw])

  const [playing, setPlaying] = useState<string | null>(null)
  const title = { list: 'Sổ Họ Mực', story: playing ?? 'Mực Mất Chữ', summon: 'Gọi bằng chữ', gate: 'Cửa vực', riddle: 'Câu đố', sticker: 'Nhãn dán', page: current ? REALMS[realmOf(current) - 1] : 'Người dẫn đường' }[view.kind]
  const at = current ? all[current - 1] : undefined
  const named = life.deeds.story >= ACTS.length

  return (
    <div className="pm-backdrop cast-backdrop">
      <div ref={ref} {...dialogProps} className="pm-dialog pm-lg cast-book" data-view={view.kind} onKeyDown={onKeyDown}>
        <div className="pm-header">
          {view.kind !== 'list' && (
            <button type="button" className="pm-icon-btn cast-back" onClick={toList} aria-label={deeper ? 'Quay lại' : 'Về sổ'} title={nested ? 'Quay lại (Esc)' : 'Về sổ'}>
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
            u={at}
            onTry={(kind) => setView({ kind, id: view.id })}
            onSticker={() => setView({ kind: 'sticker', id: view.id })}
            days={cast.days[view.id] ?? 0}
            onDuty={cast.on === view.id}
            onStudy={study}
            onTurn={turn}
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

function List({ bodyRef, all, drawn, onDraw, onDuty, onOpen, onStory }: {
  bodyRef: RefObject<HTMLDivElement | null>
  all: Unlock[]
  drawn: Record<number, Person>
  onDraw: (ids: readonly number[]) => void
  onDuty: number
  onOpen: (id: number) => void
  onStory: () => void
}) {
  const cast = useCast()
  const read = useDeeds().story
  const act = nextAct(read)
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

  // Each realm asks for its drawings as it comes near.
  useEffect(() => {
    const root = bodyRef.current
    if (!root) return
    const io = new IntersectionObserver((seen) => {
      for (const e of seen) {
        if (!e.isIntersecting) continue
        io.unobserve(e.target)
        const from = Number((e.target as HTMLElement).dataset.realm) * 10
        onDraw(Array.from({ length: 10 }, (_, i) => from + i + 1))
      }
    }, { root, rootMargin: '400px' })
    root.querySelectorAll('[data-realm]').forEach((el) => io.observe(el))
    return () => io.disconnect()
  }, [bodyRef, onDraw])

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

      <button type="button" className="cast-tale" data-id={-1} data-new={act !== null || undefined} onClick={onStory}>
        <span className="cast-tale-page" aria-hidden="true" />
        <span className="cast-me-text">
          <b>Mực Mất Chữ</b>
          <span className="cast-sub">
            {act ? `Hồi ${act} chưa đọc: ${ACTS[act - 1]}` : 'Đã có lời giải. Còn mười ngoại truyện nữa.'}
          </span>
        </span>
        <Chevron size={18} />
      </button>

      {REALMS.map((realm, i) => {
        const here = all.filter((u) => realmOf(u.id) === i + 1)
        const sealed = here.filter((u) => u.state === 'met').length
        return (
          <section key={realm} className="cast-realm" data-realm={i} aria-label={`Vực ${realm}, có ${sealed} dấu trên ${here.length}`}>
            <h3 className="cast-realm-name">
              {realm}
              {sealed > 0 && <span>{sealed}/{here.length} dấu</span>}
            </h3>
            <ul className="cast-people">
              {here.map((u) => {
                const { name } = ROSTER[u.id - 1]
                return (
                  <li key={u.id}>
                    <button
                      type="button"
                      className="cast-one"
                      {...watch(u.id)}
                      onClick={() => onOpen(u.id)}
                      aria-label={`${name}, chữ ${u.hanzi}${onDuty === u.id ? ', đang ngồi ghế' : ''}${u.state === 'met' ? ', có dấu của bạn' : u.state === 'ready' ? ', viết được tên rồi' : ''}`}
                    >
                      <span className="cast-stand">
                        {drawn[u.id]
                          ? <LivingMuc cast={drawn[u.id].look} size={96} still={moving !== u.id} />
                          : <span className="cast-han" lang="zh" data-long={u.hanzi.length > 2 || undefined}>{u.hanzi}</span>}
                        {u.state === 'met' && <Stamp />}
                        {u.state === 'ready' && <span className="cast-drip" aria-hidden="true" />}
                      </span>
                      <b className="cast-name-sm">{name}</b>
                      <span className={onDuty === u.id ? 'cast-tag' : 'cast-sub'}>
                        {onDuty === u.id ? 'Đang ngồi ghế' : <span lang="zh">{u.hanzi}</span>}
                        <Bonds n={RING[bondOf(cast.days[u.id])]} />
                      </span>
                    </button>
                  </li>
                )
              })}
            </ul>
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

/** The learner's own seal, on whoever's name they have written. */
const Stamp = () => <span className="cast-stamp" lang="zh" aria-hidden="true">印</span>

/** The way to somebody's seal: the character first, then whatever else they ask. */
function Way({ u, onStudy, onTry }: { u: Extract<Unlock, { state: 'locked' }>; onStudy?: (hanzi: string) => void; onTry: (kind: 'gate' | 'riddle') => void }) {
  const chars = lessonsOf(u.hanzi)
  const next = u.missing[0] ?? chars[0]
  const go = u.need?.go
  return (
    <div className="cast-way">
      <p className="cast-way-name">Cách lấy dấu</p>
      <ol>
        <li data-done={!u.missing.length || undefined}>
          {!u.missing.length && <Check size={16} aria-hidden="true" />}
          <span>{u.missing.length ? 'Học' : 'Đã học'} <span lang="zh">{(u.missing.length ? u.missing : chars).join('、')}</span></span>
        </li>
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
        <li>Tự tay viết tên nó</li>
        {u.or && <li className="cast-or">{u.or}</li>}
      </ol>
      {go
        ? <button type="button" className="pm-btn pm-btn-accent" onClick={() => onTry(go)}>{go === 'gate' ? 'Tới cửa vực' : 'Giải thử'}</button>
        : u.missing.length > 0 && onStudy && (
          <button type="button" className="pm-btn pm-btn-accent" onClick={() => onStudy(next)}>
            Mở chữ <span lang="zh">{next}</span>
          </button>
        )}
    </div>
  )
}

function Page({ id, u, who, reading, named, days, onDuty, onStudy, onSticker, onTry, onTurn, rank }: {
  id: number
  /** How far the learner is from this one's seal. Mực has none. */
  u: Unlock | undefined
  who: Person | undefined
  reading: { pinyin: string; hanViet: string }
  /** Mực knows his character by now; before that his page keeps quiet about it. */
  named: boolean
  days: number
  onDuty: boolean
  onStudy?: (hanzi: string) => void
  onSticker: () => void
  onTry: (kind: 'gate' | 'riddle' | 'summon') => void
  onTurn: (by: 1 | -1) => void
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

  const swipe = useSwipe({ axis: 'x', enabled: true, onSwipe: (d) => onTurn(d === 'left' ? 1 : -1) })

  return (
    <>
      <div className="pm-body cast-page" {...swipe.bind}>
        <div className="cast-hero">
          <button type="button" className="pm-icon-btn cast-turn is-prev" onClick={() => onTurn(-1)} aria-label="Người trước" title="Người trước (←)">
            <Chevron back />
          </button>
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
          <button type="button" className="pm-icon-btn cast-turn is-next" onClick={() => onTurn(1)} aria-label="Người sau" title="Người sau (→)">
            <Chevron />
          </button>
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
          {!persona && <Inks />}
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
              {u?.state === 'met' && <p className="cast-sealed"><Stamp /> Bạn đã tự tay viết tên nó.</p>}
              {u?.state === 'ready' && (
                <div className="cast-way">
                  <p className="cast-way-name">Đủ điều kiện lấy dấu rồi.</p>
                  <button type="button" className="pm-btn pm-btn-accent" onClick={() => onTry('summon')}>Viết tên nó</button>
                </div>
              )}
              {u?.state === 'locked' && <Way u={u} onStudy={onStudy} onTry={onTry} />}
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
