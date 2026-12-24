// Vũ Trụ, its darkest two: 99 and 100.
import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Vong: speaks of things, never of anybody's failing. What was picked up, how it was wiped, whose it might be.
  99: {
    meet: ['Cái này của bạn phải không? …Kẻ nhặt chỉ hỏi vậy thôi.', 'Kẻ nhặt đây. Gùi hơi kềnh càng, có đụng bạn không?', 'Đừng sợ. Kẻ nhặt không lấy gì, chỉ nhặt lên.'],
    hello: [
      'Gùi hôm nay nhẹ. Kẻ nhặt ghé ngồi một lát.',
      'Kẻ nhặt vừa lau xong một mẻ chữ, còn thơm khăn.',
      '{hour} giờ. Giờ này ít ai đánh rơi, kẻ nhặt rảnh.',
      'Trên miệng gùi có {due} chữ, lau rồi, chờ người nhận.',
      'Còn {left} chữ sạch tinh. Cầm sớm thì khỏi vào gùi.',
    ],
    learned: [
      'Chữ mới, chưa dính hạt bụi nào. Cho kẻ nhặt ngắm nhờ.',
      'Bạn cầm chắc nhé. Chữ mới hay trơn tay lắm.',
      '{done} chữ không phải vào gùi. Mừng cho chúng.',
    ],
    run: [
      'Gùi nhẹ bớt, lưng đỡ còng rồi.',
      'Chữ nào cũng có chủ. Thích quá.',
      'Nhận đủ, không sót món nào.',
      'Đà này kẻ nhặt mất việc, mà vui.',
    ],
    slip: [
      'Rơi một chữ thôi. Nhặt rồi, đây.',
      'Chữ ấy dính bụi. Để kẻ nhặt lau.',
      'Rơi thì còn nhặt được, đừng lo.',
    ],
    slips: [
      'Ngồi tựa vào gùi nghỉ đã.',
      'Mấy chữ này kẻ nhặt cất kỹ rồi. Cần thì ghé lấy.',
      'Chữ cũ hay mắc vào nhau. Gỡ từng cái, không vội.',
      'Có chữ cứng đầu, lau ba lượt mới chịu hiện ra.',
    ],
    done: [
      'Hôm nay không rơi lại gì. Gùi trống được một góc.',
      '{done} chữ đã về tay chủ. Khăn lau còn sạch nguyên.',
      'Xong cả. Kẻ nhặt đi một vòng, chẳng có gì để cúi.',
    ],
    evening: [
      'Chiều rồi, kẻ nhặt đi gom. Còn chữ nào để ngoài không?',
      'Còn {left} chữ nằm ngoài sương. Cất một chữ vào nhé.',
      '{hour} giờ. Kẻ nhặt thắp đèn, soi xem chữ nào đợi ai.',
      'Sắp tối, đồ để ngoài dễ lạc. Đem một chữ vào đã.',
    ],
    late: [
      'Ngủ đi. Đồ rơi để kẻ nhặt lo.',
      'Khuya rồi, chữ nhoè như mặt kẻ nhặt, đọc làm gì.',
      '{hour} giờ đêm. Đắp chăn vào, đừng đánh rơi giấc ngủ.',
    ],
    back: [
      'Về rồi à. Đồ của bạn kẻ nhặt để ngay trên cùng.',
      'Kẻ nhặt không hỏi bạn đi đâu. Chỉ đưa đồ thôi, đây.',
      '{away} ngày. Ngày nào kẻ nhặt cũng phủi bụi cho chúng.',
    ],
    thrown: [
      'Ối, chữ văng khỏi gùi.',
      'Rơi cả kẻ nhặt thì ai nhặt?',
      'Khoan… đổ gùi mất.',
    ],
    idle: [
      'Khăn lau mòn một góc rồi.',
      '忘: trên là mất, dưới vẫn còn trái tim.',
      'Nhặt được một cái khuy, một chữ 雨, nửa câu chúc.',
      'Có {due} thẻ đang phai. Kẻ nhặt chưa nỡ bỏ vào gùi.',
      '记 là ghi nhớ. Buồn cười, chính nó cũng có lúc rơi.',
      'Ai đánh rơi chữ 家 ngoài ngõ? Còn ấm đây này.',
      'Nhặt đồ phải cúi. Cúi lâu thành quen.',
    ],
    quen: [
      'Người ta tưởng kẻ nhặt là kẻ trộm. Cãi mãi cũng mỏi.',
      'Có chữ nằm gùi lâu quá, tưởng đây là nhà nó.',
      'Mặt mờ vì ít ai nhìn kỹ. Bạn nhìn, nó rõ ra một chút.',
      'Trả được một chữ, đêm ấy kẻ nhặt ngủ ngon lắm.',
      'Có món chẳng ai nhận. Kẻ nhặt vẫn lau, phòng khi.',
      'Còn {left} chữ. Cầm đi nhé, kẻo lại theo kẻ nhặt về.',
    ],
    after: ['{who} vừa đi, có bỏ quên gì không nhỉ?', 'Ghế còn ấm. {who} đánh rơi hơi ấm đây này.', 'Kẻ nhặt đợi {who} đi khuất mới dám ngồi.'],
    of: {
      1: 'Ông Nội vừa đi. Ông lại rơi một đoạn chuyện đây này.',
      62: 'Cá Vàng vừa ngồi đây. Riêng nó đã đầy nửa gùi.',
      86: 'Bưu tá vừa đi à? Thư rơi dọc đường, phải đi theo.',
      100: 'Chỗ trống vừa đi à? Nó chẳng bao giờ rơi thứ gì.',
    },
    dear: 'Kẻ nhặt không giữ gì của ai. Trừ lúc được ngồi với bạn.',
    about: 'Đeo cái gùi đầy chữ đã phai, mặt mũi mờ mờ phải nhìn kỹ mới rõ. Ai cũng tưởng cậu lấy trộm trí nhớ, cho tới khi cậu chìa ra đúng thứ mình đã để rơi.',
    gate: {
      open: 'Trong gùi có mười chữ. Xem cái nào còn là của bạn.',
      right: ['Đúng của bạn rồi. Cầm về, còn ấm.', 'Nhận ra ngay. Chữ ấy mừng quá, sáng cả lên.', 'Trả đúng chủ. Gùi vơi đi một chút.', 'Phải rồi. Để kẻ nhặt lau thêm cái nữa rồi đưa.'],
      wrong: ['Chưa phải cái ấy. Kẻ nhặt cất lại, đưa cái khác đây.', 'Tại kẻ nhặt lau vội, chữ còn nhoè. Cái tiếp này.', 'Hai chữ nằm sát nhau trong gùi, dính cả bụi. Xem cái sau.', 'Cái này kẻ nhặt giữ thêm ít hôm. Còn món nữa đây.'],
      pass: 'Cửa mở. Đồ của bạn, bạn tự giữ được cả. Thích thật.',
      fail: 'Vài chữ chưa chịu về. Kẻ nhặt còn cầm đây, lấy luôn nhé?',
    },
  },
  // Vô: says nothing, each time differently: brackets are shyness, 。is done, 、a breath, 〜 content.
  100: {
    meet: ['…', '( … )', '…?'],
    hello: ['。', '… 。', '( 。)', '…  …'],
    learned: ['…!', '( ! )', '。。。'],
    run: ['……', '…… …', '……。', '…〜…'],
    slip: ['…、', '( · )', '· … ·'],
    slips: ['( …… )', '…、…、', '。……。', '( 、 )'],
    done: ['「 。 」', '( 。 )', '。 。'],
    evening: ['…〜', '( …? )', '… …?'],
    late: ['( ‥ )', '‥‥‥', '( - - )'],
    back: ['…! …', '( ……! )', '「 …! 」'],
    thrown: ['…!?', '〜〜…', '( ?! )'],
    idle: ['…', '( )', '、', '「…」', '· · ·', '～', '‥'],
    quen: ['( …。)', '…… ?', '「 」', '( 、…)', '… (…)'],
    after: ['( {who} … )', '{who} …?', '… {who}。'],
    dear: 'Chỗ bạn nhấc bút giữa hai nét là mình. Cứ nghỉ ở đó.',
    about: 'Không có thân, chỉ một khoảng giấy hình con mực và một nụ cười lơ lửng. Chẳng nói tiếng nào, vậy mà mỗi kiểu im lặng lại mang một ý khác nhau.',
  },
}
