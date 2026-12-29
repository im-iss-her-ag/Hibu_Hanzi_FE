/** What a Chinese teacher really writes on a good (or not so good) test. Every one is in the library. */
export const MARKS = {
  full: { han: '满分', hanViet: 'mãn phân', meaning: 'điểm tuyệt đối' },
  great: { han: '优', hanViet: 'ưu', meaning: 'xuất sắc' },
  good: { han: '良', hanViet: 'lương', meaning: 'khá tốt' },
  push: { han: '加油', hanViet: 'gia du', meaning: 'cố lên' },
  done: { han: '完', hanViet: 'hoàn', meaning: 'hoàn thành' },
} as const
export type MarkKind = keyof typeof MARKS

/** 0..100 → the mark a teacher would give. */
export function markFor(percent: number): MarkKind {
  return percent >= 100 ? 'full' : percent >= 80 ? 'great' : percent >= 60 ? 'good' : 'push'
}
