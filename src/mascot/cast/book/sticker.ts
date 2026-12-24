// A figure on the page → a 512 px sticker: cut out along a white edge, transparent around it, its words underneath.
// Everything happens on the device; nothing is uploaded.

export const STICKER = 512
const EDGE = 9
const INK = '#2a2420'

/** What the app's style sheets decide about a drawing; an image of it knows none of them, so it is written into it. */
const PROPS = ['fill', 'fill-opacity', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'stroke-dashoffset', 'stroke-opacity', 'opacity', 'visibility', 'display', 'paint-order', 'transform', 'transform-origin', 'transform-box', 'translate', 'rotate', 'scale', 'clip-path', 'mask', 'filter', 'vector-effect', 'font-family', 'font-size', 'font-weight', 'font-style', 'letter-spacing', 'text-anchor', 'dominant-baseline']

const dataUrl = (b: Blob) => new Promise<string>((done, fail) => {
  const r = new FileReader()
  r.onload = () => done(r.result as string)
  r.onerror = () => fail(r.error)
  r.readAsDataURL(b)
})

/** The page's own @font-face rules that hold the characters written on somebody (a forehead, a charm, a badge). */
async function fontsFor(texts: readonly SVGTextElement[]): Promise<string> {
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
  const wanted = new Map<string, { family: string; weight: string; range: string }>()
  for (const t of texts) {
    const families = getComputedStyle(t).fontFamily.split(',').map(bare)
    for (const ch of t.textContent ?? '') {
      for (const family of families) {
        const face = faces.find((f) => bare(f.style.getPropertyValue('font-family')) === family && holds(f.style.getPropertyValue('unicode-range'), ch))
        const url = face && /url\(["']?([^"')]+)/.exec(face.style.getPropertyValue('src'))?.[1]
        if (!face || !url) continue
        wanted.set(new URL(url, face.base).href, { family, weight: face.style.getPropertyValue('font-weight') || 'normal', range: face.style.getPropertyValue('unicode-range') })
        break
      }
    }
  }
  const css = await Promise.all([...wanted].map(async ([url, f]) => {
    try {
      const data = await dataUrl(await (await fetch(url)).blob())
      return `@font-face{font-family:"${f.family}";font-weight:${f.weight};${f.range ? `unicode-range:${f.range};` : ''}src:url(${data})}`
    } catch {
      return ''
    }
  }))
  return css.join('')
}

/** Things reach out of the 120 x 130 box: a cloak, a staff, a halo. */
const OUT = 50
async function pictureOf(svg: SVGSVGElement): Promise<HTMLImageElement> {
  const copy = svg.cloneNode(true) as SVGSVGElement
  const from = [svg, ...svg.querySelectorAll<SVGElement>('*')]
  const to = [copy, ...copy.querySelectorAll<SVGElement>('*')]
  from.forEach((el, i) => {
    const css = getComputedStyle(el)
    to[i].setAttribute('style', PROPS.map((p) => `${p}:${css.getPropertyValue(p)}`).join(';'))
    to[i].removeAttribute('class')
  })
  const w = 120 + OUT * 2
  const h = 130 + OUT * 2
  copy.setAttribute('viewBox', `${-OUT} ${-OUT} ${w} ${h}`)
  copy.setAttribute('width', String(w * 4))
  copy.setAttribute('height', String(h * 4))
  copy.setAttribute('xmlns', 'http://www.w3.org/2000/svg')
  copy.style.cssText = ''
  const texts = [...svg.querySelectorAll('text')]
  if (texts.length) {
    const style = document.createElementNS('http://www.w3.org/2000/svg', 'style')
    style.textContent = await fontsFor(texts)
    copy.prepend(style)
  }
  const img = new Image()
  img.src = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(new XMLSerializer().serializeToString(copy))}`
  await img.decode()
  // WebKit goes on reading the fonts inside an image after it has called the image decoded.
  if (texts.length) await new Promise((done) => setTimeout(done, 60))
  return img
}

const canvas = (w: number, h: number): [HTMLCanvasElement, CanvasRenderingContext2D] => {
  const c = document.createElement('canvas')
  c.width = w
  c.height = h
  return [c, c.getContext('2d', { willReadFrequently: true })!]
}

/** The smallest box around what is drawn. */
function ink(ctx: CanvasRenderingContext2D, w: number, h: number): { x: number; y: number; w: number; h: number } {
  const { data } = ctx.getImageData(0, 0, w, h)
  let [x0, y0, x1, y1] = [w, h, 0, 0]
  for (let y = 0; y < h; y += 2) {
    for (let x = 0; x < w; x += 2) {
      if (data[(y * w + x) * 4 + 3] < 12) continue
      if (x < x0) x0 = x
      if (x > x1) x1 = x
      if (y < y0) y0 = y
      if (y > y1) y1 = y
    }
  }
  return x1 < x0 ? { x: 0, y: 0, w, h } : { x: x0, y: y0, w: x1 - x0 + 2, h: y1 - y0 + 2 }
}

function lines(ctx: CanvasRenderingContext2D, text: string, most: number): string[] {
  const out: string[] = []
  for (const word of text.split(' ')) {
    const joined = out.length ? `${out.at(-1)} ${word}` : word
    if (out.length && ctx.measureText(joined).width <= most) out[out.length - 1] = joined
    else out.push(word)
  }
  return out
}

/** Draws the sticker onto `into`. `font`: the family its words are written in. */
export async function drawSticker(into: HTMLCanvasElement, svg: SVGSVGElement, words: string, font: string): Promise<void> {
  const img = await pictureOf(svg)
  const [raw, rawCtx] = canvas(img.width, img.height)
  rawCtx.drawImage(img, 0, 0)
  const box = ink(rawCtx, raw.width, raw.height)

  const [art, ctx] = canvas(STICKER, STICKER)
  // Words: as large as fits in three lines.
  let size = 40
  let rows: string[] = []
  if (words) {
    await document.fonts.load(`700 ${size}px ${font}`, words).catch(() => undefined)
    do {
      ctx.font = `700 ${size}px ${font}`
      rows = lines(ctx, words, STICKER - 56)
      size -= 2
    } while (size > 24 && (rows.length > 2 || rows.some((r) => ctx.measureText(r).width > STICKER - 56)))
  }
  // Even lines: as narrow as they can be without another one.
  for (let most = STICKER - 64; rows.length > 1 && most > 120; most -= 8) {
    const tighter = lines(ctx, words, most)
    if (tighter.length > rows.length || tighter.some((r) => ctx.measureText(r).width > most)) break
    rows = tighter
  }
  const step = (size + 2) * 1.22
  const below = rows.length ? rows.length * step + 14 : 0
  const room = { w: STICKER - EDGE * 4, h: STICKER - EDGE * 4 - below }
  const k = Math.min(room.w / box.w, room.h / box.h)
  const [w, h] = [box.w * k, box.h * k]
  ctx.drawImage(raw, box.x, box.y, box.w, box.h, (STICKER - w) / 2, EDGE * 2 + (room.h - h) / 2, w, h)
  if (rows.length) {
    ctx.fillStyle = INK
    ctx.textAlign = 'center'
    ctx.textBaseline = 'middle'
    rows.forEach((r, i) => ctx.fillText(r, STICKER / 2, STICKER - EDGE * 2 - (rows.length - i - 0.5) * step))
  }

  // The white edge: the same shape, white, pushed out all around.
  const [white, wctx] = canvas(STICKER, STICKER)
  wctx.drawImage(art, 0, 0)
  wctx.globalCompositeOperation = 'source-in'
  wctx.fillStyle = '#fff'
  wctx.fillRect(0, 0, STICKER, STICKER)
  into.width = into.height = STICKER
  const out = into.getContext('2d')!
  for (const r of [EDGE, EDGE / 2]) for (let a = 0; a < 24; a++) out.drawImage(white, Math.cos((a / 12) * Math.PI) * r, Math.sin((a / 12) * Math.PI) * r)
  out.drawImage(art, 0, 0)
}

/** Through the phone's own share sheet where there is one, else a file. Resolves to what happened; null = put off. */
export async function handOut(from: HTMLCanvasElement, name: string): Promise<'shared' | 'saved' | null> {
  const blob = await new Promise<Blob | null>((done) => from.toBlob(done, 'image/png'))
  if (!blob) throw new Error('no picture')
  const file = new File([blob], `${name}.png`, { type: 'image/png' })
  if (window.matchMedia('(pointer: coarse)').matches && navigator.canShare?.({ files: [file] })) {
    try {
      await navigator.share({ files: [file] })
      return 'shared'
    } catch (e) {
      if ((e as DOMException).name === 'AbortError') return null
      // Refused (no user gesture left, a browser that only says it can): the file, then.
    }
  }
  const url = URL.createObjectURL(blob)
  const a = document.createElement('a')
  a.href = url
  a.download = file.name
  a.click()
  window.setTimeout(() => URL.revokeObjectURL(url), 10_000)
  return 'saved'
}
