// The roll: all thousand of them, realm by realm. Drawn as they come near; the search fetches everybody's words first.
import { memo, useCallback, useDeferredValue, useEffect, useMemo, useRef, useState } from 'react'
import { BookOpen, Footprints, Search, X } from 'lucide-react'
import { LivingMuc } from '../mascot/soul/rig'
import { useModalDialog } from '../utils/useModalA11y'
import { Card } from './Card'
import { landOf } from './land'
import { LANDS } from './names'
import { SealCount, SealMark } from './write/Stamp'
import { fromFolk, type Dweller } from './people'
import { realmOfFolk } from './types'

type People = readonly Dweller[]
const ALL = LANDS.map((_, i) => i + 1)
/** Without tones and marks, đ as d: what fingers type. */
const flat = (s: string) => s.toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd')

const One = memo(function One({ who, onPick }: { who: Dweller; onPick: (w: Dweller) => void }) {
  return (
    <button type="button" className="wd-one" onClick={() => onPick(who)} data-cast={who.cast || undefined}>
      <span className="wd-one-art"><LivingMuc cast={who.look} mood={who.mood} still size={Math.round(68 * Math.min(1.08, who.size))} /></span>
      <span lang="zh" className="wd-one-han">{who.hanzi}</span>
      <span className="wd-one-name">{who.name}</span>
      <SealMark id={who.id} />
    </button>
  )
})

function useRealm(realm: number, wanted: boolean): [People | null, boolean, () => void] {
  const [people, setPeople] = useState<People | null>(null)
  const [failed, setFailed] = useState(false)
  const [tries, setTries] = useState(0)
  useEffect(() => {
    if (!wanted) return
    let alive = true
    setFailed(false)
    landOf(realm).then((l) => alive && setPeople([...l.cast, ...l.village.folk.map(fromFolk)]), () => alive && setFailed(true))
    return () => { alive = false }
  }, [realm, wanted, tries])
  return [people, failed, () => setTries((n) => n + 1)]
}

function Realm({ realm, onPick }: { realm: number; onPick: (w: Dweller) => void }) {
  const el = useRef<HTMLElement>(null)
  const [near, setNear] = useState(false)
  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { root: el.current!.closest('.wd-roll-body'), rootMargin: '500px' })
    watch.observe(el.current!)
    return () => watch.disconnect()
  }, [])
  const [people, failed, again] = useRealm(realm, near)
  return (
    <section ref={el} className="wd-realm" data-realm={realm} aria-labelledby={`roll-${realm}`}>
      <h3 id={`roll-${realm}`}>{LANDS[realm - 1].name} <small><SealCount realm={realm} none="100 con" /></small></h3>
      {people ? <div className="wd-grid">{people.map((w) => <One key={w.id} who={w} onPick={onPick} />)}</div>
        : failed ? <p className="wd-none">Chưa gọi được vực này. <button type="button" className="wd-pill" onClick={again}>Thử lại</button></p>
          : <div className="wd-grid is-empty" />}
    </section>
  )
}

export default function Roll({ realm, onClose, onStudy, onVisit }: { realm: number; onClose: () => void; onStudy: (hanzi: string) => void; onVisit: (realm: number, id: number) => void }) {
  const { ref, dialogProps, titleId } = useModalDialog<HTMLDivElement>(onClose)
  const body = useRef<HTMLDivElement>(null)
  const [who, setWho] = useState<Dweller | null>(null)
  const pick = useCallback((w: Dweller) => setWho(w), [])
  const jump = (r: number) => body.current?.querySelector(`[data-realm="${r}"]`)?.scrollIntoView({ block: 'start' })
  useEffect(() => {
    if (realm > 1) jump(realm)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const [text, setText] = useState('')
  const q = useDeferredValue(text.trim())
  const [all, setAll] = useState<People | null>(null)
  const wanted = q !== ''
  useEffect(() => {
    if (!wanted || all) return
    let alive = true
    void Promise.allSettled(ALL.map(landOf)).then((lands) => {
      if (alive) setAll(lands.flatMap((l) => (l.status === 'fulfilled' ? [...l.value.cast, ...l.value.village.folk.map(fromFolk)] : [])))
    })
    return () => { alive = false }
  }, [wanted, all])
  const found = useMemo(() => {
    if (!q || !all) return null
    const exact = q.toLowerCase(), want = flat(q)
    const at = (s: string, w: string) => (' ' + s).replaceAll(/[;,.()]/g, ' ').includes(' ' + w)
    // The character itself, then its meaning and sound as typed, then as typed without the marks.
    const rank = (w: Dweller) => {
      if (w.hanzi.includes(q) || q.includes(w.hanzi)) return 0
      const said = [w.means, w.hanViet, w.pinyin.replaceAll(' ', '')]
      if (said.some((s) => at(s.toLowerCase() + ' ', exact + ' '))) return 1
      if (said.some((s) => at(s.toLowerCase(), exact))) return 2
      if (at(w.name.toLowerCase(), exact)) return 3
      return exact === want && [...said, w.name].some((s) => at(flat(s), want)) ? 4 : 9
    }
    return all.map((w) => [rank(w), w] as const).filter(([r]) => r < 9).sort((a, b) => a[0] - b[0]).map(([, w]) => w).slice(0, 120)
  }, [q, all])

  return (
    <div className="pm-backdrop wd-roll-back">
      <div ref={ref} {...dialogProps} className="pm-dialog pm-xl wd-roll">
        <div className="pm-header">
          <h2 id={titleId} className="pm-title">Cả nghìn con mực</h2>
          <div className="pm-header-actions"><button type="button" className="pm-icon-btn pm-close" onClick={onClose} aria-label="Đóng"><X size={18} /></button></div>
        </div>
        <div className="wd-roll-top">
          <label className="wd-find"><Search size={18} aria-hidden="true" /><input type="search" value={text} onChange={(e) => setText(e.target.value)} placeholder="Tìm chữ, âm Hán Việt, tên…" aria-label="Tìm một con mực" /></label>
          <div className="wd-jumps">{ALL.map((r) => <button key={r} type="button" onClick={() => { setText(''); window.setTimeout(() => jump(r)) }}>{LANDS[r - 1].name}</button>)}</div>
        </div>
        <div ref={body} className="pm-body wd-roll-body">
          {q ? (
            found ? (found.length ? <div className="wd-grid">{found.map((w) => <One key={w.id} who={w} onPick={pick} />)}</div> : <p className="wd-none">Chưa con mực nào sinh ra từ “{q}”.</p>) : <p className="wd-none" role="status">Đang gọi cả họ…</p>
          ) : ALL.map((r) => <Realm key={r} realm={r} onPick={pick} />)}
        </div>
        {who && (
          <Card key={who.id} hanzi={who.hanzi} pinyin={who.pinyin} hanViet={who.hanViet} means={who.means} name={who.name} does={who.cast ? undefined : who.does} about={who.cast ? who.does : undefined} seal={who.id} onClose={() => setWho(null)}>
            <button type="button" onClick={() => onVisit(realmOfFolk(who.id), who.id)}><Footprints size={19} aria-hidden="true" /> Tới chỗ nó</button>
            <button type="button" onClick={() => onStudy(Array.from(who.hanzi)[0])}><BookOpen size={19} aria-hidden="true" /> Xem chữ</button>
          </Card>
        )}
      </div>
    </div>
  )
}
