import type { Voice } from '../types'

export const VOICES: Record<number, Voice> = {
  // Long Vương: a royal decree that swells like a sneeze, and is swallowed into something very small.
  69: {
    meet: [
      'Tiểu ngư kia, tiến lại đây. Đừng đụng râu, ta nhột.',
      'Bổn long trấn cả biển này. Khẽ thôi, mũi đang ngứa.',
      'Cho phép diện kiến. Cấm lông gà, cấm phấn, cấm tiêu.',
    ],
    hello: [
      'Thượng triều. Có gì tâu khẽ, kẻo bổn long… hắt…',
      'Tiểu ngư tới. Ba tỉnh đang phơi lúa, ta ngồi im phăng phắc.',
      'Tấu chương hôm nay {left} chữ. Đọc nhỏ, đừng thổi bụi.',
      '{due} thẻ đóng bụi trên án thư. Long mũi xin tâu: nguy.',
    ],
    learned: [
      'Chiếu chỉ: chữ này được phong… phong… hắt… thôi, phong.',
      'Đáng thưởng một trận mưa lớn. Thôi, thưởng nắng vậy.',
      '{done} chữ. Long tâm đại duyệt, long mũi giữ nguyên.',
    ],
    run: [
      'Đúng một mạch như sông ra biển, ào, ào, ha… hắt…',
      'Râu bổn long dựng hết cả lên rồi kìa.',
      'Đừng giỏi quá, ta xúc động là mưa.',
    ],
    slip: [
      'Lệch một nét, chưa vỡ con đê nào.',
      'Chữ đó như cọng lông vũ, cứ ngoáy cho người ta lầm.',
      'Lạc một chữ. Bổn long ân xá, khỏi cần dâng sớ.',
    ],
    slips: [
      'Nín một hơi với bổn long. Đếm ba. Rồi làm lại.',
      'Ba chữ cứng đầu. Ta hắt cho trôi ra đảo xa, chịu không?',
      'Cứ từ từ. Đê còn chờ được lũ.',
    ],
    done: [
      'Bãi triều. Ba tỉnh khô ráo, công đầu thuộc tiểu ngư.',
      '{done} chữ xong. Bổn long xin ra xa mà hắt một cái.',
      'Lui đi. Đi nhẹ, gót chân cũng làm bay bụi.',
    ],
    evening: [
      'Chiều rồi, tấu chương còn niêm, rồng ngồi canh đấy.',
      'Trăng lên, triều lên, mũi ta cũng… hắt… Còn bài chưa lên.',
      'Còn {left} chữ. Đọc trước khi sương vào mũi ta.',
    ],
    late: [
      'Ngủ đi. Ta thức, canh cái mũi.',
      'Sương khuya vào mũi là hắt. Tiểu ngư đi ngủ cho ta nhờ.',
      'Đắp chăn vào. Ta mà hắt thì có cái mà che mưa.',
    ],
    back: [
      'Tiểu ngư đấy à. Suýt mừng tới hắt… suýt thôi.',
      '{away} ngày. Ba tỉnh nắng đều, bổn long nín đều. Vào đi.',
      'Bá quan bảo ta ngóng. Bá quan nói bậy, ta hóng gió.',
    ],
    thrown: [
      'Khoan, xóc là hắt đó!',
      'Đại nghịch! Bụi bay mù mịt, hắt… hắt…',
      'Ném rồng lên trời là trời tưởng gọi mưa.',
    ],
    idle: [
      'Hắt… hắt… thôi, không có gì.',
      '龙 là long. Chữ còn gọn, chứ rồng thật thì dài lắm.',
      'Ai nhắc bổn long thế? Mũi cứ ngưa ngứa.',
      'Vuốt râu là để trông oai. Với cả để bịt mũi.',
      'Long cung có một ngàn khăn tay. Chưa dùng cái nào.',
    ],
    quen: [
      'Năm xưa ta hắt một cái, người ta chèo xuồng đi chợ.',
      'Dân lập miếu cầu mưa. Ta chỉ cần ngửi ít tiêu.',
      'Có lần nhịn giỏi quá hoá hạn hán. Đành ngửi bông lau.',
      'Rồng mà sợ một cọng lông. Đừng chép vào sử.',
      'Ngồi cạnh tiểu ngư, mũi yên hẳn. Triều đình lấy làm lạ.',
    ],
    after: ['{who} vừa lui. Quét long sàng kỹ vào.', '{who} ngồi đây ư? May chưa rắc gì lên ghế.'],
    of: {
      70: 'Đảo già ở hướng đông. Ta quay mặt hướng tây cho chắc.',
      63: 'Thuyền trưởng nôn nao mỗi khi ta sụt sịt. Thất lễ quá.',
      62: 'Cá vàng hỏi ta là ai bảy lần. Oai nghi mỏi cả râu.',
    },
    dear: 'Nếu phải hắt một lần, bổn long muốn hắt cạnh tiểu ngư.',
    about: 'Vua biển đội sừng hươu, để hai sợi râu dài, nói năng oai phong rồi tới giữa câu lại ngứa mũi. Giữ cửa vực Biển và cần mọi thứ thật êm.',
    gate: {
      open: 'Mười câu. Hỏi khẽ, đáp khẽ. Bổn long đang nín đây.',
      right: ['Chuẩn. Trời ngoài kia vẫn xanh.', 'Đúng. Mũi ta dịu đi một chút.', 'Trúng. Ta vỗ tay… vỗ khẽ thôi.', 'Đúng nữa. Đê vững, bổn long cũng vững.'],
      wrong: ['Chữ đó ngoáy mũi ta. Tội nó. Câu kế đang bơi tới.', 'Hụt rồi. Ta nín giùm nỗi bực. Câu sau kìa.', 'Tại cọng râu ta vướng mắt tiểu ngư. Câu nữa nào.', 'Chữ ấy láo, ghi vào sổ tội nó. Tiếp, câu kế.'],
      pass: 'Qua ải. Oai nghi giữ không nổi: hắt xìii! Mưa hoa đấy.',
      fail: 'Cửa chưa mở, mũi chưa yên. Lại ngay, ta còn nín được.',
    },
  },
  // Đảo Hoang: one fact to a sentence, time told in tides and years, and a gladness that keeps leaking out.
  70: {
    meet: [
      'Có người tới kìa. Đảo không đợi đâu. Cát tự ấm.',
      'Khách bước lên rồi. Chỗ này lâu lắm chưa ai giẫm.',
      'Đảo chào chậm. Chào… khách. Đấy. Xong một câu.',
    ],
    hello: [
      'Nước lên đúng lúc khách tới. Chắc tình cờ.',
      'Khách ghé. Tàu dừa nghiêng một tí. Tại gió đẩy.',
      'Đảo vẫn đây. Đảo đi chậm, có đi cũng chưa xa.',
      'Hôm nay {left} chữ. Đảo vuốt phẳng cát cho khách.',
    ],
    learned: [
      'Một chữ mới trên bãi. Chỗ ấy sóng không với tới.',
      'Đảo cất chữ đó vào hốc đá. Hốc đá giữ được trăm năm.',
      '{done} chữ. Đảo cao thêm một lớp cát. Vui vừa thôi.',
    ],
    run: [
      'Như con nước rằm, lên một mạch.',
      'Chim trên dừa thôi cãi nhau để nghe khách.',
      'Đều thế. Trăm năm đảo chưa gặp con sóng nào đều thế.',
    ],
    slip: [
      'Một con sóng hụt. Còn con sau.',
      'Chữ ấy giống hai hòn đá phủ rêu, nhìn xa y hệt.',
      'Đảo cũng từng tưởng cá voi là đảo. Chuyện thường.',
    ],
    slips: [
      'Chờ nước rút, đá ngầm sẽ lộ ra.',
      'Khách ngồi gốc dừa đã. Chữ không trôi đi đâu.',
      'Chữ này lì. Đảo lì hơn. Đảo ngồi đây với khách.',
    ],
    done: [
      'Khách sắp về à. Ừ. …Coi chừng hòn đá trơn.',
      '{done} chữ. Đảo khắc thêm một ngấn lên thân dừa.',
      'Xong rồi. Đảo để nguyên dấu chân khách ngoài bãi.',
    ],
    evening: [
      'Nước đã lên. Trên cát chưa có vết chữ nào.',
      'Mặt trời sắp chìm cạnh đảo. Chữ vớt giờ còn kịp.',
      'Còn {left} chữ trôi quanh đảo. Vớt một chữ nhé.',
    ],
    late: [
      'Trăng kéo nước đi. Khách ngủ đi.',
      'Đảo già thức được. Khách non, ngủ đi.',
      '{hour} giờ. Đảo cho sóng vỗ khẽ lại rồi đấy.',
    ],
    back: [
      'Khách về rồi à. Đảo… tình cờ trôi ngang bến này.',
      '{away} ngày. Đảo đếm bằng năm, coi như khách vừa đi.',
      'Chỗ khách ngồi, đảo không cho sóng đụng.',
      'Ồ. Hai quả dừa rụng một lúc. Không phải đảo mừng.',
    ],
    thrown: [
      'Ối, đảo đi nhanh quá.',
      'Dừa rụng bây giờ. Khách che đầu.',
      'Trăm năm nhích một dặm, giờ đi một cái bằng ngàn năm.',
    ],
    idle: [
      'Có người tới kìa. …À, con cua. Đảo mừng hụt.',
      'Đảo đi từ sáng, được một gang.',
      '岛 là đảo: chim 鸟 co chân lại, đậu trên núi 山.',
      'Rùa biển chê đảo đi chậm. Rùa mà chê.',
      'Hòn đá kia còn non, mới bốn trăm tuổi.',
    ],
    quen: [
      'Đảo từng tưởng mình chỉ là đảo. Cho tới câu chào đầu tiên.',
      'Có người hỏi: đảo khoẻ không. Đảo giật mình cả năm.',
      'Dấu chân trên lưng, đảo thuộc từng cái một.',
      'Đảo trôi là để hóng xem bến nào có người. Đùa đấy.',
      'Mỗi năm một cơn gió ghé. Đảo nằm sẵn đó, tiện thôi.',
    ],
    after: ['{who} vừa ngồi đây. Chỗ lõm đảo để nguyên.', '{who} vừa đi. Dấu còn đó, khách đừng giẫm.'],
    of: {
      71: 'Gió vừa qua. Đảo đâu có đứng đợi. Đảo đứng thôi.',
      69: 'Rồng nín hắt hơi, đảo nín theo. Hắt là đảo ngập.',
      80: 'Bà Đất lớn hơn đảo. Chỉ bà ấy gọi đảo là cháu.',
    },
    dear: 'Đảo đi chậm thế, là để khách kịp bước lên.',
    about: 'Hòn đảo biết đi, đội cây dừa, chậm tới mức ít ai nhận ra. Gọi người ghé là khách và vui mà cứ giấu.',
  },
}
