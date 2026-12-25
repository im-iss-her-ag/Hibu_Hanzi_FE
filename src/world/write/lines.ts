// What the squid says while its name is being written. It cheers and shrugs; it never scolds.
export const LINES = {
  start: ['Viết tên tui hả? Từ từ thôi, tui đứng yên.', 'Ô, sắp có tên trên giấy rồi.', 'Đồ theo nét mờ là được, mình xem cho.', 'Cứ từ từ. Tớ không đi đâu hết.'],
  miss: ['Nét này đi lạc một tí.', 'Gần rồi, thử lại nhé.', 'Không sao, giấy còn nhiều.', 'Bút hơi bướng, kệ nó.'],
  hint: ['Đó, cái nét đang sáng ấy.', 'Nhìn nét sáng rồi đồ theo nhé.'],
  more: ['Được một chữ rồi, còn nữa.', 'Chữ này ổn đó, sang chữ tiếp.'],
} as const
export type Occasion = keyof typeof LINES

/** `n` counts how often it was asked, so that the same line does not come twice in a row. */
export const line = (when: Occasion, n: number): string => LINES[when][Math.abs(n) % LINES[when].length]
