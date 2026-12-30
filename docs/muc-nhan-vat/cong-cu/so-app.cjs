// So 1500 chữ giữa bản đóng gói cho app (src/scenes, build thật bằng vite.config.ts) và bộ vẽ gốc: SVG phải giống hệt ở chín thời điểm, không lỗi.
//   node docs/muc-nhan-vat/cong-cu/so-app.cjs [số trang chạy song song, mặc định 4] [chỉ thử các chữ này]
// Mỗi chữ chỉ nạp đúng tệp trong src/scenes/map.json, và dựng bằng buildStage() của app (chia việc nhỏ), nên kiểm luôn bản đồ.
const fs = require('fs'), os = require('os'), path = require('path'), http = require('http')
const R = path.join(__dirname, '..') + '/', WEB = path.join(R, '../..'), { mo } = require(R + '../muc-dien/cong-cu/chrome.cjs')
const N = +process.argv[2] || 4, ONLY = process.argv[3]
;(async () => {
  const out = fs.mkdtempSync(path.join(os.tmpdir(), 'so-app-'))
  process.env.VITE_SW = 'off'
  const { build } = await import(require.resolve('vite', { paths: [WEB] }).replace(/index\.cjs$/, 'dist/node/index.js'))
  const ENTRY = 'virtual:so-app'
  await build({
    root: WEB, configFile: path.join(WEB, 'vite.config.ts'), logLevel: 'warn',
    plugins: [{ name: 'so-app', resolveId: (id) => (id === ENTRY ? '\0' + ENTRY : null), load: (id) => (id === '\0' + ENTRY ? `import { loadScene, buildStage } from ${JSON.stringify(path.join(WEB, 'src/scenes/player.ts'))}\nwindow.APP = { loadScene, buildStage }` : null) }],
    build: { outDir: out, emptyOutDir: true, modulePreload: false, rolldownOptions: { input: { so: ENTRY } } },
  })
  const entry = fs.readdirSync(out + '/assets').find((f) => /^so-.*\.js$/.test(f))
  const names = fs.readFileSync(R + 'nap.js', 'utf8').match(/\[('.*?')\]/s)[1].match(/'[^']+'/g).map((s) => s.slice(1, -1))
  const server = http.createServer((req, res) => {
    const u = decodeURIComponent(req.url.split('?')[0])
    if (u === '/') return res.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end('<meta charset=utf-8><body>')
    const file = u.startsWith('/goc/') ? R + u.slice(5) : out + u
    if (!fs.existsSync(file)) return res.writeHead(404).end()
    res.writeHead(200, { 'content-type': file.endsWith('.css') ? 'text/css' : 'text/javascript; charset=utf-8' }).end(fs.readFileSync(file))
  })
  await new Promise((r) => server.listen(0, '127.0.0.1', r))
  const url = `http://127.0.0.1:${server.address().port}/`
  const b = await mo()
  let done = 0
  const results = await Promise.all(Array.from({ length: N }, async (_, phan) => {
    const p = await b.newPage(); p.on('pageerror', (e) => console.log('LỖI TRANG', e.message.slice(0, 200)))
    await p.goto(url)
    for (const t of names) await p.addScriptTag({ url: `/goc/${t}.js` })
    await p.addScriptTag({ url: `/assets/${entry}`, type: 'module' })
    await p.waitForFunction(() => window.APP)
    const all = await p.evaluate(() => NHOM.flatMap((n) => [...n.chu]))
    const list = (ONLY ? [...ONLY] : all).filter((_, i) => i % N === phan)
    const res = { n: list.length, khac: [], loi: [] }
    for (let i = 0; i < list.length; i += 25) {
      const r = await p.evaluate(async (part) => {
        // Thuộc tính sắp theo tên: Chrome ghi `style` vào danh sách trễ hay sớm tuỳ lúc trang được vẽ, thứ tự ấy không đổi hình.
        const ghi = (n) => (n.nodeType !== 1 ? n.nodeValue : `<${n.nodeName} ${[...n.attributes].map((a) => `${a.name}="${a.value}"`).sort().join(' ')}>${[...n.childNodes].map(ghi).join('')}</>`)
        const norm = (o) => { const h = ghi(o.firstChild), m = new Map([...h.matchAll(/ id="([^"]+)"/g)].map((x, i) => [x[1], 'i' + i])); return h.replace(/ id="([^"]+)"/g, (x, a) => ' id=' + m.get(a)).replace(/url\("?#([^)"]+)"?\)/g, (x, a) => 'url ' + (m.get(a) ?? 'LẠ')).replace(/href="#([^"]+)"/g, (x, a) => 'href ' + (m.get(a) ?? 'LẠ')) }
        const box = () => { const o = document.createElement('div'); o.style.cssText = 'width:300px;height:300px'; document.body.append(o); return o }
        const frames = (s, o) => { const D = s.K.D, at = [{ u: 1, ta: 0.6 }, { u: 1, ta: D * 0.3 }, { u: 1, ta: D * 0.55 }, { u: 1, ta: D * 0.8 }, { u: 0.5, ta: 0 }, { u: 0.97, ta: 0 }, { u: 1, ta: s.K.yenAnh ?? 4.1 }, { u: 0.5, ta: D, ve: 1 }, { u: 0, ta: 0 }]; return at.map((x) => { s.ve(x); return norm(o) }) }
        const khac = [], loi = [], signal = new AbortController().signal
        for (const c of part) {
          const a = box(), g = box()
          try {
            const core = await APP.loadScene(c, CHU[c].net, signal), app = frames(await APP.buildStage(core, a, c, signal), a)
            const s = new San(g, 'mau'); s.vao(c); const goc = frames(s, g)
            const i = app.findIndex((x, i) => x !== goc[i]); if (i >= 0) { let j = 0; while (app[i][j] === goc[i][j]) j++; khac.push([c, i, app[i].slice(j - 40, j + 40), goc[i].slice(j - 40, j + 40)]) }
          } catch (e) { loi.push([c, e.message]) }
          a.remove(); g.remove()
        }
        return { khac, loi }
      }, list.slice(i, i + 25))
      res.khac.push(...r.khac); res.loi.push(...r.loi)
      done += Math.min(25, list.length - i); process.stdout.write(`\r${done} chữ`)
    }
    return res
  }))
  await b.close(); server.close(); fs.rmSync(out, { recursive: true, force: true })
  const n = results.reduce((s, r) => s + r.n, 0), khac = results.flatMap((r) => r.khac), loi = results.flatMap((r) => r.loi)
  console.log(`\nso ${n} chữ: khác ${khac.length}, lỗi ${loi.length}`)
  for (const x of khac.slice(0, 6)) console.log('KHÁC', x.join(' | '))
  for (const x of loi.slice(0, 10)) console.log('LỖI', x.join(' '))
  if (khac.length || loi.length) process.exit(1)
})()
