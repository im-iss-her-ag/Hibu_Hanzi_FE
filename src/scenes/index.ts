/** Squid scenes: the public face of src/scenes. */
export interface ScenePlayer {
  /** From where it stands; after the end, from the start. */
  play(): void
  pause(): void
  restart(): void
  /** Stops the animation frame and empties the host. */
  destroy(): void
  /** The run will stop at this second of the acting ('end': just before the ink flows back); play() goes on. */
  holdAt(at: number | 'end' | null): void
  /** 1 = as drawn. */
  speed(n: number): void
  /** While playing: jump to the next hold, or to the end. */
  skip(): void
  /** The ground the squids stand on, 0 to 1 from the top of the square. */
  readonly ground: number
}

export interface SceneOptions {
  signal: AbortSignal
  /** Called once each time a run reaches its end. */
  onEnd: () => void
  /** No paper square: the scene stands on whatever is behind it. */
  bare?: boolean
  /** Start on the acting, not on the character standing. */
  fromScene?: boolean
  /** A hold set by holdAt() was reached. */
  onHold?: () => void
  /** The ink starts to flow back into the character. */
  onBack?: () => void
}

import { busy } from '../utils/busy'
import { cachedStrokeData, fetchStrokeData } from '../utils/strokeData'
import { chunk, loadEngine } from './chunk'

const loadPlayer = () => import('./player')

/** Characters of the approved sections, filled in by the build. */
let open: Set<string> | undefined

/** Sync and tiny: safe in the main bundle. */
export function hasScene(hanzi: string): boolean {
  return (open ??= new Set(__SCENE_OPEN__)).has(hanzi)
}

/**
 * Lazy chunk: engine + only the files this character needs. Rejects when offline or broken.
 * The player comes back standing on its first frame: call play().
 */
export async function mountScene(host: HTMLElement, hanzi: string, strokes: string[], opts: SceneOptions): Promise<ScenePlayer> {
  void chunk(loadEngine).catch(() => {})
  const player = await chunk(loadPlayer)
  return player.mountScene(host, hanzi, strokes, opts)
}

/** Data saver or a 2G line: nothing is fetched or built before it is asked for. */
function sparing() {
  const line = (navigator as Navigator & { connection?: { saveData?: boolean; effectiveType?: string } }).connection
  return !!line?.saveData || /2g/.test(line?.effectiveType ?? '')
}

/** Work done ahead never fails out loud: mountScene() tries again and reports. */
async function ahead(work: () => Promise<void>) {
  if (sparing()) return
  busy.scenes++
  try {
    await work()
  } catch {
    // Offline or left the character.
  } finally {
    busy.scenes--
  }
}

/** Downloads only: for the character likely to be opened next, or (no argument) just the engine. */
export function preloadScene(hanzi?: string): Promise<void> {
  if (hanzi !== undefined && !hasScene(hanzi)) return Promise.resolve()
  return ahead(async () => {
    void chunk(loadEngine).catch(() => {})
    await (await chunk(loadPlayer)).preload(hanzi)
  })
}

/**
 * Downloads and builds the scene off screen, in the page's idle time, so mountScene() shows it at once.
 * The last few are kept. Abort `signal` when the character is left before it is ready.
 */
export function prepareScene(hanzi: string, { strokes, signal }: { strokes?: string[]; signal?: AbortSignal } = {}): Promise<void> {
  if (!hasScene(hanzi)) return Promise.resolve()
  return ahead(async () => {
    const [player, net] = await Promise.all([
      chunk(loadPlayer),
      strokes ?? cachedStrokeData(hanzi)?.strokes ?? fetchStrokeData(hanzi, signal ?? new AbortController().signal).then((d) => d?.strokes),
      // Asked for together with the player, not after it.
      preloadScene(hanzi),
    ])
    if (net) await player.prepare(hanzi, net, signal)
  })
}
