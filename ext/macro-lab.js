/* Macro A – AD-AS lab: the four linked graphs (IS-LM, money market, AD-AS, labor market) side by side,
   moved by sliders and by ready-made shocks. Qualitative by default (no formulas, no numbers).
   A single input line lets the user type the formulas of an exercise; then the same graphs run on them.
   Solid line = before the change, dashed = after. Fiscal shocks are shown stage by stage: K (no offset),
   K' (first offset, the interest rate), K'' (second offset, the price level) and the long run. */
(function () {
  'use strict';
  const C = window.COURSES && window.COURSES.macro; if (!C || typeof ROUTES === 'undefined') return;

  document.head.insertAdjacentHTML('beforeend', `<style>
  .lab h1{margin-bottom:6px}
  .lab-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;margin:8px 0}
  .lab-f{display:flex;gap:6px;align-items:center;margin:6px 0 2px}
  .lab-f input{flex:1;min-width:0;direction:ltr;text-align:left;font:15px/1.4 "Cambria Math","Times New Roman",serif;padding:9px 11px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--ink)}
  .lab-f .btn{white-space:nowrap}
  .lab-err{min-height:18px;font-size:13.5px;color:var(--bad)}
  .lab-ok{font-size:13.5px;color:var(--ok)}
  .lab-chips button{border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:999px;padding:6px 12px;font-size:14.5px;min-height:38px}
  .lab-chips button.on{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent) inset;font-weight:600}
  .lab-sld{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:4px 12px;margin:6px 0}.lab-sld>summary{cursor:pointer;font-weight:600;font-size:14.5px;padding:4px 0}
  .lab-sl{display:grid;grid-template-columns:repeat(auto-fit,minmax(135px,1fr));gap:2px 14px;padding-bottom:4px}
  @media (max-width:700px){.lab-chips,.lab-ph{flex-wrap:nowrap;overflow-x:auto;-webkit-overflow-scrolling:touch;padding-bottom:4px}.lab-chips button,.lab-ph button{flex:none;white-space:nowrap}}
  .lab-sl label{display:flex;justify-content:space-between;font-size:14px;margin-top:4px}
  .lab-sl label b{font-weight:600}.lab-sl label span{font-weight:800}
  .lab-sl input{width:100%;direction:ltr;height:26px}
  .lab-ph{display:flex;flex-wrap:wrap;gap:4px;margin:8px 0}
  .lab-ph button{flex:1 1 auto;border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:9px;padding:6px 8px;font-size:14px;min-height:38px}
  .lab-ph button.on{background:var(--brand);border-color:var(--brand);color:#fff}
  .lab-grid{display:grid;grid-template-columns:1fr 1fr;gap:8px}
  @media (max-width:700px){.lab-grid{grid-template-columns:1fr}.lab-grid .p-adas{order:-1}}
  .lab-fig{border:1px solid var(--line);border-radius:12px;background:var(--panel);padding:4px 6px}
  .lab-fig .t{font-weight:700;font-size:15px;margin:2px 4px}
  .lab-fig svg{width:100%;height:auto;display:block;direction:ltr}
  .lab-res{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1.3fr);gap:10px;margin-top:10px}
  @media (max-width:700px){.lab-res{grid-template-columns:1fr}}
  .lab-tab{overflow-x:auto;background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:6px 8px}
  .lab-tab table{border-collapse:collapse;width:100%;font-size:15px}
  .lab-tab th,.lab-tab td{padding:4px 6px;text-align:center;border-bottom:1px solid var(--line);white-space:nowrap}
  .lab-tab th:first-child{text-align:right}
  .lab-tab .u{color:var(--ok);font-weight:800}.lab-tab .d{color:var(--bad);font-weight:800}.lab-tab .z{color:var(--muted)}
  .lab-tab td small{display:block;color:var(--muted);font-size:12px;direction:ltr}
  .lab-ch{background:var(--panel);border:1px solid var(--line);border-radius:12px;padding:6px 10px}
  .lab-ch .r{display:flex;flex-wrap:wrap;align-items:center;gap:5px 3px;margin:6px 0;direction:rtl}
  .lab-ch .h{font-size:13px;color:var(--muted);font-weight:600}
  .lab-ch .c{border:1px solid var(--line);border-radius:999px;padding:2px 10px;font-size:14.5px;white-space:nowrap;background:var(--bg)}
  .lab-ch .c.lead{border-color:var(--accent);font-weight:700}
  .lab-ch .s{color:var(--muted)}
  .lab-ch .c .u{color:var(--ok);font-weight:800}.lab-ch .c .d{color:var(--bad);font-weight:800}
  .lab-x{font-size:13.5px;color:var(--muted);margin:4px 0}
  .lab-link{display:inline-block;margin:4px 0 10px}
  .lab-tabs{display:flex;gap:6px;margin:6px 0 10px}
  .lab-tabs button{flex:1;border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:12px;padding:10px 8px;font-size:15.5px;font-weight:600;min-height:44px}
  .lab-tabs button.on{background:var(--brand);border-color:var(--brand);color:#fff}
  .lab-gh{font-size:13px;color:var(--muted);font-weight:700;margin:6px 2px -4px}
  .lab-eq{display:grid;grid-template-columns:repeat(auto-fit,minmax(310px,1fr));gap:4px 16px;padding:2px 0 6px;direction:ltr}
  .lab-er{display:flex;align-items:center;gap:4px;flex-wrap:nowrap;font:15px/1.3 "Cambria Math","Times New Roman",serif;white-space:nowrap}
  .lab-er .n{min-width:62px;font-weight:700;text-align:right}
  .lab-er input,.lab-nv{width:76px;min-width:0;flex:0 1 76px;direction:ltr;text-align:center;font:14.5px/1.2 system-ui,sans-serif;padding:6px 4px;border:1px solid var(--line);border-radius:8px;background:var(--bg);color:var(--ink)}
  .lab-er input[data-f="e"]{width:44px;flex-basis:44px}
  .lab-sl.lab-chg{grid-template-columns:repeat(auto-fit,minmax(200px,1fr))}
  .lab-chg label{align-items:center;gap:6px}.lab-chg label b{white-space:nowrap;font-size:14px}.lab .lab-nv{width:88px;flex:none;padding:4px}
  .lab [hidden]{display:none!important}
  </style>`);

  /* ---------------- the model ---------------- */
  const DEF = { C: '21000+0.68*(Y-T)-5000*i', I: '5000+0.08*Y-35000*i', G: '25000', T: '25000', Md: '6500+0.6*Y-50000*i', M: '64800', F: '34464+4096*L**0.5', Ls: '2*w', W: null };
  const ARGS = { C: 'Y,T,i', I: 'Y,i', Md: 'Y,i', F: 'L', Ls: 'w' };
  const fn = (e, a) => new Function(...a.split(','), '"use strict";return (' + e + ');');
  const num = e => { const v = fn(e, 'z')(0); if (!isFinite(v)) throw new Error('bad'); return v; };

  // one line of formulas, as written in an exam: "C = 21,000 + 0.68(Y − T) − 5000i, I = ..., Ls = 2(W/P)"
  function parse(text) {
    let s = String(text || '').replace(/[−–—]/g, '-').replace(/[·×∙]/g, '*').replace(/²/g, '^2').replace(/⁰\.⁵|½/g, '^0.5');
    for (let k = 0; k < 4; k++) s = s.replace(/(\d),(\d{3})(?!\d)/g, '$1$2');
    s = s.replace(/L\s*[_]?\s*([sdˢᵈ])/g, (m, x) => 'L' + (/[sˢ]/.test(x) ? 's' : 'd')).replace(/Y\s*[_]?\s*([sˢ])\b/g, 'Ys').replace(/M\s*[_]?\s*([dᵈ])\b/g, 'Md');
    const re = /(^|[^A-Za-z/])(Ls|Ld|Md|Ys|C|I|G|T|M|W|Y|L)\s*=/g, hits = []; let m;
    while ((m = re.exec(s))) hits.push({ name: m[2], at: m.index + m[1].length, from: re.lastIndex });
    if (!hits.length) return { err: 'לא מצאתי נוסחה. כתוב למשל: Y = 4096L^0.5' };
    const out = {}, bad = [], wait = [];
    hits.forEach((h, k) => {
      let e = s.slice(h.from, k + 1 < hits.length ? hits[k + 1].at : s.length).replace(/[;,\s]+$/, '').trim();
      const raw = h.name + ' = ' + e;
      if (!e && /^[GTMW]$/.test(h.name)) { wait.push(h.name); return; }
      e = e.replace(/W\s*\/\s*P/g, 'w').replace(/\s+/g, '');
      for (let j = 0; j < 3; j++) e = e.replace(/([0-9.)YTiLw])(?=[(YTiLw])/g, '$1*');
      e = e.replace(/\^/g, '**');
      if (!e || !/^[0-9.+\-*/()YTiLw]+$/.test(e)) { bad.push(raw); return; }
      let key = h.name;
      if (key === 'L') key = /i/.test(e) ? 'Md' : /w/.test(e) ? 'Ls' : '';
      if (key === 'Ys' || key === 'Y') key = /L/.test(e) ? 'F' : '';
      if (key === 'Ld') key = '';
      if (!key) { bad.push(raw); return; }
      try {
        if (ARGS[key]) { const f = fn(e, ARGS[key]); const t = f(1000, 100, 0.05); if (!isFinite(t)) throw 0; }
        else { num(e); wait.splice(0).forEach(w => { out[w] = e; }); }
        out[key] = e;
      } catch (z) { bad.push(raw); }
    });
    return { set: out, err: bad.length ? 'לא הצלחתי לקרוא: ' + bad.join(' · ') : '' };
  }

  function build(eq) {
    return { C: fn(eq.C, ARGS.C), I: fn(eq.I, ARGS.I), G: num(eq.G), T: num(eq.T), Md: fn(eq.Md, ARGS.Md), M: num(eq.M), F: fn(eq.F, ARGS.F), Ls: fn(eq.Ls, ARGS.Ls), W: eq.W ? num(eq.W) : null };
  }

  // if only one side of the model was typed, scale the other (default) side to the same size of economy
  const DEM = ['C', 'I', 'G', 'T', 'Md', 'M'], SUP = ['F', 'Ls', 'W'];
  function fit(set) {
    const eq = { ...DEF, ...set }, hasD = DEM.some(k => set[k]), hasS = SUP.some(k => set[k]);
    if (hasS && !hasD) {
      const E = engine(build(eq), { G: 0, T: 0, M: 1, pm: 1, pa: 0, lm: 1 }), k = E.YF / 100000;
      if (isFinite(k) && k > 0) Object.assign(eq, { C: `${21000 * k}+0.68*(Y-T)-${5000 * k}*i`, I: `${5000 * k}+0.08*Y-${35000 * k}*i`, G: `${25000 * k}`, T: `${25000 * k}`, Md: `${6500 * k}+0.6*Y-${50000 * k}*i`, M: `${64800 * k}` });
    } else if (hasD && !hasS) {
      const m = build(eq), E = engine(m, { G: m.G, T: m.T, M: m.M, pm: 1, pa: 0, lm: 1 }), tg = E.AD(1.2).Y;
      const yf = k => engine({ ...m, F: L => k * (34464 + 4096 * Math.sqrt(L)) }, { G: 0, T: 0, M: 1, pm: 1, pa: 0, lm: 1 }).YF;
      const k = lbis(k => yf(k) - tg, 1e-7, 1e5, 60);
      if (isFinite(k) && k > 0) eq.F = `${k}*(34464+4096*L**0.5)`;
    }
    return eq;
  }
  const bis = (f, lo, hi, n = 64) => { let a = lo, b = hi, fa = f(a); for (let k = 0; k < n; k++) { const c = (a + b) / 2, fc = f(c); if ((fc > 0) === (fa > 0)) { a = c; fa = fc; } else b = c; } return (a + b) / 2; };
  const lbis = (f, lo, hi, n = 70) => { const fl = f(lo), fh = f(hi); if (!isFinite(fl) || !isFinite(fh) || (fl > 0) === (fh > 0)) return NaN; let a = lo, b = hi, fa = fl; for (let k = 0; k < n; k++) { const c = Math.sqrt(a * b), fc = f(c); if ((fc > 0) === (fa > 0)) { a = c; fa = fc; } else b = c; } return Math.sqrt(a * b); };

  function engine(m, s) {
    // s: G, T, M, pm (productivity ×), pa (constant added to output), lm (labor supply ×), ca / ia (C₀, I₀ added), ma (money demand added)
    const ca = s.ca || 0, ia = s.ia || 0, ma = s.ma || 0, MD = (Y, i) => m.Md(Y, i) + ma;
    const h = (Y, i) => Y - m.C(Y, s.T, i) - ca - m.I(Y, i) - ia - s.G;
    const yIS = i => {
      const h0 = h(0, i), h1 = h(1, i), hk = h(1000, i), lin = Math.abs(hk - (h0 + 1000 * (h1 - h0))) < 1e-7 * (Math.abs(hk) + 1);
      if (lin && h1 !== h0) return -h0 / (h1 - h0);
      let hi = 1000; while (h(hi, i) < 0 && hi < 1e13) hi *= 2; return bis(Y => h(Y, i), 0, hi);
    };
    const iLM = (Y, mp) => { const g = i => MD(Y, i) - mp; if (g(0) <= 0) return 0; let hi = 0.01; while (g(hi) > 0 && hi < 1e3) hi *= 2; return bis(g, 0, hi); };
    const AD = P => { const mp = s.M / P, g = i => MD(yIS(i), i) - mp; if (g(0) <= 0) return { Y: yIS(0), i: 0, trap: true }; let hi = 0.01; while (g(hi) > 0 && hi < 1e3) hi *= 2; const i = bis(g, 0, hi); return { Y: yIS(i), i }; };
    const F = L => s.pm * m.F(L) + s.pa;
    const fp = L => (m.F(L * (1 + 1e-6)) - m.F(L * (1 - 1e-6))) / (2e-6 * L) * s.pm;
    const Ld = w => { const g = L => fp(L) - w; if (g(1e-9) <= 0) return 0; if (g(1e15) > 0) return 1e15; return lbis(g, 1e-9, 1e15); };
    const Ls = w => s.lm * m.Ls(w);
    const ws = lbis(w => Ld(w) - Ls(w), 1e-12, 1e12), Lf = Ld(ws), YF = F(Lf);
    const SR = (P, W) => F(Ld(W / P));
    return { s, yIS, iLM, AD, F, Ld, Ls, ws, Lf, YF, SR, md: MD };
  }
  const solveP = (E, target) => lbis(P => E.AD(P).Y - target(P), 1e-6, 1e6);

  const S0 = m => ({ G: m.G, T: m.T, M: m.M, pm: 1, pa: 0, lm: 1, ca: 0, ia: 0, ma: 0 });
  const ZERO = { G: 0, T: 0, C: 0, I: 0, M: 0, Md: 0, W: 0, B: 0, A: 0, S: 0 };
  // the starting point A: long-run equilibrium, or the point on SRAS when a contract wage W is given
  function base(m) {
    const E0 = engine(m, S0(m));
    if (!isFinite(E0.YF)) return { err: 'שוק העבודה לא מגיע לשיווי משקל עם הנוסחאות האלה.' };
    let PA, WA;
    if (m.W) { WA = m.W; PA = solveP(E0, P => E0.SR(P, WA)); }
    else { PA = solveP(E0, () => E0.YF); WA = E0.ws * PA; }
    if (!isFinite(PA)) return { err: 'אין נקודת מוצא: AD לא חותכת את ההיצע עם הנוסחאות האלה.' };
    const a = E0.AD(PA);
    return { E0, PA, WA, Y: a.Y, i: a.i, mp: m.M / PA, YF: E0.YF };
  }
  // the theory buttons and sliders give a size between −1 and 1; turn it into a change in the model's own units
  function scale(b, v) {
    const y = 0.05 * b.YF;
    return { G: v.G * y, T: v.T * y, C: v.C * y, I: v.I * y, M: v.M * 0.25 * b.E0.s.M, Md: v.Md * 0.12 * b.mp, W: v.W * 0.15 * b.WA, B: v.B * 0.12, A: v.A * 0.06 * b.YF, S: v.S * 0.35, fixP: v.fixP };
  }

  function solve(m, d, bs) {
    bs = bs || base(m); if (bs.err) return bs;
    d = { ...ZERO, ...d };
    const { E0, PA, WA } = bs;
    const s1 = { G: m.G + d.G, T: m.T + d.T, M: m.M + d.M, pm: 1 + d.B, pa: d.A, lm: 1 + d.S, ca: d.C, ia: d.I, ma: d.Md };
    if (s1.M <= 0 || s1.pm <= 0 || s1.lm <= 0) return { err: 'השינוי גדול מדי: M, הפריון או היצע העבודה יורדים מתחת לאפס.' };
    let E1 = engine(m, s1);
    if (d.fixP) { // the central bank moves M so that the long-run price level stays at P_A
      const k = lbis(k => engine(m, { ...s1, M: m.M * k }).AD(PA).Y - E1.YF, 0.05, 20);
      if (isFinite(k)) { s1.M = m.M * k; E1 = engine(m, s1); d.M = s1.M - m.M; }
    }
    if (!isFinite(E1.YF)) return { err: 'אחרי השינוי שוק העבודה לא מגיע לשיווי משקל.' };
    const pt = (E, P, W, extra) => { const a = E.AD(P), w = W / P; return { Y: a.Y, P, i: a.i, W, w, L: E.Ld(w), mp: E.s.M / P, CI: a.Y - E.s.G, trap: !!a.trap, ...extra }; };
    const A = pt(E0, PA, WA);
    const WB = WA + d.W, PB = solveP(E1, P => E1.SR(P, WB));
    if (!isFinite(PB) || WB <= 0) return { err: 'אחרי השינוי אין נקודת טווח קצר. נסה שינוי קטן יותר.' };
    const B = pt(E1, PB, WB);
    let Q = null;
    if (close(B.Y, E1.YF)) Q = { ...B, W: E1.ws * PB, w: E1.ws, L: E1.Lf };
    else { const PQ = solveP(E1, () => E1.YF); if (isFinite(PQ)) Q = pt(E1, PQ, E1.ws * PQ, { L: E1.Lf }); }
    const fiscal = !!(d.G || d.T || d.C || d.I), money = !!(d.M || d.Md), supply = !!(d.W || d.B || d.A || d.S), any = fiscal || money || supply;
    let K = null, K1 = null;
    if (fiscal) { const y = E1.yIS(A.i); K = { Y: y, P: PA, i: A.i, mp: A.mp, CI: y - s1.G }; }
    if (fiscal || money) { const a = E1.AD(PA); K1 = { Y: a.Y, P: PA, i: a.i, mp: s1.M / PA, CI: a.Y - s1.G, trap: !!a.trap }; }
    const ph = [['A', 'מוצא']];
    if (K) ph.push(['K', 'בלי קיזוז (K)']);
    if (K1) ph.push(['K1', fiscal ? "קיזוז 1: ריבית (K')" : 'AD זזה (P קבוע)']);
    if (any) ph.push(['B', fiscal ? "קיזוז 2: מחירים (K'')" : 'טווח קצר']);
    if (any) ph.push(['Q', 'טווח ארוך']);
    return { E0, E1, A, K, K1, B, Q, ph, v: d, fiscal, money, supply, any, WA, WB };
  }

  /* ---------------- drawing ---------------- */
  let UID = 0;
  function Plot(o) {
    const W = 340, H = 236, ml = 34, mr = 12, mt = 14, mb = 26, pw = W - ml - mr, ph = H - mt - mb, id = 'lb' + (++UID);
    const X = x => ml + (x - o.xr[0]) / (o.xr[1] - o.xr[0]) * pw, Y = y => mt + ph - (y - o.yr[0]) / (o.yr[1] - o.yr[0]) * ph;
    const inb = (x, y) => isFinite(x) && isFinite(y) && x >= o.xr[0] && x <= o.xr[1] && y >= o.yr[0] && y <= o.yr[1];
    const out = [], top = [], boxes = [];
    boxes.push([ml - 4, mt - 12, ml + 26 + o.yl[0].length * 9 + o.yl[1].length * 6.5, mt + 8], [W - mr - 40, mt + ph - 22, W, mt + ph + 2]); // axis titles
    const free = (x, y, w, h) => !boxes.some(b => x < b[2] && x + w > b[0] && y < b[3] && y + h > b[1]);
    // put a label at the first free spot among the candidates (x, y = the baseline start of the text)
    const label = (cands, t, col) => {
      const w = String(t).replace(/<[^>]+>/g, '').length * 7.4 + 4, h = 15;
      const fit = ([x, y]) => [Math.min(W - mr - w, Math.max(ml + 2, x)), Math.min(mt + ph - 2, Math.max(mt + h - 2, y))];
      let pos = null;
      for (const c of cands) { const [x, y] = fit(c); if (free(x, y - h + 3, w, h)) { pos = [x, y]; break; } }
      if (!pos) pos = fit(cands[0]);
      boxes.push([pos[0], pos[1] - h + 3, pos[0] + w, pos[1] + 3]);
      top.push(`<text x="${pos[0].toFixed(1)}" y="${pos[1].toFixed(1)}" direction="ltr" font-size="13" font-weight="700" fill="${col}" style="paint-order:stroke" stroke="var(--panel)" stroke-width="3">${t}</text>`);
    };
    const wOf = t => String(t).replace(/<[^>]+>/g, '').length * 7.4 + 4;
    const api = {
      curve(pts, col, st, lab) {
        const segs = []; let cur = [];
        pts.forEach(([x, y]) => { if (inb(x, y)) cur.push([X(x), Y(y)]); else if (cur.length) { segs.push(cur); cur = []; } }); if (cur.length) segs.push(cur);
        const dash = st === 'after' ? ' stroke-dasharray="8 5"' : st === 'mid' ? ' stroke-dasharray="3 4"' : '', w = st === 'mid' ? 1.6 : 2.6;
        segs.forEach(sg => { if (sg.length > 1) out.push(`<path d="M${sg.map(p => p[0].toFixed(1) + ' ' + p[1].toFixed(1)).join('L')}" fill="none" stroke="${col}" stroke-width="${w}"${dash} stroke-linecap="round"/>`); });
        if (lab && segs.length) {
          const sg = segs[segs.length - 1], w = wOf(lab), c = [];
          [1, 0.82, 0.64, 0.46, 0.3, 0.15].forEach(f => { const p = sg[Math.max(0, Math.round((sg.length - 1) * f))]; c.push([p[0] + 5, p[1] - 5], [p[0] - w - 5, p[1] - 5], [p[0] + 5, p[1] + 15]); });
          label(c, lab, col);
        }
        return api;
      },
      vline(x, col, st, lab) { return api.curve([[x, o.yr[0]], [x, o.yr[1]]], col, st, lab); },
      hline(y, col, st, lab) { return api.curve([[o.xr[0], y], [o.xr[1], y]], col, st, lab); },
      guide(x, y, col, nx, ny) {
        if (!inb(x, y)) return api; out.push(`<path d="M${X(x)} ${Y(y)}V${mt + ph}M${X(x)} ${Y(y)}H${ml}" stroke="${col}" stroke-width="1" stroke-dasharray="2 3" fill="none" opacity=".75"/>`);
        if (nx) top.push(`<text x="${X(x)}" y="${mt + ph + 12}" font-size="10.5" text-anchor="middle" fill="${col}">${nx}</text>`);
        if (ny) top.push(`<text x="${ml - 3}" y="${Y(y) + 3.5}" font-size="10.5" text-anchor="end" fill="${col}">${ny}</text>`);
        return api;
      },
      arrow(a, b, col, lab) {
        if (!a || !b || !inb(a[0], a[1]) || !inb(b[0], b[1])) return api; const x1 = X(a[0]), y1 = Y(a[1]), x2 = X(b[0]), y2 = Y(b[1]), d = Math.hypot(x2 - x1, y2 - y1); if (d < 9) return api;
        const k = (d - 7) / d; out.push(`<path d="M${x1} ${y1}L${(x1 + (x2 - x1) * k).toFixed(1)} ${(y1 + (y2 - y1) * k).toFixed(1)}" stroke="${col}" stroke-width="1.8" marker-end="url(#${id})" fill="none"/>`);
        if (lab) label([[(x1 + x2) / 2, (y1 + y2) / 2 + 14]], lab, col);
        return api;
      },
      point(x, y, nm, kind) {
        if (!inb(x, y)) return api; const c = kind === 'A' ? 'var(--ink)' : kind === 'Q' ? 'var(--g4)' : kind === 'B' ? 'var(--g5)' : 'var(--muted)';
        top.push(kind === 'A' ? `<circle cx="${X(x)}" cy="${Y(y)}" r="5" fill="${c}"/>` : kind === 'K' ? `<circle cx="${X(x)}" cy="${Y(y)}" r="3.6" fill="${c}"/>` : `<circle cx="${X(x)}" cy="${Y(y)}" r="5.2" fill="var(--panel)" stroke="${c}" stroke-width="2.4"/>`);
        const w = wOf(nm), px = X(x), py = Y(y); label([[px + 7, py + 16], [px + 7, py - 7], [px - w - 7, py + 16], [px - w - 7, py - 7], [px - w / 2, py + 22], [px - w / 2, py - 12]], nm, c);
        return api;
      },
      svg() {
        const ax = `<path d="M${ml} ${mt - 6}V${mt + ph}H${W - mr + 4}" stroke="var(--gaxis)" stroke-width="1.4" fill="none" marker-start="url(#${id}s)" marker-end="url(#${id})"/>`;
        const al = `<text x="${ml + 6}" y="${mt + 4}" font-size="14" font-weight="700" fill="var(--ink)">${o.yl[0]}</text><text x="${ml + 10 + o.yl[0].length * 9}" y="${mt + 4}" font-size="11.5" fill="var(--muted)" direction="ltr" text-anchor="start">${o.yl[1]}</text>
          <text x="${W - mr}" y="${mt + ph - 6}" font-size="14" font-weight="700" fill="var(--ink)" text-anchor="end">${o.xl[0]}</text><text x="${W - mr}" y="${mt + ph + 20}" font-size="11.5" fill="var(--muted)" direction="ltr" text-anchor="end">${o.xl[1]}</text>`;
        return `<svg viewBox="0 0 ${W} ${H}" direction="ltr" role="img" aria-label="${o.aria || ''}"><defs><marker id="${id}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker><marker id="${id}s" viewBox="0 0 10 10" refX="2" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0 0L10 5L0 10z" fill="context-stroke"/></marker></defs>${ax}${out.join('')}${al}${top.join('')}</svg>`;
      }
    };
    return api;
  }
  const samp = (a, b, n = 64) => Array.from({ length: n + 1 }, (_, k) => a + (b - a) * k / n);
  const span = (vals, lo, hi, pad) => { const v = vals.filter(isFinite); return [Math.min(lo, ...v.map(x => x - pad)), Math.max(hi, ...v.map(x => x + pad))]; };
  const close = (a, b) => Math.abs(a - b) <= 1e-5 * Math.max(1, Math.abs(a), Math.abs(b));
  const fN = v => Math.round(v).toLocaleString('en-US'), fP = v => v.toFixed(3), fI = v => (v * 100).toFixed(1) + '%', f1 = v => v.toFixed(1);

  function figs(R, phase, nums) {
    const { E0, E1, A, K, K1, B, Q } = R, at = R.ph.findIndex(p => p[0] === phase), has = k => R.ph.slice(0, at + 1).some(p => p[0] === k);
    const cur = phase === 'Q' ? Q : phase === 'B' ? B : phase === 'K1' ? K1 : phase === 'K' ? K : A;
    const pts = [A, has('K') && K, has('K1') && K1, has('B') && B, has('Q') && Q].filter(Boolean);
    // zoom so that the change is easy to see: the half-width of each axis follows the size of the move
    const around = (a, vals, minFrac, mult) => { const v = vals.filter(isFinite), sp = Math.max(0, ...v.map(x => Math.abs(x - a))), h = Math.max(minFrac * Math.abs(a), mult * sp); return [a - h, a + h]; };
    const yr = around(A.Y, pts.map(p => p.Y).concat([E0.YF, has('B') ? E1.YF : E0.YF]), 0.1, 1.35);
    const pr = around(A.P, pts.map(p => p.P), 0.4, 1.7); pr[0] = Math.max(pr[0], A.P * 0.05);
    const ir = [0, Math.max(0.02, ...pts.map(p => p.i * 1.45), A.i * 2)];
    const mr = around(A.mp, pts.map(p => p.mp), 0.2, 1.8); mr[0] = Math.max(0, mr[0]);
    const lp = [A, has('B') && B, has('Q') && Q].filter(Boolean);
    const lr = around(A.L, lp.map(p => p.L).concat([E1.Lf]), 0.22, 2.2); lr[0] = Math.max(0, lr[0]);
    const wr = around(A.w, lp.map(p => p.w).concat([E1.ws]), 0.16, 2.4); wr[0] = Math.max(A.w * 0.02, wr[0]);
    const cA = 'var(--g1)', cS = 'var(--g2)', cL = 'var(--g3)', cP = 'var(--g4)', cB = 'var(--g5)', cM = 'var(--g6)';
    const stB = has('B'), stQ = has('Q'), sB = phase === 'B' ? 'after' : 'mid';
    const lab = (s, t) => t;

    /* AD-AS */
    const P1 = Plot({ xr: yr, yr: pr, yl: ['P', 'רמת המחירים'], xl: ['Y', 'תוצר'], aria: 'גרף AD-AS' });
    const adC = E => samp(pr[0], pr[1]).map(P => [E.AD(P).Y, P]), srC = (E, W) => samp(pr[0], pr[1]).map(P => [E.SR(P, W), P]);
    P1.vline(E0.YF, cL, 'before', 'LRAS');
    if (stB && !close(E1.YF, E0.YF)) P1.vline(E1.YF, cL, 'after', 'LRAS₁');
    P1.curve(adC(E0), cA, 'before', 'AD₀');
    if (has('K1')) P1.curve(adC(E1), cA, 'after', 'AD₁'); else if (stB && R.supply && !R.fiscal && !R.money) { /* AD did not move */ }
    P1.curve(srC(E0, R.WA), cS, 'before', 'SRAS₀');
    const srMoved = stB && (!close(E1.SR(A.P, R.WB), E0.SR(A.P, R.WA)));
    if (srMoved) P1.curve(srC(E1, R.WB), cS, stQ ? 'mid' : 'after', 'SRAS₁');
    if (stQ && Q && !close(Q.W, R.WB)) P1.curve(srC(E1, Q.W), cP, 'after', 'SRAS₂');
    const seq = [['A', A], ['K', has('K') && K], ['K1', has('K1') && K1], ['B', stB && B], ['Q', stQ && Q]].filter(x => x[1]);
    const nmP = { A: 'A', K: 'K', K1: "K'", B: R.fiscal ? "B (K'')" : 'B', Q: 'Q' };
    for (let k = 1; k < seq.length; k++) P1.arrow([seq[k - 1][1].Y, seq[k - 1][1].P], [seq[k][1].Y, seq[k][1].P], seq[k][0] === 'Q' ? cP : cB);
    seq.forEach(([k, p]) => { P1.point(p.Y, p.P, nmP[k], k === 'K' || k === 'K1' ? 'K' : k); if (k === 'A' || p === cur) P1.guide(p.Y, p.P, k === 'A' ? 'var(--gaxis)' : cB, nums ? fN(p.Y) : '', nums ? fP(p.P) : ''); });

    /* IS-LM */
    const P2 = Plot({ xr: yr, yr: ir, yl: ['i', 'ריבית'], xl: ['Y', 'תוצר'], aria: 'גרף IS-LM' });
    const isC = E => samp(ir[0], ir[1]).map(i => [E.yIS(i), i]), lmC = (E, P) => samp(yr[0], yr[1], 90).map(Y => [Y, E.iLM(Y, E.s.M / P)]);
    P2.vline(E0.YF, cL, 'mid', 'Y<tspan font-size="10" dy="3">F</tspan>');
    P2.curve(isC(E0), cA, 'before', 'IS₀');
    if (has('K') || (has('K1') && R.fiscal)) P2.curve(isC(E1), cA, 'after', 'IS₁');
    P2.curve(lmC(E0, A.P), cS, 'before', 'LM(A)');
    if (phase === 'K1' && R.money) P2.curve(lmC(E1, A.P), cS, 'after', "LM(K')");
    if (stB && phase === 'B' && !close(E1.s.M / B.P, A.mp)) P2.curve(lmC(E1, B.P), cS, 'after', 'LM(B)');
    if (stQ && Q && !close(Q.P, B.P)) P2.curve(lmC(E1, Q.P), cP, 'after', 'LM(Q)');
    for (let k = 1; k < seq.length; k++) P2.arrow([seq[k - 1][1].Y, seq[k - 1][1].i], [seq[k][1].Y, seq[k][1].i], seq[k][0] === 'Q' ? cP : cB);
    seq.forEach(([k, p]) => { P2.point(p.Y, p.i, nmP[k], k === 'K' || k === 'K1' ? 'K' : k); if (k === 'A' || p === cur) P2.guide(p.Y, p.i, k === 'A' ? 'var(--gaxis)' : cB, '', nums ? fI(p.i) : ''); });

    /* money market */
    const P3 = Plot({ xr: mr, yr: ir, yl: ['i', 'ריבית'], xl: ['M/P', 'כסף ריאלי'], aria: 'גרף שוק הכסף' });
    const mdC = (E, Y) => samp(ir[0], ir[1]).map(i => [E.md(Y, i), i]);
    const mseq = seq.filter(([k]) => k !== 'K');
    P3.vline(A.mp, cM, 'before', '(M/P)ˢ'); P3.curve(mdC(E0, A.Y), cA, 'before', '(M/P)ᵈ');
    if (cur !== A && cur !== K) {
      const sub = phase === 'Q' ? '₂' : '₁', cc = phase === 'Q' ? cP : cB;
      if (!close(cur.mp, A.mp)) P3.vline(cur.mp, phase === 'Q' ? cP : cM, 'after', '(M/P)ˢ' + sub);
      if (!close(cur.Y, A.Y) || E1.s.ma) P3.curve(mdC(E1, cur.Y), phase === 'Q' ? cP : cA, 'after', '(M/P)ᵈ' + sub);
    }
    for (let k = 1; k < mseq.length; k++) P3.arrow([mseq[k - 1][1].mp, mseq[k - 1][1].i], [mseq[k][1].mp, mseq[k][1].i], mseq[k][0] === 'Q' ? cP : cB);
    mseq.forEach(([k, p]) => { P3.point(p.mp, p.i, nmP[k], k === 'K1' ? 'K' : k); if (k === 'A' || p === cur) P3.guide(p.mp, p.i, k === 'A' ? 'var(--gaxis)' : cB, nums ? f1(p.mp) : '', ''); });

    /* labor market */
    const P4 = Plot({ xr: lr, yr: wr, yl: ['W/P', 'שכר ריאלי'], xl: ['L', 'עובדים'], aria: 'גרף שוק העבודה' });
    const ldC = E => samp(wr[0], wr[1]).map(w => [E.Ld(w), w]), lsC = E => samp(wr[0], wr[1]).map(w => [E.Ls(w), w]);
    P4.curve(ldC(E0), cA, 'before', 'Lᵈ'); P4.curve(lsC(E0), cS, 'before', 'Lˢ');
    if (stB && E1.s.pm !== 1) P4.curve(ldC(E1), cA, 'after', 'Lᵈ₁');
    if (stB && E1.s.lm !== 1) P4.curve(lsC(E1), cS, 'after', 'Lˢ₁');
    const lseq = [['A', A], ['B', stB && B], ['Q', stQ && Q]].filter(x => x[1]);
    if (stB && !close(B.w, A.w)) P4.hline(B.w, cB, phase === 'B' ? 'after' : 'mid', 'W/P');
    for (let k = 1; k < lseq.length; k++) P4.arrow([lseq[k - 1][1].L, lseq[k - 1][1].w], [lseq[k][1].L, lseq[k][1].w], lseq[k][0] === 'Q' ? cP : cB);
    lseq.forEach(([k, p]) => { P4.point(p.L, p.w, k, k); if (k === 'A' || p === cur) P4.guide(p.L, p.w, k === 'A' ? 'var(--gaxis)' : cB, nums ? f1(p.L) : '', nums ? f1(p.w) : ''); });
    if (stB && E1.Ls(B.w) - B.L > 0.02 * A.L) P4.curve([[B.L, B.w], [E1.Ls(B.w), B.w]], 'var(--bad)', 'before', 'אבטלה');

    return [['p-islm', 'IS-LM', P2.svg()], ['p-mm', 'שוק הכסף', P3.svg()], ['p-adas', 'AD-AS', P1.svg()], ['p-lab', 'שוק העבודה', P4.svg()]];
  }

  /* ---------------- arrows table and the chain ---------------- */
  const D = (a, b) => !isFinite(a) || !isFinite(b) ? null : close(a, b) ? 0 : a > b ? 1 : -1;
  const ar = d => d === null ? '<span class="z">·</span>' : d > 0 ? '<span class="u">↑</span>' : d < 0 ? '<span class="d">↓</span>' : '<span class="z">=</span>';
  const ch = (t, d) => d === undefined ? t : t + (d > 0 ? '<span class="u">↑</span>' : d < 0 ? '<span class="d">↓</span>' : ' =');
  const side = d => d > 0 ? 'ימינה' : d < 0 ? 'שמאלה' : 'לא זזה';
  const ROWS = [['Y', 'Y', fN], ['P', 'P', fP], ['i', 'i', fI], ['W', 'W', f1], ['w', 'W/P', f1], ['L', 'L', f1], ['mp', 'M/P', f1], ['CI', 'C+I', fN]];

  function table(R, nums) {
    const cols = R.ph.slice(1).map(([k]) => [k, R[k === 'K1' ? 'K1' : k], k === 'K' ? 'K' : k === 'K1' ? "K'" : k === 'B' ? (R.fiscal ? "B (K'')" : 'B קצר') : 'Q ארוך']).filter(c => c[1]);
    if (!cols.length) return '';
    return `<div class="lab-tab"><table><tr><th></th>${cols.map(c => `<th>${c[2]}</th>`).join('')}</tr>${ROWS.map(([k, l, f]) => `<tr><th><bdi dir="ltr">${l}</bdi></th>${cols.map(c => { const v = c[1][k]; const d = v === undefined ? null : D(v, R.A[k]); return `<td>${ar(d)}${nums && v !== undefined && isFinite(v) ? `<small>${f(R.A[k])} → ${f(v)}</small>` : ''}</td>`; }).join('')}</tr>`).join('')}</table></div>`;
  }

  function chain(R, phase) {
    const { A, K, K1, B, Q, v } = R, rows = [], row = (h, cs) => rows.push(`<div class="h">${h}</div><div class="r">${cs.map((c, k) => (k ? '<span class="s">⬅</span>' : '') + `<span class="c${k ? '' : ' lead'}">${c}</span>`).join('')}</div>`);
    const cause = []; const s = x => (v[x] > 0 ? 1 : -1);
    if (v.G) cause.push(ch('G', s('G')), ch('AE', s('G')));
    if (v.T) cause.push(ch('T', s('T')), ch('הכנסה פנויה', -s('T')), ch('C', -s('T')), ch('AE', -s('T')));
    if (v.C) cause.push(ch('C₀', s('C')), ch('AE', s('C')));
    if (v.I) cause.push(ch('I₀', s('I')), ch('AE', s('I')));
    if (v.M && !v.fixP) cause.push(ch('M', s('M')), ch('(M/P)ˢ', s('M')), ...(A.trap ? ['מלכודת נזילות: i לא זז'] : [ch('i', -s('M')), ch('C+I', s('M'))]));
    if (v.Md) cause.push(ch('(M/P)ᵈ', s('Md')), ch('i', s('Md')), ch('C+I', -s('Md')));
    if (v.W) cause.push(ch('W בהסכם', s('W')), ch('W/P', s('W')), ch('L', -s('W')));
    if (v.B) cause.push(ch('פריון', s('B')), ch('MPL', s('B')), 'Lᵈ ' + side(s('B')));
    if (v.A) cause.push(ch('תוספת קבועה לתוצר', s('A')), 'MPL לא משתנה');
    if (v.S) cause.push('Lˢ ' + side(s('S')));
    if (v.fixP) cause.push(ch('M', s('M')) + ' כדי ש-P לא ישתנה');
    if (!cause.length) return `<div class="lab-ch"><div class="r"><span class="c">בחר שינוי או הזז סליידר</span></div></div>`;
    const upto = k => R.ph.findIndex(p => p[0] === k) <= R.ph.findIndex(p => p[0] === phase);
    if (K && upto('K')) row('בלי קיזוז (K): הריבית והמחירים קבועים', [...cause, 'IS ' + side(D(K.Y, A.Y)), ch('Y', D(K.Y, A.Y)) + ' ×K']);
    if (K1 && upto('K1')) {
      if (K && K1.trap && close(K1.i, A.i)) row("קיזוז 1 (K'): אין", ['מלכודת נזילות', 'i נשאר 0', "K' = K", 'AD ' + side(D(K1.Y, A.Y))]);
      else if (K) row("קיזוז 1 (K'): הריבית", [ch('Y', D(K.Y, A.Y)), ch('(M/P)ᵈ', D(K.Y, A.Y)), ch('i', D(K1.i, A.i)), ch('C+I', D(K1.CI, K.CI)), ch('Y', D(K1.Y, K.Y)) + ' חלקית', 'AD ' + side(D(K1.Y, A.Y))]);
      else row('AD זזה (P עוד קבוע)', [...cause, ch('Y', D(K1.Y, A.Y)), 'AD ' + side(D(K1.Y, A.Y))]);
    }
    if (B && upto('B')) {
      const prev = K1 || A, srm = D(R.E1.SR(A.P, R.WB), R.E0.SR(A.P, R.WA));
      if (K1) {
        row(R.fiscal ? "קיזוז 2 (K''): המחירים" : 'טווח קצר: המחירים', [ch('P', D(B.P, prev.P)), ch('(M/P)ˢ', D(B.mp, prev.mp)), ch('i', D(B.i, prev.i)), ch('C+I', D(B.CI, prev.CI)), ch('Y', D(B.Y, prev.Y)) + ' חלקית']);
        row('בשוק העבודה (W קבוע בהסכם)', [ch('P', D(B.P, A.P)), ch('W/P', D(B.w, A.w)), ch('L', D(B.L, A.L)), ch('Y', D(B.Y, A.Y))]);
      } else if (!srm && close(B.P, A.P)) row('טווח קצר', [...cause, 'W קבוע בהסכם', 'התעסוקה לפי Lᵈ', 'אין שינוי']);
      else {
        row('טווח קצר: ההיצע מוביל', [...cause, 'SRAS ' + side(srm), ch('P', D(B.P, A.P)), ch('(M/P)ˢ', D(B.mp, A.mp)), ch('i', D(B.i, A.i)), ch('C+I', D(B.CI, A.CI)), ch('Y', D(B.Y, A.Y))]);
        row('בשוק העבודה', [ch('W/P', D(B.w, A.w)), ch('L', D(B.L, A.L))]);
      }
    }
    if (Q && upto('Q')) {
      const dw = D(Q.W, B.W), sr2 = -(dw || 0);
      row('טווח ארוך: W מתעדכן', [dw ? ch('W', dw) : 'W לא משתנה', ...(dw ? ['SRAS ' + side(sr2)] : []), ch('P', D(Q.P, B.P)), close(Q.Y, B.Y) ? 'Y נשאר' : 'Y ⬅ Y_F', ch('i', D(Q.i, B.i)), ch('C+I', D(Q.CI, B.CI))]);
      const dW = Q.W / A.W - 1, dP = Q.P / A.P - 1, cmp = close(Q.w, A.w) ? (close(dW, 0) ? 'W ו-P לא משתנים' : 'W ו-P משתנים באותו אחוז') : Q.w > A.w ? 'W עולה יותר מ-P (או יורד פחות)' : 'W יורד יותר מ-P (או עולה פחות)';
      row('מול נקודת המוצא', [ch('W/P', D(Q.w, A.w)), cmp, ch('L', D(Q.L, A.L)), close(Q.Y, A.Y) ? 'Y חוזר ל-Y_F' : ch('Y_F', D(Q.Y, A.Y))]);
    } else if (upto('Q') && !Q) row('טווח ארוך', A.trap ? ['אין נקודה Q', 'AD אנכית משמאל ל-LRAS', 'P ממשיך לרדת', 'רק הרחבה פיסקלית (G) תעזור'] : ['אין נקודה Q: AD לא מגיעה ל-LRAS']);
    return `<div class="lab-ch">${rows.join('')}</div>`;
  }

  /* ---------------- section 2: theory, the states from the course ---------------- */
  // model variants for the edge cases: vertical AD (liquidity trap), vertical or horizontal labor supply
  const VAR = { trap: { G: '15000', M: '90000', W: '153.6' }, lsv: { Ls: '256' }, lsh: { Ls: '256*Math.min(Math.pow(w/128,30000),1e9)' } };
  const NOTE = {
    trap: 'מלכודת נזילות: הריבית כבר 0, ולכן AD אנכית.',
    lsv: 'היצע העבודה אנכי: L לא משתנה, הכל עובר לשכר הריאלי.',
    lsh: 'השכר הריאלי קבוע (Lˢ אופקי): W/P לא משתנה, הכל עובר לתעסוקה.'
  };
  const TH = [
    ['ביקוש', [['G עולה', { G: 0.6 }], ['G יורד', { G: -0.6 }], ['מסים עולים', { T: 0.6 }], ['מסים יורדים', { T: -0.6 }], ['M עולה', { M: 0.6 }], ['M יורד', { M: -0.6 }],
      ['צריכה אוטונומית עולה', { C: 0.6 }], ['השקעות יורדות', { I: -0.6 }], ['ביקוש לכסף עולה', { Md: 0.6 }], ['G עולה במימון כסף', { G: 0.6, M: 0.6 }]]],
    ['היצע', [['הגירה', { S: 0.6 }], ['ירידה בהיצע העבודה', { S: -0.6 }], ['שיפור טכנולוגי (MPL↑)', { B: 0.6 }], ['נסיגה טכנולוגית (MPL↓)', { B: -0.6 }],
      ['שיפור טכנולוגי קבוע', { A: 0.6 }], ['נסיגה טכנולוגית קבועה', { A: -0.6 }], ['W בהסכם עולה', { W: 0.6 }], ['W בהסכם יורד', { W: -0.6 }]]],
    ['מקרי קצה', [['שיפור, ו-M עולה כדי ש-P לא ישתנה', { B: 0.6, fixP: 1 }], ['שיפור כש-Lˢ אנכי', { B: 0.6 }, 'lsv'], ['שיפור כשהשכר הריאלי קבוע', { B: 0.6 }, 'lsh'],
      ['מלכודת נזילות: M עולה', { M: 0.6 }, 'trap'], ['מלכודת נזילות: G עולה', { G: 0.6 }, 'trap'], ['מלכודת נזילות: שיפור טכנולוגי', { B: 0.6 }, 'trap']]]];
  const THL = []; TH.forEach(([, l]) => l.forEach(x => THL.push(x)));

  /* ---------------- section 1: an exercise with numbers ---------------- */
  // the structure of every exam table; the user only types the numbers
  const FLD = [
    ['C', ['c0', '+', 'c', '(Y − T) −', 'ci', 'i']], ['I', ['i0', '+', 'iy', 'Y −', 'ii', 'i']], ['G', ['g']], ['T', ['t']],
    ['(M/P)ᵈ', ['m0', '+', 'my', 'Y −', 'mi', 'i']], ['M', ['m']], ['Yₛ', ['a', '+', 'b', 'L^', 'e']], ['Lₛ', ['s0', '+', 's', '(W/P)']], ['W בהסכם', ['w']]];
  const SETS = [
    ['תש"ף (שיעור 6)', { c0: 21000, c: 0.68, ci: 5000, i0: 5000, iy: 0.08, ii: 35000, g: 25000, t: 25000, m0: 6500, my: 0.6, mi: 50000, m: 64800, a: 34464, b: 4096, e: 0.5, s0: 0, s: 2, w: '' }],
    ['תשפ"ב א\'', { c0: 11000, c: 0.7, ci: 100000, i0: 20000, iy: 0.05, ii: 400000, g: 10000, t: 10000, m0: 25665, my: 0.25, mi: 750000, m: 18750, a: 0, b: 1024, e: 0.5, s0: 0, s: 512, w: '' }],
    ['תשפ"ב ב\'', { c0: 2000, c: 0.58, ci: 1000, i0: 765, iy: 0.12, ii: 9000, g: 3375, t: 3000, m0: 1000, my: 0.2, mi: 20000, m: 3120, a: 10952, b: 128, e: 0.5, s0: 0, s: 64, w: '' }],
    ['תשפ"א א\'', { c0: 3000, c: 0.6, ci: 2000, i0: 1020, iy: 0.1, ii: 13000, g: 4500, t: 4000, m0: 3980, my: 0.3, mi: 10000, m: 14256, a: 0, b: 1372, e: 0.5, s0: 0, s: 4, w: '' }],
    ['תשפ"א ב\'', { c0: 2200, c: 0.7, ci: 600, i0: 360, iy: 0.1, ii: 5400, g: 1000, t: 800, m0: 1200, my: 0.3, mi: 3000, m: 5180, a: 0, b: 2000, e: 0.5, s0: 0, s: 0.125, w: '' }]];
  const nv = x => { const t = String(x == null ? '' : x).replace(/[,\s]/g, '').replace(/[−–]/g, '-'); return t === '' ? NaN : +t; };
  const z = x => { const v = nv(x); return isFinite(v) ? v : 0; };
  function eqOf(f) {
    return { C: `${z(f.c0)}+${z(f.c)}*(Y-T)-${z(f.ci)}*i`, I: `${z(f.i0)}+${z(f.iy)}*Y-${z(f.ii)}*i`, G: `${z(f.g)}`, T: `${z(f.t)}`, Md: `${z(f.m0)}+${z(f.my)}*Y-${z(f.mi)}*i`, M: `${z(f.m)}`,
      F: `${z(f.a)}+${z(f.b)}*L**${isFinite(nv(f.e)) ? nv(f.e) : 0.5}`, Ls: `${z(f.s0)}+${z(f.s)}*w`, W: isFinite(nv(f.w)) && nv(f.w) > 0 ? `${nv(f.w)}` : null };
  }
  // the changes, in the model's own units: [id, label, half-range from the starting point]
  const CHG = [['G', 'ΔG', b => 0.15 * b.YF], ['T', 'ΔT', b => 0.15 * b.YF], ['C', 'ΔC₀', b => 0.15 * b.YF], ['I', 'ΔI₀', b => 0.15 * b.YF], ['M', 'ΔM', b => 0.5 * b.E0.s.M], ['Md', 'Δ(M/P)ᵈ', b => 0.3 * b.mp],
    ['W', 'ΔW בהסכם', b => 0.3 * b.WA], ['B', 'פריון (%)', () => 30], ['A', 'תוספת קבועה ל-Yₛ', b => 0.15 * b.YF], ['S', 'היצע עבודה (%)', () => 50]];
  const PCT = { B: 1, S: 1 };
  const nice = x => { if (!(x > 0)) return 1; const p = Math.pow(10, Math.floor(Math.log10(x))), r = x / p; return (r < 1.5 ? 1 : r < 3.5 ? 2 : r < 7.5 ? 5 : 10) * p; };
  const fmt = x => Math.abs(x) >= 100 ? Math.round(x).toLocaleString('en-US') : (+x.toPrecision(4)).toString();

  /* ---------------- the page ---------------- */
  const ST = { tab: 'ex', phase: 'Q', nums: true, f: { ...SETS[0][1] }, set: 0, d: {}, th: 0 };
  function mount(host) {
    const ph = window.matchMedia && matchMedia('(max-width:700px)').matches;
    host.innerHTML = `<div class="lab">
      <div class="lab-tabs" role="tablist"><button data-t="ex" role="tab">🔢 תרגיל עם מספרים</button><button data-t="th" role="tab">💡 מצבים (תיאורטי)</button></div>
      <div class="lab-ex">
        <div class="lab-row lab-chips lab-sets">${SETS.map((x, k) => `<button data-set="${k}">${x[0]}</button>`).join('')}</div>
        <details class="lab-sld lab-eqs" open><summary>המשוואות</summary><div class="lab-eq">${FLD.map(([n, parts]) => `<div class="lab-er"><span class="n">${n} =</span>${parts.map((q, j) => j % 2 ? `<span>${q}</span>` : `<input data-f="${q}" inputmode="decimal" aria-label="${n} ${q}" placeholder="${q === 'w' ? 'ריק' : '0'}">`).join('')}</div>`).join('')}</div>
        <div class="lab-x">משבצת ריקה = 0. W בהסכם ריק = מתחילים בשיווי משקל של הטווח הארוך.</div></details>
        <div class="lab-err" id="labE" aria-live="polite"></div>
        <details class="lab-sld" open><summary>השינוי</summary><div class="lab-sl lab-chg"></div></details>
      </div>
      <div class="lab-th">${TH.map(([h, l]) => `<div class="lab-gh">${h}</div><div class="lab-row lab-chips">${l.map(x => `<button data-p="${THL.indexOf(x)}">${x[0]}</button>`).join('')}</div>`).join('')}
        <div class="lab-x lab-note" aria-live="polite"></div></div>
      <div class="lab-row"><button class="btn" data-a="reset">↺ חזרה למוצא</button><label class="lab-num" style="display:inline-flex;gap:6px;align-items:center;font-size:14px"><input type="checkbox" data-a="nums"> הצג מספרים</label></div>
      <div class="lab-ph" role="group" aria-label="שלבים"></div>
      <div class="lab-grid"></div>
      <div class="lab-res"><div class="lab-t"></div><div class="lab-c"></div></div>
    </div>`;
    const q = s => host.querySelector(s), qa = s => host.querySelectorAll(s); let raf = 0, BS = null;
    const model = () => ST.tab === 'ex' ? eqOf(ST.f) : { ...DEF, ...(VAR[(THL[ST.th] || [])[2]] || {}) };
    const changes = bs => {
      if (ST.tab === 'th') { const t = THL[ST.th]; return t ? scale(bs, { ...ZERO, ...t[1] }) : {}; }
      const d = {}; CHG.forEach(([id]) => { const v = z(ST.d[id]); if (v) d[id] = PCT[id] ? v / 100 : v; }); return d;
    };
    const chgUI = bs => { // sliders + number boxes for the change, sized to this economy
      q('.lab-chg').innerHTML = CHG.map(([id, l, r]) => { const h = r(bs), st = nice(h / 40), v = z(ST.d[id]); return `<div><label for="lc-${id}"><b>${l}</b><input class="lab-nv" data-nv="${id}" inputmode="decimal" value="${v ? fmt(v) : ''}" placeholder="0" aria-label="${l}"></label><input type="range" id="lc-${id}" data-c="${id}" min="${-Math.ceil(h / st) * st}" max="${Math.ceil(h / st) * st}" step="${st}" value="${v}"></div>`; }).join('');
    };
    const draw = (rebuildChg) => {
      cancelAnimationFrame(raf); raf = requestAnimationFrame(() => {
        q('#labE').textContent = '';
        qa('[data-t]').forEach(b => { const on = b.dataset.t === ST.tab; b.classList.toggle('on', on); b.setAttribute('aria-selected', on); });
        q('.lab-ex').hidden = ST.tab !== 'ex'; q('.lab-th').hidden = ST.tab !== 'th'; q('.lab-num').hidden = ST.tab !== 'ex';
        qa('[data-set]').forEach(b => b.classList.toggle('on', +b.dataset.set === ST.set));
        qa('[data-p]').forEach(b => b.classList.toggle('on', +b.dataset.p === ST.th));
        const t = THL[ST.th]; q('.lab-note').textContent = ST.tab === 'th' && t && t[2] ? NOTE[t[2]] : '';
        let m, R;
        try { m = build(model()); BS = base(m); R = BS.err ? BS : solve(m, changes(BS), BS); } catch (e) { R = { err: 'המספרים לא נותנים שיווי משקל. בדוק אותם.' }; }
        if (ST.tab === 'ex' && BS && !BS.err && (rebuildChg || !q('[data-c]'))) chgUI(BS);
        const grid = q('.lab-grid');
        if (R.err) { q('#labE').textContent = R.err; grid.innerHTML = q('.lab-t').innerHTML = q('.lab-c').innerHTML = q('.lab-ph').innerHTML = ''; return; }
        if (!R.ph.some(p => p[0] === ST.phase)) ST.phase = R.ph[R.ph.length - 1][0];
        q('.lab-ph').innerHTML = R.ph.map(([k, l]) => `<button data-ph="${k}" class="${k === ST.phase ? 'on' : ''}" aria-pressed="${k === ST.phase}">${l}</button>`).join('');
        const nums = ST.tab === 'ex' && ST.nums;
        grid.innerHTML = figs(R, ST.phase, nums).map(([c, t, s]) => `<div class="lab-fig ${c}"><div class="t">${t}</div>${s}</div>`).join('');
        q('.lab-t').innerHTML = table(R, nums); q('.lab-c').innerHTML = chain(R, ST.phase);
      });
    };
    const fill = () => qa('[data-f]').forEach(el => { const v = ST.f[el.dataset.f]; el.value = v === '' || v == null ? '' : String(v); });
    host.addEventListener('click', e => {
      const b = e.target.closest('button,input[type=checkbox]'); if (!b) return;
      if (b.dataset.t) { ST.tab = b.dataset.t; ST.phase = 'Q'; draw(true); }
      else if (b.dataset.set !== undefined) { ST.set = +b.dataset.set; ST.f = { ...SETS[ST.set][1] }; ST.d = {}; fill(); ST.phase = 'Q'; draw(true); }
      else if (b.dataset.p !== undefined) { ST.th = +b.dataset.p; ST.phase = 'Q'; draw(); }
      else if (b.dataset.ph) { ST.phase = b.dataset.ph; draw(); }
      else if (b.dataset.a === 'reset') { if (ST.tab === 'ex') ST.d = {}; else ST.th = -1; draw(true); }
      else if (b.dataset.a === 'nums') { ST.nums = b.checked; draw(); }
    });
    host.addEventListener('input', e => {
      const el = e.target, ds = el.dataset || {};
      if (ds.f) { ST.f[ds.f] = el.value; ST.set = -1; ST.phase = 'Q'; draw(true); }
      else if (ds.c) { ST.d[ds.c] = +el.value; const nb = q(`[data-nv="${ds.c}"]`); if (nb) nb.value = +el.value ? fmt(+el.value) : ''; ST.phase = 'Q'; draw(); }
      else if (ds.nv) { ST.d[ds.nv] = el.value; const sl = q(`[data-c="${ds.nv}"]`); if (sl) sl.value = z(el.value); ST.phase = 'Q'; draw(); }
    });
    fill(); q('[data-a="nums"]').checked = ST.nums; draw(true);
  }

  ROUTES.lab = m => { m.innerHTML = '<h1>🧪 מעבדת AD-AS</h1><div id="labHost"></div>'; mount(m.querySelector('#labHost')); };
  window.MLAB = { parse, build, base, scale, solve, fit, figs, table, chain, eqOf, DEF, VAR, THL, SETS, ZERO };

  // a link to the lab at the top of the lessons on AD, AS and the general model
  const LES = ROUTES.lesson;
  ROUTES.lesson = (m, a) => { LES(m, a); try { if (CK === 'macro' && ['4', '5', '6'].includes(String(a[0]))) { const h = m.querySelector('h1'); if (h) h.insertAdjacentHTML('afterend', '<a class="btn pri lab-link" href="#/macro/lab">🧪 כל הגרפים יחד במעבדת AD-AS</a>'); } } catch (e) {} };
})();
