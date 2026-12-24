// Vực Biển: the one trick each can do (kit.ts, ../tricks.ts).
import { BESIDE, BUBBLE, glyph, LOW, type Spot, type Trick } from './kit'

/** A torn-off bit of net with what is left of its knots. */
const patch = (knots: number) =>
  `<path class="r7-rope r7-rope-thin" d="${['M2 2l36 36', 'M38 2 2 38', 'M20-4 44 20 20 44-4 20Z'].slice(0, knots).join('')}"/>`
const DOT = (r: number) => `<circle class="r7-salt" cx="20" cy="20" r="${r}"/>`
/** A hull long enough for one squid, the water under it, and a pennant astern. */
const BOAT =
  '<path class="muc-brush-stick" d="M76 14V-20"/><path class="rig-red" d="m76-20 24 7-24 9Z"/><path class="r7-hull" d="M-34 10H84C78 34 58 40 24 40S-24 34-34 10Z"/><path class="r7-plank" d="M-34 10H84M-26 24h102"/><path class="cast-surface" d="M-48 36q9-7 18 0t18 0 18 0 18 0 18 0 18 0 18 0 18 0"/>'
const SWELL = (cls: string, y: number) => `<path class="${cls}" d="M-52 ${y}q13-11 26 0t26 0 26 0 26 0 26 0 14-5v20q-72 12-144 0Z"/>`
const NOTE = '<path class="r7-note" d="M15 29V9l14-3v19"/><ellipse class="r7-note-head" cx="11" cy="30" rx="5" ry="4"/><ellipse class="r7-note-head" cx="25" cy="26" rx="5" ry="4"/>'
const SPLASH = '<path class="r7-splash" d="M6 30q4-10 2-16M20 28V6M34 30q-4-10-2-16"/>'
const SHADOW = '<circle class="r7-deep" cx="20" cy="20" r="20"/><circle class="r7-beam" cx="20" cy="20" r="14"/>'
const GRAINS = '<g class="r7-salt"><path d="m8 6 3 3-3 3-3-3ZM22 2l3 3-3 3-3-3ZM33 10l3 3-3 3-3-3ZM15 16l3 3-3 3-3-3ZM28 22l3 3-3 3-3-3Z"/></g>'
const SHELL_UP = '<path class="r7-clam" d="M2 22C2 6 10 0 20 0s18 6 18 22q-6 4-9 0-5 4-9 0-4 4-9 0-3 4-9 0Z"/><path class="r7-clam-rib" d="M20 2v18M20 2 11 20M20 2l9 18"/>'
const SHELL_DOWN = '<path class="r7-clam" d="M2 22q6-4 9 0 5-4 9 0 4-4 9 0 3-4 9 0c-1 12-8 18-18 18S3 34 2 22Z"/><path class="r7-clam-rib" d="M20 38V26M20 38l-9-12M20 38l9-12"/>'
const PEARL = '<circle class="r7-pearl" cx="20" cy="20" r="17"/><path class="cast-glint" d="M10 17q1-8 9-10"/>'

export const TRICKS: Record<number, Trick> = {
  // Mực Mắc Lưới: one knot for every character learned, a good stretch, and straight back to scrolling.
  61: async (a) => {
    const { learned, chars } = a.know
    a.pose('oops')
    const wriggle = () => a.move(a.body, [{ rotate: '0deg' }, { rotate: '-9deg' }, { rotate: '8deg' }, { rotate: '-5deg' }, { rotate: '0deg' }], 460)
    await wriggle()
    if (!learned) {
      a.pose('dizzy')
      await a.move(a.body, [{ rotate: '0deg' }, { rotate: '360deg' }], 800, 'ease-in-out')
      a.say('Càng gỡ càng rối. Chữ đầu tiên của bạn là cái kéo.')
      await a.wait(1100)
      return
    }
    const at = a.room(40, 56, LOW)
    let net = at && a.put(at, 36, 36, patch(3))
    const out = chars.slice(0, 3)
    for (let i = 0; i < out.length; i++) {
      await wriggle()
      if (!at || !net) continue
      net.remove()
      net = a.put(at, 36, 36, patch(2 - i))
      void a.move(a.put(at, 30, 30, glyph(out[i])), [{ translate: '0 0', scale: '0.4', opacity: 0 }, { translate: `${(i - 1) * 14}px -30px`, scale: '1', opacity: 1, offset: 0.6 }, { translate: `${(i - 1) * 18}px -40px`, opacity: 0 }], 900, 'ease-out').catch(() => {})
    }
    a.pose('cheer')
    a.say(`Bạn học ${learned} chữ, mình gỡ được ${learned} mắt lưới.`)
    await a.move(a.body, [{ scale: '1 1' }, { scale: '0.9 1.18', offset: 0.35 }, { scale: '0.9 1.18', offset: 0.7 }, { scale: '1.08 0.92', offset: 0.85 }, { scale: '1 1' }], 1100)
    a.pose('own')
    await a.wait(900)
  },
  // Thuyền Trưởng: the seat is a boat. It rocks with the page, and he with it.
  63: async (a) => {
    const at = a.room(130, 34, [[10, 42]])
    const boat = at && a.put([0, 34], 40, 40, BOAT)
    a.pose('proud')
    if (boat) await a.move(boat, [{ translate: '0 16px', opacity: 0 }, { translate: '0 0', opacity: 1 }], 260)
    a.say(a.know.learned ? `Nhổ neo! Chở ${a.know.learned} chữ ra khơi. …Từ từ thôi.` : 'Nhổ neo! …Từ từ thôi.')
    let roll = 5
    const rougher = () => (roll = Math.min(14, roll + 1.5))
    window.addEventListener('scroll', rougher, { capture: true, passive: true })
    try {
      const sway = async (ms: number) => {
        const frames = [0, -1, 0, 1, 0].map((s) => ({ rotate: `${s * roll}deg`, translate: `${s * roll * 0.6}px ${Math.abs(s) * -3}px` }))
        if (boat) void a.move(boat, frames, ms).catch(() => {})
        await a.move(a.body, frames, ms)
      }
      await sway(800)
      a.pose('own')
      roll += 4
      await sway(900)
      await sway(900)
    } finally {
      window.removeEventListener('scroll', rougher, { capture: true })
    }
    a.pose('dizzy')
    await a.move(a.body, [{ rotate: '0deg' }, { rotate: '28deg', translate: '10px -3px', offset: 0.4 }, { rotate: '24deg', translate: '10px -3px', offset: 0.8 }, { rotate: '0deg' }], 900)
  },
  // Nàng Lam: ink spreads into swell that rises and falls with her breathing; the hard character washes back in.
  64: async (a) => {
    const { hard, char } = a.know
    const at = a.room(140, 30, [[0, 48]])
    a.pose('sip')
    const waves = at ? ([['r7-swell-3', 2], ['r7-swell-2', 11], ['r7-swell-1', 20]] as const).map(([cls, y], i) => a.put([0, 34 + i], 40, 40, SWELL(cls, y))) : []
    waves.forEach((w, i) => void a.move(w, [{ translate: '0 22px', opacity: 0 }, { translate: '0 0', opacity: 1, offset: 0.2 }, { translate: `${i % 2 ? 9 : -9}px -5px`, offset: 0.45 }, { translate: '0 2px', offset: 0.7 }, { translate: `${i % 2 ? -7 : 7}px -4px`, opacity: 1, offset: 0.85 }, { translate: '0 22px', opacity: 0 }], 3900, 'ease-in-out').catch(() => {}))
    const found = hard ?? char
    const side: Spot | null = found ? a.room(32, 32, [[62, 14], [-70, 30]]) : null
    if (found && side) void a.move(a.put(side, 32, 32, glyph(found)), [{ translate: `${side[0] * 0.5}px 14px`, rotate: '18deg', opacity: 0 }, { translate: `${side[0] * 0.2}px -6px`, rotate: '-12deg', opacity: 1, offset: 0.4 }, { translate: '0 3px', rotate: '8deg', offset: 0.7 }, { translate: `${-side[0] * 0.12}px 0`, rotate: '0deg', opacity: 1 }], 2600, 'ease-out').catch(() => {})
    a.say(hard ? `Chữ ${hard} trôi dạt bến nào, Lam ngân một tiếng nó vào với ta.` : char ? `Chữ ${char} vừa mới ghé đây, Lam ru một khúc cho đầy bến thương.` : 'Biển chưa chữ nào trôi, Lam ngồi hát đợi người ngồi một bên.')
    for (const x of [-34, 30]) {
      if (a.room(20, 20, [[x, -44]])) void a.move(a.put([x, -40], 20, 20, NOTE), [{ translate: '0 12px', opacity: 0 }, { translate: `${x / 4}px -4px`, opacity: 1, offset: 0.4 }, { translate: `${x / 3}px -20px`, opacity: 0 }], 1600, 'ease-out').catch(() => {})
      await a.wait(700)
    }
    a.pose('own')
    await a.wait(2100)
  },
  // Dân Lướt Sóng: the board goes flat, out he rides, somersaults, lands grinning.
  65: async (a) => {
    const { due, learned } = a.know
    const at = a.room(80, 80, [[-52, 0], [52, 0], [-30, 0], [30, 0]])
    const far = at ? at[0] * a.k : 0
    a.pose('zoom')
    await a.move(a.body, [{ translate: '0 0', rotate: '0deg' }, { translate: `${far / 2}px -9px`, rotate: `${far > 0 ? 12 : -12}deg`, offset: 0.35 }, { translate: `${far * 0.8}px 3px`, rotate: '0deg', offset: 0.65 }, { translate: `${far}px -5px`, rotate: `${far > 0 ? -12 : 12}deg` }], 900)
    a.say(due ? `Còn ${due} con sóng đang vô. Sóng tới thì lướt, hen.` : learned ? `Lướt qua ${learned} chữ rồi đó bồ tèo, đã quá trời.` : 'Sóng tới thì lướt, sóng đi thì ngồi.')
    await a.move(a.body, [{ translate: `${far}px -5px`, rotate: '0deg' }, { translate: `${far / 2}px -40px`, rotate: `${far > 0 ? -200 : 200}deg`, offset: 0.55 }, { translate: '0 0', rotate: `${far > 0 ? -360 : 360}deg` }], 800, 'ease-in-out')
    a.pose('own')
    for (const x of [-42, 42]) {
      if (a.room(34, 34, [[x, 30]])) void a.move(a.put([x, 30], 34, 34, SPLASH), [{ scale: '0.2', opacity: 1 }, { scale: '1.2', translate: `${x / 5}px -8px`, opacity: 0 }], 520, 'ease-out').catch(() => {})
    }
    await a.move(a.body, [{ scale: '1.14 0.86' }, { scale: '0.95 1.06', offset: 0.6 }, { scale: '1 1' }], 300)
    await a.wait(900)
  },
  // Đèn Đáy Sâu: it goes dark beside the seat and one character is lit.
  66: async (a) => {
    const { old, char } = a.know
    const found = old?.hanzi ?? char
    const at = a.room(72, 72, BESIDE)
    a.pose('own')
    if (at) {
      const dark = a.put(at, 72, 72, SHADOW + (found ? glyph(found, 'cast-glyph r7-found') : ''))
      void a.move(dark, [{ scale: '0.2', opacity: 0 }, { scale: '1', opacity: 1, offset: 0.25 }, { scale: '1', opacity: 1, offset: 0.9 }, { scale: '0.6', opacity: 0 }], 3600).catch(() => {})
    }
    await a.wait(1300)
    a.pose('idle')
    a.say(old ? `Chữ ${old.hanzi}. ${old.days} ngày rồi. Tôi vẫn giữ.` : char ? `Chữ ${char}. Mới nhất. Tôi thấy rồi.` : 'Chưa có chữ. Tôi để đèn đợi.')
    await a.wait(2200)
  },
  // Bà Muối: salt on a character that had no flavour, and then nobody else laughs.
  67: async (a) => {
    const c = a.know.char ?? '淡'
    const at = a.room(46, 70, [[58, 12], [-58, 12], [54, -18], [-54, -18]])
    const side = at && at[0] < 0 ? -1 : 1
    const word = at && a.put(at, 48, 48, glyph(c))
    a.pose('charge')
    for (let i = 0; i < 2; i++) {
      if (at) void a.move(a.put([at[0], at[1] - 34], 40, 40, GRAINS), [{ translate: '0 -6px', opacity: 0 }, { translate: '0 12px', opacity: 1, offset: 0.5 }, { translate: '0 34px', opacity: 0 }], 520, 'ease-in').catch(() => {})
      await a.move(a.body, [{ rotate: '0deg' }, { rotate: `${side * 16}deg` }, { rotate: `${side * 6}deg` }], 330)
    }
    if (word) await a.move(word, [{ scale: '1 1' }, { scale: '1.35 0.6', offset: 0.25 }, { scale: '0.7 1.35', offset: 0.5 }, { translate: '0 -14px', scale: '1.15', rotate: `${side * 24}deg`, offset: 0.7 }, { translate: '0 0', scale: '1', rotate: '0deg' }], 620)
    a.pose('own')
    a.say(a.know.char ? `Rắc muối vô chữ ${c}: nó hết nhạt liền. Hớ hớ.` : '淡 là nhạt. Mụ rắc muối vô, hết nhạt. Hớ hớ.')
    await a.wait(900)
    a.pose('cheer')
    for (let i = 0; i < 3; i++) await a.move(a.body, [{ translate: '0 0' }, { translate: '0 -6px' }, { translate: '0 0' }], 220)
    a.pose('idle')
    await a.wait(600)
  },
  // Tiểu Thư Ngọc Trai: the character that kept slipping away goes into a shell and comes out a pearl.
  68: async (a) => {
    const c = a.know.hard
    const at = a.room(56, 66, [[74, 22], [-74, 22], [64, 34], [-64, 34]])
    a.pose('scorn')
    if (at) {
      const down = a.put([at[0], at[1] + 6], 56, 56, SHELL_DOWN)
      const up = a.put([at[0], at[1] - 14], 56, 56, SHELL_UP)
      const sand = a.put(at, 36, 36, c ? glyph(c, 'cast-glyph r7-sand') : DOT(3))
      await a.move(up, [{ translate: '0 -20px', rotate: '-14deg' }, { translate: '0 -18px', rotate: '-10deg' }], 420)
      await a.move(sand, [{ translate: '0 -44px', scale: '1.2' }, { translate: '0 -40px', scale: '1.2', offset: 0.35 }, { translate: '0 0', scale: '0.7' }], 680, 'ease-in')
      await a.move(up, [{ translate: '0 -18px', rotate: '-10deg' }, { translate: '0 2px', rotate: '0deg' }], 200, 'ease-in')
      sand.remove()
      a.pose('own')
      for (const el of [up, down]) void a.move(el, [-1, 1, -1, 1, 0].map((s) => ({ translate: `${s * 3}px ${el === up ? 2 : 0}px` })), 520).catch(() => {})
      await a.wait(600)
      a.pose('proud')
      await a.move(up, [{ translate: '0 2px' }, { translate: '0 -22px', rotate: '-16deg' }], 260, 'ease-out')
      await a.move(a.put(at, 36, 36, PEARL + (c ? glyph(c, 'cast-glyph r7-in-pearl') : '')), [{ scale: '0.2' }, { scale: '1.3', translate: '0 -12px', offset: 0.6 }, { scale: '1', translate: '0 -6px' }], 420)
    } else await a.wait(900)
    a.say(c ? `Chữ ${c} làm khổ bạn kia mãi. Giờ là ngọc. Không sờ.` : 'Chưa hạt cát nào làm bạn kia đau. Ngọc còn non.')
    await a.wait(900)
  },
  // Cá forgets, blows a few bubbles, and is delighted to meet you.
  62: async (a) => {
    a.pose('sleepy')
    await a.wait(700)
    const spots: Spot[] = [[40, -34], [52, -54], [-44, -46]]
    spots.forEach((s, i) => {
      if (!a.room(24, 24, [s])) return
      const b = a.put(s, 16 + i * 5, 16 + i * 5, BUBBLE)
      void a.move(b, [{ translate: '0 18px', scale: '0.2', opacity: 0 }, { translate: '0 0', scale: '1', opacity: 1, offset: 0.4 }, { translate: '0 -14px', scale: '1.15', opacity: 0 }], 1300 + i * 200, 'ease-out').catch(() => {})
    })
    a.pose('own')
    await a.wait(800)
    a.pose('wave')
    await a.move(a.body, [{ translate: '0 0' }, { translate: '0 -12px', scale: '0.94 1.08' }, { translate: '0 0', scale: '1.08 0.92' }, { translate: '0 0', scale: '1 1' }], 420)
    await a.wait(1000)
  },
}
