# Giao việc 7: nhóm 17 Nhà cửa, nơi chốn (27 chữ, hai người)

303 chữ của nhóm 1 đến 15 đã xong, nhóm 16 đang có người làm. 27 chữ này phải như cùng một tay với chúng. Quy ước chung nằm ở `giao-viec-3.md`; tệp này chỉ ghi phần mới.

| Người | Chữ | Tệp được sửa |
|---|---|---|
| N | Nhà và bên trong nhà: 房屋室楼厅堂馆店院库厂司局 (13) | `nhom/17.js` |
| O | Cổng, thành, ngoài trời: 校庭园场府市城京村乡郊县国界 (14) | `nhom/17b.js` |

**Mọi tệp khác không ai được sửa một dòng nào**, kể cả `nhom/16*.js` đang có người viết. Cần gì ở đó thì nhắn `main`. Hai tệp mới đã tạo sẵn và đã được nạp.

## 1. Đọc, theo thứ tự

1. `giao-viec-3.md` mục 1 và mục 3 đến 7 (bỏ mục 2, 8): phong cách, cách diễn, cú pháp, cách chụp, giới hạn. Giới hạn ở mục 7 vẫn nguyên.
2. `giao-viec-4.md` mục 2 và 3: bài học và `DO_CANH.chuHan`. `giao-viec-5.md` mục 2: `hoa` nhiều lần, `chup.cjs` chụp song song.
3. Kịch bản phần mình trong `../muc-dien/nhom-chu.md`, mục 17. **Lần này chủ dự án viết rất kỹ, nên theo sát từng chữ**: đúng vật, đúng số lượng, đúng việc, đúng thứ tự.
4. Chụp và nhìn: `"mau|c=家街货邮农医兵墙&ta=1.6,3.4,5.4&nho=1|1500"`.
5. Đọc mã `家` (tìm trong `canh.js`), `街` và `货` trong `nhom/15.js`, `nhom/14b.js`, đầu tệp `do-canh.js`. Chú thích đầu `canh.js` là toàn bộ cú pháp.
6. `node cong-cu/kiem.cjs ten` in mọi tên đã có. **Có rồi thì dùng lại.** Hợp với nhóm này: `DO_CANH.nha`/`datNha`/`moCua` (nhà đỏ), `DO_CANH.gianhang`, `co`, `hoaGiay`, `dam`, `xeNho`, sáu nhà của 街, `kesach`, `ban`, `ghe`, `maytinh`, `thunghang`, `bothu`, `homthu`, `condau`, `mucnho`, `nhanvien`, `laiban`, `quan`, `linh`, `ba`, `emtrai`, `hoctro`, `conngua`, `conga`, `caytaotron`, `caythong`, `khomco`, `giao`, `DO_THEM.sach`.

## 2. Ý chung của chủ dự án

> Mực hóa thành công trình nên nhà nào cũng có mắt chớp. Công trình là nhân vật chính, chiếm gần hết khung. Các con mực khác nhỏ hơn, chỉ làm một việc cho thấy nơi đó dùng để làm gì.

- Công trình là `vat(…)` có mắt, `than.D` là bóng của nó, để chữ chảy thành cái bóng nhà. 27 cái bóng phải khác nhau. Màu tường, dáng mái, thứ trên nóc là chỗ phân biệt.
- **Cảnh bên trong** (室 厅 堂 馆 司 局) vẫn phải có công trình có mắt: vẽ nhà **mở mặt trước như nhà búp bê**, mái hoặc dải tường trên cùng mang đôi mắt, lòng nhà sáng màu, mọi việc diễn ở trong. Mỗi nhà một dáng mái.
- Mắt nhà đặt trên cao, chỗ rộng, không bị cửa sổ hay biển tranh mất; đừng để cửa sổ trông như cặp mắt thứ hai. Nhà ngó theo con mực, cười khi việc xong.
- Con mực nhỏ nhưng mắt vẫn thấy ở ô 360 px: cao ít nhất khoảng 200 đơn vị trên sân 1024, trừ 场 và 县 là cố ý bé.
- Tối giản: nền trơn, một dải đất, không vẽ thêm phố xá phía sau. Chi tiết nào bỏ đi vẫn hiểu thì bỏ.
- Nhà mở cửa thì thấy lòng nhà tối trầm một màu; mực đi vào thì khuất sau khung cửa đúng lớp, không đè lên tường.
- Chữ trên biển hiệu chỉ khi thật cần, bằng tiếng Việt, một hai từ.

## 3. Chỗ cần thống nhất

- **房, 庭**: cùng là nhà đỏ của 家 (`DO_CANH.nha`), thêm đôi mắt cùng một chỗ, cùng một cỡ. N vẽ `ngoinha` có mắt trước rồi nhắn O biết tên.
- **屋**: mái nhà đội trên đầu mực thì mắt nhà nằm trên mái, để vẫn chớp khi đã rời khỏi tường.
- **楼**: tầng mới mọc lên thì mắt chuyển lên tầng ấy; mỗi tầng một nhịp nảy.
- **院**: dấu thập **xanh lá**, không dùng dấu đỏ.
- **库 và 货**: thùng hàng dùng lại `thunghang` và các thùng màu. **厂**: các hộp giống hệt nhau, cùng màu, cách đều.
- **司**: ba con mực khác màu cà vạt; lúc sếp tới, nhịp gõ nhanh gấp đôi thấy rõ, sếp đi khuất thì cả ba thở phào.
- **局**: khác 邮: ở đây là cái **quầy**, hai bên quầy hai con mực, dấu đóng "cộp".
- **府**: lính gác thời xưa (nhân vật mới `linhgac`, cầm `giao`), không dùng `linh` đội mũ cối. **城**: tường thành, cổng là cái miệng. **京**: cung điện tường đỏ mái vàng hai tầng mái. Ba cái phải khác nhau ngay từ bóng. 京 không vẽ chân dung, không chữ, không cờ.
- **市**: dùng `laiban` và cái cân; ba sạp rau, quả, cá nhìn là biết.
- **场**: nhìn từ trên cao, hình bầu dục, đường chạy đỏ nâu; mực bé tí nhưng vẫn có mắt.
- **县**: 5 đến 6 miếng ghép khác sắc xanh, vàng đất; **hình tự nghĩ ra, không giống bản đồ nước nào**.
- **国**: quả địa cầu có mắt. Đất liền là vài mảng xanh **cách điệu, không biên giới, không tên, không chấm đảo**, để không đụng chuyện bản đồ. Ba lá cờ: Việt Nam (đã có `DO_CANH.co`), Trung Quốc, Nhật Bản, vẽ đúng hình cờ, cỡ bằng nhau, cắm lần lượt theo thứ tự ấy.
- **界**: hai nền màu chiếm trọn khung. Hai con mực khác nhau (một con mũ, một con nơ) để thấy hai bên.
- **乡**: dùng `ba` (Mực bà áo bà ba) và Mực em trai lớn lên là `anh`; hai bà cháu ôm nhau thật, tay vòng qua lưng, đừng chỉ đứng cạnh.
- **郊**: nhà phố trôi lùi về sau và nhỏ dần, đồng cỏ hiện ra; mực dừng xe, hít một hơi sâu, mắt cười.

Chỗ nào bạn có ý gọn hơn, rõ hơn mà vẫn đúng kịch bản thì làm và báo lại.

## 4. Nhịp làm

Mẻ đầu 5 chữ (N: 房 屋 楼 厅 店; O: 城 京 园 国 界), chụp, sửa một vòng, nhắn `main` đường dẫn ảnh rồi làm tiếp không chờ. Mỗi mẻ hai vòng, ba là tối đa.

Thư mục tạm: `/tmp/claude-1000/s/063817514659/scratchpad/<N hoặc O>/`. `kiem.cjs` có thể báo nhóm 16 còn thiếu hoặc lỗi tạm thời vì người khác đang viết dở; chỉ cần nhóm 17 đủ và không ghi đè tên ai.

Báo cáo cuối như mục 7 của `giao-viec-3.md`, thêm dòng kết quả của `kiem.cjs`.
