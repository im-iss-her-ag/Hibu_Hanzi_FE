// Vực Trời: Bé Mưa (83) teaches the Robot (60) to cry, before it knows how to smile.
import type { Tale } from '../story'

export const TALE: Tale = {
  end: 'Máy chưa khóc được. Còn Mưa, lần đầu tiên, được người ta nhờ khóc.',
  beats: [
    { by: null, say: 'Trời vừa tạnh. Người Máy đứng đợi bên vũng nước, tay cầm một tờ đơn in sẵn.' },
    { by: 60, mood: 'idle', zh: '请你教我哭。', py: 'qǐng nǐ jiāo wǒ kū', say: 'Đề nghị bạn dạy đơn vị này khóc.' },
    { by: 83, mood: 'oops', zh: '你为什么想哭？', py: 'nǐ wèi shén me xiǎng kū', say: 'Sao bạn lại muốn khóc… hức?' },
    { by: 60, mood: 'think', say: 'Đang xử lý cảm xúc: 3%. Đứng ở 3% lâu quá rồi. Thử đường khác.' },
    { by: 83, mood: 'shy', say: 'Dạy khóc á… hức… trước giờ người ta toàn bảo mưa nín đi.' },
    { by: 83, mood: 'proud', zh: '想一想不高兴的事。', py: 'xiǎng yi xiǎng bù gāo xìng de shì', say: 'Bài một nè: nghĩ tới chuyện không vui đi.' },
    { by: 60, mood: 'think', say: 'Đã nghĩ: hết pin lúc đang tải được 99%. Kết quả: không giọt nào.' },
    { by: 60, mood: 'sad', zh: '我不会哭。', py: 'wǒ bù huì kū', say: 'Đơn vị này không biết khóc.' },
    { by: 83, mood: 'own', say: 'Bài hai: nhăn mặt lại, rồi oà lên như mưa nè… hu hu!' },
    { by: 60, mood: 'own', say: 'Hu. Hu. Hu.' },
    { by: 0, mood: 'scared', say: 'Mình đi ngang thôi. Tưởng chuông báo cháy, chạy muốn rụng tua.' },
    { by: null, turn: true, say: 'Mưa thật đổ xuống. Nước chảy thành hai dòng trên má Người Máy.' },
    { by: 83, mood: 'cheer', zh: '你哭了！', py: 'nǐ kū le', say: 'Bạn khóc được rồi kìa!' },
    { by: 60, mood: 'idle', zh: '这不是哭，是下雨。', py: 'zhè bù shì kū shì xià yǔ', say: 'Không phải khóc. Đó là trời mưa.' },
    { by: 83, mood: 'sad', say: 'Ừ… nước của trời thôi… mưa tưởng mình dạy được thật.' },
    { by: 60, mood: 'tender', zh: '你哭吧，我在这儿。', py: 'nǐ kū ba wǒ zài zhè er', say: 'Bạn cứ khóc đi. Đơn vị này ở đây.' },
    { by: 83, mood: 'shy', say: 'Người ta toàn bảo đừng khóc… chưa ai bảo mưa cứ khóc đi.' },
    { by: 60, mood: 'shy', say: 'Đang xử lý cảm xúc: 4%.' },
    {
      ask: 'Bé Mưa quệt mũi, quay sang bạn: “Theo bạn… máy khóc được chưa?”',
      answers: [
        ['Chưa, nhưng đang tập', { by: 83, mood: 'happy', say: 'Ừ… mai học bài ba. Mưa mang hẳn hai cái khăn.' }],
        ['Máy đâu cần nước mắt', { by: 60, mood: 'think', say: 'Ghi nhận. Đơn vị này vẫn xin một giọt, để dành.' }],
      ],
    },
    { by: 83, mood: 'own', zh: '我很高兴。', py: 'wǒ hěn gāo xìng', say: 'Mưa vui quá đi mất… hu hu.' },
    { by: 60, mood: 'happy', say: 'Phát hiện: vui cũng ra nước. Đã lưu vào tệp “vui”.' },
  ],
}
