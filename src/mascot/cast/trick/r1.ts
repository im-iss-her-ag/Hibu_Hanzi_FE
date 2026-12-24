// Vực Nhà: the one trick each can do (kit.ts, ../tricks.ts).
import { BESIDE, glyph, LOW, px, STAR, type Act, type Spot, type Trick } from './kit'

const BUN = '<path class="rig-cream cast-bun-edge" d="M3 27C3 14 11 6 20 6s17 8 17 21c0 5-4 7-9 7H12c-5 0-9-2-9-7Z"/><path class="rig-crease" d="M16 11q4 5 8 0M20 6v7"/><circle class="rig-red" cx="20" cy="6" r="3"/>'
const EYES = '<g class="muc-white"><circle cx="15" cy="21" r="4.500"/><circle cx="26" cy="21" r="4.500"/></g><g class="muc-dark"><circle cx="15.500" cy="22" r="2.400"/><circle cx="26.500" cy="22" r="2.400"/></g>'
/** A splash of ink that turns out to have eyes. */
const BLOT = `<path class="cast-ink" d="M19 7c4 0 4 5 8 6s9-2 10 3-4 6-3 10 4 8 0 10-7-3-11-2-5 6-10 4-1-6-5-8-8 0-8-5 6-5 6-9-2-9 3-10 6 1 10 1Z"/>${EYES}`
/** Mực himself, thumb-sized. */
const SMALL_MUC = `<path class="cast-ink" d="M20 2c3 0 6 6 9 10 3 5 5 8 5 14 0 6-6 8-14 8S6 32 6 26c0-6 2-9 5-14 3-4 6-10 9-10Z"/><path class="cast-grip" d="M12 32l-3 6M20 34v5M28 32l3 6"/>${EYES}`
const CLOTH = '<path class="cast-paper" d="M5 9q15-6 30 0l-3 25q-12 6-24 0Z"/><circle class="rig-red" cx="20" cy="24" r="4.500"/><path class="rig-red-line" d="m15 20-3-4M19 18l-1-5M23 18l2-4M25 22l4-2"/>'
const HEART = '<path class="rig-red" d="M20 34C8 25 4 18 8 12c3-5 10-4 12 2 2-6 9-7 12-2 4 6 0 13-12 22Z"/>'
const FLOWER = '<g class="cast-pink"><circle cx="20" cy="10" r="7"/><circle cx="29" cy="17" r="7"/><circle cx="26" cy="28" r="7"/><circle cx="14" cy="28" r="7"/><circle cx="11" cy="17" r="7"/></g><circle class="rig-gold" cx="20" cy="20" r="6"/>'
const RING = '<path class="rig-red-line" d="M27 6C15 1 3 9 3 21C3 31 12 38 23 37C33 36 38 29 37 19C36 9 29 5 18 7"/>'
const PEN = '<g transform="rotate(38 20 20)"><path class="rig-red" d="M15 2h10v24H15Z"/><path class="rig-gold" d="m15 26 5 11 5-11Z"/><path class="rig-cream" d="M15 6h10v4H15Z"/></g>'
const CHECK = '<path class="rig-red-line" d="m10 21 8 9 16-22"/>'

const SPOTS: readonly Spot[] = [[-60, 4], [60, 4], [-52, -38], [52, -38], [0, -66], [-44, 30], [44, 30]]
const scaled = (a: Act, [x, y]: Spot): Spot => [x * a.k, y * a.k]
const pop = (a: Act, el: Element) => a.move(el, [{ scale: '0.2', opacity: 0 }, { scale: '1.2', opacity: 1, offset: 0.65 }, { scale: '1', opacity: 1 }], 260)

export const TRICKS: Record<number, Trick> = {
  // Ông is telling it, nods off in the middle, and wakes on the very character he had got to.
  1: async (a) => {
    const at = a.room(42, 42, BESIDE)
    const hanzi = a.know.old?.hanzi ?? a.know.char
    a.pose('happy')
    const mark = at && a.put(at, 42, 42, hanzi ? glyph(hanzi) : SMALL_MUC)
    if (mark) await pop(a, mark)
    await a.wait(350)
    a.pose('sleepy')
    if (mark) void a.move(mark, [{ rotate: '0deg', translate: '0 0', opacity: 1 }, { rotate: '28deg', translate: '0 14px', opacity: 0.35 }], 1100, 'ease-in').catch(() => {})
    await a.wait(600)
    a.pose('sleep')
    await a.move(a.body, [{ rotate: '0deg' }, { rotate: '11deg' }], 550, 'ease-in')
    await a.wait(350)
    a.pose('scared')
    await a.move(a.body, [{ rotate: '11deg' }, { rotate: '-6deg', translate: '0 -9px' }, { rotate: '0deg', translate: '0 0' }], 300)
    if (mark) void a.move(mark, [{ rotate: '28deg', translate: '0 14px', opacity: 0.35 }, { rotate: '0deg', translate: '0 0', opacity: 1 }], 200).catch(() => {})
    a.pose('own')
    const { old } = a.know
    a.say(old ? `…à, chữ ${old.hanzi}. Cháu học nó ${old.days} ngày trước.` : hanzi ? `…à, chữ ${hanzi}. Ông đang kể tới chữ ${hanzi}.` : '…à, ông đang kể tới đoạn giọt mực.')
    await a.wait(1100)
  },
  // Bà Nội slips you a dumpling.
  2: async (a) => {
    const at = a.room(40, 36, LOW)
    a.pose('tender')
    await a.move(a.body, [{ scale: '1 1' }, { scale: '1.08 0.9', offset: 0.6 }, { scale: '0.96 1.05' }, { scale: '1 1' }], 420)
    const bun = a.put(at ?? [0, 34], 40, 40, BUN)
    const from: Spot = at ? [-at[0] * 0.6, -at[1] * 0.6] : [0, -14]
    await a.move(bun, [{ translate: px(from), scale: '0.3' }, { translate: px([from[0] / 2, from[1] - 26]), scale: '1.1', offset: 0.55 }, { translate: '0 0', scale: '1.2 0.82', offset: 0.85 }, { translate: '0 0', scale: '1 1' }], 560, 'ease-in-out')
    a.pose('own')
    await a.wait(1300)
    await a.move(bun, [{ scale: '1', opacity: 1 }, { scale: '1.25', opacity: 1, offset: 0.3 }, { translate: px(from), scale: '0.2', opacity: 0 }], 420, 'ease-in')
  },
  // Bố goes behind the paper; it shakes; one nod.
  3: async (a) => {
    a.pose('shy')
    await a.wait(500)
    for (let i = 0; i < 2; i++) await a.move(a.body, [{ translate: '0 0' }, { translate: '0 -3px' }, { translate: '0 1px' }, { translate: '0 -2px' }, { translate: '0 0' }], 380)
    await a.wait(420)
    a.pose('own')
    await a.wait(1300)
  },
  // Mẹ finds a splash of ink, scrubs it with her apron, and it was Mực's face all along.
  4: async (a) => {
    const at = a.room(44, 44, LOW)
    const spot = at ?? [0, 34]
    const dirt = a.put(spot, 36, 36, BLOT)
    await pop(a, dirt)
    a.pose('own')
    await a.wait(550)
    a.pose('nag')
    const lean = px(at ? [at[0] * 0.4 * a.k, at[1] * 0.2 * a.k] : [0, 0])
    await a.move(a.body, [{ translate: '0 0' }, { translate: lean }], 200)
    const cloth = a.put(spot, 34, 34, CLOTH)
    void a.move(dirt, [{ scale: '1' }, { scale: '1.15 0.8' }, { scale: '0.85 1.1' }, { scale: '0.9' }], 900).catch(() => {})
    await a.move(cloth, [-14, 14, -13, 13, -12, 12, -8, 0].map((x, i) => ({ translate: `${x}px ${i % 2 ? 4 : -4}px`, rotate: `${x}deg` })), 900, 'linear')
    await a.move(cloth, [{ opacity: 1, translate: '0 0' }, { opacity: 0, translate: '0 -18px' }], 180)
    dirt.remove()
    const clean = a.put(spot, 40, 40, SMALL_MUC)
    a.pose('happy')
    void a.move(clean, [{ scale: '1.25 0.8' }, { scale: '0.9 1.12', offset: 0.5 }, { scale: '1' }], 360).catch(() => {})
    a.say('Đấy. Lem hết mặt mũi mà cứ ngồi cười.')
    await a.wait(900)
  },
  // Cu Út copies a tiny Mực hop for hop, does the last one far too well, and does it again.
  5: async (a) => {
    const at = a.room(36, 40, [...BESIDE, ...LOW])
    const muc = at && a.put(at, 34, 36, SMALL_MUC)
    if (muc) await pop(a, muc)
    a.pose('think')
    await a.wait(220)
    const hop = async (el: Element) => a.move(el, [{ translate: '0 0', rotate: '0deg' }, { translate: '0 -14px', rotate: '-14deg' }, { translate: '0 0', rotate: '0deg' }], 300)
    const spin = async (el: Element) => a.move(el, [{ translate: '0 0', rotate: '0deg' }, { translate: '0 -20px', rotate: '190deg' }, { translate: '0 0', rotate: '360deg' }], 420)
    if (muc) await hop(muc)
    a.pose('happy')
    await hop(a.body)
    if (muc) await spin(muc)
    for (let i = 0; i < 2; i++) {
      a.pose('cheer')
      await spin(a.body)
      a.pose('splat')
      await a.move(a.body, [{ scale: '1' }, { scale: '1.22 0.74', offset: 0.4 }, { scale: '1' }], 260)
      if (!i) await a.wait(200)
    }
    a.pose('own')
    a.say('Ơ, ngã rồi mà em vẫn muốn ngã lại ạ!')
    await a.wait(850)
  },
  // Bé Muội stickers everything in reach, and the last one ends up on her own forehead.
  6: async (a) => {
    a.pose('happy')
    const stickers = [STAR, HEART, FLOWER]
    let n = 0
    for (const s of SPOTS) {
      if (n === 3 || !a.room(24, 24, [s])) continue
      await a.move(a.body, [{ rotate: '0deg' }, { rotate: s[0] < 0 ? '-10deg' : '10deg' }, { rotate: '0deg' }], 180)
      await pop(a, a.put(s, 24, 24, stickers[n++]))
    }
    a.pose('think')
    await a.wait(380)
    const last = a.put([0, -27], 26, 26, STAR)
    await a.move(last, [{ translate: '0 -34px', rotate: '-60deg', scale: '1.6' }, { translate: '0 0', rotate: '12deg', scale: '0.9' }], 320, 'ease-in')
    a.pose('oops')
    await a.move(a.body, [{ scale: '1' }, { scale: '1.1 0.9' }, { scale: '1' }], 220)
    await a.wait(280)
    a.pose('own')
    a.say('Ủa, cái hình cuối đâu rồi ta? Ai lấy của bé?')
    await a.wait(1100)
  },
  // Anh Cả stands in front of the hard one, blocks it each time it tries to get past, then steps aside.
  7: async (a) => {
    const at = a.room(56, 56, [[-60, 4], [60, 4], [-50, -36], [50, -36]])
    const hanzi = a.know.hard ?? a.know.char
    const card = at && a.put(at, 46, 46, hanzi ? glyph(hanzi) : STAR)
    if (card) await pop(a, card)
    const [fx, fy] = at ? scaled(a, at) : [0, 0]
    const at0 = px([fx, fy])
    a.pose('own')
    await a.wait(250)
    await a.move(a.body, [{ translate: '0 0' }, { translate: at0 }], 300, 'ease-in')
    // The card is painted over him, so "behind him" is the card gone.
    if (card) await a.move(card, [{ opacity: 1 }, { opacity: 0 }], 80)
    for (const side of [-1, 1]) {
      const out = px([side * (side < 0 ? 50 : 66) * a.k, -4]) // clear of the jacket
      if (card) void a.move(card, [{ opacity: 0, translate: '0 0' }, { opacity: 1, translate: out, offset: 0.35 }, { opacity: 1, translate: out, offset: 0.6 }, { opacity: 0, translate: '0 0' }], 560).catch(() => {})
      await a.wait(150)
      a.pose(side < 0 ? 'own' : 'angry')
      await a.move(a.body, [{ translate: at0, scale: '1' }, { translate: px([fx + side * 24 * a.k, fy]), scale: '1.14 1', offset: 0.45 }, { translate: at0, scale: '1' }], 420)
    }
    a.pose('proud')
    await a.move(a.body, [{ translate: at0 }, { translate: '0 0' }], 340, 'ease-out')
    if (card) void a.move(card, [{ opacity: 0, scale: '0.7' }, { opacity: 1, scale: '1.25', offset: 0.6 }, { opacity: 1, scale: '1' }], 360).catch(() => {})
    a.say(hanzi ? `Rồi, chữ ${hanzi} anh chặn cho đủ rồi. Tới lượt em.` : 'Chưa có chữ khó à. Anh đứng sẵn đây.')
    await a.wait(900)
  },
  // Chị Cả rings it in red.
  8: async (a) => {
    const at = a.room(58, 56, [[-62, 2], [62, 2], [-52, -38], [52, -38], [-40, 30], [40, 30]])
    const hanzi = a.know.hard ?? a.know.char
    a.pose('nag')
    if (at) {
      const card = a.put(at, 40, 40, hanzi ? glyph(hanzi) : CHECK)
      await pop(a, card)
      const pen = a.put(at, 30, 30, PEN)
      const round = [[14, -22], [-12, -20], [-18, 2], [-4, 18], [18, 12], [24, -10], [14, -22]]
      void a.move(pen, round.map(([x, y]) => ({ translate: px([x * a.k, y * a.k]) })), 620, 'linear').catch(() => {})
      const ring = a.put(at, 58, 54, RING)
      await a.move(ring, [{ clipPath: 'inset(0 0 100% 50%)' }, { clipPath: 'inset(0 0 40% 0)' }, { clipPath: 'inset(0 0 0 0)' }], 620, 'linear')
      await a.move(pen, [{ opacity: 1 }, { opacity: 0 }], 120)
    }
    a.pose('own')
    const { hard, char } = a.know
    a.say(hard ? `Chữ ${hard} em quên mấy lần rồi. Chị khoanh đỏ đấy.` : char ? `Chữ ${char} mới nhất. Viết lại cho chị xem nào.` : 'Bút đỏ chị gọt sẵn rồi. Viết gì đi chứ.')
    await a.wait(1400)
  },
}
