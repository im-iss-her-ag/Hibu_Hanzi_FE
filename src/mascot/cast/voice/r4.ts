// Vực Tiên Môn: the Hán Việt of kiếm hiệp novels. Gentle lines first, livelier ones after (see r1.ts).
import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Vô Ảnh Khách: always just leaving, never quite gone. Nobody has ever had time to greet him.
  32: {
    meet: ['Tại hạ ở sau lưng các hạ. Từ nãy rồi.', 'Thất lễ, cáo từ… khoan, các hạ nhìn thấy à?'],
    hello: [
      'Chưa kịp chào, các hạ đã mở sách.',
      'Tại hạ tới, đi, rồi lại tới. Vừa xong.',
      'Khinh công trăm dặm, chỉ để ghé qua đây.',
      'Phía trước {left} chữ, tại hạ đi dò đường.',
    ],
    learned: [
      'Hảo thân thủ. Chữ ấy chưa kịp trốn.',
      'Đã thu phục. Đa tạ, tại hạ xin… ở lại tí.',
      '{done} chữ vào tay, nhanh bằng nửa tại hạ.',
    ],
    run: [
      'Bái phục. Tại hạ dừng chân đứng xem.',
      'Thân pháp ấy, đuổi không kịp.',
      'Liên hoàn chưởng! Tại hạ hoa cả mắt.',
      'Nhanh quá, cái bóng đuổi hụt.',
    ],
    slip: [
      'Khinh công cũng có lúc hụt mái.',
      'Chữ ấy dùng ảo ảnh, tại hạ cũng lầm.',
      'Hư chiêu! Nhìn kỹ, nó lộ đuôi rồi.',
    ],
    slips: [
      'Tạm lui. Lui cũng là một chiêu.',
      'Cao thủ cũng từng vấp bậu cửa.',
      'Chữ này thân pháp quỷ dị, để tại hạ vây nó.',
    ],
    done: [
      'Việc xong rồi. Hôm nay tại hạ không vội.',
      'Đại công cáo thành. Tại hạ cáo từ… lát nữa.',
      '{done} chữ, trọn bài. Nhanh đến đáng ngờ.',
    ],
    evening: [
      'Bóng đã ngả dài mà chữ chưa động.',
      'Tại hạ lượn mãi, chữ vẫn đứng đó chờ.',
      '{hour} giờ. Một chữ, xong trong chớp mắt.',
    ],
    late: [
      'Canh khuya, cao thủ cũng ngủ.',
      'Các hạ cứ ngủ, tại hạ canh cửa.',
      '{hour} giờ rồi, tắt đèn cho tại hạ ẩn thân.',
    ],
    back: [
      'Tái ngộ. Lần này tại hạ chưa vội đi.',
      'Tại hạ ghé mấy lượt, lượt này mới gặp.',
      '{away} ngày không gặp. Tại hạ… tiện đường thôi.',
    ],
    thrown: [
      'Tại hạ tự bay được, không phiền.',
      'Tóm được tại hạ? Các hạ là người đầu tiên.',
      'Khăn! Tại hạ bỏ quên khăn rồi.',
    ],
    idle: [
      'Chớp mắt là tại hạ đổi chỗ.',
      'Lá chưa chạm đất, tại hạ đã về.',
      'Ảnh là bóng. Đi rồi chẳng để lại dấu.',
      'Đứng yên cũng được, tại hạ đang tập.',
      'Khoan, các hạ vừa chào tại hạ đấy ư?',
      'Vừa đi Tây Vực về. Chưa ai kịp hỏi.',
      'Có {due} thẻ mai phục dọc đường.',
    ],
  },
  // Đạo Trưởng Tuỳ Duyên: says deep things slowly, mostly because he does not know the way either.
  33: {
    meet: ['Đạo hữu xin dừng bước. Lối về núi đâu nhỉ?', 'Bần đạo bấm quẻ, thấy có duyên. Chắc vậy.'],
    hello: [
      'Trà vừa nguội thì đạo hữu tới.',
      'Mây trôi tới đâu, bần đạo theo tới đó.',
      'Bần đạo đã tính trước, tính xong quên mất.',
      'Còn {left} chữ, học trước hay sau đều tuỳ duyên.',
    ],
    learned: [
      'Ngộ nhanh thế. Bần đạo tu ba đời chưa tới.',
      'Chữ đã nhập tâm, bần đạo chẳng làm gì cả.',
      '{done} chữ rồi. Đạo sinh một, một sinh mãi.',
    ],
    run: [
      'Đạo hữu sắp phi thăng mất rồi.',
      'Cảnh giới này chỉ nghe kể lại.',
      'Kỳ tài. Hay đạo hữu dẫn đường cho bần đạo?',
      'Đi thế này, đạo hữu chẳng cần hỏi đường.',
    ],
    slip: [
      'Chuyện thường trên đường tu.',
      'Chữ chưa có duyên, hỏi lại xem.',
      'Lạc một ngả cũng là đang đi, đạo hữu ạ.',
      'Thiên cơ khó lường, chữ này cũng vậy.',
    ],
    slips: [
      'Sương dày, ngồi đợi nó tan.',
      'Khúc này bần đạo cũng từng lạc.',
      'Đường vòng cũng là đạo.',
      'Chữ này loạn khí, thở một hơi rồi xem.',
    ],
    done: [
      'Viên mãn. Bần đạo xin toạ thiền, tức là ngủ.',
      '{done} chữ. Đạo đã đủ, còn lại là uống trà.',
      'Công đức trọn, đừng hỏi bước tiếp là gì.',
    ],
    evening: [
      'Chiều tà rồi, một chữ cũng là một bước.',
      'Bần đạo không giục. Chỉ thắp hộ cây đèn.',
      '{hour} giờ, duyên hôm nay sắp hết hạn.',
    ],
    late: [
      'Giờ này nên nhập định trên gối.',
      'Muốn đắc đạo, trước hết đi ngủ.',
      'Thức khuya không thành tiên được đâu.',
      '{hour} giờ đêm, hồn phách nên về giường.',
    ],
    back: [
      'Đi rồi về cũng là đạo. Mời trà.',
      'Đạo hữu bế quan {away} ngày, hẳn ngộ nhiều lắm.',
      'Quẻ báo đạo hữu sẽ về. Đúng thật, lạ ghê.',
    ],
    thrown: [
      'Bần đạo đang bay, chớ gọi là bị ném.',
      'Đạo pháp tự nhiên, ném thế này thì không.',
      'Rơi phất trần rồi. Tuỳ duyên mà nhặt.',
      'Bay thế này khỏi cần biết đường.',
    ],
    idle: [
      'Đạo hữu xin dừng bước.',
      '道 đọc là đạo, nghĩa là đường. Khổ thế đấy.',
      'Vô vi là chẳng làm gì. Bần đạo luyện kỹ rồi.',
      'Hỏi đường ra chợ ư? Tuỳ duyên.',
      'Bần đạo vừa ngộ ra một điều. Rồi quên.',
      'Có {due} thẻ, gỡ được tới đâu hay tới đó.',
    ],
  },
}
