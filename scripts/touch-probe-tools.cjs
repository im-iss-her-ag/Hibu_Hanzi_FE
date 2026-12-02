// Touch QA probe: Library, Search, Stats, HanVietQuiz, ToneTrainer, Homophones, Pinyin chart, Pronunciation, Favorites.
// Run: NODE_PATH=<dir with playwright> node scripts/touch-probe-tools.cjs   (FE dev server on :5174)
const { chromium } = require('playwright')
const OUT = process.env.OUT || '/tmp/claude-1000/-mnt-sda1-hieubm-Hibu-Hanzi/88cd1e47-1511-4ce0-b36f-1dc12fc21aa0/scratchpad/teamB/a3'
const URL = process.env.URL || 'http://localhost:5174'
const VPS = [[360, 640], [390, 844], [844, 390]]
const results = []
const rec = (ctx, name, ok, info = '') => { results.push({ ctx, name, ok, info }); if (!ok) console.log('FAIL', ctx, '|', name, '|', info) }

const INIT = `
window.__snd = { speak: 0, play: 0, start: 0 };
try { speechSynthesis.speak = () => { window.__snd.speak++ } } catch (e) {}
HTMLAudioElement.prototype.play = function () { window.__snd.play++; return Promise.resolve() };
if (window.AudioBufferSourceNode) { const s = AudioBufferSourceNode.prototype.start; AudioBufferSourceNode.prototype.start = function () { window.__snd.start++; return s.apply(this, arguments) } }
`
const snd = (p) => p.evaluate(() => { const s = window.__snd; return s.speak + s.play + s.start })

async function bundleReady(p) {
  for (let i = 0; i < 6; i++) {
    await p.goto(URL + '/?view=library', { waitUntil: 'load' })
    await p.waitForTimeout(3500)
    if (await p.locator('.lb-grid, .sb-grid, [class*=grid] button').first().count().catch(() => 0)) {
      const offline = await p.evaluate(() => /offline|ngoại tuyến/i.test(document.body.innerText))
      if (!offline) return true
    }
    await p.waitForTimeout(8000)
  }
  return false
}

// is el (handle) hit-testable at its centre
async function hit(p, loc) {
  return loc.evaluate((el) => {
    el.scrollIntoView({ block: 'center', inline: 'center' })
    const r = el.getBoundingClientRect()
    const x = r.x + r.width / 2, y = r.y + r.height / 2
    const t = document.elementFromPoint(x, y)
    const ok = !!t && (t === el || el.contains(t))
    return { ok, w: Math.round(r.width), h: Math.round(r.height), by: ok ? '' : (t ? t.tagName + '.' + String(t.className).slice(0, 40) : 'null'), vis: x >= 0 && y >= 0 && x <= innerWidth && y <= innerHeight }
  }, undefined, { timeout: 3000 })
}

// audit all interactive controls inside root (geometry + covered). Does not tap.
async function audit(p, ctx, label, root = 'body', min = 44) {
  const n = await p.locator(`${root} :is(button,a[href],input,select,textarea,[role=button],[role=tab],[role=switch],[role=slider])`).count()
  const bad = []
  for (let i = 0; i < n; i++) {
    const l = p.locator(`${root} :is(button,a[href],input,select,textarea,[role=button],[role=tab],[role=switch],[role=slider])`).nth(i)
    const info = await l.evaluate((el) => {
      const cs = getComputedStyle(el); const r = el.getBoundingClientRect()
      if (cs.visibility === 'hidden' || cs.display === 'none' || r.width === 0 || r.height === 0 || el.closest('[hidden],[inert]') || el.type === 'hidden') return null
      let a = el; while (a) { if (getComputedStyle(a).opacity === '0' || getComputedStyle(a).display === 'none') return null; a = a.parentElement }
      if (el.type === 'checkbox' && el.closest('label')) return null
      if (el.closest('.sr-only') || el.classList.contains('skip-link')) return null
      return { name: (el.getAttribute('aria-label') || el.textContent || el.className || el.tagName).trim().slice(0, 28), cls: String(el.className).slice(0, 30) }
    }, undefined, { timeout: 3000 }).catch(() => null)
    if (!info) continue
    const h = await hit(p, l).catch(() => null)
    if (!h) continue
    if (!h.ok) bad.push(`COVERED ${info.name} [${info.cls}] by ${h.by}`)
    else if (h.w < min || h.h < min) bad.push(`SMALL ${info.name} [${info.cls}] ${h.w}x${h.h}`)
  }
  rec(ctx, `${label}: targets>=${min} & uncovered`, bad.length === 0, bad.slice(0, 12).join(' ; '))
}

async function openMenuItem(p, text) {
  await p.getByRole('button', { name: 'Thêm' }).first().tap()
  await p.waitForTimeout(250)
  const it = p.locator('#sh-menu-popover .sh-menu-item', { hasText: text }).first()
  await it.tap()
  await p.waitForTimeout(500)
}

async function run() {
  const b = await chromium.launch({ executablePath: '/home/eov2/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome', args: ['--use-fake-device-for-media-stream', '--use-fake-ui-for-media-stream'] })
  const ONLY = process.env.ONLY
for (const dark of [false, true]) for (const [w, h] of VPS) {
    if (ONLY && !(`${w}x${h}${dark ? 'D' : 'L'}`).startsWith(ONLY)) continue
    const ctxName = `${w}x${h}${dark ? 'D' : 'L'}`
    const c = await b.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, permissions: ['microphone'], colorScheme: dark ? 'dark' : 'light' })
    await c.addInitScript(INIT)
    await c.addInitScript(() => { try { if (!sessionStorage.getItem('__fav')) { sessionStorage.setItem('__fav', '1'); localStorage.setItem('hibu_favorites', JSON.stringify(['好', '你', '我', '的'])) } } catch (e) {} })
    if (dark) await c.addInitScript(() => { try { localStorage.setItem('hibu-theme', 'dark') } catch (e) {} })
    const p = await c.newPage()
    const errs = []
    p.on('console', (m) => { if (m.type() === 'error' && !/429|Failed to load resource/.test(m.text())) errs.push(m.text().slice(0, 140)) })
    p.on('pageerror', (e) => errs.push('PAGEERR ' + e.message.slice(0, 140)))
    const shot = (n) => p.screenshot({ path: `${OUT}/${ctxName}-${n}.png` }).catch(() => {})
    if (!(await bundleReady(p))) { rec(ctxName, 'bundle ready', false, 'offline/429'); await c.close(); continue }
    const X = (name, ok, info) => rec(ctxName, name, ok, info)
    const guard = async (name, fn) => { try { await fn() } catch (e) { X(name, false, 'EXC ' + String(e.stack).split('\n').slice(0,12).join(' / ').slice(0, 1200)); await shot('exc-' + name.replace(/\W+/g, '_')) } }
    const overlayGone = async (sel) => (await p.locator(sel).count()) === 0

    const dlg = '.pm-dialog'
    const vis = async (sel) => p.locator(sel).first().isVisible().catch(() => false)
    const waitSnd = async (before, ms = 3000) => { const t = Date.now(); while (Date.now() - t < ms) { if ((await snd(p)) > before) return true; await p.waitForTimeout(100) } return false }
    // tap each speaker locator 3x; each tap must produce a sound call
    const speakers = async (label, loc, max = 4) => {
      const n = Math.min(await loc.count(), max); const bad = []
      if (n === 0) return
      for (let i = 0; i < n; i++) {
        const l = loc.nth(i); const hh = await hit(p, l)
        if (!hh.ok) { bad.push(`#${i} covered by ${hh.by}`); continue }
        for (let k = 0; k < 3; k++) { const before = await snd(p); await l.tap(); if (!(await waitSnd(before))) { bad.push(`#${i} tap${k + 1} silent`); break } await p.waitForTimeout(150) }
      }
      X(label + ' speaker taps -> sound x3', bad.length === 0, bad.join('; ') + ` (n=${n})`)
    }
    const closeBtn = p.locator(`${dlg} .pm-close, .tt-backdrop .pm-close`).first()
    // opens overlay twice via tap on close X, once closed by Back
    const modalFlow = async (name, open, inner, opts = {}) => {
      await guard(name, async () => {
        for (let round = 0; round < 2; round++) {
          await open(); await p.waitForTimeout(500)
          const shown = await vis(opts.root || dlg)
          X(`${name} opens (#${round + 1})`, shown, 'not visible'); if (!shown) { await shot(name + '-noopen'); return }
          if (round === 0) { await shot(name); await audit(p, ctxName, name, opts.root || dlg); if (inner) await inner() }
          const cb = p.locator(`${opts.root || dlg} .pm-close`).first()
          const ch = await hit(p, cb); X(`${name} close btn hit`, ch.ok && ch.w >= 44 && ch.h >= 44, `${ch.w}x${ch.h} ${ch.by}`)
          await cb.tap(); await p.waitForTimeout(500)
          X(`${name} X closes (#${round + 1})`, !(await vis(opts.root || dlg)), 'still visible')
        }
        await open(); await p.waitForTimeout(500)
        await p.goBack(); await p.waitForTimeout(600)
        X(`${name} Back closes`, !(await vis(opts.root || dlg)) && /view=library/.test(p.url()), p.url())
        // stuck check: library still tappable
        const cardOk = await p.evaluate(() => { const bs = [...document.querySelectorAll('.lib-grid button')].filter((b) => { const r = b.getBoundingClientRect(); return r.height > 0 && r.y + r.height / 2 > 150 && r.y + r.height / 2 < innerHeight - 110 }); if (!bs.length) return 'nocard'; const b = bs[0]; const r = b.getBoundingClientRect(); const t = document.elementFromPoint(r.x + r.width / 2, r.y + r.height / 2); return (!!t && (b === t || b.contains(t))) || (t ? t.tagName + '.' + t.className : 'null') })
        X(`${name} page not stuck (card hit-testable)`, cardOk === true, String(cardOk))
      })
    }
    const menu = (t) => async () => { await openMenuItem(p, t) }

    await guard('library', async () => {
      await shot('library')
      await audit(p, ctxName, 'library', 'body')
      const inp = p.locator('input[aria-label="Lọc danh sách chữ"], [aria-label="Lọc danh sách chữ"] input').first()
      await inp.tap(); await inp.fill('ni'); await p.waitForTimeout(400)
      X('library filter types', (await p.locator('.lib-grid button').count()) > 0, 'no cards')
      await inp.fill('')
      for (const t of ['Chưa thuộc', 'Đã thuộc', 'Tất cả']) { await p.getByRole('button', { name: t, exact: true }).first().tap(); await p.waitForTimeout(200) }
      for (const t of ['HSK 3.0 cấp 2', 'HSK 3.0 cấp 1']) { const l = p.getByRole('button', { name: t }).first(); const hh = await hit(p, l); X('library chip ' + t + ' hit', hh.ok, hh.by); await l.tap(); await p.waitForTimeout(250) }
      const bt = p.getByRole('button', { name: 'Bộ thủ' }).first(); await bt.tap(); await p.waitForTimeout(400); await shot('library-radicals'); await audit(p, ctxName, 'library radicals', 'body')
      await p.getByRole('button', { name: /HSK 3.0 cấp 1/ }).first().tap().catch(() => {}); await p.waitForTimeout(300)
      // scroll the grid to bottom: last row must not be hidden under tab bar (can reach)
      const sc = await p.evaluate(() => { const el = [...document.querySelectorAll('*')].filter((e) => e.scrollHeight > e.clientHeight + 50 && /auto|scroll/.test(getComputedStyle(e).overflowY)).sort((a, b) => b.scrollHeight - a.scrollHeight)[0]; if (!el) return null; el.scrollTop = el.scrollHeight; const cards = [...el.querySelectorAll('button')].filter((b) => b.getBoundingClientRect().height > 60); const last = cards[cards.length - 1]; const r = last.getBoundingClientRect(); const tb = document.querySelector('.tabbar'); return { bottom: Math.round(r.bottom), tab: tb ? Math.round(tb.getBoundingClientRect().top) : null, vh: innerHeight } })
      X('library last row reachable above tab bar', !sc || !sc.tab || sc.tab < sc.vh / 2 || sc.bottom <= sc.tab + 2, JSON.stringify(sc))
    })

    // --- open a card from library (studio) and back to library: no stuck
    await guard('library->studio->library', async () => {
      await bundleReady(p)
      const card = p.locator('.lib-grid button').first(); const hh = await hit(p, card); X('library card hit', hh.ok && hh.w >= 44, hh.by)
      await card.tap(); await p.waitForTimeout(800)
      X('card tap leaves library', !/view=library/.test(p.url()), p.url())
      await shot('studio-after-card')
      await p.goBack(); await p.waitForTimeout(600)
      X('Back returns to library', /view=library/.test(p.url()), p.url())
      await audit(p, ctxName, 'library after back', 'body')
    })

    // --- Search
    await modalFlow('search', async () => { await p.getByRole('button', { name: 'Tìm kiếm', exact: true }).tap() }, async () => {
      const q = p.locator(`${dlg} input`).first(); await q.tap(); await q.fill('hao'); await p.waitForTimeout(700); await shot('search-hao')
      await audit(p, ctxName, 'search results', dlg)
      await p.locator(`${dlg} [role=tab]`).nth(1).tap().catch(() => {}); await p.waitForTimeout(400)
      await q.fill('好'); await p.waitForTimeout(600); await shot('search-words'); await audit(p, ctxName, 'search words', dlg)
      await speakers('search', p.locator(`${dlg} .sm-speak:not(.sm-review)`))
      await q.fill('')
    })

    // --- Stats
    await guard('stats', async () => {
      for (let round = 0; round < 2; round++) {
        await openMenuItem(p, 'Thống kê'); await p.waitForTimeout(600)
        X(`stats opens (#${round + 1})`, await vis('[data-testid=stats-view]'), p.url())
        if (round === 0) { await shot('stats'); await audit(p, ctxName, 'stats', '[data-testid=stats-view]') }
        await p.goBack(); await p.waitForTimeout(600)
        X(`stats Back leaves (#${round + 1})`, !(await vis('[data-testid=stats-view]')), p.url())
      }
      await openMenuItem(p, 'Thống kê'); await p.waitForTimeout(500)
      const lb = p.locator('[data-testid=stats-view] button').first(); if (await lb.count()) { const hh = await hit(p, lb); X('stats first btn hit', hh.ok, hh.by) }
      await p.goBack(); await p.waitForTimeout(500)
    })

    // --- HanViet quiz
    await modalFlow('hanvietquiz', menu('Đoán nghĩa'), async () => {
      await p.locator(`${dlg} .hq-scope button, ${dlg} [role=radio]`).first().tap().catch(() => {})
      const start = p.locator(`${dlg} button`, { hasText: /Bắt đầu|Làm|Chơi/ }).first()
      if (await start.count()) { await start.tap(); await p.waitForTimeout(800); await shot('hq-quiz'); await audit(p, ctxName, 'hq question', dlg)
        const opt = p.locator(`${dlg} .hq-options button`).first(); const hh = await hit(p, opt); X('hq option hit', hh.ok && hh.h >= 44, `${hh.w}x${hh.h} ${hh.by}`)
        await p.locator(`${dlg} .hq-hint, ${dlg} button:has-text("Gợi ý")`).first().tap(); await p.waitForTimeout(300); await audit(p, ctxName, 'hq hint', dlg)
        await opt.tap(); await p.waitForTimeout(500); await shot('hq-answered'); await audit(p, ctxName, 'hq answered', dlg)
        await speakers('hanviet quiz', p.locator(`${dlg} button[aria-label="Nghe phát âm"]`))
        const nx = p.locator(`${dlg} .pm-footer button, ${dlg} button:has-text("Tiếp")`).last(); if (await nx.count()) { await nx.tap(); await p.waitForTimeout(500); X('hq next shows new question', (await p.locator(`${dlg} .hq-options button:not([disabled])`).count()) > 0, '') }
      }
    })

    // --- Tone trainer
    await modalFlow('tonetrainer', menu('Luyện thanh điệu'), async () => {
      await p.locator('[data-tt=enable]').first().tap(); await p.waitForTimeout(2500); await shot('tt-after-enable'); await audit(p, ctxName, 'tone trainer after mic', '.tt-backdrop')
      const sk = p.locator('[data-tt=calib-skip]'); if (await sk.count()) { await sk.tap(); await p.waitForTimeout(800); await shot('tt-after-skip'); await audit(p, ctxName, 'tone trainer practice', '.tt-backdrop') }
      await speakers('tone trainer', p.locator('.tt-sq, .tt-backdrop button:has-text("Nghe")'))
      for (const t of await p.locator('.tt-chip').all()) { await t.tap().catch(() => {}); await p.waitForTimeout(100) }
      const cv = p.locator('.tt-backdrop canvas').first(); if (await cv.count()) { const bb = await cv.boundingBox(); X('tone canvas size', bb.width > 100 && bb.height > 60, JSON.stringify(bb)); await shot('tt-canvas') }
    }, { root: '.tt-backdrop' })

    // --- Pinyin chart + pronunciation + sound guide
    await modalFlow('pinyinchart', menu('Bảng Pinyin'), async () => {
      const tabs = p.locator(`${dlg} [role=tab]`); const nt = await tabs.count()
      for (let i = 0; i < nt; i++) {
        await tabs.nth(i).tap(); await p.waitForTimeout(500); const lab = (await tabs.nth(i).innerText()).trim().slice(0, 12)
        await shot('chart-tab' + i); await audit(p, ctxName, 'chart tab ' + lab, dlg)
        await speakers('chart ' + lab, p.locator(`${dlg} .rf-say, ${dlg} .rf-entry-sym`), 3)
      }
      // pronunciation modal via a matrix cell / example
      await tabs.nth(0).tap().catch(() => {}); await p.waitForTimeout(300)
    })
    await guard('matrix+pronunciation', async () => {
      for (let round = 0; round < 2; round++) {
        await openMenuItem(p, 'Bảng Pinyin'); await p.waitForTimeout(500)
        await p.locator('.pm-dialog [role=tab]').first().tap(); await p.waitForTimeout(400)
        // matrix cell: tap -> sound, inspector updates
        const cells = p.locator('.rf-matrix td').filter({ hasText: /^(ma|ni|hao|ba)$/ })
        const nc = await cells.count(); X('matrix cells found', nc > 0, 'n=' + nc)
        for (let i = 0; i < Math.min(nc, 3); i++) { const l = cells.nth(i); const hh = await hit(p, l); const before = await snd(p); await l.tap(); const ok = await waitSnd(before); const t = (await l.innerText()).trim(); X(`matrix cell ${t} hit+sound`, hh.ok && ok, `${hh.w}x${hh.h} ${hh.by} sound=${ok}`); if (hh.h < 44) X(`matrix cell ${t} >=44 high`, false, `${hh.w}x${hh.h}`) }
        await speakers('chart tone pills', p.locator('.rf-inspector-tones button'))
        const gb = p.locator('.rf-guide-btn').first(); await gb.tap(); await p.waitForTimeout(700)
        X(`pronunciation opens (#${round + 1})`, (await p.locator('.pn-dialog').count()) > 0, '')
        if (round === 0) {
          await shot('pronunciation'); await audit(p, ctxName, 'pronunciation', '.pn-dialog')
          await speakers('pronunciation', p.locator('.pn-dialog .pm-icon-btn[aria-label="Phát âm"], .pn-dialog .sg-pair-btn, .pn-dialog .rf-say, .pn-dialog [class*=speak]'), 6)
          const tabs = p.locator('.pn-dialog [role=tab]'); for (let i = 0; i < await tabs.count(); i++) { await tabs.nth(i).tap(); await p.waitForTimeout(300); await audit(p, ctxName, 'pronunciation tab' + i, '.pn-dialog'); await speakers('pronunciation tab' + i, p.locator('.pn-dialog .sg-pair-btn, .pn-dialog .rf-say'), 4) }
          const tt = p.locator('.pn-dialog button', { hasText: /Luyện|nói thử|thanh điệu/i }).first(); if (await tt.count()) { const hh = await hit(p, tt); X('pronunciation tone-trainer btn hit', hh.ok && hh.h >= 44, `${hh.w}x${hh.h} ${hh.by}`) }
        }
        // Back closes only the pronunciation modal, chart stays
        await p.goBack(); await p.waitForTimeout(500)
        X('Back closes pronunciation, chart stays', (await p.locator('.pn-dialog').count()) === 0 && (await vis('.rf-body')), '')
        await p.locator('.pm-dialog .pm-close').first().tap(); await p.waitForTimeout(400)
        X('chart X closes', !(await vis(dlg)), '')
      }
      await openMenuItem(p, 'Bảng Pinyin'); await p.waitForTimeout(400); await p.locator('.rf-guide-btn').first().tap(); await p.waitForTimeout(500)
      await p.locator('.pn-dialog .pm-close').first().tap(); await p.waitForTimeout(400)
      X('pronunciation X closes, chart remains', (await p.locator('.pn-dialog').count()) === 0 && (await vis('.rf-body')), '')
      await p.goBack(); await p.waitForTimeout(500)
    })

    // --- Favorites
    await modalFlow('favorites', menu('Sổ tay'), async () => {
      await audit(p, ctxName, 'favorites list', dlg)
      const clr = p.locator('[data-fm-clear]'); const ch = await hit(p, clr); X('fav clear-all hit', ch.ok && ch.h >= 44, `${ch.w}x${ch.h} ${ch.by}`)
      await clr.tap(); await p.waitForTimeout(300); await shot('fav-confirm'); await audit(p, ctxName, 'favorites confirm', dlg)
      await p.locator('.pm-confirm button', { hasText: 'Hủy' }).tap(); await p.waitForTimeout(300)
      X('fav confirm cancelled keeps list', (await p.locator('.fm-item').count()) >= 4, 'n=' + (await p.locator('.fm-item').count()))
      const n0 = await p.locator('.fm-item').count(); await p.locator('.fm-remove').first().tap(); await p.waitForTimeout(300)
      X('fav remove one', (await p.locator('.fm-item').count()) === n0 - 1, '')
    })
    // favorites item tap selects char and closes modal
    await guard('favorites select', async () => {
      await openMenuItem(p, 'Sổ tay'); await p.waitForTimeout(500)
      const it = p.locator('.fm-open').first(); const hh = await hit(p, it); X('fav row hit', hh.ok && hh.h >= 44, `${hh.w}x${hh.h} ${hh.by}`)
      await it.tap(); await p.waitForTimeout(800)
      X('fav row tap closes modal & opens char', !(await vis(dlg)) && !/view=library/.test(p.url()), p.url())
    })

    // --- Homophones (studio)
    await guard('homophones', async () => {
      await shot('studio-char')
      let trig = p.locator('.hp-trigger').first()
      if (!(await trig.count())) { await p.goto(URL + '/?view=library'); await p.waitForTimeout(3000); await p.locator('.lib-grid button').nth(4).tap(); await p.waitForTimeout(800); trig = p.locator('.hp-trigger').first() }
      X('homophone trigger exists', (await trig.count()) > 0, '')
      if (!(await trig.count())) return
      for (let round = 0; round < 2; round++) {
        const th = await hit(p, trig); X('hp trigger hit', th.ok && th.h >= 44, `${th.w}x${th.h} ${th.by}`)
        await trig.tap(); await p.waitForTimeout(600)
        X(`hp opens (#${round + 1})`, await vis('.hp-panel'), '')
        if (round === 0) { await shot('homophone'); await audit(p, ctxName, 'homophone panel', '.hp-panel')
          const tabs = p.locator('.hp-tabs [role=tab]'); for (let i = 0; i < await tabs.count(); i++) { await tabs.nth(i).tap(); await p.waitForTimeout(250) }
          const tg = p.locator('.hp-toggle'); if (await tg.count()) { const hh = await hit(p, tg); X('hp toggle hit', hh.ok && hh.h >= 44, `${hh.w}x${hh.h} ${hh.by}`); await tg.tap(); await p.waitForTimeout(250); await shot('homophone-loose'); await audit(p, ctxName, 'homophone loose', '.hp-panel') }
        }
        if (round === 0) { await p.locator('.hp-panel .pm-close').tap() } else { await p.goBack() }
        await p.waitForTimeout(500)
        X(`hp closes (#${round + 1})`, !(await vis('.hp-panel')), '')
      }
      // scrim tap closes
      await trig.tap(); await p.waitForTimeout(500); await p.touchscreen.tap(Math.round(w / 2) + 22, 6); await p.waitForTimeout(500)
      X('hp scrim tap closes, no tap-through', !(await vis('.hp-panel')) && (await trig.isVisible()), p.url())
      // select a homophone
      await trig.tap(); await p.waitForTimeout(500)
      const row = p.locator('.hp-panel .sm-row, .hp-panel [class*=hp-item], .hp-panel button').filter({ hasNotText: /Đóng/ }).nth(3)
      if (await row.count()) { const hh = await hit(p, row); X('hp row hit', hh.ok, hh.by) }
    })
    X('console errors', errs.length === 0, errs.slice(0, 4).join(' | '))
    await c.close()
    continue
    X('console errors', errs.length === 0, errs.slice(0, 4).join(' | '))
    await c.close()
  }
  await b.close()
  const f = results.filter((r) => !r.ok)
  console.log(`\n${results.length - f.length}/${results.length} pass`)
  require('fs').writeFileSync(OUT + '/results.json', JSON.stringify(results, null, 1))
}
run()
