/* CHỮ TRỪU TƯỢNG · 53. Khái niệm trừu tượng   (giao-viec-23.md)
   Mẻ 3: 公 故 际 交 例 普 泛 情 意 态. Hàm nhỏ ở đầu chép từ tt-53b.js. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung, nin, datChan } = DO_CANH.tien, { so } = DO_CANH.dt
  const M = MAU_SAC, VN = vienGiay(9)
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const ngoiSao = (x, y, r, m = '#f2b632') => (r < 2 ? '' : mien(`M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`, m))
  const chop = (t, l = 0) => ((t + l) % 2.7 < 0.13 ? 'nham' : 'tron')
  /** Đôi mắt của đồ vật: tâm (x, y), cách nhau 2·dx, bán kính r. */
  const mat2 = (x, y, dx, r, { gx = 0, gy = 0, kieu = 'tron' } = {}) => [-1, 1].map((s) => {
    const X = x + s * dx
    if (kieu === 'vui') return vach(`M${f(X - r)} ${f(y + r * 0.35)}Q${f(X)} ${f(y - r * 1.1)} ${f(X + r)} ${f(y + r * 0.35)}`, M.muc, r * 0.45)
    if (kieu === 'nham') return vach(`M${f(X - r)} ${f(y)}H${f(X + r)}`, M.muc, r * 0.45)
    return cham(f(X), f(y), f(r), M.trang, `stroke="${M.muc}" stroke-width="${f(r * 0.22)}"`) + cham(f(X + gx * r * 0.34), f(y + gy * r * 0.34), f(r * 0.55), M.muc) + cham(f(X + gx * r * 0.34 - r * 0.2), f(y + gy * r * 0.34 - r * 0.22), f(r * 0.18), M.trang)
  }).join('')
  const matrix = (m) => `matrix(${m.map((n) => n.toFixed(3)).join(' ')})`
  let MO = 1
  const anTay = (p, t) => { p.tay[t] = { c: [t === 'P' ? 16 : -16, -38], k: 0.1, dai: 1, nghi: false } }
  const hopTron = (x0, y0, x1, y1, r) => goc([[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]])
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const toiCho = (p, m, X, Y) => { p.dx = (X - m.x) / m.s; p.dy = (Y - m.y) / m.s }
  const quayDuoc = (m) => { if (m.quay) return; m.quay = 1; const g = m.maTran.bind(m); m.maTran = (q) => { const r = g(q), k = (q.lat ? -1 : 1) * (q.hep ?? 1); if (k !== 1) { r[0] *= k; r[1] *= k } return r } }
  const tichXanh = (x, y, k) => G(x, y, 0, k, cham(0, 0, 92, '#2fa85a', `stroke="#fffdf6" stroke-width="12"`) + net('M-46 4L-14 36L48-30', '#fffdf6', 28))
  /** Tua vẽ tự do trong toạ độ của một nhân vật: gốc A, điểm uốn B, chót c. */
  /** Độ hiện của cảnh ở khung đang vẽ: tua vẽ đè phải mờ theo lúc mực chảy về chữ. */
  const tuTua = (x, cha = x.truoc, rong = [4.4, 3.2, 2]) => {
    const g = el(cha, 'g'), v = el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = el(g, 'path', { fill: 'var(--muc)' }), w = rongTay(...rong)
    const ve = (m, p, A, B, c, z = 1) => {
      g.style.display = z > 0.02 && MO > 0.02 ? '' : 'none'; if (z <= 0.02 || MO <= 0.02) return
      g.style.opacity = r2(MO)
      const t = (q) => [tron(A[0], q[0], z), tron(A[1], q[1], z)], C_ = t(c), B_ = t(B)
      d.setAttribute('d', khucTua(A, B_, C_, w)); v.setAttribute('d', khucTua(A, B_, C_, w, 0.2, 1)); g.setAttribute('transform', matrix(m.maTran(p)))
    }
    return ve
  }
  /** Tua từ vai A (toạ độ mực), điểm uốn và chót tính trên sân. */
  const voi = (T, m, p, A, B, C_, z = 1) => T(m, p, A, m.vaoRieng(p, B), m.vaoRieng(p, C_), z)
  /** Bọc nét vẽ trong toạ độ riêng của một nhân vật. */
  const theo = (m, p, s) => `<g transform="${matrix(m.maTran(p))}">${s}</g>`
  const tron2 = (A, B, u) => [tron(A[0], B[0], u), tron(A[1], B[1], u)]
  const DAY = [4.9, 3.9, 0.8]
  const tay2 = (x, cha = x.truoc) => tuTua(x, cha, DAY)
  /** Gốc tua ở thân, ngang áo (y = -26): b = -1 bên trái, 1 bên phải. */
  const vaiT = (b) => [22 * b, -26]
  /** Tua tới điểm C_ trên sân, khuỷu B trên sân. */
  const den = (T, m, p, b, B, C_, z = 1) => voi(T, m, p, vaiT(b), B, C_, z)
  /** Tua buông: khuỷu cong ra, chót nằm ngoài thân. */
  const thaTua = (T, m, p, b, z = 1) => T(m, p, vaiT(b), [50 * b, -30], [42 * b, -6], z)
  /** Tua từ tư thế buông chuyển dần sang tới điểm (B, C_) trên sân, u từ 0 tới 1. */
  const chuyen = (T, m, p, b, u, B, C_) => { const B0 = m.raSan(p, [50 * b, -30]), C0 = m.raSan(p, [42 * b, -6]); den(T, m, p, b, tron2(B0, B, u), tron2(C0, C_, u)) }
  const tron1 = (a) => muot(kep(a))
  /** Sao loé thành chùm, chớp nhẹ. */
  const chumSao = (ds, t, u, mau = '#ffc933') => ds.map(([x, y, r], i) => ngoiSao(x, y, r * u * (0.75 + 0.35 * S(t * 8 + i * 2.3)), mau)).join('')
  /** Khúc chót tua vắt ngang cán đang cầm, tâm (X, Y), nghiêng g độ. */
  const cuon = (X, Y, g, m, k = 1) => { const r = 11 * m.s * k, d = 'M' + f(-r) + ' ' + f(r * 0.5) + 'Q' + f(0) + ' ' + f(-r * 0.6) + ' ' + f(r) + ' ' + f(-r * 0.05); return `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)})">${net(d, GIAY, 6.4 * m.s * k + 9)}${net(d, 'var(--muc)', 6.4 * m.s * k)}</g>` }
  const VT = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  const vienDo = (m, p, D, a, w = 17) => (a <= 0.02 ? '' : theo(m, p, mo(a, `<path d="${D}" fill="none" stroke="#e2231a" stroke-width="${w}" stroke-linejoin="round"/>`)))
  const dauX = (x, y, k) => G(x, y, 0, k, cham(0, 0, 60, '#e2402f', 'stroke="#fffdf6" stroke-width="9"') + net('M-24-24L24 24M24-24L-24 24', '#fffdf6', 18))
  /** Khối chữ nhật theo góc trái trên và bề rộng, bề cao. */
  const khoiW = (x, y, w, h, r, m, a) => hop(x, y, x + w, y + h, r, m, a)
  /** Đồ vật phẳng một màu, không mắt (mat.to = 0) hoặc có mắt. */
  const hinhTron = (x, y, r) => `M${f(x - r)} ${f(y)}C${f(x - r)} ${f(y - r * 0.55)} ${f(x - r * 0.55)} ${f(y - r)} ${f(x)} ${f(y - r)}C${f(x + r * 0.55)} ${f(y - r)} ${f(x + r)} ${f(y - r * 0.55)} ${f(x + r)} ${f(y)}C${f(x + r)} ${f(y + r * 0.55)} ${f(x + r * 0.55)} ${f(y + r)} ${f(x)} ${f(y + r)}C${f(x - r * 0.55)} ${f(y + r)} ${f(x - r)} ${f(y + r * 0.55)} ${f(x - r)} ${f(y)}Z`
  const khoiD = (w, h, r = 24) => hopTron(-w / 2, -h, w / 2, 0, r)
  const vat53 = (ten, w, h, D, mau, mat = { x: 0, y: -h / 2, to: 0 }) => vat(ten, w, h, D, mat, () => [], { mau: { mau } })

  /* ---------- Hàm riêng của mẻ 1 ---------- */
  const cung = (A, B, u, h = 0) => [tron(A[0], B[0], u), tron(A[1], B[1], u) - h * S(PI * kep(u))]
  const nhay = (t, a, b) => (t < a || t > b ? 0 : 0.5 - 0.5 * C(((t - a) / 0.55) * PI * 2))
  const bong = (X, Y, r, a = 0.16) => `<ellipse cx="${f(X)}" cy="${f(Y)}" rx="${f(r)}" ry="${f(r * 0.16)}" fill="#000" opacity="${a}"/>`
  /** Tua buông hai bên. */
  const buongTay = (T, m, p, z = 1) => { thaTua(T[0], m, p, -1, z); thaTua(T[1], m, p, 1, z) }
  const rad = (g) => (g * PI) / 180
  const may = (X, Y, k, m = '#fffdf6') => `<g transform="translate(${f(X)} ${f(Y)}) scale(${r2(k)})">${mien('M-110 30Q-150 24-136-8Q-124-34-88-26Q-74-70-24-60Q14-92 56-52Q98-66 106-26Q150-22 140 10Q134 34 100 30Z', m)}</g>`
  function pha53(a, b, u) { return '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), kep(u))).toString(16).padStart(2, '0')).join('') }
  const muiTen = (d, mau = M.son, w = 26) => `<path d="${d}" fill="none" stroke="#fffdf6" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
  /* ---------- Hàm riêng của mẻ 2 ---------- */
  const tich = (x, y, k) => G(x, y, 0, k * 0.72, cham(0, 0, 92, '#2fa85a', `stroke="#fffdf6" stroke-width="12"`) + net('M-46 4L-14 36L48-30', '#fffdf6', 28))
  const khungChu = (x, y, s, co, nen_ = '#fffdf6', vien = M.muc) => cham(f(x), f(y), f(co * 0.78), nen_, `stroke="${vien}" stroke-width="7"`) + so(x, y, s, co)
  const bongNoi = (x, y, k, ruot, duoi = 1) => G(x, y, 0, k, mien(`M${-20 * duoi} 46L${8 * duoi} 88L${22 * duoi} 46Z`, '#fffdf6') + cham(0, 0, 58, '#fffdf6') + ruot)
  const trai = (x, y, k, mau = '#e2486a') => (k <= 0.02 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})" d="M0 34C-52 0-44-40-22-40C-8-40 0-28 0-20C0-28 8-40 22-40C44-40 52 0 0 34Z" fill="${mau}" stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"/>`)
  const xuTien = (x, y, k, r = 34) => G(x, y, 0, (k * r) / 34, cham(0, 0, 34, '#f2b632', 'stroke="#fffdf6" stroke-width="6"') + cham(0, 0, 22, 'none', 'stroke="#a8741a" stroke-width="6"') + net('M0 -10V10', '#a8741a', 9))
  const buocDi = (p, w, k) => { if (k > 0.02) { p.chan = (i, c) => [c[0] + S(w + i * 1.7) * 4 * k, c[1] - Math.max(0, S(w * 1.0 + i * 2.1)) * 9 * k]; p.dy -= 5 * Math.abs(S(w * 0.5)) * k; p.rot += 3 * S(w * 0.5) * k } }
  const doan = (t, a, b) => tron1((t - a) / 0.25) * (1 - tron1((t - b) / 0.25))

  /* ---------- Hàm riêng của mẻ 3 ---------- */
  /** Che hai tua của mực để tự vẽ. */
  const anHai = (p) => { anTay(p, 'T'); anTay(p, 'P') }
  const trenSan = (m, p, c) => m.raSan(p, c)
  const elip = (x, y, a, b, m, th = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(a)}" ry="${f(b)}" fill="${m}" ${th}/>`
  const bongCham = (x, y, k, ruot, r = 68) => G(x, y, 0, k, cham(0, 0, r, '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + ruot)

  /* ================= 公: ghế đá và vòi nước công viên, ai cũng dùng ================= */
  // 0.4 mực · 1.7 cụ già · 3.5 em bé · 5.3 con chó: lần lượt đứng đúng một chỗ uống nước ở cùng một vòi.
  const LUOT = [1.7, 3.5, 5.3], CHO_DUNG = [420, 950], VOI = [602, 846]
  const GHE = [{ k: 'ong', x: 108, y: 724, lon: 1.95, to: 2.75 }, { k: 'be', x: 262, y: 722, lon: 2.6, to: 3.9 }, { k: 'cho', x: 420, y: 730, lon: 2.3, to: 3.4 }]
  const toiVoi = (t, i) => tron1((t - LUOT[i]) / 0.5) * (1 - tron1((t - LUOT[i] - 1.3) / 0.5))
  CANH.公 = {
    lon: 1, dat: 960, D: 8.6,
    vai: {
      ong: { ai: 'ong', x: 108, y: 724, lon: 1.95, them: ['mieng 0 cuoi 2.3 cuoito 3.6 cuoi 7 cuoito'] },
      be: { ai: 'embe', x: 262, y: 722, lon: 2.6, them: ['mieng 0 cuoi 4.1 cuoito 5.4 cuoi 7 cuoito'] },
      cho: { ai: 'cho', x: 420, y: 730, lon: 2.3 },
      muc: { ai: 'muctinh', x: 420, y: 955, lon: 3.2, them: ['aomau cham', 'mieng 0 cuoito 1.6 cuoi 7.1 cuoito'] },
    },
    dien: [],
    sua(the, ta, vai) {
      GHE.forEach((g, i) => {
        const q = the[g.k], u = toiVoi(ta, i); q.dat = 0
        toiCho(q, vai[g.k].m, tron(g.x, CHO_DUNG[0], u), tron(g.y, CHO_DUNG[1], u) - 40 * Math.abs(S(u * PI * 2)) * (u < 0.999 ? 1 : 0))
        q.hien = tron(1, g.to / g.lon, u)
        if (u > 0.98) { q.gx = 0.9; q.mat = 'vui'; q.q += 0.04 * S(ta * 16) }
      })
      const p = the.muc; anHai(p); p.dat = 0
      const u = tron1((ta - 1.4) / 0.6)
      toiCho(p, vai.muc.m, tron(420, 846, u), 955 - 30 * S(PI * u))
      buocDi(p, ta * 15, doan(ta, 1.4, 1.8))
      if (ta < 1.4) { p.gx = 0.9; p.mat = 'vui'; p.rot += 9 * tron1((ta - 0.3) / 0.3); p.q += 0.03 * S(ta * 16) }
      else if (ta < 7.1) { const i = ta < 3.5 ? 0 : ta < 5.3 ? 1 : 2; p.gx = toiVoi(ta, i) > 0.5 ? -0.9 : -0.7; p.gy = 0.1 } else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, M3 = GHE.map((g) => x.vai[g.k].m), sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#d3eefc')
        for (const [X, Y, r] of [[60, 430, 100], [190, 390, 130], [330, 450, 96], [930, 420, 130], [800, 470, 90]]) s += net(`M${X} ${Y + 60}V660`, '#8a5a32', 26) + cham(X, Y, r, '#6fae5c', 'stroke="#fffdf6" stroke-width="8"')
        s += may(590, 170, 0.9) + may(240, 130, 0.6)
        s += khoiW(-20, 640, 1044, 420, 0, '#a9d18e') + mien('M-20 900Q300 860 640 892T1024 884V1044H-20Z', '#e8d3a8')
        // Ghế đá dài.
        s += khoiW(40, 610, 440, 44, 20, '#b9c0c6', VT) + khoiW(58, 650, 20, 76, 6, '#8f989f') + khoiW(442, 650, 20, 76, 6, '#8f989f') + khoiW(24, 718, 476, 40, 16, '#cfd5da', VT) + khoiW(58, 758, 46, 62, 10, '#9aa2a9', VT) + khoiW(420, 758, 46, 62, 10, '#9aa2a9', VT)
        // Chỗ đứng chung trước vòi.
        const ai = LUOT.findIndex((t0) => ta > t0 + 0.4 && ta < t0 + 1.45), sang = ai >= 0 || ta < 1.45
        s += elip(CHO_DUNG[0], CHO_DUNG[1], 118, 30, sang ? '#f2c94c' : '#c9c2b2', 'stroke="#fffdf6" stroke-width="9"')
        // Trụ vòi và chậu đá.
        s += khoiW(582, 862, 96, 96, 14, '#8f989f', VT) + mien('M546 846H714Q710 894 660 896H600Q550 894 546 846Z', '#cfd5da', VT) + elip(630, 848, 84, 16, '#5ab8ef') + khoiW(628, 788, 22, 58, 8, '#6d7680', VT) + net('M640 796Q604 780 600 810', '#6d7680', 18)
        sau(mo(h, s))
        // Tia nước vòng cung tới miệng người đang uống.
        let v = ''
        let mieng = null
        if (ai >= 0) { const m = M3[ai], q = the[GHE[ai].k]; mieng = trenSan(m, q, [ai === 2 ? 6 : 0, ai === 2 ? -48 : -32]) }
        else if (ta > 0.4 && ta < 1.45) mieng = trenSan(Mm, p, [5, -36])
        if (mieng) {
          const t0 = ai >= 0 ? LUOT[ai] + 0.4 : 0.4, t1 = ai >= 0 ? LUOT[ai] + 1.45 : 1.45, u = kep((ta - t0) / 0.2)
          const C_ = [mieng[0] + 100, Math.min(VOI[1], mieng[1]) - 44], P = (k) => [(1 - k) ** 2 * VOI[0] + 2 * k * (1 - k) * C_[0] + k * k * mieng[0], (1 - k) ** 2 * VOI[1] + 2 * k * (1 - k) * C_[1] + k * k * mieng[1]]
          const d = 'M' + Array.from({ length: 13 }, (_, i) => P((i / 12) * u).map(f).join(' ')).join('L')
          let w = net(d, '#fffdf6', 30) + net(d, '#3fa7e8', 19)
          if (u >= 1) for (let i = 0; i < 4; i++) { const k = (ta * 2.4 + i / 4) % 1; w += cham(f(mieng[0] + (i % 2 ? 1 : -1) * (20 + 34 * k)), f(mieng[1] + 70 * k * k - 20 * k), f(9 * (1 - k)), '#3fa7e8', 'stroke="#fffdf6" stroke-width="3"') }
          v += mo(1 - tron1((ta - t1 + 0.15) / 0.15), w)
        }
        ve(mo(h, v))
        buongTay(T, Mm, p)
        o_(mo(h, ta > 7.2 ? chumSao([[500, 560, 30], [90, 520, 26], [720, 620, 24], [330, 540, 22]], ta, tron1((ta - 7.2) / 0.3), '#f2a81a') : ''))
      }
    },
  }

  /* ================= 故: mèo nhìn thẳng mực mà gạt cốc cho rơi ================= */
  // 0.4–1.5 hai bên nhìn nhau · 1.6 / 2.6 / 3.6 gạt ba nhịp · 4.3 cốc chênh vênh · 4.8 rơi, vỡ · mèo tỉnh bơ, mực há hốc.
  NHAN_VAT.meo53 = { ...NHAN_VAT.conmeo, mon: (...a) => NHAN_VAT.conmeo.mon(...a).filter((q) => q.lop !== 'truoc') }
  const NHIP = [1.6, 2.6, 3.6], BAN_Y = 690
  const cocX = (t) => 586 - 50 * tron1((t - NHIP[0] - 0.2) / 0.22) - 50 * tron1((t - NHIP[1] - 0.2) / 0.22) - 50 * tron1((t - NHIP[2] - 0.2) / 0.22)
  const COC = 'M-50 -108H50L40 -8Q38 0 28 0H-28Q-38 0 -40 -8Z'
  const cocVe = (kieu, gx) => mien(COC, '#fffdf6', `stroke="${M.muc}" stroke-width="7" stroke-linejoin="round"`) + net('M-42 -30H42', '#e2685a', 16) + elip(0, -106, 46, 9, '#8fd0f2', `stroke="${M.muc}" stroke-width="5"`) + mat2(0, -70, 19, 14, { gx, gy: kieu === 'so' ? -0.4 : 0.3 }) + (kieu === 'so' ? elip(0, -44, 9, 12, M.muc) : net('M-10 -46Q0 -52 10 -46', M.muc, 5))
  CANH.故 = {
    lon: 1, dat: 950, D: 8.6,
    vai: {
      meo: { ai: 'meo53', x: 760, y: BAN_Y, lon: 2.7, rieng: 1 },
      muc: { ai: 'muctinh', x: 184, y: 955, lon: 3.35, them: ['aomau cham', 'mieng 0 cuoi 1.6 ngang 4.3 ha 8 meu'] },
    },
    dien: [],
    sua(the, ta) {
      const c = the.meo; c.hien = 1; c.mo = tron1(ta / 0.35); c.dat = 0; c.gx = -1; c.gy = ta > 5 ? 0.3 : 0.1
      if (ta > 5.6 && ta < 5.85) c.mat = 'vui'
      const p = the.muc; anHai(p); p.dat = 0
      p.gx = ta < 4.8 ? 0.9 : 0.8; p.gy = ta < 4.8 ? -0.6 : ta < 6 ? 0.8 : -0.6
      if (ta > 4.3) p.mat = 'long'
      p.dy -= 30 * xung(ta, 5.05, 5.5); p.q -= 0.06 * xung(ta, 5.05, 5.5)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.meo.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, c = the.meo
        let s = nen('#f8e7c8')
        s += khoiW(652, 90, 270, 220, 22, '#bfe4f7', VT) + net('M787 96V304M658 200H916', '#fffdf6', 12) + khoiW(90, 140, 190, 150, 14, '#fffdf6', 'stroke="#c9a25a" stroke-width="12"') + khoiW(104, 154, 162, 122, 6, '#a9d8c8') + mien('M132 215Q172 172 214 211L246 188Q238 215 246 242L214 219Q172 258 132 215Z', '#f2801f') + cham(162, 209, 6, M.muc)
        s += khoiW(-20, 945, 1044, 110, 0, '#b98a62') + net('M-20 945H1044', '#8a6444', 9)
        s += khoiW(452, BAN_Y + 30, 34, 224, 8, '#8a5a32', VT) + khoiW(930, BAN_Y + 30, 34, 224, 8, '#8a5a32', VT) + khoiW(420, BAN_Y - 4, 584, 40, 12, '#c98d50', VT)
        sau(mo(h, s))
        let v = ''
        const roi = kep((ta - 4.75) / 0.4)
        // Chân mèo vươn ra gạt cốc.
        const goc_ = Mc.raSan(c, [-17, -34]), nghi_ = Mc.raSan(c, [-22, -6])
        let dich = 0, do_ = 0
        for (const t0 of NHIP) { const k = tron1((ta - t0) / 0.2) * (1 - tron1((ta - t0 - 0.55) / 0.22)); if (k > do_) do_ = k }
        const cx = cocX(ta)
        dich = tron2(nghi_, [cx + 56, BAN_Y - 56], do_)
        const tayMeo = `M${f(goc_[0])} ${f(goc_[1])}Q${f(tron(goc_[0], dich[0], 0.45))} ${f(goc_[1] - 40 * do_)} ${f(dich[0])} ${f(dich[1])}`
        v += net(tayMeo, '#fffdf6', 52) + net(tayMeo, '#6d6764', 40) + elip(dich[0], dich[1], 27, 23, '#fffdf6', 'stroke="#6d6764" stroke-width="7"')
        // Mắt nhìn thẳng sang mực, mí sụp: tỉnh bơ. Chớp chậm một cái sau khi cốc vỡ.
        const nham_ = ta > 5.6 && ta < 5.95
        v += theo(Mc, c, [-14.5, 14.5].map((X) => (nham_ ? cham(X, -72, 11, '#6d6764') + net(`M${X - 9} -72h18`, M.muc, 3.4) : cham(X, -72, 11, '#ffe27a', `stroke="${M.muc}" stroke-width="2.4"`) + cham(X - 4.6, -70.5, 5.4, M.muc) + cham(X - 6.4, -72.6, 1.6, M.trang) + `<path d="M${X - 12} -73A12 12 0 0 1 ${X + 12} -73Z" fill="#6d6764"/>` + net(`M${X - 11.5} -73h23`, M.muc, 2.8))).join(''))
        // Cốc: trượt, chênh vênh ở mép bàn, rơi.
        const chenh = tron1((ta - 4.3) / 0.4)
        if (roi < 1) {
          const lac = -16 * chenh * (1 - roi) - 3 * S(ta * 30) * doan(ta, 4.3, 4.6)
          const X = tron(cx, 388, roi), Y = BAN_Y + (945 - BAN_Y) * roi * roi - 10 * S(PI * roi)
          v += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(tron(lac, -120, roi))})">${cocVe(ta > 4.2 ? 'so' : 'thuong', ta > 4.2 ? -0.5 : 0.9)}</g>`
        } else {
          const n = nay((ta - 5.15) / 0.3)
          v += mo(1, G(390, 940, 0, 0.3 + 0.7 * n, elip(0, 4, 100, 18, '#8fd0f2') + mien('M-84 0L-70 -46L-40 -18L-34 0Z', '#fffdf6', `stroke="${M.muc}" stroke-width="6" stroke-linejoin="round"`) + mien('M-22 2L-6 -62L16 -30L30 -50L40 0Z', '#fffdf6', `stroke="${M.muc}" stroke-width="6" stroke-linejoin="round"`) + mien('M50 2L78 -34L92 -8L86 4Z', '#fffdf6', `stroke="${M.muc}" stroke-width="6" stroke-linejoin="round"`)))
          const no = doan(ta, 5.15, 5.6)
          v += mo(no, net('M300 870L270 838M392 842V800M478 872L506 842', '#e2231a', 14))
        }
        ve(mo(h, v))
        const sot = tron1((ta - 5.05) / 0.25)
        if (sot > 0.02) { chuyen(T[0], Mm, p, -1, sot, Mm.raSan(p, [-60, -40]), Mm.raSan(p, [-52, -86])); chuyen(T[1], Mm, p, 1, sot, Mm.raSan(p, [58, -18]), Mm.raSan(p, [50, 2])) } else buongTay(T, Mm, p)
        o_(mo(h, G(300, 470, 0, nay((ta - 5.2) / 0.3), so(0, 0, '!', 110, '#e2231a'))))
      }
    },
  }

  /* ================= 际: giữa hai lá cờ, máy bay qua lại ================= */
  // Hai bờ, hai lá cờ trơn khác màu · máy bay bay qua bay lại · khoảng giữa nháy đỏ từ 2.2.
  const bayX = (t) => 512 - 148 * C(((t - 0.6) / 2.6) * PI)
  const bayHuong = (t) => (S(((t - 0.6) / 2.6) * PI) >= 0 ? 1 : -1)
  const mayBay = (gx) => mien('M-104 -4Q-104 -40 -56 -40H50Q110 -36 112 0Q110 36 50 40H-56Q-86 38-92 20Z', '#fffdf6', `stroke="${M.muc}" stroke-width="7" stroke-linejoin="round"`) + mien('M-98 -24L-116 -86H-82L-46 -36Z', '#e2685a', `stroke="${M.muc}" stroke-width="7" stroke-linejoin="round"`) + mien('M-30 8H24L-14 76H-52Z', '#e2685a', `stroke="${M.muc}" stroke-width="7" stroke-linejoin="round"`) + mat2(52, -8, 22, 14, { gx }) + net('M40 18Q56 28 72 18', M.muc, 6)
  const co = (X, huong, mau, t) => {
    const a = 9 * S(t * 4), b = 9 * S(t * 4 - 1.6)
    return net(`M${X} 806V214`, '#fffdf6', 28) + net(`M${X} 806V214`, '#8a6444', 16) + cham(X, 206, 18, '#f2c94c', 'stroke="#fffdf6" stroke-width="6"') + mien(`M${X} 232Q${f(X + huong * 70)} ${f(218 + a)} ${f(X + huong * 130)} ${f(232 + b)}T${f(X + huong * 196)} ${f(236 + a)}V${f(358 + a)}Q${f(X + huong * 150)} ${f(346 + b)} ${f(X + huong * 100)} ${f(358 + b)}T${X} 356Z`, mau, VT)
  }
  CANH.际 = {
    lon: 1, dat: 850, D: 8.6,
    vai: {
      ban: { ai: 'muctinh', x: 850, y: 862, lon: 3.15, them: ['aomau nghe', 'mieng 0 cuoi 3 cuoito 4.4 cuoi 6 cuoito'] },
      muc: { ai: 'muctinh', x: 174, y: 862, lon: 3.3, them: ['aomau lam', 'mieng 0 cuoi 2.2 ha 3 cuoito 4.4 cuoi 6 cuoito'] },
    },
    dien: [],
    sua(the, ta) {
      for (const [k, b] of [['muc', 1], ['ban', -1]]) {
        const p = the[k]; anHai(p); p.dat = 0
        p.gx = kep((bayX(ta) - (b > 0 ? 200 : 824)) / 340, -1, 1); p.gy = -0.8
        if (ta > 6.4) p.mat = 'vui'
      }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.ban.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], Tb = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.ban
        const nh = ta > 2.2 ? 0.5 - 0.5 * C((ta - 2.2) * 5.6) : 0
        let s = nen('#cfeafc') + may(510, 130, 0.9) + may(300, 520, 0.5) + may(730, 540, 0.55)
        s += khoiW(-20, 816, 1044, 240, 0, '#4fa3d9')
        // Khoảng giữa nháy đỏ.
        if (nh > 0.01) s += mo(nh, khoiW(330, 816, 364, 240, 0, '#ef4a3a'))
        for (let i = 0; i < 6; i++) { const X = 345 + (i % 3) * 122 + 10 * S(ta * 2 + i), Y = 884 + Math.floor(i / 3) * 74; s += net(`M${f(X)} ${Y}q18 -16 36 0t36 0`, '#d4eefc', 10) }
        s += mien('M-20 816H290Q340 824 344 880L352 1044H-20Z', '#8fc46f', VT) + mien('M1044 816H734Q684 824 680 880L672 1044H1044Z', '#8fc46f', VT)
        s += co(58, 1, '#2f62c9', ta) + co(966, -1, '#f2b632', ta + 0.8)
        sau(mo(h, s))
        let v = ''
        const bx = bayX(ta), hg = bayHuong(ta), by = 330 + 26 * S(ta * 2.4)
        // Vệt đường bay.
        v += `<path d="M360 436Q512 396 664 436" fill="none" stroke="#fffdf6" stroke-width="12" stroke-dasharray="4 34" stroke-linecap="round"/>`
        v += `<g transform="translate(${f(bx)} ${f(by)}) scale(${hg} 1) rotate(${f(-3 * S(ta * 2.4))})">${mayBay(0.6)}</g>`
        // Mũi tên hai đầu giữa hai bờ.
        if (ta > 2.2) v += G(512, 672, 0, nay((ta - 2.2) / 0.3) * (1 + 0.08 * nh), muiTen('M-150 0H150M-110 -40L-152 0L-110 40M110 -40L152 0L110 40', pha53('#ef8a7c', '#d9180c', nh), 28))
        ve(mo(h, v))
        const vay_ = doan(ta, 3.4, 5.6)
        thaTua(T[0], Mm, p, -1); thaTua(Tb[1], Mb, q, 1)
        if (vay_ > 0.02) { chuyen(T[1], Mm, p, 1, vay_, Mm.raSan(p, [60, -34]), Mm.raSan(p, [62 + 6 * S(ta * 11), -82])); chuyen(Tb[0], Mb, q, -1, vay_, Mb.raSan(q, [-60, -34]), Mb.raSan(q, [-62 - 6 * S(ta * 11), -82])) } else { thaTua(T[1], Mm, p, 1); thaTua(Tb[0], Mb, q, -1) }
        o_(mo(h, ''))
      }
    },
  }

  /* ================= 交: viết xong bài, đưa tận tay cô giáo ================= */
  // 0.4–1.7 viết · 2.0 đứng dậy · 2.4–3.3 đi tới · 3.6–4.6 hai bên cùng cầm tờ bài · 4.7–5.4 cô đặt lên chồng bài · 5.5 dấu tích.
  const BAI = () => khoiW(-48, -62, 96, 124, 10, '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + net('M-28 -34H28M-28 -12H28M-28 10H12', '#9aa7b5', 7) + net('M-24 34L-12 46L10 24', '#e2231a', 9)
  const CHONG = [686, 808]
  CANH.交 = {
    lon: 1, dat: 940, D: 8.6,
    vai: {
      co: { ai: 'cogiaomau49', x: 862, y: 866, lon: 2.75, rieng: 1 },
      muc: { ai: 'muctinh', x: 214, y: 935, lon: 3.3, them: ['aomau cham', 'mieng 0 ngang 1.8 cuoi 3.6 cuoito'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const q = the.co; q.hien = 1; q.mo = tron1(ta / 0.35); q.dat = 0; q.gx = -0.8; q.gy = ta > 4.7 && ta < 5.5 ? 0.9 : 0; if (ta > 5.5) q.mat = 'vui'
      const p = the.muc; anHai(p); p.dat = 0
      const dung_ = tron1((ta - 1.95) / 0.35), di = tron1((ta - 2.4) / 0.9)
      toiCho(p, vai.muc.m, tron(214, 476, di), 935 - 0 * dung_)
      buocDi(p, ta * 15, doan(ta, 2.4, 3.1))
      p.q += 0.08 * (1 - dung_)
      if (ta < 1.8) { p.gy = 0.9; p.gx = 0.5 + 0.3 * S(ta * 9) } else if (ta < 3.4) { p.gx = 0.9 } else if (ta < 5.5) { p.gx = 0.9; p.gy = -0.2 } else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.co.m, sau = lop(x, x.sau), ban = lop(x), ve = lop(x), T = [tay2(x), tay2(x)], Tc = tay2(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.co
        let s = nen('#f8ecd2')
        s += khoiW(300, 90, 470, 270, 18, '#2f5a47', 'stroke="#b9793f" stroke-width="18"') + net('M356 160H530M356 215H470M356 270H560', '#d8e8df', 10) + khoiW(56, 110, 180, 190, 18, '#bfe4f7', VT) + net('M146 116V294', '#fffdf6', 12)
        s += khoiW(-20, 935, 1044, 120, 0, '#b98a62') + net('M-20 935H1044', '#8a6444', 9)
        sau(mo(h, s))
        // Bàn học trò (trái) và bàn cô (giữa phải).
        let b = khoiW(46, 868, 28, 110, 6, '#8a5a32', VT) + khoiW(338, 868, 28, 110, 6, '#8a5a32', VT) + khoiW(26, 850, 360, 36, 12, '#c98d50', VT)
        b += khoiW(636, 808, 368, 172, 14, '#9a6232', VT) + khoiW(620, 792, 400, 36, 12, '#c98d50', VT)
        ban(mo(h, b))
        let v = ''
        // Chồng bài cả lớp trên bàn cô.
        const nhun = xung(ta, 5.35, 5.65)
        for (let i = 0; i < 4; i++) v += khoiW(CHONG[0] - 58 + (i % 2) * 8, CHONG[1] - 34 - i * 17 + nhun * 6, 116, 20, 4, '#fffdf6', `stroke="${M.muc}" stroke-width="4"`)
        // Tờ bài.
        const viet = 1 - tron1((ta - 1.8) / 0.25), trao = tron1((ta - 3.3) / 0.35), dat_ = tron1((ta - 4.7) / 0.55)
        const ban_ = [292, 848], giua = [660, 600]
        const cam = Mm.raSan(p, [62, -84])
        const nhac = tron1((ta - 2.0) / 0.35)
        let P = tron2(tron2(tron2(ban_, cam, nhac), giua, trao), [CHONG[0], CHONG[1] - 94], dat_)
        const nam = tron1((ta - 5.2) / 0.3)
        P = tron2(P, [CHONG[0], CHONG[1] - 92], nam)
        const bep = Math.max(1 - nhac, nam)
        v += `<g transform="translate(${f(P[0])} ${f(P[1] + bep * 4)}) scale(${r2(1)} ${r2(tron(1, 0.24, bep))})">${BAI()}</g>`
        // Bút.
        if (viet > 0.02) { const bx = 300 + 22 * S(ta * 17) * (ta > 0.4 ? 1 : 0); v += mo(viet, net(`M${f(bx)} 838l26 -66`, '#fffdf6', 24) + net(`M${f(bx)} 838l26 -66`, '#f2b632', 14)) }
        ve(mo(h, v))
        thaTua(T[0], Mm, p, -1)
        if (ta < 2.0) { const bx = 300 + 22 * S(ta * 17) * (ta > 0.4 ? 1 : 0); chuyen(T[1], Mm, p, 1, 1 - tron1((ta - 1.8) / 0.2), [bx + 60, 850], [bx + 16, 798]) }
        else if (ta < 4.6) chuyen(T[1], Mm, p, 1, nhac, [P[0] - 66, P[1] + 176], [P[0] - 34, P[1] + 44])
        else chuyen(T[1], Mm, p, 1, 1 - tron1((ta - 4.6) / 0.3), [P[0] - 66, P[1] + 176], [P[0] - 34, P[1] + 44])
        const cam_ = tron1((ta - 3.45) / 0.3) * (1 - tron1((ta - 5.45) / 0.3))
        den(Tc, Mc, q, -1, tron2(Mc.raSan(q, [-40, -18]), [P[0] + 112, P[1] + 120], cam_), tron2(Mc.raSan(q, [-34, -4]), [P[0] + 36, P[1] + 34], cam_), cam_ > 0.02 ? 1 : 0)
        let o = tich(CHONG[0], 620, nay((ta - 5.55) / 0.3))
        o += bongNoi(664, 440, nay((ta - 3.75) / 0.3) * (1 - tron1((ta - 4.6) / 0.25)), trai(0, -2, 1.2), 1)
        if (ta > 5.8) o += chumSao([[560, 560, 28], [810, 560, 22], [420, 450, 24]], ta, tron1((ta - 5.8) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 例: đưa ví dụ về hình tròn: đĩa, bánh xe, đồng hồ ================= */
  // 0.5–1.3 vẽ hình tròn · 1.4 trò "?" · 2.2 đĩa · 3.1 bánh xe · 4.0 đồng hồ, mỗi món viền đỏ nháy · 4.9 cả lớp "À!".
  const O_V = [150, 392, 634, 876], O_Y = 236, T_VD = [2.2, 3.1, 4.0]
  const MON_VD = [
    cham(0, 0, 86, '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + cham(0, 0, 62, 'none', 'stroke="#3fa7d6" stroke-width="12"') + mat2(0, -10, 22, 13) + net('M-14 22Q0 34 14 22', M.muc, 6),
    cham(0, 0, 86, M.muc, 'stroke="#fffdf6" stroke-width="6"') + cham(0, 0, 56, '#c3cbd1') + net('M0 -56V56M-48 -28L48 28M-48 28L48 -28', '#6d7680', 12) + cham(0, 0, 17, '#f2b632'),
    cham(0, 0, 86, '#d9534a', 'stroke="#fffdf6" stroke-width="6"') + cham(0, 0, 66, '#fffdf6') + net('M0 0V-44M0 0H32', M.muc, 10) + mat2(0, 24, 20, 12),
  ]
  CANH.例 = {
    lon: 1, dat: 975, D: 8.6,
    vai: {
      co: { ai: 'cogiaomau49', x: 830, y: 962, lon: 2.85, rieng: 1 },
      nho: { ai: 'muctinh', x: 508, y: 978, lon: 2.45, them: ['aomau nghe', 'mieng 0 ngang 4.9 ha 5.6 cuoito'] },
      muc: { ai: 'muctinh', x: 208, y: 978, lon: 3.3, them: ['aomau cham', 'mieng 0 ngang 4.9 ha 5.6 cuoito'] },
    },
    dien: [],
    sua(the, ta) {
      const n = T_VD.filter((t0) => ta > t0).length, nhin = [O_V[0], ...O_V.slice(1)][n]
      for (const [k, X] of [['muc', 208], ['nho', 508]]) {
        const p = the[k]; anHai(p); p.dat = 0
        p.gx = kep((nhin - X) / 360, -1, 1); p.gy = -0.9
        if (ta > 1.4 && ta < 4.9) p.rot += (k === 'muc' ? -1 : 1) * 7 * doan(ta, 1.4, 2.1)
        p.dy -= 26 * xung(ta, k === 'muc' ? 4.95 : 5.1, k === 'muc' ? 5.45 : 5.6)
        if (ta > 5.7) p.mat = 'vui'
      }
      const q = the.co; q.hien = 1; q.mo = tron1(ta / 0.35); q.dat = 0; q.gx = -0.7; q.gy = -0.4; if (ta > 5.1) q.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mn = x.vai.nho.m, Mc = x.vai.co.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], Tn = [tay2(x), tay2(x)], Tc = tay2(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.co
        let s = nen('#f8ecd2')
        s += khoiW(24, 56, 976, 370, 26, '#2f5a47', 'stroke="#b9793f" stroke-width="22"') + khoiW(40, 424, 944, 22, 8, '#8a5a32')
        s += khoiW(-20, 960, 1044, 100, 0, '#b98a62') + net('M-20 960H1044', '#8a6444', 9)
        sau(mo(h, s))
        let v = ''
        const ve_ = kep((ta - 0.5) / 0.8)
        if (ve_ > 0.01) v += `<circle cx="${O_V[0]}" cy="${O_Y}" r="86" fill="none" stroke="#fffdf6" stroke-width="14" stroke-linecap="round" pathLength="100" stroke-dasharray="${f(ve_ * 100)} 100" transform="rotate(-90 ${O_V[0]} ${O_Y})"/>`
        const tayCo = [668, 614]
        T_VD.forEach((t0, i) => {
          const hienMon = nay((ta - t0) / 0.22), bay = tron1((ta - t0 - 0.35) / 0.4)
          if (hienMon <= 0.01) return
          const [X, Y] = cung(tayCo, [O_V[i + 1], O_Y], bay, 40)
          v += G(X, Y, 0, tron(0.62, 1, bay) * hienMon, MON_VD[i])
        })
        // Viền tròn đỏ nháy trên từng món.
        T_VD.forEach((t0, i) => {
          const k = tron1((ta - t0 - 0.75) / 0.2); if (k <= 0.01) return
          const nh = ta > 4.9 ? Math.abs(S((ta - 4.9) * 5)) : Math.abs(S((ta - t0 - 0.75) * 7)) * (1 - tron1((ta - t0 - 1.5) / 0.3))
          v += mo(k, cham(O_V[i + 1], O_Y, f(96 + 8 * nh), 'none', `stroke="#ef4a3a" stroke-width="${f(12 + 7 * nh)}"`))
        })
        if (ta > 4.9) { const nh = Math.abs(S((ta - 4.9) * 5)); v += cham(O_V[0], O_Y, f(96 + 8 * nh), 'none', `stroke="#ef4a3a" stroke-width="${f(12 + 7 * nh)}"`) }
        ve(mo(h, v))
        // Cô giơ từng món.
        let gio = 0
        for (const t0 of T_VD) gio = Math.max(gio, doan(ta, t0 - 0.2, t0 + 0.4))
        gio = Math.max(gio, doan(ta, 0.45, 1.2))
        den(Tc, Mc, q, -1, tron2(Mc.raSan(q, [-46, -20]), [676, 872], gio), tron2(Mc.raSan(q, [-40, -6]), [668, 680], gio))
        buongTay(T, Mm, p); buongTay(Tn, Mn, the.nho)
        let o = bongNoi(360, 540, nay((ta - 1.4) / 0.3) * (1 - tron1((ta - 2.1) / 0.25)), so(0, 0, '?', 82))
        for (const [X, Y, t0] of [[364, 540, 4.95], [606, 640, 5.15]]) o += bongNoi(X, Y, nay((ta - t0) / 0.3) * 1.15, so(0, 0, 'À!', 52))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 普: đội mũ mới đi khoe, ai cũng đội đúng cái mũ đó ================= */
  // 0.4–2.0 khoe mũ · 2.2 ngó trái, 3.0 ngó phải, 3.8 nhìn xuống: ai cũng đội mũ ấy · 5.0–hết chong chóng quay cùng nhịp, cả phố cười.
  /** Mũ tai bèo vàng, dải đỏ, chong chóng trên đỉnh. Gốc (0, 0) ở giữa vành mũ. */
  const muVe = (quay) => mien('M-30 0C-30 -34 -18 -36 0 -36C18 -36 30 -34 30 0Z', '#ffd23f', `stroke="#fffdf6" stroke-width="3" stroke-linejoin="round"`) + net('M-28 -8H28', '#e2231a', 7) + mien('M-46 6Q-30 -6 0 -6Q30 -6 46 6Q20 0 0 0Q-20 0-46 6Z', '#ffd23f', 'stroke="#fffdf6" stroke-width="3" stroke-linejoin="round"') + net('M0 -36V-48', M.muc, 4) + elip(-13 * C(quay), -49, 13 * Math.abs(C(quay)) + 2, 6, '#e2231a', 'stroke="#fffdf6" stroke-width="2"') + elip(13 * C(quay), -49, 13 * Math.abs(C(quay)) + 2, 6, '#2f8fe0', 'stroke="#fffdf6" stroke-width="2"') + cham(0, -49, 4, M.muc)
  const PHO = [
    { k: 'a', ai: 'muctinh', x: 138, y: 850, lon: 2.45, t: 2.3, them: ['aomau son', 'mieng 0 cuoito'], mu: -106 },
    { k: 'b', ai: 'muctinh', x: 270, y: 650, lon: 1.75, t: 2.5, them: ['aomau luc', 'mieng 0 cuoi'], mu: -106 },
    { k: 'c', ai: 'muctinh', x: 886, y: 850, lon: 2.45, t: 3.1, them: ['aomau tia', 'mieng 0 cuoito'], mu: -106 },
    { k: 'd', ai: 'muctinh', x: 754, y: 650, lon: 1.75, t: 3.3, them: ['aomau hong', 'mieng 0 cuoi'], mu: -106 },
    { k: 'meo', ai: 'conmeo', x: 300, y: 988, lon: 1.5, t: 3.9, them: [], mu: -94 },
    { k: 'cho', ai: 'cho', x: 736, y: 988, lon: 1.5, t: 4.15, them: [], mu: -94 },
  ]
  CANH.普 = {
    lon: 1, dat: 975, D: 8.6,
    vai: {
      ...Object.fromEntries(PHO.map((d) => [d.k, { ai: d.ai, x: d.x, y: d.y, lon: d.lon, them: d.them, rieng: 1 }])),
      muc: { ai: 'muctinh', x: 512, y: 975, lon: 3.55, them: ['aomau cham', 'mieng 0 cuoito 2.3 cuoi 3.0 ha 4.6 cuoito'] },
    },
    dien: [],
    sua(the, ta) {
      for (const d of PHO) { const p = the[d.k]; if (d.ai === 'muctinh') anHai(p); p.dat = 0; const k = nay((ta - d.t) / 0.35); p.hien = Math.max(0.001, k); p.dy -= 14 * Math.abs(S(ta * 5)) * tron1((ta - 5) / 0.3) }
      const p = the.muc; anHai(p); p.dat = 0
      if (ta < 2.1) { p.mat = 'vui'; p.rot += 5 * S(ta * 4.4) }
      else if (ta < 2.95) { p.gx = -1; p.rot += -5 } else if (ta < 3.8) { p.gx = 1; p.rot += 5 } else if (ta < 4.7) { p.gy = 0.9; p.gx = ta < 4.15 ? -0.7 : 0.7 } else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Ms = PHO.map((d) => x.vai[d.k].m), sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], Ts = PHO.map((d) => (d.ai === 'muctinh' ? [tay2(x), tay2(x)] : null)), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#cfeafc') + may(200, 130, 0.8) + may(800, 100, 0.65)
        for (const [X, Y, w, m] of [[-30, 300, 200, '#f1c9a5'], [190, 380, 170, '#f3e0b0'], [664, 370, 180, '#d9c4e0'], [866, 290, 190, '#f1c9a5']]) { s += khoiW(X, Y, w, 650 - Y, 16, m, VT); for (let c = 0; c < 2; c++) for (let r = 0; r < 2; r++) s += khoiW(X + w * 0.16 + c * w * 0.45, Y + 36 + r * 84, w * 0.24, 46, 8, '#fffdf6') }
        s += khoiW(-20, 640, 1044, 420, 0, '#d9d3c6') + net('M-20 640H1044', '#fffdf6', 14) + net('M-20 770H1044M200 770L130 1044M512 770V1044M824 770L894 1044', '#c6bfb0', 7)
        sau(mo(h, s))
        const quay = ta * (ta > 5 ? 16 : 7)
        let v = ''
        PHO.forEach((d, i) => { const k = nay((ta - d.t) / 0.35); if (k > 0.02) v += theo(Ms[i], the[d.k], `<g transform="translate(0 ${d.mu})">${muVe(quay)}</g>`) })
        v += theo(Mm, p, `<g transform="translate(0 -106)">${muVe(quay)}</g>`)
        ve(mo(h, v))
        const khoe = 1 - tron1((ta - 1.9) / 0.3), ngac = doan(ta, 3.0, 4.6), cuoi_ = tron1((ta - 5.0) / 0.3)
        if (khoe > 0.02) chuyen(T[1], Mm, p, 1, khoe, Mm.raSan(p, [66, -52]), Mm.raSan(p, [46, -110])); else if (cuoi_ > 0.02) chuyen(T[1], Mm, p, 1, cuoi_, Mm.raSan(p, [60, -30]), Mm.raSan(p, [58, -70])); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        PHO.forEach((d, i) => { if (!Ts[i]) return; const q = the[d.k]; if (nay((ta - d.t) / 0.35) > 0.02) buongTay(Ts[i], Ms[i], q); else Ts[i].forEach((t) => t(Ms[i], q, [0, 0], [0, 0], [0, 0], 0)) })
        let o = ''
        if (ta > 0.6 && ta < 2.2) o += mo(doan(ta, 0.6, 1.9), chumSao([[372, 520, 30], [660, 500, 26], [620, 600, 18]], ta, 1, '#f2a81a'))
        o += G(512, 300, 0, nay((ta - 3.0) / 0.3) * (1 - tron1((ta - 4.7) / 0.3)), khungChu(0, 0, '!', 110, '#ffe873'))
        if (ta > 5.0) { o += mo(tron1((ta - 5) / 0.3), chumSao([[...Mm.raSan(p, [34, -150]), 30], ...PHO.map((d, i) => [...Ms[i].raSan(the[d.k], [32, d.mu - 44]), 20])], ta, 1, '#f2a81a')) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 泛: một giọt xanh loang ra khắp mọi góc chậu (nhìn từ trên xuống) ================= */
  // 0.5–1.3 mực nhỏ một giọt · 1.3–1.9 giọt rơi · 2.0–6.2 loang dần ra tới bốn góc · 6.3 bốn góc loé.
  const CHAU = { x: 176, y: 34, w: 672, h: 556, v: 34 }
  const TAM_C = [512, 312]
  const loang = (t) => { const u = kep((t - 1.95) / 4.3); return 44 * tron1((t - 1.95) / 0.2) + 420 * (u - 0.045 * S(u * PI * 6)) }
  const songD = (r, t, p) => { let d = ''; for (let i = 0; i <= 44; i++) { const a = (i / 44) * PI * 2, k = r * (1 + 0.06 * S(a * 5 + t * 2.2 + p) + 0.035 * S(a * 9 - t * 3 + p)); d += (i ? 'L' : 'M') + f(TAM_C[0] + C(a) * k) + ' ' + f(TAM_C[1] + S(a) * k) } return d + 'Z' }
  CANH.泛 = {
    lon: 1, dat: 996, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 512, y: 1000, lon: 3.15, them: ['aomau cam', 'mieng 0 cuoi 1.4 ha 2.2 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anHai(p); p.dat = 0
      p.gy = -0.9; p.gx = ta < 1.2 ? 0.8 : ta < 2 ? 0 : 0.7 * S((ta - 2) * 1.9); if (ta > 6.4) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x), id = maId('chau')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const X0 = CHAU.x + CHAU.v, Y0 = CHAU.y + CHAU.v, W = CHAU.w - 2 * CHAU.v, H = CHAU.h - 2 * CHAU.v
        let s = nen('#f4e7d0')
        for (let i = 1; i < 6; i++) s += net(`M${i * 172} -20V1044M-20 ${i * 172}H1044`, '#e6d5b6', 7)
        s += khoiW(CHAU.x, CHAU.y, CHAU.w, CHAU.h, 90, '#fffdf6', 'stroke="#b9c2c9" stroke-width="12"') + khoiW(X0, Y0, W, H, 60, '#e3f5fb', 'stroke="#b9c2c9" stroke-width="7"')
        const r = loang(ta)
        let n = ''
        if (r > 1) n += `<path d="${songD(r, ta, 0)}" fill="#8fd0f4"/><path d="${songD(r * 0.76, ta * 1.2, 2)}" fill="#4fb0ee"/><path d="${songD(r * 0.45, ta * 1.4, 4)}" fill="#2a8fe0"/>`
        // Đầy bốn góc.
        const day = tron1((ta - 5.9) / 0.5)
        if (day > 0.01) n += mo(day, khoiW(X0, Y0, W, H, 0, '#4fb0ee') + `<path d="${songD(230, ta, 1)}" fill="#2a8fe0"/>`)
        for (let i = 0; i < 3; i++) { const u = (ta - 1.95 - i * 0.28) / 1.3; if (u > 0 && u < 1) n += `<circle cx="${TAM_C[0]}" cy="${TAM_C[1]}" r="${f(30 + 260 * u)}" fill="none" stroke="#fffdf6" stroke-width="${f(12 * (1 - u))}"/>` }
        s += `<clipPath id="${id}"><rect x="${X0 + 4}" y="${Y0 + 4}" width="${W - 8}" height="${H - 8}" rx="56"/></clipPath><g clip-path="url(#${id})">${n}</g>`
        sau(mo(h, s))
        let v = ''
        // Lọ màu trong tua phải.
        const bop = doan(ta, 0.7, 1.35), goc = -38 - 34 * bop
        const lo = [tron(688, 664, bop), tron(806, 680, bop)]
        v += `<g transform="translate(${f(lo[0])} ${f(lo[1])}) rotate(${f(goc)}) scale(${r2(1 - 0.06 * doan(ta, 1.1, 1.3))} 1)">${khoiW(-38, -52, 76, 104, 26, '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + khoiW(-32, -14, 64, 60, 18, '#2a8fe0') + khoiW(-22, -74, 44, 24, 6, '#2a8fe0', VT) + mien('M-10 -74L0 -100L10 -74Z', '#fffdf6', `stroke="${M.muc}" stroke-width="5"`)}</g>`
        // Giọt rơi: to rồi nhỏ dần khi xuống gần mặt nước.
        const roi = kep((ta - 1.2) / 0.75)
        if (roi > 0.001 && roi < 1) { const [X, Y] = cung([lo[0] - 96, lo[1] - 28], TAM_C, roi, 170); const k = tron(0.6, 1.5, S(PI * roi)) + 0.2 * (1 - roi); v += G(X, Y, 0, k, mien('M0 -46C18 -20 30 -6 30 10A30 30 0 1 1 -30 10C-30 -6 -18 -20 0 -46Z', '#2a8fe0', 'stroke="#fffdf6" stroke-width="8"') + cham(-10, 8, 8, '#fffdf6')) }
        ve(mo(h, v))
        thaTua(T[0], Mm, p, -1)
        const rad_ = rad(goc), giu = [lo[0] - Math.sin(rad_) * -30, lo[1] + Math.cos(rad_) * 30]
        chuyen(T[1], Mm, p, 1, 1, [giu[0] + 30, giu[1] + 100], giu)
        let o = ''
        if (ta > 6.3) o += chumSao([[232, 92, 38], [792, 92, 38], [232, 532, 38], [792, 532, 38]], ta, tron1((ta - 6.3) / 0.3), '#fffdf6')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 情: mực mẹ nhét đồ ăn vào ba lô con, tình thương đầy tràn ================= */
  // 0.6–4.0 mẹ nhét năm món · ba lô phồng · 4.0–hết tim trào ra khỏi ba lô.
  const DO_AN = [
    mien('M-54 6C-60 -34 -30 -44 0 -44C30 -44 60 -34 54 6Q50 30 30 30H-30Q-50 30-54 6Z', '#e8a84e', VT) + net('M-22 -28l12 22M4 -32l12 22M28 -26l10 18', '#b9742a', 8),
    mien('M0 -30C14 -44 46 -36 44 -4C42 30 18 46 0 34C-18 46 -42 30 -44 -4C-46 -36 -14 -44 0 -30Z', '#e2402f', VT) + net('M0 -30Q2 -46 14 -52', '#6b4a2a', 8),
    khoiW(-34, -48, 68, 100, 10, '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + mien('M-34 -48L0 -70L34 -48Z', '#3fa7d6', `stroke="${M.muc}" stroke-width="6" stroke-linejoin="round"`) + khoiW(-22, -12, 44, 34, 8, '#3fa7d6'),
    mien('M0 -48C14 -48 56 24 46 36Q40 46 0 46Q-40 46 -46 36C-56 24 -14 -48 0 -48Z', '#fffdf6', `stroke="${M.muc}" stroke-width="6" stroke-linejoin="round"`) + khoiW(-22, 10, 44, 36, 4, '#2f4a3a'),
    mien('M-44 -36C-30 20 20 40 52 22Q60 34 50 42C6 66 -54 26 -58 -30Z', '#ffd23f', VT) + net('M-52 -34l8 -14', '#6b4a2a', 9),
  ]
  const T_AN = [0.6, 1.25, 1.9, 2.55, 3.2], BALO = [590, 952]
  const NAM_TRONG = [[-46, -250, -24], [36, -256, 18], [-4, -288, 0], [-64, -214, -40], [62, -222, 34]]
  CANH.情 = {
    lon: 1, dat: 955, D: 8.6,
    vai: {
      me: { ai: 'muctinh', x: 196, y: 958, lon: 3.55, them: ['aomau hong', 'mieng 0 cuoi 4.0 cuoito'] },
      muc: { ai: 'muctinh', x: 826, y: 958, lon: 2.6, them: ['aomau cham', 'mieng 0 cuoi 2.6 ha 4.6 cuoito'] },
    },
    dien: [],
    sua(the, ta) {
      const q = the.me, p = the.muc; anHai(q); anHai(p); q.dat = 0; p.dat = 0
      q.gx = 0.9; q.gy = 0.1; if (ta > 4.3) q.mat = 'vui'
      p.gx = -0.9; p.gy = ta > 4.0 ? -0.8 : -0.1; if (ta > 5.2) p.mat = 'vui'
      for (const t0 of T_AN) { p.q += 0.05 * xung(ta, t0 + 0.4, t0 + 0.65); q.rot += 7 * xung(ta, t0 - 0.05, t0 + 0.3) }
    },
    dung(x) {
      const Mq = x.vai.me.m, Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), Tq = [tay2(x), tay2(x)], T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), q = the.me, p = the.muc
        let s = nen('#d8effc') + may(790, 130, 0.8) + may(470, 190, 0.55)
        s += mien('M-20 660Q200 590 440 660T1044 640V1044H-20Z', '#a9d18e') + mien('M1044 700Q820 730 780 850Q740 940 560 1044H1044Z', '#e8d3a8')
        s += khoiW(34, 420, 230, 320, 12, '#f1c9a5', VT) + mien('M10 430L149 300L288 430Z', '#c8553f', VT) + khoiW(110, 560, 86, 180, 30, '#8a5a32', VT) + net('M940 760V520', '#8a5a32', 22) + mien('M880 520H980L1004 552L980 584H880Z', '#fffdf6', `stroke="#8a5a32" stroke-width="9" stroke-linejoin="round"`) + net('M900 552H960M940 532L962 552L940 572', '#e2231a', 10)
        sau(mo(h, s))
        let v = ''
        const day = T_AN.filter((t0) => ta > t0 + 0.45).length, nhun = T_AN.reduce((a, t0) => a + xung(ta, t0 + 0.42, t0 + 0.7), 0)
        const phong = 1 + 0.035 * day + 0.08 * nhun
        // Món đã nằm trong ba lô, thò đầu lên trên miệng.
        for (let i = 0; i < 5; i++) { if (ta <= T_AN[i] + 0.45) continue; const [dx, dy, g] = NAM_TRONG[i]; v += G(BALO[0] + dx, BALO[1] + dy, g, 0.95, DO_AN[i]) }
        // Món đang bay.
        T_AN.forEach((t0, i) => { const u = kep((ta - t0) / 0.45); if (u <= 0 || u >= 1) return; const [X, Y] = cung([330, 700], [BALO[0], 690], u, 150); v += G(X, Y, tron(-30, NAM_TRONG[i][2], u), nay((ta - t0) / 0.2), DO_AN[i]) })
        // Ba lô.
        let b = net(`M84 -190Q190 -170 176 -96`, '#b5651d', 26) + net('M-44 -230Q0 -290 44 -230', '#b5651d', 20)
        b += mien('M-108 -196Q-106 -240 -60 -240H60Q106 -240 108 -196L116 -30Q116 0 80 0H-80Q-116 0 -116 -30Z', '#f08a3c', 'stroke="#fffdf6" stroke-width="10" stroke-linejoin="round"') + khoiW(-70, -104, 140, 84, 24, '#d96a24', VT) + net('M-52 -78H52', '#ffd9b0', 9) + elip(0, -234, 92, 16, '#7a3d12') + mat2(0, -158, 34, 19, { gx: -0.6, kieu: nhun > 0.2 ? 'vui' : 'tron' }) + (day >= 4 ? elip(0, -124, 12, 9, M.muc) : net('M-16 -128Q0 -114 16 -128', M.muc, 7))
        v += `<g transform="translate(${BALO[0]} ${BALO[1]}) scale(${r2(phong)} ${r2(1 + 0.02 * day - 0.04 * nhun)})">${b}</g>`
        v += theo(Mq, q, `<g transform="translate(-17 -114) rotate(-24) scale(0.62)">${mien('M0 0C-8 -18 -30 -16 -28 0C-30 16 -8 18 0 0C8 -18 30 -16 28 0C30 16 8 18 0 0Z', '#e2231a', 'stroke="#fffdf6" stroke-width="2.6" stroke-linejoin="round"') + cham(0, 0, 6, '#ff8d7d')}</g>`)
        ve(mo(h, v))
        let nem = 0
        for (const t0 of T_AN) nem = Math.max(nem, doan(ta, t0 - 0.2, t0 + 0.2))
        thaTua(Tq[0], Mq, q, -1)
        if (nem > 0.02) chuyen(Tq[1], Mq, q, 1, nem, [330, 860], [342, 736]); else if (ta > 4.4) chuyen(Tq[1], Mq, q, 1, tron1((ta - 4.4) / 0.3), Mq.raSan(q, [60, -30]), Mq.raSan(q, [50, -4 - 6 * S(ta * 4)])); else thaTua(Tq[1], Mq, q, 1)
        buongTay(T, Mm, p)
        let o = ''
        // Tim trào ra.
        if (ta > 3.9) {
          for (let i = 0; i < 12; i++) {
            const t0 = 3.95 + i * 0.17, u = kep((ta - t0) / 1.0); if (u <= 0) continue
            const ben = i % 2 ? 1 : -1, xa = 60 + ((i * 53) % 150)
            const [X, Y] = cung([BALO[0], 680], [BALO[0] + ben * (80 + ((i * 41) % 100)), 960 - (i % 3) * 14], u, 150 + ((i * 37) % 110))
            o += trai(X, Y - 18, 0.75 + (i % 3) * 0.16, i % 3 === 2 ? '#f27d9b' : '#e2486a')
          }
          o += trai(BALO[0] - 6, 420 + 12 * S(ta * 3), nay((ta - 4.5) / 0.5) * (3.4 + 0.18 * S(ta * 6)))
        }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 意: nháy mắt, hất đầu về cái bánh, bạn hiểu ngay ================= */
  // 0.8–1.7 nháy mắt · 1.3–2.3 hất đầu, bong bóng nghĩ có bánh · 2.5 bong bóng nhảy sang đầu bạn · 3.2 bạn hiểu · 3.7–5.8 hai đứa rón rén · 6.2 bánh hoảng.
  const banhVe = (kieu, gx = 0) => mien('M-92 -84H92V-8Q92 0 80 0H-80Q-92 0 -92 -8Z', '#f8d9a0', VT) + mien('M-92 -84Q-92 -110 -60 -110H60Q92 -110 92 -84V-66Q74 -46 56 -66Q36 -44 18 -66Q0 -44 -18 -66Q-38 -44 -56 -66Q-74 -46 -92 -66Z', '#f7a9bc', VT) + cham(0, -126, 22, '#e2231a', 'stroke="#fffdf6" stroke-width="6"') + mat2(0, -34, 28, 15, { gx }) + (kieu === 'so' ? elip(0, -10, 10, 8, M.muc) : net('M-13 -14Q0 -4 13 -14', M.muc, 6))
  const DAT_Y = 955
  CANH.意 = {
    lon: 1, dat: DAT_Y, D: 8.6,
    vai: {
      ban: { ai: 'muctinh', x: 440, y: DAT_Y, lon: 3.0, them: ['aomau nghe', 'mieng 0 ngang 2.9 ha 3.3 cuoito'] },
      muc: { ai: 'muctinh', x: 162, y: DAT_Y, lon: 3.3, them: ['aomau cham', 'mieng 0 cuoi 3.3 cuoito'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.ban; anHai(p); anHai(q); p.dat = 0; q.dat = 0
      const di = tron1((ta - 3.75) / 2.0), len_ = doan(ta, 3.75, 5.55)
      toiCho(p, vai.muc.m, tron(162, 306, di), DAT_Y - 22 * Math.abs(S(ta * 6.5)) * len_)
      toiCho(q, vai.ban.m, tron(440, 592, di), DAT_Y - 22 * Math.abs(S(ta * 6.5 + 1.6)) * len_)
      p.q += 0.07 * len_; q.q += 0.07 * len_
      p.rot += 16 * (xung(ta, 1.35, 1.8) + xung(ta, 1.85, 2.3)) + 6 * len_; q.rot += 6 * len_
      if (ta < 3.6) { p.gx = 0.9; p.gy = 0 } else { p.gx = 0.9; p.gy = -0.1 }
      if (ta < 2.9) { q.gx = -0.9; q.gy = -0.3 } else { q.gx = 0.9 }
      if (ta > 3.3 && ta < 3.75) { q.mat = 'vui'; q.dy -= 16 * xung(ta, 3.3, 3.75) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.ban.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], Tb = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.ban
        let s = nen('#f8e7c8')
        s += khoiW(90, 110, 230, 210, 22, '#bfe4f7', VT) + net('M205 116V314M96 215H314', '#fffdf6', 12) + khoiW(640, 190, 260, 24, 8, '#b9793f', VT) + khoiW(668, 128, 56, 62, 8, '#3f7fd0', VT) + khoiW(742, 140, 90, 50, 8, '#d9453a', VT)
        s += khoiW(-20, 950, 1044, 110, 0, '#b98a62') + net('M-20 950H1044', '#8a6444', 9)
        // Bàn bánh.
        s += khoiW(768, 806, 26, 150, 8, '#8a5a32', VT) + khoiW(936, 806, 26, 150, 8, '#8a5a32', VT) + khoiW(742, 784, 246, 34, 12, '#c98d50', VT)
        sau(mo(h, s))
        const so_ = ta > 5.9
        let v = `<g transform="translate(${f(866 + (so_ ? 3 * S(ta * 40) * doan(ta, 5.9, 6.6) : 0))} 786) scale(1.18)">${banhVe(so_ ? 'so' : 'vui', ta > 3.7 ? -0.9 : 0)}</g>`
        // Nháy một mắt.
        const nhay_ = doan(ta, 0.75, 1.65)
        if (nhay_ > 0.5) v += theo(Mm, p, cham(13, -52, 8.6, M.muc) + net('M6 -51Q13 -58 20 -51', M.trang, 3.6))
        ve(mo(h, v))
        buongTay(T, Mm, p); buongTay(Tb, Mb, q)
        let o = ''
        if (ta > 0.75 && ta < 1.75) o += mo(doan(ta, 0.75, 1.5), chumSao([[...Mm.raSan(p, [42, -66]), 30]], ta, 1, '#f2a81a'))
        // Bong bóng nghĩ hình bánh nhảy từ đầu mực sang đầu bạn.
        const k = nay((ta - 1.5) / 0.3) * (1 - tron1((ta - 5.9) / 0.3)), nhay2 = tron1((ta - 2.45) / 0.55)
        const A = Mm.raSan(p, [6, -170]), B = Mb.raSan(q, [4, -178])
        const [X, Y] = cung(A, B, nhay2, 130)
        const duoi = nhay2 < 0.5 ? A : B
        if (k > 0.02) o += mo(nhay2 > 0.02 && nhay2 < 0.98 ? 0 : 1, cham(duoi[0] - 26, duoi[1] + 92, 12, '#fffdf6', `stroke="${M.muc}" stroke-width="5"`)) + bongCham(X, Y, k, `<g transform="translate(0 34) scale(0.55)">${banhVe('vui')}</g>`, 74)
        o += G(B[0] + 100, B[1] + 40, 0, nay((ta - 3.15) / 0.3) * (1 - tron1((ta - 3.75) / 0.25)), khungChu(0, 0, '!', 82, '#ffe873'))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 态: cùng một cơn mưa, hai thái độ ================= */
  // Mưa phủ cả khung · trái: trùm áo, cau có, run · phải: nhảy tưng vào vũng nước, hớn hở.
  const NHAY_T = (t) => Math.max(0, S(((t - 0.7) / 1.15) * PI)) * (t > 0.7 ? 1 : 0)
  const nhayMua = (t) => (t < 0.7 ? 0 : Math.abs(S(((t - 0.7) / 1.15) * PI)))
  CANH.态 = {
    lon: 1, dat: 910, D: 8.6,
    vai: {
      cau: { ai: 'muctinh', x: 262, y: 912, lon: 3.3, them: ['mieng 0 meu'] },
      muc: { ai: 'muctinh', x: 762, y: 912, lon: 3.3, them: ['mieng 0 cuoito'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const q = the.cau, p = the.muc; anHai(q); anHai(p); q.dat = 0; p.dat = 0
      q.gy = 0.5; q.gx = 0.2; q.q += 0.07; q.rot += 1.6 * S(ta * 34) * (0.4 + 0.6 * doan(ta % 2.4, 0.4, 1.4))
      const n = nhayMua(ta)
      p.dy -= (170 * n) / vai.muc.m.s; p.q += 0.14 * (1 - tron1(n / 0.25)) * tron1((ta - 0.7) / 0.2) - 0.06 * n
      p.mat = 'vui'; p.rot += 6 * S(ta * 2.7)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.cau.m, sau = lop(x, x.sau), aoSau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], Tc = [tay2(x), tay2(x)], o_ = lop(x)
      const mua = (t, ds) => ds.map((i) => { const X = ((i * 149) % 1040) - 10, Y = ((i * 263 + t * 760) % 1080) - 40; return `M${f(X)} ${f(Y)}l-10 40` }).join('')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.cau
        let s = nen('#b9d9ee')
        for (const [X, Y, r] of [[60, 70, 110], [210, 46, 130], [380, 90, 100], [520, 56, 120], [660, 92, 100], [820, 48, 132], [970, 82, 108]]) s += cham(X, Y, r, '#eef3f7')
        s += khoiW(-20, 900, 1044, 160, 0, '#8fb3a0') + net('M-20 900H1044', '#6f9582', 9)
        for (const X of [262, 762]) s += elip(X, 932, 188, 40, '#5fa8d9', 'stroke="#fffdf6" stroke-width="7"') + elip(X - 30, 926, 80, 12, '#a9d6f2')
        s += net(mua(ta, Array.from({ length: 56 }, (_, i) => i)), '#5f9cc9', 8)
        sau(mo(h, s))
        // Áo mưa: phần mũ trùm sau đầu.
        aoSau(mo(h, theo(Mc, q, mien('M0 -146C28 -140 54 -110 52 -76C51 -58 46 -44 42 -36H-42C-46 -44 -51 -58 -52 -76C-54 -110 -28 -140 0 -146Z', '#f2c230', 'stroke="#fffdf6" stroke-width="3" stroke-linejoin="round"'))))
        let v = ''
        // Thân áo trùm, viền mũ, lông mày cau.
        v += theo(Mc, q, mien('M-34 -28Q0 -18 34 -28L52 6Q0 18 -52 6Z', '#f2c230', 'stroke="#fffdf6" stroke-width="3" stroke-linejoin="round"') + net('M0 -20V10', '#c7951a', 3) + cham(7, -12, 3, '#c7951a') + cham(7, 0, 3, '#c7951a') + net('M-33 -82Q0 -106 33 -82', '#f2c230', 11) + net('M-23 -68L-7 -61M23 -68L7 -61', M.trang, 4.4))
        // Nước bắn khi mực kia đáp xuống.
        const n = nhayMua(ta), toe = ta > 1.6 ? 1 - tron1(n / 0.55) : 0
        if (toe > 0.02) { let b = ''; for (const [dx, dy, r] of [[-190, -70, 15], [-160, -130, 11], [-205, -10, 10], [190, -70, 15], [160, -132, 11], [205, -12, 10]]) b += cham(762 + dx * (0.75 + 0.25 * (1 - toe)), 920 + dy * toe, r, '#3fa7e8', 'stroke="#fffdf6" stroke-width="5"'); v += mo(toe, b + net('M590 912Q570 866 540 858M934 912Q954 866 984 858', '#fffdf6', 13)) }
        ve(mo(h, v))
        buongTay(Tc, Mc, q, 1)
        for (const b of [-1, 1]) chuyen(T[(b + 1) / 2], Mm, p, b, tron1((ta - 0.6) / 0.3), Mm.raSan(p, [b * 62, -34]), Mm.raSan(p, [b * (60 + 6 * n), -66 - 20 * n]))
        o_(mo(h, net(mua(ta, [3, 11, 22, 31, 44, 53]), '#5f9cc9', 7)))
      }
    },
  }
}
