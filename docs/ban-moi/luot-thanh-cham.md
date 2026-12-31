# Mực lướt thanh: phần nghe và chấm (31/12/2026)

Mã ở `src/voice/surf/`. `useSurf` đúng hợp đồng `src/tour/surf/types.ts`, chạy được với micro thật và với `?voicemock=1` (`&mocktone=1..4` để xem đọc sai).

## Cách tách và chấm

1. **Đích** (`target.ts`): pinyin viết liền hay rời, biến điệu 3+3, 不, 一 (cả 一个), thanh nhẹ, thanh 3 trước thanh nhẹ (哪里, 小姐), 儿 hoá, bốn âm trở lên.
2. **Hết lượt** (`endpoint.ts`): một âm chốt sau 0,32 giây im. Từ nhiều âm: 0,4 giây nếu đã nghe đủ số đoạn, 0,5 giây nếu nói liền và đã dài, nếu không thì chờ 0,8 giây.
3. **Tách âm** (`split.ts`): tìm chỗ cắt theo tiếng (quãng lặng, chỗ nhỏ đi, chỗ cao độ gãy) và độ dài thường gặp. Chỗ cắt **không hỏi đoạn đó có đúng thanh cần đọc không**, chỉ hỏi nó có giống một thanh nào đó, nên không cắt cho sai thành đúng. Giữ vài cách cắt hợp lý, mỗi cách một trọng số.
4. **Chấm** (`verdict.ts`, `tones.ts`): mỗi âm so với **cả bốn thanh**, có mẫu riêng cho âm cuối, âm trong từ (nửa thanh 3, thanh 4 rơi ít hơn) và thanh nhẹ theo thanh đứng trước. Cả từ dùng chung một độ lệch cao độ. "Thử lại" chỉ khi thanh khác hơn hẳn; âm có quá ít tiếng thì không bao giờ "Thử lại"; còn ngờ thì "Gần đúng".
5. **Chưa nghe rõ**: quá ngắn, quá nhỏ, ồn, dài quá, sai số tiếng.
6. **Vệt giọng** (`place.ts`): dời đúng độ lệch đã tha khi chấm. "Chuẩn rồi" thì nằm trên con sóng mà mặt biển vẽ (lấy thẳng từ `tour/surf/waves.ts`). "Gần đúng"/"Thử lại" thì dời theo âm đọc đúng, lời nhắc tính từ chính chỗ lệch nhìn thấy; "Thử lại" mà không thấy lệch thì hạ xuống "Gần đúng".
7. **Làm quen giọng**: còn 2 âm (mā, mǎ) thay vì 4, dùng chung khoảng giọng đã nhớ với bộ luyện cũ. Bỏ qua, hoặc giọng khác xa khoảng đã nhớ, thì lấy chính lượt nói làm thước.

## Số đo

Ngưỡng chỉnh trên tập chỉnh, số dưới đây lấy trên tập kiểm (âm khác, người khác). **Báo oan** = đọc đúng mà ra "Thử lại". **Bỏ sót** = hỏi một thanh khác thanh đã đọc (đổi một âm) mà vẫn ra "Chuẩn rồi". Đây là lỗi giả lập từ tiếng đúng, không phải lỗi thật của người học.

| Tập kiểm | Báo oan | Bỏ sót |
|---|---|---|
| **Một âm**, âm bản ngữ của app, đã làm quen giọng | 0,2% (837 lượt) | 0,3% (2511) |
| Một âm, bỏ qua làm quen | 0% (210) | 0% (630) |
| Một âm, hạ thành giọng nam | 1,2% (168), 4,8% "chưa nghe rõ" | 0,6% (504) |
| Một âm, nhỏ tiếng (8%) | 0,6% (168), 4,8% "chưa nghe rõ" | 0,6% (483) |
| Một âm, ồn nền 20 dB / 10 dB | 0% / 0,6% (168) | 0% / 2,0% (504) |
| **Hai âm ghép máy**, nói liền | 0,9% (228) | 5,7% (1596) |
| Hai âm ghép máy, có ngắt | 1,3% (228) | 4,6% (1596) |
| Hai âm ghép máy, bỏ qua làm quen | 0,9% (114) | 5,1% (798) |
| **Hai âm người thật** (Wikimedia Commons) | **16,7% (2 trên 12)** | 11,9% (84) |
| Người thật, bỏ qua làm quen | 8,3% (1 trên 12) | 7,1% (84) |

Với người đọc đúng, trên ghép máy 85–93% ra "Chuẩn rồi"; trên người thật chỉ **25%**, còn lại chủ yếu "Gần đúng" (58%).

**Đọc cho đúng:**
- Mục tiêu báo oan dưới 5%: **đạt với một âm, chưa chứng minh được với hai âm người nói thật.** 12 lượt quá ít để kết luận (2 trên 12 có thể ứng với khoảng 5% đến 45%). Trên tập chỉnh (28 từ người thật) là 3,4%, nhưng đó là tập đã dùng để chỉnh.
- Chỉ tải được 52 tệp người thật (mục tiêu 100–200) vì Wikimedia chặn tải nhanh (429). 35 tệp để chỉnh, 17 để kiểm. Giấy phép CC0, CC BY, CC BY-SA; chỉ để ở thư mục tạm, không đưa vào dự án.
- Những tệp đó là người bản ngữ đọc từ điển rất nhanh (cả từ chừng nửa giây), giọng nam có người rất trầm (~90 Hz), và không có mā/mǎ của họ: khoảng giọng phải đoán từ vài từ khác. Người học đọc chậm theo mẫu có lẽ gần với ghép máy hơn, nhưng **chưa đo**.
- Âm bản ngữ của app cùng loại giọng với đường mẫu nên con số một âm đẹp hơn thực tế.
- Tốc độ (máy tính này, node): 1–2 âm dưới 10 ms, 6–8 âm dưới 200 ms. Chưa đo trên điện thoại.

Đã chạy trọn trong Chrome với micro giả (tệp wav): làm quen giọng → tách → kết luận; hoãn nghe khi phát mẫu, nói lại, đổi từ, đóng micro khi ẩn trang (với bộ giả).

**Quyết định của trưởng nhóm:** vì hai âm chưa đạt, từ nhiều chữ hiện nặng nhất là "Gần đúng" kèm lời nhắc, không bao giờ "Thử lại" (`RULES.againInWords` trong `verdict.ts`). Bảng trên đo trước khi khoá. Mở lại khi đã đo trên giọng người học. Một âm vẫn đủ ba mức.

## Chỗ còn yếu

- **Giọng nói nhanh, thanh bị nén**: thanh 2 gần như phẳng (成员), thanh 3 nông, dễ ra "Gần đúng", đôi khi "Thử lại".
- **Giọng kẹt (creaky) ở thanh 3** hoặc bản thu lạ: máy đo mất cao độ, ra "chưa nghe rõ" hoặc cắt nhầm.
- **Chỉ nói một âm của từ hai âm** rồi dừng lâu: máy có thể cắt đôi âm đó và chấm "Gần đúng" thay vì báo thiếu tiếng.
- **Thanh nhẹ** chủ yếu xét độ ngắn; đọc nó thành thanh đầy đủ mà ngắn thì dễ lọt.
- Vệt sống lúc đang nói là cao độ thô, khi ra kết quả có thể nhích đi.
- Khoảng giọng đo lệch (đọc mā, mǎ gần bằng nhau) làm mọi thứ lệch theo; có nút đo lại.

## Chưa thử

- Người Việt học tiếng Trung thật (phần quan trọng nhất, xem [cham-doc.md](cham-doc.md)).
- Điện thoại thật, iOS Safari, Firefox, tai nghe Bluetooth, tiếng mẫu vọng từ loa vào micro.
- Lỗi phụ âm và vần: không chấm.
