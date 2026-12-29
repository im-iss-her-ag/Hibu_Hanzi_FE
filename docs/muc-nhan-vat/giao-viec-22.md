# Giao việc 22: Phần 48, 49 và 50 (100 chữ)

Kịch bản nguyên văn của chủ dự án: `../muc-dien/nhom-chu.md`, mục `## 48.`, `## 49.`, `## 50.` (đọc cả "Ý chung"). Main đã chia cảnh theo giây; người vẽ lo hình và chuyển động.

| Mẻ | Chữ | Tệp được sửa |
|---|---|---|
| 1 | 易 难 艰 辛 简 精 纯 良 秀 艳 | `nhom/tt-48.js` |
| 2 | 珍 伟 硕 朗 荣 雄 固 密 秘 显 | `nhom/tt-48b.js` |
| 3 | 楚 彻 虚 幽 肃 厉 烈 腐 污 糟 | `nhom/tt-48c.js` |
| 4 | 杂 麻 坦 润 私 欣 同 像 准 | `nhom/tt-48d.js` |
| 5 | 物 品 材 基 础 址 标 符 示 范 模 法 | `nhom/tt-49.js` |
| 6 | 规 艺 技 籍 命 怀 偶 貌 样 张 俗 | `nhom/tt-49b.js` |
| 7 | 往 向 顺 逐 消 除 失 弃 舍 遗 | `nhom/tt-50.js` |
| 8 | 损 获 受 留 存 住 居 宿 解 绝 | `nhom/tt-50b.js` |
| 9 | 化 汇 漫 扬 映 激 免 误 负 企 | `nhom/tt-50c.js` |
| 10 | 巴 凭 容 参 复 效 益 反 | `nhom/tt-50d.js` |

**Xong mỗi mẻ thì báo cáo rồi dừng.** Main duyệt xong mới làm mẻ sau. Mười tệp đã tạo sẵn và đã được nạp; không sửa tệp nào khác. **Hai người khác đang vẽ `nhom/tt-44*.js` đến `tt-47*.js` cùng lúc**: đừng đụng tới. Tên mới thêm vào bảng chung thì thêm đuôi `48`, `49` hoặc `50`.

## Luật

Luật chung và cách làm y như `giao-viec-18.md` ("Cách làm", "Luật riêng của chữ trừu tượng") và `giao-viec-19.md` ("Bài học từ phần 40 và 41"). Khối hàm nhỏ ở đầu tệp thì chép từ `nhom/tt-43c.js`. Thêm chín điều main đã phải sửa tay ở các phần trước:

1. **Tay mực là xúc tu trơn, thon đều**, không ngón, không bàn tay, không nắm đấm, không thuỳ, không khoen tròn ở chót, **không mảnh như sợi dây**. Chót tua cầm đồ là một khúc trơn vắt ngang cán (`cuon` trong `tt-44.js`). Mỗi con đúng hai tua tay.
2. **Tua không vắt qua mặt.** Cầm bằng tua phía gần vật, vật ở bên cạnh thân. Gốc tua ở mép thân, khuỷu cong ra xa, thấy khoảng hở.
3. **Không gì đè lên mắt, miệng, số.** Hiệu ứng nền (gió, lá, nắng, bụi) nằm trong lớp `x.sau`. Mặt cách mép bàn, mép tường một khoảng rõ.
4. **Số nằm đúng tâm khung:** `so(x, y, s, co)`, y là tâm dọc. Đo bề rộng chuỗi trước khi đặt.
5. **Vật xoay, nảy, phóng to luôn nằm trọn trong khung.**
6. Ánh sáng là **một** miếng phẳng hoặc tia, sao nhỏ. Không nhiều vành, không mảng trắng quét ngang.
7. Vật cùng loại đứng sát nhau phải khác màu, đủ đậm so với nền. Thân đen không đè thân đen.
8. Không quốc kỳ, quốc huy: cờ trơn. Tránh xoay ngang cả người mực; cần nghỉ thì ngồi thụp.
9. Lúc cảnh tan về chữ, tua và đồ vẽ đè mờ dần theo `hien`.

Phong cách: **Khối màu phẳng**, sạch, tối giản, nhìn là hiểu ngay. Cả chữ chảy thành hình, không để chữ gốc mờ phía sau. Diễn **nghĩa**, không diễn mẹo nhớ. Đồ vật là nhân vật chính thì có mắt. Hình chính ít nhất nửa khung, mực chính cao ít nhất 35% khi cảnh có một hai con. Khoảnh khắc nghĩa (in **đậm**) giữ yên ít nhất 1,2 giây. Không câu chữ, trừ chỗ đề ghi rõ.

**Tối đa 3 lượt chụp mỗi chữ**, chụp gộp, rộng 1500 là đủ. Cuối mẻ: một bộ 8 khung mỗi chữ, một tấm khung chảy `u=.35,.6,.85`, `kiem.cjs`, `nhip.cjs`. Báo dưới 15 dòng, nói thẳng chỗ chưa ưng. Không commit, không artifact, không mạng, không sửa `nhom-chu.md`, không đụng code app, BE hay `.env`.

## Mẻ 1: `nhom/tt-48.js`

**易 dễ.** Bàn, mực sau bàn, hai mảnh ghép to màu cam, xanh có mắt. 0,8 cầm một mảnh, 1,6 **ghép "cạch" một cái là xong**, thành hình tròn cười, tích xanh. 2,6 phủi tua. 3,6 đến hết chán quá, ngáp, xoay mảnh ghép chơi, tích vẫn sáng. D 7,4. Dùng chung bàn, chỗ ngồi, hàm mảnh ghép với 难.

**难 khó.** **Đúng cái bàn ấy**, nhưng là núi mảnh trắng giống hệt nhau, cao hơn đầu mực. 0,6 lấy một mảnh, thử, không vừa; 1,6 mảnh nữa, không; 2,4 xoay, không; nhịp nhanh dần, dấu X nhỏ mỗi lần. 4 **vò đầu bằng hai tua, mắt xoắn**. 5,4 cuối cùng khít được hai mảnh, mừng. 6,2 đến hết núi mảnh sập phủ tới cằm, vẫn thấy mặt. D 8,2.

**艰 gian khổ.** Dốc bùn chéo từ trái dưới lên phải trên, mưa. Mực kéo xe chất đá bằng dây qua vai. 0,5 đến 6 **lên hai bước, trượt lùi một bước**, bùn bắn, mặt nghiến; vệt bánh xe thấy rõ chỗ trượt. 3 bánh lún, giật mạnh thoát. 6,2 đến hết tới đỉnh, mưa ngớt, thở dốc. D 8,4.

**辛 vất vả.** Ruộng nâu, mặt trời to gắt có mắt trên cao. Mực đẩy cày, nền trôi chậm. 0,5 đến 6 cày đều, **mồ hôi rơi thành vũng, mỗi giọt rơi mọc một mầm** phía sau. 2,8 dừng lau trán, chót tua chai đỏ, thổi phù, cày tiếp. 6,2 đến hết luống dài thẳng, mực ngồi thụp, một mầm nở hoa. D 8,2.

**简 đơn giản.** Giấy to trên giá, con mèo vẽ chằng chịt cả trăm nét đen rối. 0,6 đến 4 mực cầm tẩy, **xoá từng mảng, hình thoáng dần**. 4,2 **còn đúng ba nét: lưng cong, tai, đuôi, vẫn ra con mèo**. 5,2 con mèo ba nét chớp mắt, vẫy đuôi. 6 đến hết mực gật gù. Ba nét to, đậm. D 8.

**精 tinh chất.** Bình chưng cất thuỷ tinh to có mắt. 0,5 đến 1,8 cả xe hoa hồng đổ vào. 2 đến 4 lửa, hơi, ống xoắn, bình rung. 4,4 nín, giọt đọng ở vòi. 5 **đúng một giọt vàng óng rơi xuống lọ bé tí**, sáng. 6 đến hết mực hít một cái, bay lơ lửng vì thơm. D 8.

**纯 tinh khiết.** Ống lọc trong suốt đứng, ba lớp: sỏi, cát, than. 0,6 nước nâu có cặn rót vào. 1 đến 4,4 **đi qua từng lớp, mỗi lớp trong hơn**, cặn mắc lại. 4,8 giọt trong vắt rơi vào ly dưới. 5,6 ly đầy, trong suốt, mực đứng sau ly thấy rõ mắt to. 6,4 đến hết uống, cười. Mực cao bằng nửa ống. D 8.

**良 tốt, lành.** Băng chuyền ngang, táo có mắt đi từ trái qua. Mực kiểm hàng giữa với kính lúp, con dấu. 0,8 táo đẹp, **đóng dấu bông hoa đỏ "cộp"**, táo cười. 2 táo sâu, gạt xuống thùng. 3 và 4,2 táo đẹp, dấu. 5,2 năm quả có dấu xếp hàng, sáng. 6,2 đến hết mực tự đóng dấu lên trán mình. D 8.

**秀 xuất sắc.** Lớp học, cô giáo giơ bài to giữa khung: `10` đỏ và bông hoa đỏ. 0,5 đến 1,4 bài úp, mực hồi hộp. 1,6 **lật bài: `10`, bông hoa nở bung**. 2,4 cả lớp ba bạn quay lại trầm trồ. 3,6 đến 5,6 mực ôm bài, má hồng, hoa toả sáng. 5,8 đến hết hoa mọc trên đầu mực. D 7,8.

**艳 rực rỡ.** Năm bông hoa to xám xịt, mắt lờ đờ. 0,6 cọ sơn to bay vào. 0,8 đến 3,6 **quét qua từng bông: đỏ, cam, tím, hồng, vàng bừng lên chói**, bông nào sáng bông ấy mở mắt. 4 cả vườn rực, tia sáng nhấp nháy. 4,6 mực bước vào, chói mắt, đeo kính râm. 5,6 đến hết hoa nhún nhảy. D 7,8.

## Mẻ 2: `nhom/tt-48b.js`

**珍 quý báu.** Tủ kính, đệm nhung đỏ, viên ngọc to có mắt ngủ. Mực đeo hai bao tua trắng trơn. 0,6 mở tủ nín thở. 1,6 đến 4 **nâng viên ngọc lên thật chậm, lau nhẹ**, mồ hôi, ngọc sáng. 4,2 hắt xì suýt làm rơi, đỡ kịp. 5 đặt lại thật khẽ. 6 đến hết đóng tủ, thở phào. D 8,2.

**伟 vĩ đại.** Tượng đá khổng lồ (mực giơ tua cầm đuốc) từ dưới khung lên tới mây. 0,5 đến 3,4 khung nhìn **trượt dọc từ chân tượng lên đầu, mãi mới hết**. 3,8 lùi xa thấy trọn: mực bé tí dưới chân. 4,8 ngửa cổ, mũ rơi ra sau. 5,8 đến hết tượng cúi mắt nhìn, mỉm cười, chim bay ngang ngực. D 8.

**硕 to lớn (quả, củ).** Củ cải trắng khổng lồ có mắt, chỉ thấy vai và lá. Bốn mực áo bốn màu nối đuôi kéo. 0,6 / 1,6 / 2,6 "dô", nhích từng nấc, đất nứt. 3,6 **bật "póc" lên, củ to hơn cả ngôi nhà bên cạnh**. 4,4 cả bọn ngã chồng, củ đứng sừng sững. 5,6 đến hết đo bằng thước, thước ngắn hơn. D 8.

**朗 sáng sủa.** Phòng xám tối, mực ủ rũ. 0,8 kéo rèm. 1,4 đẩy tung cửa sổ to. 1,6 đến 3 **nắng tràn thành mảng vàng lan khắp phòng, đồ nào nắng chạm thì có màu và mở mắt**. 3,2 mặt mực sáng, cười. 4,2 đến hết chim hót, lá cây ngoài lay, mực dang hai tua. D 7,6.

**荣 vẻ vang.** Thảm đỏ chạy vào sâu, mực đeo huy chương to bước ra gần, hai bên mỗi bên hai bạn vỗ tua. 0,5 đến 5 **ngẩng cao đầu bước từng bước, hoa giấy rơi, huy chương loé theo nhịp**. 3 dừng vẫy. 5,2 đến hết đứng trước khung, ưỡn ngực, đèn chớp. D 7,8.

**雄 đực, hùng dũng.** Sư tử đực to (vẽ mới, bờm cam dày) giữa khung. 0,5 đến 1,4 bước lên tảng đá. 1,8 rũ bờm, bờm xoè gấp rưỡi. 2,6 **gầm, sóng âm, bờm bay ngược gió**, cỏ rạp. 4,4 ngồi oai vệ, nắng sau lưng. 5,4 đến hết mực đeo bờm giấy bên cạnh gầm theo, ra tiếng bé xíu. D 8.

**固 vững chắc.** Bãi biển, trái lâu đài cát, phải lâu đài đá, cùng cỡ, cùng có mắt. 1 / 2,6 / 4,2 ba con sóng to dần. **Cát mòn, sạt, rồi tan phẳng; đá vẫn nguyên**, chỉ ướt bóng. 5 nước rút, chỗ cát còn nét đứt. 5,8 đến hết đá phủi nước, mực dựng cờ trơn trên đá. D 8.

**密 dày đặc.** Rừng tre thân to sát sạt kín khung, có mắt vài thân. 0,5 đến 6 mực **hóp dẹt lách qua từng khe**, thân tre cong ra rồi khép lại, đi từ trái sang phải. 2,8 kẹt má, 3,4 rút ra "póc". 6,2 đến hết ra ngoài, người vẫn dẹt, bung lại. Mặt luôn lọt trong khe. D 8.

**秘 bí mật.** Phòng tối nhẹ, mực ôm sổ to có ổ khoá. 0,5 đến 1,6 nhìn trái, nhìn phải. 2 nhấc ván sàn. 2,6 đến 3,4 **đặt sổ xuống khoang dưới sàn (mặt cắt thấy khoang), đậy ván**. 4 kéo thảm che. 4,6 đến hết đứng lên thảm huýt sáo; dưới sàn con sổ mở mắt, đưa chót lên miệng làm dấu im. D 8.

**显 hiện rõ.** Tờ giấy trắng to có mắt, ngọn nến có mắt bên dưới. 0,6 giơ giấy cho xem trống trơn. 1,4 đến 4,6 hơ qua lại, **nét bản đồ nâu hiện dần từ mờ thành đậm: đảo, đường, dấu X đỏ**. 4,8 rõ mồn một. 5,6 đến hết mắt mực hoá sao. D 7,8.

## Mẻ 3: `nhom/tt-48c.js`

**楚 rõ ràng.** Cảnh công viên: cây, chim, nhà, tất cả **là mảng nhoè** (dùng hình khối thô viền mềm bằng nhiều lớp trong mờ, không lọc mờ nặng). Mực nheo mắt. 0,8 vồ hụt con bướm. 2 lấy kính. 2,8 **đeo kính: toàn cảnh sắc nét cùng một khung hình**, từng chiếc lá, bướm. 4 đến 5,6 ngắm từng thứ, tháo ra nhoè, đeo lại rõ. D 7,8.

**彻 xuyên suốt.** Năm bức tường năm màu nhìn ngang, mũi khoan to có mắt từ trái. 0,8 / 1,6 / 2,4 / 3,2 / 4 **xuyên từng bức không dừng**, gạch vụn. 4,6 ra đầu bên kia. 5 **một luồng sáng vàng thẳng tắp xuyên qua cả năm lỗ**. 6 đến hết mực ghé mắt đầu này, bạn ghé mắt đầu kia, vẫy. D 7,8.

**虚 trống rỗng.** Hộp quà to giữa khung. 0,8 mở, bên trong hộp nhỏ hơn; 1,8, 2,8, 3,6 tiếp, mỗi lần khác màu, nắp bay. 4,4 hộp bé xíu, mắt mực gí sát. 5 **mở: trống rỗng**, phóng to lòng hộp có viền nét đứt, một con bụi bay ra. 6 đến hết mực ngơ ngác giữa đống hộp. D 8.

**幽 u tịch.** Rừng trúc xanh thẫm phủ sương, lối mòn hun hút vào giữa khung, một đèn đá. Mực cầm lồng đèn nhỏ, quay lưng nghiêng để vẫn thấy một phần mặt. 0,5 đến 6 **đi rất chậm vào sâu, nhỏ dần, sương khép lại sau lưng**; đèn đá lập loè. 3,4 cú kêu, ngoái nhìn. 6,2 đến hết chỉ còn đốm đèn. D 8,4.

**肃 nghiêm trang.** Năm mực hàng ngang mặc đồng phục, cờ đỏ trơn kéo lên cột. 0,5 đến 1,2 bỏ mũ. 1,4 đến 6 **đứng thẳng tắp, mặt nghiêm, chỉ lá cờ chuyển động**. 3 ruồi đậu lên trán con thứ hai, không nhúc nhích. 6,2 đến hết đội mũ lại cùng lúc. D 8.

**厉 nghiêm khắc.** Huấn luyện viên to (mũ đỏ, còi) đứng phải, mực tập chống đẩy trái (thân chúi, mặt nhìn ra). 0,5 đến 2 đẩy lười. 2,2 **HLV trừng mắt, gầm, đất rung**. 2,8 giơ bảng `10` lật thành `20`. 3,2 đến 5,6 mực đẩy nhanh gấp đôi, mồ hôi bắn. 5,8 đến hết đẩy xong xỉu, HLV vẫn trừng, bông hoa cạnh đó cũng đẩy. D 8.

**烈 dữ dội.** Ngựa đỏ bờm lửa to (`conngua` đổi màu hoặc vẽ mới). 0,5 đến 3 mực bám trên lưng, **ngựa lồng lộn, chồm hai chân trước, đá hậu**, bụi. 3,2 cú hất, mực văng vòng cung. 4 rơi xuống đống rơm. 4,6 đến hết ngựa thở phì ra lửa, dậm chân, mực ló đầu khỏi rơm sợ. D 7,8.

**腐 mục nát.** Khúc gỗ to nâu có mặt tươi. Mặt trời, mặt trăng chạy nhanh phía trên. 0,6 đến 4 **gỗ sẫm dần, đốm mốc loang, nấm mọc, mặt nhăn**. 4,4 mực chạm chót tua một cái. 4,6 **mủn ra thành vụn**. 5,6 đến hết còn hai con mắt chớp trên đống vụn, nấm vẫn đứng. D 7,8.

**污 ô nhiễm.** Mặt cắt sông trong xanh, cá có mắt vui, ống cống to bên phải có mắt gian. 0,8 cống khạc. 1,2 đến 4,4 **nước đen loang dần từ phải sang trái**, cá bịt mũi bơi dồn về trái, rong héo. 4,8 cả sông đen, chai lọ nổi. 5,8 đến hết mực đứng trên bờ dán bịt ống lại, một vệt trong trở lại. D 8,2.

**糟 hỏng bét.** Bếp. Chuỗi đổ dây chuyền: 0,8 **đổ hộp sữa**, 1,8 giẫm, trượt, 2,4 vồ khăn bàn, 3 bát đĩa bay, 3,6 bánh kem rơi úp lên đầu (kem chảy quanh, chừa mắt miệng). 4,2 im. 4,4 đến 6 **ngồi đờ giữa đống hỗn độn**. 6,2 đến hết một quả trứng cuối lăn ra, "bộp". D 7,8.

## Mẻ 4: `nhom/tt-48d.js`

**杂 lẫn lộn.** Ngăn kéo to nhìn chếch từ trên. 0,6 kéo ra: **tất, kéo, bút, chuối, pin, thìa, dây, cúc chồng lộn xộn**, có mắt. 1,2 đến 4,8 mực thò tua lục, ném từng thứ ra, món nào cũng sai, lắc đầu. Bong bóng nghĩ: chìa khoá. 5,2 bới tới đáy. 6 đến hết chìa khoá ở ngay trên đầu mực. D 8.

**麻 tê.** 0,5 đến 1,6 mực ngồi xếp chân lâu, đọc sách. 2 đứng dậy. 2,2 **chân sáng nhiễu li ti, hạt sao trắng vàng chạy khắp chân, run lẩy bẩy**. 2,8 đến 5 đi xiêu vẹo, mỗi bước chân chạm đất là chớp nhiễu, mặt nhăn. 5,2 bạn chọc chót tua vào chân, giật nảy. 6 đến hết ngã ngồi, chân vẫn nháy. D 8.

**坦 bằng phẳng.** Đồng bằng phẳng lì, đường chân trời thẳng tắp. Mực trái đẩy nhẹ quả bóng có mắt. 0,8 đến 5,6 **bóng lăn mãi, lăn mãi, đều, không vấp**, nền trôi theo, vạch thước bọt nước nằm đúng giữa. 5,8 vượt qua cả bảng chỉ đường. 6,2 đến hết bóng ngủ gật mà vẫn lăn. D 7,8.

**润 ẩm, mềm.** Cận mặt mực to, đôi môi to khô nứt nẻ màu xám. 0,5 đến 1,4 nhăn nhó, vụn rơi. 1,8 đến 3,6 thỏi son dưỡng to lướt qua lại, **vết nứt liền, môi căng hồng, bóng**. 4 giọt nước lăn, ánh bóng. 4,8 "chụt", tim bay. 5,8 đến hết cây khô bên cạnh cũng được quệt một cái, xanh lại. D 7,6.

**私 riêng tư.** Mực ngồi ôm điện thoại. 0,5 đến 1,4 nhắn, cười. 1,8 bạn áo cam ghé đầu từ sau, mắt dài ra nhìn trộm. 2,4 **mực áp điện thoại vào ngực, lườm**. 3,2 đến 4 kéo rèm quanh mình, kín, biển ổ khoá trên rèm. 4,6 bạn ghé khe, rèm có mắt lườm lại. 5,8 đến hết ánh điện thoại hắt lên rèm. D 8.

**欣 vui mừng.** 0,5 đến 1,6 mực cầm phong thư run run. 1,8 mở, giấy có dấu tích xanh to và ngôi sao. 2 mắt mở to, nín. 2,6 **nhảy cẫng, ba nhịp cao dần**. 4 ôm thư xoay vòng, hoa nở theo. 5,6 đến hết hôn lá thư, nhảy tiếp nhẹ. Mực to 50%, nền trống. D 7,6.

**同 giống, cùng.** Hai mực từ hai mép đi vào, **mũ, áo, túi, bước chân y hệt nhau**, đối xứng gương. 1,6 dừng giữa, giật mình cùng lúc. 2,4 cùng chỉ chót tua vào nhau. 3,4 cùng nhấc mũ, cùng rơi túi, cùng cúi nhặt. Từng món nháy đỏ cặp: mũ, áo, túi. 5,8 đến hết khoác tua cùng đi. D 7,8.

**像 giống như đúc.** Trên ghế dài, bố (`bo`) to và mực con nhỏ, cùng mặt cùng nét (cùng nốt ruồi, cùng ria: con dán ria giấy không, chỉ cùng sợi tóc vểnh). 0,8 bố ngáp, 1,2 con ngáp y chang. 2,4 bố gãi bụng, 2,8 con gãi. 4 vắt chân, con vắt. 5 **hai mặt nhìn ra, khung ảnh nối hai mặt, sợi tóc vểnh cùng nháy**. 6 đến hết cùng ngủ gục. D 8.

**准 chuẩn xác.** Sàn gỗ to có khe hở chữ nhật. 0,5 đến 1,4 mực đo bằng thước, vạch số. 1,8 đến 3 cưa tấm ván theo vạch đỏ. 3,4 đặt vào, 3,8 **khít "cạch", không hở một ly**, viền sáng, tích xanh. 5 búng thử, không nhúc nhích. 5,8 đến hết phóng to đường ghép: con kiến không chui lọt. D 8.

## Mẻ 5: `nhom/tt-49.js`

**物 đồ vật.** Bốn món to trên bàn: cốc, giày, ô, sách, nằm im không mắt. 0,8 / 1,5 / 2,2 / 2,9 **từng món mở mắt, đứng dậy**. 3,6 đến 5,4 chào nhau, cúi, bắt. 5,6 tiếng chân mực: tất cả nằm lại im. 6,4 mực đi qua, nghi ngờ; đến hết một món hé mắt. D 8.

**品 vật phẩm.** Tối giản. 0,6 / 1,2 / 1,8 ba hộp trưng bày vuông hạ xuống: **một trên, hai dưới đúng dáng chữ 品**, trong có ấm trà, bình gốm, ngọc. 2,6 đèn rọi từng ô. 3,6 đến 5,4 từng món xoay một vòng, nháy đỏ viền ô. 5,6 đến hết mực kính lúp ngắm, gật. D 7,6.

**材 vật liệu.** Công trường, bốn đống to có mắt: gỗ, gạch, sắt, bao xi măng. 0,8 / 1,6 / 2,4 / 3,2 **từng đống nháy đỏ, nhún một cái**. 4 mực mở bản vẽ ngôi nhà, cả bốn nhìn háo hức. 5 đến hết từng đống bay một miếng sang ghép thành khung nhà nhỏ. D 8.

**基 nền móng.** Mặt cắt đất. 0,5 đến 2 mực đổ bê tông xuống khuôn vuông. 2,4 **khối nền phẳng, dày, nháy đỏ, mở mắt**. 3 ngôi nhà hạ xuống "cộp", đứng vững. 4 mực nhảy thử trên mái, không rung. 5 mưa gió, vẫn vững. 5,8 đến hết nền gồng nhẹ, cười. Nền chiếm một phần ba khung. D 7,8.

**础 đá kê chân cột.** Tối giản, cột gỗ đỏ to đứng trên đất. 0,6 đến 1,6 cột lún, nghiêng, mặt hoảng. 2 mực kích lên. 2,6 đến 3,4 **lăn tảng đá tròn dẹt vào dưới chân cột**. 3,6 cột thẳng băng, đá nháy đỏ, mở mắt. 4,6 mái hiên hạ xuống trên cột. 5,6 đến hết mực tựa cột. D 7,8.

**址 địa chỉ.** 0,5 đến 1,6 phong bì to, dòng cuối nháy sáng (nét gạch, số `12`). 1,8 ghim đỏ bật ra. 2,2 rơi xuống bản đồ to. 2,8 đến 4,2 **phóng gần dần: thành phố, phố, đúng cửa nhà số `12`**. 4,6 mực đưa thư gõ cửa. 5,4 đến hết cửa mở, nhận thư, ghim nháy trên mái. D 8.

**标 nhãn.** Ba lọ trắng đục giống hệt nhau to trên kệ. 0,5 đến 1,4 mực nếm nhầm, mặt nhăn. 1,8 / 2,8 / 3,8 **dán nhãn hình lên từng lọ: tinh thể muối, viên đường, quả ớt**, lọ nào có nhãn thì mở mắt. 4,8 lấy đúng lọ đường, uống ngon. 5,8 đến hết dán nhãn mặt cười lên mình. D 7,8.

**符 khớp nhau.** Ổ khoá to có mắt, ba chìa ba màu răng khác nhau. 0,8 chìa đỏ, kẹt, X. 1,9 chìa xanh, kẹt, X. 3 chìa vàng đưa vào, mặt cắt cho thấy **từng răng khớp đúng từng rãnh**. 3,8 xoay "tách", khoá bật, tích xanh. 5 đến hết khoá và chìa vàng nhìn nhau tim. D 7,8.

**示 chỉ cho thấy.** Bảng sơ đồ to (cây có rễ, thân, lá, quả), mực que chỉ bên trái, ba bạn ngồi dưới quay lưng nghiêng. 0,8 / 1,9 / 3 / 4,1 **chỉ tới đâu điểm ấy sáng lên**, ba cái đầu quay theo cùng lúc. 5,2 cả hình sáng. 6 đến hết một bạn chỉ lại đúng. D 7,8.

**范 mẫu mực.** Cô giáo (`cogiao`) trên bục, ba trò dưới. 0,6 đến 2 **cô làm mẫu một thế múa thật chuẩn, khung nét đứt đỏ ôm dáng**. 2,4 đến 3,6 ba trò làm theo, khung ấy trượt xuống ướm từng trò: vừa khít. 4 thế thứ hai. 5,6 đến hết trò cuối lệch một tua, cô chỉnh, khớp. D 8.

**模 khuôn.** Khuôn gỗ to hình hoa có mắt. 0,6 ấn bột. 1,4 gõ "cộp", **rơi ra bánh trung thu hình hoa**. 2,4 ấn tiếp, cái nữa **giống y hệt**. Nhịp nhanh dần, 5 cái xếp hàng. 5 hoa văn từng cái nháy cùng lúc. 5,8 đến hết mực ấn mặt mình vào khuôn, ra bánh mặt mực. D 7,8.

**法 cách.** Bóng mắc trên cây cao. 0,6 ném giày, giày mắc luôn, X. 1,8 gậy không tới, X. 3 nghĩ, bóng đèn. 3,4 kê thang. 3,8 đến 4,6 **leo lên, lấy được bóng, tích xanh**. Góc trên ba ô nhỏ: giày X, gậy X, thang tích. 5,4 đến hết giày rơi trúng đầu. D 7,8.

## Mẻ 6: `nhom/tt-49b.js`

**规 quy tắc.** Bể bơi, bảng to ba hình: không chạy, không nhảy, không ăn (vòng đỏ gạch chéo). Mực đội mũ bơi, phao. 0,5 đến 1,2 chạy ào tới. 1,4 thấy bảng, phanh. 1,8 **hình "không chạy" nháy, mực chuyển sang đi rón rén**. 3 định nhảy, hình hai nháy, xuống thang. 4,4 cất cái bánh. 5,4 đến hết nổi lững lờ, bảng cười, tích. D 8.

**艺 nghệ thuật.** Mực giữa, bốn món bay vòng quanh: cọ, nốt nhạc, giày múa, tượng đất. Vòng quay không che mặt. 1 cọ chạm: vẽ vệt cầu vồng. 2,2 nốt nhạc: hát, sóng nốt. 3,4 giày: xoay một vòng. 4,6 đất: nặn ra tượng nhỏ. 5,6 đến hết **cả bốn cùng sáng, mực cúi chào**. D 7,8.

**技 kỹ thuật.** Mực trên xe một bánh to, **tung hứng năm quả bóng năm màu thành vòng cung đều**. 0,5 đến 5,6 đi tới, lui, thăng bằng nghiêng. Hai tua luân phiên, bóng không rơi. 2,8 qua dây thăng bằng thấp. 4,2 thêm một quả bằng đầu. 5,8 đến hết bắt gọn cả năm. D 7,8.

**籍 sách vở, thư tịch.** Thư viện cổ ánh vàng. 0,6 đến 2,6 mực **mở cuộn thẻ tre to ra ngang khung**, thẻ tre có vạch giả chữ. 3 bên cạnh chồng sách khâu gáy chỉ, từng quyển mở mắt. 3,8 thổi, bụi vàng bay. 4,6 đến hết đọc say mê, bụi vàng thành hình rồng nhỏ bay lên. D 8.

**命 mạng sống.** Màn trò chơi: nền phẳng, bậc, gai. Trên đầu mực **ba trái tim to**. 0,6 chạy, 1,4 vấp gai, một tim vỡ còn nét đứt. 2,4 **ôm chặt hai trái còn lại**, thở. 3,2 đến 4,8 đi thật cẩn thận, né búa. 5,2 nhặt được một tim, đủ ba. 6 đến hết tim đập cùng nhịp. D 8.

**怀 lòng, ôm ấp.** Tuyết nhẹ. Mèo con run giữa tuyết, mực mặc áo khoác to. 0,6 đến 1,6 thấy. 2 mở vạt áo. 2,4 đến 3 mèo chui vào. 3,2 đến 5,8 **chỉ thò mỗi cái đầu mèo trước ngực, vầng ấm vàng một miếng**, cả hai nhắm mắt. 6 đến hết mèo liếm cằm. Mực to 55%. D 7,8.

**偶 rối gỗ.** Hộp gỗ mở, rối mực gỗ nằm gấp. 0,6 bốn sợi dây kéo lên, 1 đến 2 **bật dậy từng khớp "lách cách"**: chân, thân, tua, đầu. 2,2 mở mắt. 2,8 cúi chào cứng đơ. 3,6 đến 5,2 nhảy kiểu rối, khớp tròn thấy rõ. 5,4 dây chùng, gập xuống. 6,4 đến hết một mắt hé, tự vẫy. D 7,8.

**貌 dung mạo.** Gương bầu dục to giữa khung, mực đứng trước hơi chếch. Trong gương hình mực trống trơn chưa có mặt. 0,8 mắt trái, 1,4 mắt phải, 2 miệng, 2,6 má hồng, 3,2 nơ: **từng nét hiện dần thành khuôn mặt hoàn chỉnh**. 4 đến 5,6 làm ba vẻ mặt, gương theo. 5,8 đến hết gương nháy mắt trước. D 7,8.

**样 kiểu dáng.** Tủ kính, mực đứng trên bệ xoay. 0,8 / 2 / 3,2 / 4,4 **áo đổi bốn kiểu: dài chấm đất, ngắn cũn, phồng tròn, bó sát**, mỗi kiểu một màu, một dáng đứng. Bóng nét đứt của kiểu cũ còn lại một nhịp. 5,6 đến hết bốn kiểu nhỏ hiện thành hàng, mực chọn kiểu phồng. D 7,8.

**张 giương ra.** Thuyền to nhìn ngang, buồm cuộn gọn trên cột, mực trên boong. 0,5 đến 1,2 thuyền lờ đờ. 1,4 kéo dây ba nhịp. 1,6 đến 3 **buồm bung rộng dần, căng phồng gió, chiếm nửa khung**, mắt buồm mở. 3,2 thuyền lướt, sóng rẽ. 5,4 đến hết mực ngả người trên dây. D 7,8.

**俗 phong tục.** Tết. Cửa nhà, hai câu đối đỏ (hoạ tiết vàng, không chữ), cành đào, bánh chưng. Ông bà (`ong`, `ba`) ngồi, mực con cúi chào. 0,8 **chắp hai chót tua cúi chào**, 2 nhận bao lì xì đỏ to, 3,2 bóc bánh chưng. 4,4 đến hết pháo hoa giấy, cánh đào rơi, cả nhà cười. D 8.

## Mẻ 7: `nhom/tt-50.js`

**往 đi về phía.** Ngã đường, biển hình ngọn núi, núi tím xa giữa khung. 0,6 mực nhìn biển, gật. 1,2 mũi tên đỏ chạy trước. 1,4 đến 6 **bước đi về phía núi, mũi tên nối đuôi dẫn đường, núi to dần**. Nhìn từ sau hơi chếch, mặt thấy khi ngoái. 6,2 đến hết tới chân núi, núi mở mắt chào. D 7,8.

**向 hướng về.** Năm mực hàng ngang nhìn lung tung. 1 tiếng động (vạch nổ đỏ) ở mép phải. 1,2 **cả hàng cùng quay về bên phải trong một khung hình**, mũi tên đỏ to chỉ phải. 2,8 tiếng bên trái, cùng quay trái. 4,2 tiếng phía trên, cùng ngước. 5,4 đến hết hoa hướng dương sau lưng cũng quay theo. D 7,6.

**顺 xuôi, thuận.** Sông chảy sang phải, sóng, gió vạch cùng chiều. Mực trên thuyền buồm nhỏ. 0,5 chèo vài nhát. 1,4 **buông chèo, ngồi ngả gối đầu, thuyền vẫn băng băng**, mũi tên nước, gió, thuyền cùng chiều. 3,6 cá chép bơi ngược thở hồng hộc. 5,4 đến hết lá rơi lên bụng, ngáy. D 7,8.

**逐 xua đuổi.** Vườn rau, bốn ngỗng trắng đang ăn. 0,8 chó (`cho`) xông vào. 1 đến 4,8 **chó chạy sau, ngỗng chạy trước, dồn từng con ra khỏi cổng** bên phải, đếm 4, 3, 2, 1. 5 cổng đóng "sầm". 5,6 đến hết chó ngồi ưỡn ngực, một cái lông rơi. D 8.

**消 tan biến.** Bãi cát nhìn từ trên chếch. 0,5 đến 2 mực vẽ trái tim to lên cát. 2,8 sóng tràn vào phủ hết. 3,6 đến 4,6 rút ra: **tim nhạt đi; lần hai, chỉ còn nét đứt; rồi phẳng lì**. 5,4 giữ yên bãi trống. 6 đến hết mực nhìn, nhún vai, vẽ lại. D 8.

**除 trừ bỏ.** Luống rau to, năm cây rau có mắt và bốn đám cỏ mặt xấu xen kẽ. 0,8 / 1,7 / 2,6 / 3,5 **nhổ "phựt" từng đám cỏ, ném ra ngoài khung**, chỗ trống nét đứt rồi lấp. 4,2 chỉ còn rau thẳng hàng, rau vươn vai. 5,4 đến hết tưới nước, một ngọn cỏ ló lên, liếc, tự rút xuống. D 7,8.

**失 mất.** Mực cầm bóng bay đỏ có mắt. 0,5 đến 1,2 vui. 1,4 **dây tuột khỏi chót tua**. 1,6 đến 4,4 bóng bay lên, nhỏ dần, mất hút trong mây; mực vươn, nhảy. 4,6 đến 6,2 **chót tua giơ ra trống không, hình bóng nét đứt ở chỗ cũ**. 6,4 đến hết giọt nước mắt, ngồi thụp. D 7,8.

**弃 vứt bỏ.** Ô tô đồ chơi gãy bánh có mắt, thùng rác. 0,6 đến 1,8 mực đặt nó cạnh thùng. 2,2 **quay lưng bước đi, không ngoái lại**. 2,4 đến 5 đồ chơi nhìn theo, bánh lăn ra, mưa lất phất. Mực nhỏ dần ở xa. 5,4 đến hết chỉ còn đồ chơi giữa khung, mắt ướt. D 7,8.

**舍 nỡ bỏ, nhường.** Mực lớn ôm gấu bông cũ vá có mắt, em bé (`mucbe`) chìa tua. 0,8 đưa ra. 1,2 đến 4 **em kéo, mực vẫn giữ tai gấu, tai dài ra**, mắt rưng. 4,2 hít một hơi. 4,8 **thả ra**, tai bật lại. 5,4 em ôm gấu cười. 6 đến hết mực mỉm cười, chỗ ôm còn nét đứt hình gấu. Khác 弃: ở đây có tiếc. D 8.

**遗 bỏ sót.** Trạm nghỉ, xe gia đình (`xeoto` có ghế thấy ba đầu). 0,5 đến 1,2 cả nhà lên xe. 1,6 xe chạy ra phải, **mực con cầm kem còn đứng ở trạm**. 2,4 đến 3,8 xe xa dần, trong xe ghế trống nháy nét đứt đỏ. 4 phanh "kít". 4,6 lùi vù về. 5,6 đến hết mẹ ôm chầm. D 8.

## Mẻ 8: `nhom/tt-50b.js`

**损 tổn hại.** Xe mới đỏ bóng to có mắt. 0,5 đến 1,2 mực lau, xe sáng loáng. 1,6 xe lùi, 2 **quẹt tường "kéeet"**. 2,4 **vết xước dài trắng nháy đỏ** trên sườn, xe mếu. 3,2 mực ôm đầu. 4,2 dán băng cá nhân lên vết. 5,6 đến hết xe sụt sịt, gương gãy rơi. D 7,6.

**获 đạt được.** Đảo cát, bản đồ có X, mực cầm xẻng. 0,6 đến 2,8 đào, cát bay, hố sâu dần. 3 xẻng chạm "cộp", nín. 3,6 kéo lên rương to (`ruong`). 4,4 **mở, ánh vàng, giơ cao rương**. 5,6 đến hết vàng rơi lên đầu, vẹt đậu vai. D 7,8.

**受 hứng chịu.** Mực đứng giữa. 0,6 đến 4,4 **bóng tuyết từ hai phía ném tới tấp, trúng, dính**, mực không né, tuyết đắp dày dần. 4,6 thành người tuyết chỉ còn đôi mắt chớp. 5,4 bạn cắm cà rốt làm mũi. 6 đến hết rùng mình, hắt xì, tuyết văng. Mắt luôn sạch. D 7,6.

**留 để lại.** Bàn bếp. 0,5 đến 1,2 mực ăn nửa bánh, dừng. 1,8 **đậy lồng nửa bánh, đặt tờ giấy vẽ trái tim**, hai thứ nháy đỏ. 2,8 đi ra, đóng cửa. 3,4 đồng hồ chạy, chiều xuống. 4,4 bạn áo cam về, thấy, ôm giấy. 5,4 đến hết ăn ngon lành. D 8.

**存 cất giữ.** Cây to có hốc, sóc (vẽ mới) cam. 0,6 đến 2,6 **nhặt năm hạt dẻ bỏ vào hốc**, đếm trong mặt cắt hốc. 2,8 đậy lá. 3 đến 4,6 lá rụng, tuyết phủ trắng. 4,8 sóc quàng khăn mở hốc: **năm hạt vẫn còn nguyên**, tích. 5,8 đến hết ăn một hạt, ngoài trời tuyết. D 8.

**住 sống ở.** Ngôi nhà đỏ to, hòm thư hình mực. 0,6 sáng, mực xách cặp đi ra phải. 2 trời đổi tới tối, cửa sổ tối. 2,8 mực về từ phải, qua nhà xanh lắc đầu, qua nhà vàng lắc đầu. 4 **vào đúng nhà đỏ, đèn sáng, khói bếp**. 5 đến hết nhà ôm mái ngủ, hòm thư nháy. D 8.

**居 cư trú.** Đáy biển, cua ẩn sĩ (vẽ mới, cam, có mắt) trần trụi, vỏ ốc to rỗng. 0,8 gõ thử, 1,4 chui vào, vừa. 2,2 treo rèm ở miệng ốc, 3 đặt chậu san hô, 3,8 gắn đèn lồng: **mỗi món một "tách", vỏ ốc thành nhà**. 4,6 dọn hẳn vào, vẫy qua cửa. 5,8 đến hết ngôi nhà ốc đi bộ. D 7,8.

**宿 nghỉ trọ.** Quán trọ đèn lồng, đêm, trăng. 0,6 mực lữ khách ba lô, gõ cửa. 1,4 chủ quán đưa chìa khoá to. 2 đến 4,4 **cửa sổ tầng trên sáng, mực ngủ, trăng đi qua trời**. 4,8 mặt trời lên. 5,2 trả chìa khoá. 5,8 đến hết đi tiếp trên đường, quán vẫy. Khác 住: chỉ một đêm. D 8,2.

**解 gỡ.** Tối giản. Cục nút rối to màu đỏ giữa khung, có mắt xoắn. 0,6 mực (dưới) kéo một đầu, chặt hơn. 1,6 đến 4,4 **luồn từng vòng, cứ gỡ một vòng cục nhỏ đi một nấc**, đếm ba nấc. 4,6 **bung ra, dây thẳng băng ngang khung**, mắt thở phào. 5,6 đến hết dây uốn thành nơ. D 7,8.

**绝 cắt đứt.** Hai vách núi, cầu treo gỗ nối, hai mực hai bên đang bước lại nhau. 0,5 đến 1,4 vẫy. 1,8 dây sờn, sợi cuối. 2,4 **đứt "phựt", cầu gãy đôi rơi xuống vực**. 3,4 đến 5,8 hai con lùi lại, nhìn nhau qua khoảng trống nét đứt, tua vươn không tới. 6 đến hết sương dâng. D 7,8.

## Mẻ 9: `nhom/tt-50c.js`

**化 biến hoá, tan.** Người tuyết to có mắt, khăn, mũ, mũi cà rốt; mặt trời to. 0,6 nắng lên, giọt đầu. 1,4 mũi rơi. 1,6 đến 4,8 **chảy dần, thấp dần, mắt trôi xuống**, vẫn cười. 5 chỉ còn vũng nước, mũ nổi. 5,8 vũng nước mở mắt. 6,4 đến hết hơi nước bay lên thành đám mây có mặt ấy. D 7,8.

**汇 hội tụ.** Nhìn từ trên, ba suối ba sắc xanh có mắt từ trái trên, giữa, phải trên. 0,5 đến 2,6 cùng chảy xuống. 2,8 **gặp nhau ở giữa, hoà làm một dòng sông to**, xoáy. 3,8 sông lớn chảy xuống đáy khung, mặt to vui. 5,2 đến hết mực trên thuyền giấy trôi qua. Suối to, đất phẳng. D 7,6.

**漫 tràn.** Mặt cắt phòng tắm và phòng khách, vách có cửa. 0,5 bồn đầy, vòi chảy. 1,2 **nước tràn mép bồn**, 1,6 đến 4,6 lan khắp sàn, dâng, qua cửa sang phòng khách, vịt vàng trôi theo. 3 mực ở phòng khách đọc sách, chân ướt, giật mình. 5 chạy khoá vòi. 6 đến hết ngồi trên ghế nổi, vịt đậu đầu. D 8.

**扬 tung lên.** Sân thóc vàng, mực nông dân (`nongdan`) xẻng gỗ. Gió từ trái. 0,8 / 2,4 / 4 **hất thóc lên cao, hạt vàng rơi thẳng xuống, vỏ trấu bay ngang sang phải**. Đống hạt cao dần. Hai loại hạt hai màu, to. 5,4 đến hết đống vàng đầy, trấu phủ lên con gà. D 7,8.

**映 phản chiếu.** Nửa trên bờ hồ, nửa dưới mặt nước. Mực cúi nhìn, **bóng lật ngược dưới nước làm y hệt**. 0,8 vẫy, bóng vẫy. 2 nghiêng đầu. 3 lá rơi "tõm", 3,2 đến 4,6 bóng gợn sóng méo, rồi liền lại. 5 trăng lên, trăng dưới nước. 6 đến hết bóng nháy mắt trước. D 7,8.

**激 kích động.** Chai nước ngọt to có mắt giữa khung. 0,8 mực leo thang thả viên kẹo. 1,4 im, mắt chai trợn. 1,8 bọt sôi, chai rung, phồng. 2,4 **phun cột bọt cao vút, mực bị đẩy lên đỉnh cột**. 2,6 đến 5 cưỡi trên cột bọt. 5,2 cột xẹp, rơi. 6 đến hết chai ợ, mực phủ bọt. D 7,8.

**免 miễn.** Quầy vé, mực bán vé trong ô. 0,6 người lớn trả xu, nhận vé, vào. 1,8 người thứ hai trả. 2,8 mực con đứng dưới vạch đo, giơ xu. 3,4 **nhân viên xua tua, đẩy xu lại, vé hiện số `0`**, cổng mở. 4,8 mực con nhảy chân sáo vào. 5,8 đến hết ông chú khuỵu xuống giả lùn, bị lườm. D 8.

**误 nhầm.** Phố. Bạn áo cam mũ cam quen (hiện trong bong bóng). Mực thấy bóng lưng áo cam. 0,8 đến 1,6 chạy tới. 1,8 ôm chầm từ sau. 2,6 **người ấy quay lại: ria rậm, lạ hoắc**, dấu X đỏ trên bong bóng. 3 mực đỏ bừng, bật lùi. 3,6 đến 5 cúi xin lỗi lia lịa. 5,4 đến hết bạn thật đứng cạnh cười lăn. D 7,8.

**负 gánh vác.** Bạn áo lam ngồi, chân băng trắng. 0,6 mực ghé lưng. 1,4 **cõng bạn lên**, chân mực oằn, vạch nặng. 1,8 đến 6 bước chậm, chắc, đường dốc trôi, mồ hôi; bạn che ô cho mực. 6,2 đến hết tới cổng bệnh viện, thở. Hai mặt không che nhau: bạn nhô cao hơn đầu mực, lệch sang một bên. D 8.

**企 nhón chân.** Tường gạch cao ngang giữa khung, nhìn ngang mặt cắt để thấy cả hai bên. 0,6 mực nhảy, không tới. 1,6 đến 3 **nhón hết chót chân, rướn cổ, người dài ra**, 3,2 vừa đủ lộ đôi mắt qua mép tường. 4 bên kia gánh xiếc rực rỡ. 5 chân run. 6 đến hết tuột xuống, rướn lại; vạch đỏ đo đúng tầm mắt. D 7,8.

## Mẻ 10: `nhom/tt-50d.js`

**巴 dính, bám.** Vỉa hè, kẹo cao su hồng có mắt. 0,6 mực đi tới, 1,2 giẫm. 1,6 **nhấc chân, kẹo kéo dài theo**, bật lại "tẹt". 2,8 kéo mạnh hơn, dài gấp đôi. 3,8 dùng tua gỡ, dính luôn tua. 5 cả người dính bốn dây. 5,8 đến hết kẹo ôm chân cười. D 7,6.

**凭 tựa vào.** Ban công, lan can to nháy đỏ một nhịp, hoàng hôn thành phố. 0,6 mực bước ra, 1,2 **tựa hai tua lên lan can, ngả người**, thở dài. 2 đến 6 mặt trời lặn dần, cửa sổ thành phố sáng từng ô, gió nhẹ. 4 lan can mở mắt, cùng ngắm. 6,2 đến hết trăng lên. Mực nhìn chếch ba phần tư, thấy mặt. D 7,8.

**容 chứa.** Xe con bé tí có mắt đỗ giữa. 0,6 cửa mở. 0,8 đến 5 **mực ra một, hai, năm, mười, ra mãi**, áo đủ màu, xếp hàng dài hai bên; xe phình rồi xẹp mỗi lần. Số đếm to trên xe. 5,2 cả voi (`convoi`) chui ra. 6 đến hết xe thở, bên trong hiện nét đứt rộng mênh mông. D 7,8.

**参 tham gia.** Hai bạn hai mép quay dây dài, hai bạn nhảy giữa. Mực đứng ngoài trái. 0,6 đến 2,4 nhún canh nhịp, theo dây. 2,6 **chạy vào đúng nhịp, nhảy cùng**, cả ba lên xuống đều. 3 đến 5,8 nhảy, vòng nét đứt ôm cả nhóm giờ có thêm mực. 6 đến hết dây nhanh gấp đôi, cười. D 7,8.

**复 lặp lại.** Tối giản, đồng hồ cúc cu gỗ to. 0,8 cửa mở, chim bật ra kêu, thụt vào, cửa đóng. **2,4, 4, 5,6 y hệt từng khung hình**. Vòng mũi tên đỏ quanh đồng hồ, chạy một vòng mỗi lần. Mực dưới gật đầu theo, lần thứ tư kêu trước chim. D 7,4.

**效 hiệu quả.** Áo trắng to có mắt treo dây, vết bẩn nâu to trên ngực, áo mếu. 0,6 chà bằng nước, không ra, X nhỏ. 1,8 nhỏ **đúng một giọt nước giặt xanh**. 2,2 đến 3 bọt lan, vết bẩn co lại rồi mất. 3,2 áo trắng tinh, sáng, tích xanh. 4,4 so hai ô trước, sau. 5,6 đến hết mực nhỏ thêm lên mình, thành sạch bóng. D 7,6.

**益 có ích.** Mực xanh xao, ủ rũ, cốc rau xanh to có mắt. 0,6 đến 3 uống bằng ống hút, **mức trong cốc xuống tới đâu, màu khoẻ dâng lên người tới đó**. 3,2 dấu `+` xanh bay lên quanh người. 3,8 đứng thẳng, má hồng, nhấc bổng cục đá to bằng một tua (tua vẫn thon trơn, không cơ bắp). 5,4 đến hết chạy vòng vui vẻ. D 7,6.

**反 ngược lại.** Tối giản. Hai hàng mực áo xanh đi sang phải đều bước, mũi tên xám sang phải. **Một con áo đỏ giữa đi ngược sang trái, nháy, mũi tên đỏ to ngược chiều**. 0,5 đến 5,4 lách qua từng con, các con ngoái nhìn. 5,6 cả đoàn dừng, 6 cả đoàn quay đầu đi theo; con đỏ lại quay ngược. D 7,6.
