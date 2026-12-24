// Hai Cửa, its darkest two: 46 and 50.
import { glyph, hold, px, STAR, type Trick } from './kit'

const FIST = '<circle class="x5-fist" cx="20" cy="20" r="13"/><path class="x5-tape" d="M11 14l16 14M14 9l17 14M9 22l9 8"/>'
const CRACK = '<path class="x5-crack" d="M22 6l-6 11 8 5-7 8 4 6M24 22l9-3M17 17l-8 2"/>'
const SHEET = '<rect class="cast-paper" x="1" y="3" width="38" height="36" rx="5"/>'
const KEY = '<path class="x5-shaft" d="M20 18v18M20 30h8M20 36h6"/><circle class="x5-bow x5-small" cx="20" cy="11" r="7"/>'
/** A thought that has got thoroughly tangled: [words, x, y, turn]. */
const TANGLE = ([['ơi là trời', 17, 9, -8], ['thì là mà', 24, 15, 6], ['nhưng mà…', 19, 21, 4], ['sao nhỉ', 27, 26, -8], ['biết thế', 15, 31, -4], ['thế nọ', 27, 35, 8]] as const)
  .map(([t, x, y, r]) => `<g class="word"><text class="x5-words" x="${x}" y="${y}" transform="rotate(${r} ${x} ${y})">${t}</text></g>`).join('')

export const TRICKS: Record<number, Trick> = {
  // One punch for the character that has been giving you trouble, and then his poor hand.
  46: async (a) => {
    const { hard, char } = a.know
    const foe = hard ?? char ?? '难'
    const { at, cls, front } = hold(a, 52, 54, [[-70, 4], [70, 4], [-58, -46], [58, -46], [0, -82]])
    const side = Math.sign(at[0])
    const card = a.put(at, front ? 46 : 54, front ? 46 : 54, glyph(foe, `cast-glyph${cls}`) + CRACK)
    const crack = card.querySelector('.x5-crack')!
    void a.move(crack, [{ opacity: 0 }, { opacity: 0 }], 1).catch(() => {})
    await a.move(card, [{ scale: '0.3', opacity: 0 }, { scale: '1', opacity: 1 }], 220)
    a.pose('angry')
    // Winding up, away from it.
    await a.move(a.body, [{ translate: '0 0', rotate: '0deg' }, { translate: px([-side * 12 * a.k, 4 * a.k]), rotate: `${-side * 18}deg` }], 420, 'ease-out')
    await a.wait(160)
    a.pose('own')
    const fist = a.put(at, 40, 40, FIST)
    void a.move(fist, [{ translate: px([-at[0] * 0.7 * a.k, (14 - at[1] * 0.7) * a.k]), scale: '0.6' }, { translate: '0 0', scale: '1.3' }], 140, 'ease-in').catch(() => {})
    await a.move(a.body, [{ translate: px([-side * 12 * a.k, 4 * a.k]), rotate: `${-side * 18}deg` }, { translate: px([at[0] * 0.3 * a.k, at[1] * 0.3 * a.k]), rotate: `${side * 16}deg` }], 150, 'ease-in')
    const bang = a.put(at, 70, 70, STAR)
    void a.move(bang, [{ scale: '0.2', opacity: 1 }, { scale: '1.3', opacity: 0, rotate: '40deg' }], 340, 'ease-out').catch(() => {})
    void a.move(crack, [{ opacity: 1 }, { opacity: 1 }], 1).catch(() => {})
    await a.move(card, [{ translate: '0 0' }, { translate: '7px -2px' }, { translate: '-5px 2px' }, { translate: '3px 0' }, { translate: '0 0' }], 260)
    fist.remove()
    void a.move(card, [{ translate: '0 0', rotate: '0deg', opacity: 1 }, { translate: px([side * 14, 26]), rotate: `${(side || 1) * 34}deg`, opacity: 0 }], 900, 'ease-in').catch(() => {})
    await a.move(a.body, [{ translate: px([at[0] * 0.3 * a.k, at[1] * 0.3 * a.k]), rotate: `${side * 16}deg` }, { translate: '0 0', rotate: '0deg' }], 260)
    // Ui.
    a.pose('scared')
    await a.move(a.body, [{ translate: '0 0' }, { translate: '0 -9px' }, { translate: '0 0' }, { translate: '0 -4px' }, { translate: '0 0' }], 460)
    a.pose('near')
    a.say(hard ? `CHỮ ${hard}! CHỪA THÓI TRỐN CHƯA? …Ui, đau tay.` : char ? `CHỮ ${char}! CẤM LÀM KHÓ NGƯỜI TA! …Ui, tay.` : 'CHỮ 难 NÀY! CHƯA GẶP ĐÃ ĐẤM! …Ui, cứng.')
    await a.wait(1300)
  },
  // A sentence going round and round; one touch of the key, and it is four characters.
  50: async (a) => {
    const [four, vi] = a.know.due > 20 ? ['一个一个', 'Từng cái một.'] : a.know.hour >= 22 || a.know.hour < 4 ? ['明天再来', 'Mai lại tới.'] : ['慢慢来吧', 'Từ từ thôi.']
    const { at, front } = hold(a, 92, 80, [[-106, -6], [96, -6], [0, -96], [-90, -60], [84, -60]])
    const size = front ? 76 : 92
    const sheet = a.put(at, size, size, SHEET + TANGLE)
    const words = [...sheet.querySelectorAll('.word')]
    await a.move(sheet, [{ scale: '0.3', opacity: 0 }, { scale: '1', opacity: 1 }], 220)
    await Promise.all(words.map((w, i) => a.move(w, [{ translate: '0 0' }, { translate: `${i % 2 ? 2 : -2}px 1px` }, { translate: `${i % 2 ? -2 : 2}px -1px` }, { translate: '0 0' }], 560)))
    const corner: [number, number] = [at[0] + size * 0.32, at[1] - size * 0.26]
    const key = a.put(corner, 46, 46, KEY)
    await a.move(key, [{ rotate: '70deg', opacity: 0 }, { rotate: '-10deg', opacity: 1, offset: 0.55 }, { rotate: '42deg', opacity: 1 }], 520, 'ease-in')
    a.pose('own')
    // They all fall into the middle and are gone.
    await Promise.all(words.map((w, i) => {
      const [dx, dy] = [[6, 12], [-6, 6], [7, 0], [-8, -4], [6, -10], [-6, -13]][i]
      return a.move(w, [{ translate: '0 0', opacity: 1 }, { translate: `${dx}px ${dy}px`, opacity: 0 }], 300, 'ease-in')
    }))
    key.remove()
    const few = a.put(at, size, size, `<text class="cast-glyph x5-four" x="20" y="21">${four}</text>`)
    await a.move(few, [{ scale: '1.6', opacity: 0 }, { scale: '1', opacity: 1 }], 260, 'ease-out')
    await a.wait(300)
    a.say(`À. ${four}: ${vi}`)
    await a.wait(1200)
  },
}
