/* ĐỘNG TỪ · Nhìn, nghe, tìm: 看 瞧 观 览 见 视 听 闻 觉 找 寻 搜 查 疑   (giao-viec-11.md, V17)
   Dùng chung được: NHAN_VAT.mucnhin (mực trơn, đôi mắt tròn to có con ngươi, vẽ bằng DO_THEM.matnhin), DO_THEM.muito (cái mũi hồng, phồng ra khi hít),
   DO_CANH.nhinTheo (bảo đôi mắt ấy nhìn theo một điểm trên sân, trả về chỗ bắt đầu của hai đường nhìn). */
{
  const { goc, bui, diBo } = DO_CANH, { E, hop, len, khoang, xung, rung, tayToi, nin, datChan } = DO_CANH.tien, { toe, duongDut, bongThoai, vetGio, so, buoc } = DO_CANH.dt
  const deg = 180 / PI, tram = (v) => Math.round(v * 100) / 100, CO = '#a5bd8f', CO_DAM = '#5d7a4c', NEN = '#d3bf98', NEN_DAM = '#b99f72', GO = '#c48a4e', GO_DAM = '#8f5a2e'
  /** Khung chính: K = [[giây, số, …], …], đi mềm từ mốc này sang mốc kia. */
  const moc = (K, t) => { if (t <= K[0][0]) return K[0].slice(1); for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[i].slice(1).map((v, j) => tron(K[i - 1][j + 1], v, u)) } return K.at(-1).slice(1) }
  const hai = (p, fn, u) => { if (u > 0) for (const [t, s] of [['T', -1], ['P', 1]]) p.tay[t] = phaTay(p.tay[t], fn(s), u) }
  const tay1 = (p, t, q, u) => { if (u > 0) p.tay[t] = phaTay(p.tay[t], q, u) }
  const cumCo = (x, y, k = 1, t = 0, m = CO_DAM) => { const g = 3 * S(t * 1.6 + x * 0.02); return vach(`M${f(x - 10 * k)} ${y}Q${f(x - 14 * k)} ${f(y - 14 * k)} ${f(x - 20 * k + g)} ${f(y - 22 * k)}M${x} ${y}Q${x} ${f(y - 18 * k)} ${f(x + 1 + g)} ${f(y - 32 * k)}M${f(x + 10 * k)} ${y}Q${f(x + 14 * k)} ${f(y - 14 * k)} ${f(x + 22 * k + g)} ${f(y - 22 * k)}`, m, 6 * k) }
  /** Mặt đất dâng lên từ đáy khung. */
  const matDat = (x, y = 790, mau = NEN) => { const e = el(x.sau, 'path', { d: `M-60 ${y}Q512 ${y - 10} 1084 ${y + 2}V1100H-60Z`, fill: mau }); return (h) => e.setAttribute('transform', `translate(0 ${f((1084 - y) * (1 - kep(h)))})`) }
  const nenTroi = (x, mau) => { const e = el(x.sau, 'path', { d: 'M-60-60H1084V1084H-60Z', fill: mau }); return (h) => { e.style.opacity = f(kep(h) * 100) / 100 } }
  const dat = (s, x, y, k = 1, g = 0, ky = k) => (k <= 0.01 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${tram(k)} ${tram(ky)})">${s}</g>`)
  /** Bung ra ở giây a, thu lại trước giây b. */
  const hien1 = (t, a, b, d = 0.32) => Math.max(0, Math.min(nay((t - a) / d), nay((b - t) / 0.26)))

  /* ================= ĐÔI MẮT CÓ CON NGƯƠI ================= */
  /** Trạng thái đôi mắt theo tên cảnh: sua() ghi, matnhin đọc ngay trong khung hình ấy. */
  const MN = {}
  /** Một con mắt bán kính r. n: hướng con ngươi (-1…1). mi: mí sụp từ trên xuống 0…1. con: con ngươi to bao nhiêu phần. hinh: tên trong MAT thì vẽ nét mặt ấy thay cho mắt mở. */
  const motMat = (s, X, Y, { r, n = [0, 0], mi = 0, con = 0.5, hinh, id }) => {
    if (r < 0.2) return ''
    if (hinh) { const h = MAT[hinh]; return `<g transform="translate(${f(X)} ${f(Y)}) scale(${tram(r / 4.8)})" fill="${hinh === 'cham' || hinh === 'tron' ? 'var(--mat)' : 'none'}" stroke="var(--mat)" stroke-width="2.7" stroke-linecap="round" stroke-linejoin="round">${typeof h === 'function' ? h(s) : h}</g>` }
    if (mi > 0.9) return vach(`M${f(X - r * 0.9)} ${f(Y + r * 0.3)}Q${f(X)} ${f(Y + r * 0.75)} ${f(X + r * 0.9)} ${f(Y + r * 0.3)}`, 'var(--mat)', 2.8)
    const v = -1 + 2 * mi, a = Math.sqrt(1 - v * v) * r, d = mi < 0.02 ? `M${f(X - r)} ${f(Y)}A${f(r)} ${f(r)} 0 1 0 ${f(X + r)} ${f(Y)}A${f(r)} ${f(r)} 0 1 0 ${f(X - r)} ${f(Y)}Z` : `M${f(X - a)} ${f(Y + v * r)}A${f(r)} ${f(r)} 0 ${v < 0 ? 1 : 0} 0 ${f(X + a)} ${f(Y + v * r)}Z`
    const q = r * con, x = X + n[0] * (r - q) * 0.9, y = Y + n[1] * (r - q) * 0.9, ng = cham(tram(x), tram(y), tram(q), 'var(--muc)') + cham(tram(x - q * 0.32), tram(y - q * 0.36), tram(q * 0.3), 'var(--mat)')
    return mien(d, 'var(--mat)') + (mi < 0.02 ? ng : `<clipPath id="${id}${s}"><path d="${d}"/></clipPath><g clip-path="url(#${id}${s})">${ng}</g>`)
  }
  Object.assign(NHAN_VAT, { mucnhin: { ...NHAN_VAT.muctinh, ten: 'Mực mắt có ngươi', mat: { x: 14, y: -56, to: 0 } } })
  Object.assign(DO_THEM, {
    /** Đôi mắt có con ngươi, dùng với mucnhin: 'matnhin 看' đọc MN.看 do DO_CANH.nhinTheo ghi. */
    matnhin: (k, c) => { const id = maId('mn'); return [{ lop: 'mat', thu: 0, theo: 0.5, goc: [0, -56], ve: '', song: (g) => { const q = MN[c]; if (q) g.innerHTML = [-1, 1].map((s, i) => `<g transform="translate(${f(q.P[i][0])} ${f(q.P[i][1])}) rotate(${f(q.g)})">${motMat(s, 0, 0, { r: q.r[i], n: q.n[i], mi: q.mi[i], con: q.con, hinh: q.hinh, id })}</g>`).join('') } }] },
    /** Mũi hồng ở giữa mặt: 'muito 闻' phồng theo MN['闻mui'] (1 là cỡ thường). */
    muito: (k, c, y = -44) => [{ lop: 'mat', thu: 1, theo: 1.1, goc: [0, +y], ve: '', song: (g) => { const q = MN[c + 'mui'] ?? 1; g.innerHTML = `<g transform="translate(0 ${y}) scale(${tram(q)})">${mien(outline([[0, -7], [6.8, -4.6], [8, 1.2], [4.6, 5.6], [0, 6.4], [-4.6, 5.6], [-8, 1.2], [-6.8, -4.6]]), '#f0a39c')}${E(-2.6, -3, 2.6, 1.5, '#fbd9d2')}</g>` } }],
  })
  /** Đôi mắt của vai ten nhìn vào điểm P trên sân (null là nhìn ta). Gọi ở cuối sua(). r: bán kính (một số hoặc [trái, phải]), mi, con, hinh như motMat, bam: mức bám 0…1, g: xoay cả đôi mắt (người nằm thì đặt bằng số đối của góc nằm). Trả về hai điểm trên sân, chỗ mép mắt, để kẻ đường nhìn. */
  const nhinTheo = (c, vai, the, ten, P, { r = 9, x = 14, y = -56, x0 = 0, mi = 0, con = 0.5, hinh, bam = 1, g = 0 } = {}) => {
    const p = the[ten], m = vai[ten].m, R = Array.isArray(r) ? r : [r, r], I = (Array.isArray(mi) ? mi : [mi, mi]).map((v) => Math.max(v, p.nham * 0.98)), L = P && m.vaoRieng(p, P), lx = p.gx * 3.4, ly = p.gy * 3.2
    const cg = C(g / deg), sg = S(g / deg), PM = [-1, 1].map((s) => [x0 + s * x * cg, y + s * x * sg])
    const n = PM.map(([X, Y]) => { if (!L) return [0, 0]; const a = L[0] - X - lx, b = L[1] - Y - ly, d = Math.hypot(a, b) || 1, k = (bam * kep(d / 12)) / d; return [a * k, b * k] })
    MN[c] = { P: PM, g, r: R, mi: I, con, hinh, n: n.map(([a, b]) => [a * cg + b * sg, b * cg - a * sg]) }
    return PM.map(([X, Y], i) => m.raSan(p, [X + lx + n[i][0] * R[i] * 1.25, Y + ly + n[i][1] * R[i] * 1.25]))
  }
  DO_CANH.nhinTheo = nhinTheo
  /** Hai đường nét đứt từ đôi mắt tới P. xa: dừng cách P bao nhiêu. */
  const duongNhin = (A, P, k, ta, { xa = 60, w = 8, mau } = {}) => A.map(([x, y]) => { const d = Math.hypot(P[0] - x, P[1] - y) || 1, u = (d - xa) / d; return d < xa + 40 ? '' : duongDut(`M${f(x)} ${f(y)}L${f(tron(x, P[0], u))} ${f(tron(y, P[1], u))}`, k, { w, net: 20, ho: 19, chay: ta, ...(mau && { mau }) }) }).join('')

  /* ================= 看: hai mắt to bám theo con bướm, bướm đậu ngay lên mũi thì lé ================= */
  const DAU = 6.35 // giờ bướm đậu
  Object.assign(CANH, {
    看: {
      lon: 5.3, dat: 912, D: 9.4, vai: { muc: { ai: 'mucnhin', x: 500, them: ['matnhin 看', 'mieng -26:1.4 7.55 cuoito 9.1 0', 'maHong 7.5 9.1 #ee7f92'] } }, dien: [],
      /** Bướm lượn một vòng cung qua đầu mực: phải, trái, phải, rồi sà xuống. */
      buom(t) { const [a] = moc([[0.4, 0.05], [1.05, 0.1], [2.75, 2.95], [3.35, 3.08], [5.0, 0.35], [5.4, 0.3]], t); return [500 + 356 * C(a) + 12 * S(t * 3.3), 520 - 372 * S(a) + 20 * S(t * 5.4)] },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, B = this.buom(ta), u = muot((ta - 5.35) / (DAU - 5.35)), x = kep((B[0] - 500) / 340, -1, 1) * (1 - u), y = kep((B[1] - 560) / 380, -1, 0.4) * (1 - u), z = kep((ta - 0.4) / 0.4)
        p.nhinRot = 0; p.gx = x * z; p.gy = y * 0.8 * z; p.rot += 9 * x * z; p.dx += 3 * x * z; p.q += -0.05 * kep(-y) * z + 0.05 * rung(ta, DAU, 22, 6) ; if (ta > DAU) { p.gx = 0; p.gy = 0.1 }
        p.q -= 0.02 * Math.abs(S(ta * 9)) * khoang(ta, 7.6, 9, 0.2)
        hai(p, (s) => ({ c: [s * 45, -18 - 8 * kep(-y)], k: 1 }), z); hai(p, (s) => ({ c: [s * 50, -30 + 2 * S(ta * 20)], k: 0.9 }), khoang(ta, DAU, 7.4, 0.12))
        const mui = m.raSan(p, [0, -41]); this.P = [tron(B[0], mui[0], u), tron(B[1], mui[1], u) - 60 * S(u * PI)]; this.u = u
        this.A = nhinTheo('看', vai, the, 'muc', ta < 0.35 ? null : this.P, { r: 10.5 + 1.4 * khoang(ta, DAU, 7.5, 0.15), con: 0.5, y: -60, hinh: ta > 7.55 && ta < 9.1 ? 'vui' : undefined, bam: z })
      },
      dung(x) {
        const g = el(x.truoc, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), [X, Y] = this.P, dap = ta > DAU ? 0.2 + 0.32 * Math.abs(S((ta - DAU) * 2.6)) : Math.abs(S(ta * 10.5)), k = hien1(ta, 0.4, this.D - 0.15, 0.4)
          g.innerHTML = duongNhin(this.A, this.P, len(ta, 0.75, 0.45) * (1 - len(ta, 5.5, 0.5)), ta, { xa: 86, w: 9 }) + (k > 0.02 ? DO_CANH.buom(X, Y, 2.35 * k * (1 - 0.22 * this.u), tron(18 * S(ta * 2.2), 0, this.u), dap, M.cam, M.nghe) : '')
        }
      },
    },
  })

  /* ================= 瞧: sau hàng rào có cái lỗ, một con mắt đảo qua đảo lại ================= */
  const LO = [474, 676], RL = 78, GAP = 5.7, CHAY = 7.05
  Object.assign(CANH, {
    瞧: {
      lon: 4.2, dat: 888, D: 10, vai: { muc: { ai: 'mucnhin', x: 208, them: ['matnhin 瞧', 'mieng -32:1.4 7.4 cuoito 9.8 0', 'maHong 7.3 9.8 #ee7f92'] }, ban: { ai: 'mucnhin', x: 846, y: 946, lon: 0.96, rieng: 1, them: ['aomau cam', 'matnhin 瞧2', 'mieng -34:1.4 0.8 cuoi 4.9 0 5.9 hau 7.35 ha 8 cuoito 9.8 0'] } },
      dien: [],
      sua(the, ta, vai) {
        const p = the.muc, q = the.ban, m = vai.muc.m, n = vai.ban.m, D = this.D
        // Rón rén đi ra sau hàng rào.
        const nhon = khoang(ta, 0.75, 1.75, 0.12), len1 = nay((ta - CHAY - 0.12) / 0.32) * (1 - muot((ta - 9.6) / 0.3)); buoc(vai, the, 'muc', ta, [[0.7, 208, 888], [1.8, LO[0], 888], [CHAY - 0.15, LO[0], 888], [CHAY, LO[0], 888], [D, LO[0], 888]]); p.rot += 7 * nhon; p.dy -= 7 * Math.abs(S(ta * 9)) * nhon; hai(p, (s) => ({ c: [s * 40, -58 + 7 * S(ta * 12 + s)], k: 0.9 }), khoang(ta, 0.4, 1.8, 0.2))
        // Bị nhìn lại: nhảy dựng lên, bám vào mép rào, cười trừ.
        p.dy -= 90 * len1; p.dat = 1 - len(ta, 1.6, 0.2); if (len1 > 0.05) { hai(p, (s) => ({ c: [s * 42, -22], k: 0.6, tr: 0 }), len1); p.bong = 0 } p.q += 0.05 * rung(ta, CHAY + 0.4, 18, 5); p.rot += 4 * S(ta * 3) * khoang(ta, 7.6, 9.6, 0.3)
        nhinTheo('瞧', vai, the, 'muc', ta < 0.35 ? null : ta < 2 ? LO : [846, 700], { r: 8.6 + 1.5 * khoang(ta, CHAY, 7.7, 0.15), hinh: ta > 7.75 && ta < 9.8 ? 'vui' : undefined })
        // Bạn: đang ngắm cái bánh, thấy gờn gợn, ghé lại soi vào lỗ.
        q.hien = Math.max(0, Math.min(nay((ta - 0.35) / 0.4), nay((D - 0.15 - ta) / 0.3))); buoc(vai, the, 'ban', ta, [[0, 846, 946], [4.95, 846, 946], [GAP, 742, 946], [D, 742, 946]], { nhin: 0 }); const ghe = khoang(ta, GAP - 0.15, CHAY + 0.1, 0.25); q.rot -= 9 * ghe; q.q -= 0.06 * ghe; q.nhinRot = 0
        const nghi = khoang(ta, 4.35, 4.95, 0.12); q.gx = ta < 4.35 ? -0.35 : ta < CHAY ? -0.8 : -0.6; q.gy = ta < 4.35 ? 0.7 : 0; q.dy -= 8 * xung(ta, 4.4, 4.7) + 12 * xung(ta, CHAY + 0.1, CHAY + 0.4); q.q += 0.03 * Math.abs(S(ta * 9)) * khoang(ta, 8, 9.6, 0.2) + 0.03 * S(ta * 6) * khoang(ta, 1, 4.2, 0.3); void nghi
        nhinTheo('瞧2', vai, the, 'ban', ta < 4.4 ? [590, 870] : ta < CHAY + 0.15 ? LO : [474, 300], { r: 7.5 + 2.6 * ghe, hinh: (ta > 1.4 && ta < 3.2) || (ta > 8 && ta < 9.8) ? 'vui' : undefined })
      },
      dung(x) {
        for (const v of [x.vai.muc]) v.m.gVien.style.display = 'none'
        const dt = matDat(x, 806, CO), rao = el(null, 'g'), mat = el(null, 'g'), g = el(x.truoc, 'g'), id = maId('lo'); x.vai.ban.m.g.before(rao, mat)
        rao.innerHTML = DO_CANH.hangRao(682, 900, 770, { cao: 548, kin: 1 }) + [[330, 904], [740, 906], [960, 902]].map(([a, b]) => cumCo(a, b, 1.3)).join('') + E(...LO, RL + 9, RL + 7, GO_DAM) + E(LO[0] + 3, LO[1] + 3, RL, RL - 2, '#2b2018')
        mat.innerHTML = `<clipPath id="${id}"><ellipse cx="${LO[0] + 3}" cy="${LO[1] + 3}" rx="${RL}" ry="${RL - 2}"/></clipPath><g clip-path="url(#${id})"><g></g></g>`; const trong = mat.children[1].firstChild
        const BANH = [590, 950]
        return (ta, the, { hien }) => {
          const h = kep(hien), kx = `translate(0 ${f(620 * (1 - h))})`; dt(h); rao.setAttribute('transform', kx); mat.setAttribute('transform', kx); rao.style.display = mat.style.display = h > 0.01 ? '' : 'none'
          // Con mắt trong lỗ: liếc phải, trái, phải, dán vào cái bánh; gặp mắt kia thì trợn lên.
          const vao = nay((ta - 1.75) / 0.25) * (1 - muot((ta - CHAY) / 0.12)), so1 = khoang(ta, GAP + 0.05, CHAY + 0.1, 0.1), [nx, ny] = moc([[1.9, 0, 0], [2.05, 0.95, -0.1], [2.5, 0.95, -0.1], [2.68, -0.95, 0], [3.15, -0.95, 0], [3.33, 0.95, -0.15], [3.75, 0.95, -0.15], [3.95, 0.5, 0.8], [4.9, 0.5, 0.8], [5.1, 0.8, 0.1], [GAP, 0.7, 0.12]], ta), chop1 = xung(ta, 2.25, 2.4) + xung(ta, 4.25, 4.4) + xung(ta, 6.3, 6.42), r = 60 + 8 * so1, con = tron(tron(0.5, 0.62, khoang(ta, 3.9, 5, 0.2)), 0.26, so1), [a, b] = [LO[0] + 3 + nx * 8, LO[1] + 3 + ny * 5]
          trong.innerHTML = vao > 0.02 ? `<g transform="translate(0 ${f(110 * (1 - vao))})">${E(a, b, 190, 170, M.muc)}${E(a, b, r, r * (1 - 0.92 * chop1), M.trang)}${chop1 > 0.6 ? '' : cham(f(a + nx * r * (1 - con) * 0.92 + 1.5 * S(ta * 50) * so1), f(b + ny * r * (1 - con) * 0.92), f(r * con), M.muc) + cham(f(a + nx * r * (1 - con) * 0.92 - r * con * 0.32), f(b + ny * r * (1 - con) * 0.92 - r * con * 0.36), f(r * con * 0.28), M.trang)}</g>` : ''
          // Cái bánh kem trên ghế thấp, và đường nhìn tới nó.
          const zb = hien1(ta, 0.5, this.D - 0.15), k = len(ta, 3.9, 0.3) * (1 - len(ta, 5, 0.25)), mep = [LO[0] + 60, LO[1] + 62]
          g.innerHTML = dat(E(0, 4, 84, 11, '#87a271') + hop(-66, -48, -50, 4, 4, GO_DAM) + hop(50, -48, 66, 4, 4, GO_DAM) + hop(-80, -62, 80, -44, 8, GO) + mien(outline([[-50, -64, 0.4], [-52, -116, 0.6], [0, -124], [52, -116, 0.6], [50, -64, 0.4]]), '#f3d6a0') + mien('M-53-112C-52-132 52-132 53-112V-96Q44-84 34-96Q24-80 12-96Q0-78-12-96Q-24-82-34-96Q-44-84-53-96Z', M.hongNhat) + cham(0, -134, 13, M.son) + vach('M2-146Q6-158 16-160', CO_DAM, 5), ...BANH, zb)
            + [-1, 1].map((s) => { const u = khoang(ta, CHAY + 0.2, 9.75, 0.12); return u > 0.02 ? dat(mien(outline([[-19, 34], [-24, 4], [-16, -20], [4, -25], [22, -14], [23, 10], [17, 34], [0, 40]]), M.muc, vienGiay(9)), LO[0] + s * 118, 392, u) : '' }).join('') + (k > 0 ? duongDut(`M${mep}L${BANH[0] - 34} ${BANH[1] - 150}`, k, { chay: ta, net: 18, ho: 17 }) : '') + (ta > CHAY && ta < CHAY + 0.6 ? toe(LO[0], 240, (ta - CHAY - 0.18) / 0.4, { r: 176, d: 50, n: 6, w: 15, g0: -160, g1: -20 }) : '')
        }
      },
    },
  })

  /* ================= 见: bụi cây rẽ ra, con thỏ, "!" ================= */
  const BC = 744, RE = 2.55
  const nuaBui = (s) => `<g transform="scale(${s} 1)">${mien(outline([[-26, 6, 0.5], [-34, -110], [-20, -236], [34, -300], [92, -282], [128, -226], [176, -196], [196, -120], [206, -44], [184, 8, 0.5], [80, 14]]), '#5b8a4c')}${mien(outline([[6, -200], [40, -262], [82, -248], [70, -206], [34, -176]]), '#74a463')}${mien(outline([[96, -120], [128, -160], [164, -138], [150, -96], [112, -86]]), '#74a463')}${vach('M20-60q22 18 46 0M110-34q18 14 38 0M44-126q14 12 30 2', '#46703a', 8)}</g>`
  Object.assign(CANH, {
    见: {
      lon: 4.9, dat: 884, D: 8.6, vai: { muc: { ai: 'mucnhin', x: 236, them: ['matnhin 见', 'mieng -31:1.5 2.75 hau 4.9 cuoito 8.3 0', 'maHong 4.9 8.3 #ee7f92'] }, tho: { ai: 'contho', x: BC, y: 872, lon: 0.65, rieng: 1 } },
      dien: ['2.7 tho mat hoang 1.1', '3.9 tho nhin muc', '5.5 tho mat vui 2'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.tho, r = buoc(vai, the, 'muc', ta, [[0.3, 236], [2.35, 318], [9, 318]]), kinh1 = khoang(ta, RE + 0.12, 4.8, 0.12); p.q += 0.04 * Math.abs(S(ta * 8)) * r.dang; hai(p, (s) => ({ c: [s * 44, -20 + 9 * S(ta * 8) * s], k: 1 }), r.dang)
        p.nhinRot = 0; p.dy -= 16 * xung(ta, RE + 0.1, RE + 0.42); p.q += 0.09 * rung(ta, RE + 0.42, 18, 5) - 0.05 * kinh1; p.rot -= 7 * kinh1 * (1 - len(ta, 3.3, 0.4)); hai(p, (s) => ({ c: [s * 56, -52], k: 0.9 }), kinh1 * (1 - len(ta, 4.4, 0.3))); p.gx = tron(p.gx, 0.9, len(ta, 1.9, 0.3))
        if (ta > 5.1) VIEC.vay(p, ta - 5.1, { a: ['P', 4, 1] }, vai.muc)
        q.hien = ta > 1.4 && ta < 8.45 ? Math.min(0.62 + 0.38 * nay((ta - RE - 0.05) / 0.3), (8.45 - ta) / 0.2) : 0; q.dat = 0; q.dy -= 13 * xung(ta, RE, RE + 0.4) + 11 * Math.abs(S((ta - 5.5) * 6)) * khoang(ta, 5.5, 7.6, 0.1); q.q += 0.08 * rung(ta, RE + 0.4, 18, 5); q.gx = ta < 3.9 ? -0.5 : -0.9; q.nhinRot = 0
        const P = [BC - 40, 640]; this.P = P; this.A = nhinTheo('见', vai, the, 'muc', ta < 0.4 ? null : ta < 1.7 ? [900, 800] : P, { r: 5.8 + 6.4 * nay((ta - RE - 0.1) / 0.24) * (1 - 0.25 * len(ta, 4.8, 0.3)), x: 13 + 2 * len(ta, RE, 0.2), con: tron(0.6, 0.42, kinh1), hinh: ta > 5.4 && ta < 6.6 ? 'vui' : undefined })
      },
      dung(x) {
        const d = matDat(x, 806, CO), g = el(x.truoc, 'g'), sau = el(x.sau, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), mo = nay((ta - RE + 0.08) / 0.34) * (1 - 0.0 * ta), sx = 7 * S(ta * 34) * khoang(ta, 1.45, RE, 0.12), kb = nay(h); d(h)
          sau.innerHTML = `<g opacity="${h}">${cumCo(80, 850, 1.1, ta)}${cumCo(960, 846, 1.1, ta)}</g>` + dat(mien(outline([[-150, 0, 0.4], [-160, -130], [-80, -214], [0, -190], [84, -216], [160, -128], [150, 0, 0.4]]), '#46703a'), BC, 880, kb)
          // Hai nửa bụi: rung rinh, rồi ngả sang hai bên như kéo rèm.
          let s = [-1, 1].map((z) => dat(nuaBui(z), BC + z * (104 * mo) + sx, 900, kb * (1 - 0.14 * mo), z * (17 * mo + 1.2 * S(ta * 2 + z)) + sx * 0.3)).join('')
          for (let i = 0; i < 8; i++) { const u = (ta - RE) / (0.9 + 0.12 * (i % 3)); if (u > 0 && u < 1) { const a = -PI * (0.12 + 0.76 * (i / 7)); s += `<g transform="translate(${f(BC + C(a) * 270 * u)} ${f(650 + S(a) * 260 * u + 330 * u * u)}) rotate(${f(i * 50 + ta * 260)}) scale(${tram(1.1 * S(Math.min(1, u * 1.3) * PI / 1.3 + 0.3))})">${mien('M-20 0Q0-16 20 0Q0 16-20 0Z', i % 2 ? '#74a463' : '#46703a')}</g>` } }
          // Dấu "!" bật lên trên đầu, đường nhìn chạy tới con thỏ.
          const kx = nay((ta - RE - 0.16) / 0.26) * (1 - muot((ta - 4.7) / 0.25)); s += duongNhin([this.A[1]], this.P, len(ta, RE + 0.2, 0.3) * (1 - len(ta, 4.7, 0.3)), ta, { xa: 74, w: 9 })
          if (kx > 0.02) s += `<g transform="translate(300 ${f(226 - 10 * S(ta * 8) * kx)}) rotate(${f(5 * S(ta * 9))}) scale(${tram(kx)})">${mien(goc([[-24, -118, 12], [26, -118, 12], [13, 26, 9], [-11, 26, 9]]), M.son, vienGiay(14)) + cham(1, 62, 22, M.son, vienGiay(14))}</g>`
          g.innerHTML = s
        }
      },
    },
  })

  /* ================= 听: tai mọc to như cái loa, nốt nhạc bay vào ================= */
  const notNhac = (n, m) => (n === 1 ? `<g transform="rotate(-20 -28 34)">${E(-28, 34, 17, 12.5, m)}</g><g transform="rotate(-20 32 24)">${E(32, 24, 17, 12.5, m)}</g>` + vach('M-13 30V-36L47-46V20', m, 7) + mien('M-16-38L50-49V-31L-16-20Z', m) : `<g transform="rotate(-20 -8 36)">${E(-8, 36, 19, 14, m)}</g>` + vach('M9 31V-46', m, 7) + (n ? '' : mien('M6-48C10-28 36-24 32 6C28-10 18-14 6-18Z', m)))
  const NOT = Array.from({ length: 11 }, (_, i) => ({ t: 1.55 + i * 0.52, loai: i % 3 === 1 ? 1 : i % 3 ? 2 : 0, mau: [M.hong, M.nghe, M.ngoc, M.tia, M.lam][i % 5], cao: [-70, 34, -120, -20, 60][i % 5] }))
  Object.assign(CANH, {
    听: {
      lon: 5.2, dat: 906, D: 9, vai: { chim: { ai: 'conchim', x: 868, y: 396, lon: 0.42, rieng: 1 }, muc: { ai: 'muctinh', x: 318, them: ['mieng -33:1.7 2.4 cuoi 5 cuoito 8.6 0', 'maHong 2.4 8.7 #ee7f92'] } },
      dien: ['0.45 muc nhin chim', '1.5 muc mat tron 0.7', '2.3 muc mat ngu 2.6', '4.9 muc mat vui 3.7'],
      tai: (t) => 0.6 + 0.55 * nay((t - 1.15) / 0.35) + 0.4 * nay((t - 3.6) / 0.35),
      sua(the, ta, vai) {
        const p = the.muc, q = the.chim, D = this.D, k = len(ta, 1.0, 0.35) * (1 - len(ta, 8.6, 0.3)), nhip = S(ta * 5.8); p.nhinRot = 0; p.gx = tron(p.gx, 0.5, k); p.rot += 7 * k + 2.6 * nhip * khoang(ta, 2.6, 8.4, 0.5); p.q += 0.022 * Math.abs(nhip) * khoang(ta, 2.6, 8.4, 0.5); p.dx += 2 * k
        const z = this.tai(ta); p.tay.P = phaTay(p.tay.P, { c: [26 + 25 * z, -70 + 20 * z], k: 1.2, dai: 76 }, k)
        q.hien = Math.max(0, Math.min(nay((ta - 0.4) / 0.35), nay((D - 0.15 - ta) / 0.25))); q.dat = 0; const hot = khoang(ta, 1.4, 7.8, 0.15); q.q += 0.07 * S(ta * 12) * hot; q.rot += 5 * S(ta * 6) * hot + 7 * hot; q.nhinRot = 0
      },
      dung(x) {
        const m = x.vai.muc.m, tai = el(m.gThan, 'g'), sau = el(x.sau, 'g'), g = el(x.truoc, 'g')
        tai.innerHTML = mien(outline([[-10, -8, 0.6], [4, -12], [17, -25], [28, -27], [35, -14], [35, 8], [27, 23], [16, 19], [4, 8], [-10, 7, 0.6]]), 'var(--muc)') + mien(outline([[25, -21], [30.5, -12], [30.5, 6], [25, 17], [18, 10], [15.5, -3], [18, -15]]), '#e39aa2') + vach('M26-13Q20-3 25 8', '#a8535f', 2.6)
        return (ta, the, { hien }) => {
          const h = kep(hien), D = this.D, z = this.tai(ta) * Math.min(nay((ta - 0.3) / 0.35), nay((D - 0.2 - ta) / 0.3)), ro = khoang(ta, 1.6, 8, 0.3); tai.style.display = z > 0.02 ? '' : 'none'; tai.setAttribute('transform', `translate(22 -76) rotate(-6) scale(${tram(z * (1 + 0.05 * S(ta * 12) * ro))} ${tram(z * (1 - 0.05 * S(ta * 12) * ro))})`)
          sau.innerHTML = h < 0.01 ? '' : `<g transform="translate(${f(260 * (1 - h))} -90)">${vach('M1060 492Q940 470 760 476', '#7c4326', 24)}${vach('M900 474Q880 520 846 536', '#7c4326', 13)}${[[800, 462, -30], [842, 548, 150], [962, 452, -60]].map(([a, b, r]) => `<g transform="translate(${a} ${b}) rotate(${r})">${mien('M0 0Q26-26 56-6Q32 22 0 0Z', M.luc)}</g>`).join('')}</g>`
          const T = m.raSan(the.muc, [22 + 26 * z, -78]), B = [798, 268]; let s = ''
          s += DO_CANH.songAm(B[0] - 14, B[1] + 4, ta, 0.95 * khoang(ta, 1.4, 7.7, 0.2), 134, '#c98a2b', 3)
          for (const q of NOT) { const u = (ta - q.t) / 1.55; if (u <= 0 || u >= 1) continue; const v = u * u * (1.7 - 0.7 * u), a = tron(B[0], T[0], v), b = tron(B[1], T[1], v) + q.cao * S(v * PI), k = nay(u / 0.2) * (1 - 0.72 * muot((u - 0.62) / 0.38)); s += dat(notNhac(q.loai, q.mau), a, b, 1.28 * k, 14 * S(ta * 5 + q.t * 9)) }
          g.innerHTML = s
        }
      },
    },
  })

  /* ================= 找: lật gối, chui gầm giường, ngó sau tủ; chiếc tất nằm trên đầu từ nãy ================= */
  const VT = 118 // sân nhà
  const TAT = (() => { const t = NHAN_VAT.tat, id = maId('tt'); return `<clipPath id="${id}"><path d="${t.than.D}"/></clipPath><path d="${t.than.D}" fill="${M.nghe}" stroke="${GIAY}" stroke-width="7" stroke-linejoin="round" paint-order="stroke"/>` + t.mon('mau').filter((q) => !q.song).map((q) => (q.lop === 'ao' ? `<g clip-path="url(#${id})">${q.ve}</g>` : q.ve)).join('') })()
  const GX = 286, GY = 866, TX = 752, SO_ = 7.35, THAY = 7.95
  const giuongCao = () => mien('M-196-150H196V0H-196Z', '#5a3a22') + E(0, 4, 236, 16, NEN_DAM) + hop(-232, -300, -200, 0, 12, '#8f5432') + hop(200, -214, 232, 0, 12, '#8f5432')
  const giuongTruoc = () => hop(-214, -196, 214, -112, 10, M.de) + mien(outline([[-206, -232, 0.4], [0, -240], [206, -230, 0.4], [208, -186, 0.4], [0, -180], [-208, -186, 0.4]]), M.trang) + mien(outline([[-60, -240, 0.4], [80, -246], [210, -234, 0.4], [214, -136, 0.5], [150, -124], [90, -138], [20, -122], [-50, -136, 0.5]]), M.lam) + vach('M-44-208Q80-216 206-206', '#8fb8d3', 9) + hop(-236, -306, -198, 4, 13, '#9a5a34') + hop(198, -220, 236, 4, 13, '#9a5a34')
  Object.assign(CANH, {
    找: {
      lon: 4.3, dat: 902, D: 10.9, vai: { muc: { ai: 'mucnhin', x: 540, them: ['matnhin 找', 'mieng -32:1.5 0.9 meo 1.9 0 7.0 meo 7.4 0 7.7 hau 8.1 cuoito 10.6 0', 'maHong 8.1 10.6 #ee7f92'] } }, dien: [],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m
        const goi = khoang(ta, 2.1, 3.15, 0.25), gam = khoang(ta, 3.65, 5.05, 0.3), tu = khoang(ta, 5.6, 6.65, 0.25)
        const r = buoc(vai, the, 'muc', ta, [[1.75, 540], [2.15, 412], [3.15, 412], [3.6, 600], [5.1, 600], [5.6, TX - 14], [6.6, TX - 14], [7.05, 512], [11, 512]]); p.nhinRot = 0
        hai(p, (s) => ({ c: [s * 48, -40 + 10 * S(ta * 16 + s * 1.5)], k: 1 }), r.dang)
        // Lật gối.
        p.rot -= 9 * goi; tayToi(vai, the, 'muc', 'T', [176 + 6 * goi, 650 - 110 * goi], goi, { k: 0.5, dai: 60, tr: 1 })
        // Chui đầu xuống gầm giường: chỉ còn cái mông và mấy cái chân ngoe nguẩy.
        if (gam > 0) { m.s *= 1 - 0.2 * gam; const g = -88 * gam, a = g / deg, L = 62 * m.s, X = tron(600, 470, gam), Y = tron(902 - L, 800, gam); p.rot = g; p.dx = (X - S(a) * L - m.x) / m.s; p.dy = (Y + C(a) * L - m.y) / m.s; p.q = 0.12 * gam; const n = khoang(ta, 3.95, 4.95, 0.1); p.rot += 5 * S(ta * 15) * n; p.dx += 3 * S(ta * 7) * n; p.chan = (i, [c, d]) => [c * (1 + 0.35 * gam), d + 9 * S(ta * 17 + i * 1.8) * gam]; p.dat = 1 - gam }
        // Sau tủ: ló đầu ra bên phải.
        p.rot += 11 * khoang(ta, 5.85, 6.55, 0.18); p.dx += 2 * tu
        // Bó tay, gãi đầu: ủa. Giật xuống, giơ lên.
        const gai = khoang(ta, SO_ - 0.2, THAY + 0.1, 0.18), gio = nay((ta - THAY) / 0.35); tay1(p, 'P', { c: [25 + 3 * S(ta * 18) * (ta < 7.7 ? 1 : 0), -110], k: 1.35, dai: 84 }, gai)
        if (gio > 0) { tay1(p, 'P', { c: [52 + 3 * S(ta * 7), -106], k: 0.8, dai: 84 }, gio); tay1(p, 'T', { c: [-52, -88 + 5 * S(ta * 9)], k: 0.9, dai: 60 }, gio); const w = ta - THAY - 0.15, N = kep(w / 0.1) * kep((10.3 - ta) / 0.2); p.dy -= 17 * Math.abs(S(w * 6.2)) * N; p.bong = 0.8 * Math.abs(S(w * 6.2)) * N; p.q += 0.04 * C(w * 12.4) * N } p.q += 0.05 * khoang(ta, 7.0, 7.7, 0.2)
        const P = ta < 0.4 ? null : ta < 1.75 ? [700, 260] : ta < 3.2 ? [180, 690] : ta < 5.1 ? [300, 860] : ta < 6.7 ? [960, 840] : ta < 7.3 ? null : ta < THAY ? m.raSan(p, [6, -130]) : m.raSan(p, [52, -120]); if (P) { const a = m.raSan(p, [0, -56]), d = Math.hypot(P[0] - a[0], P[1] - a[1]); p.gx = kep((P[0] - a[0]) / d) - kep(-(P[0] - a[0]) / d); p.gy = ((P[1] - a[1]) / d) * 0.6 } if (gam > 0.1) p.gx = p.gy = 0
        nhinTheo('找', vai, the, 'muc', P, { r: (8.4 + 1.8 * khoang(ta, 7.7, 8.3, 0.12)) * (1 - khoang(ta, 3.75, 4.95, 0.1)), hinh: ta > 8.35 && ta < 10.6 ? 'vui' : undefined, mi: 0.45 * khoang(ta, 6.95, 7.6, 0.2) }); this.gio = gio; this.truocGiuong = gam > 0.35 ? 0 : 1; this.truocTu = ta > 5.32 && ta < 6.9 ? 0 : 1
      },
      dung(x) {
        x.vai.muc.m.gVien.style.display = ''; const m = x.vai.muc.m, d = matDat(x, 772, NEN), tuong = el(x.sau, 'g'), gS = el(x.sau, 'g'), gG = el(null, 'g'), gGoi = el(null, 'g'), gT = el(null, 'g'), g = el(x.truoc, 'g'), tat = el(null, 'g'); m.g.before(gG, gGoi, gT); m.gTruoc.append(tat); tat.innerHTML = `<g>${TAT}</g>`
        tuong.innerHTML = hop(430, 210, 600, 390, 8, M.trang) + hop(444, 224, 586, 376, 4, '#a9d0e4') + mien('M444 340Q500 300 586 330V376H444Z', CO) + vach('M515 224V376M444 300H586', M.trang, 9)
        gS.innerHTML = `<g>${giuongCao()}</g>`; gG.innerHTML = `<g>${giuongTruoc()}</g>`; const ve = NHAN_VAT.tu.mon('mau')
        gT.innerHTML = `<g>${E(0, 2, 76, 6, NEN_DAM)}<path d="${NHAN_VAT.tu.than.D}" fill="${M.ngoc}"/>${ve[0].ve}${[[-97, 28], [-66, 26], [-37, 25]].map(([y, h]) => hop(-49, y, 49, y + h, 4, '#73a49c') + cham(0, y + h / 2, 4.4, M.nghe)).join('')}${cham(-15, -117, 5, M.trang)}${cham(15, -117, 5, M.trang)}</g>`
        const goiS = mien(outline([[-74, -22, 0.4], [-60, -44], [0, -50], [60, -44], [74, -22, 0.4], [64, 2], [0, 8], [-64, 2]]), M.hongNhat, vienGiay(6)) + vach('M-44-24Q0-12 44-24', '#d58a9b', 6)
        return (ta, the, { hien }) => {
          const h = kep(hien), z = nay(h), D = this.D; d(h); tuong.style.opacity = h
          for (const q of [gS, gG]) q.firstChild.setAttribute('transform', `translate(${GX} ${GY}) scale(${tram(0.5 + 0.5 * z)} ${tram(z)})`); gT.firstChild.setAttribute('transform', `translate(${TX} ${GY + 8}) rotate(${f(2.2 * S(ta * 22) * khoang(ta, 5.65, 6.6, 0.1))}) scale(${tram(2.55 * (0.5 + 0.5 * z))} ${tram(2.7 * z)})`)
          // Con mực ở trước hay ở sau cái giường, cái tủ.
          if (this.cu !== `${this.truocGiuong}${this.truocTu}` || m.g.cu !== 1) { this.cu = `${this.truocGiuong}${this.truocTu}`; m.g.cu = 1 } m.g.before(gG, gGoi, gT); if (!this.truocGiuong) m.g.after(gG, gGoi); if (!this.truocTu) m.g.after(gT)
          // Gối: bị lật ngửa lên rồi rơi lại lệch lệch.
          const k = khoang(ta, 2.1, 3.0, 0.22); gGoi.innerHTML = dat(goiS, 150 + 6 * k, 636 - 112 * k + 0, z, -52 * k + 9 * len(ta, 3, 0.2) + 10 * rung(ta, 3.05, 20, 6))
          // Chiếc tất trùm lệch trên chóp đầu, tuột ra theo tay.
          const H = [the.muc.tay.P.c[0] + 2, the.muc.tay.P.c[1] - 6], u = kep(this.gio), kt = hien1(ta, 0.35, D - 0.1); tat.firstChild.setAttribute('transform', `translate(${f(tron(1, H[0] + 6, u))} ${f(tron(-109, H[1] - 6, u))}) rotate(${f(tron(180 - 14 + 4 * S(ta * 4), 8 + 10 * S(ta * 9), u))}) scale(${tram(0.4 * kt)}) translate(8 ${f(tron(100, 116, u))})`)
          // Trong đầu là hình chiếc tất và dấu hỏi.
          let s = DO_CANH.bongNghi(778, 214, 640, 400, Math.min(kep((ta - 0.45) / 0.45), kep((1.95 - ta) / 0.2)), `<g transform="translate(-38 66) scale(.98)">${TAT}</g>` + so(74, 2, '?', 120, M.son), ta)
          if (ta > THAY) for (let i = 0; i < 6; i++) { const [a, b] = m.raSan(the.muc, H), q = ((ta - THAY) * 0.9 + i / 6) % 1, w = i * 1.05 + 0.3; s += DO_CANH.sao(a + C(w) * (90 + 50 * q), b - 60 + S(w) * (90 + 50 * q), 20 * S(q * PI) * kep((10.4 - ta) / 0.3), M.trang) }
          g.innerHTML = s
        }
      },
    },
  })

  /** Vẽ một đồ vật trong NHAN_VAT thành chuỗi SVG đứng yên. mat: có đôi mắt chấm hay không. */
  const veVat = (ten, { mat = 0, mauMat = M.trang, vien = 0 } = {}) => {
    const v = NHAN_VAT[ten], id = maId('vv'), L = v.mon('mau', { w: v.than.w ?? 1, h: v.than.h ?? 1 }).filter((q) => q.ve && !q.sang), lop = (n) => L.filter((q) => (q.lop ?? 'truoc') === n).map((q) => q.ve).join(''), D = v.than.D ?? mantle(v.than)
    return lop('sau') + `<clipPath id="${id}"><path d="${D}"/></clipPath><path d="${D}" fill="${v.mau?.mau ?? v.mau ?? M.muc}" ${vien ? vienGiay(vien) : ''}/><g clip-path="url(#${id})">${lop('ao')}</g>${lop('than')}` + (mat ? [-1, 1].map((s) => cham(f((v.mat.giua ?? 0) + s * v.mat.x), v.mat.y, f(2.9 * v.mat.to), mauMat)).join('') : '')
  }
  /** Con mực bé vẽ sẵn, chân ở (0, 0), cao 124. lung: 1 là quay lưng. */
  const mucBe = (mau = M.muc) => [-17, -8.500, 0, 8.5, 17].map((x) => vach(`M${x} -28L${x * 1.3} -5`, mau, 9)).join('') + mien(mantle({ seed: 7 }), mau)
  /** Đặt giữa thân (0, -62) của mực vào (X, Y), nghiêng g độ. */
  const datGiua = (m, p, X, Y, g) => { const a = g / deg, L = 62 * m.s; p.rot = g; p.nhinRot = 0; p.dx = (X - S(a) * L - m.x) / m.s; p.dy = (Y + C(a) * L - m.y) / m.s }

  /* ================= 观: nằm bò, kính lúp, đàn kiến, quyển sổ ================= */
  const DATK = 872, VX = 814, VY = 772, RK = 172
  /** Con kiến dài khoảng 44, chân ở y = 0, quay sang phải. vay: đang giơ chân vẫy. nhin: 1 là quay mặt lên nhìn. */
  const kien = (t, i, { mat = 0, vay = 0, nhin = 0, banh = 0 } = {}) => { const m = '#7a3b26', d = '#5a2a1b', b = (k) => 3.4 * S(t * 16 + i * 2 + k * 2.1) * (1 - nhin)
    return vach([-7, 0, 7].map((x, k) => `M${x} -9L${f(x - 2 + (k - 1) * 3 + b(k))} 0`).join(''), d, 2.4) + (vay ? vach(`M9-11Q${f(17 + 3 * S(t * 13))} -16 ${f(15 + 5 * S(t * 13))} -28`, d, 2.6) : '') + E(-13, -11, 9.5, 7, m) + E(0, -10, 5.5, 4.6, m) + cham(12, -14, 7.6, m) + vach(`M14-20Q18-28 ${f(24 + S(t * 9 + i))} -28M10-21Q11-29 ${f(17 + S(t * 9 + i))} -32`, d, 1.8) + (mat ? cham(f(10 + 1.5 * (1 - nhin)), -15.5, 2.3, M.trang) + cham(f(15.5 + 0.5 * (1 - nhin)), -15.5, 2.3, M.trang) + cham(f(10.6 + 1.6 * (1 - nhin) - 0.8 * nhin), f(-15.4 - 0.7 * nhin), 1.2, M.muc) + cham(f(16 + 0.6 * (1 - nhin) - 0.8 * nhin), f(-15.4 - 0.7 * nhin), 1.2, M.muc) + (nhin ? vach('M10.500-11Q12.800-9 15-11', M.trang, 1.1) : '') : '') + (banh ? mien(outline([[-10, -24], [-4, -35], [7, -34], [9, -25], [0, -21]]), ['#f1d9a4', M.hongNhat, '#a5bd8f'][i % 3]) : '') }
  Object.assign(CANH, {
    观: {
      lon: 6.1, dat: 900, D: 10, vai: { muc: { ai: 'mucnhin', x: 330, them: ['matnhin 观'] } }, dien: [],
      /** Quãng đã đi của đàn kiến: khựng lại một lúc khi có con dừng dưới kính. */
      di: (t) => 62 * (t - 1.55 * kep((t - 4.1) / 1.55)),
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D, u = kep((ta - 0.55) / 0.55), v = u * u * (2.1 - 1.1 * u), g = 66 * v, tho1 = khoang(ta, 1.5, 9.8, 0.4)
        if (u <= 0) { m.x = 330; p.q += 0.09 * xung(ta, 0.2, 0.6) } else datGiua(m, p, tron(330, 416, v), tron(900 - 62 * m.s, 586, v), g + 1.5 * S(ta * 1.8) * tho1)
        p.q += 0.09 * rung(ta, 1.1, 17, 6); p.dat = 1 - v; p.gx = p.gy = 0
        // Hai chân co lên đung đưa phía sau.
        const c1 = nay((ta - 1.4) / 0.4) * (1 - len(ta, 9.5, 0.3)); p.chan = (i, [a, b]) => (i < 2 ? [a - (2 + 5 * S(ta * 3.4 + i * 2)) * c1, b + (4 + 3 * C(ta * 3.4 + i * 2)) * c1] : [a, b + 2 * c1])
        const ghi1 = Math.max(khoang(ta, 2.7, 3.7, 0.2), khoang(ta, 6.7, 7.9, 0.2)), kk = nay((ta - 0.95) / 0.4) * (1 - muot((ta - 9.55) / 0.3)); this.kk = kk; this.ghi = ghi1
        const N = [372 + (12 * S(ta * 19) + 16 * ((ta * 0.9) % 1)) * ghi1, 908 + 6 * S(ta * 25) * ghi1]; this.N = N
        this.K = [VX + 7 * S(ta * 1.3), VY + 5 * S(ta * 1.7)]; tayToi(vai, the, 'muc', 'P', DO_CANH.canKinh(...this.K, RK), kk, { k: 0.4, dai: 60 }); tayToi(vai, the, 'muc', 'T', [N[0] + 14, N[1] - 34], nay((ta - 1.1) / 0.4) * (1 - len(ta, 9.5, 0.3)), { k: 0.5, dai: 92 })
        const P = ta < 0.5 ? null : ghi1 > 0.5 ? [370, 940] : [this.K[0], this.K[1] + 30], ngac = khoang(ta, 4.45, 5.9, 0.15)
        this.A = nhinTheo('观', vai, the, 'muc', P, { r: 9.4 + 2.2 * ngac, y: -62 - 6 * v, x: 13.5, x0: 5 * v, g: -g * 0.86, con: 0.5 + 0.1 * ngac, hinh: ta > 5.3 && ta < 6 ? 'vui' : undefined })
      },
      dung(x) {
        const d = matDat(x, 748, CO), sau = el(x.sau, 'g'), so1 = el(null, 'g'), g0 = el(x.truoc, 'g'), kl = DO_CANH.kinhLup(x, RK), g = el(x.truoc, 'g'); x.vai.muc.m.g.before(so1)
        const HANG = Array.from({ length: 13 }, (_, i) => i)
        return (ta, the, { hien }) => {
          const h = kep(hien), D = this.D, q = this.di(ta), [X, Y] = this.K; d(h)
          // Kiến thứ 3 dừng lại đúng giữa kính, ngẩng lên vẫy.
          const cho = (i) => VX + this.di(ta) - this.di(4.1) + (3 - i) * 112, dung1 = khoang(ta, 4.2, 5.7, 0.12), mot = (i, o = {}) => { const a = cho(i); return a < 520 || a > 1090 ? '' : `<g transform="translate(${f(a)} ${f(DATK + 2 * S(i * 3))})">${kien(ta, i, { banh: i % 2 === 0, nhin: i === 3 ? dung1 : 0, vay: i === 3 && dung1 > 0.5, ...o })}</g>` }
          sau.innerHTML = `<g opacity="${h}">${cumCo(90, 800, 1.2, ta)}${cumCo(690, 800, 1.1, ta)}${cumCo(936, 792, 1.2, ta)}</g>`
          so1.innerHTML = dat(mien(goc([[-104, -30, 5], [96, -38, 5], [122, 40, 5], [-122, 46, 5]]), '#b8483c') + mien(goc([[-97, -28, 3], [89, -35, 3], [112, 32, 3], [-113, 38, 3]]), M.trang) + vach('M-2-31L0 35', '#d9d2c0', 4) + vach('M14-14H76M16 0H82M18 14H88', '#cfc6b2', 4) + [0, 1].map((i) => { const k = len(ta, i ? 6.8 : 2.8, 0.8); return k > 0 ? `<g opacity="${tram(k)}" transform="translate(${i ? -42 : -46} ${i ? 24 : -4}) scale(1.05)">${kien(0, 0)}</g>` : '' }).join(''), 352, 936, 1.12 * nay((ta - 0.5) / 0.4) * kep((D - 0.2 - ta) / 0.25))
          g0.innerHTML = `<g opacity="${h}">${vach(`M480 ${DATK + 4}Q760 ${DATK + 10} 1080 ${DATK + 3}`, '#8fa978', 13)}${HANG.map((i) => mot(i)).join('')}</g>`
          const kz = this.kk * h; kl.dat(X, Y, kz); const Z = 3.1, G = [X, DATK - 14]; kl.phong.innerHTML = kz > 0.02 ? hop(-160, -160, 160, 160, 0, '#cfe3d6') + mien('M-160 46Q0 38 160 46V160H-160Z', CO) + `<g transform="translate(0 6) scale(${Z}) translate(${f(-G[0])} ${f(-G[1])})">${HANG.filter((i) => Math.abs(cho(i) - X) < 100).map((i) => mot(i, { mat: 1 })).join('')}</g>` : ''
          const c = DO_CANH.canKinh(X, Y, RK), but = nay((ta - 1.15) / 0.3) * kep((9.6 - ta) / 0.25), [a, b] = this.N
          g.innerHTML = (kz > 0.7 ? E(c[0], c[1], 21, 19, M.muc, vienGiay(6)) + E(c[0], c[1], 21, 19, M.muc) : '') + (but > 0.02 ? dat(vach('M0 0L34-84', M.nghe, 15) + vach('M30-75L35-88', M.hong, 15) + mien('M-3 9L-6-6L9-1Z', M.muc), a, b + 20, but, 0) + E(a + 15, b - 18, 19, 17, M.muc, vienGiay(6)) : '') + duongNhin([this.A[1]], [X - RK, Y - 40], len(ta, 1.5, 0.3) * (1 - this.ghi) * (1 - len(ta, 9.3, 0.3)), ta, { xa: 12, w: 8 })
        }
      },
    },
  })

  /* ================= 览: chắp tay sau lưng, đi từ khung tranh này sang khung kia ================= */
  const KHUNG = [[196, 268], [512, 256], [828, 268]], GAT = [[1.1, 1.75], [3.75, 4.4], [8.35, 9.0], [9.05, 9.7]]
  const khungTranh = (s, nen) => vach('M0-150L-60-112M0-150L60-112', GO_DAM, 6) + hop(-130, -122, 130, 122, 8, '#8f5432', vienGiay(6)) + hop(-114, -106, 114, 106, 4, M.nghe) + hop(-100, -92, 100, 92, 3, nen) + s
  Object.assign(CANH, {
    览: {
      lon: 4.15, dat: 938, D: 10.6, vai: { muc: { ai: 'mucnhin', x: 214, them: ['matnhin 览', 'mieng -34:1.4 1.1 cuoi 6.6 hau 8.2 cuoito 10.2 0', 'maHong 8.2 10.2 #ee7f92'] } }, dien: [],
      sua(the, ta, vai) {
        const p = the.muc, r = buoc(vai, the, 'muc', ta, [[2, 214], [3.3, 512], [4.75, 512], [6.05, 804], [11, 804]]), i = ta < 2.6 ? 0 : ta < 5.4 ? 1 : 2; p.nhinRot = 0
        const chap = len(ta, 0.45, 0.35) * (1 - len(ta, 10.1, 0.35)); hai(p, (s) => ({ c: [s * 10, -25], k: 1.5, dai: 68 }), chap); p.q += 0.03 * Math.abs(S(ta * 8)) * r.dang; p.rot += 3 * S(ta * 8) * r.dang
        for (const [a, b] of GAT) { const z = xung(ta, a, b) + 0.7 * xung(ta, a + (b - a) * 0.55, b + 0.25); p.q += 0.06 * z; p.rot += 4 * z } const ngo = khoang(ta, 6.55, 8.1, 0.15); p.dy -= 9 * xung(ta, 6.55, 6.85); p.rot -= 5 * ngo
        const P = [KHUNG[i][0], KHUNG[i][1] + 20]; p.gx = r.dang ? 0.6 * r.dang : 0; p.gy = -0.7; this.P = P; this.r = r; this.A = nhinTheo('览', vai, the, 'muc', ta < 0.4 ? null : P, { r: 9.4 + 2 * ngo, hinh: ta > 8.4 && ta < 10.2 ? 'vui' : undefined })
      },
      dung(x) {
        const d = matDat(x, 838, '#c9a87c'), g = el(x.sau, 'g'), l = el(x.truoc, 'g'), k = [0, 1, 2].map(() => el(g, 'g')), meo = veVat('conmeo', { mat: 1 })
        const NUI = mien('M-100 40L-40-34L-6 6L40-62L100 30V92H-100Z', M.ngoc) + mien('M22-35L40-62L60-36L48-28L38-38Z', M.trang) + cham(-52, -52, 19, '#f2b632') + mien('M-100 50Q-30 26 30 48T100 44V92H-100Z', M.luc)
        const MEO = `<g transform="translate(-6 112) scale(1.5)">${meo}</g>`; k[0].innerHTML = khungTranh(NUI, '#b5d6df'); k[1].innerHTML = khungTranh(MEO, '#e9b7a0')
        return (ta, the, { hien }) => {
          const h = kep(hien), D = this.D; d(h)
          // Tranh thứ ba: chính con mực ấy đang đứng xem tranh. Nó ngoái lại, rồi cũng gật gù.
          const ngoai = len(ta, 6.95, 0.3) * (1 - len(ta, 9.95, 0.3)), gat = GAT.slice(2).reduce((s, [a, b]) => s + xung(ta, a, b), 0)
          k[2].innerHTML = khungTranh(mien('M-100 62H100V92H-100Z', '#c9a87c') + `<g transform="translate(0 -44) scale(.27)">${khungTranh(`<g transform="translate(0 96) scale(1.1)">${mucBe()}</g>`, '#efe3c6')}</g>` + `<g transform="translate(-26 88) rotate(${f(3 * gat)}) scale(.9 ${tram(0.9 * (1 - 0.06 * gat))})">${mucBe()}${ngoai > 0.5 ? [-1, 1].map((s) => `<g transform="translate(${s * 13} -55)" fill="none" stroke="${M.trang}" stroke-width="3">${ta > 8.3 ? MAT.vui : cham(0, 0, 6.5 * nay((ta - 7) / 0.25), M.trang, 'stroke="none"') + cham(0, 0, 3, M.muc, 'stroke="none"')}</g>`).join('') : ''}</g>`, '#efe3c6')
          k.forEach((e, i) => { const z = hien1(ta, 0.3 + i * 0.1, D - 0.12, 0.4); e.style.display = z > 0.01 ? '' : 'none'; e.setAttribute('transform', `translate(${KHUNG[i][0]} ${KHUNG[i][1] + 4}) rotate(${f(3 * rung(ta, 0.6 + i * 0.1, 9, 3))}) scale(${tram(z)})`) })
          const xem = Math.max(khoang(ta, 0.75, 2.05, 0.25), khoang(ta, 3.35, 4.8, 0.25), khoang(ta, 6.1, 8.3, 0.25)); l.innerHTML = duongNhin(this.A, this.P, xem, ta, { xa: 60, w: 8 })
        }
      },
    },
  })

  /* ================= 视: cận mặt, ánh tivi đổi màu theo kênh, mắt không rời màn hình ================= */
  const KENH = [[0, '#5fa9d8', 0], [2.35, '#e2705f', 1], [3.95, '#7dbb62', 2], [5.3, '#eebc45', 3], [6.6, '#5fa9d8', 0]]
  /** Hình trên màn hình, soi trong con ngươi: cá, tim, quả bóng, mặt trời. */
  const HINH = [mien('M-26 0C-14-20 12-20 24 0C12 20-14 20-26 0Z', M.trang) + mien('M18 0L42-17V17Z', M.trang) + cham(-10, -4, 4, '#5fa9d8'), mien('M0 28C-46 0-32-32-14-28C-4-26 0-16 0-12C0-16 4-26 14-28C32-32 46 0 0 28Z', M.trang), cham(0, 0, 27, M.trang) + mien(goc(Array.from({ length: 5 }, (_, i) => [11 * S(i * 1.2566), -11 * C(i * 1.2566), 1])), '#4d8a3a'), cham(0, 0, 17, M.trang) + vach(Array.from({ length: 8 }, (_, i) => `M${f(24 * C(i * PI / 4))} ${f(24 * S(i * PI / 4))}L${f(32 * C(i * PI / 4))} ${f(32 * S(i * PI / 4))}`).join(''), M.trang, 6)]
  Object.assign(CANH, {
    视: {
      lon: 10.6, dat: 1010, D: 9, vai: { muc: { ai: 'mucnhin', x: 512, them: ['matnhin 视', 'mieng -35:1.1 2.45 hau 3.9 cuoi 5.4 ha 6.7 hau 8.6 0'] } }, dien: [],
      kenh: (t) => { let i = 0; while (i + 1 < KENH.length && t >= KENH[i + 1][0]) i++; return i },
      sua(the, ta, vai) {
        const p = the.muc, bam = KENH.slice(1).reduce((s, [a]) => s + xung(ta, a - 0.22, a + 0.12), 0), con1 = khoang(ta, 0.8, 8.5, 0.4); p.nham = 0; p.dat = 0; p.nhinRot = 0; p.gx = 0; tay1(p, 'P', { c: [16, -24], k: 0.4 }, 1); p.gy = 0.25 * con1; p.q += 0.012 * bam + 0.05 * con1; p.rot += 1.2 * S(ta * 1.4) * con1
        const R = nay((ta - 0.7) / 0.4) * (1 - len(ta, 8.5, 0.35)); this.R = R; this.bam = bam; this.T = [866, tron(1160, 712 + 8 * bam, R)]
        const i = this.kenh(ta), v = ta - KENH[i][0]; nhinTheo('视', vai, the, 'muc', ta < 0.4 ? null : [512, 1000], { r: 11.4 + (i ? 1 * Math.exp(-v * 3) : 0), x: 15, y: -57, con: 0.66, bam: 0.85 })
      },
      dung(x) {
        const nen = nenTroi(x, '#54708f'), g = el(x.truoc, 'g'), nh = [0, 1, 2, 3].map((i) => DO_CANH.nhuom(x, 'muc', KENH[i][1])), soi = el(x.vai.muc.m.gCam, 'g'); x.vai.muc.m.gCam.before(soi); x.vai.muc.m.gVien.style.display = 'none'
        return (ta, the, { hien }) => {
          const h = kep(hien), i = this.kenh(ta), [t0, mau, hinh] = KENH[i], v = ta - t0, den1 = i || ta > 0.55 ? 1 : 0, nhay = den1 * h * (0.8 + 0.2 * S(ta * 13) * S(ta * 7.3)) * (i && v < 0.1 ? 0.25 : 1); nen(h)
          nh.forEach((n, j) => n(j === hinh ? 0.42 * nhay : 0))
          // Màn hình soi trong hai con ngươi.
          const q = MN.视, ve2 = den1 && h > 0.5 ? q.P.map(([X, Y], j) => { const r = q.r[j], c = r * q.con, a = X + the.muc.gx * 3.4 + q.n[j][0] * (r - c) * 0.9, b = Y + the.muc.gy * 3.2 + q.n[j][1] * (r - c) * 0.9; return `<g transform="translate(${tram(a)} ${tram(b)}) scale(${tram(c / 62)})"><g opacity="${tram(0.75 + 0.25 * nhay)}">${hop(-46, -34, 46, 34, 13, mau)}<g transform="translate(${f(5 * S(ta * 3))} ${f(3 * S(ta * 5))}) scale(${tram(0.9 * nay(v / 0.25 + (i ? 0 : 1)))})">${HINH[hinh]}</g></g></g>` }).join('') : ''; soi.innerHTML = ve2; soi.style.opacity = kep((this.D - 0.42 - ta) / 0.12)
          // Lưng tivi ở mép dưới, ánh sáng hắt ngược lên.
          const y0 = tron(1160, 880, nay(h)), T = this.T, b = this.bam; let s = `<g opacity="${tram(0.2 * nhay)}">${mien(`M250 ${f(y0 + 10)}L-120 -40H1144L774 ${f(y0 + 10)}Z`, mau)}</g>`
          s += vach(`M470 ${f(y0)}L372 ${f(y0 - 128)}M554 ${f(y0)}L640 ${f(y0 - 142)}`, '#2f3b47', 11) + cham(372, f(y0 - 128), 13, '#2f3b47') + cham(640, f(y0 - 142), 13, '#2f3b47') + mien(goc([[246, y0 - 8, 34], [778, y0 - 8, 34], [778, y0 + 260, 10], [246, y0 + 260, 10]]), mau, `opacity="${tram(kep(0.35 + 0.65 * nhay))}"`) + mien(goc([[258, y0 + 6, 28], [766, y0 + 6, 28], [766, y0 + 260, 10], [258, y0 + 260, 10]]), '#2c6a62') + mien(goc([[330, y0 + 40, 18], [694, y0 + 40, 18], [694, y0 + 260, 10], [330, y0 + 260, 10]]), '#235650') + vach([0, 1, 2].map((j) => `M390 ${f(y0 + 74 + j * 28)}H634`).join(''), '#17403b', 9)
          // Tua cầm điều khiển, bấm một cái là đổi kênh.
          if (this.R > 0.02) { const tay = DO_CANH.dt.tayTo([1090, T[1] + 330], [T[0] + 40, T[1] - 14], { hinh: 'quan', r: 34, day: [120, 58], cong: -0.12 }), dk = `<g transform="translate(${T[0]} ${f(T[1])}) rotate(${f(-112 - 5 * b)})">${hop(-36, -118, 36, 116, 20, '#3a4650', vienGiay(8))}${cham(0, -84, 14, M.son)}${[[-16, -44], [16, -44], [-16, -12], [16, -12]].map(([a, c]) => cham(a, c, 9, '#c9d3d6')).join('')}</g>`; s += tay.sau + dk + tay.truoc
            for (const [a] of KENH.slice(1)) { const u = (ta - a + 0.05) / 0.45; if (u > 0 && u < 1) s += [0, 1, 2].map((j) => { const r = 34 + 30 * j + 22 * u, a = 2.66, X = T[0] - 116, Y = T[1] + 46, q = (z) => `${f(X + C(a + z) * r)} ${f(Y + S(a + z) * r)}`; return `<path d="M${q(-0.6)}A${f(r)} ${f(r)} 0 0 1 ${q(0.6)}" fill="none" stroke="${M.trang}" stroke-width="${f(9 * S(u * PI))}" stroke-linecap="round"/>` }).join('') } }
          // Con ruồi bay ngang mặt: mắt vẫn không rời.
          const w = (ta - 5.7) / 2.6; if (w > 0 && w < 1) s += DO_CANH.ruoi(tron(-60, 1090, w), 330 + 90 * S(w * 13) - 60 * w, ta, 1.9, 14 * S(w * 13 + 1)); g.innerHTML = s
        }
      },
    },
  })

  /* ================= 闻: ghé mũi vào hoa, hít một hơi dài ================= */
  /** Làn hương uốn lượn từ A tới B, k 0…1: đã vươn tới đâu, e: đuôi đã rời A tới đâu. */
  const lanHuong = (A, B, k, e, t, pha, w, mau, bien = 34) => { if (k - e < 0.03) return ''; const N = 22, dx = B[0] - A[0], dy = B[1] - A[1], L = Math.hypot(dx, dy) || 1, T = [], P = []
    for (let i = 0; i <= N; i++) { const u = tron(e, k, i / N), s = S(u * 7.5 - t * 5 + pha) * Math.min(bien, L * 0.11) * S(kep(u) * PI), X = A[0] + dx * u - (dy / L) * s, Y = A[1] + dy * u + (dx / L) * s - 46 * S(u * PI), q = (w / 2) * (0.25 + S(kep(i / N) * PI)) * (1 - 0.45 * u); T.push([X - (dy / L) * q, Y + (dx / L) * q]); P.unshift([X + (dy / L) * q, Y - (dx / L) * q]) } return mien('M' + [...T, ...P].map(([a, b]) => `${f(a)} ${f(b)}`).join('L') + 'Z', mau, `stroke="${mau}" stroke-width="5" stroke-linejoin="round"`) }
  Object.assign(CANH, {
    闻: {
      lon: 5.2, dat: 910, D: 9.6, vai: { hoa: { ai: 'hoato', x: 790, y: 910, lon: 0.68, rieng: 1 }, muc: { ai: 'mucnhin', x: 286, them: ['matnhin 闻', 'muito 闻', 'mieng -30:1.4 0.9 cuoi 1.9 0 4.95 hau 5.8 cuoito 6.2 0 8 cuoito 9.3 0', 'maHong 4.9 9.3 #ee7f92'] } },
      dien: ['0.5 hoa nhin muc', '2.2 hoa mat tron 2', '5 hoa mat vui 1.2', '6.4 hoa mat tron 1.4', '8 hoa mat vui 1.5'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.hoa, m = vai.muc.m, D = this.D, cui = len(ta, 1.1, 0.5) * (1 - 0.35 * khoang(ta, 4.8, 6.1, 0.25)) * (1 - len(ta, 7.85, 0.35)), h1 = khoang(ta, 1.95, 4.75, 0.05) * len(ta, 1.95, 2.3), h2 = khoang(ta, 6.3, 7.75, 0.05) * len(ta, 6.3, 0.9), hit = Math.max(h1, h2) * (ta > 4.6 && ta < 5 ? 1 - len(ta, 4.7, 0.25) : ta > 7.6 ? 1 - len(ta, 7.65, 0.2) : 1); this.hit = hit
        p.nhinRot = 0; p.rot += 14 * cui; p.dx += 8 * cui; p.gx = 0.75 * len(ta, 0.6, 0.3) * (1 - len(ta, 9.1, 0.3)); p.gy = 0.15 * cui; p.dy -= 5 * hit; p.q -= 0.07 * hit - 0.07 * rung(ta, 4.8, 9, 3) - 0.08 * rung(ta, 7.7, 16, 5); DO_CANH.nanMuc(m, { bung: 0.85 * hit, maT: 0.35 * hit, maP: 0.35 * hit })
        hai(p, (s) => ({ c: [s * 48, -26 - 14 * hit], k: 1 }), cui); hai(p, (s) => ({ c: [s * 44, -92 + 4 * S(ta * 8)], k: 0.9, dai: 58 }), khoang(ta, 8, 9.2, 0.2))
        MN.闻mui = (1 + 0.5 * len(ta, 1.0, 0.3) + 0.45 * hit + 0.1 * S(ta * 24) * khoang(ta, 6.3, 7.6, 0.1)) * 1.05
        q.hien = Math.max(0, Math.min(nay((ta - 0.3) / 0.4), nay((D - 0.15 - ta) / 0.25))); q.nhinRot = 0; q.rot -= 4 * cui + 7 * hit - 6 * rung(ta, 4.8, 10, 3) - 7 * rung(ta, 7.7, 12, 3); q.gx = -0.6
        nhinTheo('闻', vai, the, 'muc', ta < 0.5 ? null : [780, 560], { r: 8.6, x: 14.5, y: -62, hinh: (ta > 1.95 && ta < 4.75) || (ta > 5.6 && ta < 7.65) ? 'ngu' : ta > 8 && ta < 9.3 ? 'vui' : undefined }); this.mui = m.raSan(p, [8, -43])
      },
      dung(x) {
        const g = el(x.truoc, 'g'), cg = el(x.vai.muc.m.gCam, 'g')
        return (ta, the, { hien }) => {
          const D = this.D, H = x.vai.hoa.m.raSan(the.hoa, [-22, -92]), B = this.mui; let s = ''
          // Hương vươn dần tới mũi, bị hút vào; hít xong thì đuôi hương trôi nốt vào.
          for (const [a, b] of [[1.0, 4.35], [5.9, 7.35]]) for (let i = 0; i < 3; i++) { const k = len(ta, a + i * 0.16, 0.85), e = len(ta, b + i * 0.1, 0.4); s += lanHuong([H[0] + [10, -52, 0][i], H[1] + [-150, -8, 124][i]], [B[0] + 22, B[1] + (i - 1) * 7], k, e, ta * (1 + this.hit * 0.8), i * 2.1, [30, 24, 26][i], [M.hongNhat, '#f6d3c4', '#ef9db0'][i]) }
          if (ta < 1.0) s = ''; g.innerHTML = s
          // Hít mạnh quá, một cánh hoa bay theo, dính luôn vào mũi.
          const u = kep((ta - 7.2) / 0.45), z = kep((9.2 - ta) / 0.2) * kep((ta - 7.15) / 0.05); if (z > 0) { const A = x.vai.muc.m.vaoRieng(the.muc, H), v = u * u; cg.innerHTML = `<g transform="translate(${f(tron(A[0], 9, v))} ${f(tron(A[1], -46, v) - 8 * S(u * PI))}) rotate(${f(-200 * (1 - u) + 24 + 3 * S(ta * 12))}) scale(${tram(z)})">${mien(outline([[-10, 0], [-6, -8], [4, -9], [12, -2], [6, 7], [-5, 8]]), M.hong, vienGiay(2))}${vach('M-6 1Q2-3 8-2', '#b84a68', 1.4)}</g>` } else cg.innerHTML = ''
        }
      },
    },
  })

  /* ================= 觉: một giọt mưa đầu tiên rơi đúng mũi ================= */
  const giot = (x, y, k = 1, g = 0) => (k <= 0.02 ? '' : `<g transform="translate(${f(x)} ${f(y)}) rotate(${f(g)}) scale(${tram(k)})">${mien('M0-34C16-10 21 0 21 12A21 21 0 0 1-21 12C-21 0-16-10 0-34Z', '#5b9fd0')}${vach('M-11 13Q-10 22-1 24', '#c4e2f2', 5)}</g>`)
  /** Giọt nước vỡ ra thành mấy hạt. */
  const vo = (x, y, u, s = 1) => (u <= 0 || u >= 1 ? '' : Array.from({ length: 7 }, (_, i) => { const a = -PI * (0.08 + 0.84 * (i / 6)), d = (70 + 26 * (i % 2)) * s * u; return cham(f(x + C(a) * d), f(y + S(a) * d + 90 * u * u * s), f((10 - (i % 3) * 2) * s * (1 - u * 0.8)), '#5b9fd0') }).join(''))
  const G1 = 1.75, G2 = 5.35, THEM = [[6.75, 150], [7.05, 836], [7.35, 270], [7.6, 700], [7.85, 930], [8.1, 90], [8.3, 590]]
  Object.assign(CANH, {
    觉: {
      lon: 5.3, dat: 916, D: 9.6, vai: { muc: { ai: 'mucnhin', x: 480, them: ['matnhin 觉', 'muito 觉 -44', 'mieng -30:1.4 0.8 cuoi 1.75 0 1.95 hau 3.2 0 5.45 hau 6.2 cuoito 9.2 0'] } }, dien: [],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, dung1 = khoang(ta, G1, 2.5, 0.05), so2 = khoang(ta, 2.65, 3.9, 0.22), hung = len(ta, 4.15, 0.45) * (1 - len(ta, 9.0, 0.35)); p.nhinRot = 0
        p.q += 0.02 * S(ta * 4) * khoang(ta, 0.6, 1.7, 0.2) - 0.05 * dung1 + 0.1 * rung(ta, G1, 24, 7) + 0.03 * rung(ta, G2, 24, 7); p.rot -= 4 * dung1; hai(p, (s) => ({ c: [s * 50, -34], k: 0.9 }), dung1)
        const n = [0, 1].map((i) => 5 * S((ta - 2.9) * 11) * khoang(ta, 2.95, 3.6, 0.1) * (1 - i)); tay1(p, 'T', { c: [-10 + n[0] * 0.4, -44 + n[0] * 0.5], k: 1.1, dai: 38, tr: 1 }, so2)
        tay1(p, 'P', { c: [68, -57 + 5 * xung(ta, G2, G2 + 0.35)], k: 0.8, dai: 62 }, hung); p.rot += 4 * hung
        MN.觉mui = 1.45 + 0.35 * rung(ta, G1, 22, 5) + 0.25 * khoang(ta, G1, 3.9, 0.15) - 0.25 * S(so2 * PI / 2) * Math.abs(S((ta - 2.9) * 5.5)) * khoang(ta, 2.95, 3.6, 0.1)
        const len0 = khoang(ta, 3.9, 5.0, 0.2); p.gy = -0.7 * len0 + 0.2 * khoang(ta, G2, 6.2, 0.2); p.gx = 0.5 * khoang(ta, 4.4, 6.3, 0.3); this.tay = m.raSan(p, p.tay.P.c); this.mui = m.raSan(p, [0, -47])
        nhinTheo('觉', vai, the, 'muc', ta < 0.4 ? null : ta < G1 ? [900, 660] : ta < 3.85 ? m.raSan(p, [0, -42]) : ta < 5.1 ? [640, 60] : ta < 6.6 ? this.tay : [560, 40], { r: 9 + 2 * dung1 + 1.4 * khoang(ta, G2, 6.1, 0.12), x: 14.5, y: -62, con: 0.5 - 0.14 * dung1, hinh: ta > 7.1 && ta < 9.2 ? 'vui' : undefined })
      },
      dung(x) {
        const sau = el(x.sau, 'g'), g = el(x.truoc, 'g'); let nho1 = null
        return (ta, the, { hien }) => {
          const D = this.D, h = hien1(ta, 0.45, D - 0.15, 0.45), roi = (t0, X, Y, y0 = 210) => { const u = (ta - t0 + 0.55) / 0.55; return u > 0 && u < 1 ? giot(X, tron(y0, Y - 20, u * u), Math.min(1, u * 5) * 1.45) : '' }; void nho1
          sau.innerHTML = dat(mien('M-150 44C-206 40-204-30-150-34C-150-92-70-106-40-70C-10-116 86-100 88-46C150-54 176 34 116 44Z', '#a9b3b8') + mien('M-128 44C-160 30-120 6-92 22C-60-6-10 0 6 24C40 4 100 10 116 44Z', '#8f9ba1'), 500 + 14 * S(ta * 0.8), 158, 1.25 * h)
          const T = this.tay, N = this.mui, hung = len(ta, 4.2, 0.4) * (1 - len(ta, 9.0, 0.3)); let s = roi(G1, N[0], N[1]) + vo(N[0], N[1] - 6, (ta - G1) / 0.5, 1.1) + roi(G2, T[0] + 16, T[1] - 16) + vo(T[0] + 16, T[1] - 20, (ta - G2) / 0.5)
          // Lòng bàn tua ngửa lên, giọt nước đọng lại.
          if (hung > 0.05) s = dat(mien(outline([[-40, -8, 0.6], [-22, 2], [2, 6], [26, 0], [42, -14, 0.6], [36, 12], [6, 26], [-26, 18]]), M.muc), T[0] + 14, T[1] - 4, 1.55 * hung) + (ta > G2 && ta < 9 ? E(T[0] + 16, T[1] - 3, 34 * nay((ta - G2) / 0.2), 13, '#5b9fd0') + E(T[0] + 4, T[1] - 7, 10, 3.6, '#c4e2f2') : '') + s
          for (const [t0, X] of THEM) s += roi(t0 + 0.1, X, 926) + vo(X, 922, (ta - t0 - 0.1) / 0.4, 0.7)
          g.innerHTML = s
        }
      },
    },
  })

  /** Cất món cầm sẵn trong tay, hoặc cái chân vẫy sẵn của con mèo. */
  const catMon = (v, lop) => { for (const q of v.m.mon) if (q.lop === lop) q.sang = () => 0 }
  const hienVai = (q, ta, a, D) => { q.hien = Math.max(0, Math.min(nay((ta - a) / 0.4), nay((D - 0.15 - ta) / 0.25))) }

  /* ================= 寻: cầm tờ giấy vẽ mèo lạc, soi đèn khắp phố, dán lên cột đèn; mèo đi ngay sau lưng ================= */
  const DAN = 5.35, COT = 836
  const giayMeo = () => { const id = maId('gm'); return hop(-58, -76, 58, 76, 5, M.trang, vienGiay(6)) + `<clipPath id="${id}"><path d="M-46-62H46V30H-46Z"/></clipPath><path d="M-46-62H46V30H-46Z" fill="#f4d9a0"/><g clip-path="url(#${id})"><g transform="translate(0 74) scale(1.12)">${veVat('conmeo', { mat: 1 })}</g></g>` + vach('M-36 46H36M-24 60H24', '#b9ad95', 6) }
  Object.assign(CANH, {
    寻: {
      lon: 4.5, dat: 900, D: 9.8, vai: { meo: { ai: 'conmeo', x: -130, y: 920, lon: 0.44, rieng: 1 }, muc: { ai: 'mucnhin', x: 330, them: ['matnhin 寻', 'mieng -33:1.4 0.8 meo 6.9 hau 7.7 cuoito 9.4 0'] } },
      dien: ['6.2 meo nhin len', '7.3 meo nhin muc', '7.7 meo mat vui 1.6'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.meo, m = vai.muc.m, r = buoc(vai, the, 'muc', ta, [[2.15, 330], [3.35, 470], [4.35, 470], [5.0, 604], [10, 604]]); p.nhinRot = 0; p.rot += 2.5 * S(ta * 8) * r.dang
        // Đèn pin quét từng góc: sau thùng, rồi lên mái, xuống chân cột.
        const D1 = moc([[0.7, 300, 900], [1.15, 470, 910], [1.6, 640, 900], [2.1, 480, 900], [2.6, 700, 900], [3.5, 700, 330], [4.0, 930, 420], [4.5, 836, 880], [5.0, 836, 880]], ta), den = khoang(ta, 0.75, 4.95, 0.2), dan = khoang(ta, 4.95, 6.3, 0.25), thay = len(ta, 7.0, 0.2)
        const H = [m.x + 150, 720]; this.H = H; this.L = D1; this.den = den; tayToi(vai, the, 'muc', 'P', H, den, { k: 0.7, dai: 50 }); tayToi(vai, the, 'muc', 'P', [COT - 46, 566 + 10 * S(ta * 12) * khoang(ta, DAN + 0.1, 6.2, 0.1)], dan, { k: 0.5, dai: 70, tr: 1 })
        const cam = nay((ta - 0.4) / 0.4) * (1 - len(ta, DAN, 0.15)); tay1(p, 'T', { c: [-47, -60 + 2 * S(ta * 5)], k: 0.9 }, cam); this.cam = cam; p.rot += 6 * dan
        p.gx = ta < 6.9 ? 0.6 : -0.6; p.dy -= 13 * xung(ta, 7.05, 7.4); hai(p, (s) => ({ c: [s * 54, -84 + 5 * S(ta * 9)], k: 0.9, dai: 60 }), khoang(ta, 7.6, 9.4, 0.2))
        // Mèo: thong thả bám theo, cách đúng một quãng.
        q.hien = ta > 1.2 && ta < 9.65 ? Math.min(1, (9.65 - ta) / 0.2) : 0; buoc(vai, the, 'meo', ta, [[1.3, -130], [2.6, 86], [3.3, 86], [4.6, 210], [5.4, 210], [6.1, 292], [10, 292]]); q.q += 0.05 * Math.abs(S(ta * 9)) * (ta < 6.1 && ta > 1.3 ? 1 : 0); q.nhinRot = 0
        nhinTheo('寻', vai, the, 'muc', ta < 0.4 ? null : ta < 4.95 ? D1 : ta < 6.75 ? [COT, 540] : [292, 780], { r: 9 + 2.4 * thay * (1 - len(ta, 7.7, 0.2)), con: 0.5 - 0.1 * thay, hinh: ta > 7.8 && ta < 9.4 ? 'vui' : undefined })
      },
      dung(x) {
        catMon(x.vai.meo, 'truoc'); const nen = nenTroi(x, '#54708f'), sau = el(x.sau, 'g'), sang = el(x.sau, 'g'), g = el(x.truoc, 'g'), giay = giayMeo(), cot = veVat('cotden')
        const nha1 = (a, b, c, m, o) => hop(a, b, a + c, 860, 4, m) + mien(`M${a - 22} ${b + 4}L${a + c / 2} ${b - 96}L${a + c + 22} ${b + 4}Z`, '#33475a') + o.map(([X, Y, k]) => hop(X, Y, X + 62, Y + 74, 5, k ? '#f7dc8c' : '#3a4f63')).join('')
        const PHO = `<g opacity=".9">${nha1(44, 430, 250, '#46607a', [[84, 480, 0], [190, 480, 1]])}${nha1(404, 340, 270, '#405872', [[444, 400, 1], [570, 400, 0]])}</g>` + mien('M-60 852Q512 842 1084 854V1100H-60Z', '#71808c') + cham(910, 110, 46, '#f7e2a4')
        return (ta, the, { hien }) => {
          const h = kep(hien), D = this.D, z = nay(h), [X, Y] = this.L, H = this.H, a = Math.atan2(Y - H[1], X - H[0]), dx = -S(a), dy = C(a), R = 92; nen(h)
          sau.innerHTML = `<g opacity="${h}">${PHO}</g>` + dat(cham(0, -170, 74, '#f7dc8c', 'opacity=".28"') + cot, COT, 900, 3.1 * z)
          // Tờ giấy đã dán lên cột.
          sang.innerHTML = ta > DAN && h > 0.02 ? dat(giay + hop(-22, -88, 22, -66, 2, '#e6b23a'), COT, 560, h * (1.12 + 0.12 * (1 - nay((ta - DAN) / 0.25))), 3 * rung(ta, DAN, 20, 6) - 3) : ''
          let s = ''; if (this.den > 0.02) { const k = this.den, O = [H[0] + C(a) * 56, H[1] + S(a) * 56]; s += `<g opacity="${tram(0.42 * k * h)}">${mien(`M${f(O[0] + dx * 20)} ${f(O[1] + dy * 20)}L${f(X + dx * R)} ${f(Y + dy * R)}A${R} ${R} 0 0 0 ${f(X - dx * R)} ${f(Y - dy * R)}L${f(O[0] - dx * 20)} ${f(O[1] - dy * 20)}Z`, '#fbe9a6')}</g>` + dat(hop(-34, -13, 26, 13, 6, M.son, vienGiay(7)) + mien('M22-14L48-25V25L22 14Z', '#e6b23a') + E(0, 4, 17, 19, M.muc), ...H, 1.1 * k * h, a * deg) }
          const T = x.vai.muc.m.raSan(the.muc, the.muc.tay.T.c); if (this.cam > 0.05 && ta < DAN) s += dat(giay, T[0] - 8, T[1] - 40, 1.12 * this.cam, -6 + 3 * S(ta * 4)) + E(T[0], T[1] + 22, 19, 17, M.muc, vienGiay(6))
          const kx = khoang(ta, 7.1, 8.1, 0.18); if (kx > 0.02) s += dat(mien(goc([[-20, -98, 10], [22, -98, 10], [11, 22, 8], [-9, 22, 8]]), M.nghe, vienGiay(12)) + cham(1, 52, 18, M.nghe, vienGiay(12)), 604, 270, kx)
          g.innerHTML = s
        }
      },
    },
  })

  /* ================= 搜: mực cảnh sát lục tung cái vali, chó hít ra khúc xương ================= */
  const VLX = 392, LUC = [['aothun', 1.45, 104, 838, 1.3, -16], ['muphot', 1.95, 660, 640, 1.1, 14], ['tat', 2.45, 236, 988, 1, 16], ['somi', 2.95, 104, 984, 1.15, -10], ['giayda', 3.5, 640, 985, 1.35, 8], ['quanbo', 4.05, 918, 980, 1, 9], ['chaingot', 4.6, 384, 964, 0.9, 88]].map(([ten, t, X, Y, k, g]) => ({ ten, t, X: Math.min(X, 930), Y: Math.min(Y, 972), k, g }))
  Object.assign(CANH, {
    搜: {
      lon: 4.9, dat: 850, D: 9.8, vai: { muc: { ai: 'canhsat', x: VLX, them: ['matnhin 搜', 'mieng -41:1.2 1.2 ngang 5.9 hau 7.9 cuoito 9.4 0'] }, cho: { ai: 'cho', x: 830, y: 900, lon: 0.86, rieng: 1 } },
      dien: ['0.8 cho nhin trai', '6.95 cho mat vui 2.3'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.cho, luc = khoang(ta, 0.95, 5.3, 0.25), D = this.D, w = ta * 11; p.nhinRot = 0; p.rot += 4 * S(w * 0.5) * luc; p.q += 0.07 * luc + 0.03 * S(w) * luc
        for (const [t, s] of [['T', 0], ['P', PI]]) { const k = S(w + s), e = phia(t); tay1(p, t, { c: [e * (24 + 22 * Math.max(0, k)), -24 - 42 * Math.max(0, k)], k: 1, dai: 56, tr: 1 }, luc) }
        const ngo = len(ta, 5.55, 0.3); p.gx = 0.8 * ngo; p.gy = 0.5 * luc; hai(p, (s) => ({ c: [s * 46, -84 + 4 * S(ta * 10)], k: 0.9, dai: 58 }), khoang(ta, 7.5, 9.3, 0.2)); p.dy -= 9 * xung(ta, 6.65, 6.95)
        // Chó: hít hít quanh vali, thọc mũi vào, lôi ra khúc xương.
        hienVai(q, ta, 0.35, D); const hit = khoang(ta, 1, 5.5, 0.2), tho = khoang(ta, 5.75, 6.55, 0.2), X = moc([[1, 830], [2.2, 760], [3.4, 830], [4.6, 750], [5.45, 770], [5.8, 706], [6.55, 706], [6.95, 800], [10, 800]], ta)[0]; vai.cho.m.x = X; q.rot -= 8 * hit + 17 * tho; q.gy = 0.5 * (hit + tho); q.q += 0.035 * S(ta * 21) * hit; q.dy -= 9 * Math.abs(S((ta - 7) * 6.5)) * khoang(ta, 7, 8.9, 0.1); q.nhinRot = 0; q.dx += 2 * S(ta * 40) * tho
        nhinTheo('搜', vai, the, 'muc', ta < 0.4 ? null : ta < 5.5 ? [VLX + 60 * S(ta * 3), 960] : [740, 760], { r: 7.2 + 1.2 * khoang(ta, 6.6, 7.4, 0.15), x: 12, y: -59, hinh: ta > 7.6 && ta < 9.4 ? 'vui' : undefined })
      },
      dung(x) {
        catMon(x.vai.muc, 'cam'); const d = matDat(x, 800), nap1 = el(null, 'g'), bay = el(x.truoc, 'g'), g = el(x.truoc, 'g'), xuong = el(null, 'g'); x.vai.muc.m.g.before(nap1); x.vai.cho.m.g.after(xuong); void 0
        const hinh = Object.fromEntries(LUC.map((q) => [q.ten, veVat(q.ten, { vien: 5 })])), e = LUC.map(() => el(bay, 'g')); LUC.forEach((q, i) => (e[i].innerHTML = hinh[q.ten])); const XUONG = veVat('khucxuong', { vien: 5 }), vl = el(g, 'g')
        return (ta, the, { hien }) => {
          const h = kep(hien), D = this.D, z = hien1(ta, 0.35, D - 0.12, 0.4), run = 5 * S(ta * 23) * khoang(ta, 1, 5.3, 0.2) + 7 * S(ta * 30) * khoang(ta, 5.8, 6.5, 0.1); d(h)
          nap1.innerHTML = dat(hop(-216, -262, 216, 0, 34, '#b85f2f', vienGiay(8)) + hop(-190, -236, 190, 0, 22, '#f0dcb4') + vach('M-50-262V-290H50V-262', '#6f6a62', 14), VLX, 778, z)
          vl.innerHTML = dat(E(0, 4, 236, 15, NEN_DAM) + hop(-222, -178, 222, 0, 30, M.cam, vienGiay(8)) + vach('M-170-60H170M-170-34H170', '#a94f22', 9) + hop(-222, -178, -170, 0, 26, '#b85f2f') + hop(170, -178, 222, 0, 26, '#b85f2f') + hop(-30, -166, 30, -130, 7, '#e6b23a'), VLX + run, 946, z)
          const m = x.vai.cho.m; this.dau = m.raSan(the.cho, [-17, -66])
          // Đồ bay ra theo vòng cung rồi nằm lăn lóc.
          LUC.forEach((q, i) => { const u = kep((ta - q.t) / 0.95), tat1 = kep((D - 0.2 - ta) / 0.25), co = kep(u * 6) * tat1; e[i].style.display = co > 0.02 ? '' : 'none'; if (co <= 0.02) return; const dau = q.ten === 'muphot', X1 = dau ? this.dau?.[0] ?? q.X : q.X, Y1 = dau ? this.dau?.[1] ?? q.Y : q.Y, y = tron(760, Y1, u) - 4 * (dau ? 330 : 520) * u * (1 - u) * (1 - 0.35 * u); e[i].setAttribute('transform', `translate(${f(tron(VLX, X1, u))} ${f(y)}) rotate(${f(q.g * u + (1 - u) * 420 * (q.X < VLX ? -1 : 1) + 6 * rung(ta, q.t + 0.95, 18, 6))}) scale(${tram(q.k * co)})`) })
          const B = m.raSan(the.cho, [-20, -30]), kx = nay((ta - 6.5) / 0.2) * kep((D - 0.2 - ta) / 0.2); xuong.innerHTML = dat(XUONG, B[0], B[1] + 20, 1.5 * kx, 4 * S(ta * 12)) + (ta > 6.5 ? toe(B[0], B[1], (ta - 6.6) / 0.4, { r: 120, d: 60, n: 9 }) : '')
        }
      },
    },
  })

  /* ================= 查: bảng danh sách, đi quanh xe: bánh, đèn, cửa ================= */
  const XX = 528, XY = 800, XK = 3.7, TICH = [2.55, 5.05, 7.45]
  Object.assign(CANH, {
    查: {
      lon: 4.1, dat: 846, D: 10.4, vai: { muc: { ai: 'mucnhin', x: 194, them: ['matnhin 查', 'mieng -34:1.2 8 cuoito 10 0'] } }, dien: [],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, r = buoc(vai, the, 'muc', ta, [[2.85, 194, 846], [3.1, 224, 760], [4.0, 850, 760], [4.25, 858, 846], [5.35, 858, 846], [6.0, 800, 946], [11, 800, 946]]); p.nhinRot = 0; this.sau = ta > 2.98 && ta < 4.12
        const DO1 = [[XX - 45 * XK, XY - 25 * XK], [XX + 73 * XK, XY - 43 * XK], [XX + 10 * XK, XY - 50 * XK]], i = ta < 2.95 ? 0 : ta < 5.5 ? 1 : 2, A = [[1.0, 2.5], [4.3, 5.0], [6.05, 7.4]][i], soi = khoang(ta, ...A, 0.2), P = DO1[i], ghi1 = Math.max(...TICH.map((t) => khoang(ta, t - 0.12, t + 0.4, 0.12)))
        // Gõ vào chỗ đang xem hai cái, rồi ghi vào bảng.
        const go = Math.abs(S((ta - A[0]) * 7)); if (soi > 0) { const t = i ? 'T' : 'P', o = m.raSan(p, [i ? -21 : 21, -38]), d = Math.hypot(P[0] - o[0], P[1] - o[1]), xa = i === 2 ? 0 : 34 + 24 * go; tayToi(vai, the, 'muc', t, [P[0] - ((P[0] - o[0]) / d) * xa, P[1] - ((P[1] - o[1]) / d) * xa], soi, { k: 0.45, tr: 1 }) } p.rot += (i ? -8 : 8) * soi
        tay1(p, 'P', { c: [11 + 4 * S(ta * 24), -22], k: 1.2, dai: 56, tr: 1 }, ghi1); tay1(p, 'P', { c: [50, -92 + 4 * S(ta * 10)], k: 0.9, dai: 60 }, khoang(ta, 8.1, 10, 0.2)); this.P = P; this.soi = soi
        p.q += 0.04 * Math.abs(S(ta * 9)) * khoang(ta, 8.1, 9.8, 0.2)
        this.A = nhinTheo('查', vai, the, 'muc', ta < 0.4 || ta > 8 ? null : ghi1 > 0.4 ? m.raSan(p, [0, -10]) : r.dang ? [900 * (i === 1) + 500 * (i === 2), 700] : P, { r: 9.2, y: -60, hinh: ta > 8.1 && ta < 10 ? 'vui' : undefined })
      },
      dung(x) {
        const d = matDat(x, 742), xe = el(null, 'g'), bang1 = el(x.vai.muc.m.gCam, 'g'), g = el(x.truoc, 'g'), m = x.vai.muc.m; m.g.before(xe); m.gCam.before(bang1)
        const than = veVat('xeoto'), BIEU = [cham(0, 0, 5, M.muc) + cham(0, 0, 2.2, M.bac), mien('M-4-4Q3-5 3 0Q3 5-4 4Z', M.nghe) + vach('M5-3L8-4M5.500 0H9M5 3L8 4', M.nghe, 1.4), hop(-4, -5.500, 4, 5.5, 1.5, M.lam) + cham(2, 0.5, 0.9, M.trang)]
        return (ta, the, { hien }) => {
          const h = kep(hien), D = this.D; d(h); if (this.sau) m.g.after(xe); else m.g.before(xe)
          const mo = khoang(ta, 6.3, 7.3, 0.25), den = khoang(ta, 4.4, 5.3, 0.06) * (ta > 4.6 && ta < 4.72 ? 0.2 : 1), vui = ta > 8 && ta < 10
          xe.innerHTML = dat(E(0, 2, 84, 7, NEN_DAM) + than + `<g transform="translate(2 -43)">${[-1, 1].map((s) => (mo > 0.4 && s > 0 ? '' : `<g transform="translate(${s * 13 - 24} 0)" fill="none" stroke="${M.trang}" stroke-width="3" stroke-linecap="round">${vui ? MAT.vui : cham(0, 0, 4.4, M.trang, 'stroke="none"')}</g>`)).join('')}</g>`
            + mien('M4-60H39Q42-40 38-22H4Z', mo > 0.03 ? '#33475a' : 'none') + `<g transform="translate(4 0) scale(${tram(1 - 0.42 * mo)} 1) skewY(${f(14 * mo)})">${mien(goc([[0, -61, 2], [35, -61, 3], [36, -40, 4], [33, -21, 3], [0, -21, 2]]), mo > 0.03 ? '#6fa0c8' : M.lam)}${vach('M0-61V-21H33Q38-42 35-61', '#3d6d92', 1.6)}${hop(4, -53, 13, -50, 1.4, M.trang)}</g>`
            + (den > 0.02 ? `<g opacity="${tram(0.55 * den)}">${mien('M76-49L132-74V-6L76-37Z', '#fbe39a')}</g>` + E(73, -43, 5, 7, '#fff3c4') : ''), XX, XY + 30, XK * nay(h))
          // Bảng ba mục trước bụng, mục nào xong thì tích xanh.
          const kb = hien1(ta, 0.45, D - 0.15); bang1.innerHTML = dat(hop(-24, -25, 24, 24, 3, GO_DAM, vienGiay(2.4)) + hop(-20.5, -20, 20.5, 21, 1.5, M.trang) + hop(-8, -28, 8, -21, 2, M.bac) + BIEU.map((b, i) => { const y = -12.5 + i * 13; return `<g transform="translate(-10 ${y})">${b}</g>` + hop(4, y - 5, 14, y + 5, 1.5, '#e9e2d0') + DO_CANH.dauTich(9.5, y - 1, len(ta, TICH[i], 0.28), 0.1) }).join(''), 0, -16, kb)
          let s = duongNhin([this.A[this.P[0] > m.x ? 1 : 0]], this.P, this.soi, ta, { xa: 74, w: 8 })
          TICH.forEach((t, i) => { const z = Math.min(nay((ta - t - 0.1) / 0.28), 1 - muot((ta - (i < 2 ? t + 1.1 : 9.7)) / 0.25)), Q = [[XX - 45 * XK, 500], [XX + 60 * XK, 520], [XX + 8 * XK, 400]][i]; if (z > 0.02) s += dat(cham(0, 0, 66, M.trang) + DO_CANH.dauTich(0, 2, 1, 0.52), Q[0], Q[1], z) }); g.innerHTML = s
        }
      },
    },
  })

  /* ================= 疑: đĩa cá còn trơ xương, con mèo nhìn đi chỗ khác huýt sáo ================= */
  const xuongCa = () => E(0, 10, 176, 30, '#b9ad95') + E(0, 0, 172, 30, M.trang) + `<ellipse cy="-1" rx="140" ry="20" fill="none" stroke="${M.lam}" stroke-width="5"/>` + vach('M-70-26H88' + [-40, -12, 16, 44].map((a, i) => `M${a}-${26 + [30, 36, 32, 24][i]}Q${a + 12}-26 ${a}-${[2, 0, 2, 6][i]}`).join('') + 'M88-26L122-56M88-26L122 0M122-56Q104-26 122 0', '#e3d9c3', 21) + vach('M-70-26H88' + [-40, -12, 16, 44].map((a, i) => `M${a}-${26 + [30, 36, 32, 24][i]}Q${a + 12}-26 ${a}-${[2, 0, 2, 6][i]}`).join('') + 'M88-26L122-56M88-26L122 0M122-56Q104-26 122 0', '#8d8674', 9) + mien('M-62-62C-100-66-128-44-140-24C-124-4-96 8-62 4C-52-18-52-42-62-62Z', '#5a8fb8', vienGiay(6)) + vach('M-108-38L-94-24M-94-38L-108-24', M.trang, 6)
  Object.assign(CANH, {
    疑: {
      lon: 5, dat: 900, D: 9.4, vai: { meo: { ai: 'conmeo', x: 772, y: 900, lon: 0.74, rieng: 1, them: ['mohoi 3.4 8.9'] }, muc: { ai: 'mucnhin', x: 262, them: ['matnhin 疑', 'mieng -34:1.5 0.9 hau 1.9 0'] } }, dien: ['2.1 meo nhin phai', '6.55 meo nhin xuong', '7.15 meo nhin phai'],
      sua(the, ta, vai) {
        const p = the.muc, q = the.meo, m = vai.muc.m, D = this.D, nghi = len(ta, 1.95, 0.35) * (1 - len(ta, 8.95, 0.3)), gan = khoang(ta, 3.6, 8.7, 0.6), xoa = khoang(ta, 2.3, 8.8, 0.3), tr = khoang(ta, 6.35, 6.95, 0.12); p.nhinRot = 0; p.gx = 0.5 * nghi; p.rot += 5 * nghi + 6 * gan; p.dx += 5 * gan; p.q += 0.03 * nghi
        // Xoa cằm: đầu tua vuốt qua vuốt lại dưới miệng.
        tay1(p, 'T', { c: [-3 + 6 * S(ta * 4.2), -23], k: 1.25, dai: 60, tr: 1 }, xoa); tay1(p, 'P', { c: [30, -16], k: 1.4, dai: 50 }, xoa)
        hienVai(q, ta, 0.35, D); q.nhinRot = 0; if (ta < 2.1) { q.gx = -0.3; q.gy = 0 } const sao1 = khoang(ta, 2.6, 6.2, 0.2) + khoang(ta, 7.3, 8.9, 0.2); q.rot += 5 * len(ta, 2.2, 0.3) + 2.5 * S(ta * 5) * sao1; q.gy = tron(q.gy, -0.5, sao1); q.q += 0.05 * rung(ta, 1.7, 14, 4); q.dy -= 8 * xung(ta, 6.4, 6.65)
        const P = ta < 0.4 ? null : ta < 1.9 ? [512, 770] : ta > 6.3 && ta < 7.0 ? [650, 780] : vai.meo.m.raSan(q, [-10, -66]); this.P = P ?? [512, 770]
        this.A = nhinTheo('疑', vai, the, 'muc', P, { r: [9.4 - 0.8 * nghi, 9.4 + 2.2 * nghi + tr], mi: [0.56 * nghi, 0], y: -59 })
      },
      dung(x) {
        catMon(x.vai.meo, 'truoc'); const d = matDat(x, 790), ban = el(x.truoc, 'g'), g = el(x.truoc, 'g'), vay = el(x.vai.meo.m.gMat, 'g'), CA = xuongCa(), vayCa = (X, Y, a, k = 1) => `<g transform="translate(${X} ${Y}) rotate(${a}) scale(${k})">${mien('M-5.500-3.500Q0-6 5.500-3.500Q6 4 0 6.500Q-6 4-5.500-3.500Z', '#5a8fb8', vienGiay(1.6))}${vach('M-2.500 0Q0 2 2.500 0', '#cfe0ec', 1.2)}</g>`
        return (ta, the, { hien }) => {
          const h = kep(hien), D = this.D, z = hien1(ta, 0.3, D - 0.12, 0.4), m = x.vai.meo.m, R = 6.0; d(h)
          ban.innerHTML = dat(E(0, 6, 190, 14, NEN_DAM) + hop(-150, -100, -122, 6, 6, GO_DAM) + hop(122, -100, 150, 6, 6, GO_DAM) + hop(-186, -122, 186, -92, 12, GO) + `<g transform="translate(0 -138) scale(.96)">${CA}</g>`, 520, 940, z)
          // Vảy cá còn dính quanh mép; một cái rụng ra, "tách" một tiếng.
          const kv = hien1(ta, 0.6, D - 0.25), gx = the.meo.gx * 6; vay.innerHTML = kv > 0.02 ? `<g transform="translate(${f(gx)} 0)">${vayCa(-21, -60, 20, 0.9)}${vayCa(19, -57, -30, 0.8)}${ta < R ? vayCa(-9, -51, 5 + 8 * S(ta * 9) * khoang(ta, 5.2, R, 0.2), 0.95) : ''}</g>` : ''
          let s = duongNhin([this.A[1]], this.P, Math.max(khoang(ta, 0.8, 1.85, 0.25), khoang(ta, 2.2, 6.1, 0.3), khoang(ta, 7.2, 8.9, 0.3)), ta, { xa: ta < 1.9 ? 60 : 120, w: 9 })
          const A = m.raSan(the.meo, [-9 + gx, -51]), u = kep((ta - R) / 0.45); if (ta > R && z > 0.02) s += dat(vayCa(0, 0, 0), tron(A[0], 652, u), tron(A[1], 806, u * u) - 40 * S(u * PI), 3.7 * z, 260 * u) + toe(652, 800, (ta - R - 0.42) / 0.4, { r: 34, d: 44, n: 6, w: 9 })
          // Huýt sáo vu vơ.
          for (let i = 0; i < 6; i++) { const t0 = [2.8, 3.7, 4.6, 5.4, 7.4, 8.0][i], v = (ta - t0) / 1.3; if (v > 0 && v < 1) s += dat(notNhac(i % 3, [M.hong, M.ngoc, M.tia][i % 3]), 890 + 50 * v + 14 * S(v * 8), 540 - 230 * v, 1.0 * Math.min(nay(v / 0.2), muot((1 - v) / 0.3)), 14 * S(ta * 5)) }
          const kh = Math.min(nay((ta - 2.35) / 0.3), 1 - muot((ta - 8.8) / 0.25)); if (kh > 0.02) s += dat(so(0, 0, '?', 210, M.nghe), 250 + 60 * len(ta, 3.6, 0.6), 176 + 8 * S(ta * 4), kh, 8 * S(ta * 2.4)); g.innerHTML = s
        }
      },
    },
  })
}
