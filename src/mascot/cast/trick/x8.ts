import { glyph, type Spot, type Trick } from './kit'

const PAW = '<g class="x8-paw"><ellipse cx="20" cy="27" rx="11" ry="9"/><circle cx="7" cy="17" r="4.500"/><circle cx="15" cy="9" r="4.500"/><circle cx="26" cy="9" r="4.500"/><circle cx="33" cy="17" r="4.500"/></g>'
const BANK = '<path class="x8-soil" d="M-24 30q8-14 26-13 9-8 18-3 9-5 18 3 18-1 26 13-44 7-88 0Z"/><path class="x8-fissure" d="m4 24-9 3-6-2M36 24l9 3 6-2"/>'
const PUFF = '<g class="x8-dust"><circle cx="12" cy="24" r="8"/><circle cx="23" cy="18" r="10"/><circle cx="31" cy="27" r="7"/></g>'
const SHOOT = '<path class="x8-stem" d="M20 40q-5-10 0-20"/><path class="x8-leaf" d="M19 32C12 24 4 25 2 30c5 5 12 6 17 2ZM20 30c4-9 13-10 17-6-4 7-11 9-17 6Z"/><circle class="cast-paper" cx="20" cy="8" r="14"/>'

export const TRICKS: Record<number, Trick> = {
  79: async (a) => {
    const days = a.know.days
    const near = Math.min(1, days / 21)
    const at = a.room(68, 74, [[62, 6], [-62, 6], [46, 4], [-46, 4]])
    const far = at ? at[0] * a.k : 0
    const side = far < 0 ? -1 : 1
    const spot = (p: number, hop = 0) => ({ translate: `${far * p}px ${hop}px`, scale: `${1 - p * 0.18}` })
    a.pose('scorn')
    await a.move(a.body, [spot(0), spot(0.5, -12), spot(1)], 420)
    a.pose('own')
    await a.wait(650)
    a.pose('back')
    await a.wait(250)
    a.pose('think')
    let p = 1
    for (let i = 1; i <= 3; i++) {
      const next = 1 - (near * i) / 3 - (i === 1 ? 0.12 : 0)
      const to = Math.max(0, Math.min(p, next))
      const paw: Spot = at ? [at[0] * p, 36] : [(i - 2) * 22, 36]
      if (a.room(16, 16, [paw])) void a.move(a.put(paw, 18, 18, PAW), [{ scale: '0', rotate: `${-side * 40}deg` }, { scale: '1', rotate: `${-side * 20}deg` }], 200).catch(() => {})
      await a.move(a.body, [spot(p), spot((p + to) / 2, -11), spot(to)], 330)
      p = to
      await a.wait(60)
    }
    a.pose('shy')
    a.say(!days ? 'Đừng lại gần. …Sói đứng đằng này.' : near === 1 ? `${days} ngày rồi. Sói hết chỗ để lùi.` : `Quen ${days} ngày. Sói nhích một gang. Đừng nhìn.`)
    await a.move(a.body, [spot(p), { translate: `${far * p * 0.7}px ${near * 5}px`, scale: `${1 + near * 0.16}` }], 420)
    await a.wait(850)
  },
  80: async (a) => {
    const { faded, char } = a.know
    const c = faded?.hanzi ?? char ?? '土'
    const cut = (down: number) => ({ translate: `0 ${down}px`, clipPath: `inset(-60% -60% ${down}px -60%)` })
    a.pose('happy')
    await a.move(a.body, [cut(0), { translate: '0 -26px', clipPath: 'inset(-60% -60% 0px -60%)' }], 420, 'ease-out')
    await a.move(a.body, [{ translate: '0 -26px', clipPath: 'inset(-60% -60% 0px -60%)' }, cut(0)], 300, 'ease-in')
    if (a.room(96, 22, [[0, 50]])) void a.move(a.put([0, 47], 44, 44, BANK), [{ scale: '0.4 0', opacity: 0 }, { scale: '1 1', opacity: 1 }], 500, 'ease-out').catch(() => {})
    for (const x of [-46, 46]) {
      if (a.room(26, 26, [[x, 30]])) void a.move(a.put([x, 30], 28, 28, PUFF), [{ scale: '0.4', opacity: 0.9 }, { scale: '1.3', translate: `${x / 6}px -10px`, opacity: 0 }], 800, 'ease-out').catch(() => {})
    }
    await a.move(a.body, [cut(0), cut(13 * a.k)], 700, 'ease-out')
    await a.wait(300)
    const at = a.room(44, 58, [[62, 8], [-62, 8], [56, -20], [-56, -20]]) ?? [0, -38]
    void a.move(a.put(at, 40, 40, SHOOT + glyph(c, 'cast-glyph x8-sprouted')), [{ scale: '0.6 0', translate: '0 20px' }, { scale: '0.95 1.12', translate: '0 -2px', offset: 0.75 }, { scale: '1', translate: '0 0' }], 700, 'ease-out').catch(() => {})
    a.pose('own')
    a.say(faded ? `Chữ ${c} bỏ đó ${faded.days} ngày, đất vẫn giữ.` : char ? `Chữ ${c} rơi xuống đây, đất đỡ. Rồi nó mọc.` : '土 là đất. Mảnh này để dành cho đứa mực chưa có tên.')
    await a.wait(1600)
    await a.move(a.body, [cut(13 * a.k), cut(0)], 400)
  },
}
