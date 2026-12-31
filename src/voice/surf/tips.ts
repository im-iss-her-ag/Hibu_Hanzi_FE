/** The one sentence after a try: what to change, in the picture of the squid and the wave. */
import type { SurfSyllable, SyllableResult, Verdict } from '../../tour/surf/types'
import type { Tone } from '../types'
import type { Unheard } from './verdict'

/** What the picture shows: the learner's line against the sample wave. */
function compare(r: SyllableResult, wave: number[]) {
  const y = r.contour.map((p) => p.y)
  const q = Math.max(1, Math.round(y.length * 0.2))
  const avg = (a: number[]) => a.reduce((x, z) => x + z, 0) / (a.length || 1)
  const ends = (a: number[]) => ({ start: avg(a.slice(0, q)), end: avg(a.slice(-q)), mean: avg(a), min: Math.min(...a) })
  return { me: ends(y), it: ends(wave), lowAt: y.indexOf(Math.min(...y)) / Math.max(1, y.length - 1) }
}

function advice(tone: Tone, r: SyllableResult, wave: number[], half: boolean): string {
  const { me, it, lowAt } = compare(r, wave)
  switch (tone) {
    case 1:
      if (me.end - me.start > 0.8) return 'sóng này phẳng lặng: giữ giọng cao và đều, đừng cho Mực vọt lên.'
      if (me.start - me.end > 0.8) return 'sóng này phẳng lặng: giữ giọng cao tới cuối, đừng để Mực chìm xuống.'
      if (me.mean - it.mean < -0.6) return 'Mực đang bơi hơi thấp: đẩy giọng lên cao hẳn rồi giữ đều.'
      return 'giữ giọng thật đều cho Mực lướt phẳng trên đỉnh sóng.'
    case 2: {
      if (me.start - me.end > 0.8) return 'Mực đang trượt xuống: quay đầu phóng lên, cao dần về cuối như khi hỏi “hả?”.'
      if (me.start - me.min > 1.2) return 'đừng lặn sâu trước: từ lưng chừng phóng thẳng lên.'
      // name the widest gap: it is the one the arrow points at
      const rise = it.end - it.min - (me.end - me.min)
      const high = me.start - it.start
      const short = it.end - me.end
      const widest = Math.max(rise, high, short)
      if (widest < 0.7) return 'cho rõ hơn chút nữa: phóng lên dứt khoát như khi hỏi “hả?”.'
      if (widest === rise) return 'Mực chưa phóng lên: cao dần về cuối như khi hỏi “hả?”.'
      if (widest === high) return 'lấy đà thấp hơn một chút rồi mới phóng lên.'
      return 'phóng cao hơn chút nữa ở cuối.'
    }
    case 3:
      if (me.min - it.min > 2) return 'Mực còn bơi tít trên cao: hạ giọng xuống thật thấp để chạm viên ngọc.'
      if (me.min - it.min > 0.6) return 'lặn sâu hơn chút nữa, Mực chưa chạm viên ngọc.'
      if (half && me.end - me.min > 1) return 'chạm ngọc rồi ở lại dưới đáy, đừng ngoi lên vội.'
      if (me.start - it.start > 0.8) return 'bắt đầu thấp thôi rồi lặn xuống chạm ngọc.'
      if (!half && lowAt < 0.2) return 'lặn xuống đáy rồi mới ngoi lên, đừng phóng lên ngay.'
      if (!half && me.end - it.end > 0.8) return 'nán dưới đáy lâu hơn rồi mới ngoi lên.'
      return 'nhấn xuống đáy rõ hơn: thấp, trầm và thong thả.'
    case 4: {
      const low = it.start - me.start
      const flat = it.start - it.end - (me.start - me.end)
      if (flat > 0.7 && flat >= low) return 'thác còn thoải quá: đổ giọng xuống nhanh và sâu hơn.'
      if (low > 0.7) return 'trèo lên đỉnh thác đã: bắt đầu thật cao rồi mới đổ xuống.'
      return 'từ đỉnh thác trượt một mạch xuống, gọn và dứt khoát.'
    }
    default:
      return 'chữ này đọc nhẹ: chạm nước một cái thật ngắn rồi thôi.'
  }
}

const cap = (s: string) => s[0].toUpperCase() + s.slice(1)

export function tipFor(syllables: SurfSyllable[], results: SyllableResult[], waves: number[][], worst: number, verdict: Verdict): string {
  if (verdict === 'good') return syllables.length > 1 ? 'Mực lướt trọn cả chuỗi sóng!' : 'Mực lướt trọn con sóng!'
  const s = syllables[worst]
  const next = syllables[worst + 1]
  const text = advice(s.tone, results[worst], waves[worst], !!next && next.tone !== 3)
  const lead = verdict === 'near' ? 'gần rồi, ' : ''
  if (syllables.length < 2) return cap(lead + text)
  return `${s.hanzi ? `Chữ ${s.hanzi}` : `Âm ${s.spoken}`}: ${lead}${text}`
}

export function unheardTip(why: Unheard, syllables: SurfSyllable[]): string {
  const said = syllables.map((s) => s.written).join(' ')
  switch (why) {
    case 'quiet': return 'Mình chưa nghe rõ: nói to hơn hoặc đưa micro lại gần nhé.'
    case 'noisy': return 'Chỗ này hơi ồn, mình chưa nghe rõ: tìm chỗ yên hơn rồi thử lại nhé.'
    case 'short': return 'Tiếng ngắn quá, mình chưa nghe rõ: kéo dài thêm một chút nhé.'
    case 'long': return `Mình nghe dài quá: chỉ cần nói “${said}” thôi nhé.`
    case 'count': return `Mình chưa nghe đúng ${syllables.length} tiếng: nói “${said}” một lượt nhé.`
  }
}
