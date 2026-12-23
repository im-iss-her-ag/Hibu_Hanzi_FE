// What Mực says back when something is done to him. Pure. Not needed for the first paint, so it lives apart from
// lines.ts. Same voice and rules.
import type { Trip } from '../seats'

export type Reaction =
  | 'grab' | 'carried' | 'thrown' | 'thrownCross' | 'splat' | 'ink' | 'shaken' | 'caught'
  | 'pet' | 'squirt' | 'tickle' | 'annoyed' | 'sulk' | 'wake' | 'wakeDone' | 'dry' | 'revive' | 'turned' | 'forgot'

export const REACTIONS: Record<Reaction, readonly string[]> = {
  grab: ['Ơ, thả mình xuống!', 'Á, mình không biết bay đâu.', 'Nhẹ tay, mình mềm lắm.'],
  carried: ['Chuyển nhà êm phết. Cảm ơn nhé.', 'Đặt đâu mình ngồi đó. Ngoan chưa?', 'Được bế đi cũng sướng.'],
  thrown: ['Bay vui đấy, thêm lần nữa xem.', 'Mình bay được thật này.', 'Hạ cánh an toàn. Chấm mấy điểm?'],
  thrownCross: ['Mình là mực, không phải bóng.', 'Tay rảnh thế thì học một chữ đi.', 'Ném nữa là mình dỗi đấy.'],
  splat: ['Tường nhà bạn cứng thật.', 'Dẹt thế này thành mực một nắng mất.', 'Dán mình lên tường làm tranh à?'],
  ink: ['Gần mực thì đen, ai bảo trêu mình.', 'Đen màn hình rồi nhé. Tại bạn đấy.'],
  shaken: ['Khoan, mình thấy ba bạn đang lắc mình.', 'Lắc nữa là mực đặc lại mất.'],
  caught: ['Bắt được giữa trời. Tay nhanh đấy.', 'Đỡ kịp. Tha cho lần này.'],
  pet: ['Thôi thôi… thêm chút nữa cũng được.', 'Gãi đúng chỗ rồi đấy.', 'Được rồi, mình tạm tha.'],
  squirt: ['Nén mãi không được, xin lỗi nhé.', 'Nhẹ cả người.'],
  tickle: ['Nhột, nhột. Chọc một cái thôi chứ.', 'Mình không phải chuông cửa đâu.'],
  annoyed: ['{n} cái chọc rồi. Sao không chọc nút học?', 'Chọc {n} cái liền. Ngón tay khỏe ghê.'],
  sulk: ['Mình đang giận. Để mình quay đi một lát.', 'Học một chữ là mình quay lại ngay.'],
  wake: ['Giờ này còn học? Thôi được, một chữ thôi nhé.', 'Suỵt, mực đang ngủ. Một chữ rồi đi ngủ nha.'],
  wakeDone: ['Xong cả rồi còn chọc. Ngủ đi bạn.', 'Chữ đủ rồi, giờ thiếu mỗi giấc ngủ.'],
  dry: ['Mình khô quắt rồi. Một chữ thôi là nở lại.', 'Treo đây gió mát, mà thèm mực quá.'],
  revive: ['Nở ra rồi. Suýt thành đồ nhắm.', 'Có giọt mực là sống lại ngay.'],
  turned: ['Mình quay lưng rồi. Sang chữ khác đi.', 'Ngắm lưng mình cũng được, không tính tiền.'],
  forgot: ['Học trước quên sau, y như mình. Ôn lại là nhớ.'],
}

/** What a finished trip deserves; null when it was none of the learner's doing. */
export function tripReaction(t: Trip): Reaction | null {
  if (t.kind === 'moved' || t.kind === 'led') return null
  if (t.mood === 'fed-up') return 'ink'
  if (t.shaken) return 'shaken'
  if (t.caught) return 'caught'
  if (t.splats) return 'splat'
  if (t.kind === 'thrown') return t.mood === 'cross' ? 'thrownCross' : 'thrown'
  return 'carried'
}

/**
 * Each line at most once per visit, taking turns. When a reaction has nothing new left he keeps quiet: the face
 * still shows, and the joke is not worn out.
 */
export function createTeller() {
  const used = new Map<Reaction, number>()
  return (kind: Reaction, n = 0): string | null => {
    const i = used.get(kind) ?? 0
    const line = REACTIONS[kind][i]
    if (line === undefined) return null
    used.set(kind, i + 1)
    return line.replace('{n}', String(n))
  }
}

// ---------- the study view ----------

/** Staring at one character: the real stroke count and minutes, and something to do about it. */
export function dwellLine(strokes: number | null, seconds: number): string {
  const minutes = Math.max(1, Math.floor(seconds / 60))
  return `Chữ này ${strokes ? `${strokes} nét, ` : ''}bạn ngắm ${minutes} phút rồi. Viết thử đi.`
}

const RANDOM_RUN = 8
const RANDOM_WINDOW_MS = 25_000
const STEPS_OVER = 12
const STEP_WINDOW_MS = 60_000
export const BROWSE_QUIET_MS = 3 * 60_000

/** Flicking through characters. Feed it every press; `line` is what there is to say about the run so far, if anything. */
export function createBrowseWatch() {
  let randoms: number[] = []
  let steps: number[] = []
  let spoke = -Infinity
  return {
    push(how: 'step' | 'random', now: number): void {
      if (how === 'random') randoms = [...randoms.filter((t) => now - t < RANDOM_WINDOW_MS), now]
      else {
        randoms = [] // "liền": a step breaks the run
        steps = [...steps.filter((t) => now - t < STEP_WINDOW_MS), now]
      }
    },
    /** Asked once the pressing has paused, so the number is the final one. */
    line(now: number): string | null {
      if (now - spoke < BROWSE_QUIET_MS) return null
      const line = randoms.length >= RANDOM_RUN
        ? `Bấm ngẫu nhiên ${randoms.length} lần liền, bạn quay số à?`
        : steps.length > STEPS_OVER
          ? `${steps.length} chữ trong một phút. Dừng lại viết một chữ đi.`
          : null
      if (line) spoke = now
      return line
    },
  }
}
