// The one trick each persona can do (bible, section 9). Loaded with the soul. A trick moves the drawing on the seat,
// pulls faces and may set small things down beside it (never over words or buttons); it undoes all of it when it ends,
// or at once when the seat goes, he is picked up, a dialog covers him or the tab is hidden.
import { prefersReducedMotion } from '../../hooks/useSwipe'
import { isModalOpen } from '../../utils/useModalA11y'
import { getLearnData } from '../../learn/srs'
import { puff } from '../soul/ink'
import type { SoulMood } from '../soul/rig'
import { getCast } from './duty'
import { whatIsTrue } from './know'
import { loaded } from './people'
import type { Act, Trick } from './trick/kit'

export interface Stage {
  /** The seat's element; the trick may animate it and must leave it as it was. */
  seat: HTMLElement
  /** Pull a face for as long as the trick lasts. */
  pose: (mood: SoulMood | null) => void
  /** Where its words go, if it has any. */
  say?: (text: string) => void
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

/**
 * Where his words go, bubble or no bubble: a trick starts in silence and ends with a line, and what it holds up must
 * not be lying there by then.
 */
function wordsAt(seat: HTMLElement): { left: number; top: number; right: number; bottom: number } | null {
  const said = seat.closest('.td-hero')?.querySelector('.td-says')
  if (said) return said.getBoundingClientRect()
  const corner = seat.closest<HTMLElement>('.cp')
  if (!corner) return null
  const r = seat.getBoundingClientRect()
  const toLeft = corner.dataset.side === 'right'
  if (corner.dataset.beside === undefined) return { left: toLeft ? r.right - 280 : r.left, right: toLeft ? r.right : r.left + 280, top: r.top - 96, bottom: r.top }
  return { left: toLeft ? r.left - 300 : r.right, right: toLeft ? r.left : r.right + 300, top: r.bottom - 90, bottom: r.bottom }
}

// ---------- playing one ----------

const CUT = Symbol('cut')

async function perform(trick: Trick, id: number, { seat, pose, say }: Stage): Promise<void> {
  const box = seat.getBoundingClientRect()
  const k = Math.max(0.6, Math.min(1.25, box.height / 96))
  const layer = document.createElement('div')
  // In the land it is always the light theme (tokens.css).
  layer.className = `cast-stage${seat.closest('.lit') ? ' lit' : ''}`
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
    know: whatIsTrue(getLearnData(), getCast(), id, Date.now()),
    say: (text) => {
      if (!cut) say?.(text)
    },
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
      const words = say && wordsAt(seat)
      return spots.find(([x, y]) => {
        const left = r.left + r.width / 2 + (x - w / 2) * k
        const top = r.top + r.height / 2 + (y - h / 2) * k
        if (words && left < words.right && left + w * k > words.left && top < words.bottom && top + h * k > words.top) return false
        return clear(seat, left, top, w * k, h * k)
      }) ?? null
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
  const trick = loaded(id)?.trick
  const seat = stage.seat.matches('.seat') ? stage.seat : (stage.seat.querySelector<HTMLElement>('.seat') ?? stage.seat)
  // Peeking round the edge of a phone: half a trick is no trick.
  const { left, right } = seat.getBoundingClientRect()
  if (left < -4 || right > window.innerWidth + 4) return false
  if (!trick || busy || document.hidden || seat.dataset.away !== undefined || !seat.querySelector(`[data-cast="${id}"]`)) return false
  busy = true
  void perform(trick, id, { ...stage, seat }).catch(() => {}).finally(() => {
    busy = false
    stage.pose(null)
  })
  return true
}
