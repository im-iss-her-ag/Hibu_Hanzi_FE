/* ĐỘNG TỪ · Vườn, vòng đời: 植 培 播 填 拔 采 插 洒 养 活 死 变 生 落 护   (giao-viec-11.md, V14) */
{
  const { goc, bui, tayMem } = DO_CANH, { E, len, khoang, xung, rung, nin } = DO_CANH.tien, { toe } = DO_CANH.dt

  /* ================= đồ dùng chung: luống đất, đống đất, cây non, xẻng ================= */
  const SANG = '#d6c6a0', LUONG = '#bd9266', LUONG_DAM = '#a47b52', DAT = '#9a6b45', DAT_DAM = '#7a5233', HO = '#4f3320', BONG = '#8a5f38', DA = '#8f9592'
  const LA_NON = '#7faa52', LA_DAM = '#557f3b', LA_MOI = '#a9cf62', NUOC = '#5b9fd0', CR = '#e0772f', CR_DAM = '#bd5c1c'
  const YD = 846
  const viet = (g, s) => { if (g.cu !== s) { g.cu = s; g.innerHTML = s } }
  const lat = (a, b, u) => a.map((v, i) => tron(v, b[i], u))
  const so3 = (v) => v.toFixed(3)
  const dat = (s, X, Y, g = 0, kx = 1, ky = kx) => (Math.abs(kx) <= 0.01 ? '' : `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)}) scale(${so3(kx)} ${so3(ky)})">${s}</g>`)
  /** Đi qua các mốc [giây, giá trị hoặc mảng], êm từng đoạn. */
  const khoa = (t, K) => { if (t <= K[0][0]) return K[0][1]; for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])), a = K[i - 1][1], b = K[i][1]; return Array.isArray(a) ? lat(a, b, u) : tron(a, b, u) } return K.at(-1)[1] }
  const moc = (ta, D) => Math.min(nay(ta / 0.36), muot((D - 0.02 - ta) / 0.3))
  /** Mắt vai ten hướng về điểm P trên sân. */
  const ngo = (vai, the, ten, P, u = 1) => { if (u <= 0) return; const m = vai[ten].m, p = the[ten], [x, y] = m.raSan(p, [0, m.m.y]), d = Math.hypot(P[0] - x, P[1] - y) || 1; p.gx = tron(p.gx, (P[0] - x) / d, u); p.gy = tron(p.gy, (P[1] - y) / d, u) }
  /** Chân đứng trên đất dù thân nghiêng. xoe: chân choãi ra khi ngồi. */
  const chanDung = (p, xoe = 0) => { const g = (p.rot + p.nhinRot) * PI / 180, c = C(g), s = S(g); p.chan = (i, [x, y]) => { x *= 1 + xoe; return [x * c + y * s, y * c - x * s] } }
  const giauTay = (p) => { for (const k of 'TP') p.tay[k] = { c: [phia(k) * 14, -38], k: 0.1, dai: 1, nghi: false } }

  /** Dải đất chung: nền cát, trên mặt là một luống đất nâu. h: độ bung. */
  const daiDat = (x) => {
    const g = x.el(x.sau, 'g'), tren = `M-60 ${YD}Q250 ${YD - 8} 512 ${YD}T1084 ${YD - 2}`
    g.innerHTML = mien(`${tren}V1100H-60Z`, SANG) + mien(`${tren}V918Q800 938 540 924T-60 930Z`, LUONG) + [[60, 884, 9], [178, 906, 7], [330, 880, 8], [486, 902, 10], [610, 913, 7], [868, 900, 9], [968, 880, 7]].map(([a, b, r]) => E(a, b, r, r * 0.7, LUONG_DAM)).join('')
    for (const v of Object.values(x.vai)) v.m.g.style.setProperty('--bong', BONG)
    return (h) => g.setAttribute('transform', `translate(0 ${f((1100 - YD) * (1 - kep(h)))})`)
  }
  /** Đống đất: chân ở (X, Y), rộng w, cao h. */
  const dongDat = (X, Y, w, h, mau = DAT) => (w < 6 || h < 4 ? '' : mien(outline([[X - w / 2, Y, 0.3], [X - w * 0.3, Y - h * 0.68], [X - w * 0.02, Y - h], [X + w * 0.28, Y - h * 0.7], [X + w / 2, Y, 0.3]]), mau) + E(X - w * 0.16, Y - h * 0.4, w * 0.05, w * 0.04, DAT_DAM) + E(X + w * 0.17, Y - h * 0.3, w * 0.04, w * 0.032, DAT_DAM) + E(X + w * 0.02, Y - h * 0.68, w * 0.032, w * 0.026, DAT_DAM))
  /** Mắt của đồ vật: trắng như các cảnh khác. kieu: 'nham', 'mo', 'tron', 'vui', 'chat'. cach: nửa khoảng cách hai mắt. */
  const mat = (x, y, cach, r, kieu, gx = 0, gy = 0, mau = M.trang) => [-1, 1].map((s) => {
    const X = x + s * cach + gx * r * 0.6, Y = y + gy * r * 0.5
    if (kieu === 'mo' || kieu === 'tron') return cham(f(X), f(Y), f(r * (kieu === 'tron' ? 1.3 : 1)), mau)
    const d = kieu === 'vui' ? `M${f(X - r * 1.2)} ${f(Y + r * 0.45)}Q${f(X)} ${f(Y - r * 1.4)} ${f(X + r * 1.2)} ${f(Y + r * 0.45)}` : kieu === 'chat' ? `M${f(X + s * r)} ${f(Y - r)}L${f(X - s * r * 0.8)} ${f(Y)}L${f(X + s * r)} ${f(Y + r)}` : `M${f(X - r * 1.2)} ${f(Y - r * 0.2)}Q${f(X)} ${f(Y + r)} ${f(X + r * 1.2)} ${f(Y - r * 0.2)}`
    return vach(d, mau, f(r * 0.66))
  }).join('')
  /** Chiếc lá gốc ở (0, 0), dài 100 về bên phải. */
  const LA = 'M0 0C18-34 68-44 104-8C76 28 28 30 0 0Z'
  const chiecLa = (x, y, g, k, mau = LA_NON) => dat(mien(LA, mau) + vach('M8-1Q48-7 82-7', LA_DAM, 5), x, y, g, k)
  /** Cây non, gốc (mặt bầu rễ) ở (X, Y). o: g nghiêng, k cỡ chung, lon độ cao thêm, kieu mắt, vui miệng cười, moi [lá mới 1, lá mới 2], bau: có bầu rễ. */
  const cayNon = (X, Y, { g = 0, k = 1, lon = 1, kieu = 'nham', gx = 0, gy = 0, vui = 0, moi = [0, 0], bau = 1 } = {}) => {
    const re = !bau ? '' : mien(outline([[-62, 8], [0, -6], [62, 8], [66, 50], [38, 88], [-2, 98], [-40, 90], [-66, 48]]), '#8a5a34') + vach('M-36 30q-6 18-20 24M2 44q4 24-6 40M34 28q8 16 22 20', '#6a4125', 6) + E(-20, 68, 8, 6, DAT_DAM) + E(28, 62, 7, 5, DAT_DAM)
    const than = vach('M0 16C-6-44 7-104 0-176', DAT_DAM, 24) + chiecLa(3, -78, -18, 1.02) + dat(mien(LA, LA_NON) + vach('M8-1Q48-7 82-7', LA_DAM, 5), -3, -104, 16, -0.94, 0.94)
      + mien(outline([[-6, -322], [46, -306], [88, -276], [96, -228], [78, -180], [36, -154], [-4, -160], [-44, -152], [-84, -180], [-98, -230], [-82, -278], [-48, -308]]), LA_NON)
      + vach('M-70-262q14-22 36-28M50-286q22 10 30 30M-62-190q16 14 36 14M44-178q18-6 28-22', LA_DAM, 8)
      + mat(0, -238, 34, 12, kieu, gx, gy) + (vui < -0.05 ? vach('M-18 -200q9 -11 18 0t18 0', M.trang, 8) : '') + (vui > 0.05 ? vach(`M-20 -204Q0 ${f(-204 + 26 * vui)} 20 -204`, M.trang, 8) : '')
      + chiecLa(16, -312, -52, 1.05 * moi[0], LA_MOI) + dat(mien(LA, LA_MOI) + vach('M8-1Q48-7 82-7', LA_DAM, 5), -22, -308, 46, -1.02 * moi[1], 1.02 * moi[1])
    return dat(re + `<g transform="scale(${so3(1)} ${so3(lon)})">${than}</g>`, X, Y, g, k)
  }
  /** Xẻng: cổ lưỡi ở (X, Y), cán chĩa ngược hướng g độ. cuc: đang có đất trên lưỡi. */
  const xeng = (X, Y, g, k = 1, cuc = 0, dai = 248) => dat((cuc ? `<g transform="translate(34 -20)">${mien(outline([[-40, 14], [-30, -12], [-4, -24], [26, -12], [38, 14], [0, 20]]), DAT_DAM)}</g>` : '') + vach(`M-20 0H${-dai}`, '#a8703c', 14) + vach(`M${-dai - 2}-24V24`, '#7d4f28', 15) + mien(goc([[-34, -26, 8], [18, -32, 10], [74, 0, 14], [18, 32, 10], [-34, 26, 8]]), '#aab4b6') + vach('M-30 0H26', '#7f8c90', 6), X, Y, g, k)

  /* ================= 植: ôm cây non, đặt xuống hố, gạt đất, tưới; cây rùng mình mở mắt ================= */
  const TR = { X: 735, giu: [540, 590], ho: 858, dong: 535 }, GAT = [2.12, 2.72, 3.32]
  /** Bình tưới: thân xanh, vòi dài bên phải, quai trên. */
  const binh = vach('M-48-44C-62-118 34-122 40-48', M.chamDam, 18) + mien(goc([[36, 6, 6], [124, -48, 8], [140, -28, 8], [50, 44, 10]]), M.lam) + mien(goc([[112, -48, 4], [134, -62, 6], [152, -34, 6], [132, -26, 4]]), M.lam) + mien(outline([[-64, -50, 0.5], [0, -58], [60, -50, 0.5], [66, 50, 0.5], [0, 58], [-68, 50, 0.5]]), M.lam) + vach('M-56-20Q0-12 58-20', M.trang, 9)
  Object.assign(CANH, {
    植: {
      lon: 5.5, dat: 860, D: 9.3, vai: { muc: { ai: 'muctinh', x: 252, them: ['mieng -36:1.2 0.5 cuoi 1.75 ngang 6.6 ha 7.15 cuoito 9 0'] } },
      dien: ['1.7 muc mat vui 0.3', '6.65 muc mat tron 0.5', '7.2 muc mat vui 1.8'],
      /** Gốc cây non: [x, y]. */
      goc(t) { const u = muot((t - 0.82) / 0.85); return [tron(TR.giu[0], TR.X, u), tron(TR.giu[1], 838, u) - 74 * S(u * PI) + 6 * S(t * 5) * (1 - len(t, 0.6, 0.3)) + 14 * xung(t, 1.62, 1.95)] },
      nghieng: (t) => 10 * len(t, 1.75, 0.3) * (1 - len(t, 6.2, 0.45)) + 6 * S(t * 34) * khoang(t, 6.02, 6.6, 0.12),
      day: (t) => GAT.reduce((a, b) => a + len(t, b + 0.16, 0.22) / 3, 0),
      /** Bình tưới: [x, y, góc, hiện]. */
      tuoi(t) { const v = len(t, 3.98, 0.45), ra = len(t, 5.7, 0.4), r = khoang(t, 4.42, 5.78, 0.22); return [tron(tron(470, 512, v), 470, ra), tron(tron(780, 668, v), 790, ra), -12 + 42 * r, nay((t - 3.95) / 0.3) * (1 - len(t, 5.95, 0.2))] },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D; nin(m, p, ta, D, 0.4); giauTay(p)
        const dua = khoang(ta, 0.95, 2, 0.3), gat = GAT.reduce((a, b) => a + xung(ta, b + 0.05, b + 0.5), 0), nhay = khoang(ta, 7.15, 8.1, 0.12)
        p.rot += 8 * dua + 6 * gat - 3 * khoang(ta, 4.3, 5.9, 0.3); p.q += 0.06 * dua + 0.04 * gat - 0.04 * xung(ta, 0, 0.8); p.dy -= 9 * Math.abs(S((ta - 7.15) * 6.6)) * nhay; chanDung(p)
        const [X, Y] = this.goc(ta), P = ta < 2 ? [X, Y - 200] : ta < 3.9 ? [tron(TR.dong, TR.X, this.day(ta)), 850] : ta < 6 ? [700, 830] : [TR.X, 560]
        ngo(vai, the, 'muc', P, khoang(ta, 0.1, 7.5, 0.3)); if (ta > 7.4) ngo(vai, the, 'muc', [360, 760], khoang(ta, 7.4, 9.4, 0.3) * 0.25)
      },
      dung(x) {
        const nen = daiDat(x), g = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), t1 = tayMem(x, 'muc'), t2 = tayMem(x, 'muc'), m = x.vai.muc.m, D = this.D, id = maId('tc')
        // Phần bầu rễ xuống quá mép trước của hố thì khuất trong đất.
        el(el(x.sau, 'clipPath', { id }), 'path', { d: `M-100 -100H1124V${TR.ho}H846Q${TR.X} ${TR.ho + 46} 624 ${TR.ho}H-100Z` })
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D), p = the.muc, [X, Y] = this.goc(ta), ng = this.nghieng(ta), d = this.day(ta), uot = len(ta, 4.7, 1)
          // Hố và đống đất bên cạnh.
          let s = E(TR.X, TR.ho + 4, 112 * h, 30 * h, HO) + dongDat(TR.dong - 10 * d, 876, 226 * h * (1 - d * 0.55), 138 * h * (1 - d), DAT)
          const lon = 1 + 0.15 * nay((ta - 6.5) / 0.45), mo = ta > 6.72, vui = len(ta, 6.95, 0.3)
          s += `<g clip-path="url(#${id})">` + cayNon(X, Y, { g: ng, k: k * 1.14, lon, kieu: ta < 6.72 ? 'nham' : ta < 7.25 ? 'tron' : 'vui', gx: mo ? -0.5 : 0, vui, moi: [nay((ta - 6.95) / 0.35), nay((ta - 7.2) / 0.35)] }) + '</g>'
          // Mô đất quanh gốc, tưới thì sẫm lại.
          if (d > 0.01) s += dongDat(TR.X, 884, (150 + 110 * d) * h, (18 + 58 * d) * h, `color-mix(in srgb, #66401f ${Math.round(uot * 100)}%, ${DAT})`)
          // Đất bị gạt bay vào gốc.
          for (const [i, a] of GAT.entries()) for (let j = 0; j < 5; j++) { const u = (ta - a - 0.14 - j * 0.025) / 0.34; if (u <= 0 || u >= 1) continue; const x0 = 566 + j * 9, x1 = TR.X - 70 + j * 24 + i * 6; s += E(tron(x0, x1, u), tron(820 - j * 6, 846, u) - S(u * PI) * (58 + j * 12), 24 - j * 2.2, 20 - j * 1.8, j % 2 ? DAT_DAM : DAT) }
          // Bình tưới và giọt nước rơi xuống gốc.
          const [bx, by, bg, bk] = this.tuoi(ta), rad = (bg * PI) / 180, voi = [bx + 141 * C(rad) + 47 * S(rad), by + 141 * S(rad) - 47 * C(rad)]
          let o = ''
          // Ba tia giọt cong, mọc đúng từ miệng vòi rồi rơi xuống gốc.
          const tu = len(ta, 4.45, 0.3), het = len(ta, 5.62, 0.25)
          if (bk > 0.02 && tu > 0.01 && het < 1) for (const [i, dich] of [700, 736, 768].entries()) o += vach(`M${f(voi[0])} ${f(voi[1])}Q${f(tron(voi[0], dich, 0.62 * tu))} ${f(voi[1] - 6 + i * 6)} ${f(tron(voi[0], dich, tu))} ${f(tron(voi[1], 838, tu * tu))}`, NUOC, 13 - i, `stroke-dasharray="13 21" stroke-dashoffset="${f(-ta * 190 - i * 11)}" opacity="${f((1 - het) * 100) / 100}"`)
          if (ta > 4.8 && ta < 5.9) for (let i = 0; i < 3; i++) o += toe(690 + i * 38, 834, ((ta * 2.6 + i * 0.33) % 1), { n: 3, r: 10, d: 24, w: 7, mau: NUOC, g0: -150, g1: -30 })
          // Tay: một tua võng đỡ bầu rễ, một tua quấn thân cây; rồi gạt đất; rồi cầm quai bình.
          const nghi = m.raSan(p, [40, -12]), om = [X - 6, Y + 122], quan = [X - 8, Y - 56], tha = len(ta, 1.42, 0.3), ve = len(ta, 1.72, 0.3)
          let A = lat(om, quan, tha), vongA = tron(-112, 190, tha), rA = tron(80, 26, tha), g1A = tron(0, 6, tha), xoeA = 0, kA = k
          if (ta > 1.72) {
            const gat = khoa(ta, [[1.72, quan], [2.08, [462, 812]], ...GAT.flatMap((a, i) => [[a + 0.06, [462 + i * 22, 836]], [a + 0.3, [648 + i * 8, 838]], [a + 0.56, i < 2 ? [484 + i * 22, 790] : [610, 790]]]), [4.2, nghi]])
            A = gat; vongA = 190 * (1 - ve); rA = 26; g1A = tron(6, 40, ve); xoeA = khoang(ta, 2.05, 3.85, 0.2); kA = k * (1 - len(ta, 3.95, 0.3))
          }
          t1(the, [21, -34], A, { g0: tron(40, 10, tha), g1: g1A, r: rA, vong: vongA, w: [25, 17], la: 8 * xoeA + 3, xoe: xoeA, k: kA })
          const quai = [bx + 44 * S(rad) + 10, by - 94 * C(rad) + 4], cam = len(ta, 3.95, 0.3), buong = len(ta, 5.95, 0.35)
          let B = [X - 8, Y - 130], kB = k * (1 - len(ta, 1.85, 0.3)), vongB = 185 * (1 - len(ta, 1.75, 0.25)), rB = 26
          if (ta > 1.78 && ta < 3.9) B = lat([X - 8, Y - 130], nghi, len(ta, 1.78, 0.35))
          if (ta >= 3.9) { B = lat(lat(nghi, quai, cam), nghi, buong); kB = k * cam * (1 - buong); vongB = 215 * cam * (1 - buong); rB = 24 }
          t2(the, [20, -46], B, { g0: -14, g1: 8, r: rB, vong: vongB, w: [22, 15], la: 3, k: kB })
          viet(g, s)
          // Bình vẽ sau tay: tay cuộn lấy quai nên quai nằm đè trong vòng cuộn.
          if (bk > 0.02) o = dat(binh, bx, by, bg, bk) + o + vach(`M${f(quai[0] - 26)} ${f(quai[1] - 14)}Q${f(quai[0] + 8)} ${f(quai[1] - 22)} ${f(quai[0] + 16)} ${f(quai[1] + 16)}`, GIAY, 34) + vach(`M${f(quai[0] - 26)} ${f(quai[1] - 14)}Q${f(quai[0] + 8)} ${f(quai[1] - 22)} ${f(quai[0] + 16)} ${f(quai[1] + 16)}`, 'var(--muc)', 24)
          if (ta > 6.95 && ta < 7.6) o += toe(TR.X + 70, 390, (ta - 6.95) / 0.4, { n: 5, r: 20, d: 36, w: 9, g0: -110, g1: 20 }) + toe(TR.X - 74, 400, (ta - 7.2) / 0.4, { n: 5, r: 20, d: 36, w: 9, g0: -200, g1: -70 })
          viet(tr, o)
        }
      },
    },
  })

  /* ================= 拔: kéo ba nhịp, "póc", mực ngã ngửa, củ cà rốt to đáp xuống ================= */
  const KEO = [[1.05, 0.42], [2.02, 0.7], [2.99, 1]], BAT = 4.4, DAP = 5.3
  const CU = { X: 718, Y: 750 }
  /** Củ cà rốt: gốc lá ở (0, 0), chóp nhọn ở y = 292, lá cao 270. xoe: lá ngả theo. */
  const carot = (kieu, mieng, gx, gy, lac) => {
    const la = [[-58, -176, -116], [62, -168, -62], [-26, -216, -102], [30, -222, -78], [2, -240, -90]].map(([a, b, g], i) => {
      const X = a + lac * (1 + i * 0.12), mau = i < 2 ? '#4d7c38' : i < 4 ? '#629244' : '#74a84e'
      return vach(`M0-6Q${f(a * 0.1)} -72 ${f(X)} ${b + 34}`, mau, 17) + dat(mien(LA, mau) + vach('M10-1Q48-7 80-7', '#3d6429', 5), X - C(g * PI / 180) * 34, b + 34 - S(g * PI / 180) * 4, g + lac * 0.25, i < 2 ? 0.92 : 0.98)
    }).join('')
    const cu = mien(outline([[-34, -8], [0, -12], [36, -8], [86, 12], [96, 62], [74, 134], [44, 214], [14, 284, 0.5], [-4, 292, 0.6], [-22, 270], [-52, 200], [-82, 128], [-98, 60], [-86, 12]]), CR) + vach('M-92 92q22 10 40 8M88 112q-20 8-36 4M-62 178q18 10 34 6M50 196q-14 8-28 6M-34 242q10 6 20 4', CR_DAM, 9)
    const mc = mieng === 'cuoi' ? vach('M-22 78Q0 104 22 78', M.trang, 8) : mieng === 'meo' ? vach('M-22 90q11-12 22 0t22 0', M.trang, 8) : mieng === 'o' ? E(0, 88, 10, 13, 'none', `stroke="${M.trang}" stroke-width="7"`) : vach('M-14 86H14', M.trang, 8)
    return `<g transform="scale(1.14 1.22)">${la}</g>` + cu + mat(0, 46, 36, 15, kieu, gx, gy) + mc + (kieu === 'vui' ? E(-66, 74, 16, 10, '#d9542f') + E(66, 74, 16, 10, '#d9542f') : '')
  }
  Object.assign(CANH, {
    拔: {
      lon: 5.5, dat: 862, D: 9.2, vai: { muc: { ai: 'muctinh', x: 365, them: ['mieng -36:1.2 0.7 ngang 1.1 rang 1.75 hau 2.04 rang 2.72 hau 3.01 rang 4.4 ha 5.4 ngang 6.25 cuoito 9 0', 'mohoi 1.8 4.2'] } },
      dien: ['1.1 muc mat chat 0.65', '2.05 muc mat chat 0.65', '3.02 muc mat chat 0.65', '4.05 muc mat chat 0.35', '4.45 muc mat tron 0.8', '6.3 muc mat vui 2.7'],
      keo(t) { return KEO.reduce((a, [b, c]) => a + c * khoang(t, b, b + 0.72, 0.2), 0) },
      /** Củ: [x gốc lá, y gốc lá, góc]. */
      cu(t) {
        if (t < BAT) { const P = this.keo(t), giat = muot((t - 4.05) / 0.35), run = S(t * 40) * 3 * kep(P * 2 - 0.6); return [CU.X - 12 * P - 10 * giat + run, CU.Y - 44 * P - 72 * giat, -7 * P - 8 * giat] }
        const u = kep((t - BAT) / (DAP - BAT)), g = tron(-15, 360, u), c = [tron(704, 800, u) - 130 * S(u * PI), tron(624, 572, u) - 236 * S(u * PI)], a = (g * PI) / 180
        return [c[0] - 10 * S(a), c[1] + 10 * C(a), g]
      },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D; nin(m, p, ta, D, 0.3)
        const P = this.keo(ta), giat = muot((ta - 4.08) / 0.3), nga = muot((ta - BAT) / 0.42), ngoi = muot((ta - 5.05) / 0.45), tho = khoang(ta, 1.75, 2.02, 0.1) + khoang(ta, 2.72, 2.99, 0.1) + khoang(ta, 3.72, 4.02, 0.1)
        const x = khoa(ta, [[0, 365], [BAT - 0.3, 365], [BAT, 404], [BAT + 0.22, 546], [5.05, 546], [5.55, 322]]) - 16 * P * (ta < 4 ? 1 : 0)
        p.dx += (x - m.x) / m.s
        p.rot = ta < BAT ? -20 * P - 25 * giat : tron(tron(-25, -45, nga), -9, ngoi); p.nhinRot = 0
        p.q += 0.05 * P + 0.07 * xung(ta, 3.9, 4.25) + 0.03 * S(ta * 17) * tho - 0.08 * xung(ta, BAT, BAT + 0.35) + 0.16 * rung(ta, BAT + 0.42, 13, 5) + 0.2 * ngoi - 0.02 * S(ta * 9) * khoang(ta, 6.4, 8.8, 0.2)
        p.dy -= 9 * xung(ta, BAT, BAT + 0.42) + 6 * Math.abs(S((ta - 6.4) * 7)) * khoang(ta, 6.4, 7.8, 0.15)
        chanDung(p, 0.75 * ngoi); if (ta > BAT && ta < 5.2) { const bay = nga * (1 - ngoi); p.chan = (i, [a, b]) => [a * (1 + 0.3 * bay), b - (10 + (i % 2) * 8) * bay + 5 * S(ta * 30 + i * 2) * bay] }
        giauTay(p)
        const [cx, cy] = this.cu(ta); ngo(vai, the, 'muc', [cx, cy + 20], khoang(ta, 0.2, 7.2, 0.25))
      },
      dung(x) {
        const nen = daiDat(x), g = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), t1 = tayMem(x, 'muc'), t2 = tayMem(x, 'muc'), t3 = tayMem(x, 'muc'), m = x.vai.muc.m, D = this.D, id = maId('cr')
        const clip = el(el(x.sau, 'clipPath', { id }), 'rect', { x: -100, y: -200, width: 1224, height: 1058 })
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D), p = the.muc, P = this.keo(ta), [cx, cy, cg] = this.cu(ta), trong = ta < BAT
          const thu = trong && P > 0.25 || (ta > 4.05 && trong), kieu = trong ? (thu ? 'chat' : 'mo') : ta < DAP ? 'tron' : ta < 6.25 ? ((ta > 5.55 && ta < 5.68) || (ta > 5.88 && ta < 6) ? 'nham' : 'mo') : 'vui'
          const mieng = trong ? (thu ? 'meo' : 'ngang') : ta < DAP ? 'o' : ta < 6.25 ? 'ngang' : 'cuoi'
          const lac = trong ? 34 * -P + 4 * S(ta * 3) : 30 * rung(ta, DAP, 14, 4) + 5 * S(ta * 2.4)
          let s = ''
          // Hố rỗng còn lại.
          if (!trong) s += E(CU.X, 866, 104, 27, DAT) + E(CU.X, 864, 74, 18, HO)
          const dapq = rung(ta, DAP, 15, 6), than = carot(kieu, mieng, ta > 6.25 ? 0 : -0.8, 0, lac)
          if (trong) s += `<g clip-path="url(#${id})">${dat(than, cx, cy, cg, k)}</g>` + dat(mien(outline([[-134, 14, 0.3], [-104, -8], [-60, 0], [0, 10], [62, -2], [106, -10], [136, 14, 0.3], [0, 26]]), DAT), CU.X, 854, 0, h)
          else s += (ta >= DAP ? E(cx, 866, 80, 13, LUONG_DAM) : '') + dat(than, cx, cy + 298 * Math.max(0, 0.1 * dapq), cg, k * (1 + 0.08 * dapq), k * (1 - 0.1 * dapq))
          // Đất nứt dần theo từng nhịp kéo.
          if (trong) { const NUT = ['M606 866l-44 12l-20-6l-30 16', 'M832 868l40 14l26-6l34 14', 'M640 884l-20 22l8 16', 'M790 886l22 20l-6 18', 'M606 854l-50-2', 'M838 854l48-6']; for (let i = 0; i < NUT.length; i++) { const u = len(ta, KEO[Math.floor(i / 2)][0] + 0.1, 0.25); if (u > 0.01) s += vach(NUT[i], HO, f(10 * u)) } }
          viet(g, s)
          // Tay: hai tua quấn lấy chùm lá.
          const a = (cg * PI) / 180, tren = (d) => [cx + d * S(a), cy - d * C(a)], om = len(ta, 0.1, 0.55), nghi = m.raSan(p, [40, -12]), tha = len(ta, BAT, 0.14), ve = len(ta, 5.25, 0.35)
          const chong = (s) => [m.raSan(p, [0, 0])[0] + s * 196 + 8 * S(ta * 3), 846], vung = (i) => m.raSan(p, [i ? 62 : 52, i ? -92 + 6 * S(ta * 22) : -62 + 8 * S(ta * 22 + 2)])
          const A0 = lat(nghi, tren(72), om), B0 = lat(nghi, tren(128), om)
          const A = ta < BAT ? A0 : lat(lat(A0, vung(0), tha), chong(1), ve), B = ta < BAT ? B0 : lat(lat(B0, vung(1), tha), chong(1), ve)
          const kk = k
          t1(the, [21, -34], A, { g0: tron(ta < BAT ? 12 : -10, 10, ve), g1: tron(tron(8, -40, tha), 40, ve), r: 30, vong: 185 * om * (1 - tha) - 70 * ve, w: [25, 17], la: 4, k: kk })
          t2(the, [20, -46], B, { g0: -18, g1: tron(6, -60, tha), r: 28, vong: -175 * om * (1 - tha), w: [22, 15], la: 3, k: kk * (1 - ve) })
          const T = khoang(ta, BAT, 5.4, 0.14), nT = m.raSan(p, [-40, -12])
          t3(the, [-21, -34], lat(lat(nT, m.raSan(p, [-48, -88 + 7 * S(ta * 22)]), T), chong(-1), ve), { g0: tron(200, 170, ve), g1: tron(245, 140, ve), r: 30, vong: 70 * ve, w: [24, 16], la: 5, k: Math.max(T, k * len(ta, BAT, 0.15)) })
          // Póc: tia toé, đất văng, bụi lúc ngã và lúc củ đáp.
          let o = toe(CU.X, 822, (ta - BAT) / 0.4, { n: 9, r: 88, d: 92, w: 15, g0: -190, g1: 10 }) + bui(cx, 866, (ta - DAP) / 0.6, 1.4, 1, '#cdb78c') + bui(CU.X - 180, 866, (ta - DAP) / 0.6, 1.1, -1, '#cdb78c') + bui(260, 866, (ta - BAT - 0.42) / 0.55, 1.2, -1, '#cdb78c')
          for (let i = 0; i < 11; i++) { const u = (ta - BAT) / (0.55 + (i % 3) * 0.1); if (u <= 0 || u >= 1) continue; const vx = -200 + i * 40; o += E(CU.X + vx * u, 848 - (200 + (i % 4) * 60) * S(u * PI) + 14 * u, (17 - (i % 3) * 4) * (1 - u * 0.4), (14 - (i % 3) * 3) * (1 - u * 0.4), i % 2 ? DAT : DAT_DAM) }
          viet(tr, o)
        }
      },
    },
  })

  /* ================= đồ dùng thêm ================= */
  const { sao } = DO_CANH, { datChan } = DO_CANH.tien, { vetGio, buoc } = DO_CANH.dt
  /** Chót tua vắt đè lên cán, cuống, quai: cho thấy là đang giữ. */
  const vat1 = (X, Y, g = 0, k = 1) => dat(vach('M-24-18Q10-24 15 15', GIAY, 33) + vach('M-24-18Q10-24 15 15', 'var(--muc)', 23), X, Y, g, k)
  /** Vẽ lại cánh tay (đường d của tayMem) lên trên đồ đạc. */
  const tayTren = (d) => (d ? mien(d, 'var(--muc)') : '')
  const giot = (x, y, r, g = 0, m = NUOC) => (r < 1 ? '' : dat(mien('M0-19C8-7 11 1 11 6a11 11 0 1 1-22 0C-11 1-8-7 0-19Z', m, `stroke="${M.trang}" stroke-width="3"`), x, y, g, r / 11))
  const vuongVai = (m, p, [a, b]) => m.raSan(p, [a, b])

  /* ================= 培: gió xô cây nghiêng, hai tua vun đất từ hai bên, cây đứng vững ================= */
  const VUN = [[1.85, 0], [2.6, 1], [3.35, 0], [4.1, 1]], GOC = [705, 852]
  Object.assign(CANH, {
    培: {
      lon: 5.5, dat: 860, D: 8.6, vai: { muc: { ai: 'muctinh', x: 236, them: ['mieng -36:1.2 0.6 ha 1.7 ngang 5.9 cuoi 6.5 cuoito 8.4 0'] } },
      dien: ['0.5 muc mat tron 1', '5.25 muc mat chat 0.5', '6.5 muc mat vui 2.1'],
      day: (t) => VUN.reduce((a, [b]) => a + len(t, b + 0.24, 0.26) / 4, 0),
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D; nin(m, p, ta, D, 0.4); giauTay(p)
        const vun = VUN.reduce((a, [b]) => a + xung(ta, b + 0.05, b + 0.65), 0), vo = xung(ta, 5.1, 5.4) + xung(ta, 5.4, 5.7)
        p.rot += 6 * vun + 5 * vo; p.q += 0.04 * vun + 0.05 * vo - 0.05 * xung(ta, 6.5, 7); p.dy -= 7 * Math.abs(S((ta - 6.6) * 6.5)) * khoang(ta, 6.6, 7.5, 0.12); chanDung(p)
        ngo(vai, the, 'muc', ta < 5.1 ? [GOC[0], 620] : [GOC[0], 800], khoang(ta, 0.1, 6.3, 0.25))
      },
      dung(x) {
        const nen = daiDat(x), tr = x.el(x.truoc, 'g'), t1 = tayMem(x, 'muc'), t2 = tayMem(x, 'muc'), m = x.vai.muc.m, D = this.D
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D), p = the.muc, d = this.day(ta), [X, Y] = GOC
          const gio = khoang(ta, 0, 1.75, 0.3), gio2 = khoang(ta, 5.85, 7.1, 0.25)
          const ng = 25 * (1 - d) + 4.5 * S(ta * 7.5) * (1 - d) * (0.4 + 0.6 * gio) + 3.2 * S(ta * 15) * gio2, vo = xung(ta, 5.1, 5.4) + xung(ta, 5.4, 5.7)
          const kieu = ta < 4.6 ? 'tron' : ta < 5.85 ? 'mo' : ta < 6.45 ? 'nham' : ta < 6.9 ? 'nham' : 'vui'
          let s = ''
          // Hai đống đất nhỏ hai bên, vơi dần theo từng lượt vun.
          for (const i of [0, 1]) { const con = 1 - VUN.filter((v) => v[1] === i).reduce((a, [b]) => a + len(ta, b + 0.05, 0.3) / 2, 0); s += dongDat(i ? 900 : 532, 878, 120 * con * h, 70 * con * h, DAT) }
          s += cayNon(X, Y, { g: ng, k: k * 1.14, bau: 0, kieu, vui: ta < 4.6 ? -1 : len(ta, 6.6, 0.3), gx: ta < 4.6 ? -0.5 : 0, moi: [0, 0] })
          s += dongDat(X, 882, (170 + 140 * d) * h, (22 + 72 * d - 8 * vo) * h)
          // Cục đất được đầu tua đẩy vào gốc.
          const A = [], nghi = m.raSan(p, [40, -12])
          for (const i of [0, 1]) {
            const K = [[0, nghi]]; for (const [b, ben] of VUN) if (ben === i) K.push([b, i ? [920, 842] : [482, 846]], [b + 0.4, i ? [806, 848] : [604, 848]], [b + 0.66, i ? [900, 790] : [520, 800]])
            K.push([5.1, i ? [790, 772] : [624, 772]], [5.25, i ? [762, 806] : [650, 806]], [5.4, i ? [790, 764] : [624, 764]], [5.55, i ? [762, 806] : [650, 806]], [5.75, i ? [800, 770] : [610, 770]], [6.2, nghi]); K.sort((a, b) => a[0] - b[0]); A.push(khoa(ta, K))
          }
          for (const [b, i] of VUN) { const u = (ta - b) / 0.42; if (u <= 0 || u >= 1.15) continue; const tip = A[i]; s += dongDat(tip[0] + (i ? -34 : 34), 878, 92 * (1 - kep(u - 0.75, 0, 0.4) * 2), 54 * (1 - kep(u - 0.75, 0, 0.4) * 2)) }
          const ra = len(ta, 1.3, 0.5), ve = len(ta, 5.85, 0.4), dang = ra * (1 - ve), kk = k * (1 - len(ta, 6.1, 0.15))
          t1(the, [21, -34], A[0], { g0: tron(40, 62, dang), g1: tron(0, 14, dang), w: [25, 17], la: 9, xoe: dang, k: kk })
          t2(the, [20, -46], A[1], { g0: tron(20, -34, dang), g1: tron(0, 142, dang), w: [23, 16], la: 9, xoe: dang, k: kk, cong: 0.46 })
          viet(tr, s + vetGio(470, 330, 500, 330, ta, gio * h, { n: 7, day: 11 }) + vetGio(470, 330, 500, 330, ta, gio2 * h, { n: 6, day: 11 })
            + (gio > 0.05 ? chiecLa(360 + ((ta * 330) % 620), 420 + 46 * S(ta * 6), 30 + ta * 200, 0.5 * gio * h, LA_DAM) : '')
            + (ta > 0.4 && ta < 3.4 ? giot(X + 40 + 90 * S(ng * PI / 180) + 90, 540 + 20 * ((ta * 1.6) % 1), 11 * (1 - ((ta * 1.6) % 1) * 0.4), 0, '#8cc3e8') : '')
            + toe(652, 804, (ta - 5.25) / 0.3, { n: 5, r: 26, d: 40, w: 10, g0: -170, g1: -60 }) + toe(766, 804, (ta - 5.55) / 0.3, { n: 5, r: 26, d: 40, w: 10, g0: -120, g1: -10 })
            + (ta > 5.95 && ta < 6.6 ? `<g opacity="${f((1 - (ta - 5.95) / 0.65) * 100) / 100}">` + [[0, 0, 22], [28, -14, 17], [52, -34, 12]].map(([a, b, r]) => cham(f(820 + a + 40 * (ta - 5.95)), f(640 + b - 20 * (ta - 5.95)), r, M.trang)).join('') + '</g>' : ''))
        }
      },
    },
  })

  /* ================= 填: cắt ngang cái hố, năm xẻng đất, nhảy lên giẫm phẳng ================= */
  const HX = 782, MD = 760, DAY = 930, XUC = [[0.9, 0.98], [1.9, 0.92], [2.84, 0.84], [3.7, 0.76], [4.48, 0.66]]
  const LONG = `M626 ${MD}C636 846 648 912 690 ${DAY - 2}Q${HX} ${DAY + 12} 874 ${DAY - 2}C916 912 928 846 938 ${MD}Z`
  const NHAY = [[5.2, 5.75], [5.75, 6.2], [6.2, 6.65]]
  Object.assign(CANH, {
    填: {
      lon: 5.3, dat: MD, D: 9.2, vai: { muc: { ai: 'muctinh', x: 228, the: { T: 'ep', P: 'ep' }, them: ['mieng -36:1.2 0.4 ha 0.95 ngang 5.2 ha 6.7 cuoito 9 0', ] } },
      dien: ['0.4 muc mat tron 0.5', '5.7 muc mat chat 0.25', '6.15 muc mat chat 0.25', '6.6 muc mat chat 0.3', '7.2 muc mat vui 2'],
      day: (t) => XUC.reduce((a, [b, d]) => a + len(t, b + 0.8 * d, 0.14) / 5, 0),
      ngon: (t) => 70 * len(t, XUC[4][0] + 0.8 * XUC[4][1], 0.14) - NHAY.reduce((a, [, b]) => a + 70 / 3 * len(t, b - 0.02, 0.08), 0),
      /** Cổ lưỡi xẻng: [x, y, góc]. */
      xeng(t) {
        const K = [[0, [520, 664, 36]]]; for (const [a, d] of XUC) K.push([a, [520, 664, 36]], [a + 0.3 * d, [556, 724, 38]], [a + 0.46 * d, [548, 620, 8]], [a + 0.64 * d, [624, 580, 26]], [a + 0.86 * d, [586, 620, 32]]); K.push([5.2, [526, 656, 36]]); return khoa(t, K)
      },
      /** Chân mực: [x, y]. */
      cho(t) { let X = 228, Y = MD; const n = this.ngon(t); for (const [i, [a, b]] of NHAY.entries()) if (t >= a) { const u = kep((t - a) / (b - a)); X = i ? HX : tron(228, HX, muot(u)); const n0 = i ? this.ngon(a) : 0; Y = tron(MD - n0, MD - (t < b ? this.ngon(a + 0.01) : n), u) - (i ? 48 : 56) * S(u * PI) } return [X, t >= NHAY[2][1] ? MD - n : Y] },
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D; nin(m, p, ta, D, 0.3); const [X, Y] = this.cho(ta)
        const xuc = XUC.reduce((a, [b, d]) => a + xung(ta, b + 0.02 * d, b + 0.5 * d), 0), hat = XUC.reduce((a, [b, d]) => a + xung(ta, b + 0.45 * d, b + 0.9 * d), 0)
        p.dx += (X - m.x) / m.s; p.dy += (Y - m.y) / m.s; p.rot += 8 * xuc - 6 * hat; p.q += 0.05 * xuc - 0.04 * hat
        for (const [, b] of NHAY) p.q += 0.14 * rung(ta, b, 17, 9)
        const nhun = khoang(ta, 7.15, 8.3, 0.15); p.q += 0.09 * Math.max(0, S((ta - 7.15) * 11)) * nhun; p.dy -= 5 * Math.max(0, -S((ta - 7.15) * 11)) * nhun; chanDung(p)
        if (ta < 5.25) giauTay(p)
        ngo(vai, the, 'muc', ta < 5.2 ? [HX, 880] : [HX, 840], 0.55 * khoang(ta, 0.1, 5.1, 0.2)); if (ta > 7 && ta < 8.3) ngo(vai, the, 'muc', [HX, 900], khoang(ta, 7, 8.3, 0.2))
      },
      dung(x) {
        const nen = x.el(x.sau, 'g'), g = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), t1 = tayMem(x, 'muc'), t2 = tayMem(x, 'muc'), m = x.vai.muc.m, D = this.D, id = maId('lh')
        m.g.style.setProperty('--bong', BONG)
        el(el(x.sau, 'clipPath', { id }), 'path', { d: LONG })
        // Mặt cắt: lớp đất trên, lớp đất sâu, sỏi; cái hố khoét xuống.
        nen.innerHTML = mien(`M-60 ${MD}H1084V1100H-60Z`, LUONG) + mien(`M-60 964Q260 940 520 970T1084 954V1100H-60Z`, LUONG_DAM) + vach(`M-60 ${MD + 3}H626M938 ${MD + 3}H1084`, DAT, 12)
          + [[80, 830, 24], [230, 906, 15], [396, 846, 19], [486, 920, 11], [986, 850, 17], [1000, 926, 23], [140, 990, 14], [760, 990, 18], [420, 1000, 10]].map(([a, b, r]) => E(a, b, r, r * 0.66, DA)).join('') + mien(LONG, HO)
        return (ta, the, { hien }) => {
          const h = kep(hien), k = moc(ta, D), p = the.muc, f1 = this.day(ta), muc = DAY - (DAY - MD) * f1, n = this.ngon(ta)
          for (const e of [nen, g]) e.setAttribute('transform', `translate(0 ${f((1100 - MD) * (1 - h))})`)
          let s = `<g clip-path="url(#${id})">` + (f1 > 0.01 ? mien(`M600 ${muc + 8}Q${HX} ${f(muc - 18 * (1 - f1 * f1))} 964 ${muc + 8}V1000H600Z`, DAT) + [[710, 46, 9], [852, 70, 11], [770, 104, 8], [680, 130, 10], [882, 24, 7]].map(([a, b, r]) => (muc + b < DAY ? E(a, muc + b, r, r * 0.7, DAT_DAM) : '')).join('') : '') + '</g>'
          if (n > 2) s += dongDat(HX, MD + 6, 330, n + 6)
          // Mắt của cái hố nổi lên theo mặt đất.
          const lo = ta < 5.0, roi = XUC.some(([b, d]) => ta > b + 0.8 * d && ta < b + 0.8 * d + 0.24), giam = NHAY.some(([, b]) => ta > b && ta < b + 0.18), Ym = DAY - 36 - f1 * (DAY - 36 - MD - 46) + 10 * NHAY.reduce((a, [, b]) => a + xung(ta, b, b + 0.2), 0)
          const kieu = roi || giam ? 'chat' : lo ? 'mo' : ta < 7.1 ? 'nham' : 'vui'
          s += mat(HX, Ym, 48, 17, kieu, lo ? -0.8 : 0, lo ? -0.8 : 0)
          if (lo && !roi) s += vach(`M${HX - 74} ${f(Ym - 20)}L${HX - 32} ${f(Ym - 34)}M${HX + 74} ${f(Ym - 20)}L${HX + 32} ${f(Ym - 34)}`, M.trang, 8)
          s += lo ? vach(`M${HX - 20} ${f(Ym + 30)}q10-12 20 0t20 0`, M.trang, 8) : ta > 7.1 ? vach(`M${HX - 22} ${f(Ym + 24)}Q${HX} ${f(Ym + 46)} ${HX + 22} ${f(Ym + 24)}`, M.trang, 8) : ''
          viet(g, s)
          // Đống đất vơi dần, xẻng, đất bay.
          const vo = XUC.reduce((a, [b, d]) => a + len(ta, b + 0.28 * d, 0.14) / 5, 0)
          let o = dongDat(546, MD + 6, 164 * (1 - 0.5 * vo) * h * (vo > 0.98 ? 0 : 1), 150 * (1 - vo) * h, DAT)
          const [bx, by, bg] = this.xeng(ta), a = (bg * PI) / 180, co = k * (1 - len(ta, 5.12, 0.18)), cuc = XUC.some(([b, d]) => ta > b + 0.3 * d && ta < b + 0.56 * d)
          const cam = [52, 170].map((l) => [bx - C(a) * l * co, by - S(a) * l * co])
          const A = t1(the, [21, -34], cam[0], { g0: 20, g1: 60, w: [25, 17], la: 4, k: co }), B = t2(the, [22, -28], cam[1], { g0: -10, g1: 30, w: [22, 15], la: 4, k: co })
          if (co > 0.02) o += tayTren(B) + tayTren(A) + xeng(bx, by, bg, co * 1.4, cuc, 140) + cam.map(([X, Y]) => vat1(X, Y, bg, co)).join('')
          for (const [b, d] of XUC) { const u = (ta - b - 0.54 * d) / (0.28 * d); if (u > 0 && u < 1) for (let j = 0; j < 6; j++) { const v = kep(u * 1.14 - j * 0.028), dich = 730 + j * 22; o += E(tron(700, dich, v), tron(604, DAY - (DAY - MD) * this.day(b) - 8, v * v) - (120 + j * 9) * S(v * PI), 30 - j * 2.4, 26 - j * 2.2, j % 2 ? DAT_DAM : DAT) } }
          for (const [b, d] of XUC) { const t0 = b + 0.82 * d, Y = DAY - (DAY - MD) * this.day(t0 + 0.14); o += toe(HX, Y - 10, (ta - t0) / 0.3, { n: 7, r: 70, d: 50, w: 12, g0: -180, g1: 0 }) }
          for (const [, b] of NHAY) o += bui(HX - 130, MD, (ta - b) / 0.45, 1, -1, '#cdb78c') + bui(HX + 130, MD, (ta - b) / 0.45, 1, 1, '#cdb78c')
          if (ta > 6.7 && ta < 7.5) o += toe(HX, MD - 4, (ta - 6.7) / 0.4, { n: 4, r: 160, d: 60, w: 10, g0: -200, g1: 20 })
          viet(tr, o)
        }
      },
    },
  })

  /* ================= 洒: nhúng đầu tua vào chậu, vẩy giọt li ti lên khóm hoa ================= */
  const VAY = [1.52, 1.98, 3.2, 4.45], NGON = [648, 548]
  const HOA = [{ X: 668, Y: 588, ra: -40, c: '#d4607f', t: '#8c2f4c' }, { X: 792, Y: 472, ra: 16, c: '#dda033', t: '#7c4326' }, { X: 902, Y: 608, ra: 6, c: '#8a4a7c', t: '#4f2a48' }]
  const bong = (X, Y, q, kieu, ru) => dat([0, 1, 2, 3, 4, 5].map((i) => { const a = i * PI / 3 + 0.3; return E(C(a) * 50, S(a) * 50, 39 - 8 * ru, 39 - 8 * ru, q.c) }).join('') + cham(0, 0, 48, q.t) + mat(0, -5, 19, 10, kieu) + (kieu === 'vui' ? vach('M-14 17Q0 30 14 17', M.trang, 7) : ''), X, Y, ru * q.ra * 0.8)
  Object.assign(CANH, {
    洒: {
      lon: 5.5, dat: 860, D: 8.8, vai: { muc: { ai: 'muctinh', x: 238, them: ['mieng -36:1.2 0.4 cuoi 5.55 hau 6.3 cuoito 8.6 0'] } },
      dien: ['5.72 muc mat chat 0.65', '6.45 muc mat vui 2.2'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D; nin(m, p, ta, D, 0.4); giauTay(p, 'P')
        const nhung = khoang(ta, 0.55, 1.25, 0.2) + khoang(ta, 2.45, 2.85, 0.18) + khoang(ta, 3.7, 4.1, 0.18), quat = VAY.reduce((a, b) => a + xung(ta, b - 0.14, b + 0.22), 0)
        p.rot += 7 * nhung - 5 * quat; p.q += 0.03 * nhung - 0.035 * quat - 0.05 * xung(ta, 5.72, 6.1); p.rot -= 6 * xung(ta, 5.72, 6.3); chanDung(p)
        ngo(vai, the, 'muc', ta < 1.3 ? [505, 790] : ta < 5.2 ? [780, 600] : [430, 560], khoang(ta, 0.2, 5.65, 0.2)); if (ta > 6.4) ngo(vai, the, 'muc', [800, 600], khoang(ta, 6.4, 8.8, 0.3) * 0.8)
      },
      dung(x) {
        const nen = daiDat(x), g = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), t1 = tayMem(x, 'muc'), m = x.vai.muc.m, D = this.D
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D), p = the.muc
          const ru = 1 - (len(ta, 1.85, 0.5) + len(ta, 3.55, 0.45) + len(ta, 4.8, 0.45)) / 3, no = len(ta, 5.15, 0.4)
          let s = ''
          const goc3 = [798, 872], dau = HOA.map((q, i) => { const lac = 4 * S(ta * 3 + i * 2) * (1 - ru) + 12 * VAY.reduce((a, b) => a + rung(ta, b + 0.45 + i * 0.04, 22, 7), 0); return [q.X + q.ra * ru + lac, q.Y + 96 * ru] })
          for (const [i, [X, Y]] of dau.entries()) s += vach(`M${goc3[0] + (i - 1) * 20} ${goc3[1]}Q${f(goc3[0] + (i - 1) * 34)} ${f(Y - 40 - 40 * ru)} ${f(X)} ${f(Y)}`, LA_DAM, 17)
          s += chiecLa(792, 846, -148, 1.05, LA_DAM) + dat(mien(LA, LA_NON), 806, 850, -30, 1.1, 1.1) + chiecLa(800, 864, -172, 0.9) + chiecLa(806, 866, -8, 0.85)
          for (const [i, [X, Y]] of dau.entries()) s += bong(X, Y, HOA[i], no > 0.5 ? 'vui' : 'nham', ru * (1 - no))
          viet(g, dat(s, goc3[0], goc3[1], 0, h) && `<g transform="translate(${goc3[0]} ${goc3[1]}) scale(${so3(Math.max(0.001, k))}) translate(${-goc3[0]} ${-goc3[1]})">${s}</g>`)
          // Tay: nhúng, vẩy (quất nhanh), nhúng lại; cuối cùng vẩy ngược trúng mặt mình.
          const nghi = m.raSan(p, [40, -12]), nhung = [506, 800], lay = [456, 672]
          const A = khoa(ta, [[0.3, nghi], [0.72, nhung], [0.9, [486, 802]], [1.05, [526, 802]], [1.18, nhung], [1.4, lay], [1.56, NGON], [1.76, [500, 660]], [2.02, NGON], [2.2, [540, 640]], [2.55, nhung], [2.8, [520, 802]], [3.05, lay], [3.24, NGON], [3.45, [560, 640]], [3.78, nhung], [4.05, [490, 802]], [4.28, lay], [4.49, NGON], [4.8, [540, 640]], [5.2, [520, 600]], [5.4, [560, 540]], [5.56, [430, 590]], [5.9, [440, 660]], [6.6, nghi]])
          const v = khoang(ta, 0.3, 6.3, 0.3), w = VAY.reduce((a, b) => a + xung(ta, b - 0.12, b + 0.16), 0) + xung(ta, 5.42, 5.7)
          t1(the, [21, -34], A, { g0: tron(20, -8, kep(w)), g1: tron(tron(0, 80, v), -38, kep(w)), w: [25, 16], la: 10, xoe: v * 0.9, k: k * (1 - len(ta, 6.7, 0.2)) })
          // Chậu nước đứng trước, đầu tua nhúng vào thì khuất trong chậu.
          const sanh = VAY.concat([5.56]).reduce((a, b) => a + rung(ta, b - 0.2, 20, 5), 0) + (khoang(ta, 0.75, 1.2, 0.1) + khoang(ta, 2.55, 2.85, 0.1) + khoang(ta, 3.8, 4.05, 0.1)) * S(ta * 18)
          let o = dat(E(0, -96, 90, 20, '#dfe9ec') + E(0, -94, 77, 14, NUOC) + vach(`M-50 ${f(-95 + 4 * sanh)}q14-7 28 0t28 0t28 0`, '#a9d3ea', 6) + mien('M-90-96C-84-30-60 0 0 0S84-30 90-96Q45-72 0-72T-90-96Z', '#e4edef') + vach('M-78-52Q0-24 78-52', M.lam, 13) + vach('M-90-96Q0-64 90-96', M.lam, 9), 505, 874, 0, h * 1.18)
          if (Math.abs(sanh) > 0.25 && ta < 4.2) o += giot(452, 752 - 22 * Math.abs(sanh), 9, -30) + giot(560, 758 - 18 * Math.abs(sanh), 8, 30)
          // Giọt li ti toả hình quạt.
          for (const [j, t0] of VAY.entries()) for (let i = 0; i < 14; i++) {
            const u = (ta - t0 - ((i * 5) % 14) * 0.02) / (0.46 + (i % 4) * 0.06), dich = i < 9 ? [dau[i % 3][0] - 46 + ((i * 41 + j * 17) % 92), dau[i % 3][1] - 34 + ((i * 29) % 52)] : [610 + ((i * 97 + j * 53) % 360), 866 + (i % 3) * 12]
            if (u > 0 && u < 1) { const cao = 50 + ((i * 53 + j * 31) % 150), a = tron(NGON[0], dich[0], u), b = tron(NGON[1], dich[1], u * u) - cao * S(u * PI), g1 = Math.atan2(2 * u * (dich[1] - NGON[1]) - cao * PI * C(u * PI), dich[0] - NGON[0]) * 180 / PI; o += giot(a, b, (11 + (i % 3) * 3) * Math.min(1, 0.25 + u * 3.5), g1 - 90 + 180) }
            else if (u >= 1 && u < 1.5) o += toe(dich[0], dich[1], (u - 1) / 0.5, { n: 3, r: 8, d: 22, w: 7, mau: NUOC, g0: -160, g1: -20 })
          }
          // Giọt còn đọng trên cánh hoa, long lanh.
          if (no > 0.3) for (const [i, [a, b]] of [[0, [-34, -30]], [1, [40, -28]], [1, [-22, 40]], [2, [28, 34]]]) o += giot(dau[i][0] + a * 1.3, dau[i][1] + b * 1.3, 14 * nay((ta - 5.3) / 0.3) * k) + cham(f(dau[i][0] + a * 1.3 - 4), f(dau[i][1] + b * 1.3 + 3), 4, M.trang)
          if (ta > 6 && ta < 8.3) o += sao(720, 394, 24 * Math.max(0, S(ta * 6)) * k, M.trang) + sao(958, 534, 22 * Math.max(0, S(ta * 6 + 2.4)) * k, M.trang)
          // Vài giọt trúng mặt mình.
          const P = [[-28, -64], [24, -42], [38, -68], [-20, -30]]
          for (const [i, q] of P.entries()) { const u = (ta - 5.54 - i * 0.04) / 0.22; if (u <= 0 || ta > 7.4) continue; const den = m.raSan(p, q), troi = Math.max(0, ta - 6.5) * 60; o += u < 1 ? giot(tron(440, den[0], u), tron(590, den[1], u) - 50 * S(u * PI), 10, -90) : giot(den[0], den[1] + troi, 9 * (1 - len(ta, 7, 0.4))) + (i < 2 ? toe(den[0], den[1], (u - 1) / 1.4, { n: 5, r: 14, d: 22, w: 6, mau: '#8cc3e8' }) : '') }
          viet(tr, o)
        }
      },
    },
  })

  /* ================= 播: đi dọc luống, vung hạt thành hàng, mầm nhú lần lượt ================= */
  const VUNG = [1.05, 2.05, 3.05, 4.05], HANG = (n) => 340 + 39 * n, DI = [[0.75, 226, 852], [5.25, 640, 852]]
  const TUI = 'M-9-5Q0-2 9-6L7 4C16 10 23 22 23 32C23 42 14 46 0 46S-23 42-23 32C-23 22-16 10-7 4Z'
  Object.assign(CANH, {
    播: {
      lon: 5.5, dat: 852, D: 9.6, vai: { muc: { ai: 'muctinh', x: 226, them: ['mieng -36:1.2 0.5 cuoi 5.3 ngang 6.4 ha 7.4 cuoito 9.4 0'] } },
      dien: ['7.5 muc mat vui 2'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D; nin(m, p, ta, D, 0.2); giauTay(p)
        buoc(vai, the, 'muc', ta, DI, { dai: 30, nhin: 0 })
        const vung = VUNG.reduce((a, b) => a + xung(ta, b - 0.05, b + 0.45), 0), ngoai = khoang(ta, 5.3, 9.6, 0.3)
        p.rot += 6 * vung - 5 * ngoai * (1 - len(ta, 7.4, 0.3)); p.gx = tron(tron(p.gx, 0.9, khoang(ta, 0.4, 5.3, 0.3)), -1, ngoai * (1 - len(ta, 8.4, 0.4))); p.gy = tron(p.gy, 0.5, khoang(ta, 1.2, 8.4, 0.3))
        p.dy -= 9 * Math.abs(S((ta - 7.55) * 6.4)) * khoang(ta, 7.55, 8.8, 0.12)
      },
      dung(x) {
        const nen = daiDat(x), tr = x.el(x.truoc, 'g'), tuiG = x.el(x.truoc, 'g'), t1 = tayMem(x, 'muc'), t2 = tayMem(x, 'muc'), t3 = tayMem(x, 'muc'), m = x.vai.muc.m, D = this.D
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D), p = the.muc, B = m.raSan(p, [0, 0])
          let o = h < 0.01 ? '' : `<g transform="translate(0 ${f(220 * (1 - h))})">${mien('M-60 884Q512 866 1084 882V936Q512 952-60 938Z', DAT)}${vach('M-60 886Q512 872 1084 884', DAT_DAM, 11)}</g>`
          // Tay vung theo vòng cung: từ thấp trước bụng lên cao phía trước.
          const thap = [B[0] + 112, 778], cao = [B[0] + 236, 560], giua = [B[0] + 168, 742]
          const K = [[0.4, thap]]; for (const a of VUNG) K.push([a, thap], [a + 0.14, [B[0] + 222, 690]], [a + 0.3, cao], [a + 0.55, [B[0] + 250, 590]], [a + 0.85, giua])
          const v = khoang(ta, 0.45, 5.25, 0.3), reo = khoang(ta, 7.45, 9.6, 0.25)
          let A = khoa(ta, K); A = lat(lat(m.raSan(p, [40, -12]), A, v), m.raSan(p, [40, -108 + 6 * S(ta * 16)]), reo)
          const q = VUNG.reduce((a, b) => a + khoang(ta, b + 0.1, b + 0.6, 0.12), 0)
          t1(the, [21, -34], A, { g0: tron(30, -30 - 40 * reo, Math.max(reo, 0.3)), g1: tron(tron(20, -48, kep(q)), -100, reo), w: [25, 16], la: 9, xoe: Math.max(v, reo), k })
          t3(the, [-21, -44], lat(m.raSan(p, [-40, -12]), m.raSan(p, [-52, -92 + 6 * S(ta * 16 + 2)]), reo), { g0: 200, g1: 250, w: [22, 15], la: 6, k: reo })
          // Túi hạt trong tua bên trái.
          const tx = B[0] - 112, ty = 742 + 4 * S(ta * 9) * khoang(ta, 0.75, 5.25, 0.2), co = k * (1 - reo)
          t2(the, [-21, -34], [tx + 14, ty + 2], { g0: 150, g1: 20, w: [22, 15], la: 4, k: co })
          viet(tuiG, co < 0.02 ? '' : dat(`<g transform="scale(2.7)">${mien(TUI, '#c99a5e', `stroke="${GIAY}" stroke-width="3" paint-order="stroke"`)}${vach('M-7 4Q0 7 7 4', M.nau, 3.4)}${[[0, 24], [-9, 33], [9, 33]].map(([a, b]) => E(a, b, 3.4, 4.6, M.nau)).join('')}</g>`, tx, ty, 6 * S(ta * 9) * khoang(ta, 0.75, 5.25, 0.2), co) + vat1(tx + 4, ty + 6, 20, co))
          // Hạt bay cong rồi nằm lại thành hàng.
          for (const [i, a] of VUNG.entries()) { const t0 = a + 0.24, x0 = DI[0][1] + (DI[1][1] - DI[0][1]) * kep((t0 - 0.75) / 4.5) + 232
            for (let j = 0; j < 4; j++) { const n = i * 4 + j, u = (ta - t0 - j * 0.05) / 0.7, X = HANG(n); if (u <= 0) continue
              const hat = (X1, Y1, nam) => E(X1, Y1, nam ? 17 : 15, nam ? 12 : 17, nam ? '#f0c27a' : '#a8642c') + E(X1 - 5, Y1 - 4, 5, 3.6, nam ? '#fbe0ae' : '#d9984f')
              if (u < 1) o += hat(tron(x0, X, u), tron(562, 884, u * u) - (80 + j * 26) * S(u * PI), 0); else { if (n % 2 || ta < 6.3 + n * 0.09) o += hat(X, 884, 1); o += bui(X, 886, (u - 1) / 0.6, 0.6, j % 2 ? 1 : -1, '#d9bd93') } } }
          // Vệt vung tay hình vòng cung.
          for (const a of VUNG) { const z = xung(ta, a + 0.1, a + 0.55); if (z > 0.02) o += vach(`M${f(B[0] + 150)} 724Q${f(B[0] + 298)} 660 ${f(B[0] + 264)} 530`, M.trang, f(13 * z)) }
          // Mầm nhú từ trái sang phải: thân, hai lá, đầu mầm mở mắt.
          for (let n = 0; n < 16; n += 2) { const t0 = 6.25 + n * 0.085, z = nay((ta - t0) / 0.35) * k; if (z < 0.02) continue; const X = HANG(n), cao1 = n % 4 ? 74 : 46, lac = 4 * S(ta * 3.4 + n)
            o += dat(vach(`M0 4Q-4 ${-cao1 * 0.5} 0 ${-cao1}`, LA_DAM, 10) + chiecLa(4, -cao1 - 16, -42 + lac, 0.46, LA_MOI) + dat(mien(LA, LA_MOI), -4, -cao1 - 16, 42 + lac, -0.46, 0.46) + E(0, -cao1, 22, 22, '#4f8034', `stroke="${M.trang}" stroke-width="4" paint-order="stroke"`) + mat(0, -cao1 - 1, 9, 6, ta < t0 + 0.3 ? 'nham' : ta < 8 ? 'mo' : 'vui'), X, 886, 0, z) }
          viet(tr, o)
        }
      },
    },
  })

  /* ================= 插: cắm từng bông từ trên xuống, chỉnh bông lệch ================= */
  const MIENG = 500, CUONG = 300
  /** [giây bắt đầu, chỗ nằm trên bàn (đầu hoa x, y, góc cuống), x ở miệng lọ, góc trong lọ, đoạn từ miệng tới đầu hoa]. */
  const BONG5 = [
    { a: 0.55, nam: [118, 806, -90], x: 680, g: 3, l: 218, loai: 0 },
    { a: 1.52, nam: [150, 858, -90], x: 706, g: 24, l: 200, loai: 1 },
    { a: 2.48, nam: [866, 858, 90], x: 728, g: 46, l: 172, loai: 2 },
    { a: 3.44, nam: [896, 806, 90], x: 655, g: -18, l: 218, loai: 3 },
    { a: 4.4, nam: [428, 860, -90], x: 630, g: -42, l: 172, loai: 4 },
  ]
  const huong = (g) => [S(g * PI / 180), -C(g * PI / 180)]
  /** Một bông: đầu ở (hx, hy), cuống chạy ngược hướng g. */
  const canhHoa = (loai, hx, hy, g) => {
    const [dx, dy] = huong(g), goc0 = [hx - dx * CUONG, hy - dy * CUONG]
    let s = vach(`M${f(goc0[0])} ${f(goc0[1])}L${f(hx)} ${f(hy)}`, LA_DAM, 15) + chiecLa(hx - dx * 165, hy - dy * 165, g - 40, 0.62, LA_NON)
    let d = ''
    if (loai === 0) d = Array.from({ length: 12 }, (_, i) => dat(E(46, 0, 30, 14, '#f2b632'), 0, 0, i * 30)).join('') + cham(0, 0, 38, '#7c4326') + [[-12, -10], [12, -8], [0, 12], [-14, 12], [16, 12]].map(([a, b]) => cham(a, b, 5, '#a8673a')).join('')
    if (loai === 1) d = [[0, -62, 17], [-17, -40, 20], [18, -38, 20], [0, -18, 22], [-24, -4, 20], [24, -2, 20], [-6, 16, 22], [18, 26, 18], [-20, 34, 18]].map(([a, b, r], i) => cham(a, b, r, i % 2 ? '#8a4a7c' : '#a4669a')).join('')
    if (loai === 2) d = [[0, -56, 0, 0.62], [-6, -14, -64, 0.58], [8, -10, 58, 0.58], [-4, 36, -112, 0.55], [6, 40, 110, 0.55]].map(([a, b, q, k], i) => chiecLa(a, b, q - 90, k, i % 2 ? '#629244' : '#7faa52')).join('')
    if (loai === 3) d = [0, 72, 144, 216, 288].map((a) => cham(f(34 * S(a * PI / 180)), f(-34 * C(a * PI / 180)), 30, '#c93a2e')).join('') + cham(0, 0, 36, '#dd4a3a') + vach('M-18 4C-20-18 18-22 20 0C20 16-6 18-8 4C-8-6 8-8 8 2', '#8f2219', 7)
    if (loai === 4) d = Array.from({ length: 11 }, (_, i) => dat(E(36, 0, 28, 12, M.trang, 'stroke="#c9bda4" stroke-width="3"'), 0, 0, i * 360 / 11)).join('') + cham(0, 0, 24, '#e2a23e')
    return s + dat(d, hx, hy, loai === 2 ? g : 0)
  }
  /** Bông thứ i lúc t: [đầu x, đầu y, góc, pha]. pha: 0 còn trên bàn, 1 đang cầm, 2 đã trong lọ. */
  const bongLuc = (i, t) => {
    const q = BONG5[i], w = t - q.a, lech = i === 4 ? -76 : q.g
    const cuoi = (g) => { const [dx, dy] = huong(g); return [q.x + dx * q.l, MIENG + dy * q.l, g] }
    if (w < 0.24) return [...q.nam, 0]
    if (w < 0.6) { const u = muot((w - 0.24) / 0.36); return [tron(q.nam[0], q.x, u), tron(q.nam[1], 178, u) - 60 * S(u * PI), tron(q.nam[2], 0, u), 1] }
    if (w < 0.78) { const u = kep((w - 0.6) / 0.16); return [q.x, tron(178, MIENG - q.l, u * u), 0, 1] }
    const u = muot((w - 0.78) / 0.16); let g = tron(0, lech, u)
    if (i === 4) g = tron(g, q.g, muot((t - 6.12) / 0.3))
    return [...cuoi(g), w < 0.95 ? 1 : 2]
  }
  Object.assign(CANH, {
    插: {
      lon: 5.5, dat: 872, D: 9.3, vai: { muc: { ai: 'muctinh', x: 236, them: ['mieng -36:1.2 0.5 cuoi 5.4 ngang 6.5 cuoi 7 cuoito 9.1 0', 'maHong 7.1 9.2'] } },
      dien: ['6.85 muc mat vui 2.3'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D; nin(m, p, ta, D, 0.4); giauTay(p)
        const nhac = BONG5.reduce((a, q) => a + xung(ta, q.a + 0.2, q.a + 0.9), 0), ngo0 = khoang(ta, 5.55, 6.7, 0.25)
        p.rot += 4 * nhac - 8 * ngo0; p.dx += 5 * ngo0; p.q += 0.03 * BONG5.reduce((a, q) => a + rung(ta, q.a + 0.78, 16, 8), 0); p.dy -= 7 * Math.abs(S((ta - 7) * 6.4)) * khoang(ta, 7, 7.9, 0.12)
        let i = 0; while (i < 4 && ta >= BONG5[i + 1].a) i++
        const [hx, hy] = bongLuc(i, ta); ngo(vai, the, 'muc', ta < 5.4 ? [hx, hy] : [527, 390], khoang(ta, 0.2, 6.6, 0.25))
      },
      dung(x) {
        const nen = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), t1 = tayMem(x, 'muc'), m = x.vai.muc.m, D = this.D
        return (ta, the, { hien }) => {
          const h = kep(hien), k = moc(ta, D), p = the.muc
          viet(nen, '')
          // Mặt bàn gỗ, mực đứng phía sau.
          const ban = mien('M-60 766Q512 756 1084 766V888H-60Z', '#c98d56') + mien('M-60 884H1084V912H-60Z', '#8a5029') + mien('M-60 910H1084V1100H-60Z', '#a96f40') + vach('M40 790h150M420 782h120M830 794h170', '#b47c48', 7)
          let o = `<g transform="translate(0 ${f(340 * (1 - h))})">${ban}</g>`
          const dang = BONG5.map((q, i) => bongLuc(i, ta)), trong = [], ngoai = []
          for (const [i, [hx, hy, g, pha]] of dang.entries()) (pha ? trong : ngoai).push(canhHoa(BONG5[i].loai, hx, hy, g))
          // Hoa đã nhấc khỏi bàn nằm sau thân lọ, cuống chui vào trong lọ.
          o += trong.join('')
          const phap = BONG5.reduce((a, q) => a + rung(ta, q.a + 0.76, 22, 8), 0), xong = BONG5.some((q) => ta > q.a + 0.76 && ta < q.a + 1.06), kieu = ta > 6.6 ? 'vui' : xong || (ta > 6.42 && ta < 6.6) ? 'tron' : 'mo'
          const lo = mien(outline([[584, 496, 0.3], [680, 490], [776, 496, 0.3], [758, 528, 0.4], [760, 556], [804, 640], [810, 700], [782, 766], [742, 800, 0.4], [680, 804], [618, 800, 0.4], [578, 766], [550, 700], [556, 640], [600, 556], [602, 528, 0.4]]), M.ngoc)
            + E(680, 496, 96, 13, '#2b655e') + vach('M590 500Q680 522 770 500', '#5aa79d', 9) + vach('M566 608Q680 634 794 608M572 752Q680 776 788 752', '#d9ecE8', 9) + vach('M578 650Q572 690 588 730', '#5aa79d', 11)
            + mat(680, 674, 40, 14, kieu, ta < 5.4 ? -0.5 : 0, -0.6) + (kieu === 'vui' ? vach('M654 708Q680 738 706 708', M.trang, 9) : kieu === 'tron' ? E(680, 718, 9, 11, 'none', `stroke="${M.trang}" stroke-width="7"`) : vach('M664 714h32', M.trang, 8))
          o += k < 0.01 ? '' : `<g transform="translate(680 804) scale(${so3(k * (1 + 0.05 * phap))} ${so3(k * (1 - 0.06 * phap))}) translate(-680 -804)">${lo}</g>`
          o += `<g transform="translate(0 ${f(340 * (1 - h))})">${ngoai.join('')}</g>`
          // Một tua cầm cuống: với tới, nhấc cao, cắm thẳng xuống.
          const nghi = m.raSan(p, [40, -12]); let i = 0; while (i < 4 && ta >= BONG5[i + 1].a - 0.06) i++
          const giu = (j, t) => { const [hx, hy, g] = bongLuc(j, t), [dx, dy] = huong(g), c = Math.min(150, BONG5[j].l - 56); return [hx - dx * c, hy - dy * c] }
          const q = BONG5[i], w = ta - q.a
          let A = nghi, cam = 0
          if (ta < 5.36) { const truoc = i ? giu(i - 1, q.a - 0.06) : nghi; if (w < 0.22) A = lat(truoc, giu(i, q.a), muot((w + 0.06) / 0.28)); else { A = giu(i, Math.min(ta, q.a + 0.95)); cam = 1 } }
          else { const het = giu(4, q.a + 0.95), [hx, hy] = bongLuc(4, Math.min(ta, 6.42)), day = [hx - 44, hy + 34]; A = khoa(ta, [[5.36, het], [5.6, nghi]]); if (ta > 5.6) A = lat(lat(nghi, day, len(ta, 5.72, 0.36)), nghi, len(ta, 6.55, 0.35)); cam = 0 }
          const day = khoang(ta, 5.75, 6.75, 0.2), kk = k * (1 - len(ta, 6.85, 0.15)), d = t1(the, [21, -34], A, { g0: cam ? -20 : -5, g1: tron(cam ? (w > 0.55 ? 30 : -10) : 10, -20, day), r: 24, vong: 0, w: [25, 15], la: 7, xoe: day, k: kk })
          if (kk > 0.02) o += tayTren(d) + (cam ? vat1(A[0], A[1], 0, k) : '')
          // Phập: tia toé ở miệng lọ; xong cả lọ thì lấp lánh.
          for (const q of BONG5) o += toe(q.x, MIENG - 6, (ta - q.a - 0.77) / 0.3, { n: 6, r: 56, d: 48, w: 10, g0: -175, g1: -5 })
          if (ta > 6.7) for (const [i, [a, b, r]] of [[478, 250, 34], [890, 240, 28], [930, 520, 30], [690, 150, 24]].entries()) o += sao(a, b, r * Math.max(0, S(ta * 5 + i * 1.8)) * len(ta, 6.7, 0.3) * k, M.trang)
          viet(tr, o)
        }
      },
    },
  })

  /* ================= 采: đồi chè, nón lá, gùi tre, hai tua hái thoăn thoắt ================= */
  const GUI = [650, 572]
  /** Các búp trên luống trước: [x, y, có mắt]. Chẵn bên trái, lẻ bên phải. */
  const BUP = [[112, 752, 0], [800, 748, 1], [200, 734, 1], [916, 756, 0], [258, 790, 0], [862, 722, 0], [126, 800, 1], [946, 800, 1], [236, 750, 0], [770, 800, 0], [94, 800, 0], [878, 810, 0], [170, 768, 0]]
  const HAI = BUP.map((_, k) => 1.0 + 0.42 * k - 0.012 * k * (k - 1) / 2 )
  const bup = (mat0, kieu = 'mo') => chiecLa(-4, 2, -128, 0.42, '#b5d660') + chiecLa(4, 2, -52, 0.42, '#b5d660') + mien('M0-52C16-38 18-14 0 6C-18-14-16-38 0-52Z', '#d0e87c') + (mat0 ? E(0, 8, 29, 26, '#5f8f2e', `stroke="${M.trang}" stroke-width="5" paint-order="stroke"`) + mat(0, 6, 13, 7, kieu) : E(0, 4, 13, 13, '#86b53c'))
  const NON = outline([[0, -140, 0.5], [22, -116, 0.8], [47, -88, 0.5], [28, -79], [0, -77], [-28, -79], [-47, -88, 0.5], [-21, -116, 0.8]])
  Object.assign(CANH, {
    采: {
      lon: 6, dat: 874, D: 8.6, vai: { muc: { ai: 'muctinh', x: 366, them: ['mieng -36:1.2 0.6 cuoi 5.6 cuoito 8.4 0', 'maHong 5.9 8.5'] } },
      dien: ['6.1 muc mat vui 2.4'],
      sua(the, ta, vai) {
        const p = the.muc, m = vai.muc.m, D = this.D; nin(m, p, ta, D, 0.4); giauTay(p)
        let lac = 0; for (const [k, a] of HAI.entries()) lac += (k % 2 ? 1 : -1) * xung(ta, a - 0.2, a + 0.2)
        p.rot += 5 * lac; p.q += 0.012 * S(ta * 16) * khoang(ta, 0.9, 5.5, 0.3); p.dy -= 6 * Math.abs(S((ta - 6.2) * 6.2)) * khoang(ta, 6.2, 7.3, 0.12)
        let k = 0; while (k < HAI.length - 1 && ta > HAI[k] + 0.06) k++
        ngo(vai, the, 'muc', ta < 0.9 ? [ta < 0.5 ? 180 : 760, 800] : [BUP[k][0], BUP[k][1]], khoang(ta, 0.15, 5.6, 0.2))
      },
      dung(x) {
        const g = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), t1 = tayMem(x, 'muc'), t2 = tayMem(x, 'muc'), m = x.vai.muc.m, D = this.D
        const luong = (y, mau, dam, buoc0, r, lech) => { let d = `M-80 ${y}`; for (let X = -80; X < 1100; X += buoc0) d += `Q${X + buoc0 / 2} ${y - r} ${X + buoc0} ${f(y + lech * S((X + buoc0) / 190))}`; return mien(d + 'V1100H-80Z', mau) + [0, 1, 2, 3, 4, 5, 6].map((i) => vach(`M${70 + i * 150} ${y + 26 + (i % 3) * 16}q22-18 44 0`, dam, 9)).join('') }
        return (ta, the, { hien }) => {
          const h = kep(hien), k = moc(ta, D), p = the.muc, len0 = (s, cao) => `<g transform="translate(0 ${f(cao * (1 - h))})">${s}</g>`
          viet(g, len0(luong(566, '#bccf9c', '#a9bf87', 190, 70, 34), 560) + len0(luong(690, '#8fae6a', '#7a9b57', 150, 76, 22), 420))
          // Gùi tre đeo bên vai phải, búp trong gùi đầy dần.
          const day = HAI.reduce((a, t) => a + len(ta, t + 0.42, 0.15), 0) / HAI.length, [gx, gy] = GUI, nhun = HAI.reduce((a, t) => a + rung(ta, t + 0.46, 20, 9), 0)
          let gui = E(0, 0, 100, 26, '#6a4125')
          const DONG = [[-52, 2], [44, 4], [-8, -6], [-64, -14], [58, -12], [20, -24], [-30, -30], [6, -46], [-48, -38], [48, -40], [-14, -58], [26, -62], [-2, -74]]
          for (let i = 0; i < 13; i++) { const z = nay(kep(day * 13 - i)); if (z > 0.02) gui += dat(bup(0), DONG[i][0], DONG[i][1], (i % 3 - 1) * 24, z * 1.2) }
          gui += mien(goc([[-104, 2, 6], [104, 2, 6], [78, 168, 26], [-78, 168, 26]]), '#c9985c') + vach('M-92 44Q0 62 92 44M-86 90Q0 108 86 90M-80 134Q0 150 80 134M-56 14L-44 166M0 22V170M56 14L44 166', '#9a6b38', 9) + vach('M-104 4Q0 46 104 4', '#8a5a34', 19)
          // Vài búp mở mắt ngó ra khỏi miệng gùi.
          for (const [i, [a, b]] of [[-60, -30], [2, -92], [62, -34]].entries()) { const z = nay((ta - 5.65 - i * 0.14) / 0.35); if (z > 0.02) gui += dat(bup(1, ta < 6.6 + i * 0.1 ? 'mo' : 'vui'), a, b - 12 + 20 * (1 - z), 6 * S(ta * 4 + i * 2), z * 1.4) }
          const A0 = m.raSan(p, [6, -30]), dd = `M${f(gx - 86)} ${f(gy + 14)}C${f(gx - 140)} ${f(gy + 70)} ${f(A0[0] + 40)} ${f(A0[1] - 10)} ${f(A0[0])} ${f(A0[1] + 60)}`
          let o = k < 0.5 ? '' : vach(dd, GIAY, 34) + vach(dd, '#8a5a34', 21)
          o += dat(gui, gx, gy, 3 + 1.5 * nhun, k * (1 + 0.03 * nhun), k * (1 - 0.04 * nhun))
          // Hai tua thay nhau hái.
          const B = [-1, 1].map((ben) => { const P = m.raSan(p, [ben * 40, -12]), K = [[0.55, P]]; for (const [i, a] of HAI.entries()) if ((i % 2 ? 1 : -1) === ben) K.push([a - 0.24, ben < 0 ? [190, 660] : [800, 650]], [a, [BUP[i][0], BUP[i][1] - 30]], [a + 0.08, [BUP[i][0], BUP[i][1] - 30]]); K.push([5.55, ben < 0 ? [190, 690] : [800, 690]], [6.1, P]); return khoa(ta, K) })
          const kk = k * (1 - len(ta, 6.05, 0.15))
          const dT = t2(the, [-21, -36], B[0], { g0: 215, g1: 105, w: [23, 15], la: 8, k: kk * len(ta, 0.55, 0.3) }), dP = t1(the, [21, -36], B[1], { g0: 40, g1: 70, w: [23, 15], la: 8, k: kk * len(ta, 0.55, 0.3) })
          // Luống chè trước, có búp xanh nõn nhô lên; mực đứng phía sau.
          o += len0(luong(826, '#4d7a40', '#3d6433', 132, 66, 12), 300)
          for (const [i, [a, b, co]] of BUP.entries()) if (ta < HAI[i]) o += dat(vach('M0 56V8', '#35572c', 10) + bup(co, ta > HAI[i] - 0.3 ? 'tron' : 'mo'), a, b, 5 * S(ta * 3 + i), k * 1.45)
          if (kk > 0.02) o += tayTren(dT) + tayTren(dP)
          // Tách: tia toé, búp bay vòng cung vào gùi.
          for (const [i, a] of HAI.entries()) { const [X, Y] = BUP[i], u = (ta - a) / 0.46; o += toe(X, Y - 20, (ta - a) / 0.25, { n: 6, r: 30, d: 36, w: 9, g0: -180, g1: 0 }); if (u > 0 && u < 1) o += dat(bup(BUP[i][2], 'vui'), tron(X, gx + DONG[i][0] * 0.5, u), tron(Y - 30, gy - 30, u) - 270 * S(u * PI), (i % 2 ? -1 : 1) * 200 * u, 1.65) }
          // Nón lá trên đầu, cuối cảnh được đẩy nhẹ lên.
          const day2 = len(ta, 6.05, 0.3), M1 = m.maTran(p)
          if (k > 0.3) o += `<g transform="matrix(${M1.map((v) => v.toFixed(3)).join(' ')})"><g transform="translate(0 ${f(-9 * day2 - 3 * xung(ta, 6.05, 6.5) - 40 * (1 - k))}) rotate(${f(-7 * day2)} 0 -90) translate(0 -84) scale(.9 .92) translate(0 84)">${mien(NON, '#ecd6a0', 'stroke="#b4975c" stroke-width="1.6"')}${vach('M-14-124Q0-120 14-124M-28-109Q0-102 28-109M-37-95Q0-87 37-95', '#cbb074', 2.2)}</g></g>`
          if (ta > 6.3 && ta < 8.3) o += sao(140, 300, 30 * Math.max(0, S(ta * 5)) * k, M.trang) + sao(880, 360, 26 * Math.max(0, S(ta * 5 + 2)) * k, M.trang)
          viet(tr, o)
        }
      },
    },
  })

  /* ================= 养: chó con bé xíu; ăn, tắm, đi dạo, lớn dần rồi liếm mặt ================= */
  const LON_LEN = [2.15, 4.35, 5.95], CO = [0.53, 0.91, 1.3, 1.56]
  const coCho = (t) => LON_LEN.reduce((a, g, i) => a + (CO[i + 1] - CO[i]) * nay((t - g) / 0.36), CO[0])
  Object.assign(CANH, {
    养: {
      lon: 4.2, dat: 880, D: 10.6, vai: { muc: { ai: 'muctinh', x: 198, the: { T: 'ep', P: 'ep' }, them: ['mieng -36:1.2 0.6 cuoi 7.2 cuoito 10.4 0', 'maHong 7.3 10.5'] }, cho: { x: 530 } },
      dien: ['0.3 cho mat tron 0.8', '0.4 cho nhin trai', '1.3 cho mat vui 0.9', '2.6 cho mat vui 0.5', '2.85 cho mat ngu 1', '4.7 cho mat vui 0.8', '5.3 cho nghengdau 8 0.6', '6.8 cho mat vui 2', '7.35 muc mat vui 3.2', '9.2 cho nhin ta'],
      cx: (t) => khoa(t, [[0, 512], [2.15, 520], [2.5, 575], [4.3, 580], [4.65, 640], [5.95, 645], [6.3, 680], [6.9, 680], [7.2, 650]]),
      sua(the, ta, vai) {
        const p = the.muc, q = the.cho, m = vai.muc.m, d = vai.cho.m, D = this.D; nin(m, p, ta, D, 0.4)
        const di = khoang(ta, 4.8, 6.8, 0.25)
        if (ta < 7.1) giauTay(p, 'P')
        if (di > 0.01) datChan(vai, the, 'muc', 198, 880, -(ta - 4.8) * 190, di, 26)
                p.rot += 6 * khoang(ta, 0.95, 1.6, 0.25) + 5 * khoang(ta, 2.85, 4.1, 0.25) - 5 * khoang(ta, 7.2, 9, 0.3); p.dy -= 5 * Math.abs(S(ta * 9)) * di
        const k0 = coCho(ta), lay = LON_LEN.reduce((a, g) => a + xung(ta, g - 0.26, g + 0.02), 0)
        q.hien = k0 * Math.min(1, q.hien || 1); q.dx += (this.cx(ta) - d.x) / d.s
        const an = khoang(ta, 1.35, 2.1, 0.12), ru = khoang(ta, 3.95, 4.33, 0.08), liem = xung(ta, 7.15, 7.9) + xung(ta, 8.15, 8.9)
        q.q += 0.16 * lay + 0.07 * an * (0.5 + 0.5 * S(ta * 20)) - 0.05 * xung(ta, 6.9, 7.3); q.rot += -13 * an - 2.5 * an * S(ta * 20) + 9 * ru * S(ta * 38) - 7 * liem - 5 * xung(ta, 6.95, 7.2); q.dy -= 6 * Math.abs(S(ta * 9 + 1.5)) * di + 9 * xung(ta, 6.9, 7.2); 
        ngo(vai, the, 'muc', [this.cx(ta) - 80, 880 - 45 * k0 * d.s], khoang(ta, 0.2, 4.8, 0.3))
      },
      dung(x) {
        const nen = daiDat(x), canh = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), t1 = tayMem(x, 'muc'), m = x.vai.muc.m, d = x.vai.cho.m, D = this.D
        return (ta, the, { hien }) => {
          nen(hien); const h = kep(hien), k = moc(ta, D), p = the.muc, q = the.cho, X = this.cx(ta), S1 = d.s * coCho(ta), di = khoang(ta, 4.75, 6.85, 0.3)
          // Đi dạo: cây và cỏ trôi về sau.
          let b = ''
          if (di > 0.01) { const troi = (ta - 4.75) * 300; for (let i = 0; i < 3; i++) { const a = ((i * 470 + troi) % 1410) - 190; b += dat(vach('M0 0V-190', '#a8835c', 26) + cham(0, -290, 108, '#a5bd8f') + cham(-70, -230, 70, '#a5bd8f') + cham(74, -240, 76, '#a5bd8f') + cham(20, -340, 66, '#b4c99f'), a, 852, 0, 1) } for (let i = 0; i < 8; i++) { const a = ((i * 170 + troi * 1.25) % 1360) - 100; b += vach(`M${f(a - 24)} 876q4-26 14-34M${f(a)} 878q0-34 8-48M${f(a + 24)} 878q-2-24 6-36`, '#7d9a62', 10) } }
          viet(canh, b ? `<g opacity="${f(di * 100) / 100}">${b}</g>` : '')
          const R = (a, c) => d.raSan(q, [a, c]), nghi = m.raSan(p, [40, -12])
          // Bát cơm: đặt xuống, vơi dần, rồi cất đi.
          const xuong = len(ta, 0.92, 0.4), ve = len(ta, 2.5, 0.3), bx = tron(352, 398, xuong), by = tron(724, 878, xuong) - 40 * S(xuong * PI), con = 1 - len(ta, 1.4, 0.7), bk = k * nay((ta - 0.8) / 0.25) * (1 - len(ta, 2.55, 0.25))
          let o = ''
          if (bk > 0.02) o += dat((con > 0.05 ? mien(`M-58-52C-52 ${f(-52 - 52 * con)} 52 ${f(-52 - 52 * con)} 58-52Z`, M.trang) : '') + mien('M-70-54H70C66-14 36 0 0 0S-66-14-70-54Z', M.son) + vach('M-60-34Q0-18 60-34', M.trang, 7), bx, by, 0, bk * 0.72)
          // Dây dắt từ chót tua tới vòng cổ.
          const day = khoang(ta, 4.8, 6.8, 0.2), tay0 = [334, 736 + 6 * S(ta * 9)], cong = R(-8, -23)
          // Tua: bưng bát, kỳ lưng, cầm dây.
          const lung = R(-20 + 9 * S(ta * 13), -82), ky = khoang(ta, 2.85, 4.0, 0.3)
          const A = khoa(ta, [[0.6, nghi], [0.9, [bx - 54, by - 22]], [1.35, [340, 852]], [1.7, [340, 852]], [2.3, [340, 848]], [2.75, nghi]])
          let E2 = ta < 1.35 && ta > 0.9 ? [bx - 54, by - 22] : A, g0 = 10, g1 = 40, cam = 0, kk = k * len(ta, 0.6, 0.25) * (1 - len(ta, 2.65, 0.2))
          if (ta >= 2.75 && ta < 4.45) { E2 = lat(nghi, lung, ky); g0 = tron(10, -12, ky); g1 = tron(20, 34, ky); kk = k * ky }
          if (ta >= 4.55) { E2 = tay0; g0 = 10; g1 = -10; cam = 1; kk = k * day }
          const dT = t1(the, [21, -34], E2, { g0, g1, w: [24, 16], la: 8, xoe: ky, k: kk, cong: 0.42 + 0.2 * ky })
          if (day > 0.02) { const dd = `M${f(tay0[0])} ${f(tay0[1])}Q${f((tay0[0] + cong[0]) / 2)} ${f(Math.max(tay0[1], cong[1]) + 56)} ${f(cong[0])} ${f(cong[1])}`; o += `<g opacity="${f(day * 100) / 100}">${vach(dd, GIAY, 22)}${vach(dd, '#8a5029', 12)}${cham(f(cong[0]), f(cong[1]), 12, '#8a5029')}</g>` }
          if (kk > 0.02) o += tayTren(dT) + (cam ? vat1(tay0[0], tay0[1], 30, kk) : '')
          // Bọt xà phòng trên lưng và đỉnh đầu; rũ nước thì bay tứ tung.
          const bot = len(ta, 3.0, 0.7), tan = len(ta, 4.02, 0.25)
          if (bot > 0.01 && tan < 1) for (const [i, [a, c, r]] of [[10, -44, 8], [22, -46, 9.5], [33, -40, 8], [16, -52, 7], [29, -51, 6.5], [0, -46, 6], [-18, -75, 7], [-27, -72, 5.5], [-8, -73, 5], [38, -30, 5]].entries()) { const P = R(a, c), no = kep(bot * 1.8 - (i % 4) * 0.2) * (1 - tan); if (no > 0.03) o += cham(f(P[0] + 4 * S(ta * 11 + i)), f(P[1]), f(r * S1 * no), M.trang, `stroke="#a9d3ea" stroke-width="6"`) + cham(f(P[0] - r * S1 * 0.3), f(P[1] - r * S1 * 0.3), f(r * S1 * 0.2 * no), '#d3e9f4') }
          const vang = (ta - 4.02) / 0.5
          if (vang > 0 && vang < 1) for (let i = 0; i < 16; i++) { const a = -PI + (i / 15) * PI * 1.1, C0 = R(8, -40), rx = (130 + (i % 3) * 60) * muot(vang); o += giot(C0[0] + C(a) * (110 + rx), C0[1] + S(a) * (80 + rx) + 130 * vang * vang, 14 * (1 - vang * 0.6), a * 180 / PI + 90) }
          // Mỗi lần lớn: tia toé quanh mình.
          for (const g of LON_LEN) o += toe(X, 880 - 36 * S1, (ta - g) / 0.4, { n: 9, r: 44 * S1, d: 60, w: 13, g0: -200, g1: 20 })
          // Chó con long lanh.
          if (ta < 0.9) for (const [i, [a, c]] of [[-44, -76], [44, -68], [2, -92]].entries()) { const P = R(a, c); o += sao(P[0], P[1], 26 * Math.max(0, S(ta * 9 + i * 2)) * k, M.trang) }
          // Liếm má hai cái, tim bay.
          for (const a of [7.15, 8.15]) { const u = Math.min(1, xung(ta, a, a + 0.75) * 1.5); if (u > 0.03) { const M0 = R(-19, -37), ma = m.raSan(p, [25, -43]), T = lat(M0, ma, u), G = [(M0[0] + T[0]) / 2 + 10, Math.max(M0[1], T[1]) + 34 * u], dd = `M${f(M0[0])} ${f(M0[1])}Q${f(G[0])} ${f(G[1])} ${f(T[0])} ${f(T[1])}`; o += vach(dd, GIAY, 48) + vach(dd, '#e8788a', 37) + vach(dd, '#c9566c', 6) } }
          if (ta > 7.5) for (let i = 0; i < 5; i++) { const u = (ta - 7.5 - i * 0.34) / 1.5; if (u <= 0 || u >= 1) continue; o += dat(mien('M0 5.4C-8.2-.6-6.5-6.2-3-6C-1.2-5.9 0-4.4 0-3.5C0-4.4 1.2-5.9 3-6C6.5-6.2 8.2-.6 0 5.4Z', '#e5493c'), 300 + 44 * S(u * 6 + i * 2) + (i % 2) * 60, 500 - 300 * u, 10 * S(u * 7 + i), (4 + (i % 3)) * nay(u * 3) * (1 - kep((u - 0.75) * 4))) }
          viet(tr, o)
        }
      },
    },
  })

  /* ================= MẺ 2 (giao-viec-16.md): 护 落 变 生 活 死 ================= */
  {
    const tua = () => DO_CANH.tuaNuoc
    const doc = (t, K) => { if (t <= K[0][0]) return K[0].slice(1); for (let i = 1; i < K.length; i++) if (t < K[i][0]) { const u = muot((t - K[i - 1][0]) / (K[i][0] - K[i - 1][0])); return K[i].slice(1).map((v, j) => tron(K[i - 1][j + 1], v, u)) } return K.at(-1).slice(1) }
    const so16 = (c) => [1, 3, 5].map((i) => parseInt(c.slice(i, i + 2), 16)), pha = (a, b, u) => { const A = so16(a), B = so16(b); return '#' + A.map((v, i) => Math.round(tron(v, B[i], kep(u))).toString(16).padStart(2, '0')).join('') }
    const bezier = (P, u) => { const v = 1 - u; return [0, 1].map((j) => v * v * v * P[0][j] + 3 * v * v * u * P[1][j] + 3 * v * u * u * P[2][j] + u * u * u * P[3][j]) }

    /* ---------- nhân vật: gà quay sang phải, lá vàng, kén, bướm to, trứng, chậu đất ---------- */
    /** Soi gương một con vật: cùng dáng, đầu quay sang phải. */
    const soiVat = (goc0, diem) => {
      const d = NHAN_VAT[goc0]
      return { ...d, ten: d.ten, than: { ...d.than, D: outline(diem.map(([x, y, ...k]) => [-x, y, ...k]).reverse()) }, mat: { ...d.mat, giua: -(d.mat.giua ?? 0) }, mon: () => d.mon().map((o) => ({ ...o, goc: [-o.goc[0], o.goc[1]], ve: `<g transform="scale(-1 1)"><g>${o.ve}</g></g>`, song: o.song && ((g, t, tho) => o.song(g.querySelector('g > g') ?? g, t, tho)) })) }
    }
    NHAN_VAT.gamaiphai = soiVat('gamai', [[-27, -100], [-13, -95], [-7, -80], [-4, -64], [8, -52], [24, -52], [36, -62], [50, -74, 0.6], [58, -66], [56, -48], [46, -26], [24, -11], [-8, -10], [-31, -19], [-44, -37], [-46, -56], [-46, -78], [-40, -95]])
    NHAN_VAT.gaconphai = soiVat('gacon', [[-14, -54], [1, -51], [8, -40], [14, -33], [25, -33, 0.6], [25, -18], [14, -7], [-8, -6], [-23, -14], [-28, -30], [-26, -46]])
    const LAVANG = [[-122, -64, 0.4], [-92, -104], [-34, -128], [38, -125], [96, -102], [126, -70, 0.2], [96, -42], [40, -16], [-30, -13], [-92, -34]]
    NHAN_VAT.lavang = vat('Lá vàng', 240, 130, outline(LAVANG), { x: 25, y: -84, to: 2.4, giua: 14 }, () => [
      { lop: 'than', thu: 0, goc: [0, -64], san: 1, ve: vach('M-142-56Q-128-62-116-64', '#8a5a1e', 9) + vach('M-116-64Q0-78 112-70M-70-68Q-52-92-28-104M-70-68Q-52-46-28-34M-22-72Q-2-96 20-108M-22-72Q0-48 22-32M34-73Q52-92 72-98M34-73Q54-54 72-46', '#c98a1e', 5.5) },
    ], { mau: { mau: '#f2b632' }, mauMat: M.muc })
    NHAN_VAT.ken = vat('Kén', 56, 98, outline([[0, -98, 0.4], [16, -90], [27, -64], [28, -38], [17, -13], [0, -1, 0.5], [-17, -13], [-28, -38], [-27, -64], [-16, -90]]), { x: 9.5, y: -56, to: 1.2 }, () => [
      { lop: 'than', thu: 0, goc: [0, -50], ve: vach('M-22-74Q0-66 23-76M-27-46Q0-36 27-50M-22-26Q0-14 22-28', '#b69a5e', 4) + vach('M-12-86Q2-82 14-88', '#efe0b8', 4) },
    ], { mau: { mau: '#d6bd84' }, mauMat: M.muc })
    const BUOMTO = [[0, -88], [13, -83], [30, -101, 0.6], [58, -104], [68, -84], [57, -60], [32, -50, 0.3], [55, -40], [56, -20], [38, -6], [16, -16], [0, -4], [-16, -16], [-38, -6], [-56, -20], [-55, -40], [-32, -50, 0.3], [-57, -60], [-68, -84], [-58, -104], [-30, -101, 0.6], [-13, -83]]
    NHAN_VAT.buomto = vat('Bướm', 136, 104, outline(BUOMTO), { x: 7.5, y: -76, to: 1.15 }, () => [
      { lop: 'than', thu: 0, goc: [0, -50], ve: [-1, 1].map((s) => mien(outline([[s * 16, -68], [s * 36, -94], [s * 56, -96], [s * 60, -80], [s * 46, -64], [s * 24, -58]]), '#ee7fa6') + mien(outline([[s * 18, -38], [s * 42, -38], [s * 48, -24], [s * 36, -14], [s * 20, -24]]), '#5a8fb8') + cham(s * 46, -81, 8, '#fff1c4') + cham(s * 36, -27, 5.5, '#fff1c4') + cham(s * 61, -91, 3.4, GIAY) + cham(s * 49, -14, 3, GIAY)).join('') },
      { lop: 'than', thu: 1, goc: [0, -50], ve: E(0, -36, 9, 32, '#5a3a2a') + cham(0, -76, 17, '#f4dcb4') + vach('M-6-90Q-10-106-22-110M6-90Q10-106 22-110', '#5a3a2a', 3.4) + cham(-23, -110, 4.6, '#5a3a2a') + cham(23, -110, 4.6, '#5a3a2a') + vach('M-6-48h12M-7-34h14M-6-20h12', '#8a5a3a', 3) },
    ], { mau: { mau: '#ef8a34' }, mauMat: M.muc })
    const TRUNG = [[0, -104], [24, -93], [38, -62], [40, -40], [31, -13], [0, 0], [-31, -13], [-40, -40], [-38, -62], [-24, -93]]
    NHAN_VAT.trungga = vat('Trứng gà', 80, 104, outline(TRUNG), { x: 0, y: -50, to: 0.01 }, () => [
      { lop: 'than', thu: 0, goc: [0, -60], ve: vach('M-25-60Q-24-78-12-88', GIAY, 6) },
    ], { mau: { mau: '#f8e6c4' } })
    NHAN_VAT.chaudat = vat('Chậu đất', 62, 46, goc([[-31, -46, 3], [31, -46, 3], [31, -35, 2], [25, -35, 1], [20, 0, 3], [-20, 0, 3], [-25, -35, 1], [-31, -35, 2]]), { x: 0, y: -20, to: 0.01 }, () => [
      { lop: 'than', thu: 0, goc: [0, -20], ve: vach('M-28-36H28', '#a5542f', 3.4) + vach('M-18-28L-15-8', '#e08e63', 3) + E(0, -45, 27, 3.2, '#6d4a2e') },
    ], { mau: { mau: '#c96f45' } })

    /* ---------- 护: bóng chim ưng lướt qua, gà mẹ xoè cánh che đàn con ---------- */
    const UNG = 'M70 0C62-16 40-20 24-16C-4-22-18-24-30-20L-58-190C-70-260-108-320-160-352L-138-304L-186-318L-158-272L-204-276C-180-214-134-124-104-44L-206-70L-178 0L-206 70L-104 44C-134 124-180 214-204 276L-158 272L-186 318L-138 304L-160 352C-108 320-70 260-58 190L-30 20C-18 24-4 22 24 16C40 20 62 16 70 0Z'
    /** Cánh gà mẹ: gốc A, mép trên cong qua U tới chót Q[0], mép dưới lượn từng lông về bụng. k: xoè 0…1. */
    const canhGa = (A, U, Q, k, nang = 0) => {
      if (k < 0.04) return ''
      const g = ([x, y]) => [tron(A[0], x, k), tron(A[1], y - nang, k)], P = Q.map(g), u = g(U)
      let d = `M${f(A[0])} ${f(A[1])}Q${f(u[0])} ${f(u[1])} ${f(P[0][0])} ${f(P[0][1])}`
      for (let i = 1; i < P.length - 1; i++) d += `Q${f((P[i - 1][0] + P[i][0]) / 2)} ${f((P[i - 1][1] + P[i][1]) / 2 + 36 * k)} ${f(P[i][0])} ${f(P[i][1])}`
      d += `L${f(P.at(-1)[0])} ${f(P.at(-1)[1])}Z`
      let v = ''; for (let i = 1; i < P.length - 2; i++) v += `M${f(P[i][0])} ${f(P[i][1] - 12)}Q${f(tron(P[i][0], A[0], 0.2))} ${f(tron(P[i][1], A[1], 0.34))} ${f(tron(P[i][0], A[0], 0.45))} ${f(tron(P[i][1], A[1], 0.62))}`
      return `<path d="${d}" fill="#a05a30" stroke="${GIAY}" stroke-width="9" stroke-linejoin="round"/>` + vach(v, '#c67a43', 9 * k)
    }
    const GACON = [['g1', 'P', [150, 932], [262, 942], [2.08, 2.65]], ['g2', 'P', [330, 950], [410, 956], [2.05, 2.5]], ['g3', 'T', [758, 948], [712, 956], [2.12, 2.6]], ['g4', 'P', [905, 946], [850, 946], [3.2, 3.75]]]
    Object.assign(CANH, {
      护: {
        lon: 5.2, dat: 900, D: 8.8,
        vai: { me: { ai: 'gamai', x: 560 }, g1: { ai: 'gaconphai', x: 150, y: 932, lon: 0.44 }, g2: { ai: 'gaconphai', x: 330, y: 950, lon: 0.44 }, g3: { ai: 'gacon', x: 758, y: 948, lon: 0.44 }, g4: { ai: 'gaconphai', x: 905, y: 946, lon: 0.44 } },
        dien: ['3.85 me mat gian 2.3', '6.75 me mat vui 2.1', '6.9 g1 mat vui 1.9', '7 g2 mat vui 1.8', '7.45 g3 mat vui 1.4', '7.1 g4 mat vui 1.7'],
        sua(the, ta, vai) {
          const p = the.me; nin(vai.me.m, p, ta, this.D, 0.3)
          const ngang = khoang(ta, 1.72, 5.95, 0.16); p.gx = tron(p.gx, -0.25 + 0.5 * S((ta - 3.9) * 2.4) * khoang(ta, 4.1, 5.6, 0.3), ngang); p.gy = tron(p.gy, -1, ngang)
          p.rot += 8 * xung(ta, 1.7, 2.2); p.dy -= 5 * xung(ta, 1.7, 1.95); const phong = khoang(ta, 3.8, 6.2, 0.3); p.hien *= 1 + 0.07 * phong; p.q -= 0.03 * phong + 0.02 * S(ta * 9) * phong
          GACON.forEach(([k, huong, a, b, [t0, t1]], i) => {
            const q = the[k], m = vai[k].m, dau = huong === 'P' ? 1 : -1, u = kep((ta - t0) / (t1 - t0)); let X = tron(a[0], b[0], muot(u)), Y = tron(a[1], b[1], muot(u))
            const mo = (i === 3 ? 1 - len(ta, 2.95, 0.2) : 1 - len(ta, 1.6, 0.15)) * muot((ta - 0.3) / 0.3), ga = Math.pow(Math.max(0, S(ta * 6.6 + i * 2.1)), 3) * mo
            q.rot += dau * 30 * ga; q.q += 0.05 * ga
            const chay = u > 0 && u < 1 ? 1 : 0; q.dy -= 8 * Math.abs(S(ta * 19 + i)) * chay; q.rot += dau * 9 * chay * (i === 3 ? -1 : 1)
            const nhinLen = khoang(ta, i === 3 ? 2.85 : 1.75, i === 3 ? 3.25 : 2.1, 0.1) + khoang(ta, 4.0, 5.7, 0.3); if (nhinLen > 0) { q.gy = tron(q.gy, -0.9, Math.min(1, nhinLen)) }
            // Ló đầu ra; một con nhảy lên lưng mẹ.
            Y += 8 * len(ta, 6.4, 0.3)
            if (i === 2) { const v = kep((ta - 6.85) / 0.6); if (v > 0) { X = tron(b[0], 700, v); Y = tron(b[1] + 8, 652, v) - 170 * S(v * PI); q.q += 0.16 * xung(ta, 7.42, 7.68) - 0.08 * S(v * PI) } }
            m.x = X; m.y = Y; q.dat = i === 2 && ta > 6.9 ? 0 : 1
          })
        },
        dung(x) {
          const nen = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), canh = x.el(x.truoc, 'g'), fx = x.el(x.truoc, 'g'), bong = x.el(x.truoc, 'g'), g4 = x.vai.g4.m
          return (ta, the, { hien }) => {
            const h = kep(hien)
            let s = mien('M-20 872C200 850 420 866 620 858S900 848 1044 868V1060H-20Z', '#b9cba3') + mien('M-20 930C240 910 520 940 760 922S960 918 1044 928V1060H-20Z', '#a5bd8f')
            for (const [a, b] of [[60, 900], [470, 985], [640, 1000], [960, 968], [180, 992]]) s += vach(`M${a - 16} ${b}q2-18-6-26M${a} ${b}v-32M${a + 16} ${b}q-2-18 8-24`, '#7f9a68', 7)
            // Thóc, con nào mổ thì ở trước mỏ con ấy.
            const thoc = 1 - len(ta, 2.2, 0.4); if (thoc > 0.02) for (const [a, b] of [[205, 940], [228, 952], [395, 962], [418, 950], [690, 962], [668, 952], [968, 934], [988, 946]]) s += `<ellipse cx="${a}" cy="${b}" rx="${f(8 * thoc)}" ry="${f(6 * thoc)}" fill="#c98a1e"/>`
            viet(nen, h < 0.02 ? '' : `<g opacity="${so3(h)}">${s}</g>`)
            // Hai cánh che.
            const mo = nay((ta - 1.98) / 0.5) * (ta > 1.98 ? 1 : 0), gap = len(ta, 6.45, 0.45), nang = 44 * gap
            const xaP = muot((ta - 2.85) / 0.3) * (1 - muot((ta - 3.75) / 0.3)), chotP = tron(972, Math.min(1006, g4.x + 104), xaP)
            viet(canh, h < 0.02 ? '' : `<g opacity="${so3(h)}">${canhGa([572, 652], [270, 560], [[104, 836], [176, 808], [254, 828], [334, 808], [414, 830], [492, 808], [574, 822], [576, 740]], mo * (1 - 0.24 * gap), nang) + canhGa([580, 652], [870, 560], [[chotP, 836], [900, 808], [822, 828], [742, 808], [662, 830], [576, 812], [576, 740]], mo * (1 - gap), nang)}</g>`)
            for (const q of x.vai.me.m.mon) if (q.ve.includes('#a05a30')) q.g.style.opacity = so3(1 - kep(mo * (1 - gap) * 3))
            viet(fx, toe(986, 800, (ta - 3.2) / 0.34, { n: 6, r: 14, d: 34, w: 9, g0: -110, g1: 60 }))
            // Bóng chim ưng: lượt đầu lướt nhanh, lượt hai lượn chậm rồi bỏ đi.
            let b = ''; const ung = (X, Y, k, g, a) => `<g transform="translate(${f(X)} ${f(Y)}) scale(${so3(k)} ${so3(k * 0.36)}) rotate(${f(g)})" opacity="${so3(a)}"><path d="${UNG}" fill="#1d1a16"/></g>`
            if (ta > 1.5 && ta < 2.5) { const u = (ta - 1.5) / 1.0; b += ung(tron(-360, 1420, u), tron(930, 868, u), 1.2, 0, 0.24) }
            if (ta > 4.1 && ta < 5.6) { const [X, Y, g] = doc(ta, [[4.1, 1460, 900, 180], [4.75, 800, 910, 180], [5.05, 650, 890, 180], [5.6, 1500, 860, 0]]); b += ung(X, Y, 1.05, g, 0.22) }
            viet(bong, h < 0.02 ? '' : b)
          }
        },
      },
    })

    /* ---------- 落: lá vàng rời cành, chao ba nhịp, đáp xuống ngủ ---------- */
    const LL = 1.7, NHIP_LA = [[1.4, 610, 386, 78], [2.55, 292, 486, 24], [3.7, 728, 606, -25], [4.85, 318, 726, 22], [5.85, 548, 814, -3]]
    const laLuc = (t) => {
      if (t <= NHIP_LA[0][0]) return NHIP_LA[0].slice(1)
      for (let i = 1; i < NHIP_LA.length; i++) if (t < NHIP_LA[i][0]) { const [a, X0, Y0, g0] = NHIP_LA[i - 1], [b, X1, Y1, g1] = NHIP_LA[i], u = (t - a) / (b - a), e = tron(u, (1 - C(u * PI)) / 2, 0.85); return [tron(X0, X1, e), tron(Y0, Y1, u) + (i === 4 ? 26 : 62) * S(u * PI), tron(g0, g1, muot(u))] }
      return NHIP_LA.at(-1).slice(1)
    }
    Object.assign(CANH, {
      落: {
        lon: LL, dat: 900, D: 8.2,
        vai: { la: { ai: 'lavang', x: 610, y: 496 } },
        dien: ['1.5 la mat tron 0.5', '2.2 la nhin trai', '3.2 la nhin phai', '4.4 la nhin trai', '5.3 la nhin xuong', '6.05 la mat ngu 2.3'],
        sua(the, ta, vai) {
          const p = the.la, m = vai.la.m, [X, Y, g] = laLuc(ta); const rung = khoang(ta, 0.5, 1.4, 0.2) * (0.4 + 0.6 * kep((ta - 0.5) / 0.9))
          const nay1 = 22 * xung(ta, 5.85, 6.18); p.xoay = g + 6 * S(ta * 30) * rung + 3 * S((ta - 6.3) * 1.7) * 0; m.x = X; m.y = Y - m.tam * m.s - nay1
          p.q += 0.09 * xung(ta, 5.85, 6.02) - 0.04 * xung(ta, 6.05, 6.3) + 0.012 * S(ta * 2.4) * len(ta, 6.4, 0.4); p.dat = len(ta, 5.3, 0.55); p.nhinRot = 0
          if (ta > 6.05) { p.nham = 0 }
        },
        dung(x) {
          const g = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), D = this.D
          return (ta, the, { hien }) => {
            const h = kep(hien)
            let s = mien('M-20 904C240 884 500 902 720 894S940 884 1044 896V1060H-20Z', '#d8c8a4')
            // Cành ở góc trên.
            const cut = ta >= 1.4
            s += `<g transform="translate(${f(330 * (1 - h))} ${f(-140 * (1 - h))})">${mien('M1060 72C920 96 800 98 700 118C640 130 590 136 548 146Q536 158 552 162C600 158 660 156 712 148C820 134 940 150 1060 140Z', '#8a5a34') + vach('M820 118Q780 74 726 62M930 128Q900 186 850 206', '#8a5a34', 17) + chiecLa(728, 62, -160, 0.95, LA_DAM) + chiecLa(850, 206, 150, 0.9, LA_NON) + (cut ? vach(`M549 152l${f(-3)} 16`, '#8a5a1e', 9) : vach('M552 154L549 166', '#8a5a1e', 9))}</g>`
            // Đường lá đã đi: nét đứt mảnh.
            if (ta > 1.5) { let d = ''; for (let t = 1.45; t <= Math.min(ta, 5.85); t += 0.06) { const [X, Y] = laLuc(t); d += `${d ? 'L' : 'M'}${f(X)} ${f(Y)}` } s += `<path d="${d}" fill="none" stroke="#9c8a68" stroke-width="4.5" stroke-dasharray="14 16" stroke-linecap="round" stroke-linejoin="round" opacity="${so3(1 - 0.4 * len(ta, 6.4, 0.8))}"/>` }
            viet(g, h < 0.02 ? '' : `<g opacity="${so3(h)}">${s}</g>`)
            let o = toe(549, 164, (ta - 1.4) / 0.36, { n: 7, r: 16, d: 46, w: 10, mau: '#c98a1e' }) + toe(548, 896, (ta - 5.85) / 0.36, { n: 6, r: 150, d: 46, w: 9, g0: -190, g1: 10, mau: '#b4a27c' })
            // Ngủ: ba chữ z nhỏ dần lên.
            for (let i = 0; i < 3; i++) { const u = (ta - 6.35 - i * 0.42) / 1.3; if (u > 0 && u < 1) { const X = 706 + 62 * u + 10 * S(u * 8), Y = 730 - 150 * u, a = 14 + 16 * u; o += `<g opacity="${so3(Math.min(1, (1 - u) * 2.4))}">${vach(`M${f(X - a)} ${f(Y - a)}H${f(X + a)}L${f(X - a)} ${f(Y + a)}H${f(X + a)}`, '#8d7f63', 9)}</g>` } }
            viet(tr, o)
          }
        },
      },
    })

    /* ---------- 变: sâu bò ăn lá, hoá kén, kén nứt, thành bướm ---------- */
    const LB = 3.4, CANH_Y = 420
    const uon = (m, t) => { const q = m.d.than.duong(t); m.than.setAttribute('d', (m.D = outline(uonDuong(q.P, q.W)))); for (const o of m.mon) o.duong?.(q).forEach((p, i) => o.g.children[i].setAttribute('d', outline(p))) }
    /** Viền thân sâu quanh đường sống P với nửa bề dày W (như nhom/5.js). */
    const uonDuong = (P, W, n = 26) => { const T = [], R = []; for (let i = 0; i <= n; i++) { const u = i / n, [x, y] = P(u), [a, b] = P(Math.min(1, u + 0.01)), [c, d] = P(Math.max(0, u - 0.01)), h = Math.hypot(a - c, b - d) || 1, nx = -(b - d) / h, ny = (a - c) / h, w = W(u), k = i % 2 ? 0 : 1; T.push([x + nx * w, y + ny * w, k ? 1 : 1]); R.unshift([x - nx * w, y - ny * w, 1]) } const [x0, y0] = P(0), [x1, y1] = P(1), w0 = W(0), w1 = W(1); return [...T, [x1 + (x1 - P(0.98)[0]) / (Math.hypot(x1 - P(0.98)[0], y1 - P(0.98)[1]) || 1) * w1, y1 + (y1 - P(0.98)[1]) / (Math.hypot(x1 - P(0.98)[0], y1 - P(0.98)[1]) || 1) * w1, 1], ...R, [x0 + (x0 - P(0.02)[0]) / (Math.hypot(x0 - P(0.02)[0], y0 - P(0.02)[1]) || 1) * w0, y0 + (y0 - P(0.02)[1]) / (Math.hypot(x0 - P(0.02)[0], y0 - P(0.02)[1]) || 1) * w0, 1]] }
    const BAY_BUOM = [[5.0, 520, 640], [6.5, 520, 630], [7.05, 292, 500], [7.6, 350, 262], [8.15, 668, 252], [8.65, 728, 520], [9.1, 548, 570], [9.6, 512, 560]]
    Object.assign(CANH, {
      变: {
        lon: LB, dat: 1000, D: 9.6,
        vai: { consau: { ai: 'consau', x: 660, y: CANH_Y + 6, hoa: [{ ai: 'ken', t: 2.25, giay: 0.7 }, { ai: 'buomto', t: 5.0, giay: 0.45 }] } },
        dien: ['1.2 consau nhin trai', '1.3 consau mat vui 0.6', '3.05 consau mat ngu 2', '5.85 consau mat tron 0.6', '6.5 consau mat vui 3'],
        sua(the, ta, vai) {
          const p = the.consau, sau = vai.consau.m, [ken, buom] = vai.consau.chuoi.map((h) => h.m)
          p.dat = 0; p.nhinRot = 0
          const bo = kep((ta - 0.45) / 1.0) ; sau.x = tron(668, 540, muot(bo)); sau.y = CANH_Y + 6 - 4 * Math.abs(S(bo * 2 * PI)); ken.x = 520; ken.y = CANH_Y + 24 + 98 * LB; const [X, Y] = doc(ta, BAY_BUOM); buom.x = X; buom.y = Y + 52 * LB
          // Lúc đang đổi dáng, dáng cũ và dáng mới đứng cùng một chỗ, chỗ ấy trôi dần từ cành xuống chỗ treo kén.
          for (const [cu, moi, t0, gi] of [[sau, ken, 2.25, 0.7], [ken, buom, 5.0, 0.45]]) { if (ta < t0 || ta > t0 + gi) continue; const u = muot((ta - t0) / gi), X0 = tron(cu.x, moi.x, u), Y0 = tron(cu.y, moi.y, u); cu.x = moi.x = X0; cu.y = moi.y = Y0 }
          if (ta < 2.25) { uon(sau, -PI / 2 + (bo < 1 ? bo * 4 * PI : 0)); const an = khoang(ta, 1.4, 2.05, 0.15); p.rot += -8 * an * Math.abs(S((ta - 1.4) * 11)); p.q += 0.02 * an; const cuon = len(ta, 1.95, 0.3); p.rot += -20 * cuon; p.q += 0.06 * cuon }
          else if (ta < 5) { // Kén: yên, rồi rung ba lần, mỗi lần mạnh hơn.
            const r = [[3.35, 5], [3.9, 9], [4.45, 14]].reduce((a, [t0, k]) => a + k * khoang(ta, t0, t0 + 0.38, 0.08) * S((ta - t0) * 34), 0); p.rot += r; p.q += 0.004 * Math.abs(r) + 0.012 * S(ta * 3)
          } else { const nhan = 1 - len(ta, 5.85, 0.62); p.q -= 0.42 * nhan; p.q += 0.02 * S(ta * 30) * nhan; const bay = len(ta, 6.5, 0.4); p.xoay = 9 * S((ta - 6.5) * 4.2) * bay * (1 - len(ta, 9, 0.4)) }
        },
        dung(x) {
          const g = x.el(x.sau, 'g'), vo = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), m = x.vai.consau.m, [ken, buom] = x.vai.consau.chuoi.map((h) => h.m)
          const boc = document.createElementNS(NS, 'g'); buom.g.before(boc); boc.append(buom.g)
          return (ta, the, { hien }) => {
            const h = kep(hien), p = the.consau
            let s = mien(`M-20 ${CANH_Y - 2}C240 ${CANH_Y + 6} 620 ${CANH_Y - 6} 900 ${CANH_Y + 2}Q960 ${CANH_Y + 4} 968 ${CANH_Y + 20}Q958 ${CANH_Y + 32} 900 ${CANH_Y + 28}C640 ${CANH_Y + 24} 260 ${CANH_Y + 46} -20 ${CANH_Y + 44}Z`, '#8a5a34') + vach(`M80 ${CANH_Y + 30}H250M620 ${CANH_Y + 14}H760`, '#6d4626', 7) + vach(`M872 ${CANH_Y + 6}Q894 ${CANH_Y - 36} 928 ${CANH_Y - 40}`, '#8a5a34', 14) + chiecLa(926, CANH_Y - 40, -52, 0.8, LA_DAM) + chiecLa(150, CANH_Y + 40, 62, 1.1, LA_DAM)
            // Cái lá sâu đang ăn: mỗi miếng cắn là một chỗ khuyết.
            s += chiecLa(262, CANH_Y - 2, -44, 1.7, LA_NON)
            for (const [a, b, r, t0] of [[392, CANH_Y - 82, 28, 1.5], [368, CANH_Y - 40, 24, 1.72], [398, CANH_Y - 122, 22, 1.94]]) if (ta > t0) s += cham(a, b, f(r * nay((ta - t0) / 0.2)), 'var(--giay)')
            viet(g, h < 0.02 ? '' : `<g opacity="${so3(h)}">${s}</g>`)
            let o = ''
            for (const t0 of [1.5, 1.72, 1.94]) o += toe(330, CANH_Y - 108, (ta - t0) / 0.24, { n: 4, r: 22, d: 30, w: 8, mau: LA_DAM, g0: -215, g1: -90 })
            // Tơ quấn quanh mình.
            const to = khoang(ta, 2.45, 3.3, 0.14); if (to > 0.02) for (let i = 0; i < 4; i++) { const u = kep((ta - 2.45 - i * 0.1) / 0.4); if (u <= 0) continue; const Y = CANH_Y + 100 + i * 84, rx = 130 - Math.abs(i - 1.6) * 16, a0 = ta * 9 + i * 1.7, d = Array.from({ length: 20 }, (_, j) => { const a = a0 + (j / 19) * 4.4 * u; return `${f(520 + rx * C(a))} ${f(Y + 26 * S(a) + j * 1.4)}` }).join('L'); o += `<g opacity="${so3(to)}">${vach('M' + d, '#c9b98f', 13) + vach('M' + d, M.trang, 8)}</g>` }
            // Cuống tơ treo kén, rồi vỏ rỗng nứt đôi còn lại.
            const treo = len(ta, 2.7, 0.3); if (treo > 0.02) viet(vo, `<g opacity="${so3(h * treo)}">${vach(`M520 ${CANH_Y + 18}V${CANH_Y + 34}`, '#b69a5e', 11) + (ta > 5.45 ? `<g transform="translate(520 ${CANH_Y + 24}) scale(1.6)">${mien('M0 0C-34 12-62 56-66 112L-42 92L-36 132L-20 92L-8 120C-4 82-2 40 0 0Z', '#d6bd84', `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round"`)}${mien('M4 2C36 10 56 40 60 84L44 70L38 104L24 68L14 94C12 62 8 30 4 2Z', '#c4a86c', `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round"`)}</g>` : '')}</g>`); else viet(vo, '')
            // Vết nứt có tia sáng.
            if (ta > 4.5 && ta < 5.15) { const u = kep((ta - 4.5) / 0.4), P = [[-6, -92], [10, -74], [-8, -56], [12, -40], [-6, -22], [6, -6]].map((q) => ken.raSan(p, q)), n = 1 + Math.floor(u * 5); o += vach('M' + P.slice(0, n + 1).map((q) => q.map(f).join(' ')).join('L'), '#f2b632', 17) + vach('M' + P.slice(0, n + 1).map((q) => q.map(f).join(' ')).join('L'), M.trang, 8); const [cx, cy] = ken.raSan(p, [0, -50]); o += toe(cx, cy, (ta - 4.55) / 0.55, { n: 12, r: 120, d: 90, w: 16, mau: '#f2b632' }) }
            // Bướm chui ra: loé, rồi vỗ cánh bay một vòng.
            o += toe(520, 640, (ta - 5.0) / 0.42, { n: 10, r: 150, d: 90, w: 15, mau: '#f2b632' })
            const bay = len(ta, 6.55, 0.3), vo0 = 1 - 0.34 * bay * (0.5 - 0.5 * C(ta * 17)) * (1 - 0.7 * len(ta, 9.05, 0.3)), X = buom.x
            boc.setAttribute('transform', `translate(${f(X)} 0) scale(${so3(vo0)} 1) translate(${f(-X)} 0)`)
            if (ta > 6.9 && ta < 9.2) for (let i = 0; i < 9; i++) { const t0 = ta - 0.12 - i * 0.11; if (t0 < 6.6) continue; const [a, b] = doc(t0, BAY_BUOM); o += `<g opacity="${so3((1 - i / 9) * 0.9)}">${sao(a + 36 * S(i * 2.7), b + 40 + 34 * C(i * 1.9), 17 - i, i % 2 ? '#f2b632' : '#ee7fa6')}</g>` }
            viet(tr, o)
          }
        },
      },
    })

    /* ---------- 生: trứng rung, nứt, gà con chui ra, gà mẹ cọ đầu ---------- */
    const ZIG = [[-40, -48], [-28, -58], [-15, -45], [-2, -59], [12, -45], [26, -57], [40, -46]]
    const zig = ZIG.map(([a, b]) => `L${a} ${b}`).join('')
    const VO_DUOI = `M-40 -40${zig}C40 -26 36 -18 31 -13Q18 0 0 0Q-18 0 -31 -13C-37 -20 -40 -30 -40 -40Z`
    const VO_TREN = `M-40 -48C-40 -66 -34 -84 -24 -93Q-13 -104 0 -104Q13 -104 24 -93C34 -84 40 -66 40 -46L26 -57L12 -45L-2 -59L-15 -45L-28 -58Z`
    const vo = (d) => `<path d="${d}" fill="#f8e6c4" stroke="${GIAY}" stroke-width="2.6" stroke-linejoin="round"/>`
    Object.assign(CANH, {
      生: {
        lon: 4.8, dat: 900, D: 8.6,
        vai: { me: { ai: 'gamaiphai', x: 300, y: 904 }, trung: { ai: 'trungga', x: 732, y: 892, lon: 0.64 }, con: { ai: 'gacon', x: 732, y: 870, lon: 1, rieng: 1 } },
        dien: ['0.6 me nhin trung', '1.5 me mat tron 0.5', '3.05 me mat tron 0.9', '4.95 me mat vui 0.6', '6.75 me mat vui 1.8', '4.1 con nhin ta', '4.9 con nhin trai', '5.45 con mat vui 0.3', '6.05 con mat vui 0.3', '6.65 con mat vui 1.9'],
        sua(the, ta, vai) {
          const p = the.me, e = the.trung, c = the.con, m = vai.con.m; nin(vai.me.m, p, ta, this.D, 0.3)
          e.rot += [[0.6, 4], [1.5, 7], [2.4, 11]].reduce((a, [t0, k]) => a + k * khoang(ta, t0, t0 + 0.55, 0.1) * S((ta - t0) * 24), 0); e.q += 0.05 * xung(ta, 3.35, 3.6); e.hien = ta < 3.6 ? e.hien : 0.001; e.dat = ta < 3.6 ? 1 : 0
          p.rot += 4 * len(ta, 0.6, 0.3) * (1 - len(ta, 3.7, 0.3)) - 5 * khoang(ta, 3.6, 4.4, 0.2)
          const coo = len(ta, 6.55, 0.5); p.rot += coo * (13 + 3 * S((ta - 7.1) * 9) * len(ta, 7.1, 0.2)); p.dx += 9 * coo; p.q += 0.02 * coo
          const u = kep((ta - 3.6) / 0.35), nhay = kep((ta - 4.45) / 0.5); c.hien = ta >= 3.6 ? tron(0.5, 1, muot(u * 1.4)) : 0
          m.x = tron(732, 678, muot(nhay)); m.y = tron(tron(872, 850, nay(u)), 910, muot(nhay)) - 150 * S(nhay * PI); c.dat = nhay >= 1 ? 1 : 0
          c.q += 0.14 * xung(ta, 4.93, 5.15) - 0.09 * S(nhay * PI); c.rot += 13 * S((ta - 5.05) * 27) * khoang(ta, 5.05, 5.45, 0.08)
          for (const t0 of [5.5, 6.05, 6.6]) { const k = xung(ta, t0, t0 + 0.34); c.q -= 0.08 * k; c.dy -= 5 * k }
          c.rot -= 9 * len(ta, 6.9, 0.3); c.dx -= 3 * len(ta, 6.9, 0.3)
        },
        dung(x) {
          const nen = x.el(x.sau, 'g'), sauVo = x.el(x.sau, 'g'), tr = x.el(x.truoc, 'g'), e = x.vai.trung.m, c = x.vai.con.m
          /** Ổ rơm: sợi rơm đan quanh tâm (X, Y), bán trục a, b. nua: 'sau' hoặc 'truoc'. */
          const o_ = (X, Y, a, b, nua) => { let s = nua === 'sau' ? `<ellipse cx="${X}" cy="${Y}" rx="${a}" ry="${b}" fill="#b98a3e"/>` : mien(`M${X - a} ${Y}C${X - a} ${Y + b * 1.5} ${X + a} ${Y + b * 1.5} ${X + a} ${Y}C${X + a * 0.5} ${Y + b * 0.55} ${X - a * 0.5} ${Y + b * 0.55} ${X - a} ${Y}Z`, '#cf9f48', `stroke="${GIAY}" stroke-width="6" stroke-linejoin="round"`); let d1 = '', d2 = ''; const n = Math.round(a / 9); for (let i = 0; i < n; i++) { const u = (i + 0.5) / n, X0 = X - a + 2 * a * u, v = S(u * PI), Y0 = Y + (nua === 'sau' ? -b * v * 0.85 : b * (0.45 + 0.6 * v)), d = `M${f(X0 - 34)} ${f(Y0 + ((i * 7) % 5) * 4 - 8)}l${f(62 + ((i * 11) % 4) * 6)} ${f((i % 3) * 9 - 9)}`; if (i % 2) d1 += d; else d2 += d } return s + vach(d1, '#e8c06a', 8) + vach(d2, '#a97a32', 7) }
          return (ta, the, { hien }) => {
            const h = kep(hien), q = the.trung
            viet(nen, h < 0.02 ? '' : `<g opacity="${so3(h)}">${mien('M-20 930C260 914 520 936 760 924S960 916 1044 926V1060H-20Z', '#d6c6a0') + o_(290, 876, 272, 52, 'sau') + o_(732, 892, 160, 30, 'sau')}</g>`)
            const M0 = `matrix(${e.maTran({ ...q, hien: 1 }).map((v) => v.toFixed(3)).join(' ')})`
            let s = '', sau = ''
            if (ta > 3.0 && ta < 3.6) { const u = kep((ta - 3.0) / 0.4), P = ZIG.map((a) => e.raSan(q, a)), n = Math.max(1, Math.round(u * (P.length - 1))); s += vach('M' + P.slice(0, n + 1).map((a) => a.map(f).join(' ')).join('L'), '#8a6a44', 9) + toe(P[n][0], P[n][1] - 6, (ta - 3.02) / 0.4, { n: 6, r: 20, d: 42, w: 9, g0: -160, g1: -20, mau: '#8a6a44' }) }
            if (ta >= 3.6) {
              const M1 = `matrix(${e.maTran({ ...q, hien: 1, rot: 0, q: 0 }).map((v) => v.toFixed(3)).join(' ')})`, duoi = `<g transform="${M1}">${vo(VO_DUOI)}</g>`
              if (ta < 4.62) s += duoi; else sau += duoi
              // Nửa vỏ trên: bật lên, đội trên đầu gà con, lúc lắc mình thì rơi.
              const bat = kep((ta - 3.6) / 0.32), roi = kep((ta - 5.1) / 0.45), dau = c.raSan(the.con, [-11, -50]), k = tron(e.s, c.s * 0.6, bat), P0 = e.raSan({ ...q, hien: 1, rot: 0, q: 0 }, [0, -50])
              let X = tron(P0[0], dau[0], muot(bat)), Y = tron(P0[1], dau[1] + 4, muot(bat)) - 110 * S(bat * PI), g = -12 * bat + the.con.rot * bat
              if (roi > 0) { X = tron(X, 874, roi); Y = tron(Y, 808, roi * roi) - 120 * S(roi * PI); g = tron(g, 168, roi) }
              s += `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g)}) scale(${so3(k)}) translate(0 50)">${vo(VO_TREN)}</g>`
              s += toe(732, 800, (ta - 3.6) / 0.36, { n: 9, r: 150, d: 60, w: 12, g0: -25, g1: 205, mau: '#c98a1e' })
            }
            viet(sauVo, h < 0.02 ? '' : `<g opacity="${so3(h)}">${sau}</g>`)
            s += o_(290, 876, 272, 52, 'truoc') + o_(732, 892, 160, 30, 'truoc')
            // Ba tiếng chiếp: ba vạch ở phía trên bên phải mỏ.
            for (const t0 of [5.5, 6.05, 6.6]) { const v = (ta - t0) / 0.45; if (v > 0 && v < 1) { const [X, Y] = c.raSan(the.con, [6, -44]); let d = ''; for (const a of [-0.95, -0.55, -0.15]) { const r0 = 90 + 46 * v, r1 = r0 + 52 * S(v * PI); d += `M${f(X + C(a) * r0)} ${f(Y + S(a) * r0)}L${f(X + C(a) * r1)} ${f(Y + S(a) * r1)}` } s += vach(d, GIAY, 24) + vach(d, M.cam, 13) } }
            // Gà mẹ mừng: tim nhỏ.
            for (let i = 0; i < 3; i++) { const u = (ta - 7.05 - i * 0.3) / 1.0; if (u > 0 && u < 1) s += tim(500 + i * 56 + 14 * S(u * 7), 560 - 190 * u, 30 * Math.min(1, u * 4) * Math.min(1, (1 - u) * 3)) }
            viet(tr, h < 0.02 ? '' : `<g opacity="${so3(h)}">${s}</g>`)
          }
        },
      },
    })
    const tim = (X, Y, r) => (r < 2 ? '' : `<path d="M${f(X)} ${f(Y + r)}C${f(X - r * 1.5)} ${f(Y)} ${f(X - r)} ${f(Y - r * 1.2)} ${f(X)} ${f(Y - r * 0.35)}C${f(X + r)} ${f(Y - r * 1.2)} ${f(X + r * 1.5)} ${f(Y)} ${f(X)} ${f(Y + r)}Z" fill="${M.son}" stroke="${GIAY}" stroke-width="6" stroke-linejoin="round"/>`)

    /* ---------- 活 死: cùng chậu, cùng chỗ, chạy ngược chiều ---------- */
    const CHAU = { x: 690, y: 920 }, MUC_X = 232, LH = 4.2
    /** Thân hoa theo mức sống L (0 gục, 1 thẳng). */
    const than = (L) => { const u = muot(L); return [[690, 736], [690, 580], [tron(812, 690, u), tron(398, 486, u)], [tron(858, 690, u), tron(560, 372, u)]] }
    const duongD = (P) => `M${P[0].join(' ')}C${P[1].map(f).join(' ')} ${P[2].map(f).join(' ')} ${P[3].map(f).join(' ')}`
    const daiThan = (P) => { let L = 0, a = P[0]; for (let i = 1; i <= 24; i++) { const b = bezier(P, i / 24); L += Math.hypot(b[0] - a[0], b[1] - a[1]); a = b } return L }
    const GOCCANH = (i) => -90 + (i * 360) / 7
    /** Một cánh hoa: tâm (X, Y), chĩa theo góc g. */
    const canhHoa = (X, Y, g, k, mau) => dat(`<ellipse cx="0" cy="0" rx="54" ry="37" fill="${mau}" stroke="${GIAY}" stroke-width="6"/>`, X, Y, g, k)
    const tamHoa = (L, bung) => { const T = than(L)[3]; return { X: T[0], Y: T[1], g: tron(62, 0, muot(L)), k: bung } }
    /** Cả cây hoa. L mức sống, xanh: màu xanh dâng từ gốc (活); nau: màu nâu lan từ ngọn xuống (死); q: cánh tươi 0…1; con: các cánh còn lại; bung: cỡ cánh; kieu: mắt. */
    const cayHoa = ({ L, xanh = null, nau = 0, q, con, bung, kieu, lac = 0, gx = 0, gy = 0 }) => {
      const P = than(L), dai = daiThan(P), NAU = '#8a6a48', LUC = '#5b8a3c'
      let s = vach(duongD(P), GIAY, 38) + vach(duongD(P), xanh == null ? LUC : NAU, 26)
      if (xanh != null && xanh > 0.01) s += `<path d="${duongD(P)}" fill="none" stroke="${LUC}" stroke-width="26" stroke-linecap="round" stroke-dasharray="${f(dai * xanh)} 99999"/>`
      if (xanh == null && nau > 0.01) { const R = [P[3], P[2], P[1], P[0]]; s += `<path d="${duongD(R)}" fill="none" stroke="${NAU}" stroke-width="26" stroke-linecap="round" stroke-dasharray="${f(dai * nau)} 99999"/>` }
      for (const [u, ben] of [[0.24, -1], [0.44, 1]]) { const [X, Y] = bezier(P, u), tuoi = xanh == null ? 1 - kep((nau - (1 - u) * 0.8) * 2.5) : kep((xanh - u) * 3.5), mo = muot(Math.min(L, 1) * 0.3 + tuoi * 0.7), a = ben < 0 ? tron(108, 204, mo) : tron(72, -24, mo); s += dat(mien(LA, pha('#9a7a50', '#7faa52', tuoi), `stroke="${GIAY}" stroke-width="5"`) + vach('M8-1Q48-7 82-7', pha('#6d5438', '#557f3b', tuoi), 5), X, Y, a + lac * ben, tron(1.05, 1.45, mo)) }
      const { X, Y, g } = tamHoa(L, bung), mauCanh = pha('#a58f78', '#e2739c', q), tam = pha('#a8865a', '#eebc44', q)
      let h = ''; for (let i = 0; i < 7; i++) { if (!con[i]) continue; const a = GOCCANH(i); h += canhHoa(C(a * RAD) * 90 * bung, S(a * RAD) * 90 * bung, a, bung, mauCanh) }
      h += cham(0, 0, 68, tam, `stroke="${GIAY}" stroke-width="7"`)
      if (kieu === 'xx') h += vach([-1, 1].map((b) => `M${b * 28 - 14}-18l28 28M${b * 28 + 14}-18l-28 28`).join(''), M.muc, 10)
      else h += mat(0, -6, 27, kieu === 'nham' ? 14 : 13, kieu === 'buon' ? 'mo' : kieu, gx, gy, M.muc) + (kieu === 'buon' ? vach('M-46-24L-16-36M46-24L16-36', M.muc, 8) : '') + (kieu === 'vui' ? vach('M-20 24Q0 44 20 24', M.muc, 8) : kieu === 'nham' && q < 0.5 ? vach('M-12 32Q0 24 12 32', M.muc, 7) : '')
      return s + `<g transform="translate(${f(X)} ${f(Y)}) rotate(${f(g + lac)})">${h}</g>`
    }
    const RAD = PI / 180
    const nenChau = (kho) => mien('M-20 926C240 912 520 928 760 920S960 914 1044 922V1060H-20Z', kho ? '#cfae7c' : '#d6c6a0') + (kho ? vach('M40 952l52 14l26 30M92 966l40-10M430 944l34 26l-12 36M464 970l48 6M880 948l-40 22l14 34M840 970l-38 2M600 990l30-22l46 8M250 975l-22 24', '#8a6a44', 6) : [[80, 960], [420, 985], [930, 955], [560, 998]].map(([a, b]) => E(a, b, 13, 7, '#c2ae82')).join(''))
    const vaiChau = { ai: 'chaudat', x: CHAU.x, y: CHAU.y }
    Object.assign(CANH, {
      活: {
        lon: LH, dat: 920, D: 8.5,
        vai: { muc: { ai: 'muctinh', x: MUC_X, them: ['mieng -38:1.15 0.4 meo 1.6 cuoi 3.1 ha 4.4 cuoi 5.5 hato 6.4 cuoito 8.5 0', 'maHong 5.8 8.4'] }, chau: vaiChau },
        dien: ['5.65 muc mat vui 2.6'],
        /** Bình tưới: [x, y, góc]. */
        binhLuc: (t) => doc(t, [[1.0, 462, 862, 0], [1.55, 512, 512, 4], [1.85, 520, 502, 34], [2.9, 520, 502, 34], [3.15, 510, 520, 0], [3.65, 420, 866, 0]]),
        sua(the, ta, vai) {
          const p = the.muc, m = vai.muc.m; nin(m, p, ta, this.D, 0.3); giauTay(p)
          const cam = khoang(ta, 0.95, 3.6, 0.3); p.rot += 4 * cam
          ngo(vai, the, 'muc', ta < 1.2 ? [800, 560] : ta < 3.1 ? [690, 720] : [720, 420], khoang(ta, 0.3, 8.3, 0.3))
          const vui = len(ta, 5.65, 0.2); p.dy -= 10 * Math.abs(S((ta - 5.65) * 6.5)) * khoang(ta, 5.65, 7.6, 0.2); p.q += 0.05 * xung(ta, 0, 0.5) * 0; p.rot += 4 * S((ta - 5.65) * 5) * vui
          for (const [t, s] of [['T', -1], ['P', 1]]) { p.tay[t] = phaTay(p.tay[t], { c: [s * 46, -84 + 6 * S(ta * 9 + s)], k: 0.8, dai: 54 }, khoang(ta, 5.75, 8.3, 0.25)); if (ta < 0.9 || (ta > 3.95 && ta < 5.7) || (s < 0 && ta < 5.8)) p.tay[t] = phaTay({ c: [s * 33, -14], k: 1, dai: 44 }, p.tay[t], Math.max(khoang(ta, 5.75, 8.3, 0.25), 0)) }
          the.chau.q += 0.05 * xung(ta, 5.6, 5.95)
        },
        dung(x) {
          const nen = x.el(x.sau, 'g'), hoa = x.el(x.sau, 'g'), g = x.el(x.truoc, 'g'), binhG = x.el(x.truoc, 'g'), tr = x.el(x.truoc, 'g'), m = x.vai.muc.m, T = tua().tuaVai(x, 'muc')
          return (ta, the, { hien }) => {
            const h = kep(hien), p = the.muc
            viet(nen, h < 0.02 ? '' : `<g opacity="${so3(h)}">${nenChau(false)}</g>`)
            const L = len(ta, 3.25, 1.55), xanh = kep((ta - 2.7) / 1.8), q = len(ta, 3.9, 1.1), bung = tron(0.66, 0.86, len(ta, 4.6, 0.6)) + 0.28 * nay((ta - 5.6) / 0.4) * (ta > 5.6 ? 1 : 0)
            const lac = 3 * S(ta * 2.2) * (1 - L) * 0.4 + 7 * S((ta - 5.8) * 4.2) * len(ta, 5.8, 0.4)
            const cay = cayHoa({ L, xanh, q, con: [1, 1, 1, 1, 1, 1, 1], bung, kieu: ta < 5.2 ? 'nham' : ta < 5.65 ? 'tron' : 'vui', lac, gx: -0.7 })
            viet(hoa, h < 0.02 ? '' : `<g transform="translate(690 736) scale(${so3(h)}) translate(-690 -736)">${cay}</g>`)
            // Bình tưới trong tua.
            const [BX, BY, BG] = this.binhLuc(ta), k = 1.05, c = C(BG * RAD), s = S(BG * RAD), quai = [BX + k * (-14 * c + 92 * s), BY + k * (-14 * s - 92 * c)], voi = [BX + k * (142 * c + 54 * s), BY + k * (142 * s - 54 * c)]
            const nam = khoang(ta, 0.55, 3.85, 0.3), A = m.raSan(p, [27, -34])
            const o = T(the, nam > 0.02 ? tua().TUA.quan(A, -20, quai, { r: 22, tu: 20, c: 0.5 }) : null, { w: [25, 12], k: h * nam })
            viet(binhG, h < 0.02 ? '' : `<g opacity="${so3(h)}">${dat(binh, BX, BY, BG, k)}</g>`)
            let n = tua().deLen(o, 0.86)
            const chay = khoang(ta, 1.85, 2.95, 0.15); if (chay > 0.02) for (let i = 0; i < 12; i++) { const u = ((ta - 1.85) * 2.1 + i / 12) % 1, j = (i % 3) - 1; n += giot(tron(voi[0], 706 + j * 26, u) + j * 6, tron(voi[1], 730, u * u) - 30 * S(u * PI), (15 - (i % 4) * 2) * chay) }
            for (const t0 of [2.2, 2.55, 2.9]) n += toe(700, 722, (ta - t0) / 0.3, { n: 4, r: 14, d: 34, w: 9, mau: NUOC, g0: -165, g1: -15 })
            // Sống lại: tia sáng quanh hoa, lá bật.
            n += toe(690, 372, (ta - 5.62) / 0.5, { n: 12, r: 190, d: 80, w: 14, mau: '#f2b632' })
            if (ta > 5.9 && ta < 8.3) for (const [a, b, ph] of [[500, 250, 0], [890, 300, 2.1], [880, 520, 4.2]]) n += sao(a, b, 30 * Math.max(0, S(ta * 5 + ph)), '#f2b632')
            viet(tr, h < 0.02 ? '' : `<g opacity="${so3(h)}">${n}</g>`)
          }
        },
      },
      死: {
        lon: LH, dat: 920, D: 8.8,
        vai: { muc: { ai: 'muctinh', x: MUC_X, rieng: 1 }, chau: vaiChau },
        dien: ['5.7 muc nhin phai'],
        xMuc: (t) => tron(-150, MUC_X, kep((t - 5.45) / 1.25)),
        sua(the, ta, vai) {
          const p = the.muc, m = vai.muc.m; p.hien = ta > 5.45 ? 1 : 0; m.x = this.xMuc(ta); giauTay(p); p.nhinRot *= 0
          const di = ta > 5.45 && ta < 6.7 ? 1 : 0; if (di) { diBuoc(p, (ta - 5.45) * 2.6); p.rot += 2.5 * S((ta - 5.45) * 16) }
          p.gx = 0.8; p.gy = tron(-0.1, 0.5, len(ta, 7.45, 0.6))
          const cui = len(ta, 7.55, 0.7); p.rot += 9 * cui; p.q += 0.05 * cui; p.mat = ta > 7.75 ? 'ngu' : ta > 6.6 ? 'buon' : null
          p.tay.T = phaTay(p.tay.T, { c: [-32, -13], k: 1, dai: 44 }, 1); p.tay.P = phaTay({ c: [32, -13], k: 1, dai: 44 }, { c: [14, -38], k: 0.1, dai: 1 }, len(ta, 6.75, 0.2))
        },
        dung(x) {
          const nen = x.el(x.sau, 'g'), hoa = x.el(x.sau, 'g'), roi = x.el(x.truoc, 'g'), non = x.el(x.truoc, 'g'), tr = x.el(x.truoc, 'g'), m = x.vai.muc.m, T = tua().tuaVai(x, 'muc')
          const RUNG = [[0, 1.35, 596, 934], [2, 2.55, 902, 940], [5, 3.75, 660, 948], [1, 5.0, 958, 930], [3, 5.08, 838, 952], [4, 5.14, 748, 966], [6, 5.04, 540, 958]]
          return (ta, the, { hien }) => {
            const h = kep(hien), p = the.muc, L = 1 - len(ta, 2.0, 2.8), nau = kep((ta - 1.6) / 3.0), q = 1 - len(ta, 2.3, 2.2)
            // Nắng gắt, đất nứt.
            let s = ''; for (let i = 0; i < 10; i++) { const a = (i / 10) * 2 * PI + ta * 0.15, r = 92 + 10 * S(ta * 3 + i * 2); s += `M${f(138 + C(a) * 74)} ${f(150 + S(a) * 74)}L${f(138 + C(a) * (r + 22))} ${f(150 + S(a) * (r + 22))}` }
            viet(nen, h < 0.02 ? '' : `<g opacity="${so3(h)}">${cham(138, 150, 56, '#f2b632') + vach(s, '#f2b632', 14) + nenChau(true)}</g>`)
            const con = [1, 1, 1, 1, 1, 1, 1]; for (const [i, t0] of RUNG) if (ta >= t0) con[i] = 0
            const bung = tron(1.12, 0.84, len(ta, 2.0, 2.8)), lac = 2.5 * S(ta * 2.2) * (1 - len(ta, 4.6, 0.5))
            const cay = cayHoa({ L, nau, q, con, bung, kieu: ta < 2.3 ? 'mo' : ta < 4.2 ? 'buon' : ta < 5.0 ? 'nham' : 'xx', lac })
            viet(hoa, h < 0.02 ? '' : `<g transform="translate(690 736) scale(${so3(h)}) translate(-690 -736)">${cay}</g>`)
            // Cánh rụng: chao rồi nằm trên đất.
            let o = ''; for (const [i, t0, ex, ey] of RUNG) { if (ta < t0) continue; const u = kep((ta - t0) / 0.95), c = tamHoa(1 - len(t0, 2.0, 2.8), 1), a = GOCCANH(i) + c.g, b0 = tron(1.12, 0.84, len(t0, 2.0, 2.8)), X0 = c.X + C(a * RAD) * 90 * b0, Y0 = c.Y + S(a * RAD) * 90 * b0, q0 = 1 - len(Math.max(t0, ta - 1.2), 2.3, 2.2); o += canhHoa(tron(X0, ex, muot(u)) + 34 * S(u * 9) * (1 - u), tron(Y0, ey, u * u * 0.6 + u * 0.4), a + 260 * muot(u) * (i % 2 ? 1 : -1) * 0.7, tron(b0, 0.82, u), pha('#a58f78', '#e2739c', q0 * (1 - 0.6 * u))) }
            viet(roi, h < 0.02 ? '' : `<g opacity="${so3(h)}">${o}</g>`)
            // Mực đội nón đi tới, ngả nón ôm trước ngực, cúi đầu.
            const thao = len(ta, 6.95, 0.6), co = ta > 5.45 ? 1 : 0, dinh = m.raSan(p, [0, -119]), nguc = m.raSan(p, [34, -30]), cam = khoang(ta, 6.7, 9.4, 0.25)
            const NX = tron(dinh[0], nguc[0], thao) + 120 * S(thao * PI), NY = tron(dinh[1], nguc[1], thao) - 20 * S(thao * PI), NG = tron(0, -14, thao) + (p.rot) * (1 - thao)
            const tay = T(the, co && cam > 0.02 ? tua().TUA.quan(m.raSan(p, [27, -55]), 10, [NX + 62, NY + 2], { r: 24, tu: 110, c: 0.55 }) : null, { w: [25, 12], k: h * cam })
            const nonVe = `<g transform="translate(${f(NX)} ${f(NY)}) rotate(${f(NG)})">${mien('M-52 4C-54-40-40-64 0-64S54-40 52 4Z', '#7b5a3c', `stroke="${GIAY}" stroke-width="7" stroke-linejoin="round"`)}${vach('M-50-8Q0 6 50-8', '#4f3320', 14)}<ellipse cx="0" cy="8" rx="88" ry="17" fill="#7b5a3c" stroke="${GIAY}" stroke-width="7"/></g>`
            viet(non, co && h > 0.02 ? `<g opacity="${so3(h)}">${nonVe}${thao > 0.05 ? tua().deLen(tay, 0.84) : ''}</g>` : '')
            viet(tr, '')
          }
        },
      },
    })
    /** Bước chân: tua dưới nhấc so le. */
    function diBuoc(p, z) { p.chan = (i, [x, y]) => [x + 6 * S(z * 2 * PI + i * 2.1), y - 5 * Math.max(0, S(z * 2 * PI + i * 2.1))] }
  }
}
