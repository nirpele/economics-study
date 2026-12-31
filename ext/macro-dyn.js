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
    'x:שנה': 'השנה', 'y:התוצר': 'רמת התוצר (מדד, שנת המוצא = 100)', 'y:תשואה %': 'התשואה השנתית במונחי המטבע של מדינה a (%)', 'x:איפה': 'איפה משקיעים', 'L|Y': ['', 'התוצר שמייצרים L עובדים (Y)']
  });

  /* ---------- styles ---------- */
  document.head.insertAdjacentHTML('beforeend', `<style>
  .dyn{position:relative;background:var(--panel);border:1px solid var(--line);border-radius:14px;padding:14px 16px;margin:16px 0;box-shadow:var(--shadow)}
  .mj{margin:16px 0}.mj>.dyn{margin:8px 0}.mj-t{display:flex;flex-wrap:wrap;gap:6px}
  .mj-t button{flex:1 1 auto;min-height:46px;border:1.5px solid var(--line);background:var(--panel);color:var(--ink);border-radius:11px;padding:6px 12px;font-size:15px}
  .mj-t button.on{background:var(--brand);border-color:var(--brand);color:var(--panel);font-weight:700}
  .dyn-h{display:flex;flex-wrap:wrap;align-items:baseline;gap:4px 12px;margin-bottom:6px}
  .dyn-h b{font-size:18px}
  .dyn .small{font-size:14px;color:var(--muted)}
  .dyn-intro{font-size:15px;margin:4px 0 8px}
  .dyn-bar{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
  .dyn-bar .btn{font-size:14px;padding:6px 11px}
  .dyn-bar .pr-g{flex:0 0 100%;font-size:14px;color:var(--muted);margin-top:4px}
  .dyn-bar .btn.on{border-color:var(--accent);box-shadow:0 0 0 2px var(--accent) inset}
  .dyn-ctrls{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:2px 18px;margin:6px 0}
  .dyn details{border:1px solid var(--line);border-radius:10px;padding:4px 10px;margin:6px 0;background:var(--bg)}
  .dyn details>summary{cursor:pointer;font-weight:600;font-size:15px;padding:4px 0}
  .dyn .sts input[type=range]{direction:ltr;height:28px}
  .dyn .sts small{display:block;color:var(--muted);font-size:12.5px;line-height:1.4}
  .dyn .sts.chg label span{color:var(--accent);font-weight:700}
  .sts label .mh-q{margin-inline-end:auto}
  .dyn-eq{background:var(--code);border-radius:10px;padding:8px 12px;margin:8px 0;font-size:15px;line-height:1.9}
  .dyn-eq div{margin:2px 0}
  .dyn-tip{position:absolute;z-index:40;width:max-content;max-width:min(350px,calc(100vw - 16px));direction:rtl;text-align:right;background:var(--ink);color:var(--panel);padding:8px 12px;border-radius:10px;font-size:14.5px;line-height:1.55;box-shadow:0 6px 20px rgba(0,0,0,.28);pointer-events:none}
  .dyn-tip b{display:block;margin-bottom:2px}
  .dyn-tip .cal{direction:ltr;text-align:left;font-family:"Cambria Math","Times New Roman",serif;font-size:15.5px;line-height:1.5;margin:3px 0}
  .dyn-tip .tw{margin-top:6px}.dyn-tip hr{border:0;border-top:1px solid currentColor;opacity:.35;margin:8px 0}
  .dyn-un{direction:rtl;display:flex;flex-wrap:wrap;gap:8px 12px;border-top:1px solid var(--line);margin-top:6px;padding:8px 2px 4px}
  .dyn-un .dyn-ch{margin:0;flex:1 1 100%;min-width:0;padding-inline-start:9px;border-inline-start:3px solid var(--pc,var(--idealine))}
  .dyn-tiph{font-size:13px;color:var(--muted);margin:-4px 4px 4px}
  .dyn-leg{font-size:14px;line-height:1.7;margin:6px 6px 2px;color:var(--ink)}
  .dyn-leg .k{font-weight:700;font-family:"Cambria Math","Times New Roman",serif}
  .dyn-figs{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;margin:10px 0}
  .dyn .axnote{display:none!important}.dyn .dyn-figs{gap:4px}.dyn .dyn-fig{padding:2px 6px}
  .dyn-fig{border:1px solid var(--line);border-radius:12px;padding:6px 8px;background:var(--panel)}
  .dyn-fig .ft{font-weight:600;font-size:15px;margin:2px 4px}
  .dyn-fig svg{width:100%;height:auto;max-width:none;display:block;margin:0 auto;touch-action:pan-y}
  @media (min-width:640px){.dyn-fig svg{max-height:max(360px,62vh)}}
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
  .dyn-ch .dyn-chip{white-space:normal}.dyn-ch{margin:12px 0}
  @media (max-width:640px){.dyn-un .dyn-row{flex-wrap:nowrap!important;overflow-x:auto;padding-bottom:4px}.dyn-un .dyn-row>*{flex:none}.dyn-un .dyn-chip{white-space:nowrap!important}}
  @media (max-width:640px){.dyn-ch .dyn-row{gap:5px 2px}.dyn-ch .dyn-chip{padding:3px 8px;font-size:14px;min-height:34px;gap:4px}.dyn-ch .dyn-chip i{width:15px;height:15px;font-size:11px;border:0;line-height:15px}.dyn-ch .dyn-sep{font-size:13px}}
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
  .dyn-fig .ft{display:flex;align-items:center;justify-content:space-between;gap:8px}
  .fz{flex:none;min-height:36px;border:1px solid var(--line);border-radius:9px;background:var(--bg);color:var(--brand);font-size:13px;font-weight:600;padding:2px 10px;white-space:nowrap}
  .dyn-stg{padding:6px 0 8px;border-bottom:1px solid var(--line);margin-bottom:4px}
  .stg-b{display:grid;grid-template-columns:repeat(4,minmax(0,1fr));gap:5px}
  .stg-b button{min-height:46px;border:1.5px solid var(--pc,var(--line));background:var(--panel);color:var(--ink);border-radius:10px;font:inherit;font-size:14.5px;line-height:1.25;padding:4px}
  .stg-b button.on{background:var(--pc,var(--brand));border-color:var(--pc,var(--brand));color:var(--panel);font-weight:700}
  .stg-t{font-size:15px;margin:8px 2px 6px;line-height:1.5}
  .stg-v{display:flex;flex-wrap:wrap;gap:5px}.stg-v span{border:1px solid var(--line);border-radius:8px;padding:2px 8px;font-size:14.5px;font-variant-numeric:tabular-nums;white-space:nowrap}
  .stg-v i{font-style:normal;font-weight:800}.stg-v .u{color:var(--ok)}.stg-v .d{color:var(--bad)}
  .big .fz{background:var(--brand);color:var(--panel)}.fs{overflow-x:auto;direction:ltr}
  .dyn-figs .big svg{max-height:max(400px,calc(100vh - 170px))}
  @media (max-width:639px){.dyn-figs .big svg{width:170%;max-height:none}}
  </style>`);

  /* ---------- helpers ---------- */
  const n = (v, d = 2) => stF(v, d);
  const pc = (v, d = 2) => isFinite(v) ? (+(v * 100).toFixed(d)) + '%' : '—';
  let SAME = true;
  const nm0 = () => SAME ? 'נקודת המוצא' : 'נקודת המוצא (לפני השינוי)';
  const nm1 = () => SAME ? 'שיווי המשקל (עוד לא שינית כלום)' : 'הנקודה החדשה (אחרי השינוי)';
  const tp = (name, pairs) => `<b>${name}</b>` + pairs.map(([k, v]) => `<div><bdi dir="ltr">${k} = ${v}</bdi></div>`).join('');
  const tpw = (name, calc, why) => `<b>${name}</b>${calc.map(x => `<div class="cal">${x}</div>`).join('')}<div class="tw">${why}</div>`;
  // the state of the view (which guide lines are shown, zoom). mount() points it at the graph being drawn
  let VS = MK.newState();
  // origin and after-the-change points of a two-point graph
  const ends = (K, bx, by, sx, sy, fx, fy, nx, ny, nmA) => K.pt('b', bx, by, VS.same ? 'E' : 'לפני', fx(bx), fy(by), tp(nm0(), [[nx, fx(bx)], [ny, fy(by)]])).pt('s', sx, sy, nmA || 'אחרי', fx(sx), fy(sy), tp(nm1(), [[nx, fx(sx)], [ny, fy(sy)]]));
  const NA = 'A: נקודת המוצא (לפני השינוי)', NB = 'B: אחרי השינוי, בטווח הקצר', NQ = 'Q: בטווח הארוך';
  const sg = (v, d = 2) => v < 0 ? ` - ${n(-v, d)}` : ` + ${n(v, d)}`;
  const tol = (a, b) => 1e-6 * Math.max(1, Math.abs(a), Math.abs(b));
  const dirOf = (now, was) => !isFinite(now) || !isFinite(was) ? 0 : now > was + tol(now, was) ? 1 : now < was - tol(now, was) ? -1 : 0;
  const AR = d => d > 0 ? '↑' : d < 0 ? '↓' : '=';
  // template: {+} = same direction as the cause, {-} = opposite
  const T = (tpl, d) => tpl.replace(/\{\+\}/g, d > 0 ? '↑' : '↓').replace(/\{-\}/g, d > 0 ? '↓' : '↑').replace(/\{w\+\}/g, d > 0 ? 'עולה' : 'יורד').replace(/\{w-\}/g, d > 0 ? 'יורד' : 'עולה').replace(/\{r\+\}/g, d > 0 ? 'ימינה' : 'שמאלה').replace(/\{r-\}/g, d > 0 ? 'שמאלה' : 'ימינה');
  // keep "Y↑" together in right-to-left text: wrap word+arrow in an isolate (ltr for Latin, rtl for Hebrew)
  const colorArrows = s => s.replace(/<span class="ltr" dir="ltr">(\(M\/P\)[\u02e2\u1d48])([↑↓]?)<\/span>([↑↓]?)/g, (m, t, a, b) => (a || b) ? t + a + b : m).replace(/(\(M\/P\)[\u02e2\u1d48]|\(W\/P\)\*|[^\s⇒(),<>]*)([↑↓])/g, (m, w, a) => `<bdi dir="${/[\u0590-\u05FF]/.test(w) ? 'rtl' : 'ltr'}">${w}<span class="${a === '↑' ? 'u' : 'd'}">${a}</span></bdi>`);
  const D = '&#36;';
  const subs = s => s.replace(/\b(P|W|I|X)_([XYTM])\b(?![^<]*>)/g, '<bdi dir="ltr">$1<sub>$2</sub></bdi>');
  // comparisons like "K' < K" read backwards inside Hebrew text: isolate them left-to-right
  const bx = t => String(t).replace(/([A-Za-z][A-Za-z0-9'’*_+\-−·/ ]*?)\s([<>])\s([A-Za-z0-9'’]+(?:[.,][0-9]+)*)/g, (m, a, op, b) => `<bdi dir="ltr" style="white-space:nowrap">${a} ${op === '<' ? '&lt;' : '&gt;'} ${b}</bdi>`);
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
  /* the point K: IS moved, and the interest rate has not reacted yet. Shown only when it is not the final point */
  const kPt = (S, B) => { const y = S.K * (S.A - S.R * B.i); return !B.trap && Math.abs(y / B.Y - 1) > 1e-4 && Math.abs(y / S.Y - 1) > 1e-4 ? y : NaN; };
  const putK = (K, S, B) => { const y = kPt(S, B); if (isFinite(y)) K.pt('m', y, B.i, 'K', n(y, 0), pc(B.i, 2), 'K'); return isFinite(y) && Math.abs(S.mp - B.mp) < 1e-9 && Math.abs(S.K - B.K) < 1e-9 ? "אחרי (\u2066K'\u2069)" : 'אחרי'; };
  const isI = (S, Y) => S.R > 0 ? (S.A - (1 - S.MPE) * Y) / S.R : NaN;
  const lmI = (p, S, Y) => Math.max(0, (p.L0 + p.k * Y - S.mp) / p.h);

  /* ---------- the widget engine ---------- */
  /* the explanation of a point: opens with the mouse, or with a tap that keeps it open. The same box for the models and for the question pages */
  const TP = document.createElement('div'); TP.className = 'dyn-tip'; TP.hidden = true; TP.setAttribute('role', 'tooltip'); document.body.appendChild(TP); let pinned = false;
  const hideTip = () => { TP.hidden = true; pinned = false; };
  const showTip = el => {
    TP.innerHTML = el.dataset.tip; TP.hidden = false;
    const c = (el.querySelector('circle') || el).getBoundingClientRect(), w = TP.offsetWidth, h = TP.offsetHeight, vw = document.documentElement.clientWidth, mid = c.left + c.width / 2;
    const up = c.top - h - 12, dn = c.bottom + 12; let x = mid - w / 2, y = up >= 8 ? up : dn;
    if (up < 8 && dn + h > innerHeight - 8) { if (mid + 20 + w < vw - 8) x = mid + 20; else if (mid - 20 - w > 8) x = mid - 20 - w; y = up < 8 && x === mid - w / 2 ? dn : Math.max(8, Math.min(innerHeight - h - 8, c.top - h / 2)); }
    TP.style.left = Math.max(8, Math.min(vw - w - 8, x)) + scrollX + 'px'; TP.style.top = y + scrollY + 'px';
  };
  const ptOf = e => e.target.closest && e.target.closest('.dyn-figs [data-tip],.ql-fig [data-tip]');
  document.addEventListener('mouseover', e => { const t = ptOf(e); if (t && !pinned) showTip(t); });
  document.addEventListener('mouseout', e => { const t = ptOf(e); if (t && !pinned && !(e.relatedTarget && t.contains(e.relatedTarget))) hideTip(); });
  document.addEventListener('click', e => { const t = ptOf(e); if (t) { showTip(t); pinned = true; } else hideTip(); });
  window.addEventListener('hashchange', hideTip);

  function mount(host, cfg) {
    const key = Object.keys(CF).find(k => CF[k] === cfg) || '';
    const all = cfg.params.flatMap(g => g.items);
    const def = {}; all.forEach(q => def[q.id] = q.val);
    if (cfg.fixBase) cfg.fixBase(def);
    let P = { ...def }, base = { ...def }, B = cfg.compute(base), lastPreset = -1; const vs = MK.newState({ h: window.MDYN.hgt(cfg.panels.length) });
    const shown = q => !(ds && ds.hide && ds.hide.includes(q.id)) && (!q.show || q.show(P));
    const hq = (id, lab) => { const h = MH.param(key, id); return h ? MH.q(lab, MH.two(h)) : ''; };
    const ctrl = q => { const z = { ...q, label: q.label + '</span>' + hq(q.id, q.label) + '<span>' }; return q.opts ? stSelect(z) : stSlider(z); };
    host.className = 'dyn';
    let PR = cfg.presets, TK = cfg.tasks; // cfg.forDs: the same changes and exercises, in the numbers of the exam
    const presetBar = () => PR.map((pr, k) => `${pr.g ? `<b class="pr-g">${pr.g}</b>` : ''}<button class="btn" data-pr="${k}">${pr.t}</button>`).join('');
    const tasksHtml = () => TK.map((tk, k) => `<div class="dyn-task" data-tk="${k}"><div class="q">${k + 1}. ${M(tk.q)}</div><div>${tk.vars.map(([key, lab]) => `<span class="pv" data-k="${key}">${M(lab)}: <button data-v="1">↑</button><button data-v="0">=</button><button data-v="-1">↓</button></span>`).join('')}</div><button class="btn pri chk">בדוק על הגרף</button><div class="out"></div></div>`).join('');
    const DS = window.MDYN.DS[key] || []; let ds = null, solo = false;
    host.innerHTML = `<button type="button" class="dyn-h dyn-fold" data-a="fold" aria-expanded="true"><b>🎛 ${cfg.title.replace('גרף דינמי: ', '').replace(/(AD-AS|IS-LM)/, '<bdi dir="ltr" style="white-space:nowrap">$1</bdi>')}</b><span class="fi"></span></button><div class="dyn-all">
      ${DS.length ? `<label class="dyn-ds"><span>הנתונים מתוך:</span><select data-ds><option value="">הדוגמה מהשיעור</option>${[['מבחנים', DS.filter(d => d.ex)], ['תרגול', DS.filter(d => !d.ex)]].map(([g, l]) => l.length ? `<optgroup label="${g}">${l.map(d => `<option value="${d.id}">${d.t}</option>`).join('')}</optgroup>` : '').join('')}</select></label>` : ''}
      <details class="dyn-sec" data-sec="data"><summary>📋 הנתונים</summary><div class="dyn-data"></div></details><div class="dyn-ask"></div>
      <button class="btn dyn-solo" data-a="solo"></button>
      <div class="dyn-open">
      ${cfg.presets ? `<details class="only0"><summary>🧪 מה קורה אם…</summary><div class="dyn-bar dyn-prs">${presetBar()}</div></details>` : ''}
      ${cfg.params.map((g, k) => `<details class="dyn-grp"><summary>🎚 ${g.t}</summary><div class="dyn-ctrls">${g.items.map(ctrl).join('')}</div></details>`).join('')}
      <div class="dyn-gt"><button class="btn" data-a="reset">↺ איפוס</button><button class="btn" data-a="rebase">📌 המשך מכאן</button> ${MH.q('המשך מכאן', '<p>המצב הנוכחי הופך ל"לפני" (הקו הרציף). השינוי הבא נמדד ממנו. שימושי כשבודקים שני שינויים בזה אחר זה.</p>')}</div>
      <details class="dyn-sec" data-sec="figs"><summary>📈 ${cfg.panels.length > 1 ? 'הגרפים' : 'הגרף'}</summary>${cfg.stage ? '<div class="dyn-stg" hidden></div>' : ''}<div class="dyn-figs"></div><div class="dyn-cap">קו רציף: לפני. קו מקווקו: אחרי.${cfg.course ? '' : ' לחץ על נקודה בגרף (או עבור עליה עם העכבר) כדי לראות את החישוב וההיגיון.'}</div></details>
      ${cfg.course ? '<details class="dyn-sec dyn-chw" data-sec="chain"><summary>➜ מודל החצים</summary><div class="dyn-chain"></div></details>' : ''}
      <details><summary>🧮 הפתרון, שלב אחר שלב</summary><div class="dyn-eq"></div></details>
      <details><summary>📊 המספרים</summary><div class="dyn-tab"></div></details>
      ${cfg.tasks ? `<details class="dyn-tasks only0"><summary>✍ תרגול: לאן כל משתנה יזוז?</summary><div class="dyn-tks">${tasksHtml()}</div></details>` : ''}</div>${cfg.forDs ? '<details class="dyn-sec dyn-qs" data-sec="qs" hidden><summary>📝 השאלות מהמבחן</summary><div class="dyn-ask"></div></details>' : ''}</div>`;
    const q$ = s => host.querySelector(s), q$$ = s => [...host.querySelectorAll(s)];
    let stg = ''; // the stage that is shown: all, or one of k, s, q
    let big = -1; // the graph that is shown large
    const sync = () => {
      all.forEach(q => {
        const el = q$(`[data-p="${q.id}"]`); if (!el) return; const box = el.closest('.sts');
        box.style.display = shown(q) ? '' : 'none';
        if (String(el.value) !== String(P[q.id])) el.value = P[q.id];
        const o = q$(`output[data-o="${q.id}"]`); if (o) { const f = q.fmt ? q.fmt(+P[q.id]) : n(+P[q.id], 4); o.textContent = ds ? (+(+P[q.id]).toFixed(4)).toLocaleString('en-US', { maximumFractionDigits: 4 }) + (/%/.test(f) ? '%' : '') : f; }
        box.classList.toggle('chg', !q.opts && Math.abs(P[q.id] - base[q.id]) > 1e-12);
      });
      cfg.params.forEach((g, k) => { q$$('.dyn-grp')[k].hidden = !g.items.some(shown); });
    };
    const chainHtml = (list) => list.map(c => {
      const steps = c.s.split('⇒').map(x => x.trim()).filter(Boolean);
return `<div class="dyn-ch">${c.h ? `<div class="ttl">${M(bx(c.h))}</div>` : ''}${MH.line(steps, x => subs(colorArrows(M(bx(stepFix(x))))))}${c.n ? `<div class="nt">${M(bx(c.n))}</div>` : ''}</div>`;
    }).join('');
    // the arrow model of one graph, right under it: the stages in the order of the points on the graph, across the page. pn.flow is in macro-why.js
    const arrowsUnder = (pn, pi, S, list) => {
      const l = pn.flow ? pn.flow(S, B, P, base, list) : list.length ? (pi ? [] : list) : pi ? [] : cfg.idle(S);
      const only = { k: 'mk', s: 's', q: 'lq' }[vs.stage], l2 = only && l ? l.filter(c => !c.k || only.includes(c.k)) : l;
      return l2 && l2.length ? `<div class="dyn-un">${l2.map(c => chainHtml([c]).replace('class="dyn-ch"', `class="dyn-ch"${c.k ? ` style="--pc:${MK.COL[c.k]}"` : ''}`)).join('')}</div>` : '';
    };
    const changed = () => all.filter(q => !q.opts && Math.abs(P[q.id] - base[q.id]) > 1e-12).map(q => ({ id: q.id, d: Math.sign(P[q.id] - base[q.id]) }));
    // the solution: all the steps one under the other, without the change or with it (macro-data.js)
    let sv = 'b', had = false; const opened = new Set();
    const solRes = S => (cfg.result || []).length ? `<div class="sl-r"><b>לפני ⬅ אחרי</b>${cfg.result.map(([lab, k, f]) => { const d = dirOf(S[k], B[k]); return `<div><span><bdi dir="${/[\u05d0-\u05ea]/.test(lab) ? 'rtl' : 'ltr'}">${M(lab)}</bdi></span><span>${d ? `<bdi dir="ltr">${f(B[k])}</bdi> ⬅ <b><bdi dir="ltr">${f(S[k])}</bdi></b> <span class="${d > 0 ? 'u' : 'd'}">${AR(d)}</span>` : `<bdi dir="ltr">${f(S[k])}</bdi> (לא השתנה)`}</span></div>`; }).join('')}</div>` : '';
    const drawSol = (S, list) => {
      const ch = changed(); if (!!ch.length !== had) { had = !!ch.length; sv = had ? 'a' : 'b'; }
      const txt = q => { const f = v => { const z = q.fmt ? String(q.fmt(+v)) : n(+v, 4); return ds ? (+(+v).toFixed(4)).toLocaleString('en-US', { maximumFractionDigits: 4 }) + (/%/.test(z) ? '%' : '') : z; }; return `${M((ds && ds.lab && ds.lab[q.id]) || q.label.replace(/\s*\([\d,]+ (בדוגמה|במקור)\)/, ''))}: <b><bdi dir="ltr">${f(base[q.id])}</bdi> ⬅ <bdi dir="ltr">${f(P[q.id])}</bdi></b>`; };
      const mv = [...new Set((list || []).flatMap(c => c.s.split('⇒').map(x => x.trim()).filter(x => /^(IS|LM|AE|AD|SRAS|LRAS)\s.*זז/.test(x)).map(x => /^טווח ארוך/.test(c.h || '') ? x + ' (רק בטווח הארוך)' : x)))];
      q$('.dyn-eq').innerHTML = window.MDYN.solHtml(cfg, S, P, ds, { view: sv, two: ch.length > 0, opened, S0: B, P0: base, pick: cfg.presets && (!ds || cfg.forDs) ? presetBar() : '', what: ch.map(c => txt(all.find(q => q.id === c.id))).join('<br>'), move: mv.map(x => `<bdi dir="rtl">${M(bx(x))}</bdi>`).join('. '), res: ch.length ? solRes(S) : '', quick: ch.length && cfg.quick && cfg.quick(S, B, ch, P, base) });
    };
    const draw = () => {
      sync();
      const S = cfg.compute(P);
      q$('.dyn-data').innerHTML = window.MDYN.dataHtml(cfg, P, base, ds);
      VS = vs; vs.near = false;
      SAME = !changed().length && all.every(q => !q.opts || String(P[q.id]) === String(base[q.id])); hideTip(); vs.same = SAME;
      const sx = big < 0 ? 0 : (q$('.big .fs') || {}).scrollLeft || 0;
      const vw = innerWidth, vh = innerHeight, cl = (v, a, b) => Math.round(Math.max(a, Math.min(b, v)));
      const ch = changed(), list = ch.length ? cfg.chain(S, B, ch, P, base) : [];
      if (cfg.stage) { // the stages of a change, one at a time or all together
        const box = q$('.dyn-stg'); box.hidden = !ch.length; vs.stage = ch.length ? stg : '';
        if (ch.length) box.innerHTML = `<div class="stg-b" role="group" aria-label="איזה שלב להציג">${[['', 'הכול יחד', ''], ['k', 'קצר, P ישן', "A'"], ['s', 'קצר, P חדש', 'B'], ['q', 'טווח ארוך', 'Q']].map(([k, t, p]) => `<button type="button" data-stg="${k}" class="${stg === k ? 'on' : ''}" aria-pressed="${stg === k}"${k ? ` style="--pc:${MK.COL[k]}"` : ''}>${t}${p ? ` <bdi dir="ltr">${p}</bdi>` : ''}</button>`).join('')}</div>${stg ? cfg.stage(S, B, stg, ch, P, base) : ''}`;
      }
      const figs = cfg.panels.map((pn, pi) => { // a graph opens large: about half of the screen's height, and most of it when enlarged. The drawing gets that shape, so the curves are far apart
        const bg = pi === big; vs.pi = pi; vs.why = pn.why ? pn.why(S, B, P, base) : null;
        if (vw < 640) { vs.w = bg ? 540 : 400; vs.h = bg ? cl(vh * 0.62, 400, 560) : cl(vh * 0.52, 340, 470); }
        else { vs.w = 760; vs.h = bg ? 460 : 400; }
        return MK.thin(MK.draw(vs, () => pn.draw(S, B, P, base)), vw < 640 && !bg ? 0.7 : 0.55) + '</div>' + MK.chips(vs); });
      q$('.dyn-figs').innerHTML = cfg.panels.map((pn, pi) => `<div class="dyn-fig${pi === big ? ' big' : ''}"><div class="ft"><span>${pn.t.replace(/^(AD-AS|IS-LM)/, '<bdi dir="ltr" class="nogl">$1</bdi>')}${window.MDYN.help(key, pi)}</span><button type="button" class="fz" data-big="${pi}" aria-pressed="${pi === big}">${pi === big ? '− הקטן' : '+ הגדל'}</button></div><div class="fs">${figs[pi]}${cfg.course ? '' : arrowsUnder(pn, pi, S, list)}</div>`).join('') + (S.warn && !cfg.course ? `<div class="dyn-note">${M(S.warn)}</div>` : '');
      if (sx) q$('.big .fs').scrollLeft = sx;
      q$('.dyn-tab').innerHTML = window.MDYN.tabHtml(cfg, S, B, SAME);
      MK.sync(host, vs);
      drawSol(S, list);
      if (cfg.course) q$('.dyn-chw .dyn-chain').innerHTML = `${ch.length ? chainHtml(list) + solRes(S) : `${chainHtml(cfg.idle(S))}`}${S.warn ? `<div class="dyn-note">${M(S.warn)}</div>` : ''}`;
      q$$('[data-pr]').forEach(b => b.classList.toggle('on', +b.dataset.pr === lastPreset));
      return S;
    };
    const setFrom = (from) => { P = { ...def, ...(ds ? ds.p : {}), ...(from || {}) }; if (cfg.fixBase) cfg.fixBase(P); base = { ...P }; B = cfg.compute(base); };
    // load the numbers of an exam question: the equations, the sliders, the graph and the solution all follow
    const nice = v => { const p = Math.pow(10, Math.floor(Math.log10(v))), f = v / p; return (f < 1.5 ? 1 : f < 3.5 ? 2 : f < 7.5 ? 5 : 10) * p; };
    const load = (id, openQ) => {
      ds = DS.find(d => d.id === id) || null; solo = !!ds && !cfg.forDs; lastPreset = -1; setFrom(); const sl = q$('[data-ds]'); if (sl) sl.value = ds ? id : '';
      host.classList.toggle('is-ds', !!ds && !cfg.forDs);
      if (cfg.forDs) { const f = ds ? cfg.forDs({ ...base }, ds) : cfg; PR = f.presets; TK = f.tasks; q$('.dyn-prs').innerHTML = presetBar(); q$('.dyn-tks').innerHTML = tasksHtml(); } host.classList.toggle('is-nos', !!P.nos);
      all.filter(q => !q.opts).forEach(q => {
        const el = q$(`[data-p="${q.id}"]`), lb = el.closest('.sts').querySelector('label span'); if (!lb.dataset.o) lb.dataset.o = lb.innerHTML;
        lb.innerHTML = !ds ? lb.dataset.o : (ds.lab && ds.lab[q.id]) || q.label.replace(/\s*\([\d,]+ (בדוגמה|במקור)\)/, '');
        let a = q.min, b = q.max, st = q.step; const v = +P[q.id];
        if (ds && Math.abs(v - q.val) > 1e-9) { const ref = Math.abs(v) || Math.abs(ds.p.G || 100); st = nice(ref / 100); const k = v ? Math.min(45, Math.floor(Math.abs(v) / st - 1e-9)) : 0; a = v < 0 ? v - 90 * st : !v && cfg.forDs && q.id === 'As' ? -60 * st : v - k * st; b = v + 60 * st; if (q.id === 'c') b = Math.min(b, 0.92 - (ds.p.iy || 0)); }
        el.min = a; el.max = b; el.step = st; el.value = v;
      });
      q$('.dyn-ask').innerHTML = ds && !cfg.forDs ? '' : cfg.find ? `<b>מה למצוא:</b> ${M(cfg.find)}` : '';
      const qb = q$('.dyn-qs'); if (qb) { qb.hidden = !ds; qb.open = !!openQ; }
      if (ds && ds.qs.length) { const h = q$(qb ? '.dyn-qs .dyn-ask' : '.dyn-ask'); h.innerHTML = qb ? '' : `<b>${ds.ex ? 'השאלות מהמבחן' : 'השאלה'}:</b>`; ds.qs.forEach((qid, k) => { const z = window.QL.findQ(window.COURSE, qid); if (!z) return; const d = document.createElement('details'); d.innerHTML = `<summary>${z.src || 'שאלה ' + (k + 1)}</summary>`; d.addEventListener('toggle', () => { if (d.open && !d.dataset.on) { d.dataset.on = 1; d.appendChild(renderQuestion(z, k, { fresh: true, label: 'נסה לפתור' })); } }); h.appendChild(d); if (openQ === qid || ds.qs.length === 1) d.open = true; }); }
      setSolo(); draw();
    };
    // every part opens and closes; a lesson always starts with every part closed, the same on every device
    const fold = shut => { q$('.dyn-all').hidden = shut; const b = q$('.dyn-fold'); b.setAttribute('aria-expanded', !shut); b.querySelector('.fi').textContent = shut ? '▼ פתח' : '▲ סגור'; };
    fold(false);
    const setSolo = () => { q$('.dyn-open').hidden = solo; q$('.dyn-solo').innerHTML = solo ? '👀 הראה את הגרף והפתרון' : '✍ לפתור לבד קודם (הסתר את הגרף)'; q$('.dyn-solo').classList.toggle('pri', solo); };
    host.addEventListener('toggle', e => { const d = e.target; if (d.matches && d.matches('.so-s') && d.isConnected) { if (d.open) opened.add(d.dataset.k); else opened.delete(d.dataset.k); const a = q$('[data-so]'); if (a) a.textContent = q$$('.dyn-eq .so-s').every(x => x.open) ? 'סגור הכול' : 'פתח הכול'; } }, true);
    host.addEventListener('change', e => { if (e.target.dataset.ds !== undefined) load(e.target.value); });
    host.addEventListener('input', e => {
      const el = e.target.closest('[data-p]'); if (!el) return; const q = all.find(x => x.id === el.dataset.p);
      if (q.opts && q.live) { P[q.id] = base[q.id] = el.value; B = cfg.compute(base); }
      else if (q.opts) { setFrom({ ...(q.keep ? Object.fromEntries(q.keep.map(k => [k, P[k]])) : {}), [q.id]: el.value }); lastPreset = -1; }
      else P[q.id] = +el.value;
      draw();
    });
    MK.bind(host, vs, () => draw());
    host.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b || !host.contains(b)) return;
      if (b.dataset.big !== undefined) { // one graph at a time is large; the others stay next to it
        big = +b.dataset.big === big ? -1 : +b.dataset.big; draw(); const f = q$$('.dyn-fig')[+b.dataset.big], sc = f.querySelector('.fs'); sc.scrollLeft = (sc.scrollWidth - sc.clientWidth) / 2;
        f.querySelector('.fz').focus({ preventScroll: true }); const y = f.getBoundingClientRect(); if (y.top < 110 || y.top > innerHeight - 200) f.scrollIntoView({ block: 'center' }); return; }
      if (b.dataset.pr !== undefined) { const pr = PR[+b.dataset.pr]; setFrom(pr.from); Object.assign(P, typeof pr.set === 'function' ? pr.set(P) : pr.set); lastPreset = +b.dataset.pr; draw(); return; }
      if (b.dataset.ch) { MK.flip(vs, b.dataset); draw(); const f = q$$('.mk-ch button').find(x => x.dataset.ch === b.dataset.ch && x.dataset.pi === b.dataset.pi); if (f) f.focus({ preventScroll: true }); return; }
      if (b.dataset.stg !== undefined) { stg = b.dataset.stg; draw(); q$(`[data-stg="${stg}"]`).focus({ preventScroll: true }); return; }
      if (b.dataset.mk) return;
      if (b.dataset.sv || b.dataset.so) {
        if (b.dataset.sv) sv = b.dataset.sv; else { const l = q$$('.dyn-eq .so-s[data-k]'), all_ = l.every(d => d.open); l.forEach(d => { if (all_) opened.delete(d.dataset.k); else opened.add(d.dataset.k); }); }
        const S = cfg.compute(P), ch = changed(); drawSol(S, ch.length ? cfg.chain(S, B, ch, P, base) : []); return;
      }
      if (b.dataset.a === 'fold') { fold(!q$('.dyn-all').hidden); return; }
      if (b.dataset.a === 'solo') { solo = !solo; setSolo(); draw(); return; }
      if (b.dataset.a === 'reset') { setFrom(); lastPreset = -1; draw(); return; }
      if (b.dataset.a === 'rebase') { base = { ...P }; B = cfg.compute(base); lastPreset = -1; draw(); return; }
      if (b.dataset.v !== undefined) { b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); return; }
      if (b.classList.contains('chk')) {
        const box = b.closest('.dyn-task'); if (!box) return; const tk = TK[+box.dataset.tk];
        setFrom(tk.from); Object.assign(P, tk.set); lastPreset = -1; const S = draw();
        let good = 0, tot = 0;
        const lines = tk.vars.map(([key, lab]) => {
          const d = dirOf(S[key], B[key]); const pick = box.querySelector(`.pv[data-k="${key}"] button.on`); tot++;
          const mine = pick ? +pick.dataset.v : null; if (mine === d) good++;
          return `${M(lab)}: ${AR(d)} ${mine === null ? '' : mine === d ? '<span class="ok">✓</span>' : `<span class="bad">✗ (סימנת ${AR(mine)})</span>`}`;
        });
        const ch = changed(); const chain = cfg.chain(S, B, ch, P, base);
        box.querySelector('.out').innerHTML = `<div>${lines.join(' · ')}</div>${good === tot ? '<div class="ok">כל הכבוד, צדקת בהכול.</div>' : ''}<div class="dyn-chain" style="margin-top:6px">${chainHtml(chain)}${solRes(S)}${tk.why ? `<div class="nt small">${M(bx(tk.why))}</div>` : ''}</div><div class="small">הגרף למעלה עבר למצב של התרגיל. "חזרה לנתוני הדוגמה" מחזיר אותו.</div>`;
      }
    });
    load('');
    const pd = window.MDYN.pending; if (pd && pd.key === key) { window.MDYN.pending = null; host.dataset.want = '1'; fold(false); q$('[data-sec="data"]').open = true; load(pd.id, pd.q); if (pd.pr) { q$('[data-sec="data"]').open = false; q$('.dyn-prs').closest('details').open = q$('[data-sec="figs"]').open = true; const b = q$(`[data-pr="${pd.pr - 1}"]`); if (b) b.click(); } setTimeout(() => window.scrollTo(0, host.getBoundingClientRect().top + window.scrollY - 118), 80); }
  }
  window.MDYN = { mount, cfgs: {}, DS: {}, pending: null };
  // a direct link to a change in an exam question: ?m=gen.a82.1#/macro/lesson/6
  { const u = /[?&]m=([a-z]+)\.(\w+)\.(\d+)/.exec(location.search); if (u) window.MDYN.pending = { key: u[1], id: u[2], pr: +u[3] }; }
  const CF = window.MDYN.cfgs;
  // a lesson with several models shows them in one place: a row of names, and one model at a time
  window.MDYN.join = tc => {
    const l = [...tc.querySelectorAll('.dyn')].filter(d => !d.closest('.mj') && d.querySelector(':scope>.dyn-fold')); if (l.length < 2) return;
    const box = document.createElement('div'); box.className = 'mj'; l[0].before(box);
    box.innerHTML = `<div class="mj-t" role="group" aria-label="בחירת מודל">${l.map((d, i) => `<button type="button" data-mj="${i}">${d.querySelector('.dyn-fold b').textContent.replace('🎛 ', '')}</button>`).join('')}</div>`;
    const show = k => { l.forEach((d, i) => { d.style.display = i === k ? '' : 'none'; }); box.querySelectorAll('[data-mj]').forEach((b, i) => { b.classList.toggle('on', i === k); b.setAttribute('aria-pressed', i === k); }); };
    l.forEach(d => box.appendChild(d)); box.firstElementChild.onclick = e => { const b = e.target.closest('[data-mj]'); if (b) show(+b.dataset.mj); };
    show(Math.max(0, l.findIndex(d => d.dataset.want)));
  };
  // used by ext/qlab.js: draw the panels of a model in a given state, and the shared text helpers
  window.MDYN.figs = (cfg, S, B, P, base, vs, same) => { const v0 = VS, s0 = SAME; VS = vs; vs.same = SAME = same; vs.near = false; try { return cfg.panels.map((pn, pi) => { vs.pi = pi; vs.why = pn.why ? pn.why(S, B, P, base) : null; return MK.draw(vs, () => pn.draw(S, B, P, base)) + MK.chips(vs, { noZoom: 1 }); }); } finally { VS = v0; SAME = s0; } };
  // graph height, so that all the graphs of a model fit on one screen
  window.MDYN.hgt = k => k < 2 ? 340 : innerWidth >= 900 ? (k > 2 ? 300 : 360) : k === 2 ? 285 : 245;
  // the "?" of a graph: how to read it, and what every symbol means
  window.MDYN.help = (key, i) => { const p = MH.panel(key, i), l = CF[key] && CF[key].panels[i].leg; return p || l ? MH.q('איך קוראים את הגרף הזה', (p ? '<p>' + p + '</p>' : '') + (l ? '<p><b>הסימנים בגרף</b> (ליד כל עקומה כתוב אם היא לפני או אחרי השינוי, ולאיזה טווח):</p>' + l.map(([k, v]) => `<div><bdi dir="ltr"><b>${k.replace(/[\u2066\u2069]/g, '')}</b></bdi> – ${v}</div>`).join('') : '')) : ''; };
  window.MDYN.h = { islm, kPt, T, n, pc, dirOf, AR, colorArrows, bx, stepFix, subs, ends, tp, bisect, vs: () => VS };
  window.MDYN.ready = tc => tc.querySelectorAll('.dynmount').forEach(el => { const c = CF[el.dataset.dyn]; if (c && !el.dataset.done) { el.dataset.done = 1; mount(el, c); } });

  /* =====================================================================
     L1 – growth rates: cumulative growth is a product, not a sum
     ===================================================================== */
  CF.growth = {
    title: 'גרף דינמי: צמיחה מצטברת וצמיחה ממוצעת',
    intro: 'חמש שנות צמיחה (הדוגמה מהשיעור: 5%, 3%, 2%, 6%, 2%). התוצר מתחיל ב-100. שנה כל שיעור וראה למה מצרפים בכפל ולמה הממוצע הוא $(1+\\dot X^*)^{1/H} - 1$.',
    params: [{ t: 'שיעורי הצמיחה בכל שנה', items: [1, 2, 3, 4, 5].map((k, j) => ({ id: 'g' + k, label: `שנה ${k} (%)`, min: -10, max: 15, step: 0.5, val: [5, 3, 2, 6, 2][j], fmt: v => v + '%' })) }],
    compute(p) {
      const g = [1, 2, 3, 4, 5].map(k => p['g' + k] / 100); const path = [p.end ? p.end / g.reduce((a, x) => a * (1 + x), 1) : 100]; g.forEach(x => path.push(path[path.length - 1] * (1 + x)));
      const cum = path[5] / path[0] - 1, geo = Math.pow(1 + cum, 1 / 5) - 1, ari = g.reduce((a, b) => a + b, 0) / 5;
      return { g, path, cum, geo, ari, Y5: path[5], gap: (ari - geo) * 100 };
    },
    eqs: S => `<div>מצטבר: $(1+\\dot X_1)(1+\\dot X_2)\\cdots(1+\\dot X_5) - 1 = ${pc(S.cum, 3)}$</div><div>ממוצע נכון: $(1 + ${n(S.cum, 4)})^{1/5} - 1 = ${pc(S.geo, 3)}$ · ממוצע פשוט (טעות): $${pc(S.ari, 3)}$</div>`,
    panels: [{ t: 'התוצר לאורך 5 שנים', draw(S, B) {
      const ym = Math.max(...S.path, ...B.path) * 1.12, yn = Math.min(...S.path, ...B.path) * 0.9;
      const K = MK.kit({ xmin: 0, xmax: 5.4, ymin: Math.max(0, Math.floor(yn / 10) * 10), ymax: ym, xl: 'שנה', yl: 'התוצר', xn: 5 }, VS);
      const avg = s => t => s.path[0] * Math.pow(1 + s.geo, t), pth = s => s.path.map((v, k) => [k, v]);
      K.pair('fn', avg(B), avg(S), 0, 5, { c: 3, w: 1.8, lab: 'ממוצע קבוע', lab0: 'ממוצע לפני', lab1: 'ממוצע אחרי', at: 'mid' }).pair('path', pth(B), pth(S), 0, 0, { c: 1, lab: 'בפועל', lab0: 'בפועל לפני', lab1: 'בפועל אחרי', at: 'mid' });
      S.path.forEach((v, k) => { if (k < 5) K.free(k, v, '', { c: 1, r: 4, tip: tp(k ? 'סוף שנה ' + k : 'ההתחלה', [['התוצר', n(v, 2)]].concat(k ? [['הצמיחה בשנה', pc(v / S.path[k - 1] - 1, 2)]] : [])) }); });
      ends(K, 5, B.path[5], 5, S.path[5], v => 'שנה ' + v, v => n(v, 1), 'השנה', 'התוצר');
        return K.svg();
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
    cap: 'בגרף IS-LM: הקו האנכי הירוק הוא $Y_F = 2{,}500$. כדי להגיע אליו צריך $ΔG = 100$ או $ΔM = 240$ (סעיפים ב\' ו-ד\').',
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
    compute(p) { const S = islm(p); S.G0 = p.G; S.YF = p.YF === undefined ? 2500 : p.YF; ['X', 'C0', 'I0'].forEach(k => S['p_' + k] = p[k]); S.warn = 1 - S.MPE < 0.08 ? 'MPE קרוב ל-1: המכפיל ענק. במבחנים MPE תמיד קטן מ-1.' : S.trap ? 'הריבית ירדה עד 0: זה מצב של מלכודת נזילות.' : ''; return S; },
    eqs: (S, p) => `<div>$AE = ${n(S.A, 0)}${sg(S.MPE, 3)}Y - ${n(S.R, 0)}i$ (MPE = ${n(S.MPE, 3)}, K = ${n(S.K, 2)}, K' = ${n(S.Kp, 2)})</div><div>IS: $Y = ${n(S.K * S.A, 0)} - ${n(S.K * S.R, 0)}i$ · LM: $${n(S.mp, 1)} = ${n(p.L0, 0)}${sg(p.k, 2)}Y - ${n(p.h, 0)}i$</div><div>פתרון: $Y = ${n(S.Y, 1)}$, $i = ${pc(S.i, 3)}$</div>`,
    panels: [
      { t: 'שוק המוצרים: AE וקו 45°', draw(S, B, p) {
        const xm = Math.max(S.Y, B.Y, S.YF || 0) * 1.5; const K = MK.kit({ xmax: xm, ymax: xm, xl: 'Y', yl: 'AE' }, VS);
        K.one('path', [[0, 0], [xm, xm]], 0, 0, { c: 'm', lab: '45°' }).pair('fn', Y => B.AEint + B.MPE * Y, Y => S.AEint + S.MPE * Y, 0, xm, { c: 1, lab: 'AE' });
        ends(K, B.Y, B.Y, S.Y, S.Y, v => n(v, 0), v => n(v, 0), 'Y', 'AE');
        return K.svg();
      } },
      { t: 'שוק הכסף', draw(S, B, p, b) {
        const xm = Math.max(S.mp, B.mp) * 1.7, ym = Math.max(0.08, S.i * 1.8, B.i * 1.8); const K = MK.kit({ xmax: xm, ymax: ym, xl: 'M/P', yl: 'i', ytf: v => (v * 100).toFixed(1) + '%' }, VS);
        K.pair('fn', m => Math.max(0, (b.L0 + b.k * B.Y - m) / b.h), m => Math.max(0, (p.L0 + p.k * S.Y - m) / p.h), 0, xm, { c: 4, lab: 'L' }).pair('v', B.mp, S.mp, 0, 0, { c: 3, lab: '(M/P)ˢ' });
        ends(K, B.mp, B.i, S.mp, S.i, v => n(v, 0), v => pc(v, 2), '(M/P)ˢ', 'i');
        return K.svg();
      } },
      { t: 'IS-LM', draw(S, B, p, b) {
        const xm = Math.max(S.Y, B.Y, S.YF || 0, (kPt(S, B) || 0) * 0.8) * 1.5, ym = Math.max(0.08, S.i * 2, B.i * 2); const K = MK.kit({ xmax: xm, ymax: ym, xl: 'Y', yl: 'i', ytf: v => (v * 100).toFixed(1) + '%' }, VS);
        const isp = s => Array.from({ length: 141 }, (_, k) => { const i = ym * k / 140; return [s.K * (s.A - s.R * i), i]; });
        (S.YF ? K.one('v', S.YF, 0, 0, { c: 3, w: 1.6, lab: 'Y<tspan font-size="9">F</tspan>' }) : K).pair('path', isp(B), isp(S), 0, 0, { c: 1, lab: 'IS' }).pair('fn', Y => lmI(b, B, Y), Y => lmI(p, S, Y), 0, xm, { c: 2, lab: 'LM' });
        ends(K, B.Y, B.i, S.Y, S.i, v => n(v, 0), v => pc(v, 2), 'Y', 'i', putK(K, S, B));
        return K.svg();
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
    presets: null,
    compute(p) {
      const i = p.i / 100, TC = k => p.b * k + i * p.Y / (2 * k), ns = Math.sqrt(p.Y * i / (2 * p.b));
      const lo = Math.max(1, Math.floor(ns)), hi = Math.max(1, Math.ceil(ns)); const best = TC(hi) < TC(lo) - 1e-12 ? hi : lo;
      const per = p.Y / best, gapD = 30 / best, daily = p.Y / 30;
      const s = Math.floor((p.d - 1) / gapD + 1e-9) * gapD + 1; const left = per - daily * (p.d - s + 1);
      return { day: p.d, ns, best, per, Mbar: per / 2, gapD, daily, left, TCb: TC(best), TC, Yv: p.Y, iv: i, bv: p.b, lo, hi, TClo: TC(lo), TChi: TC(hi) };
    },
    eqs: S => `<div>$n^* = \\sqrt{\\frac{Y·i}{2b}} = \\sqrt{\\frac{${n(S.Yv, 0)}·${n(S.iv, 4)}}{2·${n(S.bv, 2)}}} = ${n(S.ns, 3)}$${Math.abs(S.ns - Math.round(S.ns)) > 1e-9 ? ` ⇒ לא שלם: $TC(${S.lo}) = ${n(S.TClo, 3)}$, $TC(${S.hi}) = ${n(S.TChi, 3)}$ ⇒ בוחרים <b>n = ${S.best}</b>` : ` ⇒ <b>n = ${S.best}</b>`}</div><div>$\\bar M = \\frac{Y}{2n} = ${n(S.Mbar, 1)}$ · משיכה של ${n(S.per, 1)} כל ${n(S.gapD, 2)} ימים · מוציא ${n(S.daily, 1)} ביום</div>`,
    panels: [
      { t: 'הכסף שבידך במשך החודש', draw(S, B, p) {
        const ym = Math.max(S.per, B.per) * 1.18; const K = MK.kit({ xmax: 31, ymax: ym, xl: 'ימים', yl: 'M', xn: 6 }, VS);
        const saw = s => { const a = []; for (let k = 0; k < s.best; k++) { a.push([k * s.gapD, s.per], [(k + 1) * s.gapD, 0]); if (k < s.best - 1) a.push([(k + 1) * s.gapD, s.per]); } return a; };
        K.pair('path', saw(B), saw(S), 0, 0, { c: 1, lab: 'M', at: 'mid' }).pair('h', B.Mbar, S.Mbar, 0, 0, { c: 2, w: 2, lab: 'ממוצע', lab0: 'ממוצע לפני', lab1: 'ממוצע אחרי' });
        ends(K, B.day, Math.max(0, B.left), p.d, Math.max(0, S.left), v => 'יום ' + n(v, 0), v => n(v, 0), 'היום', 'הכסף שבידך');
        return K.svg();
      } },
      { t: 'העלות הכוללת TC לפי מספר המשיכות', draw(S, B) {
        const nm = Math.max(8, Math.ceil(Math.max(S.ns, B.ns) * 2.2)); const ym = Math.max(S.TC(1), S.TC(nm), B.TC(1)) * 1.1;
        const K = MK.kit({ xmax: nm, ymax: ym, xl: 'n', yl: 'TC' }, VS), fee = s => k => s.bv * k, lost = s => k => s.iv * s.Yv / (2 * k);
        K.pair('fn', B.TC, S.TC, 0.4, nm, { c: 1, lab: 'TC' }).pair('fn', fee(B), fee(S), 0, nm, { c: 3, w: 1.7, lab: 'עמלות', lab0: 'עמלות לפני', lab1: 'עמלות אחרי' }).pair('fn', lost(B), lost(S), 0.4, nm, { c: 4, w: 1.7, lab: 'ריבית שהפסדת', lab0: 'ריבית לפני', lab1: 'ריבית אחרי' });
        for (let k = 1; k <= nm; k++) if (k !== S.best) K.free(k, S.TC(k), '', { c: 'm', r: 3, tip: tp(k + ' משיכות בחודש', [['TC', n(S.TC(k), 3)], ['b·n', n(S.bv * k, 3)], ['Y·i/2n', n(S.iv * S.Yv / (2 * k), 3)]]) });
        ends(K, B.best, B.TCb, S.best, S.TCb, v => 'n = ' + v, v => n(v, 1), 'n', 'TC');
        return K.svg();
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
    tasks: null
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
        const xm = Math.max(S.Y, B.Y, (kPt(S, B) || 0) * 0.75) * 1.6, ym = Math.max(0.05, S.i * 2, B.i * 2); const K = MK.kit({ xmax: xm, ymax: ym, xl: 'Y', yl: 'i', ytf: v => (v * 100).toFixed(1) + '%' }, VS);
        const isp = s => Array.from({ length: 141 }, (_, k) => { const i = ym * k / 140; return [s.K * (s.A - s.R * i), i]; });
        K.pair('path', isp(B), isp(S), 0, 0, { c: 1, lab: 'IS' }).pair('fn', Y => lmI(B.adA, B, Y), Y => lmI(S.adA, S, Y), 0, xm, { c: 2, lab: 'LM' });
        ends(K, B.Y, B.i, S.Y, S.i, v => n(v, 0), v => pc(v, 2), 'Y', 'i', putK(K, S, B));
        return K.svg();
      } },
      { t: 'עקומת הביקוש המצרפי AD', draw(S, B, p) {
        const pm = p.C0 === undefined ? Math.max(10, p.P * 1.3) : Math.max(p.P, B.adA.P) * 2.2, xm = Math.max(S.Y, B.Y, adY(S.adA, p.C0 === undefined ? 3 : pm * 0.3)) * 1.25; const K = MK.kit({ xmax: xm, ymax: pm, xl: 'Y', yl: 'P', ytf: v => v.toFixed(1) }, VS);
        K.pair('fx', Pv => adY(B.adA, Pv), Pv => adY(S.adA, Pv), 0.5, pm, { c: 1, lab: 'AD', at: 'start' });
        ends(K, B.Y, B.adA.P, S.Y, p.P, v => n(v, 0), v => n(v, 2), 'Y', 'P');
        return K.svg();
      } }
    ],
    rows: [['תוצר Y', 'Y', v => n(v, 1)], ['ריבית i', 'i', v => pc(v, 3)], ['כסף ריאלי <span class="ltr" dir="ltr">(M/P)ˢ</span>', 'mp', v => n(v, 1)], ['C + I', 'CI', v => n(v, 1)], ["מכפיל משולב K'", 'Kp', v => n(v, 3)]],
    result: [['Y', 'Y', v => n(v, 0)], ['i', 'i', v => pc(v, 2)]],
    idle: () => [{ h: 'למה AD יורדת (לדעת בעל פה)', s: 'P↓ ⇒ <span class="ltr" dir="ltr">(M/P)ˢ↑</span> ⇒ i↓ ⇒ C↑ + I↑ ⇒ Y↑', n: 'זה עובר רק דרך שוק הכסף. לכן כשהריבית לא יכולה לרדת (מלכודת נזילות) AD אנכית.' }],
    chain(S, B, ch, P) {
      return ch.map(({ id, d }) => ({
        P: { h: 'תזוזה <b>על</b> העקומה', s: T('P{+} ⇒ <span class="ltr" dir="ltr">(M/P)ˢ</span>{-} ⇒ LM זזה {r-} ⇒ i{+} ⇒ C{-} + I{-} ⇒ Y{-}', d) },
        G: { h: 'תזוזה <b>של</b> העקומה: מדיניות פיסקלית', s: T(`G{+} ⇒ AE{+} ⇒ IS זזה {r+} ⇒ Y{+} ⇒ L{+} ⇒ i{+} ⇒ בכל P: ΔY = K'·ΔG ⇒ AD זזה {r+}`, d), n: `כאן K' = ${n(S.Kp, 3)} ⇒ ΔY = ${n(S.Kp * (P.G - B.adA.G), 1)} בכל רמת מחירים. ΔC + ΔI = (K' − 1)·ΔG.` },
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
  const lab5 = p0 => { const p = { add: 0, ...p0 }; // Ls = a + s·w ; Y = A L − 2 L² (B=2) ; MPL = A − 4L = w
    const sq = p.form === 's', Bq = 2, ld = sq ? w => Math.pow(p.A / (2 * w), 2) : w => Math.max(0, (p.A - w) / (2 * Bq)), ls = w => p.a + p.s * w, prod = sq ? L => p.add + p.A * Math.sqrt(L) : L => p.add + p.A * L - Bq * L * L;
    const ws = sq ? bisect(w => ld(w) - ls(w), 1e-3, 1e6, 200) : (p.A - 2 * Bq * p.a) / (1 + 2 * Bq * p.s), Ls = ls(ws), YF = prod(Ls);
    const w = p.W / p.P, L = ld(w), Y = prod(L), U = Math.max(0, ls(w) - L);
    const sras = Pv => prod(ld(p.W / Pv));
    return { ws, Ls, YF, w, L, Y, U, Lsup: ls(w), ld, ls, sras, srasQ: Pv => prod(ld(ws * p.P / Pv)), add: p.add, W: p.W, Pv: p.P, A: p.A, Wlr: ws * p.P, sq };
  };
  CF.labor = {
    long: true,
    title: 'גרף דינמי: שוק העבודה וההיצע המצרפי',
    intro: 'הנתונים של מצגת 5: $L_s = 50 + 0.125(W/P)$, $Y = 500L - 2L^2$ ⇒ $MPL = 500 - 4L$. השכר הנומינלי W נקבע בהסכם (360 = 200·1.8), והתעסוקה נקבעת לפי הביקוש לעבודה.',
    params: [
      { t: 'מחירים ושכר', items: [
        { id: 'P', label: 'רמת המחירים בפועל P', min: 0.8, max: 3, step: 0.05, val: 1.8, fmt: v => v.toFixed(2) },
        { id: 'W', label: 'השכר הנומינלי בהסכם W', min: 150, max: 600, step: 5, val: 360, fmt: v => n(v, 0) }] },
      { t: 'טכנולוגיה והיצע העבודה', items: [
        { id: 'add', label: 'שינוי טכנולוגי קבוע: תוספת לתוצר', min: -6000, max: 6000, step: 250, val: 0, fmt: v => (v > 0 ? '+' : '') + n(v, 0) },
        { id: 'A', label: 'שינוי טכנולוגי בפריון: Y = A·L − 2L² (A)', min: 400, max: 600, step: 5, val: 500, fmt: v => n(v, 0) },
        { id: 'a', label: 'היצע עבודה אוטונומי (50 בדוגמה)', min: 20, max: 80, step: 1, val: 50, fmt: v => n(v, 0) },
        { id: 's', label: 'רגישות היצע העבודה לשכר', min: 0.05, max: 0.3, step: 0.005, val: 0.125, fmt: v => v.toFixed(3) }] }
    ],
    presets: [
      { t: 'P עולה ל-2 (נקודה D)', set: { P: 2 } }, { t: 'P עולה ל-2.5 (נקודה C)', set: { P: 2.5 } }, { t: 'P יורד ל-0.9 (נקודה B)', set: { P: 0.9 } },
      { t: 'השכר עולה ל-400', set: { W: 400 } }, { t: 'שיפור טכנולוגי שמעלה את MPL', set: { A: 540 } }, { t: 'שיפור טכנולוגי קבוע (+3,000)', set: { add: 3000 } }, { t: 'הגירה: היצע עבודה גדל', set: { a: 65 } },
      { t: 'טווח ארוך: ההסכם מתעדכן ל-P = 2.5', from: { P: 2.5 }, set: { W: 500 } }
    ],
    compute(p) { const S = lab5(p); S.warn = S.U > 1e-6 ? `השכר הריאלי גבוה מזה של שיווי המשקל ⇒ ${n(S.U, 1)} מובטלים (רוצים לעבוד ולא מועסקים).` : S.Lsup < S.L - 1e-6 ? 'השכר הריאלי נמוך מזה של שיווי המשקל: לפי מודל ההסכמים, התעסוקה נקבעת לפי הביקוש, ולהיצע אין תפקיד עד ההסכם הבא.' : ''; return S; },
    eqs: (S, p) => `<div>$Y = ${p.add ? n(p.add, 0) + ' + ' : ''}${n(p.A, 0)}L - 2L^2$ · $MPL = ${n(p.A, 0)} - 4L = W/P$ ⇒ $L_d = ${n(p.A / 4, 2)} - 0.25(W/P)$ · $L_s = ${n(p.a, 1)} + ${n(p.s, 3)}(W/P)$</div><div>שיווי משקל: $(W/P)^* = ${n(S.ws, 2)}$, $L^* = ${n(S.Ls, 2)}$, $Y_F = ${n(S.YF, 0)}$ · עכשיו: $W/P = ${n(p.W, 0)}/${n(p.P, 2)} = ${n(S.w, 2)}$ ⇒ $L = ${n(S.L, 2)}$, $Y = ${n(S.Y, 0)}$</div>`,
    panels: [
      { t: 'שוק העבודה', draw(S, B) {
        const wm = S.sq ? Math.max(S.w, B.w, S.ws, B.ws) * 1.8 : Math.max(520, S.w * 1.15, B.w * 1.15), lm = S.sq ? Math.max(S.L, B.L, S.Ls, B.Ls) * 1.8 : 140; const K = MK.kit({ xmax: lm, ymax: wm, xl: 'L', yl: 'W/P' }, VS);
        K.pair('fx', B.ld, S.ld, S.sq ? wm / 60 : 0, wm, { c: 1, lab: 'L<tspan font-size="10">d</tspan>', at: 'start', sub: 'ביקוש לעבודה', sub1: S.temp ? 'רק בטווח הקצר' : 'אחרי השינוי' }).pair('fx', B.ls, S.ls, 0, wm, { c: 2, lab: 'L<tspan font-size="10">s</tspan>', sub: 'היצע עבודה', sub1: 'אחרי השינוי, טווח ארוך' });
        if (S.U > 1e-6) K.seg(S.L, S.w, S.Lsup, S.w, { c: 'r', w: 6 });
        ends(K, B.L, B.w, S.L, S.w, v => n(v, 1), v => n(v, 0), 'L', 'W/P');
        K.pt('q', S.Ls, S.ws, '\u2066E*\u2069', n(S.Ls, 1), n(S.ws, 0), tp('E*: תעסוקה מלאה, אחרי שהשכר מתעדכן', [['L', n(S.Ls, 2)], ['W/P', n(S.ws, 1)]]));
        return K.svg();
      } },
      { t: 'ההיצע המצרפי: SRAS ו-LRAS', draw(S, B) {
        const pm = S.sq ? Math.max(S.Pv, B.Pv) * 1.8 : Math.max(3.2, S.Pv * 1.2), hi = Math.max(S.YF, B.YF, S.Y, B.Y), lo = Math.min(S.YF, B.YF, S.Y, B.Y); const K = MK.kit({ xmin: S.sq ? lo * 0.5 : Math.max(0, Math.min(10000, lo * 0.8)), xmax: S.sq ? hi * 1.35 : Math.max(36000, hi * 1.2), ymax: pm, xl: 'Y', yl: 'P', ytf: v => v.toFixed(1) }, VS);
        K.pair('v', B.YF, S.YF, 0, 0, { c: 3, lab: 'LRAS', sub: 'טווח ארוך' }).pair('fx', B.sras, S.sras, S.sq ? pm / 60 : 0.3, pm, { c: 2, lab: 'SRAS', sub: 'טווח קצר', sub1: 'טווח קצר, אחרי השינוי' }).extra('fx', S.srasQ, [B.sras, S.sras], S.sq ? pm / 60 : 0.3, pm, { c: 4, id: 'SRASQ', lab: 'SRAS', sub: 'טווח ארוך' });
        ends(K, B.Y, B.Pv, S.Y, S.Pv, v => n(v, 0), v => n(v, 2), 'Y', 'P');
        K.pt('q', S.YF, S.Pv, 'ארוך', n(S.YF, 0), n(S.Pv, 2), tp('אחרי ש-W מתעדכן, באותה רמת מחירים', [['Y', n(S.YF, 0)], ['P', n(S.Pv, 2)], ['W', n(S.Wlr, 0)]]));
        return K.svg();
      } }
    ],
    rows: [['שכר ריאלי W/P', 'w', v => n(v, 2)], ['תעסוקה L', 'L', v => n(v, 2)], ['תוצר Y', 'Y', v => n(v, 0)], ['מובטלים', 'U', v => n(v, 2)], ['(W/P)* של שיווי המשקל', 'ws', v => n(v, 2)], ['Y_F (LRAS)', 'YF', v => n(v, 0)]],
    result: [['W/P בפועל', 'w', v => n(v, 1)], ['L', 'L', v => n(v, 1)], ['Y', 'Y', v => n(v, 0)], ['(W/P)*', 'ws', v => n(v, 1)], ['Y_F', 'YF', v => n(v, 0)]],
    idle: () => [{ h: 'למה SRAS עולה (W קבוע בהסכם)', s: 'P↑ ⇒ W/P↓ ⇒ מעסיקים מגייסים (L_d) ⇒ L↑ ⇒ Y↑' }, { h: 'למה LRAS אנכית', s: 'בטווח הארוך W מתעדכן עם P ⇒ W/P חוזר ל-(W/P)* ⇒ L* ו-Y_F לא תלויים ב-P' }],
    chain(S, B, ch) {
      return ch.flatMap(({ id, d }) => ({
        P: [{ h: 'מחירים לא צפויים, W קבוע', s: T('P{+} ⇒ W/P{-} ⇒ ביקוש לעבודה ⇒ L{+} ⇒ Y{+} ⇒ תזוזה על SRAS', d) }],
        W: [{ h: 'השכר הנומינלי בהסכם', s: T('W{+} ⇒ W/P{+} ⇒ L{-} ⇒ SRAS זזה {r-} ⇒ Y{-}', d) }],
        A: [{ h: 'שינוי טכנולוגי שמשנה את MPL, טווח קצר (W ו-P קבועים)', s: T('פריון{+} ⇒ MPL{+} ⇒ L_d זזה {r+} ⇒ L{+} ⇒ SRAS זזה {r+}', d), n: 'SRAS זזה משתי סיבות: כל עובד מייצר אחרת, וגם מספר העובדים שכדאי להעסיק השתנה.' },
          { h: 'טווח ארוך (W מתעדכן)', s: T('W מתעדכן ⇒ (W/P)*{+} ו-L*{+} ⇒ Y_F{+} ⇒ LRAS זזה {r+}', d) }],
        add: [{ h: 'שינוי טכנולוגי קבוע, טווח קצר', s: T('תוספת קבועה לתוצר{+} ⇒ MPL לא משתנה ⇒ L_d לא זזה ⇒ L לא משתנה ⇒ SRAS זזה {r+}', d), n: `SRAS ו-LRAS זזות בדיוק באותו גודל: ${n(Math.abs(S.add - B.add), 0)}.` },
          { h: 'טווח ארוך', s: T('(W/P)* לא משתנה ⇒ L* לא משתנה ⇒ Y_F{+} ⇒ LRAS זזה {r+}', d) }],
        a: [{ h: 'היצע העבודה, טווח קצר', s: 'SRAS לא זזה', n: 'W קבוע והתעסוקה נקבעת לפי הביקוש לעבודה, ולכן בטווח הקצר התוצר לא משתנה.' }, { h: 'היצע העבודה, טווח ארוך', s: T('היצע עבודה{+} ⇒ L_s זזה {r+} ⇒ (W/P)*{-} ⇒ L*{+} ⇒ Y_F{+} ⇒ LRAS זזה {r+}', d) }],
        s: [{ h: 'רגישות היצע העבודה, טווח ארוך', s: T(d > 0 ? 'רגישות היצע העבודה{+} ⇒ L_s שטוחה יותר ⇒ באותו שכר מציעים יותר ⇒ (W/P)*{-} ⇒ L*{+} ⇒ Y_F{+}' : 'רגישות היצע העבודה{+} ⇒ (W/P)*{-} ⇒ L*{+} ⇒ Y_F{+}', d), n: 'SRAS לא זזה: בטווח הקצר התעסוקה נקבעת לפי הביקוש לעבודה.' }]
      }[id]));
    },
    tasks: [
      { q: 'P עולה מ-1.8 ל-2 בלי שציפו לזה (W = 360). לאן יזוזו W/P, L ו-Y?', set: { P: 2 }, vars: [['w', 'W/P'], ['L', 'L'], ['Y', 'Y']], why: 'נקודה D בטבלה: W/P = 180, L = 80.' },
      { q: 'P יורד ל-0.9 (W = 360). לאן יזוזו L והאבטלה?', set: { P: 0.9 }, vars: [['L', 'L'], ['U', 'מובטלים']], why: 'נקודה B: W/P = 400, L = 25.' },
      { q: 'עלייה בפריון (A מ-500 ל-540). לאן יזוזו השכר הריאלי של שיווי המשקל ו-Y_F?', set: { A: 540 }, vars: [['ws', '(W/P)*'], ['YF', 'Y_F']] },
      { q: 'שיפור טכנולוגי קבוע: כל כמות של עובדים מייצרת 3,000 יותר. לאן יזוזו L, Y ו-(W/P)*?', set: { add: 3000 }, vars: [['L', 'L'], ['Y', 'Y'], ['ws', '(W/P)*']], why: 'MPL לא השתנתה, ולכן שוק העבודה לא זז. רק התוצר גדל.' },
      { q: 'הגירה: היצע העבודה גדל (50 ⇒ 65). לאן יזוזו (W/P)* ו-Y_F?', set: { a: 65 }, vars: [['ws', '(W/P)*'], ['YF', 'Y_F']] }
    ]
  };

  /* =====================================================================
     L6 – general closed model (exam תש"ף, table 6): A ⇒ B ⇒ Q
     ===================================================================== */
  const P6 = { C0: 21000, c: 0.68, T0: 25000, t: 0, cr: 5000, I0: 5000, iy: 0.08, br: 35000, G: 25000, X: 0, N0: 0, m: 0, L0: 6500, k: 0.6, h: 50000, M: 64800, W: 153.6, Bp: 4096, As: 34464, s: 2 };
  const gen6 = p => {
    const q = { ...P6, ...p }, v = p.ls === 'v', hz = p.ls === 'h', o = p.o || P6;
    // the labor market before any change: the fixed L (vertical supply) and the fixed W/P (horizontal supply)
    const w0 = p.o ? Math.pow(o.Bp / (2 * Math.sqrt(o.s)), 2 / 3) : 128, L0 = p.o ? o.s * w0 : 256;
    // the technology of the long run: a temporary change is gone by then
    const lr = p.dur === 't' ? { Bp: o.Bp, As: o.As } : { Bp: q.Bp, As: q.As };
    const ws = v ? lr.Bp / (2 * Math.sqrt(L0)) : hz ? w0 : Math.pow(lr.Bp / (2 * Math.sqrt(q.s)), 2 / 3), Lf = v ? L0 : hz ? Math.pow(lr.Bp / (2 * w0), 2) : q.s * ws, YF = lr.As + lr.Bp * Math.sqrt(Lf);
    const AD = Pv => islm({ ...q, P: Pv }).Y, SR = (Pv, W) => q.As + q.Bp * q.Bp * Pv / (2 * W);
    const PB = bisect(Pv => AD(Pv) - SR(Pv, q.W), 0.05, 200), YB = SR(PB, q.W), sB = islm({ ...q, P: PB });
    const PQ = sB.trap && Math.abs(YB - YF) < 5e-6 * YF ? PB : bisect(Pv => AD(Pv) - YF, 0.05, 200), ok = isFinite(PQ), sQ = ok ? islm({ ...q, P: PQ }) : {}, WQ = ws * PQ, w = [];
    if (!ok) w.push(sB.trap ? 'אין נקודה Q: AD אנכית, והיא נמצאת משמאל ל-LRAS. ירידת המחירים לא מגדילה את הביקוש. רק הרחבה פיסקלית (G) תעזור.' : 'אין שיווי משקל ארוך עם הנתונים האלה (AD לא מגיעה ל-Y_F). החזר את הנתונים.');
    else if (sB.trap) w.push('הריבית ב-0: מלכודת נזילות. AD אנכית.');
    if (v) w.push('היצע העבודה אנכי: בטווח הארוך L לא משתנה, ורק השכר הריאלי זז.');
    if (hz) w.push('היצע העבודה אופקי: בטווח הארוך השכר הריאלי לא משתנה, ורק התעסוקה זזה.');
    if (p.dur === 't') w.push('השינוי הטכנולוגי זמני: LRAS לא זזה בגללו.');
    return { q, lr, w0, L0, lsk: p.ls || 'n', temp: p.dur === 't', ws, Lf, YF, AD, SR, SRQ: Pv => lr.As + lr.Bp * lr.Bp * Pv / (2 * WQ), PB, YB, iB: sB.i, CIB: sB.CI, wB: q.W / PB, LB: Math.pow(q.Bp * PB / (2 * q.W), 2), PQ, YQ: ok ? YF : NaN, LQ: ok ? Lf : NaN, iQ: sQ.i, CIQ: sQ.CI, WQ, wQ: ok ? ws : NaN, sB, sQ, Kp: sB.Kp, K: sB.K,
      f: L => q.As + q.Bp * Math.sqrt(L), ld: x => Math.pow(q.Bp / (2 * x), 2), warn: w.join('<br>') };
  };
  // the three points A (origin), B (short run), Q (long run)
  const abq = (K, a, b, q, fx, fy, nx, ny, mids, kk) => { K.pt('b', a[0], a[1], 'A', fx(a[0]), fy(a[1]), tp(NA, [[nx, fx(a[0])], [ny, fy(a[1])]]));
    (mids || []).forEach(m => m && K.pt(m.k, m.x, m.y, m.lab, fx(m.x), fy(m.y), tp(m.tip, [[nx, fx(m.x)], [ny, fy(m.y)]]))); return K.pt('s', b[0], b[1], kk ? "B (K'')" : 'B', fx(b[0]), fy(b[1]), tp(NB, [[nx, fx(b[0])], [ny, fy(b[1])]])).pt('q', q[0], q[1], kk ? "Q (K''')" : 'Q', fx(q[0]), fy(q[1]), tp(NQ, [[nx, fx(q[0])], [ny, fy(q[1])]])); };
  /* A': the first reaction, while P has not moved yet. d = the new AD at the old P; s = the new SRAS at the old P; l = only the long run moved (labor supply): the new Y_F at the old P */
  const mid = (S, B) => {
    const P0 = B.PB, W1 = S.q ? S.q.W : S.W, W0 = B.q ? B.q.W : B.W, far = (a, b) => isFinite(a) && isFinite(b) && Math.abs(a / b - 1) > 1e-4;
    const Yd = S.AD(P0), Ys = S.SR(P0, W1), d = far(Yd, B.AD(P0)), s = far(Ys, B.SR(P0, W0)), l = !d && !s && isFinite(S.YQ) && far(S.YF, B.YF);
    const w = W1 / P0, L = S.q ? Math.pow(S.q.Bp * P0 / (2 * W1), 2) : NaN;
    const td = "A': הביקוש כבר השתנה, ו-P עוד לא", ts = "A': מה שהפירמות רוצות לייצר לפני ש-P משתנה", tl = "A': התוצר החדש בתעסוקה מלאה, לפני ש-P משתנה";
    const two = d && s, pt = (k, x, y, tip, lab) => ({ k, x, y, tip, lab: lab || "A'" });
    return { d, s, l, Yd, Ys, w, L, P0, any: d || s || l, Ys_: d ? [Yd] : [],
      adas: [d && pt('k', Yd, P0, td, two && "A'(AD)"), s && pt(d ? 'm' : 'k', Ys, P0, ts, two && "A'(SRAS)"), l && pt('l', S.YF, P0, tl)].filter(Boolean),
      labor: s ? [pt('k', L, w, ts)] : d ? [pt('k', B.LB, B.wB, "A': הביקוש השתנה, אבל הפירמות עוד לא הגיבו")] : l ? [pt('l', S.Lf, S.ws, tl)] : [],
      prod: s ? [pt('k', L, Ys, ts)] : d ? [pt('k', B.LB, B.YB, "A': הביקוש השתנה, אבל הפירמות עוד לא הגיבו")] : l ? [pt('l', S.Lf, S.YF, tl)] : [] };
  };
  /* the names of the curves: in words, by what each one stands for. A curve that returns to its place says so */
  const eqv = (a, b) => Math.abs(a / b - 1) < 1e-6 || Math.abs(a - b) < 1e-9;
  const nmS = (S, B, s0, s1) => { const P = B.PB, q = isFinite(S.WQ) ? (S.SRQ ? S.SRQ(P) : S.SR(P, S.WQ)) : NaN; return { sub: 'טווח קצר', sub0: eqv(q, s0(P)) ? 'לפני השינוי, וגם טווח ארוך' : 'לפני השינוי', sub1: eqv(q, s1(P)) ? 'אחרי השינוי: קצר וארוך' : 'טווח קצר, אחרי השינוי' }; };
  /* a pure change of G or T: the four multipliers, each one measured from the computed Y. K: nothing offsets, K': the interest rate moved, K'': the prices moved too, K''': the long run */
  const kays = (S, B) => { const a = S.q, b = B.q, dA = S.sB.A - B.sB.A; if (!a || !b || Math.abs(dA) < 1e-9 || ['c', 'cr', 'iy', 'br', 'k', 'h', 'L0', 'M', 'W', 'Bp', 'As', 's'].some(k => Math.abs(a[k] - b[k]) > 1e-9)) return null;
    const r = v => { const x = (v - B.YB) / dA; return Math.abs(x) < 5e-4 ? 0 : x; }; return { dA, K: S.K, K1: r(S.AD(B.PB)), K2: r(S.YB), K3: r(S.YQ) }; };
  const yv = v => n(v, Math.abs(v) < 20000 ? 1 : 0);
  /* arrow model of a change in demand (G, T, M), split by the two offsets. The numbers are the computed Y of every stage */
  const demChain = (S, B, id, d, one) => {
    const g = id === 'T0' ? -d : d, q = S.q, a = islm({ ...q, P: B.PB }), out = [], pol = id !== 'M', V = x => one ? x : '';
    const CI = q.cr ? 'C{x} ו-I{x}' : 'I{x}', neg = CI.replace(/x/g, '-'), pos = CI.replace(/x/g, '+'), dY = v => v - B.YB;
    const Y0 = B.YB + S.K * (S.sB.A - B.sB.A), m1 = pol && dirOf(a.i, B.iB) === g, m2 = Math.abs(S.YB / a.Y - 1) > 1e-6;
    const k = v => id === 'G' && one ? n(dY(v) / (q.G - B.q.G), 3) : '';
    if (pol) {
      out.push({ h: `1. הדחיפה הראשונה, בלי קיזוז${k(Y0) && `: K = ${k(Y0)}`}`, s: T(`${id === 'G' ? 'G{+} ⇒ AE{+}' : 'T{-} ⇒ הכנסה פנויה{+} ⇒ C{+} ⇒ AE{+}'} ⇒ Y{+}${V(`: מ-${yv(B.YB)} ל-${yv(Y0)}`)}`, g) });
      out.push(m1 ? { h: `2. קיזוז ראשון, דרך הריבית${k(a.Y) && `: K' = ${k(a.Y)}`}`, s: T(`Y{+} ⇒ ביקוש לכסף{+} ⇒ i{+} ⇒ ${neg} ⇒ Y{-}${V(`: מ-${yv(Y0)} ל-${yv(a.Y)}`)}`, g), n: `P עוד לא זז. זו הנקודה A' בגרף, וזו התזוזה של AD ${g > 0 ? 'ימינה' : 'שמאלה'}.` }
        : { h: '2. קיזוז ראשון, דרך הריבית', s: "i לא משתנה ⇒ אין קיזוז ראשון: K' = K" });
    } else out.push({ h: '1. הכסף מזיז את AD', s: T(`M{+} ⇒ <span class="ltr" dir="ltr">(M/P)ˢ</span>{+} ⇒ i{-} ⇒ ${pos} ⇒ Y{+}${V(`: מ-${yv(B.YB)} ל-${yv(a.Y)}`)}`, g), n: `P עוד לא זז. זו הנקודה A' בגרף, וזו התזוזה של AD ${g > 0 ? 'ימינה' : 'שמאלה'}.` });
    const z = pol ? 3 : 2;
    out.push(m2 ? { h: `${z}. קיזוז ${pol ? 'שני, ' : ''}דרך המחירים${k(S.YB) && `: K'' = ${k(S.YB)}`}`, s: T(`AD זזה {r+} ⇒ P{+} ⇒ <span class="ltr" dir="ltr">(M/P)ˢ</span>{-} ⇒ i{+} ⇒ ${neg} ⇒ Y{-}${V(`: מ-${yv(a.Y)} ל-${yv(S.YB)}`)}`, g), n: 'זו הנקודה B: הטווח הקצר, לפני חידוש החוזה.' }
      : { h: `${z}. קיזוז דרך המחירים`, s: T("AD זזה {r+} ⇒ i לא משתנה ⇒ אין קיזוז שני: K'' = K'", g) });
    out.push({ h: 'איך הפירמות מייצרות יותר בטווח הקצר'.replace('יותר', g > 0 ? 'יותר' : 'פחות'), s: T(`P{+} ⇒ W/P{-} ⇒ L{+} ⇒ Y{+}${V(`: מ-${yv(B.YB)} ל-${yv(S.YB)}`)}`, g), n: 'W עוד קבוע בהסכם.' });
    return out;
  };
  /* arrow model of a technology shock. Every arrow is taken from the computed equilibrium, not assumed. */
  const stp = (nm, d) => d ? nm + (d > 0 ? '↑' : '↓') : nm + ' לא משתנה';
  const side = d => d > 0 ? 'ימינה' : 'שמאלה';
  const techChain = (S, B, kind, d, one) => {
    const at = B.PB, out = [], g = kind === 'W' ? -d : d, m = mid(S, B), V = x => one ? x : '', CI = S.q.cr ? 'C{+} ו-I{+}' : 'I{+}', mp = '<span class="ltr" dir="ltr">(M/P)ˢ</span>';
    const head = kind === 'W' ? T('W{-} ⇒ W/P{-} ⇒ L{+}', g) : kind === 'mpl' ? `${d > 0 ? 'שיפור טכנולוגי: הפריון↑' : 'נסיגה טכנולוגית: הפריון↓'} ⇒ MPL${d > 0 ? '↑' : '↓'} ⇒ L_d זזה ${side(d)}` : `תוספת קבועה לתוצר${d > 0 ? '↑' : '↓'} ⇒ MPL לא משתנה ⇒ L_d לא זזה`;
    out.push({ h: "1. הדחיפה הראשונה, לפני ש-P זז: מ-A ל-A'", s: T(`${head} ⇒ SRAS זזה {r+} ⇒ Y{+}${V(`: מ-${yv(B.YB)} ל-${yv(m.Ys)}`)}`, g), n: `זה מה שהפירמות רוצות לייצר באותו P. הביקוש עדיין ${yv(B.YB)}.` });
    if (one) {
      out.push({ h: "2. הקיזוז דרך המחירים, בצד ההיצע: מ-A' ל-B", s: T(`${g > 0 ? 'עודף היצע' : 'עודף ביקוש'} ⇒ P{-} ⇒ W/P{+} ⇒ L{-} ⇒ Y{-}: מ-${yv(m.Ys)} ל-${yv(S.YB)}`, g), n: 'W עוד קבוע בהסכם, לכן השכר הריאלי זז עם המחירים.' });
      out.push({ h: '3. איך הביקוש מגיע לאותה נקודה B', s: dirOf(S.iB, B.iB) ? T(`P{-} ⇒ ${mp}{+} ⇒ i{-} ⇒ ${CI} ⇒ Y{+}: מ-${yv(B.YB)} ל-${yv(S.YB)}`, g) : T('P{-} ⇒ i לא משתנה ⇒ Y לא משתנה', g), n: `${dirOf(S.LB, B.LB) < 0 && d > 0 && kind !== 'W' ? 'שים לב: L בנקודה B נמוך מ-A למרות השיפור, כי P ירד ו-W עוד לא.' : ''}` });
    } else out.push({ h: 'טווח קצר: כל השינויים יחד, עד B', s: `${stp('P', dirOf(S.PB, B.PB))} ⇒ ${stp('W/P', dirOf(S.wB, B.wB))} ⇒ ${stp('L', dirOf(S.LB, B.LB))} ⇒ ${stp('Y', dirOf(S.YB, B.YB))}` });
    if (kind === 'W') { out.push({ h: '4. טווח ארוך, אחרי חידוש החוזה', s: 'השכר חוזר לרמה של שיווי המשקל ⇒ חוזרים לנקודה A (Q = A)' }); return out; }
    if (S.temp) out.push({ h: '4. טווח ארוך, מ-B ל-Q. השינוי היה זמני', s: 'הטכנולוגיה חוזרת לקדמותה ⇒ W לא משתנה ⇒ SRAS חוזרת למקומה ⇒ LRAS לא זזה ⇒ חוזרים לנקודה A (Q = A)' });
    else if (!isFinite(S.PQ)) out.push({ h: '4. טווח ארוך: אין נקודה Q', s: 'W מתעדכן ⇒ SRAS זזה עוד ימינה ⇒ AD אנכית ⇒ Y לא משתנה ⇒ המחירים ממשיכים לרדת' });
    else {
      const s2 = dirOf(S.SRQ(at), S.SR(at, S.q.W));
      out.push({ h: '4. טווח ארוך, אחרי חידוש החוזה: מ-B ל-Q', s: `W מתעדכן ⇒ ${stp('(W/P)*', dirOf(S.ws, B.ws))} ⇒ ${stp('L*', dirOf(S.Lf, B.Lf))} ⇒ LRAS זזה ${side(dirOf(S.YF, B.YF))}${s2 ? ` ⇒ SRAS זזה עוד ${side(s2)}` : ''} ⇒ ${stp('P', dirOf(S.PQ, B.PB))}${dirOf(S.PQ, B.PB) ? ' בטווח הארוך' : ''} ⇒ Y מגיע ל-Y_F החדש${V(`: מ-${yv(S.YB)} ל-${yv(S.YF)}`)}`,
        n: kind === 'add' && S.lsk !== 'h' ? `W יורד או עולה בדיוק באחוז של P (${pc(S.PQ / B.PB - 1, 1)}), כי W/P חוזר ל-${n(S.ws, 1)}.` : '' });
    }
    return out;
  };
  // the two families of supply changes in the "what if" menu: a shift OF the production function, or a move ALONG it
  const SUP = {
    tech: MH.q('שיפור טכנולוגי', `<p>אותם עובדים מייצרים יותר, ולכן <b>העקומה עצמה זזה</b>. יש שני סוגים:</p><p><b>1. מעלה את MPL</b> (המספר שמכפיל את √L גדל): גם הביקוש לעבודה זז ימינה. בטווח הארוך L ו-W/P עולים.</p><p><b>2. קבוע</b> (רק המספר החופשי גדל): MPL לא משתנה, ולכן הביקוש לעבודה לא זז. בטווח הארוך L ו-W/P לא משתנים.</p><p>בשני הסוגים SRAS ו-LRAS זזות ימינה.</p>`),
    mig: MH.q('הגירה', `<p>הטכנולוגיה לא השתנתה, ולכן פונקציית הייצור לא זזה. יש יותר עובדים, ולכן <b>זזים לאורך אותה עקומה</b>: L עולה, Y עולה ו-MPL יורדת.</p><p><b>בשוק העבודה:</b> היצע העבודה זז ימינה, ונעים לאורך הביקוש לעבודה. לכן W/P יורד.</p><p><b>טווח קצר:</b> שום דבר לא משתנה, כי W קבוע והמעסיקים קובעים כמה עובדים יש. SRAS לא זזה.</p><p><b>טווח ארוך:</b> LRAS זזה ימינה, P יורד, ו-W יורד באחוז גדול יותר מ-P.</p><p><b>הזדקנות</b> היא אותו דבר בכיוון ההפוך: יש פחות עובדים, P עולה, ו-W עולה באחוז גדול יותר.</p>`)
  };
  Object.assign(window.MDYN.h, { mid, kays, yv });
  /* the values at the first reaction (A'), while P is still the old one */
  const atOld = (S, B) => { const m = mid(S, B), a = islm({ ...S.q, P: B.PB }); return { m, Y: m.d ? m.Yd : m.s ? m.Ys : B.YB, P: B.PB, i: m.d ? a.i : B.iB, CI: m.d ? a.CI : B.CIB, W: S.q.W, w: m.w, L: m.s ? m.L : B.LB }; };
  window.MDYN.h.atOld = atOld;
  CF.gen = {
    long: true,
    // one stage of the change: what is fixed, and the numbers of its point against A
    stage(S, B, k, ch, P, base) {
      const o = atOld(S, B), m = o.m, p3 = v => n(v, 3), w2 = v => n(v, Math.abs(v) < 20 ? 2 : 1), sup = m.s && !m.d, L_ = x => `<bdi dir="ltr">${x}</bdi>`;
      if (k === 'q' && !isFinite(S.PQ)) return '<div class="stg-t">אין נקודה Q: AD לא מגיעה ל-Y<sub>F</sub>.</div>';
      const v = k === 'k' ? o : k === 's' ? { Y: S.YB, P: S.PB, i: S.iB, W: S.q.W, w: S.wB, L: S.LB } : { Y: S.YQ, P: S.PQ, i: S.iQ, W: S.WQ, w: S.wQ, L: S.LQ };
      const t = k === 'k' ? `<b>P ו-W קבועים.</b> ${sup ? `הפירמות רוצות לייצר ${L_(yv(m.Ys))}, אבל קונים רק ${L_(yv(B.YB))}. לכן P ${m.Ys > B.YB ? 'ירד' : 'יעלה'}.` : m.d && m.s ? 'גם הביקוש וגם ההיצע זזו, ו-P עוד לא.' : m.d ? `רוצים לקנות ${L_(yv(m.Yd))}, אבל מייצרים רק ${L_(yv(B.YB))}. לכן P ${m.Yd > B.YB ? 'יעלה' : 'ירד'}.` : 'שום דבר עוד לא זז.'}`
        : k === 's' ? `<b>P זז, W עוד קבוע.</b> ${dirOf(S.wB, B.wB) ? `לכן השכר הריאלי ${S.wB < B.wB ? 'ירד' : 'עלה'}.` : 'השכר הריאלי לא השתנה.'}` : `<b>גם P וגם W זזו.</b> ${dirOf(S.YF, B.YF) ? `תעסוקה מלאה חדשה: Y<sub>F</sub> ${S.YF > B.YF ? 'גדל' : 'קטן'}.` : 'Y חזר ל-Y<sub>F</sub>.'}`;
      const c = (nm, a, b, f) => { const d = dirOf(a, b); return `<span dir="ltr">${nm} = ${f(a)} <i class="${d > 0 ? 'u' : d ? 'd' : ''}">${AR(d)}</i></span>`; }, one = ch.length === 1 && (ch[0].id === 'G' || ch[0].id === 'M') && ch[0].id, r = one ? (v.Y - B.YB) / (P[one] - base[one]) : 0;
      return `<div class="stg-t">${t}</div><div class="stg-v">${c('Y', v.Y, B.YB, yv)}${c('P', v.P, B.PB, p3)}${c('i', v.i, B.iB, x => pc(x, 2))}${c('W', v.W, B.q.W, w2)}${c('W/P', v.w, B.wB, w2)}${c('L', v.L, B.LB, x => n(x, 1))}${one ? `<span dir="ltr">ΔY/Δ${one} = ${n(Math.abs(r) < 5e-4 ? 0 : r, 3)}</span>` : ''}</div>`;
    },
    title: 'גרף דינמי: המודל הכללי במשק סגור: ביקוש והיצע ביחד',
    qp: [0, 1],
    intro: 'הנתונים של מבחן תש"ף: $C = 21{,}000 + 0.68(Y - T) - 5000i$, $I = 5000 + 0.08Y - 35{,}000i$, $G = T = 25{,}000$, $L = 6500 + 0.6Y - 50{,}000i$, $M = 64{,}800$, $Y_s = 34{,}464 + 4096L^{0.5}$, $L_s = 2(W/P)$. בהתחלה: $Y = 100{,}000$, $P = 1.2$, $W = 153.6$. כל שינוי מראה שלוש נקודות: <b>A</b> המוצא, <b>B</b> טווח קצר (W עוד קבוע), <b>Q</b> טווח ארוך (W מתעדכן).',
    params: [
      { t: 'צד הביקוש: מדיניות', items: [
        { id: 'G', label: 'צריכה ציבורית G', min: 15000, max: 40000, step: 500, val: 25000, fmt: v => n(v, 0) },
        { id: 'T0', label: 'מסים T', min: 15000, max: 35000, step: 500, val: 25000, fmt: v => n(v, 0) },
        { id: 'M', label: 'כמות הכסף M', min: 40800, max: 110400, step: 600, val: 64800, fmt: v => n(v, 0) }] },
      { t: 'צד ההיצע', items: [
        { id: 'W', label: 'השכר הנומינלי בהסכם W', min: 110.4, max: 220, step: 0.8, val: 153.6, fmt: v => n(v, 1) },
        { id: 'As', label: 'שינוי טכנולוגי קבוע (34,464 בדוגמה)', min: 26464, max: 42464, step: 500, val: 34464, fmt: v => n(v, 0) },
        { id: 'Bp', label: 'שינוי טכנולוגי בפריון (4,096 בדוגמה)', min: 3504, max: 4800, step: 16, val: 4096, fmt: v => n(v, 0) },
        { id: 's', label: 'היצע עבודה: L_s = s·(W/P)', min: 1, max: 4, step: 0.05, val: 2, fmt: v => v.toFixed(2) }] },
      { t: 'רגישויות', open: false, items: [
        { id: 'c', label: 'נטייה שולית לצרוך c', min: 0.5, max: 0.8, step: 0.01, val: 0.68, fmt: v => v.toFixed(2) },
        { id: 'br', label: 'רגישות ההשקעה לריבית', min: 0, max: 80000, step: 1000, val: 35000, fmt: v => n(v, 0) },
        { id: 'k', label: 'רגישות הביקוש לכסף לתוצר k', min: 0, max: 1, step: 0.02, val: 0.6, fmt: v => v.toFixed(2) },
        { id: 'h', label: 'רגישות הביקוש לכסף לריבית h', min: 10000, max: 500000, step: 5000, val: 50000, fmt: v => n(v, 0) }] }
    ],
    presets: [
      { g: 'שינויים בביקוש', t: 'G עולה ב-5,000', set: { G: 30000 } }, { t: 'M עולה ב-20%', set: { M: 77760 } },
      { g: 'שיפור טכנולוגי: תזוזה <u>של</u> פונקציית הייצור' + SUP.tech, t: 'שיפור שמעלה את MPL', set: { Bp: 4400 } }, { t: 'שיפור קבוע (+6,000)', set: { As: 40464 } },
      { g: 'הגירה: תזוזה <u>על</u> פונקציית הייצור' + SUP.mig, t: 'הגירה: היצע העבודה גדל', set: { s: 2.6 } }, { t: 'הפוך (הזדקנות): היצע העבודה קטן', set: { s: 1.4 } },
      { g: 'שינוי בשכר: רק SRAS זזה', t: 'השכר בהסכם עולה ל-170', set: { W: 170 } }],
    compute: p => gen6(p),
    eqs: S => { const q = S.q, A = S.sB.A, R = S.sB.R, MPE = S.sB.MPE; const a = (A - R * q.L0 / q.h) * S.Kp, bco = R * q.M / q.h * S.Kp;
      return `<div>AD: $Y = ${n(a, 0)}${sg(bco, 0)}/P$ · SRAS: $Y = ${n(q.As, 0)} + \\frac{${n(q.Bp, 0)}^2}{2·${n(q.W, 1)}}P = ${n(q.As, 0)}${sg(q.Bp * q.Bp / (2 * q.W), 0)}P$ · LRAS: $Y_F = ${n(S.YF, 0)}$</div><div>מכפילים: $K = ${n(S.K, 2)}$, $K' = ${n(S.Kp, 2)}$ · $(W/P)^* = ${n(S.ws, 2)}$, $L^* = ${n(S.Lf, 1)}$</div>`; },
    panels: [
      { t: 'AD-AS: המוצא A, טווח קצר B, טווח ארוך Q', draw(S, B) {
        const pts = [S.PB, B.PB, S.PQ].filter(isFinite), pm = Math.max(...pts) * 1.45, lo = Math.min(S.YF, B.YF, S.YB, B.YB), hi = Math.max(S.YF, B.YF, S.YB, B.YB), pad = Math.max(0.14 * B.YF, (hi - lo) * 1.1);
        const md = mid(S, B), xs = md.adas.map(z => z.x);
        const K = MK.kit({ xmin: Math.max(0, Math.min(lo - pad, ...xs.map(x => x - 0.06 * B.YF))), xmax: Math.max(hi + pad, ...xs.map(x => x + 0.08 * B.YF)), ymin: Math.min(...pts) * 0.5, ymax: pm, xl: 'Y', yl: 'P', ytf: v => v.toFixed(2) }, VS);
        const s0 = Pv => B.SR(Pv, B.q.W), s1 = Pv => S.SR(Pv, S.q.W);
        K.pair('fx', B.AD, S.AD, 0.15, pm, { c: 1, lab: 'AD', at: 'start' }).pair('fx', s0, s1, 0.05, pm, { c: 2, lab: 'SRAS', ...nmS(S, B, s0, s1) });
        if (isFinite(S.WQ)) K.extra('fx', Pv => S.SR(Pv, S.WQ), [s0, s1], 0.05, pm, { c: 4, id: 'SRASQ', lab: 'SRAS', sub: 'טווח ארוך' });
        K.pair('v', B.YF, S.YF, 0, 0, { c: 3, lab: 'LRAS', sub: 'טווח ארוך' });
        const kk = kays(S, B); abq(K, [B.YB, B.PB], [S.YB, S.PB], [S.YQ, S.PQ], yv, v => n(v, 3), 'Y', 'P', kk ? md.adas.map(z => ({ ...z, lab: "A' (K')" })) : md.adas, kk);
        return K.svg();
      } },
      { t: 'IS-LM: מה קורה לריבית', draw(S, B) {
        // K = the shift of IS at the old interest rate (no offset). A' = the new IS and M at the old P (after the first offset)
        const md = mid(S, B), sA = islm({ ...S.q, P: B.PB }), Y0 = S.K * (S.sB.A - S.sB.R * B.iB), isK = !B.sB.trap && Math.abs(Y0 / B.YB - 1) > 1e-4;
        const mids = [isK && { k: 'm', x: Y0, y: B.iB, lab: 'K', tip: 'K: התזוזה של IS כש-i עוד לא זז. בלי שום קיזוז' }, md.any && { k: md.l ? 'l' : 'k', x: md.d ? md.Yd : B.YB, y: md.d ? sA.i : B.iB, lab: "A'", tip: md.d ? "A': אחרי הקיזוז הראשון (הריבית). P עוד לא זז" : "A': הביקוש עוד לא השתנה, כי P עוד לא זז" }].filter(Boolean);
        const near = (v, f, w) => { const l = v.filter(isFinite), a = Math.min(...l), b = Math.max(...l), sp = Math.max((b - a) * f, b * w); return [Math.max(0, a - sp), b + sp]; };
        const [x0, xm] = near([B.YB, S.YB, S.YQ, ...mids.map(z => z.x)], 0.45, 0.12); let [y0, ym] = near([B.iB, S.iB, S.iQ, ...mids.map(z => z.y)], 0.9, 0.25); if (Math.min(B.iB, S.iB) < 1e-6) { y0 = 0; ym = Math.max(ym, 0.05); }
        const K = MK.kit({ xmin: x0, xmax: xm, ymin: y0, ymax: ym, xl: 'Y', yl: 'i', ytf: v => (v * 100).toFixed(1) + '%' }, VS), l0 = Y => lmI(B.q, B.sB, Y), l1 = Y => lmI(S.q, S.sB, Y), lA = Y => lmI(S.q, sA, Y);
        const isp = s => Array.from({ length: 141 }, (_, k) => { const i = ym * k / 140; return [s.K * (s.A - s.R * i), i]; });
        const lm = (q, s) => [q.k / q.h, (q.L0 - s.mp) / q.h], one = (a, b) => eqv(a[0], b[0]) && Math.abs(a[1] - b[1]) < 1e-9, L0 = lm(B.q, B.sB), L1 = lm(S.q, S.sB), LA = lm(S.q, sA), LQ = isFinite(S.PQ) ? lm(S.q, S.sQ) : null, isQ = l => LQ && one(LQ, l);
        const nmL = { sub0: ['לפני השינוי', one(LA, L0) && md.d && 'טווח קצר לפני שינוי P', isQ(L0) && 'טווח ארוך'].filter(Boolean).slice(-2).join(', וגם '), sub1: (one(LA, L1) ? 'טווח קצר' : 'טווח קצר אחרי שינוי P') + (isQ(L1) ? ', וגם טווח ארוך' : ''), subN: LQ && !isQ(L0) ? 'טווח קצר, לא זזה' : '' };
        K.pair('path', isp(B.sB), isp(S.sB), 0, 0, { c: 1, lab: 'IS' }).pair('fn', l0, l1, 0, xm, { c: 2, lab: 'LM', ...nmL });
        if (md.d) K.extra('fn', lA, [l0, l1], 0, xm, { c: 'var(--mk-k)', w: 2, id: 'LMA', lab: 'LM', sub: 'טווח קצר לפני שינוי P' + (isQ(LA) ? ', וגם טווח ארוך' : '') });
        if (isFinite(S.PQ)) K.extra('fn', Y => lmI(S.q, S.sQ, Y), [l0, l1], 0, xm, { c: 4, id: 'LMQ', lab: 'LM', sub: 'טווח ארוך' });
        K.pair('v', B.YF, S.YF, 0, 0, { c: 3, w: 1.6, lab: 'Y<tspan font-size="9">F</tspan>' });
        const kk = kays(S, B); if (kk) mids.forEach(z => { if (z.k === 'k') z.lab = "A' (K')"; }); abq(K, [B.YB, B.iB], [S.YB, S.iB], [S.YQ, S.iQ], yv, v => pc(v, 2), 'Y', 'i', mids, kk);
        return K.svg();
      } },
      { t: 'שוק העבודה', draw(S, B) {
        const ma = mid(S, B).labor[0] || {}, ws = [B.wB, S.wB, S.wQ, ma.y].filter(isFinite), Ls = [B.LB, S.LB, S.LQ, ma.x].filter(isFinite), wm = Math.max(...ws) * 1.35, w0 = Math.min(...ws) * 0.65, top = Math.max(...Ls);
        const K = MK.kit({ xmin: Math.max(0, Math.min(...Ls) - top * 0.5), xmax: top * 1.55, ymin: w0, ymax: wm, xl: 'L', yl: 'W/P' }, VS), lb = 'L<tspan font-size="10">s</tspan>';
        K.pair('fx', B.ld, S.ld, w0, wm, { c: 1, lab: 'L<tspan font-size="10">d</tspan>', at: 'start', sub: 'ביקוש לעבודה', sub1: S.temp ? 'רק בטווח הקצר' : 'אחרי השינוי' });
        if (S.lsk === 'v') K.one('v', S.L0, 0, 0, { c: 2, w: 2.8, lab: lb, sub: 'היצע עבודה' }); else if (S.lsk === 'h') K.one('h', S.w0, 0, 0, { c: 2, w: 2.8, lab: lb, sub: 'היצע עבודה' }); else K.pair('fx', x => B.q.s * x, x => S.q.s * x, w0, wm, { c: 2, lab: lb, sub: 'היצע עבודה', sub1: 'אחרי השינוי, טווח ארוך' });
        abq(K, [B.LB, B.wB], [S.LB, S.wB], [S.LQ, S.wQ], v => n(v, 1), v => n(v, Math.abs(v) < 20 ? 2 : 1), 'L', 'W/P', mid(S, B).labor);
        return K.svg();
      } },
      { t: 'פונקציית הייצור', draw(S, B) {
        const Ls = [B.LB, S.LB, S.LQ, (mid(S, B).prod[0] || {}).x].filter(isFinite), top = Math.max(...Ls), l0 = Math.max(0, Math.min(...Ls) - top * 0.6), l1 = top * 1.6, ys = [B.f(l0), S.f(l0), B.f(l1), S.f(l1)];
        const K = MK.kit({ xmin: l0, xmax: l1, ymin: Math.min(...ys), ymax: Math.max(...ys) * 1.02, xl: 'L', yl: 'Y' }, VS);
        K.pair('fn', B.f, S.f, l0, l1, { c: 2, lab: 'Y(L)', sub: 'פונקציית הייצור', sub1: S.temp ? 'רק בטווח הקצר' : 'אחרי השינוי' });
        abq(K, [B.LB, B.YB], [S.LB, S.YB], [S.LQ, S.YQ], v => n(v, 1), yv, 'L', 'Y', mid(S, B).prod);
        return K.svg();
      } }
    ],
    table(S, B) {
      const m = mid(S, B), sA = islm({ ...S.q, P: B.PB }), r = (lab, a, b, c, f, k) => { const d1 = dirOf(b, a), d2 = dirOf(c, a); return `<tr><th>${lab}</th><td class="n">${f(a)}</td>${m.any ? `<td class="n">${f(k)}</td>` : ''}<td class="n">${f(b)} <span class="${d1 > 0 ? 'u' : d1 < 0 ? 'd' : ''}">${AR(d1)}</span></td><td class="n">${f(c)} <span class="${d2 > 0 ? 'u' : d2 < 0 ? 'd' : ''}">${AR(d2)}</span></td></tr>`; };
      return `<table><tr><th></th><th>A מוצא</th>${m.any ? "<th>A' לפני ש-P זז</th>" : ''}<th>B טווח קצר</th><th>Q טווח ארוך</th></tr>${[
        r('תוצר Y', B.YB, S.YB, S.YQ, yv, m.d ? m.Yd : m.s ? m.Ys : S.YF), r('רמת מחירים P', B.PB, S.PB, S.PQ, v => n(v, 3), B.PB), r('ריבית i', B.iB, S.iB, S.iQ, v => pc(v, 2), m.d ? sA.i : B.iB),
        r('שכר נומינלי W', B.q.W, S.q.W, S.WQ, v => n(v, Math.abs(v) < 20 ? 2 : 1), m.l ? S.ws * B.PB : S.q.W), r('שכר ריאלי W/P', B.wB, S.wB, S.wQ, v => n(v, 2), m.l ? S.ws : m.w), r('תעסוקה L', B.LB, S.LB, S.Lf, v => n(v, 1), m.l ? S.Lf : m.L), r('C + I', B.CIB, S.CIB, S.CIQ, yv, m.d ? sA.CI : B.CIB)].join('')}</table>`;
    },
    result: [['Y בקצר', 'YB', v => n(v, 0)], ['P בקצר', 'PB', v => n(v, 3)], ['i בקצר', 'iB', v => pc(v, 2)], ['Y בארוך', 'YQ', v => n(v, 0)], ['P בארוך', 'PQ', v => n(v, 3)], ['W בארוך', 'WQ', v => n(v, 1)], ['i בארוך', 'iQ', v => pc(v, 2)]],
    idle: () => [{ h: 'AD יורדת', s: 'P↓ ⇒ <span class="ltr" dir="ltr">(M/P)ˢ↑</span> ⇒ i↓ ⇒ C↑ + I↑ ⇒ Y↑' }, { h: 'SRAS עולה (W קבוע)', s: 'P↑ ⇒ W/P↓ ⇒ L↑ ⇒ Y↑' }, { h: 'LRAS אנכית', s: 'W מתעדכן ⇒ W/P = (W/P)* ⇒ Y = Y_F' }],
    chain(S, B, ch) {
      const out = [];
      ch.forEach(({ id, d }) => {
        if (id === 'G' || id === 'T0') {
          const g = id === 'G' ? d : -d;
          out.push(...demChain(S, B, id, d, ch.length === 1));
          out.push({ h: id === 'G' ? "4. טווח ארוך, אחרי חידוש החוזה: K''' = 0" : '4. טווח ארוך, אחרי חידוש החוזה', s: id === 'G' ? T('W מתעדכן ⇒ SRAS זזה {r-} ⇒ P{+} עוד ⇒ Y חוזר ל-Y_F ⇒ i{+} ⇒ C + I{-} בדיוק ב-ΔG (דחיקה מלאה)', g) : T('W מתעדכן ⇒ SRAS זזה {r-} ⇒ P{+} עוד ⇒ Y חוזר ל-Y_F ⇒ i{+} ⇒ C + I חוזרים לסך הקודם (כי Y ו-G לא השתנו)', g) });
        } else if (id === 'M') {
          out.push(...demChain(S, B, id, d, ch.length === 1));
          out.push({ h: '3. טווח ארוך, אחרי חידוש החוזה: ניטרליות הכסף', s: T('W מתעדכן ⇒ SRAS זזה {r-} ⇒ P{+} ו-W{+} באותו אחוז כמו M ⇒ <span class="ltr" dir="ltr">(M/P)ˢ</span> חוזר ⇒ i, Y, C + I חוזרים לקדמותם', d) });
        } else if (id === 'W') {
          out.push(...techChain(S, B, 'W', d, ch.length === 1));
        } else if (id === 'Bp' || id === 'As') {
          out.push(...techChain(S, B, id === 'Bp' ? 'mpl' : 'add', d, ch.length === 1));
        } else if (id === 's') {
          out.push({ h: '1. טווח קצר: B נשארת על A', s: 'SRAS לא זזה ⇒ P לא משתנה', n: 'W קבוע והתעסוקה נקבעת לפי הביקוש לעבודה. לכן B נמצאת על A.' });
          const o1 = ch.length === 1, CI = S.q.cr ? 'C{+} ו-I{+}' : 'I{+}';
          out.push({ h: "2. חידוש החוזה, לפני ש-P זז: מ-A ל-A'", s: T(`היצע עבודה{+} ⇒ (W/P)*{-} ⇒ L*{+} ⇒ LRAS זזה {r+} ⇒ Y{+}${o1 ? `: מ-${yv(B.YB)} ל-${yv(S.YF)}` : ''}`, d), n: `זה מה שהפירמות רוצות לייצר בשכר החדש. הביקוש עדיין ${yv(B.YB)}.` });
          out.push({ h: "3. הקיזוז דרך המחירים: מ-A' ל-Q", s: T(`${d > 0 ? 'עודף היצע' : 'עודף ביקוש'} ⇒ P{-} ⇒ <span class="ltr" dir="ltr">(M/P)ˢ</span>{+} ⇒ i{-} ⇒ ${CI} ⇒ Y{+}${o1 ? `: הביקוש מ-${yv(B.YB)} ל-${yv(S.YF)}` : ''}`, d), n: 'W משתנה באחוז גדול יותר מ-P, כי גם השכר הריאלי זז לאותו כיוון.' });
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
     L6 – technology shocks and SRAS, with the edge cases
     ===================================================================== */
  const T0_ = { Bp: 4096, As: 34464 };
  const tech6 = p => {
    const trap = p.dem === 'v';
    // vertical AD: the same model with a lower G and more money, so that the interest rate is already 0 at A
    const q = { ...P6, Bp: p.Bp, As: T0_.As + p.add, G: p.G - (trap ? 10000 : 0), M: p.M * (trap ? 90000 / 64800 : 1) };
    const lr = p.dur === 't' ? { Bp: T0_.Bp, As: T0_.As } : { Bp: q.Bp, As: q.As };
    const eq = z => { const ws = p.ls === 'v' ? z.Bp / 32 : p.ls === 'h' ? 128 : Math.pow(z.Bp / (2 * Math.SQRT2), 2 / 3), Lf = p.ls === 'v' ? 256 : p.ls === 'h' ? Math.pow(z.Bp / 256, 2) : 2 * ws; return { ws, Lf, YF: z.As + z.Bp * Math.sqrt(Lf) }; };
    const { ws, Lf, YF } = eq(lr);
    const AD = Pv => islm({ ...q, P: Pv }).Y, SR = (Pv, W) => q.As + q.Bp * q.Bp * Pv / (2 * W), W = q.W;
    const PB = bisect(Pv => AD(Pv) - SR(Pv, W), 0.02, 40), YB = SR(PB, W), sB = islm({ ...q, P: PB });
    const PQ = Math.abs(AD(1.2) - YF) < 0.5 ? 1.2 : bisect(Pv => AD(Pv) - YF, 0.02, 60), ok = isFinite(PQ), sQ = ok ? islm({ ...q, P: PQ }) : {};
    const LB = Math.pow(q.Bp * PB / (2 * W), 2), WQ = ws * PQ, noAD = !ok;
    const w = [];
    if (noAD) w.push('אין נקודה Q: AD אנכית, והיא נמצאת משמאל ל-LRAS החדשה. המשק יכול לייצר יותר, אבל ירידת המחירים לא מגדילה את הביקוש. רק הרחבה פיסקלית (G) תעזור.');
    else if (trap) w.push('AD אנכית (הריבית 0). בטווח הקצר כל השינוי הטכנולוגי נראה במחירים, ו-Y לא זז.');
    if (p.ls === 'v') w.push('היצע העבודה אנכי: בטווח הארוך L לא משתנה, וכל ההשפעה על שוק העבודה היא בשכר הריאלי.');
    if (p.ls === 'h') w.push('היצע העבודה אופקי: בטווח הארוך השכר הריאלי לא משתנה, וכל ההשפעה על שוק העבודה היא בתעסוקה.');
    if (p.dur === 't') w.push('השינוי זמני: LRAS לא זזה, ובסוף Q חוזרת ל-A.');
    return { q, lsk: p.ls, temp: p.dur === 't', trap, ws, Lf, YF, AD, SR, SRQ: Pv => lr.As + lr.Bp * lr.Bp * Pv / (2 * WQ), PB, YB, iB: sB.i, CIB: sB.CI, wB: W / PB, LB, PQ, YQ: ok ? YF : NaN, iQ: sQ.i, CIQ: sQ.CI, WQ, wQ: ok ? ws : NaN, LQ: ok ? Lf : NaN, sB, sQ, K: sB.K, Kp: sB.Kp,
      mplB: W / PB, mplQ: ok ? ws : NaN, f: L => q.As + q.Bp * Math.sqrt(L), fQ: L => lr.As + lr.Bp * Math.sqrt(L), ld: v => Math.pow(q.Bp / (2 * v), 2), ldQ: v => Math.pow(lr.Bp / (2 * v), 2), warn: w.join('<br>') };
  };
  CF.tech = {
    long: true,
    title: 'גרף דינמי: שינוי טכנולוגי ו-SRAS',
    intro: 'אותם נתונים כמו בגרף של המודל הכללי: $Y_s = 34{,}464 + 4096L^{0.5}$, $L_s = 2(W/P)$, W = 153.6. שני סוגים של שינוי טכנולוגי: <b>בפריון</b> (המספר 4096, משנה את MPL) ו<b>קבוע</b> (המספר 34,464, לא משנה את MPL).',
    params: [
      { t: 'השינוי הטכנולוגי', items: [
        { id: 'Bp', label: 'פריון: משנה את MPL (4,096 במקור)', min: 3504, max: 4704, step: 16, val: 4096, fmt: v => n(v, 0) },
        { id: 'add', label: 'שינוי קבוע: לא משנה את MPL', min: -10000, max: 10000, step: 500, val: 0, fmt: v => (v > 0 ? '+' : '') + n(v, 0) }] },
      { t: 'צד הביקוש', items: [
        { id: 'M', label: 'כמות הכסף M', min: 50400, max: 86400, step: 600, val: 64800, fmt: v => n(v, 0) },
        { id: 'G', label: 'צריכה ציבורית G', min: 20000, max: 32000, step: 500, val: 25000, fmt: v => n(v, 0) }] }
    ],
    presets: [
      { t: '1. שיפור שמעלה את MPL', set: { Bp: 4400 } },
      { t: '2. שיפור קבוע', set: { add: 6000 } }
    ],
    compute: p => tech6(p),
    eqs: S => { const q = S.q; return `<div>ייצור לפני: $Y = 34{,}464 + 4096L^{0.5}$ · אחרי: $Y = ${n(q.As, 0)} + ${n(q.Bp, 0)}L^{0.5}$</div><div>$MPL = ${n(q.Bp / 2, 0)}L^{-0.5} = W/P$ ⇒ SRAS: $Y = ${n(q.As, 0)} + \\frac{${n(q.Bp, 0)}^2}{2·153.6}P = ${n(q.As, 0)} + ${n(q.Bp * q.Bp / 307.2, 0)}P$</div><div>טווח ארוך: $(W/P)^* = ${n(S.ws, 1)}$, $L^* = ${n(S.Lf, 1)}$, $Y_F = ${n(S.YF, 0)}$</div>`; },
    panels: [
      { t: 'AD-AS: לאן SRAS זזה', draw(S, B) {
        const pts = [S.PB, B.PB, S.PQ].filter(isFinite), pm = Math.max(...pts) * 1.35, lo = Math.min(S.YF, B.YF, S.YB, B.YB), hi = Math.max(S.YF, B.YF, S.YB, B.YB), pad = Math.max(12000, (hi - lo) * 1.1);
        const xs = mid(S, B).adas.map(z => z.x), K = MK.kit({ xmin: Math.min(lo - pad, ...xs.map(x => x * 0.95)), xmax: Math.max(hi + pad, ...xs.map(x => x * 1.05)), ymin: Math.min(...pts) * 0.55, ymax: pm, xl: 'Y', yl: 'P', ytf: v => v.toFixed(2) }, VS), s0 = Pv => B.SR(Pv, B.q.W), s1 = Pv => S.SR(Pv, S.q.W);
        // with a vertical AD the two solid lines stand on each other: draw LRAS wide and AD on top of it
        K.pair('v', B.YF, S.YF, 0, 0, { c: 3, lab: 'LRAS', w: S.trap ? 7 : 2.8 });
        K.pair('fx', B.AD, S.AD, 0.1, pm, { c: 1, lab: 'AD', at: 'start' }).pair('fx', s0, s1, 0.05, pm, { c: 2, lab: 'SRAS', ...nmS(S, B, s0, s1) });
        if (isFinite(S.PQ)) K.extra('fx', S.SRQ, [s0, s1], 0.05, pm, { c: 4, id: 'SRASQ', lab: 'SRAS', sub: 'טווח ארוך' });
        abq(K, [B.YB, B.PB], [S.YB, S.PB], [S.YQ, S.PQ], v => n(v, 0), v => n(v, 3), 'Y', 'P', mid(S, B).adas);
        return K.svg();
      } },
      { t: 'פונקציית הייצור: מה הטכנולוגיה שינתה', draw(S, B) {
        const Ls = [B.LB, S.LB, S.LQ].filter(isFinite), l0 = Math.max(0, Math.min(...Ls) - 170), l1 = Math.max(...Ls) + 170;
        const ys = [B.f(l0), S.f(l0), B.f(l1), S.f(l1)], K = MK.kit({ xmin: l0, xmax: l1, ymin: Math.min(...ys), ymax: Math.max(...ys) * 1.02, xl: 'L', yl: 'Y' }, VS);
        K.pair('fn', B.f, S.f, l0, l1, { c: 2, lab: 'Y(L)', sub: 'פונקציית הייצור', sub1: S.temp ? 'רק בטווח הקצר' : 'אחרי השינוי' });
        abq(K, [B.LB, B.YB], [S.LB, S.YB], [S.LQ, S.YQ], v => n(v, 1), yv, 'L', 'Y', mid(S, B).prod);
        return K.svg();
      } },
      { t: 'שוק העבודה', draw(S, B) {
        const ma = mid(S, B).labor[0] || {}, ws = [B.wB, S.wB, S.wQ, ma.y].filter(isFinite), Ls = [B.LB, S.LB, S.LQ, ma.x].filter(isFinite), wm = Math.max(...ws) * 1.35, w0 = Math.min(...ws) * 0.65;
        const K = MK.kit({ xmin: Math.max(0, Math.min(...Ls) - 130), xmax: Math.max(...Ls) + 150, ymin: w0, ymax: wm, xl: 'L', yl: 'W/P' }, VS);
        K.pair('fx', B.ld, S.ld, w0, wm, { c: 1, lab: 'L<tspan font-size="10">d</tspan>', at: 'start', sub: 'ביקוש לעבודה', sub1: S.temp ? 'רק בטווח הקצר' : 'אחרי השינוי' });
        const lb = 'L<tspan font-size="10">s</tspan>'; if (S.lsk === 'v') K.one('v', 256, 0, 0, { c: 2, w: 2.8, lab: lb, sub: 'היצע עבודה' }); else if (S.lsk === 'h') K.one('h', 128, 0, 0, { c: 2, w: 2.8, lab: lb, sub: 'היצע עבודה' }); else K.one('fx', v => 2 * v, w0, wm, { c: 2, w: 2.8, lab: lb, sub: 'היצע עבודה' });
        abq(K, [B.LB, B.wB], [S.LB, S.wB], [S.LQ, S.wQ], v => n(v, 1), v => n(v, Math.abs(v) < 20 ? 2 : 1), 'L', 'W/P', mid(S, B).labor);
        return K.svg();
      } }
    ],
    table(S, B) {
      const r = (lab, a, b, c, f) => { const d1 = dirOf(b, a), d2 = dirOf(c, a); return `<tr><th>${lab}</th><td class="n">${f(a)}</td><td class="n">${f(b)} <span class="${d1 > 0 ? 'u' : d1 < 0 ? 'd' : ''}">${AR(d1)}</span></td><td class="n">${isFinite(c) ? `${f(c)} <span class="${d2 > 0 ? 'u' : d2 < 0 ? 'd' : ''}">${AR(d2)}</span>` : 'אין'}</td></tr>`; };
      return `<table><tr><th></th><th>A מוצא</th><th>B טווח קצר</th><th>Q טווח ארוך</th></tr>${[
        r('תוצר Y', B.YB, S.YB, S.YQ, v => n(v, 0)), r('רמת מחירים P', B.PB, S.PB, S.PQ, v => n(v, 3)), r('ריבית i', B.iB, S.iB, S.iQ, v => pc(v, 2)), r('שכר נומינלי W', B.q.W, S.q.W, S.WQ, v => n(v, 1)),
        r('שכר ריאלי W/P', B.wB, S.wB, S.wQ, v => n(v, 2)), r('תעסוקה L', B.LB, S.LB, S.LQ, v => n(v, 1)), r('C + I', B.CIB, S.CIB, S.CIQ, v => n(v, 0))].join('')}</table>`;
    },
    result: [['Y בקצר', 'YB', v => n(v, 0)], ['P בקצר', 'PB', v => n(v, 3)], ['L בקצר', 'LB', v => n(v, 1)]],
    idle: () => [{ h: 'שיפור שמעלה את MPL', s: 'שיפור טכנולוגי: הפריון↑ ⇒ MPL↑ ⇒ L_d זזה ימינה ⇒ SRAS זזה ימינה' }, { h: 'שיפור קבוע', s: 'תוספת קבועה לתוצר↑ ⇒ MPL לא משתנה ⇒ L_d לא זזה ⇒ SRAS זזה ימינה' }],
    chain(S, B, ch, P, base) {
      const out = [];
      ch.forEach(c => { if (c.id === 'Bp' || c.id === 'add') out.push(...techChain(S, B, c.id === 'Bp' ? 'mpl' : 'add', c.d, ch.length === 1)); else out.push(...CF.gen.chain(S, B, [c], P, base)); });
      return out;
    },
    tasks: [
      { q: 'שיפור טכנולוגי שמעלה את MPL (4,096 ⇒ 4,400). בטווח הקצר, לאן יזוזו Y, P ו-W/P?', set: { Bp: 4400 }, vars: [['YB', 'Y'], ['PB', 'P'], ['wB', 'W/P']], why: 'W קבוע ו-P יורד, ולכן W/P עולה.' },
      { q: 'אותו שיפור, בטווח הארוך: לאן יזוזו L, W/P ו-P לעומת A?', set: { Bp: 4400 }, vars: [['LQ', 'L'], ['wQ', 'W/P'], ['PQ', 'P']] },
      { q: 'שיפור קבוע (+6,000) שלא משנה את MPL. בטווח הקצר, לאן יזוזו Y ו-L?', set: { add: 6000 }, vars: [['YB', 'Y'], ['LB', 'L']], why: 'P ירד ו-W קבוע ⇒ W/P עלה ⇒ מעסיקים פחות. התוצר גדל בכל זאת, אבל בפחות מ-6,000.' },
      { q: 'אותו שיפור קבוע, בטווח הארוך: לאן יזוזו L, W/P ו-Y לעומת A?', set: { add: 6000 }, vars: [['LQ', 'L'], ['wQ', 'W/P'], ['YQ', 'Y']], why: 'זו השאלה מחוברת 4.2 וממבחן תש"ף: MPL לא השתנתה, ולכן שוק העבודה חוזר לאותה נקודה.' }
    ]
  };

  // lesson 6 shows one model: the supply-side exercises are part of it (CF.tech stays only for the questions tab)
  CF.gen.tasks.push(...CF.tech.tasks.map(t => { const { add, ...r } = t.set, { dem, ...fr } = t.from || {}; return { ...t, set: add === undefined ? r : { ...r, As: P6.As + add }, from: dem === 'v' ? { ...fr, G: 15000, M: 90000 } : t.from && fr }; }));
  /* the same changes and exercises in the numbers of an exam: every size keeps its proportion to the lesson's example */
  CF.gen.forDs = (b, ds) => {
    const S = gen6(b), I = S.sB, r3 = v => +v.toPrecision(3), f = v => n(v, 4);
    const rnd = v => { const p = Math.pow(10, Math.floor(Math.log10(v))), x = v / p; return (x < 1.5 ? 1 : x < 3.5 ? 2 : x < 7.5 ? 5 : 10) * p; };
    // the size of a change is cut when it would push the interest rate to 0: the liquidity trap has its own cases
    const fit = mk => { for (const k of [1, 0.5, 0.25, 0.1]) { const l = mk(k); if (l.every(x => { const z = gen6({ ...b, ...x }); return isFinite(z.PQ) && !z.sB.trap && !z.sQ.trap; })) return l[0]; } return mk(0.1)[0]; };
    const G1 = fit(k => [{ G: b.G + rnd(0.05 * k * S.YF) }]).G, T1 = fit(k => [{ T0: b.T0 + rnd(0.05 * k * S.YF) }]).T0, M1 = fit(k => [{ M: b.M * (1 + 0.2 * k) }]).M, s1 = fit(k => [{ s: +(b.s * (1 + 0.3 * k)).toPrecision(4) }]).s;
    const dA = fit(k => [{ As: rnd(0.06 * k * S.YF) + b.As }]).As - b.As, up = fit(k => { const v = r3(b.Bp * (1 + 0.074 * k)); return [{ Bp: v }, { Bp: v, ls: 'h' }, { Bp: v, ls: 'v' }]; }).Bp, s0 = +(b.s * 0.7).toPrecision(4), dn = r3(b.Bp * 0.9375), W1 = r3(b.W * 1.107);
    // liquidity trap: at i = 0 the demand is exactly Y_F, and there is more money than people want to hold. The demand falls through G, and through I_0 when G is too small
    const cut = +(I.A - S.YF * (1 - I.MPE)).toFixed(6), G2 = b.G - cut >= 0.3 * b.G ? b.G - cut : +(b.G * (b.G + b.I0 - cut) / (b.G + b.I0)).toPrecision(2);
    const trap = { G: G2, I0: +(b.I0 - (cut - (b.G - G2))).toFixed(6), M: r3(1.13 * S.PQ * (b.L0 + b.k * S.YF)) };
    // M that keeps P where it was after the improvement
    const keepP = () => { const Y = gen6({ ...b, Bp: up }).YF, i = isI(I, Y); return { Bp: up, M: S.PQ * (b.L0 + b.k * Y - b.h * i) }; };
    const V = { G: { 30000: G1 }, T0: { 30000: T1 }, M: { 77760: M1 }, W: { 170: W1 }, Bp: { 4400: up, 3840: dn }, As: { 40464: b.As + dA, 28464: b.As - dA }, s: { 2.6: s1, 1.4: s0 } };
    const set = o => typeof o === 'function' ? keepP : Object.fromEntries(Object.entries(o).map(([k, v]) => [k, V[k][v]]));
    const from = o => o && (o.G ? { ...o, ...trap } : o);
    const tx = (t, o) => t && t.replace('זו השאלה מחוברת 4.2 וממבחן תש"ף: ', '').replace(/30,000|4,096 ⇒ 4,400|s מ-2 ל-2\.6|ל-170|6,000|5,000|20%/g, m => ({ '30,000': f(G1), '4,096 ⇒ 4,400': `${f(b.Bp)} ⇒ ${f(up)}`, 's מ-2 ל-2.6': `s מ-${f(b.s)} ל-${f(s1)}`, 'ל-170': 'ל-' + f(W1), '6,000': f(dA), '5,000': f(o.T0 ? T1 - b.T0 : G1 - b.G), '20%': f((M1 / b.M - 1) * 100) + '%' }[m]));
    let pr = CF.gen.presets.map(p => ({ ...p, t: tx(p.t, p.set), set: set(p.set), from: from(p.from) }));
    // the three changes that are solved one after the other in this question: first, and numbered
    if (ds && ds.three) {
      const is = (k, v) => p => typeof p.set === 'object' && Object.keys(p.set).length === 1 && p.set[k] === v && !p.from, l = [pr.find(is('G', G1)), pr.find(is('M', M1)), pr.find(is('Bp', up))];
      const t = [`G עולה ב-${f(G1 - b.G)}`, `M עולה ב-${f(M1 - b.M)}`, `שיפור טכנולוגי, ${f(b.Bp)} ⇒ ${f(up)}`]; let g = '';
      const rest = pr.filter(p => { if (p.g) g = p.g; p._g = g; return !l.includes(p); }).map((p, i, a) => ({ ...p, g: i && a[i - 1]._g === p._g ? '' : p._g }));
      pr = l.map((p, i) => ({ ...p, g: i ? '' : 'שלושת השינויים', t: `${i + 1}. ${t[i]}` })).concat(rest);
    }
    return { presets: pr, tasks: CF.gen.tasks.map(t => ({ ...t, q: tx(t.q, t.set), why: tx(t.why, t.set), set: set(t.set), from: from(t.from) })) };
  };

  /* =====================================================================
     L8 – FX market, presentation 8 example 1 (+ fixed rate)
     ===================================================================== */
  const FX0 = { x0: 585, xy: 0.01, xq: 500, n0: 3000, ny: 0.05, nq: 4 };
  const fx8 = p0 => { const p = { ...FX0, ...p0 };
    const k = p.Ps / p.P, F = p.F0 + 100 * p.gap;
    const S = E => p.x0 + p.xy * p.Ys + p.xq * E * k + F, D = E => p.n0 + p.ny * p.Y - p.nq * E * k;
    const Eeq = (p.n0 + p.ny * p.Y - p.x0 - p.xy * p.Ys - F) / ((p.xq + p.nq) * k);
    const E = p.reg === 'x' ? p.Eb : Eeq, q = E * k, X = p.x0 + p.xy * p.Ys + p.xq * q, N = p.n0 + p.ny * p.Y - p.nq * q, dR = p.reg === 'x' ? X + F - N : 0;
    return { m: p, reg: p.reg, k, F, Sf: S, Df: D, Eeq, E, q, X, N, NM: N - X, dR, dM: dR * (p.reg === 'x' ? p.Eb : 0), Eb: p.Eb,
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
      const K = MK.kit({ xmin: Math.max(0, x0), xmax: xm, ymax: em, xl: 'כמות מט"ח', yl: 'E', ytf: v => v.toFixed(1) }, VS);
      K.pair('fx', B.Sf, S.Sf, 0.1, em, { c: 2, lab: 'S' }).pair('fx', B.Df, S.Df, 0.1, em, { c: 1, lab: 'D' });
      if (S.reg === 'x') { K.pair('h', B.Eb, S.Eb, 0, 0, { c: 4, w: 2, lab: 'Ē' }); K.seg(S.Df(S.Eb), S.Eb, S.Sf(S.Eb), S.Eb, { c: 'r', w: 6, tip: tp('הפער שהבנק המרכזי סוגר', [['ΔR', n(S.dR, 1)]]) }); }
      if (B.Eeq > 0) K.pt('b', B.Sf(B.Eeq), B.Eeq, VS.same ? 'E' : 'לפני', n(B.Sf(B.Eeq), 0), n(B.Eeq, 2), tp(nm0(), [['כמות', n(B.Sf(B.Eeq), 1)], ['E', n(B.Eeq, 3)]]));
      if (S.Eeq > 0) K.pt('s', S.Sf(S.Eeq), S.Eeq, 'אחרי', n(S.Sf(S.Eeq), 0), n(S.Eeq, 2), tp(S.reg === 'x' ? 'השער שהשוק היה מגיע אליו בלי הבנק המרכזי' : nm1(), [['כמות', n(S.Sf(S.Eeq), 1)], ['E', n(S.Eeq, 3)]]));
        return K.svg();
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
      const K = MK.kit({ xmax: tm, ymin: Math.max(0, y0), noArrow: true, ymax: ym, xl: 'שנים', yl: 'E', ytf: v => v.toFixed(1) }, VS);
      K.area([...Array.from({ length: 41 }, (_, k) => [S.H * k / 40, S.up(S.H * k / 40)]), ...Array.from({ length: 41 }, (_, k) => [S.H * (40 - k) / 40, S.lo(S.H * (40 - k) / 40)])], { c: 1, op: 0.08 });
      const part = (s, f) => Array.from({ length: 41 }, (_, k) => [s.H * k / 40, f(s.H * k / 40)]);
      K.pair('path', part(B, B.up), part(S, S.up), 0, 0, { c: 1, lab: 'עליון', lab0: 'עליון לפני', lab1: 'עליון אחרי', at: 'mid' }).pair('path', part(B, B.lo), part(S, S.lo), 0, 0, { c: 3, lab: 'תחתון', lab0: 'תחתון לפני', lab1: 'תחתון אחרי', at: 'mid' }).pair('path', part(B, B.mid), part(S, S.mid), 0, 0, { c: 'm', w: 1.7, lab: 'אמצע', lab0: 'אמצע לפני', lab1: 'אמצע אחרי', at: 'mid' });
      const yr = v => n(v, 1) + ' שנים', e3 = v => n(v, 3);
      [['b', B], ['s', S]].forEach(([k, s]) => { K.pt(k, s.H, s.upH, '', yr(s.H), e3(s.upH), tpw('הגבול העליון בסוף התקופה', [`${e3(s.midH)}·(1 + ${n(s.up(0) / s.mid(0) - 1, 3)}) = ${e3(s.upH)}`, `${e3(s.upH)}/${n(s.E0, 2)} − 1 = ${pc(s.dep, 2)}`], 'קודם מגדילים את שער האמצע לפי השיפוע, ואז מוסיפים את הרוחב. היחס לשער של היום הוא הפיחות המרבי.')); K.pt(k, s.H, s.loH, '', yr(s.H), e3(s.loH), tpw('הגבול התחתון בסוף התקופה', [`${e3(s.midH)}·(1 − ${n(1 - s.lo(0) / s.mid(0), 3)}) = ${e3(s.loH)}`, `1 − ${e3(s.loH)}/${n(s.E0, 2)} = ${pc(s.app, 2)}`], 'קודם מגדילים את שער האמצע לפי השיפוע, ואז מורידים את הרוחב. היחס לשער של היום הוא הייסוף המרבי.')); K.pt(k, 0, s.E0, '', null, 'היום ' + n(s.E0, 2), tp('השער היום', [['E', e3(s.E0)]])); });
        return K.svg();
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
    panels: [{ t: 'התשואות (גבוה = טוב למשקיע, נמוך = טוב ללווה)', draw(S, B, p, b0) {
      const ym = Math.max(2, S.la, S.lb, S.ra, S.rb, B.la, B.lb) * 1.25, y0 = Math.min(0, S.ra, S.rb, S.lb) * 1.2;
      const G = StPanel({ xmin: 0, xmax: 4.4, ymin: y0, ymax: ym, xl: 'איפה', yl: 'תשואה %', xn: 1, xtf: () => '' });
      const how = (nm, v, q) => (/השקעה/.test(nm) ? / a/.test(nm) ? `${n(q.ia, 2)} − ${n(q.ra, 2)}` : `${n(q.ib, 2)} + ${n(q.e, 2)} − ${n(q.rb, 2)}` : / a/.test(nm) ? `${n(q.ia, 2)}` : `${n(q.ib, 2)} + ${n(q.e, 2)}`) + ` = ${n(v, 2)}%`;
      // before = solid outline, after = dashed outline
      const box = (x0, x1, v, c, dash, nm) => { G.area([[x0, 0], [x0, v], [x1, v], [x1, 0]], { c, op: dash ? 0.18 : 0.45, tip: tpw(nm, [how(nm, v, /לפני/.test(nm) && b0 ? b0 : p)], /השקעה/.test(nm) ? 'משקיע מחשב הכול במטבע של a, ומוריד את פרמיית הסיכון. הוא בוחר את העמוד הגבוה.' : 'לווה מחשב הכול במטבע של a. הסיכון לא משנה לו. הוא בוחר את העמוד הנמוך.') }); G.path([[x0, 0], [x0, v], [x1, v], [x1, 0]], { c, w: dash ? 3 : 2.4, dash: dash ? 1 : 0 }); G.label((x0 + x1) / 2, Math.max(v, 0), n(v, 2) + '%', { c: 'a', anchor: 'middle', dy: -7, fs: 12.5 }); };
      const bar = (x, v, c, lab, nm, w0) => { if (Math.abs(v - w0) < 1e-9) box(x - 0.3, x + 0.3, v, c, 0, nm); else { box(x - 0.4, x - 0.03, w0, c, 0, nm + ' (לפני)'); box(x + 0.03, x + 0.4, v, c, 1, nm + ' (אחרי)'); } G.label(x, 0, lab, { c: 'a', anchor: 'middle', dy: -8, fs: 15 }); };
      bar(0.6, S.ra, 1, 'a', 'תשואה להשקעה במדינה a', B.ra); bar(1.6, S.rb, 2, 'b', 'תשואה להשקעה במדינה b', B.rb); bar(2.8, S.la, 3, 'a', 'עלות הלוואה במדינה a', B.la); bar(3.8, S.lb, 4, 'b', 'עלות הלוואה במדינה b', B.lb);
      G.label(1.1, ym, 'השקעה', { c: 'a', anchor: 'middle', dy: 14 }); G.label(3.3, ym, 'הלוואה', { c: 'a', anchor: 'middle', dy: 14 });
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
  const OP0 = { C0: 1960, c: 0.86, T0: 2000, t: 0, cr: 500, I0: 370, iy: 0.04, br: 8000, X0: 800, xq: 3878, N0: 600, m: 0.15, nq: 1000, L0: 300, k: 0.25, h: 9000 };
  const open10 = p0 => { const p = { ...OP0, ...p0 };
    const k = p.k, L0 = p.L0, hh = p.h, oneMPE = 1 - (p.c * (1 - p.t) + p.iy - p.m), A0 = p.C0 - p.c * p.T0 + p.I0 + p.X0 - p.N0, Rr = p.cr + p.br, xq = p.xq + p.nq, Ps = p.Ps, is_ = p.is / 100;
    const sL = p.s || 1000, ws = Math.pow(p.z / (2 * Math.sqrt(sL)), 2 / 3), Lf = sL * ws, YF = 5000 + p.z * Math.sqrt(Lf);
    const AD = p.reg === 'f' ? (Pv => (p.M / Pv - L0 + hh * is_) / k) : (Pv => (A0 + p.G - Rr * is_ + xq * p.Eb * Ps / Pv) / oneMPE);
    const SR = (Pv, W) => 5000 + p.z * p.z * Pv / (2 * W);
    const at = (Y, Pv) => {
      const q = p.reg === 'f' ? (oneMPE * Y - A0 - p.G + Rr * is_) / xq : p.Eb * Ps / Pv; const E = p.reg === 'f' ? q * Pv / Ps : p.Eb;
      const Mv = p.reg === 'f' ? p.M : Pv * (L0 + k * Y - hh * is_);
      const Cc = p.C0 + p.c * (Y - p.T0 - p.t * Y) - p.cr * is_, Ii = p.I0 + p.iy * Y - p.br * is_, X = p.X0 + p.xq * q, N = p.N0 + p.m * Y - p.nq * q;
      return { Y, P: Pv, q, E, M: Mv, C: Cc, I: Ii, CI: Cc + Ii, NX: X - N, i: is_ };
    };
    const W = p.W;
    const co = { oneMPE, A0, Rr, xq, k, L0, hh };
    const PB = p.nos ? p.P : bisect(Pv => AD(Pv) - SR(Pv, W), 0.05, 30), PQ = p.nos ? NaN : bisect(Pv => AD(Pv) - YF, 0.02, 60);
    const b = at(p.nos ? AD(PB) : SR(PB, W), PB), qd = isFinite(PQ) ? at(YF, PQ) : {};
    return { m: p, co, nos: p.nos, reg: p.reg, AD, SR, W, YF: p.nos ? NaN : YF, ws, Lf, Pb: p.Eb, b, qd, PB, PQ, YB: b.Y, YQ: YF, EB: b.E, EQ: qd.E, MB: b.M, MQ: qd.M, NXB: b.NX, NXQ: qd.NX, CIB: b.CI, CIQ: qd.CI, qB: b.q, qQ: qd.q, iB: is_, iQ: is_, WQ: ws * PQ,
      warn: p.nos ? '' : !isFinite(PQ) || !isFinite(PB) ? 'אין שיווי משקל עם הנתונים האלה. החזר את הנתונים.' : '' };
  };
  const fix10 = P => { if (P.nos) return; const S = open10({ ...P, W: 100 }); P.W = +(S.ws * S.PQ).toFixed(4); };
  CF.open = {
    long: true,
    title: 'גרף דינמי: המודל הכללי במשק פתוח (i = i*)',
    intro: 'הנתונים של תרגילים 9.1 ו-10.1: $C = 1960 + 0.86Y_d - 500i$, $T = 2000$, $I = 370 + 0.04Y - 8000i$, $X = 800 + 3878q$, $N = 600 + 0.15Y - 1000q$, $L = 300 + 0.25Y - 9000i$, $i^* = 4\\%$, $P^* = 1.8$, $Y_s = 5000 + 2000L^{0.5}$, $L_s = 1000(W/P)$. בחר משטר. בשער נייד M = 71,666 ⇒ P = 1.4; בשער קבוע Ē = 5 ⇒ P = 0.9. <b>A</b> = המוצא, <b>B</b> = טווח קצר (W קבוע), <b>Q</b> = טווח ארוך.',
    params: [
      { t: 'משטר ומדיניות', items: [
        { id: 'reg', label: 'משטר שער החליפין', opts: [['f', 'שער נייד (הבנק קובע את M)'], ['x', 'שער קבוע Ē (M נקבע מעצמו)']], val: 'f' },
        { id: 'M', label: 'כמות הכסף M', min: 41666, max: 101666, step: 500, val: 71666, fmt: v => n(v, 0), show: P => P.reg === 'f' },
        { id: 'Eb', label: 'השער הקבוע Ē', min: 3, max: 8, step: 0.1, val: 5, fmt: v => v.toFixed(2), show: P => P.reg === 'x' },
        { id: 'G', label: 'צריכה ציבורית G', min: 0, max: 6000, step: 100, val: 2000, fmt: v => n(v, 0) },
        { id: 'P', label: 'רמת המחירים P', min: 0.5, max: 2, step: 0.05, val: 1, fmt: v => v.toFixed(2), show: P => P.nos },
        { id: 'is', label: 'הריבית בחו"ל i* (%)', min: 1, max: 8, step: 0.25, val: 4, fmt: v => v + '%' }] },
      { t: 'חו"ל וצד ההיצע', open: false, items: [
        { id: 'Ps', label: 'המחירים בחו"ל P*', min: 1.2, max: 2.6, step: 0.02, val: 1.8, fmt: v => v.toFixed(2) },
        { id: 'z', label: 'שינוי טכנולוגי: פריון (2,000 בדוגמה)', min: 1600, max: 2400, step: 20, val: 2000, fmt: v => n(v, 0) },
        { id: 's', label: 'היצע עבודה: L_s = s·(W/P) (1,000 בדוגמה)', min: 700, max: 1400, step: 20, val: 1000, fmt: v => n(v, 0) },
        { id: 'W', label: 'השכר הנומינלי בהסכם W', min: 5, max: 25, step: 0.1, val: 14, fmt: v => n(v, 2) }] }
    ],
    fixBase: fix10,
    presets: [
      { t: 'נייד: M +20%', set: P => ({ M: P.M * 1.2 }) }, { t: 'נייד: G +1,000', set: { G: 3000 } }, { t: 'נייד: i* עולה ל-5%', set: { is: 5 } }, { t: 'נייד: שיפור טכנולוגי', set: { z: 2160 } }, { t: 'נייד: נסיגה טכנולוגית', set: { z: 1860 } },
      { t: 'קבוע: G +1,000', from: { reg: 'x' }, set: { G: 3000 } }, { t: 'קבוע: פיחות Ē ל-6', from: { reg: 'x' }, set: { Eb: 6 } }, { t: 'קבוע: i* יורד ל-3%', from: { reg: 'x' }, set: { is: 3 } }, { t: 'קבוע: שיפור טכנולוגי', from: { reg: 'x' }, set: { z: 2160 } }
    ],
    compute: p => open10(p),
    eqs: (S, p) => { const is_ = p.is / 100;
      return `<div>${S.reg === 'f' ? `AD (מ-LM, i = i*): $Y = ${n((-300 + 9000 * is_) / 0.25, 0)} + ${n(p.M * 4, 0)}/P$ · q מ-IS: $Y = ${n((810 + p.G - 8500 * is_) / 0.25, 0)} + 19{,}512q$` : `AD (מ-IS עם $q = ĒP^*/P$): $Y = ${n((810 + p.G - 8500 * is_) / 0.25, 0)} + ${n(19512 * p.Eb * p.Ps, 0)}/P$ · M נקבע מ-LM`}</div><div>SRAS: $Y = 5000 + \\frac{${n(p.z, 0)}^2}{2·${n(S.W, 2)}}P$ · LRAS: $Y_F = ${n(S.YF, 0)}$ · $(W/P)^* = ${n(S.ws, 2)}$</div>`; },
    panels: [
      { t: 'AD-AS: המוצא A, טווח קצר B, טווח ארוך Q', draw(S, B) {
        if (S.nos) { const pm = Math.max(S.PB, B.PB) * 2, xm = Math.max(S.YB, B.YB) * 1.9, K = MK.kit({ xmax: xm, ymax: pm, xl: 'Y', yl: 'P', ytf: v => v.toFixed(2) }, VS); K.pair('fx', B.AD, S.AD, pm / 40, pm, { c: 1, lab: 'AD', at: 'start' }); ends(K, B.YB, B.PB, S.YB, S.PB, v => n(v, 0), v => n(v, 2), 'Y', 'P'); return K.svg(); }
        const pts = [S.PB, B.PB, S.PQ].filter(isFinite), pm = Math.max(...pts) * 1.45, lo = Math.min(S.YF, B.YF, S.YB, B.YB), hi = Math.max(S.YF, B.YF, S.YB, B.YB), pad = Math.max(0.14 * B.YF, (hi - lo) * 1.1);
        const xs = mid(S, B).adas.map(z => z.x), K = MK.kit({ xmin: Math.max(0, Math.min(lo - pad, ...xs.map(x => x * 0.95))), xmax: Math.max(hi + pad, ...xs.map(x => x * 1.05)), ymin: Math.min(...pts) * 0.5, ymax: pm, xl: 'Y', yl: 'P', ytf: v => v.toFixed(2) }, VS), s0 = Pv => B.SR(Pv, B.W), s1 = Pv => S.SR(Pv, S.W);
        K.pair('fx', B.AD, S.AD, 0.1, pm, { c: 1, lab: 'AD', at: 'start' }).pair('fx', s0, s1, 0.05, pm, { c: 2, lab: 'SRAS', ...nmS(S, B, s0, s1) });
        if (isFinite(S.WQ)) K.extra('fx', Pv => S.SR(Pv, S.WQ), [s0, s1], 0.05, pm, { c: 4, id: 'SRASQ', lab: 'SRAS', sub: 'טווח ארוך' });
        K.pair('v', B.YF, S.YF, 0, 0, { c: 3, lab: 'LRAS', sub: 'טווח ארוך' });
        abq(K, [B.YB, B.PB], [S.YB, S.PB], [S.YQ, S.PQ], v => n(v, 0), v => n(v, 3), 'Y', 'P', mid(S, B).adas);
        return K.svg();
      } },
      { t: 'IS-LM עם i = i*', draw(S, B) {
        const md = S.nos ? { any: false } : mid(S, B), xk = md.d ? md.Yd : B.YB, ys = [S.YB, B.YB, S.YQ, xk].filter(isFinite), hw = Math.max(Math.max(...ys) - Math.min(...ys), 0.08 * B.YB), xm = Math.max(...ys) + hw * 0.7, ym = Math.max(0.1, S.iB * 2.2, B.iB * 2.2);
        const K = MK.kit({ xmin: Math.max(0, Math.min(...ys) - hw * 0.7), xmax: xm, ymax: ym, xl: 'Y', yl: 'i', ytf: v => (v * 100).toFixed(1) + '%' }, VS);
        const isF = (s, b = s.b) => Y => (s.co.A0 + s.Gv - s.co.oneMPE * Y + s.co.xq * b.q) / s.co.Rr, lmF = (s, b = s.b) => Y => (s.co.L0 + s.co.k * Y - b.M / b.P) / s.co.hh;
        K.pair('fn', isF(B), isF(S), 0, xm, { c: 1, lab: 'IS', at: 'start' }).pair('fn', lmF(B), lmF(S), 0, xm, { c: 2, lab: 'LM' }).pair('h', B.iB, S.iB, 0, 0, { c: 'm', w: 2, lab: 'i*' });
        if (!S.nos && isFinite(S.PQ)) K.extra('fn', isF(S, S.qd), [isF(B), isF(S)], 0, xm, { c: 4, id: 'ISQ', lab: 'IS', sub: 'טווח ארוך', at: 'start' }).extra('fn', lmF(S, S.qd), [lmF(B), lmF(S)], 0, xm, { c: 4, id: 'LMQ', lab: 'LM', sub: 'טווח ארוך' });
        if (S.nos) K.pt('b', B.YB, B.iB, 'A', n(B.YB, 0), pc(B.iB, 2)).pt('s', S.YB, S.iB, 'B', n(S.YB, 0), pc(S.iB, 2));
        else abq(K, [B.YB, B.iB], [S.YB, S.iB], [S.YQ, S.iQ], v => n(v, 0), v => pc(v, 2), 'Y', 'i', md.any ? [{ k: md.l ? 'l' : 'k', x: xk, y: md.d ? S.iB : B.iB, lab: "A'", tip: "A': P עוד לא זז" }] : []);
        return K.svg();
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
        if (id === 'z') return { h: `שינוי טכנולוגי, שער ${fl ? 'נייד' : 'קבוע'}`, s: T(`פריון{+} ⇒ MPL{+} ⇒ L_d זזה {r+} ⇒ SRAS זזה {r+} ⇒ P{-} ⇒ ${fl ? '<span class="ltr" dir="ltr">(M/P)ˢ</span>{+}' : 'q{+} ⇒ X − N{+}'} ⇒ Y{+} ⇒ Y_F{+} (LRAS זזה {r+}) ⇒ P{-} בטווח הארוך`, d), n: fl ? 'בשער נייד: Y השתנה ו-i נשאר i*, ולכן היצוא נטו חייב לגדול או לקטון יחד עם Y (IS). זה קורה דרך q.' : 'בשער קבוע E לא זז. רק P משנה את q.' };
        if (id === 's') return { h: 'היצע העבודה', s: T(`היצע עבודה{+} ⇒ בטווח הקצר SRAS לא זזה ⇒ בטווח הארוך (W/P)*{-} ⇒ L*{+} ⇒ Y_F{+} ⇒ P{-} ⇒ ${fl ? 'q{+}' : 'q = ĒP*/P{+}'} ⇒ X − N{+}`, d), n: 'C ו-I זזות עם Y, כי הריבית נשארת i*.' };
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
      [['L', 'הביקוש לכסף (d = demand): כמה כסף ריאלי הציבור רוצה להחזיק'], ['(M/P)ˢ', 'היצע הכסף הריאלי (s = supply): כמה כסף ריאלי יש במשק. קו אנכי'], ['i', 'הריבית'], ['הנקודה', 'שיווי משקל בשוק הכסף: <span class="ltr" dir="ltr">(M/P)ˢ</span> = <span class="ltr" dir="ltr">(M/P)ᵈ</span>']],
      [['IS', 'כל הצירופים של Y ו-i שבהם שוק המוצרים בשיווי משקל (AE = Y)'], ['LM', 'כל הצירופים של Y ו-i שבהם שוק הכסף בשיווי משקל: <span class="ltr" dir="ltr">(M/P)ˢ</span> = <span class="ltr" dir="ltr">(M/P)ᵈ</span>'], [YF, 'התוצר בתעסוקה מלאה'], ['E', 'שיווי משקל בשני השווקים יחד']]
    ],
    baumol: [
      [['M', 'הכסף המזומן שבידך במשך החודש'], ['ממוצע', 'הכסף הממוצע שבידך: M̄ = Y/2n']],
      [['TC', 'העלות הכוללת (Total Cost) = עמלות + ריבית שהפסדת'], ['n', 'מספר המשיכות בחודש'], ['n*', 'מספר המשיכות הכי זול לפי הנוסחה']]
    ],
    ad: [
      [['IS', 'שיווי משקל בשוק המוצרים'], ['LM', 'שיווי משקל בשוק הכסף, ברמת המחירים P הנוכחית'], ['E', 'שיווי משקל בשני השווקים']],
      [['AD', 'הביקוש המצרפי (Aggregate Demand): כמה תוצר מבוקש בכל רמת מחירים P'], ['E', 'הנקודה על AD ברמת המחירים הנוכחית']]
    ],
    labor: [
      [['L<sub>d</sub>', 'הביקוש לעבודה (d = demand): כמה עובדים הפירמות רוצות'], ['L<sub>s</sub>', 'היצע העבודה (s = supply): כמה אנשים רוצים לעבוד'], ['W/P', 'השכר הריאלי'], ['E*', 'תעסוקה מלאה: הנקודה שמגיעים אליה אחרי שהשכר מתעדכן'], ['הקו האדום', 'אבטלה: יותר אנשים רוצים לעבוד ממה שהפירמות רוצות']],
      [['SRAS', 'ההיצע המצרפי בטווח הקצר (Short Run Aggregate Supply), כשהשכר W קבוע'], ['LRAS', 'ההיצע המצרפי בטווח הארוך (Long Run): קו אנכי בתעסוקה מלאה'], ['SRAS, טווח ארוך', 'SRAS אחרי שהשכר W התעדכן'], ['ארוך', 'הנקודה אחרי שהשכר W התעדכן']]
    ],
    gen: [
      [['AD', 'הביקוש המצרפי'], ['SRAS', 'ההיצע המצרפי בטווח הקצר'], ['SRAS, טווח ארוך', 'SRAS אחרי שהשכר W התעדכן'], ['LRAS', 'ההיצע בטווח הארוך (תעסוקה מלאה)'], ['A', 'נקודת המוצא'], ['B', 'אחרי השינוי, בטווח הקצר'], ['Q', 'בטווח הארוך']],
      [['IS', 'שיווי משקל בשוק המוצרים'], ['LM, לפני שינוי P', 'שוק הכסף אחרי המדיניות, ברמת המחירים של A'], ['LM, אחרי שינוי P', 'שוק הכסף ברמת המחירים של B'], ['LM, טווח ארוך', 'שוק הכסף ברמת המחירים של Q'], ['A, B, Q', 'אותן נקודות כמו בגרף AD-AS'], ['K', 'המכפיל המלא, כשהריבית עוד לא הגיבה'], ["K'", 'אחרי הקיזוז של הריבית (הנקודה A\')'], ["K''", 'אחרי הקיזוז של המחירים (הנקודה B)'], ["K'''", 'הטווח הארוך (הנקודה Q)']]
    ],
    tech: [
      [['AD', 'הביקוש המצרפי. שינוי טכנולוגי לא מזיז אותו'], ['SRAS, לפני השינוי', 'ההיצע לפני השינוי'], ['SRAS, טווח קצר', 'מיד אחרי השינוי הטכנולוגי, כש-W עוד קבוע'], ['SRAS, טווח ארוך', 'אחרי שגם W התעדכן'], ['LRAS', 'התוצר בתעסוקה מלאה'], ['A, B, Q', 'המוצא, הטווח הקצר והטווח הארוך']],
      [['Y(L)', 'כמה תוצר מייצר כל מספר של עובדים'], ['A, B, Q', 'אותן נקודות כמו בגרף AD-AS']],
      [['L<sub>d</sub>', 'הביקוש לעבודה: MPL = W/P'], ['L<sub>s</sub>', 'היצע העבודה'], ['A, B, Q', 'אותן נקודות. B תמיד על L<sub>d</sub>, כי בטווח הקצר התעסוקה נקבעת לפי הפירמות']]
    ],
    fx: [[['S', 'X&#36; + F: היצע מטבע חוץ (Supply): יצואנים ותנועות הון שמביאים דולרים'], ['D', 'N&#36;: ביקוש למטבע חוץ (Demand): יבואנים שצריכים דולרים'], ['E', 'שער החליפין: שקלים לדולר'], ['Ē', 'שער חליפין קבוע שהבנק המרכזי שומר עליו'], ['הקו האדום', 'הפער שהבנק המרכזי סוגר בקנייה או מכירה של דולרים']]],
    band: [[['E', 'שער החליפין'], ['עליון / תחתון', 'גבולות הרצועה: השער חייב להישאר ביניהם'], ['אמצע', 'השער המרכזי של הרצועה']]],
    parity: [[['a, b', 'שתי המדינות'], ['השקעה', 'כמה מרוויח מי ששם כסף בכל מדינה'], ['הלוואה', 'כמה עולה ללוות בכל מדינה']]],
    open: [
      [['AD', 'הביקוש המצרפי'], ['SRAS', 'ההיצע המצרפי בטווח הקצר'], ['SRAS, טווח ארוך', 'SRAS אחרי שהשכר W התעדכן'], ['LRAS', 'ההיצע בטווח הארוך'], ['A', 'נקודת המוצא'], ['B', 'אחרי השינוי, בטווח הקצר'], ['Q', 'בטווח הארוך']],
      [['IS', 'שיווי משקל בשוק המוצרים'], ['LM', 'שיווי משקל בשוק הכסף: <span class="ltr" dir="ltr">(M/P)ˢ</span> = <span class="ltr" dir="ltr">(M/P)ᵈ</span>'], ['i*', 'הריבית בעולם. עם תנועות הון חופשיות הריבית במשק שווה לה'], ['A, B', 'אותן נקודות כמו בגרף AD-AS']]
    ]
  };
  LEG.gen.push(LEG.tech[2], LEG.tech[1]);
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
