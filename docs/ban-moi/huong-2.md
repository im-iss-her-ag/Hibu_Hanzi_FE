# Hướng 2: phim hoạt hình dài tập ("Rạp Mực")

Mở: `docs/ban-moi/huong-2.html` (bấm đúp, không cần mạng). Ảnh: `huong-2/anh/` (`dt-*` 390×844, `may-*` 1440×900).
Nhảy thẳng: `#man=chieu&i=2`, `#man=ha`, `#man=kho`, `#p=1`, `#p=2`.
## Cách học
- Mùa = cấp HSK. Phần = một thế giới. Tập = 5–6 chữ, vài phút (1500 chữ ≈ 250–300 tập).
- Một tập: mở màn → 2 cảnh Diễn → nhắc vở → 2 cảnh → … → hạ màn, cả dàn vai cúi chào.
- Nhắc vở: mực đứng hình, chọn chữ. Sai thì mực diễn đúng cảnh của chữ vừa chọn (học luôn chỗ hay lẫn), tua lại, chọn lại.
- Ôn = "chiếu lại": cảnh sắp quên bạc màu dần, nhắc đúng thì có màu lại. Lịch vẫn dùng `srs.ts`; đúng ngay lần đầu = Nhớ, sai = Quên.

## Phần phim: màu và 53 nhóm nghĩa (số nhóm theo `chu.js`, số chữ trong ngoặc)
| # | Phần (không khí) | Trời · màn · nền cảnh | Nhóm |
|---|---|---|---|
| 1 | Nhà Mực, chiều về (đã dựng) | #ee8250 · #a8322b · #f6e1b9 | 1 2 3 16 27 (127) |
| 2 | Vườn Muông, trưa nắng (đã dựng) | #36a39a · #17655b · #dfeecb | 5 7 18 21 (102)* |
| 3 | Bếp và Chợ, chợ phiên | #f2a531 · #b4531a · #fbe3b0 | 8 9 14 24 37 (97) |
| 4 | Trong nhà, chiều mưa | #5a93c8 · #27517d · #e2ecf4 | 10 11 12 33 (93) |
| 5 | Phố xá, lên đèn | #d98c5f · #6b4434 · #f3dfc6 | 4 15 17 20 47 (98) |
| 6 | Trời Đất, đêm trăng (đã dựng) | #1b2650 · #333a78 · #d8e3ef | 19 22 23 25 39 (132)* |
| 7 | Sân chơi, hội làng | #e8799a · #8f2f52 · #f9dbe2 | 28 29 30 31 32 (138) |
| 8 | Lớp học, bảng xanh | #2b8a8f · #1c5b5f · #dcefe9 | 6 13 35 36 52 (131) |
| 9 | Chuyện đời, đèn hội | #a35a92 · #5c2f53 · #f2dfe8 | 26 34 38 45 46 (152) |
| 10 | Hậu trường, sau cánh gà | #6b6c76 · #33343b · #e6e2d8 | 40 41 51 53 (227) |
| 11 | Chuyện lớn, đêm khai mạc | #c7473a · #5c1a15 · #f4d9a6 | 42 43 44 48 49 50 (203) |

\* Bản thử cho 天 日 月 雨 雪 diễn ở "Trời Đất" dù nhóm 18 đang xếp ở phần 2; làm thật thì chuyển nhóm 18 sang phần 6.
## Chữ
Tên và nút: Paytone One (OFL, đủ tiếng Việt, đã chép vào `huong-2/chu/`). Đọc: Be Vietnam Pro. Chữ Hán vẽ từ nét trong `chu.js`, không cần phông Trung.
## Quy tắc chuyển động
1. Đổi màn: màn nhung khép rồi mở (~1s). Đổi cảnh: vòng màu quét (0,9s) và bảng kẹp "Cảnh n".
2. Chữ vào theo nhịp Diễn: nét bắt đầu chảy thì đọc âm → thân thành hình thì âm Hán Việt rơi từng con chữ → nghĩa → từ ghép.
3. Diễn viên trên sân khấu vẽ 30 hình/giây, so le, mỗi người một lớp. Diễn thì 60.
4. Nền chỉ đổi transform/opacity. Trên điện thoại màn nhung, tre, quầng trời đứng yên.
5. Chuyển động lớn (khán giả bật dậy, đóng dấu) chỉ dành cho lúc trả lời.
6. Giảm chuyển động: không vòng lặp, cảnh hiện khung tĩnh (đo: 0 animation đang chạy).

## Số đo (Chrome ẩn, 390×844, DPR 2, CPU chậm 4 lần; máy đang có 5 người cùng làm)
- Lần đo lúc máy rảnh nhất (tải ~7, có GPU): rạp 57, đổi màn 58, đang chiếu 60, đổi cảnh 59, nhắc vở 60, hạ màn 55–60 hình/giây.
- Lúc máy bận (tải 9–11) tụt còn: đang chiếu 49–60, rạp 40–59, hạ màn 28–60. Cần đo lại trên điện thoại thật.
- Dựng một cảnh: 27–65ms (lần cá biệt 140ms); cảnh đã dựng sẵn: 3–20ms. Cách chữa "bấm phải chờ": dựng cảnh kế lúc rảnh.

## Chỗ yếu
- Áo mực anh, mực chị có chữ "brother", "sister": lộ đáp án lúc đứng hình; vài cảnh có bóng thoại cũng lộ (我).
- Mốc đứng hình đang lấy chung một công thức; chưa soát 1500 cảnh xem khung đó có đoán được không. Trợ từ, từ trừu tượng khó đoán từ hình, cần kiểu câu hỏi khác.
- Cảnh tự vẽ trời (天, 雨…) trông như tấm ảnh đặt trong màn, không liền nền.
- Đẹp nhờ nền riêng: mới có 3/11 bộ. Chưa có nền tối.
- Chưa có chỗ cho Nét, Viết, tìm chữ. Kho phim mới là bản phác (trạng thái giả).
- Nhiều nghi thức (mở màn 2s, chào cuối): học hằng ngày dễ sốt ruột, cần chạm để bỏ qua.
- Nội dung bản thử gõ tay; "12 tối liền" và số cảnh sắp phai là số giả.
## Công sức để làm thật cho 1500 chữ
- Có sẵn, dùng lại: 1500 cảnh, máy diễn, bộ nhân vật, từ điển, âm pinyin, `srs.ts`.
- Chuyển 4 màn và kho sang React; một kho tiến độ chung thay cho hai app tách rời. Đây là phần lớn nhất.
- Máy diễn: nạp theo nhóm khi cần thay vì cả 130 tệp, nhớ đệm cảnh, dựng trước cảnh kế.
- Chia tập: máy chia theo HSK + nhóm, người duyệt tên ~270 tập.
- Chọn "vai chính" cho mỗi chữ để đứng ở rạp và hạ màn (bản thử chọn tay 16 vai); cảnh không có vai rõ thì dùng ảnh chụp cảnh.
- Soát khung đứng hình 1500 cảnh (chụp bảng hàng loạt rồi duyệt), sửa cảnh lộ đáp án.
- Vẽ thêm 8 bộ nền, mỗi bộ khoảng 30–60 dòng SVG theo khuôn trong `huong-2/canh-nen.js`.
