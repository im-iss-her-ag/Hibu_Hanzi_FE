# Bản mới của app: đề bài chung (31/12/2026)

## Chủ app nói gì (nguyên ý)

- App phải mượt. Nhất là **Diễn**: bấm vào nhiều khi phải chờ một lúc.
- App đang xếp lôm côm, **không chia bài vở**, không có cách học nào để học cho hiệu quả.
- Giao diện hơi xấu. Muốn **nịnh mắt**, nền động, chuyển động như **phim hoạt hình**, sáng tạo và **nhiều màu sắc**.
- Phần Diễn đã đạt. Câu hỏi chính: **làm sao để cả app xoay quanh Diễn**.

## App hiện tại (sự thật, đừng đo lại)

- React 19, Vite 8, TypeScript, CSS thuần. Không có thư viện chuyển động nào. Gốc: `/mnt/sda1/hieubm/Hibu_Hanzi/FE`.
- Lần đầu mở phải chọn giữa hai app tách rời: "Truyền thống" (Hôm nay, Học, Ôn tập, Kho chữ) và "Flashcard" (đường gồm các chặng từ vựng). Hai bên không biết tiến độ của nhau.
- "Hôm nay" cho 5/10/20 chữ mới theo **tần suất** (`src/learn/daily.ts`, 20 chữ đầu ở `src/learn/starter.ts`), không theo chủ đề. Bước học: `src/today/LearnStep.tsx`. Ôn: `src/components/ReviewSession.tsx`, thang cố định 1/3/7/14/30/90/180 ngày (`src/learn/srs.ts`), chỉ có Nhớ và Quên.
- Diễn là 1 trong 4 nút (Chữ, Diễn, Nét, Viết) ở trang một chữ. Không xuất hiện khi học, khi ôn, khi làm bài.
- Màu: giấy be, mực đen, son đỏ (`src/styles/tokens.css`). Có nền tối. Ảnh chụp: `/tmp/claude-1000/s/063817514659/scratchpad/ra/truoc-may.png` và `truoc-dt.png`.

## Diễn là gì

Mỗi chữ HSK 1 đến 5 (1500 chữ) có một cảnh hoạt hình SVG vài giây: nét chữ chảy ra thành con mực, mực diễn nghĩa của chữ, rồi chảy về thành chữ. Kiểu "Khối màu": mảng màu phẳng, hình to, không viền, nền giấy vàng nhạt `#e4d8c2`, mực đen `#1d1a16`.
Xem: `docs/muc-nhan-vat/xem.html`. Nhúng vào trang HTML khác: đặt `window.GOC = '../muc-nhan-vat/'`, nhúng `kieu.css` và `nap.js`, rồi làm như `xem.html` (`new San(phanTu, 'mau')`, `.vao(chữ)`, `.ve({u, ta})`). Nhạc cụ sẵn có: nhân vật, đồ vật, cây cối, nhà cửa trong `nhan-vat.js`, `do-canh.js`, `nhom/`.

1500 chữ đã chia sẵn thành **53 nhóm nghĩa** (biến `NHOM` trong `docs/muc-nhan-vat/chu.js`, tên và kịch bản từng chữ ở `docs/muc-dien/nhom-chu.md`): Gia đình, Con vật, Số đếm, Cây hoa quả, Đồ ăn… Riêng HSK 1 có 300 chữ, trải trên gần hết các nhóm (ví dụ Gia đình 12, Xưng hô 7, Số đếm 14, Phương hướng 20, Trợ từ 18).

Từ điển đầy đủ (chữ, bộ phận, cách đọc, âm Hán Việt, 7419 từ có cấp HSK): `/tmp/claude-1000/s/063817514659/scratchpad/data/bundle.json`.

## Luật chung

- **Không commit, không push, không deploy, không đăng gì lên mạng, không tạo artifact.** Tất cả ở máy này.
- Không đụng `BE/`, `.env*`, cơ sở dữ liệu. API thật chỉ được đọc (bản chép ở trên là đủ).
- Không sửa gì trong `docs/muc-nhan-vat/` và `docs/muc-dien/`.
- Tay mực là **xúc tu trơn**: không ngón, không bàn tay, không nắm đấm. Mực đồng hành trong app chỉ có **một** con, quấn khăn đỏ.
- Chữ trên giao diện: tiếng Việt, ngắn, dễ hiểu, không phô thuật ngữ.
- Chủ app rất ghét thứ bị **lệch, không căn giữa**.
- Mở app bằng Chrome ẩn: xem `/tmp/claude-1000/s/063817514659/scratchpad/h.cjs`, `do.cjs`, `anh.cjs` (server xem thử bản cũ đang chạy ở cổng 5203, đừng tắt). Cần server riêng thì dùng cổng của mình và tắt khi xong. Tệp tạm để trong thư mục con mang tên việc của bạn ở `/tmp/claude-1000/s/063817514659/scratchpad/`.
- Máy đang có 5 người cùng làm: mỗi lần chỉ mở một Chrome, mỗi lệnh khoảng một phút trở xuống.
- Viết báo cáo cho trưởng nhóm đọc: ngắn, có số đo, nói rõ chỗ chưa thử.
