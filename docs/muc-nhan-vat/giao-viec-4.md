# Giao việc 4: nhóm 11, 12, 13 (66 chữ, ba người)

Chủ dự án vừa **chốt toàn bộ 210 chữ** của nhóm 1 đến 10. Ba nhóm mới phải như cùng một tay với chúng. Quy ước chung nằm ở `giao-viec-3.md`; tệp này chỉ ghi phần khác và phần mới.

| Người | Chữ | Tệp được sửa |
|---|---|---|
| F | 11 Dụng cụ, máy móc, đồ chơi (22) | `nhom/11.js` |
| G | 12 Quần áo (14) và 13 phần đầu: 书册典页纸笔字文词句诗篇 (12) | `nhom/12.js`, `nhom/13.js` |
| H | 13 phần sau: 课题图信邮报章卡票证名姓号码歌戏剧影 (18) | `nhom/13b.js` |

Các tệp khác **đã chốt, không ai được sửa một dòng nào**. Cần gì ở đó thì nhắn `main`. Bốn tệp mới đã tạo sẵn và đã được nạp.

## 1. Đọc, theo thứ tự

1. `giao-viec-3.md` mục 1 và mục 3 đến 7 (bỏ mục 2, 8). Đó là phong cách, cách diễn, cú pháp, cách chụp, giới hạn. Giới hạn ở mục 7 vẫn nguyên.
2. Kịch bản nhóm mình trong `../muc-dien/nhom-chu.md`.
3. Chụp và nhìn tờ mẫu: `"mau|c=根厨篮伞商种傅幕&ta=1.6,3.4,5.4&nho=1|1500"`.
4. Đọc mã của một vật đơn và một cảnh có người dùng vật: trong `nhom/9.js` và `nhom/10.js`, tìm `锅`, `伞`, `锁`, `梯`; trong `nhom/7.js` tìm `种` (vật hoá thành vật khác, có truyện). Chú thích đầu `canh.js` là toàn bộ cú pháp.
5. `node cong-cu/kiem.cjs ten` in mọi tên đã có, kèm tệp. **Có rồi thì dùng lại**, đừng vẽ lần hai (kiếm, túi tiền, bảng đỏ, sân khấu, đèn, chuông, quyển sách, cờ, ngai…).

## 2. Bài học từ 210 chữ trước

- **Trùng tên là hỏng chữ của người khác.** Con bò từng ghi đè Mực bố. Trước khi đặt tên, tra danh sách ở trên. Mỗi mẻ xong chạy `node cong-cu/kiem.cjs`, phải là 0 lỗi.
- **Lề 40 đơn vị ở mọi thời điểm**, kể cả lúc nhảy, vẫy tay, vung đồ. Chỉ được ra khỏi khung khi truyện cần.
- **Chỗ nối phải liền khối.** Cổ, tay cầm, dây không được thắt thành sợi mảnh khi xoay. Xoay cả thân dễ đẹp hơn xoay một khúc.
- **Đồ mảnh phải mảnh** (đũa, kim, gậy), nhưng mắt vẫn phải thấy ở ô 360 px: đặt mắt ở chỗ rộng nhất, hoặc phóng to vật.
- Vật đóng mở thì hình lúc mở phải thay hẳn hình lúc đóng, đừng để hai hình chồng nhau.
- Đám đông toàn mực trơn dính thành khối đen: cho áo màu khác nhau.
- Có phần nháy đỏ thì những thứ còn lại tránh màu đỏ son.
- Mực đứng cạnh vật: hai mắt của cả hai cùng thấy rõ, vật là vai chính, mực không che vật.
- **Chi tiết duyên một nhịp là thứ chủ dự án thích nhất**: gà con nở trong giỏ trứng, mực áp tai nghe nhạc nhà bên. Mỗi cảnh tìm một cái như thế, một thôi.

## 3. Đồ mới của main

`DO_CANH.chuHan('苹', { x, y, lon, mau })` trả về chuỗi SVG chữ Hán đúng nét của app, tâm ở (x, y). Có mọi chữ của nhóm 1 đến 13 và 好吗爱是火车大小天月日明光前中国水吃学上下不夜思静. Đừng dùng `<text>` cho chữ Hán. Chữ Việt, chữ số thì `<text>` với phông Be Vietnam Pro như bảng `a ă â`.

F vẽ hai món này trước, G cần cho 布 绒 革: `DO_THEM.caikeo` (kéo cầm tay, mở khép được), `DO_CANH.vaido` (mảnh vải đỏ, cắt được làm hai).

## 4. Quyết định cho từng chữ

Chữ nào không nhắc thì theo đúng kịch bản. "Có mắt" nghĩa là vật ấy là nhân vật.

**Chung cảnh (khai trong `CHUNG`):** 器 theo 机, 衬 theo 衫, 剧 theo 戏.

### F, nhóm 11
- 机: bốn máy cùng chạy, mỗi máy một việc: máy giặt quay lồng, máy tính sáng màn hình, máy in nhả giấy, máy xay sinh tố xoáy. Xếp gọn hai hàng, vẫn thoáng.
- 具: búa, cưa, kìm, tua vít, lần lượt mỗi món làm một nhịp việc của nó.
- 键: bàn phím cơ là vai chính. "Mực nét đứt" là con mực vẽ bằng đường viền đứt đoạn, không tô, ngồi sau gõ phím; phím lún xuống theo tay.
- 针: kim khâu to, đi lên đi xuống qua mảnh vải đỏ, để lại đường chỉ đều.
- 线: cuộn chỉ đỏ lăn, mực kéo sợi, luồn trúng lỗ kim (trượt một lần rồi mới trúng).
- 索: dây thừng bện, từ chùng võng tới căng thẳng, bật rung.
- 网: mực đứng trên mép cầu hoặc thuyền, kéo lưới đầy cá lên khỏi mặt nước. Dùng lại `conca` thu nhỏ hoặc hình cá đơn giản hơn.
- 胶: lọ keo nhỏ một giọt, mực dán tờ giấy đỏ lên tường, vuốt phẳng.
- 棒: gậy bóng chày, bóng bay tới, vụt một cú, bóng bay mất.
- 尺: mực dựng thước đo Mực em trai, em kiễng lên cho cao hơn.
- 剪: kéo cắt mảnh vải đỏ thành hai mảnh rơi ra.
- 轮: xe **không** màu đỏ (xanh hoặc vàng), mực chỉ vào bánh xe, bánh quay và nháy đỏ.
- 环: chiếc nhẫn to có mắt ở viên đá, mực đeo vào tay `coay`, một trái tim bật lên.
- 牌: biển hiệu cửa hàng có đèn bóng chạy viền, hình bát cơm hoặc hình mực, treo lên và lắc.
- 板: bảng thông báo mặt bần khung gỗ, treo lên rồi vài tờ giấy ghim vào. Nhìn là khác 牌.
- 球: bóng đá, mực sút vào lưới, lưới phồng.
- 鼓: trống quân đội (thân đỏ viền vàng, mặt trắng, dây chéo), dùi gõ, mặt trống rung.
- 琴: đàn ghita, mực gảy, nốt nhạc bay.
- 枪, 矛: **vui kiểu hoạt hình, không ai bị thương, không máu.** 枪: súng trường nổ "bụp", viên đạn bay chậm, con kia ngả người né sát sạt. 矛: mũi giáo chọc tới, con kia hóp người lõm bụng rồi bật nảy ra, mắt tròn.
- 盾: cùng hai con mực, cùng cây giáo, cùng bố cục với 矛, nhưng cái khiên có mắt đỡ lại, mũi giáo cong queo. Đặt cạnh nhau phải thấy ngay là một cặp.

### G, nhóm 12
Mỗi món là mực hoá thành, chiếm khung như 苹, và **cử động đúng cách món ấy được mặc**: áo vẫy hai ống tay, quần bước đi, váy xoay xoè, tất nhún nhảy, mũ nhấc lên chào.
- 衣: áo khoác hoặc áo phông tay dài. 服: cả bộ áo và quần có mắt, đứng thành bộ. 衫: sơ mi trắng cổ bẻ, hàng cúc, khác hẳn 衣.
- 鞋: dùng lại `giay`, thành một chiếc to nhịp mũi giày.
- 领: áo sơ mi to, mực đứng cạnh chỉnh cổ áo, cổ áo nháy đỏ.
- 饰: kim cương, nhẫn, vòng tay, bông tai, dây chuyền, xếp như trong tủ kính, lần lượt lấp lánh.
- 布: cuộn vải lăn ra, mực cắt một mảnh đỏ. 绒: cuộn nhung màu mận, mép xù mềm, mực cắt trải làm thảm rồi nằm lăn ra sung sướng. 革: tấm da nâu dáng da thú, mực thợ giày cắt, thành đôi giày da bóng. Ba cảnh phải khác nhau từ cái bóng.

### G, nhóm 13 phần đầu
- 书: sách mở, dòng chữ hiện. 册: sổ gáy lò xo hoặc bìa vải, dải đánh dấu trang thò ra. 典: dày cộp như viên gạch, có ngấn chữ cái bên mép, mở ra thì A, ă, 字, 文 bật lên.
- 页: sách đang mở, **một trang có mắt tự dựng dậy**, lật nửa vòng, góc có số trang, nháy đỏ rồi nằm xuống bên kia.
- 纸: khúc gỗ có mắt hoá thành tờ giấy trắng (dùng `hoa`), tờ giấy bay lượn nhẹ.
- 笔: bút tự viết một nét lượn rồi ngắm.
- 字: ba chữ 你 好 吗 có mắt nhảy múa, mỗi chữ một điệu. Thử hai cách rồi chọn cách đẹp: mắt đặt thẳng trên nét chữ to đậm, hoặc mỗi chữ là một thẻ giấy trắng có mắt. Gửi `main` xem trước khi làm 文, 词, 句.
- 文: trang sách đầy chữ nhỏ, chữ nhảy lung tung, mực gập sách cái phập, một chữ sót lại ngoài mép vội chui vào.
- 词: mực đẩy hai thẻ 苹 và 果 ghép khít vào nhau, thành 苹果, rồi biến thành **quả táo** (`tao`). Đúng nghĩa: hai chữ thành một từ.
- 句: ba con mực nhỏ giơ bảng 我, 爱, 你 xếp thành hàng, con thứ tư là dấu chấm câu `。` tí hon chạy vội tới cuối hàng, đứng nghiêm, cả câu sáng lên. Câu là đủ chữ và có dấu chấm.
- 诗: Mực sư phụ dưới khóm trúc, trăng tròn, ngâm thơ; cột chữ 床前明月光 rơi xuống từng chữ theo chiều dọc như lá trúc.
- 篇: tờ bài văn có mắt, bút viết tiêu đề giữa dòng rồi từng đoạn hiện ra, tờ giấy dài thêm theo chữ, chấm hết.

### H, nhóm 13 phần sau
- 课: chuông reo một tiếng, `cogiao` viết chữ 人 lên bảng đỏ từng nét, ba học trò cùng giơ bảng con có chữ 人, em cuối giơ ngược rồi xoay lại.
- 题: hai con mực, một con giơ tờ đề có mắt và dấu hỏi to, bong bóng "1 + 1 = ?"; con kia nghĩ, mắt đảo, bong bóng "!@#$%". Theo đúng ý chủ dự án.
- 图: bức tranh phong cảnh có khung và có mắt, chảy thành tấm bản đồ gấp nếp có đường đi nét đứt và dấu X.
- 信: lá thư có mắt tự gập nắp lại, mực thả vào hòm thư đỏ, hòm thư nuốt cái ực.
- 邮: con tem răng cưa có mắt nhảy lên phong bì, con dấu bưu điện đóng cộp, rồi Mực đưa thư (nhân vật mới `duathu`: mũ và túi đeo xanh lá) cầm phong bì chạy đi.
- 报: mực đọc tờ báo to, chỉ hở mắt trên mép báo, lật trang, mắt tròn vì tin lạ.
- 章: `vua` nhấc con dấu vàng to có mắt, đóng cộp lên tờ chiếu, để lại dấu đỏ vuông hình mực.
- 卡: tấm thẻ có mắt, quẹt qua máy, đèn xanh "tít". 票: tấm vé có răng cưa, nhét vào cổng soát vé ga tàu, hai cánh cổng mở, mực đi qua, sau lưng là đoàn tàu. Hai cảnh khác nhau từ dáng máy.
- 证: tờ bằng khen viền vàng, sao và dấu đỏ có ruy băng, cuộn mở ra, tự hào ưỡn lên.
- 名 và 姓 là một cặp. 名: một con mực, bong bóng "Mình tên là Tí!", dán bảng tên "Mực **Tí**" lên ngực, chữ Tí nháy đỏ. 姓: Mực bố, Mực mẹ, Mực em trai mỗi người một bảng tên "**Mực** Bố", "**Mực** Mẹ", "**Mực** Con", chữ Mực ở cả ba bảng cùng nháy đỏ.
- 号: hai nghĩa như 毛. Trước: ba con mực áo thi đấu số 7, 8, 9, số 8 bước lên, số trên áo nháy đỏ. Sau: chảy thành quyển lịch xé có mắt, tờ 6, 7 bay đi, dừng ở 8.
- 码: băng chuyền chở từng con mực nhỏ đeo thẻ mã vạch và số khác nhau đi qua máy quét, tia sáng quét, "tít".
- 歌: mực cầm micro hát, nốt nhạc bay, ngân dài một hơi rướn cả người.
- 戏: sân khấu mở sẵn (`sankhau`), mực mặc áo choàng diễn lố: tay ôm ngực, đổi mặt nạ cười sang mặt nạ mếu, ngã lăn, khán giả thấp phía trước vỗ tay. Khác 幕 là cảnh kéo màn.
- 影: mực đi trước ngọn đèn, cái bóng sau lưng to dần rồi tự giơ tay hù, mực giật bắn. Bóng là mảng tối trơn hai mắt.

## 5. Nhịp làm

Mẻ đầu 5 đến 6 chữ, có cả chữ dễ lẫn chữ khó, chụp, sửa một vòng, nhắn `main` đường dẫn ảnh rồi làm tiếp không chờ. Kịch bản khó là chỗ để dành công: thà một ý hay thật gọn còn hơn ba ý chen nhau. Thư mục tạm: `/tmp/claude-1000/s/063817514659/scratchpad/<F, G hoặc H>/`.

Báo cáo cuối như mục 7 của `giao-viec-3.md`, thêm dòng kết quả của `kiem.cjs`.
