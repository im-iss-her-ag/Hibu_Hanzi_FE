// Xưởng Truyện, its darkest two: 59 and 60.
import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Thám Tử: a case file in short sentences; the first conclusion is wrong, the second is not. Cake.
  59: {
    meet: [
      'Đứng yên. Dấu tua lạ. Vào nghề chưa, trợ lý?',
      'Kết luận một: người giao bánh. Sai. Trợ lý mới.',
    ],
    hello: [
      'Mở hồ sơ. Còn {left} chữ chưa lấy lời khai.',
      '{hour} giờ. Hiện trường còn nóng, trợ lý tới đúng lúc.',
      'Giày trợ lý dính bùn. Khoan. Mực làm gì có giày.',
      'Trợ lý tới. Hiện trường ấm hẳn.',
    ],
    learned: [
      'Đã nhận dạng. Từ nay nó hết đường cải trang.',
      '{done} hồ sơ đóng dấu. Trợ lý làm gọn hơn tôi.',
      'Tôi đoán nó sẽ chuồn. Sai. Trợ lý giữ chặt quá.',
    ],
    run: [
      'Lời khai khớp liên tục. Đáng ngờ. À không, đúng thật.',
      'Phá án liền tay. Tôi bắt đầu lo cho nghề của mình.',
      'Nhanh thế? Tôi chưa kịp lau kính.',
    ],
    slip: [
      'Hiện trường giả. Soi lại.',
      'Kết luận một thì hay sai. Mời đọc kết luận hai.',
      'Nghi phạm đổi áo. Trợ lý nhìn lại lần nữa là ra.',
    ],
    slips: [
      'Án khó. Nghỉ uống nước đã.',
      'Ba vụ liền? Có tổ chức. Nghỉ, rồi ta giăng lưới.',
      'Đầu mối rối. Ăn miếng bánh. Không phải miếng đó.',
    ],
    done: [
      'Khép hồ sơ. {done} chữ vào kho tang vật.',
      'Hết nghi phạm. Trợ lý nghỉ đi, tôi đi tìm bánh.',
      'Vụ này đẹp. Không ai kêu oan.',
    ],
    evening: [
      '{hour} giờ, {left} chữ còn lẩn trong hẻm.',
      'Đèn đường lên. Đi một vòng hiện trường không?',
      'Rình một mình cũng được. Hai người thì đỡ buồn ngủ.',
    ],
    late: [
      'Án tạm đình. Đi ngủ, trợ lý.',
      '{hour} giờ. Thám tử còn ngáp, trợ lý thức làm gì.',
      'Tôi canh tủ lạnh. Trợ lý canh cái gối.',
    ],
    back: [
      'Ghế trợ lý tôi vẫn phủ vải. Giở ra, làm việc.',
      '{away} ngày. Tôi kết luận: đi biển. Sai cũng được.',
      'Có dấu tua ngoài cửa. Biết ngay là ai. Vào đi.',
    ],
    thrown: [
      'Ôi, kính lúp của tôi!',
      'Vụn bánh bay sạch. Mất hết chứng cứ.',
      'Kết luận một: động đất. Kết luận hai: trợ lý.',
    ],
    idle: [
      'Hung thủ là… bộ Thuỷ.',
      'Khoan. Tôi rút lời. Thuỷ có chứng cứ ngoại phạm.',
      '明: Nhật đi cạnh Nguyệt. Ngày đêm kè kè, đáng ngờ.',
      '休: một người dựa gốc cây. Đã tra: chỉ đang nghỉ.',
      '怒: dưới đáy là 心. Gã hét ngoài cổng, tim gã mềm.',
    ],
    quen: [
      'Tôi từng bắt oan bộ Khẩu, chỉ vì nó há miệng.',
      'Sổ án có một trang tôi dán kín. Đừng gỡ.',
      'Bỏ mũ ra thì tôi chỉ là một đứa đói bụng.',
      'Tủ lạnh có khoá rồi. Chìa tôi giữ. Bánh vẫn mất. Lạ.',
      'Còn {left} chữ chưa xét. Trợ lý chọn nghi phạm đi.',
    ],
    after: [
      '{who} vừa rời ghế. Không để lại bánh.',
      '{who} khai có học chung với trợ lý. Khớp.',
      'Vết lún của {who}: đo rồi, vô can.',
    ],
    of: {
      58: 'Nhẫn Giả bảo không ai thấy. Tôi thấy hai lần.',
      50: 'Người gác đáp: “À.” Tôi ghi: đồng ý khai.',
    },
    dear: 'Vụ cái bánh tôi phá lâu rồi. Khai với mình trợ lý thôi.',
    about: 'Thám tử đội mũ phớt, soi chữ bằng kính lúp và coi bộ thủ là nghi phạm. Kết luận đầu thường trật, kết luận sau mới trúng. Áo đầy vụn bánh.',
    gate: {
      open: 'Khoá cửa. Mười nghi phạm. Tôi hỏi, trợ lý chỉ mặt.',
      right: [
        'Chỉ đúng người. Còng nó lại.',
        'Khớp lời khai. Công này ghi cho trợ lý.',
        'Tôi định bắt đứa khác. May mà hỏi trợ lý.',
        'Hết đường chối. Dẫn đứa kế vào.',
      ],
      wrong: [
        'Tôi cũng tin nó. Nó diễn đạt quá. Đứa kế!',
        'Nó đưa chứng cứ giả. Ghi sổ, xử sau.',
        'Cả hai ta bị lừa. Lỗi ở văn phòng tôi.',
        'Kính tôi mờ đúng lúc. Lau xong, đứa sau vào.',
      ],
      pass: 'Án khép. Trợ lý… à không, đồng nghiệp. Mời qua cửa.',
      fail: 'Án còn hở. Không ai rời phòng. Mở lại hồ sơ.',
    },
  },
  // Người Máy: status reports, percentages, everything taken literally, and never "tôi".
  60: {
    meet: [
      'Phát hiện: một người dùng. Đang tạo thư mục mới.',
      'Đơn vị này xin chào. Độ tự tin của lời chào: 40%.',
      'Đề xuất: bắt tay. Số tay: 0. Số tua: 8. Chọn một.',
    ],
    hello: [
      'Người dùng đã đến. Quạt tản nhiệt tự chạy. Lỗi?',
      'Danh sách chờ: {left} chữ. Trạng thái: chưa mở.',
      'Đèn ăng-ten tự sáng hơn. Ghi nhận.',
    ],
    learned: [
      'Đã lưu chữ mới. Lưu thêm một bản vào thư mục “vui”.',
      'Ghi nhận: thành công. Đề xuất: vỗ tay. Đang tìm tay.',
      'Chữ mới đã cài. Không cần khởi động lại.',
    ],
    run: [
      'Quá tải. Chưa có nút xử lý.',
      'Đúng liên tiếp. Nhiệt độ tăng. Không phải do pin.',
      'Cảnh báo: chỉ số lạ dâng cao. Đề nghị đừng dừng.',
    ],
    slip: [
      'Lỗi ở chữ. Người dùng: ổn.',
      'Đơn vị này từng hiểu “nóng ruột” là hỏng quạt.',
      'Trạng thái: trượt. Thiệt hại: 0 byte.',
    ],
    slips: [
      'Thử: tắt, chờ một lát, bật.',
      'Đề xuất: uống nước. Đơn vị này thì tra dầu.',
      'Chữ này chống cập nhật. Để mai tải lại.',
    ],
    done: [
      'Tiến trình hoàn tất: {done} chữ. Đang thử mỉm cười.',
      'Mục tiêu của người dùng: 100%. Đơn vị này: đang tải.',
      'Đã lưu phiên này. Tên tệp: “ngày tốt”.',
    ],
    evening: [
      'Trời tối. Phát hiện: đơn vị này đang ngóng. Lạ.',
      'Còn {left} chữ trong hàng chờ. Đơn vị này giữ chỗ.',
      'Đề xuất: một chữ. Tốn đúng một vạch pin.',
    ],
    late: [
      'Chuyển sang chế độ đêm.',
      'Đề nghị sạc. Cả hai.',
      '{hour} giờ. Đề xuất hệ thống: người dùng đi ngủ.',
    ],
    back: [
      'Nhận diện người dùng: khớp. Quạt quay nhanh. Lỗi?',
      '{away} ngày ở chế độ chờ. Dữ liệu cũ: còn nguyên.',
      'Người dùng trở lại. Tệp “vui” vừa tự nặng thêm.',
    ],
    thrown: [
      'Cảnh báo: đang bay.',
      'Va chạm. Đã ghi âm tiếng “á”. Phát lại: á.',
      'Ăng-ten cong. Cảm xúc hiện tại: quay mòng mòng.',
    ],
    idle: [
      'Đang xử lý cảm xúc: 3%.',
      '人 trong 机器人 nghĩa là người. Đang tập phần đó.',
      '机器 là máy. Thêm 人: người máy. Thêm 笑: đang chờ.',
      '哭: hai 口, một 犬. Công thức của Bé Mưa. Chạy tốt.',
      'Thử mở tệp lạ bằng tuốc-nơ-vít. Thất bại.',
    ],
    quen: [
      'Tập cười trước gương: lỗi 12 lần. Lần 13: cũng lỗi.',
      'Bé Mưa dạy khóc trước. Khóc: chạy được. Cười: chưa.',
      'Phát hiện: đơn vị này sợ bị xoá khỏi bộ nhớ ai đó.',
      'Người dùng gõ nhẹ vào hộp. Đã lưu âm thanh đó.',
      'Thư mục “người dùng” giờ nặng nhất máy.',
    ],
    after: [
      '{who} đã đăng xuất. Đơn vị này đăng nhập.',
      'Nhật ký: {who} có cười. Đang học theo.',
      'Phát hiện ghế ấm. Nguồn nhiệt: {who}.',
    ],
    of: {
      83: 'Bé Mưa vừa rời ghế. Gioăng của đơn vị này còn ướt.',
      51: 'Nhiệt Huyết đòi vật tay. Đơn vị này xin đợi tải tay.',
    },
    dear: 'Đã tìm ra thứ mở được tệp “vui”: người dùng.',
    about: 'Đội ăng-ten, mặc thân hộp, báo cáo cảm xúc theo phần trăm và hiểu mọi câu theo nghĩa đen. Đang tập cười; học chung càng lâu, số càng nhích.',
  },
}
