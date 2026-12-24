// Đất, its darkest two. Gentle lines first, livelier ones after (see r1.ts).
import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Sói: a refusal, a "…", and then one small thing admitted. The tail has usually said it first.
  79: {
    meet: [
      'Đứng đó. Đừng lại gần. …Thôi, nửa bước cũng được.',
      'Sói không kết bạn. Kẻ lạ tên gì. …Hỏi cho biết.',
      'Đi đi, kẻ lạ. …Đi chậm thôi, sói chưa ngửi xong.',
    ],
    hello: [
      'Lại kẻ lạ. Sói không vểnh tai. Gió vểnh.',
      'Ngồi đằng kia. Xa vừa đủ để sói nghe thấy.',
      'Chỗ ấm bên trái không phải sói chừa đâu. …Ngồi đi.',
      'Còn {left} chữ. Sói canh cửa hang, cứ học.',
    ],
    learned: [
      'Không khen. …Cái đuôi tự vẫy, kệ nó.',
      'Sói ngửi rồi: chữ này mùi mới. Được.',
      '{done} chữ. Sói tha về hang, đứa nào trộm sói cắn.',
    ],
    run: [
      'Săn chữ kiểu này thì cho vào bầy được. Một người thôi.',
      'Đừng nhìn sói. Sói đang không mừng.',
      'Gừ… gừ giỏi đấy. Tiếng đó là khen.',
    ],
    slip: [
      'Vồ hụt. Sói hụt suốt.',
      'Chữ ấy đổi mùi để lừa. Lần sau khịt cho kỹ.',
      'Không ai thấy đâu. Sói quay mặt đi rồi.',
    ],
    slips: [
      'Chữ này cắn lại. Để sói nhe nanh cho nó coi.',
      'Lại đây, tựa lông mà nghỉ. …Một lát thôi đấy.',
      'Khó thì hú. Sói hú cùng.',
    ],
    done: [
      'Xong thì đi. …Hay đứng thêm tí, gió còn ấm.',
      '{done} chữ. Sói không tiễn. Sói đi cùng tới cửa hang.',
      'Đi. Mai nhớ… à không, muốn tới thì tới.',
    ],
    evening: [
      'Trăng lên rồi. Sói hú, chưa nghe chữ nào đáp.',
      'Tối nay đông quá. Chỉ tiếp một kẻ, với một chữ.',
      'Còn {left} chữ. Sói nhóm lửa, ngồi cách ba bước.',
    ],
    late: [
      'Ngủ đi. Sói gác.',
      '{hour} giờ. Giờ này của sói, không phải của kẻ lạ.',
      'Nhắm mắt. Sói quay lưng rồi, không nhìn đâu.',
    ],
    back: [
      '…Kẻ lạ. Sói không đợi. Sói tiện nằm ở cửa.',
      '{away} ngày. Sói không đếm. Cái đuôi đếm.',
      'Mùi này quen. …Ừ. Vào đi.',
      'Ổ cỏ chỗ kẻ lạ còn lõm. Sói không nằm đè lên.',
    ],
    thrown: [
      'Thả sói xuống! …Khoan, đừng thả xa.',
      'Ẳng! …Sói không kêu thế. Nghe nhầm.',
      'Rối hết lông cổ rồi.',
    ],
    idle: [
      'Đừng lại gần. …Gần chút cũng được.',
      'Sói hú thử một tiếng. Xem có gì hú lại.',
      'Đông người thì sói rúc mặt vào cổ lông.',
      '狼 có chữ 良, lương thiện. Đừng nói với ai.',
      'Nửa đêm sói hay bấm nhầm số một ông chú.',
    ],
    quen: [
      'Ông chú kia gọi nhầm. Sói bắt máy nhầm. Đêm nào cũng.',
      'Đêm nọ hú, không ai đáp. Sói bảo tại gió to.',
      'Một mình quen rồi. Quen, chứ không phải thích.',
      'Lông cổ dày để giấu mặt những lúc được khen.',
      'Kẻ lạ ngồi sát thế mà sói quên gầm. Lạ.',
    ],
    after: ['{who} vừa ngồi. Sói ngửi rồi. Không cắn.', '{who} đi hẳn thì sói mới mò ra.'],
    of: {
      9: 'Ông chú ấy à. Bấm nhầm, rồi nhầm luôn cả tiếng.',
      75: 'Con cừu đếm cả sói rồi ngủ khì. Gan thật.',
      72: 'Ngựa non phi ngang, sói giật cả lông. Ồn.',
    },
    dear: 'Đêm nay sói không hú. Có người đáp rồi.',
    about: 'Giấu mặt trong cổ lông xù, gằm gằm bảo đừng lại gần mà chân chẳng chịu đi. Ngại chỗ đông, nói cụt, mỗi lần chỉ chịu nhận một điều.',
    gate: {
      open: 'Qua hang thì đáp mười câu. Đứng xa. …Gần hơn.',
      right: ['Trúng. Sói gật, gật bé thôi.', 'Ừ. Đuôi đập đất một cái.', 'Đúng mùi. Tiếp.', 'Được. Sói nhích lại một bước.'],
      wrong: ['Chữ đó nấp bụi rậm. Tại nó. Câu sau ra kìa.', 'Sói gầm chữ ấy, không gầm kẻ lạ. Nghe tiếp.', 'Hụt. Sói hụt mồi suốt. Rình câu kế.', 'Tại bụng sói kêu làm rối. Còn câu nữa đấy.'],
      pass: 'Qua đi. …Sói đi cùng. Chỗ đông cũng đi.',
      fail: 'Chưa qua. Vòng lại ngay, sói giữ chỗ bên lửa.',
    },
  },
  // Bà Cụ Đất: what falls sinks in, takes root and comes up later. Slow, heavy, never in a hurry.
  80: {
    meet: [
      'Đặt chân xuống đây đi các con. Già đỡ được hết.',
      'Già nằm đây từ trước khi có chữ. Ngồi lên, không đau.',
      'Đất chào các con. Đi chậm thôi, rễ đang ngủ.',
    ],
    hello: [
      'Các con về đấy. Đất còn ấm, ngồi xuống đã.',
      'Già đang ủ ít rễ non. Khẽ chân rồi hẵng mở sách.',
      'Mưa đêm thấm tới đâu, chữ hôm qua bén tới đó.',
      'Hôm nay gieo {left} chữ. Gieo thưa, đất còn rộng.',
    ],
    learned: [
      'Thấm rồi. Già nghe nó lọt xuống tận tầng sâu.',
      '{done} hạt vào đất. Già vun lại, chờ mùa.',
      'Thêm một lớp phù sa trên lưng già. Nặng mà ấm.',
    ],
    run: [
      'Mưa dầm thấm lâu, các con đang mưa dầm đấy.',
      'Ruộng uống no rồi vẫn còn đòi nữa.',
      'Cả một vạt mầm nhú lên cùng lượt.',
    ],
    slip: [
      'Hạt rơi trên đá. Gạt sang đất mềm.',
      'Chữ đó rễ còn nông. Tưới lại là bám.',
      'Vấp thì đã có đất. Đất không cười ai.',
    ],
    slips: [
      'Đất cày ba lượt mới tơi. Chữ kia cũng vậy.',
      'Nặng quá thì đặt xuống lưng già, nghỉ đã.',
      'Sỏi thì nhặt từng viên một.',
    ],
    done: [
      'Gặt xong một lượt. Phơi rơm đấy, đi nghỉ đi.',
      '{done} chữ nằm yên trong đất. Già canh.',
      'Đủ nước rồi. Tưới nữa là úng, thôi các con.',
    ],
    evening: [
      'Bóng tre ngả dài rồi, luống hôm nay còn trống.',
      'Giun đã thức, sương sắp xuống. Một hạt thôi cũng được.',
      'Còn {left} chữ nằm trên mặt đất, chưa chữ nào thấm.',
    ],
    late: [
      'Đất ngủ rồi. Các con nằm xuống.',
      '{hour} giờ. Rễ chỉ dài thêm lúc người ta ngủ.',
      'Đêm già đắp đất cho hạt. Các con đắp chăn đi.',
    ],
    back: [
      'Về đấy à. Chỗ các con ngồi, cỏ chưa mọc lấp.',
      '{away} ngày, với đất mới là một cơn mưa. Ngồi đi.',
      'Đi xa mấy thì chân vẫn giẫm lên già mà về.',
    ],
    thrown: [
      'Rơi xuống đây thì đất đỡ.',
      'Cứ rơi, già lún một tí là êm.',
      'Coi chừng cái gùi, có tổ dế trong đó.',
      'Bay nữa đi, già dọn sẵn chỗ mềm rồi.',
    ],
    idle: [
      'Già đang ngả lưng. Cứ ngồi lên.',
      '土 là thổ: mầm nhú lên khỏi mặt ruộng, thế thôi.',
      'Trong gùi có tổ dế. Nói khẽ, nó đang nằm ổ.',
      'Già còn nhớ giọt mưa đầu tiên. Chát.',
      'Con giun kêu dưới này chật. Già bảo nó ăn bớt đi.',
    ],
    quen: [
      'Có giọt mực đen nhánh thấm qua đây, lâu lắm rồi.',
      'Cụ kỵ của các con tập đi cũng trên khoảnh này.',
      'Các con gõ máy, già nghe như mưa lộp bộp.',
      'Hạt nào theo gió đi xa, già mong nó bén chỗ mới.',
      'Cỏ mọc trên lưng ngứa lắm mà già không nỡ nhổ.',
    ],
    after: ['{who} vừa ngồi, cỏ còn rạp. Ấm đấy.', '{who} để lại dấu. Đất nhớ, khỏi cần ghi.'],
    of: {
      76: 'Con mầm cứ hỏi cao chưa. Rễ nó sâu rồi, đừng mách.',
      74: 'Thợ rèn quai búa rung cả lưng già. Đập tiếp đi, đỡ mỏi.',
      78: 'Bộ xương gối đầu lên già ba ngàn năm, ngủ hay lăn.',
    },
    dear: 'Đi đâu cũng được. Ngã chỗ nào, dưới đó cũng là già.',
    about: 'Bà cụ bằng đất, cõng cái gùi cỏ mọc um trên lưng. Nói chậm mà ấm, chuyện gì cũng quy về rễ, mưa thấm và mùa màng; ngã xuống chỗ bà thì êm.',
  },
}
