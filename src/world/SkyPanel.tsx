// Turn the day and choose the weather. Left alone, both follow the clock.
import { useEffect, useRef, useState } from 'react'
import { Cloud, CloudDrizzle, CloudFog, CloudLightning, CloudRain, Clock, Flower2, Leaf, Moon, Snowflake, Sparkles, Star, Sun, Sunrise, Sunset, Wind, type LucideIcon } from 'lucide-react'
import { SKIES, WEATHERS } from './sky'
import type { Sky, Weather } from './types'

const SKY_ICON: Record<Sky, LucideIcon> = { dawn: Sunrise, day: Sun, dusk: Sunset, night: Moon }
const ICON: Record<Weather, LucideIcon> = {
  clear: Sun, cloudy: Cloud, wind: Wind, drizzle: CloudDrizzle, rain: CloudRain, storm: CloudLightning, fog: CloudFog, snow: Snowflake, petals: Flower2, leaves: Leaf, fireflies: Sparkles, meteors: Star,
}

export function SkyPanel({ sky, weather, hand, onSky, onWeather }: { sky: Sky; weather: Weather; hand: boolean; onSky: (s: Sky | null) => void; onWeather: (w: Weather | null) => void }) {
  const [open, setOpen] = useState(false)
  const el = useRef<HTMLDivElement>(null)
  useEffect(() => {
    if (!open) return
    const away = (e: PointerEvent) => !el.current?.contains(e.target as Node) && setOpen(false)
    const esc = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return
      e.preventDefault()
      setOpen(false)
      el.current?.querySelector('button')?.focus()
    }
    window.addEventListener('pointerdown', away)
    window.addEventListener('keydown', esc, true)
    return () => {
      window.removeEventListener('pointerdown', away)
      window.removeEventListener('keydown', esc, true)
    }
  }, [open])
  const Now = weather === 'clear' ? SKY_ICON[sky] : ICON[weather]
  return (
    <div ref={el} className="wd-sky">
      <button type="button" className="wd-pill" aria-expanded={open} aria-haspopup="true" onClick={() => setOpen((o) => !o)}>
        <Now size={18} aria-hidden="true" /> <span>{weather === 'clear' ? SKIES[sky] : WEATHERS[weather]}</span>
      </button>
      {open && (
        <div className="wd-panel" role="group" aria-label="Đổi trời">
          <div className="wd-hours">
            {(Object.keys(SKIES) as Sky[]).map((s) => {
              const I = SKY_ICON[s]
              return <button key={s} type="button" aria-pressed={s === sky} onClick={() => onSky(s)}><I size={20} aria-hidden="true" />{SKIES[s]}</button>
            })}
          </div>
          <div className="wd-weathers">
            {(Object.keys(WEATHERS) as Weather[]).map((w) => {
              const I = ICON[w]
              return <button key={w} type="button" aria-pressed={w === weather} onClick={() => onWeather(w)}><I size={20} aria-hidden="true" />{WEATHERS[w]}</button>
            })}
          </div>
          <button type="button" className="wd-real" disabled={!hand} onClick={() => { onSky(null); onWeather(null) }}><Clock size={16} aria-hidden="true" /> {hand ? 'Trở về giờ thật' : 'Đang theo giờ thật'}</button>
        </div>
      )}
    </div>
  )
}
