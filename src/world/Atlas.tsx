// The map: ten realms as they look at this very hour.
import { useEffect, useRef, useState } from 'react'
import { ArrowLeft, Users } from 'lucide-react'
import { sceneOf } from './land'
import { Mini } from './Mini'
import { LANDS } from './names'
import { SKIES, skyAt, weatherAt, WEATHERS } from './sky'
import type { Weather } from './types'
import { SealCount } from './write/Stamp'

/** Drawn when it comes near the screen: ten landscapes are a lot at once. */
function Tile({ realm, now, onGo }: { realm: number; now: Date; onGo: (r: number) => void }) {
  const el = useRef<HTMLButtonElement>(null)
  const [near, setNear] = useState(false)
  const [weather, setWeather] = useState<Weather>('clear')
  useEffect(() => {
    const watch = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), { rootMargin: '60px' })
    watch.observe(el.current!)
    return () => watch.disconnect()
  }, [])
  useEffect(() => {
    let alive = true
    if (near) sceneOf(realm).then((s) => alive && setWeather(weatherAt(realm, s.weather, now)), () => {})
    return () => { alive = false }
  }, [near, realm, now])
  const { name, line } = LANDS[realm - 1]
  const sky = skyAt(now)
  return (
    <li>
      <button ref={el} type="button" className="wd-tile" onClick={() => onGo(realm)}>
        {near ? <Mini realm={realm} sky={sky} weather={weather} seed={now.getDate()} /> : <span className="w-mini" />}
        <span className="wd-tile-text">
          <b>{name}</b>
          <span>{line}</span>
          <small>{weather === 'clear' ? SKIES[sky] : WEATHERS[weather]}<SealCount realm={realm} lead=" · " /></small>
        </span>
      </button>
    </li>
  )
}

export function Atlas({ now, onGo, onRoll, onLeave }: { now: Date; onGo: (realm: number) => void; onRoll: () => void; onLeave: () => void }) {
  return (
    <div className="wd-map">
      <header className="wd-map-bar">
        <button type="button" className="wd-pill" onClick={onLeave}><ArrowLeft size={18} aria-hidden="true" /> Học chữ</button>
        <button type="button" className="wd-pill" onClick={onRoll}><Users size={18} aria-hidden="true" /> Cả nghìn con</button>
      </header>
      <h1>Xứ Mực</h1>
      <p className="wd-lead">Mỗi chữ Hán là một con mực. Chúng nó sống ở đây, làm việc của mình, và rất hay nói chuyện. Đi đâu trước?</p>
      <ol className="wd-tiles">
        {LANDS.map((_, i) => <Tile key={i} realm={i + 1} now={now} onGo={onGo} />)}
      </ol>
    </div>
  )
}
