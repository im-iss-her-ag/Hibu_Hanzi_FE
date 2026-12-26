/* Nhóm 15. Xe cộ, đường sá: 车 船 路 道 途 街 桥 航.
   Dùng chung được: DO_CANH.tuyen (đường cong đo theo quãng), dai (dải đường quanh tuyến), xeNho (xe con nhỏ nhìn ngang), dam (đám mây). */
{
  const { goc, sao, tho } = DO_CANH, NGHE_DAM = '#c98a22', GO = '#a8703c', GO_DAM = '#7d4f28'
  const E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`, hop = (x0, y0, x1, y1, r, m, them = '') => mien(goc([[x0, y0, r], [x1, y0, r], [x1, y1, r], [x0, y1, r]]), m, them)
  const xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI)), len = (t, a, d) => muot((t - a) / d), giu = (t, a, b, r = 0.3) => muot((t - a) / r) * muot((b - t) / r), rung = (t, a, w = 20, k = 6) => (t < a ? 0 : Math.exp(-(t - a) * k) * S((t - a) * w)), vong = (v, n) => ((v % n) + n) % n
  const doiThan = (m, d) => { if (m.dD !== d) m.than.setAttribute('d', (m.dD = d)) }
  /** Đồ cứng không phập phồng theo nhịp thở. */
  const nin = (m, p, ta, D) => { p.q += S(ta * 1.9 + m.ph) * 0.011 * muot(ta / 0.7) * muot((D - ta) / 0.7) }

  Object.assign(DO_CANH, {
    /** Tuyến đường từ chuỗi Bézier [[x, y], c1, c2, [x, y], c1, c2, …]. Trả về hàm s (0…1 theo quãng) → { x, y, tx, ty } với (tx, ty) là hướng đi. */
    tuyen(P) {
      const Q = []; for (let i = 0; i + 3 < P.length; i += 3) for (let k = i ? 1 : 0; k <= 24; k++) { const t = k / 24, u = 1 - t, [a, b, c, d] = P.slice(i, i + 4); Q.push([0, 1].map((j) => u * u * u * a[j] + 3 * u * u * t * b[j] + 3 * u * t * t * c[j] + t * t * t * d[j])) }
      const L = [0]; for (let i = 1; i < Q.length; i++) L.push(L[i - 1] + Math.hypot(Q[i][0] - Q[i - 1][0], Q[i][1] - Q[i - 1][1])); const dai = L.at(-1)
      const diem = (m) => { let j = 1; while (j < Q.length - 1 && L[j] < m) j++; const u = (m - L[j - 1]) / (L[j] - L[j - 1]); return [tron(Q[j - 1][0], Q[j][0], u), tron(Q[j - 1][1], Q[j][1], u)] }
      return Object.assign((s) => { const [x, y] = diem(s * dai), a = diem((s - 0.012) * dai), b = diem((s + 0.012) * dai), d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return { x, y, tx: (b[0] - a[0]) / d, ty: (b[1] - a[1]) / d } }, { dai })
    },
    /** Dải đường quanh tuyến từ quãng a tới quãng b, rong(s) là nửa bề rộng, đầu xa bo tròn. doi: đổi điểm sân ra toạ độ cần vẽ. */
    dai(T, a, b, rong, doi = (q) => q, n = 40) {
      const A = [], B = []; let q; for (let i = 0; i <= n; i++) { const s = tron(a, b, i / n), w = rong(s); q = T(s); A.push([q.x + q.ty * w, q.y - q.tx * w]); B.unshift([q.x - q.ty * w, q.y + q.tx * w]) }
      const w = rong(b), cap = [-0.9, -0.45, 0, 0.45, 0.9].map((k) => [q.x + (q.tx * C(k) + q.ty * -S(k)) * w * 0.9, q.y + (q.ty * C(k) + q.tx * S(k)) * w * 0.9])
      return 'M' + [...A, ...cap, ...B].map((p) => doi(p).map(f).join(' ')).join('L') + 'Z'
    },
    /** Xe nhỏ nhìn ngang, quay đầu sang phải, bánh chạm y = 0, dài 100. loai: con | khach | tai. */
    xeNho(m, loai = 'con', t = 0) {
      const K = '#cfe4ea', than = loai === 'khach' ? hop(-52, -66, 52, -10, 11, m) + hop(-44, -57, -20, -35, 4, K) + hop(-15, -57, 9, -35, 4, K) + mien(goc([[14, -57, 4], [40, -57, 8], [47, -35, 4], [14, -35, 4]]), K) + mien('M-52-27H52V-21H-52Z', M.trang)
        : loai === 'tai' ? hop(-56, -70, 14, -13, 5, M.trang) + mien(goc([[17, -54, 4], [38, -54, 9], [54, -31, 6], [54, -10, 5], [17, -10, 2]]), m) + mien(goc([[25, -47, 3], [36, -47, 5], [45, -31, 3], [25, -31, 3]]), K) + hop(-56, -16, 20, -9, 2, '#6f6a62')
        : mien(outline([[-50, -14, 0.5], [-52, -28], [-46, -36, 0.6], [-31, -39, 0.4], [-18, -56, 0.6], [-4, -60], [13, -58, 0.7], [27, -39, 0.4], [44, -35, 0.7], [52, -26], [50, -11, 0.6], [44, -9, 0.4], [-44, -9, 0.4]]), m) + mien(outline([[-23, -39, 0.3], [-13, -52, 0.6], [-3, -54, 0.5], [-3, -39, 0.3]]), K) + mien(outline([[3, -39, 0.3], [3, -54, 0.4], [10, -53, 0.6], [20, -39, 0.3]]), K)
      return than + [-29, 30].map((x) => cham(x, -11, 12.5, M.muc) + `<g transform="translate(${x} -11) rotate(${f(t * 500)})">${cham(0, 0, 6.2, M.bac)}${vach('M0-6V6', '#6f6a62', 2.6)}</g>`).join('')
    },
    /** Đám mây trắng, tâm đáy ở (x, y), rộng 200 cao 130 khi s = 1. */
    dam: (x, y, s = 1, m = M.trang, sy = s) => `<g fill="${m}" transform="translate(${f(x)} ${f(y)}) scale(${s.toFixed(3)} ${sy.toFixed(3)})"><path d="M-78 0C-112-2-112-52-76-54C-78-92-34-108-14-84C2-128 66-118 64-76C104-80 114-6 76 0Z"/></g>`,
  })
  const { tuyen, dai, xeNho, dam, diBo } = DO_CANH

  /* ================= 路: con đường trải ra ================= */
  const NHUA = '#56606b', LL = 4.5, TL = tuyen([[-110, 790], [170, 900], [400, 890], [530, 705], [600, 605], [670, 545], [800, 490], [910, 446], [990, 330], [1095, 150]]), RL = (s) => tron(122, 38, kep(s) ** 0.9), MAT_L = 0.205
  const rieng = ([x, y]) => [x / LL, (y - 900) / LL], daiL = (u) => dai(TL, 0, u, RL, rieng), qM = TL(MAT_L), oM = 0.52 * RL(MAT_L), mX = (qM.x - qM.ty * oM) / LL, mY = (qM.y + qM.tx * oM - 900) / LL, gM = (Math.atan2(qM.ty, qM.tx) * 180) / PI
  Object.assign(NHAN_VAT, { conduong: vat('Con đường', 200, 180, daiL(0.46), { giua: mX, x: 15, y: mY, to: 2 }, () => [], { mau: { mau: NHUA } }) })
  Object.assign(CANH, {
    路: {
      lon: LL, dat: 900, D: 10.2, vai: { duong: { ai: 'conduong', x: 0 } },
      dien: ['0.75 duong nhin phai', '2.35 duong nhin ta', '2.4 duong mat vui 0.6', '8.9 duong nhin ta', '8.95 duong mat vui 0.7'],
      XE: [[2.5, M.son, 'con'], [3.35, M.nghe, 'khach'], [4.4, M.trang, 'con'], [5.2, M.luc, 'tai'], [6.1, M.lam, 'con']],
      moc: (t) => 0.46 + 0.54 * (0.5 * muot((t - 0.8) / 0.9) + 0.5 * muot((t - 0.8) / 1.5)) - 0.54 * muot((t - 9.5) / 0.6),
      quang: (t) => (1 - 0.3 ** t) / 0.7 * 1.12 - 0.06,
      sua(the, ta, vai) {
        const p = the.duong; nin(vai.duong.m, p, ta, this.D); p.nhinRot = 0; p.dat = 0; p.dau += gM; let gan = 0
        for (const [t] of this.XE) { const u = (ta - t) / 3.1; if (u <= 0 || u >= 1) continue; const s = this.quang(u), q = TL(kep(s, 0.02, 0.98)), x = q.x - qM.x, y = q.y - 60 - qM.y, d = Math.hypot(x, y) || 1, w = muot(u / 0.09) * (this.XE.some(([t2]) => t2 > t && ta > t2 + 0.25) ? 0 : 1); p.gx = tron(p.gx, (x / d) * 1.1, w); p.gy = tron(p.gy, (y / d) * 0.9, w); gan = Math.max(gan, kep(1.6 - Math.abs(s - MAT_L) / 0.06)) }
        if (gan > 0.5) { p.mat = 'ngu'; p.nham = 1 - muot((gan - 0.5) / 0.3) } else if (gan > 0) p.nham = muot(gan * 2); p.dy += 1.4 * S(ta * 40) * gan * 0.35
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'), m = x.vai.duong.m
        return (ta, the, { hien }) => {
          const u = this.moc(ta), h = kep(hien); doiThan(m, daiL(u)); let d = '', e = ['', '']
          for (let s = 0.02; s < 0.985; s += 0.043 * tron(1.25, 0.62, s)) { const z = nay((u - 0.03 - s) / 0.05) * h; if (z <= 0) continue; const w = RL(s), A = TL(s), l = w * 0.3 * z; d += vach(`M${f(A.x - A.tx * l)} ${f(A.y - A.ty * l)}L${f(A.x + A.tx * l)} ${f(A.y + A.ty * l)}`, M.trang, f(w * 0.12)) }
          for (const [i, k] of [[0, -0.84], [1, 0.84]]) { for (let s = 0; s <= u - 0.012; s += 0.02) { const q = TL(s), w = RL(s) * k; e[i] += `${s ? 'L' : 'M'}${f(q.x - q.ty * w)} ${f(q.y + q.tx * w)}` } }
          const xe = this.XE.map(([t, mau, loai]) => { const v = (ta - t) / 3.1; if (v <= 0 || v >= 1) return ''; const s = this.quang(v); if (s < 0 || s > 1) return ''; const q = TL(s), w = RL(s), o = -0.24 * w, k = (w / 122) * 3.1; return `<g transform="translate(${f(q.x - q.ty * o)} ${f(q.y + q.tx * o - Math.abs(S(ta * 11 + t)) * 5 * k)}) rotate(${f((Math.atan2(q.ty, q.tx) * 180) / PI)}) scale(${k.toFixed(3)})">${xeNho(mau, loai, ta)}</g>` }).reverse().join('')
          g.innerHTML = `<g opacity="${h}">${vach(e[0], '#8b949c', 5)}${vach(e[1], '#8b949c', 5)}</g>${d}${xe}`
        }
      },
    },
  })

  /* ================= 道: con đường đời ================= */
  const NUI = '#afbca1', DUONG = '#f6e6c0', TD = tuyen([[40, 962], [300, 1000], [600, 905], [760, 850], [860, 815], [850, 765], [740, 742], [600, 715], [440, 700], [335, 672], [225, 640], [240, 588], [340, 566], [440, 545], [520, 535], [610, 508], [715, 475], [712, 432], [610, 408], [540, 392], [462, 372], [440, 322]]), RD = (s) => tron(43, 19, s)
  const gan = (X, Y) => { let b = 1e9, r = 0; for (let s = 0; s <= 1; s += 0.004) { const q = TD(s), d = (q.x - X) ** 2 + (q.y - Y) ** 2; if (d < b) { b = d; r = s } } return r }, sA = gan(832, 796), sB = gan(258, 612), sC = gan(690, 452), CHAN = Array.from({ length: 26 }, (_, i) => 0.05 + i * 0.0365)
  const nuiD = (([x, y, k]) => [x - 512, y - 1000, k]), GIO_D = { A: 3.05, B: 5.05, C: 6.95, het: 8.75 }
  Object.assign(NHAN_VAT, {
    ngonnui: vat('Ngọn núi', 1000, 700, outline([[8, 1040, 0.2], [90, 890], [190, 730], [262, 590], [330, 480], [392, 356, 0.8], [448, 312, 0.7], [600, 310, 0.7], [640, 358, 0.8], [700, 480], [768, 588], [842, 732], [930, 880], [1016, 1040, 0.2]].map(nuiD)), { x: 0, y: -400, to: 0 }, () => [
      { lop: 'ao', thu: 0, goc: [0, 0], ve: '', song: (g, t) => { const u = kep(0.1 + 0.9 * muot((t - 0.35) / 1.3)); let d = ''
        // Dấu chân: in xuống khi người đi qua, cuối truyện sáng lên từ chân núi tới đỉnh.
        const s1 = CANH.道.quang(t); CHAN.forEach((s, i) => { const z = nay((s1 - s) / 0.012); if (z <= 0) return; const q = TD(s), a = (Math.atan2(q.ty, q.tx) * 180) / PI, l = nay((t - 9 - i * 0.035) / 0.3), o = RD(s) * 0.3 * (i % 2 ? 1 : -1), k = (RD(s) / 38) * z * (1 + 0.35 * l); d += `<g transform="translate(${f(q.x - q.ty * o)} ${f(q.y + q.tx * o)}) rotate(${f(a)}) scale(${k.toFixed(2)})">${E(0, 0, 17, 9.5, l > 0.5 ? M.cam : '#cbb27e')}</g>` })
        g.innerHTML = `<g transform="translate(-512 -1000)">${mien(dai(TD, 0, u, RD, (q) => q, 90), DUONG)}${d}</g>` } },
    ], { mau: { mau: NUI } }),
    saovang: vat('Ngôi sao vàng', 104, 104, outline(Array.from({ length: 10 }, (_, i) => { const a = (i * PI) / 5, r = i % 2 ? 29 : 55; return [S(a) * r, -50 - C(a) * r, i % 2 ? 0.5 : 0.35] })), { x: 11, y: -50, to: 1.75 }, () => [], { mau: { mau: '#efb52f' }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    道: {
      lon: 2, dat: 1000, D: 11,
      vai: { nui: { ai: 'ngonnui', x: 512, lon: 0.5 }, sao: { ai: 'saovang', x: 700, y: 244, lon: 0.76 }, nguoi: { ai: 'emtrai', x: 100, y: 960, hoa: [{ ai: 'anh', t: 2.95, giay: 0.2 }, { ai: 'bo', t: 4.95, giay: 0.2 }, { ai: 'ong', t: 6.85, giay: 0.2 }] } },
      dien: ['0.9 nguoi nhin len', '1.35 nguoi mat vui 0.5', '1.2 sao nhin xuong', '1.3 sao mat vui 0.9', '3.4 nguoi nhin len', '5.4 nguoi nhin len', '7.3 nguoi nhin len', '3.3 sao mat vui 0.8', '5.4 sao mat vui 0.8', '7.6 sao nhin trai', '8.8 nguoi nhin sao', '9.3 nguoi nhin xuong', '9.95 nguoi nhin ta', '10 nguoi mat vui 0.9', '9.2 sao nhin ta', '9.3 sao mat vui 1.5'],
      quang(t) { const G = GIO_D, v = [[1.45, 0.045], [G.A, sA], [G.B, sB], [G.C, sC], [G.het, 1]]; if (t <= 1.45) return 0.045; for (let i = 1; i < 5; i++) if (t < v[i][0]) { const u = (t - v[i - 1][0]) / (v[i][0] - v[i - 1][0]); return tron(v[i - 1][1], v[i][1], i === 1 ? u * u * 0.35 + u * 0.65 : i === 4 ? 1 - (1 - u) * (1 - u) * 0.45 - (1 - u) * 0.55 : u + (0.5 * S(2 * PI * u)) / (2 * PI)) } return 1 },
      co(t) { return t < 3.05 ? 1.36 : t < 5.05 ? 1.1 : t < 6.95 ? 0.99 : tron(0.96, 0.92, muot((t - 7) / 1.6)) },
      sua(the, ta, vai) {
        const v = vai.nguoi, p = the.nguoi, s = this.quang(ta), q = TD(s), m = v.ai(ta), di = ta > 1.45 && ta < GIO_D.het ? kep((ta - 1.45) / 0.2) * kep((GIO_D.het - ta) / 0.2) : 0
        nin(vai.nui.m, the.nui, ta, this.D); the.nui.dat = 0; the.nui.nhinRot = 0; for (const o of [v.m, ...v.chuoi.map((c) => c.m)]) { o.x = q.x; o.y = q.y + 5 }
        p.hien = this.co(ta) * (1 - 0.32 * Math.max(...[3.05, 5.05, 6.95].map((t) => muot(1.6 - Math.abs(ta - t) / 0.2)))); const huong = q.tx < 0 ? -1 : 1, bu = (s * TD.dai) / (m.s * p.hien); diBo(p, bu * huong, di, 30); p.dx -= bu * huong; p.dat = 0.5; if (di > 0) p.gx = tron(p.gx, huong * 0.8, 0.8 * di)
        const S1 = the.sao; S1.dat = 0; S1.dy -= 3 * S(ta * 1.7); S1.rot += 2.4 * S(ta * 1.3); S1.hien = 1 + 0.12 * len(ta, 8.75, 0.5); S1.nhinRot *= 0.5
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g'); for (const c of x.vai.nguoi.chuoi) c.p.style.opacity = 0
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay(hien), v = 1 + 0.06 * S(ta * 2.2)
          s.innerHTML = h < 0.01 ? '' : ta < 8.75 ? [[-92, -70, 0, 24], [96, -44, 1.1, 30], [78, 70, 2.1, 20], [-86, 52, 3, 18]].map(([a, b, i, r]) => sao(700 + a, 168 + b, r * Math.max(0, S(ta * 2.1 + i * 1.6)) * h, '#efb52f')).join('') : Array.from({ length: 12 }, (_, i) => { const l = (150 + (i % 2) * 34) * v * h * (0.35 + 0.65 * len(ta, 8.75, 0.6)); return `<g transform="translate(700 168) rotate(${f(i * 30 + ta * 7)})">${mien(`M-5 0L${f(-l * 0.13)} ${f(-l)}L${f(l * 0.13)} ${f(-l)}L5 0Z`, '#f7dc8c')}</g>` }).join('')
          // Ba đám mây ở ba khúc quanh: đi vào mây, ra khỏi mây thì đã lớn thêm một tuổi.
          t.innerHTML = z < 0.01 ? '' : [[846, 856, 1.4, 0], [212, 682, 1.4, 2], [762, 506, 1.26, 4]].map(([X, Y, k, i]) => dam(X + 7 * S(ta * 0.9 + i), Y, k * z, M.trang, k * 1.3 * z)).join('')
        }
      },
    },
  })

  /** Khói phụt: mỗi cụm sinh ra ở giây t0, tính từ (x, y), bay sang trái và lên. */
  const cumKhoi = (ta, t0, x, y, r = 14, lau = 1.1, bay = 130) => { const u = (ta - t0) / lau; if (u <= 0 || u >= 1) return ''; const k = kep(u / 0.15) * kep((1 - u) / 0.4), v = 1 - (1 - u) ** 2; return cham(f(x - bay * v), f(y - bay * 0.55 * v), f(r * (0.7 + 1.3 * v) * k), '#c4baa7') + cham(f(x - bay * v - r * 1.1 * v), f(y - bay * 0.55 * v + r * 0.5), f(r * (0.5 + 0.8 * v) * k), '#d0c7b6') }
  const vachDuong = (q, y, dai1, cach, m, w) => { let d = ''; const n = Math.ceil(1300 / cach); for (let i = 0; i < n; i++) d += `M${f(vong(i * cach - q, n * cach) - 180)} ${y}h${dai1}`; return vach(d, m, w) }
  /** Mặt nước lượn sóng, trôi sang trái theo quãng q. */
  const matNuoc = (y, a, q, buoc, m, pha = 0) => { let d = 'M-10 1034'; for (let X = -10; X <= 1040; X += 25) d += `L${X} ${f(y + a * S(((X + q) / buoc) * 2 * PI + pha))}`; return mien(d + 'L1040 1034Z', m) }

  /* ================= 车: xe chạy, khói phụt ================= */
  const HX = 4.75, xeQ = (t) => 860 * Math.max(0, t - 1.35)
  Object.assign(CANH, {
    车: {
      lon: 4.4, dat: 778, D: 8.4, vai: { xe: { ai: 'xeoto', x: 608 } },
      dien: ['0.9 xe nhin phai', '1.9 xe nhin ta', '2.1 xe mat vui 1', '3.3 xe nhin phai', '3.95 xe nhin len', '4.1 xe mat ngu 0.9', '4.95 xe mat tron 0.75', '5 xe nhin trai', '5.9 xe nhin ta', '6.05 xe mat vui 1.3', '7.6 xe nhin phai'],
      sua(the, ta, vai) {
        const p = the.xe, k = giu(ta, 1.2, 8.1, 0.35), hit = giu(ta, 3.95, HX, 0.55) * (ta < HX ? 1 : 0); nin(vai.xe.m, p, ta, this.D); p.nhinRot = 0
        p.dat = 0; p.dy -= Math.abs(S(ta * 9.5)) * 1.3 * k; p.rot += 0.4 * S(ta * 9.5) * k - 2 * xung(ta, 1.25, 1.85) - 4.5 * hit; p.dx -= 5 * hit; p.q -= 0.05 * hit
        const v = ta - HX; if (v > 0) { p.rot += 5 * Math.exp(-v * 5) * C(v * 15) * kep(v / 0.05); p.dx += 11 * Math.exp(-v * 3) * S(kep(v / 0.5) * PI * 0.6 + 0.1); p.q += 0.13 * Math.exp(-v * 6) * S(v * 20 + 0.6); p.dy -= 7 * xung(ta, HX, HX + 0.3) }
      },
      dung(x) {
        for (const q of x.vai.xe.m.mon) if (q.thu === 3) q.sang = () => 0 // bánh đỏ là của 轮
        const s = x.el(x.sau, 'g'), g = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), q = xeQ(ta), X = x.vai.xe.m.raSan(the.xe, [-78, -19]); let k = ''
          for (let i = 0; i < 16; i++) { const t0 = 1.35 + i * 0.42; if (t0 < 7.5 && Math.abs(t0 - HX) > 0.25) k += cumKhoi(ta, t0, X[0] - 14, X[1], 23, 1.05, 135) }
          for (const [a, b, r] of [[0, 0, 62], [0.04, -62, 46], [0.07, 30, 44], [0.12, -20, 56]]) k += cumKhoi(ta, HX + a, X[0] - 40, X[1] + b, r, 1.5, 70)
          s.innerHTML = `<g opacity="${h}">${dam(vong(1010 - q * 0.05, 1500) - 220, 250, 1.05)}${hop(-20, 738, 1044, 900, 0, NHUA)}${E(608, 782, 330, 15, '#444d57')}${vachDuong(q, 852, 120, 260, M.trang, 12)}</g>`; g.innerHTML = `<g opacity="${h}">${k}</g>`
        }
      },
    },
  })

  /* ================= 船: tàu chở hàng ================= */
  Object.assign(NHAN_VAT, {
    tauhang: vat('Tàu chở hàng', 196, 106, goc([[-88, -46, 3], [-88, -104, 5], [-54, -104, 5], [-54, -46, 2], [56, -46, 6], [70, -60, 6], [103, -64, 5], [84, -12, 14], [70, 0, 8], [-78, 0, 12], [-94, -30, 8]]), { giua: 68, x: 12, y: -31, to: 1.6 }, () => [
      { lop: 'sau', thu: 2, goc: [-74, -104], ve: hop(-82, -128, -63, -100, 3, M.son) + hop(-82, -122, -63, -115, 0, M.trang) },
      { lop: 'than', thu: 0, goc: [-70, -46], ve: hop(-88, -105, -54, -47, 4, M.trang) + [-79, -66].map((X) => hop(X - 5, -97, X + 5, -86, 2, M.cham)).join('') + vach('M-85-76H-57', '#cdbfa3', 3) + [-79, -66].map((X) => cham(X, -63, 4, M.cham)).join('') },
      { lop: 'ao', thu: 1, goc: [0, 0], ve: mien('M-110-16H110V10H-110Z', M.son) + vach('M-92-39H48Q62-42 72-53H100', M.trang, 3) },
      ...[[-48, 0, M.nghe], [-14, 0, M.ngoc], [20, 0, M.cam], [-48, 1, M.lam], [-14, 1, '#c8553f'], [20, 1, M.trang], [-31, 2, M.luc]].map(([X, t, m], i) => ({ lop: 'sau', thu: 2 + (i / 3) | 0, goc: [X + 16, -46 - t * 19], ve: hop(X, -66 - t * 19.500, X + 32.500, -46 - t * 19.500, 2, m) + vach([8, 16, 24].map((a) => `M${X + a} ${-61 - t * 19.500}v10`).join(''), m === M.trang ? '#cdbfa3' : '#00000030', 2.4) })),
    ], { mau: { mau: M.cham } }),
  })
  const caNho = (X, Y, g, k, m) => `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)}) scale(${k})">${mien(outline([[20, 0], [10, -9], [-4, -9], [-16, -2, 0.6], [-27, -10, 0.4], [-25, 0, 0.6], [-27, 10, 0.4], [-16, 2, 0.6], [-4, 9], [10, 9]]), m)}${cham(10, -2, 2.4, M.muc)}</g>`
  Object.assign(CANH, {
    船: {
      lon: 4.2, dat: 800, D: 8.8, vai: { tau: { ai: 'tauhang', x: 482 } }, CA: 3.5,
      dien: ['0.9 tau nhin phai', '1.9 tau nhin ta', '2.1 tau mat vui 0.9', '3.4 tau nhin phai', '3.7 tau mat tron 1', '3.75 tau nhin len', '4.7 tau nhin xuong', '5.3 tau nhin ta', '5.4 tau mat vui 1.3', '7.3 tau nhin phai'],
      sua(the, ta, vai) { const p = the.tau, k = muot(ta / 0.9) * muot((this.D - ta) / 0.7); nin(vai.tau.m, p, ta, this.D); p.nhinRot = 0; p.gx *= 0.5; p.gy *= 0.5; p.dat = 0; p.dy += (4 * S(ta * 1.75) - 1) * k; p.rot += 2.3 * S(ta * 1.75 + 1.1) * k },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), q = ta * 150, X = x.vai.tau.m.raSan(the.tau, [-73, -130]), u = (ta - this.CA) / 1.15; let k = '', c = ''
          for (let i = 0; i < 12; i++) { const t0 = 0.8 + i * 0.62; k += cumKhoi(ta, t0, X[0], X[1], 17, 1.7, 118) }
          s.innerHTML = `<g opacity="${h}">${dam(vong(760 - ta * 26, 1300) - 130, 236, 0.95)}${k}</g>`
          if (u > 0 && u < 1) c = caNho(tron(978, 830, u), 800 - S(u * PI) * 420, tron(248, 100, u), 3.4, M.cam)
          for (const [t, X1] of [[this.CA, 966], [this.CA + 1.1, 836]]) { const v = (ta - t) / 0.5; if (v > 0 && v < 1) c += [-1, -0.4, 0.4, 1].map((a) => cham(f(X1 + a * 60 * v), f(770 - S(v * PI) * (82 - 34 * Math.abs(a))), f(12 * (1 - v * 0.6)), '#a9cfe0')).join('') }
          g.innerHTML = `<g opacity="${h}" transform="translate(0 ${f(260 * (1 - h))})">${matNuoc(752, 9, q * 0.7, 230, '#7fb3d0')}${c}${matNuoc(800, 12, q, 300, M.lam, 1.4)}${matNuoc(882, 12, q * 1.25, 360, '#477ba3', 3)}</g>`
        }
      },
    },
  })

  /* ================= 途: đang ở dọc đường ================= */
  const VAN = '#d0703a', CUA_EM = [-52, -56] // giữa bậu cửa sổ sau
  Object.assign(NHAN_VAT, {
    xekhach: vat('Xe khách nhỏ', 176, 100, goc([[-84, -100, 14], [60, -100, 26], [84, -56, 14], [87, -40, 8], [87, -14, 8], [-86, -14, 8], [-87, -70, 10]]), { giua: 46, x: 13, y: -36, to: 1.6 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -80], ve: mien('M-100-120H110V-54H-100Z', M.kem) + vach('M-100-54H110', M.trang, 4) },
      { lop: 'than', thu: 1, goc: [0, -74], ve: hop(-76, -92, -30, -57, 5, '#5d7f8c') + hop(-23, -92, 8, -57, 5, '#cfe4ea') + mien(goc([[15, -92, 5], [54, -92, 14], [73, -57, 6], [15, -57, 5]]), '#cfe4ea') },
      { lop: 'sau', thu: 2, goc: [0, -100], ve: hop(-6, -124, 32, -103, 3, GO) + vach('M4-124V-103M22-124V-103', GO_DAM, 3) + hop(-1, -139, 25, -125, 4, M.ngoc) + mien(outline([[36, -103], [36, -118], [46, -126], [58, -117], [59, -103]]), M.nghe) + vach('M42-126Q47-131 52-125', NGHE_DAM, 3) + vach('M-14-104H64M-10-104V-99M60-104V-99', '#6f6a62', 3.6) },
      { lop: 'than', thu: 1, goc: [80, -30], ve: E(84.500, -34, 3.500, 6, '#f6d488') + hop(-88, -20, 88, -13, 3, '#8d999c') },
      ...[-50, 50].map((X) => ({ lop: 'than', thu: 2, goc: [X, -18], ve: '', song: (g, t) => { g.innerHTML = cham(X, -18, 18, M.muc) + cham(X, -18, 9.5, M.bac) + `<g transform="translate(${X} -18) rotate(${f(tuQ(t) * 0.86)})">${vach('M-8 0H8M0-8V8', '#6f6a62', 3)}</g>` } })),
    ], { mau: { mau: VAN } }),
  })
  const tuQ = (t) => { const u = Math.max(0, t - 0.9); return u < 0.8 ? 325 * u * u / 0.8 * 0.8 : 208 + 520 * (u - 0.8) }
  const cotKm = (X, Y, so) => `<g transform="translate(${f(X)} ${Y})">${E(0, 0, 70, 9, '#00000018')}${mien('M-54 0V-112C-54-158 54-158 54-112V0Z', M.trang)}${mien('M-54-92V-112C-54-158 54-158 54-112V-92Z', M.son)}<text x="0" y="-46" text-anchor="middle" font-size="42" fill="${M.muc}">${so}</text><text x="0" y="-15" text-anchor="middle" font-size="28" fill="${M.muc}">km</text></g>`
  Object.assign(CANH, {
    途: {
      lon: 3.7, dat: 824, D: 9.6,
      vai: { c1: { ai: 'caythong', x: 0, y: 742, rieng: 1, lon: 0.86 }, c2: { ai: 'caytaotron', x: 0, y: 742, rieng: 1, lon: 0.86 }, c3: { ai: 'caythong', x: 0, y: 742, rieng: 1, lon: 0.72 }, c4: { ai: 'caytaotron', x: 0, y: 742, rieng: 1, lon: 0.74 }, xe: { ai: 'xekhach', x: 556 }, em: { ai: 'emtrai', x: 366, y: 700, rieng: 1, lon: 0.86 } },
      dien: ['0.9 xe nhin phai', '1.6 em nhin phai', '2.1 xe nhin ta', '2.35 em nhin xuong', '3 em nhin ta', '4.2 xe nhin trai', '5.1 xe nhin phai', '5.35 em nhin phai', '6 em mat tron 0.75', '6.2 em nhin xuong', '6.9 em mat ngu 2.2', '7.3 xe nhin ta', '7.4 xe mat vui 0.9'],
      sua(the, ta, vai) {
        const p = the.xe, q = tuQ(ta), D = this.D, k = giu(ta, 1, 9.3, 0.4), e = the.em, E1 = vai.em.m, X = vai.xe.m; nin(X, p, ta, D); p.nhinRot = 0; p.dy -= Math.abs(S(ta * 6.2)) * 1.2 * k; p.rot += 0.7 * S(ta * 3.1) * k
        // Hàng cây trôi ngược, cây nào cũng ngó theo xe.
        ;['c1', 'c2', 'c3', 'c4'].forEach((c, i) => { const m = vai[c].m, x = vong(120 + i * 390 - q * 0.62, 1560) - 260; m.x = x; const o = the[c]; o.hien = Math.min(nay((ta - 0.5 - i * 0.1) / 0.45), nay((D - 0.2 - ta) / 0.35)); o.gx = kep((556 - x) / 260, -1, 1); o.gy = 0.55; o.nhinRot = 0; o.rot = 1.6 * S(ta * 1.6 + i * 2) + 2.5 * kep((556 - x) / 400, -1, 1); o.dat = 0 })
        // Em trai thò đầu ra cửa sổ sau, cuối cùng ngả đầu xuống bậu cửa.
        const lo = nay((ta - 1.25) / 0.45) * (1 - muot((ta - 9) / 0.35)), chan = len(ta, 6.75, 0.6) * (1 - len(ta, 9, 0.3)), [x0, y0] = X.raSan(p, CUA_EM); E1.x = x0; E1.y = y0; e.hien = lo > 0.02 ? 1 : 0; e.dy = 26 + 72 * (1 - lo) + 15 * chan; e.dx = 0; e.rot += p.rot - 5 * giu(ta, 1.7, 2.9, 0.3) + 21 * chan; e.dat = 0; e.nhinRot *= 0.5; this.bau = y0; this.lo = lo
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), id = maId('cs'), c = x.el(x.el(x.truoc, 'clipPath', { id }), 'path'), m = x.vai.em.m, X = x.vai.xe.m, b = new Thoai(x.truoc, x.vai.em, { t: 3, a: ['Sắp tới chưa?', 2.5, { co: 62, x: 360, duoi: 130, cao: -6 }] }); m.g.setAttribute('clip-path', `url(#${id})`)
        return (ta, the, { hien }) => {
          const h = kep(hien), q = tuQ(ta); s.innerHTML = `<g opacity="${h}">${dam(vong(900 - q * 0.05, 1400) - 200, 190, 0.8)}${hop(-20, 730, 1044, 800, 0, '#a8b98f')}${hop(-20, 780, 1044, 892, 0, '#cdbd9b')}${vachDuong(q, 858, 90, 220, M.trang, 9)}</g>`
          const P = (q) => m.vaoRieng(the.em, X.raSan(the.xe, q)).map(f).join(' '); c.setAttribute('d', `M${P([CUA_EM[0] - 60, -56])}L${P([CUA_EM[0] - 60, -190])}L${P([CUA_EM[0] + 90, -190])}L${P([CUA_EM[0] + 90, -56])}Z`)
          // Hai bàn tay bám bậu cửa, và cột cây số ven đường.
          const tay = this.lo > 0.6 ? [-70, -36].map((a) => { const [u, v] = X.raSan(the.xe, [a, -55]); return `<g stroke="${GIAY}" stroke-width="4">${E(u, v, 17, 11, M.muc)}</g>` }).join('') : ''
          g.innerHTML = tay + `<g opacity="${h}">${[[2.75, 128], [6.15, 127]].map(([t, so]) => { const X = 512 - (q - tuQ(t)) * 1.0; return X > -90 && X < 1110 ? cotKm(X, 996, so) : '' }).join('')}</g>`; b.ve(ta)
        }
      },
    },
  })

  /* ================= 街: phố đông vui ================= */
  const SANG = '#f9d98a'
  /** Một toà nhà: rộng w, cao c, màu m, màu ô cửa tắt đèn t. hang, cot: số hàng và cột cửa sổ, tu: hàng cửa sổ bắt đầu ở độ cao này. dau: thứ tự bật đèn. */
  const toaNha = (ten, w, c, m, t, { D, hang = 3, cot = 3, y = c * 0.8, tu = y - 16, dau = 0, them = '', to = 1.32 }) => vat(ten, w, c, D ?? goc([[-w / 2, -c, 3], [w / 2, -c - 0.5, 3], [w / 2, 0, 1], [-w / 2, 0, 1]]), { x: w * 0.215, y: -y, to }, () => [
    { lop: 'than', thu: 0, goc: [0, -c / 2], ve: '', song: (g, ta) => { let d = ''; const b = (w - 8) / cot, k = (tu - 30) / hang; for (let i = 0; i < hang; i++) for (let j = 0; j < cot; j++) { const n = (i * cot + j) * 7 % (hang * cot), s = ta > 1.1 + dau * 0.16 + n * 0.17 && !(ta > 5 && (n + dau) % 5 === 0 && ta < 6.2); d += hop(-w / 2 + 4 + j * b + b * 0.18, -tu + i * k + k * 0.16, -w / 2 + 4 + (j + 1) * b - b * 0.18, -tu + (i + 1) * k - k * 0.2, 1.5, s ? SANG : t) } g.innerHTML = d } },
    { lop: 'than', thu: 1, goc: [0, 0], ve: them },
  ], { mau: { mau: m } })
  const maiHien = (w, m, y = -23) => Array.from({ length: 6 }, (_, i) => mien(`M${f(-w / 2 + (i * w) / 6)} ${y}h${f(w / 6)}v7q${f(-w / 12)} 5 ${f(-w / 6)} 0Z`, i % 2 ? M.trang : m)).join(''), bien = (w, chu, m, co, y) => hop(-w / 2, y - 10, w / 2, y + 2, 2, m) + `<text x="0" y="${y - 0.6}" text-anchor="middle" font-size="${co}" fill="${M.trang}">${chu}</text>`
  Object.assign(NHAN_VAT, {
    nhado: toaNha('Nhà cao đỏ', 44, 132, '#c8604a', '#93402f', { dau: 0, hang: 4, cot: 3, them: hop(-16, -14, 16, 0, 1, '#f9d98a') + maiHien(44, M.ngoc) + bien(38, 'PHỞ', M.ngoc, 10, -24) }),
    nhaxanh: toaNha('Nhà cao xanh', 40, 184, M.lam, '#3f6d90', { dau: 2, hang: 7, cot: 3, D: goc([[-20, -168, 2], [-10, -168, 1], [-10, -184, 2], [10, -184, 2], [10, -168, 1], [20, -168, 2], [20, 0, 1], [-20, 0, 1]]), y: 152, them: hop(-9, -20, 9, 0, 2, '#2f5471') + vach('M0-20V0', M.lam, 2) }),
    nhacu: toaNha('Nhà cũ bé tí', 40, 60, '#f3e3bd', '#a08a62', { dau: 5, hang: 0, cot: 1, D: goc([[-23, -36, 3], [-13, -58, 4], [13, -59, 4], [23, -37, 3], [16, -35, 1], [16, 0, 1], [-16, 0, 1], [-16, -35, 1]]), y: 26, to: 1.3, them: mien(goc([[-23, -36, 3], [-13, -58, 4], [13, -59, 4], [23, -37, 3]]), '#b1482f') + vach('M-14-37L-8-57M0-37V-57M14-37L8-57', '#8c3322', 2) + hop(-6, -15, 6, 0, 2, GO_DAM) }),
    nhavang: toaNha('Nhà cao vàng', 42, 158, M.nghe, '#a87520', { dau: 1, hang: 5, cot: 3, them: hop(-15, -14, 15, 0, 1, '#f9d98a') + maiHien(42, M.son) + bien(38, 'CÀ PHÊ', GO_DAM, 8.6, -24) }),
    nhangoc: toaNha('Nhà cao ngọc', 38, 196, M.ngoc, '#265a53', { dau: 3, hang: 7, cot: 2, D: goc([[-19, -172, 2], [0, -196, 3], [19, -172, 2], [19, 0, 1], [-19, 0, 1]]), y: 156, them: hop(-8, -20, 8, 0, 2, '#1f4a45') }),
    nhahong: toaNha('Nhà cao hồng', 46, 118, '#c98193', '#96566a', { dau: 4, hang: 3, cot: 3, D: goc([[-23, -106, 2], [-17, -118, 5], [17, -118, 5], [23, -106, 2], [23, 0, 1], [-23, 0, 1]]), y: 94, them: hop(-10, -20, 10, 0, 2, '#7d4256') + cham(-6, -10, 1.6, SANG) }),
  })
  const PHO = [['a', 'nhado', 124, 0], ['b', 'nhaxanh', 288, 1.3], ['c', 'nhacu', 442, 2.6], ['d', 'nhangoc', 582, 0.7], ['e', 'nhavang', 736, 2], ['h', 'nhahong', 902, 3.2]]
  Object.assign(CANH, {
    街: {
      lon: 3.72, dat: 838, D: 9,
      vai: { ...Object.fromEntries(PHO.map(([k, ai, x]) => [k, { ai, x }])), p1: { ai: 'coay', x: -90, y: 962, rieng: 1, lon: 0.4 }, p2: { ai: 'anhay', x: 1110, y: 978, rieng: 1, lon: 0.42 }, p3: { ai: 'emtrai', x: -60, y: 988, rieng: 1, lon: 0.62 } },
      dien: ['1 a nhin phai', '1.2 b nhin trai', '1.3 d nhin phai', '1.4 e nhin trai', '1.5 h nhin trai', '1.7 a mat vui 1', '1.8 e mat vui 0.9', '2.1 h nhin ta', '2.2 b nhin ta', '2.3 d mat vui 0.9', '2.6 a nhin xuong', '3.1 c nhin trai', '3.6 c nhin len', '3.95 c nhin phai', '4.4 c mat ngu 1.3', '4.5 b nhin xuong', '4.55 d nhin xuong', '4.7 d nhin trai', '4.8 b nhin phai', '5.2 b mat vui 1', '5.3 d mat vui 1', '5.75 c nhin ta', '5.8 c mat vui 1.2', '5.6 e nhin trai', '6.4 h mat vui 1', '6.5 a nhin ta', '6.6 a mat vui 0.9', '6.9 e nhin ta', '7.1 b nhin ta', '7.1 d nhin ta', '7.2 e mat vui 0.8'],
      sua(the, ta, vai) {
        const D = this.D, k = giu(ta, 1, 8.5, 0.4); for (const [c, , , pha] of PHO) { const p = the[c], u = S(ta * 4.4 + pha); p.nhinRot *= 0.4; p.dat = 0; p.gx *= 0.3; if (c !== 'c' || ta < 3.7 || ta > 6.4) { p.q += 0.022 * u * k; p.rot += 0.9 * S(ta * 2.2 + pha) * k } }
        // Nhà cũ nhón chân cho bằng hai bên, run run, rồi rơi phịch xuống.
        const c = the.c, n = nay((ta - 4.15) / 0.5) * (ta < 5.55 ? 1 : 0) + (ta >= 5.55 ? 1 - muot((ta - 5.55) / 0.16) : 0); c.q += 0.1 * giu(ta, 3.85, 4.2, 0.14) - 0.2 * n + 0.16 * rung(ta, 5.71, 20, 6); c.dy -= 13 * n; c.rot += 1.5 * S(ta * 34) * n; this.n = n
        const di = (v, x0, x1, a, b) => { const p = the[v], m = vai[v].m, u = kep((ta - a) / (b - a)), X = tron(x0, x1, u), q = (X - x0) / m.s; p.hien = u > 0 && u < 1 ? 1 : 0; m.x = X; DO_CANH.diBo(p, q, 1, 26); p.dx -= q; p.gx = Math.sign(x1 - x0) * 0.8; p.nhinRot = 0 }
        di('p1', -90, 1110, 1.1, 6.6); di('p2', 1110, -90, 2, 8.4); di('p3', -70, 1100, 3.4, 8.2)
      },
      dung(x) {
        const s = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien); let l = ''; if (this.n > 0.02) for (const a of [-10, 10]) { const [X, Y] = x.vai.c.m.raSan(the.c, [a, -2]); l += vach(`M${f(X)} ${f(Y)}L${f(442 + a * 3.9)} 836h11`, GO_DAM, 11) }
          s.innerHTML = `<g opacity="${h}">${hop(-20, 832, 1044, 872, 0, '#cdc0a6')}${hop(-20, 868, 1044, 1040, 0, '#a59c8b')}</g>${l}`
        }
      },
    },
  })

  /* ================= 桥: cây cầu vòm ================= */
  const CL = 4, NUOC_Y = 800, matCau = (X) => 668 - 224 * (1 - ((X - 512) / 452) ** 2), gamCau = (X) => 800 - 254 * Math.sqrt(Math.max(0, 1 - ((X - 512) / 300) ** 2)), GACH = '#bf7450', GACH_DAM = '#99543a'
  const dayX = (a, b, n) => Array.from({ length: n + 1 }, (_, i) => a + ((b - a) * i) / n), VIEN_CAU = [...dayX(62, 962, 36).map((X) => [X, matCau(X)]), [962, 850], [812, 850], ...dayX(812, 212, 36).map((X) => [X, gamCau(X)]), [212, 850], [62, 850]], cauR = ([X, Y]) => [(X - 512) / CL, (Y - 850) / CL]
  Object.assign(NHAN_VAT, {
    cauvom: vat('Cây cầu vòm', 225, 104, 'M' + VIEN_CAU.map((q) => cauR(q).map(f).join(' ')).join('L') + 'Z', { x: 14, y: -86.5, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [0, -60], ve: vach('M' + dayX(222, 802, 30).map((X) => cauR([X, 800 - (800 - gamCau(X)) * 1.0 - 8]).map(f).join(' ')).join('L'), GACH_DAM, 4) + vach([[120, 752, 40], [178, 716, 36], [140, 796, 40], [850, 756, 40], [810, 712, 36], [872, 800, 40], [286, 596, 34], [700, 590, 34]].map(([X, Y, l]) => `M${cauR([X, Y]).map(f).join(' ')}h${l / CL}`).join(''), GACH_DAM, 3.4) },
      { lop: 'than', thu: 1, goc: [0, -100], ve: vach('M' + dayX(66, 958, 36).map((X) => cauR([X, matCau(X) + 7]).map(f).join(' ')).join('L'), M.kem, 4.6) },
    ], { mau: { mau: GACH } }),
  })
  Object.assign(CANH, {
    桥: {
      lon: CL, dat: 850, D: 9.6, vai: { cau: { ai: 'cauvom', x: 512 }, muc: { x: 130, y: 660, lon: 0.6 } },
      dien: ['0.9 cau nhin trai', '1 muc nhin phai', '1.9 cau nhin len', '3.6 cau mat tron 0.4', '4 cau mat vui 1.9', '4.35 muc giatminh', '4.5 muc nhin xuong', '5.2 muc mat vui 0.9', '6 cau nhin phai', '6.1 muc nhin phai', '7.7 cau nhin ta', '7.75 cau mat vui 0.9', '7.8 muc nhin ta', '7.9 muc vay T 2', '8 muc mat vui 1'],
      di: (t) => 0.46 * muot((t - 1.15) / 3) * 0.35 + 0.46 * 0.65 * kep((t - 1.15) / 3) + 0.54 * (0.5 * muot((t - 5.75) / 1.9) + 0.5 * kep((t - 5.75) / 1.9)),
      sua(the, ta, vai) {
        const c = the.cau, p = the.muc, m = vai.muc.m, X = tron(130, 894, this.di(ta)), dang = giu(ta, 1.15, 4.2, 0.15) + giu(ta, 5.75, 7.65, 0.15), cuoi = giu(ta, 3.95, 5.8, 0.3); nin(vai.cau.m, c, ta, this.D); c.nhinRot = 0; c.dat = 0; c.gx *= 0.8; c.gy *= 0.55
        if (ta > 1.9 && ta < 7.6) c.gx = kep((X - 512) / 260, -1, 1); c.rot += 0.7 * S(ta * 26) * cuoi; c.dy -= 1.1 * Math.abs(S(ta * 13)) * cuoi
        const [, Y] = vai.cau.m.raSan(c, cauR([X, matCau(kep(X, 62, 962))])); m.x = X; m.y = Y - 5; const q = (X - 130) / m.s; diBo(p, q, dang, 32); p.dx -= q; p.rot += 3.5 * S(ta * 13) * cuoi; p.dat = 0.7; p.dy -= 5 * Math.abs(S(ta * 13)) * cuoi
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), len1 = (q) => x.vai.cau.m.raSan(the.cau, cauR(q)), cot = dayX(82, 942, 14).map((X) => { const a = len1([X, matCau(X) + 4]), b = len1([X, matCau(X) - 46 * h]); return `M${f(a[0])} ${f(a[1])}L${f(b[0])} ${f(b[1])}` }).join(''), tay = 'M' + dayX(82, 942, 28).map((X) => len1([X, matCau(X) - 46 * h]).map(f).join(' ')).join('L')
          s.innerHTML = `<g opacity="${h}">${mien('M-20 1040V672Q40 656 78 676Q132 742 236 860L236 1040Z', '#a8b98f')}${mien('M1044 1040V672Q984 656 946 676Q892 742 788 860L788 1040Z', '#a8b98f')}${vach(cot, GACH_DAM, 7)}${vach(tay, GACH_DAM, 9)}</g>`
          // Bóng cầu lung linh dưới nước.
          const bong = (X, Y) => { const y = NUOC_Y + 26 + (NUOC_Y + 10 - Y) * 0.42; return `${f(X + 7 * S(y * 0.09 + ta * 2.4) * kep((y - 815) / 40))} ${f(y)}` }, B = 'M' + [...dayX(110, 914, 40).map((X) => bong(X, matCau(X) + 20)), ...dayX(812, 212, 40).map((X) => bong(X, gamCau(X)))].join('L') + 'Z'
          g.innerHTML = `<g opacity="${h}" transform="translate(0 ${f(230 * (1 - h))})">${matNuoc(NUOC_Y, 6, ta * 46, 240, M.lam)}${mien(B, '#416f94', 'opacity="0.6"')}${vach([[150, 930, 90], [420, 984, 120], [700, 940, 84], [860, 990, 80], [470, 872, 84]].map(([X, Y, l], i) => `M${f(X + 14 * S(ta * 1.3 + i * 2))} ${Y}h${l}`).join(''), '#a9cfe0', 7)}</g>`
        }
      },
    },
  })

  /* ================= 航: thuyền, tàu thuỷ, máy bay ================= */
  /** Mũ thuyền trưởng. */
  DO_THEM.mutau = () => [{ lop: 'truoc', thu: 1, goc: [0, -96], lac: 0.4, vien: 1, ve: mien(outline([[-30, -92, 0.6], [-44, -112, 0.8], [-26, -128], [2, -131], [30, -127], [45, -111, 0.8], [30, -92, 0.6], [0, -88]]), M.trang) + mien('M-31-97Q0-87 31-97L30-86Q0-76-30-86Z', M.cham) + mien('M-27-86Q2-77 29-86C38-83 40-76 34-73C20-77-10-78-22-75C-30-77-31-82-27-86Z', M.muc) + cham(0, -103, 6.5, M.nghe) }]
  Object.assign(NHAN_VAT, {
    thuyennho: vat('Thuyền nhỏ', 164, 50, goc([[-82, -50, 5], [-56, -35, 14], [54, -35, 14], [82, -54, 5], [60, -4, 18], [44, 0, 8], [-46, 0, 8], [-62, -4, 18]]), { giua: 46, x: 11.5, y: -21, to: 1.45 }, () => [{ lop: 'ao', thu: 0, goc: [0, -30], ve: vach('M-84-47Q-58-29 0-29T84-50', '#c99257', 5.500) + vach('M-66-13H34', GO_DAM, 3) }], { mau: { mau: GO } }),
    tauthuy: vat('Tàu thuỷ', 184, 92, goc([[-88, -40, 4], [-52, -40, 2], [-52, -76, 5], [30, -76, 5], [36, -42, 2], [62, -44, 6], [94, -54, 5], [72, 0, 14], [-74, 0, 14]]), { giua: 52, x: 12.5, y: -24, to: 1.55 }, () => [
      { lop: 'than', thu: 0, goc: [-8, -40], ve: mien(goc([[-52, -76, 5], [30, -76, 5], [36, -41, 2], [-52, -41, 2]]), M.trang) + [-38, -18, 2].map((X) => cham(X, -57, 6.5, M.lam)).join('') + vach('M-49-70H30', '#cdbfa3', 3) },
      { lop: 'sau', thu: 1, goc: [-38, -76], ve: hop(-48, -108, -28, -74, 3, M.son) + hop(-48, -101, -28, -93, 0, M.trang) },
      { lop: 'ao', thu: 1, goc: [0, 0], ve: vach('M-90-34H60Q76-36 92-46', M.trang, 3.4) + mien('M-100-10H100V8H-100Z', M.son) },
    ], { mau: { mau: M.cham } }),
    maybay: vat('Máy bay', 192, 84, outline([[-92, -84, 0.4], [-74, -82, 0.5], [-52, -50, 0.6], [-20, -50], [34, -50], [70, -42], [94, -24, 0.8], [80, -8], [40, -1], [-20, -4], [-62, -20], [-84, -36, 0.6]]), { giua: 58, x: 12.5, y: -27, to: 1.55 }, () => [
      { lop: 'ao', thu: 0, goc: [-80, -70], ve: mien('M-100-90H-70L-58-66L-90-60Z', M.son) + mien('M-100-9Q0-14 100-13V6H-100Z', M.lam) },
      { lop: 'than', thu: 1, goc: [0, -20], ve: [-46, -30].map((X) => cham(X, -36, 4.6, M.lam)).join('') + mien(goc([[-20, -22, 6], [24, -22, 6], [-20, 18, 5], [-46, 18, 5]]), M.lam) + mien(goc([[-88, -46, 3], [-66, -42, 3], [-84, -24, 3], [-100, -24, 3]]), M.lam) },
    ], { mau: { mau: M.trang }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    航: {
      lon: 4, dat: 790, D: 11, H1: 2.95, H2: 6.1,
      vai: { muc: { x: 490, y: 700, lon: 0.68, them: ['mutau'] }, tau: { ai: 'thuyennho', x: 512, hoa: [{ ai: 'tauthuy', t: 2.95, giay: 0.9 }, { ai: 'maybay', t: 6.1, giay: 0.9 }] } },
      dien: ['0.9 tau nhin phai', '1 muc nhin phai', '2.2 tau nhin ta', '3.9 tau nhin ta', '4 tau mat vui 1', '4 muc nhin ta', '4.05 muc mat vui 1', '5.1 tau nhin phai', '5.15 muc nhin phai', '6.05 muc mat tron 1', '7.1 tau nhin len', '7.6 tau nhin ta', '7.7 tau mat vui 1.4', '7.9 muc nhin ta', '8 muc vay T 4', '8.1 muc mat vui 1.7', '10 muc nhin phai'],
      sua(the, ta, vai) {
        const D = this.D, k = muot(ta / 0.9) * muot((D - ta) / 0.7), p = the.tau, m = the.muc, T = vai.tau, M1 = vai.muc.m, a = len(ta, 2.95, 0.9), b = len(ta, 6.1, 0.9), bien = 1 - b, V = T.ai(ta); p.nhinRot = 0; p.dat = 0; m.dat = 0; m.nhinRot *= 0.5
        for (const o of [T.m, ...T.chuoi.map((c) => c.m)]) nin(o, p, 0, D); const bay = len(ta, 6.2, 1.4); T.m.y = T.chuoi[0].m.y = T.chuoi[1].m.y = 790 - 8 + a * 18 * bien - 176 * bay
        p.dy += (3.4 * S(ta * 1.9) * bien + 3 * S(ta * 1.4) * b) * k; p.rot += (2.6 * S(ta * 1.9 + 1) * bien + (-15 * bay + 9 * len(ta, 9.3, 1.2) + 1.6 * S(ta * 1.4 + 1)) * b) * k; const cheo = S((ta - 1.2) * 4.4) * giu(ta, 1.2, 2.8, 0.2); p.dx += 3 * cheo; this.cheo = cheo
        // Chỗ ngồi lái trên từng thứ.
        const G = [[-10, -21], [-2, -61], [8, -35]], g = [0, 1].map((i) => tron(tron(G[0][i], G[1][i], a), G[2][i], b)), [X, Y] = T.m.raSan(p, g); M1.x = X; M1.y = Y; m.rot += p.rot + 7 * cheo; m.dy = 0; m.bong = 0
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), b = len(ta, 6.1, 1.3), q = ta * 190 + 90 * Math.max(0, ta - 3), T = x.vai.tau, X = T.m.raSan(the.tau, [-38, -112]); let k = '', m = ''
          for (let i = 0; i < 6; i++) { const t0 = 3.9 + i * 0.42; if (t0 < 6) k += cumKhoi(ta, t0, X[0], X[1], 15, 1.2, 110) }
          // Mây: trên biển chỉ một đám xa, lên trời thì mây trôi ngược và chìm dần xuống.
          const v = Math.max(0, ta - 6.1); s.innerHTML = `<g opacity="${h}">${dam(vong(900 - ta * 30 - v * 210, 1500) - 120, 176, 0.75)}${b > 0 ? [[1180, 380, 0.85, 250], [1500, 820, 1.1, 330]].map(([a, y, z, w]) => dam(vong(a - v * w, 1500) - 230, y, z)).join('') : ''}${k}</g>`
          if (b > 0) m = [[1260, 960, 1.75, 470], [1900, 1000, 1.9, 470], [1580, 985, 1.5, 470]].map(([a, y, z, w]) => dam(vong(a - v * w, 1900) - 330, y + 260 * (1 - b), z)).join('')
          const c = the.tau, M1 = x.vai.muc.m, z = giu(ta, 0.85, 2.9, 0.25); let ch = ''
          if (z > 0.02) { const H = M1.raSan(the.muc, [40, -36]), L = 16 + 32 * this.cheo; ch = `<g transform="translate(${f(H[0])} ${f(H[1])}) rotate(${f(L)}) scale(${z.toFixed(2)})">${vach('M0-70V150', '#d3a468', 13)}${mien(outline([[-9, 132], [9, 132], [23, 168], [18, 222], [-18, 222], [-23, 168]]), '#d3a468')}${E(0, 0, 15, 12, M.muc, `stroke="${GIAY}" stroke-width="4"`)}</g>` }
          g.innerHTML = `<g opacity="${h}">${ch}<g transform="translate(0 ${f(260 * (1 - h) + 420 * b)}) rotate(${f(7 * b)} 512 800)">${matNuoc(752, 9, q * 0.7, 230, '#7fb3d0')}${matNuoc(796, 12, q, 300, M.lam, 1.4)}${matNuoc(884, 12, q * 1.25, 360, '#477ba3', 3)}</g>${m}</g>`
        }
      },
    },
  })
}
