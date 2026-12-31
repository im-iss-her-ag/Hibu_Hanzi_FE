# Đợt 2: làm thật vùng đất đầu tiên

Đọc trước, theo thứ tự: [de-bai.md](de-bai.md) (luật chung vẫn đúng), [ke-hoach.md](ke-hoach.md) (bản chốt), [cach-hoc.md](cach-hoc.md) mục 2, rồi mở xem hai mẫu `huong-1.html`, `huong-2.html` và ảnh trong `huong-1/anh`, `huong-2/anh`. Hợp đồng giữa các phần: `src/tour/types.ts`; cần đổi thì báo trưởng nhóm, đừng tự sửa.

**Phạm vi:** chương 1.1 "Mái nhà đầu tiên", 6 bài, 30 chữ: 大家人口一 · 爸妈我爱你 · 明天月看见 · 女子好他儿 · 中国火山车 · 水果花茶喝. Mở ở `/?ban=moi`, tải riêng (lazy); app cũ phải giữ nguyên.

| Phần | Ai | Thư mục |
|---|---|---|
| Bài học (logic) + lỗi cũ | người 1 | `src/tour/course/`, và các tệp cũ nêu trong đề bài riêng |
| Vùng đất + hình đứng yên | người 2 | `src/tour/land/`, `src/tour/cast/` |
| Buổi diễn | người 3 | `src/tour/stage/`, `src/scenes/` (sau khi trưởng nhóm báo đã rảnh) |
| Ghép lại, duyệt | trưởng nhóm | `src/tour/TourApp.tsx`, `src/main.tsx`, `src/App.tsx` |

Luật mã:
- React 19 + TypeScript + CSS thuần, không thêm thư viện. Lớp CSS mở đầu bằng `tr-land-`, `tr-show-`. Ghi chú trong mã bằng tiếng Anh, ngắn, như phần còn lại của `src/`.
- Phông tiêu đề Paytone One đã có tệp trong `docs/ban-moi/huong-2/chu/`; người 3 chép vào `src/assets/fonts/` và khai báo ở `src/tour/tour.css` (màu và phông chung để ở đó), người 2 dùng lại.
- Kiểm bằng trang thử riêng của mình (mỗi người một tệp html hoặc tham số riêng trong thư mục tạm, cổng riêng), không chờ nhau.
- Bấm được bằng bàn phím, nút tối thiểu 44 px, tôn trọng giảm chuyển động, nền tối = ban đêm.
- Đẹp ở 360×640, 390×844, 768×1024, 1440×900. Mọi thứ phải cân giữa. Chữ không đè hình.
- Xong: `npx tsc --noEmit` không lỗi ở phần của mình, test của mình đạt. Không commit.
