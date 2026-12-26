/* 23: 多少满空够缺剩有没单独, thêm 真对错 của nhóm 25. Xem giao-viec-10.md.
   Mỗi cặp một khung cảnh chung, viết một lần thành hàm: DIA (多 少), COC (满 空), BA_BAN (够 缺), TAY_TUI (有 没), BANG (对 错). Hai chữ chỉ khác một điểm.
   Dùng chung được: DO_CANH.vien (viên kẹo gói giấy), donut, ngonCai (bàn tay giơ ngón cái), namXoe (bàn tay nắm rồi xoè). NHAN_VAT.coclon (cốc thuỷ tinh to), batthua (bát cơm ăn dở). DO_THEM.yemtui (quần yếm hai túi). */
{
  const { goc, sao, giotNho, diBo, ruoi } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin } = DO_CANH.tien, { khoa, doiDang } = DO_CANH.may
  const DAT = '#d6c6a0', VANG = '#e6b23a', NHAT = '#f6dc93'
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  const tx = (g, x, y, r = 0, k = 1, ky = k) => g.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${(+k).toFixed(3)} ${(+ky).toFixed(3)})`)
  /** Món nhỏ hiện ra ở giây a rồi thu lại trước khi hết màn. */
  const hien1 = (ta, a, D, d = 0.32) => Math.max(0, Math.min(nay((ta - a) / d), nay((D - 0.3 - ta) / 0.3)))
  /** Mặt đất: dải màu dâng lên từ đáy khung. */
  const matDat = (x, y = 742, mau = DAT) => { const e = x.el(x.sau, 'path', { d: `M-60 ${y}Q512 ${y - 10} 1084 ${y + 2}V1100H-60Z`, fill: mau }); return (h) => e.setAttribute('transform', `translate(0 ${f((1084 - y) * (1 - kep(h)))})`) }
  /** Nét ngắn toé quanh một điểm lúc va chạm: k chạy 0…1. */
  const toe = (x, y, r0, r1, k, mau, w = 9, n = 7, g0 = 0, vong = 360) => (k <= 0 || k >= 1 ? '' : Array.from({ length: n }, (_, i) => { const a = ((g0 + (vong * i) / (vong === 360 ? n : n - 1)) * PI) / 180, u = 1 - (1 - k) ** 2, a0 = tron(r0, r1, u), a1 = tron(r0, r1, kep(u * 1.5)) + 6; return vach(`M${f(x + C(a) * a0)} ${f(y + S(a) * a0)}L${f(x + C(a) * a1)} ${f(y + S(a) * a1)}`, mau, f(w * (1 - k * k))) }).join(''))

  /** Mực trơn mắt to hơn, để đọc được nét mặt ở ô nhỏ. */
  Object.assign(NHAN_VAT, { muctinh: { ten: 'Mực mắt to', cao: 0.9, than: { w: 1, h: 1, seed: 7 }, mat: { y: -52, x: 13, to: 1.38 }, mon: () => [] } })

  /** Viên kẹo gói giấy, tâm (0, 0), dài 112. */
  const vien = (m) => mien('M-24 0L-55-21Q-47-9-57 0Q-47 9-54 21ZM24 0L55-21Q47-9 57 0Q47 9 54 21Z', m, vienGiay(6)) + E(0, 0, 35, 28, m, vienGiay(6)) + vach('M-11-23Q-21 0-11 23M11-23Q21 0 11 23', M.trang, 7)
  const MAU_KEO = [M.hong, M.nghe, M.ngoc, M.lam, M.cam, '#9a6a9c']

  /* ================= 多 少: cùng cái đĩa, cùng con mực, chỉ khác số kẹo ================= */
  const DIA = { lon: 6.1, dat: 846, X: 512, Y: 868, R: 292 }
  const veDia = () => E(0, 16, 210, 36, '#c4b48f') + E(0, 8, DIA.R, 60, '#c9bda3') + E(0, 0, DIA.R, 58, M.trang) + `<ellipse rx="${DIA.R - 16}" ry="47" fill="none" stroke="${M.lam}" stroke-width="7"/>` + E(0, 5, 214, 33, '#ece3cf')
  /** Núi kẹo: từng hàng từ dưới lên, hai vai cao hơn giữa để chừa đúng khoảng cho đôi mắt. */
  const NUI = (() => { const l = [], r = rand(77); for (let j = 0; j < 7; j++) { const W = 284 - 15 * j, n = Math.floor((2 * W) / 66) + 1; const h = []; for (let i = 0; i < n; i++) h.push([(i - (n - 1) / 2) * 66 + (r() - 0.5) * 18, 850 - j * 37 + (r() - 0.5) * 12]); h.sort(() => r() - 0.5); l.push(...h) }
    for (const [x, y] of [[-150, 596], [156, 592], [-214, 604], [216, 606], [-176, 558], [180, 556], [-150, 522], [160, 520]]) l.push([x, y]); return l.map(([x, y], i, a) => ({ x: 512 + x, y, r: (r() - 0.5) * 110, t: 0.8 + 3.5 * (i / a.length) ** 0.72, m: MAU_KEO[Math.floor(r() * 6)] })) })()
  /** Mấy viên nảy khỏi đống, lăn xuống đất hai bên: [giờ rơi, chỗ chạm x y, chỗ nằm x y]. */
  const NAY_RA = [[1.75, 330, 760, 112, 902], [2.5, 720, 700, 918, 898], [3.3, 312, 650, 206, 966], [3.8, 730, 600, 826, 968]]
  const DINH = 5.35 // giờ viên cuối đậu lên đỉnh đầu
  Object.assign(CANH, {
    多: {
      ...DIA, D: 8.6, vai: { muc: { ai: 'muctinh', x: 512 } },
      dien: ['0.65 muc nhin len', '0.7 muc tay T gio 0.3', '0.75 muc tay P gio 0.3', '1.25 muc mat sao 1.35', '2.7 muc tay T ep 0.4', '2.8 muc tay P ep 0.4', '2.7 muc nhin trai', '3.3 muc nhin phai', '3.95 muc nhin ta', '4.1 muc mat vui 1.1', '5.45 muc mat tron 0.8', '5.55 muc nhin len', '6.35 muc nhin ta', '6.45 muc mat vui 1.7'],
      sua(the, ta) { const p = the.muc; p.dx += 1.6 * S(ta * 13) * khoang(ta, 0.9, 2.6, 0.3) + 0.9 * S(ta * 9) * khoang(ta, 4.1, 5.1, 0.2) + 1.3 * S(ta * 11) * khoang(ta, 6.5, 8.0, 0.25); p.q += 0.09 * rung(ta, DINH, 21, 6) },
      dung(x) {
        const dat = matDat(x), dia = x.el(x.truoc, 'g'), nui = x.el(x.truoc, 'g'), dinh = x.el(x.truoc, 'g'); dia.innerHTML = veDia(); dinh.innerHTML = vien(M.hong)
        const K1 = NUI.map((k) => { const g = x.el(nui, 'g'); g.innerHTML = vien(k.m); return g }), K2 = NAY_RA.map((_, i) => { const g = x.el(nui, 'g'); g.innerHTML = vien(MAU_KEO[(i * 2 + 1) % 6]); return g })
        return (ta, the, { hien }) => {
          const h = kep(hien), het = nay((this.D - 0.1 - ta) / 0.35), lay = 1.6 * S(ta * 11) * (khoang(ta, 6.5, 8.0, 0.25) + 0.6 * khoang(ta, 4.1, 5.1, 0.2)); dat(h); tx(dia, 512, DIA.Y, 0, h)
          NUI.forEach((k, i) => { const u = (ta - k.t) / 0.42, g = K1[i]; g.style.display = u > 0 && h > 0 ? '' : 'none'; if (u <= 0) return; const v = ta - k.t - 0.42, y = u < 1 ? tron(-90, k.y, u * u) : k.y - 30 * Math.exp(-v * 7) * Math.abs(S(v * 11)); tx(g, k.x + (u >= 1 ? lay * ((850 - k.y) / 150) : 0), y, k.r + (u < 1 ? (1 - u) * 260 : 16 * rung(v, 0, 18, 7)), 0.96 * het) })
          NAY_RA.forEach(([t0, x1, y1, x2, y2], i) => { const u = (ta - t0) / 0.38, g = K2[i]; g.style.display = u > 0 ? '' : 'none'; if (u <= 0) return; const v = kep((ta - t0 - 0.38) / 0.62), s = Math.sign(x2 - x1), w = kep((ta - t0 - 1) / 0.3); tx(g, u < 1 ? x1 : tron(x1, x2, v), u < 1 ? tron(-90, y1, u * u) : tron(y1, y2, v * v) - 150 * S(v * PI) * (1 - v * 0.4) - 22 * S(w * PI), s * (200 * (1 - v) * (u < 1 ? 1 : 1)) + 14 * s, 0.96 * het) })
          // Viên cuối cùng: thong thả rơi, đậu đúng chóp đầu, nghiêng qua nghiêng lại rồi yên.
          const u = (ta - DINH + 0.62) / 0.62, m = x.vai.muc.m, [X, Y] = m.raSan(the.muc, [0, -128]); dinh.style.display = u > 0 ? '' : 'none'; if (u > 0) tx(dinh, X, u < 1 ? tron(-90, Y, u * u) : Y - 34 * Math.exp(-(ta - DINH) * 5) * Math.abs(S((ta - DINH) * 9)), u < 1 ? (1 - u) * 200 : 20 * rung(ta, DINH, 9, 1.7), 1.12 * het)
        }
      },
    },
    少: {
      ...DIA, D: 9.2, vai: { muc: { ai: 'muctinh', x: 512 } },
      NGH: (t) => khoa(t, [[2.75, 0], [3.1, -13], [3.65, -13], [4.05, 13], [4.55, 13], [4.95, 0]]),
      A: (t) => khoa(t, [[1.42, -46], [1.7, -92], [2.85, -92], [3.2, -208], [3.75, -208], [4.12, 96], [4.6, 96], [4.95, -78]]), B: (t) => khoa(t, [[1.62, 62], [1.9, 96], [2.85, 96], [3.3, -96], [3.7, -96], [4.02, 206], [4.6, 206], [5, 92]]),
      dien: ['0.65 muc nhin len', '0.7 muc tay T gio 0.3', '0.75 muc tay P gio 0.3', '1.5 muc nhin xuong', '1.85 muc nhin len', '2.55 muc nhin xuong', '6.7 muc nhin ta', '6.75 muc mat buon 2.1'],
      sua(the, ta, vai) {
        const p = the.muc, g = (this.NGH(ta) * PI) / 180, nang = 34 * khoang(ta, 2.65, 5, 0.25), k = khoang(ta, 2.5, 5.05, 0.25), w = DIA.R - 6
        for (const t of 'TP') p.tay[t] = phaTay(p.tay[t], THE_TAY.nghi(phia(t)), len(ta, 2.3, 0.3))
        for (const [t, s] of [['T', -1], ['P', 1]]) tayToi(vai, the, 'muc', t, [512 + s * w * C(g), DIA.Y - nang + s * w * S(g) - 4], k, { k: 0.8, dai: 48 })
        p.gx = tron(p.gx, kep(this.NGH(ta) / 13, -1, 1) * 0.8, k); p.rot += this.NGH(ta) * 0.35
        // Đếm: một… hai… tua chạm từng viên, hết.
        const mot = khoang(ta, 5.1, 6.6, 0.25), sang = len(ta, 5.72, 0.28), Xd = tron(512 + this.A(9), 512 + this.B(9), sang), gat = xung(ta, 5.3, 5.62) + xung(ta, 6.02, 6.34)
        tayToi(vai, the, 'muc', 'P', [Xd + 18, 752 - 50 * xung(ta, 5.7, 6.02) + 34 * gat], mot, { k: 0.9, dai: 62, chi: 1, tr: 1 }); p.gx = tron(p.gx, kep((Xd - 512) / 100, -1, 1) * 0.6, mot)
        const b = len(ta, 6.85, 0.6) * (1 - len(ta, 8.6, 0.4)); p.q += 0.13 * b - 0.02 * xung(ta, 7.5, 8.2); p.gy += 0.18 * b; p.rot -= 3 * b
      },
      dung(x) {
        const dat = matDat(x), dia = x.el(x.truoc, 'g'); dia.innerHTML = veDia() + '<g></g><g></g>'; const [a, b] = [...dia.children].slice(-2); a.innerHTML = vien(M.hong); b.innerHTML = vien(M.nghe)
        const to = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), nang = 34 * khoang(ta, 2.65, 5, 0.25); dat(h); tx(dia, 512, DIA.Y - nang, this.NGH(ta), h)
          for (const [g, F, t0, dy] of [[a, this.A, 1, -20], [b, this.B, 1.2, -2]]) { const u = (ta - t0) / 0.42, v = ta - t0 - 0.42, X = F(ta); g.style.display = u > 0 ? '' : 'none'; if (u > 0) tx(g, X, (u < 1 ? tron(-960, dy, u * u) : dy - 46 * Math.exp(-v * 5) * Math.abs(S(v * 9))) , X * 1.7 + (u < 1 ? (1 - u) * 240 : 0), 1.02) }
          // Dấu chạm nhẹ lúc đếm từng viên.
          viet(to, [[5.56, this.A(9)], [6.28, this.B(9)]].map(([t0, X]) => toe(512 + X, 838, 48, 82, (ta - t0) / 0.4, M.nghe, 8, 5, -160, 140)).join(''))
        }
      },
    },
  })

  /* ================= 有 没: cùng con mực, cùng động tác, chỉ khác trong tay và trong túi ================= */
  Object.assign(DO_THEM, {
    /** Quần yếm xanh có hai túi. */
    yemtui: () => [{ lop: 'ao', thu: 0, goc: [0, -20], ve: ao(-42, M.cham) + vach('M-60-40.500Q0-33 60-40.500', M.chamDam, 2.4) + vach('M0-36V0', M.chamDam, 1.6) + cham(0, -31, 2.3, M.nghe) }],
  })
  /** Miệng túi ở (±16, -30). day: ruột túi lộn ra tới đâu 0…1, keo: kẹo thò ra tới đâu 0…1. */
  const tui = (s, day, ke, t) => { const l = S(t * 5 + s) * 3
    return `<g transform="translate(${s * 16.5} -30)">` + (ke > 0.02 ? `<g transform="translate(${s * -3.4} ${f(9 - 15 * ke)}) rotate(${s * -62}) scale(.17)">${vien(M.nghe)}</g><g transform="translate(${s * 3.6} ${f(10 - 15.5 * ke)}) rotate(${s * 74}) scale(.17)">${vien(M.ngoc)}</g>` : '')
      + mien(goc([[-9.5, 0, 1.5], [9.5, 0, 1.5], [9.5, 13, 5], [-9.5, 13, 5]]), '#3f6d9f') + vach('M-7.500 3V9Q-7.500 11-5 11H5Q7.500 11 7.500 9V3', '#9fbcd8', 1.1, 'stroke-dasharray="2 2.200"') + vach('M-9.500 0H9.500', M.chamDam, 2)
      + (day > 0.02 ? `<g transform="rotate(${f(s * -(16 + l))}) scale(${f(tron(0.75, 1, day) * 100) / 100} ${f(day * 100) / 100})">${mien(outline([[-8.5, -1, 0.3], [0, 0.6], [8.5, -1, 0.3], [9.8, 11], [8, 21], [0, 25.5], [-8, 21], [-9.8, 11]]), M.trang, 'stroke="#c9bda3" stroke-width="1"')}${vach('M0 6V18', '#d9cfba', 1.4)}</g>` : '') + '</g>' }
  /** Đầu tua mực: nắm lại (mo = 0) là một cục tròn, xoè ra (mo = 1) là bàn tay mềm ba thuỳ tròn. Tâm lòng tay ở (0, 0), xoè hết rộng khoảng 220. trong: vẽ trong lòng tay, cung: hướng cổ tay (độ, 180 là sang trái), long: thấy lòng tay (1) hay mu tay (0). */
  const namXoe = (mo, trong = '', cung = 247, long = 1) => {
    const N = [-64, 0, 64], tam = (g, r) => [f(S((g * PI) / 180) * r), f(-C((g * PI) / 180) * r)], d = 12 + 44 * mo, r = tron(44, 47, mo), co = `M0 0L${f(100 * C((cung * PI) / 180))} ${f(-100 * S((cung * PI) / 180))}`
    const hinh = (m, them) => cham(0, 6, f(52 + them), m) + N.map((g) => cham(...tam(g, d), f(r + them), m)).join('')
    return hinh(GIAY, 7) + vach(co, M.muc, 32) + hinh(M.muc, 0) + (mo > 0.1 && long ? `<g opacity="${f(kep(mo) * 10) / 10}">${cham(0, 4, 36, '#4a4238')}${N.map((g) => cham(...tam(g, d + 2), 28, '#4a4238')).join('')}</g>` : '') + trong
  }
  /** Chỗ đáng lẽ có viên kẹo: đúng dáng viên kẹo, nét đứt đỏ. */
  const KEO_THIEU = `<g stroke="${M.son}" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" stroke-dasharray="11 10" fill="${GIAY}"><path d="M-28 0L-57-23Q-49-9-59 0Q-49 9-56 23ZM28 0L57-23Q49-9 59 0Q49 9 56 23Z"/><ellipse rx="37" ry="30"/></g>`
  const TAY = [806, 470], XOE = 1.42 // chỗ bàn tay và giây xoè tay
  const sacThieu = nhapDo(1.2, 3.1) // hai nhịp đỏ, trọn lúc lòng tay còn ngửa ra
  const coKhong = (co) => ({
    lon: 6.6, dat: 932, D: 8.8, vai: { muc: { ai: 'muctinh', x: 424, them: ['yemtui'] } },
    dien: ['0.45 muc nhin phai', '1.45 muc mat tron 0.55', ...(co ? ['2.05 muc nhin ta', '2.1 muc mat vui 0.9', '3.05 muc nhin phai', '4.05 muc nhin xuong', '4.95 muc nhin ta', '5.05 muc mat vui 1.2', '5.1 muc gat', '5.75 muc gat', '6.6 muc nhin phai', '7.2 muc nhin ta', '7.25 muc mat vui 1', '7.3 muc gat'] : ['2.05 muc nhin ta', '2.6 muc nhin phai', '4.05 muc nhin xuong', '4.95 muc nhin ta', '6.55 muc mat buon 1.9'])],
    // Độ cao bàn tay giơ: có thì giữ tới cuối, không thì hạ xuống móc túi. Tay lắc hai cái lấy đà trước khi xoè.
    gio: (t) => len(t, 0.4, 0.4) * (co ? 1 - len(t, 8.1, 0.4) : 1 - len(t, 3.55, 0.35)),
    cho: (t) => { const l = S((t - 0.85) * 21) * khoang(t, 0.85, 1.32, 0.08), v = co ? 0 : S((t - 2.6) * 17) * khoang(t, 3.3, 3.62, 0.08); return [TAY[0] + 4 * v, TAY[1] + 17 * l + 12 * v - 26 * xung(t, XOE - 0.05, XOE + 0.3) + (co ? 24 * rung(t, 3.72, 15, 6) + 10 * xung(t, 2.9, 3.1) : 0)] },
    rut: (t) => len(t, 4.3, 0.3),
    sua(the, ta, vai) {
      const p = the.muc, z = this.gio(ta); tayToi(vai, the, 'muc', 'P', this.cho(ta), z, { k: 0.75, dai: 50 })
      p.q += 0.05 * khoang(ta, 0.8, 1.38, 0.15) - 0.05 * xung(ta, XOE - 0.04, XOE + 0.35)
      // Giây 3.9: thọc vào túi. Có thì vỗ túi, kẹo ló ra. Không thì lộn trái cả hai túi.
      const s0 = khoang(ta, 3.75, co ? 4.9 : 6.35, 0.28), keo1 = this.rut(ta), m = vai.muc.m
      for (const [t, s] of [['T', -1], ...(co ? [] : [['P', 1]])]) { const [X, Y] = m.raSan(p, [s * tron(17, co ? 20 : 33, keo1), tron(-26, co ? -23 : -12, keo1) + (co ? 3 * S(ta * 16) * khoang(ta, 4.35, 4.85, 0.1) : 0)]); tayToi(vai, the, 'muc', t, [X, Y], s0, { k: co ? 1.1 : 1.2, dai: 46, tr: 1 }) }
      if (!co) { const l = S((ta - 5.05) * 10.5) * khoang(ta, 5.05, 6.55, 0.18), b = len(ta, 6.6, 0.5) * (1 - len(ta, 8.2, 0.4)), nv = khoang(ta, 6.6, 8.1, 0.3); p.gx += l * 0.95; p.rot += l * 2.6; p.q += 0.07 * b; for (const t of 'TP') p.tay[t] = phaTay(p.tay[t], THE_TAY.nhunvai(phia(t)), nv) }
    },
    dung(x) {
      const m = x.vai.muc.m, dat = matDat(x, 800), tg = x.el(m.gThan, 'g'), ban = x.el(x.truoc, 'g'), sang = x.el(x.truoc, 'g'); m.g.insertBefore(tg, m.gMat)
      return (ta, the, { hien }) => {
        const h = kep(hien), z = this.gio(ta), k = kep((z - 0.35) / 0.65) * h; dat(h); tg.style.opacity = h; const r = this.rut(ta) * h
        viet(tg, [-1, 1].map((s) => tui(s, co ? 0 : nay((ta - 4.3 - (s > 0 ? 0.08 : 0)) / 0.4) * h, co ? nay((ta - 4.35 - (s > 0 ? 0.12 : 0)) / 0.35) * h : 0, ta)).join(''))
        const [X, Y] = this.cho(ta), mo = nay((ta - XOE) / 0.24), tung = co ? xung(ta, 3.05, 3.72) : 0, keo = co ? nay((ta - XOE - 0.05) / 0.28) : 0, mu = !co && ta > 3.12, khep = co ? 0 : xung(ta, 2.92, 3.32), thieu = co ? 0 : sacThieu(ta) * mo
        ban.style.display = k > 0.02 ? '' : 'none'; tx(ban, X, Y, 12 + (co ? 0 : 5 * S(ta * 17) * khoang(ta, 3.3, 3.62, 0.08)), k * 1.18)
        viet(ban, namXoe(kep(mo, 0, 1.08) * (1 - khep), mu ? '' : thieu > 0.02 ? `<g opacity="${f(thieu * 100) / 100}" transform="translate(0 2) rotate(-20) scale(${f((1 - khep) * 112) / 100})">${KEO_THIEU}</g>` : keo > 0.02 ? `<g transform="translate(0 ${f(2 - 190 * tung)}) rotate(${f(-20 + 360 * len(ta, 3.05, 0.67))}) scale(${f(keo * 112) / 100})">${vien(M.hong)}</g>` : '', 247, mu ? 0 : 1))
        // Kẹo lấp lánh.
        let s = ''; if (co && ta > XOE && k > 0.5) { s += toe(X, Y, 120, 178, (ta - XOE - 0.03) / 0.5, VANG, 11, 9, -90); [[-104, -112, 30, 0], [112, -96, 36, 1.6], [122, 34, 24, 3.1], [-10, -176, 24, 4.4]].forEach(([a, b, c, o]) => { s += sao(X + a, Y + b - 40 * tung, c * kep((ta - XOE - 0.15) / 0.3) * (0.55 + 0.45 * S(ta * 4.4 + o)) * k, VANG) }) } viet(sang, s)
      }
    },
  })
  Object.assign(CANH, { 有: coKhong(1), 没: coKhong(0) })

  /* ================= 真: quả nào là táo thật? ================= */
  const TAO_CAN = outline([[0, -82, 0.6], [22, -92], [44, -82], [54, -56], [47, -26], [29, -4], [12, 0], [0, -4, 0.8], [-13, 0], [-31, -5], [-43, -19, 0.6], [-36, -24, 0.2], [-27, -30], [-31, -40, 0.2], [-24, -50], [-30, -60, 0.2], [-25, -70], [-35, -79, 0.2], [-38, -86, 0.4], [-21, -91]])
  const RUOT = 'M-43-19L-36-24Q-24-28-31-40Q-19-50-30-60Q-20-70-35-79L-38-88'
  Object.assign(DO_THEM, {
    /** Vết cắn ở má trái quả táo, hiện từ giây a. Dáng thân đổi bằng TAO_CAN trong cảnh. */
    vetcan: (k, a) => [{ lop: 'ao', thu: 0, goc: [-34, -50], ve: vach(RUOT, '#e5cf8e', 21) + vach(RUOT, '#fdf6dc', 16), sang: (t) => (t >= +a ? 1 : 0) }],
    /** Đường ráp nhựa của quả táo giả, lộ ra từ giây a. */
    rapnhua: (k, a) => [{ lop: 'ao', thu: 0, goc: [0, -46], ve: vach('M24-92Q40-46 24 0', '#8f2219', 2.6) + vach('M-46-34C-48-20-40-10-30-6', '#f3b4a6', 5), sang: (t) => kep((t - a) / 0.25) }],
  })
  const CAN1 = 1.4, CAN2 = 4.05, XA = 214, XB = 810, YT = 902
  Object.assign(CANH, {
    真: {
      lon: 5.2, dat: 792, D: 9.6, vai: { muc: { ai: 'muctinh', x: 512, them: [`mieng -39:1.35 1.05 ha ${CAN1} rang 2.45 0 3.6 ha ${CAN2 + 0.02} ngang 4.3 cuoi 4.55 ngang 4.8 cuoi 5.05 cuoito 8.6 0`] }, a: { ai: 'tao', x: XA, y: YT, lon: 0.44, them: ['rapnhua 1.5'] }, b: { ai: 'tao', x: XB, y: YT, lon: 0.44, them: [`vetcan ${CAN2}`] } },
      dien: ['0.4 muc nhin a', '1.42 muc mat chat 1.05', '1.42 a mat do 1.6', '2.5 muc nhin a', '2.6 muc mat lo 0.6', '3 muc nhin b', '3 b nhin muc', '3.95 muc mat ngu 0.25', '4.2 muc mat tron 0.5', '4.75 muc mat sao 1.5', '5 b mat vui 3.6', '5.2 a nhin b', '6.2 a mat buon 2.4', '6.3 muc mat vui 1.8', '6.3 muc nhin ta', '3.95 b mat ngu 0.4'],
      sua(the, ta, vai) {
        const p = the.muc, a = the.a, b = the.b, cam1 = khoang(ta, 0.62, 1.98, 0.3), cam2 = len(ta, 3.12, 0.35) * (1 - len(ta, 8.75, 0.4)), cao = len(ta, 4.95, 0.45) * (1 - len(ta, 8.7, 0.35))
        // Bên trái cắn hụt, bên phải cắn ngập: người ngả ra sau lấy đà rồi bập tới.
        const da1 = xung(ta, 0.95, CAN1), da2 = xung(ta, 3.5, CAN2), bap1 = xung(ta, CAN1 - 0.12, CAN1 + 0.3), bap2 = xung(ta, CAN2 - 0.12, CAN2 + 0.35)
        p.dx += -9 * cam1 + 9 * cam2 * (1 - cao) - 17 * cao + 6 * da1 - 6 * da2 - 6 * bap1 + 6 * bap2; p.rot += -7 * cam1 + 7 * cam2 * (1 - cao) + 7 * da1 - 7 * da2 - 7 * bap1 + 7 * bap2
        const ngua = khoang(ta, CAN1 + 0.1, 2.6, 0.18); p.dx += 5 * ngua; p.rot += 7 * ngua
        p.dx += 1.5 * S(ta * 52) * khoang(ta, CAN1, 2.35, 0.05) * Math.exp(-(ta - CAN1) * 1.5); p.dy -= 7 * Math.exp(-Math.max(0, ta - CAN1) * 6) * (ta > CAN1 ? S(kep((ta - CAN1) / 0.3) * PI) : 0); p.q += 0.05 * S(ta * 16) * khoang(ta, 4.25, 5, 0.1) + 0.07 * S((ta - 5) * 9) * khoang(ta, 5, 6.2, 0.2)
        // Quả giả: cộp một cái rồi rơi xuống bàn, nảy tưng tưng như bóng nhựa rỗng.
        const roi = [[1.98, 2.24, 0], [2.24, 2.62, 150], [2.62, 2.92, 84], [2.92, 3.12, 36]], am = vai.a.m, bm = vai.b.m, s = am.s; nin(am, a, ta, this.D); nin(bm, b, ta, this.D); a.nhinRot = b.nhinRot = 0
        const G1 = [306, 862], G2 = [712 + 26 * len(ta, CAN2 + 0.2, 0.25), 862]; let ax = tron(XA, G1[0], len(ta, 0.62, 0.32)), ay = tron(YT, G1[1], len(ta, 0.62, 0.32)); ax += 9 * S(ta * 60) * Math.exp(-Math.max(0, ta - CAN1) * 7) * (ta > CAN1 ? 1 : 0)
        if (ta > 1.98) { const u = kep((ta - 1.98) / 1.14); ax = tron(G1[0], XA, u); ay = YT; for (const [t0, t1, h] of roi) if (ta >= t0 && ta < t1) { const v = (ta - t0) / (t1 - t0); ay = h ? YT - 4 * h * v * (1 - v) : tron(G1[1], YT, v * v) } a.xoay = -360 * (1 - u) * len(ta, 1.98, 0.12) * (ta < 3.12 ? 1 : 0) + 9 * rung(ta, 3.12, 14, 5); a.q += 0.1 * (rung(ta, 2.24, 30, 14) + rung(ta, 2.62, 30, 14)) }
        a.dx += (ax - am.x) / s; a.dy += (ay - am.y) / s
        const k2 = len(ta, 3.12, 0.35) * (1 - len(ta, 8.75, 0.35)), Bx = tron(tron(XB, G2[0], k2), 772, cao), By = tron(tron(YT, G2[1], k2), 486, cao) - 10 * S(ta * 2.6) * cao; b.dx += (Bx - bm.x) / s; b.dy += (By - bm.y) / s; b.hien *= 1 + 0.28 * cao; b.rot += 5 * S(ta * 2.2) * cao + 6 * rung(ta, CAN2, 24, 7); b.dat = 1 - k2; a.dat = 1 - cam1
        if (ta > 5.2) a.q += 0.08 * len(ta, 6.2, 0.5) * (1 - len(ta, 8.6, 0.4))
        const g = 110, c1 = Math.min(cam1, len(ta, 0.45, 0.25)), o1 = [ax, ay - 88]; tayToi(vai, the, 'muc', 'T', [o1[0] - g, o1[1] + 14], c1, { k: 0.9, dai: 52 }); tayToi(vai, the, 'muc', 'P', [o1[0] + g - 26, o1[1] + 74], c1, { k: 0.9, dai: 40, tr: 1 })
        const o2 = [Bx, By - 88 * (1 + 0.28 * cao)], c2 = Math.min(cam2, len(ta, 2.95, 0.25)); tayToi(vai, the, 'muc', 'P', [o2[0] + tron(g, 34, cao), o2[1] + tron(14, 110, cao)], c2, { k: 0.9, dai: 52 }); tayToi(vai, the, 'muc', 'T', [o2[0] - g + 26, o2[1] + 74], c2 * (1 - cao), { k: 0.9, dai: 40, tr: 1 })
        if (cao > 0) p.tay.T = phaTay(p.tay.T, { c: [-51, -80 + 4 * S(ta * 9) * khoang(ta, 5.1, 7.6, 0.2)], k: 1 }, cao)
        // Xoa hàm ê răng.
        const xoa = khoang(ta, 2.05, 2.95, 0.22); if (xoa > 0) p.tay.T = phaTay(p.tay.T, { c: [-19 + S(ta * 16) * 2, -44], k: 1.3, dai: 52, tr: 1 }, xoa)
      },
      dung(x) {
        const dat = matDat(x, 800, '#d9b27c'), tia = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), bm = x.vai.b.m, laA = x.vai.a.m.mon.find((q) => q.goc[1] === -92), vetBong = bm.mon.find((q) => q.lop === 'than' && q.goc[0] === -34), G0 = NHAN_VAT.tao.than.D
        x.vai.muc.m.g.before(tia); if (laA) laA.dong = () => 'scale(-1 1)' // lá quả bên trái ngả ra ngoài cho khỏi che mặt mực
        if (vetBong) vetBong.dong = (t) => (t >= CAN2 ? 'scale(0)' : '')
        return (ta, the, { hien }) => {
          const h = kep(hien), d = ta >= CAN2 ? TAO_CAN : G0; doiDang(bm, d); bm.D = d; dat(h)
          const k = len(ta, 5, 0.4) * (1 - len(ta, 8.7, 0.35)), [X, Y] = bm.raSan(the.b, [0, -46]); let s = ''
          if (k > 0.02) { s = `<g transform="translate(${f(X)} ${f(Y)}) scale(${f(k * 100) / 100})">${cham(0, 0, 160, '#f8e4a6')}<g transform="rotate(${f(ta * 16)})">${Array.from({ length: 12 }, (_, i) => mien(`M-11-140L0 ${f(-208 - 12 * S(ta * 4 + i * 2))}L11-140Z`, VANG, `transform="rotate(${i * 30})"`)).join('')}</g></g>` } viet(tia, s)
          let t = ''; const A = x.vai.a.m.raSan(the.a, [20, -50])
          t += toe(A[0] + 20, A[1] - 30, 60, 150, (ta - CAN1) / 0.42, M.muc, 10, 6, -150, 130) + [2.24, 2.62, 2.92].map((t0, i) => toe(XA + 60 - i * 26, YT + 4, 46, 86 - i * 12, (ta - t0) / 0.26, '#8d6a3c', 7, 4, -165, 150)).join('')
          const u = (ta - CAN2) / 0.75; if (u > 0 && u < 1) for (let i = 0; i < 11; i++) { const g = -2.95 + i * 0.27, v = 210 + 90 * Math.abs(S(i * 2.3)); t += giotNho(640 + C(g) * v * u, 700 + S(g) * v * 1.25 * u + 330 * u * u, (13 + 6 * S(i * 1.7)) * kep((1 - u) / 0.25), i % 3 ? '#f4d98a' : M.trang, 0) }
          if (k > 0.3) [[-126, -96, 26, 0], [128, -60, 32, 2], [96, 96, 22, 4]].forEach(([a, b, c, o]) => { t += sao(X + a, Y + b, c * k * (0.55 + 0.45 * S(ta * 4.6 + o)), M.trang) }); viet(tr, t)
        }
      },
    },
  })

  /* ================= 满 空: cùng cái cốc, cùng con mực ================= */
  const NUOC = '#6fb3d8', NUOC_NHAT = '#b4dbee', TC = -64
  Object.assign(NHAN_VAT, {
    coclon: vat('Cốc thuỷ tinh to', 114, 128, goc([[-57, -128, 3], [57, -128, 3], [44, 0, 10], [-44, 0, 10]]), { x: 15, y: -50, to: 1.75 }, () => [
      { lop: 'ao', thu: 0, goc: [0, 0], ve: mien('M-70-9Q0-4 70-9V10H-70Z', '#b3cbd1') }, { lop: 'than', thu: 0, goc: [0, -128], ve: E(0, -127.5, 56.5, 7.5, '#f0f6f5') + E(0, -127, 51, 5, '#c4d8db') },
    ], { mau: { mau: '#dbe8e8' }, mauMat: M.muc }),
  })
  const rongCoc = (y) => 44 + (13 * -y) / 128
  /** Bình rót nước men trắng, tâm (0, 0), miệng rót ở (88, -66). */
  const BINH = vach('M-50-46C-112-52-112 44-56 44', GIAY, 27) + vach('M-50-46C-112-52-112 44-56 44', M.cham, 15) + mien(outline([[-50, -72, 0.4], [0, -66], [40, -72, 0.6], [88, -72, 0.3], [84, -60, 0.5], [58, -30], [66, 32], [52, 80, 0.5], [0, 86], [-52, 80, 0.5], [-66, 32], [-54, -30]]), M.trang, vienGiay(8)) + mien('M-65 14Q0 24 65 14L66 36Q0 46-66 36Z', M.cham) + vach('M-50-70Q0-64 40-70', M.cham, 7)
  const COC = { lon: 3.55, dat: 890, XC: 652, vai: { muc: { ai: 'muctinh', x: 248, lon: 4.65 / 3.55 }, coc: { ai: 'coclon', x: 652 } } }
  const nenCoc = (x) => { const dat = matDat(x, 760), sang = x.el(x.vai.coc.m.gThan, 'g'); sang.innerHTML = vach('M-44-108L-37-46', M.trang, 6) + vach('M-34.500-32L-33.500-24', M.trang, 6); return (h) => { dat(h); sang.style.opacity = h } }
  const TRAN = 5.7
  Object.assign(CANH, {
    满: {
      ...COC, D: 9.4,
      dien: ['0.5 muc nhin coc', '0.9 coc nhin len', '1.6 coc nhin ta', '2.4 coc mat vui 1.1', '2.6 muc nhin ta', '2.7 muc mat vui 1.1', '3.9 muc nhin coc', '4.35 coc nhin len', '4.5 coc mat tron 1.15', '4.75 muc mat tron 0.9', `${TRAN} coc mat chat 0.65`, `${TRAN + 0.12} muc giatminh`, `${TRAN + 0.15} muc mat hoang 1.2`, '6.35 coc nhin ta', '6.35 coc mat lo 2.4', '7.6 muc nhin ta', '7.7 coc nhun 1.5'],
      /** Mặt nước (đơn vị của cốc) và độ phồng trên miệng. */
      muc: (t) => khoa(t, [[1, -9], [1.25, -14], [4.5, -126]]), phong: (t) => 15 * len(t, 4.35, 0.75) * (1 - 0.72 * len(t, TRAN, 0.25)), rot: (t) => khoang(t, 1, 6.35, 0.2),
      cam: (t) => len(t, 0.42, 0.4) * (1 - len(t, 7.3, 0.5)), binh(t) { const c = this.cam(t), r = khoang(t, 0.86, 6.5, 0.3); return { x: tron(318, 452, c), y: tron(620, 262, c) - 6 * S(t * 2) * c + 10 * r, g: 40 * r + 3 * S(t * 2.3) * r, k: c } },
      sua(the, ta, vai) {
        const p = the.muc, q = the.coc; nin(vai.coc.m, q, ta, this.D); q.nhinRot = 0; const b = this.binh(ta), a = ((b.g + 180) * PI) / 180; tayToi(vai, the, 'muc', 'P', [b.x + C(a) * 96, b.y + S(a) * 96 + 4], len(b.k, 0.05, 0.4), { k: 0.55, dai: 60 }); p.rot -= 4 * khoang(ta, 0.9, 6.3, 0.3)
        // Nín thở cho nước khỏi tràn: run nhẹ, căng tròn; tràn rồi thì no kềnh.
        const nin1 = khoang(ta, 4.5, TRAN, 0.2); q.dx += 0.5 * S(ta * 46) * nin1; q.q += -0.035 * nin1 + 0.06 * rung(ta, TRAN, 16, 4) + 0.03 * S(ta * 2.6) * khoang(ta, 6.4, 8.8, 0.4); q.gy *= 0.8
        const v = khoang(ta, 6, 7.5, 0.3); if (v > 0) p.tay.T = phaTay(p.tay.T, { c: [-47, -78 + 3 * S(ta * 15)], k: 1 }, v)
      },
      dung(x) {
        const m = x.vai.coc.m, nen = nenCoc(x), vung = x.el(x.sau, 'g'), nuoc = x.el(m.gAo, 'g'), mat = x.el(m.gThan, 'g'), dong = x.el(x.truoc, 'g'), binh = x.el(x.truoc, 'g'); m.gAo.prepend(nuoc); binh.innerHTML = BINH; x.vai.muc.m.g.before(binh)
        const XC = this.XC, s = this.lon
        return (ta, the, { hien }) => {
          const h = kep(hien), y = this.muc(ta) * h, ph = this.phong(ta) * h, r = this.rot(ta), B = this.binh(ta), w = rongCoc(y), dao = 2.2 * r + 5 * rung(ta, TRAN, 9, 2); nen(h); binh.style.display = B.k > 0.02 && h > 0 ? '' : 'none'; tx(binh, B.x, B.y, B.g, kep(B.k * 1.4) * h)
          const co = kep((ta - 0.98) / 0.2) * h, a = (B.g * PI) / 180, mx = B.x + C(a) * 86 + S(a) * 66, my = B.y + S(a) * 86 - C(a) * 66, lx = (mx + 46 - XC) / s
          let d = `M-70 8L-70 ${f(y)}`; for (let i = 0; i <= 12; i++) { const X = -w + (i * w) / 6; d += `L${f(X)} ${f(y + S(i * 0.9 + ta * 7) * dao * 0.5)}` }
          let n = co > 0 ? mien(d + 'L70 8Z', NUOC) + E(0, y, w, 5.5, NUOC_NHAT) : ''; if (r > 0.02 && ta > 1.02) n += mien(`M${f(lx - 5 * r)} -140L${f(lx + 5 * r)} -140L${f(lx + (6.5 + S(ta * 21)) * r)} ${f(y + 10)}L${f(lx - (6.5 + S(ta * 17)) * r)} ${f(y + 10)}Z`, NUOC_NHAT)
          for (let i = 0; i < 6; i++) { const u = (ta * 0.8 + i * 0.37) % 1; if (r > 0.3 && y < -26) n += cham(f(lx + ((i * 13) % 40) - 20 + S(ta * 4 + i) * 2), f(tron(-12, y + 6, u)), f(2.8 * S(u * PI)), NUOC_NHAT) } viet(nuoc, n)
          // Nước phồng cong trên miệng cốc.
          viet(mat, ph > 0.3 ? mien(`M-56-127.500C-50 ${f(-128 - ph * 1.3)} 50 ${f(-128 - ph * 1.3)} 56-127.500Q0-119-56-127.500Z`, NUOC) + vach(`M-38 ${f(-129 - ph * 0.55)}Q-20 ${f(-129 - ph * 0.9)} 2 ${f(-129 - ph * 0.92)}`, NUOC_NHAT, 3.4) : '')
          // Dòng rót ngoài miệng cốc, rồi hai dòng tràn bên thành cốc.
          let g = ''; const yt = 890 - 127 * s, x1 = XC + lx * s; if (r > 0.02 && ta > 0.98) { const rw = 15 * r, cu = kep((ta - 0.98) / 0.12); g += mien(`M${f(mx - 4)} ${f(my - 9 * r)}Q${f(x1 + rw)} ${f(my - 4)} ${f(x1 + rw)} ${f(tron(my, yt, cu))}H${f(x1 - rw)}Q${f(x1 - rw)} ${f(my + 26)} ${f(mx - 8)} ${f(my + 13 * r)}Z`, NUOC_NHAT) }
          const tr = kep((ta - TRAN) / 0.35), nho = len(ta, 6.9, 1.5), ra = (1 - nho) * h; if (tr > 0 && ra > 0.02) for (const z of [-1, 1]) {
            // Mỗi bên một dòng: tràn khỏi miệng thành cái bướu, chảy men thành cốc, bề dày uốn lượn theo giờ, xuống đất thì loe ra.
            const P = (u) => [XC + z * (57 - 13 * u) * s, 890 - 128 * s * (1 - u)], ng = [], tg = []
            for (let i = 0; i <= 12; i++) { const u = (tr * i) / 12, [px, py] = P(u), W = ra * (26 + 13 * S(u * 11 - ta * 9 + z) + 16 * Math.exp(-((u / 0.09) ** 2)) + 22 * kep((u - 0.86) / 0.14)), V = ra * (15 + 9 * S(u * 8 - ta * 7)); ng.push([px + z * W, py]); tg.unshift([px - z * V, py]) }
            const [ex, ey] = P(tr); g += mien(outline([[P(0)[0] - z * 44 * ra, P(0)[1] - 7, 0.6], [P(0)[0] + z * 14 * ra, P(0)[1] - 13 * ra], ...ng, [ex + z * 6 * ra, ey + 12], ...tg]), '#5a9fca') + vach(ng.slice(1, -2).map(([px, py], i) => `${i ? 'L' : 'M'}${f(px - z * 15 * ra)} ${f(py)}`).join(''), NUOC_NHAT, f(7 * ra))
          }
          // Vài vệt chảy trước mặt cốc.
          if (ra > 0.02) for (const [X, t0, L] of [[-122, 0.05, 210], [96, 0.2, 280], [10, 0.4, 90]]) { const u = len(ta, TRAN + t0, 0.5); if (u > 0) g += vach(`M${XC + X} ${f(yt + 12)}Q${f(XC + X + 5 * S(ta * 8 + X))} ${f(yt + 12 + L * u * 0.5)} ${f(XC + X * 0.95)} ${f(yt + 14 + L * u)}`, '#5a9fca', f(20 * ra)) + cham(f(XC + X * 0.95), f(yt + 14 + L * u), f(14 * ra), '#5a9fca') }
          const b0 = (ta - TRAN) / 0.6; if (b0 > 0 && b0 < 1) for (let i = 0; i < 8; i++) { const z = i % 2 ? 1 : -1, v = 50 + i * 14; g += giotNho(XC + z * (190 + v * b0), yt - 20 - 150 * b0 * (1 - 0.1 * i) + 330 * b0 * b0, 17 * kep((1 - b0) / 0.3), '#5a9fca', 0) }
          // Ợ một cái: hai bọt nước bay lên.
          for (const [t0, dx] of [[7.7, -14], [7.95, 26]]) { const u = (ta - t0) / 1; if (u > 0 && u < 1) g += `<circle cx="${f(XC + dx + 10 * S(u * 9))}" cy="${f(yt - 20 - 170 * u)}" r="${f(20 * kep(u / 0.2) * (u > 0.93 ? 1.3 : 1))}" fill="${NUOC_NHAT}" fill-opacity=".6" stroke="${NUOC}" stroke-width="5"/>` } viet(dong, g)
          const v = len(ta, TRAN + 0.3, 1.5) * h; viet(vung, v > 0.01 ? E(XC, 896, 160 + 172 * v, 14 + 26 * v, NUOC) + E(XC - 60, 890 + 14 * v, 90 * v, 6 * v, NUOC_NHAT) : '')
        }
      },
    },
    空: {
      ...COC, D: 9.7,
      dien: ['0.4 muc nhin coc', '0.9 coc mat tron 0.7', '1.75 coc mat xoay 1.7', '3.55 coc mat chat 1.05', '3.5 muc nhin phai', '4.75 muc nhin phai', '4.7 coc nhin trai', '5.05 muc mat tron 1', '6.15 muc giatminh', '6.2 muc mat hoang 0.7', '6.95 coc nhin trai', '7.75 muc nhin ta', '7.8 coc nhin ta', '7.85 muc mat do 1', '8.75 coc nhin muc'],
      /** Tâm cốc và góc quay: đứng, dốc ngược, rồi quay miệng về phía mực cho nó ngó. */
      coc: (t) => { const y0 = 890 + TC * 3.55, lac = khoang(t, 1.75, 3.2, 0.1); return [khoa(t, [[0.75, 652], [1.55, 648], [4.6, 648], [5.05, 690], [6.75, 690], [7.25, 652]]) + 9 * S(t * 11) * lac, khoa(t, [[0.75, y0], [1.2, 500], [4.6, 500], [5.05, 640], [6.75, 640], [7.25, y0]]) - 62 * S(t * 15) * lac, khoa(t, [[0.95, 0], [1.55, 180], [4.55, 180], [5.05, 270], [6.75, 270], [7.3, 360]])] },
      VO: [3.55, 3.9, 4.25],
      sua(the, ta, vai) {
        const p = the.muc, q = the.coc, m = vai.coc.m; nin(m, q, ta, this.D); q.nhinRot = 0; let [X, Y, g] = this.coc(ta); const vo = this.VO.reduce((a, t0) => a + rung(ta, t0, 24, 9), 0); Y += 26 * vo
        q.xoay = g >= 360 ? 0 : g; q.dx += (X - m.x) / m.s; q.dy += (Y - (m.y + TC * m.s)) / m.s; q.q += 0.1 * vo; q.dat = khoa(ta, [[0.75, 1], [1.2, 0.35], [6.8, 0.35], [7.25, 1]]); if (Math.abs(((g + 180) % 360) - 180) > 5) { const a = (-g * PI) / 180, [u, v] = [q.gx, q.gy]; q.gx = u * C(a) - v * S(a); q.gy = u * S(a) + v * C(a) }
        const giu = khoang(ta, 0.45, 7.35, 0.3), dau = this.VO.reduce((a, t0) => a + xung(ta, t0 - 0.22, t0 + 0.1), 0), v = khoang(ta, 3.25, 4.5, 0.2), ngang = khoang(ta, 4.7, 7.1, 0.35), sat = this.coc(ta)
        // Tay phải giữ cốc; lúc vỗ thì vươn lên đáy cốc (đang ở trên) mà vỗ.
        const A = [sat[0] - 172, sat[1] - 20], B = [sat[0] - 40, sat[1] - 250 - 90 * dau + 10], N = [sat[0] - 130, sat[1] - 184]; tayToi(vai, the, 'muc', 'P', [tron(tron(A[0], B[0], v), N[0], ngang), tron(tron(A[1], B[1], v), N[1], ngang)], giu, { k: tron(0.7, 0.35, v), dai: 62 })
        tayToi(vai, the, 'muc', 'T', [tron(sat[0] - 184, sat[0] - 130, ngang), tron(sat[1] + 206, sat[1] + 178, ngang)], giu, { k: -0.12, dai: 52, tr: 1 })
        p.dy -= 5 * Math.abs(S(ta * 15 + 0.5)) * khoang(ta, 1.75, 3.2, 0.12); p.rot += 5 * khoang(ta, 0.6, 4.5, 0.3)
        // Ngó tận vào miệng cốc.
        const ngo = khoang(ta, 4.95, 6.18, 0.3); p.dx += 8 * ngo; p.rot += 5 * ngo; p.gx = tron(p.gx, 1.25, ngo); p.gy = tron(p.gy, 0.1, ngo); const bat = len(ta, 6.18, 0.2) * (1 - len(ta, 7.2, 0.5)); p.rot -= 9 * bat; p.dx -= 6 * bat
        if (ta > 6.3 && ta < 7.75) { const [a, b] = this.ruoi(ta), k = khoang(ta, 6.3, 7.75, 0.15), n = (x, m1, y) => { const d = Math.hypot(x, y) || 1; return [x / d, y / d] }, [u, w] = n(a - 250, 0, b - 660), [u2, w2] = n(a - 652, 0, b - 700); p.gx = tron(p.gx, u, k); p.gy = tron(p.gy, w, k); if (ta > 7.25) { q.gx = u2; q.gy = w2 } }
        const nv = khoang(ta, 7.8, 9.05, 0.28); for (const t of 'TP') p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * 41, -54], k: 1, dai: 46 }, nv); p.q -= 0.04 * nv
      },
      /** Đường con ruồi bay từ trong cốc ra. */
      ruoi: (t) => [khoa(t, [[5.75, 640], [6.12, 470], [6.5, 392], [6.95, 470], [7.4, 640], [7.9, 800], [8.5, 900], [9.1, 800]]) + 18 * S(t * 9), khoa(t, [[5.75, 650], [6.12, 640], [6.5, 420], [6.95, 250], [7.4, 330], [7.9, 210], [8.5, 170], [9.1, -80]]) + 16 * S(t * 12)],
      dung(x) {
        const nen = nenCoc(x), g = x.el(x.truoc, 'g'), XC = this.XC
        return (ta, the, { hien }) => {
          nen(kep(hien)); let s = this.VO.map((t0) => toe(this.coc(t0)[0] - 20, this.coc(t0)[1] - 236, 70, 128, (ta - t0) / 0.3, M.muc, 9, 5, -150, 120)).join('')
          // Vạch lắc hai bên cốc, và chẳng có giọt nào rơi.
          const l = khoang(ta, 1.8, 3.2, 0.12); if (l > 0.02) { const [X, Y] = [XC - 4, 500]; for (const z of [-1, 1]) for (const [a, b] of [[238, 90], [272, 56]]) s += vach(`M${f(X + z * a)} ${Y - b}Q${f(X + z * (a + 18))} ${Y} ${f(X + z * a)} ${Y + b}`, '#a8977a', f(9 * l * (0.6 + 0.4 * S(ta * 15 + b)))) }
          if (ta > 5.9) { const [a, b] = this.ruoi(ta), [c] = this.ruoi(ta + 0.03), k = 1.5 * kep((ta - 5.9) / 0.2); s += c >= a ? ruoi(a, b, ta, k, 0) : `<g transform="translate(${f(2 * a)} 0) scale(-1 1)">${ruoi(a, b, ta, k, 0)}</g>` } viet(g, s)
        }
      },
    },
  })

  /* ================= 够 缺: ba con mực, ba cái đĩa, khác nhau ở cái bánh thứ ba ================= */
  const R1 = 74, HAT = [[-48, -22, 30], [-30, -48, -40], [-52, 14, 80], [-30, 44, 20], [-8, -54, 10], [-9, 52, 60], [22, -48, 40], [46, -24, -20], [52, 10, 70], [36, 38, -30], [12, 55, 15]], MAU_HAT = [M.nghe, M.trang, '#7fc0b4']
  /** Bánh vòng sô-cô-la, tâm (0, 0). nua: -1 nửa trái, 1 nửa phải, 0 cả cái. */
  const donut = (nua = 0) => {
    const v = (R, r) => (n) => `M0 ${-R}A${R} ${R} 0 0 ${n < 0 ? 0 : 1} 0 ${R}L0 ${r}A${r} ${r} 0 0 ${n < 0 ? 1 : 0} 0 ${-r}Z`, ds = nua ? [nua] : [-1, 1], o = v(R1, 21), k = v(R1 - 9, 29)
    return ds.map((n) => mien(o(n), '#dca45a', vienGiay(8))).join('') + ds.map((n) => mien(o(n), '#dca45a') + mien(k(n), '#7a4a2c')).join('') + HAT.filter(([x]) => !nua || x * nua > 0).map(([x, y, g], i) => vach('M-5 0H5', MAU_HAT[i % 3], 6.5, `transform="translate(${x} ${y}) rotate(${g})"`)).join('')
  }
  /** Bánh nguyên hoặc đã cắn một miếng (khoét hẳn, nhìn thấy phía sau). */
  const donutCan = (can) => { if (!can) return donut(0); const id = maId('dc'); return DC[1] ??= `<mask id="${id}"><path d="M-120-120H120V120H-120Z" fill="#fff"/>${[[56, -66, 26], [80, -40, 24], [32, -86, 22]].map(([x, y, r]) => cham(x, y, r, '#000')).join('')}</mask><g mask="url(#${id})">${donut(0)}</g>` }, DC = {}
  const NET_DUT = `<circle r="${R1 - 3}" fill="none" stroke="${M.son}" stroke-width="12" stroke-dasharray="24 16.400" stroke-linecap="round"/><circle r="22" fill="none" stroke="${M.son}" stroke-width="8" stroke-dasharray="13 14.600" stroke-linecap="round"/>`
  /** Đầu tua giơ "ngón cái": một nắm tròn với một thuỳ tròn dựng lên, tâm nắm (0, 0). s: -1 là soi gương. */
  const ngonCai = (s = 1) => { const n = 'M-10-8C-15-26-12-42-6-54', c = 'M-6 8L-44 62'; return `<g transform="scale(${s} 1)">${vach(n, GIAY, 42) + vach(c, GIAY, 38) + E(4, 4, 42, 36, GIAY) + vach(n, M.muc, 30) + vach(c, M.muc, 26) + E(4, 4, 36, 30, M.muc) + vach('M-9-20Q8-26 24-14', '#5b5348', 4.5)}</g>` }
  const XB3 = [196, 512, 828], YD = 884, ROI3 = [0.72, 0.98, 1.24], YB3 = YD - 70
  const BA_BAN = { lon: 4.1, dat: 800, vai: Object.fromEntries(XB3.map((x, i) => ['abc'[i], { ai: 'muctinh', x, the: { T: 'ep', P: 'ep' } }])) }
  /** Đĩa, bánh rơi xuống đĩa, số đếm trên đầu. co(i): đĩa i có bánh hay không. */
  const banBa = (x, co) => {
    const dat = matDat(x, 742), dia = XB3.map((X) => { const g = x.el(x.truoc, 'g'); g.innerHTML = E(0, 9, 86, 17, '#c4b48f') + E(0, 4, 122, 27, '#c9bda3') + E(0, 0, 122, 26, M.trang) + `<ellipse rx="110" ry="20" fill="none" stroke="${M.lam}" stroke-width="5"/>`; return [g, X] }), dut = x.el(x.truoc, 'g'), banh = XB3.map(() => x.el(x.truoc, 'g')), so = x.el(x.truoc, 'g')
    return { banh, dut, ve(ta, h, cho) {
      dat(h); for (const [g, X] of dia) tx(g, X, YD, 0, h, h)
      XB3.forEach((X, i) => { if (!co(i)) return; const u = (ta - ROI3[i]) / 0.36, v = ta - ROI3[i] - 0.36, g = banh[i], c = cho(i); g.style.display = u > 0 && h > 0 ? '' : 'none'; if (u <= 0) return; tx(g, X + c[0], (u < 1 ? tron(-100, YB3, u * u) : YB3 - 34 * Math.exp(-v * 7) * Math.abs(S(v * 11))) + c[1], c[2] ?? 0, h * (c[3] ?? 1)) })
      viet(so, XB3.map((X, i) => { const z = co(i) ? Math.min(nay((ta - ROI3[i] - 0.36) / 0.3), 1 - muot((ta - 3) / 0.25)) : 0; return z > 0.01 ? `<text transform="translate(${X} ${f(300 - 5 * S(ta * 3 + i))}) scale(${f(z * 100) / 100})" text-anchor="middle" font-size="128" fill="${M.ngoc}">${i + 1}</text>` : '' }).join(''))
    } }
  }
  Object.assign(CANH, {
    够: {
      ...BA_BAN, D: 8.6,
      dien: [...'abc'].flatMap((k, i) => [`0.55 ${k} nhin len`, `${ROI3[i] + 0.3} ${k} nhin xuong`, `${ROI3[i] + 0.42} ${k} mat tron 0.5`, `${ROI3[i] + 0.4} ${k} nhun`, `2.2 ${k} nhin ${['b', 'c', 'b'][i]}`, `3.1 ${k} nhin xuong`, `3.75 ${k} nhin ta`, `3.95 ${k} mat vui 1.9`, `4 ${k} nhay 2 18`, `6 ${k} nhin xuong`, `6.35 ${k} mat vui 1.6`]).concat('2.7 b nhin a'),
      cho: (t) => { const c = len(t, 3.15, 0.35), m = khoang(t, 6, 7.9, 0.3), het = len(t, 7.95, 0.3); return [tron(-82 * c, -6, m) * (1 - het), tron(-70 * c, -92, m) * (1 - het) - 26 * xung(t, 3.95, 4.5) * c, -8 * c, 1 - 0.12 * c] },
      sua(the, ta, vai) { const c = this.cho(ta), k = khoang(ta, 2.95, 8, 0.25), g = khoang(ta, 3.75, 5.95, 0.25), m = khoang(ta, 6.05, 7.85, 0.3); XB3.forEach((X, i) => { const t = 'abc'[i], p = the[t]; p.nhinRot *= 0.6; tayToi(vai, the, t, 'T', [X + c[0] - 46, YB3 + c[1] + 36], k, { k: 0.8 }); tayToi(vai, the, t, 'P', [X + 114, 612 + p.dy * 3.4], g, { k: 0.8, dai: 48 }); tayToi(vai, the, t, 'P', [X + 58, YB3 + c[1] + 40], m, { k: 0.8 }); p.q += 0.035 * S((ta - 6.4) * 17) * khoang(ta, 6.4, 7.7, 0.15); p.gy *= 1 - 0.4 * m }) },
      dung(x) {
        const b = banBa(x, () => 1), cai = XB3.map(() => { const g = x.el(x.truoc, 'g'); g.innerHTML = ngonCai(1); return g }), vun = x.el(x.truoc, 'g'); for (const g of b.banh) g.innerHTML = '<g></g>'
        return (ta, the, { hien }) => {
          const h = kep(hien), can = ta > 6.42 ? 1 : 0; b.ve(ta, h, () => this.cho(ta)); for (const g of b.banh) viet(g, donutCan(can)); const z = Math.min(nay((ta - 3.92) / 0.28), 1 - muot((ta - 5.6) / 0.25))
          XB3.forEach((X, i) => { const g = cai[i]; g.style.display = z > 0.02 ? '' : 'none'; if (z > 0.02) { const p = the['abc'[i]]; tx(g, X + 126, 592 + p.dy * 3.4 - 10 * xung(ta, 4.9, 5.2), -8 + 14 * xung(ta, 3.95, 4.25), z) } })
          let s = ''; const u = (ta - 6.42) / 0.5; if (u > 0 && u < 1) XB3.forEach((X) => { for (let i = 0; i < 5; i++) s += cham(f(X + 40 + (i * 22 - 30) * u), f(680 - 60 * u + 240 * u * u + i * 4), f(7 * (1 - u)), i % 2 ? '#7a4a2c' : '#dca45a') }); viet(vun, s)
        }
      },
    },
    缺: {
      ...BA_BAN, D: 10,
      dien: [...'ab'].flatMap((k, i) => [`0.55 ${k} nhin len`, `${ROI3[i] + 0.3} ${k} nhin xuong`, `${ROI3[i] + 0.42} ${k} mat tron 0.5`, `${ROI3[i] + 0.4} ${k} nhun`, `2.4 ${k} mat vui 0.9`, `${3.7 + i * 0.12} ${k} nhin c`, `${3.85 + i * 0.12} ${k} mat tron 0.5`, `${4.55 + i * 0.05} ${k} nhin ${['b', 'a'][i]}`, `5 ${k} gat`, `5.45 ${k} nhin xuong`, `5.95 ${k} nhin c`, `7.35 ${k} mat vui 1.8`, `8.8 ${k} nhin ta`]).concat('0.55 c nhin len', '1.5 c nhin xuong', '2.35 c nhin len', '3 c nhin xuong', '3.05 c mat buon 2.95', '6 c nhin trai', '6 c mat tron 0.6', '6.7 c nhin xuong', '6.7 c mat long 0.85', '7.5 c nhin ta', '7.55 c mat vui 1.7', '7.6 c nhay 2 18'),
      BE: 5.7, // giây bẻ đôi bánh
      bay: (t, i) => muot((t - 5.92 - i * 0.16) / 0.62),
      sua(the, ta, vai) {
        const b = khoang(ta, 5.3, 6.2, 0.25), q = the.c, x1 = khoang(ta, 3, 6, 0.4); q.q += 0.11 * x1; q.rot -= 3 * x1; for (const t of 'abc') the[t].nhinRot *= 0.6
        const keo = len(ta, this.BE, 0.18); XB3.slice(0, 2).forEach((X, i) => { const t = 'ab'[i], y = YB3 + 6 - 40 * b; tayToi(vai, the, t, 'T', [X - 68 - 16 * keo, y], b, { k: 0.8 }); tayToi(vai, the, t, 'P', [X + 68 + 16 * keo, y], b, { k: 0.8 }); the[t].q += 0.05 * rung(ta, this.BE, 20, 7) })
        const c = khoang(ta, 7.55, 9, 0.3); tayToi(vai, the, 'c', 'T', [XB3[2] - 104, 560], c, { k: 0.9 }); tayToi(vai, the, 'c', 'P', [XB3[2] + 104, 560], c, { k: 0.9 })
      },
      dung(x) {
        const b = banBa(x, (i) => i < 2), nua = [0, 1].map(() => x.el(x.truoc, 'g')), sac = nhapDo(1.12, 6.3), g = x.el(x.truoc, 'g'); b.dut.innerHTML = NET_DUT; nua[0].innerHTML = donut(-1); nua[1].innerHTML = donut(1); const con = [donut(1), donut(-1)], ca = donut(0)
        return (ta, the, { hien }) => {
          const h = kep(hien), be = ta >= this.BE, k = len(ta, this.BE, 0.18), nang = -40 * khoang(ta, 5.3, 6.2, 0.25), tr = len(ta, 6.3, 0.35); b.ve(ta, h, (i) => [be ? (i ? -1 : 1) * tron(16 * k, 0, tr) : 0, nang]); b.banh.forEach((e, i) => i < 2 && viet(e, be ? con[i] : ca))
          b.dut.style.opacity = f(sac(ta) * 100) / 100; tx(b.dut, XB3[2], YB3 + 2, ta * 9, h)
          nua.forEach((e, i) => { e.style.display = be && h > 0 ? '' : 'none'; if (!be) return; const u = this.bay(ta, i), s = i ? 1 : -1; tx(e, tron(XB3[i] + s * 16 * k, XB3[2] + s * 2 * (1 - tr), u), YB3 + tron(nang, 0, u) - (i ? 150 : 230) * S(u * PI) - 12 * Math.abs(rung(ta, 6.62 + i * 0.16, 14, 6)), s * -360 * u * (u < 1 ? 1 : 0), h) })
          viet(g, [0, 1].map((i) => toe(XB3[i], YB3 - 40, 88, 124, (ta - this.BE) / 0.3, '#a5713c', 8, 5, -150, 120)).join('') + (ta > 7 ? [[-96, -70, 22, 0], [98, -60, 26, 2]].map(([a, c, r, o]) => sao(XB3[2] + a, YB3 + c, r * khoang(ta, 7, 9.3, 0.3) * (0.55 + 0.45 * S(ta * 5 + o)), VANG)).join('') : ''))
        }
      },
    },
  })

  /* ================= 剩: nửa bát cơm bỏ lại ================= */
  const COM = outline([[-49, -69, 0.5], [-48, -84], [-34, -96], [-15, -99], [0, -92], [7, -80, 0.7], [20, -73], [33, -63, 0.5], [14, -58.5], [-20, -58], [-40, -62]])
  Object.assign(NHAN_VAT, {
    batthua: vat('Bát cơm ăn dở', 128, 92, outline([[0, -92], [40, -87.5], [62, -73, 0.8], [55, -40], [35, -13], [22, -8, 0.5], [23, 0, 0.5], [-22, 0, 0.5], [-22, -8, 0.5], [-36, -13], [-55, -41], [-62, -73, 0.8], [-40, -87.5]]), { x: 15, y: -34, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [0, -72], ve: E(0, -72.5, 60, 18, '#5b86b4') + E(0, -72, 55, 15, '#1f4166') }, { lop: 'ao', thu: 1, goc: [0, -20], ve: mien('M-70-20Q0-10 70-20V-12Q0-2-70-12Z', M.trang) },
      { ten: 'com', lop: 'than', thu: 1, goc: [-10, -66], ve: mien(COM, M.trang) + vach('M-36-80l5-3M-24-90l5 2M-10-84l5-2M-30-71l5 1M-14-72l5-3M3-70l5 2M14-65l5-1', '#cfc3aa', 2.6) },
    ], { mau: { mau: M.cham } }),
  })
  const DUA2 = vach('M0 0L226 34', '#7d4f28', 15) + vach('M6 34L232 10', '#7d4f28', 15) + vach('M0 0L64 9.600', M.nghe, 15) + vach('M6 34L68 27.600', M.nghe, 15)
  Object.assign(CANH, {
    剩: {
      lon: 3.4, dat: 930, D: 9.6, vai: { muc: { ai: 'muctinh', x: 512, y: 806, lon: 6 / 3.4}, bat: { ai: 'batthua', x: 512 } },
      dien: ['0.6 muc nhin xuong', '0.95 muc nhin ta', '1 muc mat vui 1.05', '1.15 bat nhin len', '2.15 muc nhin trai', '2.5 bat nhin trai', '3.05 bat nhay 2 26', '3 bat mat tron 1.1', '4.55 bat mat buon 1.5', '5.5 bat nhin len', '6.15 bat nhin ta', '6.5 bat mat buon 2.8'],
      di: (t) => { const u = kep((t - 2.4) / 1.5); return u * u * (1.4 - 0.4 * u) }, gan: (t) => len(t, 3.9, 1.3) * (1 - len(t, 9.1, 0.4)),
      sua(the, ta, vai) {
        const p = the.muc, b = the.bat, m = vai.muc.m, z = 1 + 0.26 * this.gan(ta); nin(vai.bat.m, b, ta, this.D); b.hien *= z; b.nhinRot *= 0.4
        // No kềnh: xoa bụng, đứng dậy, thong thả đi khỏi bàn.
        const no = khoang(ta, 0.7, 2.2, 0.3), dung1 = len(ta, 1.95, 0.35); p.q += 0.05 * no - 0.03 * dung1; p.dy -= 9 * dung1; const xoa = S(ta * 9) * 26; tayToi(vai, the, 'muc', 'P', [540 + xoa, 640 + C(ta * 9) * 9], no, { k: 1.2, dai: 52, tr: 1 })
        const X = this.di(ta); if (X > 0) { diBo(p, (-860 * X) / m.s, 1); p.rot -= 4 * kep(X * 5) } p.hien = X >= 1 ? 0 : 1; if (ta >= this.D) { p.hien = 0.02; p.dx = 0; p.dy = -10 } // hết màn: thu về một chấm sau bát để chữ chảy ra từ cái bát
        const c = khoang(ta, 6.5, 9.1, 0.5) + 0.6 * khoang(ta, 4.6, 5.5, 0.3); b.q += 0.08 * c
      },
      dung(x) {
        const m = x.vai.bat.m, ban = el(null, 'g'), com = m.mon.find((q) => q.ten === 'com').g, sac = nhapDo(1.12, 6.7), le = x.el(m.gTruoc, 'g'); m.g.before(ban); ban.innerHTML = mien('M-60 744Q512 734 1084 746V1100H-60Z', '#d9b27c') + vach('M-60 744Q512 734 1084 746', '#e6c594', 10) + `<g>${DUA2}</g>`; const dua = ban.lastChild, nen = matDat(x, 690, '#dccfae'), [hat, van] = com.children
        return (ta, the, { hien }) => {
          const h = kep(hien), g = this.gan(ta); nen(h); ban.setAttribute('transform', `translate(0 ${f(360 * (1 - h))})`); tx(dua, 762 + 34 * g, 846 - 4 * g, 0, 1 - 0.12 * g)
          const k = sac(ta); hat.style.fill = `color-mix(in srgb, ${M.son} ${Math.round(k * 100)}%, ${M.trang})`; van.style.opacity = f((1 - 0.6 * k) * 10) / 10
          // Một hạt cơm lăn từ miệng bát xuống má như giọt nước mắt.
          const u = kep((ta - 6.85) / 1.25), v = u * u * (3 - 2 * u), y = tron(-60, -27, v); viet(le, u > 0 && h > 0 ? E(tron(26, 28, v) + S(u * 7) * 1.2, y, 4.3, 6.2, M.trang, `transform="rotate(${f(18 * S(u * 9))} 26 ${f(y)})"`) : '')
        }
      },
    },
  })

  /* ================= 单: chiếc tất lẻ ================= */
  const so16 = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), pha = (a, b, u) => { const A = so16(a), B = so16(b); return '#' + A.map((v, i) => Math.round(tron(v, B[i], kep(u))).toString(16).padStart(2, '0')).join('') }
  const DOI_TAT = [[190, M.ngoc], [512, '#93679a'], [828, M.lam]], YDAY = 188, LTAT = 1.86, tenTat = (i, j) => 'ab'[j] + i
  /** Các chặng nhảy: [giây đi, giây tới, chỗ tới]. */
  const NHAY_TAT = [[1.75, 2.45, 190], [3.55, 4.25, 512], [5.2, 5.9, 770], [6.95, 7.65, 512]]
  const dayY = (X) => YDAY + 34 * (1 - ((X - 512) / 560) ** 2)
  Object.assign(CANH, {
    单: {
      lon: 3.15, dat: 938, D: 9.8, vai: { ...Object.fromEntries(DOI_TAT.flatMap(([X, m], i) => [0, 1].map((j) => [tenTat(i, j), { ai: 'tat', x: X + (j ? 32 : -70), y: 500, lon: LTAT / 3.15, mau: m, rieng: 1 }]))), tat: { x: 512 } },
      dien: ['0.9 tat nhin trai', '1.3 tat nhin phai', '2.5 tat nhin a0', '4.3 tat nhin a1', '5.95 tat nhin a2', '7.7 tat nhin xuong', '7.6 tat mat buon 2.1', ...DOI_TAT.flatMap((_, i) => { const t = NHAY_TAT[i][1]; return [`${t} a${i} nhin tat`, `${t + 0.08} b${i} nhin tat`, `${t + 0.55} a${i} nhin b${i}`, `${t + 0.6} b${i} nhin a${i}`, `${t + 0.7} a${i} mat vui 1`, `${t + 0.72} b${i} mat vui 1`, `${t + 0.85} tat mat tron 0.5`, `${t + 1.8} a${i} nhin ta`, `${t + 1.85} b${i} nhin ta`, `8.4 a${i} nhin tat`, `8.45 b${i} nhin tat`] })],
      sua(the, ta, vai) {
        // Tất treo trên dây: đung đưa quanh cái kẹp, cả đôi cùng nhịp, lúc âu yếm thì ngả vào nhau.
        DOI_TAT.forEach((_, i) => { const t = NHAY_TAT[i][1] + 0.55, om = khoang(ta, t, t + 1.3, 0.3); for (const j of [0, 1]) { const k = tenTat(i, j), p = the[k], m = vai[k].m; p.nhinRot = 0; p.dat = 0; p.hien = Math.max(0, Math.min(nay((ta - 0.25 - i * 0.12 - j * 0.05) / 0.4), nay((this.D - 0.4 - ta) / 0.3))); p.rot = 2.2 * S(ta * 1.7 + i * 0.8) + (j ? 5 : -5) * om; const g = m.raSan(p, [-8, -119]); p.dx += (m.x - 14 - g[0]) / m.s; p.dy += (dayY(m.x - 14) + 4 - g[1]) / m.s } })
        const p = the.tat, m = vai.tat.m; let X = 512; p.nhinRot *= 0.5
        for (const [a, b, den] of NHAY_TAT) { const u = kep((ta - a) / (b - a)), tu = X; if (u <= 0) break; X = tron(tu, den, u); if (u < 1) { const v = Math.abs(S(u * 2 * PI)); p.dy -= 21 * v; p.q += 0.09 * (0.5 - v); p.rot += 7 * Math.sign(den - tu) * S(u * PI) } else p.q += 0.07 * rung(ta, b, 18, 6) }
        // Tới nơi thì nhún hai cái, rướn lên hỏi.
        p.dx += (X - m.x) / m.s; for (let i = 0; i < 3; i++) { const t = NHAY_TAT[i][1] + 0.15; p.dy -= 9 * Math.abs(S(((ta - t) * PI) / 0.3)) * khoang(ta, t, t + 0.6, 0.02) }
        const b = len(ta, 7.7, 0.6) * (1 - len(ta, 9.35, 0.3)); p.q += 0.1 * b; p.rot += 6 * b
      },
      dung(x) {
        const dat = matDat(x, 786), day = x.el(x.sau, 'g'), kepG = x.el(x.truoc, 'g'), tim = x.el(x.truoc, 'g'), m = x.vai.tat.m, sac = nhapDo(1.12, 7.4); let cu
        for (const k in x.vai) for (const q of x.vai[k].m.mon) if (q.goc[0] === 58) { q.song = null; q.g.innerHTML = '' } // chữ này không diễn chuyện tất thủng
        day.innerHTML = vach(`M-40 ${f(dayY(-40))}Q512 ${f(2 * dayY(512) - dayY(-40))} 1064 ${f(dayY(1064))}`, '#8d6a3c', 8)
        const TIM = 'M0 26C-40-2-32-30-14-30C-5-30 0-23 0-18C0-23 5-30 14-30C32-30 40-2 0 26Z'
        return (ta, the, { hien }) => {
          const h = kep(hien); dat(h); day.style.opacity = h; const c = pha(M.nghe, M.son, sac(ta)); if (cu !== c) m.g.style.setProperty('--muc', (cu = c))
          viet(kepG, DOI_TAT.flatMap((_, i) => [0, 1].map((j) => { const k = tenTat(i, j), q = the[k].hien, a = x.vai[k].m.x - 14; return q > 0.05 ? `<g transform="translate(${f(a)} ${f(dayY(a))}) scale(${f(kep(q) * 100) / 100})">${hop(-9, -25, 9, 27, 5, '#c98d50', vienGiay(5))}${vach('M-8 2H8', '#7d4f28', 4)}</g>` : '' })).join(''))
          viet(tim, DOI_TAT.map(([X], i) => { const t = NHAY_TAT[i][1] + 0.7, z = Math.min(nay((ta - t) / 0.3), 1 - muot((ta - t - 0.95) / 0.3)); return z > 0.01 ? `<g transform="translate(${X - 18} ${f(130 - 16 * (ta - t))}) scale(${f(z * (1 + 0.1 * S(ta * 9)) * 90) / 100})">${mien(TIM, M.hong, vienGiay(6))}</g>` : '' }).join(''))
        }
      },
    },
  })

  /* ================= 独: còn lại một mình ================= */
  const BONG = [[0.35, 'a'], [0.95, 'muc'], [1.45, 'c'], [2, 'b'], [2.55, 'muc'], [3.05, 'c']], CHO = { a: 142, b: 330, muc: 566, c: 806 }, DI = { a: [2.95, -300], b: [3.1, -480], c: [3.35, 340] }, diDuoc = (u) => u * u * (1.6 - 0.6 * u)
  Object.assign(CANH, {
    独: {
      lon: 4, dat: 852, D: 10.4, vai: { a: { ai: 'bantrai', x: 142, y: 838, lon: 1.05 }, b: { ai: 'bangai', x: 330, y: 838, lon: 1.05 }, c: { ai: 'emtrai', x: 806, y: 844, lon: 1.08 }, muc: { ai: 'muctinh', x: 566 } },
      dien: ['0.6 a nhin muc', '0.6 b nhin muc', '0.6 c nhin muc', '0.6 muc nhin a', '1 muc nhin c', '1.5 c nhin b', '1.55 muc nhin c', '2.05 b nhin muc', '2.1 muc nhin b', '2.6 muc nhin c', '1.1 muc mat vui 1', '1.2 a mat vui 0.8', '1.6 b mat vui 0.8', '2.1 c mat vui 0.8', '0.95 muc nhun', '1.45 c nhun', '2 b nhun', '2.55 muc nhun', '2.75 a nhin trai', '2.9 b nhin trai', '3.2 c nhin phai', '3.2 muc nhin trai', '3.35 muc vay T 3', '3.35 muc mat vui 0.8', '4.35 muc nhin phai', '5.1 muc nhin trai', '5.75 muc nhin ta', '5.8 muc mat buon 1.6', '9 muc nhin ta', '9 muc mat buon 1.4'],
      /** Khung rộng ra: mọi thứ thu nhỏ quanh con mực. */
      may: (t) => tron(1, 0.8, len(t, 4.3, 1.7)), Y: (t) => tron(852, 786, len(t, 4.3, 1.7)), la: (t) => [tron(1120, -120, kep((t - 6.4) / 3)), kep((t - 6.4) / 3)],
      sua(the, ta, vai) {
        const z = this.may(ta), p = the.muc, m = vai.muc.m; m.s = 3.6 * z; m.x = tron(566, 512, len(ta, 4.3, 1.7)); m.y = this.Y(ta)
        for (const k of 'abc') { const [t0, xa] = DI[k], u = kep((ta - t0) / 0.95), q = the[k]; if (u > 0) { diBo(q, (xa * diDuoc(u)) / vai[k].m.s, 1, 26); q.rot += Math.sign(xa) * 6 * kep(u * 5) } q.hien = u >= 1 ? 0 : 1; if (ta >= this.D) { q.hien = 0.02; q.dx = (512 - vai[k].m.x) / vai[k].m.s; q.dy = (690 - vai[k].m.y) / vai[k].m.s } } // hết màn: ba bạn thu về một chấm trong thân con mực còn lại
        // Đỡ rồi ném bóng.
        BONG.forEach(([t0, k], i) => { const s = i + 1 < BONG.length && CHO[BONG[i + 1][1]] < CHO[k] ? 'T' : 'P', g = xung(ta, t0 - 0.12, t0 + 0.4); the[k].tay[s] = phaTay(the[k].tay[s], { c: [phia(s) * 44, k === 'muc' ? -84 : -72], k: 0.9 }, g) })
        // Ngồi thụp xuống, thở dài.
        const ngoi = len(ta, 5.9, 0.5) * (1 - len(ta, 10, 0.3)); p.q += 0.1 * ngoi + 0.03 * S((ta - 6) * 2.2) * ngoi; p.chan = (i, [a, b]) => [a * (1 + 0.34 * ngoi), b - 1.5 * ngoi]
        const [lx, lu] = this.la(ta), k = khoang(ta, 6.9, 8.9, 0.3); if (lu > 0 && lu < 1) { p.gx = tron(p.gx, kep((lx - 512) / 260, -1, 1), k); p.gy = tron(p.gy, 0.45, k) }
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 13, -13], k: 1.2, dai: 50 }, ngoi)
      },
      dung(x) {
        const e = x.el(x.sau, 'path', { fill: DAT }), bong = x.el(x.truoc, 'g'), la = x.el(x.truoc, 'g'); bong.innerHTML = cham(0, 0, 40, M.trang, vienGiay(7)) + [0, 120, 240].map((g) => mien('M0 0L-24-32A40 40 0 0 1 24-32Z', M.nghe, `transform="rotate(${g})"`)).join('') + cham(0, 0, 7, M.cham)
        la.innerHTML = mien('M-44 6C-26-30 18-34 46-8C22 22-18 26-44 6Z', M.cam, vienGiay(6)) + vach('M-58 12L34-6M-14 2L-4-14M8-2L18-16M-6 1L6 12', '#a94f22', 4)
        return (ta, the, { hien }) => {
          const h = kep(hien), z = this.may(ta), Y = this.Y(ta) - 104 * z; e.setAttribute('d', `M-60 ${f(Y)}Q512 ${f(Y - 10)} 1084 ${f(Y + 2)}V1100H-60Z`); e.setAttribute('transform', `translate(0 ${f(400 * (1 - h))})`)
          let i = 0; while (i < BONG.length - 1 && ta >= BONG[i + 1][0]) i++; const [t0, k] = BONG[i], n = BONG[i + 1], u = n ? kep((ta - t0) / (n[0] - t0)) : 0, yb = (q) => (q === 'muc' ? 540 : 612), nem = kep((u - 0.12) / 0.88)
          const X = n ? tron(CHO[k], CHO[n[1]], nem) : CHO.c + 340 * diDuoc(kep((ta - DI.c[0]) / 0.95)), Yb = n ? tron(yb(k), yb(n[1]), nem) - 230 * S(nem * PI) : 612 - 24 * Math.abs(S(ta * 11)); bong.style.display = h > 0 && ta < DI.c[0] + 0.94 ? '' : 'none'; tx(bong, X, Yb, ta * 260, h * nay((ta - 0.3) / 0.3))
          const [lx, lu] = this.la(ta); la.style.display = lu > 0 && lu < 1 && ta < this.D - 0.1 ? '' : 'none'; if (lu > 0) tx(la, lx, 846 - 46 * Math.abs(S(lu * PI * 4.5)) * (1 - 0.3 * lu), -lu * 1080, 0.82, 0.82 * (0.55 + 0.45 * Math.abs(C(lu * 14))))
        }
      },
    },
  })

  /* ================= 对 错: cùng cái bảng, cùng phép tính, khác con số cuối và dấu ================= */
  const PHEP = ['M192 246L228 214V394', 'M296 306H388M342 260V352', 'M446 246L482 214V394', 'M556 280H652M556 332H652'], SO2 = 'M730 262C730 196 848 194 848 262C848 312 772 344 732 394L854 394', SO3 = 'M734 236C752 200 842 200 842 252C842 292 804 298 784 298C812 298 856 306 856 350C856 408 752 410 728 366'
  const BANG_XANH = hop(82, 92, 942, 510, 20, '#a8703c') + hop(104, 114, 920, 488, 8, '#3f6b5c') + vach('M126 138H300M126 138V210', '#5d8a79', 7) + hop(150, 500, 420, 520, 8, '#7d4f28') + hop(190, 488, 232, 502, 5, M.trang) + hop(246, 488, 274, 502, 5, '#f3d27a')
  const bangTinh = (dung1) => {
    const SO = dung1 ? SO2 : SO3, L = duoi(SO), DD = [0]; for (let i = 1; i < L.length; i++) DD.push(DD[i - 1] + Math.hypot(L[i][0] - L[i - 1][0], L[i][1] - L[i - 1][1]))
    /** Điểm phấn đang chạm ở mức u của nét số cuối. */
    const but = (u) => { const m = kep(u) * DD.at(-1); let j = 1; while (j < L.length - 1 && DD[j] < m) j++; const k = (m - DD[j - 1]) / (DD[j] - DD[j - 1] || 1); return [tron(L[j - 1][0], L[j][0], k), tron(L[j - 1][1], L[j][1], k)] }
    const CHAM = 2.35
    return {
      lon: 4.35, dat: 938, D: 8.6, vai: { muc: { ai: 'muctinh', x: 560 } },
      dien: ['0.3 muc nhin len', '1.62 muc nhin ta', '1.68 muc mat vui 0.65', '2.3 muc nhin trai', ...(dung1 ? ['2.85 muc nhin ta', '2.9 muc mat vui 2.9', '2.95 muc nhay 4 19', '6 muc nhin trai', '6.7 muc nhin ta', '6.75 muc mat vui 1.3', '6.8 muc nhay 1 12'] : ['2.85 muc mat hoang 0.75', '3.6 muc mat chat 1.5', '5.1 muc nhin len', '5.15 muc mat tron 0.7', '5.9 muc mat buon 2.4', '6 muc nhin ta'])],
      viet: (t) => kep((t - 0.85) / 0.65),
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, k = khoang(ta, 0.55, 1.58, 0.28), [X, Y] = but(this.viet(ta)); tayToi(vai, the, 'muc', 'P', [X + 8, Y + 34], k, { k: 0.5, dai: 60 }); p.gx = tron(p.gx, 0.7, k); p.gy = tron(p.gy, -0.9, k); p.nhinRot *= 0.5; p.rot += 3 * k
        const sang = len(ta, 1.9, 0.5) * (1 - len(ta, 8.1, 0.4)); p.dx += (110 * sang) / m.s; p.dy -= 7 * Math.abs(S(sang * PI * 2))
        if (dung1) { const g = Math.max(khoang(ta, 2.9, 5.6, 0.25), khoang(ta, 6.7, 8, 0.25)); for (const t of 'TP') p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * (47 + 4 * S(ta * 12)), -92], k: 0.9, dai: 60 }, g) }
        else {
          // Ôm đầu lắc lư, hé mắt nhìn lại bảng, rồi xẹp xuống.
          const o = khoang(ta, 3.15, 7.9, 0.3), l = S(ta * 9) * khoang(ta, 3.6, 5, 0.25); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 25 - 2 * l, -87], k: 1.5, dai: 78, tr: 1 }, o); p.rot += 5 * l; p.q += 0.05 * khoang(ta, 3.2, 5.1, 0.3) + 0.1 * khoang(ta, 5.9, 8.1, 0.4)
        }
      },
      dung(x) {
        const dat = matDat(x, 806), b = x.el(x.sau, 'g'), dau = x.el(x.truoc, 'g'), phan = x.el(x.truoc, 'g'); b.innerHTML = BANG_XANH + `<g fill="none" stroke="${M.trang}" stroke-width="20" stroke-linecap="round" stroke-linejoin="round">${[...PHEP, SO].map((d) => `<path d="${d}" pathLength="1" stroke-dasharray="1 2"/>`).join('')}</g>`; const net = [...b.lastChild.children], so = net[4], T = [CHAM, CHAM + 0.26]
        x.vai.muc.m.g.before(phan)
        return (ta, the, { hien }) => {
          const h = kep(hien), v = dung1 ? 0 : rung(ta, T[0] + 0.12, 40, 9) + rung(ta, T[1] + 0.12, 40, 9); dat(h); b.setAttribute('transform', `translate(512 ${f(300 - 640 * (1 - hien) + 9 * v)}) rotate(${f(1.1 * v)}) translate(-512 -300)`)
          net.forEach((e, i) => { const u = i < 4 ? kep((ta - 0.42 - i * 0.09) / 0.16) : this.viet(ta); e.style.display = u > 0 ? '' : 'none'; e.setAttribute('stroke-dashoffset', (1 - u).toFixed(3)) })
          // Con số cuối: đúng thì nhún nhảy cùng mực, sai thì tuột một bên, treo lủng lẳng.
          const nhay1 = khoang(ta, 2.95, 5.5, 0.2), tuot = (24 + 9 * Math.exp(-Math.max(0, ta - 3.3) * 1.4) * C((ta - 3.3) * 8)) * len(ta, 3.05, 0.25); so.setAttribute('transform', dung1 ? `translate(0 ${f(-14 * Math.abs(S(ta * 4.9)) * nhay1)}) rotate(${f(7 * S(ta * 9.8) * nhay1)} 792 304)` : `rotate(${f(tuot)} 736 226)`)
          const [X, Y] = but(this.viet(ta)), z = khoang(ta, 0.7, 1.56, 0.14); viet(phan, z > 0.02 ? `<g transform="translate(${f(X)} ${f(Y)}) rotate(24) scale(${f(z * 100) / 100})">${hop(-9, -4, 9, 44, 5, M.trang, 'stroke="#c9bda3" stroke-width="3"')}</g>` : '')
          // Dấu to bằng một phần ba khung.
          const het = 1 - muot((ta - 8.15) / 0.3), k = dung1 ? muot((ta - CHAM) / 0.42) : kep((ta - CHAM) / 0.5), nhip = dung1 ? 1 + 0.1 * rung(ta, CHAM + 0.4, 14, 4) + 0.035 * S(ta * 9.8) * nhay1 : 1 + 0.12 * (rung(ta, T[0] + 0.1, 26, 8) + rung(ta, T[1] + 0.1, 26, 8))
          const net1 = (w, mau) => (dung1 ? DO_CANH.dauTich(0, 0, k, 2.25, mau) : DO_CANH.dauSai(0, 0, k, 2.5, mau)).replace('stroke-width="30"', `stroke-width="${w}"`); let s = ''
          if (k > 0.01 && het > 0) { s = `<g transform="translate(246 716) scale(${f(nhip * het * 100) / 100})">${net1(43, GIAY)}${net1(31)}</g>`
            if (dung1) { s += toe(246, 716, 184, 206, (ta - CHAM - 0.3) / 0.5, VANG, 12, 12, -90); [[-168, -170, 34, 0], [150, -196, 26, 2], [176, 66, 30, 4], [-190, 60, 22, 1]].forEach(([a, c, r, o]) => { s += sao(246 + a, 716 + c, r * het * kep((ta - CHAM - 0.5) / 0.3) * (0.5 + 0.5 * S(ta * 4.4 + o)), VANG) }) } } viet(dau, s)
        }
      },
    }
  }
  Object.assign(CANH, { 对: bangTinh(1), 错: bangTinh(0) })
  Object.assign(DO_CANH, { vien, namXoe, donut, ngonCai })
}
