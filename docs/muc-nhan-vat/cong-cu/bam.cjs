// Bấm mọi nút chữ trong xem.html, bắt lỗi; đo nhịp khung hình của vài cảnh nặng. a = phần, b = số phần
const { mo } = require('../../muc-dien/cong-cu/chrome.cjs')
;(async () => { const b = await mo(); let loi = 0, dem = 0
  await Promise.all([0, 1].map(async (i) => { const p = await b.newPage({ viewport: { width: 1400, height: 900 } }); p.on('pageerror', (e) => { loi++; console.log('LỖI', e.message.slice(0, 200)) }); p.on('console', (m) => { if (m.type() === 'error') { loi++; console.log('console', m.text().slice(0, 200)) } })
    await p.goto('file:///mnt/sda1/hieubm/Hibu_Hanzi/FE/docs/muc-nhan-vat/xem.html'); await p.waitForTimeout(500)
    const so = await p.evaluate(async ([i, TU_, DEN_]) => { const chu = new Set(NHOM.filter((n) => n.so >= TU_ && n.so <= DEN_).flatMap((n) => [...n.chu])), l = [...document.querySelectorAll('button')].filter((x) => chu.has(x.textContent.trim()[0])).filter((_, j) => j % 2 === i); for (const x of l) { x.click(); await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r))) } return l.length }, [i, +process.argv[2], +process.argv[3]])
    dem += so; await p.close() }))
  console.log('đã bấm', dem, 'lỗi', loi)
  await b.close() })()
