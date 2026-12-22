/* Macro A – dynamic graphs in every lesson: sliders for every variable of the
   lesson's own example, the curves move, a "before" ghost stays on the graph,
   an arrow model (מודל חצים) under every graph, and "predict, then check"
   exercises in the order of the material. Loaded after macro-exams.js. */
(function () {
  'use strict';
  const C = window.COURSES && window.COURSES.macro; if (!C) return;
  const Ls = id => C.lessons.find(l => l.id === id);

  /* ---------- axis legends for the new graphs ---------- */
  Object.assign(AXES.macro, {
    'y:AE': 'ההוצאה המצרפית המתוכננת (AE)', 'x:M/P': 'כמות הכסף הריאלית (M/P). עליו נמדדים גם הביקוש לכסף <span class="ltr" dir="ltr">(M/P)ᵈ</span> וגם ההיצע <span class="ltr" dir="ltr">(M/P)ˢ</span>', 'x:n': 'מספר המשיכות בחודש (n)', 'y:TC': 'העלות הכוללת בחודש (עמלות + ריבית שהפסדת)',
    'x:שנה': 'השנה', 'y:התוצר': 'רמת התוצר (מדד, שנת המוצא = 100)', 'y:תשואה %': 'התשואה השנתית במונחי המטבע של מדינה a (%)', 'x:איפה': 'איפה משקיעים'
  });

  /* ---------- styles ---------- */
  document.head.insertAdjacentHTML('beforeend', `<style>
  .dyn{position:relative;background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin:16px 0;box-shadow:var(--shadow)}
  .dyn-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;margin-bottom:6px}
  .dyn-h b{font-size:18px}
  .dyn .small{font-size:14px;color:var(--muted)}
  .dyn-intro{font-size:15px;margin:4px 0 8px}
  .dyn-bar{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
  .dyn-bar .btn{font-size:14px;padding:6px 11px}
  .dyn-bar .btn.on{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent) inset}
  .dyn-ctrls{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:2px 18px;margin:6px 0}
  .dyn details{border:1px solid var(--line);border-radius:10px;padding:4px 10px;margin:6px 0;background:var(--bg)}
  .dyn details>summary{cursor:pointer;font-weight:600;font-size:15px;padding:4px 0}
  .dyn .sts input[type=range]{direction:ltr;height:28px}
  .dyn .sts small{display:block;color:var(--muted);font-size:12.5px;line-height:1.4}
  .dyn .sts.chg label span{color:var(--accent);font-weight:700}
  .dyn-eq{background:var(--code);border-radius:10px;padding:8px 12px;margin:8px 0;font-size:15px;line-height:1.9}
  .dyn-eq div{margin:2px 0}
  .dyn-tip{position:absolute;z-index:40;max-width:260px;background:var(--ink);color:var(--panel);padding:8px 12px;border-radius:10px;font-size:14.5px;line-height:1.55;box-shadow:0 6px 20px rgba(0,0,0,.28);pointer-events:none}
  .dyn-tip b{display:block;margin-bottom:2px}
  .dyn-tiph{font-size:13px;color:var(--muted);margin:-4px 4px 4px}
  .dyn-leg{font-size:14px;line-height:1.7;margin:6px 6px 2px;color:var(--ink)}
  .dyn-leg .k{font-weight:700;font-family:"Cambria Math","Times New Roman",serif}
  .dyn-figs{display:grid;grid-template-columns:1fr;gap:12px;margin:10px 0}
  @media (min-width:1100px){.dyn-figs.two{grid-template-columns:1fr 1fr}}
  .dyn-fig{border:1px solid var(--line);border-radius:12px;padding:6px 8px;background:var(--panel)}
  .dyn-fig .ft{font-weight:600;font-size:15px;margin:2px 4px}
  .dyn-fig svg{width:100%;height:auto;max-width:620px;display:block;margin:0 auto;touch-action:pan-y}
  .dyn-cap{font-size:14px;color:var(--muted);margin:4px 2px}
  .dyn-tab{overflow-x:auto}
  .dyn-tab table{border-collapse:collapse;font-size:15px;min-width:280px}
  .dyn-tab td,.dyn-tab th{border-bottom:1px solid var(--line);padding:5px 10px;text-align:right}
  .dyn-tab td.n{direction:ltr;text-align:left;font-variant-numeric:tabular-nums}
  .dyn-tab .u{color:var(--ok);font-weight:700}.dyn-tab .d{color:var(--bad);font-weight:700}
  .dyn-chain{border:2px solid var(--idealine);background:var(--idea);border-radius:12px;padding:10px 12px;margin:10px 0}
  .dyn-chain>b{display:block;font-size:16px;margin-bottom:4px}
  .dyn-ch{margin:8px 0}
  .dyn-ch .ttl{font-weight:600;font-size:14.5px;margin-bottom:4px}
  .dyn-row{display:flex;flex-wrap:wrap;align-items:center;gap:6px 4px}
  .dyn-chip{background:var(--panel);border:1px solid var(--line);border-radius:999px;padding:3px 11px;font-size:15px;white-space:nowrap}
  .dyn-chip.first{border-color:var(--accent);font-weight:700}
  .dyn-chip .u{color:var(--ok);font-weight:800}.dyn-chip .d{color:var(--bad);font-weight:800}
  .dyn-sep{color:var(--muted);font-size:16px}
  .dyn-ch .nt{font-size:14px;color:var(--muted);margin-top:4px}
  .dyn-res{font-size:15px;margin-top:8px;padding-top:6px;border-top:1px dashed var(--idealine)}
  .dyn-res .u{color:var(--ok);font-weight:800}.dyn-res .d{color:var(--bad);font-weight:800}
  .dyn-tasks{margin-top:12px}
  .dyn-tasks>b{font-size:16px}
  .dyn-task{border:1px solid var(--line);border-radius:12px;padding:10px 12px;margin:8px 0;background:var(--bg)}
  .dyn-task .q{font-weight:600}
  .dyn-task .pv{display:inline-flex;align-items:center;gap:4px;margin:6px 12px 2px 0;font-size:15px}
  .dyn-task .pv button{min-width:40px;min-height:36px;border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:9px;font-size:16px}
  .dyn-task .pv button.on{background:var(--brand);border-color:var(--brand);color:#fff}
  .dyn-task .chk{margin-top:8px}
  .dyn-task .out{margin-top:8px}
  .dyn-task .ok{color:var(--ok);font-weight:700}.dyn-task .bad{color:var(--bad);font-weight:700}
  .dyn-note{font-size:14px;background:var(--tip);border:1px solid var(--tipline);border-radius:10px;padding:6px 10px;margin:8px 0}
  </style>`);

  /* ---------- helpers ---------- */
  const n = (v, d = 2) => stF(v, d);
  const pc = (v, d = 2) => isFinite(v) ? (+(v * 100).toFixed(d)) + '%' : '—';
  let SAME = true;
  const nm0 = () => SAME ? 'נקודת המוצא' : 'נקודת המוצא (לפני השינוי)';
  const nm1 = () => SAME ? 'שיווי המשקל (עוד לא שינית כלום)' : 'הנקודה החדשה (אחרי השינוי)';
  const tp = (name, pairs) => `<b>${name}</b>` + pairs.map(([k, v]) => `<div><bdi dir="ltr">${k} = ${v}</bdi></div>`).join('');
  const ring = (G, x, y, c) => { if (!SAME && isFinite(x) && isFinite(y)) G.raw(`<circle cx="${G.X(x).toFixed(1)}" cy="${G.Y(y).toFixed(1)}" r="11" fill="none" stroke="${stCol(c)}" stroke-width="2" stroke-dasharray="3 3"/>`); return G; };
  const NA = 'A: נקודת המוצא (לפני השינוי)', NB = 'B: אחרי השינוי, בטווח הקצר', NQ = 'Q: בטווח הארוך';
  const sg = (v, d = 2) => v < 0 ? ` - ${n(-v, d)}` : ` + ${n(v, d)}`;
  const tol = (a, b) => 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));
  const dirOf = (now, was) => !isFinite(now) || !isFinite(was) ? 0 : now > was + tol(now, was) ? 1 : now < was - tol(now, was) ? -1 : 0;
  const AR = d => d > 0 ? '↑' : d < 0 ? '↓' : '=';
  // template: {+} = same direction as the cause, {-} = opposite
  const T = (tpl, d) => tpl.replace(/\{\+\}/g, d > 0 ? '↑' : '↓').replace(/\{-\}/g, d > 0 ? '↓' : '↑').replace(/\{w\+\}/g, d > 0 ? 'עולה' : 'יורד').replace(/\{w-\}/g, d > 0 ? 'יורד' : 'עולה').replace(/\{r\+\}/g, d > 0 ? 'ימינה' : 'שמאלה').replace(/\{r-\}/g, d > 0 ? 'שמאלה' : 'ימינה');
  // keep "Y↑" together in right-to-left text: wrap word+arrow in an isolate (ltr for Latin, rtl for Hebrew)
  const colorArrows = s => s.replace(/<span class="ltr" dir="ltr">(\(M\/P\)[\u02e2\u1d48])([↑↓]?)<\/span>([↑↓]?)/g, (m, t, a, b) => (a || b) ? t + a + b : m).replace(/(\(M\/P\)[\u02e2\u1d48]|[^\s⇒(),<>]*)([↑↓])/g, (m, w, a) => `<bdi dir="${/[\u0590-\u05FF]/.test(w) ? 'rtl' : 'ltr'}">${w}<span class="${a === '↑' ? 'u' : 'd'}">${a}</span></bdi>`);
  const D = '&#36;';
  // comparisons like "K' < K" read backwards inside Hebrew text: isolate them left-to-right
  const bx = t => String(t).replace(/([A-Za-z][A-Za-z0-9'’*_+\-−·/ ]*?)\s([<>])\s([A-Za-z0-9'’.,]+)/g, (m, a, op, b) => `<bdi dir="ltr">${a} ${op === '<' ? '&lt;' : '&gt;'} ${b}</bdi>`);
  // in a chain step, "C↓ ו-I↓" breaks apart in right-to-left text: write "C↓, I↓"
  const stepFix = t => t.replace(/\sו-(?=[A-Za-zΔ(])/g, ', ').replace(/([A-Za-z$;])\s([−+-])\s(?=[A-Za-z])/g, '$1$2');
  const bisect = (f, lo, hi, it = 90) => { let a = lo, b = hi, fa = f(a); if (!isFinite(fa)) return NaN; if (fa * f(b) > 0) return NaN; for (let k = 0; k < it; k++) { const m = (a + b) / 2, fm = f(m); if (fa * fm <= 0) b = m; else { a = m; fa = fm; } } return (a + b) / 2; };
  const M = s => rich(s);

  /* closed-economy IS-LM (the course's linear model) */
  function islm(p) {
    const t = p.t || 0, X = p.X || 0, N0 = p.N0 || 0, m = p.m || 0, iy = p.iy || 0, T0 = p.T0 || 0;
    const MPE = p.c * (1 - t) + iy - m, A = p.C0 - p.c * T0 + p.I0 + p.G + X - N0, R = p.cr + p.br, mp = p.M / p.P;
    const K = 1 / (1 - MPE), Kp = 1 / ((1 - MPE) + R * p.k / p.h);
    let Y = (A - R * (p.L0 - mp) / p.h) * Kp, i = (p.L0 + p.k * Y - mp) / p.h, trap = false;
    if (i < 0) { i = 0; Y = K * A; trap = true; }
    const C = p.C0 + p.c * (Y - T0 - t * Y) - p.cr * i, I = p.I0 + iy * Y - p.br * i, N = N0 + m * Y;
    return { Y, i, mp, MPE, A, R, K, Kp, trap, C, I, N, NX: X - N, CI: C + I, Tx: T0 + t * Y, AEint: A - R * i };
  }
  const isI = (S, Y) => S.R > 0 ? (S.A - (1 - S.MPE) * Y) / S.R : NaN;
  const lmI = (p, S, Y) => Math.max(0, (p.L0 + p.k * Y - S.mp) / p.h);

  /* ---------- the widget engine ---------- */
  function mount(host, cfg) {
    const all = cfg.params.flatMap(g => g.items);
    const def = {}; all.forEach(q => def[q.id] = q.val);
    if (cfg.fixBase) cfg.fixBase(def);
    let P = { ...def }, base = { ...def }, B = cfg.compute(base), lastPreset = -1;
    const shown = q => !q.show || q.show(P);
    const ctrl = q => q.opts ? stSelect(q) : stSlider(q);
    host.className = 'dyn';
    host.innerHTML = `<div class="dyn-h"><b>🎛 ${cfg.title}</b><span class="small">הזז כל משתנה וראה איך הגרף זז. הקו המלא הוא נקודת המוצא, והקו המקווקו הוא מה שהשתנה.</span></div>
      ${cfg.intro ? `<div class="dyn-intro">${M(cfg.intro)}</div>` : ''}
      ${cfg.presets ? `<div class="small">מה קורה אם…</div><div class="dyn-bar">${cfg.presets.map((pr, k) => `<button class="btn" data-pr="${k}">${pr.t}</button>`).join('')}</div>` : ''}
      <div class="dyn-bar"><button class="btn" data-a="reset">↺ חזרה לנתוני הדוגמה</button><button class="btn" data-a="rebase">📌 המצב הנוכחי יהיה נקודת המוצא</button></div>
      ${cfg.params.map((g, k) => `<details${g.open !== false ? ' open' : ''}><summary>${g.t}</summary><div class="dyn-ctrls">${g.items.map(ctrl).join('')}</div></details>`).join('')}
      <div class="dyn-eq"></div>
      <div class="dyn-figs${cfg.panels.length > 1 ? ' two' : ''}"></div><div class="dyn-tiph">👆 נגיעה בנקודה בגרף מראה איזו נקודה זו ואת המספרים שלה.</div><div class="dyn-tip" hidden></div>
      ${cfg.cap ? `<div class="dyn-cap">${M(cfg.cap)}</div>` : ''}
      <div class="dyn-tab"></div>
      <div class="dyn-chain"></div>
      ${cfg.tasks ? `<div class="dyn-tasks"><b>✍ תרגול: נחש קודם, ואז בדוק על הגרף</b><div class="small">התרגילים לפי סדר החומר בשיעור. סמן לאן כל משתנה יזוז, ואז לחץ "בדוק".</div>${cfg.tasks.map((tk, k) => `<div class="dyn-task" data-tk="${k}"><div class="q">${k + 1}. ${M(tk.q)}</div><div>${tk.vars.map(([key, lab]) => `<span class="pv" data-k="${key}">${M(lab)}: <button data-v="1">↑</button><button data-v="0">=</button><button data-v="-1">↓</button></span>`).join('')}</div><button class="btn pri chk">בדוק על הגרף</button><div class="out"></div></div>`).join('')}</div>` : ''}`;
    const q$ = s => host.querySelector(s), q$$ = s => [...host.querySelectorAll(s)];
    const sync = () => {
      all.forEach(q => {
        const el = q$(`[data-p="${q.id}"]`); if (!el) return; const box = el.closest('.sts');
        box.style.display = shown(q) ? '' : 'none';
        if (String(el.value) !== String(P[q.id])) el.value = P[q.id];
        const o = q$(`[data-o="${q.id}"]`); if (o) o.textContent = q.fmt ? q.fmt(+P[q.id]) : n(+P[q.id], 4);
        box.classList.toggle('chg', !q.opts && Math.abs(P[q.id] - base[q.id]) > 1e-12);
      });
    };
    const chainHtml = (list) => list.map(c => {
      const steps = c.s.split('⇒').map(x => x.trim()).filter(Boolean);
      return `<div class="dyn-ch">${c.h ? `<div class="ttl">${M(bx(c.h))}</div>` : ''}<div class="dyn-row">${steps.map((x, k) => `${k ? '<span class="dyn-sep">⬅</span>' : ''}<span class="dyn-chip${k ? '' : ' first'}">${colorArrows(M(bx(stepFix(x))))}</span>`).join('')}</div>${c.n ? `<div class="nt">${M(bx(c.n))}</div>` : ''}</div>`;
    }).join('');
    const changed = () => all.filter(q => !q.opts && Math.abs(P[q.id] - base[q.id]) > 1e-12).map(q => ({ id: q.id, d: Math.sign(P[q.id] - base[q.id]) }));
    const resultLine = S => {
      const parts = (cfg.result || []).map(([lab, k, f]) => { const d = dirOf(S[k], B[k]); return `${M(lab)} ${d ? `<span class="${d > 0 ? 'u' : 'd'}">${AR(d)}</span>` : '='} (${f(B[k])} ⬅ ${f(S[k])})`; });
      return parts.length ? `<div class="dyn-res"><b>מה קרה בפועל (לפני ⬅ אחרי):</b> ${parts.join(' · ')}</div>` : '';
    };
    const draw = () => {
      sync();
      const S = cfg.compute(P);
      q$('.dyn-eq').innerHTML = M(cfg.eqs(S, P));
      SAME = !changed().length && all.every(q => !q.opts || String(P[q.id]) === String(base[q.id])); q$('.dyn-tip').hidden = true; pinned = null;
      q$('.dyn-figs').innerHTML = cfg.panels.map(pn => `<div class="dyn-fig"><div class="ft">${pn.t}</div>${pn.draw(S, B, P, base)}${pn.leg ? `<div class="dyn-leg"><b>מה כל סימן בגרף:</b>${pn.leg.map(([k, v]) => `<div><bdi dir="ltr" class="k">${k.replace(/[\u2066\u2069]/g, '')}</bdi> – ${v}</div>`).join('')}</div>` : ''}</div>`).join('');
      q$('.dyn-tab').innerHTML = cfg.table ? cfg.table(S, B) : `<table><tr><th></th><th>לפני</th><th>עכשיו</th><th></th></tr>${cfg.rows.map(([lab, k, f]) => { const d = dirOf(S[k], B[k]); return `<tr><th>${M(lab)}</th><td class="n">${f(B[k])}</td><td class="n">${f(S[k])}</td><td class="${d > 0 ? 'u' : d < 0 ? 'd' : ''}">${AR(d)}</td></tr>`; }).join('')}</table>`;
      const ch = changed(); const list = ch.length ? cfg.chain(S, B, ch, P, base) : [];
      q$('.dyn-chain').innerHTML = `<b>➜ מודל החצים</b>${ch.length ? chainHtml(list) + resultLine(S) : `<div class="small">עוד לא שינית כלום. ככה העקומות בנויות:</div>${chainHtml(cfg.idle(S))}`}${S.warn ? `<div class="dyn-note">${M(S.warn)}</div>` : ''}`;
      q$$('[data-pr]').forEach(b => b.classList.toggle('on', +b.dataset.pr === lastPreset));
      return S;
    };
    const setFrom = (from) => { P = { ...def, ...(from || {}) }; if (cfg.fixBase) cfg.fixBase(P); base = { ...P }; B = cfg.compute(base); };
    host.addEventListener('input', e => {
      const el = e.target.closest('[data-p]'); if (!el) return; const q = all.find(x => x.id === el.dataset.p);
      if (q.opts) { setFrom({ ...(q.keep ? Object.fromEntries(q.keep.map(k => [k, P[k]])) : {}), [q.id]: el.value }); lastPreset = -1; }
      else P[q.id] = +el.value;
      draw();
    });
    let pinned = null;
    const showTip = el => {
      const tip = q$('.dyn-tip'); tip.innerHTML = el.dataset.tip; tip.hidden = false;
      const r = host.getBoundingClientRect(), c = (el.querySelector('circle') || el).getBoundingClientRect();
      const w = tip.offsetWidth, h = tip.offsetHeight, x = c.left + c.width / 2 - r.left, y = c.top - r.top;
      tip.style.left = Math.max(4, Math.min(r.width - w - 4, x - w / 2)) + 'px';
      tip.style.top = (y - h - 8 >= 0 ? y - h - 8 : c.bottom - r.top + 8) + 'px';
    };
    const ptOf = e => { const t = e.target.closest && e.target.closest('.dyn-figs [data-tip]'); return t && host.contains(t) ? t : null; };
    host.addEventListener('mouseover', e => { const t = ptOf(e); if (t) showTip(t); });
    host.addEventListener('mouseout', e => { const t = ptOf(e); if (t && !pinned && !(e.relatedTarget && t.contains(e.relatedTarget))) q$('.dyn-tip').hidden = true; });
    host.addEventListener('click', e => {
      const tt = ptOf(e);
      if (tt) { pinned = tt; showTip(tt); return; }
      if (pinned || !q$('.dyn-tip').hidden) { pinned = null; q$('.dyn-tip').hidden = true; }
      const b = e.target.closest('button'); if (!b || !host.contains(b)) return;
      if (b.dataset.pr !== undefined) { const pr = cfg.presets[+b.dataset.pr]; setFrom(pr.from); Object.assign(P, typeof pr.set === 'function' ? pr.set(P) : pr.set); lastPreset = +b.dataset.pr; draw(); return; }
      if (b.dataset.a === 'reset') { setFrom(); lastPreset = -1; draw(); return; }
      if (b.dataset.a === 'rebase') { base = { ...P }; B = cfg.compute(base); lastPreset = -1; draw(); return; }
      if (b.dataset.v !== undefined) { b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); return; }
      if (b.classList.contains('chk')) {
        const box = b.closest('.dyn-task'), tk = cfg.tasks[+box.dataset.tk];
        setFrom(tk.from); Object.assign(P, tk.set); lastPreset = -1; const S = draw();
        let good = 0, tot = 0;
        const lines = tk.vars.map(([key, lab]) => {
          const d = dirOf(S[key], B[key]); const pick = box.querySelector(`.pv[data-k="${key}"] button.on`); tot++;
          const mine = pick ? +pick.dataset.v : null; if (mine === d) good++;
          return `${M(lab)}: ${AR(d)} ${mine === null ? '' : mine === d ? '<span class="ok">✓</span>' : `<span class="bad">✗ (סימנת ${AR(mine)})</span>`}`;
        });
        const ch = changed(); const chain = cfg.chain(S, B, ch, P, base);
        box.querySelector('.out').innerHTML = `<div>${lines.join(' · ')}</div>${good === tot ? '<div class="ok">כל הכבוד, צדקת בהכול.</div>' : ''}<div class="dyn-chain" style="margin-top:6px">${chainHtml(chain)}${resultLine(S)}${tk.why ? `<div class="nt small">${M(bx(tk.why))}</div>` : ''}</div><div class="small">הגרף למעלה עבר למצב של התרגיל. "חזרה לנתוני הדוגמה" מחזיר אותו.</div>`;
      }
    });
    draw();
  }
  window.MDYN = { mount, cfgs: {} };
  const CF = window.MDYN.cfgs;

  /* =====================================================================
     L1 – growth rates: cumulative growth is a product, not a sum
     ===================================================================== */
  CF.growth = {
    title: 'גרף דינמי: צמיחה מצטברת וצמיחה ממוצעת',
    intro: 'חמש שנות צמיחה (הדוגמה מהשיעור: 5%, 3%, 2%, 6%, 2%). התוצר מתחיל ב-100. שנה כל שיעור וראה למה מצרפים בכפל ולמה הממוצע הוא $(1+\\dot X^*)^{1/H} - 1$.',
    params: [{ t: 'שיעורי הצמיחה בכל שנה', items: [1, 2, 3, 4, 5].map((k, j) => ({ id: 'g' + k, label: `שנה ${k} (%)`, min: -10, max: 15, step: 0.5, val: [5, 3, 2, 6, 2][j], fmt: v => v + '%' })) }],
    compute(p) {
      const g = [1, 2, 3, 4, 5].map(k => p['g' + k] / 100); const path = [100]; g.forEach(x => path.push(path[path.length - 1] * (1 + x)));
      const cum = path[5] / 100 - 1, geo = Math.pow(1 + cum, 1 / 5) - 1, ari = g.reduce((a, b) => a + b, 0) / 5;
      return { g, path, cum, geo, ari, Y5: path[5], gap: (ari - geo) * 100 };
    },
    eqs: S => `<div>מצטבר: $(1+\\dot X_1)(1+\\dot X_2)\\cdots(1+\\dot X_5) - 1 = ${pc(S.cum, 3)}$</div><div>ממוצע נכון: $(1 + ${n(S.cum, 4)})^{1/5} - 1 = ${pc(S.geo, 3)}$ · ממוצע פשוט (טעות): $${pc(S.ari, 3)}$</div>`,
    panels: [{ t: 'התוצר לאורך 5 שנים', draw(S, B) {
      const ym = Math.max(...S.path, ...B.path) * 1.12, yn = Math.min(...S.path, ...B.path) * 0.9;
      const G = StPanel({ xmin: 0, xmax: 5.4, ymin: Math.max(0, Math.floor(yn / 10) * 10), ymax: ym, xl: 'שנה', yl: 'התוצר', xn: 5 });
      G.path(B.path.map((v, k) => [k, v]), { c: 1, w: 2.6 });
      G.fn(t => 100 * Math.pow(1 + S.geo, t), 0, 5, { c: 3, w: 2, dash: 2, lab: 'בצמיחה ממוצעת קבועה', labAt: 'mid', ldy: 18 });
      G.path(S.path.map((v, k) => [k, v]), { c: 1, dash: 1, w: 3, lab: 'בפועל' });
      S.path.forEach((v, k) => G.pt(k, v, k ? n(v, 1) : '100', { c: 1, r: 4.5, dy: -10, tip: tp(k ? 'סוף שנה ' + k : 'ההתחלה', [['התוצר', n(v, 2)]].concat(k ? [['הצמיחה בשנה', pc(v / S.path[k - 1] - 1, 2)]] : [])) }));
      return G.svg();
    } }],
    rows: [['תוצר בסוף שנה 5', 'Y5', v => n(v, 2)], ['צמיחה מצטברת', 'cum', v => pc(v, 3)], ['ממוצע נכון (גאומטרי)', 'geo', v => pc(v, 3)], ['ממוצע פשוט (לא נכון)', 'ari', v => pc(v, 3)]],
    result: [['מצטבר', 'cum', v => pc(v, 2)], ['ממוצע', 'geo', v => pc(v, 3)]],
    idle: S => [{ h: 'איך מצטברת צמיחה', s: 'כל שנה מכפילים ב-(1 + השיעור) ⇒ מכפילים את כל השנים ⇒ פחות 1 = הצמיחה המצטברת ⇒ שורש חמישי = הממוצע לשנה', n: `לכן הממוצע הפשוט (${pc(S.ari, 2)}) גבוה מעט מהנכון (${pc(S.geo, 3)}).` }],
    chain(S, B, ch) {
      return ch.map(c => ({ h: `שינית את שנה ${c.id.slice(1)}`, s: T(`צמיחה בשנה ${c.id.slice(1)}{+} ⇒ התוצר מאותה שנה והלאה{+} ⇒ הצמיחה המצטברת{+} ⇒ הממוצע לשנה{+}`, c.d), n: 'סדר השנים לא משנה את הסוף: כפל הוא חילופי. משנה רק את המסלול באמצע.' }));
    },
    tasks: [
      { q: 'מחליפים את הסדר: 2%, 6%, 2%, 3%, 5% (אותם מספרים). מה יקרה לצמיחה המצטברת ולממוצע?', set: { g1: 2, g2: 6, g3: 2, g4: 3, g5: 5 }, vars: [['cum', 'מצטבר'], ['geo', 'ממוצע']], why: 'מכפלה לא תלויה בסדר, לכן הסוף זהה.' },
      { q: 'שנה 3 עולה מ-2% ל-8%. לאן יזוזו התוצר בסוף והממוצע?', set: { g3: 8 }, vars: [['Y5', 'תוצר בסוף'], ['geo', 'ממוצע']] }
    ]
  };

  /* =====================================================================
     L2 – AE + money market + IS-LM, presentation 2 example 1
     ===================================================================== */
  const P2 = { C0: 250, c: 0.8, t: 0.2, cr: 3000, I0: 100, iy: 0.2, br: 7000, G: 300, X: 150, N0: 50, m: 0.04, L0: 1000, k: 0.4, h: 20000, M: 1560, P: 1.2 };
  const chainISLM = (S, B, ch, P) => ch.map(({ id, d }) => {
    const sz = x => `${n(Math.abs(x), 0)}`;
    switch (id) {
      case 'G': case 'X': case 'C0': case 'I0': {
        const nm = { G: 'G', X: 'X (יצוא)', C0: 'C₀', I0: 'I₀' }[id];
        const hd = `${nm} ${d > 0 ? 'עלה' : 'ירד'} ב-${sz(P[id] - (id === 'G' ? B.G0 : B['p_' + id]))}`;
        if (S.trap || Math.abs(S.Kp - S.K) < 1e-9) return { h: hd, s: T(`${nm}{+} ⇒ AE{+} ⇒ IS זזה {r+} ⇒ Y{+} ⇒ ${S.trap ? 'הריבית תקועה ב-0' : 'הביקוש לכסף לא תלוי ב-Y (k = 0)'} ⇒ i לא משתנה ⇒ אין קיזוז ⇒ Y{+} במלוא K = ${n(S.K, 2)}`, d), n: "כאן K' = K." };
        return { h: hd, s: T(`${nm}{+} ⇒ AE{+} ⇒ IS זזה {r+} ⇒ Y{+} (במכפיל K = ${n(S.K, 2)}) ⇒ ביקוש לכסף L{+} ⇒ i{+} ⇒ C{-} ו-I{-} (הקיזוז הראשון) ⇒ Y{+} רק במכפיל K' = ${n(S.Kp, 2)}`, d), n: `לכן K' < K: הריבית "בולעת" חלק מההשפעה.${id === 'G' ? (S.Kp > 1 ? " K' > 1 ⇒ C + I זזו באותו כיוון כמו G." : S.Kp < 1 ? " K' < 1 ⇒ C + I זזו בכיוון ההפוך (דחיקה חזקה)." : " K' = 1 ⇒ C + I לא השתנו.") : ''}` };
      }
      case 'N0': return { h: 'יבוא אוטונומי', s: T('N₀{+} ⇒ AE{-} ⇒ IS זזה {r-} ⇒ Y{-} ⇒ L{-} ⇒ i{-}', d) };
      case 'M': return { h: `כמות הכסף ${d > 0 ? 'עלתה' : 'ירדה'}`, s: T('M{+} ⇒ <span class="ltr" dir="ltr">(M/P)ˢ</span>{+} ⇒ עודף {היצע} כסף ⇒ i{-} ⇒ C{+} ו-I{+} ⇒ AE{+} ⇒ Y{+} ⇒ LM זזה {r+}', d).replace('{היצע}', d > 0 ? 'היצע' : 'ביקוש'), n: S.trap ? 'הריבית כבר ב-0 (מלכודת נזילות): עוד כסף לא מוריד אותה, ו-Y לא זז.' : 'מה שקובע זה <span class="ltr" dir="ltr">(M/P)ˢ</span>, לא M לבד.' };
      case 'P': return { h: `רמת המחירים ${d > 0 ? 'עלתה' : 'ירדה'} (M קבוע)`, s: T('P{+} ⇒ <span class="ltr" dir="ltr">(M/P)ˢ</span>{-} ⇒ עודף {ביקוש} כסף ⇒ i{+} ⇒ C{-} ו-I{-} ⇒ Y{-} ⇒ LM זזה {r-}', d).replace('{ביקוש}', d > 0 ? 'ביקוש' : 'היצע'), n: 'זו בדיוק השרשרת שעושה את עקומת AD יורדת (שיעור 4).' };
      case 't': return { h: 'שיעור המס', s: T('t{+} ⇒ הכנסה פנויה{-} ⇒ C{-} ⇒ MPE{-} ו-K{-} ⇒ AE פחות תלול ⇒ Y{-} ⇒ L{-} ⇒ i{-}', d) };
      case 'c': return { h: 'הנטייה השולית לצרוך', s: T('c{+} ⇒ MPE{+} ⇒ K{+} ⇒ AE תלול יותר ⇒ Y{+} ⇒ L{+} ⇒ i{+}', d) };
      case 'iy': return { h: 'הנטייה השולית להשקיע', s: T('MPI{+} ⇒ MPE{+} ⇒ K{+} ⇒ Y{+} ⇒ L{+} ⇒ i{+}', d) };
      case 'm': return { h: 'הנטייה השולית לייבא', s: T('MPM{+} ⇒ MPE{-} ⇒ K{-} ⇒ Y{-} ⇒ L{-} ⇒ i{-}', d) };
      case 'cr': case 'br': return { h: id === 'br' ? 'רגישות ההשקעה לריבית' : 'רגישות הצריכה לריבית', s: T(`רגישות לריבית{+} ⇒ באותה ריבית ${id === 'br' ? 'I' : 'C'}{-} ⇒ IS זזה {r-} ו${d > 0 ? 'שטוחה' : 'תלולה'} יותר ⇒ Y{-} ⇒ L{-} ⇒ i{-}`, d), n: 'רגישות גדולה = IS שטוחה: מדיניות מוניטרית חזקה יותר.' };
      case 'k': return { h: 'רגישות הביקוש לכסף לתוצר', s: T('k{+} ⇒ ביקוש לכסף{+} ⇒ i{+} ⇒ C{-} ו-I{-} ⇒ Y{-} ⇒ LM תלולה יותר', d), n: 'k = 0 (הביקוש לכסף לא תלוי ב-Y) ⇒ אין קיזוז ראשון ⇒ K\' = K.' };
      case 'h': return { h: 'רגישות הביקוש לכסף לריבית', s: T(`h{+} ⇒ LM ${d > 0 ? 'שטוחה' : 'תלולה'} יותר ⇒ בכל ריבית הביקוש לכסף{-} ⇒ i{-} ⇒ Y{+}`, d), n: 'h גדול מאוד ⇒ LM כמעט אופקית (מלכודת נזילות): פיסקלית חזקה, מוניטרית חלשה.' };
      case 'L0': return { h: 'ביקוש אוטונומי לכסף', s: T('L₀{+} ⇒ ביקוש לכסף{+} ⇒ i{+} ⇒ C{-} ו-I{-} ⇒ Y{-} ⇒ LM זזה {r-}', d) };
      default: return { s: id };
    }
  });
  CF.islm = {
    title: 'גרף דינמי: ההוצאה המצרפית, שוק הכסף ו-IS-LM',
    intro: 'הנתונים של מצגת 2, דוגמה 1. כל משתנה בנוסחאות הוא סליידר. G, X ו-t מזיזים את IS; M, P ו-L₀ מזיזים את LM. בהתחלה Y = 2,250 ו-i = 3%.',
    cap: 'בגרף IS-LM: הקו האנכי המנוקד הוא $Y_F = 2{,}500$. כדי להגיע אליו צריך $ΔG = 100$ או $ΔM = 240$ (סעיפים ב\' ו-ד\').',
    params: [
      { t: 'מדיניות ורמת מחירים', items: [
        { id: 'G', label: 'צריכה ציבורית G', min: 100, max: 700, step: 10, val: 300, fmt: v => n(v, 0) },
        { id: 'M', label: 'כמות הכסף M', min: 800, max: 2600, step: 20, val: 1560, fmt: v => n(v, 0) },
        { id: 'P', label: 'רמת המחירים P', min: 0.8, max: 2, step: 0.01, val: 1.2, fmt: v => v.toFixed(2) },
        { id: 't', label: 'שיעור המס t', min: 0, max: 0.4, step: 0.01, val: 0.2, fmt: v => v.toFixed(2) }] },
      { t: 'שוק המוצרים: C, I, X, N', open: false, items: [
        { id: 'C0', label: 'צריכה אוטונומית C₀', min: 0, max: 600, step: 10, val: 250, fmt: v => n(v, 0) },
        { id: 'c', label: 'נטייה שולית לצרוך c (מתוך Y_d)', min: 0.5, max: 0.9, step: 0.01, val: 0.8, fmt: v => v.toFixed(2) },
        { id: 'cr', label: 'רגישות הצריכה לריבית', min: 0, max: 8000, step: 250, val: 3000, fmt: v => n(v, 0) },
        { id: 'I0', label: 'השקעה אוטונומית I₀', min: 0, max: 400, step: 10, val: 100, fmt: v => n(v, 0) },
        { id: 'iy', label: 'נטייה שולית להשקיע MPI', min: 0, max: 0.3, step: 0.01, val: 0.2, fmt: v => v.toFixed(2) },
        { id: 'br', label: 'רגישות ההשקעה לריבית', min: 0, max: 20000, step: 250, val: 7000, fmt: v => n(v, 0), hint: 'קרוב ל-0: ההשקעה לא מגיבה לריבית ⇒ IS אנכית.' },
        { id: 'X', label: 'יצוא X', min: 0, max: 400, step: 10, val: 150, fmt: v => n(v, 0) },
        { id: 'N0', label: 'יבוא אוטונומי N₀', min: 0, max: 200, step: 5, val: 50, fmt: v => n(v, 0) },
        { id: 'm', label: 'נטייה שולית לייבא MPM', min: 0, max: 0.15, step: 0.01, val: 0.04, fmt: v => v.toFixed(2) }] },
      { t: 'שוק הכסף: הביקוש לכסף', open: false, items: [
        { id: 'L0', label: 'ביקוש אוטונומי לכסף L₀', min: 400, max: 1600, step: 20, val: 1000, fmt: v => n(v, 0) },
        { id: 'k', label: 'רגישות לתוצר k', min: 0, max: 0.8, step: 0.01, val: 0.4, fmt: v => v.toFixed(2), hint: 'k = 0: הביקוש לכסף לא תלוי ב-Y ⇒ K\' = K.' },
        { id: 'h', label: 'רגישות לריבית h', min: 2000, max: 300000, step: 1000, val: 20000, fmt: v => n(v, 0), hint: 'h גדול מאוד ⇒ LM כמעט אופקית (מלכודת נזילות).' }] }
    ],
    presets: [
      { t: 'G עולה ב-100 (סעיף ב\')', set: { G: 400 } },
      { t: 'M עולה ב-240 (סעיף ד\')', set: { M: 1800 } },
      { t: 'P יורד ל-1.04', set: { P: 1.04 } },
      { t: 'הבנק מקטין את M (i עולה)', set: { M: 1300 } },
      { t: 'מלכודת נזילות ואז G↑', from: { h: 300000 }, set: { G: 400 } },
      { t: 'הביקוש לכסף לא תלוי ב-Y, ואז G↑', from: { k: 0, L0: 1900 }, set: { G: 400 } }
    ],
    compute(p) { const S = islm(p); S.G0 = p.G; S.YF = 2500; ['X', 'C0', 'I0'].forEach(k => S['p_' + k] = p[k]); S.warn = 1 - S.MPE < 0.08 ? 'MPE קרוב ל-1: המכפיל ענק. במבחנים MPE תמיד קטן מ-1.' : S.trap ? 'הריבית ירדה עד 0: זה מצב של מלכודת נזילות.' : ''; return S; },
    eqs: (S, p) => `<div>$AE = ${n(S.A, 0)}${sg(S.MPE, 3)}Y - ${n(S.R, 0)}i$ (MPE = ${n(S.MPE, 3)}, K = ${n(S.K, 2)}, K' = ${n(S.Kp, 2)})</div><div>IS: $Y = ${n(S.K * S.A, 0)} - ${n(S.K * S.R, 0)}i$ · LM: $${n(S.mp, 1)} = ${n(p.L0, 0)}${sg(p.k, 2)}Y - ${n(p.h, 0)}i$</div><div>פתרון: $Y = ${n(S.Y, 1)}$, $i = ${pc(S.i, 3)}$</div>`,
    panels: [
      { t: 'שוק המוצרים: AE וקו 45°', draw(S, B, p) {
        const xm = Math.max(S.Y, B.Y, 2500) * 1.5; const G = StPanel({ xmax: xm, ymax: xm, xl: 'Y', yl: 'AE' });
        G.line(0, 0, xm, xm, { c: 'm', w: 1.6, dash: 2, lab: '45°' });
        G.fn(Y => B.AEint + B.MPE * Y, 0, xm, { c: 1, w: 2.6 });
        G.fn(Y => S.AEint + S.MPE * Y, 0, xm, { c: 1, dash: 1, w: 3, lab: 'AE', labAt: 'end' });
        G.pt(B.Y, B.Y, '', { c: 2, tip: tp(nm0(), [['Y', n(B.Y, 0)], ['AE', n(B.Y, 0)]]) }); G.guide(S.Y, S.Y, n(S.Y, 0), null); ring(G, S.Y, S.Y, 2).pt(S.Y, S.Y, 'E', { c: 2, tip: tp(nm1(), [['Y', n(S.Y, 0)], ['AE', n(S.Y, 0)]]) });
        return G.svg();
      } },
      { t: 'שוק הכסף', draw(S, B, p, b) {
        const xm = Math.max(S.mp, B.mp) * 1.7, ym = Math.max(0.08, S.i * 1.8, B.i * 1.8); const G = StPanel({ xmax: xm, ymax: ym, xl: 'M/P', yl: 'i', ytf: v => (v * 100).toFixed(1) + '%' });
        G.fn(m => Math.max(0, (b.L0 + b.k * B.Y - m) / b.h), 0, xm, { c: 4, w: 2.6 });
        G.fn(m => Math.max(0, (p.L0 + p.k * S.Y - m) / p.h), 0, xm, { c: 4, dash: 1, w: 3, lab: 'L', labAt: 'start', ldy: 16 });
        G.vline(B.mp, { c: 3, w: 2.6 }); G.vline(S.mp, { c: 3, dash: 1, w: 3, lab: '(M/P)ˢ' });
        G.pt(B.mp, B.i, '', { c: 2, tip: tp(nm0(), [['(M/P)ˢ', n(B.mp, 0)], ['i', pc(B.i, 2)]]) }); G.guide(S.mp, S.i, n(S.mp, 0), pc(S.i, 2)); ring(G, S.mp, S.i, 2).pt(S.mp, S.i, '', { c: 2, tip: tp(nm1(), [['(M/P)ˢ', n(S.mp, 0)], ['i', pc(S.i, 2)]]) });
        return G.svg();
      } },
      { t: 'IS-LM', draw(S, B, p, b) {
        const xm = Math.max(S.Y, B.Y, 2500) * 1.45, ym = Math.max(0.08, S.i * 1.8, B.i * 1.8); const G = StPanel({ xmax: xm, ymax: ym, xl: 'Y', yl: 'i', ytf: v => (v * 100).toFixed(1) + '%' });
        G.vline(2500, { c: 3, w: 1.5, dash: 2, lab: 'Y<tspan font-size="9">F</tspan>' });
        const isF = s => Y => isI(s, Y);
        if (B.R > 0) G.fn(isF(B), 0, xm, { c: 1, w: 2.6 }); else G.vline(B.K * B.A, { c: 1, w: 2.6 });
        G.fn(Y => lmI(b, B, Y), 0, xm, { c: 2, w: 2.6 });
        if (S.R > 0) G.fn(isF(S), 0, xm, { c: 1, dash: 1, w: 3, lab: 'IS', labAt: 'start', ldy: 16 }); else G.vline(S.K * S.A, { c: 1, dash: 1, w: 3, lab: 'IS' });
        G.fn(Y => lmI(p, S, Y), 0, xm, { c: 2, dash: 1, w: 3, lab: 'LM' });
        G.pt(B.Y, B.i, '', { c: 'a', tip: tp(nm0(), [['Y', n(B.Y, 0)], ['i', pc(B.i, 2)]]) }); G.guide(S.Y, S.i, n(S.Y, 0), pc(S.i, 2)); ring(G, S.Y, S.i, 'a').pt(S.Y, S.i, 'E', { c: 'a', tip: tp(nm1(), [['Y', n(S.Y, 0)], ['i', pc(S.i, 2)]]) }); G.arrow(B.Y, B.i, S.Y, S.i, { c: 'a' });
        return G.svg();
      } }
    ],
    rows: [['תוצר Y', 'Y', v => n(v, 1)], ['ריבית i', 'i', v => pc(v, 3)], ['כסף ריאלי <span class="ltr" dir="ltr">(M/P)ˢ</span>', 'mp', v => n(v, 1)], ['צריכה C', 'C', v => n(v, 1)], ['השקעה I', 'I', v => n(v, 1)], ['C + I', 'CI', v => n(v, 1)], ['יצוא נטו X − N', 'NX', v => n(v, 1)], ['מכפיל K', 'K', v => n(v, 2)], ["מכפיל משולב K'", 'Kp', v => n(v, 2)]],
    result: [['Y', 'Y', v => n(v, 0)], ['i', 'i', v => pc(v, 2)], ['C + I', 'CI', v => n(v, 0)]],
    idle: () => [{ h: 'למה IS יורדת', s: 'i↓ ⇒ C↑ ו-I↑ ⇒ AE↑ ⇒ Y↑' }, { h: 'למה LM עולה', s: 'Y↑ ⇒ ביקוש לכסף L↑ ⇒ i↑ (כש-<span class="ltr" dir="ltr">(M/P)ˢ</span> קבוע)' }],
    chain: chainISLM,
    tasks: [
      { q: 'G עולה מ-300 ל-400. לאן יזוזו Y, i ו-C + I?', set: { G: 400 }, vars: [['Y', 'Y'], ['i', 'i'], ['CI', 'C + I']], why: 'Y עלה ב-250 ולא ב-500: K\' = 2.5 ולא K = 5.' },
      { q: 'M עולה מ-1,560 ל-1,800. לאן יזוזו Y ו-i?', set: { M: 1800 }, vars: [['Y', 'Y'], ['i', 'i']] },
      { q: 'P עולה מ-1.2 ל-1.4, ו-M לא משתנה. לאן יזוזו <span class="ltr" dir="ltr">(M/P)ˢ</span>, i ו-Y?', set: { P: 1.4 }, vars: [['mp', '<span class="ltr" dir="ltr">(M/P)ˢ</span>'], ['i', 'i'], ['Y', 'Y']] },
      { q: 'שיעור המס t עולה מ-0.2 ל-0.25. לאן יזוזו K, Y ו-i?', set: { t: 0.25 }, vars: [['K', 'K'], ['Y', 'Y'], ['i', 'i']] },
      { q: 'מקרה מיוחד: הביקוש לכסף לא תלוי בתוצר (k = 0). G עולה ב-100. לאן יזוזו Y ו-i, ואיך K\' לעומת K?', from: { k: 0, L0: 1900 }, set: { G: 400 }, vars: [['Y', 'Y'], ['i', 'i']], why: 'אין קיזוז ראשון: הריבית לא זזה, ולכן Y עלה ב-500, במלוא K = 5 (K\' = K).' }
    ]
  };

  /* =====================================================================
     L3 – Baumol-Tobin
     ===================================================================== */
  CF.baumol = {
    title: 'גרף דינמי: באומול-טובין',
    intro: 'הנתונים של דוגמה א\' בשיעור: Y = 7,200, עמלה b = 2, ריבית חודשית 0.5%. הגרף השמאלי מראה כמה כסף יש לך בכל יום, והימני את העלות הכוללת TC לכל מספר משיכות.',
    params: [{ t: 'הנתונים', items: [
      { id: 'Y', label: 'הכנסה חודשית Y', min: 1200, max: 30000, step: 300, val: 7200, fmt: v => n(v, 0) },
      { id: 'i', label: 'ריבית חודשית i (%)', min: 0.1, max: 3, step: 0.05, val: 0.5, fmt: v => v.toFixed(2) + '%' },
      { id: 'b', label: 'עמלת משיכה b', min: 0.5, max: 20, step: 0.5, val: 2, fmt: v => n(v, 1) },
      { id: 'd', label: 'כמה כסף יש בסוף יום…', min: 1, max: 30, step: 1, val: 16, fmt: v => 'יום ' + v }] }],
    presets: [{ t: 'הריבית עולה ל-1%', set: { i: 1 } }, { t: 'ההכנסה פי 4', set: { Y: 28800 } }, { t: 'העמלה עולה ל-6', set: { b: 6 } }, { t: 'דוגמה ב\' (n* = 2.5)', from: { b: 3, Y: 7500, d: 21 }, set: {} }, { t: 'תשע"ז ב\' (n* = 4.5)', from: { Y: 20250, i: 1, b: 5, d: 15 }, set: {} }],
    compute(p) {
      const i = p.i / 100, TC = k => p.b * k + i * p.Y / (2 * k), ns = Math.sqrt(p.Y * i / (2 * p.b));
      const lo = Math.max(1, Math.floor(ns)), hi = Math.max(1, Math.ceil(ns)); const best = TC(hi) < TC(lo) - 1e-12 ? hi : lo;
      const per = p.Y / best, gapD = 30 / best, daily = p.Y / 30;
      const s = Math.floor((p.d - 1) / gapD + 1e-9) * gapD + 1; const left = per - daily * (p.d - s + 1);
      return { ns, best, per, Mbar: per / 2, gapD, daily, left, TCb: TC(best), TC, Yv: p.Y, iv: i, bv: p.b, lo, hi, TClo: TC(lo), TChi: TC(hi) };
    },
    eqs: S => `<div>$n^* = \\sqrt{\\frac{Y·i}{2b}} = \\sqrt{\\frac{${n(S.Yv, 0)}·${n(S.iv, 4)}}{2·${n(S.bv, 2)}}} = ${n(S.ns, 3)}$${Math.abs(S.ns - Math.round(S.ns)) > 1e-9 ? ` ⇒ לא שלם: $TC(${S.lo}) = ${n(S.TClo, 3)}$, $TC(${S.hi}) = ${n(S.TChi, 3)}$ ⇒ בוחרים <b>n = ${S.best}</b>` : ` ⇒ <b>n = ${S.best}</b>`}</div><div>$\\bar M = \\frac{Y}{2n} = ${n(S.Mbar, 1)}$ · משיכה של ${n(S.per, 1)} כל ${n(S.gapD, 2)} ימים · מוציא ${n(S.daily, 1)} ביום</div>`,
    panels: [
      { t: 'הכסף שבידך במשך החודש', draw(S, B, p) {
        const ym = Math.max(S.per, B.per) * 1.18; const G = StPanel({ xmax: 31, ymax: ym, xl: 'ימים', yl: 'M', xn: 6 });
        const saw = s => { const a = []; for (let k = 0; k < s.best; k++) { const x0 = k * s.gapD; a.push([x0, s.per], [x0 + s.gapD, 0]); if (k < s.best - 1) a.push(null); } return a; };
        const vert = s => { const a = []; for (let k = 1; k < s.best; k++) a.push([k * s.gapD, 0], [k * s.gapD, s.per], null); return a; };
        G.path(saw(B), { c: 1, w: 2.6 }); G.path(vert(B), { c: 1, w: 1.5 });
        G.path(saw(S), { c: 1, dash: 1, w: 3 }); G.path(vert(S), { c: 1, dash: 1, w: 1.5 });
        G.hline(S.Mbar, { c: 2, w: 2, dash: 2, lab: 'ממוצע ' + n(S.Mbar, 0), labAt: 'end', ldx: -110, ldy: -8 });
        G.pt(p.d, Math.max(0, S.left), n(S.left, 0), { c: 4, r: 5, tip: tp('יום ' + n(p.d, 0) + ' בחודש', [['הכסף שבידך', n(S.left, 1)]]) });
        return G.svg();
      } },
      { t: 'העלות הכוללת TC לפי מספר המשיכות', draw(S, B) {
        const nm = Math.max(8, Math.ceil(Math.max(S.ns, B.ns) * 2.2)); const ym = Math.max(S.TC(1), S.TC(nm), B.TC(1)) * 1.1;
        const G = StPanel({ xmax: nm, ymax: ym, xl: 'n', yl: 'TC' });
        G.fn(B.TC, 0.4, nm, { c: 1, w: 2.6 }); G.fn(S.TC, 0.4, nm, { c: 1, dash: 1, w: 3, lab: 'TC', labAt: 'end' });
        G.fn(k => S.bv * k, 0, nm, { c: 3, w: 1.6, dash: 2, lab: 'עמלות', labAt: 'end', ldy: 14 }); G.fn(k => S.iv * S.Yv / (2 * k), 0.4, nm, { c: 4, w: 1.6, dash: 2, lab: 'ריבית שהפסדת', labAt: 'end', ldy: -4 });
        for (let k = 1; k <= nm; k++) G.pt(k, S.TC(k), '', { c: k === S.best ? 2 : 'm', r: k === S.best ? 6 : 3, tip: tp(k + ' משיכות בחודש' + (k === S.best ? ' (הכי זול)' : ''), [['TC', n(S.TC(k), 3)], ['b·n', n(S.bv * k, 3)], ['Y·i/2n', n(S.iv * S.Yv / (2 * k), 3)]]) });
        G.vline(S.ns, { c: 'm', w: 1.2, dash: 2 }); G.label(S.ns, ym * 0.95, 'n* = ' + n(S.ns, 2), { c: 'm', fs: 12, dx: 4 }); G.label(S.best, S.TC(S.best), 'n = ' + S.best, { c: 2, dy: 22, anchor: 'middle' });
        return G.svg();
      } }
    ],
    rows: [['n* (רציף)', 'ns', v => n(v, 3)], ['n שלם שבוחרים', 'best', v => n(v, 0)], ['כל משיכה', 'per', v => n(v, 1)], ['כסף ממוצע M̄ (הביקוש לכסף)', 'Mbar', v => n(v, 1)], ['העלות TC', 'TCb', v => n(v, 3)], ['כסף בסוף היום שבחרת', 'left', v => n(v, 1)]],
    result: [['n', 'best', v => n(v, 0)], ['M̄', 'Mbar', v => n(v, 0)]],
    idle: () => [{ h: 'הפשרה שהמודל פותר', s: 'יותר משיכות ⇒ יותר עמלות (b·n) ⇒ אבל פחות כסף בכיס ⇒ פחות ריבית שהפסדת (i·M̄) ⇒ n* = המינימום של TC' }],
    chain(S, B, ch) {
      return ch.map(({ id, d }) => ({
        i: { h: 'הריבית', s: T('i{+} ⇒ העלות של החזקת כסף{+} ⇒ n*{+} ⇒ M̄{-} ⇒ הביקוש לכסף{-}', d), n: 'זו הסיבה שהביקוש לכסף יורד בריבית (והביקוש לכסף L יורד ב-i בשיעור 2).' },
        Y: { h: 'ההכנסה', s: T('Y{+} ⇒ n*{+} (בשורש) ⇒ M̄{+} (בשורש) ⇒ הביקוש לכסף{+}', d), n: 'Y פי 4 ⇒ M̄ רק פי 2 ("יתרון לגודל").' },
        b: { h: 'העמלה', s: T('b{+} ⇒ כל משיכה יקרה יותר ⇒ n*{-} ⇒ M̄{+}', d) },
        d: { h: 'היום שבודקים', s: 'בתוך כל תקופה הכסף יורד ב-Y/30 ביום ⇒ ביום משיכה הוא קופץ חזרה למעלה' }
      }[id]));
    },
    tasks: [
      { q: 'הריבית עולה מ-0.5% ל-1%. לאן יזוזו n ו-M̄?', set: { i: 1 }, vars: [['best', 'n'], ['Mbar', 'M̄']] },
      { q: 'ההכנסה עולה פי 4 (ל-28,800). לאן יזוזו n ו-M̄?', set: { Y: 28800 }, vars: [['best', 'n'], ['Mbar', 'M̄']], why: 'n* פי 2 (מ-3 ל-6), ולכן M̄ = Y/2n עולה רק פי 2.' },
      { q: 'העמלה עולה מ-2 ל-4.5. לאן יזוזו n ו-M̄?', set: { b: 4.5 }, vars: [['best', 'n'], ['Mbar', 'M̄']] },
      { q: 'הריבית עולה רק מ-0.5% ל-0.6%. מה יקרה ל-n השלם?', set: { i: 0.6 }, vars: [['best', 'n'], ['ns', 'n* הרציף']], why: 'n* הרציף עלה, אבל השלם הקרוב עדיין 3. בגלל זה תמיד בודקים את TC של השלמים.' }
    ]
  };

  /* =====================================================================
     L4 – AD from IS-LM, presentation 4 example 1
     ===================================================================== */
  const P4 = { C0: 500, c: 0.65, T0: 400, t: 0, cr: 1000, I0: 300, iy: 0.1, br: 9000, G: 600, X: 0, N0: 0, m: 0, L0: 800, k: 0.2, h: 12000, M: 7000, P: 5 };
  const adY = (p, Pv) => islm({ ...p, P: Pv }).Y;
  CF.ad = {
    title: 'גרף דינמי: מ-IS-LM לעקומת AD',
    intro: 'הנתונים של מצגת 4, דוגמה 1: $Y = 1136 + 14000/P$. הסליידר של P מזיז אותך <b>על</b> העקומה. G, T ו-M מזיזים <b>את</b> העקומה. (בנתונים האלה הריבית חיובית רק כש-P גדול מ-4.1, לכן מתחילים ב-P = 5.)',
    params: [
      { t: 'רמת המחירים ומדיניות', items: [
        { id: 'P', label: 'רמת המחירים P (תזוזה על AD)', min: 3, max: 10, step: 0.05, val: 5, fmt: v => v.toFixed(2) },
        { id: 'G', label: 'צריכה ציבורית G', min: 300, max: 1000, step: 10, val: 600, fmt: v => n(v, 0) },
        { id: 'T0', label: 'מסים T', min: 0, max: 800, step: 10, val: 400, fmt: v => n(v, 0) },
        { id: 'M', label: 'כמות הכסף M', min: 4000, max: 12000, step: 100, val: 7000, fmt: v => n(v, 0) }] },
      { t: 'רגישויות (שיפועים)', open: false, items: [
        { id: 'c', label: 'נטייה שולית לצרוך c', min: 0.4, max: 0.8, step: 0.01, val: 0.65, fmt: v => v.toFixed(2) },
        { id: 'br', label: 'רגישות ההשקעה לריבית', min: 0, max: 20000, step: 250, val: 9000, fmt: v => n(v, 0) },
        { id: 'k', label: 'רגישות הביקוש לכסף לתוצר k', min: 0, max: 0.5, step: 0.01, val: 0.2, fmt: v => v.toFixed(2) },
        { id: 'h', label: 'רגישות הביקוש לכסף לריבית h', min: 2000, max: 200000, step: 1000, val: 12000, fmt: v => n(v, 0) }] }
    ],
    presets: [{ t: 'P יורד ל-4.5 (על העקומה)', set: { P: 4.5 } }, { t: 'G עולה ב-200', set: { G: 800 } }, { t: 'M עולה ב-20%', set: { M: 8400 } }, { t: 'מסים עולים ב-200', set: { T0: 600 } }, { t: 'מלכודת נזילות', set: { P: 3.6 } }],
    compute(p) {
      const q = { ...P4, ...p }; const S = islm(q);
      S.adA = q; S.KpG = S.Kp; S.warn = S.trap ? 'בנקודה הזו הריבית ירדה ל-0 (מלכודת נזילות): ירידה נוספת ב-P לא מגדילה את Y, ולכן AD אנכית כאן.' : '';
      return S;
    },
    eqs: (S, p) => { const q = S.adA; const MPE = S.MPE, A = S.A, R = S.R; const a = (A - R * q.L0 / q.h) * S.Kp, bco = R * q.M / q.h * S.Kp;
      return `<div>IS: $${n(R, 0)}i = ${n(A, 0)} - ${n(1 - MPE, 2)}Y$ · LM: $${n(q.h, 0)}i = ${n(q.L0, 0)}${sg(q.k, 2)}Y - ${n(q.M, 0)}/P$</div><div>AD: $Y = ${n(a, 1)}${sg(bco, 1)}/P$ · בנקודה הנוכחית: $P = ${n(p.P, 2)}$, $Y = ${n(S.Y, 1)}$, $i = ${pc(S.i, 2)}$ · $K' = ${n(S.Kp, 3)}$</div>`; },
    panels: [
      { t: 'IS-LM ברמת המחירים הנוכחית', draw(S, B) {
        const xm = Math.max(S.Y, B.Y) * 1.6, ym = Math.max(0.05, S.i * 2, B.i * 2); const G = StPanel({ xmax: xm, ymax: ym, xl: 'Y', yl: 'i', ytf: v => (v * 100).toFixed(1) + '%' });
        G.fn(Y => isI(B, Y), 0, xm, { c: 1, w: 2.6 }); G.fn(Y => lmI(B.adA, B, Y), 0, xm, { c: 2, w: 2.6 });
        if (S.R > 0) G.fn(Y => isI(S, Y), 0, xm, { c: 1, dash: 1, w: 3, lab: 'IS', labAt: 'start', ldy: 16 }); else G.vline(S.K * S.A, { c: 1, dash: 1, w: 3, lab: 'IS' });
        G.fn(Y => lmI(S.adA, S, Y), 0, xm, { c: 2, dash: 1, w: 3, lab: 'LM(P)' });
        G.pt(B.Y, B.i, '', { c: 'a', tip: tp(nm0(), [['Y', n(B.Y, 0)], ['i', pc(B.i, 2)]]) }); G.guide(S.Y, S.i, n(S.Y, 0), pc(S.i, 2)); ring(G, S.Y, S.i, 'a').pt(S.Y, S.i, 'E', { c: 'a', tip: tp(nm1(), [['Y', n(S.Y, 0)], ['i', pc(S.i, 2)]]) }); G.arrow(B.Y, B.i, S.Y, S.i, { c: 'a' });
        return G.svg();
      } },
      { t: 'עקומת הביקוש המצרפי AD', draw(S, B, p) {
        const pm = Math.max(10, p.P * 1.3), xm = Math.max(S.Y, B.Y, adY(S.adA, 3)) * 1.25; const G = StPanel({ xmax: xm, ymax: pm, xl: 'Y', yl: 'P', ytf: v => v.toFixed(1) });
        G.fx(Pv => adY(B.adA, Pv), 0.5, pm, { c: 1, w: 2.6 });
        G.fx(Pv => adY(S.adA, Pv), 0.5, pm, { c: 1, dash: 1, w: 3, lab: 'AD', labAt: 'start', ldx: 8 });
        G.pt(B.Y, B.adA.P, '', { c: 2, tip: tp(nm0(), [['Y', n(B.Y, 0)], ['P', n(B.adA.P, 3)]]) }); G.guide(S.Y, p.P, n(S.Y, 0), n(p.P, 2)); ring(G, S.Y, p.P, 2).pt(S.Y, p.P, 'E', { c: 2, tip: tp(nm1(), [['Y', n(S.Y, 0)], ['P', n(p.P, 3)]]) }); G.arrow(B.Y, B.adA.P, S.Y, p.P, { c: 'a' });
        return G.svg();
      } }
    ],
    rows: [['תוצר Y', 'Y', v => n(v, 1)], ['ריבית i', 'i', v => pc(v, 3)], ['כסף ריאלי <span class="ltr" dir="ltr">(M/P)ˢ</span>', 'mp', v => n(v, 1)], ['C + I', 'CI', v => n(v, 1)], ["מכפיל משולב K'", 'Kp', v => n(v, 3)]],
    result: [['Y', 'Y', v => n(v, 0)], ['i', 'i', v => pc(v, 2)]],
    idle: () => [{ h: 'למה AD יורדת (לדעת בעל פה)', s: 'P↓ ⇒ <span class="ltr" dir="ltr">(M/P)ˢ↑</span> ⇒ i↓ ⇒ C↑ + I↑ ⇒ Y↑', n: 'זה עובר רק דרך שוק הכסף. לכן כשהריבית לא יכולה לרדת (מלכודת נזילות) AD אנכית.' }],
    chain(S, B, ch, P) {
      return ch.map(({ id, d }) => ({
        P: { h: 'תזוזה <b>על</b> העקומה', s: T('P{+} ⇒ <span class="ltr" dir="ltr">(M/P)ˢ</span>{-} ⇒ LM זזה {r-} ⇒ i{+} ⇒ C{-} + I{-} ⇒ Y{-}', d) },
        G: { h: 'תזוזה <b>של</b> העקומה: מדיניות פיסקלית', s: T(`G{+} ⇒ AE{+} ⇒ IS זזה {r+} ⇒ Y{+} ⇒ L{+} ⇒ i{+} ⇒ בכל P: ΔY = K'·ΔG ⇒ AD זזה {r+}`, d), n: `כאן K' = ${n(S.Kp, 3)} ⇒ ΔY = ${n(S.Kp * (P.G - 600), 1)} בכל רמת מחירים. ΔC + ΔI = (K' − 1)·ΔG.` },
        T0: { h: 'מסים', s: T('T{+} ⇒ הכנסה פנויה{-} ⇒ C{-} ⇒ IS זזה {r-} ⇒ Y{-} ⇒ AD זזה {r-}', d) },
        M: { h: 'תזוזה של העקומה: מדיניות מוניטרית', s: T('M{+} ⇒ בכל P: <span class="ltr" dir="ltr">(M/P)ˢ</span>{+} ⇒ LM זזה {r+} ⇒ i{-} ⇒ C{+} + I{+} ⇒ Y{+} ⇒ AD זזה {r+}', d), n: 'בגובה: P צריך להשתנות באותו אחוז כמו M כדי ש-<span class="ltr" dir="ltr">(M/P)ˢ</span> יחזור, ולכן במבט אנכי הריבית לא משתנה.' },
        c: { h: 'הנטייה השולית לצרוך', s: T('c{+} ⇒ MPE{+} ⇒ K{+} ⇒ Y{+} ⇒ AD זזה {r+}', d) },
        br: { h: 'רגישות ההשקעה לריבית', s: d > 0 ? 'רגישות↑ ⇒ IS שטוחה יותר ⇒ כל שינוי ב-i מזיז יותר את Y ⇒ AD שטוחה יותר' : 'רגישות↓ ⇒ IS תלולה יותר ⇒ שינוי ב-i מזיז פחות את Y ⇒ AD תלולה יותר' },
        k: { h: 'רגישות הביקוש לכסף לתוצר', s: T('k{+} ⇒ LM תלולה יותר ⇒ i{+} ⇒ Y{-}', d) },
        h: { h: 'רגישות הביקוש לכסף לריבית', s: T(`h{+} ⇒ LM ${d > 0 ? 'שטוחה' : 'תלולה'} יותר ⇒ שינוי ב-<span class="ltr" dir="ltr">(M/P)ˢ</span> כמעט לא ${d > 0 ? 'מזיז' : 'מזיז, להפך: מזיז יותר'} את i ⇒ AD ${d > 0 ? 'תלולה' : 'שטוחה'} יותר`, d), n: 'h ענק = מלכודת נזילות ⇒ AD אנכית.' }
      }[id] || { s: id }));
    },
    tasks: [
      { q: 'P יורד מ-5 ל-4.5. לאן יזוזו <span class="ltr" dir="ltr">(M/P)ˢ</span>, i ו-Y?', set: { P: 4.5 }, vars: [['mp', '<span class="ltr" dir="ltr">(M/P)ˢ</span>'], ['i', 'i'], ['Y', 'Y']] },
      { q: 'G עולה ב-200 (P נשאר 5). לאן יזוזו Y ו-i?', set: { G: 800 }, vars: [['Y', 'Y'], ['i', 'i']], why: 'AD זזה ימינה ב-K\'·ΔG בכל P.' },
      { q: 'M עולה ב-20% (P נשאר 5). לאן יזוזו i ו-Y?', set: { M: 8400 }, vars: [['i', 'i'], ['Y', 'Y']] },
      { q: 'המסים עולים ב-200. לאן יזוזו Y ו-i?', set: { T0: 600 }, vars: [['Y', 'Y'], ['i', 'i']] }
    ]
  };

  /* =====================================================================
     L5 – labor market & AS, presentation 5 example 1
     ===================================================================== */
  const lab5 = p => { // Ls = a + s·w ; Y = A L − 2 L² (B=2) ; MPL = A − 4L = w
    const Bq = 2, ld = w => Math.max(0, (p.A - w) / (2 * Bq)), ls = w => p.a + p.s * w, prod = L => p.A * L - Bq * L * L;
    const ws = (p.A - 2 * Bq * p.a) / (1 + 2 * Bq * p.s), Ls = ls(ws), YF = prod(Ls);
    const w = p.W / p.P, L = ld(w), Y = prod(L), U = Math.max(0, ls(w) - L);
    const sras = Pv => prod(ld(p.W / Pv));
    return { ws, Ls, YF, w, L, Y, U, Lsup: ls(w), ld, ls, sras, W: p.W, Pv: p.P, A: p.A, Wlr: ws * p.P };
  };
  CF.labor = {
    title: 'גרף דינמי: שוק העבודה וההיצע המצרפי',
    intro: 'הנתונים של מצגת 5: $L_s = 50 + 0.125(W/P)$, $Y = 500L - 2L^2$ ⇒ $MPL = 500 - 4L$. השכר הנומינלי W נקבע בהסכם (360 = 200·1.8), והתעסוקה נקבעת לפי הביקוש לעבודה.',
    params: [
      { t: 'מחירים ושכר', items: [
        { id: 'P', label: 'רמת המחירים בפועל P', min: 0.8, max: 3, step: 0.05, val: 1.8, fmt: v => v.toFixed(2) },
        { id: 'W', label: 'השכר הנומינלי בהסכם W', min: 150, max: 600, step: 5, val: 360, fmt: v => n(v, 0) }] },
      { t: 'הפריון והיצע העבודה', items: [
        { id: 'A', label: 'פריון: Y = A·L − 2L² (A)', min: 400, max: 600, step: 5, val: 500, fmt: v => n(v, 0) },
        { id: 'a', label: 'היצע עבודה אוטונומי (50 בדוגמה)', min: 20, max: 80, step: 1, val: 50, fmt: v => n(v, 0) },
        { id: 's', label: 'רגישות היצע העבודה לשכר', min: 0.05, max: 0.3, step: 0.005, val: 0.125, fmt: v => v.toFixed(3) }] }
    ],
    presets: [
      { t: 'P עולה ל-2 (נקודה D)', set: { P: 2 } }, { t: 'P עולה ל-2.5 (נקודה C)', set: { P: 2.5 } }, { t: 'P יורד ל-0.9 (נקודה B)', set: { P: 0.9 } },
      { t: 'השכר עולה ל-400', set: { W: 400 } }, { t: 'עלייה בפריון', set: { A: 540 } }, { t: 'הגירה: היצע עבודה גדל', set: { a: 65 } },
      { t: 'טווח ארוך: ההסכם מתעדכן ל-P = 2.5', from: { P: 2.5 }, set: { W: 500 } }
    ],
    compute(p) { const S = lab5(p); S.warn = S.U > 1e-6 ? `השכר הריאלי גבוה מזה של שיווי המשקל ⇒ ${n(S.U, 1)} מובטלים (רוצים לעבוד ולא מועסקים).` : S.Lsup < S.L - 1e-6 ? 'השכר הריאלי נמוך מזה של שיווי המשקל: לפי מודל ההסכמים, התעסוקה נקבעת לפי הביקוש, ולהיצע אין תפקיד עד ההסכם הבא.' : ''; return S; },
    eqs: (S, p) => `<div>$MPL = ${n(p.A, 0)} - 4L = W/P$ ⇒ $L_d = ${n(p.A / 4, 2)} - 0.25(W/P)$ · $L_s = ${n(p.a, 1)} + ${n(p.s, 3)}(W/P)$</div><div>שיווי משקל: $(W/P)^* = ${n(S.ws, 2)}$, $L^* = ${n(S.Ls, 2)}$, $Y_F = ${n(S.YF, 0)}$ · עכשיו: $W/P = ${n(p.W, 0)}/${n(p.P, 2)} = ${n(S.w, 2)}$ ⇒ $L = ${n(S.L, 2)}$, $Y = ${n(S.Y, 0)}$</div>`,
    panels: [
      { t: 'שוק העבודה', draw(S, B) {
        const wm = Math.max(520, S.w * 1.15, B.w * 1.15), lm = 140; const G = StPanel({ xmax: lm, ymax: wm, xl: 'L', yl: 'W/P' });
        G.fx(B.ld, 0, wm, { c: 1, w: 2.6 }); G.fx(B.ls, 0, wm, { c: 2, w: 2.6 });
        G.fx(S.ld, 0, wm, { c: 1, dash: 1, w: 3, lab: 'L<tspan font-size="9">d</tspan>', labAt: 'start', ldy: 16 }); G.fx(S.ls, 0, wm, { c: 2, dash: 1, w: 3, lab: 'L<tspan font-size="9">s</tspan>' });
        G.hline(S.w, { c: 'r', w: 1.6, dash: 2 }); G.label(2, S.w, 'W/P', { c: 'r', fs: 12, dy: -6 });
        if (S.U > 1e-6) G.line(S.L, S.w, S.Lsup, S.w, { c: 'r', w: 6 });
        G.pt(S.Ls, S.ws, 'E*', { c: 3, tip: tp('E*: שיווי משקל בשוק העבודה (תעסוקה מלאה)', [['L', n(S.Ls, 2)], ['W/P', n(S.ws, 1)]]) }); G.pt(B.L, B.w, '', { c: 'a', tip: tp(nm0(), [['L', n(B.L, 2)], ['W/P', n(B.w, 1)]]) }); G.guide(S.L, S.w, n(S.L, 1), n(S.w, 0)); ring(G, S.L, S.w, 'a').pt(S.L, S.w, '', { c: 'a', tip: tp(nm1(), [['L', n(S.L, 2)], ['W/P', n(S.w, 1)]].concat(S.U > 1e-6 ? [['אבטלה', n(S.U, 2)]] : [])) });
        return G.svg();
      } },
      { t: 'ההיצע המצרפי: SRAS ו-LRAS', draw(S, B) {
        const pm = 3.2, xm = 36000; const G = StPanel({ xmin: 10000, xmax: xm, ymax: pm, xl: 'Y', yl: 'P', ytf: v => v.toFixed(1) });
        G.vline(B.YF, { c: 3, w: 2.6 }); G.vline(S.YF, { c: 3, dash: 1, w: 2.6, lab: 'LRAS' });
        G.fx(B.sras, 0.3, pm, { c: 2, w: 2.6 }); G.fx(S.sras, 0.3, pm, { c: 2, dash: 1, w: 3, lab: `SRAS (W=${n(S.W, 0)})`, labAt: 'mid', ldx: 8 });
        G.pt(B.Y, B.Pv, '', { c: 'a', tip: tp(nm0(), [['Y', n(B.Y, 0)], ['P', n(B.Pv, 3)]]) }); G.guide(S.Y, S.Pv, n(S.Y, 0), n(S.Pv, 2)); ring(G, S.Y, S.Pv, 'a').pt(S.Y, S.Pv, '', { c: 'a', tip: tp(nm1(), [['Y', n(S.Y, 0)], ['P', n(S.Pv, 3)]]) }); G.arrow(B.Y, B.Pv, S.Y, S.Pv, { c: 'a' });
        return G.svg();
      } }
    ],
    rows: [['שכר ריאלי W/P', 'w', v => n(v, 2)], ['תעסוקה L', 'L', v => n(v, 2)], ['תוצר Y', 'Y', v => n(v, 0)], ['מובטלים', 'U', v => n(v, 2)], ['(W/P)* של שיווי המשקל', 'ws', v => n(v, 2)], ['Y_F (LRAS)', 'YF', v => n(v, 0)]],
    result: [['W/P בפועל', 'w', v => n(v, 1)], ['L', 'L', v => n(v, 1)], ['Y', 'Y', v => n(v, 0)], ['(W/P)*', 'ws', v => n(v, 1)], ['Y_F', 'YF', v => n(v, 0)]],
    idle: () => [{ h: 'למה SRAS עולה (W קבוע בהסכם)', s: 'P↑ ⇒ W/P↓ ⇒ מעסיקים מגייסים (L_d) ⇒ L↑ ⇒ Y↑' }, { h: 'למה LRAS אנכית', s: 'בטווח הארוך W מתעדכן עם P ⇒ W/P חוזר ל-(W/P)* ⇒ L* ו-Y_F לא תלויים ב-P' }],
    chain(S, B, ch) {
      return ch.map(({ id, d }) => ({
        P: { h: 'מחירים לא צפויים, W קבוע', s: T('P{+} ⇒ W/P{-} ⇒ ביקוש לעבודה ⇒ L{+} ⇒ Y{+} ⇒ תזוזה על SRAS', d) },
        W: { h: 'השכר הנומינלי בהסכם', s: T('W{+} ⇒ W/P{+} ⇒ L{-} ⇒ Y{-} ⇒ SRAS זזה {r-}', d) },
        A: { h: 'פריון', s: T('פריון{+} ⇒ MPL{+} ⇒ L_d זזה {r+} ⇒ (W/P)*{+} ו-L*{+} ⇒ Y_F{+} ⇒ LRAS זזה {r+}', d) },
        a: { h: 'היצע העבודה', s: T('היצע עבודה{+} ⇒ L_s זזה {r+} ⇒ (W/P)*{-} ⇒ L*{+} ⇒ Y_F{+} ⇒ LRAS זזה {r+}', d) },
        s: { h: 'רגישות היצע העבודה', s: T('רגישות{+} ⇒ L_s שטוחה יותר ⇒ באותו שכר מציעים יותר ⇒ (W/P)*{-} ⇒ L*{+} ⇒ Y_F{+}', d) }
      }[id]));
    },
    tasks: [
      { q: 'P עולה מ-1.8 ל-2 בלי שציפו לזה (W = 360). לאן יזוזו W/P, L ו-Y?', set: { P: 2 }, vars: [['w', 'W/P'], ['L', 'L'], ['Y', 'Y']], why: 'נקודה D בטבלה: W/P = 180, L = 80.' },
      { q: 'P יורד ל-0.9 (W = 360). לאן יזוזו L והאבטלה?', set: { P: 0.9 }, vars: [['L', 'L'], ['U', 'מובטלים']], why: 'נקודה B: W/P = 400, L = 25.' },
      { q: 'עלייה בפריון (A מ-500 ל-540). לאן יזוזו השכר הריאלי של שיווי המשקל ו-Y_F?', set: { A: 540 }, vars: [['ws', '(W/P)*'], ['YF', 'Y_F']] },
      { q: 'הגירה: היצע העבודה גדל (50 ⇒ 65). לאן יזוזו (W/P)* ו-Y_F?', set: { a: 65 }, vars: [['ws', '(W/P)*'], ['YF', 'Y_F']] }
    ]
  };

  /* =====================================================================
     L6 – general closed model (exam תש"ף, table 6): A ⇒ B ⇒ Q
     ===================================================================== */
  const P6 = { C0: 21000, c: 0.68, T0: 25000, t: 0, cr: 5000, I0: 5000, iy: 0.08, br: 35000, G: 25000, X: 0, N0: 0, m: 0, L0: 6500, k: 0.6, h: 50000, M: 64800, W: 153.6, Bp: 4096, As: 34464, s: 2 };
  const gen6 = p => {
    const q = { ...P6, ...p };
    const ws = Math.pow(q.Bp / (2 * Math.sqrt(q.s)), 2 / 3), Lf = q.s * ws, YF = q.As + q.Bp * Math.sqrt(Lf);
    const AD = Pv => islm({ ...q, P: Pv }).Y, SR = (Pv, W) => q.As + q.Bp * q.Bp * Pv / (2 * W);
    const PB = bisect(Pv => AD(Pv) - SR(Pv, q.W), 0.05, 20), YB = SR(PB, q.W), sB = islm({ ...q, P: PB });
    const PQ = bisect(Pv => AD(Pv) - YF, 0.05, 50), sQ = isFinite(PQ) ? islm({ ...q, P: PQ }) : {};
    return { q, ws, Lf, YF, AD, SR, PB, YB, iB: sB.i, CIB: sB.CI, wB: q.W / PB, LB: Math.pow(q.Bp * PB / (2 * q.W), 2), PQ, YQ: YF, iQ: sQ.i, CIQ: sQ.CI, WQ: ws * PQ, wQ: ws, sB, sQ, Kp: sB.Kp, K: sB.K,
      warn: !isFinite(PQ) ? 'אין שיווי משקל ארוך עם הנתונים האלה (AD לא מגיעה ל-Y_F). החזר את הנתונים.' : sB.trap ? 'הריבית ב-0: מלכודת נזילות.' : '' };
  };
  CF.gen = {
    title: 'גרף דינמי: המודל הכללי במשק סגור (AD-AS)',
    intro: 'הנתונים של מבחן תש"ף: $C = 21{,}000 + 0.68(Y - T) - 5000i$, $I = 5000 + 0.08Y - 35{,}000i$, $G = T = 25{,}000$, $L = 6500 + 0.6Y - 50{,}000i$, $M = 64{,}800$, $Y_s = 34{,}464 + 4096L^{0.5}$, $L_s = 2(W/P)$. בהתחלה: $Y = 100{,}000$, $P = 1.2$, $W = 153.6$. כל שינוי מראה שלוש נקודות: <b>A</b> המוצא, <b>B</b> טווח קצר (W עוד קבוע), <b>Q</b> טווח ארוך (W מתעדכן).',
    params: [
      { t: 'מדיניות', items: [
        { id: 'G', label: 'צריכה ציבורית G', min: 15000, max: 40000, step: 500, val: 25000, fmt: v => n(v, 0) },
        { id: 'T0', label: 'מסים T', min: 15000, max: 35000, step: 500, val: 25000, fmt: v => n(v, 0) },
        { id: 'M', label: 'כמות הכסף M', min: 40800, max: 110400, step: 600, val: 64800, fmt: v => n(v, 0) }] },
      { t: 'צד ההיצע', items: [
        { id: 'W', label: 'השכר הנומינלי בהסכם W', min: 110.4, max: 220, step: 0.8, val: 153.6, fmt: v => n(v, 1) },
        { id: 'Bp', label: 'פריון (4096 בדוגמה)', min: 3504, max: 4800, step: 16, val: 4096, fmt: v => n(v, 0) },
        { id: 's', label: 'היצע עבודה: L_s = s·(W/P)', min: 1, max: 4, step: 0.05, val: 2, fmt: v => v.toFixed(2) }] },
      { t: 'רגישויות', open: false, items: [
        { id: 'c', label: 'נטייה שולית לצרוך c', min: 0.5, max: 0.8, step: 0.01, val: 0.68, fmt: v => v.toFixed(2) },
        { id: 'br', label: 'רגישות ההשקעה לריבית', min: 0, max: 80000, step: 1000, val: 35000, fmt: v => n(v, 0) },
        { id: 'k', label: 'רגישות הביקוש לכסף לתוצר k', min: 0, max: 1, step: 0.02, val: 0.6, fmt: v => v.toFixed(2) },
        { id: 'h', label: 'רגישות הביקוש לכסף לריבית h', min: 10000, max: 500000, step: 5000, val: 50000, fmt: v => n(v, 0) }] }
    ],
    presets: [{ t: 'הרחבה פיסקלית: G +5,000', set: { G: 30000 } }, { t: 'הרחבה מוניטרית: M +20%', set: { M: 77760 } }, { t: 'העלאת מסים: T +5,000', set: { T0: 30000 } }, { t: 'זעזוע עלויות: W עולה ל-170', set: { W: 170 } }, { t: 'עלייה בפריון', set: { Bp: 4400 } }, { t: 'הגירה: היצע עבודה גדל', set: { s: 2.6 } }],
    compute: p => gen6(p),
    eqs: S => { const q = S.q, A = S.sB.A, R = S.sB.R, MPE = S.sB.MPE; const a = (A - R * q.L0 / q.h) * S.Kp, bco = R * q.M / q.h * S.Kp;
      return `<div>AD: $Y = ${n(a, 0)}${sg(bco, 0)}/P$ · SRAS: $Y = ${n(q.As, 0)} + \\frac{${n(q.Bp, 0)}^2}{2·${n(q.W, 1)}}P = ${n(q.As, 0)}${sg(q.Bp * q.Bp / (2 * q.W), 0)}P$ · LRAS: $Y_F = ${n(S.YF, 0)}$</div><div>מכפילים: $K = ${n(S.K, 2)}$, $K' = ${n(S.Kp, 2)}$ · $(W/P)^* = ${n(S.ws, 2)}$, $L^* = ${n(S.Lf, 1)}$</div>`; },
    panels: [
      { t: 'AD-AS: המוצא A, טווח קצר B, טווח ארוך Q', draw(S, B) {
        const pm = Math.max(2, (isFinite(S.PQ) ? S.PQ : 0) * 1.35, S.PB * 1.35), lo = Math.min(S.YF, B.YF, S.YB, B.YB), hi = Math.max(S.YF, B.YF, S.YB, B.YB), xm = hi + 0.3 * B.YF;
        const G = StPanel({ xmin: Math.max(0, lo - 0.3 * B.YF), xmax: xm, ymax: pm, xl: 'Y', yl: 'P', ytf: v => v.toFixed(1) });
        G.fx(B.AD, 0.15, pm, { c: 1, w: 2.6 }); G.fx(S.AD, 0.15, pm, { c: 1, dash: 1, w: 3, lab: 'AD', labAt: 'start', ldx: 8 });
        G.fx(Pv => B.SR(Pv, B.q.W), 0.05, pm, { c: 2, w: 2.6 }); G.fx(Pv => S.SR(Pv, S.q.W), 0.05, pm, { c: 2, w: 2.6, lab: 'SRAS', labAt: 'end' });
        if (isFinite(S.PQ) && Math.abs(S.WQ - S.q.W) > 0.05) G.fx(Pv => S.SR(Pv, S.WQ), 0.05, pm, { c: 4, w: 2, dash: 1, lab: 'SRAS (Q)', labAt: 'end', ldy: 14 });
        G.vline(B.YF, { c: 3, w: 2.6 }); G.vline(S.YF, { c: 3, dash: 1, w: 2.6, lab: 'LRAS' });
        G.pt(B.YB, B.PB, 'A', { c: 'a', tc: 'a', tip: tp(NA, [['Y', n(B.YB, 0)], ['P', n(B.PB, 3)]]) });
        if (Math.abs(S.PB - B.PB) > 1e-4 || Math.abs(S.YB - B.YB) > 1) { G.arrow(B.YB, B.PB, S.YB, S.PB, { c: 2 }); ring(G, S.YB, S.PB, 2).pt(S.YB, S.PB, 'B', { c: 2, tip: tp(NB, [['Y', n(S.YB, 0)], ['P', n(S.PB, 3)]]) }); }
        if (isFinite(S.PQ) && (Math.abs(S.PQ - S.PB) > 1e-4 || Math.abs(S.YQ - S.YB) > 1)) { G.arrow(S.YB, S.PB, S.YQ, S.PQ, { c: 4 }); ring(G, S.YQ, S.PQ, 4).pt(S.YQ, S.PQ, 'Q', { c: 4, tip: tp(NQ, [['Y', n(S.YQ, 0)], ['P', n(S.PQ, 3)]]) }); }
        return G.svg();
      } },
      { t: 'IS-LM: מה קורה לריבית', draw(S, B) {
        const xm = Math.max(S.YF, S.YB, B.YB) * 1.4, ym = Math.max(0.1, S.iB * 2, (S.iQ || 0) * 1.6, B.iB * 2);
        const G = StPanel({ xmax: xm, ymax: ym, xl: 'Y', yl: 'i', ytf: v => (v * 100).toFixed(1) + '%' });
        const q = S.q, isf = s => Y => isI(s, Y);
        G.fn(isf(B.sB), 0, xm, { c: 1, w: 2.6 }); G.fn(Y => lmI(B.q, B.sB, Y), 0, xm, { c: 2, w: 2.6 });
        G.fn(isf(S.sB), 0, xm, { c: 1, dash: 1, w: 3, lab: 'IS', labAt: 'start', ldy: 16 });
        G.fn(Y => lmI(q, S.sB, Y), 0, xm, { c: 2, dash: 1, w: 3, lab: 'LM (B)' });
        if (isFinite(S.PQ) && Math.abs(S.PQ - S.PB) > 1e-4) G.fn(Y => lmI(q, S.sQ, Y), 0, xm, { c: 4, w: 2, dash: 1, lab: 'LM (Q)', labAt: 'mid', ldy: 16 });
        G.vline(S.YF, { c: 3, w: 1.4, dash: 2 });
        G.pt(B.YB, B.iB, 'A', { c: 'a', tip: tp(NA, [['Y', n(B.YB, 0)], ['i', pc(B.iB, 2)]]) }); if (Math.abs(S.iB - B.iB) > 1e-7 || Math.abs(S.YB - B.YB) > 1) ring(G, S.YB, S.iB, 2).pt(S.YB, S.iB, 'B', { c: 2, tip: tp(NB, [['Y', n(S.YB, 0)], ['i', pc(S.iB, 2)]]) }); if (isFinite(S.PQ) && Math.abs(S.PQ - S.PB) > 1e-4) ring(G, S.YQ, S.iQ, 4).pt(S.YQ, S.iQ, 'Q', { c: 4, tip: tp(NQ, [['Y', n(S.YQ, 0)], ['i', pc(S.iQ, 2)]]) });
        return G.svg();
      } }
    ],
    table(S, B) {
      const r = (lab, a, b, c, f) => { const d1 = dirOf(b, a), d2 = dirOf(c, a); return `<tr><th>${lab}</th><td class="n">${f(a)}</td><td class="n">${f(b)} <span class="${d1 > 0 ? 'u' : d1 < 0 ? 'd' : ''}">${AR(d1)}</span></td><td class="n">${f(c)} <span class="${d2 > 0 ? 'u' : d2 < 0 ? 'd' : ''}">${AR(d2)}</span></td></tr>`; };
      return `<table><tr><th></th><th>A מוצא</th><th>B טווח קצר</th><th>Q טווח ארוך</th></tr>${[
        r('תוצר Y', B.YB, S.YB, S.YQ, v => n(v, 0)), r('רמת מחירים P', B.PB, S.PB, S.PQ, v => n(v, 3)), r('ריבית i', B.iB, S.iB, S.iQ, v => pc(v, 2)),
        r('שכר נומינלי W', B.q.W, S.q.W, S.WQ, v => n(v, 1)), r('שכר ריאלי W/P', B.wB, S.wB, S.wQ, v => n(v, 2)), r('תעסוקה L', B.LB, S.LB, S.Lf, v => n(v, 1)), r('C + I', B.CIB, S.CIB, S.CIQ, v => n(v, 0))].join('')}</table>`;
    },
    result: [['Y בקצר', 'YB', v => n(v, 0)], ['P בקצר', 'PB', v => n(v, 3)], ['P בארוך', 'PQ', v => n(v, 3)], ['i בארוך', 'iQ', v => pc(v, 2)]],
    idle: () => [{ h: 'AD יורדת', s: 'P↓ ⇒ <span class="ltr" dir="ltr">(M/P)ˢ↑</span> ⇒ i↓ ⇒ C↑ + I↑ ⇒ Y↑' }, { h: 'SRAS עולה (W קבוע)', s: 'P↑ ⇒ W/P↓ ⇒ L↑ ⇒ Y↑' }, { h: 'LRAS אנכית', s: 'W מתעדכן ⇒ W/P = (W/P)* ⇒ Y = Y_F' }],
    chain(S, B, ch) {
      const out = [];
      ch.forEach(({ id, d }) => {
        if (id === 'G' || id === 'T0') {
          const g = id === 'G' ? d : -d, nm = id === 'G' ? 'G' : 'T';
          out.push({ h: `טווח קצר (מ-A ל-B): ${id === 'G' ? 'מדיניות פיסקלית' : 'מסים'}`, s: T(`${nm}${d > 0 ? '↑' : '↓'} ⇒ ${id === 'G' ? 'AE{+}' : 'הכנסה פנויה{+} ⇒ C{+}'} ⇒ AD זזה {r+} ב-${id === 'G' ? "K'·ΔG" : "K'·c·ΔT"} ⇒ P{+} ⇒ W/P{-} ⇒ L{+} ⇒ Y{+} ⇒ i{+}`, g), n: 'גם P↑ ⇒ <span class="ltr" dir="ltr">(M/P)ˢ↓</span> ⇒ i↑: זה הקיזוז השני, ולכן K\'\' < K\'.'.replace(/↑/, g > 0 ? '↑' : '↓').replace(/M\/P↓/, g > 0 ? '<span class="ltr" dir="ltr">(M/P)ˢ↓</span>' : '<span class="ltr" dir="ltr">(M/P)ˢ↑</span>').replace(/i↑/, g > 0 ? 'i↑' : 'i↓') });
          out.push({ h: 'טווח ארוך (מ-B ל-Q)', s: id === 'G' ? T('W מתעדכן ⇒ SRAS זזה {r-} ⇒ P{+} עוד ⇒ Y חוזר ל-Y_F ⇒ i{+} ⇒ C + I{-} בדיוק ב-ΔG (דחיקה מלאה)', g) : T('W מתעדכן ⇒ SRAS זזה {r-} ⇒ P{+} עוד ⇒ Y חוזר ל-Y_F ⇒ i{+} ⇒ C + I חוזרים לסך הקודם (כי Y ו-G לא השתנו)', g) });
        } else if (id === 'M') {
          out.push({ h: 'טווח קצר (מ-A ל-B): מדיניות מוניטרית', s: T('M{+} ⇒ <span class="ltr" dir="ltr">(M/P)ˢ</span>{+} ⇒ i{-} ⇒ C{+} + I{+} ⇒ AD זזה {r+} ⇒ P{+} ⇒ W/P{-} ⇒ L{+} ⇒ Y{+}', d) });
          out.push({ h: 'טווח ארוך (מ-B ל-Q): ניטרליות הכסף', s: T('W מתעדכן ⇒ SRAS זזה {r-} ⇒ P{+} ו-W{+} באותו אחוז כמו M ⇒ <span class="ltr" dir="ltr">(M/P)ˢ</span> חוזר ⇒ i, Y, C + I חוזרים לקדמותם', d) });
        } else if (id === 'W') {
          out.push({ h: 'טווח קצר: זעזוע בשכר', s: T('W{+} ⇒ W/P{+} ⇒ L{-} ⇒ SRAS זזה {r-} ⇒ P{+} ⇒ Y{-} ⇒ <span class="ltr" dir="ltr">(M/P)ˢ</span>{-} ⇒ i{+}', d) });
          out.push({ h: 'טווח ארוך', s: 'השכר חוזר לרמה של שיווי המשקל ⇒ חוזרים לנקודה A (Q = A)' });
        } else if (id === 'Bp' || id === 's') {
          out.push({ h: id === 'Bp' ? 'זעזוע היצע: פריון' : 'זעזוע היצע: היצע העבודה', s: T(`${id === 'Bp' ? 'פריון' : 'היצע עבודה'}{+} ⇒ Y_F{+} (LRAS זזה {r+}) ⇒ P{-} ⇒ <span class="ltr" dir="ltr">(M/P)ˢ</span>{+} ⇒ i{-} ⇒ C{+} ו-I{+}`, d), n: id === 's' ? 'היצע עבודה↑: W יורד באחוז גדול יותר מ-P (השכר הריאלי יורד).' : 'בטווח הקצר W עוד קבוע, לכן הזעזוע נראה בעיקר בנקודה Q.' });
        } else {
          const nm = { c: 'הנטייה השולית לצרוך', br: 'רגישות ההשקעה לריבית', k: 'רגישות הביקוש לכסף לתוצר', h: 'רגישות הביקוש לכסף לריבית' }[id];
          out.push({ h: nm, s: `שינוי בשיפוע של IS או של LM ⇒ AD משתנה ⇒ ראה את A ⇐ B ⇐ Q בגרף` });
        }
      });
      return out;
    },
    tasks: [
      { q: 'הרחבה פיסקלית: G עולה ל-30,000. בטווח הקצר (B), לאן יזוזו Y, P ו-i?', set: { G: 30000 }, vars: [['YB', 'Y'], ['PB', 'P'], ['iB', 'i']] },
      { q: 'אותה הרחבה פיסקלית, בטווח הארוך (Q): לאן יזוזו Y, P ו-i לעומת A?', set: { G: 30000 }, vars: [['YQ', 'Y'], ['PQ', 'P'], ['iQ', 'i'], ['CIQ', 'C + I']], why: 'דחיקה מלאה: C + I ירדו בדיוק ב-ΔG, כי Y חזר ל-Y_F.' },
      { q: 'הרחבה מוניטרית: M עולה ב-20%. בטווח הארוך, לאן יזוזו P, i ו-Y?', set: { M: 77760 }, vars: [['PQ', 'P'], ['iQ', 'i'], ['YQ', 'Y']], why: 'ניטרליות: P עולה בדיוק ב-20%, ו-i ו-Y לא זזים.' },
      { q: 'הגירה: היצע העבודה גדל (s מ-2 ל-2.6). בטווח הארוך, לאן יזוזו Y, P, W/P ו-i?', set: { s: 2.6 }, vars: [['YQ', 'Y'], ['PQ', 'P'], ['wQ', 'W/P'], ['iQ', 'i']] }
    ]
  };

  /* =====================================================================
     L8 – FX market, presentation 8 example 1 (+ fixed rate)
     ===================================================================== */
  const fx8 = p => {
    const k = p.Ps / p.P, F = p.F0 + 100 * p.gap;
    const S = E => 585 + 0.01 * p.Ys + 500 * E * k + F, D = E => 3000 + 0.05 * p.Y - 4 * E * k;
    const Eeq = (3000 + 0.05 * p.Y - 585 - 0.01 * p.Ys - F) / (504 * k);
    const E = p.reg === 'x' ? p.Eb : Eeq, q = E * k, X = 585 + 0.01 * p.Ys + 500 * q, N = 3000 + 0.05 * p.Y - 4 * q, dR = p.reg === 'x' ? X + F - N : 0;
    return { reg: p.reg, k, F, Sf: S, Df: D, Eeq, E, q, X, N, NM: N - X, dR, dM: dR * (p.reg === 'x' ? p.Eb : 0), Eb: p.Eb,
      warn: Eeq <= 0 ? 'עם הנתונים האלה אין שער חיובי שמנקה את השוק.' : p.reg === 'x' ? (dR > 0.5 ? `עודף היצע של מט"ח ב-Ē: הבנק המרכזי קונה ${n(dR, 1)} ⇒ היתרות וכמות הכסף עולות. כדי לעקר: למכור אג"ח בסכום ΔM.` : dR < -0.5 ? `עודף ביקוש למט"ח ב-Ē: הבנק המרכזי מוכר ${n(-dR, 1)} מהיתרות ⇒ כמות הכסף יורדת. כדי לעקר: לקנות אג"ח.` : '') : '' };
  };
  CF.fx = {
    title: 'גרף דינמי: שוק המט"ח',
    intro: 'הנתונים של מצגת 8, דוגמה 1: $X\\$ = 585 + 0.01Y^* + 500q$, $N\\$ = 3000 + 0.05Y\\$ - 4q$, $P = 1.152$, $P^* = 0.9216$, $F = 399$ ⇒ $q = 4$, $E = 5$. הפער בין הריביות מזיז את F (לצורך ההמחשה: כל נקודת אחוז של $i - i^*$ מוסיפה 100 ל-F; במבחן המספר הזה ניתן או לא נחוץ).',
    params: [
      { t: 'משטר שער החליפין', items: [{ id: 'reg', label: 'משטר', opts: [['f', 'שער נייד (השוק קובע את E)'], ['x', 'שער קבוע Ē (הבנק המרכזי מתערב)']], val: 'f' }, { id: 'Eb', label: 'השער הקבוע Ē', min: 2, max: 8, step: 0.1, val: 3, fmt: v => v.toFixed(2), show: P => P.reg === 'x' }] },
      { t: 'ריביות ותנועות הון', items: [
        { id: 'gap', label: 'פער הריביות i − i* (נקודות אחוז)', min: -5, max: 5, step: 0.25, val: 0, fmt: v => (v > 0 ? '+' : '') + v.toFixed(2) },
        { id: 'F0', label: 'תנועות הון והעברות נטו F (בלי הפער)', min: -500, max: 1500, step: 10, val: 399, fmt: v => n(v, 0) }] },
      { t: 'תוצר ומחירים', open: false, items: [
        { id: 'Y', label: 'תוצר מקומי Y&#36;', min: 10000, max: 30000, step: 200, val: 20000, fmt: v => n(v, 0) },
        { id: 'Ys', label: 'תוצר בחו"ל Y*', min: 60000, max: 140000, step: 1000, val: 100000, fmt: v => n(v, 0) },
        { id: 'P', label: 'מחירים בארץ P', min: 0.8, max: 1.6, step: 0.002, val: 1.152, fmt: v => v.toFixed(3) },
        { id: 'Ps', label: 'מחירים בחו"ל P*', min: 0.6, max: 1.3, step: 0.0016, val: 0.9216, fmt: v => v.toFixed(4) }] }
    ],
    presets: [{ t: 'i עולה (פער +2)', set: { gap: 2 } }, { t: 'i* עולה (פער −2)', set: { gap: -2 } }, { t: 'Y המקומי עולה', set: { Y: 24000 } }, { t: 'Y* עולה', set: { Ys: 120000 } }, { t: 'P עולה ב-4%', set: { P: 1.152 * 1.04 } }, { t: 'שער קבוע Ē = 3 (דוגמה 5)', from: { reg: 'x' }, set: {} }, { t: 'שער קבוע, ואז i עולה', from: { reg: 'x' }, set: { gap: 2 } }],
    compute: p => fx8(p),
    eqs: (S, p) => `<div>$q = E·\\frac{P^*}{P} = ${n(S.E, 3)}·${n(S.k, 4)} = ${n(S.q, 3)}$ · $F = ${n(S.F, 0)}$</div><div>${S.reg === 'f' ? `שער נייד: $X\\$ + F = N\\$$ ⇒ $E = ${n(S.E, 3)}$, עודף היבוא $N\\$ - X\\$ = ${n(S.NM, 1)} = F$` : `שער קבוע: $ΔR = X\\$ + F - N\\$ = ${n(S.X, 1)} + ${n(S.F, 0)} - ${n(S.N, 1)} = ${n(S.dR, 1)}$ ⇒ $ΔM = Ē·ΔR = ${n(S.dM, 1)}$`}</div>`,
    panels: [{ t: 'ביקוש והיצע של מט"ח', draw(S, B) {
      const em = Math.max(8, S.E * 1.5, B.E * 1.5), xm = Math.max(S.Sf(em), S.Df(0.2), B.Sf(em)) * 1.05, x0 = Math.min(S.Df(em), B.Df(em), S.Sf(0.2)) * 0.8;
      const G = StPanel({ xmin: Math.max(0, x0), xmax: xm, ymax: em, xl: 'כמות מט"ח', yl: 'E', ytf: v => v.toFixed(1) });
      G.fx(B.Sf, 0.1, em, { c: 2, w: 2.6 }); G.fx(B.Df, 0.1, em, { c: 1, w: 2.6 });
      G.fx(S.Sf, 0.1, em, { c: 2, dash: 1, w: 3, lab: 'S = X&#36; + F', labAt: 'end' }); G.fx(S.Df, 0.1, em, { c: 1, dash: 1, w: 3, lab: 'D = N&#36;', labAt: 'end' });
      if (S.reg === 'x') { G.hline(S.Eb, { c: 4, w: 2, dash: 2 }); G.label(Math.max(0, x0), S.Eb, 'Ē', { c: 4, dy: -6, dx: 6 }); G.line(S.Df(S.Eb), S.Eb, S.Sf(S.Eb), S.Eb, { c: 'r', w: 6 }); G.pt(S.Df(S.Eb), S.Eb, '', { c: 1, r: 4, tip: tp('הביקוש למט"ח בשער הקבוע Ē', [['כמות', n(S.Df(S.Eb), 1)], ['E', n(S.Eb, 3)]]) }); G.pt(S.Sf(S.Eb), S.Eb, '', { c: 2, r: 4, tip: tp('ההיצע של מט"ח בשער הקבוע Ē', [['כמות', n(S.Sf(S.Eb), 1)], ['E', n(S.Eb, 3)]]) }); }
      if (S.Eeq > 0) { G.pt(B.Sf(B.Eeq), B.Eeq, '', { c: 'a', tip: tp(nm0(), [['כמות', n(B.Sf(B.Eeq), 1)], ['E', n(B.Eeq, 3)]]) }); G.guide(S.Sf(S.Eeq), S.Eeq, null, n(S.Eeq, 2)); ring(G, S.Sf(S.Eeq), S.Eeq, 'a').pt(S.Sf(S.Eeq), S.Eeq, S.reg === 'x' ? 'שיווי משקל' : 'E', { c: 'a', tip: tp(S.reg === 'x' ? 'השער שהשוק היה מגיע אליו בלי הבנק המרכזי' : nm1(), [['כמות', n(S.Sf(S.Eeq), 1)], ['E', n(S.Eeq, 3)]]) }); if (S.reg === 'f') G.arrow(B.Sf(B.Eeq), B.Eeq, S.Sf(S.Eeq), S.Eeq, { c: 'a' }); }
      return G.svg();
    } }],
    rows: [['שער החליפין E', 'E', v => n(v, 3)], ['שער ריאלי q', 'q', v => n(v, 3)], ['יצוא X&#36;', 'X', v => n(v, 1)], ['יבוא N&#36;', 'N', v => n(v, 1)], ['עודף יבוא N&#36; − X&#36;', 'NM', v => n(v, 1)], ['תנועות הון F', 'F', v => n(v, 0)], ['שינוי ביתרות ΔR', 'dR', v => n(v, 1)], ['שינוי בכמות הכסף ΔM', 'dM', v => n(v, 1)]],
    result: [['E', 'E', v => n(v, 3)], ['N&#36; − X&#36;', 'NM', v => n(v, 0)], ['ΔR', 'dR', v => n(v, 0)]],
    idle: S => [{ h: 'הביקוש למט"ח (יבוא) יורד ב-E', s: 'E↑ ⇒ q↑ ⇒ יבוא יקר יותר ⇒ N&#36;↓' }, { h: 'ההיצע של מט"ח (יצוא + F) עולה ב-E', s: 'E↑ ⇒ q↑ ⇒ יצוא זול יותר בחו"ל ⇒ X&#36;↑' }, S.reg === 'f' ? { h: 'הטריק בשער נייד', s: 'X&#36; + F = N&#36; ⇒ עודף היבוא = F ⇒ היתרות לא משתנות' } : { h: 'שער קבוע', s: 'ΔR = X&#36; + F − N&#36; ⇒ ΔM = Ē·ΔR' }],
    chain(S, B, ch) {
      const fl = S.reg === 'f';
      return ch.map(({ id, d }) => {
        const capital = (nm, dd) => fl ? T(`${nm} ⇒ F{+} ⇒ היצע מט"ח{+} (S זזה {r+}) ⇒ E{-} (${dd > 0 ? 'ייסוף' : 'פיחות'}) ⇒ q{-} ⇒ X&#36; {-} ו-N&#36; {+} ⇒ עודף היבוא{+} (= F)`, dd) : T(`${nm} ⇒ F{+} ⇒ ב-Ē יש עודף ${dd > 0 ? 'היצע' : 'ביקוש'} ⇒ הבנק ${dd > 0 ? 'קונה' : 'מוכר'} מט"ח ⇒ R{+} ⇒ M{+} (אם לא מעקרים)`, dd);
        switch (id) {
          case 'gap': return { h: 'הריבית בארץ מול חו"ל', s: capital(`i − i*${d > 0 ? '↑' : '↓'}`, d), n: 'ירידה של i* עובדת בדיוק כמו עלייה של i.' };
          case 'F0': return { h: 'תנועות הון', s: capital(`F${d > 0 ? '↑' : '↓'}`, d) };
          case 'Y': return { h: 'התוצר המקומי', s: fl ? T('Y&#36; {+} ⇒ יבוא N&#36; {+} (D זזה {r+}) ⇒ E{+} ⇒ q{+} ⇒ X&#36; {+} ⇒ עודף היבוא לא משתנה (= F)', d) : T('Y&#36; {+} ⇒ N&#36; {+} ⇒ ΔR{-} ⇒ M{-}', d) };
          case 'Ys': return { h: 'התוצר בחו"ל', s: fl ? T('Y* {+} ⇒ יצוא X&#36; {+} (S זזה {r+}) ⇒ E{-} ⇒ q{-} ⇒ עודף היבוא לא משתנה', d) : T('Y* {+} ⇒ X&#36; {+} ⇒ ΔR{+} ⇒ M{+}', d) };
          case 'P': return { h: 'המחירים בארץ', s: fl ? T('P{+} ⇒ q{-} ⇒ X&#36; {-}, N&#36; {+} ⇒ E{+} באותו אחוז ⇒ q חוזר ⇒ שום דבר ריאלי לא משתנה', d) : T('P{+} ⇒ q{-} ⇒ X&#36; {-}, N&#36; {+} ⇒ ΔR{-}', d) };
          case 'Ps': return { h: 'המחירים בחו"ל', s: fl ? T('P*{+} ⇒ q{+} ⇒ X&#36; {+}, N&#36; {-} ⇒ E{-} באותו אחוז ⇒ q חוזר', d) : T('P*{+} ⇒ q{+} ⇒ ΔR{+}', d) };
          case 'Eb': return { h: 'השער הקבוע', s: T('Ē{+} ⇒ q{+} ⇒ X&#36; {+}, N&#36; {-} ⇒ ΔR{+} ⇒ M{+}', d) };
          default: return { s: id };
        }
      });
    },
    tasks: [
      { q: 'שער נייד. הבנק המרכזי מעלה את הריבית (הפער גדל ב-2 נקודות). לאן יזוזו E ועודף היבוא?', set: { gap: 2 }, vars: [['E', 'E'], ['NM', 'N&#36; − X&#36;']] },
      { q: 'שער נייד. התוצר המקומי עולה ל-24,000. לאן יזוזו E ועודף היבוא?', set: { Y: 24000 }, vars: [['E', 'E'], ['NM', 'N&#36; − X&#36;']], why: 'בשער נייד עודף היבוא תמיד שווה ל-F, ו-F לא השתנה.' },
      { q: 'שער נייד. המחירים בארץ עולים ב-4%. לאן יזוזו E ו-q?', set: { P: 1.152 * 1.04 }, vars: [['E', 'E'], ['q', 'q']] },
      { q: 'שער קבוע Ē = 3. הריבית בארץ עולה (פער +2). לאן יזוזו היתרות וכמות הכסף?', from: { reg: 'x' }, set: { gap: 2 }, vars: [['dR', 'ΔR'], ['dM', 'ΔM']] }
    ]
  };

  /* =====================================================================
     L9 – diagonal band (presentation 9 example a) + interest parity
     ===================================================================== */
  CF.band = {
    title: 'גרף דינמי: רצועת שער חליפין',
    intro: 'הנתונים של מצגת 9, דוגמה א\': שער אמצע 6 (וזה גם השער בפועל), גבולות ±10%, שיפוע 4% בשנה. השיפוע = האינפלציה הצפויה בארץ פחות בחו"ל.',
    params: [{ t: 'הרצועה', items: [
      { id: 'm0', label: 'שער האמצע היום', min: 3, max: 8, step: 0.1, val: 6, fmt: v => v.toFixed(2) },
      { id: 'E0', label: 'השער בפועל היום', min: 3, max: 8, step: 0.05, val: 6, fmt: v => v.toFixed(2) },
      { id: 'w', label: 'רוחב: ± (%)', min: 0, max: 20, step: 0.5, val: 10, fmt: v => '±' + v + '%' },
      { id: 'pi', label: 'אינפלציה צפויה בארץ πᵉ (%)', min: 0, max: 12, step: 0.5, val: 5, fmt: v => v + '%' },
      { id: 'pis', label: 'אינפלציה בחו"ל π* (%)', min: 0, max: 12, step: 0.5, val: 1, fmt: v => v + '%' },
      { id: 'H', label: 'אחרי כמה שנים', min: 0.5, max: 5, step: 0.5, val: 2, fmt: v => n(v, 1) }] }],
    presets: [{ t: 'רצועה אופקית (πᵉ = π*)', set: { pi: 1 } }, { t: 'אינפלציה בארץ עולה', set: { pi: 8 } }, { t: 'מרחיבים את הרצועה ל-±15%', set: { w: 15 } }, { t: 'חוברת 7.5: אמצע 4, ±5%, שיפוע 6%', from: { m0: 4, E0: 4, w: 5, pi: 7, H: 1 }, set: {} }],
    compute(p) {
      const s = (p.pi - p.pis) / 100, mid = t => p.m0 * Math.pow(1 + s, t), up = t => mid(t) * (1 + p.w / 100), lo = t => mid(t) * (1 - p.w / 100);
      const app = 1 - lo(p.H) / p.E0, dep = up(p.H) / p.E0 - 1;
      return { s, mid, up, lo, midH: mid(p.H), upH: up(p.H), loH: lo(p.H), dep, app, H: p.H, E0: p.E0, warn: app < 0 ? 'הגבול התחתון כבר מעל השער של היום: בסוף התקופה השער חייב להיות גבוה מהיום, כלומר אין ייסוף אפשרי.' : dep < 0 ? 'הגבול העליון מתחת לשער של היום: אין פיחות אפשרי.' : p.E0 > p.m0 * (1 + p.w / 100) + 1e-9 || p.E0 < p.m0 * (1 - p.w / 100) - 1e-9 ? 'השער של היום מחוץ לרצועה. הבנק המרכזי היה מתערב.' : '' };
    },
    eqs: (S, p) => `<div>שיפוע $= \\pi^e - \\pi^* = ${n(p.pi, 1)}\\% - ${n(p.pis, 1)}\\% = ${pc(S.s, 1)}$ · אמצע אחרי ${n(p.H, 1)} שנים: $${n(p.m0, 2)}·${n(1 + S.s, 3)}^{${n(p.H, 1)}} = ${n(S.midH, 4)}$</div><div>גבול עליון: $${n(S.upH, 4)}$ ⇒ פיחות מרבי $${n(S.upH, 4)}/${n(p.E0, 2)} - 1 = ${pc(S.dep, 3)}$ · גבול תחתון: $${n(S.loH, 4)}$ ⇒ ייסוף מרבי $${pc(S.app, 3)}$</div>`,
    panels: [{ t: 'הרצועה לאורך הזמן', draw(S, B, p) {
      const tm = Math.max(S.H, B.H) * 1.15, ym = Math.max(S.up(tm), B.up(tm)) * 1.12, y0 = Math.min(S.lo(0), B.lo(0)) * 0.85;
      const G = StPanel({ xmax: tm, ymin: Math.max(0, y0), ymax: ym, xl: 'שנים', yl: 'E', ytf: v => v.toFixed(1) });
      G.fn(B.up, 0, B.H, { c: 1, w: 2.6 }); G.fn(B.lo, 0, B.H, { c: 1, w: 2.6 });
      G.area([...Array.from({ length: 41 }, (_, k) => [S.H * k / 40, S.up(S.H * k / 40)]), ...Array.from({ length: 41 }, (_, k) => [S.H * (40 - k) / 40, S.lo(S.H * (40 - k) / 40)])], { c: 1, op: 0.08 });
      G.fn(S.mid, 0, S.H, { c: 'm', w: 2, dash: 2, lab: 'אמצע', labAt: 'end' }); G.fn(S.up, 0, S.H, { c: 1, dash: 1, w: 3, lab: 'עליון', labAt: 'end' }); G.fn(S.lo, 0, S.H, { c: 1, dash: 1, w: 3, lab: 'תחתון', labAt: 'end' });
      G.pt(0, S.E0, n(S.E0, 2), { c: 4, tip: tp('השער היום', [['E', n(S.E0, 3)]]) }); G.pt(S.H, S.upH, n(S.upH, 3), { c: 2, dx: -50, tip: tp('הגבול העליון בסוף התקופה', [['שנים', n(S.H, 2)], ['E', n(S.upH, 3)]]) }); G.pt(S.H, S.loH, n(S.loH, 3), { c: 3, dx: -50, dy: 18, tip: tp('הגבול התחתון בסוף התקופה', [['שנים', n(S.H, 2)], ['E', n(S.loH, 3)]]) });
      return G.svg();
    } }],
    rows: [['שיפוע', 's', v => pc(v, 1)], ['אמצע בסוף', 'midH', v => n(v, 4)], ['גבול עליון בסוף', 'upH', v => n(v, 4)], ['גבול תחתון בסוף', 'loH', v => n(v, 4)], ['פיחות מרבי מהיום', 'dep', v => pc(v, 3)], ['ייסוף מרבי מהיום', 'app', v => pc(v, 3)]],
    result: [['פיחות מרבי', 'dep', v => pc(v, 2)], ['ייסוף מרבי', 'app', v => pc(v, 2)]],
    idle: () => [{ h: 'למה הרצועה עולה', s: 'πᵉ > π* ⇒ המחירים בארץ עולים מהר יותר ⇒ כדי ש-q יישאר קבוע E צריך לעלות ⇒ שער האמצע עולה כל שנה ב-πᵉ − π*' }, { h: 'מה הבנק עושה בגבולות', s: 'E מגיע לגבול העליון ⇒ מעלים ריבית או מוכרים מט"ח ⇒ E נשאר ברצועה' }],
    chain(S, B, ch) {
      return ch.map(({ id, d }) => ({
        pi: { h: 'אינפלציה צפויה בארץ', s: T('πᵉ{+} ⇒ שיפוע{+} ⇒ הגבולות עולים {מהר} ⇒ פיחות מרבי{+} ⇒ ייסוף מרבי{-}', d).replace('{מהר}', d > 0 ? 'מהר יותר' : 'לאט יותר') },
        pis: { h: 'אינפלציה בחו"ל', s: T('π*{+} ⇒ שיפוע{-} ⇒ פיחות מרבי{-} ⇒ ייסוף מרבי{+}', d) },
        w: { h: 'רוחב הרצועה', s: T('רוחב{+} ⇒ הגבול העליון{+} והתחתון{-} ⇒ פיחות מרבי{+} וייסוף מרבי{+}', d) },
        m0: { h: 'שער האמצע', s: T('שער האמצע{+} ⇒ כל הרצועה{+} ⇒ פיחות מרבי{+} ⇒ ייסוף מרבי{-}', d) },
        E0: { h: 'השער בפועל היום', s: T('E היום{+} ⇒ קרוב יותר לגבול העליון ⇒ פיחות מרבי{-} ⇒ ייסוף מרבי{+}', d) },
        H: { h: 'הזמן', s: T('עוד שנים{+} ⇒ הרצועה עולה עוד ⇒ פיחות מרבי{+}', d) }
      }[id]));
    },
    tasks: [
      { q: 'האינפלציה הצפויה בארץ עולה מ-5% ל-8%. לאן יזוזו הפיחות המרבי והייסוף המרבי בתוך שנתיים?', set: { pi: 8 }, vars: [['dep', 'פיחות מרבי'], ['app', 'ייסוף מרבי']] },
      { q: 'מרחיבים את הרצועה מ-±10% ל-±15%. לאן יזוזו שני המספרים?', set: { w: 15 }, vars: [['dep', 'פיחות מרבי'], ['app', 'ייסוף מרבי']] },
      { q: 'השער היום כבר 6.5 (מעל האמצע). לאן יזוזו הפיחות והייסוף המרביים?', set: { E0: 6.5 }, vars: [['dep', 'פיחות מרבי'], ['app', 'ייסוף מרבי']] }
    ]
  };

  CF.parity = {
    title: 'גרף דינמי: איפה להשקיע ואיפה ללוות',
    intro: 'משווים במונחי <b>אותו מטבע</b>: $i_a$ מול $i_b + \\hat E^e$ (פיחות צפוי של מטבע a). פרמיית סיכון מורידה רק את התשואה של <b>משקיעים</b>, לא את עלות ההלוואה. ברירת המחדל: דוגמה א\' מהשיעור.',
    params: [{ t: 'הנתונים', items: [
      { id: 'ia', label: 'ריבית במדינה a (%)', min: 0, max: 15, step: 0.25, val: 6, fmt: v => v + '%' },
      { id: 'ib', label: 'ריבית במדינה b (%)', min: 0, max: 15, step: 0.25, val: 4.5, fmt: v => v + '%' },
      { id: 'e', label: 'פיחות צפוי של מטבע a (%)', min: -8, max: 8, step: 0.25, val: 2, fmt: v => v + '%', hint: 'מספר שלילי = ייסוף צפוי של a.' },
      { id: 'ra', label: 'פרמיית סיכון של a (ρₐ, %)', min: 0, max: 6, step: 0.25, val: 0, fmt: v => v + '%' },
      { id: 'rb', label: 'פרמיית סיכון של b (ρ_b, %)', min: 0, max: 6, step: 0.25, val: 0, fmt: v => v + '%' }] }],
    presets: [{ t: 'דוגמה ד\': iₐ = 8, ρₐ = 3', from: { ia: 8, ib: 5, e: 2, ra: 3 }, set: {} }, { t: 'הריבית ב-a עולה ל-8%', set: { ia: 8 } }, { t: 'צפוי פיחות גדול של a (5%)', set: { e: 5 } }],
    compute(p) {
      const ra = p.ia - p.ra, rb = p.ib + p.e - p.rb, la = p.ia, lb = p.ib + p.e;
      return { ra, rb, la, lb, inv: ra > rb + 1e-9 ? 1 : ra < rb - 1e-9 ? -1 : 0, bor: la < lb - 1e-9 ? 1 : la > lb + 1e-9 ? -1 : 0, diff: ra - rb };
    },
    eqs: (S, p) => `<div>השקעה (במונחי מטבע a): ב-a $= ${n(p.ia, 2)} - ${n(p.ra, 2)} = ${n(S.ra, 2)}\\%$ · ב-b $= ${n(p.ib, 2)}${sg(p.e, 2)} - ${n(p.rb, 2)} = ${n(S.rb, 2)}\\%$ ⇒ <b>משקיעים ב-${S.inv > 0 ? 'a' : S.inv < 0 ? 'b' : 'כל מקום (אדישים)'}</b></div><div>הלוואה (בלי פרמיה): ב-a $= ${n(S.la, 2)}\\%$ · ב-b $= ${n(S.lb, 2)}\\%$ ⇒ <b>לווים ב-${S.bor > 0 ? 'a' : S.bor < 0 ? 'b' : 'כל מקום'}</b></div>`,
    panels: [{ t: 'התשואות (גבוה = טוב למשקיע, נמוך = טוב ללווה)', draw(S, B) {
      const ym = Math.max(2, S.la, S.lb, S.ra, S.rb, B.la, B.lb) * 1.25, y0 = Math.min(0, S.ra, S.rb, S.lb) * 1.2;
      const G = StPanel({ xmin: 0, xmax: 4.4, ymin: y0, ymax: ym, xl: 'איפה', yl: 'תשואה %', xn: 1, xtf: () => '' });
      const bar = (x, v, c, lab, nm, w0) => { G.area([[x - 0.32, 0], [x - 0.32, v], [x + 0.32, v], [x + 0.32, 0]], { c, op: 0.55, tip: tp(nm, [['עכשיו', n(v, 2) + '%'], ['לפני השינוי', n(w0, 2) + '%']]) }); const top = Math.max(v, 0); G.label(x, top, n(v, 2) + '%', { c: 'a', anchor: 'middle', dy: -6 }); G.label(x, top, lab, { c, anchor: 'middle', dy: -24, fs: 14 }); };
      bar(0.7, S.ra, 1, 'a', 'תשואה להשקעה במדינה a', B.ra); bar(1.6, S.rb, 2, 'b', 'תשואה להשקעה במדינה b', B.rb); bar(2.8, S.la, 3, 'a', 'עלות הלוואה במדינה a', B.la); bar(3.7, S.lb, 4, 'b', 'עלות הלוואה במדינה b', B.lb);
      G.label(1.15, ym, 'השקעה', { c: 'a', anchor: 'middle', dy: 14 }); G.label(3.25, ym, 'הלוואה', { c: 'a', anchor: 'middle', dy: 14 });
      G.line(0.2, B.ra, 1.1, B.ra, { c: 1, w: 2.6 }); G.line(1.1, B.rb, 2.0, B.rb, { c: 2, w: 2.6 }); G.line(2.3, B.la, 3.2, B.la, { c: 3, w: 2.6 }); G.line(3.2, B.lb, 4.1, B.lb, { c: 4, w: 2.6 });
      return G.svg();
    } }],
    rows: [['תשואה למשקיע ב-a', 'ra', v => n(v, 2) + '%'], ['תשואה למשקיע ב-b', 'rb', v => n(v, 2) + '%'], ['עלות הלוואה ב-a', 'la', v => n(v, 2) + '%'], ['עלות הלוואה ב-b', 'lb', v => n(v, 2) + '%']],
    result: [['היתרון של a למשקיע', 'diff', v => n(v, 2)]],
    idle: S => [{ h: 'הכלל', s: `i_a מול i_b + פיחות צפוי של a ⇒ ${S.inv > 0 ? 'a נותנת יותר ⇒ כולם משקיעים ב-a' : S.inv < 0 ? 'b נותנת יותר ⇒ כולם משקיעים ב-b' : 'שוויון ⇒ אדישים'} ⇒ ${S.bor > 0 ? 'ולווים ב-a' : S.bor < 0 ? 'ולווים ב-b' : 'ולווים בכל מקום'}`, n: 'בלי מסים ובלי סיכון: מקום ההשקעה של כולם זהה, ומקום ההלוואה הפוך לו.' }],
    chain(S, B, ch) {
      return ch.map(({ id, d }) => ({
        ia: { h: 'הריבית ב-a', s: T('iₐ{+} ⇒ השקעה ב-a {כדאית} ⇒ הלוואה ב-a {יקרה} ⇒ הון זורם {כיוון} a', d).replace('{כדאית}', d > 0 ? 'כדאית יותר' : 'פחות כדאית').replace('{יקרה}', d > 0 ? 'יקרה יותר' : 'זולה יותר').replace('{כיוון}', d > 0 ? 'אל' : 'החוצה מ-') },
        ib: { h: 'הריבית ב-b', s: T('i_b{+} ⇒ השקעה ב-b {כדאית} ⇒ הון זורם {כיוון} b', d).replace('{כדאית}', d > 0 ? 'כדאית יותר' : 'פחות כדאית').replace('{כיוון}', d > 0 ? 'אל' : 'החוצה מ-') },
        e: { h: 'פיחות צפוי של a', s: T('פיחות צפוי{+} ⇒ מי שמחזיק נכסים ב-a מפסיד בהמרה ⇒ התשואה של b במונחי a{+} ⇒ b {כדאית} להשקעה', d).replace('{כדאית}', d > 0 ? 'כדאית יותר' : 'פחות כדאית') },
        ra: { h: 'פרמיית הסיכון של a', s: T('ρₐ{+} ⇒ משקיעים דורשים יותר מ-a ⇒ השקעה ב-a {כדאית} ⇒ עלות ההלוואה לא משתנה', d).replace('{כדאית}', d > 0 ? 'פחות כדאית' : 'כדאית יותר') },
        rb: { h: 'פרמיית הסיכון של b', s: T('ρ_b{+} ⇒ השקעה ב-b {כדאית} ⇒ עלות ההלוואה לא משתנה', d).replace('{כדאית}', d > 0 ? 'פחות כדאית' : 'כדאית יותר') }
      }[id]));
    },
    tasks: [
      { q: 'הריבית ב-a עולה מ-6% ל-8%. לאן יזוזו התשואה למשקיע ב-a ועלות ההלוואה ב-a?', set: { ia: 8 }, vars: [['ra', 'תשואה ב-a'], ['la', 'הלוואה ב-a']] },
      { q: 'פרמיית הסיכון של a עולה ל-3%. מה יקרה לתשואה למשקיע ב-a ולעלות ההלוואה ב-a?', set: { ra: 3 }, vars: [['ra', 'תשואה ב-a'], ['la', 'הלוואה ב-a']], why: 'הפרמיה משפיעה על ההשקעה, לא על ההלוואה.' }
    ]
  };

  /* =====================================================================
     L10 – open economy, perfect capital mobility (exercises 9.1 / 10.1)
     ===================================================================== */
  const open10 = p => {
    const k = 0.25, L0 = 300, hh = 9000, oneMPE = 0.25, A0 = 810, Rr = 8500, xq = 4878, Ps = p.Ps, is_ = p.is / 100;
    const ws = 10 * Math.pow(p.z / 2000, 2 / 3), Lf = 1000 * ws, YF = 5000 + p.z * Math.sqrt(Lf);
    const AD = p.reg === 'f' ? (Pv => (p.M / Pv - L0 + hh * is_) / k) : (Pv => (A0 + p.G - Rr * is_ + xq * p.Eb * Ps / Pv) / oneMPE);
    const SR = (Pv, W) => 5000 + p.z * p.z * Pv / (2 * W);
    const at = (Y, Pv) => {
      const q = p.reg === 'f' ? (oneMPE * Y - A0 - p.G + Rr * is_) / xq : p.Eb * Ps / Pv; const E = p.reg === 'f' ? q * Pv / Ps : p.Eb;
      const Mv = p.reg === 'f' ? p.M : Pv * (L0 + k * Y - hh * is_);
      const Cc = 1960 + 0.86 * (Y - 2000) - 500 * is_, Ii = 370 + 0.04 * Y - 8000 * is_, X = 800 + 3878 * q, N = 600 + 0.15 * Y - 1000 * q;
      return { Y, P: Pv, q, E, M: Mv, C: Cc, I: Ii, CI: Cc + Ii, NX: X - N, i: is_ };
    };
    const W = p.W;
    const PB = bisect(Pv => AD(Pv) - SR(Pv, W), 0.05, 30), PQ = bisect(Pv => AD(Pv) - YF, 0.02, 60);
    const b = at(SR(PB, W), PB), qd = isFinite(PQ) ? at(YF, PQ) : {};
    return { reg: p.reg, AD, SR, W, YF, ws, Lf, Pb: p.Eb, b, qd, PB, PQ, YB: b.Y, YQ: YF, EB: b.E, EQ: qd.E, MB: b.M, MQ: qd.M, NXB: b.NX, NXQ: qd.NX, CIB: b.CI, CIQ: qd.CI, qB: b.q, qQ: qd.q, iB: is_, iQ: is_, WQ: ws * PQ,
      warn: !isFinite(PQ) || !isFinite(PB) ? 'אין שיווי משקל עם הנתונים האלה. החזר את הנתונים.' : '' };
  };
  const fix10 = P => { const S = open10({ ...P, W: 100 }); P.W = +(S.ws * S.PQ).toFixed(4); };
  CF.open = {
    title: 'גרף דינמי: המודל הכללי במשק פתוח (i = i*)',
    intro: 'הנתונים של תרגילים 9.1 ו-10.1: $C = 1960 + 0.86Y_d - 500i$, $T = 2000$, $I = 370 + 0.04Y - 8000i$, $X = 800 + 3878q$, $N = 600 + 0.15Y - 1000q$, $L = 300 + 0.25Y - 9000i$, $i^* = 4\\%$, $P^* = 1.8$, $Y_s = 5000 + 2000L^{0.5}$, $L_s = 1000(W/P)$. בחר משטר. בשער נייד M = 71,666 ⇒ P = 1.4; בשער קבוע Ē = 5 ⇒ P = 0.9. <b>A</b> = המוצא, <b>B</b> = טווח קצר (W קבוע), <b>Q</b> = טווח ארוך.',
    params: [
      { t: 'משטר ומדיניות', items: [
        { id: 'reg', label: 'משטר שער החליפין', opts: [['f', 'שער נייד (הבנק קובע את M)'], ['x', 'שער קבוע Ē (M נקבע מעצמו)']], val: 'f' },
        { id: 'M', label: 'כמות הכסף M', min: 41666, max: 101666, step: 500, val: 71666, fmt: v => n(v, 0), show: P => P.reg === 'f' },
        { id: 'Eb', label: 'השער הקבוע Ē', min: 3, max: 8, step: 0.1, val: 5, fmt: v => v.toFixed(2), show: P => P.reg === 'x' },
        { id: 'G', label: 'צריכה ציבורית G', min: 0, max: 6000, step: 100, val: 2000, fmt: v => n(v, 0) },
        { id: 'is', label: 'הריבית בחו"ל i* (%)', min: 1, max: 8, step: 0.25, val: 4, fmt: v => v + '%' }] },
      { t: 'חו"ל וצד ההיצע', open: false, items: [
        { id: 'Ps', label: 'המחירים בחו"ל P*', min: 1.2, max: 2.6, step: 0.02, val: 1.8, fmt: v => v.toFixed(2) },
        { id: 'z', label: 'פריון (2000 בדוגמה)', min: 1600, max: 2400, step: 20, val: 2000, fmt: v => n(v, 0) },
        { id: 'W', label: 'השכר הנומינלי בהסכם W', min: 5, max: 25, step: 0.1, val: 14, fmt: v => n(v, 2) }] }
    ],
    fixBase: fix10,
    presets: [
      { t: 'נייד: M +20%', set: P => ({ M: P.M * 1.2 }) }, { t: 'נייד: G +1,000', set: { G: 3000 } }, { t: 'נייד: i* עולה ל-5%', set: { is: 5 } },
      { t: 'קבוע: G +1,000', from: { reg: 'x' }, set: { G: 3000 } }, { t: 'קבוע: פיחות Ē ל-6', from: { reg: 'x' }, set: { Eb: 6 } }, { t: 'קבוע: i* יורד ל-3%', from: { reg: 'x' }, set: { is: 3 } }
    ],
    compute: p => open10(p),
    eqs: (S, p) => { const is_ = p.is / 100;
      return `<div>${S.reg === 'f' ? `AD (מ-LM, i = i*): $Y = ${n((-300 + 9000 * is_) / 0.25, 0)} + ${n(p.M * 4, 0)}/P$ · q מ-IS: $Y = ${n((810 + p.G - 8500 * is_) / 0.25, 0)} + 19{,}512q$` : `AD (מ-IS עם $q = ĒP^*/P$): $Y = ${n((810 + p.G - 8500 * is_) / 0.25, 0)} + ${n(19512 * p.Eb * p.Ps, 0)}/P$ · M נקבע מ-LM`}</div><div>SRAS: $Y = 5000 + \\frac{${n(p.z, 0)}^2}{2·${n(S.W, 2)}}P$ · LRAS: $Y_F = ${n(S.YF, 0)}$ · $(W/P)^* = ${n(S.ws, 2)}$</div>`; },
    panels: [
      { t: 'AD-AS: המוצא A, טווח קצר B, טווח ארוך Q', draw(S, B) {
        const pm = Math.max(2, (S.PQ || 0) * 1.4, (S.PB || 0) * 1.4), lo = Math.min(S.YF, B.YF, S.YB, B.YB), hi = Math.max(S.YF, B.YF, S.YB, B.YB), xm = hi + 0.25 * B.YF;
        const G = StPanel({ xmin: Math.max(0, lo - 0.25 * B.YF), xmax: xm, ymax: pm, xl: 'Y', yl: 'P', ytf: v => v.toFixed(1) });
        G.fx(B.AD, 0.1, pm, { c: 1, w: 2.6 }); G.fx(S.AD, 0.1, pm, { c: 1, dash: 1, w: 3, lab: 'AD', labAt: 'start', ldx: 8 });
        G.fx(Pv => S.SR(Pv, S.W), 0.05, pm, { c: 2, w: 2.6, lab: 'SRAS', labAt: 'end' });
        if (isFinite(S.WQ) && Math.abs(S.WQ - S.W) > 0.01) G.fx(Pv => S.SR(Pv, S.WQ), 0.05, pm, { c: 4, w: 2, dash: 1, lab: 'SRAS (Q)', labAt: 'end', ldy: 14 });
        G.vline(S.YF, { c: 3, w: 2.6, lab: 'LRAS' });
        G.pt(B.YB, B.PB, 'A', { c: 'a', tip: tp(NA, [['Y', n(B.YB, 0)], ['P', n(B.PB, 3)]]) });
        if (Math.abs(S.PB - B.PB) > 1e-4 || Math.abs(S.YB - B.YB) > 1) { G.arrow(B.YB, B.PB, S.YB, S.PB, { c: 2 }); ring(G, S.YB, S.PB, 2).pt(S.YB, S.PB, 'B', { c: 2, tip: tp(NB, [['Y', n(S.YB, 0)], ['P', n(S.PB, 3)]]) }); }
        if (isFinite(S.PQ) && Math.abs(S.PQ - S.PB) > 1e-4) { G.arrow(S.YB, S.PB, S.YQ, S.PQ, { c: 4 }); ring(G, S.YQ, S.PQ, 4).pt(S.YQ, S.PQ, 'Q', { c: 4, tip: tp(NQ, [['Y', n(S.YQ, 0)], ['P', n(S.PQ, 3)]]) }); }
        return G.svg();
      } },
      { t: 'IS-LM עם i = i* (נקודה B)', draw(S, B) {
        const xm = Math.max(S.YF, S.YB, B.YB) * 1.35, ym = Math.max(0.1, S.iB * 2.2, B.iB * 2.2);
        const G = StPanel({ xmin: 100000, xmax: xm, ymax: ym, xl: 'Y', yl: 'i', ytf: v => (v * 100).toFixed(1) + '%' });
        const isF = (s, g) => Y => (810 + g - 0.25 * Y + 4878 * s.b.q) / 8500, lmF = s => Y => (300 + 0.25 * Y - s.b.M / s.b.P) / 9000;
        G.fn(isF(B, B.Gv), 100000, xm, { c: 1, w: 2.6 }); G.fn(lmF(B), 100000, xm, { c: 2, w: 2.6 });
        G.fn(isF(S, S.Gv), 100000, xm, { c: 1, dash: 1, w: 3, lab: 'IS (B)', labAt: 'start', ldy: 16 }); G.fn(lmF(S), 100000, xm, { c: 2, dash: 1, w: 3, lab: 'LM (B)' });
        G.hline(S.iB, { c: 4, w: 2.2, dash: 2 }); G.label(100000, S.iB, 'i* = ' + pc(S.iB, 2), { c: 4, dy: -6, dx: 6 });
        G.pt(B.YB, B.iB, 'A', { c: 'a', tip: tp(NA, [['Y', n(B.YB, 0)], ['i', pc(B.iB, 2)]]) }); ring(G, S.YB, S.iB, 2).pt(S.YB, S.iB, 'B', { c: 2, tip: tp(NB, [['Y', n(S.YB, 0)], ['i', pc(S.iB, 2)]]) });
        return G.svg();
      } }
    ],
    table(S, B) {
      const r = (lab, a, b, c, f) => { const d1 = dirOf(b, a), d2 = dirOf(c, a); return `<tr><th>${lab}</th><td class="n">${f(a)}</td><td class="n">${f(b)} <span class="${d1 > 0 ? 'u' : d1 < 0 ? 'd' : ''}">${AR(d1)}</span></td><td class="n">${f(c)} <span class="${d2 > 0 ? 'u' : d2 < 0 ? 'd' : ''}">${AR(d2)}</span></td></tr>`; };
      return `<table><tr><th></th><th>A מוצא</th><th>B טווח קצר</th><th>Q טווח ארוך</th></tr>${[
        r('תוצר Y', B.YB, S.YB, S.YQ, v => n(v, 0)), r('רמת מחירים P', B.PB, S.PB, S.PQ, v => n(v, 3)), r('ריבית i (= i*)', B.iB, S.iB, S.iQ, v => pc(v, 2)), r('שער ריאלי q', B.qB, S.qB, S.qQ, v => n(v, 3)), r('שער חליפין E', B.EB, S.EB, S.EQ, v => n(v, 3)),
        r('כמות הכסף M', B.MB, S.MB, S.MQ, v => n(v, 0)), r('עודף יצוא X − N', B.NXB, S.NXB, S.NXQ, v => n(v, 0)), r('C + I', B.CIB, S.CIB, S.CIQ, v => n(v, 0))].join('')}</table>`;
    },
    result: [['Y בקצר', 'YB', v => n(v, 0)], ['P בארוך', 'PQ', v => n(v, 3)], ['E בארוך', 'EQ', v => n(v, 3)], ['X − N בארוך', 'NXQ', v => n(v, 0)]],
    idle: S => S.reg === 'f' ? [{ h: 'שער נייד: למה AD יורדת', s: 'P↓ ⇒ <span class="ltr" dir="ltr">(M/P)ˢ↑</span> ⇒ Y↑ (כדי ש-L = <span class="ltr" dir="ltr">(M/P)ˢ</span> כש-i = i*)' }, { h: 'מי מסתגל', s: 'כל פער i ≠ i* ⇒ תנועות הון ⇒ E זז ⇒ q ⇒ X − N ⇒ IS זזה עד i = i*' }] : [{ h: 'שער קבוע: למה AD יורדת', s: 'P↓ ⇒ q = ĒP*/P↑ ⇒ X − N↑ ⇒ Y↑' }, { h: 'מי מסתגל', s: 'כל פער i ≠ i* ⇒ תנועות הון ⇒ הבנק קונה/מוכר מט"ח ⇒ M זז ⇒ LM זזה עד i = i*' }],
    chain(S, B, ch) {
      const fl = S.reg === 'f';
      return ch.map(({ id, d }) => {
        if (id === 'M') return { h: 'שער נייד: מדיניות מוניטרית', s: T(`M{+} ⇒ i{-} ${d > 0 ? 'מתחת' : 'מעל'} ל-i* ⇒ ${d > 0 ? 'הון יוצא' : 'הון נכנס'} ⇒ E{+} ⇒ q{+} ⇒ X − N{+} ⇒ Y{+} ⇒ L{+} ⇒ i חוזר ל-i*`, d), n: 'טווח ארוך: Y חוזר ל-Y_F, ו-P ו-E משתנים באותו אחוז כמו M.' };
        if (id === 'G') return fl ? { h: 'שער נייד: הרחבה פיסקלית', s: T(`G{+} ⇒ Y{+} ⇒ L{+} ⇒ i{+} ${d > 0 ? 'מעל' : 'מתחת ל-'} i* ⇒ ${d > 0 ? 'הון נכנס' : 'הון יוצא'} ⇒ E{-} ⇒ X − N{-} ⇒ Y חוזר ⇒ AD לא זזה`, d), n: 'בדיוק: הירידה בעודף היצוא = ΔG. מדיניות פיסקלית לא אפקטיבית.' } : { h: 'שער קבוע: הרחבה פיסקלית', s: T(`G{+} ⇒ Y{+} ⇒ L{+} ⇒ i{+} ${d > 0 ? 'מעל' : 'מתחת ל-'} i* ⇒ ${d > 0 ? 'הון נכנס ⇒ הבנק קונה' : 'הון יוצא ⇒ הבנק מוכר'} מט"ח ⇒ M{+} ⇒ i חוזר ל-i* ⇒ AD זזה {r+} במכפיל הפשוט ⇒ Y{+}, P{+}`, d), n: 'טווח ארוך: P{+} ⇒ q{-} ⇒ X − N{-} ⇒ Y חוזר ל-Y_F.'.replace(/\{\+\}/g, d > 0 ? '↑' : '↓').replace(/\{-\}/g, d > 0 ? '↓' : '↑') };
        const out_ = d > 0 ? 'הון יוצא' : 'הון נכנס';
        if (id === 'is') return fl ? { h: 'שער נייד: i* משתנה', s: T(`i*{+} ⇒ ${out_} ⇒ E{+} ⇒ q{+} ⇒ X − N{+} ⇒ Y{+} ⇒ L{+} ⇒ i{+} עד i*`, d), n: 'על C ו-I פועלים שני כוחות הפוכים: הריבית הגבוהה מורידה אותם, והתוצר הגבוה מעלה אותם. בנתונים של התרגיל הזה התוצר חזק יותר.' } : { h: 'שער קבוע: i* משתנה', s: T(`i*{+} ⇒ ${out_} ⇒ הבנק ${d > 0 ? 'מוכר' : 'קונה'} מט"ח ⇒ M{-} ⇒ i{+} עד i* ⇒ C{-}, I{-} ⇒ AD זזה {r-} ⇒ Y{-}, P{-} ⇒ q{+}`, d) };
        if (id === 'Eb') return { h: `שער קבוע: ${d > 0 ? 'פיחות (Ē עולה)' : 'ייסוף (Ē יורד)'}`, s: T(`Ē{+} ⇒ q{+} ⇒ X − N{+} ⇒ AD זזה {r+} ⇒ Y{+} ⇒ הבנק ${d > 0 ? 'קונה' : 'מוכר'} מט"ח ⇒ M{+}`, d), n: 'טווח ארוך: P משתנה באותו אחוז כמו Ē, ו-q חוזר.' };
        if (id === 'Ps') return { h: 'המחירים בחו"ל', s: fl ? T('P*{+} ⇒ q{+} לרגע ⇒ E{-} באותו אחוז ⇒ q ו-Y לא משתנים', d) : T('P*{+} ⇒ q{+} ⇒ X − N{+} ⇒ AD זזה {r+} ⇒ Y{+}, P{+}', d) };
        if (id === 'z') return { h: 'פריון', s: T('פריון{+} ⇒ Y_F{+} ⇒ P{-} בטווח הארוך', d) };
        if (id === 'W') return { h: 'השכר הנומינלי', s: T('W{+} ⇒ SRAS זזה {r-} ⇒ Y{-} בטווח הקצר ⇒ בטווח הארוך חוזרים ל-A', d) };
        return { s: id };
      });
    },
    tasks: [
      { q: 'שער נייד. הבנק מגדיל את M ב-20%. בטווח הקצר, לאן יזוזו Y, E ועודף היצוא?', set: { M: 71666 * 1.2 }, vars: [['YB', 'Y'], ['EB', 'E'], ['NXB', 'X − N']] },
      { q: 'שער נייד. G עולה ב-1,000. בטווח הקצר, לאן יזוזו Y ועודף היצוא?', set: { G: 3000 }, vars: [['YB', 'Y'], ['NXB', 'X − N']], why: 'מדיניות פיסקלית לא אפקטיבית בשער נייד: X − N יורד בדיוק ב-ΔG.' },
      { q: 'שער קבוע. G עולה ב-1,000. בטווח הקצר, לאן יזוזו Y ו-M?', from: { reg: 'x' }, set: { G: 3000 }, vars: [['YB', 'Y'], ['MB', 'M']] },
      { q: 'שער קבוע. i* יורד מ-4% ל-3%. בטווח הקצר, לאן יזוזו M, Y ו-P?', from: { reg: 'x' }, set: { is: 3 }, vars: [['MB', 'M'], ['YB', 'Y'], ['PB', 'P']] },
      { q: 'שער נייד. i* עולה ל-5%. בטווח הקצר, לאן יזוזו Y, E ועודף היצוא?', set: { is: 5 }, vars: [['YB', 'Y'], ['EB', 'E'], ['NXB', 'X − N']] }
    ]
  };
  // G is needed by the IS drawing in L10
  { const f = CF.open.compute; CF.open.compute = p => { const S = f(p); S.Gv = p.G; return S; }; }

  /* ---------- put the graphs into the lessons ---------- */
  const FIG = /<figure class="fig">[\s\S]*?<\/figure>/;
  const ph = key => `<div class="dynmount" data-dyn="${key}"></div>`;
  const patch = (lid, key, how, secMatch) => {
    const L = Ls(lid); if (!L) return;
    const idx = secMatch ? L.sections.findIndex(s => s.h.includes(secMatch)) : L.sections.findIndex(s => FIG.test(typeof s.b === 'function' ? s.b() : s.b));
    if (idx < 0) return; const s = L.sections[idx], orig = s.b;
    s.b = () => { const h = typeof orig === 'function' ? orig() : orig; return how === 'replace' ? h.replace(FIG, ph(key)) : h + ph(key); };
    if (!L._dyn) { L._dyn = 1; const prev = L.after; L.after = tc => { if (prev) prev(tc); tc.querySelectorAll('.dynmount').forEach(el => { const c = CF[el.dataset.dyn]; if (c && !el.dataset.done) { el.dataset.done = 1; mount(el, c); } }); }; }
  };

  /* ---------- legends: every symbol in English and what it is in Hebrew ---------- */
  const YF = 'Y<sub>F</sub>';
  const LEG = {
    growth: [[['בפועל', 'התוצר בפועל, שנה אחרי שנה'], ['צמיחה ממוצעת קבועה', 'מה היה קורה אם כל שנה הייתה צומחת בממוצע הנכון']]],
    islm: [
      [['AE', 'ההוצאה המצרפית המתוכננת (Aggregate Expenditure)'], ['45°', 'הקו שבו ההוצאה שווה לתוצר: AE = Y'], ['E', 'שיווי משקל בשוק המוצרים']],
      [['L = <span class="ltr" dir="ltr">(M/P)ᵈ</span>', 'הביקוש לכסף (d = demand): כמה כסף ריאלי הציבור רוצה להחזיק'], ['(M/P)ˢ', 'היצע הכסף הריאלי (s = supply): כמה כסף ריאלי יש במשק. קו אנכי'], ['i', 'הריבית'], ['הנקודה', 'שיווי משקל בשוק הכסף: <span class="ltr" dir="ltr">(M/P)ˢ</span> = <span class="ltr" dir="ltr">(M/P)ᵈ</span>']],
      [['IS', 'כל הצירופים של Y ו-i שבהם שוק המוצרים בשיווי משקל (AE = Y)'], ['LM', 'כל הצירופים של Y ו-i שבהם שוק הכסף בשיווי משקל: <span class="ltr" dir="ltr">(M/P)ˢ</span> = <span class="ltr" dir="ltr">(M/P)ᵈ</span>'], [YF, 'התוצר בתעסוקה מלאה'], ['E', 'שיווי משקל בשני השווקים יחד']]
    ],
    baumol: [
      [['M', 'הכסף המזומן שבידך במשך החודש'], ['ממוצע', 'הכסף הממוצע שבידך: M̄ = Y/2n']],
      [['TC', 'העלות הכוללת (Total Cost) = עמלות + ריבית שהפסדת'], ['n', 'מספר המשיכות בחודש'], ['n*', 'מספר המשיכות הכי זול לפי הנוסחה']]
    ],
    ad: [
      [['IS', 'שיווי משקל בשוק המוצרים'], ['LM(P)', 'שיווי משקל בשוק הכסף, ברמת המחירים P הנוכחית'], ['E', 'שיווי משקל בשני השווקים']],
      [['AD', 'הביקוש המצרפי (Aggregate Demand): כמה תוצר מבוקש בכל רמת מחירים P'], ['E', 'הנקודה על AD ברמת המחירים הנוכחית']]
    ],
    labor: [
      [['L<sub>d</sub>', 'הביקוש לעבודה (d = demand): כמה עובדים הפירמות רוצות'], ['L<sub>s</sub>', 'היצע העבודה (s = supply): כמה אנשים רוצים לעבוד'], ['W/P', 'השכר הריאלי'], ['E*', 'שיווי משקל בשוק העבודה (תעסוקה מלאה)'], ['הקו האדום', 'אבטלה: יותר אנשים רוצים לעבוד ממה שהפירמות רוצות']],
      [['SRAS', 'ההיצע המצרפי בטווח הקצר (Short Run Aggregate Supply), כשהשכר W קבוע'], ['LRAS', 'ההיצע המצרפי בטווח הארוך (Long Run): קו אנכי בתעסוקה מלאה']]
    ],
    gen: [
      [['AD', 'הביקוש המצרפי'], ['SRAS', 'ההיצע המצרפי בטווח הקצר'], ['SRAS (Q)', 'ההיצע בטווח הקצר אחרי שהשכר W התעדכן'], ['LRAS', 'ההיצע בטווח הארוך (תעסוקה מלאה)'], ['A', 'נקודת המוצא'], ['B', 'אחרי השינוי, בטווח הקצר'], ['Q', 'בטווח הארוך']],
      [['IS', 'שיווי משקל בשוק המוצרים'], ['LM (B)', 'שוק הכסף ברמת המחירים של B'], ['LM (Q)', 'שוק הכסף ברמת המחירים של Q'], ['A, B, Q', 'אותן נקודות כמו בגרף AD-AS']]
    ],
    fx: [[['S = X$ + F', 'היצע מטבע חוץ (Supply): יצואנים ותנועות הון שמביאים דולרים'], ['D = N$', 'ביקוש למטבע חוץ (Demand): יבואנים שצריכים דולרים'], ['E', 'שער החליפין: שקלים לדולר'], ['Ē', 'שער חליפין קבוע שהבנק המרכזי שומר עליו'], ['הקו האדום', 'הפער שהבנק המרכזי סוגר בקנייה או מכירה של דולרים']]],
    band: [[['E', 'שער החליפין'], ['עליון / תחתון', 'גבולות הרצועה: השער חייב להישאר ביניהם'], ['אמצע', 'השער המרכזי של הרצועה']]],
    parity: [[['a, b', 'שתי המדינות'], ['השקעה', 'כמה מרוויח מי ששם כסף בכל מדינה'], ['הלוואה', 'כמה עולה ללוות בכל מדינה']]],
    open: [
      [['AD', 'הביקוש המצרפי'], ['SRAS', 'ההיצע המצרפי בטווח הקצר'], ['SRAS (Q)', 'ההיצע בטווח הקצר אחרי שהשכר התעדכן'], ['LRAS', 'ההיצע בטווח הארוך'], ['A', 'נקודת המוצא'], ['B', 'אחרי השינוי, בטווח הקצר'], ['Q', 'בטווח הארוך']],
      [['IS (B)', 'שיווי משקל בשוק המוצרים בנקודה B'], ['LM (B)', 'שיווי משקל בשוק הכסף בנקודה B: <span class="ltr" dir="ltr">(M/P)ˢ</span> = <span class="ltr" dir="ltr">(M/P)ᵈ</span>'], ['i*', 'הריבית בעולם. עם תנועות הון חופשיות הריבית במשק שווה לה'], ['A, B', 'אותן נקודות כמו בגרף AD-AS']]
    ]
  };
  Object.entries(LEG).forEach(([k, arr]) => arr.forEach((l, i) => { if (CF[k] && CF[k].panels[i]) CF[k].panels[i].leg = l; }));

  patch(1, 'growth', 'append', 'אחוז שינוי');
  patch(2, 'islm', 'replace');
  patch(3, 'baumol', 'replace');
  patch(4, 'ad', 'replace');
  patch(5, 'labor', 'replace');
  patch(6, 'gen', 'replace');
  patch(8, 'fx', 'replace');
  patch(9, 'band', 'replace');
  patch(9, 'parity', 'append', 'שוויון ריביות');
  patch(10, 'open', 'append', 'שער קבוע');
})();
