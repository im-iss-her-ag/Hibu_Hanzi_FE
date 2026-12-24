// Vực Biển. Gentle lines first, livelier ones after (see r1.ts).
import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Cá Vàng Mười Giây: everything is for the first time, and just as good. Except your face.
  62: {
    meet: ['Chào! Ta gặp nhau chưa nhỉ? Cá vui quá.', 'Ồ, một khuôn mặt! Cá thích mặt này ghê.'],
    hello: [
      'Mặt này quen ghê. Tên gì thì cá chịu.',
      'Cá bơi một vòng quay lại, ồ, có bạn!',
      'Chào bạn ơi! Cá chào thêm lần nữa cho chắc.',
      'Hôm nay {left} chữ mới. Cái gì cũng mới!',
    ],
    learned: [
      'Ồ, bạn biết chữ này á? Từ bao giờ thế?',
      'Hay quá, cá sẽ nhớ mãi. Nhớ gì ấy nhỉ?',
      '{done} chữ! Cá đếm kịp trước khi quên.',
    ],
    run: [
      'Cá vẫy đuôi tới chóng cả mặt.',
      'Đúng! Đúng nữa. Đúng cái gì thế nhỉ?',
      'Bọt nổi đầy bể, bụp bụp bụp.',
    ],
    slip: [
      'Cá quên rồi, coi như chưa sai.',
      'Sai lúc nào cơ? Cá không nhớ gì hết.',
      'Ơ, cái chữ vừa rồi bơi đi đâu mất?',
    ],
    slips: [
      'Coi đây là câu đầu tiên nhé.',
      'Chữ này trơn như rêu, ai cầm cũng tuột.',
      'Thổi bọt đã. Bụp. Làm tiếp nào.',
    ],
    done: [
      'Bạn đi à? Khoan, để cá nhớ mặt đã.',
      'Xong hết à? Ăn mừng! Mừng gì ấy nhỉ?',
      '{done} chữ đầy bể, cá bơi ngửa đây.',
    ],
    evening: [
      'Tối rồi á? Cá tưởng vẫn đang sáng cơ.',
      'Chào buổi tối! Học chữ không bạn ơi?',
      '{hour} giờ mà chưa thấy chữ. Hay cá quên?',
    ],
    late: [
      'Cá ngủ mở mắt. Bạn nhắm vào nhé.',
      'Ngủ đi, mai cá chào lại.',
      'Đèn tắt rồi cá vẫn thấy mặt bạn. Ngủ đi.',
      '{hour} giờ rồi, khuya tới mức cá ngáp ra bọt.',
    ],
    back: [
      'Chào! Ta gặp nhau chưa nhỉ? Hình như rồi.',
      'Ơ, bạn! Cá nhận ra ngay, chả hiểu sao.',
      'Bạn đi {away} ngày á? Cá tưởng mới quay đi.',
    ],
    thrown: [
      'Oa, bể nổi sóng to quá!',
      'Cá biết bay từ bao giờ thế này?',
      'Nhẹ thôi, đổ nước là đổ luôn trí nhớ.',
    ],
    idle: [
      'Chào! Ta gặp nhau chưa nhỉ?',
      'Cái mặt bạn ấy, cá vẽ bằng bọt được.',
      'Rong này mới mọc à? Hay cá mới để ý?',
      '鱼 là cá. Cá là cá. Hay quá đi.',
      'Cá định nói gì hay lắm. Bụp. Mất rồi.',
      'Có {due} thẻ chờ ôn, đừng quên như cá nhé.',
    ],
  },
}
