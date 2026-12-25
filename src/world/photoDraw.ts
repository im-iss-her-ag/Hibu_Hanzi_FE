// What is on the stage right now → a postcard. The page is read once (`snapshot`: boxes, colours, a copy of every
// drawing with its styles written in) and developed as often as wanted (`develop`) on one canvas. No foreignObject:
// Safari will not have it. The camera may see further than the screen: the land goes on beyond its edges.
import { camera, clip, drawWeather, FORMATS, meet, shadows, stops, wrap, type Aim, type Box, type Format } from './photoPlan'
import { dice } from './sky'
import type { Sky, Weather } from './types'

/** How a box finds its place under a camera wider or narrower than the screen. */
type Space = 'land' | 'full' | 'sky' | 'fog'
interface Art { copy: SVGSVGElement; view: Box; region: Box; fit: boolean; fonts?: string }
interface Said { text: string; font: string; color: string; line: number; padX: number; padY: number; shift: number }
interface Node {
  box: Box
  space: Space
  alpha: number
  fill?: string
  gradient?: string
  radius: string
  shadow: string
  turn?: { m: DOMMatrix; x: number; y: number }
  art?: Art
  said?: Said
  kids: Node[]
}
export interface Snap { stage: Box; aim: Aim; nodes: Node[]; weather: Weather; sky: Sky; wind: number; air: string }

const SVG = 'http://www.w3.org/2000/svg'
/** What the style sheets decide about a drawing; an image of it knows none of them, so it is written into it. */
const PROPS = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'stroke-dashoffset', 'stroke-opacity', 'stop-color', 'stop-opacity', 'color', 'opacity', 'visibility', 'display', 'paint-order', 'transform', 'transform-origin', 'transform-box', 'translate', 'rotate', 'scale', 'clip-path', 'mask', 'filter', 'vector-effect', 'font-family', 'font-size', 'font-weight', 'font-style', 'letter-spacing', 'text-anchor', 'dominant-baseline']
/** Saying "none" for these would undo the attribute of the same name in some browsers. */
const KEEP_ATTR = new Set(['transform', 'translate', 'rotate', 'scale', 'clip-path', 'mask', 'filter'])

const boxOf = (r: DOMRect): Box => ({ x: r.x, y: r.y, w: r.width, h: r.height })

function copyOf(svg: SVGSVGElement, hiddenAway: boolean): SVGSVGElement {
  const copy = svg.cloneNode(true) as SVGSVGElement
  const from = [svg, ...svg.querySelectorAll<SVGElement>('*')]
  const to = [copy, ...copy.querySelectorAll<SVGElement>('*')]
  for (let i = 1; i < from.length; i++) {
    const css = getComputedStyle(from[i])
    let style = ''
    for (const p of PROPS) {
      const v = css.getPropertyValue(p)
      // Off screen the page hides them; the camera may still see them.
      if (!v || (v === 'none' && KEEP_ATTR.has(p)) || (p === 'visibility' && hiddenAway)) continue
      style += `${p}:${v};`
    }
    to[i].setAttribute('style', style)
    to[i].removeAttribute('class')
  }
  copy.removeAttribute('class')
  copy.removeAttribute('style')
  copy.setAttribute('xmlns', SVG)
  return copy
}

function artOf(svg: SVGSVGElement, css: CSSStyleDeclaration, hiddenAway: boolean): Art {
  const vb = svg.viewBox.baseVal
  const view = { x: vb.x, y: vb.y, w: vb.width, h: vb.height }
  let region = view
  const fit = !svg.getAttribute('preserveAspectRatio')?.includes('slice')
  if (css.overflow === 'visible' && fit) {
    try {
      const b = svg.getBBox()
      const x = Math.min(view.x, b.x - 8), y = Math.min(view.y, b.y - 8)
      region = { x, y, w: Math.max(view.x + view.w, b.x + b.width + 8) - x, h: Math.max(view.y + view.h, b.y + b.height + 8) - y }
    } catch {
      // Not rendered: the viewBox will do.
    }
  }
  return { copy: copyOf(svg, hiddenAway), view, region, fit }
}

/** Where `region` of a drawing whose viewBox `view` fills `box` (xMidYMid meet) lies on the page. */
function placed(box: Box, view: Box, region: Box): Box {
  const k = Math.min(box.w / view.w, box.h / view.h)
  return { x: box.x + (box.w - view.w * k) / 2 + (region.x - view.x) * k, y: box.y + (box.h - view.h * k) / 2 + (region.y - view.y) * k, w: region.w * k, h: region.h * k }
}

interface Walk { stage: Box; seen: Box }
/** `anchor`: where the offsets of a child are counted from; `turned`: inside something rotated or squashed. */
function walk(el: Element, space: Space, anchor: Box, turned: boolean, at: Walk): Node | null {
  if (el instanceof HTMLCanvasElement || el.classList.contains('w-bolt')) return null
  const css = getComputedStyle(el)
  if (css.display === 'none') return null
  const alpha = Number(css.opacity)
  if (alpha < 0.01) return null
  const hiddenAway = !!el.closest('[data-off]')
  if (css.visibility === 'hidden' && !hiddenAway) return null

  const m = css.transform === 'none' ? null : new DOMMatrix(css.transform)
  // A plain move is already in the measured rectangle; anything else is put back by hand on the canvas.
  const turning = !!m && (turned || m.a !== 1 || m.b !== 0 || m.c !== 0 || m.d !== 1)
  let box: Box
  if (!turning && !turned) box = boxOf(el.getBoundingClientRect())
  else if (el instanceof HTMLElement) box = { x: anchor.x + el.offsetLeft, y: anchor.y + el.offsetTop, w: el.offsetWidth, h: el.offsetHeight }
  else {
    const h = parseFloat(css.height) || anchor.h
    box = { x: anchor.x, y: anchor.y + anchor.h - h, w: parseFloat(css.width) || anchor.w, h }
  }
  const full = Math.abs(box.x - at.stage.x) < 2 && Math.abs(box.y - at.stage.y) < 2 && Math.abs(box.w - at.stage.w) < 2 && Math.abs(box.h - at.stage.h) < 2
  const own: Space = full ? 'full' : space === 'full' ? 'land' : space
  const node: Node = { box, space: own, alpha, radius: css.borderTopLeftRadius, shadow: css.boxShadow, kids: [] }
  if (turning) {
    const [ox, oy] = css.transformOrigin.split(' ').map(parseFloat)
    node.turn = { m: m!, x: ox || 0, y: oy || 0 }
  }

  if (el instanceof SVGSVGElement) {
    const art = el.viewBox.baseVal?.width ? artOf(el, css, hiddenAway) : null
    if (!art) return null
    // Out of every camera's sight: not worth a copy. (Sky and fog move to meet the camera, so they stay.)
    if (own === 'land' && !turning && !meet(art.fit ? placed(box, art.view, art.region) : box, at.seen)) return null
    node.art = art
    node.shadow = 'none'
    return node
  }

  if (!/^(rgba\(0, 0, 0, 0\)|transparent)$/.test(css.backgroundColor)) node.fill = css.backgroundColor
  if (css.backgroundImage.startsWith('linear-gradient')) node.gradient = css.backgroundImage
  if (el.classList.contains('w-said')) {
    node.said = {
      text: el.textContent ?? '',
      font: `${css.fontWeight} ${css.fontSize} ${css.fontFamily}`,
      color: css.color,
      line: parseFloat(css.lineHeight) || parseFloat(css.fontSize) * 1.45,
      padX: parseFloat(css.paddingLeft),
      padY: parseFloat(css.paddingTop),
      shift: parseFloat(css.getPropertyValue('--shift')) || 0,
    }
  }
  const positioned = css.position !== 'static' || turning
  const inSpace: Space = el.classList.contains('w-sky') ? 'sky' : el.classList.contains('w-fog') ? 'fog' : own
  const kids = [...el.children].map((child, i) => {
    const n = walk(child, inSpace, positioned ? box : anchor, turned || turning, at)
    return n && { n, i, z: parseInt(getComputedStyle(child).zIndex) || 0 }
  })
  node.kids = kids.filter((k) => !!k).sort((a, b) => a.z - b.z || a.i - b.i).map((k) => k.n)
  return node
}

/** Reads the stage as it stands. Synchronous: nothing on it moves in the meantime. */
export function snapshot(stage: HTMLElement): Snap {
  const frame = boxOf(stage.getBoundingClientRect())
  const u = parseFloat(stage.style.getPropertyValue('--u')) || frame.h / 900
  const layers = [...stage.querySelectorAll('.w-layer')].map((l) => l.getBoundingClientRect())
  const lo = layers.length ? Math.max(...layers.map((r) => r.left)) : frame.x
  const hi = layers.length ? Math.min(...layers.map((r) => r.right)) : frame.x + frame.w
  const chosen = stage.querySelector('.w-one[data-chosen]')
  const them = chosen?.getBoundingClientRect()
  // Whoever was chosen and then left behind off screen does not drag the camera after them.
  const there = !!them && them.x + them.width / 2 > frame.x && them.x + them.width / 2 < frame.x + frame.w
  const aim: Aim = {
    bottom: frame.y + frame.h, height: frame.h, u, lo, hi,
    focus: there ? them.x + them.width / 2 : frame.x + frame.w / 2,
    // With their umbrella, and what they are saying.
    top: there ? Math.min(them.y, chosen!.querySelector('.w-said')?.getBoundingClientRect().y ?? them.y) - 20 : undefined,
  }
  const [a, b] = [camera('wide', aim), camera('tall', aim)]
  const x = Math.min(a.x, b.x), y = Math.min(a.y, b.y)
  const seen = { x, y, w: Math.max(a.x + a.w, b.x + b.w) - x, h: aim.bottom - y }
  const nodes = [...stage.children].flatMap((el) => walk(el, 'land', frame, false, { stage: frame, seen }) ?? [])
  return {
    stage: frame, aim, nodes,
    weather: (stage.dataset.weather ?? 'clear') as Weather,
    sky: (stage.dataset.sky ?? 'day') as Sky,
    wind: Number(stage.style.getPropertyValue('--wind')) || 0,
    air: stage.dataset.air ?? 'land',
  }
}

// ---------- fonts and images ----------

const dataUrl = (b: Blob) => new Promise<string>((done, fail) => {
  const r = new FileReader()
  r.onload = () => done(r.result as string)
  r.onerror = () => fail(r.error)
  r.readAsDataURL(b)
})

const fetched = new Map<string, Promise<string>>()
/** The page's own @font-face rules that hold the characters written in a drawing, with the files inside. */
async function fontsFor(svg: SVGSVGElement): Promise<string> {
  const texts = [...svg.querySelectorAll<SVGTextElement>('text')]
  if (!texts.length) return ''
  const faces = [...document.styleSheets].flatMap((sheet) => {
    try {
      return [...sheet.cssRules].filter((r) => r instanceof CSSFontFaceRule).map((r) => ({ style: (r as CSSFontFaceRule).style, base: sheet.href ?? document.baseURI }))
    } catch {
      return []
    }
  })
  const bare = (s: string) => s.trim().replace(/^["']|["']$/g, '')
  const holds = (range: string, ch: string) => !range || range.split(',').some((part) => {
    const [from, to = from] = part.trim().slice(2).split('-')
    const n = ch.codePointAt(0)!
    return n >= parseInt(from.replace(/\?/g, '0'), 16) && n <= parseInt(to.replace(/\?/g, 'F'), 16)
  })
  const wanted = new Map<string, string>()
  for (const t of texts) {
    const families = (t.style.fontFamily || '').split(',').map(bare)
    for (const ch of t.textContent ?? '') {
      for (const family of families) {
        const face = faces.find((f) => bare(f.style.getPropertyValue('font-family')) === family && holds(f.style.getPropertyValue('unicode-range'), ch))
        const url = face && /url\(["']?([^"')]+)/.exec(face.style.getPropertyValue('src'))?.[1]
        if (!face || !url) continue
        const range = face.style.getPropertyValue('unicode-range')
        wanted.set(new URL(url, face.base).href, `font-family:"${family}";font-weight:${face.style.getPropertyValue('font-weight') || 'normal'};${range ? `unicode-range:${range};` : ''}`)
        break
      }
    }
  }
  const css = await Promise.all([...wanted].map(async ([url, rule]) => {
    let data = fetched.get(url)
    if (!data) fetched.set(url, (data = fetch(url).then((r) => r.blob()).then(dataUrl)))
    try {
      return `@font-face{${rule}src:url(${await data})}`
    } catch {
      fetched.delete(url)
      return ''
    }
  }))
  return css.join('')
}

/** `px` wide and tall, the part `view` of the drawing. */
async function markup(art: Art, view: Box, px: { w: number; h: number }): Promise<string> {
  if (art.fonts === undefined) art.fonts = await fontsFor(art.copy)
  const copy = art.copy
  copy.setAttribute('viewBox', `${view.x} ${view.y} ${view.w} ${view.h}`)
  copy.setAttribute('width', String(px.w))
  copy.setAttribute('height', String(px.h))
  let text = new XMLSerializer().serializeToString(copy)
  if (art.fonts) text = text.replace('>', () => `><style>${art.fonts}</style>`)
  return text
}

async function picture(text: string): Promise<HTMLImageElement> {
  const img = new Image()
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(text)}`
  await img.decode()
  // WebKit goes on reading the fonts inside an image after it has called the image decoded.
  if (text.includes('@font-face')) await new Promise((done) => setTimeout(done, 60))
  return img
}

// ---------- developing ----------

interface Step { node: Node; box: Box; img?: HTMLImageElement | null; where?: Box; kids: Step[] }

/** Where a node lands under this camera. */
function under(node: Node, stage: Box, cam: Box): Box {
  const { box, space } = node
  if (space === 'full') return cam
  if (space === 'land') return box
  const wide = space === 'fog' ? box.w * (cam.w / stage.w) : box.w
  const cx = cam.x + ((box.x + box.w / 2 - stage.x) / stage.w) * cam.w
  const cy = cam.y + ((box.y + box.h / 2 - stage.y) / stage.h) * cam.h
  return { x: cx - wide / 2, y: cy - box.h / 2, w: wide, h: box.h }
}

function shape(g: CanvasRenderingContext2D, b: Box, radius: string, spread = 0) {
  const x = b.x - spread, y = b.y - spread, w = b.w + spread * 2, h = b.h + spread * 2
  g.beginPath()
  if (radius.endsWith('%') && parseFloat(radius) >= 50) return g.ellipse(x + w / 2, y + h / 2, w / 2, h / 2, 0, 0, 6.2832)
  const r = Math.min(radius.endsWith('%') ? (parseFloat(radius) / 100) * w : (parseFloat(radius) || 0) + spread, w / 2, h / 2)
  g.moveTo(x + r, y)
  g.arcTo(x + w, y, x + w, y + h, r)
  g.arcTo(x + w, y + h, x, y + h, r)
  g.arcTo(x, y + h, x, y, r)
  g.arcTo(x, y, x + w, y, r)
  g.closePath()
}

/** `zoom`: canvas px per page px, which canvas shadows do not follow by themselves. */
function paint(g: CanvasRenderingContext2D, step: Step, zoom: number) {
  const { node, box } = step
  g.save()
  g.globalAlpha *= node.alpha
  if (node.turn) {
    const { m, x, y } = node.turn
    g.translate(box.x + x, box.y + y)
    g.transform(m.a, m.b, m.c, m.d, m.e, m.f)
    g.translate(-box.x - x, -box.y - y)
  }
  const cast = shadows(node.shadow)
  for (const s of cast.filter((s) => !s.inset)) {
    g.save()
    g.fillStyle = s.blur ? node.fill ?? '#fff' : s.color
    if (s.blur) {
      g.shadowColor = s.color
      g.shadowBlur = s.blur * zoom
      g.shadowOffsetX = s.x * zoom
      g.shadowOffsetY = s.y * zoom
    }
    shape(g, s.blur ? box : { ...box, x: box.x + s.x, y: box.y + s.y }, node.radius, s.spread)
    g.fill()
    g.restore()
  }
  const inset = cast.filter((s) => s.inset)
  if (node.fill) {
    g.fillStyle = inset[0]?.color ?? node.fill
    shape(g, box, node.radius)
    g.fill()
    // An inner shadow without blur is the fill itself, moved over its own shadow colour.
    if (inset[0]) {
      g.save()
      g.clip()
      g.fillStyle = node.fill
      shape(g, { ...box, x: box.x + inset[0].x, y: box.y + inset[0].y }, node.radius)
      g.fill()
      g.restore()
    }
  }
  if (node.gradient) {
    const fill = g.createLinearGradient(0, box.y, 0, box.y + box.h)
    for (const s of stops(node.gradient)) fill.addColorStop(Math.max(0, Math.min(1, s.at)), s.color)
    g.fillStyle = fill
    g.fillRect(box.x, box.y, box.w, box.h)
  }
  if (step.img && step.where) g.drawImage(step.img, step.where.x, step.where.y, step.where.w, step.where.h)
  if (node.said) speech(g, node, box)
  for (const kid of step.kids) paint(g, kid, zoom)
  g.restore()
}

/** A speech bubble's words and tail; the bubble itself is painted as any box. */
function speech(g: CanvasRenderingContext2D, node: Node, box: Box) {
  const s = node.said!
  const tip = box.x + box.w / 2 - s.shift
  g.fillStyle = node.fill ?? '#fffdf8'
  g.beginPath()
  g.moveTo(tip - 6, box.y + box.h - 1)
  g.lineTo(tip + 6, box.y + box.h - 1)
  g.lineTo(tip, box.y + box.h + 6)
  g.fill()
  g.fillStyle = s.color
  g.font = s.font
  g.textAlign = 'center'
  g.textBaseline = 'middle'
  // As many lines as the page made: a canvas measures a hair differently, so give a little more room until it fits.
  const made = Math.max(1, Math.round((box.h - s.padY * 2) / s.line))
  let room = box.w - s.padX * 2 + 2
  let rows = wrap(s.text, room, (t) => g.measureText(t).width)
  for (let more = 0; rows.length > made && more < 6; more++) rows = wrap(s.text, (room += s.padX / 2), (t) => g.measureText(t).width)
  rows.forEach((r, i) => g.fillText(r, box.x + box.w / 2, box.y + s.padY + s.line * (i + 0.5)))
}

export interface Words { glyph: string; pinyin: string; hanViet: string; means: string; name?: string; realm: string }

const INK = '#1d1a16', SOFT = '#6b6257', PAPER = '#fffcf5', SEAL = '#b8322a'

async function strip(g: CanvasRenderingContext2D, format: Format, words: Words) {
  const f = FORMATS[format]
  const top = f.h - f.strip, tall = format === 'tall'
  const css = getComputedStyle(document.documentElement)
  const [han, display, ui] = ['--font-han', '--font-display', '--font-ui'].map((v) => css.getPropertyValue(v).trim() || 'serif')
  const brand = 'Xứ Mực · Hibu Hanzi'
  const all = `${words.pinyin} ${words.hanViet} ${words.means} ${words.name ?? ''} ${words.realm} ${brand}`
  await Promise.all([
    document.fonts.load(`700 100px ${han}`, `${words.glyph}漢`),
    document.fonts.load(`700 34px ${display}`, all),
    document.fonts.load(`500 28px ${ui}`, all),
  ]).catch(() => undefined)

  g.fillStyle = PAPER
  g.fillRect(0, top, f.w, f.strip)
  g.fillStyle = 'rgba(29,26,22,.14)'
  g.fillRect(0, top, f.w, 2)
  const pad = tall ? 40 : 48
  const measure = (s: string) => g.measureText(s).width
  const write = (text: string, x: number, y: number, font: string, color: string, room: number) => {
    g.font = font
    g.fillStyle = color
    g.fillText(clip(text, room, measure), x, y)
  }
  g.textBaseline = 'alphabetic'

  // The brand and its seal, bottom right.
  const seal = tall ? 36 : 40
  const foot = f.h - (tall ? 26 : 34)
  g.fillStyle = SEAL
  shape(g, { x: f.w - pad - seal, y: foot - seal + 8, w: seal, h: seal }, '8px')
  g.fill()
  g.textAlign = 'center'
  write('漢', f.w - pad - seal / 2, foot, `700 ${seal * 0.68}px ${han}`, '#fff', seal)
  g.textAlign = 'right'
  write(brand, f.w - pad - seal - 14, foot - 2, `600 ${tall ? 22 : 24}px ${ui}`, SOFT, 420)
  const brandWide = measure(brand) + seal + 14
  if (!tall) write(words.realm, f.w - pad, top + 70, `700 40px ${display}`, INK, 420)

  // The character, then what the dictionary says of it.
  const long = Array.from(words.glyph).length
  let size = tall ? 132 : 112
  g.textAlign = 'left'
  g.font = `700 ${size}px ${han}`
  const widest = tall ? 340 : 420
  if (measure(words.glyph) > widest) size = Math.floor((size * widest) / measure(words.glyph))
  g.font = `700 ${size}px ${han}`
  const glyphWide = measure(words.glyph)
  const middle = top + (tall ? (f.strip - 56) / 2 : f.strip / 2)
  g.textBaseline = 'middle'
  write(words.glyph, pad, middle + (long > 1 ? 2 : 6), `700 ${size}px ${han}`, INK, widest + 4)
  g.textBaseline = 'alphabetic'
  const x = pad + glyphWide + (tall ? 30 : 40)
  const room = (tall ? f.w - pad : f.w - pad - Math.max(brandWide, 420) - 40) - x
  write(`${words.pinyin} · ${words.hanViet.toLocaleUpperCase('vi')}`, x, middle - 16, `700 36px ${display}`, INK, room)
  g.font = `500 ${tall ? 30 : 28}px ${ui}`
  const rows = wrap(words.means, room, measure).slice(0, 2)
  if (rows.length === 2) rows[1] = clip(rows[1], room, measure)
  rows.forEach((r, i) => write(r, x, middle + 26 + i * 36, `500 ${tall ? 30 : 28}px ${ui}`, SOFT, room))
  const who = words.name ?? ''
  if (tall) {
    write(words.realm, pad, foot - 2, `700 32px ${display}`, INK, 300)
    if (who) {
      const after = pad + measure(words.realm) + 18
      write(who, after, foot - 2, `500 24px ${ui}`, SOFT, f.w - pad - brandWide - 30 - after)
    }
  } else if (who) {
    g.textAlign = 'right'
    write(who, f.w - pad, top + 108, `500 24px ${ui}`, SOFT, 420)
  }
}

/** The postcard, on a canvas of its own. `onStep` reports the drawings as they come in. */
export async function develop(snap: Snap, format: Format, words: Words, onStep?: (done: number, of: number) => void): Promise<HTMLCanvasElement> {
  const f = FORMATS[format]
  const high = f.h - f.strip
  const cam = camera(format, snap.aim)
  const zoom = f.w / cam.w
  const images = new Map<string, Promise<HTMLImageElement | null>>()
  const jobs: (() => Promise<void>)[] = []

  const plan = (node: Node, moved: boolean): Step => {
    const box = under(node, snap.stage, cam)
    const step: Step = { node, box, kids: [] }
    const art = node.art
    if (art) {
      // What will be seen of it: the whole drawing, or only the piece in front of the camera (the land is very wide).
      let view = art.fit ? art.region : art.view
      let where = art.fit ? placed(box, art.view, art.region) : box
      if (art.fit && !moved && !node.turn) {
        const cut = meet(where, cam)
        if (!cut) return step
        const k = view.w / where.w
        view = { x: view.x + (cut.x - where.x) * k, y: view.y + (cut.y - where.y) * k, w: cut.w * k, h: cut.h * k }
        where = cut
      }
      const px = { w: Math.min(4096, Math.ceil(where.w * zoom)), h: Math.min(4096, Math.ceil(where.h * zoom)) }
      step.where = where
      jobs.push(async () => {
        const text = await markup(art, view, px)
        let img = images.get(text)
        if (!img) images.set(text, (img = picture(text).catch(() => null)))
        step.img = await img
      })
    }
    step.kids = node.kids.map((k) => plan(k, moved || !!node.turn))
    return step
  }
  const steps = snap.nodes.map((n) => plan(n, false))

  // A few drawings at a time.
  let next = 0, done = 0
  onStep?.(0, jobs.length)
  await Promise.all(Array.from({ length: 6 }, async () => {
    while (next < jobs.length) {
      await jobs[next++]()
      onStep?.(++done, jobs.length)
    }
  }))

  const canvas = document.createElement('canvas')
  canvas.width = f.w
  canvas.height = f.h
  const g = canvas.getContext('2d')!
  g.save()
  g.beginPath()
  g.rect(0, 0, f.w, high)
  g.clip()
  g.setTransform(zoom, 0, 0, zoom, -cam.x * zoom, -cam.y * zoom)
  g.fillStyle = '#cfe3ee'
  g.fillRect(cam.x, cam.y, cam.w, cam.h)
  for (const s of steps) paint(g, s, zoom)
  drawWeather(g, { weather: snap.weather, dark: snap.sky === 'night' || snap.sky === 'dusk', wind: snap.wind, air: snap.air, box: cam, floor: cam.y + cam.h - 200 * snap.aim.u }, dice(cam.x + 11))
  g.restore()
  for (const p of images.values()) void p.then((img) => img?.removeAttribute('src'))
  await strip(g, format, words)
  return canvas
}

/** A blob, then the canvas is given back. */
export async function png(canvas: HTMLCanvasElement): Promise<Blob> {
  const blob = await new Promise<Blob | null>((done) => canvas.toBlob(done, 'image/png'))
  canvas.width = canvas.height = 0
  if (!blob) throw new Error('no picture')
  return blob
}
