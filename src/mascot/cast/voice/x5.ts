// Hai Cửa, its darkest two: 46 and 50.
import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Tu La Nộ: a roar at the characters in capitals, then "…" and something small about his own sore hand.
  46: {
    meet: [
      'CHỮ NÀO BẮT NẠT, CHỈ TÊN RA! …Chào đã.',
      'BẢN TU LA TỚI! LŨ CHỮ KIA XẾP HÀNG! …Ghế đâu nhỉ.',
      'BỘ NÀO LÀM NGƯỜI TA NHĂN TRÁN? NÓI! …À, mới tới.',
      'NÓNG RỒI ĐẤY! …Không phải với người này. Với lũ chữ.',
    ],
    hello: [
      'LŨ CHỮ KIA, NGƯỜI TA TỚI RỒI, NGỒI NGAY NGẮN! …Chào.',
      'CÒN {left} ĐỨA CHƯA CHỊU KHAI TÊN? BƯỚC RA! …Từng đứa thôi.',
      '{hour} GIỜ! CHỮ NÀO CÒN NGÁI NGỦ THÌ DẬY! …Khẽ quá nhỉ.',
      'ĐIỂM DANH! ĐỨA NÀO TRỐN, BẢN TU LA LÔI CỔ VỀ! …Phù.',
      'TỰA VÀO NGỌN LỬA NÀY, KHỎI SỢ NÉT NÀO! …Đủ ấm chưa?',
    ],
    learned: [
      'THẤY CHƯA LŨ CHỮ? NGƯỜI TA NHỚ MẶT MÀY RỒI! …Phù.',
      '{done} ĐỨA ĐẦU HÀNG! TRÓI LẠI HẾT! …Dây buộc lỏng thôi.',
      'CHỮ MỚI! CẤM LÀM KHÓ CHỦ MỚI! …Nghe chưa. Ngoan.',
      'HA! THUA ĐI! THUA CHO ĐẸP VÀO! …Tay đang ngứa, hết dùng.',
    ],
    run: [
      'CHẠY ĐÂU CHO THOÁT! …Đã tay.',
      'BỘ THỦ CŨNG PHẢI DẠT RA HAI BÊN! …Khói tự bốc đấy.',
      'NÓNG RỒI ĐẤY! NÓNG VÌ SƯỚNG! …Quạt hộ cái.',
      'ĐỨA NỮA ĐÂU? NẮM ĐẤM CHƯA KỊP GIƠ! …Thôi, đứng xem.',
    ],
    slip: [
      'CHỮ LÁO! …Ui, khớp tay.',
      'NÉT KIA! AI CHO MÀY ĐỔI CHỖ? …Đấm hụt rồi.',
      'MÀY GIẢ DẠNG ĐỨA KHÁC HẢ? …Soi lại mặt nó đi.',
      'ĐỨNG RA SAU LƯNG BẢN TU LA! …Nhìn qua khói cũng được.',
    ],
    slips: [
      'ĐỪNG HÒNG! …Uống nước đã.',
      'BA ĐỨA HỢP SỨC HẢ? HÈN! RA ĐẤU TAY ĐÔI! …Ui, tê.',
      'LỖI Ở NÉT MÓC! Ở NÉT PHẨY! Ở CÁI CHẤM! …Thổi tay hộ.',
      'ĐẤM MÃI KHÔNG GỤC! …Nghỉ. Lát nữa nó hết đường lẩn.',
    ],
    done: [
      'SẠCH BÓNG! CẢ LŨ NẰM IM TRONG SỔ! …Tay hết sưng rồi.',
      '{done} ĐỨA KÝ GIẤY XIN THUA! BẢN TU LA GIỮ GIẤY! …Giỏi.',
      'HÔM NAY KHÔNG CHỮ NÀO DÁM HÓ HÉ! …Nằm xuống được rồi.',
    ],
    evening: [
      'LŨ CHỮ ĐANG CƯỜI KHẨY NGOÀI KIA! RA DẸP MỘT ĐỨA! …Nhé?',
      '{left} ĐỨA CHƯA AI ĐỤNG MÀ DÁM VÊNH MẶT? …Bực hộ đấy.',
      '{hour} GIỜ! BẢN TU LA CÚI ĐẦU SOI ĐUỐC CHO! …Sáng chưa?',
      'MỘT CÚ ĐẤM, MỘT CHỮ, RỒI ĐI NGỦ! …Tay đang rảnh.',
    ],
    late: [
      'LŨ CHỮ, IM! …Cho người ta ngủ.',
      'ĐỨA NÀO GIỮ NGƯỜI TA THỨC? RA ĐÂY! …Ngủ đi, để đó.',
      '{hour} GIỜ CÒN CHỮ NÀO KÊU RÉO? NÍN! …Suỵt. Nằm xuống.',
      'TẮT ĐÈN! LỬA TRÊN ĐẦU CŨNG HẠ! …Đắp chăn vào.',
    ],
    back: [
      'VỀ RỒI! ĐỨA NÀO CẢN ĐƯỜNG, KHAI RA! …Không à? Tốt.',
      '{away} NGÀY BẢN TU LA CANH, LŨ CHỮ KHÔNG DÁM TRỐN! …Ngồi.',
      'LŨ CHỮ! XẾP HÀNG CHÀO! QUÊN CHÀO LÀ ĂN ĐẤM! …Đùa đấy.',
    ],
    thrown: [
      'TƯỜNG LÁO! …Ui, tay.',
      'NÉM AI ĐẤY? …À. Ném đi, lửa đang cần gió.',
      'CHỮ NÀO NẰM DƯỚI ĐẤT THÌ LIỆU HỒN! …Chóng mặt.',
      'HẠ CÁNH BẰNG NẮM ĐẤM! …Sai lầm. Phù. Phù.',
    ],
    idle: [
      'NÓNG RỒI ĐẤY!',
      '怒: TIM MÀ BỊ BẮT LÀM 奴 LÀ NÓ NỔ! …Chữ nhà đấy.',
      'THẺ CŨ KIA NẰM IM LÀ RÌNH AI? {due} ĐỨA! …Để canh.',
      'Phù… phù… Đấm chữ nhiều nét đau lắm. Đừng nhìn.',
      'CHỮ NÀO NHIỀU NÉT THẾ, ĐỊNH DOẠ AI? …Đếm xong rồi đấm.',
      'VỪA CÓ ĐỨA LIẾC NGƯỜI TA PHẢI KHÔNG? …Trông chừng đấy.',
    ],
    quen: [
      'CÁI TÊN GÁNH NƯỚC CỨ BẢO NHẪN ĐI! …Hắn ăn cơm chưa nhỉ.',
      'AI BẮT NẠT CHÚ TIỂU LÀ BIẾT TAY! …Kẹo chú cho, còn giữ.',
      'THẤY NGƯỜI TA BỊ CHỮ QUAY LÀ KHÓI TỰ BỐC! …Chịu thôi.',
      'ĐẤM TRƯỢT MỘT CÚ LÀ MẤT NGỦ! …Suỵt. Chuyện của khớp tay.',
      '{due} THẺ CHỜ ĐẤY, ĐÊM NAY CANH TỪNG ĐỨA! …Có gối không?',
    ],
    after: [
      '{who} CÓ BỊ CHỮ NÀO CẮN KHÔNG? …Không à.',
      '{who} ĐỂ LŨ CHỮ NHỜN! ĐỂ ĐÓ! …Chào nhé.',
      'GHẾ {who} NGỒI NGUỘI! GIỜ NÓNG! …Nhé.',
    ],
    of: {
      45: 'ANH KIA! BỊ CHỮ TRÊU MÀ CÒN CƯỜI HẢ? …Gánh hộ một thùng.',
      42: 'TÊN TRANH PHẦN GIÀNH HẾT CHỮ DỄ! CHỪA CHO NGƯỜI TA! …Hừ.',
    },
    dear: 'Không hét nữa. Thấy người ta ngồi yên học, tay hết đau.',
    about: 'Đầu bốc lửa mực, mở miệng là chữ in hoa. Chữ nào làm khó bạn học là xông ra đấm ngay, đấm xong lại ngồi thổi tay vì đau.',
    gate: {
      open: 'MƯỜI CHỮ CANH CỔNG! BẢN TU LA HỎI, NGƯỜI TA HẠ TỪNG ĐỨA!',
      right: [
        'GỤC MỘT ĐỨA! ĐỨA KẾ, VÀO! …Ngon.',
        'NÓ VỪA QUỲ KÌA! THẤY KHÔNG? …Phù.',
        'BẢN TU LA CHƯA KỊP GIƠ TAY NÓ ĐÃ THUA! …Hay.',
        'ĐỨA KẾ RUN RỒI! NGHE NÓ RUN CHƯA? …Nghe kỹ vào.',
      ],
      wrong: [
        'ĐỨA NÀY ĂN GIAN! GHI SỔ, ĐẤM SAU! ĐỨA KẾ, RA ĐÂY!',
        'BẢN TU LA CŨNG BỊ NÓ LỪA! …Tức thật. Đổi đứa khác.',
        'NÓ CẮN VÀO TAY BẢN TU LA! …Ui. Mặc nó, còn đứa kế.',
        'CHỮ KIA, CHỜ ĐẤY! ĐỨA SAU CHỊU ĐÒN THAY MÀY! …Phù.',
      ],
      pass: 'MỞ CỔNG! MỞ TO RA! CÚ NÀY ĐẸP HƠN CÚ CỦA BẢN TU LA!',
      fail: 'LŨ CHỮ TƯỞNG THẮNG HẢ? LÀM LẠI NGAY CHO CHÚNG NÓ BIẾT!',
    },
  },
  // Người Gác: one word where others need ten, "À" with a different weight each time, and the door.
  50: {
    meet: ['À.', 'Cửa đây.', 'Bạn đến. Ghế.', 'Không khoá. Vào.'],
    hello: ['À. Loại quen.', 'Then mở sẵn.', 'Còn {left}. Mời.', '{hour} giờ. Cửa hé.', 'Bậc cao. Nhấc chân.'],
    learned: ['Qua.', 'À! Loại mừng.', '{done}. Cửa rộng thêm.', 'Chìa vừa ổ.', 'Một then tuột.'],
    run: ['À. À. À.', 'Gió lùa thẳng.', 'Khỏi gõ nữa.', 'Hai cánh cùng mở.'],
    slip: ['À…', 'Cửa bên cạnh.', 'Then kẹt. Đẩy lại.', 'Gõ lần nữa.'],
    slips: ['Ngồi bậc cửa.', 'À. Loại thở dài.', 'Tra dầu đã.', 'Cửa nặng. Không phải bạn.'],
    done: ['Khép nhẹ thôi.', '{done} đã qua cửa.', 'À. Loại no.', 'Về đi. Then để đó.'],
    evening: ['Trời sập. Cửa chưa.', 'Còn {left}. Chờ cùng.', '{hour} giờ. Một bước thôi.', 'Khe cửa còn sáng.'],
    late: ['Đóng cửa. Ngủ.', '{hour} giờ. Cài then.', 'Đêm. Không tiếp khách.', 'Suỵt. Bản lề ngủ rồi.'],
    back: ['À…! Loại để dành.', 'Cửa vẫn đó.', '{away} ngày. Then không gỉ.', 'Bản lề reo. Mừng đấy.'],
    thrown: ['Ồ.', 'Đi cửa chính.', 'À. Loại bay.', 'Tường không phải cửa.'],
    idle: ['…À.', '悟: 忄 cạnh 吾. Lòng, và ta.', 'Cửa này hai mặt.', 'Nửa cười. Nửa không.', 'Còn {due} ngoài hiên.', 'Mở. Đóng. Vậy thôi.', 'À? Không. Gió.'],
    quen: [
      'Bên này từng hét to.',
      'Bên kia từng rất im.',
      'Chìa mòn một bên.',
      'Đi lạc mãi, mới thấy cửa.',
      'Có người gõ, gác mới vui.',
      'Còn {due}. Đếm hộ rồi.',
    ],
    after: ['{who} đi rồi. Cửa khép.', '{who} nói nhiều. Vui.', 'À. {who} quên dép.'],
    of: {
      49: 'À. Hồi đó cũng chỉ thế.',
      46: 'Đấm cửa. Cửa vốn mở.',
      45: 'Gánh qua cửa. Không sánh.',
    },
    dear: 'Để dành chữ rất lâu, để nói câu này: ở lại chơi.',
    about: 'Gác cánh cửa giữa hai môn phái, kiệm lời tới mức một chữ “À” cũng chia ra nhiều loại. Áo nửa sáng nửa tối, tay vịn chiếc chìa cao quá đầu.',
  },
}
