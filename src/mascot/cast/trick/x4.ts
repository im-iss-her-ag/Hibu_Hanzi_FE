// Tiên Môn, its darkest two: the one trick each can do (kit.ts, ../tricks.ts).
import { BRUSH } from '../look/x4'
import { glyph, HOME, hold, px, type Spot, type Trick } from './kit'

/** The great brush off his back, tip down on the middle of the box. */
const DRAWN = `<g transform="translate(20 -17) rotate(180) scale(.36)">${BRUSH}</g>`
const ANSWER = '<path class="cast-paper" d="M3 3h34v34H3Z"/>'
const COVER = '<path class="x4-cover" d="M2 2h36v36H2Z"/><path class="x4-seal" d="M7 7h26v26H7ZM20 11l9 9-9 9-9-9Z"/>'
const CUT = '<path class="x4-slash" d="M-18 23C4 17 30 17 56 16l5 4-5 5C30 23 6 25-18 23Z"/>'
const HAW = '<circle class="x4-haw" cx="20" cy="20" r="17"/><path class="cast-glint" d="M10 18q2-8 10-9"/>'

export const TRICKS: Record<number, Trick> = {
  // One level stroke through the card: it falls in two, and the character stands there whole.
  39: async (a) => {
    const hanzi = a.know.faded?.hanzi ?? a.know.hard ?? a.know.char ?? '一'
    const { at } = hold(a, 62, 58, [[78, 4], [-78, 4], [70, -42], [-70, -42], [0, -82]])
    const answer = a.put(at, 52, 52, ANSWER + glyph(hanzi, 'cast-glyph cast-on-sheet'))
    const halves = [a.put(at, 52, 52, COVER), a.put(at, 52, 52, COVER)]
    halves[0].style.clipPath = 'inset(-10% -10% 50% -10%)'
    halves[1].style.clipPath = 'inset(50% -10% -10% -10%)'
    void a.move(answer, [{ opacity: 0 }, { opacity: 0, offset: 0.9 }, { opacity: 1 }], 260).catch(() => {})
    await Promise.all(halves.map((el) => a.move(el, [{ translate: '0 -14px', opacity: 0 }, { translate: '0 0', opacity: 1 }], 260, 'ease-out')))
    a.pose('own')
    await a.wait(260)
    a.seat.dataset.bare = ''
    const brush = a.put(at, 52, 52, DRAWN)
    const k = a.k
    // Raised from his back, held to one side; then the stroke, all at once.
    await a.move(brush, [{ translate: px([-at[0] * 0.7 * k, (-26 - at[1] * 0.7) * k]), rotate: '40deg', opacity: 0 }, { translate: `${-38 * k}px ${-6 * k}px`, rotate: '-20deg', opacity: 1 }], 380, 'ease-out')
    await a.wait(260)
    const slash = a.put(at, 52, 52, CUT)
    slash.style.transformOrigin = '0 50%'
    void a.move(slash, [{ scale: '0 1', opacity: 1 }, { scale: '1 1', opacity: 1, offset: 0.25 }, { scale: '1 1', opacity: 1, offset: 0.6 }, { scale: '1 0.1', opacity: 0 }], 620, 'linear').catch(() => {})
    await a.move(brush, [{ translate: `${-38 * k}px ${-6 * k}px`, rotate: '-20deg' }, { translate: `${36 * k}px 0`, rotate: '22deg' }], 150, 'cubic-bezier(.7,0,.3,1)')
    await a.wait(230)
    void Promise.all(halves.map((el, i) =>
      a.move(el, [{ translate: '0 0', rotate: '0deg', opacity: 1 }, { translate: `${(i ? 1 : -1) * 5}px ${(i ? 7 : -7) * k}px`, rotate: '0deg', opacity: 1, offset: 0.3 }, { translate: `${(i ? 1 : -1) * 16}px ${(i ? 34 : -16) * k}px`, rotate: `${i ? 24 : -18}deg`, opacity: 0 }], 620, 'ease-in'),
    )).catch(() => {})
    await a.move(brush, [{ translate: `${36 * k}px 0`, rotate: '22deg', opacity: 1 }, { translate: px([-at[0] * 0.7 * k, (-26 - at[1] * 0.7) * k]), rotate: '40deg', opacity: 0 }], 360, 'ease-in')
    delete a.seat.dataset.bare
    a.say(a.know.char ? `Một nét. “${hanzi}”. Đủ rồi.` : 'Một nét ngang. Chữ “一”. Đủ rồi.')
    await a.wait(1100)
  },
  // A villain's entrance out of black smoke, two seconds of menace, and the cape wins.
  40: async (a) => {
    const at = a.room(120, 40, [[0, 28]])
    a.smoke(HOME)
    await a.move(a.body, [{ opacity: 1, scale: '1' }, { opacity: 0, scale: '0.5' }], 140, 'ease-in')
    a.pose('own')
    for (const [x, y] of [[-30, 22], [30, 22]] as const) a.smoke([x * a.k, y * a.k])
    await a.move(a.body, [{ opacity: 0, scale: '0.5', translate: '0 18px' }, { opacity: 1, scale: '1.24', translate: '0 -8px', offset: 0.7 }, { opacity: 1, scale: '1.18', translate: '0 -5px' }], 340, 'ease-out')
    // The face does the rest: menace, then the laugh it was holding in.
    await a.wait(1750)
    a.pose('scared')
    await a.move(a.body, [{ scale: '1.18', translate: '0 -5px', rotate: '0deg' }, { scale: '1.1', translate: '5px -9px', rotate: '-12deg' }], 180, 'ease-out')
    await a.move(a.body, [{ scale: '1.1', translate: '5px -9px', rotate: '-12deg' }, { scale: '1 0.94', translate: `${12 * a.k}px ${13 * a.k}px`, rotate: '88deg' }], 220, 'ease-in')
    a.pose('splat')
    if (at) {
      for (let i = 0; i < 4; i++) {
        const spot: Spot = [22, 38]
        const haw = a.put(spot, 15, 15, HAW)
        const far = (i % 2 ? -1 : 1) * (20 + i * 9) * a.k
        void a.move(haw, [{ translate: `0 ${-14 * a.k}px`, rotate: '0deg' }, { translate: `${far * 0.6}px ${3 * a.k}px`, rotate: `${far * 3}deg`, offset: 0.4 }, { translate: `${far * 0.8}px ${-5 * a.k}px`, offset: 0.6 }, { translate: `${far}px ${3 * a.k}px`, rotate: `${far * 7}deg` }], 620 + i * 60, 'ease-out').catch(() => {})
      }
    }
    a.say('Khà khà… á! Áo choàng. Kẹo của bổn toạ đâu rồi.')
    await a.wait(650)
    a.pose('shy')
    await a.move(a.body, [{ scale: '1 0.94', translate: `${12 * a.k}px ${13 * a.k}px`, rotate: '88deg' }, { scale: '1', translate: '0 0', rotate: '0deg' }], 280, 'ease-out')
  },
}
