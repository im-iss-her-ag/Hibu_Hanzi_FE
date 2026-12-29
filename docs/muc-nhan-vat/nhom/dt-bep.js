/* ĐỘNG TỪ · Bếp, bàn ăn: 切 翻 烤 烧 燃 冒 尝 做 用 分 摆 倒 注 待   (giao-viec-11.md, V11)
   Đồ dùng chung: DO_CANH.bep (bếp và nồi: lửa, sôi, hơi theo mức 0 tới 1), DO_CANH.luaBep (đám lửa bập bùng), DO_CANH.hoiCuon (hơi trắng cuộn lên), NHAN_VAT.thot (thớt), NHAN_VAT.daothai (dao bếp nằm ngang). */
{
  const { goc } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin } = DO_CANH.tien, { toe, nhayTay } = DO_CANH.dt
  const DAT = '#d7c69f', GO = '#c98d56', GO_SANG = '#e0b078', GO_DAM = '#8a5029', NUOC = '#5b9fd0', NUOC_NHAT = '#a9d3ea', THEP = '#b4bfc1', THEP_DAM = '#7b8a90', LUA = '#dd4b2a', LUA_CAM = '#f08a34', LUA_VANG = '#f8cf55', VANG = '#e2a23e', VANG_DAM = '#c07a2a', BOT = '#f3dfb4'
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  /** Nhóm đặt ở (x, y), quay g độ, cỡ k. */
  const nhom = (x, y, g, k, s, ky = k) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${k.toFixed(3)} ${ky.toFixed(3)})">${s}</g>`)
  const dam = (k, s) => (k <= 0.01 ? '' : `<g opacity="${f(kep(k) * 100) / 100}">${s}</g>`)
  /** Quay điểm quanh gốc g độ. */
  const xoay = (P, g) => { const c = C((g * PI) / 180), s = S((g * PI) / 180); return P.map(([x, y, ...r]) => [x * c - y * s, x * s + y * c, ...r]) }
  const pha = (a, b, u) => (u <= 0 ? a : u >= 1 ? b : `color-mix(in srgb, ${b} ${Math.round(u * 100)}%, ${a})`)
  const du = (v, n) => ((v % n) + n) % n
  /** Khoá theo giờ: [[giây, giá trị], …], đi mượt giữa hai mốc. */
  const khoa = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) return tron(K[i - 1][1], K[i][1], muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0]))); return K.at(-1)[1] }
  /** Vai ten nhìn theo một điểm trên sân, u: mức theo. */
  const ngo = (vai, the, ten, [X, Y], u = 1) => { if (u <= 0) return; const m = vai[ten].m, p = the[ten], dx = X - m.x - p.dx * m.s, dy = Y - m.y - (p.dy + m.m.y) * m.s, d = Math.hypot(dx, dy) || 1, z = Math.min(1, d / 180); p.gx = tron(p.gx, (dx / d) * z, u); p.gy = tron(p.gy, kep((dy / d) * z * 1.15, -1, 1), u); p.nhinRot = tron(p.nhinRot, (dx / d) * 3, u) }
  /** Mấy sợi hơi nóng uốn lượn, chân ở y, trải từ x0 tới x1. */
  const soiHoi = (x0, x1, y, cao, t, k = 1, n = 3, w = 11) => (k <= 0.02 ? '' : `<g opacity="${f(k * 90) / 100}">` + vach(Array.from({ length: n }, (_, i) => { const x = tron(x0, x1, n > 1 ? i / (n - 1) : 0.5), l = cao * (0.78 + 0.22 * S(t * 1.5 + i * 2.1)) * (i % 2 ? 1 : 0.82), P = (j) => [x + S(j * 0.72 - t * 3 + i * 1.7) * (3 + j * 1.7), y - (l * j) / 8]; let d = 'M' + P(0).map(f).join(' '); for (let j = 1; j < 8; j++) { const a = P(j), b = P(j + 1); d += `Q${f(a[0])} ${f(a[1])} ${f((a[0] + b[0]) / 2)} ${f((a[1] + b[1]) / 2)}` } return d }).join(''), M.trang, w) + '</g>')
  /** Sàn, mọc từ dưới lên. */
  const san = (y, h, mau = DAT) => mien(`M-60 ${f(y + (1100 - y) * (1 - kep(h)))}Q512 ${f(y - 9 + (1100 - y) * (1 - kep(h)))} 1084 ${f(y + 2 + (1100 - y) * (1 - kep(h)))}V1110H-60Z`, mau)
  /** Vẽ lại riêng khúc bàn tay của vai ten lên trên món đồ đang cầm (đồ nằm trước thân, tay vòng ra sau rồi nắm lấy). Trả về hàm (ta, the, [X, Y], r, D): chuỗi SVG của khúc tay trong vòng tròn bán kính r quanh (X, Y). */
  const tayDe = (x, ten, t = 'P') => { const id = maId('td'), m = x.vai[ten].m, h = '#' + m.tay[t].da.id; return (ta, the, [X, Y], r, D) => { const T = `matrix(${m.maTran(DO_CANH.tho(m, the[ten], ta, D)).map((v) => v.toFixed(3)).join(' ')})`; return `<clipPath id="${id}"><circle cx="${f(X)}" cy="${f(Y)}" r="${f(r)}"/></clipPath><g clip-path="url(#${id})"><g transform="${T}"><use href="${h}" stroke="${GIAY}" stroke-width="${f(13 / m.s)}" stroke-linejoin="round"/><use href="${h}" fill="var(--muc)"/></g></g>` } }
  const tinh = (s = 5) => s / 0.9 // lon cho muctinh để một đơn vị của mực dài s đơn vị sân

  /* ================= ĐỒ CHUNG ================= */
  Object.assign(DO_CANH, {
    /** Đám lửa bập bùng ba lớp, chân lửa ở (x, y), nửa bề ngang w, cao h. n: số ngọn. do: 0…1 ngả sang đỏ son (để nhấp nháy đỏ). nhat: 0…1 lửa cam nhạt, cho nhịp đỏ nổi hẳn lên. */
    luaBep(x, y, w, h, t, { n = 5, do: dd = 0, nhat = 0 } = {}) {
      if (h < 3 || w < 3) return ''
      const lop = (kx, ky, m, ph) => { const P = [[-0.8, 0.02, 0.7]]; for (let i = 0; i < n; i++) { const a = n > 1 ? -1 + (2 * i) / (n - 1) : 0, c = (1 - 0.5 * a * a) * (0.86 + 0.17 * S(t * (12 + ((i * 7) % 5)) + i * 2 + ph)), l = 0.09 * S(t * 8 + i * 1.7 + ph); P.push([a * 0.9 + l * 0.3 - 0.35 / n, c * 0.5, 0.8], [a * 0.86 + l * 1.5, c, 0.15]); if (i < n - 1) P.push([a * 0.86 + 0.86 / (n - 1) + l * 0.3, 0.34 + 0.07 * S(t * 11 + i), 0.6]) } P.push([0.8, 0.02, 0.7], [0, -0.05, 0.8]); return mien(outline(P.map(([a, b, r]) => [x + a * w * kx, y - b * h * ky, r])), m) }
      return lop(1, 1, pha(pha(LUA, '#f39a3f', nhat), '#c4281d', dd), 0) + lop(0.74, 0.68, pha(pha(LUA_CAM, '#f8bd58', nhat), '#d63a2c', dd), 2) + lop(0.48, 0.4, pha(pha(LUA_VANG, '#fde7a0', nhat), '#ec7560', dd), 4)
    },
    /** Hơi trắng cuộn lên từ (x, y): rong bề ngang, cao tầm bay, k: mức 0…1, n: số cụm. */
    hoiCuon(x, y, rong, cao, t, k = 1, { n = 9, to = 1, mau = M.trang, dam: d = 0.86 } = {}) {
      if (k <= 0.02) return ''; let s = ''
      for (let i = 0; i < n; i++) { const u = du(t * 0.42 + i / n, 1), r = (15 + 30 * u) * to * k * kep(u / 0.16) * kep((1 - u) / 0.42); if (r > 0.6) s += cham(f(x + (du(i * 0.618, 1) - 0.5) * rong * (1 + 0.5 * u) + 16 * S(u * 7 + i * 2)), f(y - cao * u * (0.45 + 0.55 * k)), f(r), mau) }
      return `<g opacity="${d}">${s}</g>`
    },
    /** Bếp và nồi. (x, y): giữa chân bếp trên mặt đất, s: cỡ (nồi rộng 84·s, cao tới miệng nồi: ga 122·s, cui 104·s).
        kieu: 'ga' (tủ bếp xanh ngọc) hoặc 'cui' (ba khúc củi dưới cái kiềng sắt). noi: 0 thì chỉ có bếp. nap: 1 có vung.
        lua, soi, hoi: mức 0…1. do: 0…1 lửa ngả đỏ son. t: giờ. nuoc: màu nước trong nồi. mauNoi: màu nồi. trong: SVG đặt trong lòng nồi, gốc ở giữa miệng nồi. */
    bep({ x = 512, y = 884, s = 4, t = 0, lua = 0, soi = 0, hoi = 0, do: dd = 0, nhat = 0, kieu = 'ga', noi = 1, nap = 0, nuoc = NUOC, mauNoi = '#5f6d73', trong = '' } = {}) {
      const ga = kieu === 'ga', D = ga ? -76 : -56, H = D - 46, T = (v) => v.toFixed(3); let o = E(0, 1, ga ? 62 : 58, 7, 'var(--bong)')
      if (ga) o += hop(-52, -66, 52, 0, 4, M.ngoc) + hop(-55, -67, 55, -57, 3, M.trang) + hop(-36, -44, 36, -8, 5, '#2b655e') + vach('M-26-37H26', M.trang, 3.4) + [-41, -29, 29, 41].map((X) => cham(X, -51, 3.4, M.trang)).join('') + hop(-34, -71, 34, -66, 2, '#3d484c')
      else o += vach(`M-24 ${D + 3}L-28-8M24 ${D + 3}L28-8`, '#3b4145', 4) // kiềng sắt: hai chân sau; hai chân trước vẽ sau ngọn lửa
      if (lua > 0.02) o += DO_CANH.luaBep(0, ga ? -65 : -8, ga ? tron(20, 45, lua) : tron(9, 46, lua), ga ? 8 + 28 * lua : 8 + 76 * lua, t, { do: dd, nhat, n: ga ? 7 : 5 })
      if (!ga) { // củi: hai khúc chéo và một khúc nằm ngang chìa đầu cắt ra trước
        const khuc = (X, Y, g, l) => `<g transform="translate(${X} ${Y}) rotate(${g})">${hop(-l, -6, l, 6, 4, '#7a4a2a') + vach(`M${-l + 9}-1.500H${l - 14}`, '#96633c', 1.8) + E(l - 1, 0, 3.6, 6, '#dcb07a') + E(l - 1, 0, 1.6, 2.8, '#b98350')}</g>`
        o += khuc(-4, -13, -16, 25) + khuc(5, -11, 197, 25) + khuc(0, -6, 0, 29); if (lua > 0.3) o += DO_CANH.luaBep(-3, -9, 17 * lua, 24 * lua, t * 1.15 + 3, { do: dd, nhat, n: 3 })
        o += vach(`M-41 ${D + 3}L-49 0M41 ${D + 3}L49 0`, '#4a5257', 5.5) + hop(-45, D, 45, D + 6, 3, '#4a5257')
      }
      if (hoi > 0.02 && !nap) o += DO_CANH.hoiCuon(0, H - 6, 44, 78, t, hoi, { to: 0.42, n: 8 })
      if (noi) {
        o += vach(`M-42 ${H + 12}H-52V${H + 21}H-42M42 ${H + 12}H52V${H + 21}H42`, pha(mauNoi, '#1d1a16', 0.25), 5)
        o += E(0, H, 42, 9, pha(mauNoi, '#fffdf6', 0.28)) + E(0, H + 0.6, 38, 7, pha(mauNoi, '#1d1a16', 0.35))
        const id = maId('bn'); o += `<clipPath id="${id}"><path d="M-38-${-H + 60}H38V${f(H + 0.6)}A38 7 0 0 1-38 ${f(H + 0.6)}Z"/></clipPath><g clip-path="url(#${id})">${E(0, H + 3, 36, 6.4, nuoc)}`
        if (soi > 0.02) for (let i = 0; i < 9; i++) { const u = du(t * 1.7 + i * 0.37, 1), X = -28 + ((i * 23) % 57); o += cham(X, f(H + 2 - 3 * u + ((i * 5) % 4)), f(4.6 * soi * S(u * PI)), pha(nuoc, '#fffdf6', 0.62)) }
        o += (trong ? `<g transform="translate(0 ${H})">${trong}</g>` : '') + '</g>'
        o += mien(`M-42 ${H}A42 9 0 0 0 42 ${H}L40 ${D - 8}Q38 ${D} 29 ${D}H-29Q-38 ${D}-40 ${D - 8}Z`, mauNoi) + vach(`M-33 ${H + 17}L-31 ${D - 12}`, pha(mauNoi, '#fffdf6', 0.35), 4)
        if (nap) { const n = soi * (3 + 7 * Math.abs(S(t * 15)) * (0.6 + 0.4 * S(t * 3.1))), g = soi * 4.5 * S(t * 15 + 0.6)
          if (soi > 0.05) for (let i = 0; i < 6; i++) { const u = du(t * 1.1 + i / 6, 1), h = i % 2 ? 1 : -1; o += cham(f(h * (38 + 26 * u)), f(H - 6 - 26 * u - 6 * S(u * 5 + i)), f((3 + 7 * u) * soi * kep(u / 0.15) * kep((1 - u) / 0.4)), M.trang) }
          o += `<g transform="translate(0 ${T(H - n)}) rotate(${T(g)})">${mien('M-43 1Q0 11 43 1C42-13 26-22 0-22C-26-22-42-13-43 1Z', pha(mauNoi, '#fffdf6', 0.16), vienGiay(1.6)) + vach('M-41 1.500Q0 10.500 41 1.500', '#d6dfe0', 3.2) + hop(-7, -32, 7, -21, 4, M.muc) + vach('M-27-11Q-20-16-12-17', pha(mauNoi, '#fffdf6', 0.5), 3)}</g>` }
      }
      return `<g transform="translate(${f(x)} ${f(y)}) scale(${T(s)})">${o}</g>`
    },
  })
  /* Dao bếp nằm ngang, mũi bên trái, cán chếch lên bên phải, lưỡi chạm thớt ở y = 0. */
  const NG = -10, daoD = xoay([[-70, -20, 2], [-46, -5, 24], [-10, 0, 24], [38, 0, 3], [38, -33, 3], [92, -36, 8], [97, -55, 8], [40, -59, 3], [-22, -59, 20], [-54, -44, 22]], NG)
  Object.assign(NHAN_VAT, {
    /** Cái thớt gỗ nằm trên bàn, nhìn chếch: mặt thớt từ y = -60 tới -15, cạnh trước có mắt. */
    thot: vat('Cái thớt', 192, 62, goc([[-96, -15, 5], [-80, -61, 7], [80, -61, 7], [96, -15, 5], [94, 0, 6], [-94, 0, 6]]), { x: 13, y: -7.4, to: 1.15 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -8], ve: mien('M-110-15.500Q0-13.500 110-15.500V10H-110Z', '#b0733f') }, { lop: 'ao', thu: 0, goc: [0, -40], ve: vach('M-72-50H10M-30-43H44M-80-27H-20M10-24H78M56-51H64', '#d09a63', 1.8) + E(76, -50, 7, 3, '#8a5029') },
    ], { mau: { mau: GO_SANG } }),
    daothai: vat('Dao bếp', 176, 74, goc(daoD), { giua: -8, x: 13, y: -34, to: 1.75 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -4], ve: mien(goc(xoay([[-90, -24, 2], [-64, -26, 10], [-44, -14, 24], [-10, -9, 24], [40, -9, 2], [40, 12, 2], [-90, 12, 2]], NG)), '#e9efee') },
      { lop: 'than', thu: 0, goc: xoay([[38, -46]], NG)[0], ve: mien(goc(xoay([[39, -32, 3], [92, -35, 8], [97, -56, 8], [40, -60, 3]], NG)), M.nau) + mien(goc(xoay([[35, -60, 2], [44, -60, 2], [44, -32, 2], [35, -32, 2]], NG)), THEP_DAM) + xoay([[56, -47], [70, -47], [84, -47]], NG).map(([a, b]) => cham(f(a), f(b), 2.4, '#d9b48c')).join('') },
      { lop: 'ao', thu: 1, goc: [0, -40], ve: vach('M-48-34Q-38-43-22-46', '#dfe7e7', 4) },
    ], { mau: { mau: THEP }, mauMat: M.muc }),
  })

  /* ================= 切: dao hoá thành từ chữ, cộp cộp đều nhịp, cà rốt thành một hàng lát tròn ================= */
  const CAT = { t0: 1.15, nhip: 0.42, n: 8, O: [196, 634], g: 13, c0: 384, buoc: 40 }, CATT = Array.from({ length: CAT.n }, (_, i) => CAT.t0 + i * CAT.nhip), HET = CATT.at(-1)
  const trucCR = (l) => { const a = (CAT.g * PI) / 180; return [CAT.O[0] + l * C(a), CAT.O[1] + l * S(a)] }, rCR = (l) => 72 - l * 0.05, catCR = (k) => CAT.c0 - k * CAT.buoc
  /** Một lát cà rốt, mặt cắt quay về bên phải; g: độ ngả. */
  const latCR = (x, y, r, g, th = 26, rx = 0.44) => `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)})">${mien(`M0 ${f(-r)}H${-th}A${f(r * rx)} ${f(r)} 0 0 0 ${-th} ${f(r)}H0Z`, '#cf6a28')}${E(0, 0, r * rx, r, '#ee9444')}${E(0, 0, r * rx * 0.52, r * 0.52, '#f8c07a')}${vach(`M0 ${f(-r * 0.76)}V${f(-r * 0.6)}M0 ${f(r * 0.6)}V${f(r * 0.76)}M${f(-r * rx * 0.76)} 0H${f(-r * rx * 0.64)}M${f(r * rx * 0.64)} 0H${f(r * rx * 0.76)}`, '#d97a30', 4)}</g>`
  Object.assign(CANH, {
    切: {
      lon: 4.05, dat: 884, D: 7.6, vai: { thot: { x: 512, y: 884, lon: 4.6 / 4.05, rieng: 1 }, dao: { ai: 'daothai', x: 600 } },
      dien: ['0.5 dao nhin xuong', `${HET + 0.75} dao nhin ta`, `${HET + 0.8} dao mat vui 2.3`, '0.7 thot nhin len', ...CATT.map((t) => `${t - 0.02} thot mat chat 0.2`), ...CATT.map((t) => `${t - 0.03} dao mat chat 0.15`), `${HET + 0.6} thot mat vui 2.4`],
      /** Đang ở nhát nào, và dao nhấc cao bao nhiêu (0 là chạm thớt). */
      nhat(t) { let k = 0; while (k < CAT.n - 1 && t >= CATT[k] + 0.12) k++; const u = (CATT[k] - t) / CAT.nhip, cu = catCR(Math.max(0, k - 1)), moi = catCR(k)
        if (t > HET + 0.12) return { l: moi + 34 * len(t, HET + 0.2, 0.6), h: 190 * nay((t - HET - 0.12) / 0.6), k }
        return { l: k ? tron(cu, moi, muot((0.72 - u) / 0.4)) : moi, h: k || t > 0.8 ? 104 * Math.max(0, u < 0.3 ? 1 - (1 - u / 0.3) ** 2 : k ? muot((0.74 - u) / 0.34) : 1) + (k ? 0 : 60 * xung(u, 0.2, 0.9)) : 104 } },
      sua(the, ta, vai) {
        const p = the.dao, q = the.thot, m = vai.dao.m, { l, h } = this.nhat(ta), [X, Y] = trucCR(l); nin(m, p, ta, this.D); nin(vai.thot.m, q, ta, this.D); q.nhinRot = 0
        m.x = X + 14; m.y = Y + rCR(l) * 0.86; p.dy -= (h * (ta < 0.3 ? 1 : 1)) / m.s; p.dat = 0; p.rot += 5 * kep(h / 104) + 4 * S((ta - HET) * 6) * khoang(ta, HET + 0.8, 6.9, 0.4)
        q.hien = Math.min(nay((ta - 0.3) / 0.45), nay((this.D - 0.1 - ta) / 0.35)); for (const t of CATT) q.q += 0.07 * rung(ta, t, 30, 12)
      },
      dung(x) {
        const cu = el(null, 'g'), g = x.el(x.truoc, 'g'), san0 = x.el(x.sau, 'g'); x.vai.thot.m.g.after(cu)
        return (ta, the, { hien }) => {
          const v = Math.min(1.08, hien) * (ta < 1.1 ? nay((ta - 0.5) / 0.4) : 1); if (v < 0.01) { cu.style.display = g.style.display = 'none'; viet(san0, ''); return } cu.style.display = g.style.display = ''; viet(san0, san(700, hien))
          let k = -1; while (k + 1 < CAT.n && ta >= CATT[k + 1]) k++
          const c = k < 0 ? 478 : catCR(k), r = rCR(Math.min(c, CAT.c0)), giat = k >= 0 ? 5 * rung(ta, CATT[k], 40, 16) : 0
          // Phần cà rốt còn lại, chùm lá ở đầu trái.
          const la = [[-34, 0.8], [-8, 1.05], [20, 0.85]].map(([a, d], i) => `<g transform="rotate(${f(a + 4 * S(ta * 2 + i) + giat * 1.5)})">${mien(outline([[4, 0, 0.5], [-34 * d, -20], [-88 * d, -15], [-112 * d, 0, 0.4], [-86 * d, 14], [-34 * d, 17]]), i === 1 ? '#6f9a4e' : M.luc)}</g>`).join('')
          const than = k < 0 ? mien(outline([[0, 0], [8, -56], [40, -72], [160, -66], [300, -58], [392, -46], [462, -15], [478, 0, 0.6], [462, 15], [392, 46], [300, 58], [160, 66], [40, 72], [8, 56]]), '#dc7a33') : mien(`M${f(c)} ${f(-r)}L60 ${f(-rCR(60))}C20 ${f(-rCR(20))} 0-46 0 0C0 46 20 ${f(rCR(20))} 60 ${f(rCR(60))}L${f(c)} ${f(r)}Z`, '#dc7a33') + E(c, 0, r * 0.44, r, '#ee9444') + E(c, 0, r * 0.23, r * 0.52, '#f8c07a')
          const vet = [[70, -50, 26], [128, 34, 30], [190, -40, 22], [262, 20, 26], [322, -34, 20], [366, 16, 16]].filter(([a]) => a < c - 34).map(([a, b, d]) => `M${a} ${b}q${d * 0.3} ${d * 0.4} ${d * 0.1} ${d}`).join('')
          viet(cu, nhom(CAT.O[0], CAT.O[1] + giat, CAT.g, v, E(c * 0.5, 74, c * 0.52, 14, '#c4915a') + `<g>${la}</g>` + than + (vet ? vach(vet, '#a94f22', 6) : '')))
          let s = ''
          // Lát đã cắt đổ xuống, xếp thành hàng; lát cắt trước nằm ngoài cùng bên phải, đè lên lát sau.
          for (let i = k; i >= 1; i--) { const l0 = catCR(i - 1), l1 = 584 - (i - 1) * 57, w = kep((ta - CATT[i]) / 0.34), e = w * w * (3 - 2 * w), l = tron(l0, l1, e), r1 = rCR(l0), [X, Y] = trucCR(l); let nh = 0; for (const t of CATT) if (t > CATT[i] + 0.3) nh -= 9 * xung(ta, t, t + 0.16); if (ta > HET + 0.7) nh -= 30 * xung(ta, HET + 0.75 + (7 - i) * 0.07, HET + 1.05 + (7 - i) * 0.07)
            s += latCR(X, Y + 20 * e - 26 * S(w * PI) * (w < 1 ? 1 : 0) + nh, r1, CAT.g - 40 * nay(w), 22, tron(0.44, 0.68, e)) }
          if (k >= 0) { const w = kep((ta - CATT[0]) / 0.5), [X, Y] = trucCR(tron(CAT.c0, 652, muot(w))); s = `<g transform="translate(${f(X)} ${f(Y + 30 * w - 46 * S(w * PI))}) rotate(${f(CAT.g + 22 * w)})">${mien('M0-50C44-44 84-20 98 0C84 20 44 44 0 50Z', '#dc7a33') + E(0, 0, 22, 50, '#cf6a28')}</g>` + s }
          if (k >= 0) { const [X, Y] = trucCR(catCR(k)); s += toe(X + 40, Y + 40, (ta - CATT[k]) / 0.26, { n: 5, r: 50, d: 46, w: 10, g0: -70, g1: 40 }) }
          viet(g, nhom(512, 760, 0, Math.min(1, hien), `<g transform="translate(-512 -760)">${s}</g>`))
        }
      },
    },
  })

  /* ================= 翻: hất chảo, bánh lộn vòng, ngửa mặt vàng; lần hai cao hơn ================= */
  /** Bánh dẹt bán kính R, quay a độ quanh trục ngang. Ở 0 độ mặt nhạt ngửa lên, 180 độ mặt vàng ngửa lên. */
  const banhLat = (x, y, a, R = 132, day = 30, ngh = 0) => {
    const q = ((a + 12) * PI) / 180, s = S(q), ry = Math.max(3, R * Math.abs(s)), o = (day * C(q)) / 2, nhat = s > 0, yt = nhat ? -o : o, yd = -yt, m = nhat ? '#f3dcaa' : '#e3a23f', d = nhat ? '#dfbd7c' : '#bd7426', ky = ry / R
    return `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(ngh)})">${E(0, yd, R, ry, '#cf9a4c')}<path d="M${-R} ${f(Math.min(yt, yd))}H${R}V${f(Math.max(yt, yd))}H${-R}Z" fill="#cf9a4c"/>${E(0, yt, R, ry, nhat ? '#e9c98d' : '#f0c878')}${E(0, yt, R * 0.9, ry * 0.88, m)}<g transform="translate(0 ${f(yt)}) scale(1 ${ky.toFixed(3)})">${(nhat ? [[-60, -20, 9], [-10, 44, 7], [48, -42, 8], [66, 22, 6], [-34, -66, 6], [10, -12, 7], [-76, 30, 6]] : [[-54, -30, 24], [34, 30, 28], [44, -50, 17], [-30, 52, 18], [2, -8, 13], [84, -4, 11], [-88, 12, 10]]).map(([a1, b1, r]) => E(a1, b1, r * (nhat ? 1 : 1.25), r, d)).join('')}</g></g>`
  }
  const chaoSau = () => vach('M-160 4L-296-14', '#5c3a20', 30) + vach('M-160 1L-292-17', '#7d4f28', 20) + E(0, 0, 172, 33, '#6b767b') + E(0, 3, 157, 26, '#434b50'), chaoTruoc = () => mien('M-172 0A172 33 0 0 0 172 0Q152 66 104 68H-104Q-152 66-172 0Z', '#3a4246') + vach('M-120 40Q-108 53-92 54', '#5d686d', 7)
  const LAT = { CX: 716, CY: 622, a: [[1.22, 2.18, 300, 0, 540], [3.62, 5.02, 432, 540, 900]] }
  Object.assign(CANH, {
    翻: {
      lon: tinh(5.35), dat: 930, D: 8, vai: { muc: { ai: 'muctinh', x: 288, them: ['mieng -35:1.3 0.85 ngang 1.28 hau 2.2 cuoi 3.2 ngang 3.6 hato 5.05 cuoito 7.7 0', 'maHong 5.1 7.6'] } },
      dien: ['0.4 muc nhin phai', '2.35 muc nhin ta', '2.4 muc mat vui 0.65', '3 muc nhin phai', '3.62 muc mat tron 1.4', '5.25 muc nhin ta', '5.3 muc mat vui 2.2'],
      /** Chỗ của chảo: tụt xuống lấy đà, hất lên, chờ, rồi nhún khi đỡ được bánh. */
      chao(t) { let y = 0, g = 0, x = 0; LAT.a.forEach(([a, b], i) => { const k = i ? 1.35 : 1; y += k * (30 * muot((t - a + 0.42) / 0.3) * (1 - muot((t - a + 0.12) / 0.14)) - 118 * muot((t - a + 0.12) / 0.16) * (1 - muot((t - a - 0.06) / 0.4))) + 34 * k * xung(t, b - 0.02, b + 0.3); g += k * (7 * muot((t - a + 0.42) / 0.3) * (1 - muot((t - a + 0.12) / 0.14)) - 17 * muot((t - a + 0.12) / 0.15) * (1 - muot((t - a - 0.04) / 0.3))) + 4 * k * rung(t, b, 16, 6); x += -14 * k * xung(t, a - 0.42, a + 0.2) }); const run = khoang(t, 0.5, 0.85, 0.15) + khoang(t, 2.6, 3.2, 0.2); return { x: LAT.CX + x + 5 * S(t * 22) * run, y: LAT.CY + y, g } },
      banh(t) { const c = this.chao(t); let a = 0; for (const [t0, t1, h, a0, a1] of LAT.a) { if (t >= t1) a = a1; else if (t > t0) { const u = (t - t0) / (t1 - t0), y0 = LAT.CY - 150, y1 = LAT.CY + 6; return { x: LAT.CX + 10 * S(u * PI), y: tron(y0, y1, u) - (h - 60) * 4 * u * (1 - u), a: tron(a0, a1, u), g: 9 * S(u * PI * 2), bay: 1 } } } return { x: c.x, y: c.y - 7, a, g: c.g, bay: 0 } },
      sua(the, ta, vai) {
        const p = the.muc, c = this.chao(ta), b = this.banh(ta), a = (c.g * PI) / 180, h = (c.y - LAT.CY) / 100, k = len(ta, 0.4, 0.4) * (1 - len(ta, this.D - 0.55, 0.35))
        p.q += 0.06 * h; p.rot += -3.5 * h; p.dy += h < 0 ? 3.5 * h : 0; tayToi(vai, the, 'muc', 'P', [c.x - 268 * C(a) + 14 * S(a), c.y - 268 * S(a) - 14], k, { k: 0.7, dai: 50 })
        ngo(vai, the, 'muc', [b.x, b.y], b.bay * khoang(ta, 1.2, 5.1, 0.1)); for (const [t0, t1] of LAT.a) p.q += 0.05 * rung(ta, t1, 18, 6)
        const mung = khoang(ta, 5.35, 7.3, 0.25); p.tay.T = phaTay(p.tay.T, { c: [-43, -84 + 5 * S(ta * 11)], k: 1, dai: 50 }, mung)
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), h = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const v = kep(hien), c = this.chao(ta), b = this.banh(ta), chin = len(ta, 5.05, 0.3); if (v < 0.01) { viet(g, ''); viet(h, ''); return }
          const k = Math.min(1.05, hien), nam = !b.bay ? banhLat(0, -7, b.a) : ''
          viet(g, san(838, v) + nhom(LAT.CX, 930, 0, k, DO_CANH.bep({ x: 0, y: 0, s: 3.55, noi: 0, lua: 0.75 * len(ta, 0.5, 0.3), t: ta })) + (b.bay ? '' : nhom(c.x, c.y, c.g, k, soiHoi(-80, 80, -44, 92, ta, khoang(ta, 0.6, 7.7, 0.4)))) + nhom(c.x, c.y, c.g, k, chaoSau() + nam + chaoTruoc()))
          let s = b.bay ? banhLat(b.x, b.y, b.a, 132, 30, b.g) : ''; for (const [, t1] of LAT.a) s += toe(LAT.CX, LAT.CY - 10, (ta - t1) / 0.32, { n: 6, r: 150, d: 56, w: 12, g0: -165, g1: -15 })
          for (const [i, [X, Y]] of [[560, 540], [846, 520], [716, 470]].entries()) s += DO_CANH.sao(X, Y, 30 * xung(du(ta * 0.8 + i * 0.33, 1), 0, 0.7) * chin * khoang(ta, 5.1, 7.6, 0.2), M.trang); viet(h, s)
        }
      },
    },
  })

  /* ================= 烧: châm lửa vào củi, lửa bùng lên nháy đỏ, nồi nước sôi nảy vung ================= */
  const DOT = { X: 738, Y: 918, s: 4.3, cham: 1.5, bung: 2.5, soi: 3.9 }
  Object.assign(CANH, {
    烧: {
      lon: tinh(5.3), dat: 930, D: 8.4, vai: { muc: { ai: 'muctinh', x: 264, the: { T: 'ep' }, them: ['mieng -35:1.3 0.9 ngang 2.5 hato 3.2 cuoi 4.6 cuoito 8 0'] } },
      dien: ['0.4 muc nhin phai', '2.5 muc mat tron 0.7', '4.2 muc nhin phai', '5 muc nhin ta', '5.05 muc mat vui 1.5', '6.7 muc nhin phai', '7.5 muc nhin ta'],
      lua: (t) => 0.05 * len(t, DOT.cham, 0.2) + 0.13 * len(t, DOT.cham + 0.35, 0.4) + 0.82 * nay((t - DOT.bung) / 0.4) - 0.12 * len(t, DOT.bung + 0.5, 0.4) + 0.05 * S(t * 7) * len(t, DOT.bung + 0.3, 0.3),
      /** Đầu que lửa. */
      que(t) { const u = muot((t - 0.75) / 0.6) * (1 - muot((t - 2.42) / 0.28)); return [tron(560, 612, u) + 5 * S(t * 5) * (1 - u), tron(610, 872, u) - 30 * S(u * PI), 1 - len(t, 2.95, 0.25)] },
      sua(the, ta, vai) {
        const p = the.muc, u = muot((ta - 0.75) / 0.6) * (1 - muot((ta - 2.42) / 0.28)), [X, Y] = this.que(ta), cat = 1 - len(ta, 3.35, 0.35)
        p.rot += 6 * u; p.q += 0.07 * u; tayToi(vai, the, 'muc', 'P', [X - 116, Y - tron(-66, 74, u) + 10 * S(ta * 30) * khoang(ta, 2.85, 3.2, 0.1)], len(ta, 0.3, 0.3) * cat, { k: 0.7, dai: 50 })
        ngo(vai, the, 'muc', [DOT.X - 90, 850], khoang(ta, 0.7, 4.1, 0.25) * 0.9)
        const l = ta - DOT.bung; if (l > 0) { p.dx -= 3.5 * nay(l / 0.3) * (1 - len(ta, 3.6, 0.6)); p.dy -= 13 * S(kep(l / 0.3) * PI); p.rot -= 3.5 * khoang(ta, DOT.bung, 3.4, 0.15) }
        // Hơ hai tay cho ấm khi nước đã sôi.
        const ho = khoang(ta, 4, 7.8, 0.35); p.tay.P = phaTay(p.tay.P, { c: [44 + 2.5 * S(ta * 4), -50 + 3 * S(ta * 5)], k: 0.7 }, ho); p.tay.T = phaTay(p.tay.T, { c: [-37, -30], k: 0.9 }, ho)
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), h = x.el(x.sau, 'g'), q = x.el(x.sau, 'g'), nhay1 = nhapDo(DOT.bung + 0.2, 7.6)
        return (ta, the, { hien }) => {
          const v = kep(hien); if (v < 0.01) { viet(g, ''); viet(h, ''); viet(q, ''); return } const k = Math.min(1.05, hien), l = this.lua(ta) * v, [X, Y, a] = this.que(ta), dd = nhay1(ta), soi = len(ta, DOT.soi, 0.9) * v
          const quang = len(ta, DOT.bung, 0.4) * v; viet(g, san(836, v) + (quang > 0.02 ? E(DOT.X, 922, 330 * quang * (1 + 0.02 * S(ta * 13)), 44 * quang, '#e9c583') : ''))
          viet(h, nhom(DOT.X, DOT.Y, 0, k, DO_CANH.bep({ x: 0, y: 0, s: DOT.s, kieu: 'cui', lua: l, soi, nap: 1, do: dd, nhat: len(ta, DOT.bung, 0.5), t: ta })) + (soi > 0.05 ? DO_CANH.hoiCuon(DOT.X, 440, 250, 260, ta, soi, { n: 10, to: 1.05 }) : '') + tanLua(DOT.X, 800, ta, quang))
          const qu = muot((ta - 0.75) / 0.6) * (1 - muot((ta - 2.42) / 0.28)), qk = len(ta, 0.3, 0.3) * (1 - len(ta, 3.35, 0.35)), khoi = khoang(ta, 3, 4, 0.2); viet(q, qk > 0.02 ? dam(qk, vach(`M${f(X - 124)} ${f(Y - tron(-70, 79, qu))}L${f(X)} ${f(Y)}`, '#a8703c', 16) + vach(`M${f(X - 24)} ${f(Y - tron(-14, 15, qu))}L${f(X)} ${f(Y)}`, '#4a2f1d', 16)) + (a > 0.02 ? DO_CANH.luaBep(X + 2, Y + 14, 25 * a, 74 * a, ta, { n: 2 }) : '') + DO_CANH.hoiCuon(X, Y - 8, 14, 110, ta, khoi, { n: 5, to: 0.5, mau: '#a59a8c' }) : '')
        }
      },
    },
  })
  /** Tàn lửa li ti bay lên. */
  function tanLua(x, y, t, k) { let s = ''; if (k > 0.05) for (let i = 0; i < 8; i++) { const u = du(t * 0.7 + i * 0.29, 1), h = i % 2 ? 1 : -1; s += cham(f(x + h * (185 + 26 * S(u * 6 + i) + i * 5)), f(y - 300 * u), f(6.5 * k * S(u * PI)), i % 3 ? LUA_CAM : LUA_VANG) } return s }

  /* ================= 倒 注: cùng cái bàn, cùng chỗ đứng; đổ ào ra cốc và rót mảnh qua phễu ================= */
  const BAN = 768, KHO = { X: 742, Y: 928 }, BS = 1.16
  const matBan = (h) => { const y = BAN + (1100 - BAN) * (1 - kep(h)); return hop(-60, y, 1084, 1130, 0, GO) + hop(-60, y, 1084, y + 17, 0, GO_SANG) }
  /** Vật chứa cho hai chữ: gốc ở giữa đáy. n: mực nước 0…1, dd: nháy đỏ. */
  const RONG_LO = (y) => (y > -158 ? 104 : y > -196 ? tron(104, 30, muot((-158 - y) / 38)) : 30)
  const ROT = (o) => ({
    lon: tinh(5.75), dat: 874, D: 8.2, ...o, vai: { muc: { ai: 'muctinh', x: 262, the: { T: 'ep' }, them: o.them } },
    /** Chỗ tay nắm quai bình. */
    cho(b) { const a = (b.g * PI) / 180, [cx, cy] = this.can; return [b.x + BS * (cx * C(a) - cy * S(a)), b.y + BS * (cx * S(a) + cy * C(a))] },
    sua(the, ta, vai) {
      const b = this.binh(ta); tayToi(vai, the, 'muc', 'P', this.cho(b), b.k, { k: -0.5, dai: 84 }); this.them2?.(the, ta, vai)
    },
    dung(x) {
      const h = x.el(x.truoc, 'g'), nam = tayDe(x, 'muc')
      return (ta, the, { hien }) => { const v = kep(hien); if (v < 0.01) { viet(h, ''); return } const b = this.binh(ta); viet(h, nhom(b.x, b.y, b.g, Math.min(1.06, hien) * BS, this.veBinh(ta)) + nam(ta, the, this.cho(b), 44 * v, this.D) + matBan(v) + this.veBan(ta, Math.min(1.06, hien), b, x)) }
    },
  })
  const BINH_SUA = goc([[-62, -96, 6], [46, -96, 4], [92, -104, 4], [70, -52, 16], [78, 40, 20], [66, 96, 16], [-62, 96, 16], [-76, 40, 20], [-60, -50, 16]])
  Object.assign(CANH, {
    倒: ROT({
      them: ['mieng -34:1.3 0.9 ngang 1.35 hato 3.05 cuoi 4.35 leluoi 5.3 cuoito 7.8 0'], can: [-104, 4],
      dien: ['0.4 muc nhin phai', '3.35 muc mat chat 0.35', '3.8 muc nhin ta', '4.4 muc mat vui 1', '5.6 muc nhin phai', '6.4 muc nhin ta', '6.45 muc mat vui 1.2'],
      binh: (t) => { const r = muot((t - 1.0) / 0.34) * (1 - muot((t - 3.3) / 0.45)), da = xung(t, 0.55, 1.05); return { x: 618 - 14 * da, y: 372 - 34 * da + 8 * S(t * 2) - 30 * r, g: 94 * r - 14 * da + 2.4 * S(t * 19) * r, k: 1, r } },
      muc: (t) => khoa(t, [[1.32, 0], [3.35, 0.86]]),
      them2(the, ta) { const p = the.muc, r = khoang(ta, 1, 3.4, 0.3); p.rot += 4 * r - 5 * xung(ta, 0.55, 1.05); p.q += 0.03 * r; if (ta > 3.3) p.q += 0.05 * rung(ta, 3.35, 18, 6); const xoa = khoang(ta, 5.4, 7.6, 0.3); p.tay.T = phaTay(p.tay.T, { c: [-33, -74 + 4 * S(ta * 10)], k: 1, dai: 52 }, xoa) },
      veBinh(ta) {
        const dd = nhapDo(1.15, 6.4)(ta), con = 1 - 0.8 * this.muc(ta) / 0.86
        return vach('M-66-54C-140-66-142 58-70 50', GIAY, 40) + vach('M-66-54C-140-66-142 58-70 50', pha(M.cham, M.son, dd), 25) + mien(BINH_SUA, M.trang, vienGiay(10)) + mien(outline([[-40, 2], [-14, -14], [12, 0], [10, 28], [-20, 36], [-46, 24]]), '#3b3b40') + mien(outline([[30, 50], [56, 44], [66, 62], [48, 82], [26, 74]]), '#3b3b40') + mien(outline([[24, -58], [46, -66], [58, -50], [40, -34], [22, -42]]), '#3b3b40') + mien(goc([[-62, -96, 6], [46, -96, 4], [92, -104, 4], [84, -84, 4], [-61, -80, 4]]), M.cham) + dam(dd * 0.9, mien(BINH_SUA, M.son, `stroke="${M.son}" stroke-width="4"`))
      },
      veBan(ta, k, b) {
        const n = this.muc(ta), { X, Y } = KHO, H = 286, y0 = -14, y1 = y0 - (H - 26) * n, w = (y) => 88 + (26 * -y) / H; let o = '', s = ''
        const r = kep((ta - 1.24) / 0.14) * (1 - kep((ta - 3.32) / 0.16)), song = khoang(ta, 1.3, 3.5, 0.2)
        // Cốc thuỷ tinh to.
        o += E(0, 4, 118, 15, '#b57a47') + mien(goc([[-114, -H, 5], [114, -H, 5], [88, 0, 16], [-88, 0, 16]]), '#cfe0e2', `stroke="${M.trang}" stroke-width="7" stroke-linejoin="round"`)
        if (n > 0.01) { let d = `M${f(-w(y0) + 9)} ${y0}L${f(-w(y1) + 9)} ${f(y1)}`; for (let i = 1; i <= 10; i++) d += `L${f(-w(y1) + 9 + ((2 * w(y1) - 18) * i) / 10)} ${f(y1 + 10 * song * S(i * 1.1 + ta * 13))}`; o += mien(d + `L${f(w(y0) - 9)} ${y0}Z`, '#fffdf6') + vach(`M${f(-w(y1) + 14)} ${f(y1)}L${f(w(y1) - 14)} ${f(y1)}`, '#e3dccb', 5 * (1 - song)) }
        // Dòng sữa: một mảng lớn đổ từ miệng bình.
        const a = (b.g * PI) / 180, mx = b.x + BS * (84 * C(a) + 92 * S(a)), my = b.y + BS * (84 * S(a) - 92 * C(a)), day = Y + Math.min(y1 + 14, -20), xuong = kep((ta - 1.24) / 0.16), dut = kep((ta - 3.32) / 0.18)
        if (ta > 1.24 && dut < 1) { const yt = tron(my - 26, day, dut * dut), yb = tron(my, day, xuong), W = 34 * (0.7 + 0.3 * r), l = (q) => 5 * S(ta * 23 + q); s += mien(`M${f(mx - 30)} ${f(yt)}C${f(mx + 20)} ${f(yt - 14)} ${f(X + 28)} ${f(yt)} ${f(X + W + l(1))} ${f(tron(yt, yb, 0.35))}L${f(X + W + 6 + l(2))} ${f(yb)}H${f(X - W - 6 + l(3))}L${f(X - W + l(4))} ${f(tron(yt, yb, 0.4))}C${f(X - W)} ${f(tron(yt, yb, 0.2))} ${f(mx - 10)} ${f(yt + 34)} ${f(mx - 30)} ${f(yt)}Z`, M.trang) }
        // Bắn tung.
        let bt = ''; for (let i = 0; i < 16; i++) { const u = du(ta * 1.75 + i * 0.41, 1), t0 = ta - u / 1.75; if (t0 < 1.36 || t0 > 3.3) continue; const h = i % 2 ? 1 : -1, xa = 60 + ((i * 37) % 130); bt += cham(f(X + h * (34 + xa * u)), f(Y + y1 - (150 + ((i * 53) % 130)) * 4 * u * (1 - u) * 0.62 + 90 * u * u), f((7 + (i % 4) * 3) * kep((1 - u) / 0.2)), M.trang) }
        const vung = len(ta, 1.7, 1.4) * (1 - len(ta, this.D - 0.7, 0.3)); const v2 = vung > 0.02 ? E(X + 168, Y + 6, 46 * vung, 11 * vung, M.trang) + E(X - 160, Y + 14, 30 * vung, 8 * vung, M.trang) : ''
        return v2 + nhom(X, Y, 0, k, o + vach(`M${f(-w(-H) + 24)} ${-H + 34}L-80-96`, '#f4faf9', 9)) + s + bt
      },
    }),
    注: ROT({
      them: ['mieng -34:1.3 0.9 ngang 1.6 luoi 5.9 cuoito 7.8 0'], can: [-92, 0],
      dien: ['0.4 muc nhin phai', '1.6 muc nhin phai', '6 muc nhin ta', '6.05 muc mat vui 1.6'],
      binh: (t) => { const r = muot((t - 0.95) / 0.5) * (1 - muot((t - 5.55) / 0.45)); return { x: 586, y: 300 + 3 * S(t * 2) * (1 - r), g: 37 * r + 0.5 * S(t * 9) * r, k: 1, r } },
      muc: (t) => khoa(t, [[1.7, 0], [5.6, 0.9]]),
      them2(the, ta, vai) { const p = the.muc, r = khoang(ta, 1, 5.7, 0.4); p.rot += 5 * r; p.q += 0.045 * r; ngo(vai, the, 'muc', [KHO.X, 600], r); if (ta > 5.9) p.q += 0.05 * rung(ta, 5.95, 16, 5) },
      veBinh() { return vach('M-52-34C-116-44-116 44-56 40', GIAY, 34) + vach('M-52-34C-116-44-116 44-56 40', M.ngoc, 20) + vach('M50 26C92 22 84-42 130-54', GIAY, 32) + vach('M50 26C92 22 84-42 128-53', M.ngoc, 18) + mien(outline([[-52, -56, 0.5], [0, -62], [52, -56, 0.5], [70, 6], [54, 62, 0.6], [0, 68], [-54, 62, 0.6], [-70, 6]]), M.ngoc, vienGiay(10)) + mien('M-69 0Q0 12 69 0L68 20Q0 32-68 20Z', '#2b655e') + mien('M-54-55Q0-84 54-55Q0-46-54-55Z', '#2b655e') + cham(0, -78, 11, M.nghe) },
      veBan(ta, k, b) {
        const n = this.muc(ta), { X, Y } = KHO, dd = nhapDo(1.15, 6.4)(ta), H = -236, y0 = -14, y1 = y0 - 172 * n, a = (b.g * PI) / 180, mx = b.x + BS * (132 * C(a) + 56 * S(a)), my = b.y + BS * (132 * S(a) - 56 * C(a))
        const LO = goc([[-30, H, 6], [30, H, 6], [30, -196, 14], [104, -158, 34], [104, 0, 24], [-104, 0, 24], [-104, -158, 34], [-30, -196, 14]]), id = maId('lo'), chay = kep((ta - 1.42) / 0.3), het = kep((ta - 5.6) / 0.3)
        let o = E(0, 4, 116, 15, '#b57a47')
        // Phễu cắm trong cổ lọ, vẽ sau lưng thành lọ.
        o += mien(goc([[-13, H - 20, 2], [13, H - 20, 2], [8, H + 56, 2], [-8, H + 56, 2]]), '#c98a1f')
        o += mien(LO, pha('#cfe0e2', '#dd5a4c', dd), `stroke="${pha(M.trang, M.son, dd)}" stroke-width="${f(8 + 16 * dd)}" stroke-linejoin="round" paint-order="stroke"`) + mien(goc([[-9, H + 2, 1], [9, H + 2, 1], [6, H + 54, 2], [-6, H + 54, 2]]), VANG)
        if (n > 0.005) { let d = 'M-130 10'; for (let i = 0; i <= 10; i++) d += `L${-130 + i * 26} ${f(y1 + 2.4 * S(i + ta * 6) * khoang(ta, 1.7, 5.9, 0.3))}`; o += `<clipPath id="${id}"><path d="${goc([[-24, H, 4], [24, H, 4], [24, -192, 14], [96, -153, 30], [96, -8, 18], [-96, -8, 18], [-96, -153, 30], [-24, -192, 14]])}"/></clipPath><g clip-path="url(#${id})">${mien(d + 'L130 10Z', NUOC)}</g>` }
        if (ta > 1.66 && het < 1) o += vach(`M0 ${H + 52}V${f(Math.max(H + 54, y1))}`, NUOC, 15)
        o += vach('M-78-128V-52M-78-30V-24', '#f4faf9', 9)
        o += E(0, H - 84, 92, 17, '#f0c063') + E(0, H - 82, 78, 12, '#b5761a') + mien(`M-92 ${H - 84}A92 17 0 0 0 92 ${H - 84}L15 ${H - 8}H-15Z`, VANG) + vach(`M-62 ${H - 56}L-20 ${H - 20}`, '#f3cf80', 7)
        // Dòng nước mảnh như sợi chỉ từ vòi ấm vào lòng phễu.
        let s = ''; if (chay > 0 && het < 1) { const dich = [X - 4, Y + H - 80], p = (u) => [tron(mx, dich[0], 1 - (1 - u) ** 1.7), tron(my, dich[1], u ** 1.5)]; let d = ''; for (let i = 0; i <= 12; i++) { const [q, w] = p(tron(het, chay, i / 12)); d += `${i ? 'L' : 'M'}${f(q)} ${f(w)}` } s = vach(d, NUOC, 17) }
        return nhom(X, Y, 0, k, o) + s
      },
    }),
  })

  /* ================= 烤: xoay từng xiên trên than hồng, tay kia quạt; mặt vừa lật lên đã nâu vàng ================= */
  const XIEN = [[470, 'bap', 3.72], [570, 'thit', 2.96], [670, 'bap', 2.2], [770, 'thit', 1.44]], LUOI = [676, 822]
  /** Một xiên dựng dọc, giữa phần thịt ở (0, 0), que chìa lên trên. q: đã lật tới đâu 0…1. */
  const xienNuong = (loai, q, chin) => {
    const id = maId('xn'), mat1 = (nau) => loai === 'thit'
      ? [[-60, 1], [-20, 0], [18, 1], [58, 1]].map(([y, thit]) => thit ? hop(-39, y - 19, 39, y + 18, 13, nau ? pha('#b5622a', '#9a4c1c', chin) : '#e79a8c') + vach(nau ? `M-24 ${y - 8}L-6 ${y + 9}M2 ${y - 9}L20 ${y + 8}` : `M-25 ${y - 2}Q-8 ${y - 11} 6 ${y - 3}T27 ${y - 2}`, nau ? '#6d3312' : '#f6d3c8', 6) + (nau ? vach(`M-27 ${y - 12}H-14`, '#e0a05a', 4.5) : '') : hop(-35, y - 15, 35, y + 15, 11, nau ? '#5d7a3a' : '#7fae63')).join('')
      : mien(outline([[0, -86], [27, -66], [35, -20], [33, 40], [18, 80], [0, 86], [-18, 80], [-33, 40], [-35, -20], [-27, -66]]), nau ? '#e0961f' : '#f6dc84') + vach([-60, -38, -16, 6, 28, 50, 70].map((y) => { const w = y < -50 || y > 60 ? 22 : 31; return `M${-w} ${y}Q0 ${y + 7} ${w} ${y}` }).join('') + 'M-17-68Q-22 0-13 76M0-80V80M17-68Q22 0 13 76', nau ? '#b8690f' : '#dcb94f', 3) + (nau ? [[-14, -48], [10, -26], [-20, 18], [22, 40], [2, 62], [22, -8]].map(([a, b]) => E(a, b, 7, 6, '#7d4310')).join('') : '')
    const w = 0.86 + 0.14 * Math.abs(C(q * PI)), b = 44 * C(q * PI)
    return vach('M0-136V96', '#5c3a20', 13) + vach('M0-136V96', '#c99a5c', 8) + `<g transform="scale(${f(w * 100) / 100} 1)">${q < 1 ? mat1(0) : ''}${q > 0 ? (q < 1 ? `<clipPath id="${id}"><path d="M${f(b)}-100H60V100H${f(b)}Z"/></clipPath><g clip-path="url(#${id})">${mat1(1)}</g>` : mat1(1)) : ''}</g>`
  }
  const quatNan = () => vach('M0 0V-56', '#7d4f28', 15) + mien(outline([[0, -38, 0.5], [-58, -78], [-76, -136], [-40, -184], [0, -192], [40, -184], [76, -136], [58, -78]]), '#d9a95a', vienGiay(8)) + vach('M0-44V-178M-8-52L-46-164M8-52L46-164M-54-92Q0-112 54-92M-66-136Q0-156 66-136', '#b07f35', 5)
  /** Tua cầm xiên của 烤: đi từ bên ngoài vào, luồn thấp dưới miệng. A: gốc tua, Q: chỗ nắm trên que, n: đã nhấc xiên lên khoe tới đâu, z: đã vươn ra tới đâu. */
  const tuaXien = (A, Q, n, z) => {
    if (z < 0.03) return ''
    const C_ = [tron(A[0] + 70, Q[0], z), tron(A[1] + 60, Q[1], z)], xa = Math.hypot(C_[0] - A[0], C_[1] - A[1]), B = [tron(C_[0] + 66, 872, n), tron(Math.max(A[1], C_[1]) + Math.min(116, 50 + xa * 0.28), 640, n)], d = khucTua(A, B, C_, rongTay(27, 21, 5))
    return `<path d="${d}" fill="none" stroke="${GIAY}" stroke-width="13" stroke-linejoin="round"/><path d="${d}" fill="#1d1a16"/>`
  }
  /** Hai vạch cong bên xiên đang xoay. */
  const quayXien = (X, Y, k) => (k <= 0.05 ? '' : `<g opacity="${Math.min(1, k * 1.6).toFixed(2)}">${vach(`M${f(X - 40)} ${Y - 36}Q${f(X - 70)} ${Y + 6} ${f(X - 40)} ${Y + 48}M${f(X - 56)} ${Y + 38}L${f(X - 40)} ${Y + 48}L${f(X - 40)} ${Y + 29}M${f(X + 40)} ${Y + 48}Q${f(X + 70)} ${Y + 6} ${f(X + 40)} ${Y - 36}M${f(X + 56)} ${Y - 26}L${f(X + 40)} ${Y - 36}L${f(X + 40)} ${Y - 17}`, M.trang, 10)}</g>`)
  Object.assign(CANH, {
    烤: {
      lon: tinh(5.2), dat: 752, D: 9, vai: { muc: { ai: 'muctinh', x: 350, them: ['mieng -36:1.3 0.9 ngang 4.4 cuoi 5.4 leluoi 7.1 cuoito 8.5 0', 'maHong 1.8 8.4'] } },
      dien: ['0.4 muc nhin xuong', '5.35 muc nhin ta', '5.6 muc mat vui 0.7', '6.4 muc mat ngu 0.6', '7.1 muc nhin ta', '7.15 muc mat vui 1.3'],
      lat: (i, t) => muot((t - XIEN[i][2]) / 0.42),
      /** Tay phải đi tới từng que, vặn, rồi nhấc xiên thịt lên khoe. */
      tay(t) { let X = 790, Y = 626; for (const [x, , a] of [...XIEN].reverse()) { const u = muot((t - a + 0.4) / 0.34); X = tron(X, x + 8 + 16 * S(kep((t - a) / 0.42) * PI), u); Y = tron(Y, 632 - 24 * xung(t, a - 0.4, a - 0.06), u) } const n = this.nhac(t); return [tron(tron(X, 724, muot((t - 4.55) / 0.45)), 838, n), tron(Y, 356, n)] },
      nhac: (t) => nay((t - 5.15) / 0.6) * (1 - muot((t - 8.25) / 0.4)),
      quat: (t) => S(t * 11) * khoang(t, 0.75, 5.1, 0.3) + 0.35 * S(t * 5) * khoang(t, 5.1, 8.4, 0.3),
      sua(the, ta, vai) {
        const p = the.muc, z = khoang(ta, 0.45, 8.6, 0.35), P = this.tay(ta), q = this.quat(ta), d = khoang(ta, 0.8, 5.1, 0.3); p.tay.P = { c: [16, -38], k: 0.1, dai: 1, nghi: false }
        p.tay.T = phaTay(p.tay.T, { c: [-44 + 4 * q, -48 + 3 * q], k: 0.9, dai: 52, nghi: false }, z); p.q += 0.012 * q * d; p.rot += 1.6 * S(ta * 5.5) * d; ngo(vai, the, 'muc', [P[0], 760], d * 0.8)
      },
      dung(x) {
        const h = x.el(x.truoc, 'g'), g = x.el(x.sau, 'g'), namT = tayDe(x, 'muc', 'T')
        return (ta, the, { hien }) => {
          const v = kep(hien), k = Math.min(1.05, hien); if (v < 0.01) { viet(h, ''); viet(g, ''); return } viet(g, san(800, v))
          const q = this.quat(ta), hong = kep(0.55 + 0.45 * q) * khoang(ta, 0.7, 8.6, 0.4), m = x.vai.muc.m, Tq = m.raSan(DO_CANH.tho(m, the.muc, ta, this.D), the.muc.tay.T.c); let s = E(512, 988, 360, 16, 'var(--bong)')
          // Khay than: bốn chân, lòng khay, than hồng, thành trước.
          s += vach('M214 894L194 990M810 894L830 990', '#2c3134', 24) + mien(goc([[176, LUOI[0] - 6, 8], [848, LUOI[0] - 6, 8], [884, LUOI[1] + 4, 8], [140, LUOI[1] + 4, 8]]), '#2f3639') + mien(goc([[196, LUOI[0] + 12, 8], [828, LUOI[0] + 12, 8], [858, LUOI[1], 8], [166, LUOI[1], 8]]), pha('#8a2a1a', '#c8401f', hong))
          for (let i = 0; i < 26; i++) { const r = i % 2, X = 198 + (i >> 1) * 52 + r * 24, Y = LUOI[0] + 44 + r * 62 + ((i * 13) % 15), z = kep(0.3 + 0.7 * hong + 0.35 * S(ta * 5 + i * 1.9)); s += mien(goc([[X - 24, Y - 14, 9], [X + 10, Y - 23, 9], [X + 26, Y, 9], [X + 8, Y + 20, 9], [X - 22, Y + 14, 9]]), i % 3 ? pha('#5c2a20', '#f08a34', z) : pha('#4a2a24', LUA, z)) + E(X - 2, Y - 3, 10 * z, 6 * z, '#f9d268') }
          s += vach(`M184 ${LUOI[0] + 30}H840M160 ${LUOI[1] - 28}H864`, '#8d999c', 8)
          const nh = this.nhac(ta), P = this.tay(ta); let kq = ''
          XIEN.forEach(([X, loai], i) => { const u = this.lat(i, ta), b = i === 3 ? nh : 0, xo = xienNuong(loai, u, len(ta, 4, 1)), nx = S(kep((ta - XIEN[i][2]) / 0.42) * PI); if (b > 0.01) { const a = (180 * b * PI) / 180, R = 122; kq = nhom(P[0] + R * S(a) * -1, P[1] + R * C(a), 180 * b + 4 * S(ta * 3) * b, 1, xo) } else s += nhom(X + 14 * nx, 742 - 12 * nx, 0, 1, xo); if (b <= 0.01 && u > 0.02 && u < 0.98) s += quayXien(X + 14 * nx, 742 - 12 * nx, Math.sin(u * PI)) })
          s += mien(goc([[136, LUOI[1], 6], [888, LUOI[1], 6], [862, LUOI[1] + 104, 22], [162, LUOI[1] + 104, 22]]), '#434b50') + vach(`M164 ${LUOI[1] + 18}H860`, '#6b767b', 9) + [0, 1, 2, 3, 4, 5].map((i) => E(292 + i * 88, LUOI[1] + 62, 22, 9, pha('#7d2a1c', '#f08a34', hong))).join('')
          // Khói thơm, tàn lửa và làn gió từ cái quạt.
          s += soiHoi(214, 814, 640, 130, ta, 0.9 * khoang(ta, 1.9, 8.5, 0.6), 2); for (let i = 0; i < 12; i++) { const u = du(ta * 0.9 + i * 0.31, 1), a = khoang(ta, 0.9, 5.4, 0.3); s += cham(f(230 + ((i * 197) % 600) + 40 * S(u * 5 + i)), f(LUOI[0] + 40 - 230 * u), f(6 * S(u * PI) * a), i % 2 ? LUA_VANG : LUA_CAM) }
          viet(h, nhom(512, 860, 0, k, `<g transform="translate(-512 -860)">${s}</g>`) + nhom(Tq[0], Tq[1] + 16, 26 + 24 * q, Math.min(1, k) * 0.98, quatNan()) + namT(ta, the, Tq, 40 * v, this.D) + kq + soiHoi(P[0] - 60, P[0] + 60, 120, 70, ta, khoang(ta, 5.8, 8.2, 0.3), 2) + tuaXien(m.raSan(DO_CANH.tho(m, the.muc, ta, this.D), [22, -26]), P, this.nhac(ta), khoang(ta, 0.45, 8.6, 0.35) * Math.min(1, v)))
        }
      },
    },
  })

  /* ================= 燃: que diêm quẹt hai lần, lửa bùng trên đầu như mái tóc, ăn dần xuống thân ================= */
  const diemD = (L) => goc([[-14, 0, 3], [14, 0, 3], [13, -L + 24, 4], [20, -L + 14, 9], [20, -L - 6, 13], [0, -L - 16, 12], [-20, -L - 6, 13], [-20, -L + 14, 9], [-13, -L + 24, 4]]), DIEM = { L0: 126, L1: 74, QUET: [[1.12, 1.36], [1.98, 2.2]], tat: 6.35 }
  const vatDiem = (ten, L, mon) => vat(ten, 42, L + 16, diemD(L), { x: 8, y: -L + 40, to: 1.4 }, mon, { mau: { mau: '#dda85c' }, mauMat: M.muc })
  Object.assign(NHAN_VAT, {
    quediem: vatDiem('Que diêm', DIEM.L0, () => []),
    diemtan: vatDiem('Que diêm cháy gần hết', DIEM.L1, () => [{ lop: 'ao', thu: 0, san: 1, goc: [0, -DIEM.L1], ve: mien(`M-30 ${-DIEM.L1 - 30}H30V${-DIEM.L1 + 20}L14 ${-DIEM.L1 + 26}L4 ${-DIEM.L1 + 19}L-8 ${-DIEM.L1 + 27}L-30 ${-DIEM.L1 + 19}Z`, '#2b2420') }]),
  })
  Object.assign(CANH, {
    燃: {
      lon: 4.5, dat: 906, D: 8.2, vai: { diem: { ai: 'quediem', x: 330, them: [`mieng ${-DIEM.L0 + 58}:0.95 2.3 hato 2.95 cuoito 4.6 luon ${DIEM.tat} 0`], hoa: { ai: 'diemtan', t: 6.6, giay: 0.06, them: [`mieng ${-DIEM.L1 + 57}:0.85 6.7 cuoi 7.9 0`] } } },
      dien: ['0.4 diem nhin phai', '1.3 diem mat chat 0.24', '1.6 diem mat tron 0.35', '2.1 diem mat chat 0.24', '2.4 diem mat hoang 0.55', '2.95 diem nhin ta', '3 diem mat vui 1.3', '4.6 diem mat tron 1.7', '6.35 diem mat xx 0.25', '6.75 diem nhin ta', '7 diem mat nhayP 0.75'],
      dai: (t) => tron(DIEM.L0, DIEM.L1, khoa(t, [[3.1, 0], [6.3, 1]])), chay: (t) => nay((t - 2.12) / 0.4) * (1 - muot((t - DIEM.tat) / 0.16)),
      sua(the, ta, vai) {
        const p = the.diem; nin(vai.diem.m, p, ta, this.D); let g = 0, X = 330, b = 0
        DIEM.QUET.forEach(([a, c], i) => { const z = muot((ta - a + 0.24) / 0.22) * (1 - muot((ta - c) / 0.34)); g += 66 * z - (i ? 16 : 13) * xung(ta, a - 0.52, a - 0.16); X += tron(-262, 20, muot((ta - a) / (c - a))) * z; b += z })
        const L = this.dai(ta), run = khoang(ta, 4.6, 6.3, 0.3); vai.diem.m.x = X; p.rot += g + 2.4 * S(ta * 5) * khoang(ta, 2.7, 4.4, 0.3) + 1.4 * S(ta * 37) * run; p.q += 0.06 * rung(ta, 2.56, 18, 5) + 0.06 * rung(ta, DIEM.tat, 20, 6); p.dat = 1 - kep(b)
        p.nhinRot = 0; p.gx *= 0.4; if (ta < 6.63) p.gy = (DIEM.L0 - L) / 6.4 - 0.35 * run; else p.gy *= 0.3
      },
      dung(x) {
        const m = x.vai.diem.m, dau = el(m.gAo, 'g'), sau = x.el(x.sau, 'g'), g = el(null, 'g'), h = x.el(x.truoc, 'g'), kepD = m.g.querySelector('clipPath path'); m.g.before(g)
        return (ta, the, { hien }) => {
          const v = kep(hien), L = this.dai(ta), k = this.chay(ta), D = diemD(L); if (m.d0 !== D) { m.d0 = D; m.than.setAttribute('d', D); kepD.setAttribute('d', D) }
          const den = len(ta, 2.3, 0.5), y = -L + 20 + 3 * den; viet(dau, v < 0.01 ? '' : dam(v, mien(`M-30 ${f(-L - 30)}H30V${f(y - 3)}L14 ${f(y + 3)}L4 ${f(y - 4)}L-8 ${f(y + 4)}L-30 ${f(y - 4)}Z`, pha('#a5342a', '#2b2420', den)) + (k > 0.05 ? vach(`M-30 ${f(y - 3)}L-8 ${f(y + 5)}L4 ${f(y - 3)}L14 ${f(y + 4)}L30 ${f(y - 2)}`, '#f08a34', 3) : '')))
          if (v < 0.01) { viet(sau, ''); viet(g, ''); viet(h, ''); return }
          // Bao diêm nằm trên bàn, dải quẹt nâu ở cạnh trên.
          const kb = Math.min(1.05, hien), giat = 7 * DIEM.QUET.reduce((s, [a]) => s + rung(ta, a + 0.03, 40, 9), 0)
          viet(sau, san(800, v) + (k > 0.02 && ta > 2.1 ? E(330, 912, 300 * k, 34 * k, '#e9c583') : '') + nhom(732 + giat, 916, 0, kb, E(0, 2, 196, 16, 'var(--bong)') + hop(-186, -206, 186, 0, 8, M.cham) + hop(-186, -206, 186, -160, 6, '#5a3524') + vach('M-170-192H170M-170-176H170', '#7a4c36', 4) + hop(-150, -136, 150, -24, 10, M.trang) + `<g transform="translate(0 -40)">${DO_CANH.luaBep(0, 0, 44, 84, 0, { n: 3 })}</g>` + [-1, 1].map((s) => vach(`M${s * 82}-44V-104`, '#dda85c', 11) + E(s * 82, -108, 9, 12, '#a5342a')).join('')))
          const [X, Y] = m.raSan(the.diem, [0, -L]), bung = 1 + 0.12 * xung(ta, 2.15, 2.75), lua = (kx, ky, d) => DO_CANH.luaBep(X, Y + d, 112 * kx * k * bung, 318 * ky * k * bung * (1 + 0.06 * S(ta * 9)), ta, { n: 4 })
          viet(g, k > 0.03 ? lua(1, 1, 78) : ''); let s = k > 0.03 ? lua(0.66, 0.5, 52) : ''
          // Tia lửa lúc quẹt.
          for (const [a, c] of DIEM.QUET) for (let j = 0; j < 12; j++) { const t0 = a + 0.02 + (j / 12) * (c - a), u = (ta - t0) / 0.42; if (u > 0 && u < 1) { const xj = 610 + 280 * muot((t0 - a) / (c - a)); s += cham(f(xj - (60 + ((j * 31) % 70)) * u), f(704 - (110 + ((j * 47) % 90)) * 2.6 * u * (1 - u) + 40 * u), f((6 + (j % 3) * 3) * (1 - u)), j % 2 ? LUA_VANG : LUA_CAM) } }
          s += DO_CANH.hoiCuon(X, Y - 50, 50, 380, ta, khoang(ta, DIEM.tat + 0.05, 8, 0.25), { n: 9, to: 1.3, mau: '#a39a8d', dam: 0.9 }); viet(h, s)
        }
      },
    },
  })

  /* ================= 冒: mở vung, hơi cuồn cuộn bốc lên che kín mặt, tan ra thì thấy bánh bao ================= */
  const banhBao = (x, y, r = 74) => nhom(x, y, 0, r / 74, mien(outline([[0, -92], [44, -78], [74, -34], [66, 6], [0, 16], [-66, 6], [-74, -34], [-44, -78]]), M.trang, 'stroke="#d9ccb0" stroke-width="5"') + vach('M0-88Q-8-66-30-52M0-88Q-2-62-6-46M0-88Q10-66 22-48M0-88Q18-76 42-64', '#d9ccb0', 5))
  const XUNG = { X: 512, Y: 966, R: 232, M: 736 }
  Object.assign(CANH, {
    冒: {
      lon: tinh(5.35), dat: 716, D: 8.4, vai: { muc: { ai: 'muctinh', x: 512, them: ['mieng -36:1.3 0.9 ngang 1.5 hau 1.95 0 4.75 hato 5.5 leluoi 6.3 cuoito 7.9 0'] } },
      dien: ['0.4 muc nhin xuong', '1.55 muc mat tron 0.5', '4.6 muc nhin xuong', '4.7 muc mat tron 0.75', '5.5 muc mat sao 1.5', '7 muc nhin ta', '7.05 muc mat vui 1'],
      mo: (t) => nay((t - 1.2) / 0.45), hoi: (t) => muot((t - 1.16) / 0.45) * (1 - muot((t - 3.75) / 1.0)),
      nap(t) { const u = this.mo(t), l = 6 * S(t * 34) * khoang(t, 0.6, 1.25, 0.15); return [tron(XUNG.X, 804, u) + l * 0.4, tron(XUNG.M - 6, 436, u) - 70 * S(kep((t - 1.2) / 0.45) * PI) - Math.abs(l), 24 * u + l * 0.35] },
      /** Chỗ tua nắm vung. */
      choNam(t) { const [X, Y, g] = this.nap(t), a = (g * PI) / 180, u = muot(kep(this.mo(t))); return [tron(X + 196, X + 116 * S(a), u), tron(Y - 44, Y - 116 * C(a), u)] },
      sua(the, ta, vai) {
        const p = the.muc; tayToi(vai, the, 'muc', 'P', this.choNam(ta), len(ta, 0.45, 0.35) * (1 - len(ta, 7.85, 0.3)), { k: 0.8, dai: tron(30, 68, kep(this.mo(ta))), tr: 1 })
        p.rot += 1.5 * S(ta * 3) * khoang(ta, 0.8, 3.8, 0.4); p.q += 0.045 * khoang(ta, 0.5, 1.2, 0.2) - 0.05 * xung(ta, 1.3, 1.8) + 0.03 * S(ta * 9) * khoang(ta, 5.5, 7.6, 0.3); p.tay.T = phaTay(p.tay.T, { c: [-46 + 9 * S(ta * 15), -66 + 5 * C(ta * 15)], k: 1, dai: 54 }, khoang(ta, 2.9, 4.4, 0.25)); p.tay.T = phaTay(p.tay.T, { c: [-47, -34 + 3 * S(ta * 7)], k: 1, dai: 44 }, khoang(ta, 5.4, 7.8, 0.3))
      },
      dung(x) {
        const h = x.el(x.truoc, 'g'), nam = tayDe(x, 'muc'), { X, Y, R, M: MI } = XUNG
        const HOI = ['#e9dfcb', M.trang]
        const dai = (y, m, w) => vach(`M${X - R + 3} ${y}A${R} 40 0 0 0 ${X + R - 3} ${y}`, m, w, 'style="stroke-linecap:butt"')
        const TRE = mien(`M${X - R} ${MI}A${R} 40 0 0 0 ${X + R} ${MI}V${Y - 40}A${R} 40 0 0 1 ${X - R} ${Y - 40}Z`, '#d9a95a') + dai(MI + 8, '#a8703c', 17) + dai(MI + 88, '#a8703c', 15) + dai(MI + 110, '#a8703c', 15) + dai(Y - 46, '#a8703c', 15) + [-0.78, -0.42, 0, 0.42, 0.78].map((u) => { const a = X + R * S(u * 1.45), b = 40 * C(u * 1.45); return vach(`M${f(a)} ${f(MI + 20 + b)}V${f(MI + 76 + b)}M${f(a)} ${f(MI + 126 + b)}V${f(Y - 58 + b)}`, '#bd8a42', 7) }).join('')
        const VUNG = mien('M-236 0C-226-74-130-104 0-104C130-104 226-74 236 0A236 38 0 0 1-236 0Z', '#dfb266', vienGiay(8)) + vach('M-226-20Q0 40 226-20M-196-54Q0-10 196-54M-128-86Q0-60 128-86M-150-78Q-40-20-30 34M150-78Q40-20 30 34M-60-100Q30-30 96 26M60-100Q-30-30-96 26', '#b9853c', 6) + vach('M-234 2A236 38 0 0 0 234 2', '#a8703c', 14) + vach('M-26-104C-26-136 26-136 26-104', '#7d4f28', 14)
        return (ta, the, { hien }) => {
          const v = kep(hien), k = Math.min(1.05, hien); if (v < 0.01) { viet(h, ''); return } const [nx, ny, ng] = this.nap(ta), z = this.hoi(ta), mo = kep(this.mo(ta))
          let s = matBan(v), o = E(X, Y + 6, R + 26, 28, '#b57a47')
          // Xửng tre: miệng xửng, đĩa bánh bao, thành trước.
          o += E(X, MI, R, 40, '#a8703c') + E(X, MI + 4, R - 18, 32, '#7a5233'); if (ta > 1.55 && ta < 8.1) o += E(X, MI + 4, 196, 30, '#dfe8ea') + E(X, MI + 1, 182, 26, M.trang) + banhBao(X - 4, MI - 16, 66) + banhBao(X - 104, MI + 2, 78) + banhBao(X + 98, MI + 2, 78) + banhBao(X - 4, MI + 14, 80)
          s += nhom(512, 860, 0, k, `<g transform="translate(-512 -860)">${o + TRE}</g>`)
          // Hơi: một đám mây phẳng, viền kem phía sau, ruột trắng phía trước. Tan thì từng cụm bay lên và nhỏ lại.
          const cum = []
          for (let i = 0; i < 12; i++) { const u = du(ta * 0.34 + i / 12, 1), t0 = ta - u / 0.34, co = t0 > 1.05 ? 1 : kep((ta - 1.16) / 0.4), r = 74 * S(Math.PI * Math.min(1, u * 0.92 + 0.08)) * co * kep(z * 1.5); if (r > 24) cum.push([512 + (du(i * 0.618, 1) - 0.5) * 330 * (0.8 + 0.4 * u) + 26 * S(u * 6 + i), MI - 6 - 560 * u, r]) }
          if (ta > 1.1 && ta < 4.9) [[512, 590, 150], [390, 550, 126], [636, 550, 128], [440, 440, 128], [592, 432, 126], [516, 350, 118]].forEach(([a, b, r], i) => { const no = (ta - 1.12 - (670 - b) / 900) / 0.4, t1 = muot((ta - 3.6 - i * 0.09) / 0.95), q = r * nay(no) * (1 - t1); if (q > 9) cum.push([a + 14 * S(ta * 1.9 + i * 2) + (a - 512) * 0.5 * t1, b + 12 * S(ta * 1.6 + i) + 90 * (1 - muot(no)) - 230 * t1, q]) })
          s += HOI.map((m, k) => cum.map(([a, b, r]) => cham(f(a), f(b), f(r + (k ? 0 : 11)), m)).join('')).join('')
          // Hai con mắt lấp ló trong hơi.
          const am = khoang(ta, 2.0, 3.9, 0.2), nh = du(ta, 1.05) < 0.13 ? 0.12 : 1, m = x.vai.muc.m; if (am > 0.02) s += [-1, 1].map((q) => { const [a, b] = m.raSan(the.muc, [q * 13 + 3 * S(ta * 2.6), -52]); return E(a, b, 17 * am, 21 * nh * am, '#2b2622') + (nh > 0.5 ? cham(f(a + 5), f(b - 7), f(5 * am), M.trang) : '') }).join('')
          // Vung ở trong tay, luôn nằm trên hơi.
          s += soiHoi(X - 196, X + 196, MI - 40, 120, ta, khoang(ta, 4.6, 8, 0.4), 2) + nhom(nx, ny, ng, k * tron(1, 0.62, mo), VUNG); if (ta > 0.6 && ta < 7.9) s += nam(ta, the, this.choNam(ta), 46 * v, this.D); viet(h, s)
        }
      },
    },
  })

  /* ================= 尝: đúng một giọt, nhắm mắt nín hai giây, rồi gật ================= */
  const NEM = { muc: [330, 930, 5], noi: [748, 930, 3.35] }, CANHM = '#e0962c'
  Object.assign(CANH, {
    尝: {
      lon: tinh(NEM.muc[2]), dat: NEM.muc[1], D: 9.2, vai: { muc: { ai: 'muctinh', x: NEM.muc[0], them: ['mudaubep', 'mieng -34:1.45 1.7 hato 2.85 cuoi 3.25 ngang 5.6 cuoi 6.15 cuoito 8.7 0', 'maHong 5.7 8.6'] } },
      dien: ['0.4 muc nhin phai', '1.75 muc nhin phai', '3.05 muc nhin ta', '3.1 muc mat ngu 2.45', '5.55 muc mat tron 0.45', '6.1 muc gat', '6.15 muc mat vui 2.2', '6.8 muc gat', '7.45 muc gat'],
      /** Lòng thìa [x, y, góc]: nhúng vào nồi, đưa lên miệng, nghiêng cho rơi một giọt, rồi hạ sang bên. */
      thia(t) { const n = muot((t - 0.55) / 0.35), a = muot((t - 1.15) / 0.6), b = muot((t - 3.0) / 0.5), Y0 = NEM.noi[1] - 122 * NEM.noi[2]; return [tron(tron(734, 456, a), 566, b), tron(tron(Y0 - 120 + 150 * n, 690, a) - 150 * S(a * PI), 700, b), tron(tron(-14, -24 * muot((t - 1.9) / 0.3), a), 8, b)] },
      can(t) { const [X, Y, g] = this.thia(t), a = (g * PI) / 180; return [X + 132 * C(a) + 60 * S(a), Y + 132 * S(a) - 60 * C(a)] },
      sua(the, ta, vai) {
        const p = the.muc; tayToi(vai, the, 'muc', 'P', this.can(ta), len(ta, 0.2, 0.3) * (1 - len(ta, 8.35, 0.35)), { k: 0.7, dai: 56 })
        const cho = khoang(ta, 1.6, 2.9, 0.3), nghi = khoang(ta, 3.15, 5.5, 0.35); p.rot += 6 * cho - 5 * nghi; p.q += -0.03 * cho + 0.022 * S(ta * 16) * khoang(ta, 3.1, 3.7, 0.15) - 0.05 * xung(ta, 5.5, 5.95); for (const t of [6.1, 6.8, 7.45]) { p.dy += 4 * xung(ta, t, t + 0.5); p.rot += 5 * xung(ta, t, t + 0.55) }
        ngo(vai, the, 'muc', this.thia(ta), khoang(ta, 0.4, 1.7, 0.2) * 0.9)
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), h = x.el(x.truoc, 'g'), nam = tayDe(x, 'muc')
        const thia = (co) => vach('M30-10C70-30 96-46 150-68', '#7d4f28', 19) + vach('M30-10C70-30 96-46 150-68', '#b57a3f', 12) + E(0, 0, 46, 24, '#8f5d30') + E(0, -4, 37, 16, co ? CANHM : '#c98d56')
        return (ta, the, { hien }) => {
          const v = kep(hien), k = Math.min(1.05, hien); if (v < 0.01) { viet(h, ''); viet(g, ''); return } const [X, Y, r] = this.thia(ta), [nx, ny, ns] = NEM.noi, nhung = ta < 1.2
          viet(g, san(836, v) + nhom(nx, ny, 0, k, DO_CANH.bep({ x: 0, y: 0, s: ns, lua: 0.6 * khoang(ta, 0.4, 8.9, 0.3), soi: 0.5, hoi: 0.75 * khoang(ta, 0.4, 8.8, 0.4), t: ta, nuoc: CANHM, mauNoi: M.son, trong: nhung ? nhom((X - nx) / ns, (Y - (ny - 122 * ns)) / ns, r, 1 / ns, thia(0)) : '' })))
          // Đúng một giọt: đọng ở mũi thìa, căng ra, rồi rơi xuống lưỡi.
          let s = nhung ? '' : nhom(X, Y, r, Math.min(1, k), thia(ta < 2.35)); const [mx, my] = x.vai.muc.m.raSan(the.muc, [5, -27]), dong = kep((ta - 1.75) / 0.6), roi = kep((ta - 2.4) / 0.3), gx = X - 40, gy = Y + 14
          if (ta > 1.75 && roi < 1) { const R = 17 * dong + 0.1, yy = tron(gy + 12 * dong, my, roi * roi), xx = tron(gx, mx, roi), c = R * (roi ? 1.5 : 1.2 + 0.7 * dong); s += mien(`M${f(xx)} ${f(yy - c)}C${f(xx + R * 0.5)} ${f(yy - R * 0.5)} ${f(xx + R)} ${f(yy)} ${f(xx + R)} ${f(yy + R * 0.4)}A${f(R)} ${f(R)} 0 0 1 ${f(xx - R)} ${f(yy + R * 0.4)}C${f(xx - R)} ${f(yy)} ${f(xx - R * 0.5)} ${f(yy - R * 0.5)} ${f(xx)} ${f(yy - c)}Z`, CANHM, `stroke="${GIAY}" stroke-width="4" paint-order="stroke"`) }
          s += toe(mx, my, (ta - 2.7) / 0.3, { n: 6, r: 22, d: 34, w: 8, mau: '#f3c876' }); if (ta > 0.45 && ta < 8.4) s += nam(ta, the, this.can(ta), 42 * v, this.D)
          for (const [i, [a1, b1]] of [[110, 330], [560, 380], [500, 250]].entries()) s += DO_CANH.sao(a1, b1, 34 * xung(du(ta * 0.9 + i * 0.33, 1), 0, 0.7) * khoang(ta, 6.1, 8.6, 0.2), M.trang); s += DO_CANH.bongNghi(640, 170, 430, 330, khoang(ta, 3.35, 5.5, 0.3), [0, 1, 2].map((i) => cham(-44 + i * 44, -8, f(13 * nay((ta - 3.75 - i * 0.45) / 0.25)), '#7a6648')).join(''), ta); viet(h, s)
        }
      },
    },
  })

  /* ================= 做: xắn tay áo, nhào, nặn, cho vào lò, giơ cái bánh nóng hổi ================= */
  /** Ổ bánh, giữa đáy ở (0, 0), nửa bề ngang w, cao h, chin 0…1 từ bột trắng sang vàng nâu, rach: ba vết khía. */
  const oBanh = (w, h, chin, rach = 1, xo = 0) => { const Y = (u) => -h * u; return mien(`M${f(-w)} ${f(Y(0.2))}C${f(-w * 1.02 + xo * 0.4)} ${f(Y(0.75))} ${f(-w * 0.55 + xo)} ${f(Y(1))} ${f(xo)} ${f(Y(1))}C${f(w * 0.55 + xo)} ${f(Y(1))} ${f(w * 1.02 + xo * 0.4)} ${f(Y(0.75))} ${f(w)} ${f(Y(0.2))}Q${f(w * 0.94)} 0 ${f(w * 0.7)} 0H${f(-w * 0.7)}Q${f(-w * 0.94)} 0 ${f(-w)} ${f(Y(0.2))}Z`, pha('#f7ecd0', '#cf8a35', chin), `stroke="${pha('#d8c69e', '#a5641f', chin)}" stroke-width="5"`) + (rach > 0.02 ? [-0.46, 0, 0.46].map((u) => { const y = Y(0.84 - 0.3 * u * u); return vach(`M${f(w * (u - 0.1))} ${f(y)}L${f(w * (u - 0.1) + w * 0.2 * rach)} ${f(y + h * 0.38 * rach)}`, pha('#dccba2', '#f6d796', chin), 13) }).join('') : '') }
  NHAN_VAT.muclambanh = { ...NHAN_VAT.muctinh, ten: 'Mực làm bánh (tay áo xắn được)', tay: Object.fromEntries(['mau', 'do'].map((k) => [k, { da: 'var(--muc)', ao: M.lam, cuon: '#c9dfee', ngan: 38, rong: [6, 5.6] }])) }
  const LAM = { X: 356, B: [356, 912], LO: [796, 918], mo1: 4.75, dong1: 5.55, ting: 7.05, lay: 7.3 }
  Object.assign(CANH, {
    做: {
      lon: tinh(4.75), dat: 868, D: 10.8, vai: { muc: { ai: 'muclambanh', x: LAM.X, them: ['aomau lam', 'mieng -35:1.3 0.75 ngang 3.2 luoi 4.7 cuoi 7 hau 7.9 cuoito 10.3 0', 'maHong 7.9 10.2'] } },
      dien: ['0.4 muc nhin xuong', '3.2 muc nhin xuong', '5.7 muc nhin phai', '7.05 muc mat tron 0.6', '8 muc nhin ta', '8.05 muc mat vui 0.9', '9 muc mat sao 1.2'],
      /** Chỗ của ổ bánh: trên bàn, vào lò, rồi lên trên đầu. */
      banh(t) { const v = muot((t - 4.95) / 0.5), l = muot((t - LAM.lay) / 0.6), [a, b] = LAM.B, [c, d] = LAM.LO; return [tron(tron(a, c, v), LAM.X, l), tron(tron(b, d - 66, v) - 90 * S(v * PI), 292, l) - 90 * S(l * PI)] },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, xan = nay((ta - 0.8) / 0.4) * (1 - len(ta, 10.35, 0.3)); for (const t of Object.values(m.d.tay)) t.ngan = tron(38, 15, xan)
        const bam = (t, P, u, o) => tayToi(vai, the, 'muc', t, P, u, { k: 0.8, dai: 48, ...o }), [bx, by] = this.banh(ta), hai = [['T', -1], ['P', 1]]
        // Xắn: hai tay đưa ra trước, vung lên một cái cho tay áo tụt lên.
        for (const [t, s] of hai) p.tay[t] = phaTay(p.tay[t], { c: [s * (47 + 3 * S(ta * 20)), -58 - 12 * xung(ta, 0.8, 1.15)], k: 1.1, dai: 52 }, khoang(ta, 0.55, 1.3, 0.2))
        const nhao = khoang(ta, 1.3, 3.2, 0.25), q = S((ta - 1.35) * 7.4), nan = khoang(ta, 3.2, 4.7, 0.25), b = Math.max(0, S((ta - 3.2) * 12.5))
        for (const [t, s] of hai) { bam(t, [LAM.X + s * 52 + 46 * q, 868 - s * 16 * q], nhao); bam(t, [LAM.X + s * (128 + 34 * (1 - b)), 862], nan) } p.dx += 3.4 * q * nhao; p.rot += 4 * q * nhao; p.q += (0.05 + 0.03 * Math.abs(q)) * nhao + 0.02 * b * nan
        const dua = khoang(ta, 4.7, 5.6, 0.2); bam('P', [Math.min(bx - 30, 660), by - 40], dua, { k: 0.4 }); p.rot += 6 * dua; ngo(vai, the, 'muc', LAM.LO, khoang(ta, 4.8, 7.4, 0.25)); const cho = khoang(ta, 5.7, 7, 0.3); p.q += 0.02 * S(ta * 6) * cho; for (const [t, s] of hai) bam(t, [LAM.X + s * 122, 872 - 10 * Math.max(0, S(ta * 13 + s))], cho)
        const het = 1 - muot((ta - 10.2) / 0.35), gio = muot((ta - LAM.lay + 0.15) / 0.3) * het; bam('P', [bx + 84, by + 4], gio, { k: 0.8, dai: 116 }); bam('T', [bx - 84, by + 4], muot((ta - LAM.lay - 0.32) / 0.3) * het, { k: 0.8, dai: 116 }); p.q -= 0.03 * gio; p.dy -= 6 * Math.abs(S((ta - 8) * 5)) * khoang(ta, 8, 9.2, 0.2)
      },
      dung(x) {
        const h = x.el(x.truoc, 'g'), m = x.vai.muc.m, tay = ['T', 'P'].map((t) => [m.tay[t].da, m.tay[t].ao, m.tay[t].vien]); for (const l of tay) l[2].id = maId('v')
        const veTay = (ta, the, vien) => `<g transform="matrix(${m.maTran(DO_CANH.tho(m, the.muc, ta, this.D)).map((q) => q.toFixed(3)).join(' ')})">` + tay.map(([a, b, c]) => (vien ? `<use href="#${a.id}" stroke="${GIAY}" stroke-width="${f(12 / m.s)}" stroke-linejoin="round"/><use href="#${b.id}" stroke="${GIAY}" stroke-width="${f(9 / m.s)}"/>` : '') + `<use href="#${a.id}"/><use href="#${b.id}"/><use href="#${c.id}"/>`).join('') + '</g>'
        return (ta, the, { hien }) => {
          const v = kep(hien), k = Math.min(1.05, hien); if (v < 0.01) { viet(h, ''); return } const [bx, by] = this.banh(ta), [lx, ly] = LAM.LO, trongLo = ta > 5.3 && ta < LAM.lay + 0.1, mo = khoang(ta, LAM.mo1, LAM.dong1, 0.25) + khoang(ta, LAM.ting + 0.12, 9.9, 0.2), nuong = khoang(ta, 5.6, 7.1, 0.3), chin = len(ta, 5.8, 1.2)
          const q = S((ta - 1.35) * 7.4) * khoang(ta, 1.3, 3.2, 0.25), nan = len(ta, 3.25, 1.2), b = Math.max(0, S((ta - 3.2) * 12.5)) * khoang(ta, 3.2, 4.6, 0.2), bot = khoang(ta, 0.45, 9.9, 0.4)
          const W = tron(150 + 22 * Math.abs(q), 112 - 8 * b, nan) + 8 * chin, H = tron(78 - 16 * Math.abs(q), 92 + 10 * b, nan) + 16 * chin, banh = oBanh(W, H, chin, len(ta, 4.35, 0.3), 46 * q); let s = matBan(v)
          // Lò nướng: thân, khoang trong, cửa kính lật xuống khi mở.
          let lo = E(0, 4, 176, 16, '#b57a47') + hop(-168, -274, 168, 0, 20, M.ngoc) + hop(-168, -274, 168, -222, 18, '#2b655e') + [-120, -76].map((a) => cham(a, -248, 13, M.trang)).join('') + vach(`M-120-248L${f(-120 + 9 * S(ta * 2 * nuong))} ${f(-248 - 9 * C(ta * 2 * nuong))}`, M.muc, 5) + cham(124, -248, 11, pha('#7f9a9d', LUA_CAM, Math.max(nuong, 0.8 * khoang(ta, LAM.ting, 8, 0.1)))) + hop(-142, -204, 142, -30, 12, pha('#3a2a24', '#e88a34', kep(0.9 * nuong + 0.35 * mo))) + vach('M-134-62H134', '#8d999c', 6)
          if (trongLo && ta > 5.42) lo += `<g transform="translate(0 -66)">${banh}</g>`
          if (mo < 0.98) lo += `<g transform="translate(0 -26) scale(1 ${f((1 - mo) * 100) / 100})">${hop(-142, -178, 142, 0, 12, '#f6c98a', `opacity="${f((0.16 + 0.12 * nuong) * 100) / 100}"`)}<path d="${goc([[-142, -178, 12], [142, -178, 12], [142, 0, 12], [-142, 0, 12]])}" fill="none" stroke="#c9d5d6" stroke-width="13"/>${vach('M-96-160H96', M.trang, 11)}</g>`; if (mo > 0.02) lo += mien(goc([[-142, -28, 4], [142, -28, 4], [152, -28 + 46 * mo, 8], [-152, -28 + 46 * mo, 8]]), '#a9bcbd')
          const lac = 5 * rung(ta, LAM.ting, 46, 5); s += nhom(lx + lac, ly, lac * 0.3, k, lo) + DO_CANH.hoiCuon(lx, ly - 280, 180, 190, ta, 0.6 * nuong, { n: 6, to: 0.7 }) + toe(lx + 124, ly - 262, (ta - LAM.ting) / 0.4, { n: 7, r: 28, d: 50, w: 9, g0: -180, g1: 0 })
          // Bột rắc trên bàn, rồi ổ bánh.
          s += dam(bot, E(LAM.X, 926, 210, 17, '#efdcb8') + [[-236, 916], [226, 934], [-190, 944]].map(([a, c]) => E(LAM.X + a, c, 15, 5, '#efdcb8')).join('')); if (!(trongLo && ta > 5.42)) s += nhom(bx, by, 5 * S(ta * 5) * khoang(ta, 8, 10, 0.3), Math.min(1, k, Math.max(0, nay((ta - 0.4) / 0.4))), banh)
          for (let i = 0; i < 8; i++) { const u = du(ta * 1.18 + i * 0.37, 1), a = khoang(ta, 1.4, 3.2, 0.15); if (a > 0.02) s += cham(f(LAM.X + (i % 2 ? 1 : -1) * (120 + 90 * u)), f(890 - 70 * u), f(13 * S(u * PI) * a), '#f6ecd6') }
          viet(h, s + veTay(ta, the, ta < LAM.lay) + soiHoi(bx - 60, bx + 60, by - 122, 100, ta, khoang(ta, LAM.lay + 0.4, 10.1, 0.4)))
        }
      },
    },
  })

  /* ================= 用: tay không cạy hai lần đều trượt, cầm lấy cái mở hộp, xoay một vòng là nắp bật ================= */
  const HOP = { X: 742, Y: 930, R: 142, H: 236 }, VANH = HOP.Y - HOP.H
  const moHop = (k) => { const net = vach('M4-6C-40-22-84-26-150-22M2-14C-36-44-86-62-146-64', k, 21); return vach('M4-6C-40-22-84-26-150-22M2-14C-36-44-86-62-146-64', GIAY, 33) + net }
  Object.assign(CANH, {
    用: {
      lon: tinh(5.1), dat: 900, D: 9, vai: { muc: { ai: 'muctinh', x: 262, the: { T: 'ep' }, them: ['mieng -34:1.3 0.8 ngang 1.05 rang 1.6 hau 2 rang 2.6 meo 3.3 hau 3.9 luoi 5.75 hato 6.5 cuoito 8.6 0', 'mohoi 1.1 2.9'] } },
      dien: ['0.4 muc nhin phai', '1.05 muc mat chat 0.52', '1.6 muc mat tron 0.35', '2 muc mat chat 0.56', '2.6 muc mat lo 0.6', '3.2 muc mat tron 0.45', '5.75 muc mat tron 0.6', '6.5 muc nhin ta', '6.55 muc mat vui 1.9'],
      /** Góc cái mở hộp chạy quanh miệng hộp, và chỗ của nó: nằm trên bàn, lên miệng hộp, rồi giơ lên khoe. */
      vong: (t) => 2 * PI * muot((t - 4.15) / 1.5),
      mo(t) { const q = this.vong(t) + PI, a = muot((t - 3.55) / 0.45), b = nay((t - 5.95) / 0.45), n = [HOP.X + (HOP.R - 8) * C(q), VANH + 27 * S(q)], c = 70 * S(a * PI); return { x: tron(tron(566, n[0], a), 640, b), y: tron(tron(944, n[1], a) - c, 372, b), g: tron(tron(0, -8 + 5 * S(q), a), 46 + 5 * S(t * 6), b) } },
      can(t) { const b = this.mo(t), a = (b.g * PI) / 180, X = -142 * 1.3, Y = -42 * 1.3; return [b.x + X * C(a) - Y * S(a), b.y + X * S(a) + Y * C(a)] },
      sua(the, ta, vai) {
        const p = the.muc; [[1.02, 1.6], [1.98, 2.58]].forEach(([a, b], i) => {
          const z = khoang(ta, a - 0.35, b, 0.2) , w = khoang(ta, a, b, 0.1); if (ta < b) tayToi(vai, the, 'muc', 'P', [HOP.X - HOP.R + 6 + 4 * S(ta * 50) * w, VANH - 6 - 5 * w], len(ta, a - 0.35, 0.25), { k: 0.5, dai: 50 })
          const v = (ta - b) / 0.42; if (v > 0 && v < 1) { const u = 1 - muot((v - 0.35) / 0.65); p.tay.P = phaTay(p.tay.P, { c: [40, -112], k: 0.8, dai: 60 }, u); p.rot -= (6 + 3 * i) * S(v * PI); p.dy -= 6 * S(v * PI) }
          p.rot += 5 * w; p.dx += 0.8 * S(ta * 52) * w; p.q += 0.05 * z })
        const cam = len(ta, 3.2, 0.3) * (1 - len(ta, 8.35, 0.35)); tayToi(vai, the, 'muc', 'P', this.can(ta), cam, { k: 0.6, dai: 52 }); ngo(vai, the, 'muc', [this.mo(ta).x, this.mo(ta).y], khoang(ta, 2.85, 6.3, 0.2))
        const lam = khoang(ta, 4.1, 5.7, 0.2); p.dx += 2.5 * C(this.vong(ta) + PI) * lam; p.rot += 3 * lam; p.dy -= 9 * xung(ta, 6.5, 6.9) + 7 * xung(ta, 6.95, 7.3)
      },
      dung(x) {
        const h = x.el(x.truoc, 'g'), nam = tayDe(x, 'muc'), sang = nhapDo(2.9, 7.6), { X, Y, R, H } = HOP
        return (ta, the, { hien }) => {
          const v = kep(hien), k = Math.min(1.05, hien); if (v < 0.01) { viet(h, ''); return } const rg = 4 * S(ta * 50) * (khoang(ta, 1.02, 1.6, 0.1) + khoang(ta, 1.98, 2.58, 0.1)) + 5 * rung(ta, 5.78, 30, 7), bat = ta > 5.75, u = kep((ta - 5.75) / 0.75)
          let o = E(0, 4, R + 24, 20, '#b57a47')
          // Vỏ hộp thiếc, nhãn xanh có con cá trắng.
          o += mien(`M${-R} ${-H}V-14A${R} 26 0 0 0 ${R}-14V${-H}Z`, '#c4ced0') + mien(`M${-R} ${-H + 44}A${R} 26 0 0 0 ${R} ${-H + 44}V-48A${R} 26 0 0 1 ${-R}-48Z`, M.cham) + `<g transform="translate(-8 -94)">${mien(outline([[-84, 2, 0.6], [-46, -34], [10, -36], [50, -8, 0.6], [92, -36, 0.4], [82, 2], [92, 38, 0.4], [50, 12, 0.6], [10, 36], [-46, 34]]), M.trang)}${cham(-46, -6, 7, M.chamDam)}${vach('M-18-20Q-4 0-18 20', M.cham, 6)}</g>` + vach(`M${-R + 22} ${-H + 30}V${-H + 36}`, M.trang, 8)
          o += E(0, -H, R, 27, '#8d999c')
          if (bat) o += E(0, -H + 3, R - 12, 20, '#7a5a2a') + [[-66, -6, -12], [4, -10, 6], [68, -5, 14]].map(([a, b, g]) => `<g transform="translate(${a} ${-H + b}) rotate(${g})">${mien(outline([[-44, 0, 0.6], [-20, -17], [20, -15], [36, -3, 0.6], [56, -18, 0.4], [54, 14, 0.4], [36, 5, 0.6], [16, 15], [-22, 15]]), '#9fb6c2') + mien('M-40-3Q-10-18 30-6Q-6-6-40-3Z', '#5d7f92') + cham(-28, -4, 3.4, M.muc)}</g>`).join('') + mien(`M${-R} ${-H}A${R} 27 0 0 0 ${R} ${-H}V${-H + 26}A${R} 27 0 0 1 ${-R} ${-H + 26}Z`, '#d5dddd')
          else { o += E(0, -H - 1, R - 10, 21, '#dbe3e3') + `<ellipse cx="0" cy="${-H - 1}" rx="${R - 40}" ry="13" fill="none" stroke="#b4c0c2" stroke-width="5"/>`; const q = this.vong(ta); if (q > 0.02) { let d = ''; for (let i = 0; i <= 24; i++) { const a = PI + (q * i) / 24; d += `${i ? 'L' : 'M'}${f((R - 10) * C(a))} ${f(-H - 1 + 21 * S(a))}` } o += vach(d, '#4a5257', 7) } }
          let s = matBan(v) + nhom(X, Y, rg, k, o)
          // Nắp bật tung lên, xoay rồi rơi xuống bàn cạnh hộp.
          if (bat) s += nhom(X - 236 * u, tron(VANH, 962, u * u) - 250 * 4 * u * (1 - u) * 0.62, -360 * muot(u), k, E(0, 6, R - 14, tron(20, 22, u) + 50 * S(u * PI * 2) ** 2, '#a4b0b3') + E(0, 0, R - 14, 21 + 50 * S(u * PI * 2) ** 2, '#dbe3e3'))
          s += toe(X, VANH - 6, (ta - 5.75) / 0.4, { n: 9, r: 120, d: 84, w: 13, g0: -175, g1: -5 }); for (const b of [1.6, 2.58]) s += toe(X - R, VANH, (ta - b) / 0.3, { n: 6, r: 24, d: 48, w: 11, g0: -170, g1: -20 })
          const b = this.mo(ta), dd = sang(ta), chinh = pha('#e3b04a', M.son, dd), than = pha('#7b8a90', M.son, dd), ke = 0.25 + 0.75 * Math.abs(C(this.vong(ta) * 3))
          s += nhom(b.x, b.y, b.g, k * (1.3 + 0.05 * dd), moHop(chinh) + cham(2, -10, 27, than, `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`) + cham(4, 10, 14, pha('#4a5257', M.son, dd)) + mien(outline([[0, -20, 0.6], [-40 * ke, -54], [-34 * ke, -82], [0, -62, 0.6], [34 * ke, -82], [40 * ke, -54]]), pha('#5f6d73', M.son, dd), `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`))
          if (ta > 3.3 && ta < 8.6) s += nam(ta, the, this.can(ta), 44 * v, this.D); viet(h, s)
        }
      },
    },
  })

  /* ================= 分: hai đường dao thành bốn miếng bằng nhau, tách ra, bay tới bốn con ở bốn góc ================= */
  const PZ = { X: 512, Y: 500, R: 226 }, GOC4 = [['a', 172, 436, 'cham'], ['b', 852, 436, 'nghe'], ['d', 852, 958, 'luc'], ['c', 172, 958, 'tia']]
  /** Một phần tư pizza, mũi ở (0, 0), viền bánh chĩa xuống. can: đã cắn mất bao nhiêu ở mũi. */
  const miengPz = (R, can = 0) => { const q = (r) => f(r * Math.SQRT1_2), a = R * can, mui = (r) => (a < 2 ? 'M0 0' : `M${-q(a)} ${q(a)}Q${f(-a * 0.62)} ${f(a * 0.98)} ${f(-a * 0.2)} ${f(a * 0.72)}Q${f(a * 0.05)} ${f(a * 1.2)} ${f(a * 0.4)} ${f(a * 0.8)}Q${f(a * 0.6)} ${f(a * 0.9)} ${q(a)} ${q(a)}`), r1 = R * 0.87
    return mien(`${mui()}L${q(R)} ${q(R)}A${R} ${R} 0 0 1 ${-q(R)} ${q(R)}Z`, '#c98237') + mien(`${mui()}L${q(r1)} ${q(r1)}A${f(r1)} ${f(r1)} 0 0 1 ${-q(r1)} ${q(r1)}Z`, '#f2c45a') + [[-0.24, 0.62, 0.125], [0.27, 0.58, 0.125], [0.02, 0.32, 0.1]].map(([x, y, r]) => (y < can + 0.12 ? '' : cham(f(x * R), f(y * R), f(r * R), '#b8402c') + cham(f(x * R - r * R * 0.3), f(y * R - r * R * 0.3), f(r * R * 0.25), '#d9705a'))).join('') + mien(outline([[-0.02, 0.62], [0.05, 0.68], [0.05, 0.78], [-0.02, 0.84], [-0.08, 0.77], [-0.08, 0.68]].map(([x, y]) => [x * R, y * R])), M.luc) }
  NHAN_VAT.banhpizza = vat('Bánh pizza', 2 * PZ.R, 2 * PZ.R, (() => { const n = 12; return outline(Array.from({ length: n }, (_, i) => { const a = (i / n) * 2 * PI; return [PZ.R * C(a), -PZ.R + PZ.R * S(a)] })) })(), { x: 1, y: -PZ.R, to: 0.001 }, () => [], { mau: { mau: '#c98237' } })
  Object.assign(CANH, {
    分: {
      lon: 1, dat: 726, D: 8.8, vai: { pz: { ai: 'banhpizza', x: PZ.X, y: PZ.Y + PZ.R }, ...Object.fromEntries(GOC4.map(([t, x, y, m], i) => [t, { ai: 'muctinh', x, y, lon: tinh(2.85), rieng: 1, the: { T: 'ep', P: 'ep' }, them: [`aomau ${m}`, `mieng -34:1.35 1.2 hau 2.55 cuoi ${3.35 + i * 0.22} hato ${4.55 + i * 0.12} cuoi ${5.05 + i * 0.12} hato ${5.3 + i * 0.12} cuoi 6 cuoito 8.3 0`, `maHong 5.6 8.3`] }])) },
      dien: GOC4.flatMap(([t], i) => [`${1.2 + i * 0.05} ${t} mat tron 0.5`, `${5.3 + i * 0.12} ${t} nhin ta`, `${5.85 + i * 0.1} ${t} mat vui 2.2`, `${5.9 + i * 0.1} ${t} nhay 1 9`]),
      /** Chỗ đứng của con thứ i: có bánh rồi thì cả bốn nhích lại gần nhau, to lên. */
      dung4(i, t) { const u = muot((t - 4.05) / 0.5) * (1 - muot((t - 8.3) / 0.35)), [, X, Y] = GOC4[i]; return [tron(X, X < 512 ? 262 : 762, u), tron(Y, Y < 512 ? 472 : 966, u), 1 + 0.13 * u, u] },
      bay: (i, t) => muot((t - 3.3 - i * 0.22) / 0.62), tach: (t) => nay((t - 2.62) / 0.35),
      /** Miếng thứ i (tâm ở mũi bánh): [x, y, góc, cỡ]. Bay tới thì quay mũi lên miệng. */
      mieng(i, t) { const g0 = 135 + i * 90, a = ((g0 + 90) * PI) / 180, d = 46 * this.tach(t), u = this.bay(i, t), [X, Y, c] = this.dung4(i, t), dich = g0 > 180 ? 360 : 0, x0 = PZ.X + d * C(a), y0 = PZ.Y + d * S(a), k = tron(1, 0.6 * c, u), nhai = 5 * Math.abs(S(t * 13)) * khoang(t, 4.8, 5.7, 0.15); return [tron(x0, X, u), tron(y0, Y - 98 * c, u) - 60 * S(u * PI) - nhai, tron(g0, dich, u), k] },
      sua(the, ta, vai) {
        const z = the.pz; nin(vai.pz.m, z, ta, this.D); z.dat = 0; z.mo = ta > 0.55 && ta < this.D - 0.35 ? 0 : 1
        GOC4.forEach(([t], i) => { const p = the[t], m = this.mieng(i, ta), u = this.bay(i, ta), M1 = vai[t].m, [X, Y, c, v] = this.dung4(i, ta); M1.s0 ??= M1.s; M1.x = X; M1.y = Y - 40 * S(v * PI); M1.s = M1.s0 * c; p.hien = Math.min(nay((ta - 0.35 - i * 0.08) / 0.4), nay((this.D - 0.15 - ta) / 0.35)); ngo(vai, the, t, u < 0.95 ? m : [PZ.X, PZ.Y], khoang(ta, 0.7, 4.6, 0.2) * (u > 0.95 ? 0.4 : 1)); const cam = muot((ta - 3.5 - i * 0.22) / 0.35) * (1 - len(ta, 8.35, 0.25)); for (const [h, s] of [['T', -1], ['P', 1]]) tayToi(vai, the, t, h, [m[0] + s * 62 * c, m[1] + 76 * c], cam, { k: 1.1, dai: 46, tr: 1 }); p.dy -= 5 * Math.abs(S(ta * 9 + i)) * khoang(ta, 2.7, 3.5, 0.2); p.q += 0.02 * S(ta * 13 + i) * khoang(ta, 4.8, 5.7, 0.15) })
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), h = x.el(x.truoc, 'g'), nam = GOC4.map(([t]) => ['T', 'P'].map((k) => tayDe(x, t, k)))
        return (ta, the, { hien }) => {
          const v = ta < 0.6 ? kep((ta - 0.1) / 0.35) : kep(hien); if (v < 0.01) { viet(g, ''); viet(h, ''); return }
          viet(g, dam(1 - len(ta, 3.4, 0.5), E(PZ.X, PZ.Y + 8, (PZ.R + 40) * v, (PZ.R + 40) * v, '#c9a878') + E(PZ.X, PZ.Y, (PZ.R + 36) * v, (PZ.R + 36) * v, GO_SANG)))
          // Hai đường dao: dọc rồi ngang. Vết cắt mở theo bánh dao.
          const c1 = muot((ta - 1.15) / 0.5), c2 = muot((ta - 1.95) / 0.5), Rk = PZ.R + 6; let s = '', tr = ''
          for (let i = 0; i < 4; i++) { const [X, Y, gc, k] = this.mieng(i, ta), can = 0.3 * len(ta, 4.72 + i * 0.12, 0.1) + 0.16 * len(ta, 5.42 + i * 0.12, 0.1); s += nhom(X, Y, gc, k * tron(0.3, 1, v), miengPz(PZ.R, can)); if (this.bay(i, ta) > 0.97 && ta < 8.4) tr += nam[i].map((n, j) => n(ta, the, [X + (j ? 62 : -62) * k / 0.6, Y + 76 * k / 0.6], 26 * v * k / 0.6, this.D)).join('') }
          if (ta < 2.75) s += (c1 > 0 ? vach(`M${PZ.X} ${PZ.Y - Rk}V${f(PZ.Y - Rk + 2 * Rk * c1)}`, '#8a5029', 8) : '') + (c2 > 0 ? vach(`M${PZ.X - Rk} ${PZ.Y}H${f(PZ.X - Rk + 2 * Rk * c2)}`, '#8a5029', 8) : '')
          // Bánh dao lăn, một cái tua từ dưới khung cầm cán.
          const vao = muot((ta - 0.6) / 0.45) * (1 - muot((ta - 2.5) / 0.35)); if (vao > 0.01) { const w = muot((ta - 1.62) / 0.32), bx = tron(PZ.X, PZ.X - Rk + 2 * Rk * c2, w), by = tron(PZ.Y - Rk + 2 * Rk * c1, PZ.Y, w) - 50 * S(w * PI) + 760 * (1 - vao), gd = tron(8, 24, w), a = ((gd + 90) * PI) / 180, X1 = bx + 214 * C(a), Y1 = by + 214 * S(a), t2 = DO_CANH.dt.tayTo([512, 1180], [X1, Y1], { hinh: 'quan', r: 21, day: [120, 54], cong: 0.05 })
            tr += t2.sau + `<g transform="translate(${f(bx)} ${f(by)}) rotate(${f(gd)})">${vach('M0 0V96', '#7b8a90', 20) + hop(-21, 90, 21, 262, 18, M.ngoc)}<g transform="rotate(${f((c1 + c2) * 520)})">${cham(0, 0, 66, '#cfd8d9', `stroke="${GIAY}" stroke-width="7" paint-order="stroke"`) + `<circle r="55" fill="none" stroke="#eef3f2" stroke-width="8"/>` + cham(0, -32, 6, '#8d999c') + cham(28, 16, 6, '#8d999c') + cham(-28, 16, 6, '#8d999c')}</g>${cham(0, 0, 14, '#5f6d73')}</g>` + t2.truoc }
          viet(h, s + tr)
        }
      },
    },
  })

  /* ================= 摆: đặt bát, cốc, đũa đúng chỗ, đẩy đôi đũa cho thẳng, lùi ra ngắm ================= */
  const batKhong = () => E(0, 6, 92, 12, '#b98a52') + mien('M-118-104C-114-44-74-6-44-2H44C74-6 114-44 118-104Z', M.cham) + mien('M-46-10H46L42 4H-42Z', M.chamDam) + mien('M-113-74Q0-44 113-74L108-58Q0-28-108-58Z', M.trang) + E(0, -104, 118, 27, M.trang) + E(0, -102, 104, 20, '#dccfb4'), cocNho = () => E(0, 4, 56, 9, '#b98a52') + mien('M-62-120L-46-6Q0 8 46-6L62-120Z', M.ngoc) + mien('M-57-84Q0-70 57-84L55-66Q0-52-55-66Z', '#8fc0b5') + E(0, -120, 62, 16, '#8fc0b5') + E(0, -118, 52, 11, '#2b655e')
  const dua1 = (g, x) => `<g transform="translate(${f(x)} 0) rotate(${f(g)})">${vach('M0 84L0-104', '#7d3a22', 15) + vach('M0 84L0 26', M.son, 15) + vach('M0 18V10', M.nghe, 15, 'style="stroke-linecap:butt"')}</g>`
  Object.assign(CANH, {
    摆: {
      lon: tinh(5.2), dat: 822, D: 9, vai: { muc: { ai: 'muctinh', x: 430, the: { T: 'ep', P: 'ep' }, them: ['mieng -35:1.3 0.8 ngang 3.65 bi 5.05 cuoi 5.9 cuoito 8.6 0', 'maHong 5.9 8.5'] } },
      dien: ['0.4 muc nhin phai', '3.6 muc nghieng -9 0.75', '3.65 muc mat lo 0.6', '5.7 muc nhin xuong', '6.35 muc nhin ta', '6.4 muc mat vui 1.8'],
      MON: [{ tu: [822, 906], den: [430, 942], a: 1.0 }, { tu: [918, 936], den: [232, 906], a: 1.95 }, { tu: [842, 958], den: [634, 922], a: 2.9 }],
      cho(i, t) { const { tu, den, a } = this.MON[i], u = muot((t - a) / 0.55); return [tron(tu[0], den[0], u), tron(tu[1], den[1], u) - 150 * S(u * PI), u] },
      /** Độ lệch của hai chiếc đũa: đặt xuống thì xiên, đẩy hai cái thì thẳng. */
      lech: (t) => 1 - 0.6 * muot((t - 4.5) / 0.16) - 0.4 * muot((t - 5.0) / 0.16),
      tay(t) { let P = [822, 780]; this.MON.forEach(({ a, tu }, i) => { const c = this.cho(i, t), cao = [-118, -130, -40][i]; if (t > a - 0.4) { const z = muot((t - a + 0.4) / 0.35); P = [tron(P[0], c[0], z), tron(P[1], c[1] + cao, z)] } }); const w = muot((t - 3.75) / 0.5); P = [tron(P[0], 740, w), tron(P[1], 850, w)]; for (const a of [4.5, 5.0]) P[0] -= 60 * xung(t, a - 0.18, a + 0.3); return P },
      sua(the, ta, vai) {
        const p = the.muc, z = len(ta, 0.45, 0.35) * (1 - len(ta, 5.4, 0.35)), P = this.tay(ta); tayToi(vai, the, 'muc', 'P', P, z, { k: 0.6, dai: 56 }); p.rot += tron(0, (P[0] - 430) / 90, z); ngo(vai, the, 'muc', [P[0], P[1] + 60], khoang(ta, 0.6, 3.6, 0.2) + khoang(ta, 4.35, 5.4, 0.15))
        for (const { a } of this.MON) p.q += 0.05 * xung(ta, a + 0.5, a + 0.8)
        // Lùi ra một chút, chắp hai tay ngắm nghía.
        const lui = khoang(ta, 5.5, 8.5, 0.4); p.hien = 1 - 0.07 * lui; p.rot += 4 * S((ta - 5.6) * 2.6) * khoang(ta, 5.7, 8.3, 0.4); for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 7, -19], k: 1.2, dai: 50, tr: 1 }, lui)
      },
      dung(x) {
        const h = x.el(x.truoc, 'g'), nam = tayDe(x, 'muc'), m = x.vai.muc.m, id = '#' + m.tay.P.da.id
        return (ta, the, { hien }) => {
          const v = kep(hien), k = Math.min(1.05, hien); if (v < 0.01) { viet(h, ''); return } const l = this.lech(ta); let s = matBan(v), o = ''
          // Khăn lót và cái khay đựng đồ lúc đầu.
          o += mien(goc([[128, 852, 12], [690, 852, 12], [744, 1000, 12], [74, 1000, 12]]), '#f0e2c4') + mien(goc([[146, 864, 8], [676, 864, 8], [722, 988, 8], [96, 988, 8]]), '#e2795f') + mien(goc([[158, 872, 6], [666, 872, 6], [708, 980, 6], [110, 980, 6]]), '#f0e2c4')
          o += mien(goc([[766, 894, 14], [968, 894, 14], [992, 982, 14], [744, 982, 14]]), GO_DAM) + mien(goc([[778, 902, 10], [956, 902, 10], [976, 970, 10], [760, 970, 10]]), '#a5683a'); s += nhom(512, 900, 0, k, `<g transform="translate(-512 -900)">${o}</g>`)
          const mon = [batKhong, cocNho, () => { const c = this.cho(2, ta)[2]; return `<g transform="rotate(${f(tron(78, 0, c))}) scale(1 .78)">${dua1(-17 * l * c, -13 - 10 * l * c)}${dua1(11 * l * c, 13 + 6 * l * c)}</g>` }]
          for (const i of [1, 0, 2]) { const [X, Y, u] = this.cho(i, ta), t0 = this.MON[i].a + 0.55, b = 1 + 0.07 * rung(ta, t0, 24, 8); s += nhom(X, Y, 0, k * tron(0.84, 1, u) * (2 - b), mon[i](), k * tron(0.84, 1, u) * b) + toe(X, Y - 4, (ta - t0) / 0.28, { n: 6, r: [120, 66, 60][i], d: 34, w: 9, g0: 180, g1: 360 }) }
          // Cánh tay đang với ra trước bàn: vẽ lại cả cánh tay lên trên đồ.
          if (ta > 0.55 && ta < 5.72) s += dam(1, `<g transform="matrix(${m.maTran(DO_CANH.tho(m, the.muc, ta, this.D)).map((q) => q.toFixed(3)).join(' ')})"><use href="${id}" stroke="${GIAY}" stroke-width="${f(12 / m.s)}" stroke-linejoin="round"/><use href="${id}" fill="var(--muc)"/></g>`)
          for (const [i, [a, b]] of [[430, 790], [232, 744], [650, 790], [560, 860]].entries()) s += DO_CANH.sao(a, b, 32 * xung(ta, 5.9 + i * 0.22, 6.7 + i * 0.22) + 24 * xung(ta, 7.2 + i * 0.15, 7.9 + i * 0.15), M.trang); viet(h, s)
        }
      },
    },
  })

  /* ================= 待: khách ngồi yên, trà, bánh, hoa quả lần lượt tới trước mặt, khách cười dần ================= */
  const TIEP = { Y: 838, tra: [604, 858], banh: [748, 852], qua: [896, 860] }
  const chenTra = (day) => E(0, 2, 62, 12, '#dfe8ea') + mien('M-42-62C-42-20-28-4-18-2H18C28-4 42-20 42-62Z', M.trang, 'stroke="#cfd8d6" stroke-width="3"') + vach('M42-50C66-54 62-20 34-22', M.trang, 9) + E(0, -62, 42, 10, '#e8efee') + (day > 0.02 ? E(0, -60, 36 * (0.7 + 0.3 * day), 7.5 * (0.7 + 0.3 * day), '#c08a35') : '')
  const diaBanh = () => E(0, 0, 82, 16, M.trang) + E(0, -3, 64, 10, '#dfe8ea') + mien(goc([[-48, -60, 4], [42, -74, 4], [48, -8, 4], [-48, -4, 4]]), '#f3dcaa') + mien(goc([[-48, -40, 1], [45, -48, 1], [46, -34, 1], [-48, -27, 1]]), M.hong) + mien(outline([[-52, -58, 0.5], [-20, -76], [44, -86, 0.5], [50, -70, 0.6], [34, -58], [18, -66], [0, -52], [-22, -60], [-40, -46]]), M.trang, 'stroke="#eadfca" stroke-width="3"') + cham(4, -88, 15, '#b8402c') + vach('M6-100Q10-112 20-114', M.luc, 5)
  const diaQua = () => E(0, 0, 86, 16, M.trang) + E(0, -3, 68, 10, '#dfe8ea') + [[-42, -18, -16], [38, -20, 16], [-2, -30, 0]].map(([x, y, g]) => `<g transform="translate(${x} ${y}) rotate(${g})">${mien('M-44 14A44 44 0 0 0 44 14L0-54Z', '#e8604c') + vach('M-43 15A44 38 0 0 0 43 15', M.luc, 11) + vach('M-12-8V-2M12-8V-2M0 12V18M-22 10V15M22 10V15', M.muc, 5)}</g>`).join('')
  Object.assign(CANH, {
    待: {
      lon: tinh(4.95), dat: 948, D: 9.6, vai: {
        khach: { ai: 'muctinh', x: 752, y: 846, lon: 4.0 / 4.95, the: { T: 'ep', P: 'ep' }, them: ['aomau luc', 'mieng -34:1.3 0.8 ngang 2.75 cuoi 4.55 cuoito 9.2 0', 'maHong 6.1 9.1'] },
        muc: { ai: 'muctinh', x: 226, the: { T: 'ep' }, them: ['mieng -34:1.3 0.7 cuoi 6.6 cuoito 9.2 0'] },
      },
      dien: ['0.45 muc nhin khach', '0.6 khach nhin muc', '1.4 khach nhin xuong', '2.8 khach nhin muc', '3 khach mat vui 0.7', '4.5 khach mat tron 0.6', '5.2 khach mat vui 0.9', '6.2 khach mat sao 1.1', '7.35 khach nhin muc', '7.4 khach mat vui 1.7', '7.45 khach gat', '6.75 muc nhin khach', '6.8 muc cui P 13 0.5', '8 muc nhin ta', '8 muc mat vui 1.1'],
      am(t) { const r = muot((t - 1.15) / 0.35) * (1 - muot((t - 2.3) / 0.35)), a = muot((t - 0.55) / 0.5) * (1 - muot((t - 2.6) / 0.4)); return { x: tron(430, 470, a), y: tron(700, 610, a), g: 40 * r, k: khoang(t, 0.45, 2.95, 0.25), r } },
      dia(i, t) { const a = [3.05, 4.75][i], [X, Y] = [TIEP.banh, TIEP.qua][i], u = muot((t - a) / 0.55), w = muot((t - a - 0.5) / 0.5); return { x: tron(tron(424, 560, u), X, w), y: tron(tron(912, Y, u), Y, w) - 60 * S(u * PI), k: nay((t - a + 0.2) / 0.3), u, w } },
      tay(t) { const b = this.am(t), a = (b.g * PI) / 180; if (t < 2.85) return [b.x + 0.82 * (-92 * C(a)), b.y + 0.82 * (-92 * S(a))]; const i = t < 4.45 ? 0 : 1, d = this.dia(i, t); return [Math.min(d.x, 640) - 66, d.y - 8] },
      sua(the, ta, vai) {
        const p = the.muc, q = the.khach; for (const [a, b] of [[0.5, 2.9], [2.95, 4.35], [4.6, 6.05]]) { const z = khoang(ta, a, b, 0.22); tayToi(vai, the, 'muc', 'P', this.tay(ta), z, { k: 0.6, dai: 52 }); if (a > 2) p.rot += 6 * z }
        const moi = khoang(ta, 6.2, 8.9, 0.3); p.tay.P = phaTay(p.tay.P, { c: [54 + 2 * S(ta * 3), -44], k: 0.7 }, moi); q.dat = 0; q.q += 0.03 * S(ta * 8) * khoang(ta, 7.4, 9, 0.2); q.dy -= 5 * xung(ta, 6.2, 6.6)
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), h = x.el(x.truoc, 'g'), nam = tayDe(x, 'muc'); x.vai.khach.m.g.after(h); const h2 = x.el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const v = kep(hien), k = Math.min(1.05, hien); if (v < 0.01) { viet(g, ''); viet(h, ''); viet(h2, ''); return }
          viet(g, san(800, v) + nhom(752, 900, 0, k, hop(-160, -330, 160, 0, 40, '#a5432f') + hop(-132, -302, 132, 0, 30, '#c2573d')))
          let s = nhom(732, 960, 0, k, E(0, 6, 262, 16, 'var(--bong)') + vach('M-226-60V0M226-60V0', GO_DAM, 26) + mien(goc([[-232, -152, 12], [232, -152, 12], [262, -66, 12], [-262, -66, 12]]), GO_SANG) + hop(-262, -72, 262, -38, 10, GO))
          const b = this.am(ta), day = len(ta, 1.5, 0.8), chen = nay((ta - 0.4) / 0.35) * v; s += nhom(...TIEP.tra, 0, chen, chenTra(day)) + soiHoi(TIEP.tra[0] - 16, TIEP.tra[0] + 16, TIEP.tra[1] - 80, 62, ta, khoang(ta, 2.2, 9, 0.4), 2, 8); viet(h, s)
          let o = ''; const a = (b.g * PI) / 180, K = 0.82, mx = b.x + K * (132 * C(a) + 56 * S(a)), my = b.y + K * (132 * S(a) - 56 * C(a)), chay = kep((ta - 1.42) / 0.16), het = kep((ta - 2.38) / 0.16)
          if (chay > 0 && het < 1) { const T1 = [TIEP.tra[0], TIEP.tra[1] - 60], P = (u) => [tron(mx, T1[0], 1 - (1 - u) ** 1.7), tron(my, T1[1], u ** 1.5)]; let d = ''; for (let i = 0; i <= 8; i++) d += `${i ? 'L' : 'M'}${P(tron(het, chay, i / 8)).map(f).join(' ')}`; o += vach(d, '#c08a35', 13) }
          for (const i of [1, 0]) { const d = this.dia(i, ta); o += nhom(d.x, d.y, 0, d.k * v, i ? diaQua() : diaBanh()) } o += nhom(b.x, b.y, b.g, b.k * K, CANH.注.veBinh())
          const tz = khoang(ta, 0.6, 2.85, 0.1) + khoang(ta, 3.05, 4.3, 0.1) + khoang(ta, 4.7, 6, 0.1); if (tz > 0.3) o += nam(ta, the, this.tay(ta), 40 * tz * v, this.D); viet(h2, o)
        }
      },
    },
  })
}
