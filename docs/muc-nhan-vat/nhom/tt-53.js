/* CHỮ TRỪU TƯỢNG · 53. Khái niệm trừu tượng   (giao-viec-23.md)
   Mẻ 1: 利 亏 亚 乙 形 状 型 式 质 性. Hàm nhỏ ở đầu chép từ tt-49b.js. */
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

  /* ================= 利 亏: một quầy dưa, hai hàng đồng tiền. Trên là tiền bỏ ra, dưới là tiền thu về ================= */
  // 利: 0.5–1.9 trả 5 đồng, 1.7 dưa nhảy lên sọt · 2.5 khách tới · 3.0–4.7 thu 10 đồng · 5.2–6.9 năm đồng dôi ra nháy đỏ · 7.0 nhảy vào túi.
  // 亏: 0.5–2.1 trả 10 đồng · 2.2–3.6 ế, ruồi bu, dưa héo · 3.7 khách tới · 4.1–5.3 thu 5 đồng · 5.6–hết năm chỗ mất hiện nét đứt nháy đỏ.
  const D_TUI = 'M-34 -132Q-18 -122 0 -130Q18 -122 34 -132L18 -100C56 -86 72 -54 62 -20Q52 2 0 2Q-52 2 -62 -20C-72 -54 -56 -86 -18 -100Z'
  NHAN_VAT.tuitien53 = vat53('Túi tiền', 150, 134, D_TUI, '#d9a441')
  const HX = (i) => 208 + i * 82, HY = [150, 292]
  const xu = (x, y, k, m = '#f2b632', vien = '#a8741a') => G(x, y, 0, k, cham(0, 0, 36, m, 'stroke="#fffdf6" stroke-width="6"') + cham(0, 0, 24, 'none', `stroke="${vien}" stroke-width="6"`) + net('M0 -11V11', vien, 9))
  const muaBan = (lo) => {
    const N_RA = lo ? 10 : 5, N_VAO = lo ? 5 : 10
    const T_RA = (i) => 0.5 + i * (lo ? 0.12 : 0.2), T_VAO = (i) => (lo ? 4.1 + i * 0.18 : 3.0 + i * 0.13)
    const NHAY = lo ? [2.0, 2.5] : [1.6, 2.15], KHACH = lo ? 3.6 : 2.45, GIAO = lo ? [5.1, 5.6] : [4.5, 5.0], NGHIA = lo ? 5.7 : 5.15
    const duaO = (ta) => { const u = tron1((ta - NHAY[0]) / (NHAY[1] - NHAY[0])), v = tron1((ta - GIAO[0]) / (GIAO[1] - GIAO[0])); return v > 0 ? [...cung([650, 790], [770, 938], v, 150), tron(1.45, 1.2, v)] : [...cung([880, 930], [650, 790], u, 190), 1.45] }
    return {
      lon: 1, dat: 930, D: 9,
      vai: { tui: { ai: 'tuitien53', x: 122, y: 934, lon: 1.45 }, khach: { ai: 'muctinh', x: 892, y: 930, lon: 3.45, rieng: 1, them: ['aomau cham', 'mieng 0 cuoi 4.6 cuoito'] }, dua: { ai: 'duahau', x: 880, y: 930, lon: 1.45 }, muc: { ai: 'muctinh', x: 385, y: 932, lon: 4.0, them: ['aomau ngoc', lo ? 'mieng 0 cuoi 2.3 ngang 3.0 meu 3.9 ngang 5.6 meu' : 'mieng 0 cuoi 2.5 cuoito 3.4 o 4.7 cuoito'] } },
      dien: [],
      sua(the, ta, vai) {
        const p = the.muc, q = the.khach, d = the.dua; anTay(p, 'T'); anTay(p, 'P'); anTay(q, 'T'); anTay(q, 'P')
        const [X, Y, k] = duaO(ta); toiCho(d, vai.dua.m, X, Y); d.dat = 0; d.hien = k / 1.45; d.q += 0.1 * rung(ta, NHAY[1], 18, 7)
        q.hien = nay((ta - KHACH) / 0.35); q.dat = ta > KHACH ? 1 : 0; q.gx = -0.9
        if (ta > T_VAO(0) && ta < T_VAO(N_VAO - 1) + 0.4) q.q += 0.04 * S(ta * 20)
        if (ta < 1.9) { p.gy = -0.8; p.gx = -0.5 + 0.9 * kep(ta / 1.8) } else if (ta < KHACH) p.gx = 0.8
        if (!lo) {
          if (ta > GIAO[1]) q.mat = 'vui'
          if (ta > T_VAO(0) && ta < NGHIA) { p.gy = -0.8; p.gx = 0.6 }
          if (ta > NGHIA && ta < 7.0) { p.gy = -0.9; p.gx = 0.3 } else if (ta >= 7.0 && ta < 7.6) { p.gx = -0.9; p.gy = 0.3 }
          if (ta > 7.6) { p.mat = 'vui'; p.dy -= 9 * Math.abs(S((ta - 7.6) * 6)) * (1 - tron1((ta - 8.4) / 0.3)) }
        } else {
          if (ta > 2.5 && ta < 3.7) { p.q += 0.07; p.gy = 0.6; p.gx = 0.8 * S(ta * 4) }
          if (ta > NGHIA) { p.q += 0.08 * tron1((ta - NGHIA) / 0.5); p.gy = -0.7; p.gx = 0.4; p.rot -= 3 * tron1((ta - NGHIA) / 0.5) }
          the.tui.q += 0.14 * tron1((ta - 2.0) / 0.4)
        }
      },
      dung(x) {
        const Mm = x.vai.muc.m, Mk = x.vai.khach.m, Md = x.vai.dua.m, Mt = x.vai.tui.m, sau = lop(x, x.sau), ve = lop(x), mat_ = lop(x), T = [tay2(x), tay2(x)], K = tay2(x), o_ = lop(x)
        return (ta, the, { hien }) => {
          const h = (MO = kep(hien)), p = the.muc
          let s = nen(lo ? pha53('#fdf0d0', '#e3e6e4', tron1((ta - 2.2) / 0.6)) : '#fdf0d0') + khoiW(-20, 900, 1044, 150, 0, '#dcb98a') + net('M-20 900H1044', '#a5804f', 10)
          // Bảng tiền: hai hàng ô.
          for (const [j, y] of HY.entries()) s += khoiW(14, y - 56, 996, 112, 40, j ? '#d9efd2' : '#f7dcd2', VT)
          sau(mo(h, s + khoiW(548, 794, 204, 110, 12, '#b9793f', VT) + net('M556 832H744M556 866H744', '#8a5528', 9) + bong(385, 934, 145) + bong(122, 938, 100)))
          let c = ''
          // Hai biển số: tiền ra (dấu trừ), tiền về (dấu cộng).
          const dem = (n, T_) => { let k = 0; for (let i = 0; i < n; i++) if (ta >= T_(i) + 0.42) k++; return k }
          for (const [j, y] of HY.entries()) { const n = dem(j ? N_VAO : N_RA, (i) => (j ? T_VAO(i) : T_RA(i))); c += khoiW(28, y - 44, 130, 88, 26, j ? '#2f8a4c' : '#c0503c', VT) + so(93, y, (j ? '+' : '−') + n, 58, '#fffdf6') }
          // Đồng tiền bỏ ra: từ túi bay lên hàng trên.
          for (let i = 0; i < N_RA; i++) { const u = kep((ta - T_RA(i)) / 0.42); if (u <= 0) continue; const [a, b] = cung([122, 750], [HX(i), HY[0]], muot(u), 60); c += xu(a, b, tron(0.7, 1, u)) }
          // Đồng tiền thu về: từ khách bay lên hàng dưới.
          const bay = lo ? 0 : tron1((ta - 7.0) / 0.55)
          for (let i = 0; i < N_VAO; i++) {
            const u = kep((ta - T_VAO(i)) / 0.42); if (u <= 0) continue
            const du = !lo && i >= 5, r = du ? nhay(ta, NGHIA, 7.0) : 0
            let [a, b] = cung([850, 690], [HX(i), HY[1]], muot(u), 60), k = tron(0.7, 1, u)
            if (du) {
              c += mo(tron1((ta - 7.0) / 0.2), cham(HX(i), HY[1], 34, '#f3b9ad'))
              const v = tron1((ta - 7.0 - (i - 5) * 0.07) / 0.45); if (v >= 1) continue
              if (v > 0) { [a, b] = cung([HX(i), HY[1]], [122, 756], v, 40); k = tron(1.12, 0.6, v) } else k *= 1 + 0.16 * r
              const do_ = tron1((ta - NGHIA + 0.15) / 0.2)
              c += (do_ > 0.02 && v <= 0 ? cham(f(a), f(b), f(46 + 8 * r), '#e2231a', `opacity="${r2(do_ * (0.55 + 0.45 * r))}"`) : '') + xu(a, b, k)
            } else c += xu(a, b, k)
          }
          // 亏: năm đồng mất, nét đứt đỏ.
          if (lo && ta > NGHIA) for (let i = 5; i < 10; i++) { const a = nay((ta - NGHIA - (i - 5) * 0.08) / 0.3), r = nhay(ta, NGHIA + 0.4, 9); c += G(HX(i), HY[1], 0, a * (1 + 0.08 * r), cham(0, 0, 35, pha53('#fbe3dc', '#f08a7c', r), 'stroke="#e2231a" stroke-width="10" stroke-dasharray="17 12" stroke-linecap="round"')) }
          ve(mo(h, c))
          // Mắt của dưa và túi.
          Md.matG.style.display = 'none'; Mt.matG.style.display = 'none'
          const heo = lo ? tron1((ta - 2.4) / 0.6) * (1 - tron1((ta - GIAO[0]) / 0.3)) : 0
          let e = theo(Md, the.dua, (heo > 0.02 ? mo(heo, cham(-30, -28, 13, '#8a6a32') + cham(28, -74, 10, '#8a6a32') + cham(34, -20, 7, '#8a6a32')) : '') + mat2(0, -52, 17, 11, { gx: lo ? 0 : -0.5, gy: heo > 0.5 ? 0.8 : 0, kieu: heo > 0.5 && ta > 3.0 ? 'nham' : ta > GIAO[1] ? 'vui' : chop(ta, 0.4) }) + net(heo > 0.5 ? 'M-11-27Q0-35 11-27' : 'M-11-33Q0-24 11-33', M.muc, 5))
          const beo = !lo && ta > 7.45
          e += theo(Mt, the.tui, net('M-20 -101H20', '#8a5a20', 10) + mat2(0, -58, 18, 11, { gx: 0.4, gy: -0.5, kieu: beo ? 'vui' : chop(ta, 1.3) }) + net(lo && ta > NGHIA ? 'M-12-22Q0-34 12-22' : 'M-12-32Q0-20 12-32', M.muc, 6))
          mat_(mo(h, e))
          // Tua: mực chỉ tiền, ôm mặt khi lỗ; khách ôm dưa.
          const chi = lo ? 0 : tron1((ta - NGHIA) / 0.25) * (1 - tron1((ta - 6.9) / 0.25))
          thaTua(T[0], Mm, p, -1)
          if (chi > 0.02) chuyen(T[1], Mm, p, 1, chi, Mm.raSan(p, [66, -50]), Mm.raSan(p, [54, -112]))
          else if (lo && ta > 2.4 && ta < 3.6) { const w = S(ta * 9); chuyen(T[1], Mm, p, 1, tron1((ta - 2.4) / 0.2) * (1 - tron1((ta - 3.4) / 0.2)), Mm.raSan(p, [66, -52]), Mm.raSan(p, [40 + 4 * w, -92 + 6 * w])) }
          else thaTua(T[1], Mm, p, 1)
          let o = ''
          if (the.khach.hien > 0.05) {
            const om = tron1((ta - GIAO[0] - 0.2) / 0.3)
            if (om > 0.02) chuyen(K, Mk, the.khach, -1, om, [858, 930], [790, 932]); else thaTua(K, Mk, the.khach, -1)
          } else K(Mk, the.khach, [0, 0], [0, 0], [0, 0], 0)
          if (lo && ta > 2.3 && ta < 3.9) { const a = tron1((ta - 2.3) / 0.3) * (1 - tron1((ta - 3.6) / 0.3)); for (let i = 0; i < 3; i++) { const g = ta * (5 + i) + i * 2.1, X = 650 + C(g) * (130 - i * 20), Y = 690 + S(g * 1.7) * 46 - i * 26; o += mo(a, G(X, Y, 14 * S(g), 1, `<ellipse cx="-9" cy="-10" rx="11" ry="7" fill="#fffdf6" stroke="${M.muc}" stroke-width="3"/><ellipse cx="9" cy="-10" rx="11" ry="7" fill="#fffdf6" stroke="${M.muc}" stroke-width="3"/>` + cham(0, 0, 10, M.muc))) } }
          if (!lo && ta > 7.45) o += G(122, 672, -6, nay((ta - 7.45) / 0.3), khoiW(-70, -46, 140, 92, 30, '#e2231a', VT) + so(0, 0, '+5', 66, '#fffdf6')) + chumSao([[222, 620, 30], [40, 590, 24], [230, 770, 22]], ta, tron1((ta - 7.5) / 0.3), '#f2a81a')
          if (lo && ta > 6.2) o += G(122, 672, -6, nay((ta - 6.2) / 0.3), khoiW(-70, -46, 140, 92, 30, '#e2231a', VT) + so(0, 0, '−5', 66, '#fffdf6'))
          o_(mo(h, o))
        }
      },
    }
  }
  Object.assign(CANH, { 利: muaBan(0), 亏: muaBan(1) })

  /* ================= 亚: bơi sát nhau, chậm đúng một chút, huy chương bạc ================= */
  // 0.4–3.6 hai mực bơi lên đích · 3.4 con trái chạm trước, 3.7 con phải · 3.9–4.8 vạch đo khoảng hơn kém · 4.9 huy chương rơi xuống · 5.5–hết huy chương bạc nháy đỏ.
  const BOI = [{ x: 292, a: 3.4, y: 568 }, { x: 732, a: 3.65, y: 652 }]
  CANH.亚 = {
    lon: 1, dat: 990, D: 8.2,
    vai: { nhat: { ai: 'muctinh', x: BOI[0].x, y: 970, lon: 3.45, them: ['mieng 0 ngang 3.4 cuoito'] }, nhi: { ai: 'muctinh', x: BOI[1].x, y: 970, lon: 3.45, them: ['aomau cham', 'mieng 0 ngang 3.7 o 4.6 ngang 5.4 cuoi'] } },
    dien: [],
    sua(the, ta, vai) {
      ;['nhat', 'nhi'].forEach((k, i) => {
        const p = the[k], B = BOI[i], u = kep((ta - 0.4) / (B.a - 0.4)); anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
        const boi = 1 - tron1((ta - B.a) / 0.25), w = ta * 11 + i * 1.3
        toiCho(p, vai[k].m, B.x, tron(970, B.y, u) + 9 * S(ta * 2.6 + i * 2) * (1 - boi))
        p.q += 0.06 * S(w) * boi - 0.1 * xung(ta, B.a, B.a + 0.3); p.rot += 3 * S(w * 0.5) * boi
        if (boi > 0.05) p.chan = (j, c) => [c[0] + S(w + j) * 3 * boi, c[1] - Math.abs(S(w * 0.8 + j * 1.4)) * 7 * boi]
        p.gy = boi > 0.5 ? -0.8 : 0
        if (ta > B.a && ta < 4.0) p.gx = i ? -0.8 : 0.8
        if (ta > 3.9 && ta < 4.9) { p.gx = i ? -0.8 : 0.8; p.gy = -0.3 }
        if (!i && ta > 5.2) p.mat = 'vui'
        if (i && ta > 5.3 && ta < 7.3) { p.gy = 0.9; p.gx = -0.2 }
        if (i && ta > 7.3) p.mat = 'vui'
      })
    },
    dung(x) {
      const M0 = x.vai.nhat.m, M1 = x.vai.nhi.m, sau = lop(x, x.sau), T = [[tay2(x), tay2(x)], [tay2(x), tay2(x)]], ve = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        let s = nen('#4fb6e0')
        const w = (ta * 60) % 130
        for (const X of [90, 190, 390, 470, 560, 640, 840, 940]) s += net([-1, 0, 1, 2, 3, 4, 5, 6, 7].map((i) => `M${X - 22} ${f(i * 130 + w + (X % 70))}q22-16 44 0`).join(''), '#9bdcf4', 10)
        // Dây phân làn.
        for (const X of [512, 40, 984]) { s += net(`M${X} 80V1044`, '#fffdf6', 8); for (let y = 130; y < 1040; y += 62) s += cham(X, y, 17, (y / 62) % 2 < 1 ? '#e2554a' : '#fffdf6', 'stroke="#fffdf6" stroke-width="4"') }
        // Thành đích.
        s += khoiW(-20, -20, 1044, 140, 0, '#e8e1d2') + net('M-20 120H1044', '#8f9aa3', 14)
        for (let i = 0; i < 13; i++) s += khoiW(i * 84 - 20, 10, 38, 42, 4, '#2f78b5') + khoiW(i * 84 + 22, 58, 38, 42, 4, '#2f78b5')
        for (const B of BOI) s += khoiW(B.x - 100, 108, 200, 34, 12, '#f2b632', VT)
        sau(mo(h, s))
        let c = ''
        ;[M0, M1].forEach((m, i) => {
          const p = the[i ? 'nhi' : 'nhat'], B = BOI[i], boi = 1 - tron1((ta - B.a + 0.1) / 0.25)
          const [X, Y] = m.raSan(p, [0, 0])
          if (boi > 0.05 && ta > 0.5) c += mo(boi, [0, 1, 2].map((j) => { const v = (ta * 2.2 + j / 3) % 1; return net(`M${f(X - 70 - v * 50)} ${f(Y + 14 + v * 60)}q${f(70 + v * 50)} ${f(30 + v * 14)} ${f(140 + v * 100)} 0`, '#e8f8ff', 11 * (1 - v) + 3) }).join(''))
          c += toe53(B.x, 150, (ta - B.a) / 0.45)
          for (const b of [-1, 1]) {
            const g = ta * 7.5 + i + (b > 0 ? PI : 0), bo = [m.raSan(p, [b * (50 + 14 * C(g)), -42 - 20 * S(g)]), m.raSan(p, [b * (52 + 10 * C(g)), -50 - 36 * S(g)])]
            const chamT = [m.raSan(p, [b * 52, -30]), m.raSan(p, [b * 40, -5])]
            den(T[i][(b + 1) / 2], m, p, b, tron2(chamT[0], bo[0], boi), tron2(chamT[1], bo[1], boi))
          }
        })
        // Vạch ngang đỉnh đầu mỗi con: hơn kém chỉ một chút.
        const y0 = M0.raSan(the.nhat, [0, -116])[1], y1 = M1.raSan(the.nhi, [0, -116])[1], do_ = nay((ta - 3.95) / 0.35) * (1 - tron1((ta - 7.6) / 0.3))
        if (do_ > 0.02) {
          c += mo(kep(do_), `<path d="M300 ${f(y0 - 4)}H560M720 ${f(y1 - 4)}H490" fill="none" stroke="#fffdf6" stroke-width="11" stroke-dasharray="22 16" stroke-linecap="round"/>`)
          const g = (y0 + y1) / 2 - 4, r = 34 * kep(do_)
          c += G(512, g, 0, 1, net(`M0 ${f(-r)}V${f(r)}M-18 ${f(-r + 17)}L0 ${f(-r)}L18 ${f(-r + 17)}M-18 ${f(r - 17)}L0 ${f(r)}L18 ${f(r - 17)}`, '#fffdf6', 28) + net(`M0 ${f(-r)}V${f(r)}M-18 ${f(-r + 17)}L0 ${f(-r)}L18 ${f(-r + 17)}M-18 ${f(r - 17)}L0 ${f(r)}L18 ${f(r - 17)}`, '#e2231a', 13))
        }
        ve(mo(h, c))
        let o = ''
        ;[M0, M1].forEach((m, i) => {
          const t0 = 4.85 + i * 0.3, u = kep((ta - t0) / 0.4); if (u <= 0) return
          const p = the[i ? 'nhi' : 'nhat'], [X, Y] = m.raSan(p, [0, -4]), dy = -(1 - u * u) * 120, r = i ? nhay(ta, 5.5, 8.2) : 0, a = i ? tron1((ta - 5.45) / 0.2) : 0
          const [ax, ay] = m.raSan(p, [-22, -37]), [bx, by] = m.raSan(p, [22, -37])
          o += mo(u, net(`M${f(ax)} ${f(ay + dy)}L${f(X)} ${f(Y + dy - 20)}L${f(bx)} ${f(by + dy)}`, i ? '#e2231a' : '#2f8a4c', 17))
          let g = a > 0.02 ? cham(0, 0, f(68 + 7 * r), '#e2231a', `opacity="${r2(a * (0.6 + 0.4 * r))}" stroke="#fffdf6" stroke-width="7"`) : ''
          g += cham(0, 0, 58, i ? '#c8d0d8' : '#f2b632', 'stroke="#fffdf6" stroke-width="9"') + cham(0, 0, 42, 'none', `stroke="${i ? '#8b959f' : '#b57c1f'}" stroke-width="7"`) + so(0, 0, i ? '2' : '1', 58, i ? '#4a535c' : '#8a5a10')
          o += G(X, Y + dy + 8, 0, (i ? 1 + 0.1 * r : 0.9), g)
        })
        if (ta > 5.4) o += chumSao([[120, 420, 30], [440, 300, 26], [130, 700, 24]], ta, tron1((ta - 5.4) / 0.3), '#ffe873')
        o_(mo(h, o))
      }
    },
  }
  const toe53 = (x, y, u) => (u <= 0 || u >= 1 ? '' : mo(1 - u, [-150, -115, -65, -30].map((g) => { const a = (g * PI) / 180 + PI, r = 40 + 80 * u; return cham(f(x + C(a) * r * 1.3), f(y - S(a) * r * 0.2 + 20 + 40 * u), f(17 * (1 - u * 0.6)), '#e8f8ff') }).join('')))

  /* ================= 乙: bục thi của 甲, lần này con thỏ hạng nhì nháy đỏ ================= */
  // 0.35 rùa nhảy mừng trên bục 1 · 1.1 thỏ trên bục 2 · 1.85 mực trên bục 3 · 3.1–6.5 bục 2 và thỏ nháy đỏ, số 2 to hiện trên đầu thỏ.
  CANH.乙 = {
    lon: 1, dat: 905, D: 8,
    vai: { conrua: { x: 512, y: 590, lon: 2.6 }, contho: { x: 202, y: 690, lon: 2.75 }, muc: { x: 822, y: 742, lon: 2.9 } },
    dien: ['0.9 conrua nhin ta', '2.2 contho nhin conrua', '2.6 muc nhin contho', '3.0 contho nhin ta', '4.4 contho nhin conrua', '5.0 contho mat vui 1.2', '6.4 contho nhin ta', '2.2 conrua mat vui 5.6', '3.4 muc nhin contho', '6.6 muc nhin ta', '7 muc mat vui 0.9', '7.2 contho mat vui 0.8'],
    sua(the, ta, vai) {
      for (const [k, t0] of [['conrua', 0.35], ['contho', 1.1], ['muc', 1.85]]) {
        const p = the[k], u = kep((ta - t0) / 0.45), r = ta - t0 - 0.45; p.dat = 0
        p.dy -= (70 * S(PI * u)) / vai[k].m.s; if (r > 0) p.q += 0.16 * Math.exp(-r * 7) * C(r * 17)
      }
      the.contho.q += 0.07 * xung(ta, 3.2, 3.5); the.contho.dy -= (22 * nhay(ta, 3.2, 6.4)) / vai.contho.m.s
      DO_CANH.cuDong(vai.conrua, {}); DO_CANH.cuDong(vai.contho)
    },
    dung(x) {
      const Mt = x.vai.contho.m, gS = el(x.sau, 'g'), gT = el(x.truoc, 'g'), buc = CANH.甲.dung({ ...x, sau: gS, truoc: gT }), do_ = lop(x, x.sau), vien = lop(x), o_ = lop(x)
      return (ta, the, o) => {
        const h = kep(o.hien), r = nhay(ta, 3.15, 6.55), a = tron1((ta - 3.0) / 0.2)
        buc(Math.min(ta + 5.6, 10.2), the, o); gS.style.opacity = gT.style.opacity = h
        let s = ''
        if (a > 0.02) s += mo(a, mien('M76 905L79 690H325L328 905Z', pha53('#c0503c', '#f0402c', r), 'stroke="#fffdf6" stroke-width="10" stroke-linejoin="round"') + net('M82 694H322', '#ff9d88', 12) + so(202, 818, '2', 150 + 22 * r, '#fffdf6'))
        do_(mo(h, s))
        vien(mo(h * a, vienDo(Mt, the.contho, Mt.d.than.D, 0.55 + 0.45 * r, 8 + 4 * r)))
        let c = ''
        if (ta > 3.3) c += G(202, 180 - 26 * r, 0, nay((ta - 3.3) / 0.3) * 1.1, mien('M-46 -40H46L0 34Z', '#e2231a', 'stroke="#fffdf6" stroke-width="12" stroke-linejoin="round"'))
        o_(mo(h, c))
      }
    },
  }

  /* ================= 形: cục đất nặn biến thành tròn, vuông, sao ================= */
  // 0–1.2 cục đất méo · 1.2 mực vỗ: tròn · 3.0 vỗ: vuông · 4.8 vỗ: sao · mỗi hình viền đỏ nháy, giữ sao tới 7.6 · 7.8 về cục.
  const N_H = 120
  const vongDiem = (rf) => Array.from({ length: N_H }, (_, i) => { const a = (i / N_H) * PI * 2, r = rf(a); return [S(a) * r, -C(a) * r] })
  const rSao = (R, r) => (a) => { const q = PI / 5, i = Math.floor(a / q), u = a - i * q, [r0, r1] = i % 2 ? [r, R] : [R, r]; return (r0 * r1 * S(q)) / (r0 * S(u) + r1 * S(q - u)) }
  const HINH4 = [
    vongDiem((a) => 186 + 20 * S(a * 3 + 0.6) + 11 * S(a * 5 + 2)),
    vongDiem(() => 192),
    vongDiem((a) => 172 / Math.max(Math.abs(S(a)), Math.abs(C(a)))),
    vongDiem(rSao(248, 122)),
  ]
  const dDiem = (P) => 'M' + P.map(([x, y]) => f(x) + ' ' + f(y)).join('L') + 'Z'
  const DOI_H = [1.3, 3.1, 4.9], VE_CUC = 7.75
  NHAN_VAT.cucdatnan53 = vat53('Cục đất nặn', 384, 384, dDiem(HINH4[0].map(([x, y]) => [x, y - 196])), '#ec8a45')
  const CUC_X = 660, CUC_Y = 606
  CANH.形 = {
    lon: 1, dat: 936, D: 8.4,
    vai: { cuc: { ai: 'cucdatnan53', x: CUC_X, y: CUC_Y + 196 }, muc: { ai: 'muctinh', x: 190, y: 936, lon: 3.5, them: ['mieng 0 cuoi 1.3 cuoito 2.3 cuoi 3.1 cuoito 4.1 cuoi 4.9 o 5.7 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); the.cuc.dat = 0
      if (ta > 0.05 && ta < 8.3) the.cuc.hien = 0.001
      let toi_ = 0; for (const t0 of DOI_H) toi_ += tron1((ta - t0 + 0.4) / 0.3) * (1 - tron1((ta - t0 - 0.15) / 0.35))
      toiCho(p, vai.muc.m, 190 + 82 * toi_, 936); p.rot += 9 * toi_; p.gx = 0.9; p.gy = -0.3
      if (ta > 5.9) { p.mat = 'vui'; p.dy -= 8 * Math.abs(S((ta - 5.9) * 5)) * (1 - tron1((ta - 7.0) / 0.3)) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#dcefe9') + khoiW(-20, 920, 1044, 130, 0, '#c99a6a') + net('M-20 920H1044', '#8a5f38', 10)
        s += khoiW(CUC_X - 270, 800, 540, 46, 18, '#8a5a32', VT) + khoiW(CUC_X - 220, 844, 34, 84, 8, '#6d4424') + khoiW(CUC_X + 186, 844, 34, 84, 8, '#6d4424') + bong(190, 938, 120)
        // Ba thẻ hình ở trên: hình nào đang nặn thì viền đỏ.
        let i_ = -1; DOI_H.forEach((t0, i) => { if (ta >= t0 && ta < VE_CUC) i_ = i })
        ;[cham(0, 0, 40, M.muc), khoiW(-37, -37, 74, 74, 8, M.muc), mien(dDiem(HINH4[3].map(([x, y]) => [x * 0.2, y * 0.2])), M.muc)].forEach((hv, i) => { const d = i === i_, k = d ? 1.14 + 0.05 * S(ta * 9) : 1; s += G(360 + i * 170, 138, 0, k, khoiW(-68, -68, 136, 136, 30, '#fffdf6', `stroke="${d ? '#e2231a' : '#fffdf6'}" stroke-width="13"`) + hv) })
        sau(mo(h, s))
        let c = ''
        if (ta > 0.05 && ta < 8.3) {
          let A = HINH4[0], B = HINH4[0], u = 0, t_ = -9
          const MOC = [...DOI_H, VE_CUC], DICH = [1, 2, 3, 0]
          MOC.forEach((t0, i) => { if (ta >= t0) { A = HINH4[i ? DICH[i - 1] : 0]; B = HINH4[DICH[i]]; u = nay((ta - t0) / 0.45); t_ = t0 } })
          const P = A.map(([x, y], i) => [tron(x, B[i][0], u), tron(y, B[i][1], u)]), D = dDiem(P)
          const bep = 0.12 * rung(ta, t_, 17, 7)
          const day = Math.max(...P.map((q) => q[1]))
          let g = mien(D, '#ec8a45', 'stroke="#fffdf6" stroke-width="12" stroke-linejoin="round"')
          const sang = i_ >= 0 ? tron1((ta - DOI_H[i_] - 0.4) / 0.2) : 0
          if (sang > 0.02) g += mo(sang, `<path d="${D}" fill="none" stroke="#e2231a" stroke-width="${f(17 + 11 * Math.abs(S((ta - DOI_H[i_]) * 5.2)))}" stroke-linejoin="round"/>`)
          const lim = DOI_H.some((t0) => ta > t0 - 0.05 && ta < t0 + 0.3)
          g += mat2(0, -26, 48, 27, { gx: lim ? 0 : -0.5, gy: 0.1, kieu: lim ? 'nham' : ta > 6.0 && ta < 7.7 ? 'vui' : chop(ta, 0.7) })
          g += net(lim ? 'M-26 44H26' : 'M-30 34Q0 66 30 34', M.muc, 10)
          c += `<g transform="translate(${CUC_X} ${f(800 - day * (1 - bep) - 2)}) scale(${r2(1 + bep)} ${r2(1 - bep)})">${g}</g>`
        }
        ve(mo(h, c))
        let k = 0; for (const t0 of DOI_H) k += tron1((ta - t0 + 0.35) / 0.3) * (1 - tron1((ta - t0 - 0.15) / 0.3))
        thaTua(T[0], Mm, p, -1)
        if (k > 0.02) chuyen(T[1], Mm, p, 1, kep(k), Mm.raSan(p, [56, -62]), [CUC_X - 196, 690])
        else if (ta > 5.9) chuyen(T[1], Mm, p, 1, tron1((ta - 5.9) / 0.3), Mm.raSan(p, [64, -44]), Mm.raSan(p, [52, -96]))
        else thaTua(T[1], Mm, p, 1)
        let o = ''
        for (const t0 of DOI_H) if (ta > t0 - 0.02 && ta < t0 + 0.45) o += chumSao([[CUC_X - 250, 400, 46], [CUC_X + 260, 420, 38], [CUC_X + 290, 720, 40], [CUC_X - 190, 300, 26]], ta, 1, '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 状: cùng một thứ nước, vào bình nào thành hình ấy ================= */
  // 0.3–0.8 mực nâng bình · 0.8–2.6 rót vào bình tròn · 2.7–3.3 đổi bên · 3.3–5.1 rót vào bình sao · 5.3–hết hai khối nước viền đỏ nháy.
  const D_TRON = 'M-38 -350L38 -350L38 -296C104 -278 150 -220 150 -148C150 -66 82 0 0 0C-82 0 -150 -66 -150 -148C-150 -220 -104 -278 -38 -296Z'
  const D_SAO = 'M-36 -350L36 -350L36 -268L60 -226L196 -207L98 -112L121 22L0 -41L-121 22L-98 -112L-196 -207L-60 -226L-36 -268Z'
  NHAN_VAT.binhtron53 = vat53('Bình tròn', 300, 350, D_TRON, '#eef8fb')
  NHAN_VAT.binhsao53 = vat53('Bình sao', 392, 372, D_SAO, '#eef8fb')
  const B_TRON = [212, 920], B_SAO = [808, 898]
  CANH.状 = {
    lon: 1, dat: 940, D: 8.4,
    vai: { tron: { ai: 'binhtron53', x: B_TRON[0], y: B_TRON[1] }, sao: { ai: 'binhsao53', x: B_SAO[0], y: B_SAO[1] }, muc: { ai: 'muctinh', x: 512, y: 772, lon: 3.3, them: ['mieng 0 cuoi 0.8 ngang 2.6 cuoito 3.3 ngang 5.1 o 5.8 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); the.tron.dat = 0; the.sao.dat = 0; p.dat = 0
      const b = benRot(ta); p.rot += 5 * b; if (ta < 5.2) { p.gx = 0.9 * (b || (ta < 2.9 ? -1 : 1)); p.gy = 0.4 } else if (ta < 5.8) { p.gx = -0.9 } else if (ta < 6.4) p.gx = 0.9; else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ids = [maId('nc'), maId('nc')], ve = lop(x), dong = lop(x), binh = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#fbe6d4') + khoiW(-20, 920, 1044, 130, 0, '#b98a62') + net('M-20 920H1044', '#7d5636', 10)
        s += khoiW(512 - 92, 772, 184, 34, 12, '#8a5a32', VT) + net('M446 806L428 918M578 806L596 918M440 862H584', '#8a5a32', 26)
        s += khoiW(B_TRON[0] - 90, 912, 180, 22, 8, '#7d5636', VT) + khoiW(B_SAO[0] - 150, 912, 300, 22, 8, '#7d5636', VT)
        sau(mo(h, s))
        let c = ''
        const muc_ = [kep((ta - 0.95) / 1.75), kep((ta - 3.45) / 1.75)]
        ;[[B_TRON, D_TRON, -296, 0], [B_SAO, D_SAO, -268, 22]].forEach(([[X, Y], D, tren, duoi], i) => {
          const m = muc_[i]; if (m <= 0) return
          const y = tron(duoi, tren + (i ? 4 : 30), muot(m)), song = 8 * (1 - tron1((ta - (i ? 5.2 : 2.7)) / 0.5))
          const w = S(ta * 7) * song
          c += `<g transform="translate(${X} ${Y})"><clipPath id="${ids[i]}"><path d="${D}"/></clipPath><g clip-path="url(#${ids[i]})"><path d="M-210 ${f(y)}Q-105 ${f(y - w * 2)} 0 ${f(y)}T210 ${f(y)}V40H-210Z" fill="#2f9fd8"/></g></g>`
        })
        ve(mo(h, c))
        // Vòi nước đang chảy.
        const b = benRot(ta), dang = (ta > 0.9 && ta < 2.65) || (ta > 3.4 && ta < 5.15)
        let d = ''
        const [bx, by] = choBinh(ta)
        if (dang) { const s_ = b < 0 ? -1 : 1, [X, Y] = s_ < 0 ? [B_TRON[0] + 8, B_TRON[1] - 348] : [B_SAO[0] - 8, B_SAO[1] - 348]; const mx = bx + s_ * 84, my = by + 10; d += net(`M${f(mx)} ${f(my)}Q${f(X)} ${f(my + 6)} ${X} ${Y + 56}`, '#2f9fd8', 22) + net(`M${f(mx)} ${f(my - 3)}Q${f(X - s_ * 8)} ${f(my)} ${f(X - s_ * 4)} ${Y + 30}`, '#9bdcf4', 6) }
        dong(mo(h, d))
        // Thành thuỷ tinh, miệng bình, mắt của khối nước.
        let e = ''
        ;[[B_TRON, D_TRON, -140, muc_[0]], [B_SAO, D_SAO, -128, muc_[1]]].forEach(([[X, Y], D, ym, m], i) => {
          const nghia = tron1((ta - 5.3) / 0.25), r = Math.abs(S((ta - 5.3) * 4.6))
          let g = `<path d="${D}" fill="none" stroke="#6fa9c2" stroke-width="12" stroke-linejoin="round"/>` + (i ? net('M-150 -196L-92 -188M-72 -30L-104 -6', '#fffdf6', 12) : net('M-118 -196Q-138 -160-128 -118', '#fffdf6', 16))
          g += khoiW(i ? -48 : -50, -366, i ? 96 : 100, 24, 10, '#6fa9c2', VT)
          if (nghia > 0.02) g += mo(nghia, `<path d="${D}" fill="none" stroke="#e2231a" stroke-width="${f(15 + 11 * r)}" stroke-linejoin="round"/>`)
          if (m > 0.55) { const k = nay((m - 0.55) / 0.3); g += G(0, ym, 0, k, mat2(0, 0, 34, 20, { gx: ta < 5.3 ? 0 : i ? -0.5 : 0.5, gy: ta < 5.3 ? -0.6 : 0, kieu: ta > 6.4 ? 'vui' : chop(ta, i) }) + net('M-20 36Q0 54 20 36', M.muc, 8)) }
          e += `<g transform="translate(${X} ${Y})">${g}</g>`
        })
        binh(mo(h, e))
        // Bình rót: tua cùng phía cầm quai, lúc đổi bên thì hạ thấp dưới miệng rồi chuyền sang tua kia.
        const s_ = b < 0 ? -1 : 1, nghieng = 38 * Math.abs(b), g_ = (nghieng * PI) / 180
        const quai = 'M-52 -30Q-106 -30 -98 8Q-90 36 -52 30'
        const binhRot = net(quai, '#fffdf6', 32) + net(quai, '#b83f36', 19) + mien('M-52 -58H44L52 -46L96 -22L84 -6L56 -20C66 30 54 62 30 66H-36C-62 62-70 20-58-30Z', '#e2554a', 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"') + net('M-46 -34H44', '#ffd9cf', 11)
        const o = `<g transform="translate(${f(bx)} ${f(by)}) scale(${s_} 1) rotate(${f(nghieng)})">${binhRot}</g>`
        const tayX = bx + s_ * (-94 * C(g_) - 4 * S(g_)), tayY = by - 94 * S(g_) + 4 * C(g_)
        // Lúc nghỉ hai tua đỡ hai bên bình; rót bên nào thì chỉ tua bên ấy cầm quai.
        const cam = tron1(Math.abs(b) / 0.6)
        for (const t of [-1, 1]) { const u = 1 - tron1((-t * b - 0.1) / 0.5), dich = tron2([bx + t * 62, by + 30], [tayX, tayY], cam); chuyen(T[(t + 1) / 2], Mm, p, t, u, [512 + t * 172, tron(dich[1], 700, 0.55) + 26], dich) }
        o_(mo(h, o + (ta > 6.4 ? chumSao([[70, 480, 34], [392, 300, 26], [640, 300, 30], [960, 500, 34]], ta, tron1((ta - 6.4) / 0.3), '#f2a81a') : '')))
      }
    },
  }
  function benRot(ta) { return -tron1((ta - 0.35) / 0.5) * (1 - tron1((ta - 2.65) / 0.3)) + tron1((ta - 2.95) / 0.45) * (1 - tron1((ta - 5.15) / 0.4)) }
  function choBinh(ta) { const b = benRot(ta); return [512 + 138 * b, 762 - 272 * Math.abs(b)] }

  /* ================= 型: rót sáp vào khuôn hình mực, tách khuôn ra cây nến hình mực ================= */
  // 0.5–2.4 rót sáp, lòng khuôn đầy dần · 2.5–3.7 chờ nguội · 3.9–4.5 tách hai nửa · 4.9 thắp nến · 5.3–hết lòng khuôn và cây nến viền đỏ nháy.
  const D_MUCNEN = 'M0 -340C28 -320 54 -292 60 -268L108 -246C104 -224 86 -210 62 -206C54 -178 58 -158 74 -130C92 -96 100 -66 92 -40L112 -6C98 4 82 -2 74 -16C70 6 46 8 40 -18C36 6 10 8 6 -18C4 -4 -4 -4 -6 -18C-10 8 -36 6 -40 -18C-46 8 -70 6 -74 -16C-82 -2 -98 4 -112 -6L-92 -40C-100 -66 -92 -96 -74 -130C-58 -158 -54 -178 -62 -206C-86 -210 -104 -224 -108 -246L-60 -268C-54 -292 -28 -320 0 -340Z'
  NHAN_VAT.khuontrai53 = vat53('Nửa khuôn trái', 172, 420, hopTron(-172, -420, 0, 0, 30), '#7d97ad')
  NHAN_VAT.khuonphai53 = vat53('Nửa khuôn phải', 172, 420, hopTron(0, -420, 172, 0, 30), '#7d97ad')
  const KH_X = 702, SAN_K = 920
  const moKhuon = (ta) => tron1((ta - 3.95) / 0.55)
  CANH.型 = {
    lon: 1, dat: SAN_K, D: 8.4,
    vai: { trai: { ai: 'khuontrai53', x: KH_X, y: SAN_K }, phai: { ai: 'khuonphai53', x: KH_X, y: SAN_K }, muc: { ai: 'muctinh', x: 196, y: 662, lon: 3.3, them: ['mieng 0 cuoi 0.6 ngang 2.5 cuoi 3.0 ngang 3.9 o 4.9 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0; the.trai.dat = 0; the.phai.dat = 0
      const m = moKhuon(ta), rm = 0.02 * rung(ta, 3.7, 30, 6)
      toiCho(the.trai, vai.trai.m, KH_X - 126 * m, SAN_K); toiCho(the.phai, vai.phai.m, KH_X + 126 * m, SAN_K)
      the.trai.rot += rm * 100; the.phai.rot -= rm * 100
      if (ta < 2.4) { p.gx = 0.9; p.gy = 0.2; p.rot += 5 * tron1((ta - 0.3) / 0.3) * (1 - tron1((ta - 2.3) / 0.3)) } else if (ta < 3.9) { p.gx = 0.9; p.gy = 0.5; p.q += 0.02 * S(ta * 5) } else if (ta < 4.9) { p.gx = 0.9; p.gy = 0.3 } else { p.mat = 'vui'; p.dy -= 10 * Math.abs(S((ta - 4.9) * 5)) * (1 - tron1((ta - 6.0) / 0.3)) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), nenL = lop(x, x.sau), ids = [maId('kh'), maId('kh'), maId('kh')], ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, m = moKhuon(ta)
        let s = nen('#f7ead2') + khoiW(-20, 900, 1044, 150, 0, '#b98a62') + net('M-20 900H1044', '#7d5636', 10)
        s += khoiW(196 - 100, 662, 200, 34, 12, '#8a5a32', VT) + net('M126 696L104 912M266 696L288 912M118 806H276', '#8a5a32', 26)
        sau(mo(h, s))
        const cay = `<g transform="translate(${KH_X} ${SAN_K - 24})">`
        // Cây nến nằm giữa, lộ ra khi khuôn tách.
        let n = ''
        const lo_ = tron1((ta - 3.95) / 0.1)
        if (lo_ > 0.02) {
          const chay = nay((ta - 4.95) / 0.3), nghia = tron1((ta - 5.3) / 0.25), r = Math.abs(S((ta - 5.3) * 4.4))
          let g = khoiW(-130, 2, 260, 26, 13, '#c9a25a', VT)
          g += mien(D_MUCNEN, '#f4879f', 'stroke="#fffdf6" stroke-width="10" stroke-linejoin="round"')
          if (nghia > 0.02) g += mo(nghia, `<path d="${D_MUCNEN}" fill="none" stroke="#e2231a" stroke-width="${f(13 + 9 * r)}" stroke-linejoin="round"/>`)
          g += net('M0 -338V-366', M.muc, 9)
          if (chay > 0.02) g += G(0, -364, 3 * S(ta * 11), chay * (1 + 0.07 * S(ta * 17)), mien('M0 -82C22 -52 34 -36 30 -18C27 -4 14 4 0 4C-14 4 -27 -4 -30 -18C-34 -36 -18 -52 0 -82Z', '#f59a23', 'stroke="#fffdf6" stroke-width="8"') + mien('M0 -46C12 -30 16 -20 12 -10C8 -2 -8 -2 -12 -10C-16 -20 -10 -30 0 -46Z', '#ffe36a'))
          g += mat2(0, -112, 32, 19, { gx: -0.4, gy: 0, kieu: ta < 4.6 ? 'nham' : ta > 6.0 ? 'vui' : chop(ta, 0.2) }) + net('M-22 -74Q0 -52 22 -74', M.muc, 9)
          g += net('M-50 -250Q-30 -296 -6 -310', '#ffd3dd', 13)
          n = cay + g + '</g>'
        }
        nenL(mo(h, n))
        // Hai nửa khuôn: lòng khuôn lõm hình mực, sáp dâng lên trong lòng.
        const day = kep((ta - 0.7) / 1.7), nguoi = tron1((ta - 2.5) / 1.1)
        let c = ''
        for (const b of [-1, 1]) {
          const X = KH_X + b * 126 * m, i = b < 0 ? 0 : 1
          let g = `<clipPath id="${ids[i]}"><rect x="${b < 0 ? -172 : 0}" y="-420" width="172" height="420" rx="0"/></clipPath><g clip-path="url(#${ids[i]})"><g transform="translate(0 -24)">`
          g += mien(D_MUCNEN, '#4c6276', 'stroke="#dbe7f0" stroke-width="12" stroke-linejoin="round"')
          if (m < 0.02 && day > 0) g += `<clipPath id="${ids[2]}_${i}"><path d="${D_MUCNEN}"/></clipPath><g clip-path="url(#${ids[2]}_${i})">` + mien(`M-130 ${f(-346 * muot(day))}q33 ${f(-9 * S(ta * 9) * (1 - nguoi))} 65 0t65 0t65 0t65 0V20H-130Z`, pha53('#ffb3c2', '#f4879f', nguoi)) + '</g>'
          if (m > 0.02 && ta > 5.3) g += mo(tron1((ta - 5.3) / 0.25), `<path d="${D_MUCNEN}" fill="none" stroke="#e2231a" stroke-width="${f(13 + 9 * Math.abs(S((ta - 5.3) * 4.4)))}" stroke-linejoin="round"/>`)
          g += '</g></g>'
          g += `<path d="${b < 0 ? 'M0 -420H-142Q-172 -420 -172 -390V-30Q-172 0 -142 0H0' : 'M0 -420H142Q172 -420 172 -390V-30Q172 0 142 0H0'}" fill="none" stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"/>` + net('M0 -420V0', '#566e84', 8)
          g += mien(b < 0 ? 'M-92 -462H0V-420H-52Z' : 'M92 -462H0V-420H52Z', '#8f9aa3', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"')
          g += cham(b * 144, -382, 13, '#566e84') + cham(b * 144, -38, 13, '#566e84')
          c += `<g transform="translate(${f(X)} ${SAN_K}) rotate(${f(2 * 100 * 0.02 * rung(ta, 3.7, 30, 6) * -b)})">${g}</g>`
        }
        ve(mo(h, c))
        // Ca sáp: rót xong thì đặt xuống kệ bên trái.
        const nang = tron1((ta - 0.15) / 0.4), ha = tron1((ta - 2.45) / 0.6)
        const CA = tron2(tron2([338, 576], [506, 424], nang), [340, 590], ha), nghieng = 52 * tron1((ta - 0.5) / 0.25) * (1 - tron1((ta - 2.3) / 0.25))
        const ca = mien('M-58 -52H46L66 -68L66 -36L54 -30L48 52Q46 62 34 62H-44Q-56 62-58 52Z', '#d9a441', 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"') + net('M-58 -26Q-102 -22-92 12Q-86 34-54 28', '#b57c1f', 17) + `<ellipse cx="-6" cy="-52" rx="50" ry="11" fill="#f4879f"/>`
        let o = ''
        if (ta > 0.65 && ta < 2.4) { const g = (nghieng * PI) / 180, mx = CA[0] + 66 * C(g) + 52 * S(g), my = CA[1] + 66 * S(g) - 52 * C(g); o += net(`M${f(mx)} ${f(my)}Q${f(KH_X - 6)} ${f(my - 4)} ${KH_X} ${SAN_K - 446}`, '#f4879f', 24) }
        o += `<g transform="translate(${f(CA[0])} ${f(CA[1])}) rotate(${f(nghieng)})">${ca}</g>`
        const cam = 1 - tron1((ta - 3.2) / 0.35)
        chuyen(T[1], Mm, p, 1, 1, Mm.raSan(p, [62, -24]), tron2(Mm.raSan(p, [42, -6]), [CA[0] - 72, CA[1] + 24], cam))
        if (ta > 4.9) chuyen(T[0], Mm, p, -1, tron1((ta - 4.9) / 0.3), Mm.raSan(p, [-62, -44]), Mm.raSan(p, [-54, -98])); else thaTua(T[0], Mm, p, -1)
        // Hơi lạnh khi chờ nguội.
        if (ta > 2.5 && ta < 3.9) { const a = tron1((ta - 2.5) / 0.3) * (1 - tron1((ta - 3.6) / 0.3)); o += mo(a, [[450, 420, 34], [920, 400, 42], [955, 650, 30]].map(([X, Y, r], i) => G(X, Y - 20 * ((ta + i * 0.3) % 1), ta * 60, 1, net([0, 60, 120].map((g) => { const q = (g * PI) / 180; return `M${f(-C(q) * r)} ${f(-S(q) * r)}L${f(C(q) * r)} ${f(S(q) * r)}` }).join(''), '#5aa9d8', 11))).join('')) }
        if (ta > 4.5 && ta < 5.4) o += chumSao([[KH_X - 150, 420, 42], [KH_X + 150, 450, 34], [KH_X + 110, 330, 26]], ta, 1, '#f2a81a')
        if (ta > 6.0) o += chumSao([[KH_X - 130, 360, 32], [KH_X + 160, 340, 40], [70, 260, 28]], ta, tron1((ta - 6.0) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 式: tiệm tóc, đổi ba kiểu: xoăn, búi cao, tết hai bên ================= */
  // 0.3–1.2 tóc trơn · 1.3 xoăn · 3.3 búi cao · 5.3–hết tết hai bên. Thẻ kiểu ở trên sáng theo.
  const TOC = '#a4572a', TOC_S = '#d0854a', DOI_S = [1.2, 3.2, 5.2]
  const HK = 'stroke="#fffdf6" stroke-width="2.4" stroke-linejoin="round" paint-order="stroke"'
  const MU_TOC = 'M-31 -66C-36 -96 -18 -114 0 -116C18 -114 36 -96 31 -66C24 -74 18 -82 14 -90C4 -76 -12 -70 -31 -66Z'
  const TOC_KIEU = [
    () => [[0, -112, 13], [-15, -105, 13], [15, -105, 13], [-27, -93, 13], [27, -93, 13], [-9, -93, 12], [9, -93, 12], [-37, -79, 12], [37, -79, 12], [-20, -81, 10], [0, -80, 10], [20, -81, 10], [-42, -64, 12], [42, -64, 12], [-40, -49, 11], [40, -49, 11], [-45, -36, 9], [45, -36, 9]].map(([x, y, r]) => cham(x, y, r, TOC, `stroke="#fffdf6" stroke-width="1.600"`) + net(`M${f(x - r * 0.45)} ${f(y)}A${f(r * 0.45)} ${f(r * 0.45)} 0 1 1 ${f(x)} ${f(y + r * 0.45)}`, TOC_S, 2.4)).join(''),
    () => cham(0, -130, 20, TOC, HK) + net('M-10-132Q0-145 11-133Q14-122 2-121', TOC_S, 3.4) + mien(MU_TOC, TOC, HK) + net('M-22-94Q-8-108 8-110', TOC_S, 3.4) + net('M-14-113Q0-108 14-113', '#1f8a8a', 8) + net('M16-142L30-154', '#f2b632', 4) + cham(31, -156, 5, '#e2486a'),
    () => [-1, 1].map((s) => [0, 1, 2, 3, 4].map((i) => `<ellipse cx="${s * (36 + (i % 2) * 3)}" cy="${-66 + i * 11}" rx="${f(11 - i * 0.6)}" ry="8" fill="${TOC}" stroke="#fffdf6" stroke-width="1.600" transform="rotate(${s * (i % 2 ? 26 : -26)} ${s * (36 + (i % 2) * 3)} ${-66 + i * 11})"/>`).join('') + mien(`M${s * 38} -10L${s * 28} 6L${s * 48} 6Z`, TOC, HK) + mien(`M${s * 38} -12l-13-8v15l13-6l13 6v-15Z`, '#e2486a', HK) + cham(s * 38, -12, 4.4, '#e2486a', HK)).join('') + mien(MU_TOC, TOC, HK) + net('M0-115Q4-100 14-90', TOC_S, 2.6) + net('M-22-94Q-12-106 0-109', TOC_S, 3.4),
  ]
  const kieuToc = (t) => DOI_S.filter((t0) => t >= t0).length - 1
  const GHE_T = 862
  CANH.式 = {
    lon: 1, dat: GHE_T, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 512, y: GHE_T, lon: 4.2, them: ['mieng 0 ngang 1.2 cuoito 2.0 cuoi 3.2 o 3.8 cuoi 5.2 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      for (const t0 of DOI_S) { p.q += 0.14 * xung(ta, t0 - 0.2, t0 + 0.02) - 0.09 * xung(ta, t0 + 0.02, t0 + 0.3) }
      const k = kieuToc(ta)
      if (k < 0) { p.gy = -0.8 } else if (k === 0) { p.rot += 5 * S((ta - 1.2) * 4); p.gx = 0.6 * S(ta * 4) } else if (k === 1) { p.rot -= 6 * tron1((ta - 3.3) / 0.3); p.gx = 0.8; p.gy = -0.4 } else { p.rot += 4 * S((ta - 5.2) * 3.4); if (ta > 6.2) p.mat = 'vui' }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ghe = lop(x), toc = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, k = kieuToc(ta)
        let s = nen('#f9e1e4') + khoiW(-20, 930, 1044, 120, 0, '#d9c4b0') + net('M-20 930H1044', '#a58c76', 10)
        // Gương lớn.
        s += `<ellipse cx="512" cy="574" rx="330" ry="318" fill="#cfeaf2" stroke="#c98a3c" stroke-width="30"/>` + net('M262 500Q288 370 380 322M270 570L276 548', '#fffdf6', 26)
        // Lưng ghế và chân ghế.
        s += khoiW(352, 560, 320, 300, 80, '#b63d4c', VT) + net('M512 884V924', '#8f9aa3', 46) + khoiW(392, 912, 240, 30, 15, '#6d7680', VT)
        // Ba thẻ kiểu.
        ;[0, 1, 2].forEach((i) => { const d = i === k, X = 236 + i * 276; s += G(X, 118, 0, d ? 1.1 + 0.03 * S(ta * 8) : 1, khoiW(-94, -90, 188, 180, 30, d ? '#fff3c4' : '#fffdf6', `stroke="${d ? '#e2231a' : '#c98a3c'}" stroke-width="${d ? 14 : 9}"`) + `<g transform="translate(0 ${i === 1 ? 92 : 76}) scale(1.02)">${mien('M0-112C18-108 36-86 32-58L30-22Q0-12-30-22L-32-58C-36-86-18-108 0-112Z', M.muc) + cham(-11, -52, 6, '#fffdf6') + cham(11, -52, 6, '#fffdf6') + TOC_KIEU[i]()}</g>`) })
        sau(mo(h, s))
        ghe(mo(h, khoiW(366, 838, 292, 50, 24, '#d24a5c', VT) + khoiW(330, 772, 52, 96, 24, '#b63d4c', VT) + khoiW(642, 772, 52, 96, 24, '#b63d4c', VT)))
        toc(mo(h, k < 0 ? '' : theo(Mm, p, TOC_KIEU[k]())))
        const P = [[[[-52, -30], [-42, -8]], [[52, -30], [42, -8]]], [[[-66, -46], [-52, -80]], [[66, -46], [52, -80]]], [[[-56, -34], [-44, -12]], [[62, -56], [42, -112]]], [[[-64, -20], [-40, -14]], [[64, -20], [40, -14]]]][k + 1]
        for (const b of [-1, 1]) { const [B, C_] = P[(b + 1) / 2]; den(T[(b + 1) / 2], Mm, p, b, Mm.raSan(p, B), Mm.raSan(p, C_)) }
        let o = ''
        for (const t0 of DOI_S) if (ta > t0 - 0.05 && ta < t0 + 0.45) o += chumSao([[196, 430, 46], [830, 410, 38], [170, 660, 30], [850, 640, 46]], ta, 1, '#f2a81a')
        if (ta > 6.2) o += chumSao([[150, 380, 30], [884, 330, 38], [112, 700, 24], [910, 720, 28]], ta, tron1((ta - 6.2) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 质: hai ghế trông như nhau, một cái sụp, một cái vững ================= */
  // 0.3–1.2 mực ngó hai ghế · 1.3 nhảy lên ghế trái · 2.0–2.4 răng rắc · 2.5 sụp · 3.6 đứng dậy · 4.2 nhảy lên ghế phải · 4.9–6.2 nhún thử ba lần · 6.3–hết tích xanh và gạch đỏ.
  const D_GHE = 'M-110 -430L110 -430L110 -190L134 -190L134 -130L118 -130L118 0L86 0L86 -130L-86 -130L-86 0L-118 0L-118 -130L-134 -130L-134 -190L-110 -190Z'
  const GO1 = '#c98a4a', GO2 = '#8a5528'
  NHAN_VAT.ghemot53 = vat53('Ghế', 268, 430, D_GHE, GO1)
  NHAN_VAT.ghehai53 = vat53('Ghế', 268, 430, D_GHE, GO1)
  const GH = [430, 800], SAN_G = 920, NGOI = SAN_G - 178
  const NET_G = 'stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"'
  const lungGhe = () => mien('M-110 -430H110V-180H-110Z', GO1, NET_G) + [-52, 0, 52].map((X) => net(`M${X} -368V-214`, GO2, 24)).join('') + net('M-98 -396H98', GO2, 16)
  const chanGhe = (b) => mien('M-16 -4H16V134H-16Z', GO2, NET_G)
  const matGhe = (kieu, gx, mieng) => mien('M-134 -30H134V30H-134Z', '#e0a460', NET_G) + mat2(0, -4, 38, 19, { gx, kieu }) + net(mieng, M.muc, 7)
  CANH.质 = {
    lon: 1, dat: SAN_G, D: 8.6,
    vai: { mot: { ai: 'ghemot53', x: GH[0], y: SAN_G }, hai: { ai: 'ghehai53', x: GH[1], y: SAN_G }, muc: { ai: 'muctinh', x: 148, y: SAN_G, lon: 3.25, them: ['mieng 0 ngang 1.3 cuoito 2.0 ngang 2.3 o 3.1 meu 4.2 ngang 4.9 cuoi 5.8 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0; the.mot.dat = 0; the.hai.dat = 0
      if (ta > 0.05) { the.mot.hien = 0.001; the.hai.hien = 0.001 }
      let X = 148, Y = SAN_G
      if (ta < 1.3) { p.gx = 0.9; p.gy = 0.2; p.rot += 4 * S(ta * 5) }
      const n1 = kep((ta - 1.35) / 0.55)
      if (n1 > 0) [X, Y] = cung([148, SAN_G], [GH[0], NGOI], n1, 210)
      p.q += 0.14 * xung(ta, 1.15, 1.4) + 0.15 * rung(ta, 1.9, 16, 7)
      if (ta > 2.0 && ta < 2.5) { X += 5 * S(ta * 60); p.gy = 0.9 }
      const roi = kep((ta - 2.5) / 0.3)
      if (roi > 0) { Y = tron(NGOI, SAN_G - 62, roi * roi); p.rot += -17 * roi; p.q += 0.2 * rung(ta, 2.8, 16, 6); if (ta < 3.6) { p.mat = ta < 3.1 ? 'tron' : 'ngu' } }
      const day = tron1((ta - 3.45) / 0.35)
      if (day > 0) { p.rot += 17 * day; Y = tron(Y, SAN_G - 62, day) }
      const n2 = kep((ta - 4.0) / 0.6)
      if (n2 > 0) { [X, Y] = cung([GH[0], SAN_G - 62], [GH[1], NGOI], n2, 280); if (ta < 4.6) p.gx = 0.9 }
      p.q += 0.16 * rung(ta, 4.6, 16, 6)
      for (const t0 of [4.95, 5.35, 5.75]) { Y -= 70 * xung(ta, t0, t0 + 0.34); p.q += 0.13 * xung(ta, t0 + 0.3, t0 + 0.42) }
      if (ta > 6.2) p.mat = 'vui'
      toiCho(p, vai.muc.m, X, Y)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), lung = lop(x, x.sau), truoc = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#e6eef7') + khoiW(-20, 902, 1044, 150, 0, '#c9a27a') + net('M-20 902H1044', '#8a6a44', 10) + bong(GH[0], 924, 170) + bong(GH[1], 924, 170)
        sau(mo(h, s))
        const roi = tron1((ta - 2.45) / 0.32), lac = ta > 2.0 && ta < 2.5 ? 7 * S(ta * 55) : 0, nha = 0.04 * (rung(ta, 4.6, 18, 6) + rung(ta, 5.29, 18, 6) + rung(ta, 5.69, 18, 6) + rung(ta, 6.09, 18, 6))
        let l = '', t = ''
        for (const i of [0, 1]) {
          const X = GH[i], gay = i ? 0 : roi
          // Chân ghế: cái hỏng thì xoạc ra, đổ sát sàn.
          for (const b of [-1, 1]) {
            const goc_ = -b * 74 * gay + (i ? 0 : lac * b * 0.5)
            l += `<g transform="translate(${f(X + b * (102 + 34 * gay))} ${f(tron(SAN_G - 132, SAN_G - 30, gay))}) rotate(${f(goc_)})">${chanGhe(b)}</g>`
          }
          // Lưng ghế.
          l += `<g transform="translate(${f(X + (i ? 0 : lac) - 26 * gay)} ${f(SAN_G + 150 * gay * 0.62)}) rotate(${f(-24 * gay)} 0 -200) scale(1 ${r2(i ? 1 - nha : 1)})">${lungGhe()}</g>`
          // Mặt ghế có mắt, vẽ đè chân mực.
          const Y = tron(SAN_G - 154, SAN_G - 36, gay * gay) + (i ? nha * 250 : 0)
          const kieu = i ? (ta > 4.6 ? 'vui' : chop(ta, 1.1)) : gay > 0.5 ? 'nham' : ta > 2.0 ? 'tron' : chop(ta, 1.1)
          const mieng = !i && ta > 2.0 ? (gay > 0.5 ? 'M-18 24Q-9 14 0 22Q9 30 18 20' : 'M-12 22Q0 12 12 22') : 'M-14 14Q0 26 14 14'
          t += `<g transform="translate(${f(X + (i ? 0 : lac))} ${f(Y)}) rotate(${f(-8 * gay)})">${matGhe(kieu, ta < 1.3 ? -0.6 : 0, mieng)}</g>`
        }
        lung(mo(h, l))
        truoc(mo(h, t))
        // Tua.
        const bay = (ta > 1.35 && ta < 2.1) || (ta > 4.0 && ta < 4.7) || (ta > 2.5 && ta < 3.0)
        if (bay) for (const b of [-1, 1]) den(T[(b + 1) / 2], Mm, p, b, Mm.raSan(p, [b * 60, -50]), Mm.raSan(p, [b * 56, -92]))
        else if (ta > 6.2) { thaTua(T[0], Mm, p, -1); chuyen(T[1], Mm, p, 1, tron1((ta - 6.2) / 0.3), Mm.raSan(p, [58, -44]), Mm.raSan(p, [44, -104])) }
        else buongTay(T, Mm, p)
        let o = ''
        if (ta > 2.0 && ta < 2.6) o += net(`M${GH[0] - 150} 770l-38-20l18-8l-30-22M${GH[0] + 152} 770l40-22l-18-8l32-22`, '#e2231a', 12)
        if (ta > 2.55 && ta < 3.3) { const u = (ta - 2.55) / 0.75; o += mo(1 - u, [-1, 1].map((b) => cham(f(GH[0] + b * (170 + 60 * u)), f(880 - 40 * u), f(34 + 18 * u), '#fffdf6', 'stroke="#c9a27a" stroke-width="6"') + net(`M${f(GH[0] + b * (120 + 90 * u))} ${f(780 - 170 * u)}l${b * 26}-30`, GO2, 16)).join('')) }
        if (ta > 2.8 && ta < 3.8) { const [hx, hy] = Mm.raSan(p, [0, -128]); o += mo(1 - tron1((ta - 3.6) / 0.2), [0, 1, 2].map((i) => { const a = ta * 6 + i * 2.1; return ngoiSao(hx + 80 * C(a), hy + 24 * S(a), 26, '#f2a81a') }).join('')) }
        o += tichXanh(GH[1], 190, nay((ta - 6.3) / 0.35) * 0.95) + dauX(GH[0] - 80, 430, nay((ta - 6.55) / 0.35) * 1.35)
        if (ta > 7.0) o += chumSao([[960, 330, 30], [650, 230, 26], [960, 560, 24]], ta, tron1((ta - 7.0) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 性: gỗ thì nổi, sắt thì chìm, thả lại vẫn thế ================= */
  // 0.3–1.1 giơ hai món · 1.2 thả lần 1 · 1.6 gỗ nổi, 2.0 sắt chìm · 3.0–3.9 hai món nhảy về tua · 4.6 thả lần 2 · y như cũ · 5.9–hết viền đỏ, mũi tên lên và xuống.
  NHAN_VAT.khoigo53 = vat53('Miếng gỗ', 188, 112, khoiD(188, 112, 20), '#d0914e')
  NHAN_VAT.viensat53 = vat53('Viên sắt', 140, 140, hinhTron(0, -70, 70), '#6d7884')
  const NUOC = 606, DAY_B = 920, THA = [1.2, 4.6], VE = 3.15
  const CAM_G = [266, 420], CAM_S = [758, 420]
  /** Chỗ (tâm đáy) của gỗ và sắt theo giờ. */
  const choGo = (t) => {
    const roi = (t0) => { const d = t - t0, u = kep(d / 0.34); if (d < 0) return CAM_G; if (d < 0.34) return [CAM_G[0], tron(CAM_G[1], NUOC + 80, u * u)]; return [CAM_G[0], NUOC + 42 + 68 * Math.exp(-(d - 0.34) * 3.6) * C((d - 0.34) * 9) + 7 * S((d - 0.34) * 4)] }
    if (t < VE) return roi(THA[0])
    if (t < THA[1]) return cung(roi(THA[0]), CAM_G, muot((t - VE) / 0.6), 110)
    return roi(THA[1])
  }
  const choSat = (t) => {
    const roi = (t0) => { const d = t - t0; if (d < 0) return CAM_S; if (d < 0.34) return [CAM_S[0], tron(CAM_S[1], NUOC + 60, (d / 0.34) ** 2)]; return [CAM_S[0], tron(NUOC + 60, DAY_B, kep((d - 0.34) / 0.6) ** 1.4)] }
    if (t < VE) return roi(THA[0])
    if (t < THA[1]) return cung(roi(THA[0]), CAM_S, muot((t - VE - 0.1) / 0.7), 90)
    return roi(THA[1])
  }
  CANH.性 = {
    lon: 1, dat: DAY_B, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: 512, y: 548, lon: 3.45, them: ['mieng 0 cuoi 1.2 o 2.2 cuoito 3.2 cuoi 4.6 ngang 5.4 cuoi 5.9 cuoito'] }, go: { ai: 'khoigo53', x: CAM_G[0], y: CAM_G[1] }, sat: { ai: 'viensat53', x: CAM_S[0], y: CAM_S[1] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0; the.go.dat = 0; the.sat.dat = 0
      const [gx, gy] = choGo(ta), [sx, sy] = choSat(ta); toiCho(the.go, vai.go.m, gx, gy); toiCho(the.sat, vai.sat.m, sx, sy)
      the.go.rot += THA.reduce((r, t0) => r + 9 * rung(ta, t0 + 0.4, 8, 2.4), 0)
      the.sat.q += 0.12 * (rung(ta, THA[0] + 0.94, 18, 8) + rung(ta, THA[1] + 0.94, 18, 8))
      const t = ta < THA[1] ? ta - THA[0] : ta - THA[1]
      if (t < 0 || (ta > 3.6 && ta < THA[1])) { p.gx = 0.8 * S(ta * 4.2); p.gy = 0.2 }
      else if (t < 0.5) { p.gy = 0.9 }
      else if (ta < 5.9) { p.gx = t < 1.2 ? -0.9 : 0.9; p.gy = 0.7 }
      else { p.mat = ta > 6.9 ? 'vui' : 'tron'; if (ta < 6.9) { p.gy = 0.8 } }
      p.q += 0.06 * (xung(ta, THA[0] - 0.2, THA[0] + 0.1) + xung(ta, THA[1] - 0.2, THA[1] + 0.1))
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mg = x.vai.go.m, Ms = x.vai.sat.m, sau = lop(x, x.sau), mat_ = lop(x), nuoc = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#fdf2dc') + khoiW(-20, 930, 1044, 120, 0, '#b98a62') + net('M-20 930H1044', '#7d5636', 10)
        s += khoiW(102, 526, 820, 408, 30, '#d8eef6')
        s += net('M448 560L436 930M576 560L588 930M442 760H582', '#8a5a32', 26) + khoiW(416, 546, 192, 30, 10, '#8a5a32', VT)
        sau(mo(h, s))
        Mg.matG.style.display = 'none'; Ms.matG.style.display = 'none'
        const chim = (ta > THA[0] + 1.0 && ta < VE) || ta > THA[1] + 1.0
        let e = theo(Mg, the.go, net('M-78-102Q-20-110 40-102M-70-20Q0-8 76-22', '#9a6230', 7) + mat2(0, -80, 28, 16, { gy: 0.2, kieu: ta > THA[0] + 0.7 && ta < VE || ta > THA[1] + 0.7 ? 'vui' : chop(ta, 0.3) }) + net('M-16 -56Q0 -44 16 -56', M.muc, 7))
        e += theo(Ms, the.sat, net('M-48-92Q-36-122-6-128', '#c4cdd6', 12) + mat2(0, -76, 26, 16, { gy: chim ? -0.3 : 0.2, kieu: chim && ta > 5.9 && ta < 6.6 ? 'nham' : chop(ta, 1.6) }) + net('M-15 -44H15', M.muc, 8))
        mat_(mo(h, e))
        // Nước trong suốt phủ lên đồ, thành bể.
        const song = (t0) => 14 * Math.exp(-Math.max(0, ta - t0) * 2.2) * (ta > t0 ? 1 : 0)
        const A = 5 + song(THA[0] + 0.3) + song(THA[1] + 0.3), w = ta * 6
        let n = `<path d="M108 ${NUOC}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `q25.25 ${f(A * S(w + i * 1.7))} 50.5 0t50.5 0`).join('')}V906Q916 928 892 928H132Q108 928 108 906Z" fill="#2f9fd8" opacity="0.34"/>`
        n += net(`M110 ${NUOC}${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => `q25.25 ${f(A * S(w + i * 1.7))} 50.5 0t50.5 0`).join('')}`, '#2f87bd', 9)
        n += `<rect x="102" y="526" width="820" height="408" rx="30" fill="none" stroke="#7fb4cc" stroke-width="16"/>` + net('M134 556V700', '#fffdf6', 16)
        for (const t0 of THA) {
          n += toe53(CAM_G[0], NUOC - 10, (ta - t0 - 0.3) / 0.55) + toe53(CAM_S[0], NUOC - 10, (ta - t0 - 0.3) / 0.55)
          const d = ta - t0 - 0.5; if (d > 0 && d < 1.3) for (let i = 0; i < 4; i++) { const v = d * 1.1 - i * 0.17; if (v > 0 && v < 1) n += cham(f(CAM_S[0] + (i % 2 ? 66 : -66) + 8 * S(v * 9)), f(880 - 250 * v), f(9 + i * 3), 'none', 'stroke="#fffdf6" stroke-width="7"') }
        }
        nuoc(mo(h, n))
        // Tua giữ hai món, thả ra rồi đón lại.
        const cam = (ta2) => (1 - tron1((ta2 - THA[0]) / 0.2)) + tron1((ta2 - VE - 0.45) / 0.3) * (1 - tron1((ta2 - THA[1]) / 0.2))
        const c_ = kep(cam(ta))
        for (const b of [-1, 1]) {
          const goc_ = b < 0 ? [CAM_G[0] + 58, CAM_G[1] - 14] : [CAM_S[0] - 36, CAM_S[1] - 30]
          const tha = [Mm.raSan(p, [b * 62, -46]), Mm.raSan(p, [b * 60, -26])]
          den(T[(b + 1) / 2], Mm, p, b, tron2(tha[0], Mm.raSan(p, [b * 50, -4]), c_), tron2(tha[1], goc_, c_))
        }
        let o = ''
        // Lượt thả.
        const luot = ta < 3.9 ? 1 : 2
        o += G(112, 130, 0, 1 + 0.25 * xung(ta, 3.9, 4.35), cham(0, 0, 70, luot === 2 ? '#f2b632' : '#fffdf6', `stroke="${M.muc}" stroke-width="9"`) + so(0, 0, String(luot), 84))
        if (ta > 5.9) {
          const a = tron1((ta - 5.9) / 0.25), r = Math.abs(S((ta - 5.9) * 4.4))
          o += theo(Mg, the.go, mo(a, `<path d="${khoiD(188, 112, 20)}" fill="none" stroke="#e2231a" stroke-width="${f(10 + 8 * r)}" stroke-linejoin="round"/>`))
          o += theo(Ms, the.sat, mo(a, `<path d="${hinhTron(0, -70, 70)}" fill="none" stroke="#e2231a" stroke-width="${f(10 + 8 * r)}"/>`))
          const k = nay((ta - 6.0) / 0.35), muiL = (X, Y, g) => G(X, Y - g * 14 * r, g > 0 ? 0 : 180, k, mien('M0 -92L70 -10H30V82H-30V-10H-70Z', '#e2231a', 'stroke="#fffdf6" stroke-width="12" stroke-linejoin="round"'))
          o += muiL(CAM_G[0], 790, 1) + muiL(CAM_S[0], 672, -1)
        }
        o_(mo(h, o))
      }
    },
  }
  function pha53(a, b, u) { return '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), kep(u))).toString(16).padStart(2, '0')).join('') }
}
