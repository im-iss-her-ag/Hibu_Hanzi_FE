// The character each error page teaches. Readings, parts and mnemonics are copied from the reviewed
// library (GET /characters/:hanzi), never written for the page: keep them in step with it.

export interface Lesson {
  hanzi: string
  hanViet: string
  pinyin: string
  meaning: string
  mnemonic: string
  level: number
}

export const LESSONS = {
  mi: { hanzi: '迷', hanViet: 'mê', pinyin: 'mí', meaning: 'lạc đường', level: 3, mnemonic: 'Đi 辶 vào ruộng lúa 米 cao quá đầu, chỗ nào cũng giống nhau, lạc mất lối ra.' },
  duan: { hanzi: '断', hanViet: 'đoạn', pinyin: 'duàn', meaning: 'đứt, cắt đứt', level: 3, mnemonic: 'Rìu 斤 chặt phăng một nhát, dây buộc bao gạo 米 đứt phựt.' },
  huai: { hanzi: '坏', hanViet: 'hoại', pinyin: 'huài', meaning: 'hỏng, xấu', level: 1, mnemonic: 'Đất 土 không 不 nén chặt thì sụt lở, nhà xây lên cũng hỏng.' },
  luan: { hanzi: '乱', hanViet: 'loạn', pinyin: 'luàn', meaning: 'lộn xộn', level: 3, mnemonic: 'Cái lưỡi 舌 cứ uốn cong 乚 nói bừa, nói lộn xộn.' },
  man: { hanzi: '慢', hanViet: 'mạn', pinyin: 'màn', meaning: 'chậm', level: 1, mnemonic: 'Lòng 忄 cứ thong thả kéo dài 曼 ra, làm gì cũng chậm.' },
  xin: { hanzi: '新', hanViet: 'tân', pinyin: 'xīn', meaning: 'mới', level: 1, mnemonic: 'Rìu 斤 vừa bổ vào thân cây 亲 bên trái, thớ gỗ mới chặt còn tươi rói.' },
} satisfies Record<string, Lesson>
