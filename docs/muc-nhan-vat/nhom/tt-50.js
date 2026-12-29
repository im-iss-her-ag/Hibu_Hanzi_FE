/* CHỮ TRỪU TƯỢNG · 50. Di chuyển, được mất, biến hóa   (giao-viec-22.md)
   Mẻ 7: 往 向 顺 逐 消 除 失 弃 舍 遗. Hàm nhỏ ở đầu chép từ tt-49b.js. */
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

  /* ================= 往: nhìn biển chỉ núi rồi đi về phía núi, mũi tên chạy trước ================= */
  NHAN_VAT.nui50 = vat49('Ngọn núi', 560, 620, 'M-290 0Q-150 -230 -40 -590Q0 -640 40 -590Q150 -230 290 0Z', '#6f86a8')
  NHAN_VAT.bienchi50 = vat49('Biển chỉ đường', 240, 168, khoiD(240, 168, 26), '#b9783f')
  const DAT_V = 920, BIEN_X = 146
  CANH.往 = {
    lon: 1, dat: DAT_V, D: 8,
    vai: { nui: { ai: 'nui50', x: 712, y: DAT_V - 30 }, bien: { ai: 'bienchi50', x: BIEN_X, y: 520 }, muc: { ai: 'muctinh', x: 360, y: DAT_V, lon: 3.2, them: ['mieng 0 o 1.8 cuoi 6.2 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); the.nui.dat = 0; the.bien.dat = 0
      const di = kep((ta - 2.8) / 3.2), X = tron(360, 660, muot(di))
      toiCho(p, vai.muc.m, X, DAT_V)
      if (di > 0 && di < 1) { chanChay(p, ta * 2.2, 1); p.dy -= 8 * Math.abs(S(ta * 11)); p.rot += 5 }
      if (ta < 1.7) { p.gx = -0.9; p.gy = -0.8 } else if (ta < 6.2) { p.gx = 0.9; p.gy = -0.3 } else p.mat = 'vui'
      p.q += 0.1 * xung(ta, 1.7, 2.0)
      p.dy -= 30 * (xung(ta, 6.2, 6.55) + xung(ta, 6.6, 6.95))
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), tren = el(x.truoc, 'g'), bien = el(x.truoc, 'g'), ten = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.nui.m.g.after(tren); x.vai.bien.m.g.after(bien)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#cfeaff') + may(200, 130, 0.8) + may(520, 250, 0.55)
        s += hop(-20, DAT_V - 70, 1044, 1044, 0, '#9ccf66') + net(`M-20 ${DAT_V - 70}H1044`, '#76a84a', 9)
        s += hop(-20, DAT_V - 26, 1044, DAT_V + 58, 0, '#e8cf9c')
        s += hop(BIEN_X - 14, 500, BIEN_X + 14, DAT_V - 20, 6, '#8a5a30', VT)
        sau(mo(h, s))
        // Chỏm tuyết và đường mòn lên núi.
        sua1(tren, mo(h, mien('M670 340Q712 232 754 340L734 372L714 344L694 380Z', '#fffdf6') + net('M676 892Q794 780 694 690Q634 620 720 520', '#e8cf9c', 18)))
        // Mặt biển: hình ngọn núi và mũi tên.
        const nhin = ta > 0.4 && ta < 1.7 ? 1 + 0.06 * Math.abs(S(ta * 6)) : 1
        sua1(bien, mo(h, G(BIEN_X, 436, 0, nhin, mien('M-92 40L-44 -52L4 40Z', '#4c648a', VD) + mien('M-60 -20L-44 -52L-28 -20L-44 -28Z', '#fffdf6') + net('M20 2H88M62 -26L92 2L62 30', '#fffdf6', 18))))
        // Mũi tên đỏ chạy trước mặt mực, dẫn lên tận đỉnh.
        const X = Mm.raSan(p, [0, 0])[0]
        let t = ''
        const hienTen = tron1((ta - 2.2) / 0.3), len_ = tron1((ta - 5.5) / 0.6)
        if (hienTen > 0.01 && ta < 6.3) {
          const nhun = 14 * S(ta * 10), x0 = tron(X + 248, 724, len_), y0 = tron(866, 250, len_) - 60 * S(PI * len_)
          t += G(x0 + nhun * (1 - len_), y0, -52 * len_, hienTen * 1.2, mien('M-60 -20H8V-48L74 0L8 48V20H-60Z', '#e2402f', VD))
        }
        if (ta > 6.1) { const k = nay((ta - 6.1) / 0.4); t += G(712, 312, 0, k, net('M0 0V-112', '#fffdf6', 24) + net('M0 0V-112', '#7a4a2a', 13) + mien('M6 -112L96 -86L6 -58Z', '#e2402f', VD)) }
        ten(mo(h, t))
        thaTua(T[0], Mm, p, -1)
        const chi = tron1((ta - 1.8) / 0.3) * (1 - tron1((ta - 2.8) / 0.3))
        if (chi > 0.01) chuyen(T[1], Mm, p, 1, chi, Mm.raSan(p, [62, -20]), Mm.raSan(p, [80, -52])); else thaTua(T[1], Mm, p, 1)
        o_(mo(h, ta > 6.3 ? chumSao([[574, 250, 36], [864, 280, 30], [500, 520, 26], [910, 640, 24]], ta, tron1((ta - 6.3) / 0.3), '#f2a81a') : ''))
      }
    },
  }

  /* ================= 向: tiếng chuông bên phải, cả hàng cùng quay về phía ấy ================= */
  NHAN_VAT.chuong50 = vat49('Chuông', 180, 170, 'M0 -170C46 -170 62 -130 64 -84C66 -48 74 -36 92 -20V0H-92V-20C-74 -36 -66 -48 -64 -84C-62 -130 -46 -170 0 -170Z', '#f2b632')
  const DAT_H = 940, HANG_X = [150, 402, 654], AO_H = ['#e8862c', '#2a9d8f', '#e35d8a'], QUAY = [2.55, 2.75, 2.35]
  CANH.向 = {
    lon: 1, dat: DAT_H, D: 7.6,
    vai: { a: { ai: 'muctinh', x: HANG_X[0], y: DAT_H, lon: 2.9, them: ['mieng 0 cuoi 2.2 o 4.6 cuoi'] }, b: { ai: 'muctinh', x: HANG_X[1], y: DAT_H, lon: 2.9, them: ['mieng 0 ngang 2.2 o 4.6 cuoi'] }, c: { ai: 'muctinh', x: HANG_X[2], y: DAT_H, lon: 2.9, them: ['mieng 0 cuoito 2.2 o 4.6 cuoi'] }, chuong: { ai: 'chuong50', x: 876, y: 650 } },
    dien: [],
    sua(the, ta) {
      const nghi = [[-1, 0.1, -7], [-0.2, 1, 4], [0.1, -1, -3]]
      ;['a', 'b', 'c'].forEach((k, i) => {
        const p = the[k]; anTay(p, 'T'); anTay(p, 'P')
        const u = tron1((ta - QUAY[i]) / 0.25), [gx, gy, r] = nghi[i]
        p.gx = tron(gx + (ta < 2.2 ? 0.25 * S(ta * 1.7 + i * 2) : 0), 2.3, u); p.gy = tron(gy, -0.15, u)
        p.rot += tron(r, 15, u)
        p.dy -= 20 * xung(ta, 2.05, 2.4) + 22 * xung(ta, 4.6 + i * 0.08, 4.95 + i * 0.08) + 22 * xung(ta, 5.3 + i * 0.08, 5.65 + i * 0.08)
        p.q += 0.1 * rung(ta, QUAY[i] + 0.2, 22, 8)
      })
      const c = the.chuong; c.dat = 0
      if (ta > 1.9) c.rot += 22 * S((ta - 1.9) * 14) * Math.max(Math.exp(-(ta - 1.9) * 1.2), ta > 3.6 && ta < 6.6 ? 0.35 : 0)
    },
    dung(x) {
      const sau = lop(x, x.sau), ao_ = lop(x), ve = lop(x), T = ['a', 'b', 'c'].map(() => [tay2(x), tay2(x)]), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien))
        let s = nen('#fdeccc') + hop(-20, DAT_H - 6, 1044, 1044, 0, '#c98f56') + net(`M-20 ${DAT_H - 6}H1044`, '#8a5a30', 11)
        s += hop(976, 420, 1010, DAT_H, 6, '#8a5a30', VT) + hop(812, 420, 1004, 450, 8, '#8a5a30', VT) + net('M876 448V486', '#5f3a1e', 14)
        sau(mo(h, s))
        ao_(mo(h, ['a', 'b', 'c'].map((k, i) => theo(x.vai[k].m, the[k], aoMau(AO_H[i]))).join('')))
        const Mc = x.vai.chuong.m, q = the.chuong
        let v = theo(Mc, q, net('M-92 -14H92', '#c98a14', 10) + cham(0, 14, 17, '#8a5a30', 'stroke="#fffdf6" stroke-width="6"') + mat2(0, -96, 26, 15, { gx: -0.7, kieu: ta > 1.9 ? 'vui' : 'nham' }))
        Mc.matG.style.display = 'none'
        ve(mo(h, v))
        ;['a', 'b', 'c'].forEach((k, i) => { const m = x.vai[k].m, p = the[k]; thaTua(T[i][0], m, p, -1); thaTua(T[i][1], m, p, 1) })
        let o = ''
        // Sóng âm lan sang trái.
        if (ta > 1.9 && ta < 6.6) for (let i = 0; i < 3; i++) { const u = ((ta - 1.9) * 1.3 + i / 3) % 1, r = 110 + u * 120; o += mo(1 - u, net(`M${f(876 - r * 0.72)} ${f(566 - r * 0.7)}Q${f(876 - r * 1.3)} 566 ${f(876 - r * 0.72)} ${f(566 + r * 0.7)}`, '#e6901a', 14)) }
        // Dấu chấm than lúc nghe, mũi tên đỏ chỉ theo.
        if (ta > 2.05 && ta < 3.0) o += HANG_X.map((X, i) => chamThan(X + 6, 490, nay((ta - 2.05 - i * 0.05) / 0.25))).join('')
        const u = tron1((ta - 3.05) / 0.5)
        if (u > 0.01) { const d = 24 * S(ta * 7) * tron1((ta - 3.6) / 0.3), x1 = tron(230, 790, u) + d; o += mien(`M${f(150 + d)} 280H${f(x1 - 110)}V220L${f(x1)} 322L${f(x1 - 110)} 424V364H${f(150 + d)}Z`, '#e2402f', 'stroke="#fffdf6" stroke-width="12" stroke-linejoin="round"') }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 顺: xuôi dòng, gió đẩy sau lưng, buông chèo nằm gối đầu ================= */
  NHAN_VAT.xuong50 = vat49('Xuồng', 700, 160, 'M-350 -150Q-330 -164 -306 -150H306Q330 -184 356 -176C340 -90 300 -30 230 0H-230C-300 -30 -336 -80 -350 -150Z', '#9a5a32')
  const NUOC_Y = 800
  CANH.顺 = {
    lon: 1, dat: NUOC_Y, D: 8,
    vai: { muc: { ai: 'muctinh', x: 460, y: 790, lon: 3.3, them: ['mieng 0 ngang 2.2 o 2.8 cuoi 3.6 cuoito'] }, xuong: { ai: 'xuong50', x: 500, y: 870 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.xuong; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0; q.dat = 0
      const nam = tron1((ta - 2.6) / 0.6), nhun = 9 * S(ta * 3.2) + 4 * S(ta * 7) * tron1((ta - 3) / 0.5)
      toiCho(q, vai.xuong.m, 500, 870 + nhun)
      toiCho(p, vai.muc.m, tron(460, 540, nam), tron(790, 748, nam) + nhun)
      p.rot += -22 * nam + (1 - nam) * 7 * S(ta * 5.2)
      q.rot += 1.5 * S(ta * 3.2 + 1)
      if (ta < 2.2) { p.gx = 0.9; p.gy = 0.3 } else if (ta < 2.8) { p.gx = -0.6 } else p.mat = 'vui'
      p.q += 0.035 * S(ta * 3.5) * nam
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), goi = lop(x, x.sau), ve = lop(x), cheo = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        const nam = tron1((ta - 2.6) / 0.6), di = ta * 110 + Math.max(0, ta - 2.8) * 330
        let s = nen('#cfeaf8') + cham(860, 130, 70, '#ffd34d', 'stroke="#fffdf6" stroke-width="9"')
        s += hop(-20, 500, 1044, NUOC_Y, 0, '#8fc56a')
        // Cây trên bờ trôi lùi.
        for (let i = 0; i < 6; i++) { const X = (((i * 230 - di * 0.8) % 1380) + 1380) % 1380 - 170; s += hop(X - 13, 430, X + 13, 540, 6, '#8a5a30') + cham(f(X), 400, 70, i % 2 ? '#4f9e46' : '#66b350', 'stroke="#fffdf6" stroke-width="7"') }
        s += hop(-20, 590, 1044, 1044, 0, '#4a9fd8') + net('M-20 592H1044', '#fffdf6', 12)
        sau(mo(h, s))
        const [gx_, gy_] = Mm.raSan(p, [-30, -52])
        goi(nam > 0.3 ? mo(h * nam, G(gx_ - 26, gy_ + 10, 62, 1, hop(-130, -62, 130, 62, 56, '#fffdf6', 'stroke="#e2a0b4" stroke-width="12"') + net('M-84 0h168', '#f2c9d6', 12))) : '')
        // Gió đẩy sau lưng, nước cuốn theo.
        let v = ''
        const w = ta * (300 + 300 * nam)
        for (const [y, l] of [[170, 0], [290, 260], [430, 520]]) { const X = ((w + l) % 1300) - 200; v += net(`M${f(X)} ${y}q60-22 116 0t92-6q34-6 24-30`, '#fffdf6', 17) }
        v += net([0, 1, 2, 3, 4].map((i) => { const X = ((di + i * 250) % 1250) - 110; return `M${f(X)} 920h80M${f(X + 56)} 898l30 22l-30 22M${f(X - 120)} 990h60M${f(X - 82)} 968l30 22l-30 22` }).join(''), '#d6f1ff', 13)
        if (ta > 3.2) v += mo(tron1((ta - 3.2) / 0.3), [0, 1, 2].map((i) => cham(f(130 - i * 44 - ((ta * 130) % 40)), f(862 + i * 14 + 10 * S(ta * 12 + i * 2)), 24 - i * 5, '#eaf8ff')).join(''))
        ve(mo(h, v))
        // Mái chèo: đang chèo, rồi gác lên mạn.
        const gac_ = tron1((ta - 2.35) / 0.4), g = S(ta * 5.2)
        const tayX = tron(650 + 40 * g, 690, gac_), tayY = tron(724 + 12 * C(ta * 5.2), 724, gac_)
        const laX = tron(770 - 90 * g, 930, gac_), laY = tron(944 - 22 * C(ta * 5.2), 744, gac_)
        const dx = laX - tayX, dy = laY - tayY, d = Math.hypot(dx, dy)
        const can_ = `M${f(tayX - (dx / d) * 50)} ${f(tayY - (dy / d) * 50)}L${f(laX)} ${f(laY)}`, goc_ = (Math.atan2(dy, dx) * 180) / PI
        cheo(mo(h, net(can_, '#fffdf6', 30) + net(can_, '#d8a257', 18) + G(laX, laY, goc_, 1, mien('M-20 -12C20 -38 80 -34 92 0C80 34 20 38 -20 12Z', '#d8a257', VD))))
        if (nam < 0.02) { den(T[1], Mm, p, 1, [tayX - 40, tayY + 50], [tayX, tayY]); den(T[0], Mm, p, -1, [tayX - 170, tayY + 70], [tayX - 30, tayY - 2]) }
        else {
          // Hai tua vắt lên gối sau đầu.
          for (const b of [-1, 1]) chuyen(T[(b + 1) / 2], Mm, p, b, nam, Mm.raSan(p, [b * 70, -66]), Mm.raSan(p, [b * 34, -92]))
        }
        let o = ''
        if (ta > 3.4) o += chumSao([[880, 480, 30], [170, 560, 26], [930, 640, 20]], ta, tron1((ta - 3.4) / 0.4), '#fffdf6')
        o_(mo(h, o))
      }
    },
  }
  /* ================= 逐: đàn ngỗng phá vườn, mực cùng chó lùa từng con ra khỏi cổng ================= */
  const D_NGONG = 'M-76 -70C-92 -92 -84 -104 -62 -92C-36 -112 -2 -104 18 -94C30 -112 24 -140 34 -162C46 -188 86 -182 88 -156C88 -138 72 -132 60 -130C54 -112 66 -94 70 -70C74 -32 38 -16 -2 -16C-44 -16 -68 -36 -76 -70Z'
  ;['#fffdf6', '#cfd8e4', '#f6dfae'].forEach((m, i) => { NHAN_VAT['ngong50_' + i] = vat49('Ngỗng', 170, 180, D_NGONG, m) })
  const DAT_C = 930, CONG_X = 748
  const NGONG = [{ x: 360, y: 660, ra: 4.3, dich: [870, 950] }, { x: 508, y: 660, ra: 2.9, dich: [916, 792] }, { x: 652, y: 660, ra: 1.5, dich: [870, 636] }]
  CANH.逐 = {
    lon: 1, dat: DAT_C, D: 8,
    vai: { n2: { ai: 'ngong50_2', x: 652, y: 660 }, n1: { ai: 'ngong50_1', x: 508, y: 660 }, n0: { ai: 'ngong50_0', x: 360, y: 660 }, muc: { ai: 'muctinh', x: 170, y: DAT_C + 30, lon: 2.95, them: ['mieng 0 o 1.2 cuoito 5.8 cuoi 6.6 cuoito'] }, cho: { ai: 'cho', x: 330, y: 900, lon: 2.6 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, c = the.cho; anTay(p, 'T'); anTay(p, 'P'); quayDuoc(vai.cho.m); c.lat = true
      // Mực và chó tiến dần theo từng con ngỗng bị lùa.
      const X = moc(ta, [[0, 170], [1.0, 170], [2.0, 200], [2.4, 200], [3.4, 240], [3.8, 240], [4.8, 280], [5.3, 280], [5.9, 420]])
      const XC = moc(ta, [[0, 390], [1.0, 390], [1.8, 650], [2.4, 490], [3.2, 640], [3.8, 490], [4.3, 490], [5.3, 660], [5.8, 660], [6.3, 646], [9, 646]])
      toiCho(p, vai.muc.m, X, DAT_C + 30); toiCho(c, vai.cho.m, XC, 900)
      const chay = ta > 0.9 && ta < 5.9 ? 1 : 0
      if (chay) { chanChay(p, ta * 2.6, 0.7); p.dy -= 9 * Math.abs(S(ta * 9)); p.rot += 8; c.dy -= 22 * Math.abs(S(ta * 13)); c.rot += 5 * S(ta * 13) }
      if (ta < 0.9) { p.mat = 'hoang'; c.gx = -0.8 } else if (ta < 5.8) { p.gx = 0.9 } else p.mat = 'vui'
      if (ta > 6.3) { c.mat = 'vui'; c.dy -= 24 * (xung(ta, 6.5, 6.85) + xung(ta, 7.0, 7.35)) }
      NGONG.forEach((n, i) => {
        const q = the['n' + i], m = vai['n' + i].m, u = kep((ta - n.ra) / 1.0), v = muot(u)
        const X_ = u < 0.55 ? tron(n.x, CONG_X + 6, v / 0.57) : tron(CONG_X + 6, n.dich[0], (v - 0.57) / 0.43)
        const Y_ = u < 0.55 ? tron(n.y, 780, v / 0.57) : tron(780, n.dich[1], (v - 0.57) / 0.43)
        toiCho(q, m, ta < n.ra ? n.x : Math.min(X_, n.dich[0]), (ta < n.ra ? n.y : Y_) - (u > 0 && u < 1 ? 70 * Math.abs(S(u * PI * 3)) : 0))
        q.dat = 0
        const mo_ = ta < n.ra - 0.2 ? Math.max(0, S(ta * 5 + i * 2)) : 0
        q.rot += 16 * mo_ + (u > 0 && u < 1 ? 9 * S(ta * 22) : 0)
        if (u >= 1) q.rot += 3 * S(ta * 3 + i)
      })
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const van = (y) => mien(`M${CONG_X - 24} ${y}V${y - 72}L${CONG_X} ${y - 96}L${CONG_X + 24} ${y - 72}V${y}Z`, '#d8a257', VD) + net(`M${CONG_X - 24} ${y - 40}h48`, '#8a5a30', 9)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#d8efff') + may(230, 150, 0.7) + hop(-20, 560, 1044, 1044, 0, '#a9d873') + net('M-20 560H1044', '#7cae4c', 10)
        // Luống rau.
        s += hop(30, 610, 700, 690, 30, '#9a6a42') + hop(30, 730, 700, 800, 30, '#9a6a42')
        for (let i = 0; i < 6; i++) for (const [y, l] of [[650, 0], [770, 56]]) { const X = 90 + i * 104 + l; if (X > 680) continue; s += cham(X, y - 12, 34, '#4fae4a', 'stroke="#fffdf6" stroke-width="5"') + net(`M${X - 20} ${y - 16}q20-26 40 0M${X} ${y - 34}v30`, '#bfe8a0', 7) }
        // Hàng rào ván chạy dọc, chừa cổng mở ở giữa.
        for (const y of [520, 610, 1000]) s += van(y)
        sau(mo(h, s))
        let v = ''
        NGONG.forEach((n, i) => {
          const q = the['n' + i], m = x.vai['n' + i].m; m.matG.style.display = 'none'
          const chay = ta > n.ra && ta < n.ra + 1
          v += theo(m, q, net(chay ? `M-14 -18l${f(16 * S(ta * 22))} 26M22 -18l${f(-16 * S(ta * 22))} 26` : 'M-14 -18v26M22 -18v26', '#f28c28', 12) + mien('M84 -170L126 -154L86 -142Z', '#f28c28', 'stroke="#fffdf6" stroke-width="4" stroke-linejoin="round"') + net(chay ? `M-44 -70Q-10 ${f(-100 - 26 * S(ta * 25))} 24 -70` : 'M-44 -66Q-12 -36 24 -62', '#c4ccd6', 11) + mat2(56, -163, 0, 11, { gx: ta < n.ra - 0.2 ? 0 : -0.8, kieu: ta < n.ra - 0.2 ? chop(ta, i) : 'tron' }))
        })
        // Cổng khép lại sau con cuối: ván dựng lên từng tấm.
        ;[708, 806, 904].forEach((y, i) => { const k = nay((ta - 5.9 - i * 0.14) / 0.25); if (k > 0.01) v += G(CONG_X, y, 0, k, `<g transform="translate(${-CONG_X} 0)">${van(0)}</g>`) })
        ve(mo(h, v))
        const xua = ta > 0.9 && ta < 5.9, khep = tron1((ta - 5.8) / 0.3) * (1 - tron1((ta - 6.6) / 0.3))
        if (xua) { chuyen(T[1], Mm, p, 1, tron1((ta - 0.9) / 0.25), Mm.raSan(p, [70, -34]), Mm.raSan(p, [78, -78 + 18 * S(ta * 15)])); chuyen(T[0], Mm, p, -1, tron1((ta - 0.9) / 0.25), Mm.raSan(p, [-52, -56]), Mm.raSan(p, [-46, -100 - 10 * S(ta * 15)])) }
        else if (khep > 0.01) { thaTua(T[0], Mm, p, -1); chuyen(T[1], Mm, p, 1, khep, [660, 960], [CONG_X - 18, 800]) }
        else { thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1) }
        let o = ''
        NGONG.forEach((n) => { const u = ta - n.ra; if (u > 0 && u < 0.7) o += [0, 1, 2].map((j) => `<ellipse cx="${f(n.x - 20 - j * 34 - u * 40)}" cy="${f(n.y - 110 - j * 26 + u * 90)}" rx="17" ry="7" fill="#fffdf6" stroke="#aab4c2" stroke-width="3" transform="rotate(${f(j * 50 + u * 200)} ${f(n.x - 20 - j * 34 - u * 40)} ${f(n.y - 110 - j * 26 + u * 90)})"/>`).join('') })
        if (ta > 6.6) o += chumSao([[90, 520, 34], [560, 560, 40], [320, 480, 26]], ta, tron1((ta - 6.6) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 消: vẽ tim trên cát, sóng tràn vào rút ra, không còn gì ================= */
  const D_TIMCAT = 'M660 900C540 830 480 770 486 700C492 630 610 612 660 690C710 612 828 630 834 700C840 770 780 830 660 900Z'
  CANH.消 = {
    lon: 1, dat: 560, D: 8,
    vai: { muc: { ai: 'muctinh', x: 230, y: 566, lon: 3.2, them: ['mieng 0 cuoi 3.3 o 4.4 ngang 5.2 o 6.4 cuoi'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P')
      p.dy -= 34 * xung(ta, 3.2, 3.6)
      if (ta < 2.8) { p.gx = 0.9; p.gy = 0.8; p.rot += 4 * S(ta * 3) } else if (ta < 3.3) p.mat = 'vui'
      else if (ta < 5.2) { p.gx = 0.9; p.gy = 0.9 } else if (ta < 6.4) { p.mat = 'do' } else p.mat = 'vui'
      if (ta > 3.3 && ta < 3.9) p.mat = 'hoang'
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), tim_ = lop(x, x.sau), song = lop(x), que = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      const duong = el(null, 'path', { d: D_TIMCAT })
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#f3d9a4') + net('M80 700h50M300 880h40M130 790h30M900 560h40M420 320h60M820 220h40M560 400h30', '#d9b877', 12)
        s += hop(-20, -20, 1044, 120, 0, '#cfeaff') + cham(890, 60, 40, '#ffd34d')
        sau(mo(h, s))
        const ve = kep((ta - 0.6) / 2.2), L = duong.getTotalLength(), con = 1 - tron1((ta - 3.95) / 0.1)
        tim_(mo(h * con, ve > 0.001 ? `<path d="${D_TIMCAT}" fill="${ve >= 1 ? '#e8c583' : 'none'}" stroke="#a5763a" stroke-width="30" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${f(L * ve)} ${f(L + 40)}"/>` : ''))
        // Sóng dâng từ dưới lên rồi rút.
        const cao = tron1((ta - 3.0) / 0.9) * (1 - tron1((ta - 4.4) / 0.9)), y = tron(1060, 590, cao)
        const bo = (yy, lech) => `M-20 ${f(yy)}` + Array.from({ length: 6 }, (_, i) => `Q${f(i * 180 + 70 + lech)} ${f(yy - 44)} ${f(i * 180 + 160)} ${f(yy + 6 * S(ta * 6 + i))}`).join('') + 'V1064H-20Z'
        let w = ''
        // Cát ướt bóng còn lại sau khi nước rút.
        const uot = tron1((ta - 4.4) / 0.6) * (1 - 0.7 * tron1((ta - 6.4) / 1.0))
        w += mo(uot * 0.55, mien(bo(590, 0), '#c9a86a'))
        w += cao > 0.01 ? mo(0.96, mien(bo(y, 0), '#57b3e6', 'stroke="#fffdf6" stroke-width="20"')) + net(`M120 ${f(y + 80)}q34-24 68 0t68 0M520 ${f(y + 150)}q34-24 68 0t68 0M800 ${f(y + 70)}q34-24 68 0t68 0`, '#d6f1ff', 13) : ''
        w += mien(bo(980 + 14 * S(ta * 2), 30), '#57b3e6', 'stroke="#fffdf6" stroke-width="14"')
        song(mo(h, w))
        // Que vẽ: chót que chạy theo nét tim.
        const cam = tron1((ta - 0.05) / 0.25) * (1 - tron1((ta - 2.9) / 0.3))
        const d_ = duong.getPointAtLength(L * ve)
        const [hx, hy] = [tron(410, d_.x, 0.45), tron(520, d_.y, 0.42)]
        let q = ''
        if (cam > 0.01) { const dau_ = [tron(hx + 100, d_.x, cam), tron(hy + 100, d_.y, cam)], c = `M${f(hx)} ${f(hy)}L${f(dau_[0])} ${f(dau_[1])}`; q += mo(cam, net(c, '#fffdf6', 30) + net(c, '#8a5a30', 18)) }
        que(mo(h, q))
        const nhun = tron1((ta - 6.3) / 0.35) * (1 - tron1((ta - 7.3) / 0.4))
        if (cam > 0.01) { chuyen(T[1], Mm, p, 1, cam, Mm.raSan(p, [62, -10]), [hx, hy]); thaTua(T[0], Mm, p, -1) }
        else if (nhun > 0.01) { chuyen(T[0], Mm, p, -1, nhun, Mm.raSan(p, [-62, -20]), Mm.raSan(p, [-76, -58])); chuyen(T[1], Mm, p, 1, nhun, Mm.raSan(p, [62, -20]), Mm.raSan(p, [76, -58])) }
        else { thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1) }
        let o = ''
        if (ta > 2.8 && ta < 3.4) o += chumSao([[460, 640, 34], [870, 650, 40]], ta, 1, '#f2a81a')
        if (ta > 5.4) o += chumSao([[560, 720, 30], [760, 800, 40], [640, 880, 24], [830, 660, 26]], ta, tron1((ta - 5.4) / 0.3), '#fffdf6')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 除: nhổ từng cây cỏ dại ném đi, chỉ còn rau xanh thẳng hàng ================= */
  NHAN_VAT.codai50 = vat49('Cỏ dại', 110, 190, 'M-14 0C-26 -40 -48 -80 -66 -104C-40 -100 -26 -84 -18 -66C-22 -112 -14 -160 2 -190C14 -150 18 -108 12 -74C22 -104 40 -134 66 -146C54 -106 36 -62 16 0Z', '#b59a2b')
  NHAN_VAT.bapcai50 = vat49('Bắp cải', 150, 120, 'M0 -120C38 -126 56 -102 56 -92C84 -86 82 -34 62 -22C52 4 -52 4 -62 -22C-82 -34 -84 -86 -56 -92C-56 -102 -38 -126 0 -120Z', '#4fae4a')
  NHAN_VAT.sot50 = vat49('Sọt cỏ', 190, 140, 'M-95 -140H95L70 0H-70Z', '#c98a3c')
  const DAT_R = 916, CO_X = [208, 448, 688, 928], NHO = [1.0, 2.25, 3.5, 4.75]
  CANH.除 = {
    lon: 1, dat: DAT_R, D: 8,
    vai: { sot: { ai: 'sot50', x: 904, y: 664, lon: 0.95 },
      r0: { ai: 'bapcai50', x: 88, y: DAT_R }, c0: { ai: 'codai50', x: 208, y: DAT_R, lon: 1.25 }, r1: { ai: 'bapcai50', x: 328, y: DAT_R }, c1: { ai: 'codai50', x: 448, y: DAT_R, lon: 1.25 }, r2: { ai: 'bapcai50', x: 568, y: DAT_R }, c2: { ai: 'codai50', x: 688, y: DAT_R, lon: 1.25 }, r3: { ai: 'bapcai50', x: 808, y: DAT_R }, c3: { ai: 'codai50', x: 928, y: DAT_R, lon: 1.25 },
      muc: { ai: 'muctinh', x: 142, y: 790, lon: 3.0, them: ['mieng 0 ngang 1.0 o 1.5 ngang 2.25 o 2.75 ngang 3.5 o 4.0 ngang 4.75 o 5.25 cuoi 6.2 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P'); p.dat = 0
      const X = moc(ta, [[0, 142], [1.7, 142], [2.2, 340], [2.9, 340], [3.4, 580], [4.1, 580], [4.7, 750], [5.5, 750], [6.3, 500]])
      toiCho(p, vai.muc.m, X, 790)
      const di = (ta > 1.7 && ta < 2.2) || (ta > 2.9 && ta < 3.4) || (ta > 4.1 && ta < 4.7) || (ta > 5.5 && ta < 6.3)
      if (di) { p.dy -= 14 * Math.abs(S(ta * 10)); chanChay(p, ta * 2.4, 0.7) }
      NHO.forEach((t0) => { const c = xung(ta, t0 - 0.35, t0 + 0.05); p.rot += 13 * c; p.q += 0.12 * c - 0.12 * xung(ta, t0 + 0.05, t0 + 0.35) })
      if (ta < 5.5) { p.gx = 0.9; p.gy = 0.6 } else p.mat = 'vui'
      the.sot.dat = 0
      for (let i = 0; i < 4; i++) {
        const q = the['c' + i], m = vai['c' + i].m, t0 = NHO[i], x0 = CO_X[i]
        const giat = tron1((ta - t0) / 0.2), bay = kep((ta - t0 - 0.35) / 0.55)
        const y1 = DAT_R - 104
        toiCho(q, m, tron(x0, 864 + i * 26, muot(bay)), tron(tron(DAT_R, y1, giat), 622, muot(bay)) - 250 * S(PI * bay))
        q.dat = 0; q.rot += 4 * S(ta * 3 + i) * (1 - giat) + 200 * S(PI * bay * 0.5) * (i % 2 ? 1 : -1) * (bay < 1 ? 1 : 0) + (bay >= 1 ? [-24, -6, 12, 28][i] : 0)
        q.hien = tron(1, 0.6, bay)
        if (i < 4 && ta < t0) q.q += 0.06 * S(ta * 6 + i)
        const r = the['r' + i]; r.dat = 0; if (ta > 5.6) { r.dy -= 22 * xung(ta, 5.7 + i * 0.14, 6.0 + i * 0.14) }
      }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), dat_ = lop(x, x.sau), la_ = el(x.truoc, 'g'), T = [tay2(x), tay2(x)], o_ = lop(x)
      // Mặt rau và cỏ nằm dưới mực, để cỏ đang bay không che mặt mực.
      Mm.g.before(la_)
      const la = (s) => sua1(la_, s)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc
        let s = nen('#d8efff') + may(300, 150, 0.8) + hop(-20, 640, 1044, 1044, 0, '#a9d873') + net('M-20 640H1044', '#7cae4c', 10)
        sau(mo(h, s))
        dat_(mo(h, hop(-20, DAT_R - 14, 1044, 1044, 0, '#8a5a30') + net(`M-20 ${DAT_R - 14}H1044`, '#6b4224', 12) + net(`M60 ${DAT_R + 56}h120M330 ${DAT_R + 70}h90M600 ${DAT_R + 50}h120M870 ${DAT_R + 66}h80`, '#6b4224', 14)))
        let v = ''
        for (let i = 0; i < 4; i++) {
          const r = the['r' + i], m = x.vai['r' + i].m; m.matG.style.display = 'none'
          v += theo(m, r, net('M-46 -30Q-30 -84 0 -92Q30 -84 46 -30M0 -92V-14', '#c6efa8', 8) + mat2(0, -52, 24, 12, { gx: -0.3, gy: -0.3, kieu: ta > 5.6 ? 'vui' : chop(ta, i) }) + (ta > 5.6 ? net('M-12 -30Q0 -16 12 -30', M.muc, 6) : net('M-10 -26H10', M.muc, 6)))
          const q = the['c' + i], mc = x.vai['c' + i].m; mc.matG.style.display = 'none'
          const bay = kep((ta - NHO[i] - 0.35) / 0.55)
          v += theo(mc, q, cham(2, -190, 17, '#f2d13a', 'stroke="#fffdf6" stroke-width="5"') + mat2(0, -46, 15, 11, { gx: -0.4, kieu: bay >= 1 ? 'nham' : 'tron' }) + net(ta > NHO[i] ? 'M-8 -20Q0 -30 8 -20' : 'M-8 -24H8', M.muc, 6) + (ta > NHO[i] ? net('M-10 2l-20 34M2 4v40M12 2l20 30', '#6b4224', 9) : ''))
          if (ta > NHO[i] && ta < NHO[i] + 0.45) { const u = (ta - NHO[i]) / 0.45, x0 = CO_X[i]; v += [-1, 0, 1].map((k) => cham(f(x0 + k * (30 + u * 70)), f(DAT_R - 20 - 80 * S(PI * u) + k * k * 14), 15 * (1 - u * 0.5), '#6b4224', 'stroke="#fffdf6" stroke-width="4"')).join('') }
        }
        // Vành sọt đè lên cỏ.
        v += theo(x.vai.sot.m, the.sot, mien('M-95 -140H95L70 0H-70Z', '#c98a3c', VD) + net('M-102 -140H102', '#fffdf6', 34) + net('M-102 -140H102', '#a8703f', 22) + net('M-70 -104L66 -40M70 -104L-66 -40', '#a8703f', 10))
        x.vai.sot.m.matG.style.display = 'none'
        la(mo(h, v))
        // Tua mực vươn tới ngọn cỏ bên phải, giật lên rồi vung sang sọt.
        let lan = -1
        NHO.forEach((t0, i) => { if (ta > t0 - 0.35 && ta < t0 + 0.6) lan = i })
        thaTua(T[0], Mm, p, -1)
        if (lan >= 0) {
          const t0 = NHO[lan], q = the['c' + lan], mc = x.vai['c' + lan].m, ngon = mc.raSan(q, [0, -34])
          const u = tron1((ta - t0 + 0.35) / 0.3) * (1 - tron1((ta - t0 - 0.35) / 0.25))
          chuyen(T[1], Mm, p, 1, u, Mm.raSan(p, [62, -8]), ngon)
        } else thaTua(T[1], Mm, p, 1)
        let o = ''
        if (ta > 5.6) o += chumSao([[100, 740, 30], [366, 720, 36], [634, 740, 30], [902, 724, 36], [220, 880, 22]], ta, tron1((ta - 5.6) / 0.3), '#f2a81a')
        o_(mo(h, o))
      }
    },
  }
  /* ================= 失: sợi dây tuột khỏi tua mà không hay, bóng bay mất hút ================= */
  NHAN_VAT.bongbay50 = vat49('Bóng bay', 200, 230, 'M0 -230C58 -230 100 -184 100 -130C100 -70 48 -28 10 -18L20 0H-20L-10 -18C-48 -28 -100 -70 -100 -130C-100 -184 -58 -230 0 -230Z', '#e2402f')
  const DAT_T2 = 946
  CANH.失 = {
    lon: 1, dat: DAT_T2, D: 8,
    vai: { muc: { ai: 'muctinh', x: 400, y: DAT_T2, lon: 3.5, them: ['mieng 0 cuoi 0.6 o 1.0 cuoi 1.4 o 1.8 cuoi 2.9 ngang 3.6 o 5.6 meo'] }, bong: { ai: 'bongbay50', x: 700, y: 560 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, b = the.bong; anTay(p, 'T'); anTay(p, 'P'); b.dat = 0
      // Mải ngân nga, nhắm mắt; dây tuột lúc 1.6 mà chưa biết.
      if (ta < 2.9) { p.mat = 'vui'; p.rot += 8 * S(ta * 4); p.dy -= 9 * Math.abs(S(ta * 4)) }
      else if (ta < 3.6) { p.gx = 1; p.gy = 0.4 }
      else if (ta < 5.6) { p.mat = 'hoang'; p.gy = -1; p.gx = 0.6 }
      else { p.mat = 'buon'; p.gy = -0.5; p.q += 0.06 * tron1((ta - 5.8) / 0.6) }
      p.dy -= 56 * (xung(ta, 3.9, 4.4) + 0.7 * xung(ta, 4.55, 5.0))
      const u = kep((ta - 1.6) / 4.6), v = u * u * 0.35 + u * 0.65
      toiCho(b, vai.bong.m, tron(700, 830, v) + 34 * S(u * 9), tron(560, 80, v))
      b.hien = u < 1 ? tron(1, 0.14, u) : 0.001
      b.rot += 6 * S(ta * 2.6)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mb = x.vai.bong.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, b = the.bong
        let s = nen('#bfe2ff') + may(170, 200, 0.8) + may(720, 370, 0.6) + may(360, 90, 0.45)
        s += hop(-20, DAT_T2 - 30, 1044, 1044, 0, '#9ccf66') + net(`M-20 ${DAT_T2 - 30}H1044`, '#76a84a', 9)
        sau(mo(h, s))
        const u = kep((ta - 1.6) / 4.6)
        Mb.matG.style.display = 'none'
        const [bx, by] = Mb.raSan(b, [0, -4])
        const tuot = tron1((ta - 1.55) / 0.3)
        const [tx, ty] = Mm.raSan(p, [74, -44])
        // Dây: khi còn cầm thì nối tới chót tua, tuột rồi thì buông thõng theo bóng.
        const cuoi = [tron(tx, bx - 26, tuot), tron(ty, by + 190 * (b.hien || 0.2), tuot)]
        let v = u < 1 ? net(`M${f(bx)} ${f(by)}Q${f(tron((bx + tx) / 2 + 30, bx + 30, tuot))} ${f((by + cuoi[1]) / 2)} ${f(cuoi[0])} ${f(cuoi[1])}`, '#6b5440', tron(9, 5, u)) : ''
        if (u < 1) v += theo(Mb, b, net('M-64 -150Q-60 -196 -20 -208', '#ffb3a8', 17) + mat2(0, -126, 30, 17, { gx: -0.5, gy: 0.6, kieu: ta < 1.6 ? chop(ta) : 'vui' }) + net('M-18 -88Q0 -70 18 -88', M.muc, 8))
        ve(mo(h, v))
        // Tua giữ dây, rồi còn trống không.
        const nhay_ = tron1((ta - 3.7) / 0.25) * (1 - tron1((ta - 5.2) / 0.35)), nhin = tron1((ta - 2.9) / 0.3) * (1 - tron1((ta - 3.6) / 0.25)), ha = tron1((ta - 5.5) / 0.5)
        if (nhay_ > 0.01) { den(T[1], Mm, p, 1, Mm.raSan(p, [66, -60]), tron2([tx, ty], Mm.raSan(p, [52, -122]), nhay_)); chuyen(T[0], Mm, p, -1, nhay_, Mm.raSan(p, [-66, -60]), Mm.raSan(p, [-50, -122])) }
        else {
          thaTua(T[0], Mm, p, -1)
          den(T[1], Mm, p, 1, tron2(tron2(Mm.raSan(p, [62, -22]), Mm.raSan(p, [60, -8]), nhin), Mm.raSan(p, [56, -18]), ha), tron2(tron2([tx, ty], Mm.raSan(p, [70, -30]), nhin), Mm.raSan(p, [58, -8]), ha))
        }
        let o = ''
        if (ta < 2.9) for (let i = 0; i < 2; i++) { const k = (ta * 0.6 + i * 0.5) % 1; o += G(170 - k * 60, 520 - k * 170, 12 * S(k * 8), 0.7 * S(PI * k), cham(0, 0, 24, M.muc) + net('M22 -2V-84Q52 -70 56 -46', M.muc, 11)) }
        if (tuot > 0 && ta < 2.3) o += net(`M${f(tx - 6)} ${f(ty - 40)}l-6 -30M${f(tx + 30)} ${f(ty - 26)}l24 -22M${f(tx + 42)} ${f(ty + 10)}h32`, '#e2402f', 12)
        if (ta > 3.6 && ta < 4.4) o += chamThan(400, 370, nay((ta - 3.6) / 0.25))
        if (ta > 6.2 && ta < 6.8) o += chumSao([[830, 90, 44]], ta, 1, '#fffdf6')
        if (ta > 6.4) o += giotLe(...Mm.raSan(p, [-30, -38 + 22 * kep((ta - 6.4) / 1.0)]), 1)
        o_(mo(h, o))
      }
    },
  }

  /* ================= 弃: đặt đồ chơi gãy cạnh thùng rác, quay đi không ngoái lại ================= */
  NHAN_VAT.robot50 = vat49('Rô bốt đồ chơi gãy', 150, 210, 'M-50 -210H50Q64 -210 64 -196V-132Q64 -118 50 -118H20V-106H52Q66 -106 66 -92V-30Q66 -18 52 -18H44V0H14V-18H-14V0H-44V-18H-52Q-66 -18 -66 -30V-92Q-66 -106 -52 -106H-20V-118H-50Q-64 -118 -64 -132V-196Q-64 -210 -50 -210Z', '#a9bccd')
  NHAN_VAT.thung50 = vat49('Thùng rác', 200, 270, 'M-100 -238H-40V-262Q-40 -270 -28 -270H28Q40 -270 40 -262V-238H100V-206H88L74 0H-74L-88 -206H-100Z', '#4c7a63')
  const DAT_B = 930
  CANH.弃 = {
    lon: 1, dat: DAT_B, D: 8,
    vai: { thung: { ai: 'thung50', x: 896, y: DAT_B }, muc: { ai: 'muctinh', x: 400, y: DAT_B, lon: 3.3, them: ['mieng 0 ngang 6.9 cuoi'] }, robot: { ai: 'robot50', x: 610, y: 800, lon: 1.25 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, r = the.robot; anTay(p, 'T'); anTay(p, 'P'); the.thung.dat = 0
      const toi_ = tron1((ta - 0.5) / 0.9), dat_ = tron1((ta - 1.3) / 0.45), di = kep((ta - 2.9) / 3.4)
      const X = ta < 2.9 ? tron(400, 480, toi_) : tron(480, 140, di)
      toiCho(p, vai.muc.m, X, DAT_B)
      if ((ta > 0.5 && ta < 1.4) || (di > 0 && di < 1)) { chanChay(p, ta * 2.1, 1); p.dy -= 8 * Math.abs(S(ta * 10.5)) }
      p.q += 0.1 * xung(ta, 1.35, 1.8)
      // Mặt tỉnh bơ: mí sụp, nhìn về phía đi, không ngoái.
      if (ta < 2.0) { p.gx = 0.9; p.gy = 0.5 } else { p.mat = 'lo'; p.gx = -0.9; p.gy = -0.3 }
      if (di > 0 && di < 1) p.rot += -5
      const xx = tron(610 + (X - 400), 712, dat_), yy = tron(800, DAT_B, dat_) - 40 * S(PI * dat_)
      toiCho(r, vai.robot.m, ta < 1.3 ? 610 + (X - 400) : xx, ta < 1.3 ? 800 + p.dy * 2 : yy)
      r.dat = 0; r.rot += 8 * (1 - dat_) + 10 * tron1((ta - 1.8) / 0.3) - 3 * S(ta * 2.2) * tron1((ta - 3) / 1)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mr = x.vai.robot.m, Mt = x.vai.thung.m, sau = lop(x, x.sau), ve = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, r = the.robot
        let s = nen('#8d94bd') + cham(170, 180, 64, '#fdf1c0', 'stroke="#fffdf6" stroke-width="8"') + cham(206, 160, 54, '#8d94bd')
        s += net('M420 120h2M620 230h2M820 130h2M520 330h2M930 300h2', '#fffdf6', 14)
        s += hop(-20, DAT_B - 24, 1044, 1044, 0, '#6d6478') + net(`M-20 ${DAT_B - 24}H1044`, '#4f475c', 10)
        sau(mo(h, s))
        Mr.matG.style.display = 'none'; Mt.matG.style.display = 'none'
        let v = theo(Mt, the.thung, net('M-42 -186L-36 -24M0 -186V-24M42 -186L36 -24', '#9fd0b4', 14))
        const buon = ta > 2.6
        const roi = tron1((ta - 1.75) / 0.3)
        v += theo(Mr, r, net('M0 -210Q4 -244 36 -240', '#fffdf6', 17) + net('M0 -210Q4 -244 36 -240', '#6d7f92', 9) + cham(36, -240, 13, '#e2402f', 'stroke="#fffdf6" stroke-width="5"')
          + net('M-66 -86L-92 -56', '#fffdf6', 34) + net('M-66 -86L-92 -56', '#a9bccd', 22)
          + hop(-34, -88, 34, -40, 8, '#f2b632') + cham(-14, -64, 8, '#e2402f') + cham(14, -64, 8, '#3f7fd0') + net('M26 -106l-12 22l16 10l-12 22', '#4f5f70', 7)
          + mat2(0, -170, 27, 17, { gx: buon ? -0.9 : -0.4, gy: buon ? 0.2 : 0, kieu: chop(ta, 0.5) }) + net(buon ? 'M-18 -132Q0 -146 18 -132' : 'M-14 -138H14', M.muc, 8)
          + (buon ? net('M-44 -196L-18 -188M44 -196L18 -188', M.muc, 7) : ''))
        // Cánh tay gãy rời, nằm dưới đất (lúc còn bế thì lủng lẳng).
        const [ax, ay] = Mr.raSan(r, [70, -84])
        const tayR = [tron(ax + 8, 764, roi), tron(ay + 14, DAT_B + 26, roi * roi)]
        v += G(tayR[0], tayR[1], tron(40, 96, roi), 1, net('M0 -26L0 26', '#fffdf6', 34) + net('M0 -26L0 26', '#a9bccd', 22) + cham(0, 30, 14, '#6d7f92'))
        if (ta > 4.4) v += giotLe(...Mr.raSan(r, [-30, -146 + 34 * kep((ta - 4.4) / 0.9)]), 1)
        ve(mo(h, v))
        const be = 1 - tron1((ta - 1.75) / 0.35)
        thaTua(T[0], Mm, p, -1)
        if (be > 0.01) chuyen(T[1], Mm, p, 1, be, Mm.raSan(p, [64, -6]), Mr.raSan(r, [-48, -56])); else thaTua(T[1], Mm, p, 1)
        let o = ''
        if (ta > 1.75 && ta < 2.2) o += net(`M790 ${DAT_B + 6}l30 -22M790 ${DAT_B + 34}h36M640 ${DAT_B + 6}l-30 -22`, '#fffdf6', 12)
        if (ta > 3.3) for (let i = 0; i < 3; i++) { const X = Mm.raSan(p, [0, 0])[0] + 130 + i * 70; if (X > 560 || ta < 3.3 + i * 0.5) continue; o += `<ellipse cx="${f(X)}" cy="${DAT_B + 30 + (i % 2) * 22}" rx="22" ry="10" fill="#4f475c"/>` }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 舍: đưa gấu cũ cho em, nắm tai mãi chưa buông, hít sâu rồi thả ================= */
  NHAN_VAT.gau50 = vat49('Gấu bông cũ', 190, 240, 'M-40 -236C-12 -256 12 -256 40 -236C76 -242 86 -200 62 -178C68 -156 60 -132 42 -120C80 -114 104 -84 88 -66C76 -58 62 -66 54 -76C64 -44 62 -24 56 -18C80 -8 72 6 40 0H14Q0 -14 -14 0H-40C-72 6 -80 -8 -56 -18C-62 -24 -64 -44 -54 -76C-62 -66 -76 -58 -88 -66C-104 -84 -80 -114 -42 -120C-60 -132 -68 -156 -62 -178C-86 -200 -76 -242 -40 -236Z', '#b97f4c')
  NHAN_VAT.embe50 = { ...NHAN_VAT.emgai, mon: (k) => NHAN_VAT.emgai.mon(k).filter((q) => q.lop !== 'cam') }
  const DAT_G = 940
  CANH.舍 = {
    lon: 1, dat: DAT_G, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 250, y: DAT_G, lon: 3.5, them: ['mieng 0 cuoi 1.2 ngang 2.4 meo 4.6 o 5.3 ngang 5.9 cuoi'] }, em: { ai: 'embe50', x: 848, y: DAT_G, lon: 2.9, them: ['mieng 0 o 1.6 cuoi 2.6 o 3.0 meo 3.6 o 5.6 cuoito'] }, gau: { ai: 'gau50', x: 470, y: DAT_G - 40 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, e = the.em, g = the.gau; anTay(p, 'T'); anTay(p, 'P'); anTay(e, 'T'); anTay(e, 'P'); g.dat = 0
      const dua = tron1((ta - 1.2) / 0.9), tha = tron1((ta - 5.45) / 0.3)
      const giat = ta > 2.4 && ta < 4.6 ? Math.max(0, S((ta - 2.4) * PI * 1.8)) : 0
      const X = tron(tron(440, 570, dua) + 40 * giat, 666, tha)
      toiCho(g, vai.gau.m, X, DAT_G - 30 - 60 * S(PI * tha) - 8 * S(PI * dua))
      g.rot += 9 * giat + 6 * tha
      if (ta < 1.2) { p.mat = 'vui'; p.rot += 5 * S(ta * 3); g.rot += 5 * S(ta * 3) }
      else if (ta < 4.6) { p.mat = 'buon'; p.gx = 0.8; p.gy = 0.4; p.rot += -5 * giat }
      else if (ta < 5.45) { p.mat = 'chat'; p.q -= 0.12 * tron1((ta - 4.6) / 0.7) }
      else { p.gx = 0.8; if (ta > 6.0) p.mat = 'vui'; else p.mat = 'buon'; p.q += 0.1 * xung(ta, 5.45, 5.9) }
      e.gx = -0.8; e.rot += -6 * giat
      if (ta > 5.6) { e.mat = 'vui'; e.rot += 7 * S(ta * 5); e.dy -= 14 * Math.abs(S(ta * 5)) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Me = x.vai.em.m, Mg = x.vai.gau.m, sau = lop(x, x.sau), tai = lop(x), ve = lop(x), T = [tay2(x), tay2(x)], E_ = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, e = the.em, g = the.gau
        let s = nen('#fbe3c2') + hop(-20, DAT_G - 30, 1044, 1044, 0, '#c98f56') + net(`M-20 ${DAT_G - 30}H1044`, '#8a5a30', 11)
        s += hop(380, 120, 660, 380, 18, '#cfe8ff', 'stroke="#a8703f" stroke-width="20"') + net('M520 120V380M380 250H660', '#a8703f', 12)
        s += `<ellipse cx="512" cy="968" rx="400" ry="46" fill="#e8a57a"/>`
        sau(mo(h, s))
        Mg.matG.style.display = 'none'
        // Tai gấu bị giữ: kéo dài từ đầu gấu tới chót tua.
        const giu_ = tron1((ta - 1.2) / 0.5) * (1 - tron1((ta - 5.45) / 0.12))
        const goc_ = Mg.raSan(g, [-50, -212])
        const [mx, my] = Mm.raSan(p, [74, -52])
        const chot_ = tron2(Mg.raSan(g, [-62, -228]), [Math.min(mx, goc_[0] - 4), my], giu_)
        let t = ''
        if (giu_ > 0.05) { const d = `M${f(goc_[0])} ${f(goc_[1])}L${f(chot_[0])} ${f(chot_[1])}`; t = net(d, GIAY, 44) + cham(f(chot_[0]), f(chot_[1]), 45, GIAY) + net(d, '#b97f4c', 32) + cham(f(chot_[0]), f(chot_[1]), 38, '#b97f4c') + cham(f(chot_[0]), f(chot_[1]), 21, '#f0c9a0') }
        tai(mo(h, t))
        const vui = ta > 5.6
        let v = theo(Mg, g, `<ellipse cx="0" cy="-146" rx="33" ry="25" fill="#f0c9a0"/>` + mien('M-12 -158H12L0 -144Z', '#5a3418') + net(vui ? 'M-16 -138Q0 -122 16 -138' : 'M-10 -132Q0 -140 10 -132', '#5a3418', 6) + mat2(0, -188, 26, 13, { gx: ta < 1.2 ? -0.3 : ta < 5.45 ? -0.8 : 0.6, kieu: vui ? 'vui' : chop(ta, 0.3) }) + hop(18, -92, 58, -50, 6, '#d9694f', 'stroke="#fffdf6" stroke-width="4"') + net('M24 -86l8 8M44 -68l8 8M24 -58l8 -8M44 -84l8 -8', '#fffdf6', 4) + `<ellipse cx="-58" cy="-10" rx="17" ry="11" fill="#f0c9a0"/><ellipse cx="58" cy="-10" rx="17" ry="11" fill="#f0c9a0"/>` + cham(54, -216, 16, '#f0c9a0') + (ta < 1.2 || vui ? cham(-54, -216, 16, '#f0c9a0') : ''))
        ve(mo(h, v))
        // Tua mực giữ tai; lúc đầu ôm gấu.
        const om = 1 - tron1((ta - 1.2) / 0.4), vay_ = tron1((ta - 6.3) / 0.3)
        if (om > 0.01) { chuyen(T[1], Mm, p, 1, 1, Mm.raSan(p, [52, -4]), Mg.raSan(g, [34, -70])); den(T[0], Mm, p, -1, Mm.raSan(p, [-30, 16]), tron2(Mm.raSan(p, [-42, -6]), Mg.raSan(g, [-44, -60]), om)) }
        else {
          if (vay_ > 0.01) chuyen(T[1], Mm, p, 1, 1, Mm.raSan(p, [66, -36]), tron2(Mm.raSan(p, [42, -6]), Mm.raSan(p, [62 + 8 * S(ta * 9), -86]), vay_))
          else if (giu_ > 0.05) den(T[1], Mm, p, 1, Mm.raSan(p, [56, -30]), chot_)
          else thaTua(T[1], Mm, p, 1)
          thaTua(T[0], Mm, p, -1)
        }
        const voi_ = tron1((ta - 1.7) / 0.35)
        chuyen(E_[0], Me, e, -1, voi_, tron2(Me.raSan(e, [-46, -4]), Mg.raSan(g, [40, -12]), 0.3), Mg.raSan(g, [62, -74]))
        if (ta > 5.6) chuyen(E_[1], Me, e, 1, tron1((ta - 5.6) / 0.3), Me.raSan(e, [10, 14]), Mg.raSan(g, [30, -30])); else thaTua(E_[1], Me, e, 1)
        let o = ''
        if (ta > 2.6 && ta < 5.4) o += giotLe(...Mm.raSan(p, [-28, -38 + 14 * kep((ta - 2.6) / 2)]), tron1((ta - 2.6) / 0.3))
        if (ta > 4.6 && ta < 5.45) { const u = (ta - 4.6) / 0.85; o += mo(S(PI * u), net('M30 500h76M20 560h60M50 440h60', '#8fb6d8', 13)) }
        if (ta > 5.45 && ta < 6.3) { const u = (ta - 5.45) / 0.85; o += mo(1 - u, cham(f(410 + u * 90), f(740 - u * 40), f(24 + u * 20), '#fffdf6', 'stroke="#a9b8c8" stroke-width="6"') + cham(f(480 + u * 110), f(700 - u * 60), f(16 + u * 16), '#fffdf6', 'stroke="#a9b8c8" stroke-width="6"')) }
        if (ta > 5.8) for (let i = 0; i < 3; i++) { const u = ((ta - 5.8) * 0.5 + i / 3) % 1; o += tim(700 + i * 90 + 14 * S(u * 7), 620 - u * 300, S(PI * u)) }
        o_(mo(h, o))
      }
    },
  }

  /* ================= 遗: cả nhà lên xe đi rồi mới thấy mực con còn đứng lại ================= */
  NHAN_VAT.oto50 = vat49('Ô tô nhà mực', 540, 340, 'M-270 -76Q-270 -124 -224 -132L-204 -330Q-200 -346 -180 -346H150Q172 -346 184 -330L232 -156Q270 -146 270 -100V-62Q270 -48 254 -48H-254Q-270 -48 -270 -62Z', '#e2554a')
  const DAT_X = 934
  CANH.遗 = {
    lon: 1, dat: DAT_X, D: 8.4,
    vai: { muc: { ai: 'muctinh', x: 172, y: DAT_X, lon: 2.9, them: ['mieng 0 cuoi 2.3 o 3.0 meo 5.4 cuoi 6.0 cuoito'] }, xe: { ai: 'oto50', x: 600, y: DAT_X }, bo: { ai: 'bo', x: 512, y: 858, lon: 1.85, them: ['mieng 0 cuoi 3.0 o 5.2 cuoi'] }, me: { ai: 'me', x: 690, y: 858, lon: 1.85, them: ['mieng 0 cuoi 3.0 o 5.2 cuoi'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p, 'T'); anTay(p, 'P')
      const X = moc(ta, [[0, 600], [0.9, 600], [2.9, 738], [3.7, 738], [5.3, 572], [9, 572]])
      const nay_ = (ta > 1.0 && ta < 2.9) || (ta > 3.8 && ta < 5.3) ? 5 * S(ta * 24) : 0
      const phanh = rung(ta, 2.95, 18, 5) + rung(ta, 5.3, 18, 5)
      for (const [k, x0, y0] of [['xe', 0, DAT_X], ['bo', -88, 858], ['me', 90, 858]]) { const q = the[k]; toiCho(q, vai[k].m, X + x0, y0 + nay_); q.dat = 0; if (k !== 'xe') { anTay(q, 'T'); anTay(q, 'P') } }
      the.xe.rot += 4 * phanh - 1.5 * khoang(ta, 0.9, 1.5, 0.2)
      for (const k of ['bo', 'me']) {
        const q = the[k]; q.rot += 14 * phanh
        if (ta < 2.9) { q.mat = 'vui'; q.rot += 5 * S(ta * 6 + (k === 'me' ? 1 : 0)) } else if (ta < 5.3) { q.mat = 'hoang'; q.gx = -1.2 } else { q.mat = 'vui' }
      }
      // Mực con mải đuổi theo bướm, quay lại thì xe đã đi.
      if (ta < 2.2) { p.gx = -0.9; p.gy = -0.7; p.rot += -5 + 3 * S(ta * 5); p.dy -= 14 * Math.abs(S(ta * 5)) }
      else if (ta < 3.0) { p.mat = 'do'; p.gx = 0.9 }
      else if (ta < 5.4) { p.mat = 'hoang'; p.gx = 0.9; p.dx += 2 * S(ta * 24) / vai.muc.m.s; p.q += 0.04 * S(ta * 14) }
      else p.mat = 'vui'
      p.q += 0.12 * rung(ta, 2.45, 20, 7)
      p.dy -= 26 * (xung(ta, 5.7, 6.05) + xung(ta, 6.15, 6.5))
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mx = x.vai.xe.m, sau = lop(x, x.sau), kinh_ = el(x.truoc, 'g'), cua = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      x.vai.xe.m.g.after(kinh_)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.xe
        let s = nen('#d3ecff') + may(330, 160, 0.8) + may(760, 290, 0.6)
        s += hop(-20, 760, 1044, DAT_X - 40, 0, '#9ccf66') + hop(-20, DAT_X - 40, 1044, 1044, 0, '#8d8790') + net(`M40 ${DAT_X + 50}h110M300 ${DAT_X + 50}h110M560 ${DAT_X + 50}h110M820 ${DAT_X + 50}h110`, '#fffdf6', 12)
        // Trạm nghỉ: mái che và biển chữ P.
        s += hop(36, 380, 62, DAT_X - 30, 6, '#8a5a30', VT) + hop(16, 300, 190, 440, 18, '#2f78b5', VT) + net('M78 414V326H116C152 326 152 378 116 378H78', '#fffdf6', 22)
        sau(mo(h, s))
        Mx.matG.style.display = 'none'
        sua1(kinh_, mo(h, theo(Mx, q, mien('M-182 -324H-20V-150H-200Z', '#cfeaff', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + mien('M4 -324H146Q158 -324 164 -312L212 -150H4Z', '#cfeaff', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'))))
        // Cửa xe che nửa dưới người ngồi trong, rồi đến đèn, bánh.
        let c = theo(Mx, q, mien('M-238 -152H232Q270 -146 270 -100V-62Q270 -48 254 -48H-254Q-270 -48 -270 -62V-76Q-270 -124 -224 -132L-222 -152Z', '#e2554a') + net('M-222 -152H224', '#fffdf6', 8) + net('M-8 -150V-56M30 -122h38', '#a83a30', 9) + hop(234, -122, 264, -94, 8, '#ffe27a') + hop(-266, -112, -244, -84, 6, '#ffb03a'))
        const quay_ = ta * ((ta > 0.9 && ta < 2.9) ? 9 : (ta > 3.8 && ta < 5.3) ? -9 : 0)
        for (const b of [-158, 164]) c += theo(Mx, q, cham(b, -44, 62, '#322c30', 'stroke="#fffdf6" stroke-width="8"') + cham(b, -44, 26, '#c9ced6') + net(`M${f(b - 24 * C(quay_))} ${f(-44 - 24 * S(quay_))}L${f(b + 24 * C(quay_))} ${f(-44 + 24 * S(quay_))}`, '#6d7680', 7))
        cua(mo(h, c))
        const u = tron1((ta - 3.0) / 0.3) * (1 - tron1((ta - 5.5) / 0.3))
        if (u > 0.01) { chuyen(T[0], Mm, p, -1, u, Mm.raSan(p, [-64, -50]), Mm.raSan(p, [-52, -104 + 14 * S(ta * 17)])); chuyen(T[1], Mm, p, 1, u, Mm.raSan(p, [64, -50]), Mm.raSan(p, [56, -100 - 14 * S(ta * 17)])) } else { thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1) }
        let o = ''
        // Bướm.
        if (ta < 3.0) { const bx = 110 - 30 * S(ta * 2) - 120 * tron1((ta - 2.2) / 0.8), by = 560 + 34 * S(ta * 3.4), vo = 0.45 + 0.55 * Math.abs(C(ta * 12)); o += mo(1 - tron1((ta - 2.6) / 0.4), `<g transform="translate(${f(Math.max(bx, 50))} ${f(by)})"><ellipse cx="${f(-20 * vo)}" cy="0" rx="${f(22 * vo)}" ry="30" fill="#f2b632" stroke="#fffdf6" stroke-width="5"/><ellipse cx="${f(20 * vo)}" cy="0" rx="${f(22 * vo)}" ry="30" fill="#f2b632" stroke="#fffdf6" stroke-width="5"/>${net('M0 -24V24', M.muc, 9)}</g>`) }
        // Khói xe và vệt phanh.
        const [ox, oy] = Mx.raSan(q, [-284, -70])
        if ((ta > 0.9 && ta < 2.8)) for (let i = 0; i < 3; i++) { const k = (ta * 2 + i / 3) % 1; o += mo(1 - k, cham(f(ox - 10 - k * 70), f(oy - k * 40), f(14 + k * 20), '#eceff3')) }
        if (ta > 2.9 && ta < 3.7) o += net(`M${f(ox + 70)} ${DAT_X + 4}h-150M${f(ox + 410)} ${DAT_X + 4}h-110`, '#4f475c', 16)
        if (ta > 3.0 && ta < 3.9) { const [a, b] = Mx.raSan(q, [-10, -408]); o += chamThan(a, b, nay((ta - 3.0) / 0.2)) }
        if (ta > 3.3 && ta < 5.5) for (const b of [-1, 1]) o += giotLe(...Mm.raSan(p, [b * 34, -40 + 20 * (((ta - 3.3) * 1.6 + (b > 0 ? 0.5 : 0)) % 1)]), 1)
        if (ta > 5.8) for (let i = 0; i < 3; i++) { const k = ((ta - 5.8) * 0.5 + i / 3) % 1; o += tim(260 + i * 40 + 14 * S(k * 7), 500 - k * 280, 0.9 * S(PI * k)) }
        o_(mo(h, o))
      }
    },
  }
}
