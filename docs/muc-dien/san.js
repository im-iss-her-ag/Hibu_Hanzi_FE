/* SÂN KHẤU: một dòng kịch bản -> một cảnh diễn trên chính con chữ.
   Ô vuông 1024 x 1024, đúng hệ toạ độ của nét chữ. k = 0 là chữ, k = 1 là cảnh. */
const TY = 10.24, DOI = 0.86, CO_MUC = 1024 / 124 / 100, MAU = 112
const lapT = (t, T) => (((t % T) + T) % T) / T
/** 0 -> 1 -> 0, bắt đầu từ 0. */
const len_ = (t, w) => (1 - C(t * w)) / 2
/** Bung ra hơi quá rồi về đúng cỡ. */
const bung = (u) => { u = kep(u); return u === 0 ? 0 : 1 + 2.4 * (u - 1) ** 3 + 1.4 * (u - 1) ** 2 }
/** 1 ngay sau mỗi nhát bổ (cùng nhịp với vungTay), khép về 0 trước nhát sau. */
const nhat = (t) => { const p = lapT(t, NHIP); return p < 0.2 ? 1 - muot(p / 0.2) : p < 0.6 ? 0 : muot((p - 0.6) / 0.08) }
/** Bậc thang theo nhát bổ: trả về [mức cũ, mức mới, phần đã qua], 4 nhát một vòng. */
const bac = (t) => { const h = t / NHIP + 0.4, n = Math.floor(h) % 4; return [(n + 3) % 4, n, kep((h % 1) / 0.12)] }

/* ---------- CHUYỂN ĐỘNG ----------
   Trả về: x, y theo cỡ của vật; X, Y theo % sân; r độ; k, sx, sy tỉ lệ; o độ rõ; g mốc xoay (D đáy, T tâm, N đỉnh, L trái);
   manh(i, n, h) cho từng mảnh hoặc từng nét, h là hướng ngang của mảnh so với tâm (-1..1). */
const DONG = {
  nhun: (t) => ({ sy: 1 + S(t * 4) * 0.055, sx: 1 - S(t * 4) * 0.035 }), lac: (t) => ({ r: S(t * 2.6) * 6 }), dua: (t) => ({ g: 'N', r: S(t * 2.2) * 9 }), lung: (t) => ({ g: 'N', r: S(t * 3) * 12 }),
  gat: (t) => ({ r: Math.max(0, S(t * 4)) * 11 }), nghieng: (t) => ({ r: -len_(t, 2) * 12 }), vay: (t) => ({ r: S(t * 7) * 11 }), gam: (t) => ({ r: Math.max(0, S(t * 6)) * 5 }),
  rung: (t) => { const a = kep(S(t * 1.6) * 3 + 1); return { g: 'T', x: S(t * 38) * 0.012 * a, r: S(t * 31) * 1.6 * a } },
  moc: (t) => { const p = lapT(t, 4), u = p < 0.6 ? 1 : p < 0.68 ? 1 - muot((p - 0.6) / 0.08) : p < 0.72 ? 0 : bung((p - 0.72) / 0.18); return { sx: 0.4 + 0.6 * u, sy: u, o: u > 0.03 ? 1 : 0 } },
  dap: (t) => ({ g: 'T', k: 1 + Math.max(0, S(t * 5)) * 0.1 }), dapnhanh: (t) => ({ g: 'T', k: 1 + Math.max(0, S(t * 11)) * 0.13 }), dapcham: (t) => ({ g: 'T', k: 1 + Math.max(0, S(t * 2.2)) * 0.1 }),
  roi: (t, n) => { if (n > 1) return { manh: (i) => { const p = lapT(t * 0.75 + i * 0.37 + 0.5, 1); return { y: (p - 0.5) * 0.55, o: Math.min(1, p * 5, (1 - p) * 5) } } }; const p = lapT(t, 2.4), u = (p - 0.42) / 0.3; return p < 0.32 ? {} : p < 0.38 ? { o: 1 - (p - 0.32) / 0.06 } : p < 0.42 ? { o: 0 } : u < 1 ? { Y: -(1 - u * u) * 30 } : { y: -Math.abs(S((p - 0.72) * 22)) * 0.12 * (1 - p) * 4 } },
  roicham: (t) => { const p = lapT(t + 2, 4.6); return { g: 'T', Y: -20 + 36 * p, X: S(t * 2.4) * 5, r: S(t * 2.4) * 20, o: Math.min(1, p * 9, (1 - p) * 9) } },
  chay: (t, n) => (n > 1 ? { manh: (i) => { const p = lapT(t * 0.9 + i * 0.33 + 0.5, 1); return { y: (p - 0.5) * 0.4, x: S(p * 6 + i) * 0.03, o: Math.min(1, p * 5, (1 - p) * 5) } } } : { X: S(t * 1.6) * 9, y: -Math.abs(S(t * 9)) * 0.05, lat: C(t * 1.6) > 0 ? 1 : -1 }),
  chop: (t) => ({ g: 'T', o: S(t * 5) > -0.4 ? 1 : 0.2, k: 1 + S(t * 5) * 0.05 }), nhoa: (t) => ({ g: 'T', o: 1 - 0.88 * len_(t, 1.5) }), an: () => ({ o: 0 }), sang: (t) => ({ o: 0.35 + 0.65 * len_(t, 2) }), lapl: (t) => ({ g: 'T', k: 1 + S(t * 6) * 0.04 }),
  len: (t) => { const p = lapT(t, 2.8); return { Y: -18 * p, o: 1 - p ** 2, k: 0.9 + 0.25 * p, g: 'T' } },
  di: (t, n) => ({ manh: (i) => { const p = lapT(t * 0.45 - i / (n + 1.2), 1); return { o: p < 0.72 ? 1 : 0.12 } } }), lui: (t, n) => (n > 1 ? { manh: (i) => { const p = lapT(t * 0.9 + i / n, 1); return { x: -p * 0.3, o: 1 - p } } } : { k: 1 - 0.4 * len_(t, 1.2), Y: -8 * len_(t, 1.2), o: 1 - 0.5 * len_(t, 1.2) }),
  demnhip: (t, n) => ({ manh: (i) => { const on = Math.floor(t * 1.6) % n === i; return { k: on ? 1.2 : 1, o: on ? 1 : 0.4 } } }), soi: (t) => ({ manh: (i) => ({ y: -Math.abs(S(t * 7 + i * 1.3)) * 0.1 }) }), buoc: (t) => ({ X: S(t * 1.3) * 3, manh: (i) => ({ y: -Math.max(0, S(t * 5 + i * P)) * 0.09 }) }),
  tach: (t, n) => ({ manh: (i, _, h, v) => ({ x: h * 0.09 * nhat(t), y: n > 2 ? v * 0.09 * nhat(t) : 0 }) }), mohai: (t) => ({ manh: (i, n, h) => ({ x: h * 0.13 * len_(t, 1.9) }) }), mo: (t, n) => (n > 1 ? { manh: (i, _, h) => ({ sx: 1 - 0.74 * muot(len_(t, 1.7) * 1.5), g: h < 0 ? 'L' : 'R' }) } : { g: 'L', sx: 1 - 0.5 * len_(t, 1.7) }),
  lat: (t) => { const p = lapT(t, 2.4), u = p < 0.45 ? 0 : muot((p - 0.45) / 0.35); return { g: 'T', sx: C(u * 2 * P) || 0.01 } }, up: (t) => { const p = lapT(t, 3.4); return { g: 'T', r: p < 0.35 ? 0 : p < 0.5 ? muot((p - 0.35) / 0.15) * 180 : p < 0.8 ? 180 : p < 0.95 ? 180 + muot((p - 0.8) / 0.15) * 180 : 360 } },
  dong: (t) => { const p = lapT(t + 0.5, 2.8); return { g: 'T', r: -6, k: p < 0.12 ? tron(2.2, 1, p / 0.12) : 1, o: p < 0.12 ? p / 0.12 : p > 0.9 ? (1 - p) * 10 : 1 } }, troi: (t) => ({ X: S(t * 0.9) * 6, Y: S(t * 1.7) }), lan: (t) => ({ g: 'T', X: S(t * 1.5) * 8, r: S(t * 1.5) * 150 }),
  tut: (t) => { const p = lapT(t + 0.3, 4.6), u = p < 0.35 ? 0 : muot((p - 0.35) / 0.45); return { Y: u * 26, o: Math.min(1, p * 15, 1 - kep((u - 0.55) / 0.4)) } }, phong: (t) => ({ g: 'T', k: 1 + S(t * 2.6) * 0.09 }), nay: (t) => { const v = Math.abs(S(t * 3.4)); return { y: -v * 0.36, sy: 1 - 0.14 * kep(1 - v * 4), sx: 1 + 0.1 * kep(1 - v * 4) } },
  xoay: (t) => { const c = C(t * 3); return { g: 'T', sx: Math.abs(c) < 0.12 ? 0.12 : c } }, quay: (t) => ({ g: 'T', kim: t * 75, r: t * 60 }), nhac: (t) => ({ y: -len_(t, 2.2) * 0.17 }), xoc: (t) => ({ y: -Math.abs(S(t * 9)) * 0.022, r: S(t * 7) * 1.6 }), phi: (t) => ({ X: S(t * 1.3) * 3, y: -Math.abs(S(t * 8)) * 0.07, r: S(t * 8) * 4 }),
  lun: (t) => { const [a, b, u] = bac(t); return { y: tron(a, b, u) * 0.075 } }, thu: (t) => { const [a, b, u] = bac(t); return { k: 1 - tron(a, b, u) * 0.15 } }, de: (t) => ({ y: Math.abs(S(t * 2.4)) * 0.05, sy: 1 - Math.abs(S(t * 2.4)) * 0.05 }),
  vut: (t) => { const p = lapT(t, 3), u = (p - 0.52) / 0.2; return p < 0.4 ? {} : p < 0.52 ? { x: -0.08 * muot((p - 0.4) / 0.12) } : u < 1 ? { X: 62 * u * u, Y: -40 * u * u, o: 1 - u } : p < 0.88 ? { o: 0 } : { o: (p - 0.88) / 0.12 } },
  trang: (t) => ({ trang: len_(t, 1.6) }), chedoi: (t) => ({ doi: nhat(t) * 7 }), can: (t) => ({ can: Math.min(3, Math.floor(lapT(t, 4.5) * 5)) }), mac: (t) => ({ y: -0.36 * (1 - muot(len_(t + 1.6, 1.8) * 1.6 - 0.2)) }),
  cam: (t) => { const p = lapT(t, 3.2), u = (p - 0.72) / 0.08; return p < 0.15 ? { r: S(t * 50) * 3 * (1 - p / 0.15) } : p < 0.6 ? {} : p < 0.66 ? { o: 1 - (p - 0.6) / 0.06 } : u < 0 ? { o: 0 } : u < 1 ? { Y: -(1 - u) * 60 } : { r: S(t * 50) * 3 * (1 - (p - 0.8) / 0.2) } },
  voi: (t) => ({ voi: lapT(t, 4.6) < 0.8 ? lapT(t, 4.6) / 0.8 : 1 - (lapT(t, 4.6) - 0.8) / 0.2 }), no: (t) => { const p = lapT(t, 4.2), u = p < 0.6 ? 1 : p < 0.68 ? 1 - muot((p - 0.6) / 0.08) * 0.85 : 0.15 + 0.85 * bung((p - 0.68) / 0.22); return { g: 'T', k: u } },
  sap: (t) => { const p = lapT(t, 3.6), u = (p - 0.32) / 0.2; return p < 0.32 ? { r: S(t * 40) * 0.9 } : u < 1 ? { r: 24 * u * u, y: 0.05 * u } : p < 0.86 ? { r: 24 + S(kep((p - 0.52) / 0.12) * P) * -5, y: 0.05 } : { r: 24 * (1 - (p - 0.86) / 0.14), y: 0.05 * (1 - (p - 0.86) / 0.14) } },
  quanh: (t) => ({ X: S(t * 1.4) * 9, Y: (1 - C(t * 1.4)) * -4, lat: C(t * 1.4) > 0 ? 1 : -1 }), qualai: (t) => ({ X: S(t * 1.6) * 24 }), ha: (t) => ({ sy: 1 + S(t * 4) * 0.08, sx: 1 - S(t * 4) * 0.03 }), bo: (t) => { const p = lapT(t + 3, 6); return { X: -12 + 24 * p, sx: 1 + S(t * 5) * 0.07, o: Math.min(1, p * 12, (1 - p) * 12) } },
  rot: (t) => { const p = lapT(t, 3), u = (p - 0.3) / 0.3; return { g: 'T', ...(u < 0 ? { k: 1 + S(t * 14) * 0.05 } : u < 1 ? { Y: 34 * u * u, r: 90 * u, o: 1 - u * u } : p < 0.86 ? { o: 0 } : { o: (p - 0.86) / 0.14 }) } }, xa: (t) => ({ k: 0.95 + 0.05 * S(t * 1.2) }), trondan: (t) => ({ che: len_(t, 0.9) }),
  tien: (t) => ({ X: S(t * 0.8) * 4, y: S(t * 2.4) * 0.015, r: S(t * 2.4) * 2.4 }), quacung: (t) => ({ X: S(t * 0.8) * 16, Y: S(t * 0.8) ** 2 * 9 }), khep: (t) => ({ g: 'T', sy: 1 - 0.92 * len_(t, 1.5) ** 2 }), luon: (t) => ({ g: 'T', X: S(t * 1.8) * 2.5, r: S(t * 3) * 5 }), vung: (t) => ({ g: 'T', r: S(t * 12) * 11, y: S(t * 9) * 0.04 }),
  vocanh: (t) => ({ y: -Math.max(0, S(t * 2.6)) * 0.28, r: S(t * 9) * 3 }), chayqua: (t) => { const p = lapT(t + 2.4, 5); return { X: p < 0.4 ? -80 * (1 - muot(p / 0.4)) : p < 0.62 ? 0 : 80 * ((p - 0.62) / 0.38) ** 2 } }, dung: (t) => { const p = lapT(t, 3.6); return p < 0.55 ? {} : p < 0.72 ? { Y: -16 * muot((p - 0.55) / 0.17) } : p < 0.88 ? { Y: -16 * (1 - muot((p - 0.72) / 0.16)) } : {} },
  cai: (t) => ({ Y: -7 * (1 - muot(len_(t + 1.7, 1.9) * 1.6)) }), den: (t) => { const p = lapT(t + 1.4, 4.4); return { X: 26 * (1 - muot(p / 0.32)), y: p < 0.32 ? -Math.abs(S(t * 9)) * 0.04 : 0, o: Math.min(1, p * 12, (1 - p) * 12) } },
  doc: (t) => { const p = lapT(t, 4), u = p < 0.2 ? 0 : p < 0.4 ? muot((p - 0.2) / 0.2) : p < 0.82 ? 1 : 1 - muot((p - 0.82) / 0.18); return { g: 'T', r: -112 * u, y: -0.1 * u } },
  catngang: (t) => ({ cat: nhat(t) }), doicho: (t) => ({ manh: (i) => { const h = t / 1.1, n = Math.floor(h), u = muot((h % 1) * 1.7 - 0.3), a = (i + n) % 3, b = (a + 1) % 3; return { x: (tron(a, b, u) - i) * 0.34, y: -S(u * P) * (b < a ? -0.2 : 0.2) } } }),
  trung: (t) => { const p = lapT(t, 2.8), u = (p - 0.8) / 0.09; return p < 0.55 ? { r: S(t * 50) * 2.4 * kep(1 - p * 6) } : p < 0.62 ? { o: 1 - (p - 0.55) / 0.07 } : u < 0 ? { o: 0 } : u < 1 ? { X: -(1 - u) * 62 } : { r: S(t * 50) * 2.4 } }, nacthang: (t) => { const [a, b, u] = bac(t); return { y: -tron(a, b, u) * 0.15 } },
  vuot: (t) => { const p = lapT(t + 1.4, 3.4); return { X: -30 + 60 * muot(p), o: Math.min(1, p * 9, (1 - p) * 9) } }, nhay: (t) => ({ g: 'T', o: lapT(t, 2) < 0.5 ? 1 : 0, k: 0.9 + 0.12 * bung(lapT(t, 2) * 5) }), gian: (t) => ({ g: 'T', sx: 1 + 0.3 * len_(t, 1.8) }),
  xeplen: (t) => ({ manh: (i, n) => { const p = lapT(t + 3.2, 5) * n * 1.5 - i, u = kep(p * 2.4); return { y: -(1 - u * u) * 0.5, o: p > 0 ? 1 : 0 } } }), rap: (t) => ({ manh: (i, n, h, v) => { const p = lapT(t, 3.6), u = p < 0.55 ? 0 : p < 0.7 ? muot((p - 0.55) / 0.15) : 1 - muot((p - 0.72) / 0.2); return { x: h * 0.16 * u, y: v * 0.16 * u } } }),
  huc: (t) => { const p = lapT(t, NHIP); return { X: p < 0.5 ? -6 * muot(p * 2) : p < 0.6 ? tron(-6, 3, (p - 0.5) / 0.1) : 3 * (1 - (p - 0.6) / 0.4) } }, huct: (t) => { const p = lapT(t, NHIP); return { X: -(p < 0.5 ? -6 * muot(p * 2) : p < 0.6 ? tron(-6, 3, (p - 0.5) / 0.1) : 3 * (1 - (p - 0.6) / 0.4)) } }, toe: (t) => { const p = lapT(t, NHIP); return { g: 'T', o: p > 0.58 && p < 0.9 ? 1 - (p - 0.58) / 0.32 : 0, k: p > 0.58 ? 0.7 + (p - 0.58) * 1.6 : 0.7 } },
  ngabang: (t) => { const p = lapT(t, 5), u = p < 0.45 ? 0 : p < 0.6 ? muot((p - 0.45) / 0.15) : p < 0.82 ? 1 : 1 - muot((p - 0.82) / 0.18); return { g: 'T', r: 90 * u } }, doimau: (t) => ({ sac: Math.floor(t * 0.9) % 4, y: S(t * 3) * 0.02 }), rut: (t) => ({ manh: (i) => (i ? { x: -0.13 * len_(t, 1.7), y: -0.16 * len_(t, 1.7) } : {}) }), gap: (t) => ({ y: -len_(t, 2) * 0.06, manh: (i) => ({ r: (i ? 1 : -1) * 5 * (1 - len_(t, 4)) }) }),
  bolen: (t) => { const p = lapT(t + 2, 4); return { g: 'T', Y: 14 - 28 * p, r: S(t * 7) * 8, o: Math.min(1, p * 9, (1 - p) * 9) } }, day: (t) => { const p = lapT(t + 3.6, 5); return { voi: p < 0.75 ? 1 - p / 0.75 : 0 } }, quayngang: (t) => ({ g: 'T', sy: C(t * 6 + 1.57) || 0.02 }), buocchan: (t) => { const s = Math.max(0, S(t * P)); return { y: -s * 0.22, r: -s * 14 } }, baylen: (t) => { const p = lapT(t + 1.4, 4.2); return { g: 'T', Y: 8 - 28 * p, X: S(t * 2) * 5, r: S(t * 2) * 18, o: Math.min(1, p * 9, (1 - p) * 6) } }, boitren: (t) => ({ g: 'T', x: S(t * 2) * 0.03, r: S(t * 3) * 5, y: S(t * 1.6) * 0.02 }),
  ghep: (t) => ({ manh: (i, n, h, v) => { if (i !== 3) return {}; const p = lapT(t, 3.6), u = p < 0.5 ? 0 : p < 0.62 ? muot((p - 0.5) / 0.12) : p < 0.84 ? 1 : 1 - ((p - 0.84) / 0.07) ** 2; return p > 0.91 ? {} : { x: h * 0.3 * u, y: v * 0.3 * u } } }), viet: (t) => ({ X: S(t * 3) * 4, Y: S(t * 6) * 1.6, r: S(t * 3) * 3 }),
  xuoi: (t) => { const p = lapT(t + 2.4, 5); return { X: -18 + 36 * p, Y: S(t * 2.6) * 1.4, r: S(t * 2.6) * 4, o: Math.min(1, p * 9, (1 - p) * 9) } }, xuoidoc: (t) => { const p = lapT(t + 2.4, 5); return { X: S(p * 7) * 7, Y: -26 + 54 * p, r: S(t * 3) * 7, o: Math.min(1, p * 9, (1 - p) * 9) } }, nhuom: () => ({ nhuom: 1 }), bat: (t) => ({ y: -Math.max(0, S(((t % 3.2) / 3.2 - 0.46) * 22)) * 0.06 * ((t % 3.2) / 3.2 > 0.46 && (t % 3.2) / 3.2 < 0.6 ? 1 : 0) }),
  trao: (t) => ({ X: -20 * C((t * P) / 2), Y: -8 * S((t * P) / 2) }), lencap: (t) => { const h = t / 0.95 + 0.55, n = Math.floor(h) % 5, u = kep(((h % 1) - 0.15) / 0.45), v = muot(u); return n > 2 ? { X: 69, Y: -45.3, o: n === 4 ? 1 - kep((h % 1) * 3 - 1) : 1 } : { X: 23 * (n + v), Y: -15.1 * (n + v) - S(u * P) * 7, o: n ? 1 : kep((h % 1) * 6) } },
  dao: (t) => ({ X: S(t * 1.5) * 2.4 }), canbang: (t) => { const p = lapT(t, 4.6); return { g: 'T', r: S(t * 5) * 11 * Math.exp(-p * 5) } }, noi: (t) => ({ Y: S(t * 1.6) * 3.6, r: S(t * 1.1) * 3 }), chuivao: (t) => { const p = lapT(t + 0.6, 3.6), u = muot((p - 0.3) / 0.4); return { Y: -10 + 36 * u, o: p > 0.94 ? (p - 0.94) / 0.06 : 1 - muot((u - 0.55) / 0.35) } },
  quaong: (t) => { const p = lapT(t + 0.5, 3.4); return { X: -44 + 88 * p, o: Math.min(1, p * 12, (1 - p) * 12) } }, huong: (t) => { const p = lapT(t, 4.6); return { g: 'T', sx: p < 0.55 ? C(p * P * 7.27 * (1 - p * 0.0)) || 0.05 : 1 } }, vocuc: (t) => { const g = t * 1.15; return { X: 38 * S(g), Y: 13.5 * S(g * 2), lat: C(g) > 0 ? 1 : -1 } }, boi: (t) => ({ g: 'T', X: S(t * 1.2) * 3, Y: S(t * 1.7) * 2, r: S(t * 3) * 4 }),
  nhayqua: (t) => { const p = lapT(t + 1.7, 3), u = kep((p - 0.3) / 0.42); return { X: -31 + 62 * u, Y: -30 * 4 * u * (1 - u), r: 16 * C(u * P) * (u > 0 && u < 1 ? -1 : 0), o: Math.min(1, p * 10, (1 - p) * 10) } }, phat: (t) => ({ g: 'T', r: S(t * 2.4) * 5, sx: 1 + S(t * 5) * 0.03 }),
}

/* ---------- ĐỌC KỊCH BẢN ---------- */
const phanTich = (tho) => {
  const r = { tho, do: [] }; let s = tho, m, cuoi = r
  if ((m = /^([\d,-]+):/.exec(s))) { r.net = m[1].split(',').flatMap((x) => { const [a, b = a] = x.split('-').map(Number); return Array.from({ length: b - a + 1 }, (_, i) => a + i) }); s = s.slice(m[0].length) }
  if (s[0] === '_') { r.sau = 1; s = s.slice(1) }
  if (!(m = /^(=|\^|M\.[a-z]+|[a-z][a-z0-9_]*)/.exec(s))) throw Error('Sai: ' + tho)
  r.ten = m[1]; s = s.slice(m[0].length)
  while (s) {
    if ((m = /^[*!<]/.exec(s))) { if (m[0] === '*') cuoi.son = 1; else if (m[0] === '!') r.mat = 1; else r.trai = 1 }
    else if ((m = /^\+([a-z0-9_]+)/.exec(s))) r.do.push((cuoi = { ten: m[1] }))
    else if ((m = /^\^(\d)/.exec(s))) { r.gan = +m[1]; cuoi = r }
    else if ((m = /^#([a-zA-Z0-9]+)/.exec(s))) { r.so = m[1]; cuoi = r }
    else if ((m = /^~([a-z]+)(?::([\d.]+))?/.exec(s))) { r.dong = m[1]; r.pha = +(m[2] ?? 0); cuoi = r; if (!DONG[m[1]]) (window.THIEU ??= new Set()).add('~' + m[1]) }
    else if ((m = /^@([\d.]+),([\d.]+)(?:,([\d.]+))?/.exec(s))) { r.o = [+m[1], +m[2], +(m[3] ?? 40)]; cuoi = r }
    else throw Error('Sai: ' + tho)
    s = s.slice(m[0].length)
  }
  return r
}
/** Khung bao của vài nét, theo % sân. */
const hopNet = (ds) => { let a = 1e9, b = 1e9, c = -1e9, d = -1e9; for (const p of ds) { const n = p.match(/-?\d+\.?\d*/g); for (let i = 0; i < n.length; i += 2) { a = Math.min(a, +n[i]); c = Math.max(c, +n[i]); b = Math.min(b, 900 - n[i + 1]); d = Math.max(d, 900 - n[i + 1]) } } return { x0: a / TY, y0: b / TY, x1: c / TY, y1: d / TY } }

/* ---------- VẬT VÀ NHÓM NÉT: cùng một kiểu chuyển động ---------- */
const SAC = { vang: 'var(--vang)', luc: 'var(--luc)', lam: 'var(--lam)', do: 'var(--son0)', cam: 'var(--cam)', tim: 'var(--tia)', hong: 'var(--hong)', xam: 'var(--xam)' }
const toSac = (g, so) => { if (SAC[so]) g.style.setProperty('--son', SAC[so]); if (so === 'son') g.style.setProperty('--muc', 'var(--son0)'); if (so === 'trang') for (const [a, b] of [['--muc', 'var(--giay)'], ['--nen', 'var(--den)'], ['--o', 'var(--den)']]) g.style.setProperty(a, b) }
const GOCQ = { D: (h) => [h.x + h.width / 2, h.y + h.height], T: (h) => [h.x + h.width / 2, h.y + h.height / 2], N: (h) => [h.x + h.width / 2, h.y], L: (h) => [h.x, h.y + h.height / 2], R: (h) => [h.x + h.width, h.y + h.height / 2] }
/** Chuyển động nói rõ đang có món nào (bộ đếm): luôn áp dụng, kể cả lúc cảnh còn đứng yên. */
const DONGLUON = new Set()
const HUONG = { B: 0, D: 90, N: 180, T: 270, len: 180, xuong: 0, trai: 90, phai: -90 }
class Dong {
  /** cỡ: cạnh lớn của vật theo % sân; hop: khung bao trong toạ độ riêng; s: tỉ lệ riêng -> sân. */
  dat(g, manh, { ten, pha = 0 }, hop, s, x, y, goc = 0) {
    Object.assign(this, { g, manh, luon: DONGLUON.has(ten), dong: DONG[ten], pha: pha * 2, hop, s, x, y, goc }); this.co = kep((Math.max(hop.width, hop.height) * s) / 1024, 0.14, 0.62) * 1024
    const cx = hop.x + hop.width / 2, cy = hop.y + hop.height / 2
    this.hm = manh.map((e) => { const b = e.getBBox(), h = (b.x + b.width / 2 - cx) / (hop.width / 2 || 1), v = (b.y + b.height / 2 - cy) / (hop.height / 2 || 1); return { b, h: Math.abs(h) < 0.12 ? 0 : Math.sign(h), v: Math.abs(v) < 0.12 ? 0 : Math.sign(v) } })
  }
  /** a: mức vào vai, z: cỡ lúc hiện ra (đồ phụ nở từ 0). */
  chuyen(t, a, z = 1) {
    if (this.luon) a = 1; const d = (a > 0 && this.dong?.(t + this.pha, this.manh.length)) || {}, { s, x, y, co } = this, [px, py] = GOCQ[d.g ?? 'D'](this.hop), k = d.k ?? 1, q = (v, n) => tron(n, v ?? n, a)
    const X = x + (((d.X ?? 0) * TY + (d.x ?? 0) * co) * a), Y = y + (((d.Y ?? 0) * TY + (d.y ?? 0) * co) * a), xoay = d.kim === undefined || !this.kim ? d.r ?? 0 : 0
    this.g.setAttribute('transform', `translate(${f(X)} ${f(Y)}) scale(${(s * z).toFixed(3)}) translate(${f(px)} ${f(py)}) rotate(${f(xoay * a)}) scale(${(q((d.sx ?? 1) * k, 1) * (d.lat ?? 1) * (this.guong ?? 1)).toFixed(3)} ${q((d.sy ?? 1) * k, 1).toFixed(3)}) translate(${f(-px)} ${f(-py)})${this.goc ? ` rotate(${this.goc})` : ''}`)
    this.g.style.opacity = q(d.o, 1).toFixed(2)
    if (d.manh) this.manh.forEach((e, i) => { const m = d.manh(i, this.manh.length, this.hm[i].h, this.hm[i].v), [mx, my] = GOCQ[m.g ?? 'T'](this.hm[i].b), c = (co / s) * a, l = m.k ?? 1; e.setAttribute('transform', `translate(${f((m.x ?? 0) * c + mx)} ${f((m.y ?? 0) * c + my)}) rotate(${f((m.r ?? 0) * a)}) scale(${q((m.sx ?? 1) * l, 1).toFixed(3)} ${q((m.sy ?? 1) * l, 1).toFixed(3)}) translate(${f(-mx)} ${f(-my)})`); e.style.opacity = q(m.o, 1).toFixed(2) })
    else if (this.manh.length > 1 && this.dong) this.manh.forEach((e) => e.removeAttribute('transform'))
    return d
  }
}
const HOP = {}
class Vat extends Dong {
  constructor(cha, r, bb) {
    super(); const v = VAT[r.ten], g = el(cha, 'g'); toSac(g, r.so); const ds = netVat(r.ten), dem = /^dem/.test(r.ten)
    const ngoai = dem || (v && /class="p0"/.test('') ) ? '' : ds.map((d, i) => `<path class="v${i}" d="${d}" fill="var(--o)" stroke="var(--o)" stroke-linejoin="round"/>`).join('')
    const mat = r.mat ? v?.[2] : null; if (r.mat && !v?.[2]) (window.THIEU ??= new Set()).add('mắt:' + r.ten)
    g.innerHTML = `<g class="vien">${ngoai}</g><g class="ruot">${mau(veVat(r.ten), r.son)}</g><g class="mat">${mat?.[3] ? [-1, 1].map((s) => `<circle cx="${mat[0] + s * mat[2]}" cy="${mat[1]}" r="${mat[3]}" fill="${mat[4] === '$m' ? 'var(--muc)' : 'var(--o)'}"/>`).join('') : ''}</g>${r.dong === 'lapl' ? mau([[-46, -40, 0], [48, -30, 0.5], [40, 44, 0.9]].map(([x, y, d]) => G('a-chop', F(saoP(x, y, 11, 0.2)), `--d:${-d}s`)).join(''), r.son) : ''}`
    const ruot = g.children[1], b = HOP[r.ten] ?? (() => { const q = ruot.getBBox(), h = { x: q.x, y: q.y, width: q.width || 1, height: q.height || 1 }; if (q.width || q.height) HOP[r.ten] = h; return h })(); let s, x, y
    if (r.o) { s = (r.o[2] * TY) / 100; x = r.o[0] * TY; y = r.o[1] * TY }
    else { const w = (bb.x1 - bb.x0) * TY, h = (bb.y1 - bb.y0) * TY, m = Math.max(b.width, b.height); s = kep(Math.min(w / b.width, h / b.height) * 1.06, 320 / m, 940 / m); const giu = (v, n) => (n >= 990 ? 512 : kep(v, n / 2 + 14, 1010 - n / 2)); x = giu(((bb.x0 + bb.x1) / 2) * TY, b.width * s) - (b.x + b.width / 2) * s; y = giu(((bb.y0 + bb.y1) / 2) * TY, b.height * s) - (b.y + b.height / 2) * s }
    g.children[0].setAttribute('stroke-width', f(20 / s))
    this.mauP = v?.[3]; this.phan = ds.map((_, i) => ruot.querySelector('.p' + i) ?? ruot.querySelector('path,circle')); this.kim = ruot.querySelector('.kim'); this.muc = ruot.querySelector('.muc'); this.che = ruot.querySelector('.che'); this.so = r.so; this.eye = g.children[2]; this.my = mat?.[1] ?? 0
    const manh = ds.length > 1 ? this.phan : []; if (ds.length > 1) this.doi_ = [...g.children[0].children]
    if (r.trai) this.guong = -1; this.dat(g, manh, { ten: r.dong, pha: r.pha }, b, s, x, y, HUONG[r.so] !== undefined && !this.kim ? HUONG[r.so] : 0)
    if (this.manh.length && !dem) { const cu = this.chuyen; this.chuyen = (...z) => { const d = cu.apply(this, z); this.manh.forEach((e, i) => { const T = e.getAttribute('transform'); T ? this.doi_[i].setAttribute('transform', T) : this.doi_[i].removeAttribute('transform'); this.doi_[i].style.opacity = e.style.opacity }); return d } }
  }
  ve(t, a, z = 1) {
    const d = this.chuyen(t, a, z)
    if (this.kim) this.kim.setAttribute('transform', `rotate(${f(d.kim !== undefined ? d.kim : this.so ? HUONG[this.so] + S(t * 5) * 9 * a + (1 - a) * 200 : 0)})`)
    if (this.muc) { const b = this.day0 ??= (() => { const q = this.muc.getBBox(); return q.y + q.height })(), v = d.voi !== undefined ? 1 - d.voi * 0.86 * a : this.so ? kep((+this.so / 10) * a * (0.95 + 0.05 * S(t * 5)), 0.02, 1) : 1; this.muc.setAttribute('transform', `translate(0 ${f(b)}) scale(1 ${v.toFixed(3)}) translate(0 ${f(-b)})`) }
    if (d.sac !== undefined) this.g.style.setProperty('--son', ['var(--son0)', 'var(--vang)', 'var(--luc)', 'var(--lam)'][d.sac])
    if (this.che) this.che.setAttribute('transform', `translate(${f(tron(0, 92, d.che ?? 0))} 0)`)
    const chop = lapT(t + this.x, 3.4) < 0.03 ? 0.12 : 1; this.eye.setAttribute('transform', `translate(0 ${this.my}) scale(${tron(1, 1, a)} ${chop}) translate(0 ${-this.my})`); this.eye.style.opacity = a
  }
}
class Net extends Dong {
  constructor(cha, r, nets, bb) {
    super(); const g = el(cha, 'g'); toSac(g, r.so); const q = (p) => { const e = el(p, 'g'); return nets.map((d) => { const m = el(e, 'g'); el(m, 'path', { d, transform: 'translate(0 900) scale(1 -1)', fill: 'var(--muc)' }); return m }) }
    const manh = q(g), hop = { x: bb.x0 * TY, y: bb.y0 * TY, width: (bb.x1 - bb.x0) * TY, height: (bb.y1 - bb.y0) * TY }; this.son = r.son; this.net = manh.map((m) => m.firstChild)
    if (r.dong === 'chedoi') { this.nua = [g.firstChild]; const m2 = q(g); this.nua.push(g.lastChild); this.net.push(...m2.map((m) => m.firstChild)); const cx = hop.x + hop.width / 2; this.nua.forEach((n, i) => { const id = 'c' + (San.so = (San.so ?? 0) + 1), c = el(el(g, 'clipPath', { id }), 'rect', { x: i ? cx : -100, y: -100, width: i ? 1300 : cx + 100, height: 1300 }); n.setAttribute('clip-path', `url(#${id})`); void c; const w = el(g, 'g'); w.append(n); this.nua[i] = w }) }
    if (r.dong === 'catngang') { this.nua = [g.firstChild]; const m2 = q(g); this.nua.push(g.lastChild); this.net.push(...m2.map((m) => m.firstChild)); this.ngangY = hop.y + hop.height * 0.55; this.giuaX = hop.x + hop.width / 2; this.nua.forEach((n, i) => { const id = 'c' + (San.so = (San.so ?? 0) + 1), Y = this.ngangY; el(el(g, 'clipPath', { id }), 'path', { d: i ? `M-200 ${Y + 30}L1300 ${Y - 30}V1300H-200Z` : `M-200 ${Y + 30}L1300 ${Y - 30}V-300H-200Z` }); n.setAttribute('clip-path', `url(#${id})`); const w = el(g, 'g'); w.append(n); this.nua[i] = w }) }
    if (r.dong === 'can') this.mieng = [[1, 0.2], [0.98, 0.62], [0.5, 0.06]].map(([a, b]) => { const m = el(g, 'g'); [[0, 0, 92], [-60, 58, 70], [58, 62, 66]].forEach(([x, y, r]) => el(m, 'circle', { cx: hop.x + hop.width * a + x, cy: hop.y + hop.height * b + y, r, fill: 'var(--o)' })); return m })
    this.dat(g, manh, { ten: r.dong, pha: r.pha }, hop, 1, 0, 0)
  }
  ve(t, a) {
    const d = this.chuyen(t, a), w = d.trang ? d.trang * a : 0
    if (d.cat !== undefined) this.nua[0].setAttribute('transform', `translate(${f(d.cat * 60 * a)} ${f(d.cat * 26 * a)}) rotate(${f(d.cat * 17 * a)} ${f(this.giuaX + 200)} ${f(this.ngangY)})`); else if (this.nua) this.nua.forEach((n, i) => n.setAttribute('transform', `translate(${f((i ? 1 : -1) * (d.doi ?? 0) * TY * a)} 0)`)); if (this.mieng) this.mieng.forEach((m, i) => (m.style.opacity = a > 0.5 && (d.can ?? 0) > i ? 1 : 0))
    const c = this.son ? `color-mix(in srgb,var(--son) ${Math.round(a * 100)}%,var(--muc))` : 'var(--muc)'
    if (d.nhuom) { this.net.forEach((e, i) => { const m = kep(lapT(t, 5) * 2.6 - (i / this.net.length) * 1.1) * a; e.style.fill = `color-mix(in srgb,var(--son) ${Math.round(m * 100)}%,var(--muc))` }); return }
    for (const e of this.net) { e.style.fill = w ? `color-mix(in srgb,var(--o) ${Math.round(w * 100)}%,var(--muc))` : c; e.style.stroke = w ? 'var(--muc)' : 'none'; e.style.strokeWidth = 14 * w }
  }
}

/* ---------- BIẾN HÌNH ---------- */
/** Duỗi đường SVG thành dãy điểm (tự tính, vì getPointAtLength của trình duyệt chậm gấp trăm lần). */
const duoi = (d) => {
  const T = d.match(/[A-Za-z]|-?\d*\.?\d+(?:e-?\d+)?/g), R = []; let i = 0, x = 0, y = 0, c = '', x0 = 0, y0 = 0, kx, ky, truoc = ''; const n = () => +T[i++], dua = (a, b) => { R.push([a, b]); x = a; y = b }
  while (i < T.length) {
    if (/[A-Za-z]/.test(T[i])) c = T[i++]
    const g = c === c.toLowerCase() && c !== 'z' ? 1 : 0, X = g * x, Y = g * y, px = x, py = y, l = c.toUpperCase(), noi = l === 'S' ? /[CS]/.test(truoc) : l === 'T' && /[QT]/.test(truoc), gx = noi ? 2 * x - kx : x, gy = noi ? 2 * y - ky : y; truoc = l
    switch (l) {
      case 'M': dua(X + n(), Y + n()); x0 = x; y0 = y; c = g ? 'l' : 'L'; break
      case 'L': dua(X + n(), Y + n()); break
      case 'H': dua(X + n(), y); break
      case 'V': dua(x, Y + n()); break
      case 'Q': case 'T': { const a = l === 'T' ? gx : X + n(), b = l === 'T' ? gy : Y + n(), e = X + n(), h = Y + n(); kx = a; ky = b; for (let k = 1; k <= 10; k++) { const t = k / 10, u = 1 - t; dua(u * u * px + 2 * u * t * a + t * t * e, u * u * py + 2 * u * t * b + t * t * h) } break }
      case 'C': case 'S': { const a = l === 'S' ? gx : X + n(), b = l === 'S' ? gy : Y + n(), e = X + n(), h = Y + n(), m = X + n(), o = Y + n(); kx = e; ky = h; for (let k = 1; k <= 12; k++) { const t = k / 12, u = 1 - t; dua(u * u * u * px + 3 * u * u * t * a + 3 * u * t * t * e + t * t * t * m, u * u * u * py + 3 * u * u * t * b + 3 * u * t * t * h + t * t * t * o) } break }
      case 'A': {
        let rx = Math.abs(n()), ry = Math.abs(n()); const g0 = (n() * P) / 180, lon = n(), quay = n(), e = X + n(), h = Y + n(), dx = (px - e) / 2, dy = (py - h) / 2, a = C(g0) * dx + S(g0) * dy, b = -S(g0) * dx + C(g0) * dy, thieu = (a * a) / (rx * rx) + (b * b) / (ry * ry)
        if (thieu > 1) { rx *= Math.sqrt(thieu); ry *= Math.sqrt(thieu) }
        const q = (lon === quay ? -1 : 1) * Math.sqrt(Math.max(0, (rx * rx * ry * ry - rx * rx * b * b - ry * ry * a * a) / (rx * rx * b * b + ry * ry * a * a || 1))), cx = (q * rx * b) / ry, cy = (-q * ry * a) / rx, t0 = Math.atan2((b - cy) / ry, (a - cx) / rx); let dt = Math.atan2((-b - cy) / ry, (-a - cx) / rx) - t0
        if (quay && dt < 0) dt += 2 * P; if (!quay && dt > 0) dt -= 2 * P
        for (let k = 1; k <= 16; k++) { const t = t0 + (dt * k) / 16, u = rx * C(t), v = ry * S(t); dua(C(g0) * (u + cx) - S(g0) * (v + cy) + (px + e) / 2, S(g0) * (u + cx) + C(g0) * (v + cy) + (py + h) / 2) }
        break
      }
      case 'Z': dua(x0, y0); break
      default: throw new Error('Đường lạ: ' + c)
    }
  }
  return R
}
/** MAU điểm cách đều nhau dọc theo một đường khép kín. */
const chiaDeu = (q) => {
  const a = q[0], z = q.at(-1); if (a[0] !== z[0] || a[1] !== z[1]) q.push([...a])
  const L = [0]; for (let i = 1; i < q.length; i++) L.push(L[i - 1] + Math.hypot(q[i][0] - q[i - 1][0], q[i][1] - q[i - 1][1]))
  const tong = L.at(-1) || 1; let j = 1
  return Array.from({ length: MAU }, (_, i) => { const m = (i / MAU) * tong; while (j < q.length - 1 && L[j] < m) j++; const u = (m - L[j - 1]) / (L[j] - L[j - 1] || 1); return [tron(q[j - 1][0], q[j][0], u), tron(q[j - 1][1], q[j][1], u)] })
}
/** Viền của một nét chữ, theo toạ độ sân. */
const lay = (d) => chiaDeu(duoi(d.split(/(?=[Mm])/)[0]).map(([x, y]) => [x, 900 - y]))
const huong = (q) => q.reduce((s, p, i) => { const n = q[(i + 1) % q.length]; return s + p[0] * n[1] - n[0] * p[1] }, 0)
const tamQ = (q) => [q.reduce((s, p) => s + p[0], 0) / q.length, q.reduce((s, p) => s + p[1], 0) / q.length]

/* Bóng của cảnh: vẽ nhanh các mảng màu lên một khung nhỏ, rồi chia bóng đó cho các nét chữ. */
const KHO = 160, OV = 1024 / KHO, MA = [[255, 0, 0], [0, 255, 0], [0, 0, 255], [255, 0, 255], [0, 255, 255], [255, 255, 0]]
let khungNho
const rgb = (c) => { const m = c.match(/[\d.]+/g)?.map(Number); return !m || (m.length > 3 && m[3] < 0.35) ? null : c.startsWith('color(') ? m.slice(0, 3).map((v) => v * 255) : m.slice(0, 3) }
/** Trả về { nhan: mã màu từng ô (0 là trống), mau: [[r, g, b], …] } của mọi thứ đang hiện trong các nhóm. */
const chupBong = (nhom, goc, giay) => {
  khungNho ??= Object.assign(document.createElement('canvas'), { width: KHO, height: KHO }).getContext('2d', { willReadFrequently: true }); const g = khungNho, mau_ = [], ma = (c) => { let i = mau_.findIndex((q) => Math.abs(q[0] - c[0]) + Math.abs(q[1] - c[1]) + Math.abs(q[2] - c[2]) < 24); if (i < 0) i = mau_.length < MA.length ? mau_.push(c) - 1 : 0; return `rgb(${MA[i]})` }
  g.setTransform(1, 0, 0, 1, 0, 0); g.clearRect(0, 0, KHO, KHO); g.lineJoin = g.lineCap = 'round'
  const di = (e, o) => {
    if (e.tagName === 'use' || e.tagName === 'clipPath' || e.tagName === 'defs' || e.classList.contains('vien')) return
    const c = getComputedStyle(e); if (c.display === 'none' || (o *= +c.opacity) < 0.4) return
    if (e.children.length) { for (const q of e.children) di(q, o); return }
    let p; if (e.tagName === 'path') { const d = e.getAttribute('d'); if (!d) return; p = new Path2D(d) } else if (e.tagName === 'circle') { p = new Path2D(); p.arc(+e.getAttribute('cx') || 0, +e.getAttribute('cy') || 0, +e.getAttribute('r') || 0, 0, 7) } else return
    const M = goc.multiply(e.getScreenCTM()); g.setTransform(M.a / OV, M.b / OV, M.c / OV, M.d / OV, M.e / OV, M.f / OV)
    const f1 = c.fill === 'none' ? null : rgb(c.fill), s1 = c.stroke === 'none' ? null : rgb(c.stroke), day = parseFloat(c.strokeWidth) || 0, net = () => { if (s1 && day && !laGiay(s1, giay)) { g.lineWidth = day; g.strokeStyle = ma(s1); g.stroke(p) } }
    if (/^stroke/.test(c.paintOrder)) net(); if (f1) { g.fillStyle = ma(f1); g.fill(p) } if (!/^stroke/.test(c.paintOrder)) net()
  }
  for (const n of nhom) di(n, 1)
  const D = g.getImageData(0, 0, KHO, KHO).data, tho = new Uint8Array(KHO * KHO)
  for (let i = 0; i < tho.length; i++) if (D[i * 4 + 3] > 120) { let t = 1e9, k = 0; for (let j = 0; j < mau_.length; j++) { const m = MA[j], d = (D[i * 4] - m[0]) ** 2 + (D[i * 4 + 1] - m[1]) ** 2 + (D[i * 4 + 2] - m[2]) ** 2; if (d < t) { t = d; k = j + 1 } } tho[i] = k }
  // Lọc đa số 3 x 3: bỏ các viền lẫn màu dày một ô.
  const nhan = tho.slice(), dem = new Uint8Array(8); for (let y = 1; y < KHO - 1; y++) for (let x = 1; x < KHO - 1; x++) { const i = y * KHO + x, v = tho[i]; if (v === tho[i - 1] && v === tho[i + 1] && v === tho[i - KHO] && v === tho[i + KHO]) continue; dem.fill(0); let m = v, c = 0; for (let b = -KHO; b <= KHO; b += KHO) for (let a = -1; a < 2; a++) { const q = tho[i + a + b]; if (++dem[q] > c) { c = dem[q]; m = q } } if (c > 4) nhan[i] = m }
  return { nhan, mau: mau_ }
}
const laGiay = (c, g) => Math.abs(c[0] - g[0]) + Math.abs(c[1] - g[1]) + Math.abs(c[2] - g[2]) < 60
/** Tách bóng thành các khối liền màu, bỏ khối vụn. Khối giấy chỉ giữ khi đủ lớn. */
const tachKhoi = ({ nhan, mau }, giay) => {
  const thuoc = new Int32Array(KHO * KHO).fill(-1), K = []; let tong = 0
  for (let i = 0; i < nhan.length; i++) { if (!nhan[i] || thuoc[i] >= 0) continue; const v = nhan[i], o = [i], id = K.length; thuoc[i] = id; for (let h = 0; h < o.length; h++) { const q = o[h], x = q % KHO; for (const n of [x ? q - 1 : -1, x < KHO - 1 ? q + 1 : -1, q - KHO, q + KHO]) if (n >= 0 && n < nhan.length && nhan[n] === v && thuoc[n] < 0) { thuoc[n] = id; o.push(n) } } K.push({ o, mau: mau[v - 1], giay: laGiay(mau[v - 1], giay) }); tong += o.length }
  return K.filter((k) => k.o.length > Math.max(14, tong * (k.giay ? 0.05 : 0.007)))
}
/** Chia một khối thành n mảng liền nhau, cỡ gần bằng nhau. */
const chiaKhoi = (k, n) => {
  if (n < 2) return [k.o]; const trong = new Int16Array(KHO * KHO).fill(-2); for (const i of k.o) trong[i] = -1
  const loang = (hat) => { for (const i of k.o) trong[i] = -1; const q = [...hat]; hat.forEach((h, j) => (trong[h] = j)); for (let h = 0; h < q.length; h++) { const i = q[h], x = i % KHO; for (const m of [x ? i - 1 : -1, x < KHO - 1 ? i + 1 : -1, i - KHO, i + KHO]) if (m >= 0 && m < trong.length && trong[m] === -1) { trong[m] = trong[i]; q.push(m) } } return q.at(-1) }
  const hat = [k.o[0]]; hat[0] = loang(hat); while (hat.length < n) hat.push(loang(hat)); let P_
  for (let v = 0; v < 4; v++) { loang(hat); P_ = hat.map(() => []); for (const i of k.o) if (trong[i] >= 0) P_[trong[i]].push(i); if (v < 3) P_.forEach((o, j) => { let x = 0, y = 0; for (const i of o) { x += i % KHO; y += (i / KHO) | 0 } x /= o.length; y /= o.length; let t = 1e9; for (const i of o) { const d = (i % KHO - x) ** 2 + (((i / KHO) | 0) - y) ** 2; if (d < t) { t = d; hat[j] = i } } }) }
  return P_.filter((o) => o.length)
}
/** Lần theo mép ngoài của một mảng ô, làm mượt, đưa về toạ độ sân. */
const vienMang = (o) => {
  const co = new Set(o), HD = [[1, 0], [1, 1], [0, 1], [-1, 1], [-1, 0], [-1, -1], [0, -1], [1, -1]]; let s = o[0]; for (const i of o) if (i < s) s = i
  const co_ = (x, y) => x >= 0 && y >= 0 && x < KHO && y < KHO && co.has(y * KHO + x), q = []; let x = s % KHO, y = (s / KHO) | 0, h = 0; const x0 = x, y0 = y
  for (let b = 0; b < 4000; b++) { q.push([x, y]); let k = 0; for (; k < 8; k++) { const d = (h + 6 + k) % 8; if (co_(x + HD[d][0], y + HD[d][1])) { x += HD[d][0]; y += HD[d][1]; h = d; break } } if (k === 8 || (x === x0 && y === y0 && b > 0)) break }
  if (q.length < 3) { const [a, b] = q[0]; return chiaDeu([[a, b], [a + 1, b], [a + 1, b + 1], [a, b + 1]].map((p) => p.map((v) => v * OV))) }
  let r = q; for (let v = 0; v < 2; v++) r = r.map((_, i) => { const n = r.length, a = r[(i + n - 1) % n], b = r[i], c = r[(i + 1) % n]; return [(a[0] + 2 * b[0] + c[0]) / 4, (a[1] + 2 * b[1] + c[1]) / 4] })
  return chiaDeu(r.map(([a, b]) => [(a + 0.5) * OV, (b + 0.5) * OV]))
}
/** Ghép nét với mảng sao cho không nét nào phải bay chéo sân: tham lam rồi đổi chỗ dần. */
const xepDoi = (A, B) => {
  const hop = (l) => { const X = l.map((p) => p[0]), Y = l.map((p) => p[1]), a = Math.min(...X), b = Math.min(...Y); return [a, b, Math.max(...X) - a || 1, Math.max(...Y) - b || 1] }, ha = hop(A), hb = hop(B), xa = (i, j) => Math.hypot((A[i][0] - ha[0]) / ha[2] - (B[j][0] - hb[0]) / hb[2], (A[i][1] - ha[1]) / ha[3] - (B[j][1] - hb[1]) / hb[3]) * 700 + Math.hypot(A[i][0] - B[j][0], A[i][1] - B[j][1]) * 0.6
  const R = Array(B.length).fill(-1), d = []; A.forEach((_, i) => B.forEach((_, j) => d.push([xa(i, j), i, j]))); d.sort((a, b) => a[0] - b[0]); const xong = new Set(); for (const [, i, j] of d) if (R[j] < 0 && !xong.has(i)) { R[j] = i; xong.add(i) }
  for (let v = 0; v < 4; v++) for (let a = 0; a < B.length; a++) for (let b = a + 1; b < B.length; b++) if (R[a] >= 0 && R[b] >= 0 && xa(R[a], b) + xa(R[b], a) < xa(R[a], a) + xa(R[b], b) - 1) [R[a], R[b]] = [R[b], R[a]]
  R.forEach((v, j) => { if (v < 0) R[j] = A.map((_, i) => [xa(i, j), i]).sort((a, b) => a[0] - b[0])[0][1] }); return R
}
/** Khớp hai viền: chọn điểm bắt đầu và góc quay để nét xoay cả mảng thay vì tự xoắn. */
const khopVien = (A, Q) => {
  if (huong(A) * huong(Q) < 0) Q = Q.slice().reverse(); const a = tamQ(A), b = tamQ(Q); let best = -1 / 0, r = 0, goc = 0
  for (let k = 0; k < MAU; k += 4) { let re = 0, im = 0; for (let i = 0; i < MAU; i += 4) { const p = A[i], q = Q[(i + k) % MAU], x = p[0] - a[0], y = p[1] - a[1], u = q[0] - b[0], v = q[1] - b[1]; re += x * u + y * v; im += x * v - y * u } const s = re * 0.6 + Math.hypot(re, im) * 0.4; if (s > best) { best = s; r = k; goc = Math.atan2(im, re) } }
  const c = C(goc), s = S(goc); return { a, b, goc, A: A.map((p) => [p[0] - a[0], p[1] - a[1]]), Q: A.map((_, i) => { const q = Q[(i + r) % MAU], u = q[0] - b[0], v = q[1] - b[1]; return [u * c + v * s, v * c - u * s] }) }
}

/* ---------- MỘT CẢNH ---------- */
class San {
  /** D: {c, net, m, v (vai), x (thêm)} */
  constructor(cha, D, nen = true) {
    this.D = D; const svg = (this.svg = el(cha, 'svg', { viewBox: '0 0 1024 1024', class: 'san' })), hat = D.c.codePointAt(0)
    if (nen) { el(svg, 'path', { d: 'M8 8H1016V1016H8Z', fill: 'var(--o)', stroke: 'var(--ke)', 'stroke-width': 4 }); el(svg, 'path', { d: 'M512 8V1016M8 512H1016', stroke: 'var(--ke)', 'stroke-width': 3, 'stroke-dasharray': '14 14', class: 'ke' }) }
    const chim = (this.chim = el(svg, 'g', { class: 'chim', fill: 'var(--chim)', transform: 'translate(0 900) scale(1 -1)' })); for (const d of D.net) el(chim, 'path', { d })
    const L = (this.L = Object.fromEntries(['bien', 'sau', 'net', 'vat', 'muc', 'them'].map((n) => [n, el(svg, 'g', { class: n })]))); this.net = []; this.vat = []; this.muc = []; this.phu = []; this.doi = []
    let ke = 0; const ds = [], ca = (this.ca = D.v.trim()[0] === '&'), vai = D.v.trim().replace(/^&\s*/, ''), CAO = { x0: 8, y0: 8, x1: 92, y1: 92 }
    if (ca) for (const r of vai.split(/\s+/).map(phanTich)) { r.nets = []; r.bb = CAO; ds.push(r) }
    else for (const r of vai.split(/\s+/).map(phanTich)) { r.nets = r.net ?? D.m[ke++]?.[1] ?? []; if (r.ten === '^') { ds.at(-1).nets.push(...r.nets); continue } r.nets = [...r.nets]; ds.push(r); r.thu = ds.length }
    const co = new Set(ds.flatMap((r) => r.nets)), du = ca ? [] : D.net.map((_, i) => i).filter((i) => !co.has(i)); if (du.length) ds.push({ ten: '=', do: [], nets: du })
    if (!ca) for (const r of ds) r.bb = hopNet(r.nets.map((i) => D.net[i]))
    this.cum = []
    for (const r of ds) if (r.gan) { const chu = ds.filter((q) => q.ten !== '^')[r.gan - 1]; r.chu = chu; (chu.kem ??= []).push(r) }
    ds.forEach((r, i) => {
      if (r.ten === '=') return this.net.push(new Net(r.sau ? L.sau : L.net, r, r.nets.map((n) => D.net[n]), r.bb))
      if (r.gan) return
      const nets = [...r.nets, ...(r.kem ?? []).flatMap((q) => q.nets)]
      if (r.ten.startsWith('M.')) { const m = this.nuoi(r.sau ? L.sau : L.muc, r, hat + i * 7, ds); this.cum.push({ nets, g: m.g }); return }
      const v = new Vat(r.sau ? L.sau : L.vat, r, r.bb); this.vat.push(v); this.cum.push({ nets, g: v.g })
    })
    if (ca) this.cum = [{ nets: D.net.map((_, i) => i), g: null }]
    ;(D.x.trim() ? D.x.trim().split(/\s+/).map(phanTich) : []).forEach((r, i) => { r.o ??= [50, 50, 96]; if (r.ten.startsWith('M.')) { const m = this.nuoi(r.sau ? L.sau : L.them, r, hat + 40 + i * 9, ds); m.phu = 1; m.tre = i * 0.05 } else { const v = new Vat(r.sau ? L.sau : L.them, r); v.tre = i * 0.05; this.phu.push(v) } })
    this.cum = this.cum.filter((c) => c.nets.length); this.goc_ = this.cum.flatMap((c) => c.nets).sort((a, b) => a - b).map((n) => ({ n, p: el(L.bien, 'path', { d: D.net[n], fill: 'var(--muc)', transform: 'translate(0 900) scale(1 -1)' }) })); this.manh = []; this.k0 = -1; this.t0 = 0
  }
  nuoi(cha, r, seed, ds) {
    let x, y, c; const b = r.bb
    if (r.o) [x, y, c] = r.o
    else {
      const w = b.x1 - b.x0, duoi = ds.some((q) => q !== r && !q.gan && q.bb && (Math.min(q.bb.x1, b.x1) - Math.max(q.bb.x0, b.x0)) / w > 0.4 && q.bb.y0 > (b.y0 + b.y1) / 2)
      if (duoi) { y = b.y1 + 3; c = kep(b.y1 - 2, 30, 60) } else { y = Math.max(92, Math.min(b.y1, 95)); c = kep(Math.min(w * 1.75, b.y1 - b.y0), 46, 80) } x = kep((b.x0 + b.x1) / 2, c * 0.33, 100 - c * 0.33)
    }
    const g = el(cha, 'g'); toSac(g, r.so); const m = new Muc(g, { x: x * TY, y: y * TY, s: c * CO_MUC, tt: r.ten.slice(2), lat: r.trai ? -1 : 1, seed: (seed % 97) + 3, do: [...r.do, ...(r.kem ?? [])].map((q) => ({ ten: q.ten, do: q.son })) })
    const o = { m, g, sac: r.so, x: x * TY, y: y * TY, co: c * TY * 0.6, dong: DONG[r.dong], pha: (r.pha ?? 0) * 2 }; this.muc.push(o); return o
  }
  /** Vẽ ở thời điểm t (giây) và mức k: 0 là chữ, 1 là cảnh. Dưới DOI là nét đang chảy, từ DOI trở lên là cảnh đang diễn. */
  ve(t, k) {
    const L = this.L, len = k >= this.k0
    if (k >= DOI) {
      if (this.k0 < DOI) { this.t0 = this.tinh ? 0 : t - (this.k0 > 0 && this.ve_ ? this.giu : 0); this.hien(1) }
      const a = muot((k - DOI) / (1 - DOI)); this.canh(Math.max(0, t - this.t0), k, a); const nen = len && this.dich_ && !this.tinh ? 1 - a * 5 : 0; L.bien.style.display = nen > 0 ? '' : 'none'; L.bien.style.opacity = nen > 0 ? nen.toFixed(2) : ''; if (nen <= 0) this.dich_ = 0; this.dich = 0; this.k0 = k; return
    }
    if (k <= 0) { if (this.k0 !== 0) { this.hien(0); for (const n of this.net) n.ve(0, 0); L.bien.style.display = L.bien.style.opacity = ''; for (const b of this.goc_) b.p.style.display = ''; for (const m of this.manh) m.p.remove(); this.manh = []; this.dich = this.dich_ = 0 } this.k0 = 0; return }
    // Đích của dòng chảy đứng yên, nên chỉ dựng cảnh và chụp bóng một lần lúc bắt đầu chảy (đi hoặc về).
    if (!this.dich) { this.ve_ = this.k0 >= DOI; this.giu = this.ve_ ? Math.max(0, t - this.t0) : 0; this.hien(1); this.canh(this.giu, DOI, 0); this.nham(); this.dich = this.dich_ = 1; L.bien.style.display = L.bien.style.opacity = ''; for (const b of this.goc_) b.p.style.display = 'none' }
    this.k0 = k; const u = k / DOI, n = this.goc_.length, ro = this.ve_ ? muot((u - 0.93) / 0.07) : muot((u - 0.86) / 0.14); this.hien(ro)
    for (const m of this.manh) {
      const j = m.thu / Math.max(1, n - 1), v = this.ve_ ? 1 - kep((1 - u / 0.95 - j * 0.42) / 0.58) : kep((u / 0.9 - j * 0.16) / 0.84), w = muot(v), g = m.goc * w, c = C(g), s = S(g), cong = S(w * P), lech = cong * 0.16
      const dx = m.b[0] - m.a[0], dy = m.b[1] - m.a[1], X = m.a[0] + dx * w - dy * lech, Y = m.a[1] + dy * w + dx * lech, la = cong * 7; let d = 'M'
      for (let i = 0; i < MAU; i++) { const p = m.A[i], q = m.Q[i], x = p[0] + (q[0] - p[0]) * w + S(i * 0.22 + t * 6) * la, y = p[1] + (q[1] - p[1]) * w + C(i * 0.19 + t * 5) * la; d += `${Math.round(X + x * c - y * s)} ${Math.round(Y + x * s + y * c)}L` }
      m.p.setAttribute('d', d.slice(0, -1) + 'Z'); const mau_ = `rgb(${m.mau.map((q, i) => Math.round(m.muc[i] + (q - m.muc[i]) * muot(w * 1.5 - 0.35)))})`; m.p.setAttribute('fill', mau_); m.p.setAttribute('stroke', mau_); m.p.setAttribute('stroke-width', f(9 * w))
    }
  }
  /** Độ rõ của cảnh thật (đồ thêm chỉ hiện khi đã diễn). */
  hien(ro) { if (ro === this.ro) return; const L = this.L; for (const g of [L.sau, L.vat, L.muc]) { g.style.display = ro ? '' : 'none'; g.style.opacity = ro < 1 ? ro.toFixed(2) : '' } L.them.style.display = ro === 1 ? '' : 'none'; this.ro = ro }
  /** Chụp bóng cảnh, chia cho từng nét. */
  nham() {
    const goc = this.svg.getScreenCTM().inverse(), L = this.L, st = getComputedStyle(this.svg), doc = (v) => { const e = (this.thu_ ??= el(this.svg, 'path', { d: '' })); e.setAttribute('fill', `var(${v})`); return rgb(getComputedStyle(e).fill) }, giay = doc('--o'), muc = doc('--muc'); void st; L.them.style.display = 'none'; this.ro = -1
    for (const m of this.manh) m.p.remove(); this.manh = []; const M = []
    for (const c of this.cum) {
      const K = tachKhoi(chupBong(c.g ? [c.g] : [L.sau, L.vat, L.muc], goc, giay), giay), n = c.nets.length; if (!K.length) { const h = tamQ(c.nets.flatMap((i) => this.vienNet(i))); K.push({ o: [Math.round(h[1] / OV) * KHO + Math.round(h[0] / OV)], mau: muc }) }
      K.sort((a, b) => b.o.length - a.o.length); K.forEach((k) => (k.n = 1)); for (let du = n - K.length; du > 0; du--) K.reduce((a, b) => (b.o.length / b.n > a.o.length / a.n ? b : a)).n++
      const o = K.flatMap((k, i) => chiaKhoi(k, k.n).map((q) => ({ Q: vienMang(q), mau: k.mau, lop: i }))), A = c.nets.map((i) => this.vienNet(i)), R = xepDoi(A.map(tamQ), o.map((q) => tamQ(q.Q)))
      const dung = new Set(R); A.forEach((_, i) => { if (!dung.has(i)) { const j = i % o.length; o.push({ ...o[j] }); R.push(i) } })
      o.forEach((q, j) => M.push({ ...khopVien(A[R[j]], q.Q), mau: q.mau, lop: q.lop, muc, net: c.nets[R[j]], thu: this.goc_.findIndex((b) => b.n === c.nets[R[j]]) }))
    }
    M.sort((a, b) => a.lop - b.lop); this.manh = M.map((m) => Object.assign(m, { p: el(L.bien, 'path', { 'stroke-linejoin': 'round' }) }))
  }
  vienNet(i) { return ((this.vn ??= {})[i] ??= lay(this.D.net[i])) }
  /** Dựng cảnh ở giây tt, a: mức vào vai. */
  canh(tt, k, a) {
    for (const n of this.net) n.ve(tt, a)
    for (const v of this.vat) v.ve(tt, a)
    for (const o of this.muc) {
      const d = (a > 0 && o.dong?.(tt + o.pha, 1)) || {}; o.m.moc = 1; if (d.lat) o.m.o.lat = d.lat
      if (d.trang !== undefined || o.trang_) { const w = Math.round((d.trang ?? 0) * a * 100); o.trang_ = 1; for (const [b, x, y] of [['--muc', '--giay', '--den'], ['--nen', '--den', '--giay'], ['--o', '--den', '--giay']]) o.g.style.setProperty(b, `color-mix(in srgb,var(${x}) ${w}%,var(${y}))`) }
      o.m.draw(tt, { dx: ((d.X ?? 0) * TY + (d.x ?? 0) * o.co) * a, dy: ((d.Y ?? 0) * TY + (d.y ?? 0) * o.co) * a, rot: (d.r ?? 0) * a, o: a > 0 ? tron(1, d.o ?? 1, a) : 1 })
      if (o.phu || d.z !== undefined) { const z = (o.phu ? bung((k - DOI - o.tre) / (1 - DOI - o.tre)) : 1) * tron(1, d.z ?? 1, a); o.g.setAttribute('transform', `translate(${f(o.x)} ${f(o.y)}) scale(${z.toFixed(3)}) translate(${f(-o.x)} ${f(-o.y)})`) }
    }
    for (const v of this.phu) { const z = bung((k - DOI - v.tre) / (1 - DOI - v.tre)); v.g.style.visibility = z > 0 ? '' : 'hidden'; v.ve(tt, a, z) }
  }
}
/** Vòng diễn: chữ đứng yên, chảy thành cảnh, diễn, rồi trở về chữ. */
const VONG = 12, vongDien = (T) => { T %= VONG; return T < 1 ? 0 : T < 2.4 ? muot((T - 1) / 1.4) : T < 8.9 ? 1 : T < 10.9 ? 1 - (T - 8.9) / 2 : 0 }

/** Kho bổ sung theo cấp (bo-sung/h3.js, h4.js, h5.js): tên mới gộp vào kho chung, không được trùng tên đã có. */
const bosung = (o) => {
  const K = { VAT, DEO, CAM, TT, DONG, TAY, CHAN }
  for (const k in K) for (const n in o[k] ?? {}) { if (n in K[k]) { console.error('Trùng tên ' + k + '.' + n); (window.TRUNG ??= []).push(n) } K[k][n] = o[k][n] }
  o.HAITAY?.forEach((n) => HAITAY.add(n)); o.HAITREN?.forEach((n) => HAITREN.add(n)); Object.assign(TREO, o.TREO); if (o.CSS) document.head.append(Object.assign(document.createElement('style'), { textContent: o.CSS }))
}

/* ---------- Chuyển động nhỏ bên trong đạo cụ ---------- */
document.head.append(Object.assign(document.createElement('style'), { textContent: `
.san{display:block;width:100%;height:100%;overflow:hidden;border-radius:2.5%}
.a-quay{animation:a-quay 10s linear infinite}.a-quaynhanh{animation:a-quay 1.1s linear infinite;transform-box:fill-box;transform-origin:center}@keyframes a-quay{to{transform:rotate(360deg)}}
.a-phat{animation:a-phat .9s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:0 50%}@keyframes a-phat{from{transform:skewY(-5deg)}to{transform:skewY(6deg) scaleX(.93)}}
.a-khoi,.a-len{animation:a-len 2.2s linear infinite}@keyframes a-len{0%{opacity:0;transform:translateY(6px)}30%{opacity:1}100%{opacity:0;transform:translateY(-9px)}}
.a-dap{animation:a-dap .8s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:center}@keyframes a-dap{to{transform:scale(1.12)}}
.a-lua{animation:a-lua .42s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 100%}@keyframes a-lua{from{transform:scale(1.05,.92) skewX(4deg)}to{transform:scale(.92,1.12) skewX(-5deg)}}
.a-canh{animation:a-canh .26s ease-in-out infinite alternate;transform-box:fill-box;transform-origin:50% 70%}@keyframes a-canh{to{transform:scaleY(.6)}}
.a-roi{animation:a-roi 1s linear infinite;animation-delay:var(--d,0s)}@keyframes a-roi{0%{opacity:0;transform:translateY(-16px)}25%{opacity:1}75%{opacity:1}100%{opacity:0;transform:translateY(16px)}}
.a-tuyet,.a-giay{animation:a-tuyet 4s linear infinite;animation-delay:var(--d,0s)}@keyframes a-tuyet{0%{opacity:0;transform:translate(0,-22px)}20%{opacity:1}50%{transform:translate(4px,0)}80%{opacity:1}100%{opacity:0;transform:translate(0,22px)}}.a-giay{animation-duration:2.2s}
.a-chop{animation:a-chop 1.1s ease-in-out infinite;animation-delay:var(--d,0s)}@keyframes a-chop{50%{opacity:.15}}
.a-nhun{animation:a-nhun .7s ease-in-out infinite alternate;animation-delay:var(--d,0s)}@keyframes a-nhun{from{transform:translateY(3px)}to{transform:translateY(-4px)}}
.a-troi{animation:a-troi 1.3s ease-in-out infinite alternate}@keyframes a-troi{from{transform:translateX(-4px)}to{transform:translateX(5px)}}
.a-dem{animation:a-dem 3.6s infinite;animation-delay:var(--d,0s)}@keyframes a-dem{0%{opacity:.16;transform:none}6%,82%{opacity:1}94%,100%{opacity:.16}}
.a-hien{animation:a-hien 5s infinite;animation-delay:var(--d,0s)}@keyframes a-hien{0%{opacity:0}6%,55%{opacity:1}60%,100%{opacity:0}}
.a-z{animation:a-z 2.4s linear infinite;animation-delay:var(--d,0s)}@keyframes a-z{0%,100%{opacity:0}30%,70%{opacity:1}}
.con{animation:a-con 2.4s ease-in-out infinite alternate}@keyframes a-con{0%,25%{transform:translateX(calc(-1*var(--c,9px)))}75%,100%{transform:translateX(var(--c,9px))}}
.a-lan{animation:a-lan 4.4s infinite;animation-delay:var(--d,0s)}@keyframes a-lan{0%,23%{opacity:1}25%,100%{opacity:0}}
.a-net{animation:a-net 3s linear infinite}@keyframes a-net{to{stroke-dashoffset:-240}}
.a-kim{animation:a-kim 2.6s ease-in-out infinite alternate}@keyframes a-kim{from{transform:rotate(-34deg)}to{transform:rotate(22deg)}}
.a-song{animation:a-song 1.5s ease-out infinite;transform-box:fill-box;transform-origin:center}@keyframes a-song{0%{opacity:.9;transform:scale(.6)}100%{opacity:0;transform:scale(1.25)}}
.a-den{animation:a-den 3.2s ease-in-out infinite;transform-origin:0 -38px}@keyframes a-den{0%,100%{transform:scaleX(1)}50%{transform:scaleX(.12)}}
.a-loang{animation:a-loang 4s ease-in-out infinite;transform-box:fill-box;transform-origin:center}@keyframes a-loang{0%{transform:scale(.15);opacity:0}55%,90%{transform:none;opacity:1}100%{opacity:0}}
@keyframes a-hatb{0%,30%{transform:none}70%,100%{transform:translateY(12px)}}
.a-lan2{animation:a-lan2 5.2s infinite;animation-delay:var(--d,0s)}@keyframes a-lan2{0%,44%{opacity:1}50%,94%{opacity:0}100%{opacity:1}}
.a-bat{animation:a-bat 3.2s infinite;transform-box:fill-box}@keyframes a-bat{0%,44%{transform:scaleY(.08);opacity:0}46%{opacity:1}51%{transform:scaleY(1.22)}57%{transform:scaleY(.86)}63%{transform:scaleY(1.08)}69%,92%{transform:none;opacity:1}98%,100%{transform:scaleY(.08);opacity:0}}
.a-nap{animation:a-nap 3.2s infinite;transform-origin:-32px 4px}@keyframes a-nap{0%,44%{transform:rotate(62deg)}49%,93%{transform:none}100%{transform:rotate(62deg)}}
.a-vay{animation:a-vay 1.1s ease-in-out infinite alternate;transform-origin:0 34px}@keyframes a-vay{from{transform:rotate(-7deg)}to{transform:rotate(9deg)}}
.mo1{animation:a-mo1 .5s ease-in-out infinite alternate;transform-origin:-2px 6px}.mo2{animation:a-mo2 .5s ease-in-out infinite alternate;transform-origin:-2px 8px}@keyframes a-mo1{to{transform:rotate(-9deg)}}@keyframes a-mo2{to{transform:rotate(16deg)}}
.a-duoi{animation:a-duoi .8s ease-in-out infinite alternate;transform-origin:0 22px}@keyframes a-duoi{from{transform:rotate(-8deg) scaleX(1.05)}to{transform:rotate(8deg) scaleX(.9)}}
.san{--nen:#f5f0e6;--muc:#1d1a16;--son:#c93a2e;--o:#fffcf5;--ke:#ecd2c6;--chim:#f5e7d8;--son0:var(--son);--vang:#d99a1c;--luc:#2f8a57;--lam:#2b6cb0;--cam:#d9772a;--tia:#7d4a9e;--hong:#d65f86;--xam:#8b857a;--giay:#fffcf5;--den:#1d1a16}
.dung-yen .san *{animation:none!important}
/* Sân luôn là tờ giấy sáng: mực đen, giấy trắng, món đỏ đọc như nhau ở cả hai giao diện. Giao diện tối chỉ hạ giấy xuống một nấc. */
@media (prefers-color-scheme:dark){:root:not(.sang) .san{--o:#f3ecdf;--nen:#e9e1d2;--ke:#e2c8b9;--chim:#e9dac8}}
@media (prefers-reduced-motion:reduce){.san *{animation:none!important}}` }))
