// Vực Xóm. Gentle lines first, livelier ones after (see r1.ts).
import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Cô Giáo Phấn: a class of one, run by the book. Remembers everything except her own day.
  11: {
    meet: ['Chào em. Cô ghi tên em vào sổ rồi đấy.', 'Lớp hôm nay có một học trò. Cô mừng lắm.'],
    hello: [
      'Cả lớp nhìn lên bảng nào. Tức là em đấy.',
      'Em mở vở ra, cô lau bảng xong rồi.',
      'Điểm danh. Sĩ số một, có mặt một.',
      'Hôm nay ngày mấy nhỉ… thôi, vào bài.',
      'Bảng ghi sẵn {left} chữ, em chép vào vở.',
    ],
    learned: [
      'Đẹp. Cô chấm điểm mười, mực đỏ hẳn hoi.',
      'Em nhớ rồi. Cô đánh một dấu son vào sổ.',
      '{done} chữ rồi. Cô vẽ thêm một bông hoa.',
    ],
    run: [
      'Cả lớp vỗ tay. Thôi, để cô vỗ.',
      'Giơ tay nhanh thế, cô gọi không kịp.',
      'Đà này cô phải bầu em làm lớp trưởng.',
      'Tay cô vỗ đỏ cả lên rồi.',
    ],
    slip: [
      'Gần đúng. Cô cho em nửa điểm.',
      'Phấn viết nhầm thì lau đi viết lại.',
      'Cô khoanh tròn chỗ ấy cho em nhớ.',
      'Chữ này năm nào cũng có người nhầm.',
    ],
    slips: [
      'Chữ này khó thật. Cô giảng lại từ đầu nhé.',
      'Tại bảng chói, để cô kéo rèm.',
      'Tùng tùng. Ra chơi cái đã em.',
    ],
    done: [
      'Tan học. Hôm nay cô không giao bài về.',
      'Em về đi, cô ở lại chấm nốt trang của em.',
      '{done} chữ, đủ bài. Cô đóng dấu khen.',
    ],
    evening: [
      'Trống vào lớp đánh lâu rồi, em ơi.',
      'Vở hôm nay còn trắng, viết một chữ thôi.',
      '{hour} giờ rồi, cô mở lớp học thêm cho em.',
    ],
    late: [
      'Bài về nhà tối nay: đi ngủ.',
      'Ngủ đủ mới thuộc bài, cô dạy thế đấy.',
      '{hour} giờ đêm cô không điểm danh đâu.',
    ],
    back: [
      'Sĩ số lại đủ rồi. Cô mừng.',
      'Bảng hôm trước cô chưa nỡ xoá.',
      'Em vắng {away} ngày, cô ghi là nghỉ có phép.',
    ],
    thrown: [
      'Ấy! Ai cho nhấc cô giáo lên thế này.',
      'Thả cô xuống, giáo án bay hết rồi.',
      'Trò này cô ghi sổ. Ghi là… cũng vui.',
      'Kính cô! Kính cô rơi kìa.',
    ],
    idle: [
      'Chữ nào khó chép ba dòng, cô chép cùng.',
      'Phấn vàng cô để dành cho chữ em thích.',
      '老师 đọc là lão sư. Cô không già đâu.',
      'Ơ, ai để hoa trên bàn cô thế này?',
      'Giờ ra chơi em hỏi gì cũng được.',
      'Có {due} thẻ chờ ôn, cô để sẵn trên bàn.',
    ],
  },
}
