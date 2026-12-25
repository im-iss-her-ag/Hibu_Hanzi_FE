# Hibu Hanzi — Hệ thiết kế "Mực & Giấy"

> Token nằm ở `src/styles/tokens.css` (nạp đầu tiên, không khai báo lại biến ở file khác). File này là nguồn sự thật cho giao diện; DESIGN.md là tài liệu sản phẩm/kiến trúc.

## 1. Ý tưởng

Người Việt học chữ Hán bằng **vở tập viết ô mễ tự, mực đen, dấu son đỏ**. App là cuốn vở đó, được làm lại cho màn hình:

- **Giấy dó** làm nền (ấm, không trắng chói), **mực** cho chữ, **son đỏ** chỉ dùng cho dấu ấn: thương hiệu, âm Hán Việt của chữ đang học, hành động chính, thứ đang được chọn. Ngoại lệ: trong bài kiểm tra, đỏ đã có nghĩa là *sai*, nên ô đang chọn dùng viền mực.
- **Ô mễ tự** là motif chủ đạo: khung chữ lớn, và lặp lại tinh tế ở ô thành phần, ô trong danh sách.
- **Chiết tự là ngôi sao.** Phép cộng 女 + 子 = 好 nằm ngay cạnh (hoặc ngay dưới) chữ, không phải một panel phụ.
- **Mẹo nhớ là câu người ta nhớ nhất**, được dàn như một đoạn văn trong sách: serif, cỡ đọc, dòng ngắn, không đóng hộp.
- **Pinyin tô màu theo thanh điệu** (xanh dương/lục/hổ phách/tím/xám). Đây là trợ giúp học thật, không phải trang trí.
- **Hán Việt là điểm khác biệt của sản phẩm**, nên ở màn học nó là dòng nổi nhất sau chữ Hán: đứng **trên** pinyin, serif (Noto Serif) đậm, in hoa, màu son. Ở danh sách, tìm kiếm, từ ghép thì Hán Việt dùng serif in hoa màu mực.

Cảm giác cần đạt: yên tĩnh, có chủ đích, như một cuốn từ điển in đẹp, có hai người bạn nhỏ sống trong đó (mục 5b). Không gradient trang trí, không glow, không card lồng card, không viền màu một bên, không nhãn nhỏ đội đầu tiêu đề, không emoji.

## 2. Token (tóm tắt, chi tiết ở tokens.css)

| Nhóm | Token |
|---|---|
| Nền | `--paper` (app), `--paper-2` / `--surface-sunken` (vùng lõm), `--sheet` / `--surface-1` (trang, modal), `--surface-2` (menu, thanh nổi) |
| Chữ | `--ink`, `--ink-2`, `--ink-3` (meta, ≥4.5:1 trên mọi nền), `--ink-4` (disabled, placeholder) |
| Kẻ | `--rule` (hairline, khung ô chữ), `--rule-strong` (viền input), `--grid` (đường kẻ ô mễ tự) |
| Nhấn | `--seal`, `--seal-soft`, `--seal-line`, `--seal-ink` |
| Thanh điệu | `--tone-1..5` + `--tone-1-soft..5-soft`; class `.py.t1..t5`; dùng `pinyinSyllables()` / `toneOf()` trong `src/utils/tone.ts` |
| Ngữ nghĩa | `--etymology` (nguồn gốc), `--mnemonic` (mẹo nhớ) |
| Font | `--font-ui` Be Vietnam Pro · `--font-display` Noto Serif · `--font-han` Noto Serif SC · `--font-han-brush` Ma Shan Zheng |
| Cỡ chữ | `--text-xs` 11 · `sm` 12.5 · `md` 14 · `lg` 16 · `xl` 20 · `2xl` 28 · `3xl` 40 |
| Khoảng cách | `--space-1..8` = 4 8 12 16 24 32 48 64 |
| Bo góc | hình dạng nói lên vai trò: `--radius-lg` 24 / `xl` 28 (trang, dialog) · `md` 16 (card, ô chữ, ô thành phần, menu) · `sm` 10 · `xs` 6 (tag, kbd) · `pill` (nút, chip, segmented, tab bar) · `round` (nút icon tròn) |
| Chiều cao | `--control-h` 36, `--control-h-sm` 30, `--touch` 44 (con trỏ thô tự nâng lên 44/36) |
| Độ nổi | `--e1` (trang, card) · `--e2` (hover) · `--e3` = `--shadow-float` (chỉ cho thứ nổi: popover, modal, drawer, tab bar). Tách lớp bằng bóng HOẶC viền, không cả hai |
| Chuyển động | `--ease`, `--ease-out`, `--dur-1` 120 · `--dur-2` 200 · `--dur-3` 320 · `--dur-4` 450 (trần) |
| Layout | `--header-h` 56 (điện thoại 52), `--rail-w` 300, `--content-max` 980, `--nav-h` 64, `--tabbar-h` 60 + `--tabbar-gap` 8 = `--tabbar-space` |

Tiện ích: `.label` (nhãn nhóm nhỏ in hoa, chỉ khi nó chính là tiêu đề), `.py.tN`, `kbd`/`.kbd`.

## 3. Bố cục và responsive

Ba mốc: **Desktop ≥ 1200**, **Tablet 768–1199**, **Mobile < 768** (điện thoại nằm ngang dùng vỏ điện thoại). Phải đẹp ở *mọi* độ rộng giữa các mốc (thử 1440, 1280, 1100, 900, 768, 600, 390, 360), cao 900 → 640.

### Desktop ≥ 1200
```
┌ Header 56 ──────────────────────────────────────────────────────────────────┐
│ ■漢 Hibu Hanzi  [Truyền thống|Flashcard]  [⌕ Tìm…  Ctrl K]   Hôm nay  Ôn tập  Sổ tay  ⋯ │
├ Rail 300 ─────────┬ Main (cuộn) ────────────────────────────────────────────┤
│ Kho chữ           │  ┌ Sheet (max 980) ─────────────────────────────────┐   │
│ HSK 1..6  Bộ thủ  │  │ HSK 1 · 17/300 · 6 nét      Lưu · Đã thuộc · Ôn tập │   │
│ [lọc trong cấp…]  │  │ ┌──────────┐  HẢO   Hán Việt   [Đồng âm]         │   │
│ lưới ô chữ        │  │ │    好    │  hǎo  🔊  Chậm  Nói thử             │   │
│                   │  │ │  (ô mễ)  │  tốt, hay                           │   │
│                   │  │ └──────────┘  Chiết tự   [女] + [子] = [好]        │   │
│                   │  │ [Chữ|Nét|Viết] Cách đọc khác: hào HIẾU …          │   │
│                   │  │ Mẹo nhớ (1.2fr)            Nguồn gốc (1fr)        │   │
│                   │  │ Cách dùng · Từ ghép                               │   │
│                   │  └───────────────────────────────────────────────────┘   │
│                   │        ‹ Trước   ⤮ Ngẫu nhiên (Space)   Tiếp ›           │
└───────────────────┴──────────────────────────────────────────────────────────┘
```
- **Không có cột phải.** Một luồng đọc từ trên xuống.
- Ở 1440×900, chữ + Hán Việt + pinyin + nghĩa + phép chiết tự nằm trọn trên màn hình đầu.
- Phép cộng xuống dòng theo cặp "dấu + ô" khi có 4–5 thành phần.

### Tablet 768–1199
- Rail thành **drawer trượt từ trái** (scrim; Esc, bấm ngoài, chọn chữ để đóng; phím `L`).
- Sheet một cột khi < 720px nội dung, hai cột (chữ | thông tin) khi rộng hơn.

### Mobile < 768
- Header 52: logo · [Truyền thống|Flashcard] · ⌕ · ⋯.
- **Tab bar nổi** ở đáy: Hôm nay · Học · Ôn tập · Kho chữ (danh sách chữ là tab Kho chữ, không phải bottom sheet).
- Màn chữ có thêm hàng nhỏ ‹ · vị trí · ⤮ · › trên tab bar, ngăn bằng một đường kẻ: nội dung cuộn **dưới** đường đó.
- Thứ tự: meta · ô chữ · Chữ|Nét|Viết · HÁN VIỆT · pinyin + loa · nghĩa · hành động (Lưu, Đã thuộc, Ôn tập, Từ HSK) · chiết tự · cách đọc khác · mẹo nhớ · nguồn gốc · cách dùng · từ ghép.
- **Màn đầu thuộc về chữ:** ô chữ co theo chiều cao (`min(100vw - 136px, 300px, 100dvh - 434px)`, tối thiểu 176) để ở 390×700 thấy trọn chữ, Hán Việt, pinyin, nghĩa; ở 360×640 cũng vậy.
- Nút điều khiển nét (chế độ Nét/Viết) đứng **hai bên ô chữ**, trạng thái nằm trong mép trên của ô: không chừa dải trống, đổi chế độ không làm nội dung nhảy.
- Không bao giờ có thanh cuộn ngang; chip cấp độ xếp lưới, không cắt. Vùng chạm ≥ 44px.

## 4. Thành phần

### Nút
- Dạng viên (`--radius-pill`); nút chỉ có icon dạng tròn.
- Chính: nền `--seal`, chữ `--seal-ink`, `--e-seal`. **Tối đa một nút chính trên màn hình** (màn chữ: Tiếp).
- Phụ: nền `--surface-1` + `--e1`, hoặc nền lõm `--surface-sunken`. Ghost: không nền, hover `--hover`.
- Icon: 36 (chạm 44), có `aria-label` + `title` kèm phím tắt.
- Trạng thái: hover đổi nền, nhấn co `--press-scale` (0.96), focus-visible viền son 2px, disabled `--ink-4`.
- Không dùng `transition: all`; chỉ chuyển màu, nền, viền, bóng, opacity, transform/scale.
- Nút cùng hàng cùng chiều cao.

### Segmented control
- Rãnh viên nền lõm, ô đang chọn là miếng nổi (`--surface-1` + `--e1`) trượt theo lựa chọn.

### Ô chữ (tianzige)
- Vuông, viền 1px `--rule`, bo `--radius-md`, đường chéo + chữ thập nét đứt `--grid`. Chữ bằng `--font-han` (brush khi chọn "Thành phần").

### Ô thành phần (chiết tự)
- Ô nền lõm bo 16, chữ 48px, Hán Việt serif đậm, pinyin, nghĩa; vai trò ("Bộ thủ", "gợi nghĩa", "gợi âm") là chữ nhỏ có màu, không đóng viên. Ô kết quả nền `--seal-soft`.

### Modal / drawer / popover
- Nền `--sheet`, `--radius-lg`, `--shadow-float`, scrim `--scrim`. Header 52: tiêu đề + nút đóng. Esc, bấm scrim, trả focus. Điện thoại: thành sheet từ đáy hoặc toàn màn hình.

### Lỗi và trạng thái rỗng
- `src/errors` và `ShellStates.tsx`: một chữ Hán nói lên chuyện gì xảy ra, lời của mình, một hành động. Không để lộ lỗi hệ thống.

## 5. Chuyển động
Hai nhịp, không trộn:

- **Nhịp êm (mặc định):** hover 120ms, đổi trạng thái 200ms, drawer/sheet 240ms, dùng `--ease-out`, không nảy. Khi mở chữ mới: trang trượt nhẹ theo hướng đi, phép chiết tự ghép lại từ trái sang phải, xong trong ≤ 450ms.
- **Nhịp vui (`src/motion/play.css`):** được nảy (`--spring-pop`, `--spring-soft`), **chỉ** cho nhân vật, phản hồi đúng/sai và lúc hoàn thành. Dùng `.pl-pop` (đúng), `.pl-no` (sai), `.pl-arrive` (vật mới xuất hiện, lệch nhịp bằng `--i`).

Hiệu ứng gọi bằng code nằm ở `src/motion/fx.ts`: `inkBurst` (tia mực), `flyGlyph` (chữ bay tới đích), `morphGlyph` (chữ trong ô phóng thành chữ lớn), `flipChildren` (các ô trượt về chỗ mới). Tất cả tự dọn, không nhận chạm, không chặn thao tác.

- Chỉ chạy `transform`, `translate`, `scale`, `rotate`, `opacity`, `clip-path`.
- Chuyển động không bắt người học chờ: chạm giữa chừng vẫn tính, đúng một lần. Vì vậy **không dùng View Transitions API** (nó nuốt mọi cú chạm tới khi chạy xong).
- `prefers-reduced-motion`: bỏ di chuyển và vòng lặp, giữ đổi màu, hiện/ẩn.
- Âm thanh ở `src/motion/sfx.ts`: tổng hợp, không tải file, không phát trước lần chạm đầu, tắt được trong menu ⋯ (`src/motion/prefs.ts`).

## 5b. Nhân vật (`src/mascot`)
Kế hoạch đầy đủ: `docs/ke-hoach-muc-song.md`. Cả họ nhà Mực: `docs/vu-tru-muc.md`.

**Mực** là con mực hoạt hình, cũng là mực viết, và là điểm nhấn của sản phẩm. **Son** là con dấu, chỉ xuất hiện khi xong một việc, qua `<Finale kind>` (lời phê ở `marks.ts`, luôn kèm âm Hán Việt).

- **Một hình gốc** (`shape.ts`). Biểu cảm chỉ thay mắt, mí, mày, miệng, tay. Không vẽ lại thân, không làm cho giống mực thật. Đồ đội và đồ cầm: mảng phẳng, tối đa ba màu, đọc được ở 60px.
- **Một con duy nhất.** Màn hình nào cần Mực thì đặt một *chỗ ngồi* (`<MucSeat>`), không vẽ `<Muc>` trực tiếp. Chỗ ngồi mới nhất có Mực; đổi chỗ thì nó tự bơi sang.
- `ink` 0..1 là mức mực trong thân, là **thanh tiến độ ngày**, giống nhau ở mọi màn hình. Giao diện tối thì Mực đổi sang màu sáng. Chỗ ngồi ngoài Hôm nay và góc màn hình lấy `ink` và mũ lễ từ `useDress()` (`session/useDress.ts`), để Mực không đổi hình khi bơi sang.
- Hai mức tải: `Muc.tsx`, `seat.tsx`, `seats.ts`, `bus.ts` nằm trong lần tải đầu; mọi thứ trong `soul/` tải sau. File của lần tải đầu chỉ được `import type` từ `soul/`.
- Không che chữ, nút, hay vùng đang đọc. Khi đang bay thì không nhận chạm, trừ lúc có thể chụp lại.
- **Diễn:** nhún lấy đà, giãn khi bay, bẹp khi chạm, khựng một nhịp rồi mới phản ứng. Trò nào lặp quá nhiều là hết vui: phải giới hạn tần suất.
- **Giọng:** xưng "mình", gọi "bạn", ngắn, đanh đá mà thương. Ghẹo thói quen (học ít, học khuya, ngắm một chữ quá lâu), không ghẹo năng lực, ngoại hình, tiền bạc. Số nào nói ra cũng là số thật. Ghẹo xong có lối ra. Trả lời sai thì Mực đứng về phía người học. Không dọa mất chuỗi.
- **Dẫn đường** (`tour/`): nút được chỉ mang thuộc tính `data-tour`. Thêm một bước là thêm một dòng ở `steps.ts`; bước nào không thấy nút trên màn hình thì tự bỏ qua.
- **Họ Mực** (`cast/`): mỗi con mực sinh ra từ một chữ Hán. Ai cũng gặp được ngay; viết tên nó thì có dấu son. Cùng một thân, khác nhau ở *một* món nhận dạng, *một* mặt ruột, vài con số chỉnh mặt (`cast/look/`), giọng nói (`cast/voice/`) và trò riêng (`cast/trick/`). Mỗi vực có hai file trong từng thư mục: `r<vực>` cho tám người đầu, `x<vực>` cho hai người đậm nhất; `fileOf(id)` cho biết ai ở đâu. Tô đen ở 60px vẫn phải nhận ra. Dấu son và bậc thân nằm ở `cast/unlock.ts`; bài soát trùng và soát lời nằm trong `npm test` (`REALM=4 npm test` chỉ soát một vực, `FILE=x4` chỉ soát hai người).
- **Việc học dùng để mở khoá** mà lịch sử ôn không ghi (viết xong chữ, mở Đồng âm, xem chiết tự, đọc ví dụ) đi qua `tellMuc({ type: 'did', … })` và được đếm ở `cast/deeds.ts` (`hibu_deeds_v1`, chỉ tăng). Ném trúng mép màn hình là `hit`, đặt nhẹ xuống đáy là `laid`.
- **Truyện** *Mực Mất Chữ*: lời ở `cast/book/story.ts`, cảnh ở `scenes.tsx`. Mỗi lúc một người trên sân khấu, câu dài nhất 100 ký tự. Không hồi nào trước hồi 8 được lộ mảnh của chữ 墨. Hồi nào cũng diễn trên một sân khấu chung (`Play.tsx`).
- **Ngoại truyện:** `cast/book/tale/t<vực>.ts`, mỗi truyện hai người, câu tiếng Trung chỉ dùng chữ HSK 1 đến 3, pinyin ghi theo từ điển (不 luôn là bù, 一 luôn là yī) cho khớp với cả app. `tale.test.ts` soát chuyện này.
- **Năm sắc mực:** `html[data-ink="1..5"]` đổi màu thân của riêng Mực (`soul/rig.css`), chọn trong Sổ sau khi gặp Cầu Vồng.
- **Ngoặc kép trong lời** là “ ”, không dùng " " hay « ».
- Ai đang ngồi ghế: `useSeated()` (`seats.ts`). `null` là Mực, `undefined` là đang tải: lúc ấy không nói gì, đừng để Mực nói thay. Nút là nhân vật thì mang tên nhân vật. Tour luôn do Mực dẫn.
- App báo chuyện vừa xảy ra bằng `tellMuc()` (`bus.ts`); không phần nào của app phụ thuộc vào việc Mực có nghe hay không.

## 5c. Xứ Mực (`src/world`)
Kế hoạch và kết quả: `docs/xu-muc.md`.

- **Đơn vị:** cảnh cao 900, đất rộng 3000; một đơn vị là `--u` px. Mặt đất ở khoảng y = 740. Vật mới đặt theo đơn vị này, không đặt theo px.
- **Màu cảnh** là `--c1…--c9` đổi theo buổi. Trong cảnh dùng lớp `.lit`, nên mực luôn đen dù app ở nền tối; thanh nút và thẻ thì theo giao diện của app.
- **Nút nổi trên cảnh:** `wd-pill` (có chữ), `wd-round` (chỉ hình, phải có `aria-label`), thanh `wd-dock` ở đáy. Màn hình thấp dưới 480 px thì thanh đáy chỉ còn hình.
- **Một lúc một tấm thẻ.** Mở bằng bàn phím thì tiêu điểm vào thẻ, đóng thì về chỗ cũ. Các nút đứng trước cảnh trong thứ tự Tab.
- **Đông mà không rối:** đồ trang trí ngày lễ tối đa bốn món một vực, đứng sau lưng người đi lại.
- **Nặng thì để sau:** mỗi vực, mỗi trò, sự kiện, ảnh, tiếng là một gói riêng, chỉ tải khi dùng tới.

## 6. Bề mặt trình duyệt
Selection màu son nhạt, caret và checkbox màu son, thanh cuộn mảnh `--rule-strong`, số đếm dùng `tabular-nums`.

## 7. Ngôn từ
- Tiếng Việt ngắn, viết hoa chữ đầu câu: "Kho chữ", "Ngẫu nhiên", "Cách đọc khác", "Chiết tự", "Nguồn gốc", "Mẹo nhớ", "Từ ghép".
- Tooltip ghi phím: "Ngẫu nhiên (Space)".
- Trạng thái rỗng có câu hướng dẫn và một hành động.

## 8. Tiêu chí nghiệm thu
1. Đúng token, không hard-code màu/bo góc/khoảng cách ngoài thang.
2. Đẹp ở mọi cỡ ở mục 3; không tràn, không cắt chữ, không phần tử lệch trục. Kiểm trên **bản build production**, không chỉ dev.
3. Sáng và tối đều đạt tương phản ≥ 4.5:1.
4. Dữ liệu khó: chữ đa âm (着 得 行 长), nghĩa rất dài, chữ 0/1/4/5 thành phần, không từ ghép, danh sách rỗng khi lọc.
5. Bàn phím: Tab đúng thứ tự, focus thấy được, phím tắt cũ vẫn chạy.
6. Không lỗi console, `npx tsc --noEmit` sạch, `npm test` qua.
