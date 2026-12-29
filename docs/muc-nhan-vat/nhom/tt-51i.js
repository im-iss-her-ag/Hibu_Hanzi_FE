/* CHỮ TRỪU TƯỢNG · 51. Trợ từ, từ nối, từ bổ nghĩa   (giao-viec-23.md)
   Mẻ 9: 也 便 乎 其 某 任 阿 谓 无 则 尔 奈 得. */
{
  const { goc, chuHan } = DO_CANH, { E, hop, len, khoang, xung, rung } = DO_CANH.tien, { toe, so } = DO_CANH.dt
  const M = MAU_SAC
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s, ky = k) => (Math.abs(k) <= 0.01 || Math.abs(ky) <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)} ${r2(ky)})">${s}</g>`)
  const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
  const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
  /** Lớp chen giữa: sau mực chính, trước các vai khai báo trước mực. */
  const truocVaiPhu = (x) => { const g = el(x.truoc, 'g'); x.vai.muc.m.g.before(g); return (s) => sua1(g, s) }
  const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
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

  /* ---------- Đồ vẽ dùng chung ---------- */
  const MEO_MAU = '#eb9a3c', HONG = '#e58f9c'
  /** Con mèo ngồi, gốc giữa hai chân. Hình trong bong bóng và mèo thật cùng một hàm nên giống hệt nhau. */
  const meoNgoi = (kieu, gx = 0, vay = 0) => {
    const duoi = `M52 -24C${f(130 + vay)} -8 ${f(154 + vay)} -74 ${f(122 + vay * 1.6)} -128`
    return net(duoi, '#fffdf6', 46) + net(duoi, MEO_MAU, 32) +
      mien('M-72 0C-94 -54 -66 -124 -40 -146H40C66 -124 94 -54 72 0Z', MEO_MAU, VT) + mien('M0 -132C34 -124 42 -68 26 -34Q0 -20 -26 -34C-42 -68 -34 -124 0 -132Z', '#fffdf6') +
      mien('M-86 -198C-90 -240 -82 -276 -72 -298L-32 -262Q0 -272 32 -262L72 -298C82 -276 90 -240 86 -198C82 -152 46 -128 0 -128C-46 -128 -82 -152 -86 -198Z', MEO_MAU, VT) +
      mien('M-68 -278L-44 -258L-72 -242ZM68 -278L44 -258L72 -242Z', HONG) + net('M-16 -256v22M0 -260v30M16 -256v22', '#c9761f', 9) +
      `<ellipse cx="0" cy="-166" rx="42" ry="27" fill="#fffdf6"/>` + mien('M-10 -182H10L0 -170Z', HONG) + net('M-18 -160Q-9 -150 0 -168Q9 -150 18 -160', M.muc, 6) +
      mat2(0, -210, 34, 19, { gx, kieu }) + net('M-50 -172L-104 -182M-50 -158L-102 -150M50 -172L104 -182M50 -158L102 -150', '#fffdf6', 7) +
      `<ellipse cx="-34" cy="-6" rx="30" ry="15" fill="#fffdf6" stroke="#c9761f" stroke-width="5"/><ellipse cx="34" cy="-6" rx="30" ry="15" fill="#fffdf6" stroke="#c9761f" stroke-width="5"/>`
  }
  /** Con mèo nằm cuộn ngủ, gốc ở giữa đáy. tho: phập phồng. */
  const meoNgu = (tho) => {
    const th = `M-130 0C-132 ${f(-84 - tho)} -40 ${f(-132 - tho)} 50 ${f(-122 - tho)}C128 ${f(-110 - tho)} 164 -56 150 0Z`
    return mien(th, MEO_MAU, VT) + net(`M20 ${f(-116 - tho)}q14 22 6 42M64 ${f(-110 - tho)}q14 20 6 40`, '#c9761f', 11) +
      mien('M-160 -48C-164 -80 -154 -122 -146 -142L-112 -108Q-86 -116 -60 -108L-26 -142C-18 -122 -10 -80 -14 -48C-18 -14 -50 4 -87 4C-124 4 -156 -14 -160 -48Z', MEO_MAU, VT) +
      mien('M-142 -124L-120 -106L-146 -92ZM-30 -124L-52 -106L-26 -92Z', HONG) + `<ellipse cx="-87" cy="-30" rx="34" ry="22" fill="#fffdf6"/>` + mien('M-95 -42H-79L-87 -32Z', HONG) + net('M-101 -20Q-94 -14 -87 -30Q-80 -14 -73 -20', M.muc, 5) +
      mat2(-87, -66, 30, 17, { kieu: 'nham' }) + net('M148 -30C170 14 90 20 20 2', '#fffdf6', 40) + net('M148 -30C170 14 90 20 20 2', MEO_MAU, 27)
  }

  /* ================= 也: bát mì thứ hai y hệt bát của bạn ================= */
  const batMi = (ta, khoi = 1) => {
    let s = net('M22 -104L104 -178M46 -96L122 -160', '#8a5a30', 10) +
      mien('M-78 -84C-80 -118 -44 -126 -30 -112C-18 -134 22 -132 30 -114C50 -126 82 -112 78 -84Z', '#ffd873') + net('M-60 -90q10 -26 22 0t22 0t22 0t22 0t22 0', '#d99a1e', 6) +
      cham(-22, -104, 24, '#fffdf6') + cham(-22, -104, 11, '#f2a81a') + mien('M26 -104q22 -26 44 -6q-16 22 -44 6Z', '#4f9d45') +
      mien('M-95 -84H95C92 -32 56 0 0 0C-56 0 -92 -32 -95 -84Z', '#d8473c', VT) + net('M-90 -84H90', '#fffdf6', 12) + net('M-62 -48q15 -16 31 0t31 0t31 0t31 0', '#ffd873', 7)
    for (let i = 0; i < 2 && khoi; i++) { const u = (ta * 0.55 + i / 2) % 1; s += mo(S(PI * u) * khoi, net(`M${-40 + i * 70} ${f(-134 - u * 40)}q-16 -18 0 -34t0 -34`, '#fffdf6', 11)) }
    return s
  }
  /* 0.3 bạn đã có bát · 1.2–2.4 mực trỏ bát của bạn · 2.3 bồi bàn hiện ở cửa bếp · 3.1–3.9 hạ bát xuống · 4.2 "=" và hai bát nháy đỏ · 5.3 hai mực cùng nhún. */
  const BAN_Y = 800, B1 = 398, B2 = 626
  CANH.也 = canh(8, {
    vai: { boi: { ai: 'mucboiban', x: 512, y: 516, lon: 2.3, rieng: 1 }, muc: MUC(160, 'mieng 0 cuoi 1.3 o 2.4 cuoi 3.9 cuoito 8'), ban: { ...MUC(866, 'mieng 0 cuoi 3.9 cuoito 8'), rieng: 1, them: ['aomau cam', 'mieng 0 cuoi 3.9 cuoito 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, q = the.ban, b = the.boi
      hienVai(q, ta, 8); hienVai(b, ta, 8, 2.2); b.mat = ta > 4 ? 'vui' : null; b.gy = 0.8; b.gx = ta > 3 ? 0.5 : 0
      b.dy += 14 * (1 - len(ta, 2.2, 0.4))
      voi(p, m, 'P', B1 - 40, BAN_Y - 80, khoang(ta, 1.2, 2.5, 0.25))
      if (ta < 1.2) { p.gx = 0.9; p.gy = 0.1 } else if (ta < 2.5) { p.gx = 0.9; q.gx = -0.9; p.rot += 4 * khoang(ta, 1.3, 2.4, 0.2) } else if (ta < 4.2) { p.gx = 0.7; p.gy = ta < 3.2 ? -0.8 : 0.1; q.gx = -0.7; q.gy = ta < 3.2 ? -0.7 : 0 }
      p.dy -= 14 * xung(ta, 1.6, 1.95)
      for (const k of [p, q]) { k.dy -= 22 * (xung(ta, 5.3, 5.7) + xung(ta, 5.8, 6.2)); if (ta > 4.2) k.mat = 'vui' }
      haiTua(p, len(ta, 5.2, 0.3), -58, 40); haiTua(q, len(ta, 5.2, 0.3), -58, 40)
    },
    dung(x) {
      const sau = lop(x, x.sau), ke = truocVaiPhu(x), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 4.2)
        let s = nen('#fbe3c4') + [0, 1, 2, 3, 4, 5, 6].map((i) => net(`M${50 + i * 160} -20V600`, '#f7d6ac', 40)).join('') + san(940, '#c08a55', '#8a5a30')
        s += hop(318, 118, 706, 500, 18, '#8a5230', VT) + hop(344, 144, 680, 480, 8, '#6b3b22') + hop(344, 144, 680, 210, 0, '#d8473c') + Array.from({ length: 6 }, (_, i) => cham(372 + i * 56, 210, 28, '#d8473c')).join('')
        sau(mo(h, s))
        let k = hop(306, 470, 718, 516, 12, '#d9a15f', VT)
        k += hop(286, BAN_Y + 20, 320, 970, 6, '#7a4a26') + hop(704, BAN_Y + 20, 738, 970, 6, '#7a4a26') + hop(262, BAN_Y, 762, BAN_Y + 40, 12, '#b87c42', VT)
        ke(mo(h, k))
        let o = mo(len(ta, 0.2, 0.35), G(B1, BAN_Y, 0, 1, batMi(ta)))
        if (ta > 2.5) {
          const u = muot((ta - 3.1) / 0.8), X = tron(520, B2, u), Y = tron(480, BAN_Y, u) - 70 * S(u * PI)
          o += mo(len(ta, 2.5, 0.3), G(X, Y, 0, tron(0.8, 1, u) * (1 + 0.07 * xung(ta, 3.9, 4.2)), batMi(ta)))
          o += toe(B2, BAN_Y - 60, (ta - 3.9) / 0.4, { n: 10, r: 120, d: 40, w: 13, mau: '#e0a82e' })
        }
        if (sang > 0) {
          o += mo(sang, [B1, B2].map((X) => hop(X - 102, BAN_Y - 194, X + 102, BAN_Y + 8, 34, 'none', 'stroke="#e2231a" stroke-width="15"')).join(''))
          o += G(512, 556, 0, nay((ta - 4.2) / 0.35), cham(0, 0, 58, '#e2231a', 'stroke="#fffdf6" stroke-width="10"') + net('M-28 -15H28M-28 15H28', '#fffdf6', 15))
        }
        tren(mo(h, o))
      }
    },
  })

  /* ================= 便: thang cuốn đưa mực lên trước, bạn còn hì hục leo thang bộ ================= */
  const TANG = 530, THANG = { a: [652, 966], b: [850, TANG] }, BAC = 7
  const bacX = (i) => 446 - i * 50, bacY = (i) => 966 - (i * (966 - TANG)) / BAC
  /* 0.3–0.8 hai mực đứng ở chân thang · 0.9–3.6 mực đứng yên trên thang cuốn lên tới nơi · 0.9–7.6 bạn leo từng bậc · 3.9 mực lấy cốc ra uống · 4.3 thang cuốn nháy đỏ. */
  CANH.便 = canh(8, {
    vai: { ban: { ...MUC(446, '', 3.0), rieng: 1, them: ['aomau cam', 'mieng 0 cuoi 1.6 o 3.0 ha 8'] }, muc: MUC(652, 'mieng 0 cuoi 3.6 cuoito 8') },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, q = the.ban, b = vai.ban.m
      hienVai(q, ta, 8)
      const u = kep((ta - 0.9) / 2.7)
      m.x = tron(652, 862, u) + 44 * S(PI * u); m.y = tron(978, TANG + 6, u) + 14 * S(PI * u)
      // Bạn leo năm bậc rồi vẫn còn hai bậc nữa.
      const n = kep((ta - 0.9) / 1.3, 0, 5), i = Math.floor(n), v = n - i, e = muot(kep(v / 0.55))
      b.x = i >= 5 ? bacX(5) : tron(bacX(i), bacX(i + 1), e); b.y = (i >= 5 ? bacY(5) : tron(bacY(i), bacY(i + 1), e)) - 46 * S(PI * kep(v / 0.55)) * (i < 5 ? 1 : 0)
      if (ta > 0.9) { q.q += 0.12 * S(PI * kep((v - 0.55) / 0.3)) * (i < 5 ? 1 : 0); q.rot += -9 + 3 * S(ta * 9) }
      q.gy = -0.7; q.gx = ta > 3.6 ? 0.9 : 0.4; q.mat = ta > 3.4 ? 'chat' : null
      p.gx = ta < 3.8 ? (ta < 0.9 ? -0.6 : 0.3) : -0.8; p.gy = ta < 3.8 ? -0.5 : 0.4
      if (ta > 4.3) p.mat = 'vui'
      voi(p, m, 'P', m.x + 108, m.y - 150, len(ta, 3.8, 0.35), 0.8)
      p.rot += -4 * len(ta, 4, 0.5)
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), m = x.vai.muc.m, b = x.vai.ban.m
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 4.3), { a: A, b: B } = THANG, p = the.muc, q = the.ban
        let s = nen('#dcecf6') + [0, 1, 2, 3].map((i) => net(`M${120 + i * 270} -20V${TANG - 30}`, '#c9deee', 60)).join('') + san(966, '#c9bda6', '#9c8f76')
        s += hop(-20, TANG, bacX(BAC) + 34, TANG + 40, 8, '#b87c42', VT) + hop(B[0] - 30, TANG, 1044, TANG + 40, 8, '#b87c42', VT)
        // Thang bộ: từng bậc đặc.
        s += mien(`M${bacX(0) + 40} 966` + Array.from({ length: BAC }, (_, i) => `V${f(bacY(i + 1))}H${bacX(i + 1) - 10}`).join('') + 'H-20V966Z', '#d9a15f', VT)
        for (let i = 1; i <= BAC; i++) s += net(`M${bacX(i) - 4} ${f(bacY(i) + 8)}H${bacX(i - 1) - 16}`, '#f2c98c', 12)
        // Thang cuốn: dốc trơn, bậc chạy lên, tay vịn phía sau.
        const dx = B[0] - A[0], dy = B[1] - A[1]
        s += mien(`M${A[0] - 60} 966L${A[0]} ${A[1]}L${B[0]} ${B[1]}H${B[0] + 40}V${B[1] + 60}L${A[0] + 70} 966Z`, '#5e6773', VT)
        for (let i = 0; i < 9; i++) { const u = (i / 9 + ta * 0.2) % 1, X = A[0] + dx * u, Y = A[1] + dy * u; s += hop(X - 34, Y - 4, X + 14, Y + 14, 4, '#c3c9d1') }
        const ray = `M${A[0] - 64} ${A[1] - 130}H${A[0] - 20}L${B[0] - 10} ${B[1] - 130}H${B[0] + 90}`
        s += net(`M${A[0] - 20} ${A[1]}v-130M${f(A[0] + dx * 0.5)} ${f(A[1] + dy * 0.5)}v-130M${B[0]} ${B[1]}v-130`, '#98a2ad', 14) + net(ray, '#fffdf6', 40) + net(ray, sang > 0.5 ? '#e2231a' : '#31414f', 28)
        // Mũi tên đi lên dọc thang cuốn.
        if (ta > 0.9) { const d = `M${A[0] + 120} ${A[1] - 70}L${B[0] + 74} ${B[1] + 120}m-70 4L${B[0] + 74} ${B[1] + 120}l4 70`; s += mo(sang > 0 ? sang : len(ta, 0.9, 0.3), muiTen(d, sang > 0 ? '#e2231a' : '#3f7fb8', 24)) }
        sau(mo(h, s))
        let o = ''
        if (ta > 3.8) {
          const [X, Y] = m.raSan(p, p.tay.P.c), k = nay((ta - 3.9) / 0.35)
          o += G(X + 4, Y, -12, k, net('M6 -52L-38 -112', '#e4574c', 12) + mien('M-30 -52H36L26 40H-20Z', '#bfe6f5', 'stroke="#3f7fb8" stroke-width="8" stroke-linejoin="round"') + mien('M-24 -14H30L24 30H-18Z', '#f2a81a') + net('M-34 -52H40', '#3f7fb8', 12))
        }
        if (ta > 1.8) { const [X, Y] = b.raSan(q, [-40, -96]); o += G(X, Y + 46 * ((ta * 1.5) % 1), 0, 1.4, mien('M0-22C10-4 14 2 14 8A14 14 0 0 1-14 8C-14 2-10-4 0-22Z', '#4a9bd4', 'stroke="#fffdf6" stroke-width="4"')) }
        o += toe(850, 250, (ta - 3.6) / 0.45, { n: 12, r: 190, d: 46, w: 14, mau: '#f2a81a' })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 乎: bóng chao trên miệng rổ rồi rơi ra ngoài ================= */
  const RO = { x: 636, y: 340, rx: 128, ry: 32 }, BR = 62
  /* 0.5–0.9 mực lấy đà · 0.9–2.0 bóng bay lên rổ · 2.0–4.5 lăn vòng trên miệng rổ · 4.5–5.0 chao ở mép phải · 5.0 rơi ra ngoài, nảy · 5.3 mực ôm đầu, dấu ✗ nháy đỏ. */
  CANH.乎 = canh(8.4, {
    vai: { muc: MUC(262, 'mieng 0 cuoi 0.9 o 2.0 ha 3.2 o 4.4 ha 5.3 hato 8.4') },
    /** Tâm bóng lúc t và bóng đang ở nửa sau miệng rổ hay không. */
    bong(t) {
      const tren = RO.y - BR * 0.62
      if (t < 0.9) { const k = len(t, 0.5, 0.4); return [tron(404, 372, k), 800 + 24 * S(k * PI), 0] }
      if (t < 2.0) { const u = (t - 0.9) / 1.1; return [tron(372, RO.x - RO.rx, u), tron(800, tren, u) - 430 * u * (1 - u), u * 300] }
      if (t < 4.5) { const u = (t - 2.0) / 2.5, g = PI + u * PI * 5, r = 1 - 0.35 * S(PI * u); return [RO.x + RO.rx * C(g) * r, tren + RO.ry * S(g) * r, 300 + u * 700] }
      if (t < 5.0) { const u = (t - 4.5) / 0.5; return [RO.x + RO.rx + 16 * u + 7 * S(t * 34) * (1 - u), tren - 14 * S(PI * u), 1000 + 30 * S(t * 30)] }
      if (t < 5.6) { const u = (t - 5.0) / 0.6; return [tron(780, 838, u), tron(tren - 6, 900, u * u), 1000 + 160 * u] }
      const u = kep((t - 5.6) / 1.2)
      return [838 + 36 * muot(u), 900 - Math.abs(S(u * PI * 2)) * 170 * (1 - u), 1160 + 180 * u]
    },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, [X, Y] = this.bong(ta)
      if (ta < 0.9) { voi(p, m, 'P', X, Y, len(ta, 0.3, 0.3)); p.q += 0.14 * xung(ta, 0.55, 0.9) }
      else { voi(p, m, 'P', 520, 560, khoang(ta, 0.85, 1.6, 0.15)); p.dy -= 30 * xung(ta, 0.9, 1.35) }
      p.gx = kep((X - m.x) / 340, -1, 1); p.gy = kep((Y - 760) / 300, -1, 1)
      if (ta > 2.0 && ta < 5.0) { p.rot += 6 * (X - RO.x) / RO.rx; haiTua(p, len(ta, 2.2, 0.3) * 0.7, -40) }
      if (ta > 5.3) {
        const u = len(ta, 5.3, 0.3)
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 35, -86], k: 0.3, dai: 60, nghi: false }, u)
        p.mat = 'chat'; p.q += 0.09 * u + 0.05 * rung(ta, 5.3, 16, 4); p.rot += 4 * S(ta * 7) * u * (1 - len(ta, 7, 0.8))
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), bongT = this.bong
      return (ta, the, { hien }) => {
        const h = kep(hien), [X, Y, g] = bongT(ta), sang = nhay(ta, 5.3)
        let s = nen('#cfe6f7') + [0, 1, 2, 3].map((i) => net(`M-20 ${180 + i * 130}H1044`, '#c1ddf2', 10)).join('') + san(940, '#d9a15f', '#a86c38') + net('M120 1044L190 940M520 1044L540 940M930 1044L890 940', '#c58a4c', 9)
        // Cột, bảng rổ.
        s += hop(896, 250, 942, 960, 8, '#5e6773', VT) + hop(790, 252, 910, 292, 8, '#5e6773', VT)
        s += hop(476, 66, 800, 330, 14, '#fffdf6', 'stroke="#31414f" stroke-width="16"') + hop(576, 184, 696, 288, 4, 'none', 'stroke="#e2562a" stroke-width="12"')
        s += hop(RO.x - 26, 286, RO.x + 26, RO.y - 20, 4, '#e2562a')
        sau(mo(h, s))
        const { x: cx, y: cy, rx, ry } = RO, cung = (a) => `M${cx - rx} ${cy}A${rx} ${ry} 0 0 ${a} ${cx + rx} ${cy}`
        const lac = 6 * rung(ta, 2.0, 14, 2) + 8 * rung(ta, 5.0, 18, 3)
        let o = net(cung(1), '#b8431f', 18)
        o += net([0, 1, 2, 3, 4].map((i) => `M${cx - rx + i * 64} ${cy + 12}L${f(cx - 70 + i * 35 + lac)} ${cy + 150}`).join('') + `M${cx - rx + 26} ${cy + 66}Q${f(cx + lac)} ${cy + 96} ${cx + rx - 26} ${cy + 66}M${cx - 74 + lac} ${cy + 150}H${cx + 74 + lac}`, '#fffdf6', 9)
        const banh = cham(0, 0, BR, '#e8862c', 'stroke="#fffdf6" stroke-width="10"') + net(`M${-BR} 0H${BR}M0 ${-BR}V${BR}M-42 -44C-10 -20 -10 20 -42 44M42 -44C10 -20 10 20 42 44`, '#7a3d12', 7)
        const vong = net(cung(0), '#fffdf6', 30) + net(cung(0), '#e2562a', 20)
        if (ta > 5.6) o += bong(X, 966, 60 * (0.5 + (0.5 * (Y - 700)) / 200), 0.25)
        const ve = G(X, Y, g, 1, banh)
        o += ta < 4.5 ? mo(len(ta, 0.25, 0.3), ve) + vong : vong + ve
        o += toe(cx + rx, cy, (ta - 4.6) / 0.4, { n: 6, r: 40, d: 30, w: 10, mau: '#e2562a', g0: -100, g1: 20 })
        if (sang > 0) o += mo(sang, gach(cx, 500, 56, '#e2231a'))
        tren(mo(h, o))
      }
    },
  })

  /* ================= 其: mũi tên từ con mèo trong bong bóng trỏ đúng con mèo thật bên cạnh ================= */
  /* 0.6 mực kể, bong bóng mở · 1.0 mèo trong bong bóng · 2.6–3.4 mũi tên chạy xuống mèo thật · 3.6 mũi tên nháy đỏ, mèo thật giật mình cười. */
  CANH.其 = canh(8, {
    vai: { muc: MUC(224, 'mieng 0 cuoi 0.7 o 1.0 cuoi 1.3 cuoito 1.6 o 1.9 cuoi 2.2 cuoito 2.6 o 3.4 cuoi 4.4 cuoito 8') },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      if (ta < 2.6) { const v = khoang(ta, 0.6, 2.7, 0.3); voi(p, m, 'P', 370 + 40 * S(ta * 5), 700 + 46 * C(ta * 5), v); voi(p, m, 'T', 60, 760 - 30 * S(ta * 5), v * 0.8); p.gx = 0.5; p.gy = -0.8; p.rot += 3 * S(ta * 4) * v }
      else { voi(p, m, 'P', 520, 760, len(ta, 2.7, 0.35)); p.gx = ta < 3.4 ? 0.8 : 0.9; p.gy = ta < 3.0 ? -0.6 : 0.2 }
      if (ta > 4.4) p.mat = 'vui'
      p.dy -= 14 * xung(ta, 3.6, 3.95)
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 3.6)
        let s = nen('#f6dfe4') + [[90, 620], [560, 80], [960, 440], [520, 560], [920, 90]].map(([a, b]) => cham(a, b, 16, '#efccd5')).join('') + san(940, '#c9a27a', '#9c7650')
        s += `<ellipse cx="806" cy="958" rx="190" ry="30" fill="#3b8279" stroke="#fffdf6" stroke-width="7"/>`
        sau(mo(h, s))
        const kb = nay((ta - 0.6) / 0.45), gx = ta < 3.4 ? -0.4 : -0.8
        let o = cham(196, 530, 18 * kep((ta - 0.45) / 0.2), '#fffdf6', `stroke="${M.muc}" stroke-width="7"`) + cham(232, 476, 28 * kep((ta - 0.55) / 0.2), '#fffdf6', `stroke="${M.muc}" stroke-width="8"`)
        o += G(312, 250, 0, kb, `<ellipse cx="0" cy="0" rx="262" ry="212" fill="#fffdf6" stroke="${M.muc}" stroke-width="11"/>` + G(-14, 156, 0, nay((ta - 1.0) / 0.4) * 0.95, meoNgoi(chop(ta, 0.4), 0, 8 * S(ta * 3))))
        o += bong(806, 956, 110, 0.25) + mo(len(ta, 0.25, 0.35), G(806, 952 - 30 * xung(ta, 3.6, 4.0), 0, 1.22, meoNgoi(ta > 3.6 ? 'vui' : chop(ta, 0.4), gx, 8 * S(ta * 3))))
        // Mũi tên cong: từ bong bóng xuống ngay đỉnh đầu mèo thật.
        const u = muot((ta - 2.6) / 0.8)
        if (u > 0.02) {
          const A = [540, 196], B = [800, 190], C_ = [806, 530], tr = (P, Q) => [tron(P[0], Q[0], u), tron(P[1], Q[1], u)]
          const b = tr(A, B), c = tr(b, tr(B, C_)), a = Math.atan2(c[1] - b[1], c[0] - b[0]), dau = (g) => `${f(c[0] - 62 * C(a + g))} ${f(c[1] - 62 * S(a + g))}`
          o += muiTen(`M${A[0]} ${A[1]}Q${f(b[0])} ${f(b[1])} ${f(c[0])} ${f(c[1])}M${dau(0.65)}L${f(c[0])} ${f(c[1])}L${dau(-0.65)}`, sang > 0.5 ? '#e2231a' : '#c9675c', 30)
        }
        o += toe(806, 700, (ta - 3.6) / 0.45, { n: 14, r: 190, d: 46, w: 14, mau: '#e2231a' })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 某: người lạ đen kịt, mặt chỉ có dấu "?", đi ngang qua ================= */
  /* 0.4–4.6 dáng đen từ trái đi vào, mực nhìn theo · 4.6 dừng lại giữa phố · 4.9 dấu "?" nháy đỏ · 5.4 mực nghiêng đầu, không biết là ai. */
  CANH.某 = canh(8, {
    vai: { muc: MUC(814, 'mieng 0 cuoi 1.4 o 4.8 ngang 5.6 o 8') },
    dien: [],
    di: (ta) => tron(-170, 366, kep((ta - 0.4) / 4.2)),
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, X = this.di(ta)
      p.gx = -0.9; p.gy = -0.6
      p.rot += -3 * len(ta, 1.5, 0.6) - 9 * len(ta, 5.4, 0.5); p.dx -= 6 * len(ta, 1.5, 0.6)
      p.dy -= 16 * xung(ta, 1.6, 2.0)
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), di = this.di
      return (ta, the, { hien }) => {
        const h = kep(hien), X = di(ta), sang = nhay(ta, 4.9), buoc = ta > 0.4 && ta < 4.6 ? S((ta - 0.4) * 6.2) : 0
        let s = nen('#d9d2ea') + [[30, 330, 190], [240, 420, 150], [430, 280, 200], [660, 380, 170], [850, 300, 190]].map(([a, b, w], i) => hop(a, b, a + w, 900, 10, '#bfb6da') + [0, 1, 2].map((j) => hop(a + 30, b + 40 + j * 90, a + 70, b + 88 + j * 90, 4, '#f6e7a8') + hop(a + w - 70, b + 40 + j * 90, a + w - 30, b + 88 + j * 90, 4, i % 2 ? '#f6e7a8' : '#a89dc8')).join('')).join('')
        s += hop(-20, 900, 1044, 1044, 0, '#9d94b4') + net('M-20 900H1044', '#7c7397', 12) + net('M40 990h120M300 990h120M560 990h120M820 990h120', '#c4bdd8', 12)
        s += hop(590, 250, 610, 920, 4, '#4d4766') + cham(600, 232, 34, '#f6e7a8', 'stroke="#4d4766" stroke-width="10"')
        sau(mo(h, s))
        const TOI = '#2b3040', VIEN = 'stroke="#fffdf6" stroke-width="9" stroke-linejoin="round"'
        const chan = [-1, 1].map((k) => { const d = `M${k * 36} -190L${f(k * 36 + k * buoc * 70)} ${f(-8 - Math.max(0, k * C((ta - 0.4) * 6.2)) * (buoc ? 30 : 0))}l38 0`; return net(d, '#fffdf6', 62) + net(d, TOI, 46) }).join('')
        let o = bong(X, 958, 150, 0.3)
        o += G(X, 950 - 10 * Math.abs(buoc), 0, 1,
          chan +
          mien('M-70 -400Q0 -430 70 -400L118 -170Q0 -140 -118 -170Z', TOI, VIEN) +
          mien('M-70 -396Q-122 -350 -128 -224Q-108 -206 -92 -226L-60 -336ZM70 -396Q122 -350 128 -224Q108 -206 92 -226L60 -336Z', TOI, VIEN) +
          cham(0, -496, 100, TOI, VIEN) +
          mien('M-68 -568C-66 -650 -40 -668 0 -650C40 -668 66 -650 68 -568Z', TOI, VIEN) + mien('M-128 -572Q0 -604 128 -572Q132 -550 112 -550Q0 -576 -112 -550Q-132 -550 -128 -572Z', TOI, VIEN) +
          G(0, -488, 0, 1 + 0.16 * xung(ta, 4.9, 5.3), so(0, 0, '?', 150, sang > 0.5 ? '#ff4a3d' : '#fffdf6')))
        o += toe(366, 462, (ta - 4.9) / 0.45, { n: 12, r: 140, d: 46, w: 14, mau: '#e2231a' })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 任: thuyền trưởng già trao mũ và bánh lái ================= */
  Object.assign(NHAN_VAT, {
    thuyentruong51i: { ...NHAN_VAT.ong, ten: 'Mực thuyền trưởng già', tuThe: {}, mon: (k) => NHAN_VAT.ong.mon(k).filter((q) => q.lop !== 'cam') },
  })
  const LAI = { x: 468, y: 912, r: 84 }, SAN_T = 934, BUC = 856
  /* 0.6–1.2 ông nhấc mũ · 1.2–2.0 mũ bay sang đầu mực · 2.2–3.1 ông lùi ra, mực bước vào sau bánh lái · 3.3 hai tua nắm lái · 3.9 đứng thẳng nhìn ra biển · 4.3 bánh lái nháy đỏ. */
  CANH.任 = canh(8.4, {
    dat: SAN_T,
    vai: { ong: { ai: 'thuyentruong51i', x: 520, y: SAN_T, lon: 3.3, rieng: 1, them: ['mieng 0 cuoi 2.2 cuoito 3.2 cuoi 8.4'] }, muc: MUC(190, 'mieng 0 cuoi 1.2 o 2.2 cuoi 3.9 ngang 5.4 cuoito 8.4', 3.65, SAN_T) },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, q = the.ong, b = vai.ong.m
      hienVai(q, ta, 8.4)
      const lui = muot((ta - 2.2) / 0.8), toi = muot((ta - 2.4) / 0.8)
      b.x = tron(520, 842, lui); m.x = tron(190, LAI.x, toi); m.y = tron(SAN_T, BUC, kep(toi * 2 - 1)) - 60 * S(PI * kep(toi * 2 - 1))
      q.dy -= 12 * Math.abs(S(ta * 11)) * (lui > 0 && lui < 1 ? 1 : 0); p.dy -= 14 * Math.abs(S(ta * 11)) * (toi > 0 && toi < 1 ? 1 : 0)
      voi(q, b, 'T', b.x - 90, SAN_T - 390, khoang(ta, 0.5, 1.3, 0.2), 0.7)
      voi(q, b, 'T', b.x - 150, SAN_T - 340, khoang(ta, 1.2, 1.9, 0.2))
      voi(q, b, 'T', LAI.x + 140, LAI.y - 110, khoang(ta, 3.0, 4.2, 0.3))
      q.gx = -0.9; q.gy = 0.2; if (ta > 3.3) q.mat = 'vui'
      p.gx = ta < 2.2 ? 0.8 : ta < 3.9 ? 0.2 : 0.9; p.gy = ta < 2.2 ? -0.5 : ta < 3.3 ? 0.4 : -0.5
      p.q += 0.14 * rung(ta, 2.0, 16, 5) - 0.06 * len(ta, 3.9, 0.4)
      if (ta > 3.3) anTay(p)
    },
    dung(x) {
      const Mm = x.vai.muc.m, Mo = x.vai.ong.m, sau = lop(x, x.sau), lai = lop(x), T = [tay2(x), tay2(x)], tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, q = the.ong, sang = nhay(ta, 4.3)
        let s = nen('#bfe4f4') + cham(170, 170, 70, '#ffe07a') + [[330, 130, 1], [780, 210, 0.75]].map(([X, Y, k]) => G(X + 20 * S(ta * 0.5), Y, 0, k, mien('M-90 24Q-120 22-108-4Q-98-24-70-18Q-58-58-14-48Q22-74 50-40Q90-48 96-12Q128-4 112 18Q104 28 84 24Z', '#fffdf6'))).join('')
        s += hop(-20, 520, 1044, 900, 0, '#4a9bd4') + [0, 1, 2].map((i) => net(`M${-60 + ((ta * 30 + i * 40) % 130)} ${590 + i * 70}` + 'q32 -22 65 0t65 0'.repeat(1) + 'm130 0q32 -22 65 0t65 0'.repeat(4), '#bfe4f4', 11)).join('')
        // Mạn tàu và sàn gỗ.
        s += net('M-20 700H1044', '#8a5230', 26) + Array.from({ length: 8 }, (_, i) => hop(30 + i * 140, 700, 58 + i * 140, 870, 6, '#a86c38')).join('')
        s += hop(-20, 862, 1044, 1044, 0, '#d9a15f') + net('M-20 862H1044', '#8a5230', 14) + net('M-20 934H1044M-20 996H1044', '#c58a4c', 8)
        s += hop(LAI.x - 150, BUC, LAI.x + 150, 946, 12, '#b87c42', VT)
        s += hop(LAI.x - 26, LAI.y, LAI.x + 26, 1000, 8, '#7a4a26', VT) + hop(LAI.x - 70, 984, LAI.x + 70, 1012, 8, '#7a4a26', VT)
        sau(mo(h, s))
        // Bánh lái ở trước mực.
        const xoay = 9 * S((ta - 4.2) * 2.2) * len(ta, 4.2, 0.5) * (1 - len(ta, 6.6, 0.8)), { x: X, y: Y, r: R } = LAI
        let w = ''
        for (let i = 0; i < 8; i++) { const g = i * 45; w += G(0, 0, g, 1, net(`M0 0V${-R - 24}`, '#fffdf6', 28) + net(`M0 0V${-R - 24}`, '#a86c38', 16)) }
        w += cham(0, 0, R, 'none', 'stroke="#fffdf6" stroke-width="38"') + cham(0, 0, R, 'none', `stroke="${sang > 0.5 ? '#e2231a' : '#8a5230'}" stroke-width="26"`) + cham(0, 0, 30, '#e0a82e', VT)
        lai(mo(h, G(X, Y, xoay, 1, w)))
        // Hai tua vắt lên hai tay nắm.
        const nam = len(ta, 3.3, 0.35)
        ;[-1, 1].forEach((b, i) => {
          if (ta <= 3.3) return T[i](Mm, p, [0, 0], [0, 0], [0, 0], 0)
          const g = ((b * 72 + xoay) * PI) / 180, dich = Mm.vaoRieng(p, [X + (R + 4) * S(g), Y - (R + 4) * C(g)])
          const C_ = [tron(34 * b, dich[0], nam), tron(-6, dich[1], nam)], B_ = [tron(46 * b, 56 * b, nam), tron(-24, -22, nam)]
          T[i](Mm, p, [22 * b, -28], B_, C_, h)
        })
        // Mũ thuyền trưởng: đầu ông, bay sang đầu mực.
        const mu = DO_THEM.mutau()[0].ve, A = Mo.maTran(q), B = Mm.maTran(p), u = muot((ta - 1.2) / 0.8), nhac = len(ta, 0.6, 0.45)
        const mt = A.map((v, i) => tron(v, B[i], u)); mt[5] += -70 * nhac * (1 - u) - 190 * S(u * PI)
        let o = mo(u >= 1 ? 1 : len(ta, 0.25, 0.35), `<g transform="matrix(${mt.map((n) => n.toFixed(3)).join(' ')})"><g transform="translate(0 -96) scale(0.84) translate(0 96)">${mu}</g></g>`)
        const [hx, hy] = Mm.raSan(p, [0, -108])
        o += toe(hx, hy, (ta - 2.0) / 0.4, { n: 10, r: 120, d: 40, w: 13, mau: '#f2a81a' }) + toe(X, Y, (ta - 4.3) / 0.45, { n: 12, r: R + 60, d: 40, w: 14, mau: '#e2231a', g0: -200, g1: 20 })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 阿: khối chữ 阿 nhảy ra đứng trước thẻ tên mực con ================= */
  const KE_Y = 468
  /** Hình mực con trên thẻ tên. */
  const hinhMucCon = () => mien('M0 -104C22 -84 44 -66 40 -48L30 -46C34 -20 40 -4 44 8H-44C-40 -4 -34 -20 -30 -46L-40 -48C-44 -66 -22 -84 0 -104Z', M.muc) + net('M-34 6q-4 22 -16 26M-12 10q0 22 -4 30M12 10q0 22 4 30M34 6q4 22 16 26', M.muc, 13) +
    cham(-13, -32, 7, M.trang) + cham(13, -32, 7, M.trang) + net('M-9 -14q9 8 18 0', M.trang, 4) + mien('M-30 -72C-30 -104 -12 -116 4 -116C20 -116 32 -102 30 -72C12 -66 -12 -66 -30 -72Z', '#3f7fb8') + mien('M26 -84Q56 -88 60 -70Q44 -66 8 -70Z', '#3f7fb8')
  /* 0.4 bà gọi · 1.2 khối 阿 nhảy ra, 2.2 đứng trước thẻ tên · 2.6 khối 阿 nháy đỏ · 3.0–4.0 mực con chạy vào · 4.0 nhào vào lòng bà. */
  CANH.阿 = canh(8, {
    vai: { muc: { ai: 'ba', x: 250, y: 978, lon: 4.2, them: ['mieng 0 o 0.9 ha 1.5 cuoi 4.0 cuoito 8'] }, con: { ai: 'emtrai', x: 1180, y: 984, lon: 3.0, rieng: 1, them: ['mieng 0 cuoito 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, q = the.con, b = vai.con.m
      hienVai(q, ta, 8, 2.8)
      const u = muot((ta - 2.9) / 1.1)
      b.x = tron(1180, 488, u); b.y = 984 - 60 * xung(ta, 3.6, 4.1)
      q.dy -= 12 * Math.abs(S(ta * 12)) * (u > 0 && u < 1 ? 1 : 0); q.rot += u < 1 ? -10 * S(PI * u) : -8 * len(ta, 4.0, 0.3); q.gx = -0.9; q.gy = -0.3; if (ta > 4.1) q.mat = 'vui'
      p.gx = ta < 2.6 ? 0.8 : 0.9; p.gy = ta < 2.6 ? -0.6 : 0.3
      p.rot += 4 * khoang(ta, 0.4, 1.4, 0.3) + 6 * len(ta, 3.9, 0.3)
      voi(p, m, 'P', 420, 680 + 16 * S(ta * 8), khoang(ta, 0.5, 1.7, 0.25), 0.8)
      const om = len(ta, 3.7, 0.3)
      voi(p, m, 'P', 500, 920, om, 0.8); voi(p, m, 'T', 20, 800, om * 0.8)
      p.q += 0.14 * rung(ta, 4.0, 15, 4.5); if (ta > 4.1) p.mat = 'vui'
      p.dy -= 8 * xung(ta, 5.2, 5.6) + 8 * xung(ta, 5.7, 6.1); q.dy -= 8 * xung(ta, 5.2, 5.6) + 8 * xung(ta, 5.7, 6.1)
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 2.6), p = the.muc
        let s = nen('#f4e1c6') + [0, 1, 2, 3, 4, 5, 6].map((i) => net(`M${60 + i * 160} -20V900`, '#eed3ad', 36)).join('') + san(940, '#c08a55', '#8a5a30')
        s += hop(388, KE_Y, 994, KE_Y + 30, 8, '#a86c38', VT) + net(`M440 ${KE_Y + 32}v56l54 -56M942 ${KE_Y + 32}v56l-54 -56`, '#8a5230', 16)
        sau(mo(h, s))
        let o = ''
        // Thẻ tên có hình mực con, đứng trên kệ.
        o += G(826, KE_Y, 0, nay((ta - 0.4) / 0.45), hop(-124, -270, 124, 0, 18, '#fffdf6', 'stroke="#3f7fb8" stroke-width="13"') + hop(-60, -292, 60, -256, 10, '#3f7fb8') + G(0, -92, 0, 1.2, hinhMucCon()) + net('M-70 -26H70', '#c9deee', 14))
        // Tiếng bà gọi.
        const [mx, my] = m.raSan(p, [34, -54])
        for (let i = 0; i < 3; i++) { const u = (ta - 0.5 - i * 0.25) / 0.7; if (u > 0 && u < 1) o += mo(1 - u, net(`M${f(mx + 30 + u * 90)} ${f(my - 40 - u * 40)}q${f(26 + u * 16)} ${f(30 + u * 18)} 0 ${f(70 + u * 40)}`, '#c0552f', 13)) }
        if (ta > 1.2) {
          const u = kep((ta - 1.2) / 1.0), X = tron(mx + 60, 540, muot(u)), Y = tron(my - 20, KE_Y - 116, u) - 230 * S(u * PI), k = tron(0.3, 1, muot(u * 1.5)), be = xung(ta, 2.2, 2.45)
          const khoi = hop(-108, -108, 108, 108, 30, '#ffe7a8', `stroke="${sang > 0.5 ? '#e2231a' : '#c98a22'}" stroke-width="${sang > 0.5 ? 18 : 12}"`) + chuHan('阿', { x: 0, y: 26, lon: 160, mau: sang > 0.5 ? '#d92d20' : M.muc }) + mat2(0, -66, 30, 17, { gy: 0.3, gx: ta > 3.2 ? 0.6 : 0, kieu: ta > 4.1 ? 'vui' : chop(ta, 1) })
          o += G(X, Y + 16 * be, 360 * muot(u) * (u < 1 ? 1 : 0), k * (1 + 0.08 * be), khoi, k * (1 - 0.1 * be))
          o += toe(540, KE_Y - 116, (ta - 2.2) / 0.4, { n: 10, r: 150, d: 40, w: 13, mau: '#e0a82e' })
        }
        if (ta > 4.0) for (let i = 0; i < 3; i++) { const u = ((ta - 4.0) * 0.6 + i / 3) % 1, X = 420 + i * 54 + 14 * S(u * 7), Y = 700 - u * 130; o += mo(S(PI * u), `<path transform="translate(${f(X)} ${f(Y)}) scale(${r2(0.6 + 0.3 * u)})" d="M0 34C-52 0-44-40-22-40C-8-40 0-28 0-20C0-28 8-40 22-40C44-40 52 0 0 34Z" fill="#e2486a" stroke="#fffdf6" stroke-width="7"/>`) }
        tren(mo(h, o))
      }
    },
  })

  /* ================= 谓: vẹt gọi tên ba lần: táo, chuối, mực ================= */
  const TAO = [512, 790], CHUOI = [790, 790], VET = [806, 388], GOI = [[1.2, 'táo'], [3.0, 'chuối'], [4.8, 'mực']]
  const quaTao = () => mien('M0 -98C30 -122 82 -104 80 -52C78 -10 46 14 24 6Q0 -2 -24 6C-46 14 -78 -10 -80 -52C-82 -104 -30 -122 0 -98Z', '#e2463c', VT) + net('M0 -98q2 -22 16 -34', '#6b4424', 11) + mien('M10 -122q32 -26 52 -4q-22 24 -52 4Z', '#4f9d45') + net('M-52 -66q4 -24 24 -28', '#f7a19a', 11)
  const quaChuoi = () => mien('M-98 -68C-60 -34 20 -30 74 -92L92 -108L104 -94L96 -78C76 2 -48 24 -106 -44Z', '#ffd23f', VT) + net('M-90 -48C-40 -6 40 -10 82 -74', '#d9a516', 8) + net('M92 -106l12 -14M-100 -58l-6 -8', '#6b4424', 13)
  /* Mực trỏ, vẹt gọi: 1.2 táo · 3.0 chuối · 4.8 chỉ mình, "mực" · 5.6 bong bóng "mực" nháy đỏ. */
  CANH.谓 = canh(8.4, {
    vai: { muc: MUC(206, 'mieng 0 cuoi 1.4 o 1.9 cuoi 3.2 o 3.7 cuoi 5.0 cuoito 8.4') },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      voi(p, m, 'P', TAO[0] - 110, TAO[1] - 100, khoang(ta, 0.5, 2.1, 0.25))
      voi(p, m, 'P', 500, 700, khoang(ta, 2.3, 3.9, 0.25))
      const minh = len(ta, 4.2, 0.3)
      if (minh > 0) p.tay.P = phaTay(p.tay.P, { c: [8, -32], k: 0.4, dai: 50, nghi: false }, minh)
      p.dx += 7 * khoang(ta, 2.5, 3.8, 0.3)
      p.gx = ta < 4.2 ? (ta % 1.8 > 1.2 && ta > 1.2 ? 0.8 : 0.9) : 0; p.gy = ta < 1.2 || (ta > 2.3 && ta < 3.0) ? 0.1 : ta < 4.2 ? -0.8 : -0.2
      p.dy -= 16 * xung(ta, 5.0, 5.35) + 12 * xung(ta, 5.4, 5.75); if (ta > 5.0) p.mat = 'vui'
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 5.6), p = the.muc
        let s = nen('#d8efe2') + [[90, 90], [120, 470], [960, 130], [620, 590], [930, 620]].map(([a, b]) => cham(a, b, 16, '#c2e4d2')).join('') + san(950, '#c9a27a', '#9c7650')
        // Giá đậu của vẹt.
        s += hop(908, 462, 936, 960, 8, '#8a5230', VT) + hop(690, 452, 946, 482, 12, '#a86c38', VT)
        s += hop(420, 816, 446, 960, 6, '#7a4a26') + hop(890, 816, 916, 960, 6, '#7a4a26') + hop(390, 790, 946, 832, 12, '#b87c42', VT)
        sau(mo(h, s))
        let noi = 0, chu = -1
        GOI.forEach(([t, ], i) => { if (ta >= t) chu = i; noi = Math.max(noi, khoang(ta, t, t + 0.7, 0.12)) })
        const mo_ = noi * (0.5 + 0.5 * S(ta * 16))
        const vet = mien('M-30 50L-74 168L-30 176L8 66Z', '#2f78b5', VT) + mien('M-62 34C-84 -40 -54 -112 8 -112C68 -112 82 -52 66 4C50 68 -34 88 -62 34Z', '#2fa85a', VT) + mien('M6 -6C54 -4 62 30 38 60C6 76 -30 50 -22 22Q-12 -4 6 -6Z', '#1f7a43', 'stroke="#fffdf6" stroke-width="5"') +
          mien('M-26 -108q-4 -36 14 -48q4 22 16 26q10 -26 30 -26q-10 24 -6 44Z', '#e2402f') +
          mat2(-10, -62, 24, 18, { gx: -0.6, gy: 0.4, kieu: ta > 5.2 ? 'vui' : chop(ta, 0.7) }) + G(-46, -28, -26 * mo_, 1, mien('M4 -6L-30 4Q-34 30 -10 38Q4 26 4 -6Z', '#d9861a', 'stroke="#fffdf6" stroke-width="5"')) + G(-48, -36, 0, 1, mien('M14 -20Q-34 -24 -38 14Q-14 2 16 8Z', '#f2a81a', 'stroke="#fffdf6" stroke-width="5"')) +
          net('M-24 68v14M20 66v16', '#e0a82e', 14)
        let o = mo(len(ta, 0.25, 0.35), G(VET[0], VET[1] - 14 * noi, -4 * noi, 1, vet))
        // Vật được gọi nháy vòng đỏ.
        const vong = (X, Y, t) => { const a = khoang(ta, t - 0.05, t + 1.3, 0.15); return a > 0 ? mo(a, `<ellipse cx="${X}" cy="${Y - 52}" rx="128" ry="92" fill="none" stroke="#e2231a" stroke-width="15"/>`) : '' }
        o += mo(len(ta, 0.25, 0.35), G(TAO[0], TAO[1] - 16 * xung(ta, 1.2, 1.55), 0, 1, quaTao()) + G(CHUOI[0], CHUOI[1] - 16 * xung(ta, 3.0, 3.35), 0, 1, quaChuoi())) + vong(TAO[0], TAO[1], 1.2) + vong(CHUOI[0], CHUOI[1], 3.0)
        const [mx, my] = m.raSan(p, [0, -118])
        o += toe(mx, my + 20, (ta - 4.8) / 0.5, { n: 9, r: 110, d: 44, w: 14, mau: '#e2231a', g0: -200, g1: 20 })
        if (chu >= 0) {
          const [t, c] = GOI[chu], k = nay((ta - t) / 0.35), do_ = chu === 2 && sang > 0.5
          o += bongThoai(392, 250, 390, 230, k, so(0, 0, c, 128, do_ ? '#e2231a' : M.muc), [280, 70])
        }
        tren(mo(h, o))
      }
    },
  })

  /* ================= 无: tẩy sạch cây, nhà, đất, trời; chỉ còn mực và cục tẩy ================= */
  const DUONG = [
    { a: 0.8, b: 2.3, x: 392, d: [[196, 650], [280, 690], [120, 720], [270, 790], [140, 850], [250, 910], [150, 960]] },
    { a: 2.7, b: 4.2, x: 632, d: [[840, 660], [900, 730], [770, 740], [960, 820], [780, 850], [950, 930], [820, 960]] },
  ]
  const noiSuy = (d, u) => { const n = u * (d.length - 1), i = Math.min(d.length - 2, Math.floor(n)), v = n - i; return [tron(d[i][0], d[i + 1][0], v), tron(d[i][1], d[i + 1][1], v)] }
  /** Chót tua khi mực đứng ở mx mà với tới P: cùng phép kẹp với voi(). */
  const toiDuoc = (mx, [X, Y]) => { const s = X >= mx ? 1 : -1, vx = mx + 21 * 3.65 * s, vy = 978 - 25 * 3.65, dx = X - vx, dy = Y - vy, d = Math.hypot(dx, dy) || 1, z = Math.min(1, (58 * 3.65) / d); return [vx + dx * z, vy + dy * z] }
  /* 0.8–2.3 tẩy cây · 2.7–4.2 tẩy nhà · 4.5–5.3 tẩy mặt đất · 5.5–6.4 vung một vòng tẩy cả trời · 6.6–8.6 khung trống, chỉ còn mực và cục tẩy, đứng yên. */
  CANH.无 = canh(9, {
    vai: { muc: MUC(512, 'mieng 0 cuoi 0.8 ngang 4.4 cuoi 5.4 o 6.5 cuoi 9') },
    mx: (ta) => (ta < 2.3 ? tron(512, 392, muot((ta - 0.3) / 0.5)) : ta < 4.2 ? tron(392, 632, muot((ta - 2.3) / 0.4)) : tron(632, 512, muot((ta - 4.2) / 0.35))),
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      m.x = this.mx(ta)
      p.dy -= 26 * xung(ta, 0.3, 0.8) + 30 * xung(ta, 2.3, 2.7) + 18 * xung(ta, 4.2, 4.55)
      for (const { a, b, d } of DUONG) {
        const v = khoang(ta, a - 0.15, b + 0.15, 0.15); if (v <= 0) continue
        const u = kep((ta - a) / (b - a)), [X, Y] = noiSuy(d, u), t = X >= m.x ? 'P' : 'T'
        voi(p, m, t, X, Y, v); p.gx = X >= m.x ? 0.9 : -0.9; p.gy = 0.1; p.rot += (X >= m.x ? 5 : -5) * v
      }
      const dat = khoang(ta, 4.4, 5.4, 0.15)
      if (dat > 0) { voi(p, m, 'P', 640 + 70 * S(ta * 14), 960, dat); p.gx = 0.6; p.gy = 1; p.q += 0.1 * dat }
      if (ta > 5.4 && ta < 6.5) {
        const g = -0.6 + muot((ta - 5.5) / 0.9) * PI * 2
        p.tay.P = phaTay(p.tay.P, { c: [52 + 16 * C(g), -64 - 34 * S(g)], k: 0.4, dai: 62, nghi: false }, len(ta, 5.4, 0.15))
        p.dy -= 40 * xung(ta, 5.5, 6.4); p.rot += 10 * S((ta - 5.5) * 7) * khoang(ta, 5.5, 6.4, 0.2); p.mat = 'vui'
      }
      if (ta > 6.4) { voi(p, m, 'P', 716, 780, len(ta, 6.4, 0.3), 0.7); p.gx = ta < 7.3 ? -0.8 : ta < 8 ? 0.8 : 0; p.gy = 0 }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), ma = maId('tay'), mxT = this.mx, m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc
        let canhVat = nen('#bfe4f4') + cham(860, 150, 76, '#ffe07a', 'stroke="#fffdf6" stroke-width="8"') + [[200, 150, 1.1], [540, 280, 0.8]].map(([X, Y, k]) => G(X, Y, 0, k, mien('M-90 24Q-120 22-108-4Q-98-24-70-18Q-58-58-14-48Q22-74 50-40Q90-48 96-12Q128-4 112 18Q104 28 84 24Z', '#fffdf6'))).join('')
        canhVat += hop(-20, 930, 1044, 1044, 0, '#8fb865') + net('M-20 930H1044', '#6f9648', 14)
        // Cây bên trái, nhà bên phải.
        canhVat += hop(166, 760, 214, 950, 8, '#8a5a30', VT) + [[190, 690, 92], [118, 750, 66], [262, 750, 66]].map(([X, Y, r]) => cham(X, Y, r, '#4f9d45', 'stroke="#fffdf6" stroke-width="7"')).join('') + cham(190, 720, 64, '#4f9d45')
        canhVat += hop(754, 752, 946, 944, 6, '#f2c078', VT) + mien('M726 764L850 648L974 764Z', '#d8473c', VT) + hop(822, 846, 878, 944, 6, '#8a5230') + hop(772, 786, 814, 828, 4, '#bfe4f4', VT) + hop(886, 786, 928, 828, 4, '#bfe4f4', VT)
        // Vệt tẩy: phần đã tẩy thành giấy trắng.
        let vet = ''
        for (const { a, b, d } of DUONG) {
          if (ta <= a) continue
          const den = Math.min(ta, b), pts = []
          for (let t = a; t < den + 0.04; t += 0.04) { const tt = Math.min(t, den); pts.push(toiDuoc(mxT(tt), noiSuy(d, kep((tt - a) / (b - a))))) }
          vet += `<path d="M${pts.map((P) => `${f(P[0])} ${f(P[1])}`).join('L')}l0.1 0" fill="none" stroke="#000" stroke-width="230" stroke-linecap="round" stroke-linejoin="round"/>`
          if (ta > b) vet += b < 2.5 ? hop(-20, 540, 330, 940, 60, '#000') : hop(690, 600, 1044, 940, 60, '#000')
        }
        const d_ = muot((ta - 4.5) / 0.8)
        if (d_ > 0) vet += `<rect x="${f(512 - 560 * d_)}" y="880" width="${f(1120 * d_)}" height="170" fill="#000"/>`
        const tr = muot((ta - 5.5) / 0.95)
        if (tr > 0) vet += cham(512, 700, f(1100 * tr), '#000')
        const s = nen('#fffaf0') + (ta > 6.5 ? '' : vet ? `<mask id="${ma}" maskUnits="userSpaceOnUse" x="-20" y="-20" width="1064" height="1064"><rect x="-20" y="-20" width="1064" height="1064" fill="#fff"/>${vet}</mask><g mask="url(#${ma})">${canhVat}</g>` : canhVat)
        sau(mo(h, s))
        const t = p.gx < 0 && ((ta > 0.65 && ta < 2.45)) ? 'T' : 'P', [X, Y] = m.raSan(p, p.tay[t].c)
        const lac = (ta > 0.8 && ta < 5.3 ? 16 * S(ta * 18) : 0) + (ta > 6.4 ? -18 : 0)
        const cuc = hop(-58, -34, 58, 34, 14, '#f08aa0', VT) + hop(-6, -34, 58, 34, 8, '#3f7fb8') + net('M-6 -30V30', '#fffdf6', 9)
        let o = mo(len(ta, 0.25, 0.3), G(X, Y, lac, 1, cuc))
        // Vụn tẩy.
        if (ta > 0.8 && ta < 5.3) for (let i = 0; i < 6; i++) { const u = (ta * 2.2 + i / 6) % 1; o += mo(1 - u, cham(f(X + (i - 2.5) * 26 * (0.4 + u)), f(Y + 20 + 70 * u), 8, '#e2738a')) }
        tren(mo(h, o))
      }
    },
  })

  /* ================= 则: búa, kéo, giấy và ba mũi tên thành một vòng ================= */
  const TAM = [512, 316], RV = 204, CHO = [-90, 30, 150].map((g) => [TAM[0] + RV * C((g * PI) / 180), TAM[1] + RV * S((g * PI) / 180)])
  const bua = (kieu) => net('M0 20V94', '#fffdf6', 46) + net('M0 20V94', '#b97f4c', 32) + mien(goc([[-92, -62, 16], [70, -62, 16], [98, -38, 8], [98, 12, 8], [70, 36, 16], [-92, 36, 16]]), '#8d95a1', VT) + net('M-62 -50V24', '#c3c9d1', 14) + mat2(16, -18, 29, 19, { gy: 0.4, kieu }) + net('M2 16q14 10 28 0', M.muc, 7)
  const keo = (mo_, kieu) => {
    const nua = (s) => G(0, 6, s * mo_, 1, mien(`M${s * 8} 10L${-s * 34} -100Q${-s * 40} -108 ${-s * 26} -96L${s * 26} 0Z`, '#c3c9d1', VT) + net(`M${s * 4} 4L${s * 36} 46`, '#d9542b', 24) + cham(s * 50, 64, 40, '#d9542b', 'stroke="#fffdf6" stroke-width="7"'))
    return nua(-1) + nua(1) + cham(0, 6, 11, '#5e6773') + [-1, 1].map((s) => G(0, 6, s * mo_, 1, mat2(s * 50, 64, 0, 24, { gy: -0.3, kieu }))).join('')
  }
  const giay = (quan, kieu) => mien('M-76 -92H44L76 -60V92H-76Z', '#fffdf6', 'stroke="#3f7fb8" stroke-width="10" stroke-linejoin="round"') + mien('M44 -92V-60H76Z', '#bfe0ee') + net('M-50 -62H18M-50 48H50M-50 70H28', '#bcd3e0', 9) + mat2(0, -18, 29, 19, { gy: 0.3, kieu }) + net(`M-14 14q14 ${quan ? 16 : 11} 28 0`, M.muc, 7)
  /* 0.3 ba đồ vật hiện · 1.2 búa đập kéo, mũi tên 1 · 2.4 kéo cắt giấy, mũi tên 2 · 3.6 giấy bọc búa, mũi tên 3 · 4.9 cả vòng nháy đỏ. */
  CANH.则 = canh(8, {
    vai: { muc: MUC(512, 'mieng 0 cuoi 1.4 o 2.0 cuoi 2.6 o 3.2 cuoi 3.8 o 4.4 cuoi 4.9 cuoito 8') },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, buoc = ta < 2.4 ? 1 : ta < 3.6 ? 2 : 0
      if (ta > 1.0 && ta < 4.8) { const X = CHO[buoc][0]; p.gx = kep((X - 512) / 160, -1, 1); p.gy = -1; const t = buoc === 2 ? 'T' : 'P'; const u = khoang(ta, buoc === 1 ? 1.1 : buoc === 2 ? 2.4 : 3.6, buoc === 1 ? 2.3 : buoc === 2 ? 3.5 : 4.8, 0.25); p.tay[t] = phaTay(p.tay[t], { c: [(t === 'P' ? 1 : -1) * 54, -72], k: 0.5, dai: 62, nghi: false }, u) }
      p.dy -= 12 * (xung(ta, 1.6, 1.9) + xung(ta, 2.8, 3.1) + xung(ta, 4.0, 4.3))
      if (ta > 4.9) { p.mat = 'vui'; haiTua(p, len(ta, 5.0, 0.3), -56); p.dy -= 16 * xung(ta, 5.0, 5.35) }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x)
      return (ta, the, { hien }) => {
        const h = kep(hien), sang = nhay(ta, 4.9)
        let s = nen('#cfe3d8') + san(950, '#c08a55', '#8a5a30')
        s += hop(128, -2 + 14, 896, 560, 36, '#fdf3d8', 'stroke="#a86c38" stroke-width="18"') + [[168, 50], [856, 50], [168, 524], [856, 524]].map(([a, b]) => cham(a, b, 13, '#d9542b')).join('')
        sau(mo(h, s))
        let o = ''
        // Ba mũi tên cung tròn đều nhau.
        ;[[1.5, -90], [2.7, 30], [3.9, 150]].forEach(([t, g]) => {
          const u = muot((ta - t) / 0.6); if (u <= 0.02) return
          const a0 = g + 33, a1 = a0 + 54 * u, P = (a) => `${f(TAM[0] + RV * C((a * PI) / 180))} ${f(TAM[1] + RV * S((a * PI) / 180))}`
          const d = ((a1 + 90) * PI) / 180, Q = [TAM[0] + RV * C((a1 * PI) / 180), TAM[1] + RV * S((a1 * PI) / 180)], dau = (l) => `${f(Q[0] - 40 * C(d + l))} ${f(Q[1] - 40 * S(d + l))}`
          o += muiTen(`M${P(a0)}A${RV} ${RV} 0 0 1 ${P(a1)}M${dau(0.75)}L${f(Q[0])} ${f(Q[1])}L${dau(-0.75)}`, sang > 0.5 ? '#e2231a' : '#31414f', 22)
        })
        const hien3 = (i) => nay((ta - 0.3 - i * 0.2) / 0.4), ve = (i, dx, dy, g, s) => G(CHO[i][0] + dx, CHO[i][1] + dy - 6 * S(ta * 2.4 + i * 2), g, hien3(i), s)
        // 1: búa đập kéo.
        const d1 = xung(ta, 1.0, 1.9), trung = ta > 1.4 && ta < 2.3
        // 2: kéo cắt giấy.
        const d2 = xung(ta, 2.2, 3.1), cat = ta > 2.2 && ta < 3.1 ? 16 + 16 * S(ta * 18) : 18
        // 3: giấy trùm búa.
        const d3 = khoang(ta, 3.4, 4.6, 0.35)
        const K0 = ve(0, 92 * d1, 120 * d1, 58 * d1, bua(d3 > 0.5 ? 'nham' : ta > 4.9 ? 'vui' : chop(ta, 0)))
        const K1 = ve(1, -100 * d2 + 16 * rung(ta, 1.45, 30, 5), 16 * d2, -48 * d2, keo(cat, trung ? 'nham' : ta > 4.9 ? 'vui' : chop(ta, 0.9)))
        const K2 = ve(2, (CHO[0][0] - CHO[2][0]) * d3, (CHO[0][1] - CHO[2][1]) * d3 - 10 * d3, -8 * d3, giay(d3 > 0.5, ta > 2.6 && ta < 3.2 ? 'nham' : ta > 4.9 ? 'vui' : chop(ta, 1.7)))
        o += K0 + K1 + K2
        o += toe(CHO[1][0] - 20, CHO[1][1] - 70, (ta - 1.4) / 0.35, { n: 8, r: 50, d: 36, w: 13, mau: '#f2a81a' })
        o += toe(CHO[2][0] + 60, CHO[2][1] - 20, (ta - 2.65) / 0.35, { n: 8, r: 60, d: 36, w: 13, mau: '#f2a81a' })
        o += toe(TAM[0], TAM[1], (ta - 4.9) / 0.5, { n: 16, r: 110, d: 50, w: 14, mau: '#e2231a' })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 尔: xếp quạt, chĩa thẳng vào mực đối diện ================= */
  const buiToc = () => mien('M-12 -108C-18 -134 18 -134 12 -108Z', M.muc, 'stroke="#fffdf6" stroke-width="2.4" paint-order="stroke"') + vach('M-13 -111Q0 -106 13 -111', '#c4483c', 5) + vach('M11-111q14 2 18 16M9-112q18-6 26 4', '#c4483c', 3.4)
  const aoXua = (mau, co) => mien('M-28-38Q0-28 28-38L33-6Q0 4-33-6Z', mau, 'stroke="#fffdf6" stroke-width="2.4" stroke-linejoin="round"') + vach('M-20-35L4-17M20-35L-4-21', co, 4) + vach('M-31-16Q0-6 31-16', '#e0a82e', 4.4)
  /* 0.5 phe phẩy quạt · 2.0–2.6 xếp quạt "xoạch" · 2.8–3.3 chĩa đầu quạt vào bạn đối diện · 3.3 bạn sáng lên, mũi tên nháy đỏ, bạn tự chỉ mình ngơ ngác. */
  CANH.尔 = canh(8, {
    vai: { muc: MUC(250, 'mieng 0 cuoi 2.0 ngang 3.4 cuoi 8'), ban: { ...MUC(808, '', 3.3), rieng: 1, them: ['mieng 0 cuoi 3.3 o 5.0 ngang 5.8 o 8'] } },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, q = the.ban, b = vai.ban.m
      hienVai(q, ta, 8)
      const chia = muot((ta - 2.8) / 0.45), phe = (1 - chia) * khoang(ta, 0.4, 2.0, 0.25)
      p.tay.P = phaTay(p.tay.P, { c: [tron(60, 62, chia), tron(-34 + 5 * S(ta * 10) * phe, -44, chia)], k: 0.35, dai: 62, nghi: false }, len(ta, 0.2, 0.3))
      p.gx = 0.9; p.gy = chia > 0.5 ? 0 : -0.2; p.rot += 6 * chia - 8 * xung(ta, 2.75, 3.05); p.dx += 8 * chia
      q.gx = -0.9; q.gy = 0
      q.dy -= 30 * xung(ta, 3.35, 3.75); q.q += 0.14 * xung(ta, 3.7, 3.95); q.rot += 6 * len(ta, 3.35, 0.2) * (1 - len(ta, 4.2, 0.4))
      const tu = len(ta, 4.6, 0.35)
      if (tu > 0) q.tay.T = phaTay(q.tay.T, { c: [-6, -22], k: 1, dai: 62, nghi: false }, tu)
    },
    dung(x) {
      const sau = lop(x, x.sau), nen_ = truocVaiPhu(x), ao_ = lop(x), tren = lop(x), Mm = x.vai.muc.m, Mb = x.vai.ban.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, q = the.ban, sang = nhay(ta, 3.3)
        let s = nen('#f6e8cf') + cham(820, 180, 92, '#f2b857') + mien('M-20 760L190 430L330 640L520 360L720 650L850 520L1044 740V900H-20Z', '#a9c4bc') + mien('M-20 820L150 640L330 790L560 600L800 800L940 690L1044 780V960H-20Z', '#7ea89c')
        s += san(930, '#cfa56f', '#a37a48')
        for (const [X, c] of [[46, 1], [106, 0.85], [976, 0.9]]) s += net(`M${X} 960V${f(960 - 560 * c)}`, '#4f8a3c', 26) + [1, 2, 3].map((i) => net(`M${X - 16} ${f(960 - i * 150 * c)}h32`, '#fffdf6', 7)).join('') + mien(`M${X} ${f(960 - 540 * c)}q60 -24 84 14q-52 16 -84 -14ZM${X} ${f(960 - 450 * c)}q-60 -24 -84 14q52 16 84 -14Z`, '#4f8a3c')
        sau(mo(h, s))
        // Người bị chỉ sáng lên.
        const [bx, by] = Mb.raSan(q, [0, -56]), k = nay((ta - 3.3) / 0.4)
        nen_(mo(h, k > 0.01 ? G(bx, by, ta * 14, k, Array.from({ length: 14 }, (_, i) => G(0, 0, i * (360 / 14), 1, mien('M-20 -154L0 -204L20 -154Z', '#ffcf3d'))).join('')) + G(bx, by, 0, k, cham(0, 0, 162, '#ffe48a', `stroke="${sang > 0.5 ? '#e2231a' : '#ffcf3d'}" stroke-width="20"`)) : ''))
        ao_(mo(h, theo(Mm, p, aoXua('#2f5f8f', '#fffdf6') + buiToc())))
        const [X, Y] = Mm.raSan(p, p.tay.P.c), chia = muot((ta - 2.8) / 0.45), dong = muot((ta - 2.0) / 0.45)
        const xoe = tron(70, 4, dong), huong = tron(38 + 8 * S(ta * 10) * (1 - dong), 90, chia), R = tron(150, 208, chia)
        const P = (g, r) => `${f(r * S((g * PI) / 180))} ${f(-r * C((g * PI) / 180))}`
        let quat = mien(`M0 0L${P(-xoe, R)}A${R} ${R} 0 0 1 ${P(xoe, R)}Z`, '#fffdf6', 'stroke="#7a4a26" stroke-width="10" stroke-linejoin="round"')
        for (let i = -3; i <= 3; i++) quat += net(`M0 0L${P((xoe * i) / 3.3, R - 14)}`, '#c98a55', 7)
        if (xoe > 20) quat += net(`M${P(-xoe * 0.8, R * 0.72)}A${f(R * 0.72)} ${f(R * 0.72)} 0 0 1 ${P(xoe * 0.8, R * 0.72)}`, '#c4483c', 18)
        else quat = net(`M0 0V${-R}`, '#fffdf6', 40) + net(`M0 0V${-R}`, '#7a4a26', 26) + net(`M0 ${-R * 0.62}V${-R + 8}`, '#fffdf6', 12)
        let o = mo(len(ta, 0.25, 0.3), G(X, Y, huong, 1, quat + cham(0, 0, 13, '#e0a82e')))
        o += toe(X, Y - 60, (ta - 2.45) / 0.35, { n: 6, r: 50, d: 40, w: 12, mau: '#7a4a26', g0: -150, g1: -30 })
        if (ta > 3.3) {
          const u = muot((ta - 3.3) / 0.35), a = 520, b = a + 150 * u
          o += mo(u, muiTen(`M${a} 596H${f(b)}M${f(b - 42)} 562L${f(b)} 596L${f(b - 42)} 630`, sang > 0.5 ? '#e2231a' : '#c9675c', 30))
        }
        o += toe(bx, by, (ta - 3.3) / 0.5, { n: 16, r: 160, d: 50, w: 14, mau: '#e2231a' })
        tren(mo(h, o))
      }
    },
  })

  /* ================= 奈: mèo ngủ trên bàn phím, mực đành buông tua ================= */
  const MAT_BAN = 816
  /* 0.5–1.6 mực định gõ · 1.6–2.4 mèo nhảy lên bàn phím, cuộn ngủ · 2.8–3.9 mực khều, mèo vẫn ngủ · 4.3 buông xoè hai tua, nhún thân, nét đỏ nháy. */
  CANH.奈 = canh(8, {
    vai: { muc: MUC(232, 'mieng 0 cuoi 1.7 o 2.8 ngang 8') },
    dien: [],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      voi(p, m, 'P', 450, MAT_BAN - 34 + 22 * Math.abs(S(ta * 13)), khoang(ta, 0.6, 1.7, 0.2))
      voi(p, m, 'P', 452 + 14 * S(ta * 9), 764, khoang(ta, 2.8, 3.9, 0.25))
      p.gx = 0.9; p.gy = ta < 1.6 ? -0.3 : ta < 2.3 ? -0.8 : 0.2
      p.dy -= 26 * xung(ta, 1.8, 2.2)
      if (ta > 4.3) {
        const u = len(ta, 4.3, 0.35)
        haiTua(p, u, -48, 50)
        p.q += 0.15 * u - 0.12 * (xung(ta, 4.7, 5.2) + xung(ta, 5.5, 6.0)); p.dy -= 16 * (xung(ta, 4.7, 5.2) + xung(ta, 5.5, 6.0))
        p.gx = 0; p.gy = 0.1; p.mat = 'ngu'; if (ta > 6.3) p.mat = 'cham'; p.rot += -7 * u
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, sang = nhay(ta, 4.4)
        let s = nen('#d9e4f4') + [0, 1, 2, 3, 4, 5].map((i) => net(`M${90 + i * 180} -20V600`, '#cbd9ee', 40)).join('') + san(950, '#c9a27a', '#9c7650')
        s += hop(90, 110, 330, 330, 14, '#bfe4f4', 'stroke="#fffdf6" stroke-width="18"') + net('M210 118V322M98 220H322', '#fffdf6', 12)
        s += hop(410, MAT_BAN + 20, 444, 962, 6, '#7a4a26') + hop(950, MAT_BAN + 20, 984, 962, 6, '#7a4a26') + hop(380, MAT_BAN, 1014, MAT_BAN + 44, 12, '#b87c42', VT)
        // Màn hình đang chờ gõ.
        s += hop(716, 700, 764, MAT_BAN, 6, '#5e6773') + hop(668, MAT_BAN - 22, 812, MAT_BAN, 8, '#5e6773', VT) + hop(528, 350, 952, 710, 24, '#31414f', VT) + hop(556, 378, 924, 682, 8, '#fffdf6')
        s += net('M590 430H830M590 482H880M590 534H720', '#bcd3e0', 17) + ((ta * 1.8) % 1 < 0.6 ? net('M752 512V556', M.muc, 12) : '')
        // Bàn phím.
        s += hop(470, MAT_BAN - 40, 830, MAT_BAN + 2, 12, '#98a2ad', VT) + Array.from({ length: 11 }, (_, i) => hop(486 + i * 31, MAT_BAN - 30, 508 + i * 31, MAT_BAN - 14, 4, '#fffdf6')).join('')
        sau(mo(h, s))
        const u = kep((ta - 1.6) / 0.7), X = tron(930, 646, muot(u)), Y = tron(940, MAT_BAN - 30, u) - 300 * S(u * PI), tho = ta > 2.3 ? 8 * S((ta - 2.3) * 2.8) : 0
        let o = ''
        if (u < 1) o += mo(len(ta, 1.45, 0.2), G(X, Y, -14 * S(u * PI), 0.72, meoNgoi('tron', -0.8, 14)))
        else o += G(646, MAT_BAN - 24, 0, 1 + 0.02 * S(ta * 2.8), meoNgu(tho), 1 + 0.12 * rung(ta, 2.3, 16, 5) * -1)
        if (ta > 2.6) for (let i = 0; i < 3; i++) { const v = ((ta - 2.6) * 0.5 + i / 3) % 1, a = 14 + 18 * v, ZX = 520 - 40 * v, ZY = 640 - 190 * v, d = `M${f(ZX - a)} ${f(ZY - a)}H${f(ZX + a)}L${f(ZX - a)} ${f(ZY + a)}H${f(ZX + a)}`; o += mo(S(PI * v), net(d, '#fffdf6', 22) + net(d, '#3f5f9f', 11)) }
        if (sang > 0) for (const s_ of [-1, 1]) { const [vx, vy] = m.raSan(p, [s_ * 34, -100]); o += mo(sang, net([0, 1, 2].map((i) => `M${f(vx + s_ * (4 + i * 4))} ${f(vy - 46 + i * 34)}l${s_ * 34} ${-16 + i * 12}`).join(''), '#e2231a', 13)) }
        tren(mo(h, o))
      }
    },
  })

  /* ================= 得: gắp trượt, trượt, trúng; ôm gấu nhảy ================= */
  const gauBong = (kieu) => [[-42, -154], [42, -154]].map(([a, b]) => cham(a, b, 28, '#b97f4c', 'stroke="#fffdf6" stroke-width="6"') + cham(a, b, 13, '#e3b98c')).join('') +
    `<ellipse cx="0" cy="-44" rx="54" ry="54" fill="#b97f4c" stroke="#fffdf6" stroke-width="6"/>` + [[-52, -58], [52, -58], [-34, -4], [34, -4]].map(([a, b]) => cham(a, b, 22, '#b97f4c', 'stroke="#fffdf6" stroke-width="5"')).join('') + `<ellipse cx="0" cy="-38" rx="28" ry="32" fill="#e3b98c"/>` +
    cham(0, -114, 58, '#b97f4c', 'stroke="#fffdf6" stroke-width="6"') + `<ellipse cx="0" cy="-94" rx="27" ry="20" fill="#e3b98c"/>` + mien('M-10 -104H10L0 -94Z', M.muc) + net('M-10 -86q10 8 20 0', M.muc, 5) + mat2(0, -124, 22, 14, { kieu })
  const O_X = 494, DO_Y = 596, TREO = 190
  /* 0.6–2.0 gắp lần 1: trượt · 2.1–3.5 lần 2: nhấc lên rồi tuột · 3.7–5.2 lần 3: gắp trúng, thả vào ô · 5.6 mực ôm gấu nhảy, dấu ✓ nháy đỏ. */
  CANH.得 = canh(8.6, {
    vai: { muc: MUC(214, 'mieng 0 cuoi 1.6 o 2.2 ngang 3.1 o 3.4 ngang 3.7 cuoi 4.8 o 5.4 cuoito 8.6') },
    dien: [],
    /** Móc kẹp: [x, y, độ mở]. */
    moc(t) {
      const K = [[0, 640, TREO, 1], [0.6, 640, TREO, 1], [1.05, 770, TREO, 1], [1.45, 770, 456, 1], [1.65, 770, 456, 0.2], [2.0, 770, TREO, 0.2], [2.45, 690, TREO, 1], [2.75, 690, 456, 1], [2.95, 690, 456, 0.15], [3.25, 690, 320, 0.15], [3.45, 690, 250, 0.9], [3.85, 710, TREO, 1], [4.15, 700, 456, 1], [4.35, 700, 456, 0.1], [4.7, 700, TREO, 0.1], [5.05, O_X, TREO, 0.1], [5.2, O_X, TREO, 1], [9, O_X, TREO, 1]]
      let i = 1; while (i < K.length - 1 && t > K[i][0]) i++
      const A = K[i - 1], B = K[i], u = muot((t - A[0]) / (B[0] - A[0]))
      return [tron(A[1], B[1], u), tron(A[2], B[2], u), tron(A[3], B[3], u)]
    },
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m
      voi(p, m, 'P', 420 + 24 * S(ta * 7) * (ta > 0.6 && ta < 5 ? 1 : 0), 728, khoang(ta, 0.4, 5.3, 0.25), 0.8)
      p.gx = 0.9; p.gy = ta < 5.0 ? -0.8 : 0.4
      p.q += 0.14 * (khoang(ta, 1.8, 2.3, 0.2) + khoang(ta, 3.3, 3.8, 0.2)); if ((ta > 1.8 && ta < 2.3) || (ta > 3.3 && ta < 3.8)) p.mat = 'chat'
      p.dy -= 16 * xung(ta, 4.35, 4.65)
      if (ta > 5.5) {
        const u = len(ta, 5.5, 0.3)
        p.tay.P = phaTay(p.tay.P, { c: [36, -112], k: 0.75, nghi: false }, u); p.tay.T = phaTay(p.tay.T, { c: [-36, -112], k: 0.75, nghi: false }, u)
        p.mat = 'vui'; p.gx = 0; p.gy = 0; p.dy -= 34 * (xung(ta, 6.1, 6.6) + xung(ta, 6.7, 7.2)); p.rot += 6 * S((ta - 5.9) * 6) * khoang(ta, 5.9, 7.2, 0.25)
      }
    },
    dung(x) {
      const sau = lop(x, x.sau), tren = lop(x), mocT = this.moc, m = x.vai.muc.m
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, sang = nhay(ta, 5.6), [mx, my, ho] = mocT(ta)
        let s = nen('#fbe0ea') + [[90, 110], [250, 300], [80, 440], [300, 90]].map(([a, b]) => cham(a, b, 18, '#f6cbd9')).join('') + san(950, '#c9a27a', '#9c7650')
        // Máy gắp thú.
        s += hop(396, 24, 978, 962, 34, '#3f7fb8', VT) + hop(436, 152, 938, 620, 14, '#dff2fb', 'stroke="#fffdf6" stroke-width="10"')
        s += hop(436, 40, 938, 136, 20, '#f7c948', VT)
        s += hop(436, 172, 938, 188, 4, '#8d95a1')
        // Ô lấy gấu.
        s += hop(O_X - 62, DO_Y, O_X + 62, DO_Y + 24, 6, '#2b5578') + hop(440, 764, 600, 912, 22, '#1f3f5c', VT) + net('M456 782H584', '#5a86ad', 14)
        s += hop(640, 678, 930, 910, 18, '#35699a') + net('M680 740H890M680 800H890M680 860H890', '#5a96c8', 12)
        // Cần điều khiển.
        const nghieng = ta > 0.6 && ta < 5 ? 18 * S(ta * 7) : 0
        s += hop(380, 712, 470, 752, 12, '#2b5578', VT) + G(424, 716, nghieng, 1, net('M0 0V-52', '#c3c9d1', 17) + cham(0, -62, 25, '#e2463c', 'stroke="#fffdf6" stroke-width="6"'))
        sau(mo(h, s))
        let o = ''
        // Đống thú dưới đáy.
        o += [[566, 618, 34, '#8fd08a'], [632, 624, 40, '#ffb0c0'], [860, 620, 42, '#a9a0e0'], [912, 626, 30, '#8fd08a']].map(([a, b, r, c]) => cham(a, b - r * 0.6, r, c, 'stroke="#fffdf6" stroke-width="6"') + mat2(a, b - r * 0.75, 13, 10, { kieu: chop(ta, a) })).join('')
        // Gấu đang được gắp.
        let gx = 752, gy = 614, gg = 0
        if (ta > 1.65 && ta < 2.2) gg = 9 * rung(ta, 1.65, 18, 4)
        if (ta > 2.95 && ta < 3.35) { gx = tron(752, mx, len(ta, 2.95, 0.2)); gy = my + 158 + 0 }
        if (ta >= 3.35 && ta < 4.35) { const u = kep((ta - 3.35) / 0.3); gx = tron(690, 700, u); gy = tron(mocT(3.35)[1] + 158, 614, u * u); gg = 14 * rung(ta, 3.65, 18, 4) }
        if (ta >= 4.35 && ta < 5.2) { gx = tron(700, mx, len(ta, 4.35, 0.15)); gy = Math.min(614, my + 158) }
        const roi = kep((ta - 5.2) / 0.3)
        if (ta >= 5.2 && ta < 5.55) { gx = O_X; gy = tron(TREO + 158, DO_Y + 120, roi * roi) }
        if (ta < 5.55) o += G(gx, gy, gg, 0.9, gauBong(ta > 2.95 && ta < 3.35 ? 'vui' : chop(ta, 0.6)))
        // Móc kẹp.
        o += net(`M${f(mx)} 180V${f(my - 30)}`, '#5e6773', 9) + hop(mx - 34, my - 36, mx + 34, my - 6, 8, '#8d95a1', VT)
        const rong = 20 + 62 * ho
        for (const k of [-1, 1]) { const d = `M${f(mx + k * 20)} ${f(my - 10)}Q${f(mx + k * (rong + 24))} ${f(my + 16)} ${f(mx + k * rong)} ${f(my + 66)}l${-k * 18} 14`; o += net(d, '#fffdf6', 24) + net(d, '#5e6773', 13) }
        // Kính mặt trước và vạch bóng.
        o += net('M466 210L528 148M466 270L580 156', '#fffdf6', 9)
        // Gấu rơi ra ô, rồi về tay mực.
        if (ta >= 5.55) {
          const u = muot((ta - 5.55) / 0.45), [bx, by] = m.raSan(p, [0, -114]), X = tron(520, bx, u), Y = tron(904, by, u) - 60 * S(u * PI)
          if (sang > 0) o += mo(sang, G(X, Y - 100, 0, 1, `<ellipse cx="0" cy="0" rx="124" ry="128" fill="none" stroke="#e2231a" stroke-width="14"/>`))
          o += G(X, Y, 8 * S(ta * 6) * khoang(ta, 5.9, 7.2, 0.2), tron(0.8, 1.15, u), gauBong('vui'))
        }
        // Ba đèn: ✗ ✗ ✓.
        ;[[1.8, 560], [3.45, 686], [5.35, 812]].forEach(([t, X], i) => {
          o += cham(X, 88, 38, '#fffdf6', 'stroke="#c98a22" stroke-width="7"')
          if (ta > t) o += G(X, 88, 0, nay((ta - t) / 0.35), i < 2 ? gach(0, 0, 18, '#8d95a1') : tich(0, 0, 25, '#e2231a'))
        })
        o += toe(812, 88, (ta - 5.35) / 0.45, { n: 10, r: 46, d: 30, w: 11, mau: '#e2231a' }) + toe(214, 640, (ta - 6.0) / 0.5, { n: 12, r: 200, d: 50, w: 14, mau: '#f2a81a', g0: -200, g1: 20 })
        tren(mo(h, o))
      }
    },
  })
}
