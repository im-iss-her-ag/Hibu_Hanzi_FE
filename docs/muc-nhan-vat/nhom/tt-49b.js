/* CHỮ TRỪU TƯỢNG · 49. Đồ vật, nền tảng, khuôn mẫu   (giao-viec-22.md)
   Mẻ 6: 规 艺 技 籍 命 怀 偶 貌 样 张 俗. Hàm nhỏ ở đầu chép từ tt-49.js. */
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

  /* ---------- Hàm riêng của phần 48 ---------- */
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
  const may = (X, Y, k, m = '#fffdf6') => `<g transform="translate(${f(X)} ${f(Y)}) scale(${r2(k)})">${mien('M-110 30Q-150 24-136-8Q-124-34-88-26Q-74-70-24-60Q14-92 56-52Q98-66 106-26Q150-22 140 10Q134 34 100 30Z', m)}</g>`
  const VT = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  const vienDo = (m, p, D, a, w = 17) => (a <= 0.02 ? '' : theo(m, p, mo(a, `<path d="${D}" fill="none" stroke="#e2231a" stroke-width="${w}" stroke-linejoin="round"/>`)))
  const dauX = (x, y, k) => G(x, y, 0, k, cham(0, 0, 60, '#e2402f', 'stroke="#fffdf6" stroke-width="9"') + net('M-24-24L24 24M24-24L-24 24', '#fffdf6', 18))
  const AO49 = 'M-25-33Q0-28 25-33L29-10Q0-3-29-10Z'
  const aoMau = (m, extra = '') => mien(AO49, m, 'stroke="#fffdf6" stroke-width="2.400" stroke-linejoin="round"') + extra
  /** Khối chữ nhật theo góc trái trên và bề rộng, bề cao. */
  const khoiW = (x, y, w, h, r, m, a) => hop(x, y, x + w, y + h, r, m, a)
  /** Đồ vật phẳng một màu, không mắt (mat.to = 0) hoặc có mắt. */
  const hinhTron = (x, y, r) => `M${f(x - r)} ${f(y)}C${f(x - r)} ${f(y - r * 0.55)} ${f(x - r * 0.55)} ${f(y - r)} ${f(x)} ${f(y - r)}C${f(x + r * 0.55)} ${f(y - r)} ${f(x + r)} ${f(y - r * 0.55)} ${f(x + r)} ${f(y)}C${f(x + r)} ${f(y + r * 0.55)} ${f(x + r * 0.55)} ${f(y + r)} ${f(x)} ${f(y + r)}C${f(x - r * 0.55)} ${f(y + r)} ${f(x - r)} ${f(y + r * 0.55)} ${f(x - r)} ${f(y)}Z`
  const khoiD = (w, h, r = 24) => hopTron(-w / 2, -h, w / 2, 0, r)
  const vat49 = (ten, w, h, D, mau, mat = { x: 0, y: -h / 2, to: 0 }) => vat(ten, w, h, D, mat, () => [], { mau: { mau } })

  /* ================= 规: bảng nội quy bể bơi, đang chạy đọc xong thì đi chậm ================= */
  NHAN_VAT.bangquy49 = vat49('Bảng nội quy', 780, 364, khoiD(780, 364, 44), '#2f78b5')
  /** Mực tí hon trên biển báo, tâm (0, 0). */
  const mucNho = () => mien('M0-44C18-44 26-22 23 2L30 24C20 18 16 20 13 34C7 22 3 22 0 36C-3 22-7 22-13 34C-16 20-20 18-30 24L-23 2C-26-22-18-44 0-44Z', M.muc) + cham(-9, -10, 5.5, '#fffdf6') + cham(9, -10, 5.5, '#fffdf6')
  const HINH_CAM = [
    () => `<g transform="translate(12 -2) rotate(28)">${mucNho()}</g>` + net('M-62-18h28M-66 6h34M-54 30h26', M.muc, 9),
    () => `<g transform="translate(0 -18) scale(0.9)">${mucNho()}</g>` + net('M-48 46Q0 66 48 46M-44 20v-44M-56-12l12-14l12 14', M.muc, 9),
    () => mien('M-30-6L30-6L0 60Z', '#d8a257', 'stroke="#7a4f22" stroke-width="6" stroke-linejoin="round"') + cham(0, -26, 33, '#f27d9b', 'stroke="#9c3a55" stroke-width="6"') + cham(0, -62, 10, '#e2231a'),
  ]
  const BIEN_Y = 396
  CANH.规 = {
    lon: 1, dat: 850, D: 7.8,
    vai: { bang: { ai: 'bangquy49', x: 512, y: BIEN_Y, lon: 1 }, muc: { ai: 'muctinh', x: 190, y: 852, lon: 3.3, them: ['mieng 0 cuoito 1.75 o 2.5 ngang 4.6 cuoi 7.0 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); the.bang.dat = 0
      const chay = tron1(ta / 1.75), di = kep((ta - 4.9) / 2.2)
      const X = tron(190, 470, ta < 1.75 ? kep(ta / 1.75) * 0.6 + chay * 0.4 : 1) + 340 * muot(di)
      const nhot = ta > 4.9 && ta < 7.1 ? Math.abs(S((ta - 4.9) * PI * 2)) : 0
      toiCho(p, vai.muc.m, X, 852)
      if (ta < 1.6) { chanChay(p, ta * 3.4, 1); p.rot += 17; p.dy -= 6 * Math.abs(S(ta * 11)); p.gx = 0.9 }
      else if (ta < 2.5) { p.rot += tron(17, -13, tron1((ta - 1.6) / 0.25)) * (1 - tron1((ta - 2.1) / 0.35)); p.q += 0.1 * rung(ta, 1.8, 20, 7) }
      if (ta > 2.1 && ta < 4.6) { p.gy = -1; p.gx = ta < 3.0 ? -0.6 : ta < 3.8 ? 0 : 0.6 }
      p.q += 0.12 * xung(ta, 4.55, 4.75) + 0.12 * xung(ta, 4.75, 4.95)
      if (ta > 4.9 && ta < 7.1) { chanChay(p, (ta - 4.9) * 1.1, 0.55); p.dy -= 7 * nhot; p.gx = 0.8 }
      if (ta > 7.1) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), cot = lop(x, x.sau), bien = el(x.truoc, 'g'), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.bang.m.g.after(bien)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#dff1f4') + net('M70 470h130M820 520h140M120 600h90', '#bfe0e6', 14)
        s += khoiW(-20, 800, 1044, 90, 0, '#f0d9ae') + net('M-20 800H1044', '#b9905c', 9) + net('M150 806v62M370 806v62M590 806v62M810 806v62', '#d2b27e', 7)
        s += khoiW(-20, 868, 1044, 190, 0, '#5ab3e0') + net('M-20 872H1044', '#fffdf6', 16)
        const w = (ta * 40) % 160
        for (const [y, l] of [[930, 0], [990, 80]]) s += net([-1, 0, 1, 2, 3, 4, 5, 6, 7].map((i) => `M${f(i * 160 + w + l - 90)} ${y}q22-18 44 0t44 0`).join(''), '#cdeefb', 11)
        sau(mo(h, s))
        cot(mo(h, khoiW(236, 380, 30, 430, 8, '#8f9aa3', VT) + khoiW(758, 380, 30, 430, 8, '#8f9aa3', VT)))
        let b = khoiW(142, 54, 740, 316, 28, '#fffdf6')
        HINH_CAM.forEach((hinh, i) => {
          const t0 = 2.55 + i * 0.65, sang = tron1((ta - t0) / 0.15) * (1 - tron1((ta - t0 - 0.65) / 0.15)), k = 1 + 0.14 * sang
          b += G(272 + i * 240, 212, 0, k * 1.2, cham(0, 0, 90, sang > 0.3 ? '#ffe873' : '#fffdf6') + hinh() + cham(0, 0, 90, 'none', 'stroke="#e2231a" stroke-width="17"') + net('M-62-62L62 62', '#e2231a', 14))
        })
        sua1(bien, mo(h, b))
        let c = ''
        const X = Mm.raSan(p, [0, 0])[0]
        if (ta < 1.6) c += mo(1 - tron1((ta - 1.4) / 0.2), net(`M${f(X - 170)} 600h-70M${f(X - 180)} 680h-100M${f(X - 165)} 760h-80`, '#4a8fb0', 16))
        if (ta > 1.65 && ta < 2.4) { const u = (ta - 1.65) / 0.75; c += mo(1 - u, [0, 1, 2].map((i) => cham(f(X + 130 + i * 46 + u * 60), f(846 - i * 14 - u * 30), f(30 - i * 5 + u * 12), '#fffdf6', 'stroke="#b9905c" stroke-width="6"')).join('')) }
        if (ta > 5.1) for (let i = 0; i < 6; i++) { const t0 = 5.1 + i * 0.34, x0 = 340 + i * 62; if (ta > t0 && x0 < X - 120) c += `<ellipse cx="${x0}" cy="${i % 2 ? 846 : 828}" rx="20" ry="9" fill="#8fb9cc"/>` }
        ve(mo(h, c))
        thaTua(T[0], Mm, p, -1); if (ta < 1.6) chuyen(T[1], Mm, p, 1, 1, Mm.raSan(p, [56, -40]), Mm.raSan(p, [52, -14 + 10 * S(ta * 21)])); else thaTua(T[1], Mm, p, 1)
        o_(mo(h, ta > 7.1 ? chumSao([[X - 180, 560, 34], [X + 160, 520, 28], [X + 180, 700, 22]], ta, tron1((ta - 7.1) / 0.3), '#f2a81a') : ''))
      }
    },
  }

  /* ================= 艺: bốn môn nghệ thuật, chạm món nào diễn món ấy ================= */
  const D_NOT = 'M-6 -176L58 -150C78 -140 80 -112 66 -92C64 -116 48 -126 22 -128L20 -40C22 -14 -2 4 -30 2C-58 0 -68 -26 -54 -44C-42 -60 -20 -62 -8 -56L-6 -176Z'
  NHAN_VAT.co49 = vat('Cọ vẽ', 90, 200, 'M-12 -200Q0 -206 12 -200L16 -92Q30 -86 30 -70L28 -56C40 -30 24 -6 0 2C-24 -6 -40 -30 -28 -56L-30 -70Q-30 -86 -16 -92Z', { x: 11, y: -134, to: 0.7 }, () => [], { mau: { mau: '#c98a3c' } })
  NHAN_VAT.notnhac49 = vat49('Nốt nhạc', 140, 180, D_NOT, '#7b52c9', { x: 14, y: -30, to: 0.75 })
  NHAN_VAT.giaymua49 = vat49('Váy múa', 200, 124, 'M-30 -122Q0 -108 30 -122L23 -74C62 -68 98 -40 102 -14Q84 2 68 -10Q50 8 34 -8Q17 9 0 -6Q-17 9 -34 -8Q-50 8 -68 -10Q-84 2 -102 -14C-98 -40 -62 -68 -23 -74Z', '#f08db2', { x: 12, y: -44, to: 0 })
  const D_BINH = 'M-40 -156Q0 -166 40 -156L30 -124C80 -104 84 -36 46 -2Q0 4 -46 -2C-84 -36 -80 -104 -30 -124Z'
  NHAN_VAT.cucdat49 = vat49('Bình gốm', 160, 160, D_BINH, '#cf7446', { x: 22, y: -66, to: 0 })
  const CHO_NGHE = { co: [180, 430], not: [842, 420], giay: [160, 730], dat: [864, 730] }
  const CHAM_T = { co: 0.55, not: 2.1, giay: 3.6, dat: 5.1 }
  CANH.艺 = {
    lon: 1, dat: 940, D: 8,
    vai: { co: { ai: 'co49', x: 180, y: 430, lon: 1.35 }, not: { ai: 'notnhac49', x: 842, y: 420, lon: 1.25 }, giay: { ai: 'giaymua49', x: 160, y: 730, lon: 1.3 }, dat: { ai: 'cucdat49', x: 864, y: 730, lon: 1.25 }, muc: { ai: 'muctinh', x: 512, y: 928, lon: 3.5, them: ['mieng 0 cuoi 2.55 o 2.8 cuoito 3.0 o 3.5 cuoi 4.2 cuoito 5.0 cuoi 6.3 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); quayDuoc(vai.muc.m)
      // Mỗi món bay tới chạm mực rồi về chỗ.
      for (const k of ['co', 'not', 'giay', 'dat']) {
        const q = the[k], [x0, y0] = CHO_NGHE[k], t0 = CHAM_T[k], u = tron1((ta - t0) / 0.3) * (1 - tron1((ta - t0 - 0.45) / 0.3))
        const s = x0 < 512 ? -1 : 1
        if (k !== 'dat') toiCho(q, vai[k].m, tron(x0, 512 + s * 228, u), tron(y0, k === 'giay' ? 800 : 590, u))
        q.dy += 6 * S(ta * 2.4 + x0); q.dat = 0; q.rot += s * 8 * S(PI * u) + 3 * S(ta * 1.7 + y0)
        if (ta > t0 + 0.2 && ta < t0 + 1.2) q.mat = 'vui'
      }
      // Cục đất bay xuống cho mực nặn.
      const xuong = tron1((ta - 5.1) / 0.4)
      toiCho(the.dat, vai.dat.m, tron(872, 796, xuong), tron(730, 934, xuong) + 6 * S(ta * 2.4) * (1 - xuong))
      if (ta > 6.25) the.dat.hien = 0.001
      if (ta > 3.92 && ta < 5.1) the.giay.hien = 0.001 // mực đang mặc
      toiCho(p, vai.muc.m, tron(512, 430, tron1((ta - 5.05) / 0.4) * (1 - tron1((ta - 7.0) / 0.4))), 928)
      if (ta > 0.85 && ta < 2.0) { p.rot += 7 * S((ta - 0.85) * 5.5); p.gy = -0.8; p.gx = 0.8 * S((ta - 0.85) * 5.5) }
      if (ta > 2.45 && ta < 3.5) { p.rot += 10 * S((ta - 2.45) * 6.3); p.mat = 'vui'; p.q += 0.05 * S(ta * 12.6) }
      if (ta > 3.9 && ta < 5.0) { const c = C((ta - 3.9) / 1.1 * PI * 4); p.hep = (c < 0 ? -1 : 1) * Math.max(0.5, Math.abs(c)); p.dy -= 16; p.mat = 'vui' }
      if (ta > 5.5 && ta < 6.6) { p.gx = 0.9; p.gy = 0.8 }
      if (ta > 6.9) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), net_ = lop(x, x.sau), long_ = lop(x), mat_ = lop(x), vay = lop(x), ve = lop(x), tuong = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#fdeccf') + khoiW(-20, 860, 1044, 190, 0, '#c98f56') + net('M-20 860H1044', '#8a5a30', 12)
        s += `<ellipse cx="512" cy="930" rx="300" ry="52" fill="#fff6d6"/>`
        for (const b of [-1, 1]) s += mien(`M${512 + b * 540} -20L${512 + b * 390} -20C${512 + b * 440} 110 ${512 + b * 500} 150 ${512 + b * 540} 180Z`, '#c23a34', VT)
        sau(mo(h, s))
        // Cọ: dải màu cầu vồng vắt trên đầu.
        const u1 = tron1((ta - 0.9) / 0.8), tan = 1 - tron1((ta - 2.2) / 0.3)
        let n = ''
        if (u1 > 0.01 && tan > 0.01) n = ['#e2402f', '#f2b632', '#2fa85a', '#3f7fd0'].map((m, i) => { const r = 270 - i * 30, a = PI + PI * u1; return net(`M${512 - r} 480A${r} ${r} 0 0 1 ${f(512 + r * C(a))} ${f(480 + r * S(a))}`, m, 28) }).join('')
        net_(mo(h * tan, n))
        long_(mo(h, theo(x.vai.co.m, the.co, mien('M-26 -74Q-34 -66 -34 -52C-44 -22 -26 -6 0 4C26 -6 44 -22 34 -52Q34 -66 26 -74Z', '#d63a3a', 'stroke="#fffdf6" stroke-width="6"') + mien('M-18 -96H18L30 -70H-30Z', '#aab4bd', 'stroke="#fffdf6" stroke-width="6"'))))
        // Mắt của bốn món.
        const mon = (k, X, Y, d, r) => { const m = x.vai[k].m, q = the[k], t0 = CHAM_T[k]; m.matG.style.display = 'none'; return q.hien < 0.01 ? '' : theo(m, q, mat2(X, Y, d, r, { gx: X < 0 ? -0.3 : 0.2, gy: 0.4, kieu: ta > t0 + 0.2 && ta < t0 + 1.2 ? 'vui' : chop(ta, t0) })) }
        mat_(mo(h, mon('co', 0, -36, 15, 11) + mon('not', -30, -28, 14, 10) + mon('giay', 0, -44, 18, 12) + mon('dat', 0, -72, 24, 14)))
        // Váy múa.
        const mua = tron1((ta - 3.85) / 0.2) * (1 - tron1((ta - 5.0) / 0.2))
        vay(mo(h * mua, theo(Mm, p, mien('M-30-27Q0-21 30-27L60-8Q45-2 36-9Q24 0 12-7Q0 2-12-7Q-24 0-36-9Q-45-2-60-8Z', '#f4a3c0', 'stroke="#fffdf6" stroke-width="2.4" stroke-linejoin="round"'))))
        // Nốt nhạc bay ra khi hát.
        let c = ''
        if (ta > 2.5 && ta < 3.6) for (let i = 0; i < 4; i++) { const u = kep((ta - 2.5 - i * 0.17) / 0.7); if (u > 0 && u < 1) { const s_ = i % 2 ? 1 : -1; c += G(512 + s_ * (170 + 120 * u), 660 - 290 * u + 20 * S(u * 9), s_ * 14, 0.42, mien(D_NOT, ['#e2402f', '#2f78b5', '#2fa85a', '#f2a81a'][i], 'stroke="#fffdf6" stroke-width="12"')) } }
        ve(mo(h, c))
        // Nặn xong: bình gốm có hoa văn.
        let t = ''
        if (ta > 6.25) {
          const k = nay((ta - 6.25) / 0.4)
          t = G(796, 934, 0, 1.4 * k, mien(D_BINH, '#cf7446', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + net('M-26 -120Q0 -114 26 -120', '#fff0d0', 8) + net('M-52 -22l17 -15l17 15l18 -15l18 15l17 -15l17 15', '#2f78b5', 8) + mat2(0, -78, 24, 14, { gx: -0.6, kieu: 'vui' }) + net('M-12 -56Q0 -46 12 -56', M.muc, 6))
        }
        tuong(mo(h, t))
        // Tua theo từng môn.
        const nan = ta > 5.5 && ta < 6.55
        if (ta > 0.85 && ta < 2.0) { const u = tron1((ta - 0.85) / 0.2) * (1 - tron1((ta - 1.8) / 0.2)), a = PI + PI * u1; chuyen(T[1], Mm, p, 1, u, Mm.raSan(p, [66, -40]), [752 + 56 * C(a), 600 + 90 * S(a)]); thaTua(T[0], Mm, p, -1) }
        else if (mua > 0.01) { chuyen(T[0], Mm, p, -1, mua, Mm.raSan(p, [-62, -60]), Mm.raSan(p, [-34, -112])); chuyen(T[1], Mm, p, 1, mua, Mm.raSan(p, [62, -60]), Mm.raSan(p, [34, -112])) }
        else if (nan) { const u = tron1((ta - 5.5) / 0.2), z = 22 * S(ta * 19); den(T[0], Mm, p, -1, tron2(Mm.raSan(p, [-50, -30]), [560, 990], u), tron2(Mm.raSan(p, [-42, -6]), [722 + z, 900], u)); den(T[1], Mm, p, 1, tron2(Mm.raSan(p, [50, -30]), [720, 760], u), tron2(Mm.raSan(p, [42, -6]), [850 - z, 862], u)) }
        else if (ta > 6.9) { const u = tron1((ta - 6.9) / 0.3); for (const b of [-1, 1]) chuyen(T[(b + 1) / 2], Mm, p, b, u, Mm.raSan(p, [b * 64, -30]), Mm.raSan(p, [b * 72, -66])) }
        else { thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1) }
        let o = ''
        for (const k of ['co', 'not', 'giay', 'dat']) { const t0 = CHAM_T[k] + 0.3; if (ta > t0 && ta < t0 + 0.4 && k !== 'dat') { const s_ = CHO_NGHE[k][0] < 512 ? -1 : 1; o += chumSao([[512 + s_ * 150, k === 'giay' ? 690 : 500, 44], [512 + s_ * 214, k === 'giay' ? 640 : 450, 28]], ta, 1, '#f2a81a') } }
        if (ta > 6.3) o += chumSao([[940, 800, 26], [690, 690, 30]], ta, tron1((ta - 6.3) / 0.3), '#f2a81a')
        if (ta > 7.1) o += chumSao([[330, 420, 36], [700, 390, 30], [320, 830, 24]], ta, tron1((ta - 7.1) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 技: đi xe một bánh, tung năm quả bóng không rơi ================= */
  NHAN_VAT.banhxe49 = vat49('Bánh xe', 250, 250, hinhTron(0, -125, 125), '#3d4650')
  const MAU_BONG = ['#e2402f', '#f2b632', '#3f7fd0', '#2fa85a', '#9b59b6']
  MAU_BONG.forEach((m, i) => { NHAN_VAT['bongxiec49_' + i] = vat49('Quả bóng', 96, 96, hinhTron(0, -48, 48), m, { x: 0, y: -52, to: 0 }) })
  const XE_Y = 940, TAM_Y = XE_Y - 125, YEN_Y = 668
  const viTriXe = (ta) => 512 + 62 * S(ta * 1.9) * (1 - tron1((ta - 5.4) / 0.6))
  CANH.技 = {
    lon: 1, dat: XE_Y, D: 7.8,
    vai: { b0: { ai: 'bongxiec49_0', x: 282, y: 598 }, b1: { ai: 'bongxiec49_1', x: 330, y: 300 }, b2: { ai: 'bongxiec49_2', x: 512, y: 208 }, b3: { ai: 'bongxiec49_3', x: 694, y: 300 }, b4: { ai: 'bongxiec49_4', x: 742, y: 598 }, banh: { ai: 'banhxe49', x: 512, y: XE_Y }, muc: { ai: 'muctinh', x: 512, y: YEN_Y, lon: 3.1, them: ['mieng 0 cuoi 2.0 cuoito 3.6 cuoi 5.9 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      const X = viTriXe(ta), nghieng = 7 * C(ta * 1.9) * (1 - tron1((ta - 5.4) / 0.6))
      toiCho(p, vai.muc.m, X, YEN_Y); p.rot += nghieng
      toiCho(the.banh, vai.banh.m, X, XE_Y)
      chanChay(p, ta * 1.8 * (1 - tron1((ta - 5.4) / 0.8) * 0.999), 0.5)
      const xong = tron1((ta - 5.3) / 0.55)
      if (ta < 5.3) { p.gy = -0.9; p.gx = 0.6 * S(ta * 5) } else if (ta > 5.9) p.mat = 'vui'
      const [hx, hy] = vai.muc.m.raSan(p, [0, -118])
      // Vòng bóng: cung trên từ tua trái sang tua phải, rồi luồn sau lưng quay về.
      const DICH = [[X - 240, 560], [X - 240, 472], [hx, hy - 42], [X + 240, 472], [X + 240, 560]]
      for (let i = 0; i < 5; i++) {
        const q = the['b' + i], u = (((ta * 0.62 + i / 5) % 1) + 1) % 1
        let bx, by
        if (u < 0.76) { const a = PI * (u / 0.76); bx = X - 240 * C(a); by = 562 - 385 * S(a) } else { const v = (u - 0.76) / 0.24; bx = X + 240 - 480 * v; by = 562 + 60 * S(PI * v) }
        const [dx, dy] = DICH[i]
        toiCho(q, vai['b' + i].m, tron(bx, dx, xong), tron(by, dy, xong) + 48); q.dat = 0
      }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), khung = lop(x, x.sau), nan = el(x.truoc, 'g'), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.banh.m.g.after(nan)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, X = viTriXe(ta)
        let s = nen('#ffe9c2')
        for (let i = 0; i < 8; i++) s += mien(`M${i * 128} -20h128v70q-64 56-128 0Z`, i % 2 ? '#fffdf6' : '#e2554a')
        s += khoiW(-20, 920, 1044, 130, 0, '#d9a86a') + net('M-20 920H1044', '#8a5a30', 11) + `<ellipse cx="512" cy="962" rx="360" ry="34" fill="#e8c088"/>`
        sau(mo(h, s))
        khung(mo(h, net(`M${f(X)} ${TAM_Y}L${f(X)} ${YEN_Y}`, '#fffdf6', 44) + net(`M${f(X)} ${TAM_Y}L${f(X)} ${YEN_Y}`, '#8f9aa3', 30)))
        const g = (X - 512) / 125 + ta * 2.4 * (1 - tron1((ta - 5.4) / 0.6))
        let n = cham(f(X), TAM_Y, 96, '#dfe6ec', 'stroke="#fffdf6" stroke-width="8"')
        n += net([0, 1, 2].map((i) => { const a = g + (i * PI) / 3; return `M${f(X - 92 * C(a))} ${f(TAM_Y - 92 * S(a))}L${f(X + 92 * C(a))} ${f(TAM_Y + 92 * S(a))}` }).join(''), '#8f9aa3', 12)
        n += cham(f(X), TAM_Y, 26, '#e2554a', 'stroke="#fffdf6" stroke-width="6"')
        n += net(`M${f(X - 70)} ${YEN_Y + 6}H${f(X + 70)}`, '#fffdf6', 50) + net(`M${f(X - 70)} ${YEN_Y + 6}H${f(X + 70)}`, '#7a4a2a', 34)
        sua1(nan, mo(h, n))
        for (const b of [-1, 1]) {
          const z = 30 * S(ta * 0.62 * 5 * PI * 2 + (b > 0 ? PI : 0)) * (1 - tron1((ta - 5.3) / 0.5))
          den(T[(b + 1) / 2], Mm, p, b, [X + b * 190, 660 + z * 0.5], [X + b * 232, 596 + z])
        }
        o_(mo(h, ta > 5.9 ? chumSao([[150, 330, 40], [870, 330, 34], [250, 190, 28], [780, 180, 40], [860, 760, 28]], ta, tron1((ta - 5.9) / 0.3), '#f2a81a') : ''))
      }
    },
  }
  /* ================= 籍: thư viện cổ, mở cuộn thẻ tre bên chồng sách khâu chỉ ================= */
  NHAN_VAT.chongsach49 = vat49('Chồng sách cổ', 250, 270, khoiD(250, 270, 18), '#31507e')
  NHAN_VAT.cuontre49 = vat49('Cuộn thẻ tre', 150, 110, khoiD(150, 110, 46), '#c9a25a')
  const SACH_X = 858, BAN_C = 800
  CANH.籍 = {
    lon: 1, dat: BAN_C, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 370, y: 806, lon: 3.7, them: ['mieng 0 ngang 1.1 cuoi 3.0 o 3.6 cuoi 5.6 cuoito'] }, sach: { ai: 'chongsach49', x: SACH_X, y: BAN_C }, cuon: { ai: 'cuontre49', x: 370, y: 920 } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0; the.sach.dat = 0; the.cuon.dat = 0
      if (ta > 1.3) the.cuon.hien = 0.001
      p.q += 0.05 * xung(ta, 1.1, 1.4)
      if (ta < 1.3) p.gy = 0.9
      else if (ta < 3.0) { p.gy = 0.9; p.gx = 0.5 * S(ta * 6) }
      else if (ta < 5.5) { p.gy = 0.9; p.gx = tron(0.9, -0.9, ((ta - 3.0) % 0.85) / 0.85); p.rot += 2.5 * S(ta * 3) }
      else p.mat = ta < 6.4 ? 'long' : 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ban = lop(x), sachTren = el(x.truoc, 'g'), tre = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.sach.m.g.after(sachTren)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#e9d3a6')
        for (const y of [150, 300]) {
          s += khoiW(30, y, 964, 22, 6, '#8a5a30')
          for (let i = 0; i < 6; i++) { const X = 90 + i * 162 + (y > 200 ? 40 : 0); if (X > 960) continue; s += (i + (y > 200)) % 2 ? [[-26, 0], [26, 0], [0, -44]].map(([a, b]) => cham(X + a, y - 27 + b, 26, '#c9a25a', 'stroke="#8a6a30" stroke-width="7"')).join('') : [0, 1, 2].map((j) => khoiW(X - 52 + j * 4, y - 28 - j * 28, 104, 26, 5, ['#8a3b32', '#31507e', '#3f6b4f'][j])).join('') }
        }
        sau(mo(h, s))
        ban(mo(h, khoiW(-20, BAN_C - 4, 1044, 260, 0, '#9a6236') + net(`M-20 ${BAN_C - 4}H1044`, '#5f3a1e', 13)))
        // Gáy khâu chỉ của chồng sách.
        let b = ''
        for (let i = 0; i < 4; i++) {
          const y = BAN_C - 66 - i * 66, lech = [0, 10, -8, 6][i], mau = ['#31507e', '#8a3b32', '#3f6b4f', '#31507e'][i]
          b += G(SACH_X + lech, y, 0, 1, khoiW(-122, 0, 244, 62, 8, mau, VT) + khoiW(-72, 40, 190, 16, 3, '#f6ead0') + net('M-92 4V58M-122 16H-92M-122 32H-92M-122 48H-92', '#fffdf6', 6) + khoiW(-52, 9, 130, 22, 4, '#f6ead0'))
        }
        sua1(sachTren, mo(h, b))
        // Thẻ tre trải dần từ giữa ra hai đầu.
        const mo_ = tron1((ta - 1.3) / 1.5), nua = tron(56, 318, mo_), X0 = 370
        let t = ''
        if (ta > 1.3) {
          const n = 11, buoc = 58
          for (let i = 0; i < n; i++) {
            const X = X0 + (i - (n - 1) / 2) * buoc
            if (Math.abs(X - X0) > nua - 24) continue
            const sang = ta > 3.0 && ta < 5.5 && Math.floor((((ta - 3.0) % 0.85) / 0.85) * n) === n - 1 - i
            t += khoiW(X - 26, 828, 52, 150, 9, sang ? '#ffe58a' : i % 2 ? '#e3c27a' : '#d8b266', 'stroke="#fffdf6" stroke-width="5"') + net(`M${X} 852v16M${X} 884v22M${X} 922v12M${X} 948v10`, '#5f3a1e', 10)
          }
          t += net(`M${f(X0 - nua + 30)} 842H${f(X0 + nua - 30)}M${f(X0 - nua + 30)} 964H${f(X0 + nua - 30)}`, '#a8322a', 7)
          for (const k of [-1, 1]) { const X = X0 + k * nua; t += khoiW(X - 30, 814, 60, 178, 28, '#c9a25a', VT) + net(`M${X - 30} 850h60M${X - 30} 956h60`, '#a8322a', 9) }
        }
        tre(mo(h, t))
        for (const k of [-1, 1]) {
          const u = tron1((ta - 0.85) / 0.35), B = [X0 + k * tron(150, 390, mo_), 760], C_ = [X0 + k * (nua + 6), 850]
          chuyen(T[(k + 1) / 2], Mm, p, k, u, B, C_)
        }
        // Bụi vàng bay lên.
        let o = ''
        if (ta > 2.2) for (let i = 0; i < 18; i++) {
          const goc_ = i % 3 === 0 ? SACH_X : X0 + ((i * 97) % 600) - 300, u = (((ta - 2.2) * 0.42 + i * 0.137) % 1), y0 = i % 3 === 0 ? 540 : 830
          const X = goc_ + 30 * S(ta * 2 + i), Y = y0 - u * 430
          if (Math.abs(X - 370) < 130 && Y > 330) continue
          o += ngoiSao(X, Y, (8 + (i % 4) * 5) * S(PI * u), '#e6a11a')
        }
        o_(mo(h * tron1((ta - 2.2) / 0.5), o))
      }
    },
  }

  /* ================= 命: ba trái tim, vấp ngã mất một, ôm chặt hai trái còn lại ================= */
  const D_TIM = 'M0 0C-72 -46 -78 -78 -66 -98C-50 -124 -14 -122 0 -92C14 -122 50 -124 66 -98C78 -78 72 -46 0 0Z'
  NHAN_VAT.timmang49 = vat49('Trái tim', 140, 114, D_TIM, '#e2402f', { x: 0, y: -60, to: 0 })
  const DAT_M = 912, TIM_X = [-142, 0, 142]
  CANH.命 = {
    lon: 1, dat: DAT_M, D: 8,
    vai: { muc: { ai: 'muctinh', x: 250, y: DAT_M, lon: 3.3, them: ['mieng 0 cuoi 1.6 o 2.2 meo 3.3 o 4.0 ngang 4.8 cuoi 6.8 cuoito'] }, t0: { ai: 'timmang49', x: 108, y: 420 }, t1: { ai: 'timmang49', x: 250, y: 420 }, t2: { ai: 'timmang49', x: 392, y: 420 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P')
      const di = kep(ta / 1.55), nga = tron1((ta - 1.55) / 0.35), day = tron1((ta - 2.9) / 0.5)
      const X = tron(250, 440, di) + 90 * nga - 40 * day
      toiCho(p, vai.muc.m, X, DAT_M)
      if (ta < 1.55) { chanChay(p, ta * 2.2, 1); p.dy -= 6 * Math.abs(S(ta * 11)); p.gx = 0.8 }
      p.rot += 56 * nga * (1 - day); p.dy -= 30 * S(PI * kep((ta - 1.55) / 0.4)); p.q += 0.2 * rung(ta, 1.9, 20, 7)
      if (ta > 1.55 && ta < 2.9) p.mat = 'xx'
      else if (ta > 2.9 && ta < 3.8) { p.gy = -0.9; p.gx = 0.7 } else if (ta > 3.8 && ta < 4.8) p.gy = -0.9
      else if (ta > 4.8) p.mat = ta > 6.8 ? 'vui' : 'chat'
      p.q += 0.07 * xung(ta, 5.1, 5.6) + 0.07 * xung(ta, 5.9, 6.4)
      // Tim đi theo đầu; hai trái còn lại được kéo xuống ôm trước bụng.
      const om = tron1((ta - 4.15) / 0.6), dap = 1 + 0.08 * Math.max(0, S(ta * 7))
      for (let i = 0; i < 3; i++) {
        const q = the['t' + i], m = vai['t' + i].m
        q.dat = 0
        let hx = X + TIM_X[i] + (ta > 1.55 && ta < 3.4 ? 10 * S(ta * 30) * (1 - nga * 0.6) : 0), hy = 420 + 7 * S(ta * 3 + i)
        if (i < 2) {
          const [ox, oy] = vai.muc.m.raSan(p, [(i ? 1 : -1) * 21, 7])
          hx = tron(hx, ox, om) + (i ? 1 : -1) * 160 * S(PI * om); hy = tron(hy, oy, om)
          q.rot += (i ? 1 : -1) * 9 * om
          q.hien = tron(1, 0.95, om) * (ta > 4.8 ? dap : 1)
        } else {
          const roi = kep((ta - 2.35) / 0.9)
          hx += 90 * roi; hy += 440 * roi * roi - 90 * S(PI * Math.min(1, roi * 2)); q.rot += 110 * roi
          if (ta > 2.0 && ta < 2.35) q.rot += 14 * S(ta * 60)
          q.hien = roi >= 1 ? 0.001 : 1
        }
        toiCho(q, m, hx, hy)
      }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#c3e6ff')
        for (const [X, Y] of [[120, 130], [760, 230]]) s += mien(`M${X} ${Y}h40v-32h56v-28h72v28h48v32h40v44H${X}Z`, '#fffdf6')
        s += khoiW(-20, DAT_M - 4, 1044, 160, 0, '#b86f3c') + khoiW(-20, DAT_M - 4, 1044, 34, 0, '#6cc04a') + net(`M-20 ${DAT_M + 32}H1044M-20 ${DAT_M + 82}H1044` + Array.from({ length: 11 }, (_, i) => `M${i * 100 + 20} ${DAT_M + 32}v50M${i * 100 + 70} ${DAT_M + 82}v40`).join(''), '#7f4722', 8)
        // Hòn đá làm vấp.
        s += mien(`M556 ${DAT_M}C552 ${DAT_M - 48} 588 ${DAT_M - 68} 616 ${DAT_M - 58}C646 ${DAT_M - 70} 668 ${DAT_M - 34} 664 ${DAT_M}Z`, '#8f8a80', VT)
        // Thanh mạng kiểu trò chơi.
        s += khoiW(32, 30, 280, 92, 26, '#fffdf6', 'stroke="#3d4650" stroke-width="10"')
        for (let i = 0; i < 3; i++) { const mat = i === 2 && ta > 2.35; s += G(92 + i * 80, 106, 0, 0.5 * (i === 2 && ta > 2.35 && ta < 2.75 ? 1.35 : 1), mien(D_TIM, mat ? '#c9ced6' : '#e2402f', `stroke="${mat ? '#8b929c' : '#8a1f16'}" stroke-width="10"`)) }
        sau(mo(h, s))
        let c = ''
        // Mặt tim: vệt bóng, vết nứt.
        for (let i = 0; i < 3; i++) {
          const q = the['t' + i], m = x.vai['t' + i].m
          if (i === 2 && ta > 3.25) continue
          c += theo(m, q, net('M-46-84Q-36-100-20-98', '#ffd0c8', 14) + (i === 2 && ta > 2.0 ? net('M4-96L-14-68L12-48L-8-12', '#fffdf6', 12) : ''))
        }
        if (ta > 1.55 && ta < 2.0) c += chumSao([[890, DAT_M - 20, 40], [370, DAT_M - 20, 28]], ta, 1, '#f2a81a')
        ve(mo(h, c))
        const om = tron1((ta - 3.85) / 0.35)
        for (const b of [-1, 1]) {
          const i = b < 0 ? 0 : 1, q = the['t' + i], m = x.vai['t' + i].m
          const onDinh = tron1((ta - 4.75) / 0.25)
          const B = tron2(Mm.raSan(p, [b * 74, -50]), Mm.raSan(p, [b * 62, 2]), onDinh), C_ = tron2(m.raSan(q, [b * 50, -70]), Mm.raSan(p, [b * 5, 12]), onDinh)
          if (om > 0.01) chuyen(T[i], Mm, p, b, om, B, C_)
          else if (ta > 1.55 && ta < 2.9) chuyen(T[i], Mm, p, b, 1, Mm.raSan(p, [b * 70, -40]), Mm.raSan(p, [b * 66, -70 + 10 * S(ta * 22)]))
          else thaTua(T[i], Mm, p, b)
        }
        let o = ''
        if (ta > 2.0 && ta < 2.9) o += [0, 1, 2].map((i) => { const [a, b] = Mm.raSan(p, [0, -122]); const g = ta * 5 + (i * PI * 2) / 3; return ngoiSao(a + 80 * C(g), b + 22 * S(g) - 20, 24) }).join('')
        if (ta > 6.8) o += chumSao([[X_(p) - 210, 660, 34], [X_(p) + 220, 640, 40], [X_(p) + 190, 830, 24]], ta, tron1((ta - 6.8) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
      function X_(p) { return Mm.raSan(p, [0, 0])[0] }
    },
  }

  /* ================= 怀: mèo con run lạnh, mực mở áo cho chui vào lòng ================= */
  NHAN_VAT.meocon49 = vat49('Mèo con', 150, 180, 'M-62 -116C-64 -142 -60 -170 -50 -184C-40 -178 -28 -168 -22 -162Q0 -170 22 -162C28 -168 40 -178 50 -184C60 -170 64 -142 62 -116C62 -92 50 -78 38 -70C54 -60 62 -48 52 -30Q0 -22 -52 -30C-62 -48 -54 -60 -38 -70C-50 -78 -62 -92 -62 -116Z', '#eb9a3c', { x: 24, y: -124, to: 1 })
  CANH.怀 = {
    lon: 1, dat: 942, D: 8,
    vai: { muc: { ai: 'muctinh', x: 380, y: 938, lon: 4.8, them: ['mieng 0 o 1.3 meo 2.2 cuoi 4.4 cuoito', 'maHong 4.8 9 #ee7f92'] }, meo: { ai: 'meocon49', x: 836, y: 984, lon: 1.45 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.meo; anTay(p, 'T'); anTay(p, 'P'); q.dat = 0
      const nhay = kep((ta - 3.0) / 0.65), vao = muot(nhay)
      const [ox, oy] = vai.muc.m.raSan(p, [0, 19])
      toiCho(q, vai.meo.m, tron(836, ox, vao), tron(984, oy, vao) - 30 * S(PI * nhay))
      q.hien = tron(1, 0.92, vao) - 0.22 * S(PI * nhay)
      const run = 1 - tron1((ta - 4.0) / 0.9)
      q.dx += 6 * S(ta * 55) * run * (ta < 3.0 ? 1 : 0.5); q.rot += 2.5 * S(ta * 41) * run + 4 * S(ta * 2) * (1 - run)
      q.q += 0.12 * xung(ta, 2.75, 3.0) * 1 + 0.16 * rung(ta, 3.65, 20, 6)
      if (ta < 3.0) { q.gx = -0.8 } else if (ta > 4.6) q.mat = 'vui'
      if (ta < 1.3) { p.gx = 0.9; p.gy = 0.6 } else if (ta < 2.2) { p.gx = 0.9; p.gy = 0.6; p.rot += 6 * tron1((ta - 1.3) / 0.3) * (1 - tron1((ta - 2.0) / 0.3)) } else if (ta < 3.7) { p.gx = 0.9 * (1 - vao); p.gy = 0.4 + 0.6 * vao } else if (ta < 5.0) p.gy = 1
      else p.mat = 'vui'
      p.q += 0.08 * rung(ta, 3.65, 20, 6)
      p.rot += 3 * S((ta - 5) * 2.6) * tron1((ta - 5.2) / 0.5)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.meo.m, sau = lop(x, x.sau), mat_ = el(x.truoc, 'g'), ao_ = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.meo.m.g.after(mat_)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.meo
        let s = nen('#b9c9e8') + khoiW(-20, 900, 1044, 160, 0, '#f4f8ff') + net('M-20 900Q200 884 420 900T1044 898', '#d6e2f6', 12)
        sau(mo(h, s))
        // Mặt mèo: mũi, miệng, vằn.
        const vui = ta > 4.6
        let m = net('M-16-164l4 18M0-168v22M16-164l-4 18', '#b86a1c', 8) + mien('M-9-106L9-106L0-96Z', '#c0503f') + net(vui ? 'M-20-92Q-10-78 0-92Q10-78 20-92' : 'M-16-82Q-8-92 0-84Q8-92 16-82', M.muc, 6) + net('M-40-102L-78-108M-40-90L-76-84M40-102L78-108M40-90L76-84', '#fffdf6', 5)
        sua1(mat_, mo(h, theo(Mc, q, m)))
        // Áo khoác: hai vạt, mở ra rồi khép lại quanh mèo.
        const moAo = tron1((ta - 2.35) / 0.45) * (1 - tron1((ta - 3.85) / 0.45)), khep = tron1((ta - 3.85) / 0.45)
        const co = tron(-30, -6, khep)
        const vat_ = (b) => `<g transform="translate(${f(b * 30 * moAo)} 0) rotate(${f(-b * 17 * moAo)} ${b * 40} -28)">${mien(`M${b * 40}-31L${b * 12} ${f(co)}L0 ${f(tron(-16, co + 5, khep))}L0 15L${b * 46} 11Q${b * 46}-14 ${b * 40}-31Z`, '#2f7f8f', 'stroke="#fffdf6" stroke-width="1.8" stroke-linejoin="round"')}${net(`M${b * 40}-31L${b * 12} ${f(co)}L0 ${f(tron(-16, co + 5, khep))}`, '#e8f4f6', 4)}</g>`
        ao_(mo(h, theo(Mm, p, vat_(-1) + vat_(1) + (moAo < 0.05 ? [-9, -2].map((y) => cham(5, y, 2.4, '#f2d36a')).join('') : ''))))
        const giu_ = tron1((ta - 2.05) / 0.3), om = tron1((ta - 4.3) / 0.4)
        for (const b of [-1, 1]) {
          const mep = Mm.raSan(p, [b * (24 + 34 * moAo), -20]), B1 = Mm.raSan(p, [b * (62 + 16 * moAo), -30])
          const B = tron2(B1, Mm.raSan(p, [b * 58, 8]), om), C_ = tron2(mep, Mm.raSan(p, [b * 15, 9]), om)
          chuyen(T[(b + 1) / 2], Mm, p, b, giu_, B, C_)
        }
        // Tuyết rơi, vạch run.
        let o = ''
        for (let i = 0; i < 24; i++) { const X = ((i * 173) % 1000) + 12 + 14 * S(ta * 1.5 + i), Y = ((i * 271 + ta * (70 + (i % 3) * 25)) % 920) - 10; if (Math.abs(X - 380) < 190 && Y > 350 && Y < 880) continue; o += cham(f(X), f(Y), 6 + (i % 3) * 3, '#fffdf6') }
        if (ta < 3.0) { const [mx, my] = Mc.raSan(q, [0, -100]); o += mo(0.5 + 0.5 * S(ta * 14), net(`M${mx - 108} ${my - 40}q-18 20 0 40q-18 20 0 40M${mx + 108} ${my - 40}q18 20 0 40q18 20 0 40`, '#3f6fb0', 10)) }
        if (ta > 5.2) for (let i = 0; i < 3; i++) { const u = ((ta - 5.2) * 0.45 + i / 3) % 1; o += tim(700 + i * 70 + 16 * S(u * 7), 830 - u * 380, 0.9 * S(PI * u)) }
        o_(mo(h, o))
      }
    },
  }
  /* ================= 偶: con rối gỗ trong hộp, mực kéo dây cho bật dậy cúi chào ================= */
  NHAN_VAT.dauroi49 = vat49('Đầu rối gỗ', 150, 144, hinhTron(0, -72, 74), '#dca66a', { x: 27, y: -78, to: 1.7 })
  NHAN_VAT.hoproi49 = vat49('Hộp gỗ', 420, 108, khoiD(420, 108, 16), '#8a4f2c')
  const HOP_Y = 960
  CANH.偶 = {
    lon: 1, dat: HOP_Y, D: 8,
    vai: { muc: { ai: 'muctinh', x: 512, y: 416, lon: 3.1, them: ['mieng 0 cuoi 1.4 o 2.2 cuoi 3.2 cuoito 4.9 cuoi 6.6 cuoito'] }, dau: { ai: 'dauroi49', x: 424, y: 900, lon: 1.15 }, hop: { ai: 'hoproi49', x: 512, y: HOP_Y } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.dau; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0; q.dat = 0
      const len_ = nay((ta - 1.35) / 0.7), cui = tron1((ta - 4.9) / 0.45) * (1 - tron1((ta - 6.1) / 0.45))
      toiCho(q, vai.dau.m, tron(424, 512, len_), tron(900, 708, len_) + 74 * cui)
      q.rot += tron(-80, 0, kep(len_)) + 14 * S(ta * 26) * Math.exp(-Math.max(0, ta - 2.0) * 4) * (ta > 2.0 ? 1 : 0) + 10 * S(ta * 9) * (ta > 3.4 && ta < 4.6 ? 1 : 0)
      q.hien = 1 - 0.06 * cui
      q.mat = ta < 2.7 ? 'do' : ta > 6.6 || (ta > 5.2 && ta < 6.1) ? 'vui' : 'tron'
      if (cui > 0.3) q.gy = 0.8
      p.gy = 0.9; if (ta > 6.6) p.mat = 'vui'
      p.rot += 4 * S(ta * 9) * (ta > 3.4 && ta < 4.6 ? 1 : 0); p.q += 0.16 * cui - 0.08 * xung(ta, 1.2, 1.7)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Md = x.vai.dau.m, sau = lop(x, x.sau), than_ = lop(x, x.sau), gac = lop(x), day_ = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.dau
        const len_ = kep(nay((ta - 1.35) / 0.7)), cui = tron1((ta - 4.9) / 0.45) * (1 - tron1((ta - 6.1) / 0.45))
        let s = nen('#f4dfc0') + khoiW(-20, 930, 1044, 120, 0, '#a86f42') + net('M-20 930H1044', '#6b4224', 11)
        for (const b of [-1, 1]) s += mien(`M${512 + b * 540} -20L${512 + b * 330} -20C${512 + b * 350} 320 ${512 + b * 430} 560 ${512 + b * 356} 940L${512 + b * 540} 940Z`, '#b5332f', VT) + net(`M${512 + b * 440} 40Q${512 + b * 420} 460 ${512 + b * 450} 920`, '#8f2420', 18)
        s += khoiW(290, 724, 444, 130, 14, '#5f3319', VT) // lòng hộp
        sau(mo(h, s))
        // Thân rối: khúc gỗ, khớp tròn.
        const [dx, dy] = Md.raSan(q, [0, -4])
        const vay_ = ta > 3.4 && ta < 4.6 ? S(ta * 9) : 0
        const co_ = [dx, dy + 6], hong = [tron(560, 512, len_), tron(880, 858, len_)]
        const doan = (A, B, w) => net(`M${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}`, '#fffdf6', w + 12) + net(`M${f(A[0])} ${f(A[1])}L${f(B[0])} ${f(B[1])}`, '#dca66a', w)
        const khop = ([X, Y], r = 17) => cham(f(X), f(Y), r, '#8a5a30', 'stroke="#fffdf6" stroke-width="5"')
        const TAY = [-1, 1].map((b) => {
          const vai_ = tron2([tron(500, 512, len_), 870], [co_[0] + b * 54, co_[1] + 24], len_)
          const nang = b > 0 ? Math.max(0, vay_) : Math.max(0, -vay_)
          const khuyu = [vai_[0] + b * tron(30, 62 + 14 * nang, len_), vai_[1] + tron(4, 48 - 44 * nang, len_)]
          const ban = [khuyu[0] + b * tron(30, 14 + 30 * nang - 50 * cui * (b > 0 ? 1 : 0.4), len_), khuyu[1] + tron(0, 58 - 130 * nang, len_)]
          return { vai_, khuyu, ban }
        })
        let t = ''
        for (const b of [-1, 1]) t += doan([hong[0] + b * 30, hong[1]], [hong[0] + b * 44, hong[1] + 60], 34)
        t += doan(co_, hong, 90) + khop(hong, 24)
        for (const { vai_, khuyu, ban } of TAY) t += doan(vai_, khuyu, 30) + doan(khuyu, ban, 30) + khop(vai_) + khop(khuyu) + khop(ban, 22)
        than_(mo(h, t))
        // Mặt rối: mắt to, miệng cười, má hồng.
        Md.matG.style.display = 'none'
        const mr = theo(Md, q, mat2(0, -82, 27, 17, { gy: cui > 0.3 ? 0.8 : -0.2, kieu: ta < 2.7 ? 'nham' : ta > 6.6 || (ta > 5.2 && ta < 6.1) ? 'vui' : chop(ta, 0.9) }) + net(ta < 2.7 ? 'M-13 -44H13' : 'M-19 -50Q0 -28 19 -50', '#5a3418', 7) + E(-46, -56, 10, 7, '#e88a6a') + E(46, -56, 10, 7, '#e88a6a'))
        // Ban công cho mực đứng điều khiển.
        gac(mo(h, mr + khoiW(282, 400, 460, 48, 14, '#8a5a30', VT) + khoiW(300, 448, 424, 20, 6, '#6b4224')))
        const nhac = tron1((ta - 1.15) / 0.35), by = tron(522, 486, nhac) + 40 * cui + 5 * S(ta * 3)
        const thanh = `M372 ${f(by - 12 * vay_)}L652 ${f(by + 12 * vay_)}`
        const [mx, my] = Md.raSan(q, [0, -142])
        let d = net(`M512 ${f(by)}L${f(mx)} ${f(my)}M382 ${f(by - 11 * vay_)}L${f(TAY[0].ban[0])} ${f(TAY[0].ban[1])}M642 ${f(by + 11 * vay_)}L${f(TAY[1].ban[0])} ${f(TAY[1].ban[1])}`, '#5a4636', 6)
        d += net(thanh, '#fffdf6', 36) + net(thanh, '#c98a3c', 24)
        day_(mo(h, d))
        for (const b of [-1, 1]) { const Y = by + b * 7.5 * vay_; den(T[(b + 1) / 2], Mm, p, b, [512 + b * 190, 400], [512 + b * 96, Y]) }
        let o = ''
        for (const t0 of [1.6, 2.05, 3.5, 3.85, 4.2, 5.35]) if (ta > t0 && ta < t0 + 0.28) o += net('M300 700l-52-20M308 760h-56M724 700l52-20M716 760h56', '#e6901a', 13)
        if (ta > 2.7 && ta < 3.4) o += chumSao([[330, 610, 30], [700, 600, 38]], ta, 1, '#f2a81a')
        if (ta > 6.6) o += chumSao([[300, 620, 36], [720, 590, 42], [760, 780, 26], [266, 800, 24]], ta, tron1((ta - 6.6) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 貌: soi gương, mắt mũi miệng hiện dần thành khuôn mặt ================= */
  NHAN_VAT.guongbau49 = vat49('Gương bầu dục', 590, 740, 'M0 -740C170 -740 295 -580 295 -370C295 -160 170 0 0 0C-170 0 -295 -160 -295 -370C-295 -580 -170 -740 0 -740Z', '#d49a34')
  const GX = 650, GY = 910
  CANH.貌 = {
    lon: 1, dat: 964, D: 8,
    vai: { guong: { ai: 'guongbau49', x: GX, y: GY }, bong: { ai: 'muctinh', x: GX, y: 800, lon: 3.9, them: ['mieng 4.5 0 4.6 cuoi 6.3 cuoito'] }, muc: { ai: 'muctinh', x: 172, y: 962, lon: 3.1, them: ['mieng 0 ngang 2.0 o 2.7 cuoi 4.8 o 5.4 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, b = the.bong; anTay(p, 'T'); anTay(p, 'P'); anTay(b, 'T'); anTay(b, 'P'); the.guong.dat = 0; b.dat = 0
      b.mo = tron(0.45, 1, tron1((ta - 1.6) / 3.4))
      p.gx = 0.9; p.gy = -0.5; b.gx = -0.7; b.gy = 0.3
      if (ta > 5.6) { b.gx = 0; b.gy = 0 }
      if (ta > 6.3) { p.mat = 'vui'; b.mat = 'vui' }
      for (const t0 of [1.7, 3.1, 4.6]) { b.q += 0.07 * rung(ta, t0, 22, 7); p.q += 0.06 * xung(ta, t0 - 0.45, t0) }
      p.dy -= 20 * xung(ta, 6.3, 6.65)
      const [r, d] = [3 * S(ta * 2.2), p.dy]; p.rot += r * (ta > 5.6 ? 1 : 0); b.rot -= r * (ta > 5.6 ? 1 : 0)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.bong.m, sau = lop(x, x.sau), kinh_ = el(x.truoc, 'g'), mui = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.guong.m.g.after(kinh_)
      const BAU = `M${GX} ${GY - 702}C${GX + 150} ${GY - 702} ${GX + 260} ${GY - 558} ${GX + 260} ${GY - 370}C${GX + 260} ${GY - 182} ${GX + 150} ${GY - 38} ${GX} ${GY - 38}C${GX - 150} ${GY - 38} ${GX - 260} ${GY - 182} ${GX - 260} ${GY - 370}C${GX - 260} ${GY - 558} ${GX - 150} ${GY - 702} ${GX} ${GY - 702}Z`
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, b = the.bong
        sau(mo(h, nen('#f6e0ea') + khoiW(-20, 910, 1044, 140, 0, '#c9a0b4') + net('M-20 910H1044', '#8f6478', 11)))
        sua1(kinh_, mo(h, mien(BAU, '#cdeaf6', 'stroke="#fff3cf" stroke-width="12"') + net(`M${GX - 210} ${GY - 470}Q${GX - 180} ${GY - 590} ${GX - 80} ${GY - 650}M${GX + 196} ${GY - 300}Q${GX + 180} ${GY - 210} ${GX + 140} ${GY - 160}`, '#fffdf6', 22)))
        Mb.matG.style.display = ta < 1.7 ? 'none' : ''
        let m = ''
        if (ta > 3.1) { const k = nay((ta - 3.1) / 0.3); m += theo(Mb, b, [-1, 1].map((c) => E(c * 22, -31, r2(5.4 * k), r2(3.6 * k), '#ee8296')).join('')) } // má hồng
        mui(mo(h, m))
        // Mực lau gương: mỗi lượt lau hiện ra một nét.
        let lau = 0, luot = -1
        ;[1.7, 3.1, 4.6].forEach((t0, i) => { if (ta > t0 - 0.55 && ta < t0 + 0.3) { lau = tron1((ta - t0 + 0.55) / 0.2) * (1 - tron1((ta - t0) / 0.3)); luot = i } })
        const lac = 40 * S(ta * 17)
        if (lau > 0.01) chuyen(T[1], Mm, p, 1, lau, [330, 700], [424 + lac * 0.6, 560 + [-40, 40, 110][luot] + lac * 0.4]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let o = ''
        if (lau > 0.5) o += net(`M448 ${520 + [-40, 40, 110][luot]}q40 14 44 50M430 ${490 + [-40, 40, 110][luot]}q70 10 96 80`, '#fffdf6', 12)
        const [mx, my] = Mb.raSan(b, [0, -52])
        if (ta > 1.7 && ta < 2.3) o += chumSao([[mx - 150, my - 30, 40], [mx + 150, my - 30, 40]], ta, 1, '#f2a81a')
        if (ta > 3.1 && ta < 3.7) o += chumSao([[mx - 80, my + 50, 30], [mx + 80, my + 50, 30]], ta, 1, '#f2a81a')
        if (ta > 4.6 && ta < 5.2) o += chumSao([[mx - 100, my + 100, 34], [mx + 100, my + 100, 34]], ta, 1, '#f2a81a')
        if (ta > 6.3) o += chumSao([[GX - 250, 210, 42], [GX + 260, 250, 36], [GX + 290, 660, 26], [330, 420, 28]], ta, tron1((ta - 6.3) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 样: tủ kính, đổi bốn kiểu áo dài, ngắn, phồng, bó ================= */
  const V = 'stroke="#fffdf6" stroke-width="1.8" stroke-linejoin="round"'
  /** Bốn kiểu áo, vẽ trong toạ độ của mực (miệng ở khoảng y = -36, chân đế y = 0). */
  const AO_KIEU = [
    // dài: váy dạ hội chấm đất
    mien('M-22-29Q0-23 22-29C28-14 36 0 54 12Q0 24-54 12C-36 0-28-14-22-29Z', '#d63a3a', V) + net('M-10-18Q-14-2-24 14M10-18Q14-2 24 14', '#a5241f', 2.6) + net('M-23-28Q0-21 23-28', '#f2c94c', 4),
    // ngắn: áo cộc trên bụng
    mien('M-31-31Q0-24 31-31L44-22L36-14L31-19Q0-12-31-19L-36-14L-44-22Z', '#f2b01e', V) + net('M-30-20Q0-13 30-20', '#c4820a', 2.4),
    // phồng: từng múi tròn
    [[-40, -10, 17], [40, -10, 17], [-22, -4, 20], [22, -4, 20], [0, -2, 22]].map(([a, b, r]) => cham(a, b, r, '#8e5cc9', V)).join('') + mien('M-27-32Q0-25 27-32L30-18Q0-10-30-18Z', '#8e5cc9', V) + net('M-22-4Q-26 6-18 13M22-4Q26 6 18 13M0-4V14', '#6a3fa0', 2.2),
    // bó: ôm sát, sọc ngang
    mien('M-28-31Q0-24 28-31C32-18 26-10 31 3Q0 9-31 3C-26-10-32-18-28-31Z', '#1f8a8a', V) + net('M-28-22Q0-16 28-22M-27-13Q0-7 27-13M-29-4Q0 2 29-4', '#e6fbfb', 4),
  ]
  const DOI_T = [0.7, 2.25, 3.8, 5.35], MOC_X = [164, 396, 628, 860]
  const kieuAo = (t) => DOI_T.filter((t0) => t >= t0).length - 1
  CANH.样 = {
    lon: 1, dat: 926, D: 8,
    vai: { muc: { ai: 'muctinh', x: 512, y: 884, lon: 4.5, them: ['mieng 0 cuoi 1.0 cuoito 2.25 cuoi 2.6 o 3.8 cuoi 4.2 cuoito 5.35 cuoi 6.8 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); quayDuoc(vai.muc.m); p.dat = 0
      for (const t0 of DOI_T) { const u = kep((ta - t0 + 0.2) / 0.4); if (u > 0 && u < 1) { p.hep = C(u * PI * 2); p.dy -= 9 * S(PI * u) } }
      const k = kieuAo(ta)
      if (k === 0) { p.rot += 3 * S(ta * 3); p.gx = -0.6 } else if (k === 1) { p.dy -= 5 * Math.abs(S(ta * 9)); p.gx = 0.6 } else if (k === 2) { p.q += 0.05 * S(ta * 8); p.gy = 0.8 } else if (k === 3) { p.q -= 0.08; p.gx = 0.5 }
      if (ta > 6.8) p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), moc_ = lop(x, x.sau), ao_ = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, k = kieuAo(ta)
        let s = nen('#e4f2f6') + net('M60 700L300 420M110 760L250 600M780 800L960 600', '#fffdf6', 34)
        for (let i = 0; i < 8; i++) s += mien(`M${i * 128} -20h128v66q-64 50-128 0Z`, i % 2 ? '#fffdf6' : '#c94a5a')
        s += khoiW(-20, 920, 1044, 130, 0, '#b7a08a') + `<ellipse cx="512" cy="926" rx="310" ry="40" fill="#8a6a52"/><ellipse cx="512" cy="910" rx="310" ry="40" fill="#d9bfa0" stroke="#fffdf6" stroke-width="7"/>`
        sau(mo(h, s))
        let m = net('M60 130H964', '#8f9aa3', 16)
        MOC_X.forEach((X, i) => {
          const dang = i === k
          m += net(`M${X} 130v22q0 14-40 36M${X} 152q0 14 40 36M${X - 40} 188h80`, '#6d7680', 9)
          if (!dang) m += `<g transform="translate(${X} ${i === 1 ? 274 : 252}) scale(2.3)">${AO_KIEU[i]}</g>`
        })
        moc_(mo(h, m))
        ao_(mo(h, k < 0 ? '' : theo(Mm, p, AO_KIEU[k])))
        // Tua tạo dáng theo kiểu áo.
        const DANG_T = [[[-56, -44], [-70, -18]], [[-66, -52], [-50, -88]], [[-78, -44], [-72, -20]], [[-50, -40], [-34, -10]]]
        const P = k < 0 ? [[[-50, -30], [-42, -6]], [[50, -30], [42, -6]]] : [DANG_T[k], k === 1 ? [[60, -20], [62, 2]] : [[-DANG_T[k][0][0], DANG_T[k][0][1]], [-DANG_T[k][1][0], DANG_T[k][1][1]]]]
        for (const b of [-1, 1]) { const [B, C_] = P[(b + 1) / 2]; den(T[(b + 1) / 2], Mm, p, b, Mm.raSan(p, B), Mm.raSan(p, C_)) }
        let o = ''
        DOI_T.forEach((t0, i) => { if (ta > t0 - 0.1 && ta < t0 + 0.5) o += chumSao([[250, 560, 46], [790, 540, 36], [230, 780, 30], [800, 780, 44]], ta, 1, '#f2a81a') })
        if (ta > 6.8) o += chumSao([[240, 450, 40], [800, 420, 46], [180, 680, 26], [850, 660, 30]], ta, tron1((ta - 6.8) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }
  /* ================= 张: kéo dây, buồm giương rộng, thuyền lướt đi ================= */
  NHAN_VAT.thanthuyen49 = vat49('Thân thuyền', 860, 180, 'M-430 -176Q-420 -184 -400 -180L380 -180Q420 -200 434 -190C420 -100 370 -30 300 0L-300 0C-370 -30 -420 -90 -430 -176Z', '#9a5a32')
  NHAN_VAT.cuonbuom49 = vat49('Buồm cuộn', 330, 80, khoiD(330, 80, 38), '#e2554a', { x: 0, y: -44, to: 0 })
  const COT_X = 540, XA_Y = 684, DINH_Y = 92
  CANH.张 = {
    lon: 1, dat: 790, D: 8,
    vai: { than: { ai: 'thanthuyen49', x: 500, y: 930 }, buom: { ai: 'cuonbuom49', x: COT_X + 168, y: XA_Y + 20 }, muc: { ai: 'muctinh', x: 250, y: 756, lon: 3.35, them: ['mieng 0 cuoi 1.0 ngang 3.3 o 3.9 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0; the.than.dat = 0; the.buom.dat = 0
      const [dx, dy] = troi(ta)
      toiCho(p, vai.muc.m, 250 + dx, 756 + dy)
      toiCho(the.than, vai.than.m, 500 + dx, 930 + dy)
      toiCho(the.buom, vai.buom.m, COT_X + 168 + dx, XA_Y + 20 + dy)
      if (ta > 1.15) the.buom.hien = 0.001
      const keo = ta > 1.0 && ta < 3.5 ? S(((ta - 1.0) / 0.62) * PI * 2) : 0
      p.q += 0.09 * Math.max(0, keo); p.rot += -6 * Math.max(0, keo)
      if (ta < 1.0) { p.gx = 0.9; p.gy = -0.2 } else if (ta < 3.5) { p.gx = 0.8; p.gy = -0.9 } else if (ta < 4.6) { p.gx = 0.9; p.gy = -0.7 } else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), buom = lop(x, x.sau), mat_ = lop(x), nuoc = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, [dx, dy] = troi(ta)
        const keo = kep((ta - 1.0) / 2.4), len_ = kep(keo - 0.05 * S(keo * PI * 8)), cang = nay((ta - 3.5) / 0.6)
        let s = nen('#cdeafa') + cham(130, 150, 70, '#ffd34d', 'stroke="#fffdf6" stroke-width="9"') + may(880 - (ta * 14) % 200, 130, 0.6)
        sau(mo(h, s))
        const g = (d) => `<g transform="translate(${f(dx)} ${f(dy)})">${d}</g>`
        let b = net(`M${COT_X} 770V${DINH_Y - 20}`, '#fffdf6', 44) + net(`M${COT_X} 770V${DINH_Y - 20}`, '#7a4a2a', 30)
        b += mien(`M${COT_X} ${DINH_Y - 22}l-96 26l96 26Z`, '#f2b01e', VT)
        const Y = tron(XA_Y - 44, DINH_Y + 36, len_), bung = tron(120, 250, len_) + 130 * cang
        if (ta > 1.15) {
          const D = `M${COT_X + 8} ${f(Y)}C${f(COT_X + bung * 0.9)} ${f(Y + (XA_Y - Y) * 0.1)} ${f(COT_X + bung * 1.18)} ${f(Y + (XA_Y - Y) * 0.58)} ${f(COT_X + tron(330, 400, kep(cang)))} ${XA_Y}L${COT_X + 8} ${XA_Y}Z`
          b += mien(D, '#e2554a', 'stroke="#fffdf6" stroke-width="11" stroke-linejoin="round"')
          for (const v of [0.34, 0.66]) { const yy = tron(Y, XA_Y, v), rong = bung * (v < 0.5 ? 0.82 : 0.92); b += net(`M${COT_X + 16} ${f(yy)}Q${f(COT_X + rong * 0.5)} ${f(yy + 24 * cang)} ${f(COT_X + rong - 14)} ${f(yy - 6)}`, '#fffdf6', tron(10, 26, len_)) }
        }
        b += net(`M${COT_X - 10} ${XA_Y + 8}H${COT_X + 392}`, '#fffdf6', 36) + net(`M${COT_X - 10} ${XA_Y + 8}H${COT_X + 392}`, '#7a4a2a', 24)
        buom(mo(h, g(b)))
        // Dải trang trí trên mạn thuyền.
        mat_(mo(h, g(net('M110 792H884', '#f2d3a0', 20) + [210, 420, 630].map((X) => cham(X, 860, 30, '#cdeafa', 'stroke="#f2d3a0" stroke-width="12"')).join(''))))
        const chay = tron1((ta - 3.7) / 0.6), w = (ta * 50 + Math.max(0, ta - 3.7) * 320) % 180
        let n = mien(`M-20 ${900}` + Array.from({ length: 8 }, (_, i) => `q45-30 90 0t90 0`).join('') + 'V1044H-20Z', '#3f95d0') + net([-1, 0, 1, 2, 3, 4, 5, 6].map((i) => `M${f(i * 180 - w + 90)} 960q30-20 60 0t60 0`).join(''), '#cdeefb', 12)
        nuoc(mo(h, n))
        // Dây kéo: từ đỉnh cột xuống tua mực.
        const z = ta > 1.0 && ta < 3.5 ? S(((ta - 1.0) / 0.62) * PI * 2) : 0
        const tayY = 602 + 62 * z, tayX = 420 + dx
        let o = net(`M${f(COT_X + dx)} ${f(DINH_Y + 10 + dy)}L${f(tayX)} ${f(tayY + dy)}`, '#6b5440', 9) + net(`M${f(tayX)} ${f(tayY + dy)}q-16 70 6 130`, '#6b5440', 9)
        o += cuon(tayX, tayY + dy, -50, Mm)
        chuyen(T[1], Mm, p, 1, 1, [350 + dx, 720 + dy], [tayX, tayY + dy])
        if (z) chuyen(T[0], Mm, p, -1, 1, Mm.raSan(p, [-52, -14]), [tayX - 14, tayY + 70 - 90 * z + dy]); else thaTua(T[0], Mm, p, -1)
        if (ta > 3.4) { const u = (ta * 1.6) % 1; o += mo(tron1((ta - 3.4) / 0.2), [[70, 330, 0], [50, 460, 0.35], [330, 190, 0.7]].map(([X, Y_, l]) => { const v = (u + l) % 1; return net(`M${f(X + v * 90)} ${Y_}q50-18 92 0t70-8`, '#fffdf6', 16) }).join('')) }
        if (ta > 3.5 && ta < 4.2) o += chumSao([[COT_X + 440, 250, 42], [COT_X + 420, 520, 30]], ta, 1, '#f2a81a')
        if (ta > 5.6) o += chumSao([[150, 290, 30], [960, 200, 36], [980, 560, 26]], ta, tron1((ta - 5.6) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }
  function troi(ta) { const u = tron1((ta - 3.8) / 3.4); return [46 * u, 8 * S(ta * 2.6) * (0.4 + 0.6 * tron1((ta - 3.6) / 0.5))] }

  /* ================= 俗: ngày Tết, cúi chào ông bà, nhận lì xì ================= */
  NHAN_VAT.banhchung49 = vat49('Bánh chưng', 150, 130, khoiD(150, 130, 14), '#4f8f3a')
  const DAT_T = 946
  const lixi = () => mien('M-42-62h84a8 8 0 0 1 8 8v108a8 8 0 0 1-8 8h-84a8 8 0 0 1-8-8v-108a8 8 0 0 1 8-8Z', '#d9261c', 'stroke="#fffdf6" stroke-width="8"') + net('M-46-30Q0 2 46-30', '#f2c94c', 9) + cham(0, 8, 20, '#f2c94c')
  CANH.俗 = {
    lon: 1, dat: DAT_T, D: 8.4,
    vai: { banh: { ai: 'banhchung49', x: 512, y: 772 }, ong: { ai: 'ong', x: 640, y: DAT_T, lon: 2.5, them: ['mieng 0 cuoi 1.4 cuoito'] }, ba: { ai: 'ba', x: 888, y: DAT_T, lon: 2.5, them: ['mieng 0 cuoi 1.4 cuoito'] }, muc: { ai: 'muctinh', x: 270, y: DAT_T, lon: 3.3, them: ['mieng 0 cuoi 3.8 cuoito 5.6 cuoi 6.8 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); the.banh.dat = 0
      const cui = tron1((ta - 0.8) / 0.4) * (1 - tron1((ta - 2.0) / 0.4)) + 0.8 * tron1((ta - 5.5) / 0.35) * (1 - tron1((ta - 6.4) / 0.4))
      p.rot += 27 * cui; p.q += 0.13 * cui
      if (cui > 0.25) p.mat = 'vui'
      else if (ta < 3.6) p.gx = 0.9
      else if (ta < 5.0) p.mat = 'long'
      else p.mat = 'vui'
      p.dy -= 26 * (xung(ta, 4.0, 4.35) + xung(ta, 4.4, 4.75))
      for (const k of ['ong', 'ba']) { const q = the[k]; q.gx = -0.9; q.q += 0.08 * xung(ta, 1.4, 1.75) + 0.08 * xung(ta, 5.9, 6.25); if (ta > 4.0) q.mat = 'vui' }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mo = x.vai.ong.m, sau = lop(x, x.sau), day = el(x.truoc, 'g'), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.banh.m.g.after(day)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#f9e2b8') + khoiW(-20, 800, 1044, 250, 0, '#c9855a') + net('M-20 800H1044', '#8a5030', 11) + net('M-20 880H1044M-20 975H1044', '#b06f48', 6)
        // Cửa nhà, câu đối.
        s += khoiW(346, 210, 332, 592, 10, '#8a3b22', VT) + net('M512 214V798', '#5f2410', 10) + cham(486, 510, 16, '#f2c94c') + cham(538, 510, 16, '#f2c94c')
        s += khoiW(360, 108, 304, 78, 10, '#d9261c', VT) + [432, 512, 592].map((X) => mien(`M${X} 122l25 25l-25 25l-25-25Z`, '#f2c94c')).join('')
        for (const X of [262, 706]) s += khoiW(X, 210, 58, 440, 8, '#d9261c', VT) + [262, 352, 442, 532, 602].map((Y) => mien(`M${X + 29} ${Y - 22}l19 22l-19 22l-19-22Z`, '#f2c94c')).join('')
        // Cành đào trong bình.
        s += net('M104 720C96 580 70 500 116 400C140 340 128 290 168 236M104 540C140 480 190 470 206 420M96 470C60 420 52 380 58 330M128 350C100 310 96 270 104 236', '#7a4a2a', 18)
        for (const [a, b, r] of [[168, 232, 27], [208, 416, 25], [58, 326, 25], [104, 232, 22], [140, 320, 18], [190, 470, 18], [72, 430, 20], [132, 400, 16], [176, 290, 15]]) s += [0, 1, 2, 3, 4].map((i) => cham(f(a + C(i * 1.2566) * r * 0.6), f(b + S(i * 1.2566) * r * 0.6), f(r * 0.56), '#f58cab')).join('') + cham(a, b, f(r * 0.3), '#ffd34d')
        s += mien('M70 708h70c34 30 44 66 30 100c-6 18-14 28-24 34H64c-10-6-18-16-24-34c-14-34-4-70 30-100Z', '#2f78b5', VT)
        // Bàn thấp bày bánh.
        s += khoiW(410, 772, 204, 24, 8, '#7a4a2a', VT) + khoiW(426, 794, 20, 70, 4, '#7a4a2a') + khoiW(578, 794, 20, 70, 4, '#7a4a2a')
        sau(mo(h, s))
        sua1(day, mo(h, net('M490 642V772M534 642V772M437 690H587M437 724H587', '#f2d79a', 9)))
        // Lì xì: bà đưa, mực nhận.
        const dua = tron1((ta - 2.5) / 0.45), nhan = tron1((ta - 3.25) / 0.55)
        const tu = Mo.raSan(the.ong, [-62, -40]), giua = [500, 600], [ex, ey] = Mm.raSan(p, [60, -22])
        const gio = tron1((ta - 4.0) / 0.3) * (1 - tron1((ta - 5.3) / 0.3))
        const dich = tron2([ex, ey], [ex + 40, ey - 90], gio)
        const V_ = tron2(tron2(tu, giua, dua), dich, nhan); V_[1] = Math.min(V_[1], 920)
        let c = ''
        if (ta > 2.5) c += G(V_[0], V_[1], tron(-12, 10, nhan) + 6 * S(ta * 9) * gio, nay((ta - 2.5) / 0.3) * 0.95, lixi())
        ve(mo(h, c))
        const u = tron1((ta - 2.4) / 0.25) * (1 - nhan)
        if (u > 0.01) toi(Mo, the.ong, 'T', V_[0] + 36, V_[1] + 24, u, { k: 0.5 })
        const chap = tron1((ta - 0.8) / 0.3) * (1 - tron1((ta - 2.1) / 0.3))
        const cam = tron1((ta - 3.0) / 0.4)
        if (chap > 0.01) { for (const b of [-1, 1]) chuyen(T[(b + 1) / 2], Mm, p, b, chap, Mm.raSan(p, [b * 56, -20]), Mm.raSan(p, [b * 5, -14])) }
        else {
          thaTua(T[0], Mm, p, -1)
          if (cam > 0.01) chuyen(T[1], Mm, p, 1, cam, Mm.raSan(p, tron2([52, -10], [66, -16], gio)), [V_[0] - 24, V_[1] + 36]); else thaTua(T[1], Mm, p, 1)
        }
        // Cánh đào rơi.
        let o = ''
        for (let i = 0; i < 9; i++) { const v = ((ta * 0.16 + i * 0.113) % 1), X = 70 + i * 52 + 60 * v + 26 * S(ta * 2 + i), Y = 180 + v * 760; if (Math.abs(X - 270) < 140 && Y > 540) continue; o += `<ellipse cx="${f(X)}" cy="${f(Y)}" rx="13" ry="8" fill="#f58cab" stroke="#fffdf6" stroke-width="3" transform="rotate(${f(ta * 90 + i * 40)} ${f(X)} ${f(Y)})"/>` }
        if (ta > 3.8 && ta < 4.8) o += chumSao([[ex - 30, ey - 250, 34], [ex + 180, ey - 120, 40]], ta, 1, '#f2a81a')
        if (ta > 6.8) o += chumSao([[360, 560, 30], [640, 300, 34], [850, 520, 40], [190, 540, 24]], ta, tron1((ta - 6.8) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }
}
