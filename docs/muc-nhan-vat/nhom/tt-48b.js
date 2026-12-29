/* CHỮ TRỪU TƯỢNG · 48. Tính chất   (giao-viec-22.md)
   Mẻ 2: 珍 伟 硕 朗 荣 雄 固 密 秘 显. Hàm nhỏ ở đầu chép từ tt-48.js. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung, nin, datChan } = DO_CANH.tien, { toe, duongDut, so } = DO_CANH.dt
  const M = MAU_SAC, VN = vienGiay(9)
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const nhayDo = (a, b) => { const s = nhapDo(a, b); return (t) => kep((s(t) - 0.35) * 4) }
  const buong = (p, t, c, u = 1, o = {}) => { p.tay[t] = phaTay(p.tay[t], { c, k: 0.6, nghi: false, ...o }, u) }
  const rad = (g) => (g * PI) / 180
  /** Nội suy theo mốc [[giây, giá trị], …], mỗi đoạn êm hai đầu. */
  const moc = (t, K) => { let i = 0; while (i < K.length - 2 && t >= K[i + 1][0]) i++; const [a, x] = K[i], [b, y] = K[i + 1]; return tron(x, y, muot((t - a) / (b - a))) }
  const pha = (a, b, u) => '#' + [1, 3, 5].map((i) => Math.round(tron(parseInt(a.slice(i, i + 2), 16), parseInt(b.slice(i, i + 2), 16), kep(u))).toString(16).padStart(2, '0')).join('')
  const tiaLoe = (x, y, r, m = '#f2b632', w = 12) => net([0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * PI) / 4; return `M${f(x + C(a) * r)} ${f(y + S(a) * r)}L${f(x + C(a) * (r + 34))} ${f(y + S(a) * (r + 34))}` }).join(''), m, w)
  const ngoiSao = (x, y, r, m = '#f2b632') => (r < 2 ? '' : mien(`M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`, m))
  const chot = ([x, y], m, k = 1) => cham(f(x), f(y), f(4.6 * m.s * k), 'var(--muc)', `stroke="${GIAY}" stroke-width="5"`)
  const toi = (m, p, t, X, Y, u = 1, o = {}) => buong(p, t, m.vaoRieng(p, [X, Y]), u, { k: 0.6, ...o })
  const giot = (x, y, k, m = '#3f7fb4') => (k <= 0.03 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})" d="M0-22C10-6 14 2 14 8A14 14 0 0 1-14 8C-14 2-10-6 0-22Z" fill="${m}" stroke="${GIAY}" stroke-width="4"/>`)
  const chanChay = (p, w, k) => { if (k < 0.01) return; p.chan = (i, c) => { const u = (((w + i * 0.4) % 1) + 1) % 1, tren = u >= 0.5, v = tren ? (u - 0.5) * 2 : u * 2, x = tren ? tron(-1, 1, muot(v)) : tron(1, -1, v); return [c[0] * tron(1, 0.72, k) + (x * 17 - 4) * k, c[1] - (tren ? S(v * PI) * 17 : 0) * k] } }


  /* ---------- Hàm chép từ mẻ trước ---------- */
  const chop = (t, l = 0) => ((t + l) % 2.7 < 0.13 ? 'nham' : 'tron')
  /** Đôi mắt của đồ vật: tâm (x, y), cách nhau 2·dx, bán kính r. */
  const mat2 = (x, y, dx, r, { gx = 0, gy = 0, kieu = 'tron' } = {}) => [-1, 1].map((s) => {
    const X = x + s * dx
    if (kieu === 'vui') return vach(`M${f(X - r)} ${f(y + r * 0.35)}Q${f(X)} ${f(y - r * 1.1)} ${f(X + r)} ${f(y + r * 0.35)}`, M.muc, r * 0.45)
    if (kieu === 'nham') return vach(`M${f(X - r)} ${f(y)}H${f(X + r)}`, M.muc, r * 0.45)
    return cham(f(X), f(y), f(r), M.trang, `stroke="${M.muc}" stroke-width="${f(r * 0.22)}"`) + cham(f(X + gx * r * 0.34), f(y + gy * r * 0.34), f(r * 0.55), M.muc) + cham(f(X + gx * r * 0.34 - r * 0.2), f(y + gy * r * 0.34 - r * 0.22), f(r * 0.18), M.trang)
  }).join('')
  const matrix = (m) => `matrix(${m.map((n) => n.toFixed(3)).join(' ')})`
  /** Tua vẽ đè phía trước, mọc từ vai, chót tới điểm `toi` trên sân (z: mọc tới đâu). Tua của engine nằm sau thân và sau đồ nên nhiều cảnh cần cái này. */
  let MO = 1
  const tua = (x, cha = x.truoc) => {
    const g = el(cha, 'g'), v = el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = el(g, 'path', { fill: 'var(--muc)' }), w = rongTay(3.9, 2.7, 1.9)
    const ve = (m, p, ben, toiDiem, z = 1, lift = 14, ay = -40) => {
      g.style.display = z > 0.02 && MO > 0.02 ? '' : 'none'; if (z <= 0.02 || MO <= 0.02) return; g.style.opacity = r2(MO)
      const s = ben === 'P' ? 1 : -1, A = [21 * s, ay], N = [32 * s, -22], T = m.vaoRieng(p, toiDiem), c = [tron(N[0], T[0], z), tron(N[1], T[1], z)], B = [(A[0] + c[0]) / 2 + s * 5, Math.min(A[1], c[1]) - lift]
      d.setAttribute('d', khucTua(A, B, c, w)); v.setAttribute('d', khucTua(A, B, c, w, 0.22, 1)); g.setAttribute('transform', matrix(m.maTran(p)))
    }
    ve.g = g
    return ve
  }
  const anTay = (p, t) => { p.tay[t] = { c: [t === 'P' ? 16 : -16, -38], k: 0.1, dai: 1, nghi: false } }
  const hopTron = (x0, y0, x1, y1, r) => goc([[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]])
  const gach = (y, mau, vien) => hop(-20, y, 1044, 1044, 0, mau) + net(`M-20 ${y}H1044`, vien, 8)
  /* ---------- Hàm riêng của mẻ 4 ---------- */
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const toiCho = (p, m, X, Y) => { p.dx = (X - m.x) / m.s; p.dy = (Y - m.y) / m.s }
  /** Cho một nhân vật quay mình: p.lat lật trái phải, p.hep bóp ngang (nhìn nghiêng). Chỉ bọc đúng con ấy. */
  const quayDuoc = (m) => { if (m.quay) return; m.quay = 1; const g = m.maTran.bind(m); m.maTran = (q) => { const r = g(q), k = (q.lat ? -1 : 1) * (q.hep ?? 1); if (k !== 1) { r[0] *= k; r[1] *= k } return r } }
  const bong = (X, Y, r, mau = '#000', a = 0.2) => (r < 2 ? '' : `<ellipse cx="${f(X)}" cy="${f(Y + 2)}" rx="${f(r)}" ry="${f(r * 0.16)}" fill="${mau}" opacity="${a}"/>`)
  /** Chỗ con mắt trên sân; s = -1 bên trái màn hình, 1 bên phải. */
  const choMat = (m, p, s) => m.raSan(p, [s * m.d.mat.x + p.gx * 6.8, m.d.mat.y + p.gy * 6.4])
  /** Che một mắt bằng mí nhắm. */
  const nhayMat = (m, p, s) => { const [x, y] = choMat(m, p, s), r = 10.5 * m.s; return cham(f(x), f(y), f(r), 'var(--muc)') + vach(`M${f(x - r * 0.7)} ${f(y + r * 0.15)}Q${f(x)} ${f(y - r * 0.6)} ${f(x + r * 0.7)} ${f(y + r * 0.15)}`, '#fffdf6', f(r * 0.28)) }
  const tim = (x, y, k, mau = '#e2486a') => (k <= 0.02 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})" d="M0 34C-52 0-44-40-22-40C-8-40 0-28 0-20C0-28 8-40 22-40C44-40 52 0 0 34Z" fill="${mau}" stroke="#fffdf6" stroke-width="7"/>`)
  const tichXanh = (x, y, k) => G(x, y, 0, k, cham(0, 0, 92, '#2fa85a', `stroke="#fffdf6" stroke-width="12"`) + net('M-46 4L-14 36L48-30', '#fffdf6', 28))
  const bongNghi = (x, y, w, h, k, ruot, [dx, dy]) => (k <= 0.01 ? '' : cham(f(x + dx * 0.95), f(y + dy * 0.95), f(14 * k), '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + cham(f(x + dx * 0.72), f(y + dy * 0.72), f(23 * k), '#fffdf6', `stroke="${M.muc}" stroke-width="7"`) + G(x, y, 0, k, mien(hopTron(-w / 2, -h / 2, w / 2, h / 2, Math.min(w, h) * 0.42), '#fffdf6', `stroke="${M.muc}" stroke-width="9"`) + ruot))
  const muiTen = (d, mau = M.son, w = 26) => `<path d="${d}" fill="none" stroke="#fffdf6" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`

  /** Hai tua chắp trước ngực: mỗi tua phình về phía mình, hai chót chạm nhau ở (0, y). */
  const chapTua = (x) => {
    const g = el(x.truoc, 'g'), w = rongTay(4, 2.6, 1.6), T = [-1, 1].map((s) => ({ s, v: el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d: el(g, 'path', { fill: 'var(--muc)' }) }))
    return (m, p, z, y = -22) => {
      g.style.display = z > 0.02 && MO > 0.02 ? '' : 'none'; if (z <= 0.02 || MO <= 0.02) return; g.style.opacity = r2(MO)
      g.setAttribute('transform', matrix(m.maTran(p)))
      for (const { s, v, d } of T) { const A = [21 * s, -32], c = [tron(34 * s, 2.6 * s, z), tron(-16, y, z)], B = [34 * s, -9]; d.setAttribute('d', khucTua(A, B, c, w)); v.setAttribute('d', khucTua(A, B, c, w, 0.22, 1)) }
    }
  }

  /* ---------- Hàm riêng của mẻ 6 ---------- */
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

  /* ---------- Hàm riêng của mẻ 2 phần 48 ---------- */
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

  /* ================= 珍: nâng viên ngọc thật khẽ ================= */
  const NGOC_D = goc([[-60, -150, 12], [60, -150, 12], [105, -100, 14], [0, 0, 16], [-105, -100, 14]])
  NHAN_VAT.ngoc48 = vat('Viên ngọc', 210, 150, NGOC_D, { x: 30, y: -92, to: 0 }, () => [], { mau: { mau: '#3fc0cc' } })
  const TU = [770, 650]
  CANH.珍 = {
    lon: 1, dat: 940, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 290, lon: 3.6, them: ['mieng 0 cuoi 0.7 ngang 4.15 o 4.45 ha 4.9 ngang 6.6 o 7.1 cuoi', 'maHong 0.8 4.1'] }, ngoc: { ai: 'ngoc48', x: TU[0], y: TU[1], lon: 1 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.ngoc
      anTay(p, 'T'); anTay(p, 'P')
      // Nâng lên, hắt xì làm ngọc nảy rơi, đỡ kịp rồi đặt lại.
      const len_ = tron1((ta - 1.6) / 1.1), ve_ = tron1((ta - 5.0) / 1.0), u = len_ * (1 - ve_)
      let X = tron(TU[0], 578, u), Y = tron(TU[1], 764, u)
      q.hien = 1 + 0.3 * u
      const roi = kep((ta - 4.45) / 0.28), do_ = tron1((ta - 4.73) / 0.3)
      if (ta > 4.45 && ta < 5.05) { Y += 130 * (roi * roi) * (1 - do_); q.rot = 28 * roi * (1 - do_); X += 30 * roi * (1 - do_) }
      toiCho(q, vai.ngoc.m, X, Y); q.dat = 0
      if (ta > 1.6 && ta < 4.2) { q.dx += 1.6 * S(ta * 23) * (1 - tron1((ta - 2.7) / 0.3)) }
      p.gx = ta > 6.6 ? 0 : 1; p.gy = ta > 1.6 && ta < 5.9 ? 0.5 : 0
      if (ta > 1.6 && ta < 2.7) p.q -= 0.03
      if (ta > 4.15 && ta < 4.45) { p.mat = 'chat'; p.rot -= 8 * tron1((ta - 4.15) / 0.3) }
      if (ta > 4.45 && ta < 4.75) { p.mat = 'chat'; p.rot += 12; p.q += 0.12 }
      if (ta > 4.75 && ta < 5.3) p.mat = 'hoang'
      if (ta > 6.7) { p.mat = 'vui'; p.q += 0.07 * rung(ta, 6.7, 10, 3) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mn = x.vai.ngoc.m, sau = lop(x, x.sau), mat_ = lop(x), tu = lop(x), T = [tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.ngoc
        // Phòng, bệ gỗ, tủ kính, đệm nhung đỏ.
        let s = nen('#e9ddf0') + hop(-20, 940, 1044, 1044, 0, '#b98a58') + net('M-20 940H1044', '#8a5a34', 10)
        s += hop(610, 690, 930, 940, 10, '#8a5a34', 'stroke="#fffdf6" stroke-width="8"') + hop(650, 750, 890, 900, 8, '#a8703c') + hop(596, 678, 944, 708, 8, '#6d431f')
        s += hop(618, 344, 922, 680, 6, '#d4eef2') + hop(596, 312, 944, 350, 12, '#c99a3c', 'stroke="#fffdf6" stroke-width="8"')
        s += hop(652, 640, 888, 688, 22, '#b8243a', 'stroke="#fffdf6" stroke-width="7"') + [662, 878].map((X) => cham(X, 684, 14, '#f2c14e') + net(`M${X} 694v22`, '#f2c14e', 10)).join('')
        sau(mo(h, s))
        // Mặt ngọc và mắt ngủ.
        const thuc = ta > 4.45 && ta < 5.35
        mat_(mo(h, theo(Mn, q, net('M-105-100H105M-40-100L-60-150M40-100L60-150M-40-100L0 0L40-100', '#d6f6f7', 7) + mat2(0, -112, 36, thuc ? 17 : 13, { gx: -0.5, gy: 0.3, kieu: thuc ? 'tron' : 'nham' }) + net(thuc ? 'M-8-78a8 9 0 1 0 16 0a8 9 0 1 0-16 0' : 'M-10-80Q0-73 10-80', M.muc, 5))))
        // Cánh tủ kính (bản lề bên phải).
        const mo_ = tron1((ta - 0.75) / 0.5) * (1 - tron1((ta - 6.1) / 0.45)), w = 300 * (1 - 0.9 * mo_), L = 920 - w
        tu(mo(h, hop(L, 348, 920, 678, 6, '#bfe6ee', 'fill-opacity=".22" stroke="#c99a3c" stroke-width="14"') + (mo_ < 0.5 ? net(`M${f(L + 40)} 390l${f(w * 0.2)} 0M${f(L + 40)} 420l${f(w * 0.1)} 0`, '#fffdf6', 10) : '') + cham(f(L + 14), 520, 17, '#f2c14e', 'stroke="#fffdf6" stroke-width="6"')))
        // Hai tua đeo bao trắng.
        const G_ = [Mn.raSan(q, [20, -12]), Mn.raSan(q, [-56, -66])]
        const nam = tron1((ta - 0.45) / 0.35), roiNum = tron1((ta - 1.05) / 0.4), dong = tron1((ta - 5.95) / 0.25), thoi = tron1((ta - 6.55) / 0.35)
        const num = [628, 524]
        let cP, bP
        const toiNgoc = tron2(num, G_[0], roiNum), bNgoc = [(369 + toiNgoc[0]) / 2 + 30, Math.max(toiNgoc[1], 846) + 90]
        cP = ta < 5.95 ? toiNgoc : tron2(G_[0], num, dong); bP = ta < 1.05 ? [500, 760] : ta < 5.95 ? tron2([500, 760], bNgoc, roiNum) : tron2(bNgoc, [500, 760], dong)
        chuyen(T[0], Mm, p, 1, nam * (1 - thoi), bP, cP)
        const lau = tron1((ta - 2.4) / 0.24) * (1 - tron1((ta - 5.1) / 0.22)), xoa = ta > 2.7 && ta < 4.15
        const cham_ = xoa ? [G_[1][0] + 34 * S(ta * 9), G_[1][1] - 6 + 20 * C(ta * 9)] : ta >= 4.45 ? Mn.raSan(q, [-52, -10]) : G_[1]
        chuyen(T[1], Mm, p, -1, lau, [380, 930], cham_)
        let o = ''
        for (const [b, u, B, C_] of [[1, nam * (1 - thoi), bP, cP], [-1, lau, [380, 930], cham_]]) {
          const B0 = Mm.raSan(p, [50 * b, -30]), C0 = Mm.raSan(p, [42 * b, -6])
          o += theo(Mm, p, `<path d="${khucTua(vaiT(b), Mm.vaoRieng(p, tron2(B0, B, u)), Mm.vaoRieng(p, tron2(C0, C_, u)), rongTay(DAY[0] + 0.9, DAY[1] + 0.9, 0.8), 0.68, 1)}" fill="#fffdf6" stroke="#8d97a0" stroke-width="1.100"/>`)
        }
        if (xoa) o += mien(goc([[cham_[0] - 34, cham_[1] - 26, 14], [cham_[0] + 30, cham_[1] - 30, 14], [cham_[0] + 36, cham_[1] + 24, 14], [cham_[0] - 30, cham_[1] + 28, 14]]), '#ffd86b', 'stroke="#fffdf6" stroke-width="7"')
        // Mồ hôi, ngọc sáng, hơi hắt xì, thở phào.
        if (ta > 2.0 && ta < 4.15) for (const b of [-1, 1]) { const u = (ta * 1.5 + (b + 1) / 4) % 1; o += giot(290 + b * (120 + 24 * u), 640 + 70 * u * u, 1.3 * (1 - u * 0.5), '#3f9fd4') }
        const sang = tron1((ta - 2.6) / 0.8) * (1 - tron1((ta - 4.2) / 0.25))
        if (sang > 0.02) { const [gx, gy] = Mn.raSan(q, [0, -75]); o += chumSao([[gx - 130, gy - 80, 30], [gx + 140, gy - 60, 38], [gx + 40, gy - 140, 24], [gx + 160, gy + 60, 22]], ta, sang) }
        if (ta > 4.45 && ta < 4.85) { const u = (ta - 4.45) / 0.4, [mx, my] = Mm.raSan(p, [10, -40]); o += net([-0.35, 0, 0.35].map((a) => `M${f(mx + 40 + 90 * u)} ${f(my + a * (60 + 80 * u))}l${f(46)} ${f(a * 40)}`).join(''), '#8f7fb0', 12) }
        if (ta > 7.1 && ta < 8) { const u = (ta - 7.1) / 0.9, [mx, my] = Mm.raSan(p, [12, -40]); o += `<g opacity="${r2(1 - u)}">${[0, 1, 2].map((i) => cham(f(mx + 66 + i * 30 + 50 * u), f(my + 6 - i * 10 * u), 14 + i * 5, '#fffdf6')).join('')}</g>` }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 伟: tượng đá cao tới mây, mắt đưa mãi mới hết ================= */
  const T_DA = '#b3aea3', T_TOI = '#928d83', T_VIEN = '#6d6960'
  const tuongDa = (ta) => {
    const nhin = tron1((ta - 5.8) / 0.5), v = `stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"`
    let s = mien(goc([[430, 880, 6], [850, 880, 6], [880, 962, 6], [400, 962, 6]]), T_TOI, v) + hop(450, 846, 830, 886, 8, T_DA, v)
    // Tua chân đá.
    for (const [x0, x1] of [[545, 490], [590, 560], [640, 640], [690, 720], [735, 790]]) s += net(`M${x0} 740Q${(x0 + x1) / 2} 800 ${x1} 848`, '#fffdf6', 54) + net(`M${x0} 740Q${(x0 + x1) / 2} 800 ${x1} 848`, T_DA, 40)
    // Tua giơ đuốc và đuốc.
    s += net('M742 660Q880 640 862 380', '#fffdf6', 76) + net('M742 660Q880 640 862 380', T_DA, 60)
    s += hop(838, 246, 886, 420, 10, T_TOI, v) + hop(812, 224, 912, 262, 10, T_DA, v) + net('M846 372Q864 356 884 372', T_DA, 30)
    const l = S(ta * 11) * 8
    s += mien(`M862 ${92 + l}C900 140 ${930 - l} 172 904 210Q884 232 862 228Q826 232 816 200C808 164 848 144 862 ${92 + l}Z`, '#ff8a14', v) + mien(`M862 ${154 + l}C884 178 890 196 878 212Q862 224 848 212C836 196 846 180 862 ${154 + l}Z`, '#ffd23c')
    // Thân.
    s += mien('M640 228C700 268 766 330 786 400Q760 420 736 414C760 500 772 640 756 748Q640 786 524 748C508 640 520 500 544 414Q520 420 494 400C514 330 580 268 640 228Z', T_DA, v)
    s += net('M560 690Q640 712 720 690M552 724Q640 750 728 724', T_TOI, 12) + net('M575 330l22 30M700 450l-10 28l18 22', T_VIEN, 7)
    for (const b of [-1, 1]) { const X = 640 + b * 52; s += cham(X, 500, 31, '#e4e1d8', `stroke="${T_VIEN}" stroke-width="7"`) + cham(f(X - 11 * nhin), f(500 + 13 * nhin), 15, T_VIEN) + (nhin > 0.05 ? net(`M${X - 32} ${f(474 + 4 * nhin)}Q${X} ${f(462 + 4 * nhin)} ${X + 32} ${f(474 + 4 * nhin)}`, T_VIEN, 9) : '') }
    s += nhin > 0.4 ? mien(`M604 562Q640 ${f(562 + 40 * nhin)} 676 562Q640 574 604 562Z`, T_VIEN) : net('M620 570H660', T_VIEN, 10)
    return s
  }
  const may = (X, Y, k) => `<g transform="translate(${f(X)} ${f(Y)}) scale(${r2(k)})">${mien('M-110 30Q-150 24-136-8Q-124-34-88-26Q-74-70-24-60Q14-92 56-52Q98-66 106-26Q150-22 140 10Q134 34 100 30Z', '#fffdf6')}</g>`
  CANH.伟 = {
    lon: 1, dat: 950, D: 8,
    vai: { muc: { ai: 'muctinh', x: 322, y: 950, lon: 1.6, them: ['mieng 0 o 3.4 ngang 3.9 ha 4.8 hato 5.8 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, [Z, FX, FY] = may48(ta)
      const sx = 512 + (322 - FX) * Z, sy = 512 + (950 - FY) * Z
      toiCho(p, m, sx, sy); p.hien = Z; p.dat = 0
      anTay(p, 'T'); anTay(p, 'P')
      const nga = tron1((ta - 4.8) / 0.45)
      p.gx = 1; p.gy = -0.5 - 0.5 * nga; p.rot = -13 * nga
      if (ta > 6.3) p.mat = 'sao'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), T = [tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, [Z, FX, FY] = may48(ta)
        const cam = `translate(${f(512 - FX * Z)} ${f(512 - FY * Z)}) scale(${r2(Z)})`
        let s = nen('#bfe3f7') + `<g transform="${cam}">` + hop(-900, 950, 2000, 1900, 0, '#c69a62') + net('M-900 950H2000', '#8a5a34', 9) + may(470, 330, 1) + may(900, 560, 0.7) + may(150, 180, 0.8) + bong(322, 952, 62) + tuongDa(ta) + may(520, 262, 0.62) + may(805, 300, 0.55) + may(150, 640, 0.6)
        // Chim bay ngang ngực tượng.
        if (ta > 5.7) for (let i = 0; i < 3; i++) { const X = 360 + (ta - 5.7 - i * 0.18) * 300, Y = 650 + i * 34 - (i % 2) * 50, c = 16 * S(ta * 14 + i * 2); s += net(`M${f(X - 30)} ${f(Y - c)}Q${f(X - 12)} ${f(Y - 14)} ${f(X)} ${f(Y)}Q${f(X + 12)} ${f(Y - 14)} ${f(X + 30)} ${f(Y - c)}`, '#2f4a6b', 9) }
        sau(mo(h, s + '</g>'))
        for (const [i, b] of [[0, -1], [1, 1]]) thaTua(T[i], Mm, p, b)
        // Mũ của mực tuột ra sau.
        const roi = kep((ta - 5.0) / 0.55), [dx, dy] = Mm.raSan(p, [-4, -106])
        const X = tron(dx, Mm.raSan(p, [-62, 0])[0] - 10, roi), Y = tron(dy, 950 - 18, roi * roi) - 40 * S(PI * roi) * (1 - roi)
        const k = Mm.s * Z / 1.6 * 1.05
        ve(mo(h, `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(-13 * tron1((ta - 4.8) / 0.45) * (1 - roi) - 160 * roi)}) scale(${r2(k)})">${mien('M-34 4Q-32-34 0-34Q32-34 34 4Z', '#e2402f', 'stroke="#fffdf6" stroke-width="6"')}${hop(-6, -2, 54, 12, 7, '#b8243a', 'stroke="#fffdf6" stroke-width="5"')}${cham(0, -35, 8, '#b8243a')}</g>`))
      }
    },
  }
  /** Máy quay của 伟: [phóng, tâm x, tâm y]. */
  const may48 = (t) => {
    const len_ = muot((t - 0.5) / 2.9), lui = muot((t - 3.45) / 0.6)
    return [tron(2.1, 1, lui), tron(tron(490, 722, muot((t - 1.7) / 1.5)), 512, lui), tron(tron(770, 270, len_), 512, lui)]
  }

  /* ================= 硕: bốn mực nhổ củ cải to hơn cả ngôi nhà ================= */
  const CU_X = 700, DAT = 902
  const CU_D = 'M-158 -470C-176 -606 176 -606 158 -470C146 -260 62 -86 0 0C-62 -86 -146 -260 -158 -470Z'
  NHAN_VAT.cucai48 = vat('Củ cải', 344, 572, CU_D, { x: 40, y: -470, to: 0 }, () => [], { mau: { mau: '#fbfaf2' } })
  const NHIP = [0.6, 1.6, 2.6], AO = ['#e2402f', '#f2b632', '#3d9a55', '#3577c4'], HANG = [98, 224, 350, 476]
  /** Độ sâu của đáy củ theo giây. */
  const dayCu = (t) => {
    let Y = 1345
    for (const n of NHIP) Y -= 42 * tron1((t - n - 0.15) / 0.3)
    if (t > 3.6) { const u = kep((t - 3.6) / 0.45); Y = tron(1219, 888, muot(u)) - 120 * S(PI * u) }
    return Y
  }
  CANH.硕 = {
    lon: 1, dat: DAT, D: 8,
    vai: Object.assign({ cu: { ai: 'cucai48', x: CU_X, y: DAT, lon: 1 } }, Object.fromEntries(HANG.map((X, i) => ['m' + i, { ai: 'muctinh', x: X, lon: 1.65, them: ['mieng 0 ngang 0.6 o 1.1 bi 1.6 o 2.1 bi 2.6 o 3.1 bi 3.6 ha 4.4 0 5.6 cuoito'] }]))),
    dien: [],
    sua(the, ta, vai) {
      const q = the.cu
      toiCho(q, vai.cu.m, CU_X + (ta < 3.6 ? 6 * S(ta * 50) * NHIP.reduce((a, n) => a + xung(ta, n + 0.05, n + 0.5), 0) : 0), dayCu(ta)); q.dat = 0
      q.q += 0.1 * rung(ta, 4.05, 14, 5)
      HANG.forEach((X, i) => {
        const p = the['m' + i]
        anTay(p, 'T'); anTay(p, 'P')
        const keo = NHIP.reduce((a, n) => a + tron1((ta - n) / 0.25) * (1 - tron1((ta - n - 0.6) / 0.3)), 0) + tron1((ta - 3.3) / 0.25) * (1 - tron1((ta - 3.6) / 0.1))
        const nga = tron1((ta - 3.65 - (3 - i) * 0.07) / 0.3) * (1 - tron1((ta - 4.9 - i * 0.08) / 0.35))
        p.rot = -8 - 10 * keo + 8 * tron1((ta - 3.6) / 0.2) - 13 * nga
        p.q += -0.03 * keo + 0.2 * nga
        p.gx = 1; p.gy = ta < 3.6 ? 0.1 : -0.7
        if (ta < 3.6 && keo > 0.5) p.mat = 'chat'
        if (nga > 0.5) p.mat = 'xoay'
        if (ta > 5.7) p.mat = i % 2 ? 'sao' : 'vui'
      })
    },
    dung(x) {
      const Mc = x.vai.cu.m, M_ = HANG.map((_, i) => x.vai['m' + i].m), sau = lop(x, x.sau), cu = lop(x), dat = lop(x), ao = lop(x), T = HANG.map(() => [tay2(x), tay2(x)]), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), q = the.cu
        // Trời, ngôi nhà bên cạnh, hố đất.
        let s = nen('#cdeafc') + may(150, 190, 0.9) + may(440, 320, 0.6)
        s += hop(880, 742, 1010, DAT, 4, '#f6d9a8', 'stroke="#fffdf6" stroke-width="7"') + mien('M862 750L945 668L1028 750Z', '#c0453a', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + hop(922, 828, 966, DAT, 8, '#8a5a34') + hop(892, 774, 926, 810, 4, '#8fd3f4', 'stroke="#fffdf6" stroke-width="5"')
        if (ta > 3.6) s += `<ellipse cx="${CU_X}" cy="${DAT + 4}" rx="150" ry="22" fill="#5a3a20"/>`
        sau(mo(h, s))
        // Lá và mắt củ cải.
        const lac = 5 * S(ta * 4) + 14 * rung(ta, 4.05, 12, 4)
        const la = [[-34, -1], [8, 0], [40, 1]].map(([g, b]) => `<g transform="translate(${b * 30} -560) rotate(${f(g + lac)})">${mien('M0 14C-58-30-66-112-6-168C58-118 56-34 0 14Z', b ? '#4d9e46' : '#67b556', 'stroke="#fffdf6" stroke-width="7"')}${net('M0 0V-112', '#2f7a34', 9)}</g>`).join('')
        cu(mo(h, theo(Mc, q, la + mat2(0, -498, 56, 26, { gx: ta > 4.4 ? -0.4 : -1, gy: ta > 3.6 ? 0.6 : 0, kieu: ta > 3.6 && ta < 4.3 ? 'vui' : chop(ta) }) + (ta > 3.55 ? net('M-30-436Q0-404 30-436', M.muc, 9) : ta > 0.6 ? net('M-24-430H24', M.muc, 9) : net('M-20-436Q0-424 20-436', M.muc, 8)) + net('M-128-380q34 8 52 0M70-300q30 6 52-6M-70-200q24 8 46 2', '#d9d5c4', 8))))
        // Lớp đất phía trước che phần củ còn chôn.
        let d = hop(-20, DAT, 1044, 1044, 0, '#a8743f') + net(`M-20 ${DAT}H1044`, '#6d431f', 10)
        const nut = NHIP.filter((n) => ta > n + 0.2).length
        if (ta < 3.6) { const R = [['M-175 2l-42 30l16 24', 'M172 2l46 24l-10 28'], ['M-150 6l-18 56l24 30', 'M140 8l20 50l-22 36'], ['M-206 2l-58 12l-20 30', 'M202 2l60 10l24 34']]; for (let i = 0; i < nut; i++) d += `<g transform="translate(${CU_X} ${DAT})">${net(R[i].join(''), '#4a2c14', 11)}</g>` }
        dat(mo(h, d))
        // Áo bốn màu và dây kéo.
        let a = ''
        M_.forEach((m, i) => { a += theo(m, the['m' + i], mien('M-25-33Q0-28 25-33L29-12Q0-5-29-12Z', AO[i], 'stroke="#fffdf6" stroke-width="2.400" stroke-linejoin="round"')) })
        const buong_ = tron1((ta - 3.75) / 0.5), neo = Mc.raSan(q, [-20, -566])
        const nam = M_.map((m, i) => m.raSan(the['m' + i], [0, -18]))
        const diem = [neo, ...nam.slice().reverse(), [nam[0][0] - 70, nam[0][1] + 18]]
        const roiDay = diem.map(([X, Y], i) => [X, tron(Y, DAT + 26 + (i % 2) * 10, buong_)])
        if (buong_ < 1 || ta < 5.4) a += net('M' + roiDay.map(([X, Y]) => `${f(X)} ${f(Y)}`).join('L'), '#fffdf6', 24) + net('M' + roiDay.map(([X, Y]) => `${f(X)} ${f(Y)}`).join('L'), '#b9853f', 14)
        ao(mo(h, a))
        const do_ = tron1((ta - 5.6) / 0.4)
        M_.forEach((m, i) => {
          const p = the['m' + i]
          for (const [j, b] of [[0, -1], [1, 1]]) {
            const tha = buong_ * (i === 3 && b === 1 ? 1 - do_ : 1)
            const cam_ = m.raSan(p, [34 * b, -18]), khuyu = m.raSan(p, [46 * b, -34])
            if (i === 3 && b === 1 && do_ > 0.01) den(T[i][j], m, p, b, tron2(m.raSan(p, [50 * b, -30]), [556, 900], do_), tron2(m.raSan(p, [42 * b, -6]), [556, 806], do_))
            else den(T[i][j], m, p, b, tron2(khuyu, m.raSan(p, [50 * b, -30]), tha), tron2(cam_, m.raSan(p, [42 * b, -6]), tha))
          }
        })
        let o = ''
        // Đất văng lúc bật, thước đo ngắn hơn củ.
        if (ta > 3.6 && ta < 4.3) { const u = (ta - 3.6) / 0.7; for (let i = 0; i < 14; i++) { const b = i % 2 ? 1 : -1, v = (i % 7) / 7; o += cham(f(CU_X + b * (90 + 190 * u * (0.4 + v))), f(DAT - 250 * S(PI * u) * (0.3 + v * 0.7)), 12 + (i % 3) * 7, i % 3 ? '#8a5a2e' : '#6d431f', 'stroke="#fffdf6" stroke-width="4"') } }
        for (const n of NHIP) { const u = (ta - n) / 0.45; if (u > 0 && u < 1) o += net([-1, 0, 1].map((b) => `M${f(CU_X - 190 - 30 * u)} ${f(830 + b * 46)}l-34 ${b * 12}`).join(''), '#c9820f', 11) }
        if (do_ > 0.01) {
          const Y = tron(DAT + 40, DAT - 14, do_), X = 560
          o += `<g opacity="${r2(do_)}">${hop(X - 24, Y - 216, X + 24, Y, 6, '#ffd23c', 'stroke="#fffdf6" stroke-width="7"')}${net([...Array(8)].map((_, i) => `M${X - 24} ${f(Y - 24 - i * 25)}h${i % 2 ? 26 : 16}`).join(''), '#7a5a12', 6)}</g>`
          if (ta > 6.1) { const u = tron1((ta - 6.1) / 0.7), y1 = DAT - 232; o += net(`M${X} ${y1}V${f(tron(y1, 316, u))}`, '#e0201f', 10, 'stroke-dasharray="1"') + [...Array(Math.floor(u * 6))].map((_, i) => '').join('') + (u > 0.95 ? net(`M${X - 34} 316H${X + 34}M${X - 34} ${y1}H${X + 34}`, '#e0201f', 10) : '') }
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 朗: kéo rèm, mở cửa, nắng tràn vào phòng ================= */
  const CUA = [575, 350]
  /** Bán kính mảng nắng theo giây. */
  const nangR = (t) => moc(t, [[1.6, 0], [1.75, 150], [3.0, 940], [3.2, 940]])
  CANH.朗 = {
    lon: 1, dat: 940, D: 7.6,
    vai: { muc: { ai: 'muctinh', x: 196, lon: 3.4, them: ['mieng 0 meo 1.4 ngang 2.2 o 3.2 cuoito 5.0 cuoi 6.0 cuoito', 'maHong 3.3 7.6'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc
      anTay(p, 'T'); anTay(p, 'P')
      const u = 1 - tron1((ta - 3.0) / 0.4)
      p.q += 0.08 * u * (ta < 0.8 || ta > 2.0 ? 1 : 0.3); p.rot = -4 * u * (1 - tron1((ta - 0.6) / 0.3))
      p.gx = ta < 3.0 ? 1 : 0.2; p.gy = ta < 0.6 ? 0.9 : ta < 3.0 ? -0.3 : -0.5
      if (ta > 3.2) { p.mat = 'vui'; p.q += 0.06 * rung(ta, 3.2, 14, 4) }
      if (ta > 4.4) { p.q += 0.035 * S(ta * 7); p.rot += 3 * S(ta * 3.5) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), T = [tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, R = nangR(ta), am = tron1((ta - 1.6) / 1.4)
        const mau = (a, b, X, Y) => pha(a, b, tron1((R - Math.hypot(X - CUA[0], Y - CUA[1])) / 90 + 0.5) * tron1((ta - 1.6) / 0.15))
        const mo2 = (X, Y) => R > Math.hypot(X - CUA[0], Y - CUA[1]) + 20
        const mat_ = (X, Y, r, d) => mat2(X, Y, d, r, { gy: 0.2, kieu: mo2(X, Y) ? (ta > 4.4 ? 'vui' : chop(ta, X)) : 'nham' })
        let s = nen(pha('#8d8998', '#f7e7c4', am)) + hop(-20, 900, 1044, 1044, 0, pha('#6f6a70', '#c69a62', am)) + net('M-20 900H1044', pha('#55515a', '#8a5a34', am), 10)
        // Một mảng nắng lan từ cửa sổ.
        if (R > 10) s += `<circle cx="${CUA[0]}" cy="${CUA[1]}" r="${f(R)}" fill="#ffe374" opacity="${r2(0.5 - 0.14 * tron1((ta - 3.2) / 0.6))}"/>`
        // Cửa sổ: trời, lá, hai cánh.
        const lay = ta > 3.6 ? 12 * S(ta * 6) : 0
        s += hop(400, 150, 750, 556, 6, pha('#6f7f96', '#9fdcff', am)) + [[470, 250, 64], [430, 320, 48], [520, 226, 44]].map(([X, Y, r], i) => cham(f(X + lay * (i % 2 ? 1 : -0.6)), f(Y + lay * 0.4), r, mau('#6d7a70', '#4f9e4a', X, Y))).join('') + cham(680, 232, 46, pha('#b9bcc4', '#ffd23c', am))
        const mc = tron1((ta - 1.4) / 0.4), w = 175 * (1 - 0.82 * mc), khung = pha('#c9c4cc', '#fffdf6', am)
        for (const [b, goc_] of [[1, 400], [-1, 750]]) { const x0 = b > 0 ? goc_ : goc_ - w; s += hop(x0, 150, x0 + w, 556, 4, mc < 0.3 ? '#9fb0c4' : '#cfeeff', `fill-opacity="${mc < 0.3 ? 0.55 : 0.4}" stroke="${khung}" stroke-width="14"`) + net(`M${f(x0)} 352H${f(x0 + w)}`, khung, 10) }
        s += hop(384, 134, 766, 158, 6, khung) + hop(376, 550, 774, 580, 8, mau('#7b7480', '#a8703c', 575, 560))
        // Rèm hai bên.
        const keo = tron1((ta - 0.85) / 0.55), rw = 205 * (1 - 0.68 * keo)
        for (const [b, goc_] of [[1, 370], [-1, 780]]) { const x0 = b > 0 ? goc_ : goc_ - rw; s += hop(x0, 122, x0 + rw, 640, 10, mau('#584856', '#c0455a', goc_, 300), 'stroke="#fffdf6" stroke-width="7"') + net([0.28, 0.54, 0.8].map((k) => `M${f(x0 + rw * k)} 150V616`).join(''), mau('#45394a', '#93303f', goc_, 300), 9) }
        s += net('M344 122H806', mau('#55515a', '#8a5a34', 575, 122), 18) + net(`M352 130V${f(600 + 70 * xung(ta, 0.75, 1.3))}`, '#d8b25a', 10) + cham(352, f(620 + 70 * xung(ta, 0.75, 1.3)), 20, '#f2c14e', 'stroke="#fffdf6" stroke-width="6"')
        // Đồ đạc: đồng hồ, ghế, chậu hoa, tranh.
        s += cham(912, 226, 70, mau('#8b8790', '#ff9a5c', 912, 226), 'stroke="#fffdf6" stroke-width="8"') + cham(912, 226, 52, mau('#b5b1b9', '#fffdf6', 912, 226)) + mat_(912, 214, 11, 20) + net('M892 248Q912 260 932 248', M.muc, 5)
        s += hop(70, 190, 250, 340, 10, mau('#8b8790', '#6fb6d9', 160, 265), 'stroke="#fffdf6" stroke-width="10"') + mien('M80 330L140 250L180 296L204 270L240 330Z', mau('#6f6b75', '#4d9e58', 160, 300)) + cham(208, 228, 22, mau('#a9a6ae', '#ffd23c', 208, 228)) + mat_(148, 226, 9, 18)
        s += hop(496, 706, 730, 850, 46, mau('#77737d', '#4f86c6', 613, 778), 'stroke="#fffdf6" stroke-width="8"') + hop(470, 784, 756, 900, 26, mau('#6a6670', '#3a6ba6', 613, 842), 'stroke="#fffdf6" stroke-width="8"') + mat_(613, 750, 17, 38) + net(mo2(613, 750) ? 'M586 778Q613 802 640 778' : 'M594 784H632', M.muc, 7)
        s += mien('M842 800H968L950 900H860Z', mau('#7b7480', '#d9713f', 905, 850), 'stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"') + net('M905 800V690', mau('#6f6b75', '#3f8a3a', 905, 740), 14) + mien('M905 770Q850 760 838 716Q890 712 905 770ZM905 752Q958 744 972 700Q918 694 905 752Z', mau('#6f6b75', '#4d9e46', 905, 740)) + [0, 1, 2, 3, 4, 5].map((i) => cham(f(905 + 46 * C(rad(i * 60))), f(660 + 46 * S(rad(i * 60))), 30, mau('#8b8790', '#f2659c', 905, 660), 'stroke="#fffdf6" stroke-width="5"')).join('') + cham(905, 660, 42, mau('#b5b1b9', '#ffd23c', 905, 660)) + mat_(905, 652, 10, 16) + net(mo2(905, 660) ? 'M890 674Q905 688 920 674' : 'M894 678H916', M.muc, 5)
        // Chim đậu bệ cửa hót.
        if (ta > 3.9) { const u = tron1((ta - 3.9) / 0.45), X = tron(860, 690, u), Y = tron(360, 516, u) - 50 * S(PI * u) + (ta > 4.4 ? 5 * S(ta * 12) : 0); s += cham(f(X), f(Y), 36, '#ffd23c', 'stroke="#fffdf6" stroke-width="7"') + mien(`M${f(X + 26)} ${f(Y - 4)}l34-22l-6 34Z`, '#f2a81a') + mien(`M${f(X - 32)} ${f(Y - 12)}l-30 6l30 12Z`, '#e2672f') + (ta > 4.4 ? mat2(X - 6, Y - 10, 12, 7, { kieu: 'vui' }) : mat2(X - 6, Y - 10, 12, 7)) }
        sau(mo(h, s))
        // Tua: kéo dây rèm, đẩy cửa, rồi dang ra.
        const nam = tron1((ta - 0.45) / 0.3), sang = tron1((ta - 1.3) / 0.25), tha = tron1((ta - 1.9) / 0.35), dang = tron1((ta - 4.2) / 0.45)
        const num = [352, 622 + 70 * xung(ta, 0.75, 1.3)], cua = [tron(398, 430, mc), 600 - 60 * mc]
        const C1 = tron2(num, cua, sang), B1 = tron2([330, 870], [420, 780], sang)
        if (dang > 0.01) { const nhip = 3 * S(ta * 7); den(T[1], Mm, p, 1, tron2(Mm.raSan(p, [50, -30]), Mm.raSan(p, [58, -28]), dang), tron2(Mm.raSan(p, [42, -6]), Mm.raSan(p, [52, -66 + nhip]), dang)); den(T[0], Mm, p, -1, tron2(Mm.raSan(p, [-50, -30]), Mm.raSan(p, [-58, -28]), dang), tron2(Mm.raSan(p, [-42, -6]), Mm.raSan(p, [-52, -66 - nhip]), dang)) }
        else { chuyen(T[1], Mm, p, 1, nam * (1 - tha), B1, C1); thaTua(T[0], Mm, p, -1) }
        let o = ''
        if (ta > 4.3) for (let i = 0; i < 3; i++) { const u = (ta * 0.8 + i / 3) % 1, X = 726 + 120 * u, Y = 480 - 130 * u + 16 * S(u * 8); o += `<g opacity="${r2(kep((1 - u) / 0.3) * kep(u / 0.15))}">${cham(f(X), f(Y), 13, '#c0455a')}${net(`M${f(X + 11)} ${f(Y)}v-38q14 2 20 14`, '#c0455a', 7)}</g>` }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 荣: bước trên thảm đỏ, ngực đeo huy chương ================= */
  const BAN_VO = [['b0', 'bantrai', 262, 726, 2.4], ['b1', 'mucnho', 770, 726, 1.55], ['b2', 'bangai', 112, 950, 3.1], ['b3', 'cogiao', 920, 950, 2.0]]
  /** Chỗ mực đứng trên thảm theo giây: [chân Y, phóng]. */
  const di48 = (t) => moc(t, [[0.5, 0], [1.2, 0.2], [1.9, 0.4], [2.6, 0.6], [3.8, 0.6], [4.5, 0.8], [5.2, 1]])
  CANH.荣 = {
    lon: 1, dat: 975, D: 7.8,
    vai: Object.assign(Object.fromEntries(BAN_VO.map(([k, ai, X, Y, lon]) => [k, { ai, x: X, y: Y, lon, them: ['mieng 0 cuoi 1.0 cuoito 5.2 ha 6.4 cuoito'] }])), { muc: { ai: 'muctinh', x: 512, lon: 3.6, them: ['mieng 0 cuoi 3.0 cuoito 3.8 cuoi 5.3 cuoito', 'maHong 3.0 7.8'] } }),
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, u = di48(ta), di = (ta > 0.5 && ta < 2.6) || (ta > 3.8 && ta < 5.2)
      anTay(p, 'T'); anTay(p, 'P')
      toiCho(p, vai.muc.m, 512, tron(700, 975, u)); p.hien = tron(0.6, 1, u); p.dat = 0
      if (di) { p.dy -= 5 * Math.abs(S(ta * 9)); p.rot = 4 * S(ta * 9); chanChay(p, ta * 1.45, 0.7) }
      p.gy = -0.55; p.gx = ta > 3.0 && ta < 3.8 ? 1 : 0
      if (ta > 2.7 && ta < 3.8) p.mat = 'vui'
      if (ta > 5.2) { p.q -= 0.06 * tron1((ta - 5.2) / 0.3); p.mat = ta > 6.4 ? 'vui' : null }
      BAN_VO.forEach(([k], i) => { const q = the[k]; anTay(q, 'T'); anTay(q, 'P'); q.dat = 0; q.q += 0.035 * S(ta * 9 + i * 1.7); q.gx = i % 2 ? -0.8 : 0.8; if (ta > 5.2) q.mat = 'sao' })
    },
    dung(x) {
      const Mm = x.vai.muc.m, B = BAN_VO.map(([k]) => x.vai[k].m), sau = lop(x, x.sau), hc = lop(x), Tb = BAN_VO.map(() => [tay2(x), tay2(x)]), T = [tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#f4e2c4') + hop(-20, 560, 1044, 1044, 0, '#c69a62') + net('M-20 560H1044', '#8a5a34', 10)
        s += mien('M414 562V300Q512 190 610 300V562Z', '#8a5a34', 'stroke="#fffdf6" stroke-width="9"') + mien('M444 562V316Q512 236 580 316V562Z', '#5d3a22')
        s += mien('M440 562H584L836 1050H188Z', '#c8283a') + net('M440 562L188 1050M584 562L836 1050', '#f2c14e', 14)
        for (const X of [250, 774]) s += net(`M${X} 430V300`, '#8a5a34', 14) + mien(`M${X - 66} 180H${X + 66}V330L${X} 296L${X - 66} 330Z`, '#3577c4', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + ngoiSao(X, 240, 36, '#ffd23c')
        // Hoa giấy rơi phía sau mọi người.
        if (ta > 0.4) for (let i = 0; i < 40; i++) { const u = ((ta - 0.4) * (0.2 + (i % 5) * 0.025) + i * 0.137) % 1, X = (i * 263) % 1010 + 8 + 22 * S(ta * 3 + i), Y = -40 + 1060 * u; if (ta - 0.4 > u / (0.2 + (i % 5) * 0.025)) s += `<rect x="-9" y="-14" width="18" height="28" rx="3" fill="${['#e2402f', '#f2b632', '#3d9a55', '#3577c4', '#e2486a'][i % 5]}" transform="translate(${f(X)} ${f(Y)}) rotate(${f(ta * 160 + i * 47)})"/>` }
        s += bong(512, tron(700, 975, di48(ta)), 110 * p.hien, '#3a1a10', 0.3)
        sau(mo(h, s))
        // Huy chương trên ngực.
        const chiu = xung(ta % 0.7, 0, 0.3)
        hc(mo(h, theo(Mm, p, net('M-18-37L-3-22M18-37L3-22', '#3577c4', 6.5) + cham(0, -18, 12.500, '#ffc61f', 'stroke="#fffdf6" stroke-width="2.600"') + ngoiSao(0, -18, 8.500, '#fff3b0'))))
        BAN_VO.forEach(([k], i) => {
          const q = the[k], m = B[i], mo_ = ta > 0.4 && ta < 6.6 ? Math.abs(S(ta * 8.5 + i)) : 0.7
          for (const [j, b] of [[0, -1], [1, 1]]) Tb[i][j](m, q, vaiT(b), [40 * b, -10], [b * (3 + 15 * mo_), -30], 1)
        })
        // Tua mực: buông theo bước, giơ lên vẫy lúc dừng, rồi chống hai bên ưỡn ngực.
        const vay = tron1((ta - 2.75) / 0.25) * (1 - tron1((ta - 3.7) / 0.25))
        if (vay > 0.01) den(T[1], Mm, p, 1, tron2(Mm.raSan(p, [50, -30]), Mm.raSan(p, [56, -34]), vay), tron2(Mm.raSan(p, [42, -6]), Mm.raSan(p, [54 + 9 * S(ta * 16), -76]), vay))
        else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let o = ''
        const [mx, my] = Mm.raSan(p, [13, -26])
        if (ta > 0.5) o += ngoiSao(mx, my, 34 * p.hien * chiu * kep(5.2 - ta > 0 ? 1 : 0.8), '#fff3a0')
        if (ta > 5.3) for (const [i, [X, Y]] of [[96, 420], [922, 396], [268, 500], [770, 486]].entries()) { const u = ((ta - 5.3 - i * 0.23) % 0.95) / 0.3; if (u >= 0 && u < 1) o += tiaLoe(X, Y, 14 + 10 * u, '#f2b632', 14) + ngoiSao(X, Y, 62 * S(PI * u), '#fffdf6') }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 雄: sư tử đực xoè bờm gầm vang ================= */
  const ST_X = 624, ST_Y = 884
  const ST_D = 'M-112 0Q-150 -10 -138 -74Q-150 -190 -96 -262Q0 -320 96 -262Q150 -190 138 -74Q150 -10 112 0Z'
  NHAN_VAT.sutu48 = vat('Sư tử', 286, 300, ST_D, { x: 40, y: -350, to: 0 }, () => [], { mau: { mau: '#eaa84a' } })
  /** Hình bờm: n múi, bán kính R, múi bay theo gió `bay`. */
  const bom = (R, n, t, bay, lech) => {
    let d = ''
    for (let i = 0; i <= n * 2; i++) {
      const a = (i / (n * 2)) * PI * 2 - PI / 2 + lech, dinh = i % 2 === 0
      const k = dinh ? 1 + bay * (0.2 * Math.max(0, -S(a)) + 0.09 * S(t * 31 + i * 1.7)) : 0.8
      const a2 = a + (dinh ? bay * 0.11 * S(t * 27 + i) : 0)
      d += (i ? 'L' : 'M') + f(C(a2) * R * k) + ' ' + f(S(a2) * R * k)
    }
    return d + 'Z'
  }
  CANH.雄 = {
    lon: 1, dat: 940, D: 8,
    vai: { st: { ai: 'sutu48', x: ST_X, y: ST_Y, lon: 1 }, muc: { ai: 'muctinh', x: 196, lon: 3.2, them: ['mieng 0 o 1.8 ngang 2.6 ha 4.0 0 4.6 cuoi 5.8 hato 6.3 ngang 6.6 hato 7.2 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const q = the.st, p = the.muc
      const len_ = 1 - tron1((ta - 0.5) / 0.9)
      toiCho(q, vai.st.m, ST_X + 40 * len_, ST_Y + 90 * len_ - 30 * Math.abs(S(ta * 7)) * (ta > 0.5 && ta < 1.4 ? 1 : 0)); q.dat = 0
      q.q += 0.06 * rung(ta, 1.4, 14, 6) - 0.05 * xung(ta, 2.6, 4.0) + 0.05 * tron1((ta - 4.4) / 0.3)
      anTay(p, 'T'); anTay(p, 'P')
      p.gx = 1; p.gy = -0.4
      if (ta > 2.6 && ta < 4.2) { p.mat = 'hoang'; p.rot = -11 * tron1((ta - 2.6) / 0.2) * (1 - tron1((ta - 4.0) / 0.3)); p.dx += 1.6 * S(ta * 40) * xung(ta, 2.6, 3.9) }
      if (ta > 5.8) { p.mat = (ta > 5.8 && ta < 6.3) || (ta > 6.6 && ta < 7.2) ? 'chat' : 'vui'; p.q += 0.07 * (xung(ta, 5.8, 6.3) + xung(ta, 6.6, 7.2)) }
    },
    dung(x) {
      const Ms = x.vai.st.m, Mm = x.vai.muc.m, sau = lop(x, x.sau), dau = lop(x), T = [tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), q = the.st, p = the.muc
        const gam = tron1((ta - 2.6) / 0.15) * (1 - tron1((ta - 4.0) / 0.3)), xoe = tron1((ta - 1.85) / 0.35), oai = tron1((ta - 4.4) / 0.4)
        let s = nen(pha('#f9e6b8', '#ffdf9a', oai))
        // Nắng sau lưng lúc ngồi oai vệ.
        if (oai > 0.01) s += cham(ST_X, 510, f(330 * oai), '#ffc93c') + [...Array(12)].map((_, i) => { const a = rad(i * 30 + 15); return net(`M${f(ST_X + C(a) * 360 * oai)} ${f(510 + S(a) * 360 * oai)}l${f(C(a) * 54 * oai)} ${f(S(a) * 54 * oai)}`, '#ffc93c', 22) }).join('')
        s += hop(-20, 930, 1044, 1044, 0, '#c9a45c') + net('M-20 930H1044', '#9a7636', 10)
        s += mien('M356 948Q372 868 450 872Q540 846 660 864Q786 848 846 884Q900 910 892 948Z', '#98928a', 'stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"') + net('M500 880l-22 40M760 878l26 34', '#7a746c', 9)
        // Cỏ rạp theo tiếng gầm.
        for (const X of [58, 300, 352, 940, 996]) { const g = (X < ST_X ? -1 : 1) * gam * (52 + 8 * S(ta * 25 + X)); s += `<g transform="translate(${X} 940)">${[-24, 0, 24].map((d, i) => net(`M${d / 3} 0Q${f(d / 2 + g * 0.4)} -40 ${f(d + g)} ${f(-76 - (i === 1 ? 22 : 0) + Math.abs(g) * 0.6)}`, '#7f8f3a', 13)).join('')}</g>` }
        // Sóng âm sau lưng.
        if (ta > 2.6 && ta < 4.2) for (let i = 0; i < 3; i++) { const u = ((ta - 2.6) / 0.6 + i / 3) % 1, r = 250 + 160 * u; s += `<path d="${[-1, 1].map((b) => `M${f(ST_X + b * r * C(0.6))} ${f(560 - r * S(0.6))}Q${f(ST_X + b * r * 1.18)} 560 ${f(ST_X + b * r * C(0.6))} ${f(560 + r * S(0.6))}`).join('')}" fill="none" stroke="#c75f14" stroke-width="18" stroke-linecap="round" opacity="${r2(kep((1 - u) / 0.45))}"/>` }
        // Bờm giấy của mực (nằm sau thân).
        const deo = nay((ta - 5.35) / 0.4)
        if (deo > 0.02) { const [mx, my] = Mm.raSan(p, [0, -62]); s += `<g transform="translate(${f(mx)} ${f(my)}) rotate(${f(p.rot + 4 * S(ta * 9) * xung(ta, 5.8, 7.2))}) scale(${r2(deo)})"><path d="${bom(182, 13, ta, 0.2 * (xung(ta, 5.8, 6.3) + xung(ta, 6.6, 7.2)), 0)}" fill="#ffd75e" stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"/>${net([...Array(13)].map((_, i) => { const a = (i / 13) * PI * 2 - PI / 2; return `M${f(C(a) * 112)} ${f(S(a) * 112)}L${f(C(a) * 152)} ${f(S(a) * 152)}` }).join(''), '#c99012', 9)}</g>` }
        sau(mo(h, s))
        // Bờm, mặt, miệng sư tử.
        const R = 158 * (1 + 0.46 * xoe - 0.06 * oai), lac = 8 * S(ta * 34) * xung(ta, 1.75, 2.35), ha_ = gam
        const tai = [-1, 1].map((b) => cham(b * 82, -82, 36, '#eaa84a', 'stroke="#fffdf6" stroke-width="7"') + cham(b * 82, -82, 17, '#c26a3a')).join('')
        const mat_ = mat2(0, -30, 42, 20, { gx: ta > 5.8 && ta < 7.4 ? -1 : 0, gy: 0, kieu: ha_ > 0.5 ? 'nham' : oai > 0.9 && ta < 5.8 ? 'vui' : chop(ta) }) + (ha_ > 0.5 ? net('M-66-60L-20-42M66-60L20-42', M.muc, 11) : net('M-62-58Q-42-68-22-58M62-58Q42-68 22-58', '#8a4a14', 9))
        let mieng_ = `<ellipse cx="0" cy="48" rx="62" ry="40" fill="#f7d59a"/>`
        if (ha_ > 0.05) mieng_ += `<ellipse cx="0" cy="${f(52 + 18 * ha_)}" rx="${f(30 + 24 * ha_)}" ry="${f(8 + 50 * ha_)}" fill="#7a1f1a" stroke="${M.muc}" stroke-width="7"/><ellipse cx="0" cy="${f(62 + 46 * ha_)}" rx="${f(28 * ha_)}" ry="${f(15 * ha_)}" fill="#e2617a"/>` + [-1, 1].map((b) => mien(`M${b * 34} ${f(52 - 22 * ha_)}l${-b * 16} 30l${-b * 8}-31Z`, '#fffdf6') + mien(`M${b * 26} ${f(52 + 64 * ha_)}l${-b * 12}-24l${-b * 8} 26Z`, '#fffdf6')).join('')
        else mieng_ += net('M0 34V54M0 54Q-18 70-36 56M0 54Q18 70 36 56', M.muc, 8)
        mieng_ += mien('M-22 10Q0 2 22 10Q14 32 0 38Q-14 32-22 10Z', '#5a2a1a')
        const chan = [-1, 1].map((b) => `<g transform="translate(${b * 56} 0)">${mien(goc([[-36, -92, 20], [36, -92, 20], [42, 4, 26], [-42, 4, 26]]), '#f0b35a', 'stroke="#fffdf6" stroke-width="7"')}${net('M-13 2v-20M13 2v-20', '#b5752a', 6)}</g>`).join('')
        const lech = 0.06 * S(ta * 30) * xung(ta, 1.75, 2.35)
        dau(mo(h, theo(Ms, q, chan + `<g transform="translate(${f(lac)} ${f(-352 - 14 * oai)})"><path d="${bom(R, 16, ta, gam, lech)}" fill="#c75f14" stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"/><path d="${bom(R * 0.8, 14, ta + 1, gam * 0.6, 0.22 + lech)}" fill="#e8861c"/>${tai}${cham(0, 0, 108, '#f2b660')}${mat_}${mieng_}</g>`)))
        for (const [i, b] of [[0, -1], [1, 1]]) thaTua(T[i], Mm, p, b)
        let o = ''
        // Tiếng gầm bé xíu của mực.
        for (const a of [5.85, 6.65]) { const u = (ta - a) / 0.5; if (u > 0 && u < 1) { const [mx, my] = Mm.raSan(p, [34, -44]); o += `<g opacity="${r2(kep((1 - u) / 0.3))}">${net([-0.5, 0, 0.5].map((g) => `M${f(mx + 12 + 34 * u)} ${f(my + g * (30 + 30 * u))}l${f(28)} ${f(g * 24)}`).join(''), '#c75f14', 11)}</g>` } }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 固: ba con sóng, cát tan còn đá đứng ================= */
  const DA_X = 612, CAT_X = 218, BAI = 866
  const DA_D = 'M-138 0L-138 -328L-152 -328L-152 -412L-94 -412L-94 -374L-56 -374L-56 -412L56 -412L56 -374L94 -374L94 -412L152 -412L152 -328L138 -328L138 0Z'
  NHAN_VAT.ladai48 = vat('Lâu đài đá', 304, 412, DA_D, { x: 40, y: -270, to: 0 }, () => [], { mau: { mau: '#98a2ad' } })
  const SONG = [[1.0, 120, 420], [2.6, 172, 590], [4.2, 232, 760]]
  /** Lâu đài cát: e = độ mòn 0..1. */
  const catD = (e) => {
    const k = 1 - 0.89 * e, r = 1 + 0.22 * e
    const P = [[-150, 0], [-138, -120], [-148, -330], [-148, -404], [-100, -404], [-100, -368], [-62, -368], [-62, -404], [-52, -330], [-52, -270], [0, -386], [52, -270], [52, -330], [62, -404], [62, -368], [100, -368], [100, -404], [148, -404], [148, -330], [138, -120], [150, 0]]
    return goc(P.map(([X, Y], i) => [X * r, Y * k * (1 + 0.28 * e * (i % 2 ? -1 : 0.4) * (i > 1 && i < 19 ? 1 : 0)), 6 + 34 * e]))
  }
  CANH.固 = {
    lon: 1, dat: BAI, D: 8,
    vai: { da: { ai: 'ladai48', x: DA_X, y: BAI, lon: 1 }, muc: { ai: 'muctinh', x: 876, y: 946, lon: 3.15, them: ['mieng 0 cuoi 1.2 o 2.2 cuoi 2.8 o 3.8 cuoi 4.4 ha 5.6 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.da
      q.dat = 0
      for (const [t] of SONG) q.q += 0.015 * rung(ta, t + 0.55, 22, 6)
      q.rot = 3.5 * S(ta * 34) * xung(ta, 5.6, 6.0)
      anTay(p, 'T'); anTay(p, 'P')
      const len_ = tron1((ta - 6.0) / 0.55)
      toiCho(p, vai.muc.m, tron(876, DA_X - 16, len_), tron(946, BAI - 408, len_) - 190 * S(PI * len_))
      p.dat = len_ > 0 ? 0 : 1
      p.gx = ta < 5.8 ? -1 : 0; p.gy = ta < 5.8 ? 0.2 : -0.3
      if (ta > 6.0 && ta < 6.55) p.q -= 0.12 * S(PI * len_)
      p.q += 0.14 * rung(ta, 6.55, 14, 5)
      if (ta > 6.9) p.mat = 'vui'
    },
    dung(x) {
      const Md = x.vai.da.m, Mm = x.vai.muc.m, sau = lop(x, x.sau), da = lop(x), cat = lop(x), nuoc = lop(x), T = [tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.da
        const e = moc(ta, [[1.4, 0], [1.9, 0.24], [3.0, 0.24], [3.5, 0.58], [4.55, 0.58], [5.1, 1]])
        let s = nen('#cdeeff') + cham(890, 150, 62, '#ffd23c') + may(230, 170, 0.8) + may(620, 110, 0.6) + hop(-20, 500, 1044, 720, 0, '#4fb0d4') + net('M60 548h90M330 590h70M760 556h110M560 640h60', '#fffdf6', 10) + hop(-20, 690, 1044, 1044, 0, '#f0d69c') + net('M-20 690H1044', '#fffdf6', 16) + net('M80 990h40M330 1006h56M600 986h36', '#d3b26a', 10)
        sau(mo(h, s))
        // Đá: khối xây, cửa, mắt; ướt thì bóng.
        const uot = tron1((ta - 4.9) / 0.3) * (1 - tron1((ta - 5.9) / 0.4))
        let d = net('M-138 -96H138M-138 -186H138M-60 -96V-186M70 -96V-186M0 -186V-214M-138 -328H138', '#6c7580', 8) + mien('M-42 0V-58Q0 -108 42 -58V0Z', '#4a525c') + mat2(0, -262, 48, 22, { gx: ta < 5.8 ? -0.8 : 0, gy: 0.2, kieu: ta > 5.5 && ta < 6 ? 'nham' : ta > 6.6 ? 'vui' : chop(ta, 1) }) + net(ta > 4.9 ? 'M-24 -226Q0 -206 24 -226' : 'M-22 -218H22', M.muc, 8)
        if (uot > 0.02) d += `<g opacity="${r2(uot)}">${[[-104, -150, 1.1], [-84, -60, 0.8], [98, -130, 1], [112, -40, 0.8], [-20, -130, 0.7]].map(([X, Y, k]) => giot(X, Y + 14 * S(ta * 3 + X), k, '#4fb0d4')).join('')}</g>`
        da(mo(h, theo(Md, q, d)))
        // Lâu đài cát mòn dần rồi tan.
        let c = `<g transform="translate(${CAT_X} ${BAI})">`
        if (ta > 4.95) c += `<g opacity="${r2(tron1((ta - 4.95) / 0.4))}"><path d="${catD(0)}" fill="none" stroke="#a9823c" stroke-width="7" stroke-dasharray="22 18" stroke-linejoin="round"/></g>`
        c += `<path d="${catD(e)}" fill="${pha('#e8bc5c', '#d3a24a', tron1((ta - 1.6) / 3))}" stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"/>`
        if (e < 0.75) {
          const k = 1 - 0.89 * e, ngay = e > 0.1
          c += mien(`M-34 0V${f(-52 * k)}Q0 ${f(-98 * k)} 34 ${f(-52 * k)}V0Z`, '#8a5f22') + net(`M-132 ${f(-120 * k)}H132`, '#b88a36', 7) + mat2(0, -214 * k, 46, 21 * (1 - e * 0.45), { gx: -0.8, gy: ngay ? 0.6 : 0, kieu: chop(ta, 2) }) + net(ngay ? `M-22 ${f(-166 * k)}Q0 ${f(-186 * k)} 22 ${f(-166 * k)}` : `M-22 ${f(-178 * k)}Q0 ${f(-160 * k)} 22 ${f(-178 * k)}`, M.muc, 8)
        }
        cat(mo(h, c + '</g>'))
        // Sóng tràn vào rồi rút.
        let w = ''
        for (const [t, cao, toi_] of SONG) {
          const u = (ta - t) / 1.25
          if (u <= 0 || u >= 1) continue
          const F = tron(-90, toi_, S(PI * u)), H = cao * (0.55 + 0.45 * S(PI * u)), Y = 962
          w += `<g opacity="0.88">${mien(`M-40 ${Y}V${f(Y - H * 0.55)}Q${f(F * 0.45)} ${f(Y - H * 0.62)} ${f(F - 100)} ${f(Y - H)}Q${f(F + 20)} ${f(Y - H * 1.04)} ${f(F + 26)} ${f(Y - H * 0.62)}Q${f(F - 20)} ${f(Y - H * 0.8)} ${f(F - 56)} ${f(Y - H * 0.6)}Q${f(F + 8)} ${f(Y - H * 0.28)} ${f(F + 40)} ${Y}Z`, '#2f93c4')}</g>` + net(`M-40 ${f(Y - H * 0.55)}Q${f(F * 0.45)} ${f(Y - H * 0.62)} ${f(F - 100)} ${f(Y - H)}Q${f(F + 20)} ${f(Y - H * 1.04)} ${f(F + 26)} ${f(Y - H * 0.62)}`, '#fffdf6', 18) + [0, 1, 2, 3].map((i) => cham(f(F + 30 + i * 14), f(Y - H * (1.02 - i * 0.2) - 16 * S(ta * 20 + i)), 10 - i, '#fffdf6')).join('')
        }
        nuoc(mo(h, w))
        // Cờ cắm trên đá, giọt nước đá giũ ra.
        let o = ''
        const co = tron1((ta - 6.6) / 0.35)
        if (ta > 5.6 && ta < 6.2) { const u = (ta - 5.6) / 0.6; for (let i = 0; i < 10; i++) { const b = i % 2 ? 1 : -1; o += giot(DA_X + b * (150 + 120 * u), BAI - 120 - (i % 5) * 60 - 60 * S(PI * u) + 90 * u * u, 1.5 * (1 - u * 0.6), '#4fb0d4') } }
        const PX = DA_X + 122, chan = BAI - 410
        if (co > 0.01) { const vay = 14 * S(ta * 8), Y1 = tron(chan - 40, chan - 250, co); o += hop(PX - 8, Y1, PX + 8, chan, 6, '#8a5a34', 'stroke="#fffdf6" stroke-width="5"') + mien(`M${PX + 8} ${f(Y1 + 4)}Q${PX + 66} ${f(Y1 - 18 + vay)} ${PX + 130} ${f(Y1 + 14)}V${f(Y1 + 92)}Q${PX + 66} ${f(Y1 + 62 + vay)} ${PX + 8} ${f(Y1 + 86)}Z`, '#e2402f', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') }
        if (ta > 6.55) den(T[1], Mm, p, 1, Mm.raSan(p, [50, -16]), [PX, chan - 92], tron1((ta - 6.55) / 0.2)); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        if (co > 0.01) o += cuon(PX, chan - 92, -10, Mm)
        ve(mo(h, o))
      }
    },
  }

  /* ================= 密: rừng tre sát sạt, mực hóp mình lách qua ================= */
  const TRE = [140, 290, 440, 590, 740], TRE_R = 52
  const di49 = (t) => moc(t, [[0.5, 66], [1.1, 215], [1.4, 217], [2.0, 365], [2.3, 369], [2.8, 494], [3.4, 500], [3.65, 540], [4.1, 545], [4.7, 665], [5.1, 668], [6.0, 912]])
  const hep49 = (t) => tron(0.62, 1, nay((t - 6.55) / 0.45)) * (t < 6.55 ? 1 : 1)
  CANH.密 = {
    lon: 1, dat: 930, D: 8,
    vai: { muc: { ai: 'muctinh', x: 66, lon: 3.4, them: ['mieng 0 ngang 1.1 meo 1.5 ngang 2.8 bi 3.45 o 4.0 ngang 4.8 meo 5.2 ngang 6.0 o 6.7 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      quayDuoc(m)
      anTay(p, 'T'); anTay(p, 'P')
      const X = di49(ta)
      toiCho(p, m, X, 930)
      p.hep = ta < 6.55 ? 0.62 : tron(0.62, 1, nay((ta - 6.55) / 0.45))
      if (ta > 0.5 && ta < 6.0) chanChay(p, X / 60, 0.55)
      p.gx = 0.7; p.gy = 0
      if (ta > 1.1 && ta < 1.45) p.mat = 'chat'
      if (ta > 2.8 && ta < 3.4) { p.mat = 'chat'; p.dx += 2 * S(ta * 40); p.rot = -7; p.q -= 0.06 }
      if (ta > 3.4 && ta < 4.0) { p.mat = 'hoang'; p.q += 0.14 * rung(ta, 3.4, 18, 6) }
      if (ta > 4.75 && ta < 5.15) p.mat = 'chat'
      if (ta > 6.7) p.mat = 'vui'
      p.q += 0.1 * rung(ta, 6.6, 16, 5)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), tre = lop(x), ve = lop(x)
      const than = (X0, dx, i, rung_) => {
        let d = ''
        const tai = (Y) => X0 + dx * Math.exp(-(((Y - 752) / 260) ** 2)) + rung_ * S(Y / 90)
        for (let Y = -30; Y <= 1060; Y += 44) d += (d ? 'L' : 'M') + f(tai(Y)) + ' ' + Y
        const mau = ['#4f9a44', '#6aae48', '#448a40', '#62a446', '#529c4a'][i]
        let s = net(d, '#fffdf6', TRE_R * 2 + 14) + net(d, mau, TRE_R * 2)
        for (const Y of [130 + i * 23, 420 + i * 17, 690 - i * 11, 958]) s += net(`M${f(tai(Y) - TRE_R - 4)} ${Y}Q${f(tai(Y))} ${Y + 16} ${f(tai(Y) + TRE_R + 4)} ${Y}`, '#2f6a30', 13)
        if (i === 1 || i === 3) { const Y = i === 1 ? 250 : 320; s += mat2(tai(Y), Y, 25, 22, { gx: di49(cuT) < X0 ? -0.8 : 0.8, gy: 0.9, kieu: chop(cuT, i) }) }
        return s
      }
      let cuT = 0
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, mx = di49(ta) + p.dx * 0
        cuT = ta
        let s = nen('#d6ecb8') + [60, 230, 392, 552, 710, 880, 1000].map((X) => net(`M${X} -20V940`, '#a9cf8a', 34)).join('') + hop(-20, 930, 1044, 1044, 0, '#8a9a4a') + net('M-20 930H1044', '#66763a', 10)
        let truoc = ''
        TRE.forEach((X0, i) => {
          const d = X0 - mx
          const rung_ = (ta > 2.8 && ta < 3.4 && i === 3) ? 9 * S(ta * 48) : 7 * rung(ta, 3.4, 30, 7) * (i === 3 || i === 2 ? 1 : 0)
          if (Math.abs(d) < 66) s += than(X0, 0, i, 0)
          else truoc += than(X0, Math.sign(d) * Math.max(0, 66 + TRE_R - Math.abs(d)), i, rung_)
        })
        for (let i = 0; i < 9; i++) { const X = 40 + i * 122, Y = 20 + (i % 3) * 26; truoc += mien(`M${X} ${Y}q50-8 92 34q-58 14-92-34Z M${X} ${Y}q-44 8-64 56q52-8 64-56Z`, i % 2 ? '#3f8a3a' : '#5ea24a') }
        sau(mo(h, s))
        tre(mo(h, truoc))
        let o = ''
        const u = (ta - 3.4) / 0.45
        if (u > 0 && u < 1) { const [X, Y] = Mm.raSan(p, [0, -118]); o += toe(X, Y, u, { n: 9, r: 40, d: 46, w: 13, mau: '#f2a81a' }) }
        const u2 = (ta - 6.58) / 0.45
        if (u2 > 0 && u2 < 1) { const [X, Y] = Mm.raSan(p, [0, -60]); o += net([-1, 1].map((b) => [-0.5, 0, 0.5].map((g) => `M${f(X + b * (80 + 16 * u2))} ${f(Y + g * 90)}l${f(b * 34)} ${f(g * 24)}`).join('')).join(''), '#c9820f', 12) }
        if (ta > 2.85 && ta < 3.4) for (const b of [-1, 1]) { const v = (ta * 2.4 + (b + 1) / 4) % 1, [X, Y] = Mm.raSan(p, [b * 30, -100]); o += giot(X + b * 40 * v, Y - 30 + 60 * v * v, 1.2, '#3f9fd4') }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 秘: giấu sổ có khoá xuống dưới ván sàn ================= */
  const SAN_ = 660, HAM = [540, 880], SO_DAY = 908
  const SO_D = goc([[-92, -218, 18], [92, -218, 18], [92, 0, 18], [-92, 0, 18]])
  NHAN_VAT.sokhoa48 = vat('Quyển sổ', 184, 218, SO_D, { x: 30, y: -160, to: 0 }, () => [], { mau: { mau: '#8a57c4' } })
  CANH.秘 = {
    lon: 1, dat: SAN_, D: 8,
    vai: { muc: { ai: 'muctinh', x: 250, lon: 3.3, them: ['mieng 0 ngang 2.0 o 2.5 ngang 4.0 bi 4.6 o 8'] }, so: { ai: 'sokhoa48', x: 455, y: SAN_, lon: 1 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.so
      anTay(p, 'T'); anTay(p, 'P')
      const buoc = tron1((ta - 4.55) / 0.5)
      toiCho(p, vai.muc.m, tron(250, 700, buoc), SAN_ - 90 * S(PI * buoc))
      if (buoc > 0 && buoc < 1) p.dat = 0
      p.gx = ta < 1.6 ? moc(ta, [[0.45, 0.4], [0.65, -1], [0.95, -1], [1.15, 1], [1.45, 1], [1.6, 0.6]]) : ta < 4.55 ? 1 : 0
      p.gy = ta < 1.6 ? 0 : ta < 4.55 ? 0.6 : -0.9
      p.rot = ta < 1.6 ? 6 * p.gx * (ta > 0.45 ? 1 : 0) : 0
      if (ta > 5.1) { p.rot = 4 * S(ta * 4.2); p.q += 0.02 * S(ta * 8.4) }
      // Sổ: ôm, đặt xuống đất, rồi thả vào khoang.
      const dat_ = tron1((ta - 1.7) / 0.35), tha = tron1((ta - 2.65) / 0.7)
      let X = tron(455, 448, dat_), Y = tron(SAN_ - 20, SAN_, dat_)
      if (tha > 0) { X = tron(448, 710, tha); Y = tron(SAN_, SO_DAY, tron1((tha - 0.45) / 0.55)) - 130 * S(PI * Math.min(1, tha / 0.8)) }
      toiCho(q, vai.so.m, X, Y); q.dat = 0
      q.q += 0.06 * rung(ta, 3.35, 16, 6)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Ms = x.vai.so.m, sau = lop(x, x.sau), bia = lop(x), van = lop(x), T = [tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.so
        // Phòng tối nhẹ, sàn gỗ cắt ngang thấy khoang rỗng.
        let s = nen('#7b759c') + hop(110, 120, 330, 340, 14, '#3d3a5c', 'stroke="#c9c2dd" stroke-width="12"') + cham(264, 186, 30, '#fff0b8') + net('M220 126V334M116 230H324', '#c9c2dd', 8)
        s += hop(-20, SAN_, 1044, 1044, 0, '#6d482c') + hop(HAM[0], SAN_ + 30, HAM[1], 930, 12, '#2c1d14') + net('M60 760h90M250 850h120M930 780h60M300 970h90M720 985h110', '#85603f', 12)
        s += net(`M-20 ${SAN_ + 14}H${HAM[0]}M${HAM[1]} ${SAN_ + 14}H1044`, '#a8703c', 30) + net(`M150 ${SAN_}v28M330 ${SAN_}v28M960 ${SAN_}v28`, '#6d431f', 7)
        sau(mo(h, s))
        // Bìa sổ: gáy, khoá, mắt, dây đánh dấu.
        const ngu = tron1((ta - 3.3) / 0.2) * (1 - tron1((ta - 5.45) / 0.15))
        let b = net('M-64 -212V-6', '#6a3fa0', 14) + hop(52, -100, 104, -56, 8, '#f2c14e', 'stroke="#fffdf6" stroke-width="6"') + cham(70, -80, 8, '#6d431f') + net('M70 -76v12', '#6d431f', 6)
        b += mat2(6, -156, 34, 20, { gx: ta < 3.3 ? -0.5 : 0, gy: ta > 5.6 ? -0.9 : 0.2, kieu: ngu > 0.5 ? 'nham' : chop(ta, 2) })
        b += net('M-12 -100Q6 -88 24 -100', M.muc, 7)
        b += net('M-28 -6V30', '#e2486a', 22)
        bia(mo(h, theo(Ms, q, b)))
        // Ván đậy (bản lề bên phải) và tấm thảm.
        const nhac = tron1((ta - 2.05) / 0.45) * (1 - tron1((ta - 3.4) / 0.3)), goc_ = 92 * nhac
        const cuoiV = [HAM[1] - (HAM[1] - HAM[0]) * C(rad(goc_)), SAN_ + 12 - (HAM[1] - HAM[0]) * S(rad(goc_))]
        let v = `<g transform="translate(${HAM[1]} ${SAN_ + 12}) rotate(${f(goc_)})">${hop(HAM[0] - HAM[1], -14, 0, 18, 6, '#c08a4c', 'stroke="#fffdf6" stroke-width="6"')}${net('M-250 2h90M-110 2h50', '#8a5a34', 6)}${cham(HAM[0] - HAM[1] + 34, 0, 9, '#6d431f')}</g>`
        const keo = tron1((ta - 3.9) / 0.5), tx = tron(1070, 520, keo)
        if (keo > 0.01) v += hop(tx, SAN_ - 14, tx + 390, SAN_ + 16, 14, '#d9472f', 'stroke="#fffdf6" stroke-width="7"') + net(`M${f(tx + 44)} ${SAN_ - 11}v24M${f(tx + 74)} ${SAN_ - 11}v24M${f(tx + 316)} ${SAN_ - 11}v24M${f(tx + 346)} ${SAN_ - 11}v24`, '#f2c14e', 13) + net([0, 1, 2].map((i) => `M${f(tx)} ${SAN_ - 6 + i * 11}h-22`).join(''), '#f2c14e', 7)
        van(mo(h, v))
        // Tua mực: ôm sổ, nhấc ván, thả sổ, đậy lại, kéo thảm.
        const R = (X, Y) => Mm.raSan(p, [X, Y])
        // Phải: ôm sổ → nắm ván → đưa sổ → đậy ván → kéo thảm.
        const soCanh = Ms.raSan(q, [-88, -92]), nhacDiem = [cuoiV[0] + 14, cuoiV[1] + 8]
        let cP, bP, u = 1
        if (ta < 1.75) { cP = soCanh; bP = [360, 640] }
        else if (ta < 3.3) { cP = tron2(soCanh, nhacDiem, tron1((ta - 1.75) / 0.3) * (1 - tron1((ta - 2.5) / 0.2))); bP = tron2([360, 640], [430, 318], tron1((ta - 1.75) / 0.3) * (1 - tron1((ta - 2.5) / 0.3))) }
        else if (ta < 3.8) { cP = tron2(Ms.raSan(q, [-88, -92]), nhacDiem, tron1((ta - 3.3) / 0.12)); bP = [480, 600] }
        else { cP = [tx - 6, SAN_]; bP = [tron(tx, 360, 0.5), 690]; u = tron1((ta - 3.8) / 0.2) * (1 - tron1((ta - 4.4) / 0.2)) }
        chuyen(T[1], Mm, p, 1, u, bP, cP)
        // Trái: đỡ sổ lúc đang ôm.
        const om = 1 - tron1((ta - 1.95) / 0.3)
        chuyen(T[0], Mm, p, -1, om, [260, 700], Ms.raSan(q, [-40, -14]))
        let o = ''
        // Huýt sáo.
        if (ta > 5.1) for (let i = 0; i < 3; i++) { const w = (ta * 0.75 + i / 3) % 1, [mx, my] = R(20, -43); const X = mx + 70 + 110 * w, Y = my - 30 - 160 * w + 18 * S(w * 8); o += `<g opacity="${r2(kep((1 - w) / 0.3) * kep(w / 0.15))}">${cham(f(X), f(Y), 15, '#ffd23c')}${net(`M${f(X + 13)} ${f(Y)}v-44q16 3 22 16`, '#ffd23c', 8)}</g>` }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 显: hơ giấy trắng trên nến, bản đồ hiện dần ================= */
  const GIAY48 = goc([[-250, -420, 16], [250, -420, 16], [250, 0, 16], [-250, 0, 16]])
  NHAN_VAT.togiay48 = vat('Tờ giấy', 500, 420, GIAY48, { x: 40, y: -350, to: 0 }, () => [], { mau: { mau: '#fbf6e6' } })
  const NEN_X = 660, BAN_ = 884
  const NEN_D = goc([[-42, -112, 14], [42, -112, 14], [42, 0, 10], [-42, 0, 10]])
  NHAN_VAT.cayNen48 = vat('Cây nến', 84, 112, NEN_D, { x: 14, y: -60, to: 0 }, () => [], { mau: { mau: '#e2574a' } })
  CANH.显 = {
    lon: 1, dat: 942, D: 7.8,
    vai: { giay: { ai: 'togiay48', x: 636, y: 640, lon: 1 }, nen: { ai: 'cayNen48', x: NEN_X, y: BAN_, lon: 1 }, muc: { ai: 'muctinh', x: 178, lon: 3.2, them: ['mieng 0 cuoi 0.6 o 1.4 ngang 3.0 o 4.8 ha 5.6 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.giay
      anTay(p, 'T'); anTay(p, 'P')
      const ho = tron1((ta - 1.3) / 0.3) * (1 - tron1((ta - 4.5) / 0.35))
      const lac = S((ta - 1.4) * 3.4) * ho, khoe = tron1((ta - 0.5) / 0.3) * (1 - tron1((ta - 1.3) / 0.3))
      toiCho(q, vai.giay.m, 636 + 48 * lac, 640 - 30 * khoe + 10 * Math.abs(lac)); q.dat = 0; q.rot = 3 * lac + 2 * S(ta * 18) * khoe
      the.nen.dat = 0
      p.gx = 1; p.gy = ta < 4.8 ? -0.3 : -0.5
      if (ta > 0.7 && ta < 1.3) p.gx = 0
      if (ta > 4.8 && ta < 5.6) p.q += 0.06 * rung(ta, 4.8, 14, 4)
      if (ta > 5.6) { p.mat = 'sao'; p.q += 0.05 * S(ta * 9) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mg = x.vai.giay.m, Mn = x.vai.nen.m, sau = lop(x, x.sau), ban = lop(x), T = [tay2(x), tay2(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.giay
        const dao = muot((ta - 1.5) / 2.2), duong = muot((ta - 2.3) / 1.8), dau = muot((ta - 3.3) / 1.2), ro = tron1((ta - 4.6) / 0.3)
        let s = nen('#8d92bd') + hop(-20, 942, 1044, 1044, 0, '#8a6a4a') + net('M-20 942H1044', '#6d482c', 10)
        s += hop(500, BAN_, 830, BAN_ + 26, 8, '#a8703c', 'stroke="#fffdf6" stroke-width="7"') + hop(530, BAN_ + 26, 556, 942, 4, '#8a5a34') + hop(774, BAN_ + 26, 800, 942, 4, '#8a5a34')
        sau(mo(h, s))
        // Bản đồ nâu hiện dần: đảo, đường, dấu X.
        const NAU = '#8a4f22'
        let m = mat2(0, -362, 52, 22, { gx: ta < 1.3 ? -0.8 : 0.1, gy: ta > 1.3 && ta < 4.6 ? 0.9 : 0.1, kieu: ro > 0.5 ? 'vui' : chop(ta, 1) }) + net(ro > 0.5 ? 'M-22 -322Q0 -300 22 -322' : ta > 1.3 ? 'M-12 -312a12 9 0 1 0 24 0a12 9 0 1 0-24 0' : 'M-18 -316H18', M.muc, 7)
        if (dao > 0.01) m += `<g opacity="${r2(dao)}">${mien('M-214 -150C-206 -186 -176 -172 -168 -214C-156 -262 -110 -236 -84 -268C-52 -290 -30 -250 2 -258C40 -244 10 -212 44 -190C58 -150 12 -148 18 -112C-6 -86 -38 -126 -70 -104C-98 -70 -124 -112 -152 -100C-190 -96 -178 -136 -214 -150Z', '#f0dca6', `stroke="${NAU}" stroke-width="12" stroke-linejoin="round"`)}${net('M-178 -140L-140 -200L-116 -166L-98 -190L-72 -140', NAU, 12)}${net('M-28 -124Q-14 -168 -28 -214', NAU, 14)}${net('M-28 -216q-30-20-54 8M-28 -216q-14-36-46-30M-28 -216q18-34 48-22M-28 -216q34-6 46 26', NAU, 12)}</g>`
        if (duong > 0.01) m += `<g opacity="${r2(duong)}"><path d="M-44 -138C20 -60 70 -40 96 -102S130 -200 156 -164" fill="none" stroke="${NAU}" stroke-width="13" stroke-linecap="round" stroke-dasharray="20 24"/>${net('M40 -262q20-18 40 0q20-18 40 0M-150 -42q20-18 40 0q20-18 40 0', NAU, 9)}</g>`
        if (dau > 0.01) m += `<g opacity="${r2(dau)}" transform="translate(172 -142) scale(${r2(1 + 0.18 * S(ta * 9) * ro)})">${net('M-32-32L32 32M32-32L-32 32', '#e0201f', 24)}</g>`
        ban(mo(h, theo(Mg, q, m)))
        // Tua mực cầm mép giấy.
        den(T[1], Mm, p, 1, [372, 880], Mg.raSan(q, [-236, -46]))
        thaTua(T[0], Mm, p, -1)
        let o = cuon(...Mg.raSan(q, [-232, -50]), -20, Mm)
        // Lửa nến, mắt nến.
        const nh = 1 + 0.12 * S(ta * 23) + 0.08 * S(ta * 37), lac = 7 * S(ta * 11)
        o += theo(Mn, the.nen, net('M0 -112v-18', M.muc, 7) + mat2(0, -66, 18, 13, { gy: -0.8, kieu: chop(ta, 3) }) + net('M-11 -34Q0 -26 11 -34', M.muc, 6))
        const fy = BAN_ - 128
        o += mien(`M${f(NEN_X + lac)} ${f(fy - 100 * nh)}C${f(NEN_X + 18)} ${f(fy - 60)} ${f(NEN_X + 44)} ${f(fy - 36)} ${NEN_X + 26} ${fy - 8}Q${NEN_X} ${fy + 12} ${NEN_X - 26} ${fy - 8}C${NEN_X - 44} ${fy - 36} ${NEN_X - 14} ${f(fy - 60)} ${f(NEN_X + lac)} ${f(fy - 100 * nh)}Z`, '#ff9a1f', 'stroke="#fffdf6" stroke-width="6"') + mien(`M${f(NEN_X + lac * 0.5)} ${f(fy - 54 * nh)}Q${NEN_X + 26} ${fy - 18} ${NEN_X} ${fy - 6}Q${NEN_X - 26} ${fy - 18} ${f(NEN_X + lac * 0.5)} ${f(fy - 54 * nh)}Z`, '#ffe066')
        if (ro > 0.02) o += chumSao([[350, 200, 36], [938, 170, 44], [950, 560, 30], [330, 430, 26]], ta, ro)
        ve(mo(h, o))
      }
    },
  }
}
