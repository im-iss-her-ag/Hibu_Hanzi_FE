/* HÌNH VẼ THÊM CHO H1 (đợt "cả chữ hoá hết"): chữ số và bộ đếm, la bàn, cửa, lịch, bảng...
   Nạp sau them.js. Quy ước vẽ: xem mục 7 của thiet-ke.md. */
{
  /** Nét kẻ thành dải kín, đầu tròn. Trả về đường chỉ có M, L, Z nên doi() được. */
  const dai = (d, w) => d.split(/(?=M)/).filter(Boolean).flatMap((z) => { const q = duoi(z), l = [[q[0]]]; for (let i = 1; i < q.length; i++) { l.at(-1).push(q[i]); const a = q[i - 1], b = q[i], c = q[i + 1]; if (c) { const g = Math.atan2(c[1] - b[1], c[0] - b[0]) - Math.atan2(b[1] - a[1], b[0] - a[0]); if (C(g) < 0.72) l.push([b]) } } return l }).map((z) => {
    const q = z.filter((a, i, l) => !i || Math.hypot(a[0] - l[i - 1][0], a[1] - l[i - 1][1]) > 0.3), n = q.length, r = w / 2, T = q.map((_, i) => { const a = q[Math.max(0, i - 1)], b = q[Math.min(n - 1, i + 1)], l = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1; return [(b[0] - a[0]) / l, (b[1] - a[1]) / l] })
    const mu = ([x, y], [u, v]) => [-1, -0.5, 0, 0.5, 1].map((k) => { const g = k * P / 2; return [x + (u * C(g) - v * S(g)) * r, y + (v * C(g) + u * S(g)) * r] }), L = q.map(([x, y], i) => [x + T[i][1] * r, y - T[i][0] * r]), R = q.map(([x, y], i) => [x - T[i][1] * r, y + T[i][0] * r]).reverse()
    return 'M' + [...L, ...mu(q[n - 1], T[n - 1]), ...R, ...mu(q[0], T[0].map((v) => -v))].map(([x, y]) => `${f(x)} ${f(y)}`).join('L') + 'Z'
  }).join('')
  // ---------- Bộ chữ kẻ tay ----------
  const NETCHU = {
    0: 'M0-38C-28-38-28 38 0 38S28-38 0-38', 1: 'M-13-23 5-38V38', 2: 'M-20-20C-20-46 22-44 20-16C18 4-10 16-21 37H22', 3: 'M-18-31C-4-44 20-40 18-20C17-6 4-2-4-2C8-2 22 4 20 20C18 42-10 42-20 29', 4: 'M10 38V-38L-24 16H24', 5: 'M18-37H-12L-16-5C-2-14 22-10 20 14C18 40-10 42-20 29',
    6: 'M14-36C-12-30-21-8-20 14C-19 44 20 44 20 14C20-12-16-12-20 10', 7: 'M-20-37H20L-6 38', 8: 'M0-3C-22-8-20-38 0-38S22-8 0-3C-28 4-26 38 0 38S28 4 0-3', 9: 'M-14 36C12 30 21 8 20-14C19-44-20-44-20-14C-20 12 16 12 20-10',
    A: 'M-24 38 0-38 24 38M-14 14H14', B: 'M-16-37V37M-16-37H2C26-37 26-3 2-3H-16M2-3C30-3 30 37 2 37H-16', D: 'M-14-37V37H-2C30 37 30-37-2-37H-14M-26 0H2', T: 'M-24-37H24M0-37V38', N: 'M-20 38V-37L20 37V-38', M: 'M-27 38V-37L0 12 27-37V38',
    u: 'M-16-12V16C-16 42 16 42 16 16M16-12V38M16-10C26-10 28-18 26-24', c: 'M18-4C6-18-18-14-18 13S6 46 18 30', k: 'M-14-38V38M16-12-13 14M-3 7 17 38', m: 'M-27 38V-10M-27 2C-22-14 0-14 0 4V38M0 4C2-14 27-14 27 4V38', '?': 'M-18-20C-18-44 20-44 18-18C16-4 0-2 0 13M0 34 0.4 34.4', '!': 'M0-38V10M0 33 0.4 33.4', '¥': 'M-22-38 0-4 22-38M0-4V38M-18 5H18M-18 20H18', '+': 'M-20 0H20M0-20V20', '=': 'M-20-9H20M-20 11H20', V: 'M0-38V-26M-32-20H32M18-20C10 10-8 28-30 38M-18-20C-10 10 8 28 30 38', '.': 'M0 47 0.4 47.4', ' ': '',
  }
  const RONG = { 1: 38, '!': 24, ' ': 24, M: 74, m: 74, '.': 0, u: 54, c: 48 }
  /** Dòng chữ s, tâm (x, y), cỡ k (1 là cao 76), nét dày w. Dấu chấm nằm dưới chữ đứng trước nó. */
  const chu = (s, x = 0, y = 0, k = 1, w = 13) => { const l = [...s], r = l.map((c) => RONG[c] ?? 56), t = r.reduce((a, b) => a + b, 0); let a = -t / 2; return l.map((c, i) => { const o = c === '.' ? a - r[i - 1] / 2 : a + r[i] / 2; a += r[i]; return NETCHU[c] ? doi(dai(NETCHU[c], w), x + o * k, y, k) : '' }).join('') }

  // ---------- Nhịp đếm chung: n món hiện lần lượt cùng lúc với con số ----------
  const NGHI = 1.3
  const demSo = (t, n) => { const b = Math.min(0.46, 3.6 / n), p = lapT(t, NGHI + 0.25 + n * b + 1.9) * (NGHI + 0.25 + n * b + 1.9); if (p < NGHI) return [n, 1]; const q = p - NGHI - 0.25; if (q < 0) return [0, 1]; const c = Math.min(n, Math.floor(q / b) + 1); return [c, bung(kep((q - (c - 1) * b) / 0.22))] }
  const xh = (i, n) => (t) => { const [c, u] = demSo(t, n); return i < c ? { z: i === c - 1 ? u : 1, o: 1 } : { z: 0, o: 0 } }
  const DEMM = {}; for (const [n, ten] of [[1, 'a'], [2, 'b'], [3, 'c'], [4, 'd']]) for (let i = 0; i < n; i++) DEMM[`xh${ten}${'abcd'[i]}`] = xh(i, n)

  // ---------- Hình dùng lại ----------
  const BONG = VAT.bongchu[0], TAO = VAT.tao[0], HOP = VAT.hoprong, NGUOI = (x, y, k) => doi(MUCNHO, x, y, k), VUONG = (w, h, r = 6) => rr(-w / 2, -h / 2, w, h, r)
  const lo = (d) => F(d, '$o'), vienM = (w) => `stroke="$m" stroke-width="${w}" stroke-linejoin="round"`
  const lichNgay = (k) => { const o = (x, so, chon) => (chon ? F(rr(x - 19, -30, 38, 52, 5), '$r') + F(rr(x - 19, -30, 38, 12, 5), '$m') + lo(chu(so, x, 3, 0.36, 15)) : F(rr(x - 14, -18, 28, 38, 4), '$o', vienM(3)) + F(rr(x - 14, -18, 28, 9, 3), '$m') + F(chu(so, x, 6, 0.24, 14), '$m')); return [rr(-50, 30, 100, 5, 2.5), o(-33, '14', k === 0) + o(0, '15', k === 1) + o(33, '16', k === 2)] }
  const traiQ = [[-34, 34], [-12, 36], [11, 35], [33, 34], [-24, 14], [-1, 15], [22, 14], [-12, -5], [11, -4], [0, -24]]
  const giay = (w = 66, h = 84) => VUONG(w, h, 5)

  bosung({
    CSS: `.a-duong{animation:a-duong .7s linear infinite}@keyframes a-duong{to{transform:translateX(-25px)}}.a-hanhtinh{animation:a-quay var(--v,9s) linear infinite;animation-delay:var(--d,0s)}.a-rotn{animation:a-rotn .5s linear infinite}@keyframes a-rotn{to{stroke-dashoffset:-28}}.a-nhapnhay{animation:a-nhapnhay 1s ease-in-out infinite alternate}@keyframes a-nhapnhay{to{opacity:.25}}`,
    VAT: {
      // số đứng yên
      ...Object.fromEntries([...'0123456789'].map((c) => ['so' + c, [chu(c), '']])), so100: [chu('100', 0, 0, 0.66, 17), ''], so7n: [chu('7', 0, 0, 0.8), ''],
      // số đếm lên 1..n
      ...Object.fromEntries([2, 3, 4, 5, 6, 7, 8, 9, 10].map((n) => ['demso' + n, [Array.from({ length: n }, (_, i) => (i === 9 ? chu('10', 0, 0, 0.86, 15) : chu(String(i + 1)))), '']])),
      daucong: [chu('+', 0, 0, 1.6, 9), ''], daubang: [chu('=', 0, 0, 1.6, 9), ''], daukhac: [chu('=', 0, 0, 1.6, 9) + dai('M-16 32 16-30', 10), ''], dauhoi: [chu('?'), ''], dauthan: [chu('!'), ''],
      dongtao: [traiQ.map(([x, y]) => doi(TAO, x, y, 0.27)), ''],
      batao: [[-32, 0, 32].map((x) => doi(TAO, x, 4, 0.34)), ''],
      // phương hướng
      laban4: [dai('M-46 0C-46-61 46-61 46 0S-46 61-46 0', 6), lo(ci(0, 0, 43)) + K('M-29-29 29 29M29-29-29 29', 2, '$m', 'opacity=".3" stroke-dasharray="4 6"') + F(chu('B', 0, -31, 0.2, 16) + chu('D', 31, 0, 0.2, 16) + chu('N', 0, 31, 0.2, 16) + chu('T', -31, 0, 0.2, 16), '$m') + G('kim', F('M0-22 7 0H-7Z', '$r') + F('M0 22 7 0H-7Z', '$m')) + F(ci(0, 0, 3), '$o')],
      // giờ giấc
      dongho12: [ci(0, 0, 49), lo(ci(0, 0, 41)) + F(chu('12', 0, -26, 0.25, 15), '$r') + F(ci(30, 0, 2.6) + ci(-30, 0, 2.6) + ci(0, 31, 2.6), '$m') + K('M0 2V-15', 7, '$m') + K('M0 2V-15', 3.4, '$r') + F(ci(0, 2, 4.4), '$m')],
      lichnay: lichNgay(1), lichqua: lichNgay(0),
      doinam: [[chu('2026', 0, 4, 0.4, 16), chu('2027', 0, 4, 0.4, 16)], ''],
      // vật và cảnh nhỏ
      caithia: [[outline([[0, -46], [15, -30], [13, -4], [0, 8], [-13, -4], [-15, -30]]) + outline([[-22, -36], [-10, -22], [-10, 2], [-24, 8], [-38, -8], [-36, -28]]) + outline([[22, -36], [36, -28], [38, -8], [24, 8], [10, 2], [10, -22]]), outline([[-14, 0], [0, -8], [14, 0], [24, 10], [20, 36], [8, 46], [-8, 46], [-20, 36], [-24, 10]])], F(outline([[-14, 0], [0, -8], [14, 0], [24, 10], [20, 36], [8, 46], [-8, 46], [-20, 36], [-24, 10]]), '$o', vienM(3.4)) + K('M0-38V-8M-26-28-18-4M26-28 18-4', 3) + K('M-7 8C-9 22-8 34-4 42M7 8C9 22 8 34 4 42', 2.6, '$m'), [0, 22, 8, 3, '$m'], ['var(--luc)', '$o']],
      trungga: [outline([[-20, -48], [-2, -26], [4, 4], [-6, 26], [-22, 32], [-38, 26], [-47, 4], [-40, -28]]), F(outline([[-20, -48], [-2, -26], [4, 4], [-6, 26], [-22, 32], [-38, 26], [-47, 4], [-40, -28]]), '$o', vienM(4)) + F(outline([[10, 0], [28, -8], [44, 2], [50, 20], [40, 36], [22, 46], [2, 40], [-14, 44], [-22, 30], [-12, 14]]), '$o', vienM(4)) + F(ci(20, 20, 14.5, 13), 'var(--vang)') + K('M13 14Q17 10 22 11', 3) + K('M-36-12Q-34-26-26-34', 3, '$m')],
      duongxuoc: [dai('M-36-42C-18-38-14-26-26-18C-44-8-40 0-28 6C-14 14-32 24-40 32C-24 22-6 36 14 36C28 36 40 33 50 28', 17), K('M-33-41C-18-37-16-27-28-19C-42-9-38-1-26 5C-14 13-26 23-34 29M-22 29C-8 33 2 36 14 36C28 36 38 34 48 29', 2.6, '$o', 'stroke-dasharray="7 7"')],
      lopdat: ['M-50-12Q-38-18-26-12T0-12T26-12T50-12V46H-50Z', lo(outline([[-34, 6], [-24, 4], [-22, 12], [-32, 15]]) + outline([[18, 24], [32, 22], [34, 32], [20, 34]]) + outline([[-14, 30], [-6, 28], [-4, 34], [-12, 37]]) + ci(8, 4, 3) + ci(38, 4, 2.6) + ci(-40, 34, 2.6)) + F('M0-14C-3-28-20-32-24-30C-22-19-12-13 0-14ZM0-16C2-34 18-42 24-38C24-26 12-16 0-16Z', 'var(--luc)') + K('M0-8V-20', 4, 'var(--luc)') + K('M10 16Q15 9 20 15T31 14', 5.4, '$r')],
      hemattroi: [ci(0, 0, 13), K('M-24 0A24 24 0 1 1 24 0A24 24 0 1 1-24 0M-43 0A43 43 0 1 1 43 0A43 43 0 1 1-43 0', 2, '$m', 'opacity=".45"') + G('a-hanhtinh', F(ci(24, 0, 5), '$m'), '--v:3.4s') + G('a-hanhtinh', F(ci(43, 0, 7.6), '$m') + K('M31 5Q43 9 55-5', 2.4, '$m'), '--v:7s;--d:-2s') + G('a-hanhtinh', F(ci(-43, 0, 4), '$m'), '--v:5.4s') + lo(ci(-4.5, -1, 1.9) + ci(4.5, -1, 1.9))],
      soxoay: [['1', '2', '3', '4', '5', '?'].map((c) => chu(c)), ''],
      ailadoan: [NGUOI(0, 46, 0.76), lo(chu('?', 0, -8, 0.42, 16))],
      dokm: [dai('M-46 34 46-34', 3.4), K('M-52 26-40 42M40-42 52-26', 5) + lo(rr(-25, -12, 50, 24, 6)) + F(chu('99', -11, 0, 0.2, 17) + chu('km', 13, 0, 0.2, 14), '$r')],
      vachkm: [dai('M-48 0H48', 4.4), K('M-48-9V9M48-9V9', 5) + lo(rr(-30, -14, 60, 28, 6)) + F(chu('99', -14, 0, 0.27, 17) + chu('km', 15, 0, 0.27, 13), '$r')],
      sanda: ['M-34-26H34L50 40H-50Z', K('M-41 7H41M-28-20H28L43 34H-43ZM-13-20 -14-12H14L13-20M-20 34-18 24H18L20 34', 2.4) + `<ellipse cx="0" cy="7" rx="12" ry="7" fill="none" stroke="$o" stroke-width="2.4"/>` + K('M-13-26V-42H13V-26', 4, '$m')],
      canphong: [pg([-50, -40], [50, -40], [50, 44], [-50, 44]), lo(rr(-43, -33, 86, 70, 2)) + F(rr(-34, -25, 26, 26, 2), '$m') + lo(rr(-30, -21, 8, 8, 0) + rr(-20, -21, 8, 8, 0) + rr(-30, -11, 8, 8, 0) + rr(-20, -11, 8, 8, 0)) + F('M-34 14H10V24H-34ZM-34 8H-22V14H-34Z', '$r') + K('M-34 6V32M10 14V32', 4, '$m') + K('M30 34V4', 3, '$m') + F('M22-14H38L43 4H17Z', '$m') + K('M8-33V-24', 2.4, '$m')],
      kyhieunam: [dai('M-12-14C-34-14-34 20-12 20S10-14-12-14M4-6 34-36M12-38H36V-14', 10), ''], kyhieunu: [dai('M0-42C-22-42-22-8 0-8S22-42 0-42M0-8V42M-18 18H18', 10), ''],
      bangtoan: [VUONG(100, 62, 5), K('M-44-25H44V25H-44Z', 2.4) + lo(chu('1+1=2', 0, 0, 0.29, 14))],
      tapviet: [giay(84, 84), lo(rr(-36, -36, 72, 72, 2)) + K('M-36 0H36M0-36V36', 2, 'var(--ke)', 'stroke-dasharray="5 5"') + F(chu('A', 0, 2, 0.7, 14), '$r')],
      bonga: [BONG, lo(chu('A', 0, -8, 0.42, 16))], bongvan: [BONG, lo(chu('V', 0, -8, 0.42, 14))],
      xuyen: [ci(0, 0, 47), K('M-37 0A37 37 0 1 1 37 0A37 37 0 1 1-37 0', 3) + lo(chu('¥', 0, 1, 0.62, 14))],
      themac: ['M-50 0-30-24H46Q50-24 50-20V20Q50 24 46 24H-30Z', lo(ci(-33, 0, 5) + chu('9999', 9, 0, 0.27, 16))],
      giaythi: [giay(), lo(VUONG(56, 74, 2)) + K('M-18-14H18M-18 0H18M-18 14H8M-18 28H12', 3.4, '$m')],
      theten: [VUONG(96, 62, 9), lo(rr(-41, -9, 82, 33, 3)) + lo(ci(-16, -20, 3) + ci(16, -20, 3)) + F(chu('Muc.', 0, 5, 0.3, 14), '$m')],
      cuamo: [pg([-34, -50], [22, -50], [22, 48], [-34, 48]), F(pg([22, -50], [48, -40], [48, 54], [22, 48]), '$r') + lo(ci(41, 6, 3)) + K('M-34 48H22', 3)],
      nenduong: [rr(-60, -9, 120, 18, 2), G('a-duong', K(Array.from({ length: 8 }, (_, i) => `M${-60 + i * 25} 0h12`).join(''), 3))],
      lyrot: ['M-32-40H32L26 44Q25 48 20 48H-20Q-25 48-26 44Z', lo('M-26.500-36H26.500L21 42H-21Z') + G('muc', F('M-25-26H25L21 42H-21Z', 'var(--lam)')), [0, 8, 10, 3.6]],
      dongnuoc: [rr(-4, -50, 8, 100, 4), K('M0-46V46', 3, '$o', 'stroke-dasharray="10 18" class="a-rotn" opacity=".7"')],
      docnui: ['M-50 46 50-24V46Z', lo(ci(20, 24, 3) + ci(34, 10, 3) + ci(0, 34, 2.6))],
      bacuoi: [[-30, 0, 30].map((x) => doi(outline([[-15, -9, 0.5], [-26, -17, 0.4], [-25, 0, 0.4], [-26, 17, 0.4], [-15, 9, 0.5], [0, 14], [15, 9, 0.5], [26, 17, 0.4], [25, 0, 0.4], [26, -17, 0.4], [15, -9, 0.5], [0, -14]]), x, x ? 10 : -12, 0.58)), ''],
      phaono: [[[0, 0, 1], [-34, -26, 0.5], [35, -20, 0.6]].map(([x, y, k]) => Array.from({ length: 10 }, (_, i) => { const g = i * P / 5; return dai(`M${f(x + C(g) * 14 * k)} ${f(y + S(g) * 14 * k)}L${f(x + C(g) * 34 * k)} ${f(y + S(g) * 34 * k)}`, 6 * k) }).join('')), ''],
    },
    HAITREN: ['bang0','bang1','bang2','bang3','bang4','bang5','bang6','bang7','bang8','bang9','bang10','bang100'],
    CAM: {
      // bảng số giơ trên đầu
      ...Object.fromEntries(['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '10', '100'].map((n) => ['bang' + n, F(rr(-45, -84, 90, 80, 10), '$c', 'stroke="var(--nen)" stroke-width="3" paint-order="stroke"') + F(chu(n, 0, -44, n.length > 2 ? 0.6 : n.length > 1 ? 0.72 : 0.8, n.length > 2 ? 18 : 15), '$o')])),
      bien100: F(rr(-2.6, -44, 5.2, 58, 2)) + F(rr(-40, -88, 80, 46, 7), '$c', 'stroke="var(--nen)" stroke-width="3" paint-order="stroke"') + F(chu('100', 0, -65, 0.42, 17), '$o'),
    },
    DEO: {
      aoso7: (o, y, r) => ['', D1('M-31-35Q0-26 31-35L31-6Q0 4-31-6Z', r, F(chu('7', 0, -16, 0.26, 17), '$o') + K('M-28-9Q0 0 28-9', 2))],
    },
    TT: {
      /* Đứng yên cho máy đổi màu thân (chữ 白) */
      doimau: ['dung', 'len', 'len', 'vui', 'cuoi', (m, t) => { m.rot = S(t * 2.2) * 5; m.dy = -Math.abs(S(t * 2.2)) * 4 }],
    },
    DONG: {
      demlen: (t, n) => { const [c, u] = demSo(t, n); return { g: 'T', manh: (i) => (i === c - 1 ? { o: 1, k: 0.6 + 0.4 * u } : { o: 0 }) } },
      hiendan: (t, n) => { const [c, u] = demSo(t, n); return { manh: (i) => (i < c ? { o: 1, k: i === c - 1 ? u : 1 } : { o: 0, k: 0.01 }) } },
      hiensau: (t, n) => { const [c, u] = demSo(t, n - 1); return { manh: (i) => (!i || i <= c ? { o: 1, k: i && i === c ? u : 1 } : { o: 0, k: 0.01 }) } },
      soxoay: (t, n) => { const p = lapT(t, 3.4), c = p < 0.34 || p > 0.8 ? n - 1 : Math.floor(t * 9) % (n - 1); return { manh: (i) => ({ o: i === c ? 1 : 0 }) } },
      doinam: (t) => { const p = lapT(t, 4.4), u = p < 0.42 ? 0 : muot((p - 0.42) / 0.12), v = p > 0.96 ? 1 - (p - 0.96) / 0.04 : 1; return { manh: (i) => (i ? { o: u * v, y: 0.35 * (1 - u) } : { o: p > 0.96 ? 1 - v : 1 - u, y: -0.35 * u * v }) } },
      hoatrang: (t) => { const p = lapT(t, 5), u = p < 0.16 ? 0 : p < 0.34 ? muot((p - 0.16) / 0.18) : p < 0.86 ? 1 : 1 - muot((p - 0.86) / 0.14); return { trang: u } },
      rotnuoc: (t) => ({ o: lapT(t + 3.6, 5) < 0.74 ? 1 : 0 }),
      rakhoi: (t) => { const p = lapT(t + 2.6, 4), u = muot(p / 0.6); return { X: -34 * (1 - u), o: Math.min(1, p * 8, (1 - p) * 10) } },
      vaotrong: (t) => { const p = lapT(t, 4), u = muot((p - 0.12) / 0.6); return { X: 34 * u, o: p < 0.62 ? 1 : p < 0.74 ? 1 - (p - 0.62) / 0.12 : p < 0.9 ? 0 : (p - 0.9) / 0.1 } },
      datxuong: (t) => { const p = lapT(t, 3.4), u = p < 0.3 ? 0 : p < 0.5 ? muot((p - 0.3) / 0.2) : p < 0.82 ? 1 : 1 - muot((p - 0.82) / 0.18); return { Y: -24 * u } },
      truotdi: (t) => { const p = lapT(t + 1.6, 3.2); return { X: -7 + 14 * muot(p < 0.7 ? p / 0.7 : 1 - (p - 0.7) / 0.3) } },
      ...DEMM,
    },
  })
  // Các chuyển động quyết định "đang có món nào": phải đúng cả lúc cảnh còn đứng yên.
  for (const k of ['demlen', 'hiendan', 'hiensau', 'soxoay', 'doinam']) DONGLUON.add(k)
}
