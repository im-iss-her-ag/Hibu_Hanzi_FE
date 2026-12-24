// Viên ngọc tìm cả đời: the miner (77), who has looked for it all his life, and the young lady (68), who carries it.
import type { Line, Tale } from '../story'
import type { SoulMood } from '../../../soul/rig'

const who = (by: number) => (say: string, mood: SoulMood = 'idle', more?: Partial<Line>): Line => ({ by, mood, say, ...more })
const tell = (say: string, more?: Partial<Line>): Line => ({ by: null, say, ...more })
const tho = who(77)
const ngoc = who(68)

export const TALE: Tale = {
  beats: [
    tell('Thợ Mỏ đào tới một lớp đất toàn vỏ sò. Xưa kia chỗ này là đáy biển.'),
    tho('Có hàng! Lần này chắc chắn không phải đá.', 'cheer', { zh: '有东西！', py: 'yǒu dōng xi' }),
    tell('Cuốc chạm một mảnh vỏ trai to bằng cái mâm. Vỏ hé ra một khe.'),
    ngoc('Cấm động vào. Bổn tiểu thư đang nằm nghỉ.', 'scorn', { zh: '别动！', py: 'bié dòng' }),
    tho('Tưởng đá, hoá ra người. Cô có thấy viên ngọc to nhất đời không? Tui kiếm cả đời.', 'think'),
    ngoc('Viên ấy ở đây. Cho phép nhìn ba giây. Chỉ nhìn, không sờ.', 'proud'),
    tell('Vỏ mở bung. Đèn mũ rọi vào, cả đường hầm sáng trắng lên.', { turn: true }),
    tho('Đẹp dữ thần. Đẹp hơn mọi thứ tui từng mơ.', 'tender', { zh: '很漂亮。', py: 'hěn piào liang' }),
    ngoc('Nặng lắm. Ngày nào cũng phải ôm cái nặng này.', 'sad', { zh: '很重。', py: 'hěn zhòng' }),
    ngoc('Hồi đầu chỉ là hạt cát làm rát. Gói nó lại cho đỡ đau, gói mãi thành ra thế.', 'tender'),
    tho('Để tui xách giùm cho. Tui quen vác đá rồi.', 'happy', { zh: '我帮你拿。', py: 'wǒ bāng nǐ ná' }),
    {
      ask: 'Cô Ngọc liếc sang bạn, chờ ý kiến. Bạn nói gì?',
      answers: [
        ['Đưa anh ấy cầm một lát', ngoc('Cho phép cầm. Làm rơi là đền cả biển.', 'pout', { zh: '给你。', py: 'gěi nǐ' }), tho('Ủa, ấm ran. Tui tưởng ngọc phải lạnh chớ.', 'oops')],
        ['Để cô giữ, soi đèn thôi', tho('Ừ, tui hổng cầm. Tui soi đèn, cô khỏi phải canh trong tối.', 'happy', { zh: '好，我不拿。', py: 'hǎo wǒ bù ná' }), ngoc('Cái đèn thì… được phép soi. Đừng tắt.', 'shy')],
      ],
    },
    tell('Tiểu Thư ngả đầu vào vỏ. Không hiểu sao lần này ngủ được.'),
    tho('Ngủ đi cô. Tui canh, khỏi ai sờ.', 'tender'),
    tho('Đào cả đời kiếm thứ này. Kiếm được rồi, việc duy nhất là đứng im cho người ta ngủ.', 'idle'),
    ngoc('Cảm ơn. Đúng một lần. Đừng đòi thêm.', 'sleep', { zh: '谢谢。', py: 'xiè xie' }),
    tell('Đèn mũ vẫn sáng. Cuốc nằm dưới đất, không ai đụng tới nữa.'),
  ],
  end: 'Có thứ người này tìm cả đời, người kia chỉ mong được đặt xuống một lát.',
}
