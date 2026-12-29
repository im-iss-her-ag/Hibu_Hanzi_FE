# Giao việc 15: nhóm Nâng, đưa, xách (`nhom/dt-nang.js`), 14 chữ 提 抬 托 担 扶 递 接 换 选 伸 取 带 挥 移

Dùng cùng `de-bai.md` (xuất bằng `python3 cong-cu/giao.py V8`). Main đã chia cảnh theo giây; người vẽ lo hình và chuyển động.

**Cả nhóm là động tác tay, nên xúc tu là diễn viên chính.** Chủ dự án đã nhắc một lần: mực không mọc tay người.

## Cách làm

1. Đọc `de-bai.md` phần A và B, rồi xem lại cách làm tay trong `nhom/dt-truong.js` (`ong`, `tayVien`: tua cong rộng, không gãy khúc) và `nhom/dt-tao.js` (`tayMem`). Tệp khác chỉ `grep` cái cần. Không sửa tệp khác.
2. **Bốn kiểu tua, dùng đúng kiểu cho đúng việc:** *quấn* một vòng quanh quai, cán, dây; *võng* thành nôi để đỡ từ dưới; *áp* đầu tua bầu tròn để đẩy, đỡ bên cạnh; *móc* chót tua cong nhẹ để kéo. Viết thành hàm chung ở đầu tệp.
3. Tua to dần đều từ chót về vai. Chót tròn trơn. Không để tua gập ngược hẹp hơn bề dày của nó (sẽ gãy răng cưa): cho nó vòng rộng ra ngoài.
4. **Tối đa 3 lượt chụp mỗi chữ**, chụp gộp, thêm một tấm gộp cuối cả nhóm.
5. Làm 提 伸 trước, báo cáo rồi dừng chờ góp ý.

## Danh sách tự soi (từng ô ảnh)

- [ ] Che tên chữ đi, chỉ nhìn 3 ô giữa: có gọi đúng tên việc đang làm không?
- [ ] Không ô nào có hình giống bàn tay, ngón tay, nắm đấm.
- [ ] Tua chạm đúng vào đồ và đồ **đi theo tua** từng khung, không trượt, không lơ lửng.
- [ ] Không mắt nào bị che, ở mọi giây, kể cả mắt của đồ vật.
- [ ] Một mực đứng một mình cao từ 50% khung; hai mực thì mỗi con từ 40%. Áo khác màu, có viền sáng tách nhau.
- [ ] Vật nặng thì người chùng xuống, bước ngắn; vật nhẹ thì không.
- [ ] Vật không nhảy giật. Không vật nào cách mép dưới 24 đơn vị, trừ nền và lúc ra vào.
- [ ] Lúc chữ đang chảy (`u=.35,.6,.85`) ra hình liền khối, không có mảnh lạc.
- [ ] Câu chốt vui ở cuối giữ ít nhất 1,2 giây.

## Phân cảnh

**提 xách.** Mẫu: bước đi `dt.buoc`, sức nặng của 重 (`nhom/22b.js`). Hai xô nước xanh có mắt, quai cong, mực ở giữa hai xô.
- 0,5 đến 1,2: cúi xuống, mỗi tua quấn một vòng quanh quai xô.
- 1,3 đến 2: nhấc lên, hai tua **bị kéo dài thẳng xuống** vì nặng, mặt gồng.
- 2 đến 6: đi lạch bạch sang phải, thân lắc trái phải, nước sóng sánh, vài giọt văng, mắt xô đảo theo nhịp.
- 6,2 đến hết: đặt xuống "bụp", hai tua co lại từ từ như dây thun, thở phào cười. D khoảng 8,5.

**抬 khiêng (hai người).** Mẫu: `conmeo` (`nhom/5.js`) và 搬 (`nhom/dt-nha.js`). Sofa đỏ to ở giữa, mèo ngủ trên đó, hai mực áo xanh lá và áo vàng ở hai đầu.
- 0,5 đến 1,3: nhìn nhau, gật, cùng cúi; tua của mỗi con võng dưới gầm sofa.
- 1,4 đến 2,2: "một hai ba", nhấc lên **cùng lúc**, sofa rời đất rõ (ít nhất 70 đơn vị), bóng dưới sofa nhỏ lại.
- 2,3 đến 5,5: bước đều cùng nhịp sang một bên rồi dừng. Sofa hơi nghiêng qua lại, mèo trượt nhẹ mà vẫn ngủ.
- 5,8 đến hết: đặt xuống, mèo mở một mắt, ngáp, ngủ tiếp; hai con lau mồ hôi cười. D khoảng 8,5.

**托 nâng khay.** Một mực bồi bàn (nơ đỏ, tạp dề trắng), một tua giơ lên bên phải, chót tua **võng như cái đế** đỡ giữa đáy khay. Khay tròn, bảy cái cốc màu xếp hai tầng.
- 0,5 đến 1,2: nâng khay lên cao ngang đỉnh đầu.
- 1,3 đến 5: đi lượn sang phải rồi về, khay thăng bằng, cốc rung cùng nhịp.
- 3,2: một cốc trượt ra mép, mắt mực tròn xoe, khay nghiêng ngược lại, cốc trượt về chỗ cũ.
- 5,2 đến hết: đứng lại, cúi chào, khay vẫn phẳng, vài tia lấp lánh. D khoảng 8,5.
- Đúng **một** tua đỡ khay. Tua kia chống bên hông.

**担 gánh.** Đòn tre dài đặt trên vai, ngay dưới vành đầu, hai thúng lúa vàng treo hai đầu bằng dây, thúng có mắt. Mực đội nón lá.
- 0,5 đến 1,4: ghé vai, đứng lên, đòn cong vồng, thúng rời đất.
- 1,5 đến 6: bước đều, mỗi bước **đòn nhún cong lên xuống**, hai thúng nảy trễ một nhịp, vài hạt lúa rơi. Bờ ruộng xanh trôi về sau.
- 6,2 đến hết: hạ gánh, một con chim sẻ đậu lên thúng, cười. D khoảng 8,5.
- Đòn không đi ngang qua mắt. Một tua vịn nhẹ lên đòn.

**扶 dìu.** Mẫu: vai `ba` (`nhan-vat.js:64`) và gậy của 老 (`nhom/27.js`). Bà cụ bên phải chống gậy, mực trẻ áo xanh dương bên trái.
- 0,4 đến 1,8: bà bước loạng choạng, nghiêng dần, gậy run, giọt mồ hôi.
- 1,9 đến 2,4: mực trẻ chạy tới, một tua đỡ dưới cánh tay bà, tua kia đỡ sau lưng. Bà đứng thẳng lại.
- 2,6 đến 6: hai người đi từng bước ngắn, mực trẻ nhìn bà, giảm nhịp theo bà.
- 6,2 đến hết: bà cười, xoa đầu mực trẻ, tim nhỏ. D khoảng 9.

**递 đưa tận tay.** Mẫu: 给 (`nhom/dt-mua.js`). Hai mực đối mặt, áo cam bên trái, áo xanh lá bên phải đang khát (lưỡi thè nhẹ, mồ hôi). Cốc nước to trong suốt có mắt.
- 0,5 đến 1,6: con trái nâng cốc bằng **hai** tua, chìa ra giữa.
- 1,8 đến 3: con phải đưa hai tua tới; có **một nhịp cả bốn tua cùng đỡ cốc**, cốc đứng yên giữa khung.
- 3,2 đến 4,2: con trái buông ra lùi lại, con phải kéo cốc về. Mũi tên đỏ từ trái sang phải.
- 4,5 đến hết: con phải uống, tươi tỉnh; con trái gật đầu. D khoảng 8.
- Khác 给: nhấn vào khoảnh khắc trao tay, cận hơn.

**接 bắt lấy.** Bóng da có mắt bay vào từ góc trái trên theo đường nét đứt. Mực đứng bên phải.
- 0,4 đến 1,6: bóng bay vào, mực ngước lên, chạy lùi rồi chạy tới canh chỗ rơi.
- 1,7: hai tua võng thành cái nôi, **bắt gọn**, "bộp" tia nhỏ, người lùi một bước vì đà.
- 2,2 đến 3,5: ôm vào lòng, bóng thở phào.
- 3,8 đến 5,6: quả thứ hai bay tới cao hơn, mực nhảy lên vươn một tua, quấn được bóng.
- 6 đến hết: đứng ôm hai quả, cười. D khoảng 8.

**换 đổi.** Hai mực đứng cạnh nhau, giống hệt nhau, chỉ khác mũ: mũ đỏ bên trái, mũ xanh dương bên phải. Mũ to, kiểu lưỡi trai, có mắt.
- 0,5 đến 1,6: nhìn mũ của nhau, mắt sáng lên.
- 1,8 đến 4: cùng nhấc mũ, hai mũ đi chéo nhau theo hai vòng cung (một trên, một dưới), không chạm nhau. Hai mũi tên cong màu mực xoay vòng ở giữa phía trên.
- 4 đến 4,6: đội mũ mới, ấn nhẹ, "bụp".
- 5 đến hết: hai con ngắm nhau, xoay người khoe, cười. D khoảng 8.

**选 chọn.** Mẫu: 挑 (`nhom/dt-tao.js`). Ba mũ có mắt (đỏ, vàng, xanh lá) trên kệ gỗ thấp ở phía trước, mực đứng sau, thấy từ bụng trở lên.
- 0,5 đến 3,6: chót tua lướt từ mũ này sang mũ kia, dừng một chút trên mỗi mũ; mũ nào được chỉ thì nhổm lên, mắt sáng hy vọng, lướt qua thì xẹp xuống. Mắt mực đi theo, mặt phân vân.
- 3,8 đến 4,4: quay lại mũ vàng ở giữa, **chạm** vào nó, dấu tích xanh to hiện trên mũ, hai mũ kia mờ đi một chút.
- 4,8 đến hết: đội mũ vàng lên đầu, mũ sung sướng, mực cười. D khoảng 8.

**伸 duỗi dài.** Tủ gỗ cao gần hết khung bên phải, hộp bánh quy có mắt trên nóc. Mực bên trái, thấp hơn nóc tủ nhiều.
- 0,5 đến 1,4: nhảy với hai lần, không tới, xị mặt.
- 1,6 đến 4,6: đứng yên, một tua **dài ra từ từ như cao su**: lên thẳng, uốn một đường sóng, vượt lên trên nóc tủ. Tua mảnh dần khi dài ra. Mắt nhìn theo, má phồng gắng sức.
- 4,7 đến 5,5: chót tua sờ sờ mặt tủ, chạm hộp, quấn quanh.
- 5,6 đến hết: tua thu lại "vụt", hộp về trong lòng, mở nắp, bánh thò ra, mực vui. D khoảng 8,5.

**取 rút lấy.** Máy rút tiền to có mắt trên màn hình, chiếm nửa phải, có bàn phím và khe tiền. Mực bên trái.
- 0,5 đến 2: chót tua bấm bốn phím, mỗi phím sáng và "bíp", bốn dấu chấm hiện trên màn hình.
- 2,2 đến 3: máy rung, mắt máy đảo tròn suy nghĩ.
- 3,1 đến 4: tiền **thò ra khỏi khe như cái lưỡi**, ba tờ xanh lá.
- 4,2 đến 5: chót tua quấn tiền, kéo ra "roẹt".
- 5,2 đến hết: mực xoè ba tờ, vui; máy nháy mắt. D khoảng 8.
- Trên tờ tiền chỉ vẽ con mực và dấu tròn, không ghi mệnh giá hay tên nước.

**带 mang theo.** Cửa nhà mở bên phải, thấy trời xanh. Balo xanh ngọc to có mắt đứng mở miệng ở giữa, ba món trên sàn bên trái: ô, bình nước, điện thoại.
- 0,5 đến 4: tua lần lượt nhặt từng món thả vào balo; mỗi món "phịch", balo phồng thêm một nấc, mắt tròn.
- 4,2 đến 5: khép nắp, vòng hai quai qua người, đeo lên lưng, balo **ló ra hai bên và trên vai**.
- 5,2 đến hết: đi về phía cửa, quay lại vẫy, cán ô thò ra khỏi balo. D khoảng 8,5.

**挥 vẫy, vung.** Lá cờ đỏ trơn lớn (không ngôi sao, không biểu tượng nước nào), cán gỗ dài, mực đứng giữa, hai tua cùng quấn cán.
- 0,5 đến 1,2: nhấc cờ lên khỏi đầu.
- 1,3 đến 5,6: vung mạnh trái, phải, trái, phải, góc quét khoảng 120 độ. Vải cờ trễ và gợn sóng theo hướng vung, để lại **vệt cung mờ** phía sau. Cả người nghiêng theo.
- 5,8 đến hết: xoay một vòng trên đầu, cắm cán xuống đất, đứng hiên ngang, cờ bay. D khoảng 8.
- Cờ luôn ở trên đầu, không quét qua mặt mực.

**移 dời chỗ.** Khung chia hai: bên trái bóng râm (xanh xám), bên phải nắng vàng chéo từ cửa sổ. Chậu cây héo rũ, mắt lim dim, ở bên trái.
- 0,5 đến 1,4: mực nhìn cây, nhìn sang chỗ nắng, nảy ra ý.
- 1,6 đến 4: hai tua ôm hai bên chậu, **đẩy trượt trên sàn** sang phải. Chỗ cũ để lại **hình chậu cây bằng nét đứt trắng**; mũi tên đứt nối hai chỗ.
- 4,2 đến 6: cây trong nắng vươn lên, lá xanh lại, mở mắt.
- 6,2 đến hết: cây nở một bông hoa, mực cười; nét đứt vẫn còn ở chỗ cũ. D khoảng 8.
- Khác 搬 (chuyển nhà): ở đây chỉ một vật, đổi vị trí, còn dấu chỗ cũ.
