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
  const GP = { X: 512, Y: 766, W: 215, t: [1.15, 1.97, 2.79, 3.61, 4.43], d: 0.42, bay: 5.65, het: 8.3 }
  /** Đối xứng qua đường AB. */
  const soi = ([x, y], [a, b], [c, d]) => { const X = c - a, Y = d - b, k = ((x - a) * X + (y - b) * Y) / (X * X + Y * Y); return [2 * (a + k * X) - x, 2 * (b + k * Y) - y] }
  const manh = (P, m) => `<path d="M${P.map((p) => `${f(p[0])} ${f(p[1])}`).join('L')}Z" fill="${m}" stroke="${m}" stroke-width="5" stroke-linejoin="round"/>`
  const G1 = '#fffdf6', G2 = '#dbe3e2', G3 = '#b3c1c4'
  /** Máy bay giấy nhìn chếch, mũi quay về bên phải, dài khoảng 300. canh: cánh xoè 0…1. */
  const mayBay = (canh = 1, mat = 1) => manh([[168, 0], [-138, tron(26, -92, canh)], [-104, 14]], G2) + manh([[168, 0], [-112, 14], [-86, 78]], G3) + manh([[168, 0], [-150, tron(40, 66, canh)], [-92, 6]], G1) + (mat > 0.02 ? cham(70, 14, f(8 * mat), M.muc) + cham(96, 11, f(7 * mat), M.muc) : '')
  Object.assign(CANH, {
    折: {
      lon: 4.95, dat: 700, D: 10.4, vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng -34:1.25 0.9 luoi 4.85 0 5.6 hau 6.1 cuoito 10.1 0', 'maHong 6.1 10.1'] } },
      dien: ['0.6 muc nhin xuong', '5.65 muc mat tron 0.5', '8.4 muc mat vui 1.6', '8.3 muc nhin len'],
      /** Máy bay phóng khỏi tay, lượn một vòng quanh đầu mực rồi đậu lên đỉnh đầu. */
      duong: 'M780 500C880 400 850 165 512 165C230 165 150 320 190 460C230 590 400 600 600 565C810 520 840 370 760 280C700 215 600 210 512 210',
      bayT(t) { const u = kep((t - GP.bay) / (GP.het - GP.bay)); return 0.25 * u + 0.75 * (1 - (1 - u) ** 1.8) },
      /** Hai đầu tay lúc đang gấp. */
      tay(t) {
        const W = GP.W, X = (x, y) => [GP.X + x, GP.Y + y], hep = muot((t - GP.t[2] - 0.2) / 0.4), doi1 = muot((t - GP.t[3] - 0.2) / 0.4); let T = X(tron(-W - 12, -W * 0.45 - 8, hep), tron(30, 130, hep)), P = X(tron(tron(W + 12, W * 0.45 + 8, hep), 14, doi1), tron(30, 130, hep))
        // Tay đẩy mép giấy qua nửa nếp rồi buông về mép ngoài, để thấy rõ nếp gấp.
        const day = (N, i, a, b) => { const t0 = GP.t[i], k = Math.min(muot((t - t0 + 0.2) / 0.2), 1 - muot((t - t0 - 0.24) / 0.2)); return k > 0 ? lat(N, X(...lat(a, b, Math.min(0.5, muot((t - t0) / GP.d)))), k) : N }
        T = day(day(T, 0, [-W, -W], [0, 0]), 2, [-W, W * 0.8], [-40, 90]); P = day(day(day(P, 1, [W, -W], [0, 0]), 2, [W, W * 0.8], [40, 90]), 3, [W * 0.4, 130], [-W * 0.4, 130])
        return [T, P]
      },
      sua(the, ta, vai) {
        const p = the.muc, z = khoang(ta, 0.55, 4.95, 0.25); this.z = z; p.dy += this.ha(ta) / vai.muc.m.s; giau(p, 'TP'); p.dat = 0; p.gy = tron(p.gy, 0.95, z); p.q += 0.025 * GP.t.reduce((s, a) => s + xung(ta, a, a + GP.d), 0) * 1; p.rot += -9 * xung(ta, 5.1, 5.75) + 7 * xung(ta, 5.58, 6)
        if (ta > GP.bay && ta < GP.het) { const P = taiD(this.duong, this.bayT(ta)), k = khoang(ta, GP.bay, GP.het, 0.2); ngo(vai, the, 'muc', P, k); p.nhinRot = p.gx * 5 * k }
        if (ta > 4.95) { p.tay.T = { c: [-40, -14 - 60 * khoang(ta, 6, 9.9, 0.4) + 5 * S(ta * 9) * khoang(ta, 6, 9.9, 0.4)], k: 1, dai: 50 }; const tha = len(ta, 5.7, 0.4); p.tay.P = { c: lat(vai.muc.m.vaoRieng(p, this.camBay(ta)), [42, -74 - 5 * S(ta * 9) * (1 - len(ta, 9.6, 0.3))], tha), k: 0.9, dai: 50, nghi: false } }
        p.q += 0.05 * rung(ta, GP.het, 16, 5)
      },
      /** Phóng xong thì bàn và mực cùng lùi xuống, nhường chỗ cho bầu trời. */
      ha: (t) => 130 * len(t, 5.6, 0.7),
      /** Chỗ cầm máy bay trước lúc phóng: nhấc từ bàn lên, kéo lùi, đẩy tới. */
      camBay: (t) => khoa(t, [[4.85, [GP.X + 10, GP.Y - 20]], [5.25, [750, 540]], [5.48, [722, 570]], [5.66, [780, 500]]]),
      giay(t) {
        const W = GP.W, u = GP.t.map((a) => muot((t - a) / GP.d)), dut = (A, B, k = 1) => (k <= 0.02 ? '' : `<path d="M${A.map(f).join(' ')}L${B.map(f).join(' ')}" stroke="#b9a988" stroke-width="5" stroke-dasharray="13 12" fill="none" opacity="${f(k * 100) / 100}"/>`), to = (p) => (p > 0.5 ? G2 : G1)
        if (t < GP.t[2]) { // hai góc trên gập vào giữa
          const g0 = (s, q) => { const A = [s * W, -W], B = soi(A, [0, -W], [s * W, 0]); return manh([[0, -W], [s * W, 0], lat(A, B, q)], to(q)) }
          return manh([[0, -W], [W, 0], [W, W], [-W, W], [-W, 0]], G1) + dut([0, -W], [0, W]) + dut([0, -W], [-W, 0], 1 - u[0]) + dut([0, -W], [W, 0], 1 - u[1]) + (u[0] < 1 ? g0(1, u[1]) + g0(-1, u[0]) + dut([0, -W], [-W, 0], 1 - u[0]) + dut([0, -W], [W, 0], 1 - u[1]) : g0(-1, u[0]) + g0(1, u[1]) + dut([0, -W], [W, 0], 1 - u[1]))
            + dut([0, -W], [-W * 0.45, W], len(t, 2.45, 0.2)) + dut([0, -W], [W * 0.45, W], len(t, 2.45, 0.2))
        }
        const w = W * 0.45, A = [0, -W]
        if (t < GP.t[3]) { const q = u[2], canh = (s) => { const B = [s * w, W]; return manh([A, B, lat([s * W, W], soi([s * W, W], A, B), q).map((v, j) => (j ? Math.min(v, W) : v)), lat([s * W, 0], soi([s * W, 0], A, B), q)], q > 0.5 ? G2 : G1) }; return manh([A, [w, W], [-w, W]], G1) + canh(-1) + canh(1) + dut([0, -W], [0, W]) + (q < 1 ? dut(A, [-w, W], 1 - q) + dut(A, [w, W], 1 - q) : '') }
        // gập đôi theo sống giữa, rồi xoè cánh thành máy bay
        const q = u[3]; if (t < GP.t[4]) return manh([A, [0, W], [-w, W]], G2) + manh([A, [0, W], [w * C(q * PI), W]], q > 0.5 ? G1 : G2)
        return ''
      },
      dung(x) {
        const s = x.el(x.truoc, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m, vet = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          viet(s, ban(640 + this.ha(ta), hien)); let d = '', v = ''; const k = nay((hien - 0.1) / 0.9), nh = GP.t.reduce((q, a, i) => q + (i < 4 ? xung(ta, a, a + GP.d) : 0), 0)
          if (ta < GP.t[4]) d += nhom(GP.X, GP.Y - 8 * nh, 1.5 * S(ta * 24) * nh, k, this.giay(ta))
          else if (ta < GP.bay) { const u = nay((ta - GP.t[4]) / 0.42), P = this.camBay(ta), a = tron(-80, -32, len(ta, 4.5, 0.6)); d += nhom(P[0] + 36, P[1] - 16, a, 0.4 + 0.72 * u, mayBay(u, nay((ta - 4.85) / 0.2))) + toe(GP.X, GP.Y - 20, (ta - GP.t[4] - 0.1) / 0.32, { n: 10, r: 150, d: 70, w: 11 }) }
          else { const u = this.bayT(ta), P = taiD(this.duong, u), Q = taiD(this.duong, Math.min(1, u + 0.012)), R = taiD(this.duong, Math.max(0, u - 0.012)), a = Math.atan2(Q[1] - R[1], Q[0] - R[0]) / RAD, sauLung = u > 0.5 && u < 0.72, dau = len(ta, GP.het - 0.15, 0.25), lat1 = C(a * RAD) < 0 ? -1 : 1, top = m.raSan(the.muc, [0, -124]); const X = tron(P[0] + 0, top[0] + 4, dau), Y = tron(P[1], top[1] - 48, dau)
            const mb = `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(tron(a, -6 + 3 * S(ta * 3), dau))}) scale(${r3(1.12 * Math.min(1, nay((this.D - 0.12 - ta) / 0.35)))} ${r3(1.12 * lat1 * Math.min(1, nay((this.D - 0.12 - ta) / 0.35)))})">${mayBay()}</g>`; if (!sauLung) d += mb; v = dam(1 - len(ta, GP.het + 0.4, 0.5), duongDut(this.duong, Math.max(0, u - 0.05), { mau: M.trang, w: 9, net: 22, ho: 26 })) + (sauLung ? mb : '') }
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
          const P = this.but(ta), L = 96, a = tron(62, 98, kep((P[0] - 660) / 230)), N = [P[0] + L * C(a * RAD), P[1] + L * S(a * RAD)], k = Math.min(nay((ta - 0.1) / 0.36), muot((this.D - 0.05 - ta) / 0.3)); t1(the, [21, -38], N, { g0: 8, g1: tron(-118, -62, kep((N[0] - 360) / 420)), w: [21, 13], la: 5, cong: 0.44, k })
          viet(but, k > 0.9 ? nhom(P[0], P[1], a - 90, 1, vach('M0 26V96', '#b59f74', 8) + vach('M0 0V34', M.muc, 8) + mien('M0 70C-34 84-48 140-30 214C-18 236 6 244 14 262C20 226 44 200 40 150C38 110 22 82 0 70Z', TRANG, vienGiay(5)) + vach('M2 84C-2 130 4 190 12 246M0 120L-28 140M4 160L-26 186M2 130L32 136M8 176L36 172', '#d8ccb2', 4)) + `<g transform="translate(${f(N[0])} ${f(N[1])}) rotate(${a})">${vach('M-4-15Q8 0-4 15', M.muc, 20)}</g>` : '')
        }
      },
    },
  })
  /* ---------- 描: đồ theo ngôi sao nét đứt ---------- */
  const SAO5 = Array.from({ length: 10 }, (_, i) => { const a = -PI / 2 + (i * PI) / 5, r = i % 2 ? 158 : 350; return [448 + C(a) * r, 548 + S(a) * r] }), SAO_D = 'M' + SAO5.map((p) => p.map(f).join(' ')).join('L') + 'L' + SAO5[0].map(f).join(' '), uSao = (t) => { const v = kep((t - 1.2) / 3.7) * 10, i = Math.min(9, Math.floor(v)), w = v - i; return (i + 0.5 * w + 0.5 * muot(w)) / 10 }
  /* ---------- 签: chữ ký ngoằn ngoèo rồi gạch chân ---------- */
  const KY = ['M178 676C196 540 262 424 296 446C330 474 246 640 226 712C216 744 250 716 282 660C312 608 342 602 342 642C342 696 380 684 404 632C424 592 446 604 440 644C436 690 474 680 496 616C528 510 572 398 602 424C628 452 546 616 546 676C546 716 586 694 616 642C646 594 668 604 660 646C654 690 706 668 786 584', 'M806 706C640 682 400 696 212 742C176 754 196 776 250 762C420 728 620 726 822 742'], K1 = [1.2, 2.3], K2 = [3.75, 0.85]
  Object.assign(CANH, {
    描: canBut({
      D: 8.4, dien: ['0.5 but nhin xuong', '5.3 but nhin trai', '5.6 but mat vui 2.4'],
      ngoi(t) { const P = taiD(SAO_D, uSao(t)), G = 36 + 5 * S(t * 4.4), v = len(t, 0.55, 0.6), r = len(t, 5, 0.6); return [tron(tron(560, P[0], v), 880, r), tron(tron(760, P[1], v), 742, r), 40 * S(v * PI) + 40 * S(r * PI), tron(tron(0, G, v), 3, r) + 5 * S((t - 5.7) * 7) * khoang(t, 5.7, 7.2, 0.3)] },
      giay(t) {
        const u = uSao(t), k = 1 + 0.05 * rung(t, 5.15, 15, 5), mo = nay((t - 5.35) / 0.25), vui = t > 6.2 && t < 7.7, m = (x) => (vui ? vach(`M${x - 24} 566Q${x} 528 ${x + 24} 566`, M.muc, 13) : cham(x, 556, f(15 * mo), M.muc))
        return `<g transform="rotate(-1.5 512 512)">${giayTo(72, 74, 884, 960, 84)}</g>` + `<g transform="translate(448 548) scale(${r3(k)}) translate(-448 -548)">${u < 1 ? `<path d="${SAO_D}" fill="none" stroke="#a99c84" stroke-width="10" stroke-linecap="round" stroke-dasharray="20 25"/>` : ''}${veDan(SAO_D, u, M.muc, 23)}${mo > 0.02 ? m(396) + m(500) : ''}</g>`
      },
    }),
    签: canBut({
      D: 8.2, dien: ['0.5 but nhin xuong', '5 but nhin trai', '5.3 but mat vui 2.2'],
      ngoi(t) {
        const G = 36 + 7 * S(t * 9), [a, da] = K1, [b, db] = K2, A = taiD(KY[0], (t - a) / da), B = taiD(KY[1], uV(t, K2))
        if (t < a) { const v = len(t, 0.55, 0.6); return [tron(560, A[0], v), tron(760, A[1], v), 40 * S(v * PI), G * v] } if (t < a + da) return [...A, 0, G]
        if (t < b) { const v = len(t, a + da, b - a - da); return [...lat(A, B, v), 56 * S(v * PI), G] } if (t < b + db) return [...B, 0, G]
        const r = len(t, b + db + 0.05, 0.6); return [tron(B[0], 878, r), tron(B[1], 700, r), 60 * S(r * PI), tron(G, 3, r) + 5 * S((t - 5.4) * 7) * khoang(t, 5.4, 6.9, 0.3)]
      },
      giay(t) {
        const dong = [[150, 420], [222, 660], [282, 690], [342, 600]].map(([y, w], i) => vach(`M140 ${y}H${140 + w}`, i ? '#d8cdb6' : '#b9ad95', i ? 15 : 24)).join('')
        return `<g transform="rotate(-1 512 512)">${giayTo(56, 40, 906, 1080, 84)}${dong}${vach('M150 792H820', '#8f8573', 6)}</g>` + veDan(KY[0], (t - K1[0]) / K1[1], M.cham, 17) + veDan(KY[1], uV(t, K2), M.cham, 15)
      },
    }),
  })

  /* ================= 抄: mắt liếc vở trái, bút viết vở phải, giống cả vết mực ================= */
  const CHEP = { chu: ['大', '山', '日', '月', '水', '火'], t0: 1.2, nhip: 0.6, o: (i, ben) => [(ben ? 575 : 65) + 76 + (i % 3) * 115, 728 + Math.floor(i / 3) * 122], vet: 4.95 }
  const vetMuc = (x, y, k) => nhom(x, y, 0, k, mien(outline([[0, -21], [17, -19], [18, -4], [31, 6], [17, 15], [6, 29], [-7, 17], [-25, 17], [-19, 0], [-24, -15]]), M.muc) + cham(36, -16, 5, M.muc) + cham(-32, 28, 4, M.muc))
  Object.assign(CANH, {
    抄: {
      lon: 4.95, dat: 716, D: 8.8, vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng -34:1.25 0.9 ngang 5 hau 5.7 cuoito 8.5 0', 'maHong 5.8 8.5'] } },
      dien: ['5 muc mat tron 0.6', '6.5 muc nhin ta', '6.6 muc mat vui 1.7'],
      /** Đang chép chữ thứ mấy (i), viết tới đâu (v), đầu bút ở đâu (P). */
      but(t) {
        const n = 6, r = (t - CHEP.t0) / CHEP.nhip, i = kep(Math.floor(r), 0, n - 1), u = r - i, v = kep((u - 0.12) / 0.66), [a, b] = CHEP.o(i, 1), P = [a - 28 + 56 * (0.5 - 0.5 * C(v * PI * 5)), b - 42 + 84 * v]
        if (r < 0) return { i: 0, v: 0, P: lat([900, 640], P, len(t, 0.6, 0.5)) }; if (r >= n) return { i: n, v: 1, P: lat(lat(P, [934, 782], len(t, 4.8, 0.2)), [880, 690], len(t, 5.25, 0.4)) }
        const c = CHEP.o(Math.min(i + 1, n - 1), 1); return { i, v, P: u > 0.78 && i < n - 1 ? lat(P, [c[0] - 28, c[1] - 42], muot((u - 0.78) / 0.22)) : P }
      },
      sua(the, ta, vai) {
        const p = the.muc, B = this.but(ta), z = khoang(ta, 0.85, 5, 0.2); giau(p); p.dat = 0; ngo(vai, the, 'muc', CHEP.o(Math.min(B.i, 5), 0), z, 1.15); p.rot -= 4 * z; p.q += 0.012 * S(ta * 21) * z
        if (ta > 5.3) ngo(vai, the, 'muc', ta < 5.75 ? [240, 860] : [800, 860], khoang(ta, 5.3, 6.4, 0.15), 1.1)
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'), m = x.vai.muc.m, ma = maId('ch')
        const vo = (x0, mau) => hop(x0 - 14, 646, x0 + 398, 962, 12, mau) + hop(x0, 656, x0 + 384, 950, 5, TRANG) + [780, 902].map((y) => vach(`M${x0 + 20} ${y}H${x0 + 364}`, '#d3dfe6', 4)).join('') + vach(`M${x0 + 4} 668V940`, MEP, 6)
        return (ta, the, { hien }) => {
          const B = this.but(ta), h = Math.min(1.03, hien); let q = '', s = ban(610, hien) + nhom(272, 970, 0, h, `<g transform="translate(-272 -970)">${vo(65, M.cham)}${CHEP.chu.map((c, i) => { const [X, Y] = CHEP.o(i, 0); return chuHan(c, { x: X, y: Y, lon: 94 }) }).join('')}${vetMuc(424, 789, 0.8)}</g>`)
          CHEP.chu.forEach((c, i) => { const v = i < B.i ? 1 : i > B.i ? 0 : B.v; if (v <= 0.01) return; const [X, Y] = CHEP.o(i, 1), id = ma + i, ch = chuHan(c, { x: X, y: Y, lon: 94 }); q += v < 1 ? `<clipPath id="${id}"><rect x="${X - 60}" y="${Y - 60}" width="120" height="${f(18 + 100 * v)}"/></clipPath><g clip-path="url(#${id})">${ch}</g>` : ch })
          s += nhom(782, 970, 0, h, `<g transform="translate(-782 -970)">${vo(575, M.ngoc)}${q}${vetMuc(934, 789, 0.8 * nay((ta - CHEP.vet) / 0.25))}</g>`)
          const k = len(ta, 0.4, 0.4) * (1 - len(ta, this.D - 0.45, 0.35)), vt = m.raSan(the.muc, [-22, -36]), vp = m.raSan(the.muc, [22, -36]), T0 = CHEP.o(Math.min(B.i, 5), 0), T = lat([T0[0] - 8, T0[1] + 66], [150, 690], len(ta, 5.1, 0.4)), g1 = 24, C0 = [B.P[0] + 74 * S(g1 * RAD), B.P[1] - 74 * C(g1 * RAD)]
          if (k > 0.02) s += tay2(vt, lat(vt, T, k), -40, [21, 13]) + tay2(vp, lat(vp, C0, k), 52, [21, 15]) + nhom(B.P[0], B.P[1], g1, k, mien('M0 0L-9-26H9Z', '#f0d3a4') + mien('M0 0L-3.500-10H3.500Z', M.muc) + mien('M-10-26H10V-148H-10Z', M.nghe) + mien('M-10-148H10V-164Q0-172-10-164Z', M.hong) + vach('M-17-70Q0-62 17-80', GIAY, 33) + vach('M-17-70Q0-62 17-80', M.muc, 22))
          viet(g, s)
        }
      },
    },
  })

  /* ================= 印: máy in xè xè nhả từng tờ có con mực giống hệt nhau, tờ cuối in lệch ================= */
  NHAN_VAT.mayinto = { ...NHAN_VAT.mayin, ten: 'Máy in nhả giấy', mon: (k, o) => NHAN_VAT.mayin.mon(k, o).filter((_, i) => i !== 3) }
  const IN = { t: [1.15, 2.25, 3.35, 4.45], d: 0.7, x: [148, 391, 634, 877], y: 810, khe: 404 }, HINH_MUC = mantle({ seed: 7 })
  const toIn = (lech, mo) => hop(-98, -122, 98, 122, 4, TRANG, `stroke="${GIAY}" stroke-width="6" paint-order="stroke"`) + `<g transform="translate(${lech ? 20 : 0} ${lech ? 74 : 82}) rotate(${lech ? 19 : 0}) scale(1.32)">${[-17, -8.5, 0, 8.5, 17].map((x) => vach(`M${x}-28L${f(x * 1.3)}-5`, M.muc, 9)).join('')}${vach('M-21-38Q-42-34-38-14M21-38Q42-34 38-14', M.muc, 8)}${mien(HINH_MUC, M.muc)}${lech && mo ? vach('M-18-57L-9-52L-18-47M18-57L9-52L18-47M-8-34Q-4-39 0-34T8-34', M.trang, 3.4) : cham(-13, -52, 4.2, M.trang) + cham(13, -52, 4.2, M.trang)}</g>`
  Object.assign(CANH, {
    印: {
      lon: 3.75, dat: 486, D: 8.4, vai: { may: { ai: 'mayinto', x: 512 } },
      dien: ['0.7 may nhin xuong', ...IN.t.map((t) => `${t + 0.05} may mat chat 0.55`), ...IN.t.map((t, i) => `${t + 0.8} may nhin ${i < 2 ? 'trai' : 'phai'}`), '5.5 may mat tron 0.9', '6.6 may nhin ta', '6.7 may mat vui 1.2'],
      sua(the, ta) { const p = the.may; p.nhinRot = 0; p.dat = 0; for (const t of IN.t) { const k = khoang(ta, t - 0.1, t + IN.d, 0.08); p.dx += S(ta * 66) * 1.1 * k; p.dy += S(ta * 83) * 0.6 * k; p.rot += S(ta * 41) * 0.7 * k; p.q += 0.05 * xung(ta, t - 0.25, t) - 0.05 * rung(ta, t + IN.d + 0.05, 20, 8) } },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), id = maId('in')
        return (ta, the, { hien }) => {
          viet(s, nhom(512, 486, 0, Math.min(1.03, hien), hop(-420, -4, 420, 24, 8, GO) + hop(-420, 14, 420, 24, 4, GO_DAM))); let d = `<clipPath id="${id}"><path d="M0 ${IN.khe}H1024V1100H0Z"/></clipPath>`
          IN.t.forEach((t0, i) => {
            if (ta < t0) return; const r = kep((ta - t0) / IN.d) * 6, u = Math.min(1, (Math.floor(r) + muot((r % 1) * 1.7)) / 6), w = kep((ta - t0 - IN.d - 0.08) / 0.5), e = muot(w), X = tron(512, IN.x[i], e), Y = tron(IN.khe - 122 + 236 * u, IN.y, e) - 60 * S(w * PI), z = Math.min(1, nay((this.D - 0.12 - i * 0.05 - ta) / 0.35))
            const T = nhom(X, Y, (i % 2 ? -1 : 1) * 14 * S(w * PI) + (i === 3 ? 2.5 * S(ta * 30) * khoang(ta, 5.75, 6.7, 0.15) : 0) + (w >= 1 ? 3 * rung(ta, t0 + IN.d + 0.58, 18, 7) : 0), z, toIn(i === 3, ta > 5.7)); d += w > 0 ? T : `<g clip-path="url(#${id})">${T}</g>`
          })
          viet(g, d)
        }
      },
    },
  })

  /* ================= 糊: phết hồ lên khung tre, áp giấy, miết, con diều mở mắt ================= */
  const DI = { X: 694, Y: 590, ph: [1.2, 1.75], dan: 3.15, miet: [4.05, 0.95], mo: 5.2 }, DI_D = 'M0-330L232-50L0 288L-232-50L0-330', TRE = '#c79a4b', TRE_DAM = '#9f7430'
  Object.assign(CANH, {
    糊: {
      lon: 5.1, dat: 892, D: 9, vai: { muc: { ai: 'muctinh', x: 224, them: ['mieng -34:1.25 0.8 luoi 4.95 0 5.2 ha 6 cuoito 8.7 0', 'maHong 6 8.7'] } },
      dien: ['5.2 muc mat tron 0.7', '6.1 muc mat vui 2.2'],
      /** Đầu chổi hoặc đầu tay: chấm hồ, phết theo khung, áp giấy, miết qua lại, rồi giữ dây. */
      tay(t) { const { X, Y, ph, miet } = DI, A = (u) => { const [a, b] = taiD(DI_D, u); return [X + a, Y + b] }, bat = [434, 806], cam = [X - 190, Y + 60], het = [X, Y + 160]; if (t < 0.85) return lat([430, 640], bat, len(t, 0.4, 0.4)); if (t < ph[0]) return lat(bat, A(0), len(t, 0.9, 0.3)); if (t < ph[0] + ph[1]) return A(uV(t, ph)); if (t < miet[0]) return lat(lat(A(1), cam, len(t, ph[0] + ph[1], 0.3)), [X, Y - 170], len(t, 3.7, 0.33)); if (t < miet[0] + miet[1]) { const u = (t - miet[0]) / miet[1]; return [X + 150 * S(u * PI * 3) * (1 - 0.3 * u), Y - 170 + 330 * u] } return lat(het, [470, 610], len(t, miet[0] + miet[1], 0.35)) },
      sua(the, ta, vai) { const p = the.muc, v = khoang(ta, 0.5, 5.1, 0.2); giau(p, 'P'); ngo(vai, the, 'muc', ta > 5.1 ? [DI.X, 460] : this.tay(ta), khoang(ta, 0.5, 8.7, 0.2)); p.rot += 4 * v; p.tay.T = phaTay(p.tay.T, { c: [-42, -80 + 5 * S(ta * 9)], k: 1, dai: 50 }, khoang(ta, 6, 8.5, 0.3)) },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.sau, 'g'), t1 = tayMem(x, 'muc'), tr = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const { X, Y, ph, dan, miet, mo } = DI, h = Math.min(1.04, hien), bay = len(ta, mo + 0.35, 0.8) * (1 - len(ta, this.D - 0.5, 0.3)), u = uV(ta, ph), dn = kep((ta - dan) / 0.5), da = nay(dn), nhan = 1 - kep((ta - miet[0]) / miet[1])
          viet(s, san(800, hien) + nhom(436, 884, 0, h, E(0, 2, 74, 11, 'var(--bong)') + mien('M-68-62H68C66-22 44 0 26 0H-26C-44 0-66-22-68-62Z', M.lam) + E(0, -62, 68, 15, '#8fb6cf') + E(0, -61, 58, 11, TRANG)))
          let d = ''
          if (bay > 0.02) { const n = [0, 1, 2, 3, 4, 5].map((i) => [15 * S(ta * 4 - i * 0.9) * bay * (i / 3), 290 + i * 34 * bay]); d += vach('M' + n.map((p) => p.map(f).join(' ')).join('L'), TRE_DAM, 6) + [1, 3, 5].map((i, j) => mien(`M${f(n[i][0])} ${f(n[i][1])}l-30-15v30ZM${f(n[i][0])} ${f(n[i][1])}l30-15v30Z`, [M.son, M.ngoc, M.lam][j], vienGiay(5))).join('') }
          d += vach(DI_D + 'Z', TRE_DAM, 12) + vach('M0-330V288M-232-50Q0-104 232-50', TRE, 17) + cham(0, -77, 15, TRE_DAM)
          if (ta < dan + 0.5) d += veDan(DI_D, u, TRANG, 25) + [0.1, 0.22, 0.36, 0.47, 0.6, 0.73, 0.88].map((q, i) => (u > q ? E(taiD(DI_D, q)[0], taiD(DI_D, q)[1] + 13 + 9 * len(ta, ph[0] + q * ph[1], 0.8), 7, 10 + (i % 3) * 3, TRANG) : '')).join('')
          if (ta > dan - 0.35) { // giấy bay vào, áp lên khung, còn nhăn rồi phẳng dần theo tay miết
            const vao = len(ta, dan - 0.35, 0.3), q = 9 * nhan
            d += `<g transform="translate(${f(208 * (1 - da))} ${f(170 * (1 - da) - 40 * S(dn * PI))}) rotate(${f(24 * (1 - da))}) scale(${r3(vao * tron(0.9, 1, da))})">${mien(goc([[0, -346, 6], [q + 118, -196 + q, 30], [246, -50, 8], [122 - q, 118, 30], [0, 304, 8], [-122 + q, 116, 30], [-246, -50, 8], [-120, -196 + 2 * q, 30]]), M.nghe) + mien('M0-346L246-50H0ZM0-50L-246-50L0 304Z', '#e9b957')}${dam(nhan, vach('M-150-90q40-34 76-8t70-14M40-190q22 30 58 26M20 40q40-26 84 6M-90 60q34 30 70 4M-60-210q24 22 48 4M-30 170q30-18 56 2', '#b77f22', 8))}</g>`
          }
          const mat = nay((ta - mo) / 0.28), vui = ta > 6.6 && ta < 8.2
          if (mat > 0.02) d += `<g transform="translate(0 -62) scale(1 ${r3(mat * (1 - 0.9 * xung(ta, 5.95, 6.12)))})">${[-74, 74].map((a) => (vui ? vach(`M${a - 32} 12Q${a} -34 ${a + 32} 12`, M.muc, 15) : cham(a, 0, 34, M.trang) + cham(f(a - 9 * khoang(ta, 5.5, 6.6, 0.2)), 4, 17, M.muc))).join('')}</g>` + (ta > 6 ? vach('M-26-36Q0-10 26-36', M.muc, 11) : '')
          const kx = X + 14 * S(ta * 1.7) * bay, ky = Y - 118 * bay - 10 * S(ta * 2.6) * bay; viet(g, nhom(kx, ky, tron(3, 7 * S(ta * 2.1), bay) + 3 * rung(ta, dan + 0.4, 18, 6), h, d))
          const P = this.tay(ta), bo = len(ta, dan - 0.2, 0.15), N = lat([P[0] - 96, P[1] - 44], P, bo), k = Math.min(nay((ta - 0.1) / 0.36), muot((this.D - 0.05 - ta) / 0.3)); t1(the, [21, -38], N, { g0: 20, g1: tron(20, -10, bo), w: [21, 15], la: 7, cong: 0.36, k })
          let o = ''; if (bo < 0.5 && k > 0.9) o += nhom(P[0], P[1], 24, 1, vach('M-62 0H-168', '#c98d56', 15) + hop(-66, -19, -44, 19, 4, GO_DAM) + mien('M-46-19C-20-17-4-9 4 0C-4 9-20 17-46 19Z', TRANG, vienGiay(6))) + `<g transform="translate(${f(N[0])} ${f(N[1])}) rotate(24)">${vach('M-6-15Q8 0-6 15', M.muc, 23)}</g>`
          if (bay > 0.02) o += vach(`M${f(N[0])} ${f(N[1])}Q${f((N[0] + kx) / 2 - 50)} ${f((N[1] + ky) / 2 + 120)} ${f(kx - 100)} ${f(ky + 135)}`, '#8f8573', 5, `stroke-dasharray="${f(500 * bay)} 9999"`)
          viet(tr, o + toe(X, Y - 30, (ta - dan - 0.3) / 0.35, { n: 12, r: 260, d: 80, w: 12 }))
        }
      },
    },
  })

  /* ================= 抽: rút khăn giấy, tờ sau lại trồi lên ngơ ngác ================= */
  const HK = { X: 664, Y: 892, W: 196, H: 214, t: [1.2, 2.95, 4.7] }, KHE_Y = HK.Y - HK.H
  /** Tờ khăn: gốc ở mép dưới, cao h, nửa rộng w. mat: mắt ngơ ngác mở tới đâu. */
  const khanGiay = (h, w, lac, mat, nham = 0) => mien(outline([[-w * 0.62, 0, 0.5], [-w * 0.8, -h * 0.42], [-w * 1.02 + lac, -h * 0.86, 0.4], [-w * 0.42 + lac, -h * 0.8, 0.6], [lac * 1.2, -h * 1.02, 0.4], [w * 0.4 + lac, -h * 0.78, 0.6], [w * 1.04 + lac, -h * 0.9, 0.4], [w * 0.78, -h * 0.4], [w * 0.62, 0, 0.5]]), TRANG, `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`) + [-1, 1].map((s) => vach(`M${f(s * w * 0.36)} ${f(-h * 0.06)}Q${f(s * w * 0.42)} ${f(-h * 0.3)} ${f(s * w * 0.62 + lac * 0.7)} ${f(-h * 0.62)}`, '#ddd6c6', 6)).join('') + (mat > 0.02 ? [-1, 1].map((s) => `<g transform="translate(${f(s * w * 0.27 + lac * 0.5)} ${f(-h * 0.45)}) scale(${r3(mat)} ${r3(mat * (1 - 0.88 * nham))})">${cham(0, 0, 17, M.trang, `stroke="${M.muc}" stroke-width="6"`)}${cham(0, 0, 6.5, M.muc)}</g>`).join('') + E(lac * 0.5, -h * 0.2, 7 * mat, 9 * mat, M.muc) : '')
  Object.assign(CANH, {
    抽: {
      lon: 5.1, dat: 892, D: 8.8, vai: { muc: { ai: 'muctinh', x: 248, them: ['mieng -34:1.25 0.9 ngang 1.6 hau 2.1 cuoi 2.9 ngang 3.35 hau 3.9 cuoi 4.6 ngang 5.1 ha 5.7 cuoito 8.5 0', 'maHong 5.7 8.5'] } },
      dien: [...HK.t.map((t) => `${t + 0.05} muc mat chat 0.32`), ...HK.t.map((t) => `${t + 0.42} muc mat tron 0.45`), '6.1 muc mat vui 2.1'],
      /** Chỗ tay nắm: với tới khăn, kéo căng, bật lên cao, buông rồi về nghỉ. */
      tay(t) { const A = [HK.X - 62, KHE_Y - 116], B = [A[0] - 4, A[1] - 72], cao = [HK.X - 96, 262], nghi = [452, 560], w = 26 * S(t * 7) * khoang(t, 5.8, 8.3, 0.3); let P = nghi; HK.t.forEach((a, i) => { if (t < a - 0.42) return; P = t < a ? lat(nghi, A, len(t, a - 0.42, 0.34)) : t < a + 0.34 ? lat(A, B, muot((t - a) / 0.34)) : t < a + 0.95 ? lat(B, cao, nay((t - a - 0.34) / 0.24)) : lat(cao, i < 2 ? nghi : [520, 330], len(t, a + 0.95, 0.36)) }); return [P[0] + w, P[1]] },
      sua(the, ta, vai) { const p = the.muc; giau(p, 'P'); ngo(vai, the, 'muc', this.tay(ta), khoang(ta, 0.6, 8.4, 0.25)); for (const a of HK.t) { const k = khoang(ta, a, a + 0.36, 0.1); p.rot += -7 * k - 5.4 * xung(ta, a + 0.34, a + 0.8); p.dx += S(ta * 60) * 0.5 * k; p.q += 0.05 * k } },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), t1 = tayMem(x, 'muc'), kh = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          viet(s, san(800, hien)); const { X, Y, W, H } = HK, h = Math.min(1.04, hien), P = this.tay(ta), dem = HK.t.filter((a) => ta >= a + 0.36).length, cu = dem ? HK.t[dem - 1] : -9, a0 = HK.t[dem], keo = Math.max(...HK.t.map((a) => khoang(ta, a + 0.02, a + 0.36, 0.08))), nhac = -14 * keo; let sau = '', d = ''
          // Tờ đang ở trong hộp: lúc bị nắm thì vươn dài theo tay, vừa bị rút thì tờ sau trồi lên.
          const moi = nay((ta - cu - 0.5) / 0.32), cao = (158 + (a0 && ta > a0 ? 72 * muot((ta - a0) / 0.34) : 0)) * moi, mat = dem ? nay((ta - cu - 0.85) / 0.25) : nay((ta - 0.6) / 0.25), nh = xung(ta, cu + 1.15, cu + 1.32) + xung(ta, cu + 1.45, cu + 1.62)
          if (moi > 0.02) sau += nhom(X, KHE_Y + 10 + nhac, 5 * S(ta * 2.3) + 9 * rung(ta, cu + 0.8, 14, 4), h, khanGiay(Math.max(4, cao), 92 - 14 * keo, 6 * S(ta * 3), mat, nh))
          sau += nhom(X, Y + nhac, 1.6 * S(ta * 55) * keo, h, hop(-W, -H, W, 0, 20, M.lam) + mien(`M${-W} -64H${W}V-20Q${W} 0 ${W - 20} 0H${-W + 20}Q${-W} 0 ${-W}-20Z`, M.cham) + vach(`M${-W + 24} ${-H + 1}H${W - 24}`, M.chamDam, 15) + [-1, 1].map((q) => (keo > 0.3 ? vach(`M${q * 71} -138L${q * 39} -122L${q * 71} -106`, M.trang, 11) : ta > 6.1 && ta < 8.2 ? vach(`M${q * 54 - 18} -114Q${q * 54} -142 ${q * 54 + 18} -114`, M.trang, 11) : cham(q * 54, -126, 16, M.trang))).join(''))
          // Những tờ đã rút: theo tay, rồi buông ra chao xuống đất. Tờ cuối giữ trong tay.
          HK.t.forEach((a, i) => { if (ta < a + 0.36) return; const w = i < 2 ? kep((ta - a - 0.95) / (i ? 1.1 : 1.5)) : 0, A = this.tay(i < 2 ? Math.min(ta, a + 0.95) : ta), B = [[862, 926], [470, 934]][i] ?? A, nam = muot((w - 0.82) / 0.18), z = Math.min(1, nay((this.D - 0.1 - ta) / 0.3)); d += `<g transform="translate(${f(tron(A[0] + 44, B[0], muot(w * 1.9)) + (i ? 34 : 24) * S(w * PI * 3) * (1 - w))} ${f(tron(A[1] + 92, B[1], w * w * 0.4 + w * 0.6))}) rotate(${f(w ? 24 * S(w * PI * 3 + 0.2) * (1 - nam) : 5 * S(ta * 7))}) scale(${r3(0.95 * z)} ${r3(0.95 * z * tron(1, 0.36, nam))})"><g transform="translate(0 100)">${khanGiay(200, 100, 12 * S(ta * 8) * (1 - nam), 1 - nam)}</g></g>` })
          viet(kh, sau); const k = Math.min(nay((ta - 0.1) / 0.36), muot((this.D - 0.05 - ta) / 0.3)); t1(the, [21, -38], P, { g0: 10, g1: tron(-60, 10, kep((P[1] - 250) / 320)), w: [21, 15], la: 6, cong: 0.38, k }); for (const a of HK.t) d += toe(X, KHE_Y - 30, (ta - a - 0.36) / 0.32, { n: 7, r: 110, d: 60, w: 11, g0: -170, g1: -10 })
          viet(g, d + (k > 0.9 && HK.t.some((a, i) => ta > a - 0.05 && (i === 2 || ta < a + 0.97)) ? `<g transform="translate(${f(P[0])} ${f(P[1])}) rotate(-20)">${vach('M-8 0H20', GIAY, 40) + vach('M-12 0H20', M.muc, 29)}</g>` : ''))
        }
      },
    },
  })

  /* ================= 扔: vo tròn tờ giấy viết hỏng, ném qua vai không thèm nhìn ================= */
  const VO_P = Array.from({ length: 12 }, (_, i) => { const a = (i / 12) * 2 * PI, r = 50 + [4, -5, 3, -2, 6, -6, 2, 5, -4, 3, -5, 1][i]; return [C(a) * r, S(a) * r] }), GIAY_P = [[118, 0], [118, 88], [60, 88], [0, 88], [-60, 88], [-118, 88], [-118, 0], [-118, -88], [-60, -88], [0, -88], [60, -88], [118, -88]], VIEN_T = `stroke="${GIAY}" stroke-width="6" paint-order="stroke"`
  const vien2 = (x, y, g, k = 1) => nhom(x, y, g, k, mien(goc(VO_P.map(([a, b]) => [a, b, 5])), TRANG, VIEN_T) + mien('M6 48L22 20L50 8L38 36Z', '#dcd3c0') + vach('M-34-14L-10-24L6-6L-14 14L-32 10M6-6L30-22L16-42M-14 14L-4 36M6-6L22 20', '#cbbfa6', 5))
  // Bốn lượt liền nhau: hiện tờ giấy, vo (vo), quăng qua đầu (tha), rơi vào đống (roi) theo đường cong; đống cao dần.
  const NE = [[156, 802], [252, 804], [204, 730], [196, 658]].map((d, i) => { const hien = 0.3 + i * 1.65, vo = hien + 0.45; return { hien, vo, tha: vo + 0.95, roi: vo + 1.57, d } }), DONG = [[108, 874, 10], [204, 880, 80], [300, 874, 150]]
  /** Sọt rác trống trơn đứng cạnh, đáy ở (0, 0). */
  const SOT = mien('M-92-206H92L68 0H-68Z', '#8aa3ab', VIEN_T) + E(0, -206, 92, 22, '#5d747c') + E(0, -201, 78, 14, '#44585f') + vach('M-52-168L-42-14M-17-164L-14-10M17-164L14-10M52-168L42-14', '#6d868e', 9) + vach('M-92-206Q0-176 92-206', '#a9c0c7', 12)
  Object.assign(CANH, {
    扔: {
      lon: 4.6, dat: 912, D: 8.6, vai: { muc: { ai: 'muctinh', x: 580, them: [`mieng -34:1.25 ${NE.map((q) => `${f(q.vo - 0.35)} meo ${f(q.tha)} ngang`).join(' ')} 7.35 cuoi 8.4 0`] } },
      dien: NE.flatMap((q) => [`${f(q.vo - 0.25)} muc mat lo 0.45`, `${f(q.vo + 0.22)} muc mat chat 0.35`, `${f(q.tha - 0.2)} muc mat ngu 0.6`]),
      /** Chỗ của tờ giấy hoặc viên giấy đang trong tay. */
      cho(t, q) { const v1 = [768, 548]; const u = muot((t - q.vo - 0.5) / 0.3); return t < q.vo + 0.8 ? lat([580, 852], [v1[0] + 80 * S(u * PI), v1[1]], u) : lat(v1, [668, 336], muot((t - q.vo - 0.8) / (q.tha - q.vo - 0.8))) },
      sua(the, ta, vai) {
        const p = the.muc
        for (const q of NE) {
          const h = q.tha; if (ta > q.hien && ta < h + 0.45) {
            const P = this.cho(Math.min(ta, h), q), v = khoang(ta, q.vo - 0.05, q.vo + 0.5, 0.12), hep = tron(112, 44, len(ta, q.vo, 0.4)) + 9 * S(ta * 34) * v, z = len(ta, q.hien, 0.25), le = 1 - len(ta, q.vo + 0.48, 0.12), ho = 6 * S(ta * 34) * v
            tayToi(vai, the, 'muc', 'T', [P[0] - hep, P[1] + ho], z * le, { tr: 1, k: 0.8 }); tayToi(vai, the, 'muc', 'P', ta > h ? lat([P[0] + 22, P[1] + 22], [480, 344], muot((ta - h) / 0.12)) : [P[0] + hep * le + 22 * (1 - le), P[1] + 22 * (1 - le) - ho], z * (1 - len(ta, h + 0.12, 0.3)), { tr: le > 0.5 ? 1 : 0, k: 0.8 })
            p.rot += 5 * khoang(ta, q.vo + 0.55, h - 0.05, 0.15) - 8 * xung(ta, h - 0.1, h + 0.5); p.q += 0.04 * v + 0.02 * S(ta * 30) * v
          }
          p.gy = tron(p.gy, 0.9, khoang(ta, q.hien, q.vo + 0.5, 0.2)); p.gx = tron(p.gx, 0.6, khoang(ta, q.vo + 0.6, q.roi + 0.1, 0.2))
        }
        const ph = khoang(ta, 7.15, 8.4, 0.25); for (const [t, u] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [u * 27, -13], k: 1.5, dai: 54, tr: 1 }, ph); const ng = khoang(ta, 7.4, 8.25, 0.15); p.gx = tron(p.gx, -1, ng); p.gy += 0.5 * ng
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(null, 'g'), m = x.vai.muc.m; m.tayTr.before(g)
        return (ta, the, { hien }) => {
          const z = Math.min(1, hien), rg = NE.reduce((r, q) => r + rung(ta, q.roi, 22, 7), 0); let o = '', d = san(800, hien) + dam(z, E(204, 928, 190, 14, 'var(--bong)') + E(890, 920, 92, 11, 'var(--bong)') + `<g transform="translate(890 918)">${SOT}</g>`) + DONG.map(([a, b, c], i) => vien2(a + (i % 2 ? 1 : -1) * 5 * rg, b, c, 1.12 * nay((hien - i * 0.05) / 0.75))).join('')
          NE.forEach((q, i) => {
            if (ta < q.hien) return
            // Viên đã rơi: nảy hai cái rồi nằm yên trên đống.
            if (ta >= q.roi) { const u = kep((ta - q.roi) / 0.55); d += vien2(q.d[0] - 26 * S(u * PI) * (i % 2 ? -1 : 1) * (1 - u), q.d[1] - 70 * Math.abs(S(u * 2 * PI)) * (1 - u) ** 1.5, 100 + 47 * i - 90 * (1 - u), 1.12 * z); return }
            if (ta >= q.tha) { const u = kep((ta - q.tha) / (q.roi - q.tha)), A = this.cho(q.tha, q); o += vien2(tron(A[0], q.d[0], u), tron(A[1], q.d[1], u) - 800 * u * (1 - u), 100 + 47 * i - 90 - 520 * (1 - u), 1.12 * z); return }
            const P = this.cho(ta, q), v = len(ta, q.vo, 0.42), run = v * (1 - len(ta, q.vo + 0.42, 0.1)), k = nay((ta - q.hien) / 0.3) * z
            o += v < 0.98 ? nhom(P[0], P[1], 63 * v - 3, k, mien(goc(GIAY_P.map((c, j) => { const e = lat(c, VO_P[j], v); return [e[0] + 9 * S(ta * 40 + j * 2) * run, e[1] + 9 * C(ta * 37 + j * 3) * run, 5] })), TRANG, VIEN_T) + dam(1 - v * 1.6, vach('M-84-52q16-22 30 0t30 0t30 0t30 0M-84-14q16-22 30 0t30 0t26 0', '#6b6255', 7) + vach('M-62 48L64-46M-58-40L58 52', M.cam, 13)) + dam(v * 1.3 - 0.3, vach('M-34-14L-10-24L6-6L-14 14L-32 10M6-6L30-22L16-42M-14 14L-4 36', '#cbbfa6', 5))) : vien2(P[0], P[1], 60 + 80 * len(ta, q.vo + 0.5, 0.6), k)
          })
          viet(s, d); const [a, b, c, e, X, Y] = m.maTran(the.muc), D = a * e - b * c; g.setAttribute('transform', `matrix(${[e / D, -b / D, -c / D, a / D, (c * Y - e * X) / D, (b * X - a * Y) / D].map((v) => v.toFixed(5)).join(' ')})`); viet(g, o)
        }
      },
    },
  })

  /* ================= 阅: kính trễ xuống mũi, xem lướt từng tờ, chồng trái vơi chồng phải đầy ================= */
  const XEM = { n: 8, t0: 1.1, nhip: 0.62, day: 29, T: 172, P: 852, Y: 908, O: [512, 822], het: 1.1 + 8 * 0.62 }
  /** Kính đọc sách gọng vàng cho muctinh, trễ xuống dần rồi được đẩy lên lúc giây a: 'kinhdoc 6.4'. */
  DO_THEM.kinhdoc = (k, a = 6.4) => [{ lop: 'mat', thu: 0, theo: 1, goc: [0, -52], ve: [-13.4, 13.6].map((X) => `<circle cx="${X}" cy="-52" r="11.400" fill="#cfe4ea" fill-opacity=".3" stroke="${M.nghe}" stroke-width="3.400"/>`).join('') + vach('M-2.500-53Q0-55.500 2.500-53M-24.500-54L-30-57M24.800-54L30-57', M.nghe, 3.4), dong: (t) => `translate(0 ${f(9.5 * kep((t - 1) / 4.4) * (1 - len(t, +a, 0.16)))})` }]
  Object.assign(CANH, {
    阅: {
      lon: 5, dat: 722, D: 8.8, vai: { muc: { ai: 'muctinh', x: 512, them: ['kinhdoc 6.5', 'mieng -29:1.1 0.9 ngang 6.7 cuoi 8.5 0'] } },
      dien: ['6.8 muc nhin ta', '6.9 muc mat vui 1.4'],
      /** Tờ thứ mấy đang đọc, và pha 0…1 của tờ ấy: bay vào, đọc, bay sang chồng kia. */
      pha(t) { const r = (t - XEM.t0) / XEM.nhip, i = Math.floor(r); return [i, r - i] },
      sua(the, ta) { const p = the.muc, [i, u] = this.pha(ta), doc = khoang(ta, 0.9, XEM.het + 0.1, 0.2), ng = khoang(ta, 6.05, 6.6, 0.15); giau(p); p.dat = 0; p.gy = tron(tron(p.gy, 1, doc), 0.7, ng); p.gx = tron(tron(p.gx, i < 0 || i >= XEM.n ? -0.6 : tron(-0.75, 0.75, (kep((u - 0.2) / 0.55) * 1.99) % 1), doc), 0.8, ng); p.nhinRot *= 0.3; p.rot += 1.5 * S(ta * 2) * doc },
      dung(x) {
        const g = x.el(x.truoc, 'g'), m = x.vai.muc.m
        const to = (w, h, i) => hop(-w, -h, w, h, 5, TRANG, VIEN_T) + vach(`M${-w * 0.74} ${-h * 0.62}H${w * (0.1 + 0.12 * (i % 3))}`, '#7d7464', 13) + [-0.24, 0.1, 0.44, 0.76].map((v, j) => vach(`M${-w * 0.74} ${f(h * v)}H${f(w * (0.74 - ((i + j) % 3) * 0.16))}`, '#cfc4ac', 9)).join('')
        const chong = (X, n, hien, k0) => { let s = dam(n ? hien : 0, E(X, XEM.Y + 4, 132, 13, 'rgba(90,60,30,.18)')); for (let j = 0; j < n; j++) if (hien * 1.5 > 0.4 + j * 0.06) { const y = XEM.Y - (j + 1) * XEM.day, l = 7 * S(j * 2.7 + k0); s += hop(X - 116 + l, y, X + 116 + l, y + XEM.day - 2, 4, TRANG) + vach(`M${f(X - 110 + l)} ${y + 10}H${f(X + 110 + l)}M${f(X - 110 + l)} ${y + 19}H${f(X + 110 + l)}`, '#dcd2bd', 3) } return s }
        return (ta, the, { hien }) => {
          const [i, u] = this.pha(ta), n = XEM.n, da = kep(i, 0, n), lay = i >= 0 && i < n ? 1 : 0, O = XEM.O, A = [XEM.T, XEM.Y - (n - da) * XEM.day], B = [XEM.P, XEM.Y - (da + 2) * XEM.day], vt = m.raSan(the.muc, [-22, -36]), vp = m.raSan(the.muc, [22, -36]); let s = ban(628, hien) + chong(XEM.T, n - da - lay, hien, 0) + chong(XEM.P, 1 + da, hien, 3), T = [XEM.T + 104, A[1]], P = [XEM.P - 60, B[1] + XEM.day]
          if (lay) {
            const v = muot(u / 0.22), r = muot((u - 0.78) / 0.22), Q = lat(lat(A, O, v), B, r), mo = khoang(u, 0.18, 0.8, 0.08), q0 = kep((u - 0.2) / 0.55) * 1.99
            s += `<g transform="translate(${f(Q[0])} ${f(Q[1] - 70 * S((v < 1 ? v : r) * PI))}) rotate(${f(-9 * S(v * PI) + 9 * S(r * PI))})">${to(tron(116, 146, v * (1 - r)), tron(tron(16, 112, v), 16, r), i)}</g>`
            // Đường mắt nhìn: từ mỗi mắt tới dòng đang đọc.
            const Y1 = O[1] - 28 + Math.floor(q0) * 44, X1 = O[0] + tron(-90, 90, q0 % 1); for (const q of [-1, 1]) { const e = m.raSan(the.muc, [q * 13 + the.muc.gx * 6.8, -42 + the.muc.gy * 6]); s += dam(mo, duongDut(`M${f(e[0])} ${f(e[1] + 12)}L${f(X1 + q * 8)} ${f(Y1)}`, 1, { mau: M.lam, w: 7, net: 13, ho: 15 })) }
            T = lat(lat(T, [O[0] - 138, O[1] + 26], v), [XEM.T + 104, A[1] + XEM.day], r); P = lat(P, lat([O[0] + 140, O[1] + 26], [B[0] - 60, B[1]], r), v)
          } else if (i >= n) { T = lat([XEM.T + 104, XEM.Y], [310, 700], len(ta, XEM.het, 0.3)); P = lat(lat(P, [714, 700], len(ta, XEM.het, 0.3)), m.raSan(the.muc, [29, -44]), khoang(ta, 6.2, 6.85, 0.24)) }
          const k = len(ta, 0.4, 0.35) * (1 - len(ta, this.D - 0.45, 0.35)); if (k > 0.02) s += tay2(vt, lat(vt, T, k), -34, [21, 14]) + tay2(vp, lat(vp, P, k), 40, [21, 14])
          viet(g, s)
        }
      },
    },
  })

  /* ================= MẺ 2 (giao-viec-16.md): 赞 ================= */
  {
    const tua = () => DO_CANH.tuaNuoc
    const VM = `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"`
    const MEO0 = NHAN_VAT.conmeo.than.D, XAM0 = NHAN_VAT.conmeo.mau.mau ?? NHAN_VAT.conmeo.mau, HONG0 = '#e58f9c'
    const tim0 = (X, Y, r, g = 0) => (r < 2 ? '' : `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)})"><path d="M0 ${f(r)}C${f(-r * 1.55)} 0 ${f(-r)} ${f(-r * 1.2)} 0 ${f(-r * 0.36)}C${f(r)} ${f(-r * 1.2)} ${f(r * 1.55)} 0 0 ${f(r)}Z" fill="${M.son}" stroke="${GIAY}" stroke-width="8" stroke-linejoin="round" paint-order="stroke"/>${vach(`M${f(-r * 0.62)} ${f(-r * 0.3)}Q${f(-r * 0.52)} ${f(-r * 0.62)} ${f(-r * 0.24)} ${f(-r * 0.62)}`, '#f7b9a8', r * 0.16)}</g>`)
    /** Bức tranh con mèo, tâm (0, 0), rộng 320 cao 290. vui: mèo cười. */
    const tranh = (vui) => {
      const meo = `<g transform="translate(0 112) scale(1.95)">${vach('M24-7C44-3 58-12 56-32C54-46 62-52 58-64', XAM0, 11)}<path d="${MEO0}" fill="${XAM0}"/>${mien(outline([[0, -46], [13, -40], [16, -24], [0, -12], [-16, -24], [-13, -40]]), M.trang)}${mien('M17-95L26-107L30-92ZM-17-95L-27-107L-31-92Z', HONG0)}${vui ? vach('M-20-70Q-14.5-79-9-70M9-70Q14.5-79 20-70', M.muc, 4) + mien('M-9-61Q0-41 9-61Z', '#8a2c23') : cham(-14.5, -72, 5, M.muc) + cham(14.5, -72, 5, M.muc) + vach('M-7-57Q-3.5-53 0-57Q3.5-53 7-57', M.muc, 2.4)}${mien('M-5-65.5H5.5L0-59.5Z', HONG0)}${vach('M23-61L39-65M23-56L39-55M-23-61L-39-65M-23-56L-39-55', M.trang, 2.4)}${E(-13, -3, 10, 5.5, M.trang)}${E(13, -3, 10, 5.5, M.trang)}</g>`
      return hop(-160, -145, 160, 145, 14, GO, VM) + hop(-138, -123, 138, 123, 6, TRANG) + `<circle cx="-100" cy="-84" r="20" fill="#f2b632"/>` + vach('M-118 108q6-18 14 0q6-20 14 0M84 108q6-18 14 0q6-20 14 0', '#7faa52', 8) + meo + (vui ? toe(0, -84, 0.45, { n: 5, r: 62, d: 30, w: 8, g0: -160, g1: -20, mau: '#f2b632' }) : '')
    }
    /** Chỗ và cỡ bức tranh lúc t: từ bên hông, vòng ra ngoài mặt rồi giơ cao trên đầu. */
    const DUONG = [[858, 852], [952, 640], [884, 392], [712, 388]]
    const choTranh = (t) => { const u = muot((t - 0.6) / 1.25), v = 1 - u, [X, Y] = [0, 1].map((j) => v * v * v * DUONG[0][j] + 3 * v * v * u * DUONG[1][j] + 3 * v * u * u * DUONG[2][j] + u * u * u * DUONG[3][j]); return [X, Y - 16 * S(kep((t - 5.95) / 0.5) * PI) - 12 * S(kep((t - 6.55) / 0.5) * PI), tron(0.42, 1, muot((t - 0.6) / 1.25)), 9 * (1 - u) + 1.6 * S(t * 3.4) * khoang(t, 1.8, 5.8, 0.3)] }
    /** Sáu trái tim: chỗ đáp quanh khung và góc nghiêng. */
    const TIM = [[534, 268, -18], [716, 214, 4], [890, 262, 20], [914, 468, 14], [526, 462, -14], [606, 572, -6]]
    Object.assign(CANH, {
      赞: {
        lon: 4.2, dat: 930, D: 8.8,
        vai: {
          ban: { ai: 'muctinh', x: 220, y: 942, lon: 0.91, them: ['aomau lam', 'mieng -40:1.15 0.4 cuoi 1.9 ha 2.3 cuoito 5.9 hato 6.4 cuoito 8.7 0'] },
          con: { ai: 'muctinh', x: 712, y: 946, lon: 0.79, them: ['aomau cam', 'mieng -40:1.15 0.4 meo 1.9 ngang 2.8 cuoi 5.6 cuoito 8.7 0', 'maHong 3.4 8.6'] },
        },
        dien: ['2.05 ban mat sao 2.5', '4.7 ban mat vui 3.9', '3.6 con mat vui 0.8', '5.85 con mat vui 2.8'],
        sua(the, ta, vai) {
          const D = this.D, a = the.ban, b = the.con, ma = vai.ban.m, mb = vai.con.m; nin(ma, a, ta, D, 0); nin(mb, b, ta, D, 0)
          const [X, Y] = choTranh(ta)
          // Bạn: ngó sang tranh, chồm tới, rồi mỗi lần một tua vung lên là một trái tim.
          const ngoTr = khoang(ta, 0.7, 4.8, 0.3); a.gx = tron(a.gx, 0.9, ngoTr); a.gy = tron(a.gy, -0.55, ngoTr)
          const chom = khoang(ta, 1.95, 2.7, 0.2); a.rot += 7 * chom + 3 * khoang(ta, 1.95, 5.8, 0.3); a.dx += 7 * chom; a.q += 0.03 * chom
          const gui = khoang(ta, 2.45, 5.65, 0.2), vung = TIM.reduce((s, _, i) => s + xung(ta, 2.52 + i * 0.5, 2.8 + i * 0.5), 0)
          giau(a); a.tay.T = { c: [-40, -14], k: 1, dai: 44 }
          a.tay.P = phaTay({ c: [34, -16], k: 1, dai: 44 }, { c: [52 + 5 * vung, -78 - 12 * vung], k: 0.6, dai: 54 }, gui)
          const vo = khoang(ta, 5.85, 8.9, 0.25); if (vo > 0.02) for (const [k, s] of [['T', -1], ['P', 1]]) a.tay[k] = phaTay(a.tay[k], { c: [s * 50, -74 + 7 * S(ta * 9 + s)], k: 0.8, dai: 52 }, vo)
          a.q -= 0.02 * vung; a.dy -= 6 * Math.abs(S((ta - 5.9) * 6)) * khoang(ta, 5.9, 7.3, 0.2)
          // Mực con: rụt rè (co người, nhìn xuống), thấy tim thì má hồng, cuối nảy lên.
          giau(b)
          const rut = khoang(ta, 0.5, 2.3, 0.25); b.q += 0.05 * rut; b.rot += 4 * rut; b.gy = tron(b.gy, 0.6, khoang(ta, 0.6, 1.9, 0.2)); b.gx = tron(b.gx, -0.3, rut)
          const xem = khoang(ta, 2.0, 3.5, 0.2) + khoang(ta, 4.4, 5.6, 0.2); b.gx = tron(b.gx, -0.95, xem); b.gy = tron(b.gy, -0.3, xem)
          const nay1 = khoang(ta, 5.9, 7.5, 0.15) * Math.abs(S((ta - 5.9) * 5.6)); b.dy -= 13 * nay1; b.q -= 0.05 * nay1; b.q += 0.05 * xung(ta, 5.7, 5.95)
        },
        dung(x) {
          const nen = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), giuTay = x.el(x.truoc, 'g'), tim = x.el(x.truoc, 'g'), ma = x.vai.ban.m, mb = x.vai.con.m
          const T1 = tua().tuaVai(x, 'con'), T2 = tua().tuaVai(x, 'con')
          return (ta, the, { hien }) => {
            const h = kep(hien), a = the.ban, b = the.con
            viet(nen, h < 0.02 ? '' : `<g opacity="${r3(h)}">${mien('M-20 918C240 904 520 922 760 912S960 908 1044 916V1060H-20Z', SAN)}</g>`)
            const [X, Y, k, g] = choTranh(ta), c = C(g * RAD), s = S(g * RAD), diem = ([u, v]) => [X + k * (u * c - v * s), Y + k * (u * s + v * c)]
            // Hai tua của mực con quấn hai góc dưới khung.
            const co = Math.max(0.6, k), vong = { r: Math.max(17, 20 * k), vong: 235, c: 0.5 }, day = [23 * co, 11 * co], cam = muot((ta - 0.2) / 0.35), G1 = diem([-132, 140]), G2 = diem([132, 140]), u = muot((ta - 0.6) / 1.25)
            const o1 = T1(the, cam > 0.02 ? tua().TUA.quan(mb.raSan(b, [-27, -44]), tron(20, -160, u), G1, { ...vong, tu: tron(30, -90, u), chieu: 1 }) : null, { w: day, k: h * cam })
            const o2 = T2(the, cam > 0.02 ? tua().TUA.quan(mb.raSan(b, [27, -44]), tron(10, -25, u), G2, { ...vong, tu: tron(60, -90, u), chieu: -1 }) : null, { w: day, k: h * cam })
            viet(tr, h < 0.02 ? '' : nhom(X, Y, g, k * h, tranh(ta >= 5.85)))
            viet(giuTay, h < 0.02 ? '' : tua().deLen(o1, 0.8) + tua().deLen(o2, 0.8))
            // Tim từ tua bạn bay ra, dán quanh khung.
            let o = ''
            for (const [i, [tx, ty, tg]] of TIM.entries()) {
              const t0 = 2.62 + i * 0.5, v = (ta - t0) / 0.62
              if (v <= 0) continue
              const A = ma.raSan(a, [66, -100]), w = kep(v), e = 1 - (1 - w) ** 2, px = tron(A[0], tx, e), py = tron(A[1], ty + (i === 5 ? 0 : 0), e) - 110 * S(w * PI) * (i === 5 ? 0.3 : 1)
              const dap = v >= 1 ? 0.22 * rung(ta, t0 + 0.62, 17, 6) : 0, dap2 = 1 + 0.07 * S(ta * 7 + i) * len(ta, 5.9, 0.3)
              o += tim0(px, py, 46 * tron(0.45, 1, e) * (1 + dap) * dap2, tg * e) + toe(tx, ty, (ta - t0 - 0.62) / 0.28, { n: 6, r: 48, d: 26, w: 7, mau: '#e5493c' })
            }
            viet(tim, h < 0.02 ? '' : `<g opacity="${r3(h)}">${o}</g>`)
          }
        },
      },
    })
  }
}
