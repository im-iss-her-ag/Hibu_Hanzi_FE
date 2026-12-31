// Run: node src/tour/cast/gen.cjs [--sheet out.png]   (needs the Chrome of docs/muc-dien/cong-cu/chrome.cjs)
// Draws the still pictures of the cast from the scene engine (docs/muc-nhan-vat), one moment of each
// character's scene, as standalone SVG files in img/ plus their sizes in meta.ts. Nothing here runs in the app.
const path = require('path')
const fs = require('fs')
const os = require('os')
const { mo } = require('../../../docs/muc-dien/cong-cu/chrome.cjs')
const ENGINE = 'file://' + encodeURI(path.join(__dirname, '../../../docs/muc-nhan-vat/'))
const OUT = path.join(__dirname, 'img')

/*
 * ta: second of the scene. vai: roles kept (all if absent; [] = none). x: roles moved closer together.
 * sau / truoc: indexes of the prop groups kept behind / in front (true = all).
 * crop: [left, top, right, bottom] limits in scene units. ground: y of the feet (default: the scene's).
 */
const CAST = {
  大: { ta: 5.0, x: { muc: 430, tao: 800 } },
  家: { ta: 3.9, vai: [], sau: true },
  人: { ta: 4.9 },
  口: { ta: 5.5, truoc: true, crop: [-80, 0, 1100, 1090], ground: 1086 },
  一: { ta: 4.9 },
  爸: { ta: 3.2, vai: ['bo'] },
  妈: { ta: 3.2, vai: ['me'] },
  我: { ta: 4.9, truoc: true },
  爱: { ta: 6.6, truoc: true },
  你: { ta: 4.9, truoc: true, x: { muc: 282, ban: 742 } },
  明: { ta: 5.5, ground: 962 },
  '明*': { c: '明', ta: 2.6, vai: ['muc'], ground: 962 },
  // A round window of sky: eyes, clouds and birds are white.
  天: { ta: 2.7, round: [512, 480, 500] },
  '天*': { c: '天', ta: 2.7, vai: ['troi'], noSky: true },
  月: { ta: 1.2 },
  看: { ta: 1.1, truoc: true },
  见: { ta: 6.7, sau: [1], truoc: true, x: { muc: 360 }, ground: 930 },
  女: { ta: 4.9 },
  子: { ta: 4.9, vai: ['emtrai'] },
  好: { ta: 5.8, sau: [1], truoc: true, ground: 902 },
  他: { ta: 4.9, x: { muc: 282, anhay: 742 } },
  儿: { ta: 3.6, vai: ['emtrai'], ground: 888 },
  中: { ta: 2.5, x: { a: 292, b: 512, c: 732 } },
  国: { ta: 8.9, sau: true },
  火: { ta: 5.5 },
  山: { ta: 8.9 },
  车: { ta: 3.9, vai: ['xe'] },
  水: { ta: 4.0, sau: true, truoc: true, ground: 862 },
  果: { ta: 4.9 },
  花: { ta: 4.9 },
  茶: { ta: 3.6 },
  喝: { ta: 7.6, truoc: true },
}

;(async () => {
  const page0 = path.join(os.tmpdir(), 'tour-cast.html')
  fs.writeFileSync(page0, `<!doctype html><meta charset=utf-8><link rel=stylesheet href="${ENGINE}kieu.css"><body><script>window.GOC="${ENGINE}"</script><script src="${ENGINE}nap.js"></script>`)
  const browser = await mo()
  const page = await browser.newPage()
  page.on('pageerror', (e) => console.log(String(e)))
  await page.goto('file://' + page0)
  const result = await page.evaluate(async (CAST) => {
    const PROPS = ['fill', 'stroke', 'stroke-width', 'stroke-linecap', 'stroke-linejoin', 'stroke-dasharray', 'paint-order', 'opacity', 'fill-rule', 'fill-opacity', 'stroke-opacity', 'stop-color', 'stop-opacity']
    const FAR = [-200, -200, 1424, 1424]
    const load = (src) => new Promise((ok, fail) => { const i = new Image(); i.onload = () => ok(i); i.onerror = fail; i.src = src })
    const out = {}
    for (const [key, o] of Object.entries(CAST)) {
      const c = o.c ?? key
      const draw = (asleep) => {
        const host = document.createElement('div')
        document.body.append(host)
        const san = new San(host, 'mau')
        if (asleep) san.moiThe = function (ta) { const the = San.prototype.moiThe.call(this, ta); for (const k in the) the[k].mat = 'ngu'; return the }
        const real = layCanh
        const K0 = real(c)
        const kept = {}
        for (const [k, v] of Object.entries(K0.vai)) kept[k] = { ...v, x: o.x?.[k] ?? v.x }
        window.layCanh = () => ({ ...K0, vai: kept })
        san.vao(c)
        window.layCanh = real
        san.ve({ u: 1, ta: o.ta })
        // The sky and the meadow of a scene that fills the whole square: the land has its own.
        if (o.noSky) {
          san.svg.style.width = '1024px'
          const wide = san.svg.getBoundingClientRect().width * 0.88
          for (const e of san.svg.querySelectorAll('.vai path, .vai rect')) if (e.getBoundingClientRect().width > wide) e.remove()
          san.svg.removeAttribute('style')
        }
        // Roles that are not wanted.
        if (o.vai) for (const [k, v] of Object.entries(san.vai)) if (!o.vai.includes(k)) { v.m.g.remove(); for (const q of v.chuoi) { q.m.g.remove(); q.p.remove() } }
        // Props: only the chosen groups (the rest is scenery of the scene).
        for (const name of ['sau', 'truoc']) {
          const keep = o[name]
          ;[...san.L[name].children].forEach((e, i) => { if (keep !== true && !keep?.includes(i)) e.remove() })
        }
        if (o.vai) san.L.nam.remove()
        san.L.bien.remove(); san.L.chu.remove(); san.L.thoai.remove(); san.ke.remove()
        san.svg.querySelector('.nen').remove()
        const all = [...san.svg.querySelectorAll('*')]
        const styles = new Map(all.map((e) => { const s = getComputedStyle(e); return [e, { display: s.display, v: Object.fromEntries(PROPS.map((p) => [p, s.getPropertyValue(p)])) }] }))
        for (const e of all) {
          if (!e.isConnected) continue
          const s = styles.get(e)
          if (s.display === 'none' || s.v.opacity === '0') { e.remove(); continue }
          const inClip = e.closest('clipPath')
          if (!inClip && e.tagName !== 'defs' && !/radient/.test(e.tagName) && e.tagName !== 'filter') {
            for (const p of PROPS) {
              if (p.startsWith('stop') !== (e.tagName === 'stop')) continue
              let v = s.v[p]
              if (v === '' || v == null) continue
              // Attributes of containers would be inherited by shapes that set their own: keep it small.
              if (e.tagName === 'g' && p !== 'opacity') continue
              v = v.replace('rgba(0, 0, 0, 0)', 'none').replace(/px/g, '')
              if ((p === 'opacity' || p.endsWith('-opacity')) && v === '1') { e.removeAttribute(p); continue }
              if ((p === 'stroke' && v === 'none') || (p === 'paint-order' && v === 'normal') || (p === 'stroke-dasharray' && v === 'none')) { e.removeAttribute(p); continue }
              if (p === 'fill-rule' && v === 'nonzero') continue
              if ((p === 'stroke-linecap' || p === 'stroke-linejoin') && styles.get(e).v.stroke === 'none') continue
              if (p === 'stroke-width' && styles.get(e).v.stroke === 'none') continue
              e.setAttribute(p, v)
            }
          }
          if (e.tagName === 'text') {
            const t = getComputedStyle(e)
            e.setAttribute('font-family', "'Be Vietnam Pro',system-ui,sans-serif"); e.setAttribute('font-weight', t.fontWeight); e.setAttribute('font-size', t.fontSize.replace('px', '')); e.setAttribute('text-anchor', t.textAnchor)
            // Ink words stay readable on the dark of a curtain.
            e.setAttribute('stroke', '#fffdf6'); e.setAttribute('stroke-width', String(parseFloat(t.fontSize) * 0.16)); e.setAttribute('paint-order', 'stroke'); e.setAttribute('stroke-linejoin', 'round')
          }
          e.removeAttribute('style'); e.removeAttribute('class')
        }
        // Empty groups and unused definitions.
        for (const e of [...san.svg.querySelectorAll('g,defs')].reverse()) if (!e.children.length) e.remove()
        const used = san.svg.innerHTML
        for (const e of [...san.svg.querySelectorAll('[id]')]) if (!used.includes(`#${e.getAttribute('id')})`) && !used.includes(`#${e.getAttribute('id')}"`)) { if (/radient|clipPath|filter/.test(e.tagName)) e.remove(); else e.removeAttribute('id') }
        for (const e of [...san.svg.querySelectorAll('defs')]) if (!e.children.length) e.remove()
        let body = san.svg.innerHTML.replace(/(-?\d+\.\d{2,})/g, (n) => String(Math.round(+n * 10) / 10))
        // Matrices keep more digits than coordinates.
        const raw = san.svg.innerHTML
        const matrices = [...raw.matchAll(/transform="[^"]*"/g)].map((m) => m[0].replace(/(-?\d+\.\d{4,})/g, (n) => String(Math.round(+n * 1000) / 1000)))
        let i = 0
        body = body.replace(/transform="[^"]*"/g, () => matrices[i++])
        // Ids short and local to this file.
        const ids = [...body.matchAll(/ id="([^"]+)"/g)].map((m) => m[1])
        ids.forEach((id, n) => { body = body.split(`"${id}"`).join(`"i${n}"`).split(`#${id})`).join(`#i${n})`).split(`#${id}"`).join(`#i${n}"`) })
        if (o.round) body = `<clipPath id="r"><circle cx="${o.round[0]}" cy="${o.round[1]}" r="${o.round[2]}"/></clipPath><g clip-path="url(#r)">${body}</g>`
        host.remove()
        return { body, dat: o.ground ?? K0.dat, lon: K0.lon }
      }
      const open = draw(false)
      const shut = draw(true)
      const [fx, fy, fr, fb] = FAR
      const svg = (body, box, px) => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="${box[0]} ${box[1]} ${box[2]} ${box[3]}" width="${Math.round(box[2] * px)}" height="${Math.round(box[3] * px)}">${body}</svg>`
      // The bounding box of what is really painted.
      const S = 0.5
      const img = await load('data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg(open.body, [fx, fy, fr - fx, fb - fy], S)))
      const cv = document.createElement('canvas'); cv.width = img.width; cv.height = img.height
      const g = cv.getContext('2d', { willReadFrequently: true }); g.drawImage(img, 0, 0)
      const data = g.getImageData(0, 0, cv.width, cv.height).data
      let x0 = 1e9, y0 = 1e9, x1 = -1e9, y1 = -1e9
      for (let y = 0; y < cv.height; y++) for (let x = 0; x < cv.width; x++) if (data[(y * cv.width + x) * 4 + 3] > 12) { x0 = Math.min(x0, x); y0 = Math.min(y0, y); x1 = Math.max(x1, x); y1 = Math.max(y1, y) }
      let box = [x0 / S + fx - 6, y0 / S + fy - 6, (x1 + 1) / S + fx + 6, (y1 + 1) / S + fy + 6]
      if (o.crop) box = [Math.max(box[0], o.crop[0]), Math.max(box[1], o.crop[1]), Math.min(box[2], o.crop[2]), Math.min(box[3], o.crop[3])]
      box = box.map(Math.round)
      const view = [box[0], box[1], box[2] - box[0], box[3] - box[1]]
      // Intrinsic size: enough for the biggest it is ever shown (about 300 px at DPR 2).
      const px = Math.min(0.7, 520 / Math.max(view[2], view[3]))
      out[key] = { view, open: svg(open.body, view, px), shut: svg(shut.body, view, px), lon: open.lon, foot: Math.min(1, Math.max(0, (open.dat - box[1]) / view[3])) }
    }
    return out
  }, CAST)
  await browser.close()

  fs.rmSync(OUT, { recursive: true, force: true })
  fs.mkdirSync(OUT, { recursive: true })
  const meta = []
  let total = 0
  for (const [key, r] of Object.entries(result)) {
    const name = [...key].map((ch) => (ch === '*' ? 'l' : ch.codePointAt(0).toString(16))).join('')
    fs.writeFileSync(path.join(OUT, `${name}.svg`), r.open)
    total += r.open.length
    const blink = r.shut !== r.open
    if (blink) { fs.writeFileSync(path.join(OUT, `${name}-z.svg`), r.shut); total += r.shut.length }
    meta.push(`  '${key}': { file: '${name}', w: ${r.view[2]}, h: ${r.view[3]}, foot: ${r.foot.toFixed(3)}, blink: ${blink} },`)
    console.log(key, r.view.join(','), 'lon', r.lon, (r.open.length / 1024).toFixed(1) + 'k', blink ? '' : 'no-blink')
  }
  fs.writeFileSync(path.join(__dirname, 'meta.ts'), `// Written by gen.cjs: do not edit.\n/** w, h in scene units; foot: where the ground is, as a part of h; blink: has a closed-eyes picture. */\nexport const CAST_META: Record<string, { file: string; w: number; h: number; foot: number; blink: boolean }> = {\n${meta.join('\n')}\n}\n`)
  console.log('total', Math.round(total / 1024), 'kB')
})()
