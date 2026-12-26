/* 18 (phần hai). THIÊN NHIÊN: NƯỚC. 水 冰 海 浪 潮 河 江 湖 池 泉 源 岸 沟.
   Dùng chung được: NHAN_VAT.giotnuoc; DO_CANH.matNuoc (một lớp nước lượn sóng trôi ngang, vẽ một lần rồi chỉ dời chỗ), DO_CANH.giotNho (chuỗi SVG một giọt nước nhỏ). */
{
  const { goc, sao, diBo, tuyen, dai, dam } = DO_CANH
  const NHAT = '#7fb3d0', NUOC = M.lam, DAM = '#477ba3', LOANG = '#a9cfe0', GIOT = '#5b9fd0', DOM = '#b9dcf0', TROI = '#a9d0e4', DEM = '#54708f', CO = '#a5bd8f', CO_DAM = '#5d7a4c', DAT = '#9a6b45', DAT_DAM = '#7a5233', DA = '#8f9592', DA_DAM = '#6f7674', CAT = '#e6c27a', CAT_DAM = '#cda25a', GO = '#a8703c', GO_DAM = '#7d4f28'
  const E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`
  /** xung: một nhịp lên rồi xuống. len: lên từ giây a. giu: lên ở a, xuống ở b. rung: rung tắt dần từ giây a. vong: phần dư luôn dương. */
  const xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI)), len = (t, a, d) => muot((t - a) / d), giu = (t, a, b, r = 0.3) => muot((t - a) / r) * muot((b - t) / r), rung = (t, a, w = 20, k = 6) => (t < a ? 0 : Math.exp(-(t - a) * k) * S((t - a) * w)), vong = (v, n) => ((v % n) + n) % n
  /** Đổi viền thân. Nhớ luôn vào m.D, nên lúc đầu mực chảy vào đúng dáng ở giây 0, lúc về chảy ra từ đúng dáng cuối cảnh. */
  const doiThan = (m, d) => { if (m.dD !== d) { m.than.setAttribute('d', (m.dD = d)); m.D = d } }
  /** Khối nước, đất đá không phập phồng theo nhịp thở, không quay cả khối, không bóng đất. */
  const nin = (m, p, ta, D) => { p.q += S(ta * 1.9 + m.ph) * 0.011 * muot(ta / 0.7) * muot((D - ta) / 0.7); p.nhinRot = 0; p.dat = 0 }
  /** Mảng tràn khung thì bỏ viền giấy quanh thân. */
  const boVien = (m) => { m.gVien.style.display = 'none' }
  /** Vẽ theo toạ độ sân rồi đổi sang toạ độ riêng của vật đứng ở (X, Y), cỡ L. */
  const doiR = (L, X, Y) => ({ q: ([x, y, k]) => [(x - X) / L, (y - Y) / L, k], v: (s) => `<g transform="scale(${(1 / L).toFixed(5)}) translate(${-X} ${-Y})">${s}</g>` })
  /** Đường hở mềm đi qua các điểm. */
  const cong = (P) => P.map((p, i) => { if (!i) return `M${f(p[0])} ${f(p[1])}`; const a = P[i - 2] ?? P[i - 1], b = P[i - 1], c = P[i + 1] ?? p; return `C${f(b[0] + (p[0] - a[0]) / 6)} ${f(b[1] + (p[1] - a[1]) / 6)} ${f(p[0] - (c[0] - b[0]) / 6)} ${f(p[1] - (c[1] - b[1]) / 6)} ${f(p[0])} ${f(p[1])}` }).join('')
  /** Cho một nhóm mới nằm ngay dưới một vai, trên các vai trước nó. */
  const duoiVai = (m) => { const g = document.createElementNS(NS, 'g'); m.g.before(g); return g }
  /** Bọc vai vào nhóm có khung cắt (toạ độ sân), trả về [nhóm, đường cắt]. */
  const catVai = (x, m, d) => { const id = maId('kn'), c = el(el(x.sau, 'clipPath', { id }), 'path', { d }), g = duoiVai(m); g.setAttribute('clip-path', `url(#${id})`); g.append(m.g); return [g, c] }

  Object.assign(DO_CANH, {
    /** Một lớp nước mặt lượn sóng phủ kín bề ngang, từ độ cao y xuống đáy khung. Vẽ một lần, mỗi khung hình chỉ dời chỗ.
        o = { y, a: sóng cao, buoc: bề dài một sóng, mau, toc: tốc độ trôi (âm là sang trái), pha, day: đáy }. Trả về hàm (ta, dy = 0, mo = 1). */
    matNuoc(cha, { y = 800, a = 9, buoc = 280, mau = M.lam, toc = -60, pha = 0, day = 1300 } = {}) {
      const g = el(cha, 'g'), P = []; for (let X = -buoc - 20; X <= 1044 + buoc; X += buoc / 12) P.push([X, y + a * S((X / buoc) * 2 * PI + pha)])
      g.innerHTML = mien(`${cong(P)}L${f(P.at(-1)[0])} ${day}L${f(P[0][0])} ${day}Z`, mau)
      return (ta, dy = 0, mo = 1) => { g.style.display = mo > 0.01 ? '' : 'none'; if (mo < 1 || g.moCu !== 1) g.style.opacity = g.moCu = f(mo * 100) / 100; g.setAttribute('transform', `translate(${f(vong(ta * toc, buoc) - (toc < 0 ? 0 : buoc) * 0)} ${f(dy)})`) }
    },
    /** Giọt nước nhỏ, tâm ở (x, y), cao 2.4r, quay g độ. */
    giotNho: (x, y, r, m = GIOT, g = 0) => (r < 0.4 ? '' : `<path fill="${m}" transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(r * 10) / 10})" d="M0-1.4C.5-.7 1-.2 1 .3C1 .85 .55 1.2 0 1.2C-.55 1.2-1 .85-1 .3C-1-.2-.5-.7 0-1.4Z"/>`),
  })
  const { matNuoc, giotNho } = DO_CANH
  /** Chùm giọt bắn lên từ (x, y) lúc t0. n giọt, manh: độ cao. */
  const banNuoc = (ta, t0, x, y, { n = 8, cao = 200, rong = 220, r = 15, lau = 0.8, m = GIOT } = {}) => { const u = (ta - t0) / lau; if (u <= 0 || u >= 1.25) return ''; let d = ''; for (let i = 0; i < n; i++) { const k = (i / (n - 1)) * 2 - 1, h = cao * (0.6 + 0.4 * C(k * 1.3) + 0.12 * S(i * 5.1)), v = u / (0.82 + 0.18 * C(i * 2.3)); if (v >= 1) continue; const X = x + k * rong * v + k * 24, Y = y - 4 * h * v * (1 - v); d += giotNho(X, Y, r * (0.7 + 0.35 * Math.abs(S(i * 2.7))) * kep((1 - v) / 0.15), m, k * 60 * (1 - 2 * v) * (v < 0.5 ? 1 : 1) + (v > 0.5 ? k * 0 : 0)) } return d }
  /** Vòng sóng bầu dục lan ra trên mặt nước. truoc: chỉ vẽ nửa phía trước. */
  const vongSong = (ta, t0, x, y, r0, r1, dep, lau = 1.4, m = DOM, w = 8, truoc = 0) => { const u = (ta - t0) / lau; if (u <= 0 || u >= 1) return ''; const r = tron(r0, r1, 1 - (1 - u) ** 1.7), o = kep((1 - u) / 0.45), h = r * dep; return `<path d="${truoc ? `M${f(x - r)} ${f(y)}A${f(r)} ${f(h)} 0 0 0 ${f(x + r)} ${f(y)}` : `M${f(x - r)} ${f(y)}A${f(r)} ${f(h)} 0 1 0 ${f(x + r)} ${f(y)}A${f(r)} ${f(h)} 0 1 0 ${f(x - r)} ${f(y)}`}" fill="none" stroke="${m}" stroke-width="${f(w * (1 - u * 0.5))}" stroke-linecap="round" opacity="${f(o * 100) / 100}"/>` }

  /* ================= 水: giọt nước rơi tõm ================= */
  const LT = 4.2, VY = 770, vung = (h, a = 0) => {
    const T = [], B = [], R = 96; for (let i = 0; i <= 88; i++) { const x = -R * C((i / 88) * PI), e = 26 * Math.sqrt(Math.max(0, 1 - (x / R) ** 2)), g = h * Math.sqrt(Math.max(0, 1 - Math.abs(x / 45) ** 2.3)), z = (e + g + Math.sqrt((e - g) ** 2 + 240 * kep(h / 60) * kep(1.6 - Math.abs(x / 60)))) / 2; T.push([x, -Math.max(0, h > 0.5 ? z : e) - a * S(i * 0.38) * S((i / 88) * PI)]) }
    for (let i = 1; i < 30; i++) { const g = (i / 30) * PI; B.push([R * C(g), 27 * S(g)]) } return 'M' + [...T, ...B].map((q) => q.map(f).join(' ')).join('L') + 'Z'
  }
  const VUNG_H = 80
  Object.assign(NHAN_VAT, {
    giotnuoc: vat('Giọt nước', 92, 120, outline([[1, -120, 0.35], [13, -98], [31, -72], [45, -45], [41, -17], [22, -2], [0, 0], [-22, -2], [-41, -17], [-45, -45], [-30, -72], [-11, -98]]), { x: 15.5, y: -41, to: 1.8 }, () => [{ lop: 'than', thu: 0, goc: [-26, -44], ve: vach('M-34-45C-34-56-28-66-21-75', DOM, 5.5) + cham(-32.5, -32, 2.8, DOM) }], { mau: { mau: GIOT } }),
    vungnuoc: vat('Vũng nước', 192, 80, vung(VUNG_H), { x: 14.5, y: -52, to: 1.8 }, () => [], { mau: { mau: GIOT } }),
  })
  Object.assign(CANH, {
    水: {
      lon: LT, dat: 566, D: 8.8, vai: { giot: { ai: 'giotnuoc', x: 512, hoa: [{ ai: 'vungnuoc', t: 2.3, giay: 0.02 }] } },
      dien: ['0.75 giot nhin xuong', '1.4 giot nhin ta', '1.95 giot mat ngu 0.4', '4.15 giot nhin trai', '4.75 giot nhin phai', '5.35 giot nhin ta', '5.95 giot nhin len', '6.45 giot mat ngu 0.35', '6.95 giot nhin ta', '7 giot mat vui 1.3'],
      R: 2.02, /** nhú lên khỏi mặt nước tới đâu */
      nhu(t) { return VUNG_H * (1.0 * nay((t - 3.35) / 0.75)) * (1 - 0.2 * rung(t, 6.42, 17, 5)) },
      sua(the, ta, vai) {
        const p = the.giot, v = vai.giot, V = v.chuoi[0].m; p.dat = 0; p.nhinRot = 0; V.y = VY
        if (ta < 2.31) {
          const u = Math.max(0, ta - this.R), lay = giu(ta, 1.72, 2.04, 0.2); p.dy += 3 * S(ta * 2.6) * giu(ta, 0.1, 1.7, 0.3) - 7 * lay + (0.5 * 3900 * u * u) / LT; p.q += 0.09 * lay - 0.1 * kep(u / 0.15) + 0.02 * S(ta * 5.2) * giu(ta, 0.1, 1.7, 0.3); p.rot += 2.2 * S(ta * 2.1) * giu(ta, 0.2, 1.7, 0.3)
        } else { nin(V, p, ta, this.D); p.q = 0; if (ta < 4) p.mat = 'tron' }
        doiThan(V, vung(ta < 2.4 ? (ta === 0 ? VUNG_H : 0) : this.nhu(ta), 2.6 * rung(ta, 2.3, 22, 4)))
      },
      dung(x) {
        const v = x.vai.giot, V = v.chuoi[0].m, s = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g'); catVai(x, v.m, `M0-400H1024V${VY}Q512 ${VY + 60} 0 ${VY}Z`)
        return (ta, the, { hien }) => {
          const h = nay(hien), n = ta < 2.31 ? 0 : this.nhu(ta); s.innerHTML = ta < 2.31 && h > 0.01 ? E(512, VY, 96 * LT * h, 26.5 * LT * h, GIOT) : ''
          V.matG.style.opacity = n > 45 ? 1 : 0
          const nho = ta - 5.75, yN = 60 + 0.5 * 1650 * Math.max(0, nho) ** 2, yD = VY - VUNG_H * LT, ro = nho > 0 && yN < yD
          let d = [0, 0.24, 0.5].map((k) => vongSong(ta, 2.3 + k, 512, VY, 60, 385, 0.265, 1.7, DOM, 9)).join('') + [3.55, 3.95, 6.6].map((k) => vongSong(ta, k, 512, VY + 6, 168, 385, 0.25, 1.7, DOM, 8, 1)).join('')
          // Vương miện nước bật lên lúc giọt nước rơi tõm.
          const c = xung(ta, 2.28, 2.78); if (c > 0) { const w = 84 + 64 * c, H = [130, 250, 170, 330, 190, 330, 170, 250, 130]; d += mien(outline([[512 - w * 0.86, VY + 10, 0.4], ...H.map((g, i) => [512 + ((i - 4) / 4) * w * (1 + 0.1 * (i % 2)), VY - 30 - g * c, i % 2 ? 0.5 : 0.9]), [512 + w * 0.86, VY + 10, 0.4]]), GIOT) }
          d += banNuoc(ta, 2.3, 512, VY - 20, { n: 9, cao: 340, rong: 330, r: 19, lau: 0.95 }) + (ro ? giotNho(512, yN, 19) : '') + banNuoc(ta, 5.75 + Math.sqrt((yD - 60) / 825), 512, yD, { n: 5, cao: 60, rong: 110, r: 11, lau: 0.5 })
          if (n > 60) d += `<g transform="translate(512 ${f(VY - n * LT)})">${vach('M-128 128C-124 94-108 70-84 54', DOM, 17)}</g>`
          t.innerHTML = d
        }
      },
    },
  })

  /* ================= 冰: giọt nước đông thành viên đá ================= */
  const LB = 4.9, BANG = '#a4d5ea', BANG_SANG = '#dcf1f8', BANG_DAM = '#77b4d3'
  Object.assign(NHAN_VAT, {
    vienbang: vat('Viên nước đá', 112, 114, goc([[-56, -94, 5], [-38, -114, 4], [56, -114, 6], [56, -20, 4], [38, 0, 6], [-56, 0, 6]]), { giua: -9, x: 17, y: -44, to: 1.7 }, () => [
      { lop: 'ao', thu: 0, goc: [0, 0], san: 1, ve: mien('M-58-94L-38-116H60L38-94Z', BANG_SANG) + mien('M38-94L60-116V-20L38 2Z', BANG_DAM) + vach('M-56-94H38V0M38-94L56-114', '#f3fbfd', 2.6) },
      { lop: 'ao', thu: 1, goc: [-30, -60], ve: vach('M-45-60V-78L-27-84M-45-50V-47', '#eef9fc', 5) + vach('M-34-8L-24-18M-26-8L-10-24', '#c8e8f3', 4) + cham(24, -76, 3.4, '#d6eff7') + cham(29, -66, 2, '#d6eff7') },
    ], { mau: { mau: BANG }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    冰: {
      lon: LB, dat: 850, D: 8.8, vai: { giot: { ai: 'giotnuoc', x: 512, them: ['suongbam'], hoa: [{ ai: 'vienbang', t: 2.75, giay: 0.3 }] } }, CACH: 3.05,
      dien: ['0.8 giot nhin trai', '1.3 giot nhin phai', '1.75 giot nhin ta', '2.35 giot mat ngu 0.5', '3 giot mat tron 1.5', '4.5 giot nhin trai', '5 giot nhin phai', '5.5 giot nhin ta', '7.1 giot nhin ta', '7.15 giot mat vui 1.2'],
      sua(the, ta, vai) {
        const p = the.giot, T = this.CACH; nin(vai.giot.m, p, ta, this.D); p.dat = 0.9
        if (ta < T) { const k = giu(ta, 0.45, 2.8, 0.25) * (0.55 + 0.45 * Math.max(0, S(ta * 5.5))); p.dx += 2.1 * S(ta * 66) * k; p.rot += 1.5 * S(ta * 58) * k; p.q += 0.05 * giu(ta, 0.5, 2.75, 0.4) + 0.008 * S(ta * 74) * k; p.dy -= 9 * xung(ta, 2.72, T) } else {
          if (ta < 4.45) { p.nham = 0; p.gx = p.gy = 0 }
          // Thử cựa mình: cứng quá, chỉ trượt đi một đoạn trên sàn trơn.
          p.dx += 1.4 * rung(ta, T, 50, 14) + 16 * (len(ta, 5.95, 0.7) - len(ta, 6.9, 0.8)); p.rot += 1.6 * rung(ta, 5.75, 46, 5) + 1.2 * rung(ta, 6.6, 30, 9); if (ta > 5.7 && ta < 7) p.mat = 'tron'
        }
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), T = this.CACH, X = 512 + the.giot.dx * LB, k = giu(ta, 0.5, 2.7, 0.2) * h; let d = '', b = ''
          if (k > 0.02) for (const c of [-1, 1]) for (const i of [0, 1]) { const o = k * (0.35 + 0.65 * (S(ta * 17 + i * 2 + c) > 0 ? 1 : 0)); d += vach(`M${512 + c * (262 + i * 46)} ${f(566 - i * 14 + 5 * S(ta * 60))}Q${512 + c * (286 + i * 50)} ${f(612 + i * 4)} ${512 + c * (262 + i * 46)} ${f(660 + i * 22)}`, GIOT, 11, `opacity="${f(o * 100) / 100}"`) }
          const c = (ta - T) / 0.32; if (c > 0 && c < 1) for (const g of [-160, -128, -90, -52, -20]) { const a = (g * PI) / 180, r0 = 350 + 60 * c, r1 = r0 + 74 * S(c * PI); d += vach(`M${f(512 + C(a) * r0)} ${f(590 + S(a) * r0 * 0.95)}L${f(512 + C(a) * r1)} ${f(590 + S(a) * r1 * 0.95)}`, M.trang, 13) }
          // Hơi lạnh: dải khói trắng mảnh bốc từ nóc, và sương là là quanh chân.
          const e = giu(ta, 3.75, 8.5, 0.5); if (e > 0.01) { for (let i = 0; i < 4; i++) { const u = vong(ta / 2.6 + i * 0.27, 1), o = S(u * PI) * e, Y = 300 - 175 * u, xx = X - 150 + i * 112, w = 9 * S(ta * 1.6 + i * 2); b += vach(`M${f(xx + w)} ${f(Y + 60)}C${f(xx - 44 + w)} ${f(Y + 26)} ${f(xx + 44 - w)} ${f(Y - 12)} ${f(xx - w)} ${f(Y - 46)}`, M.trang, 19, `opacity="${f(o * 85) / 100}"`) } for (const [q, r, i] of [[-300, 40, 0], [-236, 56, 1], [246, 52, 2], [306, 38, 3]]) b += E(X + q + 9 * S(ta * 1.1 + i), 846, r * 1.35 * e, r * 0.62 * e, M.trang, 'opacity="0.85"') }
          s.innerHTML = b; t.innerHTML = d
        }
      },
    },
  })
  /** Sương giá bám dần từ chân giọt nước lên, trước khi đông cứng. */
  DO_THEM.suongbam = () => [{ lop: 'ao', thu: 0, goc: [0, 0], san: 1, ve: `<g>${mien('M-60 0L-46-7L-34 3L-22-9L-10 2L2-10L14 1L26-8L38 3L60-7V140H-60Z', BANG)}${vach('M-60 0L-46-7L-34 3L-22-9L-10 2L2-10L14 1L26-8L38 3L60-7', '#e4f4f9', 3)}</g>`, song: (g, t) => g.firstChild.setAttribute('transform', `translate(0 ${f(12 - 88 * len(t, 1.35, 1.4))})`) }]

  /* ================= 海: cả mặt biển ================= */
  const LH = 4, HR = doiR(LH, 512, 1000), CHAN_TROI = 352
  /** Mảng nước phủ quá khung, mặt trên lượn sóng. n sóng trôi hết đúng một số vòng nguyên trong cả màn, nên đầu và cuối trùng nhau. */
  const mang = (q, y, a, buoc, pha, day = 1090, x0 = -62, x1 = 1086) => { let d = ''; for (let X = x0; X <= x1; X += 28) d += `${d ? 'L' : 'M'}${q([X, y + a * S((X / buoc) * 2 * PI + pha)]).slice(0, 2).map(f).join(' ')}`; return `${d}L${q([x1, day]).slice(0, 2).map(f).join(' ')}L${q([x0, day]).slice(0, 2).map(f).join(' ')}Z` }
  const matBien = (t) => mang(HR.q, CHAN_TROI, 5, 230, (t / 9.4) * 2 * PI * 4)
  Object.assign(NHAN_VAT, {
    bienca: vat('Biển', 280, 170, matBien(0), { x: 21, y: -66, to: 2.6 }, () => [], { mau: { mau: NUOC } }),
    caheo: vat('Cá heo', 156, 66, outline([[-76, -14, 0.4], [-88, -36, 0.4], [-66, -30, 0.6], [-46, -38], [-18, -54], [0, -59, 0.5], [2, -76, 0.4], [12, -72, 0.6], [22, -56, 0.5], [44, -51], [58, -42, 0.7], [66, -35, 0.5], [82, -31, 0.7], [84, -25, 0.7], [66, -21], [40, -12], [18, -9, 0.5], [2, 6, 0.5], [-5, 4, 0.5], [0, -10, 0.5], [-24, -16], [-52, -21], [-62, -6, 0.5], [-76, 4, 0.4]]), { giua: 44, x: 9, y: -37, to: 1.35 }, () => [
      { lop: 'ao', thu: 0, goc: [30, -20], san: 1, ve: mien('M86-27C66-26 52-23 38-22C14-19-10-19-34-22C-14-8 20-4 44-8Z', '#e9eef0') },
    ], { mau: { mau: '#4a6b86' } }),
  })
  /** Nhảy khỏi mặt nước từ x0 tới x1, đỉnh cao h. Trả về [x, y, góc]. */
  const nhayCung = (u, x0, x1, y, h) => [tron(x0, x1, u), y - 4 * h * u * (1 - u), (Math.atan2(-4 * h * (1 - 2 * u), x1 - x0) * 180) / PI]
  Object.assign(CANH, {
    海: {
      lon: LH, dat: 1000, D: 9.4, NHAY: [[1.25, 1.55, 0], [5.3, 1.55, 1]], YN: 560,
      vai: { bien: { ai: 'bienca', x: 512 }, muc: { x: 530, y: 552, lon: 0.34, rieng: 1, the: { P: 'xoe', T: 'xoe' } }, caheo: { x: 512, y: 560, lon: 0.42, rieng: 1 } },
      dien: ['0.85 bien nhin trai', '1.7 bien nhin len', '2.7 bien nhin phai', '3.2 bien nhin ta', '3.4 bien mat vui 1.3', '1.55 muc nhin trai', '1.9 muc mat tron 0.9', '2.6 muc nhin phai', '3.4 muc nhin ta', '3.6 muc mat vui 1.6', '5.35 muc nhin phai', '5.3 bien nhin phai', '5.9 bien nhin len', '6.2 muc mat tron 0.6', '6.6 bien nhin trai', '6.7 muc nhin trai', '7.15 bien nhin ta', '7.3 bien mat vui 1.5', '7.2 muc nhin ta', '7.3 muc vay P 2', '7.4 muc mat vui 1.4'],
      sua(the, ta, vai) {
        const p = the.bien, m = the.muc, c = the.caheo, B = vai.bien.m; nin(B, p, ta, this.D); doiThan(B, matBien(ta)); p.gx *= 0.9; p.gy *= 0.8
        const an = nay((ta - 0.35) / 0.45) * (1 - muot((ta - 8.85) / 0.35)); m.hien = an; m.dat = 0; m.nhinRot = 0; let lac = 1; for (const [t, d] of this.NHAY) lac += 2.4 * Math.exp(-Math.max(0, ta - t - d) * 1.6) * (ta > t + d ? 1 : 0)
        this.nhap = 8 * S(ta * 1.9) * (0.7 + 0.3 * lac); this.lac = 3 * S(ta * 1.9 + 1.2) * lac; m.dy += this.nhap / (LH * 0.34); m.xoay = -17 + this.lac; m.bong = 0
        const L = this.NHAY.find(([t, d]) => ta > t && ta < t + d); c.hien = L ? 1 : 0; c.dat = 0; c.nhinRot = 0
        if (L) { const [X, Y, g] = nhayCung((ta - L[0]) / L[1], 212, 812, 600, 455), M1 = vai.caheo.m; M1.x = X; M1.y = Y + 60; c.xoay = g; this.lat = L[2] }
      },
      dung(x) {
        const v = x.vai, troi = x.el(x.sau, 'path', { d: 'M0 0H1024V420H0Z', fill: TROI }); boVien(v.bien.m); const xa = x.el(v.bien.m.gThan, 'path', { fill: NHAT, transform: `scale(${1 / LH}) translate(-512 -1000)` }), gon = x.el(v.bien.m.gThan, 'g', { transform: `scale(${1 / LH}) translate(-512 -1000)` }), sauPhao = duoiVai(v.muc.m), phao = document.createElementNS(NS, 'g'); v.muc.m.g.after(phao)
        const [heo] = catVai(x, v.caheo.m, 'M-20-300H1044V566H-20Z'), g = x.el(x.truoc, 'g'), gan = matNuoc(x.truoc, { y: 880, a: 11, buoc: 330, mau: DAM, toc: -46 }), ring = (w, m, h) => `<path d="M-78 0A78 27 0 0 ${h} 78 0" fill="none" stroke="${m}" stroke-width="${w}"/>`
        // Phao tròn sọc đỏ trắng: nửa sau nằm dưới mực, nửa trước đè lên mực.
        const soc = (h) => ring(26, M.trang, h) + `<path d="M-78 0A78 27 0 0 ${h} 78 0" fill="none" stroke="${M.son}" stroke-width="26" stroke-dasharray="36 37" stroke-dashoffset="${h ? -20 : -18}"/>`
        sauPhao.innerHTML = E(0, 12, 112, 34, DAM, 'opacity="0.55"') + soc(1); phao.innerHTML = soc(0)
        return (ta, the, { hien }) => {
          const h = kep(hien), pha = (ta / 9.4) * 2 * PI * 4; troi.style.opacity = f(h * 100) / 100; xa.style.opacity = gon.style.opacity = f(h * 100) / 100; gan(ta, 260 * (1 - h))
          let a = '', b = ''; for (let X = -62; X <= 1086; X += 28) { a += `${a ? 'L' : 'M'}${X} ${f(CHAN_TROI + 1 + 5 * S((X / 230) * 2 * PI + pha))}`; b = `L${X} ${f(436 + 8 * S((X / 287) * 2 * PI - pha * 0.75))}` + b } xa.setAttribute('d', a + b + 'Z')
          gon.innerHTML = vach([[90, 560, 70], [250, 690, 90], [820, 640, 84], [150, 820, 96], [720, 800, 100], [900, 500, 56], [420, 850, 70]].map(([X, Y, l], i) => { const z = X + 16 * S(ta * 0.9 + i * 1.8); return `M${f(z)} ${Y}q${l / 4}-13 ${l / 2} 0t${l / 2} 0` }).join(''), LOANG, 7)
          const T = `translate(512 ${f(536 + this.nhap)}) rotate(${f(this.lac * 0.8)}) scale(${f(the.muc.hien * 100) / 100})`; sauPhao.setAttribute('transform', T); phao.setAttribute('transform', T)
          heo.setAttribute('transform', ''); v.caheo.m.g.style.transform = ''
          const lat = this.lat && ta > 5; let d = ''; for (const [t, l, n] of this.NHAY) for (const [q, X] of [[t + 0.02, 212], [t + l - 0.06, 812]]) { const X1 = n ? 1024 - X : X; d += vongSong(ta, q, X1, 566, 40, 150, 0.24, 1.2, M.trang, 10) + banNuoc(ta, q, X1, 562, { n: 7, cao: 110, rong: 120, r: 13, lau: 0.7, m: M.trang }) }
          g.innerHTML = d; heo.parentNode.style.display = ''; heo.setAttribute('transform', lat ? 'translate(1024 0) scale(-1 1)' : '')
        }
      },
    },
  })

  /* ================= 浪: một con sóng cuộn ================= */
  const LS = 4.4, SR = doiR(LS, 512, 1000)
  const SONG_THAP = [[-70, 1096, 0.2], [-70, 786, 0.5], [60, 768], [170, 742], [262, 712], [350, 688], [440, 674], [520, 672], [584, 682], [626, 696, 0.6], [640, 704, 0.7], [652, 710], [664, 716], [680, 724], [708, 736], [744, 752], [800, 774], [890, 794], [1094, 796, 0.5], [1094, 1096, 0.2]]
  const SONG_CAO = [[-70, 1096, 0.2], [-70, 742, 0.5], [50, 676], [140, 548], [222, 396], [330, 250], [478, 170], [628, 178], [738, 262], [772, 392, 0.45], [712, 330, 0.8], [622, 306], [548, 356], [516, 462], [532, 586], [600, 694], [718, 768], [880, 806], [1094, 796, 0.5], [1094, 1096, 0.2]]
  const dangSong = (k, t = 0) => SONG_THAP.map(([x, y, m], i) => { const [X, Y] = SONG_CAO[i], g = i > 4 && i < 14 ? k : 0; return [tron(x, X, k) + 7 * S(t * 1.7 + i * 0.5) * g, tron(y, Y, k) + 6 * S(t * 2.1 - i * 0.45) * (i > 0 && i < 18 ? 0.4 + 0.6 * k : 0), m] })
  Object.assign(NHAN_VAT, { consong: vat('Con sóng', 260, 190, outline(dangSong(0).map(SR.q)), { x: 16.5, y: -60, to: 2.1 }, () => [], { mau: { mau: NUOC } }) })
  Object.assign(CANH, {
    浪: {
      lon: LS, dat: 1000, D: 9.2, vai: { song: { ai: 'consong', x: 512 }, muc: { x: 760, y: 760, lon: 0.47, rieng: 1, the: { T: 'xoe', P: 'xoe' } } },
      dien: ['0.4 song mat ngu 0.5', '0.95 song nhin phai', '1.9 song mat vui 1', '3.9 song mat tron 0.9', '4.9 song mat vui 0.9', '5.9 song nhin len', '6.8 song nhin ta', '7 song mat vui 1.5', '1 muc nhin trai', '1.5 muc nhin len', '2.3 muc nhin phai', '2.6 muc mat vui 1.1', '3.9 muc mat tron 0.95', '4.95 muc mat vui 0.7', '6.75 muc nhin ta', '6.9 muc mat vui 1.5'],
      cao: (t) => 0.92 * nay((t - 0.45) / 1.35) + 0.08 * muot((t - 0.45) / 1.35) + 0.03 * S(t * 1.5) * muot((t - 1.8) / 0.8),
      /** Chỗ ván trên sườn sóng, 0 là sát vách, 1 là ra xa. */
      cho: (t) => 0.92 - 0.55 * len(t, 1.0, 1.5) + 0.34 * len(t, 2.7, 1.1) - 0.36 * len(t, 4.9, 0.9) + 0.4 * len(t, 6.2, 1.1),
      sua(the, ta, vai) {
        const p = the.song, m = the.muc, B = vai.song.m, k = this.cao(ta), P = (this.P = dangSong(k, ta)); nin(B, p, ta, this.D); doiThan(B, outline(P.map(SR.q))); this.k = k
        B.gMat.setAttribute('transform', `translate(${f((tron(420, 292, k) - 512) / LS)} ${f((tron(850, 530, k) - 1000) / LS + 60)})`)
        // Sườn sóng dưới chân ván: đường gấp qua các điểm 14 tới 18 của viền.
        const s = this.cho(ta), Q = P.slice(14, 19), w = s * 3.1, i = Math.min(3, Math.floor(w)), u = w - i, X = tron(Q[i][0], Q[i + 1][0], u), q = (a) => { const z = kep(a, 0, 3.99), j = Math.floor(z), o = z - j, a0 = Q[Math.max(0, j - 1)], a1 = Q[j], a2 = Q[j + 1], a3 = Q[Math.min(4, j + 2)]; return [0, 1].map((n) => 0.5 * (2 * a1[n] + (a2[n] - a0[n]) * o + (2 * a0[n] - 5 * a1[n] + 4 * a2[n] - a3[n]) * o * o + (3 * a1[n] - a0[n] - 3 * a2[n] + a3[n]) * o ** 3)) }
        const a = q(w), b = q(w - 0.25), c = q(w + 0.25), g = (Math.atan2(c[1] - b[1], c[0] - b[0]) * 180) / PI, chao = 15 * S((ta - 3.9) * 9) * giu(ta, 3.9, 5, 0.25), bat = xung(ta, 5.55, 6.35)
        const M1 = vai.muc.m; M1.x = a[0]; M1.y = a[1] - 20; m.hien = nay((ta - 0.3) / 0.4) * (1 - muot((ta - 8.7) / 0.35)); m.dat = 0; m.nhinRot = 0; this.van = { x: a[0], y: a[1] - 16 - 130 * bat, g: g * 0.85 + chao * 0.35 - 16 * S(2 * PI * kep((ta - 5.55) / 0.8)) * 0.8 }
        m.dy -= (130 * bat) / M1.s; m.rot += this.van.g * 0.55 + chao; m.q += 0.07 - 0.05 * bat + 0.12 * xung(ta, 6.3, 6.6); const v = giu(ta, 3.9, 5, 0.25)
        for (const [t, z] of [['T', -1], ['P', 1]]) m.tay[t] = { c: [z * 50, -46 - z * 16 * S((ta - 3.9) * 9) * v - 26 * bat + 4 * S(ta * 3 + z)], k: 0.7 }
      },
      dung(x) {
        const v = x.vai; boVien(v.song.m); const xa = matNuoc(x.sau, { y: 742, a: 9, buoc: 300, mau: NHAT, toc: -40 }), bot = duoiVai(v.muc.m), van = duoiVai(v.muc.m), g = x.el(x.truoc, 'g'), gan = matNuoc(x.truoc, { y: 906, a: 12, buoc: 340, mau: DAM, toc: -90 })
        van.innerHTML = `<g>${mien(outline([[-112, -14, 0.5], [-84, -8], [0, -3], [84, -8], [114, -16, 0.5], [88, 9], [0, 15], [-88, 9]]), M.nghe)}${vach('M-84 2Q0 9 86 1', M.trang, 5)}</g>`
        return (ta, the, { hien }) => {
          const h = kep(hien), k = this.k, P = this.P; xa(ta, 300 * (1 - h), 1); gan(ta, 160 * (1 - h), 1); van.firstChild.setAttribute('transform', `translate(${f(this.van.x)} ${f(this.van.y)}) rotate(${f(this.van.g)}) scale(${f(the.muc.hien * 100) / 100})`)
          // Vân nước chạy theo bụng sóng, cuộn lên không ngừng.
          const van1 = [30, 62, 96].map((o, j) => cong([13, 12, 11].length ? [16, 15, 14, 13, 12, 11].map((i) => { const [X, Y] = P[i], [cx, cy] = [660, 470], d = Math.hypot(X - cx, Y - cy) || 1; return [X + ((X - cx) / d) * o * (0.7 + 0.3 * k), Y + ((Y - cy) / d) * o * (0.6 + 0.4 * k)] }) : [])).map((d, j) => vach(d, j === 1 ? LOANG : NHAT, 9 - j, `stroke-dasharray="${150 + j * 40} 60" stroke-dashoffset="${f(-ta * 150 - j * 70)}" opacity="${f(h * kep(k * 1.3 - 0.2) * 100) / 100}"`)).join('')
          // Bọt trắng trên đầu sóng.
          const B = []; for (let i = 5; i < 9; i++) for (const u of [0, 0.34, 0.67]) B.push([tron(P[i][0], P[i + 1][0], u), tron(P[i][1], P[i + 1][1], u)]); B.push(P[9])
          const bt = B.map(([X, Y], i) => { const w = kep(0.35 + 0.65 * k) * h, r = (24 + 11 * S(i * 2.4) + 13 * S((i / 12) * PI)) * w * (1 + 0.08 * S(ta * 4 + i * 1.7)); return cham(f(X + 4 * S(ta * 3 + i)), f(Y + 6), f(r), M.trang) }).join('')
          const giot = Array.from({ length: 7 }, (_, i) => { const u = vong(ta / 1.3 + i / 7, 1), o = kep((k - 0.6) / 0.3) * h; return cham(f(P[9][0] - 60 + i * 17 + 34 * u), f(P[9][1] - 30 - 50 * u + 210 * u * u), f((9 - 5 * u) * o * kep(u / 0.1)), M.trang) }).join('')
          bot.innerHTML = van1 + bt + giot
          // Vệt nước rẽ dưới ván.
          const { x: X, y: Y, g: G } = this.van, r = the.muc.hien * (1 - xung(ta, 5.55, 6.35)); g.innerHTML = r > 0.05 ? `<g transform="translate(${f(X)} ${f(Y + 10)}) rotate(${f(G)})" opacity="${f(r * 100) / 100}">${[0, 1, 2, 3].map((i) => cham(f(-96 - i * 23 - 5 * S(ta * 9 + i)), f(6 - Math.abs(S(ta * 11 + i * 1.3)) * 14), f(15 - i * 3), M.trang)).join('')}</g>` : ''
        }
      },
    },
  })

  /* ================= 河: dòng sông uốn khúc, nhìn từ trên ================= */
  const LN = 4, NR = doiR(LN, 512, 1000), TN = tuyen([[400, -80], [610, -70], [780, 30], [780, 170], [780, 305], [660, 360], [530, 382], [400, 404], [270, 460], [270, 600], [270, 740], [400, 795], [530, 822], [660, 850], [790, 930], [780, 1130]]), RN = (s) => tron(80, 108, kep(s)) + 28 * Math.exp(-(((s - 0.6) / 0.12) ** 2)), DN = dai(TN, 0, 1, RN, (q) => NR.q(q).slice(0, 2), 150), CHO_N = 0.6, oMat = (({ x, y, tx, ty }) => ({ x: x, y }))(TN(CHO_N))
  Object.assign(NHAN_VAT, { dongsong: vat('Dòng sông', 240, 290, DN, { giua: (oMat.x - 512) / LN, x: 14, y: (oMat.y - 1000) / LN, to: 2.4 }, () => [], { mau: { mau: NUOC } }) })
  /** Thuyền giấy trắng gấp, đáy ở (0, 0), rộng 150. */
  const thuyenGiay = mien('M-34-22L2-104L40-20Z', M.trang) + mien('M2-104L40-20L8-22Z', '#d9d5c9') + mien('M-80-48L-30-27H34L82-50L48 6Q0 14-48 6Z', M.trang) + mien('M34-27L82-50L48 6Q26 11 4 11Z', '#e3dfd3') + vach('M-30-27H34', '#c9c4b6', 3)
  Object.assign(CANH, {
    河: {
      lon: LN, dat: 1000, D: 9.8, vai: { song: { ai: 'dongsong', x: 512 } },
      dien: ['4.6 song mat tron 0.5', '5.05 song mat ngu 0.55', '5.65 song mat vui 1.1', '8.2 song nhin ta', '8.3 song mat vui 1.1'],
      /** Thuyền ở quãng nào của sông: trôi tới khúc quanh thì mắc vào bờ, được sóng đẩy ra rồi trôi tiếp. */
      quang: (t) => 0.155 + 0.265 * (0.55 * kep((t - 0.5) / 3.1) + 0.45 * muot((t - 0.5) / 3.1)) + 0.62 * (0.5 * len(t, 5.45, 3.2) + 0.5 * kep((t - 5.45) / 3.2) ** 1.3),
      lech: (s) => 0.64 * muot((s - 0.2) / 0.2) * (1 - muot((s - 0.74) / 0.18)) + 0.12 * Math.exp(-(((s - 0.42) / 0.05) ** 2)),
      sua(the, ta, vai) {
        const p = the.song, m = vai.song.m; nin(m, p, ta, this.D); const s = this.quang(ta), q = TN(kep(s, 0, 1)), w = RN(s) * this.lech(s) * 1.0, X = q.x + q.ty * w, Y = q.y - q.tx * w; this.o = { x: X, y: Y, s, tx: q.tx }
        const k = giu(ta, 0.7, 8.2, 0.3), a = X - oMat.x, b = Y - 40 - oMat.y, d = Math.hypot(a, b) || 1; if (p.mat !== 'ngu') { const gan = 0; p.gx = tron(p.gx, (a / d) * 1.15 * (1 - 0.8 * gan), k); p.gy = tron(p.gy, (b / d) * 1.1, k) }
        // Thuyền lướt sát bên thì dòng sông nép mắt sang, nhắm tít vì nhột.
        const nep = kep(1.7 - Math.hypot(X - oMat.x, Y - oMat.y) / 100) * (ta > 5.6 ? 1 : 0); m.gMat.setAttribute('transform', `translate(${f(-13 * muot(nep))} 0) translate(${m.m.giua} ${m.m.y}) scale(${(1 - 0.22 * muot(nep)).toFixed(3)}) translate(${-m.m.giua} ${-m.m.y})`); if (nep > 0.35) p.mat = 'ngu'
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), m = x.vai.song.m; boVien(m); s.innerHTML = mien('M0 0H1024V1024H0Z', CO) + mien(dai(TN, 0, 1, (q) => RN(q) + 30, (q) => q, 150), '#8aa673') + mien(dai(TN, 0, 1, (q) => RN(q) + 13, (q) => q, 150), NHAT);
        const g = x.el(x.truoc, 'g'), th = x.el(x.truoc, 'g'); th.innerHTML = thuyenGiay
        // Mấy sợi nước chạy xuôi dòng: [làn, lệch pha, dài].
        const SOI = [[-0.62, 0, 0.05], [0.62, 0.13, 0.06], [-0.2, 0.27, 0.045], [0.3, 0.4, 0.05], [-0.66, 0.5, 0.055], [0.7, 0.62, 0.05], [0.05, 0.74, 0.05], [-0.4, 0.87, 0.05]]
        return (ta, the, { hien }) => {
          const h = kep(hien), o = this.o, tr = o.s > 0.01 && o.s < 1.03 ? nay((ta - 0.5) / 0.3) * kep(h) : 0; s.style.opacity = f(h * 100) / 100
          let d = ''; for (const [l, p0, dl] of SOI) { const u = vong(p0 + ta * 0.075, 1); let q = ''; for (let i = 0; i <= 6; i++) { const e = kep(u + (dl * i) / 6 - 0.02), z = TN(e), r = RN(e) * l; if (Math.hypot(z.x - z.ty * r - oMat.x, z.y + z.tx * r - oMat.y) < 118) { q = ''; break } q += `${q ? 'L' : 'M'}${f(z.x - z.ty * r)} ${f(z.y + z.tx * r)}` } if (q) d += q }
          let day = ''; if (ta > 5 && ta < 6.4) for (const i of [0, 1, 2]) day += vongSong(ta, 5.05 + i * 0.16, tron(oMat.x, o.x, 0.45), tron(oMat.y, o.y, 0.45), 30, 130, 0.5, 0.9, M.trang, 9)
          g.innerHTML = vach(d, LOANG, 8, `opacity="${h}"`) + day + (tr > 0.05 ? E(o.x, o.y + 10, 96 * tr, 20 * tr, DAM, 'opacity="0.5"') : '')
          const cung = rung(ta, 3.55, 15, 3.5), mac = giu(ta, 3.6, 5.5, 0.3); th.setAttribute('transform', `translate(${f(o.x)} ${f(o.y + 4 * S(ta * 3.1))}) rotate(${f(5 * S(ta * 2.3) + 13 * cung - 9 * mac + (ta > 5.4 ? 12 * rung(ta, 5.45, 7, 1.6) : 0))}) scale(${f(tr * 78) / 100})`)
        }
      },
    },
  })

  /** Đặt bàn tay của một vai tới điểm trên sân. u: mức theo từ 0 tới 1. */
  const tayToi = (vai, the, ten, tay, P, u = 1, o = {}) => { if (u <= 0) return; const p = the[ten]; p.tay[tay] = { ...phaTay(p.tay[tay], { c: vai[ten].m.vaoRieng(p, P), k: 0.7, ...o }, u), nghi: u < 0.5 ? undefined : false } }
  /** Nối mềm các mốc [giây, giá trị]. */
  const theoMoc = (L, t) => { if (t <= L[0][0]) return L[0][1]; for (let i = 1; i < L.length; i++) if (t < L[i][0]) return tron(L[i - 1][1], L[i][1], muot((t - L[i - 1][0]) / (L[i][0] - L[i - 1][0]))); return L.at(-1)[1] }

  /* ================= 潮: trăng kéo nước lên rồi thả nước xuống ================= */
  const LC = 4, CR = doiR(LC, 512, 1000), BAI = 'M-30 566C120 548 250 590 400 610S760 640 1054 706V1090H-30Z', trieu = (y, t) => mang(CR.q, y, 7, 286, (t / 10) * 2 * PI * 5), THAP = 858, CAO = 604
  Object.assign(NHAN_VAT, {
    nuoctrieu: vat('Nước triều', 280, 60, trieu(THAP, 0), { x: 18, y: -60, to: 2.1 }, () => [], { mau: { mau: NUOC } }),
    concua: vat('Con cua', 104, 62, outline([[-48, -34, 0.8], [-34, -54], [0, -60], [34, -54], [48, -34, 0.8], [34, -14], [0, -8], [-34, -14]]), { x: 14, y: -37, to: 1.7 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -26], ve: vach('M-36-24L-58-20L-64-4M-32-18L-48-8L-50 4M-26-14L-34-2L-34 6M36-24L58-20L64-4M32-18L48-8L50 4M26-14L34-2L34 6', '#a94f22', 6) },
      ...[-1, 1].map((s) => ({ lop: 'sau', thu: 1, goc: [s * 40, -44], ve: vach(`M${s * 38}-44L${s * 58}-58`, '#a94f22', 8) + mien(outline([[s * 52, -56], [s * 50, -74], [s * 60, -88], [s * 64, -74, 0.4], [s * 74, -84, 0.6], [s * 78, -68], [s * 68, -54]]), M.cam), dong: (t, k) => `rotate(${f(s * (-6 + 9 * S(t * 7 + s)) * k)} ${s * 40} -44)` })),
    ], { mau: { mau: M.cam } }),
  })
  /** Vỏ sò không mắt, đáy ở (x, y). */
  const voSo = (x, y, r, g, m = '#efbfb8', n = '#c9685f') => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${r})">${mien(outline([[0, 0, 0.5], [-20, -8], [-34, -28], [-24, -50], [0, -58], [24, -50], [34, -28], [20, -8]]), m) + vach('M0-8V-48M-7-9L-19-40M7-9L19-40', n, 4)}</g>`
  Object.assign(CANH, {
    潮: {
      lon: LC, dat: 1000, D: 10, vai: { cua: { ai: 'concua', x: 268, y: 812, lon: 0.4, rieng: 1 }, muc: { x: 560, y: 600, lon: 0.56 }, bien: { ai: 'nuoctrieu', x: 512 } },
      dien: ['0.8 bien nhin trai', '2 bien nhin len', '3.9 bien nhin ta', '4 bien mat vui 0.8', '5.2 bien nhin phai', '7.4 bien nhin trai', '8.3 bien nhin ta', '8.4 bien mat vui 1.1',
        '1.1 muc nhin trai', '2 muc nhin len', '3.05 muc nhin xuong', '3.6 muc mat tron 0.9', '4.6 muc mat vui 0.8', '5.6 muc nhin xuong', '6.6 muc nhin trai', '7.3 muc nhin cua', '7.7 muc vay T 2', '7.8 muc mat vui 1.3', '7 cua nhin phai', '7.3 cua nhun 1.4', '7.9 cua mat vui 1.2'],
      muc: (t) => tron(THAP, CAO, muot((t - 0.95) / 2.75) * (1 - muot((t - 4.7) / 2.2))) + 5 * S(t * 2.2) * giu(t, 0.6, 9.6, 0.4),
      trang(t) { const u = 0.5 * kep((t - 0.4) / 8.2) + 0.5 * (0.5 * muot((t - 0.4) / 3.8) + 0.5 * muot((t - 4.6) / 3.8)); return [tron(168, 862, u), 330 - 4 * 185 * u * (1 - u)] },
      sua(the, ta, vai) {
        const b = the.bien, m = the.muc, c = the.cua, B = vai.bien.m, y = ta === 0 || ta >= this.D - 0.01 ? THAP : this.muc(ta); this.y = y; nin(B, b, ta, this.D); doiThan(B, trieu(y, ta)); B.gMat.setAttribute('transform', `translate(0 ${f((y - 1000 + 112) / LC + 60 - 8)})`); b.gy *= 0.6
        // Nước vừa chạm chân thì mực co chân lên, rồi thả xuống nghịch nước.
        const co = giu(ta, 3.35, 4.35, 0.18), dap = giu(ta, 4.45, 5.3, 0.15); m.dat = 0; m.nhinRot *= 0.6; m.dy -= 9 * co; m.q += 0.05 * co; m.chan = (i, k) => [k[0] * (1 + 0.12 * co), k[1] + 5 - 13 * co + 5 * dap * S(ta * 17 + i * 2.2)]; if (co > 0.02) for (const [t, z] of [['T', -1], ['P', 1]]) m.tay[t] = phaTay(m.tay[t], { c: [z * 48, -66], k: 0.9 }, co)
        c.hien = ta > 5.2 ? nay((ta - 6.55) / 0.5) * (1 - muot((ta - 9.5) / 0.3)) : 0; c.dat = 0.6; c.dx += 7 * S((ta - 6.8) * 5) * giu(ta, 6.8, 7.7, 0.2); c.nhinRot = 0
      },
      dung(x) {
        const id = maId('ct'), s = x.el(x.sau, 'g'), B = x.vai.bien.m; boVien(B); s.innerHTML = `<clipPath id="${id}"><path d="M-30 ${CAO + 6}H1054V1090H-30Z"/></clipPath>${mien('M0 0H1024V1024H0Z', DEM)}<g class="tr">${cham(0, 0, 84, '#f7e2a4') + cham(-26, -22, 15, '#e8cd85') + cham(29, 9, 20, '#e8cd85') + cham(-15, 35, 10, '#e8cd85')}</g><g class="dd">${mien(BAI, CAT)}<g class="uot" clip-path="url(#${id})">${mien(BAI, CAT_DAM)}</g><g class="so">${voSo(150, 720, 1.05, -16) + voSo(842, 800, 1.2, 14, '#f8edd6', '#cda25a') + voSo(400, 832, 0.8, 24, '#f8edd6', '#cda25a')}</g>${mien(goc([[418, 852, 10], [436, 700, 40], [500, 598, 34], [600, 584, 34], [676, 640, 44], [724, 780, 40], [738, 852, 10]]), DA)}${mien(goc([[600, 700, 20], [676, 660, 30], [722, 780, 30], [736, 852, 6], [560, 852, 20]]), DA_DAM)}${vach('M476 742L520 716M486 790L516 782', DA_DAM, 8)}</g>`
        const [tr, dd, uot, so] = ['.tr', '.dd', '.uot', '.so'].map((c) => s.querySelector(c)), bot = x.el(B.gThan, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), [X, Y] = this.trang(ta); s.style.opacity = f(h * 100) / 100; tr.setAttribute('transform', `translate(${f(X)} ${f(Y)})`); dd.setAttribute('transform', `translate(0 ${f(120 * (1 - h))})`); uot.style.opacity = so.style.opacity = ta > 4.2 ? 1 : 0
          let d = ''; for (let i = -62; i <= 1086; i += 28) d += `${d ? 'L' : 'M'}${CR.q([i, this.y + 4 + 7 * S((i / 286) * 2 * PI + (ta / 10) * 2 * PI * 5)]).slice(0, 2).map(f).join(' ')}`
          const g = (y, a, b) => `M${CR.q([a + 14 * S(ta * 0.9 + a), y]).slice(0, 2).map(f).join(' ')}q${b / 16}-3 ${b / 8} 0t${b / 8} 0`; bot.innerHTML = vach(d, M.trang, 3, `opacity="${h}"`) + vach(g(this.y + 70, 120, 84) + g(this.y + 118, 760, 90) + (this.y < 760 ? g(this.y + 190, 260, 90) + g(this.y + 240, 640, 96) : ''), LOANG, 1.9, `opacity="${h}"`)
        }
      },
    },
  })

  /* ================= 江: sông lớn giữa hai dãy núi ================= */
  const LG = 4, GR = doiR(LG, 512, 1000), BO_G = [[330, 474], [690, 474]]
  const NUI_T = 'M-60-40V712C60 690 170 640 246 590C300 556 340 520 372 476C350 440 336 380 314 336C296 300 280 306 262 268C236 214 226 148 196 108C176 82 158 92 138 60C120 32 104 10 90-40Z', NUI_T2 = 'M-60 712C60 690 170 640 246 590C300 556 340 520 372 476C330 470 296 420 262 430C222 440 210 380 170 372C120 360 96 280 50 270C10 262-20 220-60 214Z'
  Object.assign(NHAN_VAT, { songlon: vat('Sông lớn', 270, 140, `M${[[250, 474], [780, 474], [1086, 600], [1086, 1090], [-62, 1090], [-62, 600]].map((q) => GR.q(q).slice(0, 2).map(f).join(' ')).join('L')}Z`, { x: 24, y: -52, to: 2.8 }, () => [], { mau: { mau: NUOC } }) })
  Object.assign(CANH, {
    江: {
      lon: LG, dat: 1000, D: 9.6, vai: { song: { ai: 'songlon', x: 512 }, tau: { ai: 'tauthuy', x: 200, y: 590, lon: 0.19, rieng: 1 } }, COI: 3.1,
      dien: ['0.9 song nhin trai', '3.15 song mat tron 0.6', '3.2 song nhin tau', '4.4 song nhin ta', '4.5 song mat vui 1.1', '5.9 song nhin tau', '7.9 song nhin ta', '8 song mat vui 1.1', '1 tau nhin phai', '3.6 tau nhin xuong', '4.6 tau mat vui 1.2'],
      sua(the, ta, vai) {
        const p = the.song, c = the.tau, u = kep((ta - 0.7) / 8.4), T = vai.tau.m; nin(vai.song.m, p, ta, this.D); T.x = tron(300, 756, u); T.y = 590; c.hien = ta > 0.72 && ta < 9.2 ? 1 : 0; c.dat = 0; c.nhinRot = 0
        if (ta > 1 && ta < 4.3) { const a = T.x - 512; p.gx = tron(p.gx, kep(a / 260, -1, 1), len(ta, 1, 0.4)); p.gy = tron(p.gy, -0.7, len(ta, 1, 0.4)) } else if (ta > 5.9 && ta < 7.9) p.gx = tron(p.gx, kep((T.x - 512) / 260, -1, 1), len(ta, 5.9, 0.4))
        const nh = 1 + 3.2 * giu(ta, 4.5, 6, 0.5); c.dy += 2.2 * S(ta * 2.4) * nh; c.rot += 1.6 * S(ta * 2.4 + 1) * nh
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), v = x.vai, g = x.el(v.song.m.gThan, 'g', { transform: `scale(${1 / LG}) translate(-512 -1000)` }), t = x.el(x.truoc, 'g'), kh = duoiVai(v.tau.m); boVien(v.song.m)
        s.innerHTML = mien('M0 0H1024V560H0Z', TROI) + mien('M240 480C300 420 344 330 400 318C440 310 456 372 492 366C540 358 556 262 610 270C668 278 690 400 800 480Z', '#93b8c0')
        t.innerHTML = `<g>${mien(NUI_T, '#6d9181')}${mien(NUI_T2, '#527a69')}</g><g><g transform="translate(1024 0) scale(-1 1) translate(4 0)">${mien('M-60-40V712C60 690 170 640 246 590C290 560 316 520 338 476C326 420 300 400 288 350C276 300 286 262 256 214C232 176 206 190 186 142C170 100 168 40 130-40Z', '#6d9181')}${mien('M-60 712C60 690 170 640 246 590C290 560 316 520 338 476C300 462 286 500 246 470C206 440 216 380 160 352C110 328 100 350 60 300C20 250-20 262-60 250Z', '#527a69')}</g></g>`
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay((ta - 0.25) / 0.6) * (1 - muot((ta - 9.1) / 0.4)); s.style.opacity = f(h * 100) / 100; t.children[0].setAttribute('transform', `translate(${f(-430 * (1 - z))} 0)`); t.children[1].setAttribute('transform', `translate(${f(430 * (1 - z))} 0)`)
          g.innerHTML = vach([[300, 540, 46, 0], [620, 520, 40, 1], [150, 690, 80, 2], [770, 680, 84, 3], [420, 660, 70, 4], [250, 930, 120, 5], [700, 950, 130, 6], [860, 820, 100, 7], [60, 820, 90, 8]].map(([X, Y, l, i]) => { const w = X + 20 * S(ta * 0.8 + i * 1.7); return `M${f(w)} ${Y}q${l / 4}${-l / 7} ${l / 2} 0t${l / 2} 0` }).join(''), LOANG, 7, `opacity="${h}"`)
          // Khói tàu và ba tiếng còi.
          const T = v.tau.m, [X, Y] = T.raSan(the.tau, [-38, -112]); let k = ''; if (the.tau.hien) for (let i = 0; i < 14; i++) { const t0 = 0.8 + i * 0.6, u = (ta - t0) / 1.7; if (u <= 0 || u >= 1) continue; const coi = Math.abs(t0 - this.COI) < 0.7 ? 1.7 : 1; k += cham(f(X - 58 * u), f(Y - 44 * u * coi), f((6 + 12 * u) * coi * kep(u / 0.15) * kep((1 - u) / 0.4)), M.trang) }
          const c = ta - this.COI; if (c > 0 && c < 0.9) for (const i of [0, 1]) { const u = (c - i * 0.25) / 0.55; if (u > 0 && u < 1) k += vach(`M${f(X + 26 + 26 * u)} ${f(Y - 20 - 14 * u)}Q${f(X + 44 + 34 * u)} ${f(Y)} ${f(X + 26 + 26 * u)} ${f(Y + 20 + 14 * u)}`, M.trang, 6, `opacity="${f(1 - u)}"`) }
          kh.innerHTML = k + (the.tau.hien ? E(T.x, 592, 80, 8, DAM, 'opacity="0.6"') : '')
        }
      },
    },
  })

  /* ================= 湖: hồ phẳng lặng in bóng núi ================= */
  const LO = 4, OR = doiR(LO, 512, 1000), VHO = [[96, 520, 0.7], [180, 474, 0.5], [512, 470], [850, 474, 0.5], [934, 522, 0.7], [986, 660], [900, 850], [700, 950], [470, 962], [220, 910], [70, 790], [38, 640]]
  const NUI_H = [['M-40 482L120 262Q150 226 180 262L250 344L372 176Q410 128 446 178L560 340L676 214Q706 184 736 216L826 330L880 282Q904 262 928 284L1064 430V482Z', '#87a8a2'], ['M-40 482V410L40 350Q66 332 92 352L240 482ZM620 482L826 372Q850 360 874 374L1064 470V482Z', '#5f8575']]
  Object.assign(NHAN_VAT, { honuoc: vat('Hồ nước', 240, 122, outline(VHO.map(OR.q)), { x: 21, y: -29, to: 2.2 }, () => [
    { lop: 'ao', thu: 0, goc: OR.q([512, 474]).slice(0, 2), ve: OR.v('<g></g>'), song: (g, t) => { const e = g.firstChild.firstChild; if (!e.innerHTML) e.innerHTML = Array.from({ length: 9 }, (_, i) => { const id = maId('dn'), y = 470 + i * 26; return `<clipPath id="${id}"><path d="M-60 ${y}H1084V${y + 26.6}H-60Z"/></clipPath><g clip-path="url(#${id})"><g class="b">${NUI_H.map(([d], j) => `<path d="${d}" transform="translate(0 821) scale(1 -0.72)" fill="${j ? '#3f7093' : '#4c80a9'}"/>`).join('')}</g></g>` }).join(''); e.querySelectorAll('.b').forEach((b, i) => b.setAttribute('transform', `translate(${f(S(t * 1.5 + i * 0.9) * (1 + i * 0.9))} 0)`)) } },
  ], { mau: { mau: NUOC } }) })
  const thuyenGo = mien(goc([[-122, -44, 8], [-84, -26, 20], [84, -26, 20], [122, -46, 8], [92, 14, 24], [64, 22, 12], [-64, 22, 12], [-92, 14, 24]]), GO) + vach('M-120-40Q-84-19 0-19T120-42', '#c99257', 8) + vach('M-88 3H80', GO_DAM, 4)
  Object.assign(CANH, {
    湖: {
      lon: LO, dat: 1000, D: 10, YT: 628, vai: { ho: { ai: 'honuoc', x: 512 }, bong: { ai: 'muc', x: 512, y: 628, lon: 0.5, rieng: 1, mau: '#2c587b' }, muc: { x: 512, y: 628, lon: 0.5, rieng: 1 } },
      dien: ['0.9 ho nhin len', '2.4 ho nhin ta', '2.7 ho mat ngu 1.5', '6.4 ho nhin len', '8.1 ho nhin ta', '8.2 ho mat vui 1.2', '1 muc nhin phai', '3.6 muc nhin ta', '4.3 muc nhin xuong', '4.75 muc vay T 2 0.95', '5.95 muc mat tron 0.8', '6.8 muc mat vui 1.2', '8.1 muc nhin ta', '1 bong nhin phai', '3.6 bong nhin ta', '4.4 bong nhin xuong', '5.75 bong vay T 2 0.95', '6.1 bong mat vui 1.5'],
      sua(the, ta, vai) {
        nin(vai.ho.m, the.ho, ta, this.D); the.ho.gy *= 0.6; const u = 0.25 * kep((ta - 0.4) / 4) + 0.75 * (len(ta, 0.7, 1.7) * 0.5 + len(ta, 1.9, 1.9) * 0.5), X = tron(330, 520, u), z = nay((ta - 0.3) / 0.45) * (1 - muot((ta - 9.5) / 0.35)), cheo = S((ta - 0.9) * 5.2) * giu(ta, 0.9, 3.3, 0.3); this.X = X; this.cheo = cheo; this.z = z; this.nh = 2.4 * S(ta * 1.7) + 2 * cheo
        for (const k of ['muc', 'bong']) { const p = the[k], m = vai[k].m; m.x = X; m.y = this.YT - 6 + this.nh; p.hien = z; p.dat = 0; p.nhinRot *= 0.4; p.rot += 5 * cheo + 0.8 * S(ta * 1.7 + 1) }
        this.mai = giu(ta, 0.7, 3.7, 0.3); const A = [X + 78 + 18 * cheo, this.YT - 74 + this.nh]; this.A = A; for (const k of ['muc', 'bong']) tayToi(vai, the, k, 'P', A, this.mai, { k: 0.5 })
      },
      dung(x) {
        const v = x.vai, s = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g'), g = duoiVai(v.muc.m), lat = duoiVai(v.bong.m); lat.append(v.bong.m.g); boVien(v.bong.m); boVien(v.ho.m)
        const thb = x.el(lat, 'g'); thb.innerHTML = thuyenGo; for (const e of thb.children) { const a = e.getAttribute('fill') === 'none' ? 'stroke' : 'fill'; e.setAttribute(a, a === 'fill' ? '#376489' : '#2c587b') }
        s.innerHTML = mien('M0 0H1024V500H0Z', TROI) + `<g>${NUI_H.map(([d, m]) => mien(d, m)).join('')}</g>` + mien('M-20 478H1044V1044H-20Z', CO) + mien(outline(VHO.map(([X, Y, k]) => [512 + (X - 512) * 1.035, Y < 530 ? Y : 720 + (Y - 720) * 1.06, k])), '#8aa673')
        return (ta, the, { hien }) => {
          const h = kep(hien), { X, YT, z, nh, cheo } = this; s.style.opacity = f(h * 100) / 100; s.children[1].setAttribute('transform', `translate(0 ${f(482 * (1 - nay(hien)))}) scale(1 ${f(nay(hien) * 100) / 100})`)
          // Bóng của thuyền và mực lật ngược dưới mặt nước. Chính cái bóng ấy lát nữa vẫy lại.
          lat.setAttribute('transform', `translate(0 ${f(YT + 22)}) scale(1 -0.68) translate(0 ${f(-YT - 22)})`); lat.style.opacity = f(0.9 * kep(z) * 100) / 100; const T = `translate(${f(X)} ${f(YT + nh)}) rotate(${f(1.4 * S(ta * 1.7) + 2 * cheo)}) scale(${f(z * 100) / 100})`; thb.setAttribute('transform', T)
          g.innerHTML = [0.95, 2.15, 3.35].map((k) => vongSong(ta, k, X, YT + 22, 120, 250, 0.16, 1.9, LOANG, 6)).join('')
          const m = this.mai, A = this.A; t.innerHTML = `<g transform="${T}">${thuyenGo}</g>` + (m > 0.03 ? `<g transform="translate(${f(A[0])} ${f(A[1])}) rotate(${f(-16 + 24 * cheo)}) scale(${f(m * 100) / 100})">${vach('M0-46V96', '#d3a468', 10)}${mien(outline([[-7, 88], [7, 88], [18, 116], [14, 156], [-14, 156], [-18, 116]]), '#d3a468')}${E(0, 0, 11, 9, M.muc, `stroke="${GIAY}" stroke-width="3.5"`)}</g>` : '')
        }
      },
    },
  })

  /* ================= 池: ao nhỏ, lá sen, hoa sen, ếch ================= */
  const LA = 4.2, AR = doiR(LA, 512, 930), VAO = [[118, 650], [190, 548], [360, 500], [560, 512], [740, 488], [880, 556], [922, 676], [850, 800], [690, 872], [500, 886], [300, 876], [160, 790]]
  const LA_SEN = [[284, 640, 128], [556, 590, 108], [768, 712, 88]]
  const ECH_NGOI = [[-38, -2, 0.5], [-54, -14], [-50, -36], [-38, -50], [-34, -66], [-22, -74], [-10, -66, 0.7], [0, -62, 0.7], [10, -66, 0.7], [22, -74], [34, -66], [38, -50], [50, -36], [54, -14], [38, -2, 0.5], [0, 0]]
  Object.assign(NHAN_VAT, {
    aonho: vat('Cái ao nhỏ', 192, 96, outline(VAO.map(AR.q)), { giua: -4, x: 18, y: -36, to: 2 }, () => [], { mau: { mau: NUOC } }),
    conech: vat('Con ếch', 108, 76, outline(ECH_NGOI), { x: 22, y: -62, to: 1.75 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -10], ve: E(0, -8, 27, 24, '#dbe3a5') }, { lop: 'than', thu: 1, goc: [0, -44], ve: vach('M-27-2V-17M27-2V-17', '#4f7a33', 4) },
    ], { mau: { mau: '#76a848' } }),
  })
  /** Lá sen nhìn nghiêng, khuyết một múi, gân toả từ giữa. */
  const laSen = (r, m, d) => { const q = (g, k = 1) => `${f(C((g * PI) / 180) * r * k)} ${f(S((g * PI) / 180) * r * 0.42 * k)}`; return mien(`M${q(-62, 0.12)}L${Array.from({ length: 34 }, (_, i) => q(-40 + i * 9.7)).join('L')}Z`, m) + vach([20, 72, 128, 180, 232].map((g) => `M${q(g, 0.14)}L${q(g, 0.72)}`).join(''), d, 4.500) }
  const hoaSen = [[-66, 0.86], [66, 0.86], [-36, 1], [36, 1], [0, 1.06]].map(([g, k], i) => `<g transform="rotate(${g}) scale(${k})">${mien('M0 6C-30-14-30-62 0-98C30-62 30-14 0 6Z', i < 2 ? M.hong : i < 4 ? '#e58a9f' : '#f3b9c4')}</g>`).join('')
  Object.assign(CANH, {
    池: {
      lon: LA, dat: 930, D: 9.6, vai: { ao: { ai: 'aonho', x: 512 }, ech: { ai: 'conech', x: 284, y: 640, lon: 0.5 } },
      NHAY: [[1.35, 0.62, 0, 1, 190], [3.0, 0.62, 1, 2, 200], [6.15, 0.66, 2, 1, 210]], CHIM: [3.62, 5.5],
      dien: ['0.8 ao nhin len', '4.35 ao mat tron 0.6', '5.5 ao mat vui 1', '7.9 ao nhin ta', '8 ao mat vui 1.1', '0.7 ech nhin phai', '2.1 ech nhin ta', '2.6 ech nhin phai', '3.75 ech nhin xuong', '4.1 ech mat tron 1.2', '5.45 ech nhin ta', '5.9 ech nhin trai', '7 ech nhin ta', '7.6 ech mat vui 1.3'],
      /** Lá thứ i lún xuống bao nhiêu. Lá bé nhất thì chìm hẳn, ếch ngồi ngập tới mắt. */
      lun(i, t) { let d = 2 * S(t * 1.6 + i * 2); for (const [t0, l, a, b] of this.NHAY) { if (b === i) d += 24 * rung(t, t0 + l, 11, 3.4); if (a === i) d += 14 * xung(t, t0 - 0.2, t0 + 0.05) - 12 * rung(t, t0, 12, 4) } if (i === 2) d += 84 * muot((t - 3.75) / 0.9) * (1 - nay((t - 5.1) / 0.45)); return d },
      sua(the, ta, vai) {
        const p = the.ao, e = the.ech, m = vai.ech.m; nin(vai.ao.m, p, ta, this.D); e.dat = 0; e.nhinRot = 0
        let i = 0, bay = null; for (const [t, l, a, b, h] of this.NHAY) { if (ta >= t + l) i = b; else if (ta > t) bay = [(ta - t) / l, a, b, h] }
        if (bay) { const [u, a, b, h] = bay; m.x = tron(LA_SEN[a][0], LA_SEN[b][0], u); m.y = tron(LA_SEN[a][1], LA_SEN[b][1], u) + 8 - 4 * h * u * (1 - u); e.q -= 0.16 * S(u * PI); e.rot += (b > a ? 1 : -1) * tron(-16, 16, u); e.bay = S(u * PI) } else { m.x = LA_SEN[i][0]; m.y = LA_SEN[i][1] + 8 + this.lun(i, ta); e.bay = 0 }
        for (const [t, l] of this.NHAY) e.q += 0.2 * xung(ta, t - 0.32, t + 0.02) + 0.17 * rung(ta, t + l, 14, 6)
        this.o = i; const k = giu(ta, 1, 7.6, 0.3), a = m.x - 495, b = m.y - 50 - 780, d = Math.hypot(a, b) || 1; if (!p.mat) { p.gx = tron(p.gx, a / d, k); p.gy = tron(p.gy, (b / d) * 0.9, k) }
      },
      dung(x) {
        const v = x.vai, s = x.el(x.sau, 'g'), l = duoiVai(v.ech.m); boVien(v.ao.m); s.innerHTML = mien(outline(VAO.map(([X, Y, k]) => [515 + (X - 515) * 1.12, 690 + (Y - 690) * 1.2, k])), CO) + mien(outline(VAO.map(([X, Y, k]) => [515 + (X - 515) * 1.045, 690 + (Y - 690) * 1.075, k])), CO_DAM)
        const [cat, clip] = catVai(x, v.ech.m, 'M-20-400H1044V1200H-20Z'), chan = x.el(v.ech.m.gSau, 'path', { fill: 'none', stroke: '#5f8d38', 'stroke-width': 13, 'stroke-linecap': 'round', 'stroke-linejoin': 'round' }), lat = LA_SEN.map(([, , r], i) => { const g = x.el(l, 'g'); g.innerHTML = laSen(r, i === 1 ? '#6b9a56' : M.luc, CO_DAM); return g }), hoa = x.el(l, 'g'), g = x.el(x.truoc, 'g'), song = x.el(l, 'g'); l.prepend(song); cat.id = ''
        hoa.innerHTML = vach('M0 0Q-10-50 4-104', CO_DAM, 9) + `<g transform="translate(4 -104)">${hoaSen}</g>`
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay(hien); s.style.opacity = f(h * 100) / 100
          lat.forEach((e, i) => { const d = this.lun(i, ta), c = kep(d / 84), k = nay((ta - 0.3 - i * 0.1) / 0.4) * kep(z); e.setAttribute('transform', `translate(${LA_SEN[i][0]} ${f(LA_SEN[i][1] + Math.min(d, 26))}) scale(${f(k * (1 - 0.1 * c) * 100) / 100})`); e.style.opacity = i === 2 ? f(1 - 0.72 * c) : 1 })
          hoa.setAttribute('transform', `translate(712 590) rotate(${f(3 * S(ta * 1.3) + 5 * rung(ta, 2, 7, 1.6) + 6 * rung(ta, 3.6, 7, 1.6))}) scale(${f(nay((ta - 0.55) / 0.45) * kep(z) * 100) / 100})`)
          const e = the.ech.bay; chan.setAttribute('d', e > 0.05 ? `M-26-8L${f(-40 - 8 * e)} ${f(-8 + 22 * e)}L${f(-26 - 6 * e)} ${f(-8 + 40 * e)}M26-8L${f(40 + 8 * e)} ${f(-8 + 22 * e)}L${f(26 + 6 * e)} ${f(-8 + 40 * e)}` : '')
          const chim = this.o === 2 && ta < 6.1 && ta > 3.6; clip.setAttribute('d', `M-20-400H1044V${chim ? 732 : 1200}H-20Z`)
          let d = ''; for (const [t, q, , b] of this.NHAY) d += vongSong(ta, t + q, LA_SEN[b][0], LA_SEN[b][1] + 8, LA_SEN[b][2], LA_SEN[b][2] * 1.45, 0.42, 1.2, LOANG, 7); d += vongSong(ta, 5.2, 768, 718, 60, 122, 0.4, 1.1, LOANG, 7); song.innerHTML = d
          g.innerHTML = banNuoc(ta, 3.62, 768, 700, { n: 6, cao: 90, rong: 110, r: 11, lau: 0.6, m: DOM }) + banNuoc(ta, 5.15, 768, 700, { n: 7, cao: 130, rong: 130, r: 12, lau: 0.7, m: DOM }) + (chim && the.ech.dy !== 9 && this.lun(2, ta) > 24 ? vach(`M${f(768 - 62)} 733Q768 748 ${f(768 + 62)} 733`, LOANG, 7) : '')
        }
      },
    },
  })

  /* ================= 泉: nước phun lên từ khe đá ================= */
  const LQ = 4.4, QX = 372, QY = 900
  /** Cột nước: thân thon, chỏm xoè như cây nấm. k: phun cao tới đâu, r: chỏm rung. */
  const cotNuoc = (k, t) => { const H = 156 * k, w = 1 + 0.05 * S(t * 5), g = (i) => 1.8 * S(t * 6.5 + i * 1.9), n = [[8, -34], [9, -H * 0.42], [11 + g(1) * 0.5, -H * 0.62], [20, -H * 0.71, 0.7], [27 + g(2), -H * 0.64, 0.8], [35 + g(3), -H * 0.68, 0.8], [41 * w, -H * 0.82], [36 * w, -H * 0.93], [20, -H * 0.985]]; return outline([[0, -H - g(4) * 0.8], ...n.slice().reverse().map(([x, y, m]) => [x, y, m]), ...n.map(([x, y, m], i) => [-x + g(i + 6) * (i > 2 ? 0.5 : 0), y, m])]) }
  Object.assign(NHAN_VAT, { cotnuoc: vat('Mạch nước phun', 84, 158, cotNuoc(1, 0), { x: 14.5, y: -128, to: 1.75 }, () => [{ lop: 'than', thu: 0, goc: [0, -100], ve: vach('M-31-125C-30-136-24-144-16-148', DOM, 5) }], { mau: { mau: GIOT } }) })
  Object.assign(CANH, {
    泉: {
      lon: LQ, dat: QY, D: 9.6, vai: { nuoc: { ai: 'cotnuoc', x: QX }, muc: { x: 828, y: 904, lon: 0.66 } },
      dien: ['0.8 nuoc nhin ta', '1.2 nuoc mat vui 0.9', '2.6 nuoc nhin phai', '5.8 nuoc mat tron 0.5', '6.3 nuoc mat vui 1.3', '8 nuoc nhin ta', '8.1 nuoc mat vui 0.9', '0.9 muc nhin nuoc', '3 muc nhin xuongtrai', '4.45 muc mat ngu 1', '5.5 muc mat tron 1', '5.5 muc nhin ta', '6.5 muc mat vui 1.5', '6.6 muc nhay 2 13', '8.1 muc nhin nuoc'],
      cao: (t) => 1 + 0.035 * S(t * 2.3) * giu(t, 0.2, 9.2, 0.4) + 0.09 * giu(t, 6, 7.6, 0.25) - 0.1 * xung(t, 5.75, 6.1),
      sua(the, ta, vai) {
        const p = the.nuoc, m = the.muc, N = vai.nuoc.m, k = ta === 0 || ta >= this.D - 0.01 ? 1 : this.cao(ta); nin(N, p, ta, this.D); doiThan(N, cotNuoc(k, ta === 0 || ta >= this.D - 0.01 ? 0 : ta)); N.gMat.setAttribute('transform', `translate(0 ${f(128 - 128 * k)})`); N.mon[0].g.style.transform = `translateY(${f(128 - 128 * k)}px)`
        // Chụm hai tay hứng, đưa lên miệng, rồi buông ra mà nhảy cẫng.
        const hung = giu(ta, 1.35, 5.45, 0.4), uong = giu(ta, 4.25, 5.35, 0.3), S0 = [698, 806 + 4 * S(ta * 9) * giu(ta, 2, 4, 0.2)], M0 = vai.muc.m.raSan(m, [-3, -37]), P = [tron(S0[0], M0[0], uong), tron(S0[1], M0[1], uong)]; this.P = P; this.hung = hung; this.uong = uong
        tayToi(vai, the, 'muc', 'T', [P[0] - 22, P[1] + 4], hung, { k: 0.9, tr: 1 }); tayToi(vai, the, 'muc', 'P', [P[0] + 26, P[1] + 6], hung, { k: 0.5, tr: 1, dai: 62 }); m.rot += -4 * hung * (1 - uong) + 6 * uong; m.nhinRot *= 0.5
      },
      dung(x) {
        boVien(x.vai.nuoc.m); const s = x.el(x.sau, 'g'), da = x.el(x.truoc, 'g'), sau = duoiVai(x.vai.nuoc.m), t = x.el(x.truoc, 'g')
        s.innerHTML = E(QX + 22, 896, 346, 46, DAM) + E(QX + 22, 890, 328, 38, NUOC)
        da.innerHTML = mien(goc([[196, 904, 10], [214, 812, 36], [276, 744, 26], [334, 738, 12], [352, 770, 8], [392, 768, 8], [408, 726, 14], [470, 734, 28], [532, 806, 40], [552, 904, 10]]), DA) + mien(goc([[408, 726, 8], [470, 734, 28], [532, 806, 40], [552, 904, 10], [430, 904, 10], [396, 830, 20]]), DA_DAM) + mien(goc([[334, 738, 8], [352, 770, 6], [392, 768, 6], [408, 726, 8], [398, 808, 12], [372, 838, 6], [350, 806, 12]]), '#4c5356') + vach('M242 836L282 814M256 872L286 866', DA_DAM, 8)
        /** Dòng nước đổ cong từ chỏm xuống (x1, y1). */
        const vom = (x0, y0, x1, y1, w, pha, ta, a = 1) => { const d = `M${f(x0)} ${f(y0)}C${f(tron(x0, x1, 0.55))} ${f(y0 - 34)} ${f(x1)} ${f(tron(y0, y1, 0.35))} ${f(x1)} ${f(y1)}`; return vach(d, GIOT, f(w * a)) + vach(d, DOM, f(w * 0.24 * a), `stroke-dasharray="46 60" stroke-dashoffset="${f(-ta * 520 - pha)}"`) }
        return (ta, the, { hien }) => {
          const h = nay(hien), k = this.cao(ta), Y = QY - 116 * LQ * k, P = this.P, on = kep((ta - 0.7) / 0.35) * kep((9.2 - ta) / 0.3); s.style.opacity = f(kep(h) * 100) / 100; da.style.display = h > 0.02 ? '' : 'none'; da.setAttribute('transform', `translate(0 ${f(906 * (1 - h))}) scale(1 ${f(Math.max(0.001, h) * 1000) / 1000})`)
          const roi = giu(ta, 0.75, 9.3, 0.25), hv = this.hung > 0.9 && this.uong < 0.15, xP = QX + 150, y1 = hv ? P[1] - 4 : 880, xR = 694; let d = ''
          if (on > 0.02) d = vom(QX - 150, Y + 26, 150, 884, 24, 0, ta, on) + vom(QX - 96, Y + 58, 262, 884, 17, 40, ta, on) + vom(xP, Y + 26, xR, y1, 26, 20, ta, on)
          sau.innerHTML = `<g opacity="${f(on * 100) / 100}">${[0, 0.5, 1].map((q) => vongSong(vong(ta + q * 1.5, 1.5), 0, 150, 888, 14, 74, 0.26, 1.3, DOM, 6)).join('')}</g>` + d
          // Vũng nước trong tay, đầy dần rồi cạn khi uống.
          const day = kep((ta - 2) / 1.6) * (1 - kep((ta - 4.65) / 0.6)); let q = day > 0.02 ? `<path d="M${f(P[0] - 40)} ${f(P[1] - 8)}Q${f(P[0] + 2)} ${f(P[1] - 8 - 26 * day)} ${f(P[0] + 44)} ${f(P[1] - 8)}Q${f(P[0] + 2)} ${f(P[1] + 16)} ${f(P[0] - 40)} ${f(P[1] - 8)}Z" fill="${GIOT}"/>` + vach(`M${f(P[0] - 20)} ${f(P[1] - 9)}Q${f(P[0])} ${f(P[1] - 9 - 12 * day)} ${f(P[0] + 18)} ${f(P[1] - 11)}`, DOM, 5) : ''
          if (hv && ta > 1.8) for (let i = 0; i < 5; i++) { const u = vong(ta * 1.9 + i / 5, 1), z = i % 2 ? 1 : -1; q += giotNho(P[0] + z * (34 + 44 * u + i * 5), P[1] - 6 - 70 * u + 170 * u * u, 8 * kep((1 - u) / 0.3) * kep(u / 0.1)) }
          if (!hv) q += banNuoc(vong(ta, 0.7), 0, xR, 872, { n: 4, cao: 60, rong: 60, r: 9, lau: 0.6 }).repeat(on > 0.9 ? 1 : 0)
          const c = giu(ta, 5.6, 6.5, 0.18), m = x.vai.muc.m.raSan(the.muc, [0, -52]); if (c > 0) for (const [a, b, r, i] of [[-112, -84, 26, 0], [106, -96, 32, 1], [124, 8, 18, 2]]) q += sao(m[0] + a, m[1] + b, r * c * (0.75 + 0.25 * S(ta * 9 + i * 2)), M.nghe)
          t.innerHTML = q
        }
      },
    },
  })

  /* ================= 源: đi ngược dòng lên tới khe đá ================= */
  const LU = 4, UR = doiR(LU, 512, 1000), CAO_N = 3000
  const TU = tuyen([[500, 1120], [500, 960], [760, 880], [760, 700], [760, 500], [270, 470], [270, 210], [270, -40], [720, -80], [720, -330], [720, -560], [340, -620], [340, -860], [340, -1080], [640, -1130], [640, -1350], [640, -1540], [420, -1600], [420, -1790], [420, -1960], [512, -2000], [512, -2180]]), RU = (s) => tron(176, 13, kep(s) ** 0.72)
  const DU = (() => { let b = 0; while (TU(b).y > -90) b += 0.004; return dai(TU, 0, b, RU, (q) => UR.q(q).slice(0, 2), 60) })()
  const oU = (() => { let s = 0; while (TU(s).y > 690) s += 0.002; return TU(s) })()
  const KHE = [[430, 392, 6], [470, 330, 14], [524, 296, 12], [580, 326, 14], [616, 396, 10], [590, 470, 16], [540, 520, 12], [512, 560, 6], [486, 518, 12], [446, 470, 16]]
  Object.assign(NHAN_VAT, {
    dongnguon: vat('Dòng nước', 200, 280, DU, { giua: (oU.x - 512) / LU, x: 15, y: (oU.y - 1000) / LU, to: 2.2 }, () => [], { mau: { mau: NUOC } }),
    khenuoc: vat('Khe đá', 200, 200, goc([[96, 760, 60], [128, 520, 80], [226, 300, 90], [360, 170, 80], [520, 118, 90], [690, 176, 80], [812, 312, 90], [904, 540, 80], [930, 760, 60], [700, 790, 60], [512, 730, 60], [320, 790, 60]].map(UR.q)), { giua: 2.5, x: 11.5, y: -146, to: 1.9 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -100], san: 1, ve: UR.v(mien(goc([[690, 150, 30], [840, 312, 60], [960, 800, 10], [650, 820, 40], [700, 560, 60], [640, 300, 60]]), DA_DAM) + vach('M236 470L290 440M212 560L262 548M330 252L372 226M390 650L436 636', DA_DAM, 11)) },
      { lop: 'than', thu: 0, goc: [0, -144], san: 1, ve: UR.v(mien(goc(KHE), '#3b4245')) },
      { lop: 'than', thu: 0, goc: [0, -144], san: 1, ve: UR.v(mien(goc(KHE), M.son, `stroke="${M.son}" stroke-width="26" stroke-linejoin="round"`)), sang: nhapDo(4.75, 7.45) },
    ], { mau: { mau: DA } }),
  })
  Object.assign(CANH, {
    源: {
      lon: LU, dat: 1000, D: 10.4, vai: { nuoc: { ai: 'dongnguon', x: 512, hoa: [{ ai: 'khenuoc', t: 2.5, giay: 0.02 }] } },
      dien: ['0.55 nuoc nhin len', '7.75 nuoc mat tron 0.5', '8.3 nuoc nhin xuong', '9 nuoc nhin ta', '9.05 nuoc mat vui 0.95'],
      may: (t) => CAO_N * (0.55 * muot((t - 0.75) / 3.7) + 0.45 * muot((t - 0.75) / 3.7) ** 1.0), ROI: [4.35, 5.25, 6.15, 7.05, 8.15, 9.1],
      sua(the, ta, vai) { const p = the.nuoc, v = vai.nuoc, V = v.chuoi[0].m, y = this.may(ta); this.y = y; nin(v.m, p, ta, this.D); v.m.y = 1000 + y; V.y = 1000 + y - CAO_N; if (ta < 7.7 && ta > 2.4) p.nham = 1; V.matG.style.opacity = ta > 7.55 ? 1 : 0; if (ta > 7.55 && ta < 7.9) p.nham = 1 - muot((ta - 7.55) / 0.3) },
      dung(x) {
        const v = x.vai.nuoc, V = v.chuoi[0].m, s = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g'); boVien(v.m); boVien(V)
        const doi1 = (y, a, b, m) => mien(`M-20 ${y}C140 ${y - a} 300 ${y - a} 460 ${y}S820 ${y + b} 1044 ${y - b}V1200H-20Z`, m)
        // Dải cảnh dài: đồng cỏ, đồi, rồi núi đá. Sông là một dải thu hẹp đều.
        s.innerHTML = `<g><path d="M-20-3100H1044V1200H-20Z" fill="#b9bdb6"/>${doi1(-1560, 90, 60, '#a3aa9c')}${doi1(-900, 120, 90, '#86a077')}${doi1(-120, 110, 80, '#97b283')}${doi1(560, 90, 70, CO)}${mien(dai(TU, 0, 1, (q) => RU(q) + tron(16, 6, q), (q) => q, 260), NHAT)}${mien(dai(TU, 0, 1, RU, (q) => q, 260), NUOC)}<path class="s1" fill="none" stroke="${LOANG}" stroke-width="8" stroke-linecap="round" stroke-dasharray="70 190"/><path class="s2" fill="none" stroke="${LOANG}" stroke-width="8" stroke-linecap="round" stroke-dasharray="60 230"/>${[[160, 640, 46], [930, 420, 38], [60, 60, 34], [500, -60, 40], [930, -520, 50], [130, -640, 44], [840, -1010, 56], [120, -1240, 62], [880, -1560, 70], [180, -1700, 66], [700, -1960, 58]].map(([X, Y, r], i) => mien(goc([[X - r, Y, 8], [X - r * 0.7, Y - r * 0.7, r * 0.4], [X + r * 0.2, Y - r * 0.9, r * 0.4], [X + r, Y - r * 0.2, r * 0.3], [X + r, Y, 8]]), Y > -900 ? (Y > -120 ? '#8aa673' : '#769067') : DA_DAM)).join('')}${E(512, -2196, 116, 34, NHAT) + E(512, -2198, 100, 26, NUOC)}</g>`
        const g = s.firstChild, lan = (k, a, b) => { let d = ''; for (let i = 0; i <= 160; i++) { const u = tron(b, a, i / 160), q = TU(u), w = RU(u) * k; d += `${i ? 'L' : 'M'}${f(q.x - q.ty * w)} ${f(q.y + q.tx * w)}` } return d }, [s1, s2] = [g.querySelector('.s1'), g.querySelector('.s2')]; s1.setAttribute('d', lan(0.42, 0, 0.8)); s2.setAttribute('d', lan(-0.45, 0, 0.62))
        const lop = x.el(v.m.gThan, 'g', { transform: `scale(${1 / LU}) translate(-512 -1000)` }), a1 = s1.cloneNode(), a2 = s2.cloneNode(); lop.append(a1, a2)
        return (ta, the, { hien }) => {
          const h = kep(hien), y = this.y; s.style.opacity = f(h * 100) / 100; g.setAttribute('transform', `translate(0 ${f(y)})`); for (const [e, w] of [[s1, 1], [s2, 1.2], [a1, 1], [a2, 1.2]]) e.setAttribute('stroke-dashoffset', f(-ta * 190 * w)); lop.style.opacity = f(h * 100) / 100
          // Từng giọt tụ ở mép khe, nặng dần rồi rơi xuống vũng nhỏ, chỗ con sông bắt đầu.
          let d = ''; for (const r of this.ROI) { const u = ta - r; if (u > -0.7 && u < 0) d += giotNho(512, 566 + 10 * kep((u + 0.7) / 0.7), 20 * muot((u + 0.7) / 0.6)); else if (u >= 0) { const Y = 576 + 0.5 * 1500 * u * u, T0 = Math.sqrt((790 - 576) / 750); if (u < T0) d += giotNho(512, Y, 20); d += vongSong(ta, r + T0, 512, 804, 16, 98, 0.26, 1.1, DOM, 7) + banNuoc(ta, r + T0, 512, 796, { n: 4, cao: 40, rong: 50, r: 8, lau: 0.4 }) } } t.innerHTML = d
          t.style.opacity = f(h * 100) / 100
        }
      },
    },
  })

  /* ================= 岸: bờ sông ================= */
  const LK = 4, KR = doiR(LK, 512, 1000), MN = 560, BO = [[1090, 1096, 0.2], [566, 1096, 0.2], [590, 960], [574, 820], [604, 690], [590, 560, 0.8], [604, 478, 0.5], [660, 452, 0.6], [820, 446], [1090, 452, 0.3]]
  const DAI_CO = 'M1090 440C960 430 840 432 720 434C650 434 596 446 580 478C572 506 584 536 600 540C616 544 622 520 636 518C652 516 654 556 674 556C694 556 694 516 714 516C734 516 736 546 756 546C776 546 778 514 800 514C822 514 822 552 844 552C866 552 868 516 890 516C912 516 912 544 934 544C956 544 958 514 980 514C1002 514 1006 548 1030 548C1050 548 1060 520 1090 520Z'
  Object.assign(NHAN_VAT, { boco: vat('Bờ sông', 130, 160, outline(BO.map(KR.q)), { giua: 78, x: 18, y: -72, to: 2.2 }, () => [
    { lop: 'ao', thu: 0, goc: KR.q([830, 1000]).slice(0, 2), ve: KR.v(vach('M660 900H700M900 930H944M960 640H1000M650 640H676', DAT_DAM, 11) + cham(720, 820, 13, DAT_DAM) + cham(968, 800, 16, DAT_DAM)) },
    { lop: 'than', thu: 0, goc: KR.q([830, 450]).slice(0, 2), ve: KR.v(mien(DAI_CO, '#7fa35a')) },
    { lop: 'than', thu: 0, goc: KR.q([830, 450]).slice(0, 2), ve: KR.v(mien(DAI_CO, M.son)), sang: nhapDo(0.95, 3.8) },
  ], { mau: { mau: DAT } }) })
  Object.assign(CANH, {
    岸: {
      lon: LK, dat: 1000, D: 9.4, vai: { muc: { x: 160, y: 760, lon: 0.56 }, bo: { ai: 'boco', x: 512 } },
      dien: ['0.8 bo nhin muc', '3.3 bo nhin trenphai', '4.6 bo nhin len', '5.35 bo mat ngu 1.15', '6.6 bo mat tron 0.5', '7.3 bo mat vui 1.2', '8.3 bo nhin ta', '0.6 muc nhin ta', '1 muc nhin phai', '4.7 muc nhin ta', '5.15 muc mat ngu 1.25', '6.7 muc nhin xuong', '7.2 muc mat vui 1.4', '7.3 muc nhun', '8.6 muc nhin ta'],
      R: 5.2,
      sua(the, ta, vai) {
        const m = the.muc, b = the.bo, M1 = vai.muc.m, T = this; nin(vai.bo.m, b, ta, T.D); m.dat = ta > 4.6 ? 0.7 : 0; m.nhinRot *= 0.3
        // Bơi kiểu mực: đầu đi trước, tay chân co lại rồi xoè ra đẩy nước.
        const u = kep((ta - 0.55) / 2.75), boi = giu(ta, 0.35, 3.3, 0.3), dap = S(ta * 6.4), sp = u + 0.028 * S(ta * 6.4 - 0.6) * boi, leo = muot((ta - 3.3) / 0.55), len2 = (ta - 3.95) / 0.62
        let X = tron(170, 520, sp), Y = tron(850, 700, muot(u)) + 8 * S(ta * 3.2) * boi, g = 76 * giu(ta, 0.1, 3.75, 0.55)
        if (ta > 3.3) { X = tron(X, 548, leo); Y = tron(Y, 690, leo) }
        if (len2 > 0) { const w = kep(len2), z = muot(w); X = tron(548, 800, z); Y = tron(690, 452, nay(w)) - 46 * S(w * PI) }
        if (ta >= T.D) { X = 800; Y = 452 }
        M1.x = X; M1.y = Y; m.xoay = g; m.bong = kep(boi * 0.3); m.q += -0.07 * dap * boi - 0.05 * xung(ta, 3.9, 4.5) + 0.12 * rung(ta, 4.55, 14, 6)
        if (boi > 0.02) { const xoe = 0.5 + 0.5 * dap; for (const [t, z] of [['T', -1], ['P', 1]]) m.tay[t] = phaTay(m.tay[t], { c: [z * (14 + 30 * xoe), 6 - 22 * xoe], k: 0.5 }, boi); m.chan = (i, c) => [c[0] * (0.7 + 0.75 * xoe * boi + 0.3 * (1 - boi)), c[1] + (12 - 12 * xoe) * boi] }
        const bam = giu(ta, 3.3, 4.12, 0.2); for (const [t, a, c] of [['P', 676, 446], ['T', 616, 462]]) tayToi(vai, the, 'muc', t, [a, c], bam, { k: 0.4, dai: 60 })
        // Rũ nước như chó con.
        const ru = giu(ta, T.R, 6.35, 0.18); this.ru = ru; m.rot += 11 * S(ta * 34) * ru; m.dx += 1.8 * S(ta * 34 + 1) * ru; m.q += 0.03 * ru; if (ru > 0.02) for (const [t, z] of [['T', -1], ['P', 1]]) m.tay[t] = phaTay(m.tay[t], { c: [z * (47 + 7 * S(ta * 34 + z)), -34], k: 0.8 }, ru); b.dy += 1.1 * S(ta * 40) * giu(ta, 5.45, 6.3, 0.2)
      },
      dung(x) {
        const v = x.vai; boVien(v.bo.m); const sau = matNuoc(x.sau, { y: MN, a: 8, buoc: 260, mau: NHAT, toc: 34 }), truoc = duoiVai(v.bo.m), tr = matNuoc(truoc, { y: MN + 16, a: 9, buoc: 300, mau: NUOC, toc: 52, pha: 1.4 }), t = x.el(x.truoc, 'g'), g = duoiVai(v.bo.m); truoc.style.opacity = 0.24
        const G = Array.from({ length: 30 }, (_, i) => ({ t: this.R + 0.1 + (i / 30) * 1.0, a: (i % 2 ? 1 : -1) * (0.35 + 0.75 * Math.abs(S(i * 3.7))), v: 420 + 240 * Math.abs(S(i * 1.9)), h: 40 + 130 * Math.abs(S(i * 2.3)), r: 9 + 7 * Math.abs(S(i * 4.1)) }))
        return (ta, the, { hien }) => {
          const h = kep(hien), dy = 520 * (1 - h); sau(ta, dy); tr(ta, dy); let d = ''
          const m = v.muc.m; if (ta > 0.5 && ta < 3.4) for (let i = 0; i < 7; i++) { const t0 = 0.6 + i * 0.4, u = (ta - t0) / 1.1; if (u > 0 && u < 1) { const X0 = tron(170, 520, kep((t0 - 0.55) / 2.75)) - 40, Y0 = tron(850, 700, muot((t0 - 0.55) / 2.75)) - 60; d += `<circle cx="${f(X0 - 20 * u + 8 * S(u * 9))}" cy="${f(Y0 - 150 * u)}" r="${f((8 + (i % 3) * 3) * kep((1 - u) / 0.2))}" fill="none" stroke="${M.trang}" stroke-width="4.5"/>` } }
          d += vongSong(ta, 4.05, 540, MN + 14, 30, 170, 0.18, 1.3, M.trang, 8); g.innerHTML = d
          let q = banNuoc(ta, 4.02, 548, MN, { n: 7, cao: 120, rong: 110, r: 13, lau: 0.65, m: GIOT }); const [X, Y] = m.raSan(the.muc, [0, -60])
          for (const o of G) { const u = (ta - o.t) / 0.62; if (u <= 0 || u >= 1) continue; const A = X + C(-PI / 2 + o.a * 1.2) * 70 + S(o.a) * o.v * u * 0.62, B = Y - o.h * u * 1.6 + 420 * u * u; if (A < 1000) q += giotNho(A, B, o.r * kep((1 - u) / 0.25) * kep(u / 0.1), GIOT, o.a * 50) }
          // Nước còn nhỏ tong tong lúc mới leo lên, trước khi rũ.
          if (ta > 4.55 && ta < 5.25) for (const [i, a] of [[0, -26], [1, 30], [2, 4]]) { const u = vong((ta - 4.55) / 0.42 + i / 3, 1); q += giotNho(X + a * 2.2, Y + 30 + 90 * u * u, 10 * kep((1 - u) / 0.3)) }
          t.innerHTML = q
        }
      },
    },
  })

  /* ================= 沟: cuốc rãnh dẫn nước tới gốc cây ================= */
  const LM = 4, MR = doiR(LM, 512, 1000), TM = tuyen([[-70, 868], [120, 872], [300, 852], [470, 806], [580, 776], [650, 752], [760, 746]]), RM = (s) => tron(50, 34, s), DAT_NEN = '#b98a5e', ranh = (b) => dai(TM, 0, b, RM, (q) => MR.q(q).slice(0, 2), 46), R0 = 0.45, NHIP = [1.35, 2.0, 2.65, 3.3, 3.95, 4.6], daoToi = (t) => NHIP.reduce((s, a) => s + ((1 - R0) / 6) * nay((t - a) / 0.22), R0), nuocToi = (t) => Math.min(tron(0, 0.3, len(t, 0.4, 0.6)) + 0.7 * (0.4 * kep((t - 1.75) / 3.5) + 0.6 * NHIP.reduce((s, a) => s + muot((t - a - 0.32) / 0.5) / 6, 0)), 0.985), oM = TM(0.27)
  /** Cây con: k = 0 thì rũ xuống, k = 1 thì vươn thẳng. Tán là thân (có mắt), thân gỗ vẽ theo. */
  const TAN_HEO = [[-40, -84], [-22, -103], [4, -103], [24, -88], [30, -66], [34, -38], [22, -24, 0.7], [10, -40, 0.8], [-6, -42], [-20, -34, 0.8], [-40, -18, 0.7], [-54, -34], [-52, -62]], TAN_TUOI = [[-48, -112], [-30, -140], [2, -150], [32, -139], [50, -112], [50, -84], [34, -64], [14, -60, 0.8], [-4, -58], [-20, -60, 0.8], [-38, -66], [-52, -84], [-54, -98]]
  const tanCay = (k, t = 0) => outline(TAN_HEO.map(([x, y, m], i) => { const [X, Y, n] = TAN_TUOI[i]; return [tron(x, X, k), tron(y, Y, k), tron(m ?? 1, n ?? 1, kep(k))] })), VANG_UA = '#b7a457'
  Object.assign(NHAN_VAT, {
    conmuong: vat('Con mương', 200, 60, ranh(R0), { giua: (oM.x - 512) / LM, x: 15, y: (oM.y - 1000) / LM - 0.5, to: 1.75 }, () => [], { mau: { mau: '#5b3b24' } }),
    caykhat: vat('Cây khát nước', 108, 150, tanCay(0), { giua: -8, x: 13, y: -70, to: 1.6 }, () => [], { mau: { mau: M.luc } }),
  })
  /** Cái cuốc nằm trong tay. */
  DO_THEM.caicuoc = (k, tay = 'P') => [{ ten: 'cuoc', lop: 'cam', thu: 3, tay, vien: 1, ve: vach('M0 26V-50', GO, 5) + mien('M-5-57H7V-43H-5Z', '#7f8c90') + mien('M6-56L20-55C30-53 34-46 34-33L25-32C24-40 19-45 6-45Z', '#c3cfd2', 'stroke="#c3cfd2" stroke-width="2.5" stroke-linejoin="round"') }]
  Object.assign(CANH, {
    沟: {
      lon: LM, dat: 1000, D: 9.8, vai: { muong: { ai: 'conmuong', x: 512 }, cay: { ai: 'caykhat', x: 806, y: 730, lon: 0.86 }, muc: { x: 300, y: 790, lon: 0.62, the: { P: 'cam' }, them: ['caicuoc P'] } },
      dien: ['0.8 muong nhin phai', '2.6 muong mat vui 0.7', '5.6 muong nhin ta', '6.2 muong mat vui 1.3', '8.2 muong nhin ta', '0.7 cay mat ngu 4.75', '5.45 cay mat tron 0.8', '6.3 cay nhin muc', '6.4 cay mat vui 1.5', '8.2 cay nhin ta', '1 muc nhin xuongphai', '5.3 muc nhin cay', '6.2 muc mat tron 0.6', '6.8 muc mat vui 1.4', '6.85 muc nhay 2 14', '8.3 muc nhin ta'],
      tuoi: (t) => 0.9 * nay((t - 5.45) / 0.8) + 0.1 * len(t, 5.45, 1.2),
      sua(the, ta, vai) {
        const g = the.muong, c = the.cay, m = the.muc, G = vai.muong.m, K = vai.cay.m, M1 = vai.muc.m, a = ta === 0 ? R0 : Math.min(1, daoToi(ta)), k = this.tuoi(ta); this.a = a; this.k = k; nin(G, g, ta, this.D); doiThan(G, ranh(a)); g.gy *= 0.35; g.gx *= 0.8
        doiThan(K, tanCay(k)); const mau = `color-mix(in srgb, ${M.luc} ${Math.round(kep(Math.max(k, 1 - len(ta, 0.15, 0.8))) * 100)}%, ${VANG_UA})`; K.mau = mau; K.g.style.setProperty('--muc', mau); K.gMat.setAttribute('transform', `translate(${f(8 * k)} ${f(-34 * k)})`); c.nhinRot *= 0.4; c.dat = 0; c.rot += 3 * rung(ta, 5.9, 8, 1.6)
        // Mực đứng bên kia rãnh, đi theo mũi rãnh đang đào. Mỗi nhịp: vung lên, bổ xuống, đất bắn, rãnh dài thêm một đoạn.
        const q = TM(kep(NHIP.reduce((s, t) => s + ((1 - R0) / 6) * muot((ta - t - 0.24) / 0.3), R0) - 0.03, 0, 0.93)), X = Math.min(q.x - 165, 488), di = NHIP.reduce((s, t) => s + xung(ta, t + 0.24, t + 0.54), 0), q0 = TM(R0 - 0.03); M1.x = X; M1.y = q.y - 58; m.dat = 0; const bu = (X - (q0.x - 165)) / M1.s; diBo(m, bu, kep(di), 26); m.dx -= bu
        let v = 0, b = 0; for (const t of NHIP) { v += muot((ta - t + 0.36) / 0.26) * (1 - kep((ta - t + 0.08) / 0.08)); b += giu(ta, t - 0.02, t + 0.26, 0.09) } this.v = v; this.b = b; const nghi = muot((ta - 5.05) / 0.4)
        m.tay.P = phaTay(m.tay.P, { c: [tron(42, 30, v) - 8 * b, tron(-40, -84, v) + 12 * b], k: 0.8, dai: 56, tr: 1 }, 1 - nghi); m.rot += -7 * v + 11 * b; m.q += 0.05 * b - 0.03 * v; m.nhinRot *= 0.4
        vai.muc.m.mon.find((e) => e.ten === 'cuoc').dong = () => `rotate(${f(tron(tron(40, -14, v) + 58 * b, -6, nghi))})`
      },
      dung(x) {
        const v = x.vai, s = x.el(x.sau, 'g'), nuoc = x.el(v.muong.m.gAo, 'g'); boVien(v.muong.m); v.muong.m.gAo.removeAttribute('clip-path')
        s.innerHTML = mien('M-20 612C180 590 380 604 560 596S880 586 1044 604V1044H-20Z', DAT_NEN) + vach('M110 690h54M420 660h40M640 900h62M330 968h50M860 930h58M930 668h36M180 990h30', '#a5774c', 9)
        const than = x.el(v.cay.m.gSau, 'path', { fill: 'none', stroke: M.nau, 'stroke-width': 13, 'stroke-linecap': 'round' }), t = x.el(x.truoc, 'g'), dat = duoiVai(v.cay.m)
        return (ta, the, { hien }) => {
          const h = kep(hien), k = this.k, w = Math.min(nuocToi(ta), this.a - 0.012); s.style.opacity = f(h * 100) / 100
          nuoc.innerHTML = w > 0.01 && h > 0.01 ? `<g opacity="${h}">${mien(dai(TM, 0, w, (q) => RM(q) - 9, (q) => MR.q(q).slice(0, 2), 46), GIOT)}${vach([0.05, 0.36, 0.52, 0.68, 0.84].map((q, i) => { const o = q + 0.02 * S(ta * 1.8 + i * 2); if (o + 0.05 > w) return ''; const A = TM(o), B = TM(o + 0.045), l = (i % 2 ? 1 : -1) * 10; return `M${MR.q([A.x, A.y + l]).slice(0, 2).map(f).join(' ')}L${MR.q([B.x, B.y + l]).slice(0, 2).map(f).join(' ')}` }).join(''), DOM, 1.8)}</g>` : ''
          than.setAttribute('d', `M0 0C${f(tron(4, 1, k))} ${f(-24)} ${f(tron(14, 0, k))} ${f(tron(-48, -46, k))} ${f(tron(-4, -1, k))} ${f(tron(-72, -84, k))}`)
          const am = len(ta, 5.1, 0.8) * h; { const M2 = v.muc.m; dat.innerHTML = E(M2.x + the.muc.dx * M2.s, M2.y + 1, 96 * h, 13 * h, '#a5774c') + E(806, 744, 84 * h, 22 * h, '#8f643d') + (am > 0 ? E(798, 746, 74 * am, 17 * am, GIOT) : '') }
          let d = ''; for (const n of NHIP) { const u = (ta - n) / 0.55; if (u <= 0 || u >= 1) continue; const q = TM(Math.min(1, daoToi(n + 0.3))); for (let i = 0; i < 6; i++) { const z = (i / 5) * 2 - 1; d += cham(f(q.x + 6 + z * 90 * u), f(q.y - 8 - (150 - 50 * Math.abs(z)) * 4 * u * (1 - u) * 0.8), f((13 - (i % 3) * 3) * kep((1 - u) / 0.3)), i % 2 ? DAT_DAM : DAT) } }
          const c = giu(ta, 5.75, 7.1, 0.25); if (c > 0) for (const [X, Y, r, i] of [[640, 190, 26, 0], [956, 196, 20, 1], [984, 420, 22, 2]]) d += sao(X, Y, r * c * (0.75 + 0.25 * S(ta * 8 + i * 2)), M.nghe); t.innerHTML = d
        }
      },
    },
  })
}
