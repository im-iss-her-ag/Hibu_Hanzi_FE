/* 16 (khuôn mặt). 脸面眼睛目耳鼻口嘴牙胡泪.
   Cho nhóm khác:
     NHAN_VAT.bemat                      cậu bé cận mặt, từ ngực trở lên: đầu và tóc của 'caube', màu da người, áo ba lỗ trắng, có mũi, miệng đóng mở được.
                                         Cùng đơn vị với caube, chân ở y = 0 nằm dưới khung (đáy hình ở y = -10): đặt y khoảng 1200, lon khoảng 7.6.
     DO_CANH.matBe(m)                    bảng điều khiển khuôn mặt của một bemat, đổi trong sua(): { mo, rong, cao, rang, luoi, moi, phong, co, trong, tit, … }
     DO_THEM.bedo mui 1.4 4.6            phần khuôn mặt nháy đỏ từ giây a tới giây b: matca, tai, mui, mat, matT, moi, rang */
{
  const M = MAU_SAC, { goc, sao, tho } = DO_CANH, TOC = '#5a3a24', TOC_DAM = '#432a19', DA = '#dc9f6e', NET = '#b5734a', NET_MIENG = '#8f4f31', HONG = '#6d2422', LUOI = '#d97f8b', VANG = '#e6b23a', VANG_DAM = '#b57c1f', GO = '#a8703c', KIM = '#31414f'
  const E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`
  const xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI)), len = (t, a, d) => muot((t - a) / d), khoang = (t, a, b, r = 0.3) => muot((t - a) / r) * muot((b - t) / r)
  const rung = (t, a, w = 17, k = 6) => (t < a ? 0 : Math.exp(-(t - a) * k) * S((t - a) * w))
  const sua1 = (e, d) => { if (e.cu !== d) e.innerHTML = e.cu = d }
  /** Đưa bàn tay của một vai tới điểm [X, Y] trên sân. u: mức theo từ 0 tới 1. */
  const tayToi = (vai, the, ten, tay, P, u = 1, o = {}) => { const p = the[ten]; p.tay[tay] = { ...phaTay(p.tay[tay], { c: vai[ten].m.vaoRieng(p, P), k: 0.7, ...o }, u), nghi: u < 0.5 ? undefined : false } }
  /** Bác sĩ vươn tua chỉ vào điểm P: tới nơi lúc a + 0.4, chọc nhẹ hai cái, rút về từ giây b. */
  const chiVao = (vai, the, ta, P, a, b, { ai = 'bacsi', tay = 'P', k = 0.5, xa = 26 } = {}) => {
    const m = vai[ai].m, q = the[ai], u = Math.min(nay((ta - a) / 0.42), 1 - muot((ta - b) / 0.45)); if (ta < a || u <= 0) return
    const [vx, vy] = m.d.vai ?? [21, -38], [x0, y0] = m.raSan(q, [phia(tay) * vx, vy]), l = Math.hypot(P[0] - x0, P[1] - y0), n = (ta - a - 0.5) / 0.4, lui = n > 0 && n < 2 ? xa * S(n * PI) ** 2 : 0
    tayToi(vai, the, ai, tay, [P[0] - ((P[0] - x0) / l) * lui, P[1] - ((P[1] - y0) / l) * lui], u, { k, tr: 1, chi: 1 }); q.rot += phia(tay) * 2.5 * u
  }

  /* ================= bemat: cậu bé cận mặt ================= */
  /** Nửa phải của đầu, tới cằm. j: cằm hạ xuống khi há miệng, p: má phồng. */
  const nuaDau = (j = 0, p = 0) => [[17, -115.5], [27, -101], [28.3, -95, 0.6], [34, -93, 0.7], [34.5, -83, 0.7], [28 + p * 1.6, -79.5, 0.6], [21 + p * 7, -71 + j * 0.55 + p * 0.5, 1], [10 + p * 1.5, -63.8 + j * 0.9, 0.7]]
  const nuaMinh = [[8.6, -59.5, 0.6], [13, -56.2, 0.7], [23, -53.5], [28, -47, 0.8], [26.5, -40, 0.6], [22.5, -36, 0.7], [22.5, -10, 0.4]]
  const lat = (q) => q.map(([x, y, k]) => [-x, y, k]).reverse()
  const thanBe = (j, pP = 0, pT = 0) => { const a = [...nuaDau(j, pP), ...nuaMinh], b = [...nuaDau(j, pT), ...nuaMinh]; if (j > 4) for (const q of [a, b]) q[8] = [8.6, -59.5 + (j - 4) * 0.6, 0.6]; return outline([[0, -120], ...a, ...lat(b)]) }
  /** Khuôn mặt: đầu bỏ hai tai. */
  const KHUON_MAT = outline([[0, -120], [17, -115.5], [27, -101], [28, -88], [26.5, -78], [20.5, -69.2], [10, -63.4, 0.8], [0, -62.6], [-10, -63.4, 0.8], [-20.5, -69.2], [-26.5, -78], [-28, -88], [-27, -101], [-17, -115.5]])
  const TAI = 'M25.500-97C30-98 35-95.500 35.500-90C36-84 33-79 27.500-78.500C25-79 24.500-81 25-84Z', VANH_TAI = 'M29.500-91C32-91 33-88 32-85.500C31.300-83.500 30-83 29-82.500'
  const TOC_BE = mien('M-29-92C-35-108-25-122-10-124C-8-130-1-133 5-131C3-128 4-126 6-125C22-123 34-109 29-92C24-94 22-99 21-104C14-98 4-98-2-104C-8-98-16-97-21-101C-22-97-25-93-29-92Z', TOC) + vach('M-2-104C-5-109-5-113-3-117M13-117C18-114 21-110 22-105', TOC_DAM, 1.8)
  const AO_BE = 'M-20.500-62C-18.500-50-19-42-29-35V-3H29V-35C19-42 18.500-50 20.500-62H12C11.500-48 8-43 0-43C-8-43-11.500-48-12-62Z'
  const MUI = (k = 1) => outline([[0, -83.5], [2.6, -80.5], [5.2, -77.4], [3.6, -74.8], [0, -74.2], [-3.6, -74.8], [-5.2, -77.4], [-2.6, -80.5]].map(([x, y]) => [x * k, -78 + (y + 78) * k]))
  /** Viền miệng: nửa rộng w, mép trên y0, sâu h, cuoi: 0 là miệng tròn, 1 là miệng cười mép trên phẳng. */
  const viengMieng = (w, y0, h, cuoi) => { const g = y0 + h * tron(0.45, 0.06, cuoi); return `M${f(-w)} ${f(g)}C${f(-w)} ${f(tron(y0 - h * 0.04, y0 - h * 0.04, cuoi))} ${f(-w * tron(0.6, 0.8, cuoi))} ${f(y0)} 0 ${f(tron(y0, y0 + h * 0.05, cuoi))}C${f(w * tron(0.6, 0.8, cuoi))} ${f(y0)} ${f(w)} ${f(y0 - h * 0.04)} ${f(w)} ${f(g)}C${f(w)} ${f(y0 + h * 0.86)} ${f(w * 0.6)} ${f(y0 + h)} 0 ${f(y0 + h)}C${f(-w * 0.6)} ${f(y0 + h)} ${f(-w)} ${f(y0 + h * 0.86)} ${f(-w)} ${f(g)}Z` }
  DO_CANH.matBe = (m) => { const st = m.mon.find((q) => q.st).st; st.m = m; return st }

  Object.assign(THE_TAY, {
    /** Cậu bé cận mặt: tay buông xuống ngoài khung. */
    beduoi: (s) => ({ c: [s * 29, -10], k: 0.3, dai: 37, nghi: false }),
  })
  Object.assign(NHAN_VAT, {
    bemat: {
      ten: 'Cậu bé (cận mặt)', cao: 1, mat: { y: -88.5, x: 11.5, to: 1.45 }, vai: [24, -47], vayGoc: [44, -92], tuThe: { T: 'beduoi', P: 'beduoi' }, mau: { mau: DA }, mauMat: M.muc, daiMau: [[-140, TOC], [-97, DA], [-49, M.trang]],
      than: { w: 1, h: 1, seed: 23, n: 0, tam: -80, D: thanBe(0) },
      mon: () => {
        const st = { mo: 0, rong: 10, cao: 12, cuoi: 0, rang: 0, luoi: 0, moi: 0, phongT: 0, phongP: 0, mui: 1, co: 1.45, trong: 0, tit: 0, nheo: 0, nhinX: 0, nhinY: 0, domat: 0, domatT: 0, domoi: 0, dorang: 0, domui: 0, ham: 0.34, cong: 3 }, ma = maId('mieng')
        return [
          { lop: 'ao', thu: 0, san: 1, goc: [0, -40], ve: mien(AO_BE, M.trang) + vach('M12-62C11.500-48 8-43 0-43C-8-43-11.500-48-12-62', '#e4dac4', 1.5) },
          { lop: 'than', thu: 0, goc: [0, -87], san: 1, ve: doi(() => vach(VANH_TAI, NET, 1.7)) },
          { lop: 'truoc', thu: 0, san: 1, goc: [0, -100], lac: 0.4, vien: 1, ve: TOC_BE },
          { st, ten: 'mat', lop: 'mat', thu: 0, san: 1, theo: 0.62, goc: [0, -78], ve: '<g></g><g></g>', song: (g, t) => {
            const m = st.m, [mui, mieng] = g.children, j = st.mo * st.cao * st.ham
            sua1(mui, mien(MUI(st.mui), NET) + (st.domui ? `<g opacity="${f(st.domui * 100) / 100}">${mien(MUI(st.mui * 1.04), M.son)}</g>` : ''))
            if (!m) return
            const d = thanBe(j, st.phongP, st.phongT); if (m.dD !== d) { m.than.setAttribute('d', (m.dD = d)) }
            // Miệng: lòng đỏ sẫm, lưỡi, răng, cắt theo viền miệng. Khép hẳn thì mất, trừ khi có môi.
            const w = st.rong * (0.55 + 0.45 * st.mo), h = st.cao * st.mo, y0 = -71.5, V = viengMieng(w, y0, Math.max(0.1, h), st.cuoi)
            let s = ''
            if (st.mo > 0.04) {
              s = `<clipPath id="${ma}"><path d="${V}"/></clipPath><g clip-path="url(#${ma})">${mien(V, HONG)}${st.domoi ? mien(V, M.son, `opacity="${f(st.domoi * 100) / 100}"`) : ''}` + (st.luoi ? E(0, y0 + h * 1.02, w * 0.62, h * 0.36, LUOI) : '')
              if (st.rang) {
                const n = 6, b = (2 * w) / n, hang = (k, r) => { let q = ''; for (let i = 0; i < n; i++) { const x = -w + b * i + 0.22, X = x + b - 0.44, a = k > 0 ? y0 - 2 : y0 + h + 2, c = k > 0 ? y0 + r : y0 + h - r, m = Math.min(1.7, r * 0.4) * k; q += `M${f(x * 10) / 10} ${f(a)}V${f(c - m)}Q${f(x * 10) / 10} ${f(c)} ${f((x + 1.6) * 10) / 10} ${f(c)}H${f((X - 1.6) * 10) / 10}Q${f(X * 10) / 10} ${f(c)} ${f(X * 10) / 10} ${f(c - m)}V${f(a)}Z` } return q }
                if (st.rang === 2) s += mien(`M${-w} ${y0 - 2}H${w}V${f(y0 + h * (st.cuoi ? 0.4 : 0.24))}H${-w}Z`, M.trang)
                else { const D = hang(1, h * 0.5) + hang(-1, h * 0.4); s += mien(D, M.trang) + (st.dorang ? `<g opacity="${f(st.dorang * 100) / 100}">${mien(D, M.son)}</g>` : '') }
              }
              s += '</g>'
            }
            if (st.mo > 0.04) { if (st.domoi) s += vach(V, M.son, 1.2, `opacity="${f(st.domoi * 100) / 100}"`) } else if (st.moi) {
              const Y = y0 + 3, D = `M${f(-w)} ${f(Y - st.cong * 0.5)}Q0 ${f(Y + st.cong)} ${f(w)} ${f(Y - st.cong * 0.5)}`; s += `<g opacity="${f(kep(st.moi) * 100) / 100}">${vach(D, NET_MIENG, 1.8)}${st.domoi ? `<g opacity="${f(st.domoi * 100) / 100}">${vach(D, M.son, 2.8)}</g>` : ''}</g>`
            }
            sua1(mieng, s)
            // Mắt: to nhỏ, con ngươi, nháy đỏ, nhắm tịt.
            m.mat.forEach((e, i) => {
              const cha = e.parentNode, sx = i ? 1 : -1, tr = `translate(${f(sx * m.m.x + 0.3)} ${f(m.m.y)}) scale(${st.co.toFixed(3)} ${(st.co * (1 - st.nheo)).toFixed(3)})`; if (cha.tr !== tr) cha.setAttribute('transform', (cha.tr = tr))
              const cd = m.kmat === 'cham' || m.kmat === 'tron', dam = i ? st.domat : Math.max(st.domat, st.domatT), HN = 'M-5 .2C-4.800-5 4.800-5 5 .2C4.800 4.800-4.800 4.800-5 .2Z'
              let q = ''
              if (st.tit) q = `<path d="M${-sx * 3.4}-2.500L${sx * 2.6} 0L${-sx * 3.4} 2.500" fill="none" transform="scale(-1 1)" stroke-width="1.700"/>`
              else if (cd && st.trong) q = `<path d="${HN}" fill="${M.trang}" stroke="none"/>` + (dam ? `<path d="${HN}" fill="#f3a89b" stroke="none" opacity="${f(dam * 100) / 100}"/>` : '') + `<g transform="translate(${f(st.nhinX * 21) / 10} ${f(st.nhinY * 9) / 10})">${cham(0, 0, 2.6, '#6b3f22', 'stroke="none"')}${cham(-0.9, -0.9, 0.75, M.trang, 'stroke="none"')}</g><path d="${HN}" fill="none" stroke="${NET}" stroke-width=".9"/>` + (dam ? `<path d="${HN}" fill="none" stroke="${M.son}" stroke-width="2.300" opacity="${f(dam * 100) / 100}"/>` : '')
              if (e.q !== q || e.k !== m.kmat) { e.q = q; e.k = m.kmat; e.querySelector('.them')?.remove(); if (q) { const n = el(e, 'g', { class: 'them' }); n.innerHTML = q } if (!cd) e.firstChild.setAttribute('stroke-width', 1.9) }
              e.firstChild.style.display = q ? 'none' : ''
            })
          } },
        ]
      },
    },
  })

  Object.assign(DO_THEM, {
    /** bedo mui 1.4 4.6: phần khuôn mặt của bemat nháy đỏ. mat, matT, moi, rang tô ngay trên hình đang đổi, nên đi qua bảng điều khiển. */
    bedo: (k, phan, a, b) => {
      const s = nhapDo(+a, +b)
      if (phan === 'matca') return [{ lop: 'than', thu: 0, goc: [0, -80], ve: mien(KHUON_MAT, M.son), sang: s }]
      if (phan === 'tai') return [{ lop: 'than', thu: 0, goc: [0, -87], ve: doi(() => mien(TAI, M.son) + vach(VANH_TAI, '#8c2a22', 1.7)), sang: s }]
      return [{ lop: 'sau', thu: 0, ve: '', khoa: { mat: 'domat', matT: 'domatT', moi: 'domoi', moi2: 'domoi', rang: 'dorang', mui: 'domui' }[phan], nhay: s }]
    },
  })
  /** Gọi đầu sua() của mọi cảnh có bemat: trả bảng điều khiển về mặc định, tính phần nháy đỏ, đổi bằng o. */
  const matBe = (vai, ta, o = {}) => { const m = vai.be.m, st = DO_CANH.matBe(m); Object.assign(st, { mo: 0, rong: 10, cao: 12, cuoi: 0, rang: 0, luoi: 0, moi: 0, phongT: 0, phongP: 0, mui: 1, co: 1.45, trong: 0, tit: 0, nheo: 0, nhinX: 0, nhinY: 0, domat: 0, domatT: 0, domoi: 0, dorang: 0, domui: 0, ham: 0.34, cong: 3 }); for (const q of m.mon) if (q.khoa) st[q.khoa] = Math.max(st[q.khoa], q.nhay(ta)); return Object.assign(st, o) }
  /** Tay cậu bé to hơn tua mực một chút, khi giơ lên thì thấy rõ. */
  const tayBe = (m) => { const cu = m.tua.bind(m), tay = new Set([m.tay.T.da, m.tay.P.da]); m.tua = (e, a, b, c, w0, w1, la, z) => (tay.has(e) ? cu(e, a, b, c, w0 * 1.35, w1 * 1.35, la * 0.7, z) : cu(e, a, b, c, w0, w1, la, z)) }
  /** Bố cục chung: bác sĩ bên trái, cậu bé bên phải và to hơn, cả hai cùng khung cận. */
  const KHUNG = { lon: 7.6, dat: 1200 }, BE = { ai: 'bemat', x: 700 }, BS = { x: 212, y: 1086, lon: 0.63, the: { T: 'nghi' } }

  /** Kính lúp: vòng vàng, cán chếch xuống bên trái. trong: chuỗi SVG nhìn thấy qua kính (tâm ở 0,0). Trả về { g, phong, dat(X, Y, k), tay(X, Y) }. */
  const kinhLup = (x, R, trong = '') => {
    const kl = x.el(x.truoc, 'g'), id = maId('kl'), q = R / 124
    kl.innerHTML = `<clipPath id="${id}"><circle r="${R}"/></clipPath><g transform="scale(${f(q * 100) / 100})">${vach('M-96 80L-188 154', '#5c3a20', 27) + vach('M-102 85L-184 151', GO, 17)}</g><circle r="${R}" fill="#dcebe6"/><g clip-path="url(#${id})"><g>${trong}</g></g><circle r="${R}" fill="none" stroke="${VANG}" stroke-width="${f(16 * q)}"/><path d="M${f(-84 * q)} ${f(-40 * q)}A${f(94 * q)} ${f(94 * q)} 0 0 1 ${f(-36 * q)} ${f(-86 * q)}" fill="none" stroke="${M.trang}" stroke-width="${f(12 * q)}" stroke-linecap="round" opacity=".85"/>`
    return { g: kl, phong: kl.children[3].firstChild, dat(X, Y, k) { kl.style.display = k > 0.01 ? '' : 'none'; kl.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${f(k * 100) / 100})`) } }
  }
  const canKinh = (X, Y, R, k = 1) => [X - 168 * (R / 124) * k, Y + 138 * (R / 124) * k]

  Object.assign(CANH, {
    /* ================= 眼: nhìn theo đầu tua ================= */
    眼: {
      ...KHUNG, D: 8.6, vai: { be: { ...BE, them: ['bedo mat 1.15 5.15'] }, bacsi: BS },
      dien: ['0.9 bacsi nhin be', '5.5 be chop', '5.85 be chop', '6.3 be mat vui 1.4', '6.4 bacsi gat', '6.5 bacsi mat vui 1.2', '7.6 bacsi nhin ta'],
      /** Đầu tua: đưa sang phải, sang trái, sang phải rồi rút về. */
      tua: (ta) => { const u = (ta - 1.35) / 3.7, k = kep(u); return [700 - 236 * C(k * 3 * PI) * 1, 800 - 26 * S(k * 6 * PI)] },
      sua(the, ta, vai) {
        const P = this.tua(ta), z = khoang(ta, 1, 5.5, 0.4), st = matBe(vai, ta, { trong: 1, co: 1.45 }), q = the.be
        tayToi(vai, the, 'bacsi', 'P', P, Math.min(nay((ta - 0.85) / 0.45), 1 - len(ta, 5.15, 0.45)), { k: 0.55, tr: 1, chi: 1 })
        const nx = ((P[0] - 700) / 236) * z, ny = 0.75 * z; st.nhinX = nx; st.nhinY = ny; q.gx = nx * 0.35; q.gy = ny * 0.15; q.rot += nx * 1.6
      },
    },
    /* ================= 牙: con sâu bé tí trong chiếc răng ================= */
    牙: {
      ...KHUNG, D: 9.2, vai: { be: { ...BE, them: ['bedo rang 1.15 4.3'] }, bacsi: BS }, R: 166,
      dien: ['0.9 bacsi nhin be', '4.6 be nhin xuong', '5.75 bacsi mat tron 0.9', '5.75 bacsi nhay 1 16', '7 bacsi mat vui 1.3', '7.2 be nhin ta', '7.4 be mat vui 1.2'],
      kinh: (ta) => { const u = len(ta, 3.9, 0.65) * (1 - len(ta, 8.1, 0.5)), g = rung(ta, 5.75, 26, 5) * 14; return [tron(330, 668, u) - g, tron(800, 782, u) - 20 * S(u * PI), nay((ta - 3.5) / 0.4) * (1 - len(ta, 8.45, 0.3)), u] },
      sua(the, ta, vai) {
        const k = nay((ta - 0.55) / 0.45) * (1 - len(ta, 8.6, 0.3)); matBe(vai, ta, { mo: k, rong: 15, cao: 12.5, cuoi: 1, rang: 1 })
        chiVao(vai, the, ta, [596, 690], 0.8, 2); const [X, Y, h] = this.kinh(ta); if (h > 0.01) tayToi(vai, the, 'bacsi', 'P', canKinh(X, Y, this.R), kep(len(ta, 3.35, 0.3) * (1 - len(ta, 8.5, 0.3))), { k: 0.6, tr: 1 })
      },
      dung(x) {
        // Ba chiếc răng to trên nướu hồng, răng giữa có cái hốc, sâu con thò đầu ra vẫy.
        const NUOU = '#c9666b', rang = (X, w, m) => mien(goc([[X - w, -210, 10], [X + w, -210, 10], [X + w + 4, 44, 34], [X, 62, 10], [X - w - 4, 44, 34]].map(([a, b, c]) => [a, b > 0 ? b + 26 : b, c])), m)
        const kl = kinhLup(x, this.R, `<path d="M-230-230H230V230H-230Z" fill="${HONG}"/>${rang(-166, 72, '#f1e8d6')}${rang(166, 72, '#f1e8d6')}${rang(0, 84, M.trang)}<path d="M-230-230H230V-116C190-92 110-92 86-122C48-88-48-88-86-122C-110-92-190-92-230-116Z" fill="${NUOU}"/><path d="M-230 230V150C-170 124-40 124 0 146C40 124 170 124 230 150V230Z" fill="${LUOI}"/>${E(2, 0, 54, 45, '#3d1c14')}<g class="sau"></g>`)
        const sau = kl.phong.querySelector('.sau'), id = maId('hoc'), LA = '#a5c552', LA_DAM = '#7c9f38'
        return (ta, the, { hien }) => {
          const [X, Y, k] = this.kinh(ta); kl.dat(X, Y, k * kep(hien * 3)); if (k <= 0.01) return
          const u = nay((ta - 5.2) / 0.45) * (1 - len(ta, 8, 0.3)), v = S((ta - 5.9) * 11) * khoang(ta, 5.8, 7.6, 0.2), nh = 1 - 0.9 * (xung(ta, 5.55, 5.72) + xung(ta, 7.7, 7.86)), cuoi = ta > 6.3 && ta < 7.5, y = tron(70, 0, u), ng = S(ta * 5) * 3 * u
          sua1(sau, `<clipPath id="${id}"><path d="M-160-160H160V0H56A54 45 0 0 1-52 0H-160Z"/></clipPath><g clip-path="url(#${id})"><g transform="translate(${f(ng)} ${f(y)}) rotate(${f(ng * 1.2)} 0 20) translate(0 -8) scale(1.35)">`
            + (u < 0.75 ? '' : vach(`M22-4C40-6 50-22 ${f(56 + v * 9)} ${f(-46 + Math.abs(v) * 4)}`, LA, 11))
            + vach('M-9-52C-10-66-16-72-24-74M9-52C10-66 16-72 24-74', LA_DAM, 5) + cham(-25, -75, 6.5, M.nghe) + cham(25, -75, 6.5, M.nghe)
            + E(0, 34, 25, 24, LA_DAM) + E(0, 14, 27, 22, LA) + E(0, -26, 33, 31, LA)
            + (cuoi ? vach('M-19-24Q-12-34-5-24M5-24Q12-34 19-24', M.muc, 5) : [-12, 12].map((e) => E(e, -27, 6, 6 * nh, M.muc) + (nh > 0.6 ? cham(e + 2, -29, 2, M.trang) : '')).join('')) + '</g></g>' + E(-46, 14, 13 * kep((u - 0.75) * 4), 10 * kep((u - 0.75) * 4), LA))
        }
      },
    },
    /* ================= 耳: tiếng còi ================= */
    耳: {
      ...KHUNG, D: 8.6, vai: { be: { ...BE, x: 668, y: 1150, lon: 0.88, them: ['bedo tai 1.15 4.3', 'betay T', 'betay P'] }, bacsi: { ...BS, x: 204 } },
      dien: ['0.9 bacsi nhin be', '4.35 bacsi mat ngu 1.9', '4.3 be mat tron 0.45', '6.5 be nhin bacsi', '6.6 bacsi mat vui 1.2', '7.5 be nhin ta', '7.7 bacsi nhin ta'],
      sua(the, ta, vai) {
        const st = matBe(vai, ta), k = nay((ta - 4.55) / 0.34) * (1 - len(ta, 6.75, 0.45)), t = khoang(ta, 4.45, 6.25, 0.18), q = the.be; st.tit = ta > 4.72 && ta < 6.3 ? 1 : 0
        chiVao(vai, the, ta, [444, 592], 0.8, 2)
        for (const [n, s] of [['T', -1], ['P', 1]]) { q.tay[n] = phaTay(q.tay[n], { c: [s * 33.5, -84], k: 0.8, dai: 44, tr: 1 }, k); const v = S(PI * kep(k)); q.tay[n].c = [q.tay[n].c[0] + s * 9 * v, q.tay[n].c[1]] } // Tay đi vòng ra ngoài, không co cụm ở vai.
        q.dx += S(ta * 46) * 0.35 * t; q.q += 0.035 * t; q.dy += 3 * k * 0.6
        // Lấy hơi rồi thổi: người phồng lên, chúi về phía cậu bé.
        const b = the.bacsi, C0 = vai.bacsi.m.raSan(b, [27, -47]); tayToi(vai, the, 'bacsi', 'P', C0, nay((ta - 3.1) / 0.4) * (1 - len(ta, 6.7, 0.4)), { k: 1.2, dai: 50, tr: 1 }); b.q += -0.05 * khoang(ta, 3.8, 4.4, 0.25) + 0.05 * khoang(ta, 4.4, 6.2, 0.15) + S(ta * 40) * 0.006 * t; b.rot += 5 * khoang(ta, 4.35, 6.3, 0.2) - 3 * khoang(ta, 3.7, 4.4, 0.2)
      },
      dung(x) {
        tayBe(x.vai.be.m); const g = x.el(x.truoc, 'g'), w = x.el(x.truoc, 'g'), be = x.vai.be.m, tayDo = be.mon.filter((q) => q.lop === 'cam')
        g.innerHTML = `<g>${mien('M-34-19H6V-1H-34Z', M.nghe, 'stroke="#dda033" stroke-width="6" stroke-linejoin="round"')}${cham(16, 6, 25, M.nghe, vienGiay(0))}${mien('M-12-22H4V-8H-12Z', VANG_DAM)}${cham(16, 6, 10, VANG_DAM)}</g>`
        return (ta, the, { hien }) => {
          const m = x.vai.bacsi.m, p = tho(m, the.bacsi, ta, 8.6), [X, Y] = m.raSan(p, [12, -51]), k = nay((ta - 3.3) / 0.35) * (1 - len(ta, 6.75, 0.3)) * kep(hien)
          g.style.display = k > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(${f(X + 22)} ${f(Y)}) rotate(${f(-14 + the.bacsi.rot)}) scale(${f(k * 160) / 100})`); tayDo.forEach((q) => (q.sang = () => (the.be.tay.T.c[1] < -34 ? 1 : 0)))
          const A = (-52 * PI) / 180, O = [X + 84, Y - 22]; sua1(w, Array.from({ length: 8 }, (_, i) => { const u = (ta - 4.4 - i * 0.24) / 0.8; if (u <= 0 || u >= 1) return ''; const r = 60 + 280 * u, d = 0.42, q = (a) => `${f(O[0] + r * C(a))} ${f(O[1] + r * S(a))}`; const D = `M${q(A - d)}A${f(r)} ${f(r)} 0 0 1 ${q(A + d)}`, o = f(Math.min(1, u * 8, (1 - u) * 5) * 100) / 100; return vach(D, VANG_DAM, f(26 - 4 * u), `opacity="${o}"`) + vach(D, M.trang, f(16 - 3 * u), `opacity="${o}"`) }).join(''))
        }
      },
    },
    /* ================= 目: bảng đo thị lực ================= */
    目: {
      ...KHUNG, D: 9.4, vai: { be: { ...BE, x: 712, them: ['bedo matT 1.15 4.3', 'chemat P'] }, bacsi: BS },
      dien: ['0.9 bacsi nhin be', '4.3 bacsi nhin len', '8.1 bacsi mat vui 0.9', '7 bacsi nhin be', '8 be nhin ta'],
      sua(the, ta, vai) {
        const n = khoang(ta, 5, 7.9, 0.35), toi = len(ta, 6.1, 0.8) * (1 - len(ta, 7.9, 0.6)), st = matBe(vai, ta, { trong: 1, co: 1.45 }), q = the.be, x = khoang(ta, 4.2, 8, 0.3)
        st.nhinX = -x; st.nhinY = -0.1 * x; st.nheo = 0.5 * n * (1 - 0.35 * xung(ta, 5.5, 5.9)); q.gx = -0.5 * x; q.gy = -0.1 * x
        q.dx -= 11 * toi; q.rot -= 5 * toi + 1.5 * n; q.hien = 1 + 0.05 * toi
        q.tay.P = phaTay(q.tay.P, { c: [16, -67], k: 0.6, dai: 30, tr: 1 }, nay((ta - 0.7) / 0.4) * (1 - len(ta, 8.5, 0.35)))
        const H = [[226, 178], [226, 322], [226, 418], [226, 488]], i = ta < 4.9 ? 0 : ta < 5.4 ? 1 : ta < 5.9 ? 2 : 3
        chiVao(vai, the, ta, [574, 552], 0.8, 2)
        let P = [96, 176]; for (const [t, y] of [[4.95, 322], [5.4, 418], [5.85, 488]]) P[1] = tron(P[1], y, len(ta, t, 0.22)); tayToi(vai, the, 'bacsi', 'T', [P[0] + 6 * S(ta * 9), P[1] + 10], nay((ta - 4.2) / 0.42) * (1 - len(ta, 7.9, 0.4)), { k: 0.5, tr: 1, chi: 1 })
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), chuE = (X, Y, a, g) => `<g transform="translate(${X} ${Y}) rotate(${g}) scale(${a / 5})">${mien('M-2.500-2.500H2.500V-1.500H-1.500V-.5H2.500V.5H-1.500V1.500H2.500V2.500H-2.500Z', M.muc)}</g>`
        g.innerHTML = vach('M226 24V70', M.nau, 6) + mien(goc([[84, 74, 14], [368, 74, 14], [368, 540, 14], [84, 540, 14]]), M.trang) + mien(goc([[72, 60, 10], [380, 60, 10], [380, 90, 10], [72, 90, 10]]), GO)
          + chuE(226, 178, 104, 0) + [[-52, 90], [52, 180]].map(([d, r]) => chuE(226 + d, 322, 62, r)).join('') + [[-74, 0], [0, -90], [74, 180]].map(([d, r]) => chuE(226 + d, 418, 38, r)).join('') + [[-81, 180], [-27, 90], [27, 0], [81, -90]].map(([d, r]) => chuE(226 + d, 488, 20, r)).join('')
        return (ta, the, { hien }) => { tayBeMot(x.vai.be.m); g.style.display = hien > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(226 24) rotate(${f((1 - kep(hien)) * -10 + 5 * rung(ta, 0.7, 9, 2.6))}) scale(${f(hien * 100) / 100}) translate(-226 -24)`) }
      },
    },
    /* ================= 睛: con ngươi co lại khi có ánh sáng ================= */
    睛: {
      ...KHUNG, D: 9, vai: { be: BE, bacsi: BS }, R: 178,
      dien: ['0.9 bacsi nhin be', '7.5 bacsi gat', '7.6 bacsi mat vui 0.9', '8.2 be nhin ta'],
      kinh: (ta) => { const u = len(ta, 0.6, 0.5) * (1 - len(ta, 8.05, 0.5)); return [tron(350, 590, u), tron(790, 527, u) - 16 * S(u * PI), nay((ta - 0.4) / 0.35) * (1 - len(ta, 8.35, 0.3))] },
      den: (ta) => khoang(ta, 5.2, 6.75, 0.1),
      sua(the, ta, vai) {
        matBe(vai, ta); const [X, Y] = this.kinh(ta)
        tayToi(vai, the, 'bacsi', 'P', canKinh(X, Y, this.R), kep(len(ta, 0.3, 0.3) * (1 - len(ta, 8.4, 0.3))), { k: 0.6, tr: 1 })
        tayToi(vai, the, 'bacsi', 'T', [126, 452], nay((ta - 4.45) / 0.45) * (1 - len(ta, 7.15, 0.4)), { k: 0.35, tr: 1 })
        the.be.nham = Math.max(the.be.nham, xung(ta, 7.85, 8.02))
      },
      dung(x) {
        // Con mắt to trong kính: lòng trắng, tròng nâu có tia, con ngươi co giãn, đốm sáng. Mí là hai mảng da khép vào khi chớp.
        const tia = Array.from({ length: 20 }, (_, i) => `<g transform="rotate(${i * 18})">${vach('M0-50V-66', '#7a4a26', 6)}</g>`).join(''), den = x.el(x.truoc, 'g'), nhap = nhapDo(1.15, 4.75)
        const kl = kinhLup(x, this.R, `<circle r="200" fill="${DA}"/><g class="tron"><path d="M-144 4C-138-132 138-132 144 4C138 126-138 126-144 4Z" fill="${M.trang}"/><g class="trong"><circle r="78" fill="#a8683a"/><circle r="78" fill="none" stroke="#7a4a26" stroke-width="9"/>${tia}<circle class="nguoi" fill="${M.muc}"/><circle class="do" fill="${M.son}"/>${cham(-26, -30, 13, M.trang)}</g><path d="M-144 4C-138-132 138-132 144 4C138 126-138 126-144 4Z" fill="none" stroke="${NET}" stroke-width="9"/></g>`)
        const trong = kl.phong.querySelector('.trong'), nguoi = kl.phong.querySelector('.nguoi'), do1 = kl.phong.querySelector('.do'), mat = kl.phong.querySelector('.tron')
        return (ta, the, { hien }) => {
          const [X, Y, k] = this.kinh(ta), h = kep(hien * 2); kl.dat(X, Y, k * h)
          const co = 1 - 0.62 * nay((ta - 5.24) / 0.3) * (1 - len(ta, 6.85, 0.5)) + 0.16 * xung(ta, 6.9, 7.9), r = 42 * co + S(ta * 3) * 0.8; nguoi.setAttribute('r', f(r)); do1.setAttribute('r', f(r)); do1.style.opacity = f(nhap(ta) * 100) / 100
          trong.setAttribute('transform', `translate(${f(the.be.gx * 34 + 3 * S(ta * 1.3))} ${f(the.be.gy * 20)})`)
          const ch = Math.max(xung(ta, 1.25, 1.45), xung(ta, 5.02, 5.2) * 0.6, xung(ta, 7.85, 8.02)); mat.setAttribute('transform', `scale(1 ${f((1 - 0.94 * ch) * 100) / 100})`)
          // Đèn soi: thân bút, đầu sáng, luồng sáng tới vành kính.
          const m = x.vai.bacsi.m, [a, b] = m.raSan(tho(m, the.bacsi, ta, 9), the.bacsi.tay.T.c), z = nay((ta - 4.5) / 0.35) * (1 - len(ta, 7.1, 0.35)) * h, s = this.den(ta); den.style.display = z > 0.01 ? '' : 'none'; den.setAttribute('transform', `translate(${f(a)} ${f(b)}) rotate(12) scale(${f(z * 100) / 100})`)
          sua1(den, (s > 0.02 ? `<path d="M128-24L322-104V104L128 24Z" fill="#f7dc8c" opacity="${f(s * 0.85 * 100) / 100}"/>` : '') + mien(goc([[-44, -17, 8], [76, -17, 4], [76, 17, 4], [-44, 17, 8]]), KIM) + mien(goc([[72, -20, 4], [126, -30, 6], [126, 30, 6], [72, 20, 4]]), M.bac) + E(126, 0, 8, 27, s > 0.3 ? '#fff3c4' : M.xam) + vach('M20-17V17', M.nghe, 7, 'style="stroke-linecap:butt"') + E(-4, 0, 19, 23, M.muc))
        }
      },
    },
    /* ================= 脸: chụp một tấm chân dung ================= */
    脸: {
      ...KHUNG, D: 9, vai: { be: { ...BE, them: ['bedo matca 1.15 4.3'] }, bacsi: { ...BS, them: ['mayanhbs P'] } },
      dien: ['0.9 bacsi nhin be', '4.5 be nhin bacsi', '4.95 be nhin ta', '5.15 be mat vui 0.7', '5.05 bacsi mat ngu 0.5', '6.4 be nhin trai', '6.5 bacsi nhin len', '7.2 be mat vui 1.2', '7.3 bacsi mat vui 1.1', '7.8 bacsi nhin ta', '8.4 be nhin ta'],
      sua(the, ta, vai) {
        const k = nay((ta - 4.85) / 0.35) * (1 - len(ta, 6, 0.35)) + nay((ta - 7.1) / 0.35) * (1 - len(ta, 8.3, 0.3)); matBe(vai, ta, { mo: kep(k, 0, 1.1), rong: 8, cao: 7, cuoi: 1, rang: 2 }); the.be.rot += 3 * k; the.be.dx -= 3 * k
        chiVao(vai, the, ta, [560, 612], 0.8, 2); const n = nay((ta - 4.15) / 0.4) * (1 - len(ta, 5.95, 0.4)); if (ta > 3.4) tayToi(vai, the, 'bacsi', 'P', [388, 720 + 5 * rung(ta, 5.3, 30, 7)], n, { k: 0.8, tr: 1 })
        this.may = nay((ta - 4) / 0.3) * (1 - len(ta, 6, 0.3)); vai.bacsi.m.mon.find((q) => q.ten === 'mayanh').co = this.may
      },
      dung(x) {
        const a = x.el(x.sau, 'g'), loe = x.el(x.truoc, 'g'), D = thanBe(2.4)
        const chan = `<g transform="translate(0 262) scale(3)">${mien(D, DA)}${doi(() => vach(VANH_TAI, NET, 1.7))}${mien(MUI(1), NET)}${mien(viengMieng(8, -71.5, 7, 1), HONG)}${mien('M-7.800-71.600Q0-70.400 7.800-71.600L7.400-68.600H-7.400Z', M.trang)}${doi(() => vach('M6-86.500Q11.500-94 17-86.500', M.muc, 2.9))}${mien(AO_BE, M.trang)}${TOC_BE}</g>`, id = maId('anh')
        a.innerHTML = `<clipPath id="${id}"><path d="M-118-150H118V92H-118Z"/></clipPath>${mien(goc([[-140, -172, 10], [140, -172, 10], [140, 158, 10], [-140, 158, 10]]), M.trang)}${mien('M-118-150H118V92H-118Z', '#9cc3dc')}<g clip-path="url(#${id})">${chan}</g><path class="mo" d="M-118-150H118V92H-118Z" fill="#fffdf6"/>`
        const mo = a.querySelector('.mo')
        return (ta, the, { hien }) => {
          // Ảnh chui ra từ máy, lớn dần rồi lơ lửng phía trên bác sĩ, hình hiện dần như ảnh lấy ngay.
          const u = len(ta, 5.65, 0.7), h = kep(hien) * (1 - len(ta, 8.45, 0.35)), n = S(ta * 1.8) * 1.4; a.style.display = u > 0.01 && h > 0.01 ? '' : 'none'; a.setAttribute('transform', `translate(${f(tron(400, 222, u))} ${f(tron(690, 268, u) - 40 * S(u * PI))}) rotate(${f(tron(18, -6, nay(u)) + n)}) scale(${f((0.15 + 0.93 * nay(u)) * h * 100) / 100})`); mo.style.opacity = f((1 - len(ta, 6.2, 0.7)) * 100) / 100
          const l = ta > 5.25 && ta < 5.75 ? 1 - (ta - 5.25) / 0.5 : 0; sua1(loe, l ? `<path d="M0 0H1024V1024H0Z" fill="${M.trang}" opacity="${f(l * l * 75) / 100}"/>` + `<g transform="translate(452 640) rotate(${f(l * 30)}) scale(${f(muot(l * 1.6) * 100) / 100})">${mien('M' + Array.from({ length: 16 }, (_, i) => { const r = i % 2 ? 40 : i % 4 ? 88 : 126, g = (i * PI) / 8; return `${f(S(g) * r)} ${f(-C(g) * r)}` }).join('L') + 'Z', M.trang)}</g>` : '')
        }
      },
    },
    /* ================= 口: há miệng kêu Aaa ================= */
    口: {
      ...KHUNG, D: 8.8, vai: { be: { ...BE, them: ['bedo moi 1.15 4.75'] }, bacsi: BS },
      dien: ['0.9 bacsi nhin be', '4.6 be nhin len', '7.2 be nhin ta', '7.3 be chop', '7.5 bacsi gat', '7.6 bacsi mat vui 0.9'],
      sua(the, ta, vai) {
        const a = khoang(ta, 5, 7, 0.25), k = nay((ta - 0.5) / 0.45) * (1 - len(ta, 7.25, 0.4)); matBe(vai, ta, { mo: k * (0.92 + 0.08 * a + 0.03 * S(ta * 22) * a), rong: 9, cao: 13, cuoi: 0, rang: 2, luoi: 1, ham: 0.62 })
        chiVao(vai, the, ta, [614, 706], 0.8, 2); tayToi(vai, the, 'bacsi', 'P', [404, 800], ta > 3.2 ? nay((ta - 4) / 0.4) * (1 - len(ta, 7.2, 0.4)) : 0, { k: 0.8, tr: 1 }); the.be.rot += 2 * a
      },
      dung(x) {
        const den = x.el(x.truoc, 'g'), chu = x.el(x.truoc, 'g'); chu.innerHTML = [['A', 150], ['a', 128], ['a', 104], ['a', 84]].map(([c, co]) => `<text text-anchor="middle" font-size="${co}" y="${co * 0.34}" fill="${M.muc}">${c}</text>`).join(''); const DICH = [[118, 176], [236, 236], [336, 306], [414, 384]]
        return (ta, the, { hien }) => {
          const m = x.vai.bacsi.m, [a, b] = m.raSan(tho(m, the.bacsi, ta, 8.8), the.bacsi.tay.P.c), h = kep(hien), z = nay((ta - 3.95) / 0.35) * (1 - len(ta, 7.15, 0.3)) * h, s = khoang(ta, 4.5, 7, 0.12)
          den.style.display = z > 0.01 ? '' : 'none'; den.setAttribute('transform', `translate(${f(a)} ${f(b)}) rotate(-21) scale(${f(z * 82) / 100})`)
          sua1(den, (s > 0.02 ? `<path d="M128-22L300-58Q330 0 300 58L128 22Z" fill="#fbe7a4" opacity="${f(s * 62) / 100}"/>` : '') + mien(goc([[-44, -17, 8], [76, -17, 4], [76, 17, 4], [-44, 17, 8]]), KIM) + mien(goc([[72, -20, 4], [126, -30, 6], [126, 30, 6], [72, 20, 4]]), M.bac) + E(126, 0, 8, 27, s > 0.3 ? '#fff3c4' : M.xam) + vach('M34-17V17', M.nghe, 7, 'style="stroke-linecap:butt"') + E(0, 0, 21, 25, M.muc))
          ;[...chu.children].forEach((e, i) => { const u = (ta - 4.95 - i * 0.22) / 0.75, v = 1 - Math.pow(1 - kep(u), 3), k = nay(u * 1.3) * (1 - len(ta, 7.05 + i * 0.07, 0.3)) * h, [X, Y] = DICH[i]; e.style.display = k > 0.01 ? '' : 'none'; e.setAttribute('transform', `translate(${f(tron(640, X, v))} ${f(tron(660, Y, v) + 9 * S(ta * 7 - i))}) rotate(${f(-9 + 5 * S(ta * 5 + i))}) scale(${f(k * 100) / 100})`) })
        }
      },
    },
    /* ================= 嘴: đớp miếng táo, nhai phồng má ================= */
    嘴: {
      ...KHUNG, D: 9.2, vai: { be: { ...BE, them: ['bedo moi 1.15 3.85', 'bedo moi2 5.35 7.9'] }, bacsi: BS },
      dien: ['0.9 bacsi nhin be', '3.6 be nhin bacsi', '4.95 be nhin ta', '5.6 be mat vui 2.1', '6 bacsi mat vui 1.4', '8.2 bacsi nhin ta'],
      /** Miếng táo: từ tay bác sĩ tới miệng. */
      tao: (ta) => { const u = len(ta, 3.5, 0.75), v = kep((ta - 4.62) / 0.16); return [tron(tron(400, 566, u), 696, v), tron(840, 722, u) - 6 * S(ta * 3) * (1 - v) - 40 * v, u, v] },
      sua(the, ta, vai) {
        const ha = nay((ta - 0.45) / 0.4) * (1 - muot((ta - 4.74) / 0.1)), n = khoang(ta, 5, 7.9, 0.2), w = ta * 10.5, het = 1 - len(ta, 8.35, 0.3), [X, Y, , v] = this.tao(ta), moi = het
        matBe(vai, ta, { mo: ha, rong: ha > 0.04 ? tron(8.5, 11.5, kep((ta - 4) / 0.3)) : 6 + 0.9 * S(w) * n, cao: tron(7.5, 13.5, kep((ta - 4) / 0.3)), cuoi: 1 - kep((ta - 4) / 0.3), rang: 2, luoi: 1, moi, cong: 2.4 + 1.5 * S(w * 2) * n, ham: tron(0.34, 0.62, kep((ta - 4) / 0.3)), phongP: n * (0.55 + 0.45 * S(w / 2)), phongT: n * (0.55 - 0.45 * S(w / 2)) })
        the.be.q += 0.012 * n * S(w); chiVao(vai, the, ta, [614, 676], 0.95, 2.1)
        tayToi(vai, the, 'bacsi', 'P', [v > 0 ? 520 : X - 44, v > 0 ? 742 : Y + 18], ta > 2.6 ? nay((ta - 3.05) / 0.4) * (1 - len(ta, 5.1, 0.45)) : 0, { k: 0.7, tr: 1 })
        the.be.rot -= 5 * khoang(ta, 4.35, 4.95, 0.2); the.be.dx -= 2 * khoang(ta, 4.35, 4.95, 0.2)
      },
      dung(x) {
        // Miếng táo xanh: vỏ xanh nên không tranh với cái mồm đỏ.
        const g = x.el(x.truoc, 'g'), v1 = x.el(x.truoc, 'g'); g.innerHTML = `<g ${vienGiay(7)}>${mien('M-66-24C-52 40 52 40 66-24C40-12-40-12-66-24Z', '#86ad4b')}</g>${mien('M-66-24C-46 22 46 22 66-24C40-34-40-34-66-24Z', '#fbf3d8')}${mien('M-13-14C-8-20 8-20 13-14C6-6-6-6-13-14Z', '#e6d6a6')}${E(-5, -14, 3, 4.5, '#6a4128')}${E(6, -14, 3, 4.5, '#6a4128')}`
        return (ta, the, { hien }) => {
          const [X, Y, , v] = this.tao(ta), k = nay((ta - 3.1) / 0.35) * (1 - muot((v - 0.55) / 0.45)) * kep(hien); g.style.display = k > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(-14 + 14 * v)}) scale(${f(k * (1 - 0.35 * v) * 118) / 100})`)
          sua1(v1, Array.from({ length: 6 }, (_, i) => { const u = (ta - 5.3 - i * 0.43) / 0.6; if (u <= 0 || u >= 1) return ''; const s = i % 2 ? 1 : -1; return cham(f(700 + s * (74 + 62 * u)), f(676 - 40 * u + 120 * u * u), f(8 * (1 - u * u)), i % 3 ? '#fbf3d8' : '#86ad4b') }).join(''))
        }
      },
    },
    /* ================= 鼻: ngửi mùi bánh ================= */
    鼻: {
      ...KHUNG, D: 9.2, vai: { be: { ...BE, x: 716, them: ['bedo mui 1.15 4.3'] }, bacsi: BS },
      dien: ['0.9 bacsi nhin be', '4.4 be nhin bacsi', '5.4 be mat ngu 2.3', '7.7 be mat vui 1', '6.6 bacsi mat vui 1.3', '8.4 bacsi nhin ta'],
      hit: (ta) => [5.45, 5.95, 6.45, 7].reduce((s, t) => s + xung(ta, t, t + 0.36), 0),
      sua(the, ta, vai) {
        const h = this.hit(ta), u = khoang(ta, 5.2, 7.7, 0.4), q = the.be; matBe(vai, ta, { mui: 1 + 0.42 * nay((ta - 0.45) / 0.4) * (1 - len(ta, 8.6, 0.3)) + 0.2 * h }); if (u > 0) { q.gx = tron(q.gx, -0.45, u); q.gy = tron(q.gy, -0.5 * (0.4 + h), u) }
        q.dx -= 2 * u; q.dy -= 1.6 * h; q.rot -= 2.5 * u
        chiVao(vai, the, ta, [666, 624], 0.8, 2); if (ta > 3.2) tayToi(vai, the, 'bacsi', 'P', [404, 876], nay((ta - 3.75) / 0.45) * (1 - len(ta, 8.35, 0.35)), { k: 0.8, tr: 1 })
      },
      dung(x) {
        // Ổ bánh vừa ra lò trên đĩa, làn hương trắng uốn lượn bay vào mũi.
        const g = x.el(x.truoc, 'g'), h = x.el(x.truoc, 'g')
        g.innerHTML = `<g ${vienGiay(8)}>${mien('M-104-14C-80 14 80 14 104-14Q0-26-104-14Z', M.lam)}</g>${mien('M-84-14C-98-58-52-96 0-96C52-96 98-58 84-14Q0 0-84-14Z', '#d9963f')}${mien('M-66-44C-62-70-34-84-4-85C-26-74-46-62-52-40C-55-32-66-34-66-44Z', '#eebd6c')}${vach('M-28-80C-18-66-18-52-24-40M6-84C16-70 16-54 10-42M40-74C48-62 48-50 43-40', '#a9682a', 8)}`
        return (ta, the, { hien }) => {
          const m = x.vai.bacsi.m, [a, b] = m.raSan(tho(m, the.bacsi, ta, 9.2), the.bacsi.tay.P.c), k = nay((ta - 3.7) / 0.35) * (1 - len(ta, 8.3, 0.3)) * kep(hien); g.style.display = k > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(${f(a)} ${f(b - 12)}) rotate(${f(3 * S(ta * 2))}) scale(${f(k * 104) / 100})`)
          const be = x.vai.be.m, [X, Y] = be.raSan(the.be, [the.be.gx * 4.2, -77 + the.be.gy * 4]), P0 = [a, b - 130]
          sua1(h, [0, 1].map((j) => { const A = [P0[0] - 34 + j * 68, P0[1]], B = [A[0] - 16 + j * 30, Y + 80], q = (v) => { const w = 1 - v, l = S(v * 7.5 - ta * 4.5 + j * 2.4) * 20 * S(v * PI); return [w * w * A[0] + 2 * w * v * B[0] + v * v * (X - 40) + l * (1 - v), w * w * A[1] + 2 * w * v * B[1] + v * v * (Y + 4) + l * v] }, da = len(ta, 4.5 + j * 0.25, 0.9), cat = len(ta, 7.1 + j * 0.15, 0.7); if (da < 0.02 || cat > 0.98) return ''; let d = ''; for (let i = 0; i <= 30; i++) d += (i ? 'L' : 'M') + q(tron(cat, da, i / 30)).map(f).join(' '); return vach(d, M.trang, 15) }).join(''))
        }
      },
    },
    /* ================= 面: mặt người, mặt đồng hồ, mặt trống, mặt bàn, và bát mì ================= */
    面: {
      lon: 5, dat: 884, D: 10.8, vai: {
        muc: { x: 512, them: ['matmuc'] }, dongho: { x: 730, y: 868, lon: 0.72, rieng: 1, them: ['matvat dongho 3.5'] }, trongquan: { x: 726, y: 850, lon: 0.8, rieng: 1, mau: '#2f5784', them: ['matvat trong 4.95'] },
        ban: { x: 726, lon: 0.66, rieng: 1, them: ['matvat ban 6.4'] }, batmi: { x: 726, y: 602, lon: 0.54, rieng: 1 },
      },
      dien: ['0.9 muc nhin ta', '3.35 muc nhin dongho', '3.4 dongho nhin ta', '4.8 muc nhin trongquan', '6.25 muc nhin ban', '7.75 batmi mat vui 0.8', '7.7 muc mat tron 0.5', '8.3 muc nhin batmi', '8.7 batmi nhin len', '9.1 muc mat vui 1.4', '9.2 ban mat vui 1.2'],
      sua(the, ta, vai) {
        const m = the.muc, lui = len(ta, 2.75, 0.6); m.dx -= (258 / vai.muc.m.s) * lui; m.rot -= 5 * xung(ta, 2.75, 3.35)
        // Chỉ vào mặt mình, chọc hai cái, rồi buông.
        const c = kep((ta - 1.3) / 0.8), choc = S(c * 2 * PI) ** 2, u = nay((ta - 0.75) / 0.4) * (1 - len(ta, 2.6, 0.35)); m.tay.P = phaTay(m.tay.P, { c: [29 + 5 * choc, -46], k: 1.3, dai: 56, tr: 1, chi: 1 }, u)
        const ra = (k, a, b) => { const p = the[k]; p.hien = ta < a || ta > b + 0.2 ? 0.001 : (0.2 + 0.8 * nay((ta - a) / 0.35)) * (1 - 0.8 * muot((ta - b) / 0.2)); p.dat = kep(p.hien) }
        ra('dongho', 3.2, 4.5); ra('trongquan', 4.7, 5.95); ra('ban', 6.15, 99); ra('batmi', 7.45, 99)
        const r = (ta - 7.45) / 0.35, b = the.batmi; b.dat = 0; if (r < 1) { b.hien = r > 0 ? 1 : 0.001; b.dy -= 60 * (1 - kep(r) ** 2) } else { const e = Math.exp(-(ta - 7.8) * 7) * C((ta - 7.8) * 20); b.q += 0.12 * e; the.ban.q += 0.05 * e }
        const an = Math.max(0.001, 1 - len(ta, 10.35, 0.3)); the.ban.hien *= an; b.hien *= an
        // Tay cầm đũa gắp sợi mì kéo lên cao, nhúng nhẹ.
        this.keo = len(ta, 8.6, 0.8) * (1 - len(ta, 9.95, 0.35)); this.g = nay((ta - 8.05) / 0.4) * (1 - len(ta, 10.2, 0.35)); tayToi(vai, the, 'muc', 'P', [496, tron(330, 142, this.keo) + 14 * S(ta * 5) * this.keo], this.g, { k: 0.5 })
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'), v = x.vai.dongho.m; v.mon[0].g.after(v.mon.find((q) => q.ten === 'matvat').g) // mặt đỏ nằm dưới hai kim
        return (ta, the, { hien }) => {
          const k = kep(this.g) * kep(hien); if (k < 0.02) return sua1(g, ''); const m = x.vai.muc.m, [a, b] = m.raSan(the.muc, the.muc.tay.P.c), Q = [a + 196, b + 30], y0 = 352, L = this.keo
          let s = ''; if (L > 0.01) for (let i = 0; i < 6; i++) { const x0 = 692 + i * 13, q = [Q[0] - 14 + i * 7, Q[1]], w = 9 * S(ta * 4 + i * 1.1); s += vach(`M${f(q[0])} ${f(q[1])}C${f(q[0] + w)} ${f(tron(q[1], y0, 0.35))} ${f(x0 - w)} ${f(tron(q[1], y0, 0.7))} ${f(x0)} ${f(y0)}`, i % 2 ? '#f0c566' : '#e3ab45', 9) }
          const dua = (d) => vach(`M${f(a - 44)} ${f(b - 6 + d * 0.4)}L${f(Q[0] + 16)} ${f(Q[1] + d)}`, '#8a5029', 9); sua1(g, `<g opacity="${f(k * 100) / 100}">${dua(-9)}${s}${dua(7)}${E(a, b, 17, 16, M.muc)}</g>`)
        }
      },
    },
    /* ================= 胡: bộ râu của Mực ông ================= */
    胡: {
      lon: 6.3, dat: 902, D: 9.2, vai: { ong: { x: 366, them: ['rauho 1.15 4.3'] }, muc: { x: 866, y: 894, lon: 0.5, them: ['raugia 5.1'] } },
      dien: ['0.9 muc nhin ong', '2.4 ong nhin muc', '3.4 ong nhin ta', '4.6 ong mat ngu 2.1', '5.75 muc nhin ta', '5.9 muc mat vui 1.4', '7.2 ong nhin muc', '7.55 ong mat vui 1.2', '7.9 muc mat tron 0.6', '8.6 ong nhin ta'],
      sua(the, ta, vai) {
        chiVao(vai, the, ta, [506, 634], 0.8, 2.1, { ai: 'muc', tay: 'T', k: 0.35 })
        // Vuốt râu: tay đi từ cằm xuống ngọn râu, rồi vòng ra ngoài trở lên.
        const vuot = (p, a, n, d, x0, y0, y1, u) => { const w = kep((ta - a) / (n * d)) * n, v = w % 1, x = v < 0.68 ? muot(v / 0.68) : 1 - muot((v - 0.68) / 0.32), ra = v < 0.68 ? 0 : S(((v - 0.68) / 0.32) * PI) * 12; p.tay.T = { ...phaTay(p.tay.T, { c: [x0 - ra, tron(y0, y1, x)], k: 1.1, dai: 54, tr: 1 }, u), nghi: false } }
        if (ta > 4.3) vuot(the.ong, 4.75, 2, 1.15, -4, -42, -11, nay((ta - 4.3) / 0.4) * (1 - len(ta, 7.1, 0.4)))
        const m = the.muc; if (ta > 4.4) m.tay.P = phaTay(m.tay.P, { c: [13, -34], k: 1, dai: 50, tr: 1 }, nay((ta - 4.9) / 0.35) * (1 - len(ta, 5.65, 0.3)))
        if (ta > 5.75) vuot(m, 6, 1, 1.4, -3, -36, -10, nay((ta - 5.75) / 0.3) * (1 - len(ta, 7.35, 0.3))); m.rot += 5 * khoang(ta, 5.9, 7.4)
      },
    },
    /* ================= 泪: rơi mất cây kẹo, khóc oà ================= */
    泪: {
      lon: 5.4, dat: 872, D: 9.6, vai: { muc: { x: 372, the: { T: 'cam' }, them: ['dongle 1.6 6.7'] }, ban: { ai: 'bangai', x: 806, y: 880, them: ['khantay T 5.7'] } },
      dien: ['0.6 muc nhin keo', '0.95 muc nhin xuong', '1 muc mat tron 0.5', '1.2 ban nhin muc', '1.5 muc mat ngu 5.1', '6.75 muc nhin ban', '7.7 muc mat vui 1.2', '7.6 ban mat vui 1.2', '8.6 muc nhin ta', '8.7 ban nhin ta'],
      sua(the, ta, vai) {
        const m = the.muc, k = khoang(ta, 1.6, 6.6, 0.3); m.q += 0.028 * k * S(ta * 13); m.rot += 1.6 * k * S(ta * 6.5); m.dy -= 1.2 * k * Math.abs(S(ta * 6.5)); m.gy = tron(m.gy, -0.5, k); m.dat = 1 - len(ta, 2, 0.6)
        m.tay.T = phaTay(m.tay.T, { c: [-48, -20], k: 0.9 }, len(ta, 0.85, 0.4)); tayToi(vai, the, 'ban', 'T', [606, 640 + 5 * S(ta * 2)], nay((ta - 5.9) / 0.45) * (1 - len(ta, 9, 0.3)), { k: 0.6 }); the.ban.rot -= 3 * khoang(ta, 5.9, 8.6)
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), keo = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), X0 = 372, DAT = 872, k0 = 4.86, NUOC = '#6fb1d6'; keo.innerHTML = `<g transform="translate(0 9)">${keoMut(M.hongNhat, M.trang, M.trang)}</g>`
        /** Giọt nước mắt có mắt: tâm (X, Y), cỡ r, nghiêng g, dẹt q, nh: mắt mở, nhin: ngước lên. */
        const giot = (X, Y, r, g, q, nh, nhin, cuoi) => `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)}) scale(${f(r * (1 + q) * 100) / 100} ${f(r * (1 - q) * 100) / 100})"><g ${vienGiay(5)}>${mien('M0-66C10-40 36-22 36 4C36 24 20 36 0 36C-20 36-36 24-36 4C-36-22-10-40 0-66Z', NUOC)}</g>${vach('M-24 6C-24 15-19 21-12 25', '#c4e3f2', 6)}${[-12, 12].map((e) => cuoi ? vach(`M${e - 6} 3Q${e}-6 ${e + 6} 3`, M.muc, 4) : E(e, -4 * nhin, 5.4, f(5.4 * nh), M.muc)).join('')}</g>`
        const N = 9, bat = (i) => 1.6 + i * 0.52, bay = 0.95
        return (ta, the, { hien }) => {
          const h = kep(hien), m = x.vai.muc.m
          // Kẹo tuột khỏi tay, rơi xuống, nảy một cái rồi nằm im.
          const A = m.raSan(the.muc, [-46, -46]), u = kep((ta - 0.75) / 0.42), n = kep((ta - 1.17) / 0.3), B = [236, DAT - 34]; keo.style.display = h > 0.01 ? '' : 'none'
          keo.setAttribute('transform', `translate(${f(tron(ta < 0.75 ? A[0] : X0 - 46 * k0, B[0], u))} ${f(tron(ta < 0.75 ? A[1] : DAT - 46 * k0, B[1], u * u) - 46 * S(n * PI))}) rotate(${f(-8 + 262 * u + 6 * S(n * PI))}) scale(${f(4.7 * h * 100) / 100})`)
          // Vũng nước lớn dần theo từng giọt.
          let r = 0; for (let i = 0; i < N; i++) r += muot((ta - bat(i) - bay) / 0.3); const R = (110 + 17 * r) * muot((ta - 1.95) / 0.5) * h; sua1(s, R > 1 ? E(X0, DAT + 6, R * 1.02, R * 0.155, '#8fc3de') + E(X0 - 12, DAT + 3, R * 0.8, R * 0.09, '#b4d9ea') : '')
          let d = ''; for (let i = 0; i < N; i++) {
            const t = ta - bat(i), v = t / bay, sx = i % 2 ? 1 : -1; if (t < 0 || t > bay + 0.34) continue; const xa = 150 + 34 * S(i * 2.1), P = m.raSan(the.muc, [sx * 13, -50])
            if (v < 1) { const w = kep(v / 0.28), q = kep((v - 0.2) / 0.8); d += giot(P[0] + sx * xa * q, tron(P[1], DAT - 18, q * q) - 240 * q * (1 - q) + 10 * w, 1.36 * nay(w), sx * -16 * S(q * PI), v > 0.9 ? 0.1 : 0, 1, 0.4) }
            else { const z = (t - bay) / 0.34; d += [-1, 0, 1].map((e) => cham(f(P[0] + sx * xa + e * 46 * z), f(DAT - 6 - 62 * S(z * PI) * (e ? 0.7 : 1)), f(11 * (1 - z)), NUOC)).join('') }
          }
          // Giọt cuối cùng không chịu tan: đứng lại trên vũng nước, ngước nhìn rồi cười.
          if (ta > 6.5 && h > 0.01) { const P = m.raSan(the.muc, [13, -50]), z = kep((ta - 6.5) / 0.95), q = kep((z - 0.2) / 0.8), sau = ta - 7.45; d += giot(tron(P[0], 500, q), tron(P[1], DAT - 42, q * q) - 160 * q * (1 - q), 1.55 * nay(kep(z / 0.28)) * h, 0, sau > 0 ? 0.2 * Math.exp(-sau * 6) * C(sau * 18) : 0, 1 - 0.9 * xung(ta, 8, 8.17), 0.9, ta > 8.2 && ta < 9.2) }
          sua1(tr, d)
        }
      },
    },
  })
  const tayBeMot = (m) => { if (!m.toRoi) { m.toRoi = 1; tayBe(m) } }

  const RAU = 'M0-52C-6-56-16-55-22-51C-27-43-24-30-17-22C-13-17-10-15-8-9C-6-10-4-9-1-4C2-9 5-10 7-9C10-15 13-17 17-22C24-30 27-43 22-51C16-55 6-56 0-52Z', RAU_NET = 'M-9-38Q-9-27-4-20M8-39Q9-28 4-19M0-44Q-1-38 0-32'
  Object.assign(NHAN_VAT, {
    /* Bát mì: sợi vàng cuộn, nửa quả trứng, hành lá, hơi nóng. */
    batmi: vat('Bát mì', 124, 98, outline([[-62, -72, 0.6], [-40, -84], [-14, -95], [16, -95], [42, -84], [62, -72, 0.6], [57, -46], [40, -18], [23, -8, 0.5], [22, 0, 0.5], [-22, 0, 0.5], [-23, -8, 0.5], [-41, -18], [-57, -46]]), { x: 14, y: -38, to: 1.5 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -76], ve: mien('M-70-110H70V-74Q0-58-70-74Z', '#e9b750') + vach('M-46-78C-34-90-18-90-10-80M-30-72C-16-86 6-88 16-76M-4-70C8-86 30-88 40-76M-20-91C-6-97 14-96 26-89M20-70C32-80 44-80 52-73M-52-72C-46-78-38-80-32-76', '#c98f2c', 2.6) },
      { lop: 'than', thu: 1, goc: [24, -84], ve: `<g transform="rotate(12 24 -86)">${E(25, -86, 15, 10.5, M.trang)}${E(25, -86, 7.5, 6, '#e58f2f')}</g>` + vach('M-34-85L-28-88M-22-78L-16-76M-8-92L-3-89M2-78L7-81', M.luc, 4) },
      { lop: 'ao', thu: 0, goc: [0, -40], ve: vach('M-66-71Q0-51 66-71', M.trang, 6) + vach('M-60-24Q0-2 60-24', M.trang, 4) },
      hoiNong('mau', { y: -104, x0: -30, x1: 26, n: 3, cao: 34 }),
    ], { mau: { mau: M.ngoc } }),
  })

  Object.assign(DO_THEM, {
    /** Khuôn mặt con mực nháy đỏ: lúc chỉ vào mình, rồi cùng nhịp với mặt đồng hồ, mặt trống, mặt bàn. */
    matmuc: () => { const L = [nhapDo(1.05, 2.85), ...[3.5, 4.95, 6.4].map((a) => nhapDo(a, a + 0.9))]; return [{ lop: 'mat', duoiMat: 1, thu: 0, theo: 0.5, goc: [0, -53], ve: mien(outline([[0, -74], [15, -71], [24, -58], [23, -43], [12, -33.5], [0, -32], [-12, -33.5], [-23.5, -43], [-24, -58], [-15, -71]]), M.son), sang: (t) => Math.max(...L.map((h) => h(t))) }] },
    /** matvat dongho 3.5: đúng cái mặt của vật nháy đỏ một nhịp từ giây a. */
    matvat: (k, vat, a) => [...(vat === 'ban' ? [{ lop: 'sau', thu: 0, goc: [0, -78], ve: mien('M-74-76L-58-102H58L74-76Z', '#d9a56e') }] : []), { ten: 'matvat', lop: vat === 'ban' ? 'sau' : 'than', thu: 1, goc: [0, -88], ve: { dongho: cham(0, -90, 45, M.son), trong: E(0, -91.5, 55, 11.2, M.son), ban: mien('M-74-76L-58-102H58L74-76Z', M.son) }[vat], sang: nhapDo(+a, +a + 0.9) }],
    /** rauho 1.15 4.3: bộ râu của Mực ông nháy đỏ. */
    rauho: (k, a, b) => [{ lop: 'mat', thu: 2, theo: 0.7, lac: 0.5, goc: [0, -50], ve: mien(RAU, M.son) + vach(RAU_NET, '#8c2a22', 1.7), sang: nhapDo(+a, +b) }],
    /** raugia 5.1: nhúm râu giả đội lên mặt con mực ở giây a, về cuối thì tuột xuống một bên. */
    raugia: (k, a) => [{ lop: 'mat', thu: 0, theo: 0.7, lac: 0.6, goc: [0, -40], ve: `<g><g transform="translate(0 6) scale(0.9)">${mien(RAU, M.bac) + vach(RAU_NET, M.bacDam, 1.9)}</g></g>`, song: (g, t) => { const u = nay((t - a - 0.1) / 0.4), r = nay((t - 7.85) / 0.35); g.firstChild.setAttribute('transform', `translate(${f(20 * (1 - u) + 3 * r)} ${f(18 * (1 - u) + 7 * r)}) rotate(${f(24 * r)} -20 -46) scale(${f(Math.max(0.001, u) * 100) / 100})`); g.firstChild.style.display = u > 0.01 ? '' : 'none' } }],
    /** dongle 1.6 6.7: hai dòng nước mắt chảy từ mắt xuống. */
    dongle: (k, a, b) => [{ lop: 'mat', thu: 0, theo: 1, goc: [0, -50], ve: '<path fill="#6fb1d6"/><path fill="none" stroke="#c4e3f2" stroke-width="1.800" stroke-linecap="round"/>', song: (g, t) => {
      const u = len(t, +a, 0.45), v = len(t, +b - 0.35, 0.45); g.style.display = u > 0.01 && v < 0.99 ? '' : 'none'; let d = '', n = ''
      for (const s of [-1, 1]) {
        const y0 = tron(-50, -6, v), y1 = tron(-50, -5, u), L = [], R = []; for (let i = 0; i <= 8; i++) { const y = tron(y0, y1, i / 8), k = (y + 50) / 45, x = 12.5 + 4 * k, w = 3.4 + 1.6 * k + 0.7 * S(i * 1.7 - t * 14); L.push(`${f(s * (x - w))} ${f(y)}`); R.unshift(`${f(s * (x + w))} ${f(y)}`) } d += `M${L.join('L')}L${R.join('L')}Z`
        if (u > 0.9 && v < 0.05) for (const o of [0, 0.5]) { const y = -46 + 38 * ((t * 1.5 + o + (s > 0 ? 0.25 : 0)) % 1), x = f(s * (13 + (y + 46) * 0.09)); n += `M${x} ${f(y - 3)}L${x} ${f(Math.min(-6, y + 2))}` }
      }
      g.children[0].setAttribute('d', d); g.children[1].setAttribute('d', n || 'M0 0') } }],
    /** khantay T 5.7: chiếc khăn tay chìa ra từ giây a. */
    khantay: (k, tay, a) => [{ lop: 'cam', thu: 3, tay, lac: 0.8, vien: 1, ve: `<g>${mien('M-15 0C-10-7 8-8 15-3C17 8 18 19 15 30C8 33 4 29-2 31C-8 33-13 31-17 29C-14 19-15 9-15 0Z', M.trang)}${vach('M-14.500 24C-9 27-5 24-1 25.500C4 27 9 25 15 24.500', M.lam, 2.2)}${vach('M-5 1C-7 9-7 14-6 20M6 0C8 8 8 13 7 19', '#d9cfb8', 1.5)}${E(0, -1, 5.5, 4.5, M.muc)}</g>`, song: (g, t) => g.firstChild.setAttribute('transform', `scale(${f(Math.max(0.001, nay((t - a) / 0.35)) * 100) / 100})`) }],
    /** mayanhbs P: máy ảnh chụp lấy ngay, cảnh đặt cỡ ở mon.co (0 là giấu). */
    mayanhbs: (k, tay) => [{ ten: 'mayanh', lop: 'cam', thu: 0, tay, ve: `<g>${mien('M-17-14H-9L-6-20H6L9-14H16V13H-17Z', '#3b3a38', 'stroke="#3b3a38" stroke-width="4" stroke-linejoin="round"')}${mien('M-19-4H18V3H-19Z', M.lam)}${mien('M17-11H25L28-13V11L25 9H17Z', '#77746e')}${mien('M28-13Q34-1 28 11Z', '#a9cfe0')}${E(-4, 10, 7, 5, M.muc)}</g>`, song(g) { g.firstChild.setAttribute('transform', `scale(${f((this.co ?? 1) * 100) / 100})`) } }],
    /** betay T: bàn tay năm ngón úp lên tai, chỉ thấy khi tay đã giơ lên. */
    betay: (k, tay) => [{ lop: 'cam', thu: 0, tay, ve: `<g transform="scale(${tay === 'P' ? 1 : -1} 1) rotate(-14) scale(0.86)"><g stroke="${GIAY}" stroke-width="2.400" stroke-linejoin="round" paint-order="stroke">${mien('M-7 7C-9 1-9-4-8-8C-7.500-14-6.500-17-4.500-17C-2.500-17-2.400-14-2.500-10.500C-2-17.500-1-20-.8-20C1.500-20.500 2-17 1.700-10.500C2.500-16 3.500-18.500 5-18C7-17.500 6.800-14 6-9.500C7-12.500 8.500-14 9.800-13C11.500-11.500 9.500-6 8.500-2C7.500 3 7 6 6 8Z', DA)}</g>${vach('M-2.300-10V-5.500M1.900-10V-5.500M5.700-9L5.100-5', NET, 0.9)}${E(-0.3, 8.5, 5.4, 3.4, DA)}</g>` }],
    /** chemat P: cái thìa che mắt của phòng khám. */
    chemat: (k, tay) => [{ lop: 'cam', thu: 0, tay, ve: `<g transform="rotate(${tay === 'P' ? -10 : 10})"><g ${vienGiay(2.4)}>${vach('M0 7V-11', '#41729a', 4)}${cham(0, -21, 11, M.lam)}</g>${cham(0, -21, 7, '#7eabcd')}<g ${vienGiay(2)}>${mien(outline([[-5, -4.5], [0, -6], [5, -4.5], [6, 0], [4.5, 5], [-4, 5.4], [-6, 0]]), DA)}</g>${vach('M-5-1.200H2M-5 2H1.500', NET, 0.9)}</g>` }],
  })
}
