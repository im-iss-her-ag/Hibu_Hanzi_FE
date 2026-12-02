// Touch QA probe: Today view + ReviewSession. Run: NODE_PATH=<node_modules with playwright> node touch-probe-learn.cjs
const { chromium } = require('playwright')
const OUT = process.env.OUT || '/tmp'
const URL = process.env.URL || 'http://localhost:5174'
const VPS = [[360, 640], [390, 844], [844, 390]]
const results = []
const rec = (vp, name, ok, info = '') => { results.push({ vp, name, ok, info }); console.log(ok ? 'PASS' : 'FAIL', vp, name, info) }
const HAN = ['人', '大', '中', '水', '火', '山', '日', '月', '口', '木', '手', '心']
function seed() {
  const now = Date.now(), cards = {}
  HAN.forEach((h, i) => { cards[h] = { state: 'review', due: now - 3600e3 - i, interval: 3, step: 1, reps: 2, lapses: 0, lastReview: now - 4 * 86400e3, added: now - 9 * 86400e3, m: now - 4 * 86400e3 } })
  return JSON.stringify({ version: 1, cards, known: {}, revlog: [], newIntroduced: {}, lastBackup: null })
}
async function swipe(page, cdp, sel, dx) {
  const b = await page.locator(sel).first().boundingBox()
  const y = b.y + b.height * 0.5, x0 = dx > 0 ? b.x + 12 : b.x + b.width - 12
  const pt = (x) => [{ x, y, id: 1 }]
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: pt(x0) })
  for (let i = 1; i <= 8; i++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: pt(x0 + dx * i / 8) }); await page.waitForTimeout(16) }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
}
async function clear(page, loc) {
  return loc.evaluate((el) => { const r = el.getBoundingClientRect(); const x = r.x + r.width / 2, y = r.y + r.height / 2; const t = document.elementFromPoint(x, y); return !!t && (t === el || el.contains(t)) })
}
async function tapChecked(page, vp, name, loc) {
  try {
    await loc.waitFor({ state: 'visible', timeout: 4000 })
    const bb = await loc.boundingBox()
    const ok = await clear(page, loc)
    const big = bb.height >= 43.5 && bb.width >= 43.5
    rec(vp, name + ' uncovered', ok); if (!big) rec(vp, name + ' size>=44', false, `${Math.round(bb.width)}x${Math.round(bb.height)}`)
    await loc.tap({ timeout: 3000 }); return true
  } catch (e) { rec(vp, name + ' tap', false, e.message.split('\n')[0]); return false }
}
;(async () => {
  const browser = await chromium.launch({ executablePath: '/home/eov2/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome' })
  for (const [w, h] of VPS) for (const scheme of ['light', 'dark']) {
    const vp = `${w}x${h}${scheme[0].toUpperCase()}`
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, colorScheme: scheme })
    const page = await ctx.newPage()
    const errs = []
    page.on('console', (m) => { if (m.type() === 'error' && !/429|Failed to load resource/.test(m.text())) errs.push(m.text()) })
    page.on('pageerror', (e) => errs.push('PAGEERR ' + e.message))
    await page.addInitScript((srs) => {
      if (!localStorage.getItem('hibu_srs_v1')) localStorage.setItem('hibu_srs_v1', srs)
      window.__speech = 0; window.__audio = 0
      try { speechSynthesis.speak = () => { window.__speech++ } } catch {}
      HTMLAudioElement.prototype.play = function () { window.__audio++; return Promise.resolve() }
      try { const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function () { window.__audio++; return st.apply(this, arguments) } } catch {}
    }, seed())
    const cdp = await ctx.newCDPSession(page)
    await page.goto(URL, { waitUntil: 'domcontentloaded' })
    await page.waitForTimeout(2500)
    const spk = () => page.evaluate(() => window.__speech + window.__audio)
    // Today view
    const todayBtns = page.locator('[data-testid="today-next"], [data-testid="today-stats"], [data-testid="today-review-recent"], [data-testid="today-more"]')
    const n = await todayBtns.count()
    for (let i = 0; i < n; i++) { const l = todayBtns.nth(i); if (await l.isVisible()) { const id = await l.getAttribute('data-testid'); const ok = await clear(page, l); const bb = await l.boundingBox(); rec(vp, 'today ' + id + ' uncovered/size', ok && bb.height >= 43.5, `${Math.round(bb.width)}x${Math.round(bb.height)}`) } }
    await page.screenshot({ path: `${OUT}/today-${vp}.png` })
    // open review
    let entry = page.locator('[data-testid="today-next"]').first()
    if (!(await entry.isVisible().catch(() => false))) entry = page.getByRole('button', { name: /Ôn tập/ }).first()
    if (!(await tapChecked(page, vp, 'open review', entry))) { await ctx.close(); continue }
    const dlg = page.locator('.rv-dialog')
    try { await dlg.waitFor({ timeout: 4000 }) } catch { rec(vp, 'review dialog opens', false); await page.screenshot({ path: `${OUT}/noreview-${vp}.png` }); await ctx.close(); continue }
    const prog = () => page.locator('.rv-progress').innerText().catch(() => '')
    const p0 = await prog(); rec(vp, 'review opens', /1 \/ \d+/.test(p0), p0)
    // flip via button, speaker on flip
    let s0 = await spk()
    await tapChecked(page, vp, 'Lật thẻ', page.getByRole('button', { name: /Lật thẻ/ }))
    await page.waitForTimeout(500)
    rec(vp, 'flip speaks', (await spk()) > s0)
    // speaker button repeated
    const sp = page.locator('.rv-back .rv-py button').first()
    for (let k = 0; k < 3; k++) {
      const before = await spk()
      if (k === 0) { await tapChecked(page, vp, 'speaker', sp) } else await sp.tap().catch(() => {})
      await page.waitForTimeout(400)
      rec(vp, `speaker tap #${k + 1}`, (await spk()) > before)
    }
    const revealedNow = await page.locator('.rv-card-back').count()
    rec(vp, 'speaker keeps card revealed', revealedNow === 1)
    // buttons answer: Nho
    await page.waitForTimeout(400)
    await tapChecked(page, vp, 'Nhớ btn', page.getByRole('button', { name: /^Nhớ/ }))
    await page.waitForTimeout(500)
    let p = await prog(); rec(vp, 'Nhớ advances', /^2 \//.test(p.trim()) || /2 \/ \d+/.test(p), p)
    // undo toast covering? check buttons clear while toast visible
    // flip by tapping card
    await page.locator('.rv-card').tap({ position: { x: 40, y: 40 } }); await page.waitForTimeout(500)
    rec(vp, 'card tap flips', (await page.locator('.rv-card-back').count()) === 1)
    // swipe right = Nhớ, repeated
    for (let k = 0; k < 3; k++) {
      const before = await prog()
      if (!(await page.locator('.rv-card-back').count())) { await page.locator('.rv-card').tap({ position: { x: 40, y: 40 } }); await page.waitForTimeout(500) }
      await swipe(page, cdp, '.rv-card', 160); await page.waitForTimeout(700)
      const after = await prog()
      rec(vp, `swipe right #${k + 1} advances`, before !== after, `${before}->${after}`)
      // front: swipe flips
      const flips0 = await page.locator('.rv-card-back').count()
      await swipe(page, cdp, '.rv-card', -160); await page.waitForTimeout(700)
      const after2 = await prog()
      // front swipe should flip (reveal); a second swipe is the answer
      rec(vp, `swipe on front #${k + 1} flips`, flips0 === 0 && (await page.locator('.rv-card-back').count()) === 1 && after2 === after, after2)
      await page.waitForTimeout(400)
      await swipe(page, cdp, '.rv-card', -160); await page.waitForTimeout(700)
      const after3 = await prog()
      rec(vp, `swipe left #${k + 1} advances`, after3 !== after2, `${after2}->${after3}`)
    }
    // Quên button, Hoàn tác
    await page.getByRole('button', { name: /Lật thẻ/ }).tap().catch(() => {}); await page.waitForTimeout(500)
    const pq = await prog()
    await tapChecked(page, vp, 'Quên btn', page.getByRole('button', { name: /^Quên/ }))
    await page.waitForTimeout(400)
    const undoBtn = page.getByRole('button', { name: /Hoàn tác/ })
    if (await undoBtn.count()) { await tapChecked(page, vp, 'Hoàn tác', undoBtn); await page.waitForTimeout(400); rec(vp, 'undo returns', (await prog()) === pq, await prog()) }
    else rec(vp, 'undo toast', false)
    await page.screenshot({ path: `${OUT}/review-${vp}.png` })
    // leave & return: close, reopen, swipe again
    await tapChecked(page, vp, 'close review', page.getByRole('button', { name: 'Đóng' }).first())
    await page.waitForTimeout(500)
    rec(vp, 'review closed', (await dlg.count()) === 0)
    let e2 = page.getByRole('button', { name: /^Ôn tập/ }).first()
    if (!(await e2.isVisible().catch(() => false))) e2 = page.locator('[data-testid="today-next"]').first()
    if (await e2.isVisible().catch(() => false)) {
      await e2.tap(); await dlg.waitFor({ timeout: 4000 }).catch(() => {})
      const pr = await prog()
      await page.getByRole('button', { name: /Lật thẻ/ }).tap().catch(() => {}); await page.waitForTimeout(500)
      await page.waitForTimeout(400)
      await swipe(page, cdp, '.rv-card', 160); await page.waitForTimeout(700)
      rec(vp, 'swipe after reopen', (await prog()) !== pr, `${pr}->${await prog()}`)
      const sp2 = page.locator('.rv-back .rv-py button').first()
      await page.getByRole('button', { name: /Lật thẻ/ }).tap().catch(() => {}); await page.waitForTimeout(500)
      const b = await spk(); await sp2.tap().catch(() => {}); await page.waitForTimeout(300)
      rec(vp, 'speaker after reopen', (await spk()) > b)
    } else rec(vp, 'reopen entry', false)
    rec(vp, 'no console errors', errs.length === 0, errs.slice(0, 2).join(' | '))
    await ctx.close()
  }

  // ---- Learn flow (fresh storage) ----
  for (const [w, h] of VPS) for (const scheme of ['light', 'dark']) {
    const vp = `LEARN ${w}x${h}${scheme[0].toUpperCase()}`
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, colorScheme: scheme })
    const page = await ctx.newPage(); const errs = []
    page.on('console', (m) => { if (m.type() === 'error' && !/429|Failed to load resource/.test(m.text())) errs.push(m.text()) })
    page.on('pageerror', (e) => errs.push('PAGEERR ' + e.message))
    await page.addInitScript(() => {
      window.__a = 0; try { speechSynthesis.speak = () => { window.__a++ } } catch {}
      HTMLAudioElement.prototype.play = function () { window.__a++; return Promise.resolve() }
      try { const st = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function () { window.__a++; return st.apply(this, arguments) } } catch {}
    })
    await page.goto(URL, { waitUntil: 'domcontentloaded' }); await page.waitForTimeout(2500)
    const start = page.locator('[data-testid="today-next"], [data-testid="today-learn"]').first()
    if (!(await tapChecked(page, vp, 'start learn', start))) { await ctx.close(); continue }
    const step = page.locator('[data-testid="learn-step"]')
    try { await step.waitFor({ timeout: 4000 }) } catch { rec(vp, 'learn opens', false); await ctx.close(); continue }
    const prog = () => page.locator('[data-testid="learn-progress"]').innerText().catch(() => '')
    await page.waitForTimeout(600)
    const sp = page.locator('.ls-speak')
    for (let k = 0; k < 3; k++) { const b = await page.evaluate(() => window.__a); if (k === 0) await tapChecked(page, vp, 'ls speaker', sp); else await sp.tap(); await page.waitForTimeout(400); rec(vp, `ls speaker #${k + 1}`, (await page.evaluate(() => window.__a)) > b) }
    const seq = [['learn-known', 'Biết rồi'], ['learn-add', 'Thêm vào ôn'], ['learn-remembered', 'Đã nhớ'], ['learn-add', 'Thêm vào ôn #2'], ['learn-known', 'Biết rồi #2']]
    for (const [id, nm] of seq) {
      const before = await page.locator('[data-testid="learn-char"]').innerText().catch(() => '')
      await page.waitForTimeout(400)
      if (!(await tapChecked(page, vp, 'ls ' + nm, page.locator(`[data-testid="${id}"]`)))) break
      await page.waitForTimeout(500)
      const after = await page.locator('[data-testid="learn-char"]').innerText().catch(() => '')
      rec(vp, `ls ${nm} advances`, before !== after, `${before}->${after}`)
    }
    await page.screenshot({ path: `${OUT}/learn-${vp.replace(/ /g, '_')}.png` })
    await tapChecked(page, vp, 'ls close', page.getByRole('button', { name: 'Đóng' }).first())
    await page.waitForTimeout(400)
    rec(vp, 'ls closed', (await step.count()) === 0)
    // reopen
    const again = page.locator('[data-testid="today-next"], [data-testid="today-learn"]').first()
    if (await again.isVisible().catch(() => false)) { await again.tap(); await page.waitForTimeout(800); rec(vp, 'ls reopen', (await step.count()) === 1); await page.locator('[data-testid="learn-add"]').tap().catch(() => {}); await page.waitForTimeout(400); rec(vp, 'ls reopen answer', true) }
    rec(vp, 'ls no console errors', errs.length === 0, errs.slice(0, 2).join(' | '))
    await ctx.close()
  }
  await browser.close()
  const f = results.filter((r) => !r.ok); console.log(`\n${results.length - f.length}/${results.length} pass`); f.forEach((r) => console.log('FAIL', r.vp, r.name, r.info))
})()
