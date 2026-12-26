/* ĐỘNG TỪ · Giấy bút: 写 画 描 抄 印 签 教 折 糊 抽 扔 作 阅 赞   (giao-viec-11.md, V10)
   Đồ dùng chung: DO_CANH.giay = { to (tờ giấy to), chuViet (chữ Hán hiện dần theo ngòi bút), diemNet (ngòi bút đang ở đâu), veDan (một đường vẽ dần), tay2 (tua mực từ vai tới một điểm, vẽ trước bàn), ban (mặt bàn) }. */
{
  const { goc, chuHan, giotNho } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin } = DO_CANH.tien, { khoa } = DO_CANH.may, { toe, duongDut, nhayNguoi, tayTo, doDuong } = DO_CANH.dt, { tayMem } = DO_CANH
  const TRANG = '#fffdf6', MEP = '#d2c19d', KE_O = '#e2b9ad', BAN = '#d9b27c', BAN_DAM = '#c99b60', SAN = '#d6c6a0', GO = '#a8703c', GO_DAM = '#7d4f28', RAD = PI / 180
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  const r3 = (v) => v.toFixed(3), lat = (a, b, u) => a.map((v, i) => tron(v, b[i], u))
  const nhom = (x, y, g, k, s, ky = k) => (Math.abs(k) <= 0.004 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${r3(k)} ${r3(ky)})">${s}</g>`)
  const dam = (k, s) => (k <= 0.01 ? '' : `<g opacity="${f(kep(k) * 100) / 100}">${s}</g>`)
  /** Giấu tay mực khi đã vẽ tay khác thay vào. */
  const giau = (p, t = 'TP') => { for (const k of t) p.tay[k] = { c: [phia(k) * 14, -38], k: 0.1, dai: 1, nghi: false } }
  /** Mắt vai ten hướng về điểm P trên sân, u: mức theo. */
  const ngo = (vai, the, ten, P, u = 1, manh = 1) => { if (u <= 0) return; const m = vai[ten].m, p = the[ten], [x, y] = m.raSan(p, [0, m.m.y]), d = Math.hypot(P[0] - x, P[1] - y) || 1; p.gx = tron(p.gx, ((P[0] - x) / d) * manh, u); p.gy = tron(p.gy, ((P[1] - y) / d) * manh, u) }
  /** Đặt vai ten: gốc của nó nằm ở (X, Y), quay rot độ quanh gốc ấy. */
  const datGoc = (vai, the, ten, X, Y, rot = 0) => { const m = vai[ten].m, p = the[ten]; p.dx = (X - m.x) / m.s; p.dy = (Y - m.y) / m.s; p.rot = rot; p.nhinRot = 0 }
  const san = (y, h, mau = SAN) => { const d = (1090 - y) * (1 - kep(h)); return mien(`M-60 ${f(y + d)}Q512 ${f(y - 9 + d)} 1084 ${f(y + 2 + d)}V1110H-60Z`, mau) }
  /** Mặt bàn che phía dưới, cạnh trên ở y. */
  const ban = (y, h) => { const d = (1090 - y) * (1 - kep(h)); return mien(`M-20 ${f(y + d)}H1044V1100H-20Z`, BAN) + mien(`M-20 ${f(y + d)}H1044V${f(y + 15 + d)}H-20Z`, BAN_DAM) }
  /** Tua mực đi từ A (vai) tới B, võng uon (dương là phồng sang trái hướng đi), vẽ trước mọi thứ. w: nửa bề dày ở vai và ở ngọn. */
  const tay2 = (A, B, uon = 40, w = [21, 14], mau = M.muc) => { const dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, c = [(A[0] + B[0]) / 2 + (dy / L) * uon * 2, (A[1] + B[1]) / 2 - (dx / L) * uon * 2], d = khucTua(A, c, B, rongTay(w[0], w[1], w[1] * 0.45)); return mien(d, mau, `stroke="${GIAY}" stroke-width="13" stroke-linejoin="round" paint-order="stroke"`) }
  /** Đường d vẽ dần tới u, nét dày w. */
  const veDan = (d, u, mau = M.muc, w = 14) => (u <= 0.002 ? '' : `<path d="${d}" fill="none" stroke="${mau}" stroke-width="${f(w)}" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="${f(doDuong(d).L * Math.min(1, u))} 99999"/>`)
  const taiD = (d, u) => { const q = doDuong(d); return q.tai(q.L * kep(u)) }

  /* ---------- Chữ viết dần theo ngòi bút: đường đi của ngòi trong từng nét (toạ độ nét chữ của app) ---------- */
  const DUONG_NET = { 人: ['M492 742C530 700 512 660 498 600C480 510 440 410 330 300C260 232 170 150 72 96', 'M462 482C480 430 560 330 640 240C700 172 750 120 790 104C850 92 910 92 984 92'] }
  /** Chữ c tâm (X, Y), ô lon, từng nét viết tới đâu: U. loang: mực ướt loang ra 0…1. ma: mã duy nhất của cảnh. */
  const chuViet = (ma, c, X, Y, lon, U, { mau = M.muc, loang = 0, rong = 230 } = {}) => {
    let s = ''; CHU[c].net.forEach((d, i) => { const u = U[i]; if (u <= 0.002) return; const q = DUONG_NET[c][i], id = ma + 'n' + i, lo = loang ? ` stroke="${mau}" stroke-width="${f(26 * loang)}" stroke-linejoin="round"` : ''
      s += u >= 1 ? `<path d="${d}" fill="${mau}"${lo}/>` : `<mask id="${id}" maskUnits="userSpaceOnUse" x="-200" y="-300" width="1500" height="1500"><path d="${q}" fill="none" stroke="#fff" stroke-width="${rong}" stroke-linecap="round" stroke-dasharray="${f(Math.max(0.1, doDuong(q).L * u - rong * 0.3))} 99999"/></mask><path d="${d}" fill="${mau}" mask="url(#${id})"/>` })
    return `<g transform="translate(${f(X)} ${f(Y)}) scale(${(lon / 1024).toFixed(4)}) translate(-512 388) scale(1 -1)">${s}</g>`
  }
  const diemNet = (c, i, u, X, Y, lon) => { const [a, b] = taiD(DUONG_NET[c][i], u), k = lon / 1024; return [X + (a - 512) * k, Y - (b - 388) * k] }
  /** Ô tập viết: khung và hai đường giữa nét đứt. */
  const oViet = (X, Y, a, mau = KE_O, w = 5) => { const b = a / 2; return `<path d="M${X - b} ${Y - b}H${X + b}V${Y + b}H${X - b}Z" fill="none" stroke="${mau}" stroke-width="${w}" stroke-linejoin="round"/><path d="M${X} ${Y - b}V${Y + b}M${X - b} ${Y}H${X + b}" fill="none" stroke="${mau}" stroke-width="${w * 0.7}" stroke-dasharray="16 14"/>` }
  /** Tờ giấy to nằm giữa hai góc, góc phải trên gấp. */
  const giayTo = (x0, y0, x1, y1, gap = 60) => mien(goc([[x0 + 10, y0 + 14, 6], [x1 + 10, y0 + gap + 14, 6], [x1 + 10, y1 + 14, 6], [x0 + 10, y1 + 14, 6]]), '#cdb98f') + mien(goc([[x0, y0, 6], [x1 - gap, y0, 2], [x1, y0 + gap, 2], [x1, y1, 6], [x0, y1, 6]]), TRANG) + (gap ? mien(`M${x1 - gap} ${y0}L${x1} ${y0 + gap}H${x1 - gap + 8}Q${x1 - gap} ${y0 + gap} ${x1 - gap} ${y0 + gap - 8}Z`, MEP) : '')
  DO_CANH.giay = { to: giayTo, chuViet, diemNet, veDan, tay2, ban, oViet }

  /* ================= CẬN CẢNH CÂY BÚT: 写 签 描 =================
     Cây bút máy hoá thành từ chữ, tua mực vươn từ góc phải dưới lên quấn lấy, đưa ngòi theo đúng đường. */
  /* Bút máy có mắt dời lên cao, để tua quấn quanh cổ bút không che mất mắt. */
  NHAN_VAT.butviet = { ...NHAN_VAT.butmay, ten: 'Cây bút đang viết', mat: { x: 7, y: -84, to: 1.35 } }
  /** ngoi(t) trả về [X, Y, nhấc cao, độ nghiêng]; giay(t, hien): SVG tờ giấy và nét đã viết. */
  const canBut = (o) => ({
    lon: 3.75, dat: 760, vai: { but: { ai: 'butviet', x: 560, y: 760 } }, D: o.D ?? 8.4, dien: o.dien, ...o.them,
    sua(the, ta, vai) { const p = the.but, [X, Y, h, g] = o.ngoi(ta); datGoc(vai, the, 'but', X + h * 0.25, Y - h, g); p.dat = 0; p.q = 0; o.sua?.(p, ta) },
    dung(x) {
      const g = x.el(x.sau, 'g'), s = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), ma = maId('cb'), m = x.vai.but.m
      return (ta, the, { hien }) => {
        viet(g, `<g transform="translate(0 ${f(1000 * (1 - Math.min(1.02, hien)))})">${o.giay(ta, ma)}</g>`)
        const p = the.but, C0 = m.raSan(p, [0, -45]), k = len(ta, 0.42, 0.42) * (1 - len(ta, this.D - 0.5, 0.35)), G = [1130, 1040], A = tayTo(G, [tron(1010, C0[0], k), tron(860, C0[1], k)], { hinh: 'quan', r: 44, day: [124, 50], cong: 0.16 }); s.style.display = tr.style.display = k > 0.02 ? '' : 'none'; viet(s, A.sau); viet(tr, A.truoc + (o.truoc?.(ta) ?? ''))
      }
    },
  })
  /** Đường nhấc bút: chuỗi [giây, X, Y, cao, nghiêng]. */
  const qua = (t, K) => khoa(t, K.map(([a, ...b]) => [a, b]))

  /* ---------- 写: hai nét của chữ 人 ---------- */
  const V1 = { c: '人', X: 452, Y: 520, lon: 690, a: [1.2, 1.25], b: [2.85, 1.35] }, uV = (t, [a, d]) => { const u = kep((t - a) / d); return 0.45 * u + 0.55 * muot(u) }
  Object.assign(CANH, {
    写: canBut({
      D: 8.2, dien: ['0.5 but nhin xuong', '4.7 but nhin trai', '5.3 but mat vui 2.4'],
      ngoi(t) {
        const P = (i, u) => diemNet('人', i, u, V1.X, V1.Y, V1.lon), [a, da] = V1.a, [b, db] = V1.b, G = 38 + 4 * S(t * 5)
        if (t < a) { const u = len(t, 0.62, 0.5), q = P(0, 0); return [tron(560, q[0], u), tron(760, q[1], u), 40 * S(u * PI), tron(0, G, len(t, 0.3, 0.6))] }
        if (t < a + da) return [...P(0, uV(t, V1.a)), 0, G]
        if (t < b) { const u = len(t, a + da, b - a - da), q = P(0, 1), r = P(1, 0); return [...lat(q, r, u), 70 * S(u * PI), G] }
        if (t < b + db) return [...P(1, uV(t, V1.b)), 0, G]
        const u = len(t, b + db + 0.12, 0.6), q = P(1, 1); return [tron(q[0], 872, u), tron(q[1], 742, u), 40 * S(u * PI) + 6 * S(t * 2) * u, tron(G, 3, u) + 5 * S((t - 5.3) * 7) * khoang(t, 5.3, 6.9, 0.3)]
      },
      giay(t, ma) { const no = 1 + 0.035 * rung(t, 5.25, 16, 5); return `<g transform="rotate(-1.5 512 512)">${giayTo(72, 74, 884, 960, 84)}${oViet(V1.X, V1.Y, 716)}</g>` + `<g transform="translate(${V1.X} ${V1.Y}) scale(${r3(no)}) translate(${-V1.X} ${-V1.Y})">${chuViet(ma, '人', V1.X, V1.Y, V1.lon, [uV(t, V1.a), uV(t, V1.b)], { loang: len(t, 4.25, 1.6) * 0.75 })}</g>` },
    }),
  })

  /* ================= 教: cô cầm tay bé viết chữ 人, rồi thả ra, bé tự viết ================= */
  const DAY = { ban: 642, O1: [350, 818], O2: [676, 818], a: 262, n1: [1.15, 0.95], n2: [2.3, 0.95], buong: 3.45, m1: [4.3, 0.85], m2: [5.4, 0.9] }
  const BE_NET = ['M668 716C704 752 676 830 584 896', 'M676 792C668 838 734 866 782 928']
  Object.assign(CANH, {
    教: {
      lon: 5.1, dat: 744, D: 9.2, vai: { co: { ai: 'cogiao', x: 316, them: ['mieng -50:1.15 0.9 cuoi 6.55 cuoito 8.9 0', 'maHong 6.6 8.9'] }, be: { ai: 'hoctro', x: 716, y: 748, lon: 1.18, them: ['mieng -40:1.1 1.1 hau 3.3 0 4.2 ngang 6.5 cuoito 8.9 0'] } },
      net: { co: [0, 1, 2, 3, 4, 5, 6], be: [7, 8, 9, 10] },
      dien: ['3.6 be nhin co', '3.75 co nhin be', '3.8 co gat', '4.05 be gat', '6.5 co nhin be', '6.6 co mat vui 2', '6.5 be nhin co', '6.7 be mat vui 1.9', '6.6 be nhay 2 12', '8.7 co nhin ta', '8.7 be nhin ta'],
      ngoi(t) {
        const P = (i, u) => diemNet('人', i, u, ...DAY.O1, 262), Q = (i, u) => taiD(BE_NET[i], u), { n1, n2, m1, m2 } = DAY, n = (a, b, t0, t1, h) => { const u = len(t, t0, t1 - t0); return [...lat(a, b, u), h * S(u * PI)] }
        if (t < n1[0]) return n([560, 760], P(0, 0), 0.55, n1[0], 40); if (t < n1[0] + n1[1]) return [...P(0, uV(t, n1)), 0]
        if (t < n2[0]) return n(P(0, 1), P(1, 0), n1[0] + n1[1], n2[0], 30); if (t < n2[0] + n2[1]) return [...P(1, uV(t, n2)), 0]
        if (t < m1[0]) return n(P(1, 1), Q(0, 0), 3.55, m1[0], 44); if (t < m1[0] + m1[1]) return [...Q(0, uV(t, m1)), 0]
        if (t < m2[0]) return n(Q(0, 1), Q(1, 0), m1[0] + m1[1], m2[0], 30); if (t < m2[0] + m2[1]) return [...Q(1, uV(t, m2)), 0]
        return n(Q(1, 1), [880, 640], 6.35, 6.8, 30)
      },
      sua(the, ta, vai) {
        const c = the.co, b = the.be, N = this.ngoi(ta), v = khoang(ta, 0.7, 3.5, 0.25), w = khoang(ta, 4.15, 6.4, 0.2); giau(c); giau(b); c.dat = b.dat = 0
        c.rot += 5 * v + 3 * w; b.rot += -4 * v + 1.5 * S(ta * 7) * w; ngo(vai, the, 'co', N, Math.max(v, w)); ngo(vai, the, 'be', N, Math.max(v, w))
        // Cô chắp hai tua trước ngực chờ, rồi vỗ tay khen.
        c.q -= 0.03 * Math.abs(S(ta * 11)) * khoang(ta, 6.7, 8.5, 0.2)
      },
      dung(x) {
        for (const q of x.vai.co.m.mon) if (q.lop === 'cam') q.sang = () => 0 // cô để sách xuống, hai tay rảnh
        const g = x.el(x.truoc, 'g'), ma = maId('gd'), co = x.vai.co.m, be = x.vai.be.m
        return (ta, the, { hien }) => {
          const h = kep(hien), N = this.ngoi(ta), nx = N[0], ny = N[1] - N[2], G = 30 + 4 * S(ta * 6) - 24 * len(ta, 6.4, 0.4) + 8 * S(ta * 9) * khoang(ta, 6.8, 8.5, 0.3), cam = (d) => [nx + d * S(G * RAD), ny - d * C(G * RAD)], k = Math.min(1, nay((hien - 0.1) / 0.9))
          let s = ban(DAY.ban, hien) + nhom(512, 1100, 0, k, `<g transform="translate(-512 -1100)">${giayTo(176, 668, 850, 968, 0)}${oViet(...DAY.O1, DAY.a, KE_O, 4)}${oViet(...DAY.O2, DAY.a, KE_O, 4)}${chuViet(ma, '人', ...DAY.O1, 262, [uV(ta, DAY.n1), uV(ta, DAY.n2)], { rong: 260 })}${BE_NET.map((d, i) => veDan(d, uV(ta, i ? DAY.m2 : DAY.m1), M.muc, 19)).join('')}</g>`)
          // Bút chì vàng, tua bé nắm, tua cô nắm ra ngoài tua bé.
          const but = (l) => nhom(nx, ny, G, h, mien('M0 0L-9-26H9Z', '#f0d3a4') + mien('M0 0L-3.500-10H3.500Z', M.muc) + mien(`M-9.500-26H9.500V${-l}H-9.500Z`, M.nghe) + mien(`M-9.500 ${-l}H9.500V${-l - 16}Q0 ${-l - 24}-9.500 ${-l - 16}Z`, M.hong) + vach(`M-3-30V${-l + 4}`, '#f0c469', 4))
          const vb = be.raSan(the.be, [17, -34]), vb2 = be.raSan(the.be, [-17, -34]), C0 = cam(74), ra = len(ta, DAY.buong, 0.5), vc = co.raSan(the.co, [22, -36]), vc2 = co.raSan(the.co, [-22, -36]), mo = len(ta, 0.4, 0.4) * (1 - len(ta, this.D - 0.45, 0.35)), vo = khoang(ta, 6.7, 8.5, 0.2), dich = [430 + 6 * S(ta * 22) * vo, 612]
          const quan = (r, w) => { const a = G * RAD, [X, Y] = C0; return `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(G)})">${vach(`M${-r} 6Q0 14 ${r}-4`, GIAY, w + 11) + vach(`M${-r} 6Q0 14 ${r}-4`, M.muc, w)}</g>` }
          if (mo > 0.02) {
            const B = lat(vb, C0, mo), Co = lat(vc, lat(cam(80), dich, ra), mo)
            s += tay2(vb2, lat(vb2, [600, 676], mo), -26, [15, 11]) + tay2(vb, B, ta > 6.3 ? -40 * len(ta, 6.3, 0.4) + 50 * (1 - len(ta, 6.3, 0.4)) : 50, [16, 12]) + but(150) + quan(17, 21)
            s += tay2(vc2, lat(vc2, lat([210, 690], [384 - 12 * S(ta * 22) * vo, 616], vo), mo), tron(34, -46, vo), [22, 15]) + tay2(vc, Co, tron(-34, 56, ra), [23, 17]) + (ra < 0.02 && mo > 0.98 ? quan(27, 32) : '')
          }
          viet(g, s)
        }
      },
    },
  })

  /* ================= 画: vẽ con mèo trên giá, mèo mở mắt nhảy ra ngoài ================= */
  const GV = { X: 712, Y: 602, s: 3.3, tranh: [494, 150, 930, 640], v: [1.15, 1.75], d: [2.95, 0.45], to: [3.45, 0.75], nhay: 5.15 }, MEO = NHAN_VAT.conmeo.than.D, DUOI = 'M24-7C44-3 58-12 56-32C54-46 62-52 58-64', XAM = NHAN_VAT.conmeo.mau.mau ?? NHAN_VAT.conmeo.mau, TO = 'M-30-104L34-100L-36-84L38-76L-34-62L32-52L-30-36L36-26L-34-12L34-4'
  const lenTranh = ([x, y]) => [GV.X + x * GV.s, GV.Y + y * GV.s]
  Object.assign(CANH, {
    画: {
      lon: 5.1, dat: 892, D: 9, vai: { muc: { ai: 'muctinh', x: 236, them: ['mieng -34:1.25 0.8 luoi 4.35 0 5.2 ha 6.4 cuoito 8.8 0', 'maHong 6.5 8.8'] }, meo: { ai: 'conmeo', x: GV.X, y: GV.Y, lon: GV.s / 5.1 / (NHAN_VAT.conmeo.cao / NHAN_VAT.conmeo.than.h), rieng: 1 } },
      dien: ['4.35 muc nhin meo', '5.15 muc giatminh', '5.2 muc mat tron 1.1', '6.5 muc mat vui 2.2', '4.25 meo chop', '4.65 meo nhin trai', '6.3 meo nhin muc', '7 meo mat vui 1.6', '7.1 meo nghengdau -9 1.2'],
      /** Đầu cọ lúc t. */
      co(t) { const { v, d, to } = GV; if (t < v[0]) return lat([470, 720], lenTranh(taiD(MEO, 0)), len(t, 0.6, 0.5)); if (t < v[0] + v[1]) return lenTranh(taiD(MEO, uV(t, v))); const A = lenTranh(taiD(MEO, 1)), B = lenTranh([24, -7]); if (t < d[0]) return lat(A, B, len(t, v[0] + v[1], 0.05)); if (t < d[0] + d[1]) return lenTranh(taiD(DUOI, (t - d[0]) / d[1])); const D0 = lenTranh(taiD(DUOI, 1)); if (t < to[0] + to[1]) return t < to[0] ? D0 : lat(D0, lenTranh(taiD(TO, kep((t - to[0]) / to[1]))), len(t, to[0], 0.12)); return lat(lenTranh(taiD(TO, 1)), [528, 590], len(t, to[0] + to[1], 0.4)) },
      sua(the, ta, vai) {
        const p = the.muc, q = the.meo, m = vai.meo.m, P = this.co(ta), v = khoang(ta, 0.6, 4.3, 0.25); giau(p, 'P'); ngo(vai, the, 'muc', P, v); p.rot += 4 * v; p.tay.T = phaTay(p.tay.T, { c: [-42, -80 + 5 * S(ta * 9)], k: 1, dai: 50 }, khoang(ta, 5.3, 8.4, 0.3))
        q.hien = ta > 4.12 ? 1 : 0; q.dat = 0; const u = kep((ta - GV.nhay) / 0.62), da = xung(ta, GV.nhay - 0.45, GV.nhay + 0.08), X = tron(GV.X, 640, u), Y = tron(GV.Y, 934, u) - 235 * 4 * u * (1 - u) * 0.62; q.dx = (X - m.x) / m.s; q.dy = (Y - m.y) / m.s; q.q += 0.17 * da - 0.13 * xung(ta, GV.nhay, GV.nhay + 0.4) + 0.16 * rung(ta, GV.nhay + 0.62, 18, 6); q.rot += -9 * S(u * PI); if (ta > 4.12) q.hien = tron(1, 1.12, u) * Math.min(1, nay((this.D - 0.12 - ta) / 0.35)); q.dat = kep(u * 4 - 3)
        q.nhinRot = 0; if (ta > 6.3) ngo(vai, the, 'muc', [640, 700], khoang(ta, 5.4, 8.5, 0.2))
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), t1 = tayMem(x, 'muc'), but = x.el(null, 'g'), m = x.vai.muc.m; m.g.after(but); const [x0, y0, x1, y1] = GV.tranh
        return (ta, the, { hien }) => {
          const h = Math.min(1.05, hien), ve = ta < 4.14 ? `<g transform="translate(${GV.X} ${GV.Y}) scale(${GV.s})">${ta > GV.to[0] ? `<clipPath id="${this.ma ??= maId('mv')}"><path d="${MEO}"/></clipPath><g clip-path="url(#${this.ma})">${veDan(TO, (ta - GV.to[0]) / GV.to[1], XAM, 21)}</g>` : ''}${veDan(DUOI, (ta - GV.d[0]) / GV.d[1], XAM, 12)}${veDan(MEO, uV(ta, GV.v), XAM, 5)}</g>` : ''
          const nay1 = 1 + 0.03 * rung(ta, GV.nhay + 0.05, 22, 5), gia = vach(`M${x0 + 74} ${y1 - 10}L${x0 + 26} 902M${x1 - 74} ${y1 - 10}L${x1 - 26} 902`, GO, 21) + vach(`M712 ${y0 - 58}V${y0 + 20}`, GO, 21) + `<g transform="translate(712 400) scale(${r3(nay1)}) translate(-712 -400)">${mien(goc([[x0, y0, 6], [x1, y0, 6], [x1, y1, 6], [x0, y1, 6]]), TRANG)}${ve}</g>` + hop(x0 - 20, y1 - 6, x1 + 20, y1 + 20, 8, GO_DAM)
          // Mèo đi rồi, trên tranh còn mấy vệt sơn vương.
          const vuong = ta > GV.nhay + 0.1 ? cham(620, 596, 7, XAM) + cham(646, 610, 4.5, XAM) + cham(806, 588, 6, XAM) : ''
          viet(g, san(800, hien) + nhom(712, 902, 0, h, `<g transform="translate(-712 -902)">${gia}${vuong}</g>`))
          const P = this.co(ta), a = -34 * RAD, L = 128, N = [P[0] - L * C(a), P[1] - L * S(a)], k = Math.min(nay((ta - 0.1) / 0.36), muot((this.D - 0.05 - ta) / 0.3)); t1(the, [21, -38], N, { g0: 40, g1: -34, w: [21, 14], la: 5, cong: 0.36, k })
          viet(but, k > 0.9 ? nhom(P[0], P[1], -34, 1, vach('M-30 0H-190', M.son === XAM ? GO : '#c98d56', 13) + hop(-52, -10, -26, 10, 2, '#b9c2c4') + mien('M-28-11C-14-15-4-6 2 0C-4 6-14 15-28 11Z', XAM)) + `<g transform="translate(${f(N[0])} ${f(N[1])}) rotate(-34)">${vach('M-6-15Q8 0-6 15', M.muc, 22)}</g>` : '')
          viet(tr, toe(712, 560, (ta - GV.nhay - 0.12) / 0.35, { n: 10, r: 150, d: 90, w: 13, mau: M.nghe }) + (DO_CANH.bui(640, 930, (ta - GV.nhay - 0.6) / 0.5, 1.3)))
        }
      },
    },
  })

  /* ================= 折: gấp theo nét đứt thành máy bay giấy, phóng lượn một vòng ================= */
  const GP = { X: 512, Y: 822, W: 158, t: [1.15, 1.7, 2.35, 3.05, 3.65], d: 0.42, bay: 4.75, het: 7.5 }
  /** Đối xứng qua đường AB. */
  const soi = ([x, y], [a, b], [c, d]) => { const X = c - a, Y = d - b, k = ((x - a) * X + (y - b) * Y) / (X * X + Y * Y); return [2 * (a + k * X) - x, 2 * (b + k * Y) - y] }
  const manh = (P, m) => `<path d="M${P.map((p) => `${f(p[0])} ${f(p[1])}`).join('L')}Z" fill="${m}" stroke="${m}" stroke-width="5" stroke-linejoin="round"/>`
  const G1 = '#fffdf6', G2 = '#dbe3e2', G3 = '#b3c1c4'
  /** Máy bay giấy nhìn chếch, mũi quay về bên phải, dài khoảng 300. canh: cánh xoè 0…1. */
  const mayBay = (canh = 1, mat = 1) => manh([[168, 0], [-138, tron(26, -92, canh)], [-104, 14]], G2) + manh([[168, 0], [-112, 14], [-86, 78]], G3) + manh([[168, 0], [-150, tron(40, 66, canh)], [-92, 6]], G1) + (mat > 0.02 ? cham(70, 14, f(8 * mat), M.muc) + cham(96, 11, f(7 * mat), M.muc) : '')
  Object.assign(CANH, {
    折: {
      lon: 4.95, dat: 744, D: 9.4, vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng -34:1.25 0.9 luoi 3.95 0 4.7 hau 5.2 cuoito 9.1 0', 'maHong 5.2 9.1'] } },
      dien: ['0.6 muc nhin xuong', '4.75 muc mat tron 0.5', '7.6 muc mat vui 1.5', '7.5 muc nhin len'],
      /** Máy bay phóng khỏi tay, lượn một vòng quanh đầu mực rồi đậu lên đỉnh đầu. */
      duong: 'M806 520C960 400 900 118 512 112C170 118 60 300 116 440C170 570 400 560 600 540C860 510 960 330 830 220C740 150 600 150 512 158',
      bayT(t) { const u = kep((t - GP.bay) / (GP.het - GP.bay)); return 0.25 * u + 0.75 * (1 - (1 - u) ** 1.8) },
      /** Hai đầu tay lúc đang gấp. */
      tay(t) {
        const W = GP.W, X = (x, y) => [GP.X + x, GP.Y + y], q = (i) => muot((t - GP.t[i]) / GP.d), nghiT = X(-W - 34, 30), nghiP = X(W + 34, 30)
        const moc = [[[-W, -W], [0, 0], 0], [[W, -W], [0, 0], 1], [[-W, W], [-20, 60], 0], [[W, 20], [-60, 20], 1]]; let T = nghiT, P = nghiP
        moc.forEach(([a, b, s], i) => { const t0 = GP.t[i], k = Math.min(muot((t - t0 + 0.2) / 0.2), 1 - muot((t - t0 - GP.d - 0.02) / 0.16)); if (k > 0) { const A = X(...lat(a, b, q(i))); if (s) P = lat(P, A, k); else T = lat(T, A, k); if (i === 2) P = lat(P, X(...lat([W, W], [20, 60], q(i))), k) } })
        return [T, P]
      },
      sua(the, ta, vai) {
        const p = the.muc, z = khoang(ta, 0.55, 4.05, 0.25), nem = len(ta, 4.05, 0.3); this.z = z; p.dy += this.ha(ta) / vai.muc.m.s; giau(p, 'TP'); p.dat = 0; p.gy = tron(p.gy, 0.95, z); p.q += 0.025 * GP.t.reduce((s, a) => s + xung(ta, a, a + GP.d), 0) * 1; p.rot += -9 * xung(ta, 4.2, 4.85) + 7 * xung(ta, 4.68, 5.1)
        if (ta > GP.bay && ta < GP.het) { const P = taiD(this.duong, this.bayT(ta)), k = khoang(ta, GP.bay, GP.het, 0.2); ngo(vai, the, 'muc', P, k); p.nhinRot = p.gx * 5 * k }
        if (ta > 4.05) { p.tay.T = { c: [-40, -14 - 60 * khoang(ta, 5.1, 8.9, 0.4) + 5 * S(ta * 9) * khoang(ta, 5.1, 8.9, 0.4)], k: 1, dai: 50 }; const tha = len(ta, 4.8, 0.4); p.tay.P = { c: lat(vai.muc.m.vaoRieng(p, this.camBay(ta)), [42, -74 - 5 * S(ta * 9) * (1 - len(ta, 8.6, 0.3))], tha), k: 0.9, dai: 50, nghi: false } }
        p.q += 0.05 * rung(ta, GP.het, 16, 5)
      },
      /** Phóng xong thì bàn và mực cùng lùi xuống, nhường chỗ cho bầu trời. */
      ha: (t) => 96 * len(t, 4.7, 0.7),
      /** Chỗ cầm máy bay trước lúc phóng: nhấc từ bàn lên, kéo lùi, đẩy tới. */
      camBay: (t) => khoa(t, [[4.0, [GP.X + 10, GP.Y - 20]], [4.35, [770, 560]], [4.58, [742, 590]], [4.76, [806, 520]]]),
      giay(t) {
        const W = GP.W, u = GP.t.map((a) => muot((t - a) / GP.d)), dut = (A, B, k = 1) => (k <= 0.02 ? '' : `<path d="M${A.map(f).join(' ')}L${B.map(f).join(' ')}" stroke="#b9a988" stroke-width="5" stroke-dasharray="13 12" fill="none" opacity="${f(k * 100) / 100}"/>`), to = (p) => (p > 0.5 ? G2 : G1)
        if (t < GP.t[2]) { // hai góc trên gập vào giữa
          const g0 = (s, q) => { const A = [s * W, -W], B = soi(A, [0, -W], [s * W, 0]); return manh([[0, -W], [s * W, 0], lat(A, B, q)], to(q)) }
          return manh([[0, -W], [W, 0], [W, W], [-W, W], [-W, 0]], G1) + dut([0, -W], [0, W]) + dut([0, -W], [-W, 0], 1 - u[0]) + dut([0, -W], [W, 0], 1 - u[1]) + (u[0] < 1 ? g0(1, u[1]) + g0(-1, u[0]) + dut([0, -W], [-W, 0], 1 - u[0]) + dut([0, -W], [W, 0], 1 - u[1]) : g0(-1, u[0]) + g0(1, u[1]) + dut([0, -W], [W, 0], 1 - u[1]))
            + dut([0, -W], [-W * 0.45, W], len(t, 2.15, 0.2)) + dut([0, -W], [W * 0.45, W], len(t, 2.15, 0.2))
        }
        const w = W * 0.45, A = [0, -W]
        if (t < GP.t[3]) { const q = u[2], canh = (s) => { const B = [s * w, W]; return manh([A, B, lat([s * W, W], soi([s * W, W], A, B), q), lat([s * W, 0], soi([s * W, 0], A, B), q)], q > 0.5 ? G2 : G1) }; return manh([A, [w, W], [-w, W]], G1) + canh(-1) + canh(1) + dut([0, -W], [0, W]) + (q < 1 ? dut(A, [-w, W], 1 - q) + dut(A, [w, W], 1 - q) : '') }
        // gập đôi theo sống giữa, rồi xoè cánh thành máy bay
        const q = u[3]; if (t < GP.t[4]) return manh([A, [0, W], [-w, W]], G2) + manh([A, [0, W], [w * C(q * PI), W]], q > 0.5 ? G1 : G2)
        return ''
      },
      dung(x) {
        const s = x.el(x.truoc, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m, vet = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          viet(s, ban(652 + this.ha(ta), hien)); let d = '', v = ''; const k = nay((hien - 0.1) / 0.9), nh = GP.t.reduce((q, a, i) => q + (i < 4 ? xung(ta, a, a + GP.d) : 0), 0)
          if (ta < GP.t[4]) d += nhom(GP.X, GP.Y - 8 * nh, 1.5 * S(ta * 24) * nh, k, this.giay(ta))
          else if (ta < GP.bay) { const u = nay((ta - GP.t[4]) / 0.42), P = this.camBay(ta), a = tron(-80, -32, len(ta, 3.65, 0.5)); d += nhom(P[0] + 30, P[1] - 14, a, 0.35 + 0.65 * u, mayBay(u, nay((ta - 4) / 0.2))) + toe(GP.X, GP.Y - 20, (ta - GP.t[4] - 0.1) / 0.32, { n: 10, r: 150, d: 70, w: 11 }) }
          else { const u = this.bayT(ta), P = taiD(this.duong, u), Q = taiD(this.duong, Math.min(1, u + 0.012)), R = taiD(this.duong, Math.max(0, u - 0.012)), a = Math.atan2(Q[1] - R[1], Q[0] - R[0]) / RAD, sauLung = u > 0.5 && u < 0.72, dau = len(ta, GP.het - 0.15, 0.25), lat1 = C(a * RAD) < 0 ? -1 : 1, top = m.raSan(the.muc, [0, -124]); const X = tron(P[0] + 0, top[0] + 4, dau), Y = tron(P[1], top[1] - 40, dau)
            const mb = `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(tron(a, -6 + 3 * S(ta * 3), dau))}) scale(${r3(0.86 * Math.min(1, nay((this.D - 0.12 - ta) / 0.35)))} ${r3(0.86 * lat1 * Math.min(1, nay((this.D - 0.12 - ta) / 0.35)))})">${mayBay()}</g>`; if (!sauLung) d += mb; v = dam(1 - len(ta, GP.het + 0.4, 0.5), duongDut(this.duong, Math.max(0, u - 0.05), { mau: M.trang, w: 9, net: 22, ho: 26 })) + (sauLung ? mb : '') }
          viet(vet, v); if (this.z > 0.02) { const [T, P] = this.tay(ta), vt = m.raSan(the.muc, [-22, -36]), vp = m.raSan(the.muc, [22, -36]); d += tay2(vt, lat(vt, T, this.z), -62, [22, 16]) + tay2(vp, lat(vp, P, this.z), 62, [22, 16]) }
          viet(g, d)
        }
      },
    },
  })

  /* ================= 作: khuông nhạc trống, viết từng nốt, đủ rồi cả hàng mở mắt nhảy múa ================= */
  const KN = { x0: 58, x1: 966, y: 178, h: 42, mau: [M.son, M.nghe, M.ngoc, M.lam, M.hong, M.tia, M.cam], not: [[322, 3], [418, 2], [514, 1], [610, 2.5], [706, 1.5], [802, 0.5], [898, 2]], t0: 1.2, nhip: 0.45 }
  Object.assign(CANH, {
    作: {
      lon: 4.75, dat: 952, D: 9.2, vai: { muc: { ai: 'muctinh', x: 330, them: ['mieng -34:1.25 0.9 ngang 4.5 hau 5 cuoito 8.9 0', 'maHong 5 8.9'] } },
      dien: ['4.45 muc nhin len', '4.5 muc mat tron 0.5', '5.1 muc mat vui 3.6'],
      song: (x, t) => 13 * S(x * 0.012 - t * 5.2) * khoang(t, 4.9, 8.7, 0.4),
      cho: (i) => [KN.not[i][0], KN.y + KN.not[i][1] * KN.h],
      but(t) { const n = 7, i = Math.floor((t - KN.t0) / KN.nhip), P = (j) => this.cho(kep(j, 0, 6)), nghi = [640, 560]; if (t < KN.t0) return [...lat(nghi, P(0), len(t, 0.7, 0.45)), 0]; if (i >= n) { const u = len(t, KN.t0 + n * KN.nhip, 0.45), vung = khoang(t, 5, 8.7, 0.3); return [tron(P(6)[0], nghi[0] + 60 * S(t * 5.2) * vung, u), tron(P(6)[1], nghi[1] - 40 * Math.abs(C(t * 5.2)) * vung, u), 0] }
        const u = (t - KN.t0) / KN.nhip - i, [a, b] = P(i), l = 26; if (u < 0.45) { const q = (u / 0.45) * 2 * PI; return [a + l * 0.6 * S(q), b - l * 0.5 * (1 - C(q)) * 0.5, 1] } if (u < 0.68) return [a + 30, b - 118 * muot((u - 0.45) / 0.23), 1]; const v = muot((u - 0.68) / 0.32), c = P(i + 1); return [...lat([a + 30, b - 118], c, v), 0] },
      sua(the, ta, vai) { const p = the.muc, P = this.but(ta), v = khoang(ta, 0.7, 4.4, 0.25), n = khoang(ta, 5, 8.7, 0.3); giau(p, 'P'); ngo(vai, the, 'muc', P, v); p.rot += 3.5 * ((P[0] - 560) / 340) * v + 5 * S(ta * 5.2) * n; p.q -= 0.045 * Math.abs(S(ta * 5.2)) * n; p.tay.T = phaTay(p.tay.T, { c: [-44 - 5 * S(ta * 5.2), -78 + 8 * C(ta * 5.2)], k: 1, dai: 52 }, n) },
      dung(x) {
        const g = x.el(x.sau, 'g'), t1 = tayMem(x, 'muc'), but = x.el(x.truoc, 'g'), m = x.vai.muc.m
        return (ta, the, { hien }) => {
          const h = kep(hien), w = KN.x0 + (KN.x1 - KN.x0) * h, dg = (y) => { let d = ''; for (let i = 0; i <= 24; i++) { const X = KN.x0 + ((w - KN.x0) * i) / 24; d += `${i ? 'L' : 'M'}${f(X)} ${f(y + this.song(X, ta))}` } return d }; let s = ''
          if (h > 0.01) for (let j = 0; j < 5; j++) s += vach(dg(KN.y + j * KN.h), '#8a7a5e', 5)
          s += nhom(158, KN.y + 2 * KN.h + this.song(158, ta), 0, nay((hien - 0.3) / 0.7), vach('M4 40C-26 40-32 4-2 4C38 4 40 62-4 62C-58 62-58 0-14-38C22-70 26-124 6-124C-18-124-14-70-6-20L10 92C14 124-22 124-22 100', M.muc, 11) + cham(-16, 100, 10, M.muc))
          KN.not.forEach(([X, b], i) => {
            const t0 = KN.t0 + i * KN.nhip, k = nay((ta - t0) / 0.2), c = kep((ta - t0 - 0.2) / 0.12); if (k <= 0.01) return; const mo = nay((ta - 4.45 - i * 0.07) / 0.25), mua = khoang(ta, 5, 8.7, 0.3), pha = ta * 5.2 * 2 + i * 0.9, ny = 34 * Math.abs(S(pha / 2 + i)) * mua + 30 * xung(ta, 4.45 + i * 0.07, 4.8 + i * 0.07), nh = 13 * S(pha / 2) * mua, z = kep(1.03 - len(ta, this.D - 0.5, 0.3)), mau = `color-mix(in srgb, ${KN.mau[i]} ${Math.round(len(ta, 4.45 + i * 0.07, 0.3) * 100)}%, ${M.muc})`
            const moc = i % 2 ? mien(`M28-124C34-96 70-92 62-52C56-74 42-82 28-88Z`, mau) : '', q = (s) => `<g transform="translate(${s * 13} -1)">${xung(ta, 6 + i * 0.13, 6.16 + i * 0.13) > 0 || (ta > 7.2 && ta < 8.3) ? vach('M-7 2Q0-8 7 2', M.trang, 4.5) : cham(0, 0, 7, M.trang) + cham(1, -1, 3.4, M.muc)}</g>`
            const chan = mo > 0.02 && mua > 0.02 ? vach(`M-12 20L${f(-16 - 8 * S(pha))} ${f(20 + 24 * mua)}M10 20L${f(16 - 8 * S(pha))} ${f(20 + 24 * mua)}`, mau, 7) : ''
            s += nhom(X, KN.y + b * KN.h + this.song(X, ta) - ny, nh, k * z, chan + (c > 0 ? vach(`M31-4V${f(-4 - 120 * c)}`, mau, 9) + (c >= 1 ? moc : '') : '') + `<g transform="rotate(-14)">${E(0, 0, 38, 29, mau)}</g>` + (mo > 0.02 ? `<g transform="scale(1 ${r3(mo)})">${q(-1) + q(1)}</g>` : ''))
          })
          viet(g, s)
          const P = this.but(ta), L = 96, a = 62, N = [P[0] + L * C(a * RAD), P[1] + L * S(a * RAD)], k = Math.min(nay((ta - 0.1) / 0.36), muot((this.D - 0.05 - ta) / 0.3)); t1(the, [21, -38], N, { g0: 8, g1: tron(-118, -62, kep((N[0] - 360) / 420)), w: [21, 13], la: 5, cong: 0.44, k })
          viet(but, k > 0.9 ? nhom(P[0], P[1], a - 90, 1, vach('M0 26V96', '#b59f74', 8) + vach('M0 0V34', M.muc, 8) + mien('M0 70C-34 84-48 140-30 214C-18 236 6 244 14 262C20 226 44 200 40 150C38 110 22 82 0 70Z', TRANG, vienGiay(5)) + vach('M2 84C-2 130 4 190 12 246M0 120L-28 140M4 160L-26 186M2 130L32 136M8 176L36 172', '#d8ccb2', 4)) + `<g transform="translate(${f(N[0])} ${f(N[1])}) rotate(${a})">${vach('M-4-15Q8 0-4 15', M.muc, 20)}</g>` : '')
        }
      },
    },
  })
}
