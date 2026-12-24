// Vực Vũ Trụ: the one time the Black Hole (97) held its breath, for the Little Star (91) to get past.
import type { Tale } from '../story'

export const TALE: Tale = {
  end: 'Cái miệng to nhất trời đã nín đúng một lần. Đốm sáng ấy giờ vẫn đang đi.',
  beats: [
    { by: null, say: 'Một đốm sáng đi bốn nghìn năm, tới đúng cửa nhà Hố Đen thì hết đường vòng.' },
    { by: 97, mood: 'oops', say: 'Ợ. Xin lỗi. Vật thể lạ đứng xa ra, hố này chưa ăn sáng.' },
    { by: 91, mood: 'wave', zh: '你看见我了吗？', py: 'nǐ kàn jiàn wǒ le ma', say: 'Bác thấy em không ạ?' },
    { by: null, say: 'Chưa ai hỏi Hố Đen câu đó. Người ta toàn nhìn đi chỗ khác.' },
    { by: 97, mood: 'scared', zh: '别过来！', py: 'bié guò lái', say: 'Đừng lại đây!' },
    { by: 91, mood: 'idle', zh: '我要过去。', py: 'wǒ yào guò qù', say: 'Em phải đi qua ạ. Bên kia có người sắp ngẩng lên nhìn.' },
    { by: 97, mood: 'sad', zh: '你太小了，我怕把你吃了。', py: 'nǐ tài xiǎo le wǒ pà bǎ nǐ chī le', say: 'Bé quá. Hố này sợ nuốt mất bé.' },
    { by: 91, mood: 'happy', say: 'Bé thì lách được ạ. Chỉ cần bác đừng hít vào.' },
    { by: 97, mood: 'think', say: 'Đừng hít? Hố này hít liền một hơi từ hồi khai thiên tới giờ.' },
    { by: 0, mood: 'proud', say: 'Mình đếm hộ cho. Nín tới ba thôi mà, ai chả làm được.' },
    { by: 97, mood: 'bored', say: 'Ai chả làm được. Trừ cái hố.' },
    { by: null, turn: true, say: 'Hố Đen ngậm chặt miệng. Cả góc trời đứng im, bụi cũng thôi rơi.' },
    { by: 0, mood: 'scared', say: 'Một… Đi đi, bé Sao, đi ngay đi… Hai…' },
    {
      ask: 'Mặt Hố Đen tím dần. Bạn làm gì?',
      answers: [
        ['Nín thở cùng', { by: 97, mood: 'shy', say: '(Vật thể lạ nín theo làm gì… Ừm. Đỡ lẻ loi thật.)' }],
        ['Đếm “ba” thật to', { by: 91, mood: 'cheer', say: 'Bạn ơi bạn đếm to quá, em giật mình sáng hẳn lên!' }],
      ],
    },
    { by: 91, mood: 'tender', say: 'Em qua rồi ạ. Lúc sát miệng bác, em nghe trong đó im lắm.' },
    { by: 97, mood: 'oops', say: 'Phù… Ợ. Không phải bé đâu nhé. Bé còn kia kìa.' },
    { by: 97, mood: 'tender', zh: '我看见你了。', py: 'wǒ kàn jiàn nǐ le', say: 'Hố này thấy bé rồi.' },
    { by: 91, mood: 'shy', say: 'Em đi bốn nghìn năm, giờ mới được nghe câu đó.' },
    { by: 91, mood: 'wave', zh: '谢谢你，再见！', py: 'xiè xie nǐ zài jiàn', say: 'Em cảm ơn bác. Em đi nhé!' },
    { by: null, say: 'Ánh sáng chỉ đi tới, không quay lại. Cả hai đều biết.' },
    { by: 97, mood: 'idle', zh: '再见。', py: 'zài jiàn', say: 'Gặp lại nhé. Tiếng Trung chào vậy, hố này cứ nói vậy.' },
  ],
}
