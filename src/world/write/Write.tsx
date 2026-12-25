// Write its name: a square of rice paper beside whoever was tapped. The bridge from looking to learning, with no
// condition and nothing to lose. It lies over the land, not over a dark page: the land goes on living behind it.
import { useCallback, useEffect, useRef, useState, type RefObject } from 'react'
import { CalendarPlus, Play, X } from 'lucide-react'
import { TonePinyin } from '../../components/TonePinyin'
import { useStrokeData } from '../../hooks/useStrokeData'
import { addToReview, isInReview, useLearnSelector } from '../../learn/srs'
import type { SoulMood } from '../../mascot/soul/rig'
import { sfx } from '../../motion/sfx'
import { haptic } from '../../utils/haptic'
import type { Dweller, Placed } from '../people'
import { line, type Occasion } from './lines'
import { nearestUnsealed, hasSeal, seal } from './seals'
import { Stamp } from './Stamp'
import { useInk } from './useInk'
import './write.css'

/** What is asked of the stage. The StageApi of today satisfies it; `face` and the offset of `find` are wished for. */
export interface WriteStage {
  say: (id: number, text: string) => void
  hop: (id: number) => void
  /** `at`: where across the screen it should end up, 0..1; 0.5 = the middle. */
  find: (id: number, at?: number) => boolean
  face?: (id: number, mood: SoulMood, ms: number) => void
}

export interface WriteProps {
  who: Dweller
  /** Who is out, to find the next one. */
  people: readonly Placed[]
  api: RefObject<WriteStage | null>
  onClose: () => void
  /** "Viết con nữa": make this one `who`. */
  onNext?: (who: Dweller) => void
}

const PHONE = '(max-width: 719px) and (min-height: 501px)'

/** Puts the squid where it can be seen: above the paper on a phone, in the free part of the screen beside it. */
function useInView(sheet: RefObject<HTMLElement | null>, who: Dweller, api: RefObject<WriteStage | null>) {
  useEffect(() => {
    const card = sheet.current
    const walk = card?.parentElement
    const stage = walk?.querySelector<HTMLElement>('.w-stage')
    if (!card || !walk) return
    const phone = window.matchMedia(PHONE)
    let lifted = 0
    const place = () => {
      const squid = stage?.querySelector('.w-one[data-chosen]')
      // offsetTop, not the rectangle: the paper may still be sliding in.
      const up = phone.matches && squid ? Math.min(0, card.offsetTop - 12 - (squid.getBoundingClientRect().bottom - walk.getBoundingClientRect().top - lifted)) : 0
      lifted = Math.round(up)
      if (stage) stage.style.translate = `0 ${lifted}px`
      api.current?.find(who.id, phone.matches ? 0.5 : Math.max(0.2, (card.offsetLeft / 2) / walk.clientWidth))
    }
    const timers = [60, 600].map((ms) => window.setTimeout(place, ms))
    window.addEventListener('resize', place)
    return () => {
      timers.forEach((t) => window.clearTimeout(t))
      window.removeEventListener('resize', place)
      if (stage) stage.style.translate = ''
    }
  }, [sheet, who.id, api])
}

/** Focus comes to the paper and goes back to where it was, or to the squid. */
function useFocusKept(sheet: RefObject<HTMLElement | null>, paper: RefObject<HTMLElement | null>, who: Dweller) {
  const [from] = useState(() => document.activeElement as HTMLElement | null)
  useEffect(() => {
    paper.current?.focus({ preventScroll: true })
    const walk = sheet.current?.parentElement
    return () => {
      const inside = !document.activeElement || document.activeElement === document.body || sheet.current?.contains(document.activeElement)
      if (!inside) return
      const back = from && from !== document.body && from.isConnected ? from : walk?.querySelector<HTMLElement>(`.w-one[aria-label="${who.name}, ${who.hanzi}"]`)
      back?.focus({ preventScroll: true })
    }
  }, [sheet, paper, from, who.name, who.hanzi])
}

export default function Write({ who, people, api, onClose, onNext }: WriteProps) {
  const chars = Array.from(who.hanzi)
  const [at, setAt] = useState(0)
  const [complete, setComplete] = useState(false)
  const [first, setFirst] = useState(true)
  const [note, setNote] = useState('')
  const [size, setSize] = useState(0)
  const sheet = useRef<HTMLElement>(null)
  const paper = useRef<HTMLDivElement>(null)
  const host = useRef<HTMLDivElement>(null)
  const room = useRef<HTMLDivElement>(null)
  const next = useRef(0)
  const said = useRef(Math.floor(Math.random() * 97))
  useInView(sheet, who, api)
  useFocusKept(sheet, paper, who)

  const say = useCallback((when: Occasion) => api.current?.say(who.id, line(when, said.current++)), [api, who.id])
  useEffect(() => {
    const t = window.setTimeout(() => say('start'), 700)
    return () => window.clearTimeout(t)
  }, [say])
  useEffect(() => () => window.clearTimeout(next.current), [])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || e.defaultPrevented) return
      e.preventDefault()
      onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  // The square is as large as the room left for it.
  useEffect(() => {
    const el = room.current!
    const fit = () => setSize(Math.floor(Math.min(el.clientWidth, el.clientHeight, 340)))
    fit()
    const watch = new ResizeObserver(fit)
    watch.observe(el)
    return () => watch.disconnect()
  }, [])

  const hanzi = chars[at]
  const { status, data, retry } = useStrokeData(hanzi)

  const ink = useInk(host, hanzi, at, data, size, {
    right: (n, of) => {
      haptic.tap()
      setNote(`Nét ${n} trên ${of}`)
    },
    wrong: (misses) => {
      haptic.error()
      api.current?.face?.(who.id, misses >= 3 ? 'think' : 'oops', 1400)
      if (misses === 3) say('hint')
      else if (misses === 1 && said.current % 2 === 0) say('miss')
      else said.current++
    },
    done: () => {
      sfx.right(1)
      api.current?.hop(who.id)
      api.current?.face?.(who.id, 'cheer', 2600)
      if (at < chars.length - 1) {
        say('more')
        next.current = window.setTimeout(() => setAt(at + 1), 900)
        return
      }
      setFirst(seal(who.id))
      setComplete(true)
      haptic.stamp()
      sfx.stamp()
      // Its own words for the character: a neighbour's second line, the catchphrase of one of the hundred.
      const own = who.cast ? who.lines[0] : who.lines[1]
      api.current?.say(who.id, own)
      setNote(`Đã đóng dấu. ${who.name}: ${own}`)
    },
  })

  const inReview = useLearnSelector((d) => isInReview(who.hanzi, d))
  const [pinned, setPinned] = useState(false)
  // The button that had the focus may be gone.
  const another = useRef<HTMLButtonElement>(null)
  const shut = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (complete && document.activeElement === document.body) (another.current ?? shut.current)?.focus({ preventScroll: true })
  }, [complete])
  const after = complete && onNext ? nearestUnsealed(people, who.id, hasSeal)?.who : undefined

  return (
    <section ref={sheet} className="wr" role="dialog" aria-label={`Viết tên ${who.name}`}>
      <header className="wr-head">
        <p className="wr-word" lang="zh">
          {chars.map((c, i) => <span key={i} data-now={(!complete && i === at && chars.length > 1) || undefined}>{c}</span>)}
        </p>
        <div className="wr-read">
          <p><TonePinyin pinyin={who.pinyin} /> <b>{who.hanViet}</b></p>
          <p className="wr-means">{who.means}</p>
        </div>
        <button type="button" ref={shut} className="wr-x" onClick={onClose} aria-label="Đóng giấy viết"><X size={18} /></button>
      </header>

      <div className="wr-room" ref={room}>
        <div
          ref={paper}
          className="wr-paper"
          style={{ width: size, height: size }}
          tabIndex={0}
          role="application"
          aria-label={complete ? `Đã viết xong ${who.hanzi}` : `Ô viết chữ ${hanzi}. Đồ theo nét mờ, hoặc nhấn Enter để đặt từng nét.`}
          onKeyDown={(e) => {
            if (e.key !== 'Enter' || e.repeat || complete) return
            e.preventDefault()
            ink.place()
          }}
        >
          <svg className="wr-grid" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
            <path d="M0 0 100 100M100 0 0 100M50 0V100M0 50H100" vectorEffect="non-scaling-stroke" />
          </svg>
          <div ref={host} className="wr-ink" hidden={!data} />
          {!data && (
            <div className="wr-none">
              <span lang="zh">{hanzi}</span>
              <p>{status === 'loading' ? 'Đang lấy nét…' : status === 'missing' ? 'Chữ này chưa có dữ liệu nét, chưa viết được.' : 'Nét chữ này chưa có trong máy. Có mạng lại là viết được.'}</p>
              {status === 'failed' && <button type="button" className="wr-btn" onClick={retry}>Thử lại</button>}
            </div>
          )}
          {complete && <Stamp className="wr-landed" />}
        </div>
      </div>

      <footer className="wr-foot">
        {!complete ? (
          <>
            <p className="wr-count">{data ? `Nét ${Math.min(ink.done + 1, ink.total)}/${ink.total}` : ''}{chars.length > 1 ? ` · chữ ${at + 1}/${chars.length}` : ''}</p>
            <button type="button" className="wr-btn" onClick={ink.show} disabled={!data || ink.showing}><Play size={16} aria-hidden="true" /> Xem nét</button>
          </>
        ) : (
          <>
            {/* With both buttons there is no room on a phone, and the seal on the paper says it. */}
            {!(after && !inReview) && <p className="wr-count">{pinned ? 'Đã ghim vào ôn.' : first ? 'Đã đóng dấu.' : 'Dấu của bạn vẫn đây.'}</p>}
            {!inReview && <button type="button" className="wr-btn" onClick={() => { addToReview(who.hanzi); setPinned(true); shut.current?.focus() }}><CalendarPlus size={16} aria-hidden="true" /> Ghim vào ôn</button>}
            {after && <button type="button" ref={another} className="wr-btn wr-go" onClick={() => onNext!(after)}>Viết con nữa</button>}
          </>
        )}
      </footer>
      <p className="sr-only" role="status">{note}</p>
    </section>
  )
}
