/* CHỮ TRỪU TƯỢNG · 53. Khái niệm trừu tượng   (giao-viec-23.md)
   Mẻ 9: 恢 届 频 委 悉. */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung } = DO_CANH.tien, { toe, so } = DO_CANH.dt
  const M = MAU_SAC
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s, ky = k) => (Math.abs(k) <= 0.01 || Math.abs(ky) <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)} ${r2(ky)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  /** Lớp chen giữa: sau mực chính, trước các vai khai báo trước mực. */
  const truocVaiPhu = (x) => { const g = el(x.truoc, 'g'); x.vai.muc.m.g.before(g); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
  const anMat = (m) => m.mat.forEach((e) => { e.style.display = 'none' })
  const nen = (mau) => hop(-20, -20, 1044, 1044, 0, mau)
  const san = (y, mau, vien) => hop(-20, y, 1044, 1060, 0, mau) + net(`M-20 ${y}H1044`, vien, 11)
  const VT = 'stroke="#fffdf6" stroke-width="7" stroke-linejoin="round"'
  const bong = (X, Y, r, a = 0.18) => (r < 2 ? '' : `<ellipse cx="${f(X)}" cy="${f(Y)}" rx="${f(r)}" ry="${f(r * 0.13)}" fill="#000" opacity="${r2(a)}"/>`)
  const chop = (t, l = 0) => ((t + l) % 2.7 < 0.13 ? 'nham' : 'tron')
  /** Đôi mắt của đồ vật: tâm (x, y), cách nhau 2·dx, bán kính r. */
  const mat2 = (x, y, dx, r, { gx = 0, gy = 0, kieu = 'tron', mau = M.muc } = {}) => [-1, 1].map((s) => {
    const X = x + s * dx, w = r * 0.8
    if (kieu === 'vui') return vach(`M${f(X - w)} ${f(y + r * 0.3)}Q${f(X)} ${f(y - r * 0.95)} ${f(X + w)} ${f(y + r * 0.3)}`, mau, r * 0.42)
    if (kieu === 'nham') return vach(`M${f(X - w)} ${f(y)}Q${f(X)} ${f(y + r * 0.6)} ${f(X + w)} ${f(y)}`, mau, r * 0.4)
    return cham(f(X), f(y), f(r), M.trang, `stroke="${M.muc}" stroke-width="${f(r * 0.22)}"`) + cham(f(X + gx * r * 0.34), f(y + gy * r * 0.34), f(r * 0.55), M.muc) + cham(f(X + gx * r * 0.34 - r * 0.2), f(y + gy * r * 0.34 - r * 0.22), f(r * 0.18), M.trang)
  }).join('')
  const theo = (m, p, s) => `<g transform="matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})">${s}</g>`
  const tanCuoi = (ta, D) => kep((D - 0.1 - ta) / 0.4)
  /** Phần mang nghĩa: nháy đỏ ba nhịp rồi giữ đỏ tới hết. */
  const nhay = (ta, a) => (ta < a ? 0 : ta < a + 1.2 ? ((ta - a) % 0.4 < 0.24 ? 1 : 0.15) : 1)
  /** Tua vươn về điểm (X, Y) trên sân, dài tối đa 58 đơn vị mực. */
  const voi = (p, m, t, X, Y, u = 1, k = 0.4) => {
    if (u <= 0.01) return
    const [cx, cy] = m.vaoRieng(p, [X, Y]), s = t === 'P' ? 1 : -1, dx = cx - 21 * s, dy = cy + 25, d = Math.hypot(dx, dy) || 1, z = Math.min(1, 58 / d)
    p.tay[t] = phaTay(p.tay[t], { c: [21 * s + dx * z, -25 + dy * z], k, dai: 62, nghi: false }, u)
  }
  const haiTua = (p, u, y = -62, x = 52) => { if (u <= 0.01) return; for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * x, y], k: 0.7, nghi: false }, u) }
  const MUC = (x, mieng, lon = 3.65, y = 978) => ({ ai: 'muctinh', x, y, lon, them: [mieng] })
  const canh = (D, them) => ({ lon: 1, dat: 978, D, ...them })
  /** Vai phụ: hiện ra từ giây a, mờ đi cuối cảnh. */
  const hienVai = (q, ta, D, a = 0.25) => { q.hien = 1; q.dat = 0; q.mo = len(ta, a, 0.35) * tanCuoi(ta, D) }
  const tich = (x, y, s, mau) => net(`M${f(x - s)} ${f(y)}L${f(x - s * 0.3)} ${f(y + s * 0.7)}L${f(x + s)} ${f(y - s * 0.7)}`, '#fffdf6', s * 0.62) + net(`M${f(x - s)} ${f(y)}L${f(x - s * 0.3)} ${f(y + s * 0.7)}L${f(x + s)} ${f(y - s * 0.7)}`, mau, s * 0.36)
  const gach = (x, y, s, mau) => { const d = `M${f(x - s)} ${f(y - s)}L${f(x + s)} ${f(y + s)}M${f(x + s)} ${f(y - s)}L${f(x - s)} ${f(y + s)}`; return net(d, '#fffdf6', s * 0.66) + net(d, mau, s * 0.4) }
  const muiTen = (d, mau = '#e2231a', w = 26) => net(d, '#fffdf6', w + 14) + net(d, mau, w)
  const bongThoai = (x, y, w, h, k, ruot, [dx, dy]) => G(x, y, 0, k, `<path d="M${f(dx * 0.25 - 46)} ${f(dy * 0.4)}L${dx} ${dy}L${f(dx * 0.25 + 46)} ${f(dy * 0.4)}Z" fill="#fffdf6" stroke="${M.muc}" stroke-width="10" stroke-linejoin="round"/>` + mien(goc([[-w / 2, -h / 2, 60], [w / 2, -h / 2, 60], [w / 2, h / 2, 60], [-w / 2, h / 2, 60]]), '#fffdf6', `stroke="${M.muc}" stroke-width="10"`) + `<path d="M${f(dx * 0.25 - 40)} ${f(dy * 0.4)}L${f(dx * 0.6)} ${f(dy * 0.75)}L${f(dx * 0.25 + 40)} ${f(dy * 0.4)}Z" fill="#fffdf6"/>` + ruot)
  /* Tua vẽ tự do (chép từ tt-51b.js), dùng khi chót tua phải nằm trên đồ vật. */
  const tay2 = (x, cha = x.truoc) => {
    const g = el(cha, 'g'), v = el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.4, 'stroke-linejoin': 'round' }), d = el(g, 'path', { fill: 'var(--muc)' }), w = rongTay(4.9, 3.9, 1.6)
    return (m, p, A, B, c, a = 1) => {
      g.style.display = a > 0.02 ? '' : 'none'; if (a <= 0.02) return
      g.style.opacity = r2(a)
      d.setAttribute('d', khucTua(A, B, c, w)); v.setAttribute('d', khucTua(A, B, c, w, 0.2, 1)); g.setAttribute('transform', `matrix(${m.maTran(p).map((n) => n.toFixed(3)).join(' ')})`)
    }
  }
  const anTay = (p) => { for (const t of ['T', 'P']) p.tay[t] = { c: [t === 'P' ? 16 : -16, -38], k: 0.1, dai: 1, nghi: false } }

  const chanChay = (p, w, k) => { if (k < 0.01) return; p.chan = (i, c) => { const u = (((w + i * 0.4) % 1) + 1) % 1, tren = u >= 0.5, v = tren ? (u - 0.5) * 2 : u * 2, x = tren ? tron(-1, 1, muot(v)) : tron(1, -1, v); return [c[0] * tron(1, 0.72, k) + (x * 17 - 4) * k, c[1] - (tren ? S(v * PI) * 17 : 0) * k] } }
  const may = (X, Y, k) => G(X, Y, 0, k, mien('M-90 24Q-120 22-108-4Q-98-24-70-18Q-58-58-14-48Q22-74 50-40Q90-48 96-12Q128-4 112 18Q104 28 84 24Z', '#fffdf6'))
  const lapLanh = (ds, t, u = 1) => ds.map(([x, y, r], i) => { const k = r * u * Math.max(0, S(t * 5 + i * 2.1)); return k < 3 ? '' : mien(`M${f(x)} ${f(y - k)}Q${x} ${y} ${f(x + k)} ${y}Q${x} ${y} ${x} ${f(y + k)}Q${x} ${y} ${f(x - k)} ${y}Q${x} ${y} ${x} ${f(y - k)}Z`, '#f2a81a') }).join('')
  /* ---------- Đồ vẽ dùng chung của mẻ ---------- */
  const sao5 = (x, y, r, mau = '#ffc933', g = 0) => (r < 2 ? '' : G(x, y, g, 1, mien(goc(Array.from({ length: 10 }, (_, i) => { const a = -PI / 2 + (i * PI) / 5, b = i % 2 ? r * 0.46 : r; return [C(a) * b, S(a) * b, 3] })), mau, 'stroke="#fffdf6" stroke-width="6" stroke-linejoin="round"')))
  const nonTN = () => mien('M-36-5V12Q0 26 36 12V-5Z', '#31414f', 'stroke="#fffdf6" stroke-width="2.5"') + mien('M-58-10L0-30L58-10L0 10Z', '#31414f', 'stroke="#fffdf6" stroke-width="2.5" stroke-linejoin="round"') + net('M0-10L42-2V20', '#ffc933', 3.5) + cham(42, 24, 6, '#ffc933')

  /* ================= 恢: đuôi thằn lằn mọc dài lại như cũ ================= */
  const DUOI = [[596, 522], [330, 700], [224, 370]], XANH = '#5fb04a'
  const thanDuoi = (u, mau, vien) => {
    const [A, B, C_] = DUOI, B2 = [tron(A[0], B[0], u), tron(A[1], B[1], u)], Q = [0, 1].map((i) => (1 - u) * (1 - u) * A[i] + 2 * u * (1 - u) * B[i] + u * u * C_[i])
    return mien(khucTua(A, B2, Q, rongTay(34, tron(30, 8, u), 2)), mau, vien)
  }
  const chanTL = (x, y, s) => net(`M${x} ${y}q${s * 30} 26 ${s * 26} 56`, '#fffdf6', 50) + net(`M${x} ${y}q${s * 30} 26 ${s * 26} 56`, '#4f9d45', 34) + net(`M${x + s * 26} ${y + 56}h${34}`, '#4f9d45', 18)
  /* 0.5 thằn lằn còn đuôi · 1.2 đuôi rụng, mờ dần (không máu), vệt mờ đánh dấu độ dài cũ · 2.4–5.4 đuôi mới mọc dài ra từ từ · 5.6 đúng như cũ, vẫy mừng, ✓. */
  CANH.恢 = canh(8.6, {
    vai: { muc: MUC(176, 'mieng 0 cuoi 1.2 ha 2.0 o 3.0 cuoi 4.6 o 5.6 cuoito 8.6', 3.4) },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc
      p.gx = 0.9; p.gy = ta < 1.2 ? -0.2 : ta < 2.4 ? 0.3 : -0.3
      p.dy -= 26 * xung(ta, 1.25, 1.65)
      if (ta > 2.6 && ta < 5.4) p.q += 0.05 * S(ta * 5)
      if (ta > 5.6) { p.mat = 'vui'; haiTua(p, len(ta, 5.6, 0.3), -60, 48); p.dy -= 22 * (xung(ta, 5.7, 6.15) + xung(ta, 6.25, 6.7)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 5.6)
        let s = nen('#cfe9f7') + may(160, 140, 0.9) + may(820, 200, 0.7) + san(956, '#c9a27a', '#9c7650')
        s += mien('M262 956Q300 742 470 718Q640 702 790 722Q960 726 1010 956Z', '#98a2ad', VT) + net('M380 850q40 -20 80 0M760 880q50 -24 100 0', '#7d8894', 12)
        sau(mo(h, s))
        const lac = ta > 5.6 ? 1 : 0, vay = lac * 9 * S((ta - 5.6) * 9)
        let o = ''
        // Vệt mờ chỗ đuôi cũ.
        const bongCu = khoang(ta, 1.6, 5.5, 0.3)
        if (bongCu > 0) { const d = thanDuoi(1, 'none', `stroke="#4f9d45" stroke-width="7" stroke-dasharray="18 16" stroke-linejoin="round"`); o += mo(bongCu * 0.75, d) }
        // Đuôi cũ rụng.
        const roi = muot((ta - 1.2) / 0.7)
        if (ta < 2.4) o += mo(1 - len(ta, 1.9, 0.45), G(-40 * roi, 330 * roi * roi, -16 * roi, 1, thanDuoi(1, XANH, VT)))
        // Đuôi mới.
        const u = ta < 2.4 ? 0 : muot((ta - 2.4) / 3.0)
        if (ta >= 1.2) o += G(DUOI[0][0], DUOI[0][1], vay, 1, G(-DUOI[0][0], -DUOI[0][1], 0, 1, thanDuoi(tron(0.14, 1, u), u > 0 && u < 1 ? '#8fd070' : XANH, VT), 1))
        o += chanTL(630, 640, -1) + chanTL(800, 650, 1)
        // Mình và đầu.
        o += `<ellipse cx="716" cy="590" rx="160" ry="100" fill="${XANH}" stroke="#fffdf6" stroke-width="7"/>` + [[660, 540], [730, 522], [796, 544]].map(([a, b]) => cham(a, b, 17, '#4f9d45')).join('') + mien('M640 640Q716 692 810 636Q760 690 700 680Z', '#d8e89a')
        const dy = ta > 1.2 && ta < 2.4 ? 0 : 6 * S(ta * 2)
        o += G(866, 484 + dy, 0, 1, `<ellipse cx="0" cy="0" rx="112" ry="92" fill="${XANH}" stroke="#fffdf6" stroke-width="7"/>` + mat2(-8, -36, 38, 24, { gx: -0.5, gy: 0.2, kieu: ta > 5.6 ? 'vui' : chop(ta, 1.2) }) + net(ta > 1.2 && ta < 2.4 ? 'M-30 46Q4 20 40 40' : 'M-34 30Q6 66 52 28', M.muc, 11) + cham(64, 14, 8, '#3f7f3c'))
        if (ta > 2.4 && ta < 5.5) { const u2 = muot((ta - 2.4) / 3.0), [A, B, C_] = DUOI, Q = [0, 1].map((i) => { const k = tron(0.14, 1, u2); return (1 - k) * (1 - k) * A[i] + 2 * k * (1 - k) * B[i] + k * k * C_[i] }); o += lapLanh([[Q[0] - 36, Q[1] - 30, 40], [Q[0] + 30, Q[1] - 44, 30], [Q[0] - 10, Q[1] + 40, 34]], ta) }
        if (sang > 0) o += mo(sang, G(DUOI[0][0], DUOI[0][1], vay, 1, G(-DUOI[0][0], -DUOI[0][1], 0, 1, thanDuoi(1, 'none', 'stroke="#e2231a" stroke-width="14" stroke-linejoin="round"'), 1), 1))
        if (ta > 5.8) o += G(350, 220, 0, nay((ta - 5.8) / 0.4), cham(0, 0, 82, '#2f9e44', 'stroke="#fffdf6" stroke-width="12"') + tich(0, -2, 48, '#fffdf6'))
        o += toe(350, 220, (ta - 5.8) / 0.45, { n: 12, r: 100, d: 46, w: 14, mau: '#2f9e44' })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 届: ảnh khoá 1, 2, 3 trên tường, khoá 4 chụp mới ================= */
  const conNho = (x, y, k, mau) => G(x, y, 0, k, mien('M0-112C28-90 56-68 51-48L36-42C42 0 50 30 60 44H-60C-50 30-42 0-36-42L-51-48C-56-68-28-90 0-112Z', M.muc) + (mau ? mien('M-48 6H48L58 42H-58Z', mau) : '') + cham(-15, -20, 9, M.trang) + cham(15, -20, 9, M.trang) + net('M-13 2Q0 16 13 2', M.trang, 6) + G(0, -102, 0, 0.82, nonTN()))
  const soKhoa = (x, y, n, mau) => cham(x, y, 40, mau, 'stroke="#fffdf6" stroke-width="8"') + so(x, y, n, 56, '#fffdf6')
  const O = [[218, '#8a55c9'], [512, '#3f7fb8'], [806, '#2f9e44']], CHUP = 4.3
  const anh4 = () => conNho(-106, 58, 0.82, '#d8702c') + conNho(106, 58, 0.82, '#2f8f86') + conNho(0, 60, 1.05, '#c8362d')
  /* 0.6 ba khung ảnh khoá 1, 2, 3 · 1.4 mực và hai bạn đứng vào giữa · 2.6 máy đếm · 4.3 "tách" đèn flash · 4.7 ảnh khoá 4 hiện trong khung to · 5.6 số 4 đỏ nháy. */
  CANH.届 = canh(8.8, {
    vai: { b1: { ai: 'muctinh', x: 236, y: 978, lon: 2.6, rieng: 1, them: ['aomau cam', 'mieng 0 cuoi 3.0 cuoito 8.8'] }, b2: { ai: 'muctinh', x: 788, y: 978, lon: 2.6, rieng: 1, them: ['aomau ngoc', 'mieng 0 cuoi 3.0 cuoito 8.8'] }, muc: MUC(512, 'mieng 0 cuoi 3.0 cuoito 4.6 o 5.4 cuoito 8.8', 3.1) },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc
      ;['b1', 'b2'].forEach((k, i) => {
        const q = the[k], b = vai[k].m, u = muot((ta - 0.9 - i * 0.2) / 0.9)
        hienVai(q, ta, 8.8, 0.9 + i * 0.2); b.x = tron(i ? 1010 : 40, i ? 788 : 236, u)
        q.dy -= 16 * Math.abs(S(ta * 11)) * (u > 0 && u < 1 ? 1 : 0); q.gx = ta < 2.4 ? (i ? -0.8 : 0.8) : 0; q.gy = ta > 4.6 ? -0.9 : 0
        if (ta > 3.0 && ta < 4.6) { q.mat = 'vui'; voi(q, b, i ? 'P' : 'T', b.x + (i ? 90 : -90), 790, khoang(ta, 3.0, 4.6, 0.3), 0.6) }
        if (ta > 5.6) { q.mat = 'vui'; q.dy -= 20 * xung(ta, 5.8 + i * 0.15, 6.3 + i * 0.15); haiTua(q, len(ta, 5.6, 0.3), -60) }
      })
      p.gy = ta < 1.2 ? -0.8 : ta > 4.7 ? -0.9 : 0; p.gx = ta < 1.2 ? S(ta * 4) : 0
      if (ta > 3.0 && ta < 4.6) p.mat = 'vui'
      p.q += 0.1 * xung(ta, CHUP - 0.1, CHUP + 0.25)
      if (ta > 5.6) { p.mat = 'vui'; haiTua(p, len(ta, 5.6, 0.3), -56, 46); p.dy -= 20 * (xung(ta, 5.7, 6.15) + xung(ta, 6.25, 6.7)) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), Mm = x.vai.muc.m, Mb = [x.vai.b1.m, x.vai.b2.m]
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 5.6), no = muot((ta - 4.55) / 0.5)
        let s = nen('#f6e3c8') + [0, 1, 2, 3, 4, 5, 6].map((i) => net(`M${60 + i * 160} -20V940`, '#efd8b6', 30)).join('') + san(950, '#b9855a', '#8a5a30')
        O.forEach(([X, mau], i) => {
          s += net(`M${X - 80} 62L${X} 24L${X + 80} 62`, '#8a5a30', 7) + cham(X, 24, 11, '#8a5a30') + hop(X - 118, 50, X + 118, 234, 14, '#c58a4c', VT) + hop(X - 98, 70, X + 98, 214, 6, ['#e8dff6', '#dbeaf7', '#dcf0df'][i])
          s += conNho(X - 56, 188, 0.62, mau) + conNho(X + 56, 188, 0.62, mau) + conNho(X, 190, 0.72, mau) + soKhoa(X, 260, i + 1, mau)
        })
        s += hop(268, 318, 756, 600, 20, '#c58a4c', VT) + hop(294, 344, 730, 574, 8, '#fffdf6')
        if (no <= 0) s += so(512, 462, '?', 150, '#b9855a')
        sau(mo(h, s))
        let o = ''
        if (no > 0) o += mo(no, hop(294, 344, 730, 574, 8, '#fdf0d0') + G(512, 462, 0, tron(0.7, 1.06, no), anh4()))
        if (sang > 0) o += mo(sang, hop(268, 318, 756, 600, 20, 'none', 'stroke="#e2231a" stroke-width="22"'))
        if (no > 0) o += mo(no, G(280, 328, 0, 1.25, soKhoa(0, 0, 4, '#e2231a')))
        // Mũ tốt nghiệp của ba con.
        ;[[Mm, the.muc, 1], [Mb[0], the.b1, len(ta, 0.9, 0.3)], [Mb[1], the.b2, len(ta, 1.1, 0.3)]].forEach(([m, q, a]) => { o += mo(a * tanCuoi(ta, 8.8), theo(m, q, G(0, -108, 0, 0.82, nonTN()))) })
        // Máy ảnh trên giá ở trước, đếm ba chấm rồi loé.
        for (let i = 0; i < 3; i++) if (ta > 2.8 + i * 0.45 && ta < CHUP) o += G(890 + i * 46, 540, 0, nay((ta - 2.8 - i * 0.45) / 0.3), cham(0, 0, 18, '#e2231a', 'stroke="#fffdf6" stroke-width="6"'))
        o += mo(len(ta, 2.4, 0.3) * (1 - len(ta, 5.2, 0.4)), net('M936 660L896 956M936 660L984 956M936 660V956', '#31414f', 14) + hop(872, 590, 1000, 676, 14, '#31414f', VT) + cham(924, 633, 30, '#bfe4f4', 'stroke="#fffdf6" stroke-width="8"') + hop(958, 574, 990, 594, 4, '#31414f'))
        const d = (ta - CHUP) / 0.45
        if (d > 0 && d < 1) o += mo(1 - d, sao5(912, 600, 60 + 90 * S(PI * Math.min(1, d * 1.5)), '#fffdf6')) + toe(912, 600, d, { n: 12, r: 150, d: 80, w: 18, mau: '#fffdf6' })
        o += toe(512, 462, (ta - 4.7) / 0.5, { n: 18, r: 290, d: 50, w: 15, mau: '#f2a81a' })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 频: "ting" hết lần này tới lần khác, tin nhắn chồng lên ================= */
  const TING = [0.8, 2.3, 3.3, 4.0, 4.55, 5.0, 5.4, 5.75, 6.05, 6.3, 6.55, 6.8]
  const chuong = () => mien('M-30 14Q-24 6-24-10C-24-30-12-38 0-38C12-38 24-30 24-10Q24 6 30 14Z', '#ffc933', 'stroke="#fffdf6" stroke-width="5" stroke-linejoin="round"') + cham(0, 24, 9, '#ffc933') + cham(0, -40, 6, '#ffc933')
  /* 0.8 "ting" đầu · 1.5 mực đặt điện thoại xuống giá · 2.3 lại ting, mực giật mình · 3.3 → 6.8 ting dồn dập, nhịp ngắn dần, tin nhắn chồng kín, số đỏ nhảy tới 12 · mực chịu thua. */
  CANH.频 = canh(8.8, {
    vai: { muc: MUC(238, 'mieng 0 cuoi 2.3 o 2.9 ngang 3.3 o 3.8 ha 5.4 o 6.9 ngang 8.8') },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      voi(p, m, 'P', tron(380, 540, muot((ta - 1.0) / 0.5)), tron(790, 800, muot((ta - 1.0) / 0.5)), 1 - len(ta, 1.65, 0.3), 0.6)
      p.gx = 0.9; p.gy = ta < 4 ? 0 : -0.5
      for (const t of TING) if (t > 2) p.dy -= 22 * xung(ta, t, t + 0.26)
      if (ta > 4.0 && ta < 6.9) p.rot += 5 * S(ta * 13)
      if (ta > 5.4 && ta < 6.9) p.mat = 'chat'
      if (ta > 6.9) { p.mat = 'ngu'; p.q += 0.1 * len(ta, 6.9, 0.4); haiTua(p, len(ta, 6.9, 0.35), -62, 46) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), Mm = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 6.8), n = TING.filter((t) => ta >= t).length, moi = n ? TING[n - 1] : -9
        let s = nen('#e2ecfa') + [1, 2, 3, 4].map((i) => cham(100 + i * 190, 120 + (i % 2) * 90, 26, '#d2dff4')).join('') + san(950, '#c9a27a', '#9c7650')
        s += bong(690, 956, 190, 0.25)
        sau(mo(h, s))
        const [a, b] = Mm.raSan(the.muc, the.muc.tay.P.c), dat = muot((ta - 1.0) / 0.5)
        const rung_ = ta - moi < 0.3 ? 1 - (ta - moi) / 0.3 : 0
        const PX = tron(a + 30, 650, dat), PY = tron(b - 20, 790, dat) - 110 * S(dat * PI), k = tron(0.55, 1, dat), g = 9 * rung_ * S(ta * 55)
        let o = ''
        // Giá đỡ.
        o += mo(len(ta, 0.5, 0.3), hop(560, 920, 740, 952, 10, '#8a5a30', VT))
        const mat = hop(-108, -166, 108, 136, 34, '#31414f', VT) + hop(-90, -144, 90, 108, 16, rung_ > 0.4 ? '#fff2b8' : '#dff3fb') + hop(-34, -158, 34, -150, 4, '#fffdf6') + mat2(0, -44, 34, 22, { gx: -0.3, kieu: ta > 6.9 ? 'nham' : chop(ta, 0.2) }) + (rung_ > 0.2 ? cham(0, 40, 24, M.muc) + cham(0, 34, 12, '#c4483c') : net('M-26 30Q0 52 26 30', M.muc, 11))
        o += mo(len(ta, 0.2, 0.3), G(PX, PY, g, k, mat))
        // Số tin chưa đọc.
        if (n) o += G(PX + 108 * k, PY - 160 * k, 0, (ta < 1.5 ? 0.7 : 1) * (1 + 0.25 * rung_), cham(0, 0, 50, '#e2231a', 'stroke="#fffdf6" stroke-width="9"') + so(0, 0, n, n > 9 ? 54 : 64, '#fffdf6'))
        // Vành âm thanh mỗi lần ting.
        if (rung_ > 0) { const r = 140 + 90 * (1 - rung_); o += mo(rung_, [-1, 1].map((d) => net(`M${f(PX + d * r * k)} ${f(PY - 80 * k)}q${d * 36} ${f(64 * k)} 0 ${f(128 * k)}`, '#f2a81a', 16)).join('') + G(PX - 160 * k, PY - 150 * k, -20 + 24 * S(ta * 40), 0.9, chuong())) }
        // Tin nhắn chồng dần lên từ trên điện thoại, so le.
        TING.forEach((t, i) => {
          if (ta < t + 0.05 || i < 1) return
          const u = nay((ta - t - 0.05) / 0.3), X = 650 + (i % 2 ? 1 : -1) * (i * 9 % 46) + (i % 3 - 1) * 20, Y = 538 - (i - 1) * 46, mau = ['#fffdf6', '#d9f2d0', '#fde3c0'][i % 3]
          o += G(X, Y, (i % 2 ? 4 : -4), u, hop(-132, -36, 132, 36, 24, mau, 'stroke="#3f7fb8" stroke-width="8"') + cham(-96, 0, 18, ['#8a55c9', '#f08a24', '#2f8f86'][i % 3]) + net('M-60 -10H104M-60 13H60', '#8fa6bd', 10))
        })
        if (sang > 0) o += mo(sang, cham(PX + 108 * k, PY - 160 * k, 72, 'none', 'stroke="#e2231a" stroke-width="16"'))
        tren(mo(h, o))
      }
    },
  })

  /* ================= 委: trao chậu cây và bình tưới cho bạn, bạn gật đầu nhận ================= */
  const chauCay = (kieu) => net('M0-70V-130', '#3f7f3c', 16) + mien('M0-118C-20-164-74-170-98-148C-72-108-28-104 0-118ZM0-134C18-184 72-196 100-172C78-130 30-118 0-134Z', '#66b552', VT) + mien('M-78-70H78L58 58H-58Z', '#d8702c', VT) + hop(-92, -92, 92, -62, 8, '#e8863c', VT) + mat2(0, -26, 30, 17, { kieu }) + net('M-20 10Q0 30 20 10', M.muc, 9)
  const binhTuoi = () => net('M-46-46Q0-112 46-46', '#fffdf6', 30) + net('M-46-46Q0-112 46-46', '#3f7fb8', 17) + net('M40 4L108-46', '#fffdf6', 34) + net('M40 4L108-46', '#4a9bd4', 20) + mien('M96-62L124-70L132-34L108-30Z', '#4a9bd4', VT) + mien('M-56-48H48L58 52H-66Z', '#4a9bd4', VT)
  const vali = () => net('M-34-70V-108H34V-70', '#31414f', 14) + hop(-82, -74, 82, 56, 18, '#8a55c9', VT) + hop(-44, -74, -28, 56, 0, '#ffd84a') + hop(28, -74, 44, 56, 0, '#ffd84a') + cham(-48, 68, 13, '#31414f') + cham(48, 68, 13, '#31414f')
  /* 0.6 mực đội mũ đi xa, có vali · 1.2 nâng chậu cây ra giữa · 2.4 bạn đưa tua đỡ, hai bên cùng cầm · 3.2 bạn nhận chậu, 3.9 nhận bình tưới · 4.6 gật đầu hai cái, ✓ · 6.0 mực vẫy chào. */
  CANH.委 = canh(9, {
    vai: { ban: { ai: 'muctinh', x: 772, y: 978, lon: 3.5, rieng: 1, them: ['aomau ngoc', 'mieng 0 cuoi 2.0 o 3.4 cuoi 4.6 cuoito 9'] }, muc: MUC(290, 'mieng 0 cuoi 1.2 ha 2.2 cuoi 4.8 cuoito 9') },
    dien: [],
    chau: (ta) => {
      const u1 = muot((ta - 1.2) / 0.8), u2 = muot((ta - 3.2) / 0.8)
      return [tron(tron(512, 502, u1), 536, u2), tron(tron(826, 696, u1), 764, u2)]
    },
    binh: (ta) => { const u = muot((ta - 3.6) / 0.9); return [tron(610, 912, u), tron(844, 830, u)] },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, q = the.ban
      hienVai(q, ta, 9)
      m.x = 290 - 28 * muot((ta - 6.0) / 1.2)
      if (ta > 6.0 && ta < 7.2) chanChay(p, ta * 2, khoang(ta, 6.0, 7.2, 0.2))
      if (ta > 1.0 && ta < 3.5) p.tay.P = { c: [16, -38], k: 0.1, dai: 1, nghi: false }
      p.gx = 0.9; p.gy = ta < 2.6 ? -0.2 : 0.2
      if (ta > 6.0) { voi(p, m, 'P', m.x + 190 + 46 * S(ta * 11), 640, len(ta, 6.0, 0.3), 0.5); p.mat = 'vui' }
      q.gx = -0.9; q.gy = ta < 2.8 ? -0.3 : 0.2
      for (const t of [4.6, 5.15]) { const u = xung(ta, t, t + 0.45); q.dy += 7 * u; q.q += 0.1 * u }
      if (ta > 2.4) q.tay.T = { c: [-16, -38], k: 0.1, dai: 1, nghi: false }
      if (ta > 3.9) q.tay.P = { c: [16, -38], k: 0.1, dai: 1, nghi: false }
      if (ta > 4.6) q.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), T = tay2(x), U = [tay2(x), tay2(x)], Mm = x.vai.muc.m, Mb = x.vai.ban.m, chau = this.chau, binh = this.binh
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 5.0), p = the.muc, q = the.ban
        let s = nen('#fbe8cf') + hop(80, 130, 370, 420, 14, '#bfe4f4', 'stroke="#c58a4c" stroke-width="22"') + net('M225 130V420M80 275H370', '#c58a4c', 14) + san(950, '#c08a55', '#8a5a30')
        s += hop(380, 884, 660, 912, 8, '#d9a15f', VT) + hop(402, 912, 426, 956, 4, '#8a5a30') + hop(614, 912, 638, 956, 4, '#8a5a30')
        const [bx, by] = binh(ta)
        // Bình tưới đi sau lưng bạn sang bên phải.
        s += G(bx, by, 0, 0.74, binhTuoi())
        sau(mo(h, s))
        const [X, Y] = chau(ta)
        let o = ''
        // Vali đứng sau lưng mực, đi theo.
        o += G(Mm.x - 170, 892, 0, 0.92, vali())
        // Mũ rộng vành đi đường.
        o += theo(Mm, p, `<ellipse cx="0" cy="-92" rx="46" ry="11" fill="#e8c27a" stroke="#fffdf6" stroke-width="3"/>` + mien('M-24-94Q-22-124 0-124Q22-124 24-94Z', '#e8c27a', 'stroke="#fffdf6" stroke-width="3"') + net('M-23-99Q0-92 23-99', '#c8362d', 7))
        o += G(X, Y, ta > 4.0 ? 0 : 3 * S(ta * 6) * khoang(ta, 1.4, 3.8, 0.3), 1.02, chauCay(ta > 4.4 ? 'vui' : chop(ta, 1.5)))
        if (sang > 0) o += mo(sang, `<ellipse cx="${f(X)}" cy="${f(Y - 58)}" rx="120" ry="160" fill="none" stroke="#e2231a" stroke-width="17"/>`)
        if (ta > 4.9) o += G(890, 420, 0, nay((ta - 4.9) / 0.4), cham(0, 0, 74, '#2f9e44', 'stroke="#fffdf6" stroke-width="12"') + tich(0, -2, 44, '#fffdf6'))
        o += toe(890, 420, (ta - 4.9) / 0.45, { n: 12, r: 90, d: 44, w: 13, mau: '#2f9e44' })
        tren(mo(h, o))
        // Tua ngắn đỡ vật: mực một bên, bạn một bên, không tua nào qua mặt.
        const noi = (d, m, pose, b_, P, a, alpha) => {
          if (a <= 0.01) return d(m, pose, [0, 0], [0, 0], [0, 0], 0)
          const C_ = m.vaoRieng(pose, P), o_ = [18 * b_, -36], e = [tron(o_[0], C_[0], a), tron(o_[1], C_[1], a)]
          d(m, pose, [22 * b_, -26], [(22 * b_ + e[0]) / 2 + 8 * b_, (-26 + e[1]) / 2 + 14], e, alpha)
        }
        noi(T, Mm, p, 1, [X - 62, Y + 30], ta > 1.0 && ta < 3.5 ? len(ta, 1.0, 0.3) * (1 - len(ta, 3.1, 0.4)) : 0, h)
        noi(U[0], Mb, q, -1, [X + 66, Y + 30], ta > 2.4 ? len(ta, 2.4, 0.4) : 0, h * tanCuoi(ta, 9))
        noi(U[1], Mb, q, 1, [bx - 40, by + 4], ta > 3.9 ? len(ta, 3.9, 0.5) : 0, h * tanCuoi(ta, 9))
      }
    },
  })

  /* ================= 悉: mất điện, nhắm mắt vẫn né bàn né ghế, lấy trúng cây nến ================= */
  const banTron = (mau) => hop(318, 842, 500, 874, 9, mau, VT) + hop(342, 874, 370, 956, 4, mau, VT) + hop(448, 874, 476, 956, 4, mau, VT)
  const ghe = (mau) => hop(586, 740, 616, 956, 8, mau, VT) + hop(586, 854, 718, 884, 8, mau, VT) + hop(690, 884, 716, 956, 4, mau, VT)
  const nen_ = () => hop(-24, -96, 24, 6, 8, '#fffdf6', 'stroke="#c9a96a" stroke-width="7"') + net('M0 -96v-20', M.muc, 8) + hop(-44, 0, 44, 24, 8, '#c58a4c', 'stroke="#fffdf6" stroke-width="6"')
  const lua = (k) => G(0, -116, 0, k, mien('M0 8C-22 2-24-22 0-58C24-22 22 2 0 8Z', '#ff9d1e', 'stroke="#fffdf6" stroke-width="6"') + mien('M0 4C-10 0-12-14 0-32C12-14 10 0 0 4Z', '#ffe36a'))
  const SANG = 5.6
  /* 0.4 đèn tắt cái "phụt" · 1.2 mực nhắm mắt đi · 2.0 nhảy qua bàn · 3.4 nhảy qua ghế · 4.8 sờ đúng cây nến, cầm lên · 5.6 nến sáng, phòng ấm lại, mực mở mắt cười. */
  CANH.悉 = canh(8.8, {
    vai: { muc: MUC(196, 'mieng 0 o 0.9 cuoi 5.6 cuoito 8.8', 3.1) },
    dien: [],
    mx: (ta) => {
      if (ta < 1.2) return 196
      if (ta < 2.0) return tron(196, 268, (ta - 1.2) / 0.8)
      if (ta < 2.9) return tron(268, 556, muot((ta - 2.0) / 0.9))
      if (ta < 3.5) return tron(556, 560, (ta - 2.9) / 0.6)
      if (ta < 4.4) return tron(560, 816, muot((ta - 3.5) / 0.9))
      if (ta < 4.6) return 816
      return 816
    },
    nhay_: (ta) => [[2.0, 2.9, 270], [3.5, 4.4, 320]].reduce((s, [a, b, c]) => { const u = (ta - a) / (b - a); return u > 0 && u < 1 ? s + c * S(u * PI) : s }, 0),
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      m.x = this.mx(ta); m.y = 978 - this.nhay_(ta)
      if (ta > 0.6 && ta < SANG) p.mat = 'ngu'
      const di = khoang(ta, 1.2, 2.0, 0.15) + khoang(ta, 2.9, 3.5, 0.15) 
      if (di > 0) { chanChay(p, ta * 2, Math.min(1, di)); p.dy -= 6 * Math.abs(S(ta * 7)) }
      p.rot += 6 * xung(ta, 2.0, 2.9) + 6 * xung(ta, 3.5, 4.4)
      p.q += 0.12 * (xung(ta, 1.85, 2.1) + xung(ta, 2.85, 3.1) + xung(ta, 3.35, 3.6) + xung(ta, 4.35, 4.6))
      voi(p, m, 'P', m.x + 110, 730 - this.nhay_(ta), khoang(ta, 1.0, 1.9, 0.3), 0.6)
      if (ta > 4.6) { p.tay.P = phaTay(p.tay.P, { c: [50, -66], k: 0.55, dai: 60, nghi: false }, len(ta, 4.6, 0.35)) }
      if (ta > SANG) { p.mat = 'vui'; p.dy -= 16 * xung(ta, 7.2, 7.65) }
    },
    dung(x) {
      const sau = lop(x, x.sau), ban = lop(x), tren = lop(x), Mm = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), toi = khoang(ta, 0.45, SANG + 0.1, 0.12), am = len(ta, SANG, 0.4), sang = nhay(ta, SANG)
        const tuong = toi > 0.5 ? '#2c3a66' : am > 0.5 ? '#ffe6b0' : '#dfeaf6', san_ = toi > 0.5 ? '#1f2a4c' : '#c08a55', go = toi > 0.5 ? '#5a6da6' : '#c58a4c'
        let s = nen(tuong) + san(950, san_, toi > 0.5 ? '#4a5b92' : '#8a5a30')
        s += hop(96, 130, 330, 370, 14, '#43558c', `stroke="${go}" stroke-width="20"`) + net('M213 130V370M96 250H330', go, 12)
        s += cham(276, 186, 34, '#f4efc4') + cham(262, 176, 30, '#43558c') + [[140, 180], [170, 320], [290, 310]].map(([a, b]) => cham(a, b, 6, '#f4efc4')).join('')
        // Đèn trần tắt.
        s += net('M512 -20V110', go, 8) + mien('M440 180Q450 104 512 104Q574 104 584 180Z', toi > 0.5 ? '#44507a' : ta > 3 ? '#b9ad94' : '#ffd84a', VT) + cham(512, 190, 26, toi > 0.5 ? '#6a759c' : ta > 3 ? '#e4dac2' : '#fff6c4')
        // Quầng sáng sau mực để thấy rõ trong tối.
        if (toi > 0.5) { const Y = Mm.y - 180; s += cham(f(Mm.x), f(Y), 214, '#8ea4dc', 'opacity="0.35"') + cham(f(Mm.x), f(Y), 168, '#b4c6ee', 'opacity="0.55"') }
        const [a, b] = Mm.raSan(the.muc, the.muc.tay.P.c), cam = muot((ta - 4.6) / 0.35), NX = tron(950, a, cam), NY = tron(812, b - 14, cam)
        if (am > 0) s += cham(f(NX), f(NY - 130), f(300 * am), '#fff1c4') + mo(am, G(NX, NY - 130, ta * 14, 1, Array.from({ length: 14 }, (_, i) => G(0, 0, i * (360 / 14), 1, mien('M-24 -300L0 -420L24 -300Z', '#ffd86a'))).join(''))) + san(950, san_, '#8a5a30')
        // Kệ để nến.
        s += hop(904, 836, 996, 860, 6, go, VT) + hop(938, 860, 962, 956, 4, go, VT)
        ban(mo(h, banTron(go) + ghe(go)))
        let o = ''
        // Vệt đường né (nằm sau mực).
        let ne = ''
        for (const [t, cx, r] of [[2.0, 425, 200], [3.5, 650, 220]]) { const u = len(ta, t, 0.8) * (1 - len(ta, t + 1.3, 0.4)); if (u > 0.02) ne += `<path d="M${cx - 170} 846Q${cx} ${846 - r * 2.1} ${cx + 160} 812" fill="none" stroke="#ffe36a" stroke-width="12" stroke-linecap="round" stroke-dasharray="4 34" opacity="${r2(u * 0.9)}"/>` }
        sau(mo(h, s + ne))
        o += mo(len(ta, 0.2, 0.3), G(NX, NY, 0, 1, nen_() + (ta > SANG ? lua(nay((ta - SANG) / 0.4) * (1 + 0.08 * S(ta * 17))) : '')))
        if (ta > 4.5 && ta < SANG) o += toe(NX, NY - 40, (ta - 4.6) / 0.5, { n: 10, r: 80, d: 40, w: 13, mau: '#ffe36a' })
        if (sang > 0) o += mo(sang, cham(f(NX), f(NY - 150), 66, 'none', 'stroke="#e2231a" stroke-width="15"'))
        o += toe(NX, NY - 140, (ta - SANG) / 0.5, { n: 14, r: 130, d: 60, w: 15, mau: '#f2a81a' })
        if (ta > 0.45 && ta < 0.9) o += toe(512, 150, (ta - 0.45) / 0.4, { n: 10, r: 80, d: 40, w: 14, mau: '#ffd84a' })
        tren(mo(h, o))
      }
    },
  })
}
