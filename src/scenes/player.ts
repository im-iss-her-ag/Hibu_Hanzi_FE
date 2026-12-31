/** Plays one scene of docs/muc-nhan-vat in an element: the character flows into squids, they act, it flows back. */
import latin from '@fontsource/be-vietnam-pro/files/be-vietnam-pro-latin-700-normal.woff2?url'
import vietnamese from '@fontsource/be-vietnam-pro/files/be-vietnam-pro-vietnamese-700-normal.woff2?url'
import { css as drawingCss, files, net as loadNet, sets } from 'virtual:scene-files'
import { chunk, loadEngine } from './chunk'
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
  K: { D: number; yenAnh?: number; dat?: number }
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
/** Longest run of work, in ms, before the page gets a turn: when someone waits for the scene, and when nobody does yet. */
const SLICE = 24
const CALM_SLICE = 8
/** A tap on Diễn waits no longer than this for the face of the bubbles (the stand-in is nearly as wide). */
const FONT_WAIT = 300
/** Scenes held built and not on screen. */
const KEEP = 3
const INK = '#1d1a16'
/** Size and drop (in the 1024 square) of the resting character: those of Nét (padding 11 %, .st-writer-align). */
const REST = { scale: 0.78 * 1.06, drop: 56 }
/** Without paper: smaller and higher, clear of whatever floor is under the square. */
const BARE_REST = { scale: 0.68, drop: -40 }

/*
 * What the app adds to the drawing's own stylesheet (kieu.css). Kept in this chunk rather than in a .css
 * file: a stylesheet that failed to load once would not be asked for again.
 * The bubbles are set in bold, in a family of their own: a 700 face of 'Be Vietnam Pro' would change
 * every bold word of the app once a scene had been watched.
 */
const face = (url: string, range: string) => `@font-face{font-family:'Muc Scene';font-weight:700;font-display:swap;src:url("${url}") format('woff2');unicode-range:${range}}`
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

/** How hard to work: a scene being built ahead stays out of the way until hurry() is called. */
interface Pace {
  urgent: boolean
  hurried: Promise<void>
  hurry(): void
}

function pacing(urgent: boolean): Pace {
  let wake!: () => void
  const pace: Pace = {
    urgent: false,
    hurried: new Promise((done) => (wake = done)),
    hurry() {
      pace.urgent = true
      wake()
    },
  }
  if (urgent) pace.hurry()
  return pace
}

/** Players on the move, and the last time a finger or the wheel moved the page: building ahead waits for both. */
const moving = new Set<object>()
let touched = -1e9
if (typeof window !== 'undefined') {
  const touch = () => (touched = performance.now())
  for (const type of ['scroll', 'wheel', 'pointerdown', 'touchmove']) window.addEventListener(type, touch, { capture: true, passive: true })
}

const sleep = (ms: number) => new Promise<void>((done) => setTimeout(done, ms))
/** A turn after everything else the page has to do (input, frames) but without waiting for it to fall quiet. */
const idle = () => {
  const { scheduler } = window as Window & { scheduler?: { postTask?: (task: () => void, options: { priority: 'background' }) => Promise<void> } }
  return scheduler?.postTask ? scheduler.postTask(() => {}, { priority: 'background' }) : sleep(16)
}

async function rest(pace: Pace, signal: AbortSignal) {
  await Promise.race([pace.hurried, idle()])
  while (!pace.urgent && !signal.aborted && (moving.size || performance.now() - touched < 200)) await Promise.race([pace.hurried, sleep(200)])
  signal.throwIfAborted()
}

/** Returns a function to await inside loops: it lets the page breathe once a slice is used up. */
function pacer(signal: AbortSignal, pace?: Pace) {
  let since = performance.now()
  return async (now = false) => {
    const calm = pace && !pace.urgent
    if (!now && performance.now() - since < (calm ? CALM_SLICE : SLICE)) return
    await (calm ? rest(pace, signal) : pause(signal))
    since = performance.now()
  }
}

/** The files of one character, fetched (and kept by the module loader) but not run. */
function parts(hanzi: string) {
  const row = sets.find((s) => s[2].includes(hanzi))
  if (!row) return Promise.reject(new Error(`no scene for ${hanzi}`))
  const [wanted, extra] = row
  return Promise.all([
    extra,
    chunk(loadEngine),
    extra ? chunk(loadNet) : null,
    ...wanted.split(' ').filter(Boolean).map((i) => chunk(files[Number(i)])),
  ] as const)
}

/** The engine with just the files this character needs, fresh every time: files change shared tables. */
export async function loadScene(hanzi: string, strokes: string[], signal: AbortSignal, pace?: Pace): Promise<Core> {
  const [extra, engine, net, ...groups] = await parts(hanzi)
  signal.throwIfAborted()
  // Some files read their own character while they load: its strokes go in before they run.
  const env: SceneEnv = { CHU: { [hanzi]: { net: strokes } }, NET_THEM: {}, ids: (serial += 1e6) }
  for (const c of extra) {
    if (net?.CHU[c]) env.CHU[c] = net.CHU[c]
    if (net?.NET_THEM[c]) env.NET_THEM[c] = net.NET_THEM[c]
  }
  const breathe = pacer(signal, pace)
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
export async function buildStage(core: Core, parent: Element, hanzi: string, signal: AbortSignal, pace?: Pace): Promise<Stage> {
  class Unbaked extends core.San {
    nuong() {}
  }
  const breathe = pacer(signal, pace)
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
function fontReady(pace: Pace) {
  const face = document.fonts.load('700 60px "Muc Scene"', 'Mực ơi').catch(() => [])
  return Promise.race([face, pace.hurried.then(() => sleep(FONT_WAIT))])
}

interface Built {
  core: Core
  stage: Stage
  root: HTMLDivElement
}

/** Everything but showing it: the scene of one character, built and waiting off the page. */
async function build(hanzi: string, strokes: string[], signal: AbortSignal, pace: Pace): Promise<Built> {
  addStyle()
  const [core] = await Promise.all([loadScene(hanzi, strokes, signal, pace), fontReady(pace)])
  signal.throwIfAborted()

  // Built off screen but rendered: text cannot be measured in a hidden element, and the host may be one.
  const room = document.createElement('div')
  room.style.cssText = 'position:fixed;left:-9999px;top:0;width:300px;height:300px;visibility:hidden;pointer-events:none'
  const root = document.createElement('div')
  root.className = 'muc-scene'
  room.append(root)
  document.body.append(room)
  try {
    const stage = await buildStage(core, root, hanzi, signal, pace)
    signal.throwIfAborted()
    root.remove()
    return { core, stage, root }
  } finally {
    room.remove()
  }
}

interface Job {
  abort: AbortController
  pace: Pace
  built: Promise<Built>
  done: boolean
  /** A player has it: not to be handed out again, dropped or counted. */
  claimed: boolean
  /** Callers of prepare() that still want it. */
  wanted: number
}

/** By character, oldest first. */
const jobs = new Map<string, Job>()

function start(hanzi: string, strokes: string[], urgent: boolean): Job {
  const abort = new AbortController()
  const pace = pacing(urgent)
  const job: Job = { abort, pace, built: build(hanzi, strokes, abort.signal, pace), done: false, claimed: urgent, wanted: 0 }
  job.built.then(
    () => (job.done = true),
    () => drop(hanzi, job),
  )
  return job
}

function drop(hanzi: string, job: Job) {
  job.abort.abort()
  if (jobs.get(hanzi) === job) jobs.delete(hanzi)
}

function trim() {
  const spare = [...jobs].filter(([, job]) => !job.claimed)
  for (const [hanzi, job] of spare.slice(0, Math.max(0, spare.length - KEEP))) drop(hanzi, job)
}

/** Fetches what a scene needs without building it. No character: the engine and the face of the bubbles. */
export async function preload(hanzi?: string): Promise<void> {
  addStyle()
  void document.fonts.load('700 60px "Muc Scene"', 'Mực ơi').catch(() => {})
  await (hanzi ? parts(hanzi) : chunk(loadEngine))
}

/** Builds a scene ahead, in the gaps of the page: mountScene() then only has to put it on screen. */
export async function prepare(hanzi: string, strokes: string[], signal?: AbortSignal): Promise<void> {
  if (signal?.aborted) return
  const job = jobs.get(hanzi) ?? start(hanzi, strokes, false)
  if (!job.claimed) {
    jobs.delete(hanzi)
    jobs.set(hanzi, job)
    job.wanted++
    signal?.addEventListener('abort', () => {
      if (--job.wanted === 0 && !job.claimed && !job.done) drop(hanzi, job)
    }, { once: true })
    trim()
  }
  await job.built
}

export async function mountScene(host: HTMLElement, hanzi: string, strokes: string[], options: SceneOptions): Promise<ScenePlayer> {
  const { signal, onEnd, bare, fromScene, onHold, onBack } = options
  signal.throwIfAborted()
  const held = jobs.get(hanzi)
  const job = held && !held.claimed ? held : start(hanzi, strokes, true)
  job.claimed = true
  if (!jobs.has(hanzi)) jobs.set(hanzi, job)
  job.pace.hurry()
  const leave = () => drop(hanzi, job)
  signal.addEventListener('abort', leave)
  let built: Built
  try {
    built = await job.built
  } finally {
    signal.removeEventListener('abort', leave)
  }
  signal.throwIfAborted()
  const { core, stage, root } = built
  host.append(root)

  const { GIO, muot } = core
  const paper = stage.svg.querySelector<SVGElement>('.nen')!

  // At rest the square behind shows through and the character has the theme's ink; the paper comes in
  // as the ink starts to move, and the ink turns to the scene's own (no flash in the dark theme).
  const tint = (u: number) => {
    paper.style.opacity = bare ? '0' : String(muot(u / 0.45))
    const k = muot((u - 0.05) / 0.35)
    const colour = k < 1 ? `color-mix(in srgb, ${INK} ${Math.round(k * 100)}%, var(--ink, ${INK}))` : ''
    // It rests at the size it has in the other modes and grows to the scene's as it melts.
    const m = muot(u / 0.5)
    const rest = bare ? BARE_REST : REST
    const grown = `translate(512 ${512 + rest.drop * (1 - m)}) scale(${rest.scale + (1 - rest.scale) * m}) translate(-512 -512)`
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
  /** Where a run starts and where the ink turns back, in seconds of the run. */
  const acting = STAND + GIO.chay
  const from = fromScene ? acting : 0
  const turn = acting + stage.K.D
  /** A second of the acting as a second of the run; the last one still has the squids out. */
  const run = (at: number | 'end') => acting + Math.min(at === 'end' ? Infinity : at, stage.K.D - 0.001)
  let holdTime: number | null = null
  let turned = false
  let rate = 1
  let time = from
  let last = 0
  let frame = 0
  let playing = false
  let over = false
  let gone = false

  const tick = (now: number) => {
    // A frame counts for at most 0.05 s, so a hidden tab (no frames at all) resumes where it was.
    const before = time
    time += Math.min(0.05, Math.max(0, (now - last) / 1000)) * rate
    last = now
    if (holdTime !== null && time >= holdTime) {
      // A hold is used up once reached: play() goes on from there.
      time = Math.max(before, holdTime)
      holdTime = null
      draw(time)
      // Standing still: building ahead may go on.
      stop()
      onHold?.()
      return
    }
    if (!turned && time >= turn) {
      turned = true
      onBack?.()
    }
    over = draw(time)
    if (!over) {
      frame = requestAnimationFrame(tick)
      return
    }
    playing = false
    moving.delete(player)
    onEnd()
  }
  const stop = () => {
    playing = false
    moving.delete(player)
    cancelAnimationFrame(frame)
  }
  const rewind = () => {
    time = from
    over = false
    turned = false
    draw(from)
  }
  const player: ScenePlayer = {
    ground: (stage.K.dat ?? 870) / 1024,
    holdAt(at) {
      holdTime = at === null ? null : run(at)
      // Without movement the still picture is the one asked for.
      if (still && typeof at === 'number') show(1, at)
    },
    speed(n) {
      rate = n
    },
    skip() {
      if (playing) time = holdTime ?? turn + GIO.ve
    },
    play() {
      if (gone || still || playing) return
      if (over) rewind()
      playing = true
      moving.add(player)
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
      // The stage is kept and handed out again: leave it without this player's paper, size and ink.
      paper.style.opacity = ''
      for (const g of [stage.L.chu, stage.L.bien]) {
        g.removeAttribute('transform')
        g.style.removeProperty('--muc')
      }
      // Kept built, so Diễn on this character again is immediate.
      if (jobs.get(hanzi) === job || !jobs.has(hanzi)) {
        job.claimed = false
        jobs.delete(hanzi)
        jobs.set(hanzi, job)
        trim()
      }
    },
  }

  if (still) show(1, stage.K.yenAnh ?? 4.1)
  else draw(from)
  signal.addEventListener('abort', player.destroy)
  return player
}
