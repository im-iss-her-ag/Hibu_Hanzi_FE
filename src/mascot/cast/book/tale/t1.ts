// Phần cơm gửi nhầm: Mẹ and Mực Tăng Ca (bible, section 10).
import type { SoulMood } from '../../../soul/rig'
import type { Line, Speaker, Tale } from '../story'

const tell = (say: string, more?: Partial<Line>): Line => ({ by: null, say, ...more })
const who = (by: Speaker) => (say: string, mood: SoulMood = 'idle', more?: Partial<Line>): Line => ({ by, mood, say, ...more })
const zh = (zh: string, py: string): Partial<Line> => ({ zh, py })
const muc = who(0)
const me = who(4)
const ca = who(28)

export const TALE: Tale = {
  beats: [
    tell('Trong bếp, Mẹ xới cơm vào hộp, buộc hai vòng dây thun.'),
    me('Ghi lên nắp: “gửi nhầm”. Mẹ tập nói chữ “nhầm” cả chiều rồi.', 'own'),
    tell('Tám giờ tối. Cả công ty tắt đèn, còn đúng một ngọn bàn.', { turn: true }),
    ca('Ủa, hộp cơm ai để đây? Cái này cho tui hả?', 'sleepy', zh('这是给我的吗？', 'zhè shì gěi wǒ de ma')),
    me('Không. Gửi nhầm đấy.', 'back', zh('送错了。', 'sòng cuò le')),
    ca('Nhầm mà còn nóng hổi, lại đúng món tui thích vậy cô?', 'think'),
    me('Cái hộp nó tự giữ nóng. Cái món nó tự chọn. Đừng hỏi.', 'shy'),
    muc('Mình đi ngang thôi nha. Sao dưới đáy hộp có tên cậu ấy?', 'scorn'),
    me('Mực, con ra ngoài chơi đi.', 'nag'),
    ca('Thôi, cô đem về đi. Tui không đói đâu.', 'bored', zh('我不饿。', 'wǒ bù è')),
    tell('Bụng cậu ta kêu to tới mức bóng đèn chớp một cái.'),
    me('Thế con ăn cơm chưa?', 'nag', zh('你吃饭了吗？', 'nǐ chī fàn le ma')),
    ca('…Tui ăn mì hồi bốn giờ. Tính không cô?', 'sad'),
    me('Không tính. Mì là mì, cơm là cơm.', 'angry'),
    {
      ask: 'Cậu ta nhìn hộp cơm, rồi nhìn bạn. Bạn bảo gì?',
      answers: [
        ['Ăn đi, việc để mai', ca('Trời ơi, ngon quá.', 'munch', zh('很好吃。', 'hěn hǎo chī')), me('Đấy, mẹ nói rồi mà. Nhai từ từ.', 'proud')],
        ['Gửi nhầm thì trả lại', ca('Trả đâu bây giờ? Hộp này không ghi địa chỉ gửi.', 'think'), me('Thì về nhà ăn cơm, tiện trả hộp.', 'tender', zh('回家吃饭吧。', 'huí jiā chī fàn ba'))],
      ],
    },
    ca('Cô ơi, mai cô có gửi nhầm nữa không?', 'shy', zh('明天还会送错吗？', 'míng tiān hái huì sòng cuò ma')),
    me('Còn nhầm. Nhầm tới hôm con về đúng bữa thì thôi.', 'tender'),
    ca('Vậy… mai tui ráng về sớm. Sớm cỡ bảy giờ.', 'tender'),
    tell('Sáng sau, hộp cơm rửa sạch quay về. Trong hộp có mảnh giấy: “Đúng địa chỉ rồi ạ.”'),
  ],
  end: 'Có phần cơm phải ghi là gửi nhầm thì người ta mới dám nhận.',
}
