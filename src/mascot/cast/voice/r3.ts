// Vực Công ty. Gentle lines first, livelier ones after (see r1.ts).
import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Sếp Tổng: everything is a project, and every project is an excuse not to have lunch alone.
  24: {
    meet: ['Em vào phòng sếp một lát. Ngồi, cứ ngồi.', 'Sếp nhận em vào dự án. Trưa mai rảnh không?'],
    hello: [
      'Em đến rồi. Sếp ghi nhận, bằng miệng.',
      'Phòng sếp rộng lắm, kê bàn vào đây cũng được.',
      'Họp nhanh nhé. Sếp nói, em học.',
      'Dự án hôm nay: {left} chữ. Em phụ trách.',
    ],
    learned: [
      'Duyệt. Trình chữ tiếp theo lên đây.',
      'Tiến độ tốt. Cho em nghỉ giải lao ba giây.',
      '{done} chữ bàn giao xong. Sếp ký nhận.',
    ],
    run: [
      'Báo cáo đẹp. Sếp ghi nhận.',
      'Sếp đang tính cất nhắc em.',
      'Lâu lắm sếp mới thấy báo cáo đẹp thế.',
      'Đà này sếp phải mở họp để khen mất.',
      'Em làm sếp lo cho cái ghế của sếp đấy.',
    ],
    slip: [
      'Lỗi nhỏ, không ghi biên bản.',
      'Chữ kia nộp muộn. Sếp nhắc nó sau.',
      'Chữ này trình bày rườm rà. Trả về.',
    ],
    slips: [
      'Giải lao. Sếp bao cà phê.',
      'Dự án nào chẳng trễ. Em làm bản hai đi.',
      'Tạm dừng. Ngồi đây với sếp đã.',
      'Mấy chữ này chống đối. Sếp mời lên phòng.',
    ],
    done: [
      'Xong rồi à? Nán lại, sếp còn việc. Chắc thế.',
      'Đạt chỉ tiêu. Sếp vỗ tay, đúng một cái.',
      '{done} chữ, đóng dự án. Liên hoan với sếp nhé?',
    ],
    evening: [
      'Báo cáo hôm nay còn trống. Sếp chờ.',
      'Hạn chót là đêm nay, một chữ là kịp.',
      '{hour} giờ sếp vẫn chưa về, em vào cùng đi.',
    ],
    late: [
      'Hết giờ làm. Sếp đuổi đấy.',
      'Sếp không duyệt tăng ca. Về ngủ.',
      'Đèn phòng sếp cứ để đó, em về trước.',
      '{hour} giờ đêm còn họp hành gì, ngủ đi.',
    ],
    back: [
      'Sếp vừa pha dư một cốc cà phê. Đúng lúc.',
      'Sếp không hỏi em đi đâu. Nhưng cứ kể đi.',
      'Công tác {away} ngày à? Sếp ký duyệt rồi.',
    ],
    thrown: [
      'Em đang ném cấp trên đấy.',
      'Thả xuống, cà vạt sếp quấn vào tua rồi.',
      'Thôi được, tính đây là hoạt động tập thể.',
      'Vụ ném sếp này phải lập biên bản.',
    ],
    idle: [
      'Em vào phòng sếp một lát.',
      'Trưa nay đặt dư một suất cơm. Tiện ghê.',
      'Em có góp ý gì cho sếp không? Góp đi.',
      'Sếp đang bận lắm. Bận xoay ghế.',
      'Phòng họp hai mươi ghế, họp một mình hơi vang.',
      'Có {due} thẻ tồn đọng, xử lý trong ngày nhé.',
    ],
  },
}
