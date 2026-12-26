/* ĐỘNG TỪ · Đông người: 拥 集 散 聚 排 挤 升 降 婚 祝 贺 隔 旅   (giao-viec-11.md, V22)
   Đã vẽ: 拥 排 挤 升 降 旅. Tạm dừng theo lời chủ dự án, chưa viết: 聚 集 婚 祝 贺 散 隔.
   Dùng chung được: DO_CANH.thangMay (thang máy kính: cabin, bảng số tầng, cửa trượt), DO_THEM.epkinh (mặt dán bẹp vào kính), nhanvali (ba nhãn dán du lịch trên vali). */
{
  const { goc, bui } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, datChan } = DO_CANH.tien, { toe, muiTenTheo, buoc, so } = DO_CANH.dt
  const TROI = '#a9d0e4', CAT = '#e6c27a', CO = '#a5bd8f', CO_DAM = '#5d7a4c', DAT = '#d5c7a2', THEP = '#66737c', THEP_NHAT = '#8d999c', VANG = '#f2b632', GO = '#a8703c', GO_DAM = '#7d4f28'
  const r2 = (v) => Math.round(v * 100) / 100, sua1 = (g, s) => { if (g.cuS !== s) g.innerHTML = g.cuS = s }
  const G = (x, y, g, k, s) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r2(k)})">${s}</g>`)
  /** Ai đứng gần ta hơn thì vẽ sau. */
  const xepLop = (x, ten) => { ten.forEach((k, i) => (x.vai[k].m.x0 ??= i)); const L = ten.map((k) => x.vai[k].m).sort((a, b) => a.y - b.y), s = L.map((m) => m.x0).join(); if (x.xepCu === s) return; x.xepCu = s; const cha = L[0].g.parentNode; for (const m of L) cha.append(m.g) }
  const nenDat = (x, y, mau = DAT) => { const e = el(x.sau, 'path', { d: `M-20 ${y + 6}Q512 ${y - 10} 1044 ${y + 4}V1044H-20Z`, fill: mau }); return (h) => e.setAttribute('transform', `translate(0 ${f(300 * (1 - kep(h)))})`) }
  const may = (x, y, s) => G(x, y, 0, s, mien('M-104 40C-150 40-150-14-104-16C-100-66-34-76-14-42C14-70 74-54 74-12C124-16 130 40 90 40Z', M.trang))

  /* ================= Thang máy kính ================= */
  const TM = { x0: 200, x1: 700, tren: 150, noc: 250, san: 884 }, H = 600
  /** Thang máy kính, lòng cabin x 200…700, trần y 250, sàn y 884. Gọi một lần trong dung(); mỗi khung hình ve(hien, { tang, mui, ta, cua }). tang: số tầng (lẻ được), cua: cửa trượt khép 0…1, bỏ trống thì không vẽ cửa. */
  DO_CANH.thangMay = (x) => {
    const s = el(x.sau, 'g'), t = el(x.truoc, 'g'), idc = maId('tm'), sang = `opacity=".6"`
    s.innerHTML = vach('M432-20V160M468-20V160', THEP, 8) + `<g opacity=".34">${hop(TM.x0, TM.noc, TM.x1, TM.san, 0, '#f4fafb')}</g>` + hop(TM.x0 - 14, TM.san - 4, TM.x1 + 14, TM.san + 34, 8, THEP)
    t.innerHTML = `<clipPath id="${idc}"><path d="M${TM.x0} ${TM.noc}H${TM.x1}V${TM.san}H${TM.x0}Z"/></clipPath><g clip-path="url(#${idc})"></g>` + vach(`M${TM.x0} ${TM.noc}V${TM.san}M${TM.x1} ${TM.noc}V${TM.san}`, THEP, 18) + hop(TM.x0 - 20, TM.tren, TM.x1 + 20, TM.noc, 16, THEP) + vach('M232 372L306 284M232 432L346 296', M.trang, 11, sang) + hop(374, 160, 526, 240, 12, '#23303a') + '<g></g>'
    const cua = t.children[1], bang = t.lastChild
    const canh = (a) => `<path d="M${f(a + 7)} ${TM.noc + 5}H${f(a + 243)}V${TM.san - 6}H${f(a + 7)}Z" fill="none" stroke="${THEP_NHAT}" stroke-width="13"/>${vach(`M${f(a + 34)} 420L${f(a + 104)} 330`, M.trang, 10, sang)}`
    return (h, { tang = 1, cua: k }) => {
      for (const g of [s, t]) { g.style.display = h > 0.01 ? '' : 'none'; g.style.opacity = r2(kep(h)) }
      const n = Math.round(tang), le = 1 - 2 * Math.abs(tang - n); sua1(bang, G(450, 200, 0, 0.75 + 0.25 * nay(kep(le * 2.4)), so(0, 0, n, 82, VANG)))
      sua1(cua, k === undefined ? '' : canh(TM.x0 - 250 * (1 - k)) + canh(450 + 250 * (1 - k)))
    }
  }

  /* ================= 升 降: cùng thang máy, cùng một con mực, chạy ngược nhau ================= */
  const NHA_X = [548, 772]
  /** Thế giới ngoài kính, mặt đất ở y = 918, mỗi tầng cao H. */
  const theGioi = () => {
    const dat = 918, o = []
    o.push(cham(884, dat - 4 * H - 760, 66, VANG)); for (const [a, b, c] of [[884, 1.45, 0.8], [330, 2.55, 1], [900, 2.7, 1.1], [610, 3.35, 0.9], [860, 3.9, 0.9], [330, 4.25, 1.1], [640, 4.9, 1]]) o.push(may(a, dat - b * H, c))
    // Toà nhà xanh cao gần ba tầng, trên nóc có con mèo ngủ
    const top = dat - 2.15 * H, [a, b] = NHA_X; o.push(hop(a, top, b, dat + 4, 4, M.lam) + hop(a - 14, top - 20, b + 14, top + 12, 5, M.cham))
    for (let y = top + 50; y < dat - 120; y += 124) for (let i = 0; i < 3; i++) o.push(hop(a + 24 + i * 64, y, a + 68 + i * 64, y + 70, 4, (i + Math.round(y / 124)) % 3 ? '#f6d488' : '#dcebef'))
    o.push(mien(outline([[600, top - 20, 0.3], [604, top - 52], [650, top - 66], [700, top - 48], [712, top - 20, 0.3]]), M.cam) + cham(612, top - 44, 26, M.cam) + mien(`M590 ${top - 58}L594 ${top - 84}L610 ${top - 68}ZM616 ${top - 68}L632 ${top - 82}L636 ${top - 56}Z`, M.cam) + vach(`M598 ${top - 44}q6 5 12 0M616 ${top - 44}q6 5 12 0`, M.muc, 4))
    o.push(hop(-20, dat, 1044, dat + 260, 0, CO))
    for (const [x, k] of [[930, 0.88], [300, 1]]) o.push(G(x, dat + 6, 0, k, hop(-13, -90, 13, 0, 4, GO_DAM) + mien(outline([[0, -266], [62, -236], [88, -160], [60, -88], [0, -74], [-60, -86], [-86, -160], [-62, -238]]), M.luc)))
    // Bức tường bên trái: mỗi tầng một vạch sàn và một con số
    o.push(hop(-20, dat - 5 * H - 700, 148, dat, 0, '#dcc394')); for (let i = 0; i < 5; i++) { const y = dat - i * H; o.push(hop(-20, y - 14, 166, y + 14, 4, '#a98a5c') + hop(24, y - 420, 124, y - 270, 6, M.trang) + hop(34, y - 410, 114, y - 280, 3, '#cfe3ec') + vach(`M74 ${y - 410}V${y - 280}`, M.trang, 7) + so(74, y - 130, i + 1, 120, '#8a6b40')) }
    return o.join('')
  }
  const T0 = 1.35, T1 = 5.9, tangLuc = (t, len1) => { const u = kep((t - T0) / (T1 - T0)), e = 0.13, v = u < e ? u * u / (2 * e) : u > 1 - e ? 1 - e - (1 - u) ** 2 / (2 * e) : u - e / 2, z = v / (1 - e); return len1 ? 1 + 4 * z : 5 - 4 * z }
  const thang = (len1) => ({
    lon: 4.5, dat: TM.san, D: 8.7, vai: { muc: { ai: 'muctinh', x: 450, them: [len1 ? 'mieng -39:1.35 1.5 hau 2.2 cuoi 4.4 hato 5.6 cuoito 8.2 0' : 'mieng -39:1.35 1.4 hato 2.3 luon 5.85 bi 6.3 cuoi 8.2 0'] } },
    dien: len1 ? ['0.7 muc nhin len', '2.3 muc nhin phai', '4.3 muc mat tron 1.3', '4.4 muc nhin xuong', '5.7 muc nhin ta', '6.2 muc mat vui 2.2', '6.2 muc nhay 1 16'] : ['0.7 muc nhin xuong', '1.4 muc mat hoang 1.3', '2.9 muc nhin phai', '4.6 muc nhin xuong', '5.9 muc mat chat 0.4', '6.3 muc nhin ta', '6.5 muc mat vui 1.9'],
    sua(the, ta) {
      const p = the.muc
      if (len1) p.q += 0.13 * khoang(ta, T0, T0 + 1.1, 0.3) - 0.1 * xung(ta, T1 - 0.4, T1 + 0.15) + 0.03 * khoang(ta, 2, 5.6)
      else { // thang tụt xuống: người còn lơ lửng, hai tay bay lên, tới nơi thì xẹp
        const w = khoang(ta, T0, T1 - 0.05, 0.35), n = S(ta * 5) * w; p.dy -= (13 + 2.5 * n) * w; p.q -= 0.07 * w; p.bong = 0.7 * w; p.q += 0.2 * Math.exp(-Math.max(0, ta - T1) * 5) * C(Math.max(0, ta - T1) * 15) * (ta > T1 ? 1 : 0)
        for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * (47 + n * 2), -88 + 4 * S(ta * 9 + phia(t))], k: 0.8, dai: 58, nghi: false }, w)
      }
    },
    dung(x) {
      const nen = el(x.sau, 'path', { d: 'M0 0H1024V1024H0Z', fill: TROI }), g = el(x.sau, 'g'); g.innerHTML = theGioi(); const tm = DO_CANH.thangMay(x), mt = el(x.truoc, 'g')
      return (ta, the, { hien }) => {
        const h = kep(hien), tang = tangLuc(ta, len1); nen.style.opacity = g.style.opacity = r2(h); g.setAttribute('transform', `translate(0 ${f((tang - 1) * H)})`); tm(h, { tang })
        const k = nay((ta - 1.15) / 0.35) * nay((8.4 - ta) / 0.3), d = len1 ? -1 : 1; sua1(mt, DO_CANH.muiTen(884, 512 + d * 12 * S(ta * 5) * khoang(ta, 1.4, 8), 90 * d, 300, k * 1.05))
      }
    },
  })
  Object.assign(CANH, { 升: thang(true), 降: thang(false) })

  /* ================= 挤: thang máy đã chật mà vẫn cố lách vào ================= */
  Object.assign(DO_THEM, {
    /** Mặt dán bẹp vào kính từ giây a tới giây b: mảng da bẹt sáng hơn, hai má xoè ngang. */
    epkinh: (k, a, b) => [{ lop: 'mat', thu: 0, theo: 1, goc: [0, -46], duoiMat: 1, ve: E(0, -47, 26, 19, '#4b423a') + E(-19, -39, 8.5, 5, M.hong) + E(19, -39, 8.5, 5, M.hong), sang: (t) => khoang(t, +a, +b, 0.18) }],
  })
  const VAO = 2.3, KEP = [3.3, 4.5]
  /** Cửa: khép, vướng, bật ra, khép lần nữa cho bằng được. */
  const cuaLuc = (t) => t < 2.9 ? 0 : t < KEP[0] + 0.1 ? 0.8 * muot((t - 2.9) / 0.5) : t < 3.95 ? 0.8 - 0.34 * S(kep((t - 3.4) / 0.55) * PI / 2) : tron(0.46, 1, muot((t - 3.95) / 0.55))
  CANH.挤 = {
    lon: 3.4, dat: 850, D: 9.4,
    vai: { v: { ai: 'muctinh', x: 450, y: 840, them: ['aomau nghe', 'epkinh 4.5 8.9'] }, x: { ai: 'muctinh', x: 300, them: ['aomau cham', 'epkinh 4.4 8.9', 'mieng -37:1.2 2.4 bi 8.9 0'] }, l: { ai: 'muctinh', x: 602, them: ['aomau luc', 'epkinh 4.4 8.9', 'mieng -37:1.2 2.4 bi 8.9 0'] }, be: { ai: 'muctinh', x: 602, y: 470, lon: 0.42, them: ['aomau hong'] }, muc: { ai: 'muctinh', x: 802, y: 966, lon: 1.18, them: ['epkinh 4.4 8.9', 'mieng -37:1.2 1.7 rang 3.2 0 4.4 luon 8.9 0'] } },
    dien: ['0.6 muc nhin trai', '0.7 v nhin muc', '0.8 x nhin muc', '0.8 l nhin muc', '0.9 be nhin muc', '1.75 muc mat chat 1.4', '1.9 v mat hoang 0.8', '1.9 x mat tron 0.8', '1.9 l mat tron 0.8', '2.7 x mat chat 0.8', '2.7 l mat chat 0.8', '3.1 muc nhin ta', '3.2 muc mat vui 0.35', '3.55 muc mat tron 0.7', '4.35 muc mat chat 1.1', '4.4 v mat lo 4.4', '4.3 x mat chat 1.2', '4.3 l mat chat 1.3', '5.5 x mat lo 3.3', '5.6 l mat do 3.2', '5.5 muc mat do 1.3', '5.4 be nhin xuong', '6.8 muc nhin trai', '6.8 muc mat vui 2'],
    sua(the, ta, vai) {
      // u: mực đã lách vào tới đâu. Hai cú hích rồi mới lọt.
      const u = 0.45 * muot((ta - 1.75) / 0.25) + 0.55 * muot((ta - 2.35) / 0.35), c = 0.75 + 0.25 * muot((cuaLuc(ta) - 0.5) / 0.5), e = u * (ta > 2.9 ? c : 0.85), r = 2.2 * S(ta * 31) * (khoang(ta, 1.75, 2.8, 0.1) + 0.7 * khoang(ta, 4.1, 4.8, 0.15)) + 0.5 * S(ta * 3)
      buoc(vai, the, 'muc', ta, [[0, 802, 966, 1], [1.0, 802, 966, 1], [1.7, 636, 930, 0.98], [2.3, 560, 906, 0.93], [2.7, 505, 886, 0.88]], { nhanh: 0.7 })
      const m = the.muc, dat = (k, X, Y, q, rot) => { const v = vai[k].m, p = the[k]; v.x = X; v.y = Y; p.q += q; p.rot += rot + r * (k === 'x' ? 1 : -1); p.nhinRot *= 0.3 }
      dat('x', tron(302, 297, e), 852, -0.2 * e, -3 * e); dat('l', tron(600, 611, e), 852, -0.2 * e, 3 * e); dat('v', tron(450, 432, e), tron(840, 612, e), 0.1 * e, -5 * e)
      dat('be', tron(600, 611, e), 852 - 372 * tron(1, 1.19, e), 0.16 * e, 6 * e)
      m.nhinRot *= 0.3; m.rot += r * 1.4 - 9 * khoang(ta, 1.7, 2.6, 0.15); m.q += -0.12 * khoang(ta, 2.6, 9.3, 0.3) + 0.06 * rung(ta, KEP[0], 22, 5) + 0.06 * rung(ta, KEP[1], 22, 4)
      // Đẩy: hai tay chống vào đám đông; khép cửa rồi thì áp tay trái lên kính
      const d = khoang(ta, 1.5, 2.7, 0.2); for (const t of ['T', 'P']) m.tay[t] = phaTay(m.tay[t], { c: t === 'T' ? [-58, -48] : [40, -16], k: 0.6, dai: 54, nghi: false }, d)
      const a = khoang(ta, 4.2, 9.1, 0.25); m.tay.T = phaTay(m.tay.T, { c: [-17, -13], k: 1, tr: 1, nghi: false }, a); m.tay.P = phaTay(m.tay.P, { c: [24, -14], k: 1, nghi: false }, a)
      the.x.tay.P = phaTay(the.x.tay.P, THE_TAY.ep(1), e); the.l.tay.T = phaTay(the.l.tay.T, THE_TAY.ep(-1), e)
      the.x.tay.T = { c: [-24, -13], k: 0.8, tr: 1, nghi: false }; the.l.tay.P = { c: [24, -13], k: 0.8, tr: 1, nghi: false }
      for (const k of ['x', 'l', 'v', 'be']) the[k].dat = 0; m.dat = 1 - muot((ta - 2.3) / 0.4)
    },
    dung(x) {
      const san = nenDat(x, 900), nut = el(x.sau, 'g'), tm = DO_CANH.thangMay(x), t = el(x.truoc, 'g'); x.vai.muc.m.g.parentNode.append(x.vai.muc.m.g)
      return (ta, the, { hien }) => {
        const h = kep(hien), k = cuaLuc(ta); san(h); tm(h, { tang: 1, cua: k }); sua1(nut, G(806, 560, 0, nay(h), hop(-34, -62, 34, 62, 14, THEP) + cham(0, -24, 19, VANG) + cham(0, 26, 19, M.kem)))
        // Lúc chưa lọt vào trong thì mực đứng trước khung thang máy
        const g = x.vai.muc.m.g, truoc = ta < 2.45; if (truoc && g.parentNode !== x.truoc) x.truoc.insertBefore(g, t); else if (!truoc && g.parentNode === x.truoc) x.vai.be.m.g.after(g)
        let d = ''; for (const [a, X] of [[1.95, 560], [2.55, 500]]) d += toe(X + 60, 640, (ta - a) / 0.3, { r: 50, d: 80, n: 7, g0: -80, g1: 80 })
        d += toe(450, 610, (ta - KEP[0] - 0.05) / 0.32, { r: 40, d: 80, n: 8 }) + toe(450, 610, (ta - KEP[1]) / 0.32, { r: 40, d: 80, n: 8 })
        // Một cái tua kẹt ở khe cửa, thò ra ngoài ngọ nguậy
        const z = muot((ta - 4.15) / 0.3) * h; if (z > 0.02) { const w = S(ta * 7) * khoang(ta, 4.6, 8.8, 0.3), v = S(ta * 7 - 1) * khoang(ta, 4.6, 8.8, 0.3), p = khucTua([452, 772], [452 - 74 * z, 762 - 10 * v], [452 - 92 * z, 772 + 92 * z + 16 * w], (q) => rongTay(17, 12, 9)(q) * z); d += mien(p, M.muc, `stroke="${GIAY}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"`) }
        sua1(t, d)
      }
    },
  }

  /* ================= 拥: năm con chạy lại ôm chầm thành một cụm ================= */
  const CHAM = 2.35
  CANH.拥 = {
    lon: 4.9, dat: 900, D: 9,
    vai: { be: { ai: 'muctinh', x: 512, y: 930, lon: 0.56, them: ['aomau hong', 'mieng -37:1.3 4.6 cuoito 8.6 0'] }, v: { ai: 'muctinh', x: 190, y: 940, lon: 0.76, them: ['aomau nghe'] }, l: { ai: 'muctinh', x: 840, y: 940, lon: 0.76, them: ['aomau luc'] }, x: { ai: 'muctinh', x: 742, y: 660, lon: 0.94, them: ['aomau cham', 'mieng -38:1.25 2.6 cuoi 8.6 0'] }, muc: { ai: 'muctinh', x: 282, y: 670, them: ['mieng -38:1.25 1.1 cuoito 8.6 0'] } },
    dien: ['0.6 muc nhin x', '0.7 x nhin muc', '0.7 v nhin x', '0.7 l nhin muc', '0.8 be nhin len', '2.35 muc mat chat 0.5', '2.35 x mat chat 0.5', '2.9 muc mat vui 5.6', '2.9 x mat vui 5.6', '2.75 v mat vui 5.7', '2.75 l mat vui 5.7', '2.9 be nhay 2 26', '4.5 be mat vui 4', '3.9 x mat tron 0.5'],
    sua(the, ta, vai) {
      const K = { muc: [[0, 282, 670], [1.2, 282, 670], [CHAM, 408, 908]], x: [[0, 742, 660], [1.25, 742, 660], [CHAM, 616, 904]], v: [[0, 190, 940], [1.5, 190, 940], [2.65, 222, 876]], l: [[0, 840, 940], [1.55, 840, 940], [2.7, 806, 876]] }
      const om = khoang(ta, CHAM - 0.05, 8.7, 0.25), siet = om * (0.5 + 0.5 * S((ta - CHAM) * 2.6)), lac = 2.2 * S((ta - CHAM) * 1.3) * om
      for (const k in K) {
        buoc(vai, the, k, ta, K[k], { nhanh: 1 }); const p = the[k], s = k === 'muc' || k === 'v' ? 1 : -1, ng = k === 'v' || k === 'l'
        p.rot += (ng ? 9 : 2) * s * om + lac; p.nhinRot *= 0.4; p.q += 0.05 * siet + 0.12 * rung(ta, CHAM, 18, 4); p.dx += s * 2.2 * siet; if (om > 0) { p.gx = tron(p.gx, s * 0.5, om); p.gy *= 1 - om }
        // Chạy tới thì hai tay đã dang rộng
        const da = khoang(ta, 0.9, CHAM + 0.05, 0.25); for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * (ng ? 42 : 54), (ng ? -84 : -72) + 5 * S(ta * 14 + phia(t))], k: 0.6, dai: 58, nghi: false }, da)
      }
      const Z = [['muc', 'P', [706, 826]], ['x', 'T', [322, 880]], ['v', 'P', [330, 740]], ['l', 'T', [700, 744]]]; for (const [k, t, P] of Z) tayToi(vai, the, k, t, P, om, { k: k === 'x' ? 0.1 : 0.35, dai: 40, tr: 1 })
      // Con bé: nhảy mãi không chen được, chui xuống dưới, rồi trồi lên ngay giữa
      const b = vai.be.m, p = the.be; b.s0 ??= b.s; if (ta < 4.45) { const c = muot((ta - 4.05) / 0.35); b.x = 512; b.y = 960 + 8 * c; b.s = b.s0; p.hien = 1 - c; p.q += 0.3 * c } else { const u = nay((ta - 4.5) / 0.4); b.x = 514 + lac * 5; b.y = tron(860, 506, u); b.s = b.s0 * 1.06; p.rot += lac + 3 * S(ta * 4) * om; p.hien = kep(u * 3); p.dat = 0; for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], { c: [phia(t) * 44, -96], k: 0.7, dai: 56, nghi: false }, khoang(ta, 4.7, 6.2, 0.25)) }
      if (ta < 0.9) b.y = 930 + 30 * muot(ta / 0.9)
    },
    dung(x) {
      const s = el(x.sau, 'g'), t = el(x.truoc, 'g')
      return (ta, the, { hien }) => {
        xepLop(x, ['be', 'v', 'l', 'x', 'muc']); sua1(s, `<g opacity="${r2(kep(hien))}">${E(512, 906, 462, 92, '#d9cba8')}</g>`)
        sua1(t, toe(512, 400, (ta - CHAM) / 0.32, { r: 40, d: 90, n: 7, g0: -160, g1: -20 }) + toe(514, 215, (ta - 4.55) / 0.35, { r: 40, d: 70, n: 7, g0: -170, g1: -10 }) + bui(512, 950, (ta - CHAM) / 0.6, 2.2) + bui(512, 965, (ta - 4.1) / 0.5, 1.1))
      }
    },
  }

  /* ================= 排: xếp hàng mua kem ================= */
  const O = [408, 570, 730, 880], YH = 900, MUA = [1.35, 6.1], NHICH = [2.0, 6.95]
  const quaySau = () => mien('M58 330H292V720H58Z', '#efdcb4') + vach('M54 330V880M296 330V880', GO_DAM, 16), quayTruoc = () => {
    const x0 = 26, w = 298 / 6, soc = Array.from({ length: 6 }, (_, i) => { const a = x0 + i * w, b = a + w, k = (v) => 175 + (v - 175) * 0.86; return mien(`M${f(k(a))} 262L${f(k(b))} 262L${f(b)} 352V364Q${f(b)} 390 ${f(a + w / 2)} 390Q${f(a)} 390 ${f(a)} 364V352Z`, i % 2 ? M.trang : M.hong) }).join('')
    return hop(32, 700, 322, 728, 8, '#c08a52') + hop(46, 728, 308, 886, 6, GO) + G(176, 812, 0, 0.95, DO_CANH.muaBan.kem(M.hongNhat, M.trang, M.hong)) + soc + G(175, 236, 0, 1.45, DO_CANH.muaBan.kem(M.kem, M.trang, M.hongNhat)) }
  CANH.排 = {
    lon: 2.6, dat: YH, D: 10,
    vai: { ban: { ai: 'laiban', x: 175, y: 790, lon: 1.02, rieng: 1 }, a: { ai: 'muctinh', x: O[0], them: ['aomau nghe', 'kemcay T'] }, muc: { ai: 'muctinh', x: O[1], lon: 1.2, them: ['kemcay T', 'mieng -38:1.3 3.5 bi 5.2 0 6.4 cuoito 9.6 0'] }, c: { ai: 'muctinh', x: O[2], them: ['aomau cham'] }, d: { ai: 'muctinh', x: O[3], them: ['aomau luc'] }, e: { ai: 'muctinh', x: 1160, y: 975, rieng: 1, them: ['aomau tia', 'mohoi 4 5.3'] } },
    dien: ['0.3 ban nhin phai', '0.5 a nhin trai', '0.5 muc nhin trai', '0.5 c nhin trai', '0.5 d nhin trai', '1.4 a mat vui 2', '1.45 ban mat vui 0.8', '3.4 muc nhin e', '3.45 c nhin trai', '3.5 d nhin trai', '3.5 ban nhin phai', '3.5 muc mat gian 1.6', '3.6 c mat gian 1.5', '3.65 d mat gian 1.5', '3.2 e mat vui 0.55', '3.8 e nhin ta', '3.85 e mat hoang 1', '5.3 muc nhin trai', '5.4 c nhin trai', '5.4 d nhin trai', '6.2 ban mat vui 0.8', '6.3 muc mat vui 3.3', '5.9 e nhin trai'],
    sua(the, ta, vai) {
      the.ban.hien = khoang(ta, 0.3, 9.8, 0.35); the.ban.dat = 0; const B = (k, K, o) => buoc(vai, the, k, ta, K, o), n0 = NHICH[0], n1 = NHICH[1], b = 0.42
      B('a', [[0, O[0], YH], [1.65, O[0], YH], [2.15, 330, 985], [3.35, -150, 985]])
      B('muc', [[0, O[1], YH], [n0, O[1], YH], [n0 + b, O[0] + 6, YH], [6.5, O[0] + 6, YH], [7.35, 292, 984]])
      const h = 0.13; B('c', [[0, O[2], YH], [n0 + h, O[2], YH], [n0 + h + b, O[1] + 24, YH], [n1 + h, O[1] + 24, YH], [n1 + h + b, O[0] + 44, YH]])
      B('d', [[0, O[3], YH], [n0 + 2 * h, O[3], YH], [n0 + 2 * h + b, O[2] + 16, YH], [n1 + 2 * h, O[2] + 16, YH], [n1 + 2 * h + b, O[1] + 16, YH]])
      const e = the.e; e.hien = ta > 2.6 && ta < 9.9 ? kep((9.9 - ta) / 0.25) : 0; B('e', [[0, 1130, 985], [2.65, 1130, 985], [3.35, 512, 966], [4.55, 512, 966], [5.5, 884, 962], [5.8, 880, YH + 2], [n1 + 3 * h, 880, YH + 2], [n1 + 3 * h + b, O[2] + 20, YH + 2]])
      the.c.dx += 14 * khoang(ta, 3.2, 4.8, 0.2); the.d.dx += 8 * khoang(ta, 3.3, 4.8, 0.2)
      e.q += 0.1 * khoang(ta, 3.9, 4.6, 0.2); e.rot += -4 * khoang(ta, 3.35, 3.8, 0.15); for (const [k, r] of [['muc', 1], ['c', -1]]) { the[k].nhinRot *= 0.5; the[k].rot += 5 * r * khoang(ta, 3.5, 4.7, 0.2) }
      const tay = (k, a) => { const p = the[k], u = khoang(ta, a - 0.25, a + 0.1, 0.18), g = muot((ta - a) / 0.35); tayToi(vai, the, k, 'T', [316, 690], u, { dai: 60 }); p.tay.T = phaTay(p.tay.T, { c: [-45, -47], k: 0.9, nghi: false }, g * (1 - u)) }
      tay('a', MUA[0]); tay('muc', MUA[1]); for (const a of MUA) tayToi(vai, the, 'ban', 'P', [292, 676], khoang(ta, a - 0.45, a + 0.15, 0.22), { dai: 50, tr: 1 })
      for (const k of ['c', 'd', 'e']) the[k].q += 0.05 * rung(ta, n1 + 0.75, 16, 5)
    },
    dung(x) {
      const san = nenDat(x, 860), s = el(x.sau, 'g'), q = el(null, 'g'), t = el(x.truoc, 'g'); s.innerHTML = quaySau(); q.innerHTML = quayTruoc(); x.vai.ban.m.g.after(q)
      for (const [k, a] of [['a', MUA[0]], ['muc', MUA[1]]]) for (const c of x.vai[k].m.mon) if (c.lop === 'cam') c.sang = (ta) => (ta >= a ? 1 : 0)
      // Vạch chờ kẻ sẵn trên đất: mốc đứng yên để thấy cả hàng nhích đúng một bước
      const vc = el(x.sau, 'path', { d: O.map((X) => `M${X - 52} ${YH + 14}H${X + 52}`).join(''), stroke: M.trang, 'stroke-width': 10, 'stroke-linecap': 'round' })
      return (ta, the, { hien }) => {
        const h = kep(hien); san(h); vc.style.opacity = s.style.opacity = q.style.opacity = r2(h); xepLop(x, ['c', 'd', 'e', 'a', 'muc'])
        let d = ''; for (const a of MUA) { const k = khoang(ta, a - 0.4, a + 0.001, 0.12); if (ta < a) d += G(302, 668, 6, k * 0.66, DO_CANH.muaBan.kem(M.hongNhat, M.trang, M.hong)) } d += toe(640, 560, (ta - 3.4) / 0.35, { r: 36, d: 60, n: 7 }); sua1(t, d)
      }
    },
  }

  /* ================= 旅: kéo vali đi, cảnh sau lưng đổi ba nơi ================= */
  const DAN = [2.3, 5.05, 7.85], NOI = [0, 1240, 2480], nhan = [
    cham(0, 0, 9.4, M.trang) + cham(0, 0, 8, '#7fb6d6') + mien('M-7 4.500L-1-5L5 4.500Z', CAT) + mien('M-1-5L5 4.500H1Z', '#c99a4e'),
    hop(-8.6, -9.4, 8.6, 9.4, 2, M.trang) + hop(-7.2, -8, 7.2, 8, 1.4, M.tia) + mien('M0-6.500L1.500 0L4.500 6.500H2Q0 3-2 6.500H-4.500L-1.500 0Z', M.kem),
    cham(0, 0, 9.4, M.trang) + cham(0, 0, 8, VANG) + mien('M-7.600 2.500Q0-1 7.600 2.500A8 8 0 0 1-7.600 2.500Z', '#5b9fd0') + vach('M1 2.500Q2-2 0-4', GO_DAM, 1.6) + vach('M0-4Q-4-6-5.500-2.500M0-4Q4-6.500 6-3M0-4L-1-7', M.luc, 1.8)]
  Object.assign(DO_THEM, {
    /** Ba nhãn dán du lịch trên thân vali, hiện lần lượt ở giây a, b, c: 'nhanvali 2.3 5 7.8'. */
    nhanvali: (k, ...a) => [{ lop: 'truoc', thu: 1, goc: [0, -20], ve: a.map(() => '<g></g>').join(''), song: (g, t) => a.forEach((v, i) => { const u = t - v; const e = g.children[i]; sua1(e, u < 0 ? '' : nhan[i]); e.setAttribute('transform', `translate(${[-18, 1, 18.5][i]} ${[-19, -22, -18][i]}) rotate(${[-12, 6, 14][i]}) scale(${r2(1 + 1.6 * (1 - muot(u / 0.2)))})`) }) }],
  })
  const MOC = [[0, -560], [0.7, -540], [1.9, -40], [3.0, 40], [4.6, 1200], [5.75, 1280], [7.3, 2440], [8.0, 2480], [20, 2480]]
  const gay1 = (t) => { let i = 0; while (i < MOC.length - 2 && t >= MOC[i + 1][0]) i++; const [a, b] = [MOC[i], MOC[i + 1]]; return tron(a[1], b[1], kep((t - a[0]) / (b[0] - a[0]))) }, troiQua = (t) => { let s = 0; for (let i = -4; i <= 4; i++) s += gay1(Math.max(0, t + i * 0.075)); return s / 9 }
  const canhXa = () => {
    const Y = 800, thap = (x, w, h) => mien(`M${x - w} ${Y + 8}L${x} ${Y - h}L${x + w} ${Y + 8}Z`, '#dcae5e') + mien(`M${x} ${Y - h}L${x + w} ${Y + 8}H${x + w * 0.34}Z`, '#bd8a42') + vach([0.3, 0.52, 0.74].map((k) => `M${f(x - w * k * 0.86)} ${f(Y - h * (1 - k))}H${f(x + w * k * 0.2)}`).join(''), '#c79a4c', 7), T = NOI[1] + 300, tc = '#7d5a48', B = NOI[2]
    // Tháp cao: hai chân cong, ba tầng sàn
    const chan = (s) => `M${T + s * 170} ${Y + 6}C${T + s * 104} ${Y - 170} ${T + s * 50} ${Y - 330} ${T + s * 13} ${Y - 640}L${T} ${Y - 700}V${Y - 330}C${T + s * 30} ${Y - 250} ${T + s * 60} ${Y - 130} ${T + s * 92} ${Y + 6}Z`
    let l = ''; for (let i = 0; i < 7; i++) { const y = Y - 330 - i * 40, w = 44 - i * 5; l += `M${T - w} ${y}L${T + w} ${y - 34}M${T + w} ${y}L${T - w} ${y - 34}` }
    return mien(`M-1500 ${Y + 4}Q-300 ${Y - 26} 200 ${Y + 2}T860 ${Y + 6}V1040H-1500Z`, CAT) + cham(660, 210, 66, VANG) + thap(520, 190, 250) + thap(250, 330, 520)
      + mien(`M600 1040C760 990 800 ${Y + 4} 1010 ${Y}Q1500 ${Y - 22} 2300 ${Y + 6}V1040Z`, CO) + [[1010, 1], [1130, 0.75], [1900, 1.05], [2020, 0.8]].map(([x, k]) => G(x, Y + 12, 0, k, hop(-12, -70, 12, 0, 4, GO_DAM) + mien(outline([[0, -236], [58, -200], [78, -130], [50, -66], [0, -56], [-50, -66], [-76, -130], [-56, -202]]), M.luc))).join('') + mien(chan(-1) + chan(1), tc) + vach(l, '#a07a63', 5) + hop(T - 76, Y - 342, T + 76, Y - 318, 5, '#5f4234') + hop(T - 118, Y - 178, T + 118, Y - 150, 5, '#5f4234') + vach(`M${T} ${Y - 700}V${Y - 745}`, tc, 7) + may(1880, 220, 0.9) + may(1290, 300, 0.7)
      + mien(`M2040 ${Y + 60}C2090 ${Y - 20} 2110 ${Y - 130} 2230 ${Y - 130}H4200V${Y + 60}Z`, '#5b9fd0') + mien(`M1960 ${Y + 60}C1990 ${Y - 90} 2060 ${Y - 190} 2150 ${Y - 186}C2250 ${Y - 180} 2270 ${Y - 60} 2380 ${Y + 60}Z`, '#8fae78') + vach([[2330, 700], [2560, 726], [2760, 694], [2960, 730], [2290, 746]].map(([x, y]) => `M${x} ${y}q22-14 44 0t44 0`).join(''), '#a9d5ea', 7) + mien(`M2660 690H2790L2764 718H2684Z`, M.trang) + mien('M2722 680V560L2790 676ZM2712 680V590L2664 676Z', M.kem) + mien(`M1830 1040C1990 990 2030 ${Y + 10} 2230 ${Y + 2}Q2500 ${Y - 6} 4200 ${Y + 4}V1040Z`, '#f0d9a0') + cham(B + 830, 200, 66, VANG)
  }
  CANH.旅 = {
    lon: 4.5, dat: 912, D: 10,
    vai: { dua: { ai: 'caydua', x: 2700, y: 850, lon: 0.76, rieng: 1 }, vali: { ai: 'vali', x: 262, lon: 0.86, them: ['nhanvali ' + DAN.join(' ')] }, muc: { ai: 'dukhach', x: 640, them: ['mieng -48:1.3 1.2 cuoi 8.1 cuoito 9.6 0'] } },
    dien: ['0.6 muc nhin phai', '2 muc nhin trai', '2.35 vali mat vui 0.8', '3.1 muc nhin phai', '4.75 muc nhin trai', '5.1 vali mat vui 0.8', '5.8 muc nhin phai', '7.5 muc nhin trai', '7.9 vali mat vui 1.8', '8.2 muc nhin ta', '8.3 muc mat vui 1.5', '8.35 muc nhay 1 18', '0.8 vali nhin phai'],
    sua(the, ta, vai) {
      const X = troiQua(ta), v = kep((troiQua(ta + 0.06) - troiQua(ta - 0.06)) / 0.12 / 420), q = X * 0.62 + 400, p = the.muc, w = the.vali; this.X = X; this.v = v
      datChan(vai, the, 'muc', 640, 912, q, kep(v * 1.6), 34); p.rot += 4 * v; p.nhinRot *= 0.5
      const lan = muot(ta / 0.9) ; w.rot += 21 * lan * (1 - 0.0 * v) ; w.nhinRot *= 0.2; w.dy -= Math.abs(S(X / 38)) * 1.6 * v; w.q += 0.1 * DAN.reduce((s, a) => s + rung(ta, a + 0.12, 20, 7), 0)
      tayToi(vai, the, 'muc', 'T', vai.vali.m.raSan(w, [0, -92]), khoang(ta, 0.35, 9.8, 0.35), { k: 0.4, dai: 40, tr: 1 })
      p.tay.P = phaTay(p.tay.P, { c: [46 + 6 * S(X / 60), -30], k: 0.9, nghi: false }, v)
      const d = vai.dua.m; d.x = NOI[2] + 212 - X; the.dua.hien = d.x < 1300 && ta < 9.95 ? kep((9.9 - ta) / 0.25) : 0; the.dua.dat = 0
    },
    dung(x) {
      const nen = el(x.sau, 'path', { d: 'M0 0H1024V1024H0Z', fill: TROI }), g = el(x.sau, 'g'), t = el(x.truoc, 'g'); g.innerHTML = canhXa()
      return (ta, the, { hien }) => {
        const h = kep(hien); nen.style.opacity = g.style.opacity = r2(h); g.setAttribute('transform', `translate(${f(-this.X)} 0)`); const P = (i) => x.vai.vali.m.raSan(the.vali, [[-18, 1, 18.5][i], -20])
        sua1(t, DAN.map((a, i) => toe(...P(i), (ta - a - 0.15) / 0.32, { r: 38, d: 52, n: 8, w: 10 })).join('') + bui(210, 916, (ta * 1.8) % 1, 0.8 * this.v, -1))
      }
    },
  }
}
