/* Nhóm 13. Sách vở, giấy tờ, nghệ thuật: 课 tới 影.
   Dùng chung được: DO_THEM.bangten (bảng tên), DO_THEM.thema (thẻ mã vạch), NHAN_VAT.duathu, dienvien, cauthu7 8 9, ti,
   bothu, homthu, buctranh, bando, tode, conem, condau, tamthe, tamve, bangkhen, lichxe. */
{
  const { goc, theo, chuHan } = DO_CANH
  const E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`
  /** một nhịp lên rồi xuống */
  const xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI))
  /** lên ở giây a, giữ, xuống ở giây b */
  const giu = (t, a, b, l = 0.3, x = l) => muot((t - a) / l) * (1 - muot((t - b) / x))
  /** đặt nhóm: chỗ, cỡ, góc */
  const datG = (g, x, y, s = 1, r = 0, sy = s) => { g.style.display = Math.abs(s) > 0.004 && Math.abs(sy) > 0.004 ? '' : 'none'; g.setAttribute('transform', `translate(${f(x)} ${f(y)}) rotate(${f(r)}) scale(${s.toFixed(3)} ${sy.toFixed(3)})`) }
  /** Đưa vai k tới điểm [X, Y] của sân (tính theo chân). */
  const dua = (the, vai, k, X, Y) => { const m = vai[k].m; the[k].dx = (X - m.x) / m.s; the[k].dy = (Y - m.y) / m.s }
  /** Với tay của vai k tới một điểm trên sân, z từ 0 tới 1 là độ với. */
  const voi = (the, vai, k, tay, P, z = 1, them = {}) => { if (z <= 0) return; const p = the[k]; p.tay[tay] = phaTay(p.tay[tay], { c: vai[k].m.vaoRieng(p, P), k: 0.7, nghi: false, ...them }, z) }
  /** Chỉ cho thấy phần của vai k nằm trong một vùng của sân (đa giác), để thư chui vào khe, vé chui vào máy. Bỏ trống vùng là thấy hết. */
  const xen = (x, k) => { const id = maId('xen'), c = el(x.el(x.truoc, 'clipPath', { id }), 'path'), m = x.vai[k].m; return (p, vung) => { if (!vung) return m.g.removeAttribute('clip-path'); c.setAttribute('d', 'M' + vung.map((q) => m.vaoRieng(p, q).map(f).join(' ')).join('L') + 'Z'); m.g.setAttribute('clip-path', `url(#${id})`) } }

  /** Bong bóng nói toàn ký tự lạ: đúng dãy chữ cho trước, mỗi ký tự một màu, nảy so le. */
  const noiLoan = (x, k, t, lau, day, o = {}) => {
    const b = new Thoai(x.truoc, x.vai[k], { t, a: [[...day].join(' '), lau, { co: 92, ...o }] }), mau = [M.son, M.cham, M.ngoc, M.cam, M.tia]; b.tu.forEach((e, i) => { e.style.fill = mau[i % 5] })
    return (ta) => { b.ve(ta); b.tu.forEach((e, i) => { const [X, Y] = e.tam, k = nay((ta - t - 0.1 - i * 0.09) / 0.22), n = Math.max(0, S(ta * 11 - i * 1.1)) * 15; e.setAttribute('transform', `translate(${f(X)} ${f(Y - n)}) rotate(${f(S(ta * 7 + i * 2) * 9)}) scale(${k.toFixed(2)}) translate(${f(-X)} ${f(-Y)})`) }) }
  }

  /* ================= Bảng tên: 名 姓 ================= */
  /** bangten Tí -24 1 ten 3 6.5: bảng "Mực Tí" ở độ cao -24, cỡ 1, chữ nháy đỏ là ten hoặc ho, từ giây 3 tới 6.5. */
  DO_THEM.bangten = (k, ten, y = -24, z = 1, phan = 'ten', a = 3, b = 6.6, dong) => { const r = [...ten].length > 2 ? 41 : 35; return [{
    lop: 'truoc', thu: 3, goc: [0, y], vien: 1, dong: dong && DO_THEM.bangten[dong],
    ve: `<g transform="translate(0 ${y}) scale(${z})">` + mien(goc([[-r, -15, 4], [r, -15.5, 4], [r + 0.4, 14.5, 4], [-r + 0.3, 15, 4]]), M.trang) + mien(`M${-r} -9.500V-11Q${-r}-15 ${-r + 4}-15L${r - 4}-15.500Q${r}-15.500 ${r}-11.500V-9.500Z`, M.cham) + `<text x="0" y="8.600" text-anchor="middle" font-size="17.500" fill="${M.muc}"><tspan>Mực</tspan><tspan dx="5">${ten}</tspan></text></g>`,
    song: (g, t) => { const q = nhapDo(+a, +b)(t), e = g.querySelectorAll('tspan')[phan === 'ten' ? 1 : 0]; e.style.fill = q > 0.01 ? `color-mix(in srgb, ${M.son} ${Math.round(q * 100)}%, ${M.muc})` : '' },
  }] }
  /** 名: bảng tên cầm bên tay, đập lên ngực hơi lệch, rồi sửa lại cho ngay. */
  DO_THEM.bangten.dan = (t) => { const u = muot((t - 1.35) / 0.3), g = tron(13, -11, u) + 11 * nay((t - 2.62) / 0.3); return `translate(${f(tron(46, 0, u))} ${f(tron(-46, 0, u) - 10 * S(u * PI))}) rotate(${f(g)} 0 -24)` }

  Object.assign(NHAN_VAT, {
    ti: { ...NHAN_VAT.muc, ten: 'Mực Tí', mat: { y: -62, x: 12.5, to: 1.3 } },

    /* ================= 信 ================= */
    bothu: vat('Lá thư', 108, 72, goc([[-54, -72, 5], [54, -72.5, 5], [54.5, 0, 5], [-54, 0.5, 5]]), { x: 29, y: -25, to: 1.5 }, () => {
      const dong = (t) => nay((t - 1.75) / 0.34), nap = (y) => mien(`M-52-70.500L52-71L4 ${f(y)}Q0 ${f(y + (y > -71 ? 3.5 : -3.5))}-4 ${f(y)}Z`, '#ecdcb9', `stroke="#ecdcb9" stroke-width="3" stroke-linejoin="round"`)
      return [
        { lop: 'sau', thu: 0, goc: [0, -72], vien: 1, ve: nap(-112), song: (g, t) => { const c = dong(t); g.innerHTML = c < 0.5 ? nap(-71 - 41 * (1 - 2 * c)) : '' } },
        { lop: 'sau', thu: 1, goc: [0, -72], ve: mien(goc([[-44, -98, 3], [44, -99, 3], [44, -40, 2], [-44, -40, 2]]), '#fffdf6') + vach('M-32-88H18M-32-79H30', M.lam, 3.4), dong: (t) => `translate(0 ${f(32 * muot((t - 1.25) / 0.4))})` },
        { lop: 'than', thu: 0, goc: [0, -30], ve: vach('M-51-3L-12-35M51-3L12-35', '#dccfb2', 3) },
        { lop: 'than', thu: 1, goc: [0, -72], ve: '', song: (g, t) => { const c = dong(t); g.innerHTML = c >= 0.5 ? mien(`M-50-69L50-69.500L3 ${f(-68 + 43 * (2 * c - 1))}Q0 ${f(-65 + 43 * (2 * c - 1))}-3 ${f(-68 + 43 * (2 * c - 1))}Z`, '#ecdcb9', 'stroke="#fffdf6" stroke-width="4" stroke-linejoin="round" paint-order="stroke"') : '' } },
        { lop: 'than', thu: 1, goc: [0, -31], ve: mien('M0-20C-15-30-13-42-6-42C-2.500-42-0.500-39.500 0-37.500C0.500-39.500 2.500-42 6-42C13-42 15-30 0-20Z', M.son), dong: (t) => { const k = nay((t - 2.2) / 0.3); return `translate(0 -31) scale(${k.toFixed(2)}) translate(0 31)` } },
      ]
    }, { mau: { mau: '#fffdf6' }, mauMat: M.muc }),
    homthu: vat('Hòm thư', 92, 150, outline([[0, -150], [26, -146], [41, -130], [44, -110], [43, -60], [43, -16, 0.6], [46, 0, 0.5], [-46, 0, 0.5], [-43, -16, 0.6], [-43, -60], [-44, -110], [-41, -130], [-26, -146]]), { x: 15, y: -121, to: 1.5 }, () => [
      { lop: 'than', thu: 0, goc: [0, -6], ve: mien(goc([[-46, -15, 4], [46, -15, 4], [47, 0, 3], [-47, 0, 3]]), '#8c2a22') + vach('M-40-134Q0-141 40-134', '#e2786a', 3.4) },
      { lop: 'than', thu: 1, goc: [0, -101], ve: mien(goc([[-31, -108, 6], [31, -108, 6], [31, -94, 6], [-31, -94, 6]]), '#4c1511'), song: (g, t) => { const k = 0.75 + 0.9 * giu(t, 3.35, 4.55, 0.3, 0.12); g.innerHTML = mien(goc([[-31, -101 - 6 * k, 6 * k], [31, -101 - 6 * k, 6 * k], [31, -101 + 6 * k, 6 * k], [-31, -101 + 6 * k, 6 * k]]), '#4c1511') } },
      { lop: 'than', thu: 2, goc: [0, -55], ve: mien(goc([[-22, -72, 4], [22, -72, 4], [22, -42, 4], [-22, -42, 4]]), M.trang) + vach('M-20-70L0-54L20-70', M.son, 3) },
    ], { mau: { mau: M.son } }),

    /* ================= 图 ================= */
    buctranh: vat('Bức tranh', 164, 126, goc([[-82, -126, 5], [81, -127, 5], [82, 0, 5], [-81, 0.5, 5]]), { x: 14, y: -58, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [0, -63], ve: mien(goc([[-74, -118.5, 2], [73.5, -119, 2], [74, -8, 2], [-73.5, -7.5, 2]]), M.nghe) + mien('M-67-112L67-112.500V-14H-67Z', '#b5d6df') },
      { lop: 'than', thu: 1, goc: [40, -92], ve: cham(43, -92, 11, '#fff3cf') },
      { lop: 'than', thu: 2, goc: [0, -20], ve: mien('M-67-44L-46-72Q-42-77-38-72L-18-46V-30H-67ZM20-40L44-66Q48-70 52-66L67-50V-24H20Z', '#7fae9f') + mien('M-52-26L-5-100Q0-107 5-100L52-26Z', M.ngoc) + mien('M-17-81L-5-100Q0-107 5-100L17-81L8-85L1-78L-7-85Z', M.trang) },
      { lop: 'than', thu: 3, goc: [0, -14], ve: mien('M-67-37Q-36-46-6-32T67-36V-14H-67Z', M.luc) + mien('M8-31.500C26-27 2-24 14-20C22-17 18-15 16-14H48C46-18 40-21 30-23C20-25.500 28-29 18-32Z', '#dcecee') },
    ], { mau: { mau: M.nau } }),
    bando: vat('Tấm bản đồ', 176, 122, goc([[-88, -114, 3], [-44, -122, 1.5], [0, -114, 1.5], [44, -122, 1.5], [88, -114, 3], [88, 0, 3], [44, -8, 1.5], [0, 0, 1.5], [-44, -8, 1.5], [-88, 0, 3]]), { x: 14, y: -58, to: 1.6 }, () => {
      const duong = []; for (let i = 0; i <= 40; i++) { const u = i / 40, q = 1 - u, P = [[-70, -20], [-30, 2], [66, -34], [58, -88]]; duong.push([0, 1].map((j) => q ** 3 * P[0][j] + 3 * q * q * u * P[1][j] + 3 * q * u * u * P[2][j] + u ** 3 * P[3][j])) }
      return [
        { lop: 'ao', thu: 0, goc: [0, -60], ve: mien('M-44-130L0-120V10L-44-6ZM44-130L95-116V10L44-6Z', '#eedcae') },
        { lop: 'ao', thu: 1, goc: [0, -60], ve: mien('M-95-60C-70-66-60-84-66-125H-95Z', '#b5d6df') + mien('M95-40C70-46 48-30 40 6H95Z', '#a9c58f') + vach('M-44-122V-8M0-114V0M44-122V-8', '#d9c08a', 2.6) },
        { lop: 'than', thu: 2, goc: [0, -80], ve: mien('M-15-82L-1.500-102Q0-104 1.500-102L15-82ZM11-82L20-94Q21-95.500 22-94L30-82Z', M.ngoc) + mien('M-5-97L-1.500-102Q0-104 1.500-102L5-97L0-94Z', M.trang) },
        { lop: 'than', thu: 3, goc: [-70, -20], ve: '', song: (g, t) => { const u = kep((t - 4.9) / 1.35), n = Math.floor(u * 40); let d = ''; for (let i = 0; i + 2 <= n; i += 4) d += `M${duong[i].map(f).join(' ')}L${duong[i + 2].map(f).join(' ')}`; g.innerHTML = cham(-70, -20, 4.4 * nay((t - 4.7) / 0.25), M.nau) + (d ? vach(d, M.nau, 4) : '') } },
        { lop: 'than', thu: 3, goc: [58, -90], ve: vach('M50-98L67-83M66-98.500L51-82', M.son, 6.5), dong: (t) => { const k = nay((t - 6.25) / 0.3); return `translate(58 -90) scale(${k.toFixed(2)}) translate(-58 90)` } },
      ]
    }, { mau: { mau: '#fff6df' }, mauMat: M.muc }),

    /* ================= 题 ================= */
    tode: vat('Tờ đề', 82, 108, goc([[-41, -108, 4], [25, -108.5, 2], [41, -92, 2], [41, 0, 4], [-41, 0.5, 4]]), { x: 13, y: -31, to: 1.45 }, () => [
      { lop: 'than', thu: 0, goc: [30, -98], ve: mien('M25-108.500L41-92H28Q25-92 25-95Z', '#d8cbaf') },
      { lop: 'than', thu: 1, goc: [0, -70], ve: `<text x="0" y="-47" text-anchor="middle" font-size="62" fill="${M.cham}">?</text>` },
      { lop: 'than', thu: 2, goc: [0, -12], ve: vach('M-28-13H28', '#cfc3a8', 3.4) },
    ], { mau: { mau: '#fffdf6' }, mauMat: M.muc }),
  })
  /** Thân hòm thư phình ra một khúc ở độ cao y. */
  const homPhinh = (y, b) => outline([[0, -150], [26, -146], [41, -130], ...[-110, -95, -78, -60, -42, -26].map((v) => [43.5 + b * Math.exp(-(((v - y) / 17) ** 2)), v]), [43, -16, 0.6], [46, 0, 0.5], [-46, 0, 0.5], [-43, -16, 0.6], ...[-26, -42, -60, -78, -95, -110].map((v) => [-43.5 - b * Math.exp(-(((v - y) / 17) ** 2)), v]), [-41, -130], [-26, -146]])

  Object.assign(CANH, {
    名: {
      lon: 6.1, dat: 940, vai: { ti: { x: 512, them: ['bangten Tí -24 0.95 ten 3.3 7 dan'] } },
      dien: ['0.9 ti nhin phai', '1.4 ti nhin ta', '1.65 ti nhun 1.2', '2.05 ti nhin xuong', '2.95 ti nhin ta', '3.05 ti noi "Mình tên là Tí!" 4.1', '3.3 ti mat vui 1.1', '5.2 ti nhin xuong', '5.7 ti nhin ta', '5.8 ti mat vui 0.9'],
      sua(the, ta) {
        const p = the.ti, u = muot((ta - 1.35) / 0.3)
        p.tay.P = phaTay(p.tay.P, { c: [tron(47, 25, u), tron(-54, -20, u) - 10 * S(u * PI)], k: 1.1, dai: 50, tr: 1, nghi: false }, Math.min(muot((ta - 0.3) / 0.4), 1 - muot((ta - 1.9) / 0.35)))
        p.tay.P = phaTay(p.tay.P, { c: [31, -36], k: 1, dai: 46, tr: 1, nghi: false }, giu(ta, 2.3, 2.95, 0.28))
      },
    },
    姓: {
      lon: 3.92, dat: 872, vai: { bo: { x: 246, them: ['bangten Bố -25 0.98 ho 3 6.9'] }, me: { x: 782, them: ['bangten Mẹ -27 1.02 ho 3 6.9'] }, con: { ai: 'emtrai', x: 512, y: 938, lon: 1.2, them: ['bangten Con -17 0.92 ho 3 6.9'] } },
      dien: ['1.2 bo nhin con', '1.3 me nhin con', '1.4 con nhin bo', '2 con nhin me', '2.5 bo nhin ta', '2.55 me nhin ta', '2.6 con nhin ta', '3.1 con nhay 2 16', '3.4 bo mat vui 1', '3.6 me mat vui 1', '3.7 con mat vui 1.1', '5.3 con nhin bo', '5.9 con nhin ta', '6 con nhun 1'],
      sua(the, ta) { VIEC.noi(the.bo, Math.max(0, ta - 2.55), { tu: 4 }) },
      dung(x) { const b = new Thoai(x.truoc, x.vai.bo, { t: 2.55, a: ['Chúng mình họ Mực!', 4.4, { x: 400, co: 62, dx: 30 }] }); return (ta) => b.ve(ta) },
    },
    信: {
      lon: 4, dat: 890, D: 8.4, khe: [792, 890 - 101 * 3.76], vai: { homthu: { x: 792, lon: 0.94 }, muc: { x: 172, lon: 0.94 }, thu: { ai: 'bothu', x: 446, y: 770, lon: 0.76 } },
      dien: ['1.1 muc nhin thu', '1.3 thu nhin len', '1.2 homthu nhin thu', '2.1 thu nhin ta', '2.25 thu mat vui 0.8', '2.2 thu nhun 1', '2.7 muc nhin homthu', '3 thu nhin homthu', '3.5 homthu nhin len', '4.1 thu mat vui 0.6', '4.62 homthu mat ngu 0.75', '5.4 homthu mat tron 0.35', '5.75 homthu nhin ta', '5.8 homthu mat vui 1.3', '5.5 muc nhin ta', '5.7 muc vay P 3', '6 muc mat vui 0.9'],
      sua(the, ta, vai) {
        const [X, Y] = this.khe, m = the.muc, t = the.thu, h = the.homthu, di = muot((ta - 2.75) / 0.85)
        DO_CANH.diBo(m, 58 * di, xung(ta, 2.7, 3.65)); m.nhinRot *= 0.4
        // Thư theo tay mực, đưa lên trên khe, rồi trượt xuống.
        const u = muot((ta - 2.75) / 1.05), xuong = muot((ta - 4.05) / 0.5), k = tron(1, 0.62, u)
        dua(the, vai, 'thu', tron(446, X, u), tron(770, Y - 6, u) - 90 * S(u * PI) + 160 * xuong); t.hien = k; t.dat = 1 - kep(u * 5); t.rot += -8 * S(u * PI) + S(ta * 2.4) * 1.5 * (1 - u); t.nhinRot = 0
        voi(the, vai, 'muc', 'P', vai.thu.m.raSan(t, [-46, -20]), Math.min(muot((ta - 0.6) / 0.4), 1 - muot((ta - 4.1) / 0.35)), { k: 0.8 })
        h.nhinRot = 0; const g = ta - 4.62; if (g > 0) h.q += 0.1 * Math.exp(-g * 4) * S(g * 15)
        if (ta > 4.6) { t.hien = 0.25; t.dy -= 150 / vai.thu.m.s }
      },
      dung(x) { const cat = xen(x, 'thu'), [X, Y] = this.khe, m = x.vai.homthu.m; return (ta, the) => { cat(the.thu, ta < 3.7 ? null : ta < 4.6 ? [[0, -200], [1024, -200], [1024, Y], [0, Y]] : [[0, 0], [1, 0], [1, 1]]); const u = kep((ta - 4.7) / 0.75), d = homPhinh(-95 + 80 * u, 10 * S(u * PI) ** 0.6); m.than.setAttribute('d', d) } },
    },
    图: {
      lon: 4.7, dat: 800, D: 9, vai: { tranh: { ai: 'buctranh', x: 512, hoa: { ai: 'bando', t: 3.35, giay: 1 } } },
      dien: ['1.3 tranh nhin trai', '1.9 tranh nhin phai', '2.4 tranh nhin ta', '2.5 tranh mat vui 0.8', '4.7 tranh nhin trai', '6.35 tranh nhun 1.3', '6.9 tranh nhin ta', '7 tranh mat vui 1.2'],
      sua(the, ta) { const p = the.tranh; p.dat = 0; p.nhinRot = 0; const g = kep((ta - 4.9) / 1.35), k = giu(ta, 4.85, 6.7, 0.2, 0.3); p.gx = tron(p.gx, tron(-1, 1, muot(g)), k); p.gy = tron(p.gy, tron(0.9, -0.8, muot(g)), k); p.rot += (ta < 3.4 ? S((ta - 0.4) * 4.6) * 3 * Math.exp(-Math.max(0, ta - 0.4) * 0.9) * kep(ta / 0.4) : S(ta * 1.7) * 1.4 * kep((ta - 4.4) / 0.6) * kep((9 - ta) / 0.6)) },
      dung(x) { const g = x.el(x.sau, 'g'), m = x.vai.tranh.m; g.innerHTML = vach('M-34-120L0-150L34-121', M.de, 3.4) + cham(0, -150, 4.4, M.muc); return (ta, the, { hien }) => { theo(g, m, the.tranh, ta, 9); g.style.opacity = f(kep(hien) * (1 - muot((ta - 3) / 0.3)) * 10) / 10 } },
    },
    题: {
      lon: 3.95, dat: 900, D: 8.6, vai: { hoi: { ai: 'muc', x: 216 }, tra: { ai: 'muc', x: 806 }, de: { ai: 'tode', x: 482, y: 786, lon: 0.8 } },
      dien: ['1.1 hoi nhin tra', '1.2 tra nhin de', '1.3 hoi noi "1 + 1 = ?" 3', '2.1 tra nhin len', '2.7 tra nhin trai', '3.2 tra nhin phai', '3.7 tra nhin len', '2.4 de nhin tra', '4.3 tra nhin ta', '5.1 hoi mat tron 0.9', '5.05 hoi giatminh', '5.2 de mat tron 1.6', '5.2 de nhin tra', '6.2 hoi nhin ta', '6.9 de nhin ta', '7.2 tra nhin hoi', '7.6 tra mat vui 0.7'],
      sua(the, ta, vai) {
        const d = the.de, cao = nay((ta - 1.15) / 0.4) - muot((ta - 7.3) / 0.45), run = giu(ta, 5.1, 6.6, 0.1, 0.3)
        d.dat = 0; d.dy -= 26 * cao; d.rot += 3 + S(ta * 1.9) * 1.6 + S(ta * 26) * 1.6 * run; d.nhinRot *= 0.3
        voi(the, vai, 'hoi', 'P', vai.de.m.raSan(d, [-37, -16]), muot((ta - 0.4) / 0.4) * (1 - muot((ta - 8.2) / 0.3)))
        voi(the, vai, 'tra', 'T', vai.tra.m.raSan(the.tra, [-24, -84]), giu(ta, 2, 4.3, 0.35), { k: 1.2, dai: 54 })
        const u = ta - 4.7; if (u > 0 && u < 1.9) { the.tra.q += Math.max(0, S(u * 15)) * 0.03; the.tra.rot += S(u * 5) * 1.8; the.tra.mat = 'vui' }
      },
      dung(x) { return noiLoan(x, 'tra', 4.5, 2.5, '!@#$%', { x: 682 }) },
    },
    影: {
      lon: 3.5, dat: 890, D: 9.4, vai: { bong: { ai: 'muc', x: 618, y: 880, lon: 1.15, mau: '#6d5f4b' }, muc: { x: 540 } },
      dien: ['1 muc nhin trai', '2.6 muc nhin ta', '2.9 muc vay P 3', '3.3 muc mat vui 1', '2.9 bong vay P 3', '5.1 muc nhin trai', '5 bong nhin muc', '6.1 bong nhin muc', '6.15 bong tay T hu 0.2', '6.15 bong tay P hu 0.2', '6.4 muc nhin phai', '6.75 muc giatminh', '6.75 muc mat tron 1.6', '6.75 muc tay T hu 0.15', '6.75 muc tay P hu 0.15', '7.5 bong mat vui 1.6', '7.6 bong tay T nghi 0.4', '7.6 bong tay P nghi 0.4', '8.1 muc tay T nghi 0.4', '8.1 muc tay P nghi 0.4', '8.3 muc nhin ta'],
      sua(the, ta, vai) {
        const m = the.muc, b = the.bong, u = muot((ta - 1.1) / 1.6), hu = nay((ta - 6.15) / 0.25) * (1 - muot((ta - 7.6) / 0.6))
        DO_CANH.diBo(m, -62 * u, xung(ta, 1.05, 2.75)); const j = ta - 6.75; if (j > 0 && j < 0.5) m.dy -= S(j / 0.5 * PI) * 26
        // Mực tới gần đèn thì bóng to lên. Bóng bắt chước từng cử chỉ, cho tới lúc nó tự có mắt.
        if (ta < 5) { b.chan = m.chan; b.q = m.q; b.rot = m.rot } b.nhinRot *= 0.4
        b.hien = tron(1, 1.42, u) * (1 + 0.17 * hu); b.dx += 16 * u - 9 * hu; b.rot -= 15 * hu; if (ta > 5) b.gy += 0.5 * hu; b.dat = 0; if (ta > 7.5 && ta < 8.6) b.q += Math.max(0, S((ta - 7.5) * 16)) * 0.03
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), l = x.el(x.sau, 'g'), b = x.vai.bong.m; b.g.style.setProperty('--giay', 'transparent')
        g.innerHTML = mien('M0 0L78-404L407 58Z', '#f6e2a4') + E(448, -330, 388, 388, '#f8e7b4')
        l.innerHTML = '<ellipse class="dat" cx="0" cy="76" rx="70" ry="9"/>' + vach('M0 0V66M-38 72H38', M.muc, 14) + mien(goc([[-52, -34, 16], [14, -40, 6], [44, -66, 6], [44, 58, 6], [14, 32, 6], [-52, 26, 16]]), M.cham) + E(45, -4, 11, 60, '#fff3c4')
        return (ta, the, { hien }) => { const h = kep(hien), n = ta < 0.75 ? 0.4 : 1; datG(l, 128, 790, h * 1.35); datG(g, 160, 786, 1); g.style.opacity = f(h * n * 10) / 10; b.matG.style.opacity = ta < 0.6 || ta > 9.2 ? 0 : kep((ta - 5) / 0.15) }
      },
    },
  })

  /* ================= 邮 报 章 卡 票 证 ================= */
  /** Viền răng cưa kiểu tem: rộng w, cao h, gốc ở giữa mép dưới, mỗi cạnh nx, ny răng. */
  const rangCua = (w, h, nx, ny, r = 0.3) => {
    const C4 = [[-w / 2, -h], [w / 2, -h], [w / 2, 0], [-w / 2, 0]]; let d = `M${f(C4[0][0])} ${f(C4[0][1])}`
    C4.forEach((a, i) => { const b = C4[(i + 1) % 4], n = i % 2 ? ny : nx, ux = (b[0] - a[0]) / n, uy = (b[1] - a[1]) / n; for (let j = 0; j < n; j++) { const q = (u, v) => `${f(a[0] + ux * (j + u) - uy * v)} ${f(a[1] + uy * (j + u) + ux * v)}`; d += `L${q(0.5 - r, 0)}C${q(0.5 - r, r * 1.35)} ${q(0.5 + r, r * 1.35)} ${q(0.5 + r, 0)}` } })
    return d + 'Z'
  }
  const LUC = '#3f7a52', LUC_DAM = '#2f5f40', VANG = M.nghe
  /** Bằng khen cuộn tròn (k = 0) tới mở hẳn (k = 1). */
  const giayCuon = (k) => { const y = tron(-92, 0, k), l = 5 * (1 - k); return outline([[-76, -120, 0.4], [0, -121 - l * 0.3], [76, -120.500, 0.4], [77 + l, -107], [tron(82, 76, k), tron(-103.5, -60, k)], [77 + l, y - 8], [75, y, 0.4], [0, y + 1.5], [-75, y + 0.5, 0.4], [-77 - l, y - 8], [tron(-82, -76, k), tron(-103.5, -60, k)], [-77 - l, -107]]) }
  const moBang = (t) => nay((t - 1.35) / 0.6) * (1 - muot((t - 7.3) / 0.45))
  const saoNam = (x, y, R) => 'M' + Array.from({ length: 10 }, (_, i) => { const a = -PI / 2 + (i * PI) / 5, q = i % 2 ? R * 0.44 : R; return `${f(x + C(a) * q)} ${f(y + S(a) * q)}` }).join('L') + 'Z'

  Object.assign(NHAN_VAT, {
    conem: vat('Con tem', 88, 104, rangCua(88, 104, 8, 10), { x: 14, y: -58, to: 1.7 }, () => [
      { lop: 'than', thu: 0, goc: [0, -52], ve: mien('M-34-94L34-94.500L34.500-10H-34Z', '#5a8fb8') + cham(17, -78, 9, '#f8dd96') },
      { lop: 'than', thu: 1, goc: [0, -12], ve: mien('M-34-32Q-14-48 6-30T34.300-30V-10H-34Z', M.luc) + mien('M-34-20Q-6-30 14-18T34.400-18V-10H-34Z', '#46703a') },
    ], { mau: { mau: '#fffdf6' } }),
    /* Mực đưa thư: mũ và túi đeo xanh lá, huy hiệu phong bì. */
    duathu: {
      ten: 'Mực đưa thư', cao: 0.9, than: { w: 1, h: 1, seed: 111 }, mat: { y: -60, x: 12, to: 1.35 }, vai: [22, -42], tay: { mau: { ao: LUC } },
      mon: () => [
        { lop: 'ao', thu: 0, goc: [0, -22], ve: ao(-46, LUC) + mien('M-8-46L0-32L8-46Z', M.trang) },
        { lop: 'than', thu: 1, goc: [0, -42], ve: coAo(-43, '#5f9a6d') },
        { lop: 'than', thu: 2, goc: [0, -44], lac: 0.12, ve: vach('M21-45Q4-30-22-20', M.kem, 5) + `<g transform="translate(-26 -16) rotate(6)">${mien(goc([[-19, -11, 5], [19, -11, 5], [17, 15, 6], [-17, 15, 6]]), LUC_DAM)}${mien('M-19-10H19L16 2Q0 8-16 2Z', '#5f9a6d')}${cham(0, 3.5, 2.8, VANG)}</g>` },
        { lop: 'truoc', thu: 3, goc: [0, -86], lac: 0.4, vien: 1, ve: mien(outline([[-32, -90, 0.5], [-41, -107], [-32, -121], [0, -128], [32, -121.500], [41, -107.500], [32, -90, 0.5], [0, -86]]), LUC) + mien('M-32-94Q0-87 32-94L31-81Q0-73-31-81Z', LUC_DAM) + mien('M-29-82Q0-74 29-82C25-71 12-68 0-68C-12-68-25-71-29-82Z', M.muc) + mien(goc([[-11, -115, 2.5], [11, -115, 2.5], [11, -100, 2.5], [-11, -100, 2.5]]), M.trang) + vach('M-9.500-113.500L0-106L9.500-113.500', LUC, 2.4) }],
    },
    condau: vat('Con dấu vàng', 88, 104, outline([[0, -104], [15, -99], [21, -85], [15, -70], [11, -60, 0.6], [22, -50, 0.6], [38, -47, 0.6], [44, -38, 0.6], [44, -10, 0.6], [44, 0, 0.3], [-44, 0, 0.3], [-44, -10, 0.6], [-44, -38, 0.6], [-38, -47, 0.6], [-22, -50, 0.6], [-11, -60, 0.6], [-15, -70], [-21, -85], [-15, -99]]), { x: 15, y: -27, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [0, -2], ve: mien(goc([[-44, -9, 2], [44, -9, 2], [44, 1, 2], [-44, 1, 2]]), M.son) + vach('M-41-41Q0-46 41-41', '#f3cf80', 3) },
      { lop: 'than', thu: 1, goc: [0, -84], ve: vach('M-10-88Q-8-96 0-97', '#f7dda0', 3.4) + vach('M-12-61Q0-57 12-61', '#b57f1f', 3.4) },
    ], { mau: { mau: VANG }, mauMat: M.muc }),
    tamthe: vat('Tấm thẻ', 124, 78, goc([[-62, -78, 8], [62, -78.500, 8], [62, 0, 8], [-62, 0.5, 8]]), { giua: 14, x: 14, y: -32, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [0, -62], ve: mien('M-62-67H62V-52H-62Z', '#1f5049') },
      { lop: 'than', thu: 1, goc: [-38, -32], ve: mien(goc([[-51, -43, 3.5], [-28, -43, 3.5], [-28, -25, 3.5], [-51, -25, 3.5]]), VANG) + vach('M-51-34H-28M-39.500-43V-25', '#b57f1f', 2) + [0, 1, 2].map((i) => vach(`M${-49 + i * 22}-11h13`, '#9fd0c4', 4)).join('') },
    ], { mau: { mau: M.ngoc } }),
    tamve: vat('Tấm vé', 128, 66, 'M-60 -66L26 -66C26 -59 38 -59 38 -66L60 -66Q64 -66 64 -62L64 -41C55 -41 55 -25 64 -25L64 -4Q64 0 60 0L38 0C38 -7 26 -7 26 0L-60 0Q-64 0 -64 -4L-64 -25C-55 -25 -55 -41 -64 -41L-64 -62Q-64 -66 -60 -66Z', { giua: -16, x: 14, y: -23, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [32, -33], ve: vach('M32-54V-10', '#fbe6c4', 2.8, 'style="stroke-dasharray:5 6"') + `<text x="-16" y="-41" text-anchor="middle" font-size="16" fill="${M.trang}">VÉ TÀU</text>` },
      { lop: 'than', thu: 1, goc: [48, -33], ve: cham(47, -33, 6.4, 'var(--giay)'), dong: (t) => `translate(47 -33) scale(${nay((t - 3.02) / 0.12).toFixed(2)}) translate(-47 33)` },
    ], { mau: { mau: M.cam } }),
    bangkhen: vat('Bằng khen', 156, 121, giayCuon(0), { x: 16, y: -106, to: 1.6 }, () => {
      const mo = (g, t) => { const k = kep(moBang(t), 0, 1.08); g.style.visibility = k > 0.06 ? '' : 'hidden'; g.style.transform = `translateY(${f(-120 * (1 - k))}px) scaleY(${k.toFixed(3)})` }
      return [
        { lop: 'than', thu: 0, goc: [0, -60], ve: `<g>${vach('M-67-111H67V-10H-67Z', VANG, 5)}${vach('M-60-104H60V-17H-60Z', '#e8c887', 2)}<text x="0" y="-81" text-anchor="middle" font-size="17" fill="${M.son}">BẰNG KHEN</text>${vach('M-34-37H22M-34-28H8', '#d3c19b', 3.4)}</g>`, song: (g, t) => mo(g.firstChild, t) },
        { lop: 'than', thu: 1, goc: [44, -28], ve: mien('M33-24L28 9L38 2L44 11L49-22ZM55-24L60 9L50 2L44 11L41-22Z', '#a42b20') + mien('M' + Array.from({ length: 24 }, (_, i) => { const a = (i * PI) / 12, q = i % 2 ? 16 : 19; return `${f(44 + C(a) * q)} ${f(-28 + S(a) * q)}` }).join('L') + 'Z', M.son) + mien(saoNam(44, -27.5, 10), '#ffd76a'), dong: (t) => { const k = nay((t - 2.05) / 0.28) * (1 - muot((t - 7.1) / 0.2)); return `translate(44 -28) scale(${k.toFixed(2)}) rotate(${f((1 - k) * -40)}) translate(-44 28)` } },
        { lop: 'than', thu: 0, goc: [-44, -106], ve: mien('M-50-122H-38V-90H-50Z', M.son) + `<g transform="translate(-44 -105) scale(.92)">${no(1, M.son, '#8c2a22')}</g>`, dong: (t) => { const u = kep((t - 1.15) / 0.35), v = kep((t - 7.72) / 0.15), k = 1 - muot(u) + nay(v); return `translate(-44 -106) scale(${k.toFixed(2)}) rotate(${f(-50 * u * (1 - v))}) translate(44 106)` } },
      ]
    }, { mau: { mau: '#fff6df' }, mauMat: M.muc }),
  })

  /** Khung của dấu triện: hình mực đội vương miện, cạnh 100, tâm ở 0,0. */
  const TRIEN = mien(goc([[-50, -50, 5], [50, -49, 5], [49, 50, 5], [-50, 50, 5]]), M.son) + vach('M-41-41H41V41H-41Z', '#fff1d6', 3.4) + `<g transform="translate(0 35) scale(.56)">${mien(mantle({ seed: 7 }), '#fff1d6')}${[-2, -1, 0, 1, 2].map((i) => vach(`M${i * 9}-26L${i * 12}-5`, '#fff1d6', 9)).join('')}${cham(-12, -58, 5, M.son)}${cham(12, -58, 5, M.son)}</g>` + mien('M-15-32L-18-23H18L15-32L8-27L0-36L-8-27Z', '#fff1d6')

  Object.assign(CANH, {
    邮: {
      lon: 3.9, dat: 880, D: 7.35, vai: { nguoi: { ai: 'duathu', x: 212, cuoi: { x: 1150 } }, tem: { ai: 'conem', x: 640, y: 830, lon: 0.94, cuoi: { x: 1130, y: 700 } } },
      dien: ['0.9 nguoi nhin tem', '1.15 tem nhin len', '1.5 tem mat tron 0.5', '2.05 tem nhin ta', '2.1 tem mat vui 0.6', '2.65 tem nhin len', '2.9 tem mat ngu 0.55', '3.45 tem mat tron 0.5', '4 tem mat vui 1.2', '4.5 nguoi nhin ta', '4.55 nguoi mat vui 0.7', '5.2 nguoi nhin phai'],
      /** Chỗ của phong bì ở giây ta: tâm, cỡ, góc. */
      thu(ta, the, vai) { const u = muot((ta - 3.95) / 0.6), n = vai.nguoi.m, [X, Y] = n.raSan(the.nguoi, [62, -58]), v = nay((ta - 1.25) / 0.5), n1 = ta - 2.88, d = n1 > 0 ? 12 * Math.exp(-n1 * 9) * C(n1 * 30) : 0; return { x: tron(tron(1420, 690, v), X, u), y: tron(622, Y, u) - 60 * S(u * PI) + d, s: tron(1, 0.42, u), r: tron(6 * (1 - v) - 3, 5 + S(ta * 9) * 2, u) } },
      sua(the, ta, vai) {
        const p = the.nguoi, t = the.tem, chay = kep((ta - 5.35) / 2), dx = 330 * chay * (0.35 + 0.65 * chay)
        p.dx -= 2 * giu(ta, 5.02, 5.3, 0.2, 0.14); p.rot -= 5 * giu(ta, 5.02, 5.3, 0.2, 0.14); if (ta > 5.35) DO_CANH.diBo(p, dx, kep((ta - 5.35) / 0.2), 40)
        p.tay.P = phaTay(p.tay.P, { c: [50, -46], k: 0.9 }, muot((ta - 3.75) / 0.35))
        // Tem nhảy lên dán vào góc phải phong bì, rồi đi theo phong bì.
        const e = this.thu(ta, the, vai), u = kep((ta - 1.45) / 0.55), w = muot(u), a = (e.r * PI) / 180, ox = 205 * e.s, oy = -8 * e.s, X = e.x + ox * C(a) - oy * S(a), Y = e.y + ox * S(a) + oy * C(a), k = 0.44 * e.s
        t.hien = tron(1, k, w); dua(the, vai, 'tem', tron(640, X, w), tron(830, Y, w) - 330 * S(u * PI) * (1 - 0.3 * u)); t.rot = tron(0, e.r, w) + 14 * S(u * PI) - 3 * u; t.nhinRot = 0; t.dat = 1 - kep(u * 4); if (u < 1) t.q -= 0.08 * S(u * PI); else { const n = ta - 2; t.q += 0.12 * Math.exp(-n * 8) * C(n * 22) }
        if (ta < 1.45) t.q += 0.13 * xung(ta, 1.1, 1.5)
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), h = x.el(x.truoc, 'g'), d = x.el(x.truoc, 'g'); let so = ''
        const soc = (y0, y1) => { let q = ''; for (let i = 0; i < 14; i++) { const a = -268 + i * 40; q += mien(`M${a} ${y0}h20l-8 ${y1 - y0}h-20Z`, i % 2 ? M.cham : M.son) } return q }
        g.innerHTML = mien(goc([[-280, -176, 14], [280, -178, 14], [281, 176, 14], [-280, 178, 14]]), '#fffdf6') + soc(-170, -148) + soc(148, 170) + vach('M-215-62H-20M-215-14H20M-215 34H-60', '#cfc3a8', 13)
        so = `<circle r="66" fill="none" stroke="${M.muc}" stroke-width="8"/><circle r="47" fill="none" stroke="${M.muc}" stroke-width="4"/>` + mien(saoNam(0, 1, 24), M.muc) + [-26, 0, 26].map((y) => vach(`M${72 - Math.abs(y) * 0.3} ${y}q18-13 36 0t36 0t36 0`, M.muc, 7)).join(''); h.innerHTML = so
        d.innerHTML = mien(outline([[0, -250], [34, -238], [42, -205], [24, -170], [18, -120, 0.6], [26, -70, 0.5], [72, -58, 0.5], [82, -40, 0.5], [82, -14, 0.5], [-82, -14, 0.5], [-82, -40, 0.5], [-72, -58, 0.5], [-26, -70, 0.5], [-18, -120, 0.6], [-24, -170], [-42, -205], [-34, -238]]), M.de, `stroke="var(--giay)" stroke-width="10" paint-order="stroke"`) + mien(goc([[-78, -18, 4], [78, -18, 4], [78, 0, 4], [-78, 0, 4]]), M.muc) + vach('M-20-215Q-14-234 4-236', '#d8a06a', 8)
        return (ta, the, { hien }) => {
          const e = this.thu(ta, the, x.vai); datG(g, e.x, e.y, ta > 1.2 ? e.s : 0, e.r); const a = (e.r * PI) / 180, ox = 62 * e.s, oy = -80 * e.s, X = e.x + ox * C(a) - oy * S(a), Y = e.y + ox * S(a) + oy * C(a); datG(h, X, Y, ta > 2.9 ? e.s : 0, e.r - 8); h.style.opacity = 0.82
          const xg = ta < 2.88 ? kep((ta - 2.42) / 0.46) : 1, len = kep((ta - 3.12) / 0.5); datG(d, 752, tron(-60, 610, xg * xg) - 760 * len * len, ta > 2.4 && len < 1 ? 1 : 0, 6 * (1 - xg) + 8 * len)
        }
      },
    },
    报: {
      lon: 6.7, dat: 950, D: 8.6, vai: { muc: { ai: 'ti', x: 512 } },
      dien: ['1.2 muc nhin trai', '1.9 muc nhin phai', '2.5 muc nhin xuong', '3.75 muc nhin trai', '4.2 muc giatminh', '4.2 muc nhin xuong', '4.25 muc mat tron 2.1', '6.35 muc nhin ta', '6.5 muc mat vui 1.1'],
      sua(the, ta, vai) { const p = the.muc, o = this.to(ta); voi(the, vai, 'muc', 'T', [512 - 366 * o.k, o.y + 160], muot((ta - 0.3) / 0.4), { k: 1, dai: 60 }); voi(the, vai, 'muc', 'P', [512 + 366 * o.k, o.y + 160], muot((ta - 0.3) / 0.4), { k: 1, dai: 60 }); p.gy = Math.min(p.gy, 0.45); p.nhinRot *= 0.5; const n = ta - 4.45; if (n > 0) p.dy -= 9 * Math.exp(-n * 0.6) * kep(n / 0.1) * (1 - muot((ta - 6.2) / 0.4)) },
      /** Tờ báo: mép trên ở y, mở rộng tới k. */
      to: (ta) => ({ y: 640 + S(ta * 1.7) * 4 + 30 * giu(ta, 4.35, 6.2, 0.12, 0.4) + S(ta * 38) * 5 * giu(ta, 4.3, 4.9, 0.05, 0.3), k: 1 }),
      dung(x) {
        const g = x.el(x.truoc, 'g'), G = '#fbf4e1', G2 = '#efe4c8', X = '#b9ad92', W = 372, H = 300
        // Mỗi trang vẽ từ gáy (0) ra mép ngoài (W). Trang bên trái dùng gương nên chữ chỉ đặt ở trang bên phải.
        const giay = (m) => mien(`M0 0Q${W * 0.5}-34 ${W}-20L${W - 4} ${H - 16}Q${W * 0.5} ${H - 32} 0 ${H}Z`, m, 'stroke="var(--giay)" stroke-width="7" stroke-linejoin="round" paint-order="stroke"')
        const dong = (x0, x1, ys) => ys.map((y) => `M${x0} ${y}H${x1}`).join(''), cot = giay(G) + vach(dong(34, 168, [34, 62, 90, 118, 146, 174, 202, 230, 258]) + dong(200, 336, [18, 46, 74]) + dong(200, 336, [230, 258]), X, 9) + mien('M200 100H336V204H200Z', '#8fb3a6') + mien('M200 204L244 142L272 176L296 150L336 204Z', M.ngoc)
        const bia = giay(G) + `<text x="186" y="52" text-anchor="middle" font-size="66" fill="${M.muc}">TIN MỰC</text>` + vach('M34 74H338', M.muc, 7) + mien('M34 98H180V214H34Z', '#e0b56a') + cham(107, 146, 26, M.kem) + mien('M34 214Q80 160 120 190T180 180V214Z', M.cam) + vach(dong(206, 338, [104, 132, 160, 188, 216]) + dong(34, 338, [244, 270]), X, 9)
        const la = giay(G2) + `<g transform="translate(186 262)">${mien('M-142-238H142V0H-142Z', '#31557a')}${cham(-92, -186, 24, '#f6e2a4')}${[[70, -200], [104, -150], [-30, -214]].map(([a, b]) => cham(a, b, 5, '#f6e2a4')).join('')}<g transform="translate(16 -6) scale(1.62)">${mien(mantle({ seed: 7 }), M.muc)}${[-2, -1, 0, 1, 2].map((i) => vach(`M${i * 9}-26L${i * 11}-3`, M.muc, 9)).join('')}${vach('M22-42Q46-48 48-78M-22-42Q-46-48-48-78', M.muc, 7.500)}<g class="mt" fill="${M.trang}"></g></g></g>`
        g.innerHTML = `<g>${cot}</g><g>${bia}</g><g></g>` + [-1, 1].map((s) => E(s * 364, 160, 15, 26, M.muc, `stroke="var(--giay)" stroke-width="6" paint-order="stroke"`)).join(''); const [T, P, L] = g.children; L.innerHTML = `<g>${cot}</g><g>${la}</g>`; const mt = L.querySelector('.mt')
        return (ta, the, { hien }) => {
          const o = this.to(ta), h = Math.max(0, Math.min(nay((ta - 0.4) / 0.5), hien)); datG(g, 512, o.y + 160 * (1 - h), h, 0, h); T.setAttribute('transform', 'scale(-1 1)')
          const u = muot((ta - 2.85) / 0.75), c = C(u * PI), n = S(u * PI); L.style.display = u > 0 ? '' : 'none'; L.setAttribute('transform', `matrix(${(-c).toFixed(3)} ${(-n * 0.16).toFixed(3)} 0 ${(1 + n * 0.1).toFixed(3)} 0 0)`); L.children[0].style.display = c > 0 ? '' : 'none'; L.children[1].style.display = c > 0 ? 'none' : ''
          // Con mực trong ảnh cũng ngước lên nhìn người đọc.
          const z = giu(ta, 4.75, 6.6, 0.2), ch = 1 - 0.9 * (xung(ta, 5.3, 5.46) + xung(ta, 5.6, 5.76)); mt.innerHTML = E(-12, -56 - 7 * z, 4.6 + z, (4.6 + z) * ch, M.trang) + E(12, -56 - 7 * z, 4.6 + z, (4.6 + z) * ch, M.trang)
        }
      },
    },
    章: {
      lon: 4.1, dat: 890, D: 9, vai: { vua: { x: 218 }, dau: { ai: 'condau', x: 690, y: 760, lon: 0.68 } },
      dien: ['1.05 vua nhin dau', '1.3 dau nhin vua', '1.7 dau mat tron 0.7', '1.75 dau nhin xuong', '2.42 dau mat ngu 0.75', '2.45 vua nhun 1.3', '3.4 dau nhin ta', '4.3 vua nhin ta', '4.4 vua mat vui 1.4', '4.5 dau nhin len', '5.3 dau mat vui 1.2', '6.3 vua gat'],
      sua(the, ta, vai) {
        const d = the.dau, m = vai.dau.m, len = nay((ta - 1.6) / 0.35), xg = kep((ta - 2.28) / 0.13), nh = kep((ta - 2.95) / 0.65)
        const Y = 760 - 210 * (len - (ta > 2.28 ? xg * xg : 0)) - 200 * S(nh * PI), X = tron(690, 466, muot(nh)); dua(the, vai, 'dau', X, tron(Y, 846, nh * nh)); d.rot += -9 * giu(ta, 1.6, 2.2, 0.3, 0.1) + 10 * S(nh * PI); d.nhinRot *= 0.4; d.dat = nh >= 1 ? 1 : 0
        const n = ta - 2.42; if (n > 0) d.q += 0.13 * Math.exp(-n * 7) * C(n * 24); const k = ta - 3.6; if (k > 0) d.q += 0.1 * Math.exp(-k * 7) * C(k * 20)
        const nga = muot((ta - 0.9) / 0.45) * (1 - muot((ta - 3.05) / 0.4)); the.vua.rot += 8 * nga; the.vua.dx += 8 * nga; voi(the, vai, 'vua', 'P', m.raSan(d, [-14, -84]), nga, { k: 0.5, tr: 1 })
        the.vua.tay.P = phaTay(the.vua.tay.P, { c: [58, -58], k: 0.7 }, giu(ta, 3.95, 7, 0.4))
      },
      dung(x) {
        const b = x.el(x.sau, 'g'), c = x.el(x.sau, 'g'); b.innerHTML = '<ellipse class="dat" cx="0" cy="104" rx="270" ry="12"/>' + mien(goc([[-236, 10, 4], [-196, 10, 4], [-206, 102, 6], [-230, 102, 6]]) + goc([[196, 10, 4], [236, 10, 4], [230, 102, 6], [206, 102, 6]]), '#7d4f28') + mien(goc([[-214, -128, 8], [214, -128, 8], [262, 0, 8], [-262, 0, 8]]), '#b9793f') + mien(goc([[-262, -4, 5], [262, -4, 5], [262, 26, 8], [-262, 26, 8]]), '#8f5a2c')
        const cot = [-142, -118, 118, 142].map((X, i) => vach(`M${X}-352V${[-110, -150, -180, -100][i]}`, '#c9ae78', 9, 'style="stroke-dasharray:20 17"')).join('')
        c.innerHTML = mien('M-176-410H176V-22H-176Z', '#fff3cf') + vach('M-164-390H164V-42H-164Z', VANG, 6) + cot + [-1, 1].map((s) => `<g transform="translate(0 ${s < 0 ? -414 : -18})">${mien(goc([[-190, -13, 8], [190, -13, 8], [190, 13, 8], [-190, 13, 8]]), M.nau)}${cham(-196, 0, 15, VANG)}${cham(196, 0, 15, VANG)}</g>`).join('') + `<g><g transform="translate(0 -216) rotate(-3) scale(1.95)">${TRIEN}</g></g>`
        const tr = c.lastChild
        return (ta, the, { hien }) => { const h = Math.max(0, hien), n = ta - 2.41, r = n > 0 ? 9 * Math.exp(-n * 8) * S(n * 34) : 0; datG(b, 690, 786 + r, h); const k = nay((ta - 3.75) / 0.5); datG(c, 690, tron(776, 800, k) + r, h * tron(0.98, 1, k), S((ta - 4) * 1.6) * 1.2 * kep((ta - 4) / 0.6), h * tron(0.26, 1.12, k)); tr.style.display = ta > 2.41 ? '' : 'none' }
      },
    },
    卡: {
      lon: 4.2, dat: 842, D: 8.2, vai: { muc: { x: 196 }, the: { ai: 'tamthe', x: 478, y: 560, lon: 0.76 } },
      dien: ['1 muc nhin the', '1.3 the nhin ta', '1.4 the mat vui 0.6', '1.9 muc nhin phai', '1.95 the nhin phai', '2.5 the mat ngu 0.75', '3.3 the mat tron 0.5', '3.5 muc mat vui 1.1', '3.9 the mat vui 1.2', '3.9 the nhin ta', '4.4 muc nhin phai', '5.6 muc nhin ta', '5.8 muc mat vui 0.9'],
      sua(the, ta, vai) {
        // Đặt vào rãnh ở đầu trái, kéo một mạch sang phải, nhấc ra, về lại bên mực.
        const t = the.the, dat = muot((ta - 1.85) / 0.45), q = muot((ta - 2.5) / 0.6), ve = muot((ta - 3.3) / 0.75), X = tron(tron(tron(478, 590, dat), 770, q), 478, ve), Y = tron(tron(560, 516, dat), 560, ve) - 90 * S(ve * PI) - 50 * S(dat * PI)
        dua(the, vai, 'the', X, Y); t.rot += tron(-7, 0, dat) - 7 * ve + S(ta * 1.8) * 1.3 * (1 - giu(ta, 1.85, 3.3)); t.dat = 0; t.nhinRot *= 0.2; t.q += 0.03 * S(q * PI)
        DO_CANH.diBo(the.muc, 34 * q - 34 * ve, Math.max(xung(ta, 2.45, 3.15), xung(ta, 3.3, 4.05))); the.muc.nhinRot *= 0.5; voi(the, vai, 'muc', 'P', vai.the.m.raSan(t, [-54, -18]), muot((ta - 0.4) / 0.4), { k: 0.7 })
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), T = '#4a5560', TD = '#343d46'; s.innerHTML = mien(goc([[-178, -350, 20], [178, -350, 20], [178, -200, 0], [-178, -200, 0]]), TD)
        g.innerHTML = `<g></g>` + mien(goc([[-190, -318, 12], [190, -318, 12], [206, -20, 30], [186, 0, 24], [-186, 0, 24], [-206, -20, 30]]), T) + mien(goc([[-140, -278, 12], [140, -278, 12], [140, -158, 12], [-140, -158, 12]]), '#dcebdc') + [-88, 0, 88].map((X) => [-112, -66].map((Y) => mien(goc([[X - 32, Y - 15, 10], [X + 32, Y - 15, 10], [X + 32, Y + 15, 10], [X - 32, Y + 15, 10]]), Y < -90 ? '#c9cfd2' : ['#c93a2e', '#c9cfd2', '#5b8a4c'][(X + 88) / 88])).join('')).join('') + `<g></g><g></g>`
        const giay = g.children[0], man = g.children[g.children.length - 2], song = g.lastChild
        return (ta, the, { hien }) => {
          const h = Math.max(0, hien); datG(s, 734, 842, h * 1.17); datG(g, 734, 842, h * 1.17); const ok = nay((ta - 3.12) / 0.25) * (1 - muot((ta - 7.5) / 0.3)), q = kep((ta - 2.5) / 0.6)
          man.innerHTML = ok > 0.01 ? `<g transform="translate(0 -218) scale(${ok.toFixed(2)})">${mien(goc([[-140, -60, 12], [140, -60, 12], [140, 60, 12], [-140, 60, 12]]), '#5b9a58')}${vach('M-34 2L-8 28L38-26', M.trang, 17)}</g>` : vach('M-90-218H90', '#a9bfa9', 12, `style="stroke-dasharray:22 24;stroke-dashoffset:${f(-ta * 60)}"`)
          // Tít: hai vạch âm thanh ở góc, rồi biên lai thè ra như cái lưỡi.
          const a = giu(ta, 3.15, 3.75, 0.1, 0.25); song.innerHTML = a > 0.02 ? `<g opacity="${f(a * 10) / 10}">${vach('M-14-512Q31-540 76-512M-44-544Q31-592 106-544', '#5b9a58', 11)}</g>` : ''
          const l = nay((ta - 4.15) / 0.7) * (1 - muot((ta - 7.3) / 0.4)), L = 118 * l; giay.innerHTML = ''
          if (l > 0.02) song.innerHTML += `<g transform="translate(0 -26)">${mien(`M-74 0H74L${74 + 3 * S(ta * 3)} ${f(L * 0.8)}` + Array.from({ length: 8 }, (_, i) => `L${f(74 - (i + 1) * 18.5 + 9)} ${f(L * 0.8 + 12 * l)}L${f(74 - (i + 1) * 18.5)} ${f(L * 0.8)}`).join('') + 'Z', M.trang)}${l > 0.6 ? vach('M-50 26H50M-50 50H20', '#cfc3a8', 9) : ''}</g>`; if (l > 0.02) song.innerHTML += vach('M-88-26H88', TD, 12)
        }
      },
    },
    票: {
      lon: 3.5, dat: 890, D: 9, vai: { muc: { x: 470, y: 808 }, ve: { ai: 'tamve', x: 726, y: 470, lon: 0.68 } },
      dien: ['1 muc nhin ve', '1.3 ve nhin muc', '1.8 ve nhin xuong', '2.2 ve mat ngu 0.5', '3.05 ve mat tron 0.9', '3.4 muc nhin ta', '3.5 ve nhin ta', '3.5 muc mat vui 0.7', '5.3 ve mat vui 1.2', '5.4 muc mat vui 1.1', '5.4 muc nhun 1.2', '6.8 muc nhin ve', '7.6 muc nhin ta'],
      khe: [776, 566],
      sua(the, ta, vai) {
        const m = the.muc, t = the.ve, [KX, KY] = this.khe, ra = muot((ta - 4) / 1.2)
        m.dy += (92 * ra) / vai.muc.m.s; m.hien = tron(1, 1.22, ra); const nh = xung(ta, 4, 5.25); m.dy -= Math.abs(S(ra * PI * 4)) * 5 * nh; m.rot += S(ra * PI * 4) * 3.5 * nh; m.chan = (i, c) => [c[0], c[1] - Math.max(0, S(ra * PI * 4 + (i % 2) * PI)) * 9 * nh]
        // Vé chui vào khe trên nóc máy, bật lên có lỗ bấm, rồi mực rút vé cầm theo.
        const u = muot((ta - 1.7) / 0.45), xg = muot((ta - 2.2) / 0.4), bat = nay((ta - 3) / 0.22), lay = muot((ta - 3.75) / 0.6), H = vai.muc.m.raSan(m, [58, -101]), k = tron(1, 0.56, u)
        const Y = tron(tron(470, KY - 8, u) + 140 * xg - (ta > 3 ? 118 * bat : 0), H[1] + 16, lay); dua(the, vai, 've', tron(tron(726, KX, u), H[0] + 26, lay), Y); t.hien = tron(k, 0.92, lay); t.rot += tron(-6, 0, u) - 7 * lay + S(ta * 2) * 1.5 * (1 - u + lay); t.dat = 0; t.nhinRot = 0
        const cam = Math.max(1 - muot((ta - 2.15) / 0.3), muot((ta - 3.45) / 0.35)); voi(the, vai, 'muc', 'P', vai.ve.m.raSan(t, [-52, -12]), cam * muot((ta - 0.4) / 0.4), { k: 0.7 })
      },
      dung(x) {
        const cat = xen(x, 've'), s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), TH = '#dfe3df', kinh = '#a9cfe0'
        const cua = (X) => mien(goc([[X - 66, 250, 16], [X + 66, 250, 16], [X + 66, 400, 16], [X - 66, 400, 16]]), '#31557a'), khach = (X, k) => `<g transform="translate(${X} 460) scale(1.25)">${mien(mantle({ seed: k }), M.muc)}${cham(-11, -72, 4.4, M.trang)}${cham(12, -72.6, 4.4, M.trang)}</g>`
        s.innerHTML = `<g><clipPath id="${(this.id = maId('cs'))}"><path d="${[140].map((X) => goc([[X - 66, 250, 16], [X + 66, 250, 16], [X + 66, 400, 16], [X - 66, 400, 16]])).join('')}"/></clipPath>` + mien('M-20 150H790C900 150 966 260 984 420C994 500 990 600 984 640H-20Z', TH) + mien('M-20 150H790C840 150 876 172 904 204H-20Z', M.cham) + mien('M-20 450H986L989 502H-20Z', M.cham) + cua(140) + mien('M760 250H896C922 300 938 350 946 400H760Q748 400 748 386V264Q748 250 760 250Z', '#31557a') + cham(934, 560, 22, '#ffe08a') + `<g clip-path="url(#${this.id})">${khach(140, 5)}</g>` + mien(goc([[330, 226, 18], [610, 226, 18], [610, 640, 0], [330, 640, 0]]), '#4b5d6b') + mien('M330 520H610V640H330Z', '#5c6f7d') + '</g>' + mien('M-20 640H1044V672H-20Z', '#c9ba99') 
        const tru = (X) => `<g transform="translate(${X} 0)"><ellipse class="dat" cx="0" cy="902" rx="96" ry="10"/>${mien(goc([[-76, 566, 20], [76, 566, 20], [80, 900, 8], [-80, 900, 8]]), M.ngoc)}${mien(goc([[-76, 566, 20], [76, 566, 20], [76, 606, 0], [-76, 606, 0]]), '#2b655e')}<g transform="translate(0 700)"></g></g>`
        g.innerHTML = '<path/><path/>' + tru(204) + tru(776) + mien(goc([[724, 572, 6], [828, 572, 6], [828, 584, 6], [724, 584, 6]]), '#12302c'); const [c1, c2, t1, t2] = g.children, den = [t1, t2].map((e) => e.lastChild); for (const c of [c1, c2]) { c.setAttribute('fill', '#e8b04a'); c.setAttribute('fill-opacity', 0.94) }
        return (ta, the, { hien }) => {
          const h = kep(hien), [KX, KY] = this.khe; s.style.opacity = f(h * 10) / 10; s.setAttribute('transform', `translate(${f(-500 * (1 - muot(h)))} 0)`); datG(g, 0, 900 * (1 - Math.max(0, hien)), 1, 0, Math.max(0, hien)); cat(the.ve, ta > 1.9 && ta < 3.8 ? [[0, -100], [1024, -100], [1024, KY + 9], [0, KY + 9]] : null)
          const mo = nay((ta - 3.3) / 0.35), ok = ta > 3.02, w = tron(208, 22, mo); c1.setAttribute('d', goc([[270, 650, 0], [270 + w, 650, 34], [270 + w, 830, 34], [270, 830, 0]])); c2.setAttribute('d', goc([[710 - w, 650, 34], [710, 650, 0], [710, 830, 0], [710 - w, 830, 34]]))
          den.forEach((e) => { if (e.ok !== ok) { e.ok = ok; e.innerHTML = cham(0, 0, 40, ok ? '#5b9a58' : '#8c2a22') + (ok ? vach('M-20 2L-5 17L22-15', M.trang, 11) : vach('M-14-14L14 14M14-14L-14 14', M.trang, 11)) } })
        }
      },
    },
    证: {
      lon: 5.3, dat: 838, D: 8.4, vai: { bang: { ai: 'bangkhen', x: 512 } },
      dien: ['0.9 bang nhin phai', '1.3 bang mat tron 0.7', '2.05 bang nhin ta', '2.35 bang mat vui 1.7', '4.6 bang nhin trai', '5.3 bang nhin phai', '6 bang nhin ta', '6.1 bang mat vui 1'],
      sua(the, ta) { const p = the.bang, k = moBang(ta), e = giu(ta, 2.3, 4.2, 0.35, 0.5); p.gy = p.gy * 0.5 + (45 * k) / 6.4; p.nhinRot = 0; p.dat = kep(k); p.dy += 34 * (1 - k) - 5 * e; p.q -= 0.05 * e; p.rot += -3 * e + 2.2 * S((ta - 4.4) * 2.4) * giu(ta, 4.4, 6.9, 0.4) },
      dung(x) { const m = x.vai.bang.m, g = x.el(x.truoc, 'g'); return (ta) => { m.than.setAttribute('d', giayCuon(kep(moBang(ta), 0, 1.06))); g.innerHTML = [[116, 214, 0], [916, 300, 0.25], [150, 700, 0.45], [890, 760, 0.6]].map(([X, Y, d]) => DO_CANH.sao(X, Y, 44 * xung(ta, 2.3 + d, 3.3 + d) + 34 * xung(ta, 5.9 + d, 6.8 + d), VANG)).join('') } },
    },
  })

  /* ================= 课 号 码 歌 戏 ================= */
  /** Chữ 人 viết dần từng nét: u1, u2 từ 0 tới 1. Tâm (x, y), cạnh lon. Trả về chuỗi SVG, và viết.tip là chỗ đầu phấn trên sân. */
  const NET_NHAN = [[[515, 790], [540, 700], [505, 520], [400, 300], [250, 130], [30, 0]], [[500, 470], [560, 380], [680, 240], [800, 130], [1010, 30]]]
  const theoNet = (n, u) => { const P = NET_NHAN[n], L = P.slice(1).map((q, i) => Math.hypot(q[0] - P[i][0], q[1] - P[i][1])), T = L.reduce((a, b) => a + b, 0); let m = kep(u) * T, R = [P[0]]; for (let i = 0; i < L.length; i++) { const v = kep(m / L[i]); R.push([tron(P[i][0], P[i + 1][0], v), tron(P[i][1], P[i + 1][1], v)]); m -= L[i]; if (m <= 0) break } return R }

  /** Cầu thủ mang áo số. */
  const cauThu = (so, seed) => ({
    ten: `Mực áo số ${so}`, cao: 0.9, than: { w: 1, h: 1, seed }, mat: { y: -65, x: 12, to: 1.3 }, vai: [21, -43], tay: { mau: { ao: M.ngoc, ngan: 25, rong: [6, 6.8] } },
    mon: () => [{ lop: 'ao', thu: 0, goc: [0, -24], ve: ao(-50, M.ngoc) + mien('M-9-50L0-39L9-50Z', M.muc) }, { lop: 'than', thu: 1, goc: [0, -26], ve: `<text x="0" y="-13" text-anchor="middle" font-size="38" fill="${M.trang}" stroke="${M.trang}" stroke-width="4" stroke-linejoin="round" paint-order="stroke">${so}</text>`, song: so === 8 ? (g, t) => { const q = nhapDo(2, 4.3)(t); g.firstChild.style.fill = q > 0.01 ? `color-mix(in srgb, ${M.son} ${Math.round(q * 100)}%, ${M.trang})` : '' } : null }],
  })
  /** Ngày trên lịch: tờ 6 bay ở giây 5.9, tờ 7 bay ở giây 6.9. */
  const TO_LICH = [[6, 5.9], [7, 6.9], [8, 99]]
  const matNa = (vui) => mien(outline([[0, -91], [20, -88], [27, -74], [24, -52], [12, -37], [0, -33], [-12, -37], [-24, -52], [-27, -74], [-20, -88]]), vui ? M.trang : '#b9d3e0') + (vui ? vach('M-17-66Q-11-75-5-66M5-66Q11-75 17-66', M.muc, 4) + mien('M-14-54Q0-49 14-54Q10-41 0-41Q-10-41-14-54Z', M.son) : vach('M-18-64Q-11-70-5-70M5-70Q11-70 18-64', M.muc, 3.6) + E(-11, -62, 2.8, 3.4, M.muc) + E(11, -62, 2.8, 3.4, M.muc) + vach('M-10-44Q0-54 10-44', M.muc, 4) + mien('M15-58C10-50 11-46 15-46C19-46 20-50 15-58Z', '#4f8db3'))
  const LAT = 3.15
  Object.assign(NHAN_VAT, {
    cauthu7: cauThu(7, 121), cauthu8: cauThu(8, 122), cauthu9: cauThu(9, 123),
    lichxe: vat('Quyển lịch', 118, 146, goc([[-59, -140, 8], [59, -141, 8], [59, 0, 6], [-59, 0.5, 6]]), { x: 15, y: -120, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [0, -50], ve: mien(goc([[-52, -101, 3], [52, -101, 3], [52, -7, 4], [-52, -7, 4]]), '#e2d6bb') + mien(goc([[-52, -101, 3], [52, -101, 3], [52, -11, 4], [-52, -11, 4]]), M.trang) + `<text x="0" y="-24" text-anchor="middle" font-size="92" fill="${M.muc}">8</text>`, song: (g, t) => { const e = g.lastChild, q = nhapDo(7.55, 9.7)(t); e.textContent = t < TO_LICH[0][1] - 0.02 ? '' : t < TO_LICH[1][1] - 0.02 ? 7 : 8; e.style.fill = q > 0.01 ? `color-mix(in srgb, ${M.son} ${Math.round(q * 100)}%, ${M.muc})` : '' } },
      { lop: 'sau', thu: 0, goc: [0, -140], ve: vach('M-34-150V-134M34-150V-134', M.bacDam, 7) },
    ], { mau: { mau: M.cham } }),
    /* Kép hát: áo choàng vàng, hai mặt nạ cười và mếu. */
    dienvien: {
      ten: 'Mực diễn viên', cao: 0.9, than: { w: 1, h: 1, seed: 125 }, mat: { y: -62, x: 12, to: 1.4 }, vai: [22, -44], tay: { mau: { ao: M.trang, cuon: VANG } },
      mon: () => [
        { lop: 'sau', thu: 0, goc: [0, -50], xien: 1.1, lac: 0.4, vien: 0, ve: mien('M-20-56C-36-46-52-22-58 0Q-28 6 0 3Q28 6 58 0C52-22 36-46 20-56Z', VANG) + vach('M-40-34Q-46-18-48-2M40-34Q46-18 48-2', '#b57f1f', 3) },
        { lop: 'than', thu: 1, goc: [0, -44], ve: mien(outline([[-27, -50, 0.6], [0, -43], [27, -50, 0.6], [35, -40, 0.7], [24, -33, 0.5], [15, -28, 0.6], [6, -32, 0.5], [0, -26, 0.6], [-6, -32, 0.5], [-15, -28, 0.6], [-24, -33, 0.5], [-35, -40, 0.7]]), M.trang) },
        ...[1, 0].map((v) => ({ lop: 'truoc', thu: 2, goc: [0, -62], ve: matNa(v), sang: (t) => ((t < LAT) === !!v ? 1 : 0), dong: (t) => { const c = Math.abs(C(kep((t - LAT + 0.22) / 0.44) * PI)), l = nay((t - 6.05) / 0.35); return `translate(${f(5 * l)} ${f(-34 * l)}) rotate(${f(16 * l)} 0 -62) scale(${Math.max(0.04, c).toFixed(3)} 1)` } })),
      ],
    },
  })
  /** Thẻ mã vạch đeo ngực. */
  DO_THEM.thema = (k, so) => { let x = -24, v = ''; [...String(so), ...String(so * 7)].forEach((c, i) => { const w = 1.6 + (c % 3) * 1.3; if (x + w < 25) v += `M${f(x)}-39h${f(w)}v15h${f(-w)}Z`; x += w + 1.6 + ((+c + i) % 2) * 1.2 }); return [{ lop: 'truoc', thu: 1, goc: [0, -26], lac: 0.5, vien: 1, dong: (t) => `translate(0 -26) scale(${(1 - muot((t - 7.62) / 0.2)).toFixed(2)}) translate(0 26)`, ve: mien(goc([[-30, -44, 4], [30, -44.500, 4], [30, -5, 4], [-30, -4.500, 4]]), M.trang) + mien(v, M.muc) + `<text x="0" y="-9.500" text-anchor="middle" font-size="15.500" style="letter-spacing:.08em" fill="${M.muc}">${so}</text>` }] }

  /** Nốt nhạc: tâm đầu nốt ở 0,0. */
  const not = (m, kep2) => kep2 ? E(-20, 0, 13, 10, m, 'transform="rotate(-18 -20 0)"') + E(24, -7, 13, 10, m, 'transform="rotate(-18 24 -7)"') + vach('M-9-2V-54L35-62V-9', m, 6.5) + vach('M-9-52L35-60', m, 12) : E(0, 0, 14, 11, m, 'transform="rotate(-18)"') + vach('M12-3V-60C14-46 30-44 28-26', m, 6.5)

  Object.assign(CANH, {
    课: {
      lon: 3.45, dat: 938, D: 9.4, bang: [322, 618, 2.95], chuTam: [318, 334, 250],
      vai: { cogiao: { x: 668, y: 636 }, a: { ai: 'hoctro', x: 208 }, b: { ai: 'hoctro2', x: 512 }, c: { ai: 'hoctro3', x: 816 } },
      dien: ['0.9 cogiao nhin len', '0.95 a nhin len', '1 b nhin len', '1.05 c nhin len', '1.75 cogiao nhin trai', '1.9 a nhin len', '2 c nhin trai', '3.75 cogiao nhin b', '3.9 cogiao mat vui 0.8', '4.3 a nhin ta', '4.4 b nhin ta', '4.6 c nhin ta', '4.4 a mat vui 0.9', '5 cogiao nhin c', '5.1 cogiao mat tron 0.9', '5.35 b nhin c', '5.6 c nhin len', '5.65 c giatminh', '6.55 c mat vui 1.3', '6.5 cogiao gat', '6.6 cogiao mat vui 1.2', '6.7 b mat vui 1', '6.8 a mat vui 1', '7.6 cogiao nhin ta', '7.7 b nhin ta', '7.7 c nhin ta'],
      net1: (ta) => muot((ta - 2.05) / 0.62), net2: (ta) => muot((ta - 2.9) / 0.6),
      tip(ta) { const [X, Y, L] = this.chuTam, n = ta < 2.8 ? 0 : 1, q = theoNet(n, n ? this.net2(ta) : this.net1(ta)).at(-1), k = L / 1024; return [X + (q[0] - 512) * k, Y + (388 - q[1]) * k] },
      gio: { a: 4.2, b: 4.32, c: 4.55 },
      sua(the, ta, vai) {
        const g = the.cogiao, v = giu(ta, 1.7, 3.6, 0.35, 0.4); g.rot -= 7 * v; g.dx -= 16 * v; voi(the, vai, 'cogiao', 'T', this.tip(ta), v, { k: 0.5 })
        for (const k of ['a', 'b', 'c']) { const z = giu(ta, this.gio[k], 8.5, 0.3, 0.3); if (z > 0) for (const t of ['T', 'P']) voi(the, vai, k, t, [vai[k].m.x + the[k].dx * vai[k].m.s + phia(t) * 46, 676 + S(ta * 2 + vai[k].m.x) * 3], z, { k: 0.8, dai: 60 }); the[k].nhinRot *= 0.4 }
      },
      dung(x) {
        const [BX, BY, BL] = this.bang, [CX, CY, CL] = this.chuTam, b = DO_CANH.datBang(x.sau, x.kieu, { x: BX, y: BY, lon: BL, rong: 166, cao: 108, viet: '' }), bg = x.sau.lastChild, ph = bg.querySelector('.phan'); ph.nextSibling.remove(); ph.remove()
        const id = [maId('n'), maId('n')], chu = el(x.sau, 'g', { transform: `translate(${CX} ${CY}) scale(${CL / 1024}) translate(-512 388) scale(1 -1)` }); chu.innerHTML = CHU.人.net.map((d, i) => `<clipPath id="${id[i]}"><path d="${d}"/></clipPath><path clip-path="url(#${id[i]})" fill="none" stroke="${M.trang}" stroke-width="230" stroke-linejoin="round" stroke-linecap="round"/>`).join('')
        const n1 = chu.children[1], n2 = chu.children[3], ch = el(x.sau, 'g'), phan = el(x.truoc, 'g'), cu = NHAN_VAT.chuong; phan.innerHTML = vach('M-8 5L-26-13', M.trang, 13)
        ch.innerHTML = `<g>${cham(0, -3, 11.5, '#a96f16')}<circle cx="0" cy="-119" r="9" fill="none" stroke="#c98a22" stroke-width="6"/>${mien(cu.than.D, VANG)}${mien('M-58-17L58-16Q60-6 0-3Q-60-6-58-17Z', '#c98a22')}${cham(-14, -62, 4.2, M.muc)}${cham(14, -62.5, 4.2, M.muc)}</g><g></g>`
        const con = ['a', 'b', 'c'].map((k) => { const g = el(x.truoc, 'g'); g.innerHTML = `<g>${mien(goc([[-88, -76, 12], [88, -76, 12], [88, 76, 12], [-88, 76, 12]]), M.nau, 'stroke="var(--giay)" stroke-width="7" paint-order="stroke"')}${mien(goc([[-76, -64, 6], [76, -64, 6], [76, 64, 6], [-76, 64, 6]]), '#2b655e')}${chuHan('人', { lon: 128, mau: M.trang })}</g>${E(-52, 70, 12, 17, M.muc)}${E(52, 70, 12, 17, M.muc)}`; return { g, k } })
        const ve = (n, u) => (u > 0.001 ? 'M' + theoNet(n, u).map((q) => q.map(f).join(' ')).join('L') : '')
        return (ta, the, { hien }) => {
          b(hien); chu.style.opacity = f((1 - muot((ta - 8.7) / 0.25)) * 10) / 10; n1.setAttribute('d', ve(0, this.net1(ta))); n2.setAttribute('d', ve(1, this.net2(ta)))
          const v = giu(ta, 1.8, 3.6, 0.2), T = x.vai.cogiao.m.raSan(the.cogiao, the.cogiao.tay.T.c); datG(phan, T[0], T[1], v > 0.4 ? 1 : 0)
          const r = ta - 0.95, l = r > 0 ? 20 * Math.min(1, r / 0.15) * Math.exp(-r * 1.25) * S(r * 13) : 0; datG(ch, 884, 206, 1.12 * Math.max(0, hien)); ch.firstChild.setAttribute('transform', `rotate(${f(l)} 0 -122)`); const a = giu(ta, 1, 2, 0.1, 0.4); ch.lastChild.innerHTML = a > 0.02 ? `<g opacity="${f(a * 10) / 10}">${vach('M-76-88Q-86-62-78-36M-94-98Q-108-62-96-26M76-88Q86-62 78-36M94-98Q108-62 96-26', M.trang, 5)}</g>` : ''
          for (const { g, k } of con) { const t0 = this.gio[k], z = nay((ta - t0) / 0.32) * (1 - muot((ta - 8.5) / 0.3)), m = x.vai[k].m, X = m.x + the[k].dx * m.s, lat = k === 'c' ? 180 * (1 - nay((ta - 6.05) / 0.42)) : 0; datG(g, X, 614 + 120 * (1 - z) + S(ta * 2 + m.x) * 3, z * 0.88, S(ta * 2.4 + X) * 2); g.firstChild.setAttribute('transform', `rotate(${f(lat)})`) }
        }
      },
    },
    号: {
      lon: 3.55, dat: 872, D: 10.6, vai: { bay: { ai: 'cauthu7', x: 188 }, chin: { ai: 'cauthu9', x: 836 }, tam: { ai: 'cauthu8', x: 512, hoa: { ai: 'lichxe', t: 4.55, giay: 0.95 } } },
      dien: ['1.3 bay nhin tam', '1.35 chin nhin tam', '2.1 tam mat vui 1', '3.4 bay nhin ta', '3.5 chin nhin ta', '4.4 bay nhin tam', '4.4 chin nhin tam', '4.8 bay mat tron 0.8', '4.85 chin mat tron 0.8', '5.75 tam nhin xuong', '6.15 bay nhay 1 24', '6.2 bay mat vui 0.8', '7.1 tam nhin ta', '7.15 tam nhun 1.5', '7.4 tam mat vui 1.3', '7.6 bay mat vui 1', '7.7 chin mat vui 1', '9.4 bay nhin ta', '9.4 chin nhin ta'],
      sua(the, ta) { const p = the.tam, k = nay((ta - 1.55) / 0.4) * (1 - muot((ta - 4.2) / 0.35)); p.hien = 1 + 0.17 * k; p.dy += 13 * k - 12 * xung(ta, 1.5, 1.95); p.tay.T = phaTay(p.tay.T, THE_TAY.hong(-1), k); p.tay.P = phaTay(p.tay.P, THE_TAY.hong(1), k); if (ta > 5) p.nhinRot = 0 },
      dung(x) {
        const g = x.el(x.truoc, 'g'), m = x.vai.tam.hoa.m
        return (ta, the) => { let s = ''; TO_LICH.slice(0, 2).forEach(([so, t0], i) => { const hien = i ? ta > t0 - 0.02 && ta < t0 + 1 : ta > 5.42 && ta < t0 + 1; if (!hien) return; const u = kep((ta - t0) / 0.95), n = kep((ta - 5.42) / 0.3), h = i ? 1 : nay(n), vao = 1 - u ** 3, sgn = i ? 1 : -1
          s += `<g transform="translate(${f(sgn * 92 * u * u + sgn * 10 * S(u * 9) * u)} ${f(-101 - 74 * S(u * PI * 0.72))}) rotate(${f(sgn * 46 * u)}) scale(${(h * (0.35 + 0.65 * vao)).toFixed(3)} ${(h * (0.35 + 0.65 * vao) * (1 - 0.35 * S(u * PI))).toFixed(3)})">${mien(goc([[-52, 0, 3], [52, 0, 3], [52, 90, 4], [-52, 90, 4]]), M.trang, `stroke="${'var(--giay)'}" stroke-width="${u > 0 ? 3 : 0}" paint-order="stroke"`)}<text x="0" y="77" text-anchor="middle" font-size="92" fill="${M.muc}">${so}</text></g>` })
          g.innerHTML = s; theo(g, m, the.tam, ta, 10.6) }
      },
    },
    码: {
      lon: 3.7, dat: 796, D: 7.9, vai: { d: { ai: 'mucnho', x: -88, rieng: 1, them: ['thema 7249'] }, e: { ai: 'mucnho', x: -388, rieng: 1, them: ['thema 9116'] }, c: { ai: 'mucnho', x: 812, cuoi: { x: 212 }, them: ['thema 3350'] }, b: { ai: 'mucnho', x: 212, them: ['thema 2603'] }, a: { ai: 'mucnho', x: 512, cuoi: { x: 512 }, them: ['thema 1845'] } },
      dien: ['1 a nhin len', '1.6 a mat vui 0.9', '1.1 b nhin a', '3.2 b nhin len', '3.45 b mat vui 1.1', '3.4 a nhin ta', '4.4 d nhin len', '5.55 d nhin len', '5.75 d mat tron 0.9', '6.3 b nhin d', '6.6 d nhin ta', '6.7 d mat vui 0.8', '6.8 b nhin ta', '1.4 c nhin a', '2.4 c nhin ta'],
      quet: [1.25, 3.35, 5.45], so: [1845, 2603, 7249], bang: (ta) => 300 * (muot((ta - 2.4) / 0.75) + muot((ta - 4.5) / 0.75)),
      sua(the, ta) { const s = this.bang(ta), v = (this.bang(ta + 0.05) - this.bang(ta - 0.05)) / 0.1; for (const k in the) { const p = the[k]; p.dx += s / 3.33; p.rot += -v * 0.008 ; p.dat = 0; if (k === 'd' || k === 'e') p.hien = ta > 0.3 && ta < 7.9 ? 1 : 0 } const u = ta - 3.45; if (u > 0 && u < 1) the.b.rot += S(u * 26) * 6 * S(u * PI) },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g'), T = '#4a5560', XANH = '#5fae6a'
        t.innerHTML = '<g></g>' + mien(goc([[-60, 0, 0], [1084, 0, 0], [1084, 74, 0], [-60, 74, 0]]), T) + mien('M-60 0H1084V18H-60Z', '#343d46') + '<g></g><g></g>'
        const vet = t.children[3], con = t.children[4]; const [d, e] = ['d', 'e'].map((k) => x.vai[k].m)
        return (ta, the, { hien }) => {
          const h = Math.max(0, hien), dx = this.bang(ta); datG(t, 0, 796 + 260 * (1 - h), 1); vet.innerHTML = vach(Array.from({ length: 13 }, (_, i) => `M${f(-80 + ((i * 100 + dx) % 1300))} 9h34`).join(''), '#6f7c88', 7); con.innerHTML = [92, 302, 512, 722, 932].map((X) => `<g transform="translate(${X} 46) rotate(${f(dx * 2.2)})">${cham(0, 0, 19, '#c9cfd2')}${vach('M-10 0H10', T, 6)}</g>`).join('')
          for (const m of [d, e]) m.matG.style.opacity = ta > 7.76 ? 0 : 1
          const i = this.quet.findIndex((q) => ta >= q - 0.05 && ta < q + 1.05), q = i < 0 ? 0 : ta - this.quet[i], tia = i < 0 ? 0 : giu(q, 0, 0.72, 0.1, 0.12), xong = [...this.quet].reverse().findIndex((v) => ta > v + 0.62), so = xong < 0 ? '' : this.so[2 - xong], moi = xong < 0 ? 0 : ta - this.quet[2 - xong] - 0.62, sang = xong >= 0 && moi < 1.1
          const Y = tron(440, 740, muot(q / 0.7)); s.innerHTML = tia > 0.02 ? `<g opacity="${f(tia * 10) / 10}">${mien(`M470 250L554 250L690 ${f(Y)}L334 ${f(Y)}Z`, '#f3b3a0', 'opacity=".5"')}</g>` : ''
          t.firstChild.innerHTML = tia > 0.02 ? `<g transform="translate(0 -796)" opacity="${f(tia * 10) / 10}">${vach(`M340 ${f(Y)}H684`, '#e2503f', 9)}</g>` : ''
          datG(g, 512, -300 * (1 - h), 1); g.innerHTML = mien('M-26-40H26V80H-26Z', '#343d46') + mien(goc([[-178, 62, 26], [178, 62, 26], [150, 236, 26], [-150, 236, 26]]), T) + mien(goc([[-122, 92, 12], [122, 92, 12], [112, 192, 12], [-112, 192, 12]]), sang ? XANH : '#dcebdc') + mien(goc([[-60, 232, 4], [60, 232, 4], [46, 254, 6], [-46, 254, 6]]), '#e2503f') + (so ? `<text x="0" y="${162}" text-anchor="middle" font-size="${f(66 * (0.6 + 0.4 * nay(moi / 0.25)))}" fill="${sang ? M.trang : M.muc}">${so}</text>` : vach('M-52 142H52', '#a9bfa9', 12, 'style="stroke-dasharray:18 24"')) + (sang && moi < 0.6 ? vach('M196 70Q220 100 214 142M224 50Q256 100 246 158M-196 70Q-220 100-214 142M-224 50Q-256 100-246 158', XANH, 10, `opacity="${f(1 - moi / 0.6)}"`) : '')
        }
      },
    },
    歌: {
      lon: 6, dat: 930, D: 8.8, vai: { muc: { ai: 'ti', x: 452 } }, ngan: [4.2, 6.5],
      dien: ['0.9 muc nhin ta', '1.3 muc mat vui 2.4', '4.05 muc nhin len', '4.3 muc mat ngu 2.2', '6.55 muc mat tron 0.5', '7.1 muc nhin ta', '7.3 muc mat vui 1.1'],
      sua(the, ta) {
        const p = the.muc, [a, b] = this.ngan, hat = giu(ta, 1.2, 3.75, 0.3), k = giu(ta, a, b, 0.7, 0.16), da = giu(ta, 3.8, 4.15, 0.25, 0.2), u = ta - b - 0.1
        p.rot += S((ta - 1.2) * 4.3) * 6 * hat - 7 * k + 3 * da; p.q += Math.abs(S((ta - 1.2) * 4.3)) * 0.04 * hat - 0.15 * k * (0.75 + 0.25 * muot((ta - a) / 2)) + 0.09 * da + S(ta * 40) * 0.006 * giu(ta, 5.5, b, 0.3, 0.05)
        if (u > 0) p.q += 0.2 * Math.exp(-u * 3.4) * C(u * 13)
        p.tay.P = phaTay(p.tay.P, { c: [23, -29 - 3 * k], k: 1.25, dai: 52, tr: 1, nghi: false }, muot((ta - 0.3) / 0.4) * (1 - muot((ta - 8.2) / 0.35)))
        p.tay.T = phaTay(phaTay(p.tay.T, { c: [-50, -40 + S((ta - 1.2) * 8.6) * 7], k: 0.9, nghi: false }, hat), { c: [-56, -84 + S(ta * 14) * 1.5], k: 0.6, dai: 62, nghi: false }, k)
      },
      dung(x) {
        const mic = x.el(x.truoc, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m, MAU = [M.son, M.cham, M.ngoc, M.cam, M.tia]
        mic.innerHTML = `<g transform="translate(23 -30) rotate(-52)">${mien(goc([[-4.5, -17, 2], [4.5, -17, 2], [3.2, 13, 3], [-3.2, 13, 3]]), M.son, 'stroke="var(--giay)" stroke-width="2.200" paint-order="stroke"')}${cham(0, -23, 8.6, M.bac, 'stroke="var(--giay)" stroke-width="2.200" paint-order="stroke"')}${mien('M-6.500-18.500H6.500V-14.500H-6.500Z', '#6f6c66')}${vach('M-4.500-26Q0-30 4.500-26', M.trang, 1.8)}</g>` + mien('M17-28C16-34 21-37 27-35C31-33 31-25 27-22C22-20 18-23 17-28Z', M.muc)
        return (ta, the, { hien }) => {
          theo(mic, m, the.muc, ta, 8.8); const h = Math.min(nay((ta - 0.6) / 0.3), 1 - muot((ta - 8.2) / 0.3)); mic.style.opacity = kep(h); const [a, b] = this.ngan; let s = ''
          // Lúc hát thường: từng nốt nảy ra. Lúc ngân: một nốt kéo theo cái đuôi dài mãi không dứt.
          ;[1.45, 1.95, 2.4, 2.85, 3.3].forEach((t0, i) => { const u = (ta - t0) / 1.7; if (u <= 0 || u >= 1) return; const ph = i % 2; s += `<g transform="translate(${f(560 + (230 + ph * 120) * u + S(u * 7 + i) * 16)} ${f(600 - (330 + (1 - ph) * 110) * u)}) rotate(${f(S(u * 6 + i) * 14)}) scale(${(1.7 * nay(u / 0.16) * (1 - muot((u - 0.78) / 0.22))).toFixed(2)})">${not(MAU[i], ph)}</g>` })
          if (ta > a && ta < b + 0.9) { const u = muot((ta - a) / (b - a)), tan = muot((ta - b) / 0.75), P = (v) => [560 + 310 * v, 596 - 372 * v ** 1.25 + S(v * 13 - ta * 9) * 26 * (0.25 + v)], L = []; for (let i = 0; i <= 40; i++) { const v = tron(tan, u, i / 40); L.push(P(v).map(f).join(' ')) } s += tan < 1 ? vach('M' + L.join('L'), M.son, 15) : ''; const e = P(u); s += `<g transform="translate(${f(e[0])} ${f(e[1])}) rotate(${f(S(ta * 9) * 8)}) scale(${(2 * nay((ta - a) / 0.3) * (1 - muot((ta - b - 0.5) / 0.35))).toFixed(2)})">${not(M.son, 0)}</g>` }
          if (ta > 6.75 && ta < 7.5) { const u = (ta - 6.75) / 0.75; s += `<g opacity="${f((1 - u) * 10) / 10}" transform="translate(${f(610 + 90 * u)} ${f(586 + 20 * u)}) scale(${f(0.6 + u)})">${cham(0, 0, 20, M.trang)}${cham(24, -8, 15, M.trang)}${cham(20, 14, 13, M.trang)}</g>` }
          g.innerHTML = s
        }
      },
    },
    戏: {
      lon: 5.1, dat: 800, D: 9.6, vai: { san: { ai: 'sankhau', x: 512 }, dv: { ai: 'dienvien', x: 512, lon: 0.62, rieng: 1 } },
      dien: ['1.4 san nhin xuong', '1.5 dv nhay 2 16', '4.95 san mat tron 0.8', '6.15 dv mat tron 0.5', '6.3 dv nhin phai', '6.5 san nhin xuong', '6.6 dv nhin trai', '7 dv nhin ta', '7.1 san mat vui 1.4', '8.05 dv cui P 20 0.4', '8.9 san nhin ta'],
      sua(the, ta, vai) {
        const p = the.dv, cuoi = giu(ta, 1.25, 2.8, 0.3), meu = giu(ta, 3.35, 7.2, 0.35, 0.4), nga = kep((ta - 4.6) / 0.38), day = muot((ta - 7.2) / 0.45), n = nga * nga * (1 - day), r = ta - 4.98
        DO_CANH.ngoi(the, vai, 'dv', 'san', [0, -17], ta, 9.6); p.hien = ta > 0.8 && ta < 9.1 ? 1 : 0; p.hien *= Math.min(nay((ta - 0.85) / 0.35), 1 - muot((ta - 8.85) / 0.25)) || 0.001
        p.rot += S((ta - 1.3) * 6) * 7 * cuoi; p.dx += S((ta - 1.3) * 3) * 16 * cuoi
        p.tay.T = phaTay(p.tay.T, { c: [-50, -78 + S(ta * 6) * 5], k: 1, dai: 56, nghi: false }, cuoi); p.tay.P = phaTay(p.tay.P, { c: [50, -78 - S(ta * 6) * 5], k: 1, dai: 56, nghi: false }, cuoi)
        p.rot += -12 * meu * (1 - nga) + S(ta * 5) * 2.5 * meu * (1 - nga); p.tay.T = phaTay(p.tay.T, { c: [6, -36], k: 1.2, dai: 54, tr: 1, nghi: false }, meu); p.tay.P = phaTay(p.tay.P, { c: [49, -96], k: 0.9, dai: 66, nghi: false }, meu * (1 - n)); p.tay.P = phaTay(p.tay.P, { c: [40, -84], k: 0.8, dai: 56, nghi: false }, n)
        // Ngã lăn ra sàn, nảy một cái, rồi hé mặt nạ nhìn xem khán giả có vỗ tay không.
        p.xoay += 88 * n; p.dy += 35 * n; if (r > 0 && r < 0.5) p.dy -= 9 * Math.abs(S(r * 10)) * Math.exp(-r * 6); p.dx += -22 * n; if (n > 0.9) { const c = xung(ta, 5.35, 5.6) + xung(ta, 5.65, 5.9); p.chan = (i, q) => [q[0], q[1] + (i > 2 ? 9 * c : 0)] }
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'), kh = x.el(x.truoc, 'g'); const nep = (s) => mien(`M${s * 80}-112H${s * 50}C${s * 56}-84 ${s * 44}-52 ${s * 52}-18H${s * 80}Z`, M.son) + vach(`M${s * 72}-108V-20M${s * 62}-108Q${s * 64}-60 ${s * 60}-20`, '#93271e', 4); let d = 'M-82-108'; const X = [-82, -49, -16.5, 16.5, 49, 82]; for (let i = 0; i < 5; i++) d += `Q${(X[i] + X[i + 1]) / 2}-88 ${X[i + 1]}-108`
        g.innerHTML = nep(-1) + nep(1) + mien(d + 'V-114H-82Z', '#a93327') + vach(d, VANG, 4)
        const nguoi = [128, 320, 512, 704, 896].map((X, i) => { const e = el(kh, 'g'); e.innerHTML = '<path/><path/>' + mien(mantle({ seed: 131 + i, w: 1 + (i % 2) * 0.06 }), M.muc, 'stroke="var(--giay)" stroke-width="4" stroke-linejoin="round" paint-order="stroke"') + (i === 1 ? `<g transform="translate(2 -110)">${no(1.2, M.hong, M.trang)}</g>` : i === 3 ? `<g transform="translate(-1 -90)">${mien('M-33 2C-32-24-15-38 2-38C19-38 32-24 32 2C14 9-14 9-33 2Z', M.lam)}${cham(1, -38, 3.6, M.chamDam)}</g>` : ''); return { e, X, i } })
        return (ta, the, { hien }) => {
          theo(g, x.vai.san.m, the.san, ta, 9.6); const h = Math.max(0, hien); g.style.opacity = kep(hien); g.style.display = h > 0.01 ? '' : 'none'
          for (const { e, X, i } of nguoi) { const vo = giu(ta, 6.5 + i * 0.09, 8.9, 0.25), n = Math.abs(S(ta * 11 + i * 0.9)), nh = Math.abs(S(ta * 5.5 + i)) * 10 * vo + 16 * xung(ta, 4.95 + i * 0.02, 5.35); datG(e, X, 1108 + (i % 2) * 12 + 300 * (1 - h) - nh, 2.35, S(ta * 1.1 + i * 2) * 2)
            ;[-1, 1].forEach((s, j) => { const c = [s * (4 + 17 * n), -134], a = [s * 20, -40], b = [s * 58, -92], q = (u, v) => [tron(u[0], v[0], vo), tron(u[1], v[1], vo)]; e.children[j].setAttribute('d', vo > 0.02 ? khucTua(a, q([s * 30, -40], b), q([s * 30, -30], c), rongTay(4.4, 3.4, 3)) : ''); e.children[j].setAttribute('fill', M.muc) }) }
        }
      },
    },
  })
  CHUNG.剧 = '戏'
}
