# Giao việc 5: nhóm 14, 15 (27 chữ, hai người)

276 chữ của nhóm 1 đến 13 đã xong. 27 chữ này phải như cùng một tay với chúng. Quy ước chung nằm ở `giao-viec-3.md`; tệp này chỉ ghi phần mới.

| Người | Chữ | Tệp được sửa |
|---|---|---|
| I | 14 phần đầu: 钱币元财宝金银玉珠铁钢煤矿 (13) | `nhom/14.js` |
| J | 14 phần sau: 玻璃塑货礼奖 (6), và 15 Xe cộ, đường sá: 车船路道途街桥航 (8) | `nhom/14b.js`, `nhom/15.js` |

**Mọi tệp khác không ai được sửa một dòng nào**, kể cả nhóm 11 đến 13. Cần gì ở đó thì nhắn `main`. Ba tệp mới đã tạo sẵn và đã được nạp.

## 1. Đọc, theo thứ tự

1. `giao-viec-3.md` mục 1 và mục 3 đến 7 (bỏ mục 2, 8): phong cách, cách diễn, cú pháp, cách chụp, giới hạn. Giới hạn ở mục 7 vẫn nguyên.
2. `giao-viec-4.md` mục 2 và 3: bài học và `DO_CANH.chuHan`.
3. Kịch bản phần mình trong `../muc-dien/nhom-chu.md`.
4. Chụp và nhìn tờ mẫu: `"mau|c=箱网键鼓枪环词戏&ta=1.6,3.4,5.4&nho=1|1500"`.
5. Đọc mã `箱` trong `nhom/10.js`, `网` và `轮` trong `nhom/11.js`, `词` trong `nhom/13.js`. Chú thích đầu `canh.js` là toàn bộ cú pháp.
6. `node cong-cu/kiem.cjs ten` in mọi tên đã có. **Có rồi thì dùng lại**: `dongxu`, `kimcuong`, `nhanda`, `daychuyen`, `ruong`, `tuitien`, `xeoto`, `congnhan`, `ngai` (vest xám), `nhanvien`, `DO_THEM.kiem`, `DO_CANH.nha`…

## 2. Đồ mới của main

- **Hoá hình nhiều lần liền nhau**: `hoa` nhận cả danh sách, `hoa: [{ ai: 'b', t: 2, giay: 0.9 }, { ai: 'c', t: 4.5, giay: 0.9 }]`. Cuối cảnh mực chảy về chữ từ dáng cuối cùng. Trong mã của cảnh, `vai.x.chuoi[1].m` là con mực của lần hoá thứ hai.
- `chup.cjs` chụp ba tờ song song và dừng ngay khi trang lỗi, nên cứ gộp 3 đến 6 tờ vào một lệnh.

## 3. Quyết định cho từng chữ

Ý của chủ dự án là gốc; dưới đây là cách làm cho các chữ gần nghĩa **không giống nhau**. Chỗ nào bạn có ý gọn hơn, rõ hơn thì làm và báo lại.

"Có mắt" nghĩa là vật ấy là nhân vật. Màu: vàng thỏi, bạc, sắt, thép, than phải phân biệt được ngay từ màu.

### I: tiền và của quý

Ba chữ tiền phải khác nhau từ cái bóng:

- **钱** (tiền nói chung): một xấp tiền giấy có mắt, cạnh chân là chồng xu nhỏ. Hành động: xấp tiền xoè ra như quạt tay rồi phe phẩy, xu nảy lách tách, chụm lại.
- **币** (đồng xu): dùng `dongxu` thật to, một mình. Hành động: búng lên, lật vài vòng trên không, rơi xuống xoay tít trên mép, chậm dần, lảo đảo rồi đứng lại, loé một cái.
- **元** (đơn vị tệ): một tờ 1 tệ nằm ngang chiếm khung, số "1" và ký hiệu "¥" to; **chân dung in giữa tờ tiền chính là con mực**, mắt chân dung là mắt của tờ tiền. Ký hiệu ¥ nháy đỏ. Duyên: quả táo có mắt đeo thẻ giá "¥1" nhảy vào cạnh, hai bên gật đầu, vừa đúng giá. Chỉ là tiền hoạt hình, đừng vẽ giống tiền thật.

Của cải và báu vật là một cặp, cùng đống châu báu nhưng khác chuyện:

- **财**: của cải nhiều và cứ dày thêm. Tiền, thỏi vàng, thỏi bạc, ngọc, mỗi thứ đôi mắt, rơi lộp độp chất thành núi; con mực trồi đầu ra từ đỉnh núi của, mắt cười.
- **宝**: quý vì chỉ có một. Từ giữa đống ấy **một viên ngọc đỏ** từ từ bay lên, toả sáng, mọi thứ khác ngước nhìn theo, mắt tròn. Rồi nó đáp xuống chiếc gối nhung, thứ gì cũng nép ra nhường chỗ.

Vàng và bạc cũng là một cặp, cùng bố cục, mực ôm đống thỏi:

- **金**: thỏi vàng hình thang xếp tháp. Mực ôm, dụi má, rồi tung vàng lên trời, vàng rơi như mưa, một thỏi rơi trúng đầu.
- **银**: thỏi bạc nguyên bảo (hình thuyền, bầu ở giữa). Mực ôm, lấy khăn lau một thỏi tới khi sáng loáng, thỏi bạc soi được **bóng hai con mắt của mực**, mực giật mình rồi cười.
- **玉**: viên ngọc lục bảo có mắt trong tay mực, tay kia giơ kính lúp lên soi. Qua kính, **mắt viên ngọc to đùng** chớp một cái. Ánh xanh hắt lên người mực.
- **珠**: con trai dưới nước, hai mảnh vỏ khép, có mắt, vài bọt khí. Mở vỏ, ngọc trai trắng trên lưỡi hồng toả sáng, ngọc mở mắt tí hon, hai mẹ con nhìn nhau. Đừng dùng lại `conso` nguyên dáng, vì 珠 phải có hai mảnh vỏ mở ra.

Ba chữ lò rèn dùng chung nhân vật mới **Mực thợ rèn** `thoren` (khăn đỏ thẫm buộc đầu, tạp dề da nâu, búa), nhưng ba thời điểm khác nhau:

- **铁** (sắt, đen xám, thô): cục sắt có mắt trên đe, nóng đỏ dần, búa nện ba nhát theo nhịp, mỗi nhát đổi dáng một chút, tia lửa bắn, thành **móng ngựa đen** (hoặc cái chảo gang, cái nào đọc rõ hơn). Mắt nheo lại lúc búa xuống. Không ai đau.
- **钢** (thép, sáng loáng): bắt đầu khi thanh kim loại đã đỏ rực trong kìm; nhúng vào thùng nước, "xèo", khói trắng phủ, nhấc lên là **thanh kiếm thép sáng choang** có mắt, vệt sáng chạy dọc lưỡi. Mực soi lưỡi kiếm.
- **煤** (than): đống than đen lóng lánh có mắt trước miệng lò. Mực xúc một xẻng hất vào, lửa bùng cao, mặt mực và than ửng cam. Duyên: một viên than bé tự nhảy tót vào lò rồi đỏ hồng, mắt cười. Than đen đứng cạnh mực đen: than có cạnh góc, mảng xám xanh loé sáng, và đứng tách khỏi mực.
- **矿** (mỏ): trong hầm, vách đá tối, mực đội mũ bảo hộ có đèn, tia đèn quét tới đâu quặng vàng, bạc, kim cương lấp lánh tới đó. Cuốc ba nhát, viên quặng bật ra có mắt, rơi gọn vào xe goòng đầy ắp. Mực đen trên vách tối dễ chìm: vách màu nâu đất vừa phải, mực đứng trong vùng đèn sáng.

### J: thuỷ tinh, hàng, quà

- **玻** và **璃** tách làm hai cảnh. **玻**: tấm kính trong veo có mắt, khung mảnh, vệt loáng chạy chéo ở góc. Con mực đi tới không thấy kính, **đâm cộp, mặt dẹt vào mặt kính**, trượt xuống, kính chớp mắt cười. Nhìn xuyên qua kính phải thấy mực hơi ngả xanh, thế mới là kính. **璃**: khối pha lê có mắt đứng trong nắng, tia nắng đi vào một bên, bên kia **toả ra dải bảy màu** đổ lên mình con mực đang ngồi, mực giơ tay hứng. Hai cảnh trong veo, sáng, ít màu ngoài dải màu ấy.
- **塑** (nặn tượng, nhựa): chủ dự án nhờ nghĩ giúp. Ý chính là *một chất dẻo, bóp nặn ra hình gì cũng được*. Cục dẻo có mắt trên bàn xoay; mực vuốt, bóp, cục dẻo phồng chỗ này lõm chỗ kia rồi hoá thành **tượng chính con mực đang gồng tay khoe cơ bắp** (`hoa` lần 1); mực thật ngắm, bắt chước dáng tượng. Mực bóp tiếp, tượng hoá thành **chai nhựa** (`hoa` lần 2), bóp lõm "cóp" rồi tự bật phồng lại. Cùng một màu suốt cả ba dáng để thấy vẫn là chất ấy. Tay nặn phải chạm vào khối.
- **货** (hàng hoá): các thùng hàng có mắt là vai chính. Xe tải thùng hở `xetai`, ba bốn thùng khác cỡ đã ngồi trên xe, mực chuyển nốt thùng nữa lên, xe nổ máy chạy. Duyên: một gói bé xíu bị bỏ quên, lạch bạch nhảy theo rồi phóc lên xe.
- **礼** (quà): hộp quà to thắt nơ, có mắt. Lắc nhẹ, nghi nghi, nắp bật tung, hoa giấy bay, con mực nhô đầu lên vẫy tay, cái nơ dính trên đầu.
- **奖** (giải thưởng): bục nhận giải, `ngai` (Mực mặc vest) trao **chiếc cúp vàng có mắt** cho con mực; mực nhận bằng hai tay, giơ cao quá đầu, hoa giấy rơi, cúp ưỡn ngực tự hào. Khác 证 ở 13 là tờ bằng khen.

### J: xe cộ, đường sá

- **车**: dùng `xeoto`. Xe chạy tại chỗ giữa khung, vạch đường trôi ngược, bánh quay, khói phụt từng cụm sau đuôi. Duyên: xe hắt xì một cái, khói phụt ra to gấp ba, xe giật mình.
- **船**: tàu chở hàng `tauhang` có mắt ở mũi (thuyền Việt xưa vốn vẽ mắt ở mũi), thùng hàng nhiều màu xếp trên boong, ống khói nhả khói, nhấp nhô theo sóng. Duyên một nhịp: con cá nhảy lên nhìn, hoặc sóng to nâng tàu lên rồi thả xuống.

Ba chữ đường là chỗ khó nhất, phải thành ba ý khác hẳn nhau:

- **路** (con đường, thứ để đi): **chính con đường là nhân vật**. Nó trải ra từ góc dưới trái, uốn một khúc, lên tới góc trên phải, vạch kẻ hiện lần lượt, có mắt ở khúc gần ta. Rồi xe con nhiều màu nối nhau chạy qua, đường liếc theo từng chiếc, xe chạy gần mắt thì nhắm tịt.
- **道** (con đường trừu tượng, đường đời, con đường lý tưởng): chủ dự án nhờ nghĩ giúp. Con đường nhỏ ngoằn ngoèo dẫn lên đỉnh núi, trên đỉnh có **ngôi sao vàng toả sáng**. Mực em trai bước vào đầu đường; mỗi khúc quanh đi khuất sau một tảng đá hay gốc cây rồi hiện ra **lớn hơn một tuổi**: `emtrai` → `anh` → `bo` → `ong` chống gậy. Tới đỉnh, ông đứng cạnh ngôi sao, quay lại nhìn; dấu chân suốt con đường sáng lên. Đi thật chậm rãi và gọn, tối đa 11 giây, càng ít cảnh vật càng hay. Không chữ, không cờ. Người ở xa có nhỏ đi nhưng vẫn phải nhận ra từng người ở ô 360 px, nên đường dốc đứng hơn là lùi xa.
- **途** (đang ở dọc đường, chưa tới): nhìn ngang, xe ở giữa khung, `caytaotron`, `caythong`, cột cây số trôi ngược qua lớp gần lớp xa, hành lý buộc trên nóc. Mực em trai thò đầu ra cửa sổ sau, bong bóng **"Sắp tới chưa?"**; cột cây số trôi qua ghi số còn to; em ngả đầu chán nản. Hàng cây có mắt ngó theo xe. Xe phải khác 车 để hai cảnh không lẫn: nên là xe khách nhỏ hoặc xe có nóc chở đồ, màu khác.
- **街** (phố): dãy nhà cao tầng khác màu, khác cao thấp, ngôi nào cũng có mắt, nhún nhảy so le, cửa sổ bật đèn lần lượt, dưới chân có vỉa hè, biển hiệu và vài con mực qua lại. Duyên: một căn nhà cũ bé tí kẹp giữa hai toà cao, nhón chân lên cho bằng. Nhốn nháo mà không rối: tối đa sáu nhà.
- **桥**: cây cầu vòm to có mắt bắc qua sông, mực đi từ bờ này sang bờ kia. Cầu nhìn theo; tới giữa cầu bị chân mực làm nhột, mắt cười, rung nhẹ. Bóng cầu lung linh dưới nước nếu vẽ gọn được.
- **航** (đi tàu, đi máy bay): một chuyến đi liền mạch, cùng một con mực đội mũ thuyền trưởng ngồi lái. Thuyền nhỏ chèo tay → **tàu thuỷ** → **máy bay** (`hoa` hai lần), vật nào cũng có mắt; lúc hoá máy bay thì sóng hoá mây, cả khung nghiêng lên trời. Phương tiện luôn ở giữa, sóng và mây trôi ngược.

## 4. Nhịp làm

Mẻ đầu 5 đến 6 chữ, có cả chữ dễ lẫn chữ khó (I: 钱 币 元 铁 玉; J: 礼 玻 塑 路 道), chụp, sửa một vòng, nhắn `main` đường dẫn ảnh rồi làm tiếp không chờ. Kịch bản khó là chỗ để dành công: thà một ý gọn còn hơn ba ý chen nhau. Mỗi mẻ hai vòng, ba là tối đa.

Thư mục tạm: `/tmp/claude-1000/s/063817514659/scratchpad/<I hoặc J>/`.

Báo cáo cuối như mục 7 của `giao-viec-3.md`, thêm dòng kết quả của `kiem.cjs`.
