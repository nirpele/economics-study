/* Macro A – graph kit, used by every macro graph.
   One rule everywhere: SOLID line = the origin (before the change), DASHED line = after the change.
   Dashed guide lines go from each point to both axes (origin, after, long run), and each can be switched on or off.
   Curve names and point names are placed so that they do not cover each other. */
(function () {
  'use strict';
  const COL = { b: 'var(--gaxis)', s: 'var(--mk-s)', q: 'var(--g4)', k: 'var(--mk-k)', m: 'var(--mk-m)', l: 'var(--mk-k)' };
  document.head.insertAdjacentHTML('beforeend', `<style>
  :root{--mk-s:#c2187a;--mk-k:#0b7f86;--mk-m:#a8530a}
  @media (prefers-color-scheme: dark){:root:not([data-theme="light"]){--mk-s:#ff7ac0;--mk-k:#4fd1d9;--mk-m:#fbb040}}
  :root[data-theme="dark"]{--mk-s:#ff7ac0;--mk-k:#4fd1d9;--mk-m:#fbb040}
  .mk-bar{border:1px solid var(--line);border-radius:12px;background:var(--bg);padding:8px 10px;margin:10px 0}
  .mk-leg{display:flex;flex-wrap:wrap;gap:4px 18px;font-size:14.5px;align-items:center}
  .mk-leg span{display:inline-flex;align-items:center;gap:7px}
  .mk-leg svg{width:44px;height:10px;flex:none}
  .mk-tg{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}
  .mk-tg button{display:inline-flex;align-items:center;gap:6px;border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:999px;padding:6px 12px;font-size:14px;min-height:38px;opacity:.55}
  .mk-tg button svg{width:34px;height:14px;flex:none}
  .mk-tg button.on{opacity:1;border-color:currentColor;font-weight:600}
  .mk-tg button.near:not(.on){opacity:1;border-color:var(--accent);box-shadow:0 0 0 2px var(--accent) inset}
  .mk-t{font-size:13.5px;color:var(--muted);margin-top:8px}
  .mk-tg{margin-top:4px}
  @media (max-width:520px){.mk-tg button{padding:5px 9px;font-size:13.5px;gap:4px}.mk-tg button svg{width:26px}}
  .mk-ch{display:flex;flex-wrap:wrap;gap:5px;padding:2px 2px 6px;direction:ltr;justify-content:center}
  .mk-ch button{display:inline-flex;align-items:center;gap:5px;min-height:36px;padding:3px 10px;border:1px solid var(--line);border-radius:999px;background:var(--bg);color:var(--muted);font:inherit;font-size:13.5px;text-decoration:line-through;opacity:.6}
  .mk-ch button.on{background:var(--panel);color:var(--ink);text-decoration:none;opacity:1;font-weight:600}
  .mk-ch button.zm{text-decoration:none;opacity:1}.mk-ch button.zm.on{border-color:var(--brand);color:var(--brand)}
  .mk-ch svg{width:20px!important;height:6px!important;flex:none;margin:0!important}.mk-ch svg.pt{width:12px!important;height:12px!important}.mk-ch button:not(.on) svg{opacity:.45}
  .mk-ch small{font-size:12px;font-weight:500}
  .mk-ch sub{font-size:.75em;line-height:0}
  .mk-zn{font-size:13.5px;color:var(--muted);margin-top:6px}
  </style>`);

  const strip = s => String(s).replace(/<[^>]+>/g, '').replace(/&[^;]+;/g, '$');
  const tw = (s, fs) => strip(s).replace(/[\u0300-\u036f]/g, '').length * fs * 0.6 + 2;
  const hit = (a, b) => a[0] < b[2] && a[2] > b[0] && a[1] < b[3] && a[3] > b[1];

  const hid = (st, k) => !!(st.hide && st.hide[st.pi] && st.hide[st.pi][k]);
  /* one stage at a time (st.stage): 'k' short run at the old P, 's' short run at the new P, 'q' long run. Curves and points of the other stages are left out */
  const STG = { k: { off: ['SRASQ1', 'LRAS1', 'LM1', 'LMQ1', 'YF1', 'Ls1'], pts: 'bmk' }, s: { off: ['SRASQ1', 'LRAS1', 'LMQ1', 'LMA1', 'YF1', 'Ls1'], pts: 'bks' }, q: { off: ['LMA1'], pts: 'bslq' } };
  const offC = (st, k) => !!(st.stage && STG[st.stage].off.includes(k)), offP = (st, k) => !!(st.stage && !STG[st.stage].pts.includes(k));
  const nice = s => String(s).replace(/<tspan[^>]*>(.*?)<\/tspan>/g, '<sub>$1</sub>');
  const newState = (o = {}) => ({ b: true, s: true, q: true, k: true, m: true, l: true, zoom: false, hide: {}, same: true, near: false, ...o });

  function kit(o, st) {
    st.items = [];
    const G = StPanel({ ...o, xn: o.xn || (st.w && st.w < 450 ? 4 : 6), w: o.w || st.w, h: o.h || st.h, pb: o.pb || (st.h ? (st.w && !st.same ? 76 : 58) : 70) });
    const [x0, xm, y0, ym] = G.box, L = G.pl, R = G.W - G.pr, T = G.pt0, Bt = G.H - G.pb;
    const inX = x => x >= x0 - 1e-9 && x <= xm + Math.abs(xm) * 1e-6, inY = y => y >= y0 - 1e-9 && y <= ym + Math.abs(ym) * 1e-6;
    const P = [], LB = [], boxes = [], samp = [], bare = [];
    const N = 260;
    const sample = (type, f, a, b) => {
      if (f === null || f === undefined) return null;
      if (type === 'path') return f;
      if (type === 'v') return isFinite(f) ? [[f, y0], [f, ym]] : null;
      if (type === 'h') return isFinite(f) ? [[x0, f], [xm, f]] : null;
      const out = [], lo = Math.max(a, type === 'fx' ? y0 : x0), hi = Math.min(b, type === 'fx' ? ym : xm);
      if (!(hi > lo)) return null;
      for (let k = 0; k <= N; k++) {
        const t = lo + (hi - lo) * k / N, v = f(t);
        const p = type === 'fx' ? [v, t] : [t, v];
        const far = type === 'fx' ? (v < x0 - (xm - x0) * 3 || v > xm + (xm - x0) * 3) : (v < y0 - (ym - y0) * 3 || v > ym + (ym - y0) * 3);
        out.push(isFinite(v) && !far ? p : null);
      }
      return out;
    };
    const px = p => [G.X(p[0]), G.Y(p[1])];
    const equal = (A, B) => {
      if (!A || !B) return A === B;
      if (A.length !== B.length) return false;
      return A.every((p, k) => { const q = B[k]; if (!p || !q) return !p === !q; const a = px(p), b = px(q); return Math.abs(a[0] - b[0]) < 0.8 && Math.abs(a[1] - b[1]) < 0.8; });
    };
    const put = (pts, q) => {
      if (!pts) return;
      const ins = [], own = []; let prev = null;
      pts.forEach(p => {
        if (!p) { prev = null; return; }
        const a = px(p);
        if (prev) { const n = Math.max(1, Math.ceil(Math.hypot(a[0] - prev[0], a[1] - prev[1]) / 7)); for (let k = 0; k <= n; k++) { const z = [prev[0] + (a[0] - prev[0]) * k / n, prev[1] + (a[1] - prev[1]) * k / n]; if (z[0] >= L && z[0] <= R + 1 && z[1] >= T - 1 && z[1] <= Bt + 1) { ins.push(z); own.push(z); } } }
        prev = a;
      });
      if (q.lab && ins.length) { const k = strip(q.id || q.lab).replace(/["'<>&]/g, '') + (q.dash ? 1 : 0); if (offC(st, k)) return; if (!st.items.some(z => z.k === k)) st.items.push({ k, t: nice(q.lab), sub: q.sub, c: stCol(q.c), dash: q.dash }); if (hid(st, k)) return; }
      G.path(pts, { c: q.c, w: q.w, dash: q.dash, tip: q.tip }); own.forEach(z => samp.push(z));
      if (q.lab && ins.length) LB.push({ ins, text: q.lab, sub: q.sub, c: q.c, at: q.at, fs: q.fs || 14, tip: q.tip }); else if (ins.length) bare.push({ ins });
    };
    const api = {
      G, st,
      /* the same curve before (fB, solid) and after (fS, dashed). When it did not move, only the solid line is drawn. */
      pair(type, fB, fS, a, b, q = {}) {
        const A = sample(type, fB, a, b), S = sample(type, fS, a, b), same = st.same || equal(A, S) || !S;
        q = { ...q, id: q.id || q.lab };
        // macro: every curve says in words what it is (before, after, short run, long run) instead of a small number
        const wd = q.lab && !q.lab0 && window.COURSE && window.COURSE.key === 'macro';
        if (same) put(A || S, { ...q, w: q.w || 2.8, sub: !wd ? '' : st.same ? q.sub : q.subN || (q.sub ? q.sub + ', לא זזה' : 'לא זזה') });
        else if (wd) {
          put(A, { ...q, w: q.w || 2.8, sub: q.sub0 || 'לפני השינוי' });
          put(S, { ...q, w: (q.w || 2.8) + 0.4, dash: 1, sub: q.sub1 || 'אחרי השינוי', tip: q.tip1 || q.tip });
        }
        else {
          put(A, { ...q, w: q.w || 2.8, lab: q.lab && (q.lab0 || q.lab + '₀') });
          put(S, { ...q, w: (q.w || 2.8) + 0.4, dash: 1, lab: q.lab && (q.lab1 || q.lab + '₁'), tip: q.tip1 || q.tip });
        }
        return api;
      },
      /* a second change (for example SRAS after the wage is updated): dashed, only if it differs from the curves in refs */
      extra(type, f, refs, a, b, q = {}) {
        if (st.same || st.noQ) return api;
        const E = sample(type, f, a, b);
        if (!E || refs.some(r => equal(E, sample(type, r, a, b)))) return api;
        put(E, { ...q, w: q.w || 2.8, dash: 1 });
        return api;
      },
      one(type, f, a, b, q = {}) { put(sample(type, f, a, b), { w: 1.4, ...q }); return api; },
      area(pts, q) { G.area(pts, q); return api; },
      seg(x1, y1, x2, y2, q) { G.line(x1, y1, x2, y2, q); return api; },
      /* k: 'b' origin, 'k' after the change while P has not moved yet ('m' a second such point, 'l' the same but after B), 's' after the change, 'q' long run */
      pt(k, x, y, lab, lx, ly, tip) { if (k === 'q' && st.noQ) return api; if (isFinite(x) && isFinite(y)) P.push({ k, x, y, lab, lx, ly, tip }); return api; },
      free(x, y, lab, q = {}) { G.pt(x, y, '', q); if (lab && inX(x) && inY(y)) { const a = [G.X(x), G.Y(y)]; api._free = (api._free || []).concat([{ a, lab, c: q.tc || q.c || 'a', tip: q.tip }]); boxes.push([a[0] - 6, a[1] - 6, a[0] + 6, a[1] + 6]); } return api; },
      note(x, y, s, q) { G.label(x, y, s, q); return api; },
      svg() {
        const all = (st.same ? P.filter(p => p.k === 'b') : P.filter(p => !offP(st, p.k))).filter(p => inX(p.x) && inY(p.y));
        all.forEach(p => { if (p.lab && !st.items.some(z => z.k === '.' + p.k)) st.items.push({ k: '.' + p.k, t: nice(p.lab), c: COL[p.k], pt: p.k }); });
        const pts = all.filter(p => !hid(st, '.' + p.k));
        st.rec = (st.rec || []).concat([{ box: G.box, pts: P.map(p => [p.x, p.y]) }]);
        const grp = [];
        pts.forEach(p => {
          if (!inX(p.x) || !inY(p.y)) return;
          const a = [G.X(p.x), G.Y(p.y)], g = grp.find(z => Math.hypot(z.a[0] - a[0], z.a[1] - a[1]) < 5);
          if (g) g.m.push(p); else grp.push({ a, m: [p] });
        });
        grp.forEach((g, i) => { boxes.push([g.a[0] - 8, g.a[1] - 8, g.a[0] + 8, g.a[1] + 8]); grp.forEach((h, j) => { if (j > i && Math.hypot(g.a[0] - h.a[0], g.a[1] - h.a[1]) < 45) st.near = true; }); });
        // dashed guide lines from each point to both axes, with the value on the axis
        const xs = [], ys = [];
        grp.forEach(g => {
          const p = g.m.find(z => st[z.k]); if (!p || hid(st, '~')) return; const c = COL[p.k];
          G.raw(`<path data-g="${p.k}" d="M${g.a[0]},${Bt}L${g.a[0]},${g.a[1]}L${L},${g.a[1]}" stroke="${c}" stroke-width="1.6" stroke-dasharray="3 4" fill="none"/>`);
          for (let d = 0; d < Bt - g.a[1]; d += 7) samp.push([g.a[0], g.a[1] + d]);
          for (let d = 0; d < g.a[0] - L; d += 7) samp.push([L + d, g.a[1]]);
          if (p.lx) xs.push({ v: g.a[0], t: p.lx, c }); if (p.ly) ys.push({ v: g.a[1], t: p.ly, c });
        });
        const pill = (x, y, w, t, c) => G.over(`<rect x="${x}" y="${y}" width="${w}" height="16" rx="5" fill="var(--panel)" stroke="${c}" stroke-width="1.3"/><text x="${x + w / 2}" y="${y + 12}" font-size="12" font-weight="700" fill="${c}" text-anchor="middle" style="stroke-width:0">${t}</text>`);
        const uniq = l => l.filter((a, i) => l.findIndex(b => b.t === a.t && Math.abs(b.v - a.v) < 3) === i);
        const rows = [], pl = [];
        uniq(xs).forEach(e => {
          const w = tw(e.t, 12) + 8, x = Math.max(4, Math.min(G.W - w - 2, e.v - w / 2)); let r = 0;
          while (rows[r] && rows[r].some(z => x < z[1] + 3 && x + w > z[0] - 3)) r++;
          (rows[r] = rows[r] || []).push([x, x + w]); if (!r) (G.hx = G.hx || []).push([x, x + w]); pl.push([x, Bt + 4 + r * 18, w, e.t, e.c]);
        });
        pl.forEach(a => pill(...a));
        const Y = uniq(ys).sort((a, b) => a.v - b.v).map(e => ({ ...e, y: e.v }));
        for (let it = 0; it < 30; it++) for (let k = 1; k < Y.length; k++) { const d = 18 - (Y[k].y - Y[k - 1].y); if (d > 0) { Y[k].y += d / 2; Y[k - 1].y -= d / 2; } }
        { const over = Y.length ? Y[Y.length - 1].y - (Bt - 6) : 0; if (over > 0) Y.forEach(e => e.y -= over); }
        G.hy = Y.map(e => e.y);
        Y.forEach(e => { const w = tw(e.t, 12) + 8; pill(Math.max(2, L - w - 3), e.y - 8, w, e.t, e.c); });
        // arrows between the points
        const seq = o.noArrow ? [] : ['b', 'm', 'k', 's', 'l', 'q'].map(k => { const g = grp.find(z => z.m.some(p => p.k === k)); return g && { a: g.a, k, g }; }).filter(Boolean);
        for (let k = 1; k < seq.length; k++) {
          const back = seq.slice(0, k - 1).some(z => z.g === seq[k].g); let a = seq[k - 1].a, b = seq[k].a; const d = Math.hypot(b[0] - a[0], b[1] - a[1]); if (d < 30) continue;
          const u = [(b[0] - a[0]) / d, (b[1] - a[1]) / d], c = COL[seq[k].k];
          if (back) { const f = [-u[1] * 7, u[0] * 7]; a = [a[0] + f[0], a[1] + f[1]]; b = [b[0] + f[0], b[1] + f[1]]; }
          const e = [b[0] - u[0] * 11, b[1] - u[1] * 11], n = [-u[1], u[0]];
          G.over(`<path d="M${a[0] + u[0] * 11},${a[1] + u[1] * 11}L${e[0] - u[0] * 6},${e[1] - u[1] * 6}" stroke="${c}" stroke-width="2.4" fill="none"/><path d="M${e[0]},${e[1]}L${e[0] - u[0] * 10 + n[0] * 5},${e[1] - u[1] * 10 + n[1] * 5}L${e[0] - u[0] * 10 - n[0] * 5},${e[1] - u[1] * 10 - n[1] * 5}Z" fill="${c}"/>`);
          for (let t = 0; t < d; t += 7) samp.push([a[0] + u[0] * t, a[1] + u[1] * t]);
        }
        // the points: the origin is full, a point after the change is hollow
        const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
        grp.forEach(g => {
          const p = g.m[0], why = st.why || {}, tip = Object.keys(why).length ? g.m.map(z => why[z.k] || z.tip).filter(Boolean).join('<hr>') : g.m.map(z => z.tip).filter(Boolean).slice(0, 1).join('');
          const c = COL[p.k], full = p.k === 'b';
          G.over(`<g class="mk-pt" data-k="${g.m.map(z => z.k).join('')}"${tip ? ` data-tip="${esc(tip)}"` : ''}><circle cx="${g.a[0]}" cy="${g.a[1]}" r="6.5" fill="${full ? c : 'var(--panel)'}" stroke="${full ? 'var(--panel)' : c}" stroke-width="${full ? 1.5 : 3}"/><circle cx="${g.a[0]}" cy="${g.a[1]}" r="15" fill="transparent"/></g>`);
        });
        // names. A curve can have a second, smaller line under its name
        const SF = 11.5;
        const place = (text, fs, cands, c, tip, own, sub) => {
          const w = Math.max(tw(text, fs), sub ? tw(sub, SF) : 0), h = fs + (sub ? SF + 2 : 0); let best = null;
          cands.forEach(([cx, cy, pen]) => {
            const bx = [cx - w / 2 - 2, cy - h / 2 - 2, cx + w / 2 + 2, cy + h / 2 + 2]; let s = pen;
            if (bx[0] < L + 2 || bx[2] > G.W - 1 || bx[1] < T - 20 || bx[3] > Bt - 2) s += 400;
            boxes.forEach(b => { if (hit(bx, b)) s += 120; });
            samp.forEach(z => { if (z[0] > bx[0] && z[0] < bx[2] && z[1] > bx[1] && z[1] < bx[3]) s += 5; });
            if (own) { const near = pts => { let m = 1e9; pts.forEach(z => { const dx = Math.max(bx[0] - z[0], 0, z[0] - bx[2]), dy = Math.max(bx[1] - z[1], 0, z[1] - bx[3]), d = dx * dx + dy * dy; if (d < m) m = d; }); return Math.sqrt(m); }; const me = near(own); LB.concat(bare).forEach(o => { if (o.ins !== own && near(o.ins) < me + 4) s += 30; }); }
            if (!best || s < best.s) best = { s, bx, cx, cy };
          });
          if (!best) return;
          boxes.push(best.bx);
          G.over(`<text x="${best.cx.toFixed(1)}" y="${(best.cy + fs * 0.35 - (sub ? (SF + 2) / 2 : 0)).toFixed(1)}" text-anchor="middle" font-size="${fs}" font-weight="700" fill="${stCol(c)}"${tip ? ` data-tip="${esc(tip)}"` : ''}>${text}</text>${sub ? `<text x="${best.cx.toFixed(1)}" y="${(best.cy + h / 2 - 2).toFixed(1)}" text-anchor="middle" direction="rtl" font-size="${SF}" font-weight="600" fill="${stCol(c)}">${sub}</text>` : ''}`);
        };
        const round = (a, w, r) => [[a[0] + r + w / 2, a[1] - 12, 0], [a[0] - r - w / 2, a[1] - 12, 1], [a[0] + r + w / 2, a[1] + 13, 1], [a[0] - r - w / 2, a[1] + 13, 1], [a[0], a[1] - 19, 2], [a[0], a[1] + 20, 2], [a[0] + r + w / 2 + 6, a[1], 2], [a[0] - r - w / 2 - 6, a[1], 2], [a[0] + r + w / 2 + 14, a[1] - 24, 4], [a[0] - r - w / 2 - 14, a[1] - 24, 4], [a[0] + r + w / 2 + 14, a[1] + 26, 4], [a[0] - r - w / 2 - 14, a[1] + 26, 4]];
        grp.forEach(g => { const t = [...new Set(g.m.map(z => z.lab).filter(Boolean))].join(' = '); if (t) place(t, 15, round(g.a, tw(t, 15), 8).map(c => { const d = z => Math.hypot(z.a[0] - c[0], (z.a[1] - c[1]) * 1.3), me = d(g); return [c[0], c[1], c[2] + (grp.some(z => z !== g && d(z) < me + 8) ? 60 : 0)]; }), COL[g.m[0].k]); });
        (api._free || []).forEach(f => place(f.lab, 13, round(f.a, tw(f.lab, 13), 7), f.c, f.tip));
        LB.forEach(l => {
          const w = Math.max(tw(l.text, l.fs), l.sub ? tw(l.sub, SF) : 0), n = l.ins.length, C = [], u = l.sub ? 7 : 0;
          const fr = l.at === 'start' ? [0.01, 0.07, 0.14, 0.99, 0.92, 0.25, 0.75, 0.5] : l.at === 'mid' ? [0.5, 0.4, 0.6, 0.3, 0.7, 0.9, 0.1] : [0.99, 0.93, 0.86, 0.01, 0.08, 0.75, 0.25, 0.5];
          fr.forEach((f, i) => { const z = l.ins[Math.min(n - 1, Math.floor(f * n))];
            [[w / 2 + 7, 0], [-w / 2 - 7, 0], [w / 2 + 5, -11 - u], [-w / 2 - 5, -11 - u], [w / 2 + 5, 12 + u], [-w / 2 - 5, 12 + u], [0, -13 - u], [0, 14 + u]].forEach((d, j) => C.push([l.sub ? Math.max(L + w / 2 + 5, Math.min(G.W - w / 2 - 4, z[0] + d[0])) : z[0] + d[0], l.sub ? Math.max(T - 12 + SF, z[1] + d[1]) : z[1] + d[1], i * 1.6 + j * 0.1 + (z[1] > Bt - 4 && l.ins[0][0] !== l.ins[n - 1][0] ? 60 : 0)])); });
          place(l.text, l.fs, C, l.c, l.tip, l.ins, l.sub);
        });
        return G.svg();
      }
    };
    return api;
  }

  /* draws a panel; with zoom on, draws it again around its points */
  function draw(st, fn) {
    st.rec = null; st.items = []; const svg = fn();
    if (!(st.zoom || hid(st, '+')) || window.__stFz) return svg;
    const r = st.rec && st.rec[0]; if (!r || !r.pts.length) return svg;
    const rng = (k, lo, hi) => { const v = r.pts.map(p => p[k]).filter(z => z >= lo - 1e-9 && z <= hi * 1.0001); if (!v.length) return [lo, hi]; const a = Math.min(...v), b = Math.max(...v), full = hi - lo, sp = Math.max((b - a) * 2.4, full * 0.22), m = (a + b) / 2; return [Math.max(lo, m - sp / 2), Math.min(hi, m + sp / 2)]; };
    window.__stFz = [...rng(0, r.box[0], r.box[1]), ...rng(1, r.box[2], r.box[3])];
    try { return fn(); } finally { window.__stFz = null; }
  }

  /* an enlarged graph: only the space grows. The lines and the points get thinner, so that they do not grow with it.
     Widths of 13 and up are the invisible touch areas */
  const thin = (svg, f = 0.55) => svg.replace(/stroke-width="([\d.]+)"/g, (m, w) => +w < 13 ? `stroke-width="${+(w * f).toFixed(2)}"` : m).replace(/ r="6\.5"/g, ' r="4.5"');
  /* the row under a graph: a button for every curve and every point, and one for the guide lines. A tap hides it, another tap brings it back.
     Every graph (st.pi) remembers its own choices in st.hide */
  const chips = (st, o = {}) => {
    const off = k => hid(st, k), it = st.items || [], pts = it.some(z => z.pt);
    const b = (k, on, h, c = '') => `<button type="button" class="${on ? 'on' : ''}${c}" data-ch="${k}" data-pi="${st.pi}" aria-pressed="${on}">${h}</button>`;
    const sw = z => z.pt ? `<svg viewBox="0 0 12 12" class="pt" aria-hidden="true"><circle cx="6" cy="6" r="4" fill="${z.pt === 'b' ? z.c : 'none'}" stroke="${z.c}" stroke-width="2"/></svg>` : `<svg viewBox="0 0 22 6" aria-hidden="true"><path d="M1 3H21" stroke="${z.c}" stroke-width="2.4"${z.dash ? ' stroke-dasharray="5 3"' : ''}/></svg>`;
    return it.length ? `<div class="mk-ch" role="group" aria-label="מה להציג בגרף">${it.map(z => b(z.k, !off(z.k), `${sw(z)}<bdi>${z.t}</bdi>${z.sub ? `<small dir="rtl">${z.sub}</small>` : ''}`)).join('')}${pts ? b('~', !off('~'), 'קווי עזר') : ''}${pts && !o.noZoom ? b('+', !!off('+'), '🔍 קרוב לנקודות', ' zm') : ''}</div>` : '';
  };
  const flip = (st, d) => { const h = st.hide[d.pi] = st.hide[d.pi] || {}; h[d.ch] = !h[d.ch]; };

  const ln = (dash, c) => `<svg viewBox="0 0 44 10" aria-hidden="true"><path d="M2 5H42" stroke="${c}" stroke-width="3.2" fill="none"${dash ? ' stroke-dasharray="8 6"' : ''} stroke-linecap="round"/></svg>`;
  const dot = (k) => `<svg viewBox="0 0 34 14" aria-hidden="true"><path d="M1 7H21" stroke="${COL[k]}" stroke-width="2" stroke-dasharray="3 4"/><circle cx="26" cy="7" r="5" fill="${k === 'b' ? COL.b : 'var(--panel)'}" stroke="${COL[k]}" stroke-width="2.4"/></svg>`;
  const bar = (o = {}) => `<div class="mk-bar"><div class="mk-leg"><span>${ln(0, 'var(--ink)')}<b>קו רציף</b> = המקור, לפני השינוי</span><span>${ln(1, 'var(--ink)')}<b>קו מקווקו</b> = אחרי השינוי</span></div>
    <div class="mk-t">קווי עזר מקווקווים עד הצירים. לחץ כדי להציג או להסתיר:</div><div class="mk-tg"><button type="button" class="on" data-mk="b" aria-pressed="true">${dot('b')}המקור</button><button type="button" class="on" data-mk="s" aria-pressed="true">${dot('s')}אחרי השינוי</button>${o.q ? `<button type="button" class="on" data-mk="q" aria-pressed="true">${dot('q')}הטווח הארוך</button>` : ''}<button type="button" data-mk="zoom" aria-pressed="false">🔍 הגדל את הנקודות</button></div><div class="mk-zn" hidden>🔍 התצוגה מוגדלת: הצירים לא מתחילים ב-0.</div></div>`;
  const sync = (host, st) => {
    host.querySelectorAll('[data-mk]').forEach(b => { const on = !!st[b.dataset.mk]; b.classList.toggle('on', on); b.setAttribute('aria-pressed', on); if (b.dataset.mk === 'zoom') b.classList.toggle('near', st.near && !on); });
    const z = host.querySelector('.mk-zn'); if (z) z.hidden = !st.zoom;
  };
  const bind = (host, st, redraw) => host.addEventListener('click', e => { const b = e.target.closest && e.target.closest('[data-mk]'); if (!b || !host.contains(b)) return; st[b.dataset.mk] = !st[b.dataset.mk]; redraw(); });

  window.MK = { kit, draw, thin, chips, flip, bar, sync, bind, newState, COL };
})();
