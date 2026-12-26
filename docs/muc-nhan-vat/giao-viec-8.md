# Giao việc 8: nhóm 18 Thiên nhiên, thời tiết (39 chữ, ba người)

342 chữ của nhóm 1 đến 16 đã xong, nhóm 17 đang có người làm. 39 chữ này phải như cùng một tay với chúng. Quy ước chung nằm ở `giao-viec-3.md`; tệp này chỉ ghi phần mới.

| Người | Chữ | Tệp được sửa |
|---|---|---|
| P | Trời và thời tiết: 天日阳月星光云雨雪风雷景灾 (13) | `nhom/18.js` |
| Q | Nước: 水冰海浪潮河江湖池泉源岸沟 (13) | `nhom/18b.js` |
| R | Lửa, hơi, đất đá: 电气汽火烟地土陆山石沙漠洞 (13) | `nhom/18c.js` |

**Mọi tệp khác không ai được sửa một dòng nào**, kể cả `nhom/17*.js` đang có người viết. Cần gì ở đó thì nhắn `main`. Ba tệp mới đã tạo sẵn và đã được nạp.

## 1. Đọc, theo thứ tự

1. `giao-viec-3.md` mục 1 và mục 3 đến 7 (bỏ mục 2, 8): phong cách, cách diễn, cú pháp, cách chụp, giới hạn. Giới hạn ở mục 7 vẫn nguyên.
2. `giao-viec-4.md` mục 2 và 3: bài học và `DO_CANH.chuHan`. `giao-viec-5.md` mục 2: `hoa` nhiều lần, `chup.cjs` chụp song song.
3. Kịch bản phần mình trong `../muc-dien/nhom-chu.md`, mục 18. **Chủ dự án viết rất kỹ, nên theo sát từng chữ**: đúng vật, đúng số lượng, đúng việc, đúng thứ tự.
4. Chụp và nhìn: `"mau|c=航矿道树桥界城房&ta=0.3,1.6,3.4,5.4&nho=1|1500"`.
5. Đọc mã `航`, `道`, `桥` trong `nhom/15.js`, `根` trong `nhom/7.js` (nền đêm), `界` trong `nhom/17b.js`, đầu tệp `do-canh.js`. Chú thích đầu `canh.js` là toàn bộ cú pháp.
6. `node cong-cu/kiem.cjs ten` in mọi tên đã có. **Có rồi thì dùng lại.** Hợp với nhóm này: `saovang`, `ngonnui`, `thuyennho`, `tauthuy`, `tauhang`, `ngoinha`, `conchim`, `conso`, `conca`, `hoato`, `caytaotron`, `caythong`, `khomco`, `laxanh`, `muphot`, `cui`, `bongden`, `giotmau` (dáng giọt), `DO_CANH.dam`, mặt nước lượn sóng trong `nhom/15.js`, `DO_THEM.khantay`, `cuocchim`.

## 2. Ý chung của chủ dự án

> Mực hóa thành vật đó nên vật chính có mắt chớp và chiếm gần hết khung. Nếu có thêm 1 con mực nhỏ thì nó chỉ phản ứng lại: ngắm, chạy, run, che đầu.

- Vật chính là `vat(…)` có mắt, `than.D` là bóng của nó, để chữ chảy thành cái bóng ấy. **Vật tràn khung (trời, biển, đất) cũng vậy**: `than.D` là mảng lớn phủ quá mép khung khoảng 60 đơn vị, chữ loang ra thành cả bầu trời. Mép dưới hoặc mép trên của mảng thì lượn mềm.
- Nền phụ (trời đêm sau mặt trăng, trời xanh sau đám mây) là mảng phủ khung trong `x.sau`, đậm dần theo `hien`.
- Một cảnh tối đa ba lớp phong cảnh. Không vẽ thêm cây cỏ, chim chóc ngoài kịch bản. Bỏ đi mà vẫn hiểu thì bỏ.
- Con mực nhỏ vẫn thấy mắt ở ô 360 px: cao ít nhất khoảng 180 đơn vị, trừ 天 và 海 là cố ý bé (cao khoảng 120).
- Mực đen trên nền tối dễ chìm: nền đêm dùng `#54708f`, không tối hơn, trừ 光 là cố ý.

**Bảng màu dùng chung**, để 39 cảnh là một thế giới:

| Thứ | Màu |
|---|---|
| Trời ngày | `#a9d0e4` |
| Trời đêm | `#54708f` |
| Mặt trời | `#f2b632`, quầng và tia `#f7d47c` |
| Mặt trăng | `#f7e2a4`, vết `#e8cd85` |
| Nước | ba sắc của `航` trong `nhom/15.js`, bọt `M.trang` |
| Giọt nước | `#5b9fd0`, đốm sáng `#b9dcf0` |
| Cỏ | `#a5bd8f` (界), đậm `#5d7a4c` |
| Đất | `#9a6b45`, đậm `#7a5233` |
| Đá | `#8f9592`, đậm `#6f7674` |
| Cát | `#e6c27a`, đậm `#cda25a` |

Vật chung để ai cần thì dùng lại, người có tên vẽ **đầu tiên**: P vẽ `mattroi`, `mattrang`, `dammay`; Q vẽ `giotnuoc`. Người khác cần mặt trời hay mặt trăng làm nền (潮, 漠) thì chỉ vẽ một hình tròn đúng màu trên, không mắt, không chờ nhau.

## 3. Phân biệt các chữ gần nghĩa

- **日 và 阳**: 日 là **cả một ngày**: mặt trời đi trọn một vòng cung, màu trời đổi theo (hồng, xanh, cam, đêm). 阳 là **ánh nắng**: mặt trời đứng trên cao toả tia, có con mực phơi nắng.
- **云 雨 雷**: ba đám mây khác màu và khác tính: trắng hiền, xám mếu máo, đen giận dữ.
- **雷 và 电**: 雷 là sấm trong mây; 电 là điện trong dây.
- **气 và 汽**: 气 là hơi trong quả bóng; 汽 là hơi nước nóng từ ấm.
- **火 và 烟**: 火 chỉ có lửa; 烟 lửa đã tắt, chỉ có khói.
- **海 浪 潮**: cả mặt biển; một con sóng; nước dâng rồi rút.
- **河 và 江**: 河 nhìn từ trên xuống, dòng sông uốn chữ S giữa cỏ, thuyền giấy. 江 nhìn ngang, sông rộng mênh mông giữa hai dãy núi, tàu lớn mà nhỏ xíu.
- **湖 và 池**: 湖 rộng, lặng, có núi và bóng núi; 池 bé tí, có sen và ếch.
- **泉 và 源**: 泉 là nước phun lên; 源 là đi ngược dòng tới chỗ bắt đầu.
- **地 土**: 地 là **mặt đất rộng** chạy suốt khung; 土 là **một đống đất**.
- **岸 và 陆**: cả hai nháy đỏ. 岸 là dải bờ ngay cạnh nước; 陆 là vùng đất hiện ra ở chân trời.

## 4. Quyết định cho từng chữ

Chữ nào không nhắc thì theo đúng kịch bản. Bạn có ý gọn hơn, rõ hơn mà vẫn đúng kịch bản thì làm và báo lại.

### P
- 天: mắt trời to, ở giữa khung, ngó theo đàn chim, rồi ngó xuống con mực đang chỉ mình.
- 月: khuyết bằng một mảng tối trượt qua, không bóp méo mặt trăng. Mắt dồn về phần còn sáng; mảnh nhất thì nhắm lại ngủ, tròn lại thì mở to.
- 星: `saovang`, sao nhỏ sáng lần lượt theo nhịp, như trả lời ngôi sao to.
- 光: mực loang ra thành bóng tối, chỉ còn hai con mắt trắng. Đèn pin quét qua: trong luồng sáng là một dải cảnh đầy màu (hoa, quả táo, con mèo…), ngoài luồng là đen. Cắt bằng `clipPath` theo hình luồng sáng.
- 云: mây → cừu → mây bằng `hoa` hai lần. Cừu vẫn là đám mây ấy, thêm đầu và bốn chân ngắn, nhún một cái.
- 雪: bắt đầu bằng đống tuyết cạnh con mực; mực vỗ ba cái, đống tuyết thành **người tuyết hình con mực**, rồi mở mắt chớp, cả hai nhìn nhau.
- 风: luồng gió là dải cuộn trắng xanh có mắt, má phồng lên rồi thổi. Mũ là `muphot`.
- 雷: tia chớp tối đa **hai lần**, cách nhau hơn một giây, không loé trắng cả khung. Rung nhẹ, tắt dần trong nửa giây.
- 景: hai tay làm khung ngắm, trong khung mới có màu; rồi khung ấy **mở rộng ra cả sân** cho thấy trọn phong cảnh, đó là lúc đẹp nhất của nhóm.
- 灾: không ai bị hại, không vẽ đồ đạc trôi. Nhà `ngoinha` (N vẽ, trong `nhom/17.js`, chỉ gọi) lo lắng rồi thở phào khi mực đã lên thuyền. Thuyền cứu hộ màu cam, có một con mực mặc áo phao.

### Q
- 水: sau khi vòng sóng lan ra, hai con mắt ngoi lên từ mặt nước nhìn ta. Chỉ một vũng nước hình bầu dục trên nền trơn.
- 冰: `giotnuoc` run bần bật, `hoa` thành viên đá vuông, khựng hẳn lại một nhịp, rồi hơi lạnh bốc lên.
- 海: cá heo mới `caheo`, nhảy một vòng cung; con mực trên phao dập dềnh theo sóng.
- 浪: sóng cuộn lên từ mặt nước, mực đứng ván lướt dọc sườn sóng, không bị ngã. Tự vẽ dáng sóng, đừng chép tranh nổi tiếng nào.
- 潮: mặt trăng lên thì nước lên, trăng nghiêng về bên kia thì nước rút. Cua mới `concua`.
- 源: khung hình trượt ngược dòng bằng một dải cảnh dài, sông nhỏ dần đều đặn; dừng ở khe đá, từng giọt rơi, khe nháy đỏ, khe mở mắt.
- 泉: cột nước có mắt ở chỏm, vui vẻ; mực chụm hai tay hứng.
- 沟: nước đuổi theo ngay sau lưỡi cuốc, tới gốc cây thì cây đang rũ bỗng vươn thẳng.

### R
- 电: dùng `bongden`. Tia điện chạy dọc dây, đèn sáng, pin cười.
- 气: quả bóng có mắt, to dần, mắt tròn dần; tuột ra thì bay loạn theo đường lượn đã tính sẵn, cuối cùng xẹp lép rơi trúng đầu mực. Hơi xì ra là vài vệt trắng.
- 地: kịch bản chỉ có "Mực xúc đất". Mặt đất rộng chạy suốt khung, có mắt; con mực cắm xẻng xúc hai xẻng đổ sang bên. Đất bị cù, mắt cười.
- 土: đống đất của riêng nó, giun chui ra vẫy chào, đống đất liếc lên nhìn.
- 陆: thuyền `thuyennho`, ống nhòm; trong mắt mực đất nháy đỏ ở chân trời, to dần tới khi thuyền cập.
- 山: **bóng ba đỉnh núi trùng dáng chữ 山**, chữ gần như chỉ đầy đặn ra thành núi. Đây là chữ dễ sướng nhất nhóm, chăm cho kỹ.
- 石: ngáp là một lỗ tròn nhỏ hiện ra một nhịp rồi mất; mực mệt quá ngồi dựa luôn vào đá.
- 沙: cát chảy là dòng hạt đều, không phải một dải liền; đống cát cao dần đúng theo lượng chảy.
- 漠: `lacda` mới. Mắt ở lạc đà và ở con mực là đủ; đồi cát và mặt trời không cần mắt nếu thấy rối.
- 洞: mực là mực nên **dài ra được**: đầu đã thò lên ở lỗ phải mà mấy cái chân vẫn còn vẫy ở lỗ trái.

## 5. Bài học mới từ nhóm 16, 17

- Phần nháy đỏ phải thấy ngay từ giây 1.15. `nhapDo` có nhịp tắt, nên khi kiểm thì chụp dày: `ta=1.2,1.4,1.6,1.8`.
- Tay hoặc vật đi từ chỗ này sang chỗ kia thì đi theo đường vòng, đừng đi thẳng xuyên qua thân. Kiểm bằng các khung cách nhau 0.05 giây.
- Vật ở mép phải hay bị khung cắt. Trừ mảng tràn khung, mọi thứ cách mép ít nhất 24 đơn vị, kể cả lúc lắc.
- Mưa, tuyết, cát, tia nắng: tối đa khoảng 40 phần tử, tạo sẵn một lần rồi chỉ đổi `transform`. Không dùng filter, không làm mờ. Chuyển động phải chạy 60 hình một giây.
- `Math.random()` và biến cộng dồn vẫn cấm: hạt thứ i tính từ i và `ta`.
- Con người nếu có thì màu da người, đã mặc áo ngay từ lúc chảy. Nhóm này chỉ có mực.

## 6. Nhịp làm

Mẻ đầu 5 chữ (P: 日 云 雨 光 天; Q: 水 冰 海 浪 河; R: 山 火 气 地 洞), chụp, sửa một vòng, nhắn `main` đường dẫn ảnh rồi làm tiếp không chờ. Mỗi mẻ hai vòng, ba là tối đa.

Thư mục tạm: `/tmp/claude-1000/s/063817514659/scratchpad/<P, Q hoặc R>/`. `kiem.cjs` có thể báo nhóm 17 còn thiếu hoặc lỗi tạm thời vì người khác đang viết dở; chỉ cần nhóm 18 đủ và không ghi đè tên ai.

Báo cáo cuối như mục 7 của `giao-viec-3.md`, thêm dòng kết quả của `kiem.cjs`.
