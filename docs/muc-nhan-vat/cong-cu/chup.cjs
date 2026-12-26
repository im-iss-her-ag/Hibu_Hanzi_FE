// Chụp ảnh: node chup.cjs ra=/thư/mục/tạm "ten|c=爸奶&ta=1,3,5&cot=6|rộng" "ten2|nv=bo,me|1200" "ten3|/đường/dẫn/trang.html?c=爸|390" ...
// Phần giữa là tham số của to.html, hoặc một đường dẫn tuyệt đối. Lỗi console in ra màn hình. Mỗi lần gọi nên gộp nhiều ảnh.
const { mo } = require('../../muc-dien/cong-cu/chrome.cjs')
// Nhiều người cùng chụp: tối đa 4 trình duyệt một lúc, ai tới sau thì chờ. Mỗi chỗ là một tệp ghi số tiến trình; tiến trình đã tắt thì chỗ ấy trống lại.
const fs = require('fs'), CHO = require('os').tmpdir() + '/muc-chup-'
const song = (n) => { try { process.kill(n, 0); return true } catch { return false } }
const choLuot = async () => { for (;;) { for (let i = 0; i < 4; i++) { const t = CHO + i; try { fs.writeFileSync(t, '' + process.pid, { flag: 'wx' }); const nha = () => { try { if (fs.readFileSync(t, 'utf8') === '' + process.pid) fs.unlinkSync(t) } catch {} }; process.on('exit', nha); for (const s of ['SIGTERM', 'SIGINT']) process.on(s, () => process.exit(1)); return nha } catch { let n = 0; try { n = +fs.readFileSync(t, 'utf8') } catch {} if (n && !song(n)) try { fs.unlinkSync(t) } catch {} } } await new Promise((r) => setTimeout(r, 250)) } }
;(async () => { const a = process.argv.slice(2), ra = a[0].startsWith('ra=') ? a.shift().slice(3) : process.cwd(), xong = await choLuot(), b = await mo()
  // Chụp 3 tờ một lúc. Trang lỗi thì bỏ ngay, không chờ hết giờ.
  const mot = async (x) => { const [ten, u, w] = x.split('|'), p = await b.newPage({ viewport: { width: +(w || 1400), height: 600 } }), bao = (...v) => console.log(ten, ...v)
    let hong; const loi = new Promise((r) => { hong = r })
    p.on('pageerror', (e) => { bao('LỖI', e.message, (e.stack || '').slice(0, 300)); hong() }); p.on('console', (m) => m.type() === 'error' && bao(m.text()))
    await p.goto('file://' + (u[0] === '/' ? u : __dirname + '/to.html?' + u)); await Promise.race([loi, p.waitForFunction('window.xong', null, { timeout: 20000 }).catch(() => p.isClosed() || bao('quá giờ'))]); await p.waitForTimeout(120); await p.screenshot({ path: `${ra}/${ten}.png`, fullPage: true }); await p.close() }
  const viec = [...a]; await Promise.all([0, 1, 2].map(async () => { while (viec.length) await mot(viec.shift()) }))
  await b.close(); xong() })()
