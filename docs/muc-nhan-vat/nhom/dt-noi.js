/* ĐỘNG TỪ · Nói với nhau: 说 讲 谈 聊 话 语 告 诉 叫 喊 问 答 询 介   (giao-viec-11.md, V16)
   Cả nhóm cùng một cách: hai con mặt đối mặt, miệng to mở khép khi nói, bong bóng ở nửa trên khung chỉ chứa hình hoặc dấu (trừ 语).
   Dùng chung được: DO_CANH.noiChu (chuỗi miệng nói cho DO_THEM.mieng), DO_CANH.bongVe (bong bóng thoại chứa hình dựng sẵn, mỗi khung chỉ đổi transform), DO_THEM.taimuc (tai mực), NHAN_VAT.bongmat (bong bóng có mắt), nuivong (núi vọng tiếng). */
{
  const { goc, dauTich, cuDong } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin } = DO_CANH.tien, { bongThoai, toe } = DO_CANH.dt
  const VANG = '#e6b23a', XANH_LA = '#4f9450'
  /** Chỉ ghi vào DOM khi hình thật sự đổi. */
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  /** Bung ra ở giây a, thu lại trước khi hết màn. */
  const bung = (ta, D, a = 0.3, d = 0.4) => Math.max(0, Math.min(nay((ta - a) / d), nay((D - 0.15 - ta) / 0.3)))
  const troi = (cha, mau) => { const e = el(cha, 'path', { d: 'M-60-60H1084V1084H-60Z', fill: mau }); return (h) => { e.style.opacity = f(kep(h) * 100) / 100 } }
  const daiDat = (cha, d, mau) => { const e = el(cha, 'path', { d, fill: mau }); return (h) => e.setAttribute('transform', `translate(0 ${f(620 * (1 - h))})`) }
  /** Trên nền màu thì bỏ viền giấy và cho bóng dưới chân nhạt đi. */
  const khongVien = (...v) => { for (const q of v) { q.m.gVien.style.display = 'none'; q.m.bong.style.fill = '#1d1a16' } }

  /** Miệng nói từ giây a tới giây b, mỗi tiếng d giây: há, tròn, há to, khép… rồi dừng ở hình cuoi. Dùng: `mieng -33:1.8 ${noiChu(1.2, 3)} 7 0`. */
  const AM = ['ha', 'hau', 'cuoito', 'hau', 'ha', 'cuoi', 'cuoito', 'hau', 'ha', 'cuoi']
  const noiChu = (a, b, cuoi = 'cuoi', d = 0.17) => { const n = Math.round((b - a) / d); return Array.from({ length: n }, (_, i) => `${(a + i * d).toFixed(2)} ${AM[i % AM.length]}`).join(' ') + ` ${b.toFixed(2)} ${cuoi}` }
  /** Người nhún theo từng tiếng trong các đoạn [[a, b], …], hơi rướn về trước (s: 1 là quay sang phải). */
  const theoLoi = (p, ta, doan, s = 0, k = 1) => { for (const [a, b] of doan) { const z = khoang(ta, a - 0.05, b, 0.15); p.q += 0.028 * k * z * S(((ta - a) / 0.34) * 2 * PI); p.rot += s * k * z * (2.2 + 1.2 * S(((ta - a) / 0.68) * 2 * PI)) } }
  /** Quay mặt hẳn sang người đối diện, không chỉ liếc mắt. */
  const quayMat = (the, ds, k = 1.45) => { for (const t of ds) the[t].gx *= k }
  /** Chỗ cái miệng trên sân. */
  const choMieng = (v, p, y = -33) => v.m.raSan(p, [p.gx * 7, y + p.gy * 6])
  /** Bong bóng thoại có hình dựng sẵn bên trong. trong: chuỗi SVG quanh (0, 0), hoặc hàm (g) tự dựng. Trả về ve(x, y, mx, my, k, t, tan), có .trong là nhóm hình để đổi tiếp. tan 0…1: xẹp ngay tại chỗ, không chui về miệng. */
  const bongVe = (cha, trong = '', o = {}) => {
    const g = el(cha, 'g'), vo = el(g, 'g'), h = el(g, 'g'); typeof trong === 'function' ? trong(h) : (h.innerHTML = trong)
    const ve = (x, y, mx, my, k, t = 0, tan = 0) => { if (tan >= 1) k = 0; g.setAttribute('transform', tan > 0 ? `translate(${f(x)} ${f(y)}) scale(${f((1 - tan) * 100) / 100}) translate(${f(-x)} ${f(-y)})` : ''); g.style.display = k > 0.02 ? '' : 'none'; if (k <= 0.02) return; const s = bongThoai(x, y, mx, my, k, '', { ...o, t }); vo.innerHTML = s; h.setAttribute('transform', vo.firstChild.getAttribute('transform')) }
    return Object.assign(ve, { trong: h, g })
  }
  Object.assign(DO_CANH, { noiChu, bongVe })

  Object.assign(DO_THEM, {
    /** taimuc T: một cái tai nhỏ bên trái (T) hoặc bên phải (P) đầu mực, để thấy lời nói chui vào đâu. */
    taimuc: (k, t = 'T', y = -78) => { const s = phia(t); return [{ lop: 'sau', thu: 0, goc: [s * 24, +y], vien: 1, ve: `<g transform="translate(${s * 27} ${y}) scale(${s} 1)">${mien(outline([[-6, -9], [3, -13], [12, -8], [12, 3], [5, 11], [-6, 10]]), 'var(--muc)')}</g>` }, { lop: 'than', thu: 0, goc: [s * 24, +y], ve: `<g transform="translate(${s * 27} ${y}) scale(${s} 1)">${mien(outline([[-3, -5], [3, -8.5], [8, -4.5], [7.5, 2], [2.5, 6], [-2, 4]]), '#d98a92')}${vach('M3.5-4Q-1-2 2 2', '#8c4a55', 2)}</g>` }] },
  })

  /** mucban: con mực nghe chuyện, mặt cao hơn muctinh để mặc áo mà áo không che miệng. Mặc `aothap màu`, miệng đặt ở -50. */
  NHAN_VAT.mucban = { ...NHAN_VAT.muctinh, ten: 'Mực bạn chuyện', mat: { y: -67, x: 12.5, to: 1.38 } }
  DO_THEM.aothap = (k, mau = 'nghe') => { const m = M[mau] ?? mau; return [{ lop: 'ao', thu: 0, goc: [0, -20], ve: ao(-36, m) + mien('M-10-38Q0-27 10-38Z', 'var(--muc)') }] }

  /* ================= 说: nói thật to và rõ, lời hiện ra từng dòng ================= */
  const DONG = [[1.25, 2.27, 330], [2.45, 3.47, 290], [3.65, 4.67, 336], [4.85, 5.53, 168]]
  Object.assign(CANH, {
    说: {
      lon: 5.6, dat: 952, D: 8.2, vai: { muc: { ai: 'muctinh', x: 348, them: [`mieng -31:2.1 0.8 cuoi ${DONG.map(([a, b]) => noiChu(a, b, 'cuoi')).join(' ')} 5.7 cuoito 7.7 0`] } },
      dien: ['5.75 muc mat vui 1.3'],
      sua(the, ta) {
        const p = the.muc; theoLoi(p, ta, DONG)
        // Tay phải đánh nhịp theo từng dòng, tay trái đỡ ngang bụng.
        const n = khoang(ta, 1.1, 5.7, 0.3), i = DONG.findIndex(([, b]) => ta < b + 0.15), [a] = DONG[Math.max(0, i)], nhip = S(kep((ta - a) / 0.5) * PI)
        p.tay.P = phaTay(p.tay.P, { c: [51, -44 - 17 * nhip + 3 * S(ta * 9)], k: 1, dai: 56 }, n); p.tay.T = phaTay(p.tay.T, { c: [-47, -32 + 3 * S(ta * 9 + 1)], k: 1.1, dai: 52 }, n); p.q -= 0.05 * rung(ta, 5.6, 14, 4)
      },
      dung(x) {
        const D = this.D, b = bongVe(x.truoc, '', { rong: 470, cao: 380 })
        return (ta, the) => {
          const [mx, my] = choMieng(x.vai.muc, the.muc, -31); b(724, 248, mx + 34, my - 30, bung(ta, D, 0.9), ta)
          viet(b.trong, DONG.map(([a, c, L], i) => { const u = kep((ta - a) / (c - a)); return u > 0 ? vach(`M-165 ${-105 + i * 70}h${f(Math.max(1, L * u))}`, M.cham, 30) : '' }).join('') + (ta > 5.55 ? cham(-165 + 168 + 52, 105, f(18 * nay((ta - 5.55) / 0.3)), M.son) : ''))
        }
      },
    },
  })

  /* ================= 话: lời nói là một bong bóng có mắt, chui từ miệng con này sang tai con kia ================= */
  NHAN_VAT.bongmat = vat('Bong bóng có mắt', 124, 104, outline([[-62, -56], [-53, -92], [0, -104], [53, -92], [62, -56], [53, -21], [6, -9], [-16, -10, 0.3], [-52, 8, 0.15], [-42, -17, 0.3], [-56, -30]]), { x: 19, y: -58, to: 2.5 }, () => [], { mau: { mau: M.trang }, mauMat: M.muc })
  const LOI = [{ t: [1.3, 2.35, 3.05, 4.45], k: 1 }, { t: [5.0, 5.55, 5.75, 6.65], k: 0.6 }]
  /** Lời bay tới đâu (0 ở miệng, 1 trong tai): vọt ra, dừng giữa đường ngó quanh, rồi lao vào tai. */
  const bayLoi = ([a, b, c, d], t) => (t < b ? 0.46 * (1 - (1 - kep((t - a) / (b - a))) ** 2) : t < c ? 0.46 + 0.05 * ((t - b) / (c - b)) : 0.51 + 0.49 * kep((t - c) / (d - c)) ** 1.7)
  const cong3 = (P, u) => [0, 1].map((j) => { const v = 1 - u; return v ** 3 * P[0][j] + 3 * v * v * u * P[1][j] + 3 * v * u * u * P[2][j] + u ** 3 * P[3][j] })
  Object.assign(CANH, {
    话: {
      lon: 4.65, dat: 944, D: 8.8,
      vai: { noi: { ai: 'muctinh', x: 217, the: { T: 'ep' }, them: [`mieng -33:1.9 0.85 cuoi 1.2 ha 2.05 cuoi 4.92 ha 5.45 cuoito 8.2 0`] }, nghe: { ai: 'mucban', x: 789, the: { P: 'ep' }, lon: 0.98, them: ['aothap nghe', 'taimuc T', 'mieng -50:1.6 4.5 luon 5.05 cuoi 6.7 luon 7.05 cuoito 8.2 0'] }, loi: { ai: 'bongmat', x: 512, y: 300, lon: 2.75 / 4.75, rieng: 1 }, loi2: { ai: 'bongmat', x: 512, y: 300, lon: 1.75 / 4.75, rieng: 1 } },
      dien: ['0.4 noi nhin nghe', '0.5 nghe nhin noi', '4.45 nghe mat chat 0.5', '4.95 nghe mat tron 0.5', '5.4 nghe nhin noi', '6.65 nghe mat chat 0.4', '7.05 nghe mat vui 1.3', '7.1 noi mat vui 1.2', '1.9 loi nhin phai', '2.4 loi nhin ta', '2.55 loi mat vui 0.5', '3.1 loi nhin phai', '5.2 loi2 nhin phai'],
      sua(the, ta, vai) {
        quayMat(the, ['noi'], 1.15); const n = the.noi, g = the.nghe
        // Lấy đà rồi bật lời ra khỏi miệng; con nghe ghé tai lại, lời vừa lọt vào thì rùng mình từ đầu tới chân.
        for (const { t: [a], k } of LOI) { n.q += (0.09 * xung(ta, a - 0.4, a) - 0.08 * xung(ta, a, a + 0.5)) * k; n.rot += (-5 * xung(ta, a - 0.4, a + 0.05) + 8 * khoang(ta, a, a + 0.6, 0.2)) * k }
        const ghe = Math.max(khoang(ta, 2.6, 4.6, 0.4), 0.7 * khoang(ta, 5.4, 6.75, 0.3)); g.rot -= 9 * ghe
        for (const [d, k] of [[4.45, 1], [6.65, 0.6]]) { const z = khoang(ta, d, d + 0.7, 0.08) * k; g.rot += 3.6 * z * S(ta * 58); g.dx += 1.8 * z * S(ta * 67); g.q += 0.07 * z * S((ta - d) * 13); for (const t of ['T', 'P']) g.tay[t] = phaTay(g.tay[t], { c: [phia(t) * 39, -52 + 4 * S(ta * 60 + phia(t))], k: 0.9, dai: 58 }, z) }
        const vo = khoang(ta, 7.05, 8.3, 0.25); for (const t of ['T', 'P']) g.tay[t] = phaTay(g.tay[t], { c: [phia(t) * 41, -76 + 5 * S(ta * 13)], k: 1, dai: 58 }, vo)
        const A = choMieng(vai.noi, n), B = vai.nghe.m.raSan(g, [-31, -78])
        LOI.forEach(({ t: T, k }, i) => {
          const p = the[i ? 'loi2' : 'loi'], m = vai[i ? 'loi2' : 'loi'].m, u = bayLoi(T, ta), P = [A, [690, i ? 760 : 720], [i ? 540 : 560, i ? -60 : -380], B], [X, Y] = cong3(P, u), [X1, Y1] = cong3(P, Math.min(1, u + 0.01)), a = (Math.atan2(Y1 - Y, X1 - X) * 180) / PI
          p.hien = ta > T[0] && ta < T[3] ? Math.min(0.12 + 0.88 * muot(u / 0.44), 0.1 + 0.9 * kep((1 - u) / 0.3) ** 0.8) : 0; p.dat = 0; p.nhinRot = 0; p.gx *= 1.6
          const nhanh = i ? 0.6 : khoang(ta, T[0], T[1], 0.4) * 0.6 + len(ta, T[2] + 0.2, 0.6); p.rot += kep(a, -60, 70) * 0.55 * nhanh * (u > 0.9 ? 1.3 : 1); p.q += 0.16 * nhanh * (u > 0.85 ? 1.6 : 1) + 0.05 * S(ta * 9) * (1 - nhanh)
          m.x = X; m.y = Y + 52 * m.s * p.hien
        })
      },
      dung(x) { const g = el(x.truoc, 'g'); return (ta, the) => { const [X, Y] = x.vai.nghe.m.raSan(the.nghe, [-36, -78]); viet(g, toe(X, Y, (ta - 4.42) / 0.4, { n: 6, r: 30, d: 58, g0: 110, g1: 290 }) + toe(X, Y, (ta - 6.62) / 0.35, { n: 4, r: 26, d: 40, g0: 130, g1: 270 })) } },
    },
  })

  /* ================= 问 答: cùng hai con, cùng chỗ đứng, cùng dấu hỏi ================= */
  const TRAI = { x: 336, y: 218 }, PHAI = { x: 694, y: 218 }, CO_BONG = { rong: 330, cao: 290 }
  const dauHoi = `<text x="0" y="86" text-anchor="middle" font-size="246" fill="${M.muc}">?</text><text x="0" y="86" text-anchor="middle" font-size="246" fill="${M.son}">?</text>`
  /** Bong bóng bay từ chỗ a sang chỗ b: võng lên giữa đường, u chạy 0…1. */
  const quaLai = (a, b, u) => { const w = muot(u); return [tron(a.x, b.x, w), tron(a.y, b.y, w) - 28 * S(w * PI)] }
  const hoiDap = (o) => ({
    lon: 4.4, dat: 925, D: 8.2, ...o,
    vai: { hoi: { ai: 'muctinh', x: 256, the: { T: 'ep' }, them: [`mieng -33:1.9 ${o.mHoi}`] }, dap: { ai: 'mucban', x: 796, the: { P: 'ep' }, them: ['aothap nghe', `mieng -50:1.7 ${o.mDap}`] } },
    sua(the, ta, vai) { quayMat(the, ['hoi']); o.sua.call(this, the, ta, vai) },
  })
  /** Tay gãi chóp đầu, khuỷu vòng hẳn ra ngoài thân nên không che mắt. */
  const gai = (vai, the, ten, t, ta, u) => { const m = vai[ten].m; tayToi(vai, the, ten, t, m.raSan(the[ten], [phia(t) * (15 + 2 * S(ta * 17)), -113 + 3.5 * S(ta * 17)]), u, { k: 1.35, dai: 106 }) }
  Object.assign(CANH, {
    问: hoiDap({
      mHoi: `0.8 cuoi ${noiChu(1.15, 2.2, 'hau')} 7.8 0`, mDap: '3.45 hau 4.6 bi 7.8 0',
      dien: ['0.35 hoi nhin dap', '0.5 dap nhin hoi', '2.6 dap nhin len', '3.4 dap mat tron 1', '4.5 dap nhin hoi', '5.3 dap nhin len'],
      sua(the, ta, vai) {
        const h = the.hoi, d = the.dap; theoLoi(h, ta, [[1.15, 2.2]], 1); h.rot += 11 * khoang(ta, 0.9, 7.6, 0.35) + 1.5 * S(ta * 2.4) * khoang(ta, 2.4, 7.6, 0.4)
        h.tay.P = phaTay(h.tay.P, { c: [58, -34], k: 0.8, dai: 56 }, khoang(ta, 1.05, 7.7, 0.35)); h.tay.T = phaTay(h.tay.T, { c: [-37, -42], k: 0.9, dai: 50 }, khoang(ta, 2.2, 7.7, 0.35))
        d.rot -= 5 * khoang(ta, 4.4, 7.6, 0.35); d.q += 0.07 * rung(ta, 3.4, 16, 5); gai(vai, the, 'dap', 'T', ta, khoang(ta, 4.55, 7.6, 0.35)); if (ta > 2.5 && ta < 4.4) d.gx *= 0.6
      },
      dung(x) {
        const D = this.D, b = bongVe(x.truoc, dauHoi, CO_BONG), sang = nhapDo(1.3, 7.6)
        return (ta, the) => { const m = choMieng(x.vai.hoi, the.hoi), [X, Y] = quaLai(TRAI, PHAI, (ta - 2.45) / 0.95), n = 1 + 0.06 * rung(ta, 3.4, 18, 5); b(X, Y, m[0], m[1], bung(ta, D, 1.05) * n, ta); b.trong.lastChild.style.opacity = f(sang(ta) * 100) / 100 }
      },
    }),
    答: hoiDap({
      mHoi: '0.3 hau 3.95 cuoito 7.8 0', mDap: `1.35 hau 2 cuoi 2.45 ha ${noiChu(2.65, 3.3, 'cuoito')} 7.8 0`,
      dien: ['0.05 hoi nhin dap', '0.1 dap nhin hoi', '0.6 dap nhin len', '1.75 dap nhin hoi', '3.6 hoi nhin len', '4.1 hoi mat vui 1.3', '4.3 dap mat vui 1', '5.6 hoi nhin dap', '6.1 dap gat', '6.2 hoi gat'],
      sua(the, ta, vai) {
        const h = the.hoi, d = the.dap; h.rot += 11 * khoang(ta, 0.1, 3.9, 0.3); h.tay.P = phaTay(h.tay.P, { c: [58, -34], k: 0.8, dai: 56 }, khoang(ta, 0.1, 3.95, 0.3))
        // Dấu hỏi lọt vào đầu, thụp xuống lấy đà, bật câu trả lời ra.
        d.q += 0.13 * xung(ta, 1.95, 2.45) - 0.1 * xung(ta, 2.42, 2.85); d.rot += 7 * xung(ta, 1.95, 2.45) - 9 * khoang(ta, 2.42, 3.3, 0.18); theoLoi(d, ta, [[2.65, 3.3]], -1, 0.5)
        d.tay.T = phaTay(d.tay.T, { c: [-60, -52], k: 0.7, dai: 60 }, khoang(ta, 2.45, 4.1, 0.2)); d.tay.P = phaTay(d.tay.P, { c: [38, -34], k: 1, dai: 46 }, khoang(ta, 2.45, 4.1, 0.3))
        const vui = khoang(ta, 4.05, 5.4, 0.2); for (const t of ['T', 'P']) h.tay[t] = phaTay(h.tay[t], { c: [phia(t) * 40, -84 + 5 * S(ta * 14)], k: 1, dai: 60 }, vui); h.dy -= 7 * Math.abs(S((ta - 4.1) * 6.2)) * khoang(ta, 4.1, 5.11, 0.05); h.bong = 0.8 * Math.abs(S((ta - 4.1) * 6.2)) * khoang(ta, 4.1, 5.11, 0.05)
      },
      dung(x) {
        const D = this.D, b = bongVe(x.truoc, dauHoi, CO_BONG), c = bongVe(x.truoc, '', CO_BONG); b.trong.lastChild.style.opacity = 1
        return (ta, the) => {
          const m = choMieng(x.vai.hoi, the.hoi), n = choMieng(x.vai.dap, the.dap, -50), u = (ta - 0.35) / 0.95, v = len(ta, 1.7, 0.35), [X, Y] = quaLai(TRAI, PHAI, u), dau = x.vai.dap.m.raSan(the.dap, [0, -96])
          b(tron(X, dau[0], v), tron(Y, dau[1], v), m[0], m[1], nay((ta - 0.12) / 0.3), ta, v)
          const [X2, Y2] = quaLai(PHAI, TRAI, (ta - 3.2) / 0.9), k = bung(ta, D, 2.45, 0.35) * (1 + 0.06 * rung(ta, 4.1, 18, 5)); c(X2, Y2, n[0], n[1], k, ta); viet(c.trong, dauTich(0, 2, (ta - 2.65) / 0.35, 1.25, XANH_LA))
        }
      },
    }),
  })

  /* ================= 喊: hét từ đỉnh núi, núi đối diện hét trả lại ================= */
  const LH = 4.1, NUI = { x: 806, y: 1060 }
  NHAN_VAT.nuivong = vat('Núi vọng tiếng', 130, 180, outline([[-4, -183, 0.6], [14, -166, 0.8], [23, -138], [36, -112], [45, -80], [62, -50], [78, 0, 0.2], [-74, 0, 0.2], [-58, -48], [-45, -78], [-38, -108], [-26, -136], [-19, -166, 0.8]]), { x: 13, y: -108, to: 2.1, giua: -5 }, () => [
    { lop: 'ao', thu: 0, goc: [0, -170], ve: mien(outline([[-50, -200], [40, -200], [34, -146], [20, -130, 0.6], [12, -146, 0.6], [2, -126, 0.6], [-8, -144, 0.6], [-20, -128, 0.6], [-34, -146]]), M.trang) },
    { lop: 'ao', thu: 0, goc: [20, -40], ve: mien(outline([[24, -146, 0.4], [60, -90], [92, 10], [40, 10], [44, -40], [30, -76], [34, -110]]), '#527380') }], { mau: { mau: '#5f828c' } })
  const HET = [{ a: 1.5, b: 2.65, dai: 1, ve: 3.35, k: 1 }, { a: 5.75, b: 6.2, dai: 0.6, ve: 6.75, k: 0.6 }]
  /** Các vòng cung chạy từ gốc O về phía g độ, xa nhất R; vòng thứ i phát ra ở giờ a + i * cach, bay mất d giây. */
  const songBay = (O, g, R, t, a, n, { cach = 0.2, d = 0.95, mau = M.trang, w = 17, mo = 30, r0 = 70 } = {}) => { let s = ''; for (let i = 0; i < n; i++) { const u = (t - a - i * cach) / d; if (u <= 0 || u >= 1) continue; const r = r0 + (R - r0) * u, q = (mo * PI) / 180, k = kep(u / 0.12) * kep((1 - u) / 0.1); s += vach(`M${f(r * C(q))} ${f(-r * S(q))}A${f(r)} ${f(r)} 0 0 1 ${f(r * C(q))} ${f(r * S(q))}`, mau, f(w * k)) } return s && `<g transform="translate(${f(O[0])} ${f(O[1])}) rotate(${f(g)})">${s}</g>` }
  Object.assign(CANH, {
    喊: {
      lon: LH, dat: 640, D: 9.2, vai: { nui: { ai: 'nuivong', x: NUI.x, y: NUI.y, lon: 4.2 / LH, them: ['mieng -74:2.3 2.7 luon 3.3 hato 4.35 cuoi 6.45 hau 6.7 hato 7.15 cuoi 8.7 0'] }, muc: { ai: 'muctinh', x: 282, the: { T: 'ep' }, them: ['mieng -32:1.9 1.05 hau 1.5 hato 2.65 cuoi 4.25 luon 5.05 hau 5.75 hato 6.2 cuoi 7.3 cuoito 8.7 0'] } },
      dien: ['0.5 muc nhin phai', '0.6 nui nhin trai', '1.5 muc mat chat 1.15', '2.55 nui mat chat 0.75', '3.3 nui mat chat 1.05', '4.25 muc mat chat 0.8', '5.05 muc mat tron 0.5', '5.75 muc mat chat 0.45', '6.7 nui mat vui 1.4', '7.3 muc mat vui 1.2'],
      sua(the, ta, vai) {
        const p = the.muc, n = the.nui; nin(vai.nui.m, n, ta, this.D); n.nhinRot = 0; n.dat = 0; p.dat *= 0.13; quayMat(the, ['muc']); let kh = 0
        for (const { a, b, ve, k } of HET) {
          const z = khoang(ta, a, b, 0.1), hit = xung(ta, a - 0.55, a + 0.02); p.q += -0.09 * hit * k - 0.05 * z; p.rot += -9 * hit * k + (10 + 0.9 * S(ta * 60)) * z * k; kh = Math.max(kh, khoang(ta, a - 0.35, b + 0.2, 0.2))
          // Tiếng hét đập vào núi: núi rung, rồi há miệng hét trả.
          const den = khoang(ta, a + 0.95, b + 0.95, 0.1); n.dx += 1.3 * S(ta * 62) * den * k; n.rot += 0.5 * S(ta * 49) * den * k; const z2 = khoang(ta, ve, ve + (k === 1 ? 1 : 0.4), 0.1); n.q -= 0.035 * z2 - 0.05 * xung(ta, ve - 0.3, ve)
          // Tiếng vọng về làm mực ngả ra sau, tua bay ngược.
          const ve2 = khoang(ta, ve + 0.85, ve + (k === 1 ? 1.75 : 1.15), 0.12) * k; p.rot -= (10 + 1.5 * S(ta * 50)) * ve2; p.dx -= 3 * ve2; for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [t === 'T' ? -40 : -32, (t === 'T' ? -58 : -86) + 5 * S(ta * 40 + phia(t))], k: 0.7, dai: 66 }, kep(ve2 * 1.3)); if (ve2 > 0.02) { const cu = p.chan; p.chan = (i, c) => { const q = cu ? cu(i, c) : c; return i < 2 ? [q[0] - 11 * ve2, q[1] - (7 + 3 * S(ta * 44 + i)) * ve2] : q } }
        }
        // Một tua khum ở mép ngoài miệng, tua kia gồng lại lấy sức; miệng để hở hoàn toàn.
        p.tay.P = phaTay(p.tay.P, { c: [43, -53], k: 1, dai: 62 }, kh); p.tay.T = phaTay(p.tay.T, { c: [-40, -30], k: 1, dai: 46 }, kh)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const t0 = troi(x.sau, '#a9d0e4'), may = el(x.sau, 'g'), xa = daiDat(x.sau, 'M-60 800C80 700 200 760 330 700S560 800 700 720S960 760 1084 690V1100H-60Z', '#8fb6c4'), truoc = el(x.truoc, 'g'), song = el(x.truoc, 'g')
        const g = el(null, 'g'); x.vai.muc.m.g.before(g); const dinh = daiDat(g, outline([[60, 652, 0.5], [130, 634, 0.6], [330, 632, 0.6], [392, 654, 0.5], [408, 720], [452, 800], [470, 900], [540, 1100, 0.2], [-80, 1100, 0.2], [-80, 700, 0.4], [10, 690, 0.6]]), '#6f7674'), co = daiDat(g, outline([[46, 660, 0.5], [130, 628, 0.6], [330, 626, 0.6], [402, 660, 0.4], [386, 684, 0.6], [350, 668, 0.6], [310, 692, 0.6], [262, 670, 0.6], [214, 696, 0.6], [160, 670, 0.6], [110, 694, 0.6], [70, 674, 0.6]]), '#8fae72'), van = daiDat(g, 'M150 760L230 748L250 820M330 820L392 850L380 930M90 900L170 890', 'none'); g.lastChild.setAttribute('stroke', '#5c6361'); g.lastChild.setAttribute('stroke-width', 9); g.lastChild.setAttribute('stroke-linecap', 'round'); g.lastChild.setAttribute('stroke-linejoin', 'round')
        return (ta, the, { hien }) => {
          const h = kep(hien); t0(h); xa(hien); dinh(hien); co(hien); van(hien)
          viet(may, `<g opacity="${f(h * 100) / 100}">${[[560, 120, 1, 7], [900, 200, 0.7, 10], [60, 90, 0.7, 5]].map(([X, Y, k, v]) => `<g transform="translate(${f(X + v * ta)} ${Y}) scale(${k})">${mien('M-86 26C-120 24-112-14-78-14C-70-46-22-50-8-24C14-44 58-34 56-6C92-10 98 26 70 26Z', '#eef6f8')}</g>`).join('')}</g>`)
          viet(truoc, `<g opacity="${f(h * 100) / 100}">${[[520, 975, 1.25, 1], [720, 1010, 1.5, 0], [350, 1020, 1.1, 2]].map(([X, Y, k, i]) => `<g transform="translate(${f(X + 14 * S(ta * 0.8 + i * 2))} ${Y}) scale(${k})">${mien('M-86 26C-120 24-112-14-78-14C-70-46-22-50-8-24C14-44 58-34 56-6C92-10 98 26 70 26Z', '#f4f9fa')}</g>`).join('')}</g>`)
          const A = choMieng(x.vai.muc, the.muc), B = x.vai.nui.m.raSan(the.nui, [-8, -74]), xaAB = Math.hypot(B[0] - A[0], B[1] - A[1]), goc1 = (Math.atan2(B[1] - A[1], B[0] - A[0]) * 180) / PI
          viet(song, HET.map(({ a, ve, k }) => songBay(A, goc1, xaAB - 150, ta, a, k === 1 ? 6 : 3, { w: 18 * k, mo: 24, r0: 110 }) + songBay(B, goc1 + 180, xaAB - 90, ta, ve, k === 1 ? 5 : 2, { w: 18 * k, mo: 27, r0: 110 })).join(''))
        }
      },
    },
  })

  /* ================= 讲: ông kể chuyện thỏ và rùa, cả cuộc đua diễn ra trong bong bóng ================= */
  const KE = { x: 632, y: 226, rong: 756, cao: 404 }, DAT_THO = KE.y + 76, DAT_RUA = KE.y + 160, DUA = { tu: 1.75, den: 6.35, x0: 392, x1: 868 }, NGU = 704
  const ruaO = (t) => tron(DUA.x0, DUA.x1, kep((t - DUA.tu) / (DUA.den - DUA.tu)))
  /** Thỏ: năm cú nhảy tới gốc cây rồi lăn ra ngủ. Trả về [x, đang bay 0…1]. */
  const thoO = (t) => { const u = kep((t - DUA.tu) / 1.5) * 5, i = Math.min(4, Math.floor(u)), v = u >= 5 ? 1 : u - i; return [tron(500, NGU, (i + v) / 5), u >= 5 || u <= 0 ? 0 : S(v * PI)] }
  const zz = (x, y, k, o) => `<g opacity="${f(o * 100) / 100}">${vach(`M${f(x)} ${f(y)}h${f(20 * k)}l${f(-20 * k)} ${f(23 * k)}h${f(20 * k)}`, '#6d8794', f(6 * k))}</g>`
  Object.assign(CANH, {
    讲: {
      lon: 4.3, dat: 952, D: 9.6,
      vai: { ong: { x: 198, y: 862, lon: 0.97, the: { T: 'ep' }, them: [`mieng -40:1.25 0.95 cuoi ${noiChu(1.2, 3.1, 'hau')} ${noiChu(3.4, 5.6, 'hau')} ${noiChu(5.8, 6.5, 'cuoito')} 9 0`] }, a: { ai: 'emgai', x: 474, lon: 0.87, them: ['mieng -33:1.1 1.6 hau 6.45 cuoito 9 0'] }, b: { ai: 'bantrai', x: 674, lon: 0.9, the: { T: 'ep', P: 'ep' }, them: ['mieng -33:1.1 1.9 ha 3.2 hau 6.5 cuoito 9 0'] }, c: { ai: 'bangai', x: 862, lon: 0.87, the: { T: 'ep', P: 'ep' }, them: ['mieng -33:1.1 1.4 hau 4.4 ha 6.55 cuoito 9 0'] },
        tho: { ai: 'contho', x: 448, y: DAT_THO, lon: 1.36 / 4.3, rieng: 1 }, rua: { ai: 'conrua', x: 372, y: DAT_RUA, lon: 1.56 / 4.3, rieng: 1 } },
      dien: ['0.4 ong nhin a', '3.3 ong mat tron 0.6', '4 ong nhin b', '5.4 ong nhin c', '6.6 ong mat vui 1.6', '6.5 a mat vui 1.8', '6.55 b mat vui 1.8', '6.6 c mat vui 1.8', '2.2 tho mat vui 0.9', '3.45 tho mat ngu 3', '6.45 tho mat hoang 2.6', '6.5 rua mat vui 2'],
      sua(the, ta, vai) {
        const o = the.ong, r = the.rua, h = the.tho, X = ruaO(ta), [XT, bay] = thoO(ta), xem = khoang(ta, 1, 8.9, 0.35)
        // Ông ngồi ghế: chân buông khỏi mép ghế, hai tay múa theo chuyện.
        o.dat = 0; o.chan = (i, c) => [c[0] * 0.9, c[1] + 7 + 2.2 * S(ta * 2.2 + i)]; theoLoi(o, ta, [[1.2, 3.1], [3.4, 5.6], [5.8, 6.5]], 1, 0.7); const m1 = khoang(ta, 1.05, 6.9, 0.35)
        o.tay.P = phaTay(o.tay.P, { c: [50 + 4 * S(ta * 3.1), -76 - 11 * S(ta * 2.3)], k: 0.9, dai: 64 }, m1); o.tay.T = phaTay(o.tay.T, { c: [-33, -30 + 6 * S(ta * 2.3 + 1)], k: 0.8, dai: 40 }, m1)
        // Các cháu ngẩng lên, mắt đi theo con rùa; rùa về đích thì reo.
        for (const [t, x0, d] of [['a', 472, 0], ['b', 676, 0.09], ['c', 876, 0.18]]) { const p = the[t], reo = khoang(ta, 6.45 + d, 8.3, 0.2), n = Math.abs(S((ta - 6.45 - d) * 7)); p.gx = tron(p.gx, kep((tron(XT, X, muot((ta - 3) / 0.8)) - x0) / 260, -1, 1), xem); p.gy = tron(p.gy, -1.1, xem); p.nhinRot = p.gx * 3; p.dy -= 13 * n * reo; p.bong = n * reo * 0.8; for (const q of ['T', 'P']) if (!(t === 'a' && q === 'P')) p.tay[q] = phaTay(p.tay[q], { c: [phia(q) * 47, -72], k: 1, dai: 54 }, reo) }
        // Hai con vật nằm trong nhóm lật gương, nên toạ độ x lấy đối xứng và góc nghiêng đổi dấu.
        for (const p of [r, h]) { p.hien = ta > 0.7 && ta < 9.35 ? 1 : 0; p.dat = 0.25; p.nhinRot = 0 } const di = khoang(ta, DUA.tu, DUA.den, 0.2), a = ta * 10
        vai.rua.m.x = 2 * KE.x - X; cuDong(vai.rua, { chan: { pha: a, A: 9 * di, L: 7 * di } }); r.dy -= Math.abs(S(a)) * 1.6 * di + 15 * Math.abs(S((ta - 6.5) * 6)) * khoang(ta, 6.5, 8.1, 0.1); r.rot += S(a) * 1.4 * di
        const ngu = len(ta, 3.35, 0.35) * (1 - len(ta, 6.42, 0.12)); vai.tho.m.x = 2 * KE.x - XT; h.dy -= 26 * bay; h.rot += -9 * bay + 15 * ngu; h.q += 0.17 * ngu + 0.025 * S(ta * 2.6) * ngu - 0.06 * bay - 0.12 * rung(ta, 6.42, 16, 5); cuDong(vai.tho)
      },
      dung(x) {
        const D = this.D, ghe = el(x.sau, 'g'), vo = el(null, 'g'), thu = el(null, 'g'), id = maId('ke'), ong = x.vai.ong.m; x.vai.tho.m.g.before(vo); vo.after(thu); thu.append(x.vai.tho.m.g, x.vai.rua.m.g); ong.mon.find((q) => q.lop === 'cam').sang = () => 0
        for (const t of ['tho', 'rua']) x.vai[t].m.gVien.style.display = 'none'; const co = el(x.truoc, 'g')
        const nemGhe = '#3b8279', dam = '#2b655e'; ghe.innerHTML = `<ellipse class="dat" cx="0" cy="92" rx="160" ry="17"/>` + vach('M-92 40L-104 88M92 40L104 88', M.nau, 20) + hop(-122, -392, 122, 40, 78, nemGhe) + vach('M-60-300Q0-326 60-300', dam, 7) + hop(-150, -92, -96, 52, 26, dam) + hop(96, -92, 150, 52, 26, dam) + hop(-112, -8, 112, 50, 20, '#4c988e')
        return (ta, the, { hien }) => {
          ghe.style.display = hien > 0.01 ? '' : 'none'; ghe.setAttribute('transform', `translate(190 862) scale(${f((0.7 + 0.3 * hien) * 100) / 100} ${f(kep(hien, 0, 1.1) * 100) / 100})`)
          const k = bung(ta, D, 0.8, 0.45), [mx, my] = choMieng(x.vai.ong, the.ong, -40); vo.style.display = thu.style.display = k > 0.02 ? '' : 'none'; if (k <= 0.02) { viet(co, ''); return }
          const s = bongThoai(KE.x, KE.y, mx + 30, my, k, '', { rong: KE.rong, cao: KE.cao }), than = s.match(/ d="([^"]+)"/g)[1].slice(4, -1), T = s.match(/transform="([^"]+)"/)[1], X = ruaO(ta), lac = 7 * S(ta * 5)
          // Trong bong bóng: trời, đồi, cái cây thỏ ngủ ở hàng sau, đường đua của rùa ở hàng trước, lá cờ đích.
          vo.innerHTML = s.replace(/<\/g>$/, '') + `<clipPath id="${id}"><path d="${than}" transform="scale(.965 .94)"/></clipPath><g clip-path="url(#${id})">${mien('M-440-240H440V240H-440Z', '#cfe5ee')}${mien('M-440 28C-260-24-140 6-20 24S220-24 440 20V240H-440Z', '#b9cba3')}${mien('M-440 52Q0 42 440 52V240H-440Z', '#a5bd8f')}${mien('M-440 100Q0 92 440 100V184Q0 178-440 184Z', '#e6c27a')}${vach('M140 70V-44', '#7a5233', 19)}${cham(140, -106, 62, '#7da657')}${cham(98, -76, 38, '#7da657')}${cham(184, -78, 40, '#7da657')}${vach('M324 156V-42', '#7a5233', 9)}${mien(`M324-42L${f(268 + lac * 0.4)} ${f(-20 + lac * 0.4)}L324 6Z`, M.son)}</g></g>`
          thu.setAttribute('transform', `${T} translate(${-KE.x} ${-KE.y}) translate(${2 * KE.x} 0) scale(-1 1)`)
          let z = ''; const o = khoang(ta, 3.6, 6.4, 0.25); if (o > 0) for (let i = 0; i < 3; i++) { const u = (ta * 0.5 + i / 3) % 1; z += zz(NGU + 58 + 40 * u, 196 - 84 * u, 0.7 + 0.6 * u, o * kep(u / 0.15) * kep((1 - u) / 0.3)) }
          viet(co, z + toe(X, DAT_RUA - 70, (ta - DUA.den) / 0.45, { n: 9, r: 74, d: 34, mau: M.nghe }))
        }
      },
    },
  })

  /* ================= 谈: hai bộ vest, một cái bàn, nói lần lượt từng người ================= */
  const vest = (ten, mau, dam, cv) => ({ ...NHAN_VAT.muctinh, ten, mat: { y: -69, x: 12.5, to: 1.38 }, tay: { mau: { ao: mau, cuon: M.trang } }, vai: [22, -38], mon: () => [{ lop: 'ao', thu: 0, goc: [0, -20], ve: ao(-41, mau) + mien('M-12-38L0-6L12-38Z', M.trang) + vach('M-14-39L-0.500-5L14-39', dam, 2.8) }, { lop: 'than', thu: 1, goc: [0, -36], ve: coAo(-37, M.trang) }, { lop: 'than', thu: 1, goc: [0, -36], lac: 1.2, ve: `<g transform="translate(0 -36) scale(.8) translate(0 36)">${caVat(-36, cv, M.trang)}</g>` }] })
  Object.assign(NHAN_VAT, { vestxanh: vest('Mực vest xanh', '#3a567c', '#27405f', M.lam), vestnau: vest('Mực vest nâu', '#7c5a3c', '#5c4029', VANG) })
  const LUOT = [[1.05, 2.6, 'x'], [2.85, 4.4, 'n'], [4.65, 5.95, 'x'], [6.2, 8.35, 'n']], ghCuoi = (t) => LUOT.filter((l) => l[2] === t).map(([a, b]) => noiChu(a + 0.15, Math.min(b - 0.2, 7.3), 'cuoi')).join(' ')
  const HINH_NOI = [
    (u) => [[-84, 62], [-22, 104], [40, 146]].map(([X, H], i) => { const k = nay((u - 0.2 - i * 0.18) / 0.3); return k > 0.02 ? hop(X, 74 - H * k, X + 46, 74, 5, M.trang) : '' }).join('') + vach('M-104 80H106', M.trang, 11),
    (u) => { const k = Math.abs(C(kep((u - 0.25) / 0.7) * 2 * PI)); return `<g transform="scale(${f(Math.max(0.08, k) * 100) / 100} 1)">${cham(0, 0, 78, M.trang)}${cham(0, 0, 62, M.nghe)}${mien('M-21-21H21V21H-21Z', M.trang)}</g>` },
    (u) => mien(outline([[0, -84], [44, -66], [58, -26], [38, 14, 0.7], [26, 40, 0.5], [-26, 40, 0.5], [-38, 14, 0.7], [-58, -26], [-44, -66]]), M.trang) + vach('M-22 58H22M-14 76H14', M.trang, 12) + (u > 0.45 ? vach('M-96-30H-80M80-30H96M-74-90L-62-78M62-78L74-90', M.trang, 11) : ''),
    (u) => dauTich(0, 4, (u - 0.12) / 0.35, 1.12, M.trang),
  ]
  Object.assign(CANH, {
    谈: {
      lon: 4.3, dat: 834, D: 8.9, vai: { x: { ai: 'vestxanh', x: 210, the: { T: 'ep' }, them: [`mieng -51:1.5 0.7 cuoi ${ghCuoi('x')} 8.4 0`] }, n: { ai: 'vestnau', x: 814, the: { P: 'ep' }, them: [`mieng -51:1.5 0.7 cuoi ${ghCuoi('n')} 8.4 0`] } },
      dien: ['0.4 x nhin n', '0.5 n nhin x', '1.9 n gat', '3.7 x gat', '5.4 n gat', '7.6 x gat', '7.7 n gat', '7.75 x mat vui 0.8', '7.85 n mat vui 0.7'],
      sua(the, ta, vai) {
        for (const [t, s] of [['x', 1], ['n', -1]]) {
          const p = the[t], L = LUOT.filter((l) => l[2] === t).map(([a, b]) => [a + 0.15, Math.min(b - 0.2, 7.3)]), noi = L.reduce((k, [a, b]) => Math.max(k, khoang(ta, a, b, 0.2)), 0), ban = khoang(ta, 0.45, 8.5, 0.35), trong = s > 0 ? 'P' : 'T', X0 = vai[t].m.x
          theoLoi(p, ta, L, s, 1.1); p.dat = 0; p.chan = (i, c) => [c[0] * 0.92, c[1] + 6 + 0.8 * S(ta * 2 + i)]
          // Tay trong đặt trên bàn, tới lượt mình nói thì xoè ra diễn giải.
          tayToi(vai, the, t, trong, [X0 + s * tron(186, 176, noi), tron(676, 566 - 26 * S(ta * 5.2), noi)], ban, { k: 0.8, dai: 56 })
        }
      },
      dung(x) {
        const ghe = el(x.sau, 'g'), ban = el(x.truoc, 'g'), b = LUOT.map(([, , t]) => bongVe(x.truoc, '', { rong: 380, cao: 270, mau: t === 'x' ? '#4a7fb0' : '#dda033' }))
        ghe.innerHTML = [[206, 1], [818, -1]].map(([X, s]) => `<g transform="translate(${X} 834) scale(${s} 1)"><ellipse class="dat" cx="0" cy="106" rx="140" ry="15"/>${hop(-128, -330, -78, 24, 22, '#a8673a')}${vach('M-92 20L-106 100M86 20L98 100', '#7c4326', 19)}${hop(-122, -4, 112, 32, 13, '#c08a52')}</g>`).join('')
        const giayTo = mien('M-62 0L-46-22H58L46 0Z', M.trang) + vach('M-34-14H34M-40-7H24', '#b9b09c', 4), coc = hop(-20, -44, 20, 0, 7, M.trang) + vach('M20-34Q38-32 34-20Q30-10 20-12', M.trang, 7) + hop(-20, -20, 20, -13, 0, M.ngoc)
        ban.innerHTML = `<ellipse class="dat" cx="512" cy="942" rx="150" ry="15"/>` + hop(494, 690, 530, 930, 6, '#7c4326') + hop(420, 918, 604, 942, 11, '#7c4326') + hop(318, 684, 706, 716, 13, '#a8673a') + hop(318, 684, 706, 694, 5, '#c08a52') + `<g transform="translate(512 684)">${giayTo}</g><g transform="translate(410 684) scale(-1 1)">${coc}</g><g transform="translate(614 684)">${coc}</g>`
        return (ta, the, { hien }) => {
          const h = kep(hien, 0, 1.06); for (const g of [ghe, ban]) { g.style.display = hien > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(0 ${f(942 * (1 - h))}) scale(1 ${f(h * 100) / 100})`) }
          LUOT.forEach(([a, e, t], i) => { const [mx, my] = choMieng(x.vai[t], the[t], -51), s = t === 'x' ? 1 : -1; b[i](512 - s * 128, 196, mx + s * 34, my - 10, nay((ta - a) / 0.3), ta, muot((ta - e + 0.12) / 0.18)); if (ta > a && ta < e + 0.1) viet(b[i].trong, HINH_NOI[i](ta - a)) })
        }
      },
    },
  })

  /* ================= 聊: quán nước, chuyện gì cũng nói, bong bóng nhảy ra liên tục, cười rung người ================= */
  const CHUYEN = ['conmeo', 'banhkem', 'saovang', 'giay', 'maybay', 'duahau', 'quabong', 'caheo', 'danghita', 'conech'], O6 = [[196, 330], [828, 330], [398, 186], [626, 186], [180, 146], [844, 146]], GIO_CH = (i) => 1 + i * 0.52, SONG_CH = 2.5
  Object.assign(CANH, {
    聊: {
      lon: 4.08, dat: 936, D: 9.2, vai: { a: { ai: 'muctinh', x: 218, them: [`mieng -33:1.8 0.7 cuoi ${noiChu(1.05, 4.9, 'cuoito', 0.15)} 8.7 0`, 'nuocmat 6 8.2 long 15 -51'] }, b: { ai: 'mucban', x: 806, them: ['aothap hong', `mieng -50:1.6 0.7 cuoi ${noiChu(1.5, 5.1, 'cuoito', 0.16)} 8.7 0`] } },
      dien: ['0.4 a nhin b', '0.5 b nhin a', '1.9 b mat vui 0.7', '2.9 a mat vui 0.7', '3.9 b mat vui 0.8', '4.9 a mat vui 3.4', '5.1 b mat chat 1.3', '6.4 b mat vui 2'],
      sua(the, ta, vai) {
        quayMat(the, ['a']); const cuoi = khoang(ta, 4.9, 8.3, 0.3)
        for (const [t, s, d] of [['a', 1, 0], ['b', -1, 0.26]]) {
          const p = the[t]; theoLoi(p, ta, [[1.05 + d, 4.9]], s, 0.9); p.q += 0.03 * cuoi * S(ta * 38 + d * 9); p.dx += 1.2 * cuoi * S(ta * 41 + d); p.rot += s * cuoi * (-3 + 6 * S(ta * 2.4 + d * 8)); p.dy -= 2.2 * cuoi * Math.abs(S(ta * 19))
          const ng = s > 0 ? 'T' : 'P', tr = s > 0 ? 'P' : 'T', noi = khoang(ta, 1.1 + d, 4.9, 0.3); p.tay[ng] = phaTay(p.tay[ng], { c: [-s * 44, -46 - 16 * S(ta * 4.1 + d * 6)], k: 0.95, dai: 58 }, noi)
          p.tay[ng] = phaTay(p.tay[ng], { c: [-s * 14, -13], k: 1.1, dai: 58, tr: 1 }, cuoi); tayToi(vai, the, t, tr, [vai[t].m.x + s * 168, 740 - 26 * Math.abs(S(ta * 9.5)) * (t === 'a' ? cuoi : 0)], khoang(ta, 0.5, 8.8, 0.35), { k: 0.85, dai: 54 })
        }
      },
      dung(x) {
        const D = this.D, mai = el(x.sau, 'g'), ban = el(x.truoc, 'g')
        const b = CHUYEN.map((ten, i) => { let m; const v = bongVe(x.truoc, (g) => { const d = NHAN_VAT[ten], cao = d.cao * 124, rong = d.than.w * 74, lon = 116 / Math.max(cao, rong * 0.82); m = new Muc(g, ten, x.kieu, { x: 0, y: (cao * lon) / 2, lon }); m.gVien.style.display = 'none' }, { rong: 206, cao: 172 }); return Object.assign(v, { ta: (t) => m.ve({ ...m.the(), rot: 7 * S(t * 5), mat: i % 3 === 1 ? 'vui' : null }, { t, dat: 0 }) }) })
        // Mái hiên sọc của quán nước, bàn tròn, hai cốc nước có ống hút.
        mai.innerHTML = Array.from({ length: 11 }, (_, i) => { const X = -26 + i * 98; return mien(`M${X}-20H${X + 98}V26A49 34 0 0 1 ${X} 26Z`, i % 2 ? M.trang : M.cam) }).join('')
        const coc = (m, s) => `<g transform="scale(${s} 1)">${vach('M4-70L22-122H40', M.trang, 8)}${mien(goc([[-30, -92, 4], [30, -92, 4], [23, 0, 7], [-23, 0, 7]]), '#dcebe6')}${mien(goc([[-27, -70, 2], [27, -70, 2], [22, -4, 6], [-22, -4, 6]]), m)}</g>`
        ban.innerHTML = `<ellipse class="dat" cx="512" cy="946" rx="130" ry="14"/>` + vach('M512 760V930', '#7c4326', 26) + vach('M448 938Q512 906 576 938', '#7c4326', 18) + E(512, 760, 170, 25, '#7c4326') + E(512, 750, 170, 25, '#c08a52') + `<g transform="translate(438 756)">${coc('#e59a3f', 1)}</g><g transform="translate(586 756)">${coc('#8fb765', -1)}</g>`
        return (ta, the, { hien }) => {
          const h = kep(hien, 0, 1.05); mai.setAttribute('transform', `translate(0 ${f(-90 * (1 - kep(hien)))})`); ban.style.display = hien > 0.01 ? '' : 'none'; ban.setAttribute('transform', `translate(0 ${f(946 * (1 - h))}) scale(1 ${f(h * 100) / 100})`)
          b.forEach((v, i) => { const a = GIO_CH(i), u = ta - a, k = nay(u / 0.3), tan = i > 5 ? muot((ta - D + 0.5) / 0.3) : muot((u - SONG_CH) / 0.18), t = i % 2 ? 'b' : 'a', [X, Y] = O6[i % 6], c = choMieng(x.vai[t], the[t], i % 2 ? -50 : -33); v(X + 5 * S(ta * 2 + i), Y + 4 * C(ta * 2.3 + i), c[0], c[1], k, ta + i, tan); if (k > 0.02 && tan < 1) v.ta(ta) })
        }
      },
    },
  })

  /* ================= 语: ba con mực, ba thứ tiếng ================= */
  const TIENG = [['a', 196, 296, 300, 1.05], ['b', 512, 218, 296, 2.35], ['c', 826, 296, 312, 3.65]]
  Object.assign(CANH, {
    语: {
      lon: 3.85, dat: 944, D: 8.8, vai: { a: { ai: 'mucban', x: 190, the: { T: 'ep' }, them: ['aothap son', `mieng -50:1.6 ${noiChu(1.1, 2.1)} 5.3 cuoito 8.3 0`] }, b: { ai: 'mucban', x: 512, them: ['aothap cham', `mieng -50:1.6 ${noiChu(2.4, 3.4)} 5.45 cuoito 8.3 0`] }, c: { ai: 'mucban', x: 834, the: { P: 'ep' }, them: ['aothap ngoc', `mieng -50:1.6 ${noiChu(3.7, 4.7)} 5.6 cuoito 8.3 0`] } },
      dien: ['1 b nhin a', '1.1 c nhin a', '2.3 b nhin ta', '2.35 a nhin b', '2.4 c nhin b', '3.6 c nhin ta', '3.65 a nhin c', '3.7 b nhin c', '4.9 a nhin ta', '5 b nhin ta', '5.3 a mat vui 1.8', '5.45 b mat vui 1.8', '5.6 c mat vui 1.8', '1.15 a cui P 13 0.35', '2.35 b vay P 2', '3.7 c cui T 13 0.35', '5.3 a vay P 4', '5.45 b vay P 4', '5.6 c vay T 4'],
      sua(the, ta) { TIENG.forEach(([t, , , , a], i) => { const p = the[t]; theoLoi(p, ta, [[a + 0.05, a + 1.05]]); p.nhinRot *= 0.6; p.dy -= 9 * xung(ta, 5.3 + i * 0.15, 5.7 + i * 0.15); for (const q of ['T', 'P']) if (Math.abs(p.tay[q].c[0]) > 46) p.tay[q].c[0] *= 0.88 }) },
      dung(x) {
        const D = this.D, tu = (s, co, m) => `<text x="0" y="${co * 0.35}" text-anchor="middle" font-size="${co}" fill="${m}">${s}</text>`, ve = [DO_CANH.chuHan('你', { x: -58, y: 0, lon: 122, mau: M.son }) + DO_CANH.chuHan('好', { x: 58, y: 0, lon: 122, mau: M.son }), tu('Hello', 98, M.cham), tu('Xin chào', 63, M.ngoc)], b = TIENG.map(([, , , rong], i) => bongVe(x.truoc, ve[i], { rong, cao: 200 }))
        return (ta, the) => TIENG.forEach(([t, X, Y, , a], i) => { const c = choMieng(x.vai[t], the[t], -50); b[i](X, Y, c[0], c[1] - 60, bung(ta, D, a) * (1 + 0.07 * xung(ta, 5.4 + i * 0.35, 5.85 + i * 0.35)), ta + i) })
      },
    },
  })

  /* ================= 告: loa tay thông báo, sóng lan tới con nào con ấy quay lại nghe ================= */
  /** Loa tay: miệng ngậm ở (0, 0), loa mở sang phải, dài khoảng 170. Chỗ cầm ở (64, 50). */
  DO_CANH.loaTay = (rungLoa = 0) => vach('M58 14L64 54', '#6f7674', 17) + mien(goc([[0, -15, 5], [22, -17, 3], [22, 17, 3], [0, 15, 5]]), '#6f7674') + mien(goc([[20, -23, 5], [80, -34, 4], [150, -74 - rungLoa, 5], [150, 74 + rungLoa, 5], [80, 34, 4], [20, 23, 5]]), M.trang) + mien(goc([[78, -34, 2], [122, -58, 2], [122, 58, 2], [78, 34, 2]]), M.son) + E(150, 0, 17, 78 + rungLoa, '#e3dac6') + E(152, 0, 11, 60 + rungLoa, '#b9ae99')
  const DAN = [['d1', 610, 486, 2.25, 'aothap lam', 170], ['d2', 862, 500, 2.25, 'aothap hong', -170], ['d3', 668, 738, 2.7, 'aothap luc', 180], ['d4', 880, 764, 2.7, 'aothap cam', 150], ['d5', 792, 984, 3, 'aothap nghe', -180]], LOA = 1.5, TOC_LOA = 575, toiLuc = ([, X, Y, l]) => LOA + (Math.hypot(X - 470, Y - 60 * l - 770) - 60) / TOC_LOA
  const LA_LOA = (ta) => Math.max(khoang(ta, 1.45, 3.2, 0.12), khoang(ta, 4.2, 5.5, 0.12))
  Object.assign(CANH, {
    告: {
      lon: 4.6, dat: 962, D: 8.6, vai: { ...Object.fromEntries(DAN.map((d) => [d[0], { ai: 'mucban', x: d[1], y: d[2], lon: d[3] / 4.6, them: [d[4], `mieng -50:1.7 ${(toiLuc(d) + 0.35).toFixed(2)} hau 4.6 cuoi 8.1 0`] }])), muc: { ai: 'muctinh', x: 212, the: { T: 'ep' }, them: ['mieng -33:1.5 0.9 cuoi 1.45 ha 3.2 cuoi 4.2 ha 5.5 cuoi 8.1 0'] } },
      dien: ['0.4 muc nhin phai', ...DAN.map((d) => `${(toiLuc(d) + 0.12).toFixed(2)} ${d[0]} mat tron 0.9`), '6 muc nhin ta', '6.1 muc mat vui 1.2', ...DAN.map(([t], i) => `${(5.7 + i * 0.08).toFixed(2)} ${t} gat`)],
      sua(the, ta, vai) {
        const p = the.muc, noi = LA_LOA(ta); p.gx *= 1.2; p.q += -0.06 * noi + 0.07 * xung(ta, 1, 1.45) + 0.012 * S(ta * 40) * noi; p.rot += 4 * noi - 5 * xung(ta, 1, 1.45)
        // Loa đi theo miệng, tua phải quấn cán loa, tua trái áp thân.
        const [mx, my] = choMieng(vai.muc, p), k = (this.k = khoang(ta, 0.55, 8.05, 0.35)); this.loa = [mx + 44, my + 4]; tayToi(vai, the, 'muc', 'P', [mx + 130, my + 66], k, { k: 0.9, dai: 60, tr: 1 }); p.tay.T = phaTay(p.tay.T, THE_TAY.ep(-1), k)
        DAN.forEach((d, i) => { const q = the[d[0]], a = toiLuc(d), v = nay((ta - a) / 0.42) * (1 - muot((ta - 8.2) / 0.25)); q.goc = d[5] * (1 - v); q.gx = -1.05 * v; q.nhinRot = -3 * v; q.dy -= 10 * xung(ta, a, a + 0.34); q.q += 0.08 * rung(ta, a + 0.34, 17, 6); if (ta < a) q.rot += 1.5 * S(ta * 2 + i); const nghe = khoang(ta, a + 0.6, 7.9, 0.35); if (i % 2 === 0) q.tay.T = phaTay(q.tay.T, { c: [-34, -72], k: 1.2, dai: 62 }, nghe) })
      },
      dung(x) {
        const song = el(x.sau, 'g'), loa = el(x.truoc, 'g'), dau = el(x.truoc, 'g')
        return (ta, the) => {
          for (const [t] of DAN) DO_CANH.quayNguoi(x.vai[t].m, the[t].goc)
          const [X, Y] = this.loa, k = this.k, noi = LA_LOA(ta); loa.style.display = k > 0.02 ? '' : 'none'; loa.innerHTML = `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(-8 + 1.4 * S(ta * 45) * noi)}) scale(${f(k * 142) / 100})">${DO_CANH.loaTay(5 * noi * Math.abs(S(ta * 30)))}</g>` + cham(f(X + 90), f(Y + 60), 19, M.muc)
          viet(song, [[LOA, 7], [4.25, 5]].map(([a, n]) => songBay([X + 214, Y - 30], -14, 830, ta, a, n, { cach: 0.24, d: 1.34, mau: '#f0b49c', w: 18, mo: 40, r0: 60 })).join(''))
          viet(dau, DAN.map((d) => { const a = toiLuc(d) + 0.1, z = Math.min(nay((ta - a) / 0.25), 1 - muot((ta - a - 1) / 0.2)); return z > 0.02 ? `<g transform="translate(${d[1] + 4} ${f(d[2] - 111 * d[3] - 34)}) scale(${f(z * 100) / 100})">${vach('M0-34V-2', M.son, 13)}${cham(0, 20, 8, M.son)}</g>` : '' }).join(''))
        }
      },
    },
  })

  /* ================= 诉: nói thầm bên tai, chuyện trong lòng ================= */
  const THAM = [[1.75, 3.7], [5, 6.2]], timNho = (k) => `<path transform="scale(${f(k * 100) / 100})" d="M0 62C-94-6-74-72-34-70C-14-69 0-52 0-40C0-52 14-69 34-70C74-72 94-6 0 62Z" fill="${M.hong}"/>`
  /** Tiếng thì thầm: mấy tiếng bé tí, khép mở nhanh. */
  const tiTi = (a, b) => Array.from({ length: Math.round((b - a) / 0.13) }, (_, i) => `${(a + i * 0.13).toFixed(2)} ${i % 2 ? 'cuoi' : 'hau'}`).join(' ')
  /** Một chiếc tua thuôn dần theo đường cong bốn điểm; viền giấy chỉ từ quá gốc để gốc liền vào thân. */
  const tuaChe = ([a, b, c, d]) => {
    const N = 22, L = [], R = []
    for (let i = 0; i <= N; i++) { const t = i / N, s = 1 - t, diem = (j) => s * s * s * a[j] + 3 * s * s * t * b[j] + 3 * s * t * t * c[j] + t * t * t * d[j], dao = (j) => s * s * (b[j] - a[j]) + 2 * s * t * (c[j] - b[j]) + t * t * (d[j] - c[j]), dx = dao(0), dy = dao(1), l = Math.hypot(dx, dy) || 1, w = 22 - 9 * t; L.push([diem(0) - dy / l * w, diem(1) + dx / l * w]); R.push([diem(0) + dy / l * w, diem(1) - dx / l * w]) }
    const diemS = (q) => q.map(([X, Y]) => `${f(X)} ${f(Y)}`).join('L'), dau = (ds, k) => `M${diemS(ds.slice(k))}`, mui = (p, q) => `A13 13 0 0 0 ${f(q[0])} ${f(q[1])}`
    const than = `M${diemS(L)}${mui(L[N], R[N])}L${diemS(R.slice().reverse())}Z`, vien = `${dau(L, 6)}${mui(L[N], R[N])}L${diemS(R.slice(6).reverse())}`
    return `<path d="${vien}" fill="none" stroke="${GIAY}" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` + mien(than, M.muc)
  }
  Object.assign(CANH, {
    诉: {
      lon: 5.2, dat: 944, D: 8.8, vai: { noi: { ai: 'muctinh', x: 312, them: [`mieng -35:1.5 0.7 cuoi ${THAM.map(([a, b]) => tiTi(a, b)).join(' ')} 6.3 cuoi 8.3 0`] }, nghe: { ai: 'mucban', x: 736, lon: 4.2 / 5.2, them: ['aothap nghe', 'taimuc T', 'mieng -50:1.6 3 hau 3.9 ha 4.9 hau 6.3 cuoito 8.3 0', 'maHong 6.2 8.4 #ee9aa6'] } },
      dien: ['0.35 noi nhin trai', '0.85 noi nhin phai', '1.3 noi nhin nghe', '1.35 nghe nhin noi', '1.95 nghe nhin ta', '2.95 nghe mat tron 1.1', '4.05 nghe nhin noi', '4.1 nghe mat tron 0.6', '4.25 noi gat', '5 nghe nhin ta', '6.3 nghe mat vui 2', '6.7 noi nhin ta', '7.05 noi mat nhayP 0.75'],
      sua(the, ta, vai) {
        const n = the.noi, g = the.nghe, ghe = Math.max(khoang(ta, 1.25, 3.95, 0.35), khoang(ta, 4.75, 6.45, 0.3)), i = ta < 4.3 ? 0 : 1
        // Nghiêng đầu lại gần nhau (hai thân vẫn hở), chót tua phải che bên miệng.
        n.dy -= 4 * ghe; n.rot += 9 * ghe + 0.8 * S(ta * 21) * khoang(ta, ...THAM[i], 0.1); g.rot -= 5 * ghe
        this.ghe = ghe; const thu = kep(ghe * 2.5); n.tay.P = phaTay(n.tay.P, { c: [14, -28], k: 0.1, dai: 1, nghi: false }, thu)
        g.dy -= 6 * xung(ta, 2.95, 3.3); g.q -= 0.06 * rung(ta, 2.95, 15, 4); for (const t of ['T', 'P']) g.tay[t] = phaTay(g.tay[t], { c: [phia(t) * 46, -50], k: 0.5, dai: 58 }, khoang(ta, 3.95, 4.95, 0.25))
        g.q += 0.02 * S(ta * 30) * khoang(ta, 6.5, 7.6, 0.2)
      },
      dung(x) {
        const D = this.D, che = el(x.truoc, 'g'), b = bongVe(x.truoc, '', { rong: 330, cao: 236 }), g = el(x.truoc, 'g')
        return (ta, the) => {
          const u = muot(kep((this.ghe - 0.15) / 0.85)), m = x.vai.noi.m, P = (a, z) => m.raSan(the.noi, [tron(a[0], z[0], u), tron(a[1], z[1], u)])
          viet(che, this.ghe > 0.02 ? tuaChe([m.raSan(the.noi, [19, -25]), P([30, -12], [44, -16]), P([36, -8], [52, -32]), P([34, -14], [35, -45])]) : '')
          const k = nay((ta - 1.8) / 0.35)
          b(640, 180, 528, 372, k, ta, muot((ta - 8.2) / 0.25)); viet(b.trong, timNho(nay((ta - 1.92) / 0.4) * (1 + 0.08 * Math.max(0, S(ta * 7)) ** 3)))
        }
      },
    },
  })

  /* ================= 叫: gọi với theo, bạn ở xa ngoái lại rồi vẫy ================= */
  const GOI = [[1.15, 2], [4.35, 4.95]], DUONG = [[0, 742, 742, 0.62], [2.1, 812, 676, 0.5], [3.95, 812, 676, 0.5], [6.1, 720, 880, 0.94]]
  Object.assign(CANH, {
    叫: {
      lon: 4.7, dat: 950, D: 9, vai: { ban: { ai: 'mucban', x: 742, y: 742, lon: 4.1 / 4.7, them: ['aothap hong', 'mieng -50:1.6 2.6 hau 3.1 cuoito 8.5 0'] }, goi: { ai: 'muctinh', x: 232, the: { T: 'ep' }, them: [`mieng -33:1.9 0.7 hau 1.15 hato 2 cuoi 4.35 ha 4.95 cuoito 8.5 0`] } },
      dien: ['0.3 goi nhin ban', '2.75 ban mat tron 0.55', '3.4 goi mat vui 0.8', '3.4 ban mat vui 0.6', '3.15 ban vay P 3', '6.25 ban mat vui 1.6', '6.3 goi mat vui 1.5', '6.3 ban vay T 3', '6.4 goi vay P 3'],
      sua(the, ta, vai) {
        const g = the.goi, b = the.ban, s1 = vai.ban.m; quayMat(the, ['goi']); this.c = DO_CANH.dt.buoc(vai, the, 'ban', ta, DUONG, { nhanh: ta > 3 ? 0.6 : 0, nhin: 0 }); b.dat *= 0.2; g.dat *= 0.2
        const v = nay((ta - 2.35) / 0.5); b.goc = 172 * (1 - v); b.gx = -0.85 * v; b.dy -= 9 * xung(ta, 2.2, 2.55); b.q += 0.07 * rung(ta, 2.55, 17, 6)
        for (const [a, e] of GOI) { const z = khoang(ta, a, e, 0.12); g.q += 0.08 * xung(ta, a - 0.4, a) - 0.06 * z; g.rot += -6 * xung(ta, a - 0.4, a + 0.05) + (8 + 0.8 * S(ta * 48)) * z }
        g.tay.P = phaTay(g.tay.P, { c: [43, -53], k: 1, dai: 62 }, khoang(ta, 0.75, 2.4, 0.25));
        // Lần hai: vừa gọi vừa ngoắc lại đây.
        const ng = khoang(ta, 4.1, 5.9, 0.3); g.tay.P = phaTay(g.tay.P, { c: [50 - 12 * S(ta * 11), -78 + 9 * C(ta * 11)], k: 1, dai: 62 }, ng)
      },
      dung(x) {
        khongVien(...Object.values(x.vai)); const D = this.D, t0 = troi(x.sau, '#bfe0ea'), doi1 = daiDat(x.sau, 'M-60 560C120 500 330 545 520 520S860 470 1084 520V1100H-60Z', '#b9cba3'), dat1 = daiDat(x.sau, 'M-60 610C200 570 520 600 760 580S1000 575 1084 570V1100H-60Z', '#a5bd8f'), lo = daiDat(x.sau, 'M836 582C870 640 800 700 700 750C560 820 470 900 420 1100H980C960 960 930 880 916 800C900 720 930 650 872 582Z', '#e6cf9a'), cay = el(x.sau, 'g'), song = el(x.truoc, 'g')
        cay.innerHTML = vach('M0 0V-120', '#7a5233', 24) + cham(0, -190, 82, '#7da657') + cham(-58, -146, 50, '#7da657') + cham(60, -148, 52, '#7da657') + cham(-18, -214, 38, '#91b86b')
        // Bong bóng có hình chính con mực áo hồng: gọi đích danh nó.
        let m; const b = bongVe(x.truoc, (g) => { m = new Muc(g, 'mucban', x.kieu, { x: -34, y: 84, lon: 1.62, them: ['aothap hong'] }); m.gVien.style.display = 'none'; g.insertAdjacentHTML('beforeend', vach('M84-58V14', M.son, 25) + cham(84, 56, 15, M.son)) }, { rong: 330, cao: 246 })
        return (ta, the, { hien }) => {
          const h = kep(hien); t0(h); doi1(hien); dat1(hien); lo(hien); cay.style.display = hien > 0.01 ? '' : 'none'; cay.setAttribute('transform', `translate(964 606) scale(${f(hien * 72) / 100})`); DO_CANH.quayNguoi(x.vai.ban.m, the.ban.goc)
          const c = choMieng(x.vai.goi, the.goi), d = x.vai.ban.m.raSan(the.ban, [0, -60]), k = ta < 4 ? nay((ta - 1.15) / 0.3) : nay((ta - 4.35) / 0.3), tan = ta < 4 ? muot((ta - 3.1) / 0.2) : muot((ta - 6) / 0.2)
          b(372, 206, c[0] + 30, c[1] - 40, k, ta, tan); if (k > 0.02 && tan < 1) m.ve({ ...m.the(), rot: 5 * S(ta * 6) }, { t: ta, dat: 0 })
          const R = Math.hypot(d[0] - c[0], d[1] - c[1]), a = (Math.atan2(d[1] - c[1], d[0] - c[0]) * 180) / PI; viet(song, GOI.map(([t, e]) => songBay(c, a, R - 60, ta, t, e - t > 0.7 ? 5 : 3, { w: 15, mo: 20, d: 0.95, r0: 130 })).join(''))
        }
      },
    },
  })

  /* ================= 询: quầy thông tin, khách đưa bản đồ ra hỏi, nhân viên chỉ đường ================= */
  const QUAY = 716, BD = { x: 556, y: QUAY + 4, k: 1.95 }
  Object.assign(CANH, {
    询: {
      lon: 4.3, dat: 956, D: 9.2, vai: { nv: { ai: 'mucban', x: 840, the: { P: 'ep' }, y: 832, lon: 0.98, them: ['aothap ngoc', `mieng -50:1.6 0.8 cuoi 3.4 hau 3.7 cuoi ${noiChu(4.4, 6.5, 'cuoito')} 8.7 0`] }, bd: { ai: 'bando', x: BD.x, y: BD.y, lon: BD.k / 4.3, rieng: 1 }, khach: { ai: 'dukhach', y: 949, x: 212, lon: 0.94, them: [`mieng -45:1.4 0.8 cuoi ${noiChu(1.5, 2.6, 'hau')} 6.4 cuoito 8.7 0`] } },
      dien: ['0.4 khach nhin nv', '0.5 nv nhin khach', '2.7 khach nhin bd', '2.9 nv nhin bd', '3.4 nv gat', '1.6 bd mat tron 0.5', '2.2 bd nhin khach', '4.3 bd nhin nv', '4.9 bd nhin ta', '6.3 bd mat vui 1.6', '6.45 khach mat vui 1.2', '6.9 nv nhin khach', '7 khach nhin nv', '7.15 khach cui P 14 0.3', '7.2 nv mat vui 1.2'],
      sua(the, ta, vai) {
        const k = the.khach, n = the.nv, b = the.bd, ra = nay((ta - 1.05) / 0.5), D = this.D; nin(vai.bd.m, b, ta, D); b.nhinRot = 0; b.dat = 0; b.hien = ta < 0.95 ? 0 : Math.min(0.35 + 0.65 * ra, 1 - 0.999 * muot((ta - 8.6) / 0.3))
        // Khách rút bản đồ ra, dựng lên mặt quầy.
        vai.bd.m.x = tron(350, BD.x, ra); vai.bd.m.y = tron(820, BD.y, ra) - 60 * xung(ta, 1.05, 1.55); b.rot += -14 * (1 - ra); n.dat = 0
        tayToi(vai, the, 'khach', 'P', [vai.bd.m.x - 160 * b.hien, vai.bd.m.y - 82 * b.hien], khoang(ta, 0.8, 7, 0.25), { k: 0.8, dai: 56, tr: 1 }); theoLoi(k, ta, [[1.5, 2.6]], 1); k.rot += 8 * khoang(ta, 1.5, 3.4, 0.3)
        const [x1, y1] = this.dau(kep((ta - 4.9) / 1.35)), g = 9 * S(kep((ta - 4.35) / 0.5) * 2 * PI) ** 2; theoLoi(n, ta, [[4.4, 6.5]], 0, 0.6); n.nhinRot *= 0.3
        tayToi(vai, the, 'nv', 'T', [x1 + 16, y1 + 14 - g], khoang(ta, 3.85, 6.95, 0.35), { k: -0.5, dai: 60, chi: 1, tr: 1 })
      },
      /** Đầu nét đứt trên bản đồ (cùng đường cong với món thứ ba của NHAN_VAT.bando), tính ra sân. */
      dau: (u) => cong3([[-70, -20], [-30, 2], [66, -34], [58, -88]], u).map((v, j) => (j ? BD.y : BD.x) + v * BD.k),
      dung(x) {
        const D = this.D, q = el(null, 'g'), bien = el(x.sau, 'g'); x.vai.bd.m.g.before(q); const b = bongVe(x.truoc, `<text x="0" y="62" text-anchor="middle" font-size="176" fill="${M.son}">?</text>`, { rong: 250, cao: 220 })
        // Tay nhân viên thò qua mặt quầy, phải nằm trên tấm bản đồ: vẽ lại đúng cánh tay ấy ở lớp trước.
        const cat = maId('qn'); el(el(x.truoc, 'clipPath', { id: cat }), 'path', { d: `M0 0H1024V${QUAY + 6}H0Z` }); const tn = el(el(x.truoc, 'g', { 'clip-path': `url(#${cat})` }), 'use', { href: '#' + x.vai.nv.m.tay.T.da.id, fill: M.muc, stroke: 'var(--giay)', 'stroke-width': 2.6, 'stroke-linejoin': 'round', 'paint-order': 'stroke' })
        q.innerHTML = hop(404, QUAY + 14, 984, 956, 8, '#c08a52') + hop(380, QUAY, 1000, QUAY + 30, 10, '#8a5a30') + hop(440, QUAY + 64, 948, 926, 10, '#a8703c') + cham(694, QUAY + 137, 50, M.cham) + hop(686, QUAY + 128, 702, QUAY + 166, 4, M.trang) + cham(694, QUAY + 110, 9, M.trang)
        bien.innerHTML = vach('M-46-250V-70M46-250V-70', '#8f8a80', 7) + cham(0, 0, 98, M.cham) + `<circle r="84" fill="none" stroke="${M.trang}" stroke-width="7"/>` + cham(0, -40, 15, M.trang) + mien(goc([[-24, -14, 3], [13, -14, 3], [13, 40, 2], [26, 40, 3], [26, 56, 3], [-26, 56, 3], [-26, 40, 3], [-13, 40, 2], [-13, 2, 2], [-24, 2, 3]]), M.trang)
        return (ta, the, { hien }) => {
          const h = kep(hien, 0, 1.05), [mx, my] = choMieng(x.vai.khach, the.khach, -45); q.style.display = hien > 0.01 ? '' : 'none'; q.setAttribute('transform', `translate(0 ${f(956 * (1 - h))}) scale(1 ${f(h * 100) / 100})`); bien.setAttribute('transform', `translate(840 ${f(196 - 420 * (1 - h))}) rotate(${f(5 * rung(ta, 0.7, 7, 1.4))} 0 -250)`)
          { const m = x.vai.nv.m, p = the.nv, co = ta > 3.9 && ta < 6.9; tn.style.display = co ? '' : 'none'; if (co) tn.setAttribute('transform', `matrix(${m.maTran({ ...p, q: p.q - S(ta * 1.9 + m.ph) * 0.011 }).map((v) => v.toFixed(3)).join(' ')})`) }
          b(330, 208, mx + 40, my - 60, nay((ta - 1.4) / 0.3), ta, muot((ta - 4) / 0.2))
        }
      },
    },
  })

  /* ================= 介: đứng giữa, chỉ bên này, chỉ bên kia, rồi thụp xuống cho hai bên chào nhau ================= */
  const TAY_BAT = (ta) => [512, 500 + 13 * S(ta * 15) * khoang(ta, 5.75, 6.95, 0.15)]
  Object.assign(CANH, {
    介: {
      lon: 4.45, dat: 956, D: 9, vai: { trai: { ai: 'mucban', x: 183, y: 940, lon: 0.94, the: { T: 'ep' }, them: ['aothap lam', 'mieng -50:1.6 1.9 cuoi 2.3 cuoito 3.3 cuoi 5.3 cuoito 8.5 0'] }, phai: { ai: 'mucban', x: 841, y: 940, lon: 0.94, the: { P: 'ep' }, them: ['aothap hong', 'mieng -50:1.6 3.7 cuoi 4 cuoito 4.9 cuoi 5.45 cuoito 8.5 0'] }, giua: { ai: 'muctinh', x: 512, them: [`mieng -33:1.8 0.8 cuoi ${noiChu(1.3, 2.5)} ${noiChu(3.05, 4.25)} 5.6 cuoito 8.5 0`] } },
      dien: ['0.6 trai nhin giua', '0.7 phai nhin giua', '1.05 giua nhin trai', '1.9 trai nhin phai', '1.95 trai gat', '2.6 trai gat', '1.6 phai nhin trai', '2.8 giua nhin phai', '3.4 trai nhin phai', '3.65 phai gat', '4.3 phai gat', '4.6 giua nhin ta', '5 phai nhin trai', '5.2 giua nhin len', '5.3 trai mat vui 1.8', '5.4 phai mat vui 1.7', '7.2 giua nhin ta', '7.2 giua mat vui 1.2'],
      sua(the, ta, vai) {
        const g = the.giua, a = the.trai, b = the.phai, chi1 = khoang(ta, 1.05, 2.65, 0.3), chi2 = khoang(ta, 2.8, 4.4, 0.3), nhu = (t) => 16 * S(kep((ta - t) / 0.8) * 2 * PI) ** 2, thup = nay((ta - 4.75) / 0.35) * (1 - muot((ta - 7.15) / 0.35)); g.gx *= 1.25
        theoLoi(g, ta, [[1.3, 2.5]], -1, 0.8); theoLoi(g, ta, [[3.05, 4.25]], 1, 0.8); g.q += 0.36 * thup; g.gy *= 1 - 0.35 * thup
        // Tua chỉ thẳng vào từng con, tua kia đặt lên ngực.
        tayToi(vai, the, 'giua', 'T', [300 - nhu(1.4), 676], chi1, { k: 0.5, dai: 50, chi: 1 }); tayToi(vai, the, 'giua', 'P', [724 + nhu(3.15), 676], chi2, { k: 0.5, dai: 50, chi: 1 })
        // Hai con lạ rướn qua đầu con giữa, bắt tua nhau.
        const bat = khoang(ta, 5.2, 7.25, 0.35), P = TAY_BAT(ta); a.rot += 9 * bat; b.rot -= 9 * bat; a.dy -= 2 * bat; b.dy -= 2 * bat; tayToi(vai, the, 'trai', 'P', [P[0] + 14, P[1]], bat, { k: -0.6, dai: 70 }); tayToi(vai, the, 'phai', 'T', [P[0] - 14, P[1] + 6], bat, { k: -0.6, dai: 70 })
      },
      dung(x) {
        // Nói tới ai thì trong bong bóng hiện chân dung người ấy.
        const g = el(x.truoc, 'g'), b = [['lam', 1.2, 2.65, 400], ['hong', 3.0, 4.45, 624]].map(([ao1, a, e, X]) => { let m; const v = bongVe(x.truoc, (h) => { m = new Muc(h, 'mucban', x.kieu, { x: 0, y: 92, lon: 1.72, them: ['aothap ' + ao1, 'mieng -50:1.6 0 cuoi'] }); m.gVien.style.display = 'none' }, { rong: 270, cao: 250 }); return { v, a, e, X, ta: (t) => m.ve({ ...m.the(), rot: 5 * S(t * 5) }, { t, dat: 0 }) } })
        return (ta, the) => { const c = choMieng(x.vai.giua, the.giua); for (const q of b) { const k = nay((ta - q.a) / 0.3), tan = muot((ta - q.e) / 0.2); q.v(q.X, 212, c[0], c[1] - 60, k, ta, tan); if (k > 0.02 && tan < 1) q.ta(ta) } viet(g, toe(512, 492, (ta - 5.6) / 0.4, { n: 8, r: 52, d: 46, g0: 180, g1: 360 })) }
      },
    },
  })
}
