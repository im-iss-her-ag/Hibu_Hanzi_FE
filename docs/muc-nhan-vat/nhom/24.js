/* 24: NÓNG LẠNH, VỊ: 热冷寒凉温暖甜酸苦辣咸淡浓. Xem giao-viec-10.md.
   Hai khung cảnh chung: NHIET (热 冷 温: nhiệt kế bên trái, mực bên phải) và NEM (甜 酸 苦 辣 咸 淡 浓: mực ngồi sau bàn thấp, món ở bên phải, cắn lúc giây 1.2, biến sắc từ giây 1.5).
   Dùng chung được: NHAN_VAT.nhietke (kèm DO_THEM.thuyngan), mucnem, quachanh, humat; DO_CANH.dangMau (màu dâng lên trong người, mép lượn sóng); DO_THEM.rangcam (răng va lập cập), quatmo. */
{
  const { goc, sao, giotNho } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, can } = DO_CANH.tien
  const vong = (v, n) => ((v % n) + n) % n, tram = (v) => Math.round(v * 100) / 100
  const LANH = '#5c9bd0', AM = '#e08a3c', NONG = M.son, RET = '#6f9fc4', GO = '#a8703c', GO_DAM = '#7d4f28'
  const tronMau = (a, b, u) => (u <= 0 ? a : u >= 1 ? b : `color-mix(in srgb, ${b} ${Math.round(u * 100)}%, ${a})`)
  /** Nền có màu thì bỏ viền giấy quanh người, bóng chân ngả sẫm theo nền. */
  const boVien = (x) => { for (const v of Object.values(x.vai)) for (const m of [v.m, ...v.chuoi.map((c) => c.m)]) { m.gVien.style.display = 'none'; m.bong.style.fill = '#1d1a1624' } }
  const phu = (cha, d, mau) => { const e = el(cha, 'path', { d, fill: mau }); return (h, m) => { e.style.opacity = tram(kep(h)); if (m && e.m1 !== m) e.setAttribute('fill', (e.m1 = m)) } }
  const KHUNG = 'M-60-60H1084V1084H-60Z'

  Object.assign(DO_CANH, {
    /** Màu dâng trong người vai ten, mép lượn sóng như nước. Gọi trong dung(): const d = DO_CANH.dangMau(x, 'muc', màu); mỗi khung hình d(dam, muc, t, tren).
        muc 0…1: mép màu từ chân tới đầu. tren: 1 thì phần có màu là phần TRÊN mép (màu rút dần lên đầu). Tay vẽ trước mặt cũng đổi màu theo. */
    dangMau(x, ten, mau) {
      const m = x.vai[ten].m, n = DO_CANH.nhuom(x, ten, mau), r = [...m.g.querySelectorAll('clipPath rect')].pop(), p = el(r.parentNode, 'path'); r.setAttribute('width', 0)
      return (dam, muc = 1, t = 0, tren = 0) => {
        n(dam, 1); const y = tron(12, -140, muc), a = 3.4 * S(kep(muc) * PI) ** 0.5; let d = `M-200 ${tren ? -220 : 80}`; for (let X = -200; X <= 200; X += 10) d += `L${X} ${f(y + a * S(X * 0.16 + t * 7) + a * 0.4 * S(X * 0.31 - t * 5))}`; p.setAttribute('d', d + `L200 ${tren ? -220 : 80}Z`)
        const tay = dam * (tren ? 1 - kep((muc - 0.2) / 0.25) : kep((muc - 0.2) / 0.25)); m.tayTr.style.setProperty('--muc', tay > 0.01 ? `color-mix(in srgb, ${mau} ${Math.round(tay * 100)}%, #1d1a16)` : '#1d1a16')
      }
    },
  })

  Object.assign(NHAN_VAT, {
    /** Mực trơn mắt to hơn, dành cho cảnh diễn bằng mặt. Miệng đặt ở -41, cỡ 1.35. */
    mucnem: { ...NHAN_VAT.muc, ten: 'Mực nếm', mat: { x: 13, y: -60, to: 1.6 } },
  })
  const MIENG = 'mieng -41:1.35 '

  /* ---------- Nhiệt kế ---------- */
  /** Mực nước của ba chữ theo giờ, 0 là đáy, 1 là kịch trần. */
  const COT_NUOC = {
    nong: (t) => 0.48 - 0.07 * xung(t, 0.5, 0.95) + 0.52 * nay((t - 0.88) / 0.42) - 0.2 * khoang(t, 5.05, 6.25, 0.45) + 0.012 * S(t * 34) * len(t, 1.2, 0.3),
    lanh: (t) => 0.48 + 0.05 * xung(t, 0.5, 0.95) - 0.46 * muot((t - 0.88) / 0.45) + 0.05 * rung(t, 1.33, 18, 6) + 0.01 * S(t * 40) * len(t, 1.5, 0.3),
    am: (t) => 0.06 + 0.44 * nay((t - 0.6) / 0.6) + 0.09 * rung(t, 1.1, 9, 2.6) + 0.008 * S(t * 1.9),
  }
  const mauNuoc = (v) => (v < 0.45 ? tronMau(LANH, AM, kep((v - 0.26) / 0.18)) : tronMau(AM, NONG, kep((v - 0.6) / 0.25)))
  Object.assign(NHAN_VAT, {
    nhietke: vat('Nhiệt kế', 74, 174, outline([[0, -174], [15, -169], [22, -155], [22, -110], [22, -72, 0.6], [34, -50], [37, -33], [29, -10], [0, 0], [-29, -10], [-37, -33], [-34, -50], [-22, -72, 0.6], [-22, -110], [-22, -155], [-15, -169]]), { x: 11, y: -33, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [0, -60], ve: hop(-8.5, -164, 6.5, -50, 7.4, '#e3d9c6') + cham(-1, -33, 29, '#e3d9c6') },
      { lop: 'than', thu: 2, goc: [14, -110], ve: Array.from({ length: 9 }, (_, i) => vach(`M${i % 2 ? 13.5 : 11} ${-74 - i * 10}H17.500`, i < 3 ? LANH : i < 6 ? AM : NONG, 2.6)).join('') },
    ], { mau: { mau: M.trang } }),
  })
  Object.assign(DO_THEM, {
    /** Cột nước trong nhiệt kế: 'thuyngan nong', 'thuyngan lanh', 'thuyngan am'. */
    thuyngan: (k, c) => [{ lop: 'than', thu: 0, goc: [0, -33], ve: '', song: (g, t) => {
      const v = COT_NUOC[c](t), y = tron(-64, -161, kep(v, 0, 1.02)), m = mauNuoc(v), r = 25 + 1.6 * (c === 'nong' ? S(t * 9) * len(t, 1.3, 0.4) : 0)
      g.innerHTML = cham(-1, -33, f(r), m) + mien(goc([[-6.5, y, 5.4], [4.5, y, 5.4], [4.5, -40, 0], [-6.5, -40, 0]]), m) + vach('M-19-41C-17-47-13-51-9-53', '#ffffff', 3.2, 'opacity=".55"')
        // Nóng quá thì sủi bọt trong cột nước.
        + (c === 'nong' && t > 1.5 ? [0, 1, 2, 3].map((i) => { const u = vong(t * 0.9 + i / 4, 1); return cham(f(-1 + 2.4 * S(u * 9 + i)), f(tron(-60, y + 8, u)), f(1.9 * S(u * PI)), '#f0a08f') }).join('') : '')
    } }],
    /** Răng va lập cập từ giây a tới giây b: hai hàm răng mở khép thật nhanh. Đặt ở chỗ miệng của mucnem. */
    rangcam: (k, ...a) => [{ lop: 'mat', thu: 0, goc: [0, -41], theo: 1.05, ve: '', song: (g, t) => {
      let z = 0; for (let i = 0; i < a.length; i += 2) z = Math.max(z, Math.min(nay((t - a[i]) / 0.2), muot((+a[i + 1] - t) / 0.15))); if (z < 0.02) { g.innerHTML = ''; return }
      const ho = 3.6 * Math.abs(S(t * 25)), lech = 0.9 * S(t * 12.5), rg = (y0, y1) => hop(-9.5, y0, 9.5, y1, 1.6, M.trang) + vach(`M-4.700 ${f(y0 + 0.8)}V${f(y1 - 0.8)}M0 ${f(y0 + 0.8)}V${f(y1 - 0.8)}M4.700 ${f(y0 + 0.8)}V${f(y1 - 0.8)}`, '#b9ada0', 1)
      g.innerHTML = `<g transform="translate(0 -41) scale(${tram(z * 1.12)})">${hop(-12, f(-7 - ho / 2), 12, f(7 + ho / 2), 5, '#8c2a22')}${rg(-5.4 - ho / 2, -0.3 - ho / 2)}<g transform="translate(${f(lech)} 0)">${rg(0.3 + ho / 2, 5.4 + ho / 2)}</g></g>`
    } }],
    /** Quạt mo cầm tay: 'quatmo T a b', hiện từ giây a tới giây b. Góc phe phẩy lấy từ GOC_QUAT. */
    quatmo: (k, tay, a, b) => [{ lop: 'cam', tay, thu: 0, dong: (t) => `rotate(${f(GOC_QUAT(t))}) scale(${tram(0.86 * Math.max(0.001, Math.min(nay((t - a) / 0.35), muot((b - t) / 0.25))))})`,
      ve: vach('M0 9L0-14', GO_DAM, 5.4) + mien(outline([[0, -8, 0.6], [17, -14], [27, -32], [23, -52], [7, -63], [-9, -62], [-24, -51], [-27, -31], [-16, -13]]), '#e9bd5c', `stroke="${GIAY}" stroke-width="3" paint-order="stroke"`) + vach('M0-10V-55M0-12L13-50M0-12L-13-50M0-14L20-36M0-14L-20-36', '#c08d34', 2) + vach('M-6-10Q0-5 6-10', M.son, 4) }],
  })
  const GOC_QUAT = (t) => tron(4, -20, khoang(t, 4.95, 6.2, 0.35)) + 21 * S(t * 15) * khoang(t, 2.75, 7.5, 0.3)

  /** Khung chung của 热 冷 温. nen: [màu tường, màu đất]. */
  const NHIET = ({ D = 8.6, cot, nen, them, dien, sua, dung, vai = {} }) => ({
    lon: 5, dat: 934, D, vai: { nk: { ai: 'nhietke', x: 222, lon: 0.93, them: [`thuyngan ${cot}`] }, muc: { ai: 'mucnem', x: 672, lon: 1.1, them }, ...vai }, dien,
    sua(the, ta, v) { nin(v.nk.m, the.nk, ta, D, 0); the.nk.dat = 0.8; sua.call(this, the, ta, v) },
    dung(x) {
      boVien(x); const a = phu(x.sau, KHUNG, nen[0]), b = phu(x.sau, 'M-60 846Q512 834 1084 846V1084H-60Z', nen[1]), g = dung.call(this, x)
      return (ta, the, o) => { const h = kep(o.hien) * tron(0.35, 1, len(ta, 0.8, 0.9)); a(h); b(h); g(ta, the, o) }
    },
  })
  Object.assign(CANH, {
    热: NHIET({
      cot: 'nong', nen: ['#f4cf97', '#e6b476'], them: [MIENG + '1.55 hau 2.35 leluoi 4.95 0 6.25 leluoi 7.7 0', 'mohoi 1.8 7.7', 'quatmo T 2.4 7.75'],
      dien: ['0.45 muc nhin nk', '0.9 nk nhin len', '1.3 nk mat hoang 1.2', '1.4 muc mat tron 0.7', '2.15 muc nhin ta', '2.35 muc mat lo 2.4', '2.6 nk nhin ta', '3 nk mat lo 1.9', '4.75 muc nhin nk', '4.95 nk mat vui 1.25', '6.2 muc nhin ta', '6.25 muc mat lo 1.3', '6.3 nk mat lo 1.4', '7.75 muc nhin nk'],
      sua(the, ta) {
        const p = the.muc, q = the.nk, w = S(ta * 15), k = khoang(ta, 2.75, 7.5, 0.3), quat = khoang(ta, 4.95, 6.2, 0.35)
        // Cột nước đụng trần, cả cái nhiệt kế nảy lên một cái.
        q.dy -= 4 * xung(ta, 1.2, 1.5); q.q += 0.07 * rung(ta, 1.5, 18, 6) - 0.03 * xung(ta, 1.15, 1.45); q.dx += 0.35 * S(ta * 41) * khoang(ta, 1.4, 5, 0.2)
        // Người xẹp xuống vì nóng, thở dồn.
        p.q += 0.07 * khoang(ta, 1.7, 7.9, 0.6) + 0.022 * S(ta * 10) * khoang(ta, 2.4, 7.6, 0.3) - 0.05 * xung(ta, 1.4, 1.75); p.rot += 1.6 * S(ta * 15 - 0.7) * k - 7 * quat
        p.tay.T = phaTay(p.tay.T, { c: [tron(-50, -50, quat) + 3 * w, tron(-58, -66, quat) + 2 * w], k: 0.9, dai: 60 }, len(ta, 2.05, 0.4) * (1 - len(ta, 7.6, 0.4)))
        p.tay.P = phaTay(p.tay.P, { c: [20 - 26 * muot((ta - 3.65) / 0.5), -80 + 3 * S(ta * 9)], k: 1.2, dai: 72, tr: 1 }, khoang(ta, 3.3, 4.5, 0.3))
      },
      dung(x) {
        const mau = DO_CANH.dangMau(x, 'muc', NONG), g = x.el(x.truoc, 'g'), s = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          mau(0.92 * muot((8.35 - ta) / 0.35), 0.02 + 1 * muot((ta - 1.55) / 1.05), ta)
          const m = x.vai.muc.m; let d = '', h = ''
          // Khí nóng bốc lên sau lưng.
          for (const [X, i] of [[430, 0], [890, 1.7], [960, 3.1], [500, 4.4]]) { const u = vong(ta * 0.42 + i * 0.37, 1), o = S(u * PI) * len(ta, 1.3, 0.8) * kep(hien); h += vach('M' + Array.from({ length: 9 }, (_, j) => `${f(X + 13 * S(j * 0.95 + ta * 5 + i))} ${f(780 - u * 330 - j * 17)}`).join('L'), '#fbe6bd', 12, `opacity="${tram(o)}"`) } s.innerHTML = h
          // Mồ hôi rơi thành vũng, hơi xì ra ở đỉnh nhiệt kế.
          for (let i = 0; i < 8; i++) { const a = 2.1 + i * 0.68, u = (ta - a) / 0.7; if (u <= 0 || u >= 1) continue; const z = i % 2 ? 1 : -1, [X, Y] = m.raSan(the.muc, [z * 31, -88]); d += giotNho(X + z * 46 * u, Y + 40 * u + 420 * u * u, 17 * kep(u / 0.2) * kep((1 - u) / 0.1), LANH, -z * 8) }
          const vu = khoang(ta, 2.8, 8.2, 0.4) * (0.5 + 0.5 * len(ta, 2.8, 4)); h = vu > 0.02 ? E(848, 948, 92 * vu, 13 * vu, '#8fc0e0') + E(514, 954, 66 * vu, 10 * vu, '#8fc0e0') : ''; s.innerHTML += h
          for (let i = 0; i < 5; i++) { const u = vong(ta * 1.1 + i / 5, 1), z = khoang(ta, 1.35, 7.9, 0.3); if (z > 0.02) d += cham(f(222 + (i % 2 ? 1 : -1) * (24 + 60 * u)), f(140 - 26 * S(u * 2)), f((8 + 15 * u) * z * kep((1 - u) / 0.4)), M.trang) } g.innerHTML = d
        }
      },
    }),
    冷: NHIET({
      cot: 'lanh', nen: ['#c9dbe4', '#a9c4d2'], them: ['rangcam 1.75 4.3 5.95 8.05', MIENG + '1.45 hau 1.72 0 4.45 hau 5.75 0'],
      dien: ['0.45 muc nhin nk', '0.95 nk nhin xuong', '1.35 nk mat tron 0.5', '1.4 muc mat tron 0.35', '1.75 muc nhin ta', '1.75 muc mat chat 1.45', '1.9 nk nhin ta', '2.3 nk mat chat 1.7', '3.2 muc mat tron 1.1', '4.3 muc nhin xuong', '4.45 muc mat ngu 1.3', '5.9 muc nhin nk', '5.9 nk nhin phai', '6.7 muc nhin ta', '6.75 muc mat chat 1.3', '6.9 nk nhin ta', '6.9 nk mat chat 1.1'],
      sua(the, ta) {
        const p = the.muc, q = the.nk, run = khoang(ta, 1.6, 4.35, 0.15) + khoang(ta, 5.9, 8.2, 0.2), ha = khoang(ta, 4.3, 5.9, 0.3), om = khoang(ta, 1.5, 8.35, 0.3)
        q.dx += 0.55 * S(ta * 45) * (khoang(ta, 2, 4.2, 0.2) + khoang(ta, 6.4, 8.1, 0.2)); q.q += 0.05 * rung(ta, 1.35, 17, 6)
        p.dx += 1.15 * S(ta * 47) * run; p.q += 0.075 * om - 0.06 * xung(ta, 1.42, 1.75) + 0.012 * S(ta * 31) * run; p.rot += 1.2 * S(ta * 23) * run
        // Ôm chặt lấy người; giữa chừng chụm tay lên miệng hà hơi, xoa xoa.
        const xoa = S(ta * 13) * khoang(ta, 5.1, 5.85, 0.1)
        p.tay.T = phaTay(p.tay.T, { c: [tron(21, -5, ha), tron(-31, -30, ha) + 3 * xoa], k: tron(0.9, 1.3, ha), dai: tron(62, 54, ha), tr: 1 }, om); p.tay.P = phaTay(p.tay.P, { c: [tron(-21, 7, ha), tron(-24, -29, ha) - 3 * xoa], k: tron(0.9, 1.3, ha), dai: tron(62, 54, ha), tr: 1 }, om)
        p.chan = (i, c) => [c[0] * (1 - 0.22 * om), c[1]]
      },
      dung(x) {
        const mau = DO_CANH.dangMau(x, 'muc', RET), g = x.el(x.truoc, 'g'), nk = x.vai.nk.m, bang = el(nk.gTruoc, 'g')
        // Mũ tuyết trên đỉnh và mấy nhũ băng dưới bầu nhiệt kế.
        bang.innerHTML = `<g>${mien(outline([[0, -180], [16, -174], [25, -160], [20, -149, 0.7], [13, -155], [5, -147, 0.7], [-4, -154], [-13, -145, 0.7], [-25, -157], [-16, -174]]), '#edf7fb', 'stroke="#b5d3e0" stroke-width="2"')}</g>` + [[-25, -56, 20], [25, -58, 24], [30, -46, 15]].map(([X, Y, l]) => `<g>${mien(`M${X - 5} ${Y}H${X + 5}L${X} ${Y + l}Z`, '#e8f4f8', 'stroke="#e8f4f8" stroke-width="2" stroke-linejoin="round"')}</g>`).join('')
        return (ta, the, { hien }) => {
          mau(0.85 * muot((8.35 - ta) / 0.35), 0.02 + muot((ta - 1.4) / 0.95), ta)
          ;[...bang.children].forEach((e, i) => { const z = Math.min(nay((ta - 1.5 - i * 0.18) / 0.4), muot((8.3 - ta) / 0.3)), [X, Y] = [[0, -160], [-25, -56], [25, -58], [30, -46]][i]; e.style.display = z > 0.01 ? '' : 'none'; e.setAttribute('transform', `translate(${X} ${Y}) scale(${tram(Math.max(z, 0))}) translate(${-X} ${-Y})`) })
          let d = ''; const m = x.vai.muc.m, [X, Y] = m.raSan(the.muc, [0, -34])
          // Hơi thở trắng: từng cụm nhỏ khi run, một luồng dài khi hà vào tay.
          for (let i = 0; i < 9; i++) { const u = (ta - 4.55 - i * 0.11) / 0.9; if (u > 0 && u < 1) d += cham(f(X + (i % 2 ? 1 : -1) * (24 + (130 + 12 * i) * u)), f(Y + 26 - 30 * u - 70 * u * u), f((13 + 30 * u) * kep((1 - u) / 0.45)), M.trang, 'opacity=".9"') }
          for (const t0 of [2.2, 3.2, 6.6, 7.4]) for (let i = 0; i < 3; i++) { const u = (ta - t0 - i * 0.09) / 0.8; if (u > 0 && u < 1) d += cham(f(X + 90 + 95 * u + i * 16), f(Y - 36 - 46 * u - i * 13), f((9 + 15 * u) * kep((1 - u) / 0.5)), M.trang, 'opacity=".85"') }
          g.innerHTML = d
        }
      },
    }),
  })

  /* ================= Nếm: mực ngồi sau bàn, món bên phải ================= */
  const XN = 410, YN = 1020, YBAN = 840
  /** Vết cắn: phần còn lại nằm bên phải đường răng ở x = xc. */
  const conLai = (xc, r = 17) => { let d = `M160-160V160H${xc}`; for (let y = 160; y > -160; y -= 2 * r) d += `a${r} ${r} 0 0 0 0 ${-2 * r}`; return d + 'Z' }
  /** Miếng cầm tay: hai bản, còn nguyên và đã cắn (xc: một hoặc nhiều vết, lần cắn sau ăn sâu hơn). */
  const miengMon = (cha, ve, xc) => {
    const g = el(cha, 'g'); g.innerHTML = `<g>${ve}</g>` + xc.map((c) => { const id = maId('cn'); return `<g><clipPath id="${id}"><path d="${conLai(c)}"/></clipPath><g clip-path="url(#${id})">${ve}</g></g>` }).join('')
    return ({ X, Y, g: quay = 0, k = 1, da = 0 }) => { g.style.display = k > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(quay)}) scale(${tram(k)})`); [...g.children].forEach((e, i) => { e.style.display = i === Math.min(da, xc.length) ? '' : 'none' }) }
  }
  /** Đường đi của miếng: nằm ở F, lên miệng, cắn, hạ xuống H. can: các giây cắn, L: từ miệng tới tâm miếng, G: từ tâm miếng tới bàn tay. */
  const duaMieng = (vai, the, ta, { F, H, L, G, can: C1 = [1.2], g0 = 0, g1 = 0, bo = 99, tu = 0.42 }) => {
    const m = vai.muc.m, p = the.muc, [mx, my] = m.raSan(p, [0.5, -39]), MI = [mx + L[0], my + L[1]]; let P = F, w = 0, da = 0
    C1.forEach((t0, i) => { const di = len(ta, t0 - 0.37, 0.3), ve = len(ta, t0 + 0.2, 0.34), A = i ? H : F; if (ta >= t0 - 0.37) { const D1 = [tron(A[0], MI[0], di), tron(A[1], MI[1], di) - (i ? 0 : 46) * S(di * PI)]; P = [tron(D1[0], H[0], ve), tron(D1[1], H[1], ve)]; w = i ? 1 : di } if (ta >= t0) da = i + 1 })
    const roi = kep((ta - bo) / 0.32), nay2 = xung(ta, bo + 0.32, bo + 0.56), o = { X: P[0] + 46 * roi, Y: tron(P[1] + (w ? 4 * S(ta * 2.2) * len(ta, C1.at(-1) + 0.6, 0.5) : 0), YBAN + 42, roi * roi) - 26 * nay2, g: tron(g0, g1, w) + 34 * roi, da }, u = len(ta, tu, 0.4) * (1 - len(ta, bo, 0.35)); tayToi(vai, the, 'muc', 'P', [o.X + G[0], o.Y + G[1]], u, { k: 0.75, tr: 1, dai: 56 }); return o
  }
  /** Khung chung: bàn nằm trước mực, sau món. mieng: { ve, xc, F, H, L, G… } là miếng cầm tay. */
  const NEM = ({ D = 8.6, x: X0 = XN, mon, them, dien, mieng: mg, sua, dung, ...khac }) => ({
    ...khac,
    lon: 7.4, dat: YN, D, vai: { muc: { ai: 'mucnem', x: X0, them }, mon: { x: 812, y: 930, ...mon } }, dien,
    sua(the, ta, vai) { the.muc.nhinRot *= 0.5; the.mon.nhinRot *= 0.4; the.mon.dat = 0.8; sua?.call(this, the, ta, vai); if (mg) this.mg = duaMieng(vai, the, ta, mg) },
    dung(x) {
      const b = document.createElementNS(NS, 'g'); x.vai.mon.m.g.before(b); b.innerHTML = mien(`M-60 ${YBAN}H1084V1100H-60Z`, '#d9b27c') + mien(`M-60 ${YBAN}H1084V${YBAN + 16}H-60Z`, '#e7c592'); x.vai.mon.m.gVien.style.display = 'none'; x.vai.mon.m.bong.style.fill = '#b98f58'
      const s = x.el(x.truoc, 'g'), dat = mg && miengMon(s, mg.ve, mg.xc ?? []), g = dung?.call(this, x)
      return (ta, the, o) => { const h = kep(o.hien); b.setAttribute('transform', `translate(0 ${f(260 * (1 - h))})`); b.style.opacity = tram(h); dat?.({ ...this.mg, k: Math.min(nay((ta - 0.3) / 0.35), muot((D - 0.15 - ta) / 0.3)) }); g?.(ta, the, o) }
    },
  })
  /** Vài giọt bắn ra từ (x, y) lúc t0. */
  const ban = (ta, t0, x, y, mau, { n = 7, xa = 120, r = 13, lau = 0.6, ha = 90 } = {}) => { const u = (ta - t0) / lau; if (u <= 0 || u >= 1) return ''; let d = ''; for (let i = 0; i < n; i++) { const a = -PI * (0.08 + (0.84 * i) / (n - 1)), v = xa * (0.75 + 0.35 * Math.abs(S(i * 2.3))); d += giotNho(x + C(a) * v * u, y + S(a) * v * u * 1.2 + ha * u * u, r * (0.7 + 0.4 * Math.abs(S(i * 1.7))) * kep((1 - u) / 0.3), mau, (a * 180) / PI + 90) } return d }
  const TIM = 'M0 17C-26-2-20-19-9-18.500C-4-18-1-14 0-11C1-14 4-18 9-18.500C20-19 26-2 0 17Z'
  const traiTim = (x, y, k, g = 0, m = '#e5493c') => (k < 0.02 ? '' : `<path d="${TIM}" fill="${m}" transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${tram(k)})"/>`)

  /* ---------- Món ---------- */
  const VO_CHANH = '#f0c93a', RUOT_CHANH = '#f6de72'
  const latChanh = cham(0, 0, 66, VO_CHANH) + cham(0, 0, 56, '#fdf6d8') + Array.from({ length: 8 }, (_, i) => `<g transform="rotate(${i * 45 + 22})">${mien('M4-9L15-40Q0-54-15-40L-4-9Q0-5 4-9Z', RUOT_CHANH)}</g>`).join('')
  const MAT_ONG = '#eda62a', MAT_DAM = '#d58a1c'
  const ONG_OT = NHAN_VAT.otdo.than.D
  Object.assign(NHAN_VAT, {
    humat: vat('Hũ mật ong', 108, 112, outline([[0, -112], [30, -110], [36, -98, 0.6], [32, -88, 0.6], [50, -72], [54, -42], [46, -10], [26, 0], [-26, 0], [-46, -10], [-54, -42], [-50, -72], [-32, -88, 0.6], [-36, -98, 0.6], [-30, -110]]), { x: 14, y: -44, to: 1.5 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -100], ve: mien('M-60-120H60V-90Q0-83-60-90Z', '#fbe3a6') + E(0, -106, 28, 5.5, MAT_DAM) },
      { lop: 'ao', thu: 1, goc: [20, -90], ve: mien('M-60-90Q0-83 60-90V-76C52-70 47-72 45-64C43-56 35-56 34-65C32-73 24-71 22-66C20-52 9-52 7-66C5-74-5-73-8-69C-12-62-20-63-22-70C-26-77-38-70-60-76Z', '#f9d274') },
      { lop: 'ao', thu: 2, goc: [0, -20], ve: vach('M-60-14Q0-6 60-14', MAT_DAM, 4) },
    ], { mau: { mau: MAT_ONG }, mauMat: M.muc }),
    quachanh: vat('Quả chanh vàng', 132, 96, outline([[-67, -46, 0.5], [-58, -56, 0.6], [-42, -80], [0, -96], [42, -80], [57, -57, 0.6], [67, -47, 0.5], [57, -36, 0.6], [42, -14], [0, 0], [-42, -14], [-57, -36, 0.6]]), { x: 14, y: -47, to: 1.5 }, () => [
      { lop: 'than', thu: 0, goc: [20, -88], ve: mien(outline([[8, -92], [20, -112], [48, -118, 0.4], [40, -96], [22, -88]]), M.luc) + vach('M12-93L38-111', '#46703a', 2.4) + vach('M8-90L2-103', '#7a5a2c', 4) },
      { lop: 'than', thu: 1, goc: [-30, -70], ve: vach('M-44-62C-38-72-30-78-20-82', '#fae9a0', 5) + [[34, -30], [44, -46], [24, -18], [-36, -24]].map(([a, b]) => cham(a, b, 1.6, '#cfa526')).join('') },
    ], { mau: { mau: VO_CHANH }, mauMat: M.muc }),
  })

  /* ---------- Lửa phun: gốc ở (0, 0), chĩa sang phải ---------- */
  const luoiLua = (L, W, t, pha) => { const y = (u) => W * (0.16 + 0.84 * S(u * PI * 0.62) ** 0.9), r = (i) => S(t * 27 + i * 2.1 + pha), P = [[0, 0, 0.6]]; for (let i = 1; i < 5; i++) P.push([L * i * 0.17, -y(i / 5) + 0.1 * W * r(i)]); P.push([L * (0.93 + 0.05 * r(5)), -W * 0.86, 0.15], [L * 0.8, -W * 0.38, 0.7], [L * (1.1 + 0.05 * r(6)), -W * 0.12, 0.15], [L * 0.83, W * 0.2, 0.7], [L * (0.97 + 0.06 * r(7)), W * 0.74, 0.15]); for (let i = 4; i > 0; i--) P.push([L * i * 0.17, y(i / 5) + 0.1 * W * r(i + 9)]); return outline(P) }
  const phunLua = (x, y, g, k, t) => (k < 0.03 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)})">${mien(luoiLua(520 * k, 128 * k, t, 0), '#dd4a2a') + mien(luoiLua(400 * k, 88 * k, t, 1.4), '#f08a35') + mien(luoiLua(268 * k, 50 * k, t, 2.9), '#f8c955')}</g>`)

  Object.assign(CANH, {
    甜: NEM({
      D: 8.8, mon: { ai: 'humat', x: 822, lon: 0.39 },
      them: ['maHong 1.45 8.2 #ef7f93', MIENG + '0.98 leluoi 1.45 cuoito 2.6 cuoi 4.55 leluoi 5.1 cuoito 6.2 cuoi 8.1 0'],
      dien: ['0.4 muc nhin mon', '0.7 mon nhin muc', '0.95 muc nhin ta', '1.5 muc mat tim 2.75', '1.9 mon mat vui 1.3', '4.25 muc mat vui 0.8', '5.05 muc mat tim 2.9', '5.4 mon mat vui 2.2', '7.8 mon nhin ta'],
      mieng: {
        F: [700, 716], H: [618, 690], L: [72, -14], G: [54, 50], can: [1.2, 4.8], g0: 62, g1: 0,
        ve: `<g transform="rotate(43)">${vach('M10 0H112', GO, 15) + hop(-58, -31, 18, 31, 26, MAT_ONG) + vach('M-40-22V22M-22-27V27M-4-25V25', MAT_DAM, 6) + vach('M-46-10Q-46-20-38-24', '#fbe3a6', 6)}</g>`,
      },
      sua(the, ta) {
        // Tan chảy: người mềm ra, lún dần, đung đưa như giọt mật.
        const p = the.muc, z = khoang(ta, 1.5, 8.3, 0.7), nhao = khoang(ta, 5.1, 8.3, 0.9); p.q += -0.06 * xung(ta, 1.3, 1.7) + 0.07 * z + 0.09 * nhao + 0.02 * S(ta * 4) * z; p.rot += (4.5 * S(ta * 2.3) - 2) * z
        p.tay.T = phaTay(p.tay.T, { c: [-25, -46], k: 1.15, dai: 58, tr: 1 }, khoang(ta, 1.7, 8.2, 0.4)); the.mon.q += 0.03 * S(ta * 4) * khoang(ta, 1.9, 7.6, 0.4)
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'), sa = x.el(x.truoc, 'g')
        return (ta) => {
          // Sợi mật kéo dài từ đầu que, đứt thành giọt rơi xuống bàn.
          const q = this.mg, z = khoang(ta, 0.55, 8.4, 0.25), u = vong(ta - 0.55, 1.5) / 1.5, l = (26 + 118 * muot(u / 0.8)) * (1 - 0.85 * muot((u - 0.8) / 0.12)), X = q.X - 22, Y = q.Y + 14; let d = ''
          if (z > 0.02) { const w = 11 - 4 * kep(u / 0.8); d += mien(`M${f(X - 24)} ${f(Y - 8)}C${f(X - 14)} ${f(Y + 14)} ${f(X - w)} ${f(Y + 14)} ${f(X - w)} ${f(Y + 34)}V${f(Y + l * z)}A${f(w + 3)} ${f(w + 3)} 0 1 0 ${f(X + w)} ${f(Y + l * z)}V${f(Y + 34)}C${f(X + w)} ${f(Y + 14)} ${f(X + 14)} ${f(Y + 14)} ${f(X + 24)} ${f(Y - 8)}Z`, MAT_ONG); const r = kep((u - 0.8) / 0.2); if (r > 0 && r < 1) d += giotNho(X, Math.min(YBAN + 40, Y + 144 + 190 * r * r), 15, MAT_ONG) }
          const vu = khoang(ta, 2.05, 8.4, 0.4) * (0.6 + 0.4 * len(ta, 3, 4)); d = (vu > 0.02 ? E(592, 884, 66 * vu, 14 * vu, MAT_ONG) + E(572, 879, 18 * vu, 3.4 * vu, '#fbe3a6') : '') + d; g.innerHTML = d
          let h = ''; for (let i = 0; i < 8; i++) { const a = 1.7 + i * 0.75, v = (ta - a) / 1.7; if (v > 0 && v < 1) { const s = i % 2 ? 1 : -1; h += traiTim(XN + s * (170 + 38 * (i % 3)) + 22 * S(v * 6 + i), 330 - 230 * v, (1.15 + 0.4 * (i % 3)) * nay(v / 0.25) * kep((1 - v) / 0.25), 14 * S(v * 5 + i), i % 3 === 1 ? '#ef7f93' : '#e5493c') } } sa.innerHTML = h
        }
      },
    }),
    酸: NEM({
      D: 9, mon: { ai: 'quachanh', x: 812, lon: 0.355 },
      them: [MIENG + '0.95 ha 1.2 ngang 1.5 luon 3.3 bi 4.6 0 5.25 ha 5.5 ngang 5.7 luon 7.5 bi 8.2 0'],
      dien: ['0.4 muc nhin mon', '0.7 mon nhin muc', '0.95 muc nhin ta', '1.5 muc mat chat 0.7', '2.2 muc mat motT 2.2', '2 mon mat vui 1.5', '4.45 muc nhin mon', '4.5 mon nhin muc', '5.2 muc nhin ta', '5.7 muc mat chat 0.8', '6.5 muc mat motT 1.6', '6 mon mat vui 1.7', '8.1 mon nhin ta'],
      mieng: { F: [656, 822], H: [616, 704], L: [64, 4], G: [56, 46], can: [1.2, 5.5], xc: [-30, 2], g0: 20, g1: -8, ve: latChanh },
      sua(the, ta) {
        // Rúm cả người: co nhỏ lại, vai so lên, rồi rùng mình từng cơn.
        const p = the.muc, z = Math.max(khoang(ta, 1.5, 4.4, 0.12), khoang(ta, 5.7, 8.1, 0.12)), con = [1.5, 2.55, 3.5, 5.7, 6.75].reduce((s, a) => s + xung(ta, a, a + 0.62), 0)
        p.hien *= 1 - 0.1 * z; p.q += 0.09 * z + 0.03 * con; p.dx += 1.9 * S(ta * 52) * con; p.rot += -5 * z + 2.4 * S(ta * 40) * con; p.dau += 7 * z
        p.tay.T = phaTay(p.tay.T, { c: [-42, -31], k: 1.3, dai: 50 }, z); the.mon.dy -= 5 * Math.abs(S(ta * 7)) * (khoang(ta, 2.1, 3.4, 0.2) + khoang(ta, 6.1, 7.6, 0.2))
      },
      dung(x) {
        const g = x.el(x.truoc, 'g')
        return (ta, the) => {
          const [X, Y] = x.vai.muc.m.raSan(the.muc, [2, -40]); let d = ban(ta, 1.21, X + 40, Y, RUOT_CHANH, { n: 8, xa: 170 }) + ban(ta, 5.51, X + 40, Y, RUOT_CHANH, { n: 8, xa: 170 })
          // Vạch ê răng bật ra hai bên đầu theo từng cơn rùng mình.
          for (const a of [1.5, 2.55, 3.5, 5.7, 6.75]) { const u = (ta - a) / 0.62; if (u > 0 && u < 1) for (const s of [-1, 1]) for (let i = 0; i < 3; i++) d += `<g transform="translate(${f(XN + s * (264 + 34 * u + (i === 1 ? 18 : 0)))} ${f(380 + i * 84)}) rotate(${f(s * (i - 1) * 24 + (s < 0 ? 180 : 0))})">${vach('M0 0L14-13L26 11L42-4', '#f3d23c', 10, `opacity="${tram(S(u * PI) ** 0.5)}"`)}</g>` } g.innerHTML = d
        }
      },
    }),
    辣: NEM({
      D: 9.4, x: 450, mon: { ai: 'otdo', x: 858, lon: 0.4 },
      them: ['mohoi 2 7.8 ban', MIENG + '0.95 ha 1.2 ngang 1.75 hau 3.2 hato 4.85 leluoi 5.75 hato 6.35 leluoi 8.3 0'],
      dien: ['0.4 muc nhin mon', '0.7 mon nhin muc', '0.95 muc nhin ta', '1.5 muc mat hoang 1.6', '3.05 muc mat chat 1.8', '1.9 mon mat vui 1.1', '3.2 mon mat hoang 1.7', '4.85 muc mat lo 0.9', '5.75 muc mat chat 0.6', '6.35 muc mat lo 1.9', '5 mon nhin muc', '7 mon mat vui 1.2', '8.3 mon nhin ta'],
      mieng: {
        F: [690, 814], H: [650, 712], L: [90, 6], G: [54, 30], can: [1.2], xc: [-34], g0: 14, g1: -10, bo: 2.5,
        ve: `<g transform="translate(-84 14) rotate(97) scale(1.35)">${mien(ONG_OT, M.son)}${vach('M19-66C16-52 10-39 2-27', '#e88274', 4)}${vach('M6-114C5-124 8-132 16-136', '#4c7a3c', 7)}${mien(outline([[-19, -101, 0.6], [-12, -114], [4, -119], [20, -114], [27, -101, 0.6], [18, -104], [12, -97, 0.6], [4, -104], [-5, -97, 0.6], [-11, -104]]), M.luc)}</g>`,
      },
      /** Lửa to nhỏ theo giờ: một cú dài, rồi một cái ợ. */
      lua: (t) => Math.min(nay((t - 3.25) / 0.28), muot((4.85 - t) / 0.3)) * (1 + 0.05 * S(t * 31)) || 0, o: (t) => 0.5 * Math.min(nay((t - 5.78) / 0.16), muot((6.3 - t) / 0.2)),
      sua(the, ta) {
        const p = the.muc, k = Math.max(0, this.lua(ta)), o = Math.max(0, this.o(ta)) * 2
        p.dx += 1 * S(ta * 47) * (khoang(ta, 1.7, 3.1, 0.6) + 1.3 * k + o); p.q += -0.09 * khoang(ta, 2.5, 3.2, 0.5) + 0.07 * k + 0.05 * o + 0.025 * S(ta * 11) * khoang(ta, 4.9, 8.2, 0.2); p.rot += 5 * khoang(ta, 2.85, 3.25, 0.2) - 6 * k - 4 * o; p.dx += 4.5 * k; p.dy -= 8 * khoang(ta, 4.9, 8.3, 0.4)
        const v = khoang(ta, 4.95, 8, 0.3); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * (45 + 2.5 * S(ta * 20 + s)), -70 + 8 * S(ta * 20 + s)], k: 0.9, dai: 60 }, Math.max(v, khoang(ta, 2.55, 4.95, 0.3)))
        // Quả ớt trên bàn khoái chí, tới lúc lửa phun ngang đầu thì rụt xuống.
        the.mon.q += 0.16 * khoang(ta, 3.25, 4.95, 0.15) + 0.04 * S(ta * 12) * khoang(ta, 1.9, 3, 0.2); the.mon.dx += 0.7 * S(ta * 50) * khoang(ta, 3.3, 4.8, 0.1)
      },
      dung(x) {
        const mau = DO_CANH.dangMau(x, 'muc', NONG), g = x.el(x.truoc, 'g'), lua = document.createElementNS(NS, 'g'), nen = phu(x.sau, KHUNG, '#f5c283'); x.vai.mon.m.g.before(lua)
        return (ta, the) => {
          mau(0.94 * muot((8.9 - ta) / 0.4), 0.02 + muot((ta - 1.5) / 1), ta); const [X, Y] = x.vai.muc.m.raSan(the.muc, [3, -38]), k = this.lua(ta), o = this.o(ta); nen(0.8 * Math.max(0, k)); let d = phunLua(X, Y, -27, Math.max(k, o), ta); if (k > 0.3) for (let i = 0; i < 9; i++) { const u = vong(ta * 1.7 + i / 9, 1), a = -0.44 + 0.5 * S(i * 2.4); d += cham(f(X + C(a) * (240 + 330 * u)), f(Y + S(a) * (240 + 330 * u) - 40 * u), f(9 * (1 - u) * k), i % 2 ? '#f8c955' : '#f08a35') }
          lua.innerHTML = d; d = ''
          // Hơi nóng xì ra hai bên đầu.
          const xi = khoang(ta, 2.4, 8.3, 0.25); if (xi > 0.02) for (const z of [-1, 1]) { const [U, V] = x.vai.muc.m.raSan(the.muc, [z * 25, -94]); for (let i = 0; i < 5; i++) { const u = vong(ta / 0.75 + i / 5, 1); d += cham(f(U + z * 116 * u), f(V - 76 * u - 14 * S(u * 6 + i)), f((14 + 26 * u) * xi * kep((1 - u) / 0.4)), M.trang) } }
          // Khói bốc khỏi miệng sau khi hết lửa.
          for (const t0 of [4.95, 6.4, 7.1]) for (let i = 0; i < 4; i++) { const u = (ta - t0 - i * 0.2) / 1.1; if (u > 0 && u < 1) d += cham(f(X + 92 + 190 * u + 10 * S(u * 7 + i)), f(Y - 4 - 150 * u), f((15 + 24 * u) * kep((1 - u) / 0.5)), M.trang, 'opacity=".85"') } g.innerHTML = d
        }
      },
    }),
  })

  /* ---------- Chậu và bồn nước nhìn chếch: miệng là hình bầu dục, thân che chân mực ---------- */
  const NUOC = '#8fc6de', NUOC_NHAT = '#c3e2ee'
  /** Lớp sau (thành trong, mặt nước) và lớp trước (mặt nước phủ quanh người, thành ngoài). X, Y: tâm miệng, R: nửa rộng, cao: thân cao bao nhiêu. */
  const chauSau = (X, Y, R, mau, trong) => E(X, Y, R, R * 0.15, mau) + E(X, Y + 3, R - 16, R * 0.15 - 9, trong) + E(X, Y + 8, R - 22, R * 0.15 - 13, NUOC)
  const chauTruoc = (X, Y, R, cao, mau, dam, them = '') => { const r = R * 0.15; return mien(`M${X - R + 20} ${Y + 8}A${R - 20} ${f(r - 12)} 0 0 0 ${X + R - 20} ${Y + 8}Q${X} ${f(Y + 8 - r * 0.5)} ${X - R + 20} ${Y + 8}Z`, NUOC, 'opacity=".82"') + mien(`M${X - R} ${Y}A${R} ${f(r)} 0 0 0 ${X + R} ${Y}C${X + R - 6} ${f(Y + cao * 0.6)} ${f(X + R * 0.82)} ${Y + cao} ${f(X + R * 0.62)} ${Y + cao}Q${X} ${Y + cao + 18} ${f(X - R * 0.62)} ${Y + cao}C${f(X - R * 0.82)} ${Y + cao} ${X - R + 6} ${f(Y + cao * 0.6)} ${X - R} ${Y}Z`, mau) + mien(`M${X - R} ${Y}A${R} ${f(r)} 0 0 0 ${X + R} ${Y}V${Y + 20}A${R} ${f(r)} 0 0 1 ${X - R} ${Y + 20}Z`, dam) + them }
  /** Cụm hơi trắng phụt lên: n cụm từ (x, y) lúc t0, toả rộng xa. */
  const hoiPhut = (ta, t0, x, y, { n = 10, rong = 200, cao = 260, r = 24, lau = 1.1 } = {}) => { let d = ''; for (let i = 0; i < n; i++) { const u = (ta - t0 - (i % 4) * 0.07) / lau; if (u <= 0 || u >= 1) continue; const k = (i / (n - 1)) * 2 - 1, v = 1 - (1 - u) ** 2; d += cham(f(x + k * rong * (0.45 + 0.55 * v)), f(y - cao * v * (0.55 + 0.45 * Math.abs(S(i * 2.3)))), f(r * (0.6 + 0.9 * u) * kep(u / 0.12) * kep((1 - u) / 0.45)), M.trang, 'opacity=".9"') } return d }
  const soiHoi = (ta, ds, y, cao, dam = 1, mau = M.trang) => ds.map(([X, i]) => { const u = vong(ta * 0.36 + i * 0.37, 1), o = S(u * PI) * dam; return o < 0.02 ? '' : vach('M' + Array.from({ length: 8 }, (_, j) => `${f(X + 12 * S(j * 0.95 + ta * 3 + i))} ${f(y - u * cao - j * 15)}`).join('L'), mau, 12, `opacity="${tram(o)}"`) }).join('')

  /* ================= 温: nhiệt kế dừng ở giữa, mực ngâm bồn nước ấm ================= */
  const XB = 690, YB = 700, RB = 232
  /** Vịt cao su, đáy ở (0, 0), mỏ quay sang trái. */
  const VIT = `<g>${mien(outline([[-30, -62], [-12, -84], [14, -84], [28, -64], [22, -44, 0.7], [46, -42], [66, -54, 0.4], [62, -20], [40, 0], [-18, 0], [-38, -18], [-22, -40, 0.7]]), '#f4c63d')}${mien(outline([[-28, -66, 0.5], [-50, -62, 0.6], [-48, -52, 0.6], [-26, -52, 0.5]]), '#e8822c')}${vach('M14-28Q30-14 46-30', '#d49f1e', 5)}${cham(-6, -66, 5, M.muc)}</g>`
  /** Lặn xuống từ giây 5, trồi lên giây 6.25. */
  const LAN = (t) => muot((t - 5) / 0.45) * (1 - nay((t - 6.25) / 0.5))
  CANH['温'] = NHIET({
    D: 9.6, cot: 'am', nen: ['#f3dcb2', '#e0c08d'], them: ['maHong 1.9 8.9 #f0907c', MIENG + '1.75 hau 2.5 cuoi 4.7 ngang 5.05 0 6.7 cuoito 7.5 cuoi 8.9 0'],
    dien: ['0.45 muc nhin nk', '0.7 nk mat tron 0.45', '1.3 muc nhin ta', '1.75 muc mat ngu 2.75', '1.55 nk mat vui 0.8', '2.6 nk mat ngu 2.1', '4.55 muc mat tron 0.5', '5.1 nk nhin phai', '6.95 nk nhin ta', '6.3 muc mat tron 0.55', '6.4 nk mat tron 0.5', '6.9 muc nhin len', '7.3 muc mat ngu 1.6', '7 nk mat vui 1.7', '8.9 muc nhin ta', '8.9 nk nhin ta'],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, chim = LAN(ta); m.x = XB
      // Thả người xuống nước rồi mềm ra, dập dềnh theo sóng.
      m.y = tron(842, 906, nay((ta - 1.15) / 0.6)) + 5 * S(ta * 1.9) * len(ta, 1.9, 0.6) + 640 * chim; p.dat = 0; p.rot += 1.8 * S(ta * 1.5) * khoang(ta, 2, 4.8, 0.5) + 1.6 * S(ta * 1.5) * khoang(ta, 7, 8.9, 0.4); p.q += 0.03 * khoang(ta, 1.7, 4.9, 0.6)
      for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 40, -34], k: 0.7, dai: 46 }, 1)
    },
    dung(x) {
      const sau = x.el(x.sau, 'g'); sau.innerHTML = `<g>${chauSau(XB, YB, RB, M.trang, '#d9d2c2')}</g>`; DO_CANH.tien.khuat(x, ['muc'], `M-60-60H1084V${YB + 10}H${XB + RB}A${RB} 30 0 0 1 ${XB - RB} ${YB + 10}H-60Z`)
      const hoi = x.el(x.sau, 'g'), vit = x.el(x.truoc, 'g'), tr = x.el(x.truoc, 'g'), bot = x.el(x.truoc, 'g'); vit.innerHTML = VIT
      tr.innerHTML = [-1, 1].map((s) => mien(outline([[XB + s * 142 - 26, 906], [XB + s * 142 + 26, 906], [XB + s * 158 + 20, 944], [XB + s * 158 - 20, 944]]), '#d3a24a')).join('') + chauTruoc(XB, YB, RB, 216, M.trang, '#e6dfce', vach(`M${XB - 168} 772Q${XB - 164} 826 ${XB - 140} 858`, '#e6dfce', 9))
      return (ta, the, { hien }) => {
        const h = kep(hien, 0, 1.08); for (const g of [sau, tr]) g.setAttribute('transform', `translate(${XB} 944) scale(${tram(0.7 + 0.3 * h)} ${tram(h)}) translate(${-XB} -944)`)
        const m = x.vai.muc.m, p = the.muc, troi = muot((ta - 4) / 1.4), len2 = ta > 6.25, dinh = m.raSan(p, [0, -118]), song = 5 * S(ta * 2.4), Xv = tron(XB + 158, XB, troi), Yv = len2 ? Math.min(YB + 18, dinh[1]) : YB + 16 + song * 0.8 - 6 * xung(ta, 5, 5.5), z = Math.min(nay((ta - 0.7) / 0.4), muot((9.3 - ta) / 0.3))
        vit.style.display = z > 0.01 ? '' : 'none'; vit.setAttribute('transform', `translate(${f(len2 ? dinh[0] : Xv)} ${f(Yv)}) rotate(${f(5 * S(ta * 2.1) + (len2 ? 6 * rung(ta, 6.4, 12, 3) : 0))}) scale(${tram(z * (1 + 0.1 * troi))})`)
        // Bọt xà phòng nằm trên mặt nước, bong bóng sủi lên khi mực lặn.
        let d = ''; for (const [a, r] of [[-190, 21], [-160, 27], [-128, 19], [188, 22]]) d += cham(f(XB + a), f(YB + 14 + song * 0.5 - r * 0.3), f(r * h), M.trang, 'stroke="#e3dccb" stroke-width="3"')
        for (let i = 0; i < 9; i++) { const u = (ta - 5.35 - i * 0.1) / 0.5; if (u > 0 && u < 0.85) d += `<circle cx="${f(XB - 90 + ((i * 67) % 190))}" cy="${f(YB + 14 - 30 * u)}" r="${f(16 * nay(u))}" fill="${NUOC_NHAT}" stroke="#fff" stroke-width="4"/>` }
        d += ban(ta, 6.27, XB, YB, NUOC, { n: 11, xa: 230, r: 17, lau: 0.8, ha: 230 }) + ban(ta, 1.3, XB, YB, NUOC, { n: 7, xa: 180, r: 13, ha: 190 })
        bot.innerHTML = d; hoi.innerHTML = soiHoi(ta, [[XB - 210, 0], [XB + 222, 1.4], [XB - 150, 2.6], [XB + 168, 3.9]], 640, 260, khoang(ta, 0.8, 9.1, 0.6))
      }
    },
  })

  /* ================= 凉: đang nóng đỏ người, nhảy vào chậu nước mát, màu đen dâng lên ================= */
  const XC = 690, YC = 772, RC = 250, NHAY = 2.12, TOI = 2.6
  /** Nhảy vào chậu rồi thì cả khung hình lia theo, đưa chậu về giữa. */
  const LIA = (t) => 168 * muot((t - 2.75) / 1)
  CANH['凉'] = {
    lon: 5.1, dat: 914, D: 9.4, vai: { muc: { ai: 'mucnem', x: 268, them: ['mohoi 0.7 2.5', 'maHong 4.6 8.8 #ef8f7d', MIENG + '0.75 leluoi 1.45 hau 2 0 2.6 hau 3.5 cuoi 4.35 hau 5.5 cuoito 6.9 cuoi 8.9 0'] } },
    dien: ['0.4 muc nhin ta', '0.7 muc mat lo 0.55', '1.25 muc nhin phai', '1.62 muc mat tron 0.4', '2.6 muc mat hoang 0.75', '3.35 muc nhin ta', '3.5 muc mat ngu 1.95', '5.45 muc mat vui 1.9', '7.4 muc nhin xuong', '7.9 muc nhin ta', '8 muc mat vui 0.9'],
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, u = kep((ta - NHAY) / (TOI - NHAY)); p.nhinRot *= 0.5; m.x = tron(268, XC, u) - LIA(ta); m.y = tron(914, 878, u) - 330 * u * (1 - u); p.bong = S(u * PI); p.dat = 1 - u
      p.q += 0.05 * khoang(ta, 0.6, 1.4, 0.3) + 0.02 * S(ta * 10) * khoang(ta, 0.6, 1.3, 0.2) + 0.15 * xung(ta, 1.88, NHAY + 0.06) + 0.13 * rung(ta, TOI, 15, 4.5) + 0.05 * khoang(ta, 5, 8.6, 0.5); p.rot += 7 * S(u * PI)
      // Thò một tua chấm thử mặt nước, "xèo", rụt lại, rồi nhảy hẳn vào.
      const cham1 = khoang(ta, 1.3, 1.85, 0.2), D1 = m.vaoRieng(p, [474, YC + 4]), dap = khoang(ta, 5.6, 7.3, 0.3); p.rot -= 4 * cham1
      p.chan = (i, c) => (i === 4 && cham1 > 0 ? [tron(c[0], D1[0], cham1), tron(c[1], D1[1], cham1)] : c)
      for (const [t, s] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [s * 50, -84], k: 0.8, dai: 60 }, Math.max(xung(ta, NHAY - 0.05, TOI + 0.35), 0.8 * khoang(ta, 5.6, 7.2, 0.3))); p.tay[t] = phaTay(p.tay[t], { c: [s * 44, -30], k: 0.9 }, khoang(ta, 3, 5.5, 0.3)) }
      p.rot += 3 * S(ta * 7) * dap; p.q += 0.035 * S(ta * 14) * dap; p.q -= 0.05 * xung(ta, 4.1, 4.5) - 0.07 * khoang(ta, 4.45, 5.4, 0.3)
    },
    dung(x) {
      boVien(x); const nong = phu(x.sau, KHUNG, '#f3cb93'), mat = phu(x.sau, KHUNG, '#cfe5e4'), san = phu(x.sau, 'M-60 850Q512 838 1084 850V1084H-60Z', '#e2b27a'), sanM = phu(x.sau, 'M-60 850Q512 838 1084 850V1084H-60Z', '#a9cdc9')
      const sau = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), da = x.el(x.truoc, 'g'), g = x.el(x.truoc, 'g'), mau = DO_CANH.dangMau(x, 'muc', NONG); sau.innerHTML = chauSau(XC, YC, RC, '#3b8279', '#2f6b63'); tr.innerHTML = E(XC, 944, 210, 16, '#1d1a1624') + chauTruoc(XC, YC, RC, 160, M.ngoc, '#5da39a', vach(`M${XC - 196} 838Q${XC - 188} 882 ${XC - 160} 908`, '#5da39a', 9))
      const DA = [[-168, 0, 1, -8], [176, 1.7, 1.12, 9], [92, 3.1, 0.8, -14]]
      return (ta, the, { hien }) => {
        const h = kep(hien), z = muot((ta - TOI - 0.05) / 1.3), lia = LIA(ta), m = x.vai.muc.m, [X0, Y] = m.raSan(the.muc, [2, -40]), X = X0 + lia; for (const e of [da, g]) e.setAttribute('transform', `translate(${f(-lia)} 0)`); nong(h * len(ta, 0.3, 0.6)); mat(h * z); san(h * len(ta, 0.3, 0.6)); sanM(h * z)
        for (const e of [sau, tr]) { e.style.display = h > 0.01 ? '' : 'none'; e.setAttribute('transform', `translate(${f(XC - lia)} 936) scale(${tram(0.75 + 0.25 * h)} ${tram(h)}) translate(${-XC} -936)`) }
        // Đỏ bừng ngay từ đầu; chân chạm nước thì màu đen dâng từ chân lên đầu.
        if (ta < TOI + 0.05) mau(0.92, 0.02 + muot((ta - 0.22) / 0.6), ta); else mau(0.92, 0.18 + 0.82 * muot((ta - TOI) / 1.35), ta, 1)
        let d = ''; DA.forEach(([a, i, k, g0], j) => { const tung = 120 * xung(ta, TOI, TOI + 0.55) * k, nh = xung(vong(ta + j * 0.9, 2.7), 0, 0.16), vui = ta > 5.5 && ta < 7.4; d += `<g transform="translate(${f(XC + a + 7 * S(ta * 1.1 + i))} ${f(YC + 10 + 6 * S(ta * 2.2 + i) - tung)}) rotate(${f(g0 + 5 * S(ta * 1.7 + i) + tung * 0.4)}) scale(${tram(k * nay((ta - 0.5 - j * 0.1) / 0.35) * kep((9.2 - ta) / 0.25))})">${hop(-40, -46, 38, 26, 11, '#e6f5fa', 'stroke="#b3dbe9" stroke-width="5"')}${vach('M-26-14V-32H-10', '#ffffff', 7)}${vui ? vach('M-17-3q6-8 12 0M5-3q6-8 12 0', M.muc, 5) : E(-10, -5, 5.6, 5.6 * (1 - 0.9 * nh), M.muc) + E(12, -5, 5.6, 5.6 * (1 - 0.9 * nh), M.muc)}</g>` }); da.innerHTML = d
        d = hoiPhut(ta, 1.5, 474, YC - 10, { n: 5, rong: 46, cao: 130, r: 17, lau: 0.75 }) + ban(ta, TOI, XC, YC, NUOC, { n: 13, xa: 330, r: 21, lau: 0.85, ha: 260 })
        for (const t0 of [2.66, 2.95, 3.25, 3.55]) for (const z of [-1, 1]) d += hoiPhut(ta, t0, XC + z * 196, YC - 20, { n: 5, rong: 62, cao: 440, r: 27 })
        // Thở phào một hơi dài.
        for (let i = 0; i < 9; i++) { const u = (ta - 4.42 - i * 0.09) / 0.95; if (u > 0 && u < 1) d += cham(f(X + 30 + (110 + 14 * i) * u), f(Y + 6 - 40 * u * u + 12 * S(i * 2)), f((10 + 24 * u) * kep((1 - u) / 0.45)), M.trang, 'opacity=".95"') }
        for (let i = 0; i < 6; i++) d += ban(ta, 5.65 + i * 0.27, XC + (i % 2 ? 150 : -150), YC, NUOC, { n: 5, xa: 110, r: 13, lau: 0.55, ha: 130 }); g.innerHTML = d
      }
    },
  }

  /* ================= 寒: ngược bão tuyết, đông dần thành khối băng ================= */
  const BANG_T = [[1.75, 0.2], [2.5, 0.42], [3.2, 0.68], [3.9, 1]], NUT_B = 6.9, ROI_B = 7.35
  const CAO_BANG = (t) => { let v = 0, cu = 0; for (const [a, h] of BANG_T) { v += (h - cu) * nay((t - a) / 0.32); cu = h } return v }
  CANH['寒'] = {
    lon: 5, dat: 896, D: 9.8, vai: { muc: { ai: 'mucnem', x: 520, them: ['rangcam 0.9 3.75'] } },
    dien: ['0.4 muc nhin phai', '1.05 muc mat chat 0.75', '1.8 muc nhin xuong', '1.85 muc mat tron 0.6', '2.5 muc nhin xuong', '2.55 muc mat hoang 0.6', '3.2 muc nhin phai', '3.25 muc mat chat 0.6', '4 muc nhin ta', '4.75 muc nhin trai', '5.35 muc nhin phai', '5.95 muc nhin ta', '6.2 muc chop', '6.45 muc chop', '7 muc nhin phai', '8 muc nhin ta'],
    sua(the, ta) {
      const p = the.muc, di = khoang(ta, 0.5, 2.4, 0.3) * (1 - len(ta, 1.75, 0.6)), song = 1 - len(ta, 3.75, 0.25), q = 26 * (Math.floor(ta / 0.62) + muot(vong(ta, 0.62) / 0.5)); p.nhinRot *= song
      // Chúi người vào gió, lê từng bước; chân dính băng thì cố giằng, rồi cứng đờ cả người.
      if (di > 0.01) { DO_CANH.diBo(p, q, di, 30); p.dx -= q }
      const giang = (xung(ta, 1.95, 2.4) + xung(ta, 2.65, 3.1)) * song; p.rot += 10 * len(ta, 0.45, 0.5) + 6 * giang; p.q += 0.04 * len(ta, 0.5, 0.4) - 0.07 * giang; p.dx += 1.1 * S(ta * 47) * song * len(ta, 0.7, 0.4)
      p.tay.P = phaTay(p.tay.P, { c: [38 + 2 * S(ta * 9) * song, -70], k: 1, dai: 56 }, len(ta, 0.5, 0.4)); p.tay.T = phaTay(p.tay.T, { c: [-52, -40 + 5 * S(ta * 13) * song], k: 0.8, dai: 48 }, len(ta, 0.5, 0.4)); for (const t of ['T', 'P']) p.tay[t].nghi = false
      this.lac = rung(ta, NUT_B, 34, 7) + rung(ta, NUT_B + 0.28, 34, 8); p.dx += 1.2 * this.lac
    },
    dung(x) {
      boVien(x); const troi = phu(x.sau, KHUNG, '#9db9ca'), xa = phu(x.sau, 'M-60 770C120 690 300 720 470 768S820 690 1084 742V1084H-60Z', '#bdd3de'), dat = phu(x.sau, 'M-60 868C200 846 420 880 640 862S920 850 1084 866V1084H-60Z', '#eef6f9'), go = x.el(x.sau, 'g')
      const m = x.vai.muc.m, mau = DO_CANH.dangMau(x, 'muc', RET), khan = x.el(x.truoc, 'g'), bang = x.el(x.truoc, 'g'), mat = x.el(x.truoc, 'g'), tuyet = x.el(x.truoc, 'g'), gio = x.el(x.truoc, 'g')
      const HAT = Array.from({ length: 40 }, (_, i) => ({ y: 40 + ((i * 0.618034) % 1) * 960, o: (i * 0.38197) % 1, v: 0.75 + 0.5 * ((i * 7) % 5) / 4, e: el(tuyet, 'circle', { r: 6 + (i % 4) * 3, fill: M.trang }) })), VET = [[150, 0, 260], [330, 0.4, 330], [560, 0.75, 240], [720, 0.2, 300], [450, 0.6, 200]].map(([y, o, l]) => ({ y, o, l, e: el(gio, 'path', { d: `M0 0q${l / 4}-22 ${l / 2} 0t${l / 2} 0`, fill: 'none', stroke: M.trang, 'stroke-width': 9, 'stroke-linecap': 'round' }) }))
      return (ta, the, { hien }) => {
        const h = kep(hien), p = the.muc, X0 = m.x, day = 916, H = 716, b = CAO_BANG(ta), q = 26 * (Math.floor(ta / 0.62) + muot(vong(ta, 0.62) / 0.5)); troi(h); xa(h); dat(h); mau(0.85 * kep((9.6 - ta) / 0.3), 0.02 + muot((ta - 0.9) / 2.6), ta)
        // Mấy ụ tuyết trôi lùi theo bước chân.
        const Q = Math.min(q, 78) * 2.6; let d = ''; for (let i = 0; i < 4; i++) { const X = vong(i * 330 + 180 - Q, 1320) - 150; d += E(X, 960 + (i % 2) * 34, 92, 20, '#d5e5ec') } go.innerHTML = d; go.style.opacity = tram(h)
        // Khăn đỏ bay giật về phía sau, đóng băng thì cứng đơ.
        const [kx, ky] = m.raSan(p, [-29, -31]), z = Math.min(nay((ta - 0.45) / 0.35), muot((9.5 - ta) / 0.25)), T = Math.min(ta, 3.85), w = (j, o) => 15 * S(T * 15 - j * 1.5 + o) * (j / 4), dai = (o, dy, l) => `M${f(kx + 26)} ${f(ky + dy)}` + [1, 2, 3, 4].map((j) => `L${f(kx - l * j * z)} ${f(ky + dy - 9 * j + w(j, o))}`).join(''), c = [-31, -12, 12, 34].map((a, i) => m.raSan(p, [a, [-33, -29.5, -29.5, -34][i]]))
        khan.style.display = z > 0.01 ? '' : 'none'; khan.innerHTML = vach(dai(1.3, 14, 37), '#a93327', 34) + vach(dai(0, 0, 45), M.son, 38) + vach(`M${c.map((v) => v.map(f).join(' ')).join('L')}`, M.son, 46)
        // Khối băng: mặt trên lởm chởm khi còn đang lớn, đầy rồi thì vát góc.
        const lx = 6 * this.lac, an = kep((9.65 - ta) / 0.25), tren = day - H * b, jag = 44 * (1 - kep((b - 0.85) / 0.15)), full = 1 - jag / 44, L = X0 - 208 + lx, R = X0 + 268 + lx, mo = ta >= ROI_B, [ex, ey] = m.raSan(p, [14 + p.gx * 6.8, -60 + p.gy * 6.4]), lo = `M${f(ex - 62)} ${f(ey - 34)}L${f(ex - 6)} ${f(ey - 78)}L${f(ex + 60)} ${f(ey - 44)}L${f(ex + 72)} ${f(ey + 28)}L${f(ex + 14)} ${f(ey + 62)}L${f(ex - 52)} ${f(ey + 30)}Z`
        if (b < 0.01) bang.innerHTML = ''; else {
          const V = [[L - 14, day], [L, tren + 30 + 60 * full], [L + 70, tren - jag * 0.5 + 6], [L + 150, tren + jag * 0.9], [X0 + 20, tren - jag * 0.7], [R - 120, tren + jag * 0.6], [R - 62, tren + 8 - jag * 0.4], [R, tren + 34 + 52 * full], [R + 16, day]], than = 'M' + V.map((v) => `${f(v[0])} ${f(Math.min(day, v[1]))}`).join('L') + 'Z'
          bang.style.opacity = tram(an); bang.innerHTML = `<path d="${than}${mo ? lo : ''}" fill="#c4e6f2" fill-opacity=".46" fill-rule="evenodd" stroke="#f1fafd" stroke-width="9" stroke-linejoin="round"/>` + (b > 0.3 ? vach(`M${f(L + 34)} ${day - 60}V${f(Math.min(day - 90, tren + 130))}M${f(L + 62)} ${day - 110}V${f(Math.min(day - 130, tren + 210))}`, '#ffffff', 11, 'opacity=".85"') + (b > 0.6 ? vach(`M${f(R - 34)} ${day - 60}V${f(day - 190)}M${f(R - 92)} ${f(tren + 54)}l44 34`, '#ffffff', 9, 'opacity=".7"') : '') : '')
            + (full > 0.5 ? mien(outline([[L + 6, tren + 84], [L + 44, tren - 14 - 26 * len(ta, 4.1, 2.4)], [X0, tren - 26 - 40 * len(ta, 4.1, 2.4)], [R - 44, tren - 12 - 20 * len(ta, 4.1, 2.4)], [R - 2, tren + 80], [R - 60, tren + 34, 0.7], [R - 110, tren + 46], [X0 + 40, tren + 22, 0.7], [X0 - 40, tren + 40], [L + 90, tren + 26, 0.7], [L + 52, tren + 50]]), M.trang, `opacity="${tram(full)}"`) : '')
        }
        // Nứt "rắc", mảnh băng trước mắt rơi ra, con mắt thò hẳn ra ngoài nhìn quanh.
        d = ''; const n = kep((ta - NUT_B) / 0.12), n2 = kep((ta - NUT_B - 0.28) / 0.12); if (n > 0 && an > 0.1) d += `<path d="M${f(ex + 60)} ${f(ey - 44)}L${f(ex + 100)} ${f(ey - 96)}L${f(ex + 84)} ${f(ey - 140)}M${f(ex + 14)} ${f(ey + 62)}L${f(ex + 30)} ${f(ey + 118)}L${f(ex - 6)} ${f(ey + 170)}${mo ? '' : lo}" fill="none" stroke="#fff" stroke-width="7" stroke-linejoin="round" stroke-linecap="round" pathLength="100" stroke-dasharray="${f(50 * n + 50 * n2)} 200" opacity="${tram(an)}"/>`
        const u = (ta - ROI_B) / 0.6; if (u > 0 && u < 1) d += `<g transform="translate(${f(110 * u)} ${f(-150 * u + 640 * u * u)}) rotate(${f(150 * u)} ${f(ex)} ${f(ey)})">${mien(lo, '#d6eff7', 'stroke="#f1fafd" stroke-width="8" stroke-linejoin="round"')}</g>` + ban(ta, ROI_B, ex + 20, ey, '#e6f5fa', { n: 7, xa: 170, r: 11 })
        const o = nay((ta - ROI_B - 0.12) / 0.4) * an; if (o > 0.02) { const nh = Math.max(xung(ta, 8.05, 8.25), xung(ta, 8.95, 9.2)), lia = 13 * (len(ta, 7.75, 0.12) - 2 * len(ta, 8.3, 0.15) + len(ta, 8.8, 0.15)); d += `<g transform="translate(${f(ex + 8)} ${f(ey)}) scale(${tram(o)})">${cham(0, 0, 50, '#5d7f9a')}${E(0, 0, 33, 33 * (1 - 0.92 * nh), M.trang)}${nh < 0.6 ? cham(f(lia), 0, 11, M.muc) : ''}</g>` } mat.innerHTML = d
        for (const v of HAT) { const k = vong(ta / v.v + v.o, 1); v.e.setAttribute('transform', `translate(${f(1090 - 1170 * k)} ${f(v.y + 90 * k + 16 * S(k * 9 + v.o * 9))})`) } tuyet.style.opacity = tram(h)
        for (const v of VET) { const k = vong(ta * 0.95 + v.o, 1); v.e.setAttribute('transform', `translate(${f(1060 - 1500 * k)} ${f(v.y + 40 * k)})`); v.e.style.opacity = tram(0.75 * S(k * PI) * h) }
      }
    },
  }

  /* ================= 暖: bên lò sưởi, chung một cái chăn ================= */
  const XL = 226
  CANH['暖'] = {
    lon: 4.5, dat: 916, D: 9.4, vai: { a: { ai: 'mucnem', x: 512, them: ['maHong 3 8.8 #ef7f72', MIENG + '3.3 cuoi 8.8 0'] }, b: { ai: 'mucnem', x: 812, the: { T: 'ep', P: 'ep' }, them: ['rangcam 0.75 2.3', 'maHong 3.4 8.8 #ef7f72', MIENG + '2.45 hau 3.5 cuoi 8.8 0'] }, lua: { ai: 'ngonlua', x: XL, y: 868, lon: 0.42, rieng: 1 } },
    dien: ['0.5 a nhin b', '0.8 b mat chat 0.95', '1.8 b nhin a', '2 b mat tron 0.7', '1.7 lua nhin phai', '2.75 a nhin ta', '3.2 a mat ngu 2.3', '3.1 b nhin ta', '3.6 b mat ngu 2.1', '3.6 lua mat vui 1.5', '5.55 a nhin b', '5.75 b nhin a', '5.95 a mat vui 0.9', '6.1 b mat vui 0.8', '6.9 a mat ngu 1.8', '7 b mat ngu 1.7', '6.2 lua mat vui 2.2', '8.75 a nhin ta', '8.8 b nhin ta'],
    sua(the, ta, vai) {
      const a = the.a, b = the.b, run = khoang(ta, 0.6, 2.35, 0.15), gan = nay((ta - 2.05) / 0.5), dua = khoang(ta, 2.7, 8.8, 0.7); the.lua.hien = Math.max(0, Math.min(nay((ta - 0.45) / 0.4), nay((9 - ta) / 0.3))); the.lua.dat = 0; a.nhinRot *= 0.5; b.nhinRot *= 0.5
      vai.b.m.x = tron(812, 798, gan); vai.a.m.x = tron(512, 520, gan); b.dx += 1.2 * S(ta * 47) * run; b.q += 0.08 * khoang(ta, 0.5, 2.4, 0.3)
      // Dựa đầu vào nhau, cùng thở, cùng đung đưa.
      const l = 1.6 * S(ta * 1.7) * dua; a.rot += 5 * dua + l; b.rot += -6 * dua + l; for (const q of [a, b]) q.q += 0.03 * dua + 0.012 * S(ta * 2.1) * dua
      const om = khoang(ta, 0.5, 2.3, 0.25); b.tay.T = phaTay(b.tay.T, { c: [19, -8], k: 0.7, dai: 52, tr: 1 }, om); b.tay.P = phaTay(b.tay.P, { c: [-19, 4], k: 0.7, dai: 52, tr: 1 }, om)
      // Tua phải của a vung chăn sang choàng cho bạn.
      const vung = khoang(ta, 1.35, 2.35, 0.25); a.tay.T = phaTay(a.tay.T, { c: [-16, -14], k: 0.6, dai: 30 }, len(ta, 0.3, 0.4)); if (ta > 2.3) { b.tay.P = phaTay(b.tay.P, { c: [16, -14], k: 0.6, dai: 30 }, len(ta, 2.3, 0.3)); b.tay.T = phaTay(b.tay.T, { c: [-16, -14], k: 0.6, dai: 30 }, len(ta, 2.3, 0.3)); a.tay.P = phaTay(a.tay.P, { c: [16, -14], k: 0.6, dai: 30 }, len(ta, 2.4, 0.3)) }
      a.tay.P = phaTay(a.tay.P, { c: [tron(40, 74, muot((ta - 1.5) / 0.4)), -50 - 46 * xung(ta, 1.4, 2.1)], k: 0.6, dai: 60 }, vung)
    },
    dung(x) {
      boVien(x); const tuong = phu(x.sau, KHUNG, '#e7c79b'), sang = x.el(x.sau, 'g'), san = phu(x.sau, 'M-60 838H1084V1084H-60Z', '#bd8a58'), anh = phu(x.sau, 'M-60 900C120 868 420 868 640 930S420 1010 226 1010S-60 1000-60 900Z', '#d3a06a'), lo = x.el(x.sau, 'g'), lt = x.vai.lua.m.g, chan = x.el(x.truoc, 'g'), g = x.el(x.truoc, 'g'), ret = DO_CANH.dangMau(x, 'b', RET); x.vai.a.m.g.before(lt); x.vai.b.m.gVien.style.display = ''; x.vai.b.m.g.style.setProperty('--giay', '#f0d9b4')
      const GACH = '#d9c3a1'; lo.innerHTML = hop(44, 372, 408, 886, 10, '#f4e8cf') + vach('M44 470H92M44 560H76M44 650H92M44 740H76M360 470H408M376 560H408M360 650H408M376 740H408M92 470V560M76 560V650M92 650V740M360 470V560M376 560V650M360 650V740', GACH, 6) + mien('M98 868V600C98 500 160 452 226 452S354 500 354 600V868Z', '#4a2b20') + vach('M98 868V600C98 500 160 452 226 452S354 500 354 600V868', GACH, 14) + hop(28, 340, 424, 384, 10, GO) + hop(28, 372, 424, 386, 4, GO_DAM) + hop(30, 864, 424, 900, 8, '#cdb48e') + `<g>${vach('M150 858L300 836M160 836L306 860', GO_DAM, 26) + cham(150, 858, 13, '#c99457') + cham(306, 860, 13, '#c99457')}</g>`
        // Trên bệ lò: khung ảnh hai con mực và cây nến.
        + hop(70, 252, 178, 342, 8, GO_DAM) + hop(82, 264, 166, 332, 4, '#fbeccd') + mien('M92 332C92 300 98 290 108 290S124 300 124 332ZM122 332C122 296 130 284 140 284S158 296 158 332Z', M.muc) + [103, 113, 135, 146].map((X, i) => cham(X, i < 2 ? 312 : 308, 2.8, M.trang)).join('') + hop(330, 268, 366, 342, 6, M.trang)
      return (ta, the, { hien }) => {
        const h = kep(hien), A = x.vai.a.m, B = x.vai.b.m; tuong(h); san(h); anh(h * (0.75 + 0.1 * S(ta * 5))); lo.style.display = h > 0.01 ? '' : 'none'; lo.setAttribute('transform', `translate(0 ${f(620 * (1 - h))})`); lo.style.opacity = tram(h)
        if (ta < 2.35) ret(0.85, muot((ta - 0.3) / 0.6), ta); else ret(0.85, muot((ta - 2.35) / 1.1), ta, 1)
        sang.innerHTML = [430, 320].map((r, i) => cham(XL, 690, f(r * h * (1 + 0.025 * S(ta * 5 + i * 2) + 0.012 * S(ta * 11))), i ? '#f6d08c' : '#efcf97', `opacity="${tram(0.7 * h)}"`)).join('')
        // Chăn: đầu tiên chỉ quấn a, rồi vung sang trùm cả hai.
        const mo = nay((ta - 1.55) / 0.6), z = Math.min(nay((ta - 0.3) / 0.4), muot((9.2 - ta) / 0.3)); chan.style.display = z > 0.01 ? '' : 'none'
        if (z > 0.01) {
          const P = (m, p, X, Y) => m.raSan(p, [X, Y]), a1 = P(A, the.a, -36, -33), a2 = P(A, the.a, 0, -28), a3 = P(A, the.a, 34, -33), b2 = P(B, the.b, 0, -28), b3 = P(B, the.b, 38, -34), day = 926, bay = 120 * xung(ta, 1.5, 2.2), Rx = tron(a3[0] + 8, b3[0], mo), Ry = tron(a3[1], b3[1], mo) - bay, giua = [tron(a3[0], (a3[0] + b2[0]) / 2 - 10, mo), tron(a3[1], a3[1] - 6, mo) - bay * 0.6], w = (i) => 5 * S(ta * 2 + i)
          const D1 = outline([[a1[0], a1[1], 0.6], [a2[0], a2[1] + 10], [giua[0], giua[1], 0.7], ...(mo > 0.05 ? [[tron(giua[0] + 4, b2[0], kep(mo)), tron(giua[1], b2[1] + 10, kep(mo)) - bay * 0.8]] : []), [Rx, Ry, 0.6], [Rx + 22, tron(Ry, day, 0.5) - bay * 0.4], [Rx + 16, day - 6 + w(0) - bay, 0.5], [tron(a1[0], Rx, 0.72), day + 6 + w(1) * 0.6], [tron(a1[0], Rx, 0.4), day + 2 + w(2) * 0.6], [a1[0] - 18, day - 4, 0.5], [a1[0] - 22, (a1[1] + day) / 2]]), id = (this.idc ??= maId('ch'))
          const soc = (k, m, r) => { const Y = (X) => tron(a1[1], day, k) + 14 * S((X - a1[0]) / 92 + 0.6) - bay * kep((X - 700) / 200) * (1 - k); return vach('M' + Array.from({ length: 21 }, (_, i) => { const X = a1[0] - 40 + i * 34; return `${f(X)} ${f(Y(X))}` }).join('L'), m, r) }
          chan.innerHTML = `<clipPath id="${id}"><path d="${D1}"/></clipPath>${mien(D1, '#c2493c', 'stroke="#f0d9b4" stroke-width="7" stroke-linejoin="round"')}<g clip-path="url(#${id})">${soc(0.42, '#f3dfb8', 20)}${soc(0.56, '#e0a243', 12)}${soc(0.84, '#f3dfb8', 20)}</g>`; chan.setAttribute('transform', `translate(0 ${f(930 * (1 - z))}) scale(1 ${tram(z)})`)
        } else chan.innerHTML = ''
        // Tim bay lên từ chỗ hai mái đầu chạm nhau; ngọn nến trên bệ lò lung linh.
        let d = ''; for (const [t0, k] of [[3.3, 1.7], [4.7, 1.3], [6.2, 2.1], [7.4, 1.4]]) { const u = (ta - t0) / 2.1; if (u > 0 && u < 1) d += traiTim(668 + 22 * S(u * 6 + t0), 340 - 240 * u, k * nay(u / 0.2) * kep((1 - u) / 0.2), 10 * S(u * 6 + t0 + 1), k > 1.5 ? '#e5493c' : '#ef7f93') }
        const l = h * (1 + 0.12 * S(ta * 13)); d += h > 0.9 ? mien(`M348 ${f(268 - 44 * l)}C${f(366 + 4 * S(ta * 7))} 246 362 266 348 266S330 246 348 ${f(268 - 44 * l)}Z`, '#f4a63a') : ''; g.innerHTML = d
      }
    },
  }

  /* ================= 苦: mướp đắng ================= */
  const DANG = '#86a06a', XANH = '#6f9a45', XANH_DAM = '#54783a', XANH_NHAT = '#93bb66'
  const xuXi = (rx, ry, y0, n = 26) => outline(Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI - PI / 2, k = i % 2 ? 0.93 : 1.03; return [rx * C(a) * k, y0 + ry * S(a) * k * (1 - 0.16 * Math.abs(C(a)) ** 3)] }))
  const latDang = mien(xuXi(66, 66, 0, 22), XANH) + cham(0, 0, 50, '#dfe9ba') + cham(0, 0, 29, '#f7f6e2') + [20, 92, 164, 236, 308].map((g) => `<g transform="rotate(${g})">${E(0, -20, 6.5, 9.5, '#c98a5a')}</g>`).join('')
  Object.assign(NHAN_VAT, {
    muopdang: vat('Quả mướp đắng', 142, 80, xuXi(70, 40, -40), { x: 14, y: -41, to: 1.5 }, () => [
      { lop: 'than', thu: 0, goc: [60, -50], ve: vach('M66-46C78-52 84-60 82-70', XANH_DAM, 7) },
      { lop: 'ao', thu: 1, goc: [0, -40], ve: vach('M-72-52C-40-72 30-74 74-54M-74-26C-40-8 34-8 74-28', XANH_DAM, 4) },
      { lop: 'than', thu: 2, goc: [0, -40], ve: [[-46, -50, 5], [-34, -30, 4], [-52, -36, 3.4], [-24, -58, 4.4], [2, -62, 4], [26, -58, 4.6], [44, -48, 4], [38, -28, 5], [54, -36, 3.6], [-12, -18, 4], [14, -17, 4.4]].map(([a, b, c]) => E(a, b, c * 1.25, c, XANH_NHAT)).join('') },
    ], { mau: { mau: XANH } }),
  })
  CANH['苦'] = NEM({
    D: 9.2, mon: { ai: 'muopdang', x: 790, lon: 0.31 },
    them: ['nuocmat 2.3 4.7 long 12 -59', 'nuocmat 4.7 8.2 giot 12 -57', MIENG + '0.95 ha 1.2 ngang 1.5 meo 1.95 leluoi 8.5 0'],
    dien: ['0.4 muc nhin mon', '0.7 mon nhin muc', '0.95 muc nhin ta', '1.5 muc mat chat 0.5', '2.02 muc mat buon 2.6', '2.4 mon mat buon 3', '4.62 muc mat chat 1.7', '6.35 muc mat buon 2.1', '5.6 mon nhin muc', '6.4 muc nhin mon', '6.7 mon mat buon 1.7', '7.4 muc nhin ta', '8.5 mon nhin ta'],
    mieng: { F: [656, 822], H: [616, 716], L: [64, 4], G: [54, 44], can: [1.2], xc: [-28], g0: 20, g1: -8, bo: 2.7, ve: latDang },
    sua(the, ta) {
      // Rùng mình, vai xuôi xuống, người xẹp dần; rồi hai tua thi nhau chùi lưỡi.
      const p = the.muc, con = xung(ta, 1.5, 2) + 0.8 * xung(ta, 3.1, 3.6), z = khoang(ta, 1.7, 8.7, 0.8), chui = khoang(ta, 4.55, 6.35, 0.25); p.dx += 1.6 * S(ta * 50) * con; p.dy -= 10 * z; p.q += 0.06 * z + 0.05 * con + 0.018 * S(ta * 5) * z; p.rot += -5 * khoang(ta, 1.8, 4.5, 0.5) + 2 * S(ta * 13) * chui - 4 * khoang(ta, 6.5, 8.6, 0.4)
      for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 9, -27 + 6 * S(ta * 13 + (s > 0 ? PI : 0))], k: 1.15, dai: 56, tr: 1 }, chui)
      the.mon.q += 0.09 * khoang(ta, 2.4, 8.4, 0.5); the.mon.dx += 0.5 * S(ta * 30) * khoang(ta, 6.8, 7.6, 0.2)
    },
    dung(x) { const mau = DO_CANH.dangMau(x, 'muc', DANG); return (ta) => mau(muot((8.9 - ta) / 0.35), 0.02 + muot((ta - 1.5) / 1), ta) },
  })

  /* ================= 咸 淡: cùng bát canh, cùng cái thìa, cùng lọ muối ================= */
  const monCanh = NHAN_VAT.batcanh.mon
  Object.assign(NHAN_VAT, {
    batman: { ...NHAN_VAT.batcanh, ten: 'Bát canh (không thìa)', mon: (k) => monCanh(k).slice(1) },
    batnhat: { ...NHAN_VAT.batcanh, ten: 'Bát canh nhạt', mon: (k) => { const q = monCanh(k); return [q[1], { lop: 'than', thu: 1, goc: [0, -70], ve: E(0, -70, 54, 10.5, '#d3e6e8') + vach('M-34-72Q-22-75-10-73M12-66Q22-65 32-67', '#f3fafa', 2.6) }, { lop: 'than', thu: 2, goc: [14, -72], ve: vach('M10-71L21-73', M.luc, 4), song: (g, t, s) => g.firstChild.setAttribute('transform', `translate(${f(S(t * 0.8) * 9 * s)} 0)`) }, { ...hoiNong('mau', { y: -92, x0: -14, x1: 14, n: 2, cao: 24 }) }] } },
  })
  const BAT = { x: 796, lon: 0.385 }, MAT_CANH = 730, CHO_LO = [604, 884]
  /** Lọ muối, tâm ở (x, y). nap: 0 là còn nắp. muoi: còn bao nhiêu (0…1). */
  const loMuoi = (x, y, g, k, nap = 1, muoi = 1, vui = 0) => (k < 0.02 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${tram(k)})">${mien(goc([[-29, -34, 7], [29, -34, 7], [40, 62, 12], [-40, 62, 12]]), '#a9c3c6', `stroke="${GIAY}" stroke-width="6" paint-order="stroke"`)}${muoi > 0.03 ? mien(goc([[f(-39 + 9 * muoi), f(54 - 74 * muoi), 3], [f(39 - 9 * muoi), f(54 - 74 * muoi), 3], [35, 56, 8], [-35, 56, 8]]), M.trang) : ''}${vui ? vach('M-18 18q6-8 12 0M7 18q6-8 12 0', M.muc, 4.4) : cham(-12, 16, 5, M.muc) + cham(13, 16, 5, M.muc)}${nap ? NAP_LO : E(0, -34, 26, 5, '#7f9a9d')}</g>`)
  const NAP_LO = mien(goc([[-32, -32, 5], [-26, -58, 14], [26, -58, 14], [32, -32, 5]]), M.xam) + [[-9, -50], [0, -52], [9, -50], [-5, -44], [5, -44]].map(([a, b]) => cham(a, b, 2.6, M.muc)).join('')
  /** Thìa: lòng thìa có nước ở (0, 0), cán chếch lên bên phải. */
  const thia = (nuoc) => vach('M26-6C60-14 84-36 122-52', M.bacDam, 12) + E(0, 0, 42, 21, M.bacDam) + E(0, -3, 34, 14, nuoc)
  const hatMuoi = (ta, a, b, n, x0, y0, rong, day) => { let d = ''; for (let i = 0; i < n; i++) { const t0 = a + ((b - a) * i) / n, u = (ta - t0) / 0.34; if (u > 0 && u < 1) d += cham(f(x0 + (((i * 37) % 100) / 100 - 0.5) * rong), f(tron(y0, day, u * u)), f(4.5 + (i % 3) * 1.8), M.trang) } return d }
  /** Tay phải cầm lọ muối: từ chỗ để tới trên bát (giây a), giữ, trả về (giây b). Trả về [x, y, góc]. */
  const duongLo = (ta, a, b) => { const u = len(ta, a, 0.42) * (1 - len(ta, b, 0.38)), c = S(u * PI); return [tron(CHO_LO[0], 786, u), tron(CHO_LO[1], 500, u) - 30 * c, 152 * muot((u - 0.35) / 0.65)] }
  /** Nước uống: cốc to, giữa miệng cốc ở (0, 0), đáy ở dưới. */
  const COC_D = goc([[-92, 0, 6], [92, 0, 6], [76, 232, 20], [-76, 232, 20]])

  CANH['咸'] = NEM({
    D: 10.2, mon: { ai: 'batman', ...BAT },
    them: [MIENG + '3.05 hau 3.3 ngang 3.62 luon 4.15 leluoi 4.95 0 7.62 leluoi 9.5 0', 'mohoi 3.7 4.9 ban'],
    dien: ['0.4 muc nhin phai', '0.8 muc nhin mon', '0.8 mon nhin len', '1.32 muc mat tron 0.95', '1.42 mon mat hoang 1.2', '2.65 mon mat chat 1.2', '2.7 muc nhin mon', '3 muc nhin ta', '3.62 muc mat hoang 1.4', '4.1 mon nhin muc', '5.15 muc mat chat 2.4', '5.4 mon mat tron 1', '7.65 muc mat lo 1.7', '9.4 muc nhin mon', '8 mon mat vui 1.2'],
    mieng: { F: [776, 716], H: [600, 650], L: [26, 2], G: [104, -44], can: [3.3], tu: 2.55, g0: 0, g1: 4, bo: 4.1, ve: thia('#d8923a') },
    lo: (t) => duongLo(t, 0.5, 2.2),
    /** Ngụp xuống gầm bàn lấy cốc nước, trồi lên uống: uong 0…1 là đã uống tới đâu. */
    uong: (t) => kep((t - 5.2) / 2.2),
    sua(the, ta, vai) {
      const p = the.muc, z = khoang(ta, 3.62, 4.6, 0.12), lan = khoang(ta, 4.5, 5.1, 0.24), u = this.uong(ta), nuot = u > 0 && u < 1 ? S(ta * 15) : 0, bung = len(ta, 5.4, 2)
      const [X, Y, g] = this.lo(ta), rac = khoang(ta, 0.95, 1.3, 0.05) * S(ta * 38), cam = len(ta, 0.4, 0.2) * (1 - len(ta, 2.5, 0.25)); this.L1 = [X + 10 * rac, Y + 20 * rac, g]; if (ta < 2.75) tayToi(vai, the, 'muc', 'P', [X - 26 + 10 * rac, Y + 6 + 20 * rac], cam, { k: 0.7, tr: 1, dai: 60 })
      p.dx += 1.9 * S(ta * 52) * z; p.q += -0.09 * xung(ta, 3.6, 4) + 0.04 * z - 0.05 * xung(ta, 1.3, 1.7) + 0.03 * nuot + 0.11 * bung * (1 - 0.35 * len(ta, 9, 0.8)) + 0.03 * S(ta * 9) * khoang(ta, 7.7, 9.3, 0.2); p.dy += 108 * lan; p.rot += -4 * khoang(ta, 5.1, 7.4, 0.3)
      for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 45, -68 + 4 * S(ta * 22 + s)], k: 0.9, dai: 58 }, t === 'T' ? z : z * len(ta, 4.15, 0.2))
      // Hai tay ôm cốc nước.
      const om = khoang(ta, 4.8, 7.6, 0.15), th = (this.goc = tron(16, 84, u) * (1 - len(ta, 7.45, 0.3))), M0 = vai.muc.m.raSan(p, [1, -40]), C0 = [M0[0] + S((th * PI) / 180) * 120, M0[1] + C((th * PI) / 180) * 120]; this.M0 = M0; tayToi(vai, the, 'muc', 'T', [C0[0] - 66 * C((th * PI) / 180), C0[1] + 60 * S((th * PI) / 180)], om, { k: 0.8, tr: 1, dai: 58 }); tayToi(vai, the, 'muc', 'P', [C0[0] + 78, C0[1] + 20], om, { k: 0.9, tr: 1, dai: 60 })
    },
    dung(x) {
      const lo = x.el(x.truoc, 'g'), dong = x.el(x.truoc, 'g'), c = x.el(x.truoc, 'g'), id = maId('cu'), kep1 = el(el(x.truoc, 'clipPath', { id }), 'path', { d: COC_D }), g = x.el(x.truoc, 'g'); lo.after(dong)
      return (ta, the, { hien }) => {
        const [X, Y, q] = this.L1, bat = ta >= 1.3, k = Math.min(nay((ta - 0.3) / 0.35), muot((10 - ta) / 0.3)) * 1.32, MT = 1 - kep((ta - 1.3) / 0.62); lo.innerHTML = loMuoi(X, Y, q, k, bat ? 0 : 1, MT)
        // Nắp bật tung, muối đổ ào thành núi trong bát.
        let d = ''; const v = kep((ta - 1.42) / 0.6), z = kep((10 - ta) / 0.3), mx = BAT.x, a = 120 * nay(v) * z, h = 136 * nay(v) * z; if (v > 0) d += mien(`M${f(mx - a)} ${MAT_CANH}C${f(mx - a * 0.6)} ${f(MAT_CANH - h * 0.2)} ${f(mx - a * 0.4)} ${f(MAT_CANH - h)} ${mx} ${f(MAT_CANH - h)}S${f(mx + a * 0.6)} ${f(MAT_CANH - h * 0.2)} ${f(mx + a)} ${MAT_CANH}Q${mx} ${f(MAT_CANH + 30 * v)} ${f(mx - a)} ${MAT_CANH}Z`, M.trang) + (v > 0.6 ? [[-30, -30], [10, -62], [40, -24], [-6, -20]].map(([i, j]) => cham(mx + i, MAT_CANH + j * z, 3.4, '#d9d0bb')).join('') : '')
        if (ta > 1.3 && ta < 1.96) { const w = 30 * kep((ta - 1.3) / 0.06) * kep((1.96 - ta) / 0.1); d += mien(`M${f(X - 14 - w * 0.8)} ${f(Y + 46)}L${f(X - 14 + w * 0.8)} ${f(Y + 56)}L${f(mx + w * 1.2 + 4 * S(ta * 60))} ${f(MAT_CANH - h * 0.9)}L${f(mx - w * 1.2 + 4 * S(ta * 52))} ${f(MAT_CANH - h * 0.9)}Z`, M.trang) + hatMuoi(ta, 1.3, 1.9, 22, 796, 560, 150, MAT_CANH - 20) }
        d += hatMuoi(ta, 0.95, 1.28, 12, 780, 570, 60, MAT_CANH); const u = (ta - 1.3) / 0.75; if (u > 0 && u < 1) d += `<g transform="translate(${f(790 + 170 * u)} ${f(570 - 260 * u * (1 - u) * 2.4 + 330 * u * u)}) rotate(${f(150 + 620 * u)}) scale(1.32) translate(0 44)">${NAP_LO}</g>`; else if (u >= 1) d += `<g transform="translate(966 906) rotate(172) scale(${tram(1.1 * z)}) translate(0 44)">${NAP_LO}</g>`
        dong.innerHTML = d
        // Cốc nước to tướng, mực nước cạn dần theo từng ngụm.
        const cx = ta > 4.72 && ta < 7.95, ha = len(ta, 7.45, 0.35), B = [tron(this.M0[0] + 6, 236, ha), tron(this.M0[1] - 4, 700, ha)]; c.style.display = cx || ta >= 7.95 ? '' : 'none'; if (ta > 4.72) {
          const T = `translate(${f(B[0])} ${f(B[1])}) rotate(${f(-this.goc)}) scale(${tram(z * 0.94)})`; kep1.setAttribute('transform', T); const rad = (this.goc * PI) / 180, day = B[1] + 218 * C(rad) + 76 * S(rad), muc = tron(B[1] - 20 * S(rad) + 18, day, muot(this.uong(ta)))
          c.innerHTML = `<g transform="${T}">${mien(COC_D, '#e9f4f6', 'opacity=".55"')}</g>` + (this.uong(ta) < 1 ? `<g clip-path="url(#${id})">${hop(-60, f(muc + 5 * S(ta * 15)), 1084, 1084, 0, '#6fb2dc')}</g>` : '') + `<g transform="${T}"><path d="${COC_D}" fill="none" stroke="#f7fcfd" stroke-width="10"/>${vach('M-66 40L-58 150', '#ffffff', 10, 'opacity=".9"')}</g>`
        }
        // Giọt nước bắn khi tu ừng ực, vạch rung lúc trợn mắt.
        d = ''; if (this.uong(ta) > 0 && this.uong(ta) < 1) for (let i = 0; i < 6; i++) { const w = vong(ta * 2 + i / 6, 1), s = i % 2 ? 1 : -1; d += giotNho(this.M0[0] + s * (90 + 70 * w), this.M0[1] - 10 - 50 * w + 150 * w * w, 13 * kep((1 - w) / 0.3), '#6fb2dc', -s * 30) } g.innerHTML = d
      }
    },
  })
  CANH['淡'] = NEM({
    D: 9.2, mon: { ai: 'batnhat', ...BAT },
    them: [MIENG + '0.95 hau 1.2 ngang 3.05 hau 3.25 ngang 8.6 0'],
    dien: ['0.4 muc nhin mon', '0.7 mon nhin muc', '0.95 muc nhin ta', '1.5 muc mat do 7', '1.9 mon mat do 6.6', '4.45 muc nhin phai', '5.2 muc nhin mon', '6.35 muc nhin ta', '4 mon nhin ta', '7.4 muc nhin mon', '7.9 muc nhin ta'],
    mieng: { F: [776, 716], H: [600, 650], L: [26, 2], G: [104, -44], can: [1.2, 3.25], g0: 0, g1: 4, bo: 4.05, ve: thia('#d3e6e8') },
    lo: (t) => duongLo(t, 4.75, 7.95),
    sua(the, ta, vai) {
      // Không một cảm xúc: chỉ có tay làm việc, người đứng im phăng phắc, thỉnh thoảng thở ra.
      const p = the.muc, [X, Y, g] = this.lo(ta), nhanh = 9 + 5 * len(ta, 6.4, 0.6), rac = khoang(ta, 5.25, 7.9, 0.1) * S((ta - 5.25) * nhanh); this.L1 = [X + 8 * rac, Y + 24 * rac, g]; p.q += 0.05 * khoang(ta, 1.6, 8.8, 0.5) + 0.03 * xung(ta, 2.2, 3)
      if (ta > 4.3) tayToi(vai, the, 'muc', 'P', [X - 26 + 8 * rac, Y + 6 + 24 * rac], khoang(ta, 4.35, 8.6, 0.35), { k: 0.7, tr: 1, dai: 60 }); p.gx *= 0.8
    },
    dung(x) {
      const g = x.el(x.truoc, 'g'), mau = DO_CANH.dangMau(x, 'muc', '#8d877c')
      return (ta) => { const [X, Y, q] = this.L1, k = Math.min(nay((ta - 0.3) / 0.35), muot((9 - ta) / 0.3)) * 1.32; mau(0.62 * muot((8.95 - ta) / 0.4), 0.02 + muot((ta - 1.5) / 1.1), ta); g.innerHTML = hatMuoi(ta, 5.3, 7.85, 46, 778, 575, 70, MAT_CANH) + loMuoi(X, Y, q, k, 1, 1 - 0.25 * len(ta, 5.3, 2.6), ta > 5.2 && ta < 8) }
    },
  })

  /* ================= 浓: cà phê đặc tới mức cái thìa đứng thẳng ================= */
  const DAC = '#2e190f', DAC_SANG = '#5b3320', CAM_THIA = 1.12, BUNG = 3.0
  Object.assign(NHAN_VAT, {
    cocdac: vat('Cốc cà phê đặc', 124, 108, outline([[-54, -100, 0.4], [-30, -106], [0, -108], [30, -106], [54, -100, 0.4], [53, -60], [50, -14, 0.8], [38, -2], [0, 0], [-38, -2], [-50, -14, 0.8], [-53, -60]]), { x: 14, y: -42, to: 1.5 }, () => [
      { lop: 'sau', thu: 0, goc: [52, -50], ve: vach('M50-76C76-80 84-64 80-48C76-32 62-26 48-28', '#efe8d8', 12) },
      { lop: 'than', thu: 0, goc: [0, -98], ve: E(0, -98, 53.5, 11.5, '#efe8d8') + E(0, -97, 47, 8.6, DAC) + vach('M-32-99Q-18-103-4-101', DAC_SANG, 3) },
      { lop: 'ao', thu: 1, goc: [0, -10], ve: mien('M-70-15Q0-7 70-15V-7Q0 1-70-7Z', '#c9a27a') },
      // Một dòng sánh như mật bò xuống thật chậm.
      { lop: 'than', thu: 2, goc: [-34, -94], ve: '', song: (g, t) => { const l = 12 + 30 * muot((t - 1.2) / 6); g.innerHTML = mien(`M-46-94C-40-90-40.500-88-40.500-84V${f(-88 + l)}A5.500 5.500 0 0 0-29.500 ${f(-88 + l)}V-84C-29.500-88-28-89-22-91Z`, DAC) } },
    ], { mau: { mau: M.trang }, mauMat: M.muc }),
  })
  CANH['浓'] = NEM({
    D: 9.8, mon: { ai: 'cocdac', x: 776, lon: 0.35 },
    them: [MIENG + '4.55 hau 5.3 ngang 5.95 rang 9.1 0', 'mohoi 6 9 ban'],
    dien: ['0.4 muc nhin mon', '0.75 mon nhin len', '1.13 mon mat chat 0.35', '1.65 muc mat tron 0.95', '2 mon nhin muc', '2.7 muc nhin mon', '3.05 muc mat tron 0.95', '3.35 mon mat vui 1.1', '4.6 muc mat ngu 0.75', '4.9 mon nhin ta', '5.6 muc nhin ta', '5.95 muc mat hoang 0.98', '6.92 muc mat chat 0.4', '7.32 muc mat hoang 0.48', '7.8 muc mat chat 0.4', '8.2 muc mat hoang 1', '6.1 mon nhin muc', '6.5 mon mat vui 1.6', '9.2 mon nhin ta'],
    /** Góc nghiêng của thìa so với cốc: rung bần bật khi bị búng mà không đổ. */
    rungThia: (t) => 3 + 17 * rung(t, BUNG, 38, 2.3) + 5 * rung(t, CAM_THIA + 0.08, 30, 5),
    sua(the, ta, vai) {
      const p = the.muc, c = the.mon, m = vai.mon.m, nang = khoang(ta, 4.05, 5.75, 0.42), boing = [5.95, 7.32, 8.2].reduce((s, a) => s + rung(ta, a, 24, 5), 0), tinh = khoang(ta, 5.95, 9.2, 0.1)
      m.x = tron(776, 664, nang); m.y = tron(930, 884, nang) - 24 * S(nang * PI); c.rot += -14 * nang; c.dat = 1 - nang; c.q += 0.07 * rung(ta, CAM_THIA + 0.06, 20, 6)
      p.rot += 5 * khoang(ta, 1.7, 2.7, 0.35) + 4 * khoang(ta, 3.05, 4, 0.3); p.q += -0.13 * boing + 0.03 * S(ta * 13) * khoang(ta, 4.65, 5.25, 0.1) - 0.05 * tinh; p.dx += 0.9 * S(ta * 50) * tinh
      // Tay cắm thìa, búng, nâng cốc; sau đó cố kéo mí mắt xuống mà không được.
      const y0 = this.yThia(ta); tayToi(vai, the, 'muc', 'P', [760, y0 - 176], khoang(ta, 0.35, 1.62, 0.26), { k: 0.7, tr: 1, dai: 60 })
      const b = khoang(ta, 2.5, 3.35, 0.28), quet = -46 * xung(ta, 2.72, 3) + 40 * len(ta, 2.98, 0.07); if (b > 0) tayToi(vai, the, 'muc', 'P', [732 + quet, 530], b, { k: 0.7, tr: 1, dai: 60, chi: 1 })
      if (nang > 0) { tayToi(vai, the, 'muc', 'P', m.raSan(c, [30, -34]), nang, { k: 0.8, tr: 1, dai: 60 }); tayToi(vai, the, 'muc', 'T', m.raSan(c, [-50, -30]), nang, { k: 1.1, tr: 1, dai: 64 }) }
      const an = khoang(ta, 6.65, 7.4, 0.2) + khoang(ta, 7.6, 8.28, 0.18); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 19, -72 + 6 * muot(an)], k: 1.25, dai: 66, tr: 1 }, an)
      if (tinh > 0 && an < 0.5) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 45, -58 + 3 * S(ta * 40 + s)], k: 0.9, dai: 56 }, tinh * (1 - an * 2))
    },
    /** Đầu dưới của thìa: treo trên cốc rồi cắm phập xuống. */
    yThia: (t) => tron(tron(700, 560, len(t, 0.45, 0.4)), 679, kep((t - CAM_THIA + 0.1) / 0.1) ** 2),
    dung(x) {
      const g = x.el(x.truoc, 'g'), v = x.el(x.truoc, 'g')
      return (ta, the) => {
        const m = x.vai.mon.m, c = the.mon, cam = ta >= CAM_THIA, A = cam ? m.raSan(c, [-4, -97]) : [766, this.yThia(ta)], q = c.rot + (cam ? this.rungThia(ta) : 0), k = Math.min(nay((ta - 0.3) / 0.3), muot((9.6 - ta) / 0.3)); let d = ''
        // Cán thìa thò lên; phần chìm trong cà phê thì khuất.
        g.innerHTML = k < 0.02 ? '' : `<g transform="translate(${f(A[0])} ${f(A[1])}) rotate(${f(q)}) scale(${tram(k)})">${vach(`M0 ${cam ? 0 : -34}V-214`, M.bacDam, 15) + E(0, -222, 17, 25, M.bacDam) + E(0, -224, 9, 15, '#d6d1c6')}${cam ? '' : E(0, -8, 27, 36, M.bacDam) + E(0, -8, 18, 26, '#d6d1c6')}</g>` + (cam ? `<g transform="translate(${f(A[0])} ${f(A[1])}) rotate(${f(c.rot)})">${E(0, 1, 25, 7.5, DAC)}</g>` : '')
        // Cắm phập: hai cục cà phê đặc nhấc lên rồi rơi lại thật chậm.
        const u = (ta - CAM_THIA) / 0.6; if (u > 0 && u < 1) for (const s of [-1, 1]) d += E(f(A[0] + s * 60), f(A[1] - 74 * S(u * PI)), f(17 * S(u * PI) ** 0.5), f(20 * S(u * PI) ** 0.5), DAC)
        // Vạch rung hai bên cán thìa.
        const w = khoang(ta, BUNG + 0.04, 4, 0.12) * (1 - 0.6 * len(ta, 3.2, 0.7)); if (w > 0.05) for (const s of [-1, 1]) for (let i = 0; i < 2; i++) d += vach(`M${f(A[0] + s * (64 + 26 * i + 5 * S(ta * 40)))} ${f(A[1] - 236 + 10 * i)}q${s * 14} 28 0 ${64 - 20 * i}`, M.trang, 9, `opacity="${tram(w)}"`)
        // Tỉnh như sáo: tia bật quanh đầu mỗi lần mắt bung ra.
        for (const t0 of [5.95, 7.32, 8.2]) { const e = (ta - t0) / 0.5; if (e > 0 && e < 1) for (let i = 0; i < 9; i++) { const a = -PI * (0.06 + 0.88 * (i / 8)), r = 330 + 70 * e, X = XN + C(a) * r * 0.92, Y = 560 + S(a) * r * 1.22; if (Y > 40) d += vach(`M${f(X)} ${f(Y)}l${f(C(a) * 46 * (1 - e))} ${f(S(a) * 46 * (1 - e))}`, '#e9a93a', 12) } }
        v.innerHTML = d
      }
    },
  })
}
