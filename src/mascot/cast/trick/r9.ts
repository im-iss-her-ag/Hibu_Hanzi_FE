// Vực Trời: the one trick each can do (kit.ts, ../tricks.ts). Their drawings are styled in ../look/r9.css.
import { BESIDE, FRONT, HOME, px, type Act, type Spot, type Trick } from './kit'

/** Half of the night, drawn like a stage curtain: folds, two stars, gathered at the hem. */
const CURTAIN = '<path class="r9-night" d="M2 0h36c-3 12 1 24-1 40-6-4-9 3-17 0-6 3-11-2-16 0C6 26 1 14 2 0Z"/><path class="r9-fold" d="M13 2q-3 18 1 35M27 2q4 18-1 35"/><path class="cast-star" d="m20 8 1.500 3 3.500.5-2.500 2.500.5 3.500-3-1.800-3 1.800.5-3.500-2.500-2.500 3.500-.5Z"/>'
const DROP = '<path class="r9-drip" d="M20 6c8 12 10 16 10 21a10 10 0 0 1-20 0c0-5 2-9 10-21Z"/>'
const RAINBOW = '<g class="r9-bow"><path stroke="var(--son-1)" d="M3 32a17 17 0 0 1 34 0"/><path stroke="var(--rig-gold)" d="M8 32a12 12 0 0 1 24 0"/><path stroke="var(--tone-1)" d="M13 32a7 7 0 0 1 14 0"/></g>'
const BOLT = '<path class="r9-bolt" d="M24 2 9 23h10l-5 15 18-22H22l8-14Z"/>'
const CLOUD = '<path class="r9-puff" d="M9 31c-9-1-9-13 1-13 0-10 14-13 18-4 9-3 14 8 7 12 0 4-3 5-7 5Z"/>'
const RABBIT = '<path class="r9-puff" d="M11 34c-8-1-8-11 0-13 1-4 4-6 7-6-4-8-5-14-1-14s6 6 7 13c1-7 5-12 8-10s0 9-4 12c6 2 9 8 7 12 4 3 1 7-4 6Z"/><circle class="cast-dot" cx="17" cy="24" r="1.600"/><circle class="cast-dot" cx="27" cy="24" r="1.600"/>'
const TEAPOT = '<path class="r9-puff" d="M12 34c-6-3-7-9-5-13l-5-8 6-1 6 6c2-2 4-3 6-3-2-5 8-5 6 0 4 0 7 2 8 4 8-4 10 9 0 10-1 2-2 4-4 5Z"/>'
const ENVELOPE = '<path class="cast-paper" d="M3 10h34v24H3Z"/><path class="cast-print" d="m3 10 17 14 17-14"/><circle class="rig-red" cx="20" cy="24" r="4"/>'
const letter = (hanzi: string) => `<path class="r9-old" d="M3 18h34v20H3Z"/><path class="cast-paper" d="M8 2h24v26H8Z"/><text class="r9-ink-glyph" x="20" y="15">${hanzi}</text><path class="r9-old" d="m3 18 17 12 17-12v20H3Z"/>`
const FROST = '<path class="r9-frost" d="M7 22C1 14 9 5 16 8c5-8 18-6 19 3 8 4 6 17-2 19-2 8-13 10-18 5-9 2-14-6-8-13Z"/>'
const RAIN = '<path class="r9-rain-mark" d="M10 8 6 20M24 4l-4 12M34 16l-4 12"/>'

const quietly = (work: Promise<unknown>) => void work.catch(() => {})
const jiggle = (a: Act, ms = 300) => a.move(a.body, [{ translate: '0 0' }, { translate: '-3px 0' }, { translate: '3px 0' }, { translate: '-2px 0' }, { translate: '0 0' }], ms)

export const TRICKS: Record<number, Trick> = {
  // Mặt Trời: night hangs in front of him; up he comes and flings it open.
  81: async (a) => {
    a.pose('sleep')
    const open = a.room(34, 90, [[-58, 0]]) && a.room(34, 90, [[58, 0]])
    const curtains = [-21, 21].map((x) => a.put([x, 4], 44, 100, CURTAIN))
    curtains.forEach((c) => quietly(a.move(c, [{ translate: `0 -40px`, opacity: 0 }, { translate: '0 0', opacity: 1 }], 380, 'ease-out')))
    await a.wait(900)
    await a.move(a.body, [{ translate: '0 0', scale: '1 1' }, { translate: '0 8px', scale: '1.12 0.86' }], 260)
    a.pose('own')
    curtains.forEach((c, i) => quietly(a.move(c, [{ translate: '0 0', scale: '1 1', opacity: 1 }, { translate: `${(i ? 1 : -1) * (open ? 40 : 16) * a.k}px 0`, scale: '0.35 1', opacity: 1, offset: 0.7 }, { translate: `${(i ? 1 : -1) * (open ? 40 : 16) * a.k}px -10px`, scale: '0.3 1', opacity: 0 }], 620, 'cubic-bezier(.3,0,.2,1)')))
    await a.move(a.body, [{ translate: '0 8px', scale: '1.12 0.86' }, { translate: '0 -10px', scale: '0.94 1.1', offset: 0.5 }, { translate: '0 0', scale: '1 1' }], 460, 'ease-out')
    const { due } = a.know
    a.say(due ? `Thông báo: ${due} thẻ đã tới giờ dậy. Dậy! Dậy!` : 'Thông báo: trời sáng rồi. Xin nhắc lại: sáng rồi!')
    await jiggle(a)
    await a.wait(900)
    a.pose('happy')
    await a.wait(350)
  },
  // Chị Nguyệt rocks the crescent and very nearly nods off.
  82: async (a) => {
    a.pose('sleepy')
    await a.move(a.body, [{ rotate: '0deg' }, { rotate: '-15deg', offset: 0.22 }, { rotate: '13deg', offset: 0.5 }, { rotate: '-9deg', offset: 0.74 }, { rotate: '0deg' }], 2300, 'ease-in-out')
    a.pose('own')
    await a.wait(1400)
  },
  // Bé Mưa cries the whole thing out, and then it clears.
  83: async (a) => {
    const { hard } = a.know
    a.pose('sad')
    await jiggle(a, 520)
    a.pose('own')
    const sides = [[-52, -6], [52, -6], [-60, 14], [60, 14]] as const
    const drops = sides.filter((s) => a.room(14, 36, [[s[0], s[1] + 12]])).map((s) => a.put(s, 14, 14, DROP))
    drops.forEach((d, i) => quietly((async () => {
      for (let n = 0; n < 3; n++) await a.move(d, [{ translate: '0 -8px', opacity: 0 }, { opacity: 1, offset: 0.25 }, { translate: `0 ${26 * a.k}px`, opacity: 0.2 }], 380 + i * 40, 'ease-in')
      d.remove()
    })()))
    await a.move(a.body, [{ scale: '1 1' }, { scale: '1.06 0.94' }, { scale: '0.97 1.03' }, { scale: '1.06 0.94' }, { scale: '1 1' }], 1200)
    await a.wait(320)
    a.pose('oops')
    await a.wait(360)
    const at = a.room(44, 34, BESIDE)
    if (at) quietly(a.move(a.put(at, 44, 44, RAINBOW), [{ scale: '0.2', opacity: 0 }, { scale: '1.08', opacity: 1, offset: 0.7 }, { scale: '1', opacity: 1 }], 420))
    a.pose('happy')
    a.say(hard ? `Hức… chữ ${hard} khó ghê, mưa khóc hộ rồi đó.` : 'Khóc xong rồi… hức… trời quang cho bạn rồi.')
    await a.wait(1100)
  },
  // Tia Chớp has been there and back before the eye has moved.
  84: async (a) => {
    const at = a.room(72, 84, [[-60, -4], [60, -4], [-50, -30], [50, -30], [-28, 0], [28, 0]])
    const [x, y]: Spot = at ? [at[0] * a.k, at[1] * a.k] : [0, -8]
    a.pose('charge')
    await jiggle(a, 420)
    a.pose('zoom')
    const zig = (from: Spot, to: Spot): Keyframe[] => [0, 0.25, 0.5, 0.75, 1].map((t, i) => ({
      translate: px([from[0] + (to[0] - from[0]) * t + (i % 2 ? (i === 1 ? 14 : -14) : 0), from[1] + (to[1] - from[1]) * t + (i % 2 ? (i === 1 ? -12 : 12) : 0)]),
    }))
    const flash = (s: Spot) => quietly(a.move(a.put(s, 30, 36, BOLT), [{ opacity: 0, scale: '0.4' }, { opacity: 1, scale: '1.2', offset: 0.2 }, { opacity: 1, offset: 0.55 }, { opacity: 0, scale: '1' }], 520))
    if (at) flash([at[0] / 2, at[1] / 2])
    await a.move(a.body, zig(HOME, [x, y]), 170, 'linear')
    a.pose('own')
    await a.wait(620)
    a.pose('zoom')
    if (at) flash([at[0] / 2, at[1] / 2 - 8])
    await a.move(a.body, zig([x, y], HOME), 170, 'linear')
    a.pose('happy')
    const { char } = a.know
    a.say(char ? `Chạy một vòng chữ ${char} rồi về đây nè ấy thấy chưa` : 'Tớ đi một vòng trái đất rồi về đó ấy thấy chưa')
    await a.wait(1000)
  },
  // Mây Lười lets out a cloud, which idly becomes something.
  85: async (a) => {
    const at = a.room(52, 52, [[-62, -30], [62, -30], [0, -68]]) ?? FRONT
    const { char } = a.know
    const shapes = [
      { svg: RABBIT, line: 'Con thỏ đó nghen… mây đoán vậy.' },
      { svg: TEAPOT, line: 'Cái ấm lững lờ nè, rót hông ra trà đâu.' },
      ...(char ? [{ svg: `${CLOUD}<text class="r9-cloud-glyph" x="20" y="21">${char}</text>`, line: `Ngó nè: chữ ${char} trôi lơ lửng trên mây đó nghen.` }] : []),
    ]
    // The character, when there is one, half of the time: it is the one worth seeing.
    const { svg, line } = char && Math.random() < 0.5 ? shapes[2] : shapes[Math.floor(Math.random() * 2)]
    a.pose('yawn')
    await a.move(a.body, [{ scale: '1 1' }, { scale: '0.95 1.08', offset: 0.6 }, { scale: '1.08 0.92' }], 800)
    const cloud = a.put(at, 54, 54, CLOUD)
    const from = px([-at[0] * 0.7, -at[1] * 0.7])
    a.pose('bored')
    quietly(a.move(a.body, [{ scale: '1.08 0.92' }, { scale: '1 1' }], 500))
    await a.move(cloud, [{ translate: from, scale: '0.2' }, { translate: '0 0', scale: '1' }], 620, 'ease-out')
    await a.move(cloud, [{ scale: '1' }, { scale: '1.2 0.7' }], 220)
    cloud.innerHTML = `<svg viewBox="0 0 40 40" focusable="false">${svg}</svg>`
    await a.move(cloud, [{ scale: '1.2 0.7' }, { scale: '0.9 1.15', offset: 0.6 }, { scale: '1' }], 420)
    a.say(line)
    a.pose('happy')
    await a.wait(1100)
    await a.move(cloud, [{ translate: '0 0', opacity: 1 }, { translate: '14px -18px', opacity: 0 }], 520, 'ease-in')
  },
  // Bồ Câu digs in the bag: your own letter, a month late.
  86: async (a) => {
    const { old, char } = a.know
    const at = a.room(48, 48, [[-58, -30], [58, -10], [0, -64], [-60, 4], [60, 4]])
    const spot: Spot = at ?? FRONT
    a.pose('think')
    await a.move(a.body, [{ rotate: '0deg' }, { rotate: '-10deg' }, { rotate: '-6deg' }, { rotate: '-11deg' }, { rotate: '-7deg' }], 700)
    a.pose('own')
    const mail = a.put(spot, 48, 48, ENVELOPE)
    const from: Spot = [(-38 - spot[0]) * a.k, (28 - spot[1]) * a.k]
    quietly(a.move(a.body, [{ rotate: '-7deg' }, { rotate: '0deg' }], 260))
    await a.move(mail, [{ translate: px(from), scale: '0.3', rotate: '-200deg' }, { translate: px([from[0] / 2, from[1] / 2 - 34]), scale: '1', rotate: '-60deg', offset: 0.6 }, { translate: '0 0', scale: '1', rotate: '6deg' }], 620, 'ease-out')
    await a.wait(260)
    const hanzi = old?.hanzi ?? char
    if (hanzi) {
      await a.move(mail, [{ scale: '1 1' }, { scale: '1.15 0.1' }], 130)
      mail.innerHTML = `<svg viewBox="0 0 40 40" focusable="false">${letter(hanzi)}</svg>`
      await a.move(mail, [{ scale: '1.15 0.1' }, { scale: '1.25', offset: 0.7 }, { scale: '1.15' }], 260)
    }
    a.pose('happy')
    a.say(old ? `Thư ${old.days} ngày trước: hôm ấy bạn học chữ ${old.hanzi}.` : char ? `Thư chữ ${char}, mới gửi mà tới rồi. Lạ thật.` : 'Thư cho bạn! Hình như… chưa ai viết.')
    await a.wait(1500)
  },
  // Công Chúa breathes on the glass and writes in it, and regrets the whole idea.
  87: async (a) => {
    const at = a.room(58, 54, BESIDE)
    const { char } = a.know
    a.pose('proud')
    await a.move(a.body, [{ scale: '1 1' }, { scale: '1.07 1.07' }], 420)
    a.pose('bubble')
    quietly(a.move(a.body, [{ scale: '1.07 1.07' }, { scale: '1 1' }], 500))
    const spot = at ?? FRONT
    const frost = a.put(spot, 58, 58, FROST)
    await a.move(frost, [{ translate: px([-spot[0] * 0.6, -spot[1] * 0.6]), scale: '0.15', opacity: 0 }, { translate: '0 0', scale: '1', opacity: 1 }], 560, 'ease-out')
    a.pose('write')
    const word = a.put(spot, 58, 58, char ? `<text class="r9-ink-glyph r9-big" x="20" y="21">${char}</text>` : '<path class="r9-heart" d="M20 32C7 23 6 15 11 11c4-3 8-1 9 3 1-4 5-6 9-3 5 4 4 12-9 21Z"/>')
    await a.move(word, [{ clipPath: 'inset(0 0 100% 0)' }, { clipPath: 'inset(0 0 0% 0)' }], 900, 'linear')
    a.say(char ? `Kh-khanh gia xem: chữ ${char}. B-bản cung viết đó.` : 'B-bản cung vẽ tim trên sương. Kh-không cho ai đâu.')
    a.pose('proud')
    await a.wait(800)
    a.pose('own')
    await a.move(a.body, [{ translate: '0 0' }, { translate: '-2px 0' }, { translate: '2px 0' }, { translate: '-2px 0' }, { translate: '2px 0' }, { translate: '0 0' }], 700)
    ;[frost, word].forEach((el) => quietly(a.move(el, [{ opacity: 1 }, { opacity: 0 }], 340)))
    await a.wait(360)
  },
  // Quý Ông feels a drop, furls the thing, opens it with a flourish.
  88: async (a) => {
    a.pose('think')
    const rain = [[-56, -26], [56, -30], [-44, -48]] as const
    const drops = rain.filter((s) => a.room(26, 26, [s])).map((s) => a.put(s, 26, 26, RAIN))
    drops.forEach((d) => quietly(a.move(d, [{ translate: '0 -12px', opacity: 0 }, { opacity: 1, offset: 0.3 }, { translate: '-4px 12px', opacity: 0 }, { translate: '0 -12px', opacity: 0 }, { opacity: 1, offset: 0.8 }, { translate: '-4px 12px', opacity: 0 }], 1500, 'linear')))
    await a.wait(650)
    a.pose('idle')
    // A new face redraws him: take hold of the canopy only afterwards.
    await a.wait(80)
    const canopy = [...a.body.querySelectorAll('.r9-brolly, .r9-rib')]
    const furled = { scale: '0.22 1.45', rotate: '-18deg' }
    const open = { scale: '1 1', rotate: '0deg' }
    await Promise.all(canopy.map((c) => a.move(c, [open, furled], 320, 'ease-in')))
    await a.wait(300)
    await Promise.all(canopy.map((c) => a.move(c, [furled, { scale: '1.14 0.9', rotate: '0deg', offset: 0.55 }, { scale: '0.97 1.02', offset: 0.8 }, open], 420, 'ease-out')))
    drops.forEach((d) => d.remove())
    a.pose('own')
    await a.move(a.body, [{ rotate: '0deg', translate: '0 0' }, { rotate: '9deg', translate: '0 4px' }], 420)
    const { hard } = a.know
    a.say(hard ? `Chữ ${hard} hay bị ướt. Xin phép mời nó đi chung.` : 'Mời đi chung. Dưới này còn rộng lắm, thưa quý vị.')
    await a.wait(900)
    await a.move(a.body, [{ rotate: '9deg', translate: '0 4px' }, { rotate: '0deg', translate: '0 0' }], 340)
  },
}
