// Gió ghé mỗi năm: the island (70), who is never waiting, and the wind (71), who never stays.
import type { Line, Tale } from '../story'
import type { SoulMood } from '../../../soul/rig'

const who = (by: number) => (say: string, mood: SoulMood = 'idle', more?: Partial<Line>): Line => ({ by, mood, say, ...more })
const tell = (say: string, more?: Partial<Line>): Line => ({ by: null, say, ...more })
const dao = who(70)
const gio = who(71)
const muc = who(0)

export const TALE: Tale = {
  beats: [
    tell('Mỗi năm, vào một ngày chẳng ai ghi lịch, có cơn gió tạt qua biển.'),
    dao('Đảo không đợi. Đảo chỉ nằm đây. Đúng chỗ này. Đúng hôm nay.', 'idle'),
    gio('Kẻ qua đường tới rồi đây!', 'wave', { zh: '我来了！', py: 'wǒ lái le' }),
    dao('Khách tới à. Đảo đâu có biết trước.', 'shy', { zh: '你来了。', py: 'nǐ lái le' }),
    muc('Ủa, năm ngoái đảo nằm tít đằng tây cơ mà?', 'think'),
    dao('Đảo đi mười một tháng. Tới đây. Tình cờ.', 'back'),
    gio('Tình cờ y như năm ngoái, năm kia, năm kìa.', 'happy'),
    tell('Gió sà xuống thấp. Giữa lưng đảo có một hốc đá đầy đồ lặt vặt.', { turn: true }),
    gio('Cọng rơm làng gốm, lông cò, mảnh diều rách… Toàn của kẻ qua đường.', 'think'),
    dao('Khách đánh rơi. Đảo tiện tay nhặt. Rác ấy mà.', 'bored'),
    gio('Mỗi năm một món. Đếm được mười bảy… Ghé đây mười bảy lần rồi cơ à?', 'oops', { zh: '一年一个。', py: 'yī nián yī ge' }),
    gio('Đi khắp nơi tìm chỗ mình bắt đầu thổi. Chưa hề đếm chỗ mình quay lại.', 'tender'),
    {
      ask: 'Gió giũ áo, sắp đi. Bạn nói gì?',
      answers: [
        ['Ở thêm một lát đi', gio('Không ở lâu được. Kẻ qua đường mà.', 'sad', { zh: '我得走了。', py: 'wǒ děi zǒu le' }), dao('Một lát cũng được. Đảo đâu cần lâu.', 'tender', { zh: '一会儿也好。', py: 'yī huì er yě hǎo' })],
        ['Đảo nói thật đi', dao('Đảo… vui. Đấy. Nói một lần thôi.', 'shy', { zh: '我很高兴。', py: 'wǒ hěn gāo xìng' }), gio('Câu này gió không mang đi khoe đâu. Để lại đây.', 'tender')],
      ],
    },
    gio('Sang năm gặp!', 'wave', { zh: '明年见！', py: 'míng nián jiàn' }),
    tell('Gió đã đi một quãng xa. Đảo vẫn chưa đáp. Đảo chậm.'),
    dao('Sang năm. Đảo sẽ… tình cờ ở đây.', 'own', { zh: '明年见。', py: 'míng nián jiàn' }),
    tell('Gió vòng lại đúng một vòng cho kịp nghe, rồi mới đi hẳn.'),
  ],
  end: 'Đi mười một tháng cho một buổi gặp, rồi bảo là tình cờ.',
}
