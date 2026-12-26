# Giao việc 9: nhóm 19 đến 22 (94 chữ, bảy người)

369 chữ của nhóm 1 đến 17 đã xong, nhóm 18 đang có người làm. 94 chữ này phải như cùng một tay với chúng. Quy ước chung nằm ở `giao-viec-3.md`; tệp này chỉ ghi phần mới.

| Người | Chữ | Tệp được sửa |
|---|---|---|
| S | 19 Mùa và buổi: 春夏秋冬季暑早晨旦午晚夜夕 (13) | `nhom/19.js` |
| T | 19 Ngày tháng, tuổi, đồng hồ: 今昨年周岁龄寿节假时点刻秒 (13) | `nhom/19b.js` |
| U | 20 Hướng, vị trí: 东西南北方上下左右前后里外 (13) | `nhom/20.js` |
| V | 20 Vị trí: 内中央间边旁底顶末这那哪 (12) | `nhom/20b.js` |
| W | 21 Màu sắc: 红黄蓝绿青紫黑白灰彩色颜 (12) | `nhom/21.js` |
| X | 22 Kích thước: 大小巨微高低矮长短宽广厚薄粗细 (15) | `nhom/22.js` |
| Y | 22 Kích thước, hình dáng: 深浅远近重轻胖瘦肥圆圈直弯曲斜平 (16) | `nhom/22b.js` |

**Mọi tệp khác không ai được sửa một dòng nào**, kể cả `nhom/18*.js` đang có người viết và `nhom/chung.js` của main. Cần gì ở đó thì nhắn `main`. Tệp của bạn đã tạo sẵn và đã được nạp.

## 1. Đọc, theo thứ tự

1. `giao-viec-3.md` mục 1 và mục 3 đến 7 (bỏ mục 2, 8): phong cách, cách diễn, cú pháp, cách chụp, giới hạn. Giới hạn ở mục 7 vẫn nguyên.
2. `giao-viec-4.md` mục 2 và 3: bài học và `DO_CANH.chuHan`. `giao-viec-5.md` mục 2: `hoa` nhiều lần, `chup.cjs` chụp song song. `giao-viec-8.md` mục 2 (bảng màu trời, đất, nước) và mục 5 (bài học).
3. **`nhom/chung.js`**: các hàm nhịp (`len`, `khoang`, `xung`, `rung`, `tayToi`, `nin`, `khuat`, `datChan`, `hop`, `E`, `can`) và đồ hay gặp (`DO_CANH.muiTen` mũi tên đỏ, `kinhLup`, `xeDap`). **Lấy từ đây, đừng viết lại.**
4. Kịch bản phần mình trong `../muc-dien/nhom-chu.md`, kèm dòng **Ý chung** của nhóm. **Chủ dự án viết rất kỹ, nên theo sát từng chữ**: đúng vật, đúng số lượng, đúng việc, đúng thứ tự.
5. Chụp và nhìn: `"mau|c=日光山村城屋院县&ta=0.3,1.6,3.4,5.4&nho=1|1500"`.
6. Đọc mã hai cảnh gần với phần mình nhất (gợi ý ở mục 3). Chú thích đầu `canh.js` là toàn bộ cú pháp.
7. `node cong-cu/kiem.cjs ten` in mọi tên đã có. **Có rồi thì dùng lại.**

## 2. Cặp chữ, bộ chữ dùng chung một khung cảnh

Bốn nhóm này sống nhờ **so sánh**: bấm chữ này rồi bấm chữ kia, người xem thấy đúng **một điểm** khác đi. Vì thế:

- Viết khung cảnh chung một lần thành hàm hoặc hằng trong tệp của mình, rồi hai chữ cùng gọi. Cùng chỗ đứng, cùng cỡ, cùng màu, cùng vật mốc, tới từng toạ độ.
- Điểm khác nhau phải thấy trong **1,5 giây đầu**, đừng để dành tới cuối.
- Chụp hai chữ cạnh nhau trong một tờ khi kiểm.

Phần cần chỉ thì nháy bằng `nhapDo`, tô `M.son` đúng hình phần ấy, bắt đầu khoảng giây 1.15. Khi có phần nháy đỏ thì không thứ gì khác trong cảnh màu đỏ son, trừ mũi tên. **Nhóm 21 không dùng nháy đỏ.**

Vật ai cũng có thể cần, người có tên vẽ **đầu tiên**: S vẽ `caymua` (cây bốn mùa) và `concu`; T vẽ `caydua`; U vẽ `DO_CANH.laban`; Người khác đang cần mà chưa có thì làm chữ khác trước, cuối cùng quay lại. `conech` (ếch) do người vẽ nhóm 18 làm, nằm trong `nhom/18b.js`; tới lúc cần mà chưa có thì tự vẽ với tên `echxanh`.

## 3. Quyết định cho từng chữ

Chữ nào không nhắc thì theo đúng kịch bản. Bạn có ý gọn hơn, rõ hơn mà vẫn đúng kịch bản thì làm và báo lại.

### S, mùa và buổi. Đọc mã `庭` (`nhom/17b.js`), `日` (`nhom/18.js`), `树` (`nhom/7.js`)
- **Khung chung** của 春 夏 秋 冬 晚 夜: nhà đỏ `ngoinha` bên trái, `caymua` có mắt bên phải, một con mực, một dải đất. Sáu cảnh cùng toạ độ. Chỉ đổi màu trời, cây và việc mực làm.
- `caymua`: cùng thân cành, bốn áo: hoa hồng, lá xanh, lá vàng cam, phủ tuyết, và trụi. Mức chuyển từ 0 tới 1 để cành trụi **bung nở** ngay trước mắt.
- 春: bung nở là khoảnh khắc chính, hoa nở lan từ gốc cành ra ngọn. 秋: lá rụng thành đống, mực lấy đà nhảy vào, lá tung. 冬: hơi thở là cụm trắng nhỏ. 夏: ve sầu mới, rung cánh từng đợt.
- 季: một cây ở giữa khung, bốn mùa nối nhau rồi quay về hoa hồng. Mỗi mùa quét từ trái sang phải như lật trang.
- 暑 khác 阳 (nhóm 18): ở đây nắng **quá** nóng. Mặt trời đỏ cam sát xuống, mực chảy nhão thành vũng như kem rồi cố gượng dậy.
- 旦: chữ 旦 vốn là 日 trên một vạch ngang. Mặt trời phải nằm đúng trên vạch, dáng y chữ; trời từ tối chuyển sang hồng.
- 晨: sương là vài dải trắng mờ trôi ngang, gà `conga` gáy trên nóc nhà đỏ. 早 là trong phòng ngủ, có đồng hồ báo thức; 晨 là ngoài trời. Đừng để hai cảnh giống nhau.
- 午: bóng dưới chân co lại thành một chấm khi mặt trời lên đỉnh, đó là điều phải thấy.
- 晚 và 夜: cùng nhà, cùng cây. 晚: đèn vàng bật, qua cửa sổ to thấy ba con mực (`bo`, `me`, `emtrai`) ăn tối. 夜: đèn tắt phụt, "zzz" bay lên từ cửa sổ, `concu` mở mắt. Nền đêm `#54708f`, đậm nhất `#3f5872`.
- 夕: bóng mực kéo dài dần là điều phải thấy.

### T, ngày tháng, tuổi, đồng hồ. Đọc mã `号` (`nhom/13b.js`, có `lichxe`), `表` (`nhom/10.js`, có `dongho`), `道` (`nhom/15.js`)
- 今 昨: cùng ba ô lịch nằm ngang ghi 14, 15, 16. Ô 14 đã gạch chéo ở **cả hai** chữ. 今 ô giữa nháy, mực chỉ xuống chân; 昨 mực đứng ô giữa, quay lưng chỉ về ô trái, ô trái nháy. Sau này sẽ có chữ 明 (ngày mai) dùng lại khung này, nên viết thành hàm `DO_CANH.baO`.
- 年: lịch có mắt, tờ bay ghi "Tháng 1" tới "Tháng 12", nhanh dần; rồi pháo hoa. 节: đèn lồng và lân, **không pháo hoa**.
- 周: bảy ô ghi T2 tới CN. Năm ô đầu mực đeo cặp (`DO_THEM.capsach`), hai ô cuối nằm ườn.
- 岁: mỗi lần thổi nến là một nhịp cao lên. 龄: bốn con từ trẻ tới già (`embe` mới ngậm ti giả, `emtrai`, `bo`, `ong`), nháy lần lượt.
- 寿: cụ râu trắng dài là `ong` thêm râu dài hơn, hoặc nhân vật mới `cuTho`; `quadao` to trong lòng; hai cháu `emtrai`, `emgai` cúi chào.
- 假: khoảnh khắc gập máy tính là bàn làm việc **chảy thành** bãi biển.
- 时 点 刻 秒 là bốn dụng cụ khác nhau từ cái bóng: đồng hồ cát, đồng hồ tròn, cũng đồng hồ tròn ấy với phần tư đỏ, đồng hồ bấm giờ. 点: kim giờ nhảy 1, 2, 3 và đúng từng ấy vòng âm lan ra; tua mực giơ lên 1, 2, 3 cái. 刻: kim dài từ 12 tới 3, phần tư tô đỏ theo kim rồi nháy.

### U, hướng và vị trí. Đọc mã `国`, `县` (`nhom/17b.js`), `桌` (`nhom/10.js`), `房` (`nhom/17.js`)
- `DO_CANH.laban`: la bàn tròn to giữa khung, bốn phần, ghi đủ chữ **Bắc** trên, **Đông** phải, **Nam** dưới, **Tây** trái (chữ Việt, phông của app), kim là mũi tên đỏ quay từ tâm. Kim lắc qua lắc lại rồi mới đứng, phần được chỉ sáng lên. Mắt la bàn ở quanh tâm, không bị kim che.
- 东 西 南 北 cùng la bàn, cùng kim, khác hướng và khác thứ ở hướng đó. Vật ở hướng đó phải nằm trọn trong khung: thu la bàn lại cho đủ chỗ. 西: mặt trời đỏ cam chìm dần. 北: con mực vẫy tay, thêm mũ len và vài bông tuyết cho cân với con mực kính râm cạnh `caydua` ở 南.
- 方: mực đứng giữa la bàn, quay người theo kim: bắc, đông, nam, tây.
- 上 下: cùng cái bàn, cùng con mực. 前 后: cùng `ngoinha`. 后: mực vươn cổ cho đầu nhô khỏi mái, mực thì dài ra được. 里 外: cùng cái hộp trong suốt `hopkinh`; ở trong thì có mặt kính phủ nhẹ lên người.
- 左 右: mực **quay lưng** (không thấy mắt) thì trái phải của mực mới trùng trái phải của người xem. Cho mực nhìn ta một nhịp, rồi xoay lưng lại, mới giơ tay. Cuối cảnh ngoái đầu lại nhìn ta.

### V, vị trí. Đọc mã `脾` (tấm phim X quang, `nhom/16.js`), `水` (`nhom/18b.js`), `间` cần nhà thì xem `街` (`nhom/15.js`)
- 内: bụng thành ô trong suốt, cá bơi trong đó, thỉnh thoảng thổi bong bóng. Vui, không ghê.
- 中: ba con mực, con giữa nháy và vẫy, hai con bên đứng yên thật yên. 央: tên bay vào đúng tâm, bia rung.
- 间: khe hở nháy trước, rồi mực mới lách vào, người bẹp lại cho vừa. 边: viền bàn nháy, mực dang tay đi trên mép, chao một cái.
- 旁: chỗ trống bên cạnh nháy, mực vỗ vỗ, con kia tới ngồi, hai con nhìn nhau. 底: viên đá có mắt, chìm từ từ. 顶: `caythong`, `thang`, `saovang`.
- 末: năm con xếp hàng, con cuối hớt hải chạy tới. Bốn con đầu có mặt ngay từ đầu.
- 这 那: cùng hai quả táo, cùng quả đồi, cùng con mực. 哪: ba cốc đổi chỗ thật (theo được bằng mắt), dấu "?" to, cuối cảnh một cái cốc hé ra cho thấy quả táo đang cười.

### W, màu sắc. Đọc mã `水` (`nhom/18b.js`), `图` (`nhom/13b.js`), `璃` (cầu vồng, `nhom/14b.js`)
- Kiểu chung: con mực đen đứng giữa, to; giọt sơn rơi trúng chóp đầu, "bẹp", sơn **chảy dần xuống** với mép dưới lượn thành vài dòng dài ngắn, tới tận đầu tua. Rồi mắt chớp, đổi màu mắt nếu cần, và cầm ra thứ có màu ấy.
- Cách làm gợi ý: vai `muc` đen có `hoa: { ai: 'mucmau', t: T, giay: 0.05 }`; vai `son` (`rieng: 1`, cùng nhân vật màu) chép y tư thế của `muc` trong `sua()`, bọc trong nhóm có `clipPath` mà mép dưới là đường sơn đang chảy; tới giây T thì ẩn `son`, `muc` đã thành con màu thật, và cuối cảnh màu tự chảy về chữ.
- Màu: đỏ `M.son`, vàng `#efb52f`, xanh lam `#2f6fb0`, xanh lá `#4f9450`, xanh ngả lục (青) `#2f8f86`, tím `#7d4f9e`, xám `#8d8a84`, trắng `M.trang`, đen `M.muc`. Phải là **màu đúng tên**, nhìn không cãi được. Màu sáng thì mắt đen.
- 青 và 灰: hai con ôm nhau, màu loang vào nhau từ chỗ chạm, rồi nhập thành **một** con (dùng `hoa` hoặc hai thân dính lại). 青: lam và lá. 灰: đen và trắng.
- 黑 và 白 là một cặp ngược nhau, cùng khung. 白 theo đúng ý đã chốt: mực đen mắt trắng thành mực trắng mắt đen.
- 色: chỉ một con mực, không đạo cụ, đổi màu liên tục từng màu một, mỗi màu quét từ đầu xuống. 颜: bảng pha màu có mắt, sáu đốm, sáu vệt.
- 彩: cầu vồng to, trượt xong người có sọc bảy màu.

### X, kích thước. Đọc mã `尺` (`nhom/11.js`), `街` (`nhom/15.js`), `楼` (`nhom/17.js`)
- 大 小: cùng `tao`, cùng chỗ đứng. 大 phồng thành từng nấc có đà, quả táo ngước nhìn. 小 co từng nấc, bong bóng "Ê!" cũng bé dần theo.
- 巨: thành phố dùng lại các nhà của 街; bước một bước thì nhà nảy lên, mắt tròn, rồi cười. **Không nhà nào đổ.** 微: một chấm li ti, kính lúp tới, con mực vẫy tay trong kính.
- 高 矮: cùng cái thước đo treo tường. 低: khinh khí cầu mới `khinhkhicau`, mũi tên đỏ chỉ xuống.
- 长 短: cùng con mực, cùng màu khăn. 厚 薄: cùng lát bánh mì. 粗 细: cùng loại cây, khác bề ngang.
- 宽: cửa hẹp trước, rồi giãn ra. 广: khung hình lùi xa dần, liền một mạch.

### Y, kích thước, hình dáng. Đọc mã `河` (`nhom/18b.js`), `海`, `郊` (đạp xe, `nhom/17b.js`)
- 深 浅: cùng kiểu mặt nước và thước đo. 远 近: cùng lá cờ, cùng thước dây. 远 ghi "100 km", 近 ghi "1 m".
- 重 轻: cùng con mực, cùng chỗ đứng: một bên tạ, một bên `longvu`. 重: "đỏ mặt" là hai má ửng dần. 直 弯: cùng cây gậy.
- 胖 瘦 肥: **vui và thương, không chế giễu**. 胖 cười xoa bụng, 瘦 giữ quần rồi cười trừ, 肥 là con lợn (`conlon`) lạch bạch vui vẻ.
- 圆: mực hình vuông lăn, góc mòn dần thật. 圈: vẽ xong vòng thì đứng giữa. 曲: đường chữ S nối nhau, dùng `DO_CANH.xeDap`.
- 斜 平: 平 có xe lu mới `xelu`, đất lồi lõm thành phẳng lì sau bánh lu; quả bóng đứng yên là câu chốt, ngược với quả bóng lăn ở 斜.

## 4. Nhịp làm

Mẻ đầu 5 chữ (S: 春 秋 冬 旦 夜; T: 今 昨 时 点 假; U: 东 北 上 下 左; V: 中 间 这 那 底; W: 红 黄 白 青 色; X: 大 小 高 矮 厚; Y: 深 浅 重 轻 圆), chụp, sửa một vòng, nhắn `main` đường dẫn ảnh rồi làm tiếp không chờ. Mỗi mẻ hai vòng, ba là tối đa.

Thư mục tạm: `/tmp/claude-1000/s/063817514659/scratchpad/<chữ cái của bạn>/`. Có mười người cùng làm nên **chỉ mở trình duyệt khi cần, chụp xong là đóng** (`chup.cjs` tự đóng, và tự xếp hàng khi đã có bốn trình duyệt đang mở), gộp nhiều tờ vào một lệnh. `kiem.cjs` có thể báo nhóm khác còn thiếu hoặc lỗi tạm thời vì người khác đang viết dở; chỉ cần phần của bạn đủ và không ghi đè tên ai.

Trước khi báo xong, đo mép: mọi vật (trừ mảng nền tràn khung) cách mép khung ít nhất 24 đơn vị ở mọi lúc.

Báo cáo cuối như mục 7 của `giao-viec-3.md`, thêm dòng kết quả của `kiem.cjs`.
