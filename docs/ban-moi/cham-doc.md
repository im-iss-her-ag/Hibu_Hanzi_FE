# Chấm điểm đọc: khảo sát và hướng đi (31/12/2026)

## Kết luận

1. **TinyASR dùng được, nhưng không phải để chấm phát âm.** Nó là mô hình chép lời: cố đoán ra từ có nghĩa, nên đọc sai thanh nó vẫn tự sửa thành từ đúng.
2. **Chấm thanh điệu: dùng bộ đo cao độ app đã có** (`src/voice/`). Nhẹ, không tải thêm gì, và trên giọng mẫu thì chuẩn hơn hẳn.
3. **TinyASR làm việc khác**: nghe người học nói cả từ, cả câu, xem có nói đúng từ đó không. Tải khi cần, khoảng 35 MB, tắt được.
4. **Chấm từng phụ âm, từng vần (zh/z, sh/s, ü/u…)** cần loại mô hình khác, nghe ra pinyin chứ không ra chữ. Đã có một mô hình mở rất đúng hướng nhưng nặng 241 MB. Để giai đoạn sau.

## TinyASR là gì

Của Telegram, mở mã cuối tháng 12/2026. Giấy phép hiện ghi trong kho là Apache 2.0, gồm cả mô hình (vài bài báo ghi GPL-3.0, có vẻ là bản trước khi đổi). Chạy ngay trong trình duyệt, tiếng nói không rời máy. Gói tiếng Trung 35,5 MB.

Hãng tự đo tiếng Trung giản thể: sai 10,0% số chữ trên FLEURS, 13,1% trên Common Voice. Google ML Kit: 20,2% và 26,0%. Apple Speech: 9,2% và 12,2%. Vậy lời khen là có cơ sở, cho việc **chép lời**.

Nó chỉ trả ra chữ và mốc thời gian, **không trả điểm tin cậy hay điểm từng âm**.

## Tôi đã thử

Lấy âm bản ngữ có sẵn trong app ghép thành từ hai chữ: một bản đọc đúng, một bản cố tình sai một thanh.

| | TinyASR | Mô hình pinyin của Kowairo | Bộ đo cao độ của app |
|---|---|---|---|
| Đọc đúng, nhận đúng | 30/48 từ đúng y chữ | 15/16 từ đúng cả hai thanh | 97,6% trong 376 âm lẻ |
| Đọc sai thanh mà **bỏ sót** | **15/48** (trên cùng 16 từ: 7) | 2/16 | 0,8% |
| Một âm lẻ | 1/22 ra đúng âm, còn lại thêm thắt hoặc trống | mới thử 2 | làm tốt |
| Tải về | 35,5 MB + bộ dò tiếng nói 2 MB | 241 MB | 0 |
| Bộ nhớ | khoảng 120 MB | khoảng 1 GB | không đáng kể |
| Mỗi lượt | khoảng 0,9 giây | khoảng 3 giây | khoảng 14 ms |

Ví dụ TinyASR bỏ sót: zhōng **guō** vẫn ra 中国, kāi **huī** vẫn ra 开会, zhōu **mó** vẫn ra 周末. Đó đúng là lỗi người học hay mắc.

**Đọc bảng này cho đúng:**
- Từ được ghép máy từ hai âm rời, không phải người nói liền. Người nói thật có thể khác, cả tốt hơn lẫn xấu hơn.
- 97,6% của app là trên giọng phát thanh viên nữ, và đường mẫu của app vốn rút ra từ loại giọng này nên con số đẹp hơn thực tế. Chưa có giọng người Việt học tiếng Trung.
- Thời gian đo lúc máy đang chạy nhiều việc. Chưa đo trên điện thoại.
- TinyASR còn chọn chữ đồng âm khác (yánsè ra 盐色), nên khi dùng phải so **pinyin**, đừng so chữ.

## Mô hình pinyin đáng theo dõi

[Kowairo](https://github.com/thangldw/kowairo): app mở luyện phát âm cho đúng người Việt, có tiếng Trung. Mô hình nghe ra thanh mẫu, vận mẫu và thanh: [trang mô hình](https://huggingface.co/thangldw/wav2vec2-large-zh-pinyin-tone-ctc), Apache 2.0.

- Tác giả tự đo trên người Pháp học tiếng Trung: bắt được 55% lỗi thanh, báo oan 11%. Tác giả khuyên **đừng để máy làm giám khảo duy nhất**.
- Chưa rõ ràng về bản quyền: mô hình gốc học từ WenetSpeech, dữ liệu này có điều khoản phi thương mại. Nếu app sau này thu tiền thì phải hỏi kỹ trước.
- Muốn đưa lên web phải thu nhỏ, hoặc chạy trên máy chủ của mình (tốn tiền, và tiếng nói rời khỏi máy người dùng).

## Làm gì trong app

### Bước 1: Mực lướt thanh (làm được ngay, không tải thêm)
Giọng người học điều khiển Mực. Cao độ lên thì Mực bay lên, xuống thì lặn xuống, theo thời gian thực. Đường thanh mẫu là một dải sóng: đọc đúng thì Mực lướt trọn con sóng, sai thì thấy ngay lệch ở đâu. Ví dụ thanh 3 mà không xuống đủ sâu thì Mực không chạm được viên ngọc dưới đáy.
- Dùng lại `src/voice/engine` và `src/voice/scoring`, đã có sẵn lời nhắc như "xuống thấp hơn nữa".
- Đặt ở: cuối bài học (1 đến 2 chữ, bỏ qua được), trang chữ, và mục luyện trong Ôn.
- Từ hai chữ: tách thành hai âm rồi chấm từng âm. **Chưa có**, cần viết. Phải tính biến điệu (nǐ hǎo đọc thành ní hǎo, 不 và 一).

### Bước 2: Nói cho Mực nghe (TinyASR, tải khi người học bật)
Nói cả từ hoặc câu ngắn, Mực nghe được từ nào thì từ đó sáng lên. Cách chấm: đổi chữ nghe được ra pinyin, so với đáp án bỏ qua thanh; thanh do bước 1 chấm.
- Chỉ kết luận "Mực nghe ra…", không ghi điểm số cho phụ âm.

### Bước 3: Chấm từng âm
Chỉ làm khi đã có giọng thật để đo.

### Cách cho điểm
- Ba mức: **Chuẩn rồi · Gần đúng · Thử lại**, kèm đúng một lời nhắc. Không ghi "87 điểm": máy không chính xác tới mức đó.
- Máy nghe không rõ (ồn, quá nhỏ, quá ngắn) thì nói là chưa nghe rõ, không tính là sai.
- Điểm đọc **không** ảnh hưởng lịch ôn chữ và không chặn bài.
- Không lưu, không gửi tiếng nói đi đâu.

## Cần khảo sát trước khi tin vào điểm

Khoảng 10 người Việt đang học, nam và nữ, mỗi người đọc 40 từ: 20 từ dễ, 20 từ hay sai (zh/z, sh/s, ch/c, j/q/x, ü, thanh 2 với 3, thanh 1 với 4). Một đến hai người giỏi tiếng Trung nghe và ghi đúng/sai từng âm. Rồi cho cả ba bộ máy chấm đúng số đó. Đạt khi **báo oan dưới 5%**: khen nhầm thì chưa sao, chê nhầm người đọc đúng thì họ bỏ app.
Trước khi thu tiếng ai thì phải xin phép người đó và nói rõ dùng để làm gì.

## Nguồn

[TinyASR](https://github.com/dkaraush/tinyasr) · [mô hình TinyASR](https://huggingface.co/TelegramMessenger/TinyASR) · [Kowairo](https://github.com/thangldw/kowairo) · [mô hình pinyin](https://huggingface.co/thangldw/wav2vec2-large-zh-pinyin-tone-ctc). Mã và kết quả thử để ở thư mục tạm `scratchpad/asr/`, sẽ mất khi máy dọn dẹp.
