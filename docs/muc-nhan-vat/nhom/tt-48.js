/* CHỮ TRỪU TƯỢNG · 48. Tính chất   (giao-viec-22.md)
   Mẻ 1: 易 难 艰 辛 简 精 纯 良 秀 艳. Hàm nhỏ ở đầu chép từ tt-43c.js. */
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

  /* ---------- Hàm riêng của mẻ 1 phần 48 ---------- */
  const r_ = (m) => m.s
  /** Tua buông thư ở bên b (-1 trái, 1 phải): khuỷu cong ra, chót nằm ngoài thân. */
  const nghi = (T, m, p, b, z = 1, lac = 0) => T(m, p, [21 * b, -37], [50 * b, -36], [(42 + lac) * b, -9], z)
  /** Khúc chót tua vắt ngang cán đang cầm, tâm (X, Y), nghiêng g độ. */
  const cuon = (X, Y, g, m, k = 1) => { const r = 11 * m.s * k, d = 'M' + f(-r) + ' ' + f(r * 0.5) + 'Q' + f(0) + ' ' + f(-r * 0.6) + ' ' + f(r) + ' ' + f(-r * 0.05); return `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)})">${net(d, GIAY, 6.4 * m.s * k + 9)}${net(d, 'var(--muc)', 6.4 * m.s * k)}</g>` }
  /** Đường cạnh mảnh ghép từ A tới B: n = 1 có núm lồi, -1 khuyết, 0 thẳng. h: độ sâu núm (dương là về bên trái của hướng đi). */
  const canh = ([x0, y0], [x1, y1], n) => {
    if (!n) return `L${f(x1)} ${f(y1)}`
    const dx = x1 - x0, dy = y1 - y0, P = (a, b) => `${f(x0 + dx * a + dy * b * n)} ${f(y0 + dy * a - dx * b * n)}`
    return `L${P(0.36, 0)}C${P(0.46, 0.02)} ${P(0.3, 0.26)} ${P(0.5, 0.26)}C${P(0.7, 0.26)} ${P(0.54, 0.02)} ${P(0.64, 0)}L${f(x1)} ${f(y1)}`
  }
  /** Mảnh ghép vuông cạnh s, tâm (0, 0), bốn cạnh [trên, phải, dưới, trái]. */
  const manhVuong = (s, [a, b, c, d]) => { const h = s / 2, P = [[-h, -h], [h, -h], [h, h], [-h, h]]; return `M${-h} ${-h}${canh(P[0], P[1], a)}${canh(P[1], P[2], b)}${canh(P[2], P[3], c)}${canh(P[3], P[0], d)}Z` }
  /** Nửa mảnh tròn bán kính R: b = -1 nửa trái (có núm), 1 nửa phải (khuyết đúng khít). Cạnh thẳng nằm ở x = 0. */
  const manhNua = (R, b) => (b < 0
    ? `M0 ${-R}C${f(-R * 0.55)} ${-R} ${-R} ${f(-R * 0.55)} ${-R} 0C${-R} ${f(R * 0.55)} ${f(-R * 0.55)} ${R} 0 ${R}${canh([0, R], [0, -R], -1)}Z`
    : `M0 ${-R}C${f(R * 0.55)} ${-R} ${R} ${f(-R * 0.55)} ${R} 0C${R} ${f(R * 0.55)} ${f(R * 0.55)} ${R} 0 ${R}${canh([0, R], [0, -R], -1)}Z`)
  /* Bàn và ghế dùng chung cho 易 và 难. */
  const BAN_Y = 786, NG_X = 270, NG_Y = 890, NG_L = 4.4
  const gheTuong = (mau) => nen(mau) + net('M-20 250H1044M-20 520H1044', '#ffffff', 6) + hop(126, 488, 414, 830, 40, '#a8703c', 'stroke="#fffdf6" stroke-width="9"') + hop(160, 524, 380, 574, 20, '#c98f55')
  const banTuong = () => hop(-20, BAN_Y, 1044, BAN_Y + 40, 8, '#c98f55', 'stroke="#fffdf6" stroke-width="7"') + hop(-20, BAN_Y + 40, 1044, 1044, 0, '#8a5a34') + net(`M40 ${BAN_Y + 80}V1044M984 ${BAN_Y + 80}V1044`, '#6d4526', 28)
  /** Tua gác hờ trên mặt bàn ở bên b. */
  const gac = (T, m, p, b, z = 1) => voi(T, m, p, [23 * b, -38], [NG_X + 205 * b, 720], [NG_X + 178 * b, 802], z)

  /* ================= 易: hai mảnh, "cạch" một cái là xong ================= */
  const DE_R = 132, DE_Y = BAN_Y - DE_R - 4, DE_X = 704
  const tich = (x, y, k) => tichXanh(x, y, k * 0.62)
  CANH.易 = {
    lon: 1, dat: NG_Y, D: 7.4,
    vai: { muc: { ai: 'muctinh', x: NG_X, lon: NG_L, them: ['mieng 0 cuoi 1.6 cuoito 2.6 cuoi 3.5 ngang 3.9 hato 5.1 ngang 5.9 hato 7.0 cuoi'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc
      anTay(p, 'T'); anTay(p, 'P')
      p.gx = 0.9; p.gy = 0
      p.q += 0.1 * rung(ta, 1.6, 17, 5)
      if (ta > 1.65 && ta < 2.6) p.mat = 'vui'
      if (ta > 2.6 && ta < 3.4) { p.gx = 0; p.gy = 0.6; p.mat = 'vui' }
      if (ta > 3.6) { const ngap = khoang(ta, 3.9, 5.1, 0.25) + khoang(ta, 5.9, 7.0, 0.25); p.gx = 0.5; p.gy = 0.5; p.rot += -6 * muot((ta - 3.6) / 0.6); p.q += -0.09 * ngap; if (ngap > 0.5) p.nham = 1 }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ban = lop(x), T = [tuTua(x), tuTua(x)], manh = lop(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        sau(mo(h, gheTuong('#cfe6dc') + cham(850, 160, 52, '#fffdf6') + net('M850 130V160L870 176', M.muc, 9)))
        ban(mo(h, banTuong()))
        // Hai mảnh: cam được nhấc sang, xanh nhích lại, "cạch".
        const cam = muot((ta - 0.8) / 0.35), ghep = muot((ta - 1.3) / 0.3), xong = ta >= 1.6
        const lx = tron(tron(560, 540, cam), DE_X, ghep), ly = DE_Y - 70 * S(PI * kep((ta - 0.85) / 0.75)), rx = tron(862, DE_X, ghep)
        const xoay = ta > 3.7 ? 360 * muot((ta - 3.9) / 1.5) + 360 * muot((ta - 5.6) / 1.5) : 0
        const nay_ = 0.1 * rung(ta, 1.6, 18, 6)
        const nua = (b, mau, vien) => `<path d="${manhNua(DE_R, b)}" fill="${mau}" stroke="#fffdf6" stroke-width="16" stroke-linejoin="round"/><path d="${manhNua(DE_R, b)}" fill="${mau}" stroke="${vien}" stroke-width="7" stroke-linejoin="round"/>`
        const mat_ = (b) => { const kieu = xong && ta < 3.6 ? 'vui' : ta > 3.9 && ta < 7 ? 'tron' : chop(ta, b); return mat2(b * 58, -30, 0, 26, { gx: xong ? 0 : -b, kieu }).slice(0) }
        const mieng = xong ? '' : net(`M-70 46Q-50 62-30 48`, M.muc, 11)
        const mot = (b) => `${nua(b, b < 0 ? '#f59331' : '#3f8fd4', b < 0 ? '#b4611a' : '#24639b')}${mat2(b * 62, -34, 0, 27, { gx: xong ? 0 : -b, kieu: xong && ta < 3.6 ? 'vui' : chop(ta, b + 1) })}${xong ? '' : net(`M${b * 76} 44Q${b * 58} 60 ${b * 40} 46`, M.muc, 11)}`
        // Mảnh cam có núm nên vẽ sau để núm nằm trên mảnh xanh.
        let s = bong(lx - 56, BAN_Y, 92 * muot(ta / 0.5), '#3a2a10', 0.22) + bong(rx + 66, BAN_Y, 92 * muot(ta / 0.5), '#3a2a10', 0.22)
        const cap = `<g transform="translate(${f(rx)} ${f(DE_Y)})">${mot(1)}</g><g transform="translate(${f(lx)} ${f(ly)})">${mot(-1)}</g>`
        if (!xong) s += cap
        else s += `<g transform="translate(${DE_X} ${DE_Y}) rotate(${f(xoay)}) scale(${r2(1 + nay_)} ${r2(1 - nay_)})">${mot(1)}${mot(-1)}${net('M-66 34Q0 108 66 34', '#fffdf6', 26) + net('M-66 34Q0 108 66 34', M.muc, 13)}</g>`
        manh(mo(h, s))
        // Tua phải: cầm mảnh cam, rồi vần cái hình tròn chơi.
        const cam_ = muot((ta - 0.4) / 0.35) * (1 - muot((ta - 1.66) / 0.2))
        const phui = khoang(ta, 2.55, 3.45, 0.2), choi = muot((ta - 3.6) / 0.35)
        const giu = [lx - DE_R + 14, ly + 30], vanh = [DE_X - DE_R - 4, DE_Y + 26 + 16 * S(ta * 7)]
        const nt = [NG_X + 40, 792 + 12 * S(ta * 16)], np = [NG_X - 40, 792 - 12 * S(ta * 16)]
        if (phui > 0.02) { voi(T[0], Mm, p, [-22, -34], [NG_X - 180, 830], nt, phui); voi(T[1], Mm, p, [22, -34], [NG_X + 180, 830], np, phui) }
        else {
          gac(T[0], Mm, p, -1)
          if (choi > 0.02) voi(T[1], Mm, p, [23, -36], [NG_X + 250, 800], vanh, choi)
          else if (cam_ > 0.02) voi(T[1], Mm, p, [23, -36], [NG_X + 190, tron(700, 540, cam)], [giu[0] + 14, giu[1]], cam_)
          else gac(T[1], Mm, p, 1)
        }
        let o = ''
        if (cam_ > 0.9) o += cuon(giu[0], giu[1], -12, Mm)
        o += toe(DE_X, DE_Y - 20, (ta - 1.6) / 0.35, { n: 12, r: DE_R + 20, d: 60, w: 16, mau: '#f2a81a' })
        for (let i = 0; i < 6; i++) { const u = (ta - 2.7 - (i % 3) * 0.18) / 0.45; if (u > 0 && u < 1) { const b = i < 3 ? -1 : 1; o += cham(f(NG_X + b * (90 + 70 * u)), f(786 - 30 * u - (i % 3) * 18), f(11 * (1 - u)), '#fffdf6', 'stroke="#b9ab93" stroke-width="4"') } }
        if (ta > 1.7) o += tich(DE_X + 150, DE_Y - 150, nay((ta - 1.72) / 0.35) * (1 + 0.06 * S(ta * 5) * (ta > 3.6 ? 1 : 0)))
        ve(mo(h, o))
      }
    },
  }

  /* ================= 难: một núi mảnh trắng giống hệt nhau ================= */
  const manhTrang = (x, y, g, k = 1, mat_ = 'tron', vien = '#8d8578') => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})"><path d="${manhVuong(86, [1, -1, 1, -1])}" fill="#fffdf6" stroke="${vien}" stroke-width="7" stroke-linejoin="round"/>${mat_ === 'nham' ? net('M-22-4h14M8-4h14', M.muc, 6) : cham(-15, -4, 7, M.muc) + cham(15, -4, 7, M.muc)}</g>`
  // Núi mảnh: xếp theo hàng, đỉnh cao hơn đầu mực.
  const NUI = []
  ;[[748, 7], [684, 6], [620, 5], [558, 4], [496, 4], [436, 3], [378, 2], [322, 1]].forEach(([y, n], hang) => { for (let i = 0; i < n; i++) NUI.push([836 + (i - (n - 1) / 2) * 68 + ((hang * 37 + i * 53) % 17) - 8, y + ((i * 29 + hang * 11) % 13) - 6, ((i * 71 + hang * 43) % 50) - 25, hang]) })
  // Chỗ các mảnh đổ tới: phủ quanh mực tới cằm, không quá cằm.
  const DO_VE = [[60, 826], [146, 820], [232, 838], [318, 828], [402, 840], [486, 822], [116, 884], [206, 906], [292, 884], [380, 902], [462, 878], [562, 848], [48, 750], [92, 700], [56, 640], [450, 944], [336, 960], [190, 968], [62, 944], [548, 920], [262, 892], [430, 826]]
  const O_X = 500, O_Y = 738
  CANH.难 = {
    lon: 1, dat: NG_Y, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: NG_X, lon: NG_L, them: ['mieng 0 ngang 1.1 bi 3.0 rang 4.0 luon 5.4 cuoito 6.2 o 7.0 bi'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, vo = khoang(ta, 4.0, 5.2, 0.2)
      anTay(p, 'T'); anTay(p, 'P')
      p.gx = 0.9; p.gy = 0.3
      for (const t of [1.1, 2.0, 2.9, 3.4, 3.75]) p.rot += 7 * rung(ta, t, 22, 6)
      if (ta > 3.0 && ta < 4.0) p.mat = 'chat'
      if (vo > 0.3) { p.mat = 'xoay'; p.gx = 0; p.gy = 0; p.rot += 5 * S(ta * 13); p.q += 0.03 * S(ta * 26) }
      if (ta > 5.45 && ta < 6.2) { p.mat = 'vui'; p.q += 0.16 * rung(ta, 5.45, 15, 4) }
      if (ta > 6.2) { p.mat = ta > 6.9 ? 'cham' : 'hoang'; p.gx = 0.3; p.gy = 0 }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ban = lop(x), nui = lop(x), T = [tuTua(x), tuTua(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        sau(mo(h, gheTuong('#cfe6dc') + cham(850, 160, 52, '#fffdf6') + net('M850 130V160L870 176', M.muc, 9)))
        ban(mo(h, banTuong()))
        const do_ = muot((ta - 6.2) / 0.8)
        let s = bong(836, BAN_Y, 240 * muot(ta / 0.5) * (1 - 0.5 * do_), '#3a2a10', 0.22)
        // Núi mảnh; lúc sập, phần trên trượt dần sang trái xuống.
        let k = 0
        NUI.forEach(([X, Y, g, hang], i) => {
          let bay = null
          if (hang >= 1 && (i % 2 === 0 || hang > 5) && k < DO_VE.length) bay = DO_VE[k++]
          if (bay && do_ > 0) return
          s += manhTrang(X, Y + 50 * do_ * (hang / 7), g + 6 * S(ta * 40 + i) * khoang(ta, 6.0, 6.3, 0.1), 1, i % 7 === 3 ? 'tron' : i % 5 === 1 ? 'nham' : 'tron')
        })
        // Mảnh đang đặt sẵn trên bàn, và các mảnh đem thử.
        const khit = ta >= 5.4
        s += manhTrang(O_X, O_Y, 0, 1.08, khit ? 'nham' : 'tron', M.muc)
        const THU = [[0.6, 1.1, 0], [1.6, 2.0, 0], [2.4, 2.9, 180], [3.05, 3.4, 90], [3.5, 3.75, -90], [5.0, 5.4, 0]]
        let cam = null
        for (const [a, b, g] of THU) {
          const cuoi = a === 5.0
          if (ta < a || (!cuoi && ta > b + 0.3)) continue
          const u = muot((ta - a) / ((b - a) * 0.75)), v = cuoi ? 0 : muot((ta - b) / 0.3)
          const lech = !cuoi && ta > b - 0.12 && ta < b ? 9 * S(ta * 60) : 0
          let X = tron(690, O_X + (cuoi ? 76 : 96), u) + lech, Y = tron(600, O_Y - (cuoi ? 0 : 8), u) - 60 * S(PI * u)
          X = tron(X, 700, v); Y = tron(Y, 620, v) - 90 * S(PI * v)
          if (!(cuoi && do_ > 0.5)) { s += manhTrang(X, Y, a === 2.4 ? tron(0, g, u) : g * u, 1.05, cuoi && khit ? 'nham' : 'tron', M.muc); if (v < 0.5) cam = [X, Y] }
        }
        nui(mo(h, s))
        // Tua: tua phải thử mảnh; bí quá thì hai tua vò đầu.
        const vo = muot((ta - 4.0) / 0.25) * (1 - muot((ta - 4.85) / 0.2))
        const lay = muot((ta - 0.3) / 0.3) * (1 - muot((ta - 5.7) / 0.3))
        const cam_ = cam ?? [620, 660]
        if (vo > 0.02) {
          for (const [i, b] of [[0, -1], [1, 1]]) voi(T[i], Mm, p, [23 * b, -36], [NG_X + 236 * b, 706], [NG_X + 128 * b + 14 * S(ta * 19 + i * 2), 524 + 26 * C(ta * 19 + i)], vo)
        } else {
          gac(T[0], Mm, p, -1)
          if (lay > 0.02 && ta < 6.2) voi(T[1], Mm, p, [23, -35], [(NG_X + cam_[0]) / 2 + 60, 830], [cam_[0] + 30, cam_[1] + 22], lay)
          else gac(T[1], Mm, p, 1)
        }
        let o = ''
        if (cam && lay > 0.9 && vo <= 0.02 && ta < 6.2) o += cuon(cam_[0] + 20, cam_[1] + 24, -20, Mm)
        // Dấu X nhỏ mỗi lần không khít.
        if (vo > 0.5) for (const b of [-1, 1]) o += net(`M${NG_X + b * 168} 484l${b * 30} -22M${NG_X + b * 176} 530l${b * 38} -4M${NG_X + b * 166} 576l${b * 30} 18`, M.son, 10)
        for (const t of [1.1, 2.0, 2.9, 3.4, 3.75]) { const u = (ta - t) / 0.45; if (u > 0 && u < 1) o += G(546, 626 - 30 * u, 0, nay(u * 2.4), cham(0, 0, 34, M.son, 'stroke="#fffdf6" stroke-width="7"') + net('M-13-13L13 13M13-13L-13 13', '#fffdf6', 11)) }
        o += toe(O_X + 38, O_Y - 6, (ta - 5.4) / 0.45, { n: 12, r: 76, d: 56, w: 14, mau: '#f2a81a' })
        // Núi sập: mảnh bay tới phủ quanh mực tới cằm.
        if (do_ > 0) {
          let j = 0, r = ''
          const bay = []
          NUI.forEach(([X, Y, g, hang], i) => { if (hang >= 1 && (i % 2 === 0 || hang > 5) && j < DO_VE.length) bay.push([X, Y, g, DO_VE[j++], i]) })
          bay.sort((a, b) => a[3][1] - b[3][1])
          for (const [X, Y, g, [dx, dy], i] of bay) { const u = muot((ta - 6.2 - (i % 6) * 0.05) / 0.7), roi = muot(u * 2.4), ve_ = muot((u - 0.8) / 0.2); r += manhTrang(tron(X, dx, muot((u - 0.25) / 0.6)), tron(tron(Y, Math.max(dy, 850), roi), dy, ve_), g + u * ((i % 5) - 2) * 40, 1, i % 4 ? 'tron' : 'nham') }
          o += r
        }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 艰: kéo xe đá lên dốc bùn trong mưa ================= */
  const DOC = (x) => (x >= 790 ? 664 : 952 - ((x + 20) * 288) / 810)
  const KEO = [[0, 400], [0.5, 400], [1.15, 510], [1.5, 462], [2.15, 574], [2.5, 528], [3.0, 612], [3.55, 618], [3.8, 714], [4.3, 672], [4.95, 778], [5.35, 732], [6.1, 876], [8.4, 876]]
  const keoX = (t) => moc(t, KEO)
  const XE = 262, GOC_DOC = (-Math.atan(288 / 810) * 180) / PI
  const xeX = (t) => keoX(t) - XE
  /** Xe chở đá, gốc ở giữa đáy bánh. q: góc quay bánh. */
  const xeDa = (q, mat_) => {
    const banh = (x) => `<g transform="translate(${x} -40) rotate(${f(q)})">${cham(0, 0, 42, '#4a3426', 'stroke="#fffdf6" stroke-width="8"')}${net('M-30 0H30M0-30V30M-21-21L21 21M-21 21L21-21', '#c98f55', 8)}${cham(0, 0, 10, '#c98f55')}</g>`
    const da = [[-66, -172, 40, '#8f8a80'], [2, -188, 48, '#a39d92'], [68, -170, 38, '#77726a'], [-28, -222, 32, '#b3ada2'], [40, -224, 30, '#8f8a80']].map(([x, y, r, m]) => cham(x, y, r, m, 'stroke="#fffdf6" stroke-width="7"') + net(`M${x - r * 0.45} ${y - r * 0.2}q${r * 0.2} ${-r * 0.4} ${r * 0.55} ${-r * 0.35}`, '#fffdf6', 6)).join('')
    return da + mien(goc([[-118, -168, 10], [118, -168, 10], [100, -58, 16], [-100, -58, 16]]), '#c0793a', 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"') + net('M-106-104H106', '#8a5a34', 8) + mien(hopTron(-62, -150, 62, -92, 24), '#fffdf6') + mat_ + banh(-72) + banh(72)
  }
  CANH.艰 = {
    lon: 1, dat: 952, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 400, lon: 3.3, them: ['mieng 0 ngang 0.5 rang 6.1 o 6.6 ha 7.0 o 7.4 ha 7.8 cuoi 8.4 cuoi'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, X = keoX(ta), keo = ta > 0.5 && ta < 6.1
      anTay(p, 'T'); anTay(p, 'P')
      toiCho(p, m, X, DOC(X)); p.dat = 0
      const truot = [1.15, 2.15, 4.3 - 0.01, 4.95].some((t, i) => ta > t && ta < t + [0.35, 0.35, 0.01, 0.4][i])
      if (keo) { p.rot += 13 + 3 * S(ta * 13); p.mat = 'chat'; p.gx = 1; p.q += 0.035 * S(ta * 13); if (truot) { p.rot -= 20; p.mat = 'hoang' } chanChay(p, X / 46, 1) }
      if (ta > 3.0 && ta < 3.6) p.rot += 8
      if (ta >= 6.1) { p.gy = 0.3; p.gx = 0; p.q += 0.06 * S(ta * 8) * muot((ta - 6.1) / 0.3); p.mat = ta > 7.7 ? 'vui' : null }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), T = [tuTua(x), tuTua(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, X = keoX(ta), Y = DOC(X), cx = xeX(ta)
        const lun = khoang(ta, 3.0, 3.55, 0.12), cy = DOC(cx) + 34 * lun, gx = cx >= 790 ? 0 : GOC_DOC - 9 * lun
        const mua = 1 - muot((ta - 6.2) / 1.2)
        let s = nen(pha('#c4d2d6', '#dbeaf0', 1 - mua)) + mien('M-20 620Q200 470 430 600Q620 430 860 560Q940 500 1044 520V1044H-20Z', pha('#93a89a', '#a8c49c', 1 - mua))
        // Mưa nằm sau người và xe.
        for (let i = 0; i < 46; i++) { const x0 = (i * 211) % 1100 - 40, y0 = ((i * 137 + ta * 1500) % 1000) - 60; if (i / 46 < mua) s += net(`M${x0} ${f(y0)}l-22 62`, '#6f93b4', 6) }
        // Dốc bùn.
        s += mien('M-20 952L790 664H1044V1044H-20Z', '#9a6a3c') + net('M-20 952L790 664H1044', '#6d4526', 14) + net('M60 1000h90M420 970h120M700 880h110M860 790h100M260 1020h90', '#7d4f28', 16)
        // Vệt bánh xe; chỗ trượt thì vệt ngoằn ngoèo.
        const xa = Math.max(cx, ...KEO.filter(([t]) => t <= ta).map(([, v]) => v - XE))
        if (xa > 80) s += net(`M-20 ${f(DOC(-20) + 30)}L${f(xa - 60)} ${f(DOC(xa - 60) + 30)}`, '#6d4526', 20)
        for (const [t, a, b] of [[1.5, 200, 250], [2.5, 266, 312], [4.3, 410, 452], [5.35, 470, 516]]) if (ta > t - 0.3) { let d = `M${a} ${f(DOC(a) + 52)}`; for (let i = 1; i <= 6; i++) { const q = a + ((b - a + 30) * i) / 6; d += `L${f(q)} ${f(DOC(q) + (i % 2 ? 34 : 66))}` } s += net(d, '#5c3a1c', 11) }
        if (lun > 0.02) s += `<ellipse cx="${f(cx)}" cy="${f(DOC(cx) + 30)}" rx="${f(110 * lun)}" ry="${f(30 * lun)}" transform="rotate(${f(GOC_DOC)} ${f(cx)} ${f(DOC(cx) + 30)})" fill="#4a2c14"/>`
        // Xe và dây kéo qua vai.
        const mat_ = mat2(0, -121, 28, 19, { gx: 0.9, kieu: ta > 0.5 && ta < 6.2 && (lun > 0.3 || (ta % 1.2) > 0.7) ? 'nham' : ta > 6.8 ? 'vui' : 'tron' })
        s += `<g transform="translate(${f(cx)} ${f(cy)}) rotate(${f(gx)})">${xeDa(cx * 1.4, mat_)}</g>`
        const [vx, vy] = Mm.raSan(p, [-21, -46]), a = rad(gx), mx = cx + C(a) * 108 - S(a) * -130, my = cy + S(a) * 108 + C(a) * -130
        const chung = 40 * muot((ta - 6.1) / 0.5)
        const day = `M${f(mx)} ${f(my)}Q${f((mx + vx) / 2)} ${f((my + vy) / 2 + chung)} ${f(vx + 26)} ${f(vy - 14)}`
        s += net(day, '#fffdf6', 21) + net(day, '#d9a55c', 12)
        sau(mo(h, s))
        // Tua giữ dây ở vai; tua kia vung lấy đà.
        const giu = [(mx + vx * 2) / 3 + 8, (my + vy * 2) / 3 + chung * 0.4]
        voi(T[0], Mm, p, [-23, -38], Mm.raSan(p, [-54, -20]), giu, 1)
        voi(T[1], Mm, p, [23, -38], Mm.raSan(p, [52, -44]), Mm.raSan(p, [44 + 6 * S(ta * 13) * (ta < 6.1 ? 1 : 0), -12 - 10 * Math.abs(S(ta * 6.5)) * (ta < 6.1 ? 1 : 0)]), 1)
        let o = cuon(giu[0], giu[1], GOC_DOC + 70, Mm)
        // Bùn bắn lúc trượt, lúc giật bánh khỏi hố.
        for (const [t, at] of [[1.15, 0], [2.15, 0], [3.55, 1], [4.3, 0], [4.95, 0]]) { const u = (ta - t) / 0.45; if (u > 0 && u < 1) { const bx = at ? xeX(t) : keoX(t), by = DOC(bx); for (let i = 0; i < (at ? 12 : 8); i++) { const goc_ = PI + (i / (at ? 11 : 7)) * PI, r = (at ? 180 : 110) * u; o += cham(f(bx + C(goc_) * r * 1.2), f(by + S(goc_) * r + 160 * u * u), f((at ? 24 : 19) * (1 - u * 0.6)), '#6d4526') } } }
        // Tới đỉnh: thở dốc, mồ hôi.
        if (ta > 6.2 && ta < 7.8) for (let i = 0; i < 3; i++) { const u = (ta * 1.6 + i / 3) % 1, [ax, ay] = Mm.raSan(p, [34, -40]); o += cham(f(ax + 20 + 100 * u), f(ay - 20 * u + (i - 1) * 14), f(8 + 18 * u), '#fffdf6', `opacity="${r2(1 - u)}" stroke="#b9ab93" stroke-width="4"`) }
        if (ta > 1.0 && ta < 7.6) for (const b of [-1, 1]) { const u = (ta * 1.5 + (b + 1) / 4) % 1, [sx, sy] = Mm.raSan(p, [b * 36, -88]); o += giot(sx + b * 46 * u, sy + 40 * u, 1.3 * (1 - u * 0.5), '#79c3e6') }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 辛: cày dưới nắng gắt, mồ hôi mọc mầm ================= */
  const DAT_Y = 900, TROI = 46
  const troi = (t) => TROI * Math.max(0, Math.min(t, 2.8) - 0.3) + TROI * Math.max(0, Math.min(t, 6.2) - 3.9)
  const GIOT = [0.9, 1.5, 2.1, 2.7, 4.3, 4.9, 5.5]
  const mam = (k, hoa = 0) => (k <= 0.02 ? '' : net(`M0 0V${f(-46 * k)}`, '#3f7a34', 11) + mien(`M0 ${f(-40 * k)}Q${f(-44 * k)} ${f(-78 * k)} ${f(-52 * k)} ${f(-40 * k)}Q${f(-30 * k)} ${f(-22 * k)} 0 ${f(-40 * k)}Z`, '#6fbf4f', 'stroke="#fffdf6" stroke-width="5"') + mien(`M0 ${f(-44 * k)}Q${f(44 * k)} ${f(-86 * k)} ${f(54 * k)} ${f(-48 * k)}Q${f(30 * k)} ${f(-26 * k)} 0 ${f(-44 * k)}Z`, '#8fd063', 'stroke="#fffdf6" stroke-width="5"') + (hoa > 0 ? [0, 1, 2, 3, 4].map((i) => cham(f(C(rad(i * 72 - 90)) * 25 * hoa), f(-92 + S(rad(i * 72 - 90)) * 25 * hoa), f(19 * hoa), '#ec5f8c', 'stroke="#fffdf6" stroke-width="5"')).join('') + net('M0-44V-92', '#3f7a34', 9) + cham(0, -92, f(15 * hoa), '#ffd23c') : ''))
  CANH.辛 = {
    lon: 1, dat: DAT_Y, D: 8.2,
    vai: { muc: { ai: 'muctinh', x: 436, lon: 3.4, them: ['mieng 0 ngang 0.5 rang 2.8 ngang 3.3 o 3.9 rang 6.2 o 6.9 cuoi 8.2 cuoi'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, cay = (ta > 0.4 && ta < 2.8) || (ta > 3.9 && ta < 6.2)
      anTay(p, 'T'); anTay(p, 'P')
      if (cay) { p.rot += 9 + 2 * S(ta * 11); p.q += 0.03 * S(ta * 11); p.gx = 1; p.gy = 0.3; chanChay(p, troi(ta) / 26, 1); p.mat = 'chat' }
      if (ta >= 2.8 && ta < 3.9) { p.mat = ta < 3.25 ? 'vui' : null; p.gx = ta > 3.3 ? -1 : 0; p.gy = ta > 3.3 ? 0.6 : -0.6; if (ta > 3.35) p.q += 0.06 * khoang(ta, 3.35, 3.8, 0.1) }
      if (ta >= 6.2) { const u = muot((ta - 6.2) / 0.4); p.q += -0.16 * u + 0.015 * S(ta * 5); p.gx = -0.8; p.gy = 0.5; p.mat = ta > 6.8 ? 'vui' : null }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), cay_ = lop(x), T = [tuTua(x), tuTua(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, d = troi(ta)
        // Trời gắt, ông mặt trời có mắt, ruộng nâu.
        let s = nen('#ffe3a6') + net([0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => { const a = rad(i * 30 + ta * 14); return `M${f(826 + C(a) * 126)} ${f(190 + S(a) * 126)}L${f(826 + C(a) * (162 + 10 * S(ta * 6 + i)))} ${f(190 + S(a) * (162 + 10 * S(ta * 6 + i)))}` }).join(''), '#f59a1d', 18) + cham(826, 190, 106, '#ffb81f', 'stroke="#fffdf6" stroke-width="10"')
        s += mat2(826, 184, 38, 24, { gx: -0.8, gy: 0.9, kieu: chop(ta) }) + net('M766 140L810 160M886 140L842 160', M.muc, 12) + net('M794 236Q826 220 858 236', M.muc, 11)
        s += hop(-20, 660, 1044, 1044, 0, '#d8a15c') + hop(-20, 848, 1044, 1044, 0, '#a8703c') + net('M-20 852H1044', '#8a5a34', 12)
        for (let i = 0; i < 9; i++) { const X = ((((i * 150 - d * 0.6) % 1350) + 1350) % 1350) - 150; s += net(`M${f(X)} ${712 + (i % 3) * 36}h70`, '#c2863f', 11) }
        // Luống cày phía sau lưỡi cày.
        const dai = Math.min(760, 30 + d * 2.4)
        s += net(`M${f(742 - dai)} 946H742`, '#5c3a1c', 38) + net(`M${f(742 - dai)} 920H720`, '#c98f55', 14)
        for (let i = 0; i < 14; i++) { const X = ((((i * 90 - d) % 1200) + 1200) % 1200) - 80; s += net(`M${f(X)} ${992 + (i % 2) * 22}h34`, '#7d4f28', 13) }
        // Vũng mồ hôi và mầm mọc sau lưng.
        GIOT.forEach((t, i) => {
          const u = (ta - t - 0.4) / 0.3; if (u <= 0) return
          const X = 296 - (i % 2) * 26 - (d - troi(t + 0.4)), hoa = i === 0 ? nay((ta - 6.7) / 0.5) : 0
          if (X < 24) return
          s += `<ellipse cx="${f(X)}" cy="${f(886 + (i % 3) * 5)}" rx="${f(34 * kep(u * 2))}" ry="${f(10 * kep(u * 2))}" fill="#79c3e6"/><g transform="translate(${f(X)} ${f(884 + (i % 3) * 5)}) scale(${r2(0.95 + (i % 3) * 0.14)})">${mam(nay(u - 0.2), hoa)}</g>`
        })
        sau(mo(h, s))
        // Cày: hai tay cầm gỗ, thân, lưỡi sắt cắm đất.
        const lac = (ta > 0.4 && ta < 2.8) || (ta > 3.9 && ta < 6.2) ? 5 * S(ta * 11) : 0, ngoi = muot((ta - 6.2) / 0.4)
        const go = (dd, w) => net(dd, '#fffdf6', w + 12) + net(dd, '#8a5a34', w)
        let c = `<g transform="translate(${f(lac)} 0)">${go('M584 726Q660 760 700 840L742 912', 24)}${go('M700 840Q800 800 900 842', 24)}${mien('M716 888Q790 882 826 946Q760 960 714 938Z', '#8d999c', 'stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"')}${cham(906, 884, 46, '#4a3426', 'stroke="#fffdf6" stroke-width="8"')}${net(`M906 884l${f(30 * C(d / 30))} ${f(30 * S(d / 30))}M906 884l${f(-30 * C(d / 30))} ${f(-30 * S(d / 30))}M906 884l${f(-30 * S(d / 30))} ${f(30 * C(d / 30))}M906 884l${f(30 * S(d / 30))} ${f(-30 * C(d / 30))}`, '#c98f55', 8)}</g>`
        cay_(mo(h, c))
        // Tua phải cầm cán cày; tua trái lau trán rồi thổi.
        const giu = [594 + lac, 730]
        if (ngoi < 0.98) voi(T[1], Mm, p, [23, -37], Mm.raSan(p, [58, -30]), [giu[0] + 16, giu[1] + 4], 1); else nghi(T[1], Mm, p, 1, 1)
        const lau = muot((ta - 2.8) / 0.18) * (1 - muot((ta - 3.22) / 0.14)), thoi = muot((ta - 3.3) / 0.15) * (1 - muot((ta - 3.8) / 0.15))
        const chai = ta > 3.2 && ta < 4.0
        let tip = null
        if (lau > 0.02) { tip = Mm.raSan(p, [-6 + 16 * S((ta - 2.8) * 16), -96]); voi(T[0], Mm, p, [-23, -40], Mm.raSan(p, [-72, -84]), tip, lau) }
        else if (thoi > 0.02) { tip = Mm.raSan(p, [-52, -46]); voi(T[0], Mm, p, [-23, -37], Mm.raSan(p, [-60, -14]), tip, thoi) }
        else nghi(T[0], Mm, p, -1, 1)
        let o = ngoi < 0.98 ? cuon(giu[0], giu[1], 26, Mm) : ''
        if (chai && tip && thoi > 0.6) o += cham(f(tip[0]), f(tip[1]), 15, '#e2321f', 'stroke="#fffdf6" stroke-width="5"')
        if (ta > 3.4 && ta < 3.85) { const [mx, my] = Mm.raSan(p, [-9, -40]); for (let i = 0; i < 3; i++) { const u = (ta * 3 + i / 3) % 1; o += net(`M${f(mx - 14 - 40 * u)} ${f(my + i * 13)}l-22 ${i * 6}`, '#8fb6d9', 8) } }
        // Mồ hôi rơi từ đầu xuống đất phía sau.
        GIOT.forEach((t, i) => { const u = (ta - t) / 0.4; if (u > 0 && u < 1) { const [hx, hy] = Mm.raSan(p, [-34, -86]), X = 296 - (i % 2) * 26; o += giot(tron(hx - 10, X, u), tron(hy, 876, u * u), 1.9, '#3f9fd4') } })
        if (ta > 0.6 && ta < 6.2) { const u = (ta * 1.4) % 1, [hx, hy] = Mm.raSan(p, [37, -92]); o += giot(hx + 40 * u, hy + 30 * u, 1.3 * (1 - u * 0.5), '#3f9fd4') }
        ve(mo(h, o))
      }
    },
  }

  /* ================= 简: tẩy dần còn ba nét vẫn ra con mèo ================= */
  const ngau = (i, k) => { const v = S(i * 127.1 + k * 311.7) * 43758.5453; return v - Math.floor(v) }
  // Cả trăm nét rối: mỗi nét thuộc một mảng, mảng nào bị tẩy lướt qua thì mờ đi.
  const MANG = [[470, 290], [560, 420], [480, 530], [650, 330], [720, 470], [600, 580], [830, 560], [760, 640]]
  const TAY_T = [0.65, 1.05, 1.45, 1.85, 2.3, 2.75, 3.2, 3.65]
  const ROI = MANG.map(([mx, my], k) => Array.from({ length: 15 }, (_, i) => {
    const P = (j) => [mx + (ngau(i + k * 17, j) - 0.5) * 210, my + (ngau(i + k * 17, j + 1) - 0.5) * 180]
    const a = P(1), b = P(3), c = P(5), d = P(7)
    return `M${a.map(f).join(' ')}C${b.map(f).join(' ')} ${c.map(f).join(' ')} ${d.map(f).join(' ')}`
  }).join(''))
  CANH.简 = {
    lon: 1, dat: 966, D: 8,
    vai: { muc: { ai: 'muctinh', x: 172, lon: 3.2, them: ['mieng 0 o 0.6 ngang 4.2 o 5.2 cuoi 6.0 cuoito 8'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc
      anTay(p, 'T'); anTay(p, 'P')
      p.gx = 1; p.gy = -0.6
      if (ta > 0.6 && ta < 4.0) { p.rot += 4 * S(ta * 9); p.q += 0.02 * S(ta * 18) }
      if (ta > 6.0) { p.mat = 'vui'; p.gx = 0.5; p.q -= 0.09 * Math.abs(S((ta - 6) * 5.2)) * muot((ta - 6) / 0.2) * muot((7.6 - ta) / 0.3); p.dy += (14 * Math.abs(S((ta - 6) * 5.2)) * muot((7.6 - ta) / 0.3)) / 3.2 }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), T = [tuTua(x), tuTua(x, x.truoc, [6.8, 5.2, 3.2])], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#d8cfe6') + hop(-20, 966, 1044, 1044, 0, '#b98a58') + net('M-20 966H1044', '#8a5a34', 10)
        s += net('M420 760L350 990M880 760L950 990M650 760V990', '#8a5a34', 30) + bong(172, 966, 140 * muot(ta / 0.5), '#3a2a50', 0.25)
        s += hop(322, 108, 978, 768, 24, '#fffdf6', 'stroke="#8a5a34" stroke-width="16"') + hop(300, 756, 1000, 800, 10, '#a8703c') + hop(600, 80, 700, 130, 14, '#8a5a34')
        TAY_T.forEach((t, k) => { const con = 1 - muot((ta - t - 0.12) / 0.32); if (con > 0.01) s += `<path d="${ROI[k]}" fill="none" stroke="${M.muc}" stroke-width="5" stroke-linecap="round" opacity="${r2(con)}"/>` })
        // Ba nét đậm: tai, lưng cong, đuôi.
        const vay = ta > 5.2 ? S((ta - 5.2) * 6.5) * muot((ta - 5.2) / 0.3) * (1 - 0.6 * muot((ta - 7.0) / 0.5)) : 0
        const tai = 'M446 446C420 420 428 372 444 350L462 266L524 338Q548 332 572 338L636 266L650 352C662 372 668 392 664 414'
        const lung = 'M664 414C770 440 852 544 846 650Q842 708 776 712'
        const duoi_ = `M776 712C860 730 ${f(930 + 24 * vay)} ${f(668 - 20 * vay)} ${f(922 + 34 * vay)} ${f(590 - 30 * vay)}C${f(916 + 44 * vay)} ${f(532 - 30 * vay)} ${f(862 + 40 * vay)} ${f(546 - 26 * vay)} ${f(874 + 40 * vay)} ${f(586 - 30 * vay)}`
        for (const d of [tai, lung, duoi_]) s += net(d, M.muc, 24)
        const nhay = (ta > 5.25 && ta < 5.42) || (ta > 5.62 && ta < 5.79)
        s += mat2(548, 436, 56, 25, { gx: ta < 4.2 ? -0.8 : -0.3, gy: ta < 4.2 ? 0.3 : 0, kieu: nhay ? 'nham' : ta > 6.3 ? 'vui' : 'tron' })
        sau(mo(h, s))
        // Cục tẩy đi từng mảng.
        const lam = muot((ta - 0.35) / 0.25) * (1 - muot((ta - 4.05) / 0.3))
        let X = 420, Y = 520
        if (ta > 0.4) {
          let k = 0; while (k < 7 && ta >= TAY_T[k + 1] - 0.08) k++
          const truoc = k === 0 ? [420, 560] : MANG[k - 1], u = muot((ta - TAY_T[k] + 0.08) / 0.18)
          X = tron(truoc[0], MANG[k][0], u) + 62 * S(ta * 30) * u; Y = tron(truoc[1], MANG[k][1], u) + 16 * S(ta * 15)
          X = Math.max(400, X)
        }
        if (lam > 0.02) voi(T[1], Mm, p, [23, -37], [350, 900], [tron(330, X + 30, lam), tron(850, Y + 10, lam)], 1); else nghi(T[1], Mm, p, 1, 1)
        nghi(T[0], Mm, p, -1, 1)
        let o = ''
        if (lam > 0.5) o += `<g transform="translate(${f(X)} ${f(Y)}) rotate(-18)">${hop(-54, -36, 54, 36, 14, '#f08a9b', 'stroke="#fffdf6" stroke-width="9"')}${hop(-6, -36, 34, 36, 4, '#4a86c4')}</g>` + cuon(X - 8, Y + 6, -60, Mm)
        for (const [k, t] of TAY_T.entries()) { const u = (ta - t - 0.05) / 0.55; if (u > 0 && u < 1) for (let i = 0; i < 5; i++) o += cham(f(MANG[k][0] + (ngau(k, i) - 0.5) * 150), f(Math.min(750, MANG[k][1] + 40 + 180 * u * u + i * 6)), f(8 * (1 - u)), '#f08a9b') }
        if (ta > 4.2) for (const [X_, Y_, r, t] of [[398, 210, 30, 4.25], [860, 220, 24, 4.45], [930, 420, 20, 4.65]]) o += ngoiSao(X_, Y_, r * nay((ta - t) / 0.3) * (1 + 0.15 * S(ta * 7 + X_)), '#f2a81a')
        ve(mo(h, o))
      }
    },
  }

  /* ================= 精: cả xe hoa, chưng ra một giọt ================= */
  const BX = 350, BY = 884
  const BINH = [[-72, 0, 10], [-150, -50, 50], [-176, -160, 50], [-148, -262, 50], [-52, -318, 20], [-48, -440, 6], [-80, -478, 6], [80, -478, 6], [48, -440, 6], [52, -318, 20], [148, -262, 50], [176, -160, 50], [150, -50, 50], [72, 0, 10]]
  NHAN_VAT.noicat48 = vat('Bình chưng cất', 356, 480, goc(BINH), { x: 50, y: -200, to: 0 }, () => [], { mau: { mau: '#d9eef0' } })
  const hoaHong = (x, y, k, g = 0) => (k <= 0.03 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})">${mien('M-8 22Q-40 30-44 4Q-20 2-8 22Z', '#4f8a3c')}${cham(0, 0, 30, '#e0344f', 'stroke="#fffdf6" stroke-width="6"')}${net('M-14-4C-12-20 14-20 15-2C15 12-4 16-7 3C-8-6 5-8 6 1', '#8e1330', 6)}</g>`)
  const lo_ = (x, y, day) => mien(`M${x - 16} ${y - 92}H${x + 16}V${y - 70}Q${x + 42} ${y - 58} ${x + 42} ${y - 30}V${y - 12}Q${x + 42} ${y} ${x + 30} ${y}H${x - 30}Q${x - 42} ${y} ${x - 42} ${y - 12}V${y - 30}Q${x - 42} ${y - 58} ${x - 16} ${y - 70}Z`, '#eef8f8', 'stroke="#5d8894" stroke-width="7" stroke-linejoin="round"') + (day > 0 ? `<path d="M${x - 36} ${y - 26}H${x + 36}V${y - 12}Q${x + 36} ${y - 6} ${x + 28} ${y - 6}H${x - 28}Q${x - 36} ${y - 6} ${x - 36} ${y - 12}Z" fill="#ffc61a" opacity="${r2(day)}"/>` : '')
  const VOI_X = 706, VOI_Y = 640, LO_Y = 806
  CANH.精 = {
    lon: 1, dat: 970, D: 8,
    vai: { binh: { ai: 'noicat48', x: BX, y: BY, lon: 1 }, muc: { ai: 'muctinh', x: 876, lon: 3.2, them: ['mieng 0 ngang 0.5 o 2.0 ngang 4.4 bi 5.0 o 5.6 cuoito 6.1 o 6.6 cuoi 8'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, b = the.binh, soi = khoang(ta, 2.0, 4.1, 0.3)
      anTay(p, 'T'); anTay(p, 'P'); b.dat = 0
      p.gx = -1; p.gy = ta < 2 ? -0.7 : 0.2
      if (ta > 4.4 && ta < 5.0) { p.mat = 'hoang'; p.q += 0.06 }
      if (ta > 5.1 && ta < 6.0) p.mat = 'sao'
      if (ta >= 6.0) { const u = muot((ta - 6.3) / 0.8); p.mat = 'vui'; p.gx = -0.5; p.gy = 0; p.dy -= (118 * u + 14 * S(ta * 3.4) * u) / 3.2; p.rot += -9 * u + 3 * S(ta * 2.6) * u; p.q += 0.09 * khoang(ta, 6.0, 6.5, 0.15) }
      b.rot += 2.6 * S(ta * 36) * soi; b.q += 0.025 * S(ta * 23) * soi + 0.05 * rung(ta, 5.05, 16, 5)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.binh.m, defs = el(x.truoc, 'g'), id = maId('cat'), sau = lop(x, x.sau), ruot = lop(x), ong = lop(x), T = [tuTua(x), tuTua(x)], ve = lop(x)
      sua1(defs, `<clipPath id="${id}"><path d="${goc(BINH)}" transform="translate(0 -10) scale(.93 .96)"/></clipPath>`)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, b = the.binh, soi = khoang(ta, 2.0, 4.1, 0.3)
        let s = nen('#e6dcf0') + hop(-20, 970, 1044, 1044, 0, '#8a6a52') + net('M-20 970H1044', '#5c3a1c', 10)
        // Kiềng và lửa.
        s += net(`M${BX - 130} 884L${BX - 160} 974M${BX + 130} 884L${BX + 160} 974`, '#4a4a52', 22) + hop(BX - 160, 884, BX + 160, 904, 8, '#4a4a52') + hop(BX - 56, 940, BX + 56, 974, 8, '#6f6a62')
        const lua = muot((ta - 1.9) / 0.25) * (1 - muot((ta - 4.3) / 0.4))
        if (lua > 0.02) for (const [dx, k] of [[-54, 0.8], [0, 1.1], [54, 0.85]]) { const c = lua * k * (1 + 0.14 * S(ta * 19 + dx)); s += `<g transform="translate(${BX + dx} 942) scale(${r2(c)})">${mien('M0-58C30-30 30-8 18 0H-18C-30-8-26-32 0-58Z', '#f2701d')}${mien('M0-32C14-16 14-4 8 0H-8C-14-4-12-18 0-32Z', '#ffd23c')}</g>` }
        // Ghế kê lọ và cái lọ bé tí.
        s += hop(VOI_X - 70, LO_Y, VOI_X + 70, LO_Y + 22, 8, '#8a5a34', 'stroke="#fffdf6" stroke-width="6"') + net(`M${VOI_X - 48} ${LO_Y + 22}V970M${VOI_X + 48} ${LO_Y + 22}V970`, '#8a5a34', 18)
        const roi = kep((ta - 5.0) / 0.35), day = muot((ta - 5.32) / 0.15)
        s += lo_(VOI_X, LO_Y, day)
        // Mùi thơm lượn phía sau mực.
        if (ta > 5.5) for (let i = 0; i < 3; i++) { const u = muot((ta - 5.5 - i * 0.25) / 0.8); if (u <= 0) continue; let d = ''; for (let j = 0; j <= 30; j++) { const q = (j / 30) * u; d += (j ? 'L' : 'M') + f(VOI_X + (i - 1) * 74 * Math.min(1, q * 3) + 26 * S(q * 11 - ta * 2.6 + i * 2) * Math.min(1, q * 4)) + ' ' + f(LO_Y - 104 - (430 - 50 * Math.abs(i - 1)) * q) } s += `<path d="${d}" fill="none" stroke="${['#f2b632', '#ec7496', '#ffd23c'][i]}" stroke-width="13" stroke-linecap="round" opacity=".85"/>` }
        sau(mo(h, s))
        // Trong bình: hoa đổ vào, nước sôi.
        const day_ = muot((ta - 0.8) / 1.0), tan = muot((ta - 2.3) / 1.7), L = tron(-110, -150, day_) + 40 * muot((ta - 2.6) / 1.8)
        let n = `<g clip-path="url(#${id})"><path d="M-190 ${f(L)}Q-95 ${f(L - (4 + 10 * soi) * S(ta * 11))} 0 ${f(L)}Q95 ${f(L + (4 + 10 * soi) * S(ta * 11))} 190 ${f(L)}V20H-190Z" fill="${pha('#9fd3e6', '#f2a2bc', tan)}"/>`
        const HOA = [[-96, -44], [-34, -30], [32, -34], [94, -46], [-116, -98], [-58, -88], [4, -80], [64, -92], [118, -100], [-80, -142], [-18, -134], [46, -140], [96, -150], [-44, -186], [24, -188]]
        HOA.forEach(([X, Y], i) => { const t = 0.72 + i * 0.07, u = kep((ta - t) / 0.3); if (u > 0) n += hoaHong(tron(0, X, muot(u)), tron(-460, Y + 20 * tan + 6 * soi * S(ta * 8 + i), u * u), 1 - 0.6 * tan, i * 43 + 180 * tan) })
        if (soi > 0.05) for (let i = 0; i < 10; i++) { const u = (ta * 1.7 + i / 10) % 1; n += cham(f(((i * 73) % 260) - 130), f(-14 + (L + 14) * u), 7 + (i % 3) * 4, 'none', `stroke="#fffdf6" stroke-width="5" opacity="${r2(soi)}"`) }
        n += '</g>' + `<path d="${goc(BINH)}" fill="none" stroke="#5d8894" stroke-width="10" stroke-linejoin="round"/>` + net('M-148-130Q-146-200-108-236', '#fffdf6', 16)
        n += mien(hopTron(-94, -256, 94, -174, 38), '#fffdf6') + mat2(0, -215, 46, 29, { gx: ta < 2 ? 0 : 0.9, gy: ta < 2 ? -0.9 : 0, kieu: ta > 4.4 && ta < 5.0 ? 'nham' : ta > 5.4 ? 'vui' : soi > 0.5 ? 'tron' : chop(ta) })
        ruot(mo(h, theo(Mb, b, n)))
        // Ống ra khỏi cổ bình, xoắn, tới vòi.
        const duong = `M${BX + 30} 424C${BX + 40} 360 ${BX + 130} 350 500 392C560 420 620 390 610 440C600 486 520 470 540 440C560 410 650 450 634 510C618 560 530 540 550 506C576 476 656 512 660 556Q662 600 ${VOI_X} 612V${VOI_Y}`
        let o = net(duong, '#5d8894', 34) + net(duong, '#dff2f4', 20)
        const hoi = muot((ta - 2.4) / 1.6)
        if (hoi > 0.02 && ta < 4.9) o += `<path d="${duong}" fill="none" stroke="#f2a2bc" stroke-width="12" stroke-linecap="round" stroke-dasharray="14 46" stroke-dashoffset="${f(-ta * 170)}" opacity="${r2(hoi * (1 - muot((ta - 4.4) / 0.5)))}"/>`
        const tu = muot((ta - 4.4) / 0.55)
        if (tu > 0.02 && ta < 5.0) o += giot(VOI_X, VOI_Y + 16 + 8 * tu, 1.5 * tu, '#ffc61a')
        ong(mo(h, o))
        // Mực đứng xem, hai tua buông.
        nghi(T[0], Mm, p, -1, 1); nghi(T[1], Mm, p, 1, 1)
        // Xe hoa hồng nghiêng đổ vào cổ bình.
        let v = ''
        const vao = muot((ta - 0.25) / 0.35), ra = muot((ta - 1.95) / 0.4), nghieng = 52 * muot((ta - 0.6) / 0.3) * (1 - ra)
        if (ta < 2.35) {
          const X = tron(tron(-170, 176, vao), -200, ra)
          v += `<g transform="translate(${f(X)} 236) rotate(${f(nghieng)})">${[[-60, -86], [-10, -94], [42, -86], [-36, -120], [20, -122], [66, -106]].map(([a, b_], i) => (ta < 0.8 + i * 0.16 ? hoaHong(a, b_, 1, i * 50) : '')).join('')}${mien(goc([[-96, -86, 8], [96, -86, 8], [76, -10, 14], [-76, -10, 14]]), '#4a86c4', 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"')}${net('M-70-48H70', '#2f5f94', 9)}${cham(-48, 8, 26, '#4a3426', 'stroke="#fffdf6" stroke-width="7"')}${cham(48, 8, 26, '#4a3426', 'stroke="#fffdf6" stroke-width="7"')}${net('M-96-70L-146-110', '#2f5f94', 16)}</g>`
          for (let i = 0; i < 7; i++) { const u = (ta - 0.72 - i * 0.14) / 0.34; if (u > 0 && u < 1) v += hoaHong(tron(262, BX, u), tron(232, 420, u * u) - 60 * S(PI * u), 0.9, 360 * u) }
        }
        // Giọt vàng rơi xuống lọ, sáng lên.
        if (roi > 0 && roi < 1) v += giot(VOI_X, tron(VOI_Y + 26, LO_Y - 34, roi * roi), 1.6, '#ffc61a')
        if (ta > 5.35) { const u = nay((ta - 5.35) / 0.35); v += tiaLoe(VOI_X, LO_Y - 46, 58, '#f2a81a', 12).replace('<path ', `<path opacity="${r2(u)}" `) }
        v += toe(VOI_X, LO_Y - 40, (ta - 5.33) / 0.4, { n: 12, r: 50, d: 70, w: 13, mau: '#ffc61a' })
        ve(mo(h, v))
      }
    },
  }

  /* ================= 纯: nước đục qua ba lớp lọc thành trong vắt ================= */
  const LOC_X = 340, COC_Y = 957, COC_T = COC_Y - 228, SAN = 985
  const nauDuc = '#8a5a2e', trongVat = '#8fd3f4'
  CANH.纯 = {
    lon: 1, dat: SAN, D: 8,
    vai: { muc: { ai: 'muctinh', x: 700, lon: 3.2, them: ['mieng 0 ngang 1.0 o 4.8 hato 5.6 cuoi 7.0 cuoito 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, di = muot((ta - 4.9) / 0.6), X = tron(700, LOC_X, di)
      anTay(p, 'T'); anTay(p, 'P')
      toiCho(p, m, X, SAN); p.dat = 0
      if (ta > 4.9 && ta < 5.5) chanChay(p, X / 40, 1)
      p.gx = ta < 4.9 ? -1 : 0; p.gy = ta < 4.9 ? moc(ta, [[0, -0.6], [1, -0.9], [2.2, -0.3], [3.4, 0], [4.4, 0.2], [4.9, 0.5]]) : 0
      if (ta > 5.6 && ta < 6.4) p.mat = null
      if (ta > 7.4) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, defs = el(x.truoc, 'g'), idc = maId('coc'), sau = lop(x, x.sau), coc = lop(x), T = [tuTua(x), tuTua(x)], ve = lop(x)
      sua1(defs, `<clipPath id="${idc}"><path d="M${LOC_X - 90} ${COC_T}L${LOC_X - 72} ${COC_Y}H${LOC_X + 72}L${LOC_X + 90} ${COC_T}Z"/></clipPath>`)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#f4ead6') + hop(-20, SAN, 1044, 1044, 0, '#c69a62') + net(`M-20 ${SAN}H1044`, '#8a5a34', 10) + hop(LOC_X - 120, COC_Y, LOC_X + 120, SAN, 8, '#8a5a34', 'stroke="#fffdf6" stroke-width="6"')
        // Giá đỡ ống lọc.
        s += net(`M172 ${SAN}V150M172 180H244M172 560H244`, '#6f6a62', 20) + hop(122, SAN - 18, 232, SAN + 2, 6, '#6f6a62')
        // Bình rót nước đục.
        const rot = muot((ta - 0.3) / 0.35) * (1 - muot((ta - 1.6) / 0.3)), vao_ = muot(ta / 0.3) * (1 - muot((ta - 1.9) / 0.3))
        if (vao_ > 0.02) {
          s += `<g transform="translate(${f(tron(640, 500, vao_))} 92) rotate(${f(-66 * rot)})">${mien(goc([[-62, -52, 16], [62, -52, 16], [52, 72, 22], [-52, 72, 22]]), '#d9eef0', 'stroke="#5d8894" stroke-width="9" stroke-linejoin="round"')}${mien(goc([[-54, -16, 4], [55, -16, 4], [47, 66, 18], [-47, 66, 18]]), nauDuc)}${net('M62-28Q112-20 96 30Q88 50 56 44', '#5d8894', 14)}${net('M-58-50L-86-66', '#5d8894', 14)}</g>`
        }
        // Ống lọc trong suốt, ba lớp: sỏi, cát, than.
        const ong = 'M240 130H440V556L372 624H308L240 556Z'
        s += mien(ong, '#e3f4f6')
        for (let i = 0; i < 26; i++) s += `<ellipse cx="${262 + ((i * 67) % 158)}" cy="${214 + ((i * 31) % 68)}" rx="${17 + (i % 3) * 3}" ry="${13 + (i % 2) * 3}" fill="${['#9b958a', '#b3ada2', '#77726a'][i % 3]}" stroke="#fffdf6" stroke-width="3"/>`
        s += hop(246, 320, 434, 420, 6, '#e8cd8c') + [...Array(46)].map((_, i) => cham(254 + ((i * 53) % 172), 328 + ((i * 29) % 86), 3.6, '#b98f4c')).join('')
        s += hop(246, 450, 434, 540, 6, '#3b3733') + [...Array(30)].map((_, i) => cham(256 + ((i * 47) % 168), 460 + ((i * 23) % 72), 6, '#1d1a16', 'stroke="#6f6a62" stroke-width="2"')).join('')
        // Dòng nước đi xuống: mỗi lớp qua được thì trong hơn.
        const xuong = moc(ta, [[0.55, 130], [1.0, 196], [1.8, 300], [2.8, 440], [3.8, 552], [4.4, 624]]), het = muot((ta - 2.6) / 2.6)
        const doan = (y0, y1, m, x0 = 250, x1 = 430) => { const a = Math.max(y0, 140 + 420 * het), b = Math.min(y1, xuong); return b - a > 2 ? `<path d="M${x0} ${f(a)}H${x1}V${f(b)}H${x0}Z" fill="${m}" opacity=".66"/>` : '' }
        if (ta > 0.55) s += doan(140, 214, nauDuc) + doan(214, 300, '#96683a') + doan(300, 420, '#b9915f') + doan(420, 450, '#d3bd94') + doan(450, 540, '#c4c8c2') + (xuong > 542 ? `<path d="M246 542H434V554L${f(tron(434, 372, kep((xuong - 554) / 66)))} ${f(Math.max(554, Math.min(619, xuong)))}H${f(tron(246, 308, kep((xuong - 554) / 66)))}L246 554Z" fill="${trongVat}" opacity=".66"/>` : '')
        // Cặn mắc lại ở từng lớp.
        for (let i = 0; i < 16; i++) { const lop_ = i < 8 ? [246, 0] : i < 13 ? [318, 0] : [448, 0], t = i < 8 ? 1.1 + (i % 4) * 0.15 : i < 13 ? 2.0 + (i % 3) * 0.2 : 3.0 + (i % 3) * 0.2, u = muot((ta - t) / 0.4); if (u > 0) s += cham(268 + ((i * 41) % 146), f(lop_[0] - 34 * (1 - u)), 6 + (i % 3) * 2, '#5c3a1c', `stroke="#fffdf6" stroke-width="2" opacity="${r2(u)}"`) }
        s += `<path d="${ong}" fill="none" stroke="#5d8894" stroke-width="11" stroke-linejoin="round"/>` + net('M262 150V540', '#fffdf6', 10) + hop(224, 116, 456, 140, 10, '#5d8894')
        // Dòng rót vào miệng ống.
        if (ta > 0.55 && ta < 1.6) s += net(`M${f(432)} 96Q380 96 372 160`, nauDuc, 24) + [0, 1, 2].map((i) => { const u = (ta * 2 + i / 3) % 1; return cham(f(432 - 62 * u), f(96 + 64 * u * u), 6, '#5c3a1c') }).join('')
        sau(mo(h, s))
        // Ly nước ở dưới, trong suốt, mực đứng sau.
        const day = muot((ta - 4.5) / 1.1), muc_ = tron(COC_Y, COC_T + 26, day)
        let c = `<path d="M${LOC_X - 90} ${COC_T}L${LOC_X - 72} ${COC_Y}H${LOC_X + 72}L${LOC_X + 90} ${COC_T}Z" fill="#eafaff" fill-opacity=".14"/>`
        if (day > 0.02) c += `<g clip-path="url(#${idc})"><rect x="${LOC_X - 100}" y="${f(muc_)}" width="200" height="${f(COC_Y - muc_)}" fill="${trongVat}" fill-opacity=".3"/>${net(`M${LOC_X - 100} ${f(muc_)}Q${LOC_X} ${f(muc_ + 7 * S(ta * 6))} ${LOC_X + 100} ${f(muc_)}`, '#2f8fc4', 9)}</g>`
        // Nhìn qua nước: hai mắt mực to rõ.
        const to = muot((ta - 5.6) / 0.3) * (1 - muot((ta - 7.5) / 0.25))
        if (to > 0.02) { const [mx, my] = Mm.raSan(p, [0, -52]), r = 15 + 17 * to, dx = 33 + 12 * to, nhay = ta > 6.2 && ta < 6.34; for (const b of [-1, 1]) c += cham(f(mx + b * dx), f(my), f(r + 4), 'var(--muc)') + (nhay ? net(`M${f(mx + b * dx - r)} ${f(my)}h${f(2 * r)}`, '#fffdf6', 9) : cham(f(mx + b * dx), f(my), f(r), '#fffdf6') + cham(f(mx + b * dx), f(my), f(r * 0.55), M.muc) + cham(f(mx + b * dx - r * 0.25), f(my - r * 0.3), f(r * 0.18), '#fffdf6')) }
        c += `<path d="M${LOC_X - 90} ${COC_T}L${LOC_X - 72} ${COC_Y}H${LOC_X + 72}L${LOC_X + 90} ${COC_T}" fill="none" stroke="#5d8894" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/>` + net(`M${LOC_X - 66} ${COC_T + 24}L${LOC_X - 54} ${COC_Y - 30}`, '#fffdf6', 9)
        coc(mo(h, c))
        // Giọt từ vòi ống rơi xuống ly.
        let o = ''
        if (ta > 3.9 && ta < 5.6) for (let i = 0; i < 4; i++) { const t = 4.4 + i * 0.28, u = (ta - t) / 0.3; if (u > 0 && u < 1) o += giot(LOC_X, tron(648, Math.max(COC_T + 28, muc_), u * u), 1.5, trongVat) }
        const tu = muot((ta - 3.9) / 0.5); if (tu > 0.02 && ta < 4.4) o += giot(LOC_X, 640 + 10 * tu, 1.6 * tu, trongVat)
        if (ta > 5.6) for (const [X, Y, r] of [[476, 753, 22], [214, 787, 17], [476, 917, 15]]) o += ngoiSao(X, Y, r * nay((ta - 5.65) / 0.3) * (1 + 0.2 * S(ta * 7 + Y)), '#f2a81a')
        nghi(T[0], Mm, p, -1, 1); nghi(T[1], Mm, p, 1, 1)
        ve(mo(h, o))
      }
    },
  }

  /* ================= 良: quả tốt thì đóng dấu bông hoa đỏ ================= */
  const BC = 790, LX = 450, XET = 644
  const hoaDau = (x, y, k) => (k <= 0.03 ? '' : `<g transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})">${[0, 1, 2, 3, 4].map((i) => cham(f(C(rad(i * 72 - 90)) * 14), f(S(rad(i * 72 - 90)) * 14), 11.5, '#e0201f', 'stroke="#fffdf6" stroke-width="3"')).join('')}${cham(0, 0, 8, '#ffd23c')}</g>`)
  const tao_ = (x, y, sau_, dau, mat_, k = 1) => `<g transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})">${net('M0-46Q-2-62 10-70', '#6d431f', 9)}${mien('M6-58Q30-76 46-56Q26-44 6-58Z', '#5ea24a')}${mien('M0-40C18-58 52-46 50-8C48 30 24 52 0 42C-24 52-48 30-50-8C-52-46-18-58 0-40Z', sau_ ? '#a8943c' : '#e2402f', 'stroke="#fffdf6" stroke-width="7"')}${sau_ ? cham(20, 10, 13, '#4a3426') + net('M20 10Q40 0 38-18', '#b7d955', 13) + cham(38, -20, 9, '#b7d955') + cham(36, -22, 2.5, M.muc) : ''}${mat2(sau_ ? -8 : 0, -10, sau_ ? 16 : 18, 11, { kieu: mat_ })}${sau_ ? net('M-28 24Q-14 12 0 24', M.muc, 6) : mat_ === 'vui' ? net('M-14 14Q0 30 14 14', M.muc, 7) : net('M-9 17Q0 23 9 17', M.muc, 6)}${dau > 0 ? hoaDau(sau_ ? 0 : 27, 22, dau) : ''}</g>`
  const TRAY_Y = 952, KHAY = [300, 424, 548, 672, 796]
  const QUA = [[0.8, false, 2], [2.0, true, -1], [3.0, false, 3], [4.2, false, 4]]
  // Kính lúp nằm bên trái: quả nào đi ngang cũng được soi, quả sâu bị soi rồi gạt luôn xuống thùng ngay dưới.
  const SOI_X = 232
  const soiQua = (ta) => Math.max(...QUA.map(([t, sau_]) => (sau_ ? muot((ta - t + 0.35) / 0.2) * (1 - muot((ta - t - 0.55) / 0.25)) : muot((ta - t + 0.72) / 0.16) * (1 - muot((ta - t + 0.36) / 0.2)))))
  CANH.良 = {
    lon: 1, dat: BC + 6, D: 8,
    vai: { muc: { ai: 'muctinh', x: LX, lon: 3.6, them: ['mieng 0 cuoi 2.0 bi 2.7 cuoi 5.2 cuoito 6.1 cuoi 7.0 cuoito 8'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc
      anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      p.gx = ta < 6.2 ? 1 - 2 * soiQua(ta) : 0; p.gy = ta < 6.2 ? 0.8 : -0.4
      for (const [t, sau_] of QUA) if (!sau_) p.q += 0.07 * rung(ta, t, 18, 6)
      if (ta > 2.0 && ta < 2.6) p.mat = 'chat'
      if (ta > 5.2 && ta < 6.2) p.mat = 'sao'
      p.q += 0.1 * rung(ta, 6.65, 17, 5); if (ta > 6.6) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ban = lop(x), T = [tuTua(x), tuTua(x)], ve = lop(x), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        sau(mo(h, nen('#dcefe0') + hop(120, 120, 420, 330, 16, '#bfe3f2', 'stroke="#fffdf6" stroke-width="12"') + net('M270 126V324M126 224H414', '#fffdf6', 9) + hop(560, 180, 900, 206, 8, '#8a5a34') + [610, 700, 790, 860].map((X, i) => hop(X - 30, 126 - (i % 2) * 16, X + 30, 180, 6, ['#e3a36f', '#9fb4c4', '#c99bb0', '#f0c66a'][i])).join('')))
        // Băng chuyền, khay, thùng.
        let b = hop(-20, BC, 1044, BC + 70, 14, '#4a4a52', 'stroke="#fffdf6" stroke-width="7"')
        for (let X = -40; X < 1100; X += 80) b += cham(f(((X + ta * 120) % 1120) - 40), BC + 35, 15, '#9a9aa4')
        b += hop(-20, BC + 70, 1044, 1044, 0, '#b98a58') + hop(228, TRAY_Y + 30, 868, TRAY_Y + 56, 10, '#8a5a34', 'stroke="#fffdf6" stroke-width="6"')
        b += mien(goc([[36, 896, 10], [204, 896, 10], [186, 1010, 14], [54, 1010, 14]]), '#6f8f9e', 'stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"') + net('M28 896H212', '#4a6a78', 18) + net('M76 920L86 992M120 920V992M164 920L154 992', '#4a6a78', 9)
        ban(mo(h, b))
        // Táo trên băng và trong khay.
        let o = hoaDauKhay(ta)
        for (const [i, [t, sau_, cho]] of QUA.entries()) {
          const vao = muot((ta - (t - 0.75)) / 0.55)
          if (ta < t - 0.75) continue
          let X = tron(-70, sau_ ? SOI_X : XET, vao), Y = BC - 46, k = 1
          if (sau_) {
            const u = muot((ta - t - 0.3) / 0.55)
            if (u >= 1) continue
            X = tron(X, 124, u); Y = tron(Y, 940, u * u) - 70 * S(PI * u); k = 1 - 0.3 * u
          } else {
            const u = muot((ta - t - 0.38) / 0.4)
            X = tron(X, KHAY[cho], u); Y = tron(Y, TRAY_Y - 6, u) - 60 * S(PI * u); k = 1 - 0.1 * u
            if (ta > 5.2) Y -= 34 * Math.abs(S((ta - 5.2) * 6 - cho * 0.6)) * muot((6.2 - ta) / 0.3)
          }
          o += tao_(X, Y, sau_, sau_ ? 0 : nay((ta - t) / 0.2), ta > t ? (sau_ ? 'tron' : 'vui') : chop(ta, i), k)
        }
        ve(mo(h, o))
        // Hai tua: phải cầm con dấu, trái cầm kính lúp (và gạt quả sâu).
        let c = ''
        const [sx0, sy0] = [748, 560]
        let sx = sx0, sy = sy0
        for (const [t, sau_] of QUA) { if (sau_) continue; const d = muot((ta - t + 0.22) / 0.2) * (1 - muot((ta - t - 0.06) / 0.22)); sx = tron(sx, XET + 26, d); sy = tron(sy, BC - 74, d) }
        const tran = muot((ta - 6.2) / 0.45), giu_ = muot((ta - 7.0) / 0.35)
        const [fx, fy] = Mm.raSan(p, [0, -88])
        sx = tron(tron(sx, fx, tran), sx0, giu_); sy = tron(tron(sy, fy, tran), sy0 - 40, giu_)
        const conDau = `<g transform="translate(${f(sx)} ${f(sy)})">${hop(-20, -96, 20, -30, 16, '#a8703c', 'stroke="#fffdf6" stroke-width="7"')}${cham(0, -98, 28, '#a8703c', 'stroke="#fffdf6" stroke-width="7"')}${hop(-44, -36, 44, 0, 9, '#c0283a', 'stroke="#fffdf6" stroke-width="7"')}</g>`
        const ben = tran > 0.3 && giu_ < 0.7 ? [sx + 170, sy + 60] : [sx + 80, sy - 20]
        voi(T[1], Mm, p, [24, -37], ben, [sx + 14, sy - 68], 1)
        c += conDau + cuon(sx + 4, sy - 66, -14, Mm)
        if (ta > 6.62) c += hoaDau(fx, fy, nay((ta - 6.62) / 0.25) * 1.25)
        // Kính lúp.
        const gat = muot((ta - 2.22) / 0.2) * (1 - muot((ta - 2.7) / 0.25)), cat = muot((ta - 5.0) / 0.4)
        const kx = tron(SOI_X - 46 * gat, 232, cat), ky = tron(tron(tron(BC - 180, BC - 94, soiQua(ta)), BC - 34, gat), BC + 40, cat)
        if (cat < 0.99) {
          voi(T[0], Mm, p, [-24, -36], [kx + 112, ky + 128], [kx + 66, ky + 46], 1)
          const can = `M${f(kx + 34)} ${f(ky + 34)}L${f(kx + 80)} ${f(ky + 70)}`
          c += net(can, '#fffdf6', 30) + net(can, '#7d4f28', 18) + cham(f(kx), f(ky), 46, '#dff3ee', 'opacity=".3"') + `<circle cx="${f(kx)}" cy="${f(ky)}" r="46" fill="none" stroke="#fffdf6" stroke-width="18"/><circle cx="${f(kx)}" cy="${f(ky)}" r="46" fill="none" stroke="#e6b23a" stroke-width="11"/>` + cuon(kx + 60, ky + 54, -38, Mm)
        } else nghi(T[0], Mm, p, -1, 1)
        for (const [t, sau_] of QUA) if (!sau_) c += toe(XET + 26, BC - 70, (ta - t) / 0.3, { n: 10, r: 52, d: 44, w: 11, mau: '#e0201f' })
        c += toe(fx, fy, (ta - 6.65) / 0.35, { n: 10, r: 46, d: 40, w: 10, mau: '#e0201f' })
        if (ta > 5.25) for (let i = 0; i < 6; i++) c += ngoiSao(240 + i * 126, TRAY_Y - 86 - (i % 2) * 20, 20 * nay((ta - 5.25 - i * 0.07) / 0.3) * (1 + 0.25 * S(ta * 8 + i * 2)), '#f2a81a')
        tren(mo(h, c))
      }
    },
  }
  /* Hai quả đã đóng dấu nằm sẵn trong khay. */
  const hoaDauKhay = (ta) => [0, 1].map((i) => tao_(KHAY[i], TRAY_Y - 6 - (ta > 5.2 ? 34 * Math.abs(S((ta - 5.2) * 6 - i * 0.6)) * muot((6.2 - ta) / 0.3) : 0), false, 1, ta > 5.2 ? 'vui' : chop(ta, i + 2), 0.9)).join('')

  /* ================= 秀: lật bài ra điểm 10, cả lớp trầm trồ ================= */
  const GIAY_X = 512, GIAY_Y = 336
  const hoaDo = (x, y, k, g = 0) => (k <= 0.03 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})">${[0, 1, 2, 3, 4, 5].map((i) => cham(f(C(rad(i * 60 - 90)) * 30), f(S(rad(i * 60 - 90)) * 30), 23, '#e6293c', 'stroke="#fffdf6" stroke-width="6"')).join('')}${cham(0, 0, 19, '#ffd23c', 'stroke="#fffdf6" stroke-width="5"')}</g>`)
  const BAN_HOC = [['bantrai', 150, 2.6, 2.4], ['bangai', 318, 2.6, 2.55], ['mucnho', 872, 1.7, 2.7]]
  CANH.秀 = {
    lon: 1, dat: 1000, D: 7.8,
    vai: {
      co: { ai: 'cogiao', x: 866, y: 704, lon: 2.6 },
      muc: { ai: 'muctinh', x: 546, lon: 3.4, them: ['mieng 0 bi 1.7 o 2.4 cuoito 3.6 cuoi 5.8 cuoito 7.8', 'maHong 3.5 7.8'] },
      b0: { ai: 'bantrai', x: 150, y: 992, lon: 2.6 }, b1: { ai: 'bangai', x: 320, y: 992, lon: 2.6 }, b2: { ai: 'mucnho', x: 876, y: 992, lon: 1.7 },
    },
    dien: [],
    sua(the, ta) {
      const p = the.muc, c = the.co
      for (const q of [p, c, the.b0, the.b1, the.b2]) { anTay(q, 'T'); anTay(q, 'P') }
      c.gx = -1; c.gy = 0; c.dat = 0; c.mat = ta > 1.8 ? 'vui' : null
      p.gx = 0; p.gy = ta < 1.6 ? -1 : -0.6
      if (ta > 0.6 && ta < 1.6) { p.mat = 'hoang'; p.dx += 1.3 * S(ta * 46) * muot((ta - 0.6) / 0.4) / 3.4; p.q -= 0.05 }
      if (ta > 1.7 && ta < 2.6) { p.mat = 'sao'; p.q += 0.14 * rung(ta, 1.7, 15, 4) }
      if (ta > 3.5) { p.mat = 'vui'; p.gy = 0; p.rot += 5 * S((ta - 3.5) * 3.2); p.q += 0.02 * S(ta * 6) }
      BAN_HOC.forEach(([, x_, , t], i) => {
        const q = the['b' + i], quay = muot((ta - t) / 0.3)
        q.dat = 0; q.q += 0.16 * rung(ta, t, 16, 5); q.gx = (x_ < 512 ? 1 : -1) * quay; q.gy = -0.6 * quay
        if (ta > t + 0.3) { q.mat = ta > 4.6 ? 'vui' : 'sao'; q.dy -= (16 * Math.abs(S((ta - t) * 5)) * muot((4.6 - ta) / 0.3)) / 3 }
      })
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.co.m, sau = lop(x, x.sau), bh = lop(x), T = [tuTua(x, x.truoc, [7.4, 5.4, 3.6]), tuTua(x, x.truoc, [6, 4.4, 3])], bai = lop(x), Tm = [tuTua(x), tuTua(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#f6e6c6') + hop(150, 70, 778, 600, 18, '#2f6b52', 'stroke="#8a5a34" stroke-width="20"') + hop(150, 600, 778, 626, 6, '#8a5a34') + net('M200 130h90M200 168h60M660 540h80', '#cfe6d8', 9)
        s += hop(-20, 862, 1044, 1044, 0, '#c69a62') + net('M-20 862H1044', '#8a5a34', 10) + hop(770, 704, 966, 734, 8, '#8a5a34', 'stroke="#fffdf6" stroke-width="6"') + hop(790, 734, 946, 862, 4, '#a8703c')
        sau(mo(h, s))
        // Gáy các bạn trước khi quay lại (che mắt bằng màu thân).
        BAN_HOC.forEach(([, , , t], i) => { x.vai['b' + i].m.matG.style.display = ta < t && h > 0.5 ? 'none' : '' })
        // Bài thi: úp, lật, rồi ôm vào lòng.
        const lat = muot((ta - 1.42) / 0.34), mat_ = lat > 0.5, om = muot((ta - 3.5) / 0.5)
        const X = tron(GIAY_X, 546, om), Y = tron(GIAY_Y, 950, om), k = tron(1, 0.36, om), rongk = Math.max(0.04, Math.abs(C(PI * lat)))
        const run = ta < 1.42 ? 3 * S(ta * 34) * muot((ta - 0.7) / 0.4) : 0
        let g = `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(run * 0.4)}) scale(${r2(k * rongk)} ${r2(k)})">${hop(-156, -186, 156, 186, 14, '#fffdf6', 'stroke="#c2862f" stroke-width="12"')}`
        if (mat_) g += so(-20, -92, '10', 132, '#e0201f') + net('M-92 -16H52', '#e0201f', 12) + hoaDo(20, 80, 1.55 * nay((ta - 1.62) / 0.45), 30 * (1 - muot((ta - 1.62) / 0.6)))
        else g += net('M-100-110H100M-100-66H70M-100-22H100M-100 22H40M-100 66H90', '#c9bda5', 12)
        bai(mo(h, g + '</g>'))
        // Tua cô giáo đưa bài; lúc mực ôm thì hai tua mực giữ hai mép.
        const dua = 1 - muot((ta - 3.45) / 0.35)
        if (dua > 0.02) voi(T[0], Mc, the.co, [-24, -46], [760, 540], [X + 156 * k * rongk - 26, Y + 60 * k], dua); else voi(T[0], Mc, the.co, [-24, -46], [760, 540], [0, 0], 0)
        voi(T[1], Mc, the.co, [24, -46], Mc.raSan(the.co, [52, -34]), Mc.raSan(the.co, [40, -8]), 1)
        const om_ = muot((ta - 3.75) / 0.3), cheo = muot((ta - 0.4) / 0.3) * (1 - muot((ta - 1.7) / 0.3))
        for (const [i, b] of [[0, -1], [1, 1]]) {
          if (om_ > 0.02) voi(Tm[i], Mm, p, [23 * b, -36], [546 + 190 * b, 940], [546 + 40 * b, 986], om_)
          else if (cheo > 0.02) voi(Tm[i], Mm, p, [23 * b, -34], [546 + 140 * b, 926], [546 + 34 * b, 946 + 6 * S(ta * 20 + i)], cheo)
          else nghi(Tm[i], Mm, p, b, 1)
        }
        let o = ''
        if (ta > 1.75) for (let i = 0; i < 8; i++) { const a = rad(i * 45 + ta * 20), u = muot((ta - 1.75) / 0.4) * (1 - muot((ta - 3.4) / 0.3)); o += ngoiSao(GIAY_X + C(a) * 230, GIAY_Y + 20 + S(a) * 236, 24 * u * (1 + 0.3 * S(ta * 9 + i * 2)), '#ffd23c') }
        // Hoa toả sáng, rồi một bông nở trên đầu mực.
        if (om > 0.9) for (let i = 0; i < 6; i++) { const a = rad(200 + i * 28); o += ngoiSao(546 + C(a) * 190, 700 + S(a) * 0 + (i % 2) * 60 + 130 * Math.abs(C(a)), 18 * (0.6 + 0.4 * S(ta * 8 + i * 2)), '#ffb81f') }
        if (ta > 5.8) { const [hx, hy] = Mm.raSan(p, [0, -114]), u = nay((ta - 5.8) / 0.45); o += net(`M${f(hx)} ${f(hy + 6)}v${f(-22 * u)}`, '#3f7a34', 11) + hoaDo(hx, hy - 34 * u - 8, 0.95 * u, 12 * S(ta * 5)) + toe(hx, hy - 40, (ta - 5.85) / 0.4, { n: 10, r: 66, d: 46, w: 11, mau: '#f2a81a' }) }
        if (ta > 0.6 && ta < 1.6) for (const b of [-1, 1]) { const u = (ta * 2 + (b + 1) / 4) % 1, [sx, sy] = Mm.raSan(p, [b * 38, -76]); o += giot(sx + b * 30 * u, sy + 40 * u, 1.3, '#3f9fd4') }
        ve(mo(h, o))
        // Bàn học che phần dưới của các bạn.
        bh(mo(h, BAN_HOC.map(([, X_]) => hop(X_ - 76, 954, X_ + 76, 980, 8, '#8a5a34', 'stroke="#fffdf6" stroke-width="6"') + hop(X_ - 62, 980, X_ - 46, 1040, 4, '#8a5a34') + hop(X_ + 46, 980, X_ + 62, 1040, 4, '#8a5a34')).join('')))
      }
    },
  }

  /* ================= 艳: cọ sơn quét qua, vườn hoa xám bừng lên ================= */
  const HOA_CHO = [[130, 402], [318, 268], [512, 424], [706, 268], [894, 402]]
  const MAU_HOA = ['#e8262f', '#ff8a14', '#9a3fd9', '#f2459c', '#ffc916']
  const QUET = [0.8, 1.35, 1.9, 2.45, 3.0]
  const HOA_D = []
  for (let i = 0; i < 16; i++) { const a = (i / 16) * PI * 2 - PI / 2, r = i % 2 ? 66 : 101; HOA_D.push([f(C(a) * r), f(-101 + S(a) * r)].map(Number)) }
  const hoaTo = outline(HOA_D)
  NHAN_VAT.hoa48 = vat('Bông hoa', 204, 204, hoaTo, { x: 40, y: -101, to: 0 }, () => [], { mau: { mau: '#b9b6b0' } })
  CANH.艳 = {
    lon: 1, dat: 940, D: 7.8,
    vai: {
      h0: { ai: 'hoa48', x: 130, y: 503, lon: 1 }, h1: { ai: 'hoa48', x: 318, y: 369, lon: 1 }, h2: { ai: 'hoa48', x: 512, y: 525, lon: 1 }, h3: { ai: 'hoa48', x: 706, y: 369, lon: 1 }, h4: { ai: 'hoa48', x: 894, y: 503, lon: 1 },
      muc: { ai: 'muctinh', x: 512, y: 1000, lon: 3.2, rieng: 1, them: ['mieng 0 o 5.2 ha 5.6 cuoito 7.8'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, di = muot((ta - 4.55) / 0.7)
      anTay(p, 'T'); anTay(p, 'P'); p.hien = ta < 4.55 ? 0.001 : 1
      toiCho(p, m, tron(-160, 512, di), 1000)
      if (ta > 4.55 && ta < 5.25) chanChay(p, ta * 2.6, 1)
      p.gy = -0.6; p.gx = 0.3
      if (ta < 5.35) p.mat = ta > 4.9 ? 'chat' : null
      if (ta > 5.6) { p.q += 0.05 * S(ta * 11); p.rot += 4 * S(ta * 5.5) }
      for (let i = 0; i < 5; i++) {
        const q = the['h' + i], sang = muot((ta - QUET[i] - 0.3) / 0.25), nhun = muot((ta - 5.6) / 0.3)
        q.dat = 0; q.q += 0.1 * rung(ta, QUET[i] + 0.4, 15, 5) + 0.05 * S(ta * 11 + i * 1.3) * nhun
        q.rot += (1 - sang) * (i % 2 ? 9 : -9) + 7 * S(ta * 5.5 + i * 1.1) * nhun
      }
    },
    dung(x) {
      const Mm = x.vai.muc.m, H = [0, 1, 2, 3, 4].map((i) => x.vai['h' + i].m), ID = H.map(() => maId('hoa48')), sau = lop(x, x.sau), dau = lop(x), T = [tuTua(x), tuTua(x)], ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, ruc = muot((ta - 3.6) / 0.5)
        let s = nen(pha('#d9d7d2', '#cdeeff', ruc * 0.9 + 0.1 * muot((ta - 1) / 2))) + hop(-20, 900, 1044, 1044, 0, pha('#a8a49c', '#8fc85a', ruc)) + net('M-20 900H1044', pha('#8d8981', '#5f9e3a', ruc), 12)
        HOA_CHO.forEach(([X, Y], i) => {
          const u = muot((ta - QUET[i] - 0.3) / 0.3), lac = 7 * S(ta * 5.5 + i * 1.1) * muot((ta - 5.6) / 0.3) * 3, xanh = pha('#a19d95', '#3f8a3a', u)
          s += net(`M${X + lac * 0.2} ${Y + 70}Q${X + (i % 2 ? 26 : -26) - lac} ${(Y + 900) / 2} ${X} 904`, xanh, 22) + mien(`M${X} 800Q${X - 70} 776 ${X - 76} 728Q${X - 16} 728 ${X} 800Z`, xanh) + mien(`M${X} 846Q${X + 64} 826 ${X + 72} 782Q${X + 16} 778 ${X} 846Z`, xanh)
        })
        if (ta > 3.6) for (let i = 0; i < 9; i++) s += ngoiSao(70 + i * 112, 90 + (i % 3) * 46, 26 * ruc * Math.max(0, S(ta * 7 + i * 2.1)), '#ffb81f')
        sau(mo(h, s))
        // Đầu hoa: màu lan theo nét cọ, nhuỵ và mắt.
        let n = ''
        HOA_CHO.forEach((_, i) => {
          const m = H[i], q = the['h' + i], u = muot((ta - QUET[i]) / 0.55), sang = muot((ta - QUET[i] - 0.3) / 0.25)
          let d = ''
          if (u > 0.01) d += `<clipPath id="${ID[i]}"><rect x="-120" y="-215" width="${f(240 * u)}" height="230"/></clipPath><path d="${hoaTo}" fill="${MAU_HOA[i]}" clip-path="url(#${ID[i]})"/>`
          d += `<path d="${hoaTo}" fill="none" stroke="#fffdf6" stroke-width="9" stroke-linejoin="round" opacity="${r2(h)}"/>`
          d += cham(0, -101, 50, pha('#d8d4cc', '#fff0b8', sang), 'stroke="#fffdf6" stroke-width="6"') + mat2(0, -108, 21, 14, { gx: 0, gy: ta > 4.6 ? 0.8 : 0, kieu: ta > 5.6 && ta < 7.6 ? 'vui' : chop(ta, i) })
          if (sang < 0.5) d += `<path d="M-37-124h32v14q-16 8-32 0ZM5-124h32v14q-16 8-32 0Z" fill="${'#d8d4cc'}"/>` + net('M-36-110h30M6-110h30', M.muc, 5) + net('M-13-78Q0-84 13-78', M.muc, 6)
          else d += net('M-17-84Q0-68 17-84', M.muc, 7)
          n += theo(m, q, d)
        })
        dau(mo(h, n))
        // Cái cọ khổng lồ quét từng bông.
        let o = ''
        if (ta > 0.45 && ta < 3.95) {
          let bx, by, mau
          const i = ta < QUET[0] ? 0 : Math.min(4, Math.floor((ta - QUET[0]) / 0.55))
          const u = kep((ta - QUET[i]) / 0.4), [X, Y] = HOA_CHO[i]
          if (ta < QUET[0]) { const v = muot((ta - 0.45) / 0.35); bx = tron(1200, HOA_CHO[0][0] - 90, v); by = tron(60, HOA_CHO[0][1], v) }
          else { const v = muot((ta - QUET[i] - 0.4) / 0.15), sau_ = i < 4 ? HOA_CHO[i + 1] : [1150, 0]; bx = tron(X - 90 + 190 * muot(u), sau_[0] - 90, v); by = tron(Y + 30 * S(u * PI * 3), sau_[1], v) }
          mau = MAU_HOA[i]
          o += `<g transform="translate(${f(bx)} ${f(by)}) rotate(38)">${hop(-20, -250, 20, -92, 14, '#c98f55', 'stroke="#fffdf6" stroke-width="8"')}${hop(-36, -102, 36, -54, 8, '#9aa4aa', 'stroke="#fffdf6" stroke-width="8"')}${mien('M-38-60H38Q48 10 4 46Q0 24-10 44Q-46 10-38-60Z', mau, 'stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"')}</g>`
        }
        // Mực đeo kính râm.
        const deo = muot((ta - 5.05) / 0.35)
        if (ta > 4.55) {
          const [kx, ky] = Mm.raSan(p, [p.gx * 6.8, -52 + p.gy * 6.4]), Y = tron(ky + 150, ky, deo), X = tron(kx + 120, kx, deo)
          if (ta > 5.0) o += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(p.rot)})">${[-1, 1].map((b) => hop(b * 42 - 36, -26, b * 42 + 36, 30, 22, '#14202b', 'stroke="#ffd23c" stroke-width="9"') + net(`M${b * 42 - 22} -10l18 -8`, '#8fd3f4', 8)).join('')}${net('M-8-8Q0-16 8-8', '#ffd23c', 9)}${net('M-78-8L-108-20M78-8L108-20', '#ffd23c', 9)}</g>`
          const tua_ = muot((ta - 4.95) / 0.2) * (1 - muot((ta - 5.55) / 0.3))
          if (tua_ > 0.02) voi(T[1], Mm, p, [23, -37], [X + 190, Y + 130], [X + 78, Y + 4], tua_); else nghi(T[1], Mm, p, 1, p.hien > 0.5 ? 1 : 0)
          nghi(T[0], Mm, p, -1, p.hien > 0.5 ? 1 : 0)
        } else { nghi(T[0], Mm, p, -1, 0); nghi(T[1], Mm, p, 1, 0) }
        for (let i = 0; i < 5; i++) o += toe(HOA_CHO[i][0], HOA_CHO[i][1], (ta - QUET[i] - 0.45) / 0.35, { n: 10, r: 104, d: 40, w: 11, mau: MAU_HOA[i] })
        ve(mo(h, o))
      }
    },
  }
}
