/* 18 (phần ba). THIÊN NHIÊN: LỬA, HƠI, ĐẤT ĐÁ: 电 气 汽 火 烟 地 土 陆 山 石 沙 漠 洞.
   Dùng chung được: NHAN_VAT.ngonlua, lacda, tangda, dongdat, bongbay, amnuoc, cucpin; DO_THEM.phongma, ongnhom, khanquan. */
{
  const { goc, sao, diBo, tuyen, dam } = DO_CANH
  const E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`, hop = (x0, y0, x1, y1, r, m, them = '') => mien(goc([[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]]), m, them)
  /** xung: một nhịp lên rồi xuống. len: lên từ giây a. giu: lên ở a, xuống ở b. rung: rung tắt dần từ giây a. */
  const xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI)), len = (t, a, d) => muot((t - a) / d), giu = (t, a, b, r = 0.3) => muot((t - a) / r) * muot((b - t) / r), rung = (t, a, w = 20, k = 6) => (t < a ? 0 : Math.exp(-(t - a) * k) * S((t - a) * w)), vong = (v, n) => ((v % n) + n) % n
  /** Khung chính: K = [[giây, số, số, …], …], trả về dãy số ở giây t, đi mềm từ mốc này sang mốc kia. */
  const moc = (K, t) => { if (t <= K[0][0]) return K[0].slice(1); for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[i].slice(1).map((v, j) => tron(K[i - 1][j + 1], v, u)) } return K.at(-1).slice(1) }
  /** Đưa bàn tay của một vai tới điểm trên sân. u: mức theo từ 0 tới 1. */
  const tayToi = (vai, the, ten, tay, P, u = 1, o = {}) => { if (u <= 0) return; const p = the[ten]; p.tay[tay] = { ...phaTay(p.tay[tay], { c: vai[ten].m.vaoRieng(p, P), k: 0.7, ...o }, u), nghi: u < 0.5 ? undefined : false } }
  /** Đất đá không phập phồng theo nhịp thở, không quay đầu cả khối. */
  const nin = (m, p, ta, D, dau = 0) => { p.q += S(ta * 1.9 + m.ph) * 0.011 * muot(ta / 0.7) * muot((D - ta) / 0.7); p.nhinRot *= dau }
  /** Vật nặng thì lúc mực vừa thành hình chỉ rung nhẹ, không nảy (bớt cú nảy của khung). */
  const nang = (p, ta) => { if (ta < 0.9) p.q -= 0.1 * Math.exp(-ta * 6.5) * S(ta * 17) }
  const doiThan = (m, d) => { if (m.dD !== d) m.than.setAttribute('d', (m.dD = d)) }
  /** Đổi điểm trên sân ra đơn vị riêng của vật có gốc (cx, cy), cỡ L. */
  const ve = (P, cx, cy, L) => P.map(([x, y, k]) => [(x - cx) / L, (y - cy) / L, k])
  /** Chỉ cho thấy vai ten trong vùng d (toạ độ sân). */
  const khuat = (x, ten, d) => { const id = maId('kh'), c = el(el(x.sau, 'clipPath', { id }), 'path', { d }), g = document.createElementNS(NS, 'g'); g.setAttribute('clip-path', `url(#${id})`); x.vai[ten].m.g.before(g); g.append(x.vai[ten].m.g); return c }
  const DAT = '#9a6b45', DAT_DAM = '#7a5233', CO = '#a5bd8f', CO_DAM = '#5d7a4c', DA = '#8f9592', DA_DAM = '#6f7674', CAT = '#e6c27a', CAT_DAM = '#cda25a', TROI = '#a9d0e4', NAM = [0, 1, 2, 3, 4]

  /* ================= 山: ba nét chữ đầy đặn ra thành ba ngọn núi ================= */
  const LS = 4.6, YS = 866, TUYET = M.trang
  const nui = (ten, cx, P, mat, mau, mon) => vat(ten, 120, 160, outline(ve(P, cx, YS, LS)), { giua: (mat[0] - cx) / LS, y: (mat[1] - YS) / LS, x: mat[2], to: mat[3] }, mon, { mau: { mau } })
  /** Tuyết đắp trên đỉnh: đi từ giây a, gốc ở đỉnh (0, y). */
  const muTuyet = (y, k, a) => ({ lop: 'truoc', thu: 0, goc: [0, y], ve: mien(outline([[0, -13], [11, -8], [19, 4], [25, 17, 0.8], [18, 24], [11, 18, 0.7], [4, 25], [-4, 19, 0.7], [-12, 26], [-20, 21], [-23, 13, 0.8], [-15, 1], [-9, -9]]), TUYET), dong: (t) => { const u = t - a; return `translate(0 ${f(y)}) scale(${(k * Math.max(0.001, nay(u / 0.28))).toFixed(3)} ${(k * Math.max(0.001, nay(u / 0.28)) * (1 - 0.35 * rung(t, a, 22, 7))).toFixed(3)})` }, sang: (t) => (t > a ? 1 : 0) })
  const TS = { lan: 1.75, trai: 3.0, phai: 3.4, giua: 4.05, tuyetT: 5.02, tuyetP: 5.12 }
  Object.assign(NHAN_VAT, {
    nuigiua: nui('Núi giữa', 512, [[510, 120, 0.7], [546, 172], [570, 300], [600, 450], [636, 600], [664, 740], [688, 866, 0.2], [336, 866, 0.2], [362, 740], [390, 610], [420, 470], [446, 310], [474, 176]], [511, 440, 10.5, 1.5], '#5f828c', () => [
      { lop: 'ao', thu: 0, goc: [0, -160], ve: mien(outline(ve([[380, 60], [660, 60], [640, 250], [578, 322, 0.6], [556, 276, 0.6], [530, 338, 0.6], [506, 268, 0.6], [474, 326, 0.6], [452, 282, 0.6], [420, 300]], 512, YS, LS)), TUYET) },
      { lop: 'ao', thu: 1, goc: [20, -40], ve: mien(outline(ve([[566, 372, 0.4], [700, 640], [740, 900], [590, 900], [612, 760], [578, 640], [600, 520]], 512, YS, LS)), '#527380') }]),
    nuiphai: nui('Núi phải', 838, [[838, 386, 0.7], [874, 440], [900, 560], [934, 710], [966, 866, 0.2], [664, 866, 0.2], [712, 730], [758, 580], [798, 442]], [834, 628, 9, 1.2], '#7ea0a0', () => [
      { lop: 'ao', thu: 1, goc: [10, -40], ve: mien(outline(ve([[872, 500, 0.4], [960, 700], [1000, 900], [890, 900], [908, 790], [880, 700], [892, 610]], 838, YS, LS)), '#6c9092') }, muTuyet(-104, 0.8, TS.tuyetP)]),
    nuitrai: nui('Núi trái', 194, [[194, 446, 0.7], [232, 500], [262, 610], [300, 706], [364, 764], [470, 784], [620, 780], [780, 784], [894, 806], [962, 866, 0.2], [40, 866, 0.2], [68, 750], [108, 624], [152, 500]], [188, 664, 9, 1.2], '#47666f', () => [muTuyet(-91, 0.8, TS.tuyetT)]),
  })
  Object.assign(CANH, {
    山: {
      lon: LS, dat: YS, D: 9.6, net: { giua: [0], phai: [2], trai: [1] }, vai: { giua: { ai: 'nuigiua', x: 512 }, phai: { ai: 'nuiphai', x: 838 }, trai: { ai: 'nuitrai', x: 194 } },
      dien: ['0.8 trai nhin giua', '0.9 phai nhin giua', '1.05 giua nhin xuong', '1.4 giua nhin ta', '2.2 trai nhin phai', '2.25 giua nhin trai', '2.3 phai nhin trai', '2.55 giua nhin phai', '3.05 trai nhin ta', '3.1 trai mat vui 0.6', '3.45 phai nhin ta', '3.5 phai mat vui 0.55', '3.75 trai nhin giua', '3.95 phai nhin giua', '4.05 giua mat ngu 0.3', '4.35 giua nhin ta', '4.3 trai mat tron 0.7', '4.3 phai mat tron 0.75', '5.15 trai nhin len', '5.25 phai nhin len', '5.7 trai mat vui 1.3', '5.8 phai mat vui 1.2', '5.4 giua nhin trai', '5.95 giua nhin phai', '6.4 giua nhin ta', '6.5 giua mat vui 1.2', '7.1 trai nhin ta', '7.2 phai nhin ta', '8.2 giua mat vui 0.6'],
      /** Thụt xuống đất tới đâu: 1 là chỉ còn đôi mắt ló lên. */
      thut: (t, k) => len(t, TS.lan + { giua: 0, phai: 0.08, trai: 0.05 }[k], 0.34) * (1 - (k === 'giua' ? nay((t - TS.giua) / 0.5) : nay((t - TS[k]) / 0.42))),
      sua(the, ta, vai) {
        const SAU = { giua: 82, phai: 44, trai: 33 }, run = giu(ta, 3.7, 4.05, 0.12)
        for (const k in SAU) { const p = the[k], z = this.thut(ta, k), len1 = TS[k]; nin(vai[k].m, p, ta, this.D); nang(p, ta); p.dat = 0; p.dy += SAU[k] * z - 2.5 * xung(ta, TS.lan - 0.2, TS.lan + 0.05); p.q -= 0.09 * rung(ta, len1 + 0.12, 17, 5) * (k === 'giua' ? 1.1 : 1); if (k !== 'giua') { p.dy += 1.6 * Math.abs(S((ta - TS.giua) * 17)) * giu(ta, TS.giua + 0.1, TS.giua + 0.6, 0.1); p.q += 0.075 * rung(ta, k === 'trai' ? TS.tuyetT : TS.tuyetP, 18, 6) } }
        the.giua.dx += 0.9 * S(ta * 46) * run; the.giua.dy -= 1.5 * xung(ta, TS.giua + 0.12, TS.giua + 0.75)
      },
      dung(x) {
        const g = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien); let d = ''
          // Đất vụn văng lên mỗi lần một ngọn núi nhô khỏi mặt đất.
          for (const [t0, X, r] of [[TS.trai, 194, 110], [TS.phai, 838, 110], [TS.giua, 512, 150]]) for (let i = 0; i < 6; i++) { const u = (ta - t0 - 0.03 * (i % 3)) / 0.6; if (u > 0 && u < 1) { const s = i % 2 ? 1 : -1; d += cham(f(X + s * (r + (30 + i * 13) * u)), f(858 - (95 + (i % 3) * 38) * S(u * PI) + 26 * u), f(7 + (i % 3) * 3), CO_DAM) } }
          // Đỉnh giữa vọt lên, tuyết trên đầu văng sang hai bên thành hai cái mũ.
          let t = ''; for (const [s, X, Y, t1] of [[-1, 194, 446, TS.tuyetT], [1, 838, 386, TS.tuyetP]]) { const u = (ta - 4.4) / (t1 - 4.4); if (u > 0 && u < 1) t += `<g transform="translate(${f(tron(512 + s * 40, X, u))} ${f(tron(190, Y, u) - 130 * S(u * PI))}) rotate(${f(s * 200 * u)})">${mien(outline([[-34, 6], [-20, -20], [10, -24], [36, -4], [26, 20], [-8, 26]]), TUYET)}</g>` }
          g.innerHTML = `<g transform="translate(0 ${f(190 * (1 - h))})">${d}${mien('M-20 1040V868Q120 842 270 852T560 850T830 852T1044 862V1040Z', CO)}${vach('M110 926h64M372 968h52M640 922h70M868 966h48', '#8faa79', 8)}</g>${t}`
        }
      },
    },
  })

  /* ================= 火: ngọn lửa nhảy múa, to dần ================= */
  const LUA = '#dd4a2a', LUA_CAM = '#f08a35', LUA_VANG = '#f8c955'
  const VIEN_LUA = [[0, 0], [-28, -1], [-47, -15], [-55, -40], [-50, -64], [-46, -94, 0.25], [-32, -76, 0.7], [-23, -98], [-13, -124], [6, -158, 0.2], [13, -128], [24, -106], [31, -82, 0.7], [47, -106, 0.25], [50, -74], [56, -44], [48, -16], [28, -1]]
  /** Viền ngọn lửa ở giây t: gốc đứng yên, càng lên cao càng đưa theo nhịp. k: cỡ của lớp, cao: ngọn vươn thêm. */
  const vienLua = (t, k = 1, pha = 0, cao = 0, lay = 1) => outline(VIEN_LUA.map(([x, y, m], i) => { const h = -y / 158, a = h ** 1.7 * lay; return [(x + a * (15 * S(t * 5.6 - h * 3.1 + pha) + 5 * S(t * 9.3 - h * 5 + pha * 2)) + (m < 0.3 ? 4 * lay * S(t * 7.7 + i) : 0)) * k, (y * (1 + cao * h * h) - (m < 0.3 ? 5 * lay * S(t * 8.9 + i * 2) : 0)) * k, m] }))
  Object.assign(NHAN_VAT, {
    ngonlua: vat('Ngọn lửa', 112, 158, vienLua(0, 1, 0, 0, 0), { x: 13, y: -33, to: 1.7 }, () => [
      { lop: 'than', thu: 0, goc: [0, 0], ve: '', song: (g, t, tho = 1) => { g.innerHTML = `<g transform="translate(0 -3)">${mien(vienLua(t - 0.06, 0.76, 0.3, 0, tho), LUA_CAM)}</g><g transform="translate(0 -5)">${mien(vienLua(t - 0.12, 0.52, 0.7, 0, tho), LUA_VANG)}</g>` } },
    ], { mau: { mau: LUA }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    火: {
      lon: 4.75, dat: 896, D: 8.8, vai: { lua: { ai: 'ngonlua', x: 512 } },
      dien: ['0.8 lua nhin ta', '1.2 lua mat vui 0.7', '2.35 lua nhin trai', '2.8 lua nhin phai', '3.25 lua nhin trai', '3.7 lua nhin phai', '4.2 lua nhin xuong', '4.75 lua nhin ta', '4.75 lua mat tron 0.55', '5.6 lua mat vui 1.7', '7.7 lua nhin ta'],
      /** Cỡ ngọn lửa: mỗi nhịp nhảy một bậc, cuối cùng bùng lên. */
      co: (t) => 0.62 + 0.1 * nay((t - 1.15) / 0.4) + 0.08 * nay((t - 2.95) / 0.4) + 0.07 * nay((t - 3.85) / 0.4) + 0.16 * nay((t - 4.72) / 0.42),
      sua(the, ta) {
        // Nhảy: bật sang trái, sang phải theo nhịp, chân chạm đất thì bẹp xuống.
        const p = the.lua, N = 0.45, a = 2.05, u = (ta - a) / N, i = Math.floor(u), r = u - i, cho = (k) => (k < 0 || k > 4 ? 0 : k % 2 ? 24 : -24)
        p.hien = this.co(ta); if (u > 0 && i < 6) { const w = muot(r); p.dx += tron(cho(i - 1), cho(i), w); p.dy -= 19 * S(r * PI); p.rot += (cho(i) - cho(i - 1)) * 0.24 * S(r * PI); p.bong = 0.7 * S(r * PI); p.q += 0.13 * Math.exp(-r * 7) - 0.05 * S(r * PI) }
        const b = ta - 4.72; p.q += b < 0 ? 0.17 * len(ta, 4.35, 0.32) : 0.1 * Math.exp(-b * 9) * C(b * 15); p.q -= 0.02 * S(ta * 7); const mua = giu(ta, 5.5, 7.9, 0.4); p.rot += 5 * S((ta - 5.5) * 5.2) * mua; p.dx += 5 * S((ta - 5.5) * 5.2) * mua; p.nhinRot *= 0.4
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), m = x.vai.lua.m
        return (ta, the, { hien }) => {
          const p = the.lua, h = kep(hien), lay = muot(ta / 0.8) * muot((this.D - ta) / 0.7), k = this.co(ta); doiThan(m, vienLua(ta, 1, 0, 0.03 * xung(ta, 4.72, 5.3), lay)); let d = ''
          // Quầng sáng ấm, và mỏm lửa đứt khỏi ngọn bay lên rồi tắt.
          const R = (300 + 215 * (k - 0.62) / 0.41) * h * (1 + 0.025 * S(ta * 8)), Y = 900 - 330 * k
          for (const [t0, X, r] of [[1.25, 47, 20], [2.95, -46, 20], [3.85, 47, 22], [4.8, -46, 32], [4.88, 47, 28], [5.9, 47, 22], [6.6, -46, 24], [7.4, 47, 18]]) { const u = (ta - t0) / 0.8; if (u <= 0 || u >= 1) continue; const q = m.raSan(p, [X, -104]), z = 1.7 * r * kep(u / 0.15) * (1 - u) ** 0.6; d += `<g transform="translate(${f(q[0] + X * u * 1.3 + 12 * S(u * 9))} ${f(Math.max(40, q[1] - 140 * u))}) scale(${f(z * 10) / 100})">${mien('M0-16C3-8 10-4 8 5C6 12-6 12-8 5C-10-3-3-8 0-16Z', LUA_CAM)}</g>` }
          s.innerHTML = (h > 0.01 ? cham(512, f(Y), f(R), '#efd9a6') : '') + d
        }
      },
    },
  })

  /* ================= 气: thổi bóng, tuột tay ================= */
  const BONG = [[0, -4.5, 0.3], [9, -6.5, 0.7], [23, -27], [50, -41], [78, -31], [92, -1], [78, 30], [50, 41], [23, 27], [9, 6.5, 0.7], [0, 4.5, 0.3]], XEP = [[6, 21, 0.4], [13, 7, 0.8], [27, -7], [51, -13], [75, -6], [95, 17], [87, 24, 0.7], [70, 11], [50, 6], [31, 11], [16, 25, 0.6]]
  const vienBong = (k) => outline(BONG.map(([x, y, m], i) => [tron(x, XEP[i][0], k), tron(y, XEP[i][1], k), tron(m ?? 1, XEP[i][2] ?? 1, k)]))
  /** phongma a b …: hai má phồng ra theo CANH.气.ma(t). */
  DO_THEM.phongma = () => [{ lop: 'than', thu: 0, goc: [0, -40], vien: 1, ve: '', song: (g, t) => { const k = CANH.气.ma(t); g.innerHTML = k < 0.02 ? '' : E(-21 - 8 * k, -40, 13 * k + 1, 12 * k + 1, M.muc) + E(24 + 7 * k, -40, 13 * k + 1, 12 * k + 1, M.muc) } }]
  Object.assign(NHAN_VAT, {
    bongbay: vat('Quả bóng bay', 92, 82, vienBong(0), { giua: 55, x: 13, y: -3, to: 1.5 }, () => [
      { lop: 'than', thu: 1, goc: [40, -28], ve: vach('M31-20Q37-29 47-31', '#ee9a8c', 5.4), sang: (t) => 1 - len(t, 4.6, 1.2) },
    ], { mau: { mau: M.son } }),
  })
  const TB = tuyen([[520, 640], [640, 420], [776, 570], [776, 380], [776, 200], [540, 175], [420, 270], [290, 370], [420, 560], [600, 520], [800, 470], [860, 250], [690, 200], [560, 150], [450, 110], [386, 190]]), THOI = [1.25, 2.0, 2.75, 3.5], TUOT = 4.5, HET = 7.1
  Object.assign(CANH, {
    气: {
      lon: 3.9, dat: 912, D: 10, vai: { muc: { x: 392, them: ['phongma'] }, bong: { ai: 'bongbay', x: 464, y: 760 } },
      dien: ['0.7 muc nhin phai', '0.8 bong nhin trai', '1.9 bong nhin ta', '2.85 bong mat tron 6', '3.4 bong nhin trai', '4 muc mat vui 0.45', '4.5 muc giatminh', '4.5 muc mat tron 3', '8.05 muc nhin len', '8.6 muc nhin ta', '9.05 muc chop'],
      co: (t) => 0.5 + THOI.reduce((s, a) => s + 0.19 * nay((t - a - 0.18) / 0.4), 0) - 0.02 * len(t, 3.2, 0.3),
      ma: (t) => Math.max(...THOI.map((a) => muot((t - a + 0.12) / 0.14) * (1 - muot((t - a - 0.38) / 0.2)))) + 0,
      quang: (t) => { const u = kep((t - TUOT) / (HET - TUOT)); return 1 - (1 - u) ** 1.25 },
      sua(the, ta, vai) {
        const p = the.muc, b = the.bong, m = vai.bong.m, M1 = vai.muc.m, D = this.D; nin(m, b, ta, D); b.dat = 0; b.k = 0; m.D = vienBong(ta > HET ? 1 : 0) // chảy về chữ từ dáng đã xẹp
        // Hít vào thì người vươn lên, thổi thì chúi tới.
        for (const a of THOI) { p.q -= 0.06 * xung(ta, a - 0.42, a - 0.02); p.q += 0.045 * giu(ta, a - 0.02, a + 0.5, 0.12); p.rot += 5 * giu(ta, a - 0.02, a + 0.45, 0.14) - 3 * xung(ta, a - 0.42, a) }
        const mieng = M1.raSan(p, [22, -37])
        if (ta < TUOT) {
          m.x = mieng[0]; m.y = mieng[1]; b.hien = this.co(ta); b.k = 0.3 * (1 - len(ta, 1.4, 0.7)); b.rot = -24 + 1.5 * S(ta * 3) - 26 * (0.3 * (1 - len(ta, 1.4, 0.7))); b.dau = -b.rot * 0.9
          const g = m.raSan(b, [5, 0]); tayToi(vai, the, 'muc', 'P', [g[0] + 12, g[1] + 14], muot(ta / 0.5), { k: 1.3 })
        } else if (ta < HET) {
          const s = this.quang(ta), q = TB(s), w = muot((ta - TUOT) / 0.18), l = S(ta * 31) * 9 * (1 - s), L = [mieng[0], mieng[1]]
          b.hien = tron(1.24, 0.62, s ** 0.6); b.k = 0.75 * s * s; const g = (Math.atan2(q.ty, q.tx) * 180) / PI; b.rot = tron(-24, g, w) + S(ta * 27) * 9; b.dau = 0; const nua = 48 * m.s * b.hien, r = (b.rot * PI) / 180
          m.x = tron(L[0], q.x - C(r) * nua + q.ty * l, w); m.y = tron(L[1], q.y - S(r) * nua - q.tx * l, w)
        } else {
          // Xẹp lép, rơi phịch xuống đầu mực, vắt ngang như cái khăn.
          const q = TB(1), dinh = M1.raSan(p, [0, -116]), u = kep((ta - HET) / 0.62), y = tron(q.y, dinh[1], u * u), roi = 1 - u, g0 = (Math.atan2(q.ty, q.tx) * 180) / PI
          b.k = tron(0.75, 1, muot(u * 2)); b.hien = tron(0.62, 0.74, u); b.rot = tron(g0 - 360 * Math.round(g0 / 360), 0, muot(u * 1.15)) + 12 * S(u * 9) * roi + p.rot; const s = m.s * b.hien, r = (b.rot * PI) / 180, X = tron(q.x, dinh[0], muot(u)) + 26 * S(u * 7) * roi
          m.x = X - C(r) * 51 * s + S(r) * 6 * s; m.y = y - S(r) * 51 * s - 0 * s; if (ta > HET + 0.3) b.mat = 'ngu'; p.q += 0.12 * rung(ta, HET + 0.6, 17, 5); b.q += 0.2 * rung(ta, HET + 0.62, 17, 5); p.q += 0.05 * giu(ta, 8.75, 9.5, 0.3)
        }
        if (ta >= TUOT && ta < HET) { const X = m.x - M1.x, Y = m.y - 700, d = Math.hypot(X, Y) || 1, w = muot((ta - TUOT) / 0.2); p.gx = tron(1, (X / d) * 1, w); p.gy = tron(0, (Y / d) * 1, w); p.rot += 4 * (X / d) * w }
        const vay = giu(ta, TUOT + 0.1, HET + 0.2, 0.25); if (vay > 0) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * (47 + 5 * S(ta * 13 + s)), -84 + 8 * S(ta * 15 + s * 2)], k: 0.8, dai: 56 }, vay)
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), m = x.vai.bong.m
        return (ta, the, { hien }) => {
          const b = the.bong; doiThan(m, vienBong(b.k)); let d = ''
          if (ta > TUOT && ta < HET + 0.5) {
            // Hơi để lại dọc đường bay: cụm trắng nở ra rồi tan.
            for (let i = 0; i < 22; i++) { const t0 = TUOT + 0.06 + i * 0.115, u = (ta - t0) / 0.75; if (u <= 0 || u >= 1) continue; const q = TB(this.quang(t0)); d += cham(f(q.x - q.tx * 150 * (1 - 0.6 * i / 22) + 16 * S(i * 2.4) * u), f(q.y - q.ty * 150 * (1 - 0.6 * i / 22) + 16 * C(i * 1.7) * u), f((24 - i * 0.5) * (0.6 + 0.7 * u) * kep((1 - u) / 0.45)), M.trang) }
            if (ta < HET) { const k = 1 - 0.6 * this.quang(ta); for (const [a, l, o] of [[-0.42, 74, 0], [0, 112, 1], [0.42, 74, 2]]) { const r = (b.rot * PI) / 180 + PI + a, z = l * k * (0.75 + 0.35 * S(ta * 40 + o * 2)); d += vach(`M${f(m.x + C(r) * 20)} ${f(m.y + S(r) * 20)}L${f(m.x + C(r) * (20 + z))} ${f(m.y + S(r) * (20 + z))}`, M.trang, f(12 * k + 4)) } }
          }
          s.innerHTML = d
        }
      },
    },
  })

  /* ================= 地: mặt đất rộng, mực xúc đất ================= */
  const LD = 4.6
  /** Mảng đất từ mép trên y(x) xuống quá đáy khung. */
  const mangDat = (y, doi = (q) => q) => 'M' + [...Array.from({ length: 58 }, (_, i) => [-60 + i * 20, y(-60 + i * 20)]), [1084, 1084], [-60, 1084]].map((q) => doi(q).map(f).join(' ')).join('L') + 'Z'
  const riengD = ([x, y]) => [(x - 512) / LD, (y - 1024) / LD], bui = (l, m) => l.map(([x, y, r]) => E(x, y, r, r * 0.72, m)).join('')
  const HO = 566, DONG = 800, XUC = [1.95, 4.0], DO = [2.72, 4.77], CUOI = 6.35
  const dayDat = (x, t) => {
    const s = XUC.reduce((a, b, i) => a + (i ? 0.45 : 0.55) * len(t, b, 0.5), 0) * (1 - len(t, 8.7, 0.5)), d = (x - HO) / 84, l = Math.abs(d) < 1 ? C((d * PI) / 2) ** 0.75 : 0
    return 566 + 9 * S(x / 150 + 1) + 74 * s * l + S(x / 46 + t * 24) * 5 * (XUC.reduce((a, b) => a + giu(t, b + 0.1, b + 0.95, 0.2), 0)) * Math.exp(-(((x - 560) / 330) ** 2))
  }
  Object.assign(NHAN_VAT, {
    matdat: vat('Mặt đất', 220, 110, mangDat((x) => dayDat(x, 0), riengD), { giua: 8, x: 17, y: -43, to: 2.1 }, () => [], { mau: { mau: DAT } }),
  })
  Object.assign(CANH, {
    地: {
      lon: LD, dat: 1024, D: 9.4, vai: { dat: { ai: 'matdat', x: 512 }, muc: { x: 292, y: 570, lon: 0.66 } },
      dien: ['0.8 muc nhin xuongphai', '0.95 dat nhin len', '2 dat mat tron 0.25', '2.25 dat mat vui 1.2', '2.7 muc nhin phai', '3.3 muc nhin xuongphai', '4.05 dat mat tron 0.2', '4.25 dat mat vui 1.35', '4.75 muc nhin phai', '5.6 muc nhin ta', '5.7 muc mat vui 0.6', '5.65 dat nhin trenmuc', '6.35 muc mat tron 0.7', '6.3 dat mat vui 1.1', '7.3 muc nhin xuong', '7.45 dat nhin trenmuc', '7.9 muc mat vui 1.1', '7.95 dat mat vui 1', '8.7 dat nhin ta', '8.75 muc nhin ta'],
      /** Xẻng: đầu lưỡi ở đâu, cán ngả bao nhiêu độ. */
      xeng(t) {
        const Q = [[0.9, 470, 560, 70]]; for (const [i, a] of XUC.entries()) { const y = 612 + i * 26; Q.push([a - 0.35, 520, 478, 52], [a - 0.02, 562, y, 52], [a + 0.32, 580, y + 4, 34], [a + 0.62, 596, 452, 14], [DO[i], 640, 408, -8], [DO[i] + 0.45, 540, 500, 40]) } Q.push([5.5, 446, 566, 82], [9, 446, 566, 82]); return moc(Q, t)
      },
      sua(the, ta, vai) {
        const d = the.dat, p = the.muc, m = vai.muc.m; nin(vai.dat.m, d, ta, this.D); d.dat = 0
        const cu = XUC.reduce((a, b) => a + giu(ta, b + 0.12, b + 1, 0.2), 0); d.dx += 1.5 * S(ta * 25) * cu; d.gy += 0
        // Đất hích lại một cái cho mực nảy lên.
        const n = (ta - CUOI) / 0.62, bay = n > 0 && n < 1 ? S(n * PI) : 0; m.y = dayDat(292, ta) + 4; p.dy -= 26 * bay; p.bong = bay; p.dat = 1 - 0.6 * bay; p.q += 0.14 * rung(ta, CUOI + 0.62, 18, 6); p.rot += 7 * S(n * PI * 2) * (bay > 0 ? 1 : 0)
        const [X, Y, A] = this.xeng(ta), g = (A * PI) / 180, tay = (l) => [X - C(g) * l, Y - S(g) * l - 26 * LD * 0.66 * bay], u = muot((ta - 0.45) / 0.4) * muot((this.D - 0.1 - ta) / 0.4)
        for (const a of XUC) { p.rot += 9 * giu(ta, a - 0.12, a + 0.45, 0.16) - 7 * xung(ta, a + 0.35, a + 0.95); p.q += 0.06 * giu(ta, a - 0.05, a + 0.45, 0.15) }
        for (const a of DO) p.rot += 8 * xung(ta, a - 0.12, a + 0.4)
        tayToi(vai, the, 'muc', 'P', tay(128), u, { k: 0.6 }); tayToi(vai, the, 'muc', 'T', tay(214), u, { k: 0.5, dai: 70 }); this.bay = bay
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), t1 = x.el(x.truoc, 'g'), m = x.vai.dat.m, lop = m.gThan, co = el(lop, 'g'); x.vai.muc.m.g.before(t1); const dong = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), Y = (X) => dayDat(X, ta); doiThan(m, mangDat(Y, riengD))
          // Lớp cỏ mỏng trên mặt, khuyết ở chỗ đã xúc.
          const A = [], B = [], mo = len(ta, XUC[0], 0.2) * (1 - len(ta, 8.95, 0.25)); for (let X = -60; X <= 1084; X += 16) { const o = mo * kep((100 - Math.abs(X - HO)) / 18), d = (30 + 7 * S(X / 31)) * (1 - o); A.push([X, Y(X) - 1]); B.unshift([X, Y(X) - 1 + d * h]) }
          co.innerHTML = mien('M' + [...A, ...B].map((q) => riengD(q).map(f).join(' ')).join('L') + 'Z', CO) + `<g transform="scale(${f(1000 / LD) / 1000}) translate(-512 -1024)" opacity="${h}">${bui([[120, 720, 20], [236, 900, 26], [880, 690, 18], [934, 880, 24], [720, 960, 18], [66, 960, 14], [400, 976, 15]], DAT_DAM)}</g>`
          const [X, Z, G] = this.xeng(ta), z = nay((ta - 0.4) / 0.35) * nay((this.D - 0.15 - ta) / 0.3), len1 = this.bay * 26 * LD * 0.66; let d = ''
          const xe = (i) => { const a = XUC[i], b = DO[i]; return ta > a + 0.25 && ta < b ? 1 : 0 }, cuc = `<g transform="translate(34 -20)">${mien(outline([[-40, 14], [-30, -12], [-4, -24], [26, -12], [38, 14], [0, 20]]), DAT_DAM)}</g>`
          const xeng = z < 0.02 ? '' : `<g transform="translate(${f(X)} ${f(Z - len1)}) rotate(${f(G)}) scale(${z.toFixed(3)})">${xe(0) || xe(1) ? cuc : ''}${vach('M-20 0H-248', '#a8703c', 14)}${vach('M-250-24V24', '#7d4f28', 15)}${mien(goc([[-34, -26, 8], [18, -32, 10], [74, 0, 14], [18, 32, 10], [-34, 26, 8]]), '#aab4b6')}${vach('M-30 0H26', '#7f8c90', 6)}</g>`
          // Đống đất bên cạnh cao lên theo từng xẻng.
          const c = 0.62 * nay((ta - DO[0] - 0.4) / 0.35) + 0.38 * nay((ta - DO[1] - 0.4) / 0.35), k = c * h, y0 = Y(DONG); d = k < 0.02 ? '' : mien(outline([[DONG - 104 * k, y0 + 6, 0.4], [DONG - 62 * k, y0 - 62 * k], [DONG - 8, y0 - 116 * k], [DONG + 58 * k, y0 - 66 * k], [DONG + 106 * k, y0 + 6, 0.4]]), DAT_DAM) + bui([[DONG - 26, y0 - 44 * k, 9 * k], [DONG + 30, y0 - 26 * k, 11 * k]], DAT)
          for (const b of DO) { const u = (ta - b) / 0.45; if (u > 0 && u < 1) for (let i = 0; i < 5; i++) { const v = kep(u * 1.12 - i * 0.03); d += cham(f(tron(690, DONG - 34 + i * 17, v)), f(tron(400 - i * 7, y0 - 60, v * v) - 60 * S(v * PI)), f(22 - i * 2.6), DAT_DAM) } }
          s.innerHTML = ''; t1.innerHTML = d; dong.innerHTML = ''; if (!this.gx) this.gx = 1; let gx = x.xe ??= (() => { const g = document.createElementNS(NS, 'g'); const T = x.vai.muc.m; T.gSau.after(g); return g })()
          // Xẻng nằm giữa thân và tay: vẽ trong hệ riêng của mực.
          const M1 = x.vai.muc.m, W = M1.maTran(the.muc), D1 = W[0] * W[3] - W[1] * W[2]; gx.setAttribute('transform', `matrix(${[W[3] / D1, -W[1] / D1, -W[2] / D1, W[0] / D1, (W[2] * W[5] - W[3] * W[4]) / D1, (W[1] * W[4] - W[0] * W[5]) / D1].map((v) => v.toFixed(5)).join(' ')})`); gx.innerHTML = xeng
        }
      },
    },
  })
  NHIN.trenmuc = [-0.55, -0.95]

  /* ================= 洞: hai cái lỗ, một con mực dài ================= */
  const LO1 = [318, 678], LO2 = [706, 678], RX = 122, RY = 42, U1 = 5.72, U2 = 6.5
  /** Chỗ gồ chạy ngầm dưới đất từ lỗ trái sang lỗ phải. */
  const goDat = (t) => { const u = (t - U1) / (U2 - U1); return u <= 0 || u >= 1 ? [0, 0] : [tron(LO1[0], LO2[0], muot(u)), S(u * PI) ** 0.6] }
  const dayDong = (x) => 520 + 12 * S(x / 170 + 0.4)
  Object.assign(NHAN_VAT, { datlo: vat('Mặt đất có lỗ', 220, 120, mangDat(dayDong, riengD), { x: 15, y: -33, to: 1.95 }, () => [], { mau: { mau: DAT } }) })
  Object.assign(CANH, {
    洞: {
      lon: LD, dat: 1024, D: 9.8, vai: { dat: { ai: 'datlo', x: 512 }, muc: { x: 166, y: 552, lon: 0.66 }, dau: { ai: 'muc', x: LO2[0], y: 1000, lon: 0.66, rieng: 1 } },
      dien: ['0.7 muc nhin xuongphai', '0.8 dat nhin trentrai', '1.25 muc nhin phai', '2.35 dat mat tron 0.5', '2.9 dat mat vui 0.7', '3.55 dat nhin trenphai', '3.5 dau nhin ta', '4.1 dau nhin trai', '4.3 dau mat tron 0.9', '4.15 dat nhin trentrai', '5.15 dau nhin ta', '5.15 dau mat vui 0.7', '5.7 dat mat tron 0.25', '5.95 dat mat vui 0.8', '6.75 dat nhin trenphai', '6.6 dau mat tron 0.5', '7.5 muc nhin ta', '7.6 muc vay T 2', '7.7 muc mat vui 1', '7.8 dat mat vui 0.9', '8.9 dat nhin ta'],
      sua(the, ta, vai) {
        const d = the.dat, p = the.muc, q = the.dau, m = vai.muc.m, s = m.s; nin(vai.dat.m, d, ta, this.D); d.dat = 0; const [gX, gz] = goDat(ta); if (gz) { d.gx = kep((gX - 512) / 200, -1, 1); d.gy = -0.7; d.dx += 0.9 * S(ta * 34) * gz }
        // Lấy đà, bật lên, lộn một vòng cắm đầu vào lỗ trái, chỉ còn mấy cái chân ở ngoài.
        const X0 = 166, Y0 = 552, u = kep((ta - 1.95) / 0.62), vao = len(ta, 2.5, 0.42), hut = kep((ta - 5.55) / 0.2)
        if (ta < 7.3) {
          p.q += 0.16 * giu(ta, 1.6, 1.97, 0.2) * (ta < 1.97 ? 1 : 0); if (u > 0) { const Yn = LO1[1] - 20; m.x = tron(X0, LO1[0], muot(u * 0.9 + 0.1 * u)); const co = u < 1 ? tron(Y0, Yn + 8, u) - 210 * S(u * PI) ** 0.9 : Yn + 8; m.y = co + 254 * vao * 1.0 + 170 * hut; p.xoay = 180 * muot((ta - 2.02) / 0.5); p.bong = 1; p.dat = 1 - kep(u * 3); p.q += 0.1 * rung(ta, 2.85, 18, 6) } else { m.x = X0; m.y = Y0 }
          const vay = len(ta, 2.7, 0.3); if (u > 0.5) p.chan = (i, c) => { const k = i - 2, chao = giu(ta, 4.35, 5.4, 0.25); return [k * tron(8.5, 12, vay) + S(ta * 8 + i * 1.9) * 5 * vay * (1 - chao) + S(ta * 12) * 11 * chao, tron(c[1], 14 - Math.abs(k) * 2, vay)] }
          if (u > 0.4) for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [(t === 'T' ? -1 : 1) * 22, -92], k: 0.4 }, len(ta, 2.2, 0.25)); p.hien = ta > 5.8 ? 0 : 1; if (ta > 2.5) { p.mat = null; p.nham = 1.111 }
        } else { m.x = 856; m.y = Y0 }
        // Đầu bên kia: nhô lên, ngó thấy chân mình còn bên này, rụt chân, bật hẳn ra.
        const v = ta - 6.42, w = kep(v / 0.7), lo = nay((ta - 3.3) / 0.5) * 0.8 + 0.2 * nay((ta - 5.15) / 0.3); q.hien = ta > 3.25 && ta < 7.3 ? 1 : 0; const Yl = LO2[1] + 12 + s * tron(124, 32, lo) - 0; vai.dau.m.x = v > 0 ? tron(LO2[0], 856, muot(w)) : LO2[0]; vai.dau.m.y = v > 0 ? tron(Yl, Y0, w) - 190 * S(w * PI) : Yl
        q.dat = v > 0 ? kep((w - 0.7) / 0.3) : 0; q.bong = 1 - kep((w - 0.8) / 0.2); q.q -= 0.13 * giu(ta, 4.2, 5.4, 0.4); q.q += 0.14 * giu(ta, 5.42, 5.62, 0.1) - 0.12 * giu(ta, 5.62, 5.95, 0.12); q.rot += 4 * S(ta * 26) * giu(ta, 5.85, 6.42, 0.1); if (v > 0.7) q.q += 0.15 * rung(ta, 7.12, 18, 6)
        for (const [t, k] of [['T', -1], ['P', 1]]) if (v < 0.2) q.tay[t] = phaTay(q.tay[t], { c: [k * 40, -33 + 2 * S(ta * 2)], k: 1.1, dai: 46 }, giu(ta, 3.5, 6.55, 0.25)); if (v > 0) q.chan = null
        if (ta >= 7.3) p.q += 0.15 * rung(ta, 7.12, 18, 6)
      },
      dung(x) {
        const m = x.vai.dat.m, co = el(m.gThan, 'g'), vung = ([X, Y]) => `M-80-400H1104V${Y}H${X + RX}A${RX} ${RY} 0 0 1 ${X - RX} ${Y}H-80Z`, c1 = khuat(x, 'muc', vung(LO1)); khuat(x, 'dau', vung(LO2))
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay(hien), [gX, gz] = goDat(ta); c1.setAttribute('d', ta > 1.95 && ta < 7.3 ? vung(LO1) : 'M-80-400H1104V1100H-80Z')
          const A = [], B = []; for (let X = -60; X <= 1084; X += 16) { A.push([X, dayDong(X) - 1]); B.unshift([X, dayDong(X) - 1 + (96 + 9 * S(X / 37)) * h]) }
          const lo = ([X, Y], r) => E(X, Y, (RX + 20) * z * r, (RY + 13) * z * r, '#b98a5f') + E(X, Y, RX * z * r, RY * z * r, '#4a3123')
          const n1 = 1 + 0.1 * rung(ta, 2.55, 20, 6) + 0.12 * rung(ta, 5.6, 20, 6), n2 = 1 + 0.1 * rung(ta, 3.35, 20, 6) + 0.14 * rung(ta, 6.45, 20, 6)
          const go = gz ? mien(outline([[gX - 128, 706, 0.8], [gX - 66, 706 - 48 * gz], [gX, 706 - 92 * gz], [gX + 66, 706 - 48 * gz], [gX + 128, 706, 0.8], [gX, 730]]), '#ad7c52') + vach(`M${f(gX - 30)} ${f(706 - 58 * gz)}Q${f(gX)} ${f(706 - 78 * gz)} ${f(gX + 30)} ${f(706 - 58 * gz)}`, '#c39768', 7) : ''
          co.innerHTML = mien('M' + [...A, ...B].map((q) => riengD(q).map(f).join(' ')).join('L') + 'Z', CO) + `<g transform="scale(${f(1000 / LD) / 1000}) translate(-512 -1024)">${h > 0.02 ? `<g opacity="${h}">${bui([[96, 800, 19], [214, 936, 24], [880, 800, 18], [800, 950, 24], [946, 926, 15], [420, 980, 14]], DAT_DAM)}</g>` : ''}${go}${lo(LO1, n1)}${lo(LO2, n2)}</g>`
        }
      },
    },
  })
  NHIN.trentrai = [-0.75, -0.75]

  /* ================= 电: cục pin thắp bóng đèn ================= */
  const DEN_TAT = '#cfc8b8', DEN_SANG = '#f7cf5e', PX = 226, PY = 872, DX = 740, DY = 806, LP = 4.7
  const T_DAY = tuyen([[PX, PY - 92 * LP], [PX, 250], [430, 220], [490, 430], [545, 625], [500, 838], [664, 838]]), CHAY = 2.35, TOI = 3.2
  const TIA = 'M6-50L-26 6H-4L-10 50L28-12H5L18-50Z'
  Object.assign(NHAN_VAT, {
    cucpin: vat('Cục pin', 52, 92, goc([[-25, -82, 7], [-10, -82, 1], [-10, -92, 4], [10, -92, 4], [10, -82, 1], [25, -82, 7], [25, 0, 7], [-25, 0, 7]]), { x: 11, y: -30, to: 1.6 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -90], ve: mien('M-40-84H40V-52.500Q0-49-40-52.500Z', M.nghe) + mien('M-14-96H14V-82H-14Z', M.bac) },
      { lop: 'than', thu: 1, goc: [0, -67], ve: vach('M0-74V-60M-7-67H7', M.trang, 4) },
      { lop: 'than', thu: 0, goc: [-18, -40], ve: vach('M-18.500-44V-12', '#5e6c75', 3.4) },
    ], { mau: { mau: '#3f4c55' } }),
  })
  Object.assign(CANH, {
    电: {
      lon: LP, dat: PY, D: 8.8, vai: { den: { ai: 'bongden', x: DX, y: DY, lon: 1.1, mau: DEN_TAT }, pin: { ai: 'cucpin', x: PX } },
      dien: ['0.75 pin nhin phai', '1.2 pin nhin ta', '1.6 pin mat ngu 0.75', '2.35 pin mat tron 0.45', '2.4 pin nhin len', '2.85 pin nhin phai', '3.45 pin mat vui 0.9', '3.25 den mat tron 0.5', '3.8 den nhin trai', '4.1 den mat vui 1', '5 den nhin ta', '5.1 pin nhin ta', '5.7 pin nhin phai', '5.75 den nhin trai', '6.1 pin mat vui 1.2', '6.2 den mat vui 1.2', '7.7 pin nhin ta', '7.7 den nhin ta'],
      sua(the, ta, vai) {
        const p = the.pin, d = the.den; nin(vai.pin.m, p, ta, this.D, 0.5); nin(vai.den.m, d, ta, this.D, 0.5); d.dat = 0; p.gx *= 0.5
        const ep = giu(ta, 1.6, 2.36, 0.25) * (ta < 2.36 ? 1 : 0); p.q += 0.11 * ep - 0.1 * xung(ta, 2.36, 2.7) + 0.06 * rung(ta, 2.7, 18, 6); p.dx += 0.8 * S(ta * 44) * ep; p.dy -= 5 * xung(ta, 2.36, 2.7)
        if (ta > 0.2 && ta < TOI) d.mat = 'ngu'; d.q += 0.13 * rung(ta, TOI, 16, 4.5); d.rot += 2.5 * S((ta - 6) * 6) * giu(ta, 6, 7.4, 0.3); p.rot += 2.5 * S((ta - 6) * 6 + 0.4) * giu(ta, 6, 7.4, 0.3)
      },
      /** Tia điện chạy tới quãng nào của dây. */
      o: (t) => { const u = kep((t - CHAY) / (TOI - CHAY)); return 0.35 * u + 0.65 * u * u },
      dung(x) {
        const s = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g'), m = x.vai.den.m
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay(hien), sang = nay((ta - TOI) / 0.35) * h, L1 = kep(sang), pq = x.vai.pin.m.raSan(the.pin, [0, -90])
          m.g.style.setProperty('--muc', L1 > 0 ? `color-mix(in srgb, ${DEN_SANG} ${Math.round(L1 * 100)}%, ${DEN_TAT})` : DEN_TAT)
          // Quầng sáng và các tia quanh bóng đèn.
          const cx = DX, cy = DY - 58 * LP * 1.1; let q = sang > 0.01 ? cham(cx, f(cy), f(228 * sang * (1 + 0.02 * S(ta * 7))), '#f3e0a4') : ''
          for (let i = 0; i < 12; i++) { const a = (i * 30 + 15) * PI / 180, k = sang * (0.8 + 0.2 * S(ta * 6 + (i % 2) * PI)); if (C(a) < -0.75 || k < 0.02) continue; const r0 = 196, r1 = 196 + 48 * k; q += vach(`M${f(cx + S(a) * r0)} ${f(cy - C(a) * r0)}L${f(cx + S(a) * r1)} ${f(cy - C(a) * r1)}`, '#f2b632', 11) }
          let d = 'M'; const n = Math.max(2, Math.round(46 * h)); for (let i = 0; i <= n; i++) { const u = i / 46, k = T_DAY(u), w = Math.exp(-(((u - this.o(ta)) / 0.07) ** 2)) * 13 * S(ta * 40) * (ta > CHAY && ta < TOI ? 1 : 0); d += `${i ? 'L' : ''}${f(k.x + k.ty * w + (pq[0] - PX) * (1 - u))} ${f(k.y - k.tx * w + (pq[1] - T_DAY(0).y) * (1 - u) ** 3)}` }
          s.innerHTML = `${q}<g opacity="${h}">${vach('M300 862C380 906 560 912 700 866', '#6b665d', 11)}</g>${h > 0.02 ? vach(d, M.muc, 13) : ''}<g transform="translate(${DX} ${PY}) scale(${z.toFixed(3)})">${E(0, 4, 150, 15, 'var(--bong)')}${hop(-104, -46, 104, 2, 12, '#a8703c')}${hop(-58, -72, 58, -40, 8, '#6b665d')}</g>`
          // Một tia lớn mở đường, sau đó từng hạt điện nối nhau chạy đều.
          let e = ''; const o = this.o(ta); if (ta > CHAY && ta < TOI) { let v = 'M'; for (let i = 0; i <= 12; i++) { const u = kep(o - 0.2 + i * 0.2 / 12), k = T_DAY(u), w = (i % 2 ? 1 : -1) * 13 * (i / 12); v += `${i ? 'L' : ''}${f(k.x + k.ty * w)} ${f(k.y - k.tx * w)}` } const k = T_DAY(o); e = vach(v, '#f2b632', 10) + `<g transform="translate(${f(k.x)} ${f(k.y)}) rotate(${f(10 * S(ta * 30))}) scale(1.55)">${mien(TIA, '#f8c62f', `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"`)}</g>` }
          for (let i = 0; i < 16 && L1 > 0; i++) { const u = (ta - TOI - 0.25 - i * 0.42) * 0.62; if (u <= 0 || u >= 1) continue; const k = T_DAY(u), g = kep(u / 0.06) * kep((1 - u) / 0.06) * h; e += `<g transform="translate(${f(k.x)} ${f(k.y)}) scale(${f(88 * g) / 100})">${mien(TIA, '#f8c62f', `stroke="${GIAY}" stroke-width="9" stroke-linejoin="round" paint-order="stroke"`)}</g>` }
          t.innerHTML = e
        }
      },
    },
  })

  /* ================= 汽: ấm nước sôi ================= */
  const AM = M.ngoc, AM_DAM = '#2b655e', LA = 4.3, AX = 334, AY = 886
  const NHAY = [[2.3, 5], [2.56, 6], [2.82, 5], [3.08, 8], [3.36, 6], [3.62, 9], [3.92, 6], [4.18, 8], [4.62, 27], [5.62, 9], [5.9, 7], [6.16, 9], [6.44, 6], [6.7, 8], [6.98, 5]]
  /** Nắp ấm: cao bao nhiêu, nghiêng bao nhiêu ở giây t. */
  const nap = (t) => { for (const [i, [a, h]] of NHAY.entries()) { const d = h > 20 ? 0.86 : 0.22, u = (t - a) / d; if (u > 0 && u < 1) return [S(u * PI) * h, (i % 2 ? 1 : -1) * S(u * PI) * (h > 20 ? 20 : 9)] } return [0, 0] }
  const phun = (t) => 0.16 * len(t, 0.4, 0.6) + 0.3 * len(t, 1.5, 0.7) + 0.24 * len(t, 2.4, 0.8) + 0.42 * giu(t, 4.3, 5.5, 0.3)
  Object.assign(NHAN_VAT, {
    amnuoc: vat('Ấm nước', 160, 140, outline([[-46, 0, 0.5], [-60, -14], [-62, -36], [-52, -60], [-32, -74], [-20, -77, 0.5], [20, -77, 0.5], [34, -73], [50, -60, 0.6], [62, -62, 0.6], [80, -84, 0.5], [90, -93, 0.4], [103, -82, 0.4], [92, -66], [78, -38], [62, -22, 0.8], [46, 0, 0.5], [0, 1.5]]), { x: 15, y: -36, to: 1.75 }, () => [
      { lop: 'sau', thu: 0, goc: [0, -70], ve: vach('M-46-62C-58-150 58-150 46-62', AM_DAM, 9) + vach('M-22-126Q0-131 22-126', '#a8703c', 13) },
      { lop: 'ao', thu: 0, goc: [0, 0], ve: mien('M-80-9Q0-4 80-9V8H-80Z', AM_DAM) + mien(outline([[78, -96], [112, -80], [104, -68], [74, -86]]), AM_DAM) },
      { lop: 'than', thu: 1, goc: [-40, -50], ve: vach('M-50-40Q-48-54-36-63', '#6faaa1', 5.4) },
      { lop: 'than', thu: 2, goc: [0, -77], ve: `<g>${mien(outline([[-28, -75, 0.4], [-20, -87], [0, -92], [20, -87], [28, -75, 0.4], [0, -72]]), AM_DAM)}${cham(0, -96, 6.5, M.nghe)}</g>`, song: (g, t) => { const [y, r] = nap(t); g.firstChild.setAttribute('transform', `translate(0 ${f(-y)}) rotate(${f(r)} 0 -80)`) } },
    ], { mau: { mau: AM } }),
  })
  Object.assign(CANH, {
    汽: {
      lon: LA, dat: AY, D: 9, vai: { am: { ai: 'amnuoc', x: AX } },
      dien: ['0.8 am nhin voi', '1.3 am nhin ta', '2.05 am nhin len', '2.7 am nhin ta', '3.1 am mat tron 1.05', '4.15 am mat ngu 0.45', '4.62 am mat tron 0.5', '4.7 am nhin len', '5.5 am mat ngu 0.25', '5.8 am nhin voi', '6.3 am mat vui 1.1', '7.7 am nhin ta'],
      sua(the, ta, vai) {
        const p = the.am, k = phun(ta), soi = giu(ta, 1.7, 7.4, 0.6); nin(vai.am.m, p, ta, this.D); p.dx += 0.55 * S(ta * 43) * soi * (0.5 + k); p.rot += 0.6 * S(ta * 29) * soi
        for (const [a, h] of NHAY) if (h < 20) p.q += 0.018 * rung(ta, a + 0.22, 26, 12); p.q += 0.08 * giu(ta, 4.2, 4.64, 0.2) * (ta < 4.64 ? 1 : 0) - 0.07 * xung(ta, 4.62, 5.1) + 0.09 * rung(ta, 5.48, 20, 6)
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), m = x.vai.am.m
        return (ta, the, { hien }) => {
          const p = the.am, [X, Y] = m.raSan(p, [98, -90]), D = this.D; let d = '', e = ''
          // Hơi: từng cụm sinh ra ở miệng vòi, vừa bay chéo lên vừa phồng to rồi tan.
          const n0 = Math.floor(ta / 0.085); for (let i = n0 - 17; i <= n0; i++) { const t0 = i * 0.085; if (t0 < 0.45) continue; const u = (ta - t0) / 1.45, g = phun(t0) * kep((D - 0.35 - ta) / 0.35); if (u <= 0 || u >= 1 || g < 0.02) continue; const v = 1 - (1 - u) ** 1.7, r = (13 + 82 * v) * (0.5 + 0.55 * g) * kep((1 - u) / 0.3), a = i * 2.39
            d += cham(f(X + 26 + (122 * v + 26 * S(a) * v) * (0.6 + 0.45 * g)), f(Y - 16 - (385 * v ** 1.15 + 20 * C(a) * v) * (0.55 + 0.5 * g)), f(r), M.trang); if (i % 5 === 0 && u > 0.25) e += vach(`M${f(X + 26 + 122 * v * (0.6 + 0.45 * g) - r * 0.5)} ${f(Y - 16 - 385 * v ** 1.15 * (0.55 + 0.5 * g))}q${f(r * 0.45)} ${f(-r * 0.6)} ${f(r * 0.95)} ${f(-r * 0.05)}`, '#ddd5c4', f(7 * kep((1 - u) / 0.4))) }
          const g = phun(ta) * kep((D - 0.35 - ta) / 0.35); if (g > 0.05) d += mien(`M${f(X - 12)} ${f(Y + 4)}L${f(X + 18 + 60 * g)} ${f(Y - 70 - 130 * g)}L${f(X + 78 + 50 * g)} ${f(Y - 40 - 90 * g)}L${f(X + 14)} ${f(Y + 18)}Z`, M.trang)
          // Hơi lọt qua kẽ nắp khi nắp bật lên.
          for (const [a, h] of NHAY) for (const o of [-1, 1]) { const u = (ta - a - 0.03) / (h > 20 ? 0.9 : 0.5); if (u > 0 && u < 1) { const q = m.raSan(p, [o * 24, -80]); d += cham(f(q[0] + o * (24 + (h > 20 ? 96 : 46) * u)), f(q[1] - (h > 20 ? 130 : 46) * u), f((h > 20 ? 34 : 15) * S(u * PI)), M.trang) } }
          s.innerHTML = d + e
        }
      },
    },
  })
  NHAN_VAT.amnuoc.than.w = 1.6
  NHIN.voi = [0.8, -0.6]

  /* ================= 烟: cột khói từ đống lửa vừa tắt ================= */
  const KHOI = '#98928a', KX = 664, KY = 822, LK = 4.6
  /** Trục cột khói: u từ 0 (gốc) tới 1 (đỉnh). n: ngả sang bên bao nhiêu, cao: cột cao bao nhiêu, w: mức cuộn. */
  const trucKhoi = (u, t, n, cao, w) => [KX + n * u ** 1.6 + w * 34 * u * S(u * 5.2 - t * 1.7), KY - cao * u + Math.max(0, -n) * 0.32 * u * u]
  const beKhoi = (u) => (22 + 132 * muot(u * 1.25) ** 0.9) * Math.sqrt(Math.max(0, 1 - Math.max(0, (u - 0.72) / 0.28) ** 2.4))
  const vienKhoi = (t, n, cao, w) => { const A = [], B = [], N = 30; for (let i = 0; i <= N; i++) { const u = 1 - (1 - i / N) ** 1.35, [x, y] = trucKhoi(u, t, n, cao, w), r = beKhoi(u), m = 0.15 * kep(u * 4); A.push([x - r * (1 + m * S(u * 21 - t * 3.3)), y]); B.unshift([x + r * (1 + m * S(u * 21 - t * 3.3 + 2.4)), y]) } return 'M' + [...A, ...B].map((q) => ve([q], KX, KY, LK)[0].slice(0, 2).map(f).join(' ')).join('L') + 'Z' }
  const nga = (t) => moc([[0.9, 0], [1.95, -330], [2.85, -310], [3.45, 70], [4.1, 50], [4.95, -320], [5.6, -300], [6.2, 90], [7.6, 40], [8.6, 0]], t), caoK = (t) => 380 + 290 * len(t, 0.35, 1.3) - 290 * len(t, 8.6, 0.7), HO1 = [2.05, 2.5, 5.0, 5.35]
  Object.assign(NHAN_VAT, { cotkhoi: vat('Cột khói', 66, 146, vienKhoi(0, 0, 380, 1), { x: 14, y: -58, to: 1.75 }, () => [], { mau: { mau: KHOI } }) })
  Object.assign(CANH, {
    烟: {
      lon: LK, dat: KY, D: 9.4, vai: { muc: { x: 206, y: 890, lon: 0.76 }, khoi: { ai: 'cotkhoi', x: KX } },
      dien: ['0.7 muc nhin khoi', '1 khoi nhin ta', '1.6 khoi nhin muc', '3 khoi mat tron 0.6', '2.75 muc nhin phai', '3.7 khoi nhin ta', '4.0 muc nhin ta', '4.4 khoi nhin muc', '4.75 muc nhin phai', '5.1 khoi mat vui 0.7', '5.75 khoi mat tron 0.5', '6.5 khoi nhin len', '6.9 muc nhin ta', '7.2 khoi nhin muc', '7.3 khoi mat vui 0.9', '7.4 muc nhin khoi', '8.4 muc nhin ta', '8.4 khoi nhin ta'],
      sua(the, ta, vai) {
        const k = the.khoi, p = the.muc; nin(vai.khoi.m, k, ta, this.D); k.dat = 0; const w = 1, c = trucKhoi(0.74, ta, nga(ta)[0], caoK(ta), w); k.gx += (c[0] - KX) / LK / 6.8; k.gy += ((c[1] - KY) / LK + 58) / 6.4
        // Ho: gập người từng cơn. Phẩy: tay quạt trước mặt.
        for (const a of HO1) { p.q += 0.13 * xung(ta, a, a + 0.26) - 0.05 * xung(ta, a - 0.14, a); p.rot += 9 * xung(ta, a, a + 0.32) - 4 * xung(ta, a - 0.16, a); if (ta > a - 0.02 && ta < a + 0.36) p.mat = 'ngu' }
        const v = giu(ta, 2.75, 4.0, 0.2) + giu(ta, 5.55, 6.75, 0.2); if (v > 0) { const o = S(ta * 17); p.tay.P = phaTay(p.tay.P, { c: [52 + 13 * o, -78 + 5 * C(ta * 34)], k: 0.8, dai: 60, tre: 5 * C(ta * 17) }, v); p.rot += 2 * o * v - 3 * v }
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g'), m = x.vai.khoi.m, xoay = el(m.gThan, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), n = nga(ta)[0], cao = caoK(ta); doiThan(m, vienKhoi(ta, n, cao, 1)); let d = '', e = ''
          // Mấy nét cuộn trôi dần lên theo cột khói.
          for (let i = 0; i < 4; i++) { const u = vong(ta * 0.13 + i / 4, 1), z = kep((u - 0.12) / 0.12) * kep((0.93 - u) / 0.1) * h, r = beKhoi(u) * 0.42, [X, Y] = trucKhoi(u, ta, n, cao, 1), sd = i % 2 ? 1 : -1; if (z < 0.03 || (u > 0.58 && u < 0.88)) continue; d += `<path d="M${f(X - sd * r)} ${f(Y + r * 0.5)}q${f(sd * r * 0.2)} ${f(-r * 1.3)} ${f(sd * r * 1.3)} ${f(-r * 1.1)}q${f(sd * r * 0.9)} ${f(r * 0.4)} ${f(sd * r * 0.2)} ${f(r * 0.9)}" fill="none" stroke="#b9b3a9" stroke-width="${f(9 * z)}" stroke-linecap="round"/>` }
          xoay.innerHTML = `<g transform="scale(${f(1000 / LK) / 1000}) translate(${-KX} ${-KY})">${d}</g>`
          for (let i = 0; i < 3; i++) { const u = vong(ta * 0.42 + i / 3, 1), [X, Y] = trucKhoi(1, ta, n, cao, 1); e += cham(f(X + 90 * S(i * 2.4 + 0.6) + 20 * S(u * 5)), f(Math.max(60, Y + 40 - 110 * u)), f(30 * S(u * PI) * h * kep((cao - 480) / 100)), KHOI, 'opacity="0.7"') }
          for (const a of HO1) { const u = (ta - a - 0.06) / 0.6; if (u > 0 && u < 1) { const q = x.vai.muc.m.raSan(the.muc, [30, -38]); for (const o of [0, 1]) e += cham(f(q[0] + 16 + (70 + 40 * o) * u), f(q[1] + 6 - 34 * u * o + 10 * u), f((30 - 9 * o) * S(kep(u * 1.1) * PI)), M.trang) } }
          s.innerHTML = e
          // Củi cháy dở: ngọn lửa cuối cùng lụi đi, than hồng còn âm ỉ.
          const l = (1 - len(ta, 0.75, 0.55)) * h, am = 0.55 + 0.45 * S(ta * 2.6), khuc = (X, Y, g, dai) => `<g transform="translate(${X} ${Y}) rotate(${g})">${hop(-dai, -21, dai, 21, 18, '#4a3d35')}${E(dai - 6, 0, 13, 20, '#7b6a5c')}${vach(`M${-dai + 26}-4H${-dai + 70}M${-10} 6H${40}`, '#33291f', 5)}</g>`
          t.innerHTML = h < 0.01 ? '' : `<g transform="translate(${KX} 890) scale(${nay(hien).toFixed(3)}) translate(${-KX} -890)">${E(KX, 890, 190, 20, '#bcb09a')}${l > 0.02 ? `<g transform="translate(${KX} 848) scale(${f(110 * l) / 100})">${mien(vienLua(ta), LUA)}${mien(vienLua(ta - 0.1, 0.6), LUA_CAM)}</g>` : ''}${khuc(KX - 46, 852, 17, 118)}${khuc(KX + 44, 850, -19, 118)}${khuc(KX, 872, 2, 128)}${[[-70, 868, 10], [-12, 872, 12], [46, 866, 9], [84, 872, 7]].map(([a, b, r], i) => E(KX + a, b, r * 1.5, r * 0.7, LUA_CAM, `opacity="${f((0.35 + 0.6 * kep(am + 0.3 * S(i * 2))) * 10) / 10}"`)).join('')}</g>`
        }
      },
    },
  })

  /* ================= 土: đống đất và con giun ================= */
  const LT = 4.8, TX = 512, TY = 896, GIUN = '#e39a90', GIUN_DAM = '#cf7d74'
  Object.assign(NHAN_VAT, {
    dongdat: vat('Đống đất', 164, 92, outline([[-84, 0, 0.4], [-73, -20], [-55, -46], [-36, -74], [-10, -91], [12, -91], [34, -78], [54, -52], [72, -24], [86, 0, 0.4], [40, 3], [0, 1.5], [-40, 3]]), { x: 17, y: -40, to: 2.05 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -20], ve: mien(outline([[-100, -16], [-60, -20], [-22, -10], [20, -17], [62, -12], [100, -22], [100, 10], [-100, 10]]), DAT_DAM) },
      { lop: 'than', thu: 1, goc: [0, -40], ve: bui([[-46, -36, 5], [48, -40, 5.5], [-18, -70, 4.5], [30, -64, 4], [-60, -10, 4]], DAT_DAM) + bui([[-34, -57, 3], [58, -24, 3.4], [8, -80, 3], [22, -6, 4]], '#bb8a5f') },
    ], { mau: { mau: DAT } }),
  })
  const CHUI = 1.55, dinhDat = TY - 91 * LT
  Object.assign(CANH, {
    土: {
      lon: LT, dat: TY, D: 9, vai: { dat: { ai: 'dongdat', x: TX } },
      dien: ['0.7 dat nhin ta', '1.15 dat mat tron 0.5', '1.75 dat nhin len', '2.9 dat mat vui 0.8', '4.4 dat nhin lentrai', '5.1 dat nhin len', '5.4 dat mat vui 1.3', '7.1 dat nhin ta', '7.3 dat mat vui 0.9'],
      /** Giun: ló ra bao nhiêu, ngả sang bên bao nhiêu. */
      giun(t) {
        const l = 60 * nay((t - CHUI) / 0.35) + 205 * nay((t - 2.25) / 0.5) - 265 * len(t, 8.1, 0.4), chao = giu(t, 2.95, 4.35, 0.25) + giu(t, 5.45, 7.2, 0.25)
        return [l, 66 * S((t - 2.95) * 8.2) * chao - 128 * giu(t, 4.45, 5.4, 0.35)]
      },
      sua(the, ta, vai) { const p = the.dat; nin(vai.dat.m, p, ta, this.D); p.dx += 0.8 * S(ta * 40) * giu(ta, 1.1, CHUI, 0.12); p.q += 0.05 * rung(ta, CHUI, 18, 5) + 0.05 * rung(ta, 2.3, 18, 5); p.rot += 1.4 * S((ta - 5.45) * 8.2) * giu(ta, 5.6, 7, 0.3) },
      dung(x) {
        const s = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const [l, n] = this.giun(ta), h = kep(hien), Y0 = dinhDat + 70, P = [], N = 16, o = (u) => [TX + n * u ** 1.8 + 9 * S(u * 6 + ta * 3) * u * (1 - u) * 2, Y0 - (70 + l) * u + Math.abs(n) * 0.28 * u ** 3]
          for (let i = 0; i <= N; i++) P.push(o(i / N)); const dg = 'M' + P.map((q) => q.map(f).join(' ')).join('L'), E1 = P[N], E0 = P[N - 3], g = Math.atan2(E1[0] - E0[0], E0[1] - E1[1]); let d = ''
          if (l > 2) {
            d = vach(dg, GIUN, 86)
            for (const y of [84, 112, 142, 172, 202]) { const u = 1 - y / (70 + l); if (u < 0.12) continue; const a = o(u), b = o(u + 0.04), r = Math.atan2(b[0] - a[0], a[1] - b[1]); d += `<g transform="translate(${f(a[0])} ${f(a[1])}) rotate(${f((r * 180) / PI)})">${vach('M-30 3Q0 12 30 3', GIUN_DAM, 6)}</g>` }
            const nham = ta < 2.2 ? 0.12 : 1 - 0.9 * Math.max(xung(ta, 3.4, 3.56), xung(ta, 5.05, 5.2), xung(ta, 7.4, 7.55)), vui = giu(ta, 3, 4.2, 0.01) + giu(ta, 5.6, 7.1, 0.01) > 0.5, nh = -8 * giu(ta, 2.45, 2.75, 0.1) + 8 * giu(ta, 2.72, 2.95, 0.08)
            d += `<g transform="translate(${f(E1[0])} ${f(E1[1])}) rotate(${f((g * 180) / PI)}) translate(${f(nh)} ${f(6 + 8 * giu(ta, 4.55, 5.4, 0.2))})">${[-18, 18].map((X) => (vui ? vach(`M${X - 10} 4Q${X}-10 ${X + 10} 4`, M.muc, 7) : `<ellipse cx="${X}" cy="0" rx="9.5" ry="${f(9.5 * nham)}" fill="${M.muc}"/>`)).join('')}</g>`
            // Cục đất đội trên đầu, cúi xuống thì lăn mất.
            if (ta < 4.75) d += `<g transform="translate(${f(E1[0])} ${f(E1[1])}) rotate(${f((g * 180) / PI)}) translate(0 -47) scale(1.35)">${mien(outline([[-30, 8], [-22, -12], [2, -20], [24, -10], [31, 8], [0, 13]]), DAT_DAM)}</g>`
          }
          s.innerHTML = d; let e = ''; const r = ta - 4.75
          if (r > 0 && r < 1.35) { const u = r / 1.35, X = tron(TX - 150, 96, u), nY = (v) => Math.abs(S(v * PI * 2.5)) * 60 * (1 - v), Y = u < 0.12 ? tron(dinhDat - 60, dinhDat + 60, u / 0.12) : tron(dinhDat + 60, TY - 14, ((u - 0.12) / 0.88) ** 0.9) - nY((u - 0.12) / 0.88); e += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(-560 * u)}) scale(${f(135 * kep((1 - u) / 0.12)) / 100})">${mien(outline([[-28, 8], [-22, -14], [2, -21], [24, -12], [30, 8], [0, 18]]), DAT_DAM)}</g>` }
          // Miệng lỗ trên đỉnh đùn đất ra.
          const z = nay((ta - CHUI + 0.05) / 0.3) * h; if (z > 0.02) e += [[-56, 8, 27], [-20, 15, 25], [18, 16, 28], [54, 7, 24]].map(([a, b, q], i) => E(TX + a, dinhDat + 6 + b, q * z, q * 0.7 * z, i % 2 ? DAT : DAT_DAM)).join('')
          for (const a of [CHUI, 2.27]) for (let i = 0; i < 6; i++) { const u = (ta - a - 0.02 * i) / 0.65; if (u > 0 && u < 1) e += cham(f(TX + (i - 2.5) * 62 * u), f(dinhDat - (110 - Math.abs(i - 2.5) * 18) * S(u * PI) + 70 * u * u), f((11 - (i % 3) * 2) * kep((1 - u) / 0.2)), DAT_DAM) }
          t.innerHTML = e
        }
      },
    },
  })
  NHIN.lentrai = [-0.7, -0.9]

  /* ================= 陆: đất liền hiện ra ở chân trời ================= */
  const LB = 3.05, CX_T = 506, CAP = 5.75, NHAY_LEN = [6.35, 7.0]
  /** Mặt nước lượn sóng phủ từ y xuống đáy khung, trôi sang trái theo quãng q. */
  const matNuoc = (y, a, q, buoc, m, pha = 0) => { let d = 'M-20 1044'; for (let X = -20; X <= 1050; X += 25) d += `L${X} ${f(y + a * S(((X + q) / buoc) * 2 * PI + pha))}`; return mien(d + 'L1050 1044Z', m) }
  /** ongnhom a b: ống nhòm áp lên mắt từ giây a tới giây b, mắt to ra trong hai tròng kính. */
  DO_THEM.ongnhom = (k, a, b) => [{ lop: 'mat', thu: 0, goc: [0, -52], theo: 1, vien: 1, ve: `<g>${hop(-8, -58, 8, -46, 2, '#5b666d')}${doi(() => cham(15, -52, 15.5, '#3f4c55') + cham(15, -52, 11.8, '#cfe4ea'))}${doi(() => cham(15, -52, 6.6, M.muc) + cham(17.4, -54.6, 2, M.trang))}</g>`, song: (g, t) => { const z = Math.min(nay((t - a) / 0.35), 1 - muot((t - b) / 0.13)), [x, y] = [S(t * 1.7) * 1.6, 0]; g.firstChild.setAttribute('transform', `translate(${f(x)} ${f(-34 * (1 - z) - y)}) translate(0 -52) scale(${Math.max(0.001, z).toFixed(3)}) translate(0 52)`) } }]
  Object.assign(NHAN_VAT, {
    datlien: vat('Đất liền', 230, 94, outline([[-116, 0, 0.4], [-108, -24], [-98, -58, 0.7], [-84, -74], [-50, -80], [0, -86], [50, -90], [118, -88, 0.5], [122, 0, 0.4]]), { giua: -32, x: 15, y: -44, to: 1.9 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -60], ve: mien('M-130-100H130V-66Q112-60 96-67T64-66T32-63T0-62T-32-58T-62-56T-88-52Q-104-50-130-56Z', CO) },
      { lop: 'ao', thu: 0, goc: [0, 0], ve: '<path d="M-130-110H130V10H-130Z" fill="#e8301f"/>', sang: nhapDo(0.95, 5.35) },
      // Mép nước ôm chân đất, để đất nằm trong biển chứ không trôi lơ lửng. Màu theo lớp nước đang tới.
      { lop: 'truoc', thu: 0, goc: [0, 0], san: 1, ve: '<path/>', song: (g, t) => { const u = CANH.陆.gan(t); let d = 'M-136 12'; for (let X = -136; X <= 136; X += 8) d += `L${X} ${f(-11 + 2.6 * S(X / 11 + t * 2.4))}`; g.firstChild.setAttribute('d', d + 'L136 12Z'); g.firstChild.setAttribute('fill', `color-mix(in srgb, ${M.lam} ${Math.round(muot((u - 0.42) / 0.14) * 100)}%, #7fb3d0)`) } },
    ], { mau: { mau: DAT } }),
  })
  Object.assign(CANH, {
    陆: {
      lon: LB, dat: 800, D: 9.8, vai: { dat: { ai: 'datlien', x: 800, y: 540, rieng: 1, lon: 1.18 }, muc: { x: 262, y: 740, lon: 0.94, them: ['ongnhom 0.45 5.1'] }, thuyen: { ai: 'thuyennho', x: 290 } },
      dien: ['0.5 thuyen nhin phai', '0.6 muc nhin phai', '2.6 thuyen mat vui 0.8', '5.2 muc nhin phai', '5.3 muc mat tron 0.5', '5.4 dat nhin trai', '5.75 thuyen mat tron 0.35', '5.8 dat nhin ta', '7.05 dat mat vui 1.9', '7.1 muc nhin ta', '7.15 muc mat vui 1.9', '7.3 thuyen mat vui 1.2', '7.15 muc nhay 3 20', '7.1 thuyen nhin phai', '9.1 muc nhin ta', '9.1 thuyen nhin ta'],
      /** Thuyền đã đi được bao nhiêu: 0 là đất còn ở chân trời, 1 là cập bờ. */
      gan: (t) => { const u = kep((t - 2.7) / (CAP - 2.7)); return 0.25 * u + 0.75 * u ** 2.3 },
      sua(the, ta, vai) {
        const D = this.D, g = this.gan(ta), B = the.thuyen, L = the.dat, p = the.muc, V = vai.thuyen.m, M1 = vai.muc.m, m = vai.dat.m, song = muot(ta / 0.8) * muot((D - ta) / 0.7); nin(V, B, ta, D); nin(m, L, ta, D); B.dat = L.dat = 0; B.gx *= 0.4
        V.y = 822; B.dy += 2.6 * S(ta * 2) * song; B.rot = (2.2 * S(ta * 2 + 1) + 2 * giu(ta, 2.8, CAP, 0.5)) * song + 5 * rung(ta, CAP, 13, 3); B.dx += 3.5 * rung(ta, CAP, 13, 3.5) - 0
        // Đất nhô dần từ chân trời, phóng to theo quãng đường thuyền đi.
        L.hien = nay((ta - 0.6) / 0.35) * tron(0.17, 1, g) * (1 - 0) ; m.x = tron(806, 836, g); m.y = tron(CX_T + 8, 934, g); if (ta > D - 0.4) L.mo = kep((D - 0.02 - ta) / 0.36); L.nhinRot = 0; if (g < 0.35) L.nham = 1.111
        const [X, Y] = V.raSan(B, [-18, -19]), n = kep((ta - NHAY_LEN[0]) / (NHAY_LEN[1] - NHAY_LEN[0])), xong = ta >= NHAY_LEN[1]; const lenY = m.raSan(L, [-62, -78])[1] + 8, lenX = 700
        M1.x = tron(X, lenX, n); M1.y = tron(Y, lenY, n) - 190 * S(n * PI); p.dat = xong ? 0.7 : 0; if (!n) p.rot += B.rot * 0.7; if (n > 0 && !xong) { p.bong = S(n * PI); p.rot += 10 * S(n * PI) } p.q += 0.13 * giu(ta, 6.1, 6.38, 0.15) * (ta < 6.38 ? 1 : 0) + 0.15 * rung(ta, NHAY_LEN[1], 18, 6); if (n > 0) B.rot -= 5 * rung(ta, NHAY_LEN[0], 9, 3)
        L.q += 0.04 * rung(ta, NHAY_LEN[1], 18, 6)
        const om = giu(ta, 0.4, 5.15, 0.3); for (const [t, s] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [s * 27 + 6.8 * p.gx, -46], k: 1.25, dai: 50, tr: 1 }, om); p.tay[t] = phaTay(p.tay[t], { c: [s * (44 + 4 * S(ta * 14 + s)), -96], k: 0.7, dai: 62 }, giu(ta, 6.4, 9.1, 0.25)) }
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), q = ta * 40 + 900 * this.gan(ta), lun = 240 * (1 - h)
          s.innerHTML = h < 0.01 ? '' : `<g opacity="${h}">${mien('M-10-10H1034V1034H-10Z', TROI)}${mien(`M-10 ${CX_T}H1034V1034H-10Z`, '#7fb3d0')}${vach([[120, 556, 90], [430, 588, 70], [620, 550, 60], [900, 604, 80], [250, 628, 60]].map(([X, Y, l], i) => `M${f(X - 30 * this.gan(ta) + 10 * S(ta * 1.2 + i * 2))} ${Y}h${l}`).join(''), '#a9cfe0', 7)}<g transform="translate(0 ${f(lun)})">${matNuoc(716, 9, q * 0.6, 250, M.lam)}</g></g>`
          t.innerHTML = h < 0.01 ? '' : `<g opacity="${h}" transform="translate(0 ${f(lun)})">${matNuoc(812, 11, q, 320, M.lam, 1.4).replace(M.lam, '#5088b0')}${matNuoc(918, 11, q * 1.2, 380, '#477ba3', 3)}</g>`
        }
      },
    },
  })

  /* ================= 石: tảng đá không nhúc nhích ================= */
  const LG = 4.8, GX = 648, GY = 884
  Object.assign(NHAN_VAT, {
    tangda: vat('Tảng đá', 144, 108, outline([[-60, 0, 0.5], [-70, -24], [-64, -58], [-44, -86, 0.8], [-10, -104], [26, -100, 0.8], [54, -78], [70, -40], [66, -8, 0.7], [54, 0, 0.5], [0, 2]]), { x: 18, y: -58, to: 2.1 }, () => [
      { lop: 'ao', thu: 0, goc: [30, -30], ve: mien(outline([[58, -90, 0.4], [40, -62, 0.6], [50, -36, 0.6], [30, -14, 0.6], [36, 10], [90, 10], [90, -90]]), DA_DAM) },
      { lop: 'ao', thu: 1, goc: [-30, -90], ve: mien(outline([[-66, -70, 0.5], [-40, -92], [-6, -112], [22, -108], [6, -96, 0.6], [-22, -88, 0.6], [-44, -70, 0.6]]), '#a9afab') },
      { lop: 'than', thu: 2, goc: [-40, -20], ve: vach('M-56-26L-44-20L-47-9M8-14L18-10', DA_DAM, 3.4) },
      { lop: 'mat', thu: 0, goc: [0, -30], theo: 0.8, ve: '<ellipse cx="0" cy="-29" rx="9.5" ry="11" fill="#474d4c"/>', song: (g, t) => { const z = giu(t, 4.75, 5.85, 0.32); g.firstChild.setAttribute('transform', `translate(0 -29) scale(${f(100 * z * 0.95) / 100} ${f(100 * z * (1 + 0.08 * S(t * 9))) / 100}) translate(0 29)`) } },
    ], { mau: { mau: DA } }),
  })
  Object.assign(CANH, {
    石: {
      lon: LG, dat: GY, D: 9.8, vai: { da: { ai: 'tangda', x: GX }, muc: { x: 214, y: 892, lon: 0.75 } },
      dien: ['0.8 muc nhin phai', '1.6 da nhin muc', '1.4 muc mat ngu 1.3', '2.75 muc nhin len', '3.3 muc nhin phai', '3.35 da nhin ta', '3.95 muc mat ngu 0.35', '4.3 muc mat tron 0.35', '4.6 da mat ngu 1.4', '4.95 muc nhin da', '5 muc mat tron 0.8', '6 da nhin muc', '6.3 muc nhin ta', '6.95 da nhin xuongtrai', '7.3 muc mat ngu 2.2', '7.9 da nhin ta', '8.1 da mat ngu 1.4'],
      sua(the, ta, vai) {
        const d = the.da, p = the.muc, m = vai.muc.m; nin(vai.da.m, d, ta, this.D); nang(d, ta); d.q -= 0.05 * giu(ta, 4.7, 5.9, 0.35); d.q += 0.03 * rung(ta, 5.95, 14, 5) + 0.014 * S(ta * 1.8) * giu(ta, 8.1, 9.5, 0.4); d.nham = Math.max(d.nham, 0.28)
        // Lần một chống tay đẩy, lần hai lấy đà lao tới thì bật ngược lại, rồi chịu thua ngồi dựa vào đá.
        const day = giu(ta, 1.3, 2.75, 0.25), lui = giu(ta, 3.15, 3.95, 0.35) * (ta < 3.95 ? 1 : 0), doi1 = xung(ta, 4.02, 4.5), dua = len(ta, 6.35, 0.55), het = 1 - len(ta, 9.35, 0.35)
        const X = 214 + 16 * day - 26 * muot((ta - 3.15) / 0.35) * (1 - kep((ta - 3.72) / 0.28) ** 2) + 26 * giu(ta, 3.95, 4.1, 0.05) - 14 * doi1 + 40 * dua * het; m.x = X
        p.rot += 17 * day + 13 * giu(ta, 3.72, 4.05, 0.1) - 12 * doi1 + 13 * dua * het; p.q += 0.09 * day + 0.03 * S(ta * 38) * day + 0.13 * xung(ta, 4, 4.24) + 0.2 * dua * het + 0.015 * S(ta * 2.6) * dua * het; p.dx += 0.7 * S(ta * 44) * day; p.dy -= 12 * doi1
        const chay = day + giu(ta, 3.2, 4, 0.08); if (chay > 0.02) p.chan = (i, c) => { const u = ta * (ta > 3 ? 15 : 9) + i * 2.5; return [c[0] - 7 * day + 7 * S(u) * chay, c[1] - 5 * Math.max(0, C(u)) * chay] }
        if (dua * het > 0) p.chan = (i, c) => [tron(c[0], c[0] * 1.5 - 14, dua * het), tron(c[1], -3 + i, dua * het)]
        const mep = (Y) => [vai.da.m.x - 62 * LG, Y], tua = Math.max(day, giu(ta, 3.8, 4.06, 0.08)); if (tua > 0) { tayToi(vai, the, 'muc', 'P', mep(640), tua, { k: 0.5 }); tayToi(vai, the, 'muc', 'T', mep(728), tua, { k: 0.4, dai: 70 }) }
      },
      dung(x) {
        const t = x.el(x.truoc, 'g'), s = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          const p = the.muc, m = x.vai.muc.m; let d = '', b = ''
          for (const [t0, o] of [[1.65, 0], [2.05, 1], [2.4, 0], [6.5, 1]]) { const u = (ta - t0) / 0.6; if (u > 0 && u < 1) { const q = m.raSan(p, [o ? -14 : 8, -112]); d += `<g transform="translate(${f(q[0] - (o ? 70 : 10) * u - 14)} ${f(q[1] - 70 * S(u * 2.4) + 40 * u * u)}) scale(${f(150 * kep((1 - u) / 0.3) * kep(u / 0.1)) / 100})">${mien('M0-13C6-3 7 7 0 9C-7 7-6-3 0-13Z', '#5b9fd0')}</g>` } }
          for (let i = 0; i < 9; i++) { const t0 = i < 5 ? 1.55 + i * 0.24 : 3.3 + (i - 5) * 0.14, u = (ta - t0) / 0.5; if (u > 0 && u < 1) b += cham(f(m.x - 96 - 60 * u), f(884 - 34 * u), f(17 * S(u * PI)), 'var(--bong)') }
          if (ta > 4 && ta < 4.35) { const u = (ta - 4) / 0.35; d += vach([-0.7, 0, 0.7].map((a) => { const r0 = 26 + 40 * u, r1 = 52 + 60 * u; return `M${f(330 - C(a) * r0)} ${f(560 - S(a + 0.6) * r0)}L${f(330 - C(a) * r1)} ${f(560 - S(a + 0.6) * r1)}` }).join(''), M.trang, f(10 * (1 - u) + 1)) }
          s.innerHTML = b; t.innerHTML = d
        }
      },
    },
  })

  /* ================= 沙: cát chảy qua kẽ tay thành đống ================= */
  const LC = 4.5, SX = 664, SY = 880, CAT_DONG = '#dcb268', ROI = [2.75, 5.75], MO_MAT = 6.35, HAT_CUOI = 6.95
  const cat1 = (t) => kep((t - ROI[0] - 0.35) / (ROI[1] - ROI[0]))
  Object.assign(NHAN_VAT, {
    dongcat: vat('Đống cát', 156, 72, outline([[-80, 0, 0.4], [-58, -18], [-34, -46], [-10, -69], [8, -70], [32, -48], [56, -20], [82, 0, 0.4], [0, 2]]), { x: 14, y: -30, to: 1.85 }, () => [
      { lop: 'ao', thu: 0, goc: [30, -30], ve: mien(outline([[4, -76, 0.4], [22, -48], [26, -22], [48, 6], [96, 6], [50, -50]]), CAT_DAM) },
      { lop: 'than', thu: 1, goc: [0, -20], ve: [[-44, -14], [-30, -36], [-4, -56], [-10, -10], [14, -12], [-58, -6]].map(([x, y]) => cham(x, y, 1.9, CAT_DAM)).join('') },
    ], { mau: { mau: CAT_DONG }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    沙: {
      lon: LC, dat: SY, D: 9.6, vai: { muc: { x: 280, y: 880, lon: 0.88 }, dong: { ai: 'dongcat', x: SX, lon: 0.86 } },
      dien: ['0.6 muc nhin xuongphai', '1.95 muc nhin phai', '3 muc nhin xuongphai', '6.45 dong mat tron 0.45', '6.6 muc mat tron 0.6', '6.95 dong mat ngu 0.3', '7.3 dong nhin lentrai', '7.45 muc mat vui 1.1', '7.7 dong mat vui 1.1', '8.8 dong nhin ta', '8.8 muc nhin ta'],
      /** Chỗ bàn tay bốc cát. */
      tay: (t) => moc([[0.75, 440, 780], [1.35, 560, 862], [1.6, 566, 868], [2.3, 630, 470], [6.0, 630, 470], [7.4, 630, 470], [7.9, 470, 760]], t),
      sua(the, ta, vai) {
        const p = the.muc, d = the.dong; nin(vai.dong.m, d, ta, this.D); d.dat = 0; d.hien = tron(0.4, 1, cat1(ta)); if (ta < MO_MAT) d.mat = 'ngu'; d.q += 0.1 * rung(ta, MO_MAT + 0.08, 17, 5) + 0.05 * rung(ta, HAT_CUOI, 20, 7)
        const u = giu(ta, 0.75, 7.95, 0.4), [X, Y] = this.tay(ta); tayToi(vai, the, 'muc', 'P', [X - 20, Y + 16], u, { k: 0.75, dai: 78 }); const cui = giu(ta, 0.9, 2.0, 0.35); p.rot += 13 * cui - 2 * giu(ta, 2.2, 6, 0.3); p.q += 0.07 * cui; p.q -= 0.02 * giu(ta, 2.2, 6, 0.3)
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g'); const N = 40, R0 = (i) => (((i * 0.618) % 1) + 1) % 1
        // Bốn mươi hạt cát dựng sẵn, mỗi khung hình chỉ dời chỗ.
        const hat = Array.from({ length: N }, (_, i) => el(t, 'circle', { r: 6 + (i % 3) * 1.6, fill: i % 4 ? '#e0b45f' : CAT_DAM })), tay = el(t, 'g'), nen = el(s, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), [X, Y] = x.vai.muc.m.raSan(the.muc, the.muc.tay.P.c).map((v, i) => v + [20, -16][i]), dinh = SY - 60 * LC * the.dong.hien
          nen.innerHTML = h < 0.01 ? '' : `<g transform="translate(0 ${f(200 * (1 - h))})">${mien('M-20 1040V872Q160 850 340 866T700 868T1044 858V1040Z', CAT)}${vach('M90 938q50-16 100 0M420 972q60-18 120 0M760 940q50-16 100 0', CAT_DAM, 7)}</g>`
          // Hạt thứ i rời tay ở giây e, rơi nhanh dần tới đỉnh đống rồi lăn sang hai bên.
          const dt = 0.62 / N; hat.forEach((c, i) => { let e = ROI[0] + i * dt; if (ta > e) e += Math.floor((ta - e) / 0.62) * 0.62; const v = ta - e, k = i % 3 - 1, H = dinh + 6 - Y - 34, roi = Math.sqrt(H / 1500); let o = e <= ROI[1] && v >= 0 && h > 0.5 ? 1 : 0, cx = X + k * 21 + (R0(i) - 0.5) * 10, cy = Y + 34 + 1500 * v * v; if (v > roi) { const w = (v - roi) / 0.18, sd = R0(i * 3 + 1) - 0.5; cx = tron(cx, SX + sd * 150, Math.min(1, w)); cy = dinh + 6 + Math.abs(sd) * 150 * Math.min(1, w); if (w > 1) o = 0 } c.style.display = o ? '' : 'none'; if (o) c.setAttribute('transform', `translate(${f(cx)} ${f(cy)})`) })
          // Nắm cát trong đầu tua võng như cái gáo (trơn, không ngón), vơi dần đúng theo lượng đã chảy.
          const con = len(ta, 1.42, 0.2) * (1 - 0.94 * kep((ta - ROI[0]) / (ROI[1] - ROI[0]))), z = giu(ta, 1.0, 7.6, 0.3), vaiP = x.vai.muc.m.raSan(the.muc, [17, -38]), xa = Math.hypot(vaiP[0] - X, vaiP[1] - Y) || 1, noi = [(vaiP[0] - X) / xa, (vaiP[1] - Y) / xa]; let d = ''
          if (z > 0.02) { const r = 58 * Math.sqrt(con); d = `<g transform="translate(${f(X)} ${f(Y)}) scale(${z.toFixed(3)})">${r > 3 && ta < ROI[1] + 0.1 ? mien(outline([[-r * 0.95, 14, 0.5], [-r * 0.6, 8 - r * 0.6], [0, 8 - r * 0.95], [r * 0.6, 8 - r * 0.6], [r * 0.95, 14, 0.5], [0, 26]]), CAT_DONG) : ''}<g stroke="${GIAY}" stroke-width="7" stroke-linejoin="round" paint-order="stroke">${mien('M-66 0C-60-10-50-6-46 4C-38 18-20 20 0 20C20 20 38 18 46 4C50-6 62-10 66 0C66 26 38 44 0 44C-38 44-66 26-66 0Z', M.muc)}</g>${vach(`M0 26L${f(noi[0] * 46)} ${f(26 + noi[1] * 46)}`, M.muc, 26)}</g>` }
          // Hạt cuối cùng còn sót, rơi trúng đầu đống cát vừa tỉnh.
          const u = ta - HAT_CUOI + 0.42; if (u > 0) { const y0 = Y + 44, H = dinh - 8, w = Math.min(1, u / 0.42), n = kep((u - 0.42) / 0.5); if (n < 1) d += cham(f(X + (SX - X) * w * 0.3 + 90 * n), f(tron(y0, H, w * w) - 70 * S(n * PI) + 90 * n * n), 10, CAT_DAM) }
          tay.innerHTML = d
        }
      },
    },
  })

  /* ================= 漠: cưỡi lạc đà qua sa mạc ================= */
  const LL2 = 4.35, LAC = '#c08a55', LAC_DAM = '#a06d3e', DX2 = 474, DY2 = 868
  const LUNG = [[100, -137, 7], [106, -122, 7], [97, -112, 6], [82, -112, 5], [76, -98, 8], [73, -72, 12], [58, -52, 12]], TREN = [[-60, -50, 10], [-66, -74, 12], [-52, -88, 12], [-38, -116, 13], [-24, -108, 9], [-12, -84, 9], [2, -84, 9], [14, -108, 9], [28, -114, 12], [40, -88, 12], [50, -86, 9], [58, -104, 10], [62, -130, 8], [68, -146, 5], [75, -141, 4], [84, -143, 6]]
  const DUOI = [[54, -34, 4], [53, 0, 3], [42, 0, 3], [41, -36, 5], [34, -37, 5], [33, 0, 3], [22, 0, 3], [21, -38, 7], [-22, -38, 7], [-24, 0, 3], [-35, 0, 3], [-36, -36, 5], [-43, -36, 5], [-45, 0, 3], [-56, 0, 3], [-57, -36, 6]]
  const HONG = [[47.500, 0], [27.500, 0.5], [-29.500, 0.25], [-50.500, 0.75]]
  /** khanquan: khăn trắng quấn đầu chống nắng, đuôi khăn bay phía sau. */
  DO_THEM.khanquan = () => [
    { lop: 'sau', thu: 1, goc: [-18, -88], lac: 1.4, vien: 1, ve: '', song: (g, t) => { const a = S(t * 5) * 5, b = S(t * 5 - 1) * 8; g.innerHTML = mien(`M-14-100C-34-100 ${f(-48)} ${f(-92 + a)} ${f(-66)} ${f(-84 + b)}L${f(-61)} ${f(-66 + b)}C-46 ${f(-72 + a)}-34-78-16-80Z`, '#f1e6cf') } },
    { lop: 'truoc', thu: 1, goc: [0, -86], vien: 1, ve: mien(outline([[-31, -76, 0.6], [-34, -92], [-24, -112], [-4, -127], [12, -125], [27, -110], [35, -92], [31, -76, 0.6], [0, -70]]), M.trang) + vach('M-32-88Q-4-86 24-112M-31-79Q6-78 33-96M-22-108Q-8-108 6-124', '#d9cdb2', 3) + vach('M-31-76Q0-67 31-76', M.son, 5) }]
  Object.assign(NHAN_VAT, {
    lacda: vat('Lạc đà', 172, 146, goc([...TREN, ...LUNG, ...DUOI]), { giua: 82, x: 8.5, y: -127, to: 1.35 }, () => [
      { lop: 'sau', thu: 0, goc: [0, 0], san: 1, ve: '', song: (g, t) => { const L = CANH.漠.nhip(t); g.innerHTML = HONG.map(([X, ph], i) => { const [bx, by, gx, gy] = CANH.漠.chan(X, ph, L); const m = i % 3 ? LAC : LAC; return vach(`M${X}-40L${f(gx)} ${f(gy)}L${f(bx)} ${f(by - 5)}`, i === 1 || i === 2 ? (L.w > 0.02 ? LAC_DAM : m) : m, 11) + vach(`M${f(bx - 2)} ${f(by - 3.4)}h6`, '#7a4f2b', 6.8) }).join('') } },
      { lop: 'sau', thu: 1, goc: [-62, -76], ve: '', song: (g, t) => { const a = 7 * S(t * 3.4); g.innerHTML = vach(`M-61-76Q${f(-74 - a * 0.4)}-66 ${f(-73 - a)}-46`, LAC, 5) + cham(f(-73 - a), -43, 5, LAC_DAM) } },
      { lop: 'than', thu: 1, goc: [-6, -84], ve: mien(outline([[-27, -100, 0.5], [-14, -85], [4, -85], [17, -101, 0.5], [23, -76], [21, -56, 0.6], [-5, -52], [-31, -56, 0.6], [-32, -76]]), M.son) + vach('M-30-62Q-5-57 21-62', M.nghe, 4.4) },
      { lop: 'mat', thu: 1, goc: [98, -118], theo: 0.5, ve: vach('M99-119l2.500 1.500', '#7a4f2b', 3) },
    ], { mau: { mau: LAC } }),
  })
  Object.assign(CANH, {
    漠: {
      lon: LL2, dat: DY2, D: 9.6, vai: { muc: { x: 470, y: 520, lon: 0.72, them: ['khanquan'] }, lac: { ai: 'lacda', x: DX2 } },
      dien: ['0.8 lac nhin phai', '0.9 muc nhin phai', '2.6 lac nhin ta', '3.4 lac nhin phai', '3.6 muc nhin len', '4.3 muc mat ngu 0.9', '5.55 lac mat tron 0.5', '5.6 lac nhin len', '6.1 lac mat vui 1.1', '6.2 muc nhin lac', '6.5 muc mat vui 0.9', '7.5 muc nhin phai', '7.3 lac nhin phai', '8.7 lac nhin ta', '8.7 muc nhin ta'],
      /** Nhịp đi: q là số bước đã qua, w là đang đi (1) hay đứng (0). */
      nhip: (t) => ({ q: 1.15 * Math.max(0, kep(t, 0.7, 8.7) - 0.7), w: giu(t, 0.7, 8.7, 0.35) }),
      /** Chân có hông ở (X, -40): bàn chân, đầu gối. */
      chan: (X, ph, { q, w }) => { const u = vong(q + ph, 1), tren = u > 0.6, v = tren ? (u - 0.6) / 0.4 : u / 0.6, dx = (tren ? tron(-13, 13, muot(v)) : tron(13, -13, v)) * w, dy = tren ? -8 * S(v * PI) * w : 0; return [X + dx, dy, X + dx * 0.45 + 4 * (tren ? S(v * PI) : 0) * w, -21 + dy * 0.5] },
      sua(the, ta, vai) {
        const c = the.lac, p = the.muc, m = vai.lac.m, L = this.nhip(ta), o = L.q * 4 * PI; nin(m, c, ta, this.D); c.nhinRot = 0; c.rot += 1.3 * S(o / 2) * L.w; c.gx *= 0.55; c.gy *= 0.6; c.dat = 0
        const [X, Y] = m.raSan(c, [-5, -74 - 1.4 * S(o) * L.w]), k = vai.muc.m; k.x = X; k.y = Y; p.dat = 0; p.rot += c.rot + 3.2 * S(o / 2 - 0.5) * L.w; p.bong = 0
        // Nóng quá, đưa tay quệt mồ hôi trên trán.
        const g = giu(ta, 4.2, 5.35, 0.3); if (g > 0) p.tay.P = phaTay(p.tay.P, { c: [14 + 13 * S((ta - 4.3) * 7), -72], k: 1.3, dai: 62, tr: 1 }, g); p.tay.T = phaTay(p.tay.T, { c: [-34, -24], k: 0.9 }, 1)
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g'), m = x.vai.lac.m, than = goc([...TREN, ...LUNG, [44, -40, 14], [0, -35, 20], [-44, -38, 14]])
        const doc = (X) => DY2 + 6 * S(X / 210)
        return (ta, the, { hien }) => {
          const h = kep(hien), L = this.nhip(ta), q = L.q * 118; doiThan(m, ta > 0.02 && ta < this.D - 0.02 ? than : m.D); if (h < 0.01) { s.innerHTML = t.innerHTML = ''; return }
          const doi1 = (y, a, b, buoc, m1) => { let d = 'M-20 1044'; for (let X = -20; X <= 1050; X += 30) { const u = (X + a) / buoc; d += `L${X} ${f(y - b * Math.abs(S(u * PI)) ** 1.3)}` } return mien(d + 'L1050 1044Z', m1) }
          const xr = (X, Y, k) => `<g transform="translate(${f(X)} ${Y}) scale(${k})">${vach('M0 0V-150M0-52H-40V-100M0-76H38V-122', '#6d9a5e', 34)}${vach('M-7-10V-146M8-20V-120', '#4f7a45', 4)}</g>`
          const X1 = [1150, 1670].map((a) => vong(a - q * 0.62, 1560) - 220)
          s.innerHTML = `<g opacity="${h}">${mien('M-10-10H1034V1034H-10Z', '#f6e6bf')}${cham(188, 184, f(118 + 7 * S(ta * 3)), '#f7d47c')}${cham(188, 184, 88, '#f2b632')}<g transform="translate(0 ${f(180 * (1 - h))})">${doi1(742, q * 0.3 + 160, 118, 620, '#efd294')}${xr(X1[0], 800, 1.7)}${xr(X1[1], 806, 1.35)}${doi1(812, q * 0.62 + 420, 60, 760, '#eac983')}${mien(`M-20 1044V${f(doc(0) - 14)}Q250 ${DY2 - 30} 520 ${DY2 - 12}T1050 ${DY2 - 18}V1044Z`, CAT)}</g>${E(DX2 + 10, DY2, 300, 17, CAT_DAM)}</g>`
          let d = vach([0, 1, 2, 3, 4].map((i) => `M${f(vong(i * 270 - q * 1.15, 1350) - 150)} ${930 + (i % 2) * 44}q50-18 100 0`).join(''), CAT_DAM, 7)
          // Giọt mồ hôi rơi trúng mũi lạc đà, nó tưởng trời mưa.
          const giot = (X, Y, z) => `<g transform="translate(${f(X)} ${f(Y)}) scale(${z.toFixed(2)})">${mien('M0-13C6-3 7 7 0 9C-7 7-6-3 0-13Z', '#5b9fd0')}</g>`, A = x.vai.muc.m.raSan(the.muc, [32, -78]), B = m.raSan(the.lac, [80, -146]), u = (ta - 4.95) / 0.6
          if (ta > 3.4 && ta < 4.5) { const w = (ta - 3.4) / 1.1; d += giot(A[0] - 6, A[1] + 20 + 60 * w * w, 1.7 * S(kep(w * 1.05) * PI)) } if (u > 0 && u < 1) d += giot(tron(A[0], B[0], u), tron(A[1], B[1], u * u) - 90 * S(u * PI), 2.1)
          const v = (ta - 5.55) / 0.35; if (v > 0 && v < 1) for (const a of [-1, -0.3, 0.4, 1.1]) d += cham(f(B[0] + S(a) * 60 * v), f(B[1] - C(a) * 50 * v), f(8 * (1 - v)), '#5b9fd0')
          t.innerHTML = `<g opacity="${h}">${d}</g>`
        }
      },
    },
  })
}
