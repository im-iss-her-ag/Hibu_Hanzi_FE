// Nhà, its darkest two: the one trick each can do (kit.ts, ../tricks.ts).
import { CARD, FRONT, glyph, px, type Act, type Spot, type Trick } from './kit'

const EAR = '<path class="cast-pink cast-bun-edge" d="M13 36C6 32 3 23 5 15 8 6 17 2 25 4s12 11 9 17c-2 5-7 5-9 10-2 5-6 7-12 5Z"/><path class="rig-red-line" d="M13 15q4-8 12-5t4 10q-7 1-7 8"/>'
const SPARK = '<path class="cast-star" d="m20 4 3 12 12 4-12 4-3 12-3-12-12-4 12-4Z"/>'
const CABINET = '<rect class="rig-straw cast-board" x="3" y="6" width="34" height="33" rx="3"/><path class="cast-tick" d="M7 39v-2M33 39v-2"/><rect class="x1-void" x="8" y="17" width="24" height="12" rx="2"/>'
const DRAWER = '<rect class="cast-board" x="8" y="17" width="24" height="12" rx="2"/><circle class="rig-red" cx="20" cy="23" r="3"/>'
const KEY = '<g transform="rotate(-90 20 20)"><circle class="x1-bow" cx="20" cy="9" r="7"/><path class="x1-shank" d="M20 16v20M20 29h7M20 35h7"/></g>'

const scaled = (a: Act, [x, y]: Spot): Spot => [x * a.k, y * a.k]
const pop = (a: Act, el: Element, ms = 240) => a.move(el, [{ scale: '0.2', opacity: 0 }, { scale: '1.2', opacity: 1, offset: 0.65 }, { scale: '1', opacity: 1 }], ms)

export const TRICKS: Record<number, Trick> = {
  // Chú Vui Tính makes a character vanish behind his fin, then finds a whole string of them in your ear.
  9: async (a) => {
    const at = a.room(46, 108, [[-72, -14], [72, -14], [-62, -24], [62, -24]])
    const chars = a.know.chars.slice(0, at ? 3 : 1)
    const home: Spot = at ? [at[0], at[1] + 36] : FRONT
    a.pose('happy')
    if (chars[0]) {
      const card = a.put([home[0] * 0.8, home[1] - 16], 30, 30, CARD + glyph(chars[0], 'cast-glyph cast-on-sheet'))
      await pop(a, card)
      const [x, y] = scaled(a, [home[0] * 0.8, home[1] - 16])
      await a.move(card, [{ translate: '0 0', scale: '1', rotate: '0deg' }, { translate: px([-x - 18, -y - 30]), scale: '0.2', rotate: '-200deg' }], 320, 'ease-in')
      card.remove()
    }
    // Both empty. Look.
    a.pose('wave')
    await a.move(a.body, [{ rotate: '0deg' }, { rotate: '-9deg' }, { rotate: '9deg' }, { rotate: '0deg' }], 340)
    const ear = a.put(home, 38, 38, EAR)
    await pop(a, ear, 200)
    a.pose('think')
    await a.move(a.body, [{ translate: '0 0', rotate: '0deg' }, { translate: px([home[0] < 0 ? -6 : home[0] > 0 ? 6 : 0, 2]), rotate: home[0] < 0 ? '-9deg' : '9deg' }], 260)
    a.pose('charge')
    await a.move(ear, [{ scale: '1' }, { scale: '0.8 1.25' }, { scale: '1.3 0.8' }, { scale: '1' }], 280)
    a.pose('cheer')
    for (let i = 0; i < chars.length; i++) {
      const to: Spot = at ? [home[0] - (i % 2 ? 0 : 8) * Math.sign(-home[0]), home[1] - 34 - i * 32] : FRONT
      const bead = a.put(to, 30, 30, CARD + glyph(chars[i], 'cast-glyph cast-on-sheet'))
      const from = px(scaled(a, [home[0] - to[0], home[1] - to[1]]))
      void a.move(bead, [{ translate: from, scale: '0.2', opacity: 0 }, { translate: '0 0', scale: '1.15', opacity: 1, offset: 0.7 }, { translate: '0 0', scale: '1', opacity: 1, rotate: `${i % 2 ? 8 : -8}deg` }], 300).catch(() => {})
      await a.wait(170)
    }
    if (!chars.length) await pop(a, a.put([home[0], home[1] - 32], 26, 26, SPARK))
    a.pose('own')
    void a.move(a.body, [{ translate: '0 0' }, { translate: '0 -5px' }, { translate: '0 0' }, { translate: '0 -3px' }, { translate: '0 0' }], 520).catch(() => {})
    const [last] = chars
    a.say(last ? `Chữ ${last} kẹt trong tai cháu. Đùa đấy, trong đầu cơ.` : 'Tai cháu chưa có chữ nào. Đùa đấy, chú chưa nhét.')
    await a.wait(850)
  },
  // Cô opens a drawer that was not there yesterday, and it is not there afterwards either.
  10: async (a) => {
    const at = a.room(62, 88, [[-72, -4], [72, -4], [-60, -36], [60, -36]])
    const spot: Spot = at ?? FRONT
    const { faded, old, char } = a.know
    const hanzi = faded?.hanzi ?? old?.hanzi ?? char
    a.pose('own')
    await a.wait(300)
    const down: Spot = [spot[0], spot[1] + (at ? 8 : 14)]
    // In front of him there is less to spare: smaller, and under his chin.
    const s = at ? 1 : 0.72
    // Behind the cabinet until it rises, so it is put down first.
    const inside = a.put(down, 46 * s, 46 * s, hanzi ? CARD + glyph(hanzi, 'cast-glyph cast-on-sheet') : CARD)
    inside.style.opacity = '0'
    const cabinet = a.put(down, 60 * s, 60 * s, CABINET)
    const drawer = a.put(down, 60 * s, 60 * s, DRAWER)
    a.smoke(down)
    void a.move(cabinet, [{ opacity: 0, scale: '0.6' }, { opacity: 1, scale: '1' }], 220).catch(() => {})
    await a.move(drawer, [{ opacity: 0, scale: '0.6' }, { opacity: 1, scale: '1' }], 220)
    a.pose('think')
    const key = a.put(down, 24, 24, KEY)
    const from = px(scaled(a, [-down[0] * 0.5, 24 - down[1] * 0.5]))
    await a.move(key, [{ translate: from, rotate: '-60deg' }, { translate: '0 0', rotate: '0deg' }], 320, 'ease-in')
    await a.move(key, [{ rotate: '0deg' }, { rotate: '90deg' }], 160)
    key.remove()
    await a.move(drawer, [{ translate: '0 0', scale: '1' }, { translate: `0 ${11 * a.k}px`, scale: '1.12' }], 220, 'ease-out')
    a.pose('tender')
    await a.move(inside, [{ translate: '0 0', opacity: 0 }, { translate: `0 ${-28 * a.k * s}px`, opacity: 1, offset: 0.4 }, { translate: `0 ${-43 * a.k * s}px`, opacity: 1 }], 420, 'ease-out')
    a.pose('own')
    a.say(faded ? `…chữ ${faded.hanzi}, ${faded.days} ngày nằm đây. Cô lau bụi rồi.` : old ? `…chữ ${old.hanzi}, cô cất từ ${old.days} ngày trước đấy.` : char ? `…chữ ${char}, cô vừa chép vào sổ. Mực còn ướt.` : '…ngăn này để dành cho một cái tên. Thôi, cô khoá.')
    await a.wait(850)
    await a.move(inside, [{ translate: `0 ${-43 * a.k * s}px`, opacity: 1 }, { translate: '0 0', opacity: 0 }], 220, 'ease-in')
    await a.move(drawer, [{ translate: `0 ${11 * a.k}px`, scale: '1.12' }, { translate: '0 0', scale: '1' }], 140)
    a.smoke(down)
    cabinet.style.opacity = drawer.style.opacity = '0'
    for (const el of [cabinet, drawer]) el.getAnimations().forEach((x) => x.cancel())
    await a.wait(200)
  },
}
