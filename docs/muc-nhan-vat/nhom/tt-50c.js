/* CHỮ TRỪU TƯỢNG · 50. Di chuyển, được mất, biến hóa   (giao-viec-22.md)
   Mẻ 9: 化 汇 漫 扬 映 激 免 误 负 企. Hàm nhỏ ở đầu chép từ tt-50b.js. */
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
  /* ================= 化: người tuyết tan dưới nắng thành vũng nước rồi bay hơi thành mây ================= */
  NHAN_VAT.nguoituyet50 = vat49('Người tuyết', 380, 560, 'M0 -560C75 -560 125 -505 125 -435C125 -395 112 -365 90 -345C145 -315 180 -250 180 -175C180 -70 100 0 0 0C-100 0 -180 -70 -180 -175C-180 -250 -145 -315 -90 -345C-112 -365 -125 -395 -125 -435C-125 -505 -75 -560 0 -560Z', '#f4f8ff')
  const DAT_H = 920
  CANH.化 = {
    lon: 1, dat: DAT_H, D: 7.8,
    vai: { tuyet: { ai: 'nguoituyet50', x: 500, y: DAT_H } },
    dien: [],
    sua(the, ta) { const p = the.tuyet; p.mo = ta < 0.3 ? 1 : 0; p.dat = 0 },
    dung(x) {
      const sau = lop(x, x.sau), ve = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        const nang = tron1((ta - 0.5) / 0.8)
        let s = nen(pha('#bfe0ff', '#ffe9b8', tron1((ta - 0.8) / 2.5) * (1 - 0.5 * tron1((ta - 6.4) / 1))))
        const sy = tron(330, 170, nang), sr = 92 + 8 * S(ta * 3)
        s += cham(848, f(sy), f(sr), '#ffc22e', 'stroke="#fffdf6" stroke-width="10"')
        s += net([0, 1, 2, 3, 4, 5, 6, 7].map((i) => { const a = (i * PI) / 4 + ta * 0.25; return `M${f(848 + C(a) * (sr + 26))} ${f(sy + S(a) * (sr + 26))}l${f(C(a) * 44 * nang)} ${f(S(a) * 44 * nang)}` }).join(''), '#f2a81a', 15)
        s += hop(-20, DAT_H - 30, 1044, 1044, 0, '#9ccf66') + net(`M-20 ${DAT_H - 30}H1044`, '#6fa844', 11) + net('M90 960l10-26l10 26M880 968l10-28l10 28M760 940l8-20l8 20', '#5f9440', 9)
        sau(mo(h, s))
        // Chảy dần: u từ 0 (còn nguyên) tới 1 (vũng nước).
        const u = tron1((ta - 1.6) / 3.2), X = 500
        const rx1 = tron(178, 320, u), ry1 = tron(175, 34, u), cy1 = DAT_H - ry1
        const rx2 = tron(124, 210, u), ry2 = tron(120, 26, u), cy2 = tron(DAT_H - 438, DAT_H - 36, muot(u))
        const mau = pha('#ffffff', '#8fd0f2', u * 1.1), vien = pha('#a9c4e6', '#3f93c4', u)
        const E2 = (cx, cy, rx, ry, a) => `<ellipse cx="${f(cx)}" cy="${f(cy)}" rx="${f(rx)}" ry="${f(ry)}" ${a}/>`
        // Cổ (khối nối) để đầu không rời thân.
        const co = mien(`M${f(X - rx2 * 0.62)} ${f(cy2)}L${f(X + rx2 * 0.62)} ${f(cy2)}L${f(X + rx1 * 0.56)} ${f(cy1)}L${f(X - rx1 * 0.56)} ${f(cy1)}Z`, mau)
        const giotThan = u > 0.02 && u < 0.9 ? [-0.82, 0.74, -0.34].map((k, i) => ({ x: X + k * rx1, y: cy1 + ry1 * (0.45 + 0.4 * ((ta * 0.9 + i * 0.33) % 1)) })) : []
        let t = E2(X, cy1, rx1, ry1, `fill="${mau}" stroke="${vien}" stroke-width="16"`) + E2(X, cy2, rx2, ry2, `fill="${mau}" stroke="${vien}" stroke-width="16"`) + co + E2(X, cy1, rx1, ry1, `fill="${mau}"`) + E2(X, cy2, rx2, ry2, `fill="${mau}"`)
        for (const g of giotThan) t += giot(g.x, g.y, 1.1, '#8fd0f2')
        // Cành tay rụng dần.
        const roi = tron1((ta - 2.4) / 1.0)
        for (const b of [-1, 1]) {
          const gx_ = X + b * tron(rx1 * 0.9, 330, roi), gy_ = tron(cy1 - 70, DAT_H - 6, roi * roi)
          if (u < 0.985) t += `<g transform="translate(${f(gx_)} ${f(gy_)}) rotate(${f(b * 90 * roi * 0.45)}) scale(${b} 1)">${net('M0 0L96 -58M58 -35l6 -46M70 -43l44 4', '#fffdf6', 24)}${net('M0 0L96 -58M58 -35l6 -46M70 -43l44 4', '#7a4f2a', 14)}</g>`
        }
        // Khăn quàng: tụt theo cổ, rồi nổi trên vũng.
        const ky = tron(DAT_H - 322, DAT_H - 10, muot(u)), kw = tron(108, 78, u), kh = tron(46, 18, u), KX = X + 165 * muot(u)
        t += mien(`M${f(KX - kw)} ${f(ky - kh / 2)}Q${f(KX)} ${f(ky + kh * 0.5)} ${f(KX + kw)} ${f(ky - kh / 2)}L${f(KX + kw + 6)} ${f(ky + kh / 2)}Q${f(KX)} ${f(ky + kh * 1.5)} ${f(KX - kw - 6)} ${f(ky + kh / 2)}Z`, '#e2402f', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"')
        if (u < 0.85) t += mien(`M${f(KX - kw * 0.7)} ${f(ky + kh * 0.4)}L${f(KX - kw * 0.7 + 44)} ${f(ky + kh * 0.7)}L${f(KX - kw * 0.7 + 30 - 60 * u)} ${f(ky + kh + 92 * (1 - u))}L${f(KX - kw * 0.7 - 18 - 60 * u)} ${f(ky + kh + 84 * (1 - u))}Z`, '#e2402f', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"')
        // Cúc.
        if (u < 0.6) t += [0, 1].map((i) => cham(X, f(cy1 - ry1 * 0.2 + i * ry1 * 0.42), 14 * (1 - u), '#3d4650')).join('')
        // Mặt: mắt trôi xuống cùng đầu, vẫn cười.
        const nham = ta > 4.95 && ta < 5.8
        const my = cy2 - ry2 * 0.12
        if (ta < 6.35) t += mat2(X, my, tron(44, 70, u), tron(23, 18, u), { kieu: nham ? 'nham' : ta > 5.8 ? 'tron' : chop(ta, 0.8), gy: u > 0.2 ? 0.3 : -0.4 })
        const mm = tron(cy2 + 52, cy2 + 15, u)
        if (ta < 4.9 || (ta > 5.8 && ta < 6.35)) t += net(`M${f(X - 40)} ${f(mm)}Q${X} ${f(mm + tron(34, 13, u))} ${f(X + 40)} ${f(mm)}`, M.muc, 10)
        // Mũi cà rốt: rơi lúc 1,4.
        const rm = kep((ta - 1.4) / 0.45)
        const cx_ = tron(X + 4, X + 262, rm), cy_ = tron(DAT_H - 420, DAT_H - 14, rm * rm)
        t += G(cx_, cy_, 24 * rm, 1, mien('M-10 -18Q50 -14 100 6Q50 18 -10 18Q-24 0 -10 -18Z', '#f28c28', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'))
        // Mũ: đội trên đầu, cuối cùng nổi trên vũng.
        const dinh = cy2 - ry2 + 12, mu_x = tron(X, X - 214, muot(u)), mu_y = u < 1 ? tron(dinh, DAT_H - 26, u * u * u) : DAT_H - 26 + 4 * S(ta * 4)
        t += G(mu_x, mu_y, -16 * u + (u >= 1 ? 4 * S(ta * 3) : 0), 1, hop(-104, -14, 104, 16, 14, '#3d4650', 'stroke="#fffdf6" stroke-width="7"') + mien('M-66 -12L-60 -118H60L66 -12Z', '#3d4650', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + hop(-63, -40, 63, -12, 0, '#e2402f'))
        if (u > 0.85) t += net(`M${X - 230} ${DAT_H - 16}q30 -10 60 0M${X + 130} ${DAT_H - 12}q30 -10 60 0`, '#fffdf6', 8)
        ve(mo(h, t))
        let o = ''
        // Giọt đầu tiên.
        const g1 = kep((ta - 0.6) / 0.8)
        if (g1 > 0 && g1 < 1) o += giot(X - 104, DAT_H - 430 + 300 * g1 * g1, 1.5, '#8fd0f2')
        // Hơi nước bay lên thành đám mây mang khuôn mặt ấy.
        if (ta > 6.1) {
          const bay = tron1((ta - 6.4) / 0.9)
          for (let i = 0; i < 3; i++) { const v = ((ta - 6.1) * 0.9 + i / 3) % 1; o += net(`M${f(380 + i * 120)} ${f(DAT_H - 60 - v * 260)}q-30 -34 0 -68t0 -68`, '#fffdf6', 14 * S(PI * v)) }
          if (bay > 0.01) { const Y = tron(DAT_H - 130, 330, bay), k = tron(0.4, 2.0, bay); o += may(500, Y, k) + mat2(500, Y - 14, 56, 23, { kieu: 'vui' }) + net(`M466 ${f(Y + 24)}q34 30 68 0`, M.muc, 10) }
        }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 汇: ba con suối nhập thành một dòng sông lớn (nhìn từ trên) ================= */
  NHAN_VAT.dongsong50 = vat49('Sông', 320, 640, 'M-30 -640L30 -640C40 -520 150 -500 150 -380C150 -260 110 -200 160 0L-160 0C-110 -200 -150 -260 -150 -380C-150 -500 -40 -520 -30 -640Z', '#3f9fe8')
  const HOP = [512, 480]
  CANH.汇 = {
    lon: 1, dat: 1000, D: 7.6,
    vai: { song: { ai: 'dongsong50', x: 512, y: 1040 }, muc: { ai: 'muctinh', x: 512, y: 300, lon: 2.8, them: ['mieng 0 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, q = the.song; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0; q.dat = 0; q.mo = ta < 0.3 ? 1 : 0
      p.hien = ta < 4.3 ? 0.001 : 1
      const u = kep((ta - 4.3) / 2.9)
      // Thuyền giấy trôi từ suối giữa xuống.
      p.dx = (tron(494, 440, tron1((u - 0.62) * 2.8)) - 512) / (2.8 * 0.9); p.dy = (tron(-60, 900, u) - 300) / (2.8 * 0.9)
      p.rot += 5 * S(ta * 5); p.mat = 'vui'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), thuyen = el(x.truoc, 'g'), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.muc.m.g.before(ve.g_ || el(x.truoc, 'g'))
      const nen_ = el(x.truoc, 'g'); x.vai.muc.m.g.before(nen_)
      const SUOI = [[[30, -80], [110, 390], HOP, '#7fd0ff'], [[512, -30], [430, 220], HOP, '#3f9fe8'], [[994, -80], [914, 390], HOP, '#2f7ac8']]
      const B = (P0, P1, P2, t) => [(1 - t) * (1 - t) * P0[0] + 2 * t * (1 - t) * P1[0] + t * t * P2[0], (1 - t) * (1 - t) * P0[1] + 2 * t * (1 - t) * P1[1] + t * t * P2[1]]
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#a9dd7a')
        for (const [a, b] of [[120, 640], [880, 620], [80, 880], [940, 860], [300, 100], [730, 90], [200, 760], [840, 760]]) s += cham(a, b, 34, '#6fb04a', 'stroke="#fffdf6" stroke-width="5"') + cham(a + 12, b - 10, 12, '#8fcb63')
        sau(mo(h, s))
        const chay = tron1((ta - 0.5) / 2.1), lon_ = tron1((ta - 2.8) / 1.0)
        let t = ''
        // Sông lớn.
        if (lon_ > 0.005) {
          const Y = tron(HOP[1], 1060, lon_), w = 265 * tron1(lon_ * 1.8), n = 88 * tron1(lon_ * 3)
          const y1 = HOP[1] - 6, d = `M${f(512 - n)} ${y1}C${f(512 - n)} ${f(tron(y1, Y, 0.45))} ${f(512 - w)} ${f(tron(y1, Y, 0.4))} ${f(512 - w)} ${f(Y)}Q512 ${f(Y + 130 * tron1(lon_ * 2))} ${f(512 + w)} ${f(Y)}C${f(512 + w)} ${f(tron(y1, Y, 0.4))} ${f(512 + n)} ${f(tron(y1, Y, 0.45))} ${f(512 + n)} ${y1}Z`
          t += mien(d, '#3f9fe8', 'stroke="#fffdf6" stroke-width="12" stroke-linejoin="round"')
        }
        // Ba con suối.
        const duong = SUOI.map(([P0, P1, P2, m]) => { const q1 = [tron(P0[0], P1[0], chay), tron(P0[1], P1[1], chay)], e = B(P0, P1, P2, chay); return { d: `M${P0[0]} ${P0[1]}Q${f(q1[0])} ${f(q1[1])} ${f(e[0])} ${f(e[1])}`, e, m, P0, P1, P2 } })
        if (chay > 0.01) t += duong.map((q) => net(q.d, '#fffdf6', 104)).join('') + duong.map((q) => net(q.d, q.m, 84)).join('')
        // Gợn chảy.
        if (chay > 0.15) for (const q of duong) for (let i = 0; i < 3; i++) { const v = ((ta * 0.5 + i / 3) % 1) * chay, [a, b] = B(q.P0, q.P1, q.P2, v); if (v < chay - 0.15) t += net(`M${f(a - 18)} ${f(b)}q18 16 36 0`, '#e4f6ff', 10) }
        // Mắt ở đầu mỗi suối.
        if (ta > 0.5 && ta < 2.95) t += duong.map((q) => cham(f(q.e[0]), f(q.e[1]), 52, q.m) + mat2(q.e[0], q.e[1] - 4, 24, 17, { gy: 0.7, kieu: ta > 2.4 ? 'vui' : chop(ta, q.P0[0] / 300) })).join('')
        // Xoáy chỗ gặp.
        const xoay = tron1((ta - 2.6) / 0.35)
        if (xoay > 0.01) {
          t += cham(HOP[0], HOP[1], f(94 * xoay), '#3f9fe8', 'stroke="#fffdf6" stroke-width="8"')
          const a = ta * 4.5
          t += `<g transform="translate(${HOP[0]} ${HOP[1]}) rotate(${f(a * 57)}) scale(${r2(xoay)})">${net('M0 -62C42 -62 62 -28 58 6M0 62C-42 62 -62 28 -58 -6M0 -30C22 -30 32 -14 30 4M0 30C-22 30 -32 14 -30 -4', '#e4f6ff', 14)}</g>`
        }
        // Gợn trên sông lớn.
        if (lon_ > 0.3) for (let i = 0; i < 11; i++) { const v = (ta * 0.4 + i / 11) % 1, y = 610 + v * 430; if (y < tron(HOP[1], 1060, lon_) - 20) t += net(`M${f(512 - 22 + (((i * 97) % 220) - 110) * (0.6 + 1.1 * v))} ${f(y)}q22 18 44 0`, '#cfeeff', 11) }
        nen_.innerHTML = mo(h, t)
        // Mặt sông to vui, nằm bên phải dòng (thuyền trôi bên trái).
        let v = ''
        const mat_ = nay((ta - 3.8) / 0.4)
        if (mat_ > 0.01) v += G(664, 800, 0, 1.1 * mat_, mat2(0, 0, 32, 21, { kieu: ta > 4.6 ? 'vui' : 'tron', gy: 0.5 }) + net('M-30 44Q0 76 30 44', M.muc, 11) + cham(-56, 40, 14, '#7fc4f2') + cham(56, 40, 14, '#7fc4f2'))
        nen_.innerHTML = mo(h, t + v)
        // Thuyền giấy che phần dưới mực.
        let th = ''
        if (p.hien > 0.5) {
          const [bx, by] = Mm.raSan(p, [0, -6])
          th = G(bx, by, p.rot, 1, mien('M-132 -48L-56 -40L0 -70L56 -40L132 -48L78 34L-78 34Z', '#fffdf6', 'stroke="#8fa0b8" stroke-width="9" stroke-linejoin="round"') + net('M-56 -40L0 30L56 -40', '#8fa0b8', 7))
        }
        thuyen.innerHTML = mo(h, th)
        if (p.hien > 0.5) { const [bx, by] = Mm.raSan(p, [0, -6]); thaTua(T[1], Mm, p, 1); chuyen(T[0], Mm, p, -1, 1, Mm.raSan(p, [-66, -46]), Mm.raSan(p, [-62 - 8 * S(ta * 9), -92])) } else { thaTua(T[0], Mm, p, -1, 0); thaTua(T[1], Mm, p, 1, 0) }
        let o = ''
        if (ta > 2.65 && ta < 3.5) o += chumSao([[HOP[0] - 160, HOP[1] + 10, 44], [HOP[0] + 160, HOP[1] + 30, 38], [HOP[0], HOP[1] - 150, 34]], ta, 1, '#fffdf6')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 漫: quên khoá vòi, nước tràn bồn, lan khắp sàn sang phòng khách ================= */
  const SAN_M = 900, BON = [40, 360]
  NHAN_VAT.bontam50 = vat49('Bồn tắm', 320, 230, 'M-175 -230L175 -230C190 -230 190 -196 170 -196L150 -196L132 -60C126 -34 110 -26 90 -26L-90 -26C-110 -26 -126 -34 -132 -60L-150 -196L-170 -196C-190 -196 -190 -230 -175 -230Z', '#f4f8fb')
  const vit = (x, y, g, k = 1) => G(x, y, g, k, mien('M-56 -10C-70 -40 -40 -40 -30 -30C-6 -44 40 -44 56 -18C70 -26 76 -16 66 2C54 34 -40 36 -56 -10Z', '#ffd21f', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + cham(-30, -48, 32, '#ffd21f', 'stroke="#fffdf6" stroke-width="7"') + mien('M-58 -50Q-86 -46 -76 -34Q-62 -32 -54 -38Z', '#f2801f') + cham(-36, -54, 7, M.muc) + net('M-6 -8Q18 10 42 -10', '#e8a812', 8))
  CANH.漫 = {
    lon: 1, dat: SAN_M, D: 8,
    vai: { bon: { ai: 'bontam50', x: 200, y: SAN_M }, muc: { ai: 'muctinh', x: 790, y: SAN_M - 6, lon: 3.1, them: ['mieng 0 cuoi 3.0 o 3.6 bau 5.3 ngang 6.0 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, b = the.bon; anTay(p, 'T'); anTay(p, 'P'); b.dat = 0; p.dat = 0
      const chay = tron1((ta - 3.8) / 1.0), ghe = tron1((ta - 5.55) / 0.5)
      const X = tron(tron(790, 548, chay), 700, ghe)
      toiCho(p, vai.muc.m, X, tron(SAN_M - 6, SAN_M - 150, ghe) - 110 * S(PI * ghe) + (ta > 6.05 ? 8 * S(ta * 4) : 0))
      if ((ta > 3.8 && ta < 4.8)) { chanChay(p, ta * 2.6, 1); p.dy -= 9 * Math.abs(S(ta * 13)); p.rot -= 7 }
      if (ta < 3.0) { p.gy = 0.8 } else if (ta < 3.8) { p.mat = 'hoang'; p.dy -= 34 * xung(ta, 3.0, 3.45) } else if (ta < 5.0) { p.gx = -0.9 } else if (ta < 5.5) { p.gx = -0.9; p.mat = 'chat' } else p.mat = 'vui'
      if (ta > 6.05) p.rot += 3 * S(ta * 3.4)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), nuoc = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const tran = tron1((ta - 1.2) / 0.3), dang = tron1((ta - 1.6) / 3.0), khoa = tron1((ta - 5.05) / 0.25)
        let s = nen('#ffe9c9') + hop(-20, -20, 566, SAN_M, 0, '#cfeeea') + net([0, 1, 2, 3, 4].map((i) => `M-20 ${260 + i * 130}H560`).join('') + [0, 1, 2, 3, 4].map((i) => `M${90 + i * 110} 130V${SAN_M}`).join(''), '#eafaf7', 8)
        s += hop(-20, SAN_M, 1044, 1044, 0, '#c99a66') + net(`M-20 ${SAN_M}H1044`, '#8a5a30', 11)
        // Tranh và đèn phòng khách.
        s += hop(690, 210, 900, 370, 12, '#bfe6ff', 'stroke="#8a5a30" stroke-width="18"') + mien('M700 356L760 270L800 320L840 280L892 356Z', '#6fb04a')
        // Vách có cửa.
        s += hop(548, -20, 596, 420, 0, '#a8703f', 'stroke="#fffdf6" stroke-width="7"') + hop(532, 404, 612, 436, 8, '#8a5a30', 'stroke="#fffdf6" stroke-width="7"')
        // Ống và vòi.
        s += net('M400 900V506Q400 480 374 480H288Q262 480 262 506V524', '#fffdf6', 48) + net('M400 900V506Q400 480 374 480H288Q262 480 262 506V524', '#8fa0b8', 32) + hop(236, 514, 290, 538, 6, '#8fa0b8', 'stroke="#fffdf6" stroke-width="6"')
        sau(mo(h, s))
        let v = ''
        // Van khoá (quay khi mực vặn).
        const quay = tron1((ta - 5.05) / 0.35) * 260
        v += G(400, 690, quay, 1, net('M-44 0H44M0 -44V44', '#fffdf6', 34) + net('M-44 0H44M0 -44V44', '#e2402f', 22) + cham(0, 0, 17, '#f2c94c'))
        // Bồn đầy nước.
        v += `<ellipse cx="200" cy="${SAN_M - 222}" rx="${f(160)}" ry="${f(20 + 5 * S(ta * 7) * (1 - khoa))}" fill="#4fb8ec" stroke="#fffdf6" stroke-width="6"/>`
        if (khoa < 0.95) v += net(`M262 538V${SAN_M - 224}`, '#4fb8ec', 34 * (1 - khoa)) + net(`M256 ${f(545 + ((ta * 400) % 110))}v34`, '#d6f1ff', 9 * (1 - khoa)) + net(`M208 ${SAN_M - 232}q-20 -30 -40 -4M316 ${SAN_M - 232}q20 -34 44 -6`, '#bfe6ff', 11 * (1 - khoa))
        // Nước tràn qua mép.
        if (tran > 0.01) for (const [X, k] of [[34, 1], [356, 0.9], [96, 0.5]]) v += net(`M${X} ${SAN_M - 222}q${X > 200 ? 14 : -10} 20 ${X > 200 ? 12 : -8} ${f(212 * tran * k)}`, '#4fb8ec', 30 * k + 6)
        ve(mo(h, v))
        // Lớp nước trên sàn.
        let n = ''
        const phai = tron(330, 1060, tron1((ta - 1.6) / 1.9)), cao = SAN_M + 6 - 62 * dang
        if (dang > 0.005) {
          let d = `M-20 ${f(cao)}`
          for (let X = -20; X < phai - 60; X += 80) d += `q20 ${f(-12 - 3 * S(ta * 4 + X))} 40 0t40 0`
          d += `Q${f(phai + 20)} ${f(cao + 10)} ${f(phai)} 1044H-20Z`
          n += `<path d="${d}" fill="#4fb8ec" fill-opacity="0.82" stroke="#e4f6ff" stroke-width="9"/>`
        }
        // Ghế nổi.
        const ghe = tron1((ta - 5.3) / 0.35)
        if (ghe > 0.01) n += G(700, SAN_M - 40 + 8 * S(ta * 4) * (ta > 6 ? 1 : 0.4), 3 * S(ta * 3.4), ghe, hop(-150, -112, 150, -60, 20, '#e8722c', VD) + hop(-132, -60, -100, 30, 8, '#8a5a30', VD) + hop(100, -60, 132, 30, 8, '#8a5a30', VD))
        nuoc(mo(h, n))
        // Sách, tua.
        const [bx, by] = Mm.raSan(p, [0, -16])
        const doc_ = 1 - tron1((ta - 3.0) / 0.2)
        let o = ''
        if (ta < 3.6) {
          const roi = kep((ta - 3.05) / 0.5)
          o += G(bx + 150 * roi, by + 40 * roi + 90 * roi * roi, 50 * roi, 1, mien('M0 -30Q-50 -52 -96 -34V40Q-50 22 0 44Q50 22 96 40V-34Q50 -52 0 -30Z', '#2f7a5a', 'stroke="#fffdf6" stroke-width="8" stroke-linejoin="round"') + mien('M0 -24Q-42 -40 -82 -28V26Q-42 14 0 32Q42 14 82 26V-28Q42 -40 0 -24Z', '#fffdf6') + net('M-66 -14q26 -6 48 4M-66 6q26 -6 48 4M18 -10q26 -10 48 -4M18 10q26 -10 48 -4', '#8a7f6a', 6))
        }
        if (doc_ > 0.01) { for (const b of [-1, 1]) chuyen(T[(b + 1) / 2], Mm, p, b, doc_, Mm.raSan(p, [b * 56, -6]), [bx + b * 92, by + 18]) }
        else if (ta > 4.75 && ta < 5.55) { const k = tron1((ta - 4.75) / 0.25) * (1 - tron1((ta - 5.35) / 0.2)), a = (quay * PI) / 180; chuyen(T[0], Mm, p, -1, k, Mm.raSan(p, [-60, -40]), [424 + 14 * C(a), 690 + 26 * S(a)]); thaTua(T[1], Mm, p, 1) }
        else { thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1) }
        // Vịt: nổi từ bồn, trôi qua cửa, rồi đậu lên đầu mực.
        const troi = tron1((ta - 1.7) / 2.3), len_ = tron1((ta - 6.1) / 0.45)
        const vx0 = ta < 1.7 ? 130 : tron(130, 900, troi), vy0 = tron(SAN_M - 236, cao - 6, tron1((ta - 1.7) / 0.5)) + 7 * S(ta * 6)
        const [hx, hy] = Mm.raSan(p, [4, -116])
        o += vit(tron(vx0, hx, len_), tron(vy0, hy, len_) - 150 * S(PI * len_), 8 * S(ta * 5) * (1 - len_), 1)
        if (ta > 3.0 && ta < 3.7) o += chamThan(930, 520, nay((ta - 3.0) / 0.2)) + net('M690 880l-30 -34M890 880l30 -34M660 910h-44M920 910h44', '#e4f6ff', 13)
        o_(mo(h, o))
      }
    },
  }
  /* ================= 扬: xúc thóc tung cao, trấu bay ngang, hạt vàng rơi xuống ================= */
  NHAN_VAT.dongthoc50 = vat49('Đống thóc', 380, 150, 'M-190 0C-130 -30 -70 -150 0 -150C70 -150 130 -30 190 0Z', '#f0ab1e')
  NHAN_VAT.gamai50 = vat49('Gà mái', 180, 160, 'M-86 -96C-70 -110 -58 -90 -50 -84C-30 -96 0 -96 14 -86C10 -130 30 -160 52 -160C78 -160 90 -134 84 -108C92 -60 70 -26 20 -26C-40 -26 -80 -50 -86 -96Z', '#f7efe2')
  const DAT_T = 930, TX = 560
  CANH.扬 = {
    lon: 1, dat: DAT_T, D: 7.8,
    vai: { thoc: { ai: 'dongthoc50', x: TX, y: DAT_T + 4 }, ga: { ai: 'gamai50', x: 896, y: DAT_T }, muc: { ai: 'nongdan42', x: 240, y: DAT_T, lon: 3.3 } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, d = the.thoc, g = the.ga; anTay(p, 'T'); anTay(p, 'P'); d.dat = 0
      const n = [0.8, 2.4, 4.0].reduce((s, t0) => s + tron1((ta - t0 - 0.5) / 0.9), 0)
      d.hien = 0.62 + 0.18 * n + 0.04 * tron1((ta - 5.4) / 0.5); d.q += 0.02 * (rung(ta, 1.6, 18, 6) + rung(ta, 3.2, 18, 6) + rung(ta, 4.8, 18, 6))
      for (const t0 of [0.8, 2.4, 4.0]) { const cui = xung(ta, t0 - 0.45, t0), hat = xung(ta, t0 - 0.05, t0 + 0.5); p.rot += 13 * cui - 9 * hat; p.q += 0.12 * cui - 0.09 * hat }
      p.gx = 0.8; p.gy = 0
      if ((ta > 1.1 && ta < 1.9) || (ta > 2.7 && ta < 3.5) || (ta > 4.3 && ta < 5.3)) p.gy = -0.9
      p.mat = ta > 5.4 ? 'vui' : null
      g.gx = -0.8; g.dy -= 8 * Math.abs(S(ta * 7)) * (ta > 5.6 && ta < 6.6 ? 1 : 0); g.q += 0.06 * Math.max(0, S(ta * 5)) * (ta < 5.4 ? 1 : 0)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mg = x.vai.ga.m, sau = lop(x, x.sau), matga = el(x.truoc, 'g'), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.ga.m.g.after(matga)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, g = the.ga
        let s = nen('#cfe9ff') + cham(880, 160, 70, '#ffd34d', 'stroke="#fffdf6" stroke-width="9"') + may(640, 130, 0.7)
        // Nhà mái ngói và rặng cây xa.
        s += hop(-20, 610, 1044, 1044, 0, '#c9a474') + net('M-20 610H1044', '#a37f50', 11)
        s += [[660, 600, 70], [760, 580, 90], [860, 600, 70]].map(([a, b, r]) => cham(a, b - 20, r, '#6fb04a', 'stroke="#fffdf6" stroke-width="7"')).join('') + hop(690, 540, 830, 660, 8, '#e8cfa0', VT) + mien('M664 548L760 470L856 548Z', '#c4572c', VT) + hop(736, 590, 786, 660, 6, '#8a5a30')
        s += `<ellipse cx="${TX}" cy="${DAT_T + 6}" rx="300" ry="44" fill="#e9c98a" stroke="#fffdf6" stroke-width="8"/>`
        sau(mo(h, s))
        // Mắt gà, mỏ, mào, chân.
        Mg.matG.style.display = 'none'
        const phu = tron1((ta - 5.4) / 0.9)
        let m = mien('M34 -154q4 -28 20 -12q6 -22 20 -6q18 -4 8 20Z', '#d9261c', 'stroke="#fffdf6" stroke-width="4"') + mien('M82 -126L112 -112L82 -100Z', '#f2a81a', 'stroke="#fffdf6" stroke-width="4"') + net('M-10 -28V-2m-14 0h28M32 -28V-2m-14 0h28', '#e8912c', 9) + net('M-30 -74Q-4 -52 28 -66', '#d9cdb8', 10) + mat2(58, -126, 0, 13, { gx: -0.5, kieu: phu > 0.8 && ta < 6.6 ? 'nham' : chop(ta, 0.4) })
        // Trấu phủ lên gà.
        if (phu > 0.01) m += [[-60, -96], [-30, -92], [0, -90], [28, -156], [54, -164], [-72, -70], [-16, -72], [20, -76], [68, -148], [-44, -52], [42, -60]].map(([a, b], i) => { const k = kep(phu * 11 - i); return k <= 0 ? '' : `<ellipse cx="${a}" cy="${f(b - 90 * (1 - k))}" rx="17" ry="8" fill="#efdfb4" stroke="#b59a62" stroke-width="4" transform="rotate(${(i * 47) % 100 - 50} ${a} ${f(b - 90 * (1 - k))})"/>` }).join('')
        sua1(matga, mo(h, theo(Mg, g, m)))
        // Xẻng gỗ: cán cầm ngang thân, lưỡi thọc vào đống rồi hất lên.
        let goc_ = 0
        for (const t0 of [0.8, 2.4, 4.0]) goc_ += 24 * xung(ta, t0 - 0.45, t0) - 46 * xung(ta, t0 - 0.05, t0 + 0.6)
        const nghi = tron1((ta - 5.2) / 0.4)
        const A = [330, 838 + 10 * S(ta * 2)], a = ((10 + goc_ * (1 - nghi)) * PI) / 180, dai = 130
        const L = [A[0] + C(a) * dai, A[1] + S(a) * dai]
        let v = net(`M${f(A[0] - 92 * C(a))} ${f(A[1] - 92 * S(a))}L${f(L[0])} ${f(L[1])}`, '#fffdf6', 34) + net(`M${f(A[0] - 92 * C(a))} ${f(A[1] - 92 * S(a))}L${f(L[0])} ${f(L[1])}`, '#a8703f', 22)
        v += G(L[0], L[1], (a * 180) / PI, 1, mien('M-10 -30L78 -46Q96 0 78 46L-10 30Q-24 0 -10 -30Z', '#c98a4a', VD))
        const trenXeng = [0.8, 2.4, 4.0].some((t0) => ta > t0 - 0.2 && ta < t0 + 0.05)
        if (trenXeng) v += G(L[0], L[1], (a * 180) / PI, 1, [[20, -18], [46, -8], [30, 8], [60, 14], [52, -26]].map(([u, w]) => cham(u, w, 16, '#f0ab1e', 'stroke="#fffdf6" stroke-width="4"')).join(''))
        ve(mo(h, v))
        chuyen(T[1], Mm, p, 1, 1, Mm.raSan(p, [62, -6]), [A[0] + 8, A[1]]); chuyen(T[0], Mm, p, -1, 1, Mm.raSan(p, [-54, -2]), [A[0] - 74 * C(a), A[1] - 74 * S(a)])
        // Hạt vàng bay thẳng lên rồi rơi xuống; trấu nhạt bị gió thổi ngang sang phải.
        let o = ''
        for (const t0 of [0.8, 2.4, 4.0]) {
          for (let i = 0; i < 16; i++) {
            const u = (ta - t0 - (i % 5) * 0.05) / 1.25
            if (u <= 0 || u >= 1) continue
            const X = tron(470, TX - 120 + ((i * 97) % 240), muot(Math.min(1, u * 1.7))), Y = tron(850, DAT_T - 90 - (i % 3) * 14, u) - (440 + ((i * 61) % 130)) * S(PI * Math.min(1, u))
            o += `<ellipse cx="${f(X)}" cy="${f(Y)}" rx="17" ry="24" fill="#f0ab1e" stroke="#fffdf6" stroke-width="6" transform="rotate(${(i * 53) % 60 - 30} ${f(X)} ${f(Y)})"/>`
          }
          for (let i = 0; i < 9; i++) {
            const u = (ta - t0 - 0.3 - (i % 4) * 0.08) / 1.5
            if (u <= 0 || u >= 1) continue
            const X = tron(500, 1010, u) + ((i * 43) % 60), Y = 440 + ((i * 71) % 190) + 190 * u * u + 18 * S(u * 12 + i)
            o += mo(1 - tron1((u - 0.82) / 0.18), `<ellipse cx="${f(X)}" cy="${f(Y)}" rx="26" ry="10" fill="#efdfb4" stroke="#8f7a4a" stroke-width="5" transform="rotate(${f(u * 420 + i * 40)} ${f(X)} ${f(Y)})"/>`)
          }
        }
        // Gió từ trái.
        for (let i = 0; i < 3; i++) { const u = (ta * 0.55 + i * 0.33) % 1, X = -200 + u * 1300, Y = 260 + i * 110; o += mo(0.95, net(`M${f(X)} ${Y}q50 -18 100 0t90 -6q34 -8 24 -30`, '#fffdf6', 16)) }
        if (ta > 5.6) o += chumSao([[TX - 120, 700, 32], [TX + 90, 690, 40], [TX + 10, 630, 28]], ta, tron1((ta - 5.6) / 0.3), '#fffdf6')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 映: bóng mực dưới mặt hồ làm y hệt, lá rơi làm lay động ================= */
  const MEP_HO = 548
  CANH.映 = {
    lon: 1, dat: MEP_HO, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 470, y: MEP_HO - 4, lon: 3.3, them: ['mieng 0 cuoi 0.8 cuoito 2.0 cuoi 3.0 o 4.6 cuoi 6.3 o 7.0 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      p.gy = 0.95; p.q += 0.05
      p.rot += 14 * khoang(ta, 2.0, 2.9, 0.3)
      if (ta > 3.0 && ta < 3.6) { p.mat = 'hoang' } else if (ta > 4.9 && ta < 5.8) { p.gy = -0.7; p.gx = 0.9; p.mat = null } else if (ta > 6.3 && ta < 6.9) p.mat = 'hoang'; else if (ta > 6.9) p.mat = 'vui'
      p.dy -= 9 * xung(ta, 6.3, 6.6)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), bongG = el(x.sau, 'g'), mat_ = lop(x, x.sau), nhomTay = el(x.truoc, 'g'), T = [tay2(x, nhomTay), tay2(x, nhomTay)], o_ = lop(x)
      if (!Mm.g.id) Mm.g.id = maId('bongmuc50')
      nhomTay.id = maId('bongtay50')
      // Bóng nước: một bản sao lật ngược, lắc mềm khi có sóng.
      const DAI = 1, cao = (1044 - MEP_HO) / DAI, dai_ = []
      for (let i = 0; i < DAI; i++) {
        const id = maId('daiho50'), cp = el(bongG, 'clipPath', { id }); el(cp, 'rect', { x: -60, y: MEP_HO + i * cao - (i ? 2 : 0), width: 1144, height: cao + 4 })
        const g = el(bongG, 'g', { 'clip-path': `url(#${id})` }), t = el(g, 'g'), m = el(t, 'g', { transform: `matrix(1 0 0 -1 0 ${2 * MEP_HO})` })
        el(m, 'use', { href: '#' + Mm.g.id }); el(m, 'use', { href: '#' + nhomTay.id }); const la = el(m, 'g')
        dai_.push({ t, la })
      }
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const toi_ = tron1((ta - 4.8) / 0.9)
        let s = nen(pha('#cfeaff', '#55619c', toi_)) + mien(`M-20 ${MEP_HO - 90}Q200 ${MEP_HO - 190} 420 ${MEP_HO - 80}Q700 ${MEP_HO - 220} 1044 ${MEP_HO - 70}V${MEP_HO}H-20Z`, pha('#8fc97a', '#3f6a5a', toi_))
        // Cây bên phải.
        s += net(`M930 ${MEP_HO}Q946 380 906 250`, '#fffdf6', 50) + net(`M930 ${MEP_HO}Q946 380 906 250`, '#8a5a30', 34) + [[900, 190, 110], [990, 250, 80], [812, 240, 74]].map(([a, b, r]) => cham(a, b, r, pha('#4f9a4a', '#2f5a52', toi_), 'stroke="#fffdf6" stroke-width="8"')).join('')
        const ty = tron(560, 170, tron1((ta - 5.0) / 0.9))
        if (ta > 5.0) s += cham(170, f(ty), 76, '#fdf1c0', 'stroke="#fffdf6" stroke-width="9"')
        // Mặt hồ.
        s += hop(-20, MEP_HO, 1044, 1044, 0, pha('#7cc8ee', '#2f4a86', toi_))
        sau(mo(h, s))
        bongG.setAttribute('opacity', r2(h))
        // Gợn sóng méo bóng.
        const meo = tron1((ta - 3.15) / 0.25) * (1 - tron1((ta - 4.2) / 0.55))
        dai_.forEach(({ t }) => t.setAttribute('transform', `translate(470 ${MEP_HO}) skewX(${f(9 * meo * S(ta * 10))}) scale(${r2(1 + 0.05 * meo * S(ta * 13))} ${r2(1 + 0.09 * meo * S(ta * 8 + 1))}) translate(-470 ${-MEP_HO})`))
        // Bóng nháy mắt trước mực.
        const nhay = ta > 6.05 && ta < 6.75
        dai_.forEach(({ la }) => { sua1(la, nhay ? nhayMat(Mm, p, 1) : '') })
        let w = mo(0.2, hop(-20, MEP_HO, 1044, 1044, 0, pha('#7cc8ee', '#2f4a86', toi_)))
        if (ta > 5.0) { const my = 2 * MEP_HO - ty; if (my < 1100) w += `<ellipse cx="170" cy="${f(my)}" rx="${f(76 + 8 * S(ta * 5))}" ry="70" fill="#fdf1c0" opacity="0.85"/>` + net(`M110 ${f(my - 22)}h120M96 ${f(my + 20)}h148`, pha('#7cc8ee', '#2f4a86', toi_), 9) }
        w += net([[120, 640], [820, 700], [230, 900], [720, 930], [900, 580]].map(([a, b], i) => `M${f(a + 20 * S(ta * 1.4 + i))} ${b}h${70 + (i % 2) * 40}`).join(''), '#e4f6ff', 10)
        // Vệt sóng cắt ngang bóng lúc lá rơi.
        if (meo > 0.02) for (let i = 0; i < 5; i++) { const y = MEP_HO + 70 + i * 72, b = 13 * S(ta * 9 + i * 1.7); let d = `M250 ${f(y)}`; for (let k = 0; k < 4; k++) d += `q28 ${f(k % 2 ? b + 16 : -b - 16)} 55 0t55 0`; w += net(d, '#7cc8ee', f((15 - i) * meo)) }
        // Bờ cỏ mỏng ngay mép nước.
        w += net(`M-20 ${MEP_HO}H1044`, '#fffdf6', 26) + net(`M-20 ${MEP_HO - 3}H1044`, '#6fa844', 16) + net(`M110 ${MEP_HO - 10}l-8 -34M130 ${MEP_HO - 10}l8 -40M840 ${MEP_HO - 10}l-8 -30M862 ${MEP_HO - 10}l10 -36M700 ${MEP_HO - 10}l0 -28`, '#5f9440', 11)
        mat_(mo(h, w))
        // Mực vẫy (bóng vẫy theo vì là bản sao).
        const vay = tron1((ta - 0.8) / 0.25) * (1 - tron1((ta - 1.8) / 0.25))
        if (vay > 0.01) chuyen(T[0], Mm, p, -1, vay, Mm.raSan(p, [-70, -40]), Mm.raSan(p, [-64 - 12 * S(ta * 13), -100])); else thaTua(T[0], Mm, p, -1)
        thaTua(T[1], Mm, p, 1)
        // Lá rơi và vòng sóng.
        let o = ''
        const roi = kep((ta - 2.2) / 0.85), LX = 640, LY = 690
        if (roi > 0) {
          const lx = tron(860, LX, roi) + 50 * S(roi * 9) * (1 - roi), ly = tron(260, LY, roi * roi) + 3 * S(ta * 4) * (roi >= 1 ? 1 : 0)
          o += G(lx, ly, roi < 1 ? 40 * S(roi * 11) : 8 * S(ta * 2), 1, mien('M-48 0Q-10 -38 48 0Q-10 38 -48 0Z', '#e8a52c', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + net('M-46 0H44', '#a8661a', 7))
        }
        for (let i = 0; i < 3; i++) { const u = (ta - 3.05 - i * 0.32) / 1.1; if (u > 0 && u < 1) o += `<ellipse cx="${LX}" cy="${LY + 8}" rx="${f(30 + u * 320)}" ry="${f(12 + u * 92)}" fill="none" stroke="#fffdf6" stroke-width="${f(13 * (1 - u) + 3)}" opacity="${r2(1 - u)}"/>` }
        if (ta > 3.04 && ta < 3.4) o += giot(LX - 60, LY - 40 - 140 * (ta - 3.04), 0.9, '#e4f6ff') + giot(LX + 56, LY - 30 - 120 * (ta - 3.04), 0.8, '#e4f6ff')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 激: thả kẹo vào chai nước ngọt, bọt phun cao, mực bị đẩy lên đỉnh cột ================= */
  NHAN_VAT.chai50 = vat49('Chai nước ngọt', 240, 410, 'M-42 -410L42 -410L42 -382L32 -374L32 -332C40 -296 120 -270 120 -196L120 -34C120 -10 104 0 80 0L-80 0C-104 0 -120 -10 -120 -34L-120 -196C-120 -270 -40 -296 -32 -332L-32 -374L-42 -382Z', '#3fae6a')
  const DAT_C = 950, CX = 580, MIENG = 540
  CANH.激 = {
    lon: 1, dat: DAT_C, D: 7.8,
    vai: { chai: { ai: 'chai50', x: CX, y: DAT_C }, muc: { ai: 'muctinh', x: 300, y: 690, lon: 2.5, them: ['mieng 0 cuoi 1.4 ngang 1.9 o 2.6 cuoito 5.2 o 6.2 ngang 6.9 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, c = the.chai; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0; c.dat = 0
      const soi = tron1((ta - 1.8) / 0.5), phun = tron1((ta - 2.4) / 0.35), xep = tron1((ta - 5.1) / 0.55)
      c.q += -0.09 * soi * (1 - tron1((ta - 2.4) / 0.3)) + 0.02 * S(ta * 26) * phun * (1 - xep) + 0.13 * xung(ta, 6.3, 6.75)
      c.rot += 5 * S(ta * 34) * tron1((ta - 1.8) / 0.2) * (1 - tron1((ta - 2.5) / 0.2))
      let X = 300, Y = 690
      if (ta > 2.4) { X = tron(300, CX, phun); Y = tron(690, 352, phun) + 22 * S((ta - 2.7) * 4.6) * phun * (1 - xep) - 90 * S(PI * phun) * 0.4 }
      if (ta > 5.1) { X = tron(CX, 850, xep); Y = tron(352, DAT_C - 6, xep * xep) - 120 * S(PI * xep) }
      toiCho(p, vai.muc.m, X, Y)
      if (ta < 1.4) { p.gx = 0.9; p.gy = 0.7 } else if (ta < 2.4) { p.gx = 0.9; p.gy = 0.8; if (ta > 1.8) p.mat = 'hoang' } else if (ta < 5.1) p.mat = 'vui'; else if (ta < 6.2) p.mat = 'hoang'; else p.mat = ta > 6.9 ? 'vui' : 'do'
      p.rot += 9 * S(ta * 7) * phun * (1 - tron1((ta - 5.0) / 0.3))
      p.q += 0.13 * xung(ta, 5.62, 5.95)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.chai.m, sau = lop(x, x.sau), thang = lop(x, x.sau), nhan = el(x.truoc, 'g'), cot = el(x.truoc, 'g'), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.chai.m.g.after(cot, nhan)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, c = the.chai
        let s = nen('#ffe6c2') + hop(-20, DAT_C - 24, 1044, 1044, 0, '#c98f56') + net(`M-20 ${DAT_C - 24}H1044`, '#8a5a30', 11)
        sau(mo(h, s))
        // Thang gỗ.
        let t = net(`M236 ${DAT_C}L262 660M384 ${DAT_C}L352 660`, '#fffdf6', 34) + net(`M236 ${DAT_C}L262 660M384 ${DAT_C}L352 660`, '#a8703f', 22) + [760, 850].map((y) => net(`M254 ${y}H366`, '#a8703f', 18)).join('') + hop(216, 686, 396, 716, 8, '#a8703f', VD)
        thang(mo(h, t))
        // Nhãn chai, mắt, nắp.
        Mc.matG.style.display = 'none'
        const phun = tron1((ta - 2.4) / 0.35), xep = tron1((ta - 5.1) / 0.55), soi = tron1((ta - 1.8) / 0.5)
        const tron_ = ta > 1.4 && ta < 2.4, met = ta > 5.3
        let n0 = ''
        // Bọt sủi trong cổ chai.
        if (soi > 0.01) for (let i = 0; i < 12; i++) { const u = (ta * 1.6 + i * 0.083) % 1; n0 += cham(f(-70 + ((i * 53) % 140) * (1 - u * 0.7) + 40 * u * 0.4), f(-40 - u * 330), f((8 + (i % 3) * 5) * soi), '#fffdf6', 'opacity="0.9"') }
        let n = n0 + hop(-120, -214, 120, -60, 10, '#e2402f', 'stroke="#fffdf6" stroke-width="8"')
        n += mat2(0, -158, 46, tron_ ? 33 : 27, { gy: tron_ ? -0.8 : phun > 0.5 && !met ? -0.6 : 0, kieu: ta > 6.75 ? 'vui' : met && ta < 6.3 ? 'nham' : chop(ta, 0.3) })
        n += net(tron_ ? 'M-14 -96q14 -18 28 0q-14 18 -28 0' : ta > 6.3 && ta < 6.8 ? 'M-20 -100q20 -26 40 0q-20 26 -40 0' : 'M-24 -102Q0 -82 24 -102', '#fffdf6', 10)
        n += net('M-88 -238Q-94 -262 -60 -292', '#bff0cf', 16)
        sua1(nhan, mo(h, theo(Mc, c, n)))
        // Cột bọt.
        const cao = phun * (1 - xep)
        let k = ''
        if (cao > 0.01) {
          const [mx, my] = Mc.raSan(c, [0, -408]), dinh = tron(my, p.hien ? Mm.raSan(p, [0, -8])[1] : 352, 1) , D0 = tron(my, Math.min(my, ta < 5.1 ? dinh : 360), cao)
          k += net(`M${f(mx)} ${f(my)}Q${f(mx + 24 * S(ta * 9))} ${f((my + D0) / 2)} ${f(CX)} ${f(D0)}`, '#d9f2ff', 108 * Math.min(1, cao * 1.4)) + net(`M${f(mx)} ${f(my)}Q${f(mx + 24 * S(ta * 9))} ${f((my + D0) / 2)} ${f(CX)} ${f(D0)}`, '#fffdf6', 66 * Math.min(1, cao * 1.4))
          for (let i = 0; i < 9; i++) { const u = (ta * 1.3 + i * 0.111) % 1, b = i % 2 ? 1 : -1; k += cham(f(mx + b * (52 + 14 * S(i * 3)) * cao), f(tron(my, D0, u)), f((20 + (i % 3) * 8) * cao), '#eaf8ff', 'stroke="#8fc6e8" stroke-width="5"') }
          for (const [a, b, r] of [[-86, 6, 44], [-34, 26, 54], [34, 28, 54], [86, 4, 44], [0, 48, 50]]) k += cham(f(CX + a * cao), f(D0 + b), f(r * cao), '#fffdf6', 'stroke="#8fc6e8" stroke-width="5"')
          for (let i = 0; i < 8; i++) { const u = (ta * 1.5 + i * 0.125) % 1, b = i % 2 ? 1 : -1; k += cham(f(CX + b * (90 + u * 170)), f(D0 + 40 - 130 * S(PI * u) + 300 * u * u), 13 * cao, '#eaf8ff', 'stroke="#8fc6e8" stroke-width="4"') }
        }
        sua1(cot, mo(h, k))
        // Viên kẹo mực thả vào chai.
        const tha = kep((ta - 0.95) / 0.45)
        const [mx, my] = Mc.raSan(c, [0, -420])
        const giu_ = [Mm.raSan(p, [78, -62])[0], Mm.raSan(p, [78, -62])[1]]
        let v = ''
        const kx = ta < 0.95 ? tron(giu_[0], mx - 26, tron1((ta - 0.4) / 0.5)) : tron(mx - 26, mx, tha), ky = ta < 0.95 ? tron(giu_[1], 468, tron1((ta - 0.4) / 0.5)) : tron(468, my + 60, tha * tha)
        if (ta < 1.4) v += cham(f(kx), f(ky), 34, '#f2568a', 'stroke="#fffdf6" stroke-width="8"') + net(`M${f(kx - 14)} ${f(ky - 12)}q14 -10 28 0`, '#ffd0de', 9)
        // Bọt phủ lên mực lúc cuối (chừa mắt).
        const phu = nay((ta - 5.75) / 0.3)
        if (phu > 0.01) v += theo(Mm, p, [[-12, -108, 17], [10, -112, 14], [0, -92, 12], [-34, -24, 13], [32, -20, 14], [28, -84, 11], [-30, -86, 10], [2, -18, 11]].map(([a, b, r]) => cham(a, b, f(r * phu), '#fffdf6', 'stroke="#b9cbe6" stroke-width="1.6"')).join(''))
        ve(mo(h, v))
        const dua = tron1((ta - 0.15) / 0.3) * (1 - tron1((ta - 1.45) / 0.3))
        if (dua > 0.01) chuyen(T[1], Mm, p, 1, dua, Mm.raSan(p, [62, -30]), [kx - 26, ky + 8]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let o = ''
        // Ợ.
        if (ta > 6.35 && ta < 7.3) { const u = (ta - 6.35) / 0.95; o += cham(f(mx + 20 * S(u * 7)), f(my - 40 - 230 * u), f(20 + 46 * u), '#eaf8ff', `stroke="#8fc6e8" stroke-width="7" opacity="${r2(1 - tron1((u - 0.8) / 0.2))}"`) }
        if (ta > 2.4 && ta < 2.9) o += net(`M${CX - 170} ${MIENG}l-70 -30M${CX + 170} ${MIENG}l70 -30M${CX - 160} ${MIENG + 70}h-76M${CX + 160} ${MIENG + 70}h76`, '#f2a81a', 16)
        o_(mo(h, o))
      }
    },
  }
  /* ================= 免: tới lượt mực con thì không lấy tiền, vé 0 đồng ================= */
  NHAN_VAT.quayve50 = vat49('Quầy vé', 300, 560, 'M-150 0L-150 -440L-180 -440L-140 -550C-138 -560 -130 -560 -120 -560L120 -560C130 -560 138 -560 140 -550L180 -440L150 -440L150 0Z', '#e2554a')
  const DAT_V = 940, QV = 190
  const dongXu = (x, y, k = 1) => G(x, y, 0, k, cham(0, 0, 34, '#ffd23c', 'stroke="#fffdf6" stroke-width="7"') + cham(0, 0, 20, 'none', 'stroke="#c98a12" stroke-width="7"'))
  CANH.免 = {
    lon: 1, dat: DAT_V, D: 8,
    vai: {
      quay: { ai: 'quayve50', x: QV, y: DAT_V }, ban: { ai: 'muctinh', x: QV, y: 740, lon: 1.8, them: ['mieng 0 cuoi 3.3 cuoito 4.8 cuoi 5.8 ngang'] },
      nl1: { ai: 'muctinh', x: 520, y: DAT_V, lon: 2.9, them: ['mieng 0 cuoi'] }, nl2: { ai: 'muctinh', x: 1200, y: DAT_V, lon: 2.9, them: ['mieng 0 cuoi'] },
      chu_: { ai: 'muctinh', x: 1200, y: DAT_V, lon: 3.1, them: ['mieng 0 cuoi 6.7 ngang 7.0 meo'] }, con: { ai: 'muctinh', x: 1200, y: DAT_V, lon: 2.3, them: ['mieng 0 cuoi 3.6 o 4.3 cuoito'] },
    },
    dien: [],
    sua(the, ta, vai) {
      const { quay, ban, nl1, nl2, chu_, con } = the
      quay.dat = 0; ban.dat = 0
      for (const p of [ban, nl1, nl2, chu_, con]) { anTay(p, 'T'); anTay(p, 'P'); p.dat = p === ban ? 0 : 1 }
      // Người lớn thứ nhất: trả xu rồi vào cổng.
      const a = tron1((ta - 1.15) / 0.65)
      toiCho(nl1, vai.nl1.m, tron(500, 850, a), DAT_V); nl1.hien = 1 - tron1((ta - 1.65) / 0.25); if (nl1.hien < 0.02) nl1.hien = 0.001
      nl1.gx = a > 0 ? 0.9 : -0.9; if (a > 0 && a < 1) nl1.dy -= 9 * Math.abs(S(ta * 13))
      // Người thứ hai.
      const v = tron1((ta - 1.6) / 0.4), b = tron1((ta - 2.35) / 0.5)
      toiCho(nl2, vai.nl2.m, tron(tron(880, 500, v), 850, b), DAT_V); nl2.hien = ta < 1.75 ? 0.001 : 1 - tron1((ta - 2.7) / 0.2); if (nl2.hien < 0.02) nl2.hien = 0.001
      nl2.gx = b > 0 ? 0.9 : -0.9; if ((v > 0 && v < 1) || (b > 0 && b < 1)) nl2.dy -= 9 * Math.abs(S(ta * 13))
      // Mực con.
      const toiQ = tron1((ta - 2.65) / 0.45), vao = tron1((ta - 4.75) / 0.9)
      toiCho(con, vai.con.m, tron(tron(880, 480, toiQ), 884, vao), DAT_V); con.hien = ta < 2.7 ? 0.001 : 1
      if (toiQ > 0 && toiQ < 1) con.dy -= 9 * Math.abs(S(ta * 13))
      if (vao > 0 && vao < 1) { con.dy -= 34 * Math.abs(S(ta * 10)); con.rot += 8 * S(ta * 10) }
      con.gx = vao > 0 ? 0.6 : -0.9; if (ta > 3.5 && ta < 4.3) con.mat = 'hoang'; else if (ta > 4.3) con.mat = 'vui'
      // Ông chú giả lùn.
      const c = tron1((ta - 5.55) / 0.55), lun = tron1((ta - 6.15) / 0.35)
      toiCho(chu_, vai.chu_.m, tron(940, 480, c), DAT_V); chu_.hien = ta < 5.6 ? 0.001 : 1
      chu_.q += 0.23 * lun; if (lun > 0.01) chu_.chan = (i, [a, b]) => [a * (1 + 0.55 * lun), b]; if (c > 0 && c < 1) chu_.dy -= 9 * Math.abs(S(ta * 13))
      chu_.gx = -0.9; if (ta > 6.9) { chu_.mat = 'chat'; chu_.rot += 3 * S(ta * 20) }
      ban.gx = 0.9; if (ta > 3.3 && ta < 4.0) { ban.rot += 7 * S(ta * 15) } if (ta > 3.4 && ta < 5.8) ban.mat = 'vui'; if (ta > 6.3) { ban.mat = 'gian' }
    },
    dung(x) {
      const Mq = x.vai.quay.m, Mb = x.vai.ban.m, sau = lop(x, x.sau), tuong = el(x.truoc, 'g'), mep = el(x.truoc, 'g'), ve = lop(x), Tb = [tay2(x), tay2(x)], Tn1 = tay2(x), Tn2 = tay2(x), Tc = tay2(x), o_ = lop(x)
      x.vai.quay.m.g.after(tuong); x.vai.ban.m.g.after(mep)
      // Áo vẽ ngay trên từng người, để áo người sau không đè mặt người trước.
      const AO = [['nl1', '#3f7fc9'], ['nl2', '#2a9d8f'], ['chu_', '#8a5a30'], ['con', '#ff8ac0']].map(([k, m]) => { const g = el(x.truoc, 'g'); x.vai[k].m.g.after(g); return [k, m, g] })
      const cong = el(x.sau, 'g')
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), { quay, ban, nl1, nl2, chu_, con } = the
        let s = nen('#cfe9ff') + may(520, 170, 0.8) + hop(-20, DAT_V - 24, 1044, 1044, 0, '#e3c795') + net(`M-20 ${DAT_V - 24}H1044`, '#b99a66', 11)
        // Cổng khu vui chơi.
        s += net('M760 940V470Q870 340 980 470V940', '#fffdf6', 58) + net('M760 940V470Q870 340 980 470V940', '#7c5ac8', 40) + cham(870, 376, 34, '#ffd23c', 'stroke="#fffdf6" stroke-width="7"')
        for (const [X, Y, m] of [[760, 420, '#e2402f'], [980, 420, '#2fa85a']]) s += net(`M${X} ${Y + 40}V${Y}`, '#6b4224', 8) + mien(`M${X - 34} ${Y - 58}a34 40 0 1 0 68 0a34 40 0 1 0-68 0Z`, m, 'stroke="#fffdf6" stroke-width="7"')
        sau(mo(h, s))
        // Mặt quầy: ô cửa nơi mực bán vé ngồi.
        Mq.matG.style.display = 'none'
        let n = hop(-118, -420, 118, -190, 26, '#ffe9c9', 'stroke="#fffdf6" stroke-width="12"') + net('M-150 -446H150', '#fffdf6', 16) + [-120, -60, 0, 60, 120].map((X) => net(`M${X} -548L${f(X * 1.25)} -452`, '#fffdf6', 24)).join('')
        sua1(tuong, mo(h, theo(Mq, quay, n)))
        sua1(mep, mo(h, theo(Mq, quay, hop(-150, -206, 150, -178, 8, '#8a5a30', 'stroke="#fffdf6" stroke-width="7"'))))
        for (const [k, m, g] of AO) sua1(g, mo(h, the[k].hien > 0.5 ? theo(x.vai[k].m, the[k], aoMau(m)) : ''))
        // Vạch đo chiều cao: thấp hơn vạch thì được miễn.
        let v = net(`M366 ${DAT_V}V${DAT_V - 300}`, '#fffdf6', 30) + net(`M366 ${DAT_V}V${DAT_V - 300}`, '#8fa0b8', 18) + net([1, 2, 3, 4].map((i) => `M366 ${DAT_V - i * 62}h22`).join(''), '#fffdf6', 8)
        v += net(`M354 ${DAT_V - 300}H600`, '#fffdf6', 26) + `<path d="M356 ${DAT_V - 300}H600" stroke="#e2231a" stroke-width="15" stroke-dasharray="30 18" fill="none"/>`
        // Cánh cổng chắn: mở khi cho mực con vào.
        const mo_ = tron1((ta - 4.35) / 0.35) + 0
        const thanh = (t0) => tron1((ta - t0) / 0.2) * (1 - tron1((ta - t0 - 0.55) / 0.2))
        const ho = Math.max(mo_, thanh(1.2), thanh(2.35))
        sua1(cong, mo(h, G(764, 850, -88 * ho, 1, hop(-4, -16, 196, 16, 14, '#fffdf6', 'stroke="#c4372c" stroke-width="8"') + [30, 100, 170].map((X) => net(`M${X - 14} -13l28 26`, '#e2402f', 16)).join('')) + cham(764, 850, 20, '#c4372c', 'stroke="#fffdf6" stroke-width="6"')))
        // Hai người lớn trả xu, mực con giơ xu bị đẩy lại.
        const tra = (t0) => kep((ta - t0) / 0.35)
        for (const t0 of [0.6, 1.95]) { const u = tra(t0); if (u > 0 && u < 1) v += dongXu(tron(420, QV + 90, u), tron(690, 720, u) - 90 * S(PI * u)) }
        const [cx_, cy_] = x.vai.con.m.raSan(con, [-64, -92])
        const gio = tron1((ta - 3.05) / 0.2), tra_ve = tron1((ta - 3.55) / 0.3)
        if (con.hien > 0.5 && ta > 3.05 && ta < 4.75) v += dongXu(tra_ve > 0 ? tron(QV + 116, cx_, tra_ve) : tron(cx_, QV + 116, gio * tron1((ta - 3.2) / 0.2)), tra_ve > 0 ? tron(690, cy_, tra_ve) - 60 * S(PI * tra_ve) : tron(cy_, 690, tron1((ta - 3.2) / 0.2)))
        // Vé cho người lớn.
        for (const [t0, p, m] of [[0.95, nl1, x.vai.nl1.m], [2.25, nl2, x.vai.nl2.m]]) if (ta > t0 && p.hien > 0.6) { const [a, b] = m.raSan(p, [52, -26]); v += G(a, b, 8, nay((ta - t0) / 0.2), hop(-34, -22, 34, 22, 8, '#ffd23c', VD) + net('M-16 0h32', '#8a5a1a', 8)) }
        ve(mo(h, v))
        // Tua.
        const xua = tron1((ta - 3.25) / 0.2) * (1 - tron1((ta - 4.2) / 0.25))
        if (xua > 0.01) chuyen(Tb[1], Mb, ban, 1, xua, Mb.raSan(ban, [70, -34]), Mb.raSan(ban, [60 + 22 * S(ta * 14), -88])); else thaTua(Tb[1], Mb, ban, 1)
        thaTua(Tb[0], Mb, ban, -1)
        if (nl1.hien > 0.6) thaTua(Tn1, x.vai.nl1.m, nl1, -1); else thaTua(Tn1, x.vai.nl1.m, nl1, -1, 0)
        if (nl2.hien > 0.6) thaTua(Tn2, x.vai.nl2.m, nl2, -1); else thaTua(Tn2, x.vai.nl2.m, nl2, -1, 0)
        if (con.hien > 0.6) { const Mc = x.vai.con.m, k = tron1((ta - 3.0) / 0.2) * (1 - tron1((ta - 4.6) / 0.25)); if (k > 0.01) chuyen(Tc, Mc, con, -1, k, Mc.raSan(con, [-70, -40]), [cx_ + 8, cy_ + 20]); else thaTua(Tc, Mc, con, -1) } else thaTua(Tc, x.vai.con.m, con, -1, 0)
        // Vé số 0.
        const ve0 = nay((ta - 3.75) / 0.35)
        let o = ''
        if (ve0 > 0.01) {
          const X = 560, Y = 300
          o += G(X, Y, -5 + 2 * S(ta * 3), ve0, mien('M-170 -110H170V-34Q136 -34 136 0Q136 34 170 34V110H-170V34Q-136 34 -136 0Q-136 -34 -170 -34Z', '#ffd23c', 'stroke="#fffdf6" stroke-width="12" stroke-linejoin="round"') + net('M-104 -86V86M104 -86V86', '#c98a12', 8) + so(0, 4, '0', 170))
        }
        if (ta > 4.35 && ta < 5.2) o += chumSao([[730, 520, 36], [1000, 560, 30], [870, 270, 30]], ta, 1, '#f2a81a')
        // Ông chú bị lườm, toát mồ hôi.
        if (ta > 6.5) {
          const [a, b] = Mb.raSan(ban, [30, -62]), [c, d] = x.vai.chu_.m.raSan(chu_, [-30, -84])
          o += `<path d="M${f(a + 16)} ${f(b)}L${f(c - 16)} ${f(d)}" stroke="#e2231a" stroke-width="13" stroke-dasharray="26 18" fill="none" opacity="${r2(tron1((ta - 6.5) / 0.3))}"/>`
          const [g1, g2] = x.vai.chu_.m.raSan(chu_, [44, -92])
          o += giot(g1 + 8, g2 + 24 * ((ta * 1.6) % 1), 1.3, '#4aa3df')
        }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 误: ôm chầm từ sau, quay lại hoá ra người lạ ================= */
  const DAT_W = 930
  const muCam = (m = '#ff9d2e') => `<path d="M-34 -96C-34 -130 34 -130 34 -96Z" fill="${m}" stroke="#fffdf6" stroke-width="2.4"/><circle cx="0" cy="-126" r="7" fill="#fffdf6"/><path d="M10 -97Q34 -92 48 -99Q34 -106 14 -104Z" fill="${m}" stroke="#fffdf6" stroke-width="1.8"/>`
  const muPhot = () => '<path d="M-28 -100L-22 -132Q0 -122 22 -132L28 -100Z" fill="#6b4a2a" stroke="#fffdf6" stroke-width="2.4"/><path d="M-27 -108H27" stroke="#2f7a5a" stroke-width="8" fill="none"/><ellipse cx="0" cy="-99" rx="50" ry="8" fill="#6b4a2a" stroke="#fffdf6" stroke-width="2.4"/>'
  CANH.误 = {
    lon: 1, dat: DAT_W, D: 7.8,
    vai: { la: { ai: 'muctinh', x: 690, y: DAT_W, lon: 3.0, them: ['mieng 0 0 2.75 ngang 3.6 meo 5.4 cuoi'] }, muc: { ai: 'muctinh', x: 240, y: DAT_W, lon: 3.0, them: ['mieng 0 cuoi 0.9 cuoito 2.5 cuoi 2.85 o 3.7 meo 5.6 ngang', 'maHong 3.0 7.8'] }, that: { ai: 'muctinh', x: -300, y: DAT_W, lon: 2.6, them: ['mieng 0 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.la, b = the.that; anTay(p, 'T'); anTay(p, 'P'); anTay(q, 'T'); anTay(q, 'P'); anTay(b, 'T'); anTay(b, 'P')
      const chay = tron1((ta - 0.85) / 0.95), lui = tron1((ta - 2.85) / 0.35)
      const X = tron(tron(240, 520, chay), 392, lui)
      toiCho(p, vai.muc.m, X, DAT_W)
      if (ta > 0.85 && ta < 1.8) { chanChay(p, ta * 2.8, 1); p.dy -= 10 * Math.abs(S(ta * 14)); p.rot += 9 }
      p.dy -= 34 * xung(ta, 2.85, 3.25) + 16 * xung(ta, 0.5, 0.75)
      if (ta < 0.85) { p.gx = -0.6; p.gy = -0.9; if (ta > 0.5) { p.gx = 0.9; p.gy = 0; p.mat = 'sao' } } else if (ta < 1.8) { p.gx = 0.9; p.mat = 'vui' } else if (ta < 2.6) p.mat = 'vui'; else if (ta < 3.6) { p.mat = 'hoang'; p.gx = 0.9 } else if (ta < 5.2) p.mat = 'chat'; else { p.mat = 'do'; p.gx = -0.8 }
      if (ta > 3.6 && ta < 5.2) { const cui = Math.max(0, S((ta - 3.6) * PI / 0.4)); p.rot += 24 * cui; p.q += 0.1 * cui }
      // Người lạ quay lại.
      const quayL = kep((ta - 2.5) / 0.3)
      q.hep = ta < 2.5 || ta > 2.8 ? 1 : Math.max(0.12, Math.abs(1 - 2 * quayL))
      q.q += 0.08 * xung(ta, 1.8, 2.1); q.rot += 4 * rung(ta, 1.85, 18, 5)
      if (quayL < 0.5) q.mat = null; else { q.gx = -0.9; q.mat = ta > 3.6 && ta < 5.2 ? 'do' : ta > 5.4 ? 'vui' : null }
      // Bạn thật.
      const den_ = tron1((ta - 5.25) / 0.5)
      toiCho(b, vai.that.m, tron(-200, 130, den_), DAT_W); b.hien = ta < 5.25 ? 0.001 : 1
      if (ta > 5.7) { b.rot += 17 * S(ta * 8); b.dy -= 11 * Math.abs(S(ta * 8)); b.mat = 'vui' }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Ml = x.vai.la.m, Mb = x.vai.that.m, sau = lop(x, x.sau), aoL = el(x.truoc, 'g'), aoM = lop(x), ve = lop(x), T = [tay2(x), tay2(x)], Tl = [tay2(x), tay2(x)], Tb = [tay2(x), tay2(x)], o_ = lop(x)
      quayDuoc(Ml)
      x.vai.la.m.g.after(aoL)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.la, b = the.that
        let s = nen('#d6ecff') + [[-10, 200, '#f4c9a0'], [240, 250, '#bfe0c8'], [760, 220, '#e9c2d2']].map(([X, w, m]) => hop(X, 380, X + w + 40, DAT_W - 24, 12, m, VT) + [0, 1].map((i) => [0, 1].map((j) => hop(X + 40 + i * (w / 2), 440 + j * 150, X + 40 + i * (w / 2) + 70, 440 + j * 150 + 90, 10, '#fffdf6')).join('')).join('')).join('')
        s += hop(-20, DAT_W - 24, 1044, 1044, 0, '#b9b4bf') + net(`M-20 ${DAT_W - 24}H1044`, '#8d8798', 11)
        sau(mo(h, s))
        const mat_ = ta >= 2.65
        Ml.matG.style.display = mat_ ? '' : 'none'
        // Người lạ: lưng áo cam; quay lại là mũ phớt, ria rậm, lông mày, áo gi-lê xanh, cà vạt tím.
        const ao = (m, x2 = '') => mien(AO49, m, 'stroke="#fffdf6" stroke-width="2.400" stroke-linejoin="round"') + x2
        let l = ao('#f2801f', mat_ ? '<path d="M-14 -31L14 -31L18 -8Q0 -5 -18 -8Z" fill="#2f7a5a"/><path d="M-6 -31H6L4 -25L9 -10L0 -5L-9 -10L-4 -25Z" fill="#8a4fc8" stroke="#fffdf6" stroke-width="1.4"/>' : '<path d="M0 -30V-8" stroke="#c4620f" stroke-width="2.4" fill="none"/>') + muPhot()
        if (mat_) l += '<path d="M0 -38C-8 -46 -24 -44 -34 -30C-24 -28 -10 -28 0 -34C10 -28 24 -28 34 -30C24 -44 8 -46 0 -38Z" fill="#9a6a3a" stroke="#fffdf6" stroke-width="2"/><path d="M-26 -72L-7 -68M26 -72L7 -68" stroke="#d9d0c4" stroke-width="6" stroke-linecap="round" fill="none"/>'
        sua1(aoL, mo(h, theo(Ml, q, l)))
        aoM(mo(h, theo(Mm, p, aoMau('#3f7fc9')) + (b.hien > 0.5 ? theo(Mb, b, aoMau('#ff9d2e') + muCam()) : '')))
        let v = ''
        // Bong bóng nghĩ: người bạn quen (áo cam, mũ cam).
        const nghi = nay((ta - 0.1) / 0.35) * (1 - tron1((ta - 5.0) / 0.3))
        if (nghi > 0.01) {
          v += bongNghi(250, 290, 270, 250, nghi, '', [-10, 250])
          v += G(250, 332, 0, nghi * 1.7, `<g transform="translate(0 30) scale(0.82)"><path d="M0 -126C34 -122 46 -92 40 -56L44 -8C24 4 -24 4 -44 -8L-40 -56C-46 -92 -34 -122 0 -126Z" fill="var(--muc)"/><circle cx="-14" cy="-58" r="9" fill="#fffdf6"/><circle cx="14" cy="-58" r="9" fill="#fffdf6"/><circle cx="-13" cy="-57" r="4" fill="#1d1a16"/><circle cx="15" cy="-57" r="4" fill="#1d1a16"/><path d="M-12 -40Q0 -30 12 -40" stroke="#fffdf6" stroke-width="4" fill="none" stroke-linecap="round"/>${mien(AO49, '#ff9d2e', 'stroke="#fffdf6" stroke-width="2.4"')}${muCam()}</g>`)
          if (ta > 2.8) v += dauX(390, 180, nay((ta - 2.8) / 0.25) * (1 - tron1((ta - 5.0) / 0.3)) * 1.05)
        }
        ve(mo(h, v))
        // Ôm: hai tua vòng quanh người lạ.
        const om = tron1((ta - 1.7) / 0.2) * (1 - tron1((ta - 2.45) / 0.15))
        if (om > 0.01) { chuyen(T[1], Mm, p, 1, om, Mm.raSan(p, [72, -46]), Ml.raSan(q, [34, -30])); chuyen(T[0], Mm, p, -1, om, Mm.raSan(p, [10, 6]), Ml.raSan(q, [8, -8])) }
        else { thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1) }
        thaTua(Tl[0], Ml, q, -1); thaTua(Tl[1], Ml, q, 1)
        if (b.hien > 0.5) { const cuoi = tron1((ta - 5.8) / 0.3); if (cuoi > 0.01) chuyen(Tb[1], Mb, b, 1, cuoi, Mb.raSan(b, [72, -44]), Mb.raSan(b, [62, -76 + 8 * S(ta * 16)])); else thaTua(Tb[1], Mb, b, 1); thaTua(Tb[0], Mb, b, -1) } else { thaTua(Tb[0], Mb, b, -1, 0); thaTua(Tb[1], Mb, b, 1, 0) }
        let o = ''
        if (ta > 2.8 && ta < 3.5) o += chamThan(540, 440, nay((ta - 2.8) / 0.2))
        if (ta > 3.7 && ta < 5.2) { const [a, c] = Mm.raSan(p, [-48, -96]); o += giot(a - 10, c + 30 * ((ta * 2.2) % 1), 1.2, '#4aa3df') }
        if (ta > 5.8) for (let i = 0; i < 3; i++) { const u = ((ta - 5.8) * 0.9 + i / 3) % 1; o += net(`M${f(60 + i * 62)} ${f(560 - u * 90)}l${f(-8 + i * 8)} -30`, '#f2801f', 13 * S(PI * u) + 0.1) }
        o_(mo(h, o))
      }
    },
  }
  /* ================= 负: cõng bạn đau chân lên dốc tới bệnh viện ================= */
  CANH.负 = {
    lon: 1, dat: 950, D: 8,
    vai: { ban: { ai: 'muctinh', x: 250, y: 932, lon: 2.5, them: ['mieng 0 meo 1.6 cuoi 6.4 cuoito'] }, muc: { ai: 'muctinh', x: 660, y: 930, lon: 3.2, them: ['mieng 0 cuoi 1.4 ngang 2.6 o 3.4 ngang 6.3 o 7.0 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, b = the.ban; anTay(p, 'T'); anTay(p, 'P'); anTay(b, 'T'); anTay(b, 'P'); b.dat = 0; p.dat = 0
      const ghe = tron1((ta - 0.55) / 0.55), len_ = tron1((ta - 1.3) / 0.5)
      const X = tron(660, 470, ghe)
      toiCho(p, vai.muc.m, X, 930)
      const di = ta > 1.85 && ta < 6.2
      p.q += 0.16 * xung(ta, 0.9, 1.45) + 0.12 * xung(ta, 1.6, 2.2) + (ta > 1.8 ? 0.07 : 0) - 0.05 * tron1((ta - 6.3) / 0.3)
      if (ghe > 0 && ghe < 1) chanChay(p, ta * 2.2, 1)
      if (di) { chanChay(p, ta * 1.25, 1); p.dy -= 6 * Math.abs(S(ta * 3.9)); p.rot += 5 + 2.5 * S(ta * 3.9) }
      p.gx = ta < 1.2 ? -0.8 : 0.8; p.mat = ta > 2.0 && ta < 6.2 ? 'chat' : ta > 7.0 ? 'vui' : null
      if (ta > 6.3 && ta < 7.0) p.q += 0.06 * S((ta - 6.3) * 9)
      // Bạn: ngồi, rồi trèo lên lưng, nhô cao hơn đầu và lệch sang trái.
      const [lx, ly] = [X - 118, 930 - 224 + p.dy * vai.muc.m.s + 26 * Math.max(0, p.q)]
      toiCho(b, vai.ban.m, tron(250, lx, len_), tron(932, ly, len_) - 130 * S(PI * len_))
      b.rot += len_ * (-7 + (di ? 2.5 * S(ta * 3.9 - 0.6) : 0))
      if (ta < 1.2) { b.gx = 0.8; b.mat = 'buon'; b.q += 0.1 } else { b.mat = ta > 6.4 ? 'vui' : null; b.gx = 0.8; b.gy = 0.3 }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.ban.m, sau = lop(x, x.sau), o_sau = lop(x, x.sau), chanB = lop(x, x.sau), aoB = el(x.truoc, 'g'), aoM = lop(x), ve = lop(x), T = [tay2(x), tay2(x)], Tb = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.ban.m.g.after(aoB)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, b = the.ban
        const troi = tron1((ta - 1.8) / 4.6)
        let s = nen('#cfe9ff') + cham(890, 120, 60, '#ffd34d', 'stroke="#fffdf6" stroke-width="9"')
        const san = (X) => 962 - (X / 1024) * 96
        s += mien(`M-20 ${san(-20) - 24}L1044 ${san(1044) - 24}V1064H-20Z`, '#c9b28f', VT) + net(`M-20 ${san(-20) - 24}L1044 ${san(1044) - 24}`, '#8a7656', 12)
        sau(mo(h, s))
        // Cây và cột trôi ngược lại: đang đi lên dốc.
        let d = ''
        for (let i = 0; i < 4; i++) { const X = (((i * 330 + 120 - troi * 1100) % 1320) + 1320) % 1320 - 130; d += net(`M${f(X)} ${f(san(X) - 30)}v-130`, '#8a5a30', 26) + cham(f(X), f(san(X) - 210), 66, '#6fb04a', 'stroke="#fffdf6" stroke-width="8"') }
        // Cổng bệnh viện trượt vào.
        const cong = tron1((ta - 4.9) / 1.3)
        if (cong > 0.01) { const X = tron(1230, 860, cong); d += hop(X - 130, 420, X + 190, san(X) - 16, 16, '#fffdf6', 'stroke="#8fa0b8" stroke-width="10"') + hop(X - 56, 690, X + 56, san(X) - 16, 10, '#7cc8ee', VT) + cham(X, 540, 74, '#fffdf6', 'stroke="#e2402f" stroke-width="10"') + hop(X - 16, 494, X + 16, 586, 5, '#e2402f') + hop(X - 46, 524, X + 46, 556, 5, '#e2402f') }
        o_sau(mo(h, d))
        // Chân đau băng trắng của bạn, thõng bên trái.
        const [cx_, cy_] = Mb.raSan(b, [-24, -12])
        const len_ = tron1((ta - 1.3) / 0.5)
        const fx = tron(cx_ - 90, cx_ - 56, len_), fy = tron(cy_ + 8, cy_ + 76, len_)
        const chan = `M${f(cx_)} ${f(cy_)}Q${f(tron(cx_ - 40, cx_ - 62, len_))} ${f(tron(cy_ - 6, cy_ + 20, len_))} ${f(fx)} ${f(fy)}`
        chanB(mo(h, net(chan, '#fffdf6', 50) + net(chan, M.muc, 34) + G(fx, fy, tron(0, -50, len_), 1, hop(-34, -24, 34, 24, 20, '#fffdf6', 'stroke="#b9a98a" stroke-width="7"') + net('M-18 -22L-6 22M6 -22L18 22', '#b9a98a', 7))))
        sua1(aoB, mo(h, theo(Mb, b, aoMau('#3f7fc9'))))
        aoM(mo(h, theo(Mm, p, aoMau('#e8a52c'))))
        // Ô: bạn giơ che cho cả hai.
        const o2 = tron1((ta - 1.9) / 0.4)
        let v = ''
        const [tx, ty] = Mb.raSan(b, [46, -66])
        const [ox, oy] = [tx + 72, ty - 190]
        if (o2 > 0.01) {
          v += net(`M${f(tx)} ${f(ty + 14)}L${f(ox)} ${f(oy + 10)}`, '#fffdf6', 26) + net(`M${f(tx)} ${f(ty + 14)}L${f(ox)} ${f(oy + 10)}`, '#6b4224', 15)
          v += G(ox, oy, 8 + 2 * S(ta * 3.9), o2, mien('M-200 40C-190 -70 -100 -110 0 -110C100 -110 190 -70 200 40Q150 8 100 40Q50 8 0 40Q-50 8 -100 40Q-150 8 -200 40Z', '#e2554a', 'stroke="#fffdf6" stroke-width="10" stroke-linejoin="round"') + net('M0 -104V-138', '#6b4224', 14))
        }
        ve(mo(h, v))
        if (o2 > 0.01) chuyen(Tb[1], Mb, b, 1, o2, Mb.raSan(b, [66, -30]), [tx + 6, ty]); else thaTua(Tb[1], Mb, b, 1)
        thaTua(Tb[0], Mb, b, -1)
        const cong_ = tron1((ta - 1.5) / 0.3)
        if (cong_ > 0.01) { chuyen(T[0], Mm, p, -1, cong_, Mm.raSan(p, [-74, -18]), Mb.raSan(b, [-6, -6])); thaTua(T[1], Mm, p, 1) } else { thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1) }
        let o = ''
        // Vạch nặng và mồ hôi.
        const nang = tron1((ta - 1.7) / 0.2) * (1 - tron1((ta - 6.2) / 0.3))
        if (nang > 0.01) { const [a, c] = Mm.raSan(p, [52, -100]); o += mo(nang, net(`M${f(a + 12)} ${f(c - 6)}v46M${f(a + 42)} ${f(c + 14)}v46M${f(a + 72)} ${f(c + 34)}v46`, '#6d6872', 12)); for (let i = 0; i < 2; i++) { const u = (ta * 1.4 + i * 0.5) % 1, [g1, g2] = Mm.raSan(p, [44, -64]); o += mo(nang * (1 - u * u), giot(g1 + 14 + 60 * u, g2 - 40 * S(PI * u) + 60 * u, 1.1, '#4aa3df')) } }
        if (ta > 6.3 && ta < 7.2) { const u = (ta - 6.3) / 0.9, [a, c] = Mm.raSan(p, [34, -40]); o += mo(1 - u, may(a + 50 + 80 * u, c - 10, 0.34 + 0.16 * u, '#fffdf6')) }
        if (ta > 6.6) o += chumSao([[150, 250, 30], [700, 280, 36]], ta, tron1((ta - 6.6) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 企: nhón hết chót chân, người dài ra, vừa đủ lộ đôi mắt qua mép tường ================= */
  const DAT_K = 930, TUONG_K = 560
  CANH.企 = {
    lon: 1, dat: DAT_K, D: 7.8,
    vai: { muc: { ai: 'muctinh', x: 340, y: DAT_K, lon: 3.3, them: ['mieng 0 cuoi 0.5 o 1.1 meo 1.6 ngang 3.4 o 4.2 cuoito 5.0 ngang 6.0 o 6.6 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      const nhun = xung(ta, 0.45, 0.65), nhay = xung(ta, 0.65, 1.15)
      const len_ = tron1((ta - 1.6) / 1.5) * (1 - tron1((ta - 5.9) / 0.3)) + tron1((ta - 6.3) / 0.45)
      const run = tron1((ta - 4.9) / 0.2) * (1 - tron1((ta - 5.9) / 0.2))
      p.q += 0.16 * nhun - 0.2 * len_
      const nang = 236 * len_ + 70 * nhay
      p.dy = -nang / m.s; p.dx += 1.8 * S(ta * 34) * run
      const duoi = nang / m.s / (1 - p.q)
      if (nang > 1) p.chan = (i, [a, b]) => [a * (1 + 0.06 * len_) + 1.6 * S(ta * 30 + i * 2) * run, b + duoi * (nhay > 0.01 ? 0.3 : 1)]
      if (ta < 1.2) { p.gx = 0.8; p.gy = -0.9 } else if (ta < 3.0) { p.gx = 0.6; p.gy = -0.9; p.mat = 'chat' } else if (ta < 4.9) { p.gx = 0.9; p.gy = 0.8; if (ta > 3.9) p.mat = 'sao' } else if (ta < 6.0) p.mat = 'chat'; else if (ta < 6.75) { p.gy = -0.8; p.mat = null } else { p.gx = 0.9; p.gy = 0.7; p.mat = null }
      p.rot -= 3 * len_
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), xiec = lop(x, x.sau), tuong = lop(x), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const vui = tron1((ta - 3.4) / 0.6)
        let s = nen('#cfe9ff') + may(200, 170, 0.8) + may(760, 120, 0.6) + hop(-20, DAT_K - 20, 1044, 1044, 0, '#c9a474') + net(`M-20 ${DAT_K - 20}H1044`, '#a37f50', 11)
        // Rạp xiếc bên kia tường.
        s += mien('M640 700L816 590L992 700Z', '#e2402f', VT) + hop(664, 696, 968, DAT_K - 18, 8, '#fffdf6', VT) + [0, 1, 2, 3].map((i) => hop(668 + i * 80, 700, 708 + i * 80, DAT_K - 22, 0, '#e2402f')).join('') + net('M816 590V540', '#6b4224', 11) + mien('M820 540L872 556L820 574Z', '#ffd23c', 'stroke="#fffdf6" stroke-width="5"')
        sau(mo(h, s))
        let c = ''
        // Bóng bay và chú hề tung bóng.
        for (const [X, Y, m, i] of [[950, 590, '#ffd23c', 0], [1000, 660, '#8a4fc8', 1], [636, 600, '#2fa85a', 2]]) { const y = Y - 26 * vui + 12 * S(ta * 2.4 + i); c += net(`M${X} ${f(y + 40)}q-10 50 4 100`, '#6d6872', 5) + `<ellipse cx="${X}" cy="${f(y)}" rx="34" ry="42" fill="${m}" stroke="#fffdf6" stroke-width="7"/>` }
        const HX = 800, HY = DAT_K - 30 - 14 * Math.abs(S(ta * 5))
        c += `<g transform="translate(${HX} ${f(HY)})">${mien('M0 -170C44 -166 58 -130 50 -88L62 -20C44 -34 32 -30 26 -6C16 -20 8 -20 0 -6C-8 -20 -16 -20 -26 -6C-32 -30 -44 -34 -62 -20L-50 -88C-58 -130 -44 -166 0 -170Z', M.muc, 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"')}${mien('M-34 -156L0 -224L34 -156Z', '#2f7ac8', 'stroke="#fffdf6" stroke-width="6"')}${cham(0, -226, 13, '#ffd23c')}${cham(-19, -108, 14, '#fffdf6')}${cham(19, -108, 14, '#fffdf6')}${cham(-19, -108, 6, M.muc)}${cham(19, -108, 6, M.muc)}${cham(0, -86, 13, '#e2402f')}${net('M-24 -66Q0 -42 24 -66', '#fffdf6', 8)}</g>`
        for (let i = 0; i < 3; i++) { const a = ta * 4.2 + (i * PI * 2) / 3; c += cham(f(HX + 108 * C(a)), f(HY - 250 + 52 * S(a)), 24, ['#e2402f', '#ffd23c', '#2fa85a'][i], 'stroke="#fffdf6" stroke-width="6"') }
        xiec(mo(h, c))
        // Tường gạch cắt ngang (nhìn mặt cắt).
        let t = hop(486, TUONG_K, 572, DAT_K, 6, '#c0613f', VT) + net(Array.from({ length: 7 }, (_, i) => `M486 ${TUONG_K + 52 + i * 52}H572M${i % 2 ? 514 : 544} ${TUONG_K + i * 52}v52`).join(''), '#f3c9a8', 8) + hop(472, TUONG_K - 24, 586, TUONG_K + 8, 10, '#8a4a30', VT)
        tuong(mo(h, t))
        // Bóng dưới chân.
        ve(mo(h, bong(Mm.raSan(p, [0, 0])[0], DAT_K, 96 - 40 * tron1((ta - 1.6) / 1.5))))
        const bam = tron1((ta - 1.7) / 0.3)
        if (ta < 0.65 || ta > 1.2) { thaTua(T[0], Mm, p, -1); chuyen(T[1], Mm, p, 1, bam, Mm.raSan(p, [62, -30]), [478, TUONG_K + 4]) }
        else { const k = xung(ta, 0.65, 1.2); chuyen(T[0], Mm, p, -1, k, Mm.raSan(p, [-66, -40]), Mm.raSan(p, [-58, -92])); chuyen(T[1], Mm, p, 1, k, Mm.raSan(p, [66, -40]), Mm.raSan(p, [58, -92])) }
        let o = ''
        // Vạch tầm mắt đỏ.
        const do_ = tron1((ta - 3.15) / 0.3) * (1 - tron1((ta - 5.95) / 0.2)) + tron1((ta - 6.75) / 0.25)
        const [ex, ey] = Mm.raSan(p, [13, -52])
        if (do_ > 0.01) o += mo(do_, `<path d="M${f(ex + 48)} ${f(ey)}H${f(tron(ex + 48, 760, do_))}" stroke="#e2231a" stroke-width="14" stroke-dasharray="30 18" fill="none"/>` + net(`M${f(ex + 48)} ${f(ey - 26)}v52`, '#e2231a', 12))
        if (ta > 1.0 && ta < 1.55) o += dauX(520, 420, nay((ta - 1.0) / 0.2) * 0.8)
        if (ta > 4.0 && ta < 4.9) o += chumSao([[650, 520, 36], [940, 500, 30], [720, 440, 24]], ta, 1, '#f2a81a')
        if (ta > 4.9 && ta < 5.9) o += net('M236 830l-30 14M240 880l-34 6M444 830l26 14M440 884l30 6', '#6d6872', 11)
        o_(mo(h, o))
      }
    },
  }
}
