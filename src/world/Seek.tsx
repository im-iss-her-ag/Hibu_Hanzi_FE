// Trốn tìm: the land calls a character, one walks, looks and taps the squid that is it. The paper slip, the clues, the
// end of a round. Taps come in through the handle: while this is up they belong to the game, not to the card.
import { useEffect, useImperativeHandle, useRef, useState, type Ref } from 'react'
import { ChevronLeft, ChevronRight, Volume2, X } from 'lucide-react'
import { TonePinyin } from '../components/TonePinyin'
import { prefersReducedMotion } from '../hooks/useSwipe'
import { LivingMuc } from '../mascot/soul/rig'
import { squirt } from '../mascot/soul/ink'
import { sfx } from '../motion/sfx'
import { speakChinese } from '../utils/speech'
import type { Land } from './land'
import { LANDS } from './names'
import type { Placed } from './people'
import { clueFor, COUNT, gotcha, hunt, KEY, planSigns, planSquids, readTally, short, sideOf, squidsFound, start, WAY, whoAmI, type Act, type Hunt, type News, type Tally } from './seek'
import { WORDS } from './seek.words'
import './seek.css'

/** What the game asks of the stage. */
export interface SeekStage {
  say: (id: number, text: string) => void
  hop: (id: number) => void
  /** Where across the screen somebody (id) or a word of the landscape is, 0..1 when in sight; null when not there. */
  where: (who: number | string) => number | null
  /** What scrolls. */
  scroller: () => HTMLElement | null
}
export interface SeekHand {
  tapped: (id: number) => void
  tappedWord: (word: string) => void
}
export interface SeekProps {
  ref?: Ref<SeekHand>
  realm: number
  land: Land
  people: readonly Placed[]
  api: { readonly current: SeekStage | null }
  onDone: () => void
}

type Mode = 'muc' | 'chu'
const CLUE_AFTER = 12_000

function load(): Tally {
  try { return readTally(localStorage.getItem(KEY)) } catch { return {} }
}
function save(t: Tally) {
  try { localStorage.setItem(KEY, JSON.stringify(t)) } catch { /* private window: the count lasts as long as the visit */ }
}

function useVisible(): boolean {
  const [on, setOn] = useState(() => !document.hidden)
  useEffect(() => {
    const see = () => setOn(!document.hidden)
    document.addEventListener('visibilitychange', see)
    return () => document.removeEventListener('visibilitychange', see)
  }, [])
  return on
}

export default function Seek({ ref, realm, land, people, api, onDone }: SeekProps) {
  const [tally, setTally] = useState(load)
  const [mode, setMode] = useState<Mode>('muc')
  const asked = useRef(new Set<string>())
  const plan = (m: Mode, t: Tally): Hunt => {
    const how = { found: squidsFound(t), asked: asked.current }
    if (m === 'muc') return start(planSquids(people, WORDS[realm - 1], how))
    const at = new Map<string, number>()
    for (const thing of land.scene.things) if (thing.word) at.set(thing.word, thing.x + thing.w / 2)
    return start(planSigns(land.village.signs, at, how))
  }
  const [state, setState] = useState(() => plan('muc', tally))
  const now = useRef(state)
  now.current = state
  const call = state.calls[state.at]
  const [note, setNote] = useState('')
  const [side, setSide] = useState<-1 | 0 | 1>(0)
  const visible = useVisible()
  const root = useRef<HTMLDivElement>(null)
  /** The last thing tapped, for the ink to fly from. */
  const spot = useRef<DOMRect | null>(null)

  const turn = (next: Hunt) => {
    now.current = next
    setState(next)
    setNote('')
    setSide(0)
  }
  const restart = (m: Mode, t = tally) => {
    setMode(m)
    turn(plan(m, t))
  }

  const tell = (news: News) => {
    const who = people.find((p) => p.who.id === news.id)?.who
    if (news.is === 'wrong') {
      if (who) {
        api.current?.hop(who.id)
        api.current?.say(who.id, whoAmI(who))
      } else {
        const sign = land.village.signs.find((s) => s.hanzi === news.word)
        setNote(sign ? `Cái đó là ${sign.hanzi}, ${short(sign.means)}.` : 'Chưa phải cái đó.')
      }
      return
    }
    sfx.stamp()
    const r = spot.current
    if (r) for (const angle of [-90, -35, -145]) squirt(r.left + r.width / 2, r.top + r.height * 0.4, angle, 0.8)
    const part = news.call.parts.find((p) => p.id === news.id)
    if (part) {
      api.current?.hop(part.id)
      api.current?.say(part.id, gotcha(part))
    }
    if (news.is !== 'found') return
    speakChinese(news.call.hanzi, 1, news.call.pinyin)
    asked.current.add(news.call.hanzi)
    news.call.parts.forEach((p) => asked.current.add(p.hanzi))
    const key = mode === 'muc' ? String(realm) : `w${realm}`
    const next = { ...tally, [key]: (tally[key] ?? 0) + (news.call.parts.length || 1) }
    setTally(next)
    save(next)
  }
  const send = (a: Act) => {
    const [next, news] = hunt(now.current, a)
    if (next !== now.current) {
      now.current = next
      setState(next)
      setNote('')
    }
    if (news) tell(news)
  }
  useImperativeHandle(ref, () => ({ tapped: (id) => send({ type: 'tapped', id }), tappedWord: (word) => send({ type: 'word', word }) }))

  // The stamp stays long enough to be read, then the next one is called.
  useEffect(() => {
    if (!state.stamped || state.over || !visible) return
    const t = window.setTimeout(() => {
      if (now.current.at === now.current.calls.length - 1) sfx.finish()
      setSide(0)
      send({ type: 'next' })
    }, call.parts.length > 1 ? 4200 : 2600)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.stamped, state.over, state.at, visible])
  // Help comes by itself, a step at a time; a hidden tab does not count.
  useEffect(() => {
    if (state.stamped || state.over || state.step > 1 || !visible) return
    const t = window.setTimeout(() => send({ type: 'hint' }), CLUE_AFTER)
    return () => window.clearTimeout(t)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [state.calls, state.at, state.step, state.stamped, state.over, visible])
  useEffect(() => {
    if (state.step < 2 || state.stamped || state.over || !visible || !call) return
    const key = call.parts.length ? call.parts.find((p) => !state.got.includes(p.id))!.id : call.hanzi
    const look = () => setSide(sideOf(api.current?.where(key) ?? null))
    look()
    const t = window.setInterval(look, 400)
    return () => window.clearInterval(t)
  }, [state, call, visible, api])
  // A new shift came out while we were looking: somebody called may have gone home.
  useEffect(() => {
    const here = new Set(people.map((p) => p.who.id))
    const s = now.current
    if (!s.over && s.calls.slice(s.at).some((c) => c.parts.some((p) => !here.has(p.id)))) restart(mode)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [people])

  const walk = (dir: -1 | 1, far: number) => {
    const el = api.current?.scroller()
    el?.scrollBy({ left: dir * el.clientWidth * far, behavior: prefersReducedMotion() ? 'auto' : 'smooth' })
  }
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const b = (e.target as Element).closest?.('.w-one, .w-thing')
      if (b) spot.current = b.getBoundingClientRect()
    }
    const onKey = (e: KeyboardEvent) => {
      if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return
      if (e.key === 'Escape') { e.preventDefault(); onDone() }
      else if ((e.key === 'ArrowLeft' || e.key === 'ArrowRight') && !(e.target as Element).closest?.('input, .wd-panel')) {
        e.preventDefault()
        walk(e.key === 'ArrowLeft' ? -1 : 1, 0.4)
      }
    }
    window.addEventListener('click', onClick, true)
    window.addEventListener('keydown', onKey)
    return () => {
      window.removeEventListener('click', onClick, true)
      window.removeEventListener('keydown', onKey)
    }
  }, [onDone])
  const first = useRef<HTMLElement>(null)
  const again = useRef<HTMLButtonElement>(null)
  useEffect(() => {
    if (state.over) again.current?.focus({ preventScroll: true })
    else first.current?.focus({ preventScroll: true })
  }, [state.over])

  const other = mode === 'muc' ? 'Tìm chữ' : 'Tìm mực'
  if (!call) {
    return (
      <div ref={root} className="sk">
        <section ref={first} className="sk-slip" aria-label="Trốn tìm" tabIndex={-1}>
          <p className="sk-empty" role="status">{mode === 'muc' ? 'Cả xóm đi vắng, chưa có ai để tìm.' : 'Cảnh này chưa có chữ nào để tìm.'}</p>
          <div className="sk-foot">
            <button type="button" className="sk-btn" onClick={() => restart(mode === 'muc' ? 'chu' : 'muc')}>{other}</button>
            <button type="button" className="sk-btn" onClick={onDone}>Đi dạo tiếp</button>
          </div>
        </section>
      </div>
    )
  }

  if (state.over) {
    const squids = state.calls.flatMap((c) => c.parts)
    const n = squids.length || state.calls.length
    const words = state.calls.filter((c) => c.parts.length !== 1)
    const count = tally[mode === 'muc' ? String(realm) : `w${realm}`] ?? 0
    return (
      <div ref={root} className="sk">
        <section className="sk-end" aria-labelledby="sk-title">
          <h2 id="sk-title">Tìm đủ {COUNT[n]} {mode === 'muc' ? 'con' : 'chữ'}</h2>
          {squids.length > 0 && (
            <ul className="sk-row">
              {squids.map((p) => {
                const look = people.find((q) => q.who.id === p.id)?.who.look
                return (
                  <li key={p.id}>
                    <button type="button" onClick={() => speakChinese(p.hanzi, 1, p.pinyin)} aria-label={`Nghe ${p.hanzi}, ${short(p.means)}`}>
                      <span className="sk-art" aria-hidden="true">{look && <LivingMuc cast={look} mood="cheer" still />}</span>
                      <span lang="zh">{p.hanzi}</span>
                    </button>
                  </li>
                )
              })}
            </ul>
          )}
          {words.length > 0 && (
            <ul className="sk-words">
              {words.map((w) => (
                <li key={w.hanzi}>
                  <button type="button" onClick={() => speakChinese(w.hanzi, 1, w.pinyin)}><b lang="zh">{w.hanzi}</b> {short(w.means)}</button>
                </li>
              ))}
            </ul>
          )}
          <p className="sk-tally">Vực {LANDS[realm - 1].name}: {count} {mode === 'muc' ? 'con' : 'chữ'} đã tìm ra</p>
          <div className="sk-acts">
            <button ref={again} type="button" className="wd-pill sk-main" onClick={() => restart(mode)}>Vòng nữa</button>
            <button type="button" className="wd-pill" onClick={onDone}>Đi dạo tiếp</button>
          </div>
        </section>
      </div>
    )
  }

  const chars = Array.from(call.hanzi)
  const found = state.calls.slice(0, state.at + (state.stamped ? 1 : 0)).reduce((n, c) => n + (c.parts.length || 1), 0) + (state.stamped ? 0 : state.got.length)
  const total = state.calls.reduce((n, c) => n + (c.parts.length || 1), 0)
  const clue = state.stamped
    ? `${call.hanzi} là “${short(call.means)}”.`
    : note || [clueFor(call, state.step), state.step > 1 ? WAY[side] : ''].join(' ')
  return (
    <div ref={root} className="sk">
      <section ref={first} className="sk-slip" aria-label="Trốn tìm" tabIndex={-1}>
        <button type="button" className="sk-han" data-n={chars.length} onClick={() => speakChinese(call.hanzi, 1, call.pinyin)} aria-label={`Nghe ${call.hanzi}`}>
          <span lang="zh">
            {chars.map((c, i) => <i key={i} data-got={(call.parts.length > 1 && state.got.includes(call.parts[i]?.id)) || undefined}>{c}</i>)}
          </span>
          <Volume2 size={14} aria-hidden="true" />
          {state.stamped && <em className="sk-stamp" aria-hidden="true">Thấy</em>}
        </button>
        <div className="sk-text" aria-live="polite" aria-atomic="true">
          <p className="sk-read"><span className="sk-only">Tìm {call.hanzi}. </span><TonePinyin pinyin={call.pinyin} /> <b>{call.hanViet}</b></p>
          <p className="sk-clue">{clue}</p>
        </div>
        <button type="button" className="sk-x" onClick={onDone} aria-label="Thôi không chơi nữa" title="Thôi"><X size={18} /></button>
        <div className="sk-foot">
          <span className="sk-dots" role="img" aria-label={`Đã tìm ${found} trên ${total}`}>
            {Array.from({ length: total }, (_, i) => <i key={i} data-on={i < found || undefined} />)}
          </span>
          <button type="button" className="sk-btn" disabled={state.step > 1 || state.stamped} onClick={() => send({ type: 'hint' })}>Gợi ý</button>
          <button type="button" className="sk-btn" onClick={() => restart(mode === 'muc' ? 'chu' : 'muc')}>{other}</button>
        </div>
      </section>
      {state.step > 1 && !state.stamped && side !== 0 && (
        <button type="button" className="sk-way" data-side={side < 0 ? 'left' : 'right'} onClick={() => walk(side, 0.7)} aria-label={WAY[side]}>
          {side < 0 ? <ChevronLeft size={26} /> : <ChevronRight size={26} />}
        </button>
      )}
    </div>
  )
}
