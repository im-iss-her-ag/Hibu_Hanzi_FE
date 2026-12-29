# Giao việc 13: nhóm Vườn (`nhom/dt-vuon.js`), 9 chữ 植 培 播 填 拔 采 插 洒 养

Dùng cùng `de-bai.md` (xuất bằng `python3 cong-cu/giao.py V14`). Trong đó còn 活 死 变 生 落 护: **bỏ qua, chưa vẽ sáu chữ này.** Main đã chia cảnh theo giây; bạn lo hình và chuyển động.

## Cách làm

1. Đọc `de-bai.md`, chú thích đầu `canh.js`, rồi `nhom/dt-xay.js` (chữ 扫, 筑) và `nhom/dt-tao.js` (`tayMem`, 拿, 摘, 拉). Tệp khác chỉ `grep` cái cần.
2. Chép nguyên khối cảnh mẫu được chỉ, đổi tên, rồi sửa. Giữ cách viết, cỡ mực, vị trí sàn.
3. Đồ dùng chung vẽ một lần ở đầu tệp: **dải đất** (nền `matDat` có sẵn, thêm luống đất nâu), **cây non** có mắt, **đống đất**, **xẻng** (chép đoạn `xeng` trong `nhom/18c.js`, khoảng dòng 188 đến 200).
4. **Tối đa 3 lượt chụp cho mỗi chữ**: lượt 1 xem cả cảnh (8 ô, `nho=1`), lượt 2 xem lại sau khi sửa (4 ô lớn), lượt 3 chỉ khi còn sai. Chụp gộp nhiều chữ trong một lệnh. Hết 3 lượt mà còn lỗi nhỏ thì ghi vào báo cáo, main tự sửa.
5. Làm 植 拔 trước, báo cáo rồi dừng chờ góp ý. Không đụng tệp khác.

## Danh sách tự soi (từng ô ảnh)

- [ ] Che tên chữ đi, chỉ nhìn 3 ô giữa: có gọi đúng tên việc đang làm không?
- [ ] Mực cao ít nhất nửa khung (养 thì ít nhất 45%). **Mặt mực không bao giờ bị tay, lá hay đồ che.**
- [ ] **Tay mực là xúc tu trơn:** không thuỳ, không ngón, không ngón cái, không nắm đấm. Dùng `DO_CANH.tayMem`. Muốn nắm thì cuộn chót tua, muốn đỡ thì võng tua.
- [ ] Đầu tua chạm đúng vào đồ, không lơ lửng, không xuyên qua. Đồ cầm trong tay nằm trên nền sáng, không chìm vào thân đen.
- [ ] Đồ chính có mắt và có phản ứng: trước thì lo hoặc ngủ, sau thì vui.
- [ ] Vật không nhảy giật giữa hai khung liền nhau.
- [ ] Không vật nào cách mép dưới 24 đơn vị, trừ nền và lúc ra vào.
- [ ] Lúc chữ đang chảy (`u=.35,.6,.85`) ra hình liền khối, không có mảnh lạc.
- [ ] Câu chốt vui ở cuối giữ ít nhất 1,2 giây.

## Bố cục chung cho 植 培 填 拔 洒

Mực bên trái, tâm x khoảng 270, đầu ở khoảng y 330, chân ở y 860. Vật chính bên phải, tâm x khoảng 700, cao 30 đến 45% khung. Mặt đất ở y khoảng 800 đến 860. Khoảng giữa để trống cho tay làm việc.

## Phân cảnh

**植 trồng cây.** Mẫu: 筑 (nhiều bước nối nhau) và `binhtuoi` trong `nhom/7.js`. Bên phải có hố, bên cạnh là đống đất nhỏ.
- 0 đến 0,8: mực ôm cây non (lá xanh, bầu rễ nâu, mắt nhắm) bằng tua võng.
- 0,8 đến 1,8: đặt cây xuống hố, cây lún nhẹ rồi nghiêng một chút.
- 2 đến 3,8: tua gạt đất vào ba nhịp, hố đầy, gốc thành mô tròn.
- 4,2 đến 5,8: bình tưới nghiêng, nước rơi xuống gốc, đất sẫm lại.
- 6 đến hết: cây rùng mình, vươn thẳng cao thêm 15%, mở mắt, bật ra hai lá mới; mực cười. D khoảng 9.
- Khác 种 (từ hạt thành cây): ở đây là cây có sẵn được đặt vào hố.

**培 vun đất.** Mẫu: 植 vừa làm. Không có hố, không có bình tưới.
- 0 đến 1,6: gió nhẹ, cây non nghiêng 25 độ, lắc lư, mắt hoảng, gốc đất thấp lép.
- 1,8 đến 5: hai tua vun đất từ hai bên vào gốc, bốn nhịp trái phải xen kẽ. Mỗi nhịp mô đất cao lên một nấc và cây thẳng thêm một phần.
- 5,2: tua vỗ mô đất hai cái, "bụp" nhỏ.
- 5,8 đến hết: gió thổi lại, cây chỉ rung nhẹ mà vẫn đứng, thở phào, mắt cười. D khoảng 8,5.

**播 gieo hạt.** Mẫu: đi bộ bằng `dt.buoc`, túi hạt vẽ theo `tuihat` trong `nhom/7.js`. Luống đất dài ngang khung, thấp, ở phía trước mực.
- 0 đến 0,6: mực đứng mép trái, túi hạt ở một tay.
- 0,7 đến 5: đi sang phải, bốn lần vung tua thành vòng cung; mỗi lần bốn hạt bay cong, rơi xuống thành hàng cách đều, bụi nhỏ, hạt nằm lại trên luống.
- 5,2 đến 6,2: mực tới bên phải, ngoái nhìn lại.
- 6,2 đến hết: mầm nhú lần lượt từ trái sang phải, mỗi mầm hai lá, mở mắt. Mực reo. D khoảng 9,5.
- Hạt to (bán kính từ 9 trở lên), màu nâu sáng, nhìn rõ khi đang bay.

**填 lấp đầy.** Mẫu: đoạn xúc đất trong `nhom/18c.js`. Vẽ **mặt cắt** đất để thấy đáy hố, hố rộng khoảng 300, sâu khoảng 170, có mắt lo lắng ở đáy.
- 0 đến 0,8: mực ngó xuống hố.
- 0,9 đến 5: năm xẻng. Mỗi xẻng: xúc ở đống bên cạnh, hất, đất rơi "bụp", mặt đất trong hố dâng một nấc. Nhanh dần. Đống đất vơi đi tương ứng. Mắt của hố dâng lên theo mặt đất.
- 5,2 đến 6,8: đất đầy có ngọn. Mực nhảy lên giẫm ba cái, mỗi cái ngọn đất lún xuống, cuối cùng phẳng ngang mặt đất.
- 7 đến hết: mực đứng trên chỗ vừa lấp, nhún thử, mắt cười hiện trên mặt đất phẳng. D khoảng 9.

**拔 nhổ.** Mẫu: 拉 (ngả người ra sau). Củ cà rốt trồng trong đất, chỉ thấy chùm lá to và chóp cam nhô lên có mắt.
- 0 đến 0,8: tua quấn quanh chùm lá.
- 0,9 đến 3,8: kéo ba nhịp, mỗi nhịp ngả xa hơn, củ nhích lên một chút rồi tụt lại, đất nứt, củ nhăn mặt bám lại. Giữa hai nhịp mực thở.
- 4 đến 4,4: giật mạnh, "póc", củ bật khỏi đất, đất văng.
- 4,4 đến 5,2: mực ngã ngửa ra sau, củ bay một vòng cung.
- 5,2 đến hết: mực ngồi bệt, củ cà rốt **to gần bằng mực** đáp xuống đứng cạnh, mắt chớp chớp, rồi cả hai cùng cười. Hố rỗng còn lại trên đất. D khoảng 9.
- Lá không được che mặt mực.

**采 hái chè.** Mẫu: 摘 và nón trong vai `dan1` (`nhom/3.js`). Đồi chè: ba luống cong màu xanh xếp lớp, đậm nhạt khác nhau. Mực đứng sau luống trước, thấy từ bụng trở lên, đội nón lá, đeo gùi tre bên vai phải, miệng gùi nhìn rõ.
- 0 đến 0,8: mực nhìn xuống, các búp chè xanh nõn nhô trên luống, vài búp có mắt.
- 0,9 đến 5,4: hai tua thay nhau, mỗi 0,35 giây hái một búp: chạm, "tách", búp bay vòng cung vào gùi. Nhanh dần. Búp trong gùi đầy dần.
- 5,6 đến hết: gùi đầy ụ, vài búp mở mắt ngó ra khỏi miệng gùi; mực đẩy nón lên, cười. D khoảng 8,5.
- Nón nằm trên mắt, không che mắt.

**插 cắm hoa.** Mẫu: 拼 (từng mảnh vào chỗ). Mực bên trái sau mặt bàn, lọ gốm xanh có mắt ở x khoảng 680, miệng lọ rộng, cao khoảng 30% khung. Năm bông nằm sẵn trên bàn: hồng đỏ, cúc trắng, hướng dương, tím, một cành lá.
- 0,5 đến 5,5: cắm từng bông. Mỗi bông: tua quấn cuống, nhấc lên cao, **cắm thẳng từ trên xuống** vào miệng lọ, "phập", lọ nhún, mắt lọ tròn. Bông xoè ra một góc riêng.
- 5,6 đến 6,6: bông cuối lệch hẳn sang bên, mực nghiêng đầu nhìn, lấy chót tua đẩy lại cho ngay.
- 6,8 đến hết: cả lọ hoa đẹp cân đối, lọ cười, vài tia lấp lánh. D khoảng 9.
- Cuống phải nằm **trong** lọ: thân lọ vẽ đè lên cuống.

**洒 vẩy nước.** Mẫu: 洗 (nước, chậu). Chậu nước nhỏ ngay cạnh mực, khóm ba bông hoa hơi rũ ở bên phải, mắt lim dim.
- 0,5 đến 1,2: nhúng đầu tua vào chậu, nước sóng sánh.
- 1,3 đến 2,4: nhấc lên, vẩy hai cái: tua quất nhanh, khoảng 14 giọt li ti bay toả hình quạt, rơi lấm tấm lên hoa và đất. Giọt chạm hoa thì bắn tia nhỏ.
- 2,6 đến 5: nhúng, vẩy lần hai và lần ba. Sau mỗi lần hoa ngẩng cao thêm.
- 5,2 đến hết: hoa xoè hết, mắt cười, còn đọng giọt long lanh; mực vẩy trúng mặt mình, nhắm tịt rồi cười. D khoảng 8,5.
- Phải thấy là **giọt rời rạc**, không phải dòng nước đổ.

**养 nuôi.** Mẫu: vai `cho` trong `nhom/5.js` (đổi cỡ bằng `lon`). Mực bên trái đứng yên một chỗ; chó bên phải lớn dần qua ba việc. Cùng một con chó, cùng vòng cổ đỏ.
- 0 đến 0,8: chó con bé xíu (cao khoảng 14% khung), mắt long lanh.
- 0,9 đến 2,6: mực đặt bát cơm xuống, chó ăn ngấu nghiến, "bụp" lớn thành 24%.
- 2,8 đến 4,6: bọt xà phòng phủ lưng chó, tua kỳ, chó rũ nước, lớn thành 36%.
- 4,8 đến 6,6: dây dắt nối từ tua tới vòng cổ, hai đứa đi tại chỗ, nền cỏ và cây trôi về sau, chó lớn thành 60%, to hơn mực.
- 6,8 đến hết: chó nhào tới liếm mặt mực hai cái, mực nhắm mắt cười, má ửng hồng, tim nhỏ bay. D khoảng 10,5.
- Mỗi lần lớn có nhún lấy đà rồi phồng ra, không đổi cỡ đột ngột. Chó đứng trên cùng một mặt đất, không che mặt mực, kể cả lúc liếm (lưỡi chạm má, không trùm mặt).
