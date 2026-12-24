// Vực Hai Cửa. Gentle lines first, livelier ones after (see r1.ts).
import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Tu La Tranh Phần: grabs the lot, shouts about it, then finds he has too much and hands half back.
  42: {
    meet: ['Ghế này ta đây giành trước. …Thôi, ngồi ké.', 'Của ta hết! Cả cái kẻ kia cũng của ta!'],
    hello: [
      'Lại đây. Ta chừa cho một chỗ, chỗ bé thôi.',
      'Ta ôm cả đống, rơi mấy chữ. Nhặt đi.',
      'Chữ ngon để đấy, ta đây xí trước!',
      '{left} chữ mới à? Ta chia cho, ta phần to!',
    ],
    learned: [
      'Chữ đó ta định lấy… thôi, cho kẻ kia.',
      'Giữ cho chặt, đừng có đưa cho ta.',
      '{done} chữ rồi? Chừa ta với chứ!',
    ],
    run: [
      'Hung hăng thế này mới đáng đồng bọn.',
      'Giành hết phần đúng của ta rồi!',
      'Khoan! Để ta đúng một câu xem nào!',
    ],
    slip: [
      'Trượt thì trượt, vẫn của bọn ta.',
      'Chữ kia! Dám trêu người của ta à?',
      'Đưa đây, ta mắng nó một trận.',
    ],
    slips: [
      'Nghỉ đi, mấy chữ này ta canh cho.',
      'Chữ hỗn láo! Ta giật nó về cho!',
      'Để ta cắn nó một cái… ui, cứng quá.',
    ],
    done: [
      'Xong rồi à? Vương miện cho đấy, ta có thừa.',
      '{done} chữ phần kẻ kia, ta không giành. Gần như.',
      'Hết chữ mới rồi, thế ta giành cái ghế.',
    ],
    evening: [
      'Ta giữ sẵn một chữ. Lấy đi, kẻo ta đổi ý.',
      'Tối rồi mà chữ còn nguyên, ta ăn giờ!',
      '{left} chữ bơ vơ. Không lấy là ta lấy.',
    ],
    late: [
      'Chăn gối ta chiếm hết… thôi, chừa một cái.',
      'Đêm là của ta! Đi ngủ đi.',
      '{hour} giờ còn giành đêm với ta à? Ngủ!',
      'Ngủ đi, ta giành ca gác.',
    ],
    back: [
      'Phần ta để cho kẻ kia còn nguyên. Lạ chưa.',
      'Còn nhớ đường tới chỗ ta cơ à? Hừ, khá.',
      '{away} ngày ta giữ cái ghế, chả ai thèm giành.',
    ],
    thrown: [
      'Ôm cả ta à? …Cũng được, ôm chặt vào.',
      'Thả ta xuống! Đồ của ta rơi hết rồi!',
      'Dám giành ta đem đi? Chỉ ta được giành!',
      'Ta bay thì ai cũng phải nhìn!',
    ],
    idle: [
      'Ta có hai cái bút, thừa một. Này, cầm.',
      'Lại thừa nửa cái bánh. Kẻ kia ăn hộ đi.',
      '争: hai bàn tay giằng một món. Tay trên là ta.',
      'Của ta hết!',
      'Không ai nhìn ta à? Ta giành cái nhìn đấy!',
      '{due} thẻ này của ai? Không nhận là ta lấy.',
      'Cái này ta nhặt được. Của ai nào?',
    ],
  },
}
