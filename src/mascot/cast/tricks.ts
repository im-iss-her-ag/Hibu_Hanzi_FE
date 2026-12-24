// The one trick each persona can do (bible, section 9). Loaded with the soul. A trick moves the drawing on the seat,
// pulls faces and may set small things down beside it (never over words or buttons); it undoes all of it when it ends,
// or at once when the seat goes, he is picked up, a dialog covers him or the tab is hidden.
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { isModalOpen } from '../../utils/useModalA11y'
import { puff } from '../soul/ink'
import type { SoulMood } from '../soul/rig'

export interface Stage {
  /** The seat's element; the trick may animate it and must leave it as it was. */
  seat: HTMLElement
  /** Pull a face for as long as the trick lasts. */
  pose: (mood: SoulMood | null) => void
}

type Spot = readonly [dx: number, dy: number]

/** What a trick is given to play with. Every `await` on it ends the trick there if it has been cut short. */
interface Act {
  /** The height he is drawn at, over the usual 96 px: distances and props follow it. */
  k: number
  pose: (mood: SoulMood | null) => void
  wait: (ms: number) => Promise<void>
  /** Animate and wait for the end; the last frame stays until the trick is over. */
  move: (el: Element, frames: Keyframe[], ms: number, easing?: string) => Promise<void>
  /** The persona's drawing on the seat. */
  body: Element
  seat: HTMLElement
  /**
   * The first of these places (of his centre, in px from the middle of the seat, at 96 px tall) where a box this big
   * covers nothing to read or press. null = nowhere: do it on the spot.
   */
  room: (width: number, height: number, spots: readonly Spot[]) => Spot | null
  /** A small drawing on the page, centred at a place measured like `room`. */
  put: (at: Spot, width: number, height: number, svg: string) => HTMLElement
  smoke: (at: Spot) => void
}
type Trick = (act: Act) => Promise<void>

const px = ([x, y]: Spot) => `${x}px ${y}px`
const HOME: Spot = [0, 0]
/** Beside the seat, a little up or down: where there is usually air. */
const BESIDE: readonly Spot[] = [[-62, 6], [62, 6], [-54, -40], [54, -40], [0, -66]]
const LOW: readonly Spot[] = [[62, 30], [-62, 30], [60, -6], [-60, -6], [-44, 22], [44, 26]]

const BUN = '<path class="rig-cream cast-bun-edge" d="M3 27C3 14 11 6 20 6s17 8 17 21c0 5-4 7-9 7H12c-5 0-9-2-9-7Z"/><path class="rig-crease" d="M16 11q4 5 8 0M20 6v7"/><circle class="rig-red" cx="20" cy="6" r="3"/>'
const POT = '<path class="cast-ink" d="M10 14h20l3 6c2 3 3 6 3 9 0 6-4 9-9 9H16c-5 0-9-3-9-9 0-3 1-6 3-9Z"/><rect class="rig-red" x="9" y="8" width="22" height="8" rx="3"/><path class="cast-streak" d="M13 24q-2 5 1 8"/>'
const CARD = '<rect class="cast-paper" x="6" y="4" width="28" height="34" rx="4"/><path class="rig-red-line" d="M13 14h14M13 22h14M13 30h8"/>'
const STAR = '<path class="cast-star" d="m20 5 4.500 9.500 10.500 1.500-7.500 7.500 2 10.500-9.500-5-9.500 5 2-10.500L5 16l10.500-1.500Z"/>'
const SCARF = '<path class="cast-violet" d="M4 16c10-8 20 6 32 0l-3 12c-12 8-20-6-31 1l5-7Z"/>'
const BUBBLE = '<circle class="cast-drop-bubble" cx="20" cy="20" r="12"/><path class="cast-shine" d="M13 17q2-5 7-6"/>'
const TICK = '<path class="cast-nod-marks" d="m8 22 8 8 16-18"/>'

const TRICKS: Partial<Record<number, Trick>> = {
  // Bà Nội slips you a dumpling.
  2: async (a) => {
    const at = a.room(40, 36, LOW)
    a.pose('tender')
    await a.move(a.body, [{ scale: '1 1' }, { scale: '1.08 0.9', offset: 0.6 }, { scale: '0.96 1.05' }, { scale: '1 1' }], 420)
    const bun = a.put(at ?? [0, 34], 40, 40, BUN)
    const from: Spot = at ? [-at[0] * 0.6, -at[1] * 0.6] : [0, -14]
    await a.move(bun, [{ translate: px(from), scale: '0.3' }, { translate: px([from[0] / 2, from[1] - 26]), scale: '1.1', offset: 0.55 }, { translate: '0 0', scale: '1.2 0.82', offset: 0.85 }, { translate: '0 0', scale: '1 1' }], 560, 'ease-in-out')
    a.pose('own')
    await a.wait(1300)
    await a.move(bun, [{ scale: '1', opacity: 1 }, { scale: '1.25', opacity: 1, offset: 0.3 }, { translate: px(from), scale: '0.2', opacity: 0 }], 420, 'ease-in')
  },
  // Bố goes behind the paper; it shakes; one nod.
  3: async (a) => {
    a.pose('shy')
    await a.wait(500)
    for (let i = 0; i < 2; i++) await a.move(a.body, [{ translate: '0 0' }, { translate: '0 -3px' }, { translate: '0 1px' }, { translate: '0 -2px' }, { translate: '0 0' }], 380)
    await a.wait(420)
    a.pose('own')
    await a.wait(1300)
  },
  // Cô Giáo raps the ruler: three ticks.
  11: async (a) => {
    a.pose('nag')
    const spots: Spot[] = [[-52, -34], [-62, -6], [-56, 22]]
    const at = a.room(26, 80, [[-58, -6]]) ? spots : a.room(26, 80, [[62, -6]]) ? spots.map(([x, y]): Spot => [-x, y]) : []
    for (let i = 0; i < 3; i++) {
      await a.move(a.body, [{ rotate: '0deg' }, { rotate: '-6deg', offset: 0.4 }, { rotate: '5deg', offset: 0.7 }, { rotate: '0deg' }], 300)
      if (at[i]) void a.move(a.put(at[i], 24, 24, TICK), [{ scale: '0.2', opacity: 0 }, { scale: '1.2', opacity: 1, offset: 0.6 }, { scale: '1', opacity: 1 }], 220).catch(() => {})
    }
    a.pose('own')
    await a.wait(1300)
  },
  // Sếp Tổng swings the chair round, and takes his time swinging it back.
  24: async (a) => {
    const turn = async (mood: SoulMood, ms: number) => {
      await a.move(a.body, [{ scale: '1 1' }, { scale: '0.08 1.04' }], ms, 'ease-in')
      a.pose(mood)
      await a.move(a.body, [{ scale: '0.08 1.04' }, { scale: '1.08 0.96', offset: 0.75 }, { scale: '1 1' }], ms + 60, 'ease-out')
    }
    await turn('back', 130)
    await a.wait(1100)
    await turn('own', 300)
    await a.wait(1200)
  },
  // Vô Ảnh is gone, and is over there; now and then without the scarf.
  32: async (a) => {
    const at = a.room(70, 78, [[-60, 2], [60, 2], [-40, -52], [40, -52], [-30, 10], [30, 10]])
    const jump = async (from: Spot, to: Spot, mood: SoulMood) => {
      a.smoke(from)
      await a.move(a.body, [{ opacity: 1, scale: '1', translate: px(from) }, { opacity: 0, scale: '0.6 1.15', translate: px(from) }], 130)
      await a.wait(110)
      a.pose(mood)
      a.smoke(to)
      await a.move(a.body, [{ opacity: 0, scale: '1.2 0.8', translate: px(to) }, { opacity: 1, scale: '1', translate: px(to) }], 150)
    }
    const to: Spot = at ? [at[0] * a.k, at[1] * a.k] : HOME
    await jump(HOME, to, 'own')
    await a.wait(850)
    if (!at || Math.random() > 0.5) return jump(to, HOME, 'idle')
    // Left behind.
    const scarf = a.put([at[0], at[1] + 26], 64, 64, SCARF)
    a.seat.dataset.bare = ''
    await jump(to, HOME, 'idle')
    void a.move(scarf, [{ translate: '0 -10px', rotate: '-8deg' }, { translate: '0 8px', rotate: '10deg' }], 700, 'ease-out').catch(() => {})
    await a.wait(520)
    a.pose('oops')
    await a.wait(450)
    await jump(HOME, to, 'oops')
    scarf.remove()
    delete a.seat.dataset.bare
    await a.wait(220)
    await jump(to, HOME, 'idle')
  },
  // Đạo Trưởng drifts off without noticing.
  33: async (a) => {
    const at = a.room(70, 80, [[-46, -38], [46, -38], [0, -52], [-52, 0], [52, 0], [-30, -8], [30, -8]])
    const far = px(at ? [at[0] * a.k, at[1] * a.k] : [0, -10])
    a.pose('own')
    await a.move(a.body, [{ translate: '0 0', rotate: '0deg' }, { translate: far, rotate: `${at && at[0] > 0 ? 12 : -12}deg` }], 2100, 'cubic-bezier(.45,0,.75,.6)')
    a.pose('scared')
    await a.wait(360)
    a.pose('zoom')
    await a.move(a.body, [{ translate: far }, { translate: '0 3px', scale: '1.1 0.88', offset: 0.75 }, { translate: '0 0', scale: '1 1' }], 380, 'ease-in')
    a.pose('shy')
    await a.wait(600)
  },
  // Tu La snatches something that was not his, and shows it off.
  42: async (a) => {
    const at = a.room(36, 40, BESIDE)
    const card = at && a.put(at, 40, 42, CARD)
    if (card) await a.move(card, [{ scale: '0.3', opacity: 0 }, { scale: '1', opacity: 1 }], 220)
    a.pose('charge')
    await a.wait(320)
    a.pose('own')
    if (at && card) {
      await a.move(a.body, [{ translate: '0 0' }, { translate: px([at[0] * 0.5 * a.k, at[1] * 0.5 * a.k]), scale: '1.1 0.92' }], 140, 'ease-in')
      await Promise.all([
        a.move(a.body, [{ translate: px([at[0] * 0.5 * a.k, at[1] * 0.5 * a.k]) }, { translate: '0 0' }], 260, 'ease-out'),
        a.move(card, [{ translate: '0 0', rotate: '0deg' }, { translate: px([-at[0] * 0.55 * a.k, -at[1] * 0.55 * a.k + 24 * a.k]), rotate: '-18deg' }], 260, 'ease-out'),
      ])
    }
    await a.wait(1500)
  },
  // Mèo pushes a small thing off the edge, looks at you, pushes again.
  54: async (a) => {
    const at = a.room(56, 36, [[58, 30], [-58, 30], [-46, 34], [46, 34]])
    const side = at && at[0] < 0 ? -1 : 1
    const pot = at && a.put([at[0] - side * 6, at[1]], 36, 40, POT)
    if (pot) await a.move(pot, [{ scale: '0.4', opacity: 0 }, { scale: '1', opacity: 1 }], 220)
    const push = async (from: number, to: number) => {
      const lean = a.move(a.body, [{ translate: '0 0', rotate: '0deg' }, { translate: `${side * 9 * a.k}px 0`, rotate: `${side * 11}deg`, offset: 0.45 }, { translate: '0 0', rotate: '0deg' }], 460)
      await a.wait(200)
      if (pot) await a.move(pot, [{ translate: `${side * from}px 0` }, { translate: `${side * to}px 0` }], 150, 'ease-out')
      await lean
    }
    await push(0, 8)
    a.pose('own')
    await a.wait(900)
    a.pose('idle')
    await push(8, 16)
    if (pot) await a.move(pot, [{ translate: `${side * 16}px 0`, rotate: '0deg', opacity: 1 }, { translate: `${side * 24}px 6px`, rotate: `${side * 40}deg`, opacity: 1, offset: 0.3 }, { translate: `${side * 30}px 46px`, rotate: `${side * 150}deg`, opacity: 0 }], 520, 'ease-in')
    a.pose('own')
    await a.wait(700)
  },
  // Cá forgets, blows a few bubbles, and is delighted to meet you.
  62: async (a) => {
    a.pose('sleepy')
    await a.wait(700)
    const spots: Spot[] = [[40, -34], [52, -54], [-44, -46]]
    spots.forEach((s, i) => {
      if (!a.room(24, 24, [s])) return
      const b = a.put(s, 16 + i * 5, 16 + i * 5, BUBBLE)
      void a.move(b, [{ translate: '0 18px', scale: '0.2', opacity: 0 }, { translate: '0 0', scale: '1', opacity: 1, offset: 0.4 }, { translate: '0 -14px', scale: '1.15', opacity: 0 }], 1300 + i * 200, 'ease-out').catch(() => {})
    })
    a.pose('own')
    await a.wait(800)
    a.pose('wave')
    await a.move(a.body, [{ translate: '0 0' }, { translate: '0 -12px', scale: '0.94 1.08' }, { translate: '0 0', scale: '1.08 0.92' }, { translate: '0 0', scale: '1 1' }], 420)
    await a.wait(1000)
  },
  // Ngựa Non bolts, cannot stop, skids, neighs about it.
  72: async (a) => {
    const at = a.room(70, 80, [[-58, 0], [58, 0], [-34, 4], [34, 4]])
    const far = at ? at[0] * a.k : 0
    a.pose('charge')
    await a.move(a.body, [{ rotate: '0deg' }, { rotate: `${far > 0 ? -9 : 9}deg` }], 260)
    a.pose('zoom')
    if (at) {
      await a.move(a.body, [{ translate: '0 0', rotate: '0deg' }, { translate: `${far * 1.1}px 0`, rotate: `${far > 0 ? 16 : -16}deg`, offset: 0.7 }, { translate: `${far}px 0`, rotate: `${far > 0 ? -18 : 18}deg`, scale: '1.1 0.9' }], 320, 'ease-in')
      await a.move(a.body, [{ translate: `${far}px 0`, rotate: `${far > 0 ? -18 : 18}deg` }, { translate: `${far}px 0`, rotate: '0deg' }], 220, 'ease-out')
    }
    a.pose('own')
    await a.wait(1100)
    a.pose('happy')
    await a.move(a.body, [{ translate: `${far}px 0` }, { translate: `${far / 2}px -14px` }, { translate: '0 0' }], 380, 'ease-in-out')
    await a.wait(300)
  },
  // Chị Nguyệt rocks the crescent and very nearly nods off.
  82: async (a) => {
    a.pose('sleepy')
    await a.move(a.body, [{ rotate: '0deg' }, { rotate: '-15deg', offset: 0.22 }, { rotate: '13deg', offset: 0.5 }, { rotate: '-9deg', offset: 0.74 }, { rotate: '0deg' }], 2300, 'ease-in-out')
    a.pose('own')
    await a.wait(1400)
  },
  // Ngôi Sao lights small ones around herself, one after the other.
  91: async (a) => {
    a.pose('own')
    const spots: Spot[] = [[-56, 4], [-44, -40], [44, -40], [56, 4]]
    for (const s of spots) {
      if (!a.room(22, 22, [s])) continue
      void a.move(a.put(s, 22, 22, STAR), [{ scale: '0', rotate: '-90deg' }, { scale: '1.3', rotate: '10deg', offset: 0.6 }, { scale: '1', rotate: '0deg' }], 340).catch(() => {})
      await a.wait(260)
    }
    await a.wait(500)
    await a.move(a.body, [{ scale: '1 1' }, { scale: '1.08 0.92', offset: 0.3 }, { translate: '0 -10px', scale: '0.95 1.06', offset: 0.65 }, { translate: '0 0', scale: '1 1' }], 520)
    await a.wait(500)
  },
}

// ---------- room for it ----------

const CONTROLS = 'button, a, input, textarea, select, label, summary, [role="button"], [role="tab"], canvas, img, .tabbar'

/** Nothing to read or press under this box (viewport px). */
function clear(seat: HTMLElement, left: number, top: number, width: number, height: number): boolean {
  if (left < 0 || top < 0 || left + width > window.innerWidth || top + height > window.innerHeight) return false
  const found = new Set<Element>()
  for (const x of [0, 0.5, 1]) {
    for (const y of [0, 0.5, 1]) {
      const el = document.elementsFromPoint(left + x * width, top + y * height).find((e) => !seat.contains(e))
      if (!el) continue
      if (el.closest(CONTROLS) && !el.contains(seat)) return false
      found.add(el)
    }
  }
  const range = document.createRange()
  for (const el of found) {
    const walk = document.createTreeWalker(el, NodeFilter.SHOW_TEXT)
    for (let node = walk.nextNode(), seen = 0; node && seen < 120; node = walk.nextNode(), seen++) {
      if (!node.textContent?.trim() || seat.contains(node)) continue
      range.selectNodeContents(node)
      for (const r of range.getClientRects()) {
        if (r.width > 1 && r.left < left + width && r.right > left && r.top < top + height && r.bottom > top) return false
      }
    }
  }
  return true
}

// ---------- playing one ----------

const CUT = Symbol('cut')

async function perform(trick: Trick, { seat, pose }: Stage): Promise<void> {
  const box = seat.getBoundingClientRect()
  const k = Math.max(0.6, Math.min(1.25, box.height / 96))
  const layer = document.createElement('div')
  layer.className = 'cast-stage'
  layer.setAttribute('aria-hidden', 'true')
  document.body.append(layer)

  let cut = false
  const cuts = new Set<() => void>()
  const running: Animation[] = []
  const stop = () => {
    cut = true
    cuts.forEach((c) => c())
  }
  const gone = () => !seat.isConnected || seat.dataset.away !== undefined || document.hidden || (isModalOpen() && !seat.closest('dialog, [role="dialog"]'))
  // Every frame: still there? And keep the small things beside him while the page scrolls.
  let raf = 0
  const follow = () => {
    if (gone()) return stop()
    const r = seat.getBoundingClientRect()
    layer.style.translate = `${r.left + r.width / 2}px ${r.top + r.height / 2}px`
    raf = requestAnimationFrame(follow)
  }
  follow()

  const guard = <T>(work: Promise<T>): Promise<T> =>
    new Promise((done, fail) => {
      if (cut) return fail(CUT)
      const c = () => fail(CUT)
      cuts.add(c)
      work.then(done, fail).finally(() => cuts.delete(c))
    })
  let timer = 0
  const act: Act = {
    k,
    seat,
    body: seat.querySelector('.seat-pose') ?? seat,
    pose,
    wait: (ms) => guard(new Promise((done) => (timer = window.setTimeout(done, ms)))),
    move: (el, frames, ms, easing = 'ease-in-out') => {
      if (cut) return Promise.reject(CUT)
      const a = el.animate(frames, { duration: ms, easing, fill: 'forwards' })
      running.push(a)
      return guard(a.finished.then(() => {}))
    },
    room: (w, h, spots) => {
      const r = seat.getBoundingClientRect()
      return spots.find(([x, y]) => clear(seat, r.left + r.width / 2 + (x - w / 2) * k, r.top + r.height / 2 + (y - h / 2) * k, w * k, h * k)) ?? null
    },
    put: ([x, y], w, h, svg) => {
      const el = document.createElement('span')
      el.style.cssText = `left:${(x - w / 2) * k}px;top:${(y - h / 2) * k}px;width:${w * k}px;height:${h * k}px`
      el.innerHTML = `<svg viewBox="0 0 40 40" focusable="false">${svg}</svg>`
      layer.append(el)
      return el
    },
    smoke: ([x, y]) => {
      const r = seat.getBoundingClientRect()
      puff(r.left + r.width / 2 + x, r.top + r.height / 2 + y, r.height * 0.8)
    },
  }

  try {
    if (prefersReducedMotion()) {
      // Nothing moves: the face only he makes, for a moment.
      pose('own')
      await act.wait(1600)
    } else await trick(act)
  } catch (e) {
    if (e !== CUT) throw e
  } finally {
    cancelAnimationFrame(raf)
    window.clearTimeout(timer)
    running.forEach((a) => a.cancel())
    layer.remove()
    delete seat.dataset.bare
  }
}

let busy = false
/** Plays the trick of this persona. false = none yet, he is not the one drawn there, or one is still running. */
export function playTrick(id: number, stage: Stage): boolean {
  const trick = TRICKS[id]
  const seat = stage.seat.matches('.seat') ? stage.seat : (stage.seat.querySelector<HTMLElement>('.seat') ?? stage.seat)
  if (!trick || busy || document.hidden || seat.dataset.away !== undefined || !seat.querySelector(`[data-cast="${id}"]`)) return false
  busy = true
  void perform(trick, { seat, pose: stage.pose }).catch(() => {}).finally(() => {
    busy = false
    stage.pose(null)
  })
  return true
}
