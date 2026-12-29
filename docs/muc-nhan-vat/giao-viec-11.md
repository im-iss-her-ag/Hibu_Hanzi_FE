# Giao việc 11: động từ, nhóm 28 đến 39 (340 chữ, 24 người, hai đợt)

628 chữ của nhóm 1 đến 27 đã xong. 340 chữ này phải như cùng một tay với chúng.

Mỗi người đọc đề bài riêng của mình: `python3 cong-cu/giao.py V7` ghi ra `/tmp/claude-1000/s/063817514659/scratchpad/V7/de-bai.md`, gồm phần chung dưới đây, phần của riêng người ấy và nguyên văn kịch bản các chữ được giao. Không cần đọc các bản giao việc cũ.

Chia theo **sân khấu và đồ vật**, không theo số nhóm: các chữ chung một ngôi nhà, một cái giường, một sạp hàng về cùng một người, để đồ chỉ vẽ một lần và cặp chữ đối nhau khớp từng toạ độ.

| Người | Sân khấu | Chữ | Tệp | Đợt |
|---|---|---|---|---|
| V1 | Nhà đỏ, cánh cửa | 进出入回归搬访忘关寄收赔敲闯吓 | `nhom/dt-nha.js` | 1 |
| V2 | Đi trên đường | 走步跑来去到过离追跟绕逛遇碰撞 | `nhom/dt-duong.js` | 1 |
| V3 | Xe cộ, đèn đường | 行停赶乘等堵驾驶开招骑载租罚 | `nhom/dt-xe.js` | 1 |
| V4 | Nhảy, leo, lăn, trốn | 跳爬登歇飞冲滚摔退转逃躲避返 | `nhom/dt-nhay.js` | 1 |
| V5 | Nước, đêm | 游泳随救沉流漏涨冻照望喷泼闪 | `nhom/dt-nuoc.js` | 2 |
| V6 | Giường, ghế, nghỉ | 站立坐躺卧靠睡眠梦醒起休息陪候 | `nhom/dt-ngu.js` | 1 |
| V7 | Quả táo, cái hộp | 拿放挑加减摘摇助掉咬推拉堆帮 | `nhom/dt-tao.js` | 1 |
| V8 | Nâng, đưa, xách | 提抬托担扶递接换选伸取带挥移 | `nhom/dt-nang.js` | 2 |
| V9 | Đánh, chạm | 打击拍按压抓摸摩触刺杀射投挡弹 | `nhom/dt-danh.js` | 2 |
| V10 | Giấy bút | 写画描抄印签教折糊抽扔作阅赞 | `nhom/dt-giay.js` | 2 |
| V11 | Bếp, bàn ăn | 切翻烤烧燃冒尝做用分摆倒注待 | `nhom/dt-bep.js` | 1 |
| V12 | Quần áo | 挂夹穿戴脱披织编补染晒裁试缩量 | `nhom/dt-ao.js` | 1 |
| V13 | Rửa dọn, sửa, xây | 洗澡擦扫刷卷修装拆拼造建筑干 | `nhom/dt-xay.js` | 2 |
| V14 | Vườn, vòng đời | 植培播填拔采插洒养活死变生落护 | `nhom/dt-vuon.js` | 2 |
| V15 | Cái miệng | 吃喝饮含吸呼吹吐咳唱笑哈哭喂 | `nhom/dt-mieng.js` | 1 |
| V16 | Nói với nhau | 说讲谈聊话语告诉叫喊问答询介 | `nhom/dt-noi.js` | 1 |
| V17 | Nhìn, nghe, tìm | 看瞧观览见视听闻觉找寻搜查疑 | `nhom/dt-nhin.js` | 2 |
| V18 | Trong đầu, âm thanh | 想思猜懂知认识记忆感声音响迷 | `nhom/dt-oc.js` | 2 |
| V19 | Trường lớp | 学习练考算读念举绍测会比动 | `nhom/dt-truong.js` | 2 |
| V20 | Thi đấu, sân khấu | 赛赢输胜败庆玩舞演扮摄录围 | `nhom/dt-thi.js` | 1 |
| V21 | Mua bán, cho nhận | 买卖购售付借贷欠挣给送赠献骗 | `nhom/dt-mua.js` | 1 |
| V22 | Đông người | 拥集散聚排挤升降婚祝贺隔旅 | `nhom/dt-dong.js` | 2 |
| V23 | Cãi, tranh, trộm, an ủi | 骂吵辩斗战争偷抢丢拾守劝慰谢 | `nhom/dt-cai.js` | 2 |
| V24 | Lễ phép, sợi dây | 请邀迎敬握拜抱贴裹断连结振震闭 | `nhom/dt-le.js` | 2 |

<!-- CHUNG -->

## 1. Đích

App học chữ Hán cho người Việt. Bấm một chữ, **cả chữ chảy thành cảnh có mực diễn đúng nghĩa**, không chú thích. Chủ dự án mê kiểu "clean, tối giản nhưng nhìn là hiểu luôn", "vừa đơn giản nhưng rất tinh tế", và dặn: "chau chuốt chứ không qua loa, tỉ mỉ như làm video". Người chưa biết chữ, che tên đi, phải gọi đúng tên việc đang làm.

**Quyền phát triển.** "Nếu cảm giác chưa sinh động và chưa rõ nghĩa bạn có thể phát triển giúp tôi." Giữ đúng ý, đúng vật, đúng nhân vật của kịch bản; bố cục, lấy đà, câu chốt, chi tiết duyên thì mạnh dạn. Đổi gì thì ghi trong báo cáo.

## 2. Đọc, theo thứ tự

1. Hết tệp đề bài này.
2. Chú thích đầu `canh.js` (toàn bộ cú pháp cảnh), rồi `nhom/chung.js`, `nhom/netmat.js`, `nhom/dongtu.js`. **Lấy từ đây, đừng viết lại**: lần trước năm người viết lại cùng một hàm tia toé.
3. `node cong-cu/kiem.cjs ten`: hơn 460 nhân vật và đồ đã có. **Có rồi thì dùng lại.** Tìm mã của một vật: `grep -n "tênvật:" nhom/*.js`.
4. Nhìn tờ mẫu, là chuẩn phải bằng: `node cong-cu/chup.cjs ra=<thư mục tạm> "mau|c=高重春惜勇够冷忙&ta=1.5,3.4,5.4,7&nho=1|1500"`.
5. Đọc mã hai cảnh gần với phần mình nhất (mục của bạn có chỉ). **Chép cảnh gần nhất về rồi sửa, đừng dựng từ trang trắng**: nhân vật, đồ, bố cục, nhịp đã được duyệt thì giữ, chỉ viết mới phần động tác. Chỉ vẽ vật mới khi trong danh sách không có thứ nào thay được.

## 3. Động từ thì diễn thế nào

- **Một cảnh, một động tác.** Lấy đà → động tác → kết quả đứng yên cho kịp nhìn. Động tác bắt đầu trong **1,5 giây đầu** sau khi thành hình. Động tác ngắn (đánh, cắn, gõ) thì làm **hai lần**, lần hai khác lần một một chút. Kết quả giữ ít nhất 1,2 giây.
- **Người làm động từ** là con mực trơn mắt to `muctinh`, to nhất, cử động trước. Con kia mặc áo màu (`DO_THEM.aomau`), nhỏ hơn hoặc đứng xa hơn, phản ứng sau. Nhìn phản ứng là biết việc ấy tốt hay xấu. Kịch bản có vai rõ (bố, mẹ, bà, cô giáo, bác sĩ, cảnh sát) thì dùng đúng nhân vật cố định.
- **Mốc đứng yên**: có di chuyển thì phải có một vật không nhúc nhích (cây, nhà, cột) để thấy được là đang di chuyển. Còn lại gần như đứng yên.
- **Nghĩa nằm ở hướng** thì có đúng một mũi tên đỏ: thẳng `DO_CANH.muiTen`, cong `dt.muiTenTheo`. Không có gì về hướng thì đừng thêm mũi tên.
- **Nhấp nháy đỏ** theo kịch bản: cả con `dt.nhayNguoi`, một tay `dt.nhayTay`, một phần của vật `sang: nhapDo(từ, đến)`. Bắt đầu khoảng giây 1.15 hoặc đúng lúc việc xảy ra. Lúc ấy không thứ gì khác màu đỏ son, trừ mũi tên.
- **Tay mực là một cái xúc tu trơn.** Cấm mọi hình giống bàn tay người: không thuỳ, không ngón, không ngón cái, không nắm đấm có vạch khớp, kể cả khi bám mép tường hay cầm cán. Muốn nắm thì cuộn chót tua lại, muốn đỡ thì võng tua thành cái nôi (xem 有 没 拿), muốn bám thì vắt tua qua (xem 筑). Cận cảnh dùng `dt.tayTo`: `thuon` để ấn, chỉ, chạm; `xoe` (đầu tua bầu tròn, không phải xoè ngón) để vỗ, đẩy, đỡ; `quan` để cầm cán, cầm bút, cầm dây. Không dùng bàn tay người `bantay`.
- **Chữ chảy thành ai?** Thành thứ mang nghĩa: người làm động từ, hoặc vật tự đổi (nhóm 39). `than.D` nhìn riêng cái bóng đã đoán ra mới sướng.
- **Bong bóng thoại** (`dt.bongThoai`) và bong bóng nghĩ (`DO_CANH.bongNghi`) chỉ chứa **hình hoặc dấu**, không câu chữ, trừ 语.
- Đồ vật là chính thì có mắt, nó phản ứng: cái hộp bị đẩy ngửa mắt ra sau, bao cát chờ đòn. Vật bị cắt, bị ăn thì **không mắt**.
- Một chi tiết duyên mỗi cảnh, một thôi: mèo vẫn ngủ trên ghế sofa đang bị khiêng.

## 4. Bộ đồ động từ `DO_CANH.dt` (`nhom/dongtu.js`, chú thích ngay trong tệp)

`toe` tia chạm · `duongDut` đường nét đứt hiện dần (ánh nhìn, dấu đã đi, chỗ cũ) · `muiTenTheo` mũi tên cong · `bongThoai` bong bóng `noi`, `gao`, `tham` · `nhayNguoi`, `nhayTay` · `tayTo` tay cận cảnh, trả về `{ sau, truoc }` · `vetGio` vệt gió · `so` con số · `buoc` đi bộ theo mốc giờ, chân khớp quãng đường, đi xa thì nhỏ dần.

Trong `nhom/chung.js` (`DO_CANH.tien`): `E`, `hop`, `len`, `khoang`, `xung`, `rung`, `tayToi` (đưa đầu tay tới đúng một điểm), `nin`, `khuat`, `datChan`, `can`; và `muiTen`, `kinhLup`, `xeDap`. Quần áo: `DO_CANH.may`. Pháo hoa, hoa giấy: `DO_CANH.phaoHoa`, `hoaGiay`. Chữ Hán trong cảnh: `DO_CANH.chuHan`, đừng dùng `<text>`.

## 5. Phong cách

- **Mảng màu phẳng cắt như giấy**, viền mềm bằng `outline([[x, y, độ mềm], …])`, hai bên lệch nhau một chút. Không viền đen, không đổ bóng, không chuyển màu, không hoạ tiết. Một vật một màu thân, thêm 2 đến 5 mảng và vài nét trong.
- Màu trong `MAU_SAC`. Trời ngày `#a9d0e4`, đêm `#54708f` (không tối hơn), mặt trời `#f2b632`, trăng `#f7e2a4`, giọt nước `#5b9fd0`, cỏ `#a5bd8f` đậm `#5d7a4c`, đất `#9a6b45` đậm `#7a5233`, đá `#8f9592`, cát `#e6c27a`. Nền giấy kraft nên màu trắng nổi rất đẹp.
- Nền trống là mặc định. Chỉ vẽ phong cảnh khi nghĩa cần, tối đa ba lớp.
- **Con mực chính phải to**: một mình cao 55 đến 70% khung; hai con mỗi con ít nhất 40%; bốn năm con thì con chính vẫn to nhất. Mắt đọc được ở ô 360 px. Lề ít nhất 40, kể cả lúc nhảy, vung tay; chỉ ra khỏi khung khi truyện cần.
- Người thật thì da `#dc9f6e`, tóc và áo có màu, đúng từ lúc chảy. Nhóm này gần như chỉ có mực.
- **Mặt**: mắt mạnh trong `MAT` (`chat buon gian lo do long hoang tim sao xoay lua xx nhayT nhayP motT vui tron ngu`), dùng như `'2 muc mat buon 3'`. Miệng `them: ['mieng 1.2 ha 2.4 cuoi 3 0']`, khuôn `cuoi cuoito meo khoc hau ha hato luoi leluoi bi ngang rang luon 0`; chỉ có khi truyện cần, xong thì `0`. `maHong`, `nuocmat`, `mohoi`, `khoitai`, `DO_CANH.nhuom`. Thân diễn cùng mặt: vui nảy, buồn xẹp, sợ co và run, giận phồng.

## 6. Kỹ thuật

- Tất cả tính từ `t`, `ta`. Cấm `Math.random()` và biến cộng dồn: người xem kéo thanh trượt tới lui. `dung` chạy **trước** khi mực được vẽ khung ấy; muốn vẽ đè lên một phần thân thì dùng `<use href>`.
- Mọi `const` trong tệp nhóm nằm trong `{ }`. Gắn vào bảng chung bằng `Object.assign`. **Trùng tên là hỏng chữ của người khác**: tra danh sách trước khi đặt, mỗi mẻ chạy `node cong-cu/kiem.cjs`.
- `hoa` cho hoá hình giữa cảnh, nhận cả danh sách. Người nhiều màu thì `daiMau`, `san`. `rieng: 1` với `the[tên].hien` cho vai vào sau. `D` mặc định 7,9 giây; truyện nhiều bước tối đa 11.
- Tay, vật đi đường vòng, đừng xuyên qua thân. Vật cầm trong tay đừng chìm vào thân đen: đưa ra ngoài bóng người hoặc có viền giấy. Chỗ nối phải liền khối.
- Hạt, giọt, lá: tối đa khoảng 40, tạo sẵn rồi chỉ đổi `transform`. Không filter, không blur. Phải chạy 60 hình một giây.
- Đám đông: áo màu khác nhau. Mực đừng đứng đè lên cửa, thân cây, mắt của vật khác.

## 7. Những bộ dễ lẫn: phải khác nhau từ cái nhìn đầu

| Bộ | Khác nhau ở chỗ |
|---|---|
| 走 行 步 跑 | 走 thong thả qua cái cây. 行 đèn xanh, vạch qua đường. 步 chỉ thấy chân, dấu chân đỏ. 跑 đổ người, bụi, vệt gió. |
| 回 归 返 | 回 khựng nửa đường, mũi tên chữ U. 归 chiều tà, con ôm chân bố. 返 boomerang. |
| 进 入 | 进 nhà đỏ, hiện ra ở cửa sổ. 入 thanh chắn cổng công viên nâng lên. |
| 追 赶 冲 | 追 gà chạy trước. 赶 xe buýt sắp đóng cửa. 冲 cả nhóm lao lên dốc theo lá cờ. |
| 逃 躲 避 退 | 逃 song sắt, đèn pha. 躲 nấp sau cây lộ đôi mắt. 避 nghiêng né bóng. 退 giật lùi trước con chó. |
| 撞 碰 遇 | 撞 đâm cột đèn, tia to, sao quay. 碰 hai vai chạm nhẹ, xin lỗi. 遇 góc phố, "!" và cười. |
| 跟 随 | 跟 ba vịt con. 随 nằm trên lá trôi theo nước. |
| 等 候 待 | 等 trạm xe, lá đầy đầu, nhện giăng. 候 phòng khám, số 3, 4, 5. 待 rót trà bưng bánh cho khách. |
| 睡 眠 梦 醒 | 睡 bong bóng mũi. 眠 đếm cừu. 梦 bong bóng mơ to dần. 醒 bong bóng ấy vỡ. |
| 休 歇 息 | 休 bỏ cuốc, gốc cây, uống nước. 歇 tảng đá giữa dốc, xoa chân. 息 ngồi yên, hơi vào hơi ra. |
| 躺 卧 | 躺 bãi cỏ ngắm mây. 卧 giường tầng trên tàu. |
| 拿 取 | 拿 táo trên bàn. 取 máy rút tiền. |
| 挑 选 | 挑 đống táo, bỏ quả hỏng. 选 ba cái mũ, dấu tích. |
| 抱 拥 爱 | 抱 mẹ bế em bé. 拥 năm con ôm thành cụm, không trái tim. 爱 đã có. |
| 举 抬 托 提 担 | 举 một tay trong lớp. 抬 hai con khiêng sofa. 托 khay trên một tay. 提 hai xô, tay duỗi xuống. 担 đòn gánh cong. |
| 按 压 | 按 một đầu tua, nút đỏ. 压 chồng sách đè bẹp cả con. |
| 摸 摩 触 | 摸 vuốt mèo. 摩 xoa hai tay cho ấm. 触 chạm khẽ, lá cụp. |
| 摘 采 拔 拾 | 摘 một quả táo trên cành. 采 đồi chè, gùi. 拔 nhổ cà rốt, ngã ngửa. 拾 nhặt ví. |
| 扔 投 丢 | 扔 vo giấy ném bừa ra sau. 投 bóng vòng cung vào rổ. 丢 ví rơi mà không biết. |
| 挡 堵 | 挡 thủ môn. 堵 xe nối đuôi. |
| 贴 糊 | 贴 băng cá nhân. 糊 phết hồ lên khung diều. |
| 切 裁 分 | 切 dao, lát cà rốt. 裁 kéo theo nét phấn. 分 pizza bay tới bốn con. |
| 裹 卷 | 裹 quấn chăn quanh mình. 卷 cuộn thảm. |
| 堆 摆 | 堆 ném thành đống lộn xộn. 摆 đặt ngay ngắn. |
| 倒 注 | 倒 cái bình nháy, sữa đổ ào. 注 cái lọ nháy, dòng nước mảnh qua phễu. |
| 洒 泼 喷 | 洒 giọt li ti từ đầu tua. 泼 cả chậu, một mảng lớn. 喷 luồng mạnh từ miệng. |
| 织 编 | 织 khung cửi, con thoi. 编 tết tóc. |
| 建 筑 造 装 | 建 cần cẩu, nhà dựng lên. 筑 từng viên gạch. 造 tên lửa từ bản vẽ. 装 lắp bánh xe đạp. |
| 植 培 播 | 植 cây non vào hố. 培 vun gốc cho cây đứng thẳng. 播 vung hạt thành hàng. |
| 喂 养 | 喂 thìa cháo như máy bay. 养 chó con lớn dần. |
| 喝 饮 尝 吸 | 喝 cốc cạn dần. 饮 máy bán nước, lon. 尝 một giọt, nghĩ, gật. 吸 ống hút, trân châu. |
| 说 讲 谈 聊 话 | 说 một con nói ra ngoài. 讲 ông kể chuyện cho cháu. 谈 hai bộ vest, lần lượt xanh rồi vàng. 聊 theo kịch bản. 话 bong bóng có mắt chui từ miệng sang tai. |
| 告 诉 叫 喊 | 告 loa tay, mọi con quay lại. 诉 thầm bên tai. 叫 gọi, con kia vẫy. 喊 đỉnh núi, tiếng vọng. |
| 问 询 答 | 问 dấu "?" bay sang. 答 dấu tích bay về. 询 quầy "i", bản đồ. |
| 笑 哈 | 笑 miệng cong dần, mắt trăng khuyết. 哈 lăn ra đất, "HA HA". |
| 骂 吵 辩 | 骂 một con quát, con kia co rúm. 吵 hai bong bóng húc nhau. 辩 hai bục, cái cân. |
| 读 念 阅 | 读 mắt chạy theo dòng sáng. 念 chữ bay ra từ miệng. 阅 kính, chồng giấy chuyển bên. |
| 声 音 响 | 声 đêm, "cạch", tai dựng. 音 cái loa có mắt, sóng nhấp nhô. 响 điện thoại rung bần bật. |
| 看 瞧 望 观 览 视 见 | 看 bướm. 瞧 lỗ hàng rào. 望 đồi cao, cánh buồm. 观 kính lúp, kiến. 览 phòng tranh. 视 ánh tivi trên mặt. 见 bụi cây rẽ, "!". |
| 找 寻 搜 查 | 找 lục phòng, chiếc tất. 寻 tìm mèo lạc khắp phố. 搜 vali tung toé. 查 bảng danh sách, tích xanh. |
| 想 思 | 想 "..." rồi hình mẹ. 思 bánh răng quay. |
| 记 忆 忘 | 记 giấy nhớ vào ngăn kéo trong đầu. 忆 album, màu nâu cũ. 忘 chìa khoá sau cửa sổ. |
| 认 识 知 懂 | 认 gỡ râu giả. 识 nét đứt thành nét liền. 知 một con giơ tay, đèn sáng. 懂 cuộn rối duỗi thẳng. |
| 觉 感 | 觉 giọt mưa trên mũi. 感 tấm thiệp, tim sáng, mắt rưng. |
| 学 习 练 教 | 学 bắt chước buộc giày. 习 chim non tập bay. 练 kéo xà, số đếm. 教 cô cầm tay viết. |
| 写 画 描 抄 签 印 | 写 chữ 人. 画 con mèo nhảy ra. 描 đồ nét đứt. 抄 hai quyển vở. 签 chữ ký bay bướm. 印 máy in. |
| 考 试 | 考 phòng thi. 试 thử ba cái áo. |
| 量 测 | 量 thước dây quanh bụng. 测 máy đo trán "36.5". |
| 做 作 干 | 做 cái bánh. 作 nốt nhạc nhảy múa. 干 máy khoan. |
| 赛 赢 输 胜 败 | 赛 赢 输 đường đua. 胜 败 sàn đấm bốc. |
| 买 购 卖 售 | 买 卖 sạp dưa, đổi con nháy đỏ. 购 xe đẩy siêu thị. 售 kệ bánh vơi dần, lật biển. |
| 借 贷 租 | 借 quyển sách đi rồi về. 贷 ngân hàng, túi tiền to, trả từng xu. 租 xe đạp theo giờ. |
| 给 送 赠 献 | 给 một trong hai cây kem. 送 hộp quà giấu sau lưng. 赠 hộp nhỏ kèm hộp to. 献 quỳ dâng lên vua. |
| 请 邀 迎 | 请 cúi chào trước quán. 邀 hai tấm vé. 迎 sân bay, bó hoa. |
| 帮 助 救 扶 | 帮 ôm giúp nửa chồng hộp. 助 đứng lên vai. 救 phao kéo vào bờ. 扶 dìu bà. |
| 祝 贺 庆 | 祝 nâng ly. 贺 lẵng hoa khai trương. 庆 bọt phun, nhảy quanh cúp. |
| 聚 集 拥 围 | 聚 nồi lẩu. 集 bốn góc chạy vào, mũi tên. 拥 ôm. 围 vòng tròn quanh lửa. |
| 斗 战 争 抢 | 斗 đám bụi. 战 hai pháo đài. 争 giằng con gấu. 抢 giật túi chạy. |
| 关 闭 | 关 cánh cửa, gió im. 闭 mắt và miệng. |
| 落 掉 | 落 lá chao. 掉 táo rơi "bộp". |
| 震 振 | 震 nhà lắc, đất nứt. 振 một sợi dây đàn. |

**Cặp đối nhau dùng chung một khung cảnh, một hàm, từng toạ độ**: 进–出, 来–去, 拿–放, 推–拉, 加–减, 断–连, 集–散, 升–降, 寄–收, 丢–拾, 问–答, 买–卖, 赢–输, 胜–败, 梦–醒, 站–坐, 穿–脱, 活–死, 拆–拼, 倒–注. Chụp hai chữ cạnh nhau trong một tờ khi kiểm.

## 8. Nhịp làm

- Viết theo mẻ 5 chữ, chụp một tờ, sửa một lượt, chụp lại. **Mỗi mẻ hai vòng, ba là tối đa.** `node cong-cu/chup.cjs ra=<thư mục tạm> "ten|c=进出&ta=1.2,2.4,4,6&nho=1|1500" …`: `nho=1` xếp 8 ô một hàng, `u=.35,.6,.85` xem lúc chảy, `nv=ten` xem riêng nhân vật, gộp 3 đến 6 tờ một lệnh. Lỗi console tự in ra.
- **Xong mẻ đầu thì nhắn `main` đường dẫn ảnh rồi làm tiếp, không chờ.** Góp ý tới giữa chừng thì áp dụng cho cả mẻ đã làm.
- Có mười hai người cùng làm: chỉ mở trình duyệt qua `chup.cjs` (tự xếp hàng, tự đóng), mỗi lệnh dưới một phút. `kiem.cjs` báo người khác còn thiếu là bình thường.
- Vật chung ghi trong mục của từng người, "**vẽ đầu tiên**" thì vẽ trước mọi thứ khác. Cần mà chưa có thì làm chữ khác trước.
- Trước khi báo xong: quét mọi cảnh mỗi 0,05 giây, không lỗi, không số hỏng (`NaN`); mọi vật cách mép khung ít nhất 24 đơn vị trừ mảng nền và lúc ra vào.

## 9. Giới hạn

Chỉ sửa tệp của mình và thư mục tạm `/tmp/claude-1000/s/063817514659/scratchpad/<V…>/`. Cần đổi tệp khác thì nhắn `main`. Không sửa `nhom-chu.md`. Không git, không cài gói, không mạng, không artifact, không đụng `.env`, không chạy BE. Chỉ tắt tiến trình mình mở. Tự làm, không giao cho agent khác.

Báo cáo cuối, ngắn và thật: đường dẫn ảnh cả phần, tên nhân vật và đồ mới (mỗi thứ một dòng), chỗ làm khác kịch bản và vì sao, chỗ chưa ưng, dòng kết quả của `kiem.cjs`.

<!-- HET CHUNG -->

## 10. Phần riêng từng người

Chữ nào không nhắc thì theo đúng kịch bản.

### V1. Đọc mã `晚` (`nhom/19.js`, `nhacuaso`), `门 户` (`nhom/10.js`, `moCua1`), `房` (`nhom/17.js`, `cuaNgoiNha`)
- **Vẽ đầu tiên** `DO_CANH.nhaMo`: nhà đỏ có mắt, cửa mở ra thấy lòng nhà sáng vàng, cửa sổ to thấy người bên trong, người đi qua cửa thì khuất đúng mép cửa. Dùng cho 进 出 回 归 搬 访 忘 寄 收; V21, V22 cũng cần.
- 进 出: cùng nhà, cùng cửa, cùng con mực, chạy ngược nhau. 进 cuối cảnh mực ló ra cửa sổ vẫy ta. 出 mở màn ở đúng khung hình ấy.
- 入: không có nhà. Thanh chắn sọc trắng xanh (tránh đỏ) có mắt, nâng lên như gật đầu chào.
- 回: khựng lại một nhịp ở nửa đường, mắt `tron`, rồi mới quay đầu; mũi tên chữ U vẽ theo chân.
- 归: trời cam, cửa sổ vàng, `bo` xách cặp, `emtrai` lao ra ôm chân, bố loạng choạng.
- 搬: thùng to hơn người, chỉ thấy đôi mắt ló trên miệng thùng. Hai chuyến, chồng thùng trước cửa cao lên.
- 访: `ba` mở cửa, mắt cong, kéo tay vào. 忘: chìa khoá có mắt nằm trên bàn, nháy đỏ, nhìn theo ra cửa sổ.
- 关: gió lùa làm tua mực và lá bay ngang; "cạch", tất cả rũ xuống cùng một khung hình.
- 寄 收: cùng cái thùng có mắt, cùng con tem. 寄 kết thúc bằng thùng bay sang mép phải, 收 mở màn thùng tới từ mép trái.
- 赔: `quabong`, `tamkinh`; ô kính mới lắp xong mở mắt. 敲: cánh cửa to gần kín khung, ba tiếng gõ ba tia nhỏ, khe cửa hé, một con mắt.
- 闯: biển cấm vào; cửa bật tung về phía ta, ba con bên trong nhảy dựng. 吓: ga trắng hai lỗ mắt; bạn bắn lên, áo mũ ở lại không trung một nhịp.

### V2. Đọc mã `路 街` (`nhom/15.js`), `远 近` (`nhom/22b.js`), `困` xem `cotden` (`nhom/24b.js`)
- 走 跑: cùng đường, cùng cái cây `caymua`. 走 đi mất 5 giây, 跑 vụt qua trong 1,5 giây, lần hai chạy ngược lại. 跑 giữ ý bản cũ: balo đỏ nảy trên lưng, bụi sau chân.
- 步: khung hình chỉ có phần chân tua to đùng và mặt đất; đầu ở ngoài khung. Dấu chân là cụm chấm tròn của tua, dấu mới nhất nháy.
- 来 去: cùng con đường hút về chân trời, cùng con đứng gần (áo màu, quay nửa lưng). Con đi là `muctinh`, `buoc` với cỡ 0.25 ↔ 1. 来 thì tới sát, mặt gần đầy khung.
- 到: bản đồ trải phẳng (`bando` hoặc mới), ghim đỏ to có mắt; chân chạm, ghim sáng, vòng tròn loang.
- 过: bốn tảng đá có mắt, dẫm vào thì lún xuống một chút và nhăn mặt. Bờ bên kia có cây để thấy đích.
- 离: khoảng trống giữa hai con là nét đứt đỏ dài dần. 追: ba lần suýt chạm, lần cuối vồ hụt ngã sấp, gà ngoái lại.
- 跟: ba vịt con khoảng cách đều; mực dừng, ba con dồn toa vào nhau. 绕: lúc sau thân cây, lúc trước thân cây, nét đứt hình bầu dục ôm gốc.
- 逛: dãy cửa hàng trôi, món trong tủ kính ngó lại. 遇: ngôi nhà ở góc che hai con không thấy nhau, người xem thấy trước.
- 碰 撞: 碰 tia nhỏ, cả hai cúi đầu cùng lúc rồi lại cụng đầu nhẹ. 撞 cột đèn oằn, bóng đèn chớp, sao quay.

### V3. Đọc mã `车 街` (`nhom/15.js`: `xekhach`, `xeNho`), `xeoto` (`nhom/11.js`), `DO_CANH.xeDap` (`nhom/chung.js`)
- **Vẽ đầu tiên**: `dengiaothong` (đèn ba màu có mắt), `denbo` (đèn người đi bộ hình mực), `xebuyt` (to, cửa mở khép được, cửa kính thấy người ngồi), `taxi` vàng.
- 行: nhìn ngang, vạch trắng dưới chân, ô tô dừng chờ nhìn theo. 停: chân phanh cày hai vệt, tua đầu đổ về trước rồi bật lại, đứng im phăng phắc.
- 赶: bánh mì ngậm ngang miệng, lách qua khe cửa đang khép, vạt áo hoặc tua cuối kẹt lại rồi rút vào; thở phào trong cửa kính.
- 乘: nhìn xuyên thành xe, ba bốn hành khách áo màu cùng nghiêng một nhịp, cây lùi ngoài cửa.
- 等: lá phủ dần trên đầu, con nhện giăng tơ từ đầu mực sang cột biển, kim đồng hồ quay. 堵: năm xe dồn sát, còi là vạch sóng, `ocsen` thong thả vượt cả hàng.
- 驾 驶 开 là ba khung hình khác hẳn: 驾 cận vô lăng, hai `tayTo` nháy đỏ, đường qua kính lượn theo tay. 驶 nhìn ngang từ xa, cột đèn vụt lùi, đồng hồ tốc độ ở góc. 开 cánh cửa xe **mở** là khoảnh khắc chính, mực ngồi vào, nổ máy, đi.
- 招: ngoắc tay hai nhịp, taxi từ xa nháy mắt rồi tấp vào. 骑: ngựa hoá thành xe đạp liền mạch (`hoa`), mực không đổi tư thế, chỉ tròn mắt.
- 载: ba con chồng lên nhau nghiêng ngả, lốp bẹp. 租: có đồng hồ bấm giờ và tiền, khác 借. 罚: còi, tờ phạt, ví xẹp.

### V4. Đọc mã `山` (`nhom/18c.js`), `斜` (`nhom/22b.js`, `daidat`), `险` (`nhom/25c.js`), `滑` (`nhom/25b.js`)
- **Vẽ đầu tiên** `NHAN_VAT.hangrao` (hàng rào gỗ thấp, có biến thể `DO_CANH.hangRao(x, y, dài)`): V6 cần cho 眠, V17 cho 瞧.
- 跳: chậm lại ở đỉnh cú nhảy, hàng rào ngước nhìn. 爬: đoạn bò dẹt sát đất, đoạn trèo ôm thân cây nhích từng nấc, tụt một nấc rồi lại lên.
- 登 歇: cùng ngọn núi, cùng balo, cùng gậy. 登 lên tới đỉnh. 歇 dừng ở tảng đá nửa đường, xoa chân, tua chân thở phì, rồi đứng dậy đi tiếp.
- 飞: đôi cánh bật ra "phựt", vỗ thử, nhấc chân; bay lượn qua mây, chim ngoái nhìn. 冲: `DO_CANH.co` cờ dẫn đầu, năm con áo khác màu, bụi.
- 滚: mực cuộn thành quả bóng thật (`hoa`), lăn nhanh dần, cỏ dính, tới chân đồi duỗi ra, chóng mặt. 摔: đĩa bay lên nhìn rõ từng cái, cái cuối quay tít trên đất rồi mới nằm.
- 退: mặt luôn hướng về con chó `cho`, chân đi lùi; mũi tên chỉ về sau. 转: bề ngang thân co giãn như con quay, mũi tên vòng tròn, dừng thì mắt `xoay`.
- 逃: nền đêm, luồng đèn quét, bóng mực chạy; vui, không căng. 躲: con đi tìm úp mặt đếm "1, 2, 3"; sau cây chỉ còn hai con mắt đảo.
- 避: mỗi quả bóng một kiểu né; quả cuối mực ngả hẳn người ra sau như phim chậm. 返: boomerang có mắt, nét đứt vẽ vòng bay.

### V5. Đọc mã `海 河 潮` (`nhom/18b.js`, `matNuoc`, `giotNho`), `深` (`nhom/22b.js`), `光` (`nhom/18.js`); hải đăng thì vẽ mới
- 游 泳: cùng mặt nước nhìn cắt ngang. 游 lượn chữ S cùng ba con cá. 泳 dây phao phân làn, mũ, kính bơi, sải đều, chạm thành bể.
- 随: dòng nước uốn, lá uốn theo trễ một nhịp, mực trên lá nghiêng theo. 救: `xuongcuuho` hoặc phao tròn; dây căng, kéo từng nhịp vào bờ.
- 沉: chậm, nghiêng, bong bóng, chạm đáy thì cá tới ngó; mắt thuyền giấy buồn mà yên. 流: ba máng tre, chiếc lá con trôi hết ba tầng rồi lại từ đầu.
- 漏: bịt lỗ này phun lỗ kia; tay cuối cùng bịt xong thì nước phun lên từ miệng xô. 涨: ba bậc, mỗi lần nước chạm chân lại bước lên một bậc.
- 冻: băng lan từ hai bờ, khép kín giữa hồ đúng lúc con cá vừa ngoi lên, cá áp mặt nhìn. 照: hải đăng có mắt, luồng sáng tới đâu biển sáng tới đó, thuyền nhỏ vẫy.
- 望: tay che trán, nét đứt rất dài, cánh buồm bé tí ở chân trời. 闪: khoảng 12 con đom đóm, mực chộp hụt ba lần, con cuối đậu lên đầu mực.
- 喷: má phồng, luồng mực đen, cá to quờ quạng, mực chuồn. 泼: bê cả chậu, hất một cái, nước thành **một mảng** rồi mới vỡ.

### V6. Đọc mã `床` (`nhom/10.js`), `困` (`nhom/24b.js`), `夜` (`nhom/19.js`), `ghedai` (`nhom/20b.js`), `病` (`nhom/24b.js`)
- 站 坐: cùng ghế dài, cùng bốn con áo khác màu, cùng con đổi. Con đổi nháy đỏ sau khi đã đổi xong tư thế.
- 立: đứng vẹo như que kem chảy, "tuýt", bật thẳng rung một nhịp rồi cứng đơ. 靠: con kia đứng dậy đi, con này giữ dáng tựa không khí nửa giây rồi mới đổ.
- 躺: ngửa mặt, mắt mở, mây trên đầu đổi hình (thỏ, cá). 卧: toa tàu nhìn cắt ngang, trèo thang lên giường tầng, cảnh chạy ngoài cửa sổ.
- 睡 眠 梦 醒 起: cùng cái giường (`giuong`), cùng chăn, cùng chỗ. 睡 bong bóng mũi phồng xẹp. 眠 mắt mở thao láo, cừu 1, 2, 3 (`cuunho`, `hangrao` của V4), con thứ ba ngủ gật giữa cú nhảy. 梦 mây kẹo bông, `conrong`. 醒 mở màn đã có bong bóng ấy, vỡ ở giây 1.4. 起 bật dậy, chăn tung, mũi tên lên.
- 休: cuốc, mồ hôi, tới gốc cây (chữ 休 là người dựa cây). 息: nhịp thở 3 giây, ngực phồng thấy rõ, luồng hơi là dải cong mờ vào rồi ra, tối giản nhất cả nhóm.
- 陪: cửa sổ ngày sang đêm hai lượt, mực vẫn đọc, bạn đã ngủ. 候: phiếu số 5, bảng số nhảy, hai người ngồi cạnh lần lượt đứng lên đi.

### V7. Đọc mã `多 少` (`nhom/23.js`), `上 下` (`nhom/20.js`, `bancao`), `苹 树` (`canh.js`, `nhom/7.js`, `caytao`)
- **Vẽ đầu tiên** `DO_CANH.banTao`: bàn thấp và quả táo `tao` có mắt, cùng cỡ cho 拿 放 掉. V8 dùng lại.
- 拿 放: cùng bàn, chạy ngược nhau. 拿 kết thúc táo trong tay, bàn trống. 放 kết thúc táo trên bàn, tay trống xoè ra cho ta xem. Táo nhìn theo.
- 挑: bốn quả, soi từng quả, bỏ sang bên từng quả (dập, méo, sâu), quả cuối sáng lên. 加 减: dấu to bằng quả táo; 加 quả thứ ba lăn vào, 减 quả thứ ba được bế đi còn vẫy lại.
- 摘 摇 助: cùng cây táo. 摘 xoay nhẹ, cành nảy. 摇 táo rơi quanh, quả cuối trúng đầu. 助 con dưới nghiến răng run, con trên với tới, chia nhau.
- 掉: tới mép, chao, mắt táo `hoang`, rơi, "bộp", nảy một cái. 咬: miệng `hato`, "rộp", vết cắn nháy đỏ. Quả táo bị cắn không có mắt.
- 推 拉: cùng cái hộp to có mắt, cùng mặt đất có vạch để thấy nó trượt. 推 tay `xoe` áp vào hộp, chân đạp. 拉 dây căng, ngả ra sau.
- 堆: hộp đủ cỡ (`thunghang thungxanh thungvang thungnho`), chồng chênh vênh, cái cuối đặt lên thì cả đống nghiêng rồi đứng lại. 帮: chồng che kín mặt, lảo đảo; bạn đỡ nửa trên, hai con nhìn thấy nhau.

### V8. Đọc mã `重 轻` (`nhom/22b.js`), `强` (`nhom/27.js`), và `拿 放` của V7
- 提: tay duỗi dài vì nặng, nước sóng sánh, chân lạch bạch. 抬: `conmeo` vẫn ngủ trên sofa. 托: bảy cái cốc lắc cùng một nhịp, một cái suýt rơi thì khay nghiêng sang đỡ.
- 担: đòn gánh cong nhịp nhàng theo bước, hai thúng lúa. 扶: `ba` loạng choạng, mực đỡ khuỷu tay, từng bước ngắn, bà cười.
- 递: hai con ở hai bên, hai tua dâng cốc, khoảnh khắc bốn tua cùng giữ cốc, rồi buông. Mũi tên đi sang. 接: bóng vào từ ngoài khung theo đường nét đứt, chạy tới, bắt gọn, lùi một bước vì đà.
- 换: mũ đỏ, mũ xanh đổi nhau, hai mũi tên xoay vòng màu mực (không đỏ, vì có mũ đỏ). 选: tua lướt qua lướt lại, mũ nào được lướt qua thì nhổm lên hy vọng; dấu tích.
- 伸: tay dài mãi, uốn vòng qua khe tủ, tới nơi thì đầu tua sờ sờ rồi mới túm. 取: máy rút tiền có mắt, tiền thè ra như lưỡi.
- 带: ba món nhảy vào balo lần lượt, đeo lên, đi. 挥: `DO_CANH.co` cỡ lớn, vệt cờ. 移: chỗ cũ còn nét đứt hình chậu; ra nắng, cây mở mắt, vươn vai.

### V9. Đọc mã `软 硬` (`nhom/25b.js`), `球` (`nhom/11.js`), `danghita`, `DO_CANH.dt.tayTo`
- Tia chạm đúng lực: 触 không tia chỉ gợn, 按 摸 tia rất nhỏ, 拍 打 vừa, 击 to.
- 打: bóng tới, "bốp", bật ngược; lần hai mạnh hơn. 击: `DO_THEM.gangdo` (V20 vẽ), bao cát có mắt, lõm theo găng, văng ra, quay về thì mực cúi né. 拍: cận cảnh hai `tayTo` `xoe`, vỗ ba nhịp.
- 按: một đầu tua `thuon`, nút đỏ to có mắt, lún, đèn bật. 压: sách rơi lần lượt, mực thấp dần, cuối cùng dẹt như giấy, chớp mắt.
- 抓: tuột hai lần, lần ba quấn chặt bằng đầu tua `quan`. 摸: tay đi từ đầu tới đuôi mèo, lưng cong theo đúng chỗ tay. 摩: xoa nhanh, hơi ấm, áp má, má hồng.
- 触: lá cụp lan dần từng đôi từ chỗ chạm. 刺: gai nháy đỏ, tay giật lại, đầu tua mọc cục u; không máu.
- 杀: vui, muỗi ngửa bụng `xx`, chân co. 射: dây cung căng run, nín một nhịp, buông. 投: vòng cung nét đứt, vành rổ rung. 挡: bốn tua dang kín khung thành, bóng dội vào bụng. 弹: nhiều tua cùng lướt, phím lún, nốt bay.

### V10. Đọc mã `笔 纸 字` (`nhom/13.js`), `图` (`nhom/13b.js`), `巧` (`nhom/27b.js`), `印` xem `mayin` (`nhom/11.js`)
- 写 教 签 描: cùng tờ giấy to, cùng cây bút cầm bằng `tayTo` `quan`. 写 chữ 人 hai nét, đúng thứ tự, mực ướt loang nhẹ. 教 tua to của cô cầm tua nhỏ của bé viết 人, rồi thả ra, bé tự viết lại hơi méo. 签 một đường ngoằn ngoèo kéo dài, gạch chân một cái. 描 bút đi đúng trên nét đứt.
- 画: con mèo vẽ bằng vài nét, mở mắt, nhảy ra ngoài tranh, tranh trống. 抄: mắt liếc trái, bút chạy phải; vở phải y hệt, cả vết mực. 印: máy in rung, tờ nào cũng in một con mực, con cuối in lệch nhăn mặt.
- 折: gấp thật từng bước theo nét đứt, phóng đi lượn một vòng. 糊: hồ, giấy áp lên khung, miết, diều mở mắt. 抽: tờ sau trồi lên thay tờ trước, tờ có mắt ngơ ngác. 扔: ném qua vai không nhìn, đống giấy sau lưng lăn thêm một viên.
- 作: khuông nhạc trống, đặt từng nốt, đủ thì cả hàng mở mắt nhảy. 阅: kính trễ xuống, tờ bay từ chồng trái sang chồng phải. 赞: tim đỏ bay lên (không vẽ ngón cái), bé vui nảy.

### V11. Đọc mã `厨 锅` (`nhom/9.js`), `慌` (`nhom/26.js`, `bepnoi`), `甜` (`nhom/24.js`), `满` (`nhom/23.js`)
- **Vẽ đầu tiên** `DO_CANH.bep` (bếp và nồi, lửa, hơi theo mức 0 tới 1) và `NHAN_VAT.thot` (thớt). Quả, củ bị cắt không có mắt.
- 切: `dao` là mực hoá thành, có mắt, đi xuống "cộp" đều nhịp; lát đổ xuống xếp hàng. 翻: chảo hất, bánh lộn trọn một vòng, ngửa mặt vàng; lần hai cao hơn, mực ngước nhìn.
- 烧: que lửa châm vào củi, lửa bùng nháy đỏ, nước sôi nảy nắp. 燃: que diêm có mắt, lửa như mái tóc, thân ngắn dần, cuối cùng phì một làn khói và nháy mắt.
- 烤: xiên xoay, mặt thịt đổi màu, quạt phe phẩy. 冒: hơi che kín mặt mực, chỉ còn hai mắt mờ, tan ra là đĩa bánh bao. 尝: đúng một giọt, nhắm mắt, nín hai giây, gật.
- 做: ba bước rõ (nhào, nặn, lò), rồi giơ bánh. 用: tay cạy trượt hai lần, cái mở hộp nháy đỏ, xoay, nắp bật.
- 分: dao xoay bốn miếng bằng nhau, bốn miếng tách ra bay tới bốn góc. 摆: từng món đúng chỗ, đẩy đôi đũa cho thẳng, lùi ra ngắm.
- 倒 注: cùng cái bàn. 倒 bình nháy đỏ, sữa đổ mảng lớn, bắn tung. 注 lọ cổ nhỏ có phễu, dòng mảnh như sợi chỉ, lọ nháy đỏ đầy dần. 待: khách ngồi yên, đồ ăn lần lượt tới trước mặt, khách cười dần.

### V12. Đọc mã `衣 裙 帽` (`nhom/12.js`, `DO_CANH.may`), `破 净` (`nhom/25.js`), `晴` (`nhom/25c.js`, dây phơi), `美` (`nhom/27.js`, gương)
- **Vẽ đầu tiên** `DO_CANH.dayPhoi` (dây phơi hai cọc, chỗ treo tính sẵn): 夹 晒.
- 穿 脱: cùng con mực, cùng áo. 穿 đầu kẹt trong áo một nhịp, chui ra "póc", tay ra hai ống, vuốt cho phẳng. 脱 mũ, khăn, áo bông bay sang chất thành đống, thân gầy hẳn đi, nhẹ bay lên một chút.
- 戴: mũ, kính, đồng hồ, mỗi món một nhịp, bóng trong gương làm theo. 披: vung một vòng, buộc cổ, gió tới, chống nạnh.
- 挂: áo tự tay móc lên, đung đưa rồi yên. 夹: cái kẹp có mắt, há miệng ngậm; mực thử vào mũi, mắt `chat`, nước mắt. 晒: giọt thưa dần, hơi bay, áo tươi tỉnh phất phơ.
- 织: con thoi qua lại, vải hoa dài dần ra khỏi khung cửi. 编: `me` và `emgai`, ba lọn bện thật từng nhịp, buộc nơ.
- 补: `aorach` của chữ 破, miếng vá, kim đi từng mũi quanh viền, áo mở mắt cười. 染: nhúng, nhấc, áo tím, tay tím, mực nhìn tay mình.
- 裁 量: cùng thợ may (thước dây trên cổ). 裁 kéo đi đúng nét phấn, nhấc lên rơi phần thừa. 量 `mucbeo` hóp bụng, thước vòng quanh, con số nhảy; vui, không chế giễu.
- 试: rộng, chật (cúc bật "tách"), vừa. 缩: áo len to đùng hoá bé tí, mực cố chui, chỉ lọt được chóp đầu.

### V13. Đọc mã `脏 净 坏` (`nhom/25.js`: bọt, `tivi`), `墙` (`nhom/10.js`), `congnhan` (`nhom/4.js`), và `骑` của V3
- 洗: cận cảnh hai tua lấm bùn dưới vòi, bọt, nước đục chảy đi, tua bóng loáng. 澡: cả con, vòi sen, bọt như mũ, `convit` con nổi cạnh chân. 刷: miệng `rang`, bàn chải lên xuống, cười loé sáng.
- 擦: khăn đi tới đâu kính trong tới đó, lộ ra bạn mực đang vẫy bên kia. 扫: mỗi nhát chổi đống lớn thêm, hót đi, một mẩu cuối cùng trốn, chổi quay lại. 卷: cuộn thảm lăn, to dần; cuối cùng nó có mắt, chóng mặt.
- 拆 拼: cùng con robot, năm phần, cùng chỗ bày; 拼 là 拆 chạy ngược. Lúc rời thì mắt ở đầu vẫn chớp.
- 修: `tivi` của chữ 坏, mở nắp sau, vặn, vỗ một cái, sáng hình. 装: `DO_CANH.xeDap` thiếu bánh trước, lắp, siết, quay thử.
- 造: bản vẽ nét đứt xanh lam, phần thật khớp dần đúng nét, phóng lên. 建: cần cẩu thả tường, mái; nhà mở mắt. 筑: trát, đặt, gõ, hàng gạch cao dần. 干: cả người rung, mắt rung lệch nhịp, đá vụn, mồ hôi; ngừng khoan mà người vẫn rung.

### V14. Đọc mã `播 根` trong `nhom/7.js`, `生 护` cần `gamai gacon` (`nhom/17b.js`), `consau` (`nhom/5.js`), `buom` (`nhom/19.js`), `土 地` (`nhom/18c.js`)
- **Khung chung** dải đất cho 植 培 播 填 拔 洒. Cây non một mẫu, có mắt.
- 植: đặt, lấp, tưới, cây rùng mình mở mắt. 培: cây nghiêng sắp đổ, mắt hoảng, vun từng nắm, đứng thẳng, thở phào. 播: vung tay hình vòng cung, hạt rơi thành hàng đều, hạt đầu hàng nhú mầm ở cuối cảnh.
- 填: hố sâu, từng xẻng, đầy, giẫm phẳng, nhún thử. 拔: kéo ba nhịp, củ kẹt, "póc", ngã ngửa, củ to hơn người. 采: nhiều tua hái cùng lúc, búp bay vào gùi. 插: mỗi bông một dáng, bông cuối lệch, chỉnh lại. 洒: đầu tua vẩy, giọt li ti, hoa ngửa mặt đón.
- 活 死: cùng chậu, cùng chỗ, chạy ngược chiều. 活 từ xám nâu sang xanh, từ gốc lên. 死 nhẹ và buồn: cánh cuối cùng rơi, mắt `xx`, mực ngả mũ. Không đùa ở 死.
- 变: sâu → kén → bướm bằng `hoa` hai lần, kén rung trước khi nứt. 生: trứng rung ba lần, nứt, gà con thò đầu, vỏ còn trên đầu. 护: bóng cánh lớn lướt qua, gà mẹ xoè cánh, đàn con chui vào, mắt mẹ `gian`; một con chậm chân được kéo vào.
- 落: một chiếc lá vàng có mắt, chao ba nhịp, đáp êm; tối giản, không thêm gì. 养: ba việc ngắn, chó lớn từng nấc, cuối cùng to hơn mực và liếm mặt.

### V15. Đọc mã `甜 辣` (`nhom/24.js`), `饿 渴` (`nhom/24b.js`), `痛` (`nhom/24b.js`, `khoc`), `nhom/netmat.js`
- Con mực chính cao 60 đến 70% khung, miệng là vai chính. **Vẽ đầu tiên** `DO_THEM.micro` (V16, V19, V23 dùng lại).
- 吃: bát và đũa, và cơm hai miếng, nhai phồng má, hạt cơm dính mép. 喝: ngửa cổ, nước cạn dần thấy qua cốc, bụng đầy lên, "khà". 饮: máy bán nước có mắt, lon lăn "cạch", bật nắp, tu.
- 含: cục phồng ở má trái, lăn sang má phải, mắt nhìn theo. 吸: trân châu đen chạy trong ống từng viên, má hóp, viên cuối kẹt rồi "póc".
- 呼: hơi phả lên kính, kính mờ trắng, vẽ mặt cười, mặt cười nháy mắt. 吹: mỗi hơi một chùm hạt bay, còn một hạt cứng đầu. 吐: ba hạt, ba tiếng, rơi thành hàng thẳng.
- 咳: giật từng tiếng, tia nhỏ trước miệng. 唱: nốt nhạc tuôn từ miệng, đoạn cao thì nhón chân. 笑: `longvu` cù hai lần, lần đầu nín được. 哈: lăn, đập đất, "HA HA" nảy ra (được phép có chữ này).
- 哭: hai vòi nước cong, vũng dâng, vịt giấy nổi lên. 喂: `me` và `embe`, thìa lượn máy bay, ngậm "ạp", má phồng.

### V16. Đọc mã `谁` hoặc động tác `noi` (`canh.js`), `闹 静` (`nhom/25c.js`, `songAm`), `哪` (`nhom/20b.js`), `dt.bongThoai`
- Hai con mặt đối mặt, mỗi con cao trên 40% khung, bong bóng ở nửa trên. Con đang nói thì miệng mở khép, con nghe đứng yên nhìn.
- 说: mặt to, nhìn ta, bong bóng có ba vạch hiện dần từng dòng. 讲: `ong` ngồi, ba cháu ngước, trong bong bóng `contho` và `conrua` chạy thi thật. 谈: hai vest, cái bàn, xanh rồi vàng, không bao giờ cùng lúc. 聊 theo kịch bản, khác 谈 ở chỗ thoải mái, nhiều bong bóng.
- 话: bong bóng có mắt là nhân vật chính, chui ra khỏi miệng, bay, chui vào tai, con nghe rùng mình. 语: ba con, ba dòng "你好" (`chuHan`), "Hello", "Xin chào".
- 告: loa tay, sóng lan tới con nào con ấy quay đầu. 诉: ghé tai, bong bóng `tham`, con nghe tròn mắt. 叫: gọi từ xa, con kia ngoái lại vẫy.
- 喊: khum tay, sóng đi tới núi đối diện (núi có mắt), dội về làm mực bay tua ngược.
- 问 答: cùng hai con, cùng chỗ. 问 "?" to nháy đỏ bay sang, nghiêng đầu. 答 mở màn "?" vừa tới, bật dấu tích xanh bay về. 询: quầy có biển "i", bản đồ, tay chỉ, nét đứt hiện trên bản đồ.
- 介: con giữa chỉ trái, con trái gật; chỉ phải, con phải gật; hai con chào nhau qua đầu con giữa.

### V17. Đọc mã `奇` (`nhom/26b.js`, `kinhLup`), `眼` (`nhom/16b.js`), `香` (`nhom/24b.js`, làn hương), `dt.duongDut`
- Mắt là chính: đường nét đứt đi từ mắt tới vật, `chay` cho nét trôi về phía vật.
- 看: hai mắt rất to, con ngươi bám bướm, đầu lệch theo. 瞧: `hangrao` của V4, một con mắt trong lỗ đảo qua lại, bị một con mắt khác nhìn lại từ bên kia. 观: kiến đi hàng một trong kính lúp, một con dừng lại vẫy. 览: ba khung tranh, gật gù; tranh cuối là chính con mực đang xem tranh.
- 见: bụi cây rẽ, `contho`, "!" bật lên. 视: cận mặt, ánh màu đổi theo kênh, không chớp mắt. 听: tai mọc to ra (loa tua), nốt bay vào. 闻: hít, làn hương thu về, người phồng, mắt lim dim.
- 觉: rất nhẹ: một giọt trúng mũi, khựng, sờ, ngửa tay, giọt thứ hai trúng tay.
- 找: gối, gầm giường, sau tủ, mỗi chỗ một nhịp; chiếc `tat` ở ngay trên lưng mực từ đầu là câu chốt nếu hợp. 寻: tờ giấy hình mèo, đèn pin soi từng góc, mèo đi theo sau lưng. 搜: `canhsat`, `vali`, đồ tung lên, `cho` hít ra khúc xương. 查: quanh `xeoto`, ba mục ba dấu tích.
- 疑: mắt một to một nhỏ (`motT` hoặc nheo), mèo nhìn chỗ khác huýt sáo, râu còn dính vảy.

### V18. Đọc mã `愁 烦` (`nhom/26b.js`, cuộn chỉ rối), `聪` (`nhom/27b.js`, `tungan`), `DO_CANH.bongNghi`, `脑` (`nhom/16c.js`)
- 想: "..." ba nhịp, rồi `me` hiện ra vẫy, mực cười. 思: hai bánh răng trên đầu, quay khựng, rồi trơn, đi đi lại lại. 猜: hai nắm tua, nhìn trái phải, chỉ, mở ra viên kẹo.
- 懂: cuộn rối duỗi thẳng thành một nét, mắt sáng. 知: hai con lắc đầu, một con gật, đèn `bongden`. 认: râu, kính, mũ; gỡ râu; "A!", ôm. 识: nét đứt mờ thành nét liền sáng.
- 记: ngăn kéo ngay trong đầu mực, giấy hình trứng bay vào, "cạch". 忆: khung cảnh loang sang nâu cũ từ quyển album, `ong` thành bé thả diều; quay lại hiện tại, cụ mỉm cười.
- 感: `emgai` tặng `me` tấm thiệp vẽ nguệch, tim trong ngực sáng, mắt `long`.
- 声: đêm, vòng sóng từ ngoài khung vào, tai dựng, tắt hết thì vẫn nghe ngóng. 音: loa có mắt, sóng ngang cao thấp, tối giản. 响: điện thoại có mắt, nhảy trên bàn, mực bật dậy.
- 迷: mê cung nhìn từ trên, bản đồ xoay ngược, ba ngõ cụt, "?".

### V19. Đọc mã `班` (`nhom/3.js`), `truonghoc` (`nhom/17b.js`), `严 勤` (`nhom/27b.js`), `高 矮` (`nhom/22.js`, `thuoctuong`)
- 学: `bo` và `emtrai`, giày to, từng bước bố làm con làm theo trễ một nhịp, con thắt xong nhảy cẫng. 习: chim non `conchim` bé, rơi phịch hai lần, lần ba bay lên. 练: xà đơn, số 1, 2, 3 … 100, tay to dần từng nấc.
- 考: ba bàn cách xa, giám thị đi qua, đồng hồ; một con cắn bút. 举: một tay thẳng lên cao, `nhayTay`, cả lớp ngồi yên. 读 念 phải khác nhau: 读 một mình, dòng sáng theo mắt; 念 đứng giữa lớp, chữ (`chuHan`) bay từ sách qua miệng ra ngoài.
- 算: bàn tính, hạt lách cách, số bay quanh rồi xếp lại. 绍: thẻ tên, tay đặt ngực, cả lớp vỗ tay. 测: máy đo trán, "bíp", 36.5; con cuối hàng lo lắng rồi thở phào.
- 会: bàn dài, năm con, một con chỉ biểu đồ. 比: quay lưng áp vào nhau, vạch ngang đặt lên đầu, con thấp nhón chân.
- 动: bốn con đứng như tượng, 2 giây im tuyệt đối, một cái tay nhúc nhích nháy đỏ, ba con kia liếc sang.

### V20. Đọc mã `强 帅` (`nhom/27.js`), `狂` (`nhom/27b.js`, sân khấu), cúp `cupvang` (`nhom/14b.js`); đống lửa trại thì vẽ mới
- **Vẽ đầu tiên**: `DO_THEM.gangdo` (găng đấm đỏ), `DO_CANH.duongDua`, `DO_CANH.sanDau`.
- 赛 赢 输: cùng ba con áo khác màu, cùng đường đua. 赛 bám sát, đổi chỗ dẫn đầu liên tục. 赢 mở màn cắt băng đích, bục 1, cúp vàng, con thắng nháy đỏ. 输 cùng lúc ấy nhìn con cuối cùng: chạm vạch, ngồi bệt, nháy đỏ, hai con kia tới vỗ vai ở cuối.
- 胜 败: cùng sàn đấm bốc, cùng khung hình; 胜 con đeo găng được giơ tay, đèn flash. 败 con nằm đo ván, trọng tài đếm 1, 2, 3, sao quay. Vui, không đau.
- 庆: bọt phun, cả đội nhảy quanh cúp. 玩: bập bênh, bên lên bên xuống, cười. 舞: hai dải lụa vẽ vòng cong theo tay, tối giản và đẹp nhất phần này.
- 演: thỏ kéo tai mãi không hết, dài lê thê. 扮: phấn, mũi, tóc, quay ra thành hề. 摄: máy ảnh có mắt, chớp "tách", ảnh thò ra như lưỡi, trên ảnh là `bo me emtrai emgai`. 录: chấm đỏ, giờ chạy, bé nhảy trong khung ngắm.
- 围: năm con nắm tay thành vòng quanh lửa, con trước con sau rõ chiều sâu, đi vòng và nhún.

### V21. Đọc mã `商 店` (`nhom/4.js` `gianhang`, `nhom/17.js` `cuahang`), `sapqua` (`nhom/17b.js`), `钱` xem `dongxu tuitien`, `有 没` (`nhom/23.js`)
- **Khung chung** hai bên một món đồ: người làm động từ là `muctinh` nháy đỏ, bên kia mặc áo màu. Mũi tên đỏ cho hướng của món đồ.
- 买 卖: cùng sạp dưa, cùng giao dịch, từng giây như nhau; chỉ đổi con nháy đỏ, con làm trước, và hướng mũi tên. Dưa nguyên quả màu xanh để không lẫn với đỏ.
- 购: xe đẩy chất cao ngất, món trên cùng đung đưa. 售: kệ `banhmi` vơi dần, biển lật. 付: điện thoại quét, "ting", xu bay sang quầy.
- 借: sách sang rồi về, hai mũi tên nối nhau. 贷: ngân hàng có mắt, túi tiền to; rồi từng xu một quay lại, dài lê thê. 欠: ví rỗng, số âm đỏ đeo trên đầu nặng trĩu.
- 挣: ba việc nhanh, mỗi việc một xu vào heo đất, heo béo dần. 给: hai cây kem, cho một; cả hai cùng ăn. 送: hộp quà giấu sau lưng, người xem thấy trước. 赠: hộp to kèm hộp nhỏ nơ, hộp nhỏ nháy đỏ.
- 献: `vua` trên ngai, quỳ một gối, viên ngọc sáng rọi lên mặt vua. 骗: `thoivang` tróc sơn lộ đá; kẻ gian đã lẩn mất, chỉ còn râu giả rơi lại.

### V22. Đọc mã `家` (`canh.js`), `民` và `队` (`nhom/3.js`, `nhom/4.js`), `DO_CANH.hoaGiay`, `nhaMo` của V1
- 集 散: cùng năm con, cùng bốn góc, chạy ngược nhau; bốn mũi tên đỏ vào giữa hoặc ra ngoài. 拥: chạy tới, chồng thành một cụm, bẹp vào nhau, một con bé chui lên giữa; không trái tim.
- 聚: nồi lẩu, từng người nhà tới ngồi, bàn đầy, cùng gắp. 排: hàng trước quầy kem, con đầu đi, cả hàng nhích một bước đều; một con chen ngang bị nhìn.
- 挤 升 降: cùng thang máy trong suốt. 升 降 số tầng, cây và nhà ngoài kính trôi xuống hoặc lên. 挤 mặt dán bẹp vào kính, cửa khép kẹt một tua.
- 婚: váy trắng, vest, trao nhẫn, tim. 祝: nâng ly, tim, sao, cỏ bốn lá lần lượt, "keng". 贺: lẵng hoa ruy băng, cửa hàng có mắt mới khai trương.
- 隔: tường mọc từ đất lên, hai con áp tay đúng cùng một chỗ mà không thấy nhau. 旅: mực đi tại chỗ kéo `vali`, cảnh sau trôi qua ba nơi, mỗi nơi thêm một nhãn dán.

### V23. Đọc mã `恨` (`nhom/26b.js`, `tromkeo`), `怨 悲` (`nhom/26b.js`), `兵` (`nhom/4.js`), `micro` của V15
- 骂: chống nạnh, bong bóng `gao` có "@#$%!", con kia co rúm; vui. 吵: hai bong bóng cùng phồng, húc nhau, nứt. 辩: hai bục, micro, cái cân có mắt nghiêng theo người nói.
- 斗: đám bụi tròn lăn, tua, sao thò ra thụt vào. 战: hai pháo đài, bóng mực bắn cầu vồng, mũ sắt, không ai bị thương. 争: gấu bông dãn dài ra, mắt gấu ngán ngẩm.
- 丢 拾: cùng con đường, cùng cái ví có mắt. 丢 mực huýt sáo đi mất, ví nháy đỏ. 拾 mở màn ví nằm đó, con khác nhặt, chạy theo trả.
- 偷: nhón chân, rất chậm, ví rút ra từng chút, người đọc báo lật trang làm kẻ trộm đứng hình. 抢: nhanh, giật phăng, chủ túi ngã xoay.
- 守: rương khoá, giáo, trăng rồi mặt trời, mắt mở chong chong, ngáp một cái vội ngậm lại. 劝: chỉ đồng hồ, chỉ giường, bạn tắt máy đi ngủ. 慰: ngồi xuống cạnh, choàng vai, khăn, nước mắt thưa dần. 谢: nhận mũ, cúi gập, mũ lại rơi, trái tim nhỏ bay sang.

### V24. Đọc mã `请` bản cũ trong `../muc-dien/canh/h1.txt`, `青` (`nhom/21.js`, hai con chạm nhau), `daythung` (`nhom/11.js`), `好` (`nhom/27.js`), `静` (`nhom/25c.js`)
- 请: trước cửa quán có đèn lồng, cúi, một tay mời vào, khách đi qua ngó rồi rẽ vào. 邀: hai tấm vé, chìa một, bạn ngạc nhiên, gật, cùng đi. 迎: cửa sân bay, bó hoa, bạn kéo vali, chạy tới.
- 敬: cúi thấp, hai tay dâng chén, `supu` vuốt râu gật. 拜: lư hương, khói, ba lạy chậm dần đều. 握: hai vest, cận hai tua quấn nhau, lắc ba nhịp, chỗ nắm nháy đỏ.
- 抱: `me` bế `embe`, đung đưa, bé ngáp ngủ; không trái tim to. 贴: băng cá nhân, miết, thổi một cái, bé cười. 裹: quấn từng vòng thật, còn hai con mắt, run rồi thôi run.
- 断 连: cùng sợi dây có mắt (hai đầu mỗi đầu một mắt khi đứt), chạy ngược nhau. 断 sờn từng tao, nín, "phựt". 连 hai đầu tìm nhau, chạm, liền, cười. 结: dây tự vòng, luồn, siết, nút nháy đỏ.
- 振: một sợi dây đàn, gảy, vệt mờ rung hẹp dần, yên; tối giản. 震: nhà lắc, đèn đu đưa, đất nứt, mực chui gầm bàn; hết rung thì ló mắt ra.
- 闭: cận mặt, hai mắt to khép thật chậm, miệng khép như kéo khoá, đứng yên.

<!-- BAI HOC -->

## 11. Bài học từ mẻ đầu của đợt 1

Ảnh chuẩn để ngang bằng: `/tmp/claude-1000/s/063817514659/scratchpad/V15/me1.png` (吃 喝 唱 笑 哭: mực to, nền trống), `/tmp/claude-1000/s/063817514659/scratchpad/V11/me1.png` (切 翻 烧 倒 注: đồ vật và tay), `/tmp/claude-1000/s/063817514659/scratchpad/V1/a3.png` (吓: truyện hai người). Nhìn ba ảnh này trước khi vẽ.

- **Con nháy đỏ thì nháy tối thiểu 3 nhịp**, đều, không chớp một cái rồi thôi. Dùng đúng `M.son`, không để phủ lên màu khác thành hồng.
- **Không để tay vắt ngang miệng hoặc mắt.** Khum miệng, gãi đầu, dụi mắt: tay đi vòng ngoài thân, đầu tua chạm tới mép là đủ. Hai tay giơ vật lên cao thì dang ra ngoài đầu, thấy khoảng hở, đừng dính thành một khối.
- **Chân mực là 5 tua rời**, đầu tròn. Hai khối dày trông như ống quần người.
- **Không kết thúc bằng khung trống.** Mực đi ngang thì canh cho còn trong khung tới khoảng giây 7.
- Truyện hai nửa (đi rồi về, mượn rồi trả): nửa sau bắt đầu trước giây 5.
- Mũi tên đặt trên nền trống hoặc mặt đất, không đè lên người hay tường đỏ. Hai chữ đối nhau thì hai mũi tên soi gương: cùng dài, cùng cao.
- Mực sau kính vẫn đen rõ, chỉ thêm một vệt sáng chéo, không phủ lớp mờ.
- Mực dừng lại thì cách cột, cây, đèn nửa thân, đừng đè lên. Ba con trở lên thì giãn ra để thấy đủ các khuôn mặt.
- Ngồi dậy, đứng nghiêm: thân gần thẳng, hai mắt nằm ngang nhau.
- Khung trống phía trên nhiều thì phóng to cả cảnh.

**Đồ đợt 1 đã vẽ, dùng luôn** (cách dùng ghi ở đầu từng tệp):
- `nhom/dt-nha.js`: `DO_CANH.nhaMo` (nhà đỏ mở cửa, thấy người trong cửa sổ), vai `nhamo nhamovang nhamolam`.
- `nhom/dt-xe.js`: `dengiaothong denbo xebuyt taxi`, đổi trạng thái bằng `DO_CANH.xe.dat`.
- `nhom/dt-nhay.js`: `NHAN_VAT.hangrao`, `DO_CANH.hangRao(x, y, dài, { cao, kin, lo })` (có lỗ cho 瞧).
- `nhom/dt-bep.js`: `DO_CANH.bep` (`ga`, `cui`), `luaBep`, `hoiCuon`, `NHAN_VAT.thot daothai`.
- `nhom/dt-ao.js`: `DO_CANH.dayPhoi`. `nhom/dt-tao.js`: `DO_CANH.banTao`.
- `nhom/dt-mieng.js`: `DO_THEM.micro`, dùng `'micro P -34 cham'`.
- `nhom/dt-thi.js`: `DO_THEM.gangdo`, `DO_CANH.duongDua sanDau theoTay`, `NHAN_VAT.mucdua trongtai`.
- `node cong-cu/kiem.cjs ten | grep dt-` để thấy phần còn lại.
