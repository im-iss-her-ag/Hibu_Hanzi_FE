// Vực Hai Cửa: the one trick each can do (kit.ts, ../tricks.ts).
import { BESIDE, CARD, glyph, hold, HOME, LOW, px, type Spot, type Trick } from './kit'

const BOWL = '<ellipse class="r5-wood-in" cx="20" cy="20" rx="17" ry="5"/><path class="r5-wood" d="M2 20q18 9 36 0c-1 12-8 18-18 18S3 32 2 20Z"/>'
const CANDY = '<path class="rig-red" d="m5 13 8 5c4-6 11-5 14 1l8-4-4 9 2 8-8-5c-4 5-11 4-13-2l-9 3 4-8Z"/>'
const LAMP = '<path class="rig-gold" d="M10 39c0-3 3-5 6-5h8c3 0 6 2 6 5Z"/><path class="r5-glass" d="M15 34c-7-2-7-9 0-11h10c7 2 7 9 0 11ZM16 22c-5-4-4-10 0-14l1-5h6l1 5c4 4 5 10 0 14Z"/><g class="flame" style="transform-origin:20px 21px"><path class="r5-flame" d="M20 9c3 4 5 6 5 8a5 4 0 0 1-10 0c0-2 2-4 5-8Z"/></g><path class="r5-rays rays" d="M29 14h8M28 8l6-5M11 14H3M12 8 6 3"/>'
const PEBBLE = '<path class="r5-stone" d="M5 24 11 9l15-5 11 13-4 15-17 5Z"/><path class="cast-shine" d="M11 18l4-7 8-3"/>'
/** One step of the dais, `w` wide in a box of 40. */
const dais = (w: number) => `<rect class="r5-wood" x="${20 - w / 2}" y="14" width="${w}" height="11" rx="2"/><path class="rig-gold-line" d="M${24 - w / 2} 19.500h${w - 8}"/>`
const CLOTH = '<path class="cast-paper" d="M3 8q9 5 17 1t17 1l-4 11 5 13q-10-5-18-1T3 33l4-13Z"/><path class="rig-red-line" d="M13 12v18m14-18v18M9 21h22"/>'

/** Characters that are easy to take for one another, and where to look. */
const PAIRS: readonly (readonly [string, string, string])[] = [
  ['未', '末', 'ngang nào dài?'], ['土', '士', 'gạch nào dài hơn?'], ['己', '已', 'cái nào hở miệng?'],
  ['人', '入', 'nét nào trùm lên?'], ['大', '太', 'đếm lại nét xem.'], ['天', '夫', 'có ló đầu không?'],
  ['牛', '午', 'ai ló đầu lên?'], ['王', '玉', 'ai giấu một chấm?'], ['千', '干', 'nét đầu nghiêng chưa?'],
]
/** A character and the radical it keeps after a good wipe. */
const RADICALS: Readonly<Record<string, string>> = {
  妈: '女', 好: '女', 河: '氵', 海: '氵', 吃: '口', 打: '扌', 花: '艹', 说: '讠', 钱: '钅', 你: '亻', 休: '亻', 想: '心', 明: '日', 林: '木', 家: '宀', 饭: '饣',
}
/** A few simple characters as the lines their strokes follow, in order (40 x 40). */
const STROKES: Readonly<Record<string, readonly (readonly Spot[])[]>> = {
  十: [[[5, 20], [35, 20]], [[20, 5], [20, 36]]],
  人: [[[20, 6], [18, 19], [6, 34]], [[19, 17], [26, 27], [35, 33]]],
  山: [[[20, 5], [20, 32]], [[7, 16], [7, 32], [33, 32]], [[33, 15], [33, 35]]],
  口: [[[9, 9], [9, 33]], [[9, 9], [31, 9], [31, 33]], [[9, 31], [31, 31]]],
  王: [[[9, 8], [31, 8]], [[11, 20], [29, 20]], [[20, 8], [20, 33]], [[5, 33], [35, 33]]],
  中: [[[8, 11], [8, 28]], [[8, 11], [32, 11], [32, 28]], [[8, 27], [32, 27]], [[20, 4], [20, 37]]],
}
const HAN = [...'一二三四五六七八九十']

const any = <T>(list: readonly T[]): T => list[Math.floor(Math.random() * list.length)]
/** One of `keys` that has been learned, else any of them. */
const known = (keys: readonly string[], learned: readonly string[]) => learned.find((c) => keys.includes(c)) ?? any(keys)

export const TRICKS: Record<number, Trick> = {
  // The novice holds out his bowl; what is in it goes to you, and the bowl is not empty for long.
  41: async (a) => {
    const at = a.room(46, 52, LOW) ?? ([0, 36] as const)
    const gift = a.know.hard ?? a.know.char
    a.seat.dataset.bare = ''
    const bowl = a.put(at, 46, 46, BOWL)
    await a.move(bowl, [{ translate: px([-at[0] * 0.5, -10]), scale: '0.3' }, { translate: '0 0', scale: '1' }], 320, 'ease-out')
    a.pose('own')
    const thing = a.put([at[0], at[1] - 14], 30, 30, gift ? glyph(gift) : CANDY)
    await a.move(thing, [{ translate: '0 12px', scale: '0.3', opacity: 0 }, { translate: '0 -4px', scale: '1.2', opacity: 1 }], 380, 'ease-out')
    a.say(gift ? `Chữ ${gift} đấy ạ. Thí chủ cầm lấy.` : 'Còn cái kẹo cuối đấy ạ. Thí chủ cầm.')
    await a.wait(1000)
    await a.move(thing, [{ translate: '0 -4px', scale: '1.2', opacity: 1 }, { translate: '0 -34px', scale: '1.7', opacity: 0 }], 420, 'ease-in')
    a.pose('idle')
    await a.move(bowl, [{ rotate: '0deg' }, { rotate: '-32deg', offset: 0.35 }, { rotate: '-32deg', offset: 0.7 }, { rotate: '0deg' }], 640)
    const again = a.put([at[0], at[1] - 9], 24, 24, CANDY)
    await a.move(again, [{ scale: '0' }, { scale: '1.3', offset: 0.7 }, { scale: '1' }], 280)
    a.pose('shy')
    await a.wait(500)
  },
  // She sets the lamp down, trims the wick, and it stands up bright.
  43: async (a) => {
    const at = a.room(46, 56, BESIDE) ?? ([0, 40] as const)
    a.seat.dataset.bare = ''
    const lamp = a.put(at, 54, 54, LAMP)
    const flame = lamp.querySelector('.flame')!
    const rays = lamp.querySelector('.rays')!
    void a.move(rays, [{ opacity: 0 }, { opacity: 0 }], 1).catch(() => {})
    await a.move(flame, [{ scale: '0.3' }, { scale: '0.45' }], 1)
    await a.move(lamp, [{ translate: '0 -10px', opacity: 0 }, { translate: '0 0', opacity: 1 }], 320)
    a.pose('tender')
    const side = Math.sign(at[0]) || 1
    await a.move(a.body, [{ rotate: '0deg' }, { rotate: `${side * 10}deg`, offset: 0.4 }, { rotate: `${side * 10}deg`, offset: 0.7 }, { rotate: '0deg' }], 900)
    await a.move(flame, [{ scale: '0.45' }, { scale: '1.3', offset: 0.6 }, { scale: '1.05' }], 420, 'ease-out')
    void a.move(rays, [{ opacity: 0, scale: '0.7' }, { opacity: 1, scale: '1' }], 260).catch(() => {})
    a.pose('own')
    const { next, days } = a.know
    a.say(next ? `Chữ ${next.hanzi} còn ${next.days} ngày mới về. Đèn để sẵn.` : days > 1 ? `Đèn này cùng người đi xa ${days} ngày rồi.` : 'Cứ đi, đèn còn sáng.')
    await a.wait(1600)
  },
  // Two characters that look alike. While he is looking at one, he is sure the other has moved.
  44: async (a) => {
    const pair = PAIRS.find(([x, y]) => a.know.chars.includes(x) || a.know.chars.includes(y)) ?? any(PAIRS)
    const left = a.room(40, 42, [[-74, 4], [-54, -44], [-24, -68]]) ?? ([-25, 32] as const)
    const right = a.room(40, 42, [[74, 4], [54, -44], [24, -68]]) ?? ([25, 32] as const)
    const cards = ([left, right] as const).map((at, i) => a.put(at, 40, 42, CARD.slice(0, CARD.indexOf('<path')) + glyph(pair[i], 'cast-glyph r5-inkfix')))
    await Promise.all(cards.map((c) => a.move(c, [{ scale: '0.3', opacity: 0 }, { scale: '1', opacity: 1 }], 240)))
    a.pose('own')
    a.say(`Khoan. ${pair[0]} với ${pair[1]}: ${pair[2]}`)
    const lean = (deg: number) => a.move(a.body, [{ rotate: '0deg' }, { rotate: `${deg}deg`, offset: 0.35 }, { rotate: `${deg}deg`, offset: 0.7 }, { rotate: '0deg' }], 640)
    await lean(-11)
    await lean(11)
    a.pose('think')
    await a.wait(350)
    // They change places behind his back.
    const gap: Spot = [(right[0] - left[0]) * a.k, (right[1] - left[1]) * a.k]
    await Promise.all(cards.map((c, i) => a.move(c, [{ translate: '0 0' }, { translate: px([(i ? -gap[0] : gap[0]) / 2, -18]), offset: 0.5 }, { translate: px(i ? [-gap[0], -gap[1]] : gap) }], 420)))
    a.pose('scared')
    await a.wait(300)
    a.pose('own')
    await a.wait(900)
  },
  // Something hits him on the head. He counts it away, in Chinese.
  45: async (a) => {
    const side = a.room(30, 30, [[58, -38]]) ? 1 : -1
    const ball = a.put([0, -44], 28, 28, PEBBLE)
    await a.move(ball, [{ translate: px([side * 60, -18]), rotate: '0deg' }, { translate: '0 0', rotate: `${-side * 300}deg` }], 300, 'ease-in')
    a.pose('own')
    void a.move(ball, [{ translate: '0 0', opacity: 1 }, { translate: px([-side * 40, -26]), opacity: 0 }], 360, 'ease-out').catch(() => {})
    await a.move(a.body, [{ scale: '1 1' }, { scale: '1.12 0.86', offset: 0.4 }, { scale: '1 1' }], 260)
    const { at, cls } = hold(a, 46, 46, [[0, -72], [-60, -40], [60, -40]])
    const count = a.put(at, 46, 46, glyph(HAN[0], `cast-glyph r5-count${cls}`))
    const text = count.querySelector('text')!
    for (let i = 0; i < HAN.length; i++) {
      text.textContent = HAN[i]
      await a.move(count, [{ scale: '1.45' }, { scale: '1' }], i < 3 ? 260 : 150)
    }
    a.pose('sleep')
    await a.move(a.body, [{ scale: '1 1' }, { scale: '1.07 1.07', offset: 0.45 }, { scale: '1.04 0.95' }, { scale: '1 1' }], 700)
    a.pose('happy')
    a.say('十 là mười. Bần tăng hết giận thật rồi.')
    await a.wait(700)
  },
  // Two wipes with the cloth, and only the radical is left shining.
  47: async (a) => {
    const c = known(Object.keys(RADICALS), a.know.chars)
    const { at, cls, front } = hold(a, 52, 52, [[-74, 4], [74, 4], [-62, -46], [62, -46], [0, -80]])
    const size = front ? 46 : 54
    const full = a.put(at, size, size, glyph(c, `cast-glyph${cls}`))
    const bare = a.put(at, size, size, glyph(RADICALS[c], `cast-glyph r5-radical${front ? ' r5-small' : ''}`))
    void a.move(bare, [{ opacity: 0 }, { opacity: 0 }], 1).catch(() => {})
    await a.move(full, [{ scale: '0.3', opacity: 0 }, { scale: '1', opacity: 1 }], 260)
    await a.wait(300)
    a.pose('happy')
    const cloth = a.put(at, 42, 42, CLOTH)
    const side = Math.sign(at[0]) || 1
    const rock = a.move(a.body, [{ rotate: '0deg' }, { rotate: `${side * 9}deg` }, { rotate: `${-side * 3}deg` }, { rotate: `${side * 9}deg` }, { rotate: '0deg' }], 1100)
    await a.move(cloth, [{ translate: '-18px -14px' }, { translate: '18px -6px' }, { translate: '-18px 4px' }, { translate: '18px 12px' }, { translate: '-6px 16px' }], 1100)
    await rock
    cloth.remove()
    await Promise.all([a.move(full, [{ opacity: 1 }, { opacity: 0.12 }], 300), a.move(bare, [{ opacity: 0, scale: '0.8' }, { opacity: 1, scale: '1.1' }], 300)])
    a.pose('own')
    a.say(`Lau xong còn ${RADICALS[c]}. Chữ ${c} giữ bộ ấy đấy.`)
    await a.wait(1500)
  },
  // He brings his own dais, and another block for good measure. Then nearly bows off it.
  48: async (a) => {
    const room = a.room(60, 20, [[0, 56]])
    const rise = (from: number, to: number) => !room ? a.wait(200) : a.move(a.body, [{ translate: `0 ${-from * a.k}px` }, { translate: `0 ${-(to + 5) * a.k}px`, offset: 0.7 }, { translate: `0 ${-to * a.k}px` }], 300, 'ease-out')
    a.pose('proud')
    const block = async (i: number) => {
      if (!room) return
      const step = a.put([0, 47 - i * 12], 62, 50, dais(i ? 46 : 64))
      await a.move(step, [{ translate: '46px 0', opacity: 0 }, { translate: '0 0', opacity: 1 }], 180, 'ease-out')
    }
    await block(0)
    await rise(0, 13)
    await a.wait(260)
    await block(1)
    await rise(13, 25)
    a.pose('own')
    // Nowhere to put a dais: he bows out of the way of his own words, cape and all.
    if (!room) void a.move(a.body, [{ scale: '1' }, { scale: '0.84' }], 160, 'ease-out').catch(() => {})
    const { pace, learned } = a.know
    a.say(pace ? `${pace} chữ một tuần? Cũng tạm. Với người khác là giỏi.` : learned ? `${learned} chữ rồi ư? Bổn vương vẫn cao hơn một tấc.` : 'Bổn vương cao hơn khanh đúng một tấc. Đo rồi.')
    await a.wait(1400)
    // Halfway down before he catches himself.
    a.pose('shy')
    const y = room ? -25 * a.k : 0
    await a.move(a.body, [{ translate: `0 ${y}px`, rotate: '0deg' }, { translate: `0 ${y}px`, rotate: '24deg', offset: 0.45 }, { translate: `0 ${y}px`, rotate: '24deg', offset: 0.75 }, { translate: `0 ${y}px`, rotate: '0deg' }], 800)
    a.pose('pout')
    await a.wait(350)
  },
  // He goes into a character by mistake and finds his way out, stroke after stroke.
  49: async (a) => {
    const c = known(Object.keys(STROKES), a.know.chars)
    // No air beside the seat: the character stands on the seat itself, which he has just left.
    const at = a.room(84, 84, [[-72, -6], [72, -6], [0, -84], [-60, -52], [60, -52]]) ?? HOME
    const lines = STROKES[c].map((s) => `<polyline class="r5-stroke" points="${s.join(' ')}"/>`).join('')
    const board = a.put(at, 84, 84, lines)
    const drawn = [...board.querySelectorAll('polyline')]
    await Promise.all(drawn.map((l) => a.move(l, [{ opacity: 0 }, { opacity: 0.22 }], 240)))
    const unit = 84 / 40
    const spot = ([x, y]: Spot) => px([(at[0] + (x - 20) * unit) * a.k, (at[1] + (y - 20) * unit) * a.k])
    let here = '0px 0px'
    let size = '1'
    const go = async (to: string, small: string, ms: number) => {
      await a.move(a.body, [{ translate: here, scale: size }, { translate: to, scale: small }], ms)
      here = to
      size = small
    }
    a.pose('zoom')
    await go(spot(STROKES[c][0][0]), '0.3', 340)
    a.pose('own')
    for (const [i, s] of STROKES[c].entries()) {
      await go(spot(s[0]), '0.3', 160)
      void a.move(drawn[i], [{ opacity: 0.22 }, { opacity: 1 }], 200 * s.length).catch(() => {})
      for (const p of s.slice(1)) await go(spot(p), '0.3', 230)
    }
    a.pose('zoom')
    if (at === HOME) void a.move(board, [{ opacity: 1 }, { opacity: 0 }], 340).catch(() => {})
    await go('0px 0px', '1', 340)
    a.pose('happy')
    a.say(`Chắc chắn là lối này. Chữ ${c}, đi ${STROKES[c].length} nét.`)
    await a.wait(1100)
  },
  // Tu La snatches something that was not his, and shows it off.
  42: async (a) => {
    const at = a.room(36, 40, BESIDE)
    const card = at && a.put(at, 40, 42, CARD)
    if (card) await a.move(card, [{ scale: '0.3', opacity: 0 }, { scale: '1', opacity: 1 }], 220)
    a.pose('charge')
    await a.wait(320)
    a.pose('own')
    if (at && card) {
      await a.move(a.body, [{ translate: '0 0' }, { translate: px([at[0] * 0.5 * a.k, at[1] * 0.5 * a.k]), scale: '1.1 0.92' }], 140, 'ease-in')
      await Promise.all([
        a.move(a.body, [{ translate: px([at[0] * 0.5 * a.k, at[1] * 0.5 * a.k]) }, { translate: '0 0' }], 260, 'ease-out'),
        a.move(card, [{ translate: '0 0', rotate: '0deg' }, { translate: px([-at[0] * 0.55 * a.k, -at[1] * 0.55 * a.k + 24 * a.k]), rotate: '-18deg' }], 260, 'ease-out'),
      ])
    }
    await a.wait(1500)
  },
}
