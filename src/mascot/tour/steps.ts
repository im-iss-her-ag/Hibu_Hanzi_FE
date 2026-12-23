// What Mực shows on each screen. Data only: one short line per stop, saying what the learner gets out of it.
import { PASS_PERCENT } from '../../flashcard/engine/store'
import { PHASE_SIZE } from '../../flashcard/engine/types'
import type { SoulMood } from '../soul/rig'
import type { TourProps } from './Tour'

export type Screen = TourProps['screen']

export interface Step {
  id: string
  /** Selectors in order of preference: the first element on screen wins. Nothing on screen = the step is skipped. */
  target: readonly string[]
  say: string
  /** His own small face, pulled after he has pointed for a moment. */
  face: SoulMood
  /** `bump`: he bonks the button before pointing. `arrow`: a squirt of ink points the way. `home`: it is about his seat, he goes and sits in it. */
  trick?: 'bump' | 'arrow' | 'home'
}

export const TOURS: Record<Screen, readonly Step[]> = {
  today: [
    { id: 'start', target: ['[data-testid="today-view"] .td-hero .td-cta', '[data-testid="today-review"] .td-cta'], say: 'Bấm đây là vào học. Chữ nào trước, mình chọn sẵn rồi.', face: 'proud', trick: 'bump' },
    { id: 'goal', target: ['.td-field:has([data-testid="today-goal"])'], say: 'Ít mà đều thắng nhiều một hôm. Chọn vừa sức thôi.', face: 'sip', trick: 'arrow' },
    { id: 'search', target: ['.sh-search', '.sh-icon-btn.sh-only-sm'], say: 'Tìm bằng Hán Việt được luôn: gõ thử “hảo” xem.', face: 'read' },
    { id: 'library', target: ['.tabbar [data-tour="tab-library"]', '#app-rail .lib-head', '.sh-list-btn'], say: 'Cả kho chữ nằm đây, xếp theo cấp. Rảnh thì dạo.', face: 'wave' },
    { id: 'self', target: ['[data-testid="today-view"] .td-muc .seat'], say: 'Còn mình ở đây. Kéo, ném đều được, nhẹ tay thôi.', face: 'shy', trick: 'home' },
  ],
  studio: [
    { id: 'mode', target: ['.sheet .st-segmented'], say: 'Xem chữ, xem nét, rồi tự viết. Tay nhớ dai lắm.', face: 'write', trick: 'bump' },
    { id: 'sound', target: ['.sheet .st-audio'], say: 'Nghe cho đúng, rồi “Nói thử” kẻo đọc lệch thanh.', face: 'bubble' },
    { id: 'parts', target: ['.sheet .ct'], say: 'Chữ ghép từ mảnh. Nhớ mảnh là đỡ phải học vẹt.', face: 'think', trick: 'arrow' },
    { id: 'homophone', target: ['.sheet .hp-trigger'], say: 'Chữ trùng âm đứng chung một chỗ, đỡ nhầm về sau.', face: 'proud' },
    { id: 'review', target: ['.sheet .st-actions .rv-add'], say: 'Chữ nào sợ quên thì ghim vào ôn, tới hạn gặp lại.', face: 'happy' },
  ],
  library: [
    { id: 'levels', target: ['.lib-chips', '.lib-levels'], say: 'Chọn cấp HSK ở đây. Chưa chắc thì cứ từ cấp 1.', face: 'wave', trick: 'bump' },
    { id: 'cell', target: ['.lib-page .lib-cell', '.lib-cell'], say: 'Chạm một ô là mở chữ: âm, nét, chiết tự đủ cả.', face: 'happy' },
    { id: 'filter', target: ['.lib-filter'], say: 'Nhớ mang máng? Gõ âm hay nghĩa vào đây, mình lọc.', face: 'think', trick: 'arrow' },
  ],
  stats: [
    { id: 'retention', target: ['.sv-tile:has([data-testid="stats-retention"][data-ok])'], say: 'Nhớ được bao nhiêu phần, nhìn ô này. Khó xạo lắm.', face: 'scorn', trick: 'bump' },
    { id: 'levels', target: ['[data-testid="stats-levels"]'], say: 'Mỗi cấp đi tới đâu rồi. Lấp dần từng vạch.', face: 'sip' },
    { id: 'hardest', target: ['ul[data-testid="stats-hardest"]'], say: 'Chữ hay quên nằm đây. Bấm vào để gặp lại nó.', face: 'think', trick: 'arrow' },
  ],
  flash: [
    { id: 'stop', target: ['.fc-step.is-current button', '[data-testid="flash-continue"]'], say: 'Chặng tới của bạn đây. Bấm vào là lật thẻ luôn.', face: 'cheer', trick: 'bump' },
    { id: 'seal', target: ['.fc-node-seal', '.fc-progress'], say: `Đạt từ ${PASS_PERCENT}% trở lên là chặng được đóng dấu son.`, face: 'proud' },
    { id: 'random', target: ['.fc-home-actions button[title^="Ưu tiên"]'], say: `Trộn ${PHASE_SIZE} từ, lôi từ hay sai và chưa học ra trước.`, face: 'think', trick: 'arrow' },
  ],
}
