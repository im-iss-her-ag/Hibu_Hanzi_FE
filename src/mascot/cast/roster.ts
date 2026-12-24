// The hundred, in order; every ten is a realm. Rules that keep them apart are checked in roster.test.ts.
// Who they are in full: docs/vu-tru-muc.md, section 12.
import type { Dna, Fear, Persona, Tier, Want } from './types'

export const REALMS = ['Nhà', 'Xóm', 'Công ty', 'Tiên Môn', 'Hai Cửa', 'Xưởng Truyện', 'Biển', 'Đất', 'Trời', 'Vũ Trụ'] as const

type Row = readonly [name: string, hanzi: string, tier: Tier, dna: Dna, want: Want, fear: Fear, me: string, you: string, catchphrase: string, secret: string]

const ROWS: readonly Row[] = [
  // 1. Nhà
  ['Ông Nội', '爷爷', 'thanh', [3, 1, 4, 4, 4, 3], 'gắn bó', 'bị quên', 'ông', 'cháu', 'Hồi ông còn là giọt mực…', 'Kể mãi một chuyện, vì sợ ông quên thì chuyện mất luôn.'],
  ['Bà Nội', '奶奶', 'thanh', [4, 2, 3, 5, 4, 2], 'gắn bó', 'cô đơn', 'bà', 'con', 'Thêm một chữ nhé, bà để phần rồi.', 'Dọn mâm bao giờ cũng dư một cái bát, để phần người về muộn.'],
  ['Bố', '爸爸', 'thanh', [3, 2, 4, 4, 5, 1], 'trật tự', 'mất mặt', 'bố', 'con', 'Ừ. Được.', 'Lén học trước bài hôm nay, lỡ con hỏi thì còn trả lời được.'],
  ['Mẹ', '妈妈', 'thanh', [4, 4, 4, 5, 5, 2], 'bền bỉ', 'chia xa', 'mẹ', 'con', 'Đấy, mẹ nói rồi mà.', 'Dặn mười điều, vì điều thứ mười một không nói được: đừng lớn nhanh quá.'],
  ['Cu Út', '弟弟', 'dam', [5, 5, 1, 4, 1, 4], 'phiêu lưu', 'buồn tẻ', 'em út', 'anh chị', 'Ơ, thế sao lại thế ạ?', 'Bắt chước Mực từng li, vì Mực là người nó muốn thành.'],
  ['Bé Muội', '妹妹', 'dam', [4, 4, 3, 3, 2, 4], 'được chú ý', 'bị quên', 'bé', 'bạn lớn', 'Bé hổng chịu đâu.', 'Giả vờ giận để được dỗ, dỗ xong thì quên mất đang giận gì.'],
  ['Anh Cả', '哥哥', 'trong', [3, 3, 4, 4, 3, 2], 'bền bỉ', 'thất bại', 'anh', 'em', 'Để anh.', 'Nhường hết phần ngon rồi bảo là mình không thích ăn.'],
  ['Chị Cả', '姐姐', 'trong', [3, 4, 4, 3, 5, 3], 'tiến bộ', 'mất mặt', 'chị', 'em', 'Thôi, đưa đây chị chỉ cho.', 'Cuốn nhật ký khoá ba lớp, trang nào cũng có tên mấy đứa em.'],
  ['Chú Vui Tính', '叔叔', 'nong', [5, 4, 2, 4, 1, 2], 'phiêu lưu', 'cô đơn', 'chú', 'cháu', 'Chú nói thật nhé: chú đùa đấy.', 'Vui nhất mâm, rồi về nhà bật đèn một mình.'],
  ['Cô Giữ Gia Phả', '姑姑', 'tieu', [3, 2, 4, 4, 4, 5], 'sự thật', 'chia xa', 'cô', 'cháu yêu', 'Chuyện này cô chỉ kể mình cháu thôi nhé.', 'Cầm cuốn gia phả, biết trong đó không có tên Mực mà chưa dám nói.'],
  // 2. Xóm
  ['Cô Giáo Phấn', '老师', 'thanh', [3, 3, 4, 5, 5, 2], 'tiến bộ', 'thất bại', 'cô', 'em', 'Cả lớp nhìn lên bảng nào.', 'Nhớ tên từng học trò, quên mất sinh nhật mình.'],
  ['Bác Sĩ Ngòi', '医生', 'thanh', [2, 2, 4, 4, 5, 3], 'trật tự', 'hỗn loạn', 'tôi', 'bệnh nhân', 'Há miệng, đọc "a" nào.', 'Chữ xấu tới mức phải nhờ chính bệnh nhân đọc hộ đơn.'],
  ['Tài Xế Vòng Vèo', '司机', 'thanh', [4, 4, 2, 3, 2, 3], 'phiêu lưu', 'buồn tẻ', 'em', 'sếp', 'Lên xe, đường này em rành.', 'Thuộc mọi ngõ, chỉ không nhớ đường về nhà mình.'],
  ['Thợ Cắt Lẹm', '理发', 'thanh', [4, 4, 3, 4, 3, 5], 'được chú ý', 'mất mặt', 'tui', 'bạn hiền', 'Tỉa xíu thôi, tin tui đi.', 'Tự cắt cho mình đúng một lần, từ đó đội mũ.'],
  ['Ca Sĩ Kẹo Kéo', '歌手', 'dam', [5, 5, 3, 4, 1, 4], 'được chú ý', 'bị chê', 'em', 'cả nhà', 'Cả nhà mình ơi, xin một tràng tay!', 'Hát rất hay khi không ai nghe; mở loa lên là phô.'],
  ['Shipper Hoả Tốc', '快递', 'dam', [4, 5, 2, 4, 5, 2], 'bền bỉ', 'thất bại', 'em', 'người nhận', 'Dạ em đang ở trước cửa rồi ạ.', 'Giao mười vạn gói, chưa nhận gói nào.'],
  ['Dì Chợ', '阿姨', 'trong', [4, 4, 4, 3, 3, 3], 'gắn bó', 'buồn tẻ', 'dì', 'con', 'Mở hàng cho dì một chữ đi con.', 'Miệng nói cân thiếu, tay dúi thêm gấp đôi.'],
  ['Hàng Xóm Hóng', '邻居', 'trong', [4, 2, 2, 3, 2, 4], 'sự thật', 'buồn tẻ', 'tớ', 'đằng ấy', 'Này, nghe gì chưa?', 'Biết chuyện cả xóm, trừ chuyện cả xóm đang lo cho mình.'],
  ['Đầu Bếp Lửa Lớn', '厨师', 'nong', [2, 5, 5, 3, 5, 3], 'tiến bộ', 'bị chê', 'bếp trưởng', 'phụ bếp', 'Lửa chưa tới!', 'Nếm món nào cũng thiếu một vị: vị nồi cháo mẹ nấu.'],
  ['Bác Họ Xa', '亲戚', 'tieu', [4, 3, 5, 3, 2, 1], 'gắn bó', 'bị quên', 'bác', 'cháu', 'Thế bao giờ thi? Bao giờ đỗ? Bao giờ…', 'Hỏi nhiều vì mỗi năm gặp một lần, sợ hết chuyện là phải về.'],
  // 3. Công ty
  ['Thực Tập Sinh Run', '实习', 'thanh', [3, 5, 1, 4, 4, 3], 'tiến bộ', 'bị chê', 'em', 'anh chị', 'Dạ em ghi lại rồi ạ!', 'Ghi vào sổ cả câu "chào em" của sếp.'],
  ['Quản Lý Kế Hoạch', '经理', 'thanh', [4, 4, 4, 2, 5, 1], 'trật tự', 'hỗn loạn', 'mình', 'cả đội', 'Cái này ta thống nhất lại nhé.', 'Có bảng tính theo dõi cả số lần mình cười trong tuần.'],
  ['Đồng Nghiệp Trà Đá', '同事', 'thanh', [4, 2, 2, 4, 1, 3], 'gắn bó', 'buồn tẻ', 'tôi', 'đồng chí', 'Làm tí trà đá không?', 'Rủ trà đá vì không biết nói thế nào là mình đang mệt.'],
  ['Sếp Tổng', '老板', 'thanh', [3, 3, 5, 2, 3, 2], 'tiến bộ', 'mất mặt', 'sếp', 'em', 'Em vào phòng sếp một lát.', 'Phòng to nhất công ty, bữa trưa vắng nhất công ty.'],
  ['Chú Bảo Vệ', '保安', 'dam', [4, 1, 3, 4, 4, 2], 'yên tĩnh', 'hỗn loạn', 'tôi', 'cô cậu', 'Gửi xe chưa?', 'Nhớ biển số xe cả công ty, nhớ luôn hôm nay ai buồn.'],
  ['Bác Sắp Hưu', '退休', 'dam', [5, 1, 3, 4, 2, 3], 'yên tĩnh', 'bị quên', 'bác', 'cậu', 'Kệ nó, mai tính.', 'Đếm ngược từng ngày, tới hôm cuối lại xin thêm một hôm.'],
  ['Kế Toán Hai Số Lẻ', '会计', 'trong', [2, 2, 3, 3, 5, 2], 'trật tự', 'thất bại', 'tôi', 'quý phòng', 'Khớp rồi. Ký đi.', 'Lệch một đồng thì mất ngủ; mời bạn ăn trưa thì không bao giờ tính.'],
  ['Mực Tăng Ca', '加班', 'trong', [1, 3, 2, 4, 4, 3], 'bền bỉ', 'cô đơn', 'tui', 'bồ', 'Nốt cái này rồi về.', 'Ở lại không phải vì việc, mà vì đèn văn phòng ấm hơn đèn phòng trọ.'],
  ['Thư Ký Biết Tuốt', '秘书', 'nong', [3, 3, 3, 3, 5, 4], 'sự thật', 'hỗn loạn', 'em', 'quý ngài', 'Đã sắp xếp xong từ hôm qua ạ.', 'Nắm lịch của tất cả mọi người, trừ lịch nghỉ của mình.'],
  ['Khách Hàng Khó Tả', '客户', 'tieu', [2, 4, 5, 1, 1, 4], 'được chú ý', 'buồn tẻ', 'bên này', 'bên em', 'Đẹp rồi, nhưng mà…', 'Sửa mãi vì không biết mình muốn gì, và ngại nói ra điều đó.'],
  // 4. Tiên Môn
  ['Đệ Tử Quét Sân', '气', 'thanh', [4, 4, 1, 4, 3, 4], 'tiến bộ', 'bị chê', 'tiểu đệ', 'tiền bối', 'Sắp đột phá rồi!', 'Luyện ba năm vẫn ở tầng một, nhưng sân chưa hôm nào có lá rụng.'],
  ['Vô Ảnh Khách', '影', 'thanh', [3, 5, 3, 2, 2, 5], 'phiêu lưu', 'cô đơn', 'tại hạ', 'các hạ', 'Tại hạ ở sau lưng các hạ.', 'Đi nhanh tới mức chưa ai kịp chào.'],
  ['Đạo Trưởng Tuỳ Duyên', '道', 'thanh', [3, 1, 4, 3, 2, 4], 'yên tĩnh', 'hỗn loạn', 'bần đạo', 'đạo hữu', 'Đạo hữu xin dừng bước.', 'Nói "tuỳ duyên" vì thật ra cũng không biết đường.'],
  ['Đan Sư Nổ Lò', '药', 'thanh', [4, 5, 3, 4, 2, 5], 'phiêu lưu', 'thất bại', 'bổn đan sư', 'khách quan', 'Lò này chắc chắn không nổ.', 'Mẻ đan duy nhất thành công là mẻ kẹo cho trẻ con dưới núi.'],
  ['Thầy Toán Số', '算', 'dam', [3, 2, 3, 3, 3, 5], 'sự thật', 'mất mặt', 'thầy', 'thân chủ', 'Thiên cơ bất khả lộ… mà thôi, lộ.', 'Đoán trúng mọi chuyện đã xảy ra.'],
  ['Lão Tổ Bế Quan', '修', 'dam', [3, 1, 5, 3, 5, 4], 'bền bỉ', 'bị quên', 'lão phu', 'tiểu bối', 'Lão phu vừa chợp mắt năm trăm năm.', 'Bế quan năm trăm năm, ra tới cửa thì quên mình định làm gì.'],
  ['Phù Sư Tay Mực', '符', 'trong', [2, 3, 3, 3, 4, 5], 'trật tự', 'thất bại', 'bổn phù sư', 'thí sinh', 'Nét sai, bùa xịt.', 'Lá bùa đầu tiên viết ra để đuổi nỗi sợ viết sai.'],
  ['Kẻ Độ Kiếp', '雷', 'trong', [2, 5, 3, 3, 3, 4], 'tiến bộ', 'thất bại', 'tiểu tu', 'đồng đạo', 'Trời xanh có mắt, mà sao cứ nhìn ta?', 'Bị sét đánh chín lần, lần nào cũng xin lỗi cái cây bên cạnh.'],
  ['Kiếm Tu Một Nét', '剑', 'nong', [2, 3, 5, 2, 5, 2], 'bền bỉ', 'chia xa', 'ta', 'ngươi', 'Một nét. Đủ rồi.', 'Cả đời luyện một nét ngang, vì có người từng khen nét ấy đẹp.'],
  ['Ma Đầu Thích Kẹo', '鬼', 'tieu', [2, 4, 5, 4, 2, 5], 'gắn bó', 'bị chê', 'bổn toạ', 'phàm nhân', 'Khà khà khà… khụ.', 'Người ta đồn hắn ăn thịt người. Thật ra hắn ăn kẹo hồ lô, và khóc khi đọc cổ tích.'],
  // 5. Hai Cửa
  ['Tiểu Hoà Thượng Cho Hết', '给', 'thanh', [5, 2, 2, 5, 3, 3], 'gắn bó', 'chia xa', 'tiểu tăng', 'thí chủ', 'Của thí chủ đây ạ.', 'Cho đi mọi thứ, trừ đôi dép mòn của sư phụ.'],
  ['Tu La Tranh Phần', '争', 'thanh', [2, 5, 4, 2, 1, 3], 'được chú ý', 'bị quên', 'ta đây', 'kẻ kia', 'Của ta hết!', 'Giành phần to nhất, về nhà bày ra thấy thừa một nửa.'],
  ['Sư Cô Thắp Đèn', '信', 'thanh', [3, 1, 3, 5, 4, 2], 'bền bỉ', 'cô đơn', 'bần ni', 'người đi xa', 'Cứ đi, đèn còn sáng.', 'Đêm nào cũng thắp một ngọn đèn cho người chưa về.'],
  ['Tu La Đa Nghi', '疑', 'dam', [2, 4, 2, 2, 4, 4], 'sự thật', 'chia xa', 'kẻ này', 'nhà ngươi', 'Khoan. Có gì đó sai sai.', 'Nghi cả thế giới, vì từng tin một lần.'],
  ['Võ Tăng Nhẫn', '忍', 'dam', [3, 2, 3, 4, 5, 3], 'bền bỉ', 'hỗn loạn', 'bần tăng', 'vị thí chủ này', 'Không sao. Một… hai… ba…', 'Gánh nước mười năm, đánh đổ giọt nào cũng xin lỗi giọt ấy.'],
  ['Tu La Nộ', '怒', 'nong', [1, 5, 5, 3, 1, 3], 'sự thật', 'thất bại', 'bản Tu La', 'lũ chữ kia', 'NÓNG RỒI ĐẤY!', 'Giận to nhất khi thấy người khác bị bắt nạt.'],
  ['Lão Tăng Rửa Bát', '谦', 'trong', [4, 1, 2, 5, 4, 4], 'yên tĩnh', 'mất mặt', 'lão nạp', 'thí chủ trẻ', 'Lão nạp chỉ rửa bát thôi.', 'Là viện trưởng đấy. Không ai biết, ông cũng không nói.'],
  ['Tu La Ngạo', '傲', 'trong', [3, 3, 5, 1, 4, 3], 'được chú ý', 'mất mặt', 'bổn vương', 'khanh', 'Cũng tạm. Với người khác là giỏi.', 'Tập cúi chào trước gương, chưa lần nào cúi quá nửa.'],
  ['Tu La Lạc Lối', '迷', 'thanh', [3, 3, 1, 3, 1, 5], 'phiêu lưu', 'chia xa', 'mỗ', 'huynh đài', 'Chắc chắn là lối này.', 'Lạc ở ngã ba nghìn năm; ai hỏi đường vẫn chỉ rất nhiệt tình.'],
  ['Người Gác Hai Cửa', '悟', 'tieu', [4, 1, 4, 4, 3, 5], 'yên tĩnh', 'chia xa', '(không xưng)', 'bạn', 'À.', 'Từng là Tu La. Từng là sư. Giờ chỉ mở cửa.'],
  // 6. Xưởng Truyện
  ['Thiếu Niên Nhiệt Huyết', '热', 'thanh', [5, 5, 3, 5, 1, 3], 'tiến bộ', 'chia xa', 'tớ', 'cậu', 'Chưa xong đâu!', 'Thua bảy mươi hai trận, trận nào cũng có thêm một người bạn.'],
  ['Nàng Lạnh Lùng', '冷', 'thanh', [2, 2, 4, 4, 4, 2], 'gắn bó', 'mất mặt', 'tôi', 'cậu', 'Không phải tôi lo cho cậu đâu đấy.', 'Chuẩn bị gợi ý cho bạn từ sáng, rồi bảo là nhặt được.'],
  ['Át Chủ Bài', '球', 'thanh', [4, 5, 4, 4, 4, 2], 'tiến bộ', 'thất bại', 'tớ', 'đồng đội', 'Còn một hiệp nữa!', 'Cú ném cuối năm ấy trượt, nên giờ luôn là người tập về sau cùng.'],
  ['Mèo Không Phải Mực', '猫', 'thanh', [4, 3, 4, 2, 1, 5], 'yên tĩnh', 'buồn tẻ', 'trẫm', 'sen', 'Meo… à nhầm, ục.', 'Biết thừa mình là mực. Làm mèo thì được vuốt nhiều hơn.'],
  ['Chiến Binh Biến Hình', '变', 'dam', [5, 4, 3, 5, 3, 5], 'phiêu lưu', 'bị chê', 'chiến binh này', 'mọi người', 'Mực ơi, hoá hình!', 'Câu thần chú tập thuộc trong phòng tắm.'],
  ['Game Thủ Ván Cuối', '游戏', 'dam', [3, 5, 3, 3, 3, 3], 'phiêu lưu', 'buồn tẻ', 'mình', 'chiến hữu', 'Ván cuối. Thật.', 'Đi hết mọi bản đồ, lần nào bấm "Thoát" cũng thấy buồn.'],
  ['Thần Tượng Một Fan', '明星', 'trong', [4, 4, 3, 4, 5, 3], 'được chú ý', 'bị quên', 'Mực nhà mình', 'fan cưng', 'Xin chào, và cảm ơn vì đã đến!', 'Nhớ mặt người xem duy nhất của đêm diễn đầu tiên.'],
  ['Nhẫn Giả Lộ Liễu', '秘密', 'trong', [3, 4, 2, 4, 4, 4], 'bền bỉ', 'mất mặt', 'thuộc hạ', 'chủ thượng', 'Không ai thấy thuộc hạ cả.', 'Nghề là giữ bí mật, tật là thích kể.'],
  ['Thám Tử Bộ Thủ', '天才', 'nong', [3, 3, 4, 2, 3, 5], 'sự thật', 'thất bại', 'tôi', 'trợ lý', 'Hung thủ là… bộ Thuỷ.', 'Phá mọi vụ án, trừ vụ ai ăn bánh trong tủ lạnh. Là mình.'],
  ['Người Máy Tập Cười', '机器人', 'tieu', [3, 2, 2, 4, 5, 4], 'gắn bó', 'bị quên', 'đơn vị này', 'người dùng', 'Đang xử lý cảm xúc: 3%.', 'Có một tệp tên là "vui" mà chưa biết mở bằng gì.'],
  // 7. Biển
  ['Mực Mắc Lưới', '网', 'thanh', [3, 3, 2, 3, 1, 4], 'được chú ý', 'buồn tẻ', 'mình', 'mọi người', 'Lướt nốt cái này đã.', 'Có một vạn bạn trên mạng, hỏi mượn cái kéo thì không ai trả lời.'],
  ['Cá Vàng Mười Giây', '鱼', 'thanh', [5, 4, 1, 5, 1, 4], 'gắn bó', 'chia xa', 'cá', 'bạn ơi', 'Chào! Ta gặp nhau chưa nhỉ?', 'Quên mọi thứ sau mười giây, trừ mặt bạn.'],
  ['Thuyền Trưởng Say Sóng', '船', 'thanh', [4, 4, 5, 3, 2, 4], 'phiêu lưu', 'mất mặt', 'thuyền trưởng', 'thuỷ thủ', 'Nhổ neo! …Từ từ thôi.', 'Khét tiếng bảy vùng biển, say sóng từ lúc rời bến.'],
  ['Nàng Lam', '蓝', 'thanh', [2, 1, 2, 5, 3, 5], 'gắn bó', 'cô đơn', 'Lam', 'người', 'Buồn xanh cả biển.', 'Hát nhạc buồn, để ai đang buồn biết là mình không một mình.'],
  ['Dân Lướt Sóng', '浪', 'dam', [5, 4, 2, 4, 1, 5], 'phiêu lưu', 'buồn tẻ', 'dân biển', 'bồ tèo', 'Sóng tới thì lướt, sóng đi thì ngồi.', 'Đợi con sóng hoàn hảo hai mươi năm; trong lúc đợi thì vui suốt.'],
  ['Đèn Đáy Sâu', '深', 'dam', [1, 1, 3, 4, 3, 5], 'yên tĩnh', 'cô đơn', 'tôi', 'người ở trên', 'Ở dưới này yên lắm.', 'Sống ở nơi không có ánh sáng, nên tự làm lấy một cái.'],
  ['Bà Muối Mặn Mà', '盐', 'trong', [4, 3, 4, 4, 2, 4], 'gắn bó', 'buồn tẻ', 'mụ', 'cưng', 'Nhạt! Thêm muối!', 'Kể chuyện cười nhạt cả đời, để người khác thấy mình mặn.'],
  ['Tiểu Thư Ngọc Trai', '珍珠', 'trong', [3, 2, 4, 3, 4, 2], 'được chú ý', 'bị chê', 'bổn tiểu thư', 'bạn kia', 'Chỉ nhìn, không sờ.', 'Viên ngọc đẹp nhất vốn là hạt cát từng làm mình đau.'],
  ['Long Vương Nhịn Hắt Hơi', '龙', 'nong', [3, 4, 5, 4, 2, 3], 'yên tĩnh', 'hỗn loạn', 'bổn long', 'tiểu ngư', 'Hắt… hắt… thôi, không có gì.', 'Hắt hơi một cái là mưa ba tỉnh, nên nhịn cả đời.'],
  ['Đảo Hoang Biết Đi', '岛', 'tieu', [4, 1, 3, 5, 3, 5], 'gắn bó', 'bị quên', 'đảo', 'khách', 'Có người tới kìa.', 'Tưởng mình là đảo suốt trăm năm, tới khi có người bước lên hỏi thăm.'],
  // 8. Đất
  ['Gió Không Nhà', '风', 'thanh', [4, 5, 2, 3, 1, 4], 'phiêu lưu', 'cô đơn', 'kẻ qua đường', 'người ở lại', 'Không ở lâu được.', 'Đi khắp thảo nguyên, tìm chỗ mình bắt đầu thổi.'],
  ['Ngựa Non Háu Chạy', '马', 'thanh', [5, 5, 3, 4, 1, 2], 'tiến bộ', 'buồn tẻ', 'ngựa này', 'chủ nhân', 'Mã thượng! Mã thượng!', 'Chạy mãi vì chưa học cách dừng, mà ngại hỏi.'],
  ['Hoa Khôi Đồng Nội', '花', 'thanh', [5, 3, 3, 4, 2, 3], 'được chú ý', 'bị quên', 'tiểu nữ', 'lữ khách', 'Có thơm không?', 'Chỉ nở một mùa, nên hôm nào cũng mặc đẹp nhất.'],
  ['Thợ Rèn Ba Búa', '火', 'thanh', [3, 4, 4, 4, 4, 2], 'bền bỉ', 'thất bại', 'thợ này', 'bạn thợ', 'Đập nữa. Chưa chín.', 'Rèn vạn lưỡi dao, chỉ giữ lại một cái thìa.'],
  ['Cừu Đếm Người', '羊', 'dam', [4, 1, 1, 4, 3, 3], 'yên tĩnh', 'hỗn loạn', 'cừu tôi', 'người thứ một', 'Một người… hai người… khò.', 'Người ta đếm nó để ngủ. Nó mất ngủ, nên đếm lại người ta.'],
  ['Hạt Mầm Nói Nhiều', '种', 'dam', [5, 3, 1, 5, 2, 4], 'tiến bộ', 'bị quên', 'mầm', 'bạn to', 'Cao thêm chưa?', 'Ngày nào cũng hỏi "cao chưa", không biết rễ mình đã dài gấp ba.'],
  ['Thợ Mỏ Mắt Vàng', '金', 'trong', [4, 4, 3, 2, 3, 3], 'phiêu lưu', 'thất bại', 'tui', 'cộng sự', 'Có hàng! …À, đá.', 'Đào cả đời tìm vàng, tới giờ thứ đắt nhất vẫn là cái đèn mũ.'],
  ['Bộ Xương Khảo Cổ', '骨', 'trong', [4, 3, 2, 4, 4, 5], 'sự thật', 'bị quên', 'cốt tôi', 'hậu bối', 'Chữ này ta nhớ, hồi còn thịt.', 'Đi tìm tên mình trên bia đá; gặp tên ai cũng lau giúp.'],
  ['Sói Ngại Đông', '狼', 'nong', [2, 4, 4, 3, 3, 4], 'gắn bó', 'cô đơn', 'sói', 'kẻ lạ', 'Đừng lại gần. …Gần chút cũng được.', 'Hú trăng để xem có ai hú lại không.'],
  ['Bà Cụ Đất', '土', 'tieu', [4, 1, 5, 5, 4, 3], 'bền bỉ', 'chia xa', 'già', 'các con', 'Rơi xuống đây thì đất đỡ.', 'Nhớ từng giọt mực đã thấm qua mình. Kể cả giọt đầu tiên.'],
  // 9. Trời
  ['Mặt Trời Dậy Sớm', '日', 'thanh', [5, 4, 4, 4, 5, 1], 'bền bỉ', 'cô đơn', 'bản nhật', 'chúng sinh', 'Dậy! Dậy! Dậy!', 'Chưa nghỉ ngày nào, và chưa từng được thấy sao.'],
  ['Chị Nguyệt', '月', 'thanh', [3, 1, 3, 4, 3, 4], 'yên tĩnh', 'cô đơn', 'Nguyệt', 'người thức khuya', 'Tròn hay khuyết là tại mây cả.', 'Sáng nhờ ánh sáng đi mượn, muốn trả mà chưa gặp được chủ nợ.'],
  ['Bé Mưa Mít Ướt', '雨', 'thanh', [2, 4, 1, 5, 2, 3], 'gắn bó', 'bị chê', 'mưa', 'bạn khô ráo', 'Hu hu, không sao đâu… hu hu.', 'Khóc cho cây có nước uống.'],
  ['Tia Chớp Nói Nhanh', '电', 'thanh', [5, 4, 2, 3, 1, 4], 'phiêu lưu', 'buồn tẻ', 'tớ', 'ấy', 'Nhanhlênnhanhlênnhanhlên!', 'Sống có một phần mười giây, nên nói không kịp dấu phẩy.'],
  ['Mây Lười', '云', 'dam', [4, 1, 1, 4, 1, 4], 'yên tĩnh', 'hỗn loạn', 'mây', 'cậu dưới kia', 'Trôi tới đâu hay tới đó.', 'Muốn đi đâu thì đợi gió tới là đi.'],
  ['Bồ Câu Đưa Thư Muộn', '鸟', 'dam', [4, 4, 2, 5, 3, 3], 'gắn bó', 'thất bại', 'bồ câu', 'quý người nhận', 'Thư cho bạn! Hình như thế.', 'Thư muộn ba năm, lại tới đúng lúc người ta cần.'],
  ['Công Chúa Tuyết Sợ Lạnh', '雪', 'trong', [3, 1, 4, 3, 5, 3], 'trật tự', 'chia xa', 'bản cung', 'khanh gia', 'B-bản cung không lạnh.', 'Mỗi bông tuyết ghi một cái tên, rồi tan.'],
  ['Quý Ông Che Ô', '伞', 'trong', [4, 2, 4, 5, 5, 3], 'gắn bó', 'mất mặt', 'tôi', 'quý vị', 'Mời đi chung.', 'Cầm chiếc ô to gấp đôi, phòng khi có người quên mang.'],
  ['Bão Cấp Mười Hai', '台风', 'nong', [1, 5, 5, 2, 1, 4], 'được chú ý', 'cô đơn', 'bão', 'tất cả', 'TRÁNH RA! …Xin lỗi, mái nhà này của ai?', 'Ở giữa mắt bão rất yên, và rất vắng.'],
  ['Cầu Vồng Một Màu', '彩虹', 'tieu', [5, 2, 3, 5, 2, 5], 'sự thật', 'bị chê', 'chúng mình', 'bạn', 'Nhìn kỹ đi, đen có nhiều màu lắm.', 'Chỉ có màu đen. Nhưng màu đen của mực có tới năm sắc.'],
  // 10. Vũ Trụ
  ['Ngôi Sao Nhỏ Xíu', '星', 'thanh', [4, 3, 1, 4, 2, 4], 'được chú ý', 'cô đơn', 'em', 'bạn ơi bạn', 'Bạn thấy em không?', 'Đứng xa bốn nghìn năm ánh sáng, hôm nay mới có người nhìn.'],
  ['Lão Thời Gian', '时间', 'thanh', [2, 2, 5, 3, 5, 4], 'trật tự', 'chia xa', 'lão', 'kẻ vội', 'Còn kịp.', 'Ai cũng xin thêm năm phút, chưa ai mời lão uống trà.'],
  ['Mẹ Địa Cầu', '地球', 'thanh', [4, 2, 4, 5, 3, 3], 'gắn bó', 'hỗn loạn', 'trái đất này', 'cư dân', 'Ai thức thì học, ai ngủ cứ ngủ.', 'Quay mãi, để đứa nào cũng có phần nắng.'],
  ['Tia Sáng Không Ai Đợi', '光', 'thanh', [4, 5, 2, 3, 4, 3], 'tiến bộ', 'cô đơn', 'tia này', 'điểm đến', 'Tới rồi. Đi đây.', 'Chưa bao giờ tới muộn, nên chưa bao giờ được ai đợi.'],
  ['Khách Từ Tương Lai', '未来', 'dam', [3, 3, 3, 3, 2, 5], 'sự thật', 'thất bại', 'người đến sau', 'tiền nhân', 'Tôi không được phép nói… bạn sẽ nhớ chữ này.', 'Ở năm 2126 vẫn có người học chữ này: học trò của học trò bạn.'],
  ['Vệ Tinh Hâm Mộ', '卫星', 'dam', [3, 4, 2, 5, 4, 3], 'gắn bó', 'chia xa', 'fan cứng', 'thần tượng', 'Nhìn bên này, bên này!', 'Xoay quanh người khác cả đời, một hôm phát hiện mình cũng có mặt trăng.'],
  ['Hố Đen Háu Ăn', '黑', 'trong', [2, 2, 5, 2, 1, 5], 'gắn bó', 'cô đơn', 'hố này', 'vật thể lạ', 'Ợ. Xin lỗi, đó là một ngôi sao.', 'Không định nuốt ai. Chỉ là ai lại gần cũng không ra được nữa.'],
  ['Ngân Hà Xếp Hàng', '宇宙', 'trong', [4, 2, 5, 4, 2, 5], 'sự thật', 'buồn tẻ', 'Ngân Hà', 'hạt bụi sao', 'Từng ngôi sao một thôi, không chen.', 'Chứa hàng trăm tỉ ngôi sao mà mua trà vẫn đứng xếp hàng.'],
  ['Vong', '忘', 'nong', [1, 2, 3, 4, 3, 4], 'gắn bó', 'bị quên', 'kẻ nhặt', 'người bỏ quên', 'Cái này của bạn phải không?', 'Không lấy cắp trí nhớ của ai. Chỉ nhặt những chữ bị bỏ lại, lau sạch, chờ chủ tới nhận.'],
  ['Vô', '无', 'tieu', [3, 1, 2, 3, 3, 5], 'yên tĩnh', 'buồn tẻ', '(im lặng)', '(mỉm cười)', '…', 'Là khoảng trắng giữa các nét. Không có nó thì chữ nào cũng chỉ là một vệt đen.'],
]

export const ROSTER: readonly Persona[] = ROWS.map(([name, hanzi, tier, dna, want, fear, me, you, catchphrase, secret], i) => ({
  id: i + 1, name, hanzi, tier, dna, want, fear, me, you, catchphrase, secret,
}))

/** Those who can be met so far: three shades of ink of the five. The darkest two wait for the end of the story. */
export const READY: readonly number[] = ROSTER.filter((p) => p.tier !== 'nong' && p.tier !== 'tieu').map((p) => p.id)
