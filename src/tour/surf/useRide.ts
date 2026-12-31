// One animation frame loop for everything that follows the voice or the sample. It reads session.live
// directly and writes to the DOM; nothing here goes through React state.
import { useEffect, useRef, type RefObject } from 'react'
import type { Mood } from '../../companion/types'
import { gemOf } from './Course'
import type { Fx } from './fx'
import type { RiderHandle } from './Rider'
import type { Ride } from './sample'
import type { SurfPhase, SurfResult, SurfSession } from './types'
import { heightAt, progress, type Geo, type Wave } from './waves'

export interface RideView {
  geo: Geo | null
  waves: Wave[]
  phase: SurfPhase
  demo: boolean
  result: SurfResult | null
  mood: Mood
  session: SurfSession
  calm: boolean
}

interface Els {
  root: RefObject<HTMLElement | null>
  rider: RefObject<RiderHandle | null>
  ride: RefObject<Ride | null>
  trail: RefObject<SVGGElement | null>
  level: RefObject<HTMLElement | null>
  fx: RefObject<Fx | null>
}

const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v))

/** Where the squid waits for the voice, and where he rests after the verdict. */
function startOf(geo: Geo, waves: Wave[], i = 0): [number, number] {
  return [geo.segs[i].x0, geo.y(heightAt(waves[i].shape, 0))]
}
/** After the verdict he floats just over both lines at the end of the course, hiding neither. */
export function restOf(geo: Geo, waves: Wave[], result: SurfResult | null): [number, number] {
  const i = geo.segs.length - 1
  const { x0, x1 } = geo.segs[i]
  const x = Math.min(x1 + geo.s * 0.16, geo.w - geo.s * 0.8)
  const from = clamp((x - geo.s * 0.65 - x0) / (x1 - x0), 0, 1)
  let y = geo.y(heightAt(waves[i].shape, 1))
  const mine = result?.syllables[i]?.contour ?? []
  for (let k = 0; k <= 10; k++) y = Math.min(y, geo.y(heightAt(waves[i].shape, from + ((1 - from) * k) / 10)))
  for (const c of mine) if (c.x >= from) y = Math.min(y, geo.y(c.y))
  return [x, Math.max(geo.s * 1.1 + 40, y - geo.s * 0.24)]
}

function trailPath(geo: Geo, trail: { t: number; chao: number | null }[], n: number): string {
  let d = ''
  let gap = 99
  for (let i = 0; i < trail.length; i++) {
    const p = trail[i]
    if (p.chao == null) {
      gap++
      continue
    }
    const a = trail[i - 1]?.chao ?? p.chao
    const b = trail[i + 1]?.chao ?? p.chao
    const x = geo.left + geo.width * progress(p.t, n)
    const y = geo.y((a + 2 * p.chao + b) / 4)
    // A short gap (a consonant) is bridged, a pause breaks the line.
    d += `${gap > 3 ? 'M' : 'L'}${x.toFixed(1)} ${y.toFixed(1)}`
    gap = 0
  }
  return d
}

export function useRide(view: RideView, els: Els) {
  const seen = useRef(view)
  seen.current = view
  const pos = useRef({ x: -1, y: 0, vx: 0, vy: 0, tilt: 0 })
  const onScreen = useRef(true)
  const wake = useRef<() => void>(() => {})

  useEffect(() => {
    let frame = 0
    let last = 0
    let trailSeen = -1
    let heard = false
    let bubbleAt = 0
    let rideAt = -1
    let chao = 3
    let settling = 0
    let shownMood = ''
    let owed = 0
    let loud = ''
    let lastGeo: Geo | null = null
    let lit = -1

    const run = (now: number) => {
      frame = 0
      const v = seen.current
      const { geo, waves, phase, session } = v
      const rider = els.rider.current
      if (!geo || !rider?.root || !waves.length || geo.segs.length !== waves.length) return
      const dt = clamp((now - last) / 1000, 0.001, 0.05)
      last = now
      const L = session.live.current
      const n = geo.segs.length
      const p = pos.current
      const ride = v.demo ? els.ride.current : null
      const voiced = !v.demo && phase === 'voiced'
      const warm = !v.demo && phase === 'warmup' && L.t > 0 && L.chao != null

      let tx: number
      let ty: number
      let k = 7
      if (L.chao != null) chao = L.chao
      if (ride) {
        const i = Math.min(ride.index, n - 1)
        if (ride.startedAt) {
          const u = clamp((now - ride.startedAt) / ride.dur, 0, 1)
          const { x0, x1 } = geo.segs[i]
          tx = x0 + (x1 - x0) * u
          ty = geo.y(heightAt(waves[i].shape, u))
          k = 26
        } else {
          ;[tx, ty] = startOf(geo, waves, i)
          k = 12
        }
        // Over the gap to the next wave: a little hop.
        if (i !== rideAt) {
          if (i > 0 && !v.calm) rider.hop?.animate([{ translate: '0 0' }, { translate: `0 ${-geo.s * 0.34}px` }, { translate: '0 0' }], { duration: 340, easing: 'ease-in-out' })
          rideAt = i
        }
      } else if (voiced || warm) {
        tx = geo.left + geo.width * progress(L.t, phase === 'warmup' ? 1 : n)
        ty = geo.y(chao)
        k = 22
      } else if (v.result) {
        ;[tx, ty] = restOf(geo, waves, v.result)
      } else if (phase === 'warmup') {
        tx = geo.left
        ty = geo.y(3)
      } else {
        ;[tx, ty] = startOf(geo, waves)
      }
      if (!ride) rideAt = -1
      const on = ride?.startedAt ? ride.index : -1
      if (on !== lit) {
        lit = on
        els.root.current?.querySelectorAll('.tr-surf-cards li').forEach((li, i) => li.toggleAttribute('data-on', i === on))
      }

      const jumped = p.x < 0 || geo !== lastGeo
      lastGeo = geo
      if (jumped) {
        p.x = tx
        p.y = ty
        p.vx = p.vy = p.tilt = 0
      } else {
        const ex = 1 - Math.exp(-k * dt)
        const x = p.x + (tx - p.x) * ex
        const y = p.y + (ty - p.y) * ex
        const soft = 1 - Math.exp(-14 * dt)
        p.vx += ((x - p.x) / dt - p.vx) * soft
        p.vy += ((y - p.y) / dt - p.vy) * soft
        p.x = x
        p.y = y
      }
      const riding = !!ride?.startedAt || voiced || warm
      const lean = v.calm || !riding ? 0 : clamp(Math.atan2(p.vy, Math.max(Math.abs(p.vx), 260)) * 46, -28, 28)
      p.tilt += (lean - p.tilt) * (1 - Math.exp(-12 * dt))
      rider.root.style.transform = `translate3d(${(p.x - geo.s / 2).toFixed(1)}px, ${(p.y - geo.s * 1.1).toFixed(1)}px, 0) rotate(${p.tilt.toFixed(1)}deg)`

      // His tentacles stream behind him.
      const speed = Math.hypot(p.vx, p.vy)
      const mood = riding ? 'happy' : v.mood
      if (speed > 14 || riding) settling = now + 320
      // His drawing is redone 30 times a second, his place 60: a cartoon needs no more.
      owed += dt
      if ((mood !== shownMood || (now < settling && owed > 0.028)) && !v.calm) {
        rider.drive({ legs: 'stand', tip: [clamp(-p.vx * 0.035, -12, 12), clamp(-p.vy * 0.035, -12, 13)], q: clamp(p.vy * 0.0003, -0.08, 0.1), eye: mood }, Math.min(owed, 0.05))
        owed = 0
        shownMood = mood
      }

      const fx = els.fx.current
      if (fx && !v.calm) {
        const sounding = voiced && L.chao != null
        if (sounding && !heard) fx.splash(p.x, p.y, 10, geo.s * 0.55)
        heard = sounding
        if (riding && speed > 50 && now - bubbleAt > 75) {
          bubbleAt = now
          fx.bubble(p.x - geo.s * 0.48, p.y + 2)
        }
      }

      // The pearl of a third tone lights when he reaches down to it.
      for (let i = 0; i < n; i++) {
        const gem = gemOf(geo, i, waves[i])
        if (!gem) continue
        const el = els.root.current?.querySelector<HTMLElement>(`[data-gem="${i}"]`)
        if (!el) continue
        if (riding && Math.abs(p.x - gem.x) < geo.s * 0.4 && p.y > gem.y - gem.size - geo.s * 0.16) {
          if (!el.hasAttribute('data-lit')) {
            el.setAttribute('data-lit', '')
            if (!v.calm) fx?.splash(gem.x, gem.y - gem.size, 8, geo.s * 0.4)
          }
        } else if (!riding && !v.result) el.removeAttribute('data-lit')
      }

      // The learner's foam line.
      const trail = els.trail.current
      if (trail) {
        const live = !v.demo && (phase === 'voiced' || phase === 'warmup')
        const size = live ? L.trail.length : 0
        if (size !== trailSeen) {
          trailSeen = size
          const d = size ? trailPath(geo, L.trail, phase === 'warmup' ? 1 : n) : ''
          for (const path of trail.children) path.setAttribute('d', d)
        }
      }

      // In steps of a tenth, so the chip is restyled only when it moves.
      const level = Math.min(1, L.level).toFixed(1)
      if (level !== loud && els.level.current) els.level.current.style.setProperty('--level', (loud = level))

      const listening = phase === 'ready' || phase === 'voiced' || phase === 'warmup'
      const still = Math.abs(tx - p.x) < 0.4 && Math.abs(ty - p.y) < 0.4 && Math.abs(p.tilt) < 0.3 && speed < 4 && now >= settling
      if (onScreen.current && (listening || v.demo || !still)) frame = requestAnimationFrame(run)
    }

    wake.current = () => {
      if (frame || !onScreen.current) return
      last = performance.now() - 16
      frame = requestAnimationFrame(run)
    }
    const watch = new IntersectionObserver(([e]) => {
      onScreen.current = e.isIntersecting
      if (e.isIntersecting) wake.current()
      else {
        cancelAnimationFrame(frame)
        frame = 0
      }
      els.root.current?.toggleAttribute('data-off', !e.isIntersecting)
    })
    if (els.root.current) watch.observe(els.root.current)
    wake.current()
    return () => {
      watch.disconnect()
      cancelAnimationFrame(frame)
      frame = 0
    }
  }, [])

  useEffect(() => wake.current(), [view.geo, view.waves, view.phase, view.demo, view.result, view.mood])
  return pos
}
