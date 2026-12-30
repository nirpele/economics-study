/* Courses that are mostly memory work (no graphs): short summary, flash cards, questions, open questions and a full exam.
   A course is plain data: window.THEORY.add({ key, name, short, logo, exam, lessons: [{ short, title, blurb, sec, cards, mc, open, drills }] }) */
(function () {
  'use strict';
  const css = `<style>
  .th-fc{perspective:1200px;margin:12px 0}.th-card{width:100%;min-height:210px;border:1px solid var(--line);border-radius:16px;background:var(--panel);color:inherit;font:inherit;padding:22px 18px;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;gap:10px;cursor:pointer}
  .th-card .big{font-size:23px;font-weight:700;line-height:1.4}.th-card .ans{font-size:18px;line-height:1.65}.th-card.back{border:2px solid var(--brand)}
  .th-row{display:flex;gap:8px;flex-wrap:wrap;margin:10px 0}.th-row .btn{flex:1;min-height:46px}
  .th-open textarea{width:100%;min-height:110px;box-sizing:border-box;border:1px solid var(--line);border-radius:10px;background:var(--panel);color:inherit;font:inherit;padding:10px;margin:8px 0}
  .th-chk{display:flex;gap:10px;align-items:flex-start;padding:8px 0;border-bottom:1px solid var(--line);line-height:1.6}.th-chk:last-child{border-bottom:0}.th-chk input{width:22px;height:22px;flex:none;margin-top:2px}
  .th-clock{position:sticky;top:60px;z-index:4;text-align:center;font-weight:700;background:var(--panel);border:1px solid var(--line);border-radius:10px;padding:6px 10px;margin:10px 0}
  .th-f{border:1px solid var(--line);border-inline-start:4px solid var(--brand);border-radius:10px;padding:8px 12px;margin:8px 0;line-height:1.7}
  .th-t{width:100%;border-collapse:collapse;margin:8px 0}.th-t td,.th-t th{border:1px solid var(--line);padding:7px 9px;text-align:right;vertical-align:top}
  </style>`;
  document.head.insertAdjacentHTML('beforeend', css);
  const T = window.THEORY = {};
  const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.charCodeAt(0), 16777619); h ^= h >>> 15; h = Math.imul(h, 2246822507); h ^= h >>> 13; h = Math.imul(h, 3266489909); return (h ^ (h >>> 16)) >>> 0; };
  /* the right answer is written first in the data; here the order is mixed, always the same way for the same question */
  const last = o => /^(כל התשובות|אף תשובה|אף אחת)/.test(o) ? 1 : 0; /* "all of the above" stays at the end */
  const mix = (id, right, wrong) => { const a = [right, ...wrong], ord = a.map((_, i) => i).sort((x, y) => last(a[x]) - last(a[y]) || hash(id + '|' + x) - hash(id + '|' + y)); return { o: ord.map(i => a[i]), a: ord.indexOf(0) }; };
  T.add = C => {
    C.theory = true; C.questions = {}; C.exams = {}; C.guided = {}; C.games = [];
    C.lessons.forEach((L, i) => {
      L.id = i + 1;
      C.questions[L.id] = (L.mc || []).map((q, k) => { const id = `${C.key}-${L.id}-${q.id || k + 1}`; return { id, tp: L.tp || L.short, q: q.q, d: q.d, ...mix(id, q.r, q.w), s: q.s, src: q.src, lvl: q.lvl, ex: q.ex }; });
      L.open = (L.open || []).map((o, k) => ({ ...o, id: `${C.key}-o${L.id}-${o.id || k + 1}`, tp: L.tp || L.short }));
    });
    window.COURSES[C.key] = C;
  };
  const E = s => (typeof s === 'string' && /^\s*</.test(s) ? rich(s) : `<p>${rich(s)}</p>`);
  /* ---- pages ---- */
  const P = {};
  const baseNav = nav;
  nav = function () {
    const C = window.COURSE; if (!C.theory) return baseNav();
    const k = C.key, a = (r, n, t, x = '') => `<a href="#/${k}/${r}" data-r="${r}"><span class="num">${n}</span>${t}${x}</a>`;
    const pc = id => { const s = quizStats(C.questions[id]); return `<span class="pct">${s.n ? Math.round(100 * s.c / s.n) : 0}%</span>`; };
    return `<div class="brand"><div class="logo">${C.logo}</div><div><b>${C.name}</b><small>${C.sub || ''}</small></div></div>
    <div class="cswitch">${Object.values(window.COURSES).map(c => `<a href="#/${c.key}/home" class="${c.key === k ? 'on' : ''}">${c.logo} ${c.short}</a>`).join('')}</div>
    ${a('home', '⌂', 'דף הבית')}<h6>נושאי המבחן</h6>${C.lessons.map(l => a('lesson/' + l.id, l.id, l.short, pc(l.id))).join('')}
    <h6>תרגול</h6>${a('sim', '📝', 'מבחן מלא')}${a('cards', '🃏', 'כל הכרטיסיות')}${a('opens', '✍', 'כל השאלות הפתוחות')}${a('mistakes', '↺', 'השאלות שטעיתי בהן')}
    ${C.formulas ? `<h6>כלים</h6>${a('formulas', '∑', 'דף נוסחאות')}` : ''}
    <div style="margin-top:16px"><button class="btn" id="resetBtn">איפוס התקדמות</button></div>`;
  };
  const known = c => store.get('fc:' + c.id, 0);
  const deckOf = (C, L) => (L ? [L] : C.lessons).flatMap(l => (l.cards || []).map((c, i) => ({ id: `${C.key}-${l.id}-${i}`, f: c[0], b: c[1], l })));
  P.home = m => {
    const C = window.COURSE, all = Object.values(C.questions).flat(), s = quizStats(all), D = deckOf(C), kn = D.filter(c => known(c) > 0).length;
    m.innerHTML = `<div class="hero"><h1>${C.name}</h1><p>${C.lead || ''}</p><div class="readout">${[`${C.lessons.length} נושאים`, `${all.length} שאלות אמריקאיות`, `${C.lessons.reduce((z, l) => z + l.open.length, 0)} שאלות פתוחות`, `${D.length} כרטיסיות`].map(x => `<span style="background:rgba(255,255,255,.15)">${x}</span>`).join('')}</div></div>
    <div class="box tip"><b class="t">🎯 מבנה המבחן</b>${C.exam.info}</div>
    <p class="small">נפתרו נכון ${s.c} מתוך ${s.n} שאלות · ${kn} מתוך ${D.length} כרטיסיות כבר בזיכרון</p>
    <h2>הנושאים</h2><div class="grid3">${C.lessons.map(l => { const q = quizStats(C.questions[l.id]); return `<a class="tile" href="#/${C.key}/lesson/${l.id}"><span class="n">נושא ${l.id}</span><b>${l.title}</b><span class="small">${l.blurb}</span><div class="bar"><i style="width:${q.n ? 100 * q.c / q.n : 0}%"></i></div><span class="small">${q.c}/${q.n} נפתרו נכון</span></a>`; }).join('')}</div>
    <h2>תרגול</h2><div class="grid3">
    <a class="tile" href="#/${C.key}/sim"><b>📝 מבחן מלא</b><span class="small">${C.exam.short}</span></a>
    <a class="tile" href="#/${C.key}/cards"><b>🃏 כרטיסיות</b><span class="small">מושג בצד אחד, הסבר בצד השני. מה שלא ידעת חוזר.</span></a>
    <a class="tile" href="#/${C.key}/opens"><b>✍ שאלות פתוחות</b><span class="small">כותבים, משווים לתשובה, ומסמנים מה היה חסר.</span></a>
    <a class="tile" href="#/${C.key}/mistakes"><b>↺ מה שטעיתי בו</b><span class="small">חזרה רק על מה שעוד לא יושב.</span></a></div>
    ${C.note ? `<div class="box">${C.note}</div>` : ''}`;
  };
  /* flash cards: cards that were missed come back in the same round; known cards come last next time */
  const cards = (host, deck) => {
    let q = shuffle(deck).sort((a, b) => known(a) - known(b)), back = false, done = 0; const total = q.length;
    const draw = () => {
      if (!q.length) { host.innerHTML = `<div class="card center"><div class="big">🎉</div><p>עברת על כל ${total} הכרטיסיות.</p><button class="btn pri">עוד סיבוב</button></div>`; $('button', host).onclick = () => cards(host, deck); return; }
      const c = q[0];
      host.innerHTML = `<p class="small">${done} מתוך ${total} · נושא: ${c.l.short}</p><div class="th-fc"><button type="button" class="th-card${back ? ' back' : ''}">${back ? `<span class="small">${rich(c.f)}</span><span class="ans">${rich(c.b)}</span>` : `<span class="big">${rich(c.f)}</span><span class="small">נסה לענות בקול, ואז לחץ להפוך</span>`}</button></div>
      ${back ? `<div class="th-row"><button class="btn" data-k="0">לא ידעתי</button><button class="btn pri" data-k="1">ידעתי</button></div>` : ''}`;
      $('.th-card', host).onclick = () => { back = !back; draw(); };
      $$('[data-k]', host).forEach(b => b.onclick = () => { const ok = b.dataset.k === '1'; store.set('fc:' + c.id, ok ? known(c) + 1 : 0); q.shift(); if (ok) done++; else q.splice(Math.min(4, q.length), 0, c); back = false; draw(); });
    };
    draw();
  };
  /* open question: write, compare, tick what was in the answer. onScore gets the share of points (0-1) */
  const openQ = (o, i, opt = {}) => {
    const el = document.createElement('div'); el.className = 'q th-open'; const key = 'op:' + o.id, sv = opt.exam ? {} : store.get(key, {});
    el.innerHTML = `<div class="qh"><span class="qn">${opt.label || 'שאלה פתוחה ' + (i + 1)}</span>${o.src ? `<span class="src">${o.src}</span>` : ''}</div><div class="qt">${rich(o.q)}</div>${renderGivens(o.d)}<textarea placeholder="התשובה שלך"></textarea><div class="qtools"><button class="btn pri shw">הצג תשובה ובדוק את עצמך</button></div><div class="solbox"></div>`;
    const ta = $('textarea', el); ta.value = sv.t || ''; ta.oninput = () => { if (!opt.exam) store.set(key, { ...store.get(key, {}), t: ta.value }); };
    el._show = () => {
      const c = opt.exam ? [] : store.get(key, {}).c || [];
      $('.solbox', el).innerHTML = `<div class="sol"><b>מה צריך להופיע בתשובה? סמן מה שכתבת.</b>${o.pts.map((p, k) => `<label class="th-chk"><input type="checkbox" data-p="${k}"${c.includes(k) ? ' checked' : ''}><span>${rich(p)}</span></label>`).join('')}<p class="sc"></p>${o.x ? `<div class="box idea"><b class="t">💡 שים לב</b>${rich(o.x)}</div>` : ''}</div>`;
      const upd = () => { const on = $$('[data-p]', el).filter(b => b.checked).map(b => +b.dataset.p); $('.sc', el).innerHTML = `<b>${on.length} מתוך ${o.pts.length} נקודות</b>`; if (!opt.exam) store.set(key, { t: ta.value, c: on }); opt.onScore && opt.onScore(on.length / o.pts.length); };
      $$('[data-p]', el).forEach(b => b.onchange = upd); upd(); const s = $('.shw', el); if (s) s.remove();
    };
    if (opt.exam) $('.qtools', el).remove(); else { $('.shw', el).onclick = el._show; if (sv.c) el._show(); }
    return el;
  };
  P.lesson = (m, [id, tab]) => {
    const C = window.COURSE, L = C.lessons.find(l => l.id == id); if (!L) return P.home(m); const qs = C.questions[L.id];
    const tabs = [['explain', '📖 סיכום'], ['cards', `🃏 כרטיסיות (${(L.cards || []).length})`], ['quiz', `📝 אמריקאיות (${qs.length})`]]; if (L.open.length) tabs.push(['open', `✍ פתוחות (${L.open.length})`]); if (L.drills) tabs.push(['drill', '🔁 תרגול חישובים']);
    m.innerHTML = `<div class="small">נושא ${L.id} מתוך ${C.lessons.length}${L.from ? ' · ' + L.from : ''}</div><h1>${L.title}</h1><div class="tabs">${tabs.map(t => `<button data-t="${t[0]}">${t[1]}</button>`).join('')}</div><div id="tabc"></div>
    <div style="display:flex;justify-content:space-between;margin-top:30px">${L.id > 1 ? `<a class="btn" href="#/${C.key}/lesson/${L.id - 1}">→ הקודם</a>` : '<span></span>'}${L.id < C.lessons.length ? `<a class="btn pri" href="#/${C.key}/lesson/${L.id + 1}">הבא ←</a>` : ''}</div>`;
    const tc = $('#tabc', m);
    const go = t => {
      $$('.tabs button', m).forEach(b => b.classList.toggle('on', b.dataset.t === t)); try { history.replaceState(null, '', `#/${C.key}/lesson/${L.id}/${t}`); } catch (e) {}
      tc.innerHTML = '';
      if (t === 'explain') tc.innerHTML = L.sec.map(s => `<h2>${rich(s.h)}</h2><p class="cl-key">${rich(s.k)}</p>${(s.r || []).map(r => `<details class="cl-r"><summary><span>${rich(r[0])}</span></summary><div class="box">${E(r[1])}</div></details>`).join('')}`).join('');
      if (t === 'explain' && window.PRAC) window.PRAC.mount(tc, C.key, L.id);
      if (t === 'cards') cards(tc, deckOf(C, L));
      if (t === 'quiz') qs.forEach((q, i) => tc.appendChild(renderQuestion(q, i)));
      if (t === 'open') L.open.forEach((o, i) => tc.appendChild(openQ(o, i)));
      if (t === 'drill') renderDrills(tc, L);
    };
    $$('.tabs button', m).forEach(b => b.onclick = () => go(b.dataset.t)); go(tabs.some(t => t[0] === tab) ? tab : 'explain');
  };
  P.cards = m => { m.innerHTML = '<h1>🃏 כל הכרטיסיות</h1><div id="fc"></div>'; cards($('#fc', m), deckOf(window.COURSE)); };
  P.opens = m => { const C = window.COURSE; m.innerHTML = '<h1>✍ כל השאלות הפתוחות</h1>'; C.lessons.forEach(l => { if (!l.open.length) return; m.insertAdjacentHTML('beforeend', `<h2>${l.short}</h2>`); l.open.forEach((o, i) => m.appendChild(openQ(o, i))); }); };
  /* full exam: same number of questions, points and time as the real one, spread evenly over the topics */
  P.sim = m => {
    const C = window.COURSE, X = C.exam, hk = 'sim:' + C.key, hist = store.get(hk, []), real = Object.values(C.questions).flat().filter(q => q.ex).sort((a, b) => a.ex - b.ex); let tick = null;
    m.innerHTML = `<h1>📝 מבחן מלא</h1><p class="cl-key">${X.short}</p>${hist.length ? `<p class="small">ציונים קודמים: ${hist.map(h => h.s).join(' · ')}</p>` : ''}<div class="th-row"><button class="btn pri" id="go">התחל מבחן חדש</button>${real.length ? `<button class="btn" id="goReal">${X.realName}</button>` : ''}</div><div id="ex"></div>`;
    const start = isReal => {
      clearInterval(tick); const h = $('#ex', m); h.innerHTML = '<div class="th-clock"></div>'; const end = Date.now() + X.min * 6e4, clk = $('.th-clock', h);
      const show = () => { if (!clk.isConnected) return clearInterval(tick); const s = Math.max(0, Math.round((end - Date.now()) / 1e3)); clk.textContent = s ? `נשארו ${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}` : 'הזמן נגמר. אפשר לסיים ולהגיש.'; }; show(); tick = setInterval(show, 1000);
      const by = {}; if (!isReal) Object.values(C.questions).flat().forEach(q => (by[q.tp] = by[q.tp] || []).push(q)); const pools = Object.values(by).map(shuffle), qs = isReal ? real.slice() : [];
      while (qs.length < X.mc && pools.some(p => p.length)) pools.forEach(p => { if (p.length && qs.length < X.mc) qs.push(p.pop()); });
      const ob = {}; C.lessons.flatMap(l => l.open).forEach(o => (ob[o.tp] = ob[o.tp] || []).push(o)); const ops = shuffle(Object.values(ob)).slice(0, X.open).map(a => shuffle(a)[0]);
      const pick = {}, sc = ops.map(() => 0), oe = [];
      h.insertAdjacentHTML('beforeend', `<h2>${X.open ? 'חלק א: ' : ''}${qs.length} שאלות, ${X.mcPts} נקודות</h2>`);
      qs.forEach((q, i) => h.appendChild(renderQuestion(q, i, { exam: true, onPick: (z, c) => { pick[z.id] = c; } })));
      if (ops.length) h.insertAdjacentHTML('beforeend', `<h2>חלק ב: ${ops.length} שאלות פתוחות, ${X.openPts} נקודות</h2>`);
      const foot = document.createElement('div'); foot.innerHTML = '<div class="card center"><button class="btn acc">הגש וקבל ציון</button></div>';
      const grade = () => { const c = qs.filter(q => pick[q.id] === q.a).length, a = X.mcPts * c / qs.length, b = ops.length ? X.openPts * sc.reduce((x, y) => x + y, 0) / ops.length : 0; return { c, a, b, s: Math.round(a + b) }; };
      const paint = first => { const g = grade(), L = store.get(hk, []); if (first) L.push({ d: new Date().toISOString().slice(0, 10), s: g.s }); else L[L.length - 1].s = g.s; store.set(hk, L); foot.innerHTML = `<div class="card"><div class="scorebox"><div class="big">${g.s}</div><div><b>${g.s >= X.pass ? 'עובר ✔' : `מתחת לציון עובר (${X.pass})`}</b><br><span class="small">אמריקאיות: ${g.c} מתוך ${qs.length} (${Math.round(g.a)} נק')${ops.length ? ` · פתוחות: ${Math.round(g.b)} מתוך ${X.openPts} נק'` : ''}</span></div></div>${ops.length ? '<p>השאלות הפתוחות נבדקות על ידך: סמן למעלה מה הופיע בתשובה שלך, והציון יתעדכן.</p>' : ''}</div>`; };
      let sent = false; ops.forEach((o, i) => { const e = openQ(o, i, { exam: true, onScore: v => { sc[i] = v; if (sent) paint(false); } }); oe.push(e); h.appendChild(e); });
      h.appendChild(foot);
      $('button', foot).onclick = () => { clearInterval(tick); clk.remove(); qs.forEach(q => { const c = pick[q.id] ?? null; store.set(quizKey(q.id), c === null ? null : { c, ok: c === q.a }); $('#q-' + q.id, h)._reveal(c); }); oe.forEach(e => e._show()); sent = true; paint(true); foot.scrollIntoView({ behavior: 'smooth' }); };
    };
    $('#go', m).onclick = () => start(false); if (real.length) $('#goReal', m).onclick = () => start(true);
  };
  /* every page: a theory course uses the pages above, all the other courses stay exactly as they were */
  ['home', 'lesson'].forEach(k => { const b = ROUTES[k]; ROUTES[k] = (m, a) => window.COURSE.theory ? P[k](m, a) : b(m, a); });
  ['cards', 'opens', 'sim'].forEach(k => { ROUTES[k] = (m, a) => (window.COURSE.theory ? P[k] : ROUTES.home)(m, a); });
})();
