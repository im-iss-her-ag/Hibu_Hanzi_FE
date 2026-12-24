// Xóm, its darkest two: the one trick each can do (kit.ts, ../tricks.ts).
import { CARD, FRONT, glyph, px, type Act, type Spot, type Trick } from './kit'

const WOK = '<path class="x2-fire" d="M9 40c-2-5 3-6 3-11 4 3 3 6 5 7 1-4 3-5 3-9 4 5 3 7 5 9 0-3 3-4 3-7 4 5 4 8 2 11Z"/><path class="x2-handle" d="M32 22l7-7"/><path class="x2-wok" d="M1 20h34c0 9-7 15-17 15S1 29 1 20Z"/><path class="cast-shine" d="M7 25q3 5 9 6"/>'
/** A bubble with what he is asking about: tea, the kite, the door you will walk through. */
const asks = [
  '<path class="rig-cream cast-bun-edge" d="M12 20h15c0 7-3 11-7.500 11S12 27 12 20Z"/><path class="cast-wisp" d="M17 16q-3-3 0-6M23 16q-3-3 0-6"/>',
  '<path class="rig-red" d="m20 8 9 9-9 11-9-11Z"/><path class="rig-red-line" d="M20 28q-4 4 1 6"/>',
  '<path class="rig-straw cast-board" d="M12 32V10h15v22Z"/><circle class="rig-red" cx="23" cy="22" r="2"/><path class="cast-tick" d="M8 32h24"/>',
].map((icon, i) => `<circle class="cast-paper" cx="20" cy="20" r="18"/>${icon}<text class="x2-mark-ask" x="${i ? 34 : 33}" y="11">?</text>`)
const ENVELOPE = '<rect class="rig-red" x="8" y="5" width="24" height="32" rx="3"/><path class="rig-gold-line" d="M8 15c8 6 16 6 24 0"/><circle class="rig-gold" cx="20" cy="19.500" r="4"/>'

const PANS: readonly (readonly [whole: string, a: string, b: string])[] = [['好', '女', '子'], ['明', '日', '月'], ['林', '木', '木'], ['休', '亻', '木'], ['安', '宀', '女'], ['男', '田', '力']]

const scaled = (a: Act, [x, y]: Spot): Spot => [x * a.k, y * a.k]
const pop = (a: Act, el: Element, ms = 220) => a.move(el, [{ scale: '0.2', opacity: 0 }, { scale: '1.2', opacity: 1, offset: 0.65 }, { scale: '1', opacity: 1 }], ms)

export const TRICKS: Record<number, Trick> = {
  // Đầu Bếp tosses the parts in the wok, three times, and they come down one character.
  19: async (a) => {
    const at = a.room(56, 96, [[-64, -10], [64, -10], [-56, -24], [56, -24]])
    const pan: Spot = at ? [at[0], at[1] + 30] : [0, 40]
    const [whole, one, two] = PANS.find(([w]) => a.know.chars.includes(w)) ?? PANS[0]
    a.pose('nag')
    const wok = a.put(pan, 52, 52, WOK)
    await pop(a, wok)
    a.pose('write')
    const flick = () => a.move(wok, [{ rotate: '0deg', translate: '0 0' }, { rotate: '-22deg', translate: '-4px 3px', offset: 0.4 }, { rotate: '14deg', translate: '2px -7px', offset: 0.7 }, { rotate: '0deg', translate: '0 0' }], 250)
    const bits = [one, two].map((h) => a.put(pan, 30, 30, CARD + glyph(h, 'cast-glyph cast-on-sheet')))
    bits.forEach((b) => (b.style.opacity = '0'))
    for (let toss = 1; toss <= 3; toss++) {
      void flick().catch(() => {})
      a.pose(toss === 3 ? 'cheer' : 'charge')
      const high = -(30 + toss * 10) * a.k
      bits.forEach((b, i) => {
        const side = ((i + toss) % 2 ? -1 : 1) * 13 * a.k
        const end = toss === 3 ? { translate: '0 0', rotate: '0deg', opacity: 1 } : { translate: px([0, -4]), rotate: `${toss * 360}deg`, opacity: 1 }
        void a.move(b, [{ translate: px([0, -4]), rotate: `${(toss - 1) * 360}deg`, opacity: 1 }, { translate: px([side, high + i * 9]), rotate: `${(toss - 0.5) * 360}deg`, opacity: 1, offset: 0.5 }, end], 340, 'ease-in-out').catch(() => {})
      })
      await a.wait(350)
    }
    bits.forEach((b) => b.remove())
    const dish = a.put([pan[0], pan[1] - (at ? 34 : 0)], 44, 44, CARD + glyph(whole, 'cast-glyph cast-on-sheet'))
    await a.move(dish, [{ translate: `0 ${24 * a.k}px`, scale: '0.3' }, { translate: `0 ${-8 * a.k}px`, scale: '1.3', offset: 0.6 }, { translate: '0 0', scale: '1' }], 320, 'ease-out')
    a.pose('own')
    a.say(a.know.chars.includes(whole) ? `Món ${whole} phụ bếp học rồi: ${one} với ${two}, đảo chín!` : `${one} một phần, ${two} một phần, đảo lửa to: ra ${whole}!`)
    await a.wait(950)
  },
  // Bác Họ Xa fires off three, waits, and pays you for it whatever you were going to say.
  20: async (a) => {
    const at = a.room(48, 132, [[-74, -20], [-66, -28], [74, -20]])
    const spots: Spot[] = at ? [[at[0], at[1] + 44], [at[0] - 4, at[1]], [at[0] + 2, at[1] - 44]] : [FRONT, FRONT, FRONT]
    const bubbles: HTMLElement[] = []
    a.pose('happy')
    for (let i = 0; i < 3; i++) {
      // On a phone there is one place, so each question takes the last one's.
      if (!at) bubbles[i - 1]?.remove()
      const b = a.put(spots[i], 44, 44, asks[i])
      bubbles.push(b)
      void pop(a, b).catch(() => {})
      await a.move(a.body, [{ rotate: '0deg', scale: '1' }, { rotate: `${i % 2 ? 9 : -9}deg`, scale: '1.07', offset: 0.5 }, { rotate: '0deg', scale: '1' }], 280)
    }
    a.pose('own')
    await a.wait(600)
    for (const b of bubbles) void a.move(b, [{ scale: '1', opacity: 1 }, { scale: '0.2', opacity: 0 }], 160).catch(() => {})
    a.pose('proud')
    const spot: Spot = at ? [at[0], at[1] + 30] : FRONT
    const hanzi = a.know.next?.hanzi ?? a.know.char ?? '福'
    const slip = a.put(spot, 44, 44, CARD + glyph(hanzi, 'cast-glyph cast-on-sheet'))
    slip.style.opacity = '0'
    const red = a.put(spot, 52, 52, ENVELOPE)
    const bag = px(scaled(a, [(spot[0] < 0 ? 26 : -26) - spot[0], -spot[1]]))
    await a.move(red, [{ translate: bag, scale: '0.3', rotate: '-40deg' }, { translate: '0 0', scale: '1.2', rotate: '8deg', offset: 0.75 }, { translate: '0 0', scale: '1', rotate: '0deg' }], 360, 'ease-out')
    await a.move(slip, [{ translate: '0 0', opacity: 1 }, { translate: `0 ${-46 * a.k}px`, rotate: '-9deg', opacity: 1 }], 320, 'ease-out')
    a.say(`Trà chưa? Diều đâu? Bao giờ sang? Thôi, lì xì chữ ${hanzi}.`)
    await a.wait(800)
  },
}
