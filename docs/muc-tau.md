# Mực Tàu: bản thiết kế trò chơi

Viết ngày 25/12/2026. Đây là bản ý tưởng, **chưa làm dòng code nào**. Nối tiếp [vu-tru-muc.md](vu-tru-muc.md) (100 nhân vật, luật của thế giới) và [xu-muc.md](xu-muc.md) (1000 con mực, mười vực).

## Đọc trong hai phút

1. **Đổi trọng tâm.** Trước đây app dạy chữ và có con mực đi kèm. Từ nay là một thế giới của mực, và chữ Hán là thứ dùng để nghịch thế giới ấy.
2. **Chữ là đồ chơi.** Viết 雨 thì trời mưa. Viết 大 thì con mực phình to. Kéo con mực 日 lại gần con mực 月 thì ra con 明. Với 1000 con đang có, đã ghép được khoảng 500 chữ và 3.325 từ có thật trong từ điển của app.
3. **Mở app là có chuyện.** Hai kiếm khách bay ngang đánh nhau, Niu-tơn bị táo rơi trúng đầu lần thứ 412, Na-pô-lê-ông bị đàn thỏ rượt. Phụ lục A có 158 chuyện viết sẵn cốt.
4. **Con tàu chở mực đi khắp địa cầu và lịch sử.** 52 hành khách, mỗi tuần một người: Cleopatra, Khổng Tử, Lý Bạch, Đa Vanh-xi, Niu-tơn, Na-pô-lê-ông, bà Ki-ri. Vua Hùng và các vị anh hùng nước Nam được **Gánh Hát Mực** diễn lại, có phông màn, có trống, có hậu trường hỏng việc. Ở mỗi bến, lịch sử khựng lại và chìa cây bút cho bạn: viết chữ gì, chuyện rẽ hướng ấy.
5. **Nghịch được con mực trong mọi trạng thái,** kể cả lúc ngủ: kéo chăn, vẽ râu lên mặt, nhét chữ vào giấc mơ.
6. **Thoại ghép từ ba phần** (câu mở theo tính nhân vật, ruột là chuyện về chữ, câu chốt). Dữ liệu sẵn có đã sinh được **14.401 mẩu tip đúng sự thật**, chữ nào cũng có ít nhất 4.
7. **20 con mực ẩn,** mỗi con giữ một nét. Đủ 20 nét thì ra một chữ, và chữ ấy trả lời câu hỏi quê của mực ở đâu.
8. **Nền app đổi theo giờ, trời, lễ Việt Nam và sự kiện lớn của thế giới.** Dưới đáy mỗi trang có một dải đất cho mực đi lại.
9. **Học thấm dần.** Chữ gặp nhiều lần khi chơi thì thành "quen mặt", app mới hỏi có muốn nhận luôn không.
10. **Vẽ bằng bộ mực đang có.** Blender và Remotion hợp để làm phim quảng bá, không hợp để làm con mực biết phản ứng. Mục 16 có số liệu và cách thử để bạn tự so bằng mắt.

Cuối tài liệu (mục 21) có sáu việc chờ bạn chốt.

**Mục lục:** 1 Vì sao đổi · 2 Ý tưởng lõi · 3 Năm trụ cột · 4 Sáu trò chơi · 5 Ngày, tuần, năm · 6 Nghịch con mực · 7 Đạo diễn · 8 Hành khách và Gánh Hát · 9 Quả Cầu Mực · 10 Thoại · 11 Hai mươi con ẩn · 12 Lễ và săn mực · 13 Nền sống · 14 Con mực mang tên bạn · 15 Giao diện · 16 Công cụ hoạt hình · 17 Khuôn dữ liệu · 18 Ranh giới · 19 Đo · 20 Lộ trình · 21 Chờ chốt · Phụ lục A 158 chuyện · Phụ lục B Nguồn

---

## 1. Vì sao phải đổi

Bản hiện nay đẹp và đông, nhưng có ba chỗ hụt:

| Chỗ hụt | Biểu hiện |
|---|---|
| **Cái mới đi sau việc học** | Hôm qua học tới đâu, hôm nay thấy tới đó. Không học thì mở app ra gần như y hệt hôm qua. |
| **Mực đứng xem, chưa sống** | 24 sự kiện chỉ có ở Xứ Mực. Ở trang học, nơi người ta ở lâu nhất, mực chỉ ngồi góc và nói. |
| **Chữ và mực còn là hai việc** | Xem mực thì vui, học chữ thì học. Chưa có chỗ nào mà *phải dùng chữ* mới nghịch được. |

Chỗ thứ ba quan trọng nhất. Nếu vui nằm ngoài chữ, người ta sẽ chơi rồi bỏ phần học. Nếu chữ chính là cách để vui, học là chuyện tự đến.

## 2. Ý tưởng lõi

### Ba nghĩa của "mực tàu"

| Nghĩa | Là gì trong app |
|---|---|
| **Mực tàu** là thỏi mực mài để viết chữ Hán (墨 mò, *mặc*) | Mọi thứ trong thế giới này làm từ mực |
| **Mực** là con vật mười tua | Nhân vật chính |
| **Tàu** là thứ chở người đi xa | Con tàu đưa bạn đi khắp địa cầu và các thời đại |

Một cái tên, ba lớp nghĩa, chỉ tiếng Việt mới có.

### Luật của thế giới: sách chép sao, mực sống vậy

Truyện cũ đã đặt luật: *viết chữ nào, chữ ấy hoá thành một con mực.* Nối dài thêm một bước:

> Lịch sử được chép lại bằng mực. Nên ở đây, lịch sử là của mực.
>
> Ai từng được chép vào sách thì có một con mực. Sách chép đúng, mực sống đúng. Sách chép thêm mắm thêm muối, mực sống mặn đúng như thế.

Vì vậy ở ngoài đời quả táo có lẽ chưa từng rơi trúng đầu Niu-tơn, nhưng ở đây thì nó rơi, ngày nào cũng rơi, vì người ta đã chép như vậy. Luật này giải luôn ba việc khó:

- **Có cớ để đùa** với những giai thoại ai cũng biết.
- **Có chỗ để nói thật.** Chuyện nào cũng mang một con dấu: 实 *thật*, 传 *tương truyền*, 戏 *bịa cho vui*. Chạm vào dấu thì đọc được chuyện ngoài đời.
- **Có một trò nhỏ:** *"Thật hay bịa?"* Xem xong một cảnh, đoán, rồi mở dấu. Đây là chỗ người ta tự nhiên muốn biết thêm.

### Con Tàu

Một chiếc tàu gỗ mũi cong hình ngòi bút, chạy bằng mực. Trên nước thì nó là thuyền, lên cạn nó thò bánh, lên trời nó phồng buồm thành khinh khí cầu, ra vũ trụ nó đội cái chụp kính. Mỗi ngày tàu ghé một bến. Bạn là thuyền trưởng, Mực là hoa tiêu và luôn cầm bản đồ ngược.

## 3. Năm trụ cột

Ý tưởng nào không phục vụ ít nhất một trụ thì bỏ.

| Trụ | Nghĩa là | Kiểm bằng câu hỏi |
|---|---|---|
| **Mở ra là có chuyện** | Trong ba giây đầu đã có gì đó đang diễn ra | Mở app mười lần trong ngày, có lần nào giống hệt nhau không? |
| **Chạm đâu cũng có phản ứng** | Mọi con mực, đồ vật, chữ đều đáp lại | Có chỗ nào chạm vào mà im không? |
| **Chữ là đồ chơi** | Biết thêm một chữ là có thêm một phép | Trò này bỏ chữ Hán đi thì còn chơi được không? Còn thì chưa đạt. |
| **Luôn hở một điều chưa biết** | Bao giờ cũng có một bóng đen, một tin đồn, một chuyện dở | Tắt app, trong đầu còn câu hỏi nào không? |
| **Vui mà không nợ** | Vắng nhà không mất gì, về là có chuyện mới | Người nghỉ một tháng quay lại thấy vui hay thấy tội lỗi? |

Trụ thứ tư có cơ sở khoa học: trong một thí nghiệm năm 2014, người đang tò mò nhớ câu trả lời tốt hơn, và nhớ tốt hơn cả những thứ *không liên quan* xuất hiện đúng lúc ấy ([Gruber và cộng sự, Neuron](https://pmc.ncbi.nlm.nih.gov/articles/PMC4252494)). Cho xem một chuyện lạ rồi mới đưa chữ là đúng lúc não đang mở cửa.

## 4. Sáu trò chơi lõi

| Trò | Người chơi làm | Chữ nằm ở đâu |
|---|---|---|
| **Nghịch** | Xoa, tung, ném, chọc lúc ngủ (mục 6) | Tiếng kêu là chữ tượng thanh: 砰, 哈哈, 扑通 |
| **Bút Phép** | Viết một chữ, thế giới đổi theo | Phải viết đúng chữ |
| **Ghép Mực** | Kéo con này vào con kia | Chiết tự và từ ghép |
| **Xem chuyện** | Đang làm gì cũng có thể bị một chuyện chen vào (mục 7) | Mỗi chuyện xoay quanh một chữ |
| **Đi tàu** | Mỗi ngày một bến, thả chữ vào lịch sử (mục 8, 9) | Một chữ đổi cả kết chuyện; tên người, tên nước đọc bằng âm Hán Việt |
| **Săn** | Tìm con ẩn, con ngày lễ (mục 11, 12) | Manh mối là câu đố chữ |

### Bút Phép: viết chữ nào, ra chuyện ấy

Góc màn hình có một cây bút. Cầm bút, viết một chữ lên khoảng trống, chữ khô mực trong nửa giây rồi **thành thật**. Ô viết và bộ chấm nét app đã có sẵn.

| Nhóm | Chữ và phép |
|---|---|
| **Trời** | 雨 mưa · 雪 tuyết · 风 gió thổi lệch cả làng · 雷 sét đánh trúng ai đang nói xạo · 日 sáng bừng · 月 tối lại, trăng lên · 云 một đám mây có thể cưỡi |
| **Cỡ** | 大 phình như bóng · 小 nhỏ bằng hạt vừng, giọng cũng nhỏ · 长 kéo dài như mì · 高 đứng cà kheo · 多 nhân đôi · 少 bớt đi một |
| **Việc** | 飞 bay · 跑 chạy không phanh được · 睡 ngủ gục tại chỗ · 跳 nảy như lò xo · 坐 ngồi, dù chưa có ghế · 停 đứng hình, kể cả giọt nước · 回 tua ngược ba giây |
| **Lòng** | 笑 cười lây cả đám · 哭 khóc thành vũng rồi có vịt bơi · 怕 trốn sau lưng bạn · 爱 tim bay, con nào cũng chối · 气 phồng lên thật |
| **Đồ** | 伞 bung ô · 床 có giường · 门 mở ra một vực khác · 灯 đèn · 车 xe, chưa ai có bằng lái · 船 thuyền · 镜 gương, bóng trong gương làm khác |
| **Ăn** | 茶 trà · 糖 kẹo, hết giận · 汤 bát canh · 鱼 cá, cả xóm quay lại nhìn · 辣 phun lửa · 冰 đá |
| **Phép khó** | 倒 lộn ngược · 分 tách đôi · 合 dính lại · 变 đổi thành con khác · 无 biến mất, chỉ còn nụ cười · 静 cả làng thì thầm |

**Hai phép chồng nhau thì ra chuyện khác.** 雨 rồi 冰 thì mưa đá. 大 rồi 飞 thì thành khinh khí cầu. 火 rồi 雨 thì khói mù và một con mực cháy sém đứng giữa. Bảng trên là 44 chữ mẫu. Đợt đầu làm khoảng 60 chữ, viết tay phản ứng cho 80 cặp hay nhất, còn lại cộng dồn hai hiệu ứng.

**Nói sai thanh, ra sai đồ.** Phần "Nói thử" của app đã nghe được thanh điệu. Cho gọi đồ bằng miệng:

| Định gọi | Lỡ miệng | Chuyện xảy ra |
|---|---|---|
| 糖 táng, kẹo | 汤 tāng, canh | Bát canh úp lên đầu |
| 睡觉 shuì jiào, ngủ | 水饺 shuǐ jiǎo, sủi cảo | Đang nằm thì sủi cảo rơi quanh giường |
| 被子 bèi zi, chăn | 杯子 bēi zi, cốc | Đắp một cái cốc lên bụng |
| 书 shū, sách | 树 shù, cây | Cây mọc xuyên bàn |
| 眼镜 yǎn jìng, kính | 眼睛 yǎn jing, mắt | Thêm một đôi mắt |

Sai mà lại được xem một cảnh buồn cười thì không ai ngại nói. Đây là cách dạy thanh điệu tôi chưa thấy app nào làm. "Nói thử" hiện nghe từng âm tiết một, nên làm cặp một âm như 糖 và 汤 trước, từ hai âm làm sau.

### Ghép Mực: kéo hai con lại gần nhau

Mỗi con mực là một chữ, nên hai con đứng cạnh nhau có thể thành chữ thứ ba. Tôi đã cho máy đếm trên 1000 con đang có:

| Kiểu ghép | Số lượng | Ví dụ |
|---|---|---|
| Hai con ra một **chữ** | khoảng 500 | 日 + 月 = 明 · 女 + 子 = 好 · 人 + 木 = 休 · 口 + 门 = 问 · 食 + 我 = 饿 |
| Hai con ra một **từ** | 3.325, trong đó 1.523 từ thuộc HSK 1 đến 3 | 火 + 车 · 电 + 脑 · 小 + 心 · 水 + 果 · 手 + 机 |
| **Đổi chỗ** ra từ khác | hơn 50 cặp | 故事 *câu chuyện* ⇄ 事故 *tai nạn* · 牛奶 *sữa bò* ⇄ 奶牛 *bò sữa* · 家人 ⇄ 人家 |

Diễn thế nào:

- **Trúng:** hai con ôm nhau, xoay một vòng mực, con thứ ba hiện ra giữa. Con 明 mở mắt sáng quá, hai con kia phải đeo kính râm.
- **Trúng từ:** hai con khoác vai đi, vật thật hiện ra. 火 và 车 chạm nhau thì có tiếng còi, tàu hoả chạy qua.
- **Trượt:** cụng đầu, 砰, sao bay. *"Chưa có chữ này đâu. Có thì mình cũng muốn xem."* App không bao giờ hiện một chữ không có thật.
- **Đổi chỗ:** 故 và 事 đang kể chuyện vui vẻ, bạn đảo hai con là cái giá sách đổ xuống.

Mọi thứ ghép được vào **Sổ Ghép**: đã ghép 12 trên 3.325, có gợi ý bằng bóng đen. Kiểu chơi *kéo hai thứ lại xem ra gì* đã được chứng minh qua Little Alchemy và [Infinite Craft](https://en.wikipedia.org/wiki/Infinite_Craft). Khác biệt của ta là mỗi lần ghép trúng là một từ tiếng Trung dùng được ngay.

Đan Sư Nổ Lò (nhân vật 034) đã có trò *ném bộ thủ vào lò: đúng thì ra chữ, sai thì nổ*. Ghép Mực là trò ấy mở ra cho cả làng.

### Cầu nối từ chơi sang học: ba mức quen

| Mức | Khi nào | App làm gì |
|---|---|---|
| **Lạ** | Chưa gặp | Không làm gì |
| **Quen mặt** | Gặp trong chơi từ 5 lần, ở ít nhất 3 ngày | Chữ ấy bắt đầu vẫy bạn trong cảnh |
| **Thuộc** | Bạn bấm "Nhận luôn" và nhớ được | Vào lịch ôn như bình thường |

Câu mời chỉ hiện ở lúc nghỉ và mỗi ngày một lần: *"Bạn gặp 苹果 bảy lần rồi, toàn lúc nó rơi. Nhận luôn không?"* Từ chối thì thôi, không hỏi lại chữ ấy trong một tuần. Người học chính quy vẫn học đúng như hiện nay, không phải đi đường này.

## 5. Một ngày, một tuần, một năm

| Nhịp | Người chơi thấy gì |
|---|---|
| **10 giây** | Mở app: một chuyện đang diễn ra dở. Chạm vào ai cũng có phản ứng. |
| **2 phút** | Viết thử hai phép, ghép trúng một từ, xem một cảnh, đọc một tip. |
| **Một ngày** | Tàu ghé bến mới. Một tờ báo mới. Ít nhất một chuyện chưa từng thấy. |
| **Một tuần** | Một hành khách ở lại trên tàu. Chuyện nhiều kỳ năm tập, tập cuối vào thứ Sáu. |
| **Một tháng** | Một, hai dịp lễ có mực riêng. Một tin đồn về con ẩn rõ dần. |
| **Một năm** | Kiện hàng bí ẩn đi hết một vòng rồi tới tay bạn. |

### Tám lý do để mở lại app

1. **Bến hôm nay.** Tối nay đã thấy bóng đen của bến ngày mai.
2. **Mặc Báo 墨报.** Tờ báo sáng một trang, tin lấy từ những gì *vừa thật sự xảy ra* trong làng bạn: *"TÁO RƠI LẦN 412. Niu-tơn đòi đổi cây."* Cuối trang có một câu tiếng Trung đọc được bằng chữ đã quen mặt.
3. **Chuyện dở dang.** Hô-me kể tới đoạn hay thì ngủ gật. Mai kể tiếp.
4. **Dư âm.** Tóc cháy hôm nay thì mai vẫn xoăn. Quả táo rơi còn nằm đó tới tối, có con lén gặm.
5. **Mực nhớ bạn.** *"Hôm qua bạn ném tui vào giếng. Tui quen được con ếch, cảm ơn nha."*
6. **Thứ đang lớn.** Hạt mầm, quả trứng, bức tường đang xây dở của thợ đá. Lớn theo ngày thật, vắng nhà vẫn lớn.
7. **Tin đồn.** Mỗi vài ngày một mẩu, dẫn tới con ẩn.
8. **Kiện hàng số 001.** Shipper giao nhầm thế kỷ nên một kiện hàng nhoè tên cứ chuyền từ thời này sang thời khác. Ai cũng lắc thử, đoán thử. Khi bạn đã đi đủ 52 bến, kiện hàng dừng trước cửa bạn, và trên nhãn là tên bạn. Bên trong có gì thì để dành.

Không có chuỗi ngày, không có thông báo trách móc, không có phần thưởng hết hạn. Bến cũ xem lại được trong **Cuống Vé**, chuyện cũ xem lại được trong **Cuộn Phim**.

## 6. Nghịch con mực

Vẫn là con mực hoạt hình đang có. Không vẽ lại thân, không làm cho giống thật.

### Mười sáu thao tác

| Thao tác | Làm sao | Mực thấy gì |
|---|---|---|
| Chạm | một cái | Nói, đổi nét mặt |
| Gõ dồn | từ 4 cái liền | Nhột, rồi cáu, rồi gõ lại vào ngón tay bạn |
| Giữ | để yên một chỗ | Phồng má nén mực, thả ra thì phun |
| **Xoa** | xoay tròn trên thân | Bẹp mềm theo tay, đỏ má, kêu 咕噜 |
| **Vuốt** | dọc từ đầu xuống tua | Duỗi dài như con mèo |
| **Cù** | gãi nhanh ở tua | Cười co quắp, tua bật loạn |
| **Véo** | hai ngón chụm lại | Má kéo ra như bánh nếp, buông thì *tách* |
| **Kéo tua** | nắm đúng một tua | Tua dài ra; buông thì nó tự tát mình |
| Nhấc | kéo ra khỏi thân | Lủng lẳng, chân đuổi theo |
| Lắc | cầm rồi lắc | Chóng mặt; lắc nữa thì rơi ra đồ nó giấu trong người |
| Tung | thả tay khi đang lên | Dính trần. Tung ba lần bắt ba lần thì thành trò tung hứng, có vỗ tay |
| Ném | hất ngang | Bẹp vào tường |
| **Quật** | ném thẳng xuống | Bẹp như bánh, nảy lên cao gấp đôi |
| **Quay mòng** | cầm và vẽ vòng tròn | Dài ra như sợi, văng mực thành hình hoa |
| **Vẽ lên người** | dùng bút | Vẽ râu, kính, sẹo. Tới mai mới phai |
| **Đưa đồ** | viết hoặc kéo một chữ tới | Mỗi con phản ứng một khác |

**Một chỗ phải sửa trước:** trên điện thoại hiện cứ rê ngón tay là nhấc mực lên, nên không xoa được. Luật mới: ngón tay còn nằm trong thân thì là xoa, kéo ra khỏi thân mới là nhấc.

### Mười trạng thái, năm mươi phản ứng

| Đang | Chạm | Xoa | Nhấc | Ném | Đưa đồ |
|---|---|---|---|---|---|
| **Tỉnh** | Nói một câu | Đỏ má, rướn theo tay | Đung đưa | Bẹp, in lên tường một mặt cười | Ngắm nghía, hỏi lại tên món đồ |
| **Buồn ngủ** | Ngáp, con mực bên cạnh ngáp theo | Gục hẳn lên tay bạn | Vắt vẻo như khăn ướt | Rơi xuống, ngáp nốt cái ngáp đang dở | 床: chui vào ngay, kéo chăn |
| **Ngủ say** | Phẩy tay như đuổi muỗi, quay sang bên kia | Cười trong mơ, tiếng ngáy êm lại | Lên theo cả chăn lẫn gối | Dính tường mà vẫn ngủ, tuột xuống theo nhịp ngáy | Món đồ chui vào giấc mơ |
| **Đang mơ** | Cảnh trong bong bóng mơ đổi sang cảnh khác | Mơ thành mơ đẹp | Bong bóng giãn dài như kẹo | Bong bóng vỡ, nhân vật trong mơ rơi ra ngoài thật | 飞 thì mơ bay, 鱼 thì mơ thành đại dương |
| **Giận** | Quay lưng, vẫn liếc xem bạn còn đó không | Cứng ba giây rồi mềm dần | Khoanh tay lơ lửng | Không bẹp: đứng luôn trên tường, vẫn khoanh tay | 糖: vẫn giận mà miệng đã nhai |
| **Ướt** | Tự vắt mình, ra một vũng | Khô, xù lên như bông | Nhỏ giọt thành vệt | Vết nhoè hình bông hoa | 伞: che cho bạn trước |
| **Lạnh** | Run, chữ trong bóng nói cũng run | Ấm dần, bốc khói | Ôm chặt ngón tay không buông | Đông cứng, trượt dài như viên đá | 火: sưởi, hơ khét mất một tua |
| **Nóng** | Quạt lia lịa | Dính tay, kéo ra thành sợi | Chảy oặt như kem | *Xèo*, in hình lên tường | 冰: ôm viên đá, mắt lim dim |
| **Chóng mặt** | Chào nhầm cái nút bên cạnh | Mắt quay chậm lại | Quay tiếp theo đà | Bay đường xoắn ốc | 停: dừng phắt, riêng cảnh nền vẫn quay |
| **Mực khô** | Kêu cọt kẹt | Rơi vụn muối | Cứng như tấm bìa, phe phẩy được | Liệng như lá | 水: nở phồng lại, *khà* |

### Chơi với con mực đang ngủ

Đêm là lúc người ta mở app trước khi đi ngủ, mà hiện nay con mực chỉ nằm im.

1. **Kéo chăn.** Kéo lên thì cười, kéo xuống thì co chân lại.
2. **Rút gối.** Đầu rơi *cộp*, vẫn ngủ.
3. **Bong bóng mũi.** Chọc vỡ thì nó mở mắt đúng một giây, nói một câu vô nghĩa, ngủ tiếp.
4. **Vẽ râu lên mặt.** Sáng dậy nó soi gương mới biết. Hôm sau tới lượt bạn: góc màn hình có một hàng ria.
5. **Nhét chữ vào giấc mơ.** Kéo một chữ thả vào bong bóng mơ, giấc mơ diễn theo.
6. **Thì thầm.** Giữ tay thật lâu, nó nói mơ bằng tiếng Trung, có phụ đề.
7. **Tiếng ngáy bốn thanh.** hū, hú, hǔ, hù. Đúng bốn thanh điệu.
8. **Xếp chồng.** Kéo các con đang ngủ chồng lên nhau thành tháp. Rút con dưới cùng.
9. **Giành chăn.** Đặt hai con một giường.
10. **Bật đèn.** Đổi app sang nền sáng thì cả làng kêu trời, kéo bịt mắt xuống.
11. **Mộng du.** Thỉnh thoảng có con đi lững thững ngang trang. Dắt nó về giường.
12. **Đồng hồ báo thức.** Đặt cạnh ai người ấy đập. Riêng Lão Tổ thì cái đồng hồ ngủ theo.

### Ném vào đâu, ra chuyện ấy

| Ném vào | Chuyện |
|---|---|
| Giếng ở Nhà | *Tũm.* Một lúc sau trèo lên, đầu đội con ếch |
| Lò của Đan Sư | *Bụp.* Bay ra thành than, tóc xoăn |
| Miệng cá voi | Bị phun lên trời theo cột nước |
| Cối xay gió | Bám cánh quạt ba vòng rồi văng sang cảnh khác |
| Đám mây | Nảy như đệm nhún |
| Hố Đen | Bị nuốt, nhả ra lộn trái, tua mọc trên đầu |
| Nồi canh Bà Nội | Bà vớt ra, lau mặt, đưa cho một cái bánh |
| Sân khấu Gánh Hát | Rơi trúng cảnh cao trào, phải ứng khẩu |
| Ghế Sếp Tổng | Làm sếp mười giây, ra được một quyết định kỳ quặc |
| Cái chuông | *Đoong.* Rung toàn thân, nói câu nào cũng ngân |
| Toa tàu đang chạy | Đi mất. Chiều gửi bưu thiếp về |
| Con mực khác | Hai con cụng đầu, đổi giọng cho nhau trong một phút |

### Trò cười chạy dài

Người ta nhớ một chương trình hài nhờ những thứ lặp lại đúng lúc:

- **炒鱿鱼** chǎo yóuyú, *xào mực*, tiếng Trung là **bị đuổi việc**. Ở Công ty Mực, ai lỡ nói ba chữ này là cả tầng chui gầm bàn.
- **Trong bụng có mực.** Từ điển của app ghi 墨水 mò shuǐ là mực viết, nghĩa bóng là học vấn. *"Người có học thì trong bụng có mực. Mình sinh ra đã tốt nghiệp."*
- **Quả táo đếm số.** Lần 412, 413, 414. Con số chung cho cả đời người chơi.
- **Dép của Mẹ** bay ngang rồi tự quay về, ở mọi thời đại.
- **Cái bát dư của Bà Nội.** Ai lỡ bến, dù là hoàng đế, cũng có bát ấy.
- **Đếm tua.** Mực đếm tua mình, lần nào cũng ra chín hoặc mười một.
- **Mai mực.** Con nào bị soi, bị sét đánh, bị chụp phim cũng lộ ra đúng một cái mai và bữa sáng.

## 7. Đạo diễn: chuyện bất ngờ

24 sự kiện ở Xứ Mực hiện chạy theo đồng hồ. Cần nâng thành một **Đạo diễn** biết nhìn: bạn đang ở trang nào, có đang bận không, hôm nay đã xem gì, trong làng vừa xảy ra chuyện gì.

### Ba cỡ chuyện

| Cỡ | Dài | Ở đâu | Bao lâu một lần |
|---|---|---|---|
| **Thoáng qua** | 2 đến 4 giây | Mọi trang | vài phút |
| **Một cảnh** | 6 đến 12 giây | Trang học lúc nghỉ, trang chủ, Xứ Mực | vài lần mỗi buổi |
| **Một màn** | 20 đến 40 giây | Xứ Mực, trên tàu, sân khấu | mỗi ngày một, hai màn |

Có nút chọn mức: **Yên** (gần như không có), **Vừa** (mặc định), **Náo** (liên tục).

### Một chuyện hay có năm nhịp

```
MỒI     nửa giây báo trước: một cái bóng, một tiếng động, Mực ở góc quay đầu nhìn
CỚ      ai đó muốn một điều rất rõ
NGOẶT   điều ấy hỏng theo cách không ngờ
CHỐT    một nét mặt hoặc một câu, tối đa 60 ký tự
DƯ ÂM   thứ còn lại trong thế giới: quả táo, vết cháy, một lời đồn
```

**Dư âm** là phần biến hoạt cảnh thành thế giới. Quả táo còn nằm đó tới tối. Tóc cháy thì mai vẫn xoăn. Hàng Xóm Hóng đem chuyện đi kể: *"Sáng nay ông Niu-tơn lại bị nữa, nghe gì chưa?"* Mặc Báo hôm sau đăng tin. Một chuyện sinh ra năm mẩu nội dung.

### Luật của Đạo diễn

1. Không diễn khi người học đang trả lời, đang viết, đang nghe. Chuyện chờ tới nhịp nghỉ.
2. Không che chữ đang đọc. Diễn ở lề, ở dải đất cuối trang, hoặc lướt sau trang giấy.
3. Mực ở góc luôn phản ứng. Nó là khán giả đại diện cho bạn: giật mình, bình luận, bị vạ lây.
4. Chạm vào ai trong cảnh cũng được. Vuốt một cái là đuổi cả đoàn đi, họ vừa đi vừa xin lỗi.
5. Chuyện lâu chưa thấy được ưu tiên. Mỗi ngày ít nhất một chuyện bạn chưa từng xem.
6. Chuyện nào cũng xoay quanh một chữ và để lại chữ ấy.
7. Mọi chuyện đã xem vào **Cuộn Phim**, xem lại được. Chuyện chưa xem là một ô đen có tên: *"Cái gì đó về một con ngỗng"*.

### Kịch ghép: từ trăm chuyện ra nghìn chuyện

Ngoài những chuyện viết tay, Đạo diễn tự lắp cảnh từ sáu ô. Mỗi ô 12 lựa chọn, có bảng cấm để loại những cặp vô lý hoặc bất kính:

| Ai | Muốn | Vướng | Ngoặt | Chốt | Dư âm |
|---|---|---|---|---|---|
| hai kiếm khách | giao một món đồ | trời đổi gió | đồ vật có ý riêng | cả hai cúi chào | bỏ quên một món |
| một nhà bác học | chứng minh mình đúng | bị nhầm là người khác | người yếu nhất thắng | Bà Nội đưa bánh | một tin đồn |
| Shipper | đi ngủ | thiếu đúng một thứ | hoá ra đang ở sai thời đại | chạy ngược lại chỗ cũ | hai người đổi mũ cho nhau |
| … | … | … | … | … | … |

Ba ví dụ máy có thể tự ra: *Shipper giao một món đồ, bị nhầm là người khác, hoá ra ở sai thời đại, thành ra ngồi họp với triều đình La Mã.* · *Nhà bác học muốn đi ngủ, thiếu cái gối, cái gối có ý riêng.* · *Hai kiếm khách muốn chứng minh mình đúng, trời đổi gió, cả hai bay mất, bỏ lại đôi dép.*

158 chuyện viết tay ở Phụ lục A đủ cho mỗi ngày một chuyện mới trong năm tháng. Kịch ghép, chuyện nhiều kỳ và chuyện ngày lễ lo phần còn lại của năm.

## 8. Người mới lên tàu

### 52 hành khách, mỗi tuần một người

Mỗi hành khách ở trên tàu bảy ngày, đi lại khắp app, rồi xuống bến. Sau đó tới bến của họ là gặp lại. Ai mới cài app cũng bắt đầu từ tuần 1 của riêng mình, nên không ai lỡ ai.

Tên tiếng Trung của họ phần lớn là phiên âm, và nghĩa đen thì rất buồn cười: Niu-tơn là 牛顿, *con bò khựng lại*. Hô-me là 荷马, *ngựa sen*. Nã Phá Luân, cách người Việt xưa gọi Na-pô-lê-ông, chính là âm Hán Việt của 拿破仑.

**Bến Sông Nin**

| Hành khách | Tên Trung | Xưng – gọi | Món nhận dạng | Trò riêng |
|---|---|---|---|---|
| Cleopatra Cuộn Thảm | 克利奥帕特拉 Kèlì'àopàtèlā | nữ vương – sứ giả | Tấm thảm quấn quanh người | Lăn ra từ thảm, lần nào cũng nhầm phòng |
| Thợ Đá Thiếu Một Viên | 金字塔 jīnzìtǎ, *tháp chữ 金* | thợ đá – chủ công trình | Khối đá trên vai | Xây mãi vẫn thiếu đúng viên trên chóp |
| Xác Ướp Tuột Băng | 木乃伊 mùnǎiyī | người cổ – người mới | Đuôi băng dài lê thê | Vấp băng của mình, lộ ra bộ đồ ngủ |
| Người Chép Chữ Hình | 象形字 xiàngxíngzì, *chữ tượng hình* | kẻ chép – người đọc | Cuộn giấy cói | Vẽ con chim để viết chữ "chim", rồi so với 鸟 |

**Bến Hy Lạp**

| Hành khách | Tên Trung | Xưng – gọi | Món nhận dạng | Trò riêng |
|---|---|---|---|---|
| Ác-si-mét Quên Khăn | 阿基米德 Ājīmǐdé | lão gàn – hàng xóm | Bồn tắm có quai đeo | Reo 有了! rồi chạy khắp app |
| Đi-ô-gien Ở Thùng | 第欧根尼 Dì'ōugēnní | kẻ ở thùng – người che nắng | Cái thùng gỗ | Thắp đèn giữa trưa đi tìm người thật thà |
| Ta-lét Ngã Giếng | 泰勒斯 Tàilèsī | kẻ ngắm sao – người kéo dây | Cái gàu đội đầu | Vừa nhìn trời vừa đi |
| Hô-me Kể Dở | 荷马 Hémǎ, *ngựa sen* | kẻ hát rong – thính giả | Cây đàn lia | Tới đoạn hay thì ngủ gật |
| Xô-crát Hỏi Ngược | 苏格拉底 Sūgélādǐ | kẻ chẳng biết gì – người biết tuốt | Dấu hỏi trên đầu | Trả lời mọi câu bằng một câu hỏi |
| Ma-ra-tông Quên Tin | 马拉松 Mǎlāsōng, *ngựa kéo cây tùng* | người chạy – vạch đích | Vòng lá ướt mồ hôi | Chạy bốn mươi cây số tới nơi thì quên mất tin |

**Bến La Mã**

| Hành khách | Tên Trung | Xưng – gọi | Món nhận dạng | Trò riêng |
|---|---|---|---|---|
| Xê-da Chê Rẻ | 恺撒 Kǎisā | ta – ngươi kia | Áo choàng đỏ, vòng lá | Đến, thấy, và chê |
| Giác Đấu Ngại Đau | 角斗士 juédòushì | tráng sĩ – đối thủ đáng mến | Mũ lưới sắt | Xin lỗi trước khi ra đòn |
| Đội Mai Rùa Tám Con | 队 duì, *đội* | tụi em – tướng quân | Tám tấm khiên ghép | Con cuối hắt hơi là đổ cả đội |
| Thợ Khắc Số | 罗马数字 Luómǎ shùzì | thợ đục – chủ bia | Búa và đục | Khắc VIII mỏi tay, nhìn sang 八 hai nét mà ghen |

**Bến Trung Hoa cổ**

| Hành khách | Tên Trung | Xưng – gọi | Món nhận dạng | Trò riêng |
|---|---|---|---|---|
| Thương Hiệt Bốn Mắt | 仓颉 Cāngjié | người đặt chữ – người dùng chữ | Hai cặp mắt | Thấy gì đặt chữ nấy, ngay tại chỗ |
| Khổng Tử Đi Tìm Thầy | 孔子 Kǒngzǐ | phu tử – môn sinh | Cuộn thẻ tre | Ba người đi cùng, xin học cả ba |
| Hoa Đà Bắt Tập | 华佗 Huà Tuó | đại phu – người bệnh lười | Hòm thuốc | Kê đơn: hổ, hươu, gấu, vượn, chim |
| Trương Hành Giữ Cóc | 张衡 Zhāng Héng | thái sử – nhân chứng | Con rồng ngậm bi | Nhà nào giã giò là rồng nhả bi |
| Thái Luân Phơi Giấy | 蔡伦 Cài Lún | thợ giấy – người viết | Khung phơi trên lưng | Tiếc giấy, viết kín cả hai mặt lẫn mép |
| Khổng Minh Mượn Gió | 诸葛亮 Zhūgě Liàng | sơn nhân – chúa công | Quạt lông | Quạt một cái, mượn được đúng cơn gió ngược |
| Vương Hi Chi Mê Ngỗng | 王羲之 Wáng Xīzhī | kẻ mê ngỗng – chủ ngỗng | Con ngỗng kẹp nách | Đổi chữ lấy ngỗng, rửa bút đen cả ao |
| Võ Tắc Thiên Đặt Chữ | 武则天 Wǔ Zétiān | quả nhân – ái khanh | Mũ phượng, bút son | Không thích chữ cũ thì chế chữ mới |
| Lý Bạch Vớt Trăng | 李白 Lǐ Bái | thi sĩ – tri âm | Bầu trà to | Thò tay xuống nước, trăng ở trên đầu cười |

**Bến Đường Xa**

| Hành khách | Tên Trung | Xưng – gọi | Món nhận dạng | Trò riêng |
|---|---|---|---|---|
| Vai-kinh Say Trà | 维京人 Wéijīng rén | dân biển bắc – chủ quán | Mũ sừng (biết là sai sử, vẫn đội vì khách thích) | Đạp cửa xông vào, rồi lau chân |
| Mác-cô Pô-lô Nói Thêm | 马可·波罗 Mǎkě Bōluó | lữ hành – cả quán | Va li dán đầy nhãn | Mỗi lần kể, con voi to thêm |
| Hiệp Sĩ Kẹt Mũ | 骑士 qíshì | kỵ sĩ – người có kìm | Mũ sắt không mở ra được | Nói gì cũng vang ong ong |
| Gu-ten-béc In Nhầm | 古腾堡 Gǔténgbǎo | thợ in – độc giả | Khay chữ chì | In một nghìn bản, sai đúng một chữ |
| Cô-lôm Lạc Đường | 哥伦布 Gēlúnbù | đô đốc – hoa tiêu | Quả địa cầu cầm ngược | Tới đâu cũng tuyên bố là Ấn Độ |

**Bến Phục Hưng**

| Hành khách | Tên Trung | Xưng – gọi | Món nhận dạng | Trò riêng |
|---|---|---|---|---|
| Đa Vanh-xi Viết Ngược | 达·芬奇 Dá Fēnqí | danh hoạ – người soi gương | Đôi cánh gỗ | Để lại lời nhắn, phải soi gương mới đọc được |
| Mô-na Li-da Cười Gì | 蒙娜丽莎 Méngnà Lìshā | người trong tranh – người đứng xem | Cái khung tranh | Đổi nét mặt đúng lúc bạn nhìn chỗ khác |
| Mi-ken-lăng Mỏi Cổ | 米开朗琪罗 Mǐkāilǎngqíluó | thợ tượng – khối đá quý | Giàn giáo đeo vai | Vẽ trần nhà, sơn nhỏ xuống người dưới |
| Cô-péc-ních Dời Nhà | 哥白尼 Gēbáiní | người xếp sao – hành tinh | Hệ mặt trời xoay trên đầu | Đổi chỗ Mặt Trời và Mẹ Địa Cầu |
| Ga-li-lê Thả Rơi | 伽利略 Jiālìlüè | người ngắm – người đứng dưới | Kính thiên văn | Thả hai quả cùng lúc, trúng cùng một người |
| Sếch-xpia Tự Vấn | 莎士比亚 Shāshìbǐyà | soạn giả – khán quan | Cổ áo to như cái đĩa | Chuyện gì cũng hỏi "có, hay là không" |

**Bến Khai Sáng**

| Hành khách | Tên Trung | Xưng – gọi | Món nhận dạng | Trò riêng |
|---|---|---|---|---|
| Niu-tơn Trúng Táo | 牛顿 Niúdùn, *con bò khựng lại* | học giả – quả táo kế tiếp | Bộ tóc giả mắc một quả táo | Dời ghế đi đâu, táo theo tới đó |
| Phran-klin Thả Diều | 富兰克林 Fùlánkèlín | người thả diều – người giữ dây | Diều buộc chìa khoá | Rủ bạn giữ dây hộ lúc trời giông |
| Oát Canh Ấm | 瓦特 Wǎtè | kỹ sư – hành khách | Ấm nước phụt hơi | Đun nước pha trà, ra cái đầu máy |
| Mô-da Ngồi Không Yên | 莫扎特 Mòzhātè | nhạc sĩ nhí – người đệm đàn | Phím đàn quàng cổ | Đàn mā má mǎ mà thành bốn nốt |
| Hai-đơn Đánh Thức | 海顿 Hǎidùn | nhạc trưởng – hàng ghế đầu | Cái trống to | Êm, êm, êm, ĐÙNG |

**Bến Thế Kỷ Hơi Nước**

| Hành khách | Tên Trung | Xưng – gọi | Món nhận dạng | Trò riêng |
|---|---|---|---|---|
| Na-pô-lê-ông Sợ Thỏ | 拿破仑 Nápòlún | hoàng đế – cận vệ | Mũ hai sừng, tua thò trong áo | Oai phong tới khi thấy một con thỏ |
| Bét-tô-ven Đếm Hạt | 贝多芬 Bèiduōfēn | nhạc sư – người gõ cửa | Tóc xù và tách cà phê | Đúng sáu mươi hạt, đếm sai thì đếm lại |
| Đác-uyn Đo Mỏ Chim | 达尔文 Dá'ěrwén | nhà tự nhiên – mẫu vật quý | Con chim sẻ làm tổ trong râu | Đo mọi thứ, kể cả mũi của Sếp |
| A-đa Viết Trước Máy | 爱达·洛夫莱斯 Àidá Luòfūláisī | quý cô toán – cỗ máy thân mến | Dải giấy đục lỗ | Viết lệnh cho cái máy chưa ai chế xong |
| Men-đê-lê-ép Chừa Ô | 门捷列夫 Ménjiélièfū | giáo sư – nguyên tố chưa tìm ra | Bộ râu nhét đầy ô vuông | Xếp mọi thứ vào bảng, để trống một ô |
| An-đéc-xen Cắt Giấy | 安徒生 Āntúshēng | người kể chuyện – bạn nhỏ | Cây kéo to | Cắt một nhát, nhân vật bước ra |
| Nai-tinh-ghên Đi Đêm | 南丁格尔 Nándīnggé'ěr | y tá trưởng – người khó ngủ | Cây đèn | Đi một vòng xem ai chưa ngủ |
| Van Gốc Vẽ Sao | 梵高 Fàngāo | hoạ sĩ – đêm đầy sao | Mũ rơm cắm nến | Trời đêm xoáy theo nét cọ |

**Bến Điện và Máy**

| Hành khách | Tên Trung | Xưng – gọi | Món nhận dạng | Trò riêng |
|---|---|---|---|---|
| Ê-đi-xơn Vạn Bóng | 爱迪生 Àidíshēng | nhà phát minh – bóng đèn kế tiếp | Chùm bóng, một cái sáng | *"Tui chưa hỏng. Tui biết thêm một cách không xong."* |
| Tét-la Nuôi Bồ Câu | 特斯拉 Tèsīlā | kẻ dẫn điện – người chạm tay | Cuộn dây trên đầu, bồ câu đậu | Chạm vào là tóc cả hàng dựng lên |
| Bà Ki-ri Sáng Đêm | 居里夫人 Jūlǐ fūrén | bà – trợ lý trẻ | Ống nghiệm phát sáng | Đọc sách bằng ánh sáng của ống nghiệm |
| Rơn-ghen Soi Xương | 伦琴 Lúnqín | người chụp – bàn tay kia | Tấm phim | Chụp ai cũng ra một cái mai và bữa sáng |
| Anh Em Nhà Rai | 莱特兄弟 Láitè xiōngdì | anh em tôi – bãi cỏ | Hai con chung một máy bay | Bay được mười hai giây, cãi nhau mười hai phút |

Tổng cộng 52 người.

### Gánh Hát Mực: chuyện nước Nam

Vua Hùng, Hai Bà Trưng, Trần Hưng Đạo, Quang Trung không giống các hành khách kia. Đem các vị ra làm trò ngã oạch là vô lễ, và pháp luật Việt Nam cấm xúc phạm danh nhân, anh hùng dân tộc. Nhưng bỏ các vị ra ngoài thì con tàu này không còn là tàu của người Việt.

Cách giải lấy từ chính truyền thống của mình: **tuồng, chèo và rối nước**. Ở vực Nhà có một cái thuỷ đình. Gánh Hát Mực dựng màn ở đó.

> *"Tụi con là mực, không dám nhận là các ngài. Tụi con chỉ xin diễn lại tích xưa, có gì sơ suất xin bà con bỏ quá."*

| Trên sân khấu | Sau cánh gà |
|---|---|
| Trang nghiêm. Có trống, có cờ, có ánh đèn. Vai vua, vai tướng **không bao giờ** bị ném, bị ngã, bị cười. Khi các vai này đang diễn, thao tác ném tạm tắt. | Hài thả ga. Voi là bốn con mực chui chung một tấm vải. Râu dán ngược. Người nhắc tuồng ngủ gật. Mười bốn quả cam dự phòng bị ăn mất mười ba. |

**Mười người của gánh**

| Vai | Xưng – gọi | Tật |
|---|---|---|
| Bầu Gánh Lo Xa | bầu này – bà con | Đếm khách bằng tua, lần nào cũng đếm cả mình |
| Kép Chính Quên Lời | kép – khán giả thân thương | Lên sân khấu thì oai, vào cánh gà thì run |
| Đào Chính Trăm Vai | đào – quý khách | Thay đồ trong hai giây, có lần mặc nhầm áo giáp với áo cưới |
| Người Nhắc Tuồng | (thì thầm) – cậu ơi | Nhắc to hơn người diễn |
| Bốn Chân Voi | chân trước, chân sau – đầu voi | Chân trước đi, chân sau chưa biết |
| Thợ Phông Nhầm Cảnh | thợ phông – cảnh kế | Kéo núi ra giữa sông |
| Trống Trưởng Mạnh Tay | trống – dùi | Mồi một tiếng, cả rạp nhảy |
| Chú Tễu Dẫn Chuyện | Tễu tôi – bà con cô bác | Người duy nhất được nói với khán giả |
| Thợ Nước Dưới Thuỷ Đình | dưới nước – trên bờ | Ở dưới lâu quá, ngỡ mình là rối thật |
| Bé Cầm Cờ | con – mọi người | Vai nhỏ nhất, thuộc hết lời của mọi vai |

Hai mươi vở đầu tiên nằm ở nhóm E, Phụ lục A. Nhiều vở là món quà cho người học chữ: **Trạng Quỳnh** nhúng mười đầu ngón tay vẽ mười con giun (mực có đúng mười tua), **Cao Bá Quát** luyện chữ vì bà cụ hàng xóm, **đồng bào** 同胞 nghĩa là *cùng một bọc* nhờ trăm trứng của Âu Cơ.

## 9. Quả Cầu Mực

Bản đồ thế giới của con tàu. Bấm vào quả cầu, xoay, chọn bến.

**Quà bất ngờ cho người Việt.** Rất nhiều tên nước trong tiếng Việt chính là tên tiếng Trung đọc bằng âm Hán Việt. Đi một vòng quả cầu là đọc được từng này, không cần học thuộc:

| | | | |
|---|---|---|---|
| 希腊 Xīlà **Hy Lạp** | 罗马 Luómǎ **La Mã** | 埃及 Āijí **Ai Cập** | 印度 Yìndù **Ấn Độ** |
| 意大利 Yìdàlì **Ý Đại Lợi** | 西班牙 Xībānyá **Tây Ban Nha** | 葡萄牙 Pútáoyá **Bồ Đào Nha** | 荷兰 Hélán **Hà Lan** |
| 法国 Fǎguó **Pháp quốc** | 德国 Déguó **Đức quốc** | 英国 Yīngguó **Anh quốc** | 美国 Měiguó **Mỹ quốc** |
| 瑞士 Ruìshì **Thuỵ Sĩ** | 瑞典 Ruìdiǎn **Thuỵ Điển** | 芬兰 Fēnlán **Phần Lan** | 挪威 Nuówēi **Na Uy** |
| 丹麦 Dānmài **Đan Mạch** | 波兰 Bōlán **Ba Lan** | 土耳其 Tǔ'ěrqí **Thổ Nhĩ Kỳ** | 蒙古 Měnggǔ **Mông Cổ** |
| 日本 Rìběn **Nhật Bản** | 韩国 Hánguó **Hàn Quốc** | 泰国 Tàiguó **Thái quốc** | 越南 Yuènán **Việt Nam** |

Những tên này chưa có trong từ điển của app (trừ khi bổ sung), nên việc đầu tiên là nhập khoảng 40 tên nước.

### Địa cầu tự chạy

Không ai bấm thì quả cầu vẫn sống. Chỉ cần bốn luật nhỏ, còn chuyện thì tự sinh ra:

1. **Ngày đêm thật.** Nhà đang sáng thì bến La Mã đang ngủ. Ghé lúc nào gặp cảnh lúc ấy, nên cùng một bến mà sáng và tối là hai nơi khác nhau.
2. **Bến nào cũng thừa một thứ và thiếu một thứ.** Shipper, tàu và gió chở qua chở lại. Bạn cũng chở được: viết chữ của món đồ rồi mang lên tàu.
3. **Thời tiết đi vòng.** Hôm nay mưa ở bến này thì mai mưa ở bến kế. Nhìn quả cầu là đoán được mai có cần 伞 không.
4. **Tin đồn đi mỗi ngày một bến, qua bến nào thêm mắm bến ấy.** Bắt đầu là *"Niu-tơn bị táo rơi trúng đầu"*. Sang La Mã thành quả dưa. Sang bến Đường Xa thành con voi. Đi hết vòng, về tới tai chính ông: *"Nghe nói có ông nào bị Mặt Trăng rơi trúng."* Ông mở sổ, ghi lại, nghĩ rất lâu.

Luật thứ tư chính là câu "sách chép sao, mực sống vậy" chạy ngay trước mắt người chơi.

| Bến | Thừa | Thiếu | Chở tới thì |
|---|---|---|---|
| Sông Nin | cát 沙 | nước đá 冰 | Cả công trường nghỉ, tháp có thêm cầu trượt |
| Hy Lạp | câu hỏi 问 | khăn tắm 毛巾 | Hàng xóm của Ác-si-mét gửi thư cảm ơn |
| La Mã | đường 路 | gối 枕头 | Hai giác đấu chuyển sang đánh nhau bằng gối |
| Trung Hoa cổ | giấy 纸 | ngỗng 鹅 | Vương Hi Chi viết chữ to gấp ba |
| Đường Xa | chuyện kể 故事 | bản đồ đúng 地图 | Cô-lôm cầm ngược, vẫn lạc |
| Phục Hưng | màu 颜色 | người chịu ngồi yên 坐 | Mô-na Li-da được nghỉ phép |
| Khai Sáng | táo 苹果 | mũ cứng 帽子 | Quả táo trượt qua mũ, rơi vào ấm của Oát |
| Hơi Nước | khói 烟 | cà rốt 胡萝卜 | Đàn thỏ đổi phe |
| Điện và Máy | dây điện 电 | ổ cắm 分 | Ê-đi-xơn và Tét-la hết cớ cãi nhau, ngồi nhìn nhau |

### Thả một chữ vào lịch sử

Chỗ này gộp Bút Phép với Quả Cầu, và tôi nghĩ là trò hay nhất của cả con tàu. Mỗi bến có một cảnh ai cũng biết. Cảnh chạy tới đoạn gay cấn thì **khựng lại, chìa cây bút cho bạn.** Viết chữ gì, lịch sử rẽ hướng ấy.

| Bến | Cảnh khựng ở đâu | Viết chữ này | Thì ra kết này |
|---|---|---|---|
| Sông Nin | Tháp thiếu đúng một viên | 猫 mèo | Mèo ngồi lên chóp. Cả nước đồng ý như vậy là xong |
| | | 冰 đá lạnh | Lắp vừa khít. Chiều tan ra, thành hồ bơi |
| Hy Lạp | Ác-si-mét vừa bước vào bồn | 鱼 cá | Vẫn reo 有了! nhưng là có bữa tối |
| | | 冷 lạnh | Chạy ra nhanh gấp đôi, chưa kịp phát hiện gì |
| La Mã | Xê-da đứng bên sông, chưa dám qua | 桥 cầu | Qua cầu thong thả. Người chép sử không có gì để chép, bỏ nghề |
| | | 船 thuyền | Thuyền Trưởng Say Sóng tới đón. Xê-da đi bộ |
| Trung Hoa cổ | Khổng Minh trên thành trống, quân địch tới | 猫 mèo | Con mèo thong thả đi trên tường thành. Địch càng sợ, chạy nhanh hơn |
| | | 睡 ngủ | Ngủ gục lên dây đàn, tiếng đàn kinh khủng. Địch cũng chạy |
| Đường Xa | Cô-lôm giữa biển | 问 hỏi | Lần đầu chịu hỏi đường. Tới đúng Ấn Độ, buồn vì chẳng phát hiện được gì |
| | | 回 về | Về nhà, cắm cờ trước cửa, tuyên bố đây là Ấn Độ |
| Phục Hưng | Mô-na Li-da đang ngồi mẫu | 饿 đói | Hoá ra nụ cười ấy là vì ngửi thấy bánh bao |
| | | 镜 gương | Bà cầm cọ tự vẽ. Đẹp hơn, Đa Vanh-xi im lặng |
| Khai Sáng | Quả táo vừa rời cành | 伞 ô | Táo nảy khỏi ô, trúng Mực. Mực phát hiện ra trọng lực |
| | | 飞 bay | Táo bay lên. Niu-tơn nhìn theo, xé sổ |
| Hơi Nước | Đàn thỏ lao tới Na-pô-lê-ông | 小 nhỏ | Ông bé bằng con thỏ, được cả đàn bầu làm vua |
| | | 胡萝卜 cà rốt | Đàn thỏ rẽ hướng. Ông phong củ cà rốt làm thống chế |
| Điện và Máy | Hai ông, một ổ cắm | 月 trăng | Tắt hết đèn, cả làng ra ngắm trăng, quên mất đang cãi gì |
| | | 等 đợi | Xếp hàng. Tám mươi năm sau vẫn đang xếp hàng |

- **Mỗi cảnh sáu kết viết tay.** Chữ nào ngoài sáu kết ấy thì dùng phản ứng chung của Bút Phép, nên viết gì cũng có chuyện.
- **Gom kết** vào Cuộn Phim: *"Thành trống: 2 trên 6"*. Bốn ô đen còn lại có gợi ý bằng một mảnh chữ.
- **Xem xong thì đọc chuyện thật.** Dấu 实 mở ra ba dòng: ngoài đời thì sao. Hôm sau cảnh trở lại như cũ.
- **Không áp dụng cho Gánh Hát.** Sử nước Nam thì diễn cho đúng, không cho sửa kết.

**Quả cầu là đảo tưởng tượng, không phải bản đồ thật.** Mỗi vùng đất vẽ theo hình một món đồ: chiếc ủng, cái bánh sừng bò, quả táo, cái nón lá. Không vẽ biên giới, không ghi tên biển. Bản đồ thật kéo theo chuyện chủ quyền, và chỉ cần một bản vẽ thiếu Hoàng Sa, Trường Sa hay lấy nhầm từ nguồn Trung Quốc là app gặp rắc rối lớn. Vẽ đảo tưởng tượng thì vừa an toàn vừa đẹp hơn.

## 10. Thoại

Hiện có khoảng 5.000 câu cho 100 nhân vật chính, và ba câu cho mỗi hàng xóm. Viết tay thêm hàng vạn câu thì vừa lâu vừa nhạt dần. Cách làm là **chia câu thành phần dùng chung và phần riêng.**

### Năm tầng

| Tầng | Là gì | Ai viết | Mục tiêu |
|---|---|---|---|
| **1. Riêng** | Câu chỉ con này nói | Viết tay | 100 nhân vật cũ giữ nguyên; hành khách 60 câu mỗi người; hàng xóm từ 3 lên 8 câu |
| **2. Nhóm** | Câu chung của một nhóm tính cách | Viết tay | 20 nhóm × 120 câu |
| **3. Chữ** | Chuyện về chữ đang mở, khoác giọng của nhóm | Máy ghép từ dữ liệu, cộng chuyện viết tay | 14.401 mẩu có sẵn, thêm 1.000 mẩu viết tay |
| **4. Lúc này** | Trời, giờ, lễ, chuyện vừa xảy ra, bạn vừa làm gì | Viết tay có ô trống | 600 câu |
| **5. Đối đáp** | Hai, ba con nói với nhau | Viết tay | 400 đoạn |

### Hai mươi nhóm giọng

| # | Nhóm | Xưng – gọi | Câu mở | Câu chốt |
|---|---|---|---|---|
| 1 | Mâm cơm | ông, bà, bố, mẹ – con, cháu | Con biết không, | Nhớ rồi thì vào ăn cơm. |
| 2 | Anh chị em | anh, chị – em | Em nghe chuyện này chưa? | Thôi, đi chơi đi. |
| 3 | Hàng xóm | tui – bạn hiền | Nè, nghe nói | Đừng nói là tui kể nha. |
| 4 | Nhân viên | em – anh chị | Dạ em xin cập nhật: | Em gửi kèm biên bản ạ. |
| 5 | Sếp | sếp – em | Em ghi lại: | Cuối ngày báo cáo. |
| 6 | Đồng môn | tại hạ, tiểu đệ – đạo hữu, sư huynh, sư tỷ | Đạo hữu có biết: | Tuỳ duyên. |
| 7 | Tiền bối | lão phu – tiểu bối | Tiểu bối, lại đây: | Ba trăm năm trước ai cũng biết. |
| 8 | Giang hồ | tại hạ – huynh đài, tiền bối | Huynh đài có hay: | Cáo từ. |
| 9 | Cửa thiền | bần tăng, bần ni – thí chủ | Thí chủ để ý xem: | Chỉ vậy thôi. |
| 10 | Tu La | bổn vương – ngươi | Nghe cho rõ! | Ta chỉ nói một lần. …Hai lần cũng được. |
| 11 | Truyện tranh | tớ – cậu | Cậu ơi, tuyệt chiêu: | Lên cấp rồi! |
| 12 | Đi biển | thuyền trưởng – thuỷ thủ | Thuỷ thủ, nghe lệnh: | Nhổ neo! |
| 13 | Đồng nội | tụi tui – bạn mình | Ở ruộng ai cũng biết: | Gió lên rồi, đi đây. |
| 14 | Trên trời | người ở trên – người ở dưới | Từ trên này nhìn xuống: | Mây che mất rồi. |
| 15 | Máy móc | đơn vị này – người dùng | Dữ liệu ghi nhận: | Độ tin cậy: 100%. |
| 16 | Nhà bác học | ta – trò yêu | Theo quan sát của ta, | Đã thử lại ba lần. |
| 17 | Vua và tướng | trẫm, bản soái – khanh, chiến hữu | Truyền lệnh: | Lui. |
| 18 | Nghệ sĩ | nghệ sĩ – khán giả | Hãy tưởng tượng: | Hạ màn. |
| 19 | Gánh Hát | Tễu tôi – bà con | Dạ thưa bà con, | Tùng! |
| 20 | **Bạn thân** | tao – mày | Ê mày, biết không: | Không nhớ cũng kệ, tao chỉ khoe. |

Mỗi nhóm có 12 câu mở và 12 câu chốt, nên một mẩu tip có 144 cách nói trong một nhóm.

**Nhóm "Bạn thân" mặc định tắt,** ai thích thì bật "Cho mực nói suồng sã". Tao mày với người chưa quen là hỗn; với người đã thân thì lại là câu dễ thương nhất. Kể cả khi bật, lúc bạn vừa trả lời sai thì mực không dùng giọng này.

**Hỏi một lần cho đúng:** *"Mực gọi bạn là gì đây?"* anh · chị · em · cháu · bạn · để mực tự gọi. Từ đó suy ra sư huynh hay sư tỷ, công tử hay tiểu thư. Không đoán theo tên.

### Một chữ, tám giọng

Chữ **家** jiā, *gia*, nhà. Ruột lấy từ dữ liệu chiết tự: mái nhà 宀 ở trên, con heo 豕 ở dưới.

| Ai | Câu |
|---|---|
| Bà Nội | "Con biết không, 家 là mái nhà có con heo ở dưới. Bà để phần cho nó rồi." |
| Kiếm khách | "Huynh đài có hay: 家 là mái che con heo. Tại hạ lang bạt, thiếu cả hai. Cáo từ." |
| Đạo Trưởng | "Đạo hữu có biết: dưới mái 宀 là con heo 豕. Tuỳ duyên mà nuôi." |
| Sếp Tổng | "Em ghi lại: 家 là mái nhà cộng một con heo. Công ty mình mới có mái." |
| Người Máy | "Dữ liệu ghi nhận: 宀 cộng 豕 bằng 家. Đang tìm heo: 0 kết quả." |
| Na-pô-lê-ông | "Truyền lệnh: 家 là mái che con heo. Không có thỏ. Tốt. Lui." |
| Khổng Tử | "Trò thử nghĩ: sao dưới mái nhà không vẽ người, lại vẽ con heo?" |
| Bạn thân | "Ê mày, 家 là cái nhà có con heo đó. Nhà tao mới có cái nhà." |

### Mười ba loại chuyện về chữ, đếm từ dữ liệu thật

| Loại | Số chữ có | Mẫu |
|---|---|---|
| Có trong từ nào | 1.933 | 水 có mặt trong 水果, trái cây. Trái cây là quả của nước. |
| Thuộc bộ gì | 1.930 | Thấy 氵 là thấy ướt. |
| Đổi thanh thành chữ khác | 1.800 | 买 mua, 卖 bán. Hạ giọng một cái là đổi nghề. |
| Anh em cùng bộ | 1.737 | 河, 海, 湖 ở chung một nhà nước. |
| Ghép từ mảnh nào | 1.697 | 休: người tựa vào cây. |
| Đọc giống hệt chữ khác | 1.447 | 家 và 加 đều là jiā, đều là *gia*. |
| Trùng âm Hán Việt | 1.110 | *Minh* là 明 sáng, cũng là 盟 thề. |
| Từ Việt dùng y hệt | 840 | 矛盾 đọc là *mâu thuẫn*, nghĩa cũng là mâu thuẫn. |
| Có dạng phồn thể | 740 | 爱 ngày xưa có trái tim ở giữa: 愛. |
| Là mảnh của chữ khác | 433 | Quen 青 là quen luôn 请, 清, 晴, 睛. |
| Mảnh gợi âm | 463 | 妈 mượn tiếng của con ngựa 马. |
| Nhiều cách đọc | 178 | 好 còn đọc hào, nghĩa là ham thích. |
| Đảo từ ra từ khác | 93 | 故事 đảo lại là 事故. |

### Đùa về chữ

Hai mươi bốn mẩu làm mẫu cho người viết. Đùa mà không sai:

| Chữ | Câu |
|---|---|
| 马上 *mã thượng*, ngay lập tức | "Nghĩa đen là *trên lưng ngựa*. Ai nhắn 马上到 thì thường chưa ra khỏi nhà." |
| 东西 *đông tây*, đồ vật | "Đi mua đồ là mua đông mua tây. Nam bắc thì chưa thấy ai bán." |
| 小心 *tiểu tâm*, cẩn thận | "Thu nhỏ trái tim lại. Của mình có ba tim, thu mỏi lắm." |
| 开心 *khai tâm*, vui | "Mở tim ra là vui. Nhớ đóng lại kẻo gió." |
| 墨水 mực; học vấn | "Người có học thì trong bụng có mực. Mình sinh ra đã tốt nghiệp." |
| 生气 *sinh khí*, giận | "Giận là sinh ra khí. Đúng, mình phồng lên thật." |
| 电脑 *điện não*, máy tính | "Não chạy bằng điện. Não mình chạy bằng bánh bao." |
| 手机 *thủ cơ*, điện thoại | "Cái máy trên tay. Mình có mười tay mà chưa ai cho cái nào." |
| 大 太 犬 | "To, quá, chó. Khác nhau đúng một nét chấm." |
| 哭 khóc | "Hai cái miệng và một con chó. Chó khóc to vậy sao?" |
| 忙 bận, 忘 quên | "Cùng một trái tim 心, cùng một chữ mất 亡. Bận quá thì quên, chữ nói trước rồi." |
| 买 mua, 卖 bán | "Bán chỉ hơn mua có cái mũ 十 trên đầu." |
| 熊猫 *hùng miêu*, gấu trúc | "Gấu mèo. Là gấu thật, mèo chỉ cho mượn tên." |
| 花生 *hoa sinh*, lạc | "Hoa sinh ra. Mà đúng: hoa lạc cắm xuống đất mới thành củ." |
| 矛盾 *mâu thuẫn* | "Cái giáo và cái khiên. Bán cả hai cho một người là có chuyện." |
| 左右 *tả hữu*, khoảng chừng | "Hẹn ba giờ trái phải. Bảo sao ai cũng tới trễ." |
| 点心 *điểm tâm* | "Chấm nhẹ vào tim. Bánh bao chấm mạnh hơn." |
| 故事 ⇄ 事故 | "Chuyện kể mà đảo thứ tự thì thành tai nạn." |
| 多少 *đa thiểu*, bao nhiêu | "Hỏi 'nhiều ít' là hỏi bao nhiêu. Dì Chợ chỉ nghe chữ nhiều." |
| 出口 *xuất khẩu*, lối ra | "Cửa ghi 出口 là lối ra, không phải chỗ bán hàng xuất khẩu." |
| 心疼 *tâm đông*, xót | "Đau ở tim. Bà Nội bị mỗi lần thấy bạn bỏ bữa." |
| 回 về | "Cái miệng ở trong cái miệng. Mình đi lạc trong chữ này hai lần." |
| 金字塔 kim tự tháp | "Tháp hình chữ 金. Nhìn lại chữ đi, có chóp thật." |
| 炒鱿鱼 bị đuổi việc | "Đừng nói ba chữ ấy trong công ty. Đừng nói cả ở nhà bếp." |

*Ba tim* là thật: mực có ba quả tim. Chi tiết sinh học đúng là một nguồn đùa tốt nữa.

### Để không bao giờ nghe lại một câu quá sớm

- Một câu đã nói thì nghỉ ít nhất 14 ngày; câu nhóm nghỉ theo cả nhóm.
- Bốc theo tỉ lệ: 35% chuyện chữ, 25% riêng, 20% lúc này, 15% nhóm, 5% đối đáp.
- Câu có ô trống lấy số thật trong máy: {lần bị ném}, {hành khách tuần này}, {chuyện vừa xem}, {chữ hôm qua}, {trời}, {con vừa gặp}. Không có số thì không nói câu đó.
- Luật cũ giữ nguyên: trêu thói quen, không trêu năng lực, ngoại hình, tiền, gia cảnh, vùng miền.

## 11. Hai mươi con mực ẩn

Mỗi con giữ **một nét**. Tìm được con nào, nét ấy hiện lên tờ giấy trong khoang thuyền trưởng. Đủ 20 nét thì thành chữ **籍** jí, *tịch*.

> Chữ này trong từ điển có hai nghĩa: 书籍 là **sách**, 籍贯 là **quê quán**.
> Vậy là có câu trả lời cho thứ mực hỏi suốt từ đầu: *quê mình ở đâu?*
> Quê của mực là sách.

Truyện *Mực Mất Chữ* đã trả lời "mình là chữ gì" (墨). Đây là phần tiếp theo, và chữ 籍 có đúng 20 nét.

Tin đồn tới dần theo ba bậc: mơ hồ, rõ hơn, gần như chỉ tận tay. Tìm mãi không ra thì vẫn có ngày được chỉ. Bảng dưới có lời giải, **đừng để lộ trong app.**

| # | Con ẩn | Chữ | Tin đồn đầu tiên | Cách gặp |
|---|---|---|---|---|
| 1 | Chỗ Mưa Không Ướt | 隐 yǐn | "Mưa hôm qua có một chỗ không ướt." | Trời mưa, có chỗ hạt mưa nảy lên giữa không trung thành hình con mực. Chạm vào. |
| 2 | Người Thừa Trong Ảnh | 照 zhào | "Đếm lại xem trong ảnh có mấy người." | Chụp ảnh lúc sương mù. Trong ảnh có thêm một con không có ở cảnh. Chạm nó trong ảnh. |
| 3 | Ngọn Đồi Biết Thở | 巨 jù | "Cái đồi kia hôm qua nằm bên trái." | Ngắm cảnh vực Biển ba phút. Ngọn đồi xa mở mắt. |
| 4 | Trời To Bằng Miệng Giếng | 井 jǐng | "Dưới giếng có người hỏi trời to chừng nào." | Thả nhẹ một con xuống giếng, chờ mười giây. Kéo lên thành hai con. |
| 5 | Nét Chấm Đi Lạc | 点 diǎn | "Có nét chấm không đứng đâu được lâu." | Viết 太, dừng năm giây trước nét cuối. Dấu chấm tự chạy vào chỗ. |
| 6 | Song Sinh Lệch Giờ | 双 shuāng | "Có hai anh em chỉ dậy khi bốn số giống nhau." | Mở app lúc 11:11. |
| 7 | Gọi Mới Thưa | 响 xiǎng | "Nó có thưa, mà phải gọi đúng tên." | Nói 墨鱼 mòyú đúng thanh, hoặc gõ vào ô tìm kiếm. |
| 8 | Kẻ Trong Gương | 镜 jìng | "Soi gương mà nó chớp mắt trước thì cứ bình tĩnh." | Viết 镜 cạnh Mực, rồi vẫy ba lần. Bóng trong gương vẫy trễ. |
| 9 | Người Đi Sau Lưng | 圆 yuán | "Đi hết một vòng thì quay lại nhìn." | Đi liền mười vực một chiều, không mở bản đồ. |
| 10 | Chủ Nhà Của Chỗ Lạc | 丢 diū | "Lạc ba lần thì được mời trà." | Ở trang 404, tìm đúng chữ 迷 ba lần. |
| 11 | Mất Sóng | 断 duàn | "Tắt sóng đi mới nghe nó nói." | Mở app khi không có mạng. |
| 12 | Hòn Đá Có Nhịp Tim | 化石 huà shí | "Hòn đá ấy đập thình thịch." | Chạm một hòn đá ở vực Đất trong ba ngày khác nhau, mỗi lần bong một lớp. |
| 13 | Vết Mực Biết Bò | 印 yìn | "Vết mực góc này hôm nay sang góc kia." | Ném Mực trúng cùng một chỗ ba lần. Một vết không phai mà bò đi. |
| 14 | Hạt Bụi Biết Né | 微 wēi | "Sáng sớm có hạt bụi biết né tay." | Trước 8 giờ, viết 大 lên một hạt bụi trong vệt nắng. |
| 15 | Người Không Trốn | 炒 chǎo | "Đừng viết chữ ấy trong công ty." | Viết 炒 ở Công ty Mực. Cả tầng chui gầm bàn, trừ một con đội mũ bếp. |
| 16 | Trăng Có Bạn | 朋 péng | "Trăng có một mình, tội." | Đêm ở vực Trời, viết thêm một chữ 月 cạnh trăng. |
| 17 | Con Thứ Một Nghìn Lẻ Một | 底 dǐ | "Con cuối cùng chưa phải con cuối cùng." | Kéo sổ điểm danh tới cuối, rồi kéo tiếp. |
| 18 | Đứa Sống Trên Trần | 倒 dào | "Có đứa đang đợi sàn nhà lên tới nơi." | Cầm ngược điện thoại năm giây. Trên máy tính: để Mực dính trần tới khi nó chào ai đó. |
| 19 | Tiếng Ngáy Lạc Điệu | 声 shēng | "Đêm khuya có một tiếng ngáy sai thanh." | Ban đêm, bật tiếng, chạm đúng con ngáy lệch. |
| 20 | Kẻ Cầm Bút | 写 xiě | "Nét cuối không nằm ở đâu cả." | Tìm đủ 19 con thì nó tới, đưa bút cho bạn. Nét cuối là bạn viết. |

Không con nào đòi thức khuya, đòi học dồn, đòi mở app liên tục nhiều ngày, hay đòi tiền. Con nào cần nói, cần nghiêng máy, cần nghe đều có đường khác cho người không làm được.


## 12. Lễ, sự kiện và săn mực

### Tám kiểu săn

Mỗi dịp một kiểu khác nhau, để không thành "lại đi tìm con mực mới".

**Trốn** (nấp đâu đó trong app) · **Đuổi** (chạy từ trang này sang trang khác) · **Nhử** (viết món nó thích) · **Đố** (giải chữ) · **Gom** (nhặt đủ mảnh) · **Gọi** (đọc hoặc viết đúng tên) · **Chụp** (đúng khoảnh khắc) · **Dàn xếp** (đưa đúng những con cần gặp nhau tới một chỗ)

**Lỡ thì sao?** Mỗi lễ mở cửa vài ngày. Lỡ thì chờ **Toa Lịch Cũ**: mỗi tháng tàu móc thêm một toa, trong toa một ngày lễ đã qua diễn lại trọn một đêm. Không ai mất gì vì bận.

### Lịch mười hai tháng tới

Ngày âm lịch đã tính theo giờ Việt Nam.

| Ngày | Dịp | Nền và chuyện | Con mực của ngày · kiểu săn | Chữ |
|---|---|---|---|---|
| 31/12/2026 | Giao thừa dương | Đồng hồ khắp mười vực lệch nhau một phút, nổ pháo hoa mười lần | Đếm Ngược Nhầm · Đuổi | 新年 |
| 30/1/2027 | Ông Công ông Táo | Cá chép bay ngang mọi trang, chở người | Cá Chép Chở Khách · Gọi | 鱼 |
| 6/2 | **Tết Đinh Mùi** | Hoa đào, pháo hoa, bao lì xì có chữ bên trong. Cừu Đếm Người làm chủ năm: 羊 vừa là cừu vừa là dê | Dê Con Mở Hàng · Nhử | 春节 |
| 14/2 | Lễ Tình nhân | Trái tim bay, con nào cũng chối là của mình | Hai Nửa Tìm Nhau · Dàn xếp | 爱 |
| 20/2 | Rằm tháng Giêng | Đêm hội đố đèn, mỗi chiếc đèn một câu đố chữ | Đèn Giữ Câu Đố · Đố | 灯 |
| 8/3 | Quốc tế Phụ nữ | Dì Chợ bán hết hoa trong một phút, giữ lại một bông | Bông Hoa Cuối Cùng · Gom | 花 |
| 14/3 | Ngày số Pi | Mọi thứ tròn lại, kể cả cái bàn | Lăn Không Dừng · Đuổi | 圆 |
| 28/3 | Phục Sinh | Trứng giấu khắp app, có quả tự chạy | Quả Trứng Biết Chạy · Trốn | 蛋 |
| 1/4 | Cá tháng Tư | Ai cũng nói xạo, câu nào cũng đóng dấu 戏, trừ một con | Người Duy Nhất Nói Thật · Đố | 真 |
| 16/4 | **Giỗ Tổ Hùng Vương** | Cả làng yên lặng. Trống đồng xoay chậm, chim Lạc bay từ mặt trống ra. Gánh Hát diễn vở lớn nhất năm | Không săn. Đưa đàn chim Lạc về lại mặt trống | 祖 |
| 20/4 | Ngày tiếng Trung của Liên Hợp Quốc | Thương Hiệt mở tiệc. Mỗi con đội chữ của mình trên đầu | Không săn, cả làng đố nhau | 字 |
| 22/4 | Ngày Trái Đất | Mẹ Địa Cầu xin nghỉ phép một ngày, ai cũng phải làm thay | Không săn | 地球 |
| 30/4 và 1/5 | Lễ lớn | Cờ hoa. Ngày 1/5 Công ty Mực đóng cửa, Mực Tăng Ca được về trước khi trời tối | Không săn, không đùa về ngày 30/4 | 休 |
| 1/6 | Quốc tế Thiếu nhi | Cả làng bé lại bằng hạt đậu. Riêng Cu Út thành người lớn, đeo cà vạt | Bé Bự Nhất Nhà · Nhử | 小 |
| 9/6 | Tết Đoan Ngọ | Mận, vải, và cuộc truy lùng sâu bọ | Con Sâu Chạy Làng · Đuổi | 虫 |
| 20/7 | Ngày người lên Mặt Trăng (1969) | Vũ Trụ vắng hoe, ai cũng ra xem dấu chân | Dấu Chân Đầu Tiên · Chụp | 月 |
| 2/8 | Nhật thực toàn phần ở Bắc Phi và Trung Đông, dài hơn sáu phút | Mặt Trời và Chị Nguyệt gặp nhau lần đầu trong đời | Người Đeo Kính Đen · Chụp | 日 |
| 8/8 | Thất Tịch, trùng Ngày Quốc tế Mèo | Cầu Ô Thước xếp bằng mèo vì quạ đi vắng | Con Mèo Chót Cầu · Dàn xếp | 猫 |
| 16/8 | Vu Lan | Nhạc nhỏ lại. Mực hỏi: *"Hôm nay gọi về nhà chưa?"* | Không săn | 妈 |
| 2/9 | Quốc khánh | Cờ hoa, trống. Không trò đùa | Không săn | 国 |
| 5/9 | Khai giảng | Cả làng đeo cặp, có con ngồi nhầm lớp | Cặp To Hơn Người · Trốn | 学 |
| 15/9 | **Trung Thu** | Rước đèn qua mọi trang, trăng to gấp đôi | Thỏ Rước Đèn Đi Lạc · Trốn | 月饼 |
| 8 đến 12/10 | **Tuần lễ Mực** | Có thật: 8/10 là ngày bạch tuộc, [10/10 là ngày mực](https://laughingsquid.com/cephalopod-awareness-days-a-five-day-celebration-of-squid-octopi-and-other-cephalopods/), vì mực có mười tua. **Đây là quốc khánh của app.** Một nghìn con cùng ra đường | Đại Sứ Bạch Tuộc · Gom | 墨 |
| 31/10 | Halloween | Hai Cửa mở xuyên đêm, Ma Đầu phát kẹo | Con Ma Không Biết Doạ · Nhử | 鬼 |
| 20/11 | Nhà giáo Việt Nam | Cô Giáo Phấn nhận hoa từ những con mực từng ngồi cuối lớp | Học Trò Cũ Về Thăm · Gọi | 老师 |
| 22/12 | Đông chí | Người miền bắc Trung Quốc ăn sủi cảo. Sủi cảo ở đây biết bơi | Sủi Cảo Ngâm Mình · Đuổi | 饺子 |
| 25/12 | Noel, cũng là sinh nhật Niu-tơn (25/12/1642 theo lịch cũ) | Ông già Noel và Niu-tơn cùng nhận một cây thông treo táo | Người Tuyết Xin Khăn · Gom | 雪 |
| Ngày bạn cài app | Sinh nhật của làng | Cả làng nhớ, bạn thì không | Bánh Kem Có Chân · Trốn | 生日 |

Có 22 con mực ngày lễ. Khi thế giới có giải bóng đá lớn, thế vận hội hay sao chổi, chỉ cần thêm một dòng dữ liệu là có nền và chuyện riêng.

## 13. Nền sống cho phần học tiếng Trung

Hiện trang học là một nền giấy phẳng. Nó sẽ thành **tờ giấy đặt trong một thế giới đang sống**. Tờ giấy chứa chữ vẫn phẳng, sạch, đủ tương phản. Thế giới nằm ở phần quanh tờ giấy.

### Năm lớp, chồng từ xa tới gần

| Lớp | Đổi theo | Ví dụ |
|---|---|---|
| **1. Màu trời** | Giờ thật, 8 khung | Tinh mơ xanh xám, trưa trắng ngà, hoàng hôn cam đào, khuya chàm |
| **2. Thời tiết** | Trời của làng hôm đó | Mưa chạy dọc lề, tuyết đọng trên mép tờ giấy, gió thổi góc giấy lay |
| **3. Mùa và lễ** | Lịch ở mục 12 | Cành đào chìa ra từ góc, dây đèn, đèn ông sao |
| **4. Dải đất** | Bến hôm nay | Đất, cỏ, nhà cửa thấp ở đáy trang. Mực đứng trên đó |
| **5. Người qua lại** | Đạo diễn | Kiếm khách, xe hàng, đàn chim xếp hình chữ 人 |

### Dải đất: thay đổi lớn nhất về giao diện

Mực hiện ngồi lơ lửng ở góc. Cho nó **một mặt đất** thì mọi thứ khác tự có chỗ: người đi ngang có đường để đi, táo có chỗ để rơi, dư âm có chỗ để nằm lại.

```
Máy tính                                     Điện thoại
┌──────────────────────────────────┐        ┌──────────────┐
│ trời theo giờ     ☁      ✈       │        │ trời ☁       │
│      ┌────────────────────┐      │        │┌────────────┐│
│      │                    │      │        ││            ││
│ lề   │  tờ giấy: chữ,     │  lề  │        ││  tờ giấy   ││
│ mưa  │  chiết tự, mẹo     │  mưa │        ││            ││
│      │                    │      │        ││            ││
│      └────────────────────┘      │        │└────────────┘│
│▁▂▃ nhà ▁▁ cây ▁🍎▁ 🦑 ▁▁▁ quán ▂▁│ 96 px  │▁🌳▁🦑▁▁🍎▁▂▁│ 52 px
└──────────────────────────────────┘        │ thanh dưới   │
                                            └──────────────┘
```

### Luật cho nền

- Chữ đọc luôn nằm trên tờ giấy, tương phản tối thiểu 4,5 : 1 ở cả tám khung giờ.
- Khi bạn đang viết, đang nghe hoặc đang trả lời, nền tự lắng: trời ngừng trôi, người dừng ở mép.
- Ba mức như Đạo diễn: Yên, Vừa, Náo. Máy bật "giảm chuyển động" thì nền vẫn đổi màu theo giờ và lễ, nhưng đứng yên.
- Giao diện tối ban ngày là một ngày nhiều mây, không phải ban đêm. Đêm chỉ tới khi trời tối thật.

## 14. Con mực mang tên bạn

Lần đầu vào app, Mực hỏi tên. Bạn gõ *Minh*. Mực nghiêng đầu: *"Minh nào? 明 là sáng, 盟 là thề?"* Bạn chọn, viết theo từng nét, và con mực thứ 1001 mở mắt. **Nó là bạn.**

- Tên người Việt phần lớn là âm Hán Việt, nên chữ tìm được ngay trong từ điển đang có. Thử 110 tên phổ biến thì 98 tên có chữ: Anh 英, Đức 德, Hải 海, Hùng 雄, Thảo 草… Còn thiếu mươi tên như Tuấn, Quỳnh, Hằng, Trâm thì thêm tay.
- Chữ trùng âm có thể ra nghĩa ngớ ngẩn (Hùng cũng là 熊 con gấu), nên cần một bảng duyệt tay khoảng 300 tên: chữ nào đẹp để làm tên, nghĩa nào nên hiện trước.
- Con mực này đứng cùng Mực trên boong, mặc thử đồ, mọc dần theo thời gian, có mặt trong mọi ảnh chụp, và ở vở cuối cùng thì chính nó cầm bút.
- Tên lưu trên máy người dùng, không gửi đi đâu.
- **Rất dễ khoe:** *"Tên tôi là chữ này, con mực của tôi đây."* Một tấm ảnh như vậy là lời mời tốt hơn quảng cáo.

## 15. Giao diện cần đổi gì

| Màn | Nay | Sau |
|---|---|---|
| **Mở app** | Trang Hôm nay với con số và nút học | **Boong Tàu**: tàu đang cập bến hôm nay, một chuyện đang diễn ra, ba cửa lớn **Chơi · Đi · Học**. Ai chỉ muốn học thì đặt trang Học làm trang mở đầu |
| **Trang chữ, thẻ học** | Nền giấy phẳng, mực ở góc | Tờ giấy trong thế giới sống, có dải đất, có nút bút phép |
| **Xứ Mực** | Vùng đất riêng | Thành các "bến nhà" của con tàu. Thêm Ghép Mực và Bút Phép ngay trong cảnh |
| **Bản đồ** | Lưới mười tấm ảnh | Quả Cầu Mực xoay được: mười bến nhà ở gần, chín bến thời đại ở xa |
| **Sổ** | Danh sách nhân vật | Năm ngăn: Người (dấu son) · Ghép · Cuộn Phim · Cuống Vé · Tin Đồn |
| **Phiên học** | Mực ngồi trên thanh đầu | Giữ nguyên sự yên tĩnh. Chỉ giữa hai chặng mới có một cảnh ngắn |
| **Trang lỗi, mất mạng, tải** | Đã có thiết kế riêng | Mỗi trang là nhà của một con ẩn |

Boong Tàu:

```
┌───────────────────────────────────────────────┐
│ Bến hôm nay: Bến Khai Sáng, 1666        ☀ 9:12 │
│                                                │
│          🌳                 ~ ~                │
│        🍎                 [ TÀU ]              │
│      Niu-tơn ·"Lần 413"    🦑 bạn  🦑 Mực      │
│▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁▁│
│   ✏ CHƠI            🌏 ĐI             📖 HỌC   │
│ viết một phép    9 bến chưa ghé     8 chữ chờ  │
│                                                │
│ Mặc Báo: "TÁO RƠI LẦN 412, NIU-TƠN ĐÒI ĐỔI CÂY"│
└───────────────────────────────────────────────┘
```

Tiếng kêu trong cảnh hiện bằng chữ tượng thanh tiếng Trung, kiểu truyện tranh: 砰 pēng *bùm*, 啪 pā *bốp*, 扑通 pūtōng *tũm*, 哈哈 hā hā, 咕噜 gūlū *ùng ục*, 滴答 dīdā *tí tách*.

## 16. Làm hoạt hình bằng gì

Bạn hỏi về Motion, Blender và các cách làm video. Tôi chia làm hai việc khác nhau, vì công cụ tốt cho việc này lại dở cho việc kia.

**Việc 1: con mực sống trong app.** Nó phải phản ứng ngay khi ngón tay chạm vào, ở bất kỳ tư thế nào, đội bất kỳ món đồ nào. Video không làm được chuyện đó: quay sẵn thì không đổi được.

**Việc 2: phim ngắn.** Mở màn, giới thiệu bến mới, đăng TikTok. Xem chứ không chạm, nên video hợp.

| Công cụ | Hợp việc 1 | Hợp việc 2 | Nặng thêm | Nhận xét |
|---|---|---|---|---|
| **Bộ mực đang có** (hình vẽ vector + hoạt cảnh của trình duyệt) | Rất hợp | Được | 0 | Đang chạy 60 hình/giây kể cả khi giả lập máy chậm bốn lần. 1000 con dùng chung một thân nên thêm món đồ là có nhân vật mới |
| **[Motion](https://motion.dev/docs/react-reduce-bundle-size)** (thư viện cho React) | Hợp cho giao diện: thẻ, nút, chuyển trang | Không | bản nhỏ khoảng 3 KB, bản đủ khoảng 34 KB | Không giúp con mực diễn hay hơn; giúp viết chuyển động giao diện nhanh hơn |
| **[Rive](https://rive.app/docs/runtimes/runtime-sizes.md)** (vẽ khớp xương, có máy trạng thái) | Hợp | Được | bộ chạy từ 222 KB tới 648 KB đã nén | Phải vẽ lại toàn bộ 1000 con trong phần mềm của họ. Đáng nghĩ tới khi có hoạ sĩ chuyển động riêng |
| **[Remotion](https://www.remotion.dev/docs/license/faq)** (dựng video từ mã React) | Không | **Rất hợp** | 0 trong app | Dùng lại nguyên con mực, đồ vật và cảnh đang có để xuất video dọc. Miễn phí cho cá nhân và đội tới 3 người |
| **Blender** | Không | Hợp cho phim đặc biệt | video vài MB mỗi đoạn | Đẹp nhất khi làm 3D, mà 3D thì khác hẳn con mực hoạt hình bạn đã chọn. Bút vẽ 2D của nó cần máy có card đồ hoạ để xuất hình. Máy này chưa cài Blender lẫn ffmpeg |

**Đề xuất:** giữ bộ mực đang có cho mọi thứ trong app, bỏ công làm nó diễn giỏi hơn. Dùng Remotion cho phim ngắn. Blender để dành cho một đoạn mở màn, nếu bản thử thuyết phục được bạn.

**Muốn so bằng mắt thì thử cùng một cảnh:** *Niu-tơn, quả táo lần 412*, sáu giây, làm ba bản: bộ mực đang có, Remotion, Blender. Đặt cạnh nhau, chấm bốn điểm: buồn cười không, giống con Mực của mình không, nặng bao nhiêu, chạm vào có phản ứng không.

### Nâng tay nghề cho bộ mực đang có

Hay hơn không nằm ở công cụ mà ở cách diễn. Tám việc cần bổ sung, theo thứ tự đáng làm:

1. **Báo trước và dư đà.** Lấy đà trước khi nhảy, tua đến sau thân, dừng lại còn rung. Áp cho *mọi* động tác bằng một bộ công thức chung.
2. **Khựng một nhịp** trước khi phản ứng. Đây là chỗ buồn cười.
3. **Mắt dẫn đường.** Nhìn trước, đầu quay sau, thân theo cuối.
4. **Thân dẻo thật.** Kéo dãn, bẹp, xoắn theo hướng tay, thể tích giữ nguyên.
5. **Bảng phân cảnh có thời gian** cho nhiều diễn viên cùng lúc, thay cho từng cảnh tự hẹn giờ như nay.
6. **Máy quay nhỏ.** Cảnh lớn được phép đẩy gần, rung, lia.
7. **Khung truyện tranh.** Vạch tốc độ, chữ tượng thanh, khung đen hai đầu cho cảnh kiếm hiệp.
8. **Tiếng động đi cùng hình.** Mỗi con một giọng *ục* riêng, đã có nền từ bản trước.

## 17. Khuôn dữ liệu chuẩn

Mọi thứ thêm vào thế giới là **dữ liệu**, không phải mã mới. Người viết nội dung chỉ điền khuôn, máy soát lỗi.

```ts
// Một chuyện
{ id: 'tao-412', co: 'canh', o: ['trang-hoc', 'khai-sang'], ai: ['niuton', 'mucgoc'],
  chu: '苹果', dau: 'truyen',                // that | truyen | bia
  moi: 'bong-tao-tren-dat',                 // báo trước nửa giây
  canh: [ /* ai, làm gì, từ giây nào tới giây nào */ ],
  chot: 'Lần {taoRoi}. Ghi vào sổ.',
  duam: { vat: 'tao', toi: 'het-ngay', don: 'Sáng nay ông Niu-tơn lại bị nữa.' },
  that: 'Sử chép ông thấy táo rơi trong vườn. Trúng đầu là người đời thêm vào.' }

// Một mẩu tip: phần ruột không có xưng hô, để nhóm giọng nào cũng khoác được
{ chu: '休', loai: 'manh', ruot: '休 là người 亻 tựa vào cây 木', nguon: 'du-lieu' }

// Một phép
{ chu: '大', lam: 'phinh', dai: 8, voi: { 飞: 'khinh-khi-cau', 笑: 'cuoi-rung-dat' } }

// Một ngày lễ
{ id: 'ram-gieng', ngay: 'am 1/15', truoc: 2, sau: 1, nen: 'den-long', muc: 'den-giu-cau-do', san: 'do', chu: '灯' }

// Một con ẩn: lời giải nằm riêng, không lẫn vào gói tải đầu
{ id: 'an-05', net: 5, chu: '点', don: ['…', '…', '…'], khi: { viet: '太', dungTruocNet: 4, giay: 5 } }
```

**Máy soát tự động, không qua thì không nhận:** chữ và phiên âm khớp từ điển · câu không quá 60 ký tự · không trùng câu cũ · tip không chứa xưng hô · chuyện có đủ năm nhịp, có dấu thật, tương truyền hay bịa · vai trang nghiêm không nằm trong cảnh té ngã · bóng đen không trùng.

## 18. Ranh giới và rủi ro

| Rủi ro | Cách giữ |
|---|---|
| **Vui quá quên học** | Trò lõi nào cũng phải dùng chữ. Theo dõi số chữ thuộc mỗi tuần; giảm thì dừng thêm trò, sửa cầu nối |
| **Ồn, làm phiền người học nghiêm túc** | Ba mức Yên, Vừa, Náo. Trong phiên học luôn yên |
| **Dạy sai** | Mọi điều nói về chữ lấy từ dữ liệu hoặc có người duyệt. Chuyện lịch sử có dấu 实, 传, 戏 và ghi nguồn |
| **Xúc phạm danh nhân** | Gánh Hát, vai trang nghiêm, không săn vào ngày Giỗ Tổ, 30/4, 2/9. Một người rành sử đọc duyệt trước khi ra mắt |
| **Chuyện chủ quyền** | Quả cầu là đảo tưởng tượng. Không dùng bản đồ có sẵn |
| **Tên người còn bảo hộ** | Chỉ dùng nhân vật mất trước năm 1950. Không dùng Anh-xtanh, Sác-lô, Picasso, cũng không dùng nhân vật truyện tranh, phim ảnh của người khác |
| **Tôn giáo** | Không đưa giáo chủ các tôn giáo ra làm trò. Khổng Tử, ông Táo, Long Vương chỉ đùa hiền, không hạ nhục |
| **Tâm lý trẻ nhỏ** | Không máu, không chết chóc, không rượu (bầu của Lý Bạch là trà), không cờ bạc, không bốc thăm |
| **Thành "game" trước pháp luật** | Từ 25/12/2024, [Nghị định 147/2024](https://luatvietnam.vn/linh-vuc-khac/kinh-doanh-tro-choi-dien-tu-tren-mang-883-100134-article.html) quản lý trò chơi điện tử trên mạng, kể cả loại không có tương tác giữa người chơi. App học có yếu tố trò chơi thuộc diện nào thì tôi **chưa tìm được câu trả lời chắc chắn**. Nên hỏi luật sư trước khi gọi sản phẩm là "game" trên cửa hàng ứng dụng |
| **Khối lượng quá lớn** | Làm theo đợt, đợt nào cũng ra dùng được. Nếu phải cắt, cắt từ dưới lên: ngày lễ, con ẩn, hành khách, nền sống, chuyện bất ngờ. Giữ tới cùng Bút Phép và Ghép Mực |

**Những thứ cố ý không làm:** chuỗi ngày, năng lượng phải chờ, vòng quay, hộp quà ngẫu nhiên, bảng xếp hạng, thông báo trách móc, tiền ảo.

## 19. Đo xem có vui thật không

| Câu hỏi | Đo bằng | Mốc đầu để so |
|---|---|---|
| Có quay lại không? | Tỉ lệ mở app lại sau 1, 7, 30 ngày | Đo bản hiện tại trước khi đổi |
| Có nghịch không? | Số lần chạm, viết phép, ghép mỗi buổi | từ 10 lần |
| Vui rồi có học không? | Buổi nào bắt đầu bằng chơi mà vẫn có ít nhất một chữ được nhận | từ 30% |
| Có thấy cái mới không? | Số ngày mở app mà không gặp chuyện nào mới | dưới 5% |
| Có phiền không? | Tỉ lệ chuyển sang mức Yên, số lần đuổi đoàn đi | dưới 15% |
| Có học tốt hơn không? | Tỉ lệ nhớ sau 7 ngày của chữ "quen mặt" so với chữ học thẳng | phải cao hơn |

Các mốc là tôi đặt để có cái mà so, chưa phải số liệu thật. Con số nói được nhiều nhất vẫn là: ngồi cạnh năm người, đưa điện thoại, không nói gì, xem họ cười lúc nào.

## 20. Lộ trình

Mỗi đợt xong là dùng được, bạn xem rồi mới sang đợt sau.

| Đợt | Làm gì | Xong khi |
|---|---|---|
| **0. Thử mùi vị** | Ba mẫu nhỏ: Bút Phép với 10 chữ · Ghép Mực với 30 cặp · Niu-tơn trúng táo trên dải đất ở trang học. Kèm bản so sánh ba công cụ hoạt hình | Bạn chơi năm phút và muốn chơi tiếp |
| **1. Con mực dẻo** | Mục 6: xoa, vuốt, cù, véo, vẽ lên người, mười trạng thái, chơi lúc ngủ. Bộ diễn xuất mới (mục 16) | 50 phản ứng, chạm được bằng ngón tay trên điện thoại thật |
| **2. Chữ là đồ chơi** | Bút Phép 60 chữ, Ghép Mực đủ bộ, Sổ Ghép, quen mặt | Không cần học trước vẫn chơi được 15 phút |
| **3. Thế giới bên trang học** | Nền sống, dải đất, Đạo diễn, 60 chuyện đầu | Mười lần mở app không lần nào giống nhau |
| **4. Thoại** | 20 nhóm giọng, máy ghép tip, xưng hô, hàng xóm lên 8 câu | Che tên, đoán đúng nhóm 8 trên 10 câu |
| **5. Con tàu** | Boong Tàu, Quả Cầu, 12 hành khách đầu, ba cảnh thả chữ vào lịch sử, Gánh Hát với 5 vở, Mặc Báo, con mực mang tên bạn | Tám lý do quay lại đều chạy |
| **6. Bí mật và ngày hội** | 20 con ẩn, tin đồn, ngày lễ, Toa Lịch Cũ | Kịp một dịp lễ thật |
| **7 trở đi** | Hành khách mới mỗi tuần, chuyện mới mỗi tuần, phim ngắn | Nhịp đều, không cần sửa mã |

Dịp đáng nhắm để ra mắt: **Tết, 6/2/2027**. Dịp lớn tiếp theo là **Tuần lễ Mực, 8 đến 12/10/2027**.

## 21. Chờ bạn chốt

| # | Câu hỏi | Tôi nghiêng về |
|---|---|---|
| 1 | Tên app là **Mực Tàu** chứ? | Có. "Mực tàu" là từ đúng trong từ điển, dễ nhớ, ba lớp nghĩa. Vì chữ "Tàu" đứng riêng có người thấy suồng sã, nên hỏi thử mươi người, và kiểm tra nhãn hiệu trước khi in ra đâu |
| 2 | Mở app ra là **Boong Tàu** hay trang học? | Boong Tàu, cho đổi trong cài đặt |
| 3 | Giọng **tao mày**? | Có, nhưng để người dùng tự bật |
| 4 | Vua Hùng và anh hùng nước Nam đi qua **Gánh Hát**? | Có. Đây là chỗ tôi mong bạn đồng ý nhất |
| 5 | Có làm bản so sánh Blender không? | Làm một cảnh sáu giây rồi quyết, không cam kết trước |
| 6 | Bắt đầu từ **đợt 0**? | Có. Ba mẫu nhỏ trả lời được câu "có vui không" trước khi bỏ công cho bảy đợt |

---

## Phụ lục A. 158 chuyện bất ngờ

**Dấu:** *thật* = có trong sử liệu · *truyền* = giai thoại, truyền thuyết · *bịa* = cho vui. Dấu chỉ nói về cái cốt; phần té ngã thêm vào thì lúc nào cũng là bịa. **Hiếm:** ● hay gặp · ◐ hiếm · ○ rất hiếm.

### A. Khách bay ngang trang học (28)

| # | Chuyện | Diễn ra | Chữ | Dấu |
|---|---|---|---|---|
| A1 | Song kiếm nhầm người | Hai kiếm khách lao vào từ hai mép, kiếm chạm nhau, 砰, tia lửa. Nhìn kỹ mặt nhau. Cả hai cúi chào, bay tiếp, mỗi người cầm nhầm kiếm của người kia. | 剑 | bịa ● |
| A2 | Trả ta cây bút | A chạy, B đuổi: *"Trả ta cây bút!"* Mười giây sau bay ngược lại, lần này A đuổi B. Lần ba, cây bút đuổi cả hai. | 追 | bịa ● |
| A3 | Phi hành gia đứt dây | Trôi ngang thật chậm, vẫy tay. Sợi dây sau lưng dài mãi, cuối dây kéo theo cái ghế sofa, trên ghế có người đang xem phim. | 太空 | bịa ● |
| A4 | Shipper nhầm thế kỷ | Dừng giữa trang, lau mồ hôi: *"Cho em hỏi nhà ông Khổng Tử số mấy?"* | 快递 | bịa ● |
| A5 | Bóng bay mất chủ | Quả bóng bay qua. Ba giây sau Cu Út đu dây bay theo. Ba giây nữa Bà Nội cầm dép bay theo Cu Út. | 飞 | bịa ● |
| A6 | Đàn bay hình chữ 人 | Đàn mực bay xếp hình chữ 人 như đàn nhạn trong sách tập đọc Trung Quốc. Một con lạc hàng, chữ 人 thành chữ 个. Bị cả đàn mắng. | 人 | bịa ● |
| A7 | Vây cá mập | Vây nhọn lướt ở đáy trang, nhạc rợn người. Trồi lên: Bé Muội đội cái vây bằng giấy, hỏi *"Sợ chưa?"* | 怕 | bịa ● |
| A8 | Bắt nhầm cái ghế | Đĩa bay chiếu chùm sáng vào Mực ở góc, hút mất cái ghế. Mực lơ lửng hai giây rồi rơi. Cái ghế được trả lại kèm tờ giấy: *"Không đúng mẫu."* | 坐 | bịa ◐ |
| A9 | Đua với tia sáng | Hai vệt xẹt ngang nhanh tới mức không thấy ai. Mười giây sau một con rùa đi qua, đeo huy chương vàng. | 快 | bịa ● |
| A10 | Dép của Mẹ | Một chiếc dép bay ngang, lượn một vòng, quay về. Xa xa có tiếng: *"Biết rồi mà mẹ!"* | 妈妈 | bịa ● |
| A11 | Máy bay giấy | Đáp xuống góc trang. Mở ra: một chữ bạn học tháng trước, viết nguệch ngoạc, kèm câu *"Còn nhớ tui không?"* | 信 | bịa ● |
| A12 | Mưa bánh bao | Một đám mây dừng lại, đổ xuống đúng mười cái bánh bao. Mực ôm bát chạy vòng vòng, hứng được chín. Cái thứ mười rơi trúng đầu. | 包子 | bịa ◐ |
| A13 | Kéo co qua trang | Hai đội ở hai mép, sợi dây vắt ngang. Bạn chạm bên nào bên ấy khoẻ lên. Đội thua trượt dài qua trang như lau nhà. | 拉 | bịa ◐ |
| A14 | Ai đó vén màn | Một cái tua thò vào, vén mép trang lên như rèm. Một con mắt nhìn vào. *"À, có người."* Rèm khép lại. | 看 | bịa ● |
| A15 | Biểu ngữ viết sai | Máy bay kéo tấm vải in chữ của ngày, thiếu một nét. Máy bay thứ hai rượt theo, kéo cái nét còn thiếu. | 错 | bịa ◐ |
| A16 | Trả bóng | Quả bóng lăn tới chân Mực. Mực sút lại. Từ ngoài trang có tiếng cả sân gào: 好球! | 球 | bịa ● |
| A17 | Toa trống | Tàu hoả chạy ở dải đất. Mỗi cửa sổ một người nổi tiếng. Toa cuối bỏ trống, trên ghế có tên bạn. | 火车 | bịa ◐ |
| A18 | Rồng qua mãi chưa hết | Đầu rồng múa đi qua. Thân rồng đi qua. Bạn học ba chữ, thân vẫn đang đi qua. Cái đuôi do Cu Út cầm, thở không ra hơi. | 龙 | bịa ◐ |
| A19 | Ông tìm kính | Ông Nội đi ngang, cúi tìm từng góc: *"Kính ông đâu rồi cháu?"* Cặp kính ở trên trán. | 眼镜 | bịa ● |
| A20 | Cái bóng khổng lồ | Trang tối dần vì một cái bóng rất lớn đi qua. Chỉ thấy một con mắt to bằng cả trang, chớp một cái, xin lỗi, rồi đi. | 大 | bịa ○ |
| A21 | Diễn giả quá | Đạo diễn vác máy quay chạy vào, hô 开始! Mực vội chỉnh tư thế, cười. *"Cắt! Giả quá. Làm lại lúc chưa biết đang quay."* | 开始 | bịa ◐ |
| A22 | Đại bác ngày vui | Tàu cướp biển trôi qua, chĩa đại bác vào bạn. 砰! Bay ra toàn giấy màu và một bản hoá đơn. | 船 | bịa ◐ |
| A23 | Xe kem đi qua | Tiếng chuông leng keng. Nói hoặc viết 冰 thì được một que kem. Mực ăn hộ một nửa rồi mới đưa. | 冰 | bịa ● |
| A24 | Đám cưới đi ngang | Cả đoàn đỏ rực, trống kèn. Chú rể quên cô dâu, chạy ngược lại. Mực được ném cho một viên kẹo. | 糖 | bịa ◐ |
| A25 | Hai người khiêng tấm kính | Hai con mực khiêng một tấm kính lớn, đi thật cẩn thận. Kiếm khách ở A1 bay tới. Không vỡ. Kiếm khách dính trên kính, được khiêng đi luôn. | 小心 | bịa ◐ |
| A26 | Lớp học dã ngoại | Cô Giáo Phấn dẫn hai mươi con mực con đi hàng một qua trang, chỉ vào bạn: *"Đây là một người đang học bài. Các em khẽ thôi."* | 学生 | bịa ◐ |
| A27 | Cái ghế còn ấm | Mực đi vắng. Một con mèo tới ngồi vào ghế, làm đúng dáng Mực. Mực về, đứng nhìn. Mèo cũng nhìn. | 猫 | bịa ◐ |
| A28 | Chuyển nhà | Cả một ngôi nhà đi qua trên lưng tám con mực. Trong nhà Bà Nội vẫn đang nấu cơm, mùi khói bay ra cửa sổ. | 搬家 | bịa ○ |

### B. Phòng thí nghiệm (24)

| # | Chuyện | Diễn ra | Chữ | Dấu |
|---|---|---|---|---|
| B1 | Quả táo lần thứ 412 | Niu-tơn ngồi dưới gốc cây, táo rơi trúng đầu, mở sổ ghi *"lần 412"*. Ông nhích ghế sang phải. Quả thứ 413 nhích theo. | 苹果 | truyền ● |
| B2 | Niu-tơn nghịch điện | Chà ống thuỷ tinh thật mạnh, giấy vụn trên bàn nhảy múa. Tóc giả dựng đứng, cả đống giấy bám kín mặt. Hắt hơi một cái thành tuyết. | 电 | thật ● |
| B3 | Thả diều trong giông | Phran-klin nhờ Mực giữ dây hộ một chút. Sét đánh. Mực sáng như đèn lồng, lộ ra đúng một cái mai và bữa sáng. | 雷 | truyền ◐ |
| B4 | Chỉ có một ổ cắm | Ê-đi-xơn và Tét-la cùng giơ phích cắm tới một cái ổ. Cả hai nhường nhau, rồi cùng cắm. Cả vùng tối om. Chú Bảo Vệ rọi đèn pin: *"Ai?"* | 灯 | bịa ● |
| B5 | Có rồi! | Ác-si-mét vọt khỏi bồn tắm, reo 有了! chạy ngang trang với chiếc khăn bé tí. Bà Nội chạy theo với chiếc khăn to. | 水 | truyền ● |
| B6 | Cho ta một điểm tựa | Ác-si-mét đặt đòn bẩy dưới mép trang, hì hục đè. Cả trang nghiêng thật. Ông hoảng, vội thả xuống cho ngay ngắn. | 力 | truyền ◐ |
| B7 | Hai quả cùng lúc | Ga-li-lê thả một quả nặng, một quả nhẹ từ tháp nghiêng. Rơi xuống cùng lúc thật. Rơi trúng cùng một ông Quản Lý. | 重 | truyền ● |
| B8 | Đổi chỗ Mặt Trời | Cô-péc-ních nhấc Mặt Trời đặt vào giữa, đẩy Mẹ Địa Cầu ra ngoài. Mẹ Địa Cầu: *"Ơ, thế ai trông tụi nhỏ?"* | 太阳 | thật ◐ |
| B9 | Hàng tiến hoá | Đác-uyn xếp hàng: mực bé, mực lớn, mực đứng thẳng, mực cúi gập nhìn điện thoại. Con cuối trông y như con đầu. Ông gạch sổ. | 变化 | bịa ● |
| B10 | Hai người một xô | Đác-uyn đi vòng quanh thế giới năm năm mà say sóng suốt. Thuyền Trưởng Say Sóng nhích sang, chia cho nửa cái xô. | 船 | thật ◐ |
| B11 | Đèn không cần điện | Mất điện, cả làng mò mẫm. Bà Ki-ri vẫn đọc sách nhờ mấy ống nghiệm tự phát sáng trên bàn. Nhãn ống ghi: *"Đẹp. Đừng bắt chước."* | 光 | thật ◐ |
| B12 | Ô để trống | Men-đê-lê-ép xếp cả làng vào bảng. Còn một ô trống, ai chui vào ông cũng lôi ra: *"Chỗ này để dành cho người chưa tới."* | 空 | thật ◐ |
| B13 | Lời nhắn soi gương | Đa Vanh-xi dán lên trang một mẩu giấy viết ngược. Lật gương mới đọc được: *"Ai đọc được dòng này là tò mò quá rồi đấy."* | 镜子 | thật ◐ |
| B14 | Đôi cánh gỗ | Đa Vanh-xi vỗ cánh thật lực, lên được đúng ba gang tay. Một đàn chim đậu xuống, bàn bạc, rồi góp ý. | 飞 | truyền ● |
| B15 | Mười hai giây | Hai anh em nhà Rai tung đồng xu xem ai bay trước. Bay được mười hai giây. Cãi nhau về mười hai giây ấy tới tối. | 飞机 | thật ● |
| B16 | Chụp phim | Rơn-ghen chụp Mực: một cái mai. Chụp Sếp Tổng: một cái mai và cái bánh giấu trong túi. | 骨 | bịa ● |
| B17 | Rồng nhả bi | Máy báo động đất của Trương Hành có rồng ngậm bi, dưới có cóc há miệng. *Coong!* Cả làng chui gầm bàn. Hoá ra Bà Nội giã giò. | 动 | thật ◐ |
| B18 | Bài tập của Hoa Đà | Hổ, hươu, gấu, vượn, chim. Mực tập đủ năm con, hỏi: *"Có bài cho mực không ạ?"* Hoa Đà nghĩ rất lâu, nằm bẹp xuống. | 药 | thật ◐ |
| B19 | Cuộc gọi đầu tiên | Ông Beo cầm cái ống nói đầu tiên trong lịch sử: *"Lại đây, tôi cần anh!"* Đồng Nghiệp Trà Đá tới, cầm theo hai cốc. | 电话 | thật ● |
| B20 | Ba hành khách đầu tiên | Năm 1783, khinh khí cầu chở một con cừu, một con vịt, một con gà. Cừu ngồi đếm mái nhà rồi ngủ mất. | 羊 | thật ◐ |
| B21 | Nhìn sao quên đường | Ta-lét vừa đi vừa ngắm sao, rơi tõm xuống giếng ở Nhà. Từ dưới giếng vọng lên: *"Ở đây nhìn rõ hơn!"* | 星星 | truyền ● |
| B22 | Ấm nước biết chạy | Oát đậy nắp ấm, nắp nhảy lách cách. Ông gắn bánh xe vào. Cái ấm chạy mất, vừa chạy vừa huýt sáo. | 开水 | truyền ● |
| B23 | Lệnh viết trước | A-đa đưa dải giấy đục lỗ cho Người Máy. Người Máy đọc một trăm năm sau mới hiểu, chớp mắt: *"Mẹ?"* | 机器人 | bịa ○ |
| B24 | Thương lượng với tiếng nổ | Đan Sư Nổ Lò và ông Nô-ben so xem ai nổ to hơn. Cả làng bịt tai. *Xẹt.* Cả hai cùng xịt, bắt tay nhau. | 火 | bịa ◐ |

### C. Vua chúa và danh tướng bốn phương (18)

| # | Chuyện | Diễn ra | Chữ | Dấu |
|---|---|---|---|---|
| C1 | Trận thua đàn thỏ | Na-pô-lê-ông mở hội săn thỏ. Đàn thỏ không chạy trốn mà chạy tới. Ông lùi, lên xe, đóng cửa. Trong xe có ba con thỏ. | 兔子 | truyền ● |
| C2 | Đo chiều cao | Na-pô-lê-ông đứng vào thước, kê thêm gối, thêm ghế, thêm một người lính. Bảng chú thích: *"Thật ra ông cao cỡ trung bình thời ấy."* | 高 | thật ◐ |
| C3 | Trong áo có gì | Na-pô-lê-ông thò tay vào áo. Lôi ra: bản đồ, đùi gà, đồng hồ, một con thỏ. Ông nhét con thỏ vào lại, giả vờ không thấy. | 手 | bịa ● |
| C4 | Xúc xắc đã gieo | Xê-da đứng bên sông, trịnh trọng gieo xúc xắc. Ra mặt một. *"Gieo lại."* | 河 | truyền ● |
| C5 | Chuộc rẻ quá | Cướp biển bắt được Xê-da, đòi hai mươi túi bạc. Xê-da nổi giận vì bị coi thường, bắt chúng đòi năm mươi. | 钱 | truyền ● |
| C6 | Đội mai rùa | Tám con ghép khiên kín như mai rùa, tiến từng bước oai nghiêm. Con cuối hắt hơi. Domino. | 队 | thật ● |
| C7 | Trận đấu thế kỷ | Hai giác đấu gầm lên, giơ khiên, lao vào nhau, ngồi xuống, lật khiên ra: bàn cờ. | 下棋 | bịa ◐ |
| C8 | Giao thảm nhầm phòng | Shipper khiêng cuộn thảm vào phòng họp Công ty Mực. Thảm lăn ra, Cleopatra đứng dậy, nhìn biểu đồ: *"Quý này kém."* | 会议 | bịa ● |
| C9 | Viên đá cuối cùng | Đội thợ đẩy mãi lên tới đỉnh, thiếu đúng một viên. Cả đội quay sang nhìn cái ghế của Mực. | 金 | bịa ◐ |
| C10 | Thành trống | Khổng Minh gảy đàn trên cổng thành mở toang. Quân Tu La sợ có mưu, rút sạch. Dưới gầm bàn là cái loa kéo và Mực đang run. | 空 | truyền ● |
| C11 | Mượn được nhầm gió | Khổng Minh phất quạt mượn gió đông. Gió tới thật, ngược chiều. Mọi cái mũ trong làng đổi chủ. | 风 | truyền ● |
| C12 | Ba người cùng đi | *"Ba người đi cùng, ắt có người là thầy ta."* Khổng Tử đi với Mực và Tu La Lạc Lối. Mười phút sau cả ba lạc. | 三 | thật ◐ |
| C13 | Một kiểu thôi! | Bảy con mực viết chữ 马 theo bảy kiểu của bảy nước. Tần Thuỷ Hoàng xem xong, bẻ bút sáu con: *"Từ nay một kiểu."* | 字 | thật ◐ |
| C14 | Chữ tự chế | Võ Tắc Thiên đặt chữ mới cho tên mình: 明 sáng ở trên, 空 không ở dưới, thành 曌. Thương Hiệt xem, gãi cả bốn con mắt. | 明 | thật ◐ |
| C15 | Thanh kiếm trong đá | Cả làng xếp hàng rút, không ai rút nổi. Dì Chợ đi ngang, rút nhẹ, đem về thái thịt. | 石头 | bịa ● |
| C16 | Quả trứng của Cô-lôm | Không ai dựng đứng được quả trứng. Cô-lôm đập bẹp một đầu, đứng. Bà Nội: *"Phí của."* Rồi luộc. | 鸡蛋 | truyền ● |
| C17 | Tới Ấn Độ rồi! | Cô-lôm nhảy lên bờ cắm cờ tuyên bố. Cả làng nhìn bản đồ, nhìn ông, rồi thôi không nói nữa. | 到 | thật ● |
| C18 | Vai-kinh phá cửa | *Rầm!* Cánh cửa bay mất. Người dân biển bắc bước vào, chùi chân, hỏi nhỏ: *"Ở đây có vá áo không ạ?"* | 门 | bịa ● |

### D. Nghệ sĩ (14)

| # | Chuyện | Diễn ra | Chữ | Dấu |
|---|---|---|---|---|
| D1 | Tranh đổi mặt | Mô-na Li-da ngồi nghiêm trong khung. Bạn cuộn trang, bà lè lưỡi. Bạn nhìn lại, bà ngồi nghiêm. | 笑 | bịa ● |
| D2 | Sơn nhỏ từ trần | Mi-ken-lăng treo mình trên đỉnh trang vẽ trần nhà. Một giọt sơn rơi trúng mũi Mực. Rồi giọt nữa. Mực thành một bức tranh. | 画 | thật ● |
| D3 | Nói đi! | Mi-ken-lăng gõ búa vào bức tượng: *"Nói đi!"* Bức tượng: *"Nói gì bây giờ?"* | 说 | truyền ◐ |
| D4 | Hạt thứ sáu mươi mốt | Bét-tô-ven đếm cà phê từng hạt, đủ sáu mươi. Mực đếm hộ, lỡ bỏ thêm một. Ông đổ ra, đếm lại từ đầu. | 咖啡 | truyền ◐ |
| D5 | Bốn phím bốn thanh | Mô-da nhí gõ bốn phím: mā, má, mǎ, mà. Mẹ, gai, ngựa, mắng. Phím thứ tư thì Mẹ xuất hiện thật. | 妈 | bịa ● |
| D6 | Êm, êm, ĐÙNG | Hai-đơn cho dàn nhạc chơi thật êm. Khán giả gục dần. ĐÙNG! Mực ở góc bật lên dính trần. | 醒 | thật ● |
| D7 | Có, hay là không | Sếch-xpia cầm cái bánh bao, đăm chiêu: *"Ăn, hay không ăn."* Mèo ăn hộ. | 是 | bịa ● |
| D8 | Kết khác đi | Cô bé bán diêm ngồi ngoài tuyết. An-đéc-xen định cắt đoạn kết thì Dì Chợ mua hết cả giỏ, kéo cô vào ăn cơm. Ông lặng lẽ cất kéo. | 火 | bịa ○ |
| D9 | Đêm xoáy | Van Gốc đưa cọ lên trời, mây và sao xoáy theo nét. Trong mười giây, cả trang thành tranh sơn dầu. | 星星 | bịa ◐ |
| D10 | Đổi chữ lấy ngỗng | Vương Hi Chi viết cả một quyển để đổi lấy đàn ngỗng. Đàn ngỗng giẫm lên giấy, để lại dấu chân đẹp hơn. | 写 | truyền ◐ |
| D11 | Rửa bút đen ao | Ông rửa bút xuống ao, nước đen dần. Từ dưới ao, một con mực con ló lên: *"Ai gọi con?"* | 洗 | truyền ◐ |
| D12 | Vớt trăng | Lý Bạch với tay xuống nước vớt trăng. Trên đầu, Chị Nguyệt nói vọng xuống: *"Tôi ở trên này cơ mà."* | 月亮 | truyền ● |
| D13 | Mài sắt | Bà cụ ngồi mài cây sắt to. *"Bà mài làm gì?"* *"Làm kim."* Lý Bạch đi học lại ngay. Mực ngồi xuống mài phụ, mài nhầm cái thìa. | 针 | truyền ◐ |
| D14 | Đang tới đoạn hay | Hô-me gảy đàn: *"Và khi cánh cửa mở ra, người đứng đó là…"* Gục xuống ngáy. Phần sau: ngày mai. | 讲 | bịa ◐ |

### E. Gánh Hát Mực: hai mươi vở nước Nam (20)

Cột "Trên sân khấu" diễn nghiêm. Chuyện vui nằm ở cột "Sau cánh gà".

| # | Vở | Trên sân khấu | Sau cánh gà | Chữ | Dấu |
|---|---|---|---|---|---|
| E1 | Trăm trứng | Bọc trăm trứng nở trăm con. *Đồng bào*, 同胞, nghĩa là cùng một bọc. | Đếm mãi ra một trăm lẻ một. Quả thừa là Cu Út ngủ quên trong vỏ. | 同胞 | truyền ◐ |
| E2 | Vua Hùng dựng nước | Trống đồng xoay, sao giữa mặt trống sáng dần, đàn chim Lạc bay ra khắp trang. Không ai nói câu nào. | Bé Cầm Cờ khóc vì xúc động, làm ướt cờ. | 鼓 | truyền ○ |
| E3 | Bánh chưng bánh giầy | Lang Liêu dâng bánh vuông, bánh tròn, trời và đất. | Thợ gói nhanh tay quá, gói luôn Người Nhắc Tuồng. | 米 | truyền ◐ |
| E4 | Sơn Tinh, Thuỷ Tinh | Nước dâng bao nhiêu, núi cao bấy nhiêu. | Người bơm nước và người kê núi thi nhau thật, sân khấu ngập tới hàng ghế đầu. | 山 | truyền ◐ |
| E5 | Thánh Gióng | Cậu bé vươn vai thành người khổng lồ, ngựa sắt phun lửa, bay về trời. | Dây kéo ngựa kẹt, bốn Chân Voi nhảy lên đẩy hộ. | 马 | truyền ◐ |
| E6 | Quả dưa của An Tiêm | Khắc chữ lên dưa, thả xuống biển. | Ba ngày sau quả dưa trôi tới vực Biển thật, có người ký nhận. | 西瓜 | truyền ◐ |
| E7 | Nỏ thần | Một phát ra trăm mũi tên. | Rùa Vàng ngồi cánh gà đợi, xem đồng hồ: *"Trả đúng hẹn giùm."* | 箭 | truyền ◐ |
| E8 | Hai Bà Trưng ra trận | Voi trận, trống trận, cờ khởi nghĩa. | Chân trước voi đi bên trái, chân sau đi bên phải. Đầu voi xin lỗi cả hai. | 象 | thật ◐ |
| E9 | Cọc trên sông Bạch Đằng | Nước rút, bãi cọc hiện ra. | Thợ Nước nhìn đồng hồ thuỷ triều, mồ hôi chảy: nước rút đúng từng giây. | 江 | thật ◐ |
| E10 | Rồng bay lên | Năm 1010 dời đô, rồng bay lên từ mặt sông. | Long Vương xin nhận vai, chỉ dặn đừng ai cầm hạt tiêu lại gần. | 龙 | truyền ◐ |
| E11 | Hịch tướng sĩ | Trần Hưng Đạo đứng trước ba quân. Trống dừng. Chỉ còn tiếng cờ bay. | Kép Chính học thuộc bài này ba năm. Hôm nay không quên một chữ. | 将军 | thật ○ |
| E12 | Bóp nát quả cam | Trần Quốc Toản nắm chặt quả cam vua ban. | Mười bốn quả dự phòng, tới giờ diễn còn đúng một. Ai cũng thơm mùi cam. | 手 | thật ◐ |
| E13 | Người lặn sông | Yết Kiêu lặn dưới sông đục thuyền giặc. | Mực đóng vai này khỏi tập. *"Lần đầu tiên con đúng sở trường."* | 船 | truyền ◐ |
| E14 | Con sẻ trên cành trúc | Mạc Đĩnh Chi đi sứ, xé bức tranh sẻ đậu cành trúc rồi giải thích khiến cả triều phục. | Thợ Phông vẽ đẹp quá, bị xé mỗi đêm một bức, khóc. | 竹 | truyền ◐ |
| E15 | Cân con voi | Lương Thế Vinh dắt voi xuống thuyền, đánh dấu mực nước, rồi thay voi bằng đá. | Bốn Chân Voi nín thở, hỏi khẽ: *"Có ai tính thêm bữa trưa không?"* | 重 | truyền ◐ |
| E16 | Mười con giun | Thi vẽ nhanh, Trạng Quỳnh nhúng mười đầu ngón tay, ấn một phát: mười con giun. | Mực có đúng mười tua. Đây là vai nó chờ cả đời. | 画 | truyền ● |
| E17 | Lá có chữ | Nguyễn Trãi viết chữ bằng mỡ lên lá, kiến ăn thành nét. | Đàn kiến đình công, đòi thêm mỡ. | 叶 | truyền ◐ |
| E18 | Chữ xấu và bà cụ | Cao Bá Quát hối hận vì chữ xấu làm lỡ việc bà cụ hàng xóm, đêm đêm thắp đèn luyện viết. | Bác Sĩ Ngòi ngồi hàng ghế cuối, lặng lẽ cất cái đơn thuốc vừa kê. | 写 | truyền ◐ |
| E19 | Hành quân thần tốc | Quang Trung ra Bắc dịp Tết Kỷ Dậu. Hai người võng một người, đi suốt đêm. | Shipper Hoả Tốc đứng xem, ghi chép không sót chữ nào. | 快 | thật ○ |
| E20 | Chú Tễu mở màn | Rối nước lên, pháo nổ, Tễu chào bà con. | Dây rối quấn vào Mực. Từ lúc ấy không rõ ai đang giật dây ai. | 水 | thật ● |

### F. Lạc thời đại: gặp nhau là có chuyện (22)

| # | Chuyện | Diễn ra | Chữ | Dấu |
|---|---|---|---|---|
| F1 | Táo của ai | Quả táo vừa rơi trúng đầu Niu-tơn, Dì Chợ đã đứng sẵn: *"Của con mười hai nghìn."* | 买 | bịa ● |
| F2 | Cả đạo quân ngủ | Cừu Đếm Người điểm danh quân của Na-pô-lê-ông. Tới người thứ ba mươi, cả đạo quân nằm la liệt. | 睡觉 | bịa ● |
| F3 | Vương miện trong nồi | Ác-si-mét thả vương miện vào nồi canh để đo thể tích. Bà Nội nếm: *"Hơi tanh kim loại."* | 汤 | bịa ◐ |
| F4 | Định mệnh gõ cửa | Bét-tô-ven đang bí. *Cộc cộc cộc CỘC.* Mở cửa: Shipper. Ông đóng cửa, viết xong bản giao hưởng, quên ký nhận hàng. | 敲门 | bịa ● |
| F5 | Giao hàng đường không | Đa Vanh-xi cho Shipper mượn đôi cánh gỗ. Hàng tới trước ba trăm năm. | 送 | bịa ◐ |
| F6 | Khổng Tử nhắc ôn bài | *"Học mà thường ôn lại, chẳng vui sao?"* Ông chỉ vào chồng thẻ tới hạn của bạn, cười hiền, không nói gì thêm. | 复习 | thật ◐ |
| F7 | Chi phí mỗi nét | Kế Toán hỏi Thương Hiệt sao có chữ một nét, có chữ ba mươi nét. *"Hôm ấy ta vui."* Kế Toán ghi: *không có chứng từ.* | 字 | bịa ◐ |
| F8 | Hai chiếc áo đỏ | Xê-da và Sếp Tổng mặc giống nhau, cùng đi tới một cái ghế. Cả hai giả vờ đang tìm cửa sổ. | 椅子 | bịa ● |
| F9 | Không lưu | Anh em nhà Rai xin cất cánh. Bồ Câu Đưa Thư ở đài chỉ huy: *"Chờ chút. Có ngỗng ưu tiên."* | 等 | bịa ● |
| F10 | Xin chữ ký tia chớp | Tét-la run run chìa sổ cho Tia Chớp. Chữ ký dài bốn cây số, cháy cả sổ. Ông hạnh phúc. | 电 | bịa ◐ |
| F11 | Hai người sáng trong tối | Bà Ki-ri và Đèn Đáy Sâu gặp nhau dưới đáy biển. Không nói gì. Sáng hơn một chút. | 深 | bịa ○ |
| F12 | Bí quyết nổi tiếng | Thần Tượng Một Fan hỏi Mô-na Li-da làm sao có nhiều fan. *"Ngồi yên năm trăm năm."* | 明星 | bịa ◐ |
| F13 | Thơ và trà đá | Lý Bạch đối ẩm với Đồng Nghiệp Trà Đá. 床前明月光, *đầu giường ánh trăng rọi.* Đồng Nghiệp: *"Đèn bảo vệ đấy anh."* | 茶 | bịa ● |
| F14 | Thành trống bị ăn mất | Khổng Minh bày kế thành trống. Hố Đen đi ngang, tưởng bỏ, ăn luôn cái thành. | 吃 | bịa ◐ |
| F15 | Tìm người thật thà | Đi-ô-gien soi đèn giữa trưa. Đèn rọi trúng Nhẫn Giả Lộ Liễu: *"Tôi không có ở đây."* Đi-ô-gien đi tiếp. | 找 | bịa ● |
| F16 | Gió thuận | Thuyền Vai-kinh hết gió. Long Vương nhịn hắt hơi không nổi. Thuyền tới nơi, sớm hai tháng. | 风 | bịa ◐ |
| F17 | Ai hỏi ai | Hàng Xóm Hóng hỏi Xô-crát chuyện nhà ông. Xô-crát hỏi lại. Tới tối, Hàng Xóm kể hết chuyện nhà mình. | 问 | bịa ● |
| F18 | Đục hay cắt | Mi-ken-lăng và Thợ Cắt Lẹm cùng nhìn một khối đá: *"Bỏ phần thừa đi là đẹp."* Hai người ôm nhau. Khối đá là Bố đang ngồi yên. | 头发 | bịa ◐ |
| F19 | Đỗ thuyền trái thời | Lão Thời Gian đi kiểm tra vé, dán giấy phạt lên cỗ máy của Khách Từ Tương Lai: *"Đỗ quá hai trăm năm."* | 时间 | bịa ◐ |
| F20 | Chia tiền lẩu | Mười nhà bác học ăn lẩu, mười công thức chia tiền, ra mười kết quả. Lương Thế Vinh gõ bàn tính: *"Mỗi người một phần. Ai ăn đĩa mực thì tự khai."* Cả bàn nhìn Mực. | 火锅 | bịa ○ |
| F21 | Ban nhạc trái mùa | Mô-da đàn, Bét-tô-ven gõ, Trống Trưởng mồi, Ca Sĩ Kẹo Kéo cầm loa. Rất hay, tới lúc Ca Sĩ bật loa. | 音乐 | bịa ◐ |
| F22 | Bản đồ của ai đúng | Mác-cô Pô-lô, Cô-lôm và Tu La Lạc Lối cùng chỉ đường, ba hướng. Mực đi hướng thứ tư. Tới nơi. | 路 | bịa ● |

### G. Chữ tự nghịch (14)

Chữ trên trang học bước ra diễn. Dùng bản sao, chữ đang học không bao giờ bị đổi.

| # | Chuyện | Diễn ra | Chữ | Dấu |
|---|---|---|---|---|
| G1 | Dấu chấm đi hoang | Nhẫn Giả trộm dấu chấm của 太, chữ thành 大. Bị đuổi, trả vội, đặt nhầm lên vai: thành 犬, và chữ sủa một tiếng. | 太 | bịa ● |
| G2 | Rủ thêm cây | 木 đứng một mình. Rủ bạn: 林. Rủ nữa: 森. Trong rừng có tiếng khỉ. | 森林 | bịa ● |
| G3 | Đi theo người | Một người 人. Một người đi theo: 从. Ba người chồng lên: 众. Con dưới cùng xin nghỉ. | 从 | bịa ● |
| G4 | Cây đi mất | 休: người tựa cây ngủ. Cây đi mua trà. Người ngã, chữ tách làm đôi. | 休 | bịa ● |
| G5 | Ai ở cửa | 门 đóng. Cái miệng ló vào: 问, hỏi. Cái tai ló vào: 闻, nghe. Người lách qua: 闪, loé. Con ngựa xông vào: 闯, xông. | 门 | bịa ● |
| G6 | Chui ra bốn phía | Mực chui vào ruộng 田. Thò đầu lên: 由. Thò chân xuống: 甲. Thò cả hai: 申. Kẹt. | 田 | bịa ◐ |
| G7 | Rơi mất viên ngọc | 玉 đi qua, rơi dấu chấm, còn 王. Vua cúi tìm. Mực nhặt được, đặt lên đầu vua: 主. | 玉 | bịa ◐ |
| G8 | Mặt trời lên | 日 nhô khỏi đường ngang: 旦. Lên cao hơn trên ngọn cỏ: 早. Mặt Trời Dậy Sớm vỗ tay cho chính mình. | 早 | bịa ● |
| G9 | Ai dài hơn | 未 và 末 đứng đo xem nét ngang nào dài hơn. 土 và 士 cũng ra đo. Cả bốn cãi nhau. | 末 | bịa ● |
| G10 | Bận rồi quên | 忙 chạy vội, làm rơi trái tim. Trái tim rơi xuống dưới: 忘. Đứng ngẩn ra, không nhớ đang bận gì. | 忘 | bịa ◐ |
| G11 | Cái mũ của nghề bán | 买 đội thêm 十 lên đầu, đứng thẳng lưng, thành 卖. Dì Chợ gật đầu: *"Vậy mới là đi bán."* | 卖 | bịa ● |
| G12 | Mưa dột | Bốn giọt trong chữ 雨 rơi xuống thật. Mực lấy bát hứng, đổ ngược trở lại vào chữ. | 雨 | bịa ● |
| G13 | Thang máy | Mực bấm 上, chữ kéo nó lên. Bấm 下, chữ thả nó xuống. Bấm cả hai: 卡, kẹt. | 卡 | bịa ◐ |
| G14 | Đảo ngược câu chuyện | 故 và 事 đang kể chuyện. Có người đi qua đẩy nhẹ, hai chữ đổi chỗ: 事故. Giá sách đổ. | 故事 | bịa ◐ |

### H. Trời đất trở chứng (10)

| # | Chuyện | Diễn ra | Chữ | Dấu |
|---|---|---|---|---|
| H1 | Mũ bay cả làng | Một cơn gió, mọi món đội đầu đổi chủ. Cả ngày hôm ấy ai cũng đội nhầm, và cư xử theo cái mũ. | 帽子 | bịa ◐ |
| H2 | Cầu vồng rơi một màu | Thiếu mất màu xanh. Cả làng đi tìm. Nàng Lam đang quàng nó làm khăn. | 蓝 | bịa ◐ |
| H3 | Sương viết chữ được | Trang mờ hơi nước. Lấy ngón tay viết lên. Mực ở bên kia lớp kính viết trả lời. | 雾 | bịa ● |
| H4 | Mực một nắng | Trưa hè, cả làng nằm phơi trên dây, lật mặt đúng giờ. Bà Muối đi qua, nhìn hơi lâu. | 热 | bịa ● |
| H5 | Mây che nhầm người | Đám mây nhỏ chỉ mưa trên đầu Mực. Mực đi đâu nó theo đó. Mực mở ô, nó chui vào trong ô trú. | 云 | bịa ● |
| H6 | Sét đánh thành thơ | Sét trúng cột loa. Trong một giờ, ai mở miệng cũng nói ra vần. Kế Toán đọc hoá đơn thành thơ lục bát. | 打雷 | bịa ○ |
| H7 | Bông tuyết đầu mùa | Rơi xuống mũi Mực. Mực nín thở để nó không tan. Nín lâu quá, phồng lên thành quả cầu tuyết. | 雪 | bịa ◐ |
| H8 | Trăng xuống uống trà | Đêm rằm, Chị Nguyệt mỏi lưng xuống ngồi một lát. Bầu trời để bảng: *"Quay lại sau mười phút."* | 月 | bịa ○ |
| H9 | Hắt hơi của rồng | Long Vương nhịn mãi. *Hắt… hắt…* Cả làng bung ô. Không có gì. Cất ô. *XÌ!* | 雨 | bịa ◐ |
| H10 | Sao băng xếp hàng | Sao băng rơi, cả làng nhắm mắt ước. Ngôi Sao Nhỏ Xíu ghi hết vào sổ, phát số thứ tự. | 流星 | bịa ◐ |

### I. Mỗi năm một, hai lần (8)

| # | Chuyện | Diễn ra | Chữ | Dấu |
|---|---|---|---|---|
| I1 | Ngày phim câm | Cả thế giới thành đen trắng, không ai nói, thoại hiện trên bảng chữ Hán có phụ đề, nhạc dương cầm. | 静 | bịa ○ |
| I2 | Thời gian ngủ quên | Lão Thời Gian ngủ gật, mọi thứ đứng yên: giọt nước giữa trời, chiếc dép giữa đường. Chỉ bạn cử động được. Tha hồ sắp xếp lại, rồi bấm cho chạy. | 停 | bịa ○ |
| I3 | Tờ giấy trắng | Mọi màu, mọi người biến mất, chỉ còn giấy. Bạn viết chữ nào, thứ ấy trở lại. | 白 | bịa ○ |
| I4 | Ai cũng là mèo | Cả nghìn con mọc tai mèo. Riêng Mèo Không Phải Mực hôm nay khăng khăng mình là mực. | 猫 | bịa ○ |
| I5 | Hôm qua gặp hôm nay | Mực gặp chính nó của ngày hôm trước, làm lại y hệt những gì hôm qua bạn thấy. Hai con nhìn nhau: *"Bạn nói nhiều thật."* | 昨天 | bịa ○ |
| I6 | Ngày tí hon | Cả làng bé bằng hạt gạo, tổ chức leo núi lên con chữ bạn đang học. Cắm cờ trên nét cao nhất. | 小 | bịa ○ |
| I7 | Đình công | Mực không làm mực nữa, đòi nghỉ phép. Mọi chữ nhạt màu. Bạn viết đơn duyệt nghỉ một chữ: 好. Mọi thứ đậm lại. | 好 | bịa ○ |
| I8 | Nghìn con chụp ảnh | Cả nghìn con xếp hàng chụp chung một tấm. Đúng lúc bấm máy có một con chớp mắt. Đoán xem là ai. | 照片 | bịa ○ |

## Phụ lục B. Nguồn và những điều cần soát trước khi viết lời

**Đã tra khi viết bản này**

- Tò mò giúp nhớ tốt hơn: [Gruber, Gelman, Ranganath, *Neuron*, 2014](https://pmc.ncbi.nlm.nih.gov/articles/PMC4252494).
- Niu-tơn và thí nghiệm chà thuỷ tinh cho giấy vụn nhảy: [thư ngày 14/12/1675](https://newtonproject.ox.ac.uk/view/texts/normalized/NATP00263).
- Na-pô-lê-ông và đàn thỏ: [kể trong hồi ký Thiébault, in gần một thế kỷ sau](https://www.mentalfloss.com/article/51364/time-napoleon-was-attacked-rabbits), nên đóng dấu *tương truyền*.
- Cao Bá Quát và bà cụ hàng xóm: [bài tập đọc *Văn hay chữ tốt*](https://vietjack.com/tieng-viet-lop-4/trac-nghiem-tap-doc-van-hay-chu-tot.jsp). Mạc Đĩnh Chi xé tranh sẻ: [Báo Pháp luật Việt Nam](https://baophapluat.vn/giai-thoai-ve-luong-quoc-trang-nguyen-mac-dinh-chi-tiep-theo-va-het-post375904.html).
- Ngày Mực 10/10: [Cephalopod Awareness Days](https://laughingsquid.com/cephalopod-awareness-days-a-five-day-celebration-of-squid-octopi-and-other-cephalopods/).
- Cỡ bộ chạy: [Rive](https://rive.app/docs/runtimes/runtime-sizes.md), [Motion](https://motion.dev/docs/react-reduce-bundle-size). Giấy phép: [Remotion](https://www.remotion.dev/docs/license/faq).
- Pháp luật: [Nghị định 147/2024](https://luatvietnam.vn/linh-vuc-khac/kinh-doanh-tro-choi-dien-tu-tren-mang-883-100134-article.html) về trò chơi trên mạng; [các hành vi bị cấm trên mạng](https://pbgdpl.cantho.gov.vn/cac-hanh-vi-bi-nghiem-cam-ve-an-ninh-mang), trong đó có xúc phạm danh nhân, anh hùng dân tộc. Đây là ghi chú để hỏi luật sư, không phải tư vấn pháp lý.

**Đếm từ dữ liệu của app ngày 25/12/2026:** 1.933 chữ, 7.419 từ, 14.401 mẩu tip, 3.325 từ và khoảng 500 chữ ghép được từ hai con mực. Con số ghép chữ tính cả mảnh viết theo dạng khác, như 氵 là 水, nên cần duyệt tay trước khi dùng.

**Chưa tra kỹ, viết theo hiểu biết chung:** các giai thoại đóng dấu *truyền* và phần lớn chuyện đóng dấu *thật* ở nhóm B, C, D, E; tên tiếng Trung của 52 hành khách; bảng tên nước. Mỗi mục phải có nguồn trước khi lên app. Chuyện Trạng Quỳnh vẽ mười con giun tôi đã tìm mà chưa ra nguồn in thành sách. Riêng nhóm E cần một người rành sử Việt Nam đọc.

**Từ cần thêm vào từ điển của app:** tên nước, tên người, 胡萝卜, 有了, 金字塔, 炒鱿鱼, 墨鱼, 鱿鱼, 水饺, 火锅, 下棋, 流星, 鹅, và các chữ tượng thanh 砰, 啪, 扑通, 咕噜, 滴答.
