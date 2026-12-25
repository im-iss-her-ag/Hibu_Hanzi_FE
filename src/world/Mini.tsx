// A realm in a small frame, standing still: its best view at this hour, with a few who live there. Its width sets the
// scale (container query), so one drawing serves the map, the banner of Hôm nay and the picture to share.
import { useEffect, useState, type CSSProperties } from 'react'
import { LivingMuc } from '../mascot/soul/rig'
import { village, type Folk } from './folk'
import { sceneOf } from './land'
import { floorAt } from './people'
import { dice, GLOOM, WIND } from './sky'
import { HEIGHT, WIDTH, type Scene, type Sky, type Weather } from './types'
import './stage/stage.css'

/** Units across. */
const SPAN = 1100
type Key = keyof typeof WIDTH

export function Mini({ realm, sky, weather, folk = 5, seed = 1, className = '' }: { realm: number; sky: Sky; weather: Weather; folk?: number; seed?: number; className?: string }) {
  const [scene, setScene] = useState<Scene | null>(null)
  const [who, setWho] = useState<readonly Folk[]>([])
  useEffect(() => {
    let alive = true
    sceneOf(realm).then((s) => alive && setScene(s), () => {})
    if (folk) {
      village(realm).then((v) => {
        if (!alive) return
        const roll = dice(seed * 31 + realm)
        const pool = [...v.folk]
        setWho(Array.from({ length: Math.min(folk, pool.length) }, () => pool.splice(Math.floor(roll() * pool.length), 1)[0]))
      }, () => {})
    }
    return () => { alive = false }
  }, [realm, folk, seed])

  const layer = (k: Key, Draw: Scene['Far']) => {
    const t = scene!.thumb / (WIDTH.ground - SPAN)
    const left = Math.min(1, t) * (WIDTH[k] - SPAN)
    return (
      <div className="w-layer" style={{ '--span': WIDTH[k], transform: `translateX(calc(${-left} * var(--u)))` } as CSSProperties}>
        <svg className="w-land" viewBox={`0 0 ${WIDTH[k]} ${HEIGHT}`} aria-hidden="true"><Draw /></svg>
        {scene!.things.map((th, i) => (th.on ?? 'ground') === k && th.x + th.w > left && th.x < left + SPAN && (
          <div key={i} className="w-thing" data-move={th.move === 'glow' ? 'glow' : undefined} style={{ '--x': th.x, '--y': th.y - th.h, '--w': th.w, '--h': th.h, zIndex: k === 'ground' ? Math.round(th.y) : undefined } as CSSProperties}>
            <svg viewBox={`0 0 ${th.w} ${th.h}`} aria-hidden="true"><th.Draw /></svg>
          </div>
        ))}
        {k === 'ground' && who.map((f, i) => {
          const x = scene!.thumb + (SPAN / who.length) * (i + 0.5) + ((f.id * 37) % 60) - 30
          const y = floorAt(scene!.floor, x) + 24 + ((f.id * 53) % 70)
          return (
            <span key={f.id} className="w-one" style={{ '--s': f.size * 1.12, translate: `calc(${x} * var(--u)) calc(${y} * var(--u))`, zIndex: Math.round(y) } as CSSProperties}>
              <span className="w-shadow" /><span className="w-gait"><LivingMuc cast={f.look} mood={f.mood} still className="w-muc" /></span>
            </span>
          )
        })}
      </div>
    )
  }
  return (
    <div className={`w-mini ${className}`} aria-hidden="true">
      <div className={`w-stage lit w-r${realm}`} data-sky={sky} data-weather={weather} data-air={scene?.air ?? 'land'} style={{ '--wind': WIND[weather], '--gloom': GLOOM[weather] } as CSSProperties}>
        <div className="w-sky">{scene && scene.air !== 'water' && scene.air !== 'space' && <span className={sky === 'night' ? 'w-moon' : 'w-sun'} />}</div>
        {scene && <>{layer('far', scene.Far)}{layer('mid', scene.Mid)}{layer('ground', scene.Ground)}</>}
        <div className="w-gloom" />
      </div>
    </div>
  )
}
