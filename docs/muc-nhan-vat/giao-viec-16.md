# Giao việc 16: Nước, 团 根 vẽ lại, Vườn nửa sau, 会 绍, 赞 (17 chữ)

Đề bài gốc từng nhóm: `/tmp/claude-1000/s/063817514659/scratchpad/V5/de-bai.md`, `V14`, `V19`, `V10` (phần A và B; phần chung giống nhau, đọc một lần). Main đã chia cảnh theo giây; người vẽ lo hình và chuyển động.

| Mẻ | Chữ | Tệp được sửa |
|---|---|---|
| 1 | 救 流 漏 涨 冻 闪 | `nhom/dt-nuoc.js` |
| 1 | 团 (thay cảnh cũ) | `nhom/3.js`, **chỉ khối `团`** và vai cá mập mới ngay trong tệp ấy |
| 1 | 根 (sửa cảnh cũ) | `nhom/7.js`, **chỉ khối `根`** |
| 2 | 护 落 变 生 活 死 | `nhom/dt-vuon.js` |
| 2 | 会 绍 | `nhom/dt-truong.js` |
| 2 | 赞 | `nhom/dt-giay.js` |

**Xong mẻ 1 thì báo cáo rồi dừng**, main duyệt xong mới làm mẻ 2. Có một người khác đang sửa `dt-le.js`, `dt-cai.js`, `dt-dong.js` cùng lúc: đừng đụng ba tệp ấy; `kiem.cjs` báo lỗi ở đó thì kệ, chạy lại sau.

## Cách làm

1. Chép cảnh gần nhất về sửa. Cảnh đã có trong các tệp trên **giữ nguyên**, chỉ thêm.
2. Tua: đúng bốn kiểu *quấn, võng, áp, móc* đã làm ở `nhom/dt-nang.js`. Tua đi **vòng ra ngoài thân**, có khoảng hở, đừng chạy dọc theo đầu (sẽ dính thành khối u). Đầu tua một chót trơn, không hai chẽ. Đồ đang cầm thì lúc nào cũng có tua giữ, kể cả đoạn cuối.
3. **Tối đa 3 lượt chụp mỗi chữ**, chụp gộp, thêm một tấm gộp cuối mẻ và một tấm khung chảy `u=.35,.6,.85`.
4. Xong mẻ: `kiem.cjs` 0 lỗi, `nhip.cjs` các chữ mới, không mắt nào bị che. Báo cáo dưới 15 dòng, nói thẳng chỗ chưa ưng.

Tự soi như danh sách trong [giao-viec-14.md](giao-viec-14.md).

## Mẻ 1

**救 cứu.** Mặt nước cắt ngang (`nenNuoc` trong tệp), sóng cao. Bờ cát hoặc cầu gỗ bên trái, mực cứu hộ áo đỏ, còi, cao khoảng 45% khung. Con kia áo vàng bên phải, chỉ thấy nửa trên mặt nước.
- 0,5 đến 1,8: con áo vàng ngụp xuống trồi lên, hai tua chới với, mắt hoảng. Mực cứu hộ giật mình.
- 2 đến 3: ném phao tròn đỏ trắng, dây bay theo thành vòng cung, phao chụp gọn quanh người nó.
- 3,2 đến 6: dây căng thẳng, kéo **bốn nhịp**, mỗi nhịp nó tiến gần bờ một đoạn. Cứu hộ ngả người ra sau theo nhịp.
- 6,2 đến hết: lên bờ, ướt sũng, nhổ một tia nước nhỏ, ôm lấy cứu hộ, cả hai cười. D khoảng 9.

**流 chảy.** Không có mực. Ba máng tre so le trái, phải, trái, thấp dần, cột tre đỡ. Nước xanh là nhân vật chính, có mắt ở đầu dòng.
- 0,4 đến 2,4: đầu dòng nước có mắt bò ra khỏi máng trên, rơi xuống máng giữa, chảy ngược chiều, rơi xuống máng dưới.
- Từ 2,4: nước chảy liền mạch, có vệt sáng trôi dọc dòng để thấy là đang chảy. Một chiếc lá có mắt trôi hết ba tầng (khoảng 2,4 giây một lượt), chạy hai lượt, lượt sau có thêm con ếch hoặc chiếc thuyền giấy nhỏ.
- Dòng nước dày (từ 34 trở lên), đoạn rơi thẳng đứng, bọt trắng ở chỗ chạm. Hết cảnh nước vẫn chảy. D khoảng 8,5.

**漏 rò rỉ.** Cái xô to có mắt giữa khung (mẫu `xonuoc` trong `dt-nang.js`, vẽ to lên), mực đứng phía sau, đầu và mắt cao hơn miệng xô.
- 0,5: một lỗ ở sườn trái phụt tia nước cong. Xô trợn mắt.
- 1,3: mực vòng một tua ra bịt, tia tắt. 1,7: lỗ thứ hai bên phải phụt. 2,4: tua thứ hai bịt. 2,8: lỗ thứ ba, rồi thứ tư, mỗi lần nhanh hơn, tua chân cũng phải thò ra bịt.
- 5,4: im. Mực thở phào, xô thở phào.
- 6,1: nước phụt thẳng lên từ miệng xô, trúng mặt mực. Mực ướt, mặt ngang, vũng nước dưới đất loang rộng. D khoảng 8,8.
- Lỗ và tia nước phải to: tia dày từ 16. Mắt xô không bị tua che.

**涨 dâng lên.** Mặt nước cắt ngang. Bên trái cột đo to, vạch và số 1 2 3 4 (`dt.so`). Bên phải ba bậc thang đá, mực đứng bậc dưới cùng.
- Nước dâng đều từ 0,8 đến 6, mép nước có mắt cũng được, mũi tên đỏ thẳng đứng cạnh cột chỉ lên. Nước qua vạch nào thì vạch ấy sáng đỏ.
- 1,8 / 3,4 / 5: nước chạm chân, mực giật mình, nhảy lên một bậc. Lần sau hoảng hơn lần trước.
- 6 đến hết: nước dừng sát chân ở bậc cao nhất, mực co chân lên, mở ô hoặc ôm phao vịt nổi lên cùng nước, thở phào. D khoảng 8,5.
- Mức nước đầu và cuối chênh ít nhất 40% khung.

**冻 đóng băng.** Hồ cắt ngang: trên là trời mùa đông, dưới là nước xanh. Con cá (`caBoi`) bơi trong hồ.
- 0,4 đến 1,6: mặt hồ gợn sóng, cá bơi thong thả, ngoi lên đớp một cái.
- 1,8 đến 4,6: lớp băng trắng xanh dày bò từ hai bờ vào giữa **từng khúc giật**, mỗi khúc có vết nứt nhỏ và tia "rắc". Sóng ở chỗ đó đứng hình.
- 4,6: cá vừa lao lên thì băng khép kín, cá cụng đầu "cộp", áp mặt vào dưới lớp băng, mắt tròn.
- 5,4 đến hết: im phắc, tuyết rơi vài bông, một con mực quàng khăn trượt băng qua phía trên, cá nhìn theo. D khoảng 8,8.
- Băng khác nước rõ: sáng hơn, có mép dày, vệt xước chéo.

**闪 loé sáng.** Đêm `#54708f`, bụi cỏ tối phía dưới, mực giữa khung cao khoảng 45%.
- Khoảng 12 con đom đóm, mỗi con là đốm vàng to có quầng, **loé lên rồi tắt hẳn** (0,25 giây sáng, tắt nhanh), lần sau ở chỗ khác. Lúc nào cũng có 2 đến 4 con đang sáng. Mỗi lần loé có bốn tia ngắn.
- 1,5 / 2,9 / 4,3: mực vươn tua chụp đúng con vừa loé, con đó tắt, tua khép vào khoảng không, mực ngơ ngác.
- 5,6: mực bỏ cuộc, ngồi thở. 6,2: một con loé ngay trên đỉnh đầu, mực liếc lên, cả đàn loé cùng lúc hai nhịp. D khoảng 8,8.

**团 đoàn, đoàn kết. Thay cảnh cũ.** Chủ dự án viết lại: *5 con mực nhỏ bị cá mập đuổi, chạy tán loạn. Cả 5 bám sát vào nhau, ghép thành hình 1 con mực khổng lồ, cá mập sợ quá quay đầu bỏ chạy.*
- Nền dưới nước xanh nhạt (mẫu `DO_CANH.duoiNuoc`), không cần đáy. Bỏ cái khung vuông đỏ.
- Chữ chảy thành **năm con mực nhỏ**. Cá mập là vai mới `camap`: thân xám xanh, bụng trắng, vây lưng nhọn, mồm rộng răng cưa to, mắt trắng có con ngươi. Hoạt hình, buồn cười, không máu me. Dài khoảng 45% khung.
- 0,4 đến 1: năm con bơi vui vẻ. 1: vây lưng rồi cả con cá mập lao vào từ bên trái, há mồm.
- 1,2 đến 3,2: năm con chạy tán loạn **năm hướng khác nhau**, bong bóng, mồ hôi, mắt hoảng. Cá mập đớp hụt hai lần.
- 3,3: một con dừng lại, giơ tua gọi. 3,5 đến 4,7: bốn con kia lao về, bám vào nhau từng con một, mỗi lần bám có nhịp nảy: một con làm chóp đầu, hai con làm hai vây hai bên, hai con làm thân; tua của chúng thành hàng tua phía dưới.
- 4,7 đến 5,2: mực đen lấp kín khe hở giữa chúng, viền liền lại thành **bóng một con mực khổng lồ** cao khoảng 75% khung, hai mắt trắng to mở "bừng", quắc xuống nhìn cá mập. Có thể dùng `hoa` hoặc một vai `muctinh` to hiện dần khớp đúng bóng ghép. Đoạn này là linh hồn của cảnh: phải thấy rõ năm con **thành** một con, không phải năm con biến mất rồi con khác hiện ra.
- 5,2 đến 6,4: cá mập phanh gấp, bé lại bên con mực khổng lồ, mắt lồi, mồ hôi, quay đầu phóng mất để lại vệt bong bóng.
- 6,6 đến hết: con khổng lồ nháy mắt, bung ra lại năm con, vẫn khoác tua nhau thành hàng, nhảy mừng. D khoảng 9,5.
- Thử dùng chớp khoảng 0,1 giây để kiểm: 4,5 / 4,7 / 4,9 / 5,1 phải liền mạch.

**根 rễ. Sửa cảnh cũ.** Chủ dự án viết lại: *Đêm trăng tròn, mực tưới nước cho cây. Cây rung lên rồi bật khỏi mặt đất, lộ ra cả chùm rễ dài nhấp nháy đỏ. Mực hốt hoảng nhảy lên túm chặt lấy rễ, bị kéo bay lên theo, chân đạp lơ lửng. Cây bay tới trước mặt trăng thì dừng lại, mực vẫn đu dưới chùm rễ. Bên dưới, 3 mực con cầm đèn ông sao đi rước đèn, ngẩng lên vẫy tay.*
- Giữ nền đêm, trăng, mặt đất, hố, đoạn tưới và rung của cảnh cũ (tới khoảng giây 3,8). **Bỏ đoạn bị hút mất vào trăng.** Trăng to hơn, dời về giữa phía trên để làm nền cho cây lúc cuối.
- 3,8 đến 5: cây bật lên, đất rơi, **cả chùm rễ dài** lộ ra, đỏ nhấp nháy ít nhất ba nhịp. Rễ là nghĩa của chữ: vẽ dài và to hơn cảnh cũ, 5 đến 7 nhánh, chùm rễ cao khoảng một phần ba cả cây. Nếu vai `cayre` có rễ ngắn thì vẽ thêm rễ trong cảnh, đừng sửa vai (có chữ khác dùng).
- 5 đến 5,8: mực hốt hoảng, vứt bình tưới, nhảy lên, hai tua **quấn** chặt vào hai nhánh rễ.
- 5,8 đến 8: cây kéo mực bay chậm lên, đung đưa như con lắc, các tua chân đạp lơ lửng, mặt đất tụt xuống dưới. Rễ vẫn đỏ, không bị mực che hết.
- 8 đến hết: cây dừng trước mặt trăng, bóng cây in giữa đĩa trăng, mực vẫn đu dưới chùm rễ, ngó xuống. Bên dưới ba mực con áo ba màu đi hàng một từ trái vào, mỗi con giơ một **đèn ông sao** (sao năm cánh trong vòng tròn, giấy kính đỏ vàng xanh, cán dài, quầng sáng ấm), dừng lại ngẩng lên vẫy tua. Mực rụt rè vẫy lại một tua. D khoảng 11.
- Lúc cuối đủ chỗ cho cả ba tầng: trăng và cây ở trên, mực ở giữa, ba bé ở dưới; thu nhỏ cây và mực dần khi bay lên nếu cần.

## Mẻ 2

**护 che chở.** Dùng `gamai`, `gacon` (`nhom/17b.js`), mặt cỏ. Gà mẹ cao khoảng 50%.
- 0,4 đến 1,6: bốn gà con mổ thóc quanh mẹ. 1,7: bóng cánh chim ưng lớn lướt trên mặt đất, gà mẹ ngẩng phắt.
- 2 đến 3,6: mẹ xoè hai cánh, ba con chạy vào dưới cánh; con thứ tư chậm chân, mẹ khều cánh kéo vào.
- 3,8 đến 6: mẹ phồng to, mắt giận nhìn lên, bóng lượn lại lần hai rồi bỏ đi. Dưới cánh lộ những đôi mắt nhỏ.
- 6,4 đến hết: bốn cái đầu thò ra, một con trèo lên lưng mẹ. D khoảng 8,8.

**落 rụng, rơi xuống.** Tối giản. Một cành ở góc trên, một chiếc lá vàng to có mắt.
- 0,5 đến 1,4: lá rung, cuống rời "tách". 1,4 đến 5,8: chao **ba nhịp** trái phải rộng, nghiêng theo chiều chao, rơi chậm, có đường nét đứt rất mảnh theo sau. 5,8: đáp êm, nảy nhẹ, nhắm mắt ngủ. Giữ yên. D khoảng 8.

**变 biến đổi.** `consau` (`nhom/5.js`) → kén → `buom` (`nhom/19.js`), dùng `hoa` hai lần, trên một cành cây ngang.
- 0,5 đến 1,8: sâu bò, ăn lá. 2 đến 3: cuộn mình, tơ quấn, thành kén có mắt nhắm. 3 đến 4,8: kén yên, rồi rung ba lần, mỗi lần mạnh hơn, nứt sáng.
- 5 đến hết: bướm nhiều màu chui ra, cánh nhăn rồi căng ra, bay lượn một vòng quanh khung. Bướm to, sải cánh khoảng 45% khung. D khoảng 9.

**生 sinh ra.** Gà mẹ ngồi ổ rơm, một quả trứng to phía trước.
- 0,6 / 1,5 / 2,4: trứng rung ba lần, mạnh dần, gà mẹ ngó. 3: vết nứt chạy ngang. 3,6: nửa vỏ trên bật lên, gà con thò đầu, vỏ còn đội trên đầu.
- 4,4 đến hết: chui hẳn ra, lắc mình, kêu ba tiếng (vạch âm thanh), gà mẹ mừng, cúi xuống cọ đầu. Gà con cao ít nhất 25% khung. D khoảng 8,5.

**活 sống** và **死 chết.** Cùng chậu hoa có mắt, cùng chỗ, cùng cỡ, mực đứng cùng bên; hai cảnh chạy ngược chiều. Vẽ hoa bằng một hàm nhận mức sống 0…1.
- 活: 0,4 đến 1,4 hoa rũ, xám nâu, mắt nhắm. 1,6 đến 3 mực tưới. 3 đến 5 màu xanh **dâng từ gốc lên ngọn**, thân thẳng dậy, lá bật ra. 5,2 mở mắt, 5,6 nở bung, lắc lư, mực vui. D khoảng 8,5.
- 死: bắt đầu bằng hoa tươi. Nắng, đất nứt, không ai tưới. 1,2 đến 4,6 ba cánh rơi từng cái, thân nâu dần từ ngọn xuống, gục. 5 cánh cuối rơi, mắt thành `xx`. 5,6 đến hết mực đi tới, ngả mũ, cúi đầu, đứng yên. **Không đùa.** D khoảng 8,8.

**会 họp.** Phòng họp, bàn dài phía trước, bốn con ngồi sau bàn áo bốn màu, một con đứng bên phải cạnh bảng trắng có biểu đồ cột (`phongHoc` trong tệp, đổi bảng).
- 0,5 đến 2: con đứng chỉ từng cột, cột nào được chỉ thì cao lên. 2 đến 4,5: bốn con lần lượt gật, một con cúi ghi, một con giơ tua hỏi (bong bóng có dấu ?), con đứng trả lời (dấu tích).
- 4,6 đến 6: cột cuối vọt cao, mũi tên đi lên, cả bàn vỗ tua. Chi tiết duyên: một con ngủ gật, bị huých tỉnh. D khoảng 9.
- Đủ năm khuôn mặt, không ai che ai.

**绍 giới thiệu.** Lớp học của 念. Mực mới, áo cam, thẻ tên to trước ngực (trên thẻ là hình mặt mực), đứng trước bảng, cao khoảng 50%. Dưới là ba chỏm đầu bạn ngồi nghe.
- 0,5 đến 1,6: đi vào, ngượng, má hồng. 1,8 đến 4,6: tua áp lên ngực, bong bóng thoại lần lượt hiện hình: mặt mình, quả bóng, quyển sách. 4,8 cúi chào. 5,2 đến hết cả lớp vỗ tua, giấy màu bay, nó cười tươi. D khoảng 8,5.

**赞 khen.** Mực con khoe bức tranh vẽ con mèo (mẫu 画 trong tệp). Bạn áo màu đối diện.
- 0,5 đến 1,8: mực con rụt rè giơ tranh lên. 2: bạn ngó, mắt sao. 2,6 đến 5,6: từ tua bạn bay ra những **tim đỏ to**, từng cái một, dán quanh khung tranh, khoảng sáu cái.
- 5,8 đến hết: mực con má hồng, nảy lên, con mèo trong tranh cũng cười. **Không vẽ ngón tay cái.** D khoảng 8,5.
