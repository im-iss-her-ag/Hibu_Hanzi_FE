# Giao việc 14: nhóm Trường lớp (`nhom/dt-truong.js`), 11 chữ 学 习 练 考 算 读 念 举 测 比 动

Dùng cùng `de-bai.md` (xuất bằng `python3 cong-cu/giao.py V19`). Trong đó còn 绍 会: **bỏ qua, chưa vẽ hai chữ này.** Main đã chia cảnh theo giây; người vẽ lo hình và chuyển động.

## Cách làm

1. Đọc `de-bai.md`, chú thích đầu `canh.js`, rồi `nhom/dt-vuon.js` (cách viết, tay, mắt đồ vật: cùng một người vẽ). Tệp khác chỉ `grep` cái cần.
2. Chép nguyên khối cảnh mẫu được chỉ, đổi tên, rồi sửa. **Không sửa tệp khác**, kể cả khi mượn đồ của tệp đó.
3. Đồ dùng chung vẽ một lần ở đầu tệp: **phòng học** (tường kem, sàn gỗ, bảng xanh gỗ nâu như 严), **bàn học** nhỏ, **quyển sách mở** nhìn từ phía người đọc.
4. **Tối đa 3 lượt chụp mỗi chữ**, chụp gộp. Sau lần sửa cuối phải nhìn lại một tấm gộp cả nhóm, tấm này không tính vào 3 lượt.
5. Làm 读 念 trước (hai chữ dễ lẫn nhất), báo cáo rồi dừng chờ góp ý.

## Danh sách tự soi (từng ô ảnh)

- [ ] Che tên chữ đi, chỉ nhìn 3 ô giữa: có gọi đúng tên việc đang làm không?
- [ ] Nhân vật chính cao ít nhất nửa khung khi đứng một mình, ít nhất 40% khi có hai con trở lên.
- [ ] **Không mắt nào bị che** bởi tay, sách, đồ vật hay con khác, ở mọi giây.
- [ ] **Tay mực là xúc tu trơn:** không thuỳ, không ngón, không nắm đấm. Đầu tua chạm đúng vào đồ.
- [ ] Mực đen đứng cạnh mực đen phải tách nhau bằng màu áo và viền sáng, không dính thành một khối.
- [ ] Mắt đồ vật màu trắng trên nền đậm. Trên nền trắng hoặc vàng thì chấm đen (xem 书, 高).
- [ ] Vật không nhảy giật giữa hai khung liền nhau. Không vật nào cách mép dưới 24 đơn vị, trừ nền và lúc ra vào.
- [ ] Chữ và số trên hình to, đọc được khi ô ảnh chỉ rộng 180 điểm ảnh.
- [ ] Lúc chữ đang chảy (`u=.35,.6,.85`) ra hình liền khối, không có mảnh lạc.
- [ ] Câu chốt vui ở cuối giữ ít nhất 1,2 giây.

## Phân cảnh

**读 đọc (đọc thầm, một mình).** Mẫu: 勤 (mực sau bàn, sách mở). Một con mực cao khoảng 60% khung, sau mặt bàn. Quyển sách to dựng nghiêng phía dưới mặt, trang quay về phía người xem, mỗi trang ba dòng gạch xám.
- 0,6 đến 5,6: mắt mực đưa trái sang phải theo từng dòng; dòng đang đọc sáng vàng dần từ trái sang phải đúng chỗ mắt nhìn. Hết ba dòng thì nhảy sang trang bên.
- 5,8: chót tua lật một trang, tờ giấy cong qua.
- 6,3 đến hết: đọc một dòng nữa, mắt sáng lên, bóng đèn hoặc ngôi sao nhỏ trên đầu, cười. D khoảng 8,5.
- Miệng **khép** suốt cảnh. Không có chữ nào bay ra.

**念 đọc thành tiếng.** Mẫu: 唱 (miệng mở theo nhịp, thứ bay ra từ miệng). Mực con áo cam đứng giữa, cao khoảng 55% khung, một tua cầm sách mở bên trái ngang ngực, thấp hơn miệng. Dưới cùng là chỏm đầu của ba bạn ngồi nghe, thấy cả mắt.
- 0,5 đến 6,5: miệng mở khép rõ. Sáu chữ Hán to (`DO_CANH.chuHan`: 大 小 上 下 天 人), từng chữ một: nhấc khỏi trang sách, bay cong vào miệng, rồi từ miệng bay ra to dần về bên phải và tan. Ba vạch âm thanh cạnh miệng theo mỗi tiếng.
- 6,6 đến hết: gập sách, cúi chào, ba bạn vỗ tua, vui. D khoảng 9.
- Khác 读: đứng trước lớp, miệng mở, chữ bay ra.

**学 học.** Mẫu: vai `bo` (`nhom/13b.js:95`) và `emtrai`. Bố bên trái (cao khoảng 55%), con bên phải (cao khoảng 38%), trước mỗi người là một chiếc giày to cùng kiểu, có mắt, dây còn thõng.
- 0,5 đến 5: ba bước, bước nào bố cũng làm trước, dừng lại, rồi con làm y hệt trễ khoảng 0,7 giây: (1) bắt chéo dây, (2) vòng một tai, (3) kéo ra thành nơ. Khi bố làm thì con **nhìn chăm chú**; khi con làm thì bố nhìn sang.
- Bước 3 của con hụt một lần (nơ xổ ra), con xị mặt, làm lại và được.
- 6 đến hết: nơ của con thắt xong, giày con cười, con nhảy cẫng hai cái, bố giơ tua xoa đầu con. D khoảng 9,5.
- Dây giày vẽ to (nét từ 12 trở lên), màu trắng trên giày đỏ.

**习 luyện tập.** Mẫu: 鸟 và `conchim` (`nhom/5.js`). Chim non: cùng con chim, nhỏ hơn, đầu to, cánh ngắn, một chỏm lông tơ. Cành cây thấp bên trái, mặt cỏ.
- 0,6 đến 2,2: vỗ cánh loạn xạ, nhấc lên được một chút, rơi "phịch", mắt xoáy, một chiếc lông bay lên.
- 2,6 đến 4,4: đứng dậy, rũ mình, mặt quyết tâm, thử lại, lên cao hơn, chao đảo, lại rơi.
- 4,8 đến hết: lấy đà chạy ba bước, vỗ đều, bay lên được, lượn một vòng rộng, vệt đường bay nét đứt, vui sướng. D khoảng 9.
- Chim cao khoảng 35 đến 40% khung. Độ cao mỗi lần thử tăng rõ rệt.

**练 rèn luyện.** Mẫu: 健 (`nhom/27.js:471`: băng đô đỏ, mồ hôi). Xà đơn cao, hai cột, mực treo bằng hai tua quấn xà, số to ở góc phải.
- 0,5 đến 3: kéo xà ba cái chậm, đầu vượt qua xà, số nhảy 1, 2, 3.
- 3 đến 6: nhanh dần, số chạy 10, 25, 50, 80, mồ hôi rơi, hai tua **to dần từng nấc**, mặt đỏ dần.
- 6 đến 6,8: cái cuối cùng chậm và rung, nghiến răng, số 99 rồi 100, "bụp" tia vàng.
- 7 đến hết: buông xà đáp xuống, gồng hai tua to tròn, cười. D khoảng 9.
- Tua to là phồng đều như bắp tay hoạt hình, đầu vẫn trơn.

**考 thi.** Mẫu: bàn và lớp của 严 (`nhom/27b.js:223`). Ba bàn học cách xa nhau, ba mực con áo xanh lá, vàng, xanh dương ngồi sau bàn, trên bàn có tờ bài. Đồng hồ tròn to treo giữa phía trên. Giám thị đeo kính đi **phía sau** hàng bàn.
- 0,5 đến 6: ba con cúi viết lia lịa, mỗi con một nhịp; kim đồng hồ quay nhanh. Giám thị đi từ trái sang phải rồi quay lại, mắt liếc xuống.
- 2,5: con giữa ngẩng lên cắn bút, giọt mồ hôi. 4,2: nó liếc sang bên, giám thị dừng ngay sau lưng, nó cúi gằm xuống.
- 6,2: chuông reo, đồng hồ rung.
- 6,6 đến hết: cả ba giơ bài lên, con giữa thở phào. D khoảng 9.
- Đầu giám thị cao hơn đầu học sinh, không bao giờ trùng khít để dính khối.

**算 tính.** Mẫu: 拼 (mực bên cạnh đồ to). Bàn tính gỗ to chiếm nửa phải, bốn cột, mỗi cột năm hạt màu, có mắt ở thanh trên. Mực bên trái.
- 0,5 đến 4,5: chót tua gảy hạt, mỗi lần một hạt trượt "cách", hạt nảy nhẹ. Mỗi lần gảy một con số bay lên và quay quanh đầu mực (7, 5, 8, 3 …), tối đa sáu số.
- 4,6 đến 5,8: các số bay thành hàng `7 + 5 + 8 =`, mực nhíu mắt nghĩ.
- 6: gảy hạt cuối, `20` hiện to màu đỏ, "ting".
- 6,3 đến hết: bàn tính cười, mực vui. D khoảng 8,5.
- Phép tính phải đúng.

**举 giơ cao.** Mẫu: 课 và `DO_CANH.dt.nhayTay`. Cận hơn: mực con áo cam ở giữa sau bàn học, cao khoảng 55% khung, hai bạn hai bên nhỏ hơn, thấp hơn. Bảng xanh có dấu `?` ở phía sau, bên trên.
- 0,5 đến 1,4: dấu `?` hiện trên bảng, hai bạn gãi đầu; mực con sáng mắt.
- 1,5: **giơ thẳng một tua lên cao**, căng hết cỡ, cao vượt hẳn đỉnh đầu.
- 1,8 đến 5: tua giơ thẳng, nhấp nháy đỏ, người nhón lên nhún nhún, nghiêng về phía trước xin được gọi.
- 5,2 đến hết: dấu `?` biến thành dấu tích xanh, hai bạn nhìn sang, mực con cười, tua vẫn giơ. D khoảng 8.

**测 đo (nhiệt độ).** Mẫu: 数 của hàng người trong 班. Mực bác sĩ (`bacsi`, `nhom/4.js`) bên trái, cao khoảng 55%, tua quấn máy đo trán hình súng nhỏ màu trắng xanh có màn hình to. Hàng ba mực con áo màu bên phải tiến dần về phía bác sĩ.
- Mỗi con khoảng 2 giây: máy đưa tới **cách trán một khoảng nhỏ**, tia đỏ ngắn, "bíp" hai vạch, số `36.5` hiện to trong bong bóng trên máy, dấu tích xanh, con đó cười và đi ra sau lưng bác sĩ hoặc ra khỏi khung.
- Con thứ ba lo lắng, toát mồ hôi, nhắm tịt mắt, máy chờ lâu hơn một chút, rồi `36.5`, thở phào, nhảy lên.
- D khoảng 9. Máy đo không che mắt con nào.

**比 so sánh.** Mẫu: 高 (`thuoctuong`, `nhom/22.js`). Hai con áo đỏ và áo xanh dương đứng giữa khung, quay lưng áp vào nhau, mỗi con nhìn ra một phía (mắt lệch hẳn về phía đó).
- 0,5 đến 1,4: hai con đi vào từ hai bên, xoay lưng, áp vào nhau.
- 1,6 đến 2,6: một thanh thước ngang có mắt từ trên hạ xuống, "cộc" lên đầu con cao, nằm ngang; khoảng hở trên đầu con thấp có mũi tên đo màu đỏ.
- 3 đến 5: con thấp liếc thấy, nhón chân, kéo dài người ra, chạm thước. Thước nghiêng, con cao liếc xuống phát hiện.
- 5,2 đến hết: con thấp xẹp về, thước nằm lại, con cao có dấu `>` hoặc vương miện nhỏ, cả hai cùng cười. D khoảng 8,5.
- Chênh lệch chiều cao rõ, khoảng 25%.

**动 cử động.** Mẫu: hàng người của 班, `DO_CANH.dt.nhayTay`. Bốn mực áo bốn màu, bốn dáng tượng buồn cười khác nhau, cao khoảng 42% khung, đứng trên bốn bệ đá thấp màu xám.
- 0,6 đến 2,6: **im tuyệt đối**, không thở, không chớp, không đung đưa (tắt mọi chuyển động nền của mực).
- 2,7 đến 5: một tua của con thứ ba ngứa ngáy, nhúc nhích, giật giật, càng lúc càng mạnh, tua đó nháy đỏ. Mặt nó cố nhịn, mồ hôi.
- 3,8: ba con kia chỉ đảo **mắt** sang nhìn, người vẫn cứng.
- 5,2 đến hết: nó mất đà, vẫy loạn cả hai tua, ngã khỏi bệ, cả bọn bật cười và cùng cử động. D khoảng 8,5.
