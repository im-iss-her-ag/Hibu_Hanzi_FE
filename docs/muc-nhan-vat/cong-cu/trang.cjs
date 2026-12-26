// Chụp trang xem: node trang.cjs ra=/thư/mục "ten|chữ|rộng|cao|sang hoặc toi|giây đợi"
const { mo } = require('../../muc-dien/cong-cu/chrome.cjs')
;(async () => { const a = process.argv.slice(2), ra = a[0].startsWith('ra=') ? a.shift().slice(3) : process.cwd(), b = await mo()
  for (const x of a) { const [ten, c, w, h, m, g] = x.split('|'), p = await b.newPage({ viewport: { width: +w, height: +h }, colorScheme: m === 'toi' ? 'dark' : 'light' }); p.on('pageerror', (e) => console.log(ten, 'LỖI', e.message)); p.on('console', (m) => m.type() === 'error' && console.log(ten, m.text()))
    await p.goto('file://' + __dirname + '/../xem.html?c=' + encodeURIComponent(c)); await p.waitForTimeout(1000 * (g || 6)); await p.screenshot({ path: `${ra}/${ten}.png`, fullPage: true }); await p.close() }
  await b.close() })()
