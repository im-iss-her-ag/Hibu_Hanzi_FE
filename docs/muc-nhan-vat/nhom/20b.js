/* 20 (phần sau). VỊ TRÍ: 内中央间边旁底顶末这那哪.
   Phần cần chỉ thì nháy đỏ từ giây 1.15; lúc ấy không thứ gì khác trong cảnh màu đỏ son (nhà và táo đổi sang màu khác).
   Dùng chung được: NHAN_VAT.ngoinhalam, ngoinhavang (nhà đỏ sơn màu khác), taogan, taoxa (táo xanh mắt to), vienda, becao (bể kính), mucbung (mực bụng to), biatron, matban, ghedai, thongcao, cocup. */
{
  const { goc, sao, diBo, giotNho } = DO_CANH, { len, khoang, xung, rung, tayToi, nin, datChan, hop, E } = DO_CANH.tien
  const DAT = '#d3c5a6', CO = '#a5bd8f', CO_NHAT = '#b9cba3', NUOC = '#8fc3dd', DOM = '#d9edf5', GO = '#a8703c', GO_DAM = '#7d4f28', GO_NHAT = '#c98d50'
  const so16 = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), pha = (a, b, u) => { const A = so16(a), B = so16(b); return '#' + A.map((v, i) => Math.round(tron(v, B[i], kep(u))).toString(16).padStart(2, '0')).join('') }
  /** Nhuộm đỏ cả con (mực hoặc vật) theo mức k, về 0 thì trả lại màu gốc. */
  const nhuomDo = (m, k) => { const c = k > 0.01 ? pha(m.mau ?? M.muc, M.son, k) : m.mau ?? ''; if (m.mauDo !== c) { m.mauDo = c; c ? m.g.style.setProperty('--muc', c) : m.g.style.removeProperty('--muc') } }
  /** Vai phụ hiện ra ở giây a, thu lại trước khi hết màn. */
  const hienRa = (ta, a, D) => Math.max(0, Math.min(nay((ta - a) / 0.42), nay((D - 0.42 - ta) / 0.32)))
  /** Đứng yên thật yên: không thở, tay chân không đung đưa. */
  const dungIm = (m, p, ta, D) => { nin(m, p, ta, D); p.chan = (i) => { const k = i - 2; return [k * 8.4 * m.w * 1.3, -4.4 - Math.abs(k) * 0.8] }; for (const t of 'TP') p.tay[t] = { ...p.tay[t], nghi: false } }
  /** Nhóm nằm ngay dưới vai m, trên các vai trước nó. */
  const duoiVai = (m) => { const g = el(null, 'g'); m.g.before(g); return g }
  /** Mảng nền dâng lên từ đáy khung theo hien. */
  const daiDat = (cha, d, mau) => { const e = el(cha, 'path', { d, fill: mau }); return (h) => e.setAttribute('transform', `translate(0 ${f(620 * (1 - h))})`) }

  /* ================= 中: con ở giữa ================= */
  Object.assign(CANH, {
    中: {
      lon: 4.5, dat: 830, D: 8.2, vai: { a: { ai: 'muc', x: 206, the: { T: 'ep', P: 'ep' } }, c: { ai: 'muc', x: 818, the: { T: 'ep', P: 'ep' } }, b: { ai: 'muc', x: 512, the: { T: 'ep', P: 'ep' } } },
      dien: ['0.95 b vay P 4 1.32', '1.5 b mat vui 1', '4.1 b vay P 2 1.32', '4.2 b mat vui 0.9', '5.85 b nhin a', '6.45 b nhin c', '7.05 b nhin ta', '7.15 b mat vui 0.7'],
      sua(the, ta, vai) {
        // Hai con bên đứng nghiêm, chỉ lén liếc vào giữa một cái rồi vội nhìn thẳng khi con giữa quay sang.
        for (const [k, s, den] of [['a', 1, 5.8], ['c', -1, 6.4]]) { const p = the[k]; vai[k].chopTu = [2.6, 4.4, 7.4]; dungIm(vai[k].m, p, ta, this.D); p.gx = s * 1.15 * khoang(ta, 4.95, den, 0.1); p.gy = 0 }
      },
      dung: (x) => (ta) => nhuomDo(x.vai.b.m, nhapDo(1.1, 5.6)(ta)),
    },
  })

  /* ================= 间: khe giữa hai ngôi nhà ================= */
  /** Ngôi nhà đỏ sơn màu khác, để nhường màu đỏ cho phần đang nháy. */
  const nhaMau = (ten, tuong, mai, ong) => ({ ...NHAN_VAT.ngoinha, ten, mau: { mau: tuong }, mon: (k) => NHAN_VAT.ngoinha.mon(k).map((q) => ({ ...q, ve: q.ve.replaceAll(M.son, tuong).replaceAll('#8c2a22', mai).replaceAll('#a93327', ong) })) })
  Object.assign(NHAN_VAT, { ngoinhalam: nhaMau('Ngôi nhà xanh lam', M.lam, '#33597a', '#477ba3'), ngoinhavang: nhaMau('Ngôi nhà vàng', '#dfa63c', '#8a5a22', '#b9812a') })
  const LK = 1.52, YK = 836
  Object.assign(CANH, {
    间: {
      lon: LK, dat: YK, D: 9.4, vai: { n1: { ai: 'ngoinhalam', x: 252 }, n2: { ai: 'ngoinhavang', x: 772 }, muc: { x: -160, y: 934, rieng: 1, lon: 3.3 / LK } },
      dien: ['1.2 n1 nhin phai', '1.25 n2 nhin trai', '2 n1 nhin muc', '2.05 n2 nhin muc', '3.1 n1 mat tron 0.9', '3.15 n2 mat tron 0.9', '4.55 n1 mat vui 1.1', '4.65 n2 mat vui 1.1', '6.9 n1 nhin ta', '6.9 n2 nhin ta', '7.3 n1 mat vui 0.8', '7.3 n2 mat vui 0.8',
        '0.3 muc nhin phai', '2.55 muc nhin len', '3 muc nhin ta', '5.6 muc nhin trai', '6.1 muc nhin phai', '6.6 muc nhin ta', '4.75 muc mat vui 1', '7.3 muc mat vui 0.8'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D; for (const k of ['n1', 'n2']) nin(vai[k].m, the[k], ta, D)
        // Đi tới trước khe, hít một hơi, tóp người lại rồi nhích từng nhịp vào trong.
        const v = kep((ta - 0.25) / 0.65), u = kep((ta - 1.75) / 0.85), X = tron(-150, 176, v) + 336 * u, hit = xung(ta, 2.75, 3.1), top = nay((ta - 3.02) / 0.32), vao = [3.45, 3.8, 4.15].reduce((s, a) => s + len(ta, a, 0.24) / 3, 0), lach = khoang(ta, 3.4, 4.45, 0.12)
        p.hien = ta < 0.24 ? 0 : Math.min(1, nay((D - 0.45 - ta) / 0.32)); datChan(vai, the, 'muc', X, tron(934, YK + 4, vao), X + 150, (v < 1 ? kep((ta - 0.25) / 0.1) * kep((0.9 - ta) / 0.12) : 0) + khoang(ta, 1.75, 2.6, 0.12)); this.truoc = vao < 0.3
        p.q += 0.14 * hit - 0.4 * top + 0.05 * rung(ta, 4.4, 20, 5); p.rot += 4.5 * S(ta * 18) * lach; if (top > 0.5) p.nhinRot *= 0.3
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 27, -13], k: 0.5, dai: 34, nghi: false }, top)
        p.chan = top > 0.02 && !p.chan ? (i, c) => [c[0] * (1 - 0.12 * top), c[1]] : p.chan
        // Hai nhà bị đẩy giãn ra một chút theo từng nhịp lách, rồi đứng khít lại.
        const day = [3.45, 3.8, 4.15].reduce((s, a) => s + xung(ta, a, a + 0.34), 0) * 9 + 5 * rung(ta, 4.4, 20, 5); the.n1.dx -= day / LK; the.n2.dx += day / LK; the.n1.rot -= day * 0.07; the.n2.rot += day * 0.07
      },
      dung(x) {
        const nen = daiDat(x.sau, 'M-60 814H1084V1100H-60Z', DAT), khe = el(x.sau, 'path', { d: goc([[418, 606, 4], [606, 606, 4], [606, YK, 2], [418, YK, 2]]), fill: M.son }), m = x.vai.muc.m, n1 = x.vai.n1.m
        return (ta, the, { hien }) => { nen(kep(hien)); khe.style.opacity = f(nhapDo(1.1, 6.45)(ta) * 100) / 100; if (this.truoc) { if (m.g.nextSibling) m.g.parentNode.append(m.g) } else if (m.g.nextSibling !== n1.g) n1.g.before(m.g) }
      },
    },
  })

  /* ================= 这 那: quả táo gần, quả táo xa ================= */
  const XG = 544, YG = 936, XX = 806, YX = 412
  Object.assign(NHAN_VAT, { taogan: { ...NHAN_VAT.taoxanh, ten: 'Quả táo xanh ở gần', mat: { x: 15, y: -46, to: 1.75 } }, taoxa: { ...NHAN_VAT.taoxanh, ten: 'Quả táo xanh ở xa', mat: { x: 17, y: -46, to: 2.5 } } })
  /** xa = 0: chỉ quả ngay dưới chân (这). xa = 1: vươn tay chỉ quả trên đồi (那). Mọi thứ khác giống hệt nhau. */
  const haiTao = (xa) => ({
    lon: 4.5, dat: 906, D: 8.2, vai: { xa: { ai: 'taoxa', x: XX, y: YX, lon: 0.29 }, gan: { ai: 'taogan', x: XG, y: YG, lon: 0.44 }, muc: { x: 236 } },
    dien: xa
      ? ['0.75 muc nhin xa', '2.6 muc nhin ta', '3.3 muc nhin xa', '1.1 gan nhin xa', '1.75 xa nhin muc', '2.5 xa nhay 2 34', '2.6 xa mat vui 1.2', '4 gan nhin ta', '4.6 gan nhin xa', '5.6 muc nhin ta', '5.7 muc mat vui 0.9', '6.6 xa nhin ta', '6.7 gan nhin ta']
      : ['0.75 muc nhin gan', '2.6 muc nhin ta', '3.3 muc nhin gan', '1.35 gan nhin muc', '1.4 xa nhin gan', '3.6 gan mat vui 1.1', '3 xa nhin ta', '5.6 muc nhin ta', '5.7 muc mat vui 0.9', '4.6 gan nhin ta', '6.2 xa nhin gan', '6.8 xa nhin ta'],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, u = Math.min(nay((ta - 0.85) / 0.36), 1 - muot((ta - 6.1) / 0.45)), n = [1.35, 1.75, 3.5, 3.9].map((a) => xung(ta, a, a + 0.32)), choc = n[0] + n[1] + n[2] + n[3]
      the.gan.nhinRot = the.xa.nhinRot = 0
      if (xa) { // kiễng chân, cả người rướn theo tay
        p.rot += 5 * u; p.q -= 0.07 * u; tayToi(vai, the, 'muc', 'P', [566 + 16 * choc, 590 - 13 * choc], u, { k: 0.25, dai: 1, chi: 1 }); p.tay.T = phaTay(p.tay.T, { c: [-46, -24], k: 0.9 }, u)
      } else { // cúi xuống, chọc nhẹ vào quả táo
        p.rot += 5 * u; p.q += 0.05 * u; tayToi(vai, the, 'muc', 'P', [474 + 9 * choc, 772 + 16 * choc], u, { k: -0.9, dai: 62, chi: 1 }); the.gan.rot += 5 * (rung(ta, 1.5, 17, 4) + rung(ta, 3.65, 17, 4)); the.gan.q += 0.05 * rung(ta, 1.5, 21, 5)
      }
      const g = ((p.rot + p.nhinRot) * PI) / 180, c = C(g), s = S(g); p.chan = (i, [x, y]) => [x * c + y * s, y * c - x * s]; this.do = nhapDo(1.1, 6)(ta)
    },
    dung(x) {
      const doi1 = daiDat(x.sau, 'M300 1100C430 850 560 412 806 408C960 406 1030 520 1084 600V1100Z', CO), gan = daiDat(x.sau, 'M-60 850C160 812 380 822 560 850S900 872 1084 838V1100H-60Z', CO_NHAT)
      return (ta, the, { hien }) => { const h = kep(hien); doi1(h); gan(h); nhuomDo(x.vai[xa ? 'xa' : 'gan'].m, this.do) }
    },
  })
  Object.assign(CANH, { 这: haiTao(0), 那: haiTao(1) })

  /* ================= 底: viên đá chìm xuống đáy bể ================= */
  const LB = 4, YB = 954, CAOB = 172, MATNUOC = YB - 146 * LB, DAY = YB - 15 * LB
  Object.assign(NHAN_VAT, {
    vienda: vat('Viên đá', 60, 46, outline([[-29, -20], [-24, -36, 0.8], [-8, -46, 0.8], [13, -44, 0.8], [27, -31, 0.8], [30, -13], [20, -1, 0.7], [-19, 0, 0.7], [-28, -8]]), { x: 10, y: -21, to: 1.55 }, () => [{ lop: 'ao', thu: 0, goc: [0, 0], ve: mien('M-40-9C-18-3 10-4 40-19V8H-40Z', '#6f7674') }, { lop: 'than', thu: 1, goc: [-10, -34], ve: vach('M-20-32L-9-40', '#b3bab7', 3.4) }], { mau: { mau: '#8f9592' } }),
    becao: vat('Bể kính cao', 124, CAOB, goc([[-59, -146, 2], [59, -146, 2], [59, 0, 6], [-59, 0, 6]]), { x: 0, y: -80, to: 0 }, () => [
      { lop: 'than', thu: 0, goc: [0, -146], ve: '', song: (g, t) => { const P = Array.from({ length: 15 }, (_, i) => { const x = -59 + i * 8.43, a = 1.1 + 5.5 * Math.exp(-Math.max(0, t - 1) * 1.6) * (t > 1 ? 1 : 0); return `${f(x)} ${f(-147 + a * S(x * 0.13 - t * 5.2) * C(x * 0.05 + t * 1.3))}` }); g.innerHTML = mien(`M${P.join('L')}L59-138L-59-138Z`, NUOC) + vach(`M${P.join('L')}`, DOM, 3) } },
      { lop: 'than', thu: 0, goc: [0, 0], san: 1, ve: hop(-62, -9, 62, 3, 4, '#c3d6da') },
      { lop: 'than', thu: 0, goc: [0, 0], ve: hop(-62, -15, 62, 3, 4, M.son), sang: nhapDo(1.1, 6.6) },
      { lop: 'truoc', thu: 0, goc: [0, 0], san: 1, ve: vach(`M-59.500 ${-CAOB}V-2M59.500 ${-CAOB}V-2`, '#c3d6da', 5) + hop(-65, -CAOB - 3, -54, -CAOB + 4, 3, '#c3d6da') + hop(54, -CAOB - 3, 65, -CAOB + 4, 3, '#c3d6da') },
    ], { mau: { mau: NUOC } }),
  })
  Object.assign(CANH, {
    底: {
      lon: LB, dat: YB, D: 9, vai: { be: { ai: 'becao', x: 512 }, da: { ai: 'vienda', x: 512, y: 236, lon: 0.92 } },
      dien: ['0.45 da nhin xuong', '1 da mat tron 0.55', '1.7 da nhin xuong', '2.6 da nhin ta', '3.3 da nhin xuong', '4.55 da nhin ta', '4.95 da mat vui 1', '6.3 da nhin len', '7.6 da nhin ta'],
      // Rơi tõm, chìm đung đưa như chiếc lá, chạm đáy nảy khẽ.
      yDa: (t) => { const v = MATNUOC + 60; if (t < 0.72) return 236 - 14 * xung(t, 0.4, 0.72); if (t < 1) return tron(236, v, ((t - 0.72) / 0.28) ** 2); const u = kep((t - 1) / 3.4); return tron(v, DAY, 0.75 * u + 0.25 * (1 - (1 - u) ** 2)) - 16 * xung(t, 4.4, 4.72) },
      sua(the, ta, vai) {
        const p = the.da, m = vai.da.m, k = khoang(ta, 1.1, 4.4, 0.6), w = (ta - 1.1) * 2.5; nin(vai.be.m, the.be, ta, this.D); m.x = 512 + 62 * S(w) * k; m.y = this.yDa(ta); p.dat = 0; p.nhinRot = 0
        p.rot += 13 * C(w) * k; p.q += 0.1 * rung(ta, 1, 20, 6) + 0.1 * rung(ta, 4.4, 20, 6) - 0.05 * khoang(ta, 0.74, 0.98, 0.08)
      },
      dung(x) {
        x.vai.be.m.gVien.style.display = 'none'; const g = el(x.truoc, 'g'), nuoc = el(g, 'path', { d: `M${512 - 56 * LB} ${MATNUOC + 6}H${512 + 56 * LB}V${DAY}H${512 - 56 * LB}Z`, fill: NUOC, opacity: 0.28 }), kinh = el(g, 'path', { d: `M330 ${MATNUOC + 70}V${DAY - 200}M330 ${DAY - 150}V${DAY - 112}`, fill: 'none', stroke: M.trang, 'stroke-width': 13, 'stroke-linecap': 'round', opacity: 0.8 }), b = el(g, 'g')
        return (ta, the, { hien }) => {
          g.style.opacity = f(kep(hien) * 100) / 100; let s = ''
          for (let i = 0; i < 9; i++) { const u = (ta - 0.98 - Math.abs(i - 4) * 0.03) / 0.75; if (u <= 0 || u >= 1) continue; const k = (i - 4) / 4; s += giotNho(512 + k * (110 + 95 * u), MATNUOC - 4 * (120 + 60 * S(i * 2.3) ** 2) * u * (1 - u), 13 * kep((1 - u) * 5), '#5b9fd0', k * 50) } // tung toé
          for (let i = 0; i < 13; i++) { const t0 = 1.15 + i * 0.27, u = ta - t0; if (u <= 0) continue; const Y0 = this.yDa(t0) - 130, Y = Y0 - 190 * u; if (Y < MATNUOC + 18) continue; s += cham(f(512 + 62 * S((t0 - 1.1) * 2.5) * khoang(t0, 1.1, 4.4, 0.6) + 40 * S(i * 2.4) + 8 * S(u * 6 + i)), f(Y), f((6 + (i % 3) * 4) * kep(u * 5)), DOM) }
          { const u = ta - 6.2; if (u > 0) { const Y = DAY - 170 - 210 * u, r = 21 * nay(u / 0.4); if (Y > MATNUOC + 22) s += `<circle cx="${f(520 + 10 * S(u * 4))}" cy="${f(Y)}" r="${f(r)}" fill="${DOM}"/>` + cham(f(513 + 10 * S(u * 4)), f(Y - 7), 5, M.trang) } }
          for (const k of [-1, 1]) { const u = (ta - 4.4) / 0.7; if (u > 0 && u < 1) s += [0, 1, 2].map((i) => cham(f(512 + k * (112 + (60 + i * 22) * (1 - (1 - u) ** 2))), f(DAY - 12 - i * 16 * u), f((15 - i * 3) * S(u * PI)), DOM)).join('') } // bụi nước lúc chạm đáy
          b.innerHTML = s
        }
      },
    },
  })
  /* ================= 内: con cá trong bụng ================= */
  const BUNG = 'M0-61C21-61.500 33-54 34-42C35-28 22-20.500 0-20C-22-20.500-34-28-33-42C-32-54-20-61.500 0-61Z', CAM = '#e07b39'
  Object.assign(NHAN_VAT, { mucbung: { ten: 'Mực bụng to', cao: 1, than: { w: 1.24, h: 1, seed: 7 }, mat: { y: -76, x: 14, to: 1.35 }, vai: [23, -46], mon: () => [] } })
  /** Con cá nhỏ dựng bằng hình của conca, đặt được chiều bơi. Trả về hàm (x, y, cỡ, chiều -1…1, góc, giờ, nhắm). */
  const caNho = (cha) => {
    const g = el(cha, 'g'), id = maId('ca'), Q = NHAN_VAT.conca.mon('mau'), lop = (n) => Q.filter((q) => q.lop === n).map((q) => q.ve).join('')
    g.innerHTML = `<clipPath id="${id}"><path d="${NHAN_VAT.conca.than.D}"/></clipPath><g transform="translate(0 48)">${lop('sau')}${mien(NHAN_VAT.conca.than.D, CAM)}<g clip-path="url(#${id})">${lop('ao')}</g><g>${lop('than')}</g><g>${cham(-43, -54, 5.4, M.trang)}${cham(-17, -54, 5.4, M.trang)}</g></g>`
    const trong = g.children[1], mat = trong.lastChild, vay = mat.previousSibling
    return (x, y, k, chieu, goc, t, nham = 0) => { g.style.display = k > 0.02 ? '' : 'none'; const cx = Math.abs(chieu) < 0.12 ? 0.12 * (Math.sign(chieu) || 1) : chieu; g.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f(goc)}) scale(${(k * cx * (1 - 0.05 * Math.abs(S(t * 7)))).toFixed(3)} ${k.toFixed(3)}) skewY(${f(5 * S(t * 7))})`); vay.setAttribute('transform', `translate(-10 -46) rotate(${f(S(t * 6) * 16)}) translate(10 46)`); mat.setAttribute('transform', `translate(0 -54) scale(1 ${f((1 - 0.88 * nham) * 10) / 10}) translate(0 54)`) }
  }
  const NUOT = 1
  Object.assign(CANH, {
    内: {
      lon: 5.8, dat: 900, D: 9, vai: { muc: { ai: 'mucbung', x: 500 } },
      dien: ['0.3 muc nhin phai', '1.35 muc nhin xuong', '2.5 muc nhin ta', '2.6 muc mat vui 1', '4 muc nhin xuong', '5.05 muc nhin ta', '5.3 muc mat tron 0.75', '5.95 muc nhin phai', '7 muc nhin ta', '7.2 muc mat vui 1.1'],
      sua(the, ta) {
        const p = the.muc, lac = khoang(ta, 3.4, 5.1, 0.4); p.nhinRot *= 0.4; p.rot += 6 * S((ta - 3.4) * 3.7) * lac
        p.q += -0.05 * khoang(ta, 0.55, NUOT, 0.2) + 0.1 * rung(ta, NUOT + 0.04, 17, 5) - 0.09 * xung(ta, 5.3, 5.6) + 0.05 * rung(ta, 5.6, 20, 6); p.dy -= 9 * xung(ta, 5.3, 5.6)
        const x = khoang(ta, 2.6, 8.4, 0.4), g = ((p.rot + p.nhinRot) * PI) / 180, c = C(g), s = S(g); for (const [t, k] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [k * 45, -30 + 1.5 * S(ta * 2)], k: 1.1, dai: 46 }, x)
        p.chan = (i, [a, b]) => [a * c + b * s, b * c - a * s]
      },
      dung(x) {
        const m = x.vai.muc.m, g = el(x.truoc, 'g'), id = maId('bg'), ngoai = el(x.truoc, 'g'); el(el(g, 'clipPath', { id }), 'path', { d: BUNG })
        const mieng = el(g, 'ellipse', { cx: 0, cy: -63, fill: '#8c3b45' }), bung = el(g, 'g'), trong = el(bung, 'g', { 'clip-path': `url(#${id})` }); el(trong, 'path', { d: BUNG, fill: '#eaf4f5' })
        const nuoc = el(trong, 'path', { fill: NUOC }), bot = el(trong, 'g'), ca1 = caNho(trong); el(bung, 'path', { d: BUNG, fill: 'none', stroke: '#f4faf9', 'stroke-width': 1.8 }); el(bung, 'path', { d: 'M-27-48C-25-52-21-55-16-56.500', fill: 'none', stroke: M.trang, 'stroke-width': 2.4, 'stroke-linecap': 'round' })
        const ca2 = caNho(ngoai), bong = el(ngoai, 'g')
        return (ta, the, { hien }) => {
          const p = the.muc; DO_CANH.theo(g, m, p, ta, this.D); const goc0 = p.rot + p.nhinRot, h = kep(hien); g.style.opacity = h < 1 ? f(h * 100) / 100 : ''
          // Ngoài: cá nhảy vòng cung vào miệng.
          const u = kep((ta - 0.5) / 0.48), w = kep((ta - 0.22) / 0.25), [mx, my] = m.raSan(p, [0, -62]); ca2(tron(858, mx, u), tron(560, my, u) - 250 * u * (1 - u) + 8 * S(ta * 9) * (1 - u), ta < NUOT ? 1.35 * nay(w) * tron(1, 0.34, kep((u - 0.45) / 0.55)) : 0, 1, u > 0 ? 24 * C(u * PI) : 0, ta)
          const ha = khoang(ta, 0.62, NUOT + 0.06, 0.12) + 0.55 * khoang(ta, 5.3, 5.75, 0.1); mieng.setAttribute('rx', f(8.5 * ha)); mieng.setAttribute('ry', f(7.5 * ha))
          // Trong: bụng trong ra từ giữa, nước giữ thăng bằng khi mực nghiêng người.
          const z = Math.min(nay((ta - 1.02) / 0.35), 1 - muot((ta - this.D + 0.4) / 0.3)); bung.style.display = z > 0.01 ? '' : 'none'; if (z <= 0.01) { bong.innerHTML = ''; return } bung.setAttribute('transform', `translate(0 -41) scale(${z.toFixed(3)}) translate(0 41)`)
          const song = 0.9 + 3 * Math.exp(-Math.max(0, ta - 1.15) * 1.7) + 1.3 * khoang(ta, 3.4, 5.6, 0.4), n = -51; nuoc.setAttribute('transform', `rotate(${f(-goc0 * 1.5)} 0 ${n})`); nuoc.setAttribute('d', `M${Array.from({ length: 17 }, (_, i) => { const X = -48 + i * 6; return `${X} ${f(n + song * S(X * 0.14 - ta * 5))}` }).join('L')}L48 0L-48 0Z`)
          // Cá lượn vòng quanh bụng: quay đầu mềm ở hai bên.
          const v = (ta - 1.15) * 1.55, roi = 1 - muot((ta - 1.1) / 0.55), ch = kep(-C(v) * 3.2, -1, 1), nham = [2.6, 4.5, 6.3, 7.7].reduce((s, a) => s + xung(ta, a, a + 0.18), 0); ca1(14.5 * S(v), -37 + 4 * S(v * 2 + 0.4) - 16 * roi, 0.245 * nay((ta - 1.08) / 0.3), ch, 5 * S(v * 2) * ch, ta, nham)
          let s = ''; for (let i = 0; i < 4; i++) { const t0 = 2 + i * 1.45, k = (ta - t0) / 1.1; if (k <= 0 || k >= 1) continue; const v0 = (t0 - 1.15) * 1.55, c0 = kep(-C(v0) * 3.2, -1, 1), B = 14.5 * S(v0) - 15 * c0; for (const j of [0, 1]) { const q = kep(k * 1.15 - j * 0.16); if (q > 0 && q < 1) s += cham(f(B + 1.4 * S(q * 9 + j * 2)), f(tron(-38, -51, q)), f((1.9 - j * 0.6) * kep(q * 5) * kep((1 - q) * 8)), '#eaf4f5') } } bot.innerHTML = s
          // Nấc một cái: bong bóng bay ra từ miệng, lên cao rồi vỡ.
          const b = ta - 5.36; if (b > 0 && b < 1.75) { const BX = mx + 262 * muot(b / 0.95) + 10 * S(b * 4), BY = my - 6 - 250 * (b / 1.5) ** 2, r = 34 * nay(b / 0.45); bong.innerHTML = b < 1.5 ? `<circle cx="${f(BX)}" cy="${f(BY)}" r="${f(r)}" fill="${DOM}" stroke="${GIAY}" stroke-width="5"/>` + cham(f(BX - r * 0.34), f(BY - r * 0.36), f(r * 0.2), M.trang) : vach([0, 1, 2, 3, 4, 5].map((i) => { const a = (i * PI) / 3, e = (b - 1.5) / 0.25; return `M${f(BX + C(a) * (24 + 14 * e))} ${f(BY + S(a) * (24 + 14 * e))}L${f(BX + C(a) * (36 + 18 * e))} ${f(BY + S(a) * (36 + 18 * e))}` }).join(''), '#8fc3dd', 6) } else bong.innerHTML = ''
        }
      },
    },
  })

  /* ================= 央: chính giữa tấm bia ================= */
  const LA = 6.1, TA = -80, TRUNG = 0.98
  Object.assign(NHAN_VAT, {
    biatron: vat('Tấm bia tròn', 120, 140, 'M0-140C33.100-140 60-113.100 60-80C60-46.900 33.100-20 0-20C-33.100-20-60-46.900-60-80C-60-113.100-33.100-140 0-140Z', { x: 14.5, y: TA - 28.5, to: 1.5 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -40], ve: vach('M0-60V-6', GO_DAM, 8) + vach('M-26-44L-42-1M26-44L42-1', GO, 9) },
      { lop: 'than', thu: 0, goc: [0, TA], ve: cham(0, TA, 49, M.kem) }, { lop: 'than', thu: 1, goc: [0, TA], ve: cham(0, TA, 37.5, M.lam) }, { lop: 'than', thu: 2, goc: [0, TA], ve: cham(0, TA, 22, M.kem) }, { lop: 'than', thu: 3, goc: [0, TA], ve: cham(0, TA, 12, M.nghe) },
      { lop: 'than', thu: 3, goc: [0, TA], ve: cham(0, TA, 13, M.son), sang: nhapDo(1.1, 6.6) },
    ], { mau: { mau: M.cham }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    央: {
      lon: LA, dat: 940, D: 8.4, vai: { bia: { ai: 'biatron', x: 512 } },
      dien: ['0.3 bia nhin phai', '0.5 bia mat tron 0.38', '0.88 bia mat ngu 0.85', '2.05 bia nhin xuong', '3.1 bia nhin ta', '3.3 bia mat vui 1.1', '5 bia nhin xuong', '5.9 bia nhin ta', '6.7 bia mat vui 0.9'],
      sua(the, ta, vai) {
        const p = the.bia; nin(vai.bia.m, p, ta, this.D); p.rot += 5 * rung(ta, TRUNG, 24, 3.4); p.q += 0.05 * rung(ta, TRUNG, 26, 6) + 0.03 * khoang(ta, 0.7, TRUNG, 0.12)
        if (ta > 1.73 && ta < 2.6) p.nham = Math.max(p.nham, 0.72 * (1 - muot((ta - 2) / 0.3))) // hé mắt ngó xem đã an toàn chưa
      },
      dung(x) {
        const g = el(x.truoc, 'g'), m = x.vai.bia.m, L = 292; g.innerHTML = `<g>${mien('M0-13L-38 0L0 13Z', '#6f7674', `stroke="${GIAY}" stroke-width="6" stroke-linejoin="round" paint-order="stroke"`)}</g>` + vach(`M0 0H${L}`, GIAY, 25) + vach(`M0 0H${L}`, GO_DAM, 15) + [-1, 1].map((s) => mien(goc([[L - 78, 0, 1], [L - 52, s * 40, 6], [L + 34, s * 40, 6], [L + 8, 0, 2]]), s < 0 ? M.trang : '#dfe9ea', `stroke="${GIAY}" stroke-width="5" stroke-linejoin="round" paint-order="stroke"`)).join('') + vach(`M${L - 78} 0H${L + 6}`, GO_DAM, 9)
        return (ta, the) => {
          const u = kep((ta - 0.6) / (TRUNG - 0.6)), k = tron(2, 1, u), [X, Y] = m.raSan(the.bia, [0, TA]), an = kep((this.D - 0.3 - ta) / 0.2); g.style.display = ta > 0.6 && an > 0 ? '' : 'none'; g.style.opacity = an
          g.firstChild.style.display = u < 1 ? '' : 'none' // mũi thép đã cắm ngập vào bia
          g.setAttribute('transform', `translate(${f(tron(1330, X, u))} ${f(tron(800, Y, u) - 60 * u * (1 - u))}) rotate(${f(26 + 6 * rung(ta, TRUNG, 42, 3.2))}) scale(${f(k * 100) / 100})`)
        }
      },
    },
  })

  /* ================= 边: đi trên mép bàn ================= */
  const LM = 4, XM = 490, YM = 912, MEP = YM - 124 * LM + 14
  Object.assign(NHAN_VAT, {
    matban: vat('Mặt bàn nhìn từ trên', 172, 124, goc([[-86, -124, 15], [86, -124, 15], [86, 0, 15], [-86, 0, 15]]), { x: 15, y: -50, to: 2.1 }, () => [
      { lop: 'than', thu: 0, goc: [0, -62], ve: mien(goc([[-77, -115, 9], [77, -115, 9], [77, -9, 9], [-77, -9, 9]]), GO_NHAT) + vach('M-66-26H-30M-14-19H42M30-33H66', '#b57a41', 2.4) },
      { lop: 'than', thu: 1, goc: [-46, -76], ve: cham(-46, -78, 23, M.trang) + cham(-46, -78, 15.5, '#ece4d2') }, { lop: 'than', thu: 2, goc: [47, -78], ve: vach('M58-84Q72-90 70-78Q68-71 59-74', M.trang, 4.4) + cham(47, -78, 14, M.trang) + cham(47, -78, 10, '#7c4a2a') },
      { lop: 'than', thu: 0, goc: [0, -62], ve: vach(goc([[-81.5, -119.5, 12], [81.5, -119.5, 12], [81.5, -4.5, 12], [-81.5, -4.5, 12]]), M.son, 10), sang: nhapDo(1.1, 7.6) },
    ], { mau: { mau: GO } }),
  })
  Object.assign(CANH, {
    边: {
      lon: LM, dat: YM, D: 9.2, X0: 214, vai: { ban: { ai: 'matban', x: XM }, muc: { x: 214, y: MEP, lon: 2.45 / LM } },
      dien: ['0.9 muc nhin phai', '1 ban nhin muc', '3.35 muc mat tron 1.35', '3.4 ban mat tron 1.3', '4.75 muc nhin ta', '4.8 muc mat vui 0.5', '5.3 muc nhin phai', '5.2 ban nhin muc', '6.35 muc nhin xuong', '7.7 muc nhin ta', '7.8 muc mat vui 0.9', '7.9 ban nhin ta', '8 ban mat vui 0.7'],
      sua(the, ta, vai) {
        const p = the.muc; nin(vai.ban.m, the.ban, ta, this.D)
        const a = kep((ta - 1.15) / 2.15), b = kep((ta - 5.35) / 1), c = kep((ta - 6.4) / 1.25), X = this.X0 + 372 * a + 220 * b, dang = kep((ta - 1.1) / 0.15) * (a < 1 ? 1 : 0) + kep((ta - 5.3) / 0.15) * (b < 1 ? 1 : 0), chao = khoang(ta, 3.35, 4.75, 0.2)
        datChan(vai, the, 'muc', X, MEP + 270 * c, X, dang, 20); if (c > 0 && c < 1) { const w = ta * 11; p.chan = (i, [x, y]) => [x, y - 6 * Math.max(0, S(w + i * PI))]; p.dy -= 1.2 * Math.abs(S(w)) }
        // Dang hai tay, nghiêng bên này bên kia; giữa đường thì chao đảo, tay quạt lia lịa.
        const k = khoang(ta, 0.75, 8.3, 0.35), n = S(ta * 3.1) * (1 - chao), v = S((ta - 3.35) * 5.4), lech = 21 * v * chao; p.nhinRot *= 0.4; p.rot += 5 * n * k + lech
        if (chao > 0) { p.dx += 4 * v * chao; const g = ((p.rot + p.nhinRot) * PI) / 180, co = C(g), si = S(g); p.chan = (i, [x, y]) => [x * co + y * si, y * co - x * si - (i === (lech > 0 ? 0 : 4) ? 13 * chao * Math.abs(v) : 0)] }
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 53, -52 - s * 9 * n + 21 * S(ta * 19 + (s > 0 ? 0 : 2)) * chao], k: 0.4, dai: 42, nghi: false }, k)
      },
    },
  })

  /* ================= 旁: chỗ trống bên cạnh ================= */
  const LG = 4.2, YH = 890, NGOI = YH - 17 * LG, XT = 290, XP2 = 734
  const nan = (x0, x1, m) => hop(x0, -99, x1, -83, 4, m) + hop(x0, -76, x1, -60, 4, m) + hop(x0, -44, x1, -29, 5, m)
  Object.assign(NHAN_VAT, {
    ghedai: vat('Ghế dài', 206, 100, goc([[-103, -99, 4], [103, -99, 4], [103, -83, 4], [90, -82, 1], [90, -45, 1], [103, -44, 5], [103, -29, 5], [86, -28, 1], [86, 0, 3], [74, 0, 3], [74, -28, 1], [-74, -28, 1], [-74, 0, 3], [-86, 0, 3], [-86, -28, 1], [-103, -29, 5], [-103, -44, 5], [-90, -45, 1], [-90, -82, 1], [-103, -83, 4]]), { x: 9.5, y: -91, to: 1.5 }, () => [
      { lop: 'than', thu: 0, goc: [0, -60], ve: hop(-80, -83.500, 80, -75.500, 0, GIAY) + hop(-80, -60.500, 80, -43.500, 0, GIAY) + nan(-103, 103, '#b8773d') },
      { lop: 'than', thu: 0, goc: [50, -60], ve: nan(18, 103, M.son), sang: nhapDo(1.1, 3.75) },
    ], { mau: { mau: GO_DAM } }),
  })
  Object.assign(CANH, {
    旁: {
      lon: LG, dat: YH, D: 9, vai: { ghe: { ai: 'ghedai', x: 512 }, a: { ai: 'muc', x: XT, y: NGOI, lon: 0.98 }, b: { ai: 'muc', x: 1200, y: NGOI, lon: 0.98, rieng: 1 } },
      dien: ['0.8 a nhin phai', '1.2 ghe nhin phai', '1.9 a nhin ta', '2.3 a nhin phai', '3.2 a mat vui 0.6', '2.6 ghe nhin b', '3.95 ghe mat ngu 0.4', '4.6 a nhin b', '4.75 b nhin a', '5.15 a mat vui 1.1', '5.3 b mat vui 1.1', '5.4 ghe nhin ta', '7 a nhin ta', '7.1 b nhin ta', '7.3 a mat vui 0.9', '7.35 b mat vui 0.9', '7.4 ghe mat vui 0.8'],
      sua(the, ta, vai) {
        const a = the.a, b = the.b, D = this.D; nin(vai.ghe.m, the.ghe, ta, D); a.dat = 0
        // Vỗ vỗ xuống mặt ghế: tay giơ lên rồi đập, ba nhịp một đợt.
        const u = khoang(ta, 0.85, 3.5, 0.3), v = ta < 1.05 ? 0 : Math.max(0, S((ta - 1.05) * 9.5)) * khoang(ta, 1.05, 3.4, 0.1) * (ta > 1.95 && ta < 2.35 ? 0 : 1); a.rot += 4 * u; tayToi(vai, the, 'a', 'P', [506, YH - 47 * LG - 74 * v], u, { k: -0.8, dai: 66 })
        // Con kia đi tới, nhảy lên ngồi; ghế nhún, con ngồi trước nảy lên một cái.
        const d = kep((ta - 2.25) / 0.9), n = kep((ta - 3.55) / 0.42), X = tron(1200, 814, d); b.hien = ta < 2.22 ? 0 : Math.min(1, nay((D - 0.42 - ta) / 0.32)); datChan(vai, the, 'b', tron(X, XP2, muot(n)), tron(YH + 44, NGOI, n) - 190 * n * (1 - n), X - 1200, n > 0 ? 0 : kep((ta - 2.25) / 0.1) * kep((3.15 - ta) / 0.1)); b.dat = 1 - n; if (n < 1) b.gx = -0.9; b.q += 0.13 * xung(ta, 3.42, 3.6) + 0.12 * rung(ta, 3.97, 19, 6)
        the.ghe.q += 0.05 * rung(ta, 3.97, 22, 6); a.dy -= 12 * xung(ta, 4.02, 4.36); a.q += 0.08 * rung(ta, 4.36, 20, 6)
        // Tựa vào nhau, đung đưa chân.
        const t = khoang(ta, 5, 6.9, 0.45); a.rot += 2.4 * t; b.rot -= 2.4 * t; for (const [p, w] of [[a, 0], [b, 1]]) { const k = w ? muot((ta - 4.2) / 0.4) : muot((ta - 0.5) / 0.4), c0 = p.chan; if (k > 0) p.chan = (i, c) => { const [x, y] = c0 ? c0(i, c) : c; return [x + 2.6 * S(ta * 3 + i * 0.9 + w) * k, y - 1.5 * k] } }
      },
    },
  })

  /* ================= 顶: ngôi sao trên đỉnh cây ================= */
  const LD = 4.75, XC = 412, YC = 954, THANG0 = [772, 950], THANG1 = [512, 326], bac = (s) => [tron(THANG0[0], THANG1[0], s), tron(THANG0[1], THANG1[1], s)], DINH = [XC, YC - 160 * LD], GAN = 3.55
  Object.assign(NHAN_VAT, {
    thongcao: { ...NHAN_VAT.caythong, ten: 'Cây thông cao', mon: (k) => [...NHAN_VAT.caythong.mon(k).map((q) => (q.lop === 'truoc' ? { ...q, dong: undefined } : q)), { lop: 'ao', thu: 1, goc: [0, -130], ve: mien('M-60-170H60V-110.500Q0-99-60-110.500Z', M.son), sang: nhapDo(1.1, 6.9) }] },
  })
  Object.assign(CANH, {
    顶: {
      lon: LD, dat: YC, D: 9.2, vai: { cay: { ai: 'thongcao', x: XC }, muc: { x: 772, y: 940, lon: 2.35 / LD }, sao: { ai: 'saovang', x: 0, y: 0, lon: 1.16 / LD, rieng: 1 } },
      dien: ['0.9 cay nhin muc', '1.6 cay nhin len', '4.3 cay mat vui 1.1', '6.4 cay nhin ta', '7.3 cay mat vui 0.9', '0.7 muc nhin len', '4.1 muc nhin ta', '4.2 muc mat vui 1.1', '5.7 muc nhin sao', '6.6 muc nhin ta', '7.3 muc mat vui 0.9', '3.95 sao nhin phai', '4.7 sao nhin ta', '4.9 sao mat vui 1', '6.6 sao nhin xuong', '7.2 sao nhin ta', '7.4 sao mat vui 0.8'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, z = the.sao, D = this.D; nin(vai.cay.m, the.cay, ta, D); the.cay.nhinRot = 0; the.cay.q += 0.025 * rung(ta, GAN, 20, 5)
        // Trèo sáu nhịp, mỗi nhịp rướn rồi thu chân.
        let s = 0; for (let i = 0; i < 6; i++) { const a = 0.85 + i * 0.36; s += muot((ta - a) / 0.26) / 6; p.q -= 0.07 * xung(ta, a, a + 0.26); p.rot += (i % 2 ? 5 : -5) * xung(ta, a, a + 0.34) } const [X, Y] = bac(0.02 + 0.74 * s), g = len(ta, 2.98, 0.5), tha = muot((ta - 3.75) / 0.4); m.x = X; m.y = Y - 4; p.dat = 1 - kep(s * 5); p.nhinRot *= 0.4; p.rot -= 7 * g * (1 - tha)
        p.chan = (i, [x, y]) => [x * (1 - 0.18 * kep(s * 6)), y - (i % 2 ? 7 : 0) * kep(s * 6)]
        // Tay phải bám thang, xong việc thì vẫy. Tay trái giữ ngôi sao, vươn dài ra gắn lên ngọn cây.
        const vay = khoang(ta, 4.05, 6.4, 0.35), bam = kep((ta - 0.6) / 0.3) * (1 - muot((ta - 8.3) / 0.4)), [BX, BY] = bac(Math.min(0.99, 0.26 + 0.74 * s)); tayToi(vai, the, 'muc', 'P', [BX + 34, BY], bam, { k: 0.8 }); p.tay.P = phaTay(p.tay.P, { c: [50 + 7 * S(ta * 12) * khoang(ta, 4.4, 6, 0.2), -92], k: 1, dai: 58 }, vay)
        const Tx = tron(X - 92, DINH[0] + 22, g), Ty = tron(Y - 196, DINH[1] - 4, g) - 46 * S(g * PI); tayToi(vai, the, 'muc', 'T', [Tx, Ty], kep((ta - 0.3) / 0.3) * (1 - tha), { k: 0.7 })
        const [CX, CY] = ta >= GAN - 0.08 ? vai.cay.m.raSan(the.cay, [0, -160]) : [Tx - 26 * (1 - g) - 22 * g, Ty - 12 * (1 - g)]; vai.sao.m.x = CX; vai.sao.m.y = CY + 50 * vai.sao.m.s; z.dat = 0; z.nhinRot = 0; z.hien = Math.min(nay((ta - 0.3) / 0.4), nay((D - 0.42 - ta) / 0.32)); z.rot += 6 * S(ta * 6) * (1 - g) + 9 * rung(ta, GAN, 20, 4); z.q += 0.14 * rung(ta, GAN, 22, 5)
        if (ta < 3.85) { z.mat = 'ngu'; z.nham = 0 }
      },
      dung(x) {
        const g = duoiVai(x.vai.muc.m), tia = duoiVai(x.vai.sao.m), ms = x.vai.sao.m, [dx, dy] = [THANG1[0] - THANG0[0], THANG1[1] - THANG0[1]], l = Math.hypot(dx, dy), d = (s, k) => { const [a, b] = bac(s); return `${f(a - (dy / l) * k)} ${f(b + (dx / l) * k)}` }, doc = `M${d(0, -36)}L${d(1, -36)}M${d(0, 36)}L${d(1, 36)}`
        g.innerHTML = vach(doc, GIAY, 30) + vach(Array.from({ length: 9 }, (_, i) => `M${d(0.08 + i * 0.105, -34)}L${d(0.08 + i * 0.105, 34)}`).join(''), GO, 12) + vach(doc, GO_NHAT, 17)
        return (ta, the, { hien }) => {
          const h = kep(hien); g.style.opacity = h; g.setAttribute('transform', `translate(0 ${f(260 * (1 - h))})`)
          const z = khoang(ta, GAN + 0.05, 8.5, 0.3), [X, Y] = ms.raSan(the.sao, [0, -50]); tia.innerHTML = z < 0.02 ? '' : vach(Array.from({ length: 10 }, (_, i) => { const a = (i * PI) / 5 + ta * 0.35, r = 78 + 5 * S(ta * 4 + i), e = r + (i % 2 ? 16 : 25) * z; return `M${f(X + C(a) * r)} ${f(Y + S(a) * r)}L${f(X + C(a) * e)} ${f(Y + S(a) * e)}` }).join(''), '#f2c95a', 8)
        }
      },
    },
  })

  /* ================= 末: con cuối hàng ================= */
  const LX = 2.9, HANG = [142, 320, 498, 676], CUOI = 862, TOI = 1.62, TU = 0.6
  Object.assign(CANH, {
    末: {
      lon: LX, dat: 724, D: 8.6, vai: { ...Object.fromEntries(HANG.map((x, i) => ['a' + i, { ai: 'mucnho', x }])), e: { ai: 'mucnho', x: 1200, y: 730, rieng: 1 } },
      dien: [...[0, 1, 2, 3].map((i) => `${0.6 + i * 0.07} a${i} nhin trai`), '2 a3 nhin phai', '2.05 a3 mat tron 0.5', '2.35 a2 nhin phai', '3.3 a3 nhin trai', '3.5 a2 nhin trai', '0.7 e nhin trai', '2.5 e nhin ta', '3.7 e mat vui 1.1', '5 e nhin trai', ...[0, 1, 2, 3].map((i) => `${6.5 + i * 0.1} a${i} nhin ta`), '6.2 e nhin ta', '6.4 e mat vui 1.3', '6.9 a3 mat vui 0.9'],
      sua(the, ta, vai) {
        const D = this.D; HANG.forEach((_, i) => { const p = the['a' + i], a = TOI + (3 - i) * 0.1, k = 1 - (3 - i) * 0.25; p.dx -= 7 * k * xung(ta, a, a + 0.45); p.rot -= 8 * k * xung(ta, a, a + 0.3) - 3 * k * rung(ta, a + 0.3, 16, 5); p.q += 0.04 * k * rung(ta, a, 20, 5) })
        // Chạy ngả người, hai tay vung; tới nơi phanh kít, chạm nhẹ vào lưng con trước, thở hổn hển.
        const e = the.e, u = kep((ta - TU) / (TOI - TU)), X = tron(1130, CUOI, 0.8 * u + 0.2 * (1 - (1 - u) ** 2)), chay = u > 0 && u < 1 ? kep((TOI - ta) / 0.15) : 0, w = ta * 17
        e.hien = ta < TU ? 0 : Math.min(1, nay((D - 0.42 - ta) / 0.32)); datChan(vai, the, 'e', X, 730, X - 1130, chay, 46); e.dy -= 5 * Math.abs(S(w)) * chay; e.rot += 9 * xung(ta, TOI - 0.05, TOI + 0.5) - 7 * chay; if (chay > 0) for (const [t, s] of [['T', -1], ['P', 1]]) e.tay[t] = phaTay(e.tay[t], { c: [s * 42, -62 + 22 * S(w + (s > 0 ? PI : 0))], k: 1, dai: 52, nghi: false }, chay)
        const tho = khoang(ta, TOI + 0.5, 4.9, 0.3); e.q += 0.055 * S((ta - TOI) * 11) * tho * (1 - 0.5 * kep((ta - 3.4) / 1.5)); e.gy += 0.3 * tho
      },
      dung(x) {
        const g = el(x.truoc, 'g'), m = x.vai.e.m
        return (ta, the) => {
          nhuomDo(m, nhapDo(1.1, 6)(ta)); let s = ''; const [X, Y] = m.raSan(the.e, [0, -112])
          for (let i = 0; i < 9; i++) { const u = (ta - 0.95 - i * 0.3) / 0.6; if (u <= 0 || u >= 1) continue; const k = i % 2 && ta > TOI ? -1 : 1; s += giotNho(X + k * (46 + 52 * u), Y - 6 - 90 * u * (1 - u) + 40 * u * u + (i % 3) * 12, 11 * kep((1 - u) * 4) * kep(u * 6), '#5b9fd0', k * 50) } // mồ hôi bắn ra
          for (let i = 0; i < 6; i++) { const t0 = 0.8 + i * 0.15, u = (ta - t0) / 0.55; if (u <= 0 || u >= 1) continue; const v = kep((t0 - TU) / (TOI - TU)); s += cham(f(tron(1130, CUOI, v) + 62 + 40 * u), f(722 - 26 * u), f(17 * S(kep(u * 1.1) * PI)), '#cdbd9b') } // bụi chân
          g.innerHTML = s
        }
      },
    },
  })

  /* ================= 哪: quả táo ở cốc nào? ================= */
  const O3 = [226, 512, 798], YU = 936, DOI = [[0, 1], [1, 2], [0, 2], [0, 1], [0, 2]], GDOI = [1.3, 1.78, 2.24, 2.68, 3.1], HE = [7, 8.35]
  /** Cốc thứ i (0, 1, 2) đang ở đâu lúc t: { x, y, k: cỡ, z: đứng trước hay sau }. */
  const cocLuc = (i, t) => { let o = i, r = { x: O3[i], y: YU, k: 1, z: 0 }; DOI.forEach(([a, b], n) => { if (o !== a && o !== b) return; const den = o === a ? b : a, d = n < 1 ? 0.46 : 0.42, v = kep((t - GDOI[n]) / d); if (v > 0) { const s = S(v * PI), tr = o === a ? 1 : -1; r = { x: tron(O3[o], O3[den], muot(v)), y: YU + (tr > 0 ? 34 : -58) * s, k: 1 + (tr > 0 ? 0.05 : -0.1) * s, z: v < 1 ? tr : 0 } } o = den; if (v <= 0) o = r.x === O3[a] ? a : r.x === O3[b] ? b : o }); return r }
  Object.assign(NHAN_VAT, { cocup: vat('Cái cốc úp', 104, 112, goc([[-37, -112, 9], [37, -112, 9], [51, -9, 2], [54, -8, 3], [54, 0, 3], [-54, 0, 3], [-54, -8, 3], [-51, -9, 2]]), { x: 14, y: -62, to: 1.8 }, () => [{ lop: 'than', thu: 0, goc: [0, 0], ve: hop(-54, -9, 54, 0, 3, '#7fb3a8') }, { lop: 'ao', thu: 0, goc: [0, -30], ve: mien('M-60-36H60V-25H-60Z', M.trang) }], { mau: { mau: M.ngoc } }) })
  const coc3 = (i) => ({ ai: 'cocup', x: O3[i], y: YU, lon: 2.05 / 4.1 })
  Object.assign(CANH, {
    哪: {
      lon: 4.1, dat: 782, D: 9.6, vai: { muc: { x: 512 }, tao: { x: 512, y: YU - 4, lon: 1.2 / 4.1, rieng: 1 }, c0: coc3(0), c1: coc3(1), c2: coc3(2) },
      dien: ['0.4 muc nhin c1', '3.7 muc nhin c2', '4.75 muc nhin c1', '5.75 muc nhin c2', '6.4 muc nhin ta', '7.5 muc nhin c1', '7.65 muc giatminh', '8.4 muc nhin ta', '7.1 tao mat vui 1.3', '3.65 c0 mat ngu 0.5', '3.6 c1 mat ngu 0.5', '3.7 c2 mat ngu 0.5', '4.1 c0 nhin muc', '4.8 c1 nhin muc', '5.3 c2 nhin muc', '6.3 c2 nhin ta', '6.4 c0 nhin ta', '5.9 c1 nhin trai', '7.7 c0 nhin c1', '7.7 c2 nhin c1', '8.6 c1 nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, D = this.D; this.vt = [0, 1, 2].map((i) => cocLuc(i, ta)); p.nhinRot *= 0.6
        this.vt.forEach((r, i) => { const q = the['c' + i], m = vai['c' + i].m; nin(m, q, ta, D); q.nhinRot = 0; m.x = r.x; m.y = r.y; q.hien *= r.k; q.rot += kep((cocLuc(i, ta + 0.04).x - r.x) / 40, -1, 1) * 9 })
        // Mở màn nhấc cốc giữa cho xem quả táo; cuối màn chính nó hé ra.
        const b = the.c1, s1 = vai.c1.m.s, mo = khoang(ta, 0.22, 1.15, 0.24), he = Math.min(nay((ta - HE[0]) / 0.4), 1 - muot((ta - HE[1]) / 0.22)); b.dy -= (150 * mo + 112 * he) / s1; b.dx += (70 * he) / s1; b.rot += 4 * mo + 27 * he; b.dat = 1 - 0.5 * mo
        const t = the.tao; vai.tao.m.x = this.vt[1].x - 26 * he; vai.tao.m.y = this.vt[1].y - 4; t.hien = (ta > 0.2 && ta < 1.17) || (ta > HE[0] && ta < HE[1] + 0.12) ? 1 : 0; t.nhinRot = 0; t.dat = 0; t.q += 0.05 * S(ta * 22) * khoang(ta, 7.2, 8.3, 0.15)
        // Mắt dõi theo cốc có táo lúc đổi chỗ, rồi chịu thua: tay này gãi đầu, tay kia chỉ hết cốc này tới cốc kia.
        const k = khoang(ta, 1.2, 3.6, 0.15); if (k > 0) { p.gx = tron(p.gx, kep((this.vt[1].x - 512) / 220, -1, 1), k); p.gy = tron(p.gy, 0.8, k) }
        const gai = ta < 7.6 ? S(ta * 15) : 0, doi2 = khoang(ta, 4.7, 5.75, 0.35), gaiDau = khoang(ta, 1.25, 8.5, 0.35), chi = khoang(ta, 3.65, 6.6, 0.35), ch = [4.05, 5.1, 6.05].reduce((s, a) => s + xung(ta, a, a + 0.3), 0)
        // T gãi đầu, P chỉ cốc phải; giữa chừng đổi tay: P gãi đầu, T chỉ cốc trái. Đổi tay thì hạ xuống cạnh người rồi mới đưa lên.
        for (const [t, s, g, c] of [['T', -1, gaiDau * (1 - doi2), doi2], ['P', 1, doi2, chi * (1 - doi2)]]) { const g1 = muot(g * 2 - 1), c1 = muot(c * 2 - 1); tayToi(vai, the, 'muc', t, [512 + s * (104 + 8 * gai), 376 + 13 * gai], g1, { k: 1.15, dai: 74 }); tayToi(vai, the, 'muc', t, [512 + s * 262, 664 + 18 * ch], c1, { k: -0.7, chi: 1, dai: 62 }) }
      },
      dung(x) {
        const nen = daiDat(duoiVai(x.vai.tao.m), 'M-60 716H1084V1100H-60Z', '#d9b27c'), hoi = el(x.truoc, 'g'), cha = x.vai.c0.m.g.parentNode; hoi.innerHTML = `<text x="0" y="96" text-anchor="middle" font-size="290" fill="${M.son}">?</text>`; let cu
        return (ta, the, { hien }) => {
          nen(kep(hien)); const thu = [0, 1, 2].sort((a, b) => this.vt[a].z - this.vt[b].z).join(''); if (cu !== thu) { cu = thu; for (const i of thu) cha.append(x.vai['c' + i].m.g) }
          const z = Math.min(nay((ta - 1.15) / 0.4), nay((this.D - 0.35 - ta) / 0.3)); hoi.style.display = z > 0.01 ? '' : 'none'; hoi.setAttribute('transform', `translate(792 ${f(268 - 14 * Math.abs(S((ta - 3.6) * 2.6)) * khoang(ta, 3.6, 7, 0.4))}) rotate(${f(9 + 6 * S(ta * 2.3))}) scale(${f(Math.max(0, z) * 100) / 100})`)
        }
      },
    },
  })
}
