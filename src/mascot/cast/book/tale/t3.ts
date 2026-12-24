// Hai cốc cà phê: a year of the wrong name, one day of an empty desk.
import type { Tale } from '../story'

export const TALE: Tale = {
  beats: [
    { by: null, say: 'Chín giờ sáng, tầng mười ba. Sếp Tổng dừng ở cái bàn sát cửa.' },
    { by: 24, mood: 'idle', zh: '小王，两杯咖啡。', py: 'xiǎo Wáng, liǎng bēi kā fēi', say: 'Vương à, hai cốc cà phê.' },
    { by: 21, mood: 'own', zh: '好的，老板！', py: 'hǎo de, lǎo bǎn', say: 'Dạ vâng, sếp! Em ghi lại rồi ạ.' },
    { by: null, say: 'Cậu ấy tên là Minh. Cả năm nay, sếp gọi Vương, cậu vẫn dạ.' },
    { by: 21, mood: 'shy', say: 'Dạ em quen rồi ạ. Ai gọi Minh em còn chưa kịp quay lại.' },
    { by: 24, mood: 'proud', say: 'Vương là người sếp tin nhất. Sếp nói với cả tầng rồi.' },
    {
      ask: 'Cậu ấy liếc bạn, rồi liếc sếp. Bạn làm gì?',
      answers: [
        ['Nhắc khéo sếp một câu', { by: 21, mood: 'scared', say: 'Dạ khoan ạ! Sếp mà ngượng là em run gấp đôi.' }],
        ['Để cậu ấy tự nói', { by: 21, mood: 'think', say: 'Dạ… câu đó em tập trước gương được ba tháng rồi ạ.' }],
      ],
    },
    { by: null, turn: true, say: 'Thứ Sáu, bàn sát cửa trống. Trên ghế chỉ còn cái thẻ tên in sai.' },
    { by: 24, mood: 'nag', say: 'Vương đâu? Cà phê của sếp đâu rồi?' },
    { by: null, say: 'Trên bàn sếp có tờ đơn xin nghỉ ốm. Ký tên: Minh.' },
    { by: 24, mood: 'think', say: 'Minh nào? …Cái nét chữ này là của Vương mà.' },
    { by: null, say: 'Sếp đứng lâu hơn mọi khi. Rồi sếp tự đi xuống quán.' },
    { by: 24, mood: 'idle', zh: '两杯咖啡。', py: 'liǎng bēi kā fēi', say: 'Cho hai cốc cà phê.' },
    { by: null, say: 'Một cốc lên phòng to. Cốc kia đặt ở bàn sát cửa, nguội dần.' },
    { by: 0, mood: 'think', say: 'Cốc thứ hai sếp mua cho ai thế ạ?' },
    { by: 24, mood: 'sad', zh: '今天他没来。', py: 'jīn tiān tā méi lái', say: 'Hôm nay cậu ấy không đến.' },
    { by: null, say: 'Thứ Hai. Trên nắp cốc mới, chữ 王 bị gạch đi, bên cạnh là chữ 明.' },
    { by: 24, mood: 'shy', zh: '小明，你的咖啡。', py: 'xiǎo Míng, nǐ de kā fēi', say: 'Minh này, cà phê của em.' },
    { by: 21, mood: 'oops', zh: '老板，您记得我的名字？', py: 'lǎo bǎn, nín jì de wǒ de míng zi', say: 'Sếp… sếp nhớ tên em ạ?' },
    { by: 24, mood: 'scorn', say: 'Sếp nhớ lâu rồi. Sếp chỉ nhớ nhầm hơi lâu thôi.' },
    { by: 21, mood: 'tender', say: 'Dạ. Trang này em không gạch dòng nào đâu ạ.' },
  ],
  end: 'Cái nắp cốc ấy cậu không vứt: một chữ gạch đi, một chữ viết thật chậm.',
}
