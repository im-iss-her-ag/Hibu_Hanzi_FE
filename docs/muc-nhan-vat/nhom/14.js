/* 14 (phần đầu). TIỀN, CỦA QUÝ, KIM LOẠI: 钱币元财宝金银玉珠铁钢煤矿.
   Cho nhóm khác:
     NHAN_VAT.xaptien, totien, thoivang, thoibac, hongngoc, ngocluc, ngoctrai, contrai, cucsat, kiemthep, dongthan, vienthan, quang, nuixu, thoren (Mực thợ rèn), thomo (Mực thợ mỏ)
     DO_THEM.buaren P                    búa thợ rèn trong tay
     DO_THEM.cuocchim P                  cuốc chim trong tay       DO_THEM.thegia 1    thẻ giá treo ở cuống quả
     DO_THEM.hatsang P 2f9a6b 1.6 7      ánh sáng màu hắt lên một bên thân mực, từ giây 1.6 tới giây 7 */
{
  const M = MAU_SAC, { goc, sao, tho } = DO_CANH, VANG = '#e6b23a', VANG_DAM = '#b57c1f', VANG_SANG = '#f7dc8c', GO = '#a8703c', GO_DAM = '#7d4f28', THEP = '#b4bfc1', THEP_DAM = '#8d999c', THEP_SANG = '#e3eaea', LUA = '#e8862e', LUA_SANG = '#f7c65a'
  const E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`
  const xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI)), len = (t, a, d) => muot((t - a) / d), khoang = (t, a, b, r = 0.3) => muot((t - a) / r) * muot((b - t) / r)
  /** Rung tắt dần từ giây a. */
  const rung = (t, a, w = 17, k = 6) => (t < a ? 0 : Math.exp(-(t - a) * k) * S((t - a) * w))
  /** Pha hai màu #rrggbb. */
  const pha = (a, b, u) => { u = kep(u); const n = (h, i) => parseInt(h.slice(1 + i * 2, 3 + i * 2), 16); return '#' + [0, 1, 2].map((i) => Math.round(tron(n(a, i), n(b, i), u)).toString(16).padStart(2, '0')).join('') }
  const sua1 = (e, d) => { if (e.cu !== d) e.innerHTML = e.cu = d }
  const doiThan = (m, d) => { if (m.dD !== d) m.than.setAttribute('d', (m.dD = d)) }
  const doiMat = (m, x, y, to) => m.mat.forEach((e, i) => e.parentNode.setAttribute('transform', `translate(${f((i ? 1 : -1) * x)} ${f(y)}) scale(${to.toFixed(3)})`))
  /** Đưa bàn tay của một vai tới điểm [X, Y] trên sân. u: mức theo từ 0 tới 1. */
  const tayToi = (vai, the, ten, tay, P, u = 1, o = {}) => { const p = the[ten]; p.tay[tay] = { ...phaTay(p.tay[tay], { c: vai[ten].m.vaoRieng(p, P), k: 0.7, ...o }, u), nghi: u < 0.5 ? undefined : false } }
  /** Đi qua các mốc [giây, …số]; mốc nào có chữ 'nhanh' ở cuối thì lao tới mốc ấy nhanh dần. */
  const theoMoc = (L, t) => { let i = 0; while (i < L.length - 1 && L[i + 1][0] < t) i++; const a = L[i], b = L[i + 1] ?? a, z = kep((t - a[0]) / (b[0] - a[0] || 1)), u = b.at(-1) === 'nhanh' ? z * z : muot(z); return a.slice(1).filter((v) => typeof v === 'number').map((v, j) => tron(v, b[j + 1], u)) }
  /** Cho vật dẹt lại quanh tâm (0, y0) theo p.lat = [ngang, dọc]: đồng xu xoay, lật. */
  const choLat = (m, y0) => { const cu = m.maTran.bind(m); m.maTran = (p) => { const a = cu(p); if (!p.lat) return a; const [x, y] = p.lat; return [a[0] * x, a[1] * x, a[2] * y, a[3] * y, a[4] + a[2] * y0 * (1 - y), a[5] + a[3] * y0 * (1 - y)] } }

  /* ================= ĐỒ DÙNG CHUNG ================= */
  const nguoi = (ten, seed, them) => ({ ten, cao: 0.9, than: { w: 1, h: 1, seed }, mat: { y: -61, x: 12 }, vai: [22, -42], ...them })
  Object.assign(DO_THEM, {
    /** Búa thợ rèn: đầu búa ở (0, -44), cán thẳng lên từ bàn tay. */
    buaren: (k, tay = 'P') => [{ ten: 'bua', lop: 'cam', thu: 3, tay, vien: 1, ve: vach('M0 11V-40', GO, 5.4) + mien(goc([[-16, -56, 3], [13, -56, 3], [18, -52, 2], [18, -37, 2], [13, -33, 3], [-16, -33, 3]]), '#6d777b') + mien(goc([[-16, -56, 3], [-9, -56, 0], [-9, -33, 0], [-16, -33, 3]]), '#97a2a5') }],
    /** Ánh sáng màu hắt lên một bên thân: hatsang P 2f9a6b 1.6 7 */
    hatsang: (k, tay = 'P', mau, a, b, dam = 0.6) => [{ ten: 'hatsang', lop: 'ao', thu: 0, goc: [0, -60], ve: `<g transform="scale(${tay === 'P' ? 1 : -1} 1)">${mien('M70-130V12H8C26-6 20-30 19-48C18-66 12-74 22-88C22-104 10-112 4-130Z', '#' + mau)}</g>`, sang: (t) => dam * khoang(t, +a, +b, 0.5) * (0.88 + 0.12 * S(t * 5)) }],
  })
  Object.assign(NHAN_VAT, {
    thoren: nguoi('Mực thợ rèn', 141, {
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -22], ve: mien('M-17-46Q0-41 17-46L22-31Q45-28 70-29V12H-70V-29Q-45-28-22-31Z', '#8a5a36') + vach('M-17-46L-32-56M17-46L32-56', '#8a5a36', 4.6) + vach('M-11-28H11V-18Q0-14-11-18Z', '#6a4128', 2.2) },
        { lop: 'truoc', thu: 1, goc: [30, -85], lac: 1.4, vien: 1, ve: mien('M27-87C36-94 46-93 51-86C45-85 40-84 30-81ZM27-85C35-83 43-77 43-68C38-71 33-74 26-80Z', '#7b231c') },
        { lop: 'truoc', thu: 1, goc: [0, -86], vien: 1, ve: mien('M-33-95Q0-83 33-95.500L31.500-82.500Q0-70.500-31-82Z', '#8c2a22') + cham(29, -86, 5, '#7b231c') },
      ],
    }),
  })

  /* ================= 钱: xấp tiền xoè như quạt ================= */
  const TIEN = '#5b8a4c', TIEN_DAM = '#477040', TIEN_NHAT = '#a9c48f', KEM = '#eef0d6'
  const to1 = (nen, chinh) => mien(goc([[-36, -122, 4], [36, -122, 4], [36, 0, 4], [-36, 0, 4]]), nen) + `<path d="${goc([[-29.500, -115, 3], [29.500, -115, 3], [29.500, -7, 3], [-29.500, -7, 3]])}" fill="none" stroke="${TIEN_NHAT}" stroke-width="2.400"/>` + E(0, -68, 24, 29, chinh ? KEM : TIEN_NHAT) + cham(-20, -105.5, 4, TIEN_NHAT) + cham(20, -105.5, 4, TIEN_NHAT)
  /** Độ xoè: 0 là chụm, 1 là xoè hết. */
  const xoeTien = (t, tre = 0) => nay((t - 1.75 - tre) / 0.55) * (1 - muot((t - 6.15 - tre) / 0.45))
  Object.assign(NHAN_VAT, {
    xaptien: vat('Xấp tiền', 72, 122, goc([[-36, -122, 4], [36, -122, 4], [36, 0, 4], [-36, 0, 4]]), { x: 11, y: -69, to: 1.55 }, () => [
      ...[[-2, 0.06], [2, 0.06], [-1, 0], [1, 0]].map(([i, tre]) => ({ lop: 'sau', thu: 1, goc: [0, 0], ve: to1(i % 2 ? '#6b9a5a' : TIEN_DAM), quat: [i, tre], dong: () => `rotate(${f(i * 4.5)} 0 -3)` })),
      { lop: 'than', thu: 0, goc: [0, -60], ve: to1(TIEN, 1) },
      { lop: 'than', thu: 2, goc: [0, -20], ve: mien(goc([[-38, -29, 2], [38, -30, 2], [38, -13, 2], [-38, -12, 2]]), M.trang) + vach('M-20-21H20', '#d9ccb0', 2.6) },
    ], { mau: { mau: TIEN }, mauMat: M.muc }),
  })
  /** Đồng xu nằm: tâm mặt trên ở (x, y), bề ngang 2r. */
  const xuNam = (x, y, r, g = 0) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)})">${mien(`M${-r} 0V${f(r * 0.4)}A${r} ${f(r * 0.3)} 0 0 0 ${r} ${f(r * 0.4)}V0Z`, '#c98a22')}${E(0, 0, r, r * 0.3, VANG)}${E(0, 0, r * 0.66, r * 0.17, VANG_SANG)}</g>`
  Object.assign(CANH, {
    钱: {
      lon: 4.1, dat: 868, vai: { tien: { ai: 'xaptien', x: 512 } }, D: 8,
      dien: ['1.1 tien nhin ta', '1.35 tien nhun 1', '2.6 tien mat vui 2.6', '5.5 tien nhin trai', '5.9 tien nhin ta', '6.75 tien mat vui 0.9', '6.65 tien nhun 1.2'],
      phay: (ta) => S((ta - 2.5) * 4.4) * khoang(ta, 2.5, 5.6, 0.35),
      sua(the, ta) { const p = the.tien, o = xoeTien(ta), w = this.phay(ta); p.dy -= 23 * o + 15 * xung(ta, 1.72, 2.2) + 10 * xung(ta, 6.12, 6.6); p.q += 0.09 * xung(ta, 1.5, 1.78) - 0.07 * xung(ta, 1.78, 2.05); p.rot += 7.5 * w; p.nhinRot = 0; p.dat = 1 },
      dung(x) {
        const g = x.el(x.truoc, 'g'), gio = x.el(x.sau, 'g'), quat = x.vai.tien.m.mon.filter((q) => q.quat).forEach((q) => { const [i, tre] = q.quat; q.dong = (t) => `rotate(${f(i * (4.5 + 18.5 * xoeTien(t, tre)))} 0 -3)` }), DONG = [[168, 3, 0], [860, 4, 0.12], [748, 2, 0.24]]
        return (ta, the, { hien }) => {
          let s = ''; const P = [2.86, 3.57, 4.28, 5]
          for (const [X, n, tre] of DONG) { s += `<ellipse class="dat" cx="${X}" cy="896" rx="${f(62 * kep(hien))}" ry="11"/>`; for (let i = 0; i < n; i++) { const nay1 = P.reduce((a, b, k) => a + xung(ta, b + tre - i * 0.03, b + tre + 0.42) * (10 + 17 * i * (k % 2 ? 0.75 : 1)), 0), roi = (1 - nay(kep((ta - 0.45 - tre - i * 0.1) / 0.3))) * -160, cat = kep((ta - 0.45 - tre - i * 0.1) / 0.1) * kep((7.85 - ta) / 0.2); s += `<g opacity="${f(cat * 10) / 10}">${xuNam(X + (i % 2 ? 4 : -3), 872 - i * 23 - nay1 + roi, 52, S(ta * 14 + i) * nay1 * 0.12)}</g>` } }
          sua1(g, s)
          const w = khoang(ta, 2.7, 5.6, 0.3), k = this.phay(ta); sua1(gio, w < 0.02 ? '' : `<g opacity="${f(w * Math.abs(k) * 10) / 10}">${vach([0, 1, 2].map((i) => { const h = k > 0 ? 1 : -1, X = 512 + h * (330 + i * 34), Y = 250 + i * 84; return `M${X} ${Y}q${h * 34} ${20 + i * 5} ${h * 44} ${62 - i * 4}` }).join(''), M.trang, 8)}</g>`)
        }
      },
    },
  })

  /* ================= 币: đồng xu búng lên, xoay tít trên mép ================= */
  Object.assign(CANH, {
    币: {
      lon: 5.3, dat: 868, D: 8.8, vai: { xu: { ai: 'dongxu', x: 512 } },
      dien: ['1 xu nhin ta', '1.25 xu nhin len', '2.95 xu mat tron 3.2', '6.25 xu mat ngu 0.45', '6.75 xu mat vui 1.3', '1.6 xu nhin ta'],
      /** Trả về { cao: độ cao, doc: góc lật (vòng trên không), ngang: góc xoay trên mép }, góc tính bằng radian. */
      quay(ta) { const b = kep((ta - 1.6) / 1.3), x = kep((ta - 2.95) / 3.1); return { cao: 310 * 4 * b * (1 - b) + 34 * xung(ta, 2.9, 3.18), doc: ta < 2.9 ? b * PI * 6 : 0, ngang: PI * 2 * 6 * (1 - (1 - x) ** 2.3) } },
      sua(the, ta) {
        const p = the.xu, { cao, doc, ngang } = this.quay(ta), a = doc || ngang, c = Math.max(0.03, Math.abs(C(a))); p.lat = doc ? [1, c] : [c, 1]; p.dy -= cao / 5.3; p.dat = 0; p.q += 0.13 * xung(ta, 1.35, 1.62) - 0.05 * xung(ta, 1.6, 1.8) + 0.07 * rung(ta, 2.92, 20, 7)
        const l = khoang(ta, 4, 6.5, 0.6); p.rot += 7 * S((ta - 4) * 6.2) * l * kep((6.5 - ta) / 1.1 + 0.25); if (ta > 1.6 && ta < 6.1) { p.gx = p.gy = p.nhinRot = 0 }
      },
      dung(x) {
        const m = x.vai.xu.m, bong = x.el(x.sau, 'ellipse', { class: 'dat', cy: 872 }), canh = x.el(x.sau, 'g'), lung = x.el(m.g, 'g'), chop = x.el(m.g, 'g'), tr = x.el(x.truoc, 'g'), id = maId('xu'), T = 10
        choLat(m, -50); lung.innerHTML = `<circle cx="0" cy="-50" r="41" fill="none" stroke="${VANG_DAM}" stroke-width="4.500"/>` + sao(0, -50, 27, VANG_DAM)
        chop.innerHTML = `<clipPath id="${id}"><circle cx="0" cy="-50" r="50"/></clipPath><g clip-path="url(#${id})"><path fill="#fff3cf"/></g>`; const vet = chop.querySelector('g path')
        return (ta, the, { hien }) => {
          const p = tho(m, the.xu, ta, 8.8), { cao, doc, ngang } = this.quay(ta), a = doc || ngang, [kx, ky] = p.lat, truoc = C(a) >= 0, s = Math.abs(S(a)) * T
          m.gThan.style.display = m.gMat.style.display = truoc ? '' : 'none'; lung.style.display = truoc ? 'none' : ''
          bong.setAttribute('cx', 512); bong.setAttribute('rx', f((36 + 175 * (doc ? 1 : kx)) * (1 - cao / 700))); bong.setAttribute('ry', f(24 - cao / 26)); bong.style.opacity = kep(hien) * (1 - cao / 480)
          // Bề dày của xu: một mặt nữa lệch ra sau, màu đậm.
          const q = m.maTran(p), h = (doc ? [0, 1] : [Math.sign(S(a) * C(a)) || 1, 0]); canh.innerHTML = s < 0.4 ? '' : `<g transform="matrix(${q.map((v) => v.toFixed(3)).join(' ')})">` + (doc ? mien(`M-50-50V${f(-50 + s / ky)}A50 50 0 0 0 50 ${f(-50 + s / ky)}V-50Z`, VANG_DAM) : mien(`M0-100H${f((-h[0] * s) / kx)}A50 50 0 0 ${h[0] > 0 ? 0 : 1} ${f((-h[0] * s) / kx)} 0H0Z`, VANG_DAM)) + '</g>'
          const v = kep((ta - 6.55) / 0.6), X = tron(-95, 95, v); vet.setAttribute('d', v > 0 && v < 1 ? `M${f(X - 15)} 6L${f(X + 15)}-106H${f(X + 33)}L${f(X + 3)} 6Z` : 'M0 0')
          sua1(tr, sao(716, 430, 62 * xung(ta, 6.8, 7.5), M.trang) + sao(330, 700, 36 * xung(ta, 7.1, 7.7), M.trang) + (ta > 2.9 && ta < 3.35 ? vach(`M400 884h${f(-70 * kep((ta - 2.9) / 0.3))}M624 884h${f(70 * kep((ta - 2.9) / 0.3))}`, '#c9b893', 9 * kep((3.35 - ta) / 0.2)) : ''))
        }
      },
    },
  })

  /* ================= 元: tờ một tệ ================= */
  const NO = '#2f5784', TE = 'M-16-23L0-1L16-23M0-1V23M-13 3H13M-13 13H13'
  /** Ký hiệu tệ, tâm ở (x, y), cao 46 * k. */
  const kyTe = (x, y, k, m, w = 7) => `<g transform="translate(${x} ${y}) scale(${k})">${vach(TE, m, w)}</g>`
  Object.assign(DO_THEM, {
    /** Thẻ giá treo ở cuống: thegia 1 */
    thegia: (k, so = 1) => [{ lop: 'truoc', thu: 3, goc: [2, -92], lac: 1.6, vien: 1, ve: vach('M2-93Q22-92 31-74', GO_DAM, 2.4) + `<g transform="translate(33 -76) rotate(-10)">${mien(goc([[-4, 0, 3], [6, -4, 3], [17, 7, 3], [19, 42, 4], [-13, 44, 4], [-14, 9, 3]]), M.trang)}${cham(2, 5, 2.6, GO_DAM)}${kyTe(-5, 27, 0.36, NO, 8)}<text x="8" y="34.500" text-anchor="middle" font-size="20" fill="${NO}">${so}</text></g>` }],
  })
  Object.assign(NHAN_VAT, {
    totien: vat('Tờ một tệ', 176, 100, goc([[-88, -99, 5], [88, -100, 5], [88, 0, 5], [-87, 0, 5]]), { x: 9.4, y: -48, to: 1.5 }, () => {
      const id = maId('td')
      return [
        { lop: 'than', thu: 0, goc: [0, -50], ve: mien(goc([[-80, -91, 3], [80, -92, 3], [80, -8, 3], [-79, -8, 3]]), '#dbe8ee') + vach('M-74-18Q-64-26-54-18T-34-18M34-18Q44-26 54-18T74-18', '#a9cfe0', 3) },
        { lop: 'than', thu: 1, goc: [0, -50], ve: `<clipPath id="${id}"><ellipse cx="0" cy="-50" rx="31" ry="38"/></clipPath>` + E(0, -50, 34.5, 41.5, M.lam) + E(0, -50, 31, 38, M.trang) + `<g clip-path="url(#${id})"><g transform="translate(0 1) scale(.76 .74)">${mien(mantle({ seed: 7, w: 1.02, h: 0.92 }) + 'M-19-24L19-24L40 40H-40Z', M.muc)}</g></g>` },
        { lop: 'than', thu: 2, goc: [-57, -56], ve: `<text x="-57" y="-37" text-anchor="middle" font-size="58" fill="${NO}">1</text>` },
        { lop: 'than', thu: 3, goc: [57, -57], ve: kyTe(57, -57, 0.92, NO) },
        { lop: 'than', thu: 3, goc: [57, -57], ve: kyTe(57, -57, 0.92, M.son, 7.6), sang: nhapDo(1.9, 4.6), ve2: () => 0 },
      ]
    }, { mau: { mau: M.lam } }),
  })
  Object.assign(CANH, {
    元: {
      lon: 4.95, dat: 772, D: 9, vai: { te: { ai: 'totien', x: 512 }, tao: { ai: 'tao', x: 818, y: 778, lon: 0.46, rieng: 1, them: ['thegia 1'] } },
      dien: ['1 te nhin ta', '1.5 te nhun 0.8', '1.9 te nhin phai', '3.4 te nhin ta', '4.15 te nhin phai', '4.85 te mat tron 0.6', '5.6 tao nhin te', '6 te gat', '6.05 tao gat', '6.75 te mat vui 1.4', '6.75 tao mat vui 1.4', '6.8 tao nhun 1.2', '7 tao nhin ta', '7 te nhin ta'],
      sua(the, ta) {
        const p = the.te, a = the.tao, u = muot((ta - 4.1) / 0.95), v = kep((ta - 4.85) / 0.75), b = v * 2 - Math.floor(v * 1.999); p.nhinRot *= 0.3; p.gx *= 0.6; p.hien = 1 - 0.25 * u; p.dx -= (142 * u) / 4.95; p.q += 0.04 * rung(ta, 5.6)
        a.hien = ta < 4.85 ? 0 : 1 - muot((ta - 8.5) / 0.3); a.dx += (250 * (1 - v)) / 2.277; if (v < 1) { a.dy -= 46 * 4 * b * (1 - b) * (v < 0.5 ? 1 : 0.55); a.rot += 8 * S(v * PI * 2) } a.q += 0.12 * rung(ta, 5.58, 18, 6)
      },
      dung: ({ truoc }) => { const g = el(truoc, 'g'); return (ta) => sua1(g, sao(150, 430, 44 * xung(ta, 6.8, 7.5), M.trang) + sao(640, 470, 32 * xung(ta, 7, 7.6), M.trang)) },
    },
  })

  /* ================= 铁: rèn cục sắt thành móng ngựa ================= */
  const SAT = '#4a4744', SAT_SANG = '#6d6862', NONG = '#d8472a', NONG_SANG = '#f0923c'
  /** Các dáng của cục sắt: [dài, dày, độ cong (radian), phần uốn, độ xù xì]. Đập một nhát là sang dáng kế. */
  const DANG = [[104, 82, 0, 0.6, 7], [134, 58, 0.3, 0.6, 5], [168, 43, 1.7, 0.6, 2.5], [224, 32, 3.45, 0.62, 0]], NHAT = [2.75, 3.55, 4.35], lech = Array.from({ length: 24 }, (() => { const r = rand(91); return () => r() - 0.5 })())
  const dangSat = (i) => { const [L, T, cong, uon, xu] = theoMoc(DANG.map((d, k) => [k, ...d]), i), N = 60, R = (cong ) / (uon * L) || 1e-6, nua = [[0, 0, 0]]
    for (let k = 0, x = 0, y = 0, a = 0; k < N; k++) { const ds = L / 2 / N, s = (k + 0.5) * ds; if (s < (uon * L) / 2) a += R * ds; x += C(a) * ds; y += S(a) * ds; nua.push([x, y, a]) }
    const lay = (u) => { const [x, y, a] = nua[Math.round(Math.abs(u) * N)], s = u < 0 ? -1 : 1; return [s * x, y, s * a] }, U = [-1, -0.8, -0.6, -0.45, -0.3, -0.15, 0.15, 0.3, 0.45, 0.6, 0.8, 1], ngoai = U.map((u) => { const [x, y, a] = lay(u); return [x + S(a) * T / 2, y - C(a) * T / 2] }), trong = U.map((u) => { const [x, y, a] = lay(u); return [x - S(a) * T / 2, y + C(a) * T / 2] }).reverse()
    const P = [...ngoai, ...trong].map(([x, y], k) => [x + lech[k] * xu * 2, y + lech[(k * 7 + 3) % 24] * xu * 1.6, k % 12 === 0 || k % 12 === 11 ? 5 : 9]), day = Math.max(...P.map((p) => p[1])), len1 = (q) => q.map(([x, y, r]) => [x, y - day, r])
    return { d: goc(len1(P)), y: -day, cao: day + T / 2, T, lay: (u, v = 0) => { const [x, y, a] = lay(u); return [x + S(a) * v, y - C(a) * v - day] } } }
  /** Đã rèn tới dáng thứ mấy ở giây t. */
  const renToi = (t) => NHAT.reduce((a, b) => a + nay((t - b) / 0.22), 0)
  const nongSat = (t) => muot((t - 1.15) / 1.2) * (1 - muot((t - 4.95) / 0.9))
  Object.assign(NHAN_VAT, {
    cucsat: vat('Cục sắt', 104, 82, dangSat(0).d, { x: 14, y: -42, to: 1.7 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -40], ve: '', song: (g, t) => { const k = 1 - renToi(t), n = nongSat(t); sua1(g, k <= 0.02 ? '' : `<g opacity="${f(k * 100) / 100}">${mien('M-60-90H8L-14-62L-34-66L-60-50Z', pha(SAT_SANG, NONG_SANG, n))}${mien('M60-40L34-28L18 4H60Z', pha('#37342f', '#b93820', n))}${vach('M-40-22l9 5M34-62l8-4M-10-14h10', pha('#37342f', '#b93820', n), 3)}</g>`) } },
      { lop: 'than', thu: 1, goc: [0, -40], ve: '', song: (g, t) => { const i = renToi(t), k = kep(i - 2) * kep((t - 4.9) / 0.6); if (k < 0.02) return sua1(g, ''); const s = dangSat(3), v = [-0.5, -0.36, -0.22, 0, 0.22, 0.36, 0.5]; sua1(g, `<g opacity="${f(k * 100) / 100}">${[-0.86, -0.68, -0.5, 0.5, 0.68, 0.86].map((u) => { const [x, y] = s.lay(u); return cham(f(x), f(y), 3.7, GIAY) }).join('')}${vach('M' + v.slice(0, 3).map((u) => s.lay(u, 9.500).map(f).join(' ')).join('L'), '#8b857d', 3.6)}</g>`) } },
    ], { mau: { mau: SAT } }),
  })
  /** Cái đe trên khúc gỗ, giữa mặt đe ở (x, y), chân ở y + 144. */
  const de = (x, y) => `<g transform="translate(${x} ${y})"><ellipse class="dat" cx="0" cy="146" rx="170" ry="16"/>${mien(goc([[-104, 82, 6], [104, 82, 6], [112, 146, 6], [-112, 146, 6]]), GO)}${vach('M-60 100V146M4 96V146M66 102V146', GO_DAM, 5)}${mien(goc([[-176, 0, 6], [128, 0, 4], [206, 12, 10], [128, 46, 16], [64, 52, 10], [70, 74, 8], [104, 80, 5], [104, 98, 5], [-104, 98, 5], [-104, 80, 5], [-70, 74, 8], [-64, 52, 10], [-176, 40, 8]]), '#7b888c')}${mien(goc([[-176, 0, 6], [128, 0, 4], [206, 12, 10], [128, 15, 6], [-176, 15, 4]]), '#a3afb2')}</g>`
  /** Tia lửa toé ra từ (x, y), bắt đầu ở giây a. */
  const tiaLua = (t, a, x, y, n = 11, xa = 190) => { const u = (t - a) / 0.55; if (u <= 0 || u >= 1) return ''; return Array.from({ length: n }, (_, i) => { const g = (-172 + (164 * i) / (n - 1)) * (PI / 180), v = xa * (0.65 + 0.35 * S(i * 5.3) ** 2), P = (z) => { const e = 1 - (1 - z) ** 2; return `${f(x + C(g) * v * e)} ${f(y + S(g) * v * e + 130 * z * z)}` }; return vach(`M${P(Math.max(0, u - 0.16))}L${P(u)}`, i % 2 ? LUA : '#f0b040', f(12 * (1 - u) + 2)) }).join('') }
  Object.assign(CANH, {
    铁: {
      lon: 4.1, dat: 884, D: 8.6, X: 668, Y: 740, vai: { muc: { ai: 'thoren', x: 238, the: { T: 'hong' }, them: ['buaren P'] }, sat: { ai: 'cucsat', x: 668, y: 740, lon: 0.6 } },
      dien: ['1 muc nhin sat', '1.1 sat nhin ta', '1.5 sat nhin trai', '2.35 sat nhin len', ...NHAT.flatMap((t) => [`${t - 0.1} sat mat ngu 0.34`, `${t - 0.02} muc chop`]), '5 sat nhin ta', '5.95 muc mat vui 1.6', '6 sat nhay 1 20', '6 sat mat vui 1.7', '7 muc nhin ta', '7.7 sat nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, s = the.sat, m = vai.muc.m, L = [[1, 0, 0, 8]], nghi = m.raSan(p, [48, -46]); L[0][1] = nghi[0]; L[0][2] = nghi[1]
        // Mỗi nhát: vung lên, dừng một khắc, giáng xuống, nảy lên.
        NHAT.forEach((t, i) => { const top = this.Y - dangSat(i + 0.75).cao * 2.46; L.push([t - 0.32, 404, 452, -24], [t - 0.2, 398, 440, -32], [t, this.X - 172, top - 66, 88, 'nhanh'], [t + 0.12, this.X - 178, top - 104, 74]) }); L.push([5.05, ...nghi, 14])
        const [X, Y, g] = theoMoc(L, ta), k = khoang(ta, 0.9, 7.9, 0.4), da = NHAT.reduce((a, t) => a + xung(ta, t - 0.5, t - 0.02), 0), ha = NHAT.reduce((a, t) => a + xung(ta, t - 0.06, t + 0.3), 0)
        if (ta > 1 && ta < 5.2) { tayToi(vai, the, 'muc', 'P', [X, Y], 1, { k: 0.8 }) } p.rot += -5 * da + 6 * ha; p.q += 0.03 * ha - 0.02 * da; this.g = tron(8, g, k)
        s.dat = 0; s.nhinRot = 0; s.q += NHAT.reduce((a, t) => a + 0.16 * rung(ta, t, 22, 8), 0) + 0.06 * rung(ta, 6.5)
      },
      dung(x) {
        const sau = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), m = x.vai.sat.m, bua = x.vai.muc.m.mon.find((q) => q.ten === 'bua'); sau.innerHTML = de(this.X, this.Y); bua.dong = () => `rotate(${f(this.g ?? 8)})`
        return (ta, the, { hien }) => {
          const i = renToi(ta), h = kep(hien), n = nongSat(ta), s = dangSat(i); sau.setAttribute('transform', `translate(0 ${f(150 * (1 - h))})`); sau.style.opacity = f(h * 10) / 10
          m.g.style.setProperty('--muc', n < 0.5 ? pha(SAT, NONG, n * 2) : pha(NONG, '#e2622e', n * 2 - 1)); doiThan(m, ta < 0.05 ? m.D : s.d); doiMat(m, tron(14, 12.5, kep(i / 3)), s.y, tron(1.75, 2, kep(i / 3)))
          const hoi = ta > 4.95 && ta < 6.4 ? [0, 1, 2, 3].map((j) => { const u = kep((ta - 4.95 - j * 0.14) / 1); return cham(f(this.X - 84 + j * 56 + S(u * 5 + j) * 10), f(500 - 150 * u), f(12 + 24 * u), M.trang, `opacity="${f(S(u * PI) * 8) / 10}"`) }).join('') : ''
          sua1(tr, NHAT.map((t, j) => tiaLua(ta, t, this.X, this.Y - dangSat(j + 0.75).cao * 2.46)).join('') + hoi + sao(790, 500, 44 * xung(ta, 6.6, 7.3), M.trang))
        }
      },
    },
  })

  /* ================= 玉: soi viên ngọc lục bảo ================= */
  const LUC = '#2f9a6b', LUC_DAM = '#1f7a54', LUC_SANG = '#6cc89b', LUC_NHAT = '#c9efd9'
  const NG = [[-29, -100], [29, -100], [49, -80], [49, -20], [29, 0], [-29, 0], [-49, -20], [-49, -80]], BAN = [[-20, -83], [20, -83], [33, -70], [33, -30], [20, -17], [-20, -17], [-33, -30], [-33, -70]], mang = (i, m) => { const j = (i + 1) % 8; return mien(`M${[NG[i], NG[j], BAN[j], BAN[i]].map((p) => p.join(' ')).join('L')}Z`, m) }
  const veNgoc = () => mien(goc(NG.map((p) => [...p, 3])), LUC) + mang(0, LUC_SANG) + mang(7, '#4fb485') + mang(6, '#3fa777') + mang(1, '#4fb485') + mang(3, LUC_DAM) + mang(4, '#1a6a49') + mang(5, LUC_DAM) + mien(goc(BAN.map((p) => [...p, 2])), '#3ba978') + mien('M-20-83H4L-33-46V-70Z', '#58bd8c') + vach(`M${NG.map((p, i) => `${p.join(' ')}L${BAN[i].join(' ')}`).join('M')}`, '#8fd9b5', 1.3)
  Object.assign(NHAN_VAT, { ngocluc: vat('Ngọc lục bảo', 98, 100, goc(NG.map((p) => [...p, 3])), { x: 13, y: -48, to: 1.6 }, () => [{ lop: 'than', thu: 0, goc: [0, -50], ve: veNgoc() }, { lop: 'than', thu: 1, goc: [-24, -86], ve: vach('M-25-91H2', LUC_NHAT, 4) }], { mau: { mau: LUC } }) })
  Object.assign(CANH, {
    玉: {
      lon: 4.5, dat: 884, D: 8.8, vai: { muc: { x: 262, them: ['hatsang P 4fb485 1.3 8.2 0.75'] }, ngoc: { ai: 'ngocluc', x: 716, y: 722, lon: 0.86 } }, R: 124,
      dien: ['1 muc nhin ngoc', '1.3 ngoc nhin muc', '2 ngoc nhin ta', '3.1 ngoc nhin ta', '4.75 muc mat tron 0.7', '4.78 muc nhun 0.8', '5.7 muc mat vui 1.2', '5.7 ngoc mat vui 1.2', '7 ngoc nhin muc'],
      /** Tâm kính lúp trên sân. */
      kinh: (ta) => { const u = muot((ta - 2.1) / 0.75) * (1 - muot((ta - 7) / 0.6)); return [tron(496, 712, u), tron(758, 534, u) - 20 * S(u * PI), u] },
      sua(the, ta, vai) {
        const p = the.muc, n = the.ngoc, k = len(ta, 0.6, 0.4) * (1 - len(ta, 8.35, 0.35)), nh = 5 * S(ta * 1.7) * khoang(ta, 1, 8, 0.5), [X, Y, u] = this.kinh(ta); n.dat = 0; n.dy += nh / 3.87; n.nhinRot *= 0.3; p.rot += 4 * u
        tayToi(vai, the, 'muc', 'P', [724, 731 + nh], k, { k: 0.9 }); const a = 2.45; this.C = [X + C(a) * 232, Y + S(a) * 232]; tayToi(vai, the, 'muc', 'T', this.C, k, { k: 0.7, tr: 1 })
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), kl = x.el(x.truoc, 'g'), id = maId('kl'), n = x.vai.ngoc.m, R = this.R
        kl.innerHTML = `<clipPath id="${id}"><circle r="${R}"/></clipPath><g class="can">${vach('M-96 80L-188 154', '#5c3a20', 27) + vach('M-102 85L-184 151', GO, 17)}</g><circle r="${R}" fill="#dcebe6" class="kieng"/><g clip-path="url(#${id})"><g class="phong"></g></g><circle r="${R}" fill="none" stroke="${VANG}" stroke-width="17"/><path d="M-84-40A94 94 0 0 1-36-86" fill="none" stroke="${M.trang}" stroke-width="13" stroke-linecap="round" opacity=".85"/>`
        const phong = kl.querySelector('.phong'), kieng = kl.querySelector('.kieng'), K = 1.5; phong.innerHTML = `<g>${veNgoc()}<g class="mt">${[-1, 1].map((s) => `<g transform="translate(${s * 11.5} -48)"><g></g></g>`).join('')}</g></g>`; const mt = [...phong.querySelectorAll('.mt > g > g')]
        return (ta, the, { hien }) => {
          const h = kep(hien), [X, Y, u] = this.kinh(ta), q = n.maTran(tho(n, the.ngoc, ta, 8.8)), c = n.raSan(the.ngoc, [0, -50])
          const w = khoang(ta, 1.25, 8.2, 0.5); sua1(g, w < 0.02 ? '' : `<g opacity="${f(w * 100) / 100}" transform="translate(${f(c[0])} ${f(c[1])})">${Array.from({ length: 12 }, (_, i) => { const l = (262 + 26 * S(ta * 2.2 + i * 2.4)) * w; return `<g transform="rotate(${f(i * 30 + ta * 5)})">${mien(`M-12-150L-27 ${f(-l)}L27 ${f(-l)}L12-150Z`, '#c3dfb8')}</g>` }).join('')}</g>`)
          kl.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${f(h * 100) / 100})`)
          kieng.style.opacity = f(1 * 100) / 100; phong.style.opacity = kep((u - 0.45) / 0.35); phong.setAttribute('transform', `translate(${f(-X * K)} ${f(-Y * K)}) scale(${K})`); phong.firstChild.setAttribute('transform', `matrix(${q.map((v) => v.toFixed(3)).join(' ')})`)
          // Mắt trong kính: to đùng, chớp một cái ở giây 4.6, rồi cười.
          const chopK = xung(ta, 4.5, 4.74) + xung(ta, 5.05, 5.25), cuoi = ta > 5.7 && ta < 6.9; mt.forEach((e) => { const d = cuoi ? '<path d="M-7 3Q0-7 7 3" fill="none" stroke="#fffdf6" stroke-width="4.200" stroke-linecap="round"/>' : cham(0, 0, 6.6, M.trang) + cham(-1.2, 1, 3.4, M.muc); sua1(e, d); e.setAttribute('transform', `scale(1 ${f((1 - 0.92 * kep(chopK)) * 100) / 100})`) })
        }
      },
    },
  })

  /** Đặt vật sao cho điểm q (toạ độ riêng) nằm đúng [X, Y] trên sân, cả vật nghiêng g độ. */
  const neo = (m, p, q, [X, Y], g) => { p.rot = g; p.nhinRot = 0; const [a, b] = m.raSan(p, q); p.dx += (X - a) / m.s; p.dy += (Y - b) / m.s }
  /** Lưỡi lửa: chân ở (x, y), nửa rộng w, cao h. */
  const luaD = (t, x, y, w, h, i) => { const s = S(t * 5.2 + i) * w * 0.32, s1 = S(t * 6.7 + i + 1) * w * 0.22; h *= 1 + 0.09 * S(t * 7.9 + i * 2); return `M${f(x - w)} ${f(y)}C${f(x - w * 1.25)} ${f(y - h * 0.42)} ${f(x - w * 0.15 + s1)} ${f(y - h * 0.55)} ${f(x + s)} ${f(y - h)}C${f(x + w * 0.45 + s1)} ${f(y - h * 0.62)} ${f(x + w * 1.25)} ${f(y - h * 0.4)} ${f(x + w)} ${f(y)}Z` }
  /** Cụm khói: n cụm bay lên quanh (x, y) từ giây a, mỗi cụm sống d giây. */
  const cumKhoi = (t, a, x, y, { n = 9, d = 1.5, rong = 120, cao = 330, r = 52, mau = M.trang, cach = 0.09, dam = 0.95 } = {}) => Array.from({ length: n }, (_, i) => { const u = (t - a - i * cach) / d; if (u <= 0 || u >= 1) return ''; return cham(f(x + S(i * 2.4) * rong * (0.45 + 0.75 * u)), f(y - cao * (0.35 + 0.65 * S(i * 1.7) ** 2) * (1 - (1 - u) ** 1.8)), f(r * (0.5 + 0.8 * u) * (0.75 + 0.25 * S(i * 3.1))), mau, `opacity="${f(dam * Math.min(1, u * 9, (1 - u) * 2.6) * 100) / 100}"`) }).join('')
  const theoVai = (g, m, p, ta, D) => DO_CANH.theo(g, m, p, ta, D)

  /* ================= 钢: nhúng thép đỏ vào nước thành thanh kiếm ================= */
  const LUOI = [[-18, -52, 1], [-18, -160, 3], [0, -196, 1], [18, -160, 3], [18, -52, 1]]
  Object.assign(NHAN_VAT, {
    thanhnong: vat('Thanh thép nung', 40, 190, goc([[-7, -14, 3], [7, -14, 3], [8, -46, 2], [19, -54, 3], [18, -160, 5], [6, -190, 5], [-10, -188, 5], [-19, -158, 5], [-18, -54, 3], [-8, -46, 2]]), { x: 9.5, y: -98, to: 1.75 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -100], ve: mien(goc([[-9, -58, 4], [9, -58, 4], [9, -160, 5], [0, -176, 5], [-9, -160, 5]]), '#f08a3c') + mien('M-30-12H30V-44H-30Z', '#a83a24') },
    ], { mau: { mau: '#dc5228' } }),
    kiemthep: vat('Thanh kiếm thép', 66, 196, goc([[-5, -4, 3], [5, -4, 3], [5, -34, 1], [33, -38, 4], [33, -51, 4], [18, -52, 1], ...[...LUOI].reverse().slice(1, 4), [-18, -52, 1], [-33, -51, 4], [-33, -38, 4], [-5, -34, 1]]), { x: 8.6, y: -84, to: 1.45 }, () => {
      const id = maId('luoi')
      return [
        { lop: 'than', thu: 0, goc: [0, -100], ve: mien(goc(LUOI), '#d6e0e2') + mien('M0-52V-194L18-160V-52Z', '#a9b8bd') + mien('M-3.500-108V-168L0-176L3.500-168V-108Z', THEP_SANG) },
        { lop: 'than', thu: 1, goc: [0, -44], ve: mien(goc([[-33, -51, 4], [33, -51, 4], [33, -38, 4], [-33, -38, 4]]), VANG) + mien('M-5.500-38H5.500V-10H-5.500Z', '#7b231c') + vach('M-5-31L5-27M-5-23L5-19', '#b0493d', 2.4) + cham(0, -6, 8, VANG) },
        { lop: 'than', thu: 2, goc: [0, -100], ve: `<clipPath id="${id}"><path d="${goc(LUOI)}"/></clipPath><g clip-path="url(#${id})"><path fill="#fffdf6"/></g>`, song: (g, t) => { const v = kep((t - 5.05) / 0.75), y = tron(-40, -215, v); g.querySelector('g path').setAttribute('d', v > 0 && v < 1 ? `M-20 ${f(y)}L20 ${f(y - 24)}V${f(y - 50)}L-20 ${f(y - 26)}Z` : 'M0 0') } },
      ]
    }, { mau: { mau: '#d6e0e2' }, mauMat: M.muc }),
  })
  /** Thùng gỗ nước: miệng thùng giữa ở (x, y), nửa rộng r, cao h. Trả về [phần sau, phần trước]. */
  const thung = (x, y, r, h) => [`<g transform="translate(${x} ${y})">${E(0, h, r * 1.08, 15, 'var(--bong)')}${E(0, 0, r, 27, GO_DAM)}${E(0, 5, r - 13, 20, '#5a8fb8')}</g>`, `<g transform="translate(${x} ${y})">${mien(`M${-r} 0A${r} 27 0 0 0 ${-r + 13} 13.500A${r - 13} 20 0 0 0 ${r - 13} 13.500A${r} 27 0 0 0 ${r} 0L${r * 0.88} ${h - 6}Q0 ${h + 26} ${-r * 0.88} ${h - 6}Z`, GO)}${mien(`M${-r + 13} 9A${r - 13} 20 0 0 0 ${r - 13} 9A${r - 13} 20 0 0 1 ${-r + 13} 9Z`, '#5a8fb8')}${vach(`M${-r * 0.52} 32L${-r * 0.46} ${h + 6}M0 36V${h + 10}M${r * 0.52} 32L${r * 0.46} ${h + 6}`, GO_DAM, 5)}${vach(`M${-r * 0.965} 52Q0 ${88} ${r * 0.965} 52M${-r * 0.905} ${h - 40}Q0 ${h - 8} ${r * 0.905} ${h - 40}`, '#6d777b', 14, 'style="stroke-linecap:butt"')}</g>`]
  Object.assign(CANH, {
    钢: {
      lon: 4.1, dat: 884, D: 8.6, vai: { muc: { ai: 'thoren', x: 232, the: { T: 'hong' } }, thep: { ai: 'thanhnong', x: 440, y: 560, lon: 0.54, hoa: { ai: 'kiemthep', t: 2.75, giay: 0.9 } } },
      dien: ['1 muc nhin thep', '1.1 thep nhin ta', '1.75 thep nhin phai', '2 thep mat tron 0.35', '2.36 thep mat ngu 0.35', '2.4 muc mat ngu 0.6', '4.3 muc nhin thep', '4.75 thep nhin ta', '4.95 thep mat vui 1.5', '5.45 muc mat tron 0.75', '6.2 muc mat vui 1.4', '6.2 muc nhun 1', '7 muc nhin ta', '6.9 thep nhin ta'],
      /** [giây, tay x, tay y, góc thanh thép (0 là chĩa lên), điểm nắm (dương là nắm bằng kìm, ngoài chuôi), cỡ] */
      moc: [[1.35, 400, 600, 97, 24, 1], [1.95, 450, 440, 120, 24, 1], [2.3, 546, 474, 146, 24, 1, 'nhanh'], [3.75, 548, 470, 146, -20, 1], [4.1, 530, 440, 138, -20, 1], [4.8, 532, 744, 0, -20, 1.36]],
      sua(the, ta, vai) {
        const p = the.muc, s = the.thep, [X, Y, g, q, co] = theoMoc(this.moc, ta), rg = 5 * S(ta * 34) * khoang(ta, 2.35, 3, 0.15); s.hien = co; s.dat = 0; s.gx *= 0.4; s.gy *= 0.4
        this.H = [X + rg * 0.6, Y + 3 * S(ta * 1.9) * khoang(ta, 4.8, 8.4, 0.4)]; neo(vai.thep.ai(ta), s, [0, q], this.H, g + rg * 0.3 + (ta > 4.7 ? 5 * rung(ta, 4.78, 14, 5) : 0)); s.dau = -s.rot
        tayToi(vai, the, 'muc', 'P', this.H, 1, { k: 0.8 }); p.rot += 5 * len(ta, 2, 0.3) * (1 - len(ta, 3.7, 0.5)) - 4 * xung(ta, 1.5, 2.2) + 6 * khoang(ta, 5, 6.1, 0.35) - 5 * nay((ta - 5.42) / 0.2) * (1 - len(ta, 5.9, 0.4))
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), kim = x.el(x.truoc, 'g'), kh = x.el(x.truoc, 'g'), [a, b] = thung(762, 688, 134, 196); s.innerHTML = a; tr.innerHTML = b
        return (ta, the, { hien }) => {
          const h = kep(hien), T = `translate(0 ${f(120 * (1 - h))})`; for (const e of [s, tr]) { e.setAttribute('transform', T); e.style.opacity = f(h * 10) / 10 }
          // Kìm: hai gọng ngắn nối tay với đuôi thanh thép, mất dạng trong khói.
          const m = x.vai.thep.m; kim.style.opacity = ta < 3.2 ? h : 0; kim.setAttribute('transform', `translate(${f(this.H[0])} ${f(this.H[1])}) rotate(${f(the.thep.rot)})`); sua1(kim, vach('M-10 32L7-26C15-42 14-60 7-76M10 32L-7-26C-15-42-14-60-7-76', '#6d777b', 9) + E(0, 4, 21, 17, 'var(--muc)'))
          const x1 = 700, soi = ta > 2.3 && ta < 3.6 ? [0, 1, 2, 3, 4, 5].map((i) => { const u = (((ta * 1.9 + i * 0.19) % 1) + 1) % 1; return cham(f(676 + i * 34), f(700 - 34 * u), f(9 * S(u * PI)), '#a9cfe0') }).join('') : ''
          sua1(kh, soi + cumKhoi(ta, 2.3, x1, 676, { n: 16, d: 1.75, rong: 170, cao: 430, r: 92, cach: 0.055 }) + sao(596, 176, 60 * xung(ta, 5.7, 6.5), M.trang) + sao(470, 330, 34 * xung(ta, 6, 6.6), M.trang))
        }
      },
    },
  })

  /* ================= 煤: xúc than vào lò ================= */
  const THAN = '#343b44', THAN_NHAT = '#4c5865', THAN_SANG = '#73869a', THAN_DAM = '#23282f'
  /** Bản ửng lửa của than: a, b là lúc ửng lên. Hai cảnh nóng khác nhau nên để hàm này nằm trong cảnh. */
  const bung = (t) => Math.max(nay((t - 2.95) / 0.35) * (1 - 0.72 * muot((t - 4) / 0.8)), 0) + Math.max(nay((t - 6.1) / 0.35) * (1 - 0.6 * muot((t - 7.2) / 0.7)), 0) * 0.85
  Object.assign(NHAN_VAT, {
    dongthan: vat('Đống than', 136, 98, goc([[-68, -2, 4], [-62, -30, 4], [-46, -38, 3], [-44, -62, 4], [-22, -72, 4], [-14, -94, 4], [10, -98, 4], [22, -78, 3], [40, -68, 4], [46, -42, 3], [63, -34, 4], [68, -4, 4], [40, 2, 4], [0, 0, 4], [-40, 2, 4]]), { x: 13, y: -36, to: 1.9 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -40], ve: mien('M-14-94L10-98L4-74L-20-70ZM-46-40L-44-62L-24-72L-26-50ZM-62-30L-46-38L-36-22L-58-12ZM22-78L40-68L34-52L16-62Z', THAN_NHAT) + mien('M10-98L22-78L16-62L4-74ZM40-68L46-42L32-38L34-52ZM46-42L63-34L68-4L46-14ZM-26-50L-36-22L-46-38Z', THAN_DAM) + mien('M-12-92L2-94L-2-84L-14-80ZM-42-60L-32-65L-34-55L-43-50ZM-58-28L-48-34L-46-28L-57-21ZM42-26L54-29L52-22L42-18Z', THAN_SANG) + mien('M-20 0L-8-14L16-12L26 2Z', THAN_NHAT) },
      { lop: 'ao', thu: 0, goc: [0, -40], ve: mien('M70 10V-60L44-68L22-80L10-100L6-82L24-62L34-40L46-28L44 4Z', '#e8762e'), sang: (t) => 0.62 * kep(bung(t)) },
    ], { mau: { mau: THAN } }),
    vienthan: vat('Viên than bé', 46, 42, goc([[-20, -1, 4], [-23, -22, 4], [-10, -40, 4], [12, -42, 4], [23, -24, 4], [19, 0, 4]]), { x: 8.6, y: -19, to: 1.5 }, () => [
      { ten: 'mat', lop: 'ao', thu: 0, goc: [0, -20], ve: mien('M-23-22L-10-40L12-42L0-30Z', THAN_SANG) + mien('M12-42L23-24L19 0L14-24L0-30Z', THAN_DAM) },
    ], { mau: { mau: THAN } }),
  })
  Object.assign(CANH, {
    煤: {
      lon: 4, dat: 890, D: 9, LO: 806, vai: { muc: { ai: 'thoren', x: 176, them: ['hatsang P e8762e 2.95 8.4 0.55'] }, than: { ai: 'dongthan', x: 462, lon: 0.52 }, be: { ai: 'vienthan', x: 566, y: 900, lon: 0.52, rieng: 1 } },
      dien: ['1 muc nhin than', '1.1 than nhin ta', '1.7 than nhin trai', '2.05 than mat ngu 0.3', '2.5 than nhin phai', '2.45 muc nhin phai', '3 muc mat tron 0.8', '3 than mat tron 0.8', '3.05 be mat tron 0.8', '3.9 than nhin ta', '3.9 than mat vui 1', '4 muc mat vui 1', '1.6 be nhin trai', '2.6 be nhin phai', '4.4 be nhin ta', '5 be nhin phai', '5.45 than nhin phai', '5.5 muc nhin phai', '6.55 be nhin ta', '6.6 be mat vui 1.9', '6.6 than mat vui 1.5', '6.8 muc mat vui 1.3'],
      /** Xẻng: [giây, lưỡi x, lưỡi y, góc cán (0 là lưỡi chĩa ngang sang phải, dương là chúc xuống)] */
      xeng: [[1.3, 326, 850, 78], [1.7, 288, 800, 34], [2.05, 392, 828, 26, 'nhanh'], [2.4, 356, 748, 4], [2.62, 332, 756, 9], [2.84, 470, 470, -46, 'nhanh'], [3.3, 506, 548, -38], [3.8, 486, 742, 44], [4.3, 326, 850, 78]],
      nhayBe(t) { const L = [[4.75, 5.15, 566, 900, 610, 900, 40], [5.2, 5.6, 610, 900, 654, 900, 46], [5.72, 6.12, 654, 900, 806, 838, 190]]; let X = 566, Y = 900, bay = 0; for (const [a, b, x0, y0, x1, y1, h] of L) if (t >= a) { const u = kep((t - a) / (b - a)); X = tron(x0, x1, u); bay = S(u * PI); Y = tron(y0, y1, u) - h * bay } return [X, Y, bay] },
      sua(the, ta, vai) {
        const p = the.muc, b = the.be, [X, Y, g] = theoMoc(this.xeng, ta), a = (g * PI) / 180, d = [C(a), S(a)], k = len(ta, 0.55, 0.35) * (1 - len(ta, 8.55, 0.3)); this.x1 = [X, Y, g]
        tayToi(vai, the, 'muc', 'T', [X - d[0] * 252, Y - d[1] * 252], khoang(ta, 1.35, 3.5, 0.3), { k: 0.6, tr: 1 }); tayToi(vai, the, 'muc', 'P', [X - d[0] * 132, Y - d[1] * 132], k, { k: 0.6, tr: 1 })
        p.rot += 8 * xung(ta, 1.7, 2.4) - 7 * xung(ta, 2.4, 2.75) + 9 * xung(ta, 2.7, 3.4) - 5 * khoang(ta, 3.02, 3.7, 0.2); the.than.q += 0.07 * rung(ta, 2.05) + 0.05 * rung(ta, 3.05)
        const [bx, by, bay] = this.nhayBe(ta); b.hien = nay((ta - 0.75) / 0.4) * (1 - muot((ta - 8.5) / 0.3)) * (1 + 0.55 * nay((ta - 6.15) / 0.4)); b.dx += (bx - 566) / 2.08; b.dy += (by - 900) / 2.08; b.rot += 14 * S(ta * 9) * (ta < 5.7 ? 0 : bay); b.dat = 1 - len(ta, 5.7, 0.15); b.q += 0.12 * (rung(ta, 5.15) + rung(ta, 5.6) + rung(ta, 6.12)); if (ta > 6.3) b.dy -= 3 * Math.abs(S(ta * 4.4)); b.nhinRot = 0
      },
      dung(x) {
        const sau = x.el(x.sau, 'g'), lo = x.el(sau, 'g'), ngon = x.el(sau, 'g'), vo = x.el(sau, 'g'), trong = x.el(sau, 'g'), xeng = x.el(x.truoc, 'g'), tr = x.el(x.truoc, 'g'), Xo = this.LO, be = x.vai.be.m, matBe = be.mon.find((q) => q.ten === 'mat')
        const VOM = `M${Xo - 98} 850V716C${Xo - 98} 640 ${Xo - 54} 606 ${Xo} 606C${Xo + 54} 606 ${Xo + 98} 640 ${Xo + 98} 716V850Z`; const cl = maId('lo')
        vo.innerHTML = E(Xo, 892, 196, 14, 'var(--bong)') + mien(goc([[Xo - 148, 470, 8], [Xo + 148, 470, 8], [Xo + 176, 892, 8], [Xo - 176, 892, 8]]), '#a3583c') + vach(`M${Xo - 158} 556H${Xo - 72}M${Xo + 60} 556H${Xo + 156}M${Xo - 96} 512V556M${Xo + 96} 512V556M${Xo - 170} 700H${Xo - 128}M${Xo + 128} 700H${Xo + 168}M${Xo - 170} 780H${Xo - 128}M${Xo + 128} 780H${Xo + 170}`, '#7d3f2a', 6) + mien(goc([[Xo - 172, 446, 8], [Xo + 172, 446, 8], [Xo + 166, 492, 6], [Xo - 166, 492, 6]]), '#6b4334') + vach(VOM.slice(0, -1), '#6b4334', 24, 'style="stroke-linecap:butt"') + mien(VOM, '#2b1712') + mien(goc([[Xo - 124, 846, 5], [Xo + 124, 846, 5], [Xo + 124, 872, 5], [Xo - 124, 872, 5]]), '#6b4334')
        trong.innerHTML = `<clipPath id="${cl}"><path d="${VOM}"/></clipPath><g clip-path="url(#${cl})"></g>`; const lt = trong.lastChild
        const manh = (i, u) => `<g transform="rotate(${f(i * 50 + u * 260)})">${mien(goc([[-19, -4, 3], [-5, -18, 3], [16, -12, 3], [19, 8, 3], [-6, 17, 3]]), THAN)}${mien('M-17-4L-5-16L12-11L0-2Z', THAN_SANG)}</g>`
        return (ta, the, { hien }) => {
          const h = kep(hien), B = kep(bung(ta), 0, 1.15); sau.setAttribute('transform', `translate(0 ${f(140 * (1 - h))})`); sau.style.opacity = f(h * 10) / 10
          const c = 70 + 300 * B; sua1(ngon, mien([-92, -34, 34, 92].map((d, i) => luaD(ta, Xo + d, 474, 46, c * [0.62, 1, 0.92, 0.6][i], i * 2)).join(''), M.son) + mien([-66, 0, 64].map((d, i) => luaD(ta, Xo + d, 474, 38, c * [0.5, 0.78, 0.48][i], i * 2 + 1)).join(''), LUA) + mien(luaD(ta, Xo - 8, 474, 26, c * 0.46, 7), LUA_SANG))
          const v = 90 + 100 * B; sua1(lt, mien([-70, -24, 26, 72].map((d, i) => luaD(ta, Xo + d, 856, 36, v * [0.8, 1.12, 1, 0.8][i], i * 2 + 3)).join(''), M.son) + mien([-48, 2, 50].map((d, i) => luaD(ta, Xo + d, 856, 32, v * [0.62, 0.86, 0.6][i], i * 2)).join(''), LUA) + mien(luaD(ta, Xo + 6, 856, 26, v * 0.5, 5), LUA_SANG))
          const n = len(ta, 6.05, 0.7); be.g.style.setProperty('--muc', pha(THAN, '#f0692c', n)); matBe.sang = () => 1 - 0.75 * n
          // Xẻng: lưỡi ở (0, 0), cán dài về phía sau. Than nằm trên lưỡi cho tới lúc hất.
          const [X, Y, g] = this.x1, co = ta > 2.05 && ta < 2.84; xeng.style.opacity = h; xeng.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(g)})`)
          sua1(xeng, vach('M-284 0H-20', GO, 15) + vach('M-290-19V19', GO_DAM, 15) + mien(goc([[-34, -14, 6], [6, -36, 8], [62, -34, 14], [82, 0, 12], [62, 34, 14], [6, 36, 8], [-34, 14, 6]]), '#7f8c90') + mien(goc([[-6, -20, 6], [56, -22, 10], [66, 0, 10], [56, 22, 10], [-6, 20, 6]]), '#98a5a8') + (co ? [[4, -26], [40, -30], [22, -50]].map(([a, b], i) => `<g transform="translate(${a} ${b})">${manh(i, 0)}</g>`).join('') : '') + [-252, -132].map((d) => (d < -200 && (ta < 1.6 || ta > 3.3) ? '' : E(d, 0, 18, 15, 'var(--muc)'))).join(''))
          let bay = ''; if (ta >= 2.84 && ta < 3.3) for (let i = 0; i < 4; i++) { const u = kep((ta - 2.84 - i * 0.03) / 0.36); if (u < 1) bay += `<g transform="translate(${f(tron(500, Xo - 30 + i * 22, u))} ${f(tron(440, 760, u) - 150 * 4 * u * (1 - u) + i * 12)})">${manh(i, u)}</g>` }
          let hat = ''; if (B > 0.2 && h > 0) for (let i = 0; i < 8; i++) { const u = (((ta * 0.75 + i * 0.137) % 1) + 1) % 1; hat += cham(f(Xo - 130 + i * 37 + S(ta * 3 + i * 2) * 16), f(420 - 330 * u), f(8 * S(u * PI) * kep(B) * h), '#f0b040') }
          sua1(tr, bay + hat)
        }
      },
    },
  })

  /* ================= 矿: đào mỏ ================= */
  Object.assign(NHAN_VAT, {
    thomo: nguoi('Mực thợ mỏ', 146, {
      tuThe: { P: 'cam' }, tay: { mau: { ao: M.lam } },
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-46, M.lam) + doi(() => mien('M9-49H17V-20H9Z', M.cham)) + mien('M-20-34Q0-29 20-34L22-20H70V12H-70V-20H-22Z', M.cham) },
        { lop: 'truoc', thu: 1, goc: [0, -84], lac: 0.3, vien: 1, ve: mien('M-33-84C-35-112-19-129 0-129.500C19-129 35-112 33-84Q0-77-33-84Z', '#d0703a') + mien(outline([[-45, -77, 0.5], [-33, -88], [0, -90], [33, -88.500], [45, -77.500, 0.5], [28, -78], [0, -80], [-28, -78]]), '#a8542a') + mien(goc([[2, -118, 4], [26, -115, 4], [26, -95, 4], [2, -94, 4]]), '#4c5865') + cham(17, -106, 10.5, '#fff3cf', `stroke="${M.trang}" stroke-width="3"`) },
      ],
    }),
    quang: vat('Viên quặng', 92, 78, goc([[-34, -1, 5], [-46, -28, 5], [-34, -62, 5], [-6, -78, 5], [30, -70, 5], [46, -36, 5], [34, 0, 5]]), { x: 13, y: -32, to: 1.75 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -40], ve: mien('M-46-28L-34-62L-6-78L-14-54Z', '#8f98a0') + mien('M46-36L34 4H4L30-22Z', '#59626b') },
      { lop: 'than', thu: 1, goc: [0, -54], ve: mien(goc([[-6, -70, 3], [14, -72, 3], [22, -58, 3], [8, -50, 3], [-8, -55, 3]]), VANG) + mien('M-3-68L12-70L6-60Z', VANG_SANG) + mien(goc([[26, -48, 3], [38, -44, 3], [36, -32, 3], [25, -34, 3]]), VANG) + mien(goc([[-36, -38, 3], [-26, -40, 3], [-25, -28, 3], [-36, -25, 3]]), VANG) },
    ], { mau: { mau: '#747e87' } }),
  })
  /** Cuốc chim trong tay: đầu cuốc ở (0, -60). */
  DO_THEM.cuocchim = (k, tay = 'P') => [{ ten: 'cuoc', lop: 'cam', thu: 3, tay, vien: 1, ve: vach('M0 16V-58', GO, 5.4) + mien('M-37-44C-28-60-14-67 0-67C14-67 28-60 37-44C26-53 14-56 0-56C-14-56-26-53-37-44Z', '#c3cfd2', 'stroke="#c3cfd2" stroke-width="2.500" stroke-linejoin="round"') + mien('M-6-70H6V-52H-6Z', '#7f8c90') }]
  /** Quặng trong vách: [x, y, cỡ, loại, góc]. */
  const VIA = [[752, 236, 1, 'v', 10], [900, 330, 1.15, 'k', -8], [796, 420, 0.9, 'b', 20], [930, 520, 1, 'v', -20], [852, 668, 1.05, 'k', 14], [948, 734, 0.9, 'b', 0], [762, 786, 0.95, 'v', 30]]
  const vien = { v: () => mien(goc([[-34, 6, 5], [-24, -22, 5], [8, -28, 5], [34, -8, 5], [26, 20, 5], [-14, 26, 5]]), VANG) + mien('M-22-19L6-24L-4-4L-28 4Z', VANG_SANG), b: () => mien(goc([[-34, 6, 5], [-20, -24, 5], [14, -24, 5], [34, 0, 5], [18, 24, 5], [-18, 24, 5]]), '#c6ced2') + mien('M-18-20L12-21L0-2L-28 4Z', '#eef4f5'), k: () => mien(goc([[-24, -26, 3], [24, -26, 3], [38, -6, 3], [0, 34, 3], [-38, -6, 3]]), '#8fc4d9') + mien('M-22-24H22L34-7H-34Z', '#d6edf3') + mien('M13-6L0 32L35-6Z', '#6fadc8') }
  const motVien = ([x, y, k, l, g]) => `<g transform="translate(${x} ${y}) rotate(${g}) scale(${k})">${vien[l]()}</g>`
  /** Xe goòng, chân bánh ở (x, y), rộng khoảng 250. Trả về [đống quặng, thân xe]. */
  const goong = (x, y) => [`<g transform="translate(${x} ${y})">${[[-72, -176, 1, 'b', 12], [66, -178, 1, 'v', -14], [-22, -196, 1.1, 'v', 8], [28, -204, 0.95, 'k', 10], [-88, -158, 0.9, 'v', -20], [92, -158, 0.8, 'b', 0], [4, -168, 1.2, 'b', 30], [-48, -160, 1, 'k', -10], [52, -158, 1, 'v', 0]].map(motVien).join('')}</g>`, `<g transform="translate(${x} ${y})">${mien(goc([[-124, -154, 6], [124, -154, 6], [96, -34, 10], [-96, -34, 10]]), '#7a4a3a')}${mien(goc([[-130, -160, 6], [130, -160, 6], [127, -134, 5], [-127, -134, 5]]), '#98604c')}${vach('M-52-128L-42-40M52-128L42-40', '#5c352a', 8)}${[-56, 56].map((d) => cham(d, -26, 27, '#3d3632') + cham(d, -26, 11, '#98a5a8')).join('')}</g>`]
  const CUOC = [3.2, 3.95, 4.7]
  Object.assign(CANH, {
    矿: {
      lon: 4, dat: 862, D: 9.2, vai: { muc: { ai: 'thomo', x: 474, them: ['cuocchim P'] }, quang: { ai: 'quang', x: 744, y: 640, lon: 0.5 } },
      dien: ['1 muc nhin phai', '1.2 quang mat ngu 2', '1.35 muc nhin len', '2.1 muc nhin phai', '3 quang mat tron 0.5', '3.2 quang mat ngu 0.3', '3.4 quang nhin trai', '3.95 quang mat ngu 0.3', '4.7 quang mat tron 1.2', ...CUOC.map((t) => `${t - 0.02} muc chop`), '4.95 muc nhin len', '5.45 muc nhin trai', '5.95 quang mat vui 1.6', '6.1 muc mat vui 1.3', '7.2 quang nhin ta', '7.4 muc nhin ta'],
      /** Hướng tia đèn (độ, 0 là ngang sang phải). */
      den: (t) => theoMoc([[1.2, -34], [2, 4], [2.7, 30], [3.1, 8], [4.9, 8], [5.65, -214], [7.9, -214], [8.4, -190]], t)[0],
      bay(t) { const u = kep((t - 4.72) / 0.95); return [u, tron(744, 190, u), tron(640, 668, u) - 440 * 4 * u * (1 - u)] },
      sua(the, ta, vai) {
        const p = the.muc, q = the.quang, nghi = [48, -46], L = [[1, ...nghi, 10]]; CUOC.forEach((t) => L.push([t - 0.3, 26, -100, -48], [t - 0.18, 24, -102, -54], [t, 42, -66, 52, 'nhanh'], [t + 0.14, 38, -74, 34])); L.push([5.3, ...nghi, 10])
        const [X, Y, g] = theoMoc(L, ta); this.g = g; p.tay.P = { ...THE_TAY.cam(1), c: [X, Y] }; const da = CUOC.reduce((a, t) => a + xung(ta, t - 0.48, t - 0.02), 0), ha = CUOC.reduce((a, t) => a + xung(ta, t - 0.06, t + 0.3), 0); p.rot += -5 * da + 7 * ha; p.dx += 3 * ha; p.dat = 0
        const [u, bx, by] = this.bay(ta), r = CUOC.reduce((a, t) => a + rung(ta, t, 30, 8), 0); q.dx += (bx - 744) / 2 + 2.5 * r * (u > 0 ? 0 : 1); q.dy += (by - 640) / 2; q.rot += -14 * (1 - u) + r * 4 - 360 * u + 8 * u; q.dat = 0; if (u > 0 && u < 1) q.nhinRot = 0; q.q += 0.15 * rung(ta, 5.67, 17, 6)
      },
      dung(x) {
        const nen = x.el(x.sau, 'g'), tia = x.el(x.sau, 'g'), via = x.el(x.sau, 'g'), xe = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), xeT = x.el(x.truoc, 'g'), tiaT = x.el(x.truoc, 'g'), m = x.vai.muc.m, [a, b] = goong(196, 862); xe.innerHTML = a; xeT.innerHTML = b
        m.mon.find((q) => q.ten === 'cuoc').dong = () => `rotate(${f(this.g ?? 10)})`
        nen.innerHTML = mien('M-10-10H1034V1034H-10Z', '#6a4a33') + mien(outline([[-40, 880], [-30, 330], [90, 130], [300, 62], [560, 48], [800, 70], [980, 150], [1070, 400], [1070, 880]]), '#93704f') + mien(outline([[700, 880, 0.4], [664, 700], [690, 560], [660, 420], [700, 260], [680, 150], [800, 90], [1080, 90], [1080, 880, 0.4]]), '#7d5c40') + mien('M-10 846Q300 832 540 846T1034 842V1034H-10Z', '#54392a') + vach('M-10 874H420', '#8d999c', 9) + vach('M40 890h34M130 890h34M220 890h34M310 890h34', '#7d5c40', 14)
        return (ta, the, { hien }) => {
          const h = kep(hien), o = f(h * 100) / 100; for (const e of [nen, via, xe, xeT]) e.style.opacity = o
          const p = tho(m, the.muc, ta, 9.2), [X, Y] = m.raSan(p, [22, -106]), g = this.den(ta), sang = khoang(ta, 0.9, 8.7, 0.35), R = 760, A = (d) => { const z = ((g + d) * PI) / 180; return `${f(X + C(z) * R)} ${f(Y + S(z) * R)}` }
          sua1(tia, `<g opacity="${f(sang * 100) / 100}">${mien(`M${f(X)} ${f(Y)}L${A(-15)}L${A(15)}Z`, '#f7dc8c', 'opacity=".42"')}${cham(f(X), f(Y), 34, '#fff3cf', 'opacity=".6"')}</g>`)
          let s = '', lap = ''; for (const [i, v] of VIA.entries()) { let d = (Math.atan2(v[1] - Y, v[0] - X) * 180) / PI - g; d = ((d + 540) % 360) - 180; const k = kep(1.5 - Math.abs(d) / 14) * sang; s += motVien(v) + `<g opacity="${f((1 - k) * 0.5 * 100) / 100}">${motVien(v).replace(/fill="#[0-9a-f]+"/g, 'fill="#5a4030"')}</g>`; if (k > 0.05) lap += sao(v[0] + 20, v[1] - 24, (24 + 14 * S(ta * 6 + i * 2)) * k, M.trang) }
          sua1(via, s + (ta > 4.72 ? mien(goc([[706, 640, 8], [698, 590, 8], [724, 560, 8], [778, 566, 8], [790, 612, 8], [768, 646, 8]]), '#4f3727') : '')); if (ta > 5.5 && ta < 8.2) lap += [[120, 646], [262, 640], [196, 600]].map(([a, b], i) => sao(a, b, 30 * Math.max(0, S(ta * 3.4 + i * 2.1)) * khoang(ta, 5.5, 8.2), M.trang)).join('')
          let vun = ''; for (const [j, t] of CUOC.entries()) { const u = (ta - t) / 0.5; if (u > 0 && u < 1) for (let i = 0; i < 6; i++) { const z = (-160 + i * 34 + j * 7) * (PI / 180), v = 150 * u; vun += cham(f(700 + C(z) * v), f(600 + S(z) * v + 190 * u * u), f(11 * (1 - u) + 2), i % 2 ? '#b08a60' : VANG_SANG) } }
          sua1(tiaT, vun + lap)
        }
      },
    },
  })

  /** Cánh tay vẽ ở lớp trên cùng, đè lên vật mà mực đang ôm; tay thật thì giấu bằng giauTay trong sua(). */
  const giauTay = (p, t) => { p.tay[t] = { c: [phia(t) * 14, -36], k: 0.1, dai: 1, nghi: false } }
  const tayTren = (x, ten, t, D) => {
    const g = x.el(x.truoc, 'g'), v = x.el(g, 'path', { stroke: 'var(--giay)', 'stroke-width': 2.6, 'stroke-linejoin': 'round' }), d = x.el(g, 'path', { fill: 'var(--muc)' }), m = x.vai[ten].m, s = phia(t), w = rongTay(5, 3.6, 2.4)
    return (the, ta, P, [cx, cy] = [s * 8, -10], hien = 1) => { const p = tho(m, the[ten], ta, D), c = m.vaoRieng(p, P), a = [s * 19, -39], b = [(a[0] + c[0]) / 2 + cx, (a[1] + c[1]) / 2 + cy]; d.setAttribute('d', khucTua(a, b, c, w)); v.setAttribute('d', khucTua(a, b, c, w, 0.3, 1)); g.setAttribute('transform', `matrix(${m.maTran(p).map((k) => k.toFixed(3)).join(' ')})`); g.style.display = hien > 0.02 ? '' : 'none' }
  }
  /** Rơi từ trên xuống chỗ đứng, chạm đất ở giây b rồi nảy bẹp một cái. s: số đơn vị sân cho một đơn vị của vật. */
  const roiXuong = (p, ta, b, s, cao = 900, xoay = 0) => { const u = kep((b - ta) / 0.5); p.hien = ta < b - 0.5 ? 0 : 1; p.dy -= (cao * (1 - (1 - u) ** 2)) / s; p.xoay += xoay * u; p.q += 0.16 * rung(ta, b, 18, 7); if (u > 0) { p.dat = 0; p.nhinRot = 0 } }

  /* ================= THỎI VÀNG, THỎI BẠC, HỒNG NGỌC ================= */
  const BAC = '#c2d3db', BAC_SANG = '#f4f8f8', BAC_DAM = '#93aab6'
  const TV = [[-52, 0, 5], [-38, -42, 3], [-30, -58, 4], [30, -58, 4], [38, -42, 3], [52, 0, 5]]
  const veVang = () => mien(goc(TV), VANG) + mien(goc([[-38, -42, 2], [-30, -58, 4], [30, -58, 4], [38, -42, 2]]), VANG_SANG) + mien('M38-42L52 0H40L30-42Z', '#cf9527') + vach('M-34-34L-41-12', '#f7dc8c', 4)
  /** Nguyên bảo: hai đầu vểnh như mũi thuyền, bầu tròn ở giữa. sang 0…1: từ xỉn tới sáng loáng. */
  const BAC_D = 'M-58-72C-52-50-26-39 0-39C26-39 52-50 58-72C64-38 48-8 30 0C12 3-12 3-30 0C-48-8-64-38-58-72Z'
  const veBac = (sg = 1) => { const c = (a, b) => pha(a, b, sg); return mien('M-34-42C-32-66 32-66 34-42Q0-28-34-42Z', c('#929da1', '#dbe6ea')) + mien('M-24-46C-22-58-8-62 4-60C-6-56-14-52-17-44Z', c('#a4aeb1', '#ffffff')) + mien(BAC_D, c('#8a969b', BAC)) + mien('M-54-62C-44-44-24-35 0-35C24-35 44-44 54-62C50-32 26-26 0-26C-26-26-50-32-54-62Z', c('#9ca7ab', BAC_SANG)) + mien('M52-44C48-20 36-5 27 0H8C24-6 42-20 52-44Z', c('#77848a', BAC_DAM)) }
  const CAO = 1.04, vienBac = (k) => outline([[-58, -71, 0.3], [-49, -55], [-34, -45, 0.4], [-24, -56], [0, -60], [24, -56], [34, -45, 0.4], [49, -55], [58, -71, 0.3], [56, -34], [30, 0, 0.7], [0, 1.5], [-30, 0, 0.7], [-56, -34]].map(([x, y, m]) => [x, y * k, m])), bacVien = vienBac(1), bacTo = (sg) => `<g transform="scale(1 ${CAO})">${veBac(0.45 + 0.55 * sg)}${sg < 1 ? `<g opacity="${f((1 - sg) * 100) / 100}">${vach('M-37-24q7-5 13 0t13 0M-22-13q6-4 11 0t11 0t11 0M12-22q6-4 11 0t11 0M-9-52q5-3 9 0t9 0', '#75848b', 3)}</g>` : ''}</g>`
  const HN = Array.from({ length: 8 }, (_, i) => [S((i + 0.5) * PI / 4), -C((i + 0.5) * PI / 4)]), hnR = (r) => HN.map(([x, y]) => [x * r, -44 + y * r * 0.95])
  const veHong = () => { const a = hnR(48), b = hnR(28), mau = ['#e8604c', '#c93a2e', '#a92a24', '#8f211f', '#a92a24', '#c93a2e', '#e8604c', '#f08a74']; return a.map((p, i) => { const j = (i + 1) % 8; return mien(`M${[p, a[j], b[j], b[i]].map((q) => q.map(f).join(' ')).join('L')}Z`, mau[i], `stroke="${mau[i]}" stroke-width="1"`) }).join('') + mien(goc(b.map((q) => [...q, 2])), '#d9483a') + mien(`M${[b[7], b[0], b[6]].map((q) => q.map(f).join(' ')).join('L')}Z`, '#ee7a66') + vach('M-15-84H8', '#fbd0c4', 4.4) }
  Object.assign(NHAN_VAT, {
    thoivang: vat('Thỏi vàng', 104, 58, goc(TV), { x: 13, y: -20, to: 1.65 }, () => [{ lop: 'than', thu: 0, goc: [0, -30], ve: veVang() }], { mau: { mau: VANG }, mauMat: M.muc }),
    thoibac: vat('Thỏi bạc nguyên bảo', 116, 71, bacVien, { x: 13, y: -14, to: 1.6 }, () => [{ lop: 'than', thu: 0, goc: [0, -30], ve: veBac() }], { mau: { mau: BAC }, mauMat: M.muc }),
    /** Thỏi bạc to để lau: không có mắt riêng, soi gì thấy nấy. */
    thoibacto: vat('Thỏi bạc to', 116, 74, vienBac(CAO), { x: 13, y: -15, to: 0.01 }, () => [{ ten: 'mat', lop: 'than', thu: 0, goc: [0, -30], ve: bacTo(0) }], { mau: { mau: BAC } }),
    hongngoc: vat('Hồng ngọc', 96, 90, goc(hnR(48).map((q) => [...q, 4])), { x: 12, y: -42, to: 1.65 }, () => [{ lop: 'than', thu: 0, goc: [0, -44], ve: veHong() }], { mau: { mau: '#c93a2e' } }),
  })

  /* ================= 金: ôm đống vàng, tung vàng ================= */
  const VANGROI = Array.from({ length: 22 }, (_, i) => ({ x: 70 + ((i * 397) % 884), t: 4.05 + ((i * 0.37) % 1.9), v: 1.15 + 0.25 * S(i * 3.7), g: i * 47, q: i % 3 ? 1 : 0, k: 1.2 + 0.25 * S(i * 2.1) })), BAY = [0, 1, 2, 3, 4, 5, 6]
  Object.assign(CANH, {
    金: {
      lon: 5.4, dat: 884, D: 9, vai: {
        muc: { x: 512, y: 846 }, ...Object.fromEntries([[308, 798], [716, 798], [512, 798], [206, 884], [818, 884], [410, 884], [614, 884]].map(([x, y], i) => ['v' + i, { ai: 'thoivang', x, y, lon: 0.353 }])), bay: { ai: 'thoivang', x: 512, y: 268, lon: 0.353, rieng: 1 },
      },
      dien: ['1 muc nhin xuong', '1.5 muc mat vui 1.7', '2.2 v2 mat vui 1', '2.3 v0 mat vui 0.9', '2.4 v1 mat vui 0.9', '3.3 muc nhin ta', '3.55 muc nhin len', '3.75 muc mat vui 1.5', ...BAY.map((i) => `${3.7 + i * 0.04} v${i} nhin len`), '5.55 muc mat ngu 0.4', '5.95 muc nhin len', '6 muc mat tron 0.75', '5.6 bay mat ngu 0.4', '6.05 bay nhin xuong', '6.8 muc mat vui 1.5', '6.8 bay mat vui 1.5', '6.8 muc nhin ta', '6.9 bay nhin ta', ...BAY.map((i) => `${6.7 + i * 0.05} v${i} nhin ta`), '7.1 v5 mat vui 1', '7.2 v6 mat vui 1'],
      sua(the, ta, vai) {
        const p = the.muc, co = khoang(ta, 1.35, 3.25, 0.3), tung = nay((ta - 3.68) / 0.24) * (1 - muot((ta - 5.05) / 0.45))
        p.rot += 7 * S((ta - 1.35) * 5) * co; p.dy += 2 * co + 4 * xung(ta, 3.4, 3.72) - 6 * tung; p.q += 0.09 * xung(ta, 3.4, 3.72) + 0.17 * rung(ta, 5.55, 16, 5); if (ta > 3.7 && ta < 5.1) p.dy -= 4 * Math.abs(S((ta - 3.7) * 6)) * kep((5.1 - ta) / 0.2); p.dat = 0; giauTay(p, 'T'); giauTay(p, 'P'); this.tung = tung
        for (const i of BAY) { const v = the['v' + i]; v.q += 0.03 * S((ta - 1.35) * 10 + i) * co + 0.05 * rung(ta, 3.72 + i * 0.03); v.dat = i > 2 ? 1 : 0; v.nhinRot = 0 }
        // Thỏi rơi trúng đầu: nằm chênh vênh trên chóp, nghiêng theo đầu.
        const b = the.bay, vb = vai.bay.m, q = vai.muc.m.raSan(tho(vai.muc.m, p, ta, 9), [0, -119]), u = kep((5.55 - ta) / 0.45); b.hien = ta < 5.1 ? 0 : 1 - muot((ta - 8.55) / 0.3); b.dat = 0; b.nhinRot = 0; b.rot += p.rot + 7 * rung(ta, 5.55, 12, 3) - 4; b.dx += (q[0] - vb.x) / vb.s; b.dy += (q[1] - vb.y - 460 * u * (2 - u)) / vb.s - 9 * xung(ta, 5.57, 5.85)
      },
      dung(x) {
        const sau = x.el(x.sau, 'g'), tT = tayTren(x, 'muc', 'T', 9), tP = tayTren(x, 'muc', 'P', 9), tr = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const l = this.tung, co = S((ta - 1.35) * 5) * khoang(ta, 1.35, 3.25, 0.3) * 10, vay = l * S((ta - 3.7) * 12) * 16; let s = '', c = ''
          tT(the, ta, [tron(204 + co, 226 + vay, l), tron(764, 330, l)], [tron(-9, -13, l), tron(-20, 6, l)], hien); tP(the, ta, [tron(820 + co, 798 - vay, l), tron(764, 330, l)], [tron(9, 13, l), tron(-20, 6, l)], hien)
          // Hai thỏi vừa tung lên, rồi mưa vàng.
          for (const h of [-1, 1]) { const u = (ta - 3.76) / 0.55; if (u > 0 && u < 1) c += `<g transform="translate(${f(512 + h * (270 - 60 * u))} ${f(330 - 470 * (1 - (1 - u) ** 2))}) rotate(${f(h * 220 * u)}) scale(1.500) translate(0 28)">${veVang()}</g>` }
          for (const [i, v] of VANGROI.entries()) { const u = (ta - v.t) / v.v; if (u <= 0 || u >= 1) continue; const y = tron(-70, 850, u * (0.55 + 0.45 * u)), o = kep((1 - u) * 7), h = v.q ? `<g transform="translate(${f(v.x)} ${f(y)}) rotate(${f(v.g)}) scale(${f(Math.max(0.12, Math.abs(C(ta * 7 + i))) * 100) / 100} 1)">${cham(0, 0, f(34 * v.k), VANG)}<circle r="${f(25 * v.k)}" fill="none" stroke="${VANG_DAM}" stroke-width="5"/></g>` : `<g transform="translate(${f(v.x)} ${f(y)}) rotate(${f(v.g + ta * 170)}) scale(${f(v.k * 1.15)}) translate(0 28)">${veVang()}</g>`; s += `<g opacity="${f(o * 100) / 100}">${h}</g>` }
          sua1(sau, s); const lap = [[250, 740, 1.9], [760, 726, 2.4], [470, 860, 2.9], [880, 830, 7], [170, 836, 7.3], [560, 744, 7.6]].map(([a, b, t]) => sao(a, b, 38 * xung(ta, t, t + 0.7), M.trang)).join(''); sua1(tr, c + lap)
        }
      },
    },
  })

  /* ================= 银: lau thỏi bạc tới khi soi được mặt ================= */
  Object.assign(CANH, {
    银: {
      lon: 5.4, dat: 884, D: 9, vai: {
        muc: { x: 512, y: 778 }, a: { ai: 'thoibac', x: 176, y: 780, lon: 0.36 }, b: { ai: 'thoibac', x: 848, y: 780, lon: 0.36 }, c: { ai: 'thoibac', x: 160, lon: 0.38 }, d: { ai: 'thoibac', x: 864, lon: 0.38 }, to: { ai: 'thoibacto', x: 512, y: 892, lon: 0.86 },
      },
      dien: ['1 muc nhin xuong', '1.2 muc mat vui 0.7', '1.9 a nhin phai', '2 b nhin trai', '2.05 c nhin phai', '2.1 d nhin trai', '4 muc nhin xuong', '4.95 muc mat tron 0.95', '5 a mat tron 0.7', '5 b mat tron 0.7', '6.35 muc mat vui 1.6', '6.5 a mat vui 1.2', '6.55 b mat vui 1.2', '6.6 c mat vui 1.2', '6.65 d mat vui 1.2', '7.95 muc nhin ta', '7.9 a nhin ta', '7.9 b nhin ta', '7.9 c nhin ta', '7.9 d nhin ta'],
      lau: (t) => khoang(t, 1.75, 4.05, 0.25), xa: (t) => S((t - 1.75) * 8.2),
      sua(the, ta) {
        const p = the.muc, l = this.lau(ta); giauTay(p, 'T'); giauTay(p, 'P'); p.dat = 0; p.rot += 3.5 * this.xa(ta) * l + 4 * S((ta - 1.1) * 5) * khoang(ta, 1.1, 1.8, 0.2); p.dy += 2.5 * len(ta, 4.25, 0.4) * (1 - len(ta, 7.8, 0.4)) - 22 * xung(ta, 4.95, 5.35); p.q += 0.06 * rung(ta, 5.36)
        the.to.nhinRot = 0; the.to.q += 0.012 * this.xa(ta) * l; for (const k of 'abcd') the[k].nhinRot = 0; the.a.dat = the.b.dat = 0
      },
      dung(x) {
        const D = 9, m = x.vai.to.m, mat = m.mon.find((q) => q.ten === 'mat'), g = x.el(x.truoc, 'g'), id = maId('bac'), tT = tayTren(x, 'muc', 'T', D), khan = x.el(x.truoc, 'g'), tP = tayTren(x, 'muc', 'P', D), tr = x.el(x.truoc, 'g')
        g.innerHTML = `<clipPath id="${id}"><path d="${BAC_D}"/></clipPath><g transform="scale(1 ${CAO})"><g clip-path="url(#${id})"><g class="b"></g></g></g>`; const bong = g.querySelector('.b')
        return (ta, the, { hien }) => {
          const l = this.lau(ta), w = this.xa(ta) * l, sg = Math.round(muot((ta - 1.9) / 1.9) * 50) / 50; if (mat.sg !== sg) { mat.sg = sg; mat.g.innerHTML = bacTo(sg) } theoVai(g, m, the.to, ta, D)
          tT(the, ta, [356, 690], [-9, -5], hien); const X = tron(668, 556 + 92 * w, l), Y = tron(690, 818 - 10 * S((ta - 1.75) * 16.4) * l, l); tP(the, ta, [X, Y], [tron(9, 13, l), tron(-5, -5, l)], hien)
          // Khăn lau trong tay phải.
          const kh = nay((ta - 1.35) / 0.3) * (1 - muot((ta - 4.15) / 0.3)); khan.style.display = kh > 0.02 ? '' : 'none'; khan.setAttribute('transform', `translate(${f(X)} ${f(Y + 6)}) scale(${f(kh * 100) / 100}) rotate(${f(-w * 8)}) skewX(${f(w * 14)})`)
          sua1(khan, mien(outline([[-62, -24], [-20, -34], [28, -30], [64, -22], [58, 6], [66, 34], [30, 28], [2, 40], [-30, 30], [-64, 36], [-56, 6]]), M.hong) + vach('M-34-14Q-30 6-38 22M6-18Q2 4 8 24M40-14Q34 4 42 18', '#b84a69', 5))
          // Bóng mực trong bụng thỏi bạc: đầu mực bè ra, hai mắt làm y như mực.
          const v = muot((ta - 4.15) / 0.45) * muot((8.6 - ta) / 0.3), giat = xung(ta, 4.95, 5.35), tron1 = ta > 4.95 && ta < 5.9, cuoi = ta > 6.35 && ta < 7.95, nh = Math.max(xung(ta, 4.6, 4.76), xung(ta, 5.95, 6.12), xung(ta, 8.1, 8.26))
          g.style.opacity = f(v * 100) / 100; sua1(bong, v < 0.01 ? '' : `<g transform="translate(0 ${f(24 * (1 - v) + 5 * giat)})">${mien('M0-37C5-34 11-28 18-24C24-20 21-15 14-14.500C15-10 18-7 17-3.500C9-1.500-9-1.500-17-3.500C-18-7-15-10-14-14.500C-21-15-24-20-18-24C-11-28-5-34 0-37Z', '#5b707b')}${[-7.6, 7.6].map((a) => (cuoi ? vach(`M${a - 4.2}-7.500Q${a}-13.500 ${a + 4.2}-7.500`, M.trang, 2.6) : `<ellipse cx="${a}" cy="-10" rx="${tron1 ? 5 : 3.6}" ry="${f((tron1 ? 4.4 : 3) * (1 - 0.9 * nh))}" fill="${M.trang}"/>`)).join('')}</g>`)
          const v2 = kep((ta - 3.75) / 0.45); sua1(tr, sao(690, 640, 62 * xung(ta, 3.75, 4.5), M.trang) + sao(352, 780, 40 * xung(ta, 4, 4.6), M.trang) + sao(676, 780, 44 * xung(ta, 6.9, 7.6), M.trang) + [-1, 1].map((a) => (v2 > 0 && v2 < 1 ? vach(`M${f(512 + a * (240 + 40 * v2))} ${f(610 - 30 * v2)}l${a * 34}-24`, M.trang, f(12 * (1 - v2) + 1)) : '')).join(''))
        }
      },
    },
  })

  /* ================= 财: của cải chất thành núi ================= */
  const nuiD = outline([[-206, -4], [-196, -34], [-168, -58], [-146, -86], [-108, -108], [-76, -140], [-36, -158], [6, -164], [48, -154], [84, -134], [116, -104], [152, -84], [176, -54], [200, -32], [206, -4], [0, 4]])
  Object.assign(NHAN_VAT, {
    nuixu: vat('Núi xu vàng', 412, 166, nuiD, { x: 13, y: -40, to: 0.01 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -80], ve: Array.from({ length: 46 }, (_, i) => { const h = Math.floor(i / 9), x = -196 + (i % 9) * 48 + (h % 2) * 24, y = -8 - h * 34 + S(i * 2.3) * 6; return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(S(i * 1.9) * 26)})">${E(0, 4, 21, 9, '#b57c1f')}${E(0, 0, 21, 9, i % 3 ? '#efc255' : VANG_SANG)}</g>` }).join('') },
    ], { mau: { mau: '#d99f2e' } }),
  })
  /** Của rơi xuống: [tên, nhân vật, x, y, cỡ, nghiêng, giây chạm (0 là có sẵn)]. Ghi sau thì đứng trước. */
  const CUA = [
    ['s', 'thoibac', 398, 640, 1.65, -8, 3.5], ['h', 'hongngoc', 618, 634, 1.45, 8, 3.75],
    ['x2', 'xaptien', 268, 768, 1.3, -20, 2.75], ['v2', 'thoivang', 502, 736, 1.75, 3, 3], ['l', 'ngocluc', 752, 760, 1.35, 12, 3.25],
    ['b', 'dongxu', 144, 884, 1.35, -8, 1.95], ['s1', 'thoibac', 408, 842, 1.8, -3, 2.2], ['x1', 'xaptien', 636, 838, 1.3, 9, 2.45], ['v1', 'thoivang', 282, 892, 1.8, 0, 0], ['t', 'tuitien', 520, 900, 1.45, 0, 0], ['v3', 'thoivang', 712, 894, 1.75, 0, 0], ['k', 'kimcuong', 874, 892, 1.5, 0, 0],
  ]
  Object.assign(CANH, {
    财: {
      lon: 1, dat: 884, D: 9.2, vai: { muc: { x: 512, y: 640, lon: 4.3, rieng: 1, the: { T: 'gio', P: 'gio' } }, nui: { ai: 'nuixu', x: 512, y: 884, lon: 2.12 }, ...Object.fromEntries(CUA.map(([k, ai, x, y, lon, , t]) => [k, { ai, x, y, lon, ...(t ? { rieng: 1 } : {}) }])) },
      dien: ['1.1 t nhin len', '1.3 v1 nhin len', '1.2 v3 nhin len', '1.4 k nhin len', ...CUA.filter((q) => q[6]).map((q) => `${q[6] - 0.02} ${q[0]} mat ngu 0.3`), '3.9 t nhin ta', '3.95 v1 nhin ta', '4 v3 nhin ta', '4.05 k nhin ta', ...['s', 'h', 'v2'].map((k) => `4.45 ${k} mat tron 0.7`), '4.5 muc mat vui 3.4', '4.6 v2 nhin len', '4.7 s nhin len', '4.7 h nhin len', ...CUA.map((q, i) => `${f((6 + (i % 5) * 0.12) * 10) / 10} ${q[0]} mat vui 1.5`), '6 s nhin ta', '6 h nhin ta', '6 v2 nhin ta'],
      sua(the, ta) {
        for (const [k, , , , s, g, t] of CUA) { const p = the[k]; p.nhinRot = 0; p.rot += g; p.dat = 0; if (t) { roiXuong(p, ta, t, s, 900, k === 'b' ? -300 : g > 0 ? 40 : -40); p.hien *= 1 - muot((ta - 8.75) / 0.35) } p.q += CUA.reduce((a, q) => a + (q[6] && q[6] < ta && q[0] !== k ? 0.035 * rung(ta, q[6], 20, 8) : 0), 0) + 0.07 * rung(ta, 4.45, 16, 6) }
        const z = 0.32 * (1 - nay((ta - 1.9) / 1.9)); the.nui.q += z; the.nui.hien = 1 / (1 + 0.8 * z); the.nui.nhinRot = 0
        const p = the.muc, u = nay((ta - 4.4) / 0.45) * (1 - muot((ta - 8.2) / 0.45)); p.hien = ta > 4.35 && ta < 8.7 ? 1 : 0; p.dy += (1 - u) * 122; p.dat = 0; const v = khoang(ta, 4.8, 8, 0.4); p.rot += 4 * S((ta - 4.8) * 4.6) * v; for (const t of 'TP') p.tay[t].c[1] += 6 * S((ta - 4.8) * 9.2 + (t === 'T' ? 0 : 1.2)) * v
      },
      dung(x) { const g = x.el(x.truoc, 'g'); return (ta) => { let s = ''; for (let i = 0; i < 9; i++) { const u = (ta - 4.45 - i * 0.015) / 0.85; if (u > 0 && u < 1) { const h = i / 8 - 0.5; s += `<g opacity="${f(kep((1 - u) * 4) * 10) / 10}" transform="translate(${f(512 + Math.sign(h || 1) * 130 + h * 560 * u)} ${f(590 - 330 * (0.7 + 0.3 * C(i * 2)) * 4 * u * (1 - u) * 0.8 + 130 * u * u)}) scale(${f(Math.max(0.15, Math.abs(C(ta * 11 + i))) * 100) / 100} 1)">${cham(0, 0, 25, VANG)}<circle r="17" fill="none" stroke="${VANG_DAM}" stroke-width="4"/></g>` } } s += [[210, 700, 5.4], [800, 690, 5.9], [440, 790, 6.4], [600, 880, 7], [900, 800, 7.3]].map(([a, b, t]) => sao(a, b, 36 * xung(ta, t, t + 0.7), M.trang)).join(''); sua1(g, s) } },
    },
  })

  /* ================= 宝: viên ngọc quý duy nhất ================= */
  /** [tên, nhân vật, x lúc đầu, x lúc nép ra, y, cỡ, nghiêng] */
  const QUANH = [['x', 'xaptien', 316, 200, 850, 1.85, -9], ['l', 'ngocluc', 706, 836, 846, 1.85, 8], ['b', 'dongxu', 168, 124, 892, 1.6, -6], ['s', 'thoibac', 850, 860, 894, 1.85, 3], ['v', 'thoivang', 392, 250, 900, 2.15, 0], ['k', 'kimcuong', 632, 756, 900, 1.9, 0]]
  Object.assign(CANH, {
    宝: {
      lon: 1, dat: 892, D: 9.4, vai: { bau: { ai: 'hongngoc', x: 512, y: 872, lon: 2.1 }, ...Object.fromEntries(QUANH.map(([k, ai, x, , y, lon]) => [k, { ai, x, y, lon }])) },
      dien: ['1 bau nhin ta', '1.3 bau mat ngu 0.5', ...QUANH.map(([k], i) => `${f((2.1 + i * 0.07) * 100) / 100} ${k} mat tron 2.4`), '3 bau nhin ta', '3.2 bau mat vui 1.2', '4.7 bau nhin xuong', '6 bau nhin ta', '6.35 bau mat vui 1.6', ...QUANH.map(([k], i) => `${f((6.4 + i * 0.06) * 10) / 10} ${k} mat vui 1.4`), ...QUANH.map(([k]) => `8 ${k} nhin ta`)],
      cao: (t) => muot((t - 1.45) / 1.75) - muot((t - 4.85) / 0.85), ne: (t) => nay((t - 4) / 0.5),
      sua(the, ta) {
        const b = the.bau, c = this.cao(ta), n = this.ne(ta), dat = len(ta, 4.6, 0.8); b.dat = 0; b.nhinRot = 0; b.hien = 1 + 0.06 * muot((ta - 1.5) / 1.6); b.dy += (-395 * c - 112 * dat - 80 * (1 - kep(c)) * (1 - dat) + 7 * S(ta * 2.2) * kep(c)) / 2.1; b.q += 0.12 * rung(ta, 5.7, 16, 6)
        const huong = kep((ta - 1.8) / 0.3) * (1 - len(ta, 7.95, 0.3)), by = 872 - 395 * c - 112 * dat - 90
        for (const [k, , x0, x1, y, s, g] of QUANH) { const p = the[k], h = x0 < 512 ? -1 : 1, x = tron(x0, x1, n); p.dx += (x - x0) / s; p.dy -= (20 * xung(ta, 4.02, 4.4)) / s; p.rot += g + h * 5 * n; p.nhinRot = 0; const dx = 512 - x, dy = by - (y - 70), d = Math.hypot(dx, dy); if (ta < 7.95) { p.gx = (dx / d) * huong; p.gy = (dy / d) * huong * 1.1 } }
      },
      dung(x) {
        const tia = x.el(x.sau, 'g'), goi = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), m = x.vai.bau.m
        goi.innerHTML = E(0, 6, 172, 15, 'var(--bong)') + mien(outline([[-150, -78, 0.4], [-80, -104], [0, -108], [80, -104], [150, -78, 0.4], [146, -42], [154, -4, 0.4], [80, 4], [0, 6], [-80, 4], [-154, -4, 0.4], [-146, -42]]), '#6b3a78') + mien('M-120-86Q0-116 120-86Q60-66 0-66Q-60-66-120-86Z', '#8a5599') + vach('M-146-42Q0-22 146-42', VANG, 6) + [[-152, -78], [152, -78], [-156, -3], [156, -3]].map(([a, b]) => cham(a, b, 12, VANG)).join('')
        return (ta, the, { hien }) => {
          const c = this.cao(ta), sg = khoang(ta, 1.6, 8.6, 0.6), [X, Y] = m.raSan(the.bau, [0, -44]), k = 0.72 + 0.28 * c
          sua1(tia, sg < 0.02 ? '' : `<g opacity="${f(sg * 100) / 100}" transform="translate(${f(X)} ${f(Y)})">${Array.from({ length: 14 }, (_, i) => { const l = (300 + 30 * S(ta * 2 + i * 2.6)) * k * sg; return `<g transform="rotate(${f((i * 360) / 14 + ta * 6)})">${mien(`M-12-100L-36 ${f(-l)}L36 ${f(-l)}L12-100Z`, '#f7dc8c')}</g>` }).join('')}${cham(0, 0, f(136 * sg), '#fbeec2')}</g>`)
          const g = nay((ta - 4.25) / 0.45) * kep(hien), nen = 1 - 0.14 * rung(ta, 5.68, 14, 6) - 0.05 * len(ta, 5.65, 0.1); goi.style.display = g > 0.01 ? '' : 'none'; goi.setAttribute('transform', `translate(512 896) scale(${g.toFixed(3)} ${(g * nen).toFixed(3)})`)
          sua1(tr, [[-104, -84, 2.9, 40], [112, -40, 3.5, 32], [-88, 60, 4, 28], [96, -92, 6.2, 44], [-112, -30, 6.8, 34], [104, 30, 7.4, 30]].map(([a, b, t, r]) => sao(X + a, Y + b, r * xung(ta, t, t + 0.75), M.trang)).join(''))
        }
      },
    },
  })

  /* ================= 珠: con trai mở vỏ khoe ngọc ================= */
  const VO = '#7b6790', VO_SANG = '#a08bb3', XACU = '#f3e4e6'
  const moTrai = (t) => nay((t - 2.2) / 0.75) * (1 - muot((t - 8.1) / 0.5)) + 0.1 * xung(t, 1.55, 1.8) + 0.12 * xung(t, 1.85, 2.15)
  /** Mép dưới vỏ trên và mép trên vỏ dưới là cùng một đường lượn. */
  const MEP = [[-78, -40], [-52, -31], [-26, -36], [0, -29], [26, -36], [52, -31], [78, -40]], mepD = 'M' + MEP.map(([x, y], i) => (i ? `Q${f((MEP[i - 1][0] + x) / 2)} ${f((MEP[i - 1][1] + y) / 2 + (i % 2 ? 5 : -5))} ` : '') + `${x} ${y}`).join('')
  const DUOI = mepD + 'C76-14 44 0 0 1C-44 0-76-14-78-40Z', TREN = mepD + 'C80-62 48-92 0-94C-48-92-80-62-78-40Z', DONG = 'M-78-40C-80-62-48-92 0-94C48-92 80-62 78-40C76-14 44 0 0 1C-44 0-76-14-78-40Z'
  Object.assign(NHAN_VAT, {
    contrai: vat('Con trai', 160, 95, DONG, { x: 15, y: -17, to: 1.55 }, () => [
      // Lòng vỏ trên, dựng dậy phía sau.
      { lop: 'sau', thu: 0, goc: [0, -40], ve: '', song: (g, t) => { const o = moTrai(t), h = kep((o - 0.3) / 0.7) * (o > 1 ? o : 1); sua1(g, h < 0.02 ? '' : `<g transform="translate(0 -40) scale(1 ${f(h * 100) / 100})">${mien('M-76 6C-98-40-62-100-34-98C-22-112 22-112 34-98C62-100 98-40 76 6Z', VO)}${mien('M-66 6C-84-36-54-86-30-86C-18-98 18-98 30-86C54-86 84-36 66 6Z', XACU)}${vach('M-40-4L-46-60M-14-4L-16-76M14-4L16-76M40-4L46-60', '#e3cdd6', 4)}</g>`) } },
      { lop: 'than', thu: 0, goc: [0, -40], ve: '', song: (g, t) => { const o = moTrai(t), k = kep(1 - o / 0.34), he = kep(o / 0.34)
        sua1(g, (he > 0 ? E(0, -39, 76, 13 + 3 * he, '#4d3d60') + mien(`M-64-34C-54-52-28 ${f(-44 - 10 * he)} 0 ${f(-44 - 10 * he)}C28 ${f(-44 - 10 * he)} 54-52 64-34Q0-14-64-34Z`, '#e58fa0') + mien(`M-40-40Q0 ${f(-48 - 10 * he)} 40-40Q0-30-40-40Z`, '#f0b0bb') : '') + (k > 0.01 ? `<g transform="translate(0 ${f(-40 - 12 * he)}) scale(1 ${f(Math.max(0.05, k) * 100) / 100}) translate(0 40)">${mien(TREN, VO)}${mien('M-40-42C-46-62-28-84-14-88C-24-70-24-52-22-38ZM40-42C46-62 28-84 14-88C24-70 24-52 22-38Z', VO_SANG)}${vach('M0-88V-36', VO_SANG, 6)}</g>` : '')) } },
    ], { mau: { mau: VO } }),
    ngoctrai: vat('Viên ngọc trai', 60, 60, outline(Array.from({ length: 12 }, (_, i) => [S((i * PI) / 6) * 30, -30 - C((i * PI) / 6) * 30])), { x: 8.5, y: -29, to: 1.35 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -30], ve: mien('M-34 4V-24C-24-6 4 0 22-16C30-24 31-36 27-46L40-40V4Z', '#e6dbe6') + E(-11, -46, 8, 5.5, '#ffffff', 'transform="rotate(-30 -11 -46)"') },
    ], { mau: { mau: '#fbf6ee' }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    珠: {
      lon: 4, dat: 862, D: 9.2, vai: { trai: { ai: 'contrai', x: 512 }, ngoc: { ai: 'ngoctrai', x: 512, y: 700, lon: 0.92, rieng: 1 } },
      dien: ['1 trai mat ngu 0.5', '1.5 trai nhin len', '2.15 trai mat ngu 0.4', '2.6 trai mat vui 0.9', '2.2 ngoc mat ngu 1.55', '3.75 ngoc mat tron 0.5', '4.1 trai nhin len', '4.3 ngoc nhin xuong', '4.9 ngoc mat vui 1.5', '4.95 trai mat vui 1.5', '4.9 ngoc nhun 1.2', '6.6 trai nhin ta', '6.6 ngoc nhin ta', '7 ngoc mat vui 0.9', '7.7 trai mat ngu 0.6'],
      sua(the, ta) { const n = the.ngoc, p = the.trai, o = moTrai(ta); n.hien = ta < 2.25 || ta > 8.62 ? 0 : 1; n.dat = 0; n.nhinRot = 0; n.dy += (1 - kep((o - 0.2) / 0.8)) * 26 - 3 * S(ta * 2) * khoang(ta, 3.4, 7.8); n.q += 0.08 * rung(ta, 2.95); p.nhinRot = 0; p.q += 0.05 * rung(ta, 2.9, 15, 5) - 0.05 * xung(ta, 2, 2.4) + 0.06 * rung(ta, 8.55, 18, 7); p.dat = 0 },
      dung(x) {
        const nen = x.el(x.sau, 'g'), tia = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), bot = x.el(x.truoc, 'g'), m = x.vai.trai.m, D = 9.2
        // Vỏ dưới đứng trước viên ngọc, nên vẽ ở lớp trên cùng, kèm đôi mắt của mẹ.
        tr.innerHTML = '<g>' + mien(DUOI, VO) + mien('M-52-29C-48-14-34-5-20-2C-26-12-28-24-26-34ZM52-29C48-14 34-5 20-2C26-12 28-24 26-34Z', VO_SANG) + vach(mepD, VO_SANG, 4) + '</g>'; tr.style.setProperty('--mat', M.trang); tr.append(m.gMat)
        nen.innerHTML = mien('M-10-10H1034V1034H-10Z', '#a5cfdd') + mien('M120-10H270L90 780H-60ZM560-10H650L560 780H440ZM900-10H1034V200L860 780H760Z', '#b9dbe5') + mien('M-10 850Q180 806 400 838T780 836T1034 822V1034H-10Z', '#e3cb96') + mien('M-10 930Q260 896 520 926T1034 908V1034H-10Z', '#d3b67c') + E(512, 872, 330, 22, '#cdb079') + '<g class="r"></g>'; const rong = nen.querySelector('.r')
        return (ta, the, { hien }) => {
          const h = kep(hien); nen.style.opacity = f(h * 100) / 100; tr.firstChild.style.opacity = kep(h * 2); const p = tho(m, the.trai, ta, D); tr.setAttribute('transform', `matrix(${m.maTran(p).map((v) => v.toFixed(3)).join(' ')})`)
          const soi = (X, cao, w, i) => { const L = [], R = []; for (let k = 0; k <= 8; k++) { const u = k / 8, a = S(u * 5 - ta * 1.7 + i) * 24 * u, q = w * (1 - u * 0.75) * (1 + 0.25 * S(k * 2.4)); L.push([X + a - q, 856 - cao * u]); R.unshift([X + a + q, 856 - cao * u]) } return outline([...L, ...R]) }
          sua1(rong, mien(soi(92, 330, 20, 0), '#5f9a72') + mien(soi(150, 230, 17, 2), '#4d8562') + mien(soi(934, 280, 19, 4), '#5f9a72') + mien(soi(884, 180, 15, 1), '#4d8562'))
          const k = khoang(ta, 2.6, 8.3, 0.5); sua1(tia, k < 0.02 ? '' : `<g opacity="${f(k * 100) / 100}" transform="translate(512 580)">${Array.from({ length: 13 }, (_, i) => { const l = (430 + 34 * S(ta * 2.1 + i * 2.3)) * k; return `<g transform="rotate(${f(-108 + i * 18)})">${mien(`M-10-60L-26 ${f(-l)}L26 ${f(-l)}L10-60Z`, '#e2f0ee')}</g>` }).join('')}</g>`)
          let s = ''; for (let i = 0; i < 6; i++) { const u = (((ta * 0.24 + i / 6) % 1) + 1) % 1; s += `<circle cx="${f([232, 800, 268, 840, 212, 776][i] + S(ta * 2 + i * 2) * 14)}" cy="${f(800 - 700 * u)}" r="${f((9 + (i % 3) * 5) * (0.6 + 0.4 * u))}" fill="#d9eef3" opacity="${f(S(u * PI) * h * 8) / 10}"/>` }
          for (let i = 0; i < 7; i++) { const u = (ta - 2.3 - i * 0.06) / 1.3; if (u > 0 && u < 1) s += cham(f(512 + (i - 3) * 52 + S(ta * 5 + i) * 12), f(690 - 420 * u), f((10 + (i % 3) * 5) * (1 - u * 0.3)), '#d9eef3', `opacity="${f(kep((1 - u) * 3) * 10) / 10}"`) }
          sua1(bot, s + sao(596, 520, 50 * xung(ta, 3.7, 4.5), M.trang) + sao(424, 580, 34 * xung(ta, 5.4, 6.1), M.trang) + sao(600, 620, 38 * xung(ta, 7, 7.7), M.trang))
        }
      },
    },
  })
}
