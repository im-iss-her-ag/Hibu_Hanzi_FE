# Giao việc 25: nút "Diễn" trong app

Đọc trước: [dua-vao-app.md](dua-vao-app.md). Chủ dự án đã đồng ý viết code app, với một điều kiện: **không phá layout cũ, chỉ thêm đúng một nút.**

## Phạm vi

- Ô chữ lớn (`src/components/HanziWriterCanvas.tsx`) đang có thanh Chữ | Nét | Viết. Thêm nút **Diễn** đứng sau Chữ: Chữ | Diễn | Nét | Viết.
- Chỉ chạy khi bấm. **Không tự diễn ở đâu cả** (kể cả thẻ học), dù dua-vao-app.md có đề nghị. Chế độ mặc định của mọi nơi giữ nguyên.
- Chỉ chữ thuộc phần 1 đến 10 (210 chữ) có nút. Chữ khác: thanh vẫn ba nút, y như cũ từng pixel. Chế độ `ritual` không đổi.
- Không sửa hình vẽ trong docs/muc-nhan-vat/nhom, không đổi gì khác trong app, không thêm thư viện, không commit, không chạy BE, không đụng .env. Code và chú thích trong src viết tiếng Anh như code hiện có, chữ hiện cho người dùng là tiếng Việt.

## Hợp đồng giữa hai người (`src/scenes/index.ts`, người A viết)

```ts
/** Sync and tiny: safe in the main bundle. */
export function hasScene(hanzi: string): boolean
/** Lazy chunk: engine + only the files this character needs. Rejects when offline or broken. */
export function mountScene(host: HTMLElement, hanzi: string, strokes: string[], opts: { signal: AbortSignal; onEnd: () => void }): Promise<ScenePlayer>
export interface ScenePlayer {
  play(): void      // from where it stands; after the end: from the start
  pause(): void
  restart(): void
  destroy(): void   // stops the rAF, empties host
}
```

- Một lượt: chữ đứng yên rất ngắn (khoảng 0,25 giây) → chảy → diễn → chảy về chữ → dừng, gọi `onEnd` một lần. Không lặp.
- `prefers-reduced-motion`: vẽ một khung hình đứng yên ở giây `K.yenAnh ?? 4.1`, không rAF, không gọi `onEnd`.
- Tab ẩn thì dừng, quay lại thì chạy tiếp. Bước thời gian mỗi khung tối đa 0,05 giây.

## Người A: đóng gói và máy phát (KHÔNG đụng HanziWriterCanvas, CSS của study.css)

1. **Plugin Vite** `scripts/vite-plugin-scenes.ts`: đọc thẳng `docs/muc-nhan-vat/{khung,nhan-vat,do-canh,canh}.js` và `nhom/*.js` (một nguồn, không chép tay). Lõi thành một module trả ra hàm tạo mới mọi tên; mỗi tệp nhóm thành một module là hàm nhận lõi. Chạy cả ở `npm run dev`, `build` và `build:desktop` (base `./`). Mỗi tệp nhóm một chunk lazy, tên `scene-*.js`. Bản nháp đã chứng minh cách này đúng: `cong-cu/nhap-app/thu2.cjs`.
2. **Bản đồ** chữ → tệp cần: cần Chrome để đo nên sinh sẵn và commit, `src/scenes/map.json` (đủ 1498 chữ, dạng gọn), công cụ `docs/muc-nhan-vat/cong-cu/ban-do.cjs` (từ `nhap-app/dep.cjs`, đo dày hơn: mỗi 0,2 giây và cả lúc chảy về). Kèm mã băm nguồn; plugin thấy lệch thì cảnh báo khi build, không làm hỏng build. Danh sách phần đã mở nằm ở đúng một hằng số (`OPEN_SECTIONS = 10`), `hasScene` lấy từ đó mà không kéo bản đồ vào gói chính.
3. **Nét chữ** lấy từ `strokes` truyền vào, không đóng gói `chu.js` (2,9 MB). Vài cảnh vẽ thêm chữ khác (`CHU[...]` trong 13b, 6, dt-giay, tt-47; `NET_THEM`): chỉ đóng gói đúng các chữ ấy.
4. **Máy phát** `src/scenes/player.ts`. Lớp CSS của bộ vẽ (`.san`, `.mau`, `.nen`, `.chu`, `.bong`…) phải bó trong một lớp gốc `.muc-scene` để không đụng app; đủ biến màu của `.mau`. Phông: cảnh dùng Be Vietnam Pro 700, kiểm tra app có nạp độ đậm này chưa, nếu chưa thì chỉ nạp cùng cảnh.
   - Lúc đứng yên nền trong suốt, nét chữ màu `var(--ink)`; nền cát hiện dần theo lúc chảy và tan dần lúc chảy về. Ở giao diện tối không được loé sáng: chữ sáng màu đổi dần sang mực.
   - `nuong()` (tính trước lò xo) không được khựng màn hình ở chữ nặng: chia nhỏ, hoặc bỏ qua khi cảnh không có món nào lắc. Kết quả hình phải y như gốc. Mục tiêu: máy chậm 6 lần, không đoạn nào chặn quá 100 ms với 210 chữ đã mở.
   - Sửa hành vi bằng cách bọc hoặc kế thừa ở phía app; không sửa khung.js.
5. **Service worker** (`vite-plugin-sw.ts`, `sw-template.js`): chunk cảnh KHÔNG nằm trong danh sách tải sẵn; khi đã xem thì giữ ở kho riêng `hibu-scenes` (đừng để đẩy phông ra khỏi `hibu-assets`).
6. **Kiểm tra:** công cụ so 1498 chữ giữa bản đóng gói và bản gốc (0 khác, 0 lỗi); test nhỏ cho `hasScene`; `npm run build`, `npm test`, `npm run build:desktop` (đích là desktop/renderer, nếu thư mục ấy đang được git theo dõi thì đổi `--outDir` sang thư mục nháp). Báo dung lượng gói chính trước và sau: tăng không quá 2 KB.

## Người B: nút Diễn (CHỈ HanziWriterCanvas.tsx, study.css, tệp mới src/components/SceneStage.tsx, và CSS thẻ học nếu bắt buộc)

1. Trước khi có module của A, tự viết bản giả ở thư mục nháp của mình để dựng giao diện; không tạo tệp trong `src/scenes/`. Khi A xong thì dùng bản thật.
2. `Mode` thêm `'scene'`. Nút Diễn chỉ hiện khi `!ritual && hasScene(hanzi)`. Đổi sang chữ không có cảnh khi đang ở Diễn thì về `display`. Đổi sang chữ có cảnh: về `display` (không tự diễn).
3. Cảnh phủ đúng ô vuông `.st-tianzige`, bo góc theo ô, không đổi kích thước ô, thanh nút hay hàng điều khiển. Mọi thứ bên dưới không xê dịch một pixel nào khi đổi chế độ.
4. Thanh bốn nút: cùng chiều cao, cùng bề ngang như cũ; chữ không bị cắt ở màn 360 px, cả ở thẻ học (`.ls-stroke`, ô 220 px). Con trượt chạy đúng.
5. Hàng điều khiển khi diễn: nút tạm dừng / chạy tiếp và nút diễn lại, dùng `.st-ctl` sẵn có, đúng chỗ của hàng điều khiển hiện nay. Chạm vào cảnh: dừng hoặc chạy tiếp. Hết cảnh: chữ đứng yên, nút thành "Diễn lại".
6. Tải: trong lúc chờ vẫn hiện chữ như chế độ Chữ, không nháy trắng, quá 0,4 giây mới hiện "Đang tải cảnh…". Lỗi: "Chưa tải được cảnh" kèm Thử lại, giống cách của nét. Rê chuột hoặc chạm xuống nút Diễn thì tải trước cũng được, nếu đơn giản.
7. Đang diễn vẫn vuốt đổi chữ được và cuộn trang được bằng ngón tay (cảnh không nuốt cử chỉ). `onBusyChange` chỉ cho Nét và Viết như cũ. Phím tắt cũ không đổi.
8. Trợ năng: `aria-pressed`, tiêu đề nút "Xem mực diễn nghĩa", cảnh `role="img"` có nhãn "Mực diễn chữ X".
9. **Bằng chứng không phá layout:** chụp trước và sau ở 360×640, 390×844, 768×1024, 1440×900, sáng và tối, chế độ Chữ, Nét, Viết; chữ KHÔNG có cảnh phải giống hệt từng pixel, chữ có cảnh chỉ khác ở thanh nút. Chụp cả thẻ học, và cảnh ở vài thời điểm.

## Chung

- Chrome không giao diện: `docs/muc-dien/cong-cu/chrome.cjs`. App chạy bằng `npm run dev -- --port <cổng riêng>`; A dùng 5181, B dùng 5182. Chỉ tắt tiến trình mình mở. Dữ liệu từ API thật chỉ được đọc (GET); không đăng nhập, không bấm gì gửi dữ liệu lên.
- Thư mục nháp riêng: `/tmp/claude-1000/s/063817514659/scratchpad/dienA` và `dienB`.
- Lệnh chậm chia nhỏ, chạy song song vừa phải, mỗi lệnh khoảng một phút.
- Báo cáo dưới 20 dòng: đã làm gì, số đo, chỗ nào chưa chắc. Nói thật chỗ chưa đạt.
