// Người hay khen sân sạch: the boy never learns who has been praising his sweeping.
import type { Tale } from '../story'

export const TALE: Tale = {
  beats: [
    { by: null, say: 'Sáng sớm trên núi. Trước cổng tông môn không còn một chiếc lá.' },
    { by: 31, mood: 'proud', say: 'Đệ tu tầng một, quét thì tầng mười. Đệ tự phong ạ.' },
    { by: null, say: 'Một người đeo cây bút to hơn cánh cửa đi ngang. Người ấy dừng lại.' },
    { by: 39, mood: 'idle', zh: '很干净。', py: 'hěn gān jìng', say: 'Sạch.' },
    { by: 31, mood: 'cheer', say: 'Tiền bối khen đệ ạ? Khoan, đệ quét thêm lần nữa cho!' },
    { by: 31, mood: 'shy', zh: '你明天还来吗？', py: 'nǐ míng tiān hái lái ma', say: 'Mai tiền bối còn qua không ạ?' },
    { by: 39, mood: 'idle', zh: '明天见。', py: 'míng tiān jiàn', say: 'Mai gặp.' },
    { by: null, say: 'Cậu không hỏi tên. Người kia không xưng. Cứ mai lại mai, thành ba năm.' },
    { by: 31, mood: 'happy', say: 'Tiền bối ấy hiền lắm. Chắc bên nhà bếp, hay vác chổi ngược.' },
    { by: 0, mood: 'oops', say: 'Đó đâu phải chổi…' },
    { by: 31, mood: 'think', say: 'Không phải chổi thì tiền bối ấy vác làm gì ạ?' },
    { by: null, turn: true, say: 'Đêm ấy gió lớn. Cây trên núi trút bằng hết lá xuống sân.' },
    { by: 31, mood: 'sad', say: 'Trời sắp sáng rồi. Người ta tới mà sân thế này…' },
    { by: 39, mood: 'idle', say: 'Ngủ đi. Lá để đó.' },
    { by: null, say: 'Có một tiếng gió, rất ngắn, đi ngang. Lá dạt hết về bốn góc.' },
    { by: 31, mood: 'scared', say: 'Ơ? Ai quét hộ đệ thế này?' },
    { by: 39, mood: 'scorn', zh: '是风。', py: 'shì fēng', say: 'Gió đấy.' },
    {
      ask: 'Cậu quay sang bạn: “Tiền bối ấy rốt cuộc là ai nhỉ?”',
      answers: [
        ['Đệ nhất kiếm khách đấy', { by: 31, mood: 'happy', say: 'Kiếm khách gì mà đi khen sân! Tiền bối lại trêu đệ rồi.' }],
        ['Người thích sân của cậu', { by: 39, mood: 'tender', say: '…Đúng. Ngươi nói gọn đấy.' }],
      ],
    },
    { by: 39, mood: 'sleepy', zh: '有人说过很好看，我记得。', py: 'yǒu rén shuō guo hěn hǎo kàn, wǒ jì de', say: 'Có người từng bảo “đẹp lắm”. Ta nhớ.' },
    { by: null, say: 'Sáng ra, cậu đứng giữa sân sạch, chống chổi đợi.' },
    { by: 39, mood: 'happy', zh: '很干净。', py: 'hěn gān jìng', say: 'Sạch.' },
    { by: 31, mood: 'tender', zh: '明天见！', py: 'míng tiān jiàn', say: 'Mai gặp ạ!' },
  ],
  end: 'Ba năm, cậu chưa hỏi tên. Người ấy chưa một sáng nào đi đường khác.',
}
