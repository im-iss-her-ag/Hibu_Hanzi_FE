# Giao việc 3: bản chung cho năm người

Chủ dự án đã xem bản đang có và chốt **chỉ làm bản Khối màu**: "nhìn sinh động hơn hẳn". Bản này đứng trên `giao-viec.md` và `giao-viec-2.md`.

## 1. Đích

App học chữ Hán cho người Việt. Bấm một chữ, chữ chảy thành cảnh có mực diễn đúng nghĩa, không có chú thích. Chủ dự án mê hai tệp `muc-huong.html` (hàng "Khối màu") và `muc-chu.html`: "clean, tối giản nhưng nhìn là hiểu luôn", "vừa đơn giản nhưng rất tinh tế". Mọi cảnh mới phải trông như cùng một tay với hai tệp ấy.

Kịch bản của chủ dự án ở `../muc-dien/nhom-chu.md`, và họ dặn: "tôi mô tả thế chứ các bạn sẽ phát triển ý tưởng đó tốt hơn tôi". Nghĩa là giữ đúng ý và đúng nhân vật, còn bố cục, nhịp, chi tiết duyên dáng thì tự làm cho hay hơn.

| Người | Nhóm chữ | Tệp được sửa |
|---|---|---|
| A | 1 Gia đình, 2 Xưng hô | `canh.js`, `nhan-vat.js`, `nhan-vat.md` |
| B | 3 Bạn bè, con người | `nhom/3.js` |
| C | 4 Nghề nghiệp, 5 Con vật | `nhom/4.js`, `nhom/5.js` |
| D | 6 Số đếm, 7 Cây hoa quả, 8 Đồ ăn | `nhom/6.js`, `nhom/7.js`, `nhom/8.js` |
| E | 9 Bếp, 10 Đồ trong nhà | `nhom/9.js`, `nhom/10.js` |

`khung.js`, `do-canh.js`, `kieu.css`, `xem.html`, `nap.js`, `chu.js`, `cong-cu/` do main giữ. Cần gì ở đó thì nhắn `main`, đừng tự sửa.

## 2. Đọc gì, theo thứ tự (đủ rồi, đừng đọc thêm cho tốn)

1. Tờ mẫu: chạy lệnh ở mục 6 với `c=爸奶他苹饭本`, rồi nhìn. Đây là chuẩn phải bằng.
2. `nhom/7.js` và `nhom/8.js`: cách khai một vật và một cảnh. `canh.js`: chú thích đầu tệp là toàn bộ cú pháp cảnh, và ba cảnh mẫu.
3. `nhan-vat.js`: 12 dòng chú thích đầu, bảng màu `MAU_SAC`, mấy hàm vẽ (`mien`, `vach`, `cham`, `vay`, `coAo`, `caVat`, `ao`…), nhân vật `bo`, `cho`. Danh sách nhân vật đủ: `grep -n "ten: '" nhan-vat.js`.
4. `khung.js` dòng 54 đến 120: tư thế tay `THE_TAY` và động tác `VIEC` có sẵn. Phần còn lại chỉ mở khi thật cần.
5. Mục kịch bản của nhóm mình trong `nhom-chu.md`. Người A đọc thêm mục 4, 5 của `giao-viec.md`, người B đọc thêm mục 4, 5 của `giao-viec-2.md`.

## 3. Phong cách: các số phải giữ

- **Mảng màu phẳng cắt như giấy**, đường viền mềm bằng `outline([[x, y, độ mềm], …])`, hai bên lệch nhau một chút. Không viền đen quanh hình, không đổ bóng, không chuyển màu, không hoạ tiết.
- Một vật có một màu thân, thêm 2 đến 5 mảng và vài nét trong (`vach`, dày 2 đến 5). Nét thứ mười mà bỏ đi vẫn hiểu thì bỏ.
- Màu lấy trong `MAU_SAC`. Thiếu thì thêm mã màu cùng độ trầm ấm, không dùng màu chói. Nền giấy kraft nên màu trắng nổi rất đẹp, dùng nhiều.
- **Mắt**: hai chấm, `to` 1.3 đến 1.7, cách nhau 12 đến 15. Thân tối thì mắt trắng (mặc định), thân sáng thì `mauMat: M.muc`. Không miệng, không mày, không má hồng.
- **Cỡ**: vật đứng một mình cao hoặc rộng khoảng 55 đến 70% khung. Cảnh nhiều vai thì mọi mắt vẫn thấy rõ ở ô 360 px. Lề ít nhất 40 trên 1024. Chân chung một mặt đất.
- Người là mực đen, mặc đồ có màu. **Đồ vật, cây, con vật thì cả thân mang màu của nó** (`mau: { mau: … }`), vì là mực hoá thành.
- Vật có mắt là nhân vật: nó ngó, chớp, nhún, cười. Không vật nào đứng im như tranh.
- Bộ nhân vật cố định: Mực bố lúc nào cũng là `bo`. Không vẽ lại người đã có, chỉ thêm đồ bằng `DO_THEM`.

## 4. Diễn

- Vòng đời một cảnh: chữ → chảy thành **viền thân trơn** của vật hoặc người → mắt mở, các mảng bung ra lần lượt → diễn → chảy về chữ. Khung lo hết phần chảy, bạn chỉ khai `than.D` cho đẹp: nhìn riêng cái bóng đã đoán ra vật gì thì chuyển cảnh mới sướng. Không vẽ chữ gốc mờ phía sau.
- Nghĩa phải rõ trong **1,5 giây đầu** sau khi thành hình. Màn diễn `D` mặc định 7,9 giây, tối đa 11 khi kịch bản có truyện (根, 甲, 种…).
- Mỗi cảnh một hành động đáng nhớ, có lấy đà và dư âm, còn lại là nghỉ và chớp mắt. Vật rung lắc liên tục là hỏng.
- Người chính vẫy tay, người phụ đứng cạnh và chớp mắt, trừ khi kịch bản nói khác.
- **Nhấp nháy đỏ** luôn dùng `sang: nhapDo(từ, đến)` như `DO_THEM.gocdo`, để mọi chữ nháy cùng một kiểu. Lúc phần ấy nháy, không để thứ gì khác màu đỏ son cạnh tranh.
- Chất lỏng, khói, cờ, quạt: vẽ lại theo giờ `t` bằng `song` hoặc trong `dung`. Tất cả tính từ `t`, `ta`, không dùng biến cộng dồn hay `Math.random()`, vì người xem kéo thanh trượt tới lui.

## 5. Khai báo

Vật: `vat(tên, rộng, cao, D, mat, mon, { mau, mauMat })`, đơn vị của mực (Mực bố cao 124), gốc ở giữa chân, y âm là lên. Khai xong thì diễn như người: `nhin`, `nhay`, `nhun`, `nghieng`, `mat vui`, `noi`…

Mỗi món trong `mon(kieu)`:

| Khoá | Nghĩa |
|---|---|
| `lop` | `sau`, `ao` (cắt theo thân), `than`, `mat` (đi theo mặt), `truoc`, `cam` (nằm trong tay, thêm `tay: 'P'`) |
| `thu` | thứ tự bung ra. `goc`: điểm bung và điểm lắc |
| `lac`, `xien`, `dai` | lắc theo trễ khi thân chuyển động. `vien: 1`: có viền giấy tách khỏi thứ phía sau |
| `sang: (t) => 0…1` | độ đậm theo giờ |
| `dong: (t) => 'translate(…) rotate(…)'` | món tự chuyển động (nắp bật, kim quay) |
| `song: (nhóm, t) => …` | vẽ lại món mỗi khung hình (mặt nước, khói, ngọn lửa) |

`t` trong ba khoá cuối là giây diễn. Vẽ một bản là đủ, `kieu` luôn là `'mau'`.

Cảnh, ngoài cú pháp ở đầu `canh.js`: `the[tên].xoay` (độ) quay quanh giữa thân, `the[tên].dat` 0 đến 1 là độ đậm bóng đất (bay cao thì giảm), `the[tên].hien` cho vai `rieng: 1` hiện ra. `CHUNG` cho hai chữ dùng chung một cảnh. Có sẵn `hoiNong(k, …)`, `keoMut`, `matCuoi`, `DO_CANH.datNha(…)`. Bong bóng thoại: động tác `noi`. Hai con khoác vai, đưa đồ cho nhau: chỉnh trong `sua` bằng `vaoRieng`.

Trong tệp nhóm, **mọi `const` phải nằm trong ngoặc nhọn `{ }`**, thứ cho người khác dùng thì gắn vào `NHAN_VAT`, `DO_THEM`, `DO_CANH`, `THE_TAY`, `VIEC` bằng `Object.assign`. Trùng tên hằng ở ngoài cùng là hỏng cả trang.

**Đồ dùng chung, mỗi thứ một người vẽ. Vẽ những món này đầu tiên:**

| Người vẽ | Khoá | Ai dùng nữa |
|---|---|---|
| A | `DO_THEM.sach` (quyển sách trong tay) | B, C |
| B | `NHAN_VAT.cogiao`, `hoctro`, `DO_CANH.bang` (bảng đỏ), `DO_THEM.kiem` | C (师, 傅), D (半, 棵, 核) |
| C | `NHAN_VAT.vua`, `DO_CANH.ngai` (ngai vàng), `DO_CANH.co` (cờ đỏ sao vàng bay) | B (民, 队) |
| D | `NHAN_VAT.thit`, `trung`, `batcanh`; có sẵn `batcom`, `tao`, `caytao` | E |
| E | `NHAN_VAT.ban`, `ghe`, `tuitien` | C (商), D (餐, 食) |

Chưa có thì làm cảnh khác trước, cuối cùng quay lại. Đừng vẽ trùng.

## 6. Cách làm cho gọn

Chụp: `node cong-cu/chup.cjs ra=<thư mục tạm> "ten|c=苹饭&ta=1.2,3,5,7&nho=1|1500"`. `nho=1` xếp 8 ô một hàng, nên một ảnh xem được 4 đến 6 chữ. `u=.2,.5,.8` xem lúc đang chảy. `nv=bo,tao` xem riêng nhân vật. Lỗi console in ra luôn.

- Vẽ theo mẻ 5 đến 8 chữ: viết cả mẻ, chụp một tờ, sửa một lượt, chụp lại. **Mỗi mẻ hai vòng, ba là tối đa.** Đọc ảnh rộng không quá 1500.
- Tự hỏi với từng cảnh: che tên đi, người chưa biết chữ này có gọi đúng tên không? Có chỗ nào thừa để bỏ không? Đặt cạnh tờ mẫu có lạc quẻ không?
- **Xong mẻ đầu thì nhắn `main` đường dẫn ảnh rồi làm tiếp luôn, không chờ.** Góp ý sẽ tới giữa chừng, áp dụng cho cả mẻ đã làm.
- Khi hết nhóm: chụp cả nhóm ở ba thời điểm, chụp lúc chảy (`u=.35,.6,.85`), kéo thử đoạn giữa có chuyển động nhanh. Rồi báo cáo.

Thư mục tạm riêng: `/tmp/claude-1000/s/063817514659/scratchpad/<chữ cái của bạn>/`.

## 7. Giới hạn

Chỉ sửa tệp của mình ở bảng mục 1 và thư mục tạm. Không sửa `nhom-chu.md`. Không git, không cài gói, không mạng, không artifact, không đụng `.env`, không chạy BE. Mỗi lệnh dưới một phút, một trình duyệt một lúc, chỉ tắt tiến trình mình mở. Tự làm, không giao cho agent khác.

Báo cáo cuối: đường dẫn ảnh, tên nhân vật và đồ mới (mỗi thứ một dòng), chỗ làm khác kịch bản và vì sao, chỗ chưa ưng. Ngắn và thật.

## 8. Quyết định cho những chỗ kịch bản để trống hoặc mơ hồ

**Nhóm 3 (B).** Theo `giao-viec-2.md` mục 4, 5, chỉ bản Khối màu. 民 đã có kịch bản: Mực vua đứng trên ngai vàng ở giữa phía sau, bốn mực dân thường đứng hai bên phía trước vẫy chào. Người dân mới là nghĩa chính, nên dân đứng gần, to, rõ, mỗi người một món đồ quê (nón lá, khăn rằn, áo nâu, gánh rau), vua lùi xa và nhỏ hơn. Khác 王 ở chỗ đó.

**Nhóm 4 (C).** 兵 và 军 chung một cảnh. 师: Mực cô giáo cạnh bảng đỏ, một mình, vẫy tay (班 mới có học trò). 士: y tá, áo trắng ngắn, mũ y tá có dấu cộng đỏ. 者: nhà báo chụp đám đông, máy ảnh loé sáng. 官: hai người khiêng kiệu bước nhịp nhàng, kiệu nhún theo. 王: đứng trước ngai vàng, vương miện vàng, áo choàng.

**Nhóm 5 (C).** 20 con vật để trống kịch bản, nghĩa là **vẽ chính con vật ấy**, một mình, chiếm khung, cùng kiểu với con Chó đang có (`cho`). 狗 dùng luôn `cho`. Mỗi con một nét nhận dạng phóng to (tai thỏ, vòi voi, mào gà, bờm ngựa, sừng dê) và **một hành động riêng của nó**: gà mổ thóc, vịt lạch bạch, thỏ nhảy, voi vung vòi, rắn trườn, chim vỗ cánh, cá bơi. 虎 và 猫 phải phân biệt ngay (vằn, chữ vương trên trán, dáng to). 龙 là rồng Á Đông uốn lượn, thân thiện. 毛: nhúm lông mềm có mắt, rồi biến liền mạch thành đồng xu (dùng `hoa`). 甲: rùa bò, mai nháy đỏ, bò ra khỏi khung, rồi bục 1, 2, 3 với rùa nhất, thỏ nhì, mực ba. 尾, 角: con vật đang làm việc của nó, đúng cái đuôi, cái sừng nháy đỏ.

**Nhóm 6 (D).** Một nhân vật duy nhất, một cái bảng duy nhất, cả nhóm đồng bộ: Mực cơ bản giơ bảng số to. 百: Mực ông cầm bảng 100. 千: 1.000. 万: 10.000. 亿: 100.000.000, bảng dài phải ôm bằng hai tay. 两 (hai cái, đếm đồ vật): mực giơ bảng 2, hai quả táo có mắt hai bên. 俩 (hai người): hai mực khoác vai cùng giơ một bảng 2. 双 (một đôi): mực giơ bảng 2, cạnh một đôi giày có mắt. 半: chủ dự án muốn giữ như bản cũ, xem dòng 半 trong `../muc-dien/canh/h1.txt` và `../muc-dien/bo-sung/h1.js`, dựng lại ý ấy trên khung mới. 数: số chạy 0 đến 9 rồi về 0, bảng lật nhanh gọn.

**Nhóm 7 (D).** Cả nhóm là mực hoá thành cây quả, có mắt nhắm mở. 花: khóm hoa nở, 朵: một bông to nở từ nụ, 草: khóm cỏ rung trong gió. 树, 木: Cây táo, 木 thì lại gần hơn cho thấy thân gỗ. 林: ba cây. 森: nhiều cây nhỏ chồng lớp kín bề ngang. 棵: mực chém đứt ngang, phần gốc còn lại nháy đỏ. 根: theo đúng truyện chú Cuội trong kịch bản, cây bật rễ bay lên mặt trăng, dừng lại lúc rễ nháy đỏ, rồi mực và cây bay hút vào trăng. 葡, 萄 chung cảnh. 本 và 苹 đã xong làm mẫu.

**Nhóm 8 (D).** 菜, 蔬 chung cảnh; 咖, 啡 chung cảnh. 汤, 汁, 茶, 酒, 啤, 咖 phải khác nhau từ cái bóng của vật đựng: bát tô, cốc thuỷ tinh cao có ống hút, chén trà có quai và lá trà, hồ lô thắt eo, vại bia có quai và bọt, tách thấp có đĩa. Nước ép là đồ lạnh nên sủi bọt, đừng bốc hơi. 餐: bàn ăn đủ món. 食: từng món thay nhau hiện ra. 米: bông lúa. 饭 đã xong làm mẫu.

**Nhóm 9 (E).** 碗: bát không, cùng dáng `batcom`, cho thấy lòng bát. 锅: nồi canh sôi, nắp nảy. 刀: dao sáng loáng, mực đứng cạnh rụt lại sợ, không ai bị thương. 盖: chai có mắt, nắp nháy đỏ rồi bay lên đậy lại. 厨: bếp đủ đồ nhưng vẫn thoáng, mực là tâm điểm. 柴: đống củi cháy, lửa đỏ, khói bay.

**Nhóm 10 (E).** 椅, 座 chung cảnh; 垃, 圾 chung cảnh. 门: cửa hai cánh, 户: cửa một cánh, phân biệt ngay. 壁: chủ dự án bảo khó tả, cứ thử: vách gỗ ván hoặc vách ngăn trong nhà, mực áp tai nghe bên kia, khác hẳn 墙 là tường gạch đỏ. 镜: bóng trong gương làm theo ngược chiều, lệch một nhịp cho vui. 扇: gió thổi tua mực bay ngang. 钟: kim chạy, chuông đổ. 箱: rương mở ra châu báu sáng vàng. 袋: túi vải thắt dây. 包: túi xách thời trang. 伞: ô bật mở, mưa rơi, mực trú dưới.
