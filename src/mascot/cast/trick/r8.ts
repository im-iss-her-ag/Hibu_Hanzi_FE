// Vực Đất: the one trick each can do (kit.ts, ../tricks.ts).
import { BESIDE, glyph, LOW, type Spot, type Trick } from './kit'

const GUST = '<path class="r8-gust" d="M-10 12h38c9 0 9-12 0-11M-18 22h52M-8 32h30c8 0 8 11 0 10"/>'
const SHEET = '<rect class="cast-paper" x="6" y="4" width="28" height="34" rx="4"/>'
const PETALS = [0, 72, 144, 216, 288].map((a) => `<circle cx="20" cy="7" r="11" transform="rotate(${a} 20 20)"/>`).join('')
const flower = (kind: string, hanzi: string) => `<g class="r8-${kind}">${PETALS}</g><circle class="rig-cream" cx="20" cy="20" r="11"/>${glyph(hanzi, 'cast-glyph r8-bloom')}`
const BUD = '<path class="r8-vine" d="M20 40q-2-10 0-18"/><path class="r8-peach" d="M20 6c9 6 10 16 0 19-10-3-9-13 0-19Z"/><path class="r8-leaf" d="M20 32q12-10 15-1-7 8-15 1Z"/>'
const ANVIL = '<path class="r8-steel" d="M-4 24h38q2 10 12 8-4 8-14 8h-6l4 10H4l4-10Q-2 38-4 24Z"/>'
const HAMMER = '<path class="r8-haft" d="M20 20 40 46"/><rect class="r8-steel" x="2" y="6" width="28" height="18" rx="5" transform="rotate(-38 16 15)"/>'
const FLASH = '<path class="r8-sparks-still" d="m20 2 0 9M34 8l-6 7M6 8l6 7M38 22h-9M2 22h9"/>'
const SPOON = '<path class="cast-silver" d="M17 18h6l-1 20h-4ZM20 0c6 0 9 4 9 10s-4 10-9 10-9-4-9-10 3-10 9-10Z"/>'
const STONE = '<path class="r8-stone" d="M6 30q-2-14 10-18t18 4q6 14-4 18t-24-4Z"/><path class="cast-hair" d="m16 18 6 8 8-2"/>'
const DIRT = '<g class="r8-clod"><path d="M6 24q6-6 11 0-5 7-11 0ZM22 12q5-5 9 0-4 5-9 0ZM26 30q4-4 8 0-4 4-8 0Z"/></g>'
const GLINT = '<circle class="r8-glow" cx="20" cy="20" r="30"/><path class="cast-star" d="m20-4 4 16 16 4-16 4-4 16-4-16-16-4 16-4Z"/>'
const SLAB = '<path class="cast-silver" d="M2 6q0-6 8-6h20q8 0 8 6v32q0 4-4 4H6q-4 0-4-4Z"/>'
const PUFF = '<g class="r8-dust"><circle cx="12" cy="22" r="8"/><circle cx="24" cy="16" r="10"/><circle cx="31" cy="26" r="7"/></g>'
const BROOM = '<path class="r8-haft" d="M20 40 20 22"/><path class="r8-feather" d="M20 24C10 20 8 8 12 2c4 6 6 6 8 0 2 6 4 6 8 0 4 6 2 18-8 22Z"/>'

/** Words made of characters a beginner meets early: dug out when both are already known. */
const WORDS = '中国 中文 汉语 学生 学习 学校 老师 朋友 今天 明天 昨天 名字 电话 电脑 时间 天气 东西 大家 同学 上午 下午 晚上 早上 中午 高兴 喜欢 认识 工作 医生 医院 饭店 水果 米饭 衣服 多少 再见 北京 汽车 火车 飞机 手机 好看 好吃 好听 看见 听见 问题 开车 下雨 身体 生日 起床 睡觉 一起 不错 好人 大小 女人 男人 小心 门口 今年 去年 星期 上学 上班 大人 人口 回家 出来 进去 本子 书店 上课 下课 中学 大学 小学 什么 怎么 我们 你们 他们 这里 那里'.split(' ')

/** The old pictures behind a few characters (strokes in a 40 x 40 box) and what they were pictures of. */
const OLD: Readonly<Record<string, readonly [drawn: string, what: string]>> = {
  日: ['M20 7a13 13 0 1 0 .1 0M16 20h8', 'ông mặt trời'],
  月: ['M25 4C7 8 6 32 24 36 15 27 15 13 25 4ZM12 18l4 1', 'trăng khuyết'],
  山: ['M5 33 11 17l6 12 4-22 4 22 5-13 6 17Z', 'ba ngọn núi'],
  人: ['M25 6c-2 8-8 12-15 17M22 10c3 10 0 17 3 27', 'người đứng nghiêng'],
  口: ['M9 12c0 26 22 26 22 0M9 16h22', 'cái miệng há ra'],
  目: ['M3 20q17-18 34 0-17 18-34 0ZM20 15a5 5 0 1 0 .1 0', 'con mắt nằm ngang'],
  木: ['M20 4v32M8 8q2 11 12 11t12-11M8 37q3-11 12-11t12 11', 'cây đủ cành đủ rễ'],
  火: ['M8 34C5 22 12 19 13 10c3 8 5 8 7-6 2 14 4 14 7 6 1 9 8 12 5 24Z', 'đám lửa'],
  水: ['M20 3c-9 9 9 9 0 17s9 9 0 17M9 8l3 7M10 27l-3 7M31 8l-3 7M30 27l3 7', 'dòng nước chảy'],
  羊: ['M7 6c-2 10 7 12 13 5 6 7 15 5 13-5M20 11v27M11 22h18M13 30h14', 'đầu cừu có sừng'],
  田: ['M7 7h26v26H7ZM20 7v26M7 20h26', 'ruộng chia ô'],
  门: ['M7 38V4h9v15H7M33 38V4h-9v15h9M7 12h9M24 12h9', 'hai cánh cửa'],
  雨: ['M4 6h32M20 6v8M9 17v5M16 22v5M24 17v5M31 22v5M9 30v5M20 31v5M31 30v5', 'trời rơi từng giọt'],
  鱼: ['M20 3c-11 11-10 19-5 26h10c5-7 6-15-5-26M15 29l-7 9M25 29l7 9M14 14l12 10M26 14 14 24', 'con cá dựng đứng'],
}

export const TRICKS: Record<number, Trick> = {
  // Gió blows once and the card goes over to the other side, bringing news of when somebody comes by again.
  71: async (a) => {
    const { next, char } = a.know
    const hanzi = next?.hanzi ?? char
    const room = (x: number) => a.room(54, 60, [[x, 14], [x, -26]])
    const left = room(-58)
    const right = room(58)
    const from = left ?? right
    const to = left && right ? right : from
    const card = from && a.put(from, 56, 56, SHEET)
    const face = from && hanzi ? a.put(from, 40, 40, glyph(hanzi)) : null
    a.pose('charge')
    await a.wait(600)
    a.pose('bubble')
    const side = from && from[0] > 0 ? -1 : 1
    if (a.room(60, 40, [[side * 44, 0]])) void a.move(a.put([side * 26, 0], 40, 40, side > 0 ? `<g transform="matrix(-1 0 0 1 40 0)">${GUST}</g>` : GUST), [{ translate: '0 0', opacity: 1 }, { translate: `${-side * 70}px 0`, opacity: 0 }], 620, 'ease-out').catch(() => {})
    await a.move(a.body, [{ rotate: '0deg' }, { rotate: `${side * 8}deg`, offset: 0.25 }, { rotate: '0deg' }], 300)
    if (card && from && to) {
      const dx = (to[0] - from[0]) * a.k
      const dy = (to[1] - from[1]) * a.k
      const fly = [{ translate: '0 0', scale: '1 1', rotate: '0deg' }, { translate: `${dx / 2}px ${dy / 2 - 62}px`, scale: '-1 1', rotate: '160deg', offset: 0.5 }, { translate: `${dx}px ${dy}px`, scale: '1 1', rotate: '360deg' }]
      if (face) void a.move(face, fly, 900).catch(() => {})
      await a.move(card, fly, 900)
    }
    a.pose('happy')
    a.say(next ? `Vừa qua chỗ chữ ${next.hanzi}: ${next.days} ngày nữa nó ghé lại.` : char ? `Gió lật chữ ${char} coi thử. Không ở lâu được.` : 'Thẻ còn trắng. Gió đi qua thôi.')
    await a.wait(1700)
  },
  // Ngựa Non bolts, cannot stop, skids, neighs about it.
  72: async (a) => {
    const at = a.room(70, 80, [[-58, 0], [58, 0], [-34, 4], [34, 4]])
    const far = at ? at[0] * a.k : 0
    a.pose('charge')
    await a.move(a.body, [{ rotate: '0deg' }, { rotate: `${far > 0 ? -9 : 9}deg` }], 260)
    a.pose('zoom')
    if (at) {
      await a.move(a.body, [{ translate: '0 0', rotate: '0deg' }, { translate: `${far * 1.1}px 0`, rotate: `${far > 0 ? 16 : -16}deg`, offset: 0.7 }, { translate: `${far}px 0`, rotate: `${far > 0 ? -18 : 18}deg`, scale: '1.1 0.9' }], 320, 'ease-in')
      await a.move(a.body, [{ translate: `${far}px 0`, rotate: `${far > 0 ? -18 : 18}deg` }, { translate: `${far}px 0`, rotate: '0deg' }], 220, 'ease-out')
    }
    a.pose('own')
    await a.wait(1100)
    a.pose('happy')
    await a.move(a.body, [{ translate: `${far}px 0` }, { translate: `${far / 2}px -14px` }, { translate: '0 0' }], 380, 'ease-in-out')
    await a.wait(300)
  },
  // Hoa Khôi: a flower for every character, each wearing its own.
  73: async (a) => {
    const { chars, learned } = a.know
    a.pose('shy')
    await a.move(a.body, [{ rotate: '0deg' }, { rotate: '-10deg' }, { rotate: '10deg' }, { rotate: '0deg' }], 600)
    a.pose('own')
    const spots: Spot[] = [[-58, 26], [58, 26], [-62, -12], [62, -12], [-42, -46], [42, -46]]
    let shown = 0
    for (const s of spots) {
      if (shown >= chars.length || !a.room(32, 32, [s])) continue
      void a.move(a.put(s, 32, 32, flower(shown % 2 ? 'daisy' : 'peach', chars[shown])), [{ scale: '0', rotate: '-120deg' }, { scale: '1.25', rotate: '12deg', offset: 0.65 }, { scale: '1', rotate: '0deg' }], 420).catch(() => {})
      shown++
      await a.wait(230)
    }
    if (!learned && a.room(32, 36, LOW)) void a.move(a.put(a.room(32, 36, LOW)!, 34, 34, BUD), [{ scale: '0' }, { scale: '1.15', offset: 0.7 }, { scale: '1' }], 500).catch(() => {})
    a.say(learned ? `${learned} chữ rồi, hoa nở kín đồng. Ngửi xem, có thơm không?` : 'Nụ này chờ chữ đầu tiên mới nở. Đẹp chưa?')
    await a.wait(2000)
  },
  // Thợ Rèn: the character that has gone cold, on the anvil; three blows and it glows again.
  74: async (a) => {
    const c = a.know.hard ?? a.know.old?.hanzi ?? a.know.char
    const at = a.room(52, 62, [[60, 16], [-60, 16], [56, -18], [-56, -18]])
    a.pose('think')
    let cold: HTMLElement | null = null
    if (at) {
      a.put([at[0], at[1] + 14], 34, 34, ANVIL)
      cold = a.put([at[0], at[1] - 8], 30, 30, c ? glyph(c, 'cast-glyph r8-cold') : SPOON)
    }
    await a.wait(500)
    a.pose('own')
    const side = at && at[0] < 0 ? -1 : 1
    for (let i = 0; i < 3; i++) {
      const hammer = at && a.put([at[0] - side * 4, at[1] - 30], 34, 34, HAMMER)
      if (hammer) await a.move(hammer, [{ rotate: `${side * 60}deg`, translate: '0 -8px' }, { rotate: '-12deg', translate: '0 8px' }], 190, 'ease-in')
      void a.move(a.body, [{ rotate: '0deg', scale: '1 1' }, { rotate: `${side * 11}deg`, scale: '1.08 0.92' }, { rotate: '0deg', scale: '1 1' }], 240).catch(() => {})
      if (at) void a.move(a.put([at[0], at[1] - 8], 46, 46, FLASH), [{ scale: '0.4', opacity: 1 }, { scale: '1.3', opacity: 0 }], 300, 'ease-out').catch(() => {})
      await a.wait(330)
      hammer?.remove()
    }
    if (at && cold) {
      cold.remove()
      void a.move(a.put([at[0], at[1] - 8], 34, 34, c ? glyph(c, 'cast-glyph r8-hot') : SPOON), [{ scale: '1.5' }, { scale: '1' }], 300).catch(() => {})
    }
    a.pose('proud')
    a.say(c ? `Keng, keng, keng. Chữ ${c} đỏ lại rồi, bạn thợ.` : 'Keng, keng, keng. Chưa có chữ thì gõ cái thìa.')
    await a.wait(1700)
  },
  // Cừu counts what is left to review in a lullaby voice, and is asleep by the last one.
  75: async (a) => {
    const due = a.know.due
    a.pose('sleepy')
    const count = [1, 2, 3].slice(0, due || 1)
    for (const [i, n] of count.entries()) {
      const s: Spot = [i % 2 ? 58 : -58, -14 - i * 13]
      if (a.room(30, 22, [s])) void a.move(a.put(s, 30, 30, `<text class="r8-count" x="20" y="21">${n}</text>`), [{ translate: '0 10px', opacity: 0 }, { translate: '0 0', opacity: 1, offset: 0.3 }, { translate: '0 -12px', opacity: 0 }], 1300, 'ease-out').catch(() => {})
      await a.move(a.body, [{ rotate: '0deg' }, { rotate: `${i % 2 ? 7 : -7}deg` }], 520)
    }
    a.say(due ? `Còn ${due} thẻ… ${['một', 'hai', 'ba'].slice(0, count.length).join('… ')}… khò.` : 'Hết thẻ rồi. Đếm người thứ một… khò.')
    a.pose('own')
    await a.wait(800)
    a.pose('sleep')
    await a.move(a.body, [{ rotate: '0deg', translate: '0 0' }, { rotate: '16deg', translate: '4px 5px' }], 600)
    await a.wait(700)
  },
  // Hạt Mầm shows how tall it has grown: a shoot, then a young tree, then fruit, by the days the two have had.
  76: async (a) => {
    const days = a.know.days
    const stage = days < 5 ? 0 : days < 20 ? 1 : 2
    const at = a.room(56, 72, [[58, 6], [-58, 6], [58, -20], [-58, -20]])
    a.pose('think')
    await a.move(a.body, [{ scale: '1 1' }, { scale: '0.92 1.16' }], 420, 'ease-out')
    if (at) {
      const stem = ['M20 40V24', 'M20 40V8M20 22l-9-7M20 17l9-7', 'M20 40V8M20 24l-10-8M20 18l10-8'][stage]
      const crown = [
        '<path class="r8-leaf" d="M20 25Q8 24 6 14q10 0 14 11ZM20 25q12-1 14-11-10 0-14 11Z"/>',
        '<g class="r8-leaf"><circle cx="20" cy="6" r="9"/><circle cx="9" cy="14" r="8"/><circle cx="31" cy="10" r="8"/></g>',
        '<g class="r8-leaf"><circle cx="20" cy="4" r="12"/><circle cx="7" cy="14" r="10"/><circle cx="33" cy="14" r="10"/></g><g class="rig-red"><circle cx="12" cy="10" r="4"/><circle cx="27" cy="6" r="4"/><circle cx="32" cy="19" r="4"/></g>',
      ][stage]
      const tree = a.put([at[0], at[1] + 6], 56, 56, `<path class="r8-vine" d="${stem}"/>${crown}<path class="r8-soil" d="M2 40q4-7 18-7t18 7Z"/>`)
      await a.move(tree, [{ scale: '1 0.05' }, { scale: '0.9 1.18', offset: 0.7 }, { scale: '1 1' }], 800, 'ease-out')
    }
    a.pose('cheer')
    a.say(!days ? 'Mới ngày đầu, mầm mới nhú à. Cao thêm chưa?' : `Học chung ${days} ngày, mầm ${['mọc thêm lá', 'thành cây con', 'ra quả luôn'][stage]} rồi nè!`)
    await a.move(a.body, [{ scale: '0.92 1.16' }, { scale: '1.1 0.9', offset: 0.4 }, { scale: '1 1' }], 420)
    a.pose('own')
    await a.wait(1500)
  },
  // Thợ Mỏ digs: a stone first, then a real word made of characters already learned.
  77: async (a) => {
    const known = new Set(a.know.chars)
    const found = WORDS.filter((w) => known.has(w[0]) && known.has(w[1]))
    const word = found[Math.floor(Math.random() * found.length)]
    const gem = word ?? a.know.chars[Math.floor(Math.random() * a.know.chars.length)]
    const at = a.room(72, 44, [[64, 24], [-64, 24], [60, -14], [-60, -14]])
    const side = at && at[0] < 0 ? -1 : 1
    const dig = async () => {
      for (let i = 0; i < 2; i++) {
        await a.move(a.body, [{ rotate: '0deg' }, { rotate: `${-side * 12}deg`, offset: 0.4 }, { rotate: `${side * 17}deg`, offset: 0.75 }, { rotate: '0deg' }], 330)
        if (at) void a.move(a.put(at, 32, 32, DIRT), [{ translate: '0 0', opacity: 1 }, { translate: `${side * 10}px -22px`, opacity: 0 }], 360, 'ease-out').catch(() => {})
      }
    }
    a.pose('charge')
    await dig()
    const rock = at && a.put(at, 30, 30, STONE)
    a.pose('bored')
    await a.wait(700)
    rock?.remove()
    a.pose('charge')
    await dig()
    a.pose(gem ? 'own' : 'oops')
    if (at && gem) {
      const shine = a.put(at, 44, 44, GLINT)
      void a.move(shine, [{ scale: '0', rotate: '-60deg' }, { scale: '1.2', rotate: '0deg' }], 300).catch(() => {})
      const letters = Array.from(gem)
      letters.forEach((c, i) => void a.move(a.put([at[0] + (i - (letters.length - 1) / 2) * 30, at[1] - 4], 32, 32, glyph(c, 'cast-glyph r8-gem')), [{ translate: '0 14px', scale: '0.3' }, { translate: '0 -12px', scale: '1.15', offset: 0.7 }, { translate: '0 -8px', scale: '1' }], 480).catch(() => {}))
    }
    a.say(word ? `Có hàng thật: ${word}. Hai chữ bạn học rồi đó!` : gem ? `Tưởng đá, hoá ra chữ ${gem}. Hàng quen, cất kỹ.` : 'Chưa có chữ để đào. Tui đào trúng toàn đá.')
    await a.wait(1700)
  },
  // Bộ Xương dusts off a character and there is the picture it used to be.
  78: async (a) => {
    const own = [a.know.char, ...a.know.chars].find((c): c is string => !!c && c in OLD)
    const all = Object.keys(OLD)
    const c = own ?? all[Math.floor(Math.random() * all.length)]
    const [drawn, what] = OLD[c]
    const at = a.room(58, 64, [[-74, 12], [74, 12], ...BESIDE, ...LOW])
    a.pose('think')
    const slab = at && a.put(at, 56, 56, SLAB)
    const now = at && a.put(at, 42, 42, glyph(c, 'cast-glyph r8-slab'))
    if (slab) await a.move(slab, [{ scale: '0.4', opacity: 0 }, { scale: '1', opacity: 1 }], 240)
    await a.wait(500)
    a.pose('charge')
    if (at) {
      const broom = a.put([at[0], at[1] - 8], 40, 40, BROOM)
      for (let i = 0; i < 2; i++) {
        void a.move(a.put(at, 40, 40, PUFF), [{ scale: '0.4', opacity: 0.9 }, { scale: '1.4', translate: `${i ? 14 : -14}px -12px`, opacity: 0 }], 520, 'ease-out').catch(() => {})
        await a.move(broom, [{ translate: '-16px 0', rotate: '-30deg' }, { translate: '16px 6px', rotate: '30deg' }, { translate: '-16px 10px', rotate: '-30deg' }], 460)
      }
      broom.remove()
      now?.remove()
      void a.move(a.put(at, 42, 42, `<path class="r8-oracle" d="${drawn}"/>`), [{ scale: '0.7', opacity: 0 }, { scale: '1', opacity: 1 }], 400).catch(() => {})
    }
    a.pose('own')
    a.say(`${c}: xưa vẽ ${what}. Cốt tôi còn nhớ.`)
    await a.wait(2300)
  },
}
