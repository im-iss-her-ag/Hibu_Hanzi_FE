/* Kho hình cho từ ghép (bản xem thử, mục 11 của thiet-ke.md). Mỗi vật là nghĩa của cả từ. */
bosung({
  VAT: {
    tauhoa: ['M-46-34H-12Q-8-34-8-30V-16H22V-34H18V-44H42V-34H38V-15Q50-10 50 4V20H-46Z', F(rr(-38, -26, 20, 20, 3), '$o') + F('M34 20H50L56 32H38Z', '$m') + [-30, -4, 22].map((x) => F(ci(x, 26, 13), '$m', 'stroke="$o" stroke-width="4"') + F(ci(x, 26, 4), '$o')).join('') + K('M-30 26H22', 4), [28, -1, 8, 3.8]],
    dienthoai: [rr(-27, -49, 54, 98, 10), F(rr(-20, -37, 40, 68, 3), '$o') + F(ci(0, 40, 4), '$o') + K('M-6 4Q0 11 6 4', 3.4, '$m') + F(rr(-7, -45, 14, 3.4, 1.6), '$o'), [0, -8, 9, 4, '$m']],
    hopsuabo: ['M-28-16L-15-38V-48H15V-38L28-16V48H-28Z', K('M-28-16H28M-15-38H15', 3) + F('M-22 16Q-11 6 0 16T22 16V42H-22Z', '$o') + F('M-14 26Q-10 20-4 24T-6 34T-14 26ZM8 34Q12 28 17 32T12 39T8 34Z', '$m'), [0, -3, 10, 3.8]],
    maytinh: [rr(-40, -42, 80, 58, 6), F(rr(-33, -35, 66, 44, 3), '$o') + F('M-54 18H54L47 32H-47Z', '$m') + F(rr(-11, 20, 22, 4, 2), '$o') + K('M-7-4Q0 3 7-4', 3.4, '$m'), [0, -17, 12, 4.4, '$m']],
    tulanhto: [rr(-30, -50, 60, 94, 8) + rr(-24, 42, 12, 8, 2) + rr(12, 42, 12, 8, 2), K('M-30-14H30', 4) + K('M20-38V-24M20-4V16', 5) + K('M-6 4V28M-16.4 10 4.4 22M-16.4 22 4.4 10', 3.4), [-4, -32, 10, 4]],
  },
})
/* Từ | chữ thứ nhất, chữ thứ hai lấy cảnh sẵn có | cảnh của cả từ (trống: chỉ cần hai cảnh đứng cạnh nhau) */
const TU = [
  { w: '火车', py: 'huǒchē', hv: 'hoả xa', n: 'tàu hoả', x: 'tauhoa*!~xoc@52,60,84 khoi~len@70,18,24 khoi~len:0.6@44,16,16', t: 'Lửa nhảy vào xe, xe thành đầu tàu đỏ xình xịch nhả khói.' },
  { w: '手机', py: 'shǒujī', hv: 'thủ cơ', n: 'điện thoại di động', x: 'dienthoai*!~rung@60,50,88 M.chi@20,95,48', t: 'Cỗ máy thu nhỏ vừa lòng bàn tay, reo rung bần bật.' },
  { w: '牛奶', py: 'niúnǎi', hv: 'ngưu nãi', n: 'sữa bò', x: 'hopsuabo*!~nhun@60,52,86 M.hut@20,95,48', t: 'Bò với bình sữa gặp nhau, thành hộp sữa tươi mực hút lấy hút để.' },
  { w: '电脑', py: 'diànnǎo', hv: 'điện não', n: 'máy tính', x: 'maytinh*!@50,59,90 tiachop~chop@50,9,14', t: 'Tia chớp đánh vào bộ não, bộ não chạy điện: máy tính.' },
  { w: '飞机', py: 'fēijī', hv: 'phi cơ', n: 'máy bay', x: 'maybay*~luon@50,44,92 may~troi@18,78,24 may~troi:0.6@80,82,20', t: 'Cỗ máy mọc cánh, thế là bay được.' },
  { w: '冰箱', py: 'bīngxiāng', hv: 'băng tương', n: 'tủ lạnh', x: 'tulanhto*!~rung@60,50,92 M.run@20,95,46', t: 'Cái hòm nhốt băng bên trong, mực đứng cạnh cũng run cầm cập.' },
  { w: '书店', py: 'shūdiàn', hv: 'thư điếm', n: 'hiệu sách', x: '', t: 'Sách bên này, quầy hàng bên kia. Hai cảnh đứng cạnh nhau là đủ hiểu.' },
  { w: '东西', py: 'dōngxi', hv: 'đông tây', n: 'đồ vật, món đồ', rieng: 1, x: 'xecho*@62,72,60 hopqua@52,42,20 sach@72,44,20 M.day@20,94,52', t: 'Mua từ đầu đông sang đầu tây, xe chất đầy đủ thứ đồ.' },
  { w: '马上', py: 'mǎshàng', hv: 'mã thượng', n: 'ngay lập tức', rieng: 1, x: 'ngua!~phi@52,62,72 M.cuoingua+khan*@52,54,44 vach@9,60,20', t: 'Đã ngồi trên lưng ngựa thì phóng đi liền, không chờ thêm giây nào.' },
]
