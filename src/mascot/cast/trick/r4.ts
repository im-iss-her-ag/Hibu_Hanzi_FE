// Vực Tiên Môn: the one trick each can do (kit.ts, ../tricks.ts).
import type { SoulMood } from '../../soul/rig'
import { BUBBLE, HOME, px, type Spot, type Trick } from './kit'

const SCARF = '<path class="cast-violet" d="M4 16c10-8 20 6 32 0l-3 12c-12 8-20-6-31 1l5-7Z"/>'

const token = (hanzi: string) => `<circle class="cast-paper" cx="20" cy="20" r="17"/><text class="r4-glyph" x="20" y="21">${hanzi}</text>`
const MOTE = '<circle class="r4-mote" cx="20" cy="20" r="9"/>'
const BANG = '<path class="r4-bang" d="m20 0 5 10 12-5-4 12 10 5-11 4 3 12-10-6-6 9-3-11-13 2 8-9-8-9 12 1Z"/><text class="r4-bup" x="20" y="24">BỤP</text>'
const BOLT = '<path class="r4-strike" d="M26 0 10 21h9l-8 19 21-25h-9l9-15Z"/>'
const TREE = '<path class="r4-trunk" d="M20 39V22"/><path class="r4-leafball" d="M8 24q-9-9 2-13 1-11 11-9 10-4 12 7 9 5 1 13-6-2-9 2-5-4-9 1-4-3-8-1Z"/>'
const SINGED = TREE.replace('r4-leafball', 'r4-charred') + '<path class="r4-bandage" d="m15 29 11 6"/>'

/** Pairs that really do make a character, and a few that never will. */
const BREWS = [['女', '子', '好'], ['日', '月', '明'], ['人', '木', '休'], ['手', '目', '看'], ['田', '力', '男'], ['小', '大', '尖'], ['木', '木', '林']] as const
const DUDS = [['火', '水'], ['口', '山'], ['月', '火'], ['大', '水']] as const

export const TRICKS: Record<number, Trick> = {
  // Three seconds of gathering qi. What comes out is one bubble.
  31: async (a) => {
    const at = a.room(34, 34, [[44, -26], [-44, -26], [40, -48], [-40, -48]])
    a.pose('own')
    const motes = ([[-52, -20], [52, -20], [-48, 26], [48, 26], [0, -64]] as const).filter((s) => a.room(14, 14, [s]))
    motes.forEach((s, i) => {
      const m = a.put(s, 16, 16, MOTE)
      void a.move(m, [{ translate: '0 0', opacity: 0 }, { opacity: 1, offset: 0.3 }, { translate: px([-s[0] * a.k * 0.8, -s[1] * a.k * 0.8]), opacity: 0 }], 900 + i * 180, 'ease-in').catch(() => {})
    })
    await a.move(a.body, [{ scale: '1 1' }, { scale: '1.22 1.14' }], 1100, 'ease-in')
    a.pose('charge')
    await a.wait(300)
    a.pose('bubble')
    await a.move(a.body, [{ scale: '1.22 1.14' }, { scale: '0.9 0.88', offset: 0.6 }, { scale: '1 1' }], 360, 'ease-out')
    if (at) {
      const b = a.put(at, 40, 40, BUBBLE)
      await a.move(b, [{ translate: px([-at[0] * 0.5 * a.k, -at[1] * 0.3 * a.k]), scale: '0.2' }, { translate: '0 0', scale: '1' }], 620, 'ease-out')
      await a.move(b, [{ translate: '0 0' }, { translate: '0 -9px' }], 420)
      await a.move(b, [{ translate: '0 -9px', scale: '1', opacity: 1 }, { translate: '0 -9px', scale: '1.7', opacity: 0 }], 130)
    }
    a.pose('proud')
    a.say('Đột phá rồi! …Tầng một, như cũ ạ.')
    await a.wait(900)
  },
  // Vô Ảnh is gone, and is over there; now and then without the scarf.
  32: async (a) => {
    const at = a.room(70, 78, [[-60, 2], [60, 2], [-40, -52], [40, -52], [-30, 10], [30, 10]])
    const jump = async (from: Spot, to: Spot, mood: SoulMood) => {
      a.smoke(from)
      await a.move(a.body, [{ opacity: 1, scale: '1', translate: px(from) }, { opacity: 0, scale: '0.6 1.15', translate: px(from) }], 130)
      await a.wait(110)
      a.pose(mood)
      a.smoke(to)
      await a.move(a.body, [{ opacity: 0, scale: '1.2 0.8', translate: px(to) }, { opacity: 1, scale: '1', translate: px(to) }], 150)
    }
    const to: Spot = at ? [at[0] * a.k, at[1] * a.k] : HOME
    await jump(HOME, to, 'own')
    await a.wait(850)
    if (!at || Math.random() > 0.5) return jump(to, HOME, 'idle')
    // Left behind.
    const scarf = a.put([at[0], at[1] + 26], 64, 64, SCARF)
    a.seat.dataset.bare = ''
    await jump(to, HOME, 'idle')
    void a.move(scarf, [{ translate: '0 -10px', rotate: '-8deg' }, { translate: '0 8px', rotate: '10deg' }], 700, 'ease-out').catch(() => {})
    await a.wait(520)
    a.pose('oops')
    await a.wait(450)
    await jump(HOME, to, 'oops')
    scarf.remove()
    delete a.seat.dataset.bare
    await a.wait(220)
    await jump(to, HOME, 'idle')
  },
  // Đạo Trưởng drifts off without noticing.
  33: async (a) => {
    const at = a.room(70, 80, [[-46, -38], [46, -38], [0, -52], [-52, 0], [52, 0], [-30, -8], [30, -8]])
    const far = px(at ? [at[0] * a.k, at[1] * a.k] : [0, -10])
    a.pose('own')
    await a.move(a.body, [{ translate: '0 0', rotate: '0deg' }, { translate: far, rotate: `${at && at[0] > 0 ? 12 : -12}deg` }], 2100, 'cubic-bezier(.45,0,.75,.6)')
    a.pose('scared')
    await a.wait(360)
    a.pose('zoom')
    await a.move(a.body, [{ translate: far }, { translate: '0 3px', scale: '1.1 0.88', offset: 0.75 }, { translate: '0 0', scale: '1 1' }], 380, 'ease-in')
    a.pose('shy')
    await a.wait(600)
  },
  // Two parts into the furnace: a character, or a bang.
  34: async (a) => {
    const dud = Math.random() < 0.4
    const i = Math.floor(Math.random() * (dud ? DUDS.length : BREWS.length))
    const [x, y] = dud ? DUDS[i] : BREWS[i]
    const at = a.room(32, 32, [[52, -18], [-52, -18], [56, 14], [-56, 14]])
    const toss = async (part: string, side: number) => {
      const from: Spot = [side * Math.abs(at?.[0] ?? 0), at?.[1] ?? 0]
      if (!at || !a.room(30, 30, [from])) return a.wait(300)
      const piece = a.put(from, 30, 30, token(part))
      await a.move(piece, [{ translate: '0 0', scale: '0.5', rotate: '0deg' }, { translate: px([-from[0] * 0.5 * a.k, (-86 - from[1]) * a.k]), scale: '1', rotate: `${side * -120}deg`, offset: 0.6 }, { translate: px([-from[0] * a.k, (-48 - from[1]) * a.k]), scale: '0.25', rotate: `${side * -300}deg` }], 480, 'ease-in')
      piece.remove()
    }
    a.pose('think')
    await toss(x, 1)
    await toss(y, -1)
    await a.move(a.body, [{ translate: '0 0' }, { translate: '-2px 0' }, { translate: '2px 0' }, { translate: '-3px 0' }, { translate: '3px 0' }, { translate: '0 0' }], 420)
    const out = a.room(40, 40, [[50, -40], [-50, -40], [0, -84]])
    const result = out && a.put(out, 46, 46, dud ? BANG : token(BREWS[i][2]))
    if (result && out) await a.move(result, [{ translate: px([-out[0] * a.k, (-48 - out[1]) * a.k]), scale: '0.2' }, { translate: '0 0', scale: '1.2', offset: 0.75 }, { translate: '0 0', scale: '1' }], 340, 'ease-out')
    a.pose(dud ? 'own' : 'cheer')
    // The lid flies up: on a phone he ducks, or it would land on his own words.
    if (dud && !out) void a.move(a.body, [{ translate: '0 0', scale: '1' }, { translate: '0 7px', scale: '0.84' }], 160, 'ease-out').catch(() => {})
    a.say(dud ? `BỤP. ${x} với ${y} không thành đan đâu, khách quan.` : `Thượng phẩm! ${x} luyện với ${y} ra ${BREWS[i][2]}.`)
    await a.wait(1700)
  },
  // A stick leaps out: the very character that comes back next, and the day.
  35: async (a) => {
    const next = a.know.next
    a.pose('own')
    for (let i = 0; i < 2; i++) await a.move(a.body, [{ translate: '0 0', rotate: '0deg' }, { translate: '0 -3px', rotate: '-7deg' }, { translate: '0 1px', rotate: '7deg' }, { translate: '0 0', rotate: '0deg' }], 300)
    const at = a.room(34, 60, [[74, -8], [-74, -8], [62, -34], [-62, -34]])
    const side = at && at[0] < 0 ? -1 : 1
    const stick = at && a.put(at, 52, 66, `<rect class="r4-slip" x="10" y="-4" width="20" height="46" rx="7"/><path class="r4-stick-tip" d="M20 1v3"/>${next ? `<text class="r4-glyph r4-small" x="20" y="20">${next.hanzi}</text><text class="r4-days" x="20" y="36">${next.days} ngày</text>` : '<text class="r4-glyph r4-small" x="20" y="22">？</text>'}`)
    if (stick) await a.move(stick, [{ translate: `${-side * 30}px 10px`, rotate: `${-side * 70}deg`, scale: '0.3', opacity: 0 }, { translate: `0 -22px`, rotate: `${side * 200}deg`, scale: '1', opacity: 1, offset: 0.65 }, { translate: '0 0', rotate: `${side * 360}deg`, scale: '1', opacity: 1 }], 620, 'ease-out')
    a.pose('proud')
    a.say(next ? `Quẻ báo: ${next.days} ngày nữa «${next.hanzi}» quay lại.` : 'Quẻ trắng. Thầy đoán: chưa chữ nào hẹn ngày về.')
    await a.wait(1800)
  },
  // Deep in seclusion; a leaf, a spider; one eye opens, five hundred years later.
  36: async (a) => {
    a.pose('sleep')
    const at = a.room(34, 56, [[58, 6], [-58, 6], [52, -28], [-52, -28]])
    const sprout = at && a.put(at, 46, 56, '<path class="r4-stalk" d="M20 40V14"/><path class="r4-leaf" d="M20 16q-2-12-16-10 2 13 16 10ZM20 14q2-13 16-11-2 13-16 11Z"/>')
    if (sprout) {
      sprout.style.transformOrigin = '50% 100%'
      await a.move(sprout, [{ scale: '0.1' }, { scale: '0.45', offset: 0.4 }, { scale: '0.5', offset: 0.55 }, { scale: '1' }], 1200)
    } else await a.wait(900)
    a.pose('own')
    await a.move(a.body, [{ translate: '0 0' }, { translate: '0 -5px', offset: 0.5 }, { translate: '0 0' }], 260)
    await a.wait(350)
    a.say(a.know.learned > 0 ? `Mới chợp mắt mà tiểu bối đã ${a.know.learned} chữ rồi ư…` : 'Mới đó mà đã về… nhanh thế.')
    await a.wait(1700)
    if (sprout) await a.move(sprout, [{ scale: '1', opacity: 1 }, { scale: '0.1', opacity: 0 }], 260, 'ease-in')
  },
  // Brush in mouth, the last character written onto yellow paper from the top down, and stuck on for keeps.
  37: async (a) => {
    const char = a.know.char ?? '一'
    a.pose('own')
    const at = a.room(36, 56, [[60, -6], [-60, -6], [54, -36], [-54, -36]])
    if (at) {
      const paper = a.put(at, 52, 56, '<path class="r4-paper" d="M8 -2h24v44H8Z"/>')
      await a.move(paper, [{ translate: '0 -8px', opacity: 0 }, { translate: '0 0', opacity: 1 }], 200)
      const ink = a.put(at, 52, 56, `<text class="r4-glyph" x="20" y="20">${char}</text>`)
      for (const [from, to] of [[100, 66], [66, 45], [45, 0]]) {
        await a.move(ink, [{ clipPath: `inset(0 0 ${from}% 0)` }, { clipPath: `inset(0 0 ${to}% 0)` }], 210, 'linear')
        await a.move(a.body, [{ rotate: '0deg' }, { rotate: '3deg' }, { rotate: '0deg' }], 130)
      }
      await a.wait(250)
      a.pose('charge')
      // Up, round, and slap onto the brow beside the old one.
      const to = px([(16 - at[0]) * a.k, (-24 - at[1]) * a.k])
      const fly = [{ translate: '0 0', rotate: '0deg', scale: '1' }, { translate: px([-at[0] * 0.4 * a.k, (-78 - at[1]) * a.k]), rotate: `${at[0] > 0 ? -200 : 200}deg`, scale: '0.9', offset: 0.6 }, { translate: to, rotate: `${at[0] > 0 ? -348 : 372}deg`, scale: '0.62' }]
      await Promise.all([a.move(paper, fly, 520, 'ease-in'), a.move(ink, fly, 520, 'ease-in')])
    }
    a.pose('proud')
    a.say(a.know.char ? `Bùa «${char}»: chữ vừa học, dán cho khỏi bay.` : 'Bùa «一»: một nét ngang, trái sang phải.')
    await a.wait(1500)
  },
  // Three bolts. The third goes into the tree next door, which gets an apology.
  38: async (a) => {
    const beside = a.room(42, 46, [[58, 22], [-58, 22], [62, -2], [-62, -2]])
    const tree = beside && a.put(beside, 42, 46, TREE)
    const strike = async (spot: Spot) => {
      if (!a.room(34, 44, [spot])) return a.wait(200)
      const bolt = a.put(spot, 42, 44, BOLT)
      await a.move(bolt, [{ translate: '0 -26px', opacity: 0 }, { translate: '0 0', opacity: 1, offset: 0.35 }, { opacity: 0.2, offset: 0.6 }, { opacity: 1, offset: 0.75 }, { translate: '0 4px', opacity: 0 }], 320, 'ease-in')
      bolt.remove()
    }
    const jolt = () => a.move(a.body, [{ translate: '0 0', scale: '1 1' }, { translate: '0 3px', scale: '1.14 0.84' }, { translate: '0 -4px', scale: '0.94 1.08' }, { translate: '0 0', scale: '1 1' }], 300)
    a.pose('think')
    await a.wait(300)
    for (const spot of [[-8, -62], [12, -64]] as const) {
      await strike(spot)
      a.pose('own')
      await jolt()
    }
    a.pose('scared')
    if (beside) {
      await strike([beside[0], beside[1] - 34])
      tree?.remove()
      const scar = a.put(beside, 42, 46, SINGED)
      a.smoke([beside[0] * a.k, (beside[1] - 12) * a.k])
      a.pose('shy')
      await a.move(a.body, [{ rotate: '0deg' }, { rotate: `${beside[0] > 0 ? 16 : -16}deg`, offset: 0.4 }, { rotate: `${beside[0] > 0 ? 16 : -16}deg`, offset: 0.7 }, { rotate: '0deg' }], 700)
      a.say('Đỡ được hai đạo. …Xin lỗi cái cây nhé.')
      await a.wait(900)
      scar.remove()
    } else {
      a.say('Ba đạo lôi, vẫn đứng. Xin lỗi cái ghế đã cháy.')
      await a.wait(1400)
    }
    a.pose('proud')
    await a.wait(300)
  },
}
