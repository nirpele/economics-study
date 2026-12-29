/* "כל השאלות על המודל" – one tab per lesson. Every change that a model can have is a question: tapping it makes the graph do
   the change, and the solution goes with the graph step by step: what changed, which curve moves, short run, long run, conclusion.
   Questions are registered with QL.add(course, lesson, { intro, groups: [[title, [question, ...]], ...] }).
   A question: { id, t: [title when up, title when down], cf: model key, v: slider id, up, dn, from, set, q, steps: [[kind, text or [texts], panel]], vars, trap, ex: [question ids] } */
(function () {
  'use strict';
  const H = window.MDYN.h, CF = window.MDYN.cfgs, REG = {};
  const KIND = { given: 'מה השתנה ומה קבוע', shift: 'איזו עקומה זזה', short: 'טווח קצר: מה קורה עכשיו', long: 'טווח ארוך: מה קורה בסוף', calc: 'מחשבים', why: 'למה זה קורה', effect: 'מה קורה בפועל', end: 'המסקנה למבחן' };
  // which state of the graph every kind of step shows: 0 = before, 1 = after (short run), 2 = with the long run
  const BTN = { given: 'התחלה', shift: 'מה זז', short: 'טווח קצר', long: 'טווח ארוך', calc: 'חישוב', why: 'למה', effect: 'התוצאה', end: 'מסקנה' };
  const ST = { given: 0, shift: 1, short: 1, effect: 1, why: 1, long: 2, end: 2 };

  document.head.insertAdjacentHTML('beforeend', `<style>
  .ql-s .eq .m{white-space:normal}
  .ql-g{margin:20px 0 6px;font-size:18px}
  .ql-l{display:grid;grid-template-columns:repeat(auto-fill,minmax(270px,1fr));gap:8px}
  .ql-i{display:flex;align-items:center;gap:10px;text-align:right;border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:12px;padding:10px 12px;min-height:52px;line-height:1.45}
  .ql-i:hover{border-color:var(--brand2)}
  .ql-i .no{flex:0 0 28px;height:28px;border-radius:50%;background:var(--code);display:grid;place-items:center;font-size:13px;font-weight:700}
  .ql-i.done .no{background:var(--ok);color:#fff}
  .ql-i .tx{flex:1;min-width:0}.ql-i .exn{display:block;font-size:13px;color:var(--muted)}
  .ql-top{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:10px 0}
  .ql-top .btn{min-height:42px}
  .ql h3{margin:6px 0}
  .ql-q{background:var(--idea);border-inline-start:5px solid var(--idealine);border-radius:12px;padding:10px 14px;margin:8px 0;font-weight:600}
  .ql-dir{display:inline-flex;border:1px solid var(--line);border-radius:999px;overflow:hidden}
  .ql-dir button{border:0;background:var(--panel);color:var(--ink);padding:8px 16px;min-height:42px}
  .ql-dir button.on{background:var(--brand);color:#fff;font-weight:600}
  .ql-pn{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0 2px}
  .ql-pn button{border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:9px;padding:6px 11px;font-size:14px;min-height:38px}
  .ql-pn button.on{border-color:var(--brand);box-shadow:0 0 0 1px var(--brand) inset;font-weight:600}
  .ql-fig svg{width:100%;height:auto;max-width:620px;display:block;margin:0 auto}
  .ql-c2{display:flex;justify-content:space-between;align-items:center;gap:8px}.ql-c2 button{border:0;background:none;color:var(--brand);font-size:14px;min-height:38px;white-space:nowrap}
  .ql .dyn{scroll-margin-top:118px}
  @media (max-width:640px){.ql-c2{flex-wrap:wrap}.ql-c2 .ql-cap{flex:1 1 100%}}
  @media (max-width:900px){.ql .dyn{padding:8px 10px}.ql:not(.s0) .ql-fig .axnote{display:none}.ql-pn{margin:2px 0}.ql-pn button{min-height:36px;padding:4px 10px}}
  .ql-dots{display:flex;gap:4px;margin:2px 0 6px}
  .ql-dots button{flex:1 1 auto;min-height:42px;border:1px solid var(--line);background:var(--bg);color:var(--ink);border-radius:10px;padding:2px 4px;font-size:14px;line-height:1.2}
  .ql-dots button.on{background:var(--brand);border-color:var(--brand);color:#fff;font-weight:700}.ql-dots button.past{border-color:var(--brand2)}
  .ql-figs{display:grid;gap:4px}
  @media (min-width:900px){.ql-figs.n2{grid-template-columns:1fr 1fr}.ql-figs.n3{grid-template-columns:1fr 1fr 1fr}}
  .ql-f{border:1px solid var(--line);border-radius:10px;padding:1px 4px;min-width:0}
  .ql-f.look{border-color:var(--accent);box-shadow:0 0 0 1px var(--accent) inset}
  .ql-f .ft{display:flex;align-items:center;gap:6px;font-size:13.5px;font-weight:600;min-height:26px}
  .ql-tt{all:unset;font-weight:600}
  .mac main h1{font-size:22px;margin:2px 0}.mac main h1+.sub{display:none}.mac .tabs{margin-top:6px}
  .ql-body details,.ql-more{border:1px solid var(--line);border-radius:10px;padding:2px 10px;margin:8px 0 2px;background:var(--panel)}
  .ql-body summary,.ql-more summary{cursor:pointer;font-size:14.5px;padding:6px 0;font-weight:600}
  .ex-bar{display:flex;flex-wrap:wrap;gap:8px;margin:10px 0;align-items:center}
  .ex-bar .btn.on{background:var(--brand);border-color:var(--brand);color:#fff}
  .ex-bar select{font:inherit;font-size:15px;min-height:42px;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:var(--ink);padding:4px 10px;max-width:100%}
  .ex-n{display:flex;flex-wrap:wrap;gap:6px;margin:8px 0}
  .ex-n button{width:37px;height:38px;border-radius:10px;border:1px solid var(--line);background:var(--panel);color:var(--ink);font-size:15px}
  .ex-n button.ok{background:var(--okbg);border-color:var(--ok)}.ex-n button.no{background:var(--badbg);border-color:var(--bad)}
  .ex-n button.on{box-shadow:0 0 0 2px var(--brand);font-weight:700}
  .ql-s{border:1px solid var(--line);border-radius:12px;padding:12px 14px;background:var(--bg);margin:6px 0}
  .ql-s.end{background:var(--okbg);border-color:var(--ok)}
  .ql-s .k{display:block;font-size:17px;font-weight:700;margin-bottom:4px}
  .ql-s .k small{color:var(--muted);font-weight:500;font-size:13px;display:block}
  .ql-s p{margin:6px 0}
  .ql-s .eq{text-align:start;font-size:16px;padding:8px 12px;margin:6px 0}
  .ql-s .trap,.ql-s .box{margin:10px 0 2px;font-size:16px}
  .ql-num{display:flex;flex-wrap:wrap;gap:6px;margin-top:10px}
  .ql-num span.c{background:var(--panel);border:1px solid var(--line);border-radius:9px;padding:4px 10px;font-size:14.5px;font-variant-numeric:tabular-nums}
  .ql-num .u{color:var(--ok);font-weight:800}.ql-num .d{color:var(--bad);font-weight:800}
  .ql-num small{color:var(--muted)}
  .ql-nav{display:flex;gap:8px;margin:10px 0}
  .ql-nav .btn{flex:1;min-height:48px;font-weight:600}
  .ql-sl{border-top:1px dashed var(--line);margin-top:12px;padding-top:8px}
  .ql-sl input[type=range]{direction:ltr;width:100%;height:30px}
  .ql-guess .pv{display:inline-flex;align-items:center;gap:4px;margin:6px 0 2px 14px}
  .ql-guess .pv button{min-width:42px;min-height:40px;border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:9px}
  .ql-guess .pv button.on{background:var(--brand);border-color:var(--brand);color:#fff}
  .ql .dyn-chip{white-space:normal;border-radius:16px}
  .ql-ex{margin-top:18px}
  .ql-ex>details{border:1px solid var(--line);border-radius:12px;background:var(--panel);margin:8px 0;padding:4px 12px}
  .ql-ex summary{cursor:pointer;padding:9px 0;font-weight:600;line-height:1.5}
  .ql-ex .q{box-shadow:none;border:0;padding:4px 0;margin:0}
  </style>`);

  /* text: {+}/{-} arrows, {w+}/{w-} עולה/יורד, {r+}/{r-} ימינה/שמאלה (as in macro-dyn), and {a|b} = a when up, b when down */
  const pick = (s, d) => String(s).replace(/\{([^{}|$]*)\|([^{}|$]*)\}/g, (m, a, b) => d > 0 ? a : b);
  const sub = s => H.subs(s).replace(/\b(L_d|L_s|Y_F)\b(?![^<]*>)/g, m => `<bdi dir="ltr">${m[0]}<sub>${m[2]}</sub></bdi>`);
  const plain = s => rich(H.bx(s));
  const line = (x, c) => {
    if (typeof x === 'function') x = x(c); if (x === null || x === undefined || x === '') return '';
    const s = H.T(pick(x, c.d), c.d);
    if (s[0] === '=') { const he = /[\u05d0-\u05ea]/.test(s); return `<div class="eq"${he ? '' : ' dir="ltr"'}>${rich(he ? s.slice(1).replace(/⇒/g, '⇐') : s.slice(1))}</div>`; }
    if (/⇒/.test(s) && !/[<]p|\. /.test(s)) { const st = s.split('⇒').map(z => z.trim()).filter(Boolean); return window.COURSE && window.COURSE.key === 'macro' ? MH.chips(st, z => sub(H.colorArrows(plain(H.stepFix(z))))) : `<div class="dyn-row">${st.map((z, k) => `${k ? '<span class="dyn-sep">⬅</span>' : ''}<span class="dyn-chip${k ? '' : ' first'}">${sub(H.colorArrows(plain(z)))}</span>`).join('')}</div>`; }
    return `<p>${sub(H.colorArrows(plain(s.replace(/(X − N|C \+ I)([↑↓])/g, (m, a, b) => `<bdi dir="ltr" style="white-space:nowrap">${a}<span style="color:var(--${b === '↑' ? 'ok' : 'bad'});font-weight:800">${b}</span></bdi>`))).replace(/<span style="color:var\(--(ok|bad)\);font-weight:800"><bdi[^>]*><span class="[ud]">([↑↓])<\/span><\/bdi>/g, '<span style="color:var(--$1);font-weight:800">$2'))}</p>`;
  };
  const lines = (t, c) => (Array.isArray(t) ? t : [t]).map(x => line(x, c)).join('');
  const nums = (vs, S, B) => {
    const it = vs.filter(v => isFinite(S[v[0]])).map(([k, lab, f, k0]) => { const b = B[k0 || k], d = H.dirOf(S[k], b); return `<span class="c">${rich(lab)}: <bdi>${f(b)}</bdi> ⬅ <b><bdi>${f(S[k])}</bdi></b> <span class="${d > 0 ? 'u' : d < 0 ? 'd' : ''}">${d ? H.AR(d) : '='}</span></span>`; });
    return it.length ? `<div class="ql-num"><small>לפני ⬅ אחרי, מחושב מהגרף:</small>${it.join('')}</div>` : '';
  };

  let IDX = {};
  const findQ = (C, id) => {
    const k = C.key; if (!IDX[k]) { const m = IDX[k] = {}; Object.values(C.questions).flat().forEach(q => { m[q.id] = q; }); Object.values(C.exams || {}).forEach(e => e.qs.forEach(q => { m[q.id] = { ...q, exam: 1 }; })); }
    return IDX[k][id];
  };
  const doneKey = (ck, id) => 'ql:' + ck + ':' + id;
  const isTwo = q => q.up !== undefined && q.dn !== undefined;
  const title = (q, d) => Array.isArray(q.t) ? q.t[d > 0 ? 0 : 1] : q.t;

  function list(host, ck, spec) {
    const all = spec.groups.flatMap(g => g[1]), C = window.COURSE; let no = 0;
    const dn = all.filter(q => store.get(doneKey(ck, q.id), 0)).length;
    host.innerHTML = `<p class="small">לחץ על שאלה, והגרף יעשה את השינוי. ${spec.intro ? MH.q('הרעיון של השיעור', '<p>' + spec.intro + '</p>') : ''} <span class="pill">${dn} מתוך ${all.length}</span></p>
      ${spec.groups.map(([t, qs]) => `<h3 class="ql-g">${rich(t)}</h3><div class="ql-l">${qs.map(q => { no++; const e = (q.ex || []).filter(x => (findQ(C, x) || {}).exam).length; return `<button class="ql-i${store.get(doneKey(ck, q.id), 0) ? ' done' : ''}" data-q="${q.id}"><span class="no">${store.get(doneKey(ck, q.id), 0) ? '✓' : no}</span><span class="tx">${rich(isTwo(q) ? (q.n || q.t.join(' / ')) : title(q, 1))}${e ? `<span class="exn">${e === 1 ? 'הופיע במבחן' : `הופיע ב-${e} שאלות מבחן`}</span>` : ''}</span></button>`; }).join('')}</div>`).join('')}`;
    host.querySelectorAll('[data-q]').forEach(b => b.onclick = () => { open(host, ck, spec, b.dataset.q); top(host); });
  }
  const top = host => { const y = host.getBoundingClientRect().top + window.scrollY - 130; if (window.scrollY > y) window.scrollTo(0, Math.max(0, y)); };

  function open(host, ck, spec, id) {
    const C = window.COURSE, all = spec.groups.flatMap(g => g[1]), at = all.findIndex(q => q.id === id), q = all[at]; if (!q) return list(host, ck, spec);
    const cf0 = q.cf && CF[q.cf], cfg = cf0 && cf0.qp ? { ...cf0, panels: cf0.qp.map(i => cf0.panels[i]) } : cf0, items = cfg ? cfg.params.flatMap(g => g.items) : [];
    const def = {}; items.forEach(z => { def[z.id] = z.val; });
    const vs = window.MK.newState({ same: true, zoom: !!q.zoom, h: cfg ? window.MDYN.hgt(cfg.panels.length) : 0 }); let raf = 0;
    let d = q.d || 1, step = 0, pn = null, base = null, P = null, B = null, guess = {}, full = false; let numsOpen = false;
    const vars = q.vars || (cfg && cfg.ql) || [];
    const vS = Array.isArray(vars) ? vars : vars.s || [], vL = Array.isArray(vars) ? vars : vars.l || [];
    const st = q.steps.map(s => ({ k: s[0], h: s[3] || KIND[s[0]] || s[0], b: s[1], p: s[2], bt: s[4], g: q.calc ? 0 : ST[s[0]] === undefined ? 1 : ST[s[0]] }));
    const target = () => { const o = {}; if (q.v) o[q.v] = d > 0 ? q.up : q.dn; const e = typeof q.set === 'function' ? q.set({ ...base }, d) : q.set; return { ...base, ...o, ...(e || {}) }; };
    const reset = () => {
      if (!cfg) return;
      base = { ...def, ...(q.from || {}) }; if (cfg.fixBase) cfg.fixBase(base);
      B = cfg.compute(base); P = q.calc ? { ...base } : target();
    };
    const ctx = () => { const S = cfg ? cfg.compute(P) : {}; return { S, B, P, b: base, d, n: H.n, pc: H.pc }; };
    const slIds = q.sl || (q.v ? [q.v] : []);
    const guessV = q.guess === false || q.calc || !cfg ? [] : (q.guess ? q.guess.map(k => vL.concat(vS).find(v => v[0] === k)).filter(Boolean) : (vL.length ? vL : vS).slice(0, 3));

    host.innerHTML = `<div class="ql"><div class="ql-top"><button class="btn" data-a="list">☰ כל השאלות</button>${isTwo(q) ? `<span class="ql-dir"><button data-d="1">↑ ${q.dl ? q.dl[0] : 'עלייה'}</button><button data-d="-1">↓ ${q.dl ? q.dl[1] : 'ירידה'}</button></span>` : ''}</div>
      <div class="ql-q"></div>
      <div class="dyn"><div class="ql-dots"></div>${cfg ? `<div class="ql-figs n${cfg.panels.length}">${cfg.panels.map((z, i) => `<div class="ql-f" data-f="${i}"><div class="ft"><span>${z.t.split(':')[0].replace(/^(AD-AS|IS-LM)/, '<button type="button" class="ql-tt" tabindex="-1" dir="ltr">$1</button>')}</span>${window.MDYN.help(q.cf, i)}</div><div class="ql-fig"></div></div>`).join('')}</div><div class="ql-c2"><span class="dyn-cap ql-cap"></span><button data-a="arr"></button><button data-a="zoom"></button></div>` : ''}
        <div class="ql-body"></div>
        <div class="ql-nav"><button class="btn pri" data-a="next">השלב הבא ←</button></div>
        ${slIds.length ? `<div class="ql-sl"><div class="small">${q.calc ? 'שנה את הנתונים, והחישוב יתעדכן:' : 'שנה את גודל השינוי, והגרף והמספרים יתעדכנו:'}</div>${slIds.map(k => { const z = items.find(i => i.id === k); return z.opts ? stSelect(z) : stSlider(z); }).join('')}</div>` : ''}
        </div>
      <div class="ql-ex"></div>
      <div class="ql-nav">${at > 0 ? `<button class="btn" data-go="${all[at - 1].id}">→ השאלה הקודמת</button>` : ''}${at < all.length - 1 ? `<button class="btn" data-go="${all[at + 1].id}">השאלה הבאה ←</button>` : ''}</div></div>`;
    const $q = s => host.querySelector(s);

    const paint = (Pv, g) => {
      if (!cfg) return;
      const p = g === 0 && !q.calc ? base : Pv, S = cfg.compute(p), bS = q.calc ? S : B; vs.noQ = q.calc ? undefined : g < 2;
      const svgs = window.MDYN.figs(cfg, S, bS, p, q.calc ? p : base, vs, q.calc || g === 0 || JSON.stringify(p) === JSON.stringify(base)); host.querySelectorAll('.ql-fig').forEach((f, i) => { f.innerHTML = svgs[i]; }); { const ab = $q('[data-a="arr"]'); if (ab) { ab.hidden = !vs.hasArr; ab.textContent = vs.arr ? '➜ הסתר חצים' : '➜ הצג חצים'; } }
    };
    const animate = () => {
      cancelAnimationFrame(raf); const g = full ? 2 : st[step].g;
      if (matchMedia('(prefers-reduced-motion: reduce)').matches) return paint(P, g);
      const to = P, t0 = performance.now();
      const tick = now => { if (!host.isConnected || !$q('.ql-fig')) return; const u = Math.min(1, (now - t0) / 900), e = u < .5 ? 2 * u * u : 1 - Math.pow(-2 * u + 2, 2) / 2, m = { ...to }; Object.keys(to).forEach(k => { if (typeof to[k] === 'number' && typeof base[k] === 'number') m[k] = base[k] + (to[k] - base[k]) * e; }); paint(u < 1 ? m : to, u < 1 ? 1 : g); if (u < 1) raf = requestAnimationFrame(tick); };
      raf = requestAnimationFrame(tick);
    };
    const body = (s, i, c) => {
      const last = s.k === 'end', v = s.k === 'short' || s.k === 'effect' ? vS : s.k === 'long' ? vL : last && !q.calc ? (vL.length ? vL : vS) : [];
      let h = `<div class="ql-s${last ? ' end' : ''}"><span class="k">${rich(s.h)}</span>${lines(s.b, c)}`;
      if (v.length && cfg && !(last && st.some(x => x.k === 'long' || x.k === 'effect' || x.k === 'short'))) { const t = nums(v, c.S, B); if (t) h += `<details${numsOpen ? ' open' : ''} class="ql-nd"><summary>📊 המספרים</summary>${t}</details>`; }
      if (last && guessV.length && Object.keys(guess).length) h += `<div class="ql-num"><small>הניחוש שלך:</small>${guessV.filter(z => z[0] in guess).map(z => { const r = H.dirOf(c.S[z[0]], B[z[3] || z[0]]); return `<span class="c">${rich(z[1])} ${H.AR(guess[z[0]])} ${r === guess[z[0]] ? '<span class="u">✓ נכון</span>' : `<span class="d">✗ בפועל ${H.AR(r)}</span>`}</span>`; }).join('')}</div>`;
      if (last && q.trap) h += `<div class="box trap"><b class="t">⚠ איפה טועים</b>${lines(q.trap, c)}</div>`;
      if (i === 0 && guessV.length && !full) h += `<details class="ql-guess"><summary>🤔 רוצה לנחש קודם?</summary><div class="small">סמן לאן כל משתנה יזוז ${st.some(x => x.k === 'long') && vL.length && vL !== vS ? 'בסוף, בטווח הארוך' : ''}. הבדיקה תופיע במסקנה.</div>${guessV.map(z => `<span class="pv">${rich(z[1])}: ${[1, 0, -1].map(x => `<button data-g="${z[0]}" data-v="${x}" aria-label="${x > 0 ? 'עולה' : x < 0 ? 'יורד' : 'לא משתנה'}"${guess[z[0]] === x ? ' class="on"' : ''}>${H.AR(x)}</button>`).join('')}</span>`).join('')}</details>`;
      return h + '</div>';
    };
    const draw = (anim) => {
      const c = ctx(), s = st[step]; host.firstElementChild.classList.toggle('s0', step === 0 && !full);
      host.querySelectorAll('[data-d]').forEach(b => b.classList.toggle('on', +b.dataset.d === d));
      $q('.ql-q').innerHTML = `${at + 1}. ` + H.colorArrows(plain(H.T(pick(typeof q.q === 'function' ? q.q(c) : q.q, d), d)));
      $q('.ql-dots').innerHTML = full ? '' : st.map((z, i) => `<button data-s="${i}" class="${i === step ? 'on' : i < step ? 'past' : ''}" aria-label="שלב ${i + 1}: ${z.h}">${/^שלב .:/.test(z.h) ? (z.k === 'end' ? 'מסקנה' : z.h.slice(0, 5)) : z.bt || BTN[z.k] || z.h}</button>`).join('');
      $q('.ql-body').innerHTML = full ? st.map((z, i) => body(z, i, c)).join('') : body(s, step, c);
      $q('[data-a="next"]').textContent = step < st.length - 1 ? 'השלב הבא ←' : at < all.length - 1 ? 'השאלה הבאה ←' : 'סיימת. לכל השאלות';
      if (cfg) {
        pn = s.p === undefined ? q.p : s.p; host.querySelectorAll('.ql-f').forEach((f, i) => f.classList.toggle('look', cfg.panels.length > 1 && i === pn && step > 0));
        const g = full ? 2 : s.g; $q('.ql-cap').textContent = q.calc || q.cf === 'ratio' ? '' : g === 0 ? 'המצב לפני השינוי.' : g === 1 && st.some(z => z.k === 'long' && !z.bt) ? 'קו רציף: לפני. קו מקווקו: אחרי, בטווח הקצר.' : 'קו רציף: לפני. קו מקווקו: אחרי.';
        $q('[data-a="zoom"]').textContent = vs.zoom ? '↔ כל הגרף' : '🔍 הגדל את הנקודות'; $q('[data-a="zoom"]').style.display = /^(ratio|bop|parity|growth)$/.test(q.cf) ? 'none' : '';
        slIds.forEach(k => { const z = items.find(i => i.id === k), el = $q(`.ql-sl [data-p="${k}"]`); if (el && document.activeElement !== el) el.value = P[k]; const o = $q(`[data-o="${k}"]`); if (o) o.textContent = z.fmt ? z.fmt(+P[k]) : H.n(P[k]); });
        cancelAnimationFrame(raf); if (anim && !q.calc) animate(); else paint(P, g);
      }
      if (step === st.length - 1 || full) { store.set(doneKey(ck, q.id), 1); exam(); }
    };
    const exam = () => {
      const h = $q('.ql-ex'); if (h.dataset.on) return; h.dataset.on = 1;
      const qs = (q.ex || []).map(x => findQ(C, x)).filter(Boolean); if (!qs.length) return;
      h.innerHTML = `<h3>📝 אותו רעיון בשאלות אמיתיות (${qs.length})</h3><div class="small">נסה עכשיו לבד, לפי אותו סדר שלבים.</div>`;
      qs.forEach((z, i) => { const dt = document.createElement('details'); dt.innerHTML = `<summary>${z.exam ? 'מבחן' : 'תרגול'}: ${rich(z.src || '')}${z.src ? '' : ' שאלה ' + (i + 1)}</summary>`; dt.addEventListener('toggle', () => { if (dt.open && !dt.dataset.on) { dt.dataset.on = 1; dt.appendChild(renderQuestion(z, i, { fresh: true, label: 'נסה לבד' })); } }); h.appendChild(dt); });
    };
    const go = i => { const g0 = st[step].g; const nd = $q('.ql-nd'); if (nd) numsOpen = nd.open; step = i; if (cfg) { const y = $q('.dyn').getBoundingClientRect().top; if (Math.abs(y - 118) > 40) window.scrollTo(0, window.scrollY + y - 118); } draw(g0 === 0 && st[i].g > 0); };
    host.onclick = e => {
      const b = e.target.closest('button'); if (!b || !host.contains(b)) return; const z = b.dataset;
      if (z.go) { open(host, ck, spec, z.go); top(host); return; }
      if (z.d) { d = +z.d; guess = {}; full = false; step = 0; reset(); draw(); return; }
      if (z.s !== undefined) return go(+z.s);
      if (z.g) { guess[z.g] = +z.v; b.parentElement.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); return; }
      if (z.a === 'list') { cancelAnimationFrame(raf); host.onclick = host.oninput = null; list(host, ck, spec); top(host); }
      if (z.a === 'next') { if (step < st.length - 1) go(step + 1); else if (at < all.length - 1) { open(host, ck, spec, all[at + 1].id); top(host); } else { host.onclick = host.oninput = null; list(host, ck, spec); top(host); } }
      if (z.a === 'arr') { vs.arr = !vs.arr; draw(); }
      if (z.a === 'zoom') { vs.zoom = !vs.zoom; draw(); }
    };
    host.onchange = null; host.oninput = e => {
      const nd = $q('.ql-nd'); if (nd) numsOpen = nd.open;
      const el = e.target.closest('.ql-sl [data-p]'); if (!el) return; const k = el.dataset.p;
      P[k] = items.find(i => i.id === k).opts ? el.value : +el.value;
      if (!q.calc) { if (k === q.v) { const x = Math.sign(P[k] - base[k]); if (x && isTwo(q)) d = x; else if (x && !isTwo(q) && x !== Math.sign((q.up === undefined ? q.dn : q.up) - base[k])) P[k] = base[k]; } if (!full && st[step].g === 0) step = Math.min(1, st.length - 1); }
      draw();
    };
    reset(); draw();
  }

  /* ---------- exam questions inside the lesson ---------- */
  const EXL = { macro: { 'mx82a35-23': 9, 'mx82b35-12': 8 } };
  const BYC = {};
  const byQ = () => { const ck = window.COURSE.key; if (BYC[ck]) return BYC[ck]; const BYQ = BYC[ck] = {}; Object.entries(REG[ck]).forEach(([l, s]) => s.groups.forEach(g => g[1].forEach(q => (q.ex || []).forEach(x => (BYQ[x] = BYQ[x] || []).push([+l, q.id]))))); return BYQ; };
  const lessonOf = id => (EXL[window.COURSE.key] || {})[id] || (byQ()[id] || [[0]]).slice(-1)[0][0];
  const letters = s => String(s).replace(/<[^>]+>/g, '').replace(/[^\u05d0-\u05eaA-Za-z0-9]/g, '');
  function examTab(m, tabs, lid, toModel) {
    const C = window.COURSE, ex = Object.entries(C.exams).flatMap(([e, v]) => v.qs.filter(q => lessonOf(q.id) === +lid).map(q => ({ q, e, t: v.navTitle.replace(/ \(.*$/, '') })));
    const same = new Set(ex.map(z => letters(z.q.q).slice(0, 45))), pr = (C.questions[lid] || []).filter(q => !same.has(letters(q.q).slice(0, 45))).map(q => ({ q, e: '', t: '' }));
    const b = tabs.querySelector('[data-t="quiz"]'); b.textContent = `📝 שאלות ממבחנים (${ex.length})`;
    b.onclick = () => {
      tabs.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); try { history.replaceState(null, '', `#/${C.key}/lesson/${lid}/quiz`); } catch (e) {}
      const old = m.querySelector('#tabc'), h = document.createElement('div'); old.innerHTML = ''; old.appendChild(h);
      let src = ex.length ? 'ex' : 'pr', f = '', i = 0;
      const names = [...new Map(ex.map(z => [z.e, z.t]))];
      const draw = () => {
        const L = (src === 'ex' ? ex : pr).filter(z => !f || z.e === f); i = Math.max(0, Math.min(i, L.length - 1)); const z = L[i], sv = q => store.get(quizKey(q.id), null);
        h.innerHTML = `<div class="ex-bar"><button class="btn${src === 'ex' ? ' on' : ''}" data-x="ex">ממבחנים (${ex.length})</button><button class="btn${src === 'pr' ? ' on' : ''}" data-x="pr">תרגול נוסף (${pr.length})</button>${src === 'ex' && names.length > 1 ? `<select aria-label="בחירת מבחן"><option value="">כל המבחנים</option>${names.map(([e, t]) => `<option value="${e}"${e === f ? ' selected' : ''}>${t} (${ex.filter(y => y.e === e).length})</option>`).join('')}</select>` : ''}</div>
          <div class="ex-n">${L.map((y, k) => { const s = sv(y.q); return `<button data-i="${k}" class="${s ? s.ok ? 'ok' : 'no' : ''}${k === i ? ' on' : ''}" aria-label="שאלה ${k + 1}${s ? s.ok ? ', נכון' : ', טעות' : ''}">${k + 1}</button>`; }).join('')}</div><div class="ex-q"></div>
          <div class="ql-nav">${i > 0 ? '<button class="btn" data-m="-1">→ הקודמת</button>' : ''}${i < L.length - 1 ? '<button class="btn pri" data-m="1">השאלה הבאה ←</button>' : ''}</div>
          <div class="ex-bar">${(byQ()[z.q.id] || []).filter(y => y[0] === +lid).slice(0, 1).map(y => `<button class="btn" data-g="${y[1]}">🔬 הרעיון הזה על הגרף</button>`).join('')}${window.MDYN.dsOf(z.q.id, lid) ? '<button class="btn acc" data-d="1">📥 טען את הנתונים להסבר ולגרף</button>' : ''}<button class="btn" data-r="1">↺ לענות שוב</button></div>`;
        h.querySelector('.ex-q').appendChild(renderQuestion(z.q, i, { onAnswer: (q, ok) => { h.querySelector(`[data-i="${i}"]`).classList.add(ok ? 'ok' : 'no'); } }));
        const sl = h.querySelector('select'); if (sl) sl.onchange = () => { f = sl.value; i = 0; draw(); };
        h.onclick = e => {
          const t = e.target.closest('button'); if (!t || !h.contains(t)) return; const d = t.dataset;
          if (d.x) { src = d.x; f = ''; i = 0; draw(); } else if (t.closest('.ex-n')) { i = +d.i; draw(); } else if (d.m) { i += +d.m; draw(); top(h); } else if (d.r) { store.set(quizKey(z.q.id), null); draw(); } else if (d.g) toModel(d.g); else if (d.d) { const w = window.MDYN.dsOf(z.q.id, lid); window.MDYN.pending = w; if (w.lesson === +lid) tabs.querySelector('[data-t="explain"]').click(); else location.hash = `#/${C.key}/lesson/${w.lesson}/explain`; }
        };
      };
      draw();
    };
  }

  /* the tab in the lesson page */
  const add = (ck, lid, spec) => { (REG[ck] = REG[ck] || {})[lid] = spec; };
  const lesson0 = ROUTES.lesson;
  ROUTES.lesson = (m, a) => {
    const want = a[1] === 'model', wantQ = a[1] === 'quiz' && !!(REG[window.COURSE.key] || {})[a[0]]; lesson0(m, want || wantQ ? [a[0]] : a);
    document.body.classList.toggle('mac', !!REG[window.COURSE.key]);
    const ck = window.COURSE.key, spec = REG[ck] && REG[ck][a[0]], tabs = m.querySelector('.tabs'); if (!spec || !tabs) return;
    const b = document.createElement('button'); b.textContent = '🔬 כל השאלות על המודל'; b.dataset.t = 'model'; tabs.children[0].after(b);
    b.onclick = () => { tabs.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b)); try { history.replaceState(null, '', `#/${ck}/lesson/${a[0]}/model`); } catch (e) {} const old = m.querySelector('#tabc'), h = document.createElement('div'); old.innerHTML = ''; old.appendChild(h); if (qid) { const i = qid; qid = null; open(h, ck, spec, i); } else list(h, ck, spec); };
    let qid = want && a[2];
    examTab(m, tabs, a[0], id => { qid = id; b.click(); window.scrollTo(0, 0); });
    if (want) b.click(); if (wantQ) tabs.querySelector('[data-t="quiz"]').click();
  };
  window.QL = { add, EXL, REG, open, findQ };
})();
