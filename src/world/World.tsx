// Xứ Mực, the whole page: the map of the ten realms, a realm to walk through, and the roll of all thousand squids.
// Open to everybody; nothing in here asks for a lesson first.
import { lazy, Suspense, useCallback, useEffect, useMemo, useRef, useState, type RefObject } from 'react'
import { BookOpen, Camera, ChevronLeft, ChevronRight, Map as MapIcon, MonitorPlay, PenLine, SearchCheck, Sticker as StickerIcon, UserRoundCheck, UserRoundPlus, Users, WandSparkles } from 'lucide-react'
import { setOnDuty, useCast } from '../mascot/cast/duty'
import { Atlas } from './Atlas'
import { Card } from './Card'
import { signOf } from './folk'
import { landOf, type Land } from './land'
import { LANDS } from './names'
import { crew, type Dweller, type Placed } from './people'
import { seekLabel, seekWord } from './seek'
import type { SeekHand } from './Seek'
import { SkyPanel } from './SkyPanel'
import { SHIFT, skyAt, weatherAt } from './sky'
import { babble, thunder } from './sound'
import { SoundButton, useSound } from './SoundButton'
import { Stage, type StageApi } from './stage/Stage'
import type { Sky, Weather } from './types'
import { usePlace, type Place } from './place'
import './world.css'

const Roll = lazy(() => import('./Roll'))
const Seek = lazy(() => import('./Seek'))
const Drift = lazy(() => import('./Drift'))
const Photo = lazy(() => import('./Photo'))
const DwellerSticker = lazy(() => import('./DwellerSticker'))
const Write = lazy(() => import('./write/Write'))
const Install = lazy(() => import('./Install'))

export interface WorldProps {
  /** Back to the lessons. */
  onLeave: () => void
  /** Open the page of a character. */
  onStudy: (hanzi: string) => void
}

/** The hour, checked now and then: a long visit sees the sun go down. */
function useNow(): Date {
  const [now, setNow] = useState(() => new Date())
  useEffect(() => {
    const t = window.setInterval(() => setNow(new Date()), 60_000)
    return () => window.clearInterval(t)
  }, [])
  return now
}

export default function World({ onLeave, onStudy }: WorldProps) {
  const { place, go, back } = usePlace()
  const now = useNow()
  const [sky, setSky] = useState<Sky | null>(null)
  const [weather, setWeather] = useState<Weather | null>(null)
  const { realm, roll, doing } = place
  // Shared by the walk and by who only looks: he goes from realm to realm and stays himself.
  const api = useRef<StageApi | null>(null)
  const [crowd, setCrowd] = useState<{ realm: number; people: readonly Placed[] }>({ realm: 0, people: [] })

  useEffect(() => {
    const title = document.title
    document.title = realm ? `${LANDS[realm - 1].name} · Xứ Mực` : 'Xứ Mực'
    return () => { document.title = title }
  }, [realm])

  return (
    <main className="wd-page" data-in={realm ? 'land' : 'map'}>
      {realm
        ? <Walk key={realm} place={place} go={go} back={back} api={api} onCrowd={setCrowd} now={now} sky={sky ?? skyAt(now)} asked={weather} onSky={setSky} onWeather={setWeather} hand={sky !== null || weather !== null} onStudy={onStudy} />
        : (
          <>
            <Atlas now={now} onGo={(r) => go({ realm: r })} onRoll={() => go({ realm: 0, roll: true })} onLeave={onLeave} />
            <Suspense fallback={null}><Install /></Suspense>
          </>
        )}
      {realm > 0 && doing === 'ngam' && (
        <Suspense fallback={null}>
          <Drift
            api={api}
            realm={realm}
            people={crowd.realm === realm ? crowd.people : NOBODY}
            onRealm={(r) => { setWeather(null); go({ realm: r, doing }, true) }}
            onWeather={setWeather}
            onLeave={() => { setWeather(null); go({ realm }, true) }}
          >
            <SoundButton className="wd-pill">Tiếng</SoundButton>
          </Drift>
        </Suspense>
      )}
      {roll && (
        <Suspense fallback={null}>
          <Roll realm={realm || 1} onClose={back} onStudy={onStudy} onVisit={(r, id) => go({ realm: r, who: id })} />
        </Suspense>
      )}
    </main>
  )
}

const NOBODY: readonly Placed[] = []

interface WalkProps {
  place: Place
  go: (to: Place, instead?: boolean) => void
  back: () => void
  api: RefObject<StageApi | null>
  onCrowd: (crowd: { realm: number; people: readonly Placed[] }) => void
  now: Date
  sky: Sky
  /** The weather somebody asked for; null = the realm's own. */
  asked: Weather | null
  /** The sky is being turned by hand. */
  hand: boolean
  onSky: (s: Sky | null) => void
  onWeather: (w: Weather | null) => void
  onStudy: (hanzi: string) => void
}

function Walk({ place, go, back, api, onCrowd, now, sky, asked, hand, onSky, onWeather, onStudy }: WalkProps) {
  const { realm, who: wanted, doing } = place
  const [land, setLand] = useState<Land | null>(null)
  const [failed, setFailed] = useState(false)
  const [tries, setTries] = useState(0)
  useEffect(() => {
    let alive = true
    setFailed(false)
    landOf(realm).then((l) => alive && setLand(l), () => alive && setFailed(true))
    return () => { alive = false }
  }, [realm, tries])
  // The next realm is one tap away.
  useEffect(() => {
    if (!land) return
    const t = window.setTimeout(() => void landOf((realm % 10) + 1).catch(() => {}), 4000)
    return () => window.clearTimeout(t)
  }, [land, realm])

  const shift = Math.floor(now.getTime() / (SHIFT * 3_600_000))
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const people = useMemo(() => (land ? crew(realm, land.village, land.scene, land.cast, now, wanted) : []), [land, shift, wanted])
  const weather = asked ?? (land ? weatherAt(realm, land.scene.weather, now) : 'clear')
  useSound({ realm, sky, weather, air: land?.scene.air })
  useEffect(() => onCrowd({ realm, people }), [onCrowd, realm, people])
  const setApi = useCallback((a: StageApi | null) => {
    api.current = a
  }, [api])
  useEffect(() => {
    if (!wanted || !land) return
    const t = window.setTimeout(() => api.current?.find(wanted), 300)
    return () => window.clearTimeout(t)
  }, [wanted, land, api])

  const [who, setWho] = useState<Dweller | null>(null)
  const [word, setWord] = useState<string | null>(null)
  const said = useRef(new Map<number, number>())
  const [photo, setPhoto] = useState<HTMLElement | null>(null)
  const [sticker, setSticker] = useState<Dweller | null>(null)
  /** Its name is being written; the land goes on behind the paper. */
  const [writing, setWriting] = useState(false)
  // While hide and seek is on, a tap is an answer.
  const seek = useRef<SeekHand>(null)
  const seeking = doing === 'tim'
  const tap = useCallback((w: Dweller) => {
    if (seeking) return seek.current?.tapped(w.id)
    const n = said.current.get(w.id) ?? 0
    said.current.set(w.id, n + 1)
    setWriting(false)
    setWord(null)
    setWho(w)
    api.current?.hop(w.id)
    const line = w.lines[n % w.lines.length]
    api.current?.say(w.id, line)
    babble(w.id, line, w.size)
  }, [api, seeking])
  const read = useCallback((w: string) => {
    if (seeking) return seek.current?.tappedWord(w)
    setWho(null)
    setWriting(false)
    setWord(w)
  }, [seeking])
  const labels = useMemo(() => (seeking && land ? { who: seekLabel, word: (w: string) => seekWord(signOf(land.village, w)) } : undefined), [seeking, land])
  const close = useCallback(() => { setWho(null); setWord(null); setWriting(false) }, [])
  const start = (what: 'tim' | 'ngam') => {
    close()
    go({ ...place, doing: what })
  }
  const visit = (r: number) => {
    onWeather(null)
    go({ realm: r })
  }
  const cast = useCast()
  const sign = word && land ? signOf(land.village, word) : null
  const name = LANDS[realm - 1].name
  const before = ((realm + 8) % 10) + 1, after = (realm % 10) + 1

  return (
    <div className="wd-walk">
      <header className="wd-bar">
        <button type="button" className="wd-pill" onClick={() => go({ realm: 0 })}><MapIcon size={18} aria-hidden="true" /> Bản đồ</button>
        <h1 className="wd-name">{name}</h1>
        <div className="wd-tools">
          <SkyPanel sky={sky} weather={weather} hand={hand} onSky={onSky} onWeather={onWeather} />
          <button type="button" className="wd-round" onClick={() => go({ realm, roll: true })} aria-label="Điểm danh cả họ" title="Điểm danh cả họ"><Users size={19} /></button>
        </div>
      </header>
      <div className="wd-next">
        <button type="button" className="wd-round" onClick={() => visit(before)} aria-label={`Sang ${LANDS[before - 1].name}`} title={LANDS[before - 1].name}><ChevronLeft size={20} /></button>
        {land && !seeking && (
          <div className="wd-dock" role="toolbar" aria-label="Chơi ở đây">
            <button type="button" onClick={() => start('tim')}><SearchCheck size={20} aria-hidden="true" /> Trốn tìm</button>
            <button type="button" onClick={() => start('ngam')}><MonitorPlay size={20} aria-hidden="true" /> Ngắm cảnh</button>
            <button type="button" onClick={() => setPhoto(api.current?.el() ?? null)}><Camera size={20} aria-hidden="true" /> Chụp ảnh</button>
            <SoundButton>Tiếng</SoundButton>
          </div>
        )}
        <button type="button" className="wd-round" onClick={() => visit(after)} aria-label={`Sang ${LANDS[after - 1].name}`} title={LANDS[after - 1].name}><ChevronRight size={20} /></button>
      </div>
      {land
        ? <Stage realm={realm} scene={land.scene} people={people} chats={land.village.chats} sky={sky} weather={weather} chosen={who?.id ?? null} onTap={tap} onWord={read} onAway={close} labels={labels} api={setApi} onBolt={thunder} />
        : (
          <div className="wd-wait" role={failed ? 'alert' : 'status'}>
            <p>{failed ? 'Chưa tới được đây. Kiểm tra mạng rồi thử lại nhé.' : `Đang tới ${name}…`}</p>
            {failed && <button type="button" className="wd-pill" onClick={() => setTries((n) => n + 1)}>Thử lại</button>}
          </div>
        )}
      {seeking && land && <Suspense fallback={null}><Seek ref={seek} realm={realm} land={land} people={people} api={api} onDone={back} /></Suspense>}
      {photo && land && <Suspense fallback={null}><Photo stage={photo} realm={realm} who={who} signs={land.village.signs} onClose={() => setPhoto(null)} /></Suspense>}
      {who && !writing && (
        <Card key={who.id} hanzi={who.hanzi} pinyin={who.pinyin} hanViet={who.hanViet} means={who.means} name={who.name} does={who.cast ? undefined : who.does} about={who.cast ? who.does : undefined} seal={who.id} onClose={close}>
          <button type="button" onClick={() => setWriting(true)}><PenLine size={19} aria-hidden="true" /> Viết tên nó</button>
          <button type="button" onClick={() => onStudy(Array.from(who.hanzi)[0])}><BookOpen size={19} aria-hidden="true" /> Xem chữ</button>
          <button type="button" onClick={() => setSticker(who)}><StickerIcon size={19} aria-hidden="true" /> Nhãn dán</button>
          {who.cast && <button type="button" onClick={() => void api.current?.trick(who.id)}><WandSparkles size={19} aria-hidden="true" /> Tuyệt chiêu</button>}
          {who.cast && <button type="button" aria-pressed={cast.on === who.id} onClick={() => { setOnDuty(who.id); api.current?.hop(who.id) }}>{cast.on === who.id ? <UserRoundCheck size={19} aria-hidden="true" /> : <UserRoundPlus size={19} aria-hidden="true" />} Học cùng</button>}
        </Card>
      )}
      {who && writing && (
        <Suspense fallback={null}>
          <Write key={who.id} who={who} people={people} api={api} onClose={() => { setWriting(false); setWho(null) }} onNext={setWho} />
        </Suspense>
      )}
      {sticker && <Suspense fallback={null}><DwellerSticker who={sticker} onClose={() => setSticker(null)} /></Suspense>}
      {sign && <Card key={sign.hanzi} hanzi={sign.hanzi} pinyin={sign.pinyin} hanViet={sign.hanViet} means={sign.means} onClose={close} />}
    </div>
  )
}
