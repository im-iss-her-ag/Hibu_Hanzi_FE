// Which squid belongs to a character, and what the banner of Hôm nay says. Pure: tested in lookup.test.ts.
import { folkOf } from '../order'
import { dayNumber } from '../sky'
import type { Weather } from '../types'

/** The word each of the hundred was born from, in id order. Written out so that a lesson never fetches the roster. */
export const CAST = '爷爷 奶奶 爸爸 妈妈 弟弟 妹妹 哥哥 姐姐 叔叔 姑姑 老师 医生 司机 理发 歌手 快递 阿姨 邻居 厨师 亲戚 实习 经理 同事 老板 保安 退休 会计 加班 秘书 客户 气 影 道 药 算 修 符 雷 剑 鬼 给 争 信 疑 忍 怒 谦 傲 迷 悟 热 冷 球 猫 变 游戏 明星 秘密 天才 机器人 网 鱼 船 蓝 浪 深 盐 珍珠 龙 岛 风 马 花 火 羊 种 金 骨 狼 土 日 月 雨 电 云 鸟 雪 伞 台风 彩虹 星 时间 地球 光 未来 卫星 黑 宇宙 忘 无'.split(' ')

/** 1..1000, or 0 when nobody was born from it. */
export const squidOf = (hanzi: string): number => CAST.indexOf(hanzi) + 1 || folkOf(hanzi)

/** One realm a day, all ten in turn. */
export const realmToday = (d: Date): number => (dayNumber(d) % 10) + 1

const NOW: Record<Weather, string> = {
  clear: 'trời trong', cloudy: 'nhiều mây', wind: 'có gió', drizzle: 'mưa bụi', rain: 'mưa rào', storm: 'có giông', fog: 'sương mù', snow: 'có tuyết', petals: 'hoa rơi', leaves: 'lá rụng', fireflies: 'có đom đóm', meteors: 'có sao băng',
}
export function skyLine(d: Date, weather: Weather): string {
  const h = d.getHours()
  const when = h < 5 || h >= 22 ? 'Đêm nay' : h < 11 ? 'Sáng nay' : h < 13 ? 'Trưa nay' : h < 18 ? 'Chiều nay' : 'Tối nay'
  return `${when} ${NOW[weather]}.`
}

export const firstSentence = (text: string): string => text.split(/(?<=[.!?…])\s/)[0]
