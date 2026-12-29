/* ĐỘNG TỪ · Nhà đỏ, cánh cửa: 进 出 入 回 归 搬 访 忘 关 寄 收 赔 敲 闯 吓   (giao-viec-11.md, V1)
   Dùng chung được:
   NHAN_VAT.nhamo (nhà đỏ, cửa bên trái mở được, cửa sổ to bên phải), nhamovang, nhamolam (nhà xanh, lật ngược: cửa sổ bên trái, cửa bên phải), khungcua (khung cửa lớn có mắt trên xà).
   DO_CANH.nhaMo(x, 'nha', { D })  gọi một lần trong dung(), trả về N. Mỗi khung hình: N.ve(ta, the, { hien, mo, trong, sau, truoc })
       mo: cửa mở 0…1        trong: ['muc', …] những vai đang ở trong nhà (chỉ còn thấy qua ô cửa và cửa sổ, khuất đúng mép tường; bóng dưới chân tự tắt)
       sau, truoc: chuỗi SVG đồ trong nhà, sau lưng và trước mặt người ở trong, theo toạ độ riêng của nhà
   DO_CANH.nhaMo.diem({ x, y, lon, lat })  trả về các điểm trên sân: cua (giữa ngưỡng cửa), so (chỗ chân đứng để ló mặt ở cửa sổ), num (tay nắm), chuong (nút chuông). Cỡ người: ở cửa 0.83, ở cửa sổ 0.64 (đi với mực lon 3.3, nhà lon 2.14).
   DO_CANH.laCua(góc, { bl, mep, cao, … })  một cánh cửa xoay quanh bản lề, có phối cảnh. */
{
  const { goc, tho } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin } = DO_CANH.tien, { toe, muiTenTheo, vetGio, buoc, duongDut } = DO_CANH.dt
  const VANG = '#f6d488', VANG_DAM = '#e6b75e', DAT = '#d5c7a2', GO = '#a8703c', GO_DAM = '#7d4f28', TOI = '#3d4b59'
  /** Dải đất phẳng dưới chân cảnh. */
  const nenDat = (x, y = 800, mau = DAT) => { const e = el(x.sau, 'path', { d: `M-20 ${y + 6}Q512 ${y - 10} 1044 ${y + 4}V1044H-20Z`, fill: mau }); x.sau.prepend(e); return (h) => e.setAttribute('transform', `translate(0 ${f(260 * (1 - kep(h)))})`) }

  /* ================= Cánh cửa xoay quanh bản lề ================= */
  /** a: góc mở (rad, 0 là đóng). bl: hoành độ bản lề, mep: hoành độ mép tự do lúc đóng, cao: chiều cao, ra: 1 mở về phía ta, -1 mở vào trong. Trả về { s: chuỗi SVG, q(u, y): điểm trên cánh, u từ 0 (bản lề) tới 1 (mép) }. */
  DO_CANH.laCua = (a, { bl, mep, cao, r = 0, ra = 1, mau = M.nau, dam = '#a4663f', canh = '#5c301a', num = 1, o = 1 } = {}) => {
    const c = C(a), si = S(a) * ra, y0 = -cao * 0.45, q = (u, y) => [bl + (mep - bl) * u * c, y0 + (y - y0) * (1 + 0.13 * u * si)], P = (u, y) => q(u, y).map(f).join(' '), tam4 = (u0, u1, a0, a1) => `M${P(u0, a0)}L${P(u1, a0)}L${P(u1, a1)}L${P(u0, a1)}Z`
    const dinh = r ? [0, 0.06, 0.14, 0.86, 0.94, 1].map((u) => P(u, -cao + r * (u < 0.5 ? (1 - u / 0.14) ** 2 * (u < 0.14 ? 1 : 0) : (1 - (1 - u) / 0.14) ** 2 * (u > 0.86 ? 1 : 0)))).join('L') : `${P(0, -cao)}L${P(1, -cao)}`
    const day = 5 * Math.abs(S(a)) * Math.sign(mep - bl) // bề dày mép cửa
    let s = Math.abs(day) > 0.4 ? mien(`M${P(1, -cao + r)}L${f(q(1, 0)[0] + day)} ${f(q(1, -cao + r)[1] + 1)}L${f(q(1, 0)[0] + day)} ${f(q(1, 0)[1] - 1)}L${P(1, 0)}Z`, canh, `stroke="${canh}" stroke-width="1.500" stroke-linejoin="round"`) : ''
    s += mien(`M${P(0, 0)}L${dinh}L${P(1, 0)}Z`, mau, `stroke="${mau}" stroke-width="1.500" stroke-linejoin="round"`)
    if (o) s += `<path d="${tam4(0.18, 0.82, -cao * 0.88, -cao * 0.54)}${tam4(0.18, 0.82, -cao * 0.44, -cao * 0.1)}" fill="none" stroke="${dam}" stroke-width="2.600" stroke-linejoin="round"/>`
    if (num) { const [nx, ny] = q(0.9, -cao * 0.45); s += E(nx, ny, 3.9 * Math.max(0.45, Math.abs(c)), 3.9, M.nghe) }
    return { s, q }
  }

  /* ================= Nhà mở được cửa ================= */
  const CUA = [-114, -24, 166], SO = [0, 114, -160, -48]
  const D_CUA = goc([[CUA[0], 0, 0], [CUA[0], -CUA[2], 14], [CUA[1], -CUA[2], 14], [CUA[1], 0, 0]]), D_SO = goc([[SO[0], SO[2], 2], [SO[1], SO[2], 2], [SO[1], SO[3], 2], [SO[0], SO[3], 2]])
  const DANG = [[-151, -166, 4], [-152, -193, 4], [0, -330, 8], [62, -274, 1], [62, -322, 3], [94, -322, 3], [94, -246, 1], [151, -193, 4], [152, -165, 4], [126, -188, 1], [127, 0, 1], [-126.5, 0, 1], [-125, -188, 1]]
  const taoNha = (ten, lat, tuong, tuongDam, mai) => vat(ten, 300, 330, goc(lat < 0 ? DANG.map(([x, y, r]) => [-x, y, r]).reverse() : DANG), { x: 25, y: -224, to: 2.7 }, () => {
    const L = (s) => `<g transform="scale(${lat} 1)">${s}</g>`
    return [
      { lop: 'than', thu: 0, goc: [lat * 78, -270], ve: L(mien('M63-250V-318H93V-222Z', tuongDam) + hop(57, -330, 99, -314, 3, mai)) },
      { lop: 'than', thu: 0, goc: [0, -230], ve: L(mien('M-126-189L0-302L126-189L125-181L0-292L-125-181Z', tuongDam) + mien(goc([[-151, -166, 4], [-152, -193, 4], [0, -330, 8], [151, -193, 4], [152, -165, 4], [0, -301, 5]]), mai)) },
      { lop: 'than', thu: 1, goc: [lat * -69, 0], ve: L(`<path d="${D_CUA}" fill="${VANG}" stroke="${M.trang}" stroke-width="9" stroke-linejoin="round"/>` + hop(-127, -7, -11, 2, 3, '#cdbfa3')) },
      { lop: 'than', thu: 1, goc: [lat * 57, -104], ve: L(`<path d="${D_SO}" fill="${VANG}" stroke="${M.trang}" stroke-width="9" stroke-linejoin="round"/>`) },
    ]
  }, { mau: { mau: tuong }, lat })
  Object.assign(NHAN_VAT, {
    nhamo: taoNha('Nhà đỏ mở cửa', 1, M.son, '#a93327', '#8c2a22'),
    nhamovang: taoNha('Nhà vàng mở cửa', 1, '#d99a3a', '#bd7f27', '#7c4326'),
    nhamolam: taoNha('Nhà xanh mở cửa', -1, '#5a8fb8', '#46759b', '#2f5784'),
  })
  const REM = mien('M-2-162H116V-150Q106-142 96-150Q86-142 77-150Q67-142 57-150Q47-142 37-150Q28-142 18-150Q8-142-2-150Z', M.trang)
  DO_CANH.nhaMo = (x, ten = 'nha', { D = 7.9, rem = 1 } = {}) => {
    const m = x.vai[ten].m, lat = m.d.lat, id = maId('nm'), cl = el(x.sau, 'clipPath', { id }), c1 = el(cl, 'path', { d: D_CUA }), c2 = el(cl, 'path', { d: D_SO })
    const gT = el(null, 'g', { 'clip-path': `url(#${id})` }), nSau = el(gT, 'g'), nTruoc = el(gT, 'g'), gC = el(null, 'g'), khungSo = el(gC, 'g'), la = el(gC, 'g'); m.g.after(gT, gC)
    khungSo.innerHTML = (rem ? REM : '') + `<path d="${D_SO}" fill="none" stroke="${M.trang}" stroke-width="7" stroke-linejoin="round"/>` + hop(SO[0] - 9, SO[3] + 1, SO[1] + 9, SO[3] + 10, 2.5, '#8c2a22')
    const ds = Object.keys(x.vai), sauNha = ds.slice(ds.indexOf(ten) + 1); let khoa = null
    return {
      m, gT, gC,
      ve(ta, the, { hien, mo = 0, trong = [], sau = '', truoc = '' }) {
        const k = trong.join(); if (k !== khoa) { khoa = k; for (const v of sauNha) if (trong.includes(v)) nTruoc.before(x.vai[v].m.g); let cu = gC; for (const v of sauNha) if (!trong.includes(v)) { cu.after(x.vai[v].m.g); cu = x.vai[v].m.g } }
        for (const v of trong) the[v].dat = 0
        const h = kep(hien, 0, 1.1), hd = h > 0.02 ? '' : 'none', a = m.maTran(tho(m, the[ten], ta, D)).map((v) => v.toFixed(3)).join(' '), T = `matrix(${a}) scale(${lat} 1)`, z = (X, Y) => `${T} translate(${X} ${Y}) scale(${f(Math.max(0.02, h) * 100) / 100}) translate(${-X} ${-Y})`
        gT.style.display = gC.style.display = hd; if (hd) return
        c1.setAttribute('transform', z(-69, 0)); c2.setAttribute('transform', z(57, -104)); nSau.setAttribute('transform', T); nTruoc.setAttribute('transform', T); khungSo.setAttribute('transform', z(57, -104)); la.setAttribute('transform', z(-69, 0))
        const s = mien(D_CUA, VANG) + mien(D_SO, VANG) + mien('M-130 4H-10L-24-20H-114Z', VANG_DAM) + sau; if (nSau.cu !== s) nSau.innerHTML = nSau.cu = s; if (nTruoc.cu !== truoc) nTruoc.innerHTML = nTruoc.cu = truoc
        if (la.mo !== mo) { la.mo = mo; la.innerHTML = DO_CANH.laCua(mo * 1.8, { bl: CUA[1] - 1.5, mep: CUA[0] + 1.5, cao: CUA[2] - 1.5, r: 5 }).s }
      },
    }
  }
  DO_CANH.nhaMo.diem = ({ x, y, lon, lat = 1 }) => { const q = (X, Y) => [x + lat * X * lon, y + Y * lon]; return { cua: q(-69, -2), so: q(57, -47), num: q(-104, -75), chuong: q(-133, -92), q } }
  /** Nhà đứng yên, không phập phồng. */
  const nhaYen = (the, vai, ta, D, ten = 'nha') => { nin(vai[ten].m, the[ten], ta, D); the[ten].dat = 0 }

  /* ================= 进 出: một ngôi nhà, một con mực, chạy ngược nhau ================= */
  const NHA = { x: 652, y: 868, lon: 2.14 }, Q = DO_CANH.nhaMo.diem(NHA), NGOAI = [180, 902], GAN = [288, 896], BEO = 0.03
  /** Mũi tên kẻ trên dải đất trước cửa: huong 1 là vào nhà, -1 là ra. Hai chiều soi gương nhau: cùng độ dài, cùng độ cao. */
  const tenDat = (k, huong, ta) => `<g transform="translate(${f(8 * huong * S(ta * 4.4))} 0)">${muiTenTheo(huong > 0 ? 'M150 962H520' : 'M520 962H150', k, { s: 0.72 })}</g>`
  const VAI_NHA = (them) => ({ nha: { ai: 'nhamo', ...NHA }, muc: { ai: 'muctinh', x: NGOAI[0], y: NGOAI[1], lon: 3.3 }, ...them })
  const CUA_ = (t) => [t, ...Q.cua, 0.83], SO_ = (t) => [t, ...Q.so, 0.64]
  /** Hai tay khép lại cho lọt cửa. */
  const khep = (p, u) => { for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], THE_TAY.ep(phia(t)), u) }
  /** Thụt xuống dưới bậu cửa sổ: u từ 0 (đang ló) tới 1 (khuất hẳn). */
  const thut = (p, u) => { p.dy += 118 * u }
  Object.assign(CANH, {
    进: {
      lon: 1, D: 8.2, vai: VAI_NHA(),
      dien: ['0.7 muc nhin nha', '0.8 nha nhin muc', '3.3 nha nhin xuong', '4.25 muc nhin ta', '4.5 muc vay P 4', '4.6 muc mat vui 2.6', '4.5 nha nhin ta', '4.8 nha mat vui 2.2'],
      sua(the, ta, vai) {
        const p = the.muc; nhaYen(the, vai, ta, this.D)
        buoc(vai, the, 'muc', ta, [[0, ...NGOAI], [1, ...NGOAI], [1.65, ...GAN], [2.45, ...GAN], CUA_(3.2), CUA_(3.4), SO_(4.15), SO_(9)])
        tayToi(vai, the, 'muc', 'P', [tron(Q.num[0], Q.num[0] + 60, len(ta, 2, 0.4)), Q.num[1]], khoang(ta, 1.55, 2.5, 0.25), { tr: 1 }); khep(p, khoang(ta, 2.6, 4.2, 0.3))
        thut(p, len(ta, this.D - 0.6, 0.35)); if (ta >= this.D - 0.2) { p.hien = BEO; p.dy = 0 }
      },
      dung(x) {
        const N = DO_CANH.nhaMo(x, 'nha', { D: this.D }), dat = nenDat(x), g = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          dat(hien); N.ve(ta, the, { hien, mo: nay((ta - 1.95) / 0.5) , trong: ta > 3.2 ? ['muc'] : [] })
          const k = nay((ta - 3.5) / 0.6) * (1 - len(ta, this.D - 0.6, 0.3)); g.innerHTML = tenDat(k, 1, ta)
        }
      },
    },
    出: {
      lon: 1, D: 8.2, vai: VAI_NHA(),
      dien: ['0.9 muc vay P 2', '0.9 muc mat vui 0.9', '0.8 nha nhin ta', '1.95 muc nhin trai', '2 nha nhin xuong', '2.9 nha nhin muc', '4.1 muc nhin ta', '4.3 muc mat vui 2.4', '4.25 muc nhay 2 13', '5.2 nha mat vui 1.6'],
      sua(the, ta, vai) {
        const p = the.muc; nhaYen(the, vai, ta, this.D)
        buoc(vai, the, 'muc', ta, [SO_(0), SO_(1.95), CUA_(2.65), CUA_(2.95), [3.95, ...NGOAI], [9, ...NGOAI]])
        khep(p, khoang(ta, 1.9, 3.5, 0.25)); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 41, -88 + 3 * S(ta * 9)], k: 0.9, dai: 58 }, khoang(ta, 4.25, 6.1, 0.3)); thut(p, 1 - nay((ta - 0.4) / 0.4)); if (ta < 0.4) { p.hien = BEO; p.dy = 0 }
      },
      dung(x) {
        const N = DO_CANH.nhaMo(x, 'nha', { D: this.D }), dat = nenDat(x), g = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          dat(hien); N.ve(ta, the, { hien, mo: nay((ta - 2.35) / 0.45), trong: ta < 2.95 ? ['muc'] : [] })
          const k = nay((ta - 3.75) / 0.5) * (1 - len(ta, this.D - 0.6, 0.3)); g.innerHTML = tenDat(k, -1, ta)
        }
      },
    },
  })

  /* ================= 忘: chìa khoá còn trên bàn ================= */
  /** Chìa khoá nằm ngang, đầu tròn bên trái, tâm đầu ở (0, 0), dài khoảng 74. mat: vẽ mắt (hướng nhìn gx, gy) hay không. */
  const chiaKhoa = (mau, dam, mat = null, nham = 0) => mien(goc([[10, -4.5, 1], [57, -4.5, 3], [57, 4.5, 2], [54, 4.5, 1], [54, 14, 2], [46, 14, 2], [46, 5, 1], [41, 5, 1], [41, 11, 2], [34, 11, 2], [34, 4.5, 1], [10, 4.5, 1]]), mau) + cham(0, 0, 18, mau) + (mat ? cham(-7 + mat[0] * 4, 1 + mat[1] * 3, 1, M.muc, `transform="translate(0 0)" stroke="${M.muc}" stroke-width="${f(5 * (1 - nham))}"`) + cham(6 + mat[0] * 4, 1 + mat[1] * 3, 1, M.muc, `stroke="${M.muc}" stroke-width="${f(5 * (1 - nham))}"`) : cham(-3, 0, 6.5, dam))
  Object.assign(CANH, {
    忘: {
      lon: 1, D: 9, SAP: 2.05, TRAN: 4.35, vai: VAI_NHA(),
      dien: ['0.6 muc mat vui 1', '0.9 nha nhin muc', '2.05 nha mat chat 0.5', '2.1 muc giatminh', '2.55 muc nhin xuong', '3 nha nhin muc', '3.7 muc nhin len', '4.3 muc mat chat 0.75', '5.05 muc nhin phai', '5.1 muc mat hoang 1', '6.1 muc mat buon 2.6', '5.2 nha nhin xuong'],
      sua(the, ta, vai) {
        const p = the.muc, cua = [Q.cua[0], Q.cua[1] + 14]; nhaYen(the, vai, ta, this.D); the.nha.q += 0.02 * rung(ta, this.SAP, 34, 7)
        buoc(vai, the, 'muc', ta, [[0, ...cua, 0.88], [0.75, ...cua, 0.88], [1.8, 196, 936, 1], [9, 196, 936, 1]]); khep(p, 1 - len(ta, 1, 0.4))
        // Sờ hai túi: tay thay nhau vỗ vào hông.
        const so = khoang(ta, 2.65, 4.05, 0.2), w = (ta - 2.65) * 9
        for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * (27 + 9 * Math.max(0, S(w + (s > 0 ? PI : 0)))), -21 - 4 * Math.max(0, S(w + (s > 0 ? PI : 0)))], k: 1.5, dai: 50, tr: 1, nghi: false }, so)
        p.rot += 3 * S(w) * so
        // Vỗ trán: vung lên lấy đà, vỗ, rồi tay ở lại trên trán.
        const da = len(ta, 4, 0.22), vo = kep((ta - 4.24) / 0.11), z = da * (1 - len(ta, 5.9, 0.4)); p.tay.P = phaTay(p.tay.P, { c: [tron(56, 13, vo), tron(-104, -82, vo)], k: 1, dai: 62, tr: 1, nghi: false }, z)
        p.rot -= 7 * rung(ta, this.TRAN, 13, 4); p.q += 0.06 * rung(ta, this.TRAN, 20, 6) + 0.05 * khoang(ta, 6, this.D - 0.3, 0.6)
        const om = khoang(ta, 6.2, this.D - 0.25, 0.35); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 24, -86 + 1.5 * S(ta * 5)], k: 1.2, dai: 64, tr: 1, nghi: false }, om)
      },
      dung(x) {
        const N = DO_CANH.nhaMo(x, 'nha', { D: this.D }), dat = nenDat(x), g = el(x.truoc, 'g'), nd = nhapDo(4.7, this.D - 0.3)
        return (ta, the, { hien }) => {
          dat(hien); const d = nd(ta), nhun = ta > 4.7 ? Math.abs(S((ta - 4.7) * 5.2)) * 9 * kep((this.D - 0.4 - ta) / 0.3) : 0, mat = ta > 0.9 && ta < 4.6 ? [-0.9, 0.2] : ta < 0.9 ? [0, 0] : [-1, 0.1], nham = khoang(ta, 3.1, 3.28, 0.08)
          const k = `<g transform="translate(27 ${f(-91 - nhun)}) rotate(${f(-3 * S(ta * 5) * kep(nhun))}) scale(1.28)">${chiaKhoa(M.nghe, '#a96f16', mat, nham)}${d > 0.02 ? `<g opacity="${f(d * 100) / 100}">${chiaKhoa('#e0301f', '#8c2a22', mat, nham)}</g>` : ''}</g>`
          N.ve(ta, the, { hien, mo: ta < this.SAP ? 1 - 0.92 * len(ta, this.SAP - 0.2, 0.2) ** 2 : 0, sau: hop(-4, -65, 118, -44, 2, GO) + hop(-4, -68, 118, -62, 1, '#d3a468') + k })
          // Bong bóng nghĩ: chỉ còn cái bóng chìa khoá bằng nét đứt, nghĩa là không thấy đâu.
          const b = nay((ta - 3) / 0.5) * (1 - len(ta, 4.2, 0.12)), [ex, ey] = x.vai.muc.m.raSan(the.muc, [14, -122]); g.innerHTML = DO_CANH.bongNghi(262, 330, ex, ey - 6, b, `<g transform="translate(-50 -6) scale(1.9)"><path d="M17-5H57V5H54V14H46V5H41V11H34V5H17A18 18 0 1 1 17-5Z" fill="none" stroke="#7a6648" stroke-width="3.600" stroke-dasharray="7 6" stroke-linecap="round"/></g>`, ta)
            + (() => { const [a, c] = x.vai.muc.m.raSan(the.muc, [10, -88]); return toe(a, c, (ta - this.TRAN) / 0.34, { r: 42, d: 54, n: 7, w: 12, g0: -170, g1: 10 }) })()
        }
      },
    },
  })

  /* ================= Khung cửa lớn ================= */
  NHAN_VAT.khungcua = vat('Khung cửa lớn', 156, 218, goc([[-73, 0, 1], [-73, -186, 1], [-79, -190, 3], [-78, -218, 5], [78, -218.5, 5], [79, -190, 3], [73, -186, 1], [73.5, 0, 1]]), { x: 17, y: -200, to: 2 }, () => [{ lop: 'than', thu: 0, goc: [0, -186], ve: hop(-79, -190, 79, -183, 2, '#c98d56') }], { mau: { mau: GO } })
  /** Lòng khung cửa ấy: ô trống ±60, cao 178. Gọi: const K = khungMo(x, 'cua', D); K.ve(ta, the, { hien, a: góc mở, …laCua }, nền trong ô, vai ở trong). */
  const khungMo = (x, ten, D, R = 60, doi2 = 0) => {
    const O_CUA = `M${-R} 0V-178H${R}V0Z`
    const m = x.vai[ten].m, id = maId('kc'), c = el(el(x.sau, 'clipPath', { id }), 'path', { d: O_CUA }), gT = el(null, 'g', { 'clip-path': `url(#${id})` }), nen = el(gT, 'g'), la = el(null, 'g'); m.g.after(gT, la)
    const ds = Object.keys(x.vai), sauCua = ds.slice(ds.indexOf(ten) + 1); let khoa = null
    return { m, la, ve(ta, the, { hien, a = 0, them, ...o }, trongO = '', trong = []) {
      const k = trong.join(); if (k !== khoa) { khoa = k; for (const v of sauCua) if (trong.includes(v)) gT.append(x.vai[v].m.g); let cu = la; for (const v of sauCua) if (!trong.includes(v)) { cu.after(x.vai[v].m.g); cu = x.vai[v].m.g } } for (const v of trong) the[v].dat = 0
      const h = kep(hien, 0, 1), T = `matrix(${m.maTran(tho(m, the[ten], ta, D)).map((v) => v.toFixed(3)).join(' ')}) scale(1 ${Math.max(0.01, h).toFixed(3)})`; gT.style.display = la.style.display = h > 0.02 ? '' : 'none'; c.setAttribute('transform', T); nen.setAttribute('transform', T); la.setAttribute('transform', T)
      if (nen.cu !== trongO) nen.innerHTML = nen.cu = trongO; const kieu = { cao: 178, mau: M.ngoc, dam: '#2b655e', canh: '#24544e', ...o }, L = DO_CANH.laCua(a, { bl: R, mep: doi2 ? 0.6 : -R, ...kieu }); la.innerHTML = L.s + (doi2 ? DO_CANH.laCua(a, { bl: -R, mep: -0.6, ...kieu }).s : '') + (them?.(L.q) ?? '') } }
  }

  /* ================= 关: đẩy cửa, gió im bặt ================= */
  const LA_VE = 'M-19 0C-10-12 8-12 20-1C8 10-9 11-19 0Z', MAU_LA = ['#6d9c58', '#d9812f', '#dda033', '#548548', '#c8703a']
  const LA_BAY = Array.from({ length: 13 }, (_, i) => ({ o: (i * 0.618034) % 1, y: 330 + ((i * 263) % 470), v: 0.72 + 0.11 * (i % 4) + 0.013 * i, b: 16 + (i % 3) * 13, w: 3 + (i % 3), mau: MAU_LA[i % 5], s: 1.15 + 0.2 * (i % 3) }))
  Object.assign(CANH, {
    关: {
      lon: 1, D: 8.4, CACH: 3.62, vai: { cua: { ai: 'khungcua', x: 344, y: 878, lon: 3.6 }, muc: { ai: 'muctinh', x: 806, y: 936, lon: 3.75 } },
      dien: ['0.3 cua mat chat 3.4', '0.45 muc mat chat 0.8', '1.2 muc nhin cua', '1.35 muc mat gian 0.75', '2.1 muc mat chat 0.85', '2.95 muc mat gian 0.7', '3.95 cua mat vui 1.4', '3.7 muc mat tron 0.5', '4.2 muc nhin ta', '5 muc mat vui 2.4', '5.4 cua nhin xuong', '6.6 cua nhin ta'],
      /** Góc mở: đẩy được nửa chừng thì gió hất lại, lấy đà đẩy lần nữa thì đóng. */
      goc(t) { const r = 0.05 * S(t * 17) + 0.04 * S(t * 11); if (t >= this.CACH) return 0; return 1.74 + r * (t < 2.9 ? 1 : 0.3) - 0.95 * len(t, 1.35, 0.65) + 0.8 * len(t, 2.08, 0.3) - 1.6 * kep((t - 3) / (this.CACH - 3)) ** 1.7 },
      sua(the, ta, vai) {
        const p = the.muc, a = this.goc(ta), T = this.CACH, gio = ta < T ? len(ta, 0.3, 0.4) : 0, tam = len(ta, T + 1, 0.6), P = [560 - 268 * C(a), 700], day = khoang(ta, 1.15, T + 0.75, 0.25); nin(vai.cua.m, the.cua, ta, this.D); the.cua.dat = 0; the.cua.q += 0.014 * rung(ta, T, 38, 8)
        const X = P[0] + 158 + 34 * tam; vai.muc.m.x = X; vai.muc.m.y = 936
        // Gió thổi thì cả người ngả ra sau, tua bay ngang; đẩy thì chúi về phía cửa.
        const gang = khoang(ta, 1.3, 2.1, 0.2) + khoang(ta, 2.85, T + 0.1, 0.15); p.rot += gio * (9 + 2 * S(ta * 13)) - 20 * gang * (ta < T ? 1 : 0) - 8 * (ta >= T ? 1 - len(ta, T + 0.5, 0.5) : 0) + 5 * khoang(ta, 2.1, 2.7, 0.2)
        p.chan = (i, c) => [c[0] + gio * (15 + 6 * S(ta * 19 + i * 1.3)) + (gang ? 7 * gang * (i - 2) * 0.4 : 0), c[1] - gio * (3 + 5 * Math.abs(S(ta * 15 + i)))]
        if (gio) p.tay.P = phaTay(p.tay.P, { c: [47, -50 + 9 * S(ta * 21)], k: 0.5 }, gio); if (gio) p.tay.T = phaTay(p.tay.T, { c: [18, -58 + 7 * S(ta * 19)], k: 0.6, tr: 1 }, gio * (1 - day))
        tayToi(vai, the, 'muc', 'T', [P[0], P[1] - 40], day, { tr: 1, dai: 50 }); tayToi(vai, the, 'muc', 'P', [P[0] + 6, P[1] + 52], ta < T ? khoang(ta, 1.3, 2.05, 0.15) + khoang(ta, 2.85, T + 1, 0.12) : 1 - len(ta, T + 0.5, 0.3), { dai: 60 })
        p.q += -0.07 * xung(ta, T + 1, T + 1.5) + 0.08 * xung(ta, T + 1.45, T + 2.3)
      },
      dung(x) {
        const K = khungMo(x, 'cua', this.D), dat = nenDat(x), gio = el(x.truoc, 'g'), la = LA_BAY.map((q) => el(x.truoc, 'path', { d: LA_VE, fill: q.mau })), toeG = el(x.truoc, 'g'), T = this.CACH
        const ngoai = mien('M-70-190H70V10H-70Z', '#9fb9c6') + mien('M-70-46Q-20-66 24-50T70-54V10H-70Z', '#8aa57a') + mien('M-70-24Q0-36 70-22V10H-70Z', '#76936a')
        return (ta, the, { hien }) => {
          const h = kep(hien), k = ta < T ? h * len(ta, 0.3, 0.35) : 0, s = ta < T ? vetGio(-70, -170, 150, 150, ta * 0.8, k, { huong: -1, n: 6, day: 3 }) : ''; dat(hien); K.ve(ta, the, { hien, a: this.goc(ta) }, ngoai + s)
          gio.innerHTML = vetGio(330, 330, 730, 520, ta * 0.85, k, { huong: -1, n: 9, day: 10 })
          LA_BAY.forEach((q, i) => {
            const e = la[i], t = Math.min(ta, T), u = (t * q.v + q.o) % 1, X = tron(270, 1075, u), Y = q.y + S(u * 7 + i) * q.b, g = t * 260 * (i % 2 ? 1 : -1) + i * 50; e.style.display = h * len(ta, 0.3, 0.3) > 0.02 && (ta < T || X < 1000) ? '' : 'none'
            // Gió tắt: lá đang ở đâu thì rơi thẳng xuống ở đó, nằm yên trên sàn.
            const r = Math.max(0, ta - T - 0.05), dich = 900 + ((i * 37) % 86), y = Math.min(dich, Y + 1500 * r * r), nam = kep((y - Y) / (dich - Y || 1)); e.setAttribute('transform', `translate(${f(X + (nam < 1 ? S(r * 14 + i) * 10 * nam : S(i) * 8))} ${f(y)}) rotate(${f(tron(g, Math.round(g / 180) * 180 + (i % 3) * 8, nam))}) scale(${f(q.s * kep(k * 2 + (ta >= T ? h : 0)) * 100) / 100} ${f(q.s * (ta < T ? 0.55 + 0.45 * Math.abs(C(ta * 7 + i)) : 0.7) * kep(k * 2 + (ta >= T ? h : 0)) * 100) / 100})`)
          })
          toeG.innerHTML = toe(144, 560, (ta - T) / 0.32, { r: 34, d: 74, n: 8, w: 13 })
        }
      },
    },
  })

  /* ================= 吓: trùm ga trắng nhảy ra oà ================= */
  /** Tấm ga trùm người, theo toạ độ riêng của mực. g: 0 rủ xuống, 1 hai tay giơ cao bên trong. */
  const gaTrum = (g, t) => {
    const w = (i) => S(t * 6 + i * 1.7) * 1.6, L = (a, b) => tron(a, b, g), nua = [[0, L(-131, -134)], [L(25, 23), L(-119, -122)], [L(38, 37), L(-94, -101), 0.7], [L(42, 62), L(-66, -108), 0.8], [L(46, 76), L(-40, -98), 0.7], [L(50, 66), L(-20, -58)], [L(53, 58) + w(1), -5, 0.5]]
    const hem = [[36, 2], [22, -7], [7, 3], [-8, -6], [-22, 3], [-37, -6]].map(([x, y], i) => [x * L(1.05, 1.12) + w(i), y, 0.9])
    return mien(outline([...nua, ...hem, ...nua.slice(1).reverse().map(([x, y, k]) => [-x + 1, y - 1, k])]), M.trang) + vach(`M${L(36, 40)}-70Q${L(34, 44)}-42 ${L(39, 42)}-16M${L(-36, -40)}-72Q${L(-34, -44)}-44 ${L(-39, -42)}-18M14-24L16-8M-13-26L-15-9`, '#d9d2c0', 2.6)
  }
  const AO_BAN = mien(outline([[-25, -49, 0.5], [0, -44], [25, -49, 0.5], [44, -39, 0.6], [40, -26, 0.5], [32, -30, 0.4], [31, -10, 0.5], [0, -6], [-31, -10, 0.5], [-32, -30, 0.4], [-40, -26, 0.5], [-44, -39, 0.6]]), M.cham) + mien('M-12-47Q0-34 12-47Z', M.chamDam) + vach('M-29-20Q0-14 29-20', '#8fb8d3', 5)
  const MU_BAN = mien(outline([[-31, -97, 0.5], [-28, -118], [0, -133], [28, -118], [31, -97, 0.5], [0, -91]]), M.nghe) + mien(outline([[-37, -98, 0.6], [0, -103], [37, -98, 0.6], [35, -89, 0.6], [0, -92], [-35, -89, 0.6]]), '#bd7f27') + cham(0, -134, 6, M.trang)
  Object.assign(CANH, {
    吓: {
      lon: 1, D: 9, OA: 3.35, vai: { cua: { ai: 'khungcua', x: 292, y: 872, lon: 3.2 }, ban: { ai: 'muctinh', x: 1160, y: 930, lon: 2.9, rieng: 1 }, muc: { ai: 'muctinh', x: 236, y: 882, lon: 3.35 } },
      dien: ['0.5 muc mat vui 0.6', '1 cua nhin xuong', '1.75 muc nhin phai', '2 cua nhin phai', '1.6 ban mat vui 1.7', '3.35 cua mat tron 0.9', '3.35 ban mat hoang 2.1', '4.7 ban nhin muc', '5.5 ban mat lo 0.8', '5.4 muc mat vui 3', '5.6 cua mat vui 2', '6.6 ban mat vui 1.6'],
      sua(the, ta, vai) {
        const p = the.muc, b = the.ban, O = this.OA, v = kep((ta - O + 0.12) / 0.34), D = this.D; nin(vai.cua.m, the.cua, ta, D); the.cua.dat = 0
        // Nấp sau cánh cửa, thò mắt ra, rồi nhảy vọt ra ngoài.
        const m = vai.muc.m; m.s0 ??= m.s; const nap = len(ta, 1.55, 0.45); m.x = tron(tron(232, 262, nap), 424, muot(v)); m.y = tron(876, 940, muot(v)); m.s = m.s0 * tron(0.86, 1.06, muot(v)); p.dy -= 34 * S(v * PI); p.q += 0.1 * xung(ta, O - 0.5, O - 0.1) - 0.09 * xung(ta, O, O + 0.3)
        p.rot += 6 * nap * (1 - len(ta, O - 0.55, 0.3)); const gio = khoang(ta, O - 0.1, 5.05, 0.16); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 60, -92 + 4 * S(ta * 16)], k: 0.8, dai: 62 }, gio); if (ta < O) khep(p, 1)
        if (gio > 0.5) p.rot += 3 * S(ta * 15)
        // Bỏ ga ra cười, người rung lên từng nhịp.
        const keo = khoang(ta, 5, 5.55, 0.18); p.tay.T = phaTay(p.tay.T, { c: [-40, -112], k: 1, dai: 66, tr: 1 }, keo); const cuoi = khoang(ta, 5.55, D - 0.4, 0.2); p.q += 0.045 * Math.abs(S(ta * 9)) * cuoi; p.rot += -5 * cuoi + 2.5 * S(ta * 4.5) * cuoi
        p.tay.P = phaTay(p.tay.P, { c: [8, -30], k: 1.2, dai: 52, tr: 1 }, cuoi)
        // Bạn: thong thả đi tới, bắn thẳng lên, rơi lại vào đúng bộ áo mũ.
        b.hien = ta > 1.3 && ta < D - 0.1 ? Math.min(1, (D - 0.1 - ta) / 0.2) : 0; const R = buoc(vai, the, 'ban', ta, [[1.4, 1160, 930], [3.1, 772, 930], [9, 772, 930]]); if (R.dang < 0.5) b.gx = -0.7
        const u = (ta - O - 0.06) / 1.15, bay = u <= 0 || u >= 1 ? 0 : u < 0.2 ? 1 - (1 - u / 0.2) ** 2 : u < 0.62 ? 1 : 1 - ((u - 0.62) / 0.38) ** 2; b.dy -= 132 * bay; b.bong = kep(bay * 1.4); b.q += -0.12 * xung(u, 0, 0.25) + 0.15 * rung(ta, O + 1.21, 18, 5); b.dx += bay > 0.9 ? S(ta * 50) * 1.6 : 0
        const tayB = khoang(ta, O + 0.04, O + 1.3, 0.1); for (const [t, s] of [['T', -1], ['P', 1]]) b.tay[t] = phaTay(b.tay[t], { c: [s * 50, -84 + 5 * S(ta * 30 + s)], k: 0.8, dai: 58 }, tayB); const run = khoang(ta, O + 1.3, 5.6, 0.15); b.dx += S(ta * 46) * 1.3 * run
        for (const [t, s] of [['T', -1], ['P', 1]]) b.tay[t] = phaTay(b.tay[t], { c: [s * 13, -34], k: 1.2, dai: 52, tr: 1 }, run); this.bay = bay
      },
      dung(x) {
        const K = khungMo(x, 'cua', this.D), dat = nenDat(x), O = this.OA, mM = x.vai.muc.m, mB = x.vai.ban.m, ga = el(mM.g, 'g'), do_ = el(null, 'g'), aoG = el(do_, 'g'), muG = el(do_, 'g'), g = el(x.truoc, 'g'); mB.g.after(do_); aoG.innerHTML = AO_BAN; muG.innerHTML = MU_BAN; mB.gThan.before(aoG); mB.gTruoc.before(muG)
        const trongO = mien('M-70-190H70V10H-70Z', TOI) + mien('M-70 4H70L58-16H-58Z', '#2f3b47')
        return (ta, the, { hien }) => {
          dat(hien); K.ve(ta, the, { hien, a: 1.72 - 0.62 * len(ta, 1.35, 0.4) + 0.62 * nay((ta - O + 0.1) / 0.25) }, trongO, ta < O - 0.1 ? ['muc'] : [])
          // Ga rơi trùm từ trên xuống; lúc bỏ ra thì giật lên, văng sang trái, dúm lại trên đất.
          const vao = nay((ta - 0.85) / 0.4), ra = ta - 5.15, gio = khoang(ta, O - 0.1, 5.05, 0.16), z = kep((this.D - 0.15 - ta) / 0.2); let T = `translate(0 ${f(-170 * (1 - vao))})`, dam = kep((ta - 0.8) / 0.12)
          if (ra > 0) { const a = kep(ra / 0.22), b = kep((ra - 0.22) / 0.4); T = `translate(${f(-74 * muot(b))} ${f(-46 * muot(a) * (1 - b * b) - 0)}) rotate(${f(-26 * S(b * PI))}) scale(${f(tron(1, 0.78, b) * 100) / 100} ${f(tron(1, 0.2, b * b) * 100) / 100})` }
          ga.style.display = dam * z > 0.02 ? '' : 'none'; ga.style.opacity = f(dam * z * 100) / 100; ga.setAttribute('transform', T)
          if (dam * z > 0.02) { const mt = the.muc, gx = mt.gx * 5, lo = 1 + 0.35 * gio, mo = kep(gio * 1.2); ga.innerHTML = gaTrum(gio, ta) + [-1, 1].map((s) => cham(f(s * 14 + gx), -56 - 6 * gio, f(9.5 * lo), M.muc) + (ra > 0.25 ? '' : cham(f(s * 14 + gx * 1.6), -56 - 6 * gio, f(4.4 * lo), M.trang))).join('') + (mo > 0.03 ? E(gx, -27, 11 * mo, 15 * mo, M.muc) + E(gx, -20, 6.5 * mo, 6 * mo, '#d4607f') : '') }
          // Áo mũ ở lại giữa không trung khi chủ nó đã vọt lên.
          const lech = 132 * this.bay, nga = 4 * S(ta * 9) * kep(this.bay); aoG.setAttribute('transform', `translate(0 ${f(lech - 14 * this.bay)}) rotate(${f(nga)} 0 -30)`); muG.setAttribute('transform', `translate(0 ${f(lech + 12 * this.bay - 12 * xung(ta, O + 1.22, O + 1.55))}) rotate(${f(-nga * 1.6)} 0 -100)`)
          g.innerHTML = toe(424, 740, (ta - O - 0.05) / 0.55, { r: 262, d: 100, n: 9, w: 19, g0: -158, g1: -22 })
        }
      },
    },
  })
  /* ================= 敲: cốc cốc cốc ================= */
  NHAN_VAT.khungcuatron = { ...NHAN_VAT.khungcua, ten: 'Khung cửa lớn không mắt', mat: { x: 17, y: -200, to: 0 } }
  Object.assign(CANH, {
    敲: {
      lon: 1, D: 9.2, MO: 5.95, GO: [1.2, 1.54, 1.88, 3.15, 3.43, 3.71], vai: { cua: { ai: 'khungcuatron', x: 652, y: 958, lon: 4.15 }, chu: { ai: 'muctinh', x: 520, y: 946, lon: 4.1, rieng: 1, them: ['aomau hong'] }, muc: { ai: 'muctinh', x: 214, y: 962, lon: 4.35 } },
      dien: ['0.6 muc nhin phai', '2.15 muc nhin ta', '2.15 muc nghieng 7 0.5', '2.85 muc nhin phai', '4.1 muc nhin phai', '4.2 chu mat tron 1.95', '4.75 muc mat tron 0.6', '5.35 muc nhin phai', '6.15 muc mat vui 2.2', '6.2 chu mat vui 2.3', '6.1 chu nhin trai'],
      sua(the, ta, vai) {
        const p = the.muc; nin(vai.cua.m, the.cua, ta, this.D); the.cua.dat = 0; the.chu.hien = ta > 4.1 && ta < this.D - 0.25 ? 1 : 0; {
          // Người trong nhà: nghiêng ra, một con mắt to lọt đúng khe cửa, đảo lên đảo xuống; nhận ra khách thì mở rộng, đủ hai mắt cười.
          const c = the.chu, ro = nay((ta - this.MO) / 0.5), lo = nay((ta - 4.4) / 0.4); vai.chu.m.x = tron(tron(600, 530, lo), 556, ro); c.rot += -7 * lo * (1 - ro)
          if (ta < 6.1) { c.gx = tron(-0.75, -0.3, khoang(ta, 5.05, 5.4, 0.12)); c.gy = 0.55 * khoang(ta, 4.85, 5.1, 0.1) - 0.7 * khoang(ta, 5.1, 5.45, 0.12); c.nhinRot = 0 } c.q += 0.05 * rung(ta, this.MO + 0.1, 14, 4)
        }
        // Co tay lại rồi gõ: nửa nhịp thu về, chạm cửa đúng giờ trong GO.
        const u = khoang(ta, 0.85, 4.15, 0.25), nghi = khoang(ta, 2.1, 2.95, 0.2); let cham1 = 0; for (const [i, g] of this.GO.entries()) { const d = ta - g; cham1 = Math.max(cham1, d < 0 ? kep(1 + d / 0.09) ** 2 : 1 - muot(d / 0.13)); if (i > 2) p.rot += 3 * Math.exp(-(d * d) / 0.006) }
        tayToi(vai, the, 'muc', 'P', [tron(392, 478, cham1), tron(596, 624, cham1)], u * (1 - nghi), { k: 0.8, dai: 66, tr: 1 }); p.rot += 4 * u * (1 - nghi)
        p.tay.T = phaTay(p.tay.T, { c: [-37 + 6 * S(ta * 11), -92], k: 1, dai: 60 }, khoang(ta, 6.2, 8, 0.3)); if (ta > 4.7 && ta < 5.4) { p.dy -= 9 * xung(ta, 4.75, 5); p.rot -= 5 * khoang(ta, 4.75, 5.4, 0.15) }
      },
      dung(x) {
        const K = khungMo(x, 'cua', this.D), dat = nenDat(x, 880), g = el(x.truoc, 'g'), trongO = mien('M-70-190H70V10H-70Z', VANG) + mien('M-70 4H70V-14H-70Z', VANG_DAM)
        return (ta, the, { hien }) => {
          dat(hien); let r = 0; for (const [i, b] of this.GO.entries()) r += (i > 2 ? 0.075 : 0.05) * Math.abs(rung(ta, b, 26, 11)); const mo = (nay((ta - 4.35) / 0.45) * 0.62 + nay((ta - this.MO) / 0.5) * 0.56) * (1 - len(ta, this.D - 0.7, 0.4))
          K.ve(ta, the, { hien, a: r + mo, ra: -1 }, trongO, ['chu']); x.vai.chu.m.gVien.style.display = 'none'
          g.innerHTML = this.GO.map((b, i) => toe(484, 622, (ta - b) / 0.26, i > 2 ? { r: 30, d: 62, n: 7, w: 14, g0: -110, g1: 110 } : { r: 24, d: 42, n: 5, w: 11, g0: -90, g1: 90 })).join('')
        }
      },
    },
  })

  /* ================= 闯: đạp tung cửa ================= */
  NHAN_VAT.khungcuadoi = vat('Khung cửa hai cánh', 230, 218, goc([[-110, 0, 1], [-110, -186, 1], [-116, -190, 3], [-115, -218, 5], [115, -218.5, 5], [116, -190, 3], [110, -186, 1], [110.5, 0, 1]]), { x: 19, y: -200, to: 2.1 }, () => [{ lop: 'than', thu: 0, goc: [0, -186], ve: hop(-116, -190, 116, -183, 2, '#c98d56') }], { mau: { mau: GO } })
  const BIEN_CAM = cham(0, 0, 31, M.trang) + cham(0, 0, 27, M.son) + hop(-17, -5.5, 17, 5.5, 2, M.trang), BA = ['b1', 'b2', 'b3']
  Object.assign(CANH, {
    闯: {
      lon: 1, D: 8.6, DAP: [1.35, 2.65], vai: { cua: { ai: 'khungcuadoi', x: 630, y: 876, lon: 3 }, b1: { ai: 'muctinh', x: 560, y: 862, lon: 2.05, them: ['aomau nghe'], rieng: 1 }, b2: { ai: 'muctinh', x: 706, y: 858, lon: 2.05, them: ['aomau ngoc'], rieng: 1 }, b3: { ai: 'muctinh', x: 846, y: 862, lon: 2.05, them: ['aomau hong'], rieng: 1 }, muc: { ai: 'muctinh', x: 178, y: 936, lon: 3.45 } },
      dien: ['0.5 muc nhin phai', '0.7 muc mat gian 3.9', '1.35 cua mat chat 0.5', '2 cua nhin muc', '2.65 cua mat xoay 1.7', '2.68 b1 mat hoang 2.6', '2.72 b2 mat hoang 2.7', '2.76 b3 mat hoang 2.8', '4.3 cua nhin xuong', '4.75 muc nhin ta', '4.9 b1 nhin trai', '4.9 b2 nhin trai', '4.9 b3 nhin trai', '5.3 b1 mat lo 0.7', '5 muc mat gian 2.6', '5.9 b2 mat buon 1.8', '6 b3 mat buon 1.8', '6.1 b1 mat buon 1.8'],
      sua(the, ta, vai) {
        const p = the.muc, [A, B] = this.DAP, D = this.D; nin(vai.cua.m, the.cua, ta, D); the.cua.dat = 0; the.cua.q += 0.012 * rung(ta, A, 36, 9) + 0.022 * rung(ta, B, 36, 6)
        buoc(vai, the, 'muc', ta, [[0, 184, 936], [0.75, 184, 936], [1.2, 218, 934], [1.6, 218, 934], [2.1, 190, 936], [2.3, 190, 936], [2.6, 226, 930], [2.95, 226, 930], [3.55, 476, 872, 0.9], [9, 476, 872, 0.9]], { nhanh: 1.2 })
        // Đạp: ngả người ra sau, một chân phóng thẳng vào cửa.
        for (const [t, k] of [[A, 0.8], [B, 1]]) { const co = khoang(ta, t - 0.32, t - 0.03, 0.12), da = kep((ta - t + 0.08) / 0.09) * (1 - len(ta, t + 0.16, 0.25)) * k; if (co + da > 0.01) { p.rot += -6 * co - 19 * da; const cu = p.chan; p.chan = (i, c) => { const q = cu?.(i, c) ?? c; return i > 2 ? [q[0] - 6 * co + (i === 4 ? 54 : 50) * da, q[1] - 16 * co - (i === 4 ? 38 : 31) * da] : q }; for (const [y, s] of [['T', -1], ['P', 1]]) p.tay[y] = phaTay(p.tay[y], { c: [s < 0 ? -34 : 36, s < 0 ? -58 : -104], k: 0.8, dai: 58 }, Math.max(co, da)) } }
        const oai = khoang(ta, 3.7, D - 0.3, 0.3); for (const t of ['T', 'P']) p.tay[t] = phaTay(p.tay[t], THE_TAY.hong(phia(t)), oai); if (ta > 3.55) p.q += 0.09 * rung(ta, 3.55, 16, 5)
        // Ba con trong nhà: bắn lên cùng lúc, rồi dạt cả về góc phải, run.
        BA.forEach((k, i) => { const b = the[k], t = ta - B - 0.04 - i * 0.05, u = kep(t / 0.55), dat = len(ta, 3.15, 0.5), run = khoang(ta, 3.3, D - 0.4, 0.3); b.hien = ta > B - 0.1 && ta < D - 0.3 ? 1 : 0; b.dy -= 58 * S(u * PI) + 16 * xung(t, 0.6, 0.9); b.bong = S(u * PI); b.q += 0.12 * rung(t, 0.55, 18, 6); b.dx += [44, 24, 8][i] * dat + S(ta * 47 + i) * 0.9 * run
          const gio = t > 0 ? 1 - len(ta, 3.6, 0.4) : 0; for (const [y, s] of [['T', -1], ['P', 1]]) b.tay[y] = phaTay(phaTay(b.tay[y], { c: [s * 14, -30], k: 1.2, dai: 50, tr: 1 }, run), { c: [s * 44, -92 + 5 * S(ta * 32 + i)], k: 0.8, dai: 60 }, gio) })
      },
      dung(x) {
        const K = khungMo(x, 'cua', this.D, 96, 1), dat = nenDat(x), g = el(x.truoc, 'g'), [A, B] = this.DAP, gio = el(null, 'g'); x.vai.muc.m.g.before(gio)
        const trongO = hop(-100, -182, 100, 4, 0, VANG) + mien('M-100 4H100V-24H-100Z', VANG_DAM)
        return (ta, the, { hien }) => {
          dat(hien); const mo = ta < B ? 0.09 * Math.abs(rung(ta, A, 24, 7)) : 1.5 * nay((ta - B) / 0.22) + 0.22 * rung(ta, B + 0.2, 15, 4); K.ve(ta, the, { hien, a: Math.abs(mo), ra: -1 }, trongO, ta > 3.5 ? [...BA, 'muc'] : BA)
          // Biển cấm: rung ở cú đầu, cú sau văng về phía ta, nảy hai cái rồi nằm chỏng chơ dưới đất.
          const u = ta - B, bay = kep(u / 0.75), nayB = kep((u - 0.75) / 0.35), X = tron(640, 806, bay) + 42 * nayB, Y = u < 0 ? 560 : tron(560, 950, bay * bay) - 250 * S(bay * PI) * (1 - bay * 0.5) - 46 * S(nayB * PI), k = tron(2.7, 2.35, bay) + 1.1 * S(bay * PI), nam = kep((u - 0.95) / 0.2), z = kep(hien) * (1 - len(ta, this.D - 0.5, 0.25))
          g.innerHTML = (z > 0.02 ? `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(u < 0 ? 14 * rung(ta, A, 24, 5) : 380 * bay)}) scale(${f(k * z * 100) / 100} ${f(k * z * tron(1, 0.42, nam) * 100) / 100})">${BIEN_CAM}</g>` : '') + toe(404, 806, (ta - A) / 0.3, { r: 34, d: 70, n: 8, w: 14 }) + toe(412, 790, (ta - B) / 0.4, { r: 64, d: 150, n: 12, w: 22 })
          gio.innerHTML = DO_CANH.bui(214, 936, (ta - 3) / 0.6, 1.7, -1) + vetGio(60, 640, 300, 260, ta, khoang(ta, 3.05, 3.7, 0.12), { n: 5, day: 11 })
        }
      },
    },
  })

  /* ================= 入: thanh chắn nâng lên, đi vào cổng ================= */
  NHAN_VAT.thanhchan = vat('Trụ thanh chắn', 66, 104, goc([[-30, -96, 12], [30, -96.5, 12], [30, -8, 3], [33, 0, 3], [-33, 0, 3], [-30, -8, 3]]), { x: 12.5, y: -60, to: 1.8 }, () => [{ lop: 'than', thu: 0, goc: [0, -20], ve: hop(-20, -34, 20, -28, 3, M.trang) + hop(-20, -22, 20, -16, 3, M.trang) }], { mau: { mau: '#3f7fb0' } })
  /** Cần chắn sọc trắng xanh, gốc ở (0, 0), nằm ngang sang phải, dài L. */
  const canChan = (L) => { let s = hop(-46, -15, L, 15, 14, M.trang); for (let x = 70; x < L - 40; x += 104) s += mien(`M${x} 15L${x + 26}-15H${x + 72}L${x + 46} 15Z`, '#3f7fb0'); return s + hop(-58, -26, -24, 26, 8, '#2f5784') + cham(0, 0, 13, '#2f5784') }
  const CO = '#a5bd8f', CO_DAM = '#8aa873', cayTron = (x, y, r) => vach(`M${x} ${y}V${y - r * 1.5}`, '#7d4f28', r * 0.24) + cham(x - r * 0.45, y - r * 1.55, r * 0.72, '#5d8a56') + cham(x + r * 0.5, y - r * 1.5, r * 0.68, '#5d8a56') + cham(x, y - r * 2.05, r * 0.78, '#6d9c58')
  const hangRao = (x0, x1, y) => { let d = ''; for (let x = x0 + 18; x < x1; x += 40) d += `M${x} ${y}V${y - 118}`; return vach(`M${x0} ${y - 92}H${x1}M${x0} ${y - 26}H${x1}`, '#f8edd6', 10) + vach(d, '#f8edd6', 13) }
  Object.assign(CANH, {
    入: {
      lon: 1, D: 8.2, vai: { can: { ai: 'thanhchan', x: 236, y: 826, lon: 2.25 }, muc: { ai: 'muctinh', x: 800, y: 958, lon: 3.6 } },
      dien: ['0.6 muc nhin can', '0.9 can nhin muc', '1.9 can mat vui 1', '1.95 can gat 2', '2.3 muc mat vui 0.8', '3.1 can nhin muc', '4.5 muc nhin ta', '4.75 muc vay P 4', '4.8 muc mat vui 2.4', '4.7 can nhin ta', '5.4 can mat vui 1.6'],
      sua(the, ta, vai) { nin(vai.can.m, the.can, ta, this.D, 0.5); buoc(vai, the, 'muc', ta, [[0, 800, 958], [0.85, 800, 958], [1.5, 722, 938], [2.75, 722, 938], [4.35, 512, 716, 0.76], [9, 512, 716, 0.76]]) },
      dung(x) {
        const canh = el(x.sau, 'g'), can = el(null, 'g'), tru = el(null, 'g'); x.vai.can.m.g.after(can); x.vai.can.m.g.before(tru); can.innerHTML = '<g></g>'; can.firstChild.innerHTML = canChan(552)
        // Trong cổng là công viên xanh, ngoài cổng là vỉa hè. Mũi tên kẻ trên mặt đường chỉ vào trong.
        canh.innerHTML = `<path d="M-20 560Q260 516 512 540T1044 548V806H-20Z" fill="${CO}"/>` + cayTron(118, 640, 78) + cayTron(892, 640, 88) + cayTron(700, 566, 46) + cayTron(318, 560, 40) + mien('M-20 700Q200 670 400 690L400 806H-20ZM1044 690Q800 670 620 690V806H1044Z', CO_DAM) + mien(`M-20 800H1044V1044H-20Z`, DAT) + mien('M446 566Q512 560 578 566L742 1044H282Z', '#ead9b2') + hangRao(-20, 178, 806) + hangRao(822, 1044, 806)
        const ten = el(x.sau, 'g'); ten.innerHTML = mien(goc([[490, 992, 5], [497, 900, 2], [452, 902, 6], [512, 812, 7], [572, 902, 6], [527, 900, 2], [534, 992, 5]]), M.son)
        return (ta, the, { hien }) => {
          const h = kep(hien), m = x.vai.can.m; canh.setAttribute('transform', `translate(0 ${f(500 * (1 - h))})`); canh.style.opacity = f(kep(h * 1.6) * 100) / 100
          const n = nay((ta - 0.75) / 0.4) * h; ten.setAttribute('transform', `translate(512 992) scale(1 ${f(Math.max(0.01, n) * 100) / 100}) translate(-512 -992)`); ten.style.display = n > 0.02 ? '' : 'none'
          // Cần chắn: nhún xuống lấy đà rồi nâng lên, tới đỉnh thì nảy nhẹ.
          const g = 4 * xung(ta, 1.85, 2.15) - 78 * nay((ta - 2.1) / 0.75) + 3 * rung(ta, 2.85, 14, 4), [X, Y] = m.raSan(tho(m, the.can, ta, this.D), [0, -106]); can.style.display = h > 0.02 ? '' : 'none'; can.setAttribute('transform', `translate(${f(X)} ${f(Y)}) rotate(${f(g)}) scale(${f(h * 100) / 100} 1)`)
          const tr = hop(776, 606, 808, 830, 6, '#2f5784') + hop(766, 594, 818, 614, 6, '#2f5784'); if (tru.cu !== tr) tru.innerHTML = tru.cu = tr; tru.setAttribute('transform', `translate(0 ${f(830 * (1 - h))}) scale(1 ${f(Math.max(0.01, h) * 100) / 100})`); tru.style.display = h > 0.02 ? '' : 'none'
        }
      },
    },
  })

  /* ================= 回: nửa đường thì quay lại ================= */
  Object.assign(CANH, {
    回: {
      lon: 1, D: 8.6, vai: VAI_NHA(),
      dien: ['0.9 nha nhin muc', '2.35 muc mat tron 0.75', '2.35 muc nhin trai', '2.8 muc nhin ta', '2.9 nha mat tron 0.5', '3.1 muc nhin phai', '5.2 muc nhin ta', '5.45 muc mat vui 2.2', '5.5 muc vay T 3', '5.4 nha nhin ta', '5.6 nha mat vui 2'],
      TOI: 2.3, QUAY: 3.2,
      sua(the, ta, vai) {
        const p = the.muc, c = [Q.cua[0], Q.cua[1] + 8]; nhaYen(the, vai, ta, this.D)
        buoc(vai, the, 'muc', ta, [[0, ...c, 0.86], [0.75, ...c, 0.86], [1.2, 440, 940, 1], [this.TOI, 200, 948, 1], [this.QUAY, 200, 948, 1], [3.5, 200, 902, 0.97], [4.35, 420, 898, 0.95], [4.85, ...Q.cua, 0.83], [9, ...Q.cua, 0.83]])
        khep(p, 1 - khoang(ta, 0.9, 4.5, 0.3)); p.rot -= 9 * rung(ta, this.TOI, 11, 5); p.dy -= 9 * xung(ta, this.TOI + 0.05, this.TOI + 0.35)
      },
      dung(x) {
        const N = DO_CANH.nhaMo(x, 'nha', { D: this.D }), dat = nenDat(x), g = el(N.gC, 'g'), d = 'M452 962H172A41 41 0 0 1 172 880H438'
        return (ta, the, { hien }) => {
          dat(hien); N.ve(ta, the, { hien, mo: 1, trong: ta > 4.85 ? ['muc'] : [] })
          // Mũi tên chạy theo chân: đi ra nửa chữ U, đứng khựng thì mũi tên cũng đứng, quay về thì vòng lại.
          const k = 0.44 * kep((ta - 1.25) / (this.TOI - 1.25)) + 0.12 * len(ta, this.QUAY, 0.35) + 0.44 * len(ta, this.QUAY + 0.25, 1), z = 1 - len(ta, this.D - 0.5, 0.3); g.innerHTML = muiTenTheo(d, k, { s: 0.86 }); g.style.opacity = f(z * 100) / 100
        }
      },
    },
  })

  /* ================= 归: chiều về tới nhà ================= */
  /** capxach T: cặp da xách ở tay ấy, đung đưa theo bước chân. */
  DO_THEM.capxach = (k, tay = 'T') => [{ lop: 'cam', tay, thu: 2, goc: [0, 0], vien: 1, lac: 0.6, ve: vach('M-7 3V-3Q0-8 7-3V3', '#5c301a', 3.4) + mien(goc([[-22, 3, 4], [22, 2.5, 4], [24, 33, 5], [-24, 33, 5]]), '#8f5630') + mien(goc([[-22, 3, 4], [22, 2.5, 4], [23, 15, 3], [0, 20, 4], [-23, 15, 3]]), '#a8673a') + hop(-4, 15, 4, 23, 1.5, M.nghe) }]
  Object.assign(CANH, {
    归: {
      lon: 1, D: 8.8, OM: 3.3, vai: { nha: { ai: 'nhamo', ...NHA }, bo: { x: 204, y: 930, lon: 3.35, them: ['capxach T'] }, emtrai: { x: 500, y: 900, lon: 3.3, rieng: 1 } },
      dien: ['0.6 bo nhin nha', '0.7 emtrai nhin trai', '1.1 emtrai mat vui 0.7', '0.95 emtrai vay T 1 0.9', '1.5 nha nhin bo', '2.2 bo mat vui 1', '2.4 emtrai nhin bo', '3.3 bo mat tron 0.6', '3.35 emtrai mat vui 5', '3.9 bo nhin emtrai', '4.5 bo mat vui 3.4', '4.2 nha mat vui 3', '6.4 emtrai nhin len'],
      sua(the, ta, vai) {
        const b = the.bo, e = the.emtrai, O = this.OM, D = this.D; nhaYen(the, vai, ta, D)
        buoc(vai, the, 'bo', ta, [[0, 204, 930], [0.7, 204, 930], [2.1, 276, 930], [O, 276, 930], [O + 0.25, 246, 930], [9, 246, 930]], { dai: 22, nhin: 0 }); b.tay.T = { c: [-32, -16], k: 0.8 }
        e.hien = ta > 0.35 && ta < D - 0.12 ? Math.min(1, (D - 0.12 - ta) / 0.18) : 0; buoc(vai, the, 'emtrai', ta, [[0, ...Q.so, 0.95], [1.75, ...Q.so, 0.95], [2.2, ...Q.cua, 0.95], [2.5, ...Q.cua, 0.95], [O, 424, 944, 0.9], [O + 0.25, 394, 944, 0.9], [9, 394, 944, 0.9]], { nhanh: 1.1, dai: 24 })
        if (ta < 1.75) e.dy += 60 * (1 - nay((ta - 0.45) / 0.4)); if (ta < 1.8) e.dy -= 7 * Math.abs(S(ta * 9)) * khoang(ta, 0.95, 1.75, 0.1)
        // Con lao tới ôm chân, bố loạng choạng rồi đứng vững, xoa đầu con.
        const dang = khoang(ta, 2.5, O, 0.2), om = len(ta, O - 0.08, 0.16); for (const [t, s] of [['T', -1], ['P', 1]]) e.tay[t] = phaTay(e.tay[t], { c: [s * 52, -62], k: 0.6 }, dang * (1 - om))
        b.rot -= 13 * rung(ta, O, 9, 3.2) + 3 * om; b.chan = ta > O && ta < O + 1.1 ? (i, c) => [c[0], c[1] - 7 * Math.max(0, S((ta - O) * 15 + i * 2)) * (1 - (ta - O) / 1.1)] : b.chan
        if (om > 0) { const [X, Y] = [vai.bo.m.x, vai.bo.m.y]; tayToi(vai, the, 'emtrai', 'T', [X - 8, Y - 78], om, { tr: 1, k: 0.4 }); tayToi(vai, the, 'emtrai', 'P', [X + 34, Y - 44], om, { tr: 1, k: 1 }); e.rot -= 9 * om }
        const xoa = khoang(ta, 4.4, D - 0.35, 0.35); tayToi(vai, the, 'bo', 'P', [400 + 20 * S(ta * 5), 738 + 4 * Math.abs(C(ta * 5))], xoa, { tr: 1, k: 0.9 }); b.rot += 3 * xoa
      },
      dung(x) {
        const troi = el(x.sau, 'path', { d: 'M-20-20H1044V1044H-20Z', fill: '#f2b98a' }), quang = el(x.sau, 'g'), N = DO_CANH.nhaMo(x, 'nha', { D: this.D }), dat = nenDat(x, 800, '#b98d63'); x.sau.prepend(troi); troi.after(quang)
        return (ta, the, { hien }) => {
          const h = kep(hien), y = 560 + 21 * ta; troi.style.opacity = f(h * 100) / 100; dat(hien); quang.style.opacity = f(h * 100) / 100
          quang.innerHTML = cham(150, f(y), 158, '#f6cb98') + cham(150, f(y), 104, '#ee8a4a') + [[330, 236, 1], [214, 178, 0.8]].map(([X, Y, k], i) => { const v = 9 * S(ta * 5 + i); return vach(`M${f(X - 24 * k - ta * 9)} ${f(Y - v * k)}Q${f(X - 10 * k - ta * 9)} ${f(Y - 9 * k)} ${f(X - ta * 9)} ${Y}Q${f(X + 10 * k - ta * 9)} ${f(Y - 9 * k)} ${f(X + 24 * k - ta * 9)} ${f(Y - v * k)}`, '#8a4d33', 6 * k) }).join('')
          N.ve(ta, the, { hien, mo: nay((ta - 2) / 0.4), trong: ta < 2.5 ? ['emtrai'] : [] })
        }
      },
    },
  })

  /* ================= Thùng thư: dùng cho 寄 và 收 ================= */
  /** Con tem nhỏ có mặt trời và đồi, tâm ở (0, 0), cỡ 17 × 20. */
  const TEM = `<path d="M-8.500-10H8.500V10H-8.500Z" fill="${M.trang}" stroke="${M.trang}" stroke-width="3" stroke-dasharray="0.100 3.400" stroke-linecap="round"/>` + mien('M-6.500-8H6.500V8H-6.500Z', '#5a8fb8') + cham(2.8, -4, 2.2, '#f8dd96') + mien('M-6.500 1Q-1-4 6.500 2V8H-6.500Z', M.luc)
  NHAN_VAT.thungthu = vat('Thùng gửi thư', 74, 60, goc([[-37, -60, 4], [37, -60.5, 4], [37, 0, 4], [-36.5, 0, 4]]), { x: 12.5, y: -25, to: 1.75 }, () => [{ lop: 'than', thu: 0, goc: [0, -30], ve: hop(-7, -60, 7, -44, 1, '#e6c998') + vach('M-34-59.500H34', '#a97a42', 2.6) }], { mau: { mau: '#c9985c' } })
  /** Dán con tem lên góc thùng. Trả về hàm (có tem hay chưa, độ nảy). */
  const danTem = (m) => { const g = el(m.gThan, 'g'); g.innerHTML = TEM; return (co, k = 1) => { g.style.display = co ? '' : 'none'; g.setAttribute('transform', `translate(24 -45) rotate(6) scale(${f(k * 100) / 100})`) } }
  /** Mực trơn nháy đỏ cả người, kể cả cánh tay đang vẽ trước mặt. Trả về hàm (ta), hàm ấy trả về màu lúc này. */
  const nhayMuc = (x, ten, a, b) => { const s = nhapDo(a, b), g = x.vai[ten].m.g; return (ta) => { const k = s(ta), m = k > 0.01 ? `color-mix(in srgb, ${M.son} ${Math.round(k * 100)}%, ${M.muc})` : M.muc; g.style.setProperty('--muc', m); return m } }
  /** Vẽ lại hai cánh tay của mực m đè lên món đang bê, có viền giấy. */
  const tayDe = (m, p, ta, D, mau = M.muc, tay = ['T', 'P']) => `<g style="--muc:${mau}" fill="var(--muc)" transform="matrix(${m.maTran(tho(m, p, ta, D)).map((v) => v.toFixed(3)).join(' ')})" stroke="var(--giay)" stroke-width="${f(9 / m.s)}" paint-order="stroke">${tay.map((t) => `<use href="#${m.tay[t].da.id}"/>`).join('')}</g>`

  /* ================= 寄: gửi đi ================= */
  Object.assign(CANH, {
    寄: {
      lon: 1, D: 9.4, GAP: [1.15, 1.6], DAN: 2.75, NHAC: 4.7, vai: { thung: { ai: 'thungthu', x: 560, y: 940, lon: 3.5 }, bay: { ai: 'maybay', x: -300, y: 300, lon: 2.3, rieng: 1 }, muc: { ai: 'muctinh', x: 236, y: 940, lon: 4.1 } },
      dien: ['0.6 muc nhin thung', '1.15 thung mat ngu 0.3', '1.6 thung mat ngu 0.3', '2 thung nhin trai', '2.75 thung mat chat 0.4', '3.2 thung mat vui 0.8', '3.7 muc nhin len', '3.8 thung nhin len', '4.7 thung mat tron 0.6', '5.4 thung mat vui 3', '4.9 muc nhin phai', '5.2 muc vay P 5', '6 muc mat vui 2.6', '4.2 bay nhin xuong', '5 bay nhin phai', '5.2 bay mat vui 3'],
      /** Máy bay: tới, đứng lơ lửng, kéo thùng lên, bay khỏi mép phải. */
      bay(t) { const a = 1 - (1 - kep((t - 3.3) / 1)) ** 2.4, b = kep((t - this.NHAC - 0.25) / 2.6) ** 1.9; return { X: tron(-300, 560, a) + 900 * b, Y: 330 + 9 * S(t * 3) - 96 * muot((t - this.NHAC - 0.2) / 1.6), g: 5 * (1 - a) - 7 * muot((t - this.NHAC) / 0.8) } },
      sua(the, ta, vai) {
        const p = the.muc, h = the.thung, N = this.NHAC, [A, B] = this.GAP; the.bay.hien = ta > 3.25 && ta < 7.95 ? 1 : 0; the.bay.dat = 0; const v = this.bay(ta), mb = vai.bay.m; mb.x = v.X; mb.y = v.Y; the.bay.rot += v.g
        for (const t of [A, B, this.DAN]) h.q += 0.11 * (ta > t ? Math.exp(-(ta - t) * 7) * C((ta - t) * 20) * kep((ta - t) / 0.03) : 0)
        // Thùng bám đầu dây, đung đưa dưới bụng máy bay.
        const mt = vai.thung.m, k = kep(nay((ta - N) / 0.45)), lac = 9 * rung(ta, N + 0.2, 5, 0.8); mt.x = tron(560, v.X, k) - lac * 3; mt.y = tron(940, v.Y + 300, k); h.rot += lac + (ta > N ? 5 * muot((ta - N - 0.4) / 0.8) : 0); h.dat = 1 - kep(k * 2)
        // Gập hai nắp, giơ tem lên, đập tem.
        const toi = (T, X, Y) => { const u = khoang(ta, T - 0.4, T + 0.3, 0.2), d = kep((ta - T + 0.1) / 0.1); tayToi(vai, the, 'muc', 'P', [X, tron(Y - 90, Y, d)], u, { tr: 1, k: 0.8, dai: 70 }) }; toi(A, 470, 736); toi(B, 560, 730)
        const co = khoang(ta, 2.02, this.DAN + 0.35, 0.2), d = kep((ta - this.DAN + 0.13) / 0.13) ** 2; tayToi(vai, the, 'muc', 'P', [tron(430, 640, d), tron(640, 782, d) - 60 * S(d * PI)], co, { tr: 1, k: 0.8, dai: 78 }); p.rot += 9 * d * co + 6 * khoang(ta, A - 0.2, B + 0.25, 0.2) - 4 * co * (1 - d)
        const nang = khoang(ta, N - 0.3, N + 0.35, 0.18); tayToi(vai, the, 'muc', 'P', [470, mt.y - 60], nang, { tr: 1, k: 0.6 }); p.rot += 5 * nang
      },
      dung(x) {
        const dat = nenDat(x), net = el(x.sau, 'g'), day = el(null, 'g'), nap = el(null, 'g'), g = el(x.truoc, 'g'), mt = x.vai.thung.m, tem = danTem(mt), nd = nhayMuc(x, 'muc', 1.1, 3.1), [A, B] = this.GAP; x.vai.bay.m.g.before(day); mt.g.append(nap)
        const DUONG = 'M560 700C580 510 660 370 800 320'
        return (ta, the, { hien }) => {
          dat(hien); nd(ta); const h = kep(hien), T = this.DAN, N = this.NHAC; tem(ta >= T && hien > 0.05, 1 + 0.35 * Math.exp(-Math.max(0, ta - T) * 12))
          // Hai nắp thùng dựng đứng, gập xuống từng cái một.
          nap.innerHTML = h < 0.1 ? '' : [[-1, A], [1, B]].map(([s, t]) => { const a = 2.25 * (1 - kep((ta - t + 0.08) / 0.1)), L = 37, X = s * (36.5 - L * C(a)), Y = L * S(a) * h; return a < 0.02 ? '' : mien(`M${s * 36.5}-60L${f(X)} ${f(-60 - Y)}L${f(X + s * 3)} ${f(-56 - Y)}L${s * 36.5}-55Z`, '#dcb27a', 'stroke="#dcb27a" stroke-width="2.500" stroke-linejoin="round"') }).join('')
          // Con tem dính ở đầu tua trước khi dán.
          const [X, Y] = x.vai.muc.m.raSan(the.muc, the.muc.tay.P.c); let s = ta < T && ta > 2.1 ? `<g transform="translate(${f(X + 16)} ${f(Y - 14)}) rotate(6) scale(${f(3.5 * nay((ta - 2.1) / 0.25) * 100) / 100})">${TEM}</g>` : ''
          s += toe(480, 724, (ta - A) / 0.26, { r: 18, d: 40, n: 5, w: 10, g0: -160, g1: -20 }) + toe(580, 722, (ta - B) / 0.26, { r: 18, d: 40, n: 5, w: 10, g0: -160, g1: -20 }) + toe(644, 782, (ta - T) / 0.34, { r: 52, d: 66, n: 9, w: 13 }); g.innerHTML = s
          const v = this.bay(ta), r = kep((ta - 4.25) / 0.35), [a, b] = mt.raSan(the.thung, [0, -60]), z = 1 - len(ta, this.D - 0.5, 0.3); day.innerHTML = ta > 4.25 && ta < 7.95 ? vach(`M${f(v.X)} ${f(v.Y - 20)}L${f(tron(v.X, a, r))} ${f(tron(v.Y - 20, b, r))}`, '#7d4f28', 7) : ''
          net.innerHTML = duongDut(DUONG, len(ta, N + 0.3, 1.9), { w: 11, net: 26, ho: 26 }) + muiTenTheo('M812 316Q890 286 976 268', nay((ta - 6.7) / 0.5), { s: 1 }); net.style.opacity = f(z * 100) / 100
        }
      },
    },
  })

  /* ================= 收: nhận về ================= */
  const CHUONG = (g) => vach('M0-10H-26M-20-10V0', '#7d4f28', 4) + `<g transform="rotate(${f(g)} -20 0)">${mien('M-33 22C-28 18-31 2-20 1C-9 2-12 18-7 22Z', M.nghe) + cham(-20, 24, 3.6, '#a96f16')}</g>`
  const TREO = Q.q(-126, -112), DINH_CHUONG = [TREO[0] - 42, TREO[1] + 40]
  /** Chuông treo ở mép tường trái cạnh cửa. */
  const treoChuong = (e, h, g) => { e.innerHTML = h > 0.02 ? `<g transform="translate(${f(TREO[0])} ${f(TREO[1])}) scale(${f(2.1 * h * 100) / 100})">${CHUONG(g)}</g>` : '' }
  Object.assign(CANH, {
    收: {
      lon: 1, D: 9.2, RUNG: [1.75, 2.3], OM: 4.15, vai: VAI_NHA({ thung: { ai: 'thungthu', x: -160, y: 940, lon: 2.45, rieng: 1 } }),
      dien: ['0.8 nha nhin trai', '1.2 thung nhin phai', '1.8 nha mat tron 0.4', '2.7 thung nhin phai', '3.3 thung mat tron 0.5', '3.2 muc nhin trai', '3.3 muc mat sao 0.95', '4.15 thung mat vui 4.6', '4.25 muc mat vui 0.9', '5.2 muc nhin phai', '6.3 muc nhin ta', '6.5 muc mat vui 2.1', '6.6 nha mat vui 2'],
      sua(the, ta, vai) {
        const p = the.muc, h = the.thung, [A, B] = this.RUNG, O = this.OM, D = this.D; nhaYen(the, vai, ta, D)
        buoc(vai, the, 'muc', ta, [CUA_(0), CUA_(3.4), [O, 382, 930, 1], [4.85, 382, 930, 1], CUA_(5.55), CUA_(5.7), SO_(6.35), SO_(10)]); if (ta < 2.75 || ta >= D - 0.2) p.hien = BEO
        // Thùng nhảy lò cò từ mép trái tới, tự húc chuông hai cái.
        const mt = vai.thung.m, mm = vai.muc.m, om = len(ta, O - 0.02, 0.22), thut1 = len(ta, D - 0.6, 0.35); mt.s0 ??= mt.s; h.hien = ta > 0.3 && ta < D - 0.2 ? 1 : 0; let X = tron(-160, 236, kep((ta - 0.35) / 1.1)), dy = 0
        if (ta > 0.35 && ta < 1.45) { const u = (((ta - 0.35) / 1.1) * 3) % 1; dy = 84 * S(u * PI); h.q += 0.1 * (S(u * PI) < 0.25 ? 1 : -0.6); h.rot += 7 * S(u * 2 * PI) }
        for (const t of [A, B]) { const u = (ta - t + 0.22) / 0.44; if (u > 0 && u < 1) { dy = 130 * S(u * PI); X += 36 * S(u * PI); h.rot += 9 * S(u * PI) } h.q += 0.09 * rung(ta, t + 0.22, 18, 8) }
        // Đang ôm: thùng nằm trước ngực mực, theo mực vào nhà.
        mt.s = mt.s0 * tron(1, (0.86 * mm.s) / mm.s0, om); mt.x = tron(X, mm.x - 4, om); mt.y = tron(940 - dy, mm.y + (-8 - 6 * Math.abs(S(ta * 9)) * khoang(ta, 4.9, 6.2, 0.2)) * (mm.s / mm.s0) + 8 * len(ta, 5.7, 0.6), om) + 118 * mm.s * thut1; h.dat = 1 - om; thut(p, thut1); if (ta >= D - 0.2) p.dy = 0
        const dang = khoang(ta, 3.25, O + 0.05, 0.25); for (const [t, s] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [s * 60, -66 + 3 * S(ta * 14)], k: 0.5, dai: 62 }, dang); tayToi(vai, the, 'muc', t, [mt.x + s * 25 * mt.s, mt.y - 24 * mt.s], om, { k: 1.1, dai: 58 }) }
        if (ta < 3.3) khep(p, 1); p.q += -0.06 * xung(ta, 3, 3.3) + 0.07 * rung(ta, O, 16, 5); p.rot += -7 * rung(ta, O, 9, 4); p.gy = tron(p.gy, -0.7, om)
      },
      dung(x) {
        const N = DO_CANH.nhaMo(x, 'nha', { D: this.D }), dat = nenDat(x), ch = el(x.sau, 'g'), om = el(null, 'g'), g = el(x.truoc, 'g'), tem = danTem(x.vai.thung.m), [A, B] = this.RUNG, nd = nhayMuc(x, 'muc', 3.5, 5.2)
        return (ta, the, { hien }) => {
          dat(hien); const mau = nd(ta); tem(1); N.ve(ta, the, { hien, mo: nay((ta - 2.8) / 0.4), trong: ta < 3.4 ? ['muc'] : ta > 5.55 ? ['muc', 'thung'] : [] }); treoChuong(ch, kep(hien), 34 * rung(ta, A, 19, 3.4) * (ta < B ? 1 : 0) + 38 * rung(ta, B, 19, 3))
          const tg = x.vai.thung.m.g; if (tg.nextSibling !== om) tg.after(om); om.innerHTML = ta > this.OM && ta < this.D - 0.2 ? tayDe(x.vai.muc.m, the.muc, ta, this.D, mau) : ''
          const [X, Y] = DINH_CHUONG, k = nay((ta - 5.9) / 0.55) * (1 - len(ta, this.D - 0.6, 0.3)); g.innerHTML = DO_CANH.songAm(X - 18, Y + 6, ta, khoang(ta, A, 3.1, 0.12) * 1.05, 205, '#dda033') + [A, B].map((t) => toe(X, Y + 30, (ta - t) / 0.28, { r: 20, d: 42, n: 6, w: 10, g0: 60, g1: 300 })).join('') + tenDat(k, 1, ta)
        }
      },
    },
  })

  /* ================= 访: tới thăm bà ================= */
  /** Giỏ hoa quả, quai ở (0, 0), cao 50. DO_THEM.gioqua T: xách giỏ ấy ở tay T. */
  const GIO_QUA = vach('M-20 26C-20-6 20-6 20 26', '#8a5029', 4) + cham(-10, 20, 9, '#e0563f') + cham(9, 19, 9.5, '#e8a23a') + cham(0, 14, 7.5, '#6d9c58') + vach('M0 8q1-4 4-5', '#5d3a20', 2) + mien('M14 24Q27 18 24 4Q20 14 8 19Z', '#f3cf4a') + mien(goc([[-25, 24, 4], [25, 23.5, 4], [19, 50, 6], [-19, 50, 6]]), '#c08848') + vach('M-22 32H22M-20 41H20M-12 25L-9 49M0 25V49M12 25L9 49', '#8a5029', 2.2)
  DO_THEM.gioqua = (k, tay = 'T') => [{ lop: 'cam', tay, thu: 1, goc: [0, 0], vien: 1, lac: 0.7, ve: GIO_QUA }]
  /* ---------- Nhà cửa rộng cho 访: thấy trọn hai bà cháu trong khung cửa ---------- */
  const CUA24 = [-114, 102, 184]
  const D_CUA24 = goc([[CUA24[0], 0, 0], [CUA24[0], -CUA24[2], 14], [CUA24[1], -CUA24[2], 14], [CUA24[1], 0, 0]])
  NHAN_VAT.nhavieng24 = vat('Nhà vàng cửa rộng', 300, 330, goc(DANG), { x: 25, y: -224, to: 2.7 }, () => [
    { lop: 'than', thu: 0, goc: [78, -270], ve: mien('M63-250V-318H93V-222Z', '#bd7f27') + hop(57, -330, 99, -314, 3, '#7c4326') },
    { lop: 'than', thu: 0, goc: [0, -230], ve: mien('M-126-189L0-302L126-189L125-181L0-292L-125-181Z', '#bd7f27') + mien(goc([[-151, -166, 4], [-152, -193, 4], [0, -330, 8], [151, -193, 4], [152, -165, 4], [0, -301, 5]]), '#7c4326') },
    { lop: 'than', thu: 1, goc: [-6, 0], ve: `<path d="${D_CUA24}" fill="${VANG}" stroke="${M.trang}" stroke-width="9" stroke-linejoin="round"/>` },
  ], { mau: { mau: '#d99a3a' }, lat: 1 })
  const NHA24 = { x: 722, y: 880, lon: 1.9 }, TREO24 = DO_CANH.nhaMo.diem(NHA24).q(-126, -112), DINH_CHUONG24 = [TREO24[0] - 42, TREO24[1] + 40]
  const treoChuong24 = (e, h, g) => { e.innerHTML = h > 0.02 ? `<g transform="translate(${f(TREO24[0])} ${f(TREO24[1])}) scale(${f(2.1 * h * 100) / 100})">${CHUONG(g)}</g>` : '' }
  Object.assign(CANH, {
    访: {
      lon: 1, D: 9.6, RUNG: [1.6, 2.05], vai: { nha: { ai: 'nhavieng24', ...NHA24 }, ba: { x: 690, y: 874, lon: 2.9, rieng: 1 }, muc: { ai: 'muctinh', x: 240, y: 944, lon: 4.1, them: ['gioqua T'] } },
      dien: ['0.6 muc nhin nha', '0.8 nha nhin muc', '1.65 nha mat vui 0.7', '2.7 muc nhin phai', '2.9 ba nhin trai', '2.95 ba mat vui 6.4', '3 ba nhay 2 9', '3.2 muc mat vui 1.3', '6.3 muc nhin ta', '6.5 muc mat vui 2.6', '6.2 ba nhin ta', '6.6 nha mat vui 2'],
      sua(the, ta, vai) {
        const p = the.muc, b = the.ba, [A, B] = this.RUNG, D = this.D; nhaYen(the, vai, ta, D)
        buoc(vai, the, 'muc', ta, [[0, 240, 944], [0.6, 240, 944], [1.25, 272, 942], [3.3, 272, 942], [3.85, 372, 938, 0.9], [4.55, 372, 938, 0.9], [5.55, 602, 880, 0.72], [11, 602, 880, 0.72]])
        buoc(vai, the, 'ba', ta, [[0, 690, 874], [4.5, 690, 874], [5.5, 802, 874], [11, 802, 874]]); b.hien = ta > 2.35 ? 1 - len(ta, D - 0.5, 0.3) : 0; if (b.hien < 0.05) b.hien = 0; b.dat = 0
        p.tay.T = phaTay(p.tay.T, { c: [-36, -52 + 6 * len(ta, 4.6, 0.9)], k: 0.8 }, 1)
        let d = 0; for (const t of [A, B]) d = Math.max(d, S(kep((ta - t + 0.12) / 0.3) * PI)); tayToi(vai, the, 'muc', 'P', [DINH_CHUONG24[0] - 4, DINH_CHUONG24[1] + 44 - 16 * d], khoang(ta, 1.2, 2.45, 0.22), { tr: 1, k: 0.8, dai: 34 })
        // Bà dang hai tua mừng rỡ, nắm tua cháu lắc lắc rồi kéo vào.
        const mung = khoang(ta, 2.85, 3.6, 0.2); for (const [t, s] of [['T', -1], ['P', 1]]) b.tay[t] = phaTay(b.tay[t], { c: [s * 46, -72 + 5 * S(ta * 12)], k: 0.9, tr: 1 }, mung)
        const nam = khoang(ta, 3.7, 4.95, 0.22), X = 540, Y = 764 + 15 * S(ta * 13) * khoang(ta, 3.9, 4.6, 0.15); tayToi(vai, the, 'muc', 'P', [X, Y], nam, { tr: 1, k: 0.35 }); tayToi(vai, the, 'ba', 'T', [X, Y], nam, { tr: 1, k: 0.35 })
        tayToi(vai, the, 'ba', 'T', [694, 794], len(ta, 5.6, 0.35) * (1 - len(ta, D - 0.6, 0.3)), { tr: 1, k: 0.6, dai: 40 })
        b.q += 0.05 * Math.abs(S(ta * 9)) * mung; p.rot += 6 * khoang(ta, 4.5, 5.4, 0.2); const lac = khoang(ta, 6.4, D - 0.6, 0.3); b.rot += 3 * S(ta * 4.4) * lac; p.rot += 3 * S(ta * 4.4) * lac
      },
      dung(x) {
        const nm = x.vai.nha.m, dat = nenDat(x), ch = el(x.sau, 'g'), trong = el(null, 'g'), la = el(null, 'g'), g = el(x.truoc, 'g'), [A, B] = this.RUNG; nm.g.after(trong); x.vai.ba.m.g.after(la)
        const [C0, C1, CC] = CUA24
        return (ta, the, { hien }) => {
          dat(hien); treoChuong24(ch, kep(hien), 34 * rung(ta, A, 19, 3.4) * (ta < B ? 1 : 0) + 38 * rung(ta, B, 19, 3))
          const h = kep(hien, 0, 1.1), T = `matrix(${nm.maTran(tho(nm, the.nha, ta, this.D)).map((v) => v.toFixed(3)).join(' ')})`, z = `${T} translate(${(C0 + C1) / 2} 0) scale(${f(Math.max(0.02, h) * 100) / 100}) translate(${-(C0 + C1) / 2} 0)`, mo = nay((ta - 2.4) / 0.4)
          trong.style.display = la.style.display = h > 0.02 ? '' : 'none'; trong.setAttribute('transform', z); la.setAttribute('transform', z)
          if (!trong.w) { trong.w = 1; trong.innerHTML = mien(D_CUA24, VANG) + mien(`M${C0 + 2} -22H${C1 - 2}V0H${C0 + 2}Z`, VANG_DAM) + mien(`M${C0 - 8} 3H${C1 + 8}L${C1 - 8} -5H${C0 + 8}Z`, '#cdbfa3') }
          if (la.mo !== mo) { la.mo = mo; la.innerHTML = DO_CANH.laCua(mo * 1.68, { bl: C1 - 1.5, mep: C0 + 1.5, cao: CC - 1.5, r: 5 }).s }
          g.innerHTML = DO_CANH.songAm(DINH_CHUONG24[0] - 2, DINH_CHUONG24[1] - 34, ta, khoang(ta, A, 2.6, 0.12), 262, '#dda033')
        }
      },
    },
  })

  /* ================= 搬: hai chuyến khuân thùng ================= */
  const TH = [{ w: 268, h: 130, m: '#c9985c', d: '#a97a42', b: '#e6c998' }, { w: 250, h: 124, m: '#7ba3bf', d: '#5a86a5', b: '#c5dae6' }]
  /** Thùng các-tông w × h, đáy ở (0, 0). cay: cái cây thò ra khỏi thùng, nghiêng bấy nhiêu độ. */
  const thungTo = ({ w, h, m, d, b }, cay = null) => (cay === null ? '' : `<g transform="translate(82 ${-h + 6}) rotate(${f(cay)})">${vach('M0 0C-3-30 3-52 0-82M0-30Q-24-42-34-66M0-44Q22-50 32-74', '#46703a', 7) + E(-37, -70, 13, 22, '#5d8a56', 'transform="rotate(-24 -37 -70)"') + E(35, -78, 13, 22, '#6d9c58', 'transform="rotate(24 35 -78)"') + E(0, -92, 14, 24, '#5d8a56')}</g>`) + hop(-w / 2, -h, w / 2, 0, 8, m) + hop(-18, -h, 18, -h + 40, 2, b) + vach(`M${-w / 2 + 8} ${-h + 2}H${w / 2 - 8}`, d, 7) + vach(`M${-w / 2 + 26}-24H${-w / 2 + 70}M${-w / 2 + 26}-42H${-w / 2 + 54}`, d, 7)
  Object.assign(CANH, {
    搬: {
      lon: 1, D: 9.8, CHUYEN: [[0.95, 1.4, 3.05, 3.45], [4.85, 5.3, 6.95, 7.4]], XE: 780, DON: [838, 962], vai: VAI_NHA({}),
      dien: ['0.6 nha nhin trai', '0.7 muc nhin trai', '1.7 nha nhin muc', '3.55 muc nhin trai', '3.5 nha mat vui 0.8', '4.6 muc nhin trai', '5.4 nha nhin muc', '7.6 muc nhin ta', '8 muc mat vui 1.5', '7.9 nha mat vui 1.6'],
      /** Đáy thùng thứ i ở giây t: trên xe, trên tay, hay đã xếp xuống. (mx, my): chỗ mực đang đứng. */
      thung(i, t, mx, my) {
        const [a, b, c, d] = this.CHUYEN[i], xe = [104, this.XE - (i ? 0 : TH[1].h)], don = [this.DON[0] + (i ? 8 : 0), this.DON[1] - (i ? TH[0].h : 0)], tay = [mx, my - 24 - 7 * Math.abs(S(t * 8.2)) * khoang(t, b, c, 0.15)]
        if (t < a) return xe; if (t < b) { const u = muot((t - a) / (b - a)); return [tron(xe[0], tay[0], u), tron(xe[1], tay[1], u) - 50 * S(u * PI)] } if (t < c) return tay; if (t < d) { const u = muot((t - c) / (d - c)); return [tron(tay[0], don[0], u), tron(tay[1], don[1], u) - (i ? 90 : 34) * S(u * PI)] } return don
      },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m; nhaYen(the, vai, ta, this.D); const [A, B] = this.CHUYEN
        buoc(vai, the, 'muc', ta, [[0, 300, 944], [0.35, 300, 944], [0.85, 276, 944], [A[1], 276, 944], [A[2], 628, 944], [A[3] + 0.1, 628, 944], [B[0] - 0.1, 276, 944], [B[1], 276, 944], [B[2], 628, 944], [B[3] + 0.15, 628, 944], [B[3] + 0.6, 560, 940], [12, 560, 940]], { dai: 24 })
        for (const [i, [a, b, c, d]] of this.CHUYEN.entries()) {
          const u = khoang(ta, a - 0.3, d + 0.12, 0.22); if (u <= 0) continue; const [X, Y] = this.thung(i, ta, m.x, m.y), w = TH[i].w / 2 - 14, h = TH[i].h
          const mang = khoang(ta, b - 0.1, c + 0.05, 0.15); p.rot += 2.5 * S(ta * 8.2) * mang - 4 * mang + (ta < b ? -8 : 8) * (1 - mang) * u; p.gy = tron(p.gy, -1, mang); p.gx *= 1 - 0.4 * mang; p.q += 0.05 * xung(ta, b - 0.12, b + 0.25)
          tayToi(vai, the, 'muc', 'T', [tron(ta < b ? X + 20 : X - 70, X - w, mang), Y - h * 0.42], u, { k: 0.9, dai: 56 }); tayToi(vai, the, 'muc', 'P', [tron(ta < b ? X + 90 : X - 40, X + w, mang), Y - h * tron(0.8, 0.42, mang)], u, { k: 0.9, dai: 56 })
        }
        const lau = khoang(ta, B[3] + 0.75, this.D - 0.5, 0.25); p.tay.P = phaTay(p.tay.P, { c: [12 + 9 * S(ta * 8) * lau, -84], k: 1, dai: 62, tr: 1 }, lau)
      },
      dung(x) {
        const N = DO_CANH.nhaMo(x, 'nha', { D: this.D }), dat = nenDat(x), xe = el(x.sau, 'g'), nam = el(N.gC, 'g'), tren = el(x.truoc, 'g'), g = el(x.truoc, 'g'), y = this.XE
        xe.innerHTML = E(60, 962, 190, 17, '#c3b38c') + hop(-120, y - 4, 226, y + 26, 5, GO) + vach(`M-40 ${y}V${y + 22}M60 ${y}V${y + 22}M160 ${y}V${y + 22}`, GO_DAM, 6) + hop(-120, y + 26, 222, y + 58, 5, '#2b655e') + hop(198, y + 32, 224, y + 52, 4, '#f6d488') + hop(-120, 470, -14, y + 20, 10, M.ngoc) + cham(110, 896, 66, M.muc) + cham(110, 896, 36, '#cfc9bd') + cham(110, 896, 12, '#6f6a62')
        return (ta, the, { hien }) => {
          const h = kep(hien), m = x.vai.muc.m; dat(hien); N.ve(ta, the, { hien, mo: nay((ta - 0.7) / 0.45) }); xe.setAttribute('transform', `translate(${f(-380 * (1 - h))} 0)`)
          const ve = (i) => { const [X, Y] = this.thung(i, ta, m.x, m.y), [, b, c, d] = this.CHUYEN[i], mang = khoang(ta, b, c, 0.1), n = (i ? 0 : 0.1 * rung(ta, this.CHUYEN[1][3], 22, 8)) + 0.1 * rung(ta, d, 22, 8), k = ta > 1 ? Math.max(0.01, h) : 1; return `<g transform="translate(${f(X - (ta < 0.9 ? 380 * (1 - h) : 0))} ${f(Y)}) rotate(${f(2.4 * S(ta * 8.2) * mang)}) scale(${f((1 + n * 0.5) * k * 1000) / 1000} ${f((1 - n) * k * 1000) / 1000})">${thungTo(TH[i], i ? 9 * S(ta * 8.2 - 0.7) * mang + 14 * rung(ta, d, 12, 3) + 2 * S(ta * 2) : null)}</g>` }
          // Thùng đang bê nằm trước thân, dưới hai tay; thùng còn trên xe hay đã xếp thì nằm sau mực.
          const cam = [0, 1].find((i) => ta > this.CHUYEN[i][0] - 0.02 && ta < this.CHUYEN[i][3]); nam.innerHTML = [1, 0].filter((i) => i !== cam).map(ve).join(''); tren.innerHTML = cam === undefined ? '' : ve(cam) + tayDe(m, the.muc, ta, this.D)
          g.innerHTML = DO_CANH.bui(838, 958, (ta - this.CHUYEN[0][3]) / 0.5, 1.5) + DO_CANH.bui(846, 836, (ta - this.CHUYEN[1][3]) / 0.5, 1.2)
        }
      },
    },
  })

  /* ================= 赔: làm vỡ thì đền ================= */
  const KINH = '#c3e2e8', LO = [[6, -30], [26, -14], [34, -34], [46, -10], [52, 14], [34, 18], [40, 38], [14, 26], [4, 44], [-12, 24], [-36, 40], [-30, 12], [-50, 6], [-30, -8], [-38, -34], [-14, -20]]
  const MANH = Array.from({ length: 11 }, (_, i) => ({ x: -34 + ((i * 29) % 70), y: -30 + ((i * 17) % 56), vx: -80 + ((i * 47) % 170), vy: -210 - ((i * 61) % 150), s: 0.8 + 0.22 * (i % 4), q: (i % 2 ? 1 : -1) * (200 + 40 * i) }))
  /** Tấm kính nguyên, vừa khít ô cửa sổ (toạ độ riêng của nhà). */
  /** Nhà to hơn cho 赔 (ô cửa đủ rộng để thấy mặt chủ nhà) và lỗ vỡ gần hết ô kính (toạ độ riêng của ô cửa). */
  const NHA25 = { x: 662, y: 868, lon: 2.35 }, LO25 = [[10, -150], [32, -141], [46, -156], [66, -143], [86, -153], [103, -140], [95, -120], [108, -101], [99, -80], [109, -61], [88, -58], [72, -68], [56, -54], [38, -65], [19, -54], [9, -73], [18, -92], [5, -109], [17, -129]]
  const tamMoi = (mat = '', dam = 0.55) => hop(1, -159, 113, -49, 2, KINH, `opacity="${dam}"`) + mien('M22-158H42L14-50H2V-80Z', '#ffffff', 'opacity=".6"') + mien('M54-158H62L34-50H26Z', '#ffffff', 'opacity=".6"') + mat
  Object.assign(CANH, {
    赔: {
      lon: 1, D: 11, SUT: 1.35, VO: 1.72, LAP: 7.55, vai: { nha: { ai: 'nhamolam', ...NHA25 }, chu: { ai: 'muctinh', x: 528, y: 782, lon: 3.2, rieng: 1, them: ['aomau nghe'] }, bong: { ai: 'quabong', x: 322, y: 944, lon: 1.25 }, muc: { ai: 'muctinh', x: 190, y: 938, lon: 3.5 } },
      dien: ['0.5 muc nhin bong', '0.6 muc mat vui 0.6', '1.35 bong mat ngu 0.2', '1.55 bong mat hoang 0.5', '1.72 nha mat chat 0.7', '1.6 muc nhin nha', '1.8 muc mat hoang 1.15', '2.4 chu mat gian 4.5', '2.5 nha nhin muc', '3.05 muc cui P 24 0.75', '4.35 muc nhin nha', '4.4 muc mat buon 0.4', '5.6 chu nhin trai', '5.6 chu mat tron 1', '8.3 muc nhin ta', '8.5 muc mat vui 2', '8.2 nha mat vui 2'],
      sua(the, ta, vai) {
        const p = the.muc, b = the.bong, c = the.chu, U = this.SUT, V = this.VO, L = this.LAP, D = this.D; nhaYen(the, vai, ta, D); the.nha.q += 0.016 * rung(ta, V, 34, 7)
        buoc(vai, the, 'muc', ta, [[0, 190, 938], [4.55, 190, 938], [5.0, 122, 938], [5.45, 122, 938], [6.7, 200, 938], [6.95, 200, 938], [L, 292, 938], [L + 0.45, 292, 938], [L + 0.95, 222, 938], [13, 222, 938]], { nhanh: khoang(ta, 4.55, 5.5, 0.1) * 1.2 })
        // Sút: ngả ra lấy đà rồi vung chân.
        const da = khoang(ta, U - 0.5, U + 0.04, 0.25), vung = kep((ta - U + 0.09) / 0.1) * (1 - len(ta, U + 0.25, 0.3)); p.rot += 8 * da * (1 - vung) - 13 * vung; if (da + vung > 0.01) p.chan = (i, q) => (i > 2 ? [q[0] - 24 * da * (1 - vung) + (i === 4 ? 40 : 34) * vung, q[1] - 7 * da * (1 - vung) - (i === 4 ? 21 : 13) * vung] : q)
        // Bóng bay thẳng vào ô kính, rồi nằm trên đầu ông hàng xóm.
        const u = kep((ta - U) / (V - U)), mb = vai.bong.m, len1 = nay((ta - 2.25) / 0.35), dau = ta >= V, tut = len(ta, 6.55, 0.35), roi = kep((ta - 6.55) / 0.35) ** 2; mb.x = dau ? 528 + 1.5 * S(ta * 3) : tron(322, 528, u); mb.y = dau ? tron(900, 580, kep(len1)) + 300 * roi : tron(944, 660, u) - 60 * S(u * PI); b.rot += dau ? 6 * S(ta * 3) : 420 * u; if (ta > U) b.dat = 0; if (ta >= 6.95) b.hien = 0.05
        c.hien = ta > V + 0.2 && ta < 6.95 ? 1 : 0; c.dy += 100 * (1 - len1) + 125 * tut; const gian = khoang(ta, 2.6, 4.3, 0.2); c.q += 0.03 * Math.abs(S(ta * 11)) * gian; c.tay.P = phaTay(c.tay.P, { c: [40, -66 + 9 * S(ta * 13)], k: 0.8, tr: 1 }, gian)
        const so = khoang(ta, V + 0.1, 2.95, 0.15); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 22, -84], k: 1.2, dai: 62, tr: 1 }, so); const xin = khoang(ta, 3, 4.45, 0.2); p.tay.T = phaTay(p.tay.T, { c: [-3, -28], k: 1.2, dai: 52, tr: 1 }, xin); p.tay.P = phaTay(p.tay.P, { c: [5, -28], k: 1.2, dai: 52, tr: 1 }, xin)
        // Vác tấm kính mới tới, đẩy vào khung.
        const cam = khoang(ta, 5.4, L + 0.1, 0.14); if (cam > 0) { const [X, Y] = this.kinh(ta, vai.muc.m.x); tayToi(vai, the, 'muc', 'P', [X - 92, Y + 112], cam, { k: 0.8, dai: 46, tr: 1 }) }
        p.rot += 7 * khoang(ta, 6.95, L + 0.15, 0.2)
      },
      /** Tâm tấm kính mới: trước ngực mực, rồi vào ô cửa sổ. */
      kinh(t, mx) { const u = muot((t - 6.9) / (this.LAP - 6.9)), [X, Y] = this.oSo; return [tron(mx + 204 - 500 * (1 - len(t, 4.9, 0.5)), X, u), tron(770 - 6 * Math.abs(S(t * 9)) * khoang(t, 5.3, 6.7, 0.1), Y, u) - 26 * S(u * PI)] },
      oSo: DO_CANH.nhaMo.diem({ ...NHA25, lat: -1 }).q(57, -104),
      dung(x) {
        const N = DO_CANH.nhaMo(x, 'nha', { D: this.D, rem: 0 }), dat = nenDat(x), kinh = el(null, 'g'), g = el(x.truoc, 'g'), moi = el(null, 'g'), [OX, OY] = this.oSo, V = this.VO, L = this.LAP; N.gC.prepend(kinh); x.vai.muc.m.g.before(moi)
        const lo = 'M' + LO25.map((q) => q.join(' ')).join('L') + 'Z', KINH_VO = `<path d="M1-159H113V-49H1Z${lo}" fill="${KINH}" fill-rule="evenodd" opacity=".9"/><path d="${lo}" fill="none" stroke="#ffffff" stroke-width="2.500" stroke-linejoin="round"/>` + vach('M91-138L108-156M109-90L113-88M97-66L108-52M61-60L62-50M21-64L6-51M7-98L1-98M19-138L6-156M63-134L66-158', '#ffffff', 2)
        return (ta, the, { hien }) => {
          dat(hien); N.ve(ta, the, { hien, trong: ta >= V ? ['chu', 'bong'] : ['chu'] }); const h = kep(hien), mm = x.vai.muc.m
          kinh.setAttribute('transform', `matrix(${N.m.maTran(tho(N.m, the.nha, ta, this.D)).map((v) => v.toFixed(3)).join(' ')}) scale(-1 1)`)
          // Kính mới lắp xong thì mở mắt, nhìn ta, rồi cười.
          const mo = nay((ta - L - 1.5) / 0.25), matK = mo < 0.05 ? '' : `<g transform="translate(57 -143) scale(${f(mo * 100) / 100})">${ta < L + 2.1 ? cham(-13, 0, 4.4, M.muc) + cham(13, 0, 4.4, M.muc) : vach('M-19 2Q-13-6-7 2M7 2Q13-6 19 2', M.muc, 3.6)}</g>`
          kinh.innerHTML = h < 0.3 ? '' : ta < V ? tamMoi('', 0.96) : ta < 6.75 ? KINH_VO : ta >= L ? tamMoi(matK, 0.96) : ''
          let s = ''; let tam = ''; if (ta > 4.9 && ta < L) { const [X, Y] = this.kinh(ta, mm.x), do1 = ta > 5.3 && S((ta - 5.3) * 14) > 0; tam = `<g transform="translate(${f(X)} ${f(Y)}) scale(${NHA25.lon}) translate(-57 104)">${tamMoi('', 1)}<path d="M1-159H113V-49H1Z" fill="none" stroke="${do1 ? M.son : '#5f9aa8'}" stroke-width="${do1 ? 9 : 5}" stroke-linejoin="round"/></g>`; if (ta > 5.45) s += tayDe(mm, the.muc, ta, this.D, M.muc, ['P']) } if (moi.nextSibling !== x.vai.muc.m.g) x.vai.muc.m.g.before(moi) /* tấm kính mới luôn nằm ngay sau mực, không che mặt */; moi.innerHTML = tam
          // Mảnh vỡ văng ra, rơi xuống trước nhà, tới lúc đền thì được dọn.
          const u = ta - V, z = 1 - len(ta, 6.2, 0.4); if (u > 0 && z > 0.02) for (const [i, q] of MANH.entries()) { const X0 = OX + q.x * 2, Y0 = OY + q.y * 2, d = 906 + ((i * 31) % 60), T = (-q.vy + Math.sqrt(q.vy ** 2 + 3000 * (d - Y0))) / 1500, t = Math.min(u, T); s += `<path transform="translate(${f(X0 + q.vx * t)} ${f(Y0 + q.vy * t + 750 * t * t)}) rotate(${f(q.q * t)}) scale(${f(q.s * z * 100) / 100})" d="M-15 9L-3-17L16 6Z" fill="#dff1f4" stroke="#8fbfca" stroke-width="2.500" stroke-linejoin="round"/>` }
          s += toe(OX, OY, u / 0.42, { r: 74, d: 130, n: 12, w: 19 }) + toe(324, 926, (ta - this.SUT) / 0.25, { r: 34, d: 40, n: 6, w: 11 })
          for (const [i, [a, b]] of [[-96, -98], [104, -70], [82, 104]].entries()) s += DO_CANH.sao(OX + a, OY + b, 34 * xung(ta, L + 0.05 + i * 0.14, L + 0.75 + i * 0.14), M.trang); g.innerHTML = s
        }
      },
    },
  })
}
