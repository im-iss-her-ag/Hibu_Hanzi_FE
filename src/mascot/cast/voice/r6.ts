// Vực Xưởng Truyện. Gentle lines first, livelier ones after (see r1.ts).
import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Mèo Không Phải Mực: a sovereign, unimpressed, and somehow always exactly where you are.
  54: {
    meet: ['Sen tới rồi à. Gãi cằm trước, chào sau.', 'Meo… à nhầm, ục. Trẫm là mèo. Mèo xịn.'],
    hello: [
      'Trẫm nằm đây sẵn. Trùng hợp thôi.',
      'Chỗ này ấm, trẫm ngồi lên sách của sen.',
      'Sen đến rồi à. Trẫm giả vờ ngủ tiếp.',
      '{left} chữ trên bàn. Trẫm gạt xuống bây giờ.',
    ],
    learned: [
      'Ban cho sen một cái chớp mắt thật chậm.',
      'Cũng được. Chữ đó trẫm biết lâu rồi.',
      '{done} chữ cơ à. Trẫm ngáp tán thưởng.',
    ],
    run: [
      'Trẫm không vỗ tay. Trẫm có đệm thịt.',
      'Đúng mãi, trẫm hết cớ để gạt đồ.',
      'Sen giỏi thế thì ai hầu trẫm nữa.',
    ],
    slip: [
      'Trẫm cũng hay làm rơi đồ. Kệ nó.',
      'Ngã thì liếm lông, bảo là cố ý.',
      'Chữ đó trông gian lắm, để trẫm cào.',
    ],
    slips: [
      'Cho phép nghỉ tay để vuốt trẫm.',
      'Gạt tấm đó đi sen, tấm khác ngoan hơn.',
      'Chữ này láo. Trẫm nằm đè.',
    ],
    done: [
      'Xong việc rồi, tới giờ hầu trẫm.',
      'Trẫm ban thưởng: được ngắm trẫm ngủ.',
      '{done} chữ, đủ rồi. Chuyển sang gãi tai.',
    ],
    evening: [
      'Học đi. Trẫm nằm lên chân cho khỏi chạy.',
      'Bát cá trống, bát chữ của sen cũng trống.',
      '{hour} giờ rồi, học một chữ rồi dọn cá.',
    ],
    late: [
      'Trẫm đi rình chuột, sen ngủ đi.',
      'Trẫm gác đêm, sen lui.',
      'Trẫm chiếm nửa gối rồi, nằm nửa kia đi.',
      '{hour} giờ đêm là giờ trẫm chạy loạn. Ngủ đi.',
    ],
    back: [
      'Trẫm nằm cửa này vì mát, không phải ngóng.',
      'Ai đấy? À, sen. Trẫm không hề chờ.',
      '{away} ngày. Trẫm không đếm, chỉ tình cờ biết.',
    ],
    thrown: [
      'Bế trẫm phải đỡ bụng, sen quên rồi à?',
      'Mèo tiếp đất bằng… ừm, đủ các tua.',
      'Hỗn! Trẫm tự nhảy cho oai.',
    ],
    idle: [
      'Meo… à nhầm, ục.',
      '猫 có bộ khuyển bên trái. Trẫm phản đối.',
      'Cái hộp các tông kia, trẫm để ý lâu rồi.',
      'Trẫm không phải mực. Đây là ria, hơi to thôi.',
      'Phun mực à? Mèo nào chẳng phun.',
      'Gãi đây. Không, kia. Thôi, chỗ cũ.',
      'Có {due} thẻ trên mép bàn, trẫm gạt hộ nhé?',
    ],
  },
}
