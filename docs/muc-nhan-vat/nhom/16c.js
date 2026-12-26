/* 16 (phần ba). CƠ THỂ: BÀN TAY, BÀN CHÂN, BỘ PHẬN BÊN TRONG: 掌指脚血胃肠心胆脑骨肌皮.
   Cho nhóm khác:
     NHAN_VAT.bantay, banchan          bàn tay, bàn chân to của cậu bé, có mắt
     NHAN_VAT.thanhnien, giaosu        anh thanh niên lực lưỡng (người), Mực giáo sư
     NHAN_VAT.giotmau, daday, ruot, traitim, tuimat, bonao, khucxuong, quachuoi
     DO_CANH.banTay(m, { co, xoe, lac, do })   dáng bàn tay: co là độ gập từng ngón [út, áp út, giữa, trỏ, cái] từ 0 (duỗi) tới 1 (nắm)
     DO_CANH.banChan(m, { co, lac, do })       dáng bàn chân: co, lac của năm ngón [cái … út] */
{
  const M = MAU_SAC, { goc } = DO_CANH, DA = '#dc9f6e', NEP = '#b5734a'
  const E = (x, y, rx, ry, m, them = '') => `<ellipse cx="${f(x)}" cy="${f(y)}" rx="${f(rx)}" ry="${f(ry)}" fill="${m}" ${them}/>`
  const len = (t, a, d) => muot((t - a) / d), khoang = (t, a, b, r = 0.3) => muot((t - a) / r) * muot((b - t) / r), xung = (t, a, b) => (t <= a || t >= b ? 0 : S(((t - a) / (b - a)) * PI))
  /** Rung tắt dần từ giây a. */
  const rung = (t, a, w = 17, k = 6) => (t < a ? 0 : Math.exp(-(t - a) * k) * S((t - a) * w))
  const sua1 = (e, d) => { if (e.cu !== d) e.innerHTML = e.cu = d }
  const doiThan = (m, d) => { if (m.dD !== d) m.than.setAttribute('d', (m.dD = d)) }
  const mon = (m, ten) => m.mon.find((q) => q.ten === ten).g
  /** Hình của một vật đã có, để đặt vào cảnh như đồ. */
  const hinh = (ten) => mien(NHAN_VAT[ten].than.D, NHAN_VAT[ten].mau.mau) + NHAN_VAT[ten].mon('mau').map((q) => q.ve).join('')
  const noiDiem = (P) => P.map(([x, y]) => `${f(x)} ${f(y)}`).join('L')
  /** Đưa bàn tay của một vai tới điểm [X, Y] trên sân. u: mức theo từ 0 tới 1. */
  const tayToi = (vai, the, ten, tay, P, u = 1, o = {}) => { if (u <= 0) return; const p = the[ten]; p.tay[tay] = { ...phaTay(p.tay[tay], { c: vai[ten].m.vaoRieng(p, P), k: 0.7, ...o }, u), nghi: u < 0.5 ? undefined : false } }
  /** Bác sĩ vươn tua chỉ vào điểm P từ giây a, chọc nhẹ hai cái theo hướng (ux, uy), giây b thì rút về. */
  const chiVao = (vai, the, ten, tay, [X, Y], ta, a, b, [ux, uy] = [1, 0]) => {
    const n = (ta - a - 0.38) / 0.36, lui = n > 0 && n < 2 ? 30 * S(n * PI) ** 2 : 0
    tayToi(vai, the, ten, tay, [X - ux * lui, Y - uy * lui], Math.min(nay((ta - a) / 0.38), 1 - muot((ta - b) / 0.4)), { k: 0.4, chi: 1 })
    the[ten].rot += 2.5 * khoang(ta, a, b, 0.35)
  }
  /** Vai `ten` chui ra từ điểm [X, Y] trên sân lúc giây a, bay tới chỗ của nó mất d giây, giây b thì chui ngược về. */
  const chuiRa = (vai, the, ten, [X, Y], ta, a, d, b, { cao = 90, dv = 0.6 } = {}) => {
    const p = the[ten], m = vai[ten].m, u = (ta - a) / d, v = (ta - b) / dv; if (u <= 0 || v >= 1) { p.hien = 0; return 0 }
    const w = muot(u) * (1 - muot(v)), h = v > 0 ? tron(1, 0.06, muot(v)) : tron(0.06, 1, nay(u ** 1.5)), y0 = m.y + m.tam * m.s
    p.hien = h; p.dx += (tron(X, m.x, w) - m.x) / m.s; p.dy += (tron(Y, y0, w) - cao * S(w * PI) - m.tam * m.s * h - m.y) / m.s; p.dat *= muot((w - 0.8) / 0.2); return w
  }

  /* ================= BÀN TAY =================
     Tay phải của cậu bé, lòng bàn tay nhìn ra ta. Cao 150, cổ tay ở y = 0. */
  const NGON = [{ b: [-25, -84], a: -19, L: 40, w: 6.7 }, { b: [-9, -91], a: -7, L: 53, w: 7.4 }, { b: [8, -92.5], a: 3, L: 58, w: 7.6 }, { b: [24, -87], a: 13, L: 51, w: 7.5 }]
  /** Điểm quanh một ngón: đi lên bên trái, vòng đầu ngón, xuống bên phải. */
  const quanhNgon = ({ b, w }, goc, dai, phinh = 0) => {
    const a = (goc * PI) / 180, q = (l, k) => [b[0] + S(a) * l + C(a) * k, b[1] - C(a) * l + S(a) * k], r = w * 0.9
    return [q(dai * 0.12, -w), q(dai * 0.42, -w * 0.98), q(dai * 0.64, -w * (0.95 + phinh)), q(dai - r, -r * (1 + phinh)), q(dai - r * 0.28, -r * 0.7), q(dai, 0), q(dai - r * 0.28, r * 0.7), q(dai - r, r * (1 + phinh)), q(dai * 0.64, w * (0.95 + phinh)), q(dai * 0.42, w * 0.98), q(dai * 0.12, w)]
  }
  /** Ngón gập c (0 duỗi, 1 nắm) nhìn từ phía lòng bàn tay: ba đốt gập về phía ta. dinh: chỗ cao nhất còn thấy, mut: đầu ngón. */
  const gapNgon = (c, L) => { const a = c * 1.62, b = a + c * 1.8, e = b + c * 1.05, p = 0.45 * C(a), q = p + 0.32 * C(b), r = q + 0.23 * C(e); return { dinh: L * Math.max(p, q, r, 0) + 7 * Math.min(1, c * 1.6), mut: L * r } }
  const gocNgon = (i, st) => NGON[i].a * (st.xoe ?? 1) * (1 - 0.72 * (st.co?.[i] ?? 0)) + (st.lac?.[i] ?? 0)
  /** Ngón cái: gốc, khớp, đầu ngón. Gập thì quay vào lòng bàn tay. */
  const CAI = [[15, -27], [44, -44], [63, -83]]
  const cong2 = (a, b, c, t) => [0, 1].map((i) => (1 - t) ** 2 * a[i] + 2 * t * (1 - t) * b[i] + t * t * c[i])
  const canhCai = ([a, b, c], w0, w1, T) => { const L = [], R = []; let P, d; for (const t of T) { P = cong2(a, b, c, t); const x = (1 - t) * (b[0] - a[0]) + t * (c[0] - b[0]), y = (1 - t) * (b[1] - a[1]) + t * (c[1] - b[1]), l = Math.hypot(x, y) || 1, w = tron(w0, w1, t); d = [x / l, y / l]; L.push([P[0] + d[1] * w, P[1] - d[0] * w]); R.unshift([P[0] - d[1] * w, P[1] + d[0] * w]) } const m = [-0.75, 0, 0.75].map((k) => [P[0] + (d[0] * C(k) + d[1] * -S(k)) * w1 * 0.96, P[1] + (d[1] * C(k) + d[0] * S(k)) * w1 * 0.96]); return [L, m, R] }
  const vienTay = (st = {}) => {
    const co = st.co ?? [0, 0, 0, 0, 0], P = [[-17.5, 0, 0.5], [-18, -16], [-24, -30], [-31.5, -50], [-33.500, -70]], k = co[4]
    NGON.forEach((n, i) => { P.push(...quanhNgon(n, gocNgon(i, st), gapNgon(co[i], n.L).dinh)); if (i < 3) { const a = n.b, b = NGON[i + 1].b; P.push([(a[0] + b[0]) / 2, (a[1] + b[1]) / 2 + 2 - 4 * Math.max(co[i], co[i + 1]), 0.5]) } })
    const z = muot(k / 0.55), cai = [CAI[0], [tron(CAI[1][0], 36, z), CAI[1][1]], [tron(CAI[2][0], 35, z) + (st.lac?.[4] ?? 0), tron(CAI[2][1], -63, z)]], [L, m, R] = canhCai(cai, 10.5, 7.6, [0.62, 0.8, 0.94])
    P.push([34, -72, 0.9], [38.5, -64, 0.7], ...L, ...m, ...R, [38, -31], [24, -17], [18.500, -8], [17.5, 0, 0.5]); return outline(P)
  }
  /** Các mảng nằm trên lòng bàn tay: ngón đang gập, ngón cái vắt ngang. */
  const ngonGap = (st) => {
    let d = ''
    NGON.forEach((n, i) => {
      const c = st.co?.[i] ?? 0; if (c < 0.42) return; const { dinh, mut } = gapNgon(c, n.L), a = (gocNgon(i, st) * PI) / 180, w = n.w * 1.05, q = (l, k) => [n.b[0] + S(a) * l + C(a) * k, n.b[1] - C(a) * l + S(a) * k]
      const P = [q(dinh - 5, -w), q(mut + 2, -w), ...[-0.72, 0, 0.72].map((k) => q(mut - w * C(k) * 0.9, w * S(k))), q(mut + 2, w), q(dinh - 5, w)], r = `M${noiDiem([P[0], P[1]])}Q${noiDiem([q(mut - w * 0.95, -w * 0.95)]).replace('L', ' ')} ${noiDiem([q(mut - w, 0)])}Q${noiDiem([q(mut - w * 0.95, w * 0.95)])} ${noiDiem([q(mut + 2, w)])}L${noiDiem([q(dinh - 5, w)])}`
      d += `<g opacity="${f(kep((c - 0.42) / 0.2) * 10) / 10}">${mien(r + 'Z', st.do?.[i] ? M.son : 'var(--muc)')}${vach(r, NEP, 2)}</g>`
    })
    const k = st.co?.[4] ?? 0; if (k > 0.3) {
      const u = muot((k - 0.3) / 0.7), a = [24, -30], b = [tron(42, 40, u), tron(-56, -62, u)], c = [tron(44, -5, u), tron(-74, -64, u)], [L, m, R] = canhCai([a, b, c], 9.6, 7.6, [0.24, 0.4, 0.55, 0.7, 0.85, 0.95]), r = `M${noiDiem([...L, ...m, ...R])}`
      d += mien(r + 'Z', 'var(--muc)') + vach(r, NEP, 2)
    }
    return d
  }
  /** Mảng đỏ đúng hình: lòng bàn tay, hoặc ngón thứ i. */
  const LONG_DO = outline([[-19, -14, 0.6], [-25, -30], [-33, -50], [-35.5, -72], [-32.5, -87, 0.6], [-17, -91, 0.6], [0, -94.500, 0.6], [16, -93, 0.6], [32.500, -86, 0.6], [35, -71, 0.8], [40.500, -61, 0.7], [44, -46, 0.7], [35, -24], [20, -12, 0.6], [0, -9.500]])
  const ngonDo = (i, st) => {
    if (i === 4) { const [L, m, R] = canhCai([CAI[0], CAI[1], [CAI[2][0] + (st.lac?.[4] ?? 0), CAI[2][1]]], 10.5, 7.6, [0.6, 0.8, 0.94]); return `M${noiDiem([L[0]])}` + outline([...L, ...m, ...R]).slice(1).replace(/^[^C]*/, '') }
    const Q = quanhNgon(NGON[i], gocNgon(i, st), gapNgon(st.co?.[i] ?? 0, NGON[i].L).dinh); return outline(Q.map(([x, y], j) => [x, y, j === 0 || j === Q.length - 1 ? 0.15 : 1]))
  }
  const CHI_TAY = vach('M27-77C15-69 9-52 14-26M-31-68C-20-61-2-65 13-78', NEP, 2.2)
  /** Nếp ở khớp từng ngón khi duỗi. */
  const nepNgon = (st) => NGON.map((n, i) => { const c = st.co?.[i] ?? 0; if (c > 0.35) return ''; const a = (gocNgon(i, st) * PI) / 180, l = gapNgon(c, n.L).dinh, q = (s, k) => `${f(n.b[0] + S(a) * s + C(a) * k)} ${f(n.b[1] - C(a) * s + S(a) * k)}`; return [0.05, 0.42].map((s) => `M${q(l * s, -n.w * 0.55)}Q${q(l * s - 1.6, 0)} ${q(l * s, n.w * 0.55)}`).join('') }).join('')
  Object.assign(DO_CANH, {
    /** st = { co: [út, áp út, giữa, trỏ, cái], xoe: độ xoè, lac: [độ lắc từng ngón], do: [mức đỏ từng ngón], long: mức đỏ lòng bàn tay } */
    banTay(m, st) {
      doiThan(m, vienTay(st)); const l = mon(m, 'long'); l.firstChild.style.opacity = f((st.long ?? 0) * 100) / 100
      sua1(mon(m, 'nep'), vach(nepNgon(st), NEP, 2))
      sua1(mon(m, 'ngon'), [0, 1, 2, 3, 4].map((i) => (st.do?.[i] > 0.01 ? mien(ngonDo(i, st), M.son, `opacity="${f(st.do[i] * 100) / 100}"`) : '')).join('')); sua1(mon(m, 'gap'), ngonGap({ ...st, do: null }))
    },
  })
  Object.assign(NHAN_VAT, {
    bantay: vat('Bàn tay', 104, 151, vienTay(), { giua: -9, x: 11.5, y: -46, to: 1.45 }, () => [
      { ten: 'long', lop: 'ao', thu: 0, goc: [0, -50], ve: `<g style="opacity:0">${mien(LONG_DO, M.son)}</g>` + CHI_TAY },
      { ten: 'nep', lop: 'than', thu: 1, goc: [0, -90], ve: vach(nepNgon({}), NEP, 2) },
      { ten: 'ngon', lop: 'than', thu: 1, goc: [0, -90], ve: '' },
      { ten: 'gap', lop: 'than', thu: 1, goc: [0, -90], ve: '' },
    ], { mau: { mau: DA }, mauMat: M.muc }),
  })

  /* ================= BÀN CHÂN =================
     Gan bàn chân nhìn ra ta, gót ở dưới, ngón cái bên trái. Cao 150. */
  const NCHAN = [{ b: [-22, -112], a: -5, L: 38, w: 12.4 }, { b: [-2, -116], a: 0, L: 30, w: 7.8 }, { b: [12.5, -112.500], a: 5, L: 26, w: 7.2 }, { b: [25.5, -106], a: 11, L: 23, w: 6.8 }, { b: [36, -96.500], a: 19, L: 20, w: 6.4 }]
  const daiChan = (i, st) => NCHAN[i].L * (1 - 0.42 * (st.co?.[i] ?? 0)), gocChan = (i, st) => NCHAN[i].a + (st.lac?.[i] ?? 0)
  /** Ngón chân: thân ngắn, đầu tròn như hạt đậu. */
  const quanhChan = ({ b, w }, goc, dai) => { const a = (goc * PI) / 180, q = (l, k) => [b[0] + S(a) * l + C(a) * k, b[1] - C(a) * l + S(a) * k], c = dai - w; return [q(c * 0.35, -w * 0.94), ...[-1.45, -0.95, -0.48, 0, 0.48, 0.95, 1.45].map((g) => q(c + C(g) * w, S(g) * w)), q(c * 0.35, w * 0.94)] }
  const vienChan = (st = {}) => {
    const P = [[0, 0], [-18, -5], [-27, -22], [-24, -44], [-19.500, -62], [-28, -82], [-35, -100]]
    NCHAN.forEach((n, i) => { P.push(...quanhChan({ ...n, w: n.w * (1 + 0.08 * (st.co?.[i] ?? 0)) }, gocChan(i, st), daiChan(i, st))); if (i < 4) { const a = n.b, b = NCHAN[i + 1].b, k = n.w / (n.w + NCHAN[i + 1].w); P.push([tron(a[0], b[0], k), tron(a[1], b[1], k) - 3, 0.5]) } })
    P.push([42.5, -84], [40.5, -64], [36, -42], [31, -20], [20, -4.500]); return outline(P)
  }
  const NEP_CHAN = vach('M-13-63C-4-56-4-40-11-29', NEP, 2.4)
  /** Ngón co lại thì đầu ngón gập về phía ta: hiện một nếp cong dưới đầu ngón. */
  const nepChan = (st) => NCHAN.map((n, i) => { const c = st.co?.[i] ?? 0; if (c < 0.15) return ''; const a = (gocChan(i, st) * PI) / 180, l = daiChan(i, st) - n.w * 1.75, q = (s, k) => `${f(n.b[0] + S(a) * s + C(a) * k)} ${f(n.b[1] - C(a) * s + S(a) * k)}`; return vach(`M${q(l + n.w * 0.55, -n.w * 0.72)}Q${q(l - n.w * 0.35, 0)} ${q(l + n.w * 0.55, n.w * 0.72)}`, NEP, 2.2, `opacity="${f(kep(c * 2.5 - 0.3) * 10) / 10}"`) }).join('')
  DO_CANH.banChan = (m, st) => { sua1(mon(m, 'nep'), nepChan(st)); const d = vienChan(st); doiThan(m, d); const g = mon(m, 'do'); if (g.firstChild.d !== d) g.firstChild.setAttribute('d', (g.firstChild.dd = d)); g.style.opacity = f((st.do ?? 0) * 100) / 100 }
  Object.assign(NHAN_VAT, {
    banchan: vat('Bàn chân', 86, 151, vienChan(), { giua: 3, x: 13, y: -98, to: 1.5 }, () => [
      { ten: 'do', lop: 'than', thu: 0, goc: [0, -70], ve: mien('', M.son) }, { lop: 'than', thu: 1, goc: [0, -70], ve: NEP_CHAN }, { ten: 'nep', lop: 'than', thu: 1, goc: [0, -110], ve: '' },
    ], { mau: { mau: DA }, mauMat: M.muc }),
  })

  /* ================= 胃: cái dạ dày ================= */
  const DD = '#dc8f80', DD_DAM = '#c06f63', DD_NHAT = '#f0bcae', DICH = '#e9d98a'
  /** Viền dạ dày. cuc: [độ cao, độ phình] của miếng ăn đang trôi trong thực quản. */
  const vienDaDay = ([y0, a] = [0, 0]) => { const p = (y) => a * Math.exp(-(((y - y0) / 9) ** 2)), o = [-152, -146, -140, -134, -128]
    return outline([...o.map((y) => [-9 + p(y) + (y < -150 ? 1.5 : 0), y, y < -150 ? 0.4 : 1]), [-7 + p(-121), -121, 0.7], [4, -129], [24, -136], [46, -126], [58, -101], [57, -68], [46, -36], [25, -11], [-4, -1], [-32, -4], [-52, -15], [-67, -18, 0.5], [-70, -35, 0.5], [-54, -37], [-38, -34], [-23, -41], [-13, -58], [-12, -80], [-18, -102], [-25 - p(-121), -121, 0.9], ...o.toReversed().map((y) => [-25 - p(y) - (y < -150 ? 1.5 : 0), y, y < -150 ? 0.4 : 1])]) }
  /** Miếng ăn: [hình, giây rơi, cỡ lúc rơi, [góc quanh giữa bụng, cỡ trong bụng]]. */
  const AN = [['tao', 2.05, 0.62, [PI, 0.28]], ['suicao', 2.75, 0.62, [0, 0.26]]], NHAO = [3.9, 6.1]
  const dichY = (t) => tron(-22, -50, len(t, 2.9, 0.9)) + 10 * len(t, 5.6, 0.6), dao = (t) => S((t - NHAO[0]) * 7.6) * khoang(t, ...NHAO, 0.35)
  Object.assign(NHAN_VAT, {
    daday: vat('Dạ dày', 130, 152, vienDaDay(), { giua: 23, x: 13.5, y: -92, to: 1.5 }, () => [
      { lop: 'ao', thu: 0, goc: [10, -10], ve: '<g></g>'.repeat(3), song: (g, t) => {
        const [nuoc, an, bot] = g.children, y = dichY(t), d = dao(t); let s = `M-80 10L-80 ${f(y - d * 14)}`; for (let i = 0; i <= 10; i++) { const x = -80 + i * 15; s += `L${x} ${f(y + (x / 75) * d * 15 + S(i * 1.1 + t * 3.4) * (1.6 + 2.4 * Math.abs(d)))}` }
        sua1(nuoc, mien(s + 'L70 10Z', DICH))
        sua1(an, AN.map(([ten, a, , [g, lon]], i) => { const u = t - a - 0.62; if (u < 0) return ''; const z = nay(u / 0.35) * (1 - len(t, 5 + i * 0.3, 0.8)); return z < 0.02 ? '' : `<g transform="translate(${f(7 + C(g + d * 1.5) * 18)} ${f(-31 + S(g + d * 1.5) * 10 + 5 * rung(t, a + 0.62, 12, 4))}) rotate(${f(d * 110)}) scale(${f(lon * z * 1000) / 1000}) translate(0 ${i ? 38 : 45})">${hinh(ten)}</g>` }).join(''))
        sua1(bot, [[-30, 0, 2.6], [12, 0.4, 3.4], [40, 0.7, 2.4]].map(([x, p, r]) => { const u = (((t * 0.7 + p) % 1) + 1) % 1; return t < 3.2 ? '' : cham(x + S(t * 4 + p * 9) * 2, f(tron(-4, y + 4, u)), f(r * S(u * PI)), '#f7efc0') }).join(''))
      } },
      { lop: 'than', thu: 1, goc: [40, -100], ve: vach('M34-127C46-121 50-110 50-99', DD_NHAT, 5) },
    ], { mau: { mau: DD }, mauMat: M.muc }),
  })
  Object.assign(CANH, {
    胃: {
      lon: 4.35, dat: 890, D: 9, vai: { muc: { x: 190, lon: 0.82 }, da: { ai: 'daday', x: 668, lon: 0.94, rieng: 1 } },
      dien: ['0.75 muc nhin xuong', '1.5 muc nhin da', '2 da nhin len', '2.55 da nhun 1.4', '3.25 da nhun 1.4', '3.6 da nhin ta', '4 da mat ngu 1.9', '5.95 da mat vui 0.6', '6.6 da mat tron 0.55', '7.2 da mat vui 1', '6.7 muc mat tron 0.5', '7.3 muc mat vui 0.9', '7.3 muc nhin ta'],
      sua(the, ta, vai) {
        const p = the.da, m = vai.muc.m; chuiRa(vai, the, 'da', m.raSan(the.muc, [4, -36]), ta, 0.95, 0.75, 8.2); const d = dao(ta); p.rot += d * 7; p.q += 0.05 * Math.abs(d) - 0.02; p.q -= 0.07 * xung(ta, 6.3, 6.75) - 0.09 * rung(ta, 6.72, 20, 5)
        const c = AN.reduce((r, [, a]) => { const u = (ta - a - 0.42) / 0.3; return u > 0 && u < 1 ? [tron(-150, -112, u), 9 * S(Math.min(1, u * 1.3) * PI * 0.77)] : r }, [0, 0]), o = (ta - 6.35) / 0.38
        doiThan(vai.da.m, vienDaDay(o > 0 && o < 1 ? [tron(-116, -154, o), 8 * S(Math.min(1, o * 1.4 + 0.15) * PI * 0.8)] : c))
      },
      dung(x) {
        const chi = DO_CANH.chiMinh(x, 'muc', 0.6, 2.2), g = x.el(x.sau, 'g'), b = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          chi(ta, the); const m = x.vai.da.m, [X, Y] = m.raSan(the.da, [-17, -152]), s = m.s
          sua1(g, AN.map(([ten, a, k]) => { const u = (ta - a) / 0.5; if (u <= 0 || u >= 1.15) return ''; const y = tron(-70, Y + 20, u * u), z = k * (1 - 0.55 * muot((u - 0.75) / 0.3)); return `<g transform="translate(${f(X)} ${f(y)}) rotate(${f(u * 50 - 30)}) scale(${f(s * z * 100) / 100}) translate(0 45)">${hinh(ten)}</g>` }).join(''))
          const v = (ta - 6.72) / 1.25; sua1(b, v <= 0 || v >= 1.08 ? '' : v < 1 ? `<g transform="translate(${f(X + S(v * 9) * 16)} ${f(Y - 10 - 118 * (1 - (1 - v) ** 2))}) scale(${f(nay(v / 0.3) * 100) / 100})">${cham(0, 0, 46, '#f7efc0', 'opacity=".92"')}${vach('M-28-10A30 30 0 0 1-8-29', M.trang, 9)}</g>` : `<g transform="translate(${f(X + 6)} ${f(Y - 128)})">${[0, 1, 2, 3, 4, 5, 6, 7].map((i) => vach(`M0-${f(46 + 260 * (v - 1))}V-${f(66 + 260 * (v - 1))}`, '#f7efc0', 9, `transform="rotate(${i * 45})"`)).join('')}</g>`)
        }
      },
    },
  })

  /* ================= 心: trái tim ================= */
  const TIM = (k = 1) => outline([[0, -84, 0.35], [12, -100], [32, -108], [52, -99], [60, -78], [54, -54], [34, -28], [10, -5], [0, 0, 0.5], [-10, -5], [-34, -28], [-54, -55], [-60, -79], [-51, -100], [-31, -108], [-12, -100]].map(([x, y, m]) => [x * k, y * k, m]))
  /** Nhịp thình thịch: một cặp đập mạnh rồi nhẹ, mỗi 1,05 giây. */
  const DAP = 1.05, dap = (t, a, b) => { const u = t - a; if (u < 0 || t > b) return 0; const v = u % DAP; return xung(v, 0, 0.24) + 0.62 * xung(v, 0.28, 0.52) }
  NHAN_VAT.traitim = vat('Trái tim', 120, 108, TIM(), { x: 15, y: -64, to: 1.6 }, () => [{ lop: 'than', thu: 0, goc: [-36, -84], ve: vach('M-46-76C-46-87-40-94-31-96', '#ec8a7c', 5.4) }], { mau: { mau: M.son } })
  Object.assign(CANH, {
    心: {
      lon: 4.6, dat: 872, D: 8.8, vai: { muc: { x: 236 }, tim: { ai: 'traitim', x: 666, y: 776, lon: 0.94, rieng: 1 } },
      dien: ['0.75 muc nhin xuong', '1.6 muc nhin tim', '1.75 tim nhin ta', '2.6 tim mat vui 1.3', '4.5 tim nhin muc', '4.8 muc mat vui 2.6', '5.3 tim mat vui 2.2', '7.4 muc nhin tim'],
      sua(the, ta, vai) {
        const p = the.tim, m = vai.muc.m, w = chuiRa(vai, the, 'tim', m.raSan(the.muc, [4, -36]), ta, 0.9, 0.75, 7.95), n = dap(ta, 1.95, 7.7); p.hien *= 1 + 0.085 * n; p.dy += 6 * n * w - 5 * S(ta * 1.7) * w; p.nhinRot *= 0.4
        // Tim nép vào, mực vòng hai tay ôm.
        const o = khoang(ta, 4.7, 7.55, 0.5); p.dx -= 8 * o; p.rot -= 5 * o; the.muc.dx += 11 * o; the.muc.rot += 6 * o; p.dat = 0
this.o = o; if (o > 0) for (const t of ['T', 'P']) the.muc.tay[t] = phaTay(the.muc.tay[t], { c: [phia(t) * 14, -36], k: 0.2, dai: 1, nghi: false }, muot(o * 2.5))
      },
      dung(x) {
        const chi = DO_CANH.chiMinh(x, 'muc', 0.55, 2.3), g = x.el(x.sau, 'g'), om = x.el(x.truoc, 'g')
        return (ta, the) => {
          chi(ta, the); const V = x.vai.tim.m, z = kep((this.o - 0.15) / 0.85), Q = the.muc, K = x.vai.muc.m
          sua1(om, z <= 0 ? '' : `<g transform="matrix(${K.maTran(Q).map((v) => v.toFixed(3)).join(' ')})">` + [[[12, -30], [34, -8], [-14, -27]], [[17, -42], [36, -60], [-37, -66]]].map(([a, b, c]) => { const q = K.vaoRieng(Q, V.raSan(the.tim, c)), e = [tron(a[0], q[0], z), tron(a[1], q[1], z)], h = [tron(a[0], b[0], z), tron(a[1], b[1], z)], w = rongTay(3.9, 2.9, 2.2); return `<path d="${khucTua(a, h, e, w, 0.42, 1)}" fill="none" stroke="var(--giay)" stroke-width="2.600"/>` + mien(khucTua(a, h, e, w), 'var(--muc)') }).join('') + '</g>') 
          const [X, Y] = V.raSan(the.tim, [0, -60]); let d = `<ellipse class="dat" cx="${f(X)}" cy="876" rx="${f(150 * kep(the.tim.hien, 0, 1))}" ry="17" opacity="${f(muot((the.tim.hien - 0.7) / 0.3) * 100) / 100}"/>`
          // Vòng nhịp lan ra đúng lúc tim đập.
          for (let i = 0; i < 6; i++) { const u = (ta - 1.98 - i * DAP) / 0.85; if (u > 0 && u < 1 && ta < 7.7) d += `<path d="${TIM(1.06 + 0.2 * u)}" transform="translate(${f(X)} ${f(Y + (60 + 8 * u) * V.s)}) scale(${f(V.s * 100) / 100})" fill="none" stroke="#e79a8f" stroke-width="${f(4.4 * (1 - u))}"/>` }
          for (let i = 0; i < 9; i++) { const u = (ta - 2.2 - i * 0.56) / 1.9; if (u <= 0 || u >= 1) continue; const s = i % 2 ? 1 : -1, z = nay(u / 0.25) * (1 - muot((u - 0.7) / 0.3)); d += `<g transform="translate(${f(X + s * (120 + 38 * ((i * 0.6) % 1)) + S(u * 7 + i) * 20)} ${f(Y - 150 - 270 * u)}) rotate(${f(S(u * 6 + i * 2) * 14)}) scale(${f(z * (0.42 + 0.2 * ((i * 0.37) % 1)) * 100) / 100})">${mien(TIM(), i % 3 ? M.hongNhat : M.hong)}</g>` }
          sua1(g, d)
        }
      },
    },
  })

  /* ================= 掌 指: bàn tay ================= */
  Object.assign(CANH, {
    掌: {
      lon: 4.35, dat: 884, D: 8.4, vai: { tay: { ai: 'bantay', x: 660, lon: 0.96 }, bacsi: { x: 230, lon: 0.9 } }, BOP: 4.75,
      dien: ['0.6 bacsi nhin tay', '1.1 tay nhin bacsi', '2 tay nhin ta', '4.1 tay nhin bacsi', '4.75 tay mat vui 1.3', '4.75 bacsi mat vui 1.3', '6.4 bacsi nhin ta', '6.5 tay nhin ta', '6.7 tay mat vui 0.8'],
      sua(the, ta, vai) {
        const B = this.BOP, p = the.tay, q = the.bacsi, V = vai.tay.m, da = khoang(ta, 4.05, B - 0.05, 0.3), va = rung(ta, B, 15, 5)
        p.nhinRot *= 0.4; p.rot += 5 * da - 15 * xung(ta, B - 0.17, B + 0.5) + 4 * va; p.q += 0.05 * va; q.rot += -5 * da + 9 * xung(ta, B - 0.17, B + 0.5)
        chiVao(vai, the, 'bacsi', 'P', V.raSan(p, [-27, -52]), ta, 0.75, 1.75)
        // Lấy đà ra sau rồi vỗ vào giữa lòng bàn tay.
        const z = khoang(ta, 4, 5.75, 0.35), v = kep((ta - B + 0.2) / 0.2) ** 2, C0 = [330, 330], C1 = V.raSan(p, [-14, -66]), lui = muot((ta - B - 0.25) / 0.5); if (z > 0) tayToi(vai, the, 'bacsi', 'P', [tron(tron(C0[0], C1[0], v), 420, lui), tron(tron(C0[1], C1[1], v), 420, lui)], z, { k: 0.6 })
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'), nh = nhapDo(1.05, 4)
        return (ta, the) => {
          const B = this.BOP, m = x.vai.tay.m, l = [0, 1, 2, 3, 4].map((i) => S(ta * 2.1 + i * 0.7) * 1.5 + rung(ta, B, 24, 5) * (i - 2) * 3); DO_CANH.banTay(m, { long: Math.max(nh(ta), khoang(ta, B, B + 1.1, 0.12)), lac: l, xoe: 1 + 0.16 * khoang(ta, 1.2, 4, 0.3) + 0.2 * xung(ta, B, B + 0.6) })
          const [X, Y] = m.raSan(the.tay, [-14, -66]), u = (ta - B) / 0.42; sua1(g, u <= 0 || u >= 1 ? '' : `<g transform="translate(${f(X)} ${f(Y)})">${Array.from({ length: 9 }, (_, i) => vach(`M0-${f(70 + 90 * (1 - (1 - u) ** 3))}V-${f(108 + 130 * (1 - (1 - u) ** 2) * (i % 2 ? 0.8 : 1))}`, M.trang, f(15 * (1 - u)), `transform="rotate(${i * 40 + 14})"`)).join('')}</g>`)
        }
      },
    },
    指: {
      lon: 4.35, dat: 884, D: 9.4, vai: { tay: { ai: 'bantay', x: 676, lon: 0.97 }, bacsi: { x: 226, lon: 0.9 } },
      /** Nắm lại lúc 2.1, từ 2.75 cứ 0.82 giây giơ thêm một ngón: trỏ, giữa, áp út, út, cái. */
      NAM: 2.1, TU: 2.75, N: 0.82, TT: [3, 2, 1, 0, 4],
      dien: ['0.6 bacsi nhin tay', '1.1 tay nhin ta', '2.15 tay mat ngu 0.5', '2.8 tay nhin len', '6.9 tay nhin ta', '7.1 tay mat vui 1.4', '7.2 bacsi mat vui 1.2', '7.1 tay nhun', '8.3 bacsi nhin ta'],
      dang(ta) { const co = [0, 0, 0, 0, 0], d = [0, 0, 0, 0, 0], lac = [0, 0, 0, 0, 0]; this.TT.forEach((i, k) => { const a = this.TU + k * this.N; co[i] = len(ta, this.NAM + (i === 4 ? 0.18 : 0.03 * i), 0.36) * (1 - nay((ta - a) / 0.32)); d[i] = Math.max(nhapDo(1.05, 1.95)(ta), khoang(ta, a, a + this.N + 0.05, 0.12)); lac[i] = S(ta * 9 + i * 1.1) * 4 * khoang(ta, 7, 8.4, 0.3) }); for (const i of [0, 1, 2, 3, 4]) if (ta > 7) d[i] = Math.max(d[i], nhapDo(7, 8.85)(ta)); return { co, do: d, lac } },
      sua(the, ta, vai) {
        const p = the.tay, V = vai.tay.m; p.nhinRot *= 0.4; this.TT.forEach((i, k) => { p.q -= 0.045 * rung(ta, this.TU + k * this.N, 15, 7) })
        chiVao(vai, the, 'bacsi', 'P', V.raSan(p, [-42, -112]), ta, 0.75, 1.8, [0.9, 0.3])
      },
      dung(x) {
        const g = x.el(x.sau, 'g')
        return (ta, the, { hien }) => {
          DO_CANH.banTay(x.vai.tay.m, this.dang(ta)); const u = (ta - this.TU) / this.N, i = kep(Math.floor(u), 0, 4), z = u < 0 ? 0 : (0.72 + 0.28 * nay((u - i) / 0.4)) * Math.min(1, u / 0.12) * (1 - len(ta, 8.6, 0.3))
          sua1(g, z < 0.02 ? '' : `<g transform="translate(250 232) scale(${f(z * 100) / 100})">${cham(0, 0, 122, M.trang)}<text x="0" y="66" text-anchor="middle" font-size="184" fill="${M.cham}">${i + 1}</text></g>`)
        }
      },
    },
  })

  /* ================= 肌: anh thanh niên gồng tay ================= */
  const TOC = '#3f2a1c', TOC_DAM = '#5d4030', AO = M.ngoc
  /** Một cánh tay phải của anh thanh niên. g: 0 buông, 1 gồng. phong: bắp tay phồng tới đâu. */
  const tayKhoe = (g, phong, doM) => {
    const v = [30, -74], a = tron(1.25, -0.1, g), la = 27 * (1 - 0.6 * S(kep(g) * PI)), k = [v[0] + C(a) * la, v[1] + S(a) * la], b = tron(1.75, -1.72, g), lc = 33 * (1 - 0.72 * C(b) ** 2), c = [k[0] + C(b) * lc, k[1] + S(b) * lc]
    const q = (p, r, s, n) => [p[0] + (r[0] - p[0]) * s + ((r[1] - p[1]) / Math.hypot(r[0] - p[0], r[1] - p[1])) * n, p[1] + (r[1] - p[1]) * s - ((r[0] - p[0]) / Math.hypot(r[0] - p[0], r[1] - p[1])) * n], h = 12.5 * phong
    const tren = [q(v, k, 0.05, 9), q(v, k, 0.24, 9 + h * 0.62), q(v, k, 0.48, 9 + h), q(v, k, 0.74, 8 + h * 0.72)], duoi1 = [q(v, k, 0.75, -9 - 2 * phong), q(v, k, 0.4, -10 - 4 * phong), q(v, k, 0, -9)]
    const canh = mien(outline([...tren, q(v, k, 0.96, 6.5), [k[0] + 8.5 * g + 5 * (1 - g), k[1] + tron(6, -1, g)], [k[0] + 5 * g - 6 * (1 - g), k[1] + 7], ...duoi1, [v[0] - 8, v[1]]]), 'var(--muc)'), cang = mien(khucTua(k, [(k[0] + c[0]) / 2 + 4 * g, (k[1] + c[1]) / 2], c, (t) => 7.6 + 2.6 * S(kep(t * 1.5) * PI) - 1.5 * t), 'var(--muc)'), nam = E(c[0], c[1], 8.8, 8.2, 'var(--muc)')
    const dd = outline([q(v, k, 0.08, 4), ...tren.slice(1).map(([x, y]) => [x, y]), q(v, k, 0.93, 6), q(v, k, 0.8, -1), q(v, k, 0.5, -3.500), q(v, k, 0.22, -1.500)])
    // Nếp khuỷu tay tách bắp tay với cẳng tay, và các ngón của nắm đấm.
    const z = kep((g - 0.6) / 0.3), nep = z > 0 ? `<g opacity="${f(z * 100) / 100}">${vach(`M${noiDiem([q(v, k, 0.52, 9 + h)])}Q${noiDiem([q(v, k, 0.8, 9 + h * 0.85), q(v, k, 0.95, 2)]).replace('L', ' ')}`, NEP, 2.2)}${vach(`M${f(c[0] - 8)} ${f(c[1] - 1.500)}Q${f(c[0] - 3)} ${f(c[1] + 1.500)} ${f(c[0] + 2.500)} ${f(c[1] - 0.500)}M${f(c[0] - 4)} ${f(c[1] - 7.500)}V${f(c[1] - 1)}M${f(c[0] + 0.500)} ${f(c[1] - 8)}V${f(c[1] - 1)}`, NEP, 1.8)}</g>` : ''
    return canh + cang + nam + (doM > 0.01 ? mien(dd, M.son, `opacity="${f(doM * 100) / 100}"`) : '') + (phong > 0.5 ? vach(`M${noiDiem([q(v, k, 0.36, 7)])}Q${noiDiem([q(v, k, 0.5, 4 + h * 0.3), q(v, k, 0.68, 7)]).replace('L', ' ')}`, doM > 0.5 ? '#e8796c' : NEP, 2) : '') + nep
  }
  NHAN_VAT.thanhnien = {
    ten: 'Anh thanh niên', cao: 1.08, tay: false, mau: { mau: DA }, daiMau: [[-145, TOC], [-116, DA], [-79, AO], [-38, M.chamDam], [-16, DA], [-7.5, M.trang]], mauMat: M.muc, mat: { y: -103, x: 8.5, to: 1.25 },
    than: { w: 1, h: 1, seed: 87, n: 0, tam: -62, D: outline([[0, -130], [13, -127], [20.500, -115], [21.5, -108, 0.7], [25, -105, 0.7], [24, -97, 0.7], [20, -95.500, 0.7], [14, -87.500], [8.500, -84.500, 0.7], [10, -80, 0.6], [24, -78.500], [35, -73], [34, -62], [27, -50], [21, -38], [21.500, -26], [21, -9, 0.7], [28, -4, 0.8], [27, 0, 0.6], [7, 0, 0.6], [6, -8, 0.7], [4, -24, 0.8], [0, -28, 0.7], [-4, -24, 0.8], [-6, -8, 0.7], [-7, 0, 0.6], [-27.500, 0, 0.6], [-28, -4.500, 0.8], [-21, -9.500, 0.7], [-21.500, -26], [-21, -38.500], [-27, -50], [-34, -62], [-35, -73], [-24, -78.500], [-10, -80, 0.6], [-8.500, -84.500, 0.7], [-14, -87.500], [-20, -95.500, 0.7], [-24, -97, 0.7], [-25, -105, 0.7], [-21.5, -108.500, 0.7], [-20.500, -115], [-13, -127]]) },
    mon: () => [
      { ten: 'tay', san: 1, lop: 'sau', thu: 0, goc: [0, -72], vien: 1, ve: doi(() => tayKhoe(0, 0.1, 0)) },
      { san: 1, lop: 'ao', thu: 1, goc: [0, -50], ve: mien('M-22-84L-15.500-84C-14-70-8-65 0-65C8-65 14-70 15.500-84L22-84C22-70 26-62 40-58V-35H-40V-58C-26-62-22-70-22-84Z', AO) }, { san: 1, lop: 'ao', thu: 2, goc: [0, -26], ve: mien('M-40-39Q0-36 40-39V-17Q0-14.500-40-17Z', M.chamDam) + vach('M0-36V-27', '#17304d', 2) }, { san: 1, lop: 'ao', thu: 2, goc: [0, 0], ve: mien('M-40-7.500H40V4H-40Z', M.trang) },
      { san: 1, lop: 'truoc', thu: 3, goc: [0, -116], vien: 1, ve: mien('M-22-108C-26-122-21-134-9-135C2-142 19-138 23-126C25-119 24-113 22-108C19-111 18-115 17-119C8-116-6-117-14-121C-17-117-19-112-22-108Z', TOC) + vach('M-7-129C2-133 10-132 15-127', TOC_DAM, 1.8) },
    ],
  }
  Object.assign(CANH, {
    肌: {
      lon: 5, dat: 884, D: 9, vai: { anh1: { ai: 'thanhnien', x: 656, lon: 0.94 }, muc: { x: 216, lon: 0.68 } },
      /** Độ gồng và độ phồng của bắp tay. */
      gong: (ta) => { const g = nay((ta - 1) / 0.4) * (1 - len(ta, 8.1, 0.4)); return [kep(g, 0, 1.06), (tron(0.12, 0.7, len(ta, 1.15, 0.3)) + 0.5 * nhapDo(1.35, 5)(ta)) * (1 - 0.85 * len(ta, 8, 0.4))] },
      dien: ['0.8 anh1 nhin ta', '1.2 muc nhin anh1', '1.7 muc mat tron 0.9', '3.2 anh1 mat vui 1.4', '4.6 muc nhin ta', '4.7 anh1 nhin muc', '5.2 muc mat ngu 0.9', '6.3 muc nhin phai', '6.9 muc mat tron 0.5', '7 anh1 mat vui 1.2', '7.5 muc nhin ta', '7.5 muc mat vui 0.9'],
      sua(the, ta) {
        const p = the.anh1, q = the.muc, [, ph] = this.gong(ta); p.nhinRot *= 0.4; p.q -= 0.03 * kep(ph - 0.72, 0, 0.5); p.gx *= 0.8
        // Mực gồng tới run người, rồi hai bắp tay xẹp, chảy thõng xuống.
        const co = khoang(ta, 4.75, 7.9, 0.35), run = khoang(ta, 5.2, 6.05, 0.2), xep = len(ta, 6.05, 0.35); q.dx += S(ta * 46) * 0.9 * run; q.q -= 0.05 * run - 0.09 * xep
        for (const t of ['T', 'P']) { const s = phia(t); q.tay[t] = phaTay(q.tay[t], phaTay(THE_TAY.gongtay(s), { c: [s * (43 + 1.5 * rung(ta, 6.2, 14, 3)), -20], k: 1.3, dai: 74, nghi: false }, xep), co) }
      },
      dung(x) {
        const m = x.vai.anh1.m, nh = nhapDo(1.35, 5)
        return (ta) => { const [g, p] = this.gong(ta); sua1(mon(m, 'tay'), doi(() => tayKhoe(g, p, nh(ta)))) }
      },
    },
  })

  /** Quỹ đạo cong: từ A tới B, vồng lên h, u từ 0 tới 1. */
  const vong = (A, B, h, u) => [tron(A[0], B[0], u), tron(A[1], B[1], u) - 4 * h * u * (1 - u)]
  /** Đặt vai sao cho điểm q (toạ độ riêng) nằm đúng [X, Y] trên sân. */
  const neo = (m, p, q, [X, Y]) => { const [a, b] = m.raSan(p, q); p.dx += (X - a) / m.s; p.dy += (Y - b) / m.s }

  /* ================= 脚: cù bàn chân ================= */
  Object.assign(CANH, {
    脚: {
      lon: 4.35, dat: 884, D: 8.4, vai: { chan: { ai: 'banchan', x: 704 }, bacsi: { x: 226, lon: 0.9 } },
      dien: ['0.6 bacsi nhin chan', '1.1 chan nhin ta', '3.1 bacsi mat vui 0.7', '3.3 chan nhin bacsi', '3.75 chan mat tron 0.4', '4.15 chan mat vui 2.35', '4.6 bacsi mat vui 1.5', '6.6 chan nhin ta', '6.9 chan mat vui 0.8', '7 bacsi nhin ta'],
      cu: (ta) => khoang(ta, 3.8, 6.3, 0.22),
      sua(the, ta, vai) {
        const p = the.chan, V = vai.chan.m, k = this.cu(ta), z = khoang(ta, 2.75, 6.75, 0.35); p.nhinRot *= 0.4; p.rot += k * (5 + 3.2 * S(ta * 15)); p.q += 0.022 * S(ta * 19) * k; p.dx += 3 * k
        chiVao(vai, the, 'bacsi', 'P', V.raSan(p, [-24, -52]), ta, 0.75, 1.75)
        const [X, Y] = V.raSan(the.chan, [-20, -54]); this.C = [X - 196, Y + 70 + 14 * S(ta * 11) * k]; tayToi(vai, the, 'bacsi', 'P', this.C, z, { k: 0.8 }); this.z = z
      },
      dung(x) {
        const g = x.el(x.truoc, 'g'), nh = nhapDo(1.05, 3.6), LONG = hinh('longvu')
        return (ta) => {
          const k = this.cu(ta), z = this.z; DO_CANH.banChan(x.vai.chan.m, { do: nh(ta), co: [0, 1, 2, 3, 4].map((i) => k * (0.5 + 0.5 * S(ta * 12 + i * 1.3))), lac: [0, 1, 2, 3, 4].map((i) => S(ta * 14 + i * 1.7) * (i ? 9 : 6) * k + (i - 1.5) * 3.5 * khoang(ta, 1.5, 3, 0.3)) })
          sua1(g, z < 0.02 ? '' : `<g transform="translate(${f(this.C[0])} ${f(this.C[1])}) rotate(${f(tron(20, 55, len(ta, 3.4, 0.4)) + 13 * S(ta * 11) * k)}) scale(${f(1.6 * nay(z) * 100) / 100})">${LONG}</g>`)
        }
      },
    },
  })

  /* ================= 血: giọt máu ================= */
  const KINH = '#d6e5e6'
  const GIOT = outline([[2, -112, 0.35], [12, -92], [28, -68], [40, -42], [36, -16], [19, -2], [0, 0], [-19, -2], [-36, -16], [-40, -42], [-28, -68], [-10, -92]])
  NHAN_VAT.giotmau = vat('Giọt máu', 80, 112, GIOT, { x: 13.5, y: -40, to: 1.75 }, () => [{ lop: 'than', thu: 0, goc: [-24, -40], ve: vach('M-29-44C-29-54-24-63-18-71', '#ec8a7c', 5) }], { mau: { mau: M.son } })
  Object.assign(CANH, {
    血: {
      lon: 4.35, dat: 884, D: 9.4, vai: { tay: { ai: 'bantay', x: 500, lon: 0.74 }, bacsi: { x: 196, lon: 0.78 }, giot: { ai: 'giotmau', x: 838, y: 838, lon: 0.56, rieng: 1 } },
      /** Giọt máu nhảy khỏi đầu ngón, chạm đáy ống; bác sĩ dán băng. */
      NHAY: 3.2, TOI: 4.1, DAN: 5.75,
      dien: ['0.5 bacsi nhin tay', '0.9 tay nhin len', '1 giot mat ngu 0.75', '1.76 giot mat tron 0.5', '2.35 giot nhin phai', '3 giot nhin ta', '3.35 giot mat vui 0.7', '4 tay nhin phai', '4.5 giot mat vui 1.2', '5.2 tay nhin bacsi', '6.3 tay mat vui 1.1', '6.3 bacsi mat vui 1', '7 bacsi nhin ta', '7 tay nhin ta', '7.1 giot nhin ta', '7.4 giot mat vui 1'],
      co: (ta) => { const c = len(ta, 0.35, 0.4) * (1 - len(ta, 8.6, 0.4)); return [c, c, c, 0, c] },
      sua(the, ta, vai) {
        const p = the.tay, q = the.giot, V = vai.tay.m, G = vai.giot.m, N = NGON[3], a = (N.a * PI) / 180; p.nhinRot *= 0.4; p.q += 0.05 * rung(ta, this.NHAY, 15, 6)
        const dau = V.raSan(p, [N.b[0] + S(a) * (N.L - 6), N.b[1] - C(a) * (N.L - 6)]); chiVao(vai, the, 'bacsi', 'P', V.raSan(p, [N.b[0] + S(a) * 40 - 9, N.b[1] - C(a) * 40]), ta, 0.45, 1.25, [0.9, -0.3])
        // Giọt máu phồng lên ở đầu ngón, nhún lấy đà, nhảy vào ống.
        const u = (ta - this.NHAY) / (this.TOI - this.NHAY), lon = nay((ta - 1.05) / 0.7), P = u <= 0 ? dau : u < 1 ? vong(dau, [838, 836], 210, u ** 1.15) : [838, 836]; q.hien = ta < 1.05 ? 0 : Math.max(0.02, lon) * (1 - 0.14 * muot((u - 0.5) / 0.4)) * (1 - len(ta, 8.75, 0.35)); q.nhinRot *= 0.4
        q.q += 0.16 * xung(ta, 2.9, 3.2) - 0.12 * xung(u, 0, 0.7) + 0.05 * rung(ta, 1.6, 13, 5) + 0.2 * rung(ta, this.TOI, 16, 5); q.dat = 0; q.dx += (P[0] - G.x) / G.s; q.dy += (P[1] - G.y) / G.s; q.rot += 14 * xung(u, 0, 0.8)
        // Bác sĩ dán băng.
        const z = khoang(ta, 5.05, 6.35, 0.4); this.B = [N.b[0] + S(a) * 37, N.b[1] - C(a) * 37]; if (z > 0) tayToi(vai, the, 'bacsi', 'P', V.raSan(p, [this.B[0] - 7, this.B[1] + 1]), z, { k: 0.5 })
      },
      dung(x) {
        const s = x.el(x.sau, 'g'), t = x.el(x.truoc, 'g'), b = x.el(x.truoc, 'g')
        s.innerHTML = '<ellipse class="dat" cx="838" cy="886" rx="128" ry="16"/>' + mien(goc([[742, 852, 12], [934, 852, 12], [944, 886, 12], [732, 886, 12]]), '#a8703c') + mien('M748 520V770A90 90 0 0 0 928 770V520Z', KINH) + mien('', M.son, 'class="nuoc"')
        t.innerHTML = vach('M772 560V742', M.trang, 13, 'opacity=".85"') + mien(goc([[734, 500, 12], [942, 500, 12], [942, 528, 12], [734, 528, 12]]), '#b9cfd2')
        const nuoc = s.querySelector('.nuoc')
        return (ta, the, { hien }) => {
          DO_CANH.banTay(x.vai.tay.m, { co: this.co(ta) }); x.vai.giot.m.gVien.style.display = ta > this.TOI + 0.12 && ta < 8.8 ? 'none' : ''; for (const g of [s, t]) { g.style.display = hien > 0.01 ? '' : 'none'; g.setAttribute('transform', `translate(838 886) scale(${f((0.7 + 0.3 * hien) * 100) / 100} ${f(hien * 100) / 100}) translate(-838 -886)`) }
          // Máu dâng lên khi giọt máu rơi vào, sóng sánh rồi yên.
          const u = nay((ta - this.TOI + 0.04) / 0.5) * (1 - len(ta, 8.7, 0.35)), a = 13 * Math.exp(-kep(ta - this.TOI, 0, 9) * 1.4) + 2.5, y = Math.min(768, 852 - 214 * u); let d = ''
          if (u > 0.3) { d = 'M757 770'; for (let i = 0; i <= 10; i++) d += `L${f(757 + i * 16.2)} ${f(y + S(i * 0.75 + ta * 7) * a * kep(u * 1.5))}`; d += 'L919 770A81 81 0 0 1 757 770Z' } nuoc.setAttribute('d', d)
          const z = nay((ta - 5.05) / 0.3) * (1 - len(ta, 8.6, 0.3)), V = x.vai.tay.m, K = x.vai.bacsi.m
          if (z <= 0.01) sua1(b, ''); else { const q = the.bacsi.tay.P, dan = ta >= this.DAN, P = dan ? V.raSan(the.tay, this.B) : K.raSan(the.bacsi, q.c), g = dan ? 13 + the.tay.rot : tron(-30, 13, len(ta, 5.3, 0.4)); sua1(b, `<g transform="translate(${f(P[0] + (dan ? 0 : 20))} ${f(P[1])}) rotate(${f(g)}) scale(${f(z * (1 + 0.18 * xung(ta, this.DAN, this.DAN + 0.3)) * 100) / 100})">${mien(goc([[-34, -19, 14], [34, -19, 14], [34, 19, 14], [-34, 19, 14]]), M.trang, 'stroke="#b5734a" stroke-width="4"')}${mien(goc([[-13, -12, 4], [13, -12, 4], [13, 12, 4], [-13, 12, 4]]), '#f0cfa8')}</g>`) }
        }
      },
    },
  })

  /* ================= 肠: khúc ruột ================= */
  const RUOT = '#d07f64', RUOT_NHAT = '#f3c3b0'
  /** Đường giữa của ruột: đầu có mắt ở giữa, ruột non uốn bốn hàng, rồi ruột già vòng quanh như khung cửa và ra ở dưới. Mỗi điểm: [x, y, quãng đường 0…1, 1 nếu là ruột già]. */
  const DUONG_RUOT = (() => {
    const P = [], H = [[-97, -19, 28], [-74, -30, 30], [-54, -30, 30], [-34, -36, 30]]
    H.forEach(([y, a, b], i) => { const phai = i % 2 === 0; for (let j = 0; j <= 8; j++) P.push([phai ? tron(a, b, j / 8) : tron(b, a, j / 8), y, 0]); if (i < 3) { const r = (H[i + 1][0] - y) / 2, s = phai ? 1 : -1, x = phai ? b : a; for (let j = 1; j < 7; j++) { const g = (j / 7) * PI; P.push([x + s * S(g) * r, y + r - C(g) * r, 0]) } } })
    const cung = (x, y, r, a, b) => { for (let j = 0; j <= 6; j++) { const g = tron(a, b, j / 6); P.push([x + C(g) * r, y + S(g) * r, 1]) } }, di = (x0, y0, x1, y1, n) => { for (let j = 1; j < n; j++) P.push([tron(x0, x1, j / n), tron(y0, y1, j / n), 1]) }
    cung(-42, -50, 16, PI / 2, PI); di(-58, -50, -58, -104, 14); cung(-40, -106, 18, PI, 1.5 * PI); di(-40, -124, 40, -124, 20); cung(40, -106, 18, -PI / 2, 0); di(58, -104, 58, -30, 18); cung(42, -28, 16, 0, PI / 2); di(42, -12, 16, -12, 7); P.push([14, -12, 1], [8, -10.5, 1], [5, -5, 1], [4.5, 1, 1])
    const L = [0]; for (let i = 1; i < P.length; i++) L.push(L[i - 1] + Math.hypot(P[i][0] - P[i - 1][0], P[i][1] - P[i - 1][1])); return P.map(([x, y, g], i) => [x, y, L[i] / L.at(-1), g])
  })()
  const ruotO = (t) => DUONG_RUOT.map(([x, y, u, g]) => [x + S(t * 2.1 + u * 16) * 1, y + S(t * 1.7 + u * 21) * 0.9, u, g])
  /** Viền ruột ở giờ t, cục phồng ở vị trí u0 (0 đầu, 1 đuôi). Ruột già to hơn, thắt từng múi. */
  const vienRuot = (t = 0, u0 = -1) => {
    const P = ruotO(t), n = P.length, L = [], R = []
    P.forEach(([x, y, u, g], i) => { const a = P[Math.max(0, i - 1)], b = P[Math.min(n - 1, i + 1)], d = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, w = (g ? (u > 0.97 ? 7 : 8.4 + 2.8 * Math.abs(S(u * 62))) : 7.4) + 4.4 * Math.exp(-((u / 0.03) ** 2)) + (g ? 4 : 5) * Math.exp(-(((u - u0) / 0.017) ** 2)), nx = (b[1] - a[1]) / d, ny = -(b[0] - a[0]) / d; L.push([x + nx * w, y + ny * w]); R.unshift([x - nx * w, y - ny * w]) })
    const [x, y] = P[0], dau = [2.2, 2.7, PI, 3.6, 4.1].map((g) => [x + C(g) * 12.2, y - S(g) * 12.2]); return outline([...L, ...R, ...dau.reverse()])
  }
  NHAN_VAT.ruot = vat('Khúc ruột', 138, 136, vienRuot(), { giua: -15, x: 7.5, y: -97, to: 1.3 }, () => [{ ten: 'cuc', lop: 'than', thu: 0, goc: [0, -66], ve: '' }], { mau: { mau: RUOT }, mauMat: M.muc })
  Object.assign(CANH, {
    肠: {
      lon: 4.35, dat: 884, D: 9, vai: { muc: { x: 184, lon: 0.8 }, ruot: { ai: 'ruot', x: 640, y: 862, lon: 1.1, rieng: 1 } },
      dien: ['0.75 muc nhin xuong', '1.5 muc nhin ruot', '1.8 ruot nhin ta', '2.35 ruot mat tron 0.45', '6.4 ruot mat tron 0.55', '6.95 ruot mat vui 1.2', '6.55 muc giatminh', '7.1 muc mat vui 1', '7.8 muc nhin ta'],
      cuc: (ta) => (ta < 2.3 || ta > 6.5 ? -1 : tron(0.02, 1.03, (ta - 2.3) / 4.2 + 0.012 * S((ta - 2.3) * 7.5))),
      sua(the, ta, vai) {
        const p = the.ruot, m = vai.muc.m; chuiRa(vai, the, 'ruot', m.raSan(the.muc, [4, -36]), ta, 0.95, 0.75, 8.2); p.nhinRot *= 0.3; p.q += 0.045 * rung(ta, 6.45, 16, 5)
        // Mắt dõi theo cục phồng.
        const u = this.cuc(ta), k = khoang(ta, 2.7, 6.4, 0.25); if (k > 0) { const [x, y] = DUONG_RUOT[Math.round(kep(u) * (DUONG_RUOT.length - 1))], d = Math.hypot(x + 15, y + 97) || 1; p.gx = tron(p.gx, ((x + 15) / d) * 0.62, k); p.gy = tron(p.gy, ((y + 97) / d) * 0.62, k) }
      },
      dung(x) {
        const chi = DO_CANH.chiMinh(x, 'muc', 0.6, 2.2), g = x.el(x.truoc, 'g'), V = x.vai.ruot.m
        return (ta, the) => {
          chi(ta, the); const u = this.cuc(ta), P = ruotO(ta); doiThan(V, vienRuot(ta, u))
          let i = 0; while (i < P.length - 2 && P[i + 1][2] < u) i++; const w = kep((u - P[i][2]) / (P[i + 1][2] - P[i][2] || 1)); sua1(mon(V, 'cuc'), u < 0.06 || u > 0.99 ? '' : cham(f(tron(P[i][0], P[i + 1][0], w)), f(tron(P[i][1], P[i + 1][1], w)), 7, RUOT_NHAT))
          // Tới cuối đường thì "phụt" một cụm khói bé.
          const v = (ta - 6.45) / 0.95, [X, Y] = V.raSan(the.ruot, P.at(-1)); sua1(g, v <= 0 || v >= 1 ? '' : [[-14, 0, 38], [-58, -14, 30], [-46, 20, 24], [-86, -34, 22]].map(([dx, dy, r], j) => cham(f(X - 34 * v + dx * (0.5 + 0.6 * nay(v * 2))), f(Y + 4 - 46 * v * v + dy * (0.5 + 0.6 * nay(v * 2))), f(r * nay(v / 0.2) * (1 - muot((v - 0.5 - j * 0.05) / 0.4))), M.trang)).join(''))
        }
      },
    },
  })

  /* ================= 胆: túi mật gan dạ ================= */
  NHAN_VAT.tuimat = vat('Túi mật', 88, 138, outline([[-9, -99, 0.6], [-4, -110, 0.7], [8, -114, 0.7], [12, -105, 0.6], [9, -98], [13, -88], [27, -71], [42, -45], [40, -20], [24, -4], [0, 0], [-24, -4], [-40, -20], [-43, -44], [-30, -71], [-15, -87]]), { x: 13.5, y: -44, to: 1.6 }, () => [
    // Ống mật: cổ túi cong sang phải, nhập vào ống gan chẻ đôi ở trên và chảy xuống dưới.
    { lop: 'sau', thu: 0, goc: [2, -100], ve: vach('M1-102C4-116 20-119 36-108M36-130C35-112 36-96 44-82M36-128L24-140M36-128L49-139', '#c3a93f', 10) },
    { lop: 'than', thu: 0, goc: [-26, -50], ve: vach('M-31-46C-29-57-23-67-17-75', '#a9c97f', 5) }, { lop: 'than', thu: 1, goc: [0, -96], ve: vach('M-8-92Q0-88 8-92', '#4f7433', 2.6) },
  ], { mau: { mau: '#6f9b48' } })
  Object.assign(CANH, {
    胆: {
      lon: 4.1, dat: 868, D: 9.6, vai: { ma: { x: 780, y: 838, lon: 0.93, rieng: 1 }, muc: { x: 212, lon: 0.86 }, tui: { ai: 'tuimat', x: 446, lon: 0.76, rieng: 1 } },
      dien: ['0.75 muc nhin xuong', '1.5 muc nhin tui', '1.8 tui nhin ta', '2.2 tui mat vui 0.6', '2.9 ma nhin tui', '3 ma tay T hu 0.3', '3 ma tay P hu 0.3', '3.2 muc nhin ma', '3.2 muc mat tron 2.2', '3.2 tui nhin ma', '3.3 tui mat tron 0.6', '4.1 tui mat ngu 0.4', '5.5 ma mat tron 1.6', '5.5 ma tay T ma 0.25', '5.5 ma tay P ma 0.25', '6.9 muc nhin tui', '7 tui nhin muc', '7.2 muc mat vui 1.2', '7.3 tui nhin ta', '7.35 tui mat vui 1', '7.2 muc nhay 1 14'],
      BUOC: [4.6, 5.05],
      sua(the, ta, vai) {
        const g = the.ma, m = the.muc, t = the.tui, V = vai.ma.m; chuiRa(vai, the, 'tui', vai.muc.m.raSan(m, [4, -36]), ta, 0.95, 0.75, 8.8)
        // Ma hiện ra, doạ, rồi hết hồn bay tuốt ra ngoài.
        const vao = nay((ta - 2.75) / 0.45), chay = kep((ta - 5.95) / 0.75); g.hien = ta < 2.75 || chay >= 1 ? 0 : tron(0.5, 1, vao); g.mo = kep((ta - 2.75) / 0.25); g.dat = 0.7
        g.dx += (460 * chay * chay) / V.s + (3 + 5 * len(ta, 5.05, 0.3)) * (1 - chay); g.dy -= 4 * S(ta * 3) + 13 * xung(ta, 5.45, 5.75); g.rot += 7 * S(ta * 9) * khoang(ta, 3.1, 4.5, 0.2) + 16 * muot(chay * 2) - 9 * khoang(ta, 3, 4.6, 0.25); if (ta > 5.8) g.gx = 1
        // Mực co rúm, run.
        const so = khoang(ta, 3.2, 6.5, 0.25); m.q += 0.13 * so; m.dx += S(ta * 42) * 0.9 * so - 3 * so; m.rot -= 5 * so
        // Túi mật ưỡn ngực, bước hai bước tới.
        const uon = khoang(ta, 4.35, 7, 0.3); t.rot -= 7 * uon; t.q += 0.12 * xung(ta, 4.05, 4.4) - 0.07 * uon; if (t.hien > 0.9) t.hien *= 1 + 0.16 * khoang(ta, 4.4, 8.3, 0.3)
        for (const b of this.BUOC) { t.dx += 11 * len(ta, b, 0.26); t.dy -= 13 * xung(ta, b, b + 0.26); t.q += 0.09 * rung(ta, b + 0.26, 17, 8) } t.dx -= 22 * len(ta, 7.7, 0.6)
      },
      dung(x) {
        const chi = DO_CANH.chiMinh(x, 'muc', 0.6, 2.2), g = x.el(x.sau, 'g')
        return (ta, the) => {
          chi(ta, the); const V = x.vai.tui.m; let d = ''; for (const b of this.BUOC) { const u = (ta - b - 0.26) / 0.45; if (u > 0 && u < 1) { const X = V.raSan(the.tui, [0, 0])[0]; for (const s of [-1, 1]) d += cham(f(X + s * (96 + 46 * u)), f(862 - 14 * u), f(17 * (1 - u)), M.trang) } }
          const u = (ta - 5.95) / 0.8; if (u > 0 && u < 1) for (let i = 0; i < 3; i++) d += vach(`M${f(690 + 90 * u + i * 26)} ${560 + i * 88}h${f(110 * (1 - u))}`, M.trang, 10); sua1(g, d)
        }
      },
    },
  })

  /* ================= 脑: bộ não ================= */
  const NAO_DAM = '#bf6c79'
  Object.assign(NHAN_VAT, {
    bonao: vat('Bộ não', 134, 104, outline([[0, -100, 0.6], [16, -106], [36, -101], [48, -90, 0.8], [62, -78], [66, -58, 0.8], [66, -40], [55, -26, 0.8], [38, -20], [20, -17, 0.7], [11, -10, 0.8], [8, -1, 0.6], [-7, 0, 0.6], [-11, -10, 0.8], [-21, -17, 0.7], [-38, -20], [-55, -26, 0.8], [-66, -41], [-66, -59, 0.8], [-61, -79], [-48, -91, 0.8], [-35, -102], [-16, -106]]), { x: 14, y: -44, to: 1.6 }, () => [
      { lop: 'than', thu: 0, goc: [0, -80], ve: vach('M0-99C4-90-4-82 0-70', NAO_DAM, 3.4) },
      { lop: 'than', thu: 1, goc: [0, -70], ve: doi(() => vach('M15-92C27-95 33-86 26-80S14-74 20-68M45-84C40-76 50-72 55-66M35-60C42-66 48-58 44-51S52-38 57-44', NAO_DAM, 3.4)) },
    ], { mau: { mau: '#e59aa3' }, mauMat: M.muc }),
    giaosu: {
      ten: 'Mực giáo sư', cao: 0.9, than: { w: 1, h: 1, seed: 105 }, mat: { y: -63, x: 12.5 }, vai: [25, -44], tayTruoc: 1, tay: { mau: { ao: '#f1e9d9' } }, tuThe: { T: 'xoe', P: 'xoe' },
      mon: (k, w) => [
        ...NHAN_VAT.bacsi.mon(k, w).slice(0, 2), { lop: 'than', thu: 1, goc: [0, -44], ve: `<g transform="translate(0 -40)">${no(0.42, M.nghe, '#b57f1f')}</g>` },
        { lop: 'sau', thu: 1, goc: [0, -84], lac: 0.5, vien: 1, ve: doi(() => mien(outline([[18, -112, 0.6], [30, -118], [35, -108, 0.5], [48, -112], [48, -99, 0.5], [60, -96], [54, -85, 0.5], [61, -75], [49, -72, 0.5], [48, -60], [36, -66, 0.5], [26, -60], [20, -80]]), M.trang)) },
        { lop: 'truoc', thu: 1, goc: [0, -120], lac: 0.8, vien: 1, ve: mien(outline([[-9, -119, 0.6], [-14, -127], [-4, -125, 0.5], [1, -131], [6, -125, 0.5], [15, -127], [10, -118, 0.6], [0, -115]]), M.trang) },
        { lop: 'mat', thu: 2, goc: [0, -63], theo: 0.75, ve: kinh(12.5, -63, 10, M.nghe) + vach('M-21-79Q-13-84-6-79M7-79Q14-84 22-79', M.trang, 4) },
      ],
    },
  })
  const tia = (x, y, g, z) => (z < 0.03 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${f(z * 100) / 100})">${mien('M6-62L-20 2L-3 0L-9 46L22-14L5-12L18-60Z', M.nghe, `stroke="${M.nghe}" stroke-width="5" stroke-linejoin="round"`)}</g>`)
  Object.assign(CANH, {
    脑: {
      lon: 4.3, dat: 958, D: 8.8, vai: { giaosu: { x: 512 }, nao: { ai: 'bonao', x: 512, y: 424, lon: 0.76, rieng: 1 } },
      dien: ['0.8 giaosu nhin ta', '1.55 giaosu nhin nao', '1.75 nao nhin ta', '2.4 nao mat vui 0.7', '3.4 nao nhin len', '3.4 giaosu nhin len', '4.1 nao mat ngu 1.2', '5.35 nao mat tron 0.45', '5.85 nao nhin ta', '5.85 nao mat vui 1.3', '5.7 giaosu nhin ta', '5.9 giaosu mat vui 1.2', '5.7 giaosu nhun', '7.6 giaosu nhin nao'],
      nghi: (ta) => khoang(ta, 3.5, 5.3, 0.3),
      sua(the, ta, vai) {
        const p = the.nao, q = the.giaosu, m = vai.giaosu.m; chuiRa(vai, the, 'nao', m.raSan(q, [0, -100]), ta, 1.1, 0.7, 8, { cao: 30 }); p.dat = 0; p.nhinRot *= 0.4; p.dy -= 3 * S(ta * 2) * muot(p.hien)
        const k = this.nghi(ta); p.dx += S(ta * 34) * 0.9 * k; p.q += 0.02 * S(ta * 17) * k; if (p.hien > 0.9) p.hien *= 1 + 0.05 * k + 0.09 * xung(ta, 5.3, 5.8)
        // Gõ đầu hai cái.
        const n = (ta - 0.72) / 0.24, go = n > 0 && n < 2 ? S(n * PI) ** 2 : 0, z = khoang(ta, 0.4, 1.35, 0.3); tayToi(vai, the, 'giaosu', 'P', m.raSan(q, [29 + 11 * go, -98 - 5 * go]), z, { k: 1.4, chi: 1 }); q.rot -= 4 * z - 2.5 * go
      },
      dung(x) {
        const g = x.el(x.sau, 'g')
        return (ta) => { let d = ''; const k = this.nghi(ta); [[196, 190, -52], [828, 190, 52], [186, 372, -98], [838, 372, 98]].forEach(([X, Y, a], i) => { const u = (ta * 1.7 + [0, 0.5, 0.25, 0.75][i]) % 1, z = Math.max(k * nay(u / 0.25) * (1 - muot((u - 0.45) / 0.3)), khoang(ta, 5.32, 6.1, 0.15) * 1.2); d += tia(X, Y, a, z * 1.35) }); sua1(g, d) }
      },
    },
  })

  /* ================= 骨: khúc xương ================= */
  NHAN_VAT.khucxuong = vat('Khúc xương', 140, 66, outline([[-40, -47, 0.5], [-41, -60], [-54, -66], [-66, -58], [-65, -43], [-58, -34, 0.6], [-65, -24], [-67, -9], [-54, 0], [-41, -6], [-40, -19, 0.5], [0, -17], [40, -19, 0.5], [41, -6], [54, 0], [67, -9], [65, -24], [58, -34, 0.6], [65, -43], [66, -58], [54, -66], [41, -60], [40, -47, 0.5], [0, -49]]), { x: 12.5, y: -34, to: 1.5 }, () => [{ lop: 'than', thu: 0, goc: [0, -20], ve: vach('M-34-23.500Q0-21 34-23.500M-57-8Q-52-4.500-47-8M47-8Q52-4.500 57-8', '#dccfb6', 3.4) }], { mau: { mau: M.trang }, mauMat: M.muc })
  Object.assign(CANH, {
    骨: {
      lon: 4.4, dat: 884, D: 8.8, vai: { muc: { x: 280, lon: 0.92 }, cho: { x: 726, lon: 1.06 }, xuong: { ai: 'khucxuong', x: 280, y: 448, lon: 0.68 } },
      /** Giây ném và giây chó đớp được. */
      NEM: 3.05, DOP: 3.95,
      dien: ['0.9 cho nhin xuong', '1 xuong nhin ta', '1.3 muc nhin len', '1.7 xuong mat vui 0.8', '1.9 cho nhay 2 9', '2.6 muc nhin cho', '2.7 xuong nhin cho', '3.05 xuong mat tron 0.9', '3.1 cho nhin len', '3.5 muc nhin len', '4.2 muc nhin cho', '4.35 cho nhin ta', '4.4 cho mat vui 1.2', '4.5 xuong nhin ta', '4.8 xuong mat vui 1.6', '4.6 muc mat vui 1', '5.3 cho nhay 2 12', '5.4 muc nhay 1 12', '6.8 cho nhin muc', '7.1 muc nhin ta', '7.3 xuong mat vui 0.8', '7.4 cho nhin ta'],
      sua(the, ta, vai) {
        const m = the.muc, c = the.cho, x = the.xuong, X = vai.xuong.m, V = vai.muc.m, K = vai.cho.m, da = khoang(ta, 2.6, this.NEM, 0.25), u = kep((ta - this.NEM) / (this.DOP - this.NEM)), giu = 1 - len(ta, this.NEM - 0.03, 0.12)
        m.q += 0.1 * da; m.rot += -6 * da + 13 * xung(ta, this.NEM - 0.1, this.NEM + 0.55); x.dat = 0; x.nhinRot = 0
        // Chó nhảy lên đớp rồi đáp xuống.
        const b = (ta - 3.62) / 0.72; if (b > -0.25 && b < 0) c.q += 0.12 * S((b / 0.25 + 1) * PI); if (b > 0 && b < 1) { c.dy -= 34 * S(b * PI); c.rot += 8 * S(b * PI); c.dat = 1 - 0.5 * S(b * PI); c.q -= 0.05 * S(b * PI) } c.q += 0.08 * rung(ta, 4.34, 17, 7)
        const tren = V.raSan(m, [0, -140 + 6 * da]), mom = K.raSan(c, [-20, -31])
        if (u <= 0) { x.rot = m.rot * 0.8 + 4 * S(ta * 2.2) * khoang(ta, 0.9, 2.5, 0.3); neo(X, x, [0, -33], tren) }
        else if (u < 1) { x.hien = tron(1, 0.64, u); x.xoay = 360 * u; neo(X, x, [0, -33], vong([280, 338], mom, 150, u)) }
        else { x.hien = 0.64; x.rot = c.rot + c.nhinRot; neo(X, x, [0, -33], [mom[0] + c.gx * 20, mom[1] + c.gy * 16]) }
        for (const t of ['T', 'P']) { const s = phia(t); if (giu > 0) tayToi(vai, the, 'muc', t, u > 0 ? V.raSan(m, [s * 34, -118]) : X.raSan(x, [s * 38, -18]), giu * nay((ta + 0.2) / 0.4), { k: 1, dai: 104 }) }
      },
    },
  })

  /* ================= 皮: vỏ chuối ================= */
  const VO = '#e9b93c', VO_DAM = '#c8942a', CUONG = '#7a5a2c'
  const VIEN_CHUOI = outline([[-6, -170, 0.4], [5, -171, 0.4], [7, -156], [17, -142], [27, -118], [31, -88], [28, -52], [18, -20], [8, -3], [-3, 0], [-13, -6], [-24, -26], [-32, -56], [-33, -90], [-27, -120], [-16, -143], [-7, -156]])
  const RUOT_C = outline([[0, -152], [14, -143], [23, -120], [26, -90], [25, -58], [27, -48, 0.6], [18, -20], [8, -3], [-3, 0], [-13, -6], [-24, -26], [-30, -50, 0.6], [-28, -62], [-28, -92], [-23, -121], [-13, -144]])
  const DAY_VO = outline([[-31, -58, 0.4], [-16, -50], [0, -58, 0.4], [14, -50], [28, -57, 0.4], [26, -42], [18, -20], [8, -3], [-3, 0], [-13, -6], [-24, -26]])
  const VO_KIN = vach('M4-152C15-126 18-70 5-12', VO_DAM, 3) + mien('M-6-170L5-171L7-157Q0-153-7-157Z', CUONG)
  /** Hai dải vỏ hai bên. mo: 0 khép kín, 1 xoè hẳn. che: 1 là kéo lên khép vạt trước ngực. */
  const daiVo = (mo, che, t) => {
    const l3 = (a, b, c) => a.map((_, i) => tron(tron(a[i], b[i], mo), c[i], che)), d = S(t * 2.3) * 2 * mo * (1 - che)
    return [-1, 1].map((s) => ({ a: l3([s * 13, -46], [s * 20, -44], [s * 21, -40]), b: l3([s * 25, -106], [s * 52, -112], [s * 40, -84]), c: l3([s * 3, -164], [s * 72 + d, -34 + d], [-s * 12, -84 + s * 3]), w: tron(17, 14, Math.max(mo, che)) }))
  }
  const veDai = ({ a, b, c, w }, m) => mien(khucTua(a, b, c, (t) => w * (1 - 0.62 * t * t)), m)
  NHAN_VAT.quachuoi = vat('Quả chuối', 70, 171, VIEN_CHUOI, { giua: -1, x: 11.5, y: -108, to: 1.5 }, () => [
    { ten: 'sau', lop: 'sau', thu: 0, goc: [0, -46], vien: 1, ve: '' }, { ten: 'truoc', lop: 'than', thu: 0, goc: [0, -46], ve: VO_KIN },
  ], { mau: { mau: VO }, mauMat: M.muc })
  Object.assign(CANH, {
    皮: {
      lon: 4.5, dat: 896, D: 9, vai: { chuoi: { ai: 'quachuoi', x: 512 } },
      dien: ['0.8 chuoi nhin ta', '1.5 chuoi mat vui 0.7', '2.8 chuoi nhin trai', '3.4 chuoi nhin phai', '4.2 chuoi nhin ta', '4.75 chuoi nhin xuong', '5.1 chuoi mat tron 0.75', '5.2 chuoi giatminh', '6 chuoi nhin trai', '6.7 chuoi nhin phai', '7.2 chuoi nhin ta', '7.3 chuoi mat ngu 0.8'],
      mo: (ta) => kep(nay((ta - 1.05) / 0.55), 0, 1.1) * (1 - len(ta, 7.95, 0.45)), che: (ta) => nay((ta - 5.45) / 0.35) * (1 - len(ta, 7.9, 0.4)),
      sua(the, ta) { const p = the.chuoi, r = khoang(ta, 5.8, 7.8, 0.3); p.nhinRot *= 0.6; p.q += 0.06 * r - 0.06 * xung(ta, 1, 1.5) + 0.06 * rung(ta, 1.55, 16, 6); p.dx += S(ta * 30) * 0.5 * r; p.rot += 5 * S(ta * 2.6) * khoang(ta, 2.6, 4.6, 0.3) },
      dung(x) {
        const m = x.vai.chuoi.m, nh = nhapDo(1.65, 5.2)
        return (ta) => {
          const mo = this.mo(ta), che = this.che(ta), d = nh(ta); if (mo < 0.03) { doiThan(m, VIEN_CHUOI); sua1(mon(m, 'sau'), ''); return sua1(mon(m, 'truoc'), VO_KIN) }
          const do_ = (h) => (d > 0.01 ? `<g opacity="${f(d * 100) / 100}">${h}</g>` : ''), truoc = mo < 0.45 || che > 0.45, trong = mo > 0.6 && che < 0.4
          doiThan(m, RUOT_C); const vo = daiVo(mo, che, ta).map((q) => veDai(q, VO) + do_(veDai(q, M.son)) + (trong ? mien(khucTua(q.a, q.b, q.c, (t) => q.w * 0.45 * (1 - 0.62 * t * t), 0.12, 0.86), '#f7e6ac') : '')).join('')
          sua1(mon(m, 'sau'), truoc ? '' : vo)
          sua1(mon(m, 'truoc'), mien(RUOT_C, '#fdf3d6') + vach('M12-138C18-122 19-100 18-78', '#ecdba9', 3) + mien(DAY_VO, VO) + do_(mien(DAY_VO, M.son)) + (truoc ? `<g stroke="${VO_DAM}" stroke-width="2.4">${vo}</g>` : ''))
        }
      },
    },
  })
}
