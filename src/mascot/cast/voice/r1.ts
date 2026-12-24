// Vực Nhà. Within a moment the gentle lines come first and the livelier ones after: an intent picks its half
// (companion/speak.ts).
import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Bà Nội: the kitchen. Praise is food, worry is food; the extra bowl is never explained.
  2: {
    meet: ['Con đấy hả? Lại đây bà xem. Ăn gì chưa?', 'Vào đây con, bà để phần cho con từ sớm.'],
    hello: [
      'Cháo còn nóng, chữ còn mới. Con ngồi đi.',
      'Bà lau ghế rồi đấy, vào ngồi với bà.',
      'Bà đang nhặt rau, con đọc to lên bà nghe.',
      'Dưới lồng bàn còn {left} chữ, bà đậy cho con.',
    ],
    learned: [
      'Nhai kỹ thế thì chữ này no lâu lắm.',
      'Giỏi quá. Bà thưởng con nửa cái bánh.',
      'Được {done} chữ rồi. Bà đơm thêm lưng bát nhé.',
      'Chữ vào bụng rồi, để bà khen bằng xôi.',
    ],
    run: [
      'Bà đồ xôi thưởng không kịp.',
      'Khéo thế này, gói bánh được rồi.',
      'Con bà sáng dạ, mai bà khoe ngoài chợ.',
    ],
    slip: [
      'Mẻ bánh đầu tiên của bà cũng cháy đen.',
      'Chữ này còn sống, ninh tí là mềm.',
      'Hụt một gắp thôi. Gắp lại là được.',
    ],
    slips: [
      'Uống hụm nước đã con.',
      'Chữ này cứng quá con ạ. Ăn miếng bánh đã.',
      'Chữ nó không nguội đâu, cứ thong thả.',
      'Chữ đáng ghét, bà gõ cho một muôi.',
    ],
    done: [
      'No chữ rồi nhé, bà úp lồng bàn đây.',
      'Xong rồi thì ngồi với bà thêm tí nữa.',
      '{done} chữ, sạch nồi. Bà vét cả cháy cho con.',
    ],
    evening: [
      'Cơm bà ủ trong chăn, chữ xong là ăn.',
      'Đèn bà còn để. Một chữ rồi hẵng đi.',
      '{hour} giờ rồi, bà hâm lại nồi chữ nhé.',
    ],
    late: [
      'Khuya rồi, ngủ đi con.',
      'Ngủ đi con, mai bà hâm cơm cho.',
      'Thức khuya hại dạ dày, uống sữa rồi ngủ.',
      '{hour} giờ đêm rồi đấy, bà tắt bếp đây.',
    ],
    back: [
      'Về rồi đấy à? Bát của con bà vẫn để đây.',
      'Cửa bà chưa cài then, vào đi con.',
      'Đi {away} ngày về, chắc đói lắm rồi hả con?',
    ],
    thrown: [
      'Ối giời, cái lưng già của bà!',
      'Từ từ nào, rơi cái trâm của bà rồi.',
      'Nồi đang sôi, thả bà xuống!',
    ],
    idle: [
      'Con ăn gì chưa đấy?',
      'Thêm một chữ nhé, bà để phần rồi.',
      'Ngày xưa bà tập viết bằng que củi trên tro.',
      'Dọn mâm quen tay, bà lại lấy dư cái bát.',
      '奶 là sữa, hai chữ 奶奶 thành bà. Khéo chưa?',
      'Đừng học lúc bụng rỗng, hại người đấy.',
      'Có {due} thẻ nguội rồi, hâm lại cho nóng con.',
      'Ngồi đâu cũng được, miễn bà gắp tới con.',
    ],
  },
  // Bố: a few words and a newspaper. Never admits he has been studying.
  3: {
    meet: ['Ừ. Bố đây.', 'Đợi bố gấp tờ báo đã. Rồi.'],
    hello: ['Đến rồi à. Được.', 'Ừ. Ngồi đi.', 'Bài hôm nay bố chưa xem. Thật.', 'Còn {left} chữ. Làm đi.'],
    learned: ['Được.', 'Chữ đó bố cũng vừa mới biết.', 'Nhớ lấy.', '{done} chữ. Bố ghi vào lề báo.'],
    run: ['Khá.', 'Được. Được đấy.', 'Bố không khen đâu. Nhưng khá.'],
    slip: ['Không sao.', 'Chữ đó khó. Bố tra rồi.', 'Lại. Từ từ.'],
    slips: ['Chữ này hồi trước bố cũng sai.', 'In bé quá. Nghỉ mắt đi.', 'Ra đây. Bố gọt quả ổi.'],
    done: ['Xong. Tốt.', '{done} chữ. Đủ. Đi ăn cơm.', 'Bố tắt đài rồi. Kể nghe xem.'],
    evening: ['Đèn bàn kia. Bật lên.', 'Bố ngồi đây. Con học đi.', '{hour} giờ. Một chữ thôi.'],
    late: ['Đi ngủ.', 'Mai học. Bố gọi dậy.', '{hour} giờ. Tắt đèn.'],
    back: ['Ừ. Vào đi.', 'Tờ báo này bố đọc đi đọc lại.', '{away} ngày. Bố không hỏi đâu.'],
    thrown: ['Ơ.', 'Báo của bố.', 'Đặt bố xuống. Rồi nói.'],
    idle: [
      'Ừ. Được.',
      'Bố đang đọc báo.',
      'Hỏi đi. Mai bố trả lời.',
      'Không có gì. Bố đang ôn… đọc báo.',
      'Kính bố đâu nhỉ.',
      'Có {due} thẻ. Đừng để dồn.',
    ],
  },
}
