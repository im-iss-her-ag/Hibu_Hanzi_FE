/* Nhóm 13. Sách vở, giấy tờ, nghệ thuật: 书 tới 篇.
   Sách mở là một đường viền tính theo góc bìa, xem DO_CANH.quyen. Cảnh kết thúc ở dáng khác lúc đầu thì sua() đổi m.D, để mực chảy về chữ từ đúng dáng cuối. */
{
  const { goc, sao, tho, chuHan } = DO_CANH, { khoa, nhip, doiDang } = DO_CANH.may, E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`
  const CHU_MO = '#6b6258', KE = '#d8cdb6', bung = (x, y, k, ve) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) scale(${k.toFixed(3)}) translate(${f(-x)} ${f(-y)})">${ve}</g>`)
  /** Viền và hình một quyển sách mở dần. o 0 (khép, thấy bìa trước) tới 1 (mở phẳng). W, H: khổ sách. day: bề dày lúc khép. bia: hình trên bìa trước. trangT, trangP: hình trên hai trang, gốc ở mép trong phía dưới. */
  const quyen = (o, { W = 62, H = 98, day = 7, mau, dam, giay = M.trang, bia = '', trangT = '', trangP = '' }) => {
    const g = o * PI, c = C(g), s = S(g), X = -(W / 2) * (1 - muot(o)), d = tron(day, day * 0.42, o), dT = d * kep((o - 0.5) * 2), x1 = X + W * c, up = 11 * s, mo = c < 0
    const D = mo ? goc([[x1 - dT, -H - up, 4], [X, -H + 3 * -c, 3], [X + W + d, -H, 4], [X + W + d, 0, 4], [X, 2 * -c, 3], [x1 - dT, up * 0.5, 4]]) : goc([[X - 1, -H, 4], [X + W + d, -H, 4], [X + W + d, 0, 4], [X - 1, 0, 4]])
    const lop = (a, b) => `M${f(a)} ${-H + 6}V-6M${f(b)} ${-H + 6}V-6`
    let v = mien(goc([[X, -H + 5, 1], [X + W + d - 3, -H + 5, 2], [X + W + d - 3, -5, 2], [X, -4, 1]]), giay) + vach(lop(X + W + d - 6.5, X + W + d - 6.5), KE, 1.6) + (day > 15 ? [0.24, 0.42, 0.6, 0.78].map((k) => vach(lop(X + W + d * k, X + W + d * k), KE, 1.6)).join('') : '')
    if (o > 0.02) v += `<g transform="translate(${f(X)} 0)">${trangP}</g>`
    if (mo) { const k = -c, sk = (up / W) * 57.3; v += `<g transform="translate(${f(X)} 0) skewY(${f(Math.atan(up / W / k || 0) * 57.3 * 0.75)}) scale(${k.toFixed(3)} 1)">${mien(goc([[-W - dT / k + 3, -H + 5, 2], [0, -H + 5, 1], [0, -4, 1], [-W - dT / k + 3, -5, 2]]), giay)}${vach(lop(-W - dT + 6.5, -W - dT + 6.5), KE, 1.6)}${trangT}</g>` + vach(`M${f(X)} ${-H + 7}V-4`, KE, 2.6) }
    else if (o > 0 || bia) v += `<g transform="translate(${f(X)} 0) skewY(${f(-Math.atan((up / W) / Math.max(0.12, c)) * 57.3 * 0.75)}) scale(${c.toFixed(3)} 1)">${mien(goc([[0, -H, 3], [W, -H, 4], [W, 0, 4], [0, 0, 3]]), mau)}${mien(goc([[0, -H, 3], [8, -H, 0], [8, 0, 0], [0, 0, 3]]), dam)}${bia}</g>`
    return { D, v, X }
  }
  DO_CANH.quyen = quyen
  /** Cho vật mang dáng D ở mọi giây: viền chảy lẫn viền đang diễn. Gọi trong sua() và dung(). */
  const theoDang = (v, D) => { v.m.D = D }
  /** Chữ trên trang: hàng nối hàng, chữ thứ i hiện lúc tu + i * nhip. s = -1 là trang trái. */
  const hangChu = (ds, t, { x0 = 10, y0 = -58, dx = 17, dy = 18, lon = 14.5, cot = 3, tu = 2, nhip: n = 0.13, mau = M.muc } = {}) => [...ds].map((c, i) => { const x = x0 + (i % cot) * dx, y = y0 + Math.floor(i / cot) * dy; return bung(x, y, nay((t - tu - i * n) / 0.24), chuHan(c, { x, y, lon, mau })) }).join('')

  /* ---------- Góc mở của từng quyển theo giờ ---------- */
  const moThu = (t) => khoa(t, [[1.25, 0], [1.45, 0.05], [2.05, 1]]), moDien = (t) => khoa(t, [[2.3, 0], [2.62, 1]])
  const SACH = { W: 62, H: 98, mau: M.son, dam: '#a32c22' }, dangSach = (t) => quyen(moThu(t), { ...SACH, bia: mien(goc([[17, -58, 3], [53, -58, 3], [53, -34, 3], [17, -34, 3]]), M.kem) + vach('M24-50H46M28-42H42', '#a32c22', 3) + vach('M8-12H62', '#e8a096', 2.6), trangP: hangChu('天上明月水中火车国', t, { tu: 2.95, x0: 13 }) + '', trangT: hangChu('日大人小好你爱花书', t, { tu: 2, x0: -48 }) })
  const TU = { W: 58, H: 92, day: 42, mau: M.ngoc, dam: '#2b655e', giay: M.kem }
  const nganTu = (x, u) => [['A', -76, M.son], ['H', -56, M.cham], ['N', -36, M.nghe], ['Z', -16, M.tia]].map(([c, y, m]) => mien(`M${f(x)} ${y - 8}H${f(x - 5)}C${f(x - 17)} ${y - 8} ${f(x - 17)} ${y + 8} ${f(x - 5)} ${y + 8}H${f(x)}Z`, m) + `<text x="${f(x - 6.5)}" y="${y + 4.2}" text-anchor="middle" font-size="11.500" fill="${M.trang}">${c}</text>`).join('')
  const dangTu = (t) => { const o = moDien(t), q = quyen(o, { ...TU, bia: mien(goc([[15, -34, 3], [51, -34, 3], [51, -13, 3], [15, -13, 3]]), M.nghe) + `<text x="25" y="-17.500" text-anchor="middle" font-size="17" fill="${M.trang}">A</text>` + chuHan('字', { x: 41, y: -23.500, lon: 17, mau: M.trang }), trangP: vach('M9-52H34M9-42H44M9-32H40M9-22H44M9-12H28', '#b9ad95', 2.6), trangT: vach('M-58-52H-20M-58-42H-9M-58-32H-14M-58-22H-9M-58-12H-30', '#b9ad95', 2.6) }), d = tron(42, 17.6, o); return { ...q, v: q.v + nganTu(q.X + 58 + d, o) } }

  Object.assign(NHAN_VAT, {
    quyensach: vat('Quyển sách', 70, 98, quyen(0, SACH).D, { x: 13.5, y: -76, to: 1.4 }, () => [{ lop: 'than', thu: 0, goc: [0, -50], ve: '', song: (g, t) => { g.innerHTML = dangSach(t).v } }], { mau: { mau: M.son } }),
    tudien: vat('Từ điển', 102, 92, quyen(0, TU).D, { x: 13, y: -62, to: 1.4 }, () => [{ lop: 'than', thu: 0, goc: [0, -50], ve: '', song: (g, t) => { g.innerHTML = dangTu(t).v } }], { mau: { mau: M.ngoc } }),
    /* ---------- Sổ gáy lò xo, bìa vải, lật lên phía trên ---------- */
    soloxo: vat('Quyển sổ', 96, 112, goc([[-46, -108, 6], [46, -108.5, 6], [47, 0, 7], [-46, 0, 7]]), { x: 14, y: -74, to: 1.45 }, () => [
      { lop: 'than', thu: 0, goc: [0, -108], ve: '', song: (g, t) => {
        const k = khoa(t, [[1.35, 1], [1.55, 0.96], [2.15, -0.16]]), viet = (i) => kep((t - 2.4 - i * 0.42) / 0.42), dong = [[-34, 30], [-34, 34], [-34, 12]]
        g.innerHTML = mien(goc([[-42, -104, 2], [42, -104, 2], [42, -4, 4], [-42, -4, 4]]), M.trang) + vach('M-36-44H36M-36-30H36M-36-16H36', '#cfdbe2', 2) + dong.map(([a, b], i) => { const u = viet(i), n = Math.round(40 * u), y = -45 + i * 14; if (n < 1) return ''; let d = `M${a} ${y}`; for (let j = 1; j <= n; j++) { const x = a + ((b - a) * j) / 40; d += `L${f(x)} ${f(y - Math.abs(S(j * 0.72 + i)) * 6.5 * (S(j * 0.31 + i * 2) > -0.75 ? 1 : 0.1))}` } return vach(d, M.cham, 2.6) }).join('')
          + (k > 0.01 ? `<g transform="translate(0 -108) scale(1 ${k.toFixed(3)}) translate(0 108)">${mien(goc([[-46, -108, 6], [46, -108.5, 6], [47, 0, 7], [-46, 0, 7]]), M.cham)}${mien(goc([[-26, -40, 3], [26, -41, 3], [26, -18, 3], [-26, -18, 3]]), M.kem)}${vach('M-17-32H17M-10-25H10', M.chamDam, 2.6)}</g>` : mien(goc([[-46, -108, 3], [46, -108, 3], [47, -108 + 108 * k, 6], [-47, -108 + 108 * k, 6]]), M.chamDam))
          + Array.from({ length: 8 }, (_, i) => { const x = -36.5 + i * 10.4; return cham(x, -101, 2.3, M.chamDam) + vach(`M${f(x)}-101C${f(x - 6)}-108 ${f(x - 4)}-118 ${f(x + 1)}-117C${f(x + 5)}-116 ${f(x + 4)}-108 ${f(x)}-101`, '#a7b0b2', 2.6) }).join('')
      } }], { mau: { mau: M.cham } }),
    dautrang: vat('Dải đánh dấu trang', 30, 74, goc([[-14, -74, 2], [14, -74, 2], [14.5, 0, 2], [0, -11, 2], [-14, 0, 2]]), { x: 6.4, y: -21, to: 1.05 }, () => [{ lop: 'ao', thu: 0, goc: [0, -40], ve: vach('M-10.500-80V4M10.500-80V4', '#e8796a', 2) }], { mau: { mau: M.son } }),
    /* ---------- Tờ giấy trắng gấp góc ---------- */
    togiay: vat('Tờ giấy', 88, 114, goc([[-43, -114, 3], [24, -114, 2], [43, -95, 2], [43, 0, 3], [-43, 0, 3]]), { x: 14, y: -62, to: 1.5 }, () => [{ lop: 'than', thu: 0, goc: [30, -104], ve: '', song: (g, t) => { const q = giay2(t); g.innerHTML = mien(`M${q.p(24, -114)}L${q.p(25, -97)}L${q.p(43, -95)}Z`, '#d9ceb6', 'stroke="#d9ceb6" stroke-width="2" stroke-linejoin="round"') } }], { mau: { mau: M.trang }, mauMat: M.muc }),
    /* ---------- Khúc gỗ nằm, mặt cắt có vân ---------- */
    khucgo: vat('Khúc gỗ', 146, 78, outline([[-52, -76, 0.6], [-10, -73], [22, -74, 0.4], [30, -92, 0.5], [42, -88, 0.5], [42, -74, 0.4], [60, -72, 0.6], [71, -56], [73, -36], [69, -14], [58, -1, 0.6], [0, 0], [-52, -1, 0.6], [-68, -14], [-74, -38], [-68, -63]]), { giua: 16, x: 14, y: -38, to: 1.5 }, () => [
      { lop: 'than', thu: 1, goc: [-50, -38], ve: E(-51, -38.5, 22, 37, '#d3a468') + `<ellipse cx="-51" cy="-38.500" rx="14.500" ry="25" fill="none" stroke="${M.de}" stroke-width="3"/><ellipse cx="-51" cy="-38" rx="7" ry="13" fill="none" stroke="${M.de}" stroke-width="3"/>` + cham(-51, -38, 2.4, M.de) },
      { lop: 'than', thu: 0, goc: [10, -30], ve: vach('M-22-62H8M40-60H56M-20-12H22M36-16H58M-14-24H-4', '#5c301a', 3.4) + E(36, -89, 6.5, 3.4, '#d3a468') }], { mau: { mau: M.nau } }),
    /* ---------- Bút máy, đầu ngòi ở 0,0 ---------- */
    butmay: vat('Cây bút', 32, 152, outline([[0, 0, 0.3], [7, -16, 0.8], [9, -30, 0.5], [13, -34, 0.6], [15, -62], [15.5, -110], [13, -146, 0.7], [6, -152, 0.7], [-6, -152, 0.7], [-13, -146, 0.7], [-15.5, -110], [-15, -62], [-13, -34, 0.6], [-9, -30, 0.5], [-7, -16, 0.8]]), { x: 7, y: -72, to: 1.3 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -16], ve: mien('M-20-31H20V5H-20Z', M.nghe) + vach('M0-17V0', '#8a5a14', 1.8) + cham(0, -18.5, 2.3, '#8a5a14') + mien('M-20-38H20V-31H-20Z', M.chamDam) },
      { lop: 'ao', thu: 1, goc: [0, -100], ve: mien('M-20-103H20V-97H-20Z', M.nghe) + mien('M-20-160H20V-103H-20Z', M.chamDam) }, { lop: 'than', thu: 2, goc: [8, -140], vien: 0, ve: vach('M8.500-142V-108', M.nghe, 4.4) }], { mau: { mau: M.cham } }),
  })
  /** Tờ giấy uốn theo gió: ngang lượn, dọc võng. Trả về viền và hàm p dời điểm. */
  function giay2(t) { const g = CANH.纸.gio(t), q = (x, y) => [x + S(y * 0.035 + t * 3.1) * 5 * g, y + S(x * 0.045 + t * 2.6) * 6 * g - 3 * g], p = (x, y) => q(x, y).map(f).join(' '), canh = [[-43, -114], [-10, -114], [24, -114], [43, -95], [43, -62], [43, -30], [43, 0], [14, 0], [-14, 0], [-43, 0], [-43, -38], [-43, -76]]; return { p, D: goc(canh.map(([x, y], i) => [...q(x, y), [0, 2, 3, 6, 9].includes(i) ? 3 : 30])) } }

  /* ---------- 页: một trang tự dựng dậy rồi lật sang bên kia ---------- */
  const TR = { W: 66, H: 104 }
  const laTrang = (g) => {
    const a = (g * PI) / 180, c = C(a), s = S(a), { W, H } = TR, up = 24 * s, cong = 15 * s * (g < 90 ? 1 : -0.6) * (g > 100 ? kep((150 - g) / 50) : 1), X = W * c + cong * 0.4, to = 7 * s, mx = (W * c) / 2 + cong, q = (u, y0) => { const x = 2 * u * (1 - u) * mx + u * u * X, y = y0 === 0 ? -up * u ** 1.4 + to * u * 0.5 : -H - up * u ** 1.4 - to * u; return [x, y] }
    return { c, s, X, mx, up, D: `M0 0Q${f(mx)} ${f(-up * 0.35)} ${f(X)} ${f(-up + to * 0.5)}L${f(X)} ${f(-H - up - to)}Q${f(mx)} ${f(-H - up * 0.35)} 0 ${-H}Z` }
  }
  const chuTrang = (so, s) => { const x = s > 0 ? 10 : -56; return vach([[-88, 46], [-24, 46], [-15, 30]].map(([y, w]) => `M${x} ${y}H${x + w}`).join(''), '#b9ad95', 3) + `<text x="${s > 0 ? 55 : -55}" y="-5" text-anchor="middle" font-size="10" fill="${CHU_MO}">${so}</text>` }
  const gocLat = (t) => khoa(t, [[1.15, 0], [1.4, 13], [1.6, 4], [2.2, 50], [4.9, 50], [5.7, 180]]) + (t > 2.2 && t < 4.9 ? 4 * S((t - 2.2) * 5) * nhip(t, 2.2, 4.9) : 0)
  NHAN_VAT.trangsach = vat('Trang sách', 132, 104, laTrang(0).D, { x: 13, y: -58, to: 1.45 }, () => [
    { lop: 'than', thu: 0, goc: [30, -50], ve: '', song: (g, t) => { const q = laTrang(gocLat(t)), k = q.X / TR.W; g.innerHTML = vach(q.D, KE, 1.8) + `<g transform="matrix(${(Math.abs(k) < 0.06 ? 0.06 : Math.abs(k)).toFixed(3)} ${f((-q.up / TR.W) * Math.sign(k || 1) * 100) / 100} 0 1 0 0)">${k >= 0 ? chuTrang(11, 1) : chuTrang(12, -1)}</g>` } },
    { lop: 'than', thu: 0, goc: [30, -50], ve: '', song: (g, t) => { g.innerHTML = mien(laTrang(gocLat(t)).D, M.son) }, sang: (t) => nhapDo(2.45, 5.05)(t) * 0.92 },
  ], { mau: { mau: M.trang }, mauMat: M.muc })

  /* ---------- 笔: hình vẽ một nét ---------- */
  const NET = [[262, 744], [276, 690], [258, 640], [206, 604], [232, 560], [296, 470], [330, 424], [366, 470], [432, 560], [456, 606], [404, 640], [388, 690], [402, 750], [424, 812], [396, 836], [374, 790], [354, 846], [330, 850], [322, 796], [300, 850], [274, 846], [276, 790], [246, 826], [226, 806], [254, 764], [262, 744]]
  const DUONG = (() => { const R = []; NET.forEach((b, i) => { if (i === NET.length - 1) return; const a = NET[i - 1] ?? b, c = NET[i + 1], d = NET[i + 2] ?? c; for (let k = 0; k < 10; k++) { const u = k / 10, h = (p, q, r, s) => 0.5 * (2 * q + (r - p) * u + (2 * p - 5 * q + 4 * r - s) * u * u + (3 * q - p - 3 * r + s) * u ** 3); R.push([h(a[0], b[0], c[0], d[0]), h(a[1], b[1], c[1], d[1])]) } }); R.push(NET.at(-1)); return R })()
  const DAI = DUONG.reduce((L, p, i) => { L.push(i ? L[i - 1] + Math.hypot(p[0] - DUONG[i - 1][0], p[1] - DUONG[i - 1][1]) : 0); return L }, [])
  const diem = (u) => { const m = u * DAI.at(-1); let i = 1; while (i < DAI.length - 1 && DAI[i] < m) i++; const k = kep((m - DAI[i - 1]) / (DAI[i] - DAI[i - 1])); return [i, tron(DUONG[i - 1][0], DUONG[i][0], k), tron(DUONG[i - 1][1], DUONG[i][1], k)] }

  Object.assign(CANH, {
    书: { lon: 5.9, dat: 812, vai: { sach: { ai: 'quyensach', x: 512 } },
      dien: ['1 sach nhin ta', '1.5 sach mat ngu 0.45', '2 sach nhin trai', '2.95 sach nhin phai', '4.2 sach nhin ta', '4.3 sach mat vui 1.3', '6 sach nhin trai', '6.5 sach nhin phai', '7.1 sach nhin ta'],
      sua: (the, ta, vai) => { const p = the.sach, r = ta - 2.05; theoDang(vai.sach, dangSach(ta).D); p.nhinRot *= 0.3; if (r > 0) p.q += 0.09 * Math.exp(-r * 5) * S(r * 16); p.q += 0.05 * nhip(ta, 1.2, 1.6) },
      dung: ({ vai }) => { const m = vai.sach.m; return (ta) => { doiDang(m, dangSach(ta).D); const o = moThu(ta); m.g.style.setProperty('--mat', o > 0.5 ? M.muc : M.trang); m.matG.style.opacity = o > 0.25 && o < 0.62 ? 0 : 1 } } },
    典: { lon: 5.2, dat: 906, vai: { tu: { ai: 'tudien', x: 494 } }, D: 8.4,
      dien: ['1 tu nhin ta', '1.35 tu nhin len', '2.05 tu mat ngu 0.5', '2.65 tu mat tron 0.6', '3.2 tu nhin len', '4.4 tu nhin ta', '4.5 tu mat vui 1.3', '6.2 tu nhin len', '7.4 tu nhin ta'],
      BAT: [['A', 190, 300, -10, M.son, 2.62], ['字', 404, 190, 6, M.muc, 2.72], ['ă', 634, 206, -6, M.cham, 2.82], ['文', 838, 318, 10, '#8a4a7c', 2.92]],
      sua: (the, ta, vai) => { const p = the.tu, r = ta - 2.62; theoDang(vai.tu, dangTu(ta).D); p.nhinRot = 0; const phong = nhip(ta, 1.5, 2.45); p.q -= 0.07 * phong; if (ta > 1.8 && ta < 2.4) p.rot += S(ta * 45) * 1.6 * phong; if (r > 0) p.q += 0.16 * Math.exp(-r * 5) * S(r * 15) },
      dung(x) {
        const m = x.vai.tu.m, g = el(x.truoc, 'g')
        return (ta) => {
          doiDang(m, dangTu(ta).D); const o = moDien(ta); m.g.style.setProperty('--mat', o > 0.5 ? M.muc : M.trang); m.matG.style.opacity = o > 0.25 && o < 0.62 ? 0 : 1
          g.innerHTML = this.BAT.map(([c, X, Y, g0, mau, t0], i) => { const u = kep((ta - t0) / 0.6), v = kep((ta - 7.05 - i * 0.07) / 0.42); if (u <= 0 || v >= 1) return ''; const e = nay(u) * (1 - v * v), k = muot(u) * (1 - v), x1 = tron(506, X, e), y1 = tron(470, Y, e) + S(ta * 2.6 + i * 1.4) * 10 * muot(u), b = nhip(ta, 4.5 + i * 0.16, 4.95 + i * 0.16) * 26; const ve = c === 'A' || c === 'ă' ? `<text x="0" y="66" text-anchor="middle" font-size="186" fill="${mau}">${c}</text>` : chuHan(c, { lon: 190, mau }); return `<g transform="translate(${f(x1)} ${f(y1 - b)}) rotate(${f(g0 * e + 220 * (1 - muot(u)) * (i % 2 ? 1 : -1))}) scale(${Math.max(0.01, k).toFixed(3)})">${ve}</g>` }).join('')
        }
      } },
    册: { lon: 4.9, dat: 722, vai: { dau: { ai: 'dautrang', x: 600, y: 716, lon: 1.05 }, so: { ai: 'soloxo', x: 512, y: 704 } }, net: { so: [0, 1, 2, 3], dau: [4] },
      dien: ['1 so nhin ta', '1.4 so nhin len', '2.3 so nhin xuong', '3.75 so nhin ta', '3.7 dau nhin len', '4.3 so nhin xuong', '4.6 dau mat vui 1.2', '4.7 so mat vui 1.2', '6 dau nhin ta', '6.2 so nhin ta'],
      // Dải đánh dấu trang tuột ra khỏi sổ, đung đưa, rồi ngước lên nhìn quyển sổ.
      sua: (the, ta) => { const d = the.dau, s = the.so, r = ta - 3.5; d.dat = 0; s.dat = 0; s.nhinRot *= 0.3; d.nhinRot = 0; d.dy += tron(4, 40, nay((ta - 3.1) / 0.45)); d.rot += r > 0 ? 11 * Math.exp(-r * 0.9) * S(r * 6) + 2 * S(ta * 2) : 0; s.q += 0.04 * nhip(ta, 1.3, 1.6); s.rot += 1.6 * S(ta * 1.4) },
      dung: ({ sau, vai }) => { const b = el(sau, 'ellipse', { class: 'dat', cx: 512, cy: 936, rx: 210, ry: 18 }), m = vai.so.m; return (ta, the, { hien }) => { b.style.opacity = kep(hien); m.g.style.setProperty('--mat', ta > 1.75 ? M.muc : M.trang) } } },
    页: { lon: 5.6, dat: 806, D: 8.4, vai: { trang: { ai: 'trangsach', x: 512 } },
      dien: ['1 trang nhin ta', '2.3 trang nhin len', '2.9 trang nhin ta', '3.6 trang mat vui 1', '5 trang nhin trai', '5.75 trang nhin ta', '6 trang mat vui 1.2', '7.4 trang nhin ta'],
      sua: (the, ta, vai) => { const p = the.trang; p.nhinRot = 0; p.dat = 0; theoDang(vai.trang, laTrang(gocLat(ta)).D) },
      dung: ({ sau, vai }) => {
        const g = el(sau, 'g'), { W, H } = TR, m = vai.trang.m
        g.innerHTML = '<ellipse class="dat" cx="0" cy="4" rx="78" ry="7"/>' + mien(goc([[-W - 7, -H - 6, 5], [W + 7, -H - 6, 5], [W + 7, 6, 5], [-W - 7, 6, 5]]), M.cham) + [-1, 1].map((s) => mien(goc([[0, -H, 1], [s * (W + 3), -H, 2], [s * (W + 3), 3, 2], [0, 1, 1]]), '#efe6d3') + mien(goc([[0, -H, 1], [s * W, -H, 2], [s * W, 0, 2], [0, 0, 1]]), M.trang) + chuTrang(s > 0 ? 13 : 10, s) + vach(`M${s * 10}-74H${s * 56}M${s * 10}-60H${s * 56}M${s * 10}-46H${s * 56}`, '#b9ad95', 3)).join('') + vach(`M0-${H}V0`, KE, 3)
        return (ta, the, { hien }) => { const q = laTrang(gocLat(ta)), k = tron(1, 0.62, q.s) * 1; g.style.display = hien > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(512 806) scale(${f(560 * (0.8 + 0.2 * hien)) / 100} ${f(560 * hien) / 100})`); doiDang(m, q.D); m.gMat.setAttribute('transform', `translate(${f(q.X * 0.5 + q.mx * 0.12 * q.s)} ${f(-q.up * 0.5)}) scale(${(Math.abs(q.c) < 0.12 ? 0.12 : Math.max(Math.abs(q.c), 0.12) ** 0.85).toFixed(3)} 1)`); void k }
      } },
    纸: { lon: 5, dat: 806, D: 8.6, vai: { go: { ai: 'khucgo', x: 512, y: 770, hoa: { ai: 'togiay', t: 2, giay: 0.9 } } }, gio: (t) => 0.25 + 0.75 * muot((t - 2.9) / 0.6) * (1 - muot((t - 7.2) / 0.6)),
      dien: ['1 go nhin ta', '1.5 go nhun', '1.6 go mat ngu 0.5', '3 go nhin ta', '3.3 go mat vui 1.2', '4.6 go nhin trai', '5.5 go nhin phai', '6.5 go nhin ta', '7 go mat vui 0.9'],
      // Bay như chiếc lá: chao qua chao lại, mỗi lần đổi chiều thì ngả theo.
      sua: (the, ta, vai) => { const p = the.go, k = muot((ta - 3) / 0.8) * (1 - muot((ta - 6.9) / 0.8)), w = (ta - 3) * 1.75; if (ta < 2) p.rot += S(ta * 40) * 1.8 * nhip(ta, 1.55, 2.1); if (ta > 2.4) { p.nhinRot = 0; p.dx += 21 * S(w) * k; p.rot += 15 * S(w + 0.5) * k; p.dy += (-15 + 12 * C(w * 2)) * k; p.dat = 1 - 0.75 * k; vai.go.hoa.m.D = giay2(ta).D } },
      dung: ({ sau, vai }) => { const g = el(sau, 'g'), m = vai.go.hoa.m; return (ta) => { if (ta >= 2.9) doiDang(m, giay2(ta).D); const u = (ta - 2.05) / 1; g.innerHTML = u > 0 && u < 1 ? Array.from({ length: 10 }, (_, i) => { const a = (i / 10) * 2 * PI + 0.3, r = 150 + 250 * muot(u) * (0.8 + 0.2 * S(i * 5)); return `<g transform="translate(${f(512 + C(a) * r)} ${f(560 + S(a) * r * 0.85 + 120 * u * u)}) rotate(${f(i * 47 + u * 260)}) scale(${f((1 - u) * 100) / 100})">${mien('M-22-6Q0-20 22-6Q4-4-2 10Q-14 6-22-6Z', i % 2 ? M.de : '#d3a468')}</g>` }).join('') : '' } } },
    笔: { lon: 3.9, dat: 852, D: 9.2, vai: { but: { ai: 'butmay', x: 512, y: 846 } },
      dien: ['1 but nhin trai', '1.5 but nhin xuong', '5.9 but nhin trai', '6.7 but mat vui 1.3', '7 but nhun', '8.3 but nhin ta'],
      u: (t) => { const k = kep((t - 1.75) / 2.7); return 0.5 * k + 0.5 * muot(k) },
      sua(the, ta, vai) {
        const p = the.but, m = vai.but.m, s = m.s; p.nhinRot = 0; let X = 512, Y = 846, G = 0
        const vao = muot((ta - 1.3) / 0.45), ra = muot((ta - 5.35) / 0.5), [, a, b] = diem(this.u(ta)); X = a; Y = b
        // Chấm hai mắt: nhấc bút, chấm trái, chấm phải.
        for (const [t0, x, y] of [[4.5, 305, 668], [4.9, 357, 668]]) { const z = muot((ta - t0) / 0.24), cu = [X, Y]; X = tron(X, x, z); Y = tron(Y, y, z) - 46 * nhip(ta, t0, t0 + 0.26) }
        X = tron(512, X, vao); Y = tron(846, Y, vao) - 60 * nhip(ta, 1.3, 1.75); X = tron(X, 712, ra); Y = tron(Y, 846, ra) - 120 * nhip(ta, 5.35, 5.85); G = 50 * vao * (1 - ra) + 2.5 * S(ta * 9) * vao * (1 - ra) - 9 * muot((ta - 6) / 0.3) * (1 - muot((ta - 8.1) / 0.4))
        p.dx = (X - 512) / s; p.dy = (Y - 846) / s; p.rot = G; p.dat = 1 - vao * (1 - ra); const r = ta - 5.85; if (r > 0) p.q += 0.1 * Math.exp(-r * 6) * S(r * 17)
      },
      dung(x) {
        const g = el(x.sau, 'g')
        return (ta, the, { hien }) => {
          const u = this.u(ta), [i, a, b] = diem(u), mat = (x0, t0) => { const k = nay((ta - t0 - 0.24) / 0.15), n = nhip(ta, 6.6, 6.78) + nhip(ta, 7.5, 7.68); return k > 0 ? E(x0, 668, 11 * k, 11 * k * (1 - 0.9 * n), M.muc) : '' }, q = 1 + 0.05 * S((ta - 6.4) * 16) * nhip(ta, 6.4, 7.1) * 1.4
          g.style.opacity = f(kep(hien) * 100) / 100; g.innerHTML = ta < 1.75 ? '' : `<g transform="translate(330 850) scale(${(2 - q).toFixed(3)} ${q.toFixed(3)}) translate(-330 -850)">${vach('M' + DUONG.slice(0, i).map((p) => p.map(f).join(' ')).join('L') + `L${f(a)} ${f(b)}`, M.muc, 13)}${mat(305, 4.5)}${mat(357, 4.9)}</g>`
        }
      } },
  })

  /* ---------- Chữ sống: chữ Hán nét đậm như mực tàu, mắt nằm ngay trên nét. Giọt mực tròn vỡ ra thành chữ. ----------
     mat: [[x, y], [x, y]] tính từ tâm chữ. Chữ cao 116, chân ở y = 0. */
  const chuDam = (c, { mau = 'var(--muc)', lon = 116, y = -56, dam = 56 } = {}) => `<g stroke="${mau}" stroke-width="${dam}" stroke-linejoin="round">${chuHan(c, { y, lon, mau })}</g>`
  const giotMuc = outline([[0, -104], [36, -92], [50, -56], [38, -18], [0, -6], [-38, -19], [-50, -57], [-35, -93]])
  const chuSong = (c, mat, mau) => vat('Chữ ' + c, 112, 112, giotMuc, { giua: (mat[0][0] + mat[1][0]) / 2, x: (mat[1][0] - mat[0][0]) / 2, y: -56 + (mat[0][1] + mat[1][1]) / 2, to: 1.78 }, () => [{ lop: 'than', thu: 0, goc: [0, -56], vien: 1, ve: chuDam(c, mau ? { mau } : {}) }], { nghiengMat: (mat[1][1] - mat[0][1]) / 2, ...(mau ? { mau: { mau } } : {}) })
  /** Cho giọt mực tan vào chữ và đặt hai mắt đúng nét. Gọi mỗi khung hình trong dung(). D là độ dài cảnh. */
  const chuTan = (m, ta, D, tu = 0) => { const k = kep(Math.min((ta - tu - 0.2) / 0.3, (D - 0.1 - ta) / 0.3)); m.than.style.transform = `translate(0px,-56px) scale(${(1 - 0.985 * muot(k)).toFixed(3)}) translate(0px,56px)`; m.matG.style.opacity = f(kep(k * 2 - 1) * 10) / 10; if (!m.datMat) { m.datMat = 1; const n = m.d.nghiengMat; m.mat.forEach((e, i) => e.parentNode.setAttribute('transform', `translate(${f(m.m.giua + (i ? 1 : -1) * m.m.x)} ${f(m.m.y + (i ? n : -n))}) scale(${m.m.to})`)) } }
  Object.assign(DO_CANH, { chuDam, chuSong, chuTan })
  Object.assign(NHAN_VAT, { chunei: chuSong('你', [[14, -20], [33, -24.5]]), chuhao: chuSong('好', [[14, -1.5], [34, -4.5]]), chuma: chuSong('吗', [[-2, 20.5], [17, 16.500]]) })
  const DN = 0.52 // một phách
  Object.assign(CANH, {
    字: { lon: 2.66, dat: 700, D: 8.6, vai: { nei: { ai: 'chunei', x: 200 }, hao: { ai: 'chuhao', x: 512 }, ma: { ai: 'chuma', x: 824 } }, net: { nei: [0, 1], hao: [2, 3], ma: [4, 5] },
      dien: ['1 nei nhin ta', '1.5 hao nhin nei', '1.6 ma nhin nei', '2.4 nei mat vui 3.4', '2.6 hao mat vui 3.2', '2.8 ma mat vui 3', '6.4 nei nhin ta', '6.4 hao nhin ta', '6.4 ma nhin ta', '6.9 nei mat vui 0.9', '6.9 hao mat vui 0.9', '6.9 ma mat vui 0.9'],
      sua(the, ta) {
        for (const k in the) { the[k].gx *= 0.35; the[k].gy *= 0.35; the[k].nhinRot = 0 }
        const { nei, hao, ma } = the, vo = kep((ta - 2.1) / 0.3) * kep((6 - ta) / 0.3), b = (ta - 2.1) / DN, nay1 = Math.abs(S(b * PI)), nhay = (p, h) => { p.dy -= h; p.dat *= 1 - h / 90 }
        // Lượn sóng mở màn: từng chữ nhún một cái, từ trái sang phải.
        ;[nei, hao, ma].forEach((p, i) => { const z = nhip(ta, 1.2 + i * 0.2, 1.7 + i * 0.2); nhay(p, 26 * z) })
        if (vo > 0) {
          nhay(nei, 30 * nay1 * vo); nei.rot += 12 * S(b * PI) * vo // 你: nhảy lò cò, ngả trái ngả phải
          const q = (b / 2) % 1, v = muot((q - 0.15) / 0.6); nhay(hao, 52 * S(kep((q - 0.12) / 0.66) * PI) * vo); hao.xoay = 360 * v * (vo > 0.99 || q < 0.8 ? 1 : 0); hao.q += 0.12 * vo * (S(kep(q / 0.12) * PI) + S(kep((q - 0.78) / 0.2) * PI)) // 好: nhào lộn
          ma.q += 0.2 * S(b * 2 * PI) * vo; ma.dx += 4 * S(b * PI) * vo; ma.rot += 7 * S(b * PI + 0.8) * vo // 吗: lắc hông, nhún co giãn
        }
        // Kết màn cùng chụm vào nhảy một cái
        const c = nhip(ta, 6.35, 6.85); for (const k in the) nhay(the[k], 34 * c); const r = ta - 6.85; if (r > 0) for (const k in the) the[k].q += 0.1 * Math.exp(-r * 6) * S(r * 17)
      },
      dung: ({ vai }) => (ta) => { for (const k in vai) chuTan(vai[k].m, ta, 8.6) } },
  })

  /* ---------- 诗: lá trúc rơi, tới cột thì hoá thành chữ thơ ---------- */
  const TRUC = '#6a9649', TRUC_DAM = '#4d7a3a', laTruc = (x, y, dai, g, m) => mien(`M0 0C${dai * 0.2}-9 ${dai * 0.68}-9 ${dai} 0C${dai * 0.7} 8 ${dai * 0.25} 8 0 0Z`, m, `transform="translate(${f(x)} ${f(y)}) rotate(${f(g)})"`)
  /** Cây trúc cong: gốc (x, 1010), ngọn nghiêng sang trái. lac: độ đưa ngọn. */
  const cayTruc = (x, cong, r, m, md, lac) => { const p = (u) => [x - (cong + lac) * u ** 2.2, 1010 - 960 * u], N = [0, 0.17, 0.34, 0.5, 0.65, 0.79, 0.91, 1]; let d = ''; for (let i = 0; i < N.length - 1; i++) { const a = p(N[i]), b = p(N[i + 1]), c = p((N[i] + N[i + 1]) / 2); d += vach(`M${f(a[0])} ${f(a[1] - 7)}Q${f(c[0])} ${f(c[1])} ${f(b[0])} ${f(b[1] + 7)}`, m, r * (1 - 0.35 * N[i])) + (i ? vach(`M${f(a[0] - r * 0.55)} ${f(a[1])}H${f(a[0] + r * 0.55)}`, md, 7) : '') } return d + N.slice(3).map((n, i) => { const [a, b] = p(n), k = lac * 0.12; return [[-1, 156], [1, 118], [0, 196]].map(([z, g], j) => laTruc(a, b, 104 + 14 * j, g + k * 2 + i * 7 * z + (i % 2 ? 0 : -74), (i + j) % 2 ? m : md)).join('') }).join('') }
  const THO = [...'床前明月光'], tho0 = (i) => 1.75 + i * 0.82
  /* ---------- 篇: tờ bài văn dài ra theo từng dòng ---------- */
  const DONG = [[-24, 38, -74], [-38, 38, -62], [-38, 14, -50], [-24, 38, -34], [-38, 38, -22], [-38, 8, -10]].map(([a, b, y], i) => ({ a, b, y, t: 2.75 + i * 0.6 })), VIET = 0.46, CAO_DONG = [68, 80, 92, 108, 120, 130, 134]
  const caoBai = (t) => khoa(t, [[1.6, 56], [2.6, 68], ...DONG.flatMap(({ t: u }, i) => [[u, CAO_DONG[i]], [u + 0.34, CAO_DONG[i + 1]]])]), dangBai = (t) => { const h = caoBai(t), l = (k) => S(t * 2 + k) * 0.8; return goc([[-50, -134, 4], [50, -134.5, 4], [50 + l(0), -134 + h, 3], [0, -133 + h + l(1), 20], [-50 + l(2), -134 + h, 3]]) }
  NHAN_VAT.baivan = vat('Bài văn', 104, 134, dangBai(0), { x: 12.5, y: -119, to: 1.3 }, () => [
    { lop: 'than', thu: 0, goc: [0, -96], ve: '', song: (g, t) => {
      g.innerHTML = ['小', '猫'].map((c, i) => bung(-9 + i * 18, -96, nay((t - 1.75 - i * 0.42) / 0.3), chuHan(c, { x: -9 + i * 18, y: -96, lon: 17, mau: M.muc }))).join('')
        + vach(DONG.map(({ a, b, y, t: u }) => { const k = kep((t - u) / VIET); return k > 0.02 ? `M${a} ${y}H${f(tron(a, b, k))}` : '' }).join('') || 'M0 0', CHU_MO, 3.6) + bung(14, -10, nay((t - 6.55) / 0.2), cham(14, -10, 3, CHU_MO))
    } },
    { lop: 'truoc', thu: 1, goc: [40, -118], ve: `<g transform="translate(37 -95) rotate(12)"><ellipse rx="14.500" ry="12.500" fill="none" stroke="${M.son}" stroke-width="2.800" stroke-dasharray="80 6" stroke-linecap="round"/><text x="0" y="5.800" text-anchor="middle" font-size="16" fill="${M.son}">10</text></g>`, dong: (t) => { const k = t < 7.25 ? 0 : 1 + 0.7 * (1 - muot((t - 7.25) / 0.22)); return `translate(37 -95) scale(${Math.max(0.001, k).toFixed(3)}) translate(-37 95)` } },
  ], { mau: { mau: M.trang }, mauMat: M.muc })

  /* ---------- 文: trang văn náo loạn, mực gập sách, một chữ 大 sót lại ngoài mép ---------- */
  const moVan = (t) => khoa(t, [[4.05, 1], [4.16, 0.93], [4.4, 0], [5.75, 0], [5.88, 0.17], [6.12, 0.17], [6.24, 0]]), VAN = { W: 62, H: 98, mau: M.nghe, dam: '#b87f1e', bia: mien(goc([[17, -58, 3], [53, -58, 3], [53, -20, 3], [17, -20, 3]]), M.kem) + chuHan('文', { x: 35, y: -39, lon: 32, mau: M.muc }) }, dangVan = (t) => quyen(moVan(t), VAN)
  const CHU_VAN = [...'天上明月水中火车国日大人小好你爱花书'].map((c, i) => ({ c, x: (i < 9 ? 14 : -48) + (i % 3) * 17, y: -57 + Math.floor((i % 9) / 3) * 18, i }))
  NHAN_VAT.quyenvan = vat('Quyển văn', 128, 98, quyen(1, VAN).D, { x: 13.5, y: -78, to: 1.4 }, () => [{ lop: 'than', thu: 0, goc: [0, -50], ve: '', song: (g, t) => { g.innerHTML = dangVan(t).v } }], { mau: { mau: M.nghe }, mauMat: M.muc })
  const chuMat = (c, mat, kieuMat, to = 1.6) => DO_CANH.chuDam(c, { y: 0, dam: 56 }) + mat.map(([x, y]) => `<g transform="translate(${x} ${y}) scale(${to})">${kieuMat === 'vui' ? vach('M-4.400 1.700Q0-4.400 4.400 1.700', M.trang, 2.7) : cham(0, 0, kieuMat === 'tron' ? 4 : 2.9, M.trang)}</g>`).join('')

  /* ---------- 词, 句 ---------- */
  Object.assign(NHAN_VAT, {
    chuping: chuSong('苹', [[-13, 13], [14, 9]]), chuguo: chuSong('果', [[-13, 0], [14, -4]]),
    /** Dấu chấm câu 。 tí hon. */
    chamcau: vat('Dấu chấm câu', 60, 60, outline([[0, -60], [22, -51], [30, -29], [21, -8], [0, 0], [-22, -9], [-30, -30], [-21, -52]]), { x: 8.5, y: -30, to: 1.35 }, () => [{ lop: 'than', thu: 0, goc: [0, -30], ve: cham(0, -30, 19.5, M.trang) }], { mauMat: M.muc }),
  })
  /** bangchu 我 cham 4: bảng có một chữ Hán giơ trên đầu, nền sau bảng sáng lên từ giây ấy. Tay đỡ bằng DO_CANH.gioBang(p, t, 60, 'TP', 1). */
  DO_THEM.bangchu = (k, c, mau = 'son', sang = 99) => { const [q] = DO_THEM.bangso(k, ' ', mau), o = 'translate(0 -131)'; return [{ lop: 'sau', thu: 0, goc: [0, -131], ve: mien(goc([[-34.6, -70, 5], [34.6, -70, 5], [34.6, 8, 5], [-34.6, 8, 5]]), '#f7dc8c'), dong: () => o, sang: (t) => kep((t - sang) / 0.25) * (0.8 + 0.2 * S((t - sang) * 6)) * kep((7.6 - t) / 0.3) }, { ...q, dong: () => o, ve: q.ve + chuHan(c, { y: -31, lon: 45, mau: M[mau] }) }] }

  /** aomau cham: áo thun một màu, để đám đông mực trơn không dính thành khối đen. */
  DO_THEM.aomau = (k, mau = 'cham') => [{ lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-45, M[mau]) + mien('M-11-47Q0-34 11-47Z', M.muc) }]

  Object.assign(CANH, {
    诗: { lon: 4.2, dat: 924, D: 9.8, vai: { supu: { x: 640 } },
      dien: ['1.1 supu nhin len', '1.7 supu mat ngu 1.4', '3.3 supu nhin trai', '4.2 supu mat ngu 1.2', '5.7 supu nhin trai', '7.3 supu nhin ta', '7.4 supu gat', '7.6 supu mat vui 1.3', '9 supu nhin len'],
      // Ngâm thơ: người đưa theo nhịp, tay phải vuốt râu, tay trái phất theo từng chữ.
      sua: (the, ta) => { const p = the.supu, k = muot((ta - 1.4) / 0.5) * (1 - muot((ta - 6.7) / 0.6)), b = ((ta - 1.6) / 0.82) * PI; p.rot += 3.6 * S(b) * k; p.q += 0.018 * C(b * 2) * k; p.tay.P = phaTay(THE_TAY.nghi(1), { c: [9, -27 + 5 * S(ta * 3.4)], k: 1.2, dai: 54, tr: 1 }, k); p.tay.T = phaTay(p.tay.T, { c: [-54 - 5 * S(b), -58 + 9 * C(b * 2)], k: 0.8 }, k) },
      dung: ({ sau, truoc, vai }) => {
        const q = vai.supu.m.mon.find((x) => x.lop === 'cam'); q.sang = () => 0
        const troi = el(sau, 'path', { d: 'M0 0H1024V1024H0Z', fill: '#54708f' }), tr = el(sau, 'g'), tc = el(sau, 'g'), dat = el(sau, 'path', { d: 'M0 884C200 862 520 872 1024 856V1024H0Z', fill: '#5d7a4c' }), ch = el(truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), n = 1 + 0.07 * nhip(ta, 5.35, 5.8), md = nay((ta - 5.35) / 0.25) * kep((9.5 - ta) / 0.2), cuoi = (ta > 6 && ta < 7.4) || (ta > 7.9 && ta < 8.9), nh = nhip(ta, 7.5, 7.68)
          troi.style.opacity = f(h * 100) / 100; dat.setAttribute('transform', `translate(0 ${f(180 * (1 - h))})`)
          tr.innerHTML = `<g transform="translate(236 160) scale(${(h * n).toFixed(3)})">${cham(0, 0, 112, '#f7e2a4') + cham(-58, 34, 19, '#e8cd85') + cham(54, 50, 14, '#e8cd85') + cham(30, -66, 17, '#e8cd85')}${md > 0.01 ? [-1, 1].map((s) => `<g transform="translate(${s * 26} -6) scale(${(2.6 * md).toFixed(2)})">${cuoi ? vach('M-4.400 1.700Q0-4.400 4.400 1.700', M.muc, 2.7) : E(0, 0, 4, 4 * (1 - 0.9 * nh), M.muc)}</g>`).join('') : ''}</g>`
          tc.style.display = tr.style.display = dat.style.display = h > 0.01 ? '' : 'none'; const l = 16 * S(ta * 1.1); tc.innerHTML = `<g transform="translate(${f(360 * (1 - h))} 0)">${cayTruc(1000, 130, 40, TRUC_DAM, '#3b6230', l * 0.8)}${cayTruc(796, 150, 34, '#5c8a45', TRUC_DAM, l * 1.1)}${cayTruc(912, 190, 42, TRUC, TRUC_DAM, l)}</g>`
          ch.innerHTML = THO.map((c, i) => {
            const u = (ta - tho0(i)) / 1.15, X = 236, Y = 366 + i * 120; if (u <= 0) return ''; const v = kep(u), w = v * v * (2 - v) * 0.6 + 0.4 * v, x = tron(620 - i * 12, X, muot(v)) + S(v * PI * 3) * 60 * (1 - v), y = tron(130, Y, w), k = muot((v - 0.55) / 0.25), g = (1 - v) * (150 + 60 * S(v * 9)), thu = kep((9.55 - ta) / 0.25), sang = nhip(ta, 6.7 + i * 0.12, 7.2 + i * 0.12)
            return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${(thu * (1 + 0.16 * sang)).toFixed(3)})">${k < 1 ? `<g transform="scale(${(1 - k).toFixed(3)})">${laTruc(-52, 0, 104, 0, '#a3c67e')}</g>` : ''}${k > 0 ? `<g transform="scale(${k.toFixed(3)})">${DO_CANH.chuDam(c, { lon: 122, y: 0, dam: 14, mau: '#fdf3dc' })}</g>` : ''}</g>`
          }).join('')
        }
      } },
    篇: { lon: 5.3, dat: 848, D: 9.6, vai: { bai: { ai: 'baivan', x: 418 }, but: { ai: 'butmay', x: 862, y: 800, lon: 0.52 } }, net: { bai: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12], but: [13, 14] },
      dien: ['1 bai nhin but', '1.7 bai nhin xuong', '6.75 bai nhin but', '6.9 but nhin bai', '7.25 bai mat tron 0.5', '7.3 bai nhun 0.7', '7.8 bai mat vui 1.4', '7.9 but mat vui 1.2', '7.8 bai nhin ta'],
      sua(the, ta, vai) {
        const p = the.but, m = vai.but.m, b = the.bai, B = vai.bai.m; theoDang(vai.bai, dangBai(ta)); b.dat = 0; b.nhinRot = 0; p.nhinRot = 0; b.rot += 1.2 * S(ta * 1.3)
        // Chỗ ngòi bút trên giấy, theo giờ.
        let q = [-14, -90]; if (ta >= 1.75) { const u = (ta - 1.75) / 0.84; q = [-15 + 28 * kep(u), -95 + S(ta * 22) * 5] } for (const [i, d] of DONG.entries()) if (ta >= d.t - 0.14) { const tr = i ? DONG[i - 1] : { b: 13, y: -92 }, v = muot((ta - d.t + 0.14) / 0.14), k = kep((ta - d.t) / VIET); q = [k > 0 ? tron(d.a, d.b, k) : tron(tr.b, d.a, v), tron(tr.y, d.y, v) + (k > 0 && k < 1 ? S(ta * 30) * 1.4 : 0)] } if (ta > 6.4) { const v = muot((ta - 6.4) / 0.14); q = [tron(8, 14, v), -10 - 7 * nhip(ta, 6.38, 6.6)] }
        const vao = muot((ta - 1.3) / 0.42), ra = muot((ta - 6.75) / 0.45), k = vao * (1 - ra), [X, Y] = B.raSan(tho(B, b, ta, 9.6), q)
        p.dx = ((X - 862) * k) / m.s; p.dy = ((Y - 800) * k - 70 * (nhip(ta, 1.3, 1.72) + nhip(ta, 6.75, 7.2))) / m.s; p.rot = 54 * k + 2 * S(ta * 11) * k - 6 * ra; p.dat = 1 - k
      },
      dung: ({ sau, vai }) => { const b = el(sau, 'ellipse', { class: 'dat', cx: 418, cy: 872, ry: 17 }); return (ta, the, { hien }) => { const h = caoBai(ta); b.setAttribute('rx', f(120 + 150 * kep((h - 50) / 80))); b.style.opacity = kep(hien) * f(kep(0.3 + (h - 56) / 100) * 10) / 10; doiDang(vai.bai.m, dangBai(ta)) } } },

    文: { lon: 4.85, dat: 838, D: 8.8, vai: { sach: { ai: 'quyenvan', x: 636, y: 806 }, muc: { x: 184, lon: 0.78 } }, net: { muc: [0, 1], sach: [2, 3] },
      dien: ['1 sach nhin ta', '1.1 muc nhin sach', '1.7 sach nhin len', '2 muc mat tron 0.9', '2.6 sach mat tron 1.2', '3.7 muc nhin sach', '4.45 muc nhin ta', '4.95 muc mat vui 0.7', '5.4 sach nhin phai', '5.5 muc nhin sach', '6.3 sach nhun 0.7', '6.5 muc nhin ta', '6.6 sach nhin ta', '6.7 sach mat vui 1.3', '6.8 muc mat vui 1.2'],
      sua(the, ta, vai) {
        const p = the.sach, m = the.muc, r = ta - 4.4, z = nay((ta - 3.72) / 0.34) * (1 - muot((ta - 4.62) / 0.4)); theoDang(vai.sach, dangVan(ta).D); p.nhinRot = 0
        const loan = kep((ta - 1.5) / 0.4) * kep((4.1 - ta) / 0.3); p.q += 0.018 * S(ta * 19) * loan; if (r > 0) { p.q += 0.13 * Math.exp(-r * 7) * S(r * 19); p.dy -= 5 * Math.exp(-r * 7) * Math.abs(S(r * 15)) } p.q += 0.05 * nhip(ta, 6.2, 6.5)
        if (z > 0) { const o = moVan(ta), X = -31 * (1 - muot(o)) + 62 * C(o * PI), Q = vai.sach.m.raSan(p, [kep(X, -64, 40), -34]); m.rot += 6 * z * (0.4 + 0.6 * (1 - o)); m.dx += 16 * (1 - o) * z; m.tay.P = { ...phaTay(m.tay.P, { c: vai.muc.m.vaoRieng(m, Q), k: 0.5, tr: 1 }, kep(z)), nghi: false } }
      },
      dung(x) {
        const m = x.vai.sach.m, g = el(x.truoc, 'g'), bui = el(x.sau, 'g')
        // Đưa nhóm này xuống dưới con mực, để cánh tay mực đè lên chữ.
        x.vai.muc.m.g.parentNode.insertBefore(g, x.vai.muc.m.g)
        return (ta, the, { hien }) => {
          const h = kep(hien), o = moVan(ta), k = kep((ta - 1.45) / 0.5), hut = muot((ta - 4.12) / 0.22); doiDang(m, dangVan(ta).D); m.g.style.setProperty('--mat', M.muc); m.matG.style.opacity = o > 0.25 && o < 0.62 ? 0 : 1
          const P = (a, b) => m.raSan(the.sach, [a, b]); let s = ''
          if (ta < 4.4) for (const { c, x: X, y: Y, i } of CHU_VAN) {
            const thoat = c === '大', b = ta * (4.2 + (i % 4) * 0.7) + i * 1.9, cao = 9 + ((i * 7) % 5) * 5, di = S(ta * 1.7 + i * 2.3) * 5, [x0, y0] = P(X, Y); let x1 = x0 + di * 4.8 * k, y1 = y0 - Math.abs(S(b)) * cao * 4.85 * k * (i % 5 === 1 ? 3.4 : 0.8), g0 = S(b * 0.5 + i) * 34 * k + (i % 5 === 2 ? 360 * muot(((ta * 0.55 + i * 0.13) % 1) * 1.6 - 0.3) * (k >= 1 ? 1 : 0) : 0), z = nay((ta - 0.5 - i * 0.02) / 0.3)
            if (hut > 0 && !thoat) { const [a, d] = P(0, -48); x1 = tron(x1, a, hut); y1 = tron(y1, d, hut); z *= 1 - hut * 0.8 }
            if (thoat && ta > 3.75) continue; s += `<g transform="translate(${f(x1)} ${f(y1)}) rotate(${f(g0)}) scale(${z.toFixed(3)})">${chuHan(c, { lon: 72 })}</g>`
          }
          // Chữ 大 văng ra ngoài mép phải, ngơ ngác, chạy lại rồi chui tọt vào khe sách.
          if (ta > 3.75 && ta < 6.12) {
            const u = kep((ta - 3.75) / 0.7), [xa, ya] = P(CHU_VAN[10].x, CHU_VAN[10].y), chay = kep((ta - 5.25) / 0.6), vao = muot((ta - 5.86) / 0.24), dat = 806 - 64, b = chay * PI * 3, r = ta - 4.45
            const X = u < 1 ? tron(xa, 886, muot(u)) : tron(886, 812, chay), Y = (u < 1 ? tron(ya, dat, u * u) - 300 * S(u * PI) : dat - Math.abs(S(b)) * 34 * (chay < 1 ? 1 : 0)), z = tron(0.62, 1.48, muot(u)), q = r > 0 ? 0.16 * Math.exp(-r * 7) * S(r * 18) : 0, to = ta > 4.5 && ta < 5.2 ? 'tron' : ''
            const lac = u >= 1 && chay <= 0 ? 5 * S((ta - 4.6) * 13) * kep((ta - 4.75) / 0.1) * kep((5.15 - ta) / 0.1) : 0
            s += `<g transform="translate(${f(tron(X, 740, vao) + lac)} ${f(tron(Y, 640, vao))}) rotate(${f(-420 * (1 - muot(u)) + (chay > 0 && chay < 1 ? S(b) * 13 - 8 : 0))}) scale(${f(z * (1 + q * 0.7) * (1 - 0.75 * vao) * 1000) / 1000} ${f(z * (1 - q) * (1 - 0.5 * vao) * 1000) / 1000})">${chuMat('大', [[-7, -10.500], [17, -16]], to)}</g>`
          }
          g.innerHTML = s; g.style.opacity = h
          const u = (ta - 4.38) / 0.6; bui.innerHTML = u > 0 && u < 1 ? [[-1, 0], [1, 0], [-1, 0.5], [1, 0.5]].map(([a, c], i) => cham(f(636 + a * (170 + 90 * muot(u) + c * 30)), f(800 - c * 110 - 30 * u), f(30 * S(Math.sqrt(u) * PI) * (i > 1 ? 0.7 : 1)), M.kem)).join('') : ''
        }
      } },
    词: { lon: 2.66, dat: 770, D: 9, vai: { muc: { x: 170, lon: 1.16 }, ping: { ai: 'chuping', x: 408, hoa: { ai: 'tao', t: 5.3, giay: 0.75 } }, guo: { ai: 'chuguo', x: 800, hoa: { ai: 'tao', t: 5.3, giay: 0.75 } } }, net: { muc: [0, 1], ping: [2, 3], guo: [4, 5, 6] },
      dien: ['1 muc nhin ping', '1.2 ping nhin guo', '1.4 guo nhin ping', '1.75 ping mat tron 0.5', '3.35 ping nhin ta', '3.35 guo nhin ta', '3.45 ping mat vui 1.3', '3.45 guo mat vui 1.3', '3.6 muc nhin ta', '3.65 muc mat vui 0.9', '5 muc nhin guo', '5.4 muc mat tron 0.8', '6.3 ping nhin ta', '6.3 guo nhin ta', '6.4 ping mat vui 1.2', '6.4 guo mat vui 1.2', '6.6 muc nhay 2 20', '6.6 muc mat vui 1.4', '8.2 muc nhin ta'],
      // Ba nhịp đẩy, mỗi nhịp một quãng; nhịp cuối khít vào nhau.
      day: (t) => [1.6, 2.15, 2.7].reduce((a, u) => a + muot((t - u) / 0.42) / 3, 0),
      sua(the, ta, vai) {
        const { muc: m, ping: a, guo: b } = the, d = this.day(ta), s = vai.ping.m.s, chum = muot((ta - 4.95) / 0.34), r = ta - 3.08, X = tron(408, 528, d), G = tron(800, 796, muot((ta - 3) / 0.1)), T = 690
        for (const p of [a, b]) { p.nhinRot = 0; if (ta < 5.6) { p.gx *= 0.35; p.gy *= 0.35 } }
        a.dx = (tron(X, T, chum) - 408) / s; b.dx = (tron(G, T, chum) - 800) / s; const ga = [1.6, 2.15, 2.7].reduce((k, u) => k + nhip(ta, u, u + 0.42), 0); a.rot += 5 * ga * (d < 1 ? 1 : 0)
        if (r > 0 && ta < 4.9) { const z = 0.13 * Math.exp(-r * 6) * S(r * 17); a.q += z; b.q += z; b.rot += 5 * Math.exp(-r * 6) * S(r * 17) }
        const to = 1 + 0.7 * muot((ta - 5.05) / 0.9), v = ta - 6.05; a.hien = to; b.hien = to; b.dat = chum > 0.5 ? 0 : 1; a.dat = 1 / to; if (v > 0) for (const p of [a, b]) { p.q += 0.13 * Math.exp(-v * 5) * S(v * 16) } a.dy -= 14 * S(chum * PI); b.dy -= 14 * S(chum * PI)
        const z = nay((ta - 1.2) / 0.32) * (1 - muot((ta - 3.2) / 0.35)); if (z > 0) { m.dx += (X - 408 + 8 * ga) / vai.muc.m.s; m.rot += (3 + 5 * ga) * z; for (const [t, y] of [['T', 690], ['P', 610]]) m.tay[t] = { ...phaTay(m.tay[t], { c: vai.muc.m.vaoRieng(m, [X - 112, y]), k: 0.5 }, kep(z)), nghi: false } } else if (ta > 3) m.dx += (120 * (1 - muot((ta - 3.2) / 0.5))) / vai.muc.m.s
      },
      dung: ({ truoc, vai }) => { const g = el(truoc, 'g'); return (ta) => {
        for (const k of ['ping', 'guo']) chuTan(vai[k].m, ta, 5.2); const u = (ta - 3.06) / 0.5, v = (ta - 5.75) / 0.6
        g.innerHTML = u > 0 && u < 1 ? vach([-60, -90, -120].map((a) => { const q = (a * PI) / 180, r = 40 + 60 * muot(u), l = 46 * (1 - u); return `M${f(662 + C(q) * r)} ${f(470 + S(q) * r)}L${f(662 + C(q) * (r + l))} ${f(470 + S(q) * (r + l))}` }).join(''), M.nghe, 13) : v > 0 && v < 1 ? [[-250, -330, 44], [262, -380, 54], [276, -90, 34]].map(([a, b, r]) => sao(690 + a, 770 + b, r * S(v * PI), M.trang)).join('') : ''
      } } },
    句: { lon: 3.75, dat: 846, D: 8.6, vai: { a: { ai: 'mucnho', x: 156, them: ['aomau cham', 'bangchu 我 cham 4.15'] }, b: { ai: 'mucnho', x: 390, them: ['aomau son', 'bangchu 爱 son 4.35'] }, c: { ai: 'mucnho', x: 624, them: ['aomau luc', 'bangchu 你 luc 4.55'] }, cham: { ai: 'chamcau', x: 856, lon: 0.62, rieng: 1 } }, net: { a: [0, 1], b: [2, 3], c: [4] },
      dien: ['1 a nhin ta', '1 b nhin ta', '1 c nhin ta', '1.7 c nhin phai', '1.95 b nhin phai', '2.15 a nhin phai', '3 cham mat tron 0.5', '3.55 cham nhin ta', '3.8 c nhin ta', '3.8 b nhin ta', '3.8 a nhin ta', '4.2 a mat vui 2', '4.4 b mat vui 1.9', '4.6 c mat vui 1.8', '4.85 cham mat vui 1.6', '4.2 a nhun', '4.4 b nhun', '4.6 c nhun', '6.8 c nhin cham', '7.5 c nhin ta'],
      // Dấu chấm chạy từ ngoài khung vào, phanh kít, rồi đứng nghiêm ở cuối câu.
      sua(the, ta, vai) {
        for (const k of ['a', 'b', 'c']) DO_CANH.gioBang(the[k], ta, 60, 'TP', 1)
        const p = the.cham, u = kep((ta - 2.35) / 0.95), s = vai.cham.m.s, r = ta - 3.3, b = u * PI * 4; p.hien = ta > 2.3 ? 1 - muot((ta - 8.1) / 0.3) : 0; p.nhinRot = 0
        p.dx += (330 * (1 - u) - 26 * nhip(ta, 3.22, 3.7)) / s; if (u < 1) { p.dy -= Math.abs(S(b)) * 20; p.rot -= 12 + 8 * S(b); p.bong = Math.abs(S(b)) } else { p.rot -= 16 * Math.exp(-r * 5) * C(r * 11); p.q -= 0.13 * nhip(ta, 3.65, 4.3) } const e = nhip(ta, 4.8, 5.2); p.dy -= 24 * e; p.bong = Math.max(p.bong, e)
      },
      dung: ({ sau }) => { const g = el(sau, 'g'); return (ta) => { const k = kep((ta - 4.75) / 0.25) * kep((7.6 - ta) / 0.3); g.innerHTML = k > 0 ? `<g opacity="${f(k * (0.8 + 0.2 * S(ta * 6)) * 100) / 100}">${cham(856, 773, 112, '#f7dc8c')}</g>` : '' } } },
  })
}
