# Vùng đất 1 "Mái nhà đầu tiên": mỗi chữ để lại gì

Mọi hình đều là một khoảnh khắc lấy từ chính cảnh Diễn của chữ (cùng vai, cùng đạo cụ, bỏ nền), để người học thấy là nhận ra. Sinh lại: `node src/tour/cast/gen.cjs`.

## Bảng 30 chữ

| Bài | Chữ | Để lại trong vùng đất | Vì sao |
|---|---|---|---|
| 1 | 大 | Con mực to đùng đứng cạnh quả táo tí hon | "to" chỉ thấy được khi có cái nhỏ đứng bên |
| 1 | 家 | Ngôi nhà mái đỏ giữa sân (đêm thì cửa sáng, ống khói nhả khói) | danh từ: chính là ngôi nhà trong cảnh |
| 1 | 人 | Cậu bé áo đỏ đứng vẫy | cảnh: mực hoá thành một người |
| 1 | 口 | Mực bác sĩ soi đèn, cậu bé há miệng "A a" | miệng đang mở là thứ duy nhất được soi |
| 1 | 一 | Mực giơ tấm biển số 1 | đúng tấm biển trong cảnh |
| 2 | 爸 | Mực bố ria, cà vạt, đứng trước nhà | vai bố |
| 2 | 妈 | Mực mẹ tóc dài, váy tím, bên kia cửa | vai mẹ |
| 2 | 我 | Mực tự chỉ vào mình | việc "tôi" làm trong cảnh (bỏ bóng thoại: chữ quá nhỏ để đọc) |
| 2 | 爱 | Hai con mực ôm nhau, trái tim to phía trên | đúng hành động |
| 2 | 你 | Mực này chỉ sang mực kia | "bạn" cần có người đối diện |
| 3 | 明 | Mực đeo kính râm; học xong thì trời hết mù và mặt trời toả tia (đêm: nền trời trong hẳn). Ảnh chào màn: trời + trăng + mực | "sáng": chính cảnh thay đổi |
| 3 | 天 | Trên trời hiện đôi mắt, mây trắng, đàn chim | vai "bầu trời" của cảnh |
| 3 | 月 | Mặt trăng: ban ngày nhạt, ban đêm to và toả sáng | chính mặt trăng |
| 3 | 看 | Mực mắt to nhìn theo con bướm, có đường nhìn | "nhìn": mắt đuổi theo |
| 3 | 见 | Mực bắt gặp thỏ trắng ló ra khỏi bụi | "trông thấy": nhìn và gặp được |
| 4 | 女 | Mực nơ hồng, váy xoè | vai cô gái |
| 4 | 子 | Mực con đội mũ lưỡi trai | vai đứa con |
| 4 | 好 | Mẹ ôm em bé, tim bay | cảnh của "tốt" (女 + 子) |
| 4 | 他 | Mực chỉ sang anh mực áo xanh | người thứ ba: áo khác hẳn |
| 4 | 儿 | Mực con cầm kẹo mút | cùng mũ với 子 nhưng có kẹo, khác nhau nhìn ra ngay |
| 5 | 中 | Ba con mực, con đỏ ở giữa giơ tay | "giữa" |
| 5 | 国 | Quả địa cầu cắm cờ, mực đang cắm | đất nước |
| 5 | 火 | Đống lửa trên bếp đá và củi (đêm hắt sáng) | danh từ |
| 5 | 山 | Ba ngọn núi tuyết ở chân trời | danh từ |
| 5 | 车 | Chiếc xe xanh chạy đường xa | đúng chiếc xe của cảnh |
| 6 | 水 | Ao nước, giọt nước ngoi lên | danh từ |
| 6 | 果 | Dưa, táo, xoài trên khăn trải | danh từ |
| 6 | 花 | Ba bông hoa trên luống đất | danh từ |
| 6 | 茶 | Tách trà bốc khói trên bàn gỗ | danh từ |
| 6 | 喝 | Mực ôm ly nước uống, ngay cạnh bàn trà | đang làm đúng việc ấy |

Thưởng thêm khi ghép được từ: **火 + 车** thì đoàn tàu hoả chạy dưới chân núi; **火 + 山** thì đỉnh núi giữa nhả khói. Xong cả 30: dây cờ giăng quanh sân.

## Chỗ chưa học

Bài đang tới: bóng sáng lấp lánh đúng hình sẽ mọc. Bài sau: mầm cây, hoặc chỗ chờ sẵn (bếp chưa có lửa, bàn chưa có trà, ao cạn, khăn trải, luống đất). Nhà và núi mờ từ xa. 天 và 月 để trống trên trời.

## Ghép vào app

- `import { Land } from './land/Land'` (nên `lazy`). Chiếm trọn màn (`100dvh`), thanh 4 mục nằm đè lên đáy; máy bàn (≥900 px, ngang) chừa 92 px cạnh trái. Đổi bằng `--tr-land-dock`, `--tr-land-rail`.
- Góc phải trên đang chỉ có chuỗi ngày: nếu thêm nút tìm kiếm thì đặt cạnh nó, cần chừa chỗ trong `.tr-land-head`.
- `import { Cast } from './cast/Cast'`: `<Cast char size />`, có thở và chớp mắt; hình chỉ tải khi hiện.
- `growing`: các chữ mọc lần lượt (cách 0,46 s), mực đi theo đường sang trạm mới, rồi gọi `onGrown` (khoảng 5,3 s với 5 chữ).
- Trạm đang học: bấm trạm hoặc bấm mực đều mở màn.

## Chưa thử

Điện thoại thật, Safari/Firefox, cuộn/chạm bằng tay thật. Màn ngang của điện thoại (844×390) dùng được nhưng chật.
