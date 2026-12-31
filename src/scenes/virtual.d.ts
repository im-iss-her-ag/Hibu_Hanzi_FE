/** Written by scripts/vite-plugin-scenes.ts. */
declare const __SCENE_OPEN__: string

declare module 'virtual:scene-core' {
  const factory: (env: import('./player').SceneEnv) => import('./player').Core
  export default factory
}

declare module 'virtual:scene-files' {
  export const net: () => Promise<Pick<import('./player').SceneEnv, 'CHU' | 'NET_THEM'>>
  export const files: (() => Promise<{ default: (core: import('./player').Core) => void }>)[]
  export const sets: [string, string, string][]
  export const css: string
}
