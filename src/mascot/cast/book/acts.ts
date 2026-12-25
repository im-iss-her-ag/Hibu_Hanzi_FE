// How far the story of Mực's missing character goes. Light: the lines are in story.ts, fetched when it is opened.

export const ACTS = ['Trang trắng', 'Đêm có mùi đất', 'Đang chờ duyệt', 'Lá bùa không gọi được', 'Hai cánh cửa', 'Vụ án hai mảnh', 'Dấu tua trên lưng đảo', 'Người đỡ không kêu', 'Năm sắc đen', 'Thứ hố đen không nuốt', 'Người cầm bút'] as const

/** The act to read next; null when the story is told. Open to everybody, one after the other: it is a mystery. */
export const nextAct = (read: number): number | null => (read < ACTS.length ? read + 1 : null)
