// Bấm mọi nút chữ trong xem.html, bắt lỗi; đo nhịp khung hình của vài cảnh nặng. a = phần, b = số phần
const { mo } = require('../../muc-dien/cong-cu/chrome.cjs')
;(async () => { const b = await mo(); let loi = 0, dem = 0
  const p = await b.newPage({ viewport: { width: 1400, height: 900 } }); await p.goto('file:///mnt/sda1/hieubm/Hibu_Hanzi/FE/docs/muc-nhan-vat/xem.html'); await p.waitForTimeout(500)
  for (const c of process.argv[2]) console.log(c, await p.evaluate(async (c) => { [...document.querySelectorAll('button')].find((x) => x.textContent.trim()[0] === c).click(); await new Promise((r) => setTimeout(r, 2600)); const d = []; let t = performance.now(); await new Promise((r) => { const f = (n) => { d.push(n - t); t = n; d.length < 150 ? requestAnimationFrame(f) : r() }; requestAnimationFrame(f) }); d.sort((a, b) => a - b); return `giữa ${d[75].toFixed(1)} ms, chậm nhất 5% ${d[142].toFixed(1)} ms` }, c))
  await b.close() })()
