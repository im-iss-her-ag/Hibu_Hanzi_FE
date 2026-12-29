/* ĐỘNG TỪ · Đông người: 拥 集 散 聚 排 挤 升 降 婚 祝 贺 隔 旅   (giao-viec-11.md, V22)
   Đã vẽ: 拥 排 挤 升 降 旅; mẻ 3 ở khối cuối tệp: 集 散 聚 婚 祝 贺 隔.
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
    lon: 2.8, dat: 884, D: 9.4,
    vai: { v: { ai: 'muctinh', x: 300, them: ['aomau nghe', 'mieng -37:1.2 2.4 bi 8.9 0'] }, l: { ai: 'muctinh', x: 600, them: ['aomau luc', 'mieng -37:1.2 2.5 ngang 8.9 0'] }, x: { ai: 'muctinh', x: 450, them: ['aomau cham', 'mieng -37:1.2 2.4 bi 8.9 0'] }, muc: { ai: 'muctinh', x: 850, y: 966, lon: 1.2, them: ['aomau hong', 'mieng -37:1.2 1.7 rang 3.2 0 4.4 luon 8.9 0'] } },
    dien: ['0.6 muc nhin trai', '0.7 v nhin muc', '0.8 x nhin muc', '0.8 l nhin muc', '1.75 muc mat chat 1.4', '1.9 v mat hoang 0.8', '1.9 x mat tron 0.8', '1.9 l mat tron 0.8', '2.7 x mat chat 0.8', '2.7 l mat chat 0.8', '3.1 muc nhin ta', '3.2 muc mat vui 0.35', '3.55 muc mat tron 0.7', '4.35 muc mat chat 1.1', '4.4 v mat chat 1.3', '4.4 x mat chat 1.3', '4.4 l mat chat 1.3', '6 v mat do 2.8', '5.8 x mat do 3', '6.2 l mat do 2.6', '5.5 muc mat do 1.3', '6.8 muc nhin ta', '6.9 muc mat vui 2'],
    sua(the, ta, vai) {
      // u: mực đã lách vào tới đâu. Hai cú hích rồi mới lọt. ep: cửa khép, cả đám dồn lại.
      const u = 0.45 * muot((ta - 1.75) / 0.25) + 0.55 * muot((ta - 2.35) / 0.35), ep = muot((cuaLuc(ta) - 0.5) / 0.5), r = 2.2 * S(ta * 31) * (khoang(ta, 1.75, 2.8, 0.1) + 0.7 * khoang(ta, 4.1, 4.8, 0.15)) + 0.5 * S(ta * 3)
      buoc(vai, the, 'muc', ta, [[0, 850, 966, 1], [1.0, 850, 966, 1], [1.7, 742, 932, 0.96], [2.35, 664, 902, 0.9], [2.7, 630, 884, 0.833]], { nhanh: 0.7 })
      const m = the.muc, dat = (k, X, Y, q, rot) => { const v = vai[k].m, p = the[k]; v.x = X; v.y = Y; p.q += q; p.rot += rot + r * 0.7 * (k === 'x' ? 1 : -1); p.nhinRot *= 0.3; p.dat = 0 }
      // Ba con đứng một hàng đã kín chỗ; mực lách vào thì cả hàng bị ép gầy đi và cao lên.
      const gay = -0.06 - 0.2 * u - 0.07 * ep; dat('v', tron(300, 264, u) + 6 * ep, 884, gay, -2.5 * u); dat('x', tron(450, 388, u) + 4 * ep, 884, gay, -1.5 * u); dat('l', tron(600, 509, u) - 4 * ep, 884, gay, 1.5 * u)
      vai.muc.m.x -= 8 * ep
      m.nhinRot *= 0.3; m.rot += r * 1.4 - 9 * khoang(ta, 1.7, 2.6, 0.15) + 4 * ep; m.q += -0.26 * muot((ta - 1.75) / 0.9) - 0.07 * ep + 0.06 * rung(ta, KEP[0], 22, 5) + 0.06 * rung(ta, KEP[1], 22, 4)
      const d = khoang(ta, 1.5, 2.7, 0.2); for (const t of ['T', 'P']) m.tay[t] = phaTay(m.tay[t], { c: t === 'T' ? [-44, -18] : [40, -16], k: 0.6, dai: 46, nghi: false }, d)
      const a = khoang(ta, 2.65, 9.1, 0.25); m.tay.T = phaTay(m.tay.T, { c: [-20, -13], k: 1, tr: 1, nghi: false }, a); m.tay.P = phaTay(m.tay.P, { c: [24, -14], k: 1, nghi: false }, a)
      for (const k of ['x', 'l', 'v']) { the[k].tay.T = { c: [-24, -13], k: 0.8, nghi: false }; the[k].tay.P = { c: [24, -13], k: 0.8, nghi: false } }
      m.dat = 1 - muot((ta - 2.3) / 0.4)
    },
    dung(x) {
      const san = nenDat(x, 900), nut = el(x.sau, 'g'), tm = DO_CANH.thangMay(x), t = el(x.truoc, 'g'); x.vai.muc.m.g.parentNode.append(x.vai.muc.m.g)
      return (ta, the, { hien }) => {
        const h = kep(hien), k = cuaLuc(ta); san(h); tm(h, { tang: 1, cua: k }); sua1(nut, G(806, 560, 0, nay(h), hop(-34, -62, 34, 62, 14, THEP) + cham(0, -24, 19, VANG) + cham(0, 26, 19, M.kem)))
        // Lúc chưa lọt vào trong thì mực đứng trước khung thang máy
        const g = x.vai.muc.m.g, truoc = ta < 2.45; if (truoc && g.parentNode !== x.truoc) x.truoc.insertBefore(g, t); else if (!truoc && g.parentNode === x.truoc) x.vai.x.m.g.after(g)
        let d = ''; for (const [a, X] of [[1.95, 480], [2.55, 470]]) d += toe(X + 80, 500, (ta - a) / 0.3, { r: 40, d: 70, n: 7, g0: -80, g1: 80 })
        d += toe(450, 660, (ta - KEP[0] - 0.05) / 0.32, { r: 30, d: 70, n: 8 }) + toe(450, 660, (ta - KEP[1]) / 0.32, { r: 30, d: 70, n: 8 })
        // Má bẹp dí vào kính: hai đĩa hồng dẹt có vệt sáng của mặt kính.
        const bep = muot((ta - 4.35) / 0.25) * (1 - muot((ta - 8.9) / 0.3))
        if (bep > 0.02) for (const n of ['v', 'l', 'x', 'muc']) { const m = x.vai[n].m; for (const b of [-1, 1]) { const [X, Y] = m.raSan(the[n], [b * 21, -36]), r = 6 * m.s * bep; d += `<ellipse cx="${f(X)}" cy="${f(Y)}" rx="${f(r)}" ry="${f(r * 0.76)}" fill="#ee7f92"/>` + vach(`M${f(X - r * 0.5)} ${f(Y - r * 0.18)}L${f(X - r * 0.1)} ${f(Y - r * 0.46)}`, M.trang, 4) } }
        // Một cái tua kẹt ở khe cửa, thò ra ngoài ngọ nguậy
        const z = muot((ta - 4.15) / 0.3) * h; if (z > 0.02) { const w = S(ta * 7) * khoang(ta, 4.6, 8.8, 0.3), v = S(ta * 7 - 1) * khoang(ta, 4.6, 8.8, 0.3), p = khucTua([450, 800], [450 - 70 * z, 800 - 10 * v], [450 - 90 * z, 800 + 70 * z + 16 * w], (q) => rongTay(17, 12, 9)(q) * z); d += mien(p, M.muc, `stroke="${GIAY}" stroke-width="10" stroke-linejoin="round" paint-order="stroke"`) }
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
  const HANG24 = [392, 568, 740, 908], Y_HANG = 790
  CANH.排 = {
    lon: 2.4, dat: Y_HANG, D: 10,
    vai: { ban: { ai: 'laiban', x: 175, y: 750, lon: 1.1, rieng: 1 }, a: { ai: 'muctinh', x: HANG24[0], them: ['aomau nghe', 'kemcay T'] }, muc: { ai: 'muctinh', x: HANG24[1], lon: 1.2, them: ['kemcay T', 'mieng -38:1.3 2.6 0 5.2 hato 6.1 cuoito 9.6 0'] }, c: { ai: 'muctinh', x: HANG24[2], them: ['aomau cham'] }, d: { ai: 'muctinh', x: HANG24[3], them: ['aomau luc'] }, e: { ai: 'muctinh', x: 1160, rieng: 1, them: ['aomau tia'] } },
    dien: ['0.3 ban nhin phai', '0.5 a nhin trai', '0.5 muc nhin trai', '0.5 c nhin trai', '0.5 d nhin trai', '1.4 a mat vui 2', '1.45 ban mat vui 0.8', '3 e mat vui 1', '3.9 e nhin trai', '5.3 muc nhin trai', '6.2 ban mat vui 0.8', '6.3 muc mat vui 3.3', '7.5 muc nhin ta'],
    sua(the, ta, vai) {
      the.ban.hien = khoang(ta, 0.3, 9.8, 0.35); the.ban.dat = 0; const B = (k, K, o) => buoc(vai, the, k, ta, K, o), [n0, n1] = NHICH, b = 0.42, h = 0.13, Y = Y_HANG, [o0, o1, o2, o3] = HANG24
      // Mua xong thì bước xuống lối trước mặt hàng rồi đi ra, không len qua ai.
      B('a', [[0, o0, Y], [1.6, o0, Y], [2.15, 290, 998], [3.35, -170, 998]])
      B('muc', [[0, o1, Y], [n0, o1, Y], [n0 + b, o0, Y], [6.4, o0, Y], [7.1, 232, 998]])
      B('c', [[0, o2, Y], [n0 + h, o2, Y], [n0 + h + b, o1, Y], [n1 + h, o1, Y], [n1 + h + b, o0, Y]])
      B('d', [[0, o3, Y], [n0 + 2 * h, o3, Y], [n0 + 2 * h + b, o2, Y], [n1 + 2 * h, o2, Y], [n1 + 2 * h + b, o1, Y]])
      // Khách mới tới đứng vào cuối hàng, rồi cũng nhích theo.
      the.e.hien = ta > 2.8 && ta < 9.9 ? kep((9.9 - ta) / 0.25) : 0; B('e', [[0, 1140, Y], [2.85, 1140, Y], [3.8, o3, Y], [n1 + 3 * h, o3, Y], [n1 + 3 * h + b, o2, Y]])
      const tay = (k, a) => { const p = the[k], u = khoang(ta, a - 0.25, a + 0.1, 0.18), g = muot((ta - a) / 0.35); tayToi(vai, the, k, 'T', [316, 652], u, { dai: 56 }); p.tay.T = phaTay(p.tay.T, { c: [-45, -47], k: 0.9, nghi: false }, g * (1 - u)) }
      tay('a', MUA[0]); tay('muc', MUA[1]); for (const a of MUA) tayToi(vai, the, 'ban', 'P', [292, 638], khoang(ta, a - 0.45, a + 0.15, 0.22), { dai: 50, tr: 1 })
      for (const k of ['c', 'd', 'e']) the[k].q += 0.05 * rung(ta, n1 + 0.75, 16, 5)
      const vui = khoang(ta, 7.3, 9.6, 0.3); the.muc.dy -= 9 * Math.abs(S((ta - 7.3) * 4)) * vui
    },
    dung(x) {
      const san = nenDat(x, 750), s = el(x.sau, 'g'), q = el(null, 'g'), t = el(x.truoc, 'g'); s.innerHTML = `<g transform="translate(0 -40)">${quaySau()}</g>`; q.innerHTML = `<g transform="translate(0 -40)">${quayTruoc()}</g>`; x.vai.ban.m.g.after(q)
      for (const [k, a] of [['a', MUA[0]], ['muc', MUA[1]]]) for (const c of x.vai[k].m.mon) if (c.lop === 'cam') c.sang = (ta) => (ta >= a ? 1 : 0)
      // Vạch chờ kẻ sẵn trên đất: mốc đứng yên để thấy cả hàng nhích đúng một bước
      const vc = el(x.sau, 'path', { d: HANG24.map((X) => `M${X - 50} ${Y_HANG + 14}H${X + 50}`).join(''), stroke: M.trang, 'stroke-width': 10, 'stroke-linecap': 'round' })
      return (ta, the, { hien }) => {
        const h = kep(hien); san(h); vc.style.opacity = s.style.opacity = q.style.opacity = r2(h); xepLop(x, ['c', 'd', 'e', 'a', 'muc'])
        let d = ''; for (const a of MUA) { const k = khoang(ta, a - 0.4, a + 0.001, 0.12); if (ta < a) d += G(302, 630, 6, k * 0.66, DO_CANH.muaBan.kem(M.hongNhat, M.trang, M.hong)) }
        // Mũi tên trên đầu: cả hàng nhích lên một bước.
        for (const n of NHICH) { const k = khoang(ta, n - 0.05, n + 0.75, 0.15); if (k > 0.02) for (const X of [HANG24[1], HANG24[2]]) d += G(X - 30 * muot((ta - n) / 0.6), 420, 0, k, vach('M40 0H-34M-8-28L-38 0L-8 28', M.trang, 30) + vach('M40 0H-34M-8-28L-38 0L-8 28', M.son, 17)) }
        sua1(t, d)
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

  /* ================= Mẻ 3: 集 散 聚 婚 祝 贺 隔 ================= */
  {
    const { bongThoai } = DO_CANH.dt, { khoa } = DO_CANH.may, M = MAU_SAC, VN = vienGiay(9)
    const H = (x, y, s, g = 0, k = 1) => G(x, y, g, k, s)
    const mo = (a, s) => (a <= 0.01 || !s ? '' : a >= 0.99 ? s : `<g opacity="${r2(a)}">${s}</g>`)
    const lop = (x, cha = x.truoc) => { const g = el(cha, 'g'); return (s) => sua1(g, s) }
    const net = (d, mau = M.muc, w = 8) => vach(d, mau, w)
    const giuChan = (p) => { const g = ((p.rot + p.nhinRot) * PI) / 180, c = C(g), d = S(g); p.chan = (i, [x, y]) => [x * c + y * d, y * c - x * d] }
    const buong = (p, t, c, u = 1, o = {}) => { p.tay[t] = phaTay(p.tay[t], { c, k: 0.6, nghi: false, ...o }, u) }
    const anTay = (p, t) => { p.tay[t] = { c: [phia(t) * 14, -38], k: 0.1, dai: 1, nghi: false } }
    /* Vẽ lại tua của một con đè lên đồ đang cầm, có viền giấy. */
    const de = (x, ten, tays = 'TP', cha = x.truoc) => {
      const m = x.vai[ten].m, g = el(cha, 'g', { 'stroke-linejoin': 'round' }); for (const t of tays) { const h = '#' + m.tay[t].da.id; el(g, 'use', { href: h, stroke: 'var(--giay)', 'stroke-width': f(9 / m.s) }); el(g, 'use', { href: h }) }
      return (ta, the, D, k) => { g.style.display = k ? '' : 'none'; if (k) DO_CANH.theo(g, m, the[ten], ta, D) }
    }
    const qua = (Q, n = 9) => { const P = [Q[0]]; for (let i = 0; i < Q.length - 1; i++) { const a = Q[i - 1] ?? Q[i], b = Q[i], c = Q[i + 1], d = Q[i + 2] ?? c; for (let j = 1; j <= n; j++) { const u = j / n; P.push([0, 1].map((k) => 0.5 * (2 * b[k] + (c[k] - a[k]) * u + (2 * a[k] - 5 * b[k] + 4 * c[k] - d[k]) * u * u + (3 * b[k] - a[k] - 3 * c[k] + d[k]) * u * u * u))) } } return P }
    const tua = (Q, k = 1, w = [25, 15]) => {
      if (k < 0.04) return ''
      const P = qua(Q), L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1]))
      const het = L.at(-1) * Math.min(1, k), Qs = P.filter((_, i) => L[i] <= het), T = [], R = []
      if (Qs.length < 2) return ''
      Qs.forEach((q, i) => { const a = Qs[Math.max(0, i - 1)], b = Qs[Math.min(Qs.length - 1, i + 1)], h = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, tx = (b[0] - a[0]) / h, ty = (b[1] - a[1]) / h, W = tron(w[0], w[1], L[i] / (het || 1)); T.push([q[0] - ty * W, q[1] + tx * W]); R.push([q[0] + ty * W, q[1] - tx * W]) })
      const d = 'M' + [...T, ...R.reverse()].map(([a, b]) => `${f(a)} ${f(b)}`).join('L') + 'Z', dau = (q, r, mau) => cham(f(q[0]), f(q[1]), r, mau)
      return mien(d, GIAY, `stroke="${GIAY}" stroke-width="12" stroke-linejoin="round"`) + dau(Qs.at(-1), w[1] + 6, GIAY) + mien(d, 'var(--muc)') + dau(Qs.at(-1), w[1], 'var(--muc)') + dau(Qs[0], w[0], 'var(--muc)')
    }
    const timVe = (mau = '#e2736a') => mien('M0 40C-54 6-52-42-21-42C-7-42 0-30 0-23C0-30 7-42 21-42C52-42 54 6 0 40Z', mau, VN)
    const saoVe = (r, mau = VANG) => mien(goc(Array.from({ length: 10 }, (_, i) => { const a = (i * PI) / 5 - PI / 2, d = i % 2 ? r * 0.48 : r; return [C(a) * d, S(a) * d, 3] })), mau, VN)
    const laVe = () => mien('M-46 0C-30-34 18-36 48-6C20 28-28 30-46 0Z', '#6e9a52', VN) + net('M-44 0H40M-12 0L6-16M8 0L26 14', '#4d7040', 5) + net('M-46 0L-62 8', '#4d7040', 7)
    const matNho = (y, x = 14, r = 6.5) => [-1, 1].map((s) => cham(s * x, y, r, M.trang) + cham(s * x, y + 1, r * 0.55, M.muc)).join('')

    /* ================= 集 散: cùng năm con, cùng một hàm vị trí, chạy ngược nhau ================= */
    const TEN = ['a', 'b', 'c', 'd', 'e'], AO5 = ['nghe', 'luc', 'cham', 'tia', 'hong']
    const RAI = [[150, 404], [874, 404], [150, 932], [874, 932], [512, 964]], KHOI = [[422, 626], [602, 626], [334, 806], [690, 806], [512, 806]]
    /** u = 0: rải bốn góc và mép dưới; u = 1: đứng thành khối hai hàng. Trả về [x, y, quãng đường đã đi]. */
    const viTri = (i, u) => { const [a, b] = RAI[i], [c, d] = KHOI[i]; return [tron(a, c, u), tron(b, d, u), (c - a || (d - b) * 0.6) * u] }
    const vai5 = (them) => Object.fromEntries(TEN.map((k, i) => [k, { ai: 'muctinh', x: RAI[i][0], y: RAI[i][1], them: [`aomau ${AO5[i]}`, ...(them[i] ?? [])] }]))
    const coiVe = (ta, rung1) => hop(-20, -30, 92, 16, 14, '#b9c6cc', VN) + cham(-18, 14, 56, '#b9c6cc', VN) + cham(-18, 14, 22, '#8a989f') + net('M-44-34q-6-26 20-28', '#8a989f', 11) + hop(78, -34, 100, 20, 6, '#8a989f') + matNho(-12, 22, 14) + (rung1 > 0.05 ? [[-1, -60], [-1, 0], [-1, 60], [1, -52], [1, 30]].map(([s, y], i) => { const v = (((ta * 2.4 + i * 0.23) % 1) + 1) % 1; return `<g opacity="${r2(1 - v)}">${net(`M${f(s * (110 + 46 * v) + (s > 0 ? 20 : 0))} ${f(y - 18)}q${s * 20} 18 0 36`, M.son, 12)}</g>` }).join('') : '')
    const chuongVe = (ta) => net('M0-78v-26', GO_DAM, 14) + mien(outline([[0, -84], [30, -74], [42, -40], [48, 12], [66, 34, 0.4], [-66, 34, 0.4], [-48, 12], [-42, -40], [-30, -74]]), VANG, VN) + hop(-70, 26, 70, 44, 9, '#d99a22', VN) + cham(f(26 * S(ta * 19)), 56, 17, '#8a6b20', VN) + matNho(-30, 19, 13)
    const bonMuiTen = (ta, tam, huong, d, k) => tam.map(([x, y], i) => DO_CANH.muiTen(x, y, huong[i], d, k * (1 + 0.13 * Math.max(0, S(ta * 7.5))))).join('')

    Object.assign(CANH, {
      集: {
        lon: 2.8, dat: 930, D: 8.4,
        vai: vai5([['mieng 0 0 6.2 cuoi 8.4'], ['mieng 0 0 6.2 cuoi 8.4'], ['mieng 0 0 6.2 cuoi 8.4'], ['mieng 0 0 6.2 cuoi 8.4'], ['kemcay T', 'mieng 0 0 6.2 cuoi 8.4']]),
        dien: ['0 a mat ngu 1.3', '0.2 b nhin phai', '0.2 b mat vui 1.1', '0.2 c nhin xuong', '0.2 d nhin trai', '1.32 a mat tron 0.6', '1.32 b mat tron 0.6', '1.32 c mat tron 0.6', '1.32 d mat tron 0.6', '1.32 e mat tron 0.6', '3.5 a nhin ta', '3.5 b nhin ta', '3.5 c nhin ta', '3.5 d nhin ta', '3.5 e nhin ta', '6.2 a mat chat 2.2', '6.2 b mat chat 2.2', '6.2 c mat chat 2.2', '6.2 d mat chat 2.2', '6.2 e mat chat 2.2'],
        sua(the, ta, vai) {
          TEN.forEach((k, i) => {
            const u = muot((ta - 1.65 - i * 0.07) / 1.55), [X, Y, q] = viTri(i, u), p = the[k], dang = xung(u, 0, 1) > 0 ? Math.min(1, xung(u, 0, 1) * 3) : 0
            datChan(vai, the, k, X, Y, q, dang, 38); p.dat = 1
            p.q += 0.1 * rung(ta, 1.34, 18, 5) - 0.02; p.dy -= 14 * xung(ta, 1.3, 1.6)
            if (i < 4) p.rot += Math.sign(KHOI[i][0] - RAI[i][0]) * 7 * dang
            const tre = len(ta, 3.3, 0.3); p.nhinRot *= 1 - tre
            /* Dậm chân nghiêm, cả khối cùng nhịp. */
            const dam = khoang(ta, 6.1, 8.2, 0.2), b = Math.abs(S((ta - 6.1) * PI * 1.8)); p.dy -= 11 * dam * b; p.q += 0.07 * dam * (1 - b) ** 4
          })
        },
        dung(x) {
          const san = lop(x, x.sau), ve = lop(x), tc = de(x, 'c', 'TP')
          for (const q of x.vai.e.m.mon) if (q.lop === 'cam') q.sang = (t) => (t < 1.45 ? 1 : 0)
          return (ta, the, { hien }) => {
            const h = kep(hien)
            san(mo(h, E(512, 790, f(310 * len(ta, 2.6, 0.7)), f(70 * len(ta, 2.6, 0.7)), '#d9cba8')))
            let s = ''
            const boi = 1 - len(ta, 1.5, 0.25)
            if (boi > 0.01) {
              const [ax, ay] = x.vai.a.m.raSan(the.a, [34, -100]); for (let i = 0; i < 3; i++) { const v = (ta * 0.8 + i / 3) % 1; s += mo(boi * Math.min(1, (1 - v) * 2.5), so(ax + 40 * v, ay - 70 * v, 'z', 30 + 30 * v, M.muc)) }
              const nb = Math.abs(S(ta * 4.6)); s += mo(boi, H(752, 366 - 190 * nb, cham(0, 0, 36, M.cam, VN) + net('M-32-12Q0 4 32-12', M.trang, 7)))
              const [cx, cy] = x.vai.c.m.raSan(the.c, [0, -18]); s += mo(boi, H(cx, cy, hop(-76, -34, 76, 34, 8, M.lam, VN) + hop(-68, -28, -4, 28, 4, M.trang) + hop(4, -28, 68, 28, 4, M.trang) + net('M-56-10h40M-56 8h40M16-10h40M16 8h40', '#a39d8e', 5)))
              const vo = Math.abs(S(ta * 17)); s += mo(boi, H(706 + 26 * S(ta * 3), 742 + 30 * S(ta * 4.3), [-1, 1].map((d) => E(d * 17 * (0.4 + 0.6 * vo), -6, 18 * (0.4 + 0.6 * vo), 22, M.tia)).join('') + hop(-4, -20, 4, 16, 4, M.muc)))
            }
            const c = khoang(ta, 1.1, 2.6, 0.2)
            if (c > 0.01) s += H(496 + 3 * S(ta * 60) * khoang(ta, 1.3, 2.1, 0.1), 176, coiVe(ta, khoang(ta, 1.3, 2.3, 0.1)), -6, nay(c))
            const mt = khoang(ta, 3.6, 8.3, 0.01) * nay(kep((ta - 3.6) / 0.35))
            if (ta > 3.6 && ta < 6.1) s += bonMuiTen(ta, [[168, 236], [856, 236], [160, 876], [864, 876]], [43, 137, -43, -137], 230, mt)
            else if (ta >= 6.1) s += bonMuiTen(0, [[168, 236], [856, 236], [160, 876], [864, 876]], [43, 137, -43, -137], 230, 1)
            const dam = khoang(ta, 6.1, 8.2, 0.2)
            if (dam > 0.5) { const n = Math.floor((ta - 6.1) * 1.8), v = (ta - 6.1) * 1.8 - n; if (n > 0) s += bui(512, 812, v * 0.9, 1.6) }
            ve(mo(h, s)); tc(ta, the, this.D, h > 0.5 && ta < 1.55 ? 1 : 0)
          }
        },
      },
      散: {
        lon: 2.8, dat: 930, D: 8.4,
        vai: vai5([['mieng 0 0 5.9 cuoito 8.4'], ['mieng 0 0 5.9 cuoito 8.4'], ['mieng 0 0 5.9 cuoito 8.4'], ['mieng 0 0 5.9 cuoito 8.4'], ['mieng 0 0 5.9 cuoito 8.4']]),
        dien: ['1.22 a mat tron 0.6', '1.22 b mat tron 0.6', '1.22 c mat tron 0.6', '1.22 d mat tron 0.6', '1.22 e mat tron 0.6', '3.7 a nhin ta', '3.7 b nhin ta', '3.7 c nhin ta', '3.7 d nhin ta', '3.7 e nhin ta', '5.9 a mat vui 2.5', '5.9 b mat vui 2.5', '5.9 c mat vui 2.5', '5.9 d mat vui 2.5', '5.9 e mat vui 2.5'],
        sua(the, ta, vai) {
          TEN.forEach((k, i) => {
            const w = muot((ta - 1.55 - i * 0.07) / 1.7), [X, Y, q] = viTri(i, 1 - w), p = the[k], dang = Math.min(1, xung(w, 0, 1) * 3)
            datChan(vai, the, k, X, Y, q, dang, 38); p.dat = 1
            p.q += 0.1 * rung(ta, 1.24, 18, 5) - 0.02; p.dy -= 14 * xung(ta, 1.2, 1.5)
            if (i < 4) p.rot -= Math.sign(KHOI[i][0] - RAI[i][0]) * 8 * dang
            const vay = len(ta, 5.9 + i * 0.08, 0.3), s = i === 0 || i === 2 ? 1 : -1
            buong(p, s > 0 ? 'P' : 'T', [s * (44 + 10 * S(ta * 11 + i)), -84 + 4 * C(ta * 11 + i)], vay, { k: 0.7 }); p.rot += 3 * S(ta * 11 + i) * vay
          })
        },
        dung(x) {
          const san = lop(x, x.sau), ve = lop(x)
          return (ta, the, { hien }) => {
            const h = kep(hien)
            san(mo(h, E(512, 790, f(310 * (1 - len(ta, 2.2, 0.9))), f(70 * (1 - len(ta, 2.2, 0.9))), '#d9cba8')))
            let s = ''
            const c = khoang(ta, 0.8, 2.6, 0.2)
            if (c > 0.01) { const rg = khoang(ta, 1.2, 2.3, 0.1); s += H(512, 170, chuongVe(ta * rg), 22 * S(ta * 19) * rg, nay(c)); if (rg > 0.1) for (const d of [-1, 1]) for (let i = 0; i < 2; i++) { const v = (((ta * 2.2 + i * 0.5) % 1) + 1) % 1; s += mo(rg * (1 - v), net(`M${f(512 + d * (100 + 60 * v))} ${f(136)}q${d * 24} 32 0 66`, M.son, 12)) } }
            const mt = nay(kep((ta - 3.6) / 0.35))
            if (ta > 3.6) s += bonMuiTen(ta < 6 ? ta : 0, [[348, 452], [676, 452], [348, 668], [676, 668]], [-137, -43, 137, 43], 176, mt * (1 - len(ta, 6.2, 0.3)))
            if (ta > 5.7) { const u = kep((ta - 5.7) / 2.3), X = tron(-70, 540, 1 - (1 - u) ** 2), nhay = Math.abs(S(u * PI * 3)) * (1 - u); s += H(X, 560 - 130 * nhay, laVe(), 420 * (1 - (1 - u) ** 2) + 14 * S(ta * 3), 1.25) }
            ve(mo(h, s))
          }
        },
      },
    })

    /* ================= 聚: cả nhà tụ quanh nồi lẩu ================= */
    const GHE = { ong: { x: 316, y: 694, tu: 150, t: 0.5 }, ba: { x: 704, y: 694, tu: 874, t: 1.3 }, bo: { x: 114, y: 744, tu: -130, t: 2.1 }, me: { x: 908, y: 744, tu: 1154, t: 2.9 }, emgai: { x: 512, y: 660, tu: 512, t: 3.7 } }
    const DIA = { ong: [270, 812], ba: [754, 812], bo: [126, 752], me: [898, 752], emgai: [512, 882] }
    const monAn = (loai) => E(0, 6, 66, 24, '#b9c6cc') + E(0, 0, 66, 24, M.trang, VN) + E(0, -1, 50, 16, '#e4ecee') + ({
      ong: () => [-30, 0, 30].map((x) => E(x, -8, 19, 13, '#d9707c') + net(`M${x - 10} -8q10 -8 20 0`, '#f6d0d0', 5)).join(''),
      ba: () => [[-28, -10, -30], [-2, -18, 0], [26, -10, 30]].map(([x, y, g]) => H(x, y, E(0, 0, 14, 24, '#6e9a52') + net('M0 18V-12', '#c6dfb0', 4), g)).join(''),
      bo: () => [-26, 4, 30].map((x, i) => net(`M${x - 14} ${-4 - i % 2 * 6}q2 -20 20 -14q14 6 8 16`, '#ee8a4a', 13)).join(''),
      me: () => [-24, 6, 30].map((x, i) => hop(x - 6, -12, x + 6, 2, 4, M.kem) + mien(`M${x - 19} -10Q${x} ${-40 - i % 2 * 8} ${x + 19}-10Z`, '#a8703c')).join(''),
      emgai: () => [-30, -10, 10, 28].map((x, i) => cham(x, -10 - (i % 2) * 8, 13, i % 2 ? '#f3d88a' : M.trang, 'stroke="#d8c48a" stroke-width="3"')).join(''),
    })[loai]()
    const banVe = () => net('M120 900V996M904 900V996', GO_DAM, 40) + mien(goc([[60, 684, 26], [964, 684, 26], [1010, 896, 20], [14, 896, 20]]), '#c48f56', VN) + mien(goc([[14, 892, 2], [1010, 892, 2], [1006, 932, 14], [18, 932, 14]]), GO, VN)
    Object.assign(CANH, {
      聚: {
        lon: 2.75, dat: 850, D: 9,
        vai: {
          ong: { x: 150, y: 694, them: ['mieng 0 cuoi 4.7 cuoito 7.2 cuoi 9'] }, ba: { x: 874, y: 694, them: ['mieng 0 cuoi 4.7 cuoito 7.2 cuoi 9'] }, bo: { x: -130, y: 744, rieng: 1, them: ['mieng 0 cuoi 4.7 cuoito 7.2 cuoi 9'] }, me: { x: 1154, y: 744, rieng: 1, them: ['mieng 0 cuoi 4.7 cuoito 7.2 cuoi 9'] }, emgai: { x: 512, y: 1000, lon: 1.02, rieng: 1, them: ['mieng 0 cuoi 4.7 cuoito 7.2 cuoi 9'] },
          noi: { ai: 'noi', x: 512, y: 836, lon: 0.6 },
        },
        dien: ['0.3 ong nhin phai', '0.3 ba nhin trai', '1.4 ong nhin ba', '2.3 ong nhin bo', '3.1 ba nhin me', '3.9 ong nhin emgai', '3.9 ba nhin emgai', '3.9 bo nhin emgai', '3.9 me nhin emgai', '4.6 ong nhin noi', '4.6 ba nhin noi', '4.6 bo nhin noi', '4.6 me nhin noi', '4.6 emgai nhin noi', '4.7 noi mat vui 4.3', '6.2 ong mat vui 2.8', '6.3 ba mat vui 2.7', '6.4 bo mat vui 2.6', '6.5 me mat vui 2.5', '6.1 emgai mat vui 2.9'],
        sua(the, ta, vai) {
          for (const k in GHE) {
            const g = GHE[k], p = the[k], u = muot((ta - g.t) / 0.7); p.dat = 0
            if (k === 'emgai') { p.hien = kep((ta - g.t) / 0.12); datChan(vai, the, k, 512, tron(1000, g.y, nay(kep((ta - g.t) / 0.55))), 0, 0) }
            else { datChan(vai, the, k, tron(g.tu, g.x, u), g.y, (g.x - g.tu) * u, xung(u, 0, 1) > 0 ? 1 : 0); if (k === 'bo' || k === 'me') p.hien = ta > g.t - 0.02 ? 1 : 0 }
            p.q += 0.1 * rung(ta, g.t + 0.72, 17, 5); p.nhinRot *= 0.4
            const bung = k === 'emgai' ? ta > g.t && ta < g.t + 0.85 : ta < g.t + 0.82
            const s = g.x < 512 ? 1 : -1, trong = s > 0 ? 'P' : 'T', ngoai = s > 0 ? 'T' : 'P'
            if (bung) { buong(p, 'T', [-27, -15], 1, { k: 0.4 }); buong(p, 'P', [27, -15], 1, { k: 0.4 }) }
            else { buong(p, ngoai, [-s * 30, -20], 1, { k: 0.3 }); const gap = len(ta, 4.6, 0.3), v = 0.5 - 0.5 * C((ta - 4.9) * PI * 1.5); buong(p, trong, [s * tron(30, 30 + 4 * v, gap), tron(-22, -16 - 8 * v, gap * khoang(ta, 4.8, 8, 0.2))], gap, { k: 0.4 }) }
          }
        },
        dung(x) {
          const nen = lop(x, x.sau), g = document.createElementNS(NS, 'g'); x.vai.noi.m.g.before(g); g.innerHTML = banVe()
          const nap = x.vai.noi.m.mon.filter((q) => q.lop === 'than' && (q.dong || q.thu === 1)); const hoi = x.vai.noi.m.mon.at(-1); for (const q of [...nap, hoi]) q.sang = () => 0 // mở vung, hơi vẽ riêng cho thấp
          const td = {}; for (const k in GHE) td[k] = de(x, k, 'TP')
          const dia = lop(x), dua = lop(x), tren = {}; for (const k in GHE) tren[k] = de(x, k, GHE[k].x < 512 ? 'P' : 'T')
          return (ta, the, { hien }) => {
            const h = kep(hien); g.style.opacity = r2(h)
            nen(mo(h, E(512, 946, 500, 46, '#d9cba8')))
            let s = '', d = ''
            /* Hơi nước: chỉ lên tới dưới cằm bé. */
            for (let i = 0; i < 5; i++) { const v = (ta * 0.75 + i * 0.2) % 1, X = 452 + i * 30; s += mo(h * S(v * PI), net(`M${X} ${f(700 - 46 * v)}q-13-14 0-27q13-14 0-27`, M.trang, 10)) }
            for (const k in GHE) {
              const q = GHE[k], m = x.vai[k].m, p = the[k], tha = muot((ta - q.t - 0.72) / 0.32), co = k === 'emgai' || k === 'bo' || k === 'me' ? ta > q.t : ta > q.t - 0.2
              if (!co) continue
              const [a, b] = m.raSan(p, [0, -13]), [c, e] = DIA[k]
              s += H(tron(a, c, tha), tron(b, e, tha) - 40 * S(tha * PI), monAn(k), 0, k === 'ong' || k === 'ba' ? nay(kep((ta - q.t + 0.2) / 0.25)) : 1)
              const gap = len(ta, 4.65, 0.3)
              if (gap > 0.02) { const tt = q.x < 512 ? 'P' : 'T', sg = q.x < 512 ? 1 : -1, c0 = p.tay[tt].c ?? [sg * 30, -30], [X, Y] = m.raSan(p, c0), v = 0.5 - 0.5 * C((ta - 4.9) * PI * 1.5), gx = sg * (k === 'emgai' ? 0.35 : 1), goc1 = Math.atan2(tron(1, 0.6, v), gx), dx = C(goc1), dy = S(goc1)
                const que = (o) => `M${f(X - dx * 34 - dy * o)} ${f(Y - dy * 34 + dx * o)}L${f(X + dx * 78 - dy * o * 0.25)} ${f(Y + dy * 78 + dx * o * 0.25)}`
                d += mo(gap, net(que(-9), GIAY, 12) + net(que(9), GIAY, 12) + net(que(-9), '#8a5029', 6) + net(que(9), '#8a5029', 6) + (v > 0.45 ? cham(f(X + dx * 82), f(Y + dy * 82), 17, ['#d9707c', '#6e9a52', '#ee8a4a', '#f3d88a', M.trang][Object.keys(GHE).indexOf(k)], VN) : '')) }
            }
            dia(mo(h, s))
            for (const k in GHE) { const q = GHE[k], bung = k === 'emgai' ? ta > q.t && ta < q.t + 0.85 : ta < q.t + 0.82 && (k === 'ong' || k === 'ba' ? ta > q.t - 0.2 : ta > q.t); td[k](ta, the, this.D, h > 0.5 && bung ? 1 : 0); tren[k](ta, the, this.D, h > 0.5 && ta > 4.8 ? 1 : 0) }
            dua(mo(h, d))
          }
        },
      },
    })

    /* ================= 婚 ================= */
    Object.assign(DO_THEM, {
      /** Váy cưới trắng xoè (dưới miệng). */
      vaycuoi: () => [{ lop: 'ao', thu: 1, goc: [0, -14], ve: mien('M-60-27Q-30-31-12-27Q0-22 12-27Q30-31 60-27V30H-60Z', M.trang) + net('M-60-17Q0-9 60-17', '#d9cfc0', 2.6) + cham(0, -23, 3.4, M.hong) }, { lop: 'truoc', thu: 0, goc: [0, -10], ve: mien('M-34-16C-44-6-50 2-47 6Q-36 1-27 6Q-18 1-9 6Q0 1 9 6Q18 1 27 6Q36 1 47 6C50 2 44-6 34-16Q0-7-34-16Z', M.trang, vienGiay(1.4)) }],
      /** Khăn voan buông sau lưng, vòng hoa trên đỉnh đầu: không che mặt. */
      khanvoan: () => [{ lop: 'sau', thu: 0, goc: [0, -96], lac: 0.7, ve: `<g opacity=".88">${mien(outline([[-14, -112], [14, -112], [34, -88], [46, -48], [52, -8, 0.5], [30, -16], [0, -40], [-30, -16], [-52, -8, 0.5], [-46, -48], [-34, -88]]), '#fbf7ee')}</g>` }, { lop: 'truoc', thu: 1, goc: [0, -96], ve: [[-19, -92, M.hong], [-8, -99, M.trang], [5, -100, M.hong], [17, -93, M.trang]].map(([x, y, m]) => cham(x, y, 6.5, m, 'stroke="#d9a0ac" stroke-width="1.4"') + cham(x, y, 2.2, VANG)).join('') }],
      /** Áo vest xanh đậm, sơ mi trắng, nơ. */
      vestcuoi: () => [{ lop: 'ao', thu: 0, goc: [0, -20], ve: mien('M-60-32Q-30-35-10-33L0-8L10-33Q30-35 60-32V30H-60Z', '#41618f') + mien('M-10-33Q0-30 10-33L0-8Z', M.trang) + net('M-10-33L-3-14M10-33L3-14', '#2b4468', 3) + cham(0, -4, 2.4, M.trang) }, { lop: 'truoc', thu: 0, goc: [0, -31], ve: mien('M0-31L-11-37V-25ZM0-31L11-37V-25Z', M.muc, vienGiay(1.6)) + cham(0, -31, 3, M.muc, vienGiay(1)) }],
    })
    const bohoa = () => mien(goc([[-14, -8, 3], [14, -8, 3], [5, 62, 6], [-5, 62, 6]]), '#6e9a52', VN) + [[-32, -20, M.hong], [30, -22, M.trang], [0, -42, M.trang], [-4, -10, M.hong], [28, 8, M.hong], [-30, 10, M.trang]].map(([x, y, m]) => cham(x, y, 22, m, 'stroke="#d9a0ac" stroke-width="3"') + cham(x, y, 7, VANG)).join('') + mien('M0 34L-22 24V46ZM0 34L22 24V46Z', '#d96a8c')
    const congHoa = () => { let s = net('M168 900V440C168 180 340 108 512 108S856 180 856 440V900', '#5d7a4c', 44); const P = [[168, 800], [168, 660], [168, 520], [180, 390], [214, 286], [282, 200], [384, 134], [512, 108], [640, 134], [742, 200], [810, 286], [844, 390], [856, 520], [856, 660], [856, 800]]; P.forEach(([x, y], i) => { const m = i % 3 === 0 ? M.trang : i % 3 === 1 ? M.hong : '#f3d88a'; s += [0, 1, 2, 3, 4].map((j) => cham(f(x + C(j * 1.257 + i) * 19), f(y + S(j * 1.257 + i) * 19), 16, m)).join('') + cham(x, y, 13, VANG) }); return s }
    const nhanVe = (nua) => { const a = nua > 0 ? 'M0-44A26 44 0 0 1 0 44' : 'M0 44A26 44 0 0 1 0-44'; return net(a, GIAY, 26) + net(a, VANG, 17) + (nua > 0 ? mien(goc([[-16, -52, 2], [-7, -66, 3], [9, -66, 3], [18, -52, 2], [1, -34, 3]]), '#bfe6f5', VN) : '') }
    const R = [2.55, 4.45]
    Object.assign(CANH, {
      婚: {
        lon: 4.35, dat: 930, D: 8.9,
        vai: { re: { ai: 'muctinh', x: 372, y: 930, them: ['vestcuoi', 'mieng 0 cuoi 4.8 cuoito 8.9'] }, dau: { ai: 'muctinh', x: 652, y: 930, them: ['khanvoan', 'vaycuoi', 'mieng 0 cuoi 3.9 cuoito 8.9'] } },
        dien: ['0.4 re nhin ta', '2.4 re nhin dau', '2.4 dau nhin re', '2.6 re mat vui 0.1', '3.95 dau mat vui 1', '4.8 re nhin ta', '4.8 dau nhin ta', '4.9 re mat vui 4', '5 dau mat vui 3.9'],
        sua(the, ta, vai) {
          const tach = khoang(ta, 2.2, 4.75, 0.4), ngh = len(ta, 5.55, 0.5)
          for (const [k, X0, s] of [['re', 372, 1], ['dau', 652, -1]]) {
            const X = X0 - s * 34 * tach - s * 16 * ngh, c = tron(0.8, 1, muot((ta - 0.4) / 1.5))
            const m = vai[k].m; m.s0 ??= m.s; m.s = m.s0 * c; const p = the[k]
            datChan(vai, the, k, X, tron(850, 930, muot((ta - 0.4) / 1.5)), ta * 90, khoang(ta, 0.4, 1.95, 0.15), 26)
            p.rot += s * 6 * ngh + 1.6 * S((ta - 5.6) * 2.4) * ngh; p.q += 0.04 * rung(ta, 4.85, 17, 4); p.dy -= 8 * xung(ta, 4.8, 5.1)
            const trong = s > 0 ? 'P' : 'T', khoac = 1 - len(ta, 2.2, 0.25)
            tayToi(vai, the, k, trong, [512 + s * 26, m.y - (s > 0 ? 66 : 92) * c], khoac, { k: 0.45, tr: 1 })
          }
          const q = the.dau, r = the.re
          /* Cô dâu ôm hoa ở tua ngoài, rồi tung lên. */
          const tung = khoang(ta, 5.75, 6.5, 0.18); buong(q, 'P', [50, -22], 1, { k: 0.4 }); buong(q, 'P', [46, -100], tung, { k: 0.4 })
          if (tach > 0.02) { anTay(q, 'T'); tayToi(vai, the, 're', 'P', [tron(466, 500, len(ta, 3.2, 0.7)), tron(762, 706, 1)], len(ta, 2.45, 0.35) * (1 - len(ta, 4.5, 0.3)), { k: 0.35, tr: 1 }) }
          buong(r, 'T', [-32, -14], 1, { k: 0.3 })
          buong(r, 'P', [30, -16], len(ta, 4.7, 0.3), { k: 0.4 }); if (ta > 4.7) anTay(q, 'T')
        },
        dung(x) {
          const troi = lop(x, x.sau), dat = nenDat(x, 872), tim = lop(x, x.sau), ta1 = de(x, 're', 'P'), ta2 = de(x, 'dau', 'T'), tp = de(x, 'dau', 'P', x.truoc), ve = lop(x), hoaT = de(x, 'dau', 'P')
          return (ta, the, { hien }) => {
            const h = kep(hien); dat(h)
            troi(mo(h, congHoa()))
            const t = nay(kep((ta - 4.8) / 0.5))
            tim(mo(h, t > 0.02 ? H(512, 340, H(0, 0, timVe(), 0, 4.6), 0, t * (1 + 0.04 * S(ta * 6))) : ''))
            const m = x.vai.dau.m, p = the.dau
            const [hx, hy] = m.raSan(p, [52, -22]), bay = kep((ta - 6.1) / 1.0)
            let s = ''
            if (ta < 6.1) s += H(...(ta < 5.75 ? [hx, hy] : m.raSan(p, p.tay.P.c ?? [50, -22])), bohoa(), 14, 0.95)
            else { const A = m.raSan(p, [46, -100]); s += H(tron(A[0], 884, muot(bay)), tron(A[1], 250, muot(bay)) - 150 * S(bay * PI), bohoa(), 360 * bay + 14 + 8 * S(ta * 3) * (bay >= 1 ? 1 : 0), 0.95) }
            /* Nhẫn lồng vào chót tua cô dâu. */
            const r = khoang(ta, R[0], 4.75, 0.25)
            if (r > 0.01) {
              const S0 = m.raSan(p, [-21, -36]), dua = len(ta, R[0], 0.4), tip = [tron(S0[0] - 20, 494, dua), tron(S0[1] + 40, 752, dua)]
              const nx = tron(458, 522, len(ta, 3.2, 0.7)), ny = 752
              s += H(nx, ny, nhanVe(-1), 0, nay(r) * 1.3) + tua([S0, [(S0[0] + tip[0]) / 2, tip[1] + 22], tip], dua) + H(nx, ny, nhanVe(1), 0, nay(r) * 1.3)
              s += toe(nx, ny - 60, (ta - 3.9) / 0.4, { n: 8, r: 30, d: 50, w: 10, mau: VANG })
              if (ta > 3.0) for (const [a, b, d] of [[-60, -84, 0], [46, -104, 0.3], [70, -30, 0.6]]) { const v = Math.abs(S((ta + d) * 3.4)); s += H(nx + a, ny + b, mien('M0-24L6-6L24 0L6 6L0 24L-6 6L-24 0L-6-6Z', M.trang), 0, v * r * khoang(ta, 3.1, 4.7, 0.2)) }
            }
            ve(mo(h, s))
            const k = h > 0.5 ? 1 : 0; ta1(ta, the, this.D, k && (ta < 2.45 || (ta > 2.6 && ta < 4.7) || ta > 4.9) ? 1 : 0); ta2(ta, the, this.D, k && ta < 2.45 ? 1 : 0); tp(ta, the, this.D, 0); hoaT(ta, the, this.D, k && ta < 6.1 ? 1 : 0)
            if (ta > 4.8) ve(mo(h, s + DO_CANH.hoaGiay(ta, { kieu: 'tung', x: 130, y: 900, t0: 4.8, n: 14, dat: 950 }) + DO_CANH.hoaGiay(ta, { kieu: 'tung', x: 894, y: 900, t0: 4.85, n: 14, dat: 950 }) + DO_CANH.hoaGiay(ta, { kieu: 'roi', t0: 5.6, t1: 9.6, n: 18, dat: 960 })))
          }
        },
      },
    })

    /* ================= 祝 ================= */
    /** Cái ly, gốc ở giữa thân ly. */
    const ly = () => mien(goc([[-34, -44, 4], [34, -44, 4], [24, 44, 12], [-24, 44, 12]]), '#e8f4f7', VN) + mien(goc([[-30, -20, 3], [30, -20, 3], [21, 38, 10], [-21, 38, 10]]), '#f2a33a') + E(0, -20, 30, 6, '#f8c46a') + net('M-22-32L-16 24', M.trang, 7) + cham(8, 4, 5, '#f8d99a') + cham(-4, 20, 4, '#f8d99a')
    const coBon = () => net('M6 6Q14 40 4 60', '#4d7a40', 9) + [0, 90, 180, 270].map((g) => `<g transform="rotate(${g + 45})">${mien('M0-2C-30-14-34-48-15-48C-6-48 0-40 0-36C0-40 6-48 15-48C34-48 30-14 0-2Z', '#5f9a4a', VN)}</g>`).join('') + cham(0, 0, 7, '#c6dfb0')
    const HINH = [() => timVe(), () => saoVe(48), () => coBon()], BONG = [1.0, 2.2, 3.4], DAU_BAY = [[604, 372], [756, 292], [906, 392]]
    Object.assign(CANH, {
      祝: {
        lon: 4.3, dat: 900, D: 8.6,
        vai: { muc: { ai: 'muctinh', x: 268, y: 900, them: ['mieng 0 cuoi 0.9 ha 1.5 cuoi 2.1 ha 2.7 cuoi 3.3 ha 3.9 cuoi 4.8 cuoito 5.6 cuoi 8.6'] }, ban: { ai: 'muctinh', x: 756, y: 900, lon: 0.9, them: ['aomau luc', 'mieng 0 cuoi 4.8 cuoito 5.6 cuoi 8.6'] } },
        dien: ['0.3 muc nhin phai', '0.3 ban nhin trai', '1.5 ban nhin len', '2.3 ban mat vui 0.8', '3.2 ban nhin len', '4 ban mat vui 0.7', '4.6 ban nhin muc', '4.9 muc mat vui 0.6', '4.9 ban mat vui 0.6', '5.7 muc mat vui 2.9', '5.7 ban mat vui 2.9'],
        sua(the, ta, vai) {
          const cham1 = khoang(ta, 4.45, 5.3, 0.3), uong = len(ta, 5.45, 0.4)
          for (const [k, s] of [['muc', 1], ['ban', -1]]) {
            const p = the[k], t = s > 0 ? 'P' : 'T', X = vai[k].m.o.x
            const g = lyO(ta, s)
            tayToi(vai, the, k, t, [g[0] - s * 32, g[1] + 26], len(ta, 0.3, 0.4), { k: 0.35, tr: 1 })
            p.rot += s * (7 * cham1 - 6 * uong) + 1.2 * S(ta * 2.2 + s); p.q -= 0.05 * cham1; p.dy -= 7 * xung(ta, 4.75, 5.05)
            p.q += 0.05 * S(ta * 13) * khoang(ta, 6, 7.6, 0.2)
          }
        },
        dung(x) {
          const dat = nenDat(x, 878), sau = lop(x, x.sau), ve = lop(x), tm = de(x, 'muc', 'P'), tb = de(x, 'ban', 'T'), tren = lop(x)
          return (ta, the, { hien }) => {
            const h = kep(hien); dat(h)
            const hi = len(ta, 0.3, 0.35), a = lyO(ta, 1), b = lyO(ta, -1)
            ve(mo(h * hi, H(a[0], a[1], ly(), a[2], 1.42) + H(b[0], b[1], ly(), b[2], 1.42)))
            const k = h > 0.5 && hi > 0.5 ? 1 : 0; tm(ta, the, this.D, k); tb(ta, the, this.D, k)
            let s = ''
            BONG.forEach((t0, i) => {
              const hienBong = khoang(ta, t0, t0 + 0.85, 0.2), bay = muot((ta - t0 - 0.75) / 0.45)
              if (hienBong > 0.02) s += bongThoai(300, 220, 270, 420, hienBong, '', { rong: 270, cao: 220, t: ta })
              if (ta > t0 + 0.05) { const [X, Y] = DAU_BAY[i]; s += H(tron(300, X, bay), tron(220, Y, bay) - 90 * S(bay * PI) + 7 * S(ta * 3 + i * 2) * bay, HINH[i](), 8 * S(ta * 2.4 + i), nay(kep((ta - t0 - 0.05) / 0.3)) * tron(1.7, 1.35, bay)) }
            })
            s += toe(512, 584, (ta - 4.78) / 0.5, { n: 10, r: 52, d: 62, w: 15, mau: VANG })
            if (ta > 4.78 && ta < 5.5) for (let i = 0; i < 8; i++) { const u = (ta - 4.78) / 0.7, g = -PI / 2 + ((i - 3.5) * PI) / 7; s += cham(f(512 + C(g) * 190 * u), f(610 + S(g) * 170 * u + 240 * u * u), f(12 * kep(1 - u)), '#f2a33a') }
            const uong = len(ta, 5.7, 0.4)
            if (uong > 0.02) for (const [ten, sg] of [['muc', 1], ['ban', -1]]) { const m = x.vai[ten].m; for (const d of [-1, 1]) { const [X, Y] = m.raSan(the[ten], [d * 21, -42]); s += mo(uong * 0.9, E(X, Y, 22, 12, '#e2736a')) } }
            tren(mo(h, s))
          }
        },
      },
    })
    /* Chỗ cái ly của mỗi con: [x, y, góc]. s = 1 là mực, -1 là bạn. */
    function lyO(ta, s) {
      const X = s > 0 ? [446, 434, 458, 388] : [594, 600, 566, 646], cham1 = khoang(ta, 4.45, 5.3, 0.3), uong = len(ta, 5.45, 0.4), nhap = khoang(ta, 6, 7.6, 0.2)
      let x = tron(X[0], X[2], cham1), y = tron(728, 628, cham1), g = s * 14 * cham1
      x = tron(x, X[3], uong); y = tron(y, s > 0 ? 792 : 804, uong); g = tron(g, -s * (42 + 9 * S(ta * 6) * nhap), uong)
      return [x, y, g]
    }

    /* ================= 贺 ================= */
    const langHoa = () => net('M-58-84C-64-200 64-200 58-84', GO_DAM, 15) + [[-52, -112, M.hong], [52, -112, '#f3d88a'], [-28, -146, '#f3d88a'], [28, -148, M.trang], [0, -118, M.hong], [0, -170, M.hong], [-58, -84, M.trang], [56, -84, M.tia], [-18, -88, M.tia], [24, -86, M.hong]].map(([x, y, m], i) => E(x + (i % 2 ? 14 : -14), y + 12, 20, 11, '#6e9a52') + cham(x, y, 25, m, VN) + cham(x, y, 8, VANG)).join('') + mien(goc([[-80, -82, 10], [80, -82, 10], [58, 0, 14], [-58, 0, 14]]), '#c48f56', VN) + net('M-72-56H72M-66-30H66M-40-78V-6M0-78V-6M40-78V-6', GO_DAM, 6) + mien('M0-48L-40-70L-42-30ZM0-48L40-70L42-30ZM-8-46L-30 22L-12 14L-4 26ZM8-46L30 22L12 14L4 26Z', M.son, VN) + cham(0, -48, 14, M.son, VN)
    const keoVe = (mo1) => [-1, 1].map((s) => `<g transform="rotate(${f(s * (8 + 24 * mo1))})">${mien(goc([[-7, -78, 2], [7, -78, 8], [6, 4, 3], [-6, 4, 3]]), '#cfd8d8', VN)}<circle cx="${s * 14}" cy="30" r="17" fill="none" stroke="${M.lam}" stroke-width="11"/></g>`).join('') + cham(0, 0, 6, M.muc)
    const COC = [524, 762].map((X) => hop(X - 9, 728, X + 9, 902, 6, '#d99a22', VN) + E(X, 904, 34, 10, '#b57f1c') + cham(X, 722, 17, VANG, VN)).join('')
    const bangDo = (ta) => { const u = kep((ta - 3.05) / 0.7), roi = u * u; if (u <= 0) return COC + net('M524 742Q643 770 762 742', GIAY, 40) + net('M524 742Q643 770 762 742', M.son, 30) + mien('M643 756L613 738V776ZM643 756L673 738V776Z', M.son, VN) + cham(643, 756, 14, M.son, VN)
      return COC + [[524, 1], [762, -1]].map(([X, s]) => { const g = s * tron(4, 84, roi), L = 114; const d = `M${X} 742L${f(X + s * L * C((g * PI) / 180 * s))} ${f(742 + L * S(Math.abs(g) * PI / 180))}`; return net(d, GIAY, 40) + net(d, M.son, 30) }).join('') }
    const HA = { muc: 250, x: 462, y: 640 }
    Object.assign(CANH, {
      贺: {
        lon: 3.6, dat: 900, D: 9.2,
        vai: { nha: { ai: 'cuahang', x: 636, y: 852, lon: 0.7 }, muc: { ai: 'muctinh', x: 160, y: 918, lon: 1.1, them: ['mieng 0 cuoi 2.9 cuoito 4 cuoi 7.7 cuoito 9.2'] }, chu: { ai: 'muctinh', x: 866, y: 922, lon: 0.86, them: ['aomau cham', 'tapde', 'mieng 0 cuoi 3.1 cuoito 4.2 cuoi 7.7 cuoito 9.2'] }, b: { ai: 'muctinh', x: -130, y: 996, lon: 0.66, rieng: 1, them: ['aomau hong'] } },
        dien: ['0 nha mat ngu 3.1', '0.3 muc nhin phai', '0.6 chu nhin muc', '2.7 muc nhin chu', '3.2 nha mat tron 0.5', '3.75 nha mat vui 5.4', '3.3 muc mat vui 0.7', '3.4 chu mat vui 0.5', '4.3 muc mat ngu 1.3', '4.6 chu mat ngu 1.1', '5.8 muc nhin trai', '5.9 chu nhin trai', '7.8 muc mat vui 1.4', '7.8 chu mat vui 1.4', '8 b mat vui 1.2'],
        sua(the, ta, vai) {
          nin(vai.nha.m, the.nha, ta, this.D)
          const p = the.muc, q = the.chu
          const X = khoa(ta, [[0.5, 160], [2.3, 196]]); datChan(vai, the, 'muc', X, 918, X * 1.8, khoang(ta, 0.5, 2.3, 0.15))
          const dat = len(ta, 2.35, 0.4), buongRa = len(ta, 2.75, 0.3)
          p.q += 0.12 * xung(ta, 2.35, 2.95); p.rot += 9 * xung(ta, 2.3, 3)
          const P = gioHoa(ta, X); tayToi(vai, the, 'muc', 'P', [P[0] - 56, P[1] - 46], 1 - buongRa, { k: 0.3, tr: 1 })
          const cui = khoang(ta, 4.1, 5.6, 0.35), cui2 = khoang(ta, 4.4, 5.75, 0.35)
          p.rot += 19 * cui; p.q += 0.06 * cui; p.nhinRot *= 1 - cui; if (cui > 0.01) { giuChan(p); buong(p, 'T', [-3, -19], cui, { k: 0.8 }); buong(p, 'P', [5, -19], cui, { k: 0.8 }) }
          q.rot -= 17 * cui2; q.q += 0.06 * cui2; q.nhinRot *= 1 - cui2; if (cui2 > 0.01) giuChan(q)
          const cat = khoang(ta, 2.55, 3.4, 0.25); tayToi(vai, the, 'chu', 'T', [752, 806], cat, { k: 0.35, tr: 1 })
          p.dy -= 8 * khoang(ta, 7.9, 9, 0.2) * Math.abs(S(ta * 8)); q.dy -= 6 * khoang(ta, 3.3, 3.9, 0.1) * Math.abs(S(ta * 11))
          for (const [k, t0, X1] of [['b', 5.9, 590]]) { const r = the[k], w = muot((ta - t0) / 1.2), Xb = tron(-130, X1, w); r.hien = ta > t0 ? 1 : 0; r.dat = 0; datChan(vai, the, k, Xb, 996, Xb + 130, xung(w, 0, 1) > 0 ? 1 : 0); r.q += 0.1 * rung(ta, t0 + 1.2, 17, 5); tayToi(vai, the, k, 'P', [Xb + 76, 952], 1, { k: 0.4, tr: 1 }) }
        },
        dung(x) {
          for (const q of x.vai.nha.m.mon) if (q.song) { const s0 = q.song; q.song = (g) => s0(g, 0) }
          const troi = lop(x, x.sau), dat = nenDat(x, 846), bang = lop(x, x.nam), ve = lop(x), tc = de(x, 'chu', 'T'), tm = de(x, 'muc', 'TP'), tb = de(x, 'b', 'P'), tren = lop(x)
          return (ta, the, { hien }) => {
            const h = kep(hien); dat(h)
            bang(mo(h * (1 - len(ta, 3.9, 0.4)), bangDo(ta)))
            const P = gioHoa(ta, khoa(ta, [[0.5, 160], [2.3, 196]]))
            let s = H(P[0], P[1], langHoa())
            for (const [k, t0] of [['b', 5.9]]) if (ta > t0) { const m = x.vai[k].m; s += H(m.x + 114, 994, langHoa(), 0, 0.7) }
            const cat = khoang(ta, 2.55, 3.4, 0.25)
            if (cat > 0.01) s += H(744, 786, keoVe(ta < 3.05 ? 1 : 1 - len(ta, 3.05, 0.1)), -74, cat * 1.05)
            ve(mo(h, s))
            const k = h > 0.5 ? 1 : 0; tc(ta, the, this.D, k && cat > 0.3 ? 1 : 0); tm(ta, the, this.D, k && (ta < 2.75 || (ta > 4.3 && ta < 5.5)) ? 1 : 0); tb(ta, the, this.D, k && ta > 5.9 ? 1 : 0)
            tren(mo(h, toe(643, 752, (ta - 3.05) / 0.4, { n: 9, r: 40, d: 70, w: 13, mau: VANG }) + (ta > 3.15 ? DO_CANH.hoaGiay(ta, { kieu: 'tung', x: 420, y: 560, t0: 3.2, n: 18, dat: 900 }) + DO_CANH.hoaGiay(ta, { kieu: 'tung', x: 860, y: 560, t0: 3.3, n: 18, dat: 900 }) : '') + (ta > 6 ? DO_CANH.hoaGiay(ta, { kieu: 'roi', t0: 7.4, t1: 10, n: 16, dat: 940 }) : '')))
          }
        },
      },
    })
    function gioHoa(ta, X) { const u = muot((ta - 2.35) / 0.4); return [tron(X + 176, 436, u), tron(898, 940, u)] }

    /* ================= 隔 ================= */
    const TUONG = { x0: 444, x1: 580, tren: 300, duoi: 912 }, MOC_TUONG = [1.5, 2.8], AP = 792
    const tuongVe = (cao, t) => {
      if (cao <= 2) return ''
      const { x0, x1, duoi } = TUONG, y = duoi - cao; let s = hop(x0, y, x1, duoi, 6, '#b9623f', VN)
      for (let h = 0, Y = y + 48; Y < duoi; h++, Y += 48) s += net(`M${x0 + 6} ${f(Y)}H${x1 - 6}`, '#e8c3a4', 7)
      for (let h = 0, Y = y; Y < duoi - 6; h++, Y += 48) for (const X of h % 2 ? [x0 + 68] : [x0 + 40, x0 + 100]) s += net(`M${X} ${f(Y + 6)}V${f(Math.min(duoi - 6, Y + 42))}`, '#e8c3a4', 7)
      return s + hop(x0 - 16, y - 20, x1 + 16, y + 14, 8, '#8f4a30', VN)
    }
    const dauNho = (ao) => `<g transform="translate(0 66) scale(1.15)">${mien(outline([[0, -118, 0.6], [34, -84], [38, -50], [52, -20], [0, -4], [-52, -20], [-38, -50], [-34, -84]]), M.muc)}${mien('M-49-24Q0-10 49-24L44-9Q0 2-44-9Z', M[ao])}${matNho(-52, 14, 9)}${net('M-9-33q9-8 18 0', M.trang, 4)}</g>`
    Object.assign(CANH, {
      隔: {
        lon: 4.1, dat: 912, D: 8.6,
        vai: { a: { ai: 'muctinh', x: 372, y: 912, them: ['aomau nghe', 'mieng 0 cuoito 1.55 ha 2.9 meo 8.6'] }, b: { ai: 'muctinh', x: 652, y: 912, them: ['aomau cham', 'mieng 0 cuoito 1.55 ha 2.9 meo 8.6'] } },
        dien: ['0.3 a nhin phai', '0.3 b nhin trai', '0.3 a mat vui 1.15', '0.3 b mat vui 1.15', '1.55 a mat tron 1.2', '1.55 b mat tron 1.2', '2.9 a mat buon 5.7', '2.9 b mat buon 5.7', '3 a nhin phai', '3 b nhin trai', '5.6 a nhin len', '5.6 b nhin len', '7.4 a nhin phai', '7.4 b nhin trai'],
        sua(the, ta, vai) {
          const day = len(ta, 1.55, 1.1)
          for (const [k, s] of [['a', 1], ['b', -1]]) {
            const p = the[k], X = 512 - s * tron(140, 252, day)
            datChan(vai, the, k, X, 912, -s * 112 * day, khoang(ta, 1.55, 2.65, 0.12), 24)
            const choi = 1 - len(ta, 1.45, 0.15); p.dy -= 16 * choi * Math.abs(S(ta * 6 + (s > 0 ? 0 : PI / 2)))
            p.rot -= s * 9 * khoang(ta, 1.6, 2.7, 0.2); p.q += 0.05 * khoang(ta, 3.2, 8.6, 0.6)
            const t = s > 0 ? 'P' : 'T', ap = len(ta, 3.0, 0.45)
            tayToi(vai, the, k, t, [512 - s * 86, AP], ap, { k: 0.25, tr: 1 })
            buong(p, t, [s * 40, -40], choi, { k: 0.5 })
            p.rot += s * 4 * len(ta, 3.2, 0.5)
          }
        },
        dung(x) {
          const dat = nenDat(x, 888), tg = lop(x, x.nam), ta1 = de(x, 'a', 'P'), tb = de(x, 'b', 'T'), ve = lop(x)
          return (ta, the, { hien }) => {
            const h = kep(hien); dat(h)
            const cao = (TUONG.duoi - TUONG.tren) * muot((ta - MOC_TUONG[0]) / (MOC_TUONG[1] - MOC_TUONG[0])), lac = 5 * S(ta * 47) * khoang(ta, 1.5, 2.8, 0.1)
            tg(mo(h, `<g transform="translate(${f(lac)} 0)">${tuongVe(cao, ta)}</g>`))
            const k = h > 0.5 && ta > 3.2 ? 1 : 0; ta1(ta, the, this.D, k); tb(ta, the, this.D, k)
            let s = bui(512, 912, ((ta - 1.5) * 1.6) % 1, ta > 1.5 && ta < 2.9 ? 1.5 : 0)
            const choi = 1 - len(ta, 1.4, 0.15)
            if (choi > 0.02) { const u = 0.5 - 0.5 * C(ta * 5); s += mo(choi, H(tron(440, 584, u), 440 - 130 * S(u * PI), cham(0, 0, 40, M.cam, VN) + net('M-36-12Q0 6 36-12', M.trang, 8), ta * 240)) }
            if (ta > 3.3) for (const sg of [-1, 1]) s += toe(512 - sg * 74, AP, (ta - 3.42) / 0.35, { n: 5, r: 22, d: 30, w: 8, g0: sg > 0 ? 120 : -60, g1: sg > 0 ? 240 : 60 })
            const bb = len(ta, 5.8, 0.3)
            if (bb > 0.02) for (const [k, sg, ao] of [['a', 1, 'cham'], ['b', -1, 'nghe']]) { const [X, Y] = x.vai[k].m.raSan(the[k], [-sg * 8, -108]); s += bongThoai(512 - sg * 290, 232, X, Y, bb, H(0, 0, dauNho(ao), 0, 1) + H(sg * 92, -44, timVe(), 0, 0.55 * (1 + 0.12 * S(ta * 5))), { rong: 300, cao: 230, kieu: 'tham', t: ta }) }
            ve(mo(h, s))
          }
        },
      },
    })
  }
}
