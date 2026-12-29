# Giao việc 17: Lễ phép và sợi dây, Cãi tranh trộm an ủi, Đông người (26 chữ)

Bạn là người vẽ mới. Đề bài gốc từng nhóm ở `/tmp/claude-1000/s/063817514659/scratchpad/V24/de-bai.md`, `V23/de-bai.md`, `V22/de-bai.md`. Trong đó có liệt kê cả chữ **đã vẽ xong**: giữ nguyên, chỉ vẽ chữ dưới đây. Main đã chia cảnh theo giây; người vẽ lo hình và chuyển động.

| Mẻ | Chữ | Tệp được sửa |
|---|---|---|
| 1 | 断 连 结 振 震 闭 请 邀 迎 敬 | `nhom/dt-le.js` |
| 2 | 斗 战 争 偷 抢 守 劝 慰 谢 | `nhom/dt-cai.js` |
| 3 | 集 散 聚 婚 祝 贺 隔 | `nhom/dt-dong.js` |

**Xong mỗi mẻ thì báo cáo rồi dừng**, main duyệt xong mới làm mẻ sau. Có một người khác đang sửa `dt-nuoc.js`, `3.js`, `dt-vuon.js`, `dt-truong.js`, `dt-giay.js` cùng lúc: đừng đụng; `kiem.cjs` báo lỗi ở đó thì kệ, chạy lại sau.

## Cách làm

1. Đọc `V24/de-bai.md` cho kỹ (phần chung của ba đề bài giống nhau, đọc một lần), chú thích đầu `canh.js`, rồi `nhom/dt-nang.js`: cách viết, và **bốn kiểu tua** *quấn, võng, áp, móc* cùng `ong`, `toOng`, `deLen`, `tuaVai`. Chép các hàm ấy vào tệp của mình khi cần. Tệp khác chỉ `grep` cái cần.
2. Chép cảnh gần nhất về rồi sửa, đừng dựng từ trang trắng. `node cong-cu/kiem.cjs ten` để xem đồ đã có.
3. **Tay mực là một xúc tu trơn.** Không thuỳ, không ngón, không ngón cái, không nắm đấm. Chủ dự án đã phải nhắc chỗ này. Kịch bản có viết "ngón tay", "tay" thì vẫn vẽ chót tua. Tua đi **vòng ra ngoài thân**, có khoảng hở; chạy dọc theo đầu sẽ dính thành khối u. Đồ đang cầm thì lúc nào cũng có tua giữ.
4. **Tối đa 3 lượt chụp mỗi chữ**, chụp gộp nhiều chữ một ảnh, thêm một tấm gộp cuối mẻ và một tấm khung chảy `u=.35,.6,.85`.
5. Xong mẻ: `node cong-cu/kiem.cjs` 0 lỗi, `node cong-cu/nhip.cjs <các chữ>`. Báo cáo dưới 15 dòng, nói thẳng chỗ chưa ưng.
6. Không commit, không artifact, không sửa `nhom-chu.md`, không đụng code app hay BE.

**Tự soi từng ô ảnh** theo danh sách trong [giao-viec-14.md](giao-viec-14.md). Ba lỗi hay gặp nhất: mắt bị che, mực đen dính mực đen, nhân vật quá nhỏ.

## Mẻ 1: `nhom/dt-le.js`

**断 đứt** và **连 nối liền.** Cùng một sợi dây thừng to có mắt (mẫu `daythung`, `nhom/11.js`), nằm ngang giữa khung, dày ít nhất 60, có vân xoắn. Hai cảnh chạy ngược nhau, cùng chỗ, cùng cỡ. Viết một hàm vẽ dây nhận: độ căng, số tao đã sờn, khoảng hở giữa hai đầu.
- 断: 0,5 đến 1,5 hai con mực áo hai màu ở hai mép kéo, dây căng, mắt dây nhăn. 1,6 / 2,4 / 3,2: từng tao sờn "tách", xoăn ra. 3,2 đến 4,2 nín: chỉ còn một sợi mảnh, rung. 4,3 **"phựt"**: hai đoạn văng ra hai bên, hai con ngã ngửa. Mỗi đoạn giữ một mắt, đầu dây tua ra, nằm im. Khoảng hở giữa khung rõ ít nhất 25%. D khoảng 8.
- 连: mở đầu đúng hình cuối của 断. 0,8 đến 3 hai đầu ngẩng lên, tìm nhau, trườn lại, trượt nhau một lần. 3,4 chạm. 3,6 đến 4,8 các tao xoắn vào nhau, chỗ nối nháy đỏ. 5 đến hết liền một sợi, hai mắt về cạnh nhau, cười, đung đưa. Không cần mực. D khoảng 8.

**结 thắt nút.** Sợi dây có mắt ở một đầu, đỏ hoặc nâu, dày, chiếm gần cả khung.
- 0,6 đến 2,6 đầu dây tự vòng qua thành một vòng to. 2,6 đến 4 luồn xuống dưới rồi chui qua vòng; **trên dưới phải đúng** (đoạn nằm dưới bị che, có viền giấy ở chỗ bắt chéo). 4 đến 5 hai đầu kéo, vòng siết nhỏ lại, "chặt". 5,2 đến hết nút tròn nháy đỏ ba nhịp, dây cười. D khoảng 8.

**振 rung.** Tối giản. Một sợi dây đàn ngang hết khung, hai ngựa đàn hai bên, có thể có mắt ở giữa dây. Tua mực từ dưới lên.
- 0,6 đến 1,2 chót tua móc dây kéo xuống thành hình chữ V. 1,3 buông: dây rung nhanh thành hình thoi mờ (hai đường biên cộng vệt mờ), biên độ to rồi hẹp dần. Vài vòng sóng âm. 4 yên hẳn. 4,4 gảy lần hai, mạnh hơn, yên lúc 7,4. D khoảng 8.

**震 động đất.** Phòng cắt ngang: nhà đỏ hoặc căn phòng, đèn treo, bàn, kệ có lọ hoa. Mực cao khoảng 40%.
- 0,4 đến 1 yên bình, mực uống trà. 1,1 đến 5 **mọi thứ rung**: nhà lắc, đèn đu mạnh, lọ rơi, đất dưới sàn nứt một đường ngoằn ngoèo to dần. 1,8 mực chui xuống gầm bàn, tua ôm đầu, mắt hoảng.
- 5 đến hết rung tắt dần, bụi, đèn còn đu nhẹ, mực ló mắt ra nhìn quanh. Mắt mực dưới gầm bàn phải thấy rõ. D khoảng 8,5.

**闭 khép.** Cận mặt mực chiếm gần cả khung (mẫu `眼 目` ở `nhom/16b.js`): hai mắt trắng rất to, miệng to đang mở.
- 0,5 đến 1,5 mắt đảo trái phải, chớp một cái. 1,8 đến 4 hai mí từ từ khép **thật chậm**, mắt cố hé lại một lần rồi mới khép. 4,3 đến 5,4 miệng khép như kéo khoá từ trái sang phải, có đầu khoá nhỏ. 5,5 đến hết yên. D khoảng 7,8.

**请 mời.** Cửa quán ăn có hai đèn lồng, mái hiên (mẫu `店`, `nhom/17.js`), cửa mở sáng ấm. Mực chủ quán đeo tạp dề đứng cạnh cửa, cao khoảng 45%, không che cửa.
- 0,5 đến 2 khách áo xanh đi ngang, mực cúi chào, một tua chìa vào cửa ý mời. 2 đến 3 khách ngập ngừng, ngó vào, hơi nước thơm bay ra. 3,2 đến 4,4 mực cúi thấp hơn, tua vẫn mời, khách cười rẽ vào quán. 4,8 đến hết khách thứ hai tới, mực mời tiếp, khách đầu ló ở cửa sổ ăn ngon lành. D khoảng 9.

**邀 mời đi cùng.** Hai con cỡ gần bằng nhau, nền trống.
- 0,5 đến 1,5 mực giấu tua sau lưng, rồi chìa ra **hai tấm vé** to (`tamve`) có hình bỏng ngô hoặc cuộn phim. 1,8 đến 3 đưa một vé sang bạn, bong bóng có dấu `?` và hình hai con ngồi cạnh nhau. 3 đến 4 bạn sửng sốt, mắt sao, gật lia lịa, nhận vé. 4,4 đến hết hai con đi sóng đôi về một phía, mỗi con cầm vé, màn hình rạp hiện ở cuối. D khoảng 9.

**迎 đón khách.** Sân bay: cửa kính trượt bên phải, máy bay nhỏ sau ô kính. Mực ôm bó hoa bên trái, cao khoảng 45%.
- 0,5 đến 2 nhón chân ngóng, nhìn đồng hồ. 2,2 cửa trượt mở, bạn kéo `vali` đi ra, vẫy. 2,8 đến 4 mực chạy tới, vệt gió. 4 trao hoa, dang hai tua ôm. 5 đến hết bạn vui, vali cũng cười. D khoảng 8,8.

**敬 kính trọng.** Thầy là `supu` râu dài ngồi ghế bên phải, học trò bên trái nhỏ hơn, giữa có khoảng trống.
- 0,5 đến 1,6 trò bưng chén trà có khói bước tới. 1,8 đến 3,4 **cúi thấp hẳn người**, hai tua dâng chén lên cao hơn đầu mình. 3,6 đến 5 thầy vuốt râu, gật, một tua nhận chén, uống một ngụm. 5,4 đến hết trò cúi lần nữa, thầy cười, xoa đầu. Chậm, trang trọng. D khoảng 8,8.

## Mẻ 2: `nhom/dt-cai.js`

**斗 đánh nhau.** Hai con áo đỏ, áo xanh. 0,5 đến 1,3 gườm nhau, trán chạm trán. 1,4 lao vào thành **một đám bụi tròn to** (khoảng 60% khung), lăn qua lăn lại, tua, chân, ngôi sao, một chiếc giày thò ra thụt vào từng nhịp. 3,6 bụi hé, hai con túm nhau, ngượng, rồi lại lao vào. 6 bụi tan: cả hai nằm lăn, băng dán, mắt xoáy. Không đau đớn thật. D khoảng 8,5.

**战 đánh trận.** Hai pháo đài hai bên, cờ đỏ và cờ xanh, mỗi bên hai mực đội mũ sắt, chỉ ló nửa người sau tường. Bóng mực đen bay cầu vồng qua lại, trúng tường thì bẹp "tạch". 0,5 giương cờ, 1 đến 5,5 bắn dày dần, tối đa tám viên một lúc. 5,8 cả hai bên hết đạn, thò đầu ngó, một viên cuối bay chậm rơi trúng mũ một con "coong". 6,8 đến hết hai cờ vẫn bay. Không ai bị thương. D khoảng 9.

**争 tranh giành.** Hai mực con, giữa là gấu bông to có mắt. 0,5 cùng thấy, cùng quấn tua vào hai tay gấu. 1,2 đến 5 giật qua giật lại bốn nhịp, gấu **dãn dài dần**, mắt gấu ngán ngẩm. 5,4 gấu bật khỏi tay cả hai, "tưng", nằm giữa. 6 đến hết hai con nhìn nhau rồi lại chồm tới. D khoảng 8,5.

**偷 ăn trộm.** Mẫu `tromkeo` (`nhom/26b.js`): bịt mặt. Nạn nhân ngồi ghế đọc báo, quay mặt về phía người xem, ví có mắt thò ở túi sau. 0,5 đến 2,4 trộm nhón chân từng bước rất chậm. 2,6 lật báo, trộm **đứng hình** giả làm cái cây. 3,2 đến 5 tua dài lấy ví ra từng chút, ví ngủ. 5,4 đến hết trộm nhón đi, người kia vẫn đọc báo, không biết. Tĩnh lặng. D khoảng 9.

**抢 cướp.** Khác 偷: nhanh, công khai. Chủ túi (váy hoặc nơ) đeo túi xách đi từ phải sang. 1,2 kẻ bịt mặt lao tới từ trái, **giật phăng**, túi dãn ra, vệt gió. 1,8 chủ túi xoay hai vòng ngã bệt. 2,4 đến 5 kẻ cướp chạy, chủ túi chỉ theo, bong bóng `gao` có `!!!`. 5,2 đến hết túi có mắt kéo ngược lại, tuột ra, kẻ cướp ngã, túi nhảy về. D khoảng 8,8.

**守 canh giữ.** Mực cầm giáo (`giao`), mũ lính, đứng nghiêm cạnh cái rương khoá (`ruong`), cao khoảng 55%. Trời đổi: ngày, chiều, đêm có trăng, sáng có mặt trời, một vòng mượt từ 0,5 đến 6,5. Mực **đứng yên**, chỉ mắt đảo trái phải. Đêm: mí sụp, ngáp, vội ngậm lại, mở mắt chong chong. Con cú đậu lên mũi giáo. 6,8 đến hết mặt trời lên, vẫn canh, quầng mắt, tự hào. D khoảng 9.

**劝 khuyên.** Đêm, bạn áo xanh ngồi trước máy tính, mắt quầng, ánh sáng màn hình lên mặt. Mực đứng cạnh. 0,8 mực chỉ đồng hồ treo 12 giờ, bạn lắc đầu. 2,2 bong bóng hình cái giường, bạn lưỡng lự. 3,6 mực đặt tua lên vai bạn, bong bóng mặt trời cười, bạn gật. 5 tắt máy, phòng dịu lại. 5,6 đến hết bạn nằm giường ngủ, mực đắp chăn. Mực **nhẹ nhàng**, không giận. D khoảng 9,2.

**慰 an ủi.** Nền trống. Con áo xanh ngồi khóc, nước mắt thành vũng. 0,8 đến 2 mực đi tới, ngồi xuống cạnh. 2,2 choàng một tua qua vai (tua thấy rõ, vắt trên lưng bạn). 3,4 đưa khăn giấy, bạn lau. 4,4 đến 6 nước mắt thưa dần. 6 đến hết bạn dựa đầu vào mực, cười nhẹ, đung đưa cùng nhịp. Chậm, ấm. D khoảng 9.

**谢 cảm ơn.** Mực đội mũ, gió thổi mũ bay (0,6). Bạn áo màu nhặt lên (1,4), phủi, đưa lại (2,2). Mực nhận, đội vào, **cúi gập người thật sâu** (3 đến 4,2), mũ lại rơi, cả hai cười. 4,8 đến hết đội lại, cúi lần hai, trái tim nhỏ bay sang bạn, bạn xua tua "không có gì". D khoảng 8,8.

## Mẻ 3: `nhom/dt-dong.js`

**集 tập trung** và **散 tan ra.** Cùng năm con áo năm màu, cùng bốn góc và một con ở mép giữa, nhìn từ trước. Viết một hàm vị trí, chạy ngược nhau.
- 集: 0,4 đến 1,2 rải rác, mỗi con một việc. 1,3 còi vang (cái còi có mắt ở trên, vạch âm). 1,6 đến 3,4 tất cả chạy vào giữa, đứng thành khối hai hàng ngay ngắn. 3,6 đến 6 **bốn mũi tên đỏ chỉ vào giữa**, nhấp nháy. 6 đến hết cả khối dậm chân nghiêm. D khoảng 8,3.
- 散: mở đầu là khối ấy. 1,2 chuông reo. 1,5 đến 3,6 toả ra bốn góc, giữa trống. 3,6 đến 6 bốn mũi tên đỏ chỉ ra ngoài. Cuối: chỉ còn chiếc lá hoặc quả bóng lăn giữa khoảng trống, năm con vẫy ở mép. D khoảng 8,3. Năm con vẫn còn trong khung lúc cuối.

**聚 tụ họp.** Bàn tròn, nồi lẩu có mắt nghi ngút. Người nhà mực (`bo me ong ba` và bé, mẫu 家) lần lượt tới ngồi: 0,5 / 1,3 / 2,1 / 2,9 / 3,7, mỗi người mang một món, bàn đầy dần. 4,6 đến 7 cùng gắp, đũa quấn tua, nồi vui. Đủ năm khuôn mặt sau bàn. D khoảng 9.

**婚 cưới.** Mực váy trắng khăn voan và mực vest đen nơ, khoác tua nhau đi ra (0,4 đến 2), cổng hoa. 2,4 đến 4,6 trao nhẫn: nhẫn to lấp lánh, lồng vào chót tua. 4,8 hoa giấy (`DO_CANH.hoaGiay`), trái tim to phía sau hai con. 5,6 đến hết tựa đầu vào nhau, tung bó hoa. Mỗi con cao ít nhất 45%. D khoảng 8,8.

**祝 chúc.** Hai con, mực nâng ly về phía bạn. Bong bóng thoại to lần lượt: trái tim (1), ngôi sao (2,2), cỏ bốn lá (3,4); mỗi hình bay sang đậu quanh bạn. 4,8 hai ly chạm **"keng"**, tia sáng, giọt bắn. 5,4 đến hết cùng uống, má hồng. D khoảng 8,5.

**贺 chúc mừng.** Cửa hàng mới (`cuahang`, có mắt) đang nhắm, có dải băng đỏ trước cửa. Mực ôm **lẵng hoa to có ruy băng đỏ** đi tới (0,5 đến 2,4), đặt xuống trước cửa. 3 chủ quán cắt băng, cửa hàng mở mắt, pháo giấy. 4 đến 5,6 mực cúi chúc, chủ quán cúi đáp. Lẵng thứ hai, thứ ba bạn khác mang tới. D khoảng 9.

**隔 ngăn cách.** Hai con áo hai màu đứng sát, chơi vui (0,4 đến 1,4). 1,5 đến 2,8 tường gạch **mọc từ đất lên** giữa hai con, đẩy hai con ra. 3 đến 5,5 mỗi con áp đầu tua lên mặt tường, **đúng cùng một độ cao**, nhìn vào tường mà không thấy nhau, buồn. 5,8 đến hết trái tim nứt nhẹ hoặc mỗi con một bong bóng nghĩ có mặt con kia. Tường vẫn đứng. Cao hơn đầu cả hai. D khoảng 8,5.
