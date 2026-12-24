// Đêm diễn một khán giả: Thần Tượng Một Fan and Vệ Tinh Hâm Mộ (bible, section 10).
import type { SoulMood } from '../../../soul/rig'
import type { Line, Speaker, Tale } from '../story'

const tell = (say: string, more?: Partial<Line>): Line => ({ by: null, say, ...more })
const who = (by: Speaker) => (say: string, mood: SoulMood = 'idle', more?: Partial<Line>): Line => ({ by, mood, say, ...more })
const zh = (zh: string, py: string): Partial<Line> => ({ zh, py })
const muc = who(0)
const sao = who(57)
const fan = who(96)

export const TALE: Tale = {
  beats: [
    tell('Sân khấu sau kho đạo cụ. Một trăm cái ghế, đúng một cái có người.'),
    sao('Xin chào, và cảm ơn vì đã đến!', 'wave', zh('谢谢你来。', 'xiè xie nǐ lái')),
    fan('Nhìn bên này, bên này!', 'cheer', zh('看这边！', 'kàn zhè biān')),
    sao('Mực nhà mình xin nhìn đều cả khán đài, không thiên vị ai.', 'proud'),
    muc('Khán đài có mỗi một mống mà cũng đòi nhìn đều.', 'scorn'),
    sao('Hôm nay fan cưng bao trọn cả khán đài đó.', 'shy', zh('今天只有你一个人。', 'jīn tiān zhǐ yǒu nǐ yī ge rén')),
    fan('Fan thích nghe thần tượng hát. Thế là đủ đông rồi.', 'happy', zh('我喜欢听你唱歌。', 'wǒ xǐ huan tīng nǐ chàng gē')),
    sao('Vậy xin mở màn bài đầu tiên! Một, hai, ba…', 'cheer'),
    tell('Phụt. Cầu chì đứt. Sân khấu tối om.', { turn: true }),
    sao('Đèn đâu rồi? Tắt đèn thì Mực nhà mình là ai đây…', 'scared'),
    {
      ask: 'Tối om, chỉ còn tiếng thở. Bạn làm gì?',
      answers: [
        ['Vỗ tay giữ nhịp', sao('Có nhịp rồi. Vậy hát chay, cho hai người nghe thôi.', 'tender'), fan('Nhịp lệch này fan thích. Giống đêm đầu ghê.', 'happy')],
        ['Mò đi tìm cầu dao', sao('Fan cưng đừng đi! Tối mấy cũng được, đừng để ghế trống.', 'scared'), fan('Khỏi tìm. Có fan cứng đội sẵn cái đèn trên đầu đây.', 'proud')],
      ],
    },
    fan('Ăng-ten bật sáng! Fan bay một vòng làm đèn rọi.', 'zoom'),
    tell('Vệ Tinh lượn quanh sân khấu. Vệt sáng dừng đúng trên mặt Thần Tượng.'),
    sao('Tớ nhớ cậu mà.', 'tender', zh('我记得你。', 'wǒ jì de nǐ')),
    fan('Thật á? Thần tượng nhớ mặt fan á?', 'scared'),
    sao('Đêm đầu tiên, ghế số một. Cậu vỗ tay lệch nhịp cả buổi.', 'happy'),
    fan('…Cuống vé đêm ấy fan còn gài dưới ăng-ten, cho khỏi bay.', 'shy'),
    sao('Mai cậu có đến nữa không?', 'shy', zh('明天你还来吗？', 'míng tiān nǐ hái lái ma')),
    fan('Ngày nào cũng đến. Quỹ đạo của fan đi ngang đây mà.', 'happy', zh('我每天都来。', 'wǒ měi tiān dōu lái')),
    sao('Cảm ơn cậu đã đến.', 'tender', zh('谢谢你来。', 'xiè xie nǐ lái')),
    tell('Lần này không ai vẫy tay. Thần Tượng xuống ngồi ở ghế số hai.'),
  ],
  end: 'Đêm đầu chỉ có một người nghe, và người hát chưa từng quên gương mặt ấy.',
}
