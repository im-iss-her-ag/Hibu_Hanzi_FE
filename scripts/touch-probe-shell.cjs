// Touch QA probe: shell/header/menu/tabbar/backup dialogs/overlay history. Usage: NODE_PATH=... node scripts/touch-probe-shell.cjs
const { chromium } = require('playwright')
const OUT = process.env.OUT || '/tmp/claude-1000/-mnt-sda1-hieubm-Hibu-Hanzi/88cd1e47-1511-4ce0-b36f-1dc12fc21aa0/scratchpad/teamB/a1/'
const URL = process.env.URL || 'http://localhost:5174/'
const VPS = process.env.ONLY ? [process.env.ONLY.split('x').map(Number)] : [[360, 640], [390, 844], [844, 390]]
const results = []
const rec = (vp, name, ok, info = '') => { results.push({ vp, name, ok, info }); console.log(ok ? 'PASS' : 'FAIL', vp, name, info) }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))

// element at the centre of loc is loc or inside it
async function hit(page, sel) {
  return page.evaluate((s) => {
    const el = document.querySelector(s); if (!el) return 'missing'
    const r = el.getBoundingClientRect(); if (!r.width) return 'zero'
    const x = r.x + r.width / 2, y = r.y + r.height / 2
    const t = document.elementFromPoint(x, y)
    if (t && (el === t || el.contains(t))) return 'ok'
    return 'covered by ' + (t ? t.tagName + '.' + String(t.className).slice(0, 40) : 'null')
  }, sel)
}
async function size(page, sel) {
  return page.evaluate((s) => { const r = document.querySelector(s)?.getBoundingClientRect(); return r ? [Math.round(r.width), Math.round(r.height)] : null }, sel)
}
async function tapSel(page, sel) {
  const b = await page.locator(sel).first().boundingBox()
  if (!b) throw new Error('no box ' + sel)
  await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2)
}
async function check(page, vp, name, sel, { minH = 44, minW = 44 } = {}) {
  const h = await hit(page, sel); const s = await size(page, sel)
  const small = s && (s[0] < minW || s[1] < minH)
  rec(vp, `${name} hit`, h === 'ok', h)
  rec(vp, `${name} size>=44`, !small, JSON.stringify(s))
}

;(async () => {
  const browser = await chromium.launch({ executablePath: '/home/eov2/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome' })
  for (const scheme of ['light', 'dark']) for (const [w, h] of VPS) {
    const vp = `${w}x${h}${scheme[0].toUpperCase()}`
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, colorScheme: scheme })
    await ctx.addInitScript(() => {
      try {
        if (!localStorage.getItem('hibu_daily_v1')) localStorage.setItem('hibu_daily_v1', JSON.stringify({ version: 1, goal: 10, track: 'hsk', level: 1, minutes: 10, onboarded: Date.now(), days: {} }))
      } catch {}
    })
    const page = await ctx.newPage()
    const errs = []
    page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)) })
    page.on('pageerror', (e) => errs.push('PAGEERR ' + e.message.slice(0, 200)))
    await page.goto(URL, { waitUntil: 'networkidle' }).catch(() => {})
    await sleep(1500)
    await page.screenshot({ path: `${OUT}home-${vp}.png` })
    const phone = w < 768
    // tabbar
    if (phone) {
      for (const [i, n] of [[0, 'today'], [1, 'studio'], [2, 'review'], [3, 'library']]) {
        const sel = `.tabbar .tb-item:nth-child(${i + 1})`
        await check(page, vp, 'tab ' + n, sel)
      }
    }
    // header buttons
    const hdr = await page.evaluate(() => [...document.querySelectorAll('header button, .shell-header button, .sh-header button')].map((b) => (b.getAttribute('aria-label') || b.title || b.textContent || '').trim().slice(0, 30)))
    console.log(vp, 'header buttons', JSON.stringify(hdr))
    // menu twice
    for (let i = 0; i < 2; i++) {
      await check(page, vp, 'menu trigger #' + i, 'button[aria-label="Thêm"]')
      await tapSel(page, 'button[aria-label="Thêm"]'); await sleep(300)
      const open = await page.evaluate(() => { const p = document.getElementById('sh-menu-popover'); return p.hasAttribute('data-open') && !p.inert })
      rec(vp, 'menu opens #' + i, open)
      if (open) {
        const items = await page.evaluate(() => [...document.querySelectorAll('#sh-menu-popover button')].map((b, i) => { b.setAttribute('data-pi', i); const r = b.getBoundingClientRect(); return { i, t: (b.textContent || '').trim().slice(0, 24), w: Math.round(r.width), h: Math.round(r.height) } }))
        for (const it of items.filter((x) => x.w > 0)) {
          const hh = await hit(page, `#sh-menu-popover button[data-pi="${it.i}"]`)
          const vis = await page.evaluate((i) => { const r = document.querySelector(`#sh-menu-popover button[data-pi="${i}"]`).getBoundingClientRect(); return r.top >= 0 && r.bottom <= innerHeight }, it.i)
          if (i === 0) rec(vp, `menu item "${it.t}" hit/size`, hh === 'ok' && it.h >= 44 || !vis && 'scroll', `${hh} ${it.w}x${it.h} inView=${vis}`)
        }
        if (i === 0) await page.screenshot({ path: `${OUT}menu-${vp}.png` })
        // close by tap outside
        await page.touchscreen.tap(w / 2, h - 5); await sleep(300)
        const closed = await page.evaluate(() => { const p = document.getElementById('sh-menu-popover'); return !p.hasAttribute('data-open') && p.inert })
        rec(vp, 'menu closes on outside tap #' + i, closed)
        if (!closed) { await tapSel(page, 'button[aria-label="Thêm"]'); await sleep(200) }
      }
    }

    // ---- overlays: open/close twice, Back closes top layer only, after navigating away and back
    const ovd = () => page.evaluate(() => history.state?.ovd ?? 0)
    const openMenuItem = async (label) => {
      await tapSel(page, 'button[aria-label="Thêm"]'); await sleep(250)
      const sel = `#sh-menu-popover button:has-text("${label}")`
      const hh = await hit(page, sel.replace(':has-text("' + label + '")', '')) // trigger sanity
      await page.locator(sel).first().evaluate((e) => e.scrollIntoView({ block: 'center' })); await sleep(150)
      const b = await page.locator(sel).first().boundingBox()
      const cover = await page.evaluate(([x, y]) => { const t = document.elementFromPoint(x, y); return t ? !!t.closest('#sh-menu-popover') : false }, [b.x + b.width / 2, b.y + b.height / 2])
      rec(vp, `menu "${label}" not covered`, cover)
      await page.touchscreen.tap(b.x + b.width / 2, b.y + b.height / 2); await sleep(500)
    }
    const overlays = [
      ['Bảng Pinyin', 'menu', '.pm-dialog, [role=dialog]'],
      ['Sổ tay chữ đã lưu', 'menu', '.pm-dialog, [role=dialog]'],
      ['Sao lưu / khôi phục', 'menu', '.bk-dialog'],
      ['Đoán nghĩa qua Hán Việt', 'menu', null],
      ['Luyện thanh điệu', 'menu', null],
      ['Tìm kiếm', 'search', null],
    ]
    for (const [label, kind] of overlays) {
      const base = await ovd()
      for (let i = 0; i < 2; i++) {
        try {
          if (kind === 'menu') await openMenuItem(label)
          else { await page.evaluate(() => { const b = [...document.querySelectorAll('button[aria-label="Tìm kiếm"], button[aria-label^="Tìm chữ"]')].find((x) => x.getBoundingClientRect().width > 0); b.setAttribute('data-sb', '1') }); await check(page, vp, 'search btn', '[data-sb]'); await tapSel(page, '[data-sb]'); await page.evaluate(() => document.querySelector('[data-sb]').removeAttribute('data-sb')); await sleep(500) }
        } catch (e) { rec(vp, `${label} open #${i}`, false, e.message.slice(0, 80)); break }
        const d1 = await ovd(); rec(vp, `${label} opens #${i}`, d1 === base + 1, `ovd ${base}->${d1}`)
        if (i === 0) await page.screenshot({ path: `${OUT}ov-${label.slice(0, 6).replace(/\W/g, '_')}-${vp}.png` })
        // is the top-most element at centre-screen & close control reachable?
        const closeSel = '.pm-close, button[aria-label="Đóng"], button[aria-label^="Đóng"]'
        const hasClose = await page.locator(closeSel).first().count()
        if (hasClose && i === 0) await check(page, vp, `${label} close btn`, closeSel)
        if (i === 0 && hasClose) { await tapSel(page, closeSel); await sleep(500) } else { await page.goBack(); await sleep(500) }
        const d2 = await ovd(); rec(vp, `${label} closes #${i} (${i === 0 && hasClose ? 'btn' : 'Back'})`, d2 === base, `ovd=${d2}`)
        rec(vp, `${label} stays in app after close #${i}`, page.url().startsWith(URL.slice(0, 20)))
      }
      // Back-closes then Back again keeps app (does not leave): url still app
    }
    // back after navigating away (tabs) and back
    if (phone) {
      await tapSel(page, '.tabbar .tb-item:nth-child(2)'); await sleep(600)
      await tapSel(page, '.tabbar .tb-item:nth-child(1)'); await sleep(600)
      await tapSel(page, '.tabbar .tb-item:nth-child(4)'); await sleep(700)
      await page.screenshot({ path: `${OUT}library-${vp}.png` })
      const lib = await ovd(); console.log(vp, 'after library tab ovd', lib)
      await tapSel(page, '.tabbar .tb-item:nth-child(1)'); await sleep(500)
      await tapSel(page, '.tabbar .tb-item:nth-child(3)'); await sleep(900)
      const rv = await ovd(); rec(vp, 'review tab opens overlay', rv >= 1, 'ovd=' + rv)
      await page.screenshot({ path: `${OUT}review-${vp}.png` })
      await page.goBack(); await sleep(700)
      rec(vp, 'review Back closes', (await ovd()) === 0 && page.url().startsWith(URL.slice(0, 20)))
    }
    // dialogs after nav: backup again
    await openMenuItem('Sao lưu / khôi phục'); await sleep(300)
    const dl = await page.evaluate(() => [...document.querySelectorAll('.bk-dialog button, .bk-dialog summary, .bk-dialog label.pm-btn')].map((b, i) => { b.scrollIntoView({ block: 'center' }); b.setAttribute('data-bi', i); const r = b.getBoundingClientRect(); const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); const inClosed = !!b.closest('details:not([open])') && b.tagName !== 'SUMMARY'; const vis = !inClosed && r.width > 0 && r.bottom > 0 && r.top < innerHeight; return { i, t: (b.textContent || '').trim().slice(0, 20), w: Math.round(r.width), h: Math.round(r.height), ok: vis ? (t === b || b.contains(t)) : null } }))
    for (const b of dl) if (b.ok !== null) rec(vp, `backup el "${b.t}" hit & >=44h`, b.ok && b.h >= 44, `${b.w}x${b.h} ok=${b.ok}`)
    await page.screenshot({ path: `${OUT}backup-${vp}.png` })
    await page.goBack(); await sleep(500)
    rec(vp, 'backup Back closes', (await ovd()) === 0)
    rec(vp, 'console errors', errs.filter((e) => !/429|Failed to load resource/.test(e)).length === 0, errs.slice(0, 3).join(' | '))
    await ctx.close()
  }
  await browser.close()
  const f = results.filter((r) => !r.ok)
  console.log(`\n${results.length - f.length}/${results.length} pass`); f.forEach((r) => console.log('FAIL', r.vp, r.name, r.info))
})()
