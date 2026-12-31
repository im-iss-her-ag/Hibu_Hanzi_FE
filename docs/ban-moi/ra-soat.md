# Rà soát app và đề xuất bố cục (31/12/2026)

## Kết luận

1. App không thiếu chức năng. Nó thiếu **một đường đi**: hai chế độ tách rời, hai "Học", hai nơi ôn tiến độ riêng, khoảng 15 công cụ nằm ngang hàng.
2. **Diễn đang bị giấu**: là nút thứ 2 trong 4 nút ở ô tập viết. Bước học mở sẵn "Nét". Màn 360×640 phải cuộn mới thấy nút Diễn. Ôn tập và Flashcard không có Diễn.
3. Có **5 lỗi lặp lại được**, 2 lỗi nặng (ôn từ ăn mất phần chữ mới; Back trong Flashcard văng khỏi app). Sửa được ngay, không cần chờ bản mới.
4. Đề xuất: **bỏ màn chọn chế độ, một app, 4 mục: Học · Ôn · Rạp · Tôi**. Bài học là một "vở diễn" 5 chữ: xem Mực diễn → đoán → biết chữ → thử tài.
5. **Đừng chia bài bằng cách lấy nguyên 53 nhóm nghĩa.** HSK 1 rải trên 50 nhóm, 20 nhóm chỉ có 1–3 chữ. Và học dồn một loạt từ cùng loại dễ lẫn nhau (mục 3).

Cách kiểm tra: Chrome ẩn trên bản xem thử cổng 5203 (bản dựng 30/12; hôm nay `src` đang được người khác sửa, lỗi nên thử lại trên bản mới), 390×844 cảm ứng và 1440×900, sáng và tối, thêm 360×640. Người mới, và người đã học 40 chữ (gieo localStorage). Ảnh ở `scratchpad/ra-soat/`.

---

## 1. Lỗi, xếp theo mức nặng (đều lặp lại được)

### Nặng

**L1. Ôn từ bị tính là "học chữ mới".**
- Lặp lại: có 10 thẻ từ chưa ôn (làm sai ở Flashcard là được thêm vào) và 12 chữ đến hạn → Hôm nay ghi "Đã học 0/10 chữ mới" → Ôn ngay, bấm Nhớ 20 thẻ → ghi "**Đã học 8/10 chữ mới**, còn 2 chữ". Không học chữ nào.
- Hậu quả: làm sai một chặng Flashcard là mất phần chữ mới của ngày.
- Chỗ: `src/learn/srs.ts:495` (`grade` cộng `newIntroduced` cho cả thẻ từ), `src/learn/daily.ts:388` (`newDone` lấy số đó).

**L2. Đang làm Flashcard, bấm Back của máy là văng khỏi app.**
- Lặp lại: vào Flashcard → Bắt đầu chặng 1 → lật 1 thẻ → Back → trang trắng (về trang trước app). Ở app đã cài, đó là đóng app.
- Tải lại trang giữa phiên cũng mất phiên (làm 5/20 thẻ, tải lại, về đầu).
- Chỗ: `src/flashcard/FlashcardApp.tsx:40` (màn chỉ nằm trong state, không có lịch sử). Bước học, Ôn tập, Thống kê thì Back đúng.

### Vừa

**L3. Người mới thấy hai "chữ đầu tiên".** Hôm nay bảo bắt đầu bằng 人, bấm mục "Học" dưới đáy lại ra 的 (trợ từ, 1/300), kể cả sau khi đã học vài chữ. Chỗ: `src/App.tsx:514` (lấy chữ đầu danh sách tần suất).

**L4. Kho chữ không biết bạn đã học gì.** Học 39 chữ, Kho chữ vẫn "0/300 đã thuộc", ô chữ không có dấu nào; chỉ nút "Đã thuộc" bấm tay mới tính. `src/components/LeftSidebar.tsx:86`, `:570`.

**L5. 360×640: nút Diễn trong bước học nằm dưới chân trang.** Nút ở y=651, hàng nút trả lời bắt đầu ở y=559. `src/today/LearnStep.tsx:419`.

### Lệch, chồng (chủ app ghét)

- Thẻ ôn mặt trước: chữ dính trên đầu, khoảng 3/4 thẻ bên dưới trống, ở cả điện thoại và máy tính. Cố ý để chữ không nhảy khi lật (`src/styles/learn-review.css:163`), nhưng nhìn là lệch.
- Khung "Nét": 3 nút bên trái, 2 nút bên phải.
- Nút đỏ đổi bên: bước học tô đỏ **trái** ("Thêm vào ôn", tức chưa nhớ), ôn tập tô đỏ **phải** ("Nhớ").
- Hôm nay trên máy tính: hai cột cao thấp khác nhau, nửa dưới trống.

Không thấy tràn ngang ở màn nào đã đo. Không có lỗi JavaScript trong các lượt chạy. Một lần duy nhất gặp trang "Chưa mở được trang" khi mở thẳng `/c/猫` trên máy tính; chạy lại 3 lần không gặp nữa, **không tính là lỗi**.

### Người mới sẽ bối rối

- Màn đầu hỏi "Bắt đầu học" hay "Học bằng flashcard": chưa biết gì để chọn.
- "Học" có hai nghĩa: nút chế độ trên đầu và mục dưới đáy. Máy tính lại gọi là "Truyền thống".
- "Ôn tập" có hai nghĩa: mục đi ôn, và nút thêm chữ vào ôn ở trang chữ.
- Năm cách nói gần giống nhau: Đã thuộc · Biết rồi · Đã nhớ · Nhớ rồi · Nhớ.
- Một thứ ba tên: Lưu · Sổ tay · Đã lưu.
- Bước học của một chữ có **18 chỗ bấm** (9 cái của ô nét). Không có bước thử nhớ: tự bấm "Đã nhớ" là xong.
- Máy tính: đầu trang hiện "Hôm nay **22**" cạnh "Ôn tập **12**" (22 = 12 ôn + 10 mới, `src/today/TodayEntry.tsx:18`), tưởng phải làm 34.
- Danh sách học sau 20 chữ đầu đi theo tần suất: 就 个 和 要 会 也. Toàn hư từ, khó diễn, khó nhớ.
- Ôn tập khi chưa có gì: dạy cách thêm tay, không có nút đưa sang học.
- Flashcard chặng 1 mở đầu bằng 渴; thứ tự từ là xáo ngẫu nhiên cố định (`src/flashcard/engine/phases.ts:19`). Một chặng = 20 thẻ + 40 câu, quá dài cho một lần.
- Trong Flashcard, đầu trang chỉ có âm thanh và sáng/tối: mất tìm kiếm, thống kê, sao lưu.
- Menu "…": "Chế độ hiển thị: Hiện đại / Thành phần" không ai đoán được.

### Trùng nhau, nút ít cần

- Thống kê: mở từ Hôm nay và từ menu "…".
- Tìm: ô tìm trên đầu, ô lọc trong Kho chữ, cột chữ bên trái trên máy tính.
- Âm thanh, sáng/tối: nằm trong menu ở chế độ này, ngoài đầu trang ở chế độ kia.
- Hai bộ máy chấm: ôn tập (thang ngày) và Flashcard (điểm chặng). Chỉ nối một chiều: từ sai ở Flashcard được đẩy vào Ôn tập (`src/flashcard/screens/Result.tsx:44`), còn lại không biết nhau.
- Ít cần ở mặt tiền: "Từ HSK" (thêm hàng loạt), tốc độ nét, nét trước/nét tiếp, chế độ "Thành phần", cửa sổ nổi, phím tắt.

---

## 2. Bản đồ chức năng hiện có

Ký hiệu: **GIỮ** mặt tiền · **CẤT** chỗ phụ · **GỘP** · **BỎ**. Cột phải là chỗ mới.

| Hiện nay | Xử lý | Vào đâu |
|---|---|---|
| Màn chọn chế độ, lật thử 学生 | BỎ màn; lật thử bỏ | Thay bằng màn diễn đầu tiên |
| Công tắc Truyền thống / Flashcard | BỎ | Một app |
| Hôm nay (vòng tiến độ, nút bắt đầu, Sắp học) | GIỮ, GỘP | Đầu tab Học |
| Chọn 5/10/20 chữ, cấp HSK, lối "Hán Việt" | CẤT | Mặc định 1 bài 5 chữ một ngày; đổi trong Tôi. Cấp HSK đổi ngay trên bản đồ. Lối "Hán Việt" cần quyết giữ hay gộp vào bản đồ |
| Chuỗi ngày, số chữ đã học, "Đọc được N từ" | GIỮ gọn | Dải trên đầu Học; chi tiết trong Tôi |
| Bước học chữ mới, "Biết rồi", vuốt | GIỮ, làm lại | Bài "vở diễn" |
| Ôn tập (lật thẻ, Nhớ/Quên, Hoàn tác, Nhắc lại, ôn lại thẻ quên) | GIỮ | Tab Ôn |
| Trang chữ: Chữ / Diễn / Nét / Viết | GIỮ | Trang chữ; **Diễn mở trước** |
| Âm Hán Việt, pinyin, nghe, đọc chậm, nghĩa | GIỮ | Trang chữ, bài học |
| Đồng âm, Nói thử (ngay tại chữ) | CẤT | Nút trong trang chữ |
| Chiết tự, mẹo nhớ, nguồn gốc, cách dùng, ví dụ, từ ghép, cùng bộ | CẤT | Trang chữ, kéo xuống ("Xem thêm") |
| Lưu (sổ tay) | GỘP tên "Đã lưu" | Nút ở trang chữ; lọc trong Rạp |
| Đã thuộc, Ôn tập (thêm/bỏ), Từ HSK | GỘP | Một nút "⋯" ở trang chữ |
| Trước / Tiếp / Ngẫu nhiên, vết chữ vừa xem, phím mũi tên | GIỮ | Trang chữ |
| Thẻ từ đang xem (khi tìm một từ) | GIỮ | Trang chữ |
| Mục dưới đáy "Học" (mở một chữ) | BỎ mục, giữ trang | Mở từ bản đồ, Rạp, tìm kiếm |
| Kho chữ: HSK 1–6, lọc, sắp xếp, Đã thuộc/Chưa, chọn nhiều | GIỮ; chọn nhiều, sắp xếp CẤT | Tab Rạp |
| Bộ thủ (198 bộ, giải thích) | CẤT | Rạp → "Theo bộ thủ" |
| Cột kho chữ trên máy tính | CẤT | Chỉ hiện ở Rạp và trang chữ |
| Tìm kiếm (chữ, pinyin, Hán Việt, nghĩa, bộ) | GIỮ | Biểu tượng trên đầu, mọi tab |
| Đoán nghĩa qua Hán Việt | GIỮ, đưa lên | Ôn → Trò luyện |
| Luyện thanh điệu + kiểm tra micro, loa | CẤT | Ôn → Trò luyện |
| Bảng pinyin + hướng dẫn phát âm | CẤT | Ôn → Trò luyện (và từ nút pinyin) |
| Flashcard: đường chặng, HSK 1–6, điểm | GỘP | Ôn → "Thi từ vựng" (giữ nguyên dữ liệu điểm) |
| Flashcard: thẻ lật, 5 kiểu câu hỏi, Ngẫu nhiên 20 từ, ôn từ sai | GỘP | Kiểu câu hỏi dùng lại cho "Thử tài" cuối vở |
| Thống kê (chuỗi, tỉ lệ nhớ, biểu đồ, theo HSK, chữ hay quên) | CẤT | Tab Tôi |
| Sao lưu, nhập file, đồng bộ, nhắc sao lưu | CẤT | Tôi |
| Sáng/tối, âm hiệu ứng, Mực đồng hành | CẤT | Tôi |
| Chế độ "Thành phần" (tô màu bộ) | CẤT | Một công tắc ở trang chữ; nếu không ai dùng thì bỏ |
| Cửa sổ nổi, tải app máy tính, phím tắt | CẤT | Tôi (chỉ hiện trên máy tính) |
| Mực đồng hành (bấm nghe, bế, ném) | GIỮ, đúng một con | Mọi tab |
| Trang lỗi riêng, thông báo bản mới, chữ mẫu khi mất mạng, số trên biểu tượng app, trang `/admin` | GIỮ | Không đổi |

Không chức năng nào bị mất. Chỉ bỏ: màn chọn chế độ, công tắc chế độ, mục "Học" kiểu cũ.

---

## 3. Các app khác

Tôi **chưa dùng thử** app nào; dưới đây là từ trang hãng và bài đánh giá (nhiều bài là trang tiếp thị, coi là ý kiến).

| App | Màn chính, một bài | Khen / chê |
|---|---|---|
| Duolingo | Một đường bậc thang duy nhất, chia cụm có tên việc làm được; ôn chen sẵn trong đường; nhân vật cổ vũ dọc đường ([blog hãng](https://blog.duolingo.com/new-duolingo-home-screen-design)); nhân vật nhép miệng, đi ngang cuối bài ([visemes](https://blog.duolingo.com/world-character-visemes), [building character](https://blog.duolingo.com/building-character/)) | Khen: dễ theo. Chê: mất quyền chọn ([HN](https://news.ycombinator.com/item?id=33673522)); hệ "năng lượng" làm người học thấy bị chặn ([Class Central](https://www.classcentral.com/report/duolingo-breaks-hearts-for-energy/)) |
| HelloChinese | Cây bài, mỗi bài khoảng 18–25 câu, có ghi chú ngữ pháp, nói, viết tay | Khen: nhập môn rõ ràng. Chê: lặp, hết chuyện sau sơ trung ([1](https://www.alllanguageresources.com/hellochinese-review/), [2](https://languavibe.com/hellochinese-review/)) |
| Hack Chinese | Danh sách theo HSK, ôn giãn cách, bảng số liệu | Khen: gọn, không trò chơi hóa, ít phí công. Chê: chỉ là từ vựng, thiếu app điện thoại (nguồn nói khác nhau) ([LTL](https://ltl-school.com/hack-chinese/), [languavibe](https://languavibe.com/hack-chinese-review/)) |
| Skritter | Viết tay từng nét, chấm, lịch ôn | Khen: chấm nét tốt. Chê: đắt, viết tốn giờ, bỏ vài ngày là dồn đống ([review](https://mandarinmosaic.com/blog/skritter-review)) |
| Chineasy | Chữ biến thành tranh | Khen: hình giúp hiểu nghĩa. Chê: khóa trả phí, ít nội dung, đoán đáp án dễ ([App Store](https://apps.apple.com/us/app/1318941705?see-all=reviews&platform=iphone)) |
| Drops | Trò vuốt hình, phiên 5 phút | Khen: đẹp, ngắn. Chê: chỉ từ rời ([FluentU](https://www.fluentu.com/blog/reviews/drops-language-app/)) |
| LingoDeer | Khóa theo bài, ngữ pháp kỹ | Khen: giải thích ngữ pháp. Chê: luyện nói yếu, khóa trả phí ([review](https://mandarinmosaic.com/blog/lingodeer-chinese-review)) |
| Hanly (mới) | Đi từ bộ phận đơn giản đến chữ ghép, có chuyện gốc chữ, ôn giãn cách | Điểm cao, còn ít đánh giá ([App Store](https://apps.apple.com/app/id6741442324)) |

**Mức sàn mình phải có:** (1) một đường đi có bài, mở ra biết ngay bấm gì; (2) bài ngắn 3–5 phút, có tự nhớ lại chứ không chỉ xem; (3) ôn giãn cách tự xếp, không để dồn đống; (4) âm chuẩn, nghe được mọi nơi; (5) chuỗi ngày và màn mừng cuối bài; (6) không chặn người học bằng "mạng/năng lượng".

**Mình hơn hẳn được:**
1. **Xem diễn đoán chữ**: 1500 cảnh hoạt hình riêng cho từng chữ. Chineasy chỉ có tranh tĩnh.
2. **Âm Hán Việt**: người Việt đoán được nghĩa cả từ. "Đọc được thêm 3 từ" sau mỗi vở.
3. **Cảnh làm gợi ý khi quên**: thẻ quên không chỉ hiện đáp án, Mực diễn lại.
4. **Rạp sưu tầm**: mỗi chữ học xong mở một tiết mục; 1500 tiết mục để lấp.
5. **Một con Mực nhất quán**, miễn phí, không cần tài khoản.

**Hai điều nghiên cứu nhắc, ảnh hưởng thẳng đến thiết kế:**
- Tự kiểm tra và giãn cách được xếp hiệu quả cao; hình tượng, mẹo từ khóa đứng một mình bị xếp thấp ([Dunlosky 2013](https://www.aft.org/ae/fall2013/dunlosky)). Vậy **hoạt hình phải đi kèm câu hỏi**, không chỉ để xem.
- Học cùng lúc các từ cùng loại có thể gây lẫn; kết quả nghiên cứu còn trái chiều ([Nakata & Suzuki 2019](https://www.cambridge.org/core/product/F58BA8D70385603B9C42E408BFCB8A10)). Nên một vở lấy chữ **cùng khung cảnh nhưng khác loại** (猫 鱼 喝 水 家), không phải 5 con số liền.

---

## 4. Bố cục mới

### Thanh điều hướng (điện thoại ở đáy, máy tính ở cạnh trái)

```
┌──────────┬──────────┬──────────┬──────────┐
│   Học    │  Ôn (12) │   Rạp    │   Tôi    │
│ bản đồ + │ thẻ hạn, │ mọi chữ, │ số liệu, │
│ vở hôm   │ trò luyện│ mọi cảnh │ cài đặt, │
│ nay      │ thi từ   │          │ sao lưu  │
└──────────┴──────────┴──────────┴──────────┘
Đầu trang mọi tab: logo · tìm kiếm. Không còn menu "…".
```

### 30 giây đầu của người mới (không màn chọn, không hỏi gì)

```
0s   Sân khấu đầy màn: nét chữ 人 chảy ra thành Mực, Mực diễn.
5s   "Mực đang diễn gì?"      [ người ]   [ cây ]   [ nước ]
10s  Đúng → cảnh chảy về chữ 人 → NHÂN · rén · loa đọc
18s  "Bạn vừa đọc được chữ đầu tiên."      [ Tiếp ]
25s  Chữ thứ hai 大. Sau 2–3 chữ: "Ghép lại: 大人, đại nhân"
```
Chỉ dùng câu đoán cho chữ mà cảnh đoán được. 20 chữ đầu nên được người duyệt từng cảnh.

### Tab Học, mở hằng ngày

```
┌─────────────────────────────┐
│ 🔥7   39 chữ · 49 từ     🔍 │
│ ┌─────────────────────────┐ │
│ │  [cảnh đang diễn, lặp]  │ │  poster vở hôm nay
│ │   Bài 9 · Sau vườn      │ │  nền động theo khung cảnh
│ │   5 chữ · 4 phút        │ │
│ │      ▶  VÀO DIỄN        │ │  một nút duy nhất
│ └─────────────────────────┘ │
│  12 chữ cũ đợi ôn trước  →  │  chỉ hiện khi có
│                             │
│   ●  Vở 7  ✓                │
│     ●  Vở 8  ✓              │  đường đi, mỗi khung cảnh
│   ◉  Vở 9  ← Mực đứng đây   │  một màu nền riêng
│     ○  Vở 10                │
│   🎪 Hội diễn (ôn cả chương)│
└─────────────────────────────┘
```
Máy tính: bản đồ bên trái, poster vở hôm nay bên phải, cân giữa trang. Không còn cột 300 chữ ở tab này.

### Một vở (thay cho "bước học")

```
Lặp cho 5 chữ:   Diễn (chưa hiện chữ Việt) → đoán → chữ + Hán Việt + pinyin + nghe
                 → xem nét / viết 1 lần (bỏ qua được)        [Biết rồi] luôn có
Thử tài (6–8 câu, trộn): chữ→chọn cảnh · cảnh→chọn chữ · nghe→chọn chữ · ghép từ
Hạ màn:          Mực cúi chào · "Đọc được thêm 3 từ" · [Ôn tiếp] / [Xong]
```
Đúng/sai trong Thử tài tự quyết lịch ôn, thay cho tự bấm "Đã nhớ".

### Chia bài

Theo `cach-hoc.md` và `bai-hoc.json` (cùng thư mục, do người khác trong nhóm soạn; tôi chỉ đọc phần đầu, chưa soát): 5 cấp HSK → mỗi cấp 10 chương → 6 bài → **5 chữ** (một bài = một "vở"), chữ gom theo cảnh nhỏ ghép được thành từ, 53 nhóm giữ làm tủ sưu tầm. Khớp với bố cục này: chương = một chặng bản đồ có nền riêng, bài = một vở trên đường, "Đấu trùm" cuối chương = Hội diễn. Người đã học theo tần suất giữ nguyên thẻ.

### Ôn, Rạp, Tôi

```
Ôn                          Rạp                          Tôi
├ Ôn hôm nay (nút to)       ├ Lưới tiết mục theo chương  ├ Chuỗi, biểu đồ, chữ hay quên
│  mặt trước: chỉ chữ       │  đã học: poster màu        ├ Mục tiêu 1–2 bài
│  [Gợi ý] = Mực diễn       │  chưa: bóng mờ, vẫn mở được├ Sáng/tối, âm, Mực
│  Quên → Mực diễn lại      ├ Lọc: HSK · Đã lưu · Bộ thủ ├ Sao lưu, đồng bộ
├ Trò luyện: đoán Hán Việt, └ Bấm → trang chữ,           └ Máy tính: cửa sổ nổi,
│  thanh điệu, pinyin          Diễn chạy sẵn                tải app, phím tắt
└ Thi từ vựng (chặng HSK)
```

### Diễn xuất hiện ở đâu

Màn đầu tiên · poster vở hôm nay · từng chữ trong vở · câu hỏi Thử tài · gợi ý và khi quên lúc ôn · trang chữ (mặc định) · Rạp · hạ màn · màn chờ và màn trống.

**Ràng buộc kỹ thuật cần nhóm làm mượt xác nhận:** chỉ **một** cảnh chuyển động cùng lúc; lưới ở Rạp dùng ảnh tĩnh sinh sẵn; cảnh của chữ kế tiếp phải dựng trước khi người học bấm.

### Thứ tự làm đề nghị

1. Sửa L1, L2, L3 (nhỏ, không phụ thuộc bản mới).
2. Diễn làm mặc định ở trang chữ; "Quên" thì diễn lại.
3. Dựng vở 5 chữ cho 2 chương đầu HSK 1, thử với người thật trước khi dựng hết.
4. Thanh 4 mục, gộp Flashcard, bản đồ.

## Chưa thử

Không đo thời gian mở Diễn (việc của người khác). Không thử micro, loa thật, đồng bộ hai máy, cài PWA, cửa sổ nổi, app máy tính, `/admin`, chế độ mất mạng, iPhone/Safari, bàn phím và trình đọc màn hình. Flashcard làm trọn một chặng ở điện thoại (trả lời tự động, được 8/40), không làm trọn trên máy tính. Chưa dùng thử app đối thủ.
