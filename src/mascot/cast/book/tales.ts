// The side stories: two of the family who have a past together, and a few lines of easy Chinese to read on the way.
// By realm, one each; the stories themselves are in tale/t<N>.ts, fetched when they are opened (Story.tsx).

/** [who has to have been met, the title, its own scene when the realm's will not do] of the tale of realm 1, 2, … 10. */
export const TALES: readonly (readonly [who: readonly [number, number], title: string, place?: number])[] = [
  [[4, 28], 'Phần cơm gửi nhầm', 12],
  [[12, 34], 'Bệnh nhân quen mặt'],
  [[24, 21], 'Hai cốc cà phê'],
  [[31, 39], 'Người hay khen sân sạch'],
  [[45, 46], 'Cùng một chữ Tâm'],
  [[57, 96], 'Đêm diễn một khán giả', 13],
  [[70, 71], 'Gió ghé mỗi năm'],
  [[77, 68], 'Viên ngọc tìm cả đời'],
  [[83, 60], 'Dạy máy khóc'],
  [[97, 91], 'Lần nín thở'],
]

export const canRead = (realm: number, met: Readonly<Record<number, number>>): boolean => TALES[realm - 1][0].every((id) => met[id])
