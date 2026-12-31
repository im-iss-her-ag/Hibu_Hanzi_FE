# Hướng 1: Thế giới mọc ra từ chữ

Mở `huong-1.html` (file://). Ảnh: `huong-1/anh/` (`dt-*` 390×844, `may-*` 1440×900). Bản thử: 1 vùng đất, 15 chữ, 5 bài × 3 chữ, mở sẵn đến bài 3. Thử giờ và tiến độ: `?gio=dem&xong=0`.

**Ý:** học chữ nào thì thứ đó mọc ra trong cảnh; chỗ chưa học là bóng trắng trên mảng giấy chưa vẽ. Một bài: xem 3 màn Diễn → 3 câu đố (2 lần chạm vật theo chữ, 1 lần chọn chữ theo vật) → cây mọc, hoa nở, mèo tới. Ôn: thứ đến hạn thì ngủ gật, nhớ đúng chữ thì tỉnh (lịch ôn thật chưa làm, đang giả bằng 山).

## Màu, chữ
- Khối màu: mảng phẳng, không viền. Giao diện: giấy `#fff6e2`, mực `#1d1a16`, son `#c93a2e` (nút chính, khăn mực), nghệ `#f2b632`.
- Bốn giờ theo đồng hồ (trời / đồng): sáng `#9fdcea`/`#a9d05a`, trưa `#4fbbe8`/`#98cd45`, chiều `#d8668a`/`#c2a843`, đêm `#152149`/`#3b7a62`.
- Baloo 2 (tiêu đề, nút), Be Vietnam Pro (chữ thường), Noto Serif SC (chữ Hán).

## Quy tắc chuyển động
1. Thứ gì sống cũng thở và chớp mắt, lệch nhịp nhau. Vào cảnh thì nảy quá tay, ra thì nhanh.
2. Ngoài màn Diễn chỉ đổi `transform`/`opacity` trên ảnh vẽ sẵn. Máy diễn chỉ chạy khi đang xem.
3. Đổi màn bằng vòng màu loang từ chỗ bấm (280 ms). Năm lớp thị sai, lệch tối đa 30 px. Thế giới bị che thì ngừng.
4. Giảm chuyển động: tắt hết, Diễn hiện khung đứng yên kèm nút đổi chữ/cảnh.

## 53 nhóm nghĩa → 12 vùng đất (đủ 1500 chữ)
| Vùng | Nhóm | Chữ |
|---|---|---|
| Thung lũng Sông Xanh | 5, 7, 18 | 90 |
| Nhà Mái Đỏ | 1, 2, 3, 27 | 88 |
| Góc Bếp Ấm | 8, 9, 33, 34 | 97 |
| Phòng Đầy Đồ | 10, 11, 12, 14, 49 | 109 |
| Phố Đông Vui | 4, 15, 17, 37, 47 | 90 |
| Sân Trường | 6, 13, 36, 45, 52 | 123 |
| Đồi Chạy Nhảy | 28–32 | 138 |
| Suối Cảm Xúc | 16, 24, 26, 35, 43 | 139 |
| Tháp Đồng Hồ | 19, 41, 42 | 89 |
| Cầu Bốn Hướng | 20–23, 25, 48 | 156 |
| Rừng Đổi Thay | 38, 39, 44, 46, 50 | 184 |
| Trời Chữ Nối | 40, 51, 53 | 197 |

## Chữ trừu tượng "mọc ra" cái gì (đề xuất, chưa dựng)
- Động từ: một mực dân làng đứng làm đúng việc ấy. Tính chất, màu, hướng: đổi chính cảnh (cờ đỏ, biển chỉ đường, đá to đá nhỏ, tuyết).
- Thời gian, số, lượng: mặt đồng hồ, tờ lịch, sạp hàng. Trợ từ, khái niệm: mỗi chữ một đèn trời, đèn nối dây theo câu mẫu.

## Chỗ yếu
- **Chỉ danh từ mới thật sự hay.** 793/1500 cảnh Diễn có ít nhất một vật không phải người (đếm trong máy diễn); đó mới là trần trên, vật chưa chắc nói đúng nghĩa. Đèn trời không gợi nghĩa gì.
- **Chật.** Một màn chứa được cỡ 20–30 thứ, mỗi vùng 90–200 chữ: phải chia mỗi vùng thành nhiều khoảnh, không còn thấy cả thế giới một lúc.
- **Chủ đề ngược với cấp độ.** HSK 1 trải khắp 12 vùng. Cần đường học đi theo cấp (vòng HSK 1 ghé mọi vùng, rồi quay lại), chứ không học xong từng vùng.
- Đố bằng hình chỉ hợp vật cụ thể; chữ khác cần kiểu câu đố khác (nghe, ghép câu). Chưa có viết nét.
- Ngủ gật dồn nhiều dễ thành cảm giác nợ: nên chỉ cho tối đa 10 thứ ngủ một lúc.
- Mỗi vùng phải bố cục hai lần (dọc, ngang) và canh bằng mắt. Lớp phủ đêm làm màu xỉn đi.

## Đo (Chrome ẩn, 390×844, DPR 2, CPU chậm 4 lần, GPU thật; SwiftShader cho số tương tự)
Đứng yên 60 khung/s; đang Diễn 58,8–60; mọc ra 58,7 (khựng một lần ~120 ms lúc dựng lại cảnh sau vòng loang). Bấm Học → Diễn 0,38 s, chạm mèo → Diễn 0,47 s (đã gồm chuyển cảnh). Mở trang ~0,9 s từ đĩa.
**Chưa thử:** điện thoại thật, Safari/Firefox, tiếng đọc (chưa nghe), vuốt tay, đổi cỡ màn giữa câu đố.

## Công sức làm thật cho 1500 chữ
- Dùng lại được: máy diễn, `sinh-hinh.cjs` (tự vẽ ảnh đứng yên từ nhân vật có sẵn), khung bốn màn (viết lại theo React).
- Phải làm: 12 nền × 2 bố cục (mới có 1); gắn cho 1500 chữ "vật gì, đặt ở loại chỗ nào" (trời, xa, nước, đất, kệ) thay vì đặt tay; khoảng 700 chữ cần nghĩ vật riêng hoặc chịu dùng đèn trời; lịch ôn và lưu tiến độ; nạp cảnh theo từng chữ (cả bộ ~10 MB, nạp một cục là chậm lại đúng như đang bị chê).
- Ước chừng thô (chưa đo): ~1,5 triệu token viết ra, cỡ 2,5 giờ máy viết của một agent; tính cả chụp, soi, sửa thì khoảng một ngày với 4–5 agent, chưa kể thời gian chủ app duyệt.
