# Giao việc 21: Phần 46 và 47 (64 chữ)

Kịch bản nguyên văn của chủ dự án: `../muc-dien/nhom-chu.md`, mục `## 46.` và `## 47.` (đọc cả "Ý chung"). Main đã chia cảnh theo giây; người vẽ lo hình và chuyển động.

| Mẻ | Chữ | Tệp được sửa |
|---|---|---|
| 1 | 互 谊 媒 约 遵 违 禁 拒 阻 碍 | `nhom/tt-46.js` |
| 2 | 扰 迫 押 偿 惠 顾 卫 保 防 | `nhom/tt-46b.js` |
| 3 | 安 宁 舒 享 幸 福 伤 害 毒 | `nhom/tt-46c.js` |
| 4 | 诊 疗 竞 征 阵 武 | `nhom/tt-46d.js` |
| 5 | 豪 冠 英 尊 诚 德 | `nhom/tt-46e.js` |
| 6 | 汉 华 族 省 政 权 职 责 业 劳 科 专 | `nhom/tt-47.js` |
| 7 | 主 位 台 社 派 贸 销 逻 召 当 绩 功 | `nhom/tt-47b.js` |

**Xong mỗi mẻ thì báo cáo rồi dừng.** Main duyệt xong mới làm mẻ sau. Bảy tệp đã tạo sẵn và đã được nạp; không sửa tệp nào khác. **Hai người khác đang vẽ `nhom/tt-43c.js`, `tt-44*.js`, `tt-45*.js` cùng lúc**: đừng đụng tới. Tên mới thêm vào bảng chung thì thêm đuôi `46` hoặc `47`.

## Đọc trước, đúng thứ tự, không đọc thừa

1. `giao-viec-11.md`: **chỉ** đoạn giữa `<!-- CHUNG -->` và `<!-- HET CHUNG -->`, và đoạn sau `<!-- BAI HOC -->`. Rồi chú thích đầu `canh.js`.
2. `giao-viec-18.md`: mục "Cách làm" và "Luật riêng của chữ trừu tượng".
3. `giao-viec-19.md`: mục "Bài học từ phần 40 và 41".
4. Mẫu để bắt chước: `nhom/tt-44.js` từ đầu tới hết cảnh 弄, và cảnh 施. Khối hàm nhỏ ở đầu tệp (kể cả `cuon`) thì chép nguyên.
5. Đề bài này: chỉ mẻ đang làm.

## Những lỗi hai người trước đã mắc, main phải sửa tay

1. **Tay mực là xúc tu trơn, thon.** Không ngón, không bàn tay, không nắm đấm, không thuỳ, **không vòng tròn hay khoen ở chót tua**. Chót tua cầm đồ là một khúc trơn vắt ngang cán (`cuon` trong `tt-44.js`). Kịch bản viết "tay, ngón tay, nắm tay" thì vẽ chót tua.
2. **Tua không bao giờ vắt qua mặt.** Cầm vật bằng tua phía gần vật, vật ở bên cạnh thân. Khuỷu tua cong ra xa thân, thấy khoảng hở. Tua đủ dài, một đường cong trơn, không dồn cục. Mỗi con đúng hai tua tay.
3. **Không gì đè lên mắt, miệng, số:** vệt gió, lá, nước mắt, sách bay, vạch đỏ. Hiệu ứng nền nằm trong lớp `x.sau`. Mặt cách mép bàn, mép tường, mép thuyền một khoảng rõ.
4. **Số nằm đúng tâm khung:** `so(x, y, s, co)`, y là tâm dọc. Đo bề rộng chuỗi trước khi đặt.
5. **Vật xoay, nảy, phóng to luôn nằm trọn trong khung.**
6. Quầng sáng là **một** miếng phẳng, không nhiều vành.
7. Không dùng quốc kỳ hay quốc huy làm đồ đùa: cờ thì cờ trơn một màu.
8. Tránh xoay ngang cả người mực: đọc thành khối đen. Cần nghỉ thì cho ngồi thụp.
9. Thân đen không đè thân đen; mỗi con một màu áo, khe hở đều.

Phong cách: **Khối màu phẳng**, sạch, tối giản, nhìn là hiểu ngay. Cả chữ chảy thành hình, không để chữ gốc mờ phía sau. Diễn **nghĩa**, không diễn mẹo nhớ. Hình chính ít nhất nửa khung, mực chính cao ít nhất 35% khi cảnh có một hai con. Khoảnh khắc nghĩa (in **đậm**) giữ yên ít nhất 1,2 giây. Không câu chữ, trừ chỗ đề ghi rõ.

**Tối đa 3 lượt chụp mỗi chữ**, chụp gộp, rộng 1500 là đủ. Cuối mẻ: một bộ 8 khung mỗi chữ, một tấm khung chảy `u=.35,.6,.85`, `kiem.cjs`, `nhip.cjs`. Báo dưới 15 dòng, nói thẳng chỗ chưa ưng. Không commit, không artifact, không mạng, không sửa `nhom-chu.md`, không đụng code app, BE hay `.env`.

## Mẻ 1: `nhom/tt-46.js`

**互 lẫn nhau.** Tối giản, hai mực áo cam và lam ngồi cạnh nhau quay mặt ra. 0,6 cam gãi lưng lam, lam sướng. 1,4 lam gãi lại cam. 2,2 đến 6 **cả hai gãi cho nhau cùng lúc**, hai mũi tên đỏ cong vòng qua đầu và dưới chân, chạy ngược chiều thành một vòng. Tua đi vòng phía ngoài lưng. 6,2 đến hết cả hai tan chảy vì sướng. D 7,8.

**谊 tình nghĩa.** Hai mực, mỗi con cầm một chiếc vòng tết màu của mình. 0,8 cam đeo vòng cho tua lam, 1,8 lam đeo cho cam. 2,8 **hai vòng cùng sáng**, 3,4 cụng hai chót tua, tim và tia. 4,6 đến hết đứng sát vai, đung đưa một nhịp, vòng vẫn nháy. Vòng to, rõ màu. D 7,8.

**媒 mai mối, trung gian.** Bà mối (`ba` hoặc mực đội khăn, nốt ruồi, quạt) giữa, hai bạn trẻ hai bên quay đi ngượng. 0,8 kéo chót tua con trái, 1,6 kéo chót tua con phải. 2,6 **đặt hai chót tua vào nhau ở trước bà**, tim đỏ to bật lên. 3,6 đến 5,4 hai đứa đỏ mặt nhìn nhau, bà cười phe phẩy quạt. 5,6 đến hết bà lùi lại, hai đứa xích gần. D 8.

**约 hẹn.** Tờ lịch to phía sau giữa khung, hai mực hai bên. 0,8 đến 2 **hai chót tua ngoắc vào nhau như móc xích**, lắc hai cái. 2,6 bút đỏ khoanh số `7` trên lịch, vòng vẽ dần. 3,8 đến 5 cả hai gật, ô `7` nháy. 5,2 đến hết lật tới ngày ấy, cả hai cùng xuất hiện, vẫy. D 8.

**遵 tuân theo.** Hàm ngã tư dùng chung với 违: đường vắng đêm nhìn thẳng, vạch qua đường, cột đèn to bên phải có mắt. Mực áo lam sau vạch dừng. 0,5 **đèn đỏ sáng**. 0,8 đến 4,4 đứng nghiêm, nhìn trái phải không một bóng xe, lá khô lăn qua, chân nhấp nhổm rồi vẫn không bước. 4,6 đèn xanh. 5 đến 6,8 bước qua đúng vạch, dấu tích xanh. D 8.

**违 làm trái.** **Đúng ngã tư ấy, đèn đỏ.** Mực áo cam. 0,5 đèn đỏ. 1 liếc quanh. 1,5 đến 2,8 **chạy vụt qua vạch**, 2,2 dấu X đỏ to bật trên đầu, còi thổi rung. 3,2 cảnh sát (`canhsat`) bước ra chặn, khựng. 4 đến 5,6 nhận vé phạt, cúi đầu. 5,8 đến hết quay lại đứng sau vạch từ đầu. Đèn đỏ suốt cảnh. D 8.

**禁 cấm.** Cửa một cửa hàng, biển tròn đỏ gạch chéo hình cây kem to có mắt. Mực cầm kem to từ trái. 0,6 đến 1,8 bước tới liếm kem. 2 **biển hạ xuống chắn ngang trước mặt "phập"**, khựng. 2,8 né phải, biển trượt theo; 3,6 né dưới, biển hạ theo. 4,4 mực nhìn biển, nhìn kem. 5 đến 6 ăn hết kem một miếng. 6,4 biển nhấc lên, cho vào. D 8,2.

**拒 cự tuyệt.** Cửa nhà bên phải mở hé, mực chủ nhà trong cửa; mực bán hàng (`laiban`) bên trái dí cái nồi vào. 0,6 đến 1,4 chào mời. 1,8 **chủ nhà duỗi thẳng tua, đẩy nồi trả lại**, dấu X nhỏ. 2,8 dí cái chảo, đẩy ra. 3,6 dí cả hai, đẩy mạnh. 4,4 cửa đóng "sầm". 5,2 đến hết con bán hàng thò qua cửa sổ, rèm kéo xuống. D 8.

**阻 ngăn cản.** Hai mực áo cam, lam ở hai mép, mắt long sòng sọc. 0,6 đến 1,4 lao vào nhau. 1,5 mực áo trắng sọc nhảy từ trên vào giữa, 1,7 **dang hai tua, chặn đứng cả hai**, hai má bẹp dúm vào chót tua, sóng va đập. 2,6 đến 4,6 hai đứa vẫn quạt chân, trượt tại chỗ. 5 cả hai mệt, ngồi xuống. 6 đến hết con giữa lau mồ hôi. D 8.

**碍 vướng cản.** Tivi to bên phải nhìn chéo ba phần tư, mực trên ghế bên trái. 0,5 đến 1,4 xem vui. 1,6 bạn áo cam to béo **đứng chắn đúng trước màn hình**, ăn bắp rang không biết gì. 2,2 đến 5 mực nghiêng trái, bạn vô tình nghiêng theo; nghiêng phải, lại che; nhảy lên, cũng che. Tia nhìn đỏ nét đứt từ mắt mực luôn đứt ở lưng bạn. 5,4 đến hết mực leo lên đầu bạn ngồi xem. D 8,2.

## Mẻ 2: `nhom/tt-46b.js`

**扰 quấy rầy.** Mặt cắt hai phòng, vách giữa: trái là mực trên giường, phải là hàng xóm với máy khoan to. 0,4 đến 1,4 ngủ ngon, `z` bay. 1,6 **khoan "rrr", vách rung, giường nảy, tranh rơi**, mắt mở to. 2,8 trùm gối lên đầu. 3,6 ngừng, vừa nhắm mắt; 4,2 khoan tiếp. 5,4 đến hết mũi khoan thò hẳn qua vách, mực thao láo. D 8.

**迫 ép buộc.** Hai bức tường gạch to có mắt dữ hai bên, mực giữa. 0,6 đến 4,6 **ép vào từng nấc "rầm"**, mỗi nấc mực giơ tua chống, thân hẹp và cao dần lên, mồ hôi. Hai mũi tên đỏ to chỉ vào trong. 4,8 chỉ còn một khe, mực dẹt như lá. 5,8 đến hết bật "póc" lên trên, ngồi thở trên đỉnh tường. D 7,8.

**押 thế chấp.** Quầy tiệm cầm đồ, chủ tiệm sau quầy bên phải, tủ sắt có mắt. 0,6 đến 1,6 mực tháo đồng hồ to có mắt, đưa qua quầy. 2 đến 3 **đồng hồ vào tủ, cửa đóng, khoá "cạch"**. 3,2 chủ tiệm đẩy ra túi tiền và mảnh phiếu. 4 đến 5,8 mực ôm túi đi ra, đồng hồ áp mặt vào ô kính vẫy. 6 đến hết mực ngoái lại, mắt ướt. D 8,2.

**偿 đền bù.** Cân hai đĩa to giữa khung có mắt. Đĩa trái có cái bình vỡ của người ta, trĩu hẳn. Mực bên phải. 0,8 / 1,6 / 2,4 / 3,2 / 4 **đặt từng đồng xu to vào đĩa phải, cân nhích dần**. 4,4 **hai bên thăng bằng**, vạch ngang xanh, dấu tích, cân cười. 5,4 đến hết túi mực lộn ra trống không, thở phào. D 8.

**惠 ưu đãi.** Nhãn giá to treo trên con gấu bông (hoặc hộp quà) giữa khung. 0,5 đến 1,4 mực nhìn `100`, ví xẹp. 1,8 **gạch đỏ chéo lên 100**, 2,4 nhãn mới `50` to màu đỏ bật ra, tia sáng. 3,2 mắt sao. 3,8 đến 5,4 đưa tiền, ôm món đồ. 5,6 đến hết còn dư xu, tung hứng. D 7,8.

**顾 chăm sóc.** Em bé (`mucbe` nhỏ, tã, núm) và mực lớn. Bốn việc nối nhau, em bé luôn ở giữa: 0,5 em khóc; 1 thay tã; 2,2 bình sữa; 3,4 bế đung đưa; 4,6 đặt vào nôi, **đắp chăn, em ngủ**. 5,4 mực ngồi phịch, vừa nhắm mắt; 6,6 đến hết em mở mắt cười, mực bật dậy. Mỗi việc hình to, đổi bằng một nhịp xoay nhanh. D 8,4.

**卫 bảo vệ.** Mực ngôi sao (mũ sao, áo lấp lánh) giữa, hai vệ sĩ to hơn, áo đen viền trắng, kính đen, tai nghe. Nền trôi, thảm đỏ. 0,8 cà chua bay từ trái, **tua vệ sĩ gạt**. 1,8 giày bay từ phải, gạt. 2,6 bóng từ trên, hai tua đan mái che. 3,4 đến 5 dồn dập năm vật, chặn sạch. 5,4 đến hết một cánh hoa rơi, cả hai cùng chặn, ngôi sao cười. D 8.

**保 giữ cho nguyên.** Quả trứng to có mắt. 0,5 đến 2,4 mực bọc ba lớp bông trắng, đặt vào hộp, dán băng. 2,8 hộp tuột khỏi bàn, 3 đến 3,8 lăn xuống ba bậc, 4 nằm im. 4,2 nín. 4,8 **mở nắp: trứng vẫn nguyên, sáng, cười**. 5,8 đến hết ôm trứng áp má. Khác 卫 (người chặn) và 防 (chuẩn bị trước). D 8.

**防 phòng trước.** Dưới cây táo to. 0,6 đến 1,8 mực đội mũ bảo hiểm vàng, 2 cài quai "tách". 2,3 **táo rơi "bộp" lên mũ, nảy ra**, mực không hề gì, dấu tích. 3 hai quả nữa. 4,2 bạn áo cam không mũ bước vào, táo rơi "bộp", u đầu. 5 đến hết mực chìa cái mũ thứ hai, bạn đội vội, táo rơi như mưa, cả hai cười. D 8,2.

## Mẻ 3: `nhom/tt-46c.js`

**安 yên, an toàn.** Mặt cắt ngôi nhà đỏ to: ngoài tối, mưa gió, sét; trong đèn vàng, mực con ngủ trên giường. **Hai nửa đối lập suốt cảnh.** 0,8 / 2,6 / 4,6 sét, cây ngoài vẹo hẳn; bên trong ngọn đèn không lay, ngực phập phồng đều. 5,6 cửa sổ rung nhẹ, mực con trở mình cười. 6,4 đến hết mưa tạnh, sao. D 8.

**宁 tĩnh lặng.** Hiên nhà chiều vàng, mực ngồi với chén trà, mèo cuộn tròn. Gần như đứng yên. 0,8 chuông gió khẽ đưa, một nốt. 2 khói trà lên thẳng. 3 lá rơi thật chậm, đậu lên lưng mèo. 4,4 nhấp trà. **Mọi chuyển động rất chậm.** 5,6 đến hết mắt nhắm, chuông khẽ đưa lần nữa. D 8,4.

**舒 dễ chịu.** Ghế mát xa to có mắt. 0,5 đến 1,2 mực cứng đơ, vai co, vạch căng. 1,4 ngồi xuống, ghế rung đều. 2 đến 4,6 **từng phần mềm ra: vai xuống, má xệ, chân tuôn dài như kẹo dẻo chảy khỏi ghế**. 4,8 đến hết thành vũng nửa người có mặt cười phê. Mặt luôn thấy. D 8.

**享 hưởng thụ.** Bồn tắm chân cong to, bọt, cánh hoa hồng. Mực ngả trong bồn, mặt trên mép bồn. 0,6 lát dưa chuột một, 1 lát hai đặt lên mắt. 1,6 chót tua cầm ly nước quả có ô, hút. 2,6 đến 5 **ngân nga, nốt nhạc, chân gõ nhịp trên thành bồn**, vịt vàng trôi. 5,2 đến hết nhấc một lát dưa ăn, đắp lại. D 8.

**幸 may mắn.** Phố, ban công trên cao có chậu hoa. Mực đi từ trái, nền trôi chậm. 1,2 thấy đồng xu. 1,6 **cúi nhặt, đúng lúc chậu hoa rơi sượt trên đầu**, 1,8 vỡ "choang" ngay sau lưng. Làm chậm lại nửa giây lúc chậu ngang đầu, vạch đỏ khoảng cách. 2,8 đứng lên ngơ ngác. 3,8 đến 5 dưới chân cỏ bốn lá sáng lên. 5,2 đến hết cầm xu và cỏ, hú vía. D 8.

**福 hạnh phúc.** 0,5 đến 1,6 mực dán giấy đỏ hình thoi chữ `福` vàng (được phép) lên cánh cửa gỗ to. 2 đến 2,8 cửa mở hai bên. 3 đến 6,4 **bên trong ánh ấm, cả nhà bố mẹ và bé quanh mâm cơm bốc khói, cùng cười**. 4 mực chạy vào ngồi chỗ trống. 6,6 đến hết cả nhà nâng bát. Mâm và bốn khuôn mặt to, rõ. D 8,4.

**伤 vết thương.** Cận: mực ngồi trên đất, một tua chân duỗi ra phía trước có **vết xước đỏ to nháy**. Ván trượt lăn bên cạnh. 0,5 đến 2 nước mắt, xuýt xoa. 2,2 thổi phù. 3 đến 4,6 quấn băng trắng ba vòng, thắt nơ. 5 vết đỏ hết nháy, tim nhỏ. 5,8 đến hết đứng lên thử, cà nhắc, cười. D 8.

**害 gây hại.** Cây táo to có mặt cười giữa khung. 0,6 ba con sâu (`consau`) bò lên. 1,4 đến 4,6 **ăn từng chiếc lá "rộp", cây trụi dần, xám dần, mặt từ cười sang mếu**, sâu to béo dần. 5 cây trơ cành, nghiêng, nước mắt. 5,8 đến hết sâu ợ, lá cuối cùng rơi. Đếm được lá mất. D 8.

**毒 chất độc.** Cây nấm đỏ đốm trắng to giữa khung, mắt gian, khói tím. 0,6 đến 1,6 ruồi bay tới, đậu. 1,8 **ruồi tím tái, rơi "bịch"**. 2,4 đầu lâu trắng trong tam giác vàng bật lên. 3,2 mực bên trái đang thò tua tới, khựng, rụt lại. 4 đến 5,4 lùi xa, bịt mũi. 5,6 đến hết nấm cười, phả khói. D 8.

## Mẻ 4: `nhom/tt-46d.js`

**诊 khám.** Bác sĩ (`bacsi`) phải, bệnh nhân trái ngồi ghế. 0,6 há miệng, đèn soi, trong họng sáng đỏ. 1,8 ống nghe áp ngực, tim hiện nhịp. 3 gõ búa vào đầu gối (tua chân), bật lên. 4 đến 5,4 **bác sĩ nhìn kính lúp, ghi vào bệnh án, ba dòng tích dần**. 5,6 đến hết bật ra hình con vi trùng trên giấy: đã tìm ra bệnh. Kết thúc ở chỗ biết bệnh, chưa chữa. D 8,2.

**疗 chữa.** Giường bệnh, mực mặt xanh lè, nhiệt kế đỏ cao. 0,8 uống thuốc, xanh nhạt một nấc. 1,8 tiêm, nhạt nữa. 2,8 đến 4 ngủ, trăng qua, nhiệt kế tụt. 4,4 **màu trở lại đen, mắt mở sáng**. 5 bật dậy, tung chăn. 5,6 đến hết đứng khoẻ trên giường, y tá (`yta`) vỗ tua. Nhiệt kế to bên cạnh là thước đo. D 8,2.

**竞 tranh đua.** Hai cột gỗ cao, hai mực áo cam, lam bám ngoài cột, cờ trên đỉnh. 0,5 đến 5,4 **cam vọt lên hơn, lam liếc, vọt hơn, cam lại vượt**, năm lần đổi, nhanh dần, mồ hôi, tia mắt giữa hai con. 5,6 chạm đỉnh đúng cùng lúc. 6,2 đến hết nhìn nhau, cùng giơ tua. Mặt cả hai quay ra. D 8.

**征 đi xa.** Vua (`vua`) cưỡi ngựa dẫn bốn lính, đi tại chỗ, nền trôi qua ba vùng: đồng cỏ, 2,6 sa mạc (xương rồng, nắng), 4,8 núi tuyết (gió, tuyết). **Dải bản đồ phía trên có đường nét đứt đỏ dài dần qua ba vùng.** 6,6 đến hết cắm cờ trơn đỏ lên đỉnh tuyết, thở khói. D 8,8.

**阵 trận, đội hình.** Nhìn từ trên chếch xuống sân. Mười hai quân mực nhỏ có mũ đỏ rời rạc. Trống to có mắt ở góc dưới. 0,5 đến 1,4 lộn xộn. 1,6 / 2,2 / 2,8 "tùng", **mỗi tiếng một hàng chạy vào chỗ**, 3,2 thành mũi nhọn chữ V, viền đỏ nháy. 4,2 tùng, đổi thành hình tròn; 5,4 trở lại mũi nhọn, cả khối tiến lên. Mỗi con đủ to để thấy mắt. D 8.

**武 võ.** Võ phục trắng đai đen, mực giữa. 0,5 chào. 1 đến 3,2 bài quyền: ba thế, mỗi thế dừng dứt khoát, vạch gió. 3,4 ván đặt trên hai chồng gạch, hít sâu. 4,4 **chặt tua xuống, ván gãy đôi "rắc"**, mảnh văng. 5,2 đến hết thu thế, chào; tua sưng đỏ, giấu ra sau xuýt xoa. D 8.

## Mẻ 5: `nhom/tt-46e.js`

**豪 hào kiệt.** Mỏm núi cao, mây dưới chân, mặt trời đỏ to sau lưng. Mực đại hiệp: nón, áo choàng đỏ, đứng quay ra. 0,5 đến 2 áo choàng phần phật. 2,2 **nâng bát rượu to, ngửa cổ cười vang, sóng âm làm mây dạt ra**. 3,6 uống cạn, 4,2 úp bát, không còn giọt nào. 5 đến hết quăng bát, khoanh hai tua, cười tiếp, chim giật mình bay. D 8.

**冠 đứng đầu.** Bục ba bậc 1, 2, 3, ba mực ba màu áo. 0,5 đến 1,4 nhạc, đèn rọi. 1,6 đến 3 vòng nguyệt quế vàng to bay lượn, thử dừng trên đầu con 3, con 2, 3,2 **đáp xuống đầu con ở bậc cao nhất**, tia sáng. 4 hai con kia ngước nhìn, vỗ tua. 5 đến hết hoa giấy, con số 1 rơm rớm. Vòng to, không sụp che mắt. D 8.

**英 anh hùng.** Nhà cháy bên phải (`ngonlua` trên `ngoinha`), mực đứng trái. 0,5 tiếng mèo kêu ở cửa sổ. 1 **lao thẳng vào cửa lửa**. 1,2 đến 2,4 bên ngoài nín, ba người xem lo lắng. 2,6 xông ra ôm mèo con, khói xém. 3,6 đám đông tung hoa. 4,4 ngôi sao vàng gắn lên ngực. 5,4 đến hết mèo liếm má. Hành động cứu là chính. D 8,2.

**尊 kính trọng.** Đường giữa nhìn thẳng, cụ mực (`ong`) râu bạc chống gậy đi từ xa lại gần, to dần. Hai bên mỗi bên hai mực đội mũ. 1 / 2,2 cụ đi ngang cặp nào, **cặp ấy bỏ mũ, cúi đầu, lùi ra nhường lối**. 3,6 đến 5,2 cụ tới gần trước, gật đầu hiền. 5,4 đến hết một bé con chạy ra đỡ tua cụ. D 8.

**诚 thành thật.** Bình vỡ dưới đất, mực con đứng cạnh quả bóng. 0,5 đến 1,6 hoảng, nhìn tấm thảm, định giấu mảnh vỡ. 1,8 lắc đầu. 2,2 mẹ (`me`) bước vào. 2,6 **mực con chìa mảnh vỡ ra, giơ một tua nhận lỗi**, tim nhỏ trong ngực sáng lên. 4 mẹ ngạc nhiên rồi cười. 4,6 đến 6 xoa đầu. 6,2 đến hết hai mẹ con cùng dán bình. D 8,2.

**德 đạo đức.** Đường vắng hoàng hôn, không một ai, một vỏ lon nằm giữa. Mực đi từ trái. 0,8 đi qua, dừng. 1,6 nhìn trái, nhìn phải: không có ai. 2,4 đến 3,8 **vẫn quay lại cúi nhặt, bỏ vào thùng "keng"**. 4,2 vầng sáng vàng nhạt quanh người, một miếng phẳng. 5,2 đến hết đi tiếp, hoa nở sau mỗi bước chân; thùng rác mỉm cười. D 8.

## Mẻ 6: `nhom/tt-47.js`

**汉 người Hán.** Mực mặc Hán phục đỏ (vạt chéo, mũ), giấy to dựng giữa khung. 0,6 đến 3,6 bút lông to **viết `汉` thật lớn, đúng thứ tự nét** (lấy nét từ dữ liệu chữ), mực đen chảy theo bút. 4 đóng dấu đỏ ở góc. 5 đến hết giơ lên, vuốt tay áo, chào kiểu cổ. Chữ `汉` được phép. D 8.

**华 tinh hoa.** Tối giản. Nụ mẫu đơn to giữa khung, hai đèn lồng đỏ. 0,6 đến 4 **từng lớp cánh bung ra: đỏ, hồng, vàng**, mỗi lớp một nhịp. 4,2 nhuỵ vàng mở mắt cười, ánh lấp lánh toả. 5,4 đến hết đung đưa, cánh rơi nhẹ. Hoa cao 65%. D 7,8.

**族 dân tộc.** Năm mực thành hàng, năm bộ trang phục khác hẳn (Mông váy xoè hoa, Tạng áo choàng, Duy Ngô Nhĩ mũ thêu, Mãn mũ hoa cao, Hán áo vạt chéo), chót tua nối chót tua. 0,6 đến 6 **múa cùng một nhịp: bước trái, bước phải, nhún**, sóng chạy dọc hàng. 6,2 đến hết quây vòng cung. Mỗi con cao 34%, màu tươi, chi tiết ít mà to. D 8.

**省 tỉnh.** Tối giản, nhìn từ trên. Sáu mảnh đất (`manhhuyen`, `tamghep`) khác sắc xanh vàng rải rác. 0,6 đến 3,2 trượt về, **khít "cạch" từng mảnh thành một vùng to**. 3,6 đến 5,4 viền ngoài đỏ chạy một vòng rồi nháy, ranh giới bên trong mờ đi. 5,6 đến hết vùng đất mở mắt, mực cắm cờ trơn ở giữa. D 7,8.

**政 chính trị, việc nước.** Toà nhà cột trắng, thềm, cờ đỏ trơn, to giữa khung. 0,5 đến 2,6 bốn mực vest bước lên bậc vào trong. 2,8 mặt tiền mở như màn, bên trong bàn dài. 3,4 đến 5,2 **lần lượt ký vào quyển sách to**, dấu đỏ đóng "cộp". 5,6 đến hết cả bốn gật, bắt chót tua. D 8,2.

**权 quyền lực.** Năm mực đang lộn xộn quanh mực giữa. 0,5 đến 1,4 nháo nhào. 1,6 **mực giữa giơ cao con dấu vàng to, tia sáng**, 1,8 cả đám đứng nghiêm cùng một lúc. 2,8 chỉ trái, tất cả sang trái; 3,8 chỉ phải. 4,8 hạ dấu xuống, cả bọn lại nháo. 5,4 giơ lên, nghiêm. D 8.

**职 chức vụ.** Bàn làm việc to, mực ngồi sau, biển tên trên bàn là **hình bậc sao**: một sao, hai sao, ba sao. 0,6 một sao, ghế đẩu. 2 đập "phập" đổi biển hai sao, ghế có lưng, cà vạt. 3,8 ba sao, ghế da to, vest, bàn rộng ra. 5,4 đến hết ngả lưng quá đà, ghế quay tít. Mặt không thấp hơn mép bàn. D 8.

**责 trách nhiệm.** Lớp học chiều, các bạn ra cửa. 0,5 đến 1,2 bạn bè đi hết. Mực đeo băng đỏ ở lại. 1,4 lau bảng, 2,6 xếp ghế, 3,6 tắt đèn, tối. Bảng việc nhỏ ở góc ba ô tích dần. 4,6 **khoá cửa "cạch", ô cuối tích**. 5,4 đến hết về nhà dưới trăng, chìa khoá lủng lẳng, thảnh thơi. D 8,2.

**业 nghề.** Giá treo ba mũ to: đầu bếp, công nhân, phi công. 0,6 đội mũ bếp, **chảo lửa tung**. 2,2 mũ công nhân, xây ba viên gạch. 3,8 mũ phi công, ngồi máy bay nhỏ, mây trôi. 5,4 đến hết quay về giá, đội cả ba chồng lên. Đổi mũ bằng một vòng xoay nhanh, đạo cụ to. D 8,2.

**劳 lao động.** Ba mực ba màu áo cạnh nhau: cuốc đất, quét đường, khuân gạch. 0,5 đến 5 **cả ba làm cùng nhịp**, mồ hôi bắn. 2,8 dừng một nhịp, cả ba cùng lau trán, làm tiếp. Sau lưng dần mọc luống rau, đường sạch, tường gạch. 5,6 đến hết nghỉ, cụng ba cốc nước. D 8.

**科 khoa, môn.** Bốn cửa to bốn màu, biểu tượng: ống nghiệm, nốt nhạc, quả địa cầu, cọ vẽ. 0,8 cửa một mở, bên trong mực làm nổ khói hồng; 2,2 cửa hai, mực kéo đàn; 3,6 cửa ba, xoay địa cầu; 5 cửa bốn, vẽ loang màu. 6 đến hết **cả bốn cửa cùng mở, bốn cảnh cùng chạy**. D 8,4.

**专 chuyên một thứ.** Tiệm nhỏ, tường toàn đồng hồ. Mực đeo kính lúp một mắt, cúi trên một chiếc đồng hồ to. 0,5 đến 5 trời ngoài cửa sổ sáng tối ba lần, **mực vẫn đúng tư thế ấy**, chỉ chót tua nhích ốc. 2,4 bạn thò đầu rủ đá bóng, lắc. 3,8 bánh ngọt đưa vào, không nhìn. 5,2 đồng hồ chạy, cả tường cùng "tích tắc". D 8,2.

## Mẻ 7: `nhom/tt-47b.js`

**主 chủ.** Cửa nhà. 0,5 đến 1,4 mực rút chùm chìa khoá to, mở "cạch". 1,8 cửa mở, chó phóng ra mừng. 2,6 đèn bật. 3,4 bước tới ghế bành lớn giữa nhà, 4 **ngồi xuống, cả căn phòng quay về phía mực**: chó, mèo, đèn, ghế nhỏ đều nhìn. 5,2 đến hết gác tua, vương miện nhỏ sáng lên một nhịp. D 8.

**位 chỗ, vị trí.** Hàng năm ghế rạp to số 5 đến 9, có người ngồi hết trừ `7`. Mực cầm vé `7`. 0,6 đến 2,6 đi dọc, dò từng số. 2,8 **ghế 7 nháy đỏ**. 3,4 ngồi xuống khít "phụp". 4,2 đèn tắt, ánh màn hình. 5 đến hết cả hàng cùng ăn bắp rang. Số trên lưng ghế, không bị che. D 8.

**台 bục, đài.** Tối giản. Sàn phẳng tối. 0,6 đến 1,8 **bục tròn đỏ trồi lên từ sàn**, viền sáng. 2,2 mực bước lên. 2,8 đèn rọi từ trên, bục nháy. 3,4 đến 5,4 cúi chào, bục nâng cao thêm một nấc. 5,6 đến hết bục mở mắt, nhún theo mực. Bục to gần nửa khung. D 7,6.

**社 xã hội.** Quảng trường nhỏ nhìn chếch từ trên, bốn mực bốn nghề ở bốn góc: bán bánh, đưa thư, cô giáo, quét đường. 0,6 đến 5,6 **mỗi người giúp người kế: thư tới tiệm bánh, bánh tới cô giáo, cô giáo dắt bé con, bé con tặng hoa người quét đường**; đường nối đỏ hiện dần thành một vòng. 6 đến hết vòng sáng, cả bốn vẫy. D 8,6.

**派 phe, nhóm.** Tám mực trộn lẫn, áo chưa màu. 0,5 đến 1,4 lố nhố. 1,8 đến 3,4 **tách làm hai: nửa trái áo và cờ xanh, nửa phải áo và cờ đỏ**, khe giữa rộng. 3,8 hai bên hô, cờ phất đối nhau. 5,2 một con giữa chưa biết theo ai, áo tím. 6 đến hết bị kéo qua kéo lại. D 8.

**贸 mậu dịch.** Hai tàu (`tauhang`) áp mạn, có mắt, sóng. Trái chở chuối, phải chở cuộn vải. 0,8 đến 4,6 **từng kiện bay vòng cung sang tàu kia, chuối sang phải, vải sang trái**, hai mũi tên ngược chiều. Mớn nước hai tàu nhích theo. 5 hai thuyền trưởng bắt chót tua. 5,8 đến hết tách ra hai hướng, đã đổi hàng. D 8,2.

**销 bán ra.** Mực sau bàn với cái nồi vàng, điện thoại trên chân máy bên phải. 0,5 đến 1,6 giới thiệu, gõ nồi. 1,8 **số bán nhảy vùn vụt `1` `28` `365` `999`**, tim bay lên từ điện thoại. 2 đến 5 thùng hàng phóng ra trái liên tục, chồng hàng sau lưng vơi. 5,2 hết sạch, bàn trống. 6 đến hết mực bán luôn cái ghế. D 8.

**逻 tuần tra.** Khu phố đêm nhìn chếch, bốn nhà. Cảnh sát (`canhsat`) cầm đèn pin, **đi theo vòng nét đứt quanh khu nhà**, quầng đèn vàng. 1,6 soi góc: thùng rác có mèo. 3 soi góc: cặp mắt sáng, là con cú. 4,4 soi góc: bụi cây có tên trộm, chạy. 5,4 tóm được. 6,2 đến hết đi tiếp vòng nữa. D 8,4.

**召 triệu tập.** Mực trên đỉnh đồi giữa, tù và to. 0,6 đến 1,8 **thổi, sóng âm vàng lan ra ba vòng**. 1,8 bốn góc bốn mực (nấu ăn, câu cá, ngủ, tưới cây) ngẩng đầu, 2,4 bỏ đồ xuống. 2,6 đến 4,8 chạy lên đồi từ bốn phía. 5 tề tựu, đứng nghiêm. 6 đến hết con ngủ tới muộn, vẫn ôm gối. D 8.

**当 làm (giữ vai).** Lớp học, bảng có ba tên bằng hình và vạch phiếu. 0,6 đến 1,6 vạch phiếu tăng cho mực. 2 đến 3 **cô giáo gắn phù hiệu ba vạch đỏ lên áo mực**, sáng. 3,4 bước ra trước lớp, 3,8 hô, cả lớp (ba bạn) đứng nghiêm. 5 đến hết chào kiểu trang trọng, phù hiệu lấp lánh. D 8.

**绩 thành tích.** Tường treo bằng khen, huy chương, cúp trên kệ, một ô trống có đinh. 0,5 đến 1,6 mực kéo thang, cầm huy chương mới. 2,2 **treo vào ô trống, thẳng, sáng**, cả tường loé theo từng món từ trái sang phải. 3,6 lùi lại ngắm. 5 đến hết tấm đầu tiên nghiêng, chỉnh lại; mực hếch mũi. D 8.

**功 công lao.** Nhà đã tắt lửa, khói. 0,5 đến 1,6 mực lính cứu hoả (mũ đỏ, mặt lấm lem) bước ra từ khói. 2 đến 3,4 mọi người vây lại. 3,6 **huân chương to cài lên ngực**, tia sáng. 4,4 đến 5,8 chào nghiêm, vết lem vẫn còn trên má. 6 đến hết xịt ít nước còn lại thành cầu vồng. Khác 英: ở đây là lúc được ghi công, không phải lúc cứu. D 8.
