/* CHỮ TRỪU TƯỢNG · 51. Trợ từ, từ nối, từ bổ nghĩa   (giao-viec-23.md)
   Mẻ 4: 和 与 并 或 且 而 但 却 虽 竟. */
{
  const { goc } = DO_CANH, { E, hop, khoang, xung, rung } = DO_CANH.tien, { so } = DO_CANH.dt
  const M = MAU_SAC
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const nhayDo = (a, b) => { const s = nhapDo(a, b); return (t) => kep((s(t) - 0.35) * 4) }
  const tron1 = (a) => muot(kep(a))
  const tron2 = (A, B, u) => [tron(A[0], B[0], u), tron(A[1], B[1], u)]
  const ngoiSao = (x, y, r, m = '#f2a81a') => (r < 2 ? '' : mien(`M${f(x)} ${f(y - r)}Q${f(x)} ${f(y)} ${f(x + r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y + r)}Q${f(x)} ${f(y)} ${f(x - r)} ${f(y)}Q${f(x)} ${f(y)} ${f(x)} ${f(y - r)}Z`, m))
  const chumSao = (ds, t, u, mau) => ds.map(([x, y, r], i) => ngoiSao(x, y, r * u * (0.75 + 0.35 * S(t * 8 + i * 2.3)), mau)).join('')
  const chanChay = (p, w, k) => { if (k < 0.01) return; p.chan = (i, c) => { const u = (((w + i * 0.4) % 1) + 1) % 1, tren = u >= 0.5, v = tren ? (u - 0.5) * 2 : u * 2, x = tren ? tron(-1, 1, muot(v)) : tron(1, -1, v); return [c[0] * tron(1, 0.72, k) + (x * 17 - 4) * k, c[1] - (tren ? S(v * PI) * 17 : 0) * k] } }
  const chop = (t, l = 0) => ((t + l) % 2.7 < 0.13 ? 'nham' : 'tron')
  /** Đôi mắt của đồ vật: tâm (x, y), cách nhau 2·dx, bán kính r. */
  const mat2 = (x, y, dx, r, { gx = 0, gy = 0, kieu = 'tron' } = {}) => [-1, 1].map((s) => {
    const X = x + s * dx
    if (kieu === 'vui') return vach(`M${f(X - r)} ${f(y + r * 0.35)}Q${f(X)} ${f(y - r * 1.1)} ${f(X + r)} ${f(y + r * 0.35)}`, M.muc, r * 0.45)
    if (kieu === 'nham') return vach(`M${f(X - r)} ${f(y)}Q${f(X)} ${f(y + r * 0.7)} ${f(X + r)} ${f(y)}`, M.muc, r * 0.4)
    return cham(f(X), f(y), f(r), M.trang, `stroke="${M.muc}" stroke-width="${f(r * 0.22)}"`) + cham(f(X + gx * r * 0.34), f(y + gy * r * 0.34), f(r * 0.55), M.muc) + cham(f(X + gx * r * 0.34 - r * 0.2), f(y + gy * r * 0.34 - r * 0.22), f(r * 0.18), M.trang)
  }).join('')
  const matrix = (m) => `matrix(${m.map((n) => n.toFixed(3)).join(' ')})`
  const theo = (m, p, s) => `<g transform="${matrix(m.maTran(p))}">${s}</g>`
  /* ---------- Tua vẽ tự do ---------- */
  let MO = 1
  const DAY = [4.9, 3.9, 0.8]
  const tay2 = (x, cha = x.truoc) => {
    const g = el(cha, 'g'), v = el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = el(g, 'path', { fill: 'var(--muc)' }), w = rongTay(...DAY)
    return (m, p, A, B, c, z = 1) => {
      g.style.display = z > 0.02 && MO > 0.02 ? '' : 'none'; if (z <= 0.02 || MO <= 0.02) return
      g.style.opacity = r2(MO)
      const t = (q) => [tron(A[0], q[0], z), tron(A[1], q[1], z)], C_ = t(c), B_ = t(B)
      d.setAttribute('d', khucTua(A, B_, C_, w)); v.setAttribute('d', khucTua(A, B_, C_, w, 0.2, 1)); g.setAttribute('transform', matrix(m.maTran(p)))
    }
  }
  const anTay = (p) => { for (const t of ['T', 'P']) p.tay[t] = { c: [t === 'P' ? 16 : -16, -38], k: 0.1, dai: 1, nghi: false } }
  /** Gốc tua ở thân, ngang áo: b = -1 bên trái, 1 bên phải. */
  const vaiT = (b) => [22 * b, -26]
  /** Tua tới điểm C trên sân, khuỷu B trên sân. */
  const den = (T, m, p, b, B, C_, z = 1) => T(m, p, vaiT(b), m.vaoRieng(p, B), m.vaoRieng(p, C_), z)
  const thaTua = (T, m, p, b) => T(m, p, vaiT(b), [50 * b, -30], [42 * b, -6])
  /** Từ tư thế buông chuyển dần sang tới (B, C) trên sân. */
  const chuyen = (T, m, p, b, u, B, C_) => den(T, m, p, b, tron2(m.raSan(p, [50 * b, -30]), B, u), tron2(m.raSan(p, [42 * b, -6]), C_, u))
  /** Khúc chót tua vắt ngang cán đang cầm, tâm (X, Y), nghiêng g độ. */
  const cuon = (X, Y, g, m, k = 1) => { const r = 11 * m.s * k, d = `M${f(-r)} ${f(r * 0.5)}Q0 ${f(-r * 0.6)} ${f(r)} ${f(-r * 0.05)}`; return `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)})">${net(d, GIAY, 6.4 * m.s * k + 9)}${net(d, 'var(--muc)', 6.4 * m.s * k)}</g>` }
  const toiCho = (p, m, X, Y) => { p.dx = (X - m.x) / m.s; p.dy = (Y - m.y) / m.s }
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const khoiW = (x, y, w, h, r, m, a) => hop(x, y, x + w, y + h, r, m, a)
  const hopTron = (x0, y0, x1, y1, r) => goc([[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]])
  const VT = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  const V = 'stroke="#fffdf6" stroke-width="2.4" stroke-linejoin="round"'
  const muiTen = (d, mau = M.son, w = 26) => `<path d="${d}" fill="none" stroke="#fffdf6" stroke-width="${w + 14}" stroke-linecap="round" stroke-linejoin="round"/><path d="${d}" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`
  /** Mũi tên cong mọc dần từ A qua B tới C, u từ 0 tới 1. */
  const muiCong = (A, B, C_, u, w = 28) => {
    if (u <= 0.02) return ''
    const b = tron2(A, B, u), c = tron2(b, tron2(B, C_, u), u), a = Math.atan2(c[1] - b[1], c[0] - b[0]), h = (g) => `${f(c[0] - 52 * C(a + g))} ${f(c[1] - 52 * S(a + g))}`
    return muiTen(`M${f(A[0])} ${f(A[1])}Q${f(b[0])} ${f(b[1])} ${f(c[0])} ${f(c[1])}M${h(0.7)}L${f(c[0])} ${f(c[1])}L${h(-0.7)}`, '#e2231a', w)
  }
  const bongNghi = (x, y, w, h, k, ruot, [dx, dy]) => (k <= 0.01 ? '' : cham(f(x + dx * 0.95), f(y + dy * 0.95), f(14 * k), '#fffdf6', `stroke="${M.muc}" stroke-width="6"`) + cham(f(x + dx * 0.72), f(y + dy * 0.72), f(23 * k), '#fffdf6', `stroke="${M.muc}" stroke-width="7"`) + G(x, y, 0, k, mien(hopTron(-w / 2, -h / 2, w / 2, h / 2, Math.min(w, h) * 0.42), '#fffdf6', `stroke="${M.muc}" stroke-width="9"`) + ruot))
  const vat51d = (ten, w, h, D, mau) => vat(ten, w, h, D, { x: 0, y: -h / 2, to: 0 }, () => [], { mau: { mau } })
  const AO = 'M-25-31Q0-25 25-31L29-10Q0-3-29-10Z'
  /* ---------- Dấu "?" dùng chung: móc ở trên, chấm ở dưới, cùng một trục ---------- */
  const D_MOC = 'M-56 -58C-60 -104 -28 -122 4 -122C42 -122 62 -98 60 -68C58 -30 4 -34 2 18'
  const hoiMoc = (x, y, k, mau, g = 0) => G(x, y, g, k, net(D_MOC, '#fffdf6', 72) + net(D_MOC, mau, 46))
  const hoiCham = (x, y, k, mau) => G(x, y, 0, k, cham(2, 84, 30, mau, 'stroke="#fffdf6" stroke-width="13"'))
  /** Cả dấu; hep < 1 là đang xoay quanh trục đứng. */
  const hoi = (x, y, k, mau, g = 0, hep = 1) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k * hep)} ${r2(k)})">${net(D_MOC, '#fffdf6', 72)}${cham(2, 84, 36, '#fffdf6')}${net(D_MOC, mau, 46)}${cham(2, 84, 30, mau)}</g>`)
  const DO_HOI = '#e2231a', DO_NHAT = '#c93a2e'
  const aoMau = (m, p, mau) => theo(m, p, mien(AO, mau, V) + net('M-27-19Q0-13 27-19', '#fffdf6', 3))
  const san = (y, mau, vien) => khoiW(-20, y, 1044, 1060 - y, 0, mau) + net(`M-20 ${y}H1044`, vien, 11)

  const DO = '#e2231a', XANH = '#2fa85a'
  const DK = (w = 8) => `stroke="${M.muc}" stroke-width="${w}" stroke-linejoin="round"`
  const ov = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(Math.max(0, rx))}" ry="${f(Math.max(0, ry))}" fill="${m}" ${them}/>`
  const tim = (x, y, k, mau = '#e2486a') => (k <= 0.02 ? '' : `<path transform="translate(${f(x)} ${f(y)}) scale(${r2(k)})" d="M0 34C-52 0-44-40-22-40C-8-40 0-28 0-20C0-28 8-40 22-40C44-40 52 0 0 34Z" fill="${mau}" stroke="#fffdf6" stroke-width="7"/>`)
  const nhayDS = (ta, a, b) => nhayDo(a, b)(ta) > 0.5 || (ta > b - 0.3)
  const net2 = (d, mau, w, vien = 12) => net(d, '#fffdf6', w + vien) + net(d, mau, w)

  /* ================= 和: mực và mèo bước lại, tua chạm chân mèo, dấu "+" sáng ở giữa ================= */
  /* 0.4–2.0 hai bên bước lại · 2.0–2.6 chạm · 2.7 "+" bật · 3.0–8 "+" nháy đỏ. */
  NHAN_VAT.meo51d = { ...NHAN_VAT.conmeo, mon: (k) => NHAN_VAT.conmeo.mon(k).filter((l) => l.lop !== 'truoc') }
  CANH.和 = {
    lon: 1, dat: 934, D: 8,
    vai: { muc: { ai: 'muctinh', x: 290, y: 934, lon: 3.6, them: ['mieng 0 cuoi 2.4 cuoito'] }, meo: { ai: 'meo51d', x: 780, y: 934, lon: 2.9 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.meo; anTay(p)
      const u = tron1((ta - 0.4) / 1.6), di = ta > 0.4 && ta < 2.0
      toiCho(p, vai.muc.m, tron(160, 300, u), 934); toiCho(q, vai.meo.m, tron(784, 750, u), 934)
      if (di) { chanChay(p, ta * 1.9, 0.8); p.dy -= 6 * Math.abs(S(ta * 8)); q.dy -= 8 * Math.abs(S(ta * 8 + 1.4)); q.rot += 4 * S(ta * 8) }
      p.rot += 6 * tron1((ta - 1.8) / 0.4); q.rot += -5 * tron1((ta - 1.8) / 0.4)
      p.gx = 0.9; q.gx = -0.9
      if (ta > 2.5) { p.mat = 'vui'; const n = Math.abs(S((ta - 2.5) * 3.6)); p.dy -= 7 * n; q.dy -= 7 * n }
      if (ta > 2.5 && ta < 3.2) q.nham = 1
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mc = x.vai.meo.m, sau = lop(x, x.sau), T = [tay2(x), tay2(x)], chan_ = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.meo
        let s = nen('#ffe6c9') + san(926, '#d9a877', '#9a6e45') + mien('M-20 560Q200 470 420 560T1044 540V926H-20Z', '#ffd9b0')
        sau(mo(h, s))
        const cham_ = tron1((ta - 1.7) / 0.5), [bx, by] = Mm.raSan(p, [0, 0]), [cx, cy] = Mc.raSan(q, [0, 0])
        const giua = [(bx + cx) / 2, 772 - 8 * (ta > 2.5 ? Math.abs(S((ta - 2.5) * 3.6)) : 0)]
        if (cham_ > 0.01) chuyen(T[1], Mm, p, 1, cham_, [bx + 150, by - 62], [giua[0] + 4, giua[1]]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        // Chân trước của mèo đưa ra, đầu bàn chân tròn.
        const g0 = [cx - 46, cy - 70], g1 = tron2([cx - 66, cy - 40], [giua[0] + 18, giua[1]], cham_), dk = [(g0[0] + g1[0]) / 2, Math.max(g0[1], g1[1]) + 36]
        const d = `M${f(g0[0])} ${f(g0[1])}Q${f(dk[0])} ${f(dk[1])} ${f(g1[0])} ${f(g1[1])}`
        chan_(mo(h, net2(d, '#6d6764', 36, 10) + cham(f(g1[0]), f(g1[1]), 27, '#fffdf6', DK(6))))
        let o = ''
        if (ta > 2.2 && ta < 3.0) { const k = (ta - 2.2) / 0.8; o += mo(1 - k, net([0, 1, 2, 3, 4, 5].map((i) => { const a = (i / 6) * 2 * PI + 0.5; return `M${f(giua[0] + C(a) * (44 + 30 * k))} ${f(giua[1] + S(a) * (44 + 30 * k))}l${f(C(a) * 26)} ${f(S(a) * 26)}` }).join(''), '#f2a81a', 12)) }
        const k = nay((ta - 2.6) / 0.4), do_ = ta > 3.0 && nhayDS(ta, 3.0, 8)
        o += G(524, 300, 0, k * (1 + (do_ ? 0.06 : 0)), cham(0, 0, 150, do_ ? '#ffd7d0' : '#fff2a8') + cham(0, 0, 116, do_ ? DO : '#f2a81a', 'stroke="#fffdf6" stroke-width="12"') + net('M-66 0H66M0-66V66', '#fffdf6', 40))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 与: lọ muối và lọ tiêu trượt lại thành một đôi ================= */
  /* 0.8–2.2 trượt lại · 2.3 nghiêng tựa vào nhau, khoác tay · 2.7 tim · 3.0–8 vòng đôi nháy đỏ. */
  const D_LO = 'M-45-22Q-45 0-23 0L23 0Q45 0 45-22L45-102Q45-120 30-128L-30-128Q-45-120-45-102Z'
  NHAN_VAT.muoi51d = vat51d('Lọ muối', 90, 150, D_LO, '#f4f8fb')
  NHAN_VAT.tieu51d = vat51d('Lọ tiêu', 90, 150, D_LO, '#c98a55')
  const uLo = (ta) => tron1((ta - 0.8) / 1.4)
  CANH.与 = {
    lon: 1, dat: 884, D: 8,
    vai: { muoi: { ai: 'muoi51d', x: 182, y: 884, lon: 3 }, tieu: { ai: 'tieu51d', x: 842, y: 884, lon: 3 } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muoi, q = the.tieu, u = uLo(ta), di = ta > 0.8 && ta < 2.2, ap = tron1((ta - 2.2) / 0.4)
      p.dat = q.dat = 0
      toiCho(p, vai.muoi.m, tron(182, 374, u), 884); toiCho(q, vai.tieu.m, tron(842, 650, u), 884)
      p.rot += (di ? -5 : 0) + 6 * ap; q.rot += (di ? 5 : 0) - 6 * ap
      if (ta > 3.0) { const n = Math.abs(S((ta - 3.0) * 3.4)); p.dy -= 6 * n; q.dy -= 6 * n }
    },
    dung(x) {
      const Ma = x.vai.muoi.m, Mb = x.vai.tieu.m, sau = lop(x, x.sau), ct = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muoi, q = the.tieu, ap = tron1((ta - 2.2) / 0.4), do_ = ta > 3.0 && nhayDS(ta, 3.0, 8)
        let s = nen('#b8ddd2') + khoiW(-20, 120, 1044, 18, 0, '#a2cdc1') + khoiW(-20, 190, 1044, 18, 0, '#a2cdc1') + khoiW(-20, 878, 1044, 190, 0, '#a86a40') + net('M-20 878H1044', '#7a4a2a', 14) + net('M-20 946H1044', '#c4895a', 14)
        const k = nay((ta - 2.5) / 0.4)
        if (ta > 2.5) s += ov(512, 644, 392 * k, 300 * k, do_ ? '#ffd2c8' : '#fff2b8', `stroke="${do_ ? DO : '#f2a81a'}" stroke-width="16"`)
        s += ov(p.dx * Ma.s + 182, 884, 150, 16, '#000', 'opacity="0.18"') + ov(q.dx * Mb.s + 842, 884, 150, 16, '#000', 'opacity="0.18"')
        sau(mo(h, s))
        const mat_ = (gx, t) => mat2(0, -82, 16, 11, { gx, kieu: ta > 2.5 ? 'vui' : (ta + t) % 2.7 < 0.13 ? 'nham' : 'tron' }) + net('M-11-62Q0-52 11-62', M.muc, 4)
        const nap = (mau) => mien(hopTron(-35, -154, 35, -125, 12), mau, DK(3)) + cham(-14, -144, 3.6, M.muc) + cham(0, -148, 3.6, M.muc) + cham(14, -144, 3.6, M.muc)
        let a = nap('#8fbbe0') + mien(hopTron(-32, -46, 32, -10, 9), '#3d8fd0', DK(2.5)) + [[-18, -30, 10], [2, -24, 45], [18, -34, 25]].map(([X, Y, g]) => `<rect x="${X - 5}" y="${Y - 5}" width="10" height="10" rx="1.5" transform="rotate(${g} ${X} ${Y})" fill="#fffdf6"/>`).join('') + mat_(ta < 2.2 ? 0.9 : 0.5, 0) + net('M-34-108Q-34-118-22-120', '#c6dcea', 6)
        let b = nap('#c0453a') + mien(hopTron(-32, -46, 32, -10, 9), '#fbe9c8', DK(2.5)) + [[-18, -28], [-4, -18], [6, -34], [18, -22], [-6, -36]].map(([X, Y]) => cham(X, Y, 5, '#2c2420')).join('') + mat_(ta < 2.2 ? -0.9 : -0.5, 0.6) + net('M-34-108Q-34-118-22-120', '#e8b88a', 6)
        ct(mo(h, theo(Ma, p, a) + theo(Mb, q, b)))
        let o = ''
        // Khoác tay: hai cánh tay que ngắn vòng qua nhau.
        if (ap > 0.02) {
          const A = Ma.raSan(p, [43, -58]), B = Mb.raSan(q, [-43, -34])
          o += mo(ap, net2(`M${f(A[0] - 8)} ${f(A[1])}Q${f(A[0] + 70)} ${f(A[1] - 6)} ${f(A[0] + 74)} ${f(A[1] + 52)}`, M.muc, 20) + net2(`M${f(B[0] + 8)} ${f(B[1])}Q${f(B[0] - 70)} ${f(B[1] + 8)} ${f(B[0] - 72)} ${f(B[1] - 46)}`, M.muc, 20))
        }
        if (ta > 0.9 && ta < 2.2) for (const [X, b_] of [[p.dx * Ma.s + 182, -1], [q.dx * Mb.s + 842, 1]]) o += net(`M${f(X + b_ * 150)} 856h${b_ * 46}M${f(X + b_ * 160)} 800h${b_ * 34}`, '#fffdf6', 11)
        o += tim(512, 236 - 14 * Math.abs(S(ta * 4)), 1.5 * nay((ta - 2.7) / 0.35), do_ ? DO : '#e2486a')
        o_(mo(h, o))
      }
    },
  }

  /* ================= 并: cùng một lúc xào rau, là áo, đưa nôi ================= */
  /* 0.4 bắt tay vào cả ba việc · 2.6–8 ba vòng sáng nháy cùng nhịp. */
  CANH.并 = {
    lon: 1, dat: 716, D: 8,
    vai: { muc: { ai: 'muctinh', x: 512, y: 716, lon: 3.6, them: ['mieng 0 cuoi 2.6 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p); p.dat = 0
      p.q += 0.03 * S(ta * 7); p.rot += 3 * S(ta * 3.5)
      p.gx = [-0.9, 0.9, 0.5][Math.floor(ta / 0.7) % 3]; p.gy = Math.floor(ta / 0.7) % 3 === 2 ? 0.9 : 0.2
      if (ta > 5.4) { p.mat = 'vui' }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), do_ct = lop(x), T = [tay2(x), tay2(x)], C3 = tay2(x), cam_ = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, sang = ta > 2.6, do_ = sang && nhayDS(ta, 2.6, 8), bat = tron1((ta - 0.2) / 0.3)
        let s = nen('#ffeccb') + san(968, '#c9996a', '#8f6a43')
        // Ghế cao mực ngồi.
        s += khoiW(428, 712, 168, 30, 12, '#8a5a30', DK(6)) + net('M452 742L434 966M572 742L590 966M444 860H580', '#8a5a30', 20)
        if (sang) { const m = do_ ? DO : '#f2a81a', n = do_ ? '#ffd7d0' : '#fff4b0', k = nay((ta - 2.6) / 0.35), them = `stroke="${m}" stroke-width="14"`; s += ov(172, 584, 160 * k, 160 * k, n, them) + ov(850, 578, 152 * k, 152 * k, n, them) + ov(570, 876, 196 * k, 116 * k, n, them) }
        sau(mo(h, s))
        // Bếp và chảo rau.
        const lac = 7 * S(ta * 9) * bat
        let c = khoiW(34, 678, 286, 290, 24, '#7f97a8', DK(9)) + khoiW(62, 726, 120, 20, 10, '#2c3658') + cham(230, 736, 16, '#fffdf6', DK(5)) + cham(280, 736, 16, '#fffdf6', DK(5)) + khoiW(62, 776, 230, 150, 16, '#657d8e', DK(6))
        for (let i = 0; i < 4; i++) { const X = 92 + i * 48, c2 = 34 + 14 * S(ta * 13 + i * 2); c += mien(`M${X - 18} 678C${X - 22} 660 ${X} ${678 - c2} ${X} ${678 - c2 - 8}C${X + 6} ${678 - c2} ${X + 22} 660 ${X + 18} 678Z`, i % 2 ? '#f2a81a' : '#e8642a') }
        let chao = mien('M46 590H298C290 646 240 668 172 668C104 668 54 646 46 590Z', '#4b4643', 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"') + net('M294 604L352 596', '#4b4643', 24)
        ;[[90, 0, '#3fae5a'], [128, 0.55, '#e2453a'], [168, 0.2, '#f2a81a'], [208, 0.75, '#3fae5a'], [246, 0.4, '#e2453a']].forEach(([X, l, m], i) => { const u = (ta * 1.3 + l) % 1, Y = 590 - 110 * S(PI * u) * bat; chao += G(X + 14 * S(PI * u), Y, i * 70 + u * 300, 1, i % 2 ? cham(0, 0, 17, m, DK(4)) : mien('M-22 0Q0-22 22 0Q0 22-22 0Z', m, DK(4))) })
        c += `<g transform="rotate(${f(lac * 0.6)} 172 640)">${chao}</g>`
        // Cầu là và cái áo.
        const ix = 838 + 56 * S(ta * 5.4) * bat
        c += net('M752 690L930 962M930 690L752 962', '#6b7385', 16) + khoiW(696, 648, 300, 40, 20, '#9fd0dd', DK(8))
        c += mien('M724 646L748 618L790 626Q806 640 822 626L864 618L972 632L966 650H724Z', '#c2477a', DK(6))
        c += mien(`M${f(ix - 64)} 640Q${f(ix - 44)} 582 ${f(ix + 10)} 582H${f(ix + 52)}Q${f(ix + 66)} 586 ${f(ix + 66)} 640Z`, '#4aa8d8', DK(7)) + khoiW(ix - 64, 634, 130, 14, 6, '#c3c9d4', DK(4)) + net(`M${f(ix - 24)} 582Q${f(ix - 20)} 548 ${f(ix + 6)} 548H${f(ix + 40)}`, '#2c6f96', 18)
        if (bat > 0.5) for (let i = 0; i < 2; i++) { const u = (ta * 0.9 + i / 2) % 1; c += mo(S(PI * u), net(`M${f(ix - 74 - i * 14)} ${f(606 - u * 60)}q-12-14 0-28`, '#fffdf6', 11)) }
        // Nôi và em bé mực.
        const ru = 9 * S(ta * 3.5) * bat
        let n = mien('M556 872C548 838 566 812 596 812C626 812 644 838 636 872Z', '#1e1a16', 'stroke="#fffdf6" stroke-width="7"') + net('M574 846q9 9 18 0M604 846q9 9 18 0', '#fffdf6', 5) + net('M590 866q8 7 16 0', '#fffdf6', 4)
        n += mien('M520 868H800C796 924 760 946 660 946C560 946 524 924 520 868Z', '#e8a05a', DK(8)) + khoiW(508, 858, 304, 24, 12, '#c47a3c', DK(7)) + mien('M628 858Q700 826 790 858Z', '#8fc7e8', DK(6)) + net('M492 930Q660 1000 828 930', '#8a5a30', 20)
        c += `<g transform="translate(-90 0) rotate(${f(ru)} 660 966)">${n}</g>`
        do_ct(mo(h, c))
        const [bx, by] = Mm.raSan(p, [0, 0])
        chuyen(T[0], Mm, p, -1, bat, [398, 664], [346, 597 + lac * 0.6])
        chuyen(T[1], Mm, p, 1, bat, [(ix + bx + 80) / 2 - 20, 664], [ix + 2, 548])
        const a = (ru * PI) / 180, X0 = 794 - 660, Y0 = 868 - 966, mep = [570 + X0 * C(a) - Y0 * S(a), 966 + X0 * S(a) + Y0 * C(a)]
        C3(Mm, p, [16, -10], Mm.vaoRieng(p, [bx + 236, 742]), Mm.vaoRieng(p, mep), bat)
        cam_(mo(h, bat > 0.9 ? cuon(346, 597 + lac * 0.6, -8, Mm, 0.85) + cuon(ix + 6, 548, 4, Mm, 0.85) : ''))
        let o = ''
        if (bat > 0.5) for (const [X, Y, d_] of [[746, 912, 1], [746, 948, 1.3]]) o += mo(0.5 + 0.5 * S(ta * 7 + d_), net(`M${X + 22} ${Y - 14}q18 14 0 30`, '#8a5a30', 9))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 或: bánh hoặc kem, hai món thay nhau nháy, chỉ lấy một ================= */
  /* 0.8–3.8 bánh và kem thay nhau sáng · 4.0 chọn kem, bánh mờ đi · 4.6–8 một dấu "1". */
  const banhKem = () => mien('M-112 0V-86L96-132Q124-118 124-96V0Z', '#f6d58a', DK(8)) + mien('M-112-86L96-132Q124-118 124-96L-112-44Z', '#f6829e', DK(6)) + net('M-112-24L124-58', '#e2557a', 16) + mien('M-112-86L96-132Q70-160 20-150Z', '#fffdf6', DK(7)) + cham(20, -160, 30, '#e2231a', DK(6)) + net('M22-188q8-22 30-24', '#2f8f4a', 9)
  const lyKem = () => mien('M-92-112H92C86-44 48-22 14-18V-6H52Q66-6 66 4H-66Q-66-6-52-6H-14V-18C-48-22-86-44-92-112Z', '#bfe3f5', DK(8)) + net('M-70-96Q-64-56-38-40', '#fffdf6', 10) + cham(-44, -128, 48, '#8fd3b0', DK(7)) + cham(46, -128, 48, '#f6829e', DK(7)) + cham(0, -184, 52, '#f2b96a', DK(7)) + net('M30-224L58-262', '#c47a3c', 18)
  CANH.或 = {
    lon: 1, dat: 946, D: 8,
    vai: { muc: { ai: 'muctinh', x: 512, y: 946, lon: 3.6, them: ['mieng 0 cuoi 1.0 ha 3.9 cuoito'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p)
      const i = Math.floor((ta - 0.8) / 0.6) % 2
      if (ta > 0.8 && ta < 3.8) { p.gx = i ? 0.95 : -0.95; p.rot += i ? 7 : -7 } else if (ta >= 3.8) { p.gx = 0.9; p.gy = -0.2; p.rot += 5 * tron1((ta - 3.8) / 0.4) }
      if (ta > 4.6) { p.mat = 'vui'; p.dy -= 7 * Math.abs(S((ta - 4.6) * 4)) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), mon_ = lop(x), T = [tay2(x), tay2(x)], cam_ = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, i = Math.floor((ta - 0.8) / 0.6) % 2, chon = tron1((ta - 3.9) / 0.5), do_ = ta > 4.4 && nhayDS(ta, 4.4, 8)
        let s = nen('#dcd3f2') + san(940, '#b59a86', '#86705f')
        for (const X of [178, 846]) s += khoiW(X - 16, 724, 32, 220, 8, '#8a5a30') + ov(X, 942, 100, 16, '#8a5a30') + khoiW(X - 152, 712, 304, 34, 17, '#c47a3c', DK(8))
        const vong = (X, k, m, n) => ov(X, 600, 166 * k, 178 * k, n, `stroke="${m}" stroke-width="16"`)
        if (ta > 0.8 && ta < 3.9) s += vong(i ? 846 : 178, 0.9 + 0.1 * nay(((ta - 0.8) % 0.6) / 0.25), '#f2a81a', '#fff4b0')
        sau(mo(h, s))
        const [kx, ky] = tron2([846, 712], [786, 640], chon)
        let c = ''
        if (ta > 3.9) c += vong(kx, chon, do_ ? DO : '#f2a81a', do_ ? '#ffd7d0' : '#fff4b0')
        c += `<g opacity="${r2(1 - 0.72 * chon)}">${G(176, 712, 0, ta > 0.8 && ta < 3.9 && !i ? 1.1 : 1 - 0.12 * chon, banhKem())}</g>`
        c += G(kx, ky, 8 * chon, ta > 0.8 && ta < 3.9 && i ? 1.08 : 1, lyKem())
        mon_(mo(h, c))
        const [bx, by] = Mm.raSan(p, [0, 0])
        if (chon > 0.01) chuyen(T[1], Mm, p, 1, tron1((ta - 3.8) / 0.35), [bx + 170, by - 52], [kx - 4, ky - 12]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        cam_(mo(h, chon > 0.6 ? cuon(kx - 2, ky - 10, -6, Mm, 0.9) : ''))
        let o = ''
        const k = nay((ta - 0.6) / 0.35) * (1 - tron1((ta - 3.8) / 0.25))
        o += G(512, 250, 0, k, cham(0, 0, 104, '#fffdf6', DK(9)) + hoi(0, -6, 0.58, '#7a4ab0', 8 * S(ta * 5)))
        o += G(512, 250, 0, nay((ta - 4.5) / 0.35) * (1 + (do_ ? 0.08 : 0)), cham(0, 0, 100, do_ ? DO : XANH, 'stroke="#fffdf6" stroke-width="12"') + so(0, 0, '1', 140, '#fffdf6'))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 且: xe đã đẹp, lại còn bay được ================= */
  /* 0.6 bạn trầm trồ (nấc 1) · 2.2 mực bấm nút · 2.4 xe mọc cánh · 2.9–4.2 bay lên (nấc 2) · 4.4–8 nấc 2 nháy đỏ. */
  const bayXe = (ta) => tron1((ta - 2.95) / 1.3)
  const banh = (X) => cham(X, -46, 52, '#38343a', DK(8)) + cham(X, -46, 22, '#e3e8ee', DK(5))
  const xeDep = () => mien('M-112-126Q-96-222-20-224H44Q100-220 130-126Z', '#f2708a', DK(9)) + mien('M-86-132Q-74-198-18-200H-4V-132Z', '#d8f0fb', DK(6)) + mien('M18-200H38Q84-196 104-132H18Z', '#d8f0fb', DK(6)) + mien('M-200-52V-104Q-198-130-166-134L150-134Q200-130 204-94V-52Q204-40 190-40H-186Q-200-40-200-52Z', '#f2708a', DK(9)) + net('M-184-106H186', '#fffdf6', 12) + cham(188, -84, 17, '#ffe38a', DK(5)) + cham(-186, -84, 13, '#e2231a', DK(5)) + net('M-40-176l26-20', '#fffdf6', 9) + banh(-116) + banh(122)
  /** Một bên cánh, gốc ở (0, 0), xoè sang phải; vỗ quanh gốc. */
  const canh1 = () => mien('M0 0C24-92 118-150 214-148Q190-128 200-116Q168-108 176-88Q142-86 146-62Q108-62 108-36Q64-40 0 24Z', '#fffdf6', DK(8)) + net('M30-26Q84-84 160-118M36-4Q76-44 130-66', '#c9d6e4', 8)
  CANH.且 = {
    lon: 1, dat: 946, D: 8,
    vai: { muc: { ai: 'muctinh', x: 170, y: 946, lon: 3.4, them: ['mieng 0 cuoi 2.9 cuoito'] }, ban: { ai: 'muctinh', x: 890, y: 946, lon: 2.8, them: ['aomau nghe', 'mieng 0 cuoi 0.6 cuoito 3.0 ha'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc, q = the.ban; anTay(p); anTay(q)
      p.gx = 0.9; p.rot += 7 * xung(ta, 1.9, 2.6); p.q += 0.08 * xung(ta, 2.1, 2.4)
      if (ta > 3.0) { p.gy = -0.7; p.mat = ta > 4.6 ? 'vui' : null }
      q.gx = -0.9; q.gy = ta > 3.0 ? -tron1((ta - 3.0) / 0.8) : 0.2
      if (ta > 0.7 && ta < 1.9) { q.mat = 'vui'; q.dy -= 6 * Math.abs(S(ta * 6)) }
      q.q -= 0.12 * xung(ta, 3.0, 3.6); q.rot -= 7 * tron1((ta - 3.2) / 0.5)
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), nut = lop(x), xe = lop(x), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, b = bayXe(ta), mo_ = tron1((ta - 2.4) / 0.5), do_ = ta > 4.4 && nhayDS(ta, 4.4, 8)
        let s = nen('#cdeafd') + ov(590, 150, 90, 34, '#fffdf6') + ov(660, 134, 60, 40, '#fffdf6') + ov(900, 330, 90, 30, '#fffdf6') + san(940, '#8d93a0', '#5d6670') + net('M40 1000h120M300 1000h120M560 1000h120M820 1000h120', '#fffdf6', 14)
        // Dấu cộng: thêm một điều nữa, hiện đúng lúc xe mọc cánh bay lên.
        if (ta > 3.0) s += G(170, 236, 0, nay((ta - 3.0) / 0.4) * (1 + (do_ ? 0.06 : 0)), cham(0, 0, 96, do_ ? DO : '#f2a81a', 'stroke="#fffdf6" stroke-width="12"') + net('M-46 0H46M0 -46V46', '#fffdf6', 26))
        sau(mo(h, s))
        nut(mo(h, khoiW(304, 850, 30, 94, 6, '#6b7385', DK(5)) + khoiW(278, 838, 82, 26, 10, '#4b4643', DK(5)) + mien(`M292 838Q292 ${f(ta > 2.2 && ta < 2.7 ? 826 : 796)} 319 ${f(ta > 2.2 && ta < 2.7 ? 826 : 796)}Q346 ${f(ta > 2.2 && ta < 2.7 ? 826 : 796)} 346 838Z`, '#e2231a', DK(6))))
        const X = 546, Y = 946 - 400 * b + (b > 0.95 ? 12 * S(ta * 4) : 0), vo = mo_ * (b > 0.05 ? 16 * S(ta * 11) : 0)
        let c = ov(X, 944, 220 * (1 - 0.45 * b), 18 * (1 - 0.45 * b), '#000', 'opacity="0.2"')
        const canh_ = (k) => (mo_ < 0.02 ? '' : [-1, 1].map((d) => `<g transform="translate(${f(X + d * 128)} ${f(Y - 118)}) scale(${r2(d * k)} ${r2(k)}) rotate(${f(vo - 6 - 46 * (1 - b))})">${canh1()}</g>`).join(''))
        c += canh_(nay((ta - 2.4) / 0.5)) + G(X, Y, b > 0 && b < 1 ? -5 * S(PI * b) : 0, 1, xeDep())
        if (b > 0.05 && b < 0.98) c += mo(S(PI * b), net(`M${X - 120} ${f(Y + 30)}v70M${X} ${f(Y + 40)}v90M${X + 120} ${f(Y + 30)}v70`, '#fffdf6', 14))
        xe(mo(h, c))
        const bam = tron1((ta - 1.7) / 0.4) * (1 - tron1((ta - 2.8) / 0.4))
        if (bam > 0.01) chuyen(T[1], Mm, p, 1, bam, [300, 900], [318, ta > 2.2 && ta < 2.7 ? 824 : 786]); else thaTua(T[1], Mm, p, 1)
        thaTua(T[0], Mm, p, -1)
        let o = ''
        if (ta > 0.7 && ta < 2.2) o += chumSao([[370, 700, 34], [730, 690, 28], [566, 660, 24], [760, 840, 22]], ta, nay((ta - 0.7) / 0.35), '#f2a81a')
        if (ta > 4.3) o += chumSao([[360, 700, 30], [750, 726, 36], [546, 790, 24]], ta, nay((ta - 4.3) / 0.4), '#f2a81a')
        if (ta > 2.2 && ta < 2.7) o += net('M270 780l-26-20M366 780l26-20M318 762v-30', DO, 11)
        o_(mo(h, o))
      }
    },
  }

  /* ================= 而: mực bé xíu nhấc bổng cả con voi lên đầu ================= */
  /* 0.3–1.4 mực bé bước tới · 1.6 luồn hai tua · 2.2–3.4 nhấc voi lên đầu · 3.6–8 voi ngơ ngác. */
  const nhacVoi = (ta) => tron1((ta - 2.2) / 1.2)
  CANH.而 = {
    lon: 1, dat: 954, D: 8,
    vai: { voi: { ai: 'convoi', x: 560, y: 954, lon: 4.1 }, muc: { ai: 'muctinh', x: 500, y: 954, lon: 2.7, them: ['mieng 0 cuoi 2.2 ngang 3.5 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, q = the.voi; anTay(p); q.dat = 0
      const u = tron1((ta - 0.3) / 1.1), n = nhacVoi(ta)
      toiCho(p, vai.muc.m, tron(132, 500, u), 954)
      if (ta > 0.3 && ta < 1.4) { chanChay(p, ta * 2.2, 1); p.dy -= 6 * Math.abs(S(ta * 9)); p.gx = 0.9 }
      if (ta > 1.9 && ta < 3.4) { p.mat = 'chat'; p.q += 0.14 * xung(ta, 1.9, 2.5) }
      if (ta > 3.4) p.mat = 'vui'
      const rung_ = ta > 3.4 ? 1 : 0
      toiCho(q, vai.voi.m, tron(560, 530, n) + rung_ * 7 * S((ta - 3.4) * 2.4), tron(954, 636, n) + rung_ * 6 * S((ta - 3.4) * 4.8))
      q.rot += 3 * S(PI * n) * S(ta * 14) + rung_ * 2.5 * S((ta - 3.4) * 2.4)
      if (ta > 2.3) { q.gy = 1; q.gx = -0.5 + (ta > 4 ? 0.5 * S(ta * 1.7) : 0) } else { q.gx = -0.9; q.gy = 0.5 }
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mv = x.vai.voi.m, sau = lop(x, x.sau), T = [tay2(x), tay2(x)], o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, q = the.voi, n = nhacVoi(ta), do_ = ta > 3.6 && nhayDS(ta, 3.6, 8)
        let s = nen('#fde7b5') + cham(880, 150, 74, '#ffd05a') + mien('M-20 780Q260 690 520 790T1044 760V960H-20Z', '#e8cf8a') + san(946, '#b9d07a', '#7f9a4c')
        const [vx] = Mv.raSan(q, [0, 0])
        s += ov(vx + 20, 952, 300 * (1 - 0.3 * n), 22 * (1 - 0.3 * n), '#000', 'opacity="0.18"')
        sau(mo(h, s))
        const luon = tron1((ta - 1.5) / 0.6), [bx, by] = Mm.raSan(p, [0, 0]), day_ = Mv.raSan(q, [18, -12])[1]
        for (const b of [-1, 1]) { const T_ = T[(b + 1) / 2]; if (luon > 0.01) chuyen(T_, Mm, p, b, luon, [bx + b * 196, by - 80], [bx + b * 138, Math.min(by - 96, day_ + 46)]); else thaTua(T_, Mm, p, b) }
        let o = ''
        if (ta > 2.2 && ta < 3.6) o += net(`M${bx - 210} ${by - 30}l-44 14M${bx - 214} ${by - 74}h-46M${bx + 210} ${by - 30}l44 14M${bx + 214} ${by - 74}h46`, DO, 12)
        if (ta > 2.4 && ta < 5) for (let i = 0; i < 2; i++) { const u = (ta * 1.2 + i / 2) % 1, X = bx + (i ? 1 : -1) * (92 + 34 * u), Y = by - 200 + 80 * u * u; o += mo(S(PI * u), mien(`M${f(X)} ${f(Y - 20)}C${f(X + 18)} ${f(Y + 4)} ${f(X + 13)} ${f(Y + 17)} ${f(X)} ${f(Y + 17)}C${f(X - 13)} ${f(Y + 17)} ${f(X - 18)} ${f(Y + 4)} ${f(X)} ${f(Y - 20)}Z`, '#4aa8e0', DK(5))) }
        o += G(866, 318, 0, nay((ta - 3.6) / 0.35) * (1 + (do_ ? 0.1 : 0)), cham(0, 0, 80, '#fffdf6', DK(8)) + hoi(0, -5, 0.45, do_ ? DO : '#6b7f8f', 8 * S(ta * 4)))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 但: sắp cắn kem thì đau răng, kem chảy mất ================= */
  /* 0.4–1.9 đưa kem lại, há to · 2.0 khựng · 2.3 ôm má, răng đau nháy đỏ · 2.8–6 kem chảy thành vũng. */
  CANH.但 = {
    lon: 1, dat: 958, D: 8,
    vai: { muc: { ai: 'muctinh', x: 400, y: 958, lon: 4.3, them: ['mieng 0 cuoi 0.8 hato 2.0 ngang 2.4 meo 5.4 khoc'] } },
    dien: [],
    sua(the, ta) {
      const p = the.muc; anTay(p)
      p.rot += 6 * tron1((ta - 0.8) / 0.6) * (1 - tron1((ta - 2.0) / 0.15)) - 6 * tron1((ta - 2.3) / 0.3)
      p.q -= 0.1 * xung(ta, 1.9, 2.3)
      p.dx += 1.6 * S(ta * 34) * khoang(ta, 2.05, 2.8, 0.15)
      if (ta < 2.0) { p.gx = 0.9; p.mat = ta > 1.4 ? 'vui' : null } else if (ta > 2.35) p.mat = 'chat'; else p.gx = 0.3
      if (ta > 4.2 && ta < 5.4) { p.mat = null; p.gx = 0.9; p.gy = 0.9 }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), vung = lop(x), T = [tay2(x), tay2(x)], kem = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, gan = tron1((ta - 0.4) / 1.4), lui = tron1((ta - 2.2) / 0.6), chay = kep((ta - 2.8) / 3.2), do_ = ta > 2.3 && nhayDS(ta, 2.3, 8)
        sau(mo(h, nen('#d5efe4') + khoiW(-20, 150, 1044, 20, 0, '#bfe0d2') + san(952, '#c9a57a', '#96734c')))
        const [kx, ky] = tron2(tron2([830, 700], [640, 690], gan), [806, 740], lui)
        vung(mo(h, ov(806, 958, 150 * chay, 26 * chay, '#f6829e', DK(6))))
        const k = 1 - 0.68 * chay
        // Que kem: phần kem co lại, rũ xuống khi chảy.
        let c = khoiW(-13, -6, 26, 128, 10, '#d9a25c', DK(6)) + G(0, 0, 9 * chay, 1, mien(`M${f(-66 * k)} 6V${f(-180 * k)}Q${f(-66 * k)} ${f(-236 * k)} 0 ${f(-236 * k)}Q${f(66 * k)} ${f(-236 * k)} ${f(66 * k)} ${f(-180 * k)}V6Q${f(44 * k)} ${f(6 + 44 * chay)} ${f(22 * k)} 6Q0 ${f(6 + 26 * chay)} ${f(-22 * k)} 6Q${f(-44 * k)} ${f(6 + 56 * chay)} ${f(-66 * k)} 6Z`, '#f6829e', DK(8)) + net(`M${f(-34 * k)} ${f(-176 * k)}V${f(-70 * k)}`, '#fffdf6', 14 * k))
        if (chay > 0 && chay < 1) for (let i = 0; i < 3; i++) { const u = (ta * 1.4 + i / 3) % 1; c += mo(1 - u * 0.5, cham((i - 1) * 40 * k, 30 + u * u * (940 - ky - 40), 13, '#f6829e', DK(4))) }
        const g = -16 * gan * (1 - lui) + 26 * lui
        kem(mo(h, G(kx, ky, g, 1, c) + cuon(kx - S(g * PI / 180) * 70, ky + C(g * PI / 180) * 70, g - 4, Mm, 0.85)))
        const [bx, by] = Mm.raSan(p, [0, 0])
        chuyen(T[1], Mm, p, 1, 1, [(bx + 110 + kx) / 2 + 20, Math.max(by - 70, ky + 110)], [kx - S(g * PI / 180) * 70, ky + C(g * PI / 180) * 70])
        const om = tron1((ta - 2.2) / 0.35)
        if (om > 0.01) chuyen(T[0], Mm, p, -1, om, Mm.raSan(p, [-52, -12]), Mm.raSan(p, [-27, -40])); else thaTua(T[0], Mm, p, -1)
        let o = ''
        if (ta > 2.05) { const k2 = nay((ta - 2.05) / 0.3) * (do_ ? 1.12 : 1), [mx, my] = Mm.raSan(p, [-42, -46]); o += G(mx - 14, my - 10, 0, k2, net('M-6-44L-38-58L-30-74L-66-92M-20-6L-56-4L-52-22L-90-24', DO, 14)) }
        o += G(810, 260, 0, nay((ta - 2.4) / 0.35) * (1 + (do_ ? 0.05 : 0)), cham(0, 0, 138, do_ ? '#ffd2c8' : '#fffdf6', `stroke="${do_ ? DO : M.muc}" stroke-width="12"`) + mien('M-62-58C-44-82-18-66 0-64C18-66 44-82 62-58C76-36 62-4 54 14C46 34 48 76 28 78C10 80 14 26 0 26C-14 26-10 80-28 78C-48 76-46 34-54 14C-62-4-76-36-62-58Z', '#fffdf6', DK(9)) + net('M20-66L-4-28L18-18L-6 16', DO, 13) + net('M-112-44l26 12M-112 36l28-10M112-44l-26 12M112 36l-28-10', DO, 11))
        o_(mo(h, o))
      }
    },
  }

  /* ================= 却: cả phố giương ô chạy mưa, riêng mực nằm phơi thư thái ================= */
  /* 0–8 mưa rơi, bốn bạn che ô chạy · mực ngả người trên khăn, cười nhắm mắt · 3.0 vòng đỏ quanh mực. */
  const CHAY4 = [[906, 776, '#3d9bc4'], [662, 556, '#8a5ab5'], [262, 364, '#2fa85a'], [106, 172, '#e8873a']]
  CANH.却 = {
    lon: 1, dat: 946, D: 8,
    vai: {
      ...Object.fromEntries(CHAY4.map(([x], i) => ['c' + i, { ai: 'muctinh', x, y: i % 2 ? 476 : 452, lon: 1.55, them: ['mieng 0 ha'] }])),
      muc: { ai: 'muctinh', x: 596, y: 928, lon: 3.8, them: ['mieng 0 cuoi 2.0 cuoito'] },
    },
    dien: [],
    sua(the, ta, vai) {
      CHAY4.forEach(([a, b], i) => {
        const q = the['c' + i]; anTay(q)
        const X = tron(a, b, kep(ta / 8)), huong = b > a ? 1 : -1
        toiCho(q, vai['c' + i].m, X, i % 2 ? 476 : 452); chanChay(q, ta * 2.6 + i * 0.3, 1); q.dy -= 8 * Math.abs(S(ta * 10 + i)); q.rot += 9 * huong; q.gx = 0.9 * huong
      })
      const p = the.muc; anTay(p); p.dat = 0
      p.rot += -21 + 1.6 * S(ta * 1.5); p.q += 0.02 * S(ta * 1.5)
      p.nham = 0; p.mat = (ta > 2.6 && ta < 3.2) || (ta > 5.6 && ta < 6.0) ? null : 'vui'; p.gy = -0.6
    },
    dung(x) {
      const sau = lop(x, x.sau), khan_ = lop(x, x.sau), o2 = CHAY4.map(() => ({ o: lop(x), t: tay2(x) })), ly = lop(x), mua = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), do_ = ta > 3.0 && nhayDS(ta, 3.0, 8)
        let s = nen('#b9cbe0')
        ;[[20, 190, 210, '#e9d5b8'], [232, 120, 200, '#d7b9c6'], [440, 230, 190, '#c4d8c0'], [638, 150, 190, '#e3c7a4'], [836, 210, 170, '#c9c2e0']].forEach(([X, Y, w, m]) => { s += khoiW(X, Y - 60, w - 14, 516 - Y, 12, m); for (let i = 0; i < 2; i++) for (let j = 0; j < 2; j++) s += khoiW(X + 24 + i * (w / 2 - 14), Y - 30 + j * 72, 48, 44, 8, '#eef6fb') })
        s += khoiW(-20, 452, 1044, 46, 0, '#9aa3b4') + khoiW(-20, 492, 1044, 564, 0, '#7f8aa0') + ov(120, 970, 110, 18, '#9fb4d4') + ov(900, 600, 100, 16, '#9fb4d4') + ov(170, 560, 130, 16, '#9fb4d4')
        sau(mo(h, s))
        const k = nay((ta - 3.0) / 0.4), q_ = the.muc, Mm = x.vai.muc.m
        let kh = (ta > 3.0 ? ov(536, 734, 372 * k, 270 * k, do_ ? '#ffd2c8' : '#fff2b8', `stroke="${do_ ? DO : '#f2a81a'}" stroke-width="16"`) : '')
        // Ghế xếp nằm phơi: lưng ghế ngả theo thân mực, chỗ gác chân dài ra phía trước.
        kh += net2('M420 900L360 990M620 920L700 990M786 912L850 990', '#8a5a30', 22) + theo(Mm, q_, mien(hopTron(-54, -108, 54, 8, 26), '#f2b22e', DK(2.4)) + mien('M-30-107L-10-107L-10 7L-30 7ZM10-107L30-107L30 7L10 7Z', '#e2554a'))
        kh += mien('M560 868H858Q888 868 888 898Q888 928 858 928H560Z', '#f2b22e', DK(8)) + mien('M640 868H700V928H640ZM770 868H826V928H770Z', '#e2554a')
        khan_(mo(h, kh))
        CHAY4.forEach(([, , mau], i) => {
          const q = the['c' + i], m = x.vai['c' + i].m, [bx, by] = m.raSan(q, [0, 0]), huong = CHAY4[i][1] > CHAY4[i][0] ? 1 : -1
          const cx = bx + huong * 34, cy = by - 204
          o2[i].o(mo(h, net2(`M${f(cx)} ${f(cy - 10)}L${f(bx + huong * 52)} ${f(by - 62)}`, '#6b4020', 9, 7) + mien(`M${f(cx - 92)} ${f(cy + 12)}Q${f(cx - 84)} ${f(cy - 66)} ${f(cx)} ${f(cy - 68)}Q${f(cx + 84)} ${f(cy - 66)} ${f(cx + 92)} ${f(cy + 12)}q-23-22-46 0q-23-22-46 0q-23-22-46 0q-23-22-46 0Z`, mau, 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"')))
          chuyen(o2[i].t, m, q, huong, 1, [bx + huong * 66, by - 30], [bx + huong * 52, by - 62])
        })
        ly(mo(h, mien('M912 884H992L980 980H924Z', '#ffd05a', DK(8)) + net('M954 894L970 826L992 820', '#e2231a', 13) + cham(914, 884, 24, '#f2a81a', DK(6))))
        let r = '', ban_ = ''
        for (let i = 0; i < 70; i++) { const X = 20 + ((i * 397) % 984), Y = (((ta * 1.05 + i * 0.6180339) % 1) * 1120) - 80; r += `M${f(X)} ${f(Y)}l-6 34` }
        for (let i = 0; i < 9; i++) { const u = (ta * 1.6 + i * 0.371) % 1, X = 60 + ((i * 271) % 900), Y = i < 5 ? 480 : 996; if (u < 0.4) ban_ += `M${f(X - 14 - u * 30)} ${Y}l-8-12M${f(X + 14 + u * 30)} ${Y}l8-12` }
        mua(mo(h, net(r, '#eef5ff', 6) + net(ban_, '#fffdf6', 6)))
      }
    },
  }

  /* ================= 虽: bão nháy đỏ, mực vẫn mặc áo mưa, đeo cặp tới trường ================= */
  /* 0–8 gió xiên, mây chớp đỏ · 0.6–5.6 mực bước tới cổng trường · 5.8 tới nơi, cười. */
  const xHoc = (ta) => tron(178, 548, kep((ta - 0.6) / 5.2))
  CANH.虽 = {
    lon: 1, dat: 940, D: 8,
    vai: { muc: { ai: 'muctinh', x: 178, y: 940, lon: 3.6, them: ['mieng 0 ngang 5.8 cuoito'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc; anTay(p)
      const di = ta > 0.6 && ta < 5.8
      toiCho(p, vai.muc.m, xHoc(ta), 940)
      p.gx = 0.45
      if (di) { chanChay(p, ta * 1.5, 1); p.dy -= 5 * Math.abs(S(ta * 6)); p.rot += 11 + 3 * S(ta * 2.3) } else if (ta >= 5.8) { p.mat = 'vui'; p.dy -= 8 * Math.abs(S((ta - 5.8) * 4)) }
    },
    dung(x) {
      const Mm = x.vai.muc.m, sau = lop(x, x.sau), cap = lop(x, x.sau), ao_ = lop(x), T = [tay2(x), tay2(x)], mua = lop(x)
      return (ta, the, { hien }) => {
        const h = (MO = kep(hien)), p = the.muc, do_ = nhayDo(0.4, 8)(ta) > 0.5
        let s = nen(do_ ? '#e9c3c0' : '#c3d0de')
        const may = (X, Y, k) => G(X + 14 * S(ta * 2 + X), Y, 0, k, ov(-90, 14, 100, 62, do_ ? DO : '#66728c') + ov(10, -18, 120, 80, do_ ? DO : '#66728c') + ov(110, 16, 94, 60, do_ ? DO : '#66728c'))
        s += may(170, 110, 1) + may(520, 80, 0.9) + may(870, 120, 0.95)
        const set = (X) => mien(`M${X} 170l-40 96h34l-30 92l92-124h-38l34-64z`, '#ffe14a', DK(7))
        if ((ta * 1.3) % 2 < 0.45) s += set(320); if ((ta * 1.3 + 1) % 2 < 0.45) s += set(590)
        s += san(886, '#8fae72', '#5f7d48') + mien('M-20 912L760 884H880L520 1060H-20Z', '#b7a58c')
        // Trường học ở cuối đường.
        s += khoiW(694, 522, 300, 366, 12, '#f4d79a', DK(9)) + mien('M674 530L844 420L1010 530Z', '#c2453a', DK(9)) + cham(844, 494, 30, '#fffdf6', DK(6)) + net('M844 494V474M844 494H860', M.muc, 6) + khoiW(802, 738, 86, 150, 14, '#8a5a30', DK(7))
        for (const [X, Y] of [[720, 570], [912, 570], [720, 680], [912, 680]]) s += khoiW(X, Y, 56, 60, 8, '#bfe6f6', DK(6))
        const gio = 10 * S(ta * 9)
        s += net('M844 422V316', '#6b4020', 11) + mien(`M844 318Q884 ${f(304 + gio)} 912 ${f(320 - gio)}T974 ${f(318 + gio)}L972 ${f(372 + gio)}Q940 ${f(360 - gio)} 912 ${f(374 - gio)}T844 372Z`, '#2f78b5', DK(5))
        sau(mo(h, s))
        cap(mo(h, theo(Mm, p, mien(hopTron(-60, -62, -18, -12, 12), '#e2453a', DK(2.4)) + mien(hopTron(-58, -34, -34, -16, 5), '#c2362c', DK(1.6)))))
        // Áo mưa vàng: mũ trùm đỉnh đầu (trên mắt) và thân áo.
        let a = mien('M-32-30C-35-48-31-66-27-74C-39-76-43-88-37-97C-27-113-12-131 0-133C12-131 27-113 37-97C43-88 39-76 27-74C31-66 35-48 32-30L23-33C27-54 21-67 0-67C-21-67-27-54-23-33Z', '#ffd438', DK(2.6)) + mien('M-28-36Q0-25 28-36L39-3Q20 3 0-2Q-20 3-39-3Z', '#ffd438', DK(2.6)) + net('M0-29V-6', '#c99a14', 2.4) + cham(5, -22, 2.6, '#c99a14') + cham(5, -12, 2.6, '#c99a14') + net('M-23-32L-19-8', '#c2362c', 5)
        ao_(mo(h, theo(Mm, p, a)))
        thaTua(T[0], Mm, p, -1); thaTua(T[1], Mm, p, 1)
        let r = '', g_ = ''
        for (let i = 0; i < 76; i++) { const u = (ta * 1.5 + i * 0.6180339) % 1, X = ((i * 397) % 1300) + 60 - u * 320, Y = u * 1120 - 80; r += `M${f(X)} ${f(Y)}l-17 44` }
        for (let i = 0; i < 4; i++) { const u = (ta * 0.9 + i * 0.27) % 1, X = 1100 - u * 1200, Y = 300 + i * 150; g_ += `M${f(X)} ${Y}q60-24 120 0t110-6` }
        const la = (ta * 0.55) % 1
        mua(mo(h, net(r, '#f4f8ff', 6) + net(g_, '#fffdf6', 9) + G(1060 - la * 1100, 420 + 90 * S(la * 9), la * 900, 1, mien('M-28 0Q0-24 28 0Q0 24-28 0Z', '#e8873a', DK(4)))))
      }
    },
  }

  /* ================= 竟: ốc sên lại về nhất, thỏ về sau, khán đài há hốc ================= */
  /* 0.3–2.6 ốc sên bò tới đích · 2.6 đứt băng · 2.8 khán đài há hốc · 3.0–4.2 thỏ chạy tới, đứng sững · 4.2 số 1. */
  const KHAN = [[128, '#2f78b5'], [320, '#8a5ab5'], [512, '#2fa85a'], [704, '#e8873a'], [896, '#c2477a']]
  const xSen = (ta) => (ta < 2.6 ? tron(252, 500, kep((ta - 0.3) / 2.3)) : tron(500, 716, tron1((ta - 2.6) / 1.6)))
  CANH.竟 = {
    lon: 1, dat: 940, D: 8,
    vai: {
      ...Object.fromEntries(KHAN.map(([x], i) => ['k' + i, { ai: 'muctinh', x, y: 356, lon: 1.6, them: ['mieng 0 cuoi 2.75 ha'] }])),
      tho: { ai: 'contho', x: 130, y: 758, lon: 2.6 },
      oc: { ai: 'ocsen', x: 252, y: 940, lon: 3.3 },
    },
    dien: [],
    sua(the, ta, vai) {
      const oc = the.oc, t = the.tho; oc.dat = 0; t.dat = 0
      toiCho(oc, vai.oc.m, xSen(ta), 940)
      const nhip_ = S(ta * 7); oc.q += 0.05 * nhip_ * (ta < 4.2 ? 1 : 0.3); oc.gx = ta > 3.2 ? 0 : 0.9
      if (ta > 4.4) { oc.mat = 'vui'; oc.dy -= 6 * Math.abs(S((ta - 4.4) * 4)) }
      const u = kep((ta - 2.4) / 1.6), X = tron(118, 330, tron1(u)), chay = ta > 2.4 && ta < 4.0
      toiCho(t, vai.tho.m, X, 758 - (chay ? 70 * Math.abs(S(u * PI * 3)) : 0))
      t.rot += chay ? 10 : 0; t.gx = 0.9
      if (ta < 2.4) { t.nham = 1; t.rot += -6 + 2 * S(ta * 3) }
      if (ta > 4.0) { t.gy = 0.7; t.q -= 0.08 * xung(ta, 4.0, 4.5) }
      KHAN.forEach(([x], i) => {
        const q = the['k' + i]; anTay(q); q.dat = 0
        q.gx = kep((xSen(ta) - x) / 300, -1, 1); q.gy = 0.9
        if (ta > 2.75) { q.q -= 0.13 * xung(ta, 2.75, 3.2); q.dy -= 8 * xung(ta, 2.75, 3.2) }
      })
    },
    dung(x) {
      const Mo = x.vai.oc.m, Mt = x.vai.tho.m, sau = lop(x, x.sau), ghe_ = lop(x), dich = lop(x, x.sau), mieng = lop(x), o_ = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), oc = the.oc, t = the.tho, do_ = ta > 4.2 && nhayDS(ta, 4.2, 8)
        let s = nen('#bfe4fb') + khoiW(-20, 250, 1044, 260, 0, '#8d93a6') + khoiW(-20, 500, 1044, 560, 0, '#d98a5c') + net('M-20 760H1044M-20 512H1044', '#fffdf6', 12) + ov(512, 1060, 700, 60, '#c9764a')
        sau(mo(h, s))
        // Khán đài.
        ghe_(mo(h, khoiW(30, 330, 964, 78, 18, '#c47a3c', DK(9)) + net('M54 370H970', '#e8a05a', 12) + KHAN.map(([X, m]) => khoiW(X - 36, 330, 72, 26, 8, m, DK(5))).join('')))
        // Vạch đích: hai cột và dải băng.
        const dut = tron1((ta - 2.6) / 0.35), P = [648, 560], Q = [722, 958], giua = [697, 826]
        let d = net2(`M${P[0]} ${P[1] - 40}V${P[1] + 130}`, '#38343a', 18) + [0, 1, 2, 3, 4, 5].map((i) => khoiW(648 + (i % 2) * 0 + 6, 520 + i * 20, 20, 20, 0, i % 2 ? '#38343a' : '#fffdf6')).join('')
        if (dut < 0.02) d += net2(`M${P[0]} ${P[1] + 80}L${Q[0]} ${Q[1] - 90}`, '#e2231a', 20)
        else {
          const a = [tron(giua[0], 790, dut), tron(giua[1], 690, dut)], b = [tron(giua[0], 812, dut), tron(giua[1], 962, dut)]
          d += net2(`M${P[0]} ${P[1] + 80}Q${f(P[0] + 80 * dut)} ${f(P[1] + 80 + 20 * dut)} ${f(a[0])} ${f(a[1] + 10 * S(ta * 9))}`, '#e2231a', 20) + net2(`M${Q[0]} ${Q[1] - 90}Q${f(Q[0] + 30 * dut)} ${f(Q[1] - 20)} ${f(b[0] + 8 * S(ta * 8))} ${f(b[1])}`, '#e2231a', 20)
        }
        const [ox] = Mo.raSan(oc, [0, 0])
        d += net(`M${f(Math.max(40, ox - 560))} 940H${f(ox - 170)}`, '#f4d9c4', 14)
        d += ov(ox, 946, 200, 16, '#000', 'opacity="0.18"') + ov(Mt.raSan(t, [0, 0])[0], 762, 90, 12, '#000', 'opacity="0.18"')
        dich(mo(h, d))
        const k = tron1((ta - 4.0) / 0.3)
        mieng(mo(h, theo(Mt, t, k > 0.02 ? ov(0, -45 + 8 * k, 5 + 5 * k, 3 + 11 * k, '#6b222c', DK(2.2)) + ov(0, -45 + 14 * k, 5 * k, 4 * k, '#f07c8c') : '')))
        let o = ''
        if (ta < 2.3) for (let i = 0; i < 3; i++) { const u = (ta * 0.6 + i / 3) % 1, X = 196 + u * 60 + i * 6, Y = 540 - u * 90, r = 10 + 12 * u; o += mo(S(PI * u), net2(`M${f(X - r)} ${f(Y - r)}h${f(2 * r)}l${f(-2 * r)} ${f(2 * r)}h${f(2 * r)}`, '#38406e', 7, 8)) }
        if (ta > 2.6 && ta < 5.5) for (let i = 0; i < 26; i++) { const u = (ta - 2.6) * 0.55, a = i * 2.399, X = 700 + C(a) * (80 + (i % 5) * 56) * Math.min(1, u * 3), Y = 640 + S(a) * 120 * Math.min(1, u * 3) + 190 * u * u; if (Y < 1000) o += `<rect x="${f(X - 9)}" y="${f(Y - 6)}" width="18" height="12" rx="3" transform="rotate(${f(i * 50 + u * 500)} ${f(X)} ${f(Y)})" fill="${['#e2231a', '#f2b22e', '#2fa85a', '#3d9bc4'][i % 4]}"/>` }
        const [sx, sy] = Mo.raSan(oc, [-9, -100])
        o += G(sx - 10, sy - 66, 0, nay((ta - 4.2) / 0.35) * (1 + (do_ ? 0.1 : 0)), cham(0, 0, 66, do_ ? DO : '#f2a81a', 'stroke="#fffdf6" stroke-width="11"') + so(0, 0, '1', 92, '#fffdf6'))
        o_(mo(h, o))
      }
    },
  }
}
