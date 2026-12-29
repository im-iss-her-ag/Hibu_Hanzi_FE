# Kế hoạch "Mực và Son": nhân vật, chuyển động, chạm vuốt

> **29/12/2026: đã gỡ khỏi app, sẽ làm lại sau.** Code cũ nằm ở commit 9548551 của repo FE (`src/mascot`, `src/world`). Tài liệu này giữ lại để tham khảo.

Ngày lập: 23/12/2026. Phạm vi: chỉ FE. Không đổi API, không thêm thư viện.

## 1. Mục tiêu

Người học mở app thấy có **người học cùng**, làm đúng thì **thấy vui ngay**, học xong thì **thấy mình đọc được gì mới**. Ba việc này phục vụ một con số: người học quay lại vào hôm sau.

Giữ nguyên hai điều đang tốt: app nhẹ, và chữ Hán vẫn là thứ nổi nhất trên màn hình học.

## 2. Hai nhân vật

### Mực, chú mực nhỏ
- "Mực" vừa là con mực, vừa là mực viết chữ. Chỉ người Việt mới có trò chơi chữ này.
- Thân hình giọt mực, mắt to, xúc tu ngắn, má đỏ son.
- **Mực là thanh tiến độ sống.** Sáng ra Mực nhạt màu vì cạn mực. Mỗi chữ mới học được, mực dâng lên trong thân. Đủ mục tiêu ngày thì Mực đầy, nhảy lên vui.
- Tính cách: tò mò, ấm áp, hơi hậu đậu. Nói ngắn, xưng "mình", gọi "bạn". Không trách móc, không dọa mất chuỗi.
- Các dáng: `idle` (chớp mắt, xúc tu đung đưa), `happy`, `cheer` (nhảy), `think`, `oops` (trả lời sai), `sleep` (khuya), `write` (cầm bút), `wave` (chào), `peek` (thò đầu ở mép).

### Son, con dấu son
- Khối dấu đỏ có mặt và hai chân, chỉ xuất hiện lúc **kết thúc một việc**: nhảy xuống, đóng dấu, để lại dấu son.
- Dấu là lời phê thật của thầy cô Trung Quốc, có kèm âm Hán Việt nên cũng là học: `满分` mãn phân (100%), `优` ưu (từ 80%), `良` lương (từ 60%), `加油` gia du, nghĩa là cố lên (dưới 60%), `完` hoàn (xong một buổi không chấm điểm).

### Quy tắc xuất hiện
1. Mỗi màn hình chỉ có **một** Mực.
2. Mực không bao giờ che chữ, nút, hay vùng đang đọc. Chỗ chật thì chỉ thò đầu ở mép.
3. Mỗi lần vào một màn hình, Mực tự nói **tối đa một câu**, tự ẩn sau 7 giây. Bạn chạm vào Mực thì Mực nói thêm.
4. Có công tắc tắt nhân vật và tắt âm thanh trong menu ⋯.

## 3. Ngôn ngữ chuyển động

Giao diện chung vẫn êm như hiện nay (120 đến 320 ms, không nảy). **Chỉ ba nơi được nảy**: nhân vật, phản hồi đúng/sai, và khoảnh khắc hoàn thành.

| Tình huống | Chuyển động | Âm thanh | Rung |
|---|---|---|---|
| Đúng | Ô nảy nhẹ, tia mực nhỏ | hai nốt gảy đi lên | 8 ms |
| Sai | Ô lắc ngang, Mực "ơ" | một tiếng gỗ trầm | 10-40-10 |
| Lật thẻ | Lật 3D quanh trục dọc | tiếng giấy rất khẽ | không |
| Vuốt thẻ | Thẻ theo ngón tay, nghiêng dần, hiện dấu Nhớ / Chưa nhớ, thả thì bay ra | tiếng giấy | 8 ms |
| Xong buổi | Son đóng dấu, tia mực, số đếm lên | tiếng "cộp" rồi ba nốt | 20 ms |
| Mở chữ từ kho chữ | Chữ trong ô phóng thành chữ lớn | không | không |

Kỹ thuật: CSS, Web Animations và SVG. Không Lottie, không GSAP. Chỉ chạy `transform`, `opacity`, `clip-path`. Dừng mọi vòng lặp khi tab ẩn. `prefers-reduced-motion`: bỏ di chuyển, giữ đổi màu và hiện/ẩn.

Âm thanh tổng hợp bằng WebAudio (không tải file), nhỏ, không phát trước lần chạm đầu tiên.

## 4. Từng màn hình

### 4.1 Hôm nay
- Vòng tròn tiến độ được thay bằng **Mực đang đầy dần**, có bong bóng lời nhắc hợp tình huống: thẻ sắp quên, chuỗi ngày chờ, lâu ngày quay lại, khuya rồi.
- Chuỗi ngày thêm **hàng bảy dấu son** T2 đến CN. Học xong chữ đầu tiên trong ngày thì ô hôm nay được đóng dấu.
- Thêm số **"đọc được N từ"**, chạm vào xem danh sách từ.

### 4.2 Học chữ mới
- **Vuốt phải = Đã nhớ, vuốt trái = Thêm vào ôn**, có dấu hiện dần khi kéo. Nút bấm và phím 1, 2 giữ nguyên.
- Viết xong chữ (chế độ Viết) thì có dấu son nhỏ ở góc ô chữ.
- **Kết buổi: "Đọc được rồi".** Hiện các từ ghép vừa mở khoá nhờ chữ mới học. Chạm để lật xem âm Hán Việt, nghĩa và nghe.
- Số đo thật trên kho từ: học 10 chữ đọc được 5 từ, 20 chữ được 32, 100 chữ được 138. Câu ví dụ trọn vẹn thì 50 chữ vẫn chưa đọc được câu nào, nên bản này chỉ làm với từ.

### 4.3 Ôn tập
- Thẻ lật 3D, vuốt bay theo đà tay, chuỗi trả lời đúng liên tiếp hiện nhỏ từ 3 trở lên.
- Kết phiên: Son đóng dấu theo tỉ lệ nhớ, số đếm lên.

### 4.4 Flashcard
- **Đường học uốn lượn** như một nét bút, mỗi chặng là một mắt trên đường, chặng đã đạt có dấu son, Mực đứng ở chặng hiện tại.
- Xấp thẻ thật: thấy hai thẻ bên dưới, thẻ sau trồi lên khi thẻ trước bay đi.
- Câu xếp từ: **kéo thả** hoặc chạm, các ô trượt về chỗ.
- Câu nối: cặp đúng cùng nảy rồi mờ đi.
- Kết quả: Son đóng dấu, Mực phản ứng theo điểm.

### 4.5 Màn chữ và kho chữ
- Mực **thò đầu ở mép phải**. Chạm thì trượt ra, nói một điều về chính chữ đang xem, lấy từ dữ liệu thật (từ Hán Việt bạn đã biết, thử viết, chữ cùng âm).
- Chạm một chữ trong kho: chữ đó phóng lên thành chữ lớn.

### 4.6 Bạn đồng hành ở góc
- Kéo được Mực, thả thì trượt về góc gần nhất và nhớ chỗ. Vuốt Mực ra khỏi mép thì thu lại thành thò đầu.
- Bảng kéo từ đáy trên điện thoại: kéo tay cầm xuống để đóng.
- App đã cài về máy: huy hiệu số thẻ cần ôn trên biểu tượng app.

### Không làm trong đợt này
Bảng xếp hạng, tim/mạng, tiền ảo, thông báo đẩy khi app đóng (cần BE gửi), Lottie, tính năng AI.

## 5. Chia việc

| Ai | Phần việc | Sở hữu file |
|---|---|---|
| Đạo diễn (Opus) | Vẽ hai nhân vật, bộ chuyển động và âm thanh dùng chung, chữ phóng từ kho, tích hợp, nghiệm thu | `src/mascot/*` (trừ `companion/`), `src/motion/*`, `App.tsx`, `StudioCenter.tsx`, `DESIGN-SYSTEM.md` |
| Sonnet A, "Đồng hành" | 4.1, 4.6, phần Mực ở 4.5, công tắc trong menu, Mực ở trang chào | `src/mascot/companion/*`, `src/today/TodayView.tsx`, `styles/today.css`, `Navbar.tsx`, `dialog.css` (chỉ phần tay cầm), `ModeChooser.*` |
| Sonnet B, "Flashcard" | 4.4 | `src/flashcard/**` trừ `ModeChooser.*`, `appMode.*` |
| Sonnet C, "Học và ôn" | 4.2, 4.3, từ đọc được, phản hồi ở Đoán nghĩa Hán Việt | `src/today/LearnStep.tsx`, `src/learn/readable.ts`, `src/today/Readable*`, `ReviewSession.tsx`, `HanziWriterCanvas.tsx`, `HanVietQuiz.tsx`, `StatsView.tsx`, `styles/learn-review.css`, `styles/quiz.css`, `styles/stats.css` |

Nền móng phải xong trước khi giao việc, để ba người dùng cùng một bộ nhân vật và cùng một nhịp.

## 6. Tiêu chí nghiệm thu

1. **Nhẹ:** JS và CSS của lần mở đầu tăng tối đa 18 KB gzip. Không thêm thư viện, không thêm ảnh hay âm thanh phải tải.
2. **Mượt:** không tác vụ nào quá 50 ms do chuyển động gây ra, không vòng lặp nào chạy khi tab ẩn.
3. **Không cản đường:** chuyển động không bắt người học chờ. Chạm liên tục vẫn đúng, không mất hay nhân đôi câu trả lời.
4. **Đẹp ở mọi cỡ:** 360×640, 390×844, 820×1180, 1440×900, sáng và tối. Không tràn, không che nút.
5. **Dùng được bằng phím và trình đọc màn hình:** mọi cử chỉ đều có nút tương đương; nhân vật không chen vào thứ tự Tab quá một lần.
6. **Giảm chuyển động:** app vẫn đủ phản hồi khi bật.
7. **Dữ liệu cũ nguyên vẹn:** không đổi định dạng `hibu_srs_v1`, `hibu_daily_v1`, `hibu_flash_v1`.
8. `npx tsc --noEmit` sạch, `npm test` qua hết, có test cho phần logic mới.

## 7. Trình tự

1. Nền móng: nhân vật, chuyển động, âm thanh, công tắc.
2. Ba Sonnet làm song song.
3. Nghiệm thu từng phần trên bản build thật, theo mục 6.
4. Ghép lại, tự chơi trọn một ngày học trên điện thoại và máy tính, sửa tiếp.
5. Cập nhật `DESIGN-SYSTEM.md`.

## 8. Kết quả nghiệm thu (23/12/2026)

Chơi trọn một ngày học (ôn, học chữ mới, ôn lại, đọc được, tra chữ, Flashcard 20 thẻ và 40 điểm kiểm tra) trên bản build thật ở 360×640, 390×844, 820×1180 và 1440×900, có cả sáng, tối và giảm chuyển động.

- Lần mở đầu tăng 15,3 KB gzip (257,8 → 273,1 KB), trong hạn mức 18 KB.
- `tsc` sạch, 151/151 test qua. Không có lỗi console nào từ app.
- Lỗi tìm ra khi ghép và đã sửa: Back bị lệch một nhịp sau khi đi thẳng từ “Học chữ mới” sang “Ôn ngay”.

Chưa thử: điện thoại thật, Safari, Firefox, âm thanh nghe bằng tai, độ rung, số trên icon app đã cài, trình đọc màn hình.
