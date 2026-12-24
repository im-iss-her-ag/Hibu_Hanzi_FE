// Vũ Trụ, its darkest two. Their drawings are styled in ../look/x10.css.
import { FRONT, HOME, glyph, px, type Spot, type Trick } from './kit'

const SLIP = '<rect class="cast-paper" x="8" y="1" width="24" height="38" rx="4"/>'
const CLOTH = '<path class="x10-cloth" d="M9 15q11-8 22-2l-3 14q-9-4-18 2Z"/>'
const BUTTON = '<circle class="x10-button" cx="20" cy="20" r="9"/><path class="x10-holes" d="M17 17h.1M23 17h.1M17 23h.1M23 23h.1"/>'
const RING = '<circle class="x10-breath" cx="20" cy="20" r="19"/>'

const quietly = (work: Promise<unknown>) => void work.catch(() => {})

export const TRICKS: Record<number, Trick> = {
  // Vong reaches back into the basket, wipes what he finds until it can be read, and holds it out. He comes clearer.
  99: async (a) => {
    const { faded } = a.know
    const spot: Spot = a.room(50, 62, [[-60, -2], [-58, -34], [60, -30], [62, 4]]) ?? FRONT
    a.pose('think')
    await a.move(a.body, [{ rotate: '0deg', translate: '0 0' }, { rotate: '-15deg', translate: '-4px 2px' }, { rotate: '-9deg', translate: '-2px 0' }, { rotate: '-16deg', translate: '-4px 3px' }], 800)
    // With nothing of the learner's in there, it is a button he picked up somewhere.
    const slip = a.put(spot, 54, 54, faded ? SLIP + glyph(faded.hanzi, 'x10-found') : BUTTON)
    const basket: Spot = [(30 - spot[0]) * a.k, (-34 - spot[1]) * a.k]
    a.pose('idle')
    quietly(a.move(a.body, [{ rotate: '-16deg', translate: '-4px 3px' }, { rotate: '0deg', translate: '0 0' }], 420))
    await a.move(slip, [{ translate: px(basket), scale: '0.5', rotate: '25deg', opacity: 0 }, { opacity: 1, offset: 0.25 }, { translate: '0 0', scale: '1', rotate: '-4deg', opacity: 1 }], 520, 'ease-out')
    const cloth = a.put(spot, 46, 46, CLOTH)
    const ink = slip.querySelector('.x10-found')
    if (ink) quietly(a.move(ink, [{ opacity: 0.16 }, { opacity: 0.3, offset: 0.3 }, { opacity: 0.62, offset: 0.65 }, { opacity: 1 }], 1050, 'linear'))
    await a.move(cloth, [[-16, -12], [15, -5], [-14, 3], [16, 10], [-8, 16], [22, 22]].map(([x, y], i) => ({ translate: px([x * a.k, y * a.k]), rotate: i % 2 ? '12deg' : '-12deg', opacity: i < 5 ? 1 : 0 })), 1050, 'linear')
    cloth.remove()
    a.pose('happy')
    // A new face is drawn: take hold of it only afterwards.
    await a.wait(80)
    const face = a.body.querySelector('.muc-shine + g')
    if (face) quietly(a.move(face, [{ opacity: 0.5 }, { opacity: 1 }], 620))
    quietly(a.move(a.body, [{ rotate: '0deg', translate: '0 0' }, { rotate: '0deg', translate: '0 6px' }], 420))
    quietly(a.move(slip, [{ translate: '0 0', scale: '1', rotate: '-4deg' }, { translate: px([-spot[0] * 0.12 * a.k, 10 * a.k]), scale: '1.28', rotate: '0deg' }], 460, 'ease-out'))
    a.say(faded ? `Chữ ${faded.hanzi}, ${faded.days} ngày chưa gặp. Cái này của bạn phải không?` : 'Gùi không có chữ nào của bạn. Chỉ có cái khuy này.')
    await a.wait(1500)
  },
  // Vô: the seat is empty for a moment. Then the whole of it breathes out, once.
  100: async (a) => {
    const reach = a.room(190, 170, [HOME]) ? 2.3 : 1.4
    await a.move(a.body, [{ opacity: 1 }, { opacity: 0 }], 520)
    await a.wait(800)
    const ring = a.put(HOME, 96, 96, RING)
    quietly(a.move(ring, [{ scale: '0.5', opacity: 0 }, { opacity: 1, offset: 0.25 }, { scale: `${reach}`, opacity: 0 }], 1900, 'ease-out'))
    await a.move(a.body, [{ opacity: 0, scale: '0.96' }, { opacity: 1, scale: '1.08', offset: 0.45 }, { opacity: 1, scale: '1' }], 1700, 'cubic-bezier(.35,0,.2,1)')
    a.say('( … )')
    await a.wait(500)
  },
}
