# Đưa cảnh mực diễn chữ vào app

Viết 29/12/2026, sau khi đọc code app và đo thử trên bản nháp. 

**Đã chốt và đã làm bước 1 (29/12):** chỉ thêm một nút **Diễn** vào ô chữ lớn, bấm mới chạy, bố cục cũ giữ nguyên, mở 210 chữ của phần 1 đến 10. Tự diễn trong thẻ học, diễn lại khi ôn và đố bằng cảnh để sau. Phần dưới đây là bản nghiên cứu ban đầu.

## Tóm tắt

- **Đưa vào được, và nhẹ hơn tôi tưởng.** Không cần quay thành video. Cảnh vẫn là hình vẽ sống như trong `xem.html`, nét ở mọi cỡ màn hình.
- **Chỗ đặt:** thêm nút **Diễn** vào ô chữ lớn, cạnh ba nút Chữ, Nét, Viết đang có. Ô này đang được dùng ở trang chi tiết và ở thẻ học chữ mới, nên làm một lần thì có ở cả hai nơi.
- **Độ phủ:** app có 1933 chữ. 1498 chữ có cảnh, tức 1498 trong 1500 chữ của HSK 1 đến 5 (chuẩn 3.0). Thiếu 很 và 次. 433 chữ cấp 6 và cấp 7 chưa có, những chữ này giữ nguyên như hiện nay.
- **Mở dần:** phần 1 đến 10 bạn đã chốt (210 chữ) lên trước. Chốt thêm phần nào thì bật phần đó.

## 1. Người học gặp mực ở đâu

| Nơi | Lúc nào diễn | Vì sao |
|---|---|---|
| **Thẻ học chữ mới** | Tự diễn một lần khi thẻ mở ra, chạm là bỏ qua | Lần đầu gặp chữ là lúc hình ảnh giúp nhớ nhiều nhất |
| **Trang chi tiết** | Bấm **Diễn** mới chạy | Ở đây người ta lướt nhanh qua nhiều chữ, tự chạy sẽ thành phiền |
| **Ôn tập** | Chỉ sau khi lật đáp án và bấm quên | Diễn trước khi trả lời là lộ nghĩa |
| **Đố bằng cảnh** (làm sau) | Xem cảnh, chọn đúng chữ trong bốn chữ | Trò ôn mới, dùng lại nguyên bộ cảnh |

Trong thẻ học, một ô kể trọn câu chuyện: **chữ → mực chảy thành cảnh → chảy về chữ → viết từng nét.** Hiện thẻ có chữ nhỏ ở trên và ô nét chạy ngay bên dưới. Nếu để cả hai cùng chuyển động thì rối mắt, nên cảnh diễn xong nét mới bắt đầu viết.

Một cảnh dài trung bình 8,6 giây, thêm khoảng 3 giây chảy đi và chảy về. Vì vậy luôn phải bỏ qua được, và mỗi chữ chỉ tự diễn một lần.

Chi tiết cần giữ:

- Lúc đứng yên, ô chữ trông y như bây giờ. Nền màu cát của cảnh chỉ hiện dần khi mực bắt đầu chảy.
- Giao diện tối: cảnh vẫn trên nền giấy sáng, như một bức tranh treo trên tường tối.
- Máy đặt chế độ giảm chuyển động: hiện một khung hình đẹp nhất, không chạy.
- Tải lỗi hoặc mất mạng: ô chữ vẫn dùng bình thường, chỉ ẩn nút Diễn.

## 2. Nặng bao nhiêu

| | Dung lượng tải về |
|---|---|
| Cả bộ cảnh | 1,8 MB |
| Bộ máy vẽ mực, tải một lần | 25 KB |
| Chữ đầu tiên một người mở | thường khoảng 100 KB, gồm cả đồ dùng chung |
| Buổi đầu học 10 chữ mới | khoảng 410 KB cho cả buổi |
| Từ buổi thứ hai | 13 đến 133 KB mỗi buổi, vì đồ dùng chung đã có sẵn |

- **Nét chữ không phải tải thêm.** Bộ cảnh dùng đúng dữ liệu nét mà ô viết của app đang tải (so 20 chữ, giống cả 20). Nhờ vậy bớt được 0,9 MB.
- Cảnh chỉ tải khi cần, nên người không mở cảnh không tốn gì. Ở thẻ học, app tải trước cảnh của thẻ kế tiếp để bấm là chạy.
- Cảnh đã xem được giữ trong máy, mất mạng vẫn xem lại được.

## 3. Điện thoại yếu có chạy nổi không

Tôi làm máy tính chậm đi để giả lập, chưa thử trên điện thoại thật.

| | Chậm đi 4 lần | Chậm đi 6 lần |
|---|---|---|
| Cảnh thường (妈 雨) | 59 đến 60 khung/giây | 58 đến 60 khung/giây |
| Cảnh nặng (讲 流) | 45 đến 50 khung/giây | 36 đến 44 khung/giây |
| Chờ dựng cảnh, phần lớn các chữ | dưới 0,1 giây | dưới 0,15 giây |
| Chờ dựng cảnh, chữ nặng nhất (签) | 0,8 giây | 1,3 giây |

Chỗ cần sửa là khoảng chờ dựng của vài chữ nặng như 签 导 擦 流. Cách làm: dựng trước trong lúc chữ đang đứng yên, chia thành nhiều phần nhỏ để màn hình không khựng.

## 4. Cách làm

**Một nguồn, hai nơi dùng.** Bộ vẽ vẫn nằm ở thư mục này và `xem.html` vẫn mở được như cũ. Khi đóng gói app, một đoạn script tự đọc bộ vẽ, cắt thành từng tệp nhỏ và ghi lại chữ nào cần những tệp nào. Sửa cảnh ở đây thì app tự có bản mới ở lần triển khai sau, không ai phải chép tay.

Tôi đã thử cách cắt này trên bản nháp: cho từng chữ chỉ nạp đúng tệp nó cần, rồi so với bản nạp đủ ở năm thời điểm. 1495 chữ giống hệt ngay lần đầu. Ba chữ 庭 练 生 báo lỗi vì code thiếu khai báo biến, đã sửa và thử lại đều giống hệt.

**Vì sao không quay thành video hay ảnh động:** 1498 đoạn video nặng hơn nhiều lần, mờ khi phóng to, sửa một cảnh là phải quay lại, và không nối liền được với chữ đang hiện trong ô.

## 5. Các bước

1. **Đóng gói.** Viết script cắt tệp, kèm bài kiểm tra tự so từng chữ với bản gốc. App chưa đổi gì.
2. **Nút Diễn ở trang chi tiết,** cho 210 chữ đã chốt. Bạn chạy app trong máy và xem.
3. **Thẻ học chữ mới:** tự diễn một lần, rồi mới viết nét. Tải trước thẻ kế.
4. **Thử trên điện thoại thật** của bạn, sửa các chữ dựng lâu.
5. **Ôn tập:** diễn lại khi quên.
6. **Đố bằng cảnh,** nếu bạn thấy bốn bước trên ổn.

Sau mỗi bước tôi dừng cho bạn xem. Không đưa lên bản thật khi bạn chưa bảo.

## 6. Ba câu cần bạn chốt

1. **Chỗ đặt:** nút Diễn trong ô chữ lớn, cạnh Chữ, Nét, Viết. Tôi đề nghị cách này.
2. **Tự chạy:** thẻ học chữ mới tự diễn một lần, trang chi tiết thì bấm mới diễn. Tôi đề nghị cách này.
3. **Mở bao nhiêu chữ:** 210 chữ đã chốt trước (tôi đề nghị), hay cả 1498 chữ rồi sửa dần.
