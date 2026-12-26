# Giao việc: bộ nhân vật mực và 36 cảnh (Gia đình 25, Xưng hô 11)

> **Cập nhật 26/12, 11 giờ:** chủ dự án đã chốt chỉ làm bản **Khối màu**. Mọi chỗ nói "hai bản", "Một món đỏ", tên tệp, công cụ và các móc nối: theo `giao-viec-3.md`. Phần còn dùng ở đây là quyết định cho từng nhân vật và từng cảnh.


## 1. Mục tiêu

App học chữ Hán cho người Việt. Bấm một chữ, chữ chảy thành cảnh có mực diễn đúng nghĩa. Trong app **không có chú thích**, nên cảnh phải hiểu được ngay từ cái nhìn đầu tiên.

Làm 36 chữ, mỗi chữ hai bản: **Một món đỏ** và **Khối màu**, để chủ dự án xem cạnh nhau rồi chọn. Tất cả dùng chung **một bộ nhân vật**: Mực bố ở chữ này phải đúng là Mực bố ở chữ kia. Sau này chủ dự án chỉ cần viết "Mực bố" trong kịch bản.

Chủ dự án dặn: "làm phải chau chuốt chứ không qua loa, tỉ mỉ như làm video ấy", và khen `muc-chu.html`, `muc-huong.html` là "vừa đơn giản nhưng lại rất tinh tế". Đó là thước đo.

## 2. Đọc trước

Mọi đường dẫn tính từ `/mnt/sda1/hieubm/Hibu_Hanzi/FE/docs/`.

- `muc-huong.html`: hàng H1 "Một món đỏ" (dòng 285 đến 291, đồ ở mục 3) và hàng H3 "Khối màu" (dòng 303 đến 315). Đây là hai phong cách phải theo. Không dùng H2, H4, H5.
- `muc-chu.html`: lớp `Squid` (lò xo nén giãn, ngó theo hướng, chớp mắt, tua mọc ra), các màn `MAN`, giao diện trang. Đây là mức tinh tế phải đạt.
- `muc-dien/nhom-chu.md`: mục "1. Gia đình, họ hàng" và "2. Xưng hô", kịch bản gốc của chủ dự án. **Kịch bản là nguồn chính**, mục 5 dưới đây chỉ gỡ những chỗ mơ hồ.
- `muc-dien/san.js` từ `chiaDeu` đến hết lớp `San`: cách biến hình đã sửa cho mượt (chụp bóng cảnh, chia bóng cho từng nét, khớp viền có xoay). Lấy ý hoặc chép hàm sang, không sửa tệp đó.
- `muc-dien/muc.js`: kho tư thế tay chân, mượn được nhiều.
- `muc-dien/du-lieu/h1.js` … `h5.js`: dữ liệu chữ (`c`, `py`, `hv`, `n`, `net` là đường nét, hệ toạ độ `translate(0 900) scale(1 -1)` trên ô 1024).

## 3. Điều chủ dự án đã chốt

1. **Cả chữ biến hình.** Không nét nào ở lại làm chữ, không có bóng chữ mờ phía sau khi đang diễn.
2. **Diễn nghĩa, không diễn mẹo nhớ.** Quên hẳn chuyện mảnh chữ nào đóng vai gì.
3. **Biến hình phải mượt.** Lời chê cũ: "nó cứ xuất hiện con mực trước xong chữ mới biến thành con đó". Mọi nét phải chảy cùng lúc, không có khoảnh khắc nào vừa thấy chữ vừa thấy mực hiện ra bên trên.
4. **Nhân vật chính vẫy tay, nhân vật phụ chỉ đứng cạnh và chớp mắt.**
5. Hình phẳng, tối giản, không tả thực. Mắt là hai chấm. Không vẽ miệng, trừ khi kịch bản thật sự cần.
6. Gia đình thì nhân vật rõ ràng. **Xưng hô thì dùng mực cơ bản**, không phụ kiện, chỉ anh ấy mặc sơ mi, cô ấy mặc váy, và người được gọi là "ngài" mặc vest thắt cà vạt đỏ.

## 4. Bộ nhân vật

Mỗi nhân vật định nghĩa **một lần duy nhất** trong `nhan-vat.js`, cảnh chỉ gọi tên. Dáng người (cao, bề ngang, hạt giống hình) cũng cố định theo nhân vật, giống nhau ở hai phong cách. Nhận ra nhau nhờ ba lớp, theo thứ tự: dáng và cỡ, một món đồ riêng, màu.

"Cao" là so với Mực bố. Cột Một món đỏ: mỗi con đúng **một** mảng đỏ, món còn lại là mực hoặc giấy.

| Tên | Cao | Nhận ra nhờ | Một món đỏ | Khối màu |
|---|---|---|---|---|
| Mực bố | 1,00 | cà vạt, râu quai | cà vạt đỏ; râu | vest chàm, cổ sơ mi trắng, cà vạt đỏ, râu |
| Mực mẹ | 0,93 | tóc dài qua vai, váy | váy đỏ; tóc | váy tía, tóc nâu đậm khác hẳn màu mực |
| Mực ông | 0,92, hơi còng | râu dài, kính, gậy, nếp nhăn | gậy đỏ; râu và kính bằng giấy | áo nâu đất hoặc xám, râu tóc bạc, gậy nghệ |
| Mực bà | 0,82, tròn | búi tóc, kính, nếp nhăn, áo bà ba | búi tóc đỏ (như Bà Nội ở `muc-huong.html`); kính | tóc bạc búi, áo bà ba xanh ngọc hoặc nâu có hàng cúc |
| Mực anh | 0,80 | áo phông có chữ "brother" và mặt cười | áo đỏ, chữ và mặt cười màu giấy | áo lục |
| Mực chị | 0,78 | váy, nơ, chữ "sister" và mặt cười | váy đỏ, nơ màu mực viền giấy | váy hồng đậm, nơ hồng |
| Mực em trai | 0,56, mắt to | mũ lưỡi trai, áo phông mặt cười | mũ đỏ; mặt cười nét giấy | áo vàng nghệ mặt cười, mũ chàm |
| Mực em gái | 0,54, mắt to | nơ to, kẹo mút | nơ đỏ; kẹo mút mực và giấy | nơ hồng, váy trắng kem, tóc dài ngắn hai bên |
| Mực chú | 0,97, gọn | sơ mi công sở, cà vạt đỏ, **không râu** | cà vạt đỏ, cổ áo và túi áo nét giấy | sơ mi trắng, cà vạt đỏ, quần chàm |
| Mực cô | 0,90 | nơ đỏ, váy | nơ đỏ; váy nét giấy | váy cam đất, nơ đỏ |
| Mực dì | 0,84 | tóc ngắn ôm mặt, váy | váy đỏ, tóc ngắn | váy lam, tóc ngắn |
| Bạn nhỏ trai, Bạn nhỏ gái | 0,56 | chỉ dùng ở 孩 | một món khác mũ và nơ, tự chọn | tự chọn |
| Mực | 0,90 | không có gì | thân mực trơn | thân mực trơn, **giống hệt** bên kia |
| Mực anh ấy, cô ấy, ngài | như Mực | sơ mi; váy; vest và cà vạt đỏ | theo tên | theo tên |
| Chó | thấp | tai cụp, đuôi | tai hoặc vòng cổ đỏ | nâu nghệ |

- "Mực con" trong mọi kịch bản là **Mực em trai**. Cháu gái, em gái, con gái là **Mực em gái**. Nơ của em gái luôn màu hồng ở bản Khối màu, chỗ nào kịch bản ghi khác thì theo bảng này.
- Đồ mặc thêm theo cảnh (cổ trang, sách, kẹo hồ lô, đan len) là lớp phủ lên cùng nhân vật: vẫn dáng ấy, tóc ấy, món nhận diện ấy.
- Bảng là điểm xuất phát. Thấy món nào vẽ ra xấu hoặc khó nhận thì đổi, nhưng phải đổi ở nhân vật (tức là ở mọi cảnh) và ghi lại lý do.
- Phép thử: che tên đi, 11 người nhà đứng cạnh nhau có phân biệt được ngay không, kể cả khi thu còn 90 px chiều cao?

## 5. Gỡ chỗ mơ hồ trong kịch bản

| Chữ | Quyết định |
|---|---|
| 父, 母 | Dùng lại nguyên cảnh của 爸, 妈 (kịch bản ghi thế) |
| 妇 | Dùng lại cảnh 妻. 己, 自 dùng lại cảnh 我 |
| 娘 | Mực mẹ và Mực con, cả hai cổ trang (vạt áo chéo, đai lưng, trâm cài) |
| 奶 | Mực bà dắt Mực con, con cầm kẹo mút |
| 婆 | Mực bà ngồi ghế đẩu đan len, cuộn len dưới đất nối sợi lên que đan, sợi rung và cuộn len xoay theo nhịp đan. Mực con đứng cạnh xem |
| 兄 | Mực anh áo thư sinh cầm sách, vẫy tay còn lại. Mực em gái cầm kẹo hồ lô |
| 弟 | Đúng kịch bản: em trai nhảy và vẫy, em gái đứng cạnh, hai đứa cao gần bằng nhau |
| 妹 | Em gái vẫy, Mực anh đứng cạnh |
| 姨 | Mực con, Mực mẹ, Mực dì đứng thành hàng, dì vẫy. Dì thấp hơn mẹ, cao hơn con |
| 夫, 妻 | Con đứng giữa, bố mẹ hai bên cùng dắt tay. 夫 bố vẫy, 妻 mẹ vẫy. Người chính đứng nhích lên trước và lớn hơn một chút |
| 儿 | Con trai đứng trước, cầm kẹo mút, vẫy. Bố mẹ lùi phía sau hai bên |
| 子 | Như 爸 nhưng con là người vẫy, bố đứng yên |
| 孙 | Ông dắt cháu gái, cháu vẫy |
| 孩 | Bốn đứa: em trai, em gái, hai bạn nhỏ, cùng vẫy, lệch nhịp nhau |
| 亲 | Ông, bà, bố, mẹ, em trai, em gái, cùng vẫy. Xếp như chụp ảnh gia đình, người lớn hàng sau |
| 家 | Nhà đỏ phía sau, bố mẹ và con phía trước, cùng vẫy |
| 叔, 姑 | Một mình, vẫy, bóng thoại "Tôi là chú!", "Tôi là cô!" |
| 他, 她 | Người nói quay mặt về phía người xem, tay chỉ sang người kia |
| 您 | Mực cơ bản cúi chào Mực ngài. Ngài đứng thẳng, gật đầu nhẹ |
| 它 | Mực chỉ con chó, bóng thoại "Nó không phải mực!". Chó vẫy đuôi, nghiêng đầu |
| 们 | Bốn con mực cơ bản cạnh nhau, hiện ra hoặc nhún lần lượt cho thấy là "nhiều" |
| 谁 | Người hỏi chỉ con thứ nhất, rồi chỉ con thứ hai, bóng thoại "Ai là mực?". Con nào bị chỉ thì có phản ứng (giật mình, nhún vai, chỉ sang bạn) |

## 6. Chau chuốt như làm video

- **Kịch bản thời gian**, khoảng 12 giây một vòng: chữ đứng yên → nét mực tan chảy thành **thân mực trơn** → quần áo, tóc, đồ bung ra lần lượt với độ nảy nhỏ → diễn → thu đồ lại → chảy về chữ. Mực là giọt mực rồi mới hoá thành người, nên thân có trước, đồ có sau.
- Diễn có mở đầu, cao trào, nghỉ. Ví dụ bố: ngó xuống con, con ngó lên bố, bố ngẩng ra người xem, giơ tay vẫy ba nhịp, hạ tay, chớp mắt. Đừng để tay vẫy đều đều như máy suốt cảnh.
- Lấy đà và dư âm: nén trước khi nhảy, tóc, nơ, cà vạt, kẹo mút lắc theo trễ một nhịp.
- **Nắm tay phải nắm thật**: hai đầu tay trùng nhau ở mọi khung hình, kể cả khi thân nhún. Đồ cầm nằm đúng trong tay.
- Bố cục cho ô vuông: nhân vật đủ lớn, chân chung một mặt đất, không chạm mép, không che mặt nhau, khoảng trống có chủ ý. Người chính luôn nhận ra ngay.
- Chữ trong bóng thoại và trên áo có dấu tiếng Việt đầy đủ, đọc được ở ô rộng 360 px, không lật ngược khi nhân vật quay mặt. Đuôi bóng chỉ đúng người nói. Bóng nở ra từ đuôi.
- Bản Một món đỏ đặt trên giấy sáng `#fffcf5`; bản Khối màu trên giấy sẫm hơn (như `.dam` ở `muc-huong.html`) để áo trắng nổi lên. Hai sân luôn sáng ở cả giao diện tối.
- Viền giấy tách các con mực khi đứng sát nhau, như `muc-chu.html`.

## 7. Sản phẩm

Tất cả nằm trong `muc-nhan-vat/`, mở thẳng bằng `file://`, không cần máy chủ, không thư viện ngoài:

- `xem.html`: hai sân cạnh nhau, cùng chữ, cùng nhịp, ghi tên "Một món đỏ" và "Khối màu". Có pinyin, âm Hán Việt, nghĩa, thanh kéo từ chữ sang cảnh, dừng, chữ trước, chữ sau (cả phím mũi tên). Dưới là hai hàng nút chọn 36 chữ, rồi mục "Bộ nhân vật" cho thấy từng người có tên, ở cả hai bản, đang đứng thở và chớp mắt, bấm vào thì vẫy tay. Theo kiểu trang của `muc-chu.html`. Chạy tốt ở 390 px và ở giao diện tối. Tôn trọng `prefers-reduced-motion`.
- `nhan-vat.js` (bộ nhân vật), `canh.js` (36 cảnh), `khung.js` (hình, chuyển động, biến hình), `chu.js` (dữ liệu nét của 36 chữ, sinh từ `muc-dien/du-lieu`).
- `nhan-vat.md`: danh sách tên nhân vật và món đồ thêm, ngắn gọn, viết cho chủ dự án đọc để dùng khi viết kịch bản.

Mã viết để sau này thêm nhân vật và cảnh dễ dàng: thêm một cảnh chỉ là thêm vài dòng gọi tên nhân vật, tư thế, chỗ đứng, nhịp.

Chữ trên trang: tiếng Việt, ngắn, tự nhiên, không gạch ngang dài, không emoji, không câu quảng cáo.

## 8. Cách làm

1. **Chặng 1:** dựng khung, toàn bộ nhân vật ở hai bản, và ba cảnh mẫu 爸, 奶, 他. Chụp tờ nhân vật và tờ khung hình, tự soi và sửa. Rồi **dừng lại, báo đường dẫn ảnh để mình duyệt**.
2. **Chặng 2:** sau khi được duyệt thì làm đủ 36 cảnh, trang xem, tài liệu.
3. Tự kiểm trước khi báo xong: chụp cả 36 chữ, hai bản, ít nhất ba thời điểm diễn; chụp dãy khung hình biến hình của ít nhất 8 chữ (có 儿 chỉ 2 nét và 亲 6 người); đo tốc độ khung hình; trang không có lỗi console; thử 390 px và giao diện tối. Xem ảnh bằng mắt của người khó tính, đừng chỉ kiểm bằng máy.

Chụp ảnh: `muc-dien/cong-cu/chrome.cjs` có hàm `mo()` mở Chrome không giao diện, xem `to.cjs` làm mẫu. Ảnh và tệp tạm để ở `/tmp/claude-1000/s/063817514659/scratchpad/nv/`.

## 9. Giới hạn

- Chỉ tạo và sửa tệp trong `FE/docs/muc-nhan-vat/` và thư mục tạm. Không sửa tệp nào khác, kể cả `nhom-chu.md`.
- Không git, không cài gói, không mạng, không artifact, không đụng `.env`, không chạy BE.
- Mỗi lệnh chạy dưới một phút, không mở quá 3 trình duyệt cùng lúc, chỉ tắt tiến trình do chính mình mở.
- Tự làm hết, không giao tiếp cho agent khác.
- Báo cáo thật: chỗ nào chưa ưng, chỗ nào làm khác kịch bản và vì sao.
