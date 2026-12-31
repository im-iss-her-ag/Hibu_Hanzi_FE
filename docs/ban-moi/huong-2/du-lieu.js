/* Nội dung thật: âm, nghĩa, từ ghép lấy từ từ điển của app (bundle.json). */
window.TU_DIEN = {
  爸: { py: 'bà', hv: 'ba', n: 'bố, cha', am: 'ba4', tu: ['爸爸', 'bà ba', 'bố, ba'] },
  妈: { py: 'mā', hv: 'ma', n: 'mẹ', am: 'ma1', tu: ['妈妈', 'mā ma', 'mẹ, má'] },
  哥: { py: 'gē', hv: 'ca', n: 'anh trai', am: 'ge1', tu: ['哥哥', 'gē ge', 'anh trai'] },
  姐: { py: 'jiě', hv: 'thư', n: 'chị gái', am: 'jie3', tu: ['姐姐', 'jiě jie', 'chị gái'] },
  弟: { py: 'dì', hv: 'đệ', n: 'em trai', am: 'di4', tu: ['弟弟', 'dì di', 'em trai'] },
  妹: { py: 'mèi', hv: 'muội', n: 'em gái', am: 'mei4', tu: ['妹妹', 'mèi mei', 'em gái'] },
  猫: { py: 'māo', hv: 'miêu', n: 'con mèo', am: 'mao1' },
  狗: { py: 'gǒu', hv: 'cẩu', n: 'con chó', am: 'gou3' },
  鱼: { py: 'yú', hv: 'ngư', n: 'con cá', am: 'yu2' },
  鸟: { py: 'niǎo', hv: 'điểu', n: 'con chim', am: 'niao3' },
  马: { py: 'mǎ', hv: 'mã', n: 'con ngựa', am: 'ma3', tu: ['马路', 'mǎ lù', 'đường cái'] },
  天: { py: 'tiān', hv: 'thiên', n: 'trời; ngày', am: 'tian1', tu: ['天气', 'tiān qì', 'thời tiết'] },
  日: { py: 'rì', hv: 'nhật', n: 'mặt trời; ngày', am: 'ri4', tu: ['生日', 'shēng rì', 'sinh nhật'] },
  月: { py: 'yuè', hv: 'nguyệt', n: 'mặt trăng; tháng', am: 'yue4', tu: ['月亮', 'yuè liang', 'mặt trăng'] },
  雨: { py: 'yǔ', hv: 'vũ', n: 'mưa', am: 'yu3', tu: ['下雨', 'xià yǔ', 'trời mưa'] },
  雪: { py: 'xuě', hv: 'tuyết', n: 'tuyết', am: 'xue3', tu: ['下雪', 'xià xuě', 'tuyết rơi'] },
  家: { py: 'jiā', hv: 'gia', n: 'nhà' }, 爷: { py: 'yé', hv: 'gia', n: 'ông nội' }, 奶: { py: 'nǎi', hv: 'nãi', n: 'bà nội' }, 我: { py: 'wǒ', hv: 'ngã', n: 'tôi' },
  你: { py: 'nǐ', hv: 'nễ', n: 'bạn' }, 他: { py: 'tā', hv: 'tha', n: 'anh ấy' },
}

/* Ba phần phim dựng đủ. Mỗi phần một màu, một không khí; cast là các diễn viên đứng trên sân khấu:
   nv: nhân vật có sẵn trong bộ, x: chỗ đứng theo bề ngang (0–1), y: lùi lên bao nhiêu so với mép sân (theo chiều cao), h: cao bao nhiêu (theo chiều cao chuẩn). */
window.PHAN = [
  {
    so: 1, ten: 'Nhà Mực', khong: 'chiều về', tap: 3, tenTap: 'Cả nhà đông đủ', chu: ['爸', '妈', '哥', '姐', '弟', '妹'],
    cast: [
      { c: '爸', nv: 'bo', x: 0.34, y: 0.3, h: 1.04 }, { c: '妈', nv: 'me', x: 0.66, y: 0.3, h: 0.99 },
      { c: '哥', nv: 'anh', x: 0.12, y: 0.12, h: 0.88 }, { c: '姐', nv: 'chi', x: 0.88, y: 0.12, h: 0.86 },
      { c: '弟', nv: 'emtrai', x: 0.37, y: 0, h: 0.7 }, { c: '妹', nv: 'emgai', x: 0.63, y: 0, h: 0.69 },
    ],
    rong: { cast: [0.3, 0.7, 0.11, 0.89, 0.4, 0.6] },
    taps: [['Nhà mình', '家我你', 'xong'], ['Ông bà', '爷奶他', 'xong'], ['Cả nhà đông đủ', '爸妈哥姐弟妹', 'nay'], ['Họ hàng', '叔姑姨', 'khoa'], ['Con cháu', '儿子孙', 'khoa']],
  },
  {
    so: 2, ten: 'Vườn Muông', khong: 'trưa nắng', tap: 1, tenTap: 'Vườn sau có khách', chu: ['猫', '狗', '鱼', '鸟', '马'],
    cast: [
      { c: '马', nv: 'conngua', x: 0.22, y: 0.16, h: 1.12 }, { c: '鸟', nv: 'conchim', x: 0.79, y: 0.3, h: 0.78 },
      { c: '狗', nv: 'cho', x: 0.19, y: 0, h: 0.8 }, { c: '猫', nv: 'conmeo', x: 0.52, y: 0.03, h: 0.9 }, { c: '鱼', nv: 'conca', x: 0.82, y: 0.01, h: 0.68 },
    ],
    taps: [['Vườn sau có khách', '猫狗鱼鸟马', 'nay'], ['Chuồng nhà', '鸡鸭猪', 'khoa'], ['Đồng cỏ', '牛羊兔', 'khoa'], ['Rừng sâu', '虎熊象', 'khoa']],
  },
  {
    so: 6, ten: 'Trời Đất', khong: 'đêm trăng', tap: 1, tenTap: 'Một đêm trên đồi', chu: ['天', '日', '月', '雨', '雪'],
    cast: [
      { c: '天', nv: 'dammay', x: 0.23, y: 0.36, h: 0.66 }, { c: '月', nv: 'mattrang', x: 0.72, y: 0.4, h: 0.94 },
      { c: '日', nv: 'mattroi', x: 0.18, y: 0, h: 0.8 }, { c: '雨', nv: 'mayxam', x: 0.5, y: 0.08, h: 0.62 }, { c: '雪', nv: 'muctuyet', x: 0.81, y: 0, h: 0.86 },
    ],
    taps: [['Một đêm trên đồi', '天日月雨雪', 'nay'], ['Gió nổi', '风云雷', 'khoa'], ['Ra sông', '水河湖', 'khoa'], ['Leo núi', '山石土', 'khoa']],
  },
]

/* 11 phần phim phủ đủ 53 nhóm nghĩa của 1500 chữ (số là số chữ). */
window.BAN_DO = [
  ['Nhà Mực', 127, '爸妈我人朋身眼手老好', '#c94a3a'], ['Vườn Muông', 102, '猫狗花树红蓝天雨', '#2f8a5f'], ['Bếp và Chợ', 97, '饭菜茶碗钱买甜热', '#d97a1e'],
  ['Trong nhà', 93, '床门灯书衣鞋洗扫', '#3a78b5'], ['Phố xá', 98, '车路店医东西国王', '#7c5a46'], ['Trời Đất', 132, '天日月山水春新多', '#2c3f7c'],
  ['Sân chơi', 138, '走跑飞坐拿打切折', '#d0567a'], ['Lớp học', 131, '学写看想一十百个', '#2b8a8f'], ['Chuyện đời', 152, '喜爱说笑请帮谢怕', '#8a4a7c'],
  ['Hậu trường', 227, '的了不很就才和把', '#55565f'], ['Chuyện lớn', 203, '办法计要能所义理', '#8c2a22'],
]
