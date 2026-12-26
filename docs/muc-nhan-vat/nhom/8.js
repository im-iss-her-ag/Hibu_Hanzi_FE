/* 8. ĐỒ ĂN, THỨC UỐNG: nhân vật, đồ vật và cảnh của nhóm.
   Bát cơm và cảnh 饭 là MẪU cho mọi đồ đựng: thân đựng là mực (hoặc một màu), thứ bên trong là mảng giấy hoặc mảng màu, hơi nóng là nét lượn. */
Object.assign(NHAN_VAT, {
  batcom: vat('Bát cơm', 112, 96, outline([[0, -98], [22, -95], [38, -84], [46, -69, 0.7], [60, -66, 0.6], [59, -58, 0.8], [51, -32], [31, -11], [20, -7, 0.5], [21, 0, 0.5], [-20, 0, 0.5], [-20, -7, 0.5], [-32, -12], [-52, -33], [-59, -58, 0.8], [-59, -66, 0.6], [-46, -69, 0.7], [-39, -83], [-22, -94]]), { x: 14, y: -40, to: 1.3 }, (k) => {
    const mau = k === 'mau', com = mau ? M.trang : GIAY, hat = mau ? '#d9cfba' : MUC
    return [{ lop: 'than', thu: 0, goc: [0, -66], ve: mien(mau ? outline([[0, -99.5], [23, -96.5], [40, -85], [48.5, -69, 0.4], [0, -65], [-48.5, -69, 0.4], [-41, -84], [-23, -95.5]]) : outline([[0, -94], [20, -91], [34, -81], [40, -67, 0.4], [0, -65], [-40, -67, 0.4], [-35, -80], [-20, -90]]), com) + vach('M-14-81l5-3M4-86l5 2M17-77l5-2M-25-73l5 1M-3-74l5-3', hat, 2.6) },
      { lop: 'ao', thu: 1, goc: [0, -20], ve: mien('M-70-22Q0-12 70-22V-12.500Q0-2.500-70-12.500Z', mau ? M.trang : SON) }, hoiNong(k, { y: -106, x0: -20, x1: 20 })]
  }, { mau: { mau: M.cham } }),
})
Object.assign(CANH, {
  饭: {
    lon: 6, dat: 850, vai: { batcom: { x: 512 } },
    dien: ['1.4 batcom nhin len', '2.3 batcom nhin ta', '2.7 batcom mat vui 1.1', '2.8 batcom nghieng -6 0.7', '4.3 batcom nhay 1 14', '5.4 batcom nhin trai', '6.2 batcom nhin phai', '7 batcom nhin ta'],
  },
})
/* ---------- Đồ nghề của nhóm (nhóm 7 cũng dùng, qua DO_VAT vì mọi const phải nằm trong ngoặc) ---------- */
{
  const bau = (x, y, rx, ry, m, them = '') => `<ellipse cx="${x}" cy="${y}" rx="${rx}" ry="${ry}" fill="${m}" ${them}/>`
  /** Viền của một sợi dày mỏng khác nhau: [[x, y, nửa bề dày, độ mềm], …] đi từ gốc tới ngọn. Dùng cho cuống, bông lúa, quả chuối. */
  const soi = (P) => { const n = P.length, L = [], R = []; P.forEach(([x, y, w, k], i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, u = (b[0] - a[0]) / d, v = (b[1] - a[1]) / d; L.push([x + v * w, y - u * w, k]); R.unshift([x - v * w, y + u * w, k]) }); return outline([...L, ...R]) }
  /** Bọt nổi: n bọt đi từ y0 lên y1 trong khoảng x0…x1, tới mặt nước thì vỡ. */
  const bot = ({ x0, x1, y0, y1, n = 6, r = 2.6, mau = M.trang, nhip = 0.42, thu = 2, lop = 'than', them = '' }) => ({ lop, thu, goc: [(x0 + x1) / 2, y0], ve: cham(0, 0, 0, mau, them).repeat(n), song: (g, t) => [...g.children].forEach((e, i) => { const u = (((t * nhip * (0.8 + 0.4 * ((i * 0.37) % 1)) + i * 0.618) % 1) + 1) % 1, x = x0 + (x1 - x0) * ((i * 0.618 + 0.2) % 1); e.setAttribute('cx', f(x + S(t * 3 + i * 2) * 1.4)); e.setAttribute('cy', f(y0 + (y1 - y0) * u)); e.setAttribute('r', f(r * (0.7 + 0.5 * ((i * 0.43) % 1)) * kep(u * 6) * kep((1 - u) * 14))) }) })
  /** Mặt nước sóng sánh trong thân: từ mép trên y xuống hết, bề ngang r. Đặt ở lớp 'ao'. */
  const matNuoc = ({ y, r, day, mau, thu = 0, song = 1.5 }) => ({ lop: 'ao', thu, goc: [0, day], ve: mien('', mau), song: (g, t) => { let d = `M${-r} ${day}`; for (let i = 0; i <= 8; i++) d += `L${f(-r + (r * i) / 4)} ${f(y + S(t * 2.2 + i * 0.9) * song)}`; g.firstChild.setAttribute('d', d + `L${r} ${day}Z`) } })
  const la = (x, y, dai, rong, xoay, m, gan) => `<g transform="translate(${x} ${y}) rotate(${xoay})">${mien(`M0 0C${dai * 0.18}-${rong} ${dai * 0.68}-${rong * 0.95} ${dai} 0C${dai * 0.7} ${rong * 0.8} ${dai * 0.25} ${rong * 0.85} 0 0Z`, m)}${gan ? vach(`M${dai * 0.1} 0Q${dai * 0.45}-1.500 ${dai * 0.78} 0`, gan, 1.8) : ''}</g>`
  DO_CANH.VAT = { bau, soi, bot, matNuoc, la }
  Object.assign(VIEC, {
    /** latdat: lắc như con lật đật rồi tắt dần. a = [độ, giây] */
    latdat(p, u, e) { const d = e.a[1] ?? 2; if (u < d) p.rot += (e.a[0] ?? 12) * S(u * 7.2) * (1 - muot(u / d)) },
    /** latlan: lăn sang bên rồi lăn về. a = [quãng đường, một vòng quay ứng với bao nhiêu độ, giây] */
    latlan(p, u, e) { const [x, do_, d = 2.4] = e.a; if (u < d) { const z = S((u / d) * PI * 2) * S(kep(u / d) * PI) ** 0.5; p.dx += x * z; p.xoay += do_ * z } },
  })

  Object.assign(NHAN_VAT, {
    /* Ba chỉ: bì, mỡ, nạc, mỡ, nạc. */
    thit: vat('Miếng thịt ba chỉ', 120, 82, outline([[-57, -66, 0.6], [-36, -76], [-8, -73], [22, -81], [48, -78], [59, -68, 0.6], [61, -52], [55, -36], [60, -18], [54, -2, 0.6], [30, 0], [4, -3], [-24, 0], [-48, -1], [-58, -10, 0.7], [-55, -28], [-61, -46]]), { x: 14, y: -38, to: 1.45 }, () => {
      const lop = (y, h, m, l = 0) => mien(`M-72 ${y + 3}C-50 ${y - 5}-30 ${y + 6 + l}-6 ${y}S38 ${y - 8} 72 ${y - 2}V${y + h - 2}C40 ${y + h - 7} 20 ${y + h + 4}-4 ${y + h}S-48 ${y + h - 4 - l}-72 ${y + h + 3}Z`, m)
      return [{ lop: 'ao', thu: 0, goc: [0, -74], ve: mien('M-72-90H72V-68C40-74 20-66-4-67S-48-66-72-62Z', '#b06a35') }, { lop: 'ao', thu: 1, goc: [0, -60], ve: lop(-67, 13, '#fbeedd') }, { lop: 'ao', thu: 2, goc: [0, -20], ve: lop(-25, 9, '#fbeedd', 3) }, { lop: 'ao', thu: 3, goc: [0, -4], ve: lop(-6, 12, '#fbeedd') },
        { lop: 'than', thu: 3, goc: [0, -40], ve: vach('M-46-44Q-38-47-30-44M30-30Q38-33 46-31', '#e79a8f', 3) }]
    }, { mau: { mau: '#c9584f' } }),
    trung: vat('Quả trứng gà', 82, 98, outline([[0, -98], [20, -91], [34, -68], [41, -40], [35, -14], [16, -1], [0, 0], [-17, -1], [-36, -15], [-41, -41], [-33, -69], [-19, -91]]), { x: 13, y: -42, to: 1.4 }, () => [{ lop: 'than', thu: 0, goc: [-20, -70], ve: vach('M-25-62C-23-71-19-78-13-83', '#f1cfa9', 4.4) }, { lop: 'than', thu: 1, goc: [0, -20], ve: chamBi('#b98050', [[19, -72, 1.7], [25, -58, 1.3], [12, -80, 1.3], [-22, -20, 1.6], [-13, -13, 1.3], [24, -21, 1.5]]) }], { mau: { mau: '#d59c6b' }, mauMat: M.muc }),
    batcanh: vat('Bát canh', 124, 86, outline([[0, -84], [42, -80], [61, -70, 0.6], [58, -48], [44, -22], [24, -9, 0.5], [23, 0, 0.5], [-22, 0, 0.5], [-24, -9, 0.5], [-45, -23], [-58, -49], [-61, -70, 0.6], [-42, -80]]), { x: 14, y: -38, to: 1.45 }, () => [
      { lop: 'sau', thu: 2, goc: [30, -76], ve: vach('M28-72L58-116', M.bacDam, 7) + vach('M54-110L58-116', M.xam, 7) },
      { lop: 'ao', thu: 0, goc: [0, -20], ve: mien('M-70-66Q0-44 70-66V-56Q0-34-70-56Z', M.ngoc) + mien('M-40-11H40V2H-40Z', M.ngoc) },
      { lop: 'than', thu: 1, goc: [0, -70], ve: bau(0, -70, 54, 10.5, '#d8923a') },
      { lop: 'than', thu: 2, goc: [0, -70], ve: `<g>${bau(-25, -72, 9.5, 5, M.son)}${vach('M-31-72.500Q-25-75-19-72.500', '#e58a78', 1.8)}</g><g>${mien('M4-76L19-77L21-69L6-68Z', M.trang)}</g><g>${vach('M-6-65L-1-66.500M31-73L35-71', M.luc, 3.4)}</g><g>${vach('M30-66.500L25-65M-41-69L-37-67.500', M.luc, 3.4)}</g>`, song: (g, t, s) => [...g.children].forEach((e, i) => e.setAttribute('transform', `translate(${f(S(t * 3.1 + i * 2) * 1.6 * s)} ${f(-Math.abs(S(t * 5.2 + i * 1.3)) * 3 * s)})`)) },
      { lop: 'than', thu: 2, goc: [0, -70], ve: cham(0, 0, 0, '#f0bd6c').repeat(6), song: (g, t) => [...g.children].forEach((e, i) => { const u = (((t * 1.15 + i * 0.37) % 1) + 1) % 1; e.setAttribute('cx', [-38, -8, 26, 42, -14, 12][i]); e.setAttribute('cy', f([-72, -76, -74, -69, -66, -65][i] - u * 2)); e.setAttribute('r', f(4.6 * S(u * PI) ** 0.6 * (u < 0.9 ? 1 : 0.4))) }) },
      hoiNong('mau', { y: -92, x0: -34, x1: 26, n: 4, cao: 36 })], { mau: { mau: M.trang }, mauMat: M.muc }),

    suicao: vat('Sủi cảo', 128, 78, outline([[-64, -14, 0.6], ...Array.from({ length: 15 }, (_, i) => { const a = PI * (0.94 - (0.88 * i) / 14), r = i % 2 ? 0.9 : 1.02; return [C(a) * 62 * r, -13 - S(a) * 62 * r, i % 2 ? 0.35 : 0.9] }), [64, -14, 0.6], [54, -2, 0.7], [28, 0], [0, 1], [-28, 0], [-54, -2, 0.7]]), { x: 14, y: -26, to: 1.45 }, () => [
      { lop: 'ao', thu: 0, goc: [0, 0], ve: mien('M-70 6C-66-34-34-50 0-50S66-34 70 6Z', '#fffaf0') }, { lop: 'than', thu: 1, goc: [0, -50], ve: vach('M-51-22C-41-41-22-49 0-49S41-41 51-22', '#d3b98c', 2.8) + vach('M-40-46L-34-39M-25-57L-20-46M-8-64L-6-50M10-64L8-50M27-56L22-46M42-45L36-38', '#d3b98c', 2.8) }, hoiNong('mau', { y: -84, x0: -22, x1: 22, n: 3, cao: 24 })], { mau: { mau: '#f3dfb7' }, mauMat: M.muc }),
    banhdet: vat('Bánh dẹt', 142, 66, outline([[0, -66], [44, -59], [71, -37, 0.8], [71, -30, 0.8], [48, -8], [0, 0], [-48, -8], [-71, -30, 0.8], [-71, -37, 0.8], [-44, -59]]), { x: 14, y: -37, to: 1.5 }, () => [{ lop: 'than', thu: 0, goc: [0, -36], ve: bau(0, -37, 69.5, 28.5, '#e6b061') }, { lop: 'than', thu: 1, goc: [0, -36], ve: mien('M-50-40C-52-50-34-58-20-57C-26-53-36-50-39-42C-41-37-49-36-50-40Z', '#cf8f40') + mien('M26-16C38-17 48-23 52-31C56-25 44-13 30-11C23-11 22-15 26-16Z', '#cf8f40') + bau(18, -57, 8, 2.8, '#cf8f40') },
      { lop: 'than', thu: 2, goc: [0, -36], ve: [[-30, -28, 20], [-8, -52, -30], [8, -21, 40], [32, -47, 15], [48, -39, -40], [-14, -17, -15], [-56, -34, 50], [37, -28, 60], [2, -61, 0], [-34, -47, -20]].map(([x, y, a]) => `<ellipse rx="3.300" ry="1.800" fill="${M.trang}" transform="translate(${x} ${y}) rotate(${a})"/>`).join('') }], { mau: { mau: '#a8622c' }, mauMat: M.muc }),
    banhkem: vat('Bánh kem', 116, 92, outline([[0, -84], [36, -80], [52, -70, 0.7], [52, -46], [51, -10, 0.7], [36, -2], [0, 1], [-36, -2], [-51, -10, 0.7], [-52, -46], [-52, -70, 0.7], [-36, -80]]), { x: 14, y: -34, to: 1.45 }, () => [{ lop: 'sau', thu: 0, goc: [0, 0], ve: bau(0, -5, 66, 9.5, M.trang) }, { lop: 'ao', thu: 0, goc: [0, -10], ve: mien('M-60-19Q0-5 60-19V-12Q0 2-60-12Z', M.hong) },
      { lop: 'than', thu: 1, goc: [0, -80], ve: mien('M0-85C32-85 53-79 53-69V-58C53-51 43-51 42-58C41-64 34-62 34-55C34-46 23-45 22-54C21-60 13-59 13-52C13-44 2-44 1-52C0-59-8-58-9-50C-10-42-21-43-21-52C-22-59-30-60-31-54C-32-47-41-48-42-56C-43-62-53-56-53-62V-69C-53-79-32-85 0-85Z', M.trang) },
      ...[[-26, -76], [26, -76], [0, -72]].map(([x, y], i) => ({ lop: 'than', thu: 2 + i, goc: [x, y + 2], lac: 0.5, dong: (t) => { const u = kep((t - 3.05 - i * 0.16) / 0.5); return `translate(0 ${f(-S(u * PI) * 17)})` }, ve: mien(outline([[x, y + 4], [x - 9, y - 4], [x - 11, y - 14], [x, y - 19], [x + 11, y - 14], [x + 9, y - 4]]), M.son) + mien(`M${x} ${y - 14}L${x - 9} ${y - 15}L${x - 5} ${y - 20}L${x} ${y - 24}L${x + 5} ${y - 20}L${x + 9} ${y - 15}Z`, M.luc, `stroke="${M.luc}" stroke-width="2" stroke-linejoin="round"`) + chamBi('#f3c9a0', [[x - 4, y - 7, 1.1], [x + 4, y - 8, 1.1], [x, y - 2, 1.1]]) }))], { mau: { mau: M.hongNhat }, mauMat: M.muc }),
    keo: vat('Viên kẹo', 136, 72, outline([[0, -72], [24, -64], [36, -46, 0.5], [42, -42, 0.4], [64, -64, 0.35], [61, -49, 0.5], [69, -38, 0.35], [61, -26, 0.5], [64, -8, 0.35], [42, -29, 0.4], [36, -26, 0.5], [24, -8], [0, 0], [-24, -8], [-36, -26, 0.5], [-42, -29, 0.4], [-64, -9, 0.35], [-61, -26, 0.5], [-69, -37, 0.35], [-61, -48, 0.5], [-64, -64, 0.35], [-42, -42, 0.4], [-36, -46, 0.5], [-24, -64]]), { x: 13, y: -37, to: 1.45 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -36], ve: vach('M-22-76Q-36-36-22 4M22-76Q36-36 22 4', M.trang, 8) },
      { lop: 'than', thu: 2, goc: [0, -36], ve: vach('M45-38L57-50M46-35.500H60M45-33L57-21M-45-38L-57-50M-46-35.500H-60M-45-33L-57-21', '#a33d58', 2.6) }], { mau: { mau: M.hong } }),
  })
  Object.assign(CANH, {
    肉: {
      lon: 4.7, dat: 780, vai: { nho: { ai: 'thit', x: 790, lon: 0.62 }, thit: { x: 352 } },
      dien: ['1.3 thit nhin nho', '1.6 nho nhin thit', '2.2 thit nhin ta', '2.4 nho nhin ta', '2.8 thit nhay 1 16', '3.44 thit nhun 2.4', '3.5 nho giatminh', '4.1 nho nhun 1.6', '4.5 thit mat vui 1.2', '4.7 nho mat vui 1', '6.2 thit nhin nho', '6.5 nho nhay 1 16', '7.1 thit nhin ta'],
    },
    蛋: {
      lon: 3.6, dat: 760, vai: { t1: { ai: 'trung', x: 186, mau: '#c98c5a' }, t3: { ai: 'trung', x: 838, mau: '#e4b98e' }, trung: { x: 512, lon: 1.2, mau: '#fbf0dc' } },
      dien: ['1.2 t1 nhin phai', '1.5 trung nhin t1', '2 t3 nhin trung', '4.9 trung nhin ta', '5 t1 nhin ta', '5.1 t3 nhin ta', '5.2 trung mat vui 1.1', '5.3 t1 mat vui 1', '5.4 t3 mat vui 1', '6.8 trung nhun'],
      // Ba quả nghiêng vào nhau, chạm vai rồi truyền nhịp sang quả bên, như con lắc.
      sua(the, ta) { const g = (a, b) => { const u = (ta - a) / b; return u <= 0 || u >= 1 ? 0 : S(u * PI) }; the.t1.rot += 17 * g(2.1, 0.8) + 10 * g(4.05, 0.7) - 6 * g(2.9, 0.5); the.trung.rot += 13 * g(2.6, 0.7) - 12 * g(3.65, 0.7); the.t3.rot += 15 * g(2.98, 0.75) - 16 * g(3.4, 0.7) * 0.8 },
    },
    汤: { lon: 6, dat: 840, vai: { batcanh: { x: 505 } }, dien: ['1.3 batcanh nhin len', '2.2 batcanh nhin ta', '2.8 batcanh latdat 5 1.6', '4.4 batcanh mat vui 1.3', '4.5 batcanh nhun 1.4', '6.2 batcanh nhin len', '7 batcanh nhin ta'] },
    饺: { lon: 5.8, dat: 800, vai: { suicao: { x: 512 } }, dien: ['1.3 suicao nhin trai', '2 suicao nhin phai', '2.7 suicao nhin ta', '3 suicao nhay 2 20', '4.5 suicao mat vui 1.2', '4.6 suicao nghieng -6 0.9', '6.3 suicao nhin len', '7 suicao nhin ta'] },
    饼: {
      lon: 6, dat: 830, vai: { banhdet: { x: 512 } }, dien: ['1.3 banhdet nhin phai', '2 banhdet nhin len', '2.6 banhdet nhin ta', '4.25 banhdet nhun 1.8', '4.6 banhdet mat vui 1.2', '6.4 banhdet nhin trai', '7.1 banhdet nhin ta'],
      // Tung bánh trên chảo: lấy đà, bay lên lật đúng một vòng, rơi đánh phịch.
      sua(the, ta) { const p = the.banhdet, u = (ta - 3.2) / 1.05, d = (ta - 2.9) / 0.3; if (d > 0 && d < 1) p.q += 0.1 * S((d * PI) / 2); if (u > 0 && u < 1) { const h = 4 * u * (1 - u); p.dy -= h * 30; p.xoay = 360 * muot(u); p.q += 0.16 * Math.exp(-u * 12); p.dat = 1 - h * 0.5; p.bong = h } },
    },
    糕: { lon: 6, dat: 838, vai: { banhkem: { x: 512 } }, dien: ['1.3 banhkem nhin len', '2.1 banhkem nhin ta', '2.85 banhkem nhun 1.6', '3 banhkem nhin len', '3.9 banhkem nhin ta', '4.3 banhkem mat vui 1.3', '4.4 banhkem nghieng 5 1', '6.2 banhkem nhin trai', '7 banhkem nhin ta'] },
    糖: { lon: 5.5, dat: 730, vai: { keo: { x: 512 } }, dien: ['1.3 keo nhin trai', '2 keo nhin phai', '2.6 keo nhin ta', '4.4 keo mat vui 1.3', '4.5 keo latdat 9 1.8', '6.5 keo nhin len', '7.1 keo nhin ta'], sua(the, ta) { const p = the.keo, u = (ta - 3.1) / 1; if (u > 0 && u < 1) { p.dy -= S(u * PI) * 34; p.xoay = 360 * muot(u); p.bong = S(u * PI); p.dat = 1 - 0.4 * p.bong } } },
  })
}
{
  const { bau, soi, bot, matNuoc, la } = DO_CANH.VAT
  const thuyTinh = '#cfdedb'
  /** Lỗ của quai: nhìn xuyên qua thấy giấy. */
  const lo = (D) => ({ lop: 'than', thu: 0, goc: [40, -44], ve: mien(D, GIAY) })
  Object.assign(NHAN_VAT, {
    coctrai: vat('Cốc nước ép', 80, 140, outline([[-34, -102, 0.3], [4, -103, 0.3], [13, -132, 0.4], [35, -142, 0.3], [38.5, -135, 0.3], [20, -126, 0.4], [13, -103, 0.3], [34, -102, 0.3], [27, -5, 0.5], [20, 0, 0.6], [-20, 0, 0.6], [-27, -5, 0.5]]), { x: 13, y: -46, to: 1.45 }, () => [
      { lop: 'than', thu: 1, goc: [8, -100], ve: vach('M9-104L16.500-129L35-138', M.trang, 8.4) + vach('M10.500-109L12.500-116M15-124L17-129M25-133.500L30-136', M.son, 8.4, 'style="stroke-linecap:butt"') },
      { ...matNuoc({ y: -86, r: 40, day: 6, mau: '#e8963a' }), lop: 'ao' }, { lop: 'ao', thu: 0, goc: [0, 0], ve: mien('M-40-6H40V4H-40Z', thuyTinh) + vach('M-32-104L-24.500-4M32-104L24.500-4', thuyTinh, 6) },
      bot({ x0: -20, x1: 20, y0: -12, y1: -84, n: 9, r: 2.8, mau: '#f7c98b' }), { lop: 'truoc', thu: 2, goc: [-30, -100], lac: 0.4, vien: 1, ve: cham(-31, -103, 17, '#e8963a') + cham(-31, -103, 13.4, '#fbe3bd') + [0, 60, 120, 180, 240, 300].map((a) => mien('M0-1.500L5-10Q0-13.500-5-10Z', '#f0ab55', `transform="translate(-31 -103) rotate(${a})"`)).join('') }], { mau: { mau: thuyTinh }, mauMat: M.muc }),
    coctra: vat('Chén trà', 116, 88, outline([[-46, -78, 0.6], [-32, -85], [-4, -88], [24, -85], [38, -78, 0.6], [38, -69, 0.6], [55, -70], [66, -53], [57, -33], [34, -26, 0.6], [22, -9, 0.6], [20, 0, 0.5], [-28, 0, 0.5], [-30, -9, 0.6], [-44, -32], [-47, -58]]), { giua: 2, x: 13, y: -42, to: 1.45 }, () => [lo('M37-59C46-62 55-60 55-51C55-42 47-37 36.500-36C38-44 38-52 37-59Z'),
      { lop: 'than', thu: 1, goc: [-4, -78], ve: bau(-4, -78, 37, 7.4, '#c9973b') }, { lop: 'than', thu: 2, goc: [-10, -78], dong: (t, s) => `translate(${f(S(t * 1.6) * 5 * s)} ${f(S(t * 3.2) * 0.8 * s)})`, ve: la(-15, -77, 24, 5.4, -4, M.luc, '#46703a') },
      { lop: 'than', thu: 2, goc: [-4, -78], ve: cham(0, 0, 0, '#ecc878').repeat(4), song: (g, t) => [...g.children].forEach((e, i) => { const u = (((t * 0.8 + i * 0.37) % 1) + 1) % 1; e.setAttribute('cx', [-29, 16, 24, -20][i]); e.setAttribute('cy', [-77, -81, -76, -82][i]); e.setAttribute('r', f(3 * S(u * PI))) }) },
      { lop: 'ao', thu: 1, goc: [0, 0], ve: mien('M-60-16Q-4-8 60-16V-10Q-4-2-60-10Z', M.trang) }, { lop: 'truoc', thu: 3, goc: [-34, -74], lac: 1.4, ve: vach('M-32-74Q-38-66-37-56', M.trang, 2.2) + mien('M-46-55.500L-29-57L-27.500-36L-45-34.500Z', M.trang, 'stroke="#e4d8c2" stroke-width="2" stroke-linejoin="round" paint-order="stroke"') + la(-43, -42, 13, 4.4, -38, M.luc) }, hoiNong('mau', { y: -96, x0: -24, x1: 16, n: 3, cao: 32 })], { mau: { mau: M.ngoc } }),
    holo: vat('Hồ lô rượu', 88, 132, outline([[-8, -131, 0.5], [8, -131, 0.5], [9, -120, 0.7], [24, -106], [28, -90], [22, -75], [13, -66, 0.7], [31, -54], [44, -31], [35, -8], [16, 0], [-16, 0], [-36, -8], [-44, -32], [-31, -55], [-13, -66, 0.7], [-22, -76], [-28, -91], [-23, -107], [-9, -120, 0.7]]), { x: 13, y: -33, to: 1.5 }, () => [
      { lop: 'than', thu: 0, goc: [0, -128], ve: mien('M-9-118.500Q0-115.500 9-118.500L8-131Q0-134-8-131Z', '#6b3a1e') + mien(outline([[-8.5, -128, 0.5], [-6, -138, 0.7], [6, -138, 0.7], [8.5, -128, 0.5]]), M.son) }, { lop: 'than', thu: 1, goc: [-14, -100], ve: vach('M-19-95C-19-101-16-106-11-109M-34-34C-34-42-29-48-24-51', '#e0a263', 4) },
      { lop: 'than', thu: 2, goc: [0, -66], ve: vach('M-13.500-66.500Q0-61 13.500-66.500', M.son, 6) }, { lop: 'than', thu: 3, goc: [11, -65], lac: 1.8, ve: vach('M11-64Q17-58 17-50M11-64Q22-60 25-53', M.son, 3) + mien('M13.500-51H20.500L22-39H12Z', M.son) + mien('M21-54L28-52L27-41L18-44Z', '#a92f25') }], { mau: { mau: '#bd7434' } }),
    bia: vat('Vại bia', 112, 112, outline([[-45, -92, 0.7], [-40, -105], [-24, -106, 0.8], [-12, -113], [4, -106, 0.8], [18, -112], [31, -103], [36, -92, 0.7], [33, -78, 0.5], [54, -76], [65, -62], [64, -34], [52, -19], [33, -17, 0.5], [33, -4, 0.5], [27, 0, 0.6], [-37, 0, 0.6], [-43, -4, 0.5]]), { giua: -5, x: 14, y: -45, to: 1.45 }, () => [
      { lop: 'ao', thu: 0, goc: [40, -48], ve: mien('M33-82H70V-10H33Z', thuyTinh) }, lo('M33-66C43-67 53-65 53-55V-40C53-31 44-28 33-29Z'), { lop: 'ao', thu: 0, goc: [0, 0], ve: mien('M-50-7H33V4H-50Z', thuyTinh) + vach('M-44-90V-4M33-90V-4', thuyTinh, 6) }, bot({ x0: -34, x1: 24, y0: -12, y1: -80, n: 10, r: 2.7, mau: '#f8dc9b', nhip: 0.5 }),
      { lop: 'than', thu: 1, goc: [-5, -86], ve: mien(outline([[-46, -90, 0.8], [-41, -105], [-24, -107, 0.7], [-12, -114], [4, -107, 0.7], [18, -113], [32, -104], [37, -90, 0.8], [33, -79], [25, -83, 0.7], [17, -70], [8, -82, 0.7], [-8, -79], [-18, -82, 0.7], [-28, -62], [-37, -78, 0.7], [-44, -80]]), M.trang) + vach('M-28-95Q-22-99-16-95M8-97Q14-101 20-97', '#dccfb4', 2.6) },
      { lop: 'than', thu: 2, goc: [-28, -66], ve: mien('M-32.500-68C-33-58-33-52-28-51.500C-23-52-23-58-23.500-68Z', M.trang), dong: (t) => { const u = (((t - 1) / 3.6) % 1 + 1) % 1; return `translate(0 ${f(9 * muot(u * 1.2) * (1 - muot((u - 0.85) / 0.15)))})` } }], { mau: { mau: '#e0a12f' }, mauMat: M.muc }),
    caphe: vat('Tách cà phê', 136, 80, outline([[-46, -71, 0.6], [-32, -78], [-4, -80], [24, -78], [38, -71, 0.6], [38, -63, 0.6], [53, -64], [61, -50], [52, -33], [32, -29, 0.6], [22, -14, 0.4], [54, -12], [68, -6, 0.7], [48, -1], [0, 0], [-48, -1], [-68, -6, 0.7], [-54, -12], [-30, -14, 0.4], [-43, -36]]), { giua: -4, x: 14, y: -43, to: 1.45 }, () => [lo('M37-53C44-56 51-54 51-48C50-41 44-38 35-38C37-43 37-48 37-53Z'), { lop: 'ao', thu: 0, goc: [0, -6], ve: mien('M-70-9.500Q0-4 70-9.500V4H-70Z', '#c9a27a') + mien('M-33-16Q-4-10 25-16V-10Q-4-7-33-10Z', '#c9a27a') },
      { lop: 'than', thu: 1, goc: [-4, -71], ve: bau(-4, -71, 37, 6.8, '#5b3320') }, { lop: 'than', thu: 2, goc: [-4, -71], ve: mien('M-4-67C-11-70-17-71.500-15-74C-13-76-6-75.500-4-73.200C-2-75.500 5-76 7-74C9-71.500 3-70-4-67Z', '#e6c9a0') }, hoiNong('mau', { y: -88, x0: -22, x1: 14, n: 2, cao: 34, w: 4 })], { mau: { mau: M.trang }, mauMat: M.muc }),
    hatcaphe: vat('Hạt cà phê', 44, 34, outline([[0, -34], [16, -29], [23, -17], [16, -4], [0, 0], [-16, -4], [-23, -17], [-16, -29]]), { x: 8, y: -13, to: 0.9 }, () => [{ lop: 'than', thu: 0, goc: [0, -25], ve: vach('M-17-20Q-6-28 1-23T18-23', '#3b2114', 3) }], { mau: { mau: M.nau } }),
    lomuoi: vat('Lọ muối', 74, 124, outline([[0, -124], [17, -118], [24, -101, 0.5], [23, -93, 0.4], [28, -72], [36, -9, 0.6], [28, 0, 0.6], [-28, 0, 0.6], [-36, -9, 0.6], [-28, -72], [-23, -93, 0.4], [-24, -101, 0.5], [-17, -118]]), { x: 13, y: -40, to: 1.45 }, () => [
      { lop: 'ao', thu: 0, goc: [0, 0], ve: mien('M-26-66C-14-71-4-63 8-66S22-70 26-66L30-7H-30Z', M.trang) }, { lop: 'ao', thu: 1, goc: [0, -94], ve: mien('M-30-128H30V-93Q0-88-30-93Z', M.xam) + vach('M-24-99Q0-94 24-99', '#716c63', 2.6) }, { lop: 'than', thu: 2, goc: [0, -114], ve: chamBi(M.muc, [[-8, -113, 2.1], [0, -116, 2.1], [8, -113, 2.1], [-4, -107.5, 2.1], [4, -107.5, 2.1]]) }, { lop: 'than', thu: 2, goc: [-20, -80], ve: vach('M-21-84L-22.500-76', M.trang, 3.6) }], { mau: { mau: '#a9c3c6' }, mauMat: M.muc }),
    chaidau: vat('Chai dầu ăn', 68, 146, outline([[-11, -146, 0.5], [11, -146, 0.5], [12, -130, 0.5], [10, -118, 0.8], [15, -106], [31, -88], [34, -66], [33, -6, 0.6], [26, 0, 0.6], [-26, 0, 0.6], [-33, -6, 0.6], [-34, -66], [-31, -88], [-15, -106], [-10, -118, 0.8], [-12, -130, 0.5]]), { x: 13, y: -70, to: 1.45 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -100], ve: mien('M-40-150H40V-91H-40Z', '#f3e2b0') }, { ...matNuoc({ y: -91, r: 40, day: -50, mau: '#e0a42c', song: 1.8 }), thu: 0 }, { lop: 'ao', thu: 1, goc: [0, -138], ve: mien('M-20-150H20V-130Q0-127-20-130Z', M.luc) + vach('M-5-145V-134M5-145V-134', '#46703a', 2.4) }, { lop: 'ao', thu: 2, goc: [0, -30], ve: mien('M-40-52Q0-47 40-52V-14Q0-9-40-14Z', M.trang) },
      { lop: 'than', thu: 3, goc: [0, -30], ve: mien(outline([[0, -46, 0.3], [7, -34], [9, -26], [0, -17.5], [-9, -26], [-7, -34]]), '#e0a42c') + vach('M-4-27Q-3.500-23.500 0-22.500', '#f8e2a6', 2) }, { lop: 'than', thu: 3, goc: [-22, -80], ve: vach('M-25-79Q-24.500-85-20-90', '#f8e2a6', 3.6) }], { mau: { mau: '#e0a42c' }, mauMat: M.muc }),
    nhong: vat('Viên con nhộng', 50, 106, outline([[0, -106], [18, -99], [25, -80], [25, -53, 1], [25, -26], [18, -7], [0, 0], [-18, -7], [-25, -26], [-25, -53, 1], [-25, -80], [-18, -99]]), { x: 11, y: -33, to: 1.35 }, () => [{ lop: 'ao', thu: 0, goc: [0, -80], ve: mien('M-40-110H40V-54Q0-49-40-54Z', M.son) }, { lop: 'than', thu: 1, goc: [-14, -80], ve: vach('M-15.500-65V-81Q-15-89-10-93', '#ee9a8d', 4.2) }], { mau: { mau: M.trang }, mauMat: M.muc }),
    vienthuoc: vat('Viên thuốc tròn', 62, 34, outline([[0, -34], [22, -30], [31, -20], [31, -13], [22, -4], [0, 0], [-22, -4], [-31, -13], [-31, -20], [-22, -30]]), { x: 9, y: -10, to: 0.95 }, () => [{ lop: 'than', thu: 0, goc: [0, -22], ve: bau(0, -22, 28.5, 10.5, '#8fbcd4') + vach('M-17-25L17-19', M.lam, 2.6) }], { mau: { mau: M.lam } }),
  })
  /** Tách ra từng giọt, từng hạt rơi: n hạt, hạt i rời miệng lúc tu + i * cach, rơi từ [x, y] theo vận tốc riêng tới mặt đất. */
  Object.assign(CANH, {
    汁: { lon: 5.3, dat: 906, vai: { coctrai: { x: 520 } }, dien: ['1.3 coctrai nhin len', '2.1 coctrai nhin ta', '2.8 coctrai latdat 6 1.9', '4.6 coctrai mat vui 1.3', '4.7 coctrai nhun 1.6', '6.2 coctrai nhin len', '7 coctrai nhin ta'] },
    茶: { lon: 6, dat: 830, vai: { coctra: { x: 482 } }, dien: ['1.3 coctra nhin len', '2.2 coctra nhin ta', '2.6 coctra mat ngu 1.5', '2.7 coctra nghieng -5 1.2', '4.6 coctra nhun', '4.8 coctra mat vui 1.2', '6.4 coctra nhin phai', '7.1 coctra nhin ta'] },
    酒: {
      lon: 5.9, dat: 900, vai: { holo: { x: 512 } }, dien: ['1.5 holo mat ngu 1.1', '2.6 holo nhin trai', '3 holo mat ngu 0.9', '3.9 holo giatminh', '3.95 holo nhin len', '4.9 holo nhin ta', '5 holo mat ngu 1.4', '6.6 holo giatminh', '7.2 holo nhin ta'],
      // Say: ngả nghiêng chậm, đầu lảo đảo sau chân một nhịp. Hai cái nấc thả ra hai bong bóng.
      sua(the, ta) { const k = muot((ta - 1.1) / 0.8) * muot((7.8 - ta) / 0.7); the.holo.rot += (S(ta * 2.1) * 8 + S(ta * 3.4 + 1) * 3) * k; the.holo.dx += S(ta * 2.1 - 0.7) * 3 * k },
      dung: ({ truoc, el, vai }) => { const b = [3.95, 4.15, 6.65, 6.85].map((t, i) => [t, i, el(truoc, 'circle', { fill: 'none', stroke: M.trang, 'stroke-width': 6 })]); return (ta) => { for (const [t, i, e] of b) { const u = (ta - t) / 1.05, k = kep(u); e.style.opacity = u > 0 && u < 1 ? 1 : 0; e.setAttribute('cx', f(620 + (i % 2) * 46 + S(u * 7 + i) * 14 + k * 60)); e.setAttribute('cy', f(190 - k * 110 + (i % 2) * 20)); e.setAttribute('r', f((i % 2 ? 13 : 20) * nay(u * 4) * (1 - muot((u - 0.9) * 10)))) } } },
    },
    啤: { lon: 6.1, dat: 868, vai: { bia: { x: 484 } }, dien: ['1.3 bia nhin len', '2.1 bia nhin ta', '2.6 bia nhay 1 16', '3.4 bia nghieng 11 0.8', '3.5 bia mat vui 1.3', '5 bia nhun 1.5', '5.6 bia nhin trai', '6.6 bia nhin ta'] },
    咖: {
      lon: 5.7, dat: 800, vai: { caphe: { x: 512, y: 790 }, h1: { ai: 'hatcaphe', x: 262, y: 868, lon: 0.9 }, h2: { ai: 'hatcaphe', x: 770, y: 872, lon: 0.78 } },
      dien: ['1.3 caphe nhin len', '1.5 h1 nhin caphe', '1.7 h2 nhin caphe', '2.2 caphe nhin ta', '2.8 caphe mat ngu 1.3', '2.9 caphe nghieng -4 1', '4.4 h1 nhay 1 16', '4.7 h2 nhay 1 16', '4.8 caphe mat vui 1.2', '4.9 caphe nhun', '5.6 h1 nhin ta', '5.8 h2 nhin ta', '6.4 caphe nhin h1', '7.1 caphe nhin ta'],
    },
    盐: {
      lon: 5.1, dat: 850, vai: { lomuoi: { x: 400 } }, dien: ['1.3 lomuoi nhin phai', '2 lomuoi nhin ta', '2.4 lomuoi nhin phai', '5.4 lomuoi nhin ta', '5.6 lomuoi mat vui 1.1', '5.7 lomuoi nhun 1.6'],
      // Bật lên, chúc đầu xuống lắc ba cái cho muối rơi thành ụ, rồi đứng lại.
      sua(the, ta) { const p = the.lomuoi, z = nay((ta - 2.5) / 0.55) * (1 - muot((ta - 4.65) / 0.55)), g = kep((ta - 3) / 0.2) * kep((4.7 - ta) / 0.2); p.xoay = 128 * z; p.dy -= 18 * z + S(ta * 15) * 7 * g; p.dx += 4 * z; p.dat = 1 - 0.35 * z; p.bong = z * 0.6 },
      dung: ({ sau, truoc, el }) => {
        const dong = el(sau, 'path', { fill: M.trang }), h = Array.from({ length: 44 }, () => el(truoc, 'circle', { fill: M.trang }))
        return (ta, the, { hien }) => {
          const k = muot((ta - 3.3) / 1.6) * hien, w = 60 + 100 * k, c = 96 * k; dong.setAttribute('d', k < 0.01 ? '' : `M${f(720 - w)} 852C${f(720 - w * 0.5)} 850 ${f(720 - w * 0.3)} ${f(852 - c)} 720 ${f(852 - c)}S${f(720 + w * 0.5)} 850 ${f(720 + w)} 852Z`)
          h.forEach((e, i) => { const u = (ta - 3.02 - i * 0.037) / 0.34, x = 640 + ((i * 37) % 80); e.style.opacity = u > 0 && u < 1 ? 1 : 0; e.setAttribute('cx', f(x + (712 + ((i * 53) % 40) - 20 - x) * kep(u))); e.setAttribute('cy', f(640 + 190 * kep(u) ** 2)); e.setAttribute('r', 6 + (i % 3) * 1.5) })
        }
      },
    },
    油: {
      lon: 5.3, dat: 900, vai: { chaidau: { x: 512 } }, dien: ['1.3 chaidau nhin len', '2.1 chaidau nhin ta', '2.7 chaidau latdat 9 2', '4.9 chaidau mat vui 1.2', '5 chaidau nhun 1.6', '6.5 chaidau nhin phai', '7.1 chaidau nhin ta'],
    },
    药: {
      lon: 5.6, dat: 836, vai: { vienthuoc: { x: 740, lon: 0.95 }, nhong: { x: 400 } }, dien: ['1.3 nhong nhin vienthuoc', '1.6 vienthuoc nhin nhong', '2.2 nhong nhin ta', '4.2 vienthuoc nhay 1 14', '4.4 vienthuoc nhin ta', '4.9 nhong mat vui 1.2', '5.1 vienthuoc mat vui 1', '6.5 nhong nhin vienthuoc', '7.1 nhong nhin ta'],
      // Con nhộng tròn đầu nên cứ ngả là lại bật dậy như lật đật.
      sua(the, ta) { const u = ta - 2.6; if (u > 0) the.nhong.rot += -46 * S(u * 5.2) * Math.exp(-u * 1.05) * kep(u / 0.1) },
    },
  })
  CHUNG.啡 = '咖'
}
/* Lúa gạo, rau củ, bữa ăn. */
{
  const { bau, soi, la } = DO_CANH.VAT, thoc = '#eec468'
  const hat = (x, y, a, m, z = 1) => mien('M0-9C5-5 5.500 4 0 9.500C-5.500 4-5-5 0-9Z', m, `transform="translate(${f(x)} ${f(y)}) rotate(${a}) scale(${z})"`)
  /** Một nhành lúa nhỏ, gốc ở 0,0, bông rũ về bên phải. Dùng rải trên đất và làm hình trên bao. */
  const nhanh = (m, canh) => vach('M0 0C10-12 22-22 40-25', canh, 3) + [[22, -16, 60], [30, -27, 70], [32, -14, 110], [41, -30, 80], [43, -18, 115], [53, -30, 95], [54, -20, 120], [64, -25, 105]].map(([x, y, a]) => hat(x, y, a, m, 0.9)).join('')
  const rau = '#4f8a4a', rauDam = '#3b6f3c'
  Object.assign(NHAN_VAT, {
    lua: vat('Bông lúa', 124, 136, soi([[-22, 0, 4], [-26, -40, 3.2], [-22, -84, 3], [-8, -118, 3.4], [10, -130, 6, 0.8], [30, -124, 15], [43, -100, 23], [47, -72, 21], [47, -48, 11], [46, -34, 2]]), { giua: 43, x: 11, y: -86, to: 1.35 }, () => [
      { lop: 'sau', thu: 0, goc: [-22, 0], ve: la(-23, -4, 92, 9, -122, M.luc, '#46703a') + la(-23, -8, 62, 8, -146, '#7a9f4f') + la(-23, -14, 62, 7, -50, M.luc, '#46703a') },
      { lop: 'than', thu: 0, goc: [-22, 0], ve: vach('M-22-3C-28-44-26-84-8-117Q-1-126 8-129', '#7a9f4f', 8) },
      { lop: 'sau', thu: 1, goc: [30, -124], ve: [[14, -119, 200], [16, -139, 100], [31, -143, 118], [47, -133, 128], [61, -119, 140], [70, -102, 152], [73, -83, 160], [71, -64, 168], [64, -46, 172], [19, -105, 205], [16, -88, 200], [20, -70, 196], [26, -53, 192], [36, -37, 186], [56, -33, 176]].map(([x, y, a]) => hat(x, y, a, M.nghe, 1.35)).join('') },
      { lop: 'than', thu: 2, goc: [40, -100], ve: [[28, -114, 20], [43, -113, -10], [56, -104, -20], [41, -62, 4], [54, -66, -8], [47, -47, 0], [30, -69, 10], [35, -50, 8]].map(([x, y, a]) => hat(x, y, a, thoc, 1.1)).join('') }], { mau: { mau: M.nghe }, mauMat: M.muc }),
    baogao: vat('Bao gạo', 96, 108, outline([[-15, -106, 0.5], [0, -100], [16, -108, 0.5], [12, -91, 0.6], [34, -78], [46, -48], [45, -10, 0.7], [34, 0], [0, 1], [-35, 0], [-46, -11, 0.7], [-46, -48], [-33, -78], [-11, -91, 0.6]]), { x: 14, y: -56, to: 1.5 }, () => [{ lop: 'than', thu: 0, goc: [0, -90], ve: vach('M-12-91Q0-86 13-91', M.son, 6) + vach('M13-90Q21-88 22-80', M.son, 3.4) }, { lop: 'than', thu: 1, goc: [0, -26], ve: `<g transform="translate(-23 -14) scale(.68)">${nhanh(M.kem, M.kem)}</g>` }, { lop: 'than', thu: 1, goc: [0, -80], ve: vach('M-21-78L-26-68M22-79L28-69M-4-84L-5-76', '#8d5c30', 2.4) }], { mau: { mau: '#b07c45' } }),
    baomo: vat('Bao gạo mở', 100, 84, outline([[0, -84], [24, -79], [40, -66, 0.8], [51, -62, 0.7], [48, -50, 0.8], [47, -10, 0.7], [36, 0], [0, 1], [-36, 0], [-47, -11, 0.7], [-48, -50, 0.8], [-51, -62, 0.7], [-40, -66, 0.8], [-24, -80]]), { x: 14, y: -30, to: 1.5 }, () => [{ lop: 'than', thu: 0, goc: [0, -62], ve: mien('M-41-62C-34-77-18-86 0-86S34-77 41-62Q0-54-41-62Z', M.trang) + vach('M-16-73l5-2M2-79l5 1M16-71l5-2M-4-68l5 1M-27-67l5 0', '#d9cfba', 2.6) }, { lop: 'than', thu: 1, goc: [0, -58], ve: mien('M-50-63C-30-52 30-52 50-63C54-58 53-52 49-50C30-41-30-41-49-50C-53-52-54-58-50-63Z', '#d2a568') }], { mau: { mau: '#b07c45' } }),
    caixanh: vat('Rau cải', 84, 122, outline([[0, -122], [15, -117], [22, -102, 0.7], [36, -101], [44, -86], [37, -64], [22, -50, 0.8], [25, -22], [17, -3], [0, 0], [-18, -3], [-25, -22], [-21, -50, 0.8], [-37, -65], [-44, -87], [-35, -102], [-21, -103, 0.7], [-14, -117]]), { x: 11, y: -30, to: 1.4 }, () => [{ lop: 'ao', thu: 0, goc: [0, 0], ve: mien('M-12 6C-34 4-30-34-20-50C-14-60-26-72-30-84C-18-78-12-68-8-62C-7-76-5-88 0-101C5-88 7-76 8-62C12-68 18-78 30-84C26-72 14-60 20-50C30-34 34 4 12 6Z', '#f3f3dd') }, { lop: 'than', thu: 1, goc: [0, -50], ve: vach('M-8-44Q-9-50-9-56M8-44Q9-50 9-56', '#cfd6ad', 2.6) }], { mau: { mau: rau }, mauMat: M.muc }),
    raumuong: vat('Rau muống', 92, 132, outline([[-4, -130, 0.4], [10, -112], [12, -98, 0.6], [30, -118, 0.4], [34, -96], [24, -80, 0.6], [47, -84, 0.4], [40, -64], [19, -56, 0.8], [15, -36], [17, -2, 0.6], [0, 0], [-16, -2, 0.6], [-15, -36], [-18, -56, 0.8], [-40, -60], [-49, -80, 0.4], [-25, -78, 0.6], [-36, -94], [-33, -115, 0.4], [-14, -98, 0.6], [-13, -114]]), { x: 9.5, y: -46, to: 1.35 }, () => [{ lop: 'ao', thu: 0, goc: [0, 0], ve: mien('M-22 4V-34Q0-28 22-34V4Z', '#8fb26a') + vach('M-8-31V0M0-30V0M8-31V0', '#6c924d', 2.4) }, { lop: 'than', thu: 1, goc: [0, -26], ve: vach('M-16-24Q0-19 16.500-24', M.nghe, 6) }, { lop: 'than', thu: 1, goc: [0, -60], ve: vach('M-2-112Q0-90 0-66M28-104Q20-84 12-70M-31-102Q-22-84-13-70', '#74a05a', 2.6) }], { mau: { mau: rauDam } }),
    carot: vat('Cà rốt', 56, 100, outline([[0, -94], [18, -92], [28, -78], [25, -52], [15, -20], [6, -2], [0, 0], [-7, -2], [-16, -20], [-26, -53], [-28, -79], [-17, -92]]), { x: 11, y: -66, to: 1.4 }, () => [{ lop: 'sau', thu: 1, goc: [0, -90], lac: 0.8, ve: la(0, -88, 42, 8, -122, M.luc) + la(0, -88, 48, 9, -90, '#6f9a4e') + la(0, -88, 42, 8, -58, M.luc) }, { lop: 'than', thu: 0, goc: [0, -50], ve: vach('M-25-48Q-20-46-14-47M20-38Q14-36 9-37M-15-24Q-10-22-6-23M25-80Q20-82 16-81', '#a94f22', 3) }], { mau: { mau: '#dc7a33' } }),
    bapcai: vat('Bắp cải', 100, 86, outline([[0, -86], [24, -84], [44, -68], [53, -42], [46, -14], [24, -1], [0, 0], [-25, -1], [-47, -15], [-53, -43], [-44, -69], [-23, -83]]), { x: 14, y: -38, to: 1.45 }, () => [{ lop: 'ao', thu: 0, goc: [0, -40], ve: mien('M-60-60C-40-52-34-26-38 6H-66Z', '#7ea557') + mien('M60-62C42-54 33-28 36 6H66Z', '#7ea557') }, { lop: 'than', thu: 1, goc: [0, -84], ve: vach('M-22-80C-6-76 14-66 30-50M2-84C0-78 0-74 2-70M12-68C20-70 26-72 30-76M-47-46Q-41-26-42-14M47-48Q41-28 40-14M-30-60C-22-66-14-68-8-68', '#e2ecc0', 3) }], { mau: { mau: '#a5c072' }, mauMat: M.muc }),
    diarau: vat('Đĩa rau luộc', 124, 74, outline([[-40, -26, 0.6], [-42, -44], [-28, -56], [-14, -56, 0.7], [-4, -70], [14, -68], [20, -55, 0.7], [36, -52], [42, -36], [40, -26, 0.6], [58, -24], [64, -16, 0.7], [40, -4], [24, 0], [-24, 0], [-41, -4], [-64, -16, 0.7], [-58, -24]]), { x: 13, y: -36, to: 1.45 }, () => [{ lop: 'than', thu: 0, goc: [0, -14], ve: mien('M-66-18C-50-27 50-27 66-18C56-6 38 1 24 1H-24C-38 1-56-6-66-18Z', M.trang) + vach('M-44-10Q0-2 44-10', '#8fbcd4', 3) }, { lop: 'than', thu: 1, goc: [0, -40], ve: vach('M-30-30Q-32-42-24-49M26-28Q32-38 26-46M0-52Q2-60 8-63', '#7fb06a', 3) }], { mau: { mau: rau } }),
  })
  /** dialot 70: cái đĩa sứ lót dưới món ăn, rộng mỗi bên 70. */
  DO_THEM.dialot = (k, r) => [{ lop: 'sau', thu: 0, goc: [0, 0], ve: bau(0, -4, +r, 11, M.trang) + `<ellipse cx="0" cy="-5" rx="${r - 7}" ry="7.500" fill="none" stroke="#8fbcd4" stroke-width="2.400"/>` }]
  const CHIN = '#a34c30' // thịt đã kho, màu cánh gián
  const banLua = [[150, 928, 2.7, 6], [470, 962, 2.6, 14], [742, 936, 2.6, -2]]
  Object.assign(CANH, {
    米: {
      lon: 5.3, dat: 880, vai: { lua: { x: 492 } }, dien: ['1.3 lua nhin ta', '2.3 lua latdat 7 2.4', '2.5 lua mat vui 1', '4.7 lua nhin xuong', '6.2 lua nhin ta', '6.4 lua mat vui 0.9'],
      // Lúa rung bông, hạt gạo trắng rụng xuống thành ụ.
      dung: ({ sau, truoc, el }) => {
        const u0 = el(truoc, 'path', { fill: M.trang }), h = Array.from({ length: 24 }, () => el(truoc, 'path', { d: 'M0-13C8-7 8 7 0 13C-8 7-8-7 0-13Z', fill: M.trang }))
        return (ta, the, { hien }) => {
          const k = muot((ta - 2.9) / 1.9) * hien, w = 40 + 90 * k, c = 62 * k; u0.setAttribute('d', k < 0.01 ? '' : `M${f(738 - w)} 888C${f(738 - w * 0.6)} 886 ${f(738 - w * 0.35)} ${f(888 - c)} 738 ${f(888 - c)}S${f(738 + w * 0.6)} 886 ${f(738 + w)} 888Z`)
          h.forEach((e, i) => { const u = (ta - 2.45 - i * 0.09) / 0.5, x = 690 + ((i * 47) % 100), z = kep(u); e.style.opacity = u > 0 && u < 1 ? 1 : 0; e.setAttribute('transform', `translate(${f(x + (738 - x) * 0.3 * z)} ${f(712 + 150 * z * z)}) rotate(${f(i * 70 + 200 * z)})`) })
        }
      },
    },
    粮: {
      lon: 4.6, dat: 836, vai: { b1: { ai: 'baogao', x: 266, y: 790 }, b2: { ai: 'baogao', x: 768, y: 790, lon: 0.94, mau: '#9c6b3d' }, baomo: { x: 516, y: 890, lon: 0.86 } },
      dien: ['1.3 b1 nhin baomo', '1.5 b2 nhin baomo', '2.1 baomo nhin ta', '2.6 baomo nhay 1 16', '3.3 b1 giatminh', '3.35 b2 giatminh', '3.6 b1 nhin ta', '3.7 b2 nhin ta', '4.4 b1 mat vui 1.2', '4.5 b2 mat vui 1.2', '4.6 baomo mat vui 1.2', '4.7 b1 nhun 1.4', '4.9 b2 nhun 1.4', '6.6 baomo nhin b1'],
      dung: ({ truoc, el }) => { const g = banLua.map(() => el(truoc, 'g')); g.forEach((e) => { e.innerHTML = nhanh(M.nghe, '#7a9f4f') }); return (ta, the, { hien }) => g.forEach((e, i) => { const [x, y, z, a] = banLua[i]; e.setAttribute('transform', `translate(${x} ${y}) rotate(${a}) scale(${f(z * hien * 100) / 100})`) }) },
    },
    // Bốn món rau hiện đủ ngay, rồi lần lượt nhảy như làn sóng.
    菜: {
      lon: 4, dat: 800, vai: { caixanh: { x: 200, y: 756, lon: 0.92 }, raumuong: { x: 826, y: 756, lon: 0.88 }, bapcai: { x: 468, y: 888, lon: 0.96 }, carot: { x: 678, y: 896, lon: 0.96 } },
      dien: ['1.3 bapcai nhin carot', '1.4 carot nhin bapcai', '1.5 caixanh nhin ta', '2.2 bapcai nhin ta', '2.3 carot nhin ta', '2.6 caixanh nhay 1 18', '2.85 bapcai nhay 1 18', '3.1 carot nhay 1 18', '3.35 raumuong nhay 1 18', '4.5 caixanh mat vui 1.1', '4.6 bapcai mat vui 1.1', '4.7 carot mat vui 1.1', '4.8 raumuong mat vui 1.1', '6 caixanh nhin raumuong', '6.2 raumuong nhin caixanh', '7 caixanh nhin ta', '7.1 raumuong nhin ta'],
    },
    食: {
      lon: 3.7, dat: 536, D: 8.6, vai: { ban: { x: 512, y: 950, lon: 1.43 }, batcom: { x: 512 }, batcanh: { x: 512, rieng: 1 }, diarau: { x: 512, rieng: 1, lon: 1.1 }, thit: { x: 512, rieng: 1, mau: CHIN, them: ['dialot 76'] }, trung: { x: 512, rieng: 1, lon: 1.1, them: ['dialot 58'] } },
      dien: ['1 ban nhin len', '1.2 batcom mat vui 0.6', '2.5 batcanh mat vui 0.6', '3.75 diarau mat vui 0.6', '5 thit mat vui 0.6', '6.2 trung mat vui 0.6', '7.4 batcom mat vui 0.7', '7.5 ban nhin ta'],
      // Năm món thay nhau trên bàn: món cũ xẹp xuống, món mới nảy lên, đều một nhịp.
      sua(the, ta) { const L = ['batcom', 'batcanh', 'diarau', 'thit', 'trung', 'batcom'], N = 1.23, t0 = 1.95; let da; L.forEach((k, i) => { const a = i ? t0 + (i - 1) * N : -9, b = i < 5 ? t0 + i * N : 99; if (ta < a || ta >= b) return; const u = ta - a, v = b - ta; the[k].hien = v < 0.12 ? 0.35 + 0.65 * muot(v / 0.12) : i ? 0.35 + 0.65 * nay(u / 0.3) : 1; if (i && u < 0.4) { the[k].dy -= S(kep(u / 0.36) * PI) * 13; the.ban.q += 0.02 * S(kep(u / 0.4) * PI) } da = k }); for (const k in the) if (k !== 'ban') { the[k].dat = 0; if (k !== da) the[k].hien = 0.001 } },
    },
    餐: {
      lon: 2.35, dat: 960, D: 8.4, vai: { ban: { x: 512, y: 980, lon: 2.5 }, batcom: { x: 346, y: 334, lon: 0.96 }, diarau: { x: 672, y: 326 }, thit: { x: 206, y: 508, lon: 0.84, mau: CHIN, them: ['dialot 76'] }, trung: { x: 818, y: 508, lon: 0.92, them: ['dialot 58'] }, batcanh: { x: 512, y: 512, lon: 0.96 } },
      dien: ['1.3 ban nhin len', '1.4 thit nhin batcanh', '1.5 trung nhin batcanh', '2.2 batcanh nhin ta', '2.4 thit nhin ta', '2.5 trung nhin ta', '3 thit nhay 1 20', '3.2 batcom nhay 1 20', '3.4 batcanh nhay 1 20', '3.6 diarau nhay 1 20', '3.8 trung nhay 1 20', '4.4 ban nhin ta', '4.8 thit mat vui 1.3', '4.85 batcom mat vui 1.3', '4.9 batcanh mat vui 1.3', '4.95 diarau mat vui 1.3', '5 trung mat vui 1.3', '5.1 ban mat vui 1.2', '6.8 batcom nhin diarau', '6.9 diarau nhin batcom', '7.6 batcom nhin ta', '7.6 diarau nhin ta'],
      sua(the) { for (const k in the) if (k !== 'ban') the[k].dat = 0 },
      // Mặt bàn nhìn từ trên xuống một chút, để hai hàng món không che nhau.
      dung: ({ sau, el }) => { const p = el(sau, 'path', { d: 'M160 272Q512 262 864 272Q884 274 892 290L952 526H72L132 290Q140 274 160 272Z', fill: '#d9a56e' }); return (ta, the, { hien }) => { p.setAttribute('transform', `translate(0 ${f(526 * (1 - hien))}) scale(1 ${hien.toFixed(3)})`); p.style.display = hien > 0.01 ? '' : 'none' } },
    },
  })
  CHUNG.蔬 = '菜'
}
