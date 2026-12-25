import { test } from 'node:test'
import assert from 'node:assert/strict'
import { isIosSafari, offer, type InstallState } from './install'

const SAFARI = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1'
const CHROME_IOS = 'Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) CriOS/129.0 Mobile/15E148 Safari/604.1'
const IPAD = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Safari/605.1.15'
const ANDROID = 'Mozilla/5.0 (Linux; Android 14) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/129.0 Mobile Safari/537.36'
const base: InstallState = { own: true, installed: false, dismissed: false, prompt: false, userAgent: ANDROID, touchPoints: 5 }

test('a button where the browser is ready, two lines on iOS Safari, nothing elsewhere', () => {
  assert.equal(offer({ ...base, prompt: true }), 'button')
  assert.equal(offer(base), null)
  assert.equal(offer({ ...base, userAgent: SAFARI }), 'ios')
  assert.equal(offer({ ...base, userAgent: CHROME_IOS }), null)
})

test('never once refused, installed, or on the lessons’ document', () => {
  for (const no of [{ own: false }, { installed: true }, { dismissed: true }]) {
    assert.equal(offer({ ...base, prompt: true, ...no }), null)
    assert.equal(offer({ ...base, userAgent: SAFARI, ...no }), null)
  }
})

test('an iPad says it is a Mac; a Mac has no touch', () => {
  assert.equal(isIosSafari(IPAD, 5), true)
  assert.equal(isIosSafari(IPAD, 0), false)
})
