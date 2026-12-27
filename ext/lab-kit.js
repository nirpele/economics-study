/* Shared helpers for the models of prices, econometrics and finance. The engine is the same one the macro lessons use
   (macro-kit.js draws, macro-dyn.js mounts, macro-data.js writes data + solution, qlab.js asks the questions). */
(function () {
  'use strict';
  const D = window.MDYN, CF = D.cfgs, H = D.h, { n, pc, ends, tp } = H;
  const num = (v, d = 4) => isFinite(v) ? (+(+v).toFixed(d)).toLocaleString('en-US', { maximumFractionDigits: d }) : '–';
  // sum([[2,'X'],[-1,'Y'],[5]]) => "2X - Y + 5"
  const sum = l => { let s = ''; l.forEach(([c, x]) => { if (!c) return; const a = Math.abs(c), t = (x && Math.abs(a - 1) < 1e-12 ? '' : num(a)) + (x || ''); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }); return s || '0'; };
  const f0 = v => n(v, 0), f1 = v => n(v, 1), f2 = v => n(v, 2), f3 = v => n(v, 3), f4 = v => num(v, 4), p1 = v => pc(v, 1), p2 = v => pc(v, 2), p3 = v => pc(v, 3);
  const it = (id, label, min, max, step, val, o) => ({ id, label, min, max, step, val, fmt: f4, ...(typeof o === 'string' ? { h: o } : o) });
  const op = (id, label, opts, val, o) => ({ id, label, opts, val, ...o });
  const G = (t, ...qs) => [t, qs];
  // bars standing next to each other: before (solid) and after (dashed). rows: [name, before, after, color, format]
  const bars = (rows, o = {}) => {
    const st = H.vs(), vals = rows.flatMap(r => [r[1], st.same ? r[1] : r[2]]).filter(isFinite), hi = Math.max(0, ...vals) || 1, lo = Math.min(0, ...vals), sp = (hi - lo) || 1, w = rows.length;
    const K = StPanel({ xmin: 0, xmax: w + 0.15, ymin: lo < 0 ? lo - sp * 0.2 : 0, ymax: hi + sp * 0.18, xl: ' ', yl: o.yl || ' ', xn: 1, xtf: () => '', h: st.h || 340, pb: 34, ytf: o.ytf });
    const y0 = lo < 0 ? lo - sp * 0.2 : 0;
    K.line(0, 0, w + 0.15, 0, { c: 'a', w: 1.4 });
    rows.forEach(([l, b, s, c, f], i) => {
      const x = i + 0.55, ch = !st.same && Math.abs(s - b) > 1e-9 * Math.max(1, Math.abs(b)), F = f || f2;
      const bar = (a, z, v, dash) => { if (!isFinite(v)) return; K.area([[a, 0], [a, v], [z, v], [z, 0]], { c, op: dash ? 0.16 : 0.4 }); K.path([[a, 0], [a, v], [z, v], [z, 0]], { c, w: 2.4, dash: dash ? 1 : 0 }); };
      if (ch) { bar(x - 0.38, x - 0.03, b, 0); bar(x + 0.03, x + 0.38, s, 1); } else bar(x - 0.3, x + 0.3, b, 0);
      const v = ch ? s : b, top = Math.max(0, v, ch ? b : v); K.label(x, v >= 0 ? top : v, F(v), { c: 'a', anchor: 'middle', dy: v >= 0 ? -6 : 16, fs: 13 });
      K.over(`<text x="${K.X(x)}" y="${K.H - 12}" font-size="13" text-anchor="middle" fill="var(--gaxis)" font-weight="700">${l}</text>`);
    });
    return K.svg();
  };
  // a copy of the view that always shows all three points (used by models whose three points are part of one state)
  const all3 = () => { const v = H.vs(), s = Object.create(v); if (v.noQ === undefined) s.same = false; return [s, () => { v.rec = s.rec; v.near = s.near; }]; };
  const add = (course, lesson, key, cfg) => { cfg.course = course; cfg.lesson = lesson; if (!cfg.rows && cfg.ql) cfg.rows = cfg.ql.map(q => q.slice(0, 3)).map(([k, l, f]) => [l, k, f]); if (!cfg.result) cfg.result = (cfg.ql || []).slice(0, 3).map(([k, l, f]) => [l, k, f]); CF[key] = cfg; D.DS[key] = (cfg.ds || []).map(([id, t, ex, qs, p, x]) => ({ id, t, ex, qs, p, ...(x || {}) })); };
  // the place of a model in the lesson: at the end of section s
  const place = (C, spots) => spots.forEach(([lid, s, key, cut]) => { const L = C.lessons.find(l => l.id == lid), S = L.sections[s], b = S.b; S.b = () => { let h = typeof b === 'function' ? b() : b; if (cut) h = h.replace(/<figure class="fig">[\s\S]*?<\/figure>/, ''); return h + `<div class="dynmount" data-dyn="${key}"></div>`; }; });
  // t and F distributions (econometrics)
  const lg = z => { const c = [76.18009172947146, -86.50532032941677, 24.01409824083091, -1.231739572450155, 0.1208650973866179e-2, -0.5395239384953e-5]; let x = z, y = z, t = x + 5.5; t -= (x + 0.5) * Math.log(t); let s = 1.000000000190015; c.forEach(k => { s += k / ++y; }); return -t + Math.log(2.5066282746310005 * s / x); };
  const cfb = (a, b, x) => { let c = 1, d = 1 - (a + b) * x / (a + 1); if (Math.abs(d) < 1e-300) d = 1e-300; d = 1 / d; let h = d; for (let m = 1; m < 400; m++) { let aa = m * (b - m) * x / ((a - 1 + 2 * m) * (a + 2 * m)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; h *= d * c; aa = -(a + m) * (a + b + m) * x / ((a + 2 * m) * (a + 1 + 2 * m)); d = 1 + aa * d; if (Math.abs(d) < 1e-300) d = 1e-300; c = 1 + aa / c; if (Math.abs(c) < 1e-300) c = 1e-300; d = 1 / d; const e = d * c; h *= e; if (Math.abs(e - 1) < 1e-13) break; } return h; };
  const ib = (a, b, x) => { if (x <= 0) return 0; if (x >= 1) return 1; const t = Math.exp(lg(a + b) - lg(a) - lg(b) + a * Math.log(x) + b * Math.log(1 - x)); return x < (a + 1) / (a + b + 2) ? t * cfb(a, b, x) / a : 1 - t * cfb(b, a, 1 - x) / b; };
  const inv = (f, p, lo, hi) => { for (let k = 0; k < 100; k++) { const m = (lo + hi) / 2; if (f(m) < p) lo = m; else hi = m; } return (lo + hi) / 2; };
  const tc = (t, v) => { const p = ib(v / 2, 0.5, v / (v + t * t)) / 2; return t > 0 ? 1 - p : p; }, tq = (p, v) => inv(t => tc(t, v), p, -200, 200);
  const Fc = (f, a, b) => f <= 0 ? 0 : ib(a / 2, b / 2, a * f / (a * f + b)), Fq = (p, a, b) => inv(f => Fc(f, a, b), p, 0, 2000);
  const td = (t, v) => Math.exp(lg((v + 1) / 2) - lg(v / 2)) / Math.sqrt(v * Math.PI) * Math.pow(1 + t * t / v, -(v + 1) / 2);
  const Fd = (f, a, b) => f <= 0 ? 0 : Math.exp(lg((a + b) / 2) - lg(a / 2) - lg(b / 2) + (a / 2) * Math.log(a / b) + (a / 2 - 1) * Math.log(f) - ((a + b) / 2) * Math.log(1 + a * f / b));
  window.LK = { num, sum, f0, f1, f2, f3, f4, p1, p2, p3, it, op, G, bars, all3, add, place, tc, tq, Fc, Fq, td, Fd, ends, tp, n, pc, H, CF, vs: () => H.vs(), kit: (o, st) => window.MK.kit(o, st || H.vs()) };
})();
