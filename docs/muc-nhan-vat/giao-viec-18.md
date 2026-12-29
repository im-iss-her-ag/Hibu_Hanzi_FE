# Giao việc 18: Phần 40 và 41, chữ trừu tượng (48 chữ)

Đây là loạt đầu tiên của các chữ **không chỉ vật nào cả**. Mỗi chữ là một tình huống quen thuộc, nghĩa nằm ở **khoảnh khắc bất ngờ** của tình huống. Kịch bản nguyên văn của chủ dự án: `../muc-dien/nhom-chu.md`, mục `## 40.` và `## 41.` (đọc cả "Ý chung"). Main đã chia cảnh theo giây; người vẽ lo hình và chuyển động.

| Mẻ | Chữ | Tệp được sửa |
|---|---|---|
| 1 | 不 否 别 太 最 极 超 再 还 | `nhom/tt-40.js` |
| 2 | 就 刚 忽 突 正 悄 渐 暂 在 | `nhom/tt-40.js` |
| 3 | 第 序 初 始 终 原 现 久 永 迟 | `nhom/tt-41.js` |
| 4 | 预 继 续 延 止 毕 完 成 史 历 | `nhom/tt-41.js` |
| 5 | 经 世 辈 代 替 遍 顿 速 迅 缓 | `nhom/tt-41b.js` |

**Xong mỗi mẻ thì báo cáo rồi dừng.** Main duyệt xong mới làm mẻ sau. Ba tệp trên đã tạo sẵn và đã được nạp; không sửa tệp nào khác.

## Cách làm

1. Đọc `giao-viec-11.md` **chỉ đoạn giữa `<!-- CHUNG -->` và `<!-- HET CHUNG -->`** cùng đoạn sau `<!-- BAI HOC -->`. Đó là luật chung: phong cách, cỡ, bộ đồ `DO_CANH.dt`, cách chụp. Rồi đọc chú thích đầu `canh.js`.
2. Đọc `nhom/dt-dong.js` từ dòng 210 tới hết cảnh 散, và cảnh 祝. Chép khối hàm nhỏ ở đầu (`mo lop net buong anTay de tua`) vào tệp của mình. Cần tua cầm, đỡ, móc đồ thì chép `quan vong ap moc` của `nhom/dt-nang.js`.
3. **Đồ đã có thì dùng lại**: `node cong-cu/kiem.cjs ten` liệt kê hơn 500 nhân vật và đồ. Mỗi chữ dưới đây có ghi mẫu; `grep -n "tên:" nhom/*.js` để tìm. Không dựng từ trang trắng.
4. **Mọi tên trong một tệp nằm trong `{ }`**; tên mới thêm vào bảng chung không được trùng tên cũ (`kiem.cjs` sẽ báo GHI ĐÈ).
5. **Tối đa 3 lượt chụp mỗi chữ**, chụp gộp nhiều chữ một ảnh. Cuối mẻ: một tấm gộp 8 khung mỗi chữ, một tấm khung chảy `u=.35,.6,.85`, `kiem.cjs`, `nhip.cjs <các chữ>`. Báo cáo dưới 15 dòng, nói thẳng chỗ chưa ưng.
6. Không commit, không artifact, không mạng, không sửa `nhom-chu.md`, không đụng code app, BE hay `.env`.

## Luật riêng của chữ trừu tượng

- **Một cảnh, một ý.** Người chưa biết chữ xem một lượt phải nói được nghĩa. Chi tiết nào không giúp hiểu nghĩa thì bỏ. Nền trống là mặc định.
- **Khoảnh khắc nghĩa** (ghi **đậm** trong từng chữ) phải rõ nhất cảnh: trước đó nín khoảng 0,3 giây, sau đó giữ yên ít nhất 1,2 giây cho kịp nhìn.
- **Tay mực là một xúc tu trơn.** Kịch bản viết "tay", "ngón tay", "bàn tay" thì vẫn vẽ chót tua. Không thuỳ, không ngón, không nắm đấm. Tua đi vòng ra ngoài thân, có khoảng hở. Đồ đang cầm lúc nào cũng có tua giữ.
- Mực đen chồng lên mực đen thì phải có viền giấy, hoặc áo màu. Mắt không bao giờ bị che quá 0,3 giây. Không nhân vật nào cao dưới 25% khung, trừ kịch bản cần nhỏ.
- Đồ vật là chính thì có mắt và phản ứng. Không câu chữ, chỉ hình, số và dấu.
- Các cặp dùng chung bối cảnh (始 终) thì viết một hàm, hai cảnh chạy khác nhau.
- **Tránh giống chữ đã có**: 快 慢 急 跑 等 换 停 trong các phần trước. Khi thấy trùng thì làm rõ cái riêng của chữ này.

**Tự soi từng ô ảnh** theo danh sách trong [giao-viec-14.md](giao-viec-14.md). Ba lỗi hay gặp nhất: mắt bị che, mực đen dính mực đen, nhân vật quá nhỏ.

## Mẻ 1: `nhom/tt-40.js`

**不 không.** Hai con, bạn áo cam bên phải đưa đĩa ớt đỏ (`otdo`, `dia`). 0,5 đến 1,4 đĩa chìa tới, ớt cười nham hiểm. 1,6 đến 3 mực **lắc đầu lia lịa**, đầu quay trái phải bốn nhịp, mắt nhắm tịt. 3,2 **hai tua bắt chéo trước ngực thành chữ X to**, có viền giấy, chéo rõ, nháy đỏ ba nhịp. 5 bạn chìa thêm lần nữa, mực đẩy X tới trước. 6 đến hết ớt xịu mặt. D 8,2.

**否 phủ định, bấm "sai".** Khác 不: đây là **chọn**. Hai nút tròn to có mắt trên bệ: dấu tích xanh bên trái, dấu X đỏ bên phải; mực đứng sau, giữa hai nút, cao 45%. 0,5 đến 2,4 mắt đảo qua lại, tua lơ lửng trên nút xanh, nút xanh hí hửng. 2,8 tua chuyển sang, 3,2 **ấn nút X "cộp"**, nút lún xuống. 3,4 dấu X đỏ to bật ra chiếm 60% khung phía sau mực, giữ tới 6,5. Nút xanh buồn. D 8.

**别 đừng.** Ấm nước (`amnuoc`) sôi trên bếp, hơi phun, nắp nhảy. Mực con (`mucbe`, áo vàng) bên trái chìa tua về ấm (0,5 đến 1,8), tò mò. 1,9 chót tua còn cách ấm một gang thì **tua của mẹ (`mecam`) từ bên phải vươn tới chắn ngang giữa**, dựng đứng như thanh chắn, nháy đỏ. 2 đến 3,4 cả hai đứng hình. 3,6 bé rụt tua về, giấu sau lưng. 4,6 đến hết mẹ lắc đầu nhẹ, ấm phụt một luồng hơi ngay chỗ tua bé vừa ở, bé giật mình. D 8,4.

**太 quá.** Mực cầm ốc quế to (mẫu ốc quế ở `nhom/25c.js`, `26b.js`). Viên kem nhiều màu rơi chồng lên theo nhịp: 0,5 / 0,8 / 1,1 (3 viên), tới 2,2 (6 viên), tới 3,4 (10 viên), nhịp nhanh dần. Tháp bắt đầu nghiêng, mực đảo chân giữ thăng bằng, mồ hôi. 3,6 đến 4,4 nín, tháp cong như dấu hỏi. 4,5 **đổ ụp lên đầu mực**, bắn tung toé. 5,2 đến hết mực đứng im, kem phủ như mũ, một viên cuối rơi "tõm" lên đỉnh; hai mắt chớp chớp phải thấy rõ. Tháp cao nhất vẫn trong khung. D 8,4.

**最 nhất.** Tối giản. Năm quả dưa hấu (`duahau`) có mắt xếp từ nhỏ tới to, cao từ 12% tới 48% khung. Vương miện vàng (mẫu `nhom/13b.js` dòng 201) bay từ trái: 0,8 / 1,5 / 2,2 / 2,9 lướt qua đầu từng quả, quả nào cũng nhón lên hy vọng rồi xịu. 3,6 **đội lên quả to nhất**, tia vàng, quả ấy nháy đỏ ba nhịp. 5 đến hết bốn quả nhỏ quay sang ngước nhìn, quả to ưỡn ngực. D 8.

**极 cực kỳ.** Một đồng hồ đo bán nguyệt to có mắt chiếm 70% khung: cung xanh, vàng, cam, đỏ; kim đen. 0,5 đến 1,6 kim ở xanh, mắt bình thản. 1,6 đến 2,8 sang vàng, cam, mắt lo, mặt rung nhẹ. 2,8 đến 3,8 vào đỏ, rung mạnh. 4 kim **đập kịch vào chốt chặn cuối cùng**, nảy lại rồi dính chặt; mặt kính nứt ba đường. 4,2 đến 6 kim rung bần bật ở vạch cuối, hơi phụt hai bên, vạch cuối nháy đỏ. 6 đến hết lò xo bật ra, mắt xoáy. D 8.

**超 vượt.** Nhìn ngang, nền đường trôi (`DO_CANH.duong`, xe ở `nhom/dt-xe.js`). Xe to (`xetai`) chạy trước bên phải, xe nhỏ mui trần của mực (`xemui`, thấy mặt mực) sau bên trái. 0,5 đến 1,6 mực bám đuôi, hít khói. 1,8 xe mực **lách xuống làn dưới** (thấp hơn, to hơn một chút, ở phía trước). 2,2 đến 4,2 vọt lên, qua hẳn đầu xe to, mũi tên cong đỏ theo đường vượt. 4,6 mực ngoái lại cười, vẫy. 5 đến hết xe to ở sau, mắt ngỡ ngàng, vạch gió. D 8,2.

**再 lại lần nữa.** Cầu trượt (`cautruot`, `nhom/17b.js`), mực con (`mucbe` phóng to, áo vàng) và bố đứng cạnh. 0,4 đến 1,6 trượt xuống "vèo", ngồi phịch. 1,8 giơ **một tua**, bong bóng có số `1` kèm mũi tên vòng tròn; bố gật. 2,6 đến 3,8 chạy vòng lên thang, đường nét đứt đỏ vòng về đầu cầu trượt. 4 đến 5 **trượt lần nữa y hệt**. 5,4 lại giơ tua, bố ôm trán. 6,4 đến hết bé đã ở trên đỉnh, chuẩn bị trượt. D 8,6.

**还 vẫn còn.** Đêm. Khu nhà một khối, 3 hàng 4 ô cửa sổ to, tất cả sáng vàng, trong mỗi ô có bóng người. 0,8 đến 3,8 từng ô **tắt dần**, nhịp không đều, toà nhà có mắt lim dim. 4 **chỉ còn một ô sáng**: ô này to dần ra (khung lướt tới gần) tới khi chiếm khoảng 45% khung, trong đó mực ngồi bàn học, đèn, chồng sách. 5 đến hết mực lật trang, uống ngụm nước, viết tiếp; trăng dịch nhẹ. D 8,8.

## Mẻ 2: `nhom/tt-40.js`

**就 thì, liền ngay.** Mực và bóng đèn treo to có mắt (`dentran` hoặc `bongden`). Phòng tối dịu. 0,9 hai tua vỗ "bốp" → **đèn sáng ngay trong 0,05 giây**, phòng bừng vàng, vạch nối ngắn đỏ từ chỗ vỗ tới đèn loé cùng lúc. 2,2 vỗ, tắt ngay. 3,4 vỗ, sáng. 4,4 / 4,8 / 5,2 vỗ nhanh ba cái, đèn theo kịp từng cái. 6 đến hết mực vờ vỗ mà không chạm, đèn chớp hụt, lườm. D 8.

**刚 vừa mới.** Trạm xe (`bientram`), xe buýt (`xebuyt`). 0,4 xe đang đỗ, cửa khép. 1 xe **lăn bánh rời trạm**, đúng 1,3 mực hớt hải chạy vào từ trái, tua với. 1,6 xe đã ở nửa phải khung, khói còn nguyên ba cụm ngay chỗ đỗ, vệt bánh nét đứt đỏ. 2,4 mực đứng đúng chỗ xe vừa đỗ, khói quấn quanh, ho. 3,4 đến 5 đuôi xe còn thấy ở mép phải, mắt xe ngó lại. 5,4 đến hết khói tan, mực ngồi bệt nhìn đồng hồ tay. Xe không ra khỏi khung trước giây 5. D 8,4.

**忽 bỗng nhiên (trời).** 0,3 đến 2,6 nắng, mực huýt sáo dạo bước, nốt nhạc, chân bước tại chỗ, cỏ trôi. 2,7 **đám mây đen (`mayden`) lao vào từ mép phải, phanh kít ngay trên đầu mực**. 3 mưa trút đúng một cột lên đầu mực, xung quanh vẫn nắng khô. Mực đứng hình, mắt tròn. 4,4 mực nhích sang trái, mây nhích theo; nhích phải, mây theo. 6,2 đến hết mây bay đi, nắng lại, mực ướt nhẹp chớp mắt. D 8,6.

**突 đột nhiên (dưới đất).** Đường phố vắng, nắp cống tròn giữa đường. 0,3 đến 2,2 mực đi tới, thong thả, mọi thứ rất yên. 2,4 nắp rung khẽ một cái. 2,8 **nắp bật tung, chuột chũi (vẽ mới: thân nâu, mũi hồng, kính râm hoặc mũ thợ mỏ, có mắt) đội nắp trồi lên cao 35% khung**, vạch bùng nổ. Mực ngã ngửa, bốn tua chổng lên. 4 chuột chũi nhìn quanh, giở nắp chào như giở mũ. 5,4 thụt xuống, nắp đậy lại "coong". 6 đến hết mực lồm cồm dậy, nắp hé lên hai con mắt. D 8,6.

**正 ngay ngắn.** Tường trống, khung tranh to (`buctranh`, có mắt) treo **lệch 18 độ**, chiếm 45% khung. Mực đứng dưới, cao 45%. 0,5 đến 1,8 mực nghiêng đầu theo tranh. 2 hai tua xoay khung: quá tay sang bên kia 10 độ, rồi 5 độ, rồi 4,2 **đúng 0 độ**: đường ngang nét đứt đỏ hiện trùng khít cạnh trên, dấu tích xanh to. 5,4 đến hết tranh cười, mực lùi lại ngắm, thân mình cũng thẳng đơ. Tuyệt đối thẳng ở kết. D 8,2.

**悄 lặng lẽ.** Chó (`cho`) ngủ cuộn chiếm phần dưới bên phải, bụng phập phồng, `z`. Mực bưng khay cốc (mẫu `带`, `托`) đi từ trái sang **ngang phía sau chó, thân mực luôn thấy rõ**. 0,4 đến 5 từng bước nhón rất chậm, tua chân chạm đất không một tia nào, mỗi bước cốc trượt nhẹ trên khay, mực nín thở má phồng. 2,6 tai chó vểnh lên: mực đứng hình một chân co. 3,4 tai cụp. 5,6 qua được. 6 đến hết mực thở phào không tiếng, một tua đặt trước miệng. Chó vẫn ngủ. D 9.

**渐 dần dần.** Tối giản, nền tối `#54708f`. Cây nến to có mắt trên đĩa, giữa khung, cao 60%. Quầng sáng vàng tròn quanh lửa. Từ 0,5 tới 6,8 nến **thấp xuống từng chút đều đều**, sáp chảy đọng, quầng sáng nhỏ dần đúng theo tỉ lệ, bốn vạch nét đứt ở bên trái đánh dấu độ cao cũ. Mắt nến lim dim dần. 6,8 đến hết còn mẩu lùn 12%, lửa bé xíu lung lay. Không bước nhảy nào. D 8,4.

**暂 tạm dừng.** Vòi nước nhỏ giọt vào chậu, quả bóng nảy, mực nhảy dây hoặc tung bóng: ba thứ cùng chuyển động. Góc phải nút tròn to `⏸` có mắt. 1,8 tua mực vươn ra **bấm nút: cả khung đứng im tức thì** (bóng, giọt nước lơ lửng, tua áo), khung ngả màu nhạt, hai vạch ⏸ to mờ ở giữa. 1,8 đến 4,4 chỉ hai mắt mực còn liếc qua lại. 4,6 bấm lại, **mọi thứ chạy tiếp đúng từ chỗ dừng** (dùng một đồng hồ riêng `tc` đứng lại trong khoảng dừng). 6 đến hết chạy bình thường, nút nháy mắt. D 8,4.

**在 ở.** Nhà đỏ (`ngoinha`) chiếm 65% khung. 0,5 đến 1,4 nhà yên, cửa đóng. 1,6 đến 2,6 **mái nhấc lên như nắp hộp**, nghiêng sang bên, mắt nhà ngước theo. Lòng nhà màu ấm: mực ngồi trên ghế, thấy rõ từ ngực trở lên. 3 ghim đỏ (`ghimdo`) rơi từ trên xuống, **cắm ngay trên đầu mực** (cách một chút, nảy nảy), nháy đỏ. 4,4 đến hết mực vẫy, chỉ xuống chỗ mình, mái vẫn mở. D 8.

## Mẻ 3: `nhom/tt-41.js`

**第 thứ.** Bục ba bậc bằng nhau ghi số 1, 2, 3 (`dt.so`), ba con áo ba màu đi vào lần lượt đứng lên. 1,2 huy chương số 1 rơi vào cổ con thứ nhất, con ấy nháy đỏ; 2,6 số 2; 4 số 3. Huy chương to, số đọc được. 5,4 đến hết đếm lại một lượt nhanh, từng con nhảy theo thứ tự. **Đây là thứ tự, không phải thắng thua**: bục cao bằng nhau. D 8,2.

**序 thứ tự.** Tối giản. Bốn tấm thẻ vuông to có mắt và chân, số 3, 1, 4, 2, mỗi thẻ một màu, chiếm ngang khung. 0,5 đến 1,4 nhìn nhau ngơ ngác. 1,6 đến 4,6 đổi chỗ: từng cặp chạy vòng cung (một trên, một dưới), ba lần đổi. 4,8 **1 2 3 4 đứng thẳng hàng**, dậm chân, mũi tên đỏ mảnh chạy từ trái sang phải phía dưới. 5,6 đến hết điểm danh nhảy lần lượt. D 8.

**初 ban đầu.** Tờ lịch tháng to (`lichtuong`, có mắt) bên trái chiếm 60%, 5 hàng 7 ô trống. Phía trên phải trời đêm nhạt. 0,8 **ô đầu tiên nháy đỏ**, số 1 hiện. 2 trăng non: **một vệt cong mảnh** vẽ ra dần. 3,4 đến 6 mực con ngước nhìn trăng; ô 1 vẫn đỏ, các ô khác trống. 6 đến hết ô thứ hai chỉ hé một dấu mờ rồi thôi. D 7,8.

**始 bắt đầu** và **终 cuối cùng.** Một hàm chung: màn chiếu to trên sân khấu, hai bánh cuộn phim phía trên, thanh tiến trình dài phía dưới từ vạch 0 tới vạch cuối, nút ▶ tròn to có mắt.
- 始: 0,5 đến 1,4 mọi thứ im, nút ▶ háo hức, chấm tiến trình nằm đúng vạch 0. 1,6 mực bấm "cộp". 1,8 **bánh cuộn quay, chấm rời vạch 0**, vạch 0 nháy đỏ, màn chiếu sáng đếm `3 2 1` rồi hiện hình. 5 đến hết chấm mới đi được 20%. D 8.
- 终: mở đầu chấm đang ở 80%, phim chạy. 0,5 đến 3 chấm tới **vạch cuối**, chạm "cạch", vạch cuối nháy đỏ, bánh quay chậm rồi ngừng, đầu phim phất phơ. 3,4 đến 5,4 màn sân khấu (`sankhau`) khép từ hai bên. 5,6 đến hết màn khép kín, mực đứng trước cúi chào. D 8.

**原 ban đầu, gốc.** Giữa khung là ghế gỗ (`ghe`, có mắt). Góc phải trên đồng hồ quay **ngược** kèm mũi tên vòng đỏ ngược chiều. 1 đến 2,2 ghế biến ngược thành tấm ván (`tamvan`), 2,6 đến 3,6 thành khúc gỗ (`khucgo`), 4 đến 5,4 khúc gỗ dựng lên, mọc cành lá thành **cái cây xanh to** (`caychat`), chim đậu. Biến hình bằng đường viền chảy (`dt` hoặc cách của 变 trong `nhom/dt-vuon.js`), mắt giữ suốt. 5,6 đến hết cây rung lá, vui. D 8,4.

**现 hiện ra.** Khung trống hẳn, chỉ vệt đất. 0,4 đến 1 vài tia lấp lánh gom lại. 1,1 **"bụp" một cụm khói tròn to, tan ra là mực đứng đó**, dang tua "ta đa", cao 60%. 2,6 mực chỉ một tua **xuống đúng chỗ mình đứng**, vòng tròn đỏ nét đứt trên đất quanh chân nháy. 4,2 mực biến mất "bụp", 4,8 hiện lại đúng chỗ cũ, lại chỉ xuống. Chữ chảy thành cụm khói. D 8.

**久 lâu.** Mực ngồi cạnh một hạt vừa gieo. Từ 0,6 tới 6 thời gian trôi mượt: hạt thành mầm, cây con, **cây to tán che kín phía trên**; mặt trời, mặt trăng lướt qua vòm bảy tám vòng nhanh dần; **râu mực dài ra tới chạm đất** (mẫu `mucgia`, `nhom/27.js`), mạng nhện giữa đầu mực và thân cây. Mực vẫn ngồi nguyên một chỗ, chỉ mí sụp dần. 6,2 đến hết một quả rụng lên đầu, mực mở mắt. D 8,8.

**永 mãi mãi.** Đường ray hoặc đường đua hình **số 8 nằm ngang** to, chiếm 85% bề ngang. Mực đạp xe (`DO_CANH.xeDap`) chạy đều trên đó, không bao giờ dừng, con nhỏ cũng được nhưng cao ít nhất 22%. Chỗ bắt chéo có cầu vượt để trên dưới rõ. Nền đổi ngày rồi đêm êm, ba vòng, có mặt trời, mặt trăng. Vệt đỏ chạy theo sau xe tô kín số 8. Đầu cảnh và cuối cảnh khớp nhịp. D 9.

**迟 muộn.** Lớp học: ba bạn (áo ba màu) ngồi bàn quay mặt về phía người xem, cô giáo (`cogiao`) bên trái, đồng hồ to trên tường **kim đã quá vạch đỏ**. Cửa bên phải. 0,4 đến 1,8 lớp yên lặng, viết bài. 2 **cửa bật mở, mực hớt hải thò vào**, cặp lệch, mồ hôi. 2,4 tất cả quay phắt lại nhìn, đứng hình. 3 đồng hồ nháy đỏ phần quá giờ. 4 đến hết mực rón rén men theo tường, cười ngượng, bốn cặp mắt dõi theo. D 8,6.

## Mẻ 4: `nhom/tt-41.js`

**预 trước, dự.** Bên trái tivi to (`tivi`) hiện mây mưa, mực đứng giữa, trời **đang nắng**. 0,5 đến 1,6 mực xem tivi, gật. 1,8 đến 3,4 cầm sẵn ô khép (`o`), bạn áo vàng đi ngang nhìn cái ô, nhìn mặt trời, cười. 3,8 mây kéo tới, 4,4 mưa đổ: **ô bật ra đúng lúc giọt đầu tiên**, mực khô ráo. 5 đến hết bạn ướt sũng, mực kéo bạn vào dưới ô. `DO_CANH.batO`, `mua`. D 8,8.

**继 tiếp tục.** Giường và sách to. 0,4 đến 1,6 mực đọc trên giường, ngáp. 1,8 kẹp **dấu trang đỏ** (`dautrang`), gấp sách. 2,6 đến 3,8 đèn tắt, trăng, ngủ. 4 mặt trời lên. 4,4 mực dậy, mở **đúng trang có dấu đỏ**, dấu nháy. 5,2 đến hết đọc tiếp, trang lật, mắt sáng. Trang sách trước và sau khi ngủ phải cùng một hình. D 8,6.

**续 nối tiếp.** Đường chạy (`duongDua`, `mucdua`, `nhom/dt-thi.js`), khung chạy theo nên hai con ở gần giữa. 0,4 đến 2 con áo đỏ mệt cầm gậy chạy tới. 1,4 con áo xanh phía trước đã bắt đầu chạy, tua chìa ra sau. 2,4 đến 3 **gậy chuyền sang**, gậy nháy đỏ, cả hai cùng nắm một nhịp. 3 đến 6,5 con xanh vọt đi, con đỏ chậm lại, thở, vẫy. **Gậy không ngừng tiến một khắc nào.** 6,5 đến hết con thứ ba hiện ở phía trước chìa tua. D 8,4.

**延 kéo dài.** Mực đầu bếp (`muctinh` đội `mudaubep`) đứng giữa, hai tua cầm hai đầu cục bột có mắt. 0,8 kéo ra: dài gấp đôi. 2 chập lại nhịp lấy đà, 2,4 kéo: dài gấp bốn. 3,8 **kéo tới gần hai mép khung**, sợi mỏng, võng, hai tua dài ra theo; mũi tên đỏ hai đầu chỉ ra ngoài. 5 đến hết sợi mì rung như dây đàn, mắt sợi mì bẹt dài ra ngộ nghĩnh. Tua dài ra thì vẫn trơn, thon. D 8,2.

**止 dừng, chặn.** Dốc nghiêng từ trái cao xuống phải thấp, quả bóng to có mắt (`quabong`) lăn xuống, xoay đúng quãng đường, nhanh dần (0,4 đến 2,2). Mực đứng dưới chân dốc. 2,3 **đưa một tua chân ra chặn: bóng đứng im hẳn**, tia chạm, mọi thứ ngừng. 2,4 đến 5 im phăng phắc, bóng ngước nhìn mực, vạch đỏ đứng ngay điểm dừng. 5,2 đến hết bóng nhích thử, tua vẫn chặn. D 7,8.

**毕 xong, tốt nghiệp.** Bốn mực áo cử nhân (áo choàng màu, mũ vuông có tua) một hàng, mực giữa to nhất, cầm bằng cuộn nơ đỏ. 0,5 đến 1,6 đếm nhịp, nhún. 1,8 **cùng tung mũ lên trời**: bốn mũ xoay, tới đỉnh 2,8, giấy màu. 3 đến 5 mũ rơi, từng con đón, một mũ rơi trúng đầu bạn khác. 5,2 đến hết mực mở tấm bằng (`bangkhen`), khoe. D 8,4.

**完 xong, hết.** Tối giản. Bức tranh xếp hình 3 x 3 to (hình mặt trời và núi, hoặc con mèo) chiếm 60% khung, **thiếu đúng một mảnh**, chỗ trống viền đỏ. 0,5 đến 2,6 mực cầm mảnh cuối, ướm sai chiều một lần, xoay lại. 3 **ấn vào "tách"**: khít. 3,2 cả bức sáng lên, các đường nối biến mất dần, hình trong tranh mở mắt, vệt sáng chạy chéo. 4,6 đến hết mực phủi tua, ngắm. D 7,8.

**成 trở thành.** Mặt ao, lá sen. Nòng nọc to có mắt (vẽ mới: thân tròn đen xanh, đuôi) ở giữa. 0,5 đến 1,6 bơi quẫy đuôi. 1,8 mọc **chân sau** "bật", 2,8 mọc **chân trước**, 3,8 đuôi co lại, thân đổi sang xanh, miệng rộng ra: **thành ếch** (`conech`). 5 nhảy lên lá sen, ngồi oai, "ộp". 6 đến hết phồng má. Khác 变 (sâu ra bướm): ở đây thấy từng bước thêm vào cho đủ. D 8,2.

**史 lịch sử.** Một cuộn phim lớn nằm ngang trôi từ phải sang trái, mỗi ô phim to 34% bề ngang: hang và lửa, kim tự tháp, lâu đài, tàu hoả (`tauhoa`), tên lửa. Mực ngồi ở tiền cảnh dưới giữa, nhìn lên, cao 35%, không che ô phim. Phim trôi êm rồi chậm lại ở từng ô khoảng 0,8 giây. 6,6 đến hết ô cuối là chính con mực đang ngồi xem, mực thật giật mình nhìn. D 9,2.

**历 trải qua.** Mực đi bộ tại giữa khung, đường và cảnh trôi qua. Bốn đoạn, đổi êm: 0,4 mưa, 2,2 tuyết, 3,8 nắng gắt, 5,4 cuối đường trời trong. Áo choàng của mực **sờn dần**: ướt, đóng tuyết, bạc màu, rách gấu và có miếng vá; **mắt vẫn sáng**. Dấu chân nét đứt đỏ dài mãi phía sau. 6 đến hết đứng lại, ngoái nhìn con đường nhỏ dần có đủ mưa, tuyết, nắng. D 9.

## Mẻ 5: `nhom/tt-41b.js`

**经 đi qua.** Tàu (`tauhoa`) đứng gần giữa khung, chạy tại chỗ, **ga trôi qua phía sau**: ba ga nhỏ, mỗi ga mái một màu và một biển tròn có hình (hoa, cá, núi). Tàu tới ga nào **biển ga ấy sáng đỏ** lúc ngang qua (1,4 / 3,2 / 5), rồi tắt; người đợi ở ga vẫy, tóc bay. Không dừng, không chậm lại. Mực ở cửa sổ to, mắt dõi theo từng ga. D 8,2.

**世 đời, thế hệ.** Cây gia phả: thân to mọc từ dưới lên (0,4 đến 1,4), bốn khung ảnh treo **từ trên xuống**: cụ (`cuTho`) 1,6; ông (`ong`) 2,6; bố (`bo`) 3,6; mực con 4,6. Khung to, mặt đọc được, xếp so le, nối bằng cành. Khung vừa treo thì nháy đỏ viền. 5,6 đến hết mầm mới nhú dưới khung mực con, cả bốn mặt cười. D 8,2.

**辈 lớp, vai vế.** Ba bậc thang rộng, nhìn thẳng: trên ông bà, giữa bố mẹ, dưới hai mực con; hai người mỗi bậc, hàng sau không bị hàng trước che mặt. 0,5 đến 1,4 đủ người. **Từng bậc nháy đỏ một lượt**: 1,6 / 2,8 / 4 (cả bậc sáng, hai người trên đó nhún). 5,2 đến hết sóng nhún từ trên xuống dưới. Khác 世: đây là cùng một **lớp người**. D 7,8.

**代 thay thế.** Sân bóng. Trọng tài (`trongtai`) giơ bảng điện tử có mũi tên đỏ xuống và mũi tên xanh lên. Mực áo đỏ số 7 mệt lả, lưỡi thè. 0,5 đến 1,4 bảng giơ. 1,6 đến 3,4 con mệt đi ra, 2,4 vỗ tua với con khoẻ ở đường biên. 3 đến 4,4 con khoẻ **chạy vào đứng đúng vị trí đó**: vòng tròn đỏ nét đứt trên cỏ đánh dấu chỗ cũ, giữ nguyên suốt cảnh. 5 đến hết con khoẻ sút bóng, con mệt ngồi ghế uống nước. D 8,6.

**替 thay (thế chỗ).** Bàn họp dài, hai đồng nghiệp ngủ gà gật hai bên, ghế giữa là mực. 0,5 đến 1,2 mực ngán. 1,4 lôi gấu bông (mẫu ở 争, `nhom/dt-cai.js`) ra, 2,2 **đặt vào ghế, đội tóc giả, đeo cà vạt giống hệt mực**. 3,4 đến 5 mực rón rén chuồn sang trái. 5,2 sếp thò đầu vào nhìn ghế, gật gù hài lòng. 6 đến hết gấu nháy mắt. D 8,8.

**遍 lượt, lần.** Trang vở to (`trangsach` hoặc `quyenvan`) chiếm 60%, bút có tua cầm. Số đếm to góc phải. 0,4 đến 2 viết từ dòng đầu tới dòng cuối, **số nhảy 1**. 2,3 trang lật sang trang trắng, 2,5 đến 3,8 viết lại từ đầu, **số 2**. 4,1 đến 5,2 lại từ đầu, nhanh hơn, **số 3**. Mỗi lần nhảy số nháy đỏ. 5,6 đến hết bút mệt ngã ngửa, ba trang xếp cạnh nhau y hệt. Chữ trong trang là nét lượn, không phải chữ thật. D 8,2.

**顿 bữa.** Ba khung vuông bo góc xếp ngang: sáng (mặt trời mọc), trưa (mặt trời trên đỉnh), tối (trăng). Mỗi khung một khay cơm to có mắt (mẫu khay ở `nhom/dt-mua.js`, `batcom`): sáng bánh mì và trứng, trưa cơm và cá, tối cơm và canh. 0,8 / 2,2 / 3,6 khung sáng lên, khay đáp xuống, **khay nháy đỏ**, khói. 5 đến hết mực thò đầu từ dưới, ăn từng khay một miếng, ợ. D 8,2.

**速 nhanh (tốc độ).** Rùa (`conrua`) đội mũ bảo hiểm, buộc tên lửa (mẫu ở `nhom/dt-xay.js`) lên mai. 0,4 đến 1,6 rùa bò từng bước rất chậm. 1,8 ngòi cháy, rùa liếc ra sau. 2,4 **phụt lửa, vọt đi**: vệt dài ngang cả khung, nền thành vạch gió, đồng hồ tốc độ nhỏ góc trên kim quay đỏ. 2,6 đến 6 khung chạy theo, rùa ở giữa, má bay, vượt qua con thỏ (`contho`) sững sờ. 6,2 đến hết phanh, trượt, mai bốc khói. D 8,4.

**迅 nhanh chóng.** Chia theo thời gian, không chia khung. Mực trong nhà cạnh cửa đóng bên phải. 0,5 đến 1,6 cầm điện thoại to, tua bấm nút đỏ "tách". 1,75 **chuông cửa reo ngay**, vạch âm, mực giật mình nhìn điện thoại rồi nhìn cửa. 2,2 cửa mở: mực giao hàng (`duathu` hoặc mũ đỏ) đứng đó thở phì phì, khói ở chân, gói hàng to. 3,6 mực nhận, vẫn ngơ ngác. 5 đến hết vừa chớp mắt người giao đã biến mất, chỉ còn vệt gió. Đồng hồ bấm giờ (`donghobam`) nhỏ chỉ 1 giây. D 8,2.

**缓 chậm rãi.** Con lười (vẽ mới: lông nâu xám, mặt kem, quầng mắt nâu, cười hiền) treo ngược trên cành, chiếm 50% khung. Chiếc lá ở cách một khoảng. Từ 0,6 tới 6,4 **tay lười đưa ra chậm đều**, không khựng; chớp mắt cũng chậm (một lần chớp mất 1 giây). Mực ngồi dưới xem: 1 háo hức, 2,6 ngáp, 4 gục ngủ, bong bóng mũi. 6,6 chạm lá, hái được, lười cười từ từ. 7,4 đến hết lá đưa về miệng được một phần ba quãng. D 9,4.
