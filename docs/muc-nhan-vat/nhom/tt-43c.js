/* CHỮ TRỪU TƯỢNG · 43. Mong muốn, ý chí, suy xét   (giao-viec-19.md)
   Mẻ 6: 智 仔 详 究 研 析 检 验. Hàm nhỏ ở đầu chép từ tt-43b.js. */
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

  /* ================= 智: thả sỏi cho nước dâng ================= */
  const BX = 420, BY = 940
  const DANG = [[-200, 0, 60], [-214, -236, 90], [-72, -386, 44], [-70, -600, 10], [-94, -604, 10], [-94, -636, 10], [94, -636, 10], [94, -604, 10], [70, -600, 10], [72, -386, 44], [214, -236, 90], [200, 0, 60]]
  const MUC_NUOC = [-72, -138, -208, -284, -362, -442, -522, -600]
  const DAY = [[-132, -30], [-66, -36], [2, -28], [70, -36], [136, -30], [-34, -86], [40, -84]]
  const DONG = [[126, 850], [96, 882], [156, 884], [68, 916], [124, 918], [180, 914], [116, 812], [58, 872], [180, 866]]
  const LAY = [6, 0, 1, 2, 7, 8, 3]
  const soi = (x, y, k = 1, g = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})"><ellipse rx="34" ry="27" fill="#9b958a" stroke="#fffdf6" stroke-width="7"/><ellipse rx="30" ry="23" fill="none" stroke="#6f6a62" stroke-width="5"/><path d="M-18-6Q-12-16 0-16" fill="none" stroke="#e4ded2" stroke-width="6" stroke-linecap="round"/></g>`
  NHAN_VAT.binh43 = vat('Bình thuỷ tinh', 428, 636, goc(DANG), { x: 50, y: -160, to: 0 }, () => [], { mau: { mau: '#d6ecf2' } })
  const T0 = (i) => 2.4 + i * 0.38
  CANH.智 = {
    lon: 1, dat: 940, D: 8.6,
    vai: { binh: { ai: 'binh43', x: BX, lon: 1 }, muc: { ai: 'muctinh', x: 832, lon: 3.6, them: ['mieng 0 bi 0.5 rang 1.5 o 1.8 cuoito 2.4 cuoi 5.6 o 7.9 cuoito'] }, den: { ai: 'bongden', x: 830, y: 516, lon: 1.7, rieng: 1 } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, b = the.binh, d = the.den
      anTay(p, 'T'); anTay(p, 'P')
      const voi_ = khoang(ta, 0.5, 1.45, 0.2)
      p.rot += -9 * voi_; p.q += 0.06 * voi_ * (1 + S(ta * 24) * 0.5)
      p.gx = ta < 5.6 ? -0.45 : -0.4; p.gy = ta > 1.5 && ta < 2.3 ? -1 : ta > 5.6 ? 0.3 : -0.2
      if (ta > 0.8 && ta < 1.45) p.mat = 'chat'
      if (ta > 1.9 && ta < 2.4) p.mat = 'sao'
      if (ta > 5.8) p.mat = 'vui'
      for (let i = 0; i < 7; i++) p.q += 0.03 * rung(ta, T0(i) + 0.34, 18, 8)
      d.dat = 0; d.hien = ta < 1.75 || ta > 2.5 ? 0.001 : nay((ta - 1.75) / 0.3) * (1 - muot((ta - 2.3) / 0.2))
      for (let i = 0; i < 7; i++) b.q += 0.02 * rung(ta, T0(i) + 0.34, 20, 7)
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, Mb = x.vai.binh.m, defs = el(x.truoc, 'g'), id = maId('nuoc'), nuoc = lop(x), T = tuTua(x), ong = lop(x), ve = lop(x)
      sua1(defs, `<clipPath id="${id}"><path d="${goc(DANG)}" transform="translate(0 -8) scale(.95 .975)"/></clipPath>`)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, b = the.binh
        sau(mo(h, nen('#f6e8cc') + hop(-20, 940, 1044, 1044, 0, '#c69a62') + net('M-20 940H1044', '#8a5a34', 12) + bong(BX, 940, 250 * muot(ta / 0.5), '#5a3a1c', 0.22) + bong(820, 940, 150 * muot(ta / 0.5), '#5a3a1c', 0.22)))
        // Mực nước: dâng một nấc mỗi viên, uống thì rút.
        let k = 0; for (let i = 0; i < 7; i++) k += muot((ta - T0(i) - 0.32) / 0.14)
        const uong = muot((ta - 5.9) / 2.2)
        const L = tron(MUC_NUOC[Math.floor(k)], MUC_NUOC[Math.min(7, Math.floor(k) + 1)], k % 1) + 150 * uong
        const song_ = 5 + 14 * [0, 1, 2, 3, 4, 5, 6].reduce((a, i) => a + Math.abs(rung(ta, T0(i) + 0.33, 12, 6)), 0)
        let n = `<g clip-path="url(#${id})"><path d="M-240 ${f(L)}Q-120 ${f(L - song_ * S(ta * 7))} 0 ${f(L)}Q120 ${f(L + song_ * S(ta * 7))} 240 ${f(L)}V20H-240Z" fill="#79c3e6"/><path d="M-240 ${f(L)}Q-120 ${f(L - song_ * S(ta * 7))} 0 ${f(L)}Q120 ${f(L + song_ * S(ta * 7))} 240 ${f(L)}" fill="none" stroke="#2f7fae" stroke-width="10"/></g>`
        // Sỏi đã vào bình.
        for (let i = 0; i < 7; i++) {
          const u = kep((ta - T0(i) - 0.2) / 0.16); if (u <= 0) continue
          const [X, Y] = DAY[i]
          n += soi(tron(0, X, muot(u * 1.4 - 0.4)), tron(-680, Y, u * u), 1, i * 37)
        }
        // Vạch đỏ đánh dấu mực nước.
        for (let i = 0; i < 7; i++) { const u = muot((ta - T0(i) - 0.42) / 0.15); if (u <= 0) continue; const Y = MUC_NUOC[i + 1], W = Y < -392 ? 70 : Y < -300 ? 118 : 196; n += net(`M${W - 12} ${Y}h${f(44 * u)}`, '#fffdf6', 22) + net(`M${W - 12} ${Y}h${f(44 * u)}`, M.son, 13) }
        // Thành bình bóng, mắt bình.
        n += net('M-176-64Q-194-200-126-276', '#fffdf6', 16) + net('M-44-420V-566', '#fffdf6', 12) + `<path d="${goc(DANG)}" fill="none" stroke="#6b97a6" stroke-width="10" stroke-linejoin="round"/>`
        const phuc = ta > 5.4
        n += mien(hopTron(-104, -206, 104, -112, 40), '#fffdf6') + mat2(0, -160, 50, 33, { gx: phuc ? 1 : ta > 2.4 ? -0.4 : 0.6, gy: ta > 0.4 && ta < 1.6 ? -1 : ta > 2.4 && ta < 5.2 ? (((ta - 2.4) % 0.38) < 0.2 ? -0.9 : 0.6) : -0.2, kieu: ta > 7.2 ? 'vui' : phuc ? 'tron' : chop(ta) })
        if (phuc) n += ngoiSao(-168, -190, 26 * nay((ta - 6.0) / 0.3) * (1 + 0.2 * S(ta * 9)), '#f2b632') + ngoiSao(150, -250, 20 * nay((ta - 6.2) / 0.3) * (1 + 0.2 * S(ta * 9 + 2)), '#f2b632')
        nuoc(mo(h, theo(Mb, b, n)))
        // Đống sỏi.
        let d = ''
        const daLay = [0, 1, 2, 3, 4, 5, 6].filter((i) => ta > T0(i)).map((i) => LAY[i])
        DONG.map((q, i) => [q, i]).sort((a, c) => a[0][1] - c[0][1]).forEach(([q, i]) => { if (!daLay.includes(i)) d += soi(q[0], q[1], 1, i * 51) })
        // Tua: thò vào miệng bình, rồi gắp từng viên thả xuống.
        const MIENG = [420, 262], A = [-30, -24]
        let tip = null, ben = [560, 160], z = 0, cam = -1
        if (ta < 2.0) { z = muot((ta - 0.4) / 0.35) * (1 - muot((ta - 1.55) / 0.3)); tip = [BX + 8 * S(ta * 22), 440 + 60 * muot((ta - 0.8) / 0.3) + 8 * S(ta * 30)] }
        else if (ta < 5.4) {
          z = muot((ta - 2.05) / 0.3) * (1 - muot((ta - 5.1) / 0.25))
          const i = Math.max(0, Math.min(6, Math.floor((ta - T0(0)) / 0.38))), u = ta - T0(i), o = DONG[LAY[i]]
          if (ta < T0(0)) { tip = DONG[LAY[0]]; ben = [240, 200] }
          else if (u < 0.2) { const v = muot(u / 0.2); tip = [tron(o[0], MIENG[0], v), tron(o[1], MIENG[1], v) - 110 * S(PI * v)]; ben = tron2([240, 200], [560, 190], v); cam = i }
          else { const v = muot((u - 0.2) / 0.18), q = i < 6 ? DONG[LAY[i + 1]] : MIENG; tip = [tron(MIENG[0], q[0], v), tron(MIENG[1], q[1], v) - (i < 6 ? 110 * S(PI * v) : 0)]; ben = tron2([560, 190], i < 6 ? [240, 200] : [560, 190], v) }
        }
        if (tip) voi(T, Mm, p, A, ben, tip, z); else voi(T, Mm, p, A, ben, [0, 0], 0)
        if (cam >= 0) d += soi(tip[0], tip[1] + 6, 1, cam * 37)
        // Ống hút: từ trong bình vòng xuống, đưa lên miệng mực từ dưới.
        const u = muot((ta - 5.55) / 0.45)
        let o = ''
        if (u > 0) {
          const [mx, my] = Mm.raSan(p, [0, -42])
          const duong = `M404 ${f(Math.min(800, 940 + L + 90))}V262C404 180 560 180 590 300C624 450 610 ${f(my + 90)} 700 ${f(my + 100)}C770 ${f(my + 104)} ${f(mx - 4)} ${f(my + 60)} ${f(mx)} ${f(my + 6)}`
          o = `<g opacity="${r2(u)}">${net(duong, '#fffdf6', 30)}${net(duong, '#e2486a', 17)}<path d="${duong}" fill="none" stroke="#fffdf6" stroke-width="17" stroke-dasharray="20 34"/></g>`
          if (ta > 6.0) for (let i = 0; i < 3; i++) { const v = (ta * 1.5 + i / 3) % 1; o += cham(f(404), f(tron(860, 280, v)), 7, '#79c3e6', 'stroke="#fffdf6" stroke-width="4"') }
        }
        ong(mo(h, o))
        // Tiếng "ting", tóe nước.
        d += toe(830, 450, (ta - 1.9) / 0.35, { n: 10, r: 100, d: 56, w: 13, mau: '#f2a81a' })
        for (let i = 0; i < 7; i++) d += toe(420, Math.max(300, 940 + MUC_NUOC[i]), (ta - T0(i) - 0.34) / 0.22, { n: 6, r: 24, d: 34, w: 9, mau: '#2f7fae', g0: 200, g1: 340 })
        ve(mo(h, d))
      }
    },
  }

  /* ================= 仔: xỏ từng hạt cườm ================= */
  const HX = 512, HY = 326
  const HAT = []
  HAT.push([0, 0, 0]); for (let i = 0; i < 6; i++) HAT.push([C((i * PI) / 3) * 66, S((i * PI) / 3) * 66, 0])
  for (let c = 0; c < 6; c++) for (const [j, r, g] of [[0, 130, 0], [1, 186, -10.6], [2, 186, 10.6], [3, 242, 0]]) { const a = rad(-90 + c * 60 + g); HAT.push([C(a) * r, S(a) * r, 1, c, j]) }
  const viTri = (c, j) => { const h = HAT.find((q) => q[2] && q[3] === c && q[4] === j); return [HX + h[0], HY + h[1]] }
  // Tám hạt còn thiếu, theo thứ tự đặt. [cánh, hạt, giây đặt, bên tua]
  const THIEU = [[0, 3, 0.9, 1], [1, 1, 1.35, 1], [2, 0, 1.8, 1], [2, 3, 2.25, 1], [3, 1, 2.7, 1], [4, 1, 3.75, -1], [4, 3, 4.15, -1], [5, 0, 4.6, -1]]
  const hatCuom = (x, y, m, k = 1) => (k <= 0.02 ? '' : `<g transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})"><circle r="32" fill="${m}" stroke="#fffdf6" stroke-width="7"/><circle r="9" fill="#f6ead2"/><path d="M-20-6Q-16-18-5-21" fill="none" stroke="#fffdf6" stroke-width="7" stroke-linecap="round"/></g>`)
  const mauHat = (h) => (h[2] ? (h[4] === 0 ? '#c9457a' : '#ec7496') : '#f2b632')
  CANH.仔 = {
    lon: 1, dat: 1000, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 512, lon: 3.2, them: ['mieng 0 ngang 5.0 cuoi 8.3 cuoi'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc
      anTay(p, 'T'); anTay(p, 'P')
      let nin_ = 0
      THIEU.forEach(([c, j, t, b]) => { const [X, Y] = viTri(c, j); if (ta > t - 0.4 && ta < t + 0.12) { p.gx = (X - 512) / 500; p.gy = -1 } nin_ += khoang(ta, t - 0.12, t + 0.12, 0.06); p.q += 0.05 * rung(ta, t, 22, 9) })
      if (ta > 2.7 && ta < 3.4) { p.gx = 0.2; p.gy = -0.8 }
      p.q -= 0.05 * kep(nin_)
      if (ta > 5.0 && ta < 5.8) { p.mat = 'sao'; p.gy = -1 }
      if (ta >= 5.8) { p.mat = 'tron'; p.gy = -0.6; p.q -= 0.04 * muot((ta - 5.8) / 0.3) }
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, T = [tuTua(x), tuTua(x)], nhip = lop(x), kinh = lop(x), chap = chapTua(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#cfe3dc') + hop(-20, 1002, 1044, 1044, 0, '#a8763c') + cham(HX, HY, 300, '#f6ead2', 'stroke="#fffdf6" stroke-width="12"') + cham(HX, HY, 300, 'none', 'stroke="#d3bd93" stroke-width="6" stroke-dasharray="20 18"') + bong(512, 1000, 150 * muot(ta / 0.5), '#2c4a40', 0.25)
        // Đĩa đựng hạt hai bên.
        for (const X of [158, 866]) s += `<ellipse cx="${X}" cy="930" rx="104" ry="42" fill="#d99a5b" stroke="#fffdf6" stroke-width="8"/><ellipse cx="${X}" cy="918" rx="84" ry="28" fill="#b97a42"/>` + hatCuom(X - 40, 912, '#ec7496', 0.75) + hatCuom(X + 36, 908, '#c9457a', 0.75) + hatCuom(X - 2, 924, '#ec7496', 0.75)
        // Hoa: hạt có sẵn, chỗ trống viền mờ.
        for (const q of HAT) {
          const k = THIEU.find((t) => q[2] && t[0] === q[3] && t[1] === q[4])
          if (!k) s += hatCuom(HX + q[0], HY + q[1], mauHat(q))
          else if (ta < k[2]) s += cham(f(HX + q[0]), f(HY + q[1]), 29, '#fffdf6', 'opacity=".55" stroke="#a9977a" stroke-width="6" stroke-dasharray="13 12"')
        }
        sau(mo(h, s))
        // Hạt đã đặt; hạt thứ năm đặt lệch rồi chỉnh.
        let n = '', nhipS = ''
        const tay = { '-1': null, 1: null }
        THIEU.forEach(([c, j, t, b], i) => {
          const q = HAT.find((e) => e[2] && e[3] === c && e[4] === j), [X, Y] = viTri(c, j)
          let hx = null, hy = null
          if (i === 4) {
            const nhac = muot((ta - 3.0) / 0.14) * (1 - muot((ta - 3.22) / 0.13)), ve_ = muot((ta - 3.05) / 0.28)
            if (ta >= t) { hx = X + 24 * (1 - ve_); hy = Y - 18 * (1 - ve_) - 34 * nhac }
          } else if (ta >= t) { hx = X; hy = Y }
          if (hx != null) n += hatCuom(hx, hy, mauHat(q))
          n += toe(X, Y, (ta - (i === 4 ? 3.35 : t)) / 0.3, { n: 8, r: 40, d: 30, w: 9, mau: '#f2a81a' })
          // Tua gắp hạt từ đĩa tới chỗ trống.
          const truoc = i === 0 ? 0.45 : THIEU[i - 1][2] + (i === 5 ? 0.6 : 0.14), sauT = i === 4 ? 3.55 : t + 0.14
          if (ta >= truoc && ta < sauT) {
            const dia = [b > 0 ? 850 : 174, 896], u = muot((ta - truoc) / Math.max(0.2, t - truoc - 0.04))
            let tip = [tron(dia[0], X, u), tron(dia[1], Y, u) - 70 * S(PI * u)], dangCam = ta < t
            if (i === 4 && ta >= t) { tip = [hx, hy]; dangCam = false }
            tay[b] = { tip, cam: dangCam, mau: mauHat(q), mo: i === 4 && ta > 2.82 && ta < 3.0 }
          }
        })
        // Tua và nhíp.
        for (const [k, b] of [[0, -1], [1, 1]]) {
          const v = tay[b]
          if (!v) { voi(T[k], Mm, p, [21 * b, -38], [0, 0], [0, 0], 0); continue }
          const [X, Y] = v.tip, dx = b * 0.82, dy = 0.57
          const P = (d, lech = 0) => [X + dx * d - dy * lech * b, Y + dy * d + dx * lech * b]
          voi(T[k], Mm, p, [21 * b, -38], [b > 0 ? 900 : 124, Math.min(900, Y + 260)], P(104), 1)
          const nhanh = (l) => `M${P(150).map(f).join(' ')}Q${P(70, l * 1.25).map(f).join(' ')} ${P(4, l * (v.mo ? 1.2 : 0.95)).map(f).join(' ')}`
          nhipS += net(nhanh(36) + nhanh(-36), '#fffdf6', 22) + net(nhanh(36) + nhanh(-36), '#8d999c', 12)
          if (v.cam) nhipS = hatCuom(X, Y, v.mau) + nhipS
        }
        nhip(mo(h, n + nhipS))
        // Kính tròn dày; lúc nín thở thì mắt nheo.
        let nheo = 0; for (const t of THIEU) nheo += khoang(ta, t[2] - 0.14, t[2] + 0.14, 0.05)
        nheo = kep(nheo + khoang(ta, 2.8, 3.4, 0.08))
        const gx = p.gx * 6.8, gy = p.gy * 6.4
        let k = ''
        for (const b of [-1, 1]) {
          const cx = b * 12.5 + p.gx * 6.8, cy = -52 + p.gy * 6.4
          if (nheo > 0.05 && !p.mat) k += `<path d="M${f(cx - 9)} ${f(cy - 9)}H${f(cx + 9)}V${f(cy - 9 + 8 * nheo)}Q${f(cx)} ${f(cy - 9 + 8 * nheo + 2)} ${f(cx - 9)} ${f(cy - 9 + 8 * nheo)}Z" fill="var(--muc)"/>`
          k += cham(f(b * 12.8 + gx), f(-52 + gy), 10.6, 'none', 'stroke="#fffdf6" stroke-width="3.8"') + cham(f(b * 12.8 + gx), f(-52 + gy), 10.6, 'none', 'stroke="#d09a2c" stroke-width="2"')
        }
        k += net(`M${f(-1.5 + gx)} ${f(-54 + gy)}Q${f(gx)} ${f(-57 + gy)} ${f(1.5 + gx)} ${f(-54 + gy)}`, '#d09a2c', 2.4)
        kinh(mo(h, theo(Mm, p, k)))
        chap(Mm, p, muot((ta - 5.85) / 0.35) * h, -40)
        let o = ''
        if (ta > 5.0) {
          const u = muot((ta - 5.0) / 0.5)
          o += `<circle cx="${HX}" cy="${HY}" r="${f(286 + 20 * u)}" fill="none" stroke="#f2b632" stroke-width="${f(10 + 8 * (1 - u))}" opacity="${r2(u)}"/>`
          for (let i = 0; i < 6; i++) { const a = rad(-60 + i * 60); o += ngoiSao(HX + C(a) * 318, HY + S(a) * 318, 24 * u * (1 + 0.35 * S(ta * 6 + i * 2)), '#f2a81a') }
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 详: phóng to từng nấc ================= */
  const LX = 530, LY = 366, LR = 317
  const nutNha = (x, y, w, h, m, mai) => hop(x, y - h, x + w, y, 6, m, 'stroke="#3a2c22" stroke-width="6"') + (mai ? mien(`M${x - 14} ${y - h}L${x + w / 2} ${y - h - 70}L${x + w + 14} ${y - h}Z`, mai, 'stroke="#3a2c22" stroke-width="6" stroke-linejoin="round"') : '') + [0, 1, 2].map((r) => [0, 1].map((c) => (y - h + 26 + r * 58 > y - 30 ? '' : hop(x + 18 + c * (w - 62), y - h + 22 + r * 58, x + 44 + c * (w - 62), y - h + 54 + r * 58, 4, '#fff1b0'))).join('')).join('')
  const nenKinh = (m) => hop(-330, -330, 330, 330, 0, m)
  const CANH_KINH = [
    // Bản đồ.
    () => nenKinh('#efe2bd') + mien('M-330-40Q-160-90-40 0Q90 100 330 40V130Q110 190-60 80Q-180 0-330 60Z', '#8fc8e6') + net('M-330-190H330M-330 180Q0 150 330 210M-170-330V330M140-330Q180 0 120 330', '#fffdf6', 34) + net('M-330-190H330M-330 180Q0 150 330 210M-170-330V330M140-330Q180 0 120 330', '#b9a06c', 8) + [[-290, -300], [-110, -300], [-20, -270], [200, -290], [-280, 230], [200, 260], [-90, 250]].map(([x, y]) => hop(x, y, x + 74, y + 56, 8, '#c9b98e')).join('') + net('M-240-130L-120-90L-60-150L40-110', M.son, 9) + hop(22, -96, 116, -20, 8, '#c9b98e', 'stroke="#8a7a54" stroke-width="6"'),
    // Thành phố.
    () => nenKinh('#bfe3f2') + cham(-170, -200, 46, '#fff4c2') + nutNha(-300, 180, 108, 260, '#9fb4c4') + nutNha(-182, 180, 96, 180, '#e3a36f', '#b5503c') + nutNha(-70, 180, 118, 320, '#8aa9a0') + nutNha(64, 180, 100, 150, '#f0c66a', '#3b8279') + nutNha(184, 180, 120, 230, '#c99bb0') + hop(-330, 180, 330, 330, 0, '#8f8a80') + net('M-330 250H330', '#fffdf6', 12, 'x'),
    // Ngôi nhà.
    () => nenKinh('#cfe9f5') + hop(-330, 210, 330, 330, 0, '#9cc96b') + hop(-200, -90, 200, 215, 8, '#f0d9a8', 'stroke="#3a2c22" stroke-width="10"') + mien('M-252-80L0-274L252-80Z', '#c0503a', 'stroke="#3a2c22" stroke-width="10" stroke-linejoin="round"') + [-1, 1].map((b) => hop(b * 126 - 46, -30, b * 126 + 46, 62, 8, '#bfe3f2', 'stroke="#3a2c22" stroke-width="9"') + net(`M${b * 126} -30v92M${b * 126 - 46} 16h92`, '#3a2c22', 7)).join('') + hop(-62, -6, 62, 215, 10, '#8a5a34', 'stroke="#3a2c22" stroke-width="9"') + hop(14, 74, 50, 126, 6, '#e6b23a', 'stroke="#3a2c22" stroke-width="6"') + cham(32, 92, 8, '#3a2c22') + net('M32 96v16', '#3a2c22', 6),
    // Ổ khoá, có vết xước.
    () => nenKinh('#8a5a34') + net('M-200-330V330M-60-330V330M100-330V330M240-330V330', '#6d4526', 9) + hop(-156, -220, 156, 236, 110, '#e6b23a', 'stroke="#fffdf6" stroke-width="12"') + hop(-128, -192, 128, 208, 86, 'none', 'stroke="#b5832a" stroke-width="10"') + [[0, -240], [0, 254]].map(([x, y]) => cham(x, y, 17, '#b5832a')).join('') + cham(0, -52, 84, '#171310') + mien('M-40 0L40 0L62 140Q0 158-62 140Z', '#171310') + net('M-132 46L-74 92M-124 20L-58 74M-104 112L-66 140M84 80L128 40M92 122L118 100M70-150L112-118', '#fffdf6', 9),
  ]
  const DIEM = [[70, -58], [-22, 90], [32, 100]], NAC = [1.2, 2.6, 4.0]
  const noiDung = (ta) => {
    let i = 0; while (i < 3 && ta >= NAC[i] + 0.4) i++
    const chamDo = (k) => { if (k > 2) return ''; const u = muot((ta - (NAC[k] - 0.55)) / 0.15); if (u <= 0) return ''; const [X, Y] = DIEM[k], n = (ta * 2.6) % 1; return cham(X, Y, f(17 * u), M.son, 'stroke="#fffdf6" stroke-width="7"') + `<circle cx="${X}" cy="${Y}" r="${f(24 + 40 * n)}" fill="none" stroke="${M.son}" stroke-width="9" opacity="${r2((1 - n) * u)}"/>` }
    if (i < 3 && ta > NAC[i]) {
      const u = muot((ta - NAC[i]) / 0.4), [X, Y] = DIEM[i], s = 1 + 2.6 * u, k = 0.3 + 0.7 * u
      return `<g transform="translate(${f(-X * u * s)} ${f(-Y * u * s)}) scale(${r2(s)})">${CANH_KINH[i]()}</g><g opacity="${r2(kep(u * 1.4 - 0.2))}" transform="scale(${r2(k)})">${CANH_KINH[i + 1]()}</g>`
    }
    return CANH_KINH[i]() + chamDo(i)
  }
  CANH.详 = {
    lon: 1, dat: 1000, D: 8,
    vai: { bando: { x: 512, y: 940, lon: 5.4 }, muc: { ai: 'muctinh', x: 262, lon: 3.2, them: ['mieng 0 cuoi 1.2 o 1.8 cuoi 2.6 o 3.2 cuoi 4.0 o 5.2 bi 5.3 ha 6.4 o 7.4 cuoi'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, gi = muot((ta - 5.25) / 0.15)
      anTay(p, 'T'); anTay(p, 'P')
      p.gx = 1; p.gy = -0.7
      for (const t of NAC) p.rot += 7 * khoang(ta, t, t + 0.6, 0.2)
      if (ta > 4.6 && ta < 5.2) { p.rot += 9; p.q += 0.03 }
      if (ta > 5.3) { p.mat = 'hoang'; p.rot += -12 * khoang(ta, 5.3, 6.8, 0.15); p.q += 0.24 * rung(ta, 5.3, 16, 4); p.dy -= (60 * S(PI * kep((ta - 5.3) / 0.45))) / 3.2; p.dx -= (16 * gi) / 3.2 }
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, T = tuTua(x), kl = DO_CANH.kinhLup(x, LR, ''), vien = lop(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        sau(mo(h, nen('#bcd8cf') + hop(-20, 920, 1044, 1044, 0, '#a8763c') + net('M-20 920H1044', '#7d4f28', 12) + bong(262, 1000, 150 * muot(ta / 0.5), '#3a2a10', 0.3)))
        const u = muot((ta - 0.5) / 0.55), X = LX + 7 * S(ta * 33) * khoang(ta, 5.3, 5.9, 0.1), Y = tron(700, LY, u), k = tron(0.42, 1, u)
        kl.g.style.display = h > 0.05 ? '' : 'none'; kl.g.style.opacity = r2(h)
        kl.g.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${r2(k)}) rotate(-51)`)
        // Trong kính: phóng ba nấc; cuối cùng có con mắt nhìn ra.
        let s = noiDung(ta)
        if (ta > 5.2) {
          const mo_ = muot((ta - 5.2) / 0.12), chop_ = (ta > 5.75 && ta < 5.88) || (ta > 6.7 && ta < 6.83), gx = ta > 6.1 ? -12 : 0
          s += chop_ || mo_ < 0.5 ? net('M-52-52Q0-30 52-52', '#fffdf6', 14) : `<ellipse cx="0" cy="-52" rx="62" ry="${f(46 * mo_)}" fill="#fffdf6"/>` + cham(gx, f(-50 + (ta > 6.1 ? 10 : 0)), 31, '#3f7fb4') + cham(gx, f(-50 + (ta > 6.1 ? 10 : 0)), 17, '#171310') + cham(gx - 9, -60, 7, '#fffdf6')
        }
        kl.phong.setAttribute('transform', 'rotate(51)'); sua1(kl.phong, s)
        // Vòng kính nháy đỏ mỗi lần phóng.
        let v = ''
        for (const t of NAC) { const n = (ta - t + 0.3) / 0.6; if (n > 0 && n < 1) v += `<circle cx="${f(X)}" cy="${f(Y)}" r="${LR + 2}" fill="none" stroke="${M.son}" stroke-width="22" opacity="${r2(S(PI * n * 3) ** 2)}"/>` }
        vien(mo(h, v))
        // Tua đỡ cán kính, vòng phía dưới miệng.
        voi(T, Mm, p, [21, -36], [440, tron(1010, 955, u)], [X + 44, Math.min(905, Y + 512 * k)], muot((ta - 0.2) / 0.3))
        ve(mo(h, toe(Mm.raSan(p, [0, -116])[0], Mm.raSan(p, [0, -116])[1], (ta - 5.3) / 0.4, { n: 7, r: 30, d: 54, w: 13, mau: M.son, g0: 195, g1: 345 })))
      }
    },
  }

  /* ================= 究: theo dấu chân tới cùng ================= */
  const CUON = [[0, 0], [0.5, 0], [2.0, 750], [3.6, 1650], [5.0, 2300]]
  const cuon = (t) => moc(t, CUON)
  const HOP_X = 3060, K_X = 270, K_Y = 930
  const dauMeo = (x, y, m, k = 1) => `<g transform="translate(${f(x)} ${f(y)}) rotate(90) scale(${k})" fill="${m}"><ellipse cx="0" cy="7" rx="14" ry="12"/>${[[-17, -8], [-6, -17], [7, -17], [18, -8]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="6.5"/>`).join('')}</g>`
  const nhaPho = (x, w, h, m, mai) => hop(x, 860 - h, x + w, 860, 8, m, 'stroke="#fffdf6" stroke-width="7"') + mien(`M${x - 18} ${860 - h}L${x + w / 2} ${860 - h - 90}L${x + w + 18} ${860 - h}Z`, mai, 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + hop(x + 30, 860 - h + 46, x + 92, 860 - h + 112, 8, '#fff1b0') + hop(x + w - 92, 860 - h + 46, x + w - 30, 860 - h + 112, 8, '#fff1b0') + hop(x + w / 2 - 36, 746, x + w / 2 + 36, 860, 10, '#7d4f28')
  const bui = (x, m = '#5f9347') => cham(x, 830, 46, m) + cham(x + 52, 812, 60, m) + cham(x + 108, 834, 44, m)
  const THE_GIOI = () => {
    // Đường phố.
    let s = hop(-40, -20, 1100, 860, 0, '#cfe8f2') + nhaPho(40, 250, 330, '#f0c66a', '#b5503c') + nhaPho(360, 280, 420, '#9fc0b4', '#8a5a34') + nhaPho(720, 260, 290, '#e3a36f', '#3b8279') + hop(-40, 860, 1100, 1044, 0, '#aaa59c') + net('M-20 864H1100', '#fffdf6', 14) + net('M0 1000h90M220 1000h90M440 1000h90M660 1000h90M880 1000h90', '#fffdf6', 16)
    // Sân cỏ.
    s += hop(1100, -20, 1950, 860, 0, '#dff0d0') + [0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => mien(`M${1130 + i * 94} 860V650L${1152 + i * 94} 622L${1174 + i * 94} 650V860Z`, '#fffdf6', 'stroke="#b9a889" stroke-width="5"')).join('') + net('M1110 710H1940M1110 800H1940', '#e7ddc6', 20) + bui(1180) + bui(1600, '#4f8a3c') + hop(1100, 860, 1950, 1044, 0, '#97c466') + net('M1100 864H1950', '#6f9e48', 14)
    s += [[1250, 990], [1420, 880], [1760, 996], [1900, 884]].map(([x, y]) => net(`M${x - 14} ${y - 18}L${x} ${y}L${x + 2} ${y - 26}M${x} ${y}L${x + 18} ${y - 16}`, '#5f9347', 7)).join('')
    // Hành lang.
    s += hop(1950, -20, 3420, 860, 0, '#ead9bb') + hop(1950, 700, 3420, 860, 0, '#c9a878') + net('M1950 700H3420', '#8a5a34', 12) + [2060, 2500, 2940].map((x) => hop(x, 270, x + 230, 860, 14, '#8a5a34', 'stroke="#fffdf6" stroke-width="8"') + hop(x + 36, 320, x + 194, 520, 10, '#a8703c') + hop(x + 36, 560, x + 194, 800, 10, '#a8703c') + cham(x + 190, 560, 17, '#e6b23a')).join('') + [2390, 2830].map((x) => hop(x - 50, 330, x + 50, 430, 8, '#fffdf6', 'stroke="#8a5a34" stroke-width="10"') + mien(`M${x - 40} 420L${x - 10} 376L${x + 12} 404L${x + 24} 390L${x + 42} 420Z`, '#5f9347')).join('') + hop(1950, 860, 3420, 1044, 0, '#a8703c') + net('M1950 864H3420M1950 950H3420', '#7d4f28', 9)
    return s + hop(1932, -20, 1968, 860, 0, '#8a5a34') + hop(1082, 600, 1118, 860, 6, '#8a5a34')
  }
  CANH.究 = {
    lon: 1, dat: K_Y, D: 8.6,
    vai: { muc: { ai: 'muctinh', x: K_X, lon: 3.2, them: ['mieng 0 cuoi 3.0 ngang 5.2 cuoi 5.9 o 6.5 cuoito 8.6'] }, meo: { ai: 'conmeo', x: 760, y: 950, lon: 2.1, rieng: 1 } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, c = the.meo, di = khoang(ta, 0.45, 5.15, 0.2)
      anTay(p, 'T'); anTay(p, 'P')
      chanChay(p, cuon(ta) / 170, di)
      p.dy -= (9 * Math.abs(S((cuon(ta) * PI) / 180)) * di) / 3.2
      p.rot += 7 * di + 6 * khoang(ta, 5.3, 6.0, 0.2)
      p.gx = 1; p.gy = 0.8
      if (ta > 5.2) p.gy = -0.2
      if (ta > 5.9 && ta < 6.4) { p.mat = 'hoang'; p.q += 0.2 * rung(ta, 5.9, 16, 5); p.rot -= 10 * khoang(ta, 5.9, 6.4, 0.12) }
      if (ta > 7.2) p.mat = 'vui'
      c.dat = 0; c.hien = ta < 5.85 ? 0.001 : 1; c.dy += tron(0, -112, nay((ta - 5.9) / 0.4)) / 2.1
      if (ta > 6.4) { c.mat = 'vui'; c.rot += 5 * S((ta - 6.4) * 7) }
    },
    dung(x) {
      const sau = lop(x, x.sau), Mm = x.vai.muc.m, Mc = x.vai.meo.m, ao = lop(x), thung = lop(x), T = tuTua(x), kinh = lop(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, s0 = cuon(ta), liem = muot((ta - 6.35) / 0.4)
        // Kính lúp: rà dưới đất, rồi giơ lên cho mèo liếm.
        const [ix, iy] = [tron(555, 622, liem), tron(900, 752, liem) + 6 * S(ta * 9) * khoang(ta, 0.6, 5.0, 0.3)]
        let s = `<g transform="translate(${f(-s0)} 0)">${THE_GIOI()}`
        // Dấu chân nối một mạch tới hộp; soi tới đâu đỏ tới đó.
        for (let X = 420, i = 0; X <= HOP_X - 120; X += 92, i++) {
          const Y = i % 2 ? 968 : 926, roi = X < s0 + 650
          s += (roi ? dauMeo(X, Y, '#fffdf6', 1.4) : '') + dauMeo(X, Y, roi ? M.son : '#4a3a30', roi ? 1.12 : 1.15)
        }
        sau(mo(h, s + '</g>'))
        // Mũ thám tử và áo khoác.
        const mu = mien('M-25-93Q-27-124 0-126Q27-124 25-93Z', '#a8703c', 'stroke="#fffdf6" stroke-width="2.4"') + net('M-13-118Q-16-104-15-94M13-118Q16-104 15-94M0-125V-94M-23-108Q0-113 23-108', '#7d4f28', 2) + mien('M-37-90Q-22-100 0-99Q22-100 37-90Q38-84 30-84Q0-93-30-84Q-38-84-37-90Z', '#8a5a34', 'stroke="#fffdf6" stroke-width="2"') + cham(0, -127, 4.5, '#7d4f28', 'stroke="#fffdf6" stroke-width="1.6"')
        const khoac = mien('M-31-35Q0-28 31-35L40-7Q0 2-40-7Z', '#c49a5c', 'stroke="#fffdf6" stroke-width="2.4" stroke-linejoin="round"') + mien('M-15-33L0-19L15-33L8-36L0-30L-8-36Z', '#e0bd80', 'stroke="#8a5a34" stroke-width="1.4"') + net('M-35-16Q0-9 35-16', '#7d4f28', 4) + cham(0, -12.5, 3, '#e6b23a') + cham(0, -6, 2, '#7d4f28')
        ao(mo(h, theo(Mm, p, mu + khoac)))
        // Hộp giấy cuối đường.
        const hx = HOP_X - s0, mo_ = muot((ta - 5.55) / 0.3), lac = 7 * rung(ta, 5.3, 28, 4)
        let b = ''
        if (hx < 1180) {
          const nap = (ben) => `<g transform="translate(${f(hx + ben * 128)} 770) rotate(${f(ben * tron(-90, 38, mo_))})">${mien(hopTron(-7, -126, 7, 6, 6), '#e0ad6c', 'stroke="#fffdf6" stroke-width="7"')}</g>`
          b = G(lac, 0, 0, 1, bong(hx, 952, 150, '#3a2a10', 0.3) + hop(hx - 128, 768, hx + 128, 952, 12, '#c98f55', 'stroke="#fffdf6" stroke-width="9"') + hop(hx - 26, 772, hx + 26, 846, 4, '#e8c48a') + net(`M${f(hx - 90)} 912h60M${f(hx + 34)} 912h56`, '#8a5a34', 9) + nap(-1) + nap(1))
        }
        thung(mo(h, b))
        // Tua cầm cán kính.
        const cx = ix - tron(112, 100, liem), cy = iy - tron(112, 40, liem)
        voi(T, Mm, p, [27, -30], [tron(440, 450, liem), tron(765, 880, liem)], [ix - (ix - cx) * 0.55, iy - (iy - cy) * 0.55], muot((ta - 0.2) / 0.3))
        let k = net(`M${f(cx)} ${f(cy)}L${f(cx + (ix - cx) * 0.4)} ${f(cy + (iy - cy) * 0.4)}`, '#fffdf6', 34) + net(`M${f(cx)} ${f(cy)}L${f(cx + (ix - cx) * 0.4)} ${f(cy + (iy - cy) * 0.4)}`, '#7d4f28', 22)
        k += cham(f(ix), f(iy), 80, '#dff3ee', 'opacity=".32"') + `<circle cx="${f(ix)}" cy="${f(iy)}" r="80" fill="none" stroke="#fffdf6" stroke-width="24"/><circle cx="${f(ix)}" cy="${f(iy)}" r="80" fill="none" stroke="#e6b23a" stroke-width="15"/>` + net(`M${f(ix - 56)} ${f(iy - 20)}Q${f(ix - 44)} ${f(iy - 50)} ${f(ix - 16)} ${f(iy - 58)}`, '#fffdf6', 10)
        kinh(mo(h, k))
        // Mèo con liếm kính.
        let o = ''
        if (ta > 6.7) {
          const [mx, my] = Mc.raSan(the.meo, [-3, -52]), n = Math.abs(S((ta - 6.7) * 5.5)), tx = tron(mx - 20, ix + 30, n), ty = tron(my + 4, iy - 14, n)
          o += net(`M${f(mx - 6)} ${f(my)}Q${f((mx + tx) / 2)} ${f(my + 26)} ${f(tx)} ${f(ty)}`, '#fffdf6', 38) + net(`M${f(mx - 6)} ${f(my)}Q${f((mx + tx) / 2)} ${f(my + 26)} ${f(tx)} ${f(ty)}`, '#ec7496', 26)
          if (ta > 7.0) o += giot(ix - 26, iy + 6, 0.9, '#bfe3f2')
        }
        o += toe(760, 660, (ta - 5.9) / 0.4, { n: 10, r: 110, d: 60, w: 13, mau: '#f2a81a', g0: 160, g1: 380 })
        o += toe(ix, iy, (ta - 5.2) / 0.3, { n: 8, r: 90, d: 46, w: 11, mau: '#fffdf6', g0: 180, g1: 360 })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 研: pha, rót, ghi chép ================= */
  const CX = 668, BAN = 800, BINH = [[-162, 0, 30], [-48, -262, 26], [-48, -370, 6], [-66, -374, 8], [-66, -398, 8], [66, -398, 8], [66, -374, 8], [48, -370, 6], [48, -262, 26], [162, 0, 30]]
  NHAN_VAT.coc43 = vat('Cốc tam giác', 330, 400, goc(BINH), { x: 40, y: -190, to: 0 }, () => [], { mau: { mau: '#d9eef0' } })
  const ongNghiem = (x, y, g, m, muc = 0.62) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)})">${mien('M-30-80H30V52Q30 82 0 82Q-30 82-30 52Z', '#e8f5f7', 'stroke="#fffdf6" stroke-width="14"')}${muc > 0.02 ? mien(`M-30 ${f(80 - 150 * muc)}H30V52Q30 82 0 82Q-30 82-30 52Z`, m) : ''}<path d="M-30-80V52Q-30 82 0 82Q30 82 30 52V-80" fill="none" stroke="#5d8894" stroke-width="8"/>${net('M-40-82H40', '#5d8894', 12)}${net('M-16-56V34', '#fffdf6', 7)}</g>`
  CANH.研 = {
    lon: 1, dat: 870, D: 8.4,
    vai: { coc: { ai: 'coc43', x: CX, y: BAN, lon: 1 }, muc: { ai: 'muctinh', x: 342, lon: 3.8, them: ['mieng 0 cuoi 1.8 o 3.0 cuoito 4.6 o 5.1 ha 5.9 cuoi 8.4 cuoi'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, c = the.coc
      anTay(p, 'T'); anTay(p, 'P'); c.dat = 0
      p.gx = 0.6; p.gy = -0.3
      if (ta > 3.3 && ta < 4.45) { p.gx = -0.6; p.gy = 0.2; p.rot += -5; if (ta < 3.8) p.mat = 'sao' }
      if (ta > 5.6) { p.gx = -0.6; p.gy = 0.3; p.rot += -5 }
      p.rot -= 14 * rung(ta, 5.0, 14, 3.5); p.q += 0.2 * rung(ta, 5.0, 18, 5)
      if (ta > 5.0 && ta < 5.6) p.mat = 'chat'
      c.q += 0.08 * rung(ta, 5.0, 20, 5) + 0.015 * S(ta * 30) * khoang(ta, 1.9, 3.1, 0.2)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.coc.m, defs = el(x.truoc, 'g'), id = maId('duoc'), sau = lop(x, x.sau), ruot = lop(x), ban = lop(x), ao = lop(x), so_ = lop(x), T = [tuTua(x), tuTua(x)], cam = lop(x), ve = lop(x)
      sua1(defs, `<clipPath id="${id}"><path d="${goc(BINH)}" transform="translate(0 -9) scale(.93 .97)"/></clipPath>`)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, c = the.coc
        sau(mo(h, nen('#d5e7e2') + net('M-20 200H1044M-20 420H1044M-20 620H1044M200-20V800M520-20V800M840-20V800', '#c0d8d2', 7) + hop(770, 250, 990, 282, 10, '#8a5a34') + ongNghiem(820, 190, 0, '#e2486a', 0.5).replace('<g ', '<g opacity=".8" ') + ongNghiem(930, 190, 0, '#3f7fb4', 0.7).replace('<g ', '<g opacity=".8" ')))
        // Nước trong cốc: vàng → lục → tím.
        const lv = muot((ta - 1.95) / 0.9), tm = muot((ta - 4.65) / 0.35), mau = tm > 0 ? pha('#4fae57', '#8a5bc8', tm) : pha('#f2c73a', '#4fae57', lv)
        const L = -118 - 22 * lv - 8 * tm, so2 = khoang(ta, 1.95, 3.3, 0.2) + khoang(ta, 4.65, 5.6, 0.2), q = 5 + 9 * so2
        let n = `<g clip-path="url(#${id})"><path d="M-180 ${f(L)}Q-90 ${f(L - q * S(ta * 9))} 0 ${f(L)}Q90 ${f(L + q * S(ta * 9))} 180 ${f(L)}V20H-180Z" fill="${mau}"/>`
        if (so2 > 0.05) {
          n += `<path d="M-70-50Q-30-100 30-70Q70-44 30-30Q-4-24 4-52" fill="none" stroke="#fffdf6" stroke-width="10" stroke-linecap="round" opacity="${r2(so2 * 0.7)}" transform="rotate(${f(12 * S(ta * 8))} 0 -60)"/>`
          for (let i = 0; i < 9; i++) { const u = (ta * 1.6 + i / 9) % 1; n += cham(f(((i * 67) % 210) - 105), f(-14 + (L + 14) * u), f(7 + (i % 3) * 4), 'none', `stroke="#fffdf6" stroke-width="5" opacity="${r2(so2)}"`) }
        }
        n += '</g>' + net('M-122-30L-60-160', '#fffdf6', 14) + `<path d="${goc(BINH)}" fill="none" stroke="#5d8894" stroke-width="10" stroke-linejoin="round"/>` + net('M-6-60h34M6-95h26', '#5d8894', 6)
        n += mien(hopTron(-66, -224, 66, -156, 30), '#fffdf6') + mat2(0, -190, 31, 24, { gx: ta > 3.2 && ta < 4.4 ? -1 : -0.6, gy: ta > 1.7 && ta < 3.1 ? -1 : 0.1, kieu: ta > 4.98 && ta < 5.7 ? 'nham' : ta > 3.0 && ta < 3.6 ? 'vui' : chop(ta) })
        ruot(mo(h, theo(Mc, c, n)))
        ban(mo(h, hop(-20, BAN, 1044, 838, 6, '#c98f55', 'stroke="#fffdf6" stroke-width="7"') + hop(-20, 838, 1044, 1044, 0, '#a8703c') + net('M40 880V1044M990 880V1044', '#7d4f28', 30) + bong(CX, BAN, 180 * muot(ta / 0.5), '#3a2a10', 0.25)))
        // Áo trắng, kính bảo hộ, mặt lem.
        const gx = p.gx * 6.8, gy = p.gy * 6.4, lem = muot((ta - 5.05) / 0.2)
        let a = mien('M-31-35Q0-27 31-35L37-6Q0 2-37-6Z', '#fffdf6', 'stroke="#8d9aa0" stroke-width="2" stroke-linejoin="round"') + mien('M-13-33L0-13L13-33L7-36L0-24L-7-36Z', '#cfe0e6', 'stroke="#8d9aa0" stroke-width="1.4"') + cham(3, -9, 1.8, '#8d9aa0') + net('M17-20h9', '#8d9aa0', 1.6) + net('M20-24v7', M.son, 1.8)
        if (lem > 0.02) a += `<g opacity="${r2(lem * 0.95)}"><path fill="#8d7f98" fill-rule="evenodd" d="M-30-55Q-34-72-17-69Q-8-80 4-70Q22-78 27-64Q36-52 24-46Q12-42 3-47Q-8-40-20-45Q-34-44-30-55ZM${f(-12.5 + gx - 13.5)} ${f(-52 + gy)}a13.5 13.5 0 1 0 27 0a13.5 13.5 0 1 0-27 0ZM${f(12.5 + gx - 13.5)} ${f(-52 + gy)}a13.5 13.5 0 1 0 27 0a13.5 13.5 0 1 0-27 0Z"/><ellipse cx="-13" cy="-92" rx="10" ry="7" fill="#8d7f98"/><ellipse cx="14" cy="-84" rx="7" ry="5" fill="#8d7f98"/></g>`
        a += net(`M${f(-24 + gx)} ${f(-52 + gy)}L-35-56M${f(24 + gx)} ${f(-52 + gy)}L35-56`, '#2f8fb0', 3.6)
        for (const b of [-1, 1]) a += cham(f(b * 12.8 + gx), f(-52 + gy), 10.6, '#8fd6ee', 'fill-opacity=".14" stroke="#fffdf6" stroke-width="3.8"') + cham(f(b * 12.8 + gx), f(-52 + gy), 10.6, 'none', 'stroke="#2f8fb0" stroke-width="2.2"')
        a += net(`M${f(-1.5 + gx)} ${f(-54 + gy)}Q${f(gx)} ${f(-56 + gy)} ${f(1.5 + gx)} ${f(-54 + gy)}`, '#2f8fb0', 2.8)
        ao(mo(h, theo(Mm, p, a)))
        // Sổ ghi trên bàn.
        const dong = [3.45, 3.75, 4.05].map((t) => kep((ta - t) / 0.28)), them_ = [6.0, 6.7, 7.4].map((t) => kep((ta - t) / 0.55))
        let so2_ = hop(16, 552, 180, 800, 12, '#fffdf6', 'stroke="#8a5a34" stroke-width="9"') + [0, 1, 2, 3, 4].map((i) => cham(34 + i * 32, 552, 8, '#8a5a34')).join('')
        dong.forEach((u, i) => { if (u > 0) so2_ += net(`M36 ${600 + i * 40}h${f(120 * u)}`, '#4a3a30', 10) })
        const tich = muot((ta - 4.3) / 0.15)
        if (tich > 0) so2_ += net(`M44 ${732}l22 24l${f(46 * tich)} ${f(-44 * tich)}`, '#2fa85a', 16)
        them_.forEach((u, i) => { if (u > 0) so2_ += net(`M${i === 0 ? 118 : 36} ${i === 0 ? 744 : 746 + i * 22}h${f((i === 0 ? 40 : 120) * u)}`, '#4a3a30', 9) })
        so_(mo(h, so2_))
        // Tua trái cầm bút.
        const viet = (ta > 3.4 && ta < 4.55) || ta > 5.9
        let bx = 156, by = 780
        if (ta > 3.4 && ta < 4.3) { const i = Math.min(2, Math.floor((ta - 3.45) / 0.3)); bx = 36 + 120 * dong[Math.max(0, i)]; by = 600 + Math.max(0, i) * 40 }
        else if (ta >= 4.3 && ta < 4.55) { bx = 66 + 46 * tich; by = 756 - 44 * tich }
        else if (ta > 5.9) { const i = ta < 6.65 ? 0 : ta < 7.35 ? 1 : 2; bx = (i === 0 ? 118 : 36) + (i === 0 ? 40 : 120) * them_[i]; by = i === 0 ? 744 : 746 + i * 22 }
        if (viet) by += 4 * S(ta * 40)
        const but = muot((ta - 3.1) / 0.3)
        voi(T[0], Mm, p, [-28, -20], [176, 858], [bx + 36, by - 15], but)
        let cm = but > 0.5 ? net(`M${f(bx)} ${f(by)}l66-28`, '#fffdf6', 26) + net(`M${f(bx + 12)} ${f(by - 5)}l54-23`, '#e0362a', 16) + net(`M${f(bx)} ${f(by)}l12-5`, '#4a3a30', 9) : ''
        // Tua phải cầm ống nghiệm xanh, rồi ống nhỏ giọt đỏ.
        const rot = muot((ta - 1.6) / 0.35) * (1 - muot((ta - 3.0) / 0.3)), doi = ta > 3.6, len_ = muot((ta - 4.0) / 0.45) * (1 - muot((ta - 5.0) / 0.2))
        let X = tron(502, 590, rot), Y = tron(560, 352, rot), g = tron(8, 112, rot)
        if (ta > 1.95 && ta < 2.95) X += 2 * S(ta * 30)
        const vao = muot((ta - 0.45) / 0.3) * (doi ? muot((ta - 4.0) / 0.2) * (1 - muot((ta - 5.05) / 0.2)) : 1 - muot((ta - 3.3) / 0.25))
        if (doi) { X = tron(500, 604, len_); Y = tron(560, 316, len_); g = tron(8, 140, len_) }
        const rad_ = rad(g), huong = [S(rad_), -C(rad_)]
        voi(T[1], Mm, p, [21, -38], [tron(560, 470, rot + len_), tron(820, 560, rot + len_)], [X + huong[0] * 30, Y + huong[1] * 30], vao)
        if (vao > 0.6) cm += G(X, Y, 0, doi ? 0.82 : 1, ongNghiem(0, 0, g, doi ? '#e2321f' : '#4fae57', doi ? 0.6 : 0.62 - 0.55 * muot((ta - 2.0) / 0.9)))
        cam(mo(h, cm))
        // Dòng rót, giọt đỏ, "bùm" khói tím, bụi than.
        let o = ''
        if (ta > 1.95 && ta < 2.95) { const [ax, ay] = [X + huong[0] * 86 - 10, Y + huong[1] * 86 + 16]; o += net(`M${f(ax)} ${f(ay)}Q${f(CX - 6)} ${f(ay + 6)} ${CX - 4} ${f(BAN + L)}`, '#4fae57', 20) + net(`M${f(ax)} ${f(ay)}Q${f(CX - 6)} ${f(ay + 6)} ${CX - 4} ${f(BAN + L)}`, '#a8e6a0', 6) }
        for (const t of [4.5, 4.68, 4.86]) { const u = (ta - t) / 0.22; if (u > 0 && u < 1) o += giot(tron(X + huong[0] * 82, CX, u), tron(Y + huong[1] * 90, BAN + L, u * u), 1.2, '#e2321f') }
        if (ta > 5.0 && ta < 6.2) {
          const u = (ta - 5.0) / 1.2
          o += mo(1 - muot((u - 0.45) / 0.55), [[0, -60, 70], [-80, -20, 52], [78, -30, 56], [-40, -120, 50], [50, -130, 46], [-130, 40, 34]].map(([a_, b_, r]) => cham(f(CX + a_ * (0.5 + u)), f(400 + b_ * (0.5 + u * 1.3) - 60 * u), f(r * (0.5 + nay(u * 2.4) * 0.5 + u * 0.4)), '#a988d8', 'stroke="#fffdf6" stroke-width="9"')).join(''))
        }
        o += toe(CX, 390, (ta - 5.0) / 0.35, { n: 12, r: 120, d: 90, w: 16, mau: '#f2a81a' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 析: một tia trắng tách sáu màu ================= */
  const PX = 420, PY = 730, LK = [[-226, 0, 24], [0, -430, 30], [226, 0, 24]], TIA_Y = 520
  const VAO = [PX - 226 + (226 * (PY - TIA_Y)) / 430, TIA_Y], RA = [PX + 226 - (226 * (PY - TIA_Y)) / 430, TIA_Y]
  const SAU_MAU = ['#ef3b30', '#ff922b', '#ffd83b', '#43c463', '#3d8bf0', '#a266e0'], GOC_MAU = [-27.5, -16.5, -5.5, 5.5, 16.5, 27.5]
  NHAN_VAT.langkinh43 = vat('Khối lăng kính', 452, 430, goc(LK), { x: 50, y: -130, to: 0 }, () => [], { mau: { mau: '#9fd3e6' } })
  CANH.析 = {
    lon: 1, dat: 975, D: 8.2,
    vai: { kinh: { ai: 'langkinh43', x: PX, y: PY, lon: 1 }, muc: { ai: 'muctinh', x: 872, lon: 2.3, them: ['mieng 0 cuoi 1.9 o 3.0 cuoi 3.4 cuoito 5.6 cuoi 6.3 o 7.2 cuoito 8.2'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, k = the.kinh
      anTay(p, 'T'); anTay(p, 'P'); k.dat = 0; k.q += 0.035 * rung(ta, 1.6, 18, 5) + 0.035 * rung(ta, 7.2, 18, 5)
      p.gx = -1; p.gy = -0.6
      if (ta > 3.4 && ta < 5.6) p.gy = -1 + Math.floor((ta - 3.4) / 0.367) * 0.24
      if (ta > 1.9 && ta < 3.0) p.mat = 'sao'
      if (ta > 7.3) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mk = x.vai.kinh.m, sau = lop(x, x.sau), trong = lop(x), T = [tuTua(x), tuTua(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, k = the.kinh
        // Sáng tắt theo tấm che.
        const che = ta > 6.18 && ta < 7.05, sang = che ? 0 : ta < 7.05 ? 1 : muot((ta - 7.05) / 0.3)
        const chon = ta > 3.4 && ta < 5.6 ? Math.min(5, Math.floor((ta - 3.4) / 0.367)) : -1
        const den = che ? VAO[0] : tron(-30, VAO[0], muot((ta - 0.8) / 0.75)), dau = che ? 205 : -30
        let s = nen('#1e2233') + hop(-20, 975, 1044, 1044, 0, '#2c3150') + net('M-20 975H1044', '#454c74', 8)
        const tia = (x0, x1) => net(`M${f(x0)} ${TIA_Y + 40 * (1 - (x0 + 30) / (VAO[0] + 30))}L${f(x1)} ${f(TIA_Y + 40 * (1 - (x1 + 30) / (VAO[0] + 30)))}`, '#fffdf6', 26)
        if (ta > 0.8) s += che ? tia(-30, 168) : tia(-30, den)
        // Sáu dải rời nhau, mở dần.
        const mo_ = muot((ta - 1.75) / 0.95)
        if (mo_ > 0 && sang > 0) GOC_MAU.forEach((g, i) => {
          const a = rad(g * (0.18 + 0.82 * mo_)), dai = 640 * muot((ta - 1.75) / 0.45), to = chon === i, w = rad(to ? 5 : 3.5)
          const [x0, y0] = [RA[0] - 6, RA[1] + (i - 2.5) * 7]
          const d = `M${f(x0)} ${f(y0 - 3)}L${f(x0 + C(a - w) * dai)} ${f(y0 + S(a - w) * dai)}L${f(x0 + C(a + w) * dai)} ${f(y0 + S(a + w) * dai)}L${f(x0)} ${f(y0 + 3)}Z`
          s += `<path d="${d}" fill="${SAU_MAU[i]}" opacity="${r2(sang * (chon < 0 || to ? 1 : 0.22))}"${to ? ' stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"' : ''}/>`
        })
        sau(mo(h, s))
        // Trong khối: tia toả, bóng thuỷ tinh, mắt.
        const L = (x_, y_) => `${f(x_ - PX)} ${f(y_ - PY)}`
        let n = ''
        if (ta > 1.55 && sang > 0) n += `<path d="M${L(VAO[0], VAO[1])}L${L(RA[0], RA[1] - 26)}L${L(RA[0], RA[1] + 26)}Z" fill="#fffdf6" opacity="${r2(0.75 * sang * muot((ta - 1.55) / 0.2))}"/>`
        n += `<path d="${goc(LK)}" fill="none" stroke="#eafaff" stroke-width="14" stroke-linejoin="round"/>` + net('M-166-34L-14-322', '#fffdf6', 16) + net('M26-340L60-276', '#fffdf6', 10) + net('M-120-20H130', '#e4f6fc', 9)
        n += mien(hopTron(-98, -170, 98, -86, 40), '#fffdf6') + mat2(0, -128, 46, 30, { gx: che ? 0 : ta < 1.6 ? -1 : 1, gy: che ? 0 : chon >= 0 ? -0.8 + chon * 0.3 : 0, kieu: che ? 'nham' : ta > 7.3 ? 'vui' : chop(ta) })
        trong(mo(h, theo(Mk, k, n)))
        // Tua phải chỉ từng dải, chạy dọc mép phải.
        const chi = muot((ta - 3.15) / 0.25) * (1 - muot((ta - 5.65) / 0.3))
        const i = Math.max(0, chon), a = rad(GOC_MAU[i]), xa = 744, dich = [xa, RA[1] + (i - 2.5) * 7 + Math.tan(a) * (xa - RA[0])]
        const truoc_ = [xa, RA[1] + (Math.max(0, i - 1) - 2.5) * 7 + Math.tan(rad(GOC_MAU[Math.max(0, i - 1)])) * (xa - RA[0])]
        const tip = chon < 0 ? (ta < 4 ? [xa, truoc_[1]] : [xa, dich[1]]) : tron2(truoc_, dich, muot((ta - 3.4 - i * 0.367) / 0.14))
        voi(T[0], Mm, p, [-21, -36], [690, 850], tip, chi)
        // Tua trái luồn dưới khối, giơ tấm bìa chắn tia.
        const u = muot((ta - 5.9) / 0.28) * (1 - muot((ta - 6.95) / 0.3))
        const bia = [tron(560, 186, u), tron(900, TIA_Y + 6, u) + 110 * S(PI * u)]
        voi(T[1], Mm, p, [-21, -36], [tron(700, 120, u), tron(960, 990, u)], [bia[0] + 2, bia[1] - 40], muot((ta - 5.75) / 0.2) * (1 - muot((ta - 7.25) / 0.2)))
        let o = ''
        if (u > 0.3) o += G(bia[0], bia[1], -6, 1, mien(hopTron(-36, -90, 36, 90, 12), '#c98f55', 'stroke="#fffdf6" stroke-width="10"') + net('M-16-56V56', '#a8703c', 9))
        o += toe(VAO[0], VAO[1], (ta - 1.55) / 0.3, { n: 8, r: 24, d: 50, w: 11, mau: '#fffdf6' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 检: soi hành lý ================= */
  const MX = 450, BT = 812, VALI = [[0.6, '#e0802e', '#a94f22'], [2.4, '#3f7fb4', '#285a86'], [4.2, '#4f9e57', '#356e3b']]
  const MAY = [[-160, 0, 16], [-160, -300, 46], [160, -300, 46], [160, 0, 16]]
  NHAN_VAT.mayso43 = vat('Máy soi hành lý', 320, 300, goc(MAY), { x: 50, y: -240, to: 0 }, () => [], { mau: { mau: '#8fa3ad' } })
  const vien_ = (d, w = 9) => `<path d="${d}" fill="#7fe3f5" fill-opacity=".28" stroke="#c8f7ff" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
  const HINH_SOI = [
    // Áo và giày.
    () => vien_('M-160-84L-112-116Q-90-92-68-116L-20-84L-42-48L-58-58V72H-122V-58L-138-48Z') + vien_('M30 2H84Q90 40 138 44Q164 50 160 78H30Z') + vien_('M60-86H106Q110-52 152-46Q178-40 174-14H60Z'),
    // Máy ảnh và sách.
    () => vien_(hopTron(-166, -46, -14, 66, 16)) + vien_(hopTron(-132, -76, -80, -46, 6)) + vien_('M-90-26a36 36 0 1 0 0.100 0Z') + vien_('M-90-6a16 16 0 1 0 0.100 0Z', 6) + vien_(hopTron(30, -84, 76, 76, 6)) + vien_(hopTron(80, -60, 120, 76, 6)) + vien_('M128-48L166-58L190 70L152 78Z') + vien_('M40-54h26M90-30h20M40 46h26', 6),
    // Con vịt cao su to đùng.
    (g, nham) => vien_('M-150 20Q-160 112-20 116Q140 118 164-6Q120 26 76 4Q108-24 100-66Q86-118 24-112Q-38-104-32-38Q-32-12-18 4Q-90 30-150 20Z', 11) + vien_('M-26-62Q-84-66-96-42Q-66-20-28-34Z') + vien_('M-20 52Q40 92 90 44', 8) + (nham ? net('M14-66q18 14 36 0', '#c8f7ff', 9) : cham(32, -68, 20, '#fffdf6') + cham(28, -68, 10, '#123f63')),
  ]
  CANH.检 = {
    lon: 1, dat: 968, D: 8.4,
    vai: { may: { ai: 'mayso43', x: MX, y: 862, lon: 1 }, muc: { ai: 'muctinh', x: 838, lon: 3.4, them: ['mieng 0 cuoi 4.9 ngang 5.5 o 6.2 cuoi 6.6 cuoito 8.4'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, m = the.may
      anTay(p, 'T'); anTay(p, 'P'); m.dat = 0
      p.gx = -1; p.gy = ta > 0.8 ? -0.9 : 0.2
      for (const t of [1.6, 3.4, 6.5]) { const n = khoang(ta, t, t + 0.55, 0.1); p.dy += (20 * Math.abs(S((ta - t) * 11)) * n) / 3.4; p.q -= 0.1 * Math.abs(S((ta - t) * 11)) * n }
      p.rot += -17 * khoang(ta, 4.95, 6.3, 0.25)
      if (ta > 5.5 && ta < 6.2) p.mat = 'hoang'
      if (ta > 6.6) p.mat = 'vui'
      for (const [t] of VALI) m.q += 0.035 * rung(ta, t + 0.15, 18, 6) * 1
      m.q += 0.004 * S(ta * 22)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mk = x.vai.may.m, defs = el(x.truoc, 'g'), id = maId('man'), sau = lop(x, x.sau), trong = lop(x), mu = lop(x), ve = lop(x)
      sua1(defs, `<clipPath id="${id}"><rect x="218" y="106" width="464" height="330" rx="18"/></clipPath>`)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, m = the.may
        let s = nen('#e6ddcc') + net('M-20 300H1044', '#d3c7ae', 10) + hop(-20, 968, 1044, 1044, 0, '#b39c7a') + bong(MX, 968, 260 * muot(ta / 0.5), '#3a2a10', 0.25) + bong(838, 968, 150 * muot(ta / 0.5), '#3a2a10', 0.25)
        // Băng chuyền.
        s += hop(-20, BT, 772, BT + 50, 18, '#4a4a52', 'stroke="#fffdf6" stroke-width="7"') + hop(40, BT + 50, 70, 968, 4, '#6f6a62') + hop(680, BT + 50, 710, 968, 4, '#6f6a62')
        for (let X = -40; X < 750; X += 74) { const q = ((X + ta * 90) % 790) - 30; if (q > -10 && q < 750) s += cham(f(q), BT + 25, 12, '#9a9aa4') }
        // Ba vali ba màu đi qua máy.
        VALI.forEach(([t, mau, dam], i) => {
          const ra = i === 2 ? 6.9 : t + 1.0
          const X = ta < ra ? moc(ta, [[t - 0.75, -110], [t - 0.15, 160], [t + 0.35, MX]]) : moc(ta, [[ra, MX], [ra + 0.55, 700], [ra + 1.2, 1150]])
          if (ta < t - 0.75 || X > 1140) return
          s += `<g transform="translate(${f(X)} ${BT})">` + net('M-30-148V-172H30V-148', '#6f6a62', 13) + hop(-82, -150, 82, -4, 22, mau, 'stroke="#fffdf6" stroke-width="8"') + net('M-50-146V-8M50-146V-8', dam, 12) + mat2(0, -86, 24, 16, { gx: 1, kieu: chop(ta, i) }) + net('M-14-48Q0-36 14-48', M.muc, 7) + '</g>'
        })
        // Màn hình to phía trên.
        const i = ta < 0.85 ? -1 : ta < 2.65 ? 0 : ta < 4.45 ? 1 : 2, doi = i < 0 ? 0 : muot((ta - [0.85, 2.65, 4.45][i]) / 0.3)
        s += hop(MX - 24, 450, MX + 24, 570, 4, '#4a4a52') + hop(192, 80, 708, 462, 30, '#2d2f38', 'stroke="#fffdf6" stroke-width="10"') + hop(218, 106, 682, 436, 18, '#164a70')
        let n = [200, 280, 360].map((y) => net(`M218 ${y}H682`, '#215d88', 4)).join('') + [310, 410, 510, 610].map((X) => net(`M${X} 106V436`, '#215d88', 4)).join('')
        if (i >= 0) n += `<g transform="translate(${f(MX + 90 * (1 - doi))} 272)" opacity="${r2(doi)}">${HINH_SOI[i](0, (ta > 5.45 && ta < 5.62) || (ta > 5.78 && ta < 5.95))}</g>`
        const quet = (ta * 0.9) % 1
        n += net(`M218 ${f(106 + 330 * quet)}H682`, '#7fe3f5', 5)
        s += `<g clip-path="url(#${id})">${n}</g>`
        sau(mo(h, s))
        // Mặt máy: rèm cửa hầm, đèn, mắt.
        let k = mien(hopTron(-126, -190, 126, -44, 18), '#23252c', 'stroke="#fffdf6" stroke-width="8"')
        for (let j = 0; j < 6; j++) { const lac = 10 * [0, 1, 2].reduce((a, q) => a + rung(ta, VALI[q][0] - 0.05 + j * 0.03, 16, 4), 0); k += `<path d="M${-118 + j * 40} -180h34v${f(126 - Math.abs(lac))}q-17 12-34 0Z" fill="#5a5f6b" transform="rotate(${f(lac)} ${-101 + j * 40} -180)"/>` }
        k += hop(-154, -26, 154, -8, 6, '#6c7f89') + cham(-128, -230, 12, ta % 0.8 < 0.4 ? '#ffd23c' : '#b59a3a') + cham(128, -230, 12, '#43c463')
        k += mien(hopTron(-92, -276, 92, -198, 36), '#fffdf6') + mat2(0, -237, 42, 28, { gx: ta < 4.2 ? 0 : 0.4, gy: -0.8, kieu: ta > 6.7 ? 'vui' : chop(ta, 0.7) })
        trong(mo(h, theo(Mk, m, k)))
        // Mũ và áo nhân viên.
        mu(mo(h, theo(Mm, p, mien('M-31-35Q0-28 31-35L37-7Q0 1-37-7Z', '#3f6fa8', 'stroke="#fffdf6" stroke-width="2.4" stroke-linejoin="round"') + mien('M-9-33L0-20L9-33Z', '#fffdf6') + mien('M13-27h13v9l-6.500 4l-6.500-4Z', '#f2b632') + mien('M-26-92Q-28-122 0-123Q28-122 26-92Z', '#2f5a8c', 'stroke="#fffdf6" stroke-width="2.4"') + mien('M-35-88Q0-101 35-88Q22-83 0-86Q-22-83-35-88Z', '#1d3a5c', 'stroke="#fffdf6" stroke-width="2"') + cham(0, -108, 6, '#f2b632', 'stroke="#fffdf6" stroke-width="1.6"'))))
        let o = ''
        for (const [t, tat] of [[1.6, 2.55], [3.4, 4.35], [6.55, 9]]) if (ta > t && ta < tat) o += tichXanh(666, 130, nay((ta - t) / 0.3) * 0.72) + toe(666, 130, (ta - t) / 0.35, { n: 10, r: 80, d: 48, w: 11, mau: '#2fa85a' })
        ve(mo(h, o))
      }
    },
  }

  /* ================= 验: đèn tím thử thật giả ================= */
  const TIEN_Y = 762, DEN_X = 556
  const TO = [[-236, 0, 14], [-236, -266, 14], [236, -266, 14], [236, 0, 14]]
  const toTien = () => mien(hopTron(-214, -244, 214, -22, 10), '#d8efd0', 'stroke="#4f8a5a" stroke-width="7"') + [[-182, -218], [182, -48]].map(([X, Y]) => cham(X, Y, 24, '#4f8a5a') + so(X, Y, '100', 24, '#fffdf6')).join('') + net('M-120-222H150M-196-44H110', '#8cc095', 7) + net('M150-192q20 26 0 52t0 52M182-192q20 26 0 52t0 52', '#8cc095', 6)
  NHAN_VAT.tien43 = vat('Tờ tiền', 472, 266, goc(TO), { giua: -100, x: 42, y: -158, to: 0 }, () => [{ lop: 'than', thu: 0, goc: [0, -130], ve: toTien() }], { mau: { mau: '#bfe3b4' } })
  const hinhMuc = (m) => `<path d="M0-66C34-46 44-30 30-18Q34 6 30 26C42 34 40 56 28 56Q22 56 20 36L14 38Q14 66 5 66Q-2 66 0 40L-6 40Q-6 68-14 66Q-22 64-18 34L-24 32Q-26 54-33 52Q-44 48-30 24Q-34 4-30-18C-44-30-34-46 0-66Z" fill="${m}"/>` + cham(-11, -2, 7, '#2f8a78') + cham(11, -2, 7, '#2f8a78')
  CANH.验 = {
    lon: 1, dat: 930, D: 8.4,
    vai: { to: { ai: 'tien43', x: DEN_X, y: TIEN_Y, lon: 1 }, muc: { ai: 'muctinh', x: 150, y: 826, lon: 3.4, them: ['mieng 0 cuoi 1.4 o 1.8 cuoito 2.6 cuoi 3.4 ngang 4.0 o 4.8 bi 5.6 o 6.2 ha 7.2 cuoito 8.4'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, a = the.to
      anTay(p, 'T'); anTay(p, 'P'); a.dat = 0
      const dat = muot((ta - 0.6) / 0.55)
      a.dy += -74 * S(PI * dat); a.rot += -7 * S(PI * dat); a.q += 0.08 * rung(ta, 1.15, 18, 6) + 0.07 * rung(ta, 2.62, 20, 7)
      // Tờ một trượt ra phải, rồi tờ hai (trông y hệt) rơi xuống từ trên.
      if (ta < 3.25) a.dx += 900 * muot((ta - 3.0) / 0.25)
      else a.dy += -900 * (1 - muot((ta - 3.25) / 0.25))
      a.q += 0.1 * rung(ta, 3.5, 18, 6) + 0.07 * rung(ta, 4.82, 20, 7)
      if (ta > 4.1 && ta < 4.8) a.rot += 1.6 * S(ta * 34)
      p.gx = 0.45; p.gy = -0.2
      if (ta > 1.9 && ta < 2.9) p.mat = 'sao'
      if (ta > 2.55 && ta < 2.9) p.mat = 'vui'
      if (ta > 4.1 && ta < 4.8) p.mat = 'hoang'
      if (ta > 4.8 && ta < 5.6) p.mat = 'chat'
      if (ta > 6.3) p.mat = 'vui'
      for (const t of [2.6, 4.8]) { p.q += 0.14 * rung(ta, t, 18, 6); p.rot += 8 * khoang(ta, t - 0.4, t + 0.15, 0.15) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Ma = x.vai.to.m, sau = lop(x, x.sau), mat = lop(x), ban = lop(x), T = tuTua(x), dau = lop(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const bat = (ta > 1.4 && ta < 2.95) || ta > 4.0
        let s = nen(bat ? '#3a2f58' : '#e9e0f0') + net(`M${DEN_X}-20V150`, '#4a4458', 14) + mien(`M${DEN_X - 112} 236Q${DEN_X - 104} 140 ${DEN_X} 136Q${DEN_X + 104} 140 ${DEN_X + 112} 236Z`, '#6a4a9c', 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"') + hop(DEN_X - 74, 232, DEN_X + 74, 264, 16, bat ? '#e9b8ff' : '#8d7ca8', 'stroke="#fffdf6" stroke-width="6"')
        if (bat) s += `<path d="M${DEN_X - 74} 264L${DEN_X - 300} 790H${DEN_X + 300}L${DEN_X + 74} 264Z" fill="#b06cf0" opacity=".38"/>`
        sau(mo(h, s))
        // Mặt trên mỗi tờ: hình chìm, mắt, ria, miệng.
        {
          const i = ta < 3.25 ? 0 : 1
          let n = ''
          if (bat) n += mien(hopTron(-236, -266, 236, 0, 14), '#8e4fd8', 'opacity=".22"')
          const chim = i === 0 ? muot((ta - 1.75) / 0.4) : 0
          if (i === 0 && chim > 0 && ta < 2.95) n += `<g transform="translate(88 -130)" opacity="${r2(chim)}">${cham(0, 0, f(94 + 6 * S(ta * 7)), '#d8fff4', 'opacity=".75"')}${hinhMuc('#35c2a4')}</g>`
          else n += cham(88, -130, 74, bat ? '#cdb8ee' : '#e8f5e0', 'stroke="#8cc095" stroke-width="5" stroke-dasharray="14 12"')
          const gia = i === 1, lo = gia && ta > 4.1
          const kieu = lo ? (ta > 4.85 ? 'nham' : 'tron') : (!gia && ta > 2.0 && ta < 3.0) ? 'vui' : chop(ta, i * 0.9)
          n += mat2(-100, -158, 42, 26, { gx: lo ? (ta % 0.6 < 0.3 ? -1 : 1) : gia ? 0.2 : -0.8, gy: ta > 1.2 && ta < 1.8 ? -1 : 0, kieu })
          // Miệng cười; bị soi thì cười gượng.
          n += lo ? (ta > 5.75 ? E(-100, -70, 19, 15, M.muc) : mien(hopTron(-144, -82, -56, -56, 12), '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + net('M-122-82v26M-100-82v26M-78-82v26', M.muc, 4)) : net('M-124-78Q-100-54-76-78', M.muc, 8)
          const rot = gia ? muot((ta - 5.65) / 0.65) : 0
          const ria = mien('M0-6C16-22 34-18 44-6Q54 4 64-6Q62 18 40 18Q14 18 0 4Q-14 18-40 18Q-62 18-64-6Q-54 4-44-6C-34-18-16-22 0-6Z', '#4a2c1c', 'stroke="#fffdf6" stroke-width="5" stroke-linejoin="round"')
          n += `<g transform="translate(${f(-100 - 62 * rot)} ${f(-108 + 80 * rot * rot - 44 * S(PI * rot))}) rotate(${f(200 * rot)})">${ria}</g>`
          if (lo) n += [[-188, -184], [-18, -200], [-186, -110]].map(([X, Y], j) => { const u = (ta * 1.3 + j / 3) % 1; return giot(X, Y + 44 * u, 1.25 * (1 - u * 0.4)) }).join('')
          // Dấu đóng.
          const tD = i === 0 ? 2.62 : 4.82
          if (ta > tD) n += `<g transform="translate(164 -196) rotate(-8) scale(${r2(tron(1.5, 0.64, muot((ta - tD) / 0.12)))})">${i === 0 ? tichXanh(0, 0, 1) : cham(0, 0, 92, M.son, 'stroke="#fffdf6" stroke-width="12"') + net('M-36-36L36 36M36-36L-36 36', '#fffdf6', 28)}</g>`
          mat(mo(h, theo(Ma, the.to, n)))
        }
        // Bàn.
        ban(mo(h, hop(-20, TIEN_Y, 1044, 806, 6, '#c98f55', 'stroke="#fffdf6" stroke-width="7"') + hop(-20, 806, 1044, 1044, 0, '#a8703c') + net('M40 850V1044M990 850V1044', '#7d4f28', 30) + bong(DEN_X, TIEN_Y, 250 * muot(ta / 0.5), '#3a2a10', 0.25)))
        // Tua: đặt tờ tiền xuống, rồi cầm con dấu đóng "cộp".
        let tip = [0, 0], ben = [330, 420], z = 0, cm = ''
        if (ta < 1.55) { const [ax, ay] = Ma.raSan(the.to, [-190, -266]); tip = [ax + 70, ay + 4]; ben = [345, 450]; z = muot((ta - 0.2) / 0.3) * (1 - muot((ta - 1.25) / 0.25)) }
        else {
          const tD = ta < 3.6 ? 2.62 : 4.82, gio = muot((ta - tD + 0.5) / 0.22) * (1 - muot((ta - tD - 0.34) / 0.18))
          if (gio > 0.01) {
            const xuong = muot((ta - tD + 0.12) / 0.12) * (1 - muot((ta - tD - 0.1) / 0.2))
            const X = DEN_X + 164, Y = tron(TIEN_Y - 196 - 150, TIEN_Y - 196, xuong)
            tip = [X + 16, Y - 96]; ben = [430, 270]; z = gio
            const [ax, ay] = Mm.raSan(p, [29, -32])
            if (gio > 0.2) cm = `<g transform="translate(${f(tron(ax, tip[0], gio) - 16)} ${f(tron(ay, tip[1], gio) + 96)}) scale(${r2(muot(gio * 1.3))})">${hop(-22, -116, 22, -34, 18, '#a8703c', 'stroke="#fffdf6" stroke-width="7"')}${cham(0, -116, 30, '#a8703c', 'stroke="#fffdf6" stroke-width="7"')}${hop(-52, -40, 52, 0, 10, ta < 3.6 ? '#2fa85a' : M.son, 'stroke="#fffdf6" stroke-width="7"')}</g>`
          }
        }
        voi(T, Mm, p, [29, -32], ben, tip, z)
        dau(mo(h, cm))
        let o = ''
        for (const [t, m_] of [[2.62, '#2fa85a'], [4.82, M.son]]) o += toe(DEN_X + 164, TIEN_Y - 196, (ta - t) / 0.35, { n: 10, r: 74, d: 54, w: 13, mau: m_ })
        o += toe(DEN_X + 88, TIEN_Y - 130, (ta - 1.8) / 0.4, { n: 10, r: 106, d: 46, w: 11, mau: '#d8fff4' })
        ve(mo(h, o))
      }
    },
  }
}
