// Soát cả bộ: tên bị ghi đè giữa các file, chữ chưa có cảnh, chữ dùng chung trỏ vào chỗ trống.
// Dùng: node cong-cu/kiem.cjs          node cong-cu/kiem.cjs ten   (liệt kê mọi tên đã có, theo từng tệp)
const vm = require('vm'), fs = require('fs'), path = require('path')
const goc = path.join(__dirname, '..')
const FILE = fs.readFileSync(path.join(goc, 'nap.js'), 'utf8').match(/of \[(.*?)\]/)[1].match(/[\w/-]+/g)
const BANG = ['NHAN_VAT', 'DO_THEM', 'DO_CANH', 'THE_TAY', 'VIEC', 'CANH', 'CHUNG']
const gia = { getContext: () => null, style: {}, setAttribute() {}, append() {} }
const c = vm.createContext({ console, window: {}, performance: { now: () => 0 }, document: { createElement: () => gia, createElementNS: () => gia, head: gia, write() {} } })
const chu = {}
let loi = 0
for (const f of FILE) {
  try { vm.runInContext(fs.readFileSync(path.join(goc, f + '.js'), 'utf8'), c, { filename: f + '.js' }) }
  catch (e) { loi++; console.log('LỖI NẠP', f, e.message); continue }
  for (const b of BANG) {
    const o = vm.runInContext(`typeof ${b} === 'undefined' ? null : ${b}`, c)
    for (const [k, v] of Object.entries(o ?? {})) {
      const id = b + '.' + k, cu = chu[id]
      if (cu && cu.v !== v) { loi++; console.log('GHI ĐÈ', id, ':', cu.f, '->', f) }
      if (!cu || cu.v !== v) chu[id] = { f, v }
    }
  }
}
if (process.argv[2] === 'ten') {
  for (const b of BANG.slice(0, 5)) for (const f of FILE) {
    const l = Object.entries(chu).filter(([k, v]) => k.startsWith(b + '.') && v.f === f).map(([k, v]) => k.slice(b.length + 1) + (v.v?.ten ? ` (${v.v.ten})` : ''))
    if (l.length) console.log(`${b} · ${f}: ${l.join(', ')}`)
  }
  process.exit()
}
const { NHOM, CANH, CHUNG } = vm.runInContext('({ NHOM, CANH, CHUNG })', c)
let co = 0, tong = 0
for (const n of NHOM) {
  const thieu = [...n.chu].filter((x) => !CANH[CHUNG[x] ?? x])
  tong += n.chu.length; co += n.chu.length - thieu.length
  console.log(`${n.so}. ${n.ten}: ${n.chu.length - thieu.length}/${n.chu.length}${thieu.length ? '  thiếu ' + thieu.join('') : ''}`)
}
console.log(`Tổng ${co}/${tong}, ${loi} lỗi`)
