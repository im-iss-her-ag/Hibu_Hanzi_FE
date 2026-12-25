import assert from 'node:assert/strict'
import { test } from 'node:test'
import { classifyError, resolvePath } from './classify'

const http = (status: number) => Object.assign(new Error('x'), { status })

test('a missing code chunk means a new version, or no network', () => {
  const e = new TypeError('Failed to fetch dynamically imported module: https://x/assets/a.js')
  assert.equal(classifyError(e, true), 'update')
  assert.equal(classifyError(e, false), 'offline')
  assert.equal(classifyError(new Error('Importing a module script failed.'), true), 'update')
})

test('http statuses map to their own page', () => {
  assert.equal(classifyError(http(429), true), 'busy')
  assert.equal(classifyError(http(500), true), 'server')
  assert.equal(classifyError(http(503), false), 'server')
})

test('unreachable server vs. no network vs. a bug in the app', () => {
  assert.equal(classifyError(new TypeError('Failed to fetch'), true), 'server')
  assert.equal(classifyError(new TypeError('Failed to fetch'), false), 'offline')
  assert.equal(classifyError(new TypeError("Cannot read properties of undefined (reading 'a')"), true), 'crash')
  assert.equal(classifyError(null, true), 'crash')
})

test('paths', () => {
  for (const p of ['/', '', '/index.html', '/c/好', '/hanzi/%E5%A5%BD/', '/muc']) assert.equal(resolvePath(p), 'app', p)
  assert.equal(resolvePath('/admin/'), 'admin')
  assert.equal(resolvePath('/500'), 'server')
  for (const p of ['/abc', '/c/abc', '/c/', '/admin/x', '/%E0%A4%A', '/c/好好']) assert.equal(resolvePath(p), null, p)
  assert.equal(resolvePath('/home/me/renderer/index.html', 'file:'), 'app')
})
