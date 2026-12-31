/*
 * A browser keeps a failed import() for the life of the page, so "try again" would fail for ever after
 * one moment offline. Ask again under a new address (Chrome and Firefox name it in the error).
 */
const failed = new Map<() => Promise<unknown>, { url: string; tries: number; module?: Promise<unknown> }>()

/** `load` must be the same function every time: it is what the failure is remembered by. */
export async function chunk<T>(load: () => Promise<T>): Promise<T> {
  const known = failed.get(load)
  if (!known) {
    try {
      return await load()
    } catch (error) {
      const url = /(?:https?|file):\/\/\S+?\.[jt]s(?![\w.])/.exec(String((error as Error).message))?.[0]
      if (url) failed.set(load, { url, tries: 0 })
      throw error
    }
  }
  known.module ??= import(/* @vite-ignore */ `${known.url}?retry=${++known.tries}`).catch((error: unknown) => {
    known.module = undefined
    throw error
  })
  return known.module as Promise<T>
}

/** The drawing engine: index.ts asks for it alongside the player, which would only ask once it has arrived. */
export const loadEngine = () => import('virtual:scene-core')
