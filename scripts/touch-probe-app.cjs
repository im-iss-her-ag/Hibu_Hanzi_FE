// Team B umbrella touch probe (phone, real touch). Runs the backup-nudge overlap check,
// then the per-area probes (shell, learn/review, tools). Exit code 1 on any FAIL.
// Run: NODE_PATH=<node_modules with playwright> node scripts/touch-probe-app.cjs   (SKIP_SUB=1 to run only the nudge check)
const { chromium } = require('playwright')
const { spawnSync } = require('child_process')
const path = require('path')
const URL = process.env.URL || 'http://localhost:5174'
const EXE = '/home/eov2/.cache/ms-playwright/chromium-1200/chrome-linux64/chrome'
let fails = 0
const rec = (vp, name, ok, info = '') => { if (!ok) fails++; console.log(ok ? 'PASS' : 'FAIL', vp, name, info) }
function seed() {
  const now = Date.now(), cards = {}
  ;['人', '大', '中', '水', '火', '山'].forEach((h) => { cards[h] = { state: 'review', due: now + 86400e3, interval: 3, step: 1, reps: 2, lapses: 0, lastReview: now - 86400e3, added: now - 9 * 86400e3, m: now } })
  return JSON.stringify({ version: 1, cards, known: {}, revlog: [], newIntroduced: {}, lastBackup: null })
}
;(async () => {
  const browser = await chromium.launch({ executablePath: EXE })
  for (const [w, h] of [[360, 640], [390, 844], [844, 390]]) for (const scheme of ['light', 'dark']) {
    const vp = `${w}x${h}${scheme[0].toUpperCase()}`
    const ctx = await browser.newContext({ viewport: { width: w, height: h }, hasTouch: true, isMobile: true, colorScheme: scheme })
    const page = await ctx.newPage()
    await page.clock.install()
    await page.addInitScript((s) => { localStorage.setItem('hibu_srs_v1', s); localStorage.removeItem('hibu_backup_nudge_until') }, seed())
    for (const [label, url] of [['study', URL + '/'], ['library', URL + '/?view=library']]) {
      await page.goto(url, { waitUntil: 'domcontentloaded' })
      await page.clock.runFor(3000)
      if (label === 'study') { const t = page.locator('.tabbar button, .tabbar a').nth(1); if (await t.count()) { await t.tap(); await page.clock.runFor(1000) } }
      await page.clock.runFor(26000)
      const nudge = page.locator('.sy-nudge')
      if (!(await nudge.isVisible().catch(() => false))) { rec(vp, label + ' nudge shown', false); continue }
      const r = await page.evaluate(() => {
        const n = document.querySelector('.sy-nudge').getBoundingClientRect()
        const hit = [...document.querySelectorAll('.study-nav button, .tabbar button, .tabbar a')].filter((b) => { const q = b.getBoundingClientRect(); return q.width && q.bottom > n.top && q.top < n.bottom && q.right > n.left && q.left < n.right })
        return hit.map((b) => (b.getAttribute('aria-label') || b.textContent).trim().slice(0, 20))
      })
      rec(vp, label + ' nudge covers no nav/tabbar button', r.length === 0, r.join(','))
      const btn = nudge.locator('button').first()
      const clear = await btn.evaluate((el) => { const q = el.getBoundingClientRect(); const t = document.elementFromPoint(q.x + q.width / 2, q.y + q.height / 2); return !!t && el.contains(t) })
      rec(vp, label + ' nudge button uncovered', clear)
    }
    await ctx.close()
  }
  await browser.close()
  if (!process.env.SKIP_SUB) for (const f of ['touch-probe-shell.cjs', 'touch-probe-learn.cjs', 'touch-probe-tools.cjs']) {
    const r = spawnSync(process.execPath, [path.join(__dirname, f)], { stdio: ['ignore', 'pipe', 'inherit'], env: process.env, encoding: 'utf8' })
    const nf = (r.stdout.match(/^FAIL/gm) || []).length, np = (r.stdout.match(/^PASS/gm) || []).length
    console.log(`== ${f}: ${np} pass, ${nf} fail, exit ${r.status}`); if (nf || r.status) fails++
  }
  console.log(fails ? `FAILURES: ${fails}` : 'ALL PASS'); process.exit(fails ? 1 : 0)
})()
