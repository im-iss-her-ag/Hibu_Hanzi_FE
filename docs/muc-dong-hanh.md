# Mực đồng hành: một con, dáng cơ bản

**Trạng thái (29/12/2026):** đã làm và đã kiểm trên Chrome, các cỡ 360, 390, 768, 844 ngang, 1440, sáng và tối. Lần mở đầu tăng 1,5 KB (gzip). Chưa thử trên máy thật, Safari, Firefox.

Viết 29/12/2026. Chủ dự án chốt: chỉ **một** con mực đồng hành, vẽ theo kiểu "Khối màu" của [muc-huong.html](muc-huong.html). Đã có nút Diễn kể nghĩa từng chữ, nên con này không cần kể gì thêm: nó ngồi cạnh, phản ứng, thỉnh thoảng nói một câu. Bản cũ (`src/mascot`, 34 nghìn dòng) quá lớn và đã gỡ. Bản mới phải nhỏ.

## 1. Nó là ai

- Tên: **Mực**. Xưng "mình", gọi "bạn". Hơi đanh đá mà thương. Ghẹo thói quen, không ghẹo năng lực. Số nào nói ra cũng là số thật.
- Thân đen, hai mắt chấm, một miếng liền, 5 tua ngắn, 2 tua dài. **Không miệng, không má hồng, không ngón tay, không bàn tay, không vòng ở tua.** Tua chỉ là tua trơn.
- Dấu nhận ra: **khăn son** quấn ngang dưới mắt. Mực trong cảnh Diễn không có khăn, nên không lẫn.
- Thay đồ theo lúc, vẫn là nó:

| Đồ | Khi nào |
|---|---|
| `scarf` khăn son | mặc định |
| `night` mũ ngủ xanh chàm, dải nghệ | 22 giờ đến 5 giờ, chỉ ở Hôm nay |
| `crown` vương miện nghệ | học đủ chữ hôm nay, và màn kết thúc đạt điểm tuyệt đối |

- Giao diện tối: thân đổi sang màu giấy (`#ece7dc`), mắt màu nền tối. Đồ giữ màu.

## 2. Nó ở đâu

Luôn chỉ thấy **một** con. Hộp thoại mở ra thì con ở trang dưới ẩn đi.

| Chỗ (`at`) | Vị trí | Cỡ (điện thoại / máy tính) | Làm gì |
|---|---|---|---|
| `today` | Ngồi lên **mép trên thẻ tiến độ** của Hôm nay, bên trái, tua thả qua mép thẻ. Câu nói nằm bên phải nó | 72 / 92 | Nói câu của hôm nay. Chạm thì nhún và nói câu tiếp theo |
| `study` | Trong thanh dưới của trang Học (`StudyNav`), chỗ đang trống: điện thoại ở đầu trái, máy tính ở cuối phải. Đứng trên đáy thanh | 44 / 60 | Chạm thì nhún và nói một câu ngắn về chữ đang mở, bóng nói tự tắt sau 4 giây. Nút Diễn đang chạy thì nó nhìn lên ô chữ |
| `session` | Đứng trên đường kẻ dưới tiêu đề hộp thoại Học chữ mới, Ôn tập, Đoán nghĩa, và bài kiểm tra Flashcard; ngay trước nút đóng | 38 / 44 | Đúng: nhún. Đúng từ 3 câu liền: giơ hai tua reo. Sai: co lại rồi gật an ủi. Không nói |
| `finale` | Bên phải dấu son, hai cái căn giữa như một cặp, ở màn kết thúc | 84 / 96 | Dấu chạm giấy thì nhảy lên. Điểm thấp thì gật, không reo |
| `welcome` | Ngồi lên mép trên thẻ chữ ở màn chào, bên phải | 64 / 84 | Vẫy khi hiện ra. Lật cả hai chữ thì reo |

- Không có ở: Kho chữ, tìm kiếm, sổ tay, bảng pinyin, danh sách chặng Flashcard, thẻ lật Flashcard, trang lỗi, widget.
- Không bao giờ che chữ hay nút. Không tự nhảy ra, không kêu người học, không thông báo.
- Không có tiếng riêng. Nút tiếng của app vẫn như cũ.
- Tắt được bằng công tắc **Mực đồng hành** trong menu ⋯. Tắt thì trang trở lại **y hệt** bản hiện nay.

## 3. Lời nói

Ngắn, tối đa 60 ký tự, tiếng Việt thường. Không nhắc "đậm, nhạt, no mực" vì con mới không đổi màu theo tiến độ. Lời đầy đủ ở phần B; không tự thêm lời ngoài danh sách.

## 4. Nhẹ

- Lần tải đầu tăng tối đa **2 KB gzip**. Hình và chuyển động là một gói tải sau, tối đa **11 KB gzip** (đã gồm phần chơi ở mục 9). Không thêm thư viện.
- Đứng yên thì **không có `requestAnimationFrame` nào chạy**: thở và chớp mắt bằng CSS (`transform`, `opacity`). Chỉ khi có hành động (nhún, reo, gật, vẫy, cựa tua) mới chạy khung hình, xong thì dừng. Cựa tua: 10 đến 18 giây một lần, dưới 1,2 giây.
- Ngoài màn hình, tab ẩn, hay `prefers-reduced-motion`: đứng yên hẳn, vẫn đổi mắt theo tâm trạng.
- Gói chưa tới thì giữ đúng chỗ trống, trang không xê dịch khi mực hiện ra. Không tải được thì thôi, không báo lỗi.

## 5. Giao kèo giữa hai phần

File `src/companion/types.ts` đã viết sẵn, **không ai sửa** nếu chưa hỏi trưởng nhóm.

Người A chỉ sửa: `src/companion/figure/**`, `docs/muc-dong-hanh.html`.
Người B chỉ sửa: mọi file còn lại trong `src/`. Không đụng `src/companion/figure/**`.
Trong lúc A chưa xong, B dùng bản tạm do trưởng nhóm đặt sẵn ở `src/companion/figure/Figure.tsx` (A sẽ viết đè).

## 6. Phần A: con mực (vẽ và chuyển động)

**Đọc trước:** `docs/muc-huong.html` (công thức: `outline`, `mantle`, `arm`, `LEGS`, `LONG`, `EYE`, lớp `Squid`, và mảng `H3` là kiểu Khối màu), `src/companion/types.ts`, `src/motion/play.css`, `src/styles/tokens.css`.

Làm:
1. `figure/shape.ts`: port sang TypeScript các hàm thuần cần dùng. Giữ đúng số liệu của bản gốc: thân `w 1, h 1, seed 7`, mắt dáng Khối màu `ey -62, ex 11`, `r 2.8`. Bỏ mọi thứ không dùng.
2. `figure/engine.ts`: một lớp nhỏ vẽ vào `<g>`: tư thế `stand`, `sit`; hành động `hop, cheer, nod, oops, wave, stir`; lò xo bẹp giãn như bản gốc. Có `start()` khi có hành động và tự dừng khi mọi thứ về chỗ.
3. `figure/Figure.tsx`: component theo `FigureProps`, handle `act()` qua ref. Hành động mới đè hành động cũ một cách mượt, bấm liên tục 10 lần không vỡ hình.
4. `figure/figure.css`: thở, chớp mắt, màu sáng và tối, giảm chuyển động.
5. Ba bộ đồ. Quần áo cắt theo thân bằng `clipPath` như `khoi`, `id` không được trùng khi có hai con trên trang. Khăn: dải son ngang thân dưới mắt, hơi võng, thêm một đuôi khăn ngắn bên phải (đuôi khăn là vải, không được giống cái tua). Mũ ngủ và vương miện: tham khảo màu `CO` và hàm `dau`, mảng phẳng, ăn khớp chóp đầu, đọc được ở 44px.
6. Mắt: `idle` chấm, `happy` cong lên, `sleepy` cong xuống, `oops` tròn to, `calm` chấm nhìn xuống. `look` dời mắt tối đa 3 đơn vị, chuyển trong 160ms bằng CSS.
7. `docs/muc-dong-hanh.html`: trang xem, chạy bằng `npm run dev` tại `/docs/muc-dong-hanh.html`, `<script type="module">` gọi thẳng component. Có: bảng 3 bộ đồ × 5 tâm trạng ở 92px, hàng cỡ 38, 44, 60, 72, 92, hai tư thế, nút cho từng hành động, hai nền sáng và tối cạnh nhau, chữ giải thích tiếng Việt.

**Đạt khi:** ở 92px đặt cạnh hàng "Khối màu" của `muc-huong.html` thấy là cùng một họ; ở 38px vẫn thấy hai mắt và khăn; `sit` thì tua thả xuống dưới mốc ngồi (gốc `y = 0` là mặt ngồi); đo được 0 khung hình rAF khi đứng yên quá 2 giây; không lỗi console.

## 7. Phần B: đưa vào app

**Đọc trước:** `src/companion/types.ts`, `src/today/TodayView.tsx`, `src/components/StudyNav.tsx`, `src/components/seal/*`, `src/today/LearnStep.tsx`, `src/components/ReviewSession.tsx`, `src/components/HanVietQuiz.tsx`, `src/flashcard/screens/Test.tsx`, `src/flashcard/ModeChooser.tsx`, `src/components/Navbar.tsx`, `src/motion/prefs.ts`.

Làm:
1. `prefs.ts`: thêm lại khoá `mascot` (mặc định bật) trong `hibu_play_v1`, đúng tên cũ để ai từng tắt thì vẫn tắt. Sửa bài thử theo.
2. `Navbar.tsx`: công tắc **Mực đồng hành** ngay dưới Âm thanh hiệu ứng, chữ biểu tượng 墨.
3. `companion/Companion.tsx`: component nhẹ cho mọi chỗ: kiểm công tắc, giữ chỗ trống, tải `figure` sau (`lazy`, bắt đầu khi trình duyệt rảnh), chỉ con ở chỗ mở sau cùng được hiện. Là `<button>` ở `today` và `study` (vùng chạm ít nhất 44px, `aria-label="Mực, bấm để nghe"`), là hình trang trí `aria-hidden` ở ba chỗ kia. Bóng nói có `role="status"` chỉ khi do người dùng bấm.
4. `companion/lines.ts` và `lines.test.ts`: chọn câu, hàm thuần, câu đổi theo ngày chứ không ngẫu nhiên mỗi lần vẽ lại. Bài thử: mọi câu ≤ 60 ký tự, không câu nào có số sai, thứ tự ưu tiên đúng.
5. Năm chỗ ở bảng mục 2. Phản ứng ở `session` nhận qua prop (`beat`, `right`, `run`), không cần kênh sự kiện chung.
6. CSS đặt trong file của từng màn; cái chung vào `companion/companion.css`.

**Lời ở Hôm nay** (ưu tiên từ trên xuống, câu đầu hiện sẵn, chạm thì sang câu kế):

| Khi | Câu (đổi theo ngày) |
|---|---|
| Chưa học gì bao giờ | Chào bạn, mình là Mực. Mình ngồi đây xem bạn học. / Mình là Mực. Học chữ đầu tiên cùng mình nhé. |
| Vắng từ 3 ngày | Bạn vắng {n} ngày, mình thành mực khô rồi. / {n} ngày rồi nhỉ. Mình vẫn giữ chỗ cho bạn. |
| Chuỗi sắp đứt, sau 18 giờ | Chuỗi {n} ngày đang chờ. Học một chữ là nối được. / Còn kịp nối chuỗi {n} ngày. Một chữ thôi nhé. (không còn chữ mới thì thay bằng "Ôn một thẻ" và "Một thẻ thôi nhé") |
| 22 giờ đến 5 giờ, đã xong | Xong cả rồi, mình ngủ đây. Bạn cũng ngủ đi. / Khuya rồi, chữ đủ rồi. Đi ngủ thôi bạn. |
| 22 giờ đến 5 giờ, chưa xong | Giờ này còn thức? Mình đội mũ ngủ rồi đấy. / Khuya lắm rồi. Một chữ thôi rồi ngủ nha. |
| Từ 30 thẻ chờ ôn | {n} thẻ chờ ôn. Bạn nuôi thẻ làm cảnh à? / {n} thẻ chờ ôn. Mình đếm mỏi cả tua rồi. |
| 1 đến 29 thẻ chờ ôn | Chữ cũ đang xếp hàng. Ôn trước cho chắc nhé. / Ôn vài thẻ đã, rồi mình tính tiếp. |
| Vừa xong hết chữ mới | Đủ chữ hôm nay rồi. Vương miện này là nhờ bạn. / Xong rồi! Hôm nay trông mình bảnh chưa? |
| Đang dở | {n} chữ rồi. Còn {m} chữ nữa là mình đội vương miện. / Được {n} chữ rồi đấy. Đi tiếp nhé. |
| Tối, chưa học chữ nào | Hôm nay chưa có chữ nào. Mở một chữ thôi nhé. / Tối rồi mà mình chưa được xem chữ nào. |
| Còn lại: sáng | Sáng rồi. Mình pha trà, bạn mở chữ nhé. / Mình ngáp xong rồi. Tới lượt bạn học. |
| Còn lại: trưa | Trưa rồi. Một chữ tráng miệng không? / Mình ăn bánh bao, bạn ăn vài chữ nhé. |
| Còn lại: chiều | Chiều rồi. Học một chữ cho tỉnh nhé. / Mình đọc sách, bạn đọc chữ Hán. Công bằng nhé. |
| Luôn có ở cuối danh sách | Chữ nào có nút Diễn thì bấm thử, vui lắm. / Âm Hán Việt nghe quen là nhớ nhanh. / Gần mực thì đen, gần chữ thì sáng. |

**Lời ở trang Học** (xoay vòng khi chạm, chỉ dùng câu đúng với chữ đang mở):
- Có cảnh Diễn: "Bấm Diễn đi, mình thích cảnh chữ này."
- Có đồng âm hoặc gần âm (đúng chữ trên nút): "Chữ này có {n} chữ đồng âm. Đừng nhầm nhé."
- Từ 12 nét: "{n} nét. Viết chậm thôi, mình đợi." Dưới 5 nét: "Có {n} nét thôi. Viết thử luôn đi."
- Đã thuộc: "Chữ này bạn thuộc rồi. Khoe chút đi."
- Dự phòng: "Đọc to lên một lần là nhớ lâu hơn đấy."

**Đạt khi:** ở 360×640, 390×844, 844×390, 768×1024, 1440×900, sáng và tối: không chồng lên chữ hay nút nào, không có thanh cuộn ngang, nút chính ở Hôm nay vẫn thấy ngay khi mở trên 360×640. Tắt công tắc thì ảnh chụp giống bản trước từng điểm ảnh (trừ menu). Mở hộp thoại rồi đóng lại vẫn còn đúng một con. Bàn phím và trình đọc màn hình dùng được.

## 8. Luật chung cho người làm

- Không commit, không đổi `package.json`, không artifact, không gọi API nào ngoài đọc (GET). Không đụng `BE/`, `.env`, `docs/muc-nhan-vat/**`, `src/scenes/**`.
- Code theo lối của repo: chú thích tiếng Anh ngắn, không thư viện mới, không để lại code chết.
- Trước khi nộp: `npx tsc --noEmit`, `npm test`, `npm run build` đều đạt, tự chụp ảnh và **tự nhìn** ảnh. Lệnh chậm thì chia nhỏ, chạy song song, mỗi lệnh khoảng một phút.
- Nộp bằng báo cáo ngắn: làm gì, đo được gì, chỗ nào chưa chắc, đường dẫn ảnh. Chưa thử thì ghi chưa thử.

## 9. Chơi với mực (30/12/2026)

Có ở **Hôm nay** và **trang Học**. Code: `toss.ts` (vật lý, hàm thuần, có bài thử), `Yard.tsx` (lớp chơi phủ trên trang, dưới menu và hộp thoại).

- **Nhấc lên:** giữ rồi kéo. Nó treo dưới ngón tay, cầm chóp đầu thì đung đưa, cầm tua thì dốc ngược.
- **Ném:** bay, nảy vào mép màn hình. Ném mạnh vào tường hay trần thì giác hút dính lại, tụt dần rồi rơi. Chụp lại giữa không trung được.
- **Rơi xuống đáy:** mắt `> <`, lảo đảo một giây rồi tự nhảy về chỗ. Lâu nhất là 7 giây, không bao giờ nằm lại che trang.
- **Đặt gần chỗ ngồi:** ngồi xuống luôn, không rơi.
- **Ném mạnh 5 lần liền:** lần 4 doạ, lần 5 phun mực. Vết mực tự tan trong khoảng một giây và không chặn chạm.
- **Chạm nhanh 3 lần:** "Nhột, nhột!".
- Giảm chuyển động: vẫn nhấc được, thả ra thì về chỗ ngay. Về tới chỗ là không còn khung hình nào chạy.
- Lời nằm ở `TOSS` trong `lines.ts`. Hôm nay có thêm câu gợi ý "Nhấc mình lên ném thử đi. Mình dai lắm."

## 10. Để sau

Sân riêng của mực của mực, đồ theo lễ Tết, lời theo mùa. Chỉ làm khi chủ dự án yêu cầu.
