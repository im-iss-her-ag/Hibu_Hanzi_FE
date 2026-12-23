import { test } from 'node:test'
import assert from 'node:assert/strict'
import { modeForLink } from './appMode'

const at = (path: string) => new URL(path, 'https://example.test')

test('a shared character link opens the character for a first-time visitor', () => {
  assert.equal(modeForLink(at('/c/爱'), null), 'classic')
  assert.equal(modeForLink(at('/hanzi/%E7%88%B1'), null), 'classic')
  assert.equal(modeForLink(at('/?c=爱&level=1'), null), 'classic')
  assert.equal(modeForLink(at('/'), null), null)
  assert.equal(modeForLink(at('/?view=today'), null), null)
})

test('Flashcard learners stay in Flashcard unless the path itself names a character', () => {
  assert.equal(modeForLink(at('/?c=爱&level=1'), 'flash'), 'flash')
  assert.equal(modeForLink(at('/c/爱'), 'flash'), 'classic')
  assert.equal(modeForLink(at('/'), 'classic'), 'classic')
})
