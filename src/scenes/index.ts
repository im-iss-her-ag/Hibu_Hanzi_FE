/** Squid scenes: the public face of src/scenes. */
export interface ScenePlayer {
  /** From where it stands; after the end, from the start. */
  play(): void
  pause(): void
  restart(): void
  /** Stops the animation frame and empties the host. */
  destroy(): void
}

export interface SceneOptions {
  signal: AbortSignal
  /** Called once each time a run reaches its end. */
  onEnd: () => void
}

import { chunk } from './chunk'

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
  const player = await chunk(loadPlayer)
  return player.mountScene(host, hanzi, strokes, opts)
}
