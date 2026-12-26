/* 20 (phần đầu). HƯỚNG VÀ VỊ TRÍ: 东西南北方上下左右前后里外.
   Dùng chung được: NHAN_VAT.laban (la bàn có mắt, bốn phần Bắc Đông Nam Tây), DO_CANH.laban(m, kim, dai) quay kim la bàn tới góc kim (0 là bắc, 90 là đông), phần được chỉ tự sáng lên;
   NHAN_VAT.bancao (cái bàn cao, gầm rộng), hopkinh (cái hộp trong suốt); DO_THEM.mulen (mũ len), kinhnam (kính râm);
   DO_CANH.quayNguoi(m, goc) xoay mặt mực: 0 nhìn ta, 90 sang phải, 180 quay lưng, -90 sang trái.
   Mỗi cặp chữ đối nhau dùng chung một hàm dựng cảnh, chỉ khác tham số. */
{
  const { goc, sao, theo } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, khuat, datChan } = DO_CANH.tien, { muiTen } = DO_CANH
  const DONG = '#dda033', DONG_DAM = '#b27a22', NUOC = M.lam, NUOC_DAM = '#477ba3', CAT = '#e6c27a', CAT_DAM = '#cda25a', DAT = '#d3c5a6'
  /** Đường tròn viết bằng cung C, để dùng làm viền thân. */
  const tronC = (r, y) => { const k = r * 0.5523, c = (v) => f(y + v); return `M0 ${c(-r)}C${f(k)} ${c(-r)} ${r} ${c(-k)} ${r} ${c(0)}C${r} ${c(k)} ${f(k)} ${c(r)} 0 ${c(r)}C${f(-k)} ${c(r)} ${-r} ${c(k)} ${-r} ${c(0)}C${-r} ${c(-k)} ${f(-k)} ${c(-r)} 0 ${c(-r)}Z` }
  const dai1 = (y, h) => `<g opacity="${f(kep(h) * 100) / 100}">${hop(-20, y, 1044, 1050, 0, DAT)}</g>`

  /* ================= La bàn ================= */
  const R0 = 90, mui = (g, m, them = '') => `<path d="M0 0L${f(-R0 * S(PI / 4))} ${f(-R0 * C(PI / 4))}A${R0} ${R0} 0 0 1 ${f(R0 * S(PI / 4))} ${f(-R0 * C(PI / 4))}Z" fill="${m}" transform="translate(0 -100) rotate(${g})" ${them}/>`
  const HUONG = [['Bắc', 0], ['Đông', 90], ['Nam', 180], ['Tây', 270]], RC = [70, 66]
  Object.assign(NHAN_VAT, {
    laban: vat('La bàn', 200, 200, tronC(100, -100), { x: 38, y: -138, to: 1.9 }, () => [
      { lop: 'than', thu: 0, goc: [0, -100], ve: cham(0, -100, 94, DONG_DAM) + HUONG.map(([, g], i) => mui(g, i % 2 ? '#f3e4c2' : M.trang)).join('') + HUONG.map(([, g]) => mui(g, '#f9cf52', 'class="sang" opacity="0"')).join('') },
      { lop: 'than', thu: 1, goc: [0, -100], ve: HUONG.map(([c, g], i) => { const a = (g * PI) / 180; return `<g class="ten" data-x="${f(S(a) * RC[i % 2])}" data-y="${f(-100 - C(a) * RC[i % 2])}"><text x="0" y="5.300" text-anchor="middle" font-size="15.500" font-weight="700" fill="${M.muc}" style="font-family:'Be Vietnam Pro',sans-serif">${c}</text></g>` }).join('') },
      { lop: 'than', thu: 2, goc: [0, -100], ve: `<g class="kim"><path fill="${M.son}" stroke="${M.trang}" stroke-width="3" stroke-linejoin="round" paint-order="stroke"/></g>` + cham(0, -100, 9, DONG) + cham(0, -100, 3.6, DONG_DAM), song: (g) => { if (!g.kim) { g.kim = 1; if (!g.querySelector('.kim path').getAttribute('d')) DO_CANH.laban({ g: g.closest('.m') }, 0) } } },
    ], { mau: { mau: DONG }, mauMat: M.muc }),
  })
  /** Quay kim tới góc g (độ, 0 là bắc, 90 là đông). Phần dưới kim sáng lên theo khoảng cách góc. dai: chiều dài kim. */
  DO_CANH.laban = (m, g, dai = 43, bat = 1) => {
    const q = (m.phanLaBan ??= { kim: m.g.querySelector('.kim'), sang: [...m.g.querySelectorAll('.sang')], ten: [...m.g.querySelectorAll('.ten')] })
    q.kim.setAttribute('transform', `translate(0 -100) rotate(${f(g)})`); if (q.dai !== dai) { q.dai = dai; q.kim.firstChild.setAttribute('d', goc([[-5, 10, 4], [-4.5, -dai + 19, 1], [-14.5, -dai + 19.5, 3], [0, -dai, 3], [14.5, -dai + 19.5, 3], [4.5, -dai + 19, 1], [5, 10, 4]])) }
    HUONG.forEach(([, h], i) => { const d = Math.abs((((g - h + 180) % 360) + 360) % 360 - 180), u = muot((47 - d) / 9) * bat, t = q.ten[i]; q.sang[i].setAttribute('opacity', f(u * 100) / 100); t.setAttribute('transform', `translate(${t.dataset.x} ${t.dataset.y}) scale(${(1 + 0.12 * u).toFixed(3)})`) })
  }
  /** Kim lắc qua lắc lại rồi mới đứng ở góc d, bắt đầu từ giây t0. */
  const kimLac = (ta, d, t0 = 0.6, a = 125) => { const u = Math.max(0, ta - t0); return d + a * Math.exp(-u * 2.7) * C(u * 8.5) }

  /** Xoay mặt mực quanh thân: mắt trượt theo mặt trụ, sang tới mép thì khuất. */
  DO_CANH.quayNguoi = (m, a) => {
    const { x, y, to } = m.m, R = 27, ph = Math.asin(x / R)
    ;[-1, 1].forEach((s, i) => { const g = (a * PI) / 180 + s * ph, k = C(g), e = m.mat[i].parentNode; e.style.display = k > 0.1 ? '' : 'none'; if (k > 0.1) e.setAttribute('transform', `translate(${f(R * S(g))} ${f(y - (s > 0 ? 0.6 : 0))}) scale(${(to * Math.min(1, k * 1.2)).toFixed(3)} ${to})`) })
  }
  const { quayNguoi } = DO_CANH

  /* ---------- Đồ mặc thêm ---------- */
  Object.assign(DO_THEM, {
    /** Mũ len xanh có chỏm bông. */
    mulen: () => [{ lop: 'than', thu: 1, goc: [0, -100], ve: mien(outline([[-31, -91, 0.5], [-29, -108, 1], [-14, -126, 1], [0, -130, 1], [14, -126, 1], [29, -108, 1], [31, -91, 0.5], [0, -87, 1]]), '#3f7fa6') + mien(goc([[-35, -100, 5], [35, -101, 5], [35.5, -86, 5], [-35, -85, 5]]), M.trang) + vach('M-22-96V-90M-11-96V-90M0-96V-90M11-96V-90M22-96V-90', '#d8d2c2', 2.4) }, { lop: 'than', thu: 1, goc: [0, -128], lac: 1.4, ve: cham(0, -134, 9.5, M.trang) }],
    /** Sống lưng: vài nét mờ, chỉ thấy khi mực quay lưng. */
    songlung: () => [{ lop: 'than', thu: 0, goc: [0, -70], ve: vach('M0-113Q1.500-98 0-86', '#4a443a', 2.2) + vach('M-9-34Q-10-27-8-20M0-33V-19M9-34Q10-27 8-20', '#4a443a', 2) }],
    /** Kính râm. truot(t): 0 đeo ngay mắt, 1 đẩy lên trán. */
    kinhnam: () => [{ lop: 'mat', theo: 1, thu: 1, goc: [0, -52], ve: `<g class="kr">${doi(() => mien(outline([[3, -61, 0.6], [15, -62.5, 1], [27, -60, 0.6], [26, -50, 1], [17, -43, 1], [6, -47, 1]]), '#3a4f63', `stroke="${M.trang}" stroke-width="2.600" stroke-linejoin="round"`))}${vach('M-4-59Q0-61.500 4-59', M.trang, 3)}${vach('M-19-57L-14-52M9-57L14-52', '#8fb0c4', 2.6)}</g>` }],
  })

  /* ================= 东 西 南 北: một la bàn, bốn hướng ================= */
  const LB = 2.62, YB = 774, laBan = { x: 512, y: YB }
  /** Khung chung: la bàn đứng yên giữa khung, kim lắc tới hướng d. */
  const bonHuong = (d, o) => ({
    lon: LB, D: 8.4, ...o, vai: { laban: laBan, ...o.vai },
    dien: ['1.45 laban nhin ' + o.nhinVe, ...o.dien],
    sua(the, ta, vai) { nin(vai.laban.m, the.laban, ta, this.D); the.laban.dat = 0; the.laban.gx *= 0.75; the.laban.gy *= 0.75; o.sua?.call(this, the, ta, vai) },
    dung(x) { const v = o.dung?.call(this, x); return (ta, the, h) => { DO_CANH.laban(x.vai.laban.m, kimLac(ta, d) + (o.kim?.(ta) ?? 0)); v?.(ta, the, h) } },
  })
  /** Một vũng biển nhỏ ở hướng đông hoặc tây: mặt trời mọc lên từ đó hoặc lặn xuống đó. s = 1 là đông, -1 là tây. */
  const XT = 356, YN = 598, matNuocTroi = (x, t) => YN + 4 * S(x * 0.045 + t * 1.7)
  const vungBien = (s, cao, mau, tia) => ({
    sua(the, ta, vai) { const p = the.troi, m = vai.troi.m; m.x = 512 + s * XT; m.y = cao(ta) + 75; nin(m, p, ta, this.D, 0); p.dat = 0; p.hien = ta < 0.35 ? 0 : 1 - muot((ta - this.D + 0.42) / 0.3) },
    dung(x) {
      const X = 512 + s * XT, W = 120, be = x.el(x.sau, 'path', { fill: NUOC }), day2 = x.el(x.sau, 'path', { fill: NUOC_DAM }), soi = x.el(x.sau, 'g'), m = x.vai.troi.m, c = khuat(x, ['troi'], ''); m.gVien.style.display = 'none'
      if (tia) m.mon[0].g.querySelectorAll('path').forEach((e) => { e.setAttribute('fill', tia); e.setAttribute('stroke', tia) }); if (mau) m.g.style.setProperty('--muc', mau)
      return (ta, the, { hien }) => {
        const h = kep(hien, 0, 1.08), L = Array.from({ length: 13 }, (_, i) => [X - W + (i * W) / 6, matNuocTroi(i * 20, ta)]), day = L.map(([a, b]) => `${f(a)} ${f(b)}`).join('L')
        be.setAttribute('d', `M${day}C${X + W - 20} ${YN + 36} ${X + 66} ${YN + 66} ${X} ${YN + 66}C${X - 66} ${YN + 66} ${X - W + 20} ${YN + 36} ${f(L[0][0])} ${f(L[0][1])}Z`); day2.setAttribute('d', `M${X - 88} ${YN + 38}Q${X} ${YN + 58} ${X + 88} ${YN + 38}C${X + 56} ${YN + 62} ${X + 30} ${YN + 66} ${X} ${YN + 66}C${X - 30} ${YN + 66} ${X - 56} ${YN + 62} ${X - 88} ${YN + 38}Z`)
        for (const e of [be, day2]) e.setAttribute('transform', `translate(${X} ${YN + 30}) scale(${f(h * 100) / 100}) translate(${-X} ${-YN - 30})`)
        c.setAttribute('d', `M${X - 160} 0V${f(L[0][1])}L${day}L${X + 160} ${f(L[12][1])}V0Z`)
        // Ánh mặt trời loang trên mặt nước, dài ngắn theo mặt trời gần hay xa mặt nước.
        const g = h * kep((YN + 60 - cao(ta)) / 70) * (ta > 0.7 ? 1 : 0); soi.innerHTML = [0, 1, 2].map((i) => vach(`M${f(X - (44 - i * 15) * g + S(ta * 2 + i * 2) * 5)} ${YN + 17 + i * 14}H${f(X + (44 - i * 15) * g + S(ta * 2 + i * 2) * 5)}`, tia ?? '#f7d47c', 6)).join(''); soi.style.opacity = f(kep(g * 1.4) * 100) / 100
      }
    },
  })
  const troiMoc = (t) => 735 - 232 * nay((t - 0.6) / 0.75)
  const troiLan = (t) => 478 + 62 * len(t, 0.75, 0.8) + 45 * len(t, 1.7, 2.4) + 145 * len(t, 4.35, 0.7) - 164 * (t > 5.3 ? nay((t - 5.3) / 0.4) : 0) + 187 * len(t, 6.75, 1)

  /* ================= 上 下: một cái bàn ================= */
  Object.assign(NHAN_VAT, {
    bancao: vat('Cái bàn cao', 156, 110, goc([[-78, -110, 5], [77, -110.5, 5], [78, -97, 4], [68, -96, 2], [66, 0, 4], [54, 0, 4], [53, -76, 4], [-53, -77, 4], [-55, 0, 4], [-66, 0, 4], [-68, -96, 2], [-78, -97, 4]]), { x: 15, y: -90, to: 1.5 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -104], ve: mien('M-90-120H90V-99.500L-90-98.500Z', '#c98d56') }, { lop: 'ao', thu: 1, goc: [0, -97], ve: mien('M-70-99H70V-95.500L-70-94.500Z', '#8a5029') },
    ], { mau: { mau: M.de } }),
  })
  const LM = 3.6, YM = 884, YT = YM - 109 * LM, XM0 = 153, XM = 432, XMT = 652
  /** Khung chung: bàn giữa khung, mực đứng cạnh bên trái. Mũi tên cùng một chỗ đứng cạnh mực, 上 chỉ lên, 下 chỉ xuống. */
  const caiBan = (o) => ({
    lon: LM, dat: YM, D: 8.2, vai: o.huong < 0 ? { ban: { ai: 'bancao', x: 512 }, muc: { ai: 'mucngam', x: XM0, lon: 0.68 } } : { muc: { ai: 'mucngam', x: XM0, lon: 0.68 }, ban: { ai: 'bancao', x: 512 } }, dien: o.dien,
    sua(the, ta, vai) { nin(vai.ban.m, the.ban, ta, this.D, 0.3); the.ban.gy *= the.ban.gy < 0 ? 0.2 : 0.6; the.ban.dat = 0; o.sua.call(this, the, ta, vai) },
    dung(x) { const b = x.el(x.sau, 'ellipse', { class: 'dat', cx: 512, cy: YM + 2, rx: 268, ry: 24 }), g = x.el(x.truoc, 'g'); return (ta, the, { hien }) => { b.style.opacity = f(kep(hien) * 100) / 100; const k = nay((ta - 1.2) / 0.35) * kep(hien), nh = 16 * Math.max(0, S((ta - 1.5) * 5.2)) * Math.max(khoang(ta, 1.5, 3.9, 0.1), khoang(ta, 5.13, 7.4, 0.1)); g.innerHTML = muiTen(XMT, o.yTen + o.huong * nh, 90 * o.huong, 188, 0.85 * k) } },
  })

  /* ================= 左 右: một con mực quay lưng, s = -1 là trái, 1 là phải ================= */
  const traiPhai = (s) => {
    const K = s < 0 ? 'T' : 'P', X = (t) => 512 + s * 104 * (0.5 * len(t, 2.75, 0.62) + 0.5 * len(t, 3.5, 0.62)), xoay = (t) => s * (180 * len(t, 0.75, 0.5) + 158 * len(t, 5.05, 0.5))
    return {
      lon: 5.2, dat: 912, D: 8.2, vai: { muc: { x: 512, them: ['songlung'] } }, dien: ['5.75 muc mat vui 1.1', '6.95 muc nhun 0.9'],
      sua(the, ta, vai) {
        const p = the.muc, di = Math.max(khoang(ta, 2.75, 3.37, 0.12), khoang(ta, 3.5, 4.12, 0.12)); datChan(vai, the, 'muc', X(ta), 912, X(ta) - 512, di, 40)
        p.q += 0.05 * xung(ta, 0.68, 0.95) - 0.07 * xung(ta, 0.9, 1.3) + 0.06 * rung(ta, 1.28, 18, 6) + 0.05 * rung(ta, 5.5, 18, 6)
        const u = nay((ta - 1.15) / 0.4) * (1 - muot((ta - 7.35) / 0.4)), v = S((ta - 1.6) * 7) * khoang(ta, 1.6, 2.6, 0.2) + S((ta - 5.8) * 9) * khoang(ta, 5.8, 7.2, 0.2)
        p.tay[K] = { ...phaTay(p.tay[K], { c: [s * (48 + 5 * v), -97 - 1.5 * Math.abs(v)], k: 0.85, dai: 66 }, u), nghi: u < 0.5 ? undefined : false }; p.rot += s * 3 * u
      },
      dung(x) {
        const d = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), m = x.vai.muc.m; m.mon[0].sang = (t) => kep(-C((xoay(t) * PI) / 180) * 2 - 0.8)
        return (ta, the, { hien }) => { quayNguoi(m, xoay(ta)); d.innerHTML = dai1(880, hien); const nh = 16 * Math.max(0, S((ta - 1.55) * 5.2)) * Math.max(khoang(ta, 1.55, 2.75, 0.1), khoang(ta, 5.2, 7.2, 0.1)); g.innerHTML = muiTen(X(ta) + s * (226 + nh), 276, s < 0 ? 180 : 0, 236, nay((ta - 1.3) / 0.35) * kep(hien)) }
      },
    }
  }

  /* ================= 前 后: một ngôi nhà đỏ ================= */
  const LN = 2.05, YNH = 880, XN0 = 130
  /** Khung chung: nhà giữa sân, mực đứng bên trái. 前: mực bước ra trước nhà. 后: mực vòng ra sau nhà. truoc: mực vẽ trước nhà hay sau nhà. */
  const nhaDo = (truoc, o) => {
    const muc = { ai: 'mucngam', x: XN0, lon: 1.14 }, nha = { ai: 'ngoinha', x: 512 }
    return {
      lon: LN, dat: YNH, D: 8.4, vai: truoc ? { nha, muc } : { muc, nha }, dien: o.dien,
      sua(the, ta, vai) { nin(vai.nha.m, the.nha, ta, this.D, 0); the.nha.dat = 0; o.sua.call(this, the, ta, vai) },
      dung(x) { const s = x.el(x.sau, 'g'), v = o.dung?.call(this, x); return (ta, the, h) => { const { hien } = h; v?.(ta, the, h); s.innerHTML = dai1(846, hien) + `<g opacity="${f(kep(hien) * 100) / 100}">${E(512, YNH + 3, 268, 17, '#c2b08a')}</g>` } },
    }
  }

  /* ================= 里 外: một cái hộp trong suốt ================= */
  const KINH = '#bfe0e6', KINH_DAM = '#86b3bf', LH = 3.4, YH = 868, XH = 650, XH0 = 188, YTR = YH - 7 * LH, MIENG = [[-75, -114], [75, -114.5], [63, -130], [-63, -130]]
  Object.assign(NHAN_VAT, {
    /** Mặt trước của hộp không nằm ở đây (nó phải phủ lên người ở trong), xem DO_CANH.matHop. */
    hopkinh: vat('Cái hộp trong suốt', 150, 130, goc([[-75, -114, 4], [-63, -130, 4], [63, -130, 4], [75, -114.5, 4], [75, 0, 7], [-75, 0, 7]]), { x: 16, y: -97, to: 1.85 }, () => [
      { lop: 'ao', thu: 0, goc: [0, -60], ve: mien('M-63-130V-16H63V-130Z', '#ffffff', 'opacity="0.28"') + mien('M-80 4L-63-16H63L80 4Z', '#8fbac6', 'opacity="0.55"') + vach('M-63-130V-16H63V-130M-63-16L-75 0M63-16L75 0', KINH_DAM, 1.8, 'opacity="0.7"') },
      { lop: 'than', thu: 0, goc: [0, -122], ve: vach('M-75-114L-63-130H63L75-114.500', KINH_DAM, 2.8) },
    ], { mau: { mau: KINH }, mauMat: M.muc }),
  })
  /** Mặt kính trước của hopkinh, vẽ ở lớp trên cùng để phủ nhẹ lên người ở trong. */
  DO_CANH.matHop = () => `<path d="${goc([[-75, -114, 4], [75, -114.5, 4], [75, 0, 7], [-75, 0, 7]])}" fill="#d9eef2" fill-opacity="0.1" stroke="${KINH_DAM}" stroke-width="3"/>` + mien('M-66-104H-48L-66-70Z', '#ffffff', 'opacity="0.75"') + mien('M-38-104H-31L-66-38V-51Z', '#ffffff', 'opacity="0.6"') + vach('M68-30V-9H46', '#ffffff', 2.4, 'opacity="0.8"')
  /** Khung chung: hộp ở cùng một chỗ, chỗ đứng trong hộp và chỗ đứng ngoài hộp giống hệt nhau. bay(t): 0 là ở ngoài, 1 là ở trong. */
  const hopTrong = (o) => ({
    lon: LH, dat: YH, D: 8.4, vai: { hop: { ai: 'hopkinh', x: XH }, muc: { ai: 'mucngam', x: XH0, lon: 0.711 } }, dien: o.dien,
    sua(the, ta, vai) {
      const p = the.muc, m = vai.muc.m, u = o.bay(ta), b = 4 * u * (1 - u); nin(vai.hop.m, the.hop, ta, this.D, 0); the.hop.dat = 0.6; the.hop.gx *= 0.7; the.hop.gy *= 0.6
      m.x = tron(XH0, XH, u); m.y = tron(YH, YTR, u) - 455 * b; p.bong = kep(b * 1.5); p.dat = u > 0 ? 0 : 1; o.sua.call(this, the, ta, vai)
    },
    dung(x) {
      const n = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), h = x.vai.hop.m; h.gVien.style.display = 'none'; g.innerHTML = `<g>${DO_CANH.matHop()}</g>`; const kinh = g.firstChild
      const v = o.dung?.(x, h)
      return (ta, the, { hien }) => { const k = kep(hien); h.than.style.opacity = f((1 - 0.62 * k) * 100) / 100; theo(g, h, the.hop, ta, this.D); kinh.style.opacity = f(k * 100) / 100; v?.(ta, the, k, n) }
    },
  })

  Object.assign(CANH, {
    东: bonHuong(90, {
      vai: { troi: { ai: 'mattroi', x: 868, y: 580, lon: 0.573, rieng: 1 } }, nhinVe: 'troi',
      // Mặt trời còn ngái ngủ lúc vừa ló, rồi mở mắt chào la bàn.
      dien: ['0.3 troi mat ngu 1.35', '1.7 troi chop', '2 troi nhin laban', '2.35 laban mat vui 1.1', '2.5 troi mat vui 1.1', '3.9 troi nhin ta', '4.3 laban nhin ta', '4.9 troi mat vui 1.2', '5.6 laban nhin troi', '6 laban nhun 0.8', '6.9 laban nhin ta'],
      ...(() => { const v = vungBien(1, troiMoc); return { ...v, sua(the, ta, vai) { v.sua.call(this, the, ta, vai); the.troi.rot += 7 * S((ta - 4.9) * 7) * khoang(ta, 4.9, 6.1, 0.2) } } })(),
    }),
    北: bonHuong(0, {
      vai: { muc: { ai: 'mucngam', x: 512, y: 256, lon: 0.64, them: ['mulen'] } }, nhinVe: 'len',
      dien: ['1.1 muc vay P 4', '1.7 muc mat vui 1', '3.7 muc nhin xuong', '4.05 laban mat vui 0.9', '4.6 muc nhin ta', '4.75 muc mat ngu 0.75', '5.7 muc vay P 3', '6 muc mat vui 1', '5.4 laban nhin ta', '6.9 laban nhin len'],
      sua(the, ta) { const p = the.muc, r = khoang(ta, 4.7, 5.5, 0.12); p.dat = 0; p.dx += 1.1 * S(ta * 48) * r; p.q += 0.07 * r; for (const [t, s] of [['T', -1], ['P', 1]]) if (r > 0) p.tay[t] = { ...phaTay(p.tay[t], { c: [s * 9, -36 - s * 4], k: 1.2, dai: 50, tr: 1 }, r), nghi: false } },
      dung(x) {
        const g = x.el(x.truoc, 'g'), t = x.el(x.sau, 'g'), bong = Array.from({ length: 14 }, (_, i) => el(t, 'circle', { r: 7 + (i % 3) * 2.5, fill: M.trang }))
        // Lớp tuyết ôm theo vành la bàn, mép dưới chảy thành mấy múi.
        const P = (a, r) => [512 + S((a * PI) / 180) * r, 512 - C((a * PI) / 180) * r, 1], tr = [-40, -30, -18, -6, 6, 18, 30, 40].map((a, i) => P(a, 262 + [-6, 12, 19, 17, 18, 20, 12, -6][i])), d = [36, 30, 23, 16, 9, 2, -6, -13, -20, -27, -34].map((a, i) => P(a, 262 - [22, 8, 27, 10, 24, 8, 30, 10, 26, 9, 22][i])); g.innerHTML = mien(outline([...tr, ...d]), M.trang)
        return (ta, the, { hien }) => {
          const h = kep(hien, 0, 1.06); g.setAttribute('transform', `translate(512 262) scale(${f(h * 100) / 100}) translate(-512 -262)`); g.style.opacity = hien > 0.02 ? 1 : 0
          bong.forEach((e, i) => { const u = (((ta / 3.4 + i * 0.382) % 1) + 1) % 1, ben = i % 2 ? 1 : -1, X = 512 + ben * (120 + ((i * 97) % 300)) + S(ta * 1.4 + i * 2) * 14; e.setAttribute('cx', f(X)); e.setAttribute('cy', f(36 + 330 * u)); e.style.opacity = f(kep(u / 0.12) * kep((1 - u) / 0.3) * kep(hien) * 100) / 100 })
        }
      },
    }),
    西: bonHuong(270, {
      vai: { troi: { ai: 'mattroi', x: 156, y: 580, lon: 0.573, rieng: 1 } }, nhinVe: 'troi',
      // Mặt trời díp mắt lặn dần, ló lên nhìn ta một cái chào rồi mới lặn hẳn.
      dien: ['0.6 troi nhin ta', '1.5 troi mat ngu 3.7', '2.6 laban mat vui 0.9', '4.2 laban nhin troi', '5.35 troi mat tron 0.35', '5.45 laban mat tron 0.45', '5.75 troi mat vui 0.8', '6 laban mat vui 0.9', '6.55 troi mat ngu 1.6', '7.3 laban nhin ta'],
      ...vungBien(-1, troiLan, '#e8622c', '#f0a04b'),
    }),
    南: bonHuong(180, {
      vai: { dua: { ai: 'caydua', x: 690, y: 978, lon: 0.55 }, muc: { ai: 'mucngam', x: 486, y: 978, lon: 0.64, them: ['kinhnam'] } }, nhinVe: 'xuong',
      dien: ['1.1 muc vay T 4', '1.9 laban mat vui 0.9', '3.2 dua nhin muc', '3.7 muc nhin len', '4.35 muc nhin ta', '4.4 muc mat vui 1', '4.5 laban mat vui 0.9', '5.9 muc vay T 3', '6.2 dua nhin ta', '6.3 dua mat vui 0.9', '6.9 laban nhin ta'],
      sua(the, ta, vai) { nin(vai.dua.m, the.dua, ta, this.D, 0.3); the.muc.dat = the.dua.dat = 0; the.muc.rot += 4 * S((ta - 4.4) * 8) * khoang(ta, 4.4, 5.4, 0.15) },
      dung(x) {
        // Đẩy kính lên trán, nháy mắt cười, rồi kính tụt về chỗ cũ.
        const c = x.el(x.sau, 'g'), kr = x.vai.muc.m.mon.find((q) => q.lop === 'mat'); kr.dong = (t) => `translate(0 ${f(-22 * (nay((t - 3.9) / 0.35) - nay((t - 5.45) / 0.3)))})`
        return (ta, the, { hien }) => { const h = kep(hien, 0, 1.06); c.innerHTML = `<g transform="translate(570 985) scale(${f(h * 100) / 100} ${f(kep(hien) * 100) / 100})">${mien('M-232 8C-200-16-120-20-40-17C60-24 160-18 226 8C150 17-150 17-232 8Z', CAT)}${vach('M-120-1H-84M60 1H104M176-1H190', CAT_DAM, 5)}</g>` }
      },
    }),
    方: {
      lon: 4.2, D: 9.8, vai: { laban: { x: 512, y: 512 + 420 }, muc: { ai: 'mucngam', x: 512, y: 512 + 104, lon: 0.44 } },
      dien: ['2.5 muc nhun 0.8', '1.3 laban nhin len', '2.55 laban nhin phai', '3.95 laban nhin xuong', '4.4 muc mat vui 0.8', '5.35 laban nhin trai', '6.9 laban nhin ta', '7.75 laban mat vui 1.3', '7.7 muc mat ngu 1.1', '8.9 muc mat vui 0.8'],
      kim: (t) => (t < 2.4 ? kimLac(t, 0, 0.55) : 90 * (nay((t - 2.45) / 0.45) + nay((t - 3.85) / 0.45) + nay((t - 5.25) / 0.45)) + 810 * len(t, 6.6, 1.15)),
      // Mực xoay theo kim: bắc thì quay lưng, đông nhìn phải, nam nhìn ta, tây nhìn trái. Cuối cùng kim quay tít, mực quay theo tới chóng mặt.
      mat(t) { const a = t < 2.4 ? 180 * len(t, 0.6, 0.5) : 180 - 90 * (len(t, 2.55, 0.4) + len(t, 3.95, 0.4) + len(t, 5.35, 0.4)) - 990 * len(t, 6.65, 1.2), b = ((((a + 180) % 360) + 360) % 360) - 180, g = Math.abs(b); return Math.sign(b) * (g < 90 ? (g * 68) / 90 : 68 + ((g - 90) * 112) / 90) },
      sua(the, ta, vai) {
        const p = the.muc; nin(vai.laban.m, the.laban, ta, this.D, 0); the.laban.dat = p.dat = 0; the.laban.gx *= 0.8; the.laban.gy *= 0.8; p.nhinRot = 0; p.gx = p.gy = 0
        for (const t of [0.65, 2.5, 3.9, 5.3]) { const n = xung(ta, t, t + 0.42); p.dy -= 13 * n; p.bong += n; p.q += 0.1 * rung(ta, t + 0.42, 18, 7) }
        const d = khoang(ta, 2.75, 3.95, 0.25), t = khoang(ta, 5.5, 6.65, 0.25), b = khoang(ta, 1.05, 2.5, 0.25); p.rot += 5 * d - 5 * t + 9 * S((ta - 7.7) * 7) * khoang(ta, 7.7, 9, 0.25); p.dx += 5 * S((ta - 7.7) * 7 - 0.6) * khoang(ta, 7.7, 9, 0.25)
        if (d > 0) p.tay.P = phaTay(p.tay.P, THE_TAY.chitay(1), d); if (t > 0) p.tay.T = phaTay(p.tay.T, THE_TAY.chitay(-1), t); if (b > 0) p.tay.P = phaTay(p.tay.P, { c: [44, -98], k: 0.85, dai: 62 }, b)
        const q = khoang(ta, 6.75, 7.8, 0.2); if (q > 0) for (const [k, s] of [['T', -1], ['P', 1]]) p.tay[k] = phaTay(p.tay[k], { c: [s * 58, -52], k: 0.5, dai: 50 }, q)
      },
      dung(x) {
        const m = x.vai.muc.m, l = x.vai.laban.m; l.mat.forEach((e, i) => e.parentNode.setAttribute('transform', `translate(${i ? 40 : -40} -149) scale(1.35)`))
        return (ta) => { const k = this.kim(ta); DO_CANH.laban(l, k, 45 + 6 * Math.abs(C((k * PI) / 180))); quayNguoi(m, this.mat(ta)) }
      },
    },
    上: caiBan({
      huong: -1, yTen: 352,
      dien: ['0.45 muc nhin len', '1.25 ban mat tron 0.45', '1.55 ban nhin len', '1.5 muc nhin ta', '1.7 muc vay T 4', '2.2 muc mat vui 1.1', '3.4 ban mat vui 0.9', '4.4 muc nhin xuong', '4.9 ban nhin len', '5.2 muc nhin ta', '5.9 muc mat vui 1.2', '6.6 ban nhin ta'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, u = kep((ta - 0.72) / 0.5); m.x = tron(XM0, XM, u); m.y = tron(YM, YT, u) - 470 * u * (1 - u) * 1.3; p.dat = u > 0 ? 0 : 1; p.bong = xung(ta, 0.72, 1.22)
        const n = [5.35, 5.8].map((t) => xung(ta, t, t + 0.42)), nh = n[0] + n[1]; m.y -= 46 * nh; p.bong += nh; p.q += 0.2 * xung(ta, 0.42, 0.76) - 0.1 * xung(ta, 0.72, 1.1) + 0.16 * rung(ta, 1.22, 17, 6) + 0.1 * rung(ta, 5.77, 17, 7) + 0.12 * rung(ta, 6.22, 17, 6); the.ban.q += 0.05 * rung(ta, 1.22, 20, 6) + 0.03 * rung(ta, 5.77, 20, 7) + 0.03 * rung(ta, 6.22, 20, 7)
        if (nh > 0) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], { c: [s * 50, -84], k: 0.9, dai: 56 }, kep(nh * 1.6))
      },
    }),
    下: caiBan({
      huong: 1, yTen: 748,
      dien: ['0.4 muc nhin phai', '1.3 ban nhin xuong', '1.55 muc nhin ta', '1.7 muc vay T 4', '2.2 muc mat vui 1.1', '4.32 muc mat tron 0.5', '4.34 ban mat tron 0.55', '4.85 muc mat ngu 0.8', '4.95 ban nhin xuong', '5.75 ban mat vui 1', '5.75 muc mat vui 1.1', '6.95 ban nhin ta'],
      sua(the, ta, vai) {
        // Thụp xuống, lách vào gầm bàn rồi ngồi bệt. Lát sau bật dậy, cụng đầu một cái làm cái bàn nảy lên.
        const p = the.muc, u = len(ta, 0.62, 0.62), cui = len(ta, 0.38, 0.22), dem = xung(ta, 4.12, 4.52); datChan(vai, the, 'muc', tron(XM0, XM, u), YM, (XM - XM0) * u, khoang(ta, 0.62, 1.24, 0.1), 40)
        p.q += 0.27 * cui - 0.13 * len(ta, 1.24, 0.25) + 0.05 * rung(ta, 1.3, 18, 6) + 0.09 * xung(ta, 3.85, 4.12) - 0.13 * xung(ta, 4.1, 4.34) + 0.16 * rung(ta, 4.4, 16, 5); p.dy -= 17 * dem
        const ng = len(ta, 1.2, 0.3); if (ng > 0) p.chan = (i, c) => [c[0] * (1 + 0.38 * ng), c[1] - 2 * ng]
        the.ban.dy -= 6 * xung(ta, 4.27, 4.62); the.ban.q += 0.05 * rung(ta, 4.62, 22, 6)
        const xoa = khoang(ta, 4.7, 5.7, 0.2); if (xoa > 0) p.tay.T = { ...phaTay(p.tay.T, { c: [-19 + 5 * S(ta * 13), -112], k: 1.1, dai: 88, tr: 1 }, xoa), nghi: false }
      },
    }),
    左: traiPhai(-1),
    右: traiPhai(1),
    前: nhaDo(1, {
      dien: ['0.5 nha nhin trai', '1.2 nha nhin xuong', '1.5 muc nhin ta', '1.6 muc vay T 4', '2.1 muc mat vui 1.1', '3.1 nha nhin trai', '4.05 nha nhin ta', '4.3 nha mat vui 1.1', '4.9 muc nhin phai', '5.2 nha nhin muc', '5.45 muc mat vui 0.9', '6 muc nhin ta', '6 nha nhin ta', '6.1 muc vay T 3', '6.4 muc mat vui 0.9'],
      sua(the, ta, vai) {
        // Đi ra phía người xem nên to dần. Nhà bị che mất một mắt, nghiêng hẳn người ra để được nhìn thấy.
        const p = the.muc, u = len(ta, 0.55, 0.9), n = nay((ta - 3.6) / 0.5) * (1 - muot((ta - 7.4) / 0.4)); datChan(vai, the, 'muc', tron(XN0, 398, u), tron(YNH, 966, u), 268 * u, khoang(ta, 0.55, 1.45, 0.12), 34); p.hien = tron(1, 2.12, u); p.q += 0.05 * rung(ta, 1.45, 18, 6)
        the.nha.rot += 9.5 * n; the.nha.dy -= 115 * S((9.5 * PI) / 180) * n; the.nha.q -= 0.03 * n; the.nha.q += 0.05 * xung(ta, 3.35, 3.7)
      },
    }),
    后: nhaDo(0, {
      dien: ['0.4 nha nhin trai', '1.15 nha nhin phai', '1.75 muc nhin ta', '1.8 muc vay T 4', '2.3 muc mat vui 1', '2 nha nhin trai', '2.8 nha nhin phai', '3.5 nha nhin ta', '3.95 muc nhin xuong', '4.75 nha mat tron 0.5', '4.8 nha nhin len', '5.3 nha mat vui 1.1', '5.3 muc mat vui 1', '6.1 muc nhin ta', '6.2 muc vay T 3', '6.6 muc mat vui 0.9', '7 nha nhin ta'],
      sua(the, ta, vai) {
        // Khuất sau nhà rồi vươn cổ nhô đầu qua mái, một tay bám mái. Nhà ngó quanh tìm, mực gõ lên mái mới biết.
        const p = the.muc, u = len(ta, 0.45, 0.68), v = nay((ta - 1.2) / 0.42), x = tron(XN0, 402, u); datChan(vai, the, 'muc', x, tron(YNH, 862, u) - 450 * v, 272 * u, khoang(ta, 0.45, 1.13, 0.12), 34); if (u > 0.5) p.dat = 0
        p.q -= 0.16 * xung(ta, 1.2, 1.75); if (v > 0) { p.nhinRot *= 0.4; p.chan = (i, c) => [c[0] * 0.55, c[1] + 40 * kep(v)] }
        const go = Math.max(0, S((ta - 4.15) * 11)) * khoang(ta, 4.15, 5, 0.05); if (v > 0) this.tay = [474, 322 - 26 * go]; tayToi(vai, the, 'muc', 'P', this.tay, kep(v), { k: 0.8, dai: 40 })
        the.nha.q += 0.012 * go
      },
      // Mấy đầu ngón tay bám qua mép mái.
      dung(x) { const g = x.el(x.truoc, 'g'); return (ta, the, { hien }) => { const k = kep((ta - 1.4) / 0.15) * kep(hien), [a, b] = this.tay ?? [0, 0]; g.innerHTML = k > 0.02 ? `<g transform="translate(${f(a)} ${f(b + 4)}) rotate(38) scale(${f(k * 100) / 100})">${E(0, 0, 20, 12, 'var(--muc)', `stroke="${GIAY}" stroke-width="5" paint-order="stroke"`)}</g>` : '' } },
    }),
    里: hopTrong({
      bay: (t) => kep((t - 0.72) / 0.56),
      dien: ['0.4 muc nhin hop', '0.5 hop nhin trai', '1.28 hop nhin xuong', '1.3 hop mat tron 0.4', '1.55 muc nhin ta', '1.7 muc vay P 4', '2.2 muc mat vui 1.1', '2.9 hop mat vui 0.9', '4.3 muc mat tron 1.3', '4.6 muc nhin trai', '5.1 muc nhin phai', '5.65 muc nhin ta', '6 muc nhin len', '6.3 hop nhun 0.7', '6.4 hop mat vui 0.9', '6.5 muc nhin ta', '6.55 muc mat vui 1', '7.2 hop nhin ta'],
      sua(the, ta) {
        // Áp hai tay và cả mặt vào kính nhìn ra ngoài, đảo mắt ngó quanh.
        const p = the.muc, a = khoang(ta, 4.1, 5.8, 0.3); p.q += 0.18 * xung(ta, 0.42, 0.76) + 0.17 * rung(ta, 1.28, 16, 5) + 0.09 * a; the.hop.q += 0.04 * rung(ta, 1.28, 20, 6); p.hien = 1 + 0.07 * a
        for (const [t, s] of [['T', -1], ['P', 1]]) if (a > 0) p.tay[t] = { ...phaTay(p.tay[t], { c: [s * 47, -72], k: 0.9, dai: 56 }, a), nghi: false }
      },
      dung: (x, h) => { const d = x.el(h.gAo, 'path', { d: goc([[-71, -110, 3], [71, -110, 3], [71, -4, 5], [-71, -4, 5]]), fill: M.son }), nh = nhapDo(1.15, 3.85); return (ta) => { d.style.opacity = f(nh(ta) * 100) / 100; } },
    }),
    外: hopTrong({
      bay: (t) => 1 - kep((t - 0.72) / 0.56),
      dien: ['0.35 muc nhin trai', '0.5 hop nhin xuong', '1.2 hop nhin trai', '1.3 hop mat tron 0.4', '1.55 muc nhin ta', '1.7 muc vay T 4', '2.2 muc mat vui 1.1', '3.4 hop nhin xuong', '4.1 hop nhin phai', '4.7 hop nhin trai', '4.4 muc nhin hop', '5.6 hop mat vui 1.1', '5.7 muc mat vui 0.9', '6.6 muc nhin ta', '6.7 muc vay T 2', '7 hop nhin ta'],
      sua(the, ta, vai) {
        // Hộp trống không, ngó vào lòng mình tìm. Mực vỗ vỗ vào thành hộp cho đỡ buồn.
        const p = the.muc, a = khoang(ta, 4.8, 6.5, 0.3), v = Math.max(0, S((ta - 5.1) * 9)) * khoang(ta, 5.1, 6.2, 0.1); p.q += 0.18 * xung(ta, 0.42, 0.76) + 0.17 * rung(ta, 1.28, 16, 5); the.hop.q += 0.04 * rung(ta, 0.76, 20, 6) + 0.012 * v; p.rot += 4 * a; p.dx += 16 * a
        tayToi(vai, the, 'muc', 'P', [390 - 22 * v, 690], a, { k: 0.8, dai: 60 })
      },
      dung: () => { const nh = nhapDo(1.15, 3.85); return (ta, the, k, n) => { n.innerHTML = `<g opacity="${f(nh(ta) * 100) / 100}">${E(XH0, YH + 4, 142, 28, M.son)}</g>` } },
    }),
  })
}
