# Tốc độ (31/12/2026)

`src/scenes/` và `scripts/vite-plugin-scenes.ts` đã chuyển cho người làm buổi diễn, tôi không sửa nữa. **Không có thay đổi bắt buộc nào chờ áp ở hai chỗ đó.** Đọc mục "Dặn người làm buổi diễn" ở cuối.

## Diễn: trước và sau

Số giữa / số lớn nhất (ms), 8 chữ 爸猫水跳很好发急, từ lúc bấm tới lúc cảnh sẵn sàng. "Điện thoại" = CPU chậm 4 lần, 1,6 Mbps, trễ 150 ms. Máy lúc đo đang bận (tải 6 đến 17). Số "sau" lấy trên bản dựng trước khi bàn giao `src/scenes`.

| Cấu hình | Trước | Sau |
|---|---|---|
| Đúng cấu hình đề (mở trang mạng nhanh, rồi bóp mạng và bấm): máy bàn | 158 / 380 | **18 / 80** |
| Đúng cấu hình đề: điện thoại | 1756 / 2182 | **49 / 93** |

Cấu hình khắt khe hơn: **mạng chậm ngay từ lúc mở trang**, app đã nằm trong bộ đệm, HTTP/2.

| Điện thoại, mạng chậm từ đầu | Trước | Sau |
|---|---|---|
| Chưa xem cảnh nào, đứng 1 s | 1781 / 2127 | 1009 / 1714 |
| Chưa xem cảnh nào, đứng 3 s | 1648 / 2034 | **45 / 80** |
| Đã xem cảnh khác (bộ máy có sẵn), đứng 1 s | 1183 / 1538 | 528 / 1130 |
| Đã xem cảnh khác, đứng 2 s | 1204 / 1492 | **55 / 297** |
| Đã xem cảnh khác, bấm ngay | 2092 / 3609 | 1380 đến 1550 / 1960 đến 2025 |

CPU chậm 4 lần, mạng nhanh, đứng 1 s: 443 → 90. Bấm lại (Chữ → Diễn): khoảng 20.

**Đích "dưới 100 ms sau 1 giây": đạt ở cấu hình đề, chưa đạt khi mạng chậm ngay từ đầu.** Một cảnh cần tải 110 KB (đã có bộ máy) tới 180 KB (chưa có), riêng tải đã 0,6 đến 1 s, lại phải chia đường truyền với phông chữ Hán của trang. Muốn hơn nữa phải cắt tệp cảnh theo từng chữ (hiện tải cả nhóm), việc đó lớn, chưa làm.

Một lần trong 24 lượt "bấm ngay" không ra cảnh sau 30 s; chạy lại 16 lượt và 108 lần bấm ngẫu nhiên đều ra. Bộ đo hay gặp `ERR_NETWORK_CHANGED` nên tôi nghi do mạng máy, chưa chứng minh được.

## Vụ 发 3630 ms

Không phải lỗi app. Chrome ẩn mất 1 đến 3 s dò proxy ở yêu cầu đầu (netlog: `PROXY_RESOLUTION_SERVICE_WAITING_FOR_INIT_PAC` 2983 ms). **Ai đo bằng Chrome ẩn thì thêm `--no-proxy-server`**, không thì số đo lúc đúng lúc sai.

## Đã sửa

- `src/scenes/player.ts`: dựng sẵn cảnh ngoài màn hình, việc nhỏ 8 ms, nhường thao tác và nhường cảnh đang chạy; giữ 3 cảnh (bấm lại là có ngay); chờ phông tối đa 300 ms sau khi bấm (trước là 3 s), thêm `font-display: swap`. Nếu phông về chậm hơn 300 ms, bong bóng đo bằng phông thay thế (rộng chênh vài phần trăm).
- `src/scenes/index.ts`: `prepareScene(hanzi, { strokes?, signal? })`, `preloadScene(hanzi?)`. Bật tiết kiệm dữ liệu hoặc mạng 2G thì không làm trước gì.
- `src/scenes/chunk.ts`, `virtual.d.ts`, `scripts/vite-plugin-scenes.ts`: bộ vẽ được xin cùng lúc với trình chạy, đỡ một lượt mạng.
- `HanziWriterCanvas.tsx`, `StudioCenter.tsx`, `App.tsx`: mở trang chữ là chuẩn bị cảnh; xong mới tải tệp của chữ kế; đang Viết thì không làm; các hộp thoại tải trước lùi lại.
- `utils/speech.ts`, `utils/busy.ts` (mới): việc tải 2 MB âm thanh nền chờ cảnh tải xong.
- `utils/search.ts`: nhớ kết quả bỏ dấu (phần này từ ~110 còn ~50 ms mỗi phím trên CPU chậm).

JS lúc mở đầu: +0,5 KB. Sau khi app rảnh tải thêm khoảng 70 KB (bộ máy cảnh và phông bong bóng).

## Đã kiểm (trước khi bàn giao)

- `so-app.cjs`: 1500 chữ, khác 0, lỗi 0.
- `npm test`: 168/168. `vite build`: đạt.
- `npx tsc --noEmit`: lúc 12:43 còn **7 lỗi, đều ở `src/tour/stage/Scene.tsx`** đang viết dở (cần `bare`, `holdAt`, `speed`…), nên `npm run build` dừng ở bước đó. Phần của tôi không lỗi. Cần chạy lại cả ba khi ghép xong.
- Lật 60 chữ liên tục, diễn 64 lần: không sót cảnh, bộ nhớ đứng yên (cảnh giữ sẵn tốn khoảng 1 MB). Mất mạng rồi Thử lại: chạy. Có service worker, mất mạng, tải lại: diễn được. Giảm chuyển động, tiết kiệm dữ liệu: đúng.
- Không build đè `dist/`, cổng 5203 vẫn là bản cũ. Các cổng đo của tôi đã tắt.

## Chưa thử

Điện thoại thật; Safari, Firefox (Safari không có `scheduler.postTask`, dựng sẵn chậm hơn); Cloudflare thật (brotli, tệp nhỏ hơn khoảng 12%); bản desktop và widget; màn Học cũ (`LearnStep`).

## Phần còn lại của app (390×844, CPU chậm 4 lần, máy đang bận)

| Việc | Số đo | Ghi chú |
|---|---|---|
| Mở lần đầu, mạng nhanh | chữ đầu 0,4 s, khối lớn nhất 2,2 s | 762 KB, trong đó phông 340 KB |
| Sang Kho chữ lần đầu | 0,6 đến 1,3 s | chưa sửa: ~2200 phần tử, đo bố cục (`useSlidingIndicator`), canvas trong `TonePinyin` |
| Sang Kho chữ lần sau | ~190 ms | |
| Cuộn Kho chữ | mượt, 0/88 khung quá 32 ms | |
| Sang Học / chữ kế | 165 / 107 ms | |
| Mở Tìm kiếm, Ôn tập, Hôm nay, Flashcard | dưới 100 ms | Flashcard chỉ đo việc dài nhất khi mở |
| Gõ tìm kiếm | 190 đến 440 ms mỗi phím (đo trước khi sửa) | còn lại là vẽ 60 dòng kết quả và `scrollIntoView`; nên hiện 30 dòng, dùng `useDeferredValue` |

Đáng làm nhất ở bản mới: **bớt phông chữ Hán tải lúc mở trang** (vài trăm KB), và danh sách dài dùng `content-visibility: auto`.

## Thư viện chuyển động: không thêm thư viện

**Chọn CSS + WAAPI + View Transitions.** 0 KB, chạy thẳng trên cảnh SVG sẵn có, và `react` 19.3.1 đang cài đã có `<ViewTransition>`.

- Nền nhiều lớp: 3 đến 4 lớp, chỉ đổi `transform`/`opacity`; cuộn lệch tốc độ bằng `animation-timeline: scroll()` bọc trong `@supports`.
- Nhân vật đi lại: WAAPI, `offset-path`. Chuyển màn: `<ViewTransition>` (phải tự tắt khi giảm chuyển động, React không tự làm). Hạt bay: `src/motion/fx.ts` sẵn có.
- Sau này cần lò xo hay kéo thả thì thêm `motion/mini` (3 KB).

| Lựa chọn | gzip đo được | Giấy phép | Ghi chú |
|---|---|---|---|
| CSS/WAAPI/View Transitions | 0 | chuẩn web | **chọn**. [View Transitions: Baseline 2025](https://developer.mozilla.org/en-US/docs/Web/API/Document/startViewTransition), [scroll timeline: Baseline 2026](https://developer.mozilla.org/en-US/docs/Web/CSS/Reference/Properties/animation-timeline) (máy cũ không có) |
| Motion 15 | mini 3 KB; LazyMotion 43 KB; đầy đủ 61 KB | MIT, React 19 | tốt, [chưa cần](https://motion.dev/docs/react-reduce-bundle-size) |
| GSAP 3.15 | 28 KB; kèm ScrollTrigger, MotionPath 53 KB | [miễn phí nhưng giấy phép riêng](https://gsap.com/standard-license), Webflow có quyền đổi | mạnh về chuỗi dài; cảnh đã có bộ vẽ riêng |
| PixiJS 8 | ~182 KB | MIT | phải vẽ lại hoặc chụp cảnh SVG thành ảnh |
| Rive | JS 100 KB + wasm 1 MB (bản lite 388 KB) | runtime MIT; [bản miễn phí xuất kèm màn hình Rive](https://rive.app/docs/account-admin/pricing.md) | phải vẽ lại trong trình soạn của họ |
| Lottie | 48 KB; dotlottie 13 KB + wasm 491 KB | MIT | cần tệp hoạt hình riêng, không dùng được cảnh sẵn có |

Cỡ đo bằng esbuild + gzip, không tính React. Tốc độ trên điện thoại của các thư viện chưa đo.

## Dặn người làm buổi diễn

- Màn bài học: gọi `prepareScene(chữKế)` ngay khi cảnh hiện tại bắt đầu. Tệp được tải trong lúc đang diễn, còn **dựng thì đợi tới khi không cảnh nào đang chạy** (để không giật).
- Cảnh đã `destroy()` được **dùng lại**: thứ gì đổi trên SVG (giấu nền, giấu bong bóng) phải đặt lại lúc `mountScene`. Bộ đệm khóa theo chữ, nên tùy chọn mới (`bare`, `fromScene`) áp lúc gắn và chạy, đừng áp lúc dựng.
- `holdAt` mà dừng vòng khung hình thì gọi `stop()` (nó gỡ khỏi danh sách "đang chạy"), không thì cảnh kế không được dựng.
- Sửa xong chạy lại `node docs/muc-nhan-vat/cong-cu/so-app.cjs`.

Bộ đo: `/tmp/claude-1000/s/063817514659/scratchpad/toc-do/` (`orig.cjs`, `do3.cjs`, `serve.cjs`, `stress.cjs`, `app.cjs`).
