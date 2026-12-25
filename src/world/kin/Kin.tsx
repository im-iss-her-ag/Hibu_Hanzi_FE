// The squid of the character, met inside the lessons: a row on the character's page, a small one beside the answer of
// a card, and today's realm on Hôm nay. Nothing here asks for a lesson first.
import { useEffect, useRef, useState, type PointerEvent, type RefObject } from 'react'
import { useNow } from '../../learn/daily'
import { person } from '../../mascot/cast/people'
import { LivingMuc, type RigLook } from '../../mascot/soul/rig'
import { village } from '../folk'
import { sceneOf } from '../land'
import { Mini } from '../Mini'
import { LANDS } from '../names'
import { enterWorld } from '../nav'
import { skyAt, weatherAt } from '../sky'
import { realmOfFolk, type Scene } from '../types'
import { firstSentence, realmToday, skyLine, squidOf } from './lookup'
import './kin.css'

export type KinProps = { at: 'banner' } | { at: 'page' | 'card'; hanzi: string }

export default function Kin(props: KinProps) {
  if (props.at === 'banner') return <Banner />
  const id = squidOf(props.hanzi)
  // Keyed: nothing of the squid before may show under the new character.
  return id ? <Squid key={id} id={id} small={props.at === 'card'} /> : null
}

interface Met { name: string; does: string; says: string; look: RigLook }

async function meet(id: number): Promise<Met | null> {
  if (id > 100) {
    const f = (await village(realmOfFolk(id))).folk.find((x) => x.id === id)
    return f ? { name: f.name, does: f.does, says: f.chu, look: f.look } : null
  }
  const p = await person(id)
  return p ? { name: p.persona.name, does: firstSentence(p.voice.about), says: p.persona.catchphrase, look: p.look } : null
}

/** Still until somebody shows an interest: a mouse over it, or a tap (a little while). */
function useStir() {
  const [over, setOver] = useState(false)
  const [poked, setPoked] = useState(0)
  useEffect(() => {
    if (!poked) return
    const t = window.setTimeout(() => setPoked(0), 2600)
    return () => window.clearTimeout(t)
  }, [poked])
  const mouse = (is: boolean) => (e: PointerEvent) => e.pointerType === 'mouse' && setOver(is)
  return {
    awake: over || poked > 0,
    bind: { onPointerEnter: mouse(true), onPointerLeave: mouse(false), onClick: () => setPoked((n) => n + 1) },
  }
}

function Squid({ id, small }: { id: number; small: boolean }) {
  // undefined = on the way; null = could not be fetched.
  const [who, setWho] = useState<Met | null>()
  useEffect(() => {
    let alive = true
    meet(id).then((m) => alive && setWho(m), () => alive && setWho(null))
    return () => { alive = false }
  }, [id])
  const { awake, bind } = useStir()
  if (who === null) return null

  const muc = (size: number) => who && (
    <button type="button" className="kin-squid" aria-label={`Chọc ${who.name}`} {...bind}>
      <LivingMuc cast={who.look} size={size} mood={awake ? 'happy' : 'idle'} still={!awake} />
    </button>
  )
  if (small) {
    return (
      <span className="kin-card">
        {muc(44)}
        {who && <span className="kin-tag">{who.name}</span>}
      </span>
    )
  }
  return (
    <section className="anat-sec kin-row" aria-label="Con mực của chữ này">
      <div className="sec-head"><h2 className="label">Con mực của chữ này</h2></div>
      <div className="kin-body" aria-busy={!who || undefined}>
        <span className="kin-seat">{muc(72)}</span>
        {who && (
          <>
            <div className="kin-text">
              {/* A neighbour's words read on after the name; the cast has a sentence of its own. */}
              <p><b>{who.name}</b>{id > 100 ? ` ${who.does}` : ''}</p>
              {id <= 100 && <p className="kin-does">{who.does}</p>}
              <p className="kin-says">{who.says}</p>
            </div>
            <button type="button" className="kin-go" onClick={() => enterWorld({ realm: realmOfFolk(id), who: id })}>Tới chỗ nó</button>
          </>
        )}
      </div>
    </section>
  )
}

/** True from the first time the element comes near the screen. */
function useNear(ref: RefObject<Element | null>): boolean {
  const [near, setNear] = useState(typeof IntersectionObserver === 'undefined')
  useEffect(() => {
    if (near || !ref.current) return
    const seen = new IntersectionObserver((all) => all.some((e) => e.isIntersecting) && setNear(true), { rootMargin: '200px' })
    seen.observe(ref.current)
    return () => seen.disconnect()
  }, [near, ref])
  return near
}

function Banner() {
  const now = new Date(useNow())
  const realm = realmToday(now)
  const ref = useRef<HTMLElement>(null)
  const near = useNear(ref)
  const [land, setLand] = useState<{ realm: number; scene: Scene }>()
  useEffect(() => {
    if (!near) return
    let alive = true
    sceneOf(realm).then((scene) => alive && setLand({ realm, scene }), () => {})
    return () => { alive = false }
  }, [near, realm])
  const weather = land?.realm === realm ? weatherAt(realm, land.scene.weather, now) : null
  const go = () => enterWorld({ realm })
  return (
    <section className="kin-banner" aria-label="Xứ Mực hôm nay" ref={ref}>
      {/* The button below is the way for keyboards and readers; the picture only saves a finger the aim. */}
      <div className="kin-view" onClick={go}>
        {weather && <Mini realm={realm} sky={skyAt(now)} weather={weather} seed={now.getDate()} />}
      </div>
      <div className="kin-news">
        <p>Xứ Mực, vực {LANDS[realm - 1].name}. {weather && skyLine(now, weather)}</p>
        <button type="button" className="kin-go" onClick={go}>Vào xem</button>
      </div>
    </section>
  )
}
