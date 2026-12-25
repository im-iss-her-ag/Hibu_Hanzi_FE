// What passes by in realm 8, Đất. The words of the drawings are explained in ./kit.
import { G } from './kit'
import type { Plays, Actor } from './kit'

const SNAIL = (c: string) => `s M6 54q20-6 54-6 4-22 17-22t9 18q0 16-20 14H10z|${c} @34,30,24|p @34,30,14|${c} @34,30,6|i M76 30l-4-15M82 30l7-15|k @72,13,4|k @90,13,4`
const MOLE = 'm M8 70V34q0-30 27-30t27 30v36z|o @35,37,7|k @23,25,3|k @47,25,3|w M30 46h10v10H30z'
const MOUND = 's M0 40q14-36 60-36t60 36z|m M34 20q26-12 52 0-26 10-52 0z'

const PLAY: Plays = {
  oc: () => ['Đua ốc sên', 'Chậm là 慢 màn. Đây là chậm có đẳng cấp.', [
    [SNAIL('r'), 96, 62, [[0, -200, G, 0, 1, 0], [0.05, -170, G], [0.3, -130, G], [0.34, -126, G], [0.6, -80, G], [0.95, -76, G], [1, -76, G, 0, 1, 0]], '', 879],
    [SNAIL('y'), 96, 62, [[0, -210, G - 42, 0, 1, 0], [0.05, -180, G - 42], [0.45, -130, G - 42], [0.6, -128, G - 42], [0.68, -128, G - 42, -12], [0.95, -128, G - 42, -12], [1, -128, G - 42, 0, 1, 0]], '', 877],
    ['q k 0 10 .8|k @84,80,12|K M84 88l-12 26', 100, 116, [[0, 130, G + 100, 0, 1, 0], [0.04, 130, G], [0.2, 126, G, -10], [0.32, 134, G, 10], [0.36, 126, G, -10], [0.5, 130, G], [0.95, 130, G], [1, 130, G, 0, 1, 0]], '', 880],
    ['g M6 42q-8-24 12-26 0-18 17-11 15-8 18 10 15 8 1 27z|i M30 42V18M30 30l-10-8M30 34l12-8', 60, 46, [[0, 30, G, 0, 1, 0], [0.05, 30, G], [0.95, 30, G], [1, 30, G, 0, 1, 0]], '', 878],
  ], [[0.06, 2, 'Ốc đỏ xuất phát như vũ bão!'], [0.3, 2, 'Một gang tay! Không thể tin được!'], [0.62, 2, 'Ốc vàng… lăn ra ngủ.'], [0.82, 2, 'Giải nhất thuộc về lá cải.']]],
  chuot: () => {
    const hole = (x: number): Actor => [MOUND, 120, 40, [[0, x, G, 0, 0.2, 0], [0.04, x, G], [0.95, x, G], [1, x, G, 0, 0.2, 0]], '', 880]
    const pop = (x: number, t: number, end: number, hat = ''): Actor => [MOLE + hat, 70, 72, [[0, x, G + 20, 0, 1, 0], [t, x, G + 20, 0, 1, 0], [t + 0.04, x, G - 14], [end, x, G - 14], [end + 0.04, x, G + 20, 0, 1, 0], [1, x, G + 20, 0, 1, 0]], 'hole', 879]
    return ['Chuột chũi lạc đường', 'Chuột 老鼠. Chũi thì đào, không hỏi đường.', [
      pop(-170, 0.08, 0.28), pop(150, 0.36, 0.55), pop(0, 0.63, 0.92, '|y M8 22q4-22 27-22t27 22zM2 19h66v7H2z'), hole(-170), hole(150), hole(0),
    ], [[0.14, 0, 'Đây à? Không phải.'], [0.42, 1, 'Chỗ này cũng không.'], [0.7, 2, 'Cho hỏi ra Hà Nội đi lối nào?']]]
  },
}
export default PLAY
