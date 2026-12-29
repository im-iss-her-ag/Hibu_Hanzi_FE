/* 7. CÂY, HOA, QUẢ: nhân vật, đồ vật và cảnh của nhóm.
   Ba vật đầu (táo, cây táo) và hai cảnh 苹, 本 là MẪU: tỉ lệ mắt, số mảng, độ dày nét, nhịp diễn của mọi đồ vật theo đây. */
Object.assign(NHAN_VAT, {
  tao: vat('Quả táo', 104, 92, outline([[0, -82, 0.6], [22, -92], [44, -82], [54, -56], [47, -26], [29, -4], [12, 0], [0, -4, 0.8], [-13, 0], [-31, -5], [-48, -28], [-53, -57], [-43, -83], [-21, -91]]), { x: 14, y: -47, to: 1.35 }, (k) => {
    const mau = k === 'mau'
    return [{ lop: 'sau', thu: 0, goc: [0, -80], lac: 0.4, ve: vach('M0-76C0-90 3-98 9-106', mau ? M.nau : M.muc, 5.4) },
      { lop: 'than', thu: 1, goc: [4, -92], lac: 1.6, vien: 1, ve: mien('M4-92C10-110 28-117 47-112C43-95 25-85 4-92Z', mau ? M.luc : M.muc) + vach('M12-96C22-99 30-103 38-108', mau ? '#46703a' : GIAY, 2) },
      { lop: 'than', thu: 0, goc: [-34, -60], ve: vach('M-40-60C-39-70-34-76-27-79', mau ? '#e58a78' : GIAY, 4) }]
  }, { mau: { do: 'var(--son)', mau: M.son } }),
})
{
  /* Cây táo: tán và thân là một miếng liền. tron = 1 thì táo trên cây không đỏ, để nhường màu đỏ cho phần đang nhấp nháy. */
  const dang = outline([[0, -150], [27, -147], [46, -134], [62, -116], [66, -93], [57, -73], [36, -64], [12, -62, 0.5], [9.5, -48], [10, -26], [15, -10], [29, -1, 0.6], [14, 0], [0, -2.5], [-15, 0], [-28, -1.5, 0.6], [-14, -11], [-9, -28], [-9.5, -48], [-13, -62, 0.5], [-37, -63], [-58, -74], [-66, -95], [-60, -118], [-46, -134], [-26, -146]])
  const mon = (tron) => (k) => {
    const mau = k === 'mau', qua = (x, y, r) => cham(x, y, r, tron ? (mau ? '#7fa765' : MUC) : mau ? M.son : SON, tron && !mau ? `stroke="${GIAY}" stroke-width="2.2"` : '') + vach(`M${x} ${y - r}q.5-4 3-6`, tron ? (mau ? '#46703a' : GIAY) : mau ? M.nau : GIAY, 2)
    return [...(mau ? [{ lop: 'than', thu: 0, goc: [0, -30], ve: mien(outline([[-12.8, -62.6, 0.4], [0, -60], [11.8, -62.6, 0.4], [10.3, -48], [10.8, -26], [15.8, -10.8], [30, -1, 0.6], [14, 0.8], [0, -1.7], [-15, 0.8], [-29, -1.5, 0.6], [-14.8, -11.8], [-9.8, -28], [-10.3, -48]]), M.nau) + vach('M-3-44V-18M4-34V-12', '#63361f', 2.2) }] : [{ lop: 'than', thu: 0, goc: [0, -30], ve: vach('M-3-42V-20M4-32V-12', GIAY, 2) }]),
      ...[[-41, -101, 7.5], [38, -118, 7.5], [43, -84, 7], [-20, -130, 6.5]].map(([x, y, r], i) => ({ lop: 'than', thu: 1 + i, goc: [x, y - r - 5], lac: 0.9, ve: qua(x, y, r) }))]
  }
  const cay = (ten, tron) => vat(ten, 100, 150, dang, { x: 14, y: -98, to: 1.6 }, mon(tron), { mau: { mau: M.luc } })
  Object.assign(NHAN_VAT, { caytao: cay('Cây táo', 0), caytaotron: cay('Cây táo (táo xanh)', 1) })
}
/** gocdo a b: gốc cây nhấp nháy đỏ từ giây a tới giây b. */
DO_THEM.gocdo = (k, a, b) => [{ lop: 'than', thu: 0, goc: [0, -10], sang: nhapDo(+a, +b), ve: mien(outline([[-10.4, -31, 0.4], [0, -28.5], [11, -31, 0.4], [11.6, -26], [16.3, -11.3], [30.8, -1, 0.6], [14, 1.2], [0, -1.3], [-15, 1.2], [-29.8, -1.5, 0.6], [-15.2, -12.3], [-10.4, -28]]), k === 'mau' ? M.son : SON) }]

Object.assign(CANH, {
  苹: {
    lon: 6, dat: 800, vai: { tao: { x: 512 } },
    dien: ['1.3 tao nhin trai', '2.1 tao nhin phai', '2.9 tao nhin ta', '3.3 tao nhay 2 20', '4.6 tao mat vui 1.2', '4.7 tao nghieng 7 0.9', '6.3 tao nhin len', '7 tao nhin ta'],
  },
  本: {
    lon: 4.6, dat: 884, vai: { caytaotron: { x: 668, them: ['gocdo 2.7 7.2'] }, muc: { x: 206, lon: 0.86 } },
    dien: ['1.3 muc nhin caytaotron', '1.6 caytaotron nhin muc', '2.2 muc tay P chixuong 0.35', '2.6 muc nhin xuong', '2.9 caytaotron nhin xuong', '3.1 caytaotron nhun', '3.9 muc nhin ta', '4 muc mat vui 0.9', '5 muc nhin xuong', '5.6 caytaotron nhin ta', '6.4 muc nhin ta', '7.2 muc tay P nghi 0.4'],
  },
})
/* ---------- Hoa, lá, quả ---------- */
{
  const bau = (x, y, rx, ry, m, them = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${m}" ${them}/>`
  /** Viền của một sợi dày mỏng khác nhau: [[x, y, nửa bề dày, độ mềm], …] từ gốc tới ngọn. */
  const soi = (P) => { const n = P.length, L = [], R = []; P.forEach(([x, y, w, k], i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = (b[0] - a[0]) / d, v = (b[1] - a[1]) / d; L.push([x + v * w, y - u * w, k]); R.unshift([x - v * w, y + u * w, k]) }); return outline([...L, ...R]) }
  const la = (x, y, dai, rong, xoay, m, gan) => `<g transform="translate(${x} ${y}) rotate(${xoay})">${mien(`M0 0C${dai * 0.18}-${rong} ${dai * 0.68}-${rong * 0.95} ${dai} 0C${dai * 0.7} ${rong * 0.8} ${dai * 0.25} ${rong * 0.85} 0 0Z`, m)}${gan ? vach(`M${dai * 0.12} 0Q${dai * 0.45}-1.500 ${dai * 0.76} 0`, gan, 2) : ''}</g>`
  const xanhDam = '#46703a'
  /** Viền bao quanh một đám hình tròn [x, y, r], nhìn từ tâm c: dùng cho chùm nho. */
  const chum = (Q, [cx, cy], n = 72) => 'M' + Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI, u = C(a), v = S(a); let d = 0; for (const [x, y, r] of Q) { const b = (x - cx) * u + (y - cy) * v, h = b * b - (x - cx) ** 2 - (y - cy) ** 2 + r * r; if (h > 0) d = Math.max(d, b + Math.sqrt(h)) } return `${f(cx + u * d)} ${f(cy + v * d)}` }).join('L') + 'Z'
  /** Bông hoa có cuống: n cánh, tâm ở độ cao h, cánh vươn tới R, kẽ cánh ở r. */
  const dangHoa = (n, h, R, r) => { const P = [], b = PI / n; for (let i = 0; i < n; i++) for (const [k, q, m] of [[-0.62, R * 0.9, 1], [0, R, 1], [0.62, R * 0.9, 1], [1, r, 0.15]]) { if (i === n - 1 && k === 1) continue; const a = PI / 2 + b + i * 2 * b + k * b; P.push([C(a) * q, -h + S(a) * q, m]) } return outline([[3.6, -h + r * 0.96, 0.15], [3.8, 0, 0.2], [-3.8, 0, 0.2], [-3.6, -h + r * 0.96, 0.15], ...P]) }
  const hoa = (ten, n, h, R, r, nhuy, m, net, laVe) => vat(ten, R * 2, h + R, dangHoa(n, h, R, r), { x: nhuy * 0.5, y: -h, to: 1.45 }, () => [{ lop: 'sau', thu: 1, goc: [0, -h * 0.4], ve: laVe }, { lop: 'than', thu: 0, goc: [0, 0], ve: vach(`M0-2V${-h + r * 0.9}`, M.luc, 8) },
    { lop: 'than', thu: 1, goc: [0, -h], ve: Array.from({ length: n }, (_, i) => { const a = PI / 2 + ((2 * i + 1) * PI) / n; return vach(`M${f(C(a) * (nhuy + 6))} ${f(-h + S(a) * (nhuy + 6))}L${f(C(a) * R * 0.76)} ${f(-h + S(a) * R * 0.76)}`, net, 3) }).join('') }, { lop: 'than', thu: 2, goc: [0, -h], ve: cham(0, -h, nhuy, M.nghe) }], { mau: { mau: m }, mauMat: M.muc })
  const cuong = (d, m = M.nau, w = 5.4) => ({ lop: 'sau', thu: 0, goc: [0, -80], lac: 0.4, ve: vach(d, m, w) })
  const bong = (d, m) => ({ lop: 'than', thu: 0, goc: [-30, -60], ve: vach(d, m, 4) })
  const quaNho = [[-30, -86, 16], [-10, -92, 16], [11, -92, 16], [31, -85, 16], [-37, -66, 16], [-14, -68, 17], [12, -68, 17], [37, -65, 16], [-25, -46, 16], [0, -46, 17], [25, -46, 16], [-13, -26, 15.5], [12, -26, 15.5], [0, -13, 13]]
  const laDoi = la(0, -8, 58, 14, -24, M.luc, xanhDam) + la(0, -6, 56, 14, -158, M.luc, xanhDam)
  Object.assign(NHAN_VAT, {
    hoahong: hoa('Hoa hồng nhạt', 5, 92, 44, 21, 19, M.hong, '#b84a68', la(0, -14, 44, 11, -38, M.luc, xanhDam) + la(0, -24, 40, 10, -146, M.luc, xanhDam)),
    hoatrang: hoa('Hoa cúc trắng', 8, 64, 38, 25, 18, M.trang, '#dcd0b8', la(0, -10, 36, 9, -150, M.luc, xanhDam)),
    hoatim: hoa('Hoa tím', 6, 68, 38, 21, 17.5, M.tia, '#6b3660', la(0, -10, 36, 9, -30, M.luc, xanhDam)),
    hoato: hoa('Đoá hoa', 6, 82, 62, 31, 27, M.hong, '#b84a68', laDoi),
    nuhoa: vat('Nụ hoa', 50, 118, outline([[0, -118, 0.5], [12, -104], [23, -84], [22, -62], [10, -50], [3.8, -46, 0.3], [3.8, 0, 0.2], [-3.8, 0, 0.2], [-3.8, -46, 0.3], [-11, -50], [-23, -63], [-23, -85], [-12, -104]]), { x: 10, y: -78, to: 1.4 }, () => [{ lop: 'sau', thu: 1, goc: [0, -8], ve: laDoi }, { lop: 'than', thu: 0, goc: [0, 0], ve: vach('M0-2V-48', M.luc, 8) + mien('M-23-68C-16-62-12-62-8-66L0-58L8-66C12-62 16-62 23-68C23-56 12-47 0-47S-23-56-23-68Z', M.luc) }, { lop: 'than', thu: 1, goc: [0, -90], ve: vach('M0-112C-7-104-9-98-8-92', '#b84a68', 3) }], { mau: { mau: M.hong } }),
    khomco: vat('Khóm cỏ', 124, 86, outline([[-52, 0, 0.5], [-66, -34, 0.25], [-46, -22, 0.4], [-50, -62, 0.25], [-30, -36, 0.4], [-24, -82, 0.25], [-9, -46, 0.4], [4, -88, 0.25], [12, -46, 0.4], [32, -74, 0.25], [31, -36, 0.4], [55, -58, 0.25], [46, -22, 0.4], [67, -32, 0.25], [52, 0, 0.5], [0, 1]]), { x: 14, y: -23, to: 1.5 }, () => [
      ...[[-44, 82, -112, 0], [-26, 104, -100, 1], [-4, 112, -92, 2], [20, 104, -80, 3], [42, 84, -66, 4]].map(([x, d, a, i]) => ({ lop: 'sau', thu: 0, goc: [x, 0], dong: (t, s) => `rotate(${f((S(t * 2.3 - i * 0.55) * 5 + S(t * 0.9 - i * 0.3) * 5) * s)} ${x} 0)`, ve: la(x, 0, d, 8, a, i % 2 ? '#7fa765' : xanhDam) })),
      ...[[-58, 40, -120, 0], [-32, 46, -104, 1], [34, 46, -74, 3], [58, 40, -58, 4]].map(([x, d, a, i]) => ({ lop: 'than', thu: 1, goc: [x, 0], dong: (t, s) => `rotate(${f(S(t * 2.3 - i * 0.55) * 8 * s)} ${x} 0)`, ve: la(x, 0, d, 6, a, '#86b069') }))], { mau: { mau: M.luc } }),
    laxanh: vat('Chiếc lá', 88, 136, outline([[4, -136, 0.3], [18, -116], [38, -88], [43, -58], [28, -30], [5, -19, 0.6], [1, -10], [-4, 0, 0.6], [-9, -1, 0.6], [-5, -12], [-3, -19, 0.6], [-28, -28], [-44, -56], [-38, -88], [-15, -118]]), { x: 14, y: -68, to: 1.5 }, () => [{ lop: 'than', thu: 0, goc: [0, -20], ve: vach('M-5-4Q-1-20 0-34M1-86Q1-104 4-122', '#a8cc86', 4) }, { lop: 'than', thu: 1, goc: [0, -60], ve: vach('M0-34Q14-38 27-50M0-34Q-14-37-29-48M1-86Q16-90 27-102M1-86Q-13-90-25-101M2-104Q9-107 14-114M2-104Q-6-107-10-113', '#a8cc86', 3) }], { mau: { mau: M.luc } }),
    caythong: vat('Cây thông', 112, 158, outline([[0, -158, 0.4], [14, -134], [31, -114, 0.35], [17, -113, 0.4], [28, -92], [46, -72, 0.35], [28, -72, 0.4], [40, -50], [58, -28, 0.35], [34, -24, 0.7], [9, -23, 0.3], [10, 0, 0.3], [-10, 0, 0.3], [-9, -23, 0.3], [-35, -24, 0.7], [-58, -29, 0.35], [-39, -51], [-28, -72, 0.4], [-46, -73, 0.35], [-27, -93], [-17, -113, 0.4], [-31, -115, 0.35], [-13, -135]]), { x: 13, y: -56, to: 1.5 }, () => [{ lop: 'ao', thu: 0, goc: [0, 0], ve: mien('M-14-24.500Q0-21 14-24.500V4H-14Z', M.nau) }, { lop: 'than', thu: 1, goc: [0, -100], ve: vach('M-18-113Q0-104 17-113M-28-72Q0-60 28-72', '#33573f', 4) },
      ...[[-30, -37, 0], [33, -39, 1], [20, -99, 2]].map(([x, y, i]) => ({ lop: 'truoc', thu: 2, goc: [x, y - 8], lac: 1.6, dong: i === 1 ? (t) => { const u = t - 3.35, r = Math.max(0, u), y1 = 28, a = 0.42; if (u <= 0 || t > 7.6) return ''; const b = r < a ? y1 * (r / a) ** 2 : y1 - 10 * Math.max(0, S(kep((r - a) / 0.34) * PI)); return `translate(${f(12 * kep(r / 0.9))} ${f(b)})` } : undefined, ve: mien(outline([[x, y - 10], [x + 7, y - 5], [x + 6.5, y + 5], [x, y + 11], [x - 6.5, y + 5], [x - 7, y - 5]]), M.nau) + vach(`M${x - 5} ${y - 2}L${x} ${y + 1}L${x + 5} ${y - 2}M${x - 4} ${y + 4}L${x} ${y + 7}L${x + 4} ${y + 4}`, '#b97a4e', 1.8) }))], { mau: { mau: '#417052' } }),
    tre: vat('Cây tre', 34, 190, outline([[-13, -186, 0.3], [13, -192, 0.3], [13, -150, 0.8], [16, -146], [13, -142, 0.8], [14, -102, 0.8], [17.5, -98], [14, -94, 0.8], [15, -52, 0.8], [18.5, -48], [15, -44, 0.8], [16, 0, 0.3], [-16, 0, 0.3], [-15, -44, 0.8], [-18.5, -48], [-15, -52, 0.8], [-14, -94, 0.8], [-17.5, -98], [-14, -102, 0.8], [-13, -142, 0.8], [-16, -146], [-13, -150, 0.8]]), { x: 7.2, y: -74, to: 1.35 }, () => [{ lop: 'than', thu: 0, goc: [0, -90], ve: [[-146, 14], [-98, 15.5], [-48, 16.5]].map(([y, r]) => vach(`M${-r} ${y}Q0 ${y + 4} ${r} ${y}`, xanhDam, 4)).join('') + bau(0, -189, 12.6, 3, '#d5d99a') + vach('M-8-138V-116M-9-38V-14', '#a3c67e', 3.4) },
      { lop: 'sau', thu: 1, goc: [14, -146], lac: 0.8, vien: 1, ve: vach('M14-146L30-160', xanhDam, 3) + la(26, -156, 40, 7, -62, M.luc) + la(28, -158, 44, 7, -22, M.luc) + la(26, -155, 38, 6.5, 14, xanhDam) }, { lop: 'sau', thu: 2, goc: [-14, -98], lac: 0.8, vien: 1, ve: vach('M-14-98L-28-110', xanhDam, 3) + la(-25, -107, 40, 7, -122, M.luc) + la(-27, -109, 42, 7, -162, M.luc) + la(-25, -106, 34, 6.5, 164, xanhDam) }], { mau: { mau: '#79a656' } }),
    le: vat('Quả lê', 92, 110, outline([[0, -106], [13, -102], [20, -86], [25, -68], [39, -49], [46, -28], [37, -7], [14, 0], [0, -3], [-15, 0], [-37, -7], [-46, -29], [-40, -50], [-25, -69], [-19, -88], [-12, -102]]), { x: 14, y: -36, to: 1.45 }, () => [cuong('M0-102C-1-112 2-120 8-126'), { lop: 'than', thu: 1, goc: [4, -112], lac: 1.6, vien: 1, ve: la(3, -112, 40, 11, -24, M.luc, xanhDam) }, bong('M-28-50C-21-58-14-67-12-82', '#dbd584'), { lop: 'than', thu: 1, goc: [0, -30], ve: chamBi('#8f8a34', [[26, -44, 1.5], [33, -30, 1.5], [22, -18, 1.5], [-30, -16, 1.5], [10, -72, 1.4], [-20, -10, 1.4], [6, -88, 1.3]]) }], { mau: { mau: '#bab045' }, mauMat: M.muc }),
    quadao: vat('Quả đào', 108, 96, outline([[3, -87, 0.5], [24, -93], [46, -80], [54, -54], [45, -25], [23, -6], [1, 3, 0.4], [-21, -6], [-45, -25], [-54, -54], [-45, -80], [-22, -93]]), { x: 14, y: -44, to: 1.45 }, () => [{ lop: 'sau', thu: 0, goc: [0, -86], lac: 1.2, ve: la(0, -86, 46, 12, -20, M.luc, xanhDam) + la(0, -86, 44, 12, -158, M.luc, xanhDam) }, { lop: 'ao', thu: 0, goc: [40, -50], ve: mien('M26-95C42-85 44-66 42-50C39-28 24-10 3 0L10 10H70V-95Z', '#e58380') }, { lop: 'than', thu: 1, goc: [0, -86], ve: vach('M3-86C-6-80-10-74-10.500-66', '#cc5f62', 3.4) }, bong('M-43-50C-43-62-39-71-32-77', '#fbd3c2')], { mau: { mau: '#ee9f8c' }, mauMat: M.muc }),
    hong: vat('Quả hồng', 116, 84, outline([[0, -82], [28, -84], [50, -70], [58, -42], [48, -14], [24, -1], [0, -2], [-25, -1], [-49, -15], [-58, -43], [-50, -71], [-27, -84]]), { x: 14, y: -36, to: 1.45 }, () => [cuong('M0-78V-94', '#6d5a30', 7), { lop: 'than', thu: 1, goc: [0, -80], lac: 0.4, ve: mien(outline([[0, -72, 0.4], [-12, -58], [-22, -67, 0.6], [-40, -68, 0.6], [-34, -80, 0.8], [-16, -88], [0, -85, 0.6], [16, -88], [34, -80, 0.8], [40, -68, 0.6], [22, -67, 0.6], [12, -58]]), '#7a8a3f') + vach('M-6-80Q-18-80-27-75M6-80Q18-80 27-75', '#5d6b2c', 2.4) }, bong('M-48-40C-48-47-46-53-42-58', '#f3b27a')], { mau: { mau: '#dc7830' } }),
    man: vat('Quả mận', 78, 78, outline([[0, -75, 0.6], [18, -78], [35, -64], [40, -40], [32, -14], [14, -1], [0, 0], [-15, -1], [-33, -15], [-40, -41], [-34, -65], [-17, -78]]), { x: 13, y: -36, to: 1.4 }, () => [cuong('M0-73C0-84 3-92 8-98', '#6d5a30', 4.4), { lop: 'than', thu: 1, goc: [0, -74], ve: vach('M0-74C-8-68-11-62-12-55', '#5f1f33', 3.2) }, bong('M-30-36C-31-46-28-55-23-61', '#c0647c')], { mau: { mau: '#8c3049' } }),
    chuoi: vat('Nải chuối', 128, 110, soi([[-46, -103, 5.5, 0.6], [-49, -88, 7], [-49, -66, 15], [-33, -38, 20], [-3, -23, 22], [28, -29, 19], [52, -50, 11], [62, -66, 5, 0.6]]), { giua: -1, x: 14, y: -26, to: 1.45 }, () => [
      { lop: 'sau', thu: 1, goc: [-46, -98], lac: 0.3, vien: 1, ve: `<g transform="rotate(-18 -47 -98)">${mien(soi([[-46, -103, 5.5, 0.6], [-49, -88, 7], [-49, -66, 14], [-33, -40, 18], [-3, -27, 19], [28, -32, 16], [50, -50, 9], [59, -64, 4.5, 0.6]]), '#cf9a2b')}${mien('M54-60L58-69L66-64L61-55Z', '#6d4a24')}</g>` },
      { lop: 'sau', thu: 2, goc: [-46, -98], lac: 0.5, vien: 1, ve: `<g transform="rotate(-37 -47 -98)">${mien(soi([[-46, -103, 5.5, 0.6], [-49, -88, 7], [-49, -68, 12], [-33, -44, 15], [-3, -32, 16], [26, -36, 13], [46, -52, 8], [54, -64, 4, 0.6]]), '#e3b23c')}${mien('M50-60L53-69L61-64L56-56Z', '#6d4a24')}</g>` },
      { lop: 'than', thu: 0, goc: [-46, -98], ve: mien('M-53-86L-52-107L-39-105L-42-87Z', '#7d6a2c', 'stroke="#7d6a2c" stroke-width="2" stroke-linejoin="round"') + mien('M57-60L59.500-70L67-66L64-56Z', '#6d4a24', 'stroke="#6d4a24" stroke-width="2" stroke-linejoin="round"') + vach('M-51-62C-44-34-20-14 2-12C22-12 38-22 50-36', '#c4922a', 3.4) }], { mau: { mau: '#e8bd45' }, mauMat: M.muc }),
    nho: vat('Chùm nho', 106, 108, chum(quaNho, [0, -56]), { x: 13, y: -58, to: 1.45 }, () => [cuong('M0-100C-1-112 3-122 12-128'), { lop: 'than', thu: 2, goc: [6, -106], lac: 1.2, vien: 1, ve: mien(outline([[4, -106, 0.4], [14, -124], [28, -122, 0.5], [40, -130, 0.4], [46, -116, 0.5], [60, -110, 0.4], [48, -98, 0.6], [46, -86, 0.4], [32, -90, 0.6], [18, -92]]), M.luc) + vach('M12-107Q28-110 46-109M26-109L36-119M26-109L37-97', xanhDam, 2.4) },
      ...quaNho.map(([x, y, r], i) => ({ lop: 'than', thu: Math.floor(i / 5), goc: [x, y], dong: (t, s) => { const u = t - 3.1 - (100 + y) * 0.007; return u > 0 && u < 1.2 ? `translate(0 ${f(S(u * 14) * 3.2 * Math.exp(-u * 4) * s)})` : '' }, ve: cham(x, y, r - 0.8, i % 3 === 1 ? '#8a4a7c' : i % 3 ? '#75406f' : '#7f4676') + (i === 5 || i === 6 ? '' : vach(`M${f(x - r * 0.52)} ${f(y - r * 0.12)}Q${f(x - r * 0.42)} ${f(y - r * 0.5)} ${f(x - r * 0.06)} ${f(y - r * 0.58)}`, '#b987ae', 2.6)) }))], { mau: { mau: '#6b3a66' } }),
    duahau: vat('Quả dưa hấu', 116, 102, outline([[0, -102], [28, -98], [50, -78], [58, -50], [50, -22], [28, -3], [0, 0], [-29, -3], [-51, -22], [-58, -51], [-50, -79], [-27, -98]]), { x: 14, y: -44, to: 1.5 }, () => [cuong('M0-98C-2-110 8-116 14-112C19-108 14-102 10-106', '#7a9f4f', 4.6), { lop: 'ao', thu: 0, goc: [0, -100], ve: vach('M0-102Q-3-92 1-84T0-70M0-22Q-3-14 1-8T0 2M-12-100C-34-88-28-74-38-60C-46-46-34-34-36-20C-36-8-22-4-14 2M12-100C34-88 28-74 38-60C46-46 34-34 36-20C36-8 22-4 14 2M-34-98C-56-82-52-62-60-50S-52-18-40-4M34-98C56-82 52-62 60-50S52-18 40-4', '#325c39', 8) }], { mau: { mau: '#5f9150' } }),
    miengdua: vat('Miếng dưa hấu', 104, 80, outline([[2, -80, 0.4], [16, -62], [36, -34], [52, -15, 0.6], [38, -4], [0, 1], [-38, -4], [-52, -15, 0.6], [-35, -35], [-13, -63]]), { x: 13, y: -32, to: 1.45 }, () => [{ lop: 'ao', thu: 0, goc: [0, -10], ve: mien('M-60-84H60V-24Q0-4-60-24Z', '#f0ead0') + mien('M-60-84H60V-29Q0-9-60-29Z', '#d6493f') }, { lop: 'than', thu: 1, goc: [0, -40], ve: [[0, -58, 0], [-20, -45, 12], [21, -44, -12], [-30, -28, 14], [31, -27, -14], [0, -20, 0]].map(([x, y, a]) => bau(0, 0, 1.9, 3.4, M.muc, `transform="translate(${x} ${y}) rotate(${a})"`)).join('') }], { mau: { mau: M.luc } }),
    xoai: vat('Quả xoài', 112, 90, outline([[-14, -90], [10, -86], [34, -70], [52, -46], [55, -22], [40, -4], [14, 0], [-14, 0], [-40, -10], [-54, -34], [-52, -62], [-36, -83]]), { giua: -4, x: 14, y: -42, to: 1.45 }, () => [cuong('M-24-84C-26-94-24-100-20-106'), { lop: 'sau', thu: 1, goc: [-22, -96], lac: 1.4, ve: la(-22, -95, 44, 10, -14, M.luc, xanhDam) }, { lop: 'ao', thu: 0, goc: [-50, -80], ve: mien('M-70-30C-46-36-34-58-10-64C10-69 14-84 6-100H-70Z', '#d3763a') }, bong('M28-62C37-54 43-45 46-35', '#f7d483')], { mau: { mau: '#e5aa3c' }, mauMat: M.muc }),
    dauha: vat('Quả đậu Hà Lan', 160, 62, outline([[-76, -40, 0.5], [-58, -52], [-28, -60], [4, -62], [38, -58], [64, -46], [80, -36, 0.4], [64, -18], [36, -4], [2, 0], [-32, -4], [-60, -18]]), { x: 14, y: -31, to: 1.4 }, () => [{ lop: 'sau', thu: 0, goc: [-74, -40], ve: vach('M-72-39C-82-42-88-48-90-56', xanhDam, 5) + la(-76, -40, 24, 7, -60, xanhDam) + la(-76, -40, 24, 7, 120, xanhDam) }, bong('M-46-46Q-22-54 4-54', '#a3c67e'),
      { lop: 'than', thu: 1, goc: [0, -31], ve: mien('', '#3f6b38'), song: (g, t) => { const k = 23 * nay((t - 1.35) / 0.5) * (1 - muot((t - 7.15) / 0.3)); g.firstChild.setAttribute('d', k < 0.5 ? '' : `M-66-34C-40 ${f(-34 - k * 1.25)} 40 ${f(-34 - k * 1.25)} 68-34C40 ${f(-31 + k * 1.15)}-40 ${f(-31 + k * 1.15)}-66-34Z`) } }], { mau: { mau: '#6f9f4e' } }),
    hatdau: vat('Hạt đậu', 40, 38, outline([[0, -38], [14, -34], [20, -19], [14, -4], [0, 0], [-14, -4], [-20, -19], [-14, -34]]), { x: 7.6, y: -19, to: 1.3 }, () => [], { mau: { mau: '#a9cf6c' }, mauMat: M.muc }),
  })
  const mot = (ten, lon, dat, dien, them = {}) => ({ lon, dat, vai: { [ten]: { x: 512 } }, dien: dien.map((e) => e.replace('_', ten)), ...them })
  Object.assign(CANH, {
    花: { lon: 5.2, dat: 870, vai: { hoahong: { x: 512, lon: 1.1 }, hoatrang: { x: 240 }, hoatim: { x: 790 } }, dien: ['1.3 hoatrang nhin hoahong', '1.5 hoatim nhin hoahong', '2 hoahong nhin ta', '2.4 hoahong nghieng -4 0.8', '2.6 hoatrang nhin ta', '2.7 hoatim nhin ta', '3 hoatrang nghieng -8 0.8', '3.1 hoatim nghieng 8 0.8', '4.4 hoahong mat vui 1.2', '4.5 hoatrang mat vui 1.2', '4.6 hoatim mat vui 1.2', '4.7 hoahong nhun 1.5', '4.9 hoatrang nhun 1.5', '5 hoatim nhun 1.5', '6.6 hoahong nhin hoatrang', '7.2 hoahong nhin ta'] },
    朵: { lon: 5.6, dat: 896, vai: { nuhoa: { x: 512, hoa: { ai: 'hoato', t: 1.5, giay: 0.8 } } }, dien: ['0.5 nuhoa nhin len', '1.2 nuhoa mat ngu 0.4', '2.2 nuhoa nhin ta', '2.3 nuhoa nhun 1.8', '3.4 nuhoa nhin trai', '4 nuhoa nhin phai', '4.6 nuhoa nhin ta', '4.8 nuhoa mat vui 1.3', '4.9 nuhoa nghieng 8 1', '6.6 nuhoa nhin len', '7.2 nuhoa nhin ta'] },
    // Một cơn gió thổi qua, cả khóm rạp xuống rung bần bật rồi bật dậy.
    草: mot('khomco', 5.4, 790, ['1.3 _ nhin phai', '2.1 _ nhin ta', '4.9 _ mat vui 1.2', '6.4 _ nhin trai', '7.1 _ nhin ta'], { sua(the, ta) { const k = S(kep((ta - 2.5) / 2.2) * PI); the.khomco.rot += -7 * k + S(ta * 9) * 1.6 * k } }),
    叶: mot('laxanh', 5, 880, ['1.2 _ nhin ta', '2.3 _ nhin len', '3.2 _ nhin xuong', '5.7 _ nhin ta', '5.9 _ mat vui 1.1'], {
      // Gió nhấc lá lên rồi lá chao xuống ba nhịp như chiếc võng.
      sua(the, ta) { const p = the.laxanh, k = muot((ta - 2.2) / 0.7) * (1 - muot((ta - 2.9) / 2.6)), o = (ta - 2.9) * 2.5, z = kep((ta - 2.5) / 0.5) * (1 - muot((ta - 4.9) / 0.7)); p.dy -= 30 * k + Math.abs(S(o)) * 5 * z; p.dx += S(o) * 34 * z; p.rot += 14 + S(o) * 24 * z; p.dat = 1 - 0.6 * k; p.bong = 0.6 * k; if (ta > 5.4) p.q += 0.09 * Math.exp(-(ta - 5.4) * 6) * S((ta - 5.4) * 18) },
    }),
    // Thông rung mình, một quả thông rụng xuống nảy một cái.
    松: mot('caythong', 5, 920, ['1.3 _ nhin phai', '2 _ nhin ta', '2.8 _ latdat 5 1.2', '3.8 _ nhin xuong', '4.9 _ nhin ta', '5.1 _ mat vui 1.2', '6.7 _ nhin len', '7.2 _ nhin ta']),
    竹: {
      lon: 4.3, dat: 920, vai: { t1: { ai: 'tre', x: 292, lon: 0.86, mau: '#6a9649' }, t3: { ai: 'tre', x: 728, lon: 0.76, mau: '#8bb365' }, tre: { x: 510 } },
      dien: ['1.3 t1 nhin tre', '1.5 t3 nhin tre', '2 tre nhin ta', '3 t1 nhin ta', '3.1 t3 nhin ta', '5 tre mat vui 1.2', '5.1 t1 mat vui 1.2', '5.2 t3 mat vui 1.2', '6.6 tre nhin t1', '7.2 tre nhin ta'],
      sua(the, ta) { const k = muot((ta - 1.2) / 1) * muot((7.8 - ta) / 0.8); ['t1', 'tre', 't3'].forEach((n, i) => { the[n].rot += (S(ta * 1.7 - i * 0.6) * 3.2 + S(ta * 3.3 - i) * 1) * k }) },
    },
    果: { lon: 3.7, dat: 830, vai: { duahau: { x: 508, y: 706, lon: 1.3 }, tao: { x: 238, y: 840 }, xoai: { x: 780, y: 844 } }, dien: ['1.3 tao nhin duahau', '1.5 xoai nhin duahau', '2.1 duahau nhin ta', '2.5 tao nhay 1 20', '2.75 duahau nhay 1 12', '3 xoai nhay 1 20', '3.8 tao nhin ta', '3.9 xoai nhin ta', '4.5 tao mat vui 1.2', '4.6 duahau mat vui 1.2', '4.7 xoai mat vui 1.2', '6.4 duahau nhin tao', '7.1 duahau nhin ta'] },
    // Dưa nặng, lăn ì ạch sang bên rồi lăn về.
    瓜: { lon: 5, dat: 806, vai: { duahau: { x: 372 }, miengdua: { x: 796, y: 846, lon: 0.72 } }, dien: ['1.3 duahau nhin miengdua', '1.5 miengdua nhin duahau', '2.2 duahau nhin ta', '2.6 duahau latlan -20 -40 2.6', '3.9 miengdua giatminh', '5 miengdua nhin ta', '5.4 duahau mat vui 1.2', '6.7 duahau nhin miengdua', '7.2 duahau nhin ta'] },
    // Lê nặng đáy: lắc như lật đật.
    梨: mot('le', 5.7, 868, ['1.3 _ nhin trai', '2 _ nhin phai', '2.6 _ nhin ta', '3 _ latdat 16 2.6', '6 _ nhun 1', '6.6 _ nhin len', '7.2 _ nhin ta']),
    // Đào thẹn: quay đi, nhắm mắt, hé nhìn lại.
    桃: mot('quadao', 6, 830, ['1.3 _ nhin ta', '2.4 _ nhin trai', '2.5 _ nghieng -13 2.6', '2.9 _ mat ngu 1.1', '4.2 _ nhin phai', '5.5 _ nhin ta', '5.7 _ mat vui 1.3']),
    // Hồng chín mềm: ngồi phịch xuống bẹp ra rồi rung như thạch.
    柿: mot('hong', 5.8, 790, ['1.3 _ nhin len', '2 _ nhin ta', '2.7 _ mat ngu 1.4', '5.4 _ nhin phai', '6.2 _ nhin ta'], { sua(the, ta) { const a = ta - 2.6, b = ta - 3.9, p = the.hong; if (a > 0) p.q += (b < 0 ? 0.24 * muot(a / 0.9) : 0.24 * Math.exp(-b * 2.1) * C(b * 13)) } }),
    // Mận lăn va vào nhau như bi: trái húc giữa, giữa đẩy phải, phải lăn ra rồi quay lại.
    李: {
      lon: 3.9, dat: 780, vai: { m1: { ai: 'man', x: 196, mau: '#a23a52' }, m2: { ai: 'man', x: 828, mau: '#74294a' }, man: { x: 512, lon: 1.1 } }, dien: ['1.3 m1 nhin man', '1.5 m2 nhin man', '2.1 man nhin ta', '2.6 man nhin m1', '3.2 man giatminh', '3.45 man nhin m2', '5.2 man nhin ta', '5.5 man mat vui 1.2', '5.6 m1 nhin ta', '5.7 m2 nhin ta'],
      sua(the, ta) { const h = (a, b) => S(kep((ta - a) / b) * PI); const x1 = -7 * h(2.2, 0.8) + 16 * h(2.95, 0.7), x0 = 11 * h(3.22, 0.9), x2 = 7 * h(3.5, 1.3); the.m1.dx += x1; the.m1.xoay = x1 * 1.6; the.man.dx += x0; the.man.xoay = x0 * 1.6; the.m2.dx += x2; the.m2.xoay = x2 * 3 },
    },
    // Chuối cong như thuyền: đưa võng.
    蕉: mot('chuoi', 5.1, 850, ['1.3 _ nhin trai', '2 _ nhin ta', '4.9 _ mat vui 1', '6.6 _ nhin phai', '7.2 _ nhin ta'], { sua(the, ta) { the.chuoi.rot += 14 * S((ta - 2.5) * 3.4) * kep((ta - 2.5) / 0.3) * (1 - muot((ta - 4) / 2)) } }),
    // Chùm nho đung đưa quanh cuống, từng quả nảy theo làn sóng.
    葡: mot('nho', 6, 860, ['1.3 _ nhin phai', '2 _ nhin ta', '3.2 _ nhin xuong', '4.6 _ nhin ta', '4.9 _ mat vui 1.2', '6.6 _ nhin len', '7.2 _ nhin ta'], { sua(the, ta) { const p = the.nho, k = 11 * S((ta - 2.4) * 3.3) * kep((ta - 2.4) / 0.3) * (1 - muot((ta - 3.4) / 1.8)); p.dx += S((k * PI) / 180) * 104; p.rot += -k; p.dy -= Math.abs(k) * 0.25 } }),
    豆: {
      lon: 5.3, dat: 690, vai: { dauha: { x: 526 }, h1: { ai: 'hatdau', x: 326, y: 608, rieng: 1, lon: 0.96 }, h2: { ai: 'hatdau', x: 528, y: 622, rieng: 1, lon: 1.1 }, h3: { ai: 'hatdau', x: 730, y: 608, rieng: 1, lon: 0.96 } },
      dien: ['1.75 h1 nhin phai', '1.9 h3 nhin trai', '2.5 h2 nhin ta', '2.7 h1 nhin ta', '2.8 h3 nhin ta', '3.2 h1 nhay 1 24', '3.4 h2 nhay 1 24', '3.6 h3 nhay 1 24', '4.7 h1 mat vui 1.3', '4.8 h2 mat vui 1.3', '4.9 h3 mat vui 1.3'],
      sua(the, ta) { ['h1', 'h2', 'h3'].forEach((k, i) => { the[k].hien = nay((ta - 1.5 - i * 0.12) / 0.4) * (1 - muot((ta - 6.95 - i * 0.06) / 0.22)); the[k].dat = 0 }); if (ta > 1.35 && ta < 7.35) the.dauha.nham = 1.11 },
    },
  })
  CHUNG.萄 = '葡'
}
/* ---------- Cây lớn và những cảnh có truyện: 树 木 林 森 棵 根 核 种 ---------- */
{
  const xanhDam = '#46703a', nauDam = '#63361f', datNau = '#8a5a38'
  const la = (x, y, dai, rong, xoay, m) => mien(`M0 0C${dai * 0.18}-${rong} ${dai * 0.68}-${rong * 0.95} ${dai} 0C${dai * 0.7} ${rong * 0.8} ${dai * 0.25} ${rong * 0.85} 0 0Z`, m, `transform="translate(${x} ${y}) rotate(${xoay})"`)
  const taoXanh = (x, y, r) => cham(x, y, r, '#7fa765') + vach(`M${x} ${y - r}q.5-4 3-6`, xanhDam, 2)
  const TAN = [[-41, -107, 7.5], [38, -124, 7.5], [43, -90, 7], [-20, -136, 6.5]].map(([x, y, r], i) => ({ lop: 'than', thu: 1 + i, goc: [x, y - r - 5], lac: 0.9, ve: taoXanh(x, y, r) }))
  /** Tán cây từ mép thân bên phải vòng lên rồi xuống mép thân bên trái. w: nửa bề rộng thân chỗ chạm tán, y: dời lên xuống. Viết theo chiều từ trái sang phải. */
  const tan = (w, y = 0) => [[-w, -68 + y, 0.5], [-38, -69 + y], [-59, -80 + y], [-67, -101 + y], [-61, -124 + y], [-46, -140 + y], [-26, -152 + y], [0, -156 + y], [27, -153 + y], [46, -140 + y], [62, -122 + y], [67, -99 + y], [58, -79 + y], [37, -70 + y], [w, -68 + y, 0.5]]
  const CAT = -42, thanNau = (d) => ({ lop: 'than', thu: 0, goc: [0, -30], ve: d })
  const goc = [[17, CAT, 0.3], [20, -22], [27, -9], [44, -1, 0.6], [20, 0], [0, -2], [-20, 0], [-43, -1.5, 0.6], [-27, -10], [-20, -23], [-17, CAT, 0.3]]
  const noRa = (P, k) => P.map(([x, y, m]) => [x + Math.sign(x) * k, y, m])
  // Rễ: năm nhánh thon, đầu nhọn hơi cong.
  const re = [[13, -52], [28, -46], [55, -33, 0.4], [34, -36, 0.8], [25, -31, 0.5], [32, -19], [41, -4, 0.4], [24, -15, 0.8], [13, -26, 0.5], [10, -12], [4, 2, 0.4], [-2, -13, 0.8], [-9, -26, 0.5], [-17, -14], [-30, -3, 0.4], [-25, -18, 0.8], [-22, -32, 0.5], [-35, -34], [-55, -29, 0.4], [-32, -44], [-13, -52]]
  const hatTao = (m, z) => [-1, 1].map((s) => mien('M0-9C6-3 6 5 0 9C-6 5-6-3 0-9Z', m, `transform="translate(${s * 9.5} -33) rotate(${s * 14}) scale(${z})"`)).join('')
  const hatNho = (x, y, m) => mien('M0-4.500C3.500-1 3 3.500 0 4.500C-3 3.500-3.500-1 0-4.500Z', m, `transform="translate(${x} ${y})"`)
  Object.assign(NHAN_VAT, {
    caychat: vat('Cây thân to', 134, 156, outline([...goc, ...tan(16)]), { x: 14, y: -104, to: 1.6 }, () => [thanNau(mien(outline([...noRa(goc, 0.8), [-16.5, -68.5, 0.3], [0, -65], [16.5, -68.5, 0.3]]), M.nau) + vach('M-6-50V-20M6-42V-12', nauDam, 2.6)), ...TAN], { mau: { mau: M.luc } }),
    ngoncay: vat('Ngọn cây bị chém', 134, 114, outline([[17, 0, 0.3], [-17, 0, 0.3], ...tan(16, -CAT)]), { x: 14, y: -62, to: 1.6 }, () => [thanNau(mien(outline([[17.8, 0.8, 0.3], [-17.8, 0.8, 0.3], [-16.5, -26.5, 0.3], [0, -23], [16.5, -26.5, 0.3]]), M.nau)), ...TAN.map((q) => ({ ...q, ve: `<g transform="translate(0 ${-CAT})">${q.ve}</g>` }))], { mau: { mau: M.luc } }),
    goccay: vat('Gốc cây', 88, 46, outline([[0, CAT - 4], [13, CAT - 3], [18, CAT, 0.6], ...goc.slice(1, -1), [-18, CAT, 0.6], [-13, CAT - 3]]), { x: 9, y: -22, to: 1.15 }, () => [{ lop: 'than', thu: 1, goc: [0, CAT], ve: `<ellipse cx="0" cy="${CAT}" rx="17.500" ry="4.600" fill="#dcae78"/><ellipse cx="0" cy="${CAT}" rx="9.500" ry="2.300" fill="none" stroke="#b07c45" stroke-width="1.600"/>` }], { mau: { mau: M.nau } }),
    thango: vat('Thân gỗ', 150, 156, outline([[33, -92, 0.5], [31, -62], [34, -30], [44, -12], [66, -1, 0.6], [30, 0], [0, -2], [-30, 0], [-66, -2, 0.6], [-44, -13], [-34, -32], [-31, -62], [-33, -92, 0.5], [-56, -88], [-74, -103], [-72, -124], [-54, -134], [-36, -148], [-8, -146], [10, -156], [38, -149], [54, -136], [73, -126], [76, -104], [58, -89]]), { x: 15, y: -58, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [0, -110], ve: mien(outline([[-33, -88, 0.5], [-56, -87], [-75, -103], [-73, -124], [-54, -135], [-36, -149], [-8, -147], [10, -157], [38, -150], [54, -137], [74, -126], [77, -104], [58, -88], [38, -90, 0.6], [24, -80, 0.7], [8, -88, 0.6], [-10, -79, 0.7]]), M.luc) }, ...[[-46, -112, 8], [42, -116, 8], [2, -128, 7]].map(([x, y, r], i) => ({ lop: 'than', thu: 1 + i, goc: [x, y - r - 5], lac: 1, ve: cham(x, y, r, M.son) + vach(`M${x} ${y - r}q.5-4 3-6`, nauDam, 2.2) })),
      { lop: 'than', thu: 2, goc: [0, -30], ve: vach('M-21-34C-20-24-24-16-32-8M22-78V-68M24-44C22-30 26-16 36-8M-22-78V-70M-8-26V-10', nauDam, 3) + `<ellipse cx="8" cy="-25" rx="8" ry="6" fill="none" stroke="${nauDam}" stroke-width="2.800"/><ellipse cx="8" cy="-25" rx="2.600" ry="1.800" fill="${nauDam}"/>` }], { mau: { mau: M.nau } }),
    cayre: vat('Cây bật rễ', 134, 204, outline([...re, ...tan(11, -46)]), { x: 14, y: -150, to: 1.6 }, () => [{ lop: 'than', thu: 0, goc: [0, -60], ve: mien(outline([...noRa(re, 0.7), [-11.5, -114.5, 0.3], [0, -111], [11.5, -114.5, 0.3]]), M.nau) + vach('M-4-96V-66M4-88V-60', nauDam, 2.4) }, ...TAN.map((q) => ({ ...q, ve: `<g transform="translate(0 -46)">${q.ve}</g>` }))], { mau: { mau: M.luc } }),
    taoxanh: vat('Quả táo xanh', 104, 92, NHAN_VAT.tao.than.D, { x: 14, y: -47, to: 1.35 }, () => [{ lop: 'sau', thu: 0, goc: [0, -80], lac: 0.4, ve: vach('M0-76C0-90 3-98 9-106', M.nau, 5.4) }, { lop: 'than', thu: 1, goc: [4, -92], lac: 1.6, vien: 1, ve: la(3, -93, 46, 11, -22, xanhDam) }, { lop: 'than', thu: 0, goc: [-34, -60], ve: vach('M-40-60C-39-70-34-76-27-79', '#cfe0a0', 4) }], { mau: { mau: '#8fae4c' } }),
    nuatao: vat('Nửa quả táo', 104, 92, NHAN_VAT.tao.than.D, { x: 14, y: -65, to: 1.35 }, () => [{ lop: 'sau', thu: 0, goc: [0, -80], ve: vach('M0-76C0-88 2-94 6-100', M.nau, 5) }, { lop: 'than', thu: 0, goc: [0, -45], ve: `<g transform="translate(0 -5) scale(.88)">${mien(NHAN_VAT.tao.than.D, '#f8efcf')}</g>` }, { lop: 'than', thu: 1, goc: [0, -36], ve: vach('M0-50C-16-56-25-42-20-29C-16-19-6-16 0-13C6-16 16-19 20-29C25-42 16-56 0-50Z', '#d8cb95', 2.8) + hatTao(M.nau, 1) }], { mau: { mau: '#8fae4c' }, mauMat: M.muc }),
    hatgiong: vat('Hạt giống', 34, 44, outline([[0, -44, 0.6], [11, -31], [17, -15], [10, -2], [0, 0], [-10, -2], [-17, -15], [-11, -31]]), { x: 6.4, y: -16, to: 1.05 }, () => [{ lop: 'than', thu: 0, goc: [0, -30], ve: vach('M-7-25Q-5-31-2-35', '#d9a77a', 2.4) }], { mau: { mau: '#a8673a' } }),
  })
  Object.assign(DO_THEM, {
    /** gocchatdo a b: cả cái gốc cây còn lại nháy đỏ. */
    gocchatdo: (k, a, b) => [{ lop: 'than', thu: 0, goc: [0, -20], sang: nhapDo(+a, +b), ve: mien(outline([[0, CAT + 2], [17.6, CAT, 0.4], ...noRa(goc.slice(1, -1), 0.7), [-17.6, CAT, 0.4]]), M.son) }],
    /** redo a b: bộ rễ nháy đỏ. */
    redo: (k, a, b) => [{ lop: 'than', thu: 0, goc: [0, -40], sang: nhapDo(+a, +b), ve: mien(outline(noRa(re, 0.9)), M.son) }],
    /** hatdo a b: hạt trong quả nháy đỏ. */
    hatdo: (k, a, b) => [{ lop: 'than', thu: 2, goc: [0, -34], sang: nhapDo(+a, +b), ve: hatTao(M.son, 1.5) }],
    /** taoroi a: một quả táo đỏ trên cây rụng ở giây a, nảy hai cái rồi nằm dưới gốc. */
    taoroi: (k, a) => [{ lop: 'truoc', thu: 4, goc: [27, -84], dong: (t) => { const u = kep(t - a, 0, 9), h = 70, T = 0.46, y = u < T ? h * (u / T) ** 2 : u < T + 0.4 ? h - 17 * S(((u - T) / 0.4) * PI) : u < T + 0.62 ? h - 5 * S(((u - T - 0.4) / 0.22) * PI) : h, x = 22 * muot((u - T) / 1.1); return `translate(${f(x)} ${f(y)}) rotate(${f(x * 7)} 27 -76)` }, ve: cham(27, -76, 7.5, M.son) + vach('M27-83.500q.5-4 3-6', nauDam, 2) }],
    /** tuihat T a b: túi hạt giống trong tay, nháy đỏ từ giây a tới giây b. */
    tuihat: (k, tay, a, b) => { const D = outline([[-9, -5, 0.5], [0, -2], [9, -6, 0.5], [7, 4, 0.6], [19, 15], [23, 32], [14, 44], [0, 46], [-14, 44], [-23, 32], [-18, 15], [-7, 4, 0.6]]), hat = (m) => hatNho(0, 24, m) + hatNho(-9, 33, m) + hatNho(9, 33, m); return [{ lop: 'cam', thu: 2, tay, lac: 0.9, vien: 1, ve: mien(D, '#c99a5e') + vach('M-7 4Q0 7 7 4', M.nau, 3.4) + hat(M.nau) }, { lop: 'cam', thu: 2, tay, lac: 0.9, sang: nhapDo(+a, +b), ve: mien(D, M.son) + vach('M-7 4Q0 7 7 4', '#8c2a22', 3.4) + hat(M.trang) }] },
    /** binhtuoi P a b: bình tưới, nghiêng rót từ giây a tới giây b. */
    binhtuoi: (k, tay, a, b) => [{ lop: 'cam', thu: 2, tay, vien: 1, dong: (t) => `rotate(${f(30 * muot((t - a) / 0.35) * (1 - muot((t - b) / 0.35)))})`, ve: vach('M-13 6C-18-10 12-14 16 4', M.chamDam, 4.6) + vach('M16 26L38 6', M.lam, 7) + mien('M33 1L46 9L42 13L31 7Z', M.lam, `stroke="${M.lam}" stroke-width="2" stroke-linejoin="round"`) + mien(outline([[-18, 5, 0.6], [0, 3], [18, 5, 0.6], [20, 32, 0.6], [0, 34], [-20, 32, 0.6]]), M.lam) + vach('M-18 12Q0 15 18.500 12', M.trang, 3) }],
  })

  /** Rừng rậm: bốn hàng cây chen nhau lùi dần, hàng sau sẫm hơn. Bốn cây hàng đầu do nét chữ chảy thành, còn lại mọc chen ra. */
  const RUNG = [...[168, 340, 512, 684, 856].map((x, i) => [x, 470 + (i % 2) * 14, '#375a35']), ...[254, 426, 598, 770].map((x, i) => [x, 594 - (i % 2) * 14, '#42693c']), ...[168, 340, 512, 684, 856].map((x, i) => [x, 722 + (i % 2) * 14, '#4d7b44']), ...[254, 426, 598, 770].map((x, i) => [x, 852 - (i % 2) * 14, M.luc])], NEN = 14
  const laRoi = (cha, ds) => { const e = ds.map(([m]) => el(cha, 'path', { d: 'M-40 0C-18-23 18-23 40 0C18 20-18 20-40 0Z', fill: m })); return (ta) => e.forEach((p, i) => { const [, t0, x, y, y1, dau] = ds[i], u = (ta - t0) / dau, k = kep(u); p.style.opacity = u > 0 && u < 1.6 ? f(kep(u * 8) * kep((1.6 - u) * 3) * 10) / 10 : 0; p.setAttribute('transform', `translate(${f(x + S(k * 9) * 44 * (1 - k * 0.4))} ${f(y + (y1 - y) * k)}) rotate(${f(C(k * 9) * 34 * (1 - k))})`) }) }
  const vetChem = (cha, d, t0) => { const v = el(cha, 'path', { d, fill: M.trang }); return (ta) => { const u = kep((ta - t0) / 0.24); v.style.opacity = u > 0 && u < 1 ? f(S(u * PI) * 10) / 10 : 0 } }
  const yCat = 890 + CAT * 4.6
  Object.assign(CANH, {
    树: { lon: 5.5, dat: 916, vai: { caytao: { x: 512, them: ['taoroi 3.1'] } }, dien: ['1.3 caytao nhin phai', '2 caytao nhin ta', '2.55 caytao latdat 4 0.8', '3.2 caytao nhin xuong', '4.6 caytao nhin ta', '4.9 caytao mat vui 1.2', '5 caytao nhun 1.2', '6.7 caytao nhin trai', '7.2 caytao nhin ta'] },
    木: { lon: 5.6, dat: 930, vai: { thango: { x: 512 } }, dien: ['1.3 thango nhin len', '2.1 thango nhin ta', '2.5 thango mat ngu 1.5', '4.2 thango nhun 1.8', '4.9 thango mat vui 1.2', '6.6 thango nhin phai', '7.2 thango nhin ta'],
      // Cây vươn vai: từ từ rướn cao, giữ, rồi thả phịch xuống làm rụng hai chiếc lá.
      sua(the, ta) { the.thango.q -= 0.05 * muot((ta - 2.5) / 0.8) * (1 - muot((ta - 4) / 0.2)) }, dung: ({ truoc }) => laRoi(truoc, [['#7fa765', 4.15, 236, 440, 900, 1.9], [M.luc, 4.3, 800, 420, 908, 2.2]]) },
    林: { lon: 3.3, dat: 880, vai: { c1: { ai: 'caytao', x: 236, y: 770, lon: 0.88, mau: '#4f7d45' }, c3: { ai: 'caytao', x: 790, y: 764, lon: 0.9, mau: '#4f7d45' }, caytao: { x: 512, y: 850, lon: 0.96 } }, dien: ['1.3 c1 nhin caytao', '1.5 c3 nhin caytao', '2.1 caytao nhin ta', '3.6 c1 nhin ta', '3.8 c3 nhin ta', '4.9 c1 mat vui 1.2', '5 caytao mat vui 1.2', '5.1 c3 mat vui 1.2', '6.7 caytao nhin c1', '7.2 caytao nhin ta'],
      sua(the, ta) { ['c1', 'caytao', 'c3'].forEach((n, i) => { const u = ta - 2.4 - i * 0.28; if (u > 0) the[n].rot += 6 * S(u * 4) * Math.exp(-u * 0.9) * kep(u / 0.2) }) } },
    森: { lon: 1.95, dat: 880, vai: Object.fromEntries(RUNG.map(([x, y, mau], i) => ['c' + i, { ai: 'caytao', x, y, mau, ...(i < NEN ? { rieng: 1 } : {}) }])), dien: [...RUNG.map((_, i) => `1.2 c${i} nhin ta`), ...RUNG.map(([x], i) => `${(4.9 + x / 1500).toFixed(2)} c${i} mat vui 1`)],
      // Cây mọc chen ra từ hàng trước tới hàng sau, rồi gió lùa một đợt từ trái sang phải.
      sua(the, ta) { RUNG.forEach(([x], i) => { const p = the['c' + i], h = i < 5 ? 2 : i < 9 ? 1 : 0, u = ta - 2.6 - x / 900; if (i < NEN) p.hien = nay((ta - 0.3 - h * 0.22 - (i % 5) * 0.06) / 0.4) * (1 - muot((ta - 7.35 - (i % 5) * 0.03) / 0.35)); if (u > 0) p.rot += 7 * S(u * 4.4) * Math.exp(-u * 1.1) * kep(u / 0.2) }) } },
    棵: { lon: 4.6, dat: 890, D: 8.8, vai: { caychat: { x: 660, hoa: { ai: 'goccay', t: 2.92, giay: 0.02, them: ['gocchatdo 4.2 7.9'] } }, truoc: { ai: 'caychat', x: 660, rieng: 1 }, ngon: { ai: 'ngoncay', x: 660, y: yCat, rieng: 1 }, muc: { x: 210, lon: 0.9, the: { P: 'thu' }, them: ['kiem P 20 2.8'] } },
      dien: ['1.2 muc nhin caychat', '1.5 caychat nhin muc', '2.4 muc nhun 1.4', '2.9 ngon mat tron 1.6', '4.1 muc nhin xuong', '4.3 caychat nhin ta', '5.4 muc nhin ta', '6 caychat nhin muc', '6.6 muc nhin caychat', '7.4 caychat nhin ta', '7.6 muc nhin ta'],
      // Vai truoc là bản sao của cây, che lúc đồ của vai chính thu vào ngay trước nhát chém. Nhát chém ngang: ngọn cây trượt khỏi gốc, đổ sang phải và ra khỏi khung, chỉ còn cái gốc.
      sua(the, ta) { the.truoc = { ...the.caychat, hien: ta > 2.3 && ta < 2.93 ? 1 : 0 }; const p = the.ngon, u = ta - 3.05, v = kep(u / 0.95); p.hien = ta >= 2.93 && ta < 4.35 ? 1 : 0; p.dat = 0; p.rot += u > 0 ? 88 * v * v : 0; p.dx += 4 * kep((ta - 2.93) / 0.12) + 46 * v * v; p.dy += 30 * v ** 3; p.mo = 1 - muot((ta - 3.95) / 0.35) },
      dung: ({ truoc }) => vetChem(truoc, `M430 ${f(yCat)}Q660 ${f(yCat - 6)} 900 ${f(yCat + 8)}Q660 ${f(yCat + 8)} 430 ${f(yCat)}Z`, 2.84) },
    核: { lon: 4.4, dat: 860, vai: { muc: { x: 166, lon: 0.84, the: { P: 'thu' }, them: ['kiem P 20 2.5'] }, taoxanh: { x: 676, hoa: { ai: 'nuatao', t: 2.62, giay: 0.02, them: ['hatdo 3.9 7.2'] } }, nua: { ai: 'nuatao', x: 676, rieng: 1, them: ['hatdo 3.9 7.2'] }, truoc: { ai: 'taoxanh', x: 676, rieng: 1 }, sau: { ai: 'nuatao', x: 676, rieng: 1 } },
      dien: ['1.2 muc nhin taoxanh', '1.5 taoxanh nhin muc', '2.1 muc nhun 1.4', '2.66 taoxanh mat tron 0.7', '2.66 nua mat tron 0.7', '3.8 muc nhin xuong', '3.7 taoxanh nhin xuong', '3.75 nua nhin xuong', '4.9 taoxanh nhin ta', '4.95 nua nhin ta', '5.3 muc nhin ta', '7 muc nhin taoxanh'],
      // Vai truoc, sau là bản sao che lúc đồ của vai chính thu vào và bung ra, để nhát chém liền mạch. Quả táo bổ đôi: hai nửa bật ra hai bên, mặt cắt quay về người xem.
      sua(the, ta) { const u = (ta - 2.63) / 0.5, k = u <= 0 ? 0 : nay(u), z = tron(1, 0.66, kep(u * 2)), h = u > 0 && u < 1 ? S(u * PI) * 20 : 0, a = the.taoxanh, b = the.nua; a.hien = z; b.hien = ta >= 2.63 ? z * (1 - muot((ta - 7.3) / 0.35)) : 0; a.dx -= 33 * k; b.dx += 34 * k; a.dy -= h; b.dy -= h; a.rot -= 5 * k; b.rot += 5 * k; the.truoc = { ...a, hien: ta > 2 && ta < 2.63 ? 1 : 0 }; the.sau = { ...a, hien: ta >= 2.63 && ta < 3.4 ? z : 0 } },
      dung: ({ truoc }) => vetChem(truoc, 'M680 330Q690 600 674 890Q668 600 680 330Z', 2.54) },
    种: { lon: 4.5, dat: 846, D: 10.8, vai: { muc: { x: 300, lon: 0.94, the: { T: 'cam' }, them: ['tuihat T 7 9.9'] }, hat: { ai: 'hatgiong', x: 712, lon: 0.94, hoa: { ai: 'caytao', t: 3.5, giay: 1.3 } } },
      dien: ['1 muc nhin hat', '1.2 hat nhin muc', '1.5 muc tay P gio 0.25', '1.95 muc tay P chixuong 0.25', '2.7 hat mat ngu 0.6', '3.4 muc nhun 0.8', '4.9 hat nhin muc', '5 muc mat vui 1.8', '4.95 muc tay T gio 0.3', '4.95 muc tay P gio 0.3', '5.1 muc nhay 3 20', '5.6 hat nhin ta', '5.8 hat mat vui 1.2', '6.9 muc tay T cam 0.35', '6.9 muc tay P nghi 0.35', '7.1 muc nhin ta', '7.4 muc nhin xuong', '8.6 muc nhin ta', '8.8 hat nhin muc', '9.8 hat nhin ta'],
      // Hạt nằm trong tay mực, được tung vào ụ đất, vùi xuống, rồi vươn lên thành cây.
      sua(the, ta, vai) {
        const h = the.hat, m = vai.hat.m, u = kep((ta - 2) / 0.62), tayP = vai.muc.m.raSan(the.muc, the.muc.tay.P.c), X = tayP[0] + 8, Z = tayP[1] - 4, vui = 28 * muot((ta - 2.72) / 0.5) * (1 - muot((ta - 3.6) / 0.9))
        h.dx = u < 1 ? ((X - m.x) / m.s) * (1 - u) : 0; h.dy = (u < 1 ? ((Z - m.y) / m.s) * (1 - u) - S(u * PI) * 52 : 0) + vui; if (u < 1) { h.rot = 330 * u; h.dat = 0 } else if (ta < 4.2) h.dat = 0
        const v = ta - 4.75; if (v > 0) h.q += 0.09 * Math.exp(-v * 3) * S(v * 14)
      },
      dung: ({ truoc, el }) => { const che = el(truoc, 'path', { d: 'M560 868H864V1010H560Z', fill: GIAY }), p = el(truoc, 'path', { d: 'M530 872C566 846 620 822 712 820S858 846 894 872C872 894 552 894 530 872Z', fill: datNau }), h = [0, 1, 2].map(() => el(truoc, 'ellipse', { rx: 9, ry: 13, fill: '#a8673a' })); return (ta, the, { hien }) => { che.style.opacity = ta > 2 && ta < 5.2 ? 1 : 0; p.setAttribute('transform', `translate(712 880) scale(${f(hien * 100) / 100}) translate(-712 -880)`); h.forEach((e, i) => { const u = (ta - 2.08 - i * 0.1) / 0.6; e.style.opacity = u > 0 && u < 1 ? 1 : 0; e.setAttribute('cx', f(490 + (630 + i * 80 - 490) * kep(u))); e.setAttribute('cy', f(560 + 280 * kep(u) - S(kep(u) * PI) * (150 + i * 30))) }) } } },
    根: { lon: 3.25, dat: 850, D: 11.2, vai: { cayre: { x: 612, y: 850 + 46 * 3.25, them: ['redo 4.3 8.6'] }, muc: { x: 192, lon: 1.12, the: { P: 'cam' }, them: ['binhtuoi P 1.5 3.1'] }, be1: { ai: 'muctinh', x: -130, y: 962, lon: 0.5, rieng: 1, them: ['aomau son'] }, be2: { ai: 'muctinh', x: -340, y: 962, lon: 0.5, rieng: 1, them: ['aomau nghe'] }, be3: { ai: 'muctinh', x: -550, y: 962, lon: 0.5, rieng: 1, them: ['aomau luc'] } },
      dien: ['1 muc nhin cayre', '1.3 cayre nhin muc', '2 cayre mat vui 1', '3.3 cayre nhin len', '3.6 muc nhin len', '3.9 cayre giatminh', '4.1 muc giatminh', '5 muc mat hoang 0.9', '5 muc nhin phai', '5.4 cayre nhin xuong', '6 muc mat chat 0.8', '7 muc nhin xuong', '8.3 cayre nhin xuong', '8.5 muc nhin xuong', '9.6 muc mat long 0.6', '10.2 muc mat vui 1', '10.1 cayre mat vui 1.1'],
      // Tưới cây đêm trăng, cây bật rễ, mực túm lấy rễ, bị kéo bay lên trước mặt trăng; bên dưới ba con đi rước đèn.
      /** Gốc cây [X, Y, cỡ] lúc t. */
      cay(t) {
        const moc = [[3.85, 612, 999.5, 3.25], [4.5, 612, 686, 3.25], [5.35, 612, 690, 3.25], [5.95, 580, 475, 2.12], [8.2, 512, 396, 1.75]]
        if (t <= moc[0][0]) return moc[0].slice(1); for (let i = 1; i < moc.length; i++) if (t < moc[i][0]) { const a = moc[i - 1], b = moc[i], w = (t - a[0]) / (b[0] - a[0]), u = i === 1 ? nay(w) : muot(w); return [1, 2, 3].map((j) => tron(a[j], b[j], u)) } return moc.at(-1).slice(1)
      },
      sua(the, ta, vai) {
        const { xung, khoang } = DO_CANH.tien, c = the.cayre, p = the.muc, cm = vai.cayre.m, m = vai.muc.m, [X, Y, k] = this.cay(ta), rung = S(ta * 34) * kep((ta - 3.4) / 0.2) * (1 - muot((ta - 3.95) / 0.3))
        const du = S((ta - 5.9) * 2.6) * muot((ta - 5.9) / 0.6) * (1 - 0.6 * muot((ta - 8.2) / 1.5))
        c.dat = 0; cm.x = X; cm.y = Y; c.hien = k / 3.25; c.rot += rung * 1.3 + du * 2
        const nhay = kep((ta - 5.45) / 0.45), s1 = ta < 5.95 ? tron(m.s, 2.3, muot((ta - 5.45) / 0.5)) : tron(2.3, 1.7, muot((ta - 5.95) / 2.1))
        if (ta > 5.45) {
          // Treo dưới chùm rễ: chóp đầu cách đáy rễ một quãng ngắn, đu đưa như con lắc.
          const tx = X + du * 34 * (k / 1.75), ty = Math.min(1000, Y + 40 * k + 124 * s1 + 8), u = muot(nhay)
          const x0 = tron(192, tx, u), y0 = tron(850, ty, u * u) - 60 * S(nhay * PI)
          const l2 = muot((ta - 5.9) / 0.5); m.x = tron(x0, tx, l2); m.y = tron(y0, ty, l2); p.hien = s1 / m.s; p.dat = 0; p.rot = -du * 7; p.bong = 1
          const dap = S(ta * 9) * muot((ta - 6) / 0.4) * (1 - 0.65 * muot((ta - 8.4) / 0.8)); p.chan = (i, [a, b]) => [a + (i % 2 ? 1 : -1) * 6 * dap, b + 3 - Math.abs(dap) * (i % 2 ? 6 : 1)]
          for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [(t === 'T' ? -1 : 1) * 14, -38], k: 0.1, dai: 1 }, muot((ta - 5.5) / 0.15))
          // Thả một tua ra vẫy lại, rụt rè.
          const vay = khoang(ta, 9.55, 10.8, 0.22); if (vay > 0.01) p.tay.T = phaTay(p.tay.T, { c: [-52 + 7 * S(ta * 10), -62 - 7 * S(ta * 10)], k: 0.8, dai: 54 }, vay)
        } else { m.x = 192; m.y = 850; p.q += 0.12 * xung(ta, 5.2, 5.45) + 0.02 * S(ta * 30) * khoang(ta, 4.3, 5.2, 0.15); if (ta > 4.5) { p.tay.T = phaTay(p.tay.T, { c: [-46, -96], k: 0.8, dai: 56 }, khoang(ta, 4.55, 5.3, 0.15)) } }
        for (const [i, n] of ['be1', 'be2', 'be3'].entries()) {
          const q = the[n], bm = vai[n].m, dich = [724, 500, 276][i]; q.hien = ta > 7.4 ? 1 : 0
          const toi = 9.2 + i * 0.12, b = DO_CANH.dt.buoc(vai, the, n, ta, [[7.45, dich - 720], [toi, dich]], { dai: 16, nhin: 0.7 }); bm.y = 962
          const nhin = muot((ta - toi) / 0.3); q.gx = tron(q.gx, (512 - dich) / 420, nhin); q.gy = tron(q.gy, -0.9, nhin); q.rot += (512 - dich) / 420 * 5 * nhin
          q.tay.P = phaTay(q.tay.P, { c: [50, -58], k: 0.7, dai: 50 }, 1)
          q.tay.T = phaTay(q.tay.T, { c: [-44 + 8 * S(ta * 11 + i), -100 - 6 * S(ta * 11 + i)], k: 0.8, dai: 56 }, muot((ta - toi - 0.2) / 0.25))
          if (ta > toi + 0.2) q.mat = 'vui'
        }
      },
      dung: (x) => {
        const { xung } = DO_CANH.tien, { sau, truoc, el, vai } = x, cm = vai.cayre.m, mm = vai.muc.m, { cong, tuaVai, TUA, deLen } = DO_CANH.tuaNuoc, TR = [512, 232]
        const troi = el(sau, 'path', { d: 'M0 0H1024V1024H0Z', fill: '#54708f' }), sao = [[120, 130, 7], [252, 70, 5], [140, 430, 6], [80, 330, 5], [800, 80, 5], [960, 400, 6], [900, 190, 6], [860, 520, 4]].map(([a, b, r]) => el(sau, 'circle', { cx: a, cy: b, r, fill: '#f8edd6' })), g = el(sau, 'g'); g.innerHTML = cham(0, 0, 232, '#f7e2a4', 'opacity=".16"') + cham(0, 0, 200, '#f7e2a4') + cham(-72, -70, 34, '#e8cd85') + cham(86, 24, 46, '#e8cd85') + cham(-40, 92, 24, '#e8cd85') + cham(60, -116, 17, '#e8cd85')
        const re = el(null, 'g'); cm.g.before(re)
        const RE = [[[-8, -44], [-46, -34], [-78, 6], 11], [[-6, -40], [-34, -8], [-48, 32], 10], [[-3, -36], [-22, 4], [-17, 46], 10], [[0, -36], [10, 2], [2, 40], 9], [[3, -38], [16, -2], [32, 43], 10], [[6, -40], [38, -12], [54, 24], 10], [[8, -44], [50, -40], [80, -6], 11]]
        const duongRe = ([A, B, E, w]) => { const T = [], P = []; for (let i = 0; i <= 12; i++) { const u = i / 12, v = 1 - u, X = v * v * A[0] + 2 * u * v * B[0] + u * u * E[0], Y = v * v * A[1] + 2 * u * v * B[1] + u * u * E[1], dx = v * (B[0] - A[0]) + u * (E[0] - B[0]), dy = v * (B[1] - A[1]) + u * (E[1] - B[1]), l = Math.hypot(dx, dy) || 1, W = w * (1 - 0.82 * u) / 2 + 0.3; T.push([X - (dy / l) * W, Y + (dx / l) * W]); P.unshift([X + (dy / l) * W, Y - (dx / l) * W]) } return 'M' + [...T, ...P].map((q) => q.map(f).join(' ')).join('L') + 'Z' }
        const nhanh = (a, b, c, d) => `M${a} ${b}q${c / 2 - 3} ${d / 2 + 3} ${c} ${d}`
        const RE_D = RE.map(duongRe).join(''), RE_N = nhanh(-44, -26, -18, 2) + nhanh(-33, -2, -15, 8) + nhanh(-18, 12, 12, 13) + nhanh(8, 8, -8, 14) + nhanh(18, 8, 2, 17) + nhanh(38, -8, 20, 3) + nhanh(50, -32, 16, -2) + nhanh(-19, 22, -13, 12)
        const dat = el(truoc, 'path', { d: 'M0 860C160 836 330 852 512 848S860 838 1024 858V1080H0Z', fill: '#5d7a4c' }), ho = el(truoc, 'path', { d: 'M476 866C516 838 566 830 612 830S710 838 748 866C706 884 516 884 476 866Z', fill: datNau }), nuoc = Array.from({ length: 9 }, () => el(truoc, 'path', { d: 'M0-13C6-3 7 7 0 9C-7 7-6-3 0-13Z', fill: '#a9cfe6' })), cuc = Array.from({ length: 14 }, (_, i) => el(truoc, 'circle', { r: 7 + (i % 3) * 4, fill: i % 2 ? datNau : '#6e4429' }))
        const giu = el(truoc, 'g'), T1 = tuaVai(x, 'muc'), T2 = tuaVai(x, 'muc'), den = el(truoc, 'g'), BINH = DO_THEM.binhtuoi('mau', 'P', 1.5, 3.1)[0].ve, binh = el(truoc, 'g'), nhapRe = nhapDo(4.3, 8.6)
        const longDen = (X, Y, r, mau, lac) => { const sao5 = Array.from({ length: 10 }, (_, i) => { const a = -PI / 2 + (i * PI) / 5, R = i % 2 ? r * 0.44 : r * 0.96; return `${f(R * C(a))} ${f(R * S(a))}` }).join('L'); return cham(f(X), f(Y), f(r * 2), '#ffd97a', 'opacity=".22"') + `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(lac)})"><circle r="${f(r * 1.08)}" fill="none" stroke="${GIAY}" stroke-width="12"/><circle r="${f(r * 1.08)}" fill="none" stroke="${mau[0]}" stroke-width="7"/><path d="M${sao5}Z" fill="${mau[1]}" stroke="${mau[0]}" stroke-width="5" stroke-linejoin="round"/>${cham(0, 0, r * 0.3, '#ffe9a0')}</g>` }
        const viet = (e, s) => { if (e.cu !== s) { e.cu = s; e.innerHTML = s } }
        // Mực và ba bé đứng trước mặt đất (mặt đất vẫn che gốc và rễ lúc cây còn cắm).
        const truocDat = el(null, 'g'); giu.before(truocDat); truocDat.append(vai.be1.m.g, vai.be2.m.g, vai.be3.m.g, mm.g); truocDat.before(binh)
        return (ta, the, { hien }) => {
          const h = kep(hien), c = the.cayre, p = the.muc, tut = 92 * muot((ta - 5.9) / 2)
          troi.style.opacity = f(h * 100) / 100; sao.forEach((e, i) => { e.style.opacity = f(h * (0.55 + 0.45 * S(ta * 2 + i * 1.9)) * 100) / 100 }); g.setAttribute('transform', `translate(${TR[0]} ${TR[1]}) scale(${(h * (1 + 0.04 * xung(ta, 8.2, 8.8))).toFixed(3)})`)
          for (const e of [dat, ho]) e.setAttribute('transform', `translate(0 ${f(200 * (1 - h) + tut)})`)
          nuoc.forEach((e, i) => { const u = (((ta * 1.7 + i / 9) % 1) + 1) % 1, on = ta > 1.8 + u * 0.4 && ta < 3.15 + u * 0.4; e.style.opacity = on ? 1 : 0; e.setAttribute('transform', `translate(${f(456 + u * 26 + (i % 3) * 13)} ${f(700 + 150 * u * u)})`) })
          cuc.forEach((e, i) => { const u = (ta - 3.92 - (i % 5) * 0.13) / 0.75, k = kep(u), s = i % 2 ? 1 : -1; e.style.opacity = u > 0 && u < 1 ? 1 : 0; e.setAttribute('cx', f(612 + s * (40 + (i % 7) * 12 + k * (60 + i * 9)))); e.setAttribute('cy', f(i < 6 ? 842 - S(k * PI) * (90 + i * 16) + k * 20 : 720 + (i % 4) * 22 + 170 * k * k)) })
          const mt = `matrix(${cm.maTran(c).map((v) => v.toFixed(3)).join(' ')})`, do1 = nhapRe(ta)
          viet(re, h < 0.02 || ta < 3.6 ? '' : `<g transform="${mt}"><path d="${RE_D}" fill="#8a4f2e" stroke="${GIAY}" stroke-width="3.6" stroke-linejoin="round"/>${vach(RE_N, GIAY, 6)}${vach(RE_N, '#8a4f2e', 3)}<path d="${RE_D}" fill="#8a4f2e"/><g opacity="${f(do1 * 100) / 100}"><path d="${RE_D}" fill="${M.son}"/>${vach(RE_N, M.son, 3)}</g></g>`)
          // Hai tua quấn chặt hai nhánh rễ.
          const k1 = muot((ta - 5.55) / 0.3), vayT = muot((ta - 9.5) / 0.2) * (1 - muot((ta - 10.8) / 0.2)); let gi = ''
          if (ta > 5.5 && h > 0.02) {
            const goc = (lx, ly) => cm.raSan(c, [lx, ly]), H1 = goc(-36, -8), H2 = goc(42, -10), A1 = mm.raSan(p, [-24, -60]), A2 = mm.raSan(p, [24, -60]), r = 8 + 6 * cm.s * c.hien, w = [13 + 7 * p.hien, 4 + 3 * p.hien]
            T1(the, vayT > 0.5 ? null : TUA.quan(A1, -150, H1, { r, tu: -60, chieu: 1, vong: 300, c: 0.5 }), { w, k: k1 }); T2(the, TUA.quan(A2, -30, H2, { r, tu: -120, chieu: -1, vong: 300, c: 0.5 }), { w, k: k1 })
          } else { T1(the, null); T2(the, null) }
          viet(giu, gi)
          // Bình tưới bị vứt: rơi khỏi tua, lăn xuống đất.
          const cam = mm.mon.find((o) => o.lop === 'cam'); cam.g.style.visibility = ta > 5.05 ? 'hidden' : ''
          if (ta > 5.05 && h > 0.02) { const u = kep((ta - 5.05) / 0.5), [hx, hy] = [192 + 45 * 3.64, 850 - 46 * 3.64]; viet(binh, `<g transform="translate(${f(hx - 236 * u + 660 * muot((ta - 5.9) / 1.3))} ${f(tron(hy, 884 - 34 * 3.64 + tut, u * u) - 50 * S(u * PI))}) rotate(${f(-16 * u + 376 * muot((ta - 5.9) / 1.3))}) scale(${f(3.64 - 1 * muot((ta - 5.9) / 1.3))})">${BINH}</g>`) } else viet(binh, '')
          let d = ''
          for (const [i, n] of ['be1', 'be2', 'be3'].entries()) {
            const q = the[n], bm = vai[n].m; if (ta <= 7.4 || h < 0.02) continue
            const [ax, ay] = bm.raSan(q, [50, -58]), X = ax + 26 + 3 * S(ta * 5 + i), Y = ay - 92 + 3 * C(ta * 4 + i)
            d += vach(`M${f(ax - 4)} ${f(ay + 16)}L${f(ax + 2)} ${f(ay - 6)}Q${f(ax + 10)} ${f(ay - 66)} ${f(X)} ${f(Y - 46)}`, GIAY, 14) + vach(`M${f(ax - 4)} ${f(ay + 16)}L${f(ax + 2)} ${f(ay - 6)}Q${f(ax + 10)} ${f(ay - 66)} ${f(X)} ${f(Y - 46)}`, '#c99a5e', 7)
            d += longDen(X, Y, 36, [['#d63a2f', '#f6c445'], ['#2f8a5b', '#f2774f'], ['#e08a1e', '#e5493c']][i], 7 * S(ta * 4 + i * 2)) + cham(f(ax + 2), f(ay - 2), f(8.5), 'var(--muc)')
          }
          viet(den, `<g opacity="${f(h * 100) / 100}">${d}</g>`)
        }
      } },
  })
}
