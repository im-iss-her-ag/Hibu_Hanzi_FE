import assert from 'node:assert/strict'
import { test } from 'node:test'
import {
  advance,
  BORED_MS,
  BUBBLE_MS,
  LINE_MAX,
  LINES,
  newSession,
  nextChange,
  SAY_GAP_MS,
  SAY_MAX,
  SCORN_MS,
  SLEEP_MS,
  view,
  type Noun,
  type Session,
  type SessionEvent,
} from './session.ts'

const DAY = 15

/** Plays events one after another on a clock that moves only when told. */
function player(hour = DAY, noun: Noun = 'thẻ') {
  let now = 1_000_000
  let s: Session = newSession(noun, now)
  const api = {
    send(e: SessionEvent) {
      s = advance(s, e, now, hour)
      return api
    },
    wait(ms: number) {
      const end = now + ms
      // Like the component: tick at every moment something is due.
      for (let t = nextChange(s, now); t !== null && t <= end; t = nextChange(s, now)) {
        now = t
        s = advance(s, { type: 'tick' }, now, hour)
      }
      now = end
      return api
    },
    answers(pattern: string, gap = 2000) {
      for (const c of pattern) api.send({ type: 'answer', right: c === 'o' }).wait(gap)
      return api
    },
    get look() {
      return view(s, now, hour)
    },
    get state() {
      return s
    },
  }
  api.send({ type: 'card', left: 20 })
  return api
}

test('a right answer is a short smile, three in a row a cheer', () => {
  const p = player()
  p.send({ type: 'answer', right: true })
  assert.equal(p.look.mood, 'happy')
  p.wait(700)
  assert.equal(p.look.mood, 'idle')
  p.answers('o').send({ type: 'answer', right: true })
  assert.equal(p.look.mood, 'cheer')
})

test('the headband comes at five in a row and stays until a miss', () => {
  const p = player().answers('oooo')
  assert.deepEqual(p.look.wear, [])
  p.answers('o')
  assert.deepEqual(p.look.wear, ['band'])
  p.answers('oooo')
  p.send({ type: 'answer', right: true })
  assert.equal(p.look.mood, 'proud')
  p.wait(2000)
  assert.deepEqual(p.look.wear, ['band'])
  p.answers('x')
  assert.deepEqual(p.look.wear, [])
})

test('a miss: cheeks, then a tilted head, then back to watching', () => {
  const p = player().send({ type: 'answer', right: false })
  assert.equal(p.look.mood, 'oops')
  p.wait(700)
  assert.equal(p.look.mood, 'think')
  assert.ok(p.look.tilt > 0)
  p.wait(1600)
  assert.equal(p.look.mood, 'idle')
  assert.equal(p.look.tilt, 0)
})

test('forgetting more than half of five or more makes him sleepy, with a yawn', () => {
  const p = player().answers('ooxx').wait(500)
  assert.equal(p.look.mood, 'idle')
  p.send({ type: 'answer', right: false })
  assert.equal(p.look.mood, 'oops')
  assert.equal(p.look.say, null, 'the first miss spoke less than 45 s ago')
  p.wait(600)
  assert.equal(p.look.mood, 'yawn')
  p.wait(2000)
  assert.equal(p.look.mood, 'sleepy')
  p.wait(10_000)
  assert.equal(p.look.mood, 'yawn')
})

test('staring at one card: bored at 40 s, scorn with the real number at 70 s, asleep at 120 s, woken with a start', () => {
  const p = player()
  p.wait(BORED_MS - 1)
  assert.equal(p.look.mood, 'idle')
  p.wait(1)
  assert.equal(p.look.mood, 'bored')
  p.wait(SCORN_MS - BORED_MS)
  assert.equal(p.look.mood, 'scorn')
  assert.equal(p.look.say, 'Thẻ này bạn ngắm 70 giây rồi đấy.')
  p.wait(BUBBLE_MS)
  assert.equal(p.look.say, null)
  p.wait(SLEEP_MS - SCORN_MS)
  assert.equal(p.look.mood, 'sleep')
  p.send({ type: 'act' })
  assert.equal(p.look.mood, 'scared')
  p.wait(300)
  assert.equal(p.look.mood, 'idle')
})

test('a press restarts the wait and takes the words away', () => {
  const p = player().wait(SCORN_MS)
  assert.ok(p.look.say)
  p.wait(1000).send({ type: 'act' })
  assert.equal(p.look.say, null)
  assert.equal(p.look.mood, 'idle')
  p.wait(BORED_MS - 1)
  assert.equal(p.look.mood, 'idle')
})

test('the answer that wakes him still shows the start first', () => {
  const p = player().wait(SLEEP_MS)
  p.send({ type: 'act' }).send({ type: 'answer', right: true })
  assert.equal(p.look.mood, 'scared')
  p.wait(300)
  assert.equal(p.look.mood, 'happy')
})

test('a hidden tab does not count as staring', () => {
  const p = player()
  p.wait(30_000).send({ type: 'back' }).wait(30_000)
  assert.equal(p.look.mood, 'idle')
})

test('at most one line per 45 s and four a session', () => {
  const p = player()
  const heard: string[] = []
  const listen = () => p.look.say && heard.at(-1) !== p.look.say && heard.push(p.look.say)
  for (let i = 0; i < 40; i++) {
    p.send({ type: 'answer', right: i % 6 !== 5 })
    listen()
    p.wait(1000)
  }
  assert.equal(heard.length, 1)
  // Five more occasions, each far enough from the last one.
  p.send({ type: 'card', left: 9 }).wait(SCORN_MS)
  p.wait(SLEEP_MS).send({ type: 'act' }).wait(SAY_GAP_MS)
  p.send({ type: 'card', left: 1 }).wait(SAY_GAP_MS)
  p.send({ type: 'landed', thrown: true, splats: 1, cross: false }).wait(SAY_GAP_MS)
  p.answers('xxxxxxxxxxxx', SAY_GAP_MS)
  assert.equal(p.state.said.length, SAY_MAX)
})

test('the last card gets a hop', () => {
  const p = player().send({ type: 'card', left: 2 })
  assert.equal(p.state.hops, 0)
  p.send({ type: 'card', left: 1 })
  assert.equal(p.state.hops, 1)
  assert.equal(p.look.say, 'Còn đúng một thẻ nữa thôi.')
})

test('undo takes back the last answer', () => {
  const p = player().answers('ooooo')
  p.send({ type: 'answer', right: false })
  assert.deepEqual(p.look.wear, [])
  p.send({ type: 'undo' })
  assert.deepEqual(p.look.wear, ['band'])
  assert.equal(p.state.answers, 5)
})

test('"added" is a note taken, not a verdict', () => {
  const p = player().answers('oo')
  p.send({ type: 'added' })
  assert.equal(p.look.mood, 'write')
  assert.equal(p.state.run, 2)
  assert.equal(p.state.answers, 2)
})

test('write mode shows the brush while he watches', () => {
  const p = player().send({ type: 'write', on: true })
  assert.equal(p.look.mood, 'write')
  p.send({ type: 'card', left: 5 })
  assert.equal(p.look.mood, 'idle')
})

test('the mask: on the forehead from 21 h, over one eye from 23 h, over both asleep', () => {
  assert.deepEqual(player(20).look.wear, [])
  assert.deepEqual(player(21).look.wear, ['mask-up'])
  assert.deepEqual(player(23).look.wear, ['mask-peek'])
  assert.deepEqual(player(2).wait(SLEEP_MS).look.wear, ['mask-on'])
  assert.deepEqual(player(5).look.wear, [])
  assert.deepEqual(player(22).answers('ooooo').look.wear, ['band'], 'the headband replaces the mask')
  assert.deepEqual(player(23).answers('ooooo').look.wear, ['band'])
  assert.deepEqual(player(23).answers('ooooo').wait(SLEEP_MS).look.wear, ['mask-on'])
})

test('the night line waits until he has swum in', () => {
  const p = player(23)
  assert.equal(p.look.say, null)
  p.wait(900)
  assert.equal(p.look.say, LINES.night())
})

test('thrown about: dizzy after a splat, a word; put down gently: nothing', () => {
  const p = player()
  p.send({ type: 'landed', thrown: false, splats: 0, cross: false })
  assert.equal(p.look.mood, 'idle')
  p.send({ type: 'landed', thrown: true, splats: 1, cross: true })
  assert.equal(p.look.mood, 'dizzy')
  assert.equal(p.look.say, LINES.thrown())
  p.wait(1000)
  assert.equal(p.look.mood, 'pout')
})

test('nothing is left to wait for once he sleeps', () => {
  const p = player().wait(SLEEP_MS + 10_000)
  assert.equal(nextChange(p.state, p.state.since + SLEEP_MS + 10_000), null)
})

test('every line fits the bubble', () => {
  const lines = (['chữ', 'thẻ', 'câu'] as const).flatMap((n) => [LINES.night(), LINES.slip(n), LINES.streakLost(), LINES.forgetful(), LINES.band(n), LINES.ten(n, 100), LINES.last(n), LINES.stare(n, 70), LINES.wake(), LINES.thrown()])
  for (const l of lines) {
    assert.ok(l.length <= LINE_MAX, `${l.length}: ${l}`)
    assert.ok((l.match(/!/g)?.length ?? 0) <= 1)
  }
})
