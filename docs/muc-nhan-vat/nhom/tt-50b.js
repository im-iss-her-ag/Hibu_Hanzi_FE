/* CHỮ TRỪU TƯỢNG · 50. Di chuyển, được mất, biến hóa   (giao-viec-22.md)
   Mẻ 8: 损 获 受 留 存 住 居 宿 解 绝. Hàm nhỏ ở đầu chép từ tt-50.js. */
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
  /** Đường vẽ của đồ vật chỉ được có M L C Q Z (chữ còn chảy thành hình): đổi H, V sang L. */
  const chuanD = (D) => { let x = 0, y = 0; return D.replace(/([MLCQHVZ])([^MLCQHVZ]*)/g, (_, c, a) => { const n = (a.match(/-?\d*\.?\d+/g) ?? []).map(Number); if (c === 'H') { x = n.at(-1); return `L${x} ${y}` } if (c === 'V') { y = n.at(-1); return `L${x} ${y}` } if (c !== 'Z') { x = n.at(-2); y = n.at(-1) } return c + a }) }
  const vat49 = (ten, w, h, D, mau, mat = { x: 0, y: -h / 2, to: 0 }) => vat(ten, w, h, chuanD(D), mat, () => [], { mau: { mau } })

  /* ================= 规: bảng nội quy bể bơi, đang chạy đọc xong thì đi chậm ================= */
  /** Mắt của đồ vật: ẩn mắt mặc định, vẽ bằng mat2 trong toạ độ riêng của món. */
  const matDo = (x, k, q, X, Y, d, r, o) => { const m = x.vai[k].m; m.matG.style.display = 'none'; return q.hien < 0.01 ? '' : theo(m, q, mat2(X, Y, d, r, o)) }
  const VD = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  const giotLe = (x, y, k) => giot(x, y, k, '#4aa3df')
  const chamThan = (x, y, k) => G(x, y, 0, k, cham(0, 0, 58, '#ffd34d', 'stroke="#fffdf6" stroke-width="9"') + net('M0 -30V8', '#8a1f16', 18) + cham(0, 32, 10, '#8a1f16'))
  /* ================= 损: xe mới bóng loáng quệt tường, vết xước dài nháy đỏ ================= */
  NHAN_VAT.xemoi50 = vat49('Xe mới', 540, 330, 'M-270 -90Q-268 -150 -200 -162L-130 -292Q-116 -314 -88 -314L96 -314Q126 -314 142 -292L208 -166Q270 -156 270 -104L270 -76Q270 -56 248 -56L-248 -56Q-270 -56 -270 -76Z', '#e2342c')
  const DAT_S = 930, TUONG = 930
  CANH.损 = {
    lon: 1, dat: DAT_S, D: 7.6,
    vai: { xe: { ai: 'xemoi50', x: 580, y: DAT_S }, muc: { ai: 'muctinh', x: 170, y: DAT_S, lon: 3.1, them: ['mieng 0 cuoi 0.5 cuoito 1.6 o 2.9 meo 4.6 ngang 5.6 meo'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.xe; anTay(p, 'T'); anTay(p, 'P'); q.dat = 0
      const lui = tron1((ta - 1.5) / 0.55)
      toiCho(q, vai.xe.m, tron(580, 658, lui) - 10 * xung(ta, 2.05, 2.4), DAT_S)
      q.rot += -3 * rung(ta, 2.05, 24, 6) - 2 * xung(ta, 1.4, 1.6); q.dy -= 4 * S(ta * 30) * (ta > 1.5 && ta < 2.4 ? 1 : 0)
      if (ta > 5.6) { q.dy -= 7 * (xung(ta, 5.7, 5.95) + xung(ta, 6.2, 6.45)) }
      if (ta < 1.6) { p.gx = 0.9; p.mat = ta > 0.5 ? 'vui' : null } else if (ta < 2.2) { p.mat = 'hoang' } else if (ta < 3.1) { p.gx = 1; p.mat = 'hoang' } else if (ta < 4.0) { p.mat = 'chat'; p.rot += 4 * S(ta * 14) } else { p.gx = 0.9; p.mat = 'buon' }
      if (ta > 0.4 && ta < 1.4) p.rot += 6 * S(ta * 13)
      p.q += 0.14 * rung(ta, 2.05, 22, 6); p.dy -= 26 * xung(ta, 2.05, 2.45)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mx = x.vai.xe.m, sau = lop(x, x.sau), than_ = el(x.truoc, 'g'), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.xe.m.g.after(than_)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.xe
        let s = nen('#d9efff') + may(260, 160, 0.8)
        s += hop(-20, DAT_S - 40, 1044, 1044, 0, '#8d8790') + net(`M-20 ${DAT_S - 40}H1044`, '#6d6872', 10)
        // Tường gạch bên phải.
        s += hop(TUONG, 270, 1044, DAT_S - 16, 0, '#c0613f', VT) + net(Array.from({ length: 10 }, (_, i) => `M${TUONG} ${330 + i * 60}H1044M${TUONG + (i % 2 ? 40 : 80)} ${270 + i * 60}v60`).join(''), '#f3c9a8', 8)
        sau(mo(h, s))
        Mx.matG.style.display = 'none'
        const meu = ta > 2.4, sach = tron1((ta - 0.6) / 0.5)
        let c = mien('M-118 -282L-6 -282L-6 -178L-168 -178Z', '#cfeaff', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + mien('M18 -282L90 -282Q102 -282 108 -272L164 -178L18 -178Z', '#cfeaff', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"')
        c += mat2(-72, -228, 34, 23, { gx: meu ? 0.6 : -0.6, gy: meu ? 0.5 : 0, kieu: ta > 0.9 && ta < 1.5 ? 'vui' : chop(ta, 0.4) })
        c += net(meu ? `M-236 ${-106 + 4 * S(ta * 18) * (ta > 5.6 ? 1 : 0)}Q-206 -128 -176 -106` : 'M-236 -120Q-206 -92 -176 -120', '#7a1a14', 10)
        if (meu) c += net('M-132 -262l34 -12M-12 -262l-34 -12', M.muc, 9)
        c += hop(-272, -148, -244, -122, 9, '#ffe27a') + hop(248, -130, 272, -98, 8, '#ffb03a') + net('M10 -170V-68M28 -140h40', '#a8231c', 8)
        for (const b of [-164, 166]) c += cham(b, -52, 66, '#322c30', 'stroke="#fffdf6" stroke-width="8"') + cham(b, -52, 28, '#d9dee6') + cham(b, -52, 10, '#6d7680')
        // Gương chiếu hậu: rơi ở cuối.
        const roi = kep((ta - 5.9) / 0.5)
        c += G(tron(-186, -240, roi), tron(-192, -30, roi * roi), tron(0, -110, roi), 1, net('M14 14L0 0', '#a8231c', 16) + hop(-42, -34, 8, 14, 12, '#e2342c', 'stroke="#fffdf6" stroke-width="6"') + hop(-32, -26, -2, 6, 7, '#cfeaff'))
        // Vết xước dài.
        const xuoc = kep((ta - 2.35) / 0.35), nhay = 0.5 + 0.5 * S(ta * 12)
        if (xuoc > 0) {
          const d = 'M228 -130L176 -112L142 -138L90 -108L48 -132L0 -112L-52 -136L-96 -116'
          c += `<path d="${d}" fill="none" stroke="#e2231a" stroke-width="${f(22 + 16 * nhay)}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${f(440 * xuoc)} 500" opacity="${r2(ta > 4.2 ? 0.25 : 1)}"/><path d="${d}" fill="none" stroke="#fffdf6" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${f(440 * xuoc)} 500"/>`
        }
        // Băng cá nhân dán lên vết.
        const dan = nay((ta - 4.25) / 0.35)
        if (dan > 0.01) c += G(66, -122, -16, dan, hop(-96, -36, 96, 36, 36, '#f3c795', 'stroke="#fffdf6" stroke-width="7"') + hop(-34, -28, 34, 28, 10, '#e0a870') + [[-14, -10], [14, -10], [-14, 10], [14, 10]].map(([a, b]) => cham(a, b, 4.5, '#a8703f')).join(''))
        if (ta > 5.6) c += giot(-40, -180 + 46 * ((ta * 1.5) % 1), 1.2, '#4aa3df')
        sua1(than_, mo(h, theo(Mx, q, c)))
        // Mực lau xe: giẻ vàng chà qua lại.
        let v = ''
        const lau = tron1((ta - 0.2) / 0.3) * (1 - tron1((ta - 1.3) / 0.25))
        const gx_ = 330 + 20 * S(ta * 13), gy_ = 822 + 40 * C(ta * 13)
        if (lau > 0.01) { chuyen(T[1], Mm, p, 1, lau, [270, 870], [gx_, gy_]); v += mo(lau, G(gx_, gy_, 20 * S(ta * 13), 1, mien('M-46 -30Q0 -46 44 -28Q56 6 34 34Q-6 48-40 28Q-56 0-46 -30Z', '#ffd34d', VD))) }
        const om = tron1((ta - 2.9) / 0.3) * (1 - tron1((ta - 4.1) / 0.3))
        if (om > 0.01) { for (const b of [-1, 1]) chuyen(T[(b + 1) / 2], Mm, p, b, om, Mm.raSan(p, [b * 70, -52]), Mm.raSan(p, [b * 27, -92])) }
        else { thaTua(T[0], Mm, p, -1); if (lau <= 0.01) thaTua(T[1], Mm, p, 1) }
        ve(mo(h, v))
        let o = ''
        if (ta > 0.9 && ta < 1.8) o += chumSao([[360, 640, 42], [640, 560, 34], [780, 760, 30], [520, 840, 26]], ta, tron1((ta - 0.9) / 0.2) * (1 - tron1((ta - 1.5) / 0.3)), '#ffc933')
        if (ta > 2.05 && ta < 2.8) o += net(`M${TUONG - 6} 790l-62 -26M${TUONG - 6} 830h-84M${TUONG - 6} 868l-58 30`, '#f2a81a', 15) + net(`M${TUONG - 140} 500q22 -34 44 0t44 0t44 0M${TUONG - 120} 440q22 -34 44 0t44 0`, M.muc, 11)
        o_(mo(h, o))
      }
    },
  }

  /* ================= 获: đào theo dấu X, lôi lên rương kho báu, giơ cao ================= */
  NHAN_VAT.ruongk50 = vat49('Rương kho báu', 250, 190, 'M-125 -110Q-125 -190 -40 -190L40 -190Q125 -190 125 -110L125 -14Q125 0 110 0L-110 0Q-125 0 -125 -14Z', '#8a4f2c')
  const DAT_H8 = 900, HO_X = 690
  CANH.获 = {
    lon: 1, dat: DAT_H8, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 330, y: 930, lon: 3.1, them: ['mieng 0 cuoi 0.6 ngang 3.0 o 3.6 cuoi 4.4 cuoito'] }, ruong: { ai: 'ruongk50', x: HO_X, y: 1010, lon: 1 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, r = the.ruong; anTay(p, 'T'); anTay(p, 'P'); r.dat = 0
      const dao = ta > 0.6 && ta < 2.8 ? S((ta - 0.6) * PI * 2.4) : 0
      p.rot += 10 * Math.max(0, dao) - 4 * Math.max(0, -dao); p.q += 0.09 * Math.max(0, dao)
      if (ta < 3.0) { p.gx = 0.9; p.gy = 0.6 } else if (ta < 3.6) { p.mat = 'hoang' } else if (ta < 4.4) { p.gx = 0.9; p.gy = 0.4 } else p.mat = ta > 5.6 ? 'vui' : 'sao'
      p.q += 0.12 * xung(ta, 3.6, 3.85)
      const len_ = tron1((ta - 3.6) / 0.5), gio = tron1((ta - 4.35) / 0.45)
      const X = tron(HO_X, 330, gio), Y = tron(tron(1062, 878, len_), 930 - 372, gio) - 90 * S(PI * gio)
      r.hien = ta < 3.55 ? 0.001 : tron(0.9, 0.94, gio)
      toiCho(r, vai.ruong.m, X, Y)
      r.rot += 5 * S(ta * 16) * (ta > 3.6 && ta < 4.3 ? 1 : 0)
      if (ta > 5.6) p.dy -= 20 * Math.abs(S((ta - 5.6) * 6.5))
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mr = x.vai.ruong.m, sau = lop(x, x.sau), ho = lop(x, x.sau), nap = el(x.truoc, 'g'), mep = lop(x), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.ruong.m.g.after(nap)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, r = the.ruong
        let s = nen('#c9ecff') + cham(860, 150, 68, '#ffd34d', 'stroke="#fffdf6" stroke-width="9"') + hop(-20, 560, 1044, 1044, 0, '#4fb0e0') + net('M80 620q30-20 60 0t60 0M700 650q30-20 60 0t60 0M420 600q30-20 60 0t60 0', '#d6f1ff', 11)
        s += mien('M-20 780Q200 690 512 700Q840 690 1044 780V1064H-20Z', '#f3d38c', VT)
        // Cây dừa.
        s += net('M120 760Q96 560 142 390', '#fffdf6', 50) + net('M120 760Q96 560 142 390', '#a8703f', 36) + ['M142 390Q60 330 -6 390', 'M142 390Q90 270 20 270', 'M142 390Q180 270 270 280', 'M142 390Q240 340 280 420'].map((d) => net(d, '#fffdf6', 46) + net(d, '#3f9a4a', 32)).join('')
        sau(mo(h, s))
        // Bản đồ có dấu X cắm trên cát, hố đào.
        const sau_ = kep((ta - 0.8) / 2.0), rong = 60 + 90 * sau_
        let t = ''
        t += sau_ > 0.02 ? `<ellipse cx="${HO_X}" cy="${DAT_H8}" rx="${f(rong)}" ry="${f(rong * 0.26)}" fill="#8a5a30" stroke="#fffdf6" stroke-width="7"/>` : net(`M${HO_X - 50} ${DAT_H8 - 26}l100 52M${HO_X + 50} ${DAT_H8 - 26}l-100 52`, '#d9261c', 22)
        if (sau_ > 0.05) t += mien(`M${HO_X + rong - 10} ${DAT_H8 + 12}q50 ${f(-90 * sau_)} 100 ${f(-70 * sau_)}q50 20 60 ${f(70 * sau_)}z`, '#e3b86a', 'stroke="#fffdf6" stroke-width="6"')
        ho(mo(h, t))
        // Nắp rương mở ra, vàng sáng.
        const mo_ = tron1((ta - 4.35) / 0.3)
        let n = net('M-125 -110H125', '#f2c94c', 16) + net('M-70 -186V-6M70 -186V-6', '#f2c94c', 18) + hop(-26, -128, 26, -80, 10, '#f2c94c') + cham(0, -106, 8, '#5f3118')
        if (mo_ > 0.01) n = mien(`M-124 -112L${f(-150)} ${f(-112 - 130 * mo_)}Q0 ${f(-112 - 176 * mo_)} 150 ${f(-112 - 130 * mo_)}L124 -112Z`, '#5f3118', 'stroke="#fffdf6" stroke-width="6"') + mien(`M-112 -112Q-90 ${f(-112 - 66 * mo_)} -46 ${f(-112 - 40 * mo_)}Q-10 ${f(-112 - 100 * mo_)} 34 ${f(-112 - 46 * mo_)}Q80 ${f(-112 - 74 * mo_)} 112 -112Z`, '#ffd34d', 'stroke="#fffdf6" stroke-width="6"') + [[-70, -134], [-20, -160], [40, -140], [78, -124], [6, -126]].map(([a, b]) => cham(a, b, 13, '#ffe98a', 'stroke="#c98a22" stroke-width="5"')).join('') + n
        if (ta > 3.55) { Mr.matG.style.display = 'none'; n += mat2(0, -48, 36, 17, { gy: -0.4, kieu: ta > 4.4 ? 'vui' : chop(ta) }) }
        sua1(nap, mo(h, theo(Mr, r, ta < 3.55 ? '' : n)))
        // Mép cát trước che chân rương lúc đang lôi lên.
        const lap = 1 - tron1((ta - 4.35) / 0.2)
        mep(mo(h * (sau_ > 0.05 ? 1 : 0), ta > 3.5 && lap > 0.01 ? mien(`M${HO_X - 165} ${DAT_H8}Q${HO_X} ${DAT_H8 + 60} ${HO_X + 165} ${DAT_H8}L${HO_X + 175} 1064H${HO_X - 175}Z`, '#f3d38c') + net(`M${HO_X - 150} ${DAT_H8 + 4}Q${HO_X} ${DAT_H8 + 56} ${HO_X + 150} ${DAT_H8 + 4}`, '#fffdf6', 8) : ''))
        // Xẻng và cát bay.
        let v = ''
        const dao = S((ta - 0.6) * PI * 2.4), cam = tron1((ta - 0.3) / 0.3) * (1 - tron1((ta - 3.2) / 0.3))
        const luoi = ta < 2.8 ? [tron(590, HO_X - 10, kep(dao)), tron(760, DAT_H8 + 10, kep(dao))] : [HO_X - 10, DAT_H8 + 8]
        const can_ = [luoi[0] - 150, luoi[1] - 130]
        if (cam > 0.01) { v += mo(cam, net(`M${f(can_[0])} ${f(can_[1])}L${f(luoi[0] - 24)} ${f(luoi[1] - 20)}`, '#fffdf6', 34) + net(`M${f(can_[0])} ${f(can_[1])}L${f(luoi[0] - 24)} ${f(luoi[1] - 20)}`, '#a8703f', 22) + G(luoi[0], luoi[1], -48, 1, mien('M-40 -34H20Q52 0 20 34H-40Z', '#b9c2cc', VD))) ; chuyen(T[1], Mm, p, 1, cam, Mm.raSan(p, [56, -10]), [can_[0] + 40, can_[1] + 34]) }
        const nang = tron1((ta - 4.35) / 0.45)
        if (nang > 0.01) { const [a, b] = Mr.raSan(r, [-96, -40]), [c_, d_] = Mr.raSan(r, [96, -40]); chuyen(T[0], Mm, p, -1, tron1((ta - 4.65) / 0.2), Mm.raSan(p, [-72, -60]), [a, b]); chuyen(T[1], Mm, p, 1, nang, Mm.raSan(p, [72, -60]), [c_, d_]) }
        else if (ta > 3.55) { const [a, b] = Mr.raSan(r, [-118, -60]); chuyen(T[1], Mm, p, 1, 1, Mm.raSan(p, [56, -4]), [a, b]); thaTua(T[0], Mm, p, -1) }
        else { thaTua(T[0], Mm, p, -1); if (cam <= 0.01) thaTua(T[1], Mm, p, 1) }
        ve(mo(h, v))
        let o = ''
        if (ta > 0.6 && ta < 2.8) for (let i = 0; i < 6; i++) { const u = (((ta - 0.6) * 1.2 + i * 0.167) % 1); o += cham(f(HO_X + 20 + u * (150 + i * 16)), f(DAT_H8 - 20 - 240 * S(PI * u) - i * 6), 12 + (i % 3) * 5, '#e3b86a', 'stroke="#fffdf6" stroke-width="4"') }
        if (ta > 2.95 && ta < 3.6) o += chumSao([[HO_X - 90, DAT_H8 - 90, 40], [HO_X + 90, DAT_H8 - 100, 34]], ta, 1, '#f2a81a') + chamThan(330, 440, nay((ta - 3.0) / 0.25))
        if (ta > 4.4) o += chumSao([[130, 250, 40], [560, 280, 46], [590, 560, 30], [120, 620, 30]], ta, tron1((ta - 4.4) / 0.3), '#ffc933')
        // Vàng rơi lên đầu, vẹt đậu vai.
        if (ta > 5.6) {
          for (let i = 0; i < 6; i++) { const u = ((ta - 5.6) * 0.9 + i * 0.167) % 1, X = 150 + ((i * 71) % 110) * 0.5 + (i % 2) * 320; o += cham(f(X), f(330 + u * 420), 19, '#ffd34d', 'stroke="#c98a22" stroke-width="6"') }
          const dau_ = tron1((ta - 5.8) / 0.6), [vx, vy] = Mm.raSan(p, [52, -44])
          o += G(tron(830, vx + 14, dau_), tron(360, vy - 12, dau_), 0, 1.45, mien('M-6 20L-52 74L-10 56Z', '#e2402f', 'stroke="#fffdf6" stroke-width="5"') + mien('M-36 0C-36-40-10-58 14-52C40-46 40-10 30 16C18 44-26 40-36 0Z', '#2fa85a', 'stroke="#fffdf6" stroke-width="7"') + mien('M32-34Q62-30 52-4Q44-18 30-18Z', '#f2a81a') + mien('M-28 -4Q-2 -20 20 4Q-4 30 -28 -4Z', '#1f7a43', 'stroke="#fffdf6" stroke-width="4"') + mat2(14, -32, 0, 11, { gx: 0.4 }) + net(`M-22 0Q-6 ${f(20 - 24 * S(ta * 16) * (dau_ < 1 ? 1 : 0))} 12 4`, '#1f6b3a', 9))
        }
        o_(mo(h, o))
      }
    },
  }
  /* ================= 受: bóng tuyết ném tới tấp, đứng yên hứng hết, thành người tuyết chỉ còn mắt ================= */
  const tron_ = (x, y, r) => `M${f(x - r)} ${f(y)}a${f(r)} ${f(r)} 0 1 0 ${f(2 * r)} 0a${f(r)} ${f(r)} 0 1 0 ${f(-2 * r)} 0Z`
  const DAT_N = 946
  CANH.受 = {
    lon: 1, dat: DAT_N, D: 7.6,
    vai: { muc: { ai: 'muctinh', x: 512, y: 930, lon: 4.2, them: ['mieng 0 ngang 0.6 meo 4.6 0 6.0 o 6.7 cuoi'] }, b1: { ai: 'muctinh', x: 118, y: DAT_N, lon: 1.7, them: ['mieng 0 cuoito'] }, b2: { ai: 'muctinh', x: 906, y: DAT_N, lon: 1.7, them: ['mieng 0 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P')
      for (let i = 0; i < 12; i++) { const t0 = 0.95 + i * 0.3; p.q += 0.05 * rung(ta, t0, 22, 9); p.rot += (i % 2 ? -1 : 1) * 2.5 * xung(ta, t0, t0 + 0.25) }
      if (ta < 4.6) { p.mat = ta > 0.8 ? 'do' : null } else if (ta < 6.0) p.gy = 0.2 + 0.1 * S(ta * 3)
      else if (ta < 6.6) p.mat = 'chat'; else p.mat = 'vui'
      p.dx += 1.6 * S(ta * 40) * (ta > 6.0 && ta < 6.5 ? 1 : 0); p.q -= 0.12 * xung(ta, 6.3, 6.6); p.dy -= 26 * xung(ta, 6.55, 6.9)
      for (const k of ['b1', 'b2']) {
        const q = the[k]; anTay(q, 'T'); anTay(q, 'P'); const s = k === 'b1' ? 1 : -1
        q.gx = 0.9 * s; if (ta > 6.4) q.mat = 'vui'; else if (ta > 4.6) q.mat = 'vui'
        const nem = ta > 0.6 && ta < 4.4 ? S((ta - 0.6) * PI / 0.6 + (k === 'b2' ? PI : 0)) : 0
        q.rot += s * 16 * nem; q.dy -= 12 * Math.max(0, nem)
      }
      // Bạn bên phải chạy tới cắm cà rốt.
      const toi_ = tron1((ta - 4.8) / 0.6) * (1 - tron1((ta - 5.9) / 0.4))
      toiCho(the.b2, vai.b2.m, tron(906, 790, toi_), DAT_N); if (toi_ > 0.05 && toi_ < 0.98) the.b2.dy -= 10 * Math.abs(S(ta * 12))
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ao_ = lop(x), tuyet = lop(x), T = [tay2(x), tay2(x)], B = [tay2(x), tay2(x)], o_ = lop(x)
      // Mảng tuyết dính, trong toạ độ mực: tránh chỗ hai mắt (±13, -52).
      const DINH = [[-30, -16, 13], [30, -26, 12], [-24, -88, 14], [20, -10, 14], [6, -104, 13], [-4, -28, 12], [30, -74, 13], [-36, -44, 11], [4, -84, 12], [34, -48, 11], [-20, -4, 13], [-8, -114, 10]]
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#bcd3f0') + mien('M-20 700Q200 620 420 690Q700 600 1044 700V1064H-20Z', '#dbe7f8') + hop(-20, DAT_N - 30, 1044, 1044, 0, '#f6faff')
        for (const [a, b] of [[190, 360], [850, 320]]) s += hop(a - 14, b + 180, a + 14, b + 250, 6, '#8a5a30') + mien(`M${a} ${b}L${a + 70} ${b + 100}H${a + 30}L${a + 96} ${b + 200}H${a - 96}L${a - 30} ${b + 100}H${a - 70}Z`, '#3f7f63', VT)
        sau(mo(h, s))
        ao_(mo(h, theo(x.vai.b1.m, the.b1, aoMau('#e8862c')) + theo(x.vai.b2.m, the.b2, aoMau('#2a9d8f'))))
        // Tuyết dính dần, rồi thành người tuyết chỉ còn đôi mắt.
        const bung = kep((ta - 6.4) / 0.55), W = 'stroke="#b9cbe6" stroke-width="1.4"'
        let t = ''
        if (bung <= 0) DINH.forEach(([a, b, r], i) => { const k = nay((ta - 0.95 - i * 0.3) / 0.2); if (k > 0.01) t += cham(a, b, f(r * k * (1 + 0.25 * tron1((ta - 3) / 1.4))), '#fffdf6', W) })
        const nguoi = tron1((ta - 4.3) / 0.35)
        if (nguoi > 0.01 && bung <= 0) t += mo(nguoi, cham(0, 8, 44, '#fffdf6', W) + `<path fill-rule="evenodd" d="${tron_(0, -66, 46)}${tron_(-13, -52, 9.5)}${tron_(13, -52, 9.5)}" fill="#fffdf6" ${W}/>` + cham(0, -26, 3.6, M.muc) + cham(0, -12, 3.6, M.muc) + cham(0, 2, 3.6, M.muc))
        const cam = nay((ta - 5.4) / 0.3)
        if (cam > 0.01 && bung <= 0) t += `<g transform="translate(1 -40) scale(${r2(cam)})"><path d="M-6-5Q10-7 30 3Q10 10-6 6Q-10 0-6-5Z" fill="#f28c28" stroke="#fffdf6" stroke-width="1.8"/></g>`
        tuyet(mo(h, theo(Mm, p, t)))
        thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1)
        x.vai.muc && null
        ;['b1', 'b2'].forEach((k, i) => {
          const m = x.vai[k].m, q = the[k], b = i ? -1 : 1
          const cam_ = i === 1 ? tron1((ta - 4.9) / 0.4) * (1 - tron1((ta - 5.5) / 0.3)) : 0
          const nem = ta > 0.6 && ta < 4.4 ? Math.max(0, S((ta - 0.6) * PI / 0.6 + (i ? PI : 0))) : 0
          if (cam_ > 0.01) chuyen(B[i], m, q, b, cam_, m.raSan(q, [b * 58, -50]), Mm.raSan(p, [34, -40]))
          else if (nem > 0.02) chuyen(B[i], m, q, b, 1, m.raSan(q, [b * 56, -46]), m.raSan(q, [b * 54, -66 - 50 * nem]))
          else thaTua(B[i], m, q, b)
        })
        let o = ''
        // Bóng tuyết bay từ hai phía.
        const DICH = DINH.map(([a, b]) => Mm.raSan(p, [a, b]))
        for (let i = 0; i < 12; i++) {
          const t0 = 0.95 + i * 0.3, u = (ta - t0 + 0.34) / 0.34, b = DINH[i][0] < 0 ? 0 : 1
          if (u > 0 && u < 1) { const X = tron(b ? 850 : 180, DICH[i][0], u), Y = tron(DICH[i][1] - 30, DICH[i][1], u) - 24 * S(PI * u); o += cham(f(X), f(Y), 30, '#fffdf6', 'stroke="#8fa8cc" stroke-width="7"') }
          if (u >= 1 && u < 1.6) o += net([0, 1, 2, 3, 4, 5].map((j) => { const g = (j * PI) / 3; return `M${f(DICH[i][0] + C(g) * 54)} ${f(DICH[i][1] + S(g) * 54)}l${f(C(g) * 26)} ${f(S(g) * 26)}` }).join(''), '#fffdf6', 9)
        }
        if (bung > 0 && bung < 1) for (let i = 0; i < 22; i++) { const g = i * 2.4, r = 70 + ((i * 53) % 110) + bung * (220 + ((i * 37) % 120)), k_ = (1 - bung) * (16 + ((i * 29) % 34)) + 8; o += mo(1 - bung * bung, cham(f(512 + C(g) * r), f(690 + S(g) * r * 0.9 + 200 * bung * bung), f(k_), '#fffdf6', 'stroke="#8fa8cc" stroke-width="6"')) }
        for (let i = 0; i < 14; i++) { const X = ((i * 197) % 990) + 16, Y = ((i * 263 + ta * 80) % 900) - 10; if (Math.abs(X - 512) < 210 && Y > 330) continue; o += cham(X, f(Y), 7 + (i % 3) * 3, '#fffdf6') }
        if (ta > 7.0) o += chumSao([[260, 440, 30], [770, 430, 34]], ta, tron1((ta - 7.0) / 0.2), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 留: để lại nửa cái bánh và giấy vẽ tim cho bạn về ăn ================= */
  NHAN_VAT.banan50 = vat49('Bàn ăn', 450, 230, 'M-225 -230L225 -230L225 -196L200 -196L200 0L170 0L170 -196L-170 -196L-170 0L-200 0L-200 -196L-225 -196Z', '#a8703f')
  const DAT_L = 940, MAT_BAN = DAT_L - 230, CUA_X = 130
  CANH.留 = {
    lon: 1, dat: DAT_L, D: 8,
    vai: { muc: { ai: 'muctinh', x: 384, y: 892, lon: 3.2, them: ['mieng 0 cuoi 0.5 o 0.8 cuoi 0.95 o 1.2 cuoi 1.9 cuoito'] }, ban_: { ai: 'muctinh', x: CUA_X, y: 892, lon: 3.2, them: ['mieng 0 o 4.8 cuoi 5.4 o 5.7 cuoi 5.9 o 6.2 cuoito'] }, ban: { ai: 'banan50', x: 726, y: DAT_L } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.ban_; anTay(p, 'T'); anTay(p, 'P'); anTay(q, 'T'); anTay(q, 'P'); the.ban.dat = 0; p.dat = 0; q.dat = 0
      const di = tron1((ta - 2.7) / 0.7)
      toiCho(p, vai.muc.m, tron(384, CUA_X, di), 892)
      if (di > 0 && di < 1) p.dy -= 10 * Math.abs(S(ta * 12))
      p.hien = 1 - tron1((ta - 3.35) / 0.2); if (p.hien < 0.02) p.hien = 0.001
      if (ta < 1.3) { p.gx = 0.9; p.gy = 0.5; p.mat = ta > 0.7 && ta < 1.2 ? 'vui' : null } else if (ta < 2.7) { p.gx = 0.9; p.gy = 0.4; p.mat = ta > 2.3 ? 'vui' : null } else p.gx = -0.9
      p.q += 0.07 * (xung(ta, 0.75, 0.95) + xung(ta, 1.05, 1.25))
      const ve_ = tron1((ta - 4.3) / 0.6)
      toiCho(q, vai.ban_.m, tron(CUA_X, 384, ve_), 892)
      q.hien = ta < 4.2 ? 0.001 : tron(0.3, 1, tron1((ta - 4.2) / 0.2))
      if (ve_ > 0 && ve_ < 1) q.dy -= 10 * Math.abs(S(ta * 12))
      if (ta < 5.3) { q.gx = 0.9; q.gy = 0.4; if (ta > 4.9) q.mat = 'long' } else { q.mat = 'vui' }
      q.rot += 5 * S(ta * 5) * (ta > 6.2 ? 1 : 0); q.q += 0.08 * (xung(ta, 5.55, 5.8) + xung(ta, 6.05, 6.3))
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.ban_.m, sau = lop(x, x.sau), ao_ = el(x.truoc, 'g'), tren = lop(x), T = [tay2(x), tay2(x)], B = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.ban_.m.g.after(ao_)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.ban_
        const chieu = tron1((ta - 3.4) / 0.8)
        const dong = tron1((ta - 3.45) / 0.25) * (1 - tron1((ta - 4.1) / 0.25))
        let s = nen(pha('#fdeccc', '#f4b07a', chieu)) + hop(-20, DAT_L - 30, 1044, 1044, 0, '#c98f56') + net(`M-20 ${DAT_L - 30}H1044`, '#8a5a30', 11)
        // Cửa ra vào.
        s += hop(30, 340, 250, DAT_L - 30, 14, pha('#bfe6ff', '#f28c50', chieu), 'stroke="#8a5a30" stroke-width="24"')
        // Đồng hồ.
        const kim = -PI / 2 + tron1((ta - 3.3) / 1.0) * PI * 6
        s += cham(800, 260, 104, '#fffdf6', 'stroke="#8a5a30" stroke-width="20"') + net(`M800 260l${f(72 * C(kim))} ${f(72 * S(kim))}M800 260l${f(46 * C(kim / 8 + 1))} ${f(46 * S(kim / 8 + 1))}`, M.muc, 14)
        sau(mo(h, s))
        sua1(ao_, mo(h, q.hien > 0.02 ? theo(Mb, q, aoMau('#e8862c')) : ''))
        let v = ''
        // Cánh cửa đóng lại.
        if (dong > 0.01) v += hop(30, 340, 30 + 220 * dong, DAT_L - 30, 8, '#b9783f', VT) + cham(30 + 190 * dong, 640, 14 * dong, '#f2c94c')
        // Bánh trên đĩa: nguyên, ăn một nửa, rồi bạn ăn nốt.
        const an1 = tron1((ta - 0.8) / 0.45), an2 = tron1((ta - 5.55) / 0.3), an3 = tron1((ta - 6.05) / 0.3)
        const BX = 640, BY = MAT_BAN - 12
        v += `<ellipse cx="${BX}" cy="${BY + 6}" rx="118" ry="20" fill="#fffdf6" stroke="#cbb89a" stroke-width="6"/>`
        const trai = tron(BX - 92, BX, an1) + 46 * an2 + 46 * an3, phai = BX + 92
        if (phai - trai > 4) v += hop(trai, BY - 96, phai, BY, 14, '#f2b95a', VT) + hop(trai + 4, BY - 96, phai - 4, BY - 68, 12, '#f08db2') + net(`M${f(trai + 8)} ${BY - 40}H${f(phai - 8)}`, '#c4693f', 10) + (phai - trai > 70 ? cham(f((trai + phai) / 2), BY - 108, 16, '#e2231a', 'stroke="#fffdf6" stroke-width="5"') : '')
        // Lồng đậy và tờ giấy vẽ trái tim.
        const day_ = tron1((ta - 1.6) / 0.45), mo_ = tron1((ta - 5.2) / 0.3)
        const lx = tron(tron(560, BX, day_), 896, mo_), ly = tron(tron(MAT_BAN - 200, BY + 6, day_), BY + 6, mo_) - 130 * S(PI * day_) - 100 * S(PI * mo_)
        if (ta > 1.55) v += G(lx, ly, 0, 1 - 0.55 * mo_, `<path d="M-116 0C-116-96-60-146 0-146C60-146 116-96 116 0Z" fill="#cfeaff" fill-opacity="0.45" stroke="#6da8cf" stroke-width="10"/>` + cham(0, -160, 19, '#6da8cf', 'stroke="#fffdf6" stroke-width="5"') + net('M-78 -60Q-60 -104 -24 -116', '#fffdf6', 14))
        const dat_ = tron1((ta - 2.05) / 0.35), om = tron1((ta - 5.0) / 0.35)
        const [ox, oy] = Mb.raSan(q, [0, -12])
        const gx_ = tron(tron(560, 796, dat_), ox, om), gy_ = tron(tron(MAT_BAN - 220, MAT_BAN - 62, dat_), oy, om)
        if (ta > 2.0) v += G(gx_, gy_, tron(-6, 0, om), nay((ta - 2.0) / 0.3) * (1 - 0.08 * om), hop(-62, -60, 62, 60, 10, '#fffdf6', 'stroke="#cbb89a" stroke-width="7"') + tim(0, -8, 1.15, '#e2402f'))
        tren(mo(h, v))
        // Tua mực: cầm bánh, đậy lồng, đặt giấy.
        const lam = tron1((ta - 0.5) / 0.25) * (1 - tron1((ta - 2.5) / 0.3))
        if (ta < 3.5) {
          const dich = ta < 1.45 ? [trai + 6, BY - 56] : ta < 2.05 ? [lx - 104, ly - 30] : [Math.min(gx_ - 58, 560), gy_ + 24]
          if (lam > 0.01) chuyen(T[1], Mm, p, 1, lam, [Mm.raSan(p, [52, 4])[0], MAT_BAN + 10], dich); else thaTua(T[1], Mm, p, 1)
          thaTua(T[0], Mm, p, -1)
        } else { thaTua(T[0], Mm, p, -1, 0); thaTua(T[1], Mm, p, 1, 0) }
        if (q.hien > 0.9) {
          if (om > 0.01) { chuyen(B[0], Mb, q, -1, om, Mb.raSan(q, [-60, -20]), [gx_ - 56, gy_ + 26]); if (ta > 5.45 && ta < 6.5) chuyen(B[1], Mb, q, 1, 1, Mb.raSan(q, [52, 2]), [trai - 4, BY - 40]); else chuyen(B[1], Mb, q, 1, om, Mb.raSan(q, [60, -20]), [gx_ + 56, gy_ + 26]) }
          else { thaTua(B[0], Mb, q, -1); thaTua(B[1], Mb, q, 1) }
        } else { thaTua(B[0], Mb, q, -1, 0); thaTua(B[1], Mb, q, 1, 0) }
        let o = ''
        const nhay = ta > 2.4 && ta < 4.9 && S(ta * 11) > -0.2
        if (nhay) o += hop(500, MAT_BAN - 192, 878, MAT_BAN + 20, 46, 'none', 'stroke="#e2231a" stroke-width="16"')
        if (ta > 6.3) for (let i = 0; i < 3; i++) { const u = ((ta - 6.3) * 0.6 + i / 3) % 1; o += tim(220 + i * 60 + 12 * S(u * 7), 500 - u * 200, 0.9 * S(PI * u)) }
        o_(mo(h, o))
      }
    },
  }
  /* ================= 存: sóc cất năm hạt dẻ vào hốc cây, qua mùa đông vẫn còn nguyên ================= */
  NHAN_VAT.soc50 = vat49('Sóc', 180, 250, 'M-58 -236C-52 -262 -34 -250 -30 -232Q0 -244 30 -232C34 -250 52 -262 58 -236C84 -214 90 -160 62 -132C94 -112 98 -46 70 -14C84 -8 82 0 66 0L20 0Q0 -12 -20 0L-66 0C-82 0 -84 -8 -70 -14C-98 -46 -94 -112 -62 -132C-90 -160 -84 -214 -58 -236Z', '#e07a2c')
  const DAT_C9 = 920, HOC = [770, 560]
  const hatDe = (x, y, k = 1) => G(x, y, 0, k, mien('M0 -34C30 -30 40 -4 34 14C24 34 -24 34 -34 14C-40 -4 -30 -30 0 -34Z', '#8a4a1f', 'stroke="#fffdf6" stroke-width="6"') + mien('M-30 14Q0 2 30 14Q14 32 0 32Q-14 32-30 14Z', '#e0b274') + net('M0 -34v-10', '#8a4a1f', 9) + net('M-18 -12Q-10 -22 2 -22', '#d99a5c', 7))
  const CHO_HAT = [[706, 612], [770, 622], [834, 612], [738, 560], [802, 560]]
  CANH.存 = {
    lon: 1, dat: DAT_C9, D: 8,
    vai: { soc: { ai: 'soc50', x: 300, y: DAT_C9, lon: 1.35 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.soc
      // Năm chuyến: cúi nhặt rồi mang tới hốc.
      let X = 300
      if (ta < 2.75) { const n = Math.min(4, Math.floor(Math.max(0, ta - 0.55) / 0.42)), u = kep((ta - 0.55 - n * 0.42) / 0.42); X = u < 0.3 ? 330 - n * 14 : u < 0.75 ? tron(330 - n * 14, 510, muot((u - 0.3) / 0.45)) : tron(510, 330 - (n + 1) * 14, muot((u - 0.75) / 0.25)); p.q += 0.16 * xung(ta, 0.55 + n * 0.42, 0.55 + n * 0.42 + 0.14); p.dy -= 16 * S(PI * kep((u - 0.3) / 0.45)) }
      else if (ta < 3.3) X = tron(260, 440, tron1((ta - 2.75) / 0.2)) * 1
      else X = tron(440, 380, tron1((ta - 3.4) / 0.5))
      if (ta > 4.6) X = tron(380, 480, tron1((ta - 4.7) / 0.4))
      toiCho(p, vai.soc.m, X, DAT_C9)
      p.dx += 1.5 * S(ta * 40) * (ta > 3.8 && ta < 4.6 ? 1 : 0)
      p.dy -= 30 * (xung(ta, 5.2, 5.55) + xung(ta, 5.6, 5.9))
      p.q += 0.07 * (xung(ta, 6.8, 7.0) + xung(ta, 7.15, 7.35) + xung(ta, 7.5, 7.7))
    },
    dung(x) {
      const Ms = x.vai.soc.m, sau = lop(x, x.sau), duoi = lop(x, x.sau), cay = lop(x, x.sau), ve = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.soc
        const dong = tron1((ta - 3.2) / 1.2), mo_ = tron1((ta - 4.95) / 0.35)
        let s = nen(pha('#fdeccc', '#b9c9e8', dong)) + hop(-20, DAT_C9 - 24, 1044, 1044, 0, pha('#c9a45a', '#f6faff', dong)) + net(`M-20 ${DAT_C9 - 24}H1044`, pha('#8a6a30', '#c9d8f0', dong), 11)
        sau(mo(h, s))
        // Đuôi xù sau lưng.
        const [a, b] = Ms.raSan(p, [-52, -40]), lac = 10 * S(ta * 4)
        duoi(mo(h, `<g transform="translate(${f(a)} ${f(b)}) rotate(${f(lac * 0.5)})">${mien('M10 30C-90 40 -170 -40 -150 -140C-134 -230 -40 -260 0 -200C24 -164 -6 -130 -34 -150C-70 -170 -86 -110 -60 -80C-34 -48 10 -40 30 -16Z', '#e07a2c', 'stroke="#fffdf6" stroke-width="8"')}${net('M-18 -198C-96 -224 -134 -130 -100 -62', '#f7b46a', 22)}</g>`))
        // Thân cây, hốc bổ đôi nhìn thấy bên trong.
        let c = mien('M640 920C668 780 650 520 640 390L902 390C890 520 880 780 916 920Z', '#8a5a30', VT) + net('M668 800q14 50 -4 100M872 760q-12 60 14 130M690 420v60', '#6b4224', 14)
        const la_ = pha('#e8a52c', '#f6faff', dong)
        for (const [u, v, r] of [[660, 300, 120], [800, 220, 140], [920, 320, 96], [720, 380, 90], [880, 390, 80]]) c += cham(u, v, r, pha('#d9862c', '#dbe7f8', dong), 'stroke="#fffdf6" stroke-width="8"')
        c += `<ellipse cx="${HOC[0]}" cy="${HOC[1]}" rx="124" ry="116" fill="#3f2410" stroke="#c98a5a" stroke-width="18"/>`
        // Hạt trong hốc.
        CHO_HAT.forEach(([u, v], i) => { if (ta > 0.55 + i * 0.42 + 0.31 && !(i === 4 && ta > 6.4)) c += hatDe(u, v, nay((ta - 0.55 - i * 0.42 - 0.31) / 0.15) * 0.95) })
        cay(mo(h, c))
        let v = ''
        // Lá to đậy hốc, rồi mở ra.
        const day_ = tron1((ta - 2.8) / 0.35)
        if (day_ > 0.01 && mo_ < 0.99) v += mo(1, G(tron(tron(520, HOC[0], day_), HOC[0] + 170, mo_), tron(tron(260, HOC[1], day_), HOC[1] + 40, mo_), tron(-60, 0, day_) + 60 * mo_, 1 - 0.55 * mo_, mien('M0 -140C110 -130 150 -30 130 30C110 110 40 140 0 138C-60 134 -140 80 -136 -10C-130 -90 -70 -136 0 -140Z', '#5fae52', 'stroke="#fffdf6" stroke-width="9"') + net('M0 -130V132M0 -50l70 -34M0 -50l-70 -34M0 30l86 -30M0 30l-86 -30', '#3f7f3a', 10)))
        // Mặt sóc.
        Ms.matG.style.display = 'none'
        const vui = ta > 5.15
        let m = `<ellipse cx="0" cy="-156" rx="42" ry="30" fill="#fbe0b8"/><ellipse cx="0" cy="-58" rx="40" ry="50" fill="#fbe0b8"/>` + mien('M-10 -168H10L0 -156Z', '#5a3418') + net(vui ? 'M-16 -148Q0 -128 16 -148' : 'M-12 -144Q0 -136 12 -144', '#5a3418', 6) + mat2(0, -192, 28, 15, { gx: 0.5, gy: ta < 2.75 ? 0.5 : 0, kieu: ta > 3.8 && ta < 4.6 ? 'nham' : vui && ta < 6.4 ? 'vui' : chop(ta, 0.7) })
        // Khăn quàng khi đông tới.
        const khan_ = nay((ta - 4.4) / 0.3)
        if (khan_ > 0.01) m += `<g transform="translate(0 -122) scale(${r2(khan_)})">${mien('M-60 -12Q0 8 60 -12L64 12Q0 34 -64 12Z', '#d9261c', 'stroke="#fffdf6" stroke-width="5"')}${mien('M26 14L52 10L62 66L36 70Z', '#d9261c', 'stroke="#fffdf6" stroke-width="5"')}</g>`
        v += theo(Ms, p, m)
        // Chân trước nhỏ và hạt đang cầm.
        const cam = ta > 0.55 && ta < 2.75 ? kep(((ta - 0.55) % 0.42) / 0.42) : -1
        const [tx, ty] = Ms.raSan(p, [0, -92])
        if (cam > 0.08 && cam < 0.75) { const den_ = Math.floor((ta - 0.55) / 0.42), u = muot(kep((cam - 0.45) / 0.3)), d = CHO_HAT[Math.min(4, den_)]; v += hatDe(tron(tx + 6, d[0], u), tron(ty + 4, d[1], u) - 70 * S(PI * u), 0.95) }
        if (ta > 6.4) { const u = tron1((ta - 6.4) / 0.35); v += hatDe(tron(CHO_HAT[4][0], tx, u), tron(CHO_HAT[4][1], ty - 14, u) - 90 * S(PI * u), 1 - 0.55 * tron1((ta - 6.8) / 0.9)) }
        const gio = ta > 6.4 ? tron1((ta - 6.4) / 0.35) : 0
        v += theo(Ms, p, [-1, 1].map((b) => `<ellipse cx="${f(b * tron(44, 24, Math.max(gio, cam > 0 ? 1 : 0)))}" cy="${f(tron(-72, -90, Math.max(gio, cam > 0 ? 1 : 0)))}" rx="17" ry="13" fill="#c9641f" stroke="#fffdf6" stroke-width="5"/>`).join(''))
        // Hạt còn trên đất.
        for (let i = 0; i < 5; i++) if (ta < 0.55 + i * 0.42 + 0.05) v += hatDe(210 - i * 40 + (i > 2 ? 200 : 0), DAT_C9 + (i > 2 ? 34 : 4), 0.9)
        ve(mo(h, v))
        let o = ''
        if (ta > 3.0 && ta < 4.9) for (let i = 0; i < 9; i++) { const u = ((ta - 3.0) * 0.55 + i * 0.111) % 1, X = 80 + i * 108 + 30 * S(ta * 2 + i), Y = 180 + u * 720; o += mo(1 - tron1((ta - 4.3) / 0.6), `<ellipse cx="${f(X)}" cy="${f(Y)}" rx="24" ry="13" fill="${i % 2 ? '#d9862c' : '#c4572c'}" stroke="#fffdf6" stroke-width="4" transform="rotate(${f(ta * 100 + i * 40)} ${f(X)} ${f(Y)})"/>`) }
        if (ta > 3.6) { const k = tron1((ta - 3.6) / 0.8); for (let i = 0; i < 22; i++) { const X = ((i * 173) % 1000) + 12, Y = ((i * 271 + ta * 90) % 900) - 8; if (Math.abs(X - 770) < 140 && Math.abs(Y - 560) < 130) continue; o += mo(k, cham(X, f(Y), 7 + (i % 3) * 3, '#fffdf6', 'stroke="#b9cbe6" stroke-width="3"')) } }
        if (ta > 5.15) o += tichXanh(560, 420, 0.75 * nay((ta - 5.15) / 0.3))
        if (ta > 5.3 && ta < 6.2) o += chumSao([[640, 450, 36], [920, 560, 30], [670, 690, 26]], ta, 1, '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 住: sáng đi, tối về đúng ngôi nhà đỏ ================= */
  NHAN_VAT.nhado50 = vat49('Nhà đỏ', 370, 560, 'M-185 0L-185 -340L-205 -340L-205 -366L-10 -546Q0 -556 10 -546L90 -474L90 -530L150 -530L150 -418L205 -366L205 -340L185 -340L185 0Z', '#d9453a')
  const DAT_Z = 930, CUA_DO = 250
  CANH.住 = {
    lon: 1, dat: DAT_Z, D: 8,
    vai: { nha: { ai: 'nhado50', x: 250, y: DAT_Z }, muc: { ai: 'muctinh', x: CUA_DO, y: DAT_Z + 10, lon: 2.9, them: ['mieng 0 cuoi 0.6 cuoito 2.6 ngang 3.0 o 3.8 cuoito'] }, trong: { ai: 'muctinh', x: 168, y: 782, lon: 1.3, them: ['mieng 0 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.trong, nha = the.nha; anTay(p, 'T'); anTay(p, 'P'); anTay(q, 'T'); anTay(q, 'P'); nha.dat = 0; q.dat = 0
      const X = moc(ta, [[0, CUA_DO], [0.6, CUA_DO], [1.9, 900], [2.7, 900], [3.15, 800], [3.4, 800], [3.75, 560], [4.3, CUA_DO]])
      toiCho(p, vai.muc.m, X, DAT_Z + 10)
      const di = (ta > 0.6 && ta < 1.9) || (ta > 2.7 && ta < 3.15) || (ta > 3.4 && ta < 4.3)
      if (di) { chanChay(p, ta * 2.3, 1); p.dy -= 9 * Math.abs(S(ta * 11.5)); p.rot += (ta < 2.2 ? 5 : -5) }
      if (ta < 0.6) p.mat = 'vui'
      else if (ta < 2.2) p.gx = 0.9
      else { p.gx = -0.9; if (ta > 3.1 && ta < 3.4) { p.gx = 0; p.mat = 'chat'; p.rot += 8 * S((ta - 3.1) * 40) }; if (ta > 3.75 && ta < 3.95) { p.mat = 'chat'; p.rot += 8 * S((ta - 3.75) * 40) } }
      p.hien = ta > 2.0 && ta < 2.6 ? 0.001 : 1 - tron1((ta - 4.35) / 0.25); if (p.hien < 0.02) p.hien = 0.001
      q.hien = ta < 4.55 ? 0.001 : tron(0.3, 1, nay((ta - 4.55) / 0.3)); q.mat = 'vui'; q.rot += 5 * S(ta * 2.4)
      nha.q += 0.035 * rung(ta, 4.5, 18, 5) + 0.012 * S(ta * 2.4) * tron1((ta - 5.2) / 0.4)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mn = x.vai.nha.m, sau = lop(x, x.sau), mat_ = el(x.truoc, 'g'), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.nha.m.g.after(mat_)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, nha = the.nha
        const toi_ = tron1((ta - 1.7) / 0.9), sang = tron1((ta - 4.4) / 0.25), ngu = ta > 5.2
        let s = nen(pha('#cdeaff', '#3f4a7f', toi_))
        s += cham(560, tron(150, 760, toi_), 62, '#ffd34d', 'stroke="#fffdf6" stroke-width="8"')
        if (toi_ > 0.5) s += mo(tron1((toi_ - 0.5) * 2), cham(880, 150, 56, '#fdf1c0', 'stroke="#fffdf6" stroke-width="7"') + cham(910, 132, 48, '#3f4a7f') + net('M460 120h2M600 230h2M720 100h2M980 300h2M520 320h2', '#fffdf6', 14))
        s += hop(-20, DAT_Z - 16, 1044, 1044, 0, pha('#9ccf66', '#4f6f5a', toi_)) + hop(-20, DAT_Z + 6, 1044, DAT_Z + 62, 0, pha('#e8cf9c', '#7a6f7a', toi_))
        // Hai nhà hàng xóm nhỏ, đèn tắt.
        for (const [X, mau, mai] of [[610, '#3f7fc9', '#2c5a94'], [876, '#e8b32c', '#b5851a']]) {
          s += hop(X - 108, 640, X + 108, DAT_Z - 10, 10, pha(mau, '#3a3f66', toi_ * 0.35), VT) + mien(`M${X - 130} 650L${X} 510L${X + 130} 650Z`, pha(mai, '#2f3358', toi_ * 0.35), VT)
          s += hop(X - 34, 790, X + 34, DAT_Z - 10, 30, '#6b4a3a', VT) + hop(X - 80, 682, X - 30, 740, 8, pha('#cfeaff', '#20264a', toi_), VT) + hop(X + 30, 682, X + 80, 740, 8, pha('#cfeaff', '#20264a', toi_), VT)
        }
        sau(mo(h, s))
        // Mặt tiền nhà đỏ: cửa, cửa sổ, mái.
        Mn.matG.style.display = 'none'
        let n = mien('M-205 -346L0 -540L205 -346L205 -340L-205 -340Z', '#9a2a24', 'stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"')
        n += hop(-160, -322, -4, -150, 22, pha(pha('#cfeaff', '#20264a', toi_), '#ffe27a', sang), 'stroke="#fffdf6" stroke-width="10"')
        n += hop(-52, -130, 52, 0, 40, '#7a3b22', 'stroke="#fffdf6" stroke-width="8"') + cham(26, -62, 9, '#f2c94c')
        // Mắt nhà trên mái.
        n += mat2(0, -408, 42, 21, { gx: ta < 2 ? 0.7 : ta < 4.3 ? 0.8 : 0, gy: 0.3, kieu: ngu ? 'vui' : ta > 0.6 && ta < 1.2 ? 'vui' : chop(ta, 0.5) })
        // Hòm thư hình mực, đứng sau lối mực đi.
        const nhay = ta > 5.3 && S((ta - 5.3) * 10) > -0.2
        let thu = net('M462 940V842', '#6b4224', 26) + hop(408, 744, 516, 852, 30, nhay ? '#ffd34d' : '#fffdf6', `stroke="${nhay ? '#e2231a' : '#3d4650'}" stroke-width="11"`)
        thu += `<g transform="translate(462 838) scale(0.68)">${mien('M0 -126C34 -122 46 -92 40 -56L48 -8C34 -22 24 -20 20 2C12 -16 6 -16 0 2C-6 -16 -12 -16 -20 2C-24 -20 -34 -22 -48 -8L-40 -56C-46 -92 -34 -122 0 -126Z', M.muc)}${cham(-15, -62, 10, '#fffdf6')}${cham(15, -62, 10, '#fffdf6')}${cham(-14, -61, 4.5, M.muc)}${cham(14, -61, 4.5, M.muc)}</g>`
        sua1(mat_, mo(h, theo(Mn, nha, n) + thu))
        let v = ''
        // Cửa sổ sáng: khung đè lên mực bên trong.
        if (ta > 4.5) v += theo(Mn, nha, net('M-160 -150H-4', '#fffdf6', 22))
        // Cặp xách.
        const [cx, cy] = Mm.raSan(p, [52, -14])
        if (p.hien > 0.5) v += G(cx, cy + 10, 6 * S(ta * 11), 1, net('M-18 -26q18 -26 36 0', '#5a3418', 11) + hop(-46, -28, 46, 38, 10, '#8a5a30', VD) + hop(-10, -10, 10, 8, 4, '#f2c94c'))
        ve(mo(h, v))
        if (p.hien > 0.5) { chuyen(T[1], Mm, p, 1, 1, Mm.raSan(p, [56, -2]), [cx - 4, cy - 14]); thaTua(T[0], Mm, p, -1) } else { thaTua(T[0], Mm, p, -1, 0); thaTua(T[1], Mm, p, 1, 0) }
        let o = ''
        // Khói bếp.
        if (ta > 4.6) for (let i = 0; i < 3; i++) { const u = ((ta - 4.6) * 0.5 + i / 3) % 1, [a, b] = Mn.raSan(nha, [120, -546]); o += mo((1 - u) * tron1((ta - 4.6) / 0.3), cham(f(a + 40 * u + 14 * S(u * 6)), f(b - u * 210), f(22 + u * 34), '#eceff3', 'stroke="#fffdf6" stroke-width="5"')) }
        if (ta > 4.45 && ta < 5.1) o += chumSao([[90, 560, 40], [450, 500, 34]], ta, 1, '#ffd34d')
        o_(mo(h, o))
      }
    },
  }
  /* ================= 居: cua ẩn sĩ tìm được vỏ ốc, trang trí rồi dọn vào sống ================= */
  NHAN_VAT.cuaan50 = vat49('Cua ẩn sĩ', 210, 160, 'M0 -160C62 -160 105 -126 105 -86C105 -40 60 -18 0 -18C-60 -18 -105 -40 -105 -86C-105 -126 -62 -160 0 -160Z', '#f28c28')
  NHAN_VAT.voc50 = vat49('Vỏ ốc', 470, 470, 'M0 0C-130 0 -236 -70 -236 -190C-236 -300 -160 -380 -60 -394C-40 -440 20 -470 66 -462C56 -442 62 -420 80 -404C170 -370 234 -290 234 -190C234 -70 130 0 0 0Z', '#e9b7c4')
  const DAT_O = 900, OC_X = 640
  CANH.居 = {
    lon: 1, dat: DAT_O, D: 7.8,
    vai: { oc: { ai: 'voc50', x: OC_X, y: DAT_O }, cua: { ai: 'cuaan50', x: 230, y: DAT_O, lon: 1.25 } },
    dien: [],
    sua(the, ta, vai) {
      const c = the.cua, o = the.oc
      const vao = tron1((ta - 1.35) / 0.6), di = tron1((ta - 5.8) / 1.6)
      const lui = -110 * di
      toiCho(o, vai.oc.m, OC_X + lui, DAT_O); o.dat = 0
      toiCho(c, vai.cua.m, tron(tron(230, 300, tron1((ta - 0.5) / 0.35)), OC_X, vao) + lui, DAT_O - 6 * S(PI * vao))
      c.hien = tron(1, 0.76, vao)
      if (ta < 0.8) c.dy -= 7 * Math.abs(S(ta * 12))
      if (ta > 5.8) { o.dy -= 10 * Math.abs(S(ta * 9)) * (di < 1 ? 1 : 0); c.dy -= 10 * Math.abs(S(ta * 9)) * (di < 1 ? 1 : 0); o.rot += 2.5 * S(ta * 9) * (di < 1 ? 1 : 0) }
      o.q += 0.03 * (rung(ta, 2.2, 20, 7) + rung(ta, 3.0, 20, 7) + rung(ta, 3.8, 20, 7) + rung(ta, 1.95, 20, 7)) + 0.015 * xung(ta, 0.8, 1.0)
    },
    dung(x) {
      const Mc = x.vai.cua.m, Mo = x.vai.oc.m, sau = lop(x, x.sau), van = el(x.truoc, 'g'), chan = el(x.truoc, 'g'), ve = lop(x), o_ = lop(x)
      x.vai.oc.m.g.after(van); x.vai.cua.m.g.before(chan)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), c = the.cua, o = the.oc
        let s = nen('#7fcbe6')
        s += mien(`M-20 ${DAT_O - 40}Q250 ${DAT_O - 90} 520 ${DAT_O - 36}Q800 ${DAT_O - 80} 1044 ${DAT_O - 30}V1064H-20Z`, '#f3d9a4', VT)
        for (const [a, b, m] of [[70, 868, '#e2737f'], [968, 874, '#5fae52']]) s += net(`M${a} ${b}V${b - 150}M${a} ${b - 60}q-44 -20 -44 -80M${a} ${b - 90}q40 -20 40 -70`, '#fffdf6', 30) + net(`M${a} ${b}V${b - 150}M${a} ${b - 60}q-44 -20 -44 -80M${a} ${b - 90}q40 -20 40 -70`, m, 18)
        sau(mo(h, s))
        // Đường xoắn và miệng ốc.
        Mo.matG.style.display = 'none'
        let v = net('M60 -404C-40 -380 -40 -300 40 -300M-60 -394C-180 -330 -190 -200 -150 -110M80 -404C190 -330 200 -210 170 -130', '#c9788c', 14)
        v += mien('M-120 -14C-132 -130 -90 -238 0 -238C90 -238 132 -130 120 -14Q0 8 -120 -14Z', '#7a3550', 'stroke="#f7d7df" stroke-width="18"')
        const rem = nay((ta - 2.2) / 0.3)
        if (rem > 0.01) v += `<g transform="translate(0 -232) scale(1 ${r2(rem)})">${[-1, 1].map((b) => mien(`M${b * 8} 0Q${b * 100} 2 ${b * 120} 56Q${b * 112} 100 ${b * 130} 200Q${b * 92} 196 ${b * 96} 104Q${b * 74} 40 ${b * 8} 24Z`, '#3fae9a', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"')).join('')}${net('M-112 -2Q0 -22 112 -2', '#a8703f', 16)}</g>`
        sua1(van, mo(h, theo(Mo, o, v)))
        // Càng và chân cua, nằm sau thân.
        const vay_ = ta > 4.6 && ta < 5.8 ? S(ta * 12) : 0, go = xung(ta, 0.75, 0.95) + xung(ta, 1.0, 1.2)
        const cang = (b, nang) => `<g transform="translate(${b * 96} ${-96}) rotate(${f(b * nang)})">${net(`M0 0Q${b * 30} -6 ${b * 40} -30`, '#f28c28', 26)}${mien(`M${b * 40} -28C${b * 4} -44 ${b * 16} -96 ${b * 44} -92L${b * 46} -66L${b * 62} -90C${b * 92} -74 ${b * 76} -30 ${b * 40} -28Z`, '#f28c28', 'stroke="#fffdf6" stroke-width="6" stroke-linejoin="round"')}</g>`
        let chan_ = [-1, 1].map((b) => net(`M${b * 70} -44L${b * 108} -20L${b * 112} 0M${b * 48} -30L${b * 66} -6L${b * 66} 2`, '#d9731c', 17)).join('')
        chan_ += cang(-1, vay_ > 0 ? 0 : 0) + cang(1, ta < 1.35 ? 26 * go : 30 * vay_)
        sua1(chan, mo(h, theo(Mc, c, chan_)))
        Mc.matG.style.display = 'none'
        const nha_ = ta > 1.9
        let m = mat2(0, -108, 34, 21, { gx: ta < 1.35 ? 0.8 : 0, gy: ta > 2.2 && ta < 4.4 ? -0.6 : 0, kieu: nha_ && ta < 2.2 || ta > 4.6 ? 'vui' : chop(ta, 0.2) }) + net(nha_ ? 'M-24 -68Q0 -44 24 -68' : 'M-16 -58Q0 -66 16 -58', '#7a2a10', 8)
        let t = theo(Mc, c, m)
        // Rèm, chậu san hô, đèn lồng: mỗi món một "tách".
        const chau = nay((ta - 3.0) / 0.3), den_ = nay((ta - 3.8) / 0.3)
        let d = ''
        if (chau > 0.01) d += G(-190, 0, 0, chau * 1.15, mien('M-42 -62H42L30 0H-30Z', '#c4572c', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + net('M0 -62V-138M0 -92q-34 -8 -34 -46M0 -108q30 -8 30 -44', '#fffdf6', 28) + net('M0 -62V-138M0 -92q-34 -8 -34 -46M0 -108q30 -8 30 -44', '#f06a8a', 17))
        if (den_ > 0.01) d += G(186, -262, 8 * S(ta * 3), den_, net('M0 -40V0', '#6b4224', 9) + cham(0, 34, 66, '#ffe27a', 'opacity="0.45"') + mien('M-28 4H28Q48 34 28 66H-28Q-48 34 -28 4Z', '#e2402f', 'stroke="#fffdf6" stroke-width="7"') + net('M-20 4H20M-20 66H20', '#f2c94c', 12))
        t += theo(Mo, o, d)
        ve(mo(h, t))
        let q = ''
        for (const [t0, a, b] of [[0.8, 520, 760], [2.2, 640, 640], [3.0, 450, 800], [3.8, 806, 620]]) if (ta > t0 && ta < t0 + 0.5) q += chumSao([[a - 60, b - 60, 40], [a + 70, b - 40, 30], [a + 20, b - 100, 24]], ta, 1, '#ffd34d')
        for (let i = 0; i < 9; i++) { const u = (ta * 0.14 + i * 0.111) % 1; q += cham(f(60 + ((i * 157) % 900) + 16 * S(ta * 2 + i)), f(820 - u * 760), 8 + (i % 3) * 6, 'none', 'stroke="#eafaff" stroke-width="6"') }
        if (ta > 4.6) q += chumSao([[330, 420, 30], [920, 400, 38]], ta, tron1((ta - 4.6) / 0.3), '#fffdf6')
        o_(mo(h, q))
      }
    },
  }

  /* ================= 宿: đêm khuya gõ cửa quán trọ, ngủ một đêm, sáng trả chìa khoá đi tiếp ================= */
  NHAN_VAT.quan50 = vat49('Quán trọ', 440, 640, 'M-200 0L-200 -360L-240 -360Q-200 -376 -190 -416L-200 -470Q-170 -478 -150 -520L-90 -600Q0 -640 90 -600L150 -520Q170 -478 200 -470L190 -416Q200 -376 240 -360L200 -360L200 0Z', '#c98a3c')
  const DAT_Q = 940, QX = 730
  const chiaKhoa = (x, y, g, k = 1) => G(x, y, g, k, cham(-34, 0, 32, '#f2c94c', 'stroke="#fffdf6" stroke-width="7"') + cham(-34, 0, 12, '#8a5a1a') + net('M-4 0H70M48 0v24M70 0v30', '#fffdf6', 27) + net('M-4 0H70M48 0v24M70 0v30', '#f2c94c', 16))
  CANH.宿 = {
    lon: 1, dat: DAT_Q, D: 8.2,
    vai: { quan: { ai: 'quan50', x: QX, y: DAT_Q }, chu_: { ai: 'ba', x: QX, y: DAT_Q - 4, lon: 1.9, them: ['mieng 0 cuoi'] }, ngu: { ai: 'muctinh', x: QX, y: 590, lon: 1.5, them: ['mieng 0 ngang 4.6 o 5.0 cuoi'] }, muc: { ai: 'muctinh', x: 300, y: DAT_Q, lon: 3.0, them: ['mieng 0 ngang 1.4 cuoi 2.0 o 2.2 cuoi 5.8 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, n = the.ngu, c = the.chu_; anTay(p, 'T'); anTay(p, 'P'); anTay(n, 'T'); anTay(n, 'P'); the.quan.dat = 0; n.dat = 0; c.dat = 0
      const X = moc(ta, [[0, 200], [0.6, 380], [1.9, 380], [2.3, 520], [4.6, 520], [5.0, 390], [5.8, 390], [7.4, 130]])
      toiCho(p, vai.muc.m, X, DAT_Q)
      if ((ta < 0.6) || (ta > 1.9 && ta < 2.3) || (ta > 5.8 && ta < 7.4)) { chanChay(p, ta * 2.2, 1); p.dy -= 8 * Math.abs(S(ta * 11)); p.rot += ta > 5.8 ? -5 : 5 }
      p.hien = ta > 2.25 && ta < 4.85 ? 0.001 : 1
      if (ta < 1.9) { p.gx = 0.9; if (ta > 1.5) p.mat = 'vui' } else if (ta < 5.4) p.gx = 0.9; else p.mat = 'vui'
      c.hien = (ta > 1.15 && ta < 2.4) || (ta > 4.75 && ta < 5.9) ? 1 : 0.001
      c.gx = -0.9
      n.hien = ta > 2.45 && ta < 4.75 ? 1 : 0.001
      n.mat = ta < 2.8 ? 'vui' : ta < 4.45 ? 'chat' : 'do'
      n.rot += ta > 2.8 && ta < 4.4 ? -13 : 0; n.q += 0.045 * S(ta * 3.4)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mq = x.vai.quan.m, Mc = x.vai.chu_.m, Mn = x.vai.ngu.m, sau = lop(x, x.sau), tuong = el(x.truoc, 'g'), khung = lop(x), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.quan.m.g.after(tuong)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, c = the.chu_, n = the.ngu
        const sang = tron1((ta - 4.5) / 0.8)
        let s = nen(pha('#34416f', '#ffd9a8', sang)) + mo(1 - sang, net('M90 130h2M240 90h2M400 180h2M560 60h2M980 140h2M320 300h2', '#fffdf6', 14))
        const tr = kep((ta - 2.0) / 2.6)
        s += mo(1 - tron1((ta - 4.4) / 0.4), cham(f(tron(110, 560, tr)), f(230 - 130 * S(PI * tr)), 58, '#fdf1c0', 'stroke="#fffdf6" stroke-width="8"'))
        if (ta > 4.6) s += cham(130, f(tron(860, 250, tron1((ta - 4.6) / 1.0))), 74, '#ffb03a', 'stroke="#fffdf6" stroke-width="9"')
        s += hop(-20, DAT_Q - 24, 1044, 1044, 0, pha('#4a4a66', '#c9a86a', sang)) + net(`M-20 ${DAT_Q - 24}H1044`, pha('#343450', '#8a6a30', sang), 11)
        sau(mo(h, s))
        Mq.matG.style.display = 'none'
        // Mái, cửa, cửa sổ trên tầng, đèn lồng.
        const den_tren = ta > 2.35 && ta < 4.75, mo_cua = (ta > 1.1 && ta < 2.4) || (ta > 4.7 && ta < 5.9)
        let v = mien('M-240 -362Q-200 -376 -190 -416L-200 -470Q-170 -478 -150 -520L-90 -600Q0 -640 90 -600L150 -520Q170 -478 200 -470L190 -416Q200 -376 240 -362Z', '#3f5f7f', 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"') + net('M-150 -416H150M-112 -508H112', '#6f93b5', 14)
        v += hop(-86, -250, 86, 0, 20, mo_cua ? '#ffe9a8' : '#6b3a22', 'stroke="#fffdf6" stroke-width="12"') + (mo_cua ? '' : net('M0 -244V-6', '#4f2814', 10) + cham(-22, -118, 10, '#f2c94c') + cham(22, -118, 10, '#f2c94c'))
        sua1(tuong, mo(h, theo(Mq, the.quan, v)))
        // Chủ quán, cửa sổ tầng trên và người ngủ (vẽ sau tường).
        tuong.after(x.vai.chu_.m.g); x.vai.chu_.m.g.after(khung.g_ || (khung.g_ = el(x.truoc, 'g')))
        const cs = theo(Mq, the.quan, hop(-108, -520, 108, -300, 26, den_tren ? '#ffe27a' : pha('#2a3050', '#cfeaff', sang), 'stroke="#fffdf6" stroke-width="12"'))
        sua1(khung.g_, mo(h, cs))
        khung.g_.after(x.vai.ngu.m.g)
        let k = ''
        if (den_tren) k += theo(Mq, the.quan, hop(-108, -346, 108, -300, 12, '#e35d8a', 'stroke="#fffdf6" stroke-width="7"') + net('M-108 -300H108', '#fffdf6', 14))
        for (const b of [-1, 1]) { const [a, q] = Mq.raSan(the.quan, [b * 168, -360]); k += G(a, q, 6 * S(ta * 2.4 + b) + (ta > 5.8 ? 14 * S(ta * 8 + b) * (b < 0 ? 1 : 0.4) : 0), 1, net('M0 0V34', '#3d2a1a', 9) + cham(0, 76, 68, '#ffd34d', `opacity="${r2(0.35 * (1 - sang))}"`) + mien('M-32 36H32Q58 76 32 116H-32Q-58 76 -32 36Z', '#e2402f', 'stroke="#fffdf6" stroke-width="7"') + net('M-24 36H24M-24 116H24M0 120v26', '#f2c94c', 13)) }
        khung(mo(h, k))
        // Ba lô.
        let w = ''
        if (p.hien > 0.5) w += theo(Mm, p, `<path d="M-58-66Q-60-80-46-80H-30L-26-4H-50Q-60-6-60-16Z" fill="#3f8f5a" stroke="#fffdf6" stroke-width="2.4"/><path d="M-54-44H-34" stroke="#2c6b41" stroke-width="4" fill="none"/>`)
        // Chìa khoá.
        const dua = tron1((ta - 1.4) / 0.45), tra = tron1((ta - 5.15) / 0.45)
        const [tx, ty] = Mm.raSan(p, [70, -34])
        if (ta > 1.35 && ta < 2.3) { w += chiaKhoa(tron(QX - 90, tx + 16, dua), tron(726, ty, dua) - 70 * S(PI * dua), tron(0, -20, dua), 1.15) }
        if (ta > 4.85 && ta < 5.85) { w += chiaKhoa(tron(tx + 16, QX - 80, tra), tron(ty, 726, tra) - 70 * S(PI * tra), tron(-20, 0, tra), 1.15) }
        ve(mo(h, w))
        const cam = ta > 1.6 && ta < 2.3 ? tron1((ta - 1.6) / 0.25) : ta > 4.85 && ta < 5.6 ? 1 - tron1((ta - 5.4) / 0.2) : 0
        const go = ta > 0.6 && ta < 1.2 ? Math.max(0, S((ta - 0.6) * PI / 0.2)) : 0
        if (p.hien > 0.5) {
          if (cam > 0.01) chuyen(T[1], Mm, p, 1, cam, Mm.raSan(p, [56, -6]), [tx - 6, ty])
          else if (ta > 0.55 && ta < 1.3) chuyen(T[1], Mm, p, 1, tron1((ta - 0.55) / 0.12) * (1 - tron1((ta - 1.15) / 0.15)), Mm.raSan(p, [62, -20]), [QX - 132 + 46 * go, 800])
          else if (ta > 6.0) chuyen(T[1], Mm, p, 1, tron1((ta - 6.0) / 0.3), Mm.raSan(p, [66, -40]), Mm.raSan(p, [70 + 10 * S(ta * 10), -92]))
          else thaTua(T[1], Mm, p, 1)
          thaTua(T[0], Mm, p, -1)
        } else { thaTua(T[0], Mm, p, -1, 0); thaTua(T[1], Mm, p, 1, 0) }
        let o = ''
        if (ta > 0.6 && ta < 1.2 && go > 0.6) o += net(`M${QX - 118} 760l-34 -22M${QX - 122} 804h-42M${QX - 118} 848l-34 22`, '#ffe27a', 13)
        // Mực ngủ: bong bóng tròn lớn dần rồi nhỏ.
        if (ta > 3.0 && ta < 4.4) { const k_ = 0.5 + 0.5 * S((ta - 3.0) * 4.2), [a, q] = Mn.raSan(n, [34, -50]); o += cham(f(a + 34 + 16 * k_), f(q + 6), f(14 + 22 * k_), '#eaf8ff', 'stroke="#6da8cf" stroke-width="6"') }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 解: cục nút rối, luồn gỡ từng vòng, nút bung, dây thẳng băng ================= */
  NHAN_VAT.nut50 = vat49('Nút rối', 300, 300, hinhTron(0, -150, 150), '#d93a2c', { x: 40, y: -160, to: 0 })
  const NUT = [612, 430], DAY_Y = 468
  const dayDo = (d, w = 44) => net(d, '#fffdf6', w + 16) + net(d, '#d93a2c', w)
  CANH.解 = {
    lon: 1, dat: 966, D: 7.8,
    vai: { nut: { ai: 'nut50', x: NUT[0], y: NUT[1] + 150 }, muc: { ai: 'muctinh', x: 320, y: 966, lon: 3.5, them: ['mieng 0 cuoi 0.6 ngang 1.2 o 1.6 ngang 4.6 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, k = the.nut; anTay(p, 'T'); anTay(p, 'P'); k.dat = 0
      const keo = xung(ta, 0.6, 1.5)
      p.rot += -10 * keo; p.q += 0.07 * keo
      const bac = tron1((ta - 2.35) / 0.25) + tron1((ta - 3.25) / 0.25) + tron1((ta - 4.15) / 0.25)
      const co = tron(1, 0.45, bac / 3) - 0.09 * keo
      k.hien = ta < 4.55 ? co : 0.001
      toiCho(k, vai.nut.m, NUT[0], NUT[1] + 150 * co)
      k.rot += 5 * S(ta * 30) * keo + 9 * (xung(ta, 1.7, 2.3) * S(ta * 20) + xung(ta, 2.65, 3.2) * S(ta * 20) + xung(ta, 3.55, 4.1) * S(ta * 20)) * 0.6
      if (ta < 1.6) { p.gx = 0.9; p.gy = -0.7; if (keo > 0.3) p.mat = 'chat' } else if (ta < 4.55) { p.gx = 0.8 + 0.2 * S(ta * 7); p.gy = -0.8 } else if (ta < 5.0) p.mat = 'hoang'; else p.mat = 'vui'
      p.dy -= 26 * xung(ta, 4.6, 4.95)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mk = x.vai.nut.m, sau = lop(x, x.sau), day_ = lop(x, x.sau), roi = el(x.truoc, 'g'), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.nut.m.g.after(roi)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, k = the.nut
        const keo = xung(ta, 0.6, 1.5), bung = tron1((ta - 4.5) / 0.3), no = tron1((ta - 5.6) / 0.6)
        const bac = tron1((ta - 2.35) / 0.25) + tron1((ta - 3.25) / 0.25) + tron1((ta - 4.15) / 0.25)
        const co = tron(1, 0.45, bac / 3) - 0.09 * keo
        sau(mo(h, nen('#fdf0d8') + hop(-20, 940, 1044, 1064, 0, '#e3c795')))
        // Đầu dây: một đầu lên góc phải, một đầu xuống chỗ mực.
        const [tx, ty] = [tron(540, 494, keo), tron(742, 790, keo)]
        let s = ''
        if (bung < 0.01) s += dayDo(`M${f(NUT[0] + 60 * co)} ${f(NUT[1] - 40)}Q840 ${f(tron(250, 330, keo))} 960 190`) + dayDo(`M${f(NUT[0] - 60 * co)} ${f(NUT[1] + 60 * co)}Q${f(tron(500, 470, keo))} ${f(tron(720, 620, keo))} ${f(tx)} ${f(ty)}`)
        else {
          const y = (v, goc_) => tron(goc_, v, bung)
          const lac = 26 * rung(ta, 4.8, 26, 5)
          if (no < 0.01) s += dayDo(`M${f(tron(tx, 64, bung))} ${f(y(DAY_Y, ty))}Q512 ${f(DAY_Y + lac)} 960 ${f(y(DAY_Y, 190))}`)
          else {
            // Dây uốn thành nơ.
            const u = no, gx_ = 512
            s += dayDo(`M64 ${DAY_Y}Q${f(tron(288, 300, u))} ${f(DAY_Y)} ${gx_} ${DAY_Y}Q${f(tron(736, 724, u))} ${DAY_Y} 960 ${DAY_Y}`)
            s += dayDo(`M${gx_} ${DAY_Y}C${f(gx_ - 250 * u)} ${f(DAY_Y - 210 * u)} ${f(gx_ - 300 * u)} ${f(DAY_Y + 130 * u)} ${gx_} ${DAY_Y}C${f(gx_ + 300 * u)} ${f(DAY_Y + 130 * u)} ${f(gx_ + 250 * u)} ${f(DAY_Y - 210 * u)} ${gx_} ${DAY_Y}`)
            s += dayDo(`M${gx_ - 14} ${DAY_Y + 14}Q${gx_ - 40} ${f(DAY_Y + 60 * u)} ${f(gx_ - 96 * u)} ${f(DAY_Y + 170 * u)}M${gx_ + 14} ${DAY_Y + 14}Q${gx_ + 40} ${f(DAY_Y + 60 * u)} ${f(gx_ + 96 * u)} ${f(DAY_Y + 170 * u)}`, 36) + cham(gx_, DAY_Y, f(46 * u), '#d93a2c', 'stroke="#fffdf6" stroke-width="8"')
          }
        }
        day_(mo(h, s))
        // Các vòng rối quanh cục nút, gỡ vòng nào mất vòng ấy.
        Mk.matG.style.display = 'none'
        const VONG = ['M-160 -190C-210 -300 -40 -360 20 -290C70 -230 -40 -190 -100 -230', 'M120 -250C230 -270 240 -110 160 -80C90 -60 80 -160 140 -180', 'M-150 -70C-220 10 -60 60 0 10C40 -30 -30 -70 -90 -40']
        let v = net('M-120 -110C-60 -30 80 -40 130 -120M-130 -200C-40 -270 90 -270 130 -190M-60 -290C40 -200 60 -90 0 -20', '#8f1f16', 20)
        VONG.forEach((d, i) => { const mat = tron1((ta - 2.35 - i * 0.9) / 0.25); if (mat < 0.99) v += `<g transform="translate(0 -150) scale(${r2(1 - 0.5 * mat)}) translate(0 150)" opacity="${r2(1 - mat)}">${dayDo(d, 40)}</g>` })
        v += mat2(0, -168, 44, 30, { gx: ta > 1.6 ? 0 : -0.5, gy: 0.3 })
        if (ta < 4.5) v += [-44, 44].map((a) => net(`M${a} -168m-2 0a6 6 0 0 1 12 0a12 12 0 0 1-22 4a18 18 0 0 1 34-10`, M.muc, 6)).join('')
        v += net(keo > 0.2 ? 'M-34 -96q17 -20 34 0t34 0' : 'M-30 -100q15 16 30 0t30 0', '#5a1008', 9)
        sua1(roi, mo(h, ta < 4.55 ? theo(Mk, k, v) : ''))
        // Sau khi bung: đôi mắt thở phào nằm trên dây.
        let w = ''
        if (bung > 0.5 && no < 0.5) w += mo(tron1((ta - 4.8) / 0.2) * (1 - no), mat2(612, DAY_Y - 8, 40, 30, { gy: 0.3 }) + net(`M586 ${DAY_Y + 34}q26 24 52 0`, '#5a1008', 10))
        if (no >= 0.5) w += mat2(512, DAY_Y - 4, 19, 12, { kieu: 'vui' }) + net(`M494 ${DAY_Y + 18}q18 16 36 0`, '#5a1008', 7)
        ve(mo(h, w))
        // Tua: kéo đầu dây, rồi luồn từng vòng.
        const luon = ta > 1.6 && ta < 4.5
        if (luon) {
          const u = ((ta - 1.6) % 0.9) / 0.9, g = u * PI * 2
          const c = [NUT[0] - 120 * co - 46 * C(g), NUT[1] + 150 * co + 40 * S(g)]
          chuyen(T[1], Mm, p, 1, tron1((ta - 1.6) / 0.25), [500, 780], c); thaTua(T[0], Mm, p, -1)
        } else if (ta < 1.6) { chuyen(T[1], Mm, p, 1, tron1((ta - 0.2) / 0.35), Mm.raSan(p, [70, -10]), [tx, ty]); thaTua(T[0], Mm, p, -1) }
        else if (ta > 5.0) { for (const b of [-1, 1]) chuyen(T[(b + 1) / 2], Mm, p, b, tron1((ta - 5.0) / 0.3), Mm.raSan(p, [b * 62, -26]), Mm.raSan(p, [b * 72, -64])) }
        else { thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1) }
        let o = ''
        for (let i = 0; i < 3; i++) { const t0 = 2.35 + i * 0.9; if (ta > t0 && ta < t0 + 0.45) o += chumSao([[NUT[0] - 190, NUT[1] - 90, 36], [NUT[0] + 190, NUT[1] + 40, 30]], ta, 1, '#f2a81a') }
        // Đếm ba nấc.
        for (let i = 0; i < 3; i++) { const t0 = 2.35 + i * 0.9, xong = ta > t0; o += cham(110 + i * 84, 110, f(30 * (xong ? Math.max(1, 1.4 - (ta - t0)) : 1)), xong ? '#2fa85a' : '#fffdf6', 'stroke="#8a7a5a" stroke-width="8"') }
        if (ta > 4.55 && ta < 5.3) o += chumSao([[250, 300, 46], [770, 320, 40], [512, 200, 34], [640, 600, 30]], ta, 1, '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 绝: cầu treo đứt, hai con hai bên không còn đường sang ================= */
  const DAT_T8 = 640, BO_T = 262, BO_P = 762
  CANH.绝 = {
    lon: 1, dat: DAT_T8, D: 7.8,
    vai: { a: { ai: 'muctinh', x: 130, y: DAT_T8 + 8, lon: 2.95, them: ['mieng 0 cuoito 1.8 o 3.4 meo'] }, b: { ai: 'muctinh', x: 894, y: DAT_T8 + 8, lon: 2.95, them: ['mieng 0 cuoito 1.8 o 3.4 meo'] } },
    dien: [],
    sua(the, ta, vai) {
      ;['a', 'b'].forEach((k, i) => {
        const p = the[k], s = i ? -1 : 1; anTay(p, 'T'); anTay(p, 'P')
        const toi_ = tron1((ta - 0.4) / 1.4), lui = tron1((ta - 2.45) / 0.35)
        const x0 = i ? 894 : 130, X = x0 + s * (60 * toi_ - 60 * lui) + s * 26 * tron1((ta - 3.8) / 0.4)
        toiCho(p, vai[k].m, X, DAT_T8 + 8)
        if (ta > 0.4 && ta < 1.8) p.dy -= 8 * Math.abs(S(ta * 9))
        p.dy -= 34 * xung(ta, 2.45, 2.8)
        p.rot += s * 8 * tron1((ta - 3.8) / 0.4)
        if (ta < 1.7) { p.mat = 'vui' } else if (ta < 2.4) { p.gx = 0.9 * s; p.gy = 0.8 } else if (ta < 3.4) { p.mat = 'hoang'; p.gx = 0.8 * s; p.gy = 0.8 } else { p.mat = 'buon'; p.gx = 0.9 * s }
        p.q += 0.06 * tron1((ta - 6) / 0.8)
      })
    },
    dung(x) {
      const sau = lop(x, x.sau), cau = lop(x, x.sau), ao_ = lop(x), T = ['a', 'b'].map(() => [tay2(x), tay2(x)]), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        let s = nen('#cfe8ff') + may(512, 180, 1.0) + may(230, 300, 0.6)
        s += mien('M250 1064L330 760L440 1064ZM560 1064L700 790L790 1064Z', '#8fb0d0') + hop(-20, 960, 1044, 1064, 0, '#6f90b5')
        s += mien(`M-20 ${DAT_T8}H${BO_T}L${BO_T - 30} ${DAT_T8 + 130}L${BO_T - 8} ${DAT_T8 + 250}L${BO_T - 50} 1064H-20Z`, '#a8703f', VT) + mien(`M1044 ${DAT_T8}H${BO_P}L${BO_P + 30} ${DAT_T8 + 120}L${BO_P + 6} ${DAT_T8 + 260}L${BO_P + 52} 1064H1044Z`, '#a8703f', VT)
        s += hop(-20, DAT_T8 - 10, BO_T + 6, DAT_T8 + 34, 14, '#6cc04a', VT) + hop(BO_P - 6, DAT_T8 - 10, 1044, DAT_T8 + 34, 14, '#6cc04a', VT)
        for (const X of [BO_T - 16, BO_P + 16]) s += hop(X - 13, DAT_T8 - 130, X + 13, DAT_T8, 6, '#6b4224', VT)
        sau(mo(h, s))
        // Cầu: nguyên thì võng, đứt thì hai nửa gập xuống hai vách, mảnh giữa rơi.
        const dut = tron1((ta - 2.4) / 0.6), roi = kep((ta - 2.4) / 0.9)
        let c = ''
        const W = (BO_P - BO_T) / 2
        const van = (X, Y, g) => G(X, Y, g, 1, hop(-24, -11, 24, 11, 5, '#d8a257', 'stroke="#fffdf6" stroke-width="5"'))
        for (const [i, goc_, b] of [[0, BO_T, 1], [1, BO_P, -1]]) {
          const day_ = [], tay_ = []
          for (let j = 0; j <= 4; j++) {
            const u = j / 4, x0 = goc_ + b * W * u, y0 = DAT_T8 + 8 + 56 * S((PI / 2) * u)
            const dai = W * u, a = dut * (1.38 + 0.03 * j) + (dut >= 1 ? 0.04 * S(ta * 3 - j + i) * Math.exp(-(ta - 3) * 0.7) : 0)
            const X = tron(x0, goc_ + b * dai * C(a), dut), Y = tron(y0, DAT_T8 + 8 + dai * S(a) * 1.25, dut)
            day_.push([X, Y]); tay_.push([X - b * 4 * dut + b * 70 * S(a) * dut * 0, Y - 92 * (1 - dut) - 10])
          }
          c += net('M' + day_.map((q) => q.map(f).join(' ')).join('L'), '#8a5a30', 13)
          if (dut < 0.4) c += mo(1 - dut * 2.5, net(`M${goc_ - b * 16} ${DAT_T8 - 122}Q${f(goc_ + b * W * 0.55)} ${DAT_T8 - 40} ${f(goc_ + b * W)} ${DAT_T8 - 6}`, '#8a5a30', 11) + net(day_.slice(1, 4).map((q, j) => `M${f(q[0])} ${f(q[1])}L${f(q[0])} ${f(q[1] - 76 + j * 10)}`).join(''), '#8a5a30', 7))
          day_.forEach(([X, Y], j) => { if (j > 0) c += van(X, Y, b * dut * (78 + j * 2) + 6 * b * (1 - dut) * (j < 3 ? 1 : 0)) })
        }
        if (ta > 2.4 && roi < 1) for (let i = 0; i < 4; i++) c += van(430 + i * 56, 720 + 250 * roi * roi + i * 6, roi * (i % 2 ? 260 : -230) )
        // Dây sờn, sợi cuối.
        if (ta > 1.75 && ta < 2.4) { const k = tron1((ta - 1.75) / 0.3); c += G(512, DAT_T8 - 8, 0, k, net('M-40 0l-20 -22M-30 4l-26 14M40 0l20 -22M30 4l26 14M-8 -10l-6 -30M10 -10l8 -28', '#8a5a30', 9) + cham(0, 0, 0.1, '#8a5a30')) + net(`M490 ${DAT_T8 - 6}Q512 ${f(DAT_T8 - 6 + 6 * S(ta * 40))} 534 ${DAT_T8 - 6}`, '#d8a257', 6) }
        cau(mo(h, c))
        ao_(mo(h, theo(x.vai.a.m, the.a, aoMau('#e8862c')) + theo(x.vai.b.m, the.b, aoMau('#2a9d8f'))))
        ;['a', 'b'].forEach((k, i) => {
          const m = x.vai[k].m, p = the[k], b = i ? -1 : 1, Tn = T[i]
          const vay_ = tron1((ta - 0.45) / 0.25) * (1 - tron1((ta - 1.5) / 0.3)), voi_ = tron1((ta - 3.8) / 0.45) * (1 - tron1((ta - 6.3) / 0.6))
          const trong = b > 0 ? 1 : 0, ngoai = 1 - trong
          if (vay_ > 0.01) chuyen(Tn[trong], m, p, b, vay_, m.raSan(p, [b * 66, -40]), m.raSan(p, [b * (62 + 12 * S(ta * 14)), -100]))
          else if (voi_ > 0.01) chuyen(Tn[trong], m, p, b, voi_, m.raSan(p, [b * 70, -16]), [tron(i ? 700 : 324, i ? 650 : 374, 1) + b * 6 * S(ta * 9), 556])
          else thaTua(Tn[trong], m, p, b)
          thaTua(Tn[ngoai], m, p, -b)
        })
        let o = ''
        if (ta > 2.38 && ta < 2.9) o += chumSao([[512, DAT_T8 - 40, 70]], ta, 1 - tron1((ta - 2.6) / 0.3), '#f2a81a') + net(`M448 ${DAT_T8 - 100}l-30 -40M576 ${DAT_T8 - 100}l30 -40M512 ${DAT_T8 - 116}v-48`, '#d9261c', 16)
        // Đoạn đứt quãng giữa hai tay với: không tới được.
        if (ta > 3.9) o += mo(tron1((ta - 3.9) / 0.4) * (1 - 0.6 * tron1((ta - 6.4) / 0.8)), net('M410 556h28M470 556h28M530 556h28M590 556h28', '#d9261c', 14))
        const suong = tron1((ta - 6.0) / 1.2)
        if (suong > 0.01) for (let i = 0; i < 5; i++) o += mo(0.9 * suong, may(180 + i * 180 + 24 * S(ta + i), 1040 - 190 * suong + (i % 2) * 40, 1.05, '#eef4fc'))
        o_(mo(h, o))
      }
    },
  }
}
