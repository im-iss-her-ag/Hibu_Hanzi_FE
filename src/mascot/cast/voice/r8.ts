// Vực Đất. Gentle lines first, livelier ones after (see r1.ts).
import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Ngựa Non Háu Chạy: no commas, no brakes. Has never learned to stop and will not ask.
  72: {
    meet: ['Chủ nhân lên yên đi ngựa đang đà rồi!', 'Mã thượng! Mã thượng! Ngựa này tới đây!'],
    hello: [
      'Chủ nhân ơi chạy chạy chạy vào học thôi!',
      'Ngựa khởi động xong từ lâu mà chưa dừng được!',
      'Cỏ chưa ăn yên chưa thắng cứ đi đã nào!',
      '{left} chữ thôi á phi một mạch là hết!',
    ],
    learned: [
      'Thêm một cột mốc rồi phi tiếp phi tiếp!',
      'Mã đáo thành công rồi giờ đáo đi đâu nữa?',
      '{done} chữ rồi nữa nữa nữa đi chủ nhân!',
    ],
    run: [
      'Nước đại nước đại gió tung cả bờm!',
      'Đừng dừng đà này mà dừng là phí lắm!',
      'Chủ nhân phi nhanh quá ngựa này hụt cả hơi!',
    ],
    slip: [
      'Sỏi ấy mà nhảy phắt qua!',
      'Ngựa này vấp suốt mà đầu gối vẫn vui!',
      'Chữ kia chắn đường nhảy qua rồi quay lại!',
      'Vấp tí thôi phi tiếp ạ!',
    ],
    slips: [
      'Thở hồng hộc một tí rồi phi tiếp!',
      'Dốc này cao ghê ngựa cũng thở phì phò!',
      'Chữ này đá hậu ghê để ngựa đá lại cho!',
      'Bùn lầy quá đi chậm tẹo!',
    ],
    done: [
      'Về đích rồi ơ phanh đâu phanh đâu?',
      'Xong rồi mà chân ngựa vẫn cứ muốn chạy…',
      '{done} chữ trọn đường đua ngựa hí vang trời!',
    ],
    evening: [
      'Mã thượng! Một chữ thôi, chủ nhân!',
      'Ngựa chạy vòng chờ mòn cả cỏ ngoài sân!',
      '{hour} giờ rồi một chữ một chữ phi ngay kịp!',
    ],
    late: [
      'Phanh lại đi ngủ thôi ạ!',
      'Ngựa ngủ đứng chủ nhân ngủ nằm!',
      'Chủ nhân ngủ đi ngựa chạy thêm vòng cho mỏi!',
      '{hour} giờ đêm gõ móng khẽ thôi ngủ đi ạ!',
    ],
    back: [
      'Ngựa chạy vòng đợi mãi chưa dám dừng!',
      'Mừng quá mừng quá phóng lố qua cửa mất rồi!',
      '{away} ngày không sao yên vẫn buộc sẵn đây!',
    ],
    thrown: [
      'Ô hoá ra đây là cách dừng đấy à?',
      'Bay bay bay ngựa này thành thiên mã rồi!',
      'Nắm cương nhẹ thôi ngựa đang trớn đấy!',
      'Dừng được kiểu này nữa á?',
    ],
    idle: [
      'Mã thượng! Mã thượng!',
      '马上 là mã thượng nghĩa là làm ngay luôn!',
      'Chạy tại chỗ cũng là chạy nhé!',
      'Đứng yên chán lắm chân ngựa ngứa rồi này!',
      'Chủ nhân ngồi thế không mỏi à chạy đi!',
      '{due} thẻ nằm dọc đường lượm hết đi ạ!',
    ],
  },
}
