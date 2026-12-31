# Đợt 3: mọi thứ về một chữ đều do Mực dẫn

Chủ app yêu cầu (31/12/2026): làm luôn Mực lướt thanh; "Diễn" đổi tên thành "Tượng hình"; chuẩn hoá các chức năng, xoáy vào một nhân vật là Mực như các web lớn: Mực biểu diễn, rồi Mực giải thích, rồi mẹo nhớ nhanh từ Mực.

Đọc trước: [de-bai.md](de-bai.md) (luật chung), [giao-viec-2.md](giao-viec-2.md) mục "Luật mã" (vẫn đúng), [cham-doc.md](cham-doc.md), rồi chạy app và mở `/?ban=moi` chơi thử một bài.

## Bảng tên, dùng thống nhất ở mọi nơi

| Việc Mực làm | Tên đầy đủ | Tên ngắn trên nút hẹp | Thay cho |
|---|---|---|---|
| Hoá thành hình của chữ | **Tượng hình** | Tượng hình | Diễn |
| Tách chữ, kể nguồn gốc | **Mực giải thích** | Giải thích | Chiết tự, Nguồn gốc |
| Câu nhớ nhanh | **Mẹo của Mực** | Mẹo nhớ | Mẹo nhớ |
| Luyện thanh bằng giọng | **Mực lướt thanh** | Lướt thanh | Nói thử thanh điệu |

- Thứ tự luôn là bốn việc trên. "Nét" và "Viết" giữ nguyên tên.
- "Tượng hình" là tên chức năng. Động từ trong câu nói vẫn là "diễn": "Mực đang diễn gì?", "buổi diễn". Nút "Diễn lại" của một cảnh đổi thành "Xem lại"; "Diễn lại" của cả bài giữ nguyên.
- Mực xưng "mình", gọi người học là "bạn". Câu ngắn, vui, không dạy đời. Không thêm kiến thức ngoài dữ liệu: phần giải thích và mẹo lấy nguyên văn từ từ điển, Mực chỉ thêm câu dẫn.
- Chỉ một con mực khăn đỏ. Tay là xúc tu trơn: không ngón, không bàn tay, không nắm đấm.

## Ai làm gì

| Phần | Ai | Thư mục được sửa |
|---|---|---|
| Nghe và chấm | A | `src/voice/surf/` (mới); `src/voice/engine`, `src/voice/scoring` chỉ khi thật cần, không đổi kết quả của bộ cũ |
| Mặt biển và Mực lướt | B | `src/tour/surf/` trừ `types.ts` |
| Tên gọi, trang chữ của Mực, ghép vào bài | C | `src/tour/char/` (mới), `src/tour/course/`, `src/tour/stage/`, `src/tour/Peek.tsx`, và nhãn chữ trong app cũ |
| Ghép, duyệt | trưởng nhóm | `src/tour/TourApp.tsx`, `src/tour/tour-app.css`, `src/tour/land/`, `src/App.tsx` (phần mở bộ luyện thanh), `types.ts` |

Hợp đồng: [src/tour/surf/types.ts](../../src/tour/surf/types.ts). Cần đổi thì nhắn trưởng nhóm.

## Mực lướt thanh: cách chơi

1. Nghe mẫu: Mực tự lướt trọn con sóng theo tiếng bản ngữ.
2. Đến lượt bạn: nói, giọng lên thì Mực bay lên, giọng xuống thì Mực lặn xuống, ngay lúc đang nói.
3. Nói xong: vệt bọt của bạn nằm đè lên con sóng mẫu, thấy ngay lệch ở đâu. Một trong ba mức **Chuẩn rồi · Gần đúng · Thử lại**, và đúng một lời nhắc. Không có số điểm.

Mỗi thanh một con sóng dễ nhớ: thanh 1 lướt phẳng trên cao, thanh 2 phóng lên, thanh 3 lặn chạm viên ngọc rồi ngoi lên, thanh 4 trượt thác. Từ hai chữ là hai con sóng nối nhau, đã tính biến điệu (nǐ hǎo đọc ní hǎo).

Nguyên tắc: báo oan tệ hơn khen nhầm. Nghe không rõ thì nói "chưa nghe rõ", không tính sai. Kết quả không đụng lịch ôn, không chặn bài, không lưu và không gửi tiếng nói đi đâu. Không có micro thì vẫn nghe mẫu và đi tiếp được.
