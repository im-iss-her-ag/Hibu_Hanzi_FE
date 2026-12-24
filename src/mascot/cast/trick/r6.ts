// Vực Xưởng Truyện: the one trick each can do (kit.ts, ../tricks.ts).
import { FRONT, glyph, HOME, LOW, px, STAR, type Spot, type Trick } from './kit'

const POT = '<path class="cast-ink" d="M10 14h20l3 6c2 3 3 6 3 9 0 6-4 9-9 9H16c-5 0-9-3-9-9 0-3 1-6 3-9Z"/><rect class="rig-red" x="9" y="8" width="22" height="8" rx="3"/><path class="cast-streak" d="M13 24q-2 5 1 8"/>'
const SPEED = '<path class="r6-speed" d="M2 12l8 3M1 21h9M3 30l8-3M38 12l-8 3M39 21h-9M37 30l-8-3M11 3l4 7M29 3l-4 7"/>'
const NOTE = '<path class="cast-paper" d="M5 7h25l6 6v21H5Z"/><path class="rig-red-line" d="M30 7v6h6"/>'
const HOOP = '<rect class="cast-paper" x="8" y="3" width="24" height="17" rx="2"/><rect class="rig-red-line" x="15" y="9" width="10" height="8"/><g class="net" style="transform-origin:20px 21px"><path class="r6-net" d="m11 21 4 14h10l4-14M14 21l8 14M20 21l-6 12M20 21l6 12M26 21l-8 14"/></g><ellipse class="r6-hoop" cx="20" cy="21" rx="11" ry="3"/>'
const RIBBON = '<path class="r6-ribbon" d="M20 39C2 37 3 27 20 27s18 6 0 6S2 24 8 19s32-3 24 3-30-2-22-10 26-4 18 1-16-4-8-11"/>'
/** Costumes it has unlocked in its own imagination: [drawing, where on him]. */
const OUTFITS: readonly (readonly [string, Spot])[] = [
  ['<path class="rig-gold" d="M7 31 4 10l10 8 6-13 6 13 10-8-3 21Z"/><circle class="rig-red" cx="20" cy="25" r="3"/>', [0, -46]],
  ['<path class="rig-red" d="M20 20 4 11v18ZM20 20l16-9v18Z"/><circle class="r6-knotty" cx="20" cy="20" r="5"/>', [0, 30]],
  ['<path class="r6-shades" d="M2 14h16v8a8 8 0 0 1-16 0ZM22 14h16v8a8 8 0 0 1-16 0ZM18 16h4"/>', [0, -1]],
]
const BOSS = '<rect class="cast-paper" x="5" y="10" width="30" height="28" rx="4"/>' + [0, 1, 2, 3, 4].map((i) => `<rect class="r6-hp" x="${3 + i * 7}" y="1" width="6" height="6" rx="1"/>`).join('')
const SPOT = '<path class="r6-beam" d="M15 0h10l13 38H2Z"/>'
/** Where the one glowstick in the house may be held up. */
const FAN: readonly Spot[] = [[-66, 40], [66, 40], [-40, 62], [40, 62]]
const STICK = '<path class="r6-glowstick" d="M20 32V6"/><path class="r6-grip" d="M20 38v-6"/>'

export const TRICKS: Record<number, Trick> = {
  // Three times louder each time, the air streaming round him.
  51: async (a) => {
    const lines = a.room(128, 100, [[0, 0]]) ? a.put([0, -2], 132, 132, SPEED) : null
    if (lines) void a.move(lines, [{ opacity: 0 }, { opacity: 0 }], 1).catch(() => {})
    for (const [i, big] of [1.08, 1.18, 1.3].entries()) {
      a.pose('charge')
      await a.move(a.body, [{ scale: '1 1' }, { scale: '1.1 0.86' }], 220)
      a.pose('own')
      if (i === 2) {
        const { hard, due } = a.know
        a.say(hard ? `Chữ ${hard}! Tái đấu! Chưa xong đâu!` : due ? `${due} thẻ à? Lên hết đây! Chưa xong đâu!` : 'Chưa xong đâu! Chạy thêm vòng nữa!')
      }
      if (lines) void a.move(lines, [{ opacity: 0, scale: '0.8' }, { opacity: 1, scale: `${big}` }, { opacity: 0, scale: `${big + 0.12}` }], 420).catch(() => {})
      await a.move(a.body, [{ scale: '1.1 0.86', translate: '0 0' }, { scale: `${big}`, translate: `0 ${-(big - 1) * 40 * a.k}px`, offset: 0.4 }, { scale: '1 1', translate: '0 0' }], i === 2 ? 900 : 420)
    }
    a.smoke([0, -30])
    a.pose('happy')
    await a.wait(500)
  },
  // A note goes over her shoulder. She does not look round, much.
  52: async (a) => {
    const at = a.room(44, 42, LOW) ?? ([0, 40] as const)
    const { next, hard, char } = a.know
    const word = next?.hanzi ?? hard ?? char
    a.pose('own')
    await a.wait(450)
    const note = a.put(at, 44, 44, NOTE + (word ? glyph(word, 'cast-glyph r6-note') : ''))
    await a.move(note, [{ translate: px([-at[0] * a.k, -at[1] * a.k]), rotate: '0deg', scale: '0.3' }, { translate: px([-at[0] * 0.4 * a.k, (-at[1] - 60) * a.k]), rotate: '200deg', scale: '1', offset: 0.55 }, { translate: '0 0', rotate: '352deg', scale: '1' }], 620, 'ease-in-out')
    a.say(next ? `Nhặt được đấy. Chữ ${next.hanzi}, ${next.days} ngày nữa là tới.` : word ? `Nhặt được chữ ${word}. Không phải của tôi.` : 'Rơi cái gì kìa. Không phải của tôi.')
    await a.wait(900)
    a.pose('shy')
    await a.wait(420)
    a.pose('own')
    await a.wait(700)
  },
  // He is the ball.
  53: async (a) => {
    const side = a.room(54, 56, [[-66, -38], [66, -38], [-60, -6], [60, -6], [0, -76]])
    const at = side ?? ([0, -14] as const)
    const hoop = a.put(at, 58, 58, HOOP)
    await a.move(hoop, [{ scale: '0.3', opacity: 0 }, { scale: '1', opacity: 1 }], 220)
    a.pose('own')
    await a.wait(600)
    await a.move(a.body, [{ translate: '0 0', scale: '1 1' }, { translate: '0 8px', scale: '1.12 0.8' }], 240)
    a.pose('charge')
    const rim: Spot = [at[0] * a.k, at[1] * a.k]
    const over: Spot = [rim[0], rim[1] - 24 * a.k]
    await a.move(a.body, [{ translate: '0 8px', scale: '1.12 0.8', rotate: '0deg' }, { translate: px([rim[0] * 0.5, rim[1] - 40 * a.k]), scale: '0.4', rotate: '360deg', offset: 0.55 }, { translate: px(over), scale: '0.36', rotate: '620deg' }], 620, 'ease-out')
    await a.move(a.body, [{ translate: px(over), scale: '0.36', rotate: '620deg' }, { translate: px([rim[0], rim[1] + 22 * a.k]), scale: '0.32', rotate: '720deg' }], 300, 'ease-in')
    void a.move(hoop.querySelector('.net')!, [{ scale: '1 1' }, { scale: '0.7 1.4' }, { scale: '1.15 0.85' }, { scale: '1 1' }], 420).catch(() => {})
    a.pose('cheer')
    await a.move(a.body, [{ translate: px([rim[0], rim[1] + 22 * a.k]), scale: '0.32', rotate: '720deg' }, { translate: '0 0', scale: '1', rotate: '720deg' }], 420, 'ease-in')
    // It was standing where he sits.
    if (!side) void a.move(hoop, [{ opacity: 1 }, { opacity: 0 }], 200).catch(() => {})
    a.say(a.know.learned ? `Vào! Đội mình ${a.know.learned} điểm rồi, đồng đội.` : 'Vào! Mở tỉ số rồi, đồng đội.')
    await a.wait(1000)
  },
  // Mèo pushes a small thing off the edge, looks at you, pushes again.
  54: async (a) => {
    const at = a.room(56, 36, [[58, 30], [-58, 30], [-46, 34], [46, 34]])
    const side = at && at[0] < 0 ? -1 : 1
    const pot = at && a.put([at[0] - side * 6, at[1]], 36, 40, POT)
    if (pot) await a.move(pot, [{ scale: '0.4', opacity: 0 }, { scale: '1', opacity: 1 }], 220)
    const push = async (from: number, to: number) => {
      const lean = a.move(a.body, [{ translate: '0 0', rotate: '0deg' }, { translate: `${side * 9 * a.k}px 0`, rotate: `${side * 11}deg`, offset: 0.45 }, { translate: '0 0', rotate: '0deg' }], 460)
      await a.wait(200)
      if (pot) await a.move(pot, [{ translate: `${side * from}px 0` }, { translate: `${side * to}px 0` }], 150, 'ease-out')
      await lean
    }
    await push(0, 8)
    a.pose('own')
    await a.wait(900)
    a.pose('idle')
    await push(8, 16)
    if (pot) await a.move(pot, [{ translate: `${side * 16}px 0`, rotate: '0deg', opacity: 1 }, { translate: `${side * 24}px 6px`, rotate: `${side * 40}deg`, opacity: 1, offset: 0.3 }, { translate: `${side * 30}px 46px`, rotate: `${side * 150}deg`, opacity: 0 }], 520, 'ease-in')
    a.pose('own')
    await a.wait(700)
  },
  // Ink winds round her, and there stands the new form. The new form does not stay on.
  55: async (a) => {
    a.pose('wave')
    const ribbon = a.room(96, 100, [[0, 0]]) ? a.put([0, 0], 112, 112, RIBBON) : null
    if (ribbon) void a.move(ribbon, [{ opacity: 0, scale: '1.2 0.2', translate: '0 40px' }, { opacity: 1, scale: '1', translate: '0 0', offset: 0.5 }, { opacity: 0, scale: '0.8 1.2', translate: '0 -34px' }], 1000).catch(() => {})
    await a.move(a.body, [{ scale: '1 1' }, { scale: '0.2 1.1', offset: 0.25 }, { scale: '-1 1', offset: 0.5 }, { scale: '0.2 1.1', offset: 0.75 }, { scale: '1 1' }], 760)
    a.smoke([0, 0])
    a.pose('own')
    const [drawing, where] = OUTFITS[Math.floor(Math.random() * OUTFITS.length)]
    const worn = a.put(where, 46, 46, drawing)
    await a.move(worn, [{ scale: '2', opacity: 0 }, { scale: '1', opacity: 1 }], 180)
    const spark = a.put(a.room(24, 24, [[50, -36], [-50, -36]]) ?? [34, -36], 24, 24, STAR)
    void a.move(spark, [{ scale: '0', rotate: '0deg' }, { scale: '1.2', rotate: '120deg', offset: 0.5 }, { scale: '0', rotate: '240deg' }], 900).catch(() => {})
    const { learned } = a.know
    a.say(learned ? `Mực ơi, hoá hình! Dạng ${learned} chữ!` : 'Mực ơi, hoá hình! Dạng khởi động!')
    await a.wait(1200)
    a.pose('oops')
    await a.move(worn, [{ translate: '0 0', rotate: '0deg', opacity: 1 }, { translate: '10px 6px', rotate: '30deg', opacity: 1, offset: 0.3 }, { translate: '20px 46px', rotate: '120deg', opacity: 0 }], 560, 'ease-in')
    a.pose('shy')
    await a.wait(500)
  },
  // The character that keeps getting away turns up with a health bar.
  56: async (a) => {
    const boss = a.know.hard ?? a.know.char
    const at = a.room(52, 58, [[-76, 6], [76, 6], [-64, -46], [64, -46], [0, -82]]) ?? FRONT
    const card = a.put(at, 54, 54, BOSS + glyph(boss ?? '？', 'cast-glyph r6-boss'))
    const bars = [...card.querySelectorAll('.r6-hp')].reverse()
    await a.move(card, [{ translate: '0 -20px', scale: '1.3', opacity: 0 }, { translate: '0 0', scale: '1', opacity: 1 }], 300, 'ease-in')
    a.pose('own')
    await a.wait(300)
    // All but the last when it really is one that escapes: that one is the learner's.
    for (const bar of bars.slice(0, a.know.hard ? 4 : 5)) {
      void a.move(card, [{ translate: '0 0' }, { translate: '-4px 1px' }, { translate: '4px -1px' }, { translate: '0 0' }], 180).catch(() => {})
      await a.move(a.body, [{ translate: '0 0' }, { translate: '0 3px' }, { translate: '0 -2px' }, { translate: '0 0' }], 200)
      await a.move(bar, [{ opacity: 1 }, { opacity: 0.15 }], 60)
    }
    a.pose(a.know.hard ? 'think' : 'cheer')
    a.say(a.know.hard ? `Trùm ${a.know.hard}: còn một vạch. Đòn cuối của chiến hữu.` : boss ? `Hạ trùm ${boss}. Phần thưởng: một cái gật.` : 'Trùm: chưa xuất hiện. Phần thưởng: ngồi chơi.')
    await a.wait(1500)
  },
  // The seat is a stage, the lights come up, and somewhere out there is one fan.
  57: async (a) => {
    const beam = a.room(96, 110, [[0, -8]]) ? a.put([0, -10], 128, 128, SPOT) : null
    if (beam) await a.move(beam, [{ opacity: 0 }, { opacity: 1 }], 260)
    a.pose('wave')
    // The audience: one glowstick.
    const at = a.room(28, 44, FAN)
    const sway = at && a.move(a.put(at, 46, 46, STICK), [-28, 28, -28, 28, -28, 22, 0].map((deg) => ({ rotate: `${deg}deg`, transformOrigin: '50% 90%' })), 2600).catch(() => {})
    await a.wait(500)
    a.pose('own')
    await a.move(a.body, [{ translate: '0 0', scale: '1 1' }, { translate: '0 5px', scale: '1.08 0.88', offset: 0.35 }, { translate: '0 5px', scale: '1.08 0.88', offset: 0.65 }, { translate: '0 0', scale: '1 1' }], 900)
    const { days } = a.know
    a.say(days > 1 ? `Đêm diễn thứ ${days} của chúng mình. Cảm ơn!` : 'Xin chào, và cảm ơn vì đã đến!')
    a.pose('happy')
    await sway
    a.pose('shy')
    await a.wait(300)
  },
  // Hides as the one dot that makes 大 into 太. Then sneezes.
  58: async (a) => {
    const at = a.room(72, 72, [[-84, -8], [84, -8], [0, -84], [-70, -50], [70, -50]]) ?? HOME
    const big = a.put(at, 76, 76, glyph('大'))
    await a.move(big, [{ scale: '0.3', opacity: 0 }, { scale: '1', opacity: 1 }], 260)
    await a.wait(200)
    a.pose('own')
    await a.wait(300)
    const dot = px([at[0] * a.k, (at[1] + 11) * a.k])
    await a.move(a.body, [{ translate: '0 0', scale: '1' }, { translate: px([at[0] * 0.5 * a.k, (at[1] - 24) * a.k]), scale: '0.5', offset: 0.55 }, { translate: dot, scale: '0.2' }], 560, 'ease-in-out')
    a.say('大 thêm một chấm là 太. Chủ thượng đừng kể ai.')
    await a.wait(1200)
    // Achoo.
    a.pose('charge')
    await a.move(a.body, [{ translate: dot, scale: '0.2' }, { translate: dot, scale: '0.34' }], 360)
    a.pose('scared')
    a.smoke([at[0] * a.k, (at[1] + 11) * a.k])
    if (at === HOME) void a.move(big, [{ opacity: 1 }, { opacity: 0 }], 260).catch(() => {})
    await a.move(a.body, [{ translate: dot, scale: '0.34' }, { translate: '0 0', scale: '1' }], 340, 'ease-out')
    a.pose('shy')
    await a.wait(500)
  },
}
