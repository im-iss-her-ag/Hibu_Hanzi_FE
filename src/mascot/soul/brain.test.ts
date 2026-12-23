import { test } from 'node:test'
import assert from 'node:assert/strict'
import { restingLook, type BrainCtx } from './brain'

const ctx = (patch: Partial<BrainCtx> = {}): BrainCtx => ({
  view: 'today', hour: 9, festival: null, ink: 0.3, done: 3, firstVisit: false, daysAway: 0, idle: 0, dwell: 0, temper: 'fun', forgot: false, peeked: false, ...patch,
})
const mood = (patch: Partial<BrainCtx>) => restingLook(ctx(patch)).mood
const wear = (patch: Partial<BrainCtx>) => restingLook(ctx(patch)).wear

test('his day, hour by hour', () => {
  const day: [number, string, string[]][] = [
    [0, 'sleep', ['mask-on']], [4, 'sleep', ['mask-on']], [5, 'idle', ['mask-up']], [7, 'idle', ['mask-up']], [8, 'idle', []],
    [11, 'idle', ['leafhat']], [13, 'sleepy', []], [14, 'idle', []], [18, 'idle', ['band']], [21, 'sleepy', ['mask-up']],
    [22, 'sleepy', ['mask-up']], [23, 'sleep', ['mask-on']],
  ]
  for (const [hour, m, w] of day) {
    const rest = restingLook(ctx({ hour, ink: 0.6, done: 6 }))
    assert.deepEqual([rest.mood, rest.wear], [m, w], `at ${hour}`)
  }
})

test('habits suit the hour: tea in the morning, bánh bao at noon, yawns at bedtime, none asleep', () => {
  const habits = (hour: number) => restingLook(ctx({ hour, ink: 0.6, done: 6 })).fidgets
  assert.ok(habits(9).includes('sip'))
  assert.ok(habits(12).includes('munch'))
  assert.ok(!habits(15).includes('munch'))
  assert.deepEqual(habits(22), ['yawn'])
  assert.deepEqual(habits(1), [])
})

test('priority, highest first', () => {
  const all: Partial<BrainCtx> = { temper: 'fed-up', daysAway: 5, done: 0, ink: 0, hour: 23, idle: 999, dwell: 200, view: 'studio' }
  assert.equal(mood(all), 'back')
  assert.equal(mood({ ...all, temper: 'fun' }), 'dry')
  assert.equal(mood({ ...all, temper: 'fun', daysAway: 0 }), 'sleep')
  assert.equal(mood({ ...all, temper: 'fun', daysAway: 0, hour: 20, idle: 301 }), 'sleep')
  assert.equal(mood({ ...all, temper: 'fun', daysAway: 0, hour: 20, idle: 0 }), 'scorn')
  assert.equal(mood({ hour: 22, ink: 0, done: 0 }), 'sleepy')
  assert.equal(mood({ hour: 20, ink: 0, done: 0 }), 'nag')
  assert.equal(mood({ hour: 17, ink: 0, done: 0 }), 'idle')
  assert.equal(mood({ forgot: true, ink: 1, done: 10 }), 'sleepy')
  assert.equal(mood({ ink: 1, done: 10 }), 'proud')
  assert.equal(mood({ ink: 1, done: 0 }), 'happy')
})

test('dry: three days away and nothing done today, until the first activity', () => {
  assert.equal(mood({ daysAway: 2, done: 0 }), 'idle')
  assert.equal(mood({ daysAway: 3, done: 0 }), 'dry')
  assert.equal(mood({ daysAway: 0, done: 0 }), 'idle')
})

test('at night a poke lifts one side of the mask', () => {
  assert.deepEqual(restingLook(ctx({ hour: 1, peeked: true })), { mood: 'bored', wear: ['mask-peek'], prop: null, fidgets: [] })
  assert.equal(mood({ hour: 12, peeked: true }), 'idle')
})

test('the dwell ladder: bored, scornful, turned away, asleep', () => {
  const at = (dwell: number) => mood({ view: 'studio', dwell })
  assert.deepEqual([at(89), at(90), at(150), at(240), at(300)], ['idle', 'bored', 'scorn', 'back', 'sleep'])
})

test('nodding off takes longer in the study view than elsewhere', () => {
  assert.equal(mood({ view: 'library', idle: 60 }), 'sleep')
  assert.equal(mood({ view: 'today', idle: 89 }), 'idle')
  assert.equal(mood({ view: 'today', idle: 90 }), 'sleep')
  assert.equal(mood({ view: 'studio', idle: 200 }), 'idle')
})

test('a newcomer is greeted, never nagged', () => {
  assert.equal(mood({ firstVisit: true, hour: 20, ink: 0, done: 0 }), 'wave')
  assert.equal(mood({ firstVisit: true, hour: 22, ink: 0, done: 0 }), 'wave')
  assert.equal(mood({ firstVisit: true, hour: 2, ink: 0, done: 0 }), 'sleep')
})

test('festivals change the hat and what he holds, not the face; Trung thu evenings are for the lantern', () => {
  assert.deepEqual(wear({ festival: 'noel', hour: 12 }), ['santa'])
  assert.deepEqual(wear({ festival: 'noel', hour: 22 }), ['mask-up', 'santa'])
  assert.deepEqual(wear({ festival: 'tet', hour: 19 }), ['turban'])
  assert.equal(restingLook(ctx({ festival: 'tet' })).prop, 'envelope')
  assert.deepEqual(wear({ festival: 'tet', hour: 22 }), ['mask-up'])
  assert.deepEqual(wear({ festival: 'tet', hour: 2 }), ['mask-on', 'turban'])
  assert.deepEqual([restingLook(ctx({ festival: 'trungthu', hour: 12 })).prop, wear({ festival: 'trungthu', hour: 12 })], ['lantern', ['leafhat']])
  assert.equal(mood({ festival: 'noel', hour: 20, ink: 0, done: 0 }), 'nag')
  assert.equal(mood({ festival: 'trungthu', hour: 20, ink: 0, done: 0 }), 'idle')
})

test('turned away he shows his back, hat and all, without the mask', () => {
  assert.deepEqual(wear({ temper: 'fed-up', hour: 22 }), [])
  assert.deepEqual(wear({ temper: 'fed-up', hour: 19 }), ['band'])
})
