// Builds the squid scenes of docs/muc-nhan-vat (classic scripts sharing one global scope) into lazy
// ES modules, without a second copy of them:
//   virtual:scene-core        a factory that runs khung, nhan-vat, do-canh and canh and returns every name
//   virtual:scene-tep/<file>  a function that runs one nhom/ file against such a set of names
//   virtual:scene-net         strokes of the few characters that scenes draw besides their own
//   virtual:scene-files       the loaders, the character → files map (src/scenes/map.json) and the CSS
import { createHash } from 'node:crypto'
import { readFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'
import { parseSync, type Plugin } from 'vite'
import { OPEN_SECTIONS } from '../src/scenes/open.ts'

const WEB = resolve(dirname(fileURLToPath(import.meta.url)), '..')
const DIR = resolve(WEB, 'docs/muc-nhan-vat')
const MAP = resolve(WEB, 'src/scenes/map.json')
const CORE = ['khung', 'nhan-vat', 'do-canh', 'canh']

const path = (name: string) => resolve(DIR, `${name}.js`)
const read = (name: string) => readFileSync(path(name), 'utf8')
/** Every source file, in the order nap.js loads them. */
const sources = () => [...read('nap').match(/\[('.*?')\]/s)![1].matchAll(/'([^']+)'/g)].map((m) => m[1])

/** Must match the hash written by cong-cu/ban-do.cjs. */
function sourceHash() {
  return sources().reduce((h, name) => h.update(`${name}\n`).update(read(name)), createHash('sha256')).digest('hex').slice(0, 16)
}

type Strokes = Record<string, { net: string[] }>
function strokeSource() {
  return new Function(`${read('chu')}\nreturn { CHU, NHOM, NET_THEM }`)() as { CHU: Strokes; NHOM: { chu: string }[]; NET_THEM: Record<string, string[]> }
}

/** The characters that get the scene button. */
export const openChars = () => strokeSource().NHOM.slice(0, OPEN_SECTIONS).map((n) => n.chu).join('')

interface SceneMap {
  hash: string
  files: string[]
  /** [indexes into files, other characters whose strokes are needed, characters] */
  sets: [string, string, string][]
}
const sceneMap = () => JSON.parse(readFileSync(MAP, 'utf8')) as SceneMap

/** Top-level names declared by a script. */
function declared(code: string) {
  const names: string[] = []
  for (const node of parseSync('core.js', code, { sourceType: 'script' }).program.body) {
    if (node.type === 'VariableDeclaration') for (const d of node.declarations) names.push((d.id as { name: string }).name)
    else if ((node.type === 'FunctionDeclaration' || node.type === 'ClassDeclaration') && node.id) names.push(node.id.name)
  }
  return names
}

function swap(code: string, from: string, to: string) {
  if (code.split(from).length !== 2) throw new Error(`scenes: expected exactly one "${from}" in the core scripts`)
  return code.replace(from, () => to)
}

// The player splits the slow part of building a scene into small tasks: it has to be able to stand in for these two.
const HOOKS = ['ghepNet', 'catNgoai']

// Parsed once, not once per group file (and again whenever a core script changes, in dev).
let parsed = { code: '', names: [] as string[] }
function coreNames() {
  const code = CORE.map(read).join('\n')
  if (code !== parsed.code) parsed = { code, names: declared(code).filter((n) => n !== 'soId') }
  return parsed.names
}

function coreModule() {
  let code = CORE.map(read).join('\n')
  const names = coreNames().filter((n) => !HOOKS.includes(n))
  code = swap(code, 'const catNgoai =', 'let catNgoai =')
  // Each player gets its own range of SVG ids: two of them may share a page.
  code = swap(code, 'let soId = 0', 'let soId = env.ids')
  const hooks = HOOKS.map((n) => `get ${n}() { return ${n} }, set ${n}(v) { ${n} = v }`).join(', ')
  return `export default function (env) {\nconst CHU = env.CHU, NET_THEM = env.NET_THEM\n${code}\nreturn { CHU, NET_THEM, ${names.join(', ')}, ${hooks} }\n}\n`
}

function groupModule(file: string) {
  const code = read(`nhom/${file}`)
  const used = ['CHU', 'NET_THEM', ...coreNames()].filter((n) => new RegExp(`(?<![\\w$])${n}(?![\\w$])`).test(code))
  return `export default function (L) {\nconst { ${used.join(', ')} } = L\n{\n${code}\n}\n}\n`
}

function netModule() {
  const { CHU, NET_THEM } = strokeSource()
  const chars = [...new Set(sceneMap().sets.flatMap((s) => [...s[1]]))]
  const pick = <T,>(from: Record<string, T>, as: (v: T) => unknown) => Object.fromEntries(chars.filter((c) => c in from).map((c) => [c, as(from[c])]))
  return `export const CHU = ${JSON.stringify(pick(CHU, (v) => ({ net: v.net })))}\nexport const NET_THEM = ${JSON.stringify(pick(NET_THEM, (v) => v))}\n`
}

/** kieu.css (the colours and classes of the drawing) with every rule kept inside .muc-scene. */
function scopedCss() {
  const css = readFileSync(resolve(DIR, 'kieu.css'), 'utf8').replace(/\/\*[\s\S]*?\*\//g, '').replace(/@font-face\s*\{[^}]*\}/g, '')
  if (css.includes('@')) throw new Error('scenes: kieu.css has an at-rule this plugin cannot scope')
  return [...css.matchAll(/([^{}]+)\{([^}]*)\}/g)]
    .map(([, selectors, body]) => `${selectors.split(',').map((s) => `.muc-scene ${s.trim()}`).join(',')}{${body.trim()}}`)
    .join('\n')
}

function filesModule() {
  const map = sceneMap()
  const loaders = map.files.map((f) => `() => import('virtual:scene-tep/${f.replace('nhom/', '')}')`)
  return [
    `export const core = () => import('virtual:scene-core')`,
    `export const net = () => import('virtual:scene-net')`,
    `export const files = [\n${loaders.join(',\n')}\n]`,
    `export const sets = ${JSON.stringify(map.sets)}`,
    `export const css = ${JSON.stringify(scopedCss())}`,
  ].join('\n')
}

/** 'scene-…' for the chunks that only a scene needs, else null. */
function chunkName(id: string | null | undefined) {
  if (!id) return null
  const virtual = /virtual:scene-(?:tep\/)?([\w-]+)$/.exec(id)
  if (virtual) return `scene-${virtual[1]}`
  return /[\\/]src[\\/]scenes[\\/]player\.ts$/.test(id) ? 'scene-player' : null
}

export function scenes(): Plugin {
  return {
    name: 'hibu-scenes',
    config() {
      return {
        define: { __SCENE_OPEN__: JSON.stringify(openChars()) },
        // Everything a scene alone needs is named scene-*: the service worker goes by that name.
        build: { rolldownOptions: { output: { chunkFileNames: (chunk: { facadeModuleId: string | null }) => `assets/${chunkName(chunk.facadeModuleId) ?? '[name]'}-[hash].js` } } },
      }
    },
    buildStart() {
      const map = sceneMap()
      const redo = 'run: node docs/muc-nhan-vat/cong-cu/ban-do.cjs'
      if (map.hash !== sourceHash()) this.warn(`scenes: src/scenes/map.json is older than the drawing scripts, some scenes may fail; ${redo}`)
      const mapped = new Set(map.sets.flatMap((s) => [...s[2]]))
      const unmapped = [...openChars()].filter((c) => !mapped.has(c))
      if (unmapped.length) this.warn(`scenes: no files known for ${unmapped.join('')}; ${redo}`)
    },
    resolveId(id) {
      if (id.startsWith('virtual:scene-')) return `\0${id}`
    },
    load(id) {
      if (!id.startsWith('\0virtual:scene-')) return
      const name = id.slice('\0virtual:scene-'.length)
      const watch = (files: string[]) => files.forEach((f) => this.addWatchFile(f))
      if (name === 'core') return watch(CORE.map(path)), coreModule()
      if (name === 'net') return watch([path('chu'), MAP]), netModule()
      if (name === 'files') return watch([MAP, resolve(DIR, 'kieu.css')]), filesModule()
      if (name.startsWith('tep/')) return watch([path(`nhom/${name.slice(4)}`)]), groupModule(name.slice(4))
    },
  }
}
