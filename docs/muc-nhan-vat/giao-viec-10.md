# Giao việc 10: nhóm 23 đến 27 (126 chữ, mười người)

502 chữ của nhóm 1 đến 22 đã xong. 126 chữ này phải như cùng một tay với chúng. Quy ước chung nằm ở `giao-viec-3.md`; tệp này chỉ ghi phần mới.

| Người | Chữ | Tệp được sửa |
|---|---|---|
| N1 | 23 cả nhóm: 多少满空够缺剩有没单独, thêm 真对错 của nhóm 25 (14) | `nhom/23.js` |
| N2 | 24 Nóng lạnh, vị: 热冷寒凉温暖甜酸苦辣咸淡浓 (13) | `nhom/24.js` |
| N3 | 24 Mùi, cảm giác trong người: 香臭鲜味饿饱渴累困醉病疼痛 (13) | `nhom/24b.js` |
| N4 | 25 Tình trạng: 新旧古破碎坏烂脏净清透湿 (12) | `nhom/25.js` |
| N5 | 25 Tình trạng: 滑软硬坚稳脆熟紧亮明暗 (11) | `nhom/25b.js` |
| N6 | 25 Tình trạng: 晴阴乱齐静闹快慢急贵危险 (12) | `nhom/25c.js` |
| N7 | 26 Cảm xúc: 喜乐欢兴爱恋怕恐惊慌 (10) | `nhom/26.js` |
| N8 | 26 Cảm xúc: 愁悲恨怨厌烦悔惜怜怪奇 (11) | `nhom/26b.js` |
| N9 | 27 Ngoại hình, tính cách: 老幼美丽漂帅丑强弱健康力勇敢好 (15) | `nhom/27.js` |
| N10 | 27 Tính cách: 聪笨傻呆疯狂忙闲勤富穷严恶善巧 (15) | `nhom/27b.js` |

**Mọi tệp khác không ai được sửa một dòng nào.** Cần gì ở đó thì nhắn `main`. Tệp của bạn đã tạo sẵn và đã được nạp.

## 1. Đọc, theo thứ tự

1. `giao-viec-3.md` mục 1 và mục 3 đến 7 (bỏ mục 2, 8). Giới hạn ở mục 7 vẫn nguyên. Riêng câu "không miệng, không má hồng" ở mục 3 thì **nhóm 24, 26, 27 được nới**, xem mục 2 dưới đây.
2. `giao-viec-4.md` mục 2 và 3; `giao-viec-5.md` mục 2; `giao-viec-8.md` mục 2 (bảng màu trời, đất, nước) và mục 5 (bài học).
3. **`nhom/chung.js`** (hàm nhịp, mũi tên đỏ, kính lúp) và **`nhom/netmat.js`** (nét mặt, đồ hay gặp). **Lấy từ đây, đừng viết lại.**
4. Kịch bản phần mình trong `../muc-dien/nhom-chu.md`, kèm dòng **Ý chung** của nhóm.
5. Chụp và nhìn tờ mẫu mới nhất: `"mau|c=高重胖春间青黑哪&ta=1.5,3.4,5.4,7&nho=1|1500"`. Đây là chuẩn phải bằng.
6. Đọc mã hai cảnh gần với phần mình nhất. Chú thích đầu `canh.js` là toàn bộ cú pháp.
7. `node cong-cu/kiem.cjs ten` in mọi tên đã có (hơn 400 nhân vật và đồ). **Có rồi thì dùng lại.**

**Quyền phát triển.** Chủ dự án dặn: "nếu cảm giác chưa sinh động và chưa rõ nghĩa bạn có thể phát triển giúp tôi". Vì thế: giữ đúng ý, đúng vật, đúng nhân vật của kịch bản; còn lấy đà, câu chốt, chi tiết duyên thì mạnh dạn thêm. Chữ nào kịch bản chỉ có một dòng ngắn (喜, 爱) thì mục 4 đã có hướng. Đổi gì thì ghi trong báo cáo.

## 2. Nét mặt

Nhóm 24, 26, 27 sống nhờ mặt. **Con mực chính phải to**: một mình thì cao 55 đến 70% khung, mắt và miệng đọc được ở ô 360 px. Hai ba con thì con mang nghĩa vẫn to nhất.

- **Mắt**, dùng như `'vui'` trong `dien`: `'2 muc mat buon 3'`. Có `buon` (sụp mí), `gian` (xếch), `chat` (nhắm tịt > <), `lo` (lờ đờ, chán), `do` (đơ, hai gạch ngang), `long` (to, rưng rưng), `hoang` (trừng, con ngươi bé tí), `tim`, `sao`, `xoay` (chóng mặt), `lua` (bốc lửa), `xx` (ngất), `nhayT` `nhayP` (nháy một bên), `motT` (một mắt nhắm tịt, một mắt he hé), cùng `vui` `tron` `ngu` cũ.
- **Miệng** `them: ['mieng 1.2 ha 2.4 cuoi 3 0']`: từng cặp giờ và khuôn. Khuôn: `cuoi cuoito meo khoc hau ha hato luoi leluoi bi ngang rang luon 0`. Cỡ khác thì thêm `y:cỡ` ở đầu: `'mieng -40:1.3 1.2 ha'`. **Miệng chỉ có mặt khi câu chuyện cần, xong thì `0`.** Con mực bình thường vẫn không có miệng.
- `maHong a b`, `nuocmat a b [dong|giot|long]`, `mohoi a b [ban]`, `khoitai a b`.
- `DO_CANH.nhuom(x, 'muc', màu)`: nhuộm cả người rồi trả lại được, màu dâng từ chân lên cũng được. Đỏ vì nóng, cay, giận: `M.son`. Xanh vì rét: `#7fa9c9`. Tái vì đắng, ốm: `#9fb08a`. Trắng bệch: `#e9e4da`. Bông hoa, chai lọ có màu riêng thì khỏi nhuộm.
- `DO_CANH.bongNghi` (bong bóng suy nghĩ), `dauTich`, `dauSai`, `ruoi`, `bui`, `songAm`, `mua`. Lấp lánh: `DO_CANH.sao`.
- **Thân diễn cùng mặt**: vui thì nảy (`q` âm rồi dương), buồn thì xẹp (`q` 0.12 đến 0.2, đầu cúi), sợ thì co lại và run (`dx += 1.2 * S(ta * 47)`), giận thì phồng (`q` âm, to ra) và rung chậm.
- Biến sắc phải có **chuyện xảy ra trước**: vật tới, nín một nhịp, rồi mặt mới đổi. Một mặt chính giữ ít nhất 1,2 giây cho người xem kịp nhận ra.

## 3. Cặp chữ, bộ chữ dùng chung một khung cảnh

Như giao việc 9: bấm chữ này rồi bấm chữ kia, người xem thấy đúng **một điểm** khác đi. Viết khung cảnh chung một lần thành hàm trong tệp của mình; cùng chỗ đứng, cỡ, màu. Điểm khác phải thấy trong **1,5 giây đầu** sau khi thành hình. Khi kiểm, chụp hai chữ cạnh nhau trong một tờ.

Phần thiếu, phần thừa, phần cần chỉ thì nháy đỏ bằng `nhapDo`, bắt đầu khoảng giây 1.15; lúc ấy không thứ gì khác trong cảnh màu đỏ son.

**Những chữ dễ lẫn, phải khác nhau từ cái nhìn đầu:**

| Bộ | Khác nhau ở chỗ |
|---|---|
| 冷 寒 冬 雪 | 冷 nhiệt kế tụt và con mực run. 寒 bão tuyết thổi ngang, đông thành băng. 冬, 雪 đã có, xem để tránh. |
| 温 暖 | 温 nhiệt kế dừng ở giữa, bồn nước ấm. 暖 lò sưởi, hai con chung chăn, ấm lòng. |
| 疼 痛 | 疼 vấp chân, nhảy lò cò. 痛 đau răng, lăn lộn khóc. |
| 累 困 | 累 vác nặng, pin cạn. 困 gật gù ở bàn. |
| 怕 恐 惊 慌 | 怕 nhỏ và buồn cười (nhện bé). 恐 bóng khổng lồ, đứng chết trân. 惊 giật nảy một cái. 慌 chạy loạn. |
| 愁 悲 | 愁 ngồi thở dài, mây trên đầu. 悲 chia tay, nước mắt chảy. |
| 恨 怨 厌 烦 | 恨 lửa trong mắt. 怨 dỗi, quay lưng. 厌 đẩy ra, bĩu môi. 烦 vò đầu, nét rối. |
| 喜 乐 欢 兴 | 喜 một mình, mặt bừng sáng. 乐 nhạc. 欢 cả nhóm tung lên. 兴 sắp đi chơi. |
| 美 丽 漂 帅 | 美 soi gương. 丽 hoa nở theo bước chân. 漂 váy xoay. 帅 vest, kính râm. |
| 勇 敢 | 勇 che cho bạn trước con hổ. 敢 sợ mà vẫn nhảy. |
| 笨 傻 呆 | 笨 làm vụng. 傻 kính ở trên đầu. 呆 ngồi đực ra. |
| 疯 狂 | 疯 cưỡi chổi, nồi trên đầu. 狂 sân khấu rock. |
| 亮 明 | 亮 phòng tối bật đèn. 明 mặt trời và mặt trăng. |
| 清 透 | 清 nước đục lắng xuống. 透 tường nhìn xuyên được. |
| 静 夜 | 静 nôi, rón rén, chiếc lá rơi. 夜 đã có. |

## 4. Quyết định cho từng chữ

Chữ nào không nhắc thì theo đúng kịch bản.

### N1. Đọc mã `哪` (`nhom/20b.js`), `单` xem `NHAN_VAT.tat` (`nhom/12.js`), `重` (`nhom/22b.js`)
- 多 少: cùng cái đĩa to (`dia` hoặc đĩa mới), cùng con mực. 多: kẹo rơi nảy lách cách, đống cao dần tới khi chỉ còn hai con mắt cong tít; viên cuối cùng đậu lên đỉnh. 少: hai viên lăn lóc, mực nghiêng đĩa nhìn đáy, đếm từng viên bằng tua, rồi nhìn ta mắt `buon`.
- 满 空: cùng cái cốc trong suốt to có mắt. 满: nước dâng, phồng cong lên trên miệng cốc một nhịp rồi mới tràn; cốc "no", mắt lờ đờ. 空: mực dốc ngược, lắc, vỗ đáy cốc, ngó vào miệng cốc; một con ruồi hoặc hạt bụi bay ra là câu chốt.
- 够 缺: cùng ba con mực, ba cái đĩa. 够: ba cái bánh tới từng con, "1, 2, 3" vừa khít. 缺: bánh thứ ba là nét đứt nháy đỏ; cuối cảnh hai con kia bẻ nửa bánh cho bạn thì hay, nhưng phần thiếu phải đứng nháy ít nhất ba nhịp trước đó.
- 剩: nửa bát cơm thừa nháy, cái bát có mắt nhìn theo con mực đi mất.
- 有 没: cùng con mực to, cùng động tác, tới từng giây; chỉ khác lúc xoè tay. Mực mặc áo có hai túi. 没 lộn túi: hai cái túi trắng lè ra như hai cái lưỡi.
- 单: chiếc tất lẻ ngó sang từng đôi rồi cúi mặt. 独: mọi người đi hết, khung rộng ra (mực nhỏ dần giữa khoảng trống), một chiếc lá lăn ngang.
- 真: hai quả táo cùng dáng. Quả giả kêu "cộp", dấu răng không có, răng mực ê; quả thật có miếng cắn trắng, nước bắn, rồi sáng lên. 对 错: cùng bảng, cùng nét phấn. Dấu to bằng một phần ba khung.

### N2. Đọc mã `深` (thước), `重` (`nhom/22b.js`), `暑` (`nhom/19.js`)
- Vẽ đầu tiên `NHAN_VAT.nhietke`: nhiệt kế to có mắt ở bầu, cao gần hết khung, cột nước lên xuống theo hàm. 热 冷 温 cùng khung: nhiệt kế trái, mực phải. Bầu và cột: nóng `M.son`, ấm `#e08a3c`, lạnh `#5c9bd0`.
- 寒: gió tuyết thổi ngang cả khung, khối băng lớn dần từ chân lên; cuối cảnh khối băng nứt "rắc", mực thò một mắt ra.
- 凉: người đang đỏ (`nhuom`), chân vừa chạm nước là màu đen dâng từ chân lên tới đầu, hơi nước xì ra. Đó là khoảnh khắc chính.
- 甜 酸 苦 辣 咸 淡: **một khung chung**: mực to ở giữa hơi lệch trái, bàn thấp, món ở bên phải. Cùng một nhịp cắn hoặc nếm ở khoảng giây 1.2, mặt đổi từ giây 1.5. Sáu gương mặt phải gọi được tên khi che món ăn đi: ngọt mắt `tim` tan chảy, chua `motT` rúm cả người, đắng `buon` xanh mặt thè lưỡi, cay đỏ dần và phun lửa, mặn trừng mắt `hoang` rồi uống nước, nhạt `do` không cảm xúc.
- 浓: thìa đứng thẳng trong cà phê, mực búng một cái, thìa rung rồi vẫn đứng; mực nếm thử và mắt mở to không nhắm lại được.

### N3. Đọc mã `饭`, `酒` (`nhom/8.js`), `床` (`nhom/10.js`), `重` (`nhom/22b.js`)
- 香: làn hương hồng nhạt uốn thành bàn tay vẫy, nhấc mực bay lơ lửng nằm ngang, mắt nhắm. 臭: khói xanh lá, con ruồi ngất rơi (`ruoi` có sẵn dáng `chet`). Hai chữ cùng hướng bay của mùi, phản ứng ngược nhau: bay tới và lùi xa.
- 鲜: con cá là chính, lấp lánh, nhảy trên đá. 味: bốn món xếp hàng, mỗi món một mặt, nhịp đều, mặt sau xoá mặt trước.
- 饿 饱: cùng con mực, cùng cái bàn. 饿 bụng lép vào thật (thân thắt lại), rung ọc ọc; 饱 bụng căng tròn. 饿 渴: bong bóng nghĩ `bongNghi`, một bên đùi gà, một bên cốc nước.
- 累: cục pin đỏ trên đầu tụt từng vạch theo bước chân. 困: đầu gục dần rồi giật dậy, ba lần, lần thứ ba gục hẳn xuống bàn, "zzz".
- 醉: vui và hiền, ôm cây cột chào hỏi. 病: hắt hơi một cái, cái nhiệt kế văng ra, khăn lệch.
- 疼: vấp xong nín một nhịp rồi mới đau; ngón chân đỏ phồng to nháy. 痛: khăn buộc quanh đầu, má sưng phập phồng, `khoc` và hai dòng nước mắt.

### N4. Đọc mã `鞋` hoặc `NHAN_VAT.giayda` (`nhom/12.js`), `墙` (`nhom/10.js`), `水` (`nhom/18b.js`), `衣` nhóm 12
- 新 旧: cùng đôi giày, cùng chỗ. 新 có tem treo đung đưa, ánh loé chạy qua da giày. 旧 giày thở dài, bụi bay, miếng vá.
- 古: phủi tới đâu hoa văn hiện tới đó, bình mở mắt sau nghìn năm ngủ, ngáp. 碎: rơi chậm dần rồi vỡ, mảnh bắn khắp khung; mỗi mảnh to có một con mắt ngơ ngác (vui, không ghê).
- 破 khác 碎: rách một lỗ, mực thò tay qua, rồi thò mắt nhìn ta qua lỗ. 坏 khác hai chữ ấy: đồ còn nguyên mà không chạy; mực vỗ, nó sáng lên một nhịp rồi tắt hẳn, khói.
- 烂: táo đổi màu từ từ, xẹp, sâu chui ra chào, ruồi. 脏 净: cùng con mực, cùng áo trắng, cùng vết bùn; 净 bọt lướt qua như lau kính.
- 清: cả khung là bể nước đục, cặn lắng từ trên xuống, cá hiện ra dần và vẫy. 透: gạch mờ dần từ giữa ra, cuối cảnh hai con mực áp tay vào nhau qua bức tường trong. 湿: vắt áo ra cả dòng nước, vũng lan rộng, một con cá con quẫy trong vũng.

### N5. Đọc mã `重 轻` (`nhom/22b.js`), `墙` (`nhom/10.js`), `灯` (`nhom/10.js`), `日 月` (`nhom/18.js`)
- 滑: trượt hết khung, quay tít, vỏ chuối có mắt cười. 软 硬: cùng cái gối, cùng cú nhảy, cùng giây; 软 lún sâu và nảy chậm, 硬 dội ngược "cốp", u trên đầu mọc lên phập phồng, gối đá không nhúc nhích.
- 坚: quả cầu sắt lao vào, bẹp như bánh; bức tường nhướng mày (được vẽ mày cho riêng nó). 稳: nước sánh theo nhịp bập bênh, kê gỗ vào là lặng như gương.
- 脆: cắn "rắc", vụn bắn thành hình quạt, miếng khoai còn dấu răng. 熟: xanh sang đỏ loang từ một má quả táo; quả táo ngáp rồi buông cành rơi trúng tay.
- 紧: con ốc và tấm gỗ là chính, mỗi vòng siết con ốc nhăn mặt, khe hở khép lại.
- 亮 暗: cùng căn phòng (bàn, đèn trần, công tắc, con mèo). 亮: tối, chỉ thấy hai cặp mắt, bật "tách", sáng bừng. 暗: sáng rồi mờ dần, còn hai cặp mắt; mực dò dẫm, sờ trúng con mèo.
- 明: chữ này ghép 日 và 月. Mặt trời và mặt trăng (`mattroi`, `mattrang`) mỗi bên một nửa, đúng vị trí trong chữ, chảy ra từ chính hai nửa ấy, cùng sáng rực lên.

### N6. Đọc mã `春 夏 晚` (`nhom/19.js`: `khungMua`, `nhacuaso`, `caymua`), `闹` xem `trongquan`, `快` xem `contho`, `险` xem `山`
- 晴 阴: cùng nhà, cùng cây, cùng dây phơi. 晴 mây tản ra, nắng quét từ trái sang, áo quần đung đưa. 阴 màu xỉn dần bằng lớp phủ xám, **không mưa**; mực chìa tay xem có giọt nào không.
- 乱 齐: cùng căn phòng, cùng số đồ, mỗi món một chỗ vứt và một chỗ xếp. 齐 mở màn đang bừa đúng như 乱, mực vỗ tay, đồ bay về thẳng tắp từng món theo nhịp.
- 静: chiếc lá rơi chạm đất cũng làm mẹ giật mình suỵt. 闹: khung rung theo nhịp trống, ông bịt tai nhảy dựng lên theo từng nhịp.
- 快 慢: cùng con đường, cùng hàng cây. 快 cây lao vút, thỏ bị bỏ lại há miệng. 慢 mực nhấc một chân mất hai giây, ốc sên vượt qua và ngoái lại chào.
- 急: nhà vệ sinh có cửa đóng, biển đỏ "Có người"; nhảy tưng tưng theo nhịp nhanh dần. Vui, không tục.
- 贵: số 0 chạy dài xuống đất rồi lăn đi. 危: mực đang ăn kem ngon lành, sợi dây đứt dần từng tao. 险: nhìn từ xa, vách dựng đứng, viên sỏi rơi mãi không tới đáy.

### N7. Đọc mã `青` (hai con ôm, `nhom/21.js`), `夜 晚` (`nhom/19.js`), `影` hoặc `dung` cảnh 楼
- 喜: kịch bản chỉ ghi "rất vui vẻ". Hướng: mực đang bình thường, một bông hoa nhỏ mọc phụt lên trước mặt; mặt mực bừng dần từ mắt tròn, tới miệng cười, tới má hồng; rồi cả người nảy như lò xo, xoay một vòng, hoa mọc lên theo từng nhịp nảy. Mặt to, là nhân vật chính.
- 乐: tai nghe to, lắc theo nhịp đều, nốt nhạc theo nhịp. 欢: bốn con tung một con ba lần, lần sau cao hơn lần trước. 兴: không đứng yên được, kiểm tra vé, nhìn đồng hồ, lại nhảy.
- 爱: hai con ôm nhau, trái tim lớn dần theo nhịp đập ở trên đầu. Thêm: trước đó chạy từ hai bên tới. 恋: rón rén từng nấc, nhìn đi chỗ khác, chạm tay thì cả hai đỏ mặt (`maHong`) và mặt trăng nháy mắt.
- 怕: con nhện bé tí vẫy chào. 恐: bóng đen phủ dần từ dưới lên, trời tối lại, chỉ còn hai con mắt `hoang`; cuối cảnh lộ ra bóng ấy là của con mèo con đứng trước đèn thì vừa sợ vừa duyên, nhưng phần sợ phải trọn 5 giây.
- 惊: ngó hộp quà hai nhịp yên tĩnh rồi mới "bùng". 慌: nồi cháy, chạy vòng quanh, đâm cả vào mép khung bật lại; cuối cùng cái nắp nồi rơi xuống là tắt.

### N8. Đọc mã `窗` (`nhom/10.js`), `伞` (`nhom/10.js`), `雨` (`nhom/18.js`), `点` (`nhom/19b.js`)
- 愁: đám mây đen nhỏ có mắt cũng thở dài theo, mỗi lần thở người xẹp thêm một nấc. 悲: tàu hoả (vẽ mới `tauhoa`) bé dần, bạn mực vẫy ở cửa sổ toa cuối; sân ga dài và trống.
- 恨: kẻ giật kẹo đeo mặt nạ chạy, mực phồng to, răng `rang`, mắt `lua`, đất rung. 怨: đứng dưới mưa, kim đồng hồ quay; bạn tới, mực chỉ đồng hồ, phồng má, quay lưng; mắt vẫn liếc trộm.
- 厌: đĩa rau có mắt, tội nghiệp, trượt tới rồi bị đẩy ra; lần hai mực xoay cả người đi. 烦: muỗi vo ve vẽ đường bay bằng nét đứt, trên đầu cuộn chỉ rối to dần.
- 悔: ném trong một giây, yên lặng hai giây nhìn mảnh vỡ, rồi mới ôm đầu; ghép lại lệch. 惜: viên kem rơi chậm, tay với hụt đúng một gang.
- 怜: mèo run trong thùng giấy, mưa rơi quanh, ô nghiêng sang che mèo nên mực ướt một bên. 怪: cá đi giày đi ngang thản nhiên, còn ngả mũ chào. 奇: trứng đổi màu nhấp nháy, soi kính, nứt một khe, có con mắt nhìn lại.

### N9. Đọc mã `美` gần với `镜` (`nhom/10.js`), `龄` (`nhom/19b.js`), `医` (`nhom/4.js`), `虎` (`nhom/5.js`), `兵` có kiếm
- 老: một con mực già đi ngay trước mắt, từng nấc: tóc bạc, râu, nếp nhăn, lưng còng, gậy. 幼: vỏ trứng còn trên đầu.
- 美 丑: cùng tấm gương có mắt. 丑 **vui, thương, không chế giễu**: gương nứt xong mực vẫn cười sún răng, gương đành cười theo.
- 丽: hoa nở theo từng dấu chân. 漂: váy xoè bung đúng lúc xoay. 帅: kính hạ xuống, `nhayP`, tia sáng loé.
- 强 弱: cùng dây, cùng chỗ kéo. 强 một con bên trái một tay, bốn con bên phải bay lên như cờ. 弱 con gầy bên trái, chuột bên phải (dùng `conchuot`).
- 健: hoạt động nhanh, đổi ba bài tập. 康: trái tim hiện trong ngực đập đều, dấu tích xanh. 力: mũi tên đỏ to dần theo lực, bánh xe nhích từng chút.
- 勇: hổ gầm, sóng âm thổi bạt mọi thứ, mực con vẫn đứng, kiếm gỗ run nhưng không lùi. 敢: ván nhảy rất cao, nhìn xuống thấy hồ bé như cái đĩa; chân run, nuốt nước bọt, nhảy; "tõm", ngoi lên cười.
- 好: chữ ghép 女 và 子. Mực mẹ (`me`) ôm mực em bé (`embe`) vào lòng, trái tim đập phía trên, đúng ý bản cũ "vợ và con".

### N10. Đọc mã `班` (`nhom/3.js`), `季` (`nhom/19.js`), `电` (`nhom/18c.js`), `忙` xem `假` (`nhom/19b.js`), `纸` (`nhom/13.js`)
- 聪 笨: cùng cái hộp ba lỗ, cùng ba khối. 聪 nhìn một cái, ba khối bay vào "tách tách tách". 笨 nhét vuông vào tròn, xoay, ngồi lên, rồi búa.
- 傻: kính ở ngay trên đầu suốt từ khung đầu, người xem thấy trước mực. 呆: miệng há hờ, mắt `do`, chim làm tổ, trứng nở mà vẫn chưa biết.
- 疯: chạy qua chạy lại, cười. 狂: đèn sân khấu quét, dàn loa phập phồng, đám đông là hàng đầu mực đen phía trước.
- 忙 闲: cùng cái bàn. 忙 mỗi tua một việc, năm việc chạy cùng lúc, mắt đảo liên tục. 闲 bàn trống, ghế xoay, bong bóng xà phòng.
- 勤: ngoài cửa sổ trăng lặn, trời sáng, sách cao dần, mực vẫn viết.
- 富 穷: cùng bố cục: nhà bên trái, mực ở giữa. 富 biệt thự, xe, nhẫn; 穷 lều rách, dột, bát hứng nước. 穷 **thương, không chế giễu**.
- 严: thầy (`supu` hoặc `cogiao` thêm kính) gõ "cạch", ba học trò bật thẳng cùng một khung hình.
- 恶 善: cùng tháp đồ chơi, cùng mực con. 恶 con có sừng đỏ đá đổ. 善 mở màn đúng cảnh tháp đã đổ, con có vầng sáng xoa đầu rồi xếp lại.
- 巧: giấy gấp từng bước thật (gấp đôi, gấp góc, mở cánh), hạc vỗ cánh bay lên.

## 5. Bài học từ 94 chữ vừa rồi

- Vật cầm trong tay: chỉnh sao cho tay không chìm vào thân đen; cho tay đi ra ngoài bóng người hoặc dùng viền giấy.
- Con mực đừng đứng đè lên cửa, thân cây, mắt của vật khác. Nó là chính thì đứng trước, thấp hơn, to hơn.
- Vật lõm (vòng, móc, răng cưa) đã chảy sạch, không cần làm dáng riêng.
- Người hoặc vật nhiều màu thì khai `daiMau` và `san` để màu có sẵn lúc chảy (xem `caube` trong `nhom/3.js`).
- Vai vào khung sau thì vào sớm và nhanh, đừng để bị mép khung cắt quá nửa giây.
- Đừng để cảnh nằm lệch, bỏ trống nửa khung, sau khi nhân vật đổi chỗ.

## 6. Nhịp làm

Mẻ đầu 5 chữ, chụp, sửa một vòng, nhắn `main` đường dẫn ảnh rồi làm tiếp không chờ. Mỗi mẻ hai vòng, ba là tối đa.
N1: 多 少 有 没 真. N2: 热 冷 甜 酸 辣. N3: 香 臭 饿 困 痛. N4: 新 旧 碎 净 透. N5: 软 硬 亮 明 坚. N6: 晴 乱 齐 快 慢. N7: 喜 爱 恐 惊 恋. N8: 恨 厌 惜 怜 怪. N9: 老 美 强 勇 好. N10: 聪 笨 忙 严 巧.

Thư mục tạm: `/tmp/claude-1000/s/063817514659/scratchpad/<N1…N10>/`. Có mười người cùng làm nên **chỉ mở trình duyệt khi cần** (`chup.cjs` tự đóng, tự xếp hàng), gộp nhiều tờ vào một lệnh, mỗi lệnh dưới một phút. `kiem.cjs` có thể báo nhóm khác còn thiếu vì người khác đang viết dở; chỉ cần phần của bạn đủ và không ghi đè tên ai.

Trước khi báo xong: quét mọi cảnh mỗi 0,05 giây, không lỗi, không số hỏng; mọi vật (trừ mảng nền tràn khung) cách mép khung ít nhất 24 đơn vị. Báo cáo cuối như mục 7 của `giao-viec-3.md`, thêm dòng kết quả của `kiem.cjs`.
