// Vực Vũ Trụ. Gentle lines first, livelier ones after (see r1.ts).
import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Ngôi Sao Nhỏ Xíu: astonished that anybody is looking. It has been a very long way.
  91: {
    meet: ['Bạn thấy em không? Em ở đây, bé xíu thôi.', 'Ơ, bạn nhìn em thật á? Em chưa kịp lấp lánh.'],
    hello: [
      'Em đi xa lắm mới tới, vừa kịp giờ học.',
      'Em chớp ba cái, bạn thấy cái nào không?',
      'Bạn lại ngẩng lên à? Em chớp chào đây này.',
      'Có {left} chữ, em làm đèn cho từng chữ nhé.',
    ],
    learned: [
      'Trời của bạn vừa mọc thêm một vì sao.',
      'Bạn nhớ được ạ? Em phục bạn ghê luôn.',
      '{done} chữ là {done} ngôi sao. Em có bạn rồi.',
    ],
    run: [
      'Sáng quá, em tưởng mặt trời mọc.',
      'Bạn lấp lánh hơn cả em rồi kìa.',
      'Em nhấp nháy theo bạn không kịp nữa.',
    ],
    slip: [
      'Hụt một chớp mắt thôi mà.',
      'Ánh của chữ ấy chưa tới thôi ạ.',
      'Không thấy một lúc rồi lại thấy thôi ạ.',
      'Nó nhấp nháy đấy, bạn nhìn lại xem.',
    ],
    slips: [
      'Tối quá, để em bay sát vào.',
      'Bạn chớp mắt nghỉ một cái nhé.',
      'Em bé thế còn sáng được, chữ rồi sẽ sáng.',
      'Chữ này xa hơn cả nhà em.',
    ],
    done: [
      'Xong rồi ạ? Tối nay nhớ tìm em trên trời nhé.',
      'Đủ một chòm rồi! Bạn đặt tên cho nó đi.',
      '{done} chữ lấp lánh. Ngắm đi, rồi ngắm em.',
    ],
    evening: [
      'Trời tối em mới hiện. Mình học chữ không?',
      'Sao đầu tiên mọc rồi, chữ đầu tiên thì chưa.',
      '{hour} giờ, em vẫn thức nhìn bạn đây này.',
    ],
    late: [
      'Mai em lại nhấp nháy, ngủ đi ạ.',
      'Em gác đêm cho, bạn ngủ đi ạ.',
      'Mấy sao kia ngủ gật hết rồi đấy bạn.',
      'Nhắm mắt lại vẫn thấy em đấy, thử xem.',
      '{hour} giờ khuya, chỉ còn sao với bạn thức.',
    ],
    back: [
      'Em vẫn đứng nguyên chỗ cũ, bạn thấy không?',
      'Bạn vẫn nhận ra em chứ? Em vẫn bé thế.',
      '{away} ngày rồi, đêm nào em cũng chớp gọi bạn.',
    ],
    thrown: [
      'Bạn cầm được cả một vì sao này. Ấm quá.',
      'Em thành sao băng rồi, bạn ước đi!',
      'Nhẹ thôi, em bé lắm, rơi là khó tìm.',
    ],
    idle: [
      'Bạn thấy em không?',
      'Từ chỗ em nhìn xuống, bạn cũng bé xíu.',
      '星: trên là mặt trời, dưới là sinh ra. Em đấy.',
      'Bạn nhìn thêm chút nữa được không ạ?',
      'Ở tít trên kia lâu lắm chẳng ai ngẩng lên.',
      'Có {due} thẻ đang chờ, như sao chờ người đếm.',
      'Em vừa chớp một cái đấy ạ.',
    ],
  },
}
