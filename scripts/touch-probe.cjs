// Study-screen touch probe. Usage:
//   NODE_PATH="/mnt/sda1/hieubm/eov-insights-fe (Copy 10)/node_modules" node FE/scripts/touch-probe.cjs
// Env: URL, OUT, VPS="360x640,390x844", SCHEMES="light,dark"
const { chromium } = require('playwright')
const OUT = process.env.OUT || '/tmp/claude-1000/-mnt-sda1-hieubm-Hibu-Hanzi/88cd1e47-1511-4ce0-b36f-1dc12fc21aa0/scratchpad/teamA/'
const URL = process.env.URL || 'http://localhost:5174/'
const VPS = (process.env.VPS || '360x640,390x844,844x390').split(',').map((s) => s.split('x').map(Number))
const SCHEMES = (process.env.SCHEMES || 'light,dark').split(',')
require('fs').mkdirSync(OUT, { recursive: true })
const results = []
const rec = (vp, name, ok, info = '') => { results.push({ vp, name, ok, info }); if (!ok) console.log('FAIL', vp, name, info) }
const sleep = (ms) => new Promise((r) => setTimeout(r, ms))
const MODES = { 'Chữ': 'display', 'Nét': 'animate', 'Viết': 'quiz' }

const INIT = () => {
  try {
    if (!localStorage.getItem('hibu_daily_v1')) localStorage.setItem('hibu_daily_v1', JSON.stringify({ version: 1, goal: 10, track: 'hsk', level: 1, minutes: 10, onboarded: Date.now(), days: {} }))
  } catch {}
  window.__calls = { speak: 0, audioCtx: 0, play: 0, click: 0 }
  try {
    const ss = window.speechSynthesis
    if (ss) { const o = ss.speak.bind(ss); ss.speak = (u) => { window.__calls.speak++; try { o(u) } catch {} } }
  } catch {}
  const op = HTMLMediaElement.prototype.play
  HTMLMediaElement.prototype.play = function () { window.__calls.play++; try { return op.call(this) } catch { return Promise.resolve() } }
  const AC = window.AudioContext || window.webkitAudioContext
  if (AC) {
    const cs = AC.prototype.createBufferSource
    AC.prototype.createBufferSource = function () { window.__calls.audioCtx++; return cs.call(this) }
    const co = AC.prototype.createOscillator
    AC.prototype.createOscillator = function () { window.__calls.audioCtx++; return co.call(this) }
  }
  addEventListener('click', () => { window.__calls.click++ }, true)
}

async function box(page, sel, i = 0) {
  return page.evaluate(([s, i]) => {
    const el = document.querySelectorAll(s)[i]; if (!el) return null
    const r = el.getBoundingClientRect(); return { x: r.x, y: r.y, w: r.width, h: r.height }
  }, [sel, i])
}
async function hit(page, sel, i = 0) {
  return page.evaluate(([s, i]) => {
    const el = document.querySelectorAll(s)[i]; if (!el) return 'missing'
    const r = el.getBoundingClientRect(); if (!r.width) return 'zero'
    const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2)
    if (t && (el === t || el.contains(t))) return 'ok'
    return 'covered by ' + (t ? t.tagName + '.' + String(t.className && t.className.baseVal !== undefined ? t.className.baseVal : t.className).slice(0, 40) : 'null')
  }, [sel, i])
}
// multi-point hit test: centre + points 20%/80% of the box (a real finger rarely lands on the exact centre)
async function hitAll(page, sel, i = 0) {
  return page.evaluate(([s, i]) => {
    const el = document.querySelectorAll(s)[i]; if (!el) return 'missing'
    const r = el.getBoundingClientRect(); const bad = []
    for (const fy of [0.2, 0.5, 0.8]) for (const fx of [0.25, 0.5, 0.75]) {
      const t = document.elementFromPoint(r.x + r.width * fx, r.y + r.height * fy)
      if (!(t && (el === t || el.contains(t)))) bad.push(`${fx},${fy}:${t ? t.tagName + '<' + (t.parentElement && t.parentElement.className) + (t.closest('.st-writer') ? ' IN-WRITER hidden=' + t.closest('.st-writer').hidden : '') : 'null'}`)
    }
    return bad.length ? 'covered ' + bad.slice(0, 3).join(' ') : 'ok'
  }, [sel, i])
}
async function rects(page) {
  return page.evaluate(() => Object.fromEntries(['.st-hero', '.st-stage', '.st-info'].map((s) => {
    const r = document.querySelector(s)?.getBoundingClientRect(); return [s, r ? [Math.round(r.x), Math.round(r.y + scrollY), Math.round(r.width), Math.round(r.height)] : null]
  })))
}
async function cdpTap(cdp, x, y) {
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x, y }] })
  await sleep(40)
  await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
}
const activeMode = (page) => page.evaluate(() => {
  const b = [...document.querySelectorAll('.st-segmented button')].find((x) => x.getAttribute('aria-pressed') === 'true')
  return b ? b.textContent.trim() : null
})

;(async () => {
  const browser = await chromium.launch({ executablePath: '/home/eov2/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome' })
  for (const scheme of SCHEMES) for (const [w, h] of VPS) {
    const vp = `${w}x${h}${scheme[0].toUpperCase()}`
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, colorScheme: scheme })
    await ctx.addInitScript(INIT)
    const page = await ctx.newPage()
    const cdp = await ctx.newCDPSession(page)
    const errs = []
    page.on('console', (m) => { if (m.type() === 'error') errs.push(m.text().slice(0, 200)) })
    page.on('pageerror', (e) => errs.push('PAGEERR ' + e.message.slice(0, 200)))
    await page.goto(URL, { waitUntil: 'networkidle' }).catch(() => {})
    await sleep(1200)
    // reach the study screen
    if (!(await page.$('.st-segmented'))) {
      const tb = await page.$('.tabbar .tb-item:nth-child(2)')
      if (tb) { await tb.tap(); await sleep(800) }
    }
    if (!(await page.$('.st-segmented'))) {
      // try picking a character from the library / search results
      const cand = await page.$('.lib-char, .lib-item, [data-hanzi]')
      if (cand) { await cand.tap(); await sleep(800) }
    }
    if (!(await page.$('.st-segmented'))) { rec(vp, 'study screen reachable', false, 'no .st-segmented'); await page.screenshot({ path: `${OUT}noscreen-${vp}.png` }); await ctx.close(); continue }
    await page.evaluate(() => document.querySelector('.st-segmented').scrollIntoView({ block: 'center' }))
    await sleep(300)

    // ---- mode switching sequences, both tap methods
    const seq = ['Nét', 'Chữ', 'Viết', 'Chữ', 'Nét', 'Viết', 'Chữ']
    for (const method of ['playwright', 'cdp']) {
      for (const [i, label] of seq.entries()) {
        const idx = ['Chữ', 'Nét', 'Viết'].indexOf(label)
        await page.evaluate((i) => document.querySelectorAll('.st-segmented button')[i].scrollIntoView({ block: 'nearest' }), idx)
        const before = await rects(page)
        const hh = await hit(page, '.st-segmented button', idx)
        const bb = await box(page, '.st-segmented button', idx)
        const clicksBefore = await page.evaluate(() => window.__calls.click)
        const delay = i % 2 ? 0 : 150 // sometimes mid-animation
        await sleep(delay)
        if (method === 'playwright') await page.touchscreen.tap(bb.x + bb.w / 2, bb.y + bb.h / 2)
        else await cdpTap(cdp, bb.x + bb.w / 2, bb.y + bb.h / 2)
        await sleep(450)
        const act = await activeMode(page)
        const clicks = (await page.evaluate(() => window.__calls.click)) - clicksBefore
        const after = await rects(page)
        const name = `mode #${i} ->${label} [${method}]`
        rec(vp, name + ' hit', hh === 'ok', hh)
        { const ha = await hitAll(page, '.st-segmented button', idx); rec(vp, name + ' hit-multipoint', ha === 'ok', ha === 'ok' ? ha : ha + ' [mode before tap=' + (await activeMode(page)) + ']') }
        rec(vp, name + ' effect', act === label, `active=${act} clickEvents=${clicks}`)
        if (JSON.stringify(before['.st-hero'].slice(1)) !== JSON.stringify(after['.st-hero'].slice(1)) && ['Chữ', 'Nét', 'Viết'].includes(label)) {
          // informational: layout jump
          const dy = after['.st-info'][1] - before['.st-info'][1]
          if (Math.abs(dy) > 2 || Math.abs(after['.st-hero'][3] - before['.st-hero'][3]) > 2)
            rec(vp, name + ' layout-jump', false, `hero ${before['.st-hero']}->${after['.st-hero']} info dy=${dy}`)
        }
        if (act !== label) await page.screenshot({ path: `${OUT}fail-${vp}-${method}-${i}.png` })
      }
    }
    // sizes of mode buttons
    for (let i = 0; i < 3; i++) { const b = await box(page, '.st-segmented button', i); rec(vp, `mode btn ${i} size>=44`, b.w >= 44 && b.h >= 44, `${Math.round(b.w)}x${Math.round(b.h)}`) }

    // ---- after a horizontal swipe on .st-hero then Nét -> Chữ
    await page.evaluate(() => document.querySelector('.st-hero').scrollIntoView({ block: 'center' }))
    const hb = await box(page, '.st-hero', 0)
    const sx = hb.x + 20, sy = hb.y + 12
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchStart', touchPoints: [{ x: sx + 200 > w ? w - 20 : sx + 200, y: sy }] })
    for (let k = 1; k <= 8; k++) { await cdp.send('Input.dispatchTouchEvent', { type: 'touchMove', touchPoints: [{ x: (sx + 200 > w ? w - 20 : sx + 200) - k * 15, y: sy }] }); await sleep(16) }
    await cdp.send('Input.dispatchTouchEvent', { type: 'touchEnd', touchPoints: [] })
    await sleep(600)
    for (const label of ['Nét', 'Chữ', 'Viết', 'Chữ']) {
      const idx = ['Chữ', 'Nét', 'Viết'].indexOf(label)
      await page.evaluate((i) => document.querySelectorAll('.st-segmented button')[i].scrollIntoView({ block: 'nearest' }), idx)
      const bb = await box(page, '.st-segmented button', idx)
      await page.touchscreen.tap(bb.x + bb.w / 2, bb.y + bb.h / 2); await sleep(450)
      rec(vp, `after swipe ->${label}`, (await activeMode(page)) === label, 'active=' + (await activeMode(page)))
    }

    // ---- every interactive element, in each mode
    for (const label of ['Chữ', 'Nét', 'Viết']) {
      const idx = ['Chữ', 'Nét', 'Viết'].indexOf(label)
      await page.evaluate((i) => document.querySelectorAll('.st-segmented button')[i].scrollIntoView({ block: 'nearest' }), idx)
      const bb = await box(page, '.st-segmented button', idx)
      await page.touchscreen.tap(bb.x + bb.w / 2, bb.y + bb.h / 2); await sleep(600)
      const els = await page.evaluate(() => {
        const sels = '.st button, .st a, .st [role=button], .st-hero button, nav button, .anatomy button, .rb button, [class*=homophone] button, [class*=breakdown] button'
        const seen = new Set(); const out = []
        document.querySelectorAll(sels).forEach((el) => {
          if (seen.has(el) || el.closest('.st-segmented') || el.closest('[hidden],[inert]') || el.disabled) return
          seen.add(el)
          const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return
          const cs = getComputedStyle(el); if (cs.visibility === 'hidden' || cs.pointerEvents === 'none') return
          el.setAttribute('data-probe', String(out.length))
          out.push({ n: out.length, name: ((el.getAttribute('aria-label') || el.title || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 24)) || el.className.toString().slice(0, 24), w: r.width, h: r.height })
        })
        return out
      })
      for (const e of els) {
        await page.evaluate((n) => document.querySelector(`[data-probe="${n}"]`)?.scrollIntoView({ block: 'center' }), e.n)
        await sleep(60)
        const sel = `[data-probe="${e.n}"]`
        const nm = `[${label}] "${e.name}"`
        const hh = await hit(page, sel)
        const b = await box(page, sel)
        rec(vp, nm + ' hit', hh === 'ok', hh)
        // Effective hit area: the visible box, or an invisible ::after expander. Probe by elementFromPoint 21px from centre.
        const eff = await page.evaluate((s) => {
          const el = document.querySelector(s); if (!el) return null
          const r = el.getBoundingClientRect(); const cx = r.x + r.width / 2, cy = r.y + r.height / 2
          const on = (x, y) => { const t = document.elementFromPoint(x, y); return !!t && (t === el || el.contains(t)) }
          return { w: on(cx - 21.5, cy) && on(cx + 21.5, cy), h: on(cx, cy - 21.5) && on(cx, cy + 21.5) }
        }, sel)
        rec(vp, nm + ' size>=44', b && (b.w >= 44 || eff?.w) && (b.h >= 44 || eff?.h), `${Math.round(e.w)}x${Math.round(e.h)} eff=${JSON.stringify(eff)}`)
        // effect: speaker -> audio calls; others -> click event reaches / DOM or state change
        const isAudio = /Phát âm|Nghe|speaker|audio/i.test(e.name)
        for (const method of ['playwright', 'cdp']) {
          const snap = () => page.evaluate((n) => ({ c: { ...window.__calls }, html: document.querySelector('.st')?.innerHTML.length, url: location.href + location.hash, pressed: document.querySelector(`[data-probe="${n}"]`)?.getAttribute('aria-pressed'), cls: document.querySelector(`[data-probe="${n}"]`)?.className, dlg: !!document.querySelector('[role=dialog]'), active: document.querySelector('.st-segmented .active')?.textContent }), e.n)
          const s0 = await snap()
          const b2 = await box(page, sel)
          if (!b2) { rec(vp, `${nm} tap[${method}]`, false, 'element vanished'); continue }
          if (method === 'playwright') await page.touchscreen.tap(b2.x + b2.w / 2, b2.y + b2.h / 2)
          else await cdpTap(cdp, b2.x + b2.w / 2, b2.y + b2.h / 2)
          await sleep(350)
          const s1 = await snap()
          const clicked = s1.c.click > s0.c.click
          let ok = clicked
          let info = clicked ? '' : 'no click event'
          if (isAudio) {
            const d = s1.c.speak + s1.c.audioCtx + s1.c.play - (s0.c.speak + s0.c.audioCtx + s0.c.play)
            ok = clicked && d > 0; info = `audio calls +${d}` + (clicked ? '' : ' no click')
          } else if (clicked) {
            // unobservable-change buttons are not failures; just note it
            info = JSON.stringify(s0) === JSON.stringify(s1) ? 'click ok (no visible change)' : ''
          }
          rec(vp, `${nm} tap[${method}]`, ok, info)
          // dismiss any dialog we may have opened and restore mode
          if (s1.dlg && !s0.dlg) { await page.keyboard.press('Escape').catch(() => {}); await sleep(250) }
          if (s1.active !== s0.active || s1.url !== s0.url) {
            const bb2 = await box(page, '.st-segmented button', idx)
            if (bb2) { await page.touchscreen.tap(bb2.x + bb2.w / 2, bb2.y + bb2.h / 2); await sleep(400) }
          }
        }
      }
    }
    await page.screenshot({ path: `${OUT}end-${vp}.png` })
    rec(vp, 'console errors', errs.filter((e) => !/429|Failed to load resource/.test(e)).length === 0, errs.slice(0, 3).join(' | '))
    await ctx.close()
  }
  await browser.close()
  const f = results.filter((r) => !r.ok)
  const by = {}
  results.forEach((r) => { (by[r.vp] ||= { pass: 0, fail: 0 })[r.ok ? 'pass' : 'fail']++ })
  console.table(by)
  console.log(`\n${results.length - f.length}/${results.length} pass`)
  f.forEach((r) => console.log('FAIL', r.vp, r.name, r.info))
  process.exit(f.length ? 1 : 0)
})()
