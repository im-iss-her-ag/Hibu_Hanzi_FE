// Vực Trời. Gentle lines first, livelier ones after (see r1.ts).
import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Chị Nguyệt: quiet, unhurried, lit by borrowed light she would like to give back.
  82: {
    meet: ['Chào người thức khuya. Nguyệt cũng hay thức.', 'Dịch sang một tí, cho Nguyệt ngồi cùng nhé.'],
    hello: [
      'Nguyệt vén mây ra rồi, mời vào.',
      'Đọc chậm như mây trôi cũng được.',
      'Trời đang quang, chữ nào cũng nhìn rõ.',
      'Hôm nay {left} chữ. Cứ thong thả, trăng lên cũng chậm.',
    ],
    learned: [
      'Thêm một chữ, trăng đầy thêm một tí.',
      'Chữ ấy hửng lên rồi, Nguyệt thấy mà.',
      '{done} chữ. Đầy dần lên, như trăng đầu tháng.',
    ],
    run: [
      'Trăng cũng phải ngoái nhìn.',
      'Lặng lẽ mà giỏi, Nguyệt thích thế.',
      'Sáng quá, Nguyệt phải nép sang một bên.',
      'Hôm nay người thức khuya sáng hơn cả trăng.',
    ],
    slip: [
      'Khuyết một góc rồi sẽ tròn lại.',
      'Mây che thôi, lát chữ lại ló.',
      'Nguyệt cũng tối nửa mặt suốt đấy thôi.',
    ],
    slips: [
      'Mây dày quá, ta đợi chút.',
      'Đêm mù trời. Nghỉ một lát nhé.',
      'Có đêm mờ cả trời, đâu phải tại mắt.',
      'Chữ này giấu mặt kỹ quá, để Nguyệt soi.',
    ],
    done: [
      'Tròn vành vạnh rồi. Để yên đó cho đẹp.',
      'Xong rồi. Để Nguyệt kéo mây làm chăn nhé.',
      '{done} chữ, vầng này sáng vừa đủ đọc.',
    ],
    evening: [
      'Đèn phố lên rồi, một chữ cho đêm ấm.',
      'Ngoài hiên mát lắm, ra đây đọc một chữ.',
      '{hour} giờ. Nguyệt mọc rồi, chữ còn đợi.',
    ],
    late: [
      'Muộn rồi, nhắm mắt thôi nhé.',
      'Nguyệt trông chữ cho. Ngủ đi.',
      'Thức cùng Nguyệt thì vui, nhưng mai mệt đấy.',
      '{hour} giờ đêm rồi, người thức khuya ngủ đi.',
    ],
    back: [
      'May quá, lại có người ngồi cùng Nguyệt rồi.',
      'Trăng khuất rồi trăng lại lên. Chào nhé.',
      '{away} đêm liền Nguyệt vẫn để sáng chỗ này.',
    ],
    thrown: [
      'Trăng mà cũng đem ném được à.',
      'Nhẹ thôi, Nguyệt ngồi liềm chưa vững.',
      'Đừng quăng, lỡ Nguyệt rơi xuống giếng.',
      'Ôi, trăng cũng biết chóng mặt đấy.',
    ],
    idle: [
      'Nguyệt chẳng vội, trời vẫn quay đều.',
      'Tròn hay khuyết là tại mây cả.',
      'Cứ yên thế này thôi, Nguyệt thích lắm.',
      '月 là trăng, cũng là tháng. Nguyệt làm hai việc.',
      'Ánh này Nguyệt mượn tạm, cứ dùng thoải mái.',
      'Ai đánh rơi chút sáng này không? Nguyệt trả.',
      'Có {due} thẻ đang mờ, ta lau cho sáng nhé.',
    ],
  },
}
