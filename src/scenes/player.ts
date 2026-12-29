/** Plays one scene of docs/muc-nhan-vat in an element: the character flows into squids, they act, it flows back. */
import latin from '@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-700-normal.woff2?url'
import vietnamese from '@fontsource/be-vietnam-pro/files/be-vietnam-pro-vietnamese-700-normal.woff2?url'
import { core as loadCore, css as drawingCss, files, net as loadNet, sets } from 'virtual:scene-files'
import { chunk } from './chunk'
import type { SceneOptions, ScenePlayer } from './index'

type Paths = Record<string, { net: string[] }>
export interface SceneEnv {
  CHU: Paths
  NET_THEM: Record<string, string[]>
  /** Where this player's SVG ids start. */
  ids: number
}

/* The parts of khung.js used here. */
interface Squid {
  lo: unknown
  lacTheo(pose: unknown, dt: number): [number, number]
}
interface Stage {
  K: { D: number; yenAnh?: number }
  L: Record<'chu' | 'bien', SVGElement>
  vai: Record<string, { m: Squid }>
  lac: Record<string, Float32Array>
  svg: SVGElement
  vao(hanzi: string): void
  nuong(): void
  moiThe(ta: number): Record<string, unknown>
  ve(at: { u: number; ta: number; ve?: number }): void
}
export interface Core {
  CHU: Paths
  San: new (parent: Element, style: string) => Stage
  GIO: { chay: number; ve: number }
  muot(u: number): number
  ghepNet(...args: unknown[]): { lom: boolean }[]
  catNgoai(...args: unknown[]): boolean
}

/** Seconds the character stands before it starts to flow. */
const STAND = 0.25
/** Longest run of work, in ms, before the page gets a turn. */
const SLICE = 24
const INK = '#1d1a16'
/** Size and drop (in the 1024 square) of the resting character: those of Nét (padding 11 %, .st-writer-align). */
const REST = { scale: 0.78 * 1.06, drop: 56 }

/*
 * What the app adds to the drawing's own stylesheet (kieu.css). Kept in this chunk rather than in a .css
 * file: a stylesheet that failed to load once would not be asked for again.
 * The bubbles are set in bold, in a family of their own: a 700 face of 'Be Vietnam Pro' would change
 * every bold word of the app once a scene had been watched.
 */
const face = (url: string, range: string) => `@font-face{font-family:'Muc Scene';font-weight:700;src:url("${url}") format('woff2');unicode-range:${range}}`
const appCss = [
  face(vietnamese, 'U+0102-0103,U+0110-0111,U+0128-0129,U+0168-0169,U+01A0-01A1,U+01AF-01B0,U+1EA0-1EF9'),
  face(latin, 'U+0000-00FF,U+2000-206F'),
  '.muc-scene{width:100%;height:100%;border-radius:inherit;overflow:hidden}',
  '.muc-scene svg.san.mau{border-radius:inherit}',
  ".muc-scene .san text{font-family:'Muc Scene','Be Vietnam Pro',system-ui,sans-serif!important}",
  // The square behind already has its guide lines.
  '.muc-scene .san .ke{display:none}',
].join('\n')

let serial = 0

function pause(signal: AbortSignal) {
  return new Promise<void>((done, fail) => {
    const channel = new MessageChannel()
    channel.port1.onmessage = () => {
      channel.port1.close()
      if (signal.aborted) fail(signal.reason)
      else done()
    }
    channel.port2.postMessage(null)
  })
}

/** Returns a function to await inside loops: it lets the page breathe once a slice is used up. */
function pacer(signal: AbortSignal) {
  let since = performance.now()
  return async (now = false) => {
    if (!now && performance.now() - since < SLICE) return
    await pause(signal)
    since = performance.now()
  }
}

/** The engine with just the files this character needs, fresh every time: files change shared tables. */
export async function loadScene(hanzi: string, strokes: string[], signal: AbortSignal): Promise<Core> {
  const row = sets.find((s) => s[2].includes(hanzi))
  if (!row) throw new Error(`no scene for ${hanzi}`)
  const [wanted, extra] = row
  const [engine, net, ...groups] = await Promise.all([
    chunk(loadCore),
    extra ? chunk(loadNet) : null,
    ...wanted.split(' ').filter(Boolean).map((i) => chunk(files[Number(i)])),
  ])
  signal.throwIfAborted()
  // Some files read their own character while they load: its strokes go in before they run.
  const env: SceneEnv = { CHU: { [hanzi]: { net: strokes } }, NET_THEM: {}, ids: (serial += 1e6) }
  for (const c of extra) {
    if (net?.CHU[c]) env.CHU[c] = net.CHU[c]
    if (net?.NET_THEM[c]) env.NET_THEM[c] = net.NET_THEM[c]
  }
  const breathe = pacer(signal)
  await breathe(true)
  const core = engine.default(env)
  for (const group of groups) {
    await breathe()
    group.default(core)
  }
  return core
}

/**
 * The same as `new San(parent, 'mau').vao(hanzi)`, in small tasks. Its two slow parts are matching the
 * strokes to the bodies (nearly all of it in catNgoai) and nuong(), which runs the springs over the whole scene.
 */
export async function buildStage(core: Core, parent: Element, hanzi: string, signal: AbortSignal): Promise<Stage> {
  class Unbaked extends core.San {
    nuong() {}
  }
  const breathe = pacer(signal)
  const { ghepNet, catNgoai } = core

  // A dry run on a spare stage, only to learn what vao() asks ghepNet for.
  const calls: unknown[][] = []
  core.ghepNet = (...args) => (calls.push(args), [])
  await breathe(true)
  const spare = new Unbaked(parent, 'mau')
  spare.vao(hanzi)
  spare.svg.remove()

  const matched: { lom: boolean }[][] = []
  for (const args of calls) {
    await breathe(true)
    const asked: unknown[][] = []
    core.catNgoai = (...q) => (asked.push(q), false)
    const parts = ghepNet(...args)
    core.catNgoai = catNgoai
    for (let i = 0; i < parts.length; i++) {
      await breathe()
      parts[i].lom = catNgoai(...asked[i])
    }
    matched.push(parts)
  }

  await breathe(true)
  let next = 0
  core.ghepNet = () => matched[next++]
  const stage = new Unbaked(parent, 'mau')
  stage.vao(hanzi)
  core.ghepNet = ghepNet

  // San.nuong(), with breaks.
  const frames = Math.ceil(stage.K.D * 60) + 2
  stage.lac = {}
  for (const k in stage.vai) {
    stage.lac[k] = new Float32Array(frames * 2)
    stage.vai[k].m.lo = null
  }
  for (let i = 0; i < frames; i++) {
    await breathe()
    const poses = stage.moiThe(Math.min(i / 60, stage.K.D - 0.001))
    for (const k in stage.vai) stage.lac[k].set(stage.vai[k].m.lacTheo(poses[k], 1 / 60), i * 2)
  }
  // Showing the stage and drawing its first frame get a task of their own.
  await breathe(true)
  return stage
}

function addStyle() {
  if (document.querySelector('style[data-muc-scene]')) return
  const style = document.createElement('style')
  style.dataset.mucScene = ''
  style.textContent = `${drawingCss}\n${appCss}`
  document.head.append(style)
}

/** Bubbles measure their words while the scene is built, so the face has to be there first. */
function fontReady() {
  const face = document.fonts.load('700 60px "Muc Scene"', 'Mực ơi').catch(() => [])
  return Promise.race([face, new Promise((done) => setTimeout(done, 3000))])
}

export async function mountScene(host: HTMLElement, hanzi: string, strokes: string[], { signal, onEnd }: SceneOptions): Promise<ScenePlayer> {
  signal.throwIfAborted()
  addStyle()
  const [core] = await Promise.all([loadScene(hanzi, strokes, signal), fontReady()])
  signal.throwIfAborted()

  // Built off screen but rendered: text cannot be measured in a hidden element, and the host may be one.
  const room = document.createElement('div')
  room.style.cssText = 'position:fixed;left:-9999px;top:0;width:300px;height:300px;visibility:hidden;pointer-events:none'
  const root = document.createElement('div')
  root.className = 'muc-scene'
  room.append(root)
  document.body.append(room)
  let stage: Stage
  try {
    stage = await buildStage(core, root, hanzi, signal)
    signal.throwIfAborted()
    host.append(root)
  } finally {
    room.remove()
  }

  const { GIO, muot } = core
  const paper = stage.svg.querySelector<SVGElement>('.nen')!

  // At rest the square behind shows through and the character has the theme's ink; the paper comes in
  // as the ink starts to move, and the ink turns to the scene's own (no flash in the dark theme).
  const tint = (u: number) => {
    paper.style.opacity = String(muot(u / 0.45))
    const k = muot((u - 0.05) / 0.35)
    const colour = k < 1 ? `color-mix(in srgb, ${INK} ${Math.round(k * 100)}%, var(--ink, ${INK}))` : ''
    // It rests at the size it has in the other modes and grows to the scene's as it melts.
    const m = muot(u / 0.5)
    const grown = `translate(512 ${512 + REST.drop * (1 - m)}) scale(${REST.scale + (1 - REST.scale) * m}) translate(-512 -512)`
    for (const g of [stage.L.chu, stage.L.bien]) {
      g.setAttribute('transform', grown)
      if (colour) g.style.setProperty('--muc', colour)
      else g.style.removeProperty('--muc')
    }
  }
  const show = (u: number, ta: number, back = 0) => {
    stage.ve({ u, ta, ve: back })
    tint(u)
  }
  /** Draws second t of the single run; true once it is over. */
  const draw = (t: number) => {
    const { D } = stage.K
    if (t < STAND) show(0, 0)
    else if ((t -= STAND) < GIO.chay) show(t / GIO.chay, 0)
    else if ((t -= GIO.chay) < D) show(1, t)
    else if ((t -= D) < GIO.ve) show(1 - t / GIO.ve, D, 1)
    else {
      show(0, 0)
      return true
    }
    return false
  }

  const still = matchMedia('(prefers-reduced-motion: reduce)').matches
  let time = 0
  let last = 0
  let frame = 0
  let playing = false
  let over = false
  let gone = false

  const tick = (now: number) => {
    // A frame counts for at most 0.05 s, so a hidden tab (no frames at all) resumes where it was.
    time += Math.min(0.05, Math.max(0, (now - last) / 1000))
    last = now
    over = draw(time)
    if (!over) {
      frame = requestAnimationFrame(tick)
      return
    }
    playing = false
    onEnd()
  }
  const stop = () => {
    playing = false
    cancelAnimationFrame(frame)
  }
  const rewind = () => {
    time = 0
    over = false
    draw(0)
  }
  const player: ScenePlayer = {
    play() {
      if (gone || still || playing) return
      if (over) rewind()
      playing = true
      last = performance.now()
      frame = requestAnimationFrame(tick)
    },
    pause: stop,
    restart() {
      if (gone || still) return
      stop()
      rewind()
      player.play()
    },
    destroy() {
      if (gone) return
      gone = true
      stop()
      signal.removeEventListener('abort', player.destroy)
      host.replaceChildren()
    },
  }

  if (still) show(1, stage.K.yenAnh ?? 4.1)
  else draw(0)
  signal.addEventListener('abort', player.destroy)
  return player
}
