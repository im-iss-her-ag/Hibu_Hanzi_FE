# Kế hoạch "Mực sống": từ hình minh họa thành một nhân vật hoạt hình

> **29/12/2026: đã gỡ khỏi app, sẽ làm lại sau.** Code cũ nằm ở commit 9548551 của repo FE (`src/mascot`, `src/world`). Tài liệu này giữ lại để tham khảo.

Ngày lập: 23/12/2026. Nối tiếp [ke-hoach-muc-va-son.md](ke-hoach-muc-va-son.md). Phạm vi: chỉ FE, không đổi API, không thêm thư viện.

## 1. Ý tưởng lõi

**Vẫn là con Mực hoạt hình đang có, được diễn xuất trau chuốt hơn. Không làm cho giống mực thật.** Dáng, màu, mắt to, má đỏ giữ nguyên; cái mới nằm ở nét mặt, động tác và tình huống.

**Cả app chỉ có một con Mực.** Trước đây mỗi màn hình vẽ một Mực riêng. Giờ mỗi màn hình có một *chỗ ngồi*, còn Mực là một con duy nhất đi lại giữa các chỗ ngồi đó:

- Đổi màn hình: Mực **bơi** từ chỗ cũ sang chỗ mới.
- Tóm nó lên: nó rời chỗ, đung đưa dưới ngón tay, rơi, đập tường bẹp dí, dính trần, phun mực rồi tự bơi về.
- Hướng dẫn: cũng chính nó bơi tới từng nút và chỉ.
- Vào phiên học: nó ngồi trên thanh đầu của phiên, nhìn bạn học.

Người học nhớ một *nhân vật*, không nhớ một tính năng. Đây là điểm nhấn của sản phẩm, và chỉ hợp với tiếng Việt: "mực" vừa là con vật vừa là mực viết, kéo theo cả kho chơi chữ (mực khô, mực một nắng, nhạt như nước ốc, đen như mực, gần mực thì đen).

## 2. Tính nết

Đanh đá, hay ghẹo, nhưng thương người học. Quy tắc để ghẹo mà không làm ai bỏ học:

1. **Ghẹo thói quen, không ghẹo đầu óc.** Chê học ít, học khuya, ngắm một chữ quá lâu, bấm ngẫu nhiên lia lịa: được. Trả lời sai thì Mực đứng về phía người học, không chê.
2. **Câu ghẹo phải đúng sự thật.** Số chữ, số phút, số thẻ lấy từ dữ liệu thật. Nói sai là hết duyên.
3. **Ghẹo xong có lối ra.** Kèm một nút hoặc một việc nhỏ làm được ngay.
4. **Học là hết giận.** Mọi trạng thái xấu tính tan ngay khi học một chữ.
5. Không dọa mất chuỗi, không nói về cân nặng, ngoại hình, trí tuệ, tiền bạc của người học.

### Nóng giận (`temper`, 0 đến 1)
Trêu nhiều thì tăng (tóm, ném, lắc, chọc), tự nguội theo thời gian, học một chữ hoặc vuốt ve thì giảm hẳn.

| Mức | Phản ứng khi bị trêu |
|---|---|
| dưới 0,35 | Vui, coi như trò chơi: "Bay vui đấy, thêm lần nữa xem." |
| 0,35 đến 0,7 | Dỗi, khoanh tay: "Mình là mực, không phải bóng." |
| trên 0,7 | Phun mực **lên màn hình** (tan trong 1,4 giây, không chặn chạm), rồi quay lưng 8 giây: "Gần mực thì đen, ai bảo trêu." |

## 3. Bộ biểu cảm

### Luật vẽ
1. Một hình gốc duy nhất (`shape.ts`). Biểu cảm chỉ thay mắt, mí, mày, miệng, tay; không vẽ lại thân.
2. Đồ đội và đồ cầm: mảng phẳng, bo tròn, tối đa ba màu, đọc được ở cỡ 60px.
3. Đọc ra cảm xúc trong nửa giây. Phóng đại nét chính, bỏ nét phụ. Không thêm chi tiết giải phẫu (giác mút, vân da, bóng khối).
4. Ít mà kỹ: thà 20 biểu cảm hay còn hơn 40 cái na ná.

### Luật diễn
Nhún lấy đà trước khi bật, giãn người theo hướng bay, bẹp khi chạm rồi bật lại quá đà một chút, chân tay đến sau thân, và **khựng một nhịp** trước khi phản ứng (đó là chỗ buồn cười).

### Danh sách
- **Đang có:** thường, vui, reo, nghĩ, hỏng, ngủ, viết, vẫy.
- **Thêm:** ngái ngủ, ngáp, **khinh** (mí sụp, liếc xéo, nhếch mép, một mày nhướng), **chê** (chống nạnh, lắc xúc tu), chán (chống cằm), dỗi (khoanh tay, phồng má), quay lưng, chóng mặt, hoảng, phóng (lúc bơi), bẹp, tự hào, thẹn, chỉ tay, nén mực, nhai, uống trà, đọc sách, thổi bong bóng.
- **Mực khô:** vắng từ 3 ngày thì Mực vàng, dẹt, bị kẹp trên dây phơi, mặt cam chịu. Học một chữ là nở ra lại.

**Đồ đội:** bịt mắt (trên trán, trên mắt, hé một bên), nón lá, băng đô, kính tròn, mũ Noel, khăn đóng (Tết). **Đồ cầm:** bút lông, tách trà, bánh bao, sách, đèn ông sao, bao lì xì.

## 4. Một ngày của Mực

| Giờ | Mực đang |
|---|---|
| 5 đến 8 | Mới dậy: bịt mắt còn trên trán, vươn vai, ngáp |
| 8 đến 11 | Tỉnh táo, uống trà |
| 11 đến 13 | Đội nón lá, nhai bánh bao |
| 13 đến 14 | Lim dim |
| 14 đến 18 | Bình thường, đọc sách, thổi bong bóng mực |
| 18 đến 21 | Băng đô quyết tâm. Hôm nay học ít thì chê |
| **21 đến 23** | **Bịt mắt kéo sẵn lên trán, ngáp liên tục** |
| 23 đến 5 | Bịt mắt che kín, ngủ. Chọc thì hé một bên: "Giờ này còn học?" |

**Theo mùa** (tính trên máy, âm lịch dùng `Intl`): Noel 20 đến 26/12, Tết từ 23 tháng Chạp đến mùng 7 (khăn đóng, bao lì xì), rằm tháng Tám (đèn ông sao).

## 5. Theo việc bạn làm

| Bạn | Mực |
|---|---|
| Dừng ở một chữ quá lâu (90 giây ở màn chữ, 40 giây ở thẻ học) | liếc → khinh, nói số phút thật → quay lưng → ngủ |
| Lướt chữ quá nhanh, bấm Ngẫu nhiên liên tục | "Bấm ngẫu nhiên 9 lần liền, bạn quay số à?" |
| Tối rồi mà học ít | Chê theo mức mực thật: "Mới đen được cái chân." |
| Nhiều thẻ dồn lại | "42 thẻ chờ ôn. Bạn nuôi thẻ làm cảnh à?" |
| Học xong mà quên nhiều | Ngái ngủ theo: "Học trước quên sau, y như mình." |
| Trả lời đúng liên tiếp | Reo dần lên, đeo băng đô từ 5 câu liền |
| Trả lời sai | Ôm má, rồi nghiêng đầu động viên |
| Đủ mục tiêu ngày | Tròn vo, tự hào, ợ một bong bóng mực |
| Vắng từ 3 ngày | Mực khô |

## 6. Bàn tay của bạn

| Thao tác | Chuyện xảy ra |
|---|---|
| Chạm | Nói một câu. Chạm dồn dập thì nhột, rồi cáu |
| Rê chuột qua lại trên người | Vuốt ve: đỏ má, hết giận |
| Giữ yên rồi thả | Phồng má nén mực, thả ra là phun |
| **Kéo lên** | Treo dưới ngón tay, đung đưa, chân đuổi theo sau |
| **Thả nhẹ** | Rơi một đoạn, phun mực lấy đà, bơi về chỗ cũ |
| **Ném ngang** | Đập tường bẹp dí, để lại vết mực, tuột xuống |
| **Tung lên** | Dính trần, ngó xuống, rồi rơi |
| **Ném xuống** | Bẹp như bánh, hoa mắt, tự nảy lên |
| Lắc trái phải | Chóng mặt, mắt xoáy |
| Đang bay mà chụp lại | Bắt được giữa không trung |
| Thả ở mép màn hình | Thu mình vào mép (chỗ cất khi thấy vướng) |

Chuyển động kiểu hoạt hình, không mô phỏng cho giống thật: lên tới đỉnh thì lơ lửng một nhịp, chạm tường thì bẹp quá mức, dính lâu hơn lẽ thường rồi mới tuột. Vòng lặp khung hình **chỉ chạy khi Mực đang rời chỗ**.

## 7. Mực dẫn đường

- Lần đầu vào app, Mực **hỏi** có muốn đi một vòng không. Không ép, từ chối thì thôi hẳn. Mở lại bằng mục "Mực dẫn đường" trong menu ⋯.
- Mỗi bước: Mực bơi tới cạnh nút, đưa tay chỉ, phần còn lại của màn hình tối nhẹ. Tối đa 5 bước mỗi màn, mỗi bước một câu.
- Bấm thẳng vào nút đang được chỉ là làm luôn việc đó.
- **Mách nước đúng lúc:** khi thấy bạn chưa dùng một thứ có ích (đã xem 8 chữ mà chưa thử "Viết"), Mực bơi tới chỉ nút đó. Mỗi mẹo một lần trong đời, tối đa một mẹo mỗi ngày.

## 8. Kiến trúc

```
src/mascot/
  Muc.tsx, mascot.css      hình gốc, 8 dáng, nằm trong lần tải đầu
  seat.tsx                 chỗ ngồi: vẽ Mực, nhận chạm và kéo. Nhẹ, nằm trong lần tải đầu
  bus.ts                   app báo chuyện vừa xảy ra (đúng, sai, xong phiên, đổi chữ)
  soul/                    phần hồn, tải sau khi app đã dùng được
    rig.tsx, rig.css       toàn bộ biểu cảm, đồ đội, đồ cầm
    motion.ts              rơi, nảy, đung đưa, đường bơi kiểu hoạt hình (thuần, có test)
    flyer.tsx              Mực khi rời chỗ: bị tóm, bay, dính, bơi, dẫn đường
    ink.ts                 phun, vết loang, vệt bong bóng, mực lên màn hình
    temper.ts              nóng giận (thuần, có test)
    brain.ts               giờ giấc + dữ liệu + hành động → biểu cảm và lời (thuần, có test)
    calendar.ts            mùa lễ, âm lịch (thuần, có test)
    fidgets.ts             trò lặt vặt lúc rảnh
  companion/               chỗ ngồi ở góc (Học, Kho chữ, Thống kê)
  session/                 chỗ ngồi trong phiên học, ôn, kiểm tra
  tour/                    Mực dẫn đường và mách nước
```

## 9. Chia việc

| Ai | Phần việc | Sở hữu file |
|---|---|---|
| Đạo diễn (Opus) | Nền móng: `Muc`, `seat`, `bus`, `soul/rig`, `motion`, `flyer`, `ink`, `temper`, âm thanh; tích hợp và nghiệm thu | các file đó, `App.tsx`, `src/motion/*`, `DESIGN-SYSTEM.md` |
| Sonnet A, "Tính nết" | Mục 2, 4, 5 (trừ phần trong phiên) | `soul/brain.ts`, `soul/calendar.ts`, `soul/fidgets.ts`, `companion/*`, `TodayView.tsx`, `today.css` |
| Sonnet B, "Dẫn đường" | Mục 7 | `tour/*`, `Navbar.tsx`, thuộc tính `data-tour` ở các nút |
| Sonnet C, "Cùng học" | Mục 5 phần trong phiên | `session/*`, `LearnStep.tsx`, `ReviewSession.tsx`, `HanVietQuiz.tsx`, `src/flashcard/**`, `learn-step.css`, `learn-review.css` |

## 10. Tiêu chí nghiệm thu

1. **Nhẹ:** lần tải đầu tăng tối đa 5 KB gzip so với bản trước (273,1 KB). Phần hồn tải sau, tối đa 40 KB gzip.
2. **Mượt:** kéo, ném, bơi đạt 60 khung hình/giây trên máy phát triển, không tác vụ nào quá 50 ms.
3. **Không cản đường:** Mực đang bay không chặn nút nào, trừ khi chính nó bị chụp lại. Hướng dẫn luôn thoát được bằng một chạm hoặc Esc.
4. **Không lạc:** ném kiểu gì, đổi màn hình giữa chừng, xoay máy, mở dialog, chuyển tab: Mực luôn về được chỗ, không nhân đôi, không biến mất.
5. **Giảm chuyển động:** không bay, không vòng lặp; biểu cảm và lời vẫn đủ.
6. **Bàn phím và trình đọc màn hình:** Mực là một nút; mọi trò kéo ném chỉ để vui, không giấu tính năng nào sau cử chỉ.
7. **Tắt được:** công tắc Mực trong menu tắt hết phần nói, kéo, dẫn đường.
8. **Đẹp ở mọi cỡ:** 360×640, 390×844, 820×1180, 1440×900, sáng và tối.
9. `npx tsc --noEmit` sạch, `npm test` qua hết, logic mới có test. Không đổi định dạng dữ liệu đã lưu.

## 11. Kết quả nghiệm thu (23/12/2026)

Đo trên bản build production bằng Chromium, API giả lập.

| Tiêu chí | Kết quả |
|---|---|
| Nhẹ | Lần tải đầu 277,5 KB gzip, tăng 4,3 KB. Phần hồn 13,4 KB, dẫn đường 10,6 KB, đều tải sau |
| Mượt | Trung vị 16,7 ms mỗi khung ở 390×844 (CPU chậm 4 lần) và 1440×900. Có một tác vụ 51 ms ở lần ném đầu tiên, hơn mức 50 ms một chút |
| Không lạc | Đổi màn hình, mở dialog, đổi cỡ, chuyển tab giữa lúc bay: Mực luôn về chỗ. 18 cú ném liên tiếp về chỗ sau 2,2 đến 4,7 giây |
| Không cản đường | Học, ôn và trả lời được trong lúc Mực đang bay |
| Giảm chuyển động | Không bay, không vòng lặp nào |
| Tắt được | Không còn chỗ ngồi, phần hồn không tải. Hôm nay vẫn giữ hình Mực tĩnh làm thước mực |
| Mọi cỡ | 360×640, 390×844, 820×1180, 844×390, 1440×900, chụp 12 cảnh mỗi cỡ; giao diện tối ở 390 và 1440 |
| Mã | `tsc` sạch, 214 test qua |

**Chưa thử:** điện thoại thật, Safari, Firefox, âm thanh nghe bằng tai, rung, trình đọc màn hình.

**Giới hạn đã biết:** vuốt ve chỉ dùng được bằng chuột (trên màn cảm ứng, rê ngón tay là nhấc Mực lên). Mốc âm lịch lấy theo lịch Trung Quốc của trình duyệt, có thể lệch một ngày so với lịch Việt.
