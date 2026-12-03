// Study-screen scroll / overlay-hygiene / long-task probe. Usage:
//   NODE_PATH="/mnt/sda1/hieubm/eov-insights-fe (Copy 10)/node_modules" node scripts/scroll-probe.cjs
// Env: URL, OUT, VPS="360x640,390x844,844x390", SCHEMES="light,dark"
const { chromium } = require('playwright')
const OUT = process.env.OUT || '/tmp/claude-1000/-mnt-sda1-hieubm-Hibu-Hanzi/88cd1e47-1511-4ce0-b36f-1dc12fc21aa0/scratchpad/teamH/scroll/'
const URL = process.env.URL || 'http://localhost:5174/'
const VPS = (process.env.VPS || '360x640,390x844,844x390').split(',').map((s) => s.split('x').map(Number))
const SCHEMES = (process.env.SCHEMES || 'light,dark').split(',')
require('fs').mkdirSync(OUT, { recursive: true })
const results = []
const rec = (vp, name, ok, info = '') => { results.push({ vp, name, ok, info }); if (!ok) console.log('FAIL', vp, name, info) }
// Navigation budget: the dev server renders twice (StrictMode) with jsxDEV, ~4x the prod cost. Against a prod build
// (vite preview) the default is 120 (measured 0-58ms). Dev before Team H's LeftSidebar memo/deferral: 430-490ms; after: 195-265ms.
const NAV_LT_MAX = Number(process.env.NAV_LT_MAX || (/:5174\b/.test(process.env.URL || 'http://localhost:5174/') ? 300 : 120))
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const MAIN = 'main.main-scroll'

const INIT = () => {
  try {
    if (!localStorage.getItem('hibu_daily_v1')) localStorage.setItem('hibu_daily_v1', JSON.stringify({ version: 1, goal: 10, track: 'hsk', level: 1, minutes: 10, onboarded: Date.now(), days: {} }))
  } catch {}
  window.__lt = []
  try {
    new PerformanceObserver((l) => { for (const e of l.getEntries()) window.__lt.push({ s: e.startTime, d: e.duration }) }).observe({ type: 'longtask', buffered: true })
  } catch {}
}

async function openSession(browser, w, h, scheme, displayMode) {
  const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, colorScheme: scheme })
  await ctx.addInitScript(INIT)
  if (displayMode) await ctx.addInitScript((m) => { try { localStorage.setItem('hibu_display_mode', m) } catch {} }, displayMode)
  const page = await ctx.newPage()
  const cdp = await ctx.newCDPSession(page)
  await page.goto(URL, { waitUntil: 'networkidle' }).catch(() => {})
  await sleep(1200)
  await toStudy(page)
  return { ctx, page, cdp }
}
async function toStudy(page) {
  if (!(await page.$('.st-segmented'))) {
    const tb = await page.$('.tabbar .tb-item:nth-child(2)')
    if (tb) { await tb.tap().catch(() => {}); await sleep(800) }
  }
  return !!(await page.$('.st-segmented'))
}
async function setMode(page, idx) {
  const bb = await box(page, '.st-segmented button', idx)
  await page.touchscreen.tap(bb.x + bb.w / 2, bb.y + bb.h / 2); await sleep(500)
}
async function box(page, sel, i = 0) {
  return page.evaluate(([s, i]) => {
    const el = document.querySelectorAll(s)[i]; if (!el) return null
    const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }
  }, [sel, i])
}
const centre = async (page, sel) => { const b = await box(page, sel); return b && { x: b.x + b.w / 2, y: b.y + b.h / 2 } }
const scrollTop = (page) => page.evaluate((m) => document.querySelector(m)?.scrollTop ?? -1, MAIN)
const glyph = (page) => page.evaluate(() => document.querySelector('.st-glyph')?.textContent.trim() ?? null)
async function swipe(cdp, x0, y0, dx, dy) {
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: x0, y: y0 }] })
  for (let k = 1; k <= 10; k++) {
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: x0 + (dx * k) / 10, y: y0 + (dy * k) / 10 }] })
    await sleep(16)
  }
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
  await sleep(600)
}
async function tapAt(page, x, y) { await page.touchscreen.tap(x, y); await sleep(350) }
// centre the character box in the viewport (inside main) and return its centre
async function focusBox(page) {
  await page.evaluate(() => document.querySelector('.st-tianzige')?.scrollIntoView({ block: 'center' }))
  await sleep(250)
  return centre(page, '.st-tianzige')
}
const clampY = (y, h) => Math.max(2, Math.min(h - 2, y))

async function health(page, cdp, vp, label, h) {
  await sleep(400)
  const st = await page.evaluate((m) => {
    document.querySelector('.st-tianzige')?.scrollIntoView({ block: 'center' })
    const bad = []
    const d = (el) => el.tagName.toLowerCase() + (el.className && typeof el.className === 'string' ? '.' + el.className.trim().split(/\s+/).join('.') : '')
    document.querySelectorAll('[role=dialog]').forEach((e) => bad.push('dialog left: ' + d(e)))
    document.querySelectorAll('.pm-backdrop').forEach((e) => bad.push('.pm-backdrop in DOM: ' + d(e)))
    const ov = [document.documentElement, document.body, ...document.querySelectorAll('[style*="overflow"]')]
    new Set(ov).forEach((e) => { const s = e.getAttribute('style') || ''; if (/overflow(-y)?\s*:\s*hidden/.test(s)) bad.push(`inline overflow hidden on ${d(e)} style="${s.slice(0, 80)}"`) })
    const main = document.querySelector(m)
    if (main) { const i = main.closest('[inert]'); if (i) bad.push('main inert via ' + d(i)) } else bad.push('main missing')
    const cover = (sel) => {
      const el = document.querySelector(sel); if (!el) return null
      const r = el.getBoundingClientRect(); if (!r.width) return null
      const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
      return t && (el === t || el.contains(t)) ? null : `${sel} covered by ${t ? d(t) : 'null'}`
    }
    const c1 = cover('.st-tianzige'); if (c1) bad.push(c1)
    return bad
  }, MAIN)
  let ok = st.length === 0
  const notes = [...st]
  // scroll + next tap
  const sc = await focusBox(page)
  const nb = await box(page, '.sn-next')
  if (nb && nb.y >= 0 && nb.y + nb.h <= h) {
    const t = await page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); const n = document.querySelector('.sn-next'); return e && (e === n || n.contains(e)) ? null : e ? e.tagName + '.' + e.className : 'null' }, [nb.x + nb.w / 2, nb.y + nb.h / 2])
    if (t) { ok = false; notes.push('.sn-next covered by ' + t) }
  }
  if (sc && sc.y - 20 > 2) {
    const s0 = await scrollTop(page)
    // pick direction with room
    const up = await page.evaluate((m) => { const e = document.querySelector(m); return e.scrollTop + e.clientHeight < e.scrollHeight - 5 }, MAIN)
    await swipe(cdp, sc.x, sc.y, 0, up ? -Math.min(200, sc.y - 2) : Math.min(200, h - sc.y - 2))
    const s1 = await scrollTop(page)
    if (Math.abs(s1 - s0) < 20) { ok = false; notes.push(`swipe did not scroll main (${s0}->${s1})`) }
  }
  if (nb) {
    await page.evaluate(() => document.querySelector('.sn-next')?.scrollIntoView({ block: 'nearest' })); await sleep(200)
    const nb2 = await box(page, '.sn-next'); const g0 = await glyph(page)
    await tapAt(page, nb2.x + nb2.w / 2, nb2.y + nb2.h / 2); await sleep(300)
    const g1 = await glyph(page)
    if (g0 === g1) { ok = false; notes.push(`.sn-next tap did not change glyph (${g0})`) }
  }
  rec(vp, `health after ${label}`, ok, notes.join(' | '))
  return ok
}

const closeDialogBtn = async (page) => {
  const b = await page.$('.pm-close, [role=dialog] [aria-label^="Đóng"], .pm-dialog [aria-label^="Đóng"]')
  if (b) { await b.tap().catch(() => b.click().catch(() => {})); return true }
  return false
}
async function openMenu(page) {
  const b = await page.$('button[aria-label="Thêm"]'); if (!b) return false
  await b.tap(); await sleep(400); return true
}

;(async () => {
  const browser = await chromium.launch({ executablePath: '/home/eov2/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome' })
  for (const scheme of SCHEMES) for (const [w, h] of VPS) {
    const vp = `${w}x${h}${scheme[0].toUpperCase()}`
    try {
      // ---- 1. vertical scroll from the character, per display mode / writer mode
      for (const dm of ['modern', 'components']) {
        const { ctx, page, cdp } = await openSession(browser, w, h, scheme, dm)
        if (!(await page.$('.st-segmented'))) { rec(vp, `[${dm}] study screen reachable`, false, 'no .st-segmented'); await ctx.close(); continue }
        for (const [mi, mname] of [[0, 'Chữ'], [1, 'Nét']]) {
          await setMode(page, mi)
          const scrollable = await page.evaluate((m) => { const e = document.querySelector(m); return e ? e.scrollHeight - e.clientHeight : -1 }, MAIN)
          let c
          if (h < 500) c = await focusBox(page)
          else { await page.evaluate((m) => { document.querySelector(m).scrollTop = 0 }, MAIN); await sleep(250); c = await centre(page, '.st-tianzige') }
          const nm = `[${dm}/${mname}]`
          if (!c) { rec(vp, `${nm} .st-tianzige exists`, false, 'missing'); continue }
          if (c.y < 0 || c.y > h) { rec(vp, `${nm} swipe-up from char centre scrolls`, true, 'skipped: centre outside viewport'); continue }
          const s0 = await scrollTop(page)
          await swipe(cdp, c.x, c.y, 0, -Math.min(250, c.y - 2))
          const s1 = await scrollTop(page)
          rec(vp, `${nm} swipe UP from char centre scrolls main >=100 (or what's available)`, s1 - s0 >= Math.min(100, Math.min(250, c.y - 2) * 0.4) && s1 > s0, `scrollTop ${s0}->${s1} scrollable=${scrollable}`)
          let c2 = await centre(page, '.st-tianzige')
          // Landscape: after the swipe up the box centre can sit under the top tab bar (outside main). Bring it to
          // ~45% of the viewport so the DOWN swipe really starts on the character.
          const onChar = (p) => page.evaluate(([x, y]) => { const e = document.elementFromPoint(x, y); return !!e && !!e.closest('.st-tianzige') }, [p.x, p.y])
          if (c2 && !(await onChar(c2))) {
            await page.evaluate(([m, d]) => { document.querySelector(m).scrollTop -= d }, [MAIN, Math.round(h * 0.45 - c2.y)]); await sleep(250)
            c2 = await centre(page, '.st-tianzige')
          }
          if (c2 && c2.y > 0 && c2.y < h - 2 && (await scrollTop(page)) > 20) {
            const d0 = await scrollTop(page)
            await swipe(cdp, c2.x, c2.y, 0, Math.min(250, h - 2 - c2.y))
            const d1 = await scrollTop(page)
            rec(vp, `${nm} swipe DOWN from char centre scrolls main back`, d1 < d0, `scrollTop ${d0}->${d1}`)
          } else if (d => 0) rec(vp, `${nm} swipe DOWN from char centre`, true, 'skipped: centre off-screen after scroll')
        }
        await ctx.close()
      }

      // ---- 2/3/4/5 share one session (default display mode)
      const { ctx, page, cdp } = await openSession(browser, w, h, scheme, null)
      if (!(await page.$('.st-segmented'))) { rec(vp, 'study screen reachable', false, 'no .st-segmented'); await page.screenshot({ path: `${OUT}noscreen-${vp}.png` }); await ctx.close(); continue }
      await setMode(page, 0)

      // 2. horizontal / diagonal swipes must not navigate
      for (const [lbl, dx, dy] of [['horizontal -200x', -200, 0], ['diagonal -140x,-100y', -140, -100]]) {
        let c = await focusBox(page)
        const g0 = await glyph(page)
        await swipe(cdp, Math.min(w - 2, c.x + Math.max(0, dx > 0 ? 0 : 60)), c.y, dx, dy)
        const g1 = await glyph(page)
        rec(vp, `${lbl} swipe on char does not change glyph`, g0 === g1 && g0 !== null, `${g0} -> ${g1}`)
      }

      // 3. quiz mode: swipe outside the box scrolls
      await setMode(page, 2)
      {
        await page.evaluate((m) => { document.querySelector(m).scrollTop = 0 }, MAIN); await sleep(250)
        const find = () => page.evaluate((lim) => {
          for (const s of ['.st-info', '.st-meta']) { const e = document.querySelector(s); if (!e) continue
            const r = e.getBoundingClientRect(); if (!r.width) continue
            const y = Math.max(r.top, 10) + 8, x = r.x + r.width / 2
            if (y < lim && y < r.bottom) { const t = document.elementFromPoint(x, y); if (t && e.contains(t)) return { s, x, y } } }
          return null }, h - 90)
        let tgt = await find()
        if (!tgt) { await page.evaluate((m) => { document.querySelector(m).scrollTop = 300 }, MAIN); await sleep(300); tgt = await find() }
        if (!tgt) rec(vp, '[Viết] swipe outside box scrolls main', true, 'skipped: no .st-info/.st-meta visible at scrollTop 0')
        else {
          const s0 = await scrollTop(page)
          await swipe(cdp, tgt.x, tgt.y, 0, -Math.min(200, tgt.y - 2))
          const s1 = await scrollTop(page)
          const sh = await page.evaluate((m) => { const e = document.querySelector(m); return e.scrollHeight - e.clientHeight }, MAIN)
          rec(vp, `[Viết] swipe starting on ${tgt.s} scrolls main`, s1 > s0 || sh <= 5, `scrollTop ${s0}->${s1} scrollable=${sh} start=${Math.round(tgt.x)},${Math.round(tgt.y)}`)
        }
      }
      await setMode(page, 0)

      // 4. overlay hygiene
      await page.evaluate((m) => { document.querySelector(m).scrollTop = 0 }, MAIN); await sleep(200)
      // (a) menu open + close by tapping main
      if (await openMenu(page)) {
        const open = await page.evaluate(() => document.getElementById('sh-menu-popover')?.hasAttribute('data-open'))
        rec(vp, 'menu opens on tap', !!open, '')
        const mb = await box(page, '.st-info') || await box(page, MAIN)
        const pop = await box(page, '#sh-menu-popover')
        // tap a point in main that's outside the popover
        let tx = w / 2, ty = h - 80
        if (pop && ty > pop.y && ty < pop.y + pop.h) ty = Math.max(pop.y + pop.h + 5, 5)
        if (ty > h - 70 || ty < 0) { tx = 10; ty = h / 2 }
        await tapAt(page, tx, ty)
        const stillOpen = await page.evaluate(() => document.getElementById('sh-menu-popover')?.hasAttribute('data-open'))
        rec(vp, 'menu closes on tap outside', !stillOpen, `tapped ${Math.round(tx)},${Math.round(ty)}`)
        if (stillOpen) { await page.keyboard.press('Escape'); await sleep(300) }
        await health(page, cdp, vp, 'menu open/close', h)
      } else rec(vp, 'menu trigger exists', false, 'no button[aria-label="Thêm"]')

      // (b) dialog-opening menu items
      for (const item of ['Bảng Pinyin', 'Sổ tay chữ đã lưu', 'Sao lưu', 'Đoán nghĩa', 'Luyện thanh điệu']) {
        for (const how of ['close-btn', 'history-back']) {
          if (!(await openMenu(page))) { rec(vp, `${item} [${how}] menu open`, false, 'menu trigger missing'); continue }
          const el = await page.evaluateHandle((t) => [...document.querySelectorAll('#sh-menu-popover .sh-menu-item')].find((b) => b.textContent.includes(t)) || null, item)
          const node = el.asElement()
          if (!node) { rec(vp, `${item} [${how}] menu item exists`, true, 'skipped: item not present'); await page.keyboard.press('Escape'); await sleep(300); continue }
          await node.scrollIntoViewIfNeeded().catch(() => {})
          const b = await node.boundingBox()
          await tapAt(page, b.x + b.width / 2, b.y + b.height / 2); await sleep(500)
          const opened = await page.evaluate(() => !!document.querySelector('[role=dialog], .pm-dialog, .pm-backdrop'))
          rec(vp, `${item} [${how}] opens something`, opened, '')
          if (how === 'close-btn') {
            const c = await closeDialogBtn(page)
            if (!c) { rec(vp, `${item} close button found`, false, 'no .pm-close / [aria-label^="Đóng"]'); await page.keyboard.press('Escape') }
          } else {
            await page.goBack().catch(() => {})
          }
          await health(page, cdp, vp, `${item} / ${how}`, h)
          await toStudy(page)
        }
      }

      // (c) search
      {
        const sb = await page.$('button[aria-label*="Tìm"]')
        if (sb && await sb.isVisible()) {
          await sb.tap(); await sleep(500)
          const closed = (await closeDialogBtn(page)) || (await page.goBack().then(() => true).catch(() => false))
          if (!(await page.evaluate(() => !!document.querySelector('[role=dialog]'))) === false) await page.keyboard.press('Escape')
          await health(page, cdp, vp, 'search open/close', h)
          await toStudy(page)
        } else rec(vp, 'search trigger', true, 'skipped: not present/visible')
      }

      // (d) homophone panel
      {
        const hp = await page.$('.hp-trigger')
        if (hp) {
          await hp.scrollIntoViewIfNeeded().catch(() => {})
          await hp.tap().catch(() => {}); await sleep(500)
          const c = await closeDialogBtn(page)
          if (!c) await hp.tap().catch(() => {})
          await health(page, cdp, vp, 'homophone panel toggle', h)
        } else rec(vp, 'homophone trigger', true, 'skipped: not present')
      }

      // (e) bottom tabs
      const ntabs = await page.evaluate(() => document.querySelectorAll('.tabbar .tb-item').length)
      for (let i = 1; i <= ntabs; i++) {
        const tb = await box(page, '.tabbar .tb-item', i - 1)
        if (!tb) continue
        await tapAt(page, tb.x + tb.w / 2, tb.y + tb.h / 2); await sleep(500)
        // A tab may legitimately open a modal (Ôn tập -> review session): close it like a user would first.
        if (await page.$('.pm-dialog, [role=dialog]')) { await closeDialogBtn(page); await sleep(500) }
        await toStudy(page)
        const st = await box(page, '.tabbar .tb-item', 1)
        await tapAt(page, st.x + st.w / 2, st.y + st.h / 2); await sleep(500)
        await health(page, cdp, vp, `tab ${i} then study`, h)
      }

      // 5. long tasks under 4x CPU throttle
      await toStudy(page); await setMode(page, 0)
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 4 })
      let worst = 0, cnt = 0
      for (let i = 0; i < 6; i++) {
        const c = await focusBox(page)
        if (!c) break
        const t0 = await page.evaluate(() => performance.now())
        const up = i % 2 === 0
        await swipe(cdp, c.x, c.y, 0, up ? -Math.min(200, c.y - 2) : Math.min(200, h - 2 - c.y))
        const t1 = await page.evaluate(() => performance.now())
        const lt = await page.evaluate(([a, b]) => window.__lt.filter((e) => e.s >= a && e.s <= b), [t0, t1])
        cnt += lt.length; worst = Math.max(worst, ...lt.map((e) => e.d), 0)
      }
      rec(vp, 'no long task >100ms during 6 swipes @4x CPU', worst <= 100, `max=${Math.round(worst)}ms count=${cnt}`)
      {
        const t0 = await page.evaluate(() => performance.now()); let w2 = 0, n2 = 0
        for (let i = 0; i < 5; i++) {
          const nb = await box(page, '.sn-next'); if (!nb) break
          await page.evaluate(() => document.querySelector('.sn-next')?.scrollIntoView({ block: 'nearest' })); await sleep(150)
          const b2 = await box(page, '.sn-next')
          await tapAt(page, b2.x + b2.w / 2, b2.y + b2.h / 2); await sleep(400)
        }
        const lt = await page.evaluate((a) => window.__lt.filter((e) => e.s >= a), t0)
        n2 = lt.length; w2 = Math.max(0, ...lt.map((e) => e.d))
        rec(vp, `long task after 5 .sn-next taps @4x CPU (<=${NAV_LT_MAX}ms)`, w2 <= NAV_LT_MAX, `max=${Math.round(w2)}ms count=${n2}`)
      }
      await cdp.send('Emulation.setCPUThrottlingRate', { rate: 1 })
      await page.screenshot({ path: `${OUT}end-${vp}.png` })
      await ctx.close()
    } catch (e) {
      rec(vp, 'script exception', false, String(e.stack || e).slice(0, 400))
    }
  }
  await browser.close()
  const f = results.filter((r) => !r.ok)
  const by = {}
  results.forEach((r) => { (by[r.vp] ||= { pass: 0, fail: 0 })[r.ok ? 'pass' : 'fail']++ })
  console.table(by)
  require('fs').writeFileSync(OUT + 'results.json', JSON.stringify(results, null, 1))
  f.forEach((r) => console.log('FAIL', r.vp, r.name, r.info))
  console.log(`TOTAL ${results.length} PASS ${results.length - f.length} FAIL ${f.length}`)
  process.exit(f.length ? 1 : 0)
})()
