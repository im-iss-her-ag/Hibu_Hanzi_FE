# Giao việc 6: nhóm 16 Cơ thể (39 chữ, ba người)

303 chữ của nhóm 1 đến 15 đã xong. 39 chữ này phải như cùng một tay với chúng. Quy ước chung nằm ở `giao-viec-3.md`; tệp này chỉ ghi phần mới.

| Người | Chữ | Tệp được sửa |
|---|---|---|
| K | Cả người cậu bé: 身体头首手腿肩背胸腰肚脾足肤汗 (15) | `nhom/16.js` |
| L | Khuôn mặt cậu bé, và mặt mũi: 脸面眼睛目耳鼻口嘴牙胡泪 (12) | `nhom/16b.js` |
| M | Bàn tay, bàn chân, bộ phận bên trong: 掌指脚血胃肠心胆脑骨肌皮 (12) | `nhom/16c.js` |

**Mọi tệp khác không ai được sửa một dòng nào.** Cần gì ở đó thì nhắn `main`. Ba tệp mới đã tạo sẵn và đã được nạp.

## 1. Đọc, theo thứ tự

1. `giao-viec-3.md` mục 1 và mục 3 đến 7 (bỏ mục 2, 8): phong cách, cách diễn, cú pháp, cách chụp, giới hạn. Giới hạn ở mục 7 vẫn nguyên.
2. `giao-viec-4.md` mục 2 và 3: bài học và `DO_CANH.chuHan`. `giao-viec-5.md` mục 2: `hoa` nhiều lần, `chup.cjs` chụp song song.
3. Kịch bản phần mình trong `../muc-dien/nhom-chu.md`, mục 16. Có vài chỗ chủ dự án chép nhầm ("chỉ vào mắt" ở 鼻, 口, 嘴, 牙): nghĩa của chữ mới là đúng.
4. Chụp và nhìn: `"mau|c=人医玉根环&ta=1.6,3.4,5.4&nho=1|1500"` và `"nv|nv=caube,bacsi,ong,cho&cot=4|1200"`.
5. Đọc mã `caube` và cảnh `人` trong `nhom/3.js`, `bacsi` trong `nhom/4.js`, `玉` (kính lúp phóng to mắt) trong `nhom/14.js`. Chú thích đầu `canh.js` là toàn bộ cú pháp.
6. `node cong-cu/kiem.cjs ten` in mọi tên đã có. **Có rồi thì dùng lại.** Chưa có thì đặt tên không trùng.

## 2. Một cậu bé, một bác sĩ

Chủ dự án muốn: con mực hoá thân thành bác sĩ (`bacsi`, có sẵn), chỉ vào từng bộ phận trên người **cậu bé con người**, phần ấy nháy đỏ. Ba người vẽ ba cỡ của **cùng một cậu bé**, nên bám đúng mẫu này:

- **Người có màu da người** (đổi giữa chừng, đứng trên mọi chỗ khác trong tệp này): `mau: { mau: '#dc9f6e' }`, nét trong '#b5734a', `mauMat: M.muc`. Mặt người đen tuyền, mắt trắng, miệng đỏ trông như tranh biếm hoạ phân biệt chủng tộc. Mực vẫn đen.
- Gốc là `caube` của chữ 人: đầu, tai, mái tóc nâu. **Chép nguyên đường nét tóc và đầu từ đó**, chỉ phóng to.
- Áo của `caube` màu đỏ sẽ tranh với phần nháy đỏ, nên khi đi khám cậu mặc **áo ba lỗ trắng, quần đùi xanh chàm (`M.cham`), chân trần**. Không thứ gì khác trong cảnh có màu đỏ son. Bút đỏ trong túi `bacsi` thì để nguyên.
- Phần được chỉ nháy bằng `nhapDo(a, b)`, tô `M.son` **đúng hình bộ phận ấy**, mép gọn, không phải một vòng tròn đè lên. Nháy 3 đến 4 nhịp, xong thì diễn chuyện của nó.
- K vẽ `bekham` (cả người, nhìn từ trước) và `belung` (nhìn từ sau lưng: tóc phủ gáy, không mắt). L vẽ `bemat` (từ ngực trở lên, chiếm khung, có mũi và miệng). M vẽ `bantay` (bàn tay năm ngón, từng ngón co duỗi được) và `banchan` (bàn chân to, năm ngón ngọ nguậy). Vẽ những thứ này **đầu tiên**, cho kỹ, vì mọi cảnh sau dựa vào.
- Mũi là mảng nâu đậm hơn da một chút, không môi dày, miệng mở là lòng đỏ sẫm trầm (khác đỏ son), răng trắng, lưỡi hồng. Lúc không cần thì cậu bé không có miệng, như mọi người khác.

**Bố cục đồng bộ:** bác sĩ bên trái, cậu bé bên phải và to hơn. Mực là mực, nên **tay bác sĩ vươn dài tới sát bộ phận**, chọc nhẹ hai cái rồi rút về cho thoáng, đừng che chỗ đang nháy. Bộ phận phải đọc ra trong 1,5 giây đầu sau khi thành hình. Sau đó mỗi chữ một chuyện nhỏ khác nhau: đó là chỗ để 39 chữ không giống nhau.

Chữ nào là bộ phận bên trong (胃肠心胆脑) thì theo ý chủ dự án: con mực chỉ vào chính mình, bộ phận ấy hiện ra, lớn lên thành **nhân vật có mắt**, và làm đúng việc của nó.

Vui và lành: không ai đau, không kim chọc thấy rõ, không vết thương, không hình giải phẫu ghê.

## 3. Quyết định cho từng chữ

Ý của chủ dự án là gốc. Chữ nào họ ghi "suy nghĩ giúp tôi" thì ý dưới đây là của tôi; bạn có ý gọn hơn, rõ hơn thì làm và báo lại.

### K, cả người

**Chung cảnh (khai trong `CHUNG`):** 首 theo 头.

Thân `bekham` cần cử động được: tay giơ, chân đá, chân co, hông lắc. Nên để đầu và mình là `than.D`, hai chân vẽ rời để co đá được (món `song`, hoặc `n: 2` với `the[tên].chan`), khớp liền khối, không thắt sợi.

- 身: **chỉ phần thân mình** (cổ tới hông) nháy đỏ, đầu và tay chân không. Rồi cậu bé xoay người khoe thân, đứng nghiêm.
- 体: **toàn bộ cơ thể** nháy đỏ, từ đầu tới chân, có vạch quét chạy từ trên xuống như máy khám; rồi cậu bé vươn vai tập thể dục hai nhịp, bác sĩ tập theo.
- 头: bác sĩ chỉ vào đầu, cả đầu nháy đỏ, cậu bé nghĩ, "ting", bóng đèn bật sáng trên đầu.
- 手: cả cánh tay nháy đỏ, rồi giơ lên vẫy chào, tay vẫn nháy.
- 腿: từ đùi tới cẳng chân nháy đỏ, rồi cậu bé co một chân đứng như con hạc, lảo đảo giữ thăng bằng, bác sĩ đỡ.
- 足: bàn chân nháy đỏ, quả bóng đá (`quabong`) lăn tới, cậu bé sút một cú. Đúng từ 足球.
- 肩: hai vai nháy đỏ, cậu bé nhún vai hai cái, một con chim (`conchim`) đậu xuống vai, cậu bé liếc sang.
- 背: chữ này hai nghĩa, *cái lưng* và *học thuộc*, mà nghĩa sau vốn sinh ra từ việc **quay lưng lại quyển sách để đọc**. Cậu bé quay lưng về phía ta (`belung`), lưng nháy đỏ; bác sĩ giơ quyển sách mở, cậu bé vẫn quay lưng, bong bóng "a, ă, â…" đọc vanh vách, bác sĩ gật đầu.
- 胸: ngực nháy đỏ, bác sĩ áp ống nghe, cậu bé hít sâu ngực phồng lên rồi thở ra, nhịp thình thịch lan ra thành vòng.
- 腰: vòng eo nháy đỏ, rồi cậu bé lắc vòng (hula hoop) quanh eo.
- 肚: bụng nháy đỏ, bụng réo, cậu bé ăn miếng bánh, bụng phình tròn vo, xoa bụng, mắt cười. Khác 胃 là cái dạ dày bên trong.
- 脾: lá lách. Cậu bé giơ tay, bác sĩ kéo một **tấm phim chụp** (khung xanh tối) ra trước bụng; qua tấm phim thấy bóng dạ dày, ruột nhạt, **riêng lá lách** (hình hạt đậu cong, bên phải tấm phim) nháy đỏ.
- 肤: da. **Mọi chỗ da hở** (mặt, tay, chân) nháy đỏ, áo quần thì không; đó là cách nói "da" rõ nhất. Rồi bác sĩ bôi một chấm kem trắng lên má, da sáng lấp lánh.
- 汗: mồ hôi. Cậu bé chạy bộ tại chỗ dưới nắng, giọt mồ hôi xanh có mắt lăn trên trán, giọt thứ hai, thứ ba; dừng lại lau bằng `khan`, một giọt bướng bỉnh vẫn bám trên chóp tóc. Không cần bác sĩ.

### L, khuôn mặt

Ba chữ mắt là ba bước của một buổi khám mắt, đừng để giống nhau:

- 眼: bác sĩ giơ một ngón tua đưa qua đưa lại, hai mắt cậu bé nhìn theo, hai mắt nháy đỏ, chớp chớp.
- 睛: con ngươi. Kính lúp soi một mắt, qua kính thấy con mắt to có lòng trắng, tròng nâu và **con ngươi nháy đỏ**; bác sĩ bật đèn soi, con ngươi thu nhỏ lại, tắt đèn thì nở ra.
- 目: bảng đo thị lực (chữ E xoay các hướng, nhỏ dần). Cậu bé che một mắt, mắt còn lại nháy đỏ rồi nheo nheo đọc; bác sĩ chỉ hàng dưới cùng, cậu bé chồm tới sát bảng.
- 脸: cả khuôn mặt nháy đỏ, bác sĩ giơ máy ảnh, loé sáng, tấm ảnh chân dung khuôn mặt cậu bé hiện ra.
- 面: hai nghĩa, *mặt* và *mì*. Con mực (`muc`) chỉ vào mặt mình, mặt nháy đỏ; lần lượt mặt đồng hồ (`dongho`), mặt trống (`trongquan`), mặt bàn (`ban`) hiện ra cạnh nó, mỗi thứ nháy đỏ đúng cái mặt; cuối cùng một **bát mì** đặt xuống mặt bàn, mực gắp sợi mì dài.
- 耳: hai tai nháy đỏ, bác sĩ thổi còi, sóng âm toả ra, cậu bé bịt tai, mắt nhắm tịt.
- 鼻: mũi nháy đỏ, bác sĩ đưa ra cái bánh, làn hương bay vào mũi, mũi hít hít, mắt cười.
- 口: miệng. Cậu bé há miệng "Aaa…", bác sĩ soi đèn, miệng nháy đỏ quanh viền môi.
- 嘴: mồm. Bác sĩ đút miếng táo, cậu bé há mồm đớp gọn, nhai phồng má, mồm nháy đỏ. Khác 口 ở chỗ cái mồm đang ăn.
- 牙: cậu bé há miệng khoe hàm răng, răng nháy đỏ; bác sĩ đưa kính lúp soi một chiếc răng, thấy **con sâu bé tí vẫy tay chào**, bác sĩ giật mình. Con sâu là ngôi sao của cảnh.
- 胡: Mực ông (`ong`) khom lưng chống gậy, bộ râu nháy đỏ, ông vuốt râu; mực đứng cạnh thử đội một nhúm râu giả lên mặt.
- 泪: con mực làm rơi cây kẹo mút, mắt long lanh, khóc oà: **giọt nước mắt to có mắt** lăn xuống từng giọt, thành vũng dưới chân; bạn bên cạnh chìa khăn.

### M, bàn tay, bàn chân, bên trong

- 掌: bàn tay cậu bé xoè năm ngón, **lòng bàn tay** (không phải ngón) nháy đỏ; rồi đập tay với tua của bác sĩ một cái "bốp".
- 指: cùng `bantay`, nắm lại rồi giơ **từng ngón** 1, 2, 3, 4, 5, ngón nào giơ thì ngón ấy nháy đỏ, cạnh đó hiện số.
- 脚: bàn chân to nháy đỏ, bác sĩ cù lòng bàn chân bằng `longvu`, năm ngón chân ngọ nguậy, cong lại vì nhột.
- 血: máu. Ngón tay `bantay` chạm nhẹ, một **giọt máu đỏ tròn có mắt** phồng lên, mở mắt, nhảy tọt vào ống nghiệm; bác sĩ dán băng cá nhân lên ngón tay. Giọt máu dễ thương, không vết thương.
- 胃: mực chỉ vào bụng mình, **cái dạ dày có mắt** hiện ra to giữa khung; quả táo và miếng sủi cảo rơi vào từ trên, dạ dày nhào qua nhào lại, thoả mãn, "ợ" ra một bong bóng.
- 肠: ruột dài uốn khúc có mắt ở một đầu; một cục phồng nhỏ chạy dọc theo từng khúc từ đầu này tới đầu kia, mắt nhìn theo. Màu hồng đất, trông như sợi dây vui vẻ.
- 心: trái tim tình yêu có mắt nhảy ra từ ngực con mực, đập thình thịch từng cặp nhịp, những tim nhỏ bay lên, mực ôm tim.
- 胆: hai nghĩa, *túi mật* và *gan dạ*. Túi mật xanh lá có mắt, dáng quả lê; `ma` (Mực ma) hiện ra doạ, túi mật bé xíu ưỡn ngực bước lên một bước, ma sợ quá chạy mất.
- 脑: Mực giáo sư (nhân vật mới `giaosu`: tóc trắng xù hai bên, kính tròn, áo trắng) gõ vào đầu mình, bộ não hồng có mắt bật ra phía trên, nếp nhăn gọn, nghĩ thì loé tia nhỏ. Khác 头 là cái đầu cậu bé và bóng đèn.
- 骨: khúc xương trắng có mắt, mực tung lên ném đi, chó (`cho`) nhảy đớp gọn, vẫy đuôi; xương vẫn cười.
- 肌: anh thanh niên (nhân vật mới `thanhnien`, người, vai rộng, áo ba lỗ) gồng tay, **bắp tay nổi cuồn cuộn nháy đỏ**; con mực bên cạnh bắt chước, bắp tay mực xẹp lép.
- 皮: *vỏ, da*. Quả chuối có mắt được lột vỏ, ba dải vỏ mở ra và **vỏ nháy đỏ**; chuối thấy mình trơ ra thì ngượng, kéo vỏ che lại. Khác 肤 là da người.

## 4. Nhịp làm

Vẽ nhân vật gốc ở mục 2 trước, chụp to để tự soi, rồi mẻ đầu 4 đến 5 chữ (K: 身 头 手 腰 背; L: 眼 牙 耳 目; M: 掌 指 胃 心 肌), sửa một vòng, nhắn `main` đường dẫn ảnh rồi làm tiếp không chờ. Thà một ý gọn còn hơn ba ý chen nhau. Mỗi mẻ hai vòng, ba là tối đa.

Thư mục tạm: `/tmp/claude-1000/s/063817514659/scratchpad/<K, L hoặc M>/`.

Báo cáo cuối như mục 7 của `giao-viec-3.md`, thêm dòng kết quả của `kiem.cjs`.
