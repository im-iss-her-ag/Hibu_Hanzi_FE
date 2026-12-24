// Cùng một chữ Tâm: Võ Tăng Nhẫn and Tu La Nộ (bible, section 10).
import type { SoulMood } from '../../../soul/rig'
import type { Line, Speaker, Tale } from '../story'

const tell = (say: string, more?: Partial<Line>): Line => ({ by: null, say, ...more })
const who = (by: Speaker) => (say: string, mood: SoulMood = 'idle', more?: Partial<Line>): Line => ({ by, mood, say, ...more })
const zh = (zh: string, py: string): Partial<Line> => ({ zh, py })
const muc = who(0)
const nhan = who(45)
const no = who(46)

export const TALE: Tale = {
  beats: [
    tell('Sát bức tường chung của hai cánh cổng, một thùng nước nằm chỏng chơ.'),
    nhan('Một… hai… Không sao. Nước chỉ đi chơi xa thôi. Ba…', 'own'),
    no('ĐỨA NÀO ĐÁNH ANH? KHAI RA!', 'angry', zh('谁打你了？', 'shéi dǎ nǐ le')),
    nhan('Bần tăng không sao.', 'idle', zh('我没事。', 'wǒ méi shì')),
    muc('Mình thề là không đụng cái thùng. Đụng có tí xíu thôi.', 'shy'),
    no('TẠI HÒN ĐÁ KIA! NÓ NẰM ĐÚNG CHỖ ĐÁNG NGỜ!', 'own'),
    tell('Tu La Nộ đấm hòn đá một cú trời giáng. Hòn đá vẫn là hòn đá.'),
    no('…Ui.', 'sad'),
    nhan('Tay đệ làm sao thế kia?', 'think', zh('你的手怎么了？', 'nǐ de shǒu zěn me le')),
    no('BẢN TU LA KHÔNG HỀ GIẬN!', 'pout', zh('我没生气！', 'wǒ méi shēng qì')),
    nhan('Hỏi tay, đệ trả lời giận. Không sao. Bần tăng đợi.', 'happy'),
    {
      ask: 'Nắm tay Tu La Nộ đỏ lựng. Bạn làm gì?',
      answers: [
        ['Thổi giùm một hơi', no('…Nhẹ thôi. Không phải đau. Chỉ là nó hơi nóng.', 'shy'), nhan('Vị thí chủ này thổi khéo. Bần tăng toàn thổi trật.', 'tender')],
        ['Múc gáo nước còn sót', nhan('Còn đúng một gáo. Vừa đủ ngâm một nắm tay.', 'happy'), no('…Xèo. Mát. Đừng ai nhìn.', 'shy')],
      ],
    },
    tell('Trời tối. Hai cánh cổng khép lại, chỉ còn tiếng nước giếng.', { turn: true }),
    nhan('Uống nước đi.', 'tender', zh('喝水吧。', 'hē shuǐ ba')),
    no('Đá làm đổ nước của anh mà anh còn cười. Anh chẳng biết giận.', 'think'),
    nhan('Bần tăng cũng giận chứ.', 'own', zh('我也生气。', 'wǒ yě shēng qì')),
    tell('Tu La Nộ ngẩn ra. Ngọn lửa trên đầu đứng im phăng phắc.'),
    nhan('Mười năm nay có đệ giận hộ, bần tăng mới đếm kịp tới mười.', 'tender'),
    no('…Thì người một nhà mà.', 'shy', zh('我们是一家人。', 'wǒ men shì yī jiā rén')),
    nhan('Một… Thôi. Tối nay khỏi đếm.', 'happy'),
    tell('Dưới chân tường, một người múc nước, một người thổi tay. Không ai nói thêm.'),
  ],
  end: 'Cùng một chữ tâm ở dưới: có người giận hộ, nên người kia nhịn được.',
}
