// What passes by in realm 6, Xưởng Truyện. The words of the drawings are explained in ./kit.
import { G } from './kit'
import type { Plays, Actor } from './kit'
import type { Key } from '../passing'

const PAGE = 'p M2 2h26l10 10v36H2z|i M8 18h24M8 28h24M8 38h14'

const PLAY: Plays = {
  phim: (W) => {
    const E = W + 110, walk = (dx: number, stop: number, turn = 0): Key[] => [[0, E + dx, G], [0.55, stop, G], [0.6, stop - 14, G, turn], [0.86, stop - 14, G, turn], [1, -E - 100 + dx, G]]
    return ['Đoàn phim đi lùi', 'Phim 电影: điện và bóng.', [
      ['i M45 62l-28 48M45 62l28 48M45 62v48|k M8 26h56v38H8z|m M64 34l22-13v48L64 56z|y @22,20,12|y @50,20,12', 90, 112, walk(0, 30), 'm-step', 877],
      ['q k 0 8 .8|r M22 12h52v13H22z|y M76 60l24-16v36z', 102, 112, walk(-100, -70, -90), 'm-hop', 879],
      ['q m 0 36 .75|K M62 60L140 10|k @148,10,14', 164, 134, walk(130, 160), 'm-hop', 878],
    ], [[0.18, 1, 'Lùi nữa, lùi nữa, đẹp!'], [0.6, 1, 'Ối. Ai để cái gờ ở đây?'], [0.78, 0, 'Đạo diễn ơi, nãy giờ chưa bấm máy.']]]
  },
  giay: (W) => {
    const E = W + 90
    const page = (i: number): Actor => [PAGE, 40, 50, [[0, E + i * 60, 700 - i * 60], [0.25, W * 0.4 + i * 40, 560 + i * 50, -140], [0.5, -W * 0.1 + i * 60, 720 - i * 80, -260], [0.75, -W * 0.5 + i * 50, 520 + i * 60, -420], [1, -E - 60 + i * 30, 640 - i * 90, -620]], 'm-wob', 890]
    return ['Kịch bản bay mất', '故事 là câu chuyện. Chuyện này bay rồi.', [
      page(0), page(1), page(2), page(3),
      ['q k 0 6 .8|y M72 68l26-30 8 7-26 30z', 108, 110, [[0, E + 280, G], [0.35, 40, G], [0.45, 40, G - 70], [0.55, 0, G], [0.75, -40, G], [1, -E, G]], 'm-hop', 879],
    ], [[0.3, 4, 'Chương cuối của tui!'], [0.66, 4, 'Thôi, kết mở cho nhanh.']]]
  },
}
export default PLAY
