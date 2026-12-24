// Mực Mất Chữ, acts 1 to 7: Mực asks his way through the realms to find out which character he is. One speaker on
// stage at a time. The clues must stay fair and must not name the two halves (docs/vu-tru-muc.md, section 2).
import type { SoulMood } from '../../soul/rig'

/** Who has the stage: 0 = Mực, a persona's id, or nobody (the story itself is speaking). */
export type Speaker = 0 | 10 | 18 | 29 | 37 | 50 | 59 | 70 | null
export type Line = { by: Speaker; say: string; mood?: SoulMood; /** The scene changes here. */ turn?: true; /** Characters shown large. */ han?: string }
export type Beat = Line | { ask: string; answers: readonly (readonly [label: string, ...then: Line[]])[] }
export interface Act {
  /** The character(s) this act is built on; can be opened to study afterwards. */
  han: string
  clue: string
  beats: readonly Beat[]
}

const tell = (say: string, more?: Partial<Line>): Line => ({ by: null, say, ...more })
const muc = (mood: SoulMood, say: string, more?: Partial<Line>): Line => ({ by: 0, mood, say, ...more })
const who = (by: Speaker) => (say: string, mood: SoulMood = 'idle', more?: Partial<Line>): Line => ({ by, mood, say, ...more })
const co = who(10)
const hong = who(18)
const thuky = who(29)
const phu = who(37)
const gac = who(50)
const tham = who(59)
const dao = who(70)

export const STORY: readonly Act[] = [
  {
    han: '白',
    clue: 'Trong gia phả có một trang trắng, đúng chỗ của Mực.',
    beats: [
      tell('Cuối dãy nhà có một căn phòng lúc nào cũng khoá. Hôm nay cửa mở hé.'),
      muc('scared', 'Bạn vào trước đi. Mình không sợ đâu, mình nhường thôi.'),
      co('Vào đi, cháu yêu. Cả con nữa, Mực. Cô đợi hai đứa lâu rồi.', 'happy'),
      co('Đây là gia phả. Mỗi con mực ra đời, cô chép một dòng: tên gì, sinh từ chữ nào.', 'read'),
      co('Ông Nội đây, chữ 爷爷. Bà Nội đây, chữ 奶奶. Còn Mực thì ở…', 'read'),
      tell('Cô lật tới giữa sổ. Rồi cô dừng tay.', { turn: true }),
      tell('Chữ này đọc là bạch, nghĩa là trắng. Cả trang giấy cũng vậy.', { han: '白' }),
      co('Trang của con đây. Có số trang, có chỗ để tên. Mà trắng.', 'sad'),
      muc('back', 'Chắc cô chép sót thôi. Ơ, hôm nay trời đẹp nhỉ?'),
      {
        ask: 'Bạn nói gì với Mực?',
        answers: [
          ['Trời đang tối om mà', muc('shy', 'Ừ thì… đẹp kiểu tối.')],
          ['Trang trắng thì viết thêm được', muc('tender', '…Câu này mình xin để dành nhé.')],
        ],
      },
      co('Cô không sót. Cô thử ba cây bút rồi. Cứ tới trang này là bút nào cũng cạn mực.', 'think'),
      muc('think', 'Thế có ai biết không ạ?'),
      co('Đêm con ra đời, ngoài xóm có người không ngủ. Hai đứa sang hỏi thử xem.', 'own'),
      muc('pout', 'Đi không? Mình thì không tò mò đâu. Bạn tò mò thì mình đi cùng.'),
    ],
  },
  {
    han: '夜',
    clue: 'Đêm Mực ra đời, trời đen kịt và có mùi đất.',
    beats: [
      tell('Đầu xóm có một ô cửa sổ, rèm lúc nào cũng hé vừa đúng một con mắt.'),
      hong('Này, nghe gì chưa? Có con mực đi dò hỏi chuyện của chính nó đấy.', 'own'),
      muc('scorn', 'Mình đang đứng ngay đây mà.'),
      hong('Ơ. Thế thì hỏi nhỏ thôi, xóm này tai thính lắm. Trừ tớ ra nhé.', 'oops'),
      muc('think', 'Đêm mình ra đời, cậu có thức không?'),
      hong('Đêm nào tớ chả thức! Để tớ kể, mà đừng bảo là tớ kể.', 'happy'),
      tell('Đèn trong xóm tắt dần, tắt dần.', { turn: true }),
      tell('Chữ này đọc là dạ, nghĩa là đêm.', { han: '夜' }),
      hong('Đêm ấy đen kịt. Không trăng, giơ tua ra trước mặt còn chẳng thấy.', 'scared'),
      hong('Rồi có mùi đất, mà trời có mưa đâu. Với cả tiếng gì cứ mài đều đều.', 'think'),
      hong('Xong tự dưng im. Thế là có cậu.', 'idle'),
      muc('shy', 'Mình… có mùi đất à?'),
      {
        ask: 'Mực giơ một tua ra cho bạn ngửi thử.',
        answers: [
          ['Có mùi đất thật', muc('pout', 'Đất thơm mà. Bạn nói thơm đi, mình đợi.')],
          ['Giống mùi sách mới', muc('proud', 'Thế thì đứng gần thêm tí nữa cũng được.')],
        ],
      },
      hong('Cậu chui ra, không khóc. Hỏi đúng một câu: “Có ai học bài chưa?”', 'happy'),
      muc('proud', 'Nghe đúng là mình.'),
      hong('Giấy tờ của cậu thì công ty giữ. Tớ đi ngang có liếc. Liếc thôi nhé!', 'own'),
    ],
  },
  {
    han: '等',
    clue: 'Hồ sơ của Mực, ô “chữ gốc” ghi: đang chờ duyệt.',
    beats: [
      tell('Tầng mười ba, Công ty Trách nhiệm Vô hạn Mực. Hồ sơ cả họ đều nằm ở đây.'),
      thuky('Mời quý ngài ngồi. Hồ sơ của Mực, em để sẵn trên bàn từ hôm qua ạ.', 'happy'),
      muc('oops', 'Từ hôm qua? Sáng nay mình mới định đến mà.'),
      thuky('Dạ vâng.', 'own'),
      tell('Tập hồ sơ mở ra. Giấy đã ngả vàng.', { turn: true }),
      thuky('Họ tên: Mực. Nghề nghiệp: ghẹo người học. Sở trường: nói lảng.', 'read'),
      muc('angry', 'Ai khai phần đó vậy?'),
      thuky('Dạ, cả công ty ạ.', 'idle'),
      tell('Dưới cùng có một ô ghi “chữ gốc”. Trong ô đóng đúng một con dấu.'),
      tell('Chữ này đọc là đẳng, nghĩa là đợi.', { han: '等' }),
      thuky('“Đang chờ duyệt.” Đơn nộp từ ngày đầu tiên, tới giờ chưa ai ký.', 'read'),
      muc('scorn', 'Ai duyệt mà lâu thế?'),
      thuky('Ô người duyệt ghi: “người cầm bút”. Em tra khắp công ty, không ai tên như vậy.', 'think'),
      {
        ask: 'Thư Ký đặt cây bút trước mặt bạn.',
        answers: [
          ['Cầm bút, ký thử', thuky('Nét đẹp lắm ạ. Nhưng phải viết đúng chữ gốc thì đơn mới xong.', 'happy')],
          ['Đặt bút xuống, chờ Mực', muc('tender', 'Ừ, khoan ký. Mình muốn tự biết trước đã.')],
        ],
      },
      thuky('Trên Tiên Môn có người viết bùa, gọi thứ gì thứ ấy tới. Em đặt lịch chiều nay rồi ạ.', 'idle'),
      muc('oops', 'Mình đã nói là đi đâu!'),
      thuky('Dạ. Xe đang chờ dưới sảnh.', 'own'),
    ],
  },
  {
    han: '用',
    clue: 'Không lá bùa nào gọi được Mực, vì Mực là thứ dùng để viết bùa.',
    beats: [
      tell('Leo hết chín trăm chín mươi chín bậc thì tới một cái sân dán đầy bùa vàng.'),
      phu('Đứng yên. Muốn gọi ai thì viết tên người ấy. Nét sai, bùa xịt.', 'idle'),
      phu('Xem cho kỹ. Phong, là gió.', 'write', { han: '风' }),
      tell('Lá bùa cháy lên. Gió ở đâu ùa tới, lá bay khắp sân.', { turn: true }),
      muc('cheer', 'Oách thế! Giờ gọi mình đi. Mình trốn sau cột nhé, cho khách quan.'),
      phu('Lá thứ nhất: xịt. Lá thứ hai: xịt. Lá thứ ba…', 'write'),
      tell('Lá thứ ba tự cuộn mình lại, như xấu hổ thay cho người viết.'),
      phu('Bổn phù sư chưa từng sai một nét. Vậy cái sai nằm ở chỗ khác.', 'think'),
      tell('Phù Sư nhìn đầu bút. Nhìn Mực. Rồi lại nhìn đầu bút.'),
      tell('Chữ này đọc là dụng, nghĩa là dùng.', { han: '用' }),
      phu('Hiểu rồi. Không bùa nào gọi được nó, vì nó là thứ bổn phù sư dùng để viết bùa.', 'own'),
      muc('sad', '…Nghĩa là mình là đồ dùng à?'),
      {
        ask: 'Mực nhìn xuống chân. Bạn nói gì?',
        answers: [
          ['Không có bạn thì chữ nào viết ra được', muc('shy', 'Nói lại đi. À thôi, mình nghe rồi. Mình nhớ luôn rồi.')],
          ['Bạn là bạn của mình', muc('tender', 'Câu này không có trong bài học. Mình biết, vì mình thuộc cả bài.')],
        ],
      },
      phu('Không có nó, bùa của bổn phù sư chỉ là giấy trắng. Thí sinh nhớ lấy.', 'idle'),
      phu('Bên kia núi có hai cánh cửa. Người gác ở đó câu nào cũng trả lời, miễn là hỏi đúng.', 'think'),
    ],
  },
  {
    han: '问',
    clue: 'Đừng hỏi là chữ gì. Hãy hỏi chữ viết bằng gì.',
    beats: [
      tell('Hai cánh cửa đứng giữa đồng trống. Sau cửa này có tiếng chuông, sau cửa kia có tiếng cãi nhau.'),
      muc('wave', 'Chào ạ. Cho mình hỏi, mình là chữ gì?'),
      gac('À.', 'own'),
      muc('idle', '…Rồi sao nữa ạ?'),
      gac('Hết rồi.', 'idle'),
      tell('Gió thổi qua. Mực đứng im. Lần đầu tiên nó không nói lảng.', { turn: true }),
      muc('sad', 'Thật ra mình sợ. Lỡ mình không là chữ nào cả thì sao?'),
      {
        ask: 'Bạn làm gì?',
        answers: [
          ['Ngồi xuống cạnh Mực', muc('tender', 'Cảm ơn bạn đã không nói gì.')],
          ['Rủ Mực hỏi thêm câu nữa', muc('shy', 'Ừ. Cùng lắm là lại nghe một tiếng “à”.')],
        ],
      },
      tell('Chữ này đọc là vấn, nghĩa là hỏi: một cái miệng 口 đứng giữa cửa 门.', { han: '问' }),
      gac('Đúng cửa. Sai câu.', 'idle'),
      gac('Đừng hỏi là chữ gì. Hãy hỏi chữ viết bằng gì.', 'tender'),
      muc('think', 'Chữ viết bằng… bút?'),
      gac('À.', 'own'),
      muc('oops', 'Tiếng “à” này nghe khác tiếng trước! Bạn có nghe ra không?'),
      gac('Dưới phố có người chuyên tháo chữ ra xem. Đi đi. Cửa vẫn mở.', 'happy'),
    ],
  },
  {
    han: '上下',
    clue: 'Chữ ấy có hai mảnh: một mảnh đè lên một mảnh.',
    beats: [
      tell('Văn phòng ở cuối phố, đèn vàng, kính lúp to bằng cái chảo.'),
      tham('Đứng yên, trợ lý. Đừng giẫm lên chứng cứ. Đó là vụn bánh.', 'idle'),
      muc('scorn', 'Bánh của ai thế ạ?'),
      tham('Vụ đó tạm gác lại.', 'back'),
      tham('Tóm tắt nhé. Trang trắng. Đêm đen. Mùi đất. Bút cứ tới tên cậu là cạn mực.', 'think'),
      tham('Hung thủ là… bộ Thuỷ.', 'own'),
      muc('oops', 'Nhưng mà đã có ai bị gì đâu?'),
      tham('Vậy loại bộ Thuỷ. Vụ án sáng ra rồi đấy.', 'proud'),
      tell('Thám Tử kéo đèn lại gần. Trên tường hiện ra một cái bóng có hai tầng.', { turn: true }),
      tell('Thượng là trên. Hạ là dưới.', { han: '上下' }),
      tham('Chữ của cậu không phải một khối. Một mảnh đè lên một mảnh.', 'read'),
      tham('Mảnh trên nặng. Mảnh dưới đỡ. Đỡ lâu lắm rồi mà chưa kêu tiếng nào.', 'think'),
      {
        ask: 'Thám Tử quay sang: “Trợ lý nghĩ sao?”',
        answers: [
          ['Tôi đoán ra rồi', muc('scared', 'Bạn biết rồi á? Khoan, đừng nói! Để mình tự tìm.')],
          ['Cần thêm chứng cứ', tham('Trả lời chuẩn. Tháng này tăng lương. Bằng bánh.', 'happy')],
        ],
      },
      tham('Hai mảnh ấy đều không có trên phố này. Nhưng có một dấu chân dẫn ra biển.', 'read'),
      muc('proud', 'Biển thì mình rành. Mình là mực mà!'),
      muc('think', '…Mình là mực. Ơ, sao câu này nghe quen thế nhỉ?'),
    ],
  },
  {
    han: '古',
    clue: 'Trên lưng đảo có một dấu tua cổ hơn mọi dấu khác, cùng cỡ với Mực.',
    beats: [
      tell('Ra tới chỗ nước xanh thẫm thì gặp một hòn đảo. Hôm qua chỗ này chưa có đảo.'),
      dao('Có người tới kìa. Khách bước nhẹ thôi, đảo nhột.', 'happy'),
      muc('scared', 'Đảo biết nói!'),
      dao('Đảo còn biết đi. Tại đi chậm quá nên ít ai để ý.', 'idle'),
      tell('Trên lưng đảo đầy dấu tua của những người từng ghé. Có dấu mới, có dấu đã mờ.'),
      dao('Dấu này mười năm. Dấu này sáu mươi năm. Ai ghé, đảo cũng giữ lại một dấu.', 'tender'),
      tell('Dưới gốc cây, ngay giữa đảo, có một dấu nhỏ xíu.', { turn: true }),
      tell('Chữ này đọc là cổ, nghĩa là xưa.', { han: '古' }),
      dao('Dấu ấy có trước cả đảo. Đảo lớn lên quanh nó.', 'think'),
      tell('Mực đặt một tua vào. Vừa khít.'),
      muc('oops', '…Mình chưa từng tới đây. Mình thề.'),
      {
        ask: 'Bạn nói gì?',
        answers: [
          ['Có khi bạn quên mất thôi', muc('sad', 'Mình đi nhắc người ta nhớ, mà chính mình lại quên. Buồn cười nhỉ.')],
          ['Có khi bạn già hơn bạn tưởng', muc('pout', 'Này nhé. Da mình còn căng lắm.')],
        ],
      },
      dao('Đảo đợi người để lại dấu này lâu lắm rồi. Chỉ để hỏi một câu.', 'idle'),
      dao('Khách về rồi à?', 'own'),
      muc('tender', 'Ừ… chắc là về rồi.'),
      dao('Đi hỏi đất nhé. Đảo chỉ nhớ từ lúc có nước. Đất nhớ trước đó nữa.', 'happy'),
    ],
  },
]
