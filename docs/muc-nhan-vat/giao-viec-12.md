# Giao việc 12: Sonnet vẽ 装 筑 建 干 (đã xong 28/12; nhóm sau xem giao-viec-13.md)

Dùng kèm phần chung của [giao-viec-11.md](giao-viec-11.md) (xuất bằng `python3 cong-cu/giao.py V13`). Khác với trước: main đã chia sẵn từng cảnh theo giây, người vẽ lo phần hình và chuyển động.

## Cách làm

1. Đọc `de-bai.md`, rồi chú thích đầu `canh.js`, rồi **chính tệp nhóm của bạn**. Hàm trong `nhom/chung.js` và `nhom/dongtu.js` thì chỉ `grep` cái cần dùng, đừng đọc hết các tệp khác.
2. **Chép nguyên khối của cảnh mẫu** main chỉ ra, đổi tên, rồi sửa. Giữ cách viết, cỡ mực, vị trí sàn, cách tay bám đồ của cảnh mẫu.
3. Làm 2 chữ đầu, chụp, **tự nhìn ảnh bằng Read** và soi theo danh sách dưới đây, sửa, chụp lại. Rồi báo cáo và dừng, chờ góp ý mới làm tiếp.
4. Không sửa cảnh đã có trong tệp. Không đụng tệp khác.

## Danh sách tự soi (soi từng ô ảnh, sai một mục là sửa)

- [ ] Che tên chữ đi, chỉ nhìn 3 ô giữa: có gọi đúng tên việc đang làm không?
- [ ] Mực cao ít nhất nửa khung. Mặt mực không bị tay hay đồ che ở bất kỳ ô nào.
- [ ] Tay mực là xúc tu trơn: không thuỳ, không ngón, không ngón cái, không vạch khớp ngón ở bất kỳ ô nào.
- [ ] Tay chạm đúng vào đồ: không lơ lửng, không xuyên qua. Đồ cầm trong tay không chìm vào thân đen.
- [ ] Vật không trôi, không nhảy giật giữa hai khung liền nhau. Chụp 8 khung cách nhau 0,1 giây ở đúng lúc chạm để kiểm.
- [ ] Đồ vật chính có mắt và có phản ứng: trước thì buồn hoặc chờ, sau thì vui.
- [ ] Nét vẽ cùng độ dày, cùng bảng màu với các cảnh đã có trong tệp. Đặt ảnh cạnh ảnh cảnh mẫu mà so.
- [ ] Không vật nào cách mép dưới 24 đơn vị, trừ nền và lúc ra vào.
- [ ] Khung lúc chữ đang chảy (`u=.35,.6,.85`) ra hình liền khối, không có mảnh lạc.
- [ ] Cuối cảnh có câu chốt vui, giữ ít nhất 1,2 giây.

## Phân cảnh: Rửa dọn, sửa, xây (`nhom/dt-xay.js`)

Mười chữ 洗 澡 擦 扫 刷 卷 修 拆 拼 造 đã duyệt, đừng sửa. Còn bốn chữ.

**装 lắp đặt.** Mẫu: 修 (bố cục, tay cầm đồ nghề) và `DO_CANH.xeDap` trong `nhom/chung.js` (chép ra rồi tách bánh trước thành mảnh riêng; hàm gốc giữ nguyên). Mực bên trái cao khoảng 60% khung, xe đạp to bên phải, quay đầu về phía mực, càng trước trống không, kê trên một thùng gỗ.
- 0 đến 0,6: xe thiếu bánh, bánh xe rời nằm trên tay mực, bánh có mắt.
- 0,6 đến 1,6: đưa bánh vào trục, "cạch", toé tia, bánh giật mình.
- 1,9 đến 3,7: cờ lê siết ốc, ba nhịp quay rồi nghỉ, thân mực nhún theo từng nhịp.
- 4,0 đến 4,4: lấy đà, quẹt bánh một cái.
- 4,4 đến 7: bánh quay vù vù, nan nhoè thành vòng, vệt gió, mắt bánh hoá xoáy. Mực reo.
- 7 đến hết: bánh chậm dần, dừng, mắt cười. D khoảng 9.

**筑 xây.** Mẫu: 卷 (mực dùng sức, vật thay đổi dần) và gạch của `墙` trong `nhom/10.js`. Mực bên trái, bức tường bên phải đã có hai hàng gạch.
- 0,5 đến 1,3: cái bay trát một dải vữa trắng xám dọc mặt hàng trên.
- 1,4 đến 2,1: đặt một viên gạch, vữa phòi ra hai bên một chút.
- 2,2 đến 2,8: cán bay gõ hai cái "cộc cộc", viên gạch nhắm tịt mắt rồi nằm khít.
- 2,9 đến 6,4: lặp lại nhanh dần, gạch thành hàng, tường cao dần tới ngang đầu mực. Phải thấy rõ từng viên được đặt.
- 6,5 đến hết: mực lau mồ hôi; tường cao hơn đầu, mực nhón chân ngó qua, viên gạch trên cùng mở mắt cười. D khoảng 9,5.
- Khác 墙 ở chỗ: ở đây nhìn thấy động tác trát, đặt, gõ.

**建 xây dựng.** Mẫu: 造 (các mảnh bay vào đúng chỗ). Ngôi nhà to ở giữa bên phải, móc cần cẩu thả từ mép trên xuống. Mực đội mũ bảo hộ vàng đứng bên trái, vẫy tay chỉ huy như cảnh sát giao thông.
- 0,4 đến 1,6: khung nhà bằng thanh gỗ dựng lên từ mặt đất, từng thanh một.
- 1,8 đến 3,2: móc cẩu thả mảng tường xuống, đung đưa nhẹ, khớp vào khung, "bụp", bụi hai bên.
- 3,5 đến 5: thả mái đỏ xuống, khớp, cả nhà lún nhẹ rồi nảy lên.
- 5,2: cửa và cửa sổ bật ra, nhà mở mắt chớp chớp.
- 5,8 đến hết: nhà cười, mực giơ hai tay, mũ nảy khỏi đầu rồi rơi lại đúng chỗ. D khoảng 9.
- Tay mực luôn ra hiệu trước rồi móc cẩu mới chạy.

**干 làm việc nặng.** Mẫu: nhân vật `congnhan` trong `nhom/4.js`. Mực công nhân ở giữa, to, hai tay nắm máy khoan bê tông cắm thẳng xuống đất.
- 0,5: nắm chặt, nhăn mặt lấy đà.
- 0,9 đến 3,2: khoan. Người rung nhanh biên độ nhỏ, mắt rung lệch nhịp với thân, mũ nảy, đá vụn văng hai bên, vết nứt lan dần dưới đất.
- 3,2 đến 3,9: dừng, thở, mồ hôi rơi.
- 4,1 đến 6,2: khoan tiếp, mạnh hơn, nứt to hơn.
- 6,3 đến hết: tắt máy, buông tay lau trán, nhưng cả người vẫn rung tiếp rồi nhỏ dần, mắt ngạc nhiên nhìn xuống, xong cười mệt. D khoảng 9.

Vẽ 装 và 筑 trước.
