import assert from 'node:assert/strict'
import { test } from 'node:test'
import { camera, clip, drawWeather, fileName, FORMATS, meet, shadows, stops, wrap } from './photoPlan'
import type { Weather } from './types'

const phone = { bottom: 700, height: 700, u: 700 / 900, lo: -400, hi: 1100, focus: 195 }

test('the camera keeps the picture aspect and stands on the stage bottom', () => {
  for (const format of ['wide', 'tall'] as const) {
    const c = camera(format, phone)
    const f = FORMATS[format]
    assert.ok(Math.abs(c.w / c.h - f.w / (f.h - f.strip)) < 1e-6)
    assert.equal(c.y + c.h, 700)
    assert.ok(c.x >= phone.lo && c.x + c.w <= phone.hi + 1e-6)
  }
})

test('the camera never goes past the end of the land', () => {
  assert.equal(camera('tall', { ...phone, focus: -999 }).x, -400)
  const narrow = camera('wide', { ...phone, lo: 0, hi: 600 })
  assert.equal(narrow.w, 600)
  assert.equal(narrow.x, 0)
})

test('something high up pulls the camera back far enough to see it', () => {
  assert.equal(camera('wide', { ...phone, top: 40, lo: -900 }).y, 40)
  assert.equal(camera('wide', { ...phone, top: -50, lo: -900 }).y, 0)
})

test('meet', () => {
  assert.deepEqual(meet({ x: 0, y: 0, w: 10, h: 10 }, { x: 5, y: 5, w: 10, h: 10 }), { x: 5, y: 5, w: 5, h: 5 })
  assert.equal(meet({ x: 0, y: 0, w: 10, h: 10 }, { x: 20, y: 0, w: 1, h: 1 }), null)
})

test('a computed sky gradient', () => {
  assert.deepEqual(stops('linear-gradient(rgb(1, 2, 3), rgb(4, 5, 6) 74%)'), [{ color: 'rgb(1, 2, 3)', at: 0 }, { color: 'rgb(4, 5, 6)', at: 0.74 }])
  assert.deepEqual(stops('linear-gradient(to bottom, color(srgb 0.1 0.2 0.3), #fff)').map((s) => s.at), [0, 1])
  assert.deepEqual(stops('none'), [])
})

test('computed shadows, lowest first', () => {
  const [low, top] = shadows('rgb(234, 217, 174) -14px -8px 0px 0px inset, color(srgb 1 0.95 0.81 / 0.26) 0px 0px 0px 18px')
  assert.deepEqual(low, { color: 'color(srgb 1 0.95 0.81 / 0.26)', x: 0, y: 0, blur: 0, spread: 18, inset: false })
  assert.deepEqual(top, { color: 'rgb(234, 217, 174)', x: -14, y: -8, blur: 0, spread: 0, inset: true })
  assert.deepEqual(shadows('none'), [])
})

const chars = (s: string) => s.length
test('words break evenly and long lines are cut at a word', () => {
  assert.deepEqual(wrap('một hai ba bốn', 100, chars), ['một hai ba bốn'])
  const rows = wrap('aaaa bbbb cccc dddd eeee ffff', 20, chars)
  assert.equal(rows.length, 2)
  assert.ok(rows.every((r) => r.length <= 20) && Math.abs(rows[0].length - rows[1].length) <= 5)
  assert.equal(clip('ngắn', 10, chars), 'ngắn')
  assert.equal(clip('một nghĩa dài dằng dặc', 14, chars), 'một nghĩa dài…')
  assert.ok(clip('khôngcómộtkhoảngtrắng', 8, chars).length <= 8)
})

test('the name of the file', () => {
  assert.equal(fileName('Xóm'), 'xu-muc-xom.png')
  assert.equal(fileName('Đất'), 'xu-muc-dat.png')
  assert.equal(fileName('Công ty Mực'), 'xu-muc-cong-ty-muc.png')
})

test('every weather draws inside one save/restore, the still ones draw nothing', () => {
  const calls: string[] = []
  const g = new Proxy({} as Record<string, unknown>, {
    get: (t, k: string) => (k in t ? t[k] : (...a: unknown[]) => { calls.push(k); for (const v of a) assert.ok(typeof v !== 'number' || Number.isFinite(v), k) }),
  }) as unknown as CanvasRenderingContext2D
  const all: Weather[] = ['clear', 'cloudy', 'wind', 'drizzle', 'rain', 'storm', 'fog', 'snow', 'petals', 'leaves', 'fireflies', 'meteors']
  for (const weather of all) {
    for (const air of ['land', 'water']) {
      calls.length = 0
      let seed = 1
      drawWeather(g, { weather, air, dark: false, wind: 1, box: { x: 0, y: 0, w: 800, h: 500 }, floor: 420 }, () => (seed = (seed * 16807) % 2147483647) / 2147483647)
      assert.equal(calls.filter((c) => c === 'save').length, calls.filter((c) => c === 'restore').length)
      assert.equal(calls.length === 0, ['clear', 'cloudy', 'fog'].includes(weather), `${weather} ${air}`)
    }
  }
})
