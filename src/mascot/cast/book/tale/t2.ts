// Bệnh nhân quen mặt: Bác Sĩ Ngòi and Đan Sư Nổ Lò (bible, section 10).
import type { SoulMood } from '../../../soul/rig'
import type { Line, Speaker, Tale } from '../story'

const tell = (say: string, more?: Partial<Line>): Line => ({ by: null, say, ...more })
const who = (by: Speaker) => (say: string, mood: SoulMood = 'idle', more?: Partial<Line>): Line => ({ by, mood, say, ...more })
const zh = (zh: string, py: string): Partial<Line> => ({ zh, py })
const bs = who(12)
const dan = who(34)

export const TALE: Tale = {
  beats: [
    tell('Bụp. Cuối xóm bốc khói. Bác Sĩ chưa cần nhìn đã lấy bông ra.'),
    bs('Lại là bệnh nhân à?', 'bored', zh('又是你？', 'yòu shì nǐ')),
    dan('Bổn đan sư chỉ tới chơi. Tiện thì ngó hộ cái lông mày.', 'shy'),
    bs('Khó chịu chỗ nào?', 'own', zh('你哪里不舒服？', 'nǐ nǎ li bù shū fu')),
    dan('Tay bổn đan sư nóng ran.', 'oops', zh('我的手很热。', 'wǒ de shǒu hěn rè')),
    bs('Ghi bệnh án: lần thứ bốn mươi mốt. Nguyên nhân: cái lò.', 'write'),
    dan('Sai. Lần này tại cái nắp. Nó tự bay, lò vô can.', 'proud'),
    tell('Khuya. Phòng khám tắt đèn, còn một ngọn ở bàn kê đơn.', { turn: true }),
    bs('Uống ngày ba lần. Lần nào cũng tới đây uống.', 'write', zh('一天吃三次。', 'yī tiān chī sān cì')),
    dan('Thuốc của ngài đắng nghét.', 'pout', zh('药很苦。', 'yào hěn kǔ')),
    bs('Đắng thì bệnh nhân mới nhớ tôi.', 'idle'),
    dan('Thật ra… mẻ kẹo dưới núi, bổn đan sư để riêng cho ngài một viên.', 'shy'),
    bs('Cho tôi? Tôi có bệnh gì đâu.', 'think'),
    {
      ask: 'Đan Sư chìa viên kẹo màu hồng ra. Bạn nói gì với Bác Sĩ?',
      answers: [
        ['Nhận đi, kẹo không nổ đâu', bs('Ngọt thật.', 'tender', zh('很甜。', 'hěn tián')), dan('Không nổ! Ngài ghi câu này vào bệnh án giùm.', 'cheer')],
        ['Khám viên kẹo trước đã', bs('Đã soi. Thành phần: đường, mùi khói, và một người hay lo.', 'own'), dan('Lo đâu. Chỉ là đường hơi cháy thôi.', 'shy')],
      ],
    },
    bs('Đơn của tôi: một viên mỗi tuần. Không được gửi qua bưu điện.', 'write'),
    dan('Vậy bổn đan sư phải tự mang tới. Mai gặp.', 'happy', zh('明天见。', 'míng tiān jiàn')),
    bs('Mai gặp. Ghế đã sát trùng.', 'tender', zh('明天见。', 'míng tiān jiàn')),
    tell('Đêm đó đơn nào cũng nguệch ngoạc, trừ hai chữ “ngày mai” viết rất nắn nót.'),
  ],
  end: 'Có người khám mãi không khỏi, vì cả hai đều chưa muốn đóng bệnh án.',
}
