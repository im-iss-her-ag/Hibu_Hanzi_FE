/* CHỮ TRỪU TƯỢNG · 49. Đồ vật, nền tảng, khuôn mẫu   (giao-viec-22.md)
   Mẻ 5: 物 品 材 基 础 址 标 符 示 范 模 法. Hàm nhỏ ở đầu chép từ tt-48d.js. */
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

  /* ================= 物: cốc, giày, ô, sách mở mắt đứng dậy chào nhau ================= */
  const BAN_V = 786
  const D_COC = 'M-72 -176L72 -176L64 -18Q62 0 44 0L-44 0Q-62 0-64 -18Z'
  const D_GIAY = 'M-96 0L96 0Q112 -6 106 -34Q100 -58 60 -62L14 -74L-14 -128Q-22 -142-40 -136Q-60 -122-84 -134Q-100 -136-102 -116L-106 -24Q-108 0-96 0Z'
  const D_O = 'M-104 -150Q-100 -262 0 -266Q100 -262 104 -150Q78 -170 52 -150Q26 -170 8 -152L8 -32Q8 0-24 0Q-54 0-54 -30Q-54 -44-42 -44Q-30 -44-30 -30Q-28 -20-18 -22Q-8 -24-8 -36L-8 -152Q-26 -170-52 -150Q-78 -170-104 -150Z'
  const D_SACH = 'M-74 -196Q-74 -204-66 -204L66 -204Q74 -204 74 -196L74 -8Q74 0 66 0L-66 0Q-74 0-74 -8Z'
  const DO_VAT = [
    ['coc49', 'Cái cốc', 176, 176, D_COC, '#4f8fd0'], ['giay49', 'Chiếc giày', 214, 140, D_GIAY, '#e2554a'],
    ['o49', 'Cái ô', 208, 266, D_O, '#9a5ab8'], ['sach49', 'Quyển sách', 148, 204, D_SACH, '#3fa05a'],
  ]
  for (const [k, ten, w, h, D, mau] of DO_VAT) NHAN_VAT[k] = vat(ten, w, h, D, { x: 0, y: -h / 2, to: 0 }, () => [], { mau: { mau } })
  const D_BAN = 'M-500 0L500 0Q512 0 512 14L512 46Q512 58 500 58L450 58L436 250L396 250L382 58L-382 58L-396 250L-436 250L-450 58L-500 58Q-512 58-512 46L-512 14Q-512 0-500 0Z'
  NHAN_VAT.matban49 = vat('Mặt bàn', 1024, 250, D_BAN, { x: 0, y: -100, to: 0 }, () => [], { mau: { mau: '#b9783f' } })
  const O_X = [150, 392, 636, 868], MO_MAT = [0.8, 1.5, 2.2, 2.9]
  /** Hoa văn đè lên từng món (toạ độ riêng). */
  const VE_VAT = [
    net('M70 -140Q122 -136 116 -92Q108 -52 66 -56', '#fffdf6', 36) + net('M70 -140Q122 -136 116 -92Q108 -52 66 -56', '#4f8fd0', 22) + `<ellipse cx="0" cy="-176" rx="72" ry="15" fill="#7a4a2a" stroke="#fffdf6" stroke-width="7"/>` + net('M-60 -44L60 -44', '#fffdf6', 14),
    net('M-104 -18L106 -18', '#fffdf6', 22) + net('M4 -88L40 -68M-6 -108L30 -90', '#fffdf6', 12) + net('M-92 -116Q-66 -104-34 -116', '#a8322a', 11),
    net('M0 -264L0 -284', '#6d3f88', 14) + net('M-52 -152Q-44 -232 0 -264Q44 -232 52 -152', '#b57fd0', 8),
    net('M-48 -200L-48 -4', '#2c7a42', 12) + hop(-18, -62, 52, -30, 8, '#ffd23c') + net('M-64 -14L68 -14', '#fffdf6', 12),
  ]
  const MAT_VAT = [[0, -112, 30, 21], [-48, -60, 24, 18], [0, -202, 34, 20], [8, -128, 28, 21]]
  CANH.物 = {
    lon: 1, dat: 1000, D: 8,
    vai: { muc: { ai: 'muctinh', x: 1190, y: 800, lon: 5.6, rieng: 1, them: ['mieng 0 ngang 6.6 meo 7.45 o'] }, ban: { ai: 'matban49', x: 512, y: BAN_V, lon: 1 }, coc: { ai: 'coc49', x: O_X[0], y: BAN_V, lon: 1 }, giay: { ai: 'giay49', x: O_X[1], y: BAN_V, lon: 1 }, o: { ai: 'o49', x: O_X[2], y: BAN_V, lon: 1 }, sach: { ai: 'sach49', x: O_X[3], y: BAN_V, lon: 1 } },
    dien: [],
    sua(the, ta, vai) {
      the.ban.dat = 0
      ;['coc', 'giay', 'o', 'sach'].forEach((k, i) => {
        const p = the[k], [, , w, h] = DO_VAT[i], m = vai[k].m, t0 = MO_MAT[i]
        p.dat = 0
        // Nằm (0) hay đứng (1): đứng dậy lúc mở mắt, nghe tiếng chân thì nằm xuống.
        const dung = Math.min(nay((ta - t0 - 0.12) / 0.45), 1.06) * (1 - tron1((ta - 5.66 - i * 0.02) / 0.18))
        const nam = 1 - dung
        if (i === 1) { p.q += 0.3 * kep(nam, 0, 1); toiCho(p, m, O_X[i], BAN_V) }
        else { const huong = i === 3 ? -1 : 1; p.rot = 90 * huong * kep(nam, -0.08, 1); toiCho(p, m, O_X[i] - huong * (h / 2) * kep(nam, 0, 1), BAN_V - (w / 2) * (i === 2 ? 0.86 : 1) * kep(nam, 0, 1)) }
        p.dy -= 40 * S(PI * kep((ta - t0 - 0.1) / 0.45))
        // Chào nhau: từng đôi cúi về phía nhau, rồi cụng đầu.
        const doi_ = i % 2 ? -1 : 1
        const cui = S(PI * kep((ta - 3.6) / 0.5)) + S(PI * kep((ta - 4.2) / 0.5)), cung_ = S(PI * kep((ta - 4.8) / 0.6))
        p.rot += doi_ * (13 * cui + 10 * cung_) * dung
        p.dx += doi_ * 14 * cung_
        p.dy -= 26 * S(PI * kep((ta - 4.8) / 0.6))
      })
      const u = the.muc, X = moc(ta, [[5.75, 1210], [6.8, 512]])
      u.hien = ta > 5.75 ? 1 : 0.001; anTay(u, 'T'); anTay(u, 'P'); u.dat = 0
      toiCho(u, vai.muc.m, X, 800)
      if (ta > 5.75 && ta < 6.8) chanChay(u, ta * 2.2, 1)
      if (ta > 6.8) { u.gx = ta < 7.25 ? -0.9 : 0.95; u.gy = 0.6; u.mat = ta > 7.45 ? 'lo' : 'gian' } else u.gx = -0.8
    },
    dung(x) {
      const V = ['coc', 'giay', 'o', 'sach'], Mu = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x, x.sau), tay2(x, x.sau)], tren = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        sau(mo(h, nen('#fde6c8') + may(820, 190, 0.7) + hop(90, 130, 360, 400, 14, '#bfe0f0', 'stroke="#c08a5a" stroke-width="18"') + net('M225 134L225 396M94 265L356 265', '#c08a5a', 11) + gach(1000, '#d9a878', '#a8764e')))
        let s = '', t = ''
        V.forEach((k, i) => {
          const p = the[k], m = x.vai[k].m, [mx, my, dx, r] = MAT_VAT[i]
          let d = VE_VAT[i]
          const mo_ = i === 0 && ta > 7.3 ? 1 : (ta < 5.66 ? nay((ta - MO_MAT[i]) / 0.25) : 1 - tron1((ta - 5.66) / 0.1))
          if (i === 0 && ta > 7.3) d += G(mx + dx, my, 0, nay((ta - 7.3) / 0.25), mat2(-r * 0.001, 0, 0, r, { gx: 1 }) )
          else if (mo_ > 0.03) d += G(mx, my, 0, mo_, mat2(0, 0, dx, r, { gx: i % 2 ? -0.6 : 0.6, kieu: ta > 4.85 && ta < 5.45 ? 'vui' : 'tron' }) + (i === 1 ? '' : net(`M-14 ${r + 14}Q0 ${r + 28} 14 ${r + 14}`, M.muc, 8)))
          s += theo(m, p, d)
          if (ta > MO_MAT[i] && ta < MO_MAT[i] + 0.5) { const [a, b] = m.raSan(p, [0, -DO_VAT[i][3] - 34]); t += G(a, b, 0, nay((ta - MO_MAT[i]) / 0.25), net('M-44 6L-70-14M0-8L0-42M44 6L70-14', '#f2a81a', 13)) }
        })
        ve(mo(h, s))
        const u = the.muc
        thaTua(T[0], Mu, u, -1, u.hien > 0.5 ? 1 : 0); thaTua(T[1], Mu, u, 1, u.hien > 0.5 ? 1 : 0)
        if (ta > 4.95 && ta < 5.45) t += chumSao([[271, 520, 34], [752, 500, 34]], ta, 1, '#f2a81a')
        // Tiếng chân mực đi tới.
        if (ta > 5.35 && ta < 5.82) for (let i = 0; i < 3; i++) { const u_ = (ta - 5.35 - i * 0.1) / 0.27; if (u_ > 0 && u_ < 1) t += mo(Math.min(1, (1 - u_) * 2.5), net(`M${992 - i * 16} ${420 + i * 70}q-44 30 0 64M${950 - i * 16} ${400 + i * 70}q-72 52 0 104`, '#c9542e', 13)) }
        if (ta > 6.9 && ta < 7.3) t += net('M562 392q26-34 52-16q16 28-20 42v18', M.muc, 14) + cham(594, 472, 9, M.muc)
        tren(mo(h, t))
      }
    },
  }

  /* ================= 品: ba món trong ba ô trưng bày xếp đúng dáng chữ 品 ================= */
  const D_TU = 'M-132 -296L132 -296Q152 -296 152 -276L152 -20Q152 0 132 0L-132 0Q-152 0-152 -20L-152 -276Q-152 -296-132 -296Z'
  NHAN_VAT.otrung49 = vat('Ô trưng bày', 304, 296, D_TU, { x: 0, y: -150, to: 0 }, () => [], { mau: { mau: '#8a5a3a' } })
  const O_PHAM = [[462, 440, 0.6], [298, 782, 1.2], [628, 782, 1.8]]
  const MON_PHAM = [
    // Ấm trà.
    net('M52 -120Q112 -118 100 -70Q90 -40 50 -50', '#fffdf6', 34) + net('M52 -120Q112 -118 100 -70Q90 -40 50 -50', '#d9694a', 20) + mien('M-52 -70Q-96 -84-106 -132L-82 -138Q-70 -104-46 -102Z', '#d9694a', VT) + mien('M-68 -84Q-68 -152 0 -152Q68 -152 68 -84Q68 -24 0 -24Q-68 -24-68 -84Z', '#d9694a', VT) + mien('M-40 -148Q0 -176 40 -148Z', '#a8482f', VT) + cham(0, -170, 13, '#ffc61f', 'stroke="#fffdf6" stroke-width="5"') + mat2(0, -96, 26, 17) + net('M-12 -64Q0 -52 12 -64', M.muc, 8),
    // Bình gốm.
    mien('M-32 -190L32 -190L26 -164Q26 -148 46 -132Q76 -108 72 -72Q66 -22 36 -20L-36 -20Q-66 -22-72 -72Q-76 -108-46 -132Q-26 -148-26 -164Z', '#3f7fc4', VT) + net('M-70 -66Q0 -46 70 -66M-60 -44Q0 -28 60 -44', '#fffdf6', 10) + mat2(0, -104, 25, 17) + net('M-11 -80Q0 -70 11 -80', M.muc, 7),
    // Ngọc.
    mien('M-44 -166L44 -166L82 -114L0 -22L-82 -114Z', '#3fbf8f', VT) + net('M-80 -114L80 -114M-44 -164L-28 -114L0 -28L28 -114L44 -164', '#bff0d8', 8) + mat2(0, -112, 26, 17) + net('M-11 -84Q0 -72 11 -84', M.muc, 7),
  ]
  CANH.品 = {
    lon: 1, dat: 1000, D: 7.6,
    vai: { a: { ai: 'otrung49', x: 462, y: 440, lon: 1 }, b: { ai: 'otrung49', x: 298, y: 782, lon: 1 }, c: { ai: 'otrung49', x: 628, y: 782, lon: 1 }, muc: { ai: 'muctinh', x: 890, y: 1000, lon: 2.8, rieng: 1, them: ['mieng 0 o 6.2 cuoi'] } },
    dien: [],
    sua(the, ta, vai) {
      ;['a', 'b', 'c'].forEach((k, i) => {
        const p = the[k], t0 = O_PHAM[i][2]
        p.dat = 0
        p.dy -= 54 * (1 - tron1((ta - t0 + 0.25) / 0.25)); p.q += 0.09 * rung(ta, t0, 26, 9)
      })
      const u = the.muc, vao = tron1((ta - 5.2) / 0.45)
      u.hien = ta > 5.2 ? 1 : 0.001; anTay(u, 'T'); anTay(u, 'P')
      toiCho(u, vai.muc.m, tron(1150, 890, vao), 1000)
      if (ta > 5.2 && ta < 5.65) chanChay(u, ta * 2.6, 1)
      u.gx = -0.9; u.gy = -0.8
      for (const t0 of [6.3, 6.85]) { const g = S(PI * kep((ta - t0) / 0.4)); u.dy += 7 * g; u.q += 0.05 * g }
      if (ta > 6.3) u.mat = 'vui'
    },
    dung(x) {
      const Ms = [x.vai.a.m, x.vai.b.m, x.vai.c.m], Mu = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], kinh_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        sau(mo(h, nen('#e8e0f4') + gach(1000, '#c8bcdc', '#9d8fb8')))
        let s = ''
        ;['a', 'b', 'c'].forEach((k, i) => {
          const p = the[k], m = Ms[i]
          const den_ = tron1((ta - 2.6 - i * 0.16) / 0.2)
          let d = hop(-130, -274, 130, -22, 8, pha('#2e6a66', '#4a9a8e', den_))
          // Đèn rọi: chụp đèn ở nóc ô, một quầng nón xuống món hàng.
          d += mo(den_, `<path d="M-30 -250L30 -250L104 -22L-104 -22Z" fill="#fff2a8" opacity="0.5"/>`) + mien('M-34 -274L34 -274L44 -246L-44 -246Z', '#4a453c', VT) + cham(0, -244, 11, den_ > 0.5 ? '#ffe14a' : '#8f8a80')
          d += hop(-118, -34, 118, -18, 6, '#c99a5a')
          const q = kep((ta - 3.6 - i * 0.6) / 0.6), hep = q > 0 && q < 1 ? C(q * PI * 2) : 1
          d += `<g transform="translate(0 -12) scale(${r2(Math.abs(hep) < 0.12 ? 0.12 : hep)} 1)">${MON_PHAM[i]}</g>`
          s += theo(m, p, d)
          const nhay = (ta - 3.6 - i * 0.6) / 0.6
          if (nhay > 0 && nhay < 1) s += vienDo(m, p, D_TU, S(nhay * PI * 3) > -0.3 ? 1 : 0.2, 22)
          const cop = ta - O_PHAM[i][2]
          if (cop > 0 && cop < 0.25) { const [a, b] = m.raSan(p, [0, 0]); s += net(`M${a - 160} ${b - 6}l-34 14M${a + 160} ${b - 6}l34 14`, '#8a7aa8', 12) }
        })
        ve(mo(h, s))
        const u = the.muc, co = u.hien > 0.5 ? 1 : 0
        const LX = 700 + 5 * S(ta * 2.6), LY = 752 + 6 * S(ta * 3.4), nang = tron1((ta - 5.55) / 0.3)
        if (co && nang > 0.01) chuyen(T[0], Mu, u, -1, nang, [764, 958], [LX + 34, LY + 80]); else thaTua(T[0], Mu, u, -1, co)
        thaTua(T[1], Mu, u, 1, co)
        kinh_(mo(h * (co ? nang : 0), net(`M${f(LX + 18)} ${f(LY + 40)}L${f(LX + 42)} ${f(LY + 96)}`, '#fffdf6', 34) + net(`M${f(LX + 18)} ${f(LY + 40)}L${f(LX + 42)} ${f(LY + 96)}`, '#8a5a3a', 22) + cham(f(LX), f(LY), 56, '#cfeaff', 'stroke="#fffdf6" stroke-width="24" fill-opacity="0.55"') + cham(f(LX), f(LY), 56, 'none', 'stroke="#f2b632" stroke-width="14"') + cuon(LX + 36, LY + 82, -22, Mu, 1.1)))
      }
    },
  }

  /* ================= 材: bốn đống vật liệu chờ được dùng, mỗi đống góp một miếng dựng nhà ================= */
  const D_GO = 'M0 -196C32 -196 58 -170 58 -138Q58 -124 52 -114C88 -122 118 -92 118 -58C118 -26 92 0 60 0Q26 0 0 -24Q-26 0-60 0C-92 0-118 -26-118 -58C-118 -92-88 -122-52 -114Q-58 -124-58 -138C-58 -170-32 -196 0 -196Z'
  const D_GACH = 'M-104 -178L104 -178Q112 -178 112 -170L112 -8Q112 0 104 0L-104 0Q-112 0-112 -8L-112 -170Q-112 -178-104 -178Z'
  const D_SAT = 'M-112 -180L112 -180L112 -136L34 -136L34 -44L112 -44L112 0L-112 0L-112 -44L-34 -44L-34 -136L-112 -136Z'
  const D_XI = 'M-108 -12Q-100 -48-108 -84Q-60 -96-64 -96Q-100 -116-92 -188Q0 -204 92 -188Q100 -116 64 -96Q60 -96 108 -84Q100 -48 108 -12Q0 6-108 -12Z'
  const DONG = [['dgo49', 'Đống gỗ', 236, 196, D_GO, '#c4813f'], ['dgach49', 'Đống gạch', 224, 178, D_GACH, '#d9644a'], ['dsat49', 'Đống sắt', 224, 180, D_SAT, '#6f879c'], ['dxi49', 'Bao xi măng', 216, 196, D_XI, '#b9ae96']]
  for (const [k, ten, w, h, D, mau] of DONG) NHAN_VAT[k] = vat(ten, w, h, D, { x: 0, y: -h / 2, to: 0 }, () => [], { mau: { mau } })
  const DX = [136, 388, 636, 884], DY = 940, NHAY_D = [0.8, 1.6, 2.4, 3.2]
  const vongGo = (x, y) => cham(x, y, 40, '#f0c58a', 'stroke="#8a5a2a" stroke-width="8"') + cham(x, y, 19, 'none', 'stroke="#8a5a2a" stroke-width="6"')
  const VE_DONG = [
    vongGo(0, -138) + vongGo(-60, -58) + vongGo(60, -58) + mat2(0, -144, 19, 14) + net('M-9 -120Q0 -111 9 -120', M.muc, 6),
    net('M-112 -134L112 -134M-112 -90L112 -90M-112 -46L112 -46M-40 -178L-40 -134M40 -178L40 -134M-72 -134L-72 -90M0 -134L0 -90M72 -134L72 -90M-40 -46L-40 0M40 -46L40 0', '#fbe3c8', 8) + hop(-52, -84, 52, -50, 6, '#d9644a') + mat2(0, -82, 30, 19) + net('M-13 -56Q0 -45 13 -56', M.muc, 7),
    net('M-108 -138L108 -138M-108 -44L108 -44M-30 -132L-30 -50', '#a9bccd', 9) + mat2(0, -160, 30, 17) + net('M-12 -20Q0 -10 12 -20', M.muc, 7),
    net('M-86 -104Q0 -92 86 -104M-92 -172Q0 -186 92 -172', '#8f856f', 9) + hop(-56, -70, 56, -22, 8, '#3f7fc4', 'stroke="#fffdf6" stroke-width="6"') + mat2(0, -142, 28, 19) + net('M-12 -116Q0 -106 12 -116', M.muc, 7),
  ]
  /** Khung nhà ghép từ bốn thứ: [giây, từ đống, tới x, tới y, hình]. */
  const MIENG_NHA = [
    [5.0, 3, 360, 716, hop(-175, -24, 175, 24, 10, '#b9ae96', VT)],
    [5.45, 1, 360, 606, hop(-145, -86, 145, 86, 6, '#d9644a', VT) + net('M-145 -30L145 -30M-145 28L145 28M-70 -86L-70 -30M70 -86L70 -30M0 -30L0 28M-100 28L-100 86M100 28L100 86', '#fbe3c8', 7) + hop(-42, -22, 42, 86, 8, '#5a3a2a', 'stroke="#fffdf6" stroke-width="7"')],
    [5.9, 0, 360, 502, hop(-168, -20, 168, 20, 8, '#c4813f', VT) + net('M-150 0L150 0', '#8a5a2a', 6)],
    [6.35, 2, 360, 420, mien('M-180 66L0 -66L180 66Z', '#a9bac8', VT) + net('M-180 62L0 -66L180 62', '#fffdf6', 54) + net('M-180 62L0 -66L180 62', '#6f879c', 36) + net('M0 -66L0 60', '#6f879c', 20)],
  ]
  CANH.材 = {
    lon: 1, dat: DY, D: 8,
    vai: { muc: { ai: 'muctinh', x: 500, y: 706, lon: 3.6, them: ['mieng 0 cuoi 4.0 o 4.6 cuoito'] }, go: { ai: 'dgo49', x: DX[0], y: DY, lon: 1 }, gach: { ai: 'dgach49', x: DX[1], y: DY, lon: 1 }, sat: { ai: 'dsat49', x: DX[2], y: DY, lon: 1 }, xi: { ai: 'dxi49', x: DX[3], y: DY, lon: 1 } },
    dien: [],
    sua(the, ta, vai) {
      ;['go', 'gach', 'sat', 'xi'].forEach((k, i) => {
        const p = the[k], u = kep((ta - NHAY_D[i]) / 0.6)
        p.q += 0.14 * S(u * PI * 2) * (1 - u); p.dy -= 34 * S(PI * kep((ta - NHAY_D[i] - 0.15) / 0.35))
      })
      const u = the.muc; anTay(u, 'T'); anTay(u, 'P')
      const sang = tron1((ta - 4.55) / 0.4)
      toiCho(u, vai.muc.m, tron(500, 724, sang), 706)
      if (ta > 4.55 && ta < 4.95) chanChay(u, ta * 2.6, 1)
      if (ta < 4.0) { u.gx = moc(ta, [[0.7, 0], [0.9, -0.9], [1.7, -0.5], [2.5, 0.5], [3.3, 0.9], [3.95, 0]]); u.gy = 0.8 } else if (ta > 5) { u.gx = -0.9; u.mat = 'vui' }
    },
    dung(x) {
      const V = ['go', 'gach', 'sat', 'xi'], Mu = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), nha = lop(x), T = [tay2(x), tay2(x)], giay_ = lop(x), ve2 = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        sau(mo(h, nen('#cfeafc') + may(190, 170, 0.8) + may(830, 260, 0.6) + hop(-20, 640, 1044, 1044, 0, '#dcbc8c') + net('M-20 640L1044 640', '#a8844e', 10) + net('M40 690l60 0M230 720l40 0M900 690l70 0M70 985l80 0M500 990l70 0M800 988l60 0', '#c3a06a', 10)))
        let s = ''
        V.forEach((k, i) => {
          const p = the[k], m = x.vai[k].m
          s += theo(m, p, VE_DONG[i])
          const u = (ta - NHAY_D[i]) / 0.65
          if (u > 0 && u < 1) s += vienDo(m, p, DONG[i][4], S(u * PI * 3) > -0.3 ? 1 : 0.2)
        })
        ve(mo(h, s))
        // Ghép khung nhà.
        let n = ''
        for (const [t0, tu, X, Y, hinh] of MIENG_NHA) {
          const u = tron1((ta - t0) / 0.45)
          if (ta < t0) continue
          const a = DX[tu], b = DY - 120
          n += G(tron(a, X, u), tron(b, Y, u) - 190 * S(PI * u), (tu % 2 ? 24 : -24) * S(PI * u), tron(0.5, 1, u), hinh)
          const no_ = ta - t0 - 0.45
          if (no_ > 0 && no_ < 0.3) n += chumSao([[X - 190, Y - 20, 30], [X + 190, Y + 10, 30]], ta, 1, '#f2a81a')
        }
        nha(mo(h, n))
        const u = the.muc
        // Bản vẽ ngôi nhà.
        const mo_ = nay((ta - 3.9) / 0.4), [hx, hy] = Mu.raSan(u, [52, -46])
        if (mo_ > 0.02) chuyen(T[1], Mu, u, 1, tron1((ta - 3.75) / 0.25), Mu.raSan(u, [50, -14]), [hx - 40, hy + 62]); else thaTua(T[1], Mu, u, 1)
        thaTua(T[0], Mu, u, -1)
        giay_(mo(h, G(hx + 20, hy - 6, 6, mo_ * 0.86, hop(-108, -84, 108, 84, 10, '#2f6fb0', VT) + net('M-52 56L-52 -8L0 -52L52 -8L52 56ZM-16 56L-16 16L16 16L16 56', '#fffdf6', 9)) + (mo_ > 0.5 ? cuon(hx - 40, hy + 64, 40, Mu) : '')))
        let o = ''
        if (ta > 6.9) o += chumSao([[150, 380, 34], [560, 360, 42], [360, 290, 28]], ta, tron1((ta - 6.9) / 0.3), '#f2a81a')
        ve2(mo(h, o))
      }
    },
  }

  /* ================= 基: đổ nền bê tông, nhà hạ xuống đứng vững ================= */
  const MAT_DAT = 650, DAY_KHUON = 960, NHA_X = 560
  NHAN_VAT.khuon49 = vat('Khuôn gỗ', 510, 314, 'M-256 -314L-226 -314L-226 -28L226 -28L226 -314L256 -314L256 0L-256 0Z', { x: 0, y: -150, to: 0 }, () => [], { mau: { mau: '#d8a257' } })
  const D_NEN = 'M-224 -298L224 -298L224 -28L-224 -28Z'
  const NHA49 = hop(-168, -200, 168, 0, 8, '#ffd9a0', VT) + hop(-44, -112, 44, 0, 10, '#8a5a3a', 'stroke="#fffdf6" stroke-width="7"') + cham(22, -56, 8, '#ffc61f') + [-106, 106].map((X) => hop(X - 36, -150, X + 36, -78, 8, '#8fc3d8', 'stroke="#fffdf6" stroke-width="7"') + net(`M${X} -146L${X} -82M${X - 32} -114L${X + 32} -114`, '#fffdf6', 6)).join('') + mien('M-206 -188L0 -306L206 -188Z', '#c9483a', VT) + hop(96, -300, 138, -250, 4, '#8a5a3a', VT)
  CANH.基 = {
    lon: 1, dat: MAT_DAT, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 136, y: MAT_DAT, lon: 2.4, them: ['mieng 0 cuoi 2.9 o 3.4 cuoi 3.8 cuoito 5.1 cuoi'] }, khuon: { ai: 'khuon49', x: NHA_X, y: DAY_KHUON, lon: 1 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); the.khuon.dat = 0
      // Nhảy lên mái, nhún hai cái, nhảy về.
      const len_ = tron1((ta - 3.7) / 0.45), ve_ = tron1((ta - 4.95) / 0.4)
      const X = tron(tron(136, NHA_X, len_), 136, ve_), Y = tron(tron(MAT_DAT, 350, len_), MAT_DAT, ve_)
      toiCho(p, vai.muc.m, X, Y - 130 * S(PI * len_) * (ta < 4.3 ? 1 : 0) - 120 * S(PI * ve_) * (ta > 4.9 ? 1 : 0))
      for (const t0 of [4.15, 4.55]) { const u = (ta - t0) / 0.4; if (u > 0 && u < 1) { p.dy -= 12 * S(PI * u); p.q -= 0.05 * S(PI * u) } }
      p.q += 0.14 * (xung(ta, 4.1, 4.22) + xung(ta, 4.53, 4.66) + xung(ta, 4.93, 5.03))
      p.dat = len_ > 0.02 && ve_ < 0.98 ? 0 : 1
      if (ta < 2.1) { p.gx = 0.9; p.gy = 0.5 } else if (ta < 3.6) { p.gx = 0.9; p.gy = ta < 3.0 ? -0.5 : 0.2 } else if (ta > 5.4) { p.gx = 0.8; p.mat = ta > 5.9 ? 'vui' : null } else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mk = x.vai.khuon.m, sau = lop(x, x.sau), be = lop(x), nha = lop(x, x.sau), T = [tay2(x), tay2(x)], xo_ = lop(x), ve = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, k = the.khuon
        const bao = tron1((ta - 4.9) / 0.35) * (1 - tron1((ta - 6.5) / 0.5))
        let s = nen(pha('#cfeafc', '#9fb4c4', bao)) + may(170, 150, 0.85, pha('#fffdf6', '#8d99a6', bao)) + may(850, 110, 0.7, pha('#fffdf6', '#7f8b98', bao))
        if (bao > 0.02) {
          for (let i = 0; i < 26; i++) { const u = (ta * 1.7 + i * 0.137) % 1, a = ((i * 167) % 1060) - 10, b = 60 + 560 * u; s += mo(bao, net(`M${f(a)} ${f(b)}l-22 46`, '#5f86b0', 9)) }
          s += mo(bao, net([190, 300, 430].map((Y, i) => { const a = 800 - ((ta * 620 + i * 260) % 900); return `M${f(a)} ${Y}q70 -26 140 0t130 0` }).join(''), '#fffdf6', 11))
        }
        s += hop(-20, MAT_DAT, 1044, 760, 0, '#c2915e') + hop(-20, 760, 1044, 900, 0, '#a9774b') + hop(-20, 900, 1044, 1044, 0, '#8d613d') + net(`M-20 ${MAT_DAT}L306 ${MAT_DAT}M814 ${MAT_DAT}L1044 ${MAT_DAT}`, '#6f9a3c', 22)
        s += [[80, 720, 14], [200, 830, 20], [900, 730, 17], [950, 860, 12], [120, 950, 15], [880, 980, 19]].map(([a, b, r]) => cham(a, b, r, '#d8b58a')).join('')
        s += hop(NHA_X - 256, MAT_DAT - 4, NHA_X + 256, DAY_KHUON + 4, 6, '#5f3f28')
        sau(mo(h, s))
        // Bê tông dâng trong khuôn.
        const muc_ = moc(ta, [[0.7, 0], [1.1, 0.3], [1.55, 0.66], [2.0, 1]]), cung = tron1((ta - 2.1) / 0.3), gong = S(PI * kep((ta - 5.9) / 0.6))
        let b = ''
        if (muc_ > 0.01) {
          const tren = -28 - 270 * muc_, song_ = cung < 1 ? 9 * (1 - cung) * S(ta * 11) : 0, no_ = 6 * gong
          b += mien(cung >= 1 ? `M${-224 - no_} -298Q0 ${-298 - 2 * no_} ${224 + no_} -298L${224 + no_} -28L${-224 - no_} -28Z` : `M-224 ${f(tren + song_)}Q-110 ${f(tren - song_ * 2)} 0 ${f(tren)}Q110 ${f(tren + song_ * 2)} 224 ${f(tren - song_)}L224 -28L-224 -28Z`, pha('#8f989e', '#c6cbcd', cung), 'stroke="#fffdf6" stroke-width="6"')
        }
        if (cung > 0.5) b += net('M-190 -262L-120 -262M130 -66L190 -66M-186 -70L-160 -70', '#a9afb2', 11)
        const mo_ = nay((ta - 2.35) / 0.3)
        if (mo_ > 0.02) b += G(0, -176, 0, mo_, mat2(0, 0, 66, 34, { gy: ta > 2.9 && ta < 3.6 ? -0.8 : 0, kieu: ta > 5.9 ? 'vui' : ta > 3.0 && ta < 3.25 ? 'nham' : chop(ta, 0.7) }) + (ta > 5.9 ? mien('M-44 46Q0 100 44 46Z', M.muc) : net(ta > 5.0 ? 'M-34 62L34 62' : 'M-30 54Q0 80 30 54', M.muc, 12)))
        be(mo(h, theo(Mk, k, b)) + (ta > 2.4 && ta < 3.0 ? vienDo(Mk, k, D_NEN, S((ta - 2.4) / 0.6 * PI * 3) > -0.3 ? 1 : 0.2, 24) : ''))
        // Ngôi nhà hạ xuống.
        const ha = kep((ta - 2.65) / 0.4), Y = tron(-60, MAT_DAT - 6, ha * ha), dap = rung(ta, 3.05, 24, 9)
        nha(ta > 2.65 ? mo(h, `<g transform="translate(${NHA_X} ${f(Y)}) scale(${r2(1 + 0.05 * dap)} ${r2(1 - 0.07 * dap)})">${NHA49}</g>`) : '')
        // Xô đổ bê tông.
        const xo = tron1((ta - 0.35) / 0.25) * (1 - tron1((ta - 2.05) / 0.3)), do_ = tron1((ta - 0.6) / 0.25) * (1 - tron1((ta - 1.95) / 0.15))
        const [hx, hy] = Mm.raSan(p, [58, -52])
        if (xo > 0.02 && ta < 2.4) chuyen(T[1], Mm, p, 1, xo, Mm.raSan(p, [52, -18]), [hx, hy]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let o = ''
        if (xo > 0.02) {
          const g = 108 * do_, BX = hx + 62, BY = hy - 14, mx = BX + 76 * C(rad(g - 62)), my = BY + 76 * S(rad(g - 62))
          if (do_ > 0.6 && muc_ < 1) o += net(`M${f(mx)} ${f(my)}Q${f(mx + 74)} ${f(my + 30)} ${f(mx + 80)} ${f(DAY_KHUON - 40 - 270 * muc_)}`, '#8f989e', 36 + 4 * S(ta * 23))
          o += G(BX, BY, g, 1, net('M-46 -44Q0 -112 46 -44', M.muc, 9) + mien('M-54 -46L54 -46L40 54L-40 54Z', '#3f7fc4', VT) + hop(-60, -58, 60, -40, 8, '#2b5a94', 'stroke="#fffdf6" stroke-width="5"')) + cuon(hx + 4, hy - 4, 60, Mm)
        }
        xo_(mo(h * xo, o))
        let c = ''
        if (ta > 3.05 && ta < 3.4) { const u = (ta - 3.05) / 0.35; c += [-1, 1].map((s_) => [0, 1, 2].map((i) => cham(f(NHA_X + s_ * (190 + i * 40 + 60 * u)), f(MAT_DAT - 20 - i * 14), f((26 - i * 5) * (1 - u)), '#e8d3b0')).join('')).join('') }
        if (ta > 6.2) c += chumSao([[244, 700, 34], [890, 700, 40], [870, 560, 26]], ta, tron1((ta - 6.2) / 0.3), '#f2a81a')
        ve(mo(h, c))
      }
    },
  }

  /* ================= 础: kê đá tảng dưới chân cột ================= */
  const NEN_C = 908, CX = 570, DA_H = 96
  const D_COT = 'M-66 -520L66 -520L66 -486L56 -480L62 -10Q62 0 52 0L-52 0Q-62 0-62 -10L-56 -480L-66 -486Z'
  const D_TANG = 'M-124 -90Q-124 -96-112 -96L112 -96Q124 -96 124 -90C140 -70 142 -28 122 -8Q116 0 104 0L-104 0Q-116 0-122 -8C-142 -28-140 -70-124 -90Z'
  NHAN_VAT.cot49 = vat('Cột gỗ', 132, 520, D_COT, { x: 0, y: -360, to: 0 }, () => [], { mau: { mau: '#c4382c' } })
  NHAN_VAT.tang49 = vat('Đá tảng', 278, 96, D_TANG, { x: 0, y: -48, to: 0 }, () => [], { mau: { mau: '#9aa3a8' } })
  CANH.础 = {
    lon: 1, dat: NEN_C, D: 7.8,
    vai: { cot: { ai: 'cot49', x: CX, y: NEN_C, lon: 1 }, tang: { ai: 'tang49', x: 318, y: NEN_C, lon: 1 }, muc: { ai: 'muctinh', x: 112, y: NEN_C, lon: 3.2, them: ['mieng 0 cuoi 0.8 o 1.9 bi 3.5 cuoi 3.75 cuoito 5.7 cuoi'] } },
    dien: [],
    sua(the, ta, vai) {
      const c = the.cot, d = the.tang, p = the.muc; anTay(p, 'T'); anTay(p, 'P'); c.dat = 0
      const lun = tron1((ta - 0.6) / 0.9), kich = tron1((ta - 2.05) / 0.45), ha = tron1((ta - 3.35) / 0.2)
      const chan = tron(tron(NEN_C + 58 * lun, NEN_C - DA_H - 26, kich), NEN_C - DA_H, ha)
      toiCho(c, vai.cot.m, CX + 26 * lun * (1 - kich), chan)
      c.rot = 13 * lun * (1 - kich) + 2.2 * S(ta * 19) * xung(ta, 0.7, 2.0)
      c.q += 0.05 * rung(ta, 3.5, 24, 8) + 0.03 * rung(ta, 4.85, 24, 9)
      const day = tron1((ta - 2.65) / 0.65)
      toiCho(d, vai.tang.m, tron(318, CX, day), NEN_C)
      d.hien = ta > 2.62 && ta < 3.3 ? 0.001 : 1; d.dat = d.hien > 0.5 ? 1 : 0
      const tua_ = tron1((ta - 5.5) / 0.4)
      toiCho(p, vai.muc.m, tron(112 + 150 * day * (1 - tron1((ta - 3.4) / 0.3)), 380, tua_), NEN_C)
      if ((ta > 2.65 && ta < 3.3) || (ta > 5.5 && ta < 5.9)) chanChay(p, ta * 2.4, 1)
      p.rot = 11 * tron1((ta - 5.9) / 0.3); p.gx = 0.9; p.gy = ta > 4.4 && ta < 5.4 ? -0.9 : 0
      if (ta > 1.0 && ta < 1.9) { p.mat = 'lo'; p.gy = -0.6 }
      if (ta > 5.9) p.mat = 'vui'
    },
    dung(x) {
      const Mc = x.vai.cot.m, Md = x.vai.tang.m, Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], truoc = lop(x), mai = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), c = the.cot, d = the.tang, p = the.muc
        sau(mo(h, nen('#fdeccb') + may(180, 190, 0.75) + gach(NEN_C, '#c99a6a', '#8f6a44')))
        const hoang = ta > 0.85 && ta < 2.45, da = ta > 3.55
        // Mặt cột.
        let s = theo(Mc, c, net('M-56 -470L56 -470M-58 -40L58 -40', '#f2b632', 16) + mat2(0, -356, 27, hoang ? 24 : 19, { gx: hoang ? 0 : -0.6, gy: hoang ? 0.3 : 0, kieu: ta > 5.9 ? 'vui' : hoang ? 'tron' : chop(ta, 0.9) }) + (hoang ? `<ellipse cx="0" cy="-308" rx="15" ry="19" fill="${M.muc}"/>` : net(ta > 3.6 ? 'M-24 -318Q0 -296 24 -318' : 'M-18 -312L18 -312', M.muc, 9)))
        // Mặt đá.
        if (d.hien > 0.5) {
          let t = net('M-108 -80Q0 -68 108 -80', '#c3cacd', 9)
          if (da) t += G(0, -44, 0, nay((ta - 3.55) / 0.3), mat2(0, -2, 40, 17, { gy: -0.3, kieu: ta > 5.9 ? 'vui' : 'tron' }) + net('M-14 22Q0 33 14 22', M.muc, 8))
          s += theo(Md, d, t)
          if (ta > 3.6 && ta < 4.3) s += vienDo(Md, d, D_TANG, S((ta - 3.6) / 0.7 * PI * 3) > -0.3 ? 1 : 0.2, 20)
        }
        ve(mo(h, s))
        // Đất nhão vùi chân cột lúc lún.
        const lun = tron1((ta - 0.6) / 0.9) * (1 - tron1((ta - 2.2) / 0.3))
        let t = lun > 0.02 ? mien(`M${CX - 130} ${NEN_C + 2}Q${CX - 70} ${NEN_C - 46 * lun} ${CX - 20} ${NEN_C - 14}Q${CX + 40} ${NEN_C - 52 * lun} ${CX + 150} ${NEN_C + 2}L${CX + 130} ${NEN_C + 80}L${CX - 110} ${NEN_C + 80}Z`, '#a97a4c', 'stroke="#fffdf6" stroke-width="7"') : ''
        if (ta > 0.7 && ta < 1.9) for (const s_ of [-1, 1]) t += net(`M${CX + s_ * 170} ${NEN_C - 30}l${s_ * 34} -22M${CX + s_ * 178} ${NEN_C + 6}l${s_ * 40} -4`, '#8f6a44', 12)
        // Kích nâng cột.
        const coK = tron1((ta - 1.8) / 0.25) * (1 - tron1((ta - 3.3) / 0.2)), [, cy] = Mc.raSan(c, [0, 0])
        const quay = 22 * S(ta * 13) * (ta > 2.0 && ta < 2.55 ? 1 : 0), tay_ = [352, 772 + quay]
        if (coK > 0.02) {
          const dinh = Math.min(cy + 4, NEN_C - 44)
          t += mo(coK, hop(CX - 52, NEN_C - 34, CX + 52, NEN_C + 4, 8, '#4a453c', VT) + net(`M${CX} ${NEN_C - 30}L${CX} ${f(dinh + 12)}`, '#fffdf6', 46) + net(`M${CX} ${NEN_C - 30}L${CX} ${f(dinh + 12)}`, '#aab3b8', 30) + hop(CX - 42, dinh - 6, CX + 42, dinh + 18, 6, '#4a453c', VT) + net(`M${CX - 46} ${NEN_C - 20}L${tay_[0]} ${tay_[1]}`, '#fffdf6', 30) + net(`M${CX - 46} ${NEN_C - 20}L${tay_[0]} ${tay_[1]}`, '#e2402f', 18))
        }
        // Đá lăn vào.
        if (ta > 2.62 && ta < 3.3) {
          const u = tron1((ta - 2.65) / 0.62), X = tron(318, CX, u), r = 74
          t += G(X, NEN_C - r, (X - 318) / r * 57.3, 1, cham(0, 0, r, '#9aa3a8', 'stroke="#fffdf6" stroke-width="8"') + cham(0, 0, 44, 'none', 'stroke="#c3cacd" stroke-width="10"') + cham(-30, -30, 8, '#7d878d') + cham(34, 22, 11, '#7d878d'))
          t += net(`M${f(X - 100)} ${NEN_C - 120}l-40 -6M${f(X - 106)} ${NEN_C - 70}l-48 0`, '#f2a81a', 11)
        }
        truoc(mo(h, t))
        // Tua: quay kích, đẩy đá, cuối cùng buông.
        const kich_ = tron1((ta - 1.85) / 0.2) * (1 - tron1((ta - 2.55) / 0.15)), day = tron1((ta - 2.55) / 0.15) * (1 - tron1((ta - 3.3) / 0.2))
        let cu = ''
        if (kich_ > 0.01) { chuyen(T[1], Mm, p, 1, kich_, Mm.raSan(p, [52, -20]), tay_); cu = cuon(tay_[0], tay_[1], 60, Mm) }
        else if (day > 0.01) { const [a] = Md.raSan(d, [0, 0]); const u = tron1((ta - 2.65) / 0.62); chuyen(T[1], Mm, p, 1, day, Mm.raSan(p, [52, -24]), [tron(318, CX, u) - 74 - 2, NEN_C - 80]) }
        else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        // Mái hiên hạ xuống đầu cột.
        const ha = kep((ta - 4.45) / 0.4), top = NEN_C - DA_H - 520, dap = rung(ta, 4.85, 26, 9)
        let m = ''
        if (ta > 4.45) {
          const Y = tron(-130, top + 4, ha * ha) - 8 * dap
          m += `<g transform="translate(${CX} ${f(Y)})">` + hop(-230, -34, 230, 4, 8, '#8a5a3a', VT) + mien('M-274 -30Q-200 -52-170 -150L170 -150Q200 -52 274 -30Z', '#3f6f8f', VT) + net([-150, -90, -30, 30, 90, 150].map((X) => `M${X * 0.95} -140Q${X * 1.04} -80 ${X * 1.3} -42`).join(''), '#8fb8d0', 9) + hop(-180, -176, 180, -146, 12, '#2f566f', VT) + '</g>'
        }
        mai(mo(h, m))
        let o = ''
        if (kich_ > 0.01) o += mo(kich_, cu)
        if (ta > 4.85 && ta < 5.15) o += net(`M${CX - 300} ${top}l-36 -20M${CX + 300} ${top}l36 -20M${CX - 296} ${top + 46}l-40 10M${CX + 296} ${top + 46}l40 10`, '#f2a81a', 13)
        if (ta > 6.0) o += chumSao([[790, 560, 36], [850, 720, 26], [330, 420, 30]], ta, tron1((ta - 6.0) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 址: theo địa chỉ trên phong bì tới đúng cửa nhà số 12 ================= */
  const D_PB = 'M-320 -404Q-320 -420-304 -420L304 -420Q320 -420 320 -404L320 -16Q320 0 304 0L-304 0Q-320 0-320 -16Z'
  NHAN_VAT.phongbi49 = vat('Phong bì', 640, 420, D_PB, { x: 0, y: -200, to: 0 }, () => [], { mau: { mau: '#fbe9c6' } })
  const ghim = (x, y, k) => (k <= 0.02 ? '' : G(x, y, 0, k, mien('M0 0C-16-34-52-56-52-96C-52-166 52-166 52-96C52-56 16-34 0 0Z', '#e2231a', 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"') + cham(0, -98, 19, '#fffdf6')))
  const nhaO = (X, Y, w, mai, tuong) => hop(X - w, Y - w * 0.9, X + w, Y + w * 0.9, 14, tuong) + mien(`M${X - w - 24} ${Y - w * 0.8}L${X} ${Y - w * 1.8}L${X + w + 24} ${Y - w * 0.8}Z`, mai)
  /** Cả thành phố, gốc (0,0) là giữa cửa nhà số 12. */
  const PHO49 = (() => {
    let s = hop(-6600, -6600, 6600, 6600, 0, '#d8e8b0')
    const MAU = ['#e07a5f', '#5f8fc0', '#f2b632', '#9a78d6', '#4fa68a']
    for (let i = -4; i <= 4; i++) s += hop(i * 1500 - 870, -6600, i * 1500 - 630, 6600, 0, '#c9c3b4') + hop(-6600, i * 1500 + 250, 6600, i * 1500 + 490, 0, '#c9c3b4')
    for (let i = -4; i <= 4; i++) for (let j = -4; j <= 4; j++) {
      if (!i && !j) continue
      const X = i * 1500, Y = j * 1500 - 380, k = (i * 7 + j * 3 + 70) % 5
      s += nhaO(X - 330, Y - 150, 210, MAU[k], '#fff1d8') + nhaO(X + 300, Y + 150, 250, MAU[(k + 2) % 5], '#fbe0c8')
    }
    s += hop(-6600, 252, 6600, 488, 0, '#c9c3b4') + net('M-6000 370L6000 370', '#fffdf6', 18).replace('stroke-width="18"', 'stroke-width="18" stroke-dasharray="90 80"')
    for (const [X, so_, mai, tuong] of [[-560, '10', '#5f8fc0', '#dceaf6'], [560, '14', '#4fa68a', '#def2e2']]) s += hop(X - 210, -200, X + 210, 250, 10, tuong, VT) + mien(`M${X - 250} -190L${X} -390L${X + 250} -190Z`, mai, VT) + hop(X - 60, 40, X + 60, 250, 8, '#8a6a4a', VT) + hop(X - 56, -70, X + 56, 14, 12, '#fffdf6') + so(X, -28, so_, 62)
    s += hop(-250, -250, 250, 250, 12, '#ffe0a8', VT) + mien('M-296 -236L0 -470L296 -236Z', '#c9483a', VT) + [-172, 172].map((X) => hop(X - 48, -60, X + 48, 50, 10, '#8fc3d8', 'stroke="#fffdf6" stroke-width="9"')).join('') + hop(-86, -36, 86, 250, 8, '#5a3a2a') + hop(-64, -190, 64, -92, 16, '#2f5f9e', 'stroke="#fffdf6" stroke-width="9"') + so(0, -141, '12', 70).replace(/fill="[^"]*"/, 'fill="#fffdf6"')
    return s
  })()
  const CUA_X = 512, CUA_Y = 660
  CANH.址 = {
    lon: 1, dat: 930, D: 8,
    vai: { thu: { ai: 'phongbi49', x: 512, y: 780, lon: 1 }, dua: { ai: 'muctinh', x: 230, y: 930, lon: 3.1, rieng: 1, them: ['mieng 0 cuoi 5.7 cuoito'] }, chu: { ai: 'muctinh', x: CUA_X, y: CUA_Y + 248, lon: 1.75, rieng: 1, them: ['mieng 0 cuoi 6.3 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const t = the.thu, d = the.dua, c = the.chu
      t.hien = ta < 2.3 ? 1 - 0.999 * tron1((ta - 1.98) / 0.3) : 0.001; t.dat = 0
      for (const q of [d, c]) { anTay(q, 'T'); anTay(q, 'P') }
      d.hien = ta > 4.3 ? 1 : 0.001
      toiCho(d, vai.dua.m, tron(-130, 236, tron1((ta - 4.3) / 0.5)), 930)
      if (ta > 4.3 && ta < 4.8) chanChay(d, ta * 2.6, 1)
      d.gx = 0.9; if (ta > 6.3) d.mat = 'vui'
      c.hien = ta > 5.45 ? 1 : 0.001; c.dat = 0; c.gx = -0.8; if (ta > 6.3) c.mat = 'vui'
    },
    dung(x) {
      const Mt = x.vai.thu.m, Md = x.vai.dua.m, Mc = x.vai.chu.m, sau = lop(x, x.sau), ban = el(x.sau, 'g'), the_ = el(ban, 'g'), cua = lop(x, x.sau), ve = lop(x), cua2 = lop(x), T = [tay2(x), tay2(x), tay2(x), tay2(x)], mu = lop(x), o_ = lop(x)
      the_.innerHTML = PHO49
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), t = the.thu, d = the.dua, c = the.chu
        sau(mo(h, nen('#cfe4f4') + net('M60 110l150 0M790 160l160 0M110 880l120 0M820 900l110 0', '#b3d0e8', 16)))
        // Bản đồ rồi phóng gần dần.
        const map = tron1((ta - 2.0) / 0.35), u = muot((ta - 2.8) / 1.4), z = Math.exp(tron(Math.log(0.085), 0, u))
        const gx = CUA_X, gy = tron(560, CUA_Y, u)
        ban.style.display = map > 0.01 ? '' : 'none'
        if (map > 0.01) { ban.style.opacity = r2(map * h); the_.setAttribute('transform', `translate(${f(gx)} ${f(gy)}) scale(${z.toFixed(4)})`) }
        // Cửa mở, người trong nhà.
        const mo_ = tron1((ta - 5.4) / 0.35)
        cua(mo(h, mo_ > 0.01 ? hop(CUA_X - 86, CUA_Y - 36, CUA_X + 86, CUA_Y + 250, 8, '#ffedb8') : ''))
        // Phong bì to.
        let s = ''
        if (t.hien > 0.01 && ta < 2.3) {
          const nhay = ta > 0.55 && ta < 1.75 ? (S((ta - 0.55) * 13) > -0.2 ? 1 : 0.15) : 0
          s += theo(Mt, t, net('M-316 -416L0 -300L316 -416', '#d9b97a', 12) + hop(186, -388, 280, -282, 8, '#e2554a', 'stroke="#fffdf6" stroke-width="10" stroke-dasharray="14 8"') + cham(233, -335, 22, '#ffd23c') + mat2(0, -250, 52, 30, { gy: 0.8, kieu: chop(ta, 0.5) }) + net('M-20 -198Q0 -180 20 -198', M.muc, 10) + net('M-230 -142L110 -142M-230 -96L40 -96', '#8a7f6a', 16) + (nhay > 0.02 ? mo(nhay, hop(-250, -74, 250, -10, 14, '#ffd0c8', 'stroke="#e2231a" stroke-width="10"')) : '') + net('M-222 -42L40 -42', nhay > 0.5 ? '#c41a12' : '#8a7f6a', 16) + so(150, -42, '12', 60))
        }
        const ra = nay((ta - 1.8) / 0.3)
        if (ta > 1.8 && ta < 2.8) { const roi = tron1((ta - 2.15) / 0.4), a = Mt.raSan(t, [150, -74]); s += ghim(tron(662, gx, roi), tron(ta < 2.0 ? a[1] : 700, gy - 24, roi) - 150 * S(PI * roi), ra * tron(1.3, 1, roi)) }
        if (ta >= 2.8) { const Yp = gy - 462 * z; s += ghim(gx, Math.max(132, Yp) - (ta > 5.6 ? 22 * Math.abs(S((ta - 5.6) * 7)) : 0), tron(1, 0.85, u)) }
        if (ta > 2.55 && ta < 3.0) s += net(`M${gx - 96} ${gy + 6}l-40 16M${gx + 96} ${gy + 6}l40 16`, '#e2231a', 13)
        ve(mo(h, s))
        // Cánh cửa (đè lên khoảng sáng) và khung cửa.
        let k = ''
        if (ta > 4.3 && mo_ > 0.01) k += hop(CUA_X + 86 - 44 * (1 - mo_), CUA_Y - 36, CUA_X + 122, CUA_Y + 250, 6, '#7a4a2e', 'stroke="#fffdf6" stroke-width="7"')
        cua2(mo(h, k))
        // Người đưa thư gõ cửa, trao thư.
        const coD = d.hien > 0.5 ? 1 : 0, coC = c.hien > 0.5 ? 1 : 0
        const go = tron1((ta - 4.8) / 0.2) * (1 - tron1((ta - 5.35) / 0.2)), cop = Math.abs(S(PI * kep((ta - 5.0) / 0.4) * 2))
        const trao = tron1((ta - 5.85) / 0.45), dua = tron1((ta - 5.5) / 0.25)
        const TX = tron(360, 434, trao), TY = tron(806, 874, trao)
        if (coD && go > 0.01) chuyen(T[1], Md, d, 1, go, [350, 830], [424 - 34 * (1 - cop), 790])
        else if (coD && dua > 0.01 && ta < 6.45) chuyen(T[1], Md, d, 1, dua * (1 - tron1((ta - 6.25) / 0.2)), [350, 880], [TX - 46, TY + 16])
        else thaTua(T[1], Md, d, 1, coD)
        thaTua(T[0], Md, d, -1, coD)
        const nhan = tron1((ta - 5.9) / 0.35)
        if (coC && nhan > 0.01) chuyen(T[2], Mc, c, -1, nhan, [446, 912], [TX + 30, TY + 22]); else thaTua(T[2], Mc, c, -1, coC)
        thaTua(T[3], Mc, c, 1, coC)
        let m = ''
        if (coD) m += theo(Md, d, mien('M-27 -98C-28 -130 28 -130 27 -98Q0 -106-27 -98Z', '#2f5f9e', 'stroke="#fffdf6" stroke-width="2.600"') + mien('M-33 -96Q0 -108 33 -96L32 -90Q0 -100-32 -90Z', '#23446a') + cham(0, -114, 6, '#ffd23c') + net('M20 -34L-24 -12', '#8a5a2a', 4) + hop(-38, -24, -12, -2, 5, '#c9772e', 'stroke="#fffdf6" stroke-width="2.400"'))
        if (ta > 5.55) m += G(TX, TY, -8, nay((ta - 5.55) / 0.25), hop(-44, -30, 44, 30, 6, '#fbe9c6', 'stroke="#8a7f6a" stroke-width="6"') + net('M-42 -28L0 6L42 -28', '#c9a86a', 7))
        mu(mo(h, m))
        let o = ''
        if (go > 0.5 && cop > 0.6) o += net('M396 744l-24 -18M392 786l-30 0M398 828l-24 18', '#f2a81a', 11)
        if (ta > 6.4) o += chumSao([[300, 330, 32], [724, 300, 40], [760, 520, 24]], ta, tron1((ta - 6.4) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 标: dán nhãn hình lên từng lọ để phân biệt ================= */
  const KE_Y = 566, HU_X = [228, 512, 796]
  const D_HU = 'M-82 -226L82 -226L82 -204Q108 -190 108 -160L108 -22Q108 0 86 0L-86 0Q-108 0-108 -22L-108 -160Q-108 -190-82 -204Z'
  NHAN_VAT.hu49 = vat('Lọ trắng', 216, 226, D_HU, { x: 0, y: -110, to: 0 }, () => [], { mau: { mau: '#e8eef2' } })
  const theNhan = (m, hinh) => hop(-66, -56, 66, 56, 14, '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + hop(-54, -44, 54, 44, 8, m) + hinh
  const NHAN_MUOI = theNhan('#3f7fc4', [[-20, -2, 1.15], [22, -12, 0.85], [16, 24, 0.7]].map(([a, b, k]) => G(a, b, 0, k, mien('M0 -30L22 0L0 30L-22 0Z', '#fffdf6') + net('M-22 0L22 0M0 -30L0 30', '#bcd8ee', 4))).join(''))
  const NHAN_DUONG = theNhan('#e86a94', mien('M-30 -12L6 -28L36 -12L0 4Z', '#fffdf6') + mien('M-30 -12L0 4L0 34L-30 18Z', '#e8e4da') + mien('M0 4L36 -12L36 18L0 34Z', '#cfc9bb'))
  const NHAN_OT = theNhan('#f7d774', mien('M-22 -22Q14 -26 22 -2Q30 24-28 32Q-2 16-6 2Q-8 -12-22 -22Z', '#e2231a', 'stroke="#8a1a10" stroke-width="4" stroke-linejoin="round"') + net('M-18 -22Q-22 -34-12 -38', '#3f8a3c', 9))
  const NHAN_DS = [NHAN_DUONG, NHAN_MUOI, NHAN_OT], DAN_T = [2.8, 1.8, 3.8]
  const thiaNho = (x, y, g, hat) => G(x, y, g, 1, net('M14 0L96 0', '#fffdf6', 26) + net('M14 0L96 0', '#9aa8b2', 15) + `<ellipse cx="-6" cy="0" rx="34" ry="23" fill="#cfd8de" stroke="#fffdf6" stroke-width="7"/>` + (hat ? mien('M-30 -6Q-6 -36 20 -6Z', '#fffdf6', 'stroke="#9aa8b2" stroke-width="4"') : ''))
  CANH.标 = {
    lon: 1, dat: 996, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 512, y: 996, lon: 3.45, them: ['mieng 0 cuoi 0.7 o 1.05 leluoi 1.6 meo 2.3 cuoi 4.6 o 5.0 cuoito 5.7 cuoi 6.3 cuoito'] }, a: { ai: 'hu49', x: HU_X[0], y: KE_Y, lon: 1 }, b: { ai: 'hu49', x: HU_X[1], y: KE_Y, lon: 1 }, c: { ai: 'hu49', x: HU_X[2], y: KE_Y, lon: 1 } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P')
      ;['a', 'b', 'c'].forEach((k, i) => { const q = the[k]; q.dat = 0; q.q += 0.1 * rung(ta, DAN_T[i] + 0.05, 24, 8); q.dy -= 34 * S(PI * kep((ta - DAN_T[i] - 0.25) / 0.35)) })
      if (ta > 1.05 && ta < 1.75) { p.mat = 'chat'; p.dx += 2.6 * S(ta * 30) * xung(ta, 1.1, 1.75) }
      else if (ta < 1.05) { p.gy = -0.6 }
      else if (ta < 2.45) { p.gy = -0.9 }
      else if (ta < 3.4) { p.gx = -0.9; p.gy = -0.8 }
      else if (ta < 4.45) { p.gx = 0.9; p.gy = -0.8 }
      else if (ta < 5.0) { p.gx = -0.9; p.gy = -0.3 }
      else if (ta < 5.8) p.mat = 'vui'
      else if (ta < 6.3) p.gy = 1
      else p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Ms = [x.vai.a.m, x.vai.b.m, x.vai.c.m], sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], cam_ = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, J = [the.a, the.b, the.c]
        sau(mo(h, nen('#fdf0cf') + net('M70 130l120 0M830 170l120 0M80 760l100 0M850 800l100 0', '#f2dca0', 16) + gach(996, '#d9b080', '#a8784e') + net(`M130 ${KE_Y + 30}L170 ${KE_Y + 110}M894 ${KE_Y + 30}L854 ${KE_Y + 110}`, '#8a5a3a', 26) + hop(64, KE_Y, 960, KE_Y + 40, 10, '#b9783f', VT)))
        let s = ''
        J.forEach((q, i) => {
          const m = Ms[i]
          // Nắp: lọ giữa mở khi nếm, lọ đường mở khi lấy.
          const mo_ = i === 1 ? S(PI * kep((ta - 0.4) / 0.9)) : i === 0 ? S(PI * kep((ta - 4.45) / 0.9)) : 0
          let d = G(-78 * mo_, -238 - 46 * mo_, -26 * mo_, 1, hop(-78, -18, 78, 18, 10, '#a8703f', 'stroke="#fffdf6" stroke-width="7"'))
          const dan = kep((ta - DAN_T[i]) / 0.2)
          if (ta > DAN_T[i]) d += G(0, -66, 0, 1 + 0.25 * (1 - dan), NHAN_DS[i])
          const mm = nay((ta - DAN_T[i] - 0.22) / 0.3)
          if (mm > 0.02) d += G(0, -164, 0, mm, mat2(0, 0, 30, 19, { gy: 0.7, kieu: ta > 6.3 || (ta > 5.0 && ta < 5.6 && i === 0) ? 'vui' : chop(ta, i * 0.8) }))
          s += theo(m, q, d)
          const nhay = (ta - DAN_T[i]) / 0.6
          if (nhay > 0 && nhay < 1) s += vienDo(m, q, D_HU, S(nhay * PI * 3) > -0.3 ? 1 : 0.2, 20)
        })
        ve(mo(h, s))
        // Tua: nếm (0,4-1,7), dán ba nhãn, lấy đường, tự dán nhãn.
        const R = (b) => Mm.raSan(p, [50 * b, -22])
        const KHUY = [[[210, 790], null], [null, [730, 700]], [null, [830, 800]]]
        let c = '', tay = [null, null]
        const nem = tron1((ta - 0.35) / 0.25) * (1 - tron1((ta - 1.75) / 0.2))
        if (nem > 0.01) {
          const len_ = tron1((ta - 0.4) / 0.25), ve_ = tron1((ta - 0.75) / 0.25), [mx, my] = Mm.raSan(p, [30, -42])
          const X = tron(tron(660, 540, len_), mx + 26, ve_), Y = tron(tron(860, 330, len_), my + 6, ve_)
          tay[1] = [nem, [700, 760 - 140 * (1 - ve_)], [X + 80, Y + 14]]
          c += thiaNho(X, Y, 8, ta > 0.6 && ta < 1.05) + cuon(X + 82, Y + 14, 40, Mm)
        }
        for (const [i, b, B] of [[1, 1, [760, 700]], [0, -1, [262, 700]], [2, 1, [800, 760]]]) {
          const t0 = DAN_T[i], u = tron1((ta - t0 + 0.4) / 0.4), ve_ = tron1((ta - t0 - 0.2) / 0.25)
          if (u > 0.001 && ve_ < 0.999 && !(nem > 0.01)) {
            const [a, b_] = Ms[i].raSan(J[i], [0, -66]), k = u
            const X = tron(512 + b * 170, a, k), Y = tron(880, b_, k)
            const cam = [X + b * 56, Y + 62]
            tay[b > 0 ? 1 : 0] = [Math.min(1, u * 2) * (1 - ve_), B, cam]
            if (ta < t0) c += G(X, Y, 0, 1, NHAN_DS[i]) + cuon(cam[0], cam[1], b * 45, Mm)
          }
        }
        // Lấy một thìa đường.
        const lay = tron1((ta - 4.35) / 0.25) * (1 - tron1((ta - 5.5) / 0.25))
        if (lay > 0.01) {
          const len_ = tron1((ta - 4.45) / 0.3), ve_ = tron1((ta - 4.85) / 0.3), [mx, my] = Mm.raSan(p, [-30, -42])
          const X = tron(tron(360, 250, len_), mx - 26, ve_), Y = tron(tron(860, 330, len_), my + 6, ve_)
          tay[0] = [lay, [300, 760 - 100 * (1 - ve_)], [X - 80, Y + 14]]
          c += thiaNho(X, Y, 172, ta > 4.7 && ta < 5.15) + cuon(X - 82, Y + 14, -40, Mm)
        }
        // Tự dán nhãn mặt cười lên bụng.
        const tu = tron1((ta - 5.75) / 0.4), buong_ = tron1((ta - 6.3) / 0.25)
        const [nx, ny] = Mm.raSan(p, [0, -20])
        if (tu > 0.001) {
          const X = tron(760, nx, tu), Y = tron(930, ny, tu)
          if (buong_ < 0.99) tay[1] = [Math.min(1, tu * 2) * (1 - buong_), [700, 900], [X + 58, Y + 26]]
          c += G(X, Y, 0, tron(1, 0.85, tu) * nay((ta - 5.7) / 0.25), hop(-52, -46, 52, 46, 14, '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + cham(0, 0, 33, '#ffd23c') + net('M-13 -10l0 3M13 -10l0 3', M.muc, 9) + net('M-17 9Q0 27 17 9', M.muc, 7)) + (buong_ < 0.5 && tu > 0.3 ? cuon(X + 56, Y + 24, 45, Mm, 0.8) : '')
        }
        for (const [j, b] of [[0, -1], [1, 1]]) if (tay[j]) chuyen(T[j], Mm, p, b, tay[j][0], tay[j][1], tay[j][2]); else thaTua(T[j], Mm, p, b)
        cam_(mo(h, c))
        let o = ''
        if (ta > 1.1 && ta < 1.75) { const [a, b] = Mm.raSan(p, [0, -86]); o += [-1, 1].map((s_) => net(`M${f(a + s_ * 130)} ${f(b - 10)}q${s_ * 22} 20 0 42q${-s_ * 20} 22 0 42`, '#5f8f4a', 12)).join('') }
        for (let i = 0; i < 3; i++) { const u = (ta - 5.05 - i * 0.14) / 0.8; if (u > 0 && u < 1) o += mo(Math.min(1, (1 - u) * 3), tim(370 - 90 * u - i * 30, 760 - 130 * u + 20 * S(u * 9 + i), 0.8 + i * 0.1)) }
        if (ta > 6.4) o += chumSao([[370, 680, 30], [660, 690, 36], [700, 870, 22]], ta, tron1((ta - 6.4) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 符: ba chìa, chỉ chìa vàng khớp từng răng với ổ ================= */
  const KHOA_X = 700, KHOA_Y = 830, KHE_Y = 716, VAO = 816
  const D_KHOA = 'M-190 -340Q-190 -372-158 -372L158 -372Q190 -372 190 -340L190 -32Q190 0 158 0L-158 0Q-190 0-190 -32Z'
  NHAN_VAT.okhoa49 = vat('Ổ khoá', 380, 372, D_KHOA, { x: 0, y: -240, to: 0 }, () => [], { mau: { mau: '#7f8fa8' } })
  /** Lưỡi chìa: đầu ở (0,0), ba răng sâu d[0..2] tính từ đầu vào. */
  const luoi = (d) => `M-292 -20L-14 -20L4 0L-14 16` + [[-28, d[0]], [-90, d[1]], [-152, d[2]]].map(([a, s]) => `L${a} 16L${a - 6} ${16 + s}L${a - 40} ${16 + s}L${a - 46} 16`).join('') + 'L-292 16'
  const D_CHIA = (d) => luoi(d) + 'C-306 66-398 66-398 -2C-398 -70-306 -70-292 -20Z'
  const CHIA = [['chiado49', '#e2554a', [26, 60, 40], 530], ['chiaxanh49', '#3f7fc4', [60, 30, 62], 390], ['chiavang49', '#f2b632', [52, 26, 64], 250]]
  for (const [k, mau, d] of CHIA) NHAN_VAT[k] = vat('Chìa khoá', 400, 130, D_CHIA(d), { x: -340, y: -4, to: 0 }, () => [], { mau: { mau } })
  CANH.符 = {
    lon: 1, dat: 990, D: 7.8,
    vai: { khoa: { ai: 'okhoa49', x: KHOA_X, y: KHOA_Y, lon: 1 }, do_: { ai: 'chiado49', x: 436, y: 530, lon: 1 }, xanh: { ai: 'chiaxanh49', x: 436, y: 390, lon: 1 }, vang: { ai: 'chiavang49', x: 436, y: 250, lon: 1 } },
    dien: [],
    sua(the, ta, vai) {
      the.khoa.dat = 0
      const thu = (p, m, Y0, t0, sau_, ve) => {
        p.dat = 0
        const xuong = tron1((ta - t0) / 0.3), dut = tron1((ta - t0 - 0.3) / 0.3), rut = ve ? tron1((ta - t0 - 0.85) / 0.22) : 0, bo = ve ? tron1((ta - t0 - 1.0) / 0.35) : 0
        let X = tron(tron(tron(436, sau_, dut), 436, rut), -90, bo), Y = tron(Y0, KHE_Y, xuong) + 170 * bo
        if (ve) X += 7 * S(ta * 48) * xung(ta, t0 + 0.6, t0 + 0.85)
        toiCho(p, m, X, Y)
      }
      thu(the.do_, vai.do_.m, 530, 0.7, 560, true)
      thu(the.xanh, vai.xanh.m, 390, 1.8, 578, true)
      thu(the.vang, vai.vang.m, 250, 2.9, VAO, false)
      the.khoa.q += 0.06 * rung(ta, 3.95, 26, 8); the.khoa.dx += 5 * S(ta * 50) * (xung(ta, 1.3, 1.55) + xung(ta, 2.4, 2.65))
    },
    dung(x) {
      const Mk = x.vai.khoa.m, Ms = [x.vai.do_.m, x.vai.xanh.m, x.vai.vang.m], sau = lop(x, x.sau), ve = lop(x), mo_ = lop(x)
      // Mặt cắt nằm đè lên ổ nhưng dưới chìa: chèn ngay sau hình ổ khoá.
      const cat = el(x.truoc, 'g'); x.vai.khoa.m.g.after(cat)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), k = the.khoa, J = [the.do_, the.xanh, the.vang]
        const bat = nay((ta - 3.95) / 0.35)
        sau(mo(h, nen('#d9f0e4') + net('M70 120l130 0M800 140l140 0M100 930l120 0', '#bce0cf', 16) ) + mo(h, theo(Mk, k, G(0, -70 * bat, 0, 1, net('M-110 -330L-110 -440C-110 -560 110 -560 110 -440L110 -330', '#fffdf6', 62) + net('M-110 -330L-110 -440C-110 -560 110 -560 110 -440L110 -330', '#c9a24a', 44)))))
        // Mặt cắt: rãnh trong ổ có đúng hình răng chìa vàng.
        const ranh = `M-190 -24L${f(VAO - KHOA_X - 14)} -24L${f(VAO - KHOA_X + 10)} 0L${f(VAO - KHOA_X - 14)} 20` + [[-28, 52], [-90, 26], [-152, 64]].map(([a, s]) => { const X = VAO - KHOA_X + a; return `L${X + 4} 20L${X - 2} ${20 + s}L${X - 44} ${20 + s}L${X - 50} 20` }).join('') + 'L-190 20Z'
        const cua_ = hop(-190, -62, 160, 116, 0, '#f3e3bd', 'stroke="#fffdf6" stroke-width="8"') + mien(ranh, '#4a3b2a')
        cat.setAttribute('transform', `matrix(${Mk.maTran(k).map((v) => v.toFixed(3)).join(' ')}) translate(0 ${KHE_Y - KHOA_Y})`)
        cat.style.opacity = r2(h); sua1(cat, cua_)
        // Mắt chìa và mặt ổ.
        let s = theo(Mk, k, mat2(0, -292, 56, 29, { gx: ta > 4.9 ? -0.9 : -0.6, gy: ta > 4.9 ? 0.6 : 0.5, kieu: ta > 5.4 ? 'vui' : chop(ta, 1.3) }) + net(ta > 4.0 ? 'M-30 -236Q0 -206 30 -236' : (ta > 1.3 && ta < 1.8) || (ta > 2.4 && ta < 2.9) ? 'M-28 -222Q0 -240 28 -222' : 'M-18 -230L18 -230', M.muc, 11))
        J.forEach((p, i) => {
          const lat = i === 2 ? C(PI * 2 * tron1((ta - 3.6) / 0.4)) : 1
          s += theo(Ms[i], p, `<g transform="scale(1 ${r2(Math.abs(lat) < 0.15 ? 0.15 : lat)})">` + mat2(-344, -4, 20, 15, { gx: 0.8, kieu: i === 2 && ta > 5.0 ? 'vui' : chop(ta, i) }) + '</g>')
        })
        ve(mo(h, s))
        let o = ''
        for (const t0 of [1.32, 2.42]) if (ta > t0 && ta < t0 + 0.5) o += dauX(KHOA_X - 40, 590 - 130, nay((ta - t0) / 0.2))
        o += tichXanh(KHOA_X, 170, 0.85 * nay((ta - 4.15) / 0.35))
        if (ta > 3.95 && ta < 4.3) o += net(`M${KHOA_X - 240} 420l-44 -26M${KHOA_X + 240} 420l44 -26M${KHOA_X - 250} 490l-50 4M${KHOA_X + 250} 490l50 4`, '#f2a81a', 14)
        for (let i = 0; i < 4; i++) { const u = (ta - 5.0 - i * 0.45) / 1.3; if (u > 0 && u < 1) o += mo(Math.min(1, (1 - u) * 3), tim(430 + i * 14 + 30 * S(u * 8 + i), 620 - 340 * u, 0.9 + (i % 2) * 0.3)) }
        mo_(mo(h, o))
      }
    },
  }

  /* ================= 示: chỉ tới đâu điểm ấy sáng lên, cả nhóm nhìn theo ================= */
  const DIEM = [[566, 548], [574, 420], [440, 216], [704, 252]], CHI_T = [0.8, 1.9, 3.0, 4.1], BAN_X = [392, 596, 800]
  CANH.示 = {
    lon: 1, dat: 1000, D: 7.8,
    vai: { thay: { ai: 'muctinh', x: 144, y: 900, lon: 3.3, them: ['mieng 0 cuoi 0.8 ha 1.2 cuoi 1.9 ha 2.3 cuoi 3.0 ha 3.4 cuoi 4.1 ha 4.5 cuoi 6.3 cuoito'] }, a: { ai: 'muctinh', x: BAN_X[0], y: 1002, lon: 2.4 }, b: { ai: 'muctinh', x: BAN_X[1], y: 1002, lon: 2.4 }, c: { ai: 'muctinh', x: BAN_X[2], y: 1002, lon: 2.4 } },
    dien: [],
    sua(the, ta) {
      const t = the.thay; anTay(t, 'T'); anTay(t, 'P'); t.gx = ta < 5.9 ? 0.9 : 1; t.gy = ta < 5.9 ? -0.3 : 0.6
      if (ta > 6.4) { t.mat = 'vui'; t.q += 0.07 * Math.abs(S((ta - 6.4) * 6)) * (1 - tron1((ta - 7.2) / 0.3)) }
      const tx = moc(ta, [[0.5, 570], [0.9, DIEM[0][0]], [1.7, DIEM[0][0]], [2.0, DIEM[1][0]], [2.8, DIEM[1][0]], [3.1, DIEM[2][0]], [3.9, DIEM[2][0]], [4.2, DIEM[3][0]], [5.0, DIEM[3][0]], [5.4, 570]])
      BAN_X.forEach((X, i) => {
        const p = the['abc'[i]]; anTay(p, 'T'); anTay(p, 'P')
        p.rot = kep((tx - X) / 420, -1, 1) * 9
        p.dy -= 5 * S(PI * kep((ta - 5.25 - i * 0.05) / 0.35))
      })
    },
    dung(x) {
      const Mt = x.vai.thay.m, sau = lop(x, x.sau), ao = lop(x), T = [tay2(x), tay2(x)], que = lop(x), Tb = [0, 1, 2].map(() => [tay2(x), tay2(x)]), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), t = the.thay
        const sang = CHI_T.map((t0) => tron1((ta - t0 - 0.1) / 0.2))
        const nhay = (i) => { const u = (ta - CHI_T[i] - 0.1) / 0.75; return u > 0 && u < 1 && S(u * PI * 3) > -0.3 ? 1 : 0 }
        const all = tron1((ta - 5.2) / 0.3)
        let s = nen('#e9e2f6') + gach(940, '#cdbfe0', '#9d8cbc') + hop(258, 64, 936, 640, 26, all > 0.5 ? '#fff6cf' : '#fffdf6', `stroke="${all > 0.5 ? '#f2b632' : '#8a5a3a'}" stroke-width="22"`)
        const vien = (d, i, w) => (nhay(i) ? `<path d="${d}" fill="none" stroke="#e2231a" stroke-width="${w}" stroke-linejoin="round" stroke-linecap="round"/>` : '')
        const RE = 'M572 500Q520 540 440 552M580 500Q576 560 560 600M588 500Q640 540 726 556'
        s += net('M300 508L894 508', '#d8c8a8', 9)
        s += vien(RE, 0, 40) + net(RE, pha('#c9c4ba', '#9a6436', sang[0]), 22)
        const THAN = 'M548 504L554 322L606 322L612 504Z'
        s += vien(THAN, 1, 20) + mien(THAN, pha('#c9c4ba', '#b9783f', sang[1]))
        const LA = 'M430 330C360 330 340 250 396 222C372 150 462 104 516 146C540 80 660 84 678 148C740 108 830 164 800 228C862 260 826 336 762 328C740 370 650 372 618 336C570 372 470 370 430 330Z'
        s += vien(LA, 2, 22) + mien(LA, pha('#d6d2c8', '#5fae52', sang[2]))
        for (const [a, b] of [[704, 252], [622, 166], [748, 190], [520, 262], [664, 300]]) s += (nhay(3) ? cham(a, b, 40, '#e2231a') : '') + cham(a, b, 27, pha('#b4afa5', '#e8402f', sang[3]), 'stroke="#fffdf6" stroke-width="6"')
        sau(mo(h, s))
        // Que chỉ.
        const k = moc(ta, [[0.45, 0], [0.8, 1]]), tx = moc(ta, [[0.8, DIEM[0][0]], [1.7, DIEM[0][0]], [2.0, DIEM[1][0]], [2.8, DIEM[1][0]], [3.1, DIEM[2][0]], [3.9, DIEM[2][0]], [4.2, DIEM[3][0]]]), ty = moc(ta, [[0.8, DIEM[0][1]], [1.7, DIEM[0][1]], [2.0, DIEM[1][1]], [2.8, DIEM[1][1]], [3.1, DIEM[2][1]], [3.9, DIEM[2][1]], [4.2, DIEM[3][1]]])
        const thoi = tron1((ta - 5.1) / 0.3), co = tron1((ta - 0.35) / 0.25) * (1 - thoi)
        const HX = 262, HY = 694
        if (co > 0.01) chuyen(T[1], Mt, t, 1, co, [236, 800], [HX, HY]); else thaTua(T[1], Mt, t, 1)
        thaTua(T[0], Mt, t, -1)
        const EX = tron(HX + 40, tx, k), EY = tron(HY - 40, ty, k)
        que(mo(h * co, net(`M${HX - 14} ${HY + 14}L${f(EX)} ${f(EY)}`, '#fffdf6', 26) + net(`M${HX - 14} ${HY + 14}L${f(EX)} ${f(EY)}`, '#8a5a3a', 14) + cham(f(EX), f(EY), 17, '#e2402f', 'stroke="#fffdf6" stroke-width="6"') + cuon(HX, HY, -40, Mt)))
        // Ba bạn quay lưng nghiêng: chỉ thấy một mắt, đầu cùng quay theo que.
        let a = '', o = ''
        const AO = ['#f08a2e', '#2f9a8f', '#e86a94']
        ;[the.a, the.b, the.c].forEach((p, i) => {
          const m = x.vai['abc'[i]].m, chi = i === 1 ? tron1((ta - 5.85) / 0.35) : 0, quay = chi > 0.5
          m.matG.style.display = quay ? '' : 'none'
          if (quay) p.mat = ta > 6.5 ? 'vui' : 'tron'
          const benh = kep((tx - BAN_X[i]) / 200, -1, 1)
          let d = aoMau(AO[i])
          if (!quay) d += cham(f(19 * (thoi > 0.5 ? (i === 0 ? 0.9 : i === 2 ? -0.9 : 0.9) : benh)), -54, 5.4, '#fffdf6')
          a += theo(m, p, d)
          if (chi > 0.01) chuyen(Tb[i][1], m, p, 1, chi, m.raSan(p, [58, -44]), [690, 716]); else thaTua(Tb[i][1], m, p, 1)
          thaTua(Tb[i][0], m, p, -1)
        })
        ao(mo(h, a))
        if (ta > 6.2) o += mo(tron1((ta - 6.2) / 0.2), net('M700 694L704 660M722 704L744 678M672 690L660 668', '#f2a81a', 11)) + cham(704, 252, 46, 'none', `stroke="#e2231a" stroke-width="12" opacity="${r2(0.5 + 0.5 * S(ta * 10))}"`)
        if (ta > 5.25) o += chumSao([[330, 140, 34], [880, 130, 44], [890, 420, 26], [330, 400, 24]], ta, tron1((ta - 5.25) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 范: cô làm mẫu, trò làm theo khít khung ================= */
  NHAN_VAT.cogiaomau49 = { ...NHAN_VAT.cogiao, mon: (k) => NHAN_VAT.cogiao.mon(k).filter((q) => q.lop !== 'cam') }
  /** Ba thế: [khuỷu trái, chót trái, khuỷu phải, chót phải, nghiêng]. */
  const THE_MUA = [
    [[-50, -30], [-42, -6], [50, -30], [42, -6], 0],
    [[-64, -62], [-40, -116], [56, -30], [80, -60], -7],
    [[-56, -30], [-80, -60], [64, -62], [40, -116], 7],
  ]
  const tronThe = (a, b, u) => a.map((v, i) => (i === 4 ? tron(v, b[i], u) : tron2(v, b[i], u)))
  const TRO_X = [190, 512, 834]
  let DANG = null
  CANH.范 = {
    lon: 1, dat: 976, D: 8,
    vai: { co: { ai: 'cogiaomau49', x: 512, y: 560, lon: 3.3, them: ['mieng 0 cuoi 4.9 o 5.9 cuoi 6.8 cuoito'] }, a: { ai: 'hoctro', x: TRO_X[0], y: 974, lon: 3.5, them: ['mieng 0 cuoi 3.3 cuoito 4.0 cuoi 6.9 cuoito'] }, b: { ai: 'hoctro2', x: TRO_X[1], y: 974, lon: 3.5, them: ['mieng 0 cuoi 3.5 cuoito 4.0 cuoi 6.9 cuoito'] }, c: { ai: 'hoctro3', x: TRO_X[2], y: 974, lon: 3.5, them: ['mieng 0 cuoi 3.7 cuoito 4.0 cuoi 5.3 meo 6.5 o 6.9 cuoito'] } },
    dien: [],
    sua(the, ta) {
      for (const k of ['co', 'a', 'b', 'c']) { anTay(the[k], 'T'); anTay(the[k], 'P') }
      const c = the.co
      DANG = {}
      const dang = (tre, sai) => {
        let D = tronThe(THE_MUA[0], THE_MUA[1], tron1((ta - 0.6 - tre) / 0.35))
        D = tronThe(D, THE_MUA[2], tron1((ta - 4.05 - tre * 0.2) / 0.3))
        D = tronThe(D, THE_MUA[1], tron1((ta - 5.0 - tre * 0.2) / 0.3))
        if (sai) { const u = tron1((ta - 5.2) / 0.2) * (1 - tron1((ta - 6.25) / 0.35)); D = tronThe(D, [[-56, -26], [-78, -2], D[2], D[3], -7], u) }
        return D
      }
      DANG.co = dang(0); DANG.a = dang(1.8); DANG.b = dang(2.2); DANG.c = dang(2.6, true)
      for (const k of ['co', 'a', 'b', 'c']) { const p = the[k]; p.rot = DANG[k][4]; if (ta > 6.9) p.mat = 'vui' }
      if (ta > 5.45 && ta < 6.6) { c.gx = 0.9; c.gy = 0.8 }
      if (ta > 2.3 && ta < 4) for (const k of ['a', 'b', 'c']) the[k].gy = -0.7
    },
    dung(x) {
      const Mc = x.vai.co.m, K = ['co', 'a', 'b', 'c'], sau = lop(x, x.sau), T = K.map(() => [tay2(x), tay2(x)]), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        sau(mo(h, nen('#ffe9d6') + gach(978, '#e0b990', '#a8805a') + hop(70, 80, 300, 300, 14, '#3b6f5a', 'stroke="#c08a5a" stroke-width="18"') + net('M110 140l90 0M110 190l140 0M110 240l70 0', '#cfe8d8', 10) + hop(314, 560, 710, 640, 10, '#b9783f', VT) + hop(296, 548, 728, 576, 10, '#d8a257', VT)))
        const D = DANG
        // Tua theo thế múa.
        const sua_ = tron1((ta - 5.65) / 0.35) * (1 - tron1((ta - 6.7) / 0.3))
        K.forEach((ten, i) => {
          const m = x.vai[ten].m, p = the[ten], d = D[ten], co = i === 0
          const goc_ = (b) => [(co ? 23 : 22) * b, co ? -44 : -26], len_ = (q) => m.raSan(p, co ? [q[0] * 1.02, q[1] - 6] : q)
          let BT = len_(d[0]), CT = len_(d[1]), BP = len_(d[2]), CP = len_(d[3])
          if (co && sua_ > 0.001) { BP = tron2(BP, m.raSan(p, [62, -34]), sua_); CP = tron2(CP, m.raSan(p, [58, -54]), sua_) }
          den(T[i][0], m, p, -1, BT, CT); voi(T[i][1], m, p, goc_(1), BP, CP)
        })
        let o = ''
        // Cô cầm que nâng tua lệch của trò cuối.
        if (sua_ > 0.001) {
          const up = tron1((ta - 6.25) / 0.35), [a, b] = Mc.raSan(the.co, [58, -54]), [c0, c1] = x.vai.c.m.raSan(the.c, tron2([-78, 0], [-44, -108], up)), ex = tron(a, c0, sua_), ey = tron(b, c1 + 16, sua_)
          o += mo(sua_, net(`M${f(a - 14)} ${f(b - 18)}L${f(ex)} ${f(ey)}`, '#fffdf6', 26) + net(`M${f(a - 14)} ${f(b - 18)}L${f(ex)} ${f(ey)}`, '#d8a257', 15) + cuon(a, b, 45, Mc))
        }
        ;[0, 1, 2].forEach((i) => { const t0 = 2.75 + i * 0.4; if (ta > t0 && ta < t0 + 0.55) o += chumSao([[TRO_X[i] - 140, 750, 30], [TRO_X[i] + 140, 790, 24]], ta, 1, '#f2a81a') })
        if (ta > 6.6) o += chumSao([[690, 740, 36], [970, 760, 28], [960, 900, 24]], ta, tron1((ta - 6.6) / 0.3), '#f2a81a')
        if (ta > 7.0) o += chumSao([[170, 690, 30], [500, 694, 26], [320, 330, 34], [720, 300, 40]], ta, tron1((ta - 7.0) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 模: một khuôn, bánh nào cũng giống hệt ================= */
  const hoaD = (R, r, n = 8) => { let d = ''; for (let i = 0; i <= n; i++) { const a = (i / n) * PI * 2 - PI / 2, b = a - PI / n; if (!i) d = `M${f(C(a) * r)} ${f(S(a) * r)}`; else d += `Q${f(C(b) * R)} ${f(S(b) * R)} ${f(C(a) * r)} ${f(S(a) * r)}` } return d + 'Z' }
  const doi_ = (d, dx, dy) => d.replace(/(-?[\d.]+) (-?[\d.]+)/g, (_, a, b) => `${f(+a + dx)} ${f(+b + dy)}`)
  NHAN_VAT.khuonbanh49 = vat('Khuôn gỗ hoa', 372, 372, doi_(hoaD(204, 160), 0, -186), { x: 0, y: -300, to: 0 }, () => [], { mau: { mau: '#b9783f' } })
  /** Bánh trung thu hình hoa, tâm (0,0). */
  const banh49 = (vien_) => mien(hoaD(98, 76), '#e39a3c', 'stroke="#fffdf6" stroke-width="8"') + cham(0, 0, 50, '#f2b95a') + cham(0, 0, 50, 'none', `stroke="${vien_ ?? '#a8601c'}" stroke-width="7"`) + [0, 1, 2, 3].map((i) => `<ellipse cx="0" cy="-24" rx="12" ry="21" fill="none" stroke="${vien_ ?? '#a8601c'}" stroke-width="7" transform="rotate(${i * 90})"/>`).join('') + cham(0, 0, 9, vien_ ?? '#a8601c')
  const CHO_BANH = [150, 330, 510, 690, 870], GO_T = [1.4, 2.9, 3.55, 4.1, 4.6], AN_T = [0.6, 2.35, 3.15, 3.75, 4.3]
  const KX = 590, KY = 402
  CANH.模 = {
    lon: 1, dat: 980, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 172, y: 744, lon: 3.5, them: ['mieng 0 cuoi 1.4 o 1.8 cuoi 5.0 cuoito 5.6 0 6.2 cuoi 6.8 o 7.1 cuoito'] }, khuon: { ai: 'khuonbanh49', x: KX, y: KY + 186, lon: 1 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, k = the.khuon; anTay(p, 'T'); anTay(p, 'P'); k.dat = 0; p.dat = 0
      for (const t0 of GO_T) { const c = xung(ta, t0 - 0.12, t0 + 0.14); k.dy += 40 * c; k.q += 0.09 * rung(ta, t0, 30, 11) }
      k.q += 0.1 * rung(ta, 6.4, 30, 9)
      // Mực ấn mặt mình vào khuôn.
      const vao = tron1((ta - 5.45) / 0.35) * (1 - tron1((ta - 6.1) / 0.3))
      toiCho(p, vai.muc.m, tron(172, KX, vao), tron(744, KY + 196, vao) - 70 * S(PI * vao))
      p.q += 0.12 * xung(ta, 5.85, 6.05)
      if (ta < 5.0) { p.gx = 0.9; p.gy = 0.3 } else if (ta < 5.45) p.mat = 'vui'
      else if (ta > 6.4) { p.gx = 0.9; if (ta > 6.9) p.mat = 'long' }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mk = x.vai.khuon.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      // Mực phải đè lên khuôn lúc ấn mặt: đưa hình mực lên sau hình khuôn.
      const trong = el(x.truoc, 'g'); Mk.g.after(trong); trong.after(Mm.g)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, k = the.khuon
        sau(mo(h, nen('#e4f1df') + net('M70 120l130 0M760 130l150 0M400 90l80 0', '#c8e2c0', 16) + hop(-20, 700, 1044, 1044, 0, '#c98f56') + net('M-20 700L1044 700', '#8a5a30', 14) + net('M-20 810L1044 810M180 710l0 96M820 710l0 96', '#b07a44', 7)))
        const vao = tron1((ta - 5.45) / 0.35) * (1 - tron1((ta - 6.1) / 0.3))
        // Lòng khuôn: rỗng, có bột, hoặc in mặt mực.
        let long_ = mien(hoaD(124, 98), '#6b4020', 'stroke="#e0a86a" stroke-width="9"')
        const dangDay = AN_T.some((t0, i) => ta > t0 + 0.2 && ta < GO_T[i])
        if (dangDay) long_ += mien(hoaD(112, 88), '#f6e0b0')
        else {
          long_ += cham(0, 0, 54, 'none', 'stroke="#8f5c30" stroke-width="8"') + [0, 1, 2, 3].map((i) => `<ellipse cx="0" cy="-26" rx="12" ry="22" fill="none" stroke="#8f5c30" stroke-width="7" transform="rotate(${i * 90})"/>`).join('')
          if (ta > 6.0 && ta < 6.45) long_ = mien(hoaD(124, 98), '#6b4020', 'stroke="#e0a86a" stroke-width="9"') + mien('M0 -80C40 -80 70 -30 54 -14C40 -6 30 -6 34 14C44 34 48 58 40 74L-40 74C-48 58-44 34-34 14C-30 -6-40 -6-54 -14C-70 -30-40 -80 0 -80Z', '#3f2410')
        }
        const tay_cam = G(150, 40, 24, 1, hop(0, -30, 120, 30, 26, '#8a5a3a', VT))
        const khuon_ = tay_cam + long_ + mat2(0, -148, 34, 20, { gx: -0.6, gy: 0.6, kieu: ta > 7.0 ? 'vui' : GO_T.some((t0) => ta > t0 - 0.1 && ta < t0 + 0.2) ? 'nham' : chop(ta, 0.6) })
        // Bánh.
        let s = ''
        GO_T.forEach((t0, i) => {
          if (ta < t0) return
          const u = kep((ta - t0) / 0.38), X = tron(KX, CHO_BANH[i], muot(u)), Y = tron(KY, 900, muot(Math.min(1, u * 1.6))) - 60 * S(PI * Math.min(1, u * 1.6)), sq = rung(ta, t0 + 0.38, 26, 9)
          const nhay = ta > 5.0 && ta < 5.75 && S((ta - 5.0) / 0.75 * PI * 5) > -0.2
          s += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(360 * (1 - u) * (i % 2 ? 1 : -1) * (u > 0 ? 1 : 0))}) scale(${r2((0.95 + 0.12 * sq) * tron(1.2, 1, u))} ${r2((0.95 - 0.12 * sq) * tron(1.2, 1, u))})">${banh49(nhay ? '#e2231a' : null)}</g>`
          if (ta < t0 + 0.3) s += net(`M${KX - 220} ${KY + 170}l-40 24M${KX + 220} ${KY + 170}l40 24M${KX - 232} ${KY + 100}l-48 4M${KX + 232} ${KY + 100}l48 4`, '#f2a81a', 13)
        })
        sua1(trong, mo(h, theo(Mk, k, G(0, -186, 0, 1, khuon_))))
        ve(mo(h, s))
        Mm.matG.style.display = ta > 5.62 && ta < 6.2 ? 'none' : ''
        // Tua mực ấn bột.
        let lan = -1
        AN_T.forEach((t0, i) => { if (ta > t0 - 0.25 && ta < t0 + 0.35) lan = i })
        let c = ''
        if (lan >= 0 && vao < 0.01) {
          const t0 = AN_T[lan], u = tron1((ta - t0 + 0.25) / 0.3), ve_ = tron1((ta - t0 - 0.2) / 0.15)
          const bx = tron(330, KX - 30, u), by = tron(620, KY + 20, u)
          chuyen(T[1], Mm, p, 1, u * (1 - ve_), [360, 660], [bx - 10, by + 18])
          if (ta < t0 + 0.2) c += cham(f(bx), f(by), f(46), '#f6e0b0', 'stroke="#fffdf6" stroke-width="7"') + cuon(bx - 26, by + 36, 30, Mm)
        } else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        // Bánh mặt mực.
        if (ta > 6.4) {
          const ra = tron1((ta - 6.4) / 0.35), Y = tron(KY, KY - 8, ra) - 110 * S(PI * ra)
          const mat = mien(hoaD(98, 76), '#e39a3c', 'stroke="#fffdf6" stroke-width="7"') + cham(0, 0, 58, '#f2b95a') + mien('M0 -50C26 -50 44 -20 34 -10C26 -4 18 -4 22 8C28 20 30 34 25 46L-25 46C-30 34-28 20-22 8C-18 -4-26 -4-34 -10C-44 -20-26 -50 0 -50Z', '#a8601c') + cham(-10, -6, 7.5, '#fffdf6') + cham(10, -6, 7.5, '#fffdf6') + net('M-9 10Q0 20 9 10', '#fffdf6', 5.5)
          c += G(KX, Y, 0, tron(0.8, 1.75, ra), mat)
          if (ta > 6.75) c += chumSao([[KX - 220, KY - 90, 34], [KX + 230, KY - 60, 42], [KX + 200, KY + 140, 24]], ta, tron1((ta - 6.75) / 0.25), '#f2a81a')
        }
        o_(mo(h, c))
      }
    },
  }

  /* ================= 法: ném giày, chọc gậy đều hỏng, bắc thang thì được ================= */
  const DAT_P = 956
  const D_BONG = 'M0 -136C38 -136 68 -106 68 -68C68 -30 38 0 0 0C-38 0-68 -30-68 -68C-68 -106-38 -136 0 -136Z'
  NHAN_VAT.bongcay49 = vat('Quả bóng', 136, 136, D_BONG, { x: 0, y: -70, to: 0 }, () => [], { mau: { mau: '#e2554a' } })
  const giay_ = (k = 1) => `<g transform="scale(${k})">${mien(D_GIAY, '#8a5a3a', 'stroke="#fffdf6" stroke-width="9"')}${net('M-104 -18L106 -18', '#f2d3a0', 20)}${net('M4 -88L40 -68M-6 -108L30 -90', '#fffdf6', 12)}</g>`
  const gay_ = (x0, y0, x1, y1) => net(`M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`, '#fffdf6', 28) + net(`M${f(x0)} ${f(y0)}L${f(x1)} ${f(y1)}`, '#a8703f', 17)
  const thang_ = (x0, y0, x1, y1) => {
    const dx = x1 - x0, dy = y1 - y0, d = Math.hypot(dx, dy), nx = (-dy / d) * 52, ny = (dx / d) * 52
    const thanh = [-1, 1].map((s_) => `M${f(x0 + nx * s_)} ${f(y0 + ny * s_)}L${f(x1 + nx * s_)} ${f(y1 + ny * s_)}`).join('')
    const bac = [1, 2, 3, 4, 5, 6, 7].map((i) => `M${f(x0 + (dx * i) / 8 - nx)} ${f(y0 + (dy * i) / 8 - ny)}l${f(2 * nx)} ${f(2 * ny)}`).join('')
    return net(thanh + bac, '#fffdf6', 30) + net(thanh + bac, '#d8a257', 18)
  }
  const oNho = (x, k, ruot, dung) => G(x, 108, 0, k, hop(-70, -66, 70, 66, 20, '#fffdf6', `stroke="${dung ? '#2fa85a' : '#e2402f'}" stroke-width="10"`) + ruot + (dung ? cham(46, 44, 27, '#2fa85a', 'stroke="#fffdf6" stroke-width="6"') + net('M34 44l9 9l17 -17', '#fffdf6', 9) : cham(46, 44, 27, '#e2402f', 'stroke="#fffdf6" stroke-width="6"') + net('M36 34l20 20M56 34l-20 20', '#fffdf6', 9)))
  const BX = 664, BY = 368
  CANH.法 = {
    lon: 1, dat: DAT_P, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 318, y: DAT_P, lon: 3.3, them: ['mieng 0 ngang 0.6 o 1.2 meo 1.9 bi 2.5 meo 3.0 o 3.4 cuoi 4.4 cuoito 5.75 o 6.6 meo'] }, bong: { ai: 'bongcay49', x: BX, y: BY, lon: 1 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, b = the.bong; anTay(p, 'T'); anTay(p, 'P'); b.dat = 0
      const leo = tron1((ta - 3.8) / 0.65), xuong = tron1((ta - 4.95) / 0.4)
      const X = tron(tron(318, 540, leo), 776, xuong), Y = tron(tron(DAT_P, 640, leo), DAT_P, xuong)
      toiCho(p, vai.muc.m, X, Y); p.dat = leo > 0.03 && xuong < 0.97 ? 0 : 1
      if ((ta > 3.8 && ta < 4.45) || (ta > 4.95 && ta < 5.35)) { chanChay(p, ta * 2.8, 1); p.dy -= 3 * Math.abs(S(ta * 17)) }
      p.dy -= 24 * S(PI * kep((ta - 2.1) / 0.4))
      p.q += 0.2 * rung(ta, 5.82, 22, 7) + 0.1 * tron1((ta - 5.82) / 0.1)
      // Cầm được bóng: bóng đi theo tua trái.
      if (ta > 4.5) {
        const u = tron1((ta - 4.5) / 0.35), m = vai.muc.m, [a, c] = m.raSan(p, [-62, -30])
        toiCho(b, vai.bong.m, tron(BX, a, u), tron(BY, c + 68, u) - 190 * S(PI * u))
      } else b.q += 0.05 * rung(ta, 1.0, 20, 6)
      if (ta < 3.0) { p.gx = 0.9; p.gy = -0.9 } else if (ta < 3.45) { p.gy = -1 } else if (ta < 4.5) { p.gx = 0.8; p.gy = -0.6 } else if (ta < 5.82) p.mat = 'vui'
      else p.mat = ta > 6.7 ? 'xx' : 'xoay'
      if (ta > 1.15 && ta < 1.8) p.mat = 'buon'
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.bong.m, sau = lop(x, x.sau), thang = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], cam_ = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, b = the.bong
        // Cây: thân bên phải, cành đỡ quả bóng.
        let s = nen('#d4eefc') + may(180, 320, 0.75) + gach(DAT_P, '#b8d878', '#7ea044')
        s += mien('M892 960L902 190Q920 164 950 190L966 960Z', '#9a6a42', VT) + net('M924 430Q800 400 592 344M920 270Q860 230 782 222', '#fffdf6', 46) + net('M924 430Q800 400 592 344M920 270Q860 230 782 222', '#9a6a42', 32)
        for (const [a, c, r] of [[608, 168, 62], [708, 118, 78], [834, 100, 90], [956, 146, 84], [992, 262, 62], [880, 182, 74]]) s += cham(a, c, r, '#5fae52', 'stroke="#fffdf6" stroke-width="8"')
        sau(mo(h, s))
        const t_ = tron1((ta - 3.4) / 0.4)
        thang(mo(h * tron1((ta - 3.4) / 0.1), t_ > 0.01 ? thang_(tron(300, 440, t_), tron(1150, 970, t_), tron(520, 650, t_), tron(560, 360, t_)) : ''))
        // Mặt bóng.
        let d = net('M-60 -100Q0 -70 60 -100', '#fffdf6', 13) + net('M-58 -34Q0 -6 58 -34', '#fffdf6', 13) + mat2(0, -72, 24, 17, { gx: -0.5, gy: ta < 3 ? 0.7 : 0, kieu: ta > 4.6 ? 'vui' : chop(ta, 0.3) }) + net(ta < 4.4 ? 'M-13 -44Q0 -53 13 -44' : 'M-13 -52Q0 -38 13 -52', M.muc, 7)
        ve(mo(h, theo(Mb, b, d)))
        // Giày ném lên mắc trên cành, cuối cùng rơi trúng đầu.
        let c = ''
        const nem = kep((ta - 0.6) / 0.45), roi = kep((ta - 5.4) / 0.42)
        const [dx_, dy_] = Mm.raSan(p, [2, -106])
        if (ta > 0.25) {
          let X, Y, g
          if (ta < 0.6) { const [a, q] = Mm.raSan(p, [74, -56]); X = a; Y = q; g = -30 }
          else if (ta < 5.4) { X = tron(440, 800, nem); Y = tron(690, 216, nem) - 130 * S(PI * nem) + 6 * rung(ta, 1.05, 20, 6); g = tron(-30, 374, nem) }
          else { X = tron(800, dx_, roi); Y = tron(216, dy_, roi * roi); g = tron(14, -8, roi) + (ta > 5.82 ? 6 * rung(ta, 5.82, 20, 6) : 0) }
          c += G(X, Y, g, 0.78, `<g transform="translate(0 30)">${giay_()}</g>`)
        }
        // Gậy với không tới.
        const gay = tron1((ta - 1.7) / 0.25) * (1 - tron1((ta - 2.65) / 0.2))
        const [hx, hy] = Mm.raSan(p, [56, -56])
        if (gay > 0.02) { const voi_ = tron1((ta - 2.0) / 0.3); c += mo(gay, gay_(hx - 26, hy + 40, tron(hx + 60, 566, voi_), tron(hy - 90, 430, voi_))) }
        // Tua: ném giày, cầm gậy, lên lấy bóng.
        const nemT = tron1((ta - 0.3) / 0.2) * (1 - tron1((ta - 0.85) / 0.25)), lay = tron1((ta - 4.3) / 0.2) * (1 - tron1((ta - 4.52) / 0.2))
        const cam = ta > 4.5 ? tron1((ta - 4.5) / 0.3) : 0
        let cu = ''
        if (nemT > 0.01) chuyen(T[1], Mm, p, 1, nemT, Mm.raSan(p, [60, -30]), Mm.raSan(p, tron2([66, -46], [70, -98], tron1((ta - 0.55) / 0.18))))
        else if (gay > 0.01) { chuyen(T[1], Mm, p, 1, gay, Mm.raSan(p, [50, -22]), [hx, hy]); cu = mo(gay, cuon(hx, hy + 2, 50, Mm)) }
        else if (lay > 0.01) chuyen(T[1], Mm, p, 1, lay, [662, 520], [BX - 4, BY - 8])
        else thaTua(T[1], Mm, p, 1)
        if (cam > 0.01) chuyen(T[0], Mm, p, -1, cam, Mm.raSan(p, [-62, -12]), Mm.raSan(p, [-60, -30])); else thaTua(T[0], Mm, p, -1)
        cam_(mo(h, c + cu))
        let o = ''
        o += oNho(108, nay((ta - 1.2) / 0.3), giay_(0.46).replace('scale(0.46)', 'translate(-4 24) scale(0.46)'), false)
        o += oNho(264, nay((ta - 2.5) / 0.3), gay_(-42, 34, 30, -38), false)
        o += oNho(420, nay((ta - 4.7) / 0.3), net('M-38 46L-12 -46M6 46L32 -46M-30 18L14 18M-22 -8L22 -8M-15 -32L29 -32', '#c98f3e', 10), true)
        for (const [t0, a, q] of [[1.1, 800, 96], [2.3, 560, 410]]) if (ta > t0 && ta < t0 + 0.55) o += dauX(a, q, nay((ta - t0) / 0.2))
        if (ta > 3.0 && ta < 3.75) { const [a, q] = Mm.raSan(p, [0, -148]); o += G(a, q, 0, nay((ta - 3.0) / 0.25), cham(0, -6, 46, '#ffe14a', 'stroke="#fffdf6" stroke-width="9"') + hop(-20, 34, 20, 62, 6, '#8f8a80', 'stroke="#fffdf6" stroke-width="6"') + net('M-72 -6l-28 0M72 -6l28 0M-52 -58l-20 -20M52 -58l20 -20M0 -76l0 -28', '#f2a81a', 12)) }
        if (ta > 4.55 && ta < 5.2) o += tichXanh(820, 500, 0.7 * nay((ta - 4.55) / 0.3))
        if (ta > 5.82 && ta < 6.4) o += chumSao([[dx_ - 150, dy_ + 10, 40], [dx_ + 130, dy_ - 30, 34]], ta, 1, '#f2a81a')
        if (ta > 6.4) o += [0, 1, 2].map((i) => { const a = ta * 4 + (i * PI * 2) / 3; return ngoiSao(dx_ + 120 * C(a), dy_ - 96 + 24 * S(a), 24) }).join('')
        o_(mo(h, o))
      }
    },
  }
}
