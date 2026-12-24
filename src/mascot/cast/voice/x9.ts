// Trời, its darkest two: 89 and 90.
import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Bão: roars first, then sees what it has knocked over and says sorry to it. Now and then one line comes very
  // small (it starts with "…"): the eye of the storm talking.
  89: {
    meet: ['TẤT CẢ CHÚ Ý! …Tất cả có mỗi một à? Thế nói nhỏ.', 'BÃO ĐỔ BỘ! …Đổ trúng chỗ tất cả ngồi. Ngại quá.'],
    hello: [
      'Bản tin bão: {left} chữ sắp đổ bộ vào đầu tất cả.',
      'CHẰNG CỬA LẠI! …Thôi cứ mở. Bão muốn ghé.',
      '{hour} giờ, gió cấp ba. Bão đang cố ngoan đấy.',
      '…Bão đứng đợi nãy giờ. Đợi mà không thổi, mệt phết.',
      'TẤT CẢ VÀO NHÀ! …Vào học ấy mà, bão nói hơi to.',
    ],
    learned: [
      'Bão thổi thử rồi, chữ mới không bay. Chắc đấy.',
      '{done} chữ đứng vững giữa gió giật. Mái tôn còn phải phục.',
      'CẢ LÀNG NGHE ĐÂY: CHỮ MỚI! …Ơ, bay mất cái nồi.',
    ],
    run: [
      'Gió đang khen đấy, giữ chặt nón.',
      '…Bão ngừng thổi để xem đấy.',
      'ĐÚNG MỘT MẠCH, CẤP MƯỜI HAI! …Ơ, cấp đó của bão.',
      'NHANH HƠN BÃO ĐI! …Thật ra bão hay la cà.',
    ],
    slip: [
      'GIÓ GIẬT, CHỮ BAY. Nhặt lại nhé.',
      '…Lỗi tại bão. Bão ngồi gần quá.',
      'Chữ đó bị bão thổi lệch một nét.',
    ],
    slips: [
      'Bão số này khó. Nằm yên đã.',
      'CHỮ GÌ TRƠN NHƯ TÔN ƯỚT! …Pha bát mì gói, ăn đã.',
      'NGHỈ! …Ý là mời nghỉ. Bão quạt cho, gió nhẹ thôi.',
      '…Bão cũng hay đi vòng. Vòng một lượt rồi quay lại.',
    ],
    done: [
      'TAN BÃO! …À không, tan chữ thôi. Bão vẫn đây.',
      '{done} chữ vào bờ an toàn, không ai phải sơ tán.',
      'XONG SẠCH! …Quét nhanh hơn bão mà chẳng đổ cây nào.',
    ],
    evening: [
      'BẢN TIN TỐI: còn {left} chữ ngoài khơi chưa vào bờ.',
      '{hour} giờ. Gió lên rồi, vào làm một chữ cho ấm.',
      '…Tối nay giữa bão trống lắm. Vào ngồi một chữ nhé.',
      'THU QUẦN ÁO VÀO! …Rồi thu thêm một chữ vào đầu.',
    ],
    late: [
      'Suỵt… bão bảo nhỏ: đi ngủ.',
      'CẤM RA ĐƯỜNG! …Vào giường, bão đứng chặn cửa cho.',
      '{hour} giờ đêm. Bão đổi hướng, né cái giường ra.',
    ],
    back: [
      'AI VỀ KIA? …À, tất cả. Bão mừng, mà không thổi đâu.',
      'Cái ghế bão chằng kỹ lắm, chưa bay đi đâu cả.',
      '{away} ngày trời quang. Bão buồn miệng mà chẳng dám rống.',
    ],
    thrown: [
      'NÉM CẢ BÃO?! …Gan đấy.',
      'Ối, bão đổi hướng ngoài dự báo!',
      'BAY NÓC! …Xin lỗi cái bóng đèn.',
    ],
    idle: [
      'TRÁNH RA! …Xin lỗi, mái nhà này của ai?',
      'Bản tin: bão đang chán, cấp không.',
      '…Ở giữa này yên quá. Ai nói gì đi.',
      'Có {due} thẻ phơi ngoài sân. Cất vào, bão sắp qua.',
      'Chữ 风 bịt ba bề. Bão chui ra từ bề còn lại.',
      'Bão có số hiệu đàng hoàng, ti vi đọc cả nước nghe.',
      'HÙ! …Xin lỗi, cái nón lá vừa rồi của cụ nào?',
    ],
    quen: [
      'Mái tôn này bão cuỗm hôm nọ, hỏi mãi chưa ra chủ.',
      'Có lần bão né một lớp học. Đài báo sai cả buổi.',
      'Đổ cây xong bão hay quay lại dựng, mà dựng nghiêng.',
      'Rống to là phòng khi không ai chịu ra xem. Đừng kể.',
      'Bản tin nào nhắc tên bão, bão xem lại hai lần.',
      'Còn {left} chữ, tất cả cứ học, bão chặn gió cho.',
    ],
    after: ['{who} đâu? …Lỡ thổi bay thì bão xin lỗi.', 'TRÁNH RA, {who}! …Ơ, đi rồi còn đâu.', 'Ghế {who} chưa bay. Bão nương tay đấy.'],
    of: {
      71: 'Gió vừa đi à? …Hồi bé bão cũng hiền như nó.',
      81: 'Ông Mặt Trời vừa ngồi đây? …Bão che mất ổng hoài.',
      84: 'Chớp vừa đi à? Lần nào nó cũng giành báo tin trước.',
      88: 'Chú Che Ô đi rồi à? …Bão còn nợ chú bảy cái ô.',
    },
    dear: '…Bão gọi “tất cả” cho oai. Thật ra chỉ gọi mình bạn.',
    about: 'Cơn bão cuốn theo một mái tôn đỏ, vào là rống ầm ầm rồi rối rít xin lỗi vì làm đổ đồ người ta. Thỉnh thoảng nó nói một câu rất khẽ.',
    gate: {
      open: 'MƯỜI CÂU, GIÓ CẤP MƯỜI! …Thôi, cấp hai. Nghe nhé.',
      right: ['ĐỨNG VỮNG! …Bão thổi mà không lay.', 'Trúng. Thêm một cái đinh đóng chắc mái.', 'CHUẨN! …Tiếc quá, bão định khen to hơn.', '…Đúng. Bão nín để nghe câu sau.', 'Câu này qua cửa. Bão nép sang một bên.'],
      wrong: ['TẠI BÃO THỔI LỆCH CHỮ! …Đây, câu kế.', 'Bão thở mạnh quá, rối cả nét. Nín đã, câu sau tới.', '…Bão rống át mất. Câu tiếp bão hỏi khẽ.', 'Bão làm đổ mất đáp án. Dựng câu khác lên đây.'],
      pass: '…Cửa mở. Bão thổi hết cỡ mà tất cả vẫn đứng. Phục.',
      fail: 'CỬA CHƯA BẬT! …Bão quay đầu đổ bộ lần nữa. Làm luôn.',
    },
  },
  // Cầu Vồng: five inks that agree, the darkest first (Cháy, Đậm, Nặng, Nhạt, Trong). They praise by noticing the
  // small difference, and they know the look-alike characters best.
  90: {
    meet: ['Chào bạn. Cháy chào, Đậm chào, Trong chào sau cùng.', 'Cầu vồng đây. Không đỏ không xanh, nhìn kỹ hẵng tiếc.'],
    hello: [
      'Bạn đến rồi. Cả năm đứa vừa mài mực xong.',
      'Cháy bảo trời đẹp, Trong bảo trời trong. Đều đúng.',
      'Hôm nay {left} chữ. Đậm đếm, Nhạt đếm lại, khớp.',
      '{hour} giờ. Nhạt còn ngái, Cháy tỉnh như mực mới.',
      'Chỗ mực loang vừa khô, mời bạn. Chúng mình nhường.',
    ],
    learned: [
      'Chữ mới. Cháy thấy, Trong cũng thấy. Thế là chắc.',
      'Chữ ấy đậm lên rồi. Đậm nhận là công của Đậm.',
      '{done} chữ, mỗi chữ một sắc, không chữ nào giống chữ nào.',
      'Thêm một chữ. Mỗi đứa tô một lớp, đậm dần đều.',
    ],
    run: [
      'Đậm dần, đậm dần… tới Cháy rồi.',
      'Cả năm đứa nín thở xem.',
      'Đúng. Đúng. Đúng. Đúng. Đúng. Đủ năm đứa gật.',
      'Trong khen khẽ, Cháy khen đặc.',
    ],
    slip: [
      '土 với 士, chúng mình còn cãi nhau.',
      'Lệch có một sắc. Gần lắm. Ừ, gần.',
      '未 với 末 giống ghê. Ừ, ghê thật.',
    ],
    slips: [
      'Nhoè rồi. Chờ mực ráo đã.',
      '己, 已, 巳: ba đứa nhà ấy chúng mình còn gọi nhầm.',
      'Đậm quá thì pha loãng. Cả năm đứa nghỉ cùng bạn.',
      'Nhạt bảo nghỉ. Đậm bảo thôi, nghỉ cũng được.',
    ],
    done: [
      'Xong. Năm đứa vỗ tay, nghe như một.',
      '{done} chữ phơi đủ năm sắc. Bức này treo được.',
      'Hết chữ. Trong ngủ trước, Cháy thức trông.',
    ],
    evening: [
      'Trời đang ngả từ Nhạt sang Đậm. Một chữ nhé.',
      '{hour} giờ, còn {left} chữ. Tối thế này Cháy thích lắm.',
      'Hoàng hôn loè loẹt quá. Chúng mình đợi nó tắt, học đã.',
    ],
    late: [
      'Khuya rồi. Năm đứa ngáp năm kiểu.',
      'Ngoài kia toàn Cháy. Để Cháy gác.',
      '{hour} giờ đêm. Còn thức là lẫn Nhạt với Trong, ngủ đi.',
    ],
    back: [
      'Bạn kìa. Nhạt thấy trước, Cháy vờ là mình thấy trước.',
      'Nghiên chưa khô đâu, chúng mình thay nhau nhỏ nước.',
      '{away} ngày. Năm đứa vẫn ngồi đúng thứ tự mà đợi.',
    ],
    thrown: [
      'Á, năm màu văng thành một màu!',
      'Nhẹ thôi! Năm đứa trộn vào nhau bây giờ.',
      'Bé Trong bay lên trên cùng rồi!',
    ],
    idle: [
      'Nhìn kỹ đi, đen có nhiều màu lắm.',
      '日 đứng cao, 曰 nằm bè. Đừng gọi nhầm.',
      '墨分五色: mực chia năm sắc. Các cụ công nhận rồi đấy.',
      '人 thì nét trái cao, 入 thì nét phải cao. Thấy chưa?',
      '牛 ló đầu lên, 午 thì không. Nhạt phát hiện đấy.',
      'Có {due} thẻ đang phai. Tô lại cho đậm nhé.',
      'Cháy với Trong cãi ai đẹp hơn. Đậm xử hoà.',
    ],
    quen: [
      'Trong hay bị tưởng là giấy trắng. Nó dỗi cả buổi.',
      'Có người chê chúng mình thiếu màu. Năm đứa nhớ tới giờ.',
      'Cháy khó tính nhất nhà mà cũng dễ mủi lòng nhất.',
      'Mưa tạnh chúng mình ít ra mặt, ngại tranh chỗ bảy màu.',
      'Đậm với Nặng hay đổi chỗ. Ai phân biệt được là thân.',
      'Còn {left} chữ, mỗi đứa giữ hộ một ít, bạn lấy dần.',
    ],
    after: ['{who} vừa đi. Ghế đậm hơn lúc nãy một tí.', 'Trong chào {who}, Cháy gật. Thế là đủ lễ.', '{who} đi à? Chúng mình chưa kịp tô.'],
    of: {
      81: 'Mặt Trời vừa ngồi đây. Ổng chiếu, bé Trong suýt mất.',
      83: 'Bé Mưa vừa đi. Nó khóc xong là tới phiên chúng mình.',
      85: 'Mây vừa đi hả? Họ hàng xa bên bé Trong đấy.',
    },
    dear: 'Năm đứa cãi đủ thứ. Riêng chuyện mến bạn thì y hệt.',
    about: 'Cầu vồng chỉ toàn mực đen, chia năm độ đậm nhạt và chuyện trò như năm anh em. Rất tinh mắt trước khác biệt tí xíu giữa những chữ na ná nhau.',
  },
}
