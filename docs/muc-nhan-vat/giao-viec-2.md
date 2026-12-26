# Giao việc 2: nhóm "Bạn bè, con người" (21 chữ, 19 cảnh)

> **Cập nhật 26/12, 11 giờ:** chủ dự án đã chốt chỉ làm bản **Khối màu**. Mọi chỗ nói "hai bản", "Một món đỏ", tên tệp, công cụ và các móc nối: theo `giao-viec-3.md`. Phần còn dùng ở đây là quyết định cho từng nhân vật và từng cảnh.


Đọc `giao-viec.md` trước: mục tiêu, điều chủ dự án đã chốt (mục 3), bộ nhân vật (mục 4), chuẩn chau chuốt (mục 6), giới hạn (mục 9) đều áp dụng nguyên cho bản này. Dưới đây chỉ ghi phần khác.

## 1. Việc

Một người khác (gọi là **người 1**) đang dựng khung, bộ nhân vật và 36 cảnh nhóm Gia đình, Xưng hô. Bạn (**người 2**) làm tiếp nhóm 3 trên **cùng khung, cùng bộ nhân vật**, mỗi chữ hai bản Một món đỏ và Khối màu. Người xem phải tưởng cả hai nhóm do một tay vẽ.

Kịch bản gốc của chủ dự án: `muc-dien/nhom-chu.md`, mục "3. Bạn bè, con người". Đó là nguồn chính. Chữ 民 chưa có kịch bản: **bỏ qua, đừng tự nghĩ ra**.

## 2. Ai giữ tệp nào

| Tệp trong `muc-nhan-vat/` | Người giữ |
|---|---|
| `khung.js`, `nhan-vat.js`, `canh.js`, `chu.js`, `kieu.css`, `xem.html`, `nhan-vat.md` | người 1. Bạn chỉ đọc |
| `do-canh.js` (đồ dựng cảnh dùng chung: ngôi nhà, cờ, bảng…) | bạn |
| `nhan-vat-ban-be.js`, `canh-ban-be.js`, `chu-ban-be.js` | bạn |

Các bảng `NHAN_VAT`, `DO_THEM`, `THE_TAY`, `VIEC`, `CANH`, `CHUNG`, `CHU`, `NHOM` là biến toàn cục của script thường, nên tệp của bạn thêm vào bằng `Object.assign(...)` hoặc `push`. Không ghi đè khoá đã có: tên mới của bạn không được trùng.

`khung.js` còn đang đổi. Đừng chép nó ra bản riêng, đừng vá lớp của nó từ bên ngoài. Trang thử của bạn đặt ở thư mục tạm và nạp thẳng tệp thật.

Ngôi nhà đỏ dùng cho cả 家 của người 1 lẫn 客, 宾, 邻 của bạn, nên **vẽ ngôi nhà đầu tiên**, để người 1 lấy dùng: `DO_CANH.nha(kieu)` trả về chuỗi SVG, gốc toạ độ ở giữa chân nhà, cửa mở ra đóng vào được.

## 3. Móc nối có sẵn trong khung

Mình đã nhờ người 1 thêm các móc sau vào `khung.js`. Nếu lúc bạn cần mà chưa có thì làm phần khác trước (hình nhân vật, đồ, dữ liệu nét). Cần thêm móc nào nữa thì nhắn mình (`SendMessage` tới `main`), nêu rõ cần gì và vì sao.

- `CANH[c].dung(x)`: dựng đồ của cảnh. `x = { sau, truoc, kieu, vai, el }`, `sau` và `truoc` là nhóm SVG phía sau và phía trước nhân vật. Trả về hàm `(ta, the, { hien }) => …`, khung gọi mỗi khung hình. `hien` từ 0 đến 1 là độ bung ra và thu lại của đồ.
- `CANH[c].sua(the, ta, vai)`: chỉnh tư thế mọi người sau khi tính động tác, trước khi vẽ. Dùng cho khoác vai, bay vòng tròn, đi theo nhau.
- `p.chan = (i, c) => [x, y]`: chỉnh đầu chân thứ i, để bước đi.
- Trong `vai`: `mau` là màu thân của riêng con ấy (mực đang chảy cũng ngả dần sang màu đó); `rieng: 1` là con không nhận nét chữ, ẩn cho đến khi cảnh cho hiện; `cuoi: { x, y }` là chỗ đứng khi hết màn, mực chảy về chữ từ chỗ ấy.
- Trong nhân vật: `than.D` là viền thân riêng thay cho áo mực, `than.n = 0` là không chân, `tay: false` là không tay.
- `NHOM`: mảng `{ ten, chu }`. Bạn `push` nhóm của mình để trang xem tự có thêm hàng nút.

## 4. Nhân vật mới

Đặt tên được, để chủ dự án sau này gọi trong kịch bản.

| Tên | Cao | Dáng | Một món đỏ | Khối màu |
|---|---|---|---|---|
| Cậu bé | đứng một mình | **người**, không phải mực: đầu tròn, tóc, hai tay, hai chân. Vẫn phẳng, vẫn mắt chấm, vẫn cùng chất mực đen với cả bộ | áo đỏ | áo và quần có màu |
| Mực nam | 0,92 | thanh niên: thân cao, áo phông, mũ lưỡi trai, kẹo mút | mũ đỏ | áo và mũ khác màu với Mực em trai |
| Mực nữ | 0,88 | váy, nơ trên đầu | váy hoặc nơ đỏ, chọn một | váy và nơ cùng tông với Mực cô ấy |
| Mực cô giáo | 0,92 | váy, cầm sách | sách mực và giấy (bảng đã đỏ) | váy màu riêng |
| Mực học trò | 0,58 | áo phông | áo nét giấy | ba áo ba màu |
| Mực ma | tự chọn | không chân, đuôi vuốt lượn sóng, lơ lửng | nhìn là biết ma ngay, vẫn là một con mực | như bên kia, có thể nhạt màu hơn |
| Mực thần | 1,00 | bay, hào quang vàng | hào quang vàng thay cho món đỏ | thêm áo choàng nếu đẹp |

Còn lại dùng người có sẵn: Mực em trai (童), Mực anh ấy và Mực cô ấy (郎), Mực ngài (客, 宾), Mực bố, Mực mẹ, Mực em trai (gia đình trong 宾), Mực cơ bản (朋, 友, 伙, 伴, 邻, 敌, 众, 群, 队, 组, 团).

男 và 童 kịch bản gần giống nhau, nên phân biệt bằng tuổi: 男 to, cao, dáng người lớn; 童 đúng là Mực em trai, bé tí, mắt to, đứng thấp trong khung, nghịch cây kẹo. Che chữ đi vẫn phải biết con nào người lớn, con nào trẻ con.

## 5. Từng cảnh

| Chữ | Quyết định |
|---|---|
| 人 | Chữ chảy thành **con mực trơn** trước, nó nhìn mình, xoay hoặc nhún một cái rồi **biến hình liền mạch thành Cậu bé**, cậu bé vẫy tay. Đây là cảnh mở đầu cả nhóm, chỗ biến người phải thật đã mắt. Hết màn thì chảy thẳng từ cậu bé về chữ |
| 男 | Mực nam vẫy tay, tay kia cầm kẹo mút |
| 女 | Mực nữ xoè váy, nghiêng đầu, vẫy tay |
| 童 | Mực em trai, mũ lưỡi trai, kẹo mút |
| 郎 | Mực anh ấy cầm hoa hồng đứng cạnh Mực cô ấy (thêm nơ). Anh là người chính: ngó sang cô, đưa hoa ra, quay lại nhìn người xem. Ở bản Một món đỏ thì hoa hồng là món đỏ |
| 朋, 友 | Chung một cảnh. Hai con khoác vai nhau, hai bong bóng thoại thay phiên nhau, ký tự trong bóng nhảy liên tục |
| 伙 | Ba con khoác vai nhau, ba bong bóng |
| 伴 | Con đầu từ trái đi vào, con thứ hai hiện ra ngay sau lưng, bắt kịp, khoác vai, cùng đi, khuất dần ở mép phải. Chữ chảy thành con đầu ở phía trái, con sau là `rieng`. Khung không được đứng trống lâu: con sau vừa khuất thì mực tràn từ mép phải chảy về thành chữ |
| 客 | Nhà đỏ mở cửa. Mực cô ấy đứng ở cửa đưa tay mời, bóng thoại "Mời vào nhà!". Mực ngài cúi chào nhẹ rồi bước tới một bước |
| 宾 | Nhà đỏ mở cửa. Mực bố, Mực mẹ, Mực em trai đứng thành hàng cùng cúi chào và đưa tay mời một mình Mực ngài. Trọng thị hơn 客 rõ ràng |
| 邻 | Hai nhà đỏ hai bên, mỗi nhà một con trước cửa, vẫy chào nhau. Cả hai cùng vẫy, đúng kịch bản, lệch nhịp nhau |
| 敌 | Hai con cầm kiếm đối mặt kiểu kiếm sĩ: thủ thế, gườm nhau, lao vào chạm kiếm một cái toé tia, bật ra, lại thủ thế. Không máu, không ai bị thương |
| 众, 群 | Chung một cảnh. Năm con tụm sát, hai lớp trước sau, bong bóng ký tự nổ lộn xộn chỗ này chỗ kia. Phải ra không khí ồn ào, khác hẳn 朋 |
| 队 | Sáu con xếp một hàng ngang đều tăm tắp, giơ một tua lên cạnh đầu chào kiểu bộ đội, cùng một nhịp. Phía sau là cờ đỏ sao vàng bay. Cờ đúng tỉ lệ 2:3, sao vàng năm cánh ở giữa, không cách điệu |
| 组 | Sáu con một hàng: ba con đầu mực đen, ba con sau đỏ. Tách khe nhỏ giữa hai tổ cho thấy ngay là hai nhóm, nhún theo từng tổ |
| 班 | Mực cô giáo cầm sách đứng cạnh bảng đỏ, ba Mực học trò đứng cạnh nhau ngó lên cô. Cô chỉ bảng, học trò gật hoặc giơ tua phát biểu |
| 团 | Khung vuông đỏ, ba con bay nối nhau thành vòng tròn bên trong |
| 鬼 | Mực ma lơ lửng, lượn, mờ đi rồi hiện ra, doạ một cái cho vui. Tinh nghịch, không rùng rợn |
| 神 | Mực thần bay lơ lửng giữa hào quang vàng, tia sáng xoay chậm, uy nghi, giơ tay ban phước nhẹ |

- Ký tự trong bong bóng: lấy từ `@#$%^&*()_+{}|:<>?~` và dấu `` ` ``, mỗi lần hiện 3 đến 5 ký tự, đổi khoảng 5 lần một giây, từng ký tự nảy nhẹ. Nhìn vào là biết đang tán chuyện rôm rả, không phải chửi nhau: mắt cười, người nhún.
- Khoác vai phải thật: tua vòng qua sau lưng, đầu tua ló ra trên vai bên kia của bạn, đúng chỗ ở mọi khung hình.
- Cảnh đông (组, 队, 众) thì con nào cũng phải đọc rõ ở ô 360 px. Con nhỏ hơn thì bỏ bớt chi tiết, không bỏ dáng.
- Ai làm gì mà kịch bản không nói thì theo luật chung: người chính vẫy, người phụ đứng chớp mắt.

## 6. Cách làm

1. **Chặng 1:** ngôi nhà, mọi nhân vật mới, đồ cảnh, dữ liệu nét của 21 chữ, và bốn cảnh mẫu **人, 朋, 伴, 客**. Chụp tờ nhân vật (đặt cạnh Mực bố, Mực em trai, Mực cơ bản để so cỡ và phong cách) và tờ khung hình của bốn cảnh. Tự soi, sửa, rồi **dừng lại báo đường dẫn ảnh để mình duyệt**.
2. **Chặng 2:** sau khi duyệt thì làm đủ 21 chữ, tự kiểm như mục 8 của `giao-viec.md`.

Thư mục tạm của bạn: `/tmp/claude-1000/s/063817514659/scratchpad/nv2/`. Thư mục `nv/` là của người 1: được xem và mượn cách chụp ảnh (`anh.cjs`, `ghep.py`, `sinh-chu.py`, `to-canh.html`), không ghi vào đó.

Cuối cùng gửi mình danh sách tên nhân vật và đồ mới, mỗi thứ một dòng, để ghép vào `nhan-vat.md`.
