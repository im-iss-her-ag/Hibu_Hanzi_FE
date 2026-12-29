# Giao việc 19: Phần 42 và 43 (59 chữ)

Nối tiếp [giao-viec-18.md](giao-viec-18.md). **Mục "Cách làm" và "Luật riêng của chữ trừu tượng" của đề bài 18 vẫn giữ nguyên.** Kịch bản nguyên văn của chủ dự án: `../muc-dien/nhom-chu.md`, mục `## 42.` và `## 43.` (đọc cả "Ý chung").

| Mẻ | Chữ | Tệp được sửa |
|---|---|---|
| 1 | 些 总 均 余 增 积 繁 丰 充 尽 | `nhom/tt-42.js` |
| 2 | 份 部 段 层 级 度 克 套 值 价 费 | `nhom/tt-42b.js` |
| 3 | 格 列 区 域 限 距 占 估 博 扩 展 整 | `nhom/tt-42c.js` |
| 4 | 要 愿 希 求 许 让 使 令 能 | `nhom/tt-43.js` |
| 5 | 努 奋 劲 忍 耐 决 豫 虑 敏 | `nhom/tt-43b.js` |
| 6 | 智 仔 详 究 研 析 检 验 | `nhom/tt-43c.js` |

**Xong mỗi mẻ thì báo cáo rồi dừng.** Main duyệt xong mới làm mẻ sau. Sáu tệp đã tạo sẵn và đã được nạp; không sửa tệp nào khác. Hàm nhỏ ở đầu chép từ `nhom/tt-41b.js`.

## Bài học từ phần 40 và 41 (soi từng cái trước khi báo xong)

1. `so(x, y, s, co)`: y là **tâm dọc** của chữ số. Truyền đúng tâm khung, không cộng thêm. Số và mũi tên trong cùng một bảng phải cách nhau rõ.
2. Nhân vật chính có khoảng trống quanh mình. Tối đa ba nhân vật phụ, thân đen không đè thân đen.
3. Tua mọc liền từ vai, cong thoải (k 0,5 đến 0,8). Tự vẽ bằng `tua` thì gọi `anTay` suốt khoảng đó, không thì thành bốn tay.
4. Đồ cầm tay, gói hàng, bút, hơi khói **không che mắt, không che miệng**.
5. Đồ có cán: cán thẳng từ tua tới giữa món đồ.
6. Miệng, mũ, kính vẽ thêm trên con vật phải nằm đúng trên mặt nó: soi ảnh gần, `mieng` mặc định chỉ đúng với mực.
7. Ai thò ra từ cửa, bàn, hố thì phần thân dưới phải bị che hẳn, không lơ lửng, không lòi chân.
8. Cung `A` trong SVG: hai đầu mút nằm đúng trên elip.
9. Hướng và thứ tự theo nghĩa. Hình phụ mang nghĩa phải to; hình không mang nghĩa thì bỏ.
10. Kịch bản viết "tay, ngón tay, nắm tay" thì vẽ chót tua trơn.

## Mẻ 1: `nhom/tt-42.js`

**些 một vài.** Rổ kẹo to đầy ụ (kẹo nhiều màu, mẫu `keo`) chiếm nửa trái, mực bên phải. 0,5 đến 1,4 mực ngắm, tua thò vào rổ. 1,8 **rút ra một nhúm bốn viên** nằm trên chót tua cuộn thành cái muỗng, đưa ra giữa khoảng trống. 2,2 đến 4 nhúm nháy đỏ ba nhịp, vòng nét đứt đỏ ôm quanh bốn viên; rổ mờ nhẹ xuống. 4,6 đến hết mực bỏ một viên vào miệng, còn ba viên, cười. Rổ vẫn gần như đầy để thấy chỉ lấy "một ít". D 8.

**总 tổng cộng.** Ba con heo đất (`heodat`, `nhom/dt-mua.js`) hồng, xanh, vàng đứng hàng trên, trên đầu mỗi con một số: 2, 3, 4. 0,6 / 1,3 / 2 từng con nghiêng, xu vàng đổ xuống đúng số ấy vào **một đống chung** ở giữa dưới. 2,9 vạch ngang đỏ kéo dưới ba số, dấu `=`, 3,2 **số 9 to bật ra** cạnh đống xu, nháy đỏ. 4,6 đến hết đống xu mở mắt, ba con heo cúi nhìn. Đếm được đúng 9 đồng. D 8.

**均 đều.** Ba cốc trong to (`coclon`) có mắt, nối nhau bằng ống ở đáy. Nước xanh: cao, thấp, vừa. 0,5 đến 1,4 cốc thấp buồn, cốc cao vênh. 1,6 van ở ống mở, nước chảy qua lại, mặt nước dao động rồi **3,6 cả ba bằng nhau tăm tắp**; đường nét đứt đỏ kẻ ngang qua ba mặt nước, nháy. 4,6 đến hết ba cốc cùng cười, sóng sánh cùng nhịp. Tổng lượng nước không đổi. D 8.

**余 thừa.** Bàn nhìn ngang, ba con mực áo ba màu ngồi sau bàn, bảy viên kẹo to thành hàng giữa bàn. 0,6 đến 2,8 chia theo lượt: ba viên về ba đĩa, lại ba viên nữa. 3 **còn đúng một viên ở giữa**, nháy đỏ, kẹo ngơ ngác nhìn quanh. 3,4 đến 5 ba con cùng nhìn nó, rồi nhìn nhau. 5,4 đến hết ba chót tua cùng rón rén nhích tới, khựng. D 8,4.

**增 thêm.** Tối giản: một chồng xu ba đồng có mắt ở đồng trên cùng, giữa khung. Xu rơi từ trên xuống "keng": 0,8 / 1,5 / 2,1 / 2,6 / 3 / 3,4, mỗi lần chồng nhún, **đồng mới nháy sáng**. Bên phải mũi tên đỏ dài dần theo chiều cao chồng. Mỗi lần rơi có dấu `+` đỏ nhỏ bật ra cạnh chồng. 4,2 đến hết chồng cao 65% khung lắc lư, hí hửng. Khác 积: đây là **từng đồng thêm vào**. D 7,8.

**积 tích lũy.** Sườn tuyết thoai thoải, khung chạy theo. 0,5 mực vo nắm tuyết bằng quả cam. 1 đến 5 mực đẩy lăn, quả cầu **to đều không ngừng**, xoay đúng quãng đường, để lại vệt rãnh rộng dần. 5 cầu to hơn mực gấp rưỡi. 5,4 đến hết mực dừng lau mồ hôi, tựa vào; cầu mở mắt nhìn xuống. Vẽ kèm bóng nét đứt đỏ của nắm tuyết ban đầu cạnh quả cầu để so. D 8,4.

**繁 nhiều, sinh sôi.** Hai con thỏ (`contho`) ở giữa, mực đứng sau. 0,8 "bụp" thành 4, 2 thành 8, 3 thành 16, 3,8 kín khung, xếp chồng lớp gần to xa nhỏ. Mỗi lần bụp chỉ một cụm khói. 4,4 **chỉ còn thấy hai mắt mực chớp** giữa biển tai thỏ. 5,5 đến hết sóng tai vẫy từ trái qua phải, một con ngồi lên đầu mực. Thỏ là bản vẽ đơn giản dùng lại, giữ nhịp dưới 17 ms. D 8.

**丰 dồi dào.** Xe kéo gỗ (`nhom/dt-xe.js`, mẫu xe đẩy hoặc xe bò) chất **đầy có ngọn**: bí ngô, ngô, cà rốt, bó lúa, bắp cải, táo. Mực nông dân (`nongdan`) đứng cạnh. 0,4 đến 2,6 từng thứ rơi thêm vào đúng chỗ, đống cao dần, bánh xe lún. 3 đống tràn, hai ba quả lăn xuống đất. 3,4 đến 5 mực ôm quả bí tung lên, mắt cười. 5,4 đến hết thêm một quả rơi trúng nón. Nền chỉ một dải ruộng vàng. D 8.

**充 đầy.** `cucpin` to 60% khung, có mắt, vỏ trong suốt thấy năm vạch. 0,4 đến 1,4 còn một vạch đỏ, lờ đờ, người xẹp. 1,6 mực cắm phích vào "tách". 2 đến 4,4 **từng vạch xanh đầy lên**, mắt mở dần, người căng dần. 4,6 đầy năm vạch, tia sét vàng loé, số `100%`. 5 đến hết pin bật nhảy, gồng, mực giật mình lùi. D 8.

**尽 hết, cạn.** Tuýp kem đánh răng to có mắt, mực giữ đuôi tuýp, bàn chải nằm chờ dưới miệng tuýp. 0,5 đến 2,6 cuộn đuôi từ dưới lên, tuýp dẹt dần, kem không ra. 2,8 đến 4 mực vặn, ngồi đè lên, mặt đỏ. 4,3 **đúng một giọt cuối "póc"** rơi xuống bàn chải. 4,8 mực lắc: không còn gì, tuýp xẹp lép, lật ngược miệng tuýp rỗng tối. 5,6 đến hết tuýp thở hắt ra một cụm khói bé. D 8,2.

## Mẻ 2: `nhom/tt-42b.js`

**份 phần.** Bàn dài, bốn hộp cơm **giống hệt nhau** (cơm, trứng, rau) xếp hàng có khe đều. Bốn mực áo bốn màu phía sau, mỗi con đứng thẳng hộp của mình. 0,5 đến 1,2 hộp trượt vào. 1,4 / 2,2 / 3 / 3,8 mỗi con kéo **đúng một hộp** về phía mình, hộp ấy nháy đỏ, viền đổi sang màu áo. 4,8 đến hết cả bốn cùng mở nắp ăn. Nhân vật cao từ 30%. D 8.

**部 bộ phận.** Xe đạp to (tách phần được: `nhom/dt-xay.js` dòng 431) có mắt ở giỏ, chiếm 70% khung. 0,8 đến 1,8 **tách nổi**: hai bánh, yên, tay lái, bàn đạp trôi ra quanh khung xe, nét đứt mảnh nối về chỗ cũ. 2,2 / 2,8 / 3,4 / 4 / 4,6 từng bộ phận phóng to nhẹ, nháy đỏ. 5,4 **ráp lại "tách tách"** từ trong ra ngoài. 6,2 đến hết chuông reo, bánh quay. D 8.

**段 khúc.** Cây mía tím dài gần hết bề ngang, có đốt, có mắt ở đốt giữa. Dao to (`dao`) từ trên. 1 / 1,9 / 2,8 chặt "cộp", mỗi nhát một vết sáng, khúc nảy rời. 3,4 **bốn khúc tách rời, khe hở đều**, mỗi khúc có mắt riêng ngơ ngác. 3,8 đến 5 bốn khúc lần lượt nháy đỏ. 5,4 đến hết mực cầm một khúc gặm. Mắt không nằm trên đường dao. D 7,8.

**层 lớp.** Đĩa bánh giữa khung, nhìn ngang, bánh cắt đứng thấy lớp. Từng lớp rơi xuống: bánh 0,6, kem 1,2, dâu 1,8, bánh 2,4, kem 3, dâu 3,6; mỗi lớp đáp thì nhún và **nháy đỏ viền**. 4,2 đến 5,6 vạch đỏ nhỏ bên phải đếm từng lớp từ dưới lên 1 tới 6. 5,8 đến hết quả dâu to có mắt đáp lên đỉnh, mực thò lên từ sau bàn liếm mép. Lớp dày, màu khác hẳn nhau. D 8.

**级 cấp.** Bốn bậc lên dần từ trái sang phải, mỗi bậc một màu đai: trắng, vàng, xanh, đen. Mực áo võ trắng (mẫu `supu`). 0,5 đứng bậc một đai trắng. 1,4 / 2,8 / 4,2 tung chân đá một cái, **nhảy lên bậc, đai xoay một vòng đổi màu**, bậc ấy sáng. 5 đến hết trên bậc đen, đứng tấn, tia vàng. Đai to, thấy rõ nút thắt. D 8,2.

**度 độ.** Tối giản: thước đo góc bán nguyệt to có mắt, chiếm 75% bề ngang. Kim đen quay từ 0. 0,8 đến 2 tới 90, **cung tròn đỏ mở theo kim**, số `90°` to. 2,8 đến 4 tới 180, số `180°`. 4,6 đến hết kim thả về 45, số chạy theo, mực nhỏ ngồi trên kim trượt xuống. Số nằm giữa lòng cung, không bị kim cắt. D 8.

**克 gam.** Cân tiểu li có mắt, màn hình số to. Mực đeo kính, nín thở, má phồng. Chót tua kẹp nhíp gắp từng hạt vàng: đặt 1 / 2 / 3 / 4, số nhảy `0,2` `0,5` `0,8`, 4 **`1 g`**, màn hình nháy đỏ, tia sáng. 4,8 đến hết mực thở phào, hơi thổi bay một hạt, số tụt về `0,8`, mắt trợn. Cân và số chiếm nửa khung. D 8,2.

**套 bộ.** Mực đứng giữa. Bốn món **cùng hoạ tiết** sọc xanh chấm vàng: mũ, áo, quần, giày treo lơ lửng bốn góc, có mắt. 0,8 / 1,6 / 2,4 / 3,2 từng món bay tới mặc vào "phập". 3,6 mực xoay một vòng, **cả bộ nháy sáng cùng lúc**, khung nét đứt đỏ ôm trọn cả người. 4,8 đến hết tạo dáng. Giày xỏ vào hai cụm tua dưới. D 8.

**值 giá trị.** Bình gốm cổ (`binhgom`, sạch: `binhgomsach`) to trên bệ, mực đeo kính chuyên gia bên phải, bảng số tiền bên trái. 0,5 đến 1,6 bình lấm bụi, bảng `10`. 1,8 đến 3 lau từng vệt, hoa văn hiện dần. 3,2 soi kính lúp, mắt trong kính to đùng. 3,8 **số tăng vọt** `10` → `1000` → `100000`, bảng giãn ra, nháy đỏ, xu bắn. 5 đến hết mực run run, bình vênh mặt. D 8,4.

**价 giá.** Quầy thu ngân, băng chuyền chạy đều từ phải sang trái, máy quét đỏ ở giữa. Bốn món to: táo, sữa, bánh mì, dưa hấu, mỗi món một **nhãn giá có mắt**, trống. Qua tia đỏ "bíp" ở 1 / 2,2 / 3,4 / 4,6 nhãn **bật sáng hiện số**: `5` `12` `8` `30`. Mực thu ngân đứng sau, mắt theo từng món. 5,4 đến hết bốn nhãn cùng nhìn khách. Khác 值 (định giá) và 费 (phải nộp). D 8.

**费 phí.** Trạm thu phí: chòi nhỏ có khe xu, thanh chắn sọc đỏ trắng có mắt, xe mực (`xemui`) từ trái. 0,5 đến 1,4 xe tới, phanh, thanh chắn lắc đầu. 1,8 tua chìa đồng xu to, 2,4 **xu bay vào khe "keng"**, đèn đỏ thành xanh. 2,8 thanh chắn nâng. 3,4 đến 4,6 xe đi qua. 5 đến hết túi tiền của mực xẹp đi một chút, xe sau đã tới, thanh chắn sập xuống. D 8,2.

## Mẻ 3: `nhom/tt-42c.js`

**格 ô.** Sân gạch nhìn chếch, bảy ô lò cò kẻ phấn trắng nối nhau lên phía xa. Mực nhảy một chân từ dưới lên: mỗi 0,6 giây một ô từ giây 0,8, **ô vừa đáp sáng vàng viền đỏ**, tắt chậm. 4,6 xoay người ở ô cuối, nhảy ngược về. 6,6 đến hết đứng ở ô đầu, cả lưới ô nháy một lần. Ô to, vuông vức, mực cao 30%. D 8,4.

**列 dãy.** Mười hai quân domino trắng to dựng thành dãy thẳng từ trái sang phải, quân đầu có mắt. 0,4 đến 2 mực đặt ba quân cuối vào hàng, chỉnh cho thẳng. 2,4 đến 4 **ánh sáng đỏ lướt dọc cả dãy**, quân nào cũng nhún khi ánh sáng qua; đường nét đứt thẳng tắp dưới chân. 5 đến hết mực lỡ chạm quân cuối, cả dãy đổ lần lượt ngược về. D 8,4.

**区 khu.** Bản đồ sở thú nhìn từ trên, chiếm 85% khung, ba mảng màu lớn khít nhau: cam (khỉ), xanh nước (cá), xanh lá (chim), mỗi khu con vật to (`conkhi` `conca` `conchim`). 0,6 đến 1,6 đường ranh trắng vẽ ra, chia tấm giấy trơn thành ba. 2 / 3,2 / 4,4 **từng khu nhô lên, sáng, hai khu kia tối đi**. 5,4 đến hết mực nhỏ đi từ khu này sang khu kia, khu nào sáng khu ấy. D 8,2.

**域 vùng (của mình).** Bãi cỏ nhìn chếch. Con chó (`cho`) đi một vòng 0,4 đến 2,8, **đường nét đứt đỏ vẽ theo** thành vòng khép kín; trong vòng cỏ đậm hơn. 3 chó ngồi giữa vùng, oai vệ. 3,6 mực từ phải rón rén, 4,2 chót tua chân vừa chạm qua vạch, **vạch nháy đỏ, chó gầm**, sóng âm. 4,6 mực bật ngược ra. 5,4 đến hết mực đi men ngoài vạch, chó nhìn theo sát. D 8,4.

**限 giới hạn.** Thang máy kính (`DO_CANH.thangMay`, `nhom/dt-dong.js`). Bảng trên cửa: hình người và `5`. 0,4 đến 1,4 năm con mực nhỏ đứng đều bên trong, đèn xanh. 1,8 con thứ sáu (áo cam) bước vào, 2,2 **đèn đỏ nháy, sóng tít tít, bảng hiện `6/5`**, cabin lún. 2,6 đến 3,8 cả năm con quay nhìn. 4,2 nó lùi ra, đèn xanh. 5 đến hết cửa khép, nó đứng ngoài xịu. Khác 挤: ở đây còn chỗ, chỉ là **quá số**. D 8,4.

**距 khoảng cách.** Tối giản. Hai mực áo cam và lam đứng yên hai đầu khung, nền trống. 0,8 đến 2 thước dây (`nhom/22b.js` dòng 220) kéo từ con trái tới con phải ngang tầm bụng, **đoạn ở giữa nháy đỏ**, hai vạch chặn hai đầu, số `5 m` to ở giữa phía trên. 3,2 một con bước lại gần, thước ngắn lại, `3 m`. 4,6 bước nữa, `1 m`. 5,8 đến hết lùi ra lại `5 m`. D 8.

**占 chiếm.** Ghế dài công viên (`ghedai`) to ngang khung. 0,5 đến 1,6 mực ngồi xuống rồi **nằm dài ra, tua giăng kín từ tay vịn này tới tay vịn kia**. 2,4 bạn áo vàng tới, nhìn trái, nhìn phải: không còn khe nào. 3,4 vùng ghế bị chiếm nháy viền đỏ. 4 bạn thử ngồi ghé mép, bị một tua lùa ra. 5,2 đến hết bạn ngồi bệt xuống đất, mực ngáy. Mặt mực hướng ra người xem. D 8,2.

**估 ước lượng.** Lọ thuỷ tinh to đầy kẹo, có mắt, bên trái; mực bên phải. 0,5 đến 2,6 mực **nheo một mắt, dựng chót tua lên ngắm**, đường ngắm nét đứt từ mắt qua chót tua tới lọ, đầu nghiêng qua lại. 2,8 bong bóng nghĩ hiện `80?` `120?` đổi qua lại. 3,8 **giơ bảng `≈ 100`**, nháy đỏ dấu ≈. 5 đến hết một viên rơi khỏi lọ, mực giả vờ không thấy. D 8.

**博 rộng (tiến sĩ).** Mực đội mũ vuông tiến sĩ (mẫu mũ ở 毕, `nhom/tt-41.js`), áo choàng, giữa khung. 0,6 đến 1,4 mở quyển sách to, sáng vàng hắt lên mặt. 1,8 đến 5 **kệ sách phía sau mọc rộng mãi ra hai bên**, khung lùi dần, kệ đầy gáy sách màu lấp hết khung mà hai mép vẫn còn kéo tiếp. 5,4 đến hết mực lật trang, vài quyển bay vòng quanh. Mực không nhỏ dưới 28%. D 8,2.

**扩 mở rộng.** Phòng nhìn thẳng như một khung vuông dày 35% khung, mực và bốn đồ đạc chen chúc, tường ép má mực. 0,5 đến 1,6 chật, ngọ nguậy. 2 mực gồng, bốn tua chống bốn phía, 2,4 đến 3,6 **đẩy bốn bức tường ra** tới 85% khung, bốn mũi tên đỏ chỉ ra ngoài. 4,2 đồ đạc giãn ra có chỗ. 5 đến hết mực xoay một vòng thoải mái. Khung cũ còn lại bằng nét đứt mảnh. D 8.

**展 xoè ra.** Con công (vẽ mới: thân lam, mào, mỏ vàng) đứng giữa, đuôi cụp thon phía sau. 0,5 đến 1,4 nó liếc mực nhỏ ở góc đang ngáp. 1,8 rùng mình, 2 đến 3,2 **đuôi xoè thành quạt kín khung**, các lông mở lần lượt từ giữa ra, mỗi lông một mắt chấm lam vàng. 3,4 đến 5 quạt rung lấp lánh, mắt lông lần lượt chớp. 5,4 đến hết mực há miệng, hai mắt sao. D 8.

**整 nguyên vẹn.** Bàn ngang. Ba mực áo ba màu bên trái mỗi con cầm **một miếng bánh** tam giác; mực bên phải ôm **cả cái bánh tròn to chưa cắt**, bánh có mắt. 0,5 đến 2 ba con khoe miếng. 2,4 mực nhấc cái bánh lên, vòng tròn đỏ khép kín chạy quanh viền bánh, nháy. 3,8 ba con nhìn miếng của mình rồi nhìn cái bánh. 5 đến hết mực há miệng thật to, bánh hoảng. D 8.

## Mẻ 4: `nhom/tt-43.js`

**要 muốn.** Tủ kính cửa hàng bên phải, trong có robot đồ chơi to (`DO_CANH.roBot`, `nhom/dt-xay.js`). Mực con (`mucbe` phóng to) bên trái, má **dán bẹp vào kính**. 0,5 đến 1,8 mắt sao, hơi thở mờ kính. 2 tua chỉ thẳng robot. 2,8 đến 4,6 **giậm chân, chìa hai tua ra đòi**, nước mắt bắn, vạch đỏ từ con bé tới robot. 5 đến hết nằm lăn ra đất ăn vạ, một mắt hé nhìn. D 8,2.

**愿 điều ước.** Bánh sinh nhật có nến (`banhnen`) trên bàn, phòng tối dịu, ánh nến. Mực đội mũ chóp. 0,5 đến 1,4 nhìn bánh. 1,6 **chắp hai chót tua, nhắm mắt**, 2 đến 4,4 bong bóng nghĩ to: mực cưỡi cá heo dưới cầu vồng, trái tim. 4,8 mở mắt, thổi phù, nến tắt, khói. 5,4 đến hết sao rơi vàng từ khói. Chót tua chạm nhau trước ngực, dưới miệng. D 8,2.

**希 hy vọng.** Hang tối gần đen, mực ngồi gục bên trái, chỉ thấy viền và mắt. 0,4 đến 1,6 mắt cụp. 1,8 **đốm sáng vàng nhỏ hiện ở cuối hang** bên phải, 2,2 mực ngẩng lên, mắt sáng, có đốm phản chiếu. 3 đứng dậy. 3,6 đến 6 đi tới, đốm sáng to dần, vách hang hiện rõ, màu ấm dần. 6,4 đến hết đứng ở cửa hang, nắng tràn, hoa đầu tiên. Mực phải có viền sáng để tách khỏi nền tối. D 8,8.

**求 cầu xin.** Bạn áo cam bên phải cầm miếng bánh to. Mực bên trái. 0,5 đến 1,2 mực nhìn bánh. 1,4 **thụp xuống, chắp hai chót tua, mắt long lanh to gấp rưỡi**, lắc lắc. 2,4 đến 4,4 xích lại gần từng chút, nước mắt rưng, bạn quay mặt đi rồi hé nhìn. 4,8 bạn thở dài, bẻ một nửa đưa. 5,6 đến hết mực ôm nửa bánh, trái tim. D 8,2.

**许 cho phép.** Mẹ (`me`) đứng giữa, mực con bên trái, cánh cổng gỗ đóng bên phải, ngoài cổng nắng và quả bóng. 0,5 đến 1,6 con chỉ ra cổng, ngước hỏi, bong bóng có quả bóng. 2 đến 2,8 mẹ nghĩ. 3 **mẹ gật, dấu tích xanh to bật ra**, 3,4 cổng mở. 4 đến 5,6 con chạy vụt ra. 6 đến hết con đá bóng ngoài nắng, mẹ vẫy. Tích xanh giữ tới lúc con qua cổng. D 8,4.

**让 nhường.** Trong xe buýt, một ghế to, mực ngồi, cửa sổ phía sau có cảnh trôi. 0,6 đến 1,8 bà (`ba`) chống gậy bước vào từ phải, xe xóc, bà lảo đảo. 2,2 mực thấy, 2,4 **đứng dậy, nép sang trái, chìa tua mời**, mũi tên cong đỏ chỉ vào ghế trống. 3,4 đến 4,4 bà ngồi xuống. 4,8 đến hết bà xoa đầu mực, mực đứng bám tay vịn, má hồng. D 8,2.

**使 khiến.** Từ trái sang phải: mực với lọ tiêu, voi (`convoi`), nhà rơm (`nhatranh`). 0,6 đến 1,4 rắc tiêu, hạt đen bay vào vòi. 1,6 mũi tên đỏ một. 1,8 đến 2,8 voi nín, vòi co, mắt ứa. 3 **hắt xì**, luồng gió, mũi tên đỏ hai. 3,2 đến 4,2 nhà rơm bay tung, lộ con lợn đang tắm bồn. 4,6 đến hết ba thứ và hai mũi tên cùng hiện rõ, mực giấu lọ tiêu ra sau. Voi to 45%. D 8,4.

**令 ra lệnh.** Mực tướng (`linh` thêm áo choàng đỏ, mũ có ngù) đứng trên bục bên phải, năm lính (`linh`) thành hàng, mặt hướng người xem. 0,5 đến 1,2 nghiêm. 1,4 tướng chỉ tua sang trái, 1,55 **cả hàng quay phắt sang trái cùng một khung hình**, bụi chân đều. 2,8 chỉ sang phải, quay phải. 4 chỉ lên, cùng nhảy. 5,2 đến hết một lính quay nhầm, tướng lườm, sửa ngay. D 8.

**能 có thể.** Thanh kiếm to (`kiemthep`) cắm trong tảng đá giữa khung, có mắt ở chuôi. 0,5 đến 1,6 con áo cam kéo, đỏ mặt, trượt ngã. 1,9 đến 3 con áo lam kéo, dấu X nhỏ. 3,4 mực bé nhất bước tới, 4 **nhấc nhẹ một cái là rút ra**, sáng vàng, dấu tích xanh to. 4,8 đến hết giơ kiếm, hai con kia há miệng. Mỗi lúc chỉ một con cạnh đá, hai con kia đứng lùi. D 8,4.

## Mẻ 5: `nhom/tt-43b.js`

**努 gắng sức.** Sợi dây thừng treo giữa, chuông vàng trên đỉnh. 0,5 đến 1,6 mực leo tới một phần ba, tuột "vèo" xuống. 2 đến 3,2 leo tới hai phần ba, tuột, phồng tua. 3,6 nghiến răng, 3,8 đến 5,6 leo lần ba chậm mà chắc, mồ hôi, 5,8 **chót tua chạm chuông "boong"**, sóng vàng. 6,2 đến hết đu đưa cười. Vạch nét đứt đỏ đánh dấu độ cao từng lần, lần sau cao hơn. Mực to 30%. D 8,8.

**奋 hăng hái.** Mực giữa khung to 55%, nền trống. 0,5 đến 1,2 ủ rũ. 1,4 **buộc băng đỏ lên trán**, thắt "phựt", đuôi băng bay. 2,2 / 2,5 vỗ ngực hai cái. 2,9 giơ một tua lên cao, **lửa bùng sau lưng**, nền ấm. 3,2 đến 5,6 lửa cháy, mắt rực, băng phần phật, nhún nhịp khoẻ. 6 đến hết hai tua giơ lên. Lửa là mảng cam vàng lớn, không che người. D 7,8.

**劲 sức lực.** Lọ dưa to nắp đỏ có mắt, mực ôm lọ. 0,5 đến 1,4 vặn nhẹ, nắp trơ. 1,6 đến 3,6 **gồng hết sức: người đỏ dần từ dưới lên, run, hơi phụt hai bên**, nắp nhích từng nấc. 3,8 "póc" nắp bay lên. 4,4 nắp rơi úp lên đầu mực. 5 đến hết người trở lại đen, mực thở, ăn quả dưa. Mặt mực luôn thấy ở trên hoặc bên cạnh lọ. D 8.

**忍 nhịn.** Mực lính gác (`linhgac`) mũ lông cao đứng nghiêm, to 65%. 0,8 đến 2 muỗi vo ve quanh, đường bay nét đứt. 2,2 **đậu lên giữa mặt, chích**, chỗ chích sưng đỏ to dần. 2,6 đến 5,2 mực **không nhúc nhích**: chỉ mắt run, nước mắt trào, mồ hôi, chót tua dưới co quắp. 5,6 muỗi no bay đi. 6,2 đến hết vẫn đứng nghiêm, một giọt nước mắt cuối. D 8.

**耐 nhẫn nại.** Mực ngồi câu trên cầu gỗ bên trái, mặt hồ, phao đỏ bên phải. Mực và cần câu **giữ đúng một dáng** suốt. 0,5 mặt trời, 1,6 lặn, 2,2 trăng, 3,2 tuyết rơi, tuyết đọng thành mũ trên đầu, 4,4 nắng lại, chim đậu trên đầu. 5,4 **phao giật**, 5,8 đến 6,6 kéo lên cá to hơn mực. 7 đến hết ôm cá. D 9.

**决 quyết định.** Ngã ba nhìn từ sau hơi chếch: đường chia hai nhánh, cột biển hai mũi tên. Mực đứng ở chỗ chia, quay mặt về người xem. 0,5 đến 2,4 nhìn trái, nhìn phải, hai lần. 2,8 nhắm mắt, 3,1 **đập hai chót tua "bốp", mũi tên phải sáng đỏ**, mắt mở quả quyết. 3,5 đến 5,5 bước hẳn sang nhánh phải, chân mạnh, dấu chân đỏ. 6 đến hết đã ở xa trên nhánh phải, không ngoái lại, nhánh trái mờ đi. Viết hàm ngã ba dùng chung với 豫. D 8,2.

**豫 do dự.** **Đúng ngã ba, đúng khung của 决.** 0,6 bước trái một bước, 1,4 lùi. 2 bước phải, 2,8 lùi. 3,4 trái, 3,9 lùi, 4,3 phải, 4,8 lùi, nhịp nhanh dần, mồ hôi, hai mũi tên thay nhau nháy, dấu chân rối quanh một chỗ. 5,6 **ngồi thụp giữa ngã ba**, hai mắt nhìn hai phía. 6,4 đến hết ốc sên (`ocsen`) bò ngang qua, chọn luôn một đường. D 8,6.

**虑 lo nghĩ.** Đêm, mực nằm trên giường (`giuong`) nhìn ngang, mắt trợn. Bong bóng nghĩ **chồng dần lên đầu**: 0,8 hoá đơn dài, 1,8 bài thi điểm thấp, 2,8 mái nhà dột nhỏ nước; mỗi cái hiện thì cả đống lún xuống ép mực. 3,8 đến 5,4 mực trở mình, kéo chăn, bong bóng vẫn bám theo. 5,8 đến hết quầng mắt, đồng hồ `3:00`, một bong bóng bé nữa "póc". Hình trong bong bóng to, đậm. D 8,4.

**敏 nhanh nhạy.** Mực đứng giữa quay mặt về người xem, nhâm nhi cốc trà. 0,5 đến 1,6 thong thả. 1,7 bóng (`quabong`) từ xa phía sau bên trái lao tới, to dần. 1,9 **hai vây đầu vểnh lên**, vạch cảm nhận nhỏ. 2,2 **tua vung ra sau bắt gọn, mắt không hề nhìn**, bóng khựng trợn mắt. 2,4 đến 3,8 vẫn uống trà. 4,2 / 4,8 hai vật nữa bay tới, bắt bằng tua kia rồi bằng tua chân. 5,6 đến hết nháy mắt. D 8.

## Mẻ 6: `nhom/tt-43c.js`

**智 trí khôn.** Bình thuỷ tinh cổ hẹp to giữa khung, nước ở đáy; mực bên phải, đống sỏi bên trái dưới. 0,5 đến 1,4 thò tua không tới nước. 1,8 nghĩ, bóng đèn "ting" (`bongden`). 2,4 đến 5 **thả từng viên sỏi, nước dâng từng nấc**, mỗi viên một vạch đỏ đánh dấu mực nước. 5,2 nước tới miệng bình. 5,6 đến hết cắm ống hút uống, bình nhìn mực thán phục. Bảy viên, viên nào vào thấy viên ấy nằm ở đáy. D 8,6.

**仔 tỉ mỉ.** Bông hoa bằng cườm nhìn từ trên, to nửa khung, **thiếu tám hạt**, chỗ trống viền mờ. Mực đeo kính tròn dày ở dưới, chót tua kẹp nhíp. 0,6 đến 4,6 đặt từng hạt "tách", mỗi hạt dừng ngắm nửa nhịp, mắt nheo, nín thở, hạt vừa đặt loé nhẹ. Một hạt đặt lệch chút xíu, 3 nhấc lên chỉnh lại cho khít. 5 bông hoa đủ, sáng quanh vòng. 5,8 đến hết mực sợ thở mạnh, che miệng. Nhíp không che chỗ đang đặt. D 8,4.

**详 tường tận.** Kính lúp to (`DO_CANH`, `nhom/chung.js`) đứng giữa, nền bản đồ (`bando`). 0,5 tua đưa kính lên. Trong lòng kính (tròn, đường kính 62% khung) **phóng ba nấc**: 1,2 thành phố, 2,6 ngôi nhà, 4 ổ khoá trên cửa có vết xước. Mỗi nấc cảnh cũ lao tới mờ vào cảnh mới, vòng kính nháy đỏ, chấm đỏ chỉ chỗ sắp phóng. 5,2 đến hết trong lỗ khoá có một con mắt chớp nhìn ra, mực giật mình. D 8.

**究 tìm tới cùng.** Mực thám tử (mũ, áo khoác, kính lúp) đi theo dấu chân mèo, khung chạy theo. 0,5 đến 2 trên đường, 2 đến 3,6 qua sân cỏ, 3,6 đến 5 qua hành lang; **dấu chân nối liền một mạch**, dấu nào soi tới thì sáng đỏ. 5,2 hộp giấy cuối đường, dấu chân dừng ở đó. 5,6 mở nắp, 5,9 **mèo con (`conmeo` nhỏ) thò lên**. 6,4 đến hết mèo liếm kính lúp. D 8,6.

**研 nghiên cứu.** Bàn thí nghiệm, mực đeo kính bảo hộ, áo trắng. Cốc tam giác to nước vàng ở giữa. 0,5 đến 1,4 cầm ống nghiệm xanh. 1,8 đến 3 rót, **vàng chuyển dần thành lục**, cuộn xoáy, sủi bọt. 3,4 mắt sáng, ghi vào sổ ba dòng và dấu tích. 4,6 rót thêm giọt đỏ, đổi tím, 5 "bùm" nhỏ khói tím. 5,6 đến hết mặt lem, kính còn hai vòng sạch, vẫn cắm cúi ghi. D 8,4.

**析 tách ra.** Tối giản, nền tối. Khối lăng kính trong to có mắt giữa khung. 0,8 đến 1,6 tia trắng từ trái tới, chạm mặt kính. 1,8 **tách thành sáu dải màu xoè sang phải**, mở dần tới 3. 3,4 đến 5,6 mực nhỏ bên phải chỉ từng dải, dải ấy sáng to lên, các dải khác mờ đi. 6 đến hết che tia trắng, sáu màu tắt; bỏ ra, lại hiện. Dải rời nhau, có khe. D 8,2.

**检 kiểm tra (soi).** Máy soi hành lý: băng chuyền, hộp máy, màn hình to phía trên. Mực nhân viên ngồi bên phải. Ba vali (`vali`) ba màu đi qua: 0,6 / 2,4 / 4,2 vào máy, **màn hình hiện hình soi bên trong** (nền xanh, đồ viền sáng): áo và giày; máy ảnh và sách; con vịt cao su to đùng. Mực gật, tích xanh hai lần; lần ba 5 nghiêng đầu, vịt trong màn hình chớp mắt, rồi vẫn gật. D 8,4.

**验 thử thật giả.** Đèn tím treo giữa, bàn, tờ tiền to có mắt. 0,6 đến 1,2 đặt tờ một dưới đèn. 1,4 đèn bật, 1,8 **hình chìm con mực hiện sáng trong tờ tiền**. 2,6 đóng dấu tích xanh "cộp". 3,4 tờ hai trông y hệt, 4 bật đèn: **trống trơn**, tờ tiền đổ mồ hôi, cười gượng. 4,8 đóng dấu X đỏ. 5,6 đến hết tờ giả bong ria mép. Khác 检: đây là **thử ra thật hay giả**. D 8,4.
