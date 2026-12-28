/* Macro A – the data of every model as clean equations, the solution in steps, tidy number tables,
   and the data sets of real exam questions that can be loaded into the graph. Used by mount() in macro-dyn.js. */
(function () {
  'use strict';
  const D = window.MDYN, CF = D.cfgs, { n, pc, dirOf, AR } = D.h;
  const num = (v, d) => isFinite(v) ? (+(+v).toFixed(d)).toLocaleString('en-US', { maximumFractionDigits: d }) : '–';
  const v4 = v => num(v, 4), v5 = v => num(v, 5), USD = '\\$', MD = '(M/P)ᵈ';
  document.head.insertAdjacentHTML('beforeend', `<style>
  .dyn-ds{display:flex;flex-wrap:wrap;align-items:center;gap:6px 10px;margin:6px 0;font-weight:600;font-size:15px}
  .dyn-ds select{flex:1 1 200px;font:inherit;font-weight:500;min-height:44px;border:1.5px solid var(--brand);border-radius:10px;background:var(--panel);color:var(--ink);padding:4px 10px;max-width:100%}
  .dd{border:1px solid var(--line);border-radius:12px;background:var(--bg);padding:8px 12px;margin:8px 0}
  .dd h4{margin:8px 0 2px;font-size:14px;color:var(--muted);font-weight:600}.dd h4:first-of-type{margin-top:2px}
  .dd .r{display:grid;grid-template-columns:minmax(64px,auto) 1fr;gap:8px;align-items:center;padding:4px 0;border-top:1px solid var(--line)}
  .dd h4+.r{border-top:0}
  .dd .r>span:first-child{font-size:14.5px}
  .dd .r>span:last-child{direction:ltr;text-align:left;overflow-x:auto;font-size:15.5px}
  .dd .r.ch>span:last-child .m{color:var(--accent);font-weight:700}
  .dyn-ask{font-size:16px;margin:8px 0}.dyn-ask .q{box-shadow:none;border:0;padding:6px 0;margin:0;background:none}
  .dyn-solo{width:100%;min-height:46px;margin:4px 0 8px}
  .is-ds .only0,.is-nos .dyn-chw{display:none}
  .dyn .dyn-fold{display:flex;flex-wrap:nowrap;justify-content:space-between;align-items:center;width:100%;border:0;background:none;color:var(--ink);text-align:right;padding:4px 0;min-height:44px;margin:0}
  .dyn-fold .fi{flex:none;font-size:14px;color:var(--brand);font-weight:600}
  .dyn details.dyn-sec{background:none;padding:2px 8px}
  .dyn-sec>.dyn-data .dd{border:0;padding:0 4px 4px;margin:0;background:none}
  .dyn-sec>.dyn-chain{margin:4px 0 8px}
  .dyn-sec .dyn-figs{margin:2px 0}
  .dyn [hidden]{display:none!important}
  .dyn-gt{display:flex;flex-wrap:wrap;gap:8px;align-items:flex-start;margin:8px 0 4px}
  .dyn-gt>.btn{min-height:42px}.dyn .dyn-gt>details{flex:1 1 200px;margin:0}
  .dyn .dyn-gt>details[open]{flex-basis:100%}
  .so .eq .m{white-space:normal}.sl-r{margin-top:10px;border-top:1px dashed var(--line);padding-top:8px;font-size:15px}.sl-r>div{display:flex;justify-content:space-between;gap:10px;padding:5px 0;border-bottom:1px solid var(--line)}.sl-r .u{color:var(--good,#1d8348)}.sl-r .d{color:var(--bad,#c0392b)}
  .sl-r>div>span:first-child{font-weight:600}
  .so-n{display:flex;gap:5px;margin:4px 0 10px}
  .so-n button{flex:1 1 0;min-width:0;min-height:38px;border:1px solid var(--line);background:var(--panel);color:var(--ink);border-radius:9px;font-size:15px;padding:0}
  .so-n button.past{border-color:var(--brand)}.so-n button.on{background:var(--brand);border-color:var(--brand);color:var(--panel);font-weight:700}
  .so-t{font-size:18px;font-weight:700;margin:4px 0 6px}
  .so-b p{margin:10px 0 4px;font-size:16px;line-height:1.6}
  .so .eq{text-align:left;direction:ltr;font-size:17px;margin:4px 0;padding:8px 12px;overflow-x:auto}
  .so-ch{font-size:17px;line-height:1.7;margin:4px 0}
  .so-l{margin:4px 0 8px;padding-inline-start:24px;font-size:16px;line-height:1.8}
  .so-ba{margin:10px 0 4px}.so-ba>div{display:grid;grid-template-columns:44px minmax(0,1fr);align-items:center;gap:8px}
  .so-ba>div>span{font-size:14px;color:var(--muted)}.so-ba .eq{color:var(--muted)}
  .so-ba .now>span{color:var(--brand);font-weight:700}.so-ba .now .eq{color:var(--ink);box-shadow:inset 0 0 0 1.5px var(--brand)}
  .so-q{margin-top:12px}.so-g{display:flex;gap:8px;margin:14px 0 8px}.so-g .btn{flex:1;min-height:46px;font-weight:600}
  .so-old{padding:6px 0;border-top:1px solid var(--line)}.so-old:first-of-type{border-top:0}
  .dyn-eq{background:none;padding:0;margin:4px 0}
  .dyn-tab table{width:100%;min-width:0}
  .dyn-tab th{font-weight:500;font-size:15px}.dyn-tab thead th{font-weight:700;font-size:13.5px;text-align:center;line-height:1.3;vertical-align:bottom}
  .dyn-tab thead th:first-child,.dyn-tab tbody th{text-align:right}
  .dyn-tab td{text-align:center!important;direction:ltr;font-variant-numeric:tabular-nums;white-space:nowrap}
  .dyn-tab td,.dyn-tab th{padding:7px 5px}
  @media (max-width:520px){.dyn-tab td{font-size:14px}.dyn-tab th{font-size:14px}.dyn-tab td,.dyn-tab th{padding:7px 3px}}
  .dyn-tab .tl{display:flex;align-items:center;gap:4px;line-height:1.3}.dyn-tab .mh-q{flex:none;transform:scale(.85)}
  .dyn-tab thead small{display:block;font-weight:500;color:var(--muted)}
  .dyn-tab .gr th{background:var(--code);font-weight:700;font-size:13.5px}
  </style>`);

  /* ---------- small LaTeX helpers ---------- */
  // sum([[21000], [0.68, '(Y - T)'], [-5000, 'i']]) => "21,000 + 0.68(Y - T) - 5,000i"
  const sum = l => { let s = ''; l.forEach(([c, x]) => { if (!c) return; const a = Math.abs(c), t = (x && Math.abs(a - 1) < 1e-12 ? '' : v4(a)) + (x || ''); s += s ? (c < 0 ? ' - ' : ' + ') + t : (c < 0 ? '-' : '') + t; }); return s || '0'; };
  const $ = s => '$' + s + '$', E = s => '=' + s;
  const pct = v => v4(v * 100) + '\\%';

  /* ---------- the data card ---------- */
  D.dataHtml = (cfg, P, base, ds) => {
    if (!cfg.data) return '';
    const a = cfg.data(P, ds), b = cfg.data(base, ds);
    return `<div class="dd">${a.map(([g, rows], i) => `${g ? `<h4>${g}</h4>` : ''}${rows.map(([l, x], j) => `<div class="r${b[i] && b[i][1][j] && b[i][1][j][1] !== x ? ' ch' : ''}"><span>${rich(l)}</span><span>${/[\u05d0-\u05ea]/.test(x) ? x : rich($(x))}</span></div>`).join('')}`).join('')}${ds && ds.note ? `<p class="small">${rich(ds.note)}</p>` : ''}</div>`;
  };
  /* ---------- the solution ---------- */
  /* One step on the screen at a time. c: { at: the step shown, two: there was a change, S0, P0: the state before it, was: "before" row is open,
     what: what was changed, move: which curves move, res: the result table, quick: a short check }.
     After a change only the steps that really change are solved again; each one shows its last line before the change too. */
  const solKey = t => t.replace(/[-−]?[\d.,]+/g, '#');
  const solLine = x => x[0] === '=' ? `<div class="eq">${rich($(x.slice(1)))}</div>` : `<p>${rich(x)}</p>`;
  const solAll = L => L.map(([t, l], i) => `<div class="so-old"><b>${i + 1}. ${rich(t)}</b>${l.filter(Boolean).map(solLine).join('')}</div>`).join('');
  D.solHtml = (cfg, S, P, ds, c) => {
    if (!cfg.sol) return '';
    const L = cfg.sol(S, P, ds, !!c.two).map(([t, l]) => [t, l.filter(Boolean)]).filter(z => z[1].length), pages = [];
    if (!c.two) L.forEach(([t, l]) => pages.push([t, l.map(solLine).join('')]));
    else {
      const old = cfg.sol(c.S0, c.P0, ds, false).map(([t, l]) => [t, l.filter(Boolean)]), re = [], st = [];
      L.forEach(z => { const was = old.find(o => solKey(o[0]) === solKey(z[0])); (was && JSON.stringify(was) === JSON.stringify(z) ? st : re).push([z, was]); });
      const li = a => a.map(([z]) => `<li>${rich(z[0])}</li>`).join('');
      pages.push(['מה השתנה', `<div class="so-ch">${c.what}</div>${c.move ? `<p><b>מה זז בגרף:</b> ${c.move}</p>` : ''}${re.length ? `<p><b>מה פותרים מחדש, לפי הסדר:</b></p><ol class="so-l" start="2">${li(re)}</ol>` : '<p>הנוסחאות נשארות כמו קודם.</p>'}${st.length ? `<details class="so-same"><summary>מה לא משתנה (${st.length})</summary>${solAll(st.map(z => z[0]))}</details>` : ''}`]);
      re.forEach(([[t, l], was]) => {
        const eq = a => a.filter(x => x[0] === '='), a = was ? eq(was[1]).pop() : '', b = eq(l).pop(), at = l.lastIndexOf(b);
        pages.push([t, l.map((x, k) => k === at && a && a !== b ? `<div class="so-ba"><div><span>לפני</span>${solLine(a)}</div><div class="now"><span>אחרי</span>${solLine(b)}</div></div>` : solLine(x)).join('')]);
      });
      if (c.res) pages.push(['התוצאה', c.res + (c.quick ? `<div class="so-q"><b>בדיקה מהירה</b>${c.quick.map(solLine).join('')}</div>` : '')]);
    }
    const n_ = pages.length, at = Math.max(0, Math.min(c.at || 0, n_ - 1)), [t, h] = pages[at];
    return `<div class="so"><div class="so-n" role="group" aria-label="שלבי הפתרון">${pages.map((p, i) => `<button type="button" data-sn="${i}" class="${i === at ? 'on' : i < at ? 'past' : ''}" aria-label="שלב ${i + 1}: ${p[0].replace(/<[^>]+>|[$"]/g, '')}"${i === at ? ' aria-current="step"' : ''}>${i + 1}</button>`).join('')}</div>
      <div class="so-t">${rich(t)}</div><div class="so-b">${h}</div>
      <div class="so-g">${at > 0 ? `<button type="button" class="btn" data-sn="${at - 1}">→ הקודם</button>` : ''}${at < n_ - 1 ? `<button type="button" class="btn pri" data-sn="${at + 1}">השלב הבא ←</button>` : ''}</div>
      ${c.two ? `<details class="so-was"${c.was ? ' open' : ''}><summary>הפתרון לפני השינוי</summary>${solAll(cfg.sol(c.S0, c.P0, ds, false))}</details>` : '<p class="small">הזז סליידר, והפתרון יראה מה משתנה ואיך פותרים מחדש.</p>'}</div>`;
  };
  /* ---------- the numbers ---------- */
  D.tabHtml = (cfg, S, B, same) => {
    const G = cfg.tab ? cfg.tab(S, B) : [['', cfg.rows.map(([l, k, f]) => [l, B[k], S[k], f])]], three = G[0][1][0].length === 5;
    const cell = (v, was, f) => { if (typeof v === 'number' && !isFinite(v)) return '<td>–</td>'; const d = was === undefined ? 0 : dirOf(v, was); return `<td><b>${f(v)}</b>${d ? ` <span class="${d > 0 ? 'u' : 'd'}">${AR(d)}</span>` : ''}</td>`; };
    const head = same ? '<th>עכשיו</th>' : three ? '<th>לפני<small>A</small></th><th>טווח קצר<small>B</small></th><th>טווח ארוך<small>Q</small></th>' : '<th>לפני</th><th>אחרי</th>';
    return `<table><thead><tr><th></th>${head}</tr></thead><tbody>${G.map(([g, rows]) => `${g ? `<tr class="gr"><th colspan="${same ? 2 : three ? 4 : 3}">${g}</th></tr>` : ''}${rows.map(r => { const f = r[r.length - 1], h = three && !same ? '' : MH.row(r[0]); return `<tr><th><span class="tl"><span>${rich(r[0])}</span>${h ? MH.q(r[0].replace(/<[^>]+>/g, ''), '<p>' + h + '</p>') : ''}</span></th>${same ? cell(r[1], undefined, f) : `<td>${typeof r[1] === 'number' && !isFinite(r[1]) ? '–' : f(r[1])}</td>${cell(r[2], r[1], f)}${three ? cell(r[3], r[1], f) : ''}`}</tr>`; }).join('')}`).join('')}</tbody></table>`;
  };

  /* ---------- closed economy: shared data and steps ---------- */
  const taxes = q => q.t ? sum([[q.T0], [q.t, 'Y']]) : v4(q.T0 || 0);
  const goods = q => ['שוק המוצרים', [['צריכה', 'C = ' + sum([[q.C0], [q.c, '(Y - T)'], [-q.cr, 'i']])], ['מסים', 'T = ' + taxes(q)], ['השקעה', 'I = ' + sum([[q.I0], [q.iy, 'Y'], [-q.br, 'i']])], ['ממשלה', 'G = ' + v4(q.G)], ...(q.X ? [['יצוא', 'X = ' + v4(q.X)]] : []), ...(q.N0 || q.m ? [['יבוא', 'N = ' + sum([[q.N0], [q.m, 'Y']])]] : [])]];
  const money = (q, P) => ['שוק הכסף', [['ביקוש לכסף', MD + ' = ' + sum([[q.L0], [q.k, 'Y'], [-q.h, 'i']])], ['כמות הכסף', 'M = ' + v4(q.M)], ...(P ? [['מחירים', 'P = ' + v4(P)]] : [])]];
  const isStep = (q, s) => ['שוק המוצרים: מוצאים את IS', ['מחברים את כל הרכיבים. במקום T מציבים את נוסחת המס.', E('AE = ' + sum([[s.A], [s.MPE, 'Y'], [-s.R, 'i']])), 'בשיווי משקל AE = Y:', E(`${v4(s.R)}i = ${sum([[s.A], [-(1 - s.MPE), 'Y']])}`)]];
  const lmStep = (q, P) => ['שוק הכסף: מוצאים את LM', ['היצע הכסף הריאלי שווה לביקוש.', E(`${P ? `\\frac{${v4(q.M)}}{${v4(P)}}` : `\\frac{${v4(q.M)}}{P}`} = ${sum([[q.L0], [q.k, 'Y'], [-q.h, 'i']])}`), E(`${v4(q.h)}i = ${sum([[q.L0], [q.k, 'Y']])} - ${P ? v4(q.M / P) : `\\frac{${v4(q.M)}}{P}`}`)]];
  const adOf = (q, s) => [(s.A - s.R * q.L0 / q.h) * s.Kp, s.R * q.M / q.h * s.Kp];
  const adF = (q, s) => { const [a, b] = adOf(q, s); return `Y = ${v2(a)} + \\frac{${v2(b)}}{P}`; };
  const v2 = v => num(Math.abs(v) < 1e-6 ? 0 : v, 2);
  // IS times h/R has the same left side as LM, so the right sides are equal. P = 0: M/P stays a fraction (this is AD)
  const meet = (q, s, P) => {
    const f = q.h / s.R, a = f * s.A, b = f * (1 - s.MPE), m = P ? q.M / P : 0, tail = P ? '' : ` - \\frac{${v4(q.M)}}{P}`;
    return [...(Math.abs(f - 1) > 1e-9 ? [`כופלים את IS ב-${v4(f)}, כדי שבשתי המשוואות יהיה אותו מספר ליד i:`, E(`${v4(q.h)}i = ${sum([[a], [-b, 'Y']])}`)] : []),
      'עקומת LM:', E(`${v4(q.h)}i = ${sum([[q.L0 - m], [q.k, 'Y']])}${tail}`), 'צד שמאל זהה, ולכן משווים את צד ימין. i נעלמת:', E(`${sum([[a], [-b, 'Y']])} = ${sum([[q.L0 - m], [q.k, 'Y']])}${tail}`),
      'מעבירים את Y לצד אחד:', E(`${v4(b + q.k)}Y = ${sum([[a - q.L0 + m]])}${P ? '' : ` + \\frac{${v4(q.M)}}{P}`}`)];
  };
  const iOf = (s, Y, i) => E(`i = \\frac{${sum([[s.A], [-(1 - s.MPE), '·' + v2(Y)]])}}{${v4(s.R)}} = ${pct(+i.toFixed(4))}`);
  const adStep = (q, s) => ['מחברים את IS ו-LM: עקומת AD', s.R > 0 ? [...meet(q, s, 0), `מחלקים ב-${v4(q.h / s.R * (1 - s.MPE) + q.k)}:`, E(adF(q, s))] : [E(adF(q, s))]];
  const prodF = (A, B) => 'Y = ' + sum([[A], [B, 'L^{0.5}']]);
  const labStep = (B, s, ws, L, a) => ['שוק העבודה: שכר ריאלי ותעסוקה', ['גוזרים את פונקציית הייצור, ומשווים לשכר הריאלי.', E(`MPL = ${v4(B / 2)}L^{-0.5} = \\frac{W}{P}`), `מציבים את היצע העבודה במקום L:`, ...(a ? [] : [E(`\\frac{W}{P} = \\frac{${v4(B / 2)}}{\\sqrt{${v4(s)}·W/P}}`), E(`\\left(\\frac{W}{P}\\right)^{1.5} = \\frac{${v4(B / 2)}}{\\sqrt{${v4(s)}}} = ${v2(B / 2 / Math.sqrt(s))}`)]), E(`\\frac{W}{P} = ${v2(ws)},  L = ${v2(L)}`)]];
  const srStep = (A, B, W) => ['עקומת SRAS (כש-W קבוע)', [`כאן W = ${v4(W)}. אם בשאלה כתוב W אחר, הזז את הסליידר.`, E(`L^{0.5} = \\frac{${v4(B / 2)}}{${v4(W)}}P = ${v4(B / 2 / W)}P`), 'מציבים בפונקציית הייצור:', E('Y = ' + sum([[A], [B * B / 2 / W, 'P']]))]];

  /* 1 */
  const Gs = [1, 2, 3, 4, 5];
  CF.growth.data = (P, ds) => [['', Gs.map(k => [ds && ds.yr ? String(ds.yr + k) : 'שנה ' + k, v4(P['g' + k]) + '\\%']).concat(P.end ? [['התוצר בסוף', v4(P.end)]] : [])]];
  CF.growth.find = 'את הצמיחה המצטברת, ואת הצמיחה הממוצעת לשנה.';
  CF.growth.sol = (S, P, ds) => [...(P.end ? [['אחורה בזמן: מחלקים', ['מתחילים מהתוצר בסוף, ובכל שנה מחלקים ב-(1 + הצמיחה של אותה שנה).', E(`\\frac{${v4(P.end)}}{${v5(1 + P.g5 / 100)}} = ${v2(S.path[4])}`), E(`\\frac{${v2(S.path[4])}}{${v5(1 + P.g4 / 100)}} = ${v2(S.path[3])}`)]]] : []), ['צמיחה מצטברת: כופלים', [E(Gs.map(k => v5(1 + P['g' + k] / 100)).join('·') + ` = ${v4(1 + S.cum)}`), `התוצר השתנה בסך הכול ב-${pc(S.cum, 2)}.`]], ['הממוצע לשנה: שורש חמישי', [E(`${v4(1 + S.cum)}^{1/5} - 1 = ${pct(+S.geo.toFixed(5))}`)]]];

  /* 2 */
  const t0 = q => ({ T0: 0, ...q });
  CF.islm.data = P => [goods(t0(P)), money(P, P.P)];
  CF.islm.find = 'את התוצר Y ואת הריבית i בשיווי משקל, ואת שני המכפילים.';
  CF.islm.sol = (S, P) => [isStep(t0(P), S), lmStep(P, P.P), ['פותרים: איפה IS ו-LM נפגשות', S.trap ? ['לפי שתי המשוואות הריבית יוצאת שלילית. לכן i = 0, ומציבים ב-IS:', E(`Y = \\frac{${v4(S.A)}}{${v4(1 - S.MPE)}} = ${v2(S.Y)}`), E('i = 0')] : S.R > 0 ? [...meet(P, S, P.P), E(`Y = ${v2(S.Y)}`), 'מציבים את Y ב-IS:', iOf(S, S.Y, S.i), E(`Y = ${v2(S.Y)},  i = ${pct(S.i)}`)] : ['C ו-I לא תלויות בריבית, ולכן IS לבדה קובעת את Y. אחר כך מציבים ב-LM:', E(`Y = ${v2(S.Y)},  i = ${pct(S.i)}`)]], ['המכפילים', [E(`K = \\frac{1}{1 - ${v4(S.MPE)}} = ${v2(S.K)}`), E(`K' = \\frac{1}{(1 - ${v4(S.MPE)}) + ${v4(S.R)}·\\frac{${v4(P.k)}}{${v4(P.h)}}} = ${v2(S.Kp)}`)]]];

  // one autonomous change: the multiplier gives the same answer in one line
  CF.islm.quick = (S, B, ch, P, b) => { const c = ch.length === 1 && ch[0], k = c && c.id; if (!k || !/^(G|C0|I0|X)$/.test(k) || S.trap || B.trap) return null; const d = P[k] - b[k];
    return ["במקום לפתור הכול שוב, כופלים את השינוי במכפיל K':", E(`ΔY = K'·Δ${{ G: 'G', C0: 'C_0', I0: 'I_0', X: 'X' }[k]} = ${v2(S.Kp)}·${d < 0 ? `(${v4(d)})` : v4(d)} = ${v2(S.Kp * d)}`)]; };

  /* 3 */
  CF.baumol.data = P => [['', [['הכנסה חודשית', 'Y = ' + v4(P.Y)], ['ריבית חודשית', 'i = ' + v4(P.i) + '\\%'], ['עמלת משיכה', 'b = ' + v4(P.b)], ['ימים בחודש', '30']]]];
  CF.baumol.find = 'כמה פעמים למשוך, וכמה כסף מחזיקים בממוצע.';
  CF.baumol.sol = (S, P) => { const last = Math.floor((P.d - 1) / S.gapD + 1e-9) * S.gapD; return [
    ['מספר המשיכות לפי הנוסחה', [E(`n^* = \\sqrt{\\frac{Y·i}{2b}} = \\sqrt{\\frac{${v4(S.Yv)}·${n(S.iv, 5)}}{2·${v4(S.bv)}}} = ${n(S.ns, 3)}`)]],
    ['המספר חייב להיות שלם', S.lo === S.hi ? [`יצא שלם: n = ${S.best}.`] : ['משווים את העלות של שני השלמים הסמוכים:', E(`TC(${S.lo}) = ${v2(S.TClo)},  TC(${S.hi}) = ${v2(S.TChi)}`), `הזול יותר: n = ${S.best}.`]],
    ['גודל המשיכה והכסף הממוצע', [E(`\\frac{${v4(S.Yv)}}{${S.best}} = ${v2(S.per)}`), E(`\\bar M = \\frac{${v2(S.per)}}{2} = ${v2(S.Mbar)}`)]],
    [`כמה כסף יש בסוף יום ${P.d}`, [`המשיכה האחרונה: אחרי ${v2(last)} ימים. מאז עברו ${v2(P.d - last)} ימים.`, E(`${v2(S.per)} - ${v2(P.d - last)}·${v2(S.daily)} = ${v2(S.left)}`)]]]; };

  /* 4 */
  CF.ad.data = (P, ds) => { const q = CF.ad.compute(P).adA; return [goods(q), money(q, ds ? 0 : P.P)]; };
  CF.ad.find = 'את נוסחת AD, ואז את Y ואת i ברמת המחירים הנתונה.';
  CF.ad.sol = (S, P) => { const q = S.adA; return [isStep(q, S), lmStep(q), adStep(q, S), [`הנקודה שבגרף: P = ${v4(P.P)}`, [E(`Y = ${v2(S.Y)},  i = ${pct(S.i)}`)]]]; };

  /* 5 */
  const qd = P => P.form !== 's';
  CF.labor.data = (P, ds) => [['ייצור ועבודה', [['פונקציית הייצור', qd(P) ? 'Y = ' + sum([[P.add], [P.A, 'L']]) + ' - 2L^2' : prodF(P.add, P.A)], ['היצע העבודה', 'L_s = ' + (P.a ? sum([[P.a], [P.s, '(W/P)']]) : sum([[P.s, '(W/P)']]))]]], ...(ds ? [] : [['ההסכם', [['שכר נומינלי', 'W = ' + v4(P.W)], ['מחירים בפועל', 'P = ' + v4(P.P)]]]])];
  CF.labor.find = 'שכר ריאלי, תעסוקה ותוצר בטווח הארוך, ואז את התוצר בטווח הקצר לפי W ו-P.';
  CF.labor.sol = (S, P) => [qd(P) ? ['שוק העבודה: שכר ריאלי ותעסוקה', [E(`MPL = ${v4(P.A)} - 4L = \\frac{W}{P}`), E(`L_d = ${v4(P.A / 4)} - 0.25\\frac{W}{P}`), 'משווים להיצע העבודה:', E(`\\frac{W}{P} = ${v2(S.ws)},  L = ${v2(S.Ls)}`)]] : labStep(P.A, P.s, S.ws, S.Ls, P.a),
    ['התוצר בטווח הארוך (LRAS)', ['מציבים את L בפונקציית הייצור.', E(`Y_F = ${v2(S.YF)}`)]],
    ...(qd(P) ? [] : [srStep(P.add, P.A, P.W)]),
    [`טווח קצר: W = ${v4(P.W)}, P = ${v4(P.P)}`, [E(`\\frac{W}{P} = ${v2(S.w)}`), 'התעסוקה לפי הביקוש לעבודה:', E(`L = ${v2(S.L)},  Y = ${v2(S.Y)}`)]]];

  /* 6 */
  CF.gen.data = P => { const q = CF.gen.compute(P).q; return [goods(q), money(q), ['ייצור ועבודה', [['ייצור', prodF(q.As, q.Bp)], ['היצע עבודה', 'L_s = ' + sum([[q.s, '(W/P)']])]]]]; };
  CF.gen.find = 'בטווח הארוך: Y, P, W ו-i. בטווח הקצר: נוסחת SRAS.';
  CF.gen.sol = (S, P, ds, aft) => { const q = S.q, L = [isStep(q, S.sB), lmStep(q), adStep(q, S.sB), labStep(q.Bp, q.s, S.ws, S.Lf), ['התוצר בטווח הארוך', [E(`Y_F = ${sum([[q.As], [q.Bp, '·' + v2(Math.sqrt(S.Lf))]])} = ${v2(S.YF)}`)]],
    ['המחירים והשכר בטווח הארוך', isFinite(S.PQ) ? ['מציבים את $Y_F$ בנוסחת AD:', E(`${v2(S.YF)} = ${v2(adOf(q, S.sB)[0])} + \\frac{${v2(adOf(q, S.sB)[1])}}{P}`), E(`P = \\frac{${v2(adOf(q, S.sB)[1])}}{${v2(S.YF)} - ${v2(adOf(q, S.sB)[0])}} = ${v4(S.PQ)}`), 'השכר הנומינלי הוא השכר הריאלי כפול P:', E(`W = ${v2(S.ws)}·${v4(S.PQ)} = ${v2(S.WQ)}`)] : ['AD ו-LRAS לא נפגשות עם המספרים האלה.']],
    ['הריבית וההשקעה בטווח הארוך', isFinite(S.PQ) ? ['מציבים את $Y_F$ ב-IS:', ...(S.sB.R > 0 ? [iOf(S.sB, S.YF, S.iQ)] : []), 'מציבים את $Y_F$ ואת i בנוסחת ההשקעה:', E(`I = ${sum([[q.I0], [q.iy, '·' + v2(S.YF)], [-q.br, '·' + v4(S.iQ)]])} = ${v2(S.sQ.I)}`)] : []], srStep(q.As, q.Bp, q.W)]; if (!aft) return L;
    // after a change: first the short run (W is still the old one), then the long run
    const [a, b] = adOf(q, S.sB), SR = L.pop();
    L.splice(3, 0, SR, ['טווח קצר: SRAS פוגשת את AD', ['בטווח הקצר W עוד לא מתעדכן. משווים בין שתי הנוסחאות:', E(`${sum([[q.As], [+(q.Bp * q.Bp / 2 / q.W).toFixed(2), 'P']])} = ${v2(a)} + \\frac{${v2(b)}}{P}`), 'כופלים ב-P, ופותרים משוואה ריבועית:', E(`${sum([[+(q.Bp * q.Bp / 2 / q.W).toFixed(2), 'P^2'], [+(q.As - a).toFixed(2), 'P'], [-(+b.toFixed(2))]])} = 0`), E(`P = ${n(S.PB, 3)},  Y = ${n(S.YB, 0)}`), 'מציבים את Y ב-IS:', S.sB.R > 0 ? iOf(S.sB, S.YB, S.iB) : E(`i = ${pct(+S.iB.toFixed(4))}`)]]); return L; };
  const three = (S, B, L, more = []) => [['תוצר ומחירים', [['תוצר Y', B.YB, S.YB, S.YQ, v => n(v, 0)], ['רמת מחירים P', B.PB, S.PB, S.PQ, v => n(v, 3)], ['ריבית i', B.iB, S.iB, S.iQ, v => pc(v, 2)], ['C + I', B.CIB, S.CIB, S.CIQ, v => n(v, 0)]]], ...more, ...(L ? [['שוק העבודה', [['שכר נומינלי W', B.q.W, S.q.W, S.WQ, v => n(v, 1)], ['שכר ריאלי W/P', B.wB, S.wB, S.wQ, v => n(v, 1)], ['תעסוקה L', B.LB, S.LB, L, v => n(v, 1)]]]] : [])];
  CF.gen.tab = (S, B) => three(S, B, S.Lf);
  CF.tech.tab = (S, B) => three(S, B, isFinite(S.LQ) ? S.LQ : NaN);
  CF.tech.data = P => { const S = CF.tech.compute(P), q = S.q; return [['ייצור ועבודה', [['ייצור', prodF(q.As, q.Bp)], ['היצע עבודה', P.ls === 'v' ? 'L = 256' : P.ls === 'h' ? 'W/P = 128' : 'L_s = 2(W/P)'], ['שכר בהסכם', 'W = 153.6']]], ['הביקוש המצרפי', [['AD', P.dem === 'v' ? 'Y = ' + v2(S.AD(1.2)) : adF(q, S.sB)]]]]; };
  CF.tech.find = 'שכר ריאלי, תעסוקה, תוצר ומחירים, בטווח הקצר ובטווח הארוך.';
  CF.tech.sol = S => { const q = S.q; return [srStep(q.As, q.Bp, q.W), ['טווח קצר: SRAS פוגשת את AD', [E(`P = ${n(S.PB, 3)},  Y = ${n(S.YB, 0)}`), E(`\\frac{W}{P} = ${n(S.wB, 1)},  L = ${n(S.LB, 1)}`)]], ['טווח ארוך: שוק העבודה', [E(`\\frac{W}{P} = ${n(S.ws, 1)},  L = ${n(S.Lf, 1)},  Y_F = ${n(S.YF, 0)}`), isFinite(S.PQ) ? E(`P = ${n(S.PQ, 3)},  W = ${n(S.WQ, 1)}`) : 'AD ו-LRAS לא נפגשות.']]]; };

  /* 8 */
  const unk = (ds, k, x) => ds && ds.unk === k ? 'לא נתון. זו השאלה' : x;
  CF.fx.data = (P, ds) => { const S = CF.fx.compute(P), m = S.m; return [['יצוא ויבוא (בדולרים)', [['יצוא', `X${USD} = ` + sum([[m.x0], [m.xy, 'Y^*'], [m.xq, 'q']])], ['יבוא', `N${USD} = ` + sum([[m.n0], [m.ny, `Y${USD}`], [-m.nq, 'q']])], ['שער ריאלי', 'q = \\frac{E·P^*}{P}']]],
    ['הנתונים', [['תוצר בארץ', `Y${USD} = ${v4(P.Y)}`], ['תוצר בחו"ל', `Y^* = ${v4(P.Ys)}`], ['מחירים בארץ', `P = ${v4(P.P)}`], ['מחירים בחו"ל', `P^* = ${v4(P.Ps)}`], ['הון והעברות', unk(ds, 'F', `F = ${v4(S.F)}`)], ...(P.reg === 'x' ? [['שער קבוע', `Ē = ${v4(P.Eb)}`]] : [])]]]; };
  CF.fx.find = 'את שער החליפין E, ואת היצוא והיבוא. בשער קבוע: כמה משתנות היתרות וכמות הכסף.';
  CF.fx.sol = (S, P) => S.reg === 'f' ? [['שער נייד: היצע הדולרים שווה לביקוש', [E(`X${USD} + F = N${USD}`), E(`${sum([[S.m.x0 + S.m.xy * P.Ys + S.F], [S.m.xq, 'q']])} = ${sum([[S.m.n0 + S.m.ny * P.Y], [-S.m.nq, 'q']])}`), E(`q = ${v4(S.q)}`)]], ['משער ריאלי לשער נומינלי', [E(`E = \\frac{q·P}{P^*} = \\frac{${v4(S.q)}·${v4(P.P)}}{${v4(P.Ps)}} = ${v4(S.E)}`)]], ['יצוא ויבוא', [E(`X${USD} = ${v2(S.X)},  N${USD} = ${v2(S.N)}`), 'עודף היבוא שווה תמיד ל-F.']]]
    : [['השער הריאלי', [E(`q = \\frac{${v4(P.Eb)}·${v4(P.Ps)}}{${v4(P.P)}} = ${v4(S.q)}`)]], ['יצוא ויבוא', [E(`X${USD} = ${v2(S.X)},  N${USD} = ${v2(S.N)}`)]], ['השינוי ביתרות (בדולרים)', [E(`ΔR = X${USD} + F - N${USD} = ${v2(S.X)}${S.F < 0 ? ' - ' : ' + '}${v2(Math.abs(S.F))} - ${v2(S.N)} = ${v2(S.dR)}`)]], ['השינוי בכמות הכסף (בשקלים)', [E(`ΔM = Ē·ΔR = ${v4(P.Eb)}·${v2(S.dR)} = ${v2(S.dM)}`), S.dM > 0 ? 'כדי לבטל: מוכרים אג"ח לציבור בסכום הזה.' : S.dM < 0 ? 'כדי לבטל: קונים אג"ח מהציבור בסכום הזה.' : '']]];

  /* 9 */
  CF.band.data = P => [['', [['אמצע היום', v4(P.m0)], ['שער בפועל', `E = ${v4(P.E0)}`], ['רוחב', `± ${v4(P.w)}\\%`], ['אינפלציה בארץ', `${v4(P.pi)}\\%`], ['אינפלציה בחו"ל', `${v4(P.pis)}\\%`], ['אחרי', v4(P.H) + (P.H === 1 ? ' שנה' : ' שנים')]]]];
  CF.band.find = 'את הגבולות בסוף התקופה, ואת הפיחות והייסוף המרביים.';
  CF.band.sol = (S, P) => [['השיפוע', [E(`${v4(P.pi)}\\% - ${v4(P.pis)}\\% = ${pct(S.s)}`)]], ['שער האמצע בסוף', [E(`${v4(P.m0)}·${v4(1 + S.s)}^{${v4(P.H)}} = ${n(S.midH, 4)}`)]], ['הגבולות בסוף', [E(`${n(S.midH, 4)}·${v4(1 + P.w / 100)} = ${n(S.upH, 4)}`), E(`${n(S.midH, 4)}·${v4(1 - P.w / 100)} = ${n(S.loH, 4)}`)]], ['פיחות וייסוף מרביים, מהשער בפועל', [E(`\\frac{${n(S.upH, 4)}}{${v4(P.E0)}} - 1 = ${pc(S.dep, 2).replace('%', '\\%')}`), S.app < 0 ? 'הגבול התחתון כבר מעל השער של היום, ולכן אין ייסוף אפשרי.' : E(`1 - \\frac{${n(S.loH, 4)}}{${v4(P.E0)}} = ${pc(S.app, 2).replace('%', '\\%')}`)]]];
  const inn = x => 'ב' + (/^[A-Za-z]/.test(x) ? '-' : '') + x;
  const nm = ds => ds && ds.nm || ['a', 'b'];
  CF.parity.data = (P, ds) => { const [a, b] = nm(ds); return [['', [[`ריבית ${inn(a)}`, `${v4(P.ia)}\\%`], [`ריבית ${inn(b)}`, `${v4(P.ib)}\\%`], [`פיחות צפוי של ${a}`, `${v4(P.e)}\\%`], ...(P.ra ? [[`סיכון של ${a}`, `${v4(P.ra)}\\%`]] : []), ...(P.rb ? [[`סיכון של ${b}`, `${v4(P.rb)}\\%`]] : [])]]]; };
  CF.parity.find = 'איפה כדאי להשקיע, ואיפה כדאי ללוות.';
  CF.parity.sol = (S, P, ds) => { const [a, b] = nm(ds); return [['מביאים את שתי הריביות לאותו מטבע', [`${a}: ${v4(P.ia)}%`, `${b}, במטבע של ${a}: ${v4(P.ib)}% ${P.e < 0 ? '−' : '+'} ${v4(Math.abs(P.e))}% = ${v4(S.lb)}%`]], ['משקיעים: מחסרים את הסיכון', [`${a}: ${v4(S.ra)}% · ${b}: ${v4(S.rb)}%`, S.inv ? `לפי המספרים משקיעים ${inn(S.inv > 0 ? a : b)}.` : 'אין הבדל.']], ['לווים: בלי סיכון, איפה שזול', [S.bor ? `לווים ${inn(S.bor > 0 ? a : b)}.` : 'אין הבדל.']], ...(ds && ds.pref ? [['מכאן פרמיית הסיכון', [ds.pref]]] : [])]; };

  /* 10 */
  CF.open.data = P => { const S = CF.open.compute(P), q = S.m; const g = goods({ ...q, X: 0, N0: 0, m: 0 }); g[1].push(['יצוא', 'X = ' + sum([[q.X0], [q.xq, 'q']])], ['יבוא', 'N = ' + sum([[q.N0], [q.m, 'Y'], [-q.nq, 'q']])]);
    return [g, ['שוק הכסף', [['ביקוש לכסף', MD + ' = ' + sum([[q.L0], [q.k, 'Y'], [-q.h, 'i']])], ...(P.reg === 'f' ? [['כמות הכסף', 'M = ' + v4(P.M)]] : [])]], ['חו"ל', [['ריבית', `i^* = ${v4(P.is)}\\%`], ['מחירים', `P^* = ${v4(P.Ps)}`], ...(P.reg === 'x' ? [['שער קבוע', `Ē = ${v4(P.Eb)}`]] : [])]], ...(P.nos ? [] : [['ייצור ועבודה', [['ייצור', prodF(5000, P.z)], ['היצע עבודה', 'L_s = ' + sum([[P.s, '(W/P)']])]]]])]; };
  CF.open.find = 'את נוסחת AD, ובטווח הארוך את P, q ו-E.';
  CF.open.sol = (S, P, ds, aft) => { const c = S.co, q = S.m, is = P.is / 100, b = S.nos ? S.b : S.qd, AD = P.reg === 'f' ? ['עקומת AD: משוק הכסף, כש-i = i*', [E(`\\frac{${v4(P.M)}}{P} = ${sum([[c.L0], [c.k, 'Y'], [-c.hh, `·${v4(is)}`]])}`), E(`Y = ${v2((-c.L0 + c.hh * is) / c.k)} + \\frac{${v2(P.M / c.k)}}{P}`)]]
      : ['עקומת AD: משוק המוצרים, כש-i = i*', ['במקום q מציבים $\\frac{ĒP^*}{P}$.', E(`Y = ${v2((c.A0 + P.G - c.Rr * is) / c.oneMPE)} + \\frac{${v2(c.xq * P.Eb * P.Ps / c.oneMPE)}}{P}`)]];
    const SRn = !aft || S.nos ? [] : [['טווח קצר: SRAS פוגשת את AD', [`בטווח הקצר W עוד לא מתעדכן: W = ${v4(S.W)}.`, E('SRAS: Y = ' + sum([[5000], [+(P.z * P.z / 2 / S.W).toFixed(2), 'P']])), 'משווים לעקומת AD:', E(`P = ${n(S.PB, 3)},  Y = ${n(S.YB, 0)}`)]], ['טווח קצר: שער החליפין', [E(`q = ${n(S.qB, 3)},  E = ${n(S.EB, 3)}`)]]];
    return [AD, ...SRn, S.nos ? [`הנקודה שבגרף: P = ${v4(P.P)}`, [E(`Y = ${v2(b.Y)}`), 'מציבים את Y ואת i* ב-I:', E(`I = ${v2(b.I)}`)]] : ['טווח ארוך: התוצר והמחירים', [E(`Y_F = ${v2(S.YF)},  \\frac{W}{P} = ${v2(S.ws)}`), 'מציבים את התוצר ב-AD:', E(`P = ${v4(S.PQ)},  W = ${v2(S.WQ)}`)]], ['השער הריאלי והנומינלי', P.reg === 'f' ? ['מציבים את Y ואת i* ב-IS:', E(`q = ${v4(b.q)}`), E(`E = \\frac{q·P}{P^*} = ${v4(b.E)}`)] : [E(`q = \\frac{ĒP^*}{P} = ${v4(b.q)}`), E(`M = ${v2(b.M)}`)]]]; };
  CF.open.tab = (S, B) => S.nos ? [['', [['תוצר Y', B.b.Y, S.b.Y, v => n(v, 0)], ['רמת מחירים P', B.PB, S.PB, v => n(v, 3)], ['שער ריאלי q', B.b.q, S.b.q, v => n(v, 3)], ['שער חליפין E', B.b.E, S.b.E, v => n(v, 3)], ['צריכה C', B.b.C, S.b.C, v => n(v, 0)], ['השקעה I', B.b.I, S.b.I, v => n(v, 0)], ['עודף יצוא X − N', B.b.NX, S.b.NX, v => n(v, 0)]]]]
    : three(S, B, 0, [['חו"ל וכסף', [['שער ריאלי q', B.qB, S.qB, S.qQ, v => n(v, 3)], ['שער חליפין E', B.EB, S.EB, S.EQ, v => n(v, 3)], ['כמות הכסף M', B.MB, S.MB, S.MQ, v => n(v, 0)], ['עודף יצוא X − N', B.NXB, S.NXB, S.NXQ, v => n(v, 0)]]]]);

  /* ---------- exam questions with data ---------- */
  const DS = D.DS, m0 = { X: 0, N0: 0, m: 0, t: 0 };
  const BOARD = [
    { id: 'm20', t: 'תש"ף מועד א\' (4.2.2020)', p: { C0: 21000, c: 0.68, T0: 25000, cr: 5000, I0: 5000, iy: 0.08, br: 35000, G: 25000, L0: 6500, k: 0.6, h: 50000, M: 64800 }, y: { As: 34464, Bp: 4096, s: 2 }, sr: [160, 1.6], ad: ['me20-17'], lab: ['me20-18', 'me20-20'], all: ['me20-17', 'me20-18', 'me20-19', 'me20-20'] },
    { id: 'm19', t: 'תשע"ט מועד א\' (22.1.2019)', p: { C0: 50, c: 0.8, T0: 0, t: 0.1, cr: 4000, I0: 1400, iy: 0.08, br: 20000, G: 700, L0: 4000, k: 0.2, h: 48000, M: 3000 }, y: { As: 1577, Bp: 128, s: 64 }, sr: [8, 1], ad: ['me19-17'], lab: ['me19-18', 'me19-20'], all: ['me19-17', 'me19-18', 'me19-19', 'me19-20'] },
    { id: 'a82', t: 'תשפ"ב מועד א\', לוח 1', p: { C0: 11000, c: 0.7, T0: 10000, cr: 100000, I0: 20000, iy: 0.05, br: 400000, G: 10000, L0: 25665, k: 0.25, h: 750000, M: 18750 }, y: { As: 0, Bp: 1024, s: 512 }, sr: [8, 0.8], ad: ['mx82a35-1'], lab: ['mx82a35-4', 'mx82a35-5'], all: ['mx82a35-1', 'mx82a35-2', 'mx82a35-3', 'mx82a35-4', 'mx82a35-5'] },
    { id: 'b82', t: 'תשפ"ב מועד ב\', לוח 4', p: { C0: 2000, c: 0.58, T0: 3000, cr: 1000, I0: 765, iy: 0.12, br: 9000, G: 3375, L0: 1000, k: 0.2, h: 20000, M: 3120 }, y: { As: 10952, Bp: 128, s: 64 }, sr: [7, 1.4], ad: ['mx82b35-13'], lab: ['mx82b35-14', 'mx82b35-15'], all: ['mx82b35-13', 'mx82b35-14', 'mx82b35-15', 'mx82b35-16'] },
    { id: 'a81', t: 'תשפ"א מועד א\', לוח 5', p: { C0: 3000, c: 0.6, T0: 4000, cr: 2000, I0: 1020, iy: 0.1, br: 13000, G: 4500, L0: 3980, k: 0.3, h: 10000, M: 14256 }, y: { As: 0, Bp: 1372, s: 4 }, sr: [25.6, 1.6], ad: ['mx81a-14'], lab: ['mx81a-13', 'mx81a-15'], all: ['mx81a-13', 'mx81a-14', 'mx81a-15'] },
    { id: 'b81', t: 'תשפ"א מועד ב\', לוח 4', p: { C0: 2200, c: 0.7, T0: 800, cr: 600, I0: 360, iy: 0.1, br: 5400, G: 1000, L0: 1200, k: 0.3, h: 3000, M: 5180 }, y: { As: 0, Bp: 2000, s: 0.125 }, sr: [375, 1.5], ad: ['mx81b-14'], lab: ['mx81b-15'], all: ['mx81b-14', 'mx81b-15'] }
  ].map(b => { b.p = { ...m0, ...b.p }; const S = CF.gen.compute({ ...b.p, ...b.y, W: 100 }); b.PQ = +S.PQ.toFixed(6); b.WQ = +S.WQ.toFixed(6); return b; });
  const labL = { A: 'פריון: המספר שליד L^0.5', add: 'שינוי טכנולוגי קבוע: תוספת לתוצר', s: 'היצע עבודה: L_s = s·(W/P)' };
  const lab = (id, t, ex, qs, As, Bp, s, W, P) => ({ id, t, ex, qs, hide: ['a'], lab: labL, note: 'W ו-P כתובים בכל שאלה.', p: { form: 's', add: As, A: Bp, a: 0, s, W, P } });
  DS.gen = BOARD.map(b => ({ id: b.id, t: b.t, ex: 1, qs: b.all, p: { ...b.p, ...b.y, W: b.WQ } }));
  DS.ad = BOARD.map(b => ({ id: b.id, t: b.t, ex: 1, qs: b.ad, p: { ...b.p, P: b.PQ } })).concat([{ id: 'm4', t: 'חוברת 3.1', qs: ['m4-1'], p: { ...m0, C0: 2000, c: 0.6, T0: 1000, cr: 1000, I0: 600, iy: 0.2, br: 5000, G: 1000, L0: 120, k: 0.03, h: 300, M: 140, P: 1 } }]);
  DS.labor = BOARD.map(b => lab(b.id, b.t, 1, b.lab, b.y.As, b.y.Bp, b.y.s, ...b.sr)).concat([lab('m54', 'מצגת 5, תשע"ז ב\'', 0, ['m5-4'], 33250, 1800, 101.25, 10, 0.5), lab('mxl5', 'תרגול בסגנון מבחן', 0, ['mxl-5-1', 'mxl-5-2'], 6000, 200, 25, 20, 1.6)]);
  DS.islm = [{ id: 'm25', t: 'חוברת 1.1', qs: ['m2-5'], p: { C0: 200, c: 0.8, t: 0.1, cr: 300, I0: 700, iy: 0.06, br: 1700, G: 200, X: 150, N0: 450, m: 0.28, L0: 150, k: 0.2, h: 2200, M: 250, P: 1.25, YF: 0 } }];
  const B3 = (id, t, ex, q, Y, i, b, d) => ({ id, t, ex, qs: [q], p: { Y, i, b, d } });
  DS.baumol = [B3('m19', 'תשע"ט מועד א\'', 1, 'me19-6', 18800, 0.18, 7.5, 15), B3('b82', 'תשפ"ב מועד ב\'', 1, 'mx82b35-8', 20000, 0.735, 6, 15), B3('b81', 'תשפ"א מועד ב\'', 1, 'mx81b-7', 2400, 1, 4, 20), B3('m31', 'תשע"ז מועד ב\'', 0, 'm3-1', 20250, 1, 5, 15), B3('m34', 'חוברת 2.1', 0, 'm3-4', 6000, 3, 7, 17), B3('x3', 'תרגול בסגנון מבחן', 0, 'mxl-3-2', 15000, 0.5, 6, 15)];
  DS.growth = [{ id: 'm19', t: 'תשע"ט מועד א\'', ex: 1, yr: 2010, qs: ['me19-7'], p: { g1: 5.764, g2: 2.642, g3: 3.426, g4: 2.297, g5: 2.289, end: 767.6 } }];
  const F = (id, t, ex, qs, x, nn, r, note, more) => ({ id, t, ex, qs, hide: ['gap', 'reg'], note, p: { x0: x[0], xy: x[1], xq: x[2], n0: nn[0], ny: nn[1], nq: nn[2], Y: r[0], Ys: r[1], P: r[2], Ps: r[3], F0: r[4], gap: 0, reg: r[5] ? 'x' : 'f', ...(r[5] ? { Eb: r[5] } : {}) }, ...more });
  DS.fx = [
    F('m20', 'תש"ף מועד א\'', 1, ['me20-4'], [720, 0.002, 1200], [1400, 0.3, 800], [4000, 20000, 1, 0.8, 120, 2], 'F = −200 + 240 + 300 − 80 − 140 = 120.'),
    F('m19', 'תשע"ט מועד א\'', 1, ['me19-4'], [1200, 0.012, 10000], [9000, 0.36, 4000], [20000, 800000, 1.5, 0.9, -700, 4]),
    F('a82', 'תשפ"ב מועד א\', לוח 2', 1, ['mx82a35-14'], [200, 0.001, 5000], [900, 0.15, 1200], [360000, 4000000, 0.8, 1.2, 10000, 8], 'נתון גם: כמות הכסף גדלה ב-269,600 בגלל הפעילות בשוק המט"ח. לכן ΔR = 269,600 / 8, ומשם מוצאים את F.', { unk: 'F' }),
    F('b82', 'תשפ"ב מועד ב\', לוח 5', 1, ['mx82b35-6'], [1460, 0.001, 1600], [10000, 0.2, 1400], [50000, 320000, 0.8, 1.6, 220], 'F = −70 + 20 + 90 + 100 + 80 = 220. עסקאות בשקלים לא נכנסות.'),
    F('b81', 'תשפ"א מועד ב\', לוח 5', 1, ['mx81b-8'], [5000, 0.001, 1600], [10000, 0.2, 1200], [20000, 200000, 1.2, 1.5, 400], 'F = 100 − 20 + 80 + 200 + 40 = 400. עסקאות בשקלים לא נכנסות.'),
    F('m81', 'חוברת 7.1', 0, ['m8-1'], [500, 0.0025, 2300], [1000, 0.1, 100], [80000, 1000000, 1.8, 0.9, 1440], 'F = 400 + 600 + 500 + 200 − 260 = 1,440.'),
    F('m82', 'חוברת 7.2 (אותו משק, שער קבוע)', 0, ['m8-2'], [500, 0.0025, 2300], [1000, 0.1, 100], [80000, 1000000, 1.8, 0.9, 1440, 3.2]),
    F('x8', 'תרגול בסגנון מבחן', 0, ['mxl-8-1'], [1000, 0.002, 1200], [6000, 0.1, 800], [30000, 500000, 1.5, 1.2, 1000])];
  const Bd = (id, t, ex, q, m0_, E0, w, pi, pis, H) => ({ id, t, ex, qs: [q], p: { m0: m0_, E0, w, pi, pis, H } });
  DS.band = [Bd('a82', 'תשפ"ב מועד א\'', 1, 'mx82a35-20', 10, 10, 8, 5, 3, 3), Bd('b82', 'תשפ"ב מועד ב\'', 1, 'mx82b35-21', 8, 7.5, 10, 4, 1, 2), { ...Bd('m92', 'חוברת 7.5', 0, 'm9-2', 4, 4, 5, 7, 1, 1), note: 'בשאלה נתון רק השיפוע, 6%. כאן הוא מוצג כ-7% פחות 1%.' }, Bd('x9', 'תרגול בסגנון מבחן', 0, 'mxl-9-3', 5, 4.8, 7, 3, 1, 3)];
  const Pr = (id, t, ex, qs, nm_, r, pref) => ({ id, t, ex, qs, nm: nm_, pref, lab: { ia: `ריבית ${inn(nm_[0])} (%)`, ib: `ריבית ${inn(nm_[1])} (%)`, e: `פיחות צפוי של ${nm_[0]} (%)`, ra: `סיכון של ${nm_[0]} (%)`, rb: `סיכון של ${nm_[1]} (%)` }, p: { ia: r[0], ib: r[1], e: r[2], ra: r[3] || 0, rb: 0 } });
  DS.parity = [Pr('m20', 'תש"ף ותשע"ט: אמורי ויבוסי', 1, ['me20-16', 'me19-16'], ['יבוסי', 'אמורי'], [11, 4, 5], 'יבוסי נותן 2% יותר, ובכל זאת מעדיפים את אמורי. לכן הסיכון של יבוסי גדול מ-2%.'), Pr('a82', 'תשפ"ב מועד א\': ירדן ושניר', 1, ['mx82a35-16'], ['ירדן', 'שניר'], [9, 6, 5], 'שניר נותן 2% יותר, ובכל זאת מעדיפים את ירדן. לכן הסיכון של שניר גדול מ-2%.'), Pr('b82', 'תשפ"ב מועד ב\': ירמוך וכזיב', 1, ['mx82b35-18'], ['ירמוך', 'כזיב'], [8, 5, 5, 10]), Pr('m93', 'חוברת 8.1: דרום וצפון', 0, ['m9-3'], ['דרום', 'צפון'], [7, 5, 3]), Pr('m96', 'מצגת 9, דוגמה ד\'', 0, ['m9-6'], ['a', 'b'], [8, 5, 2, 3]), Pr('x91', 'תרגול בסגנון מבחן 1', 0, ['mxl-9-1'], ['A', 'B'], [7, 4, 6], 'B נותן 3% יותר, ובכל זאת מעדיפים את A. לכן הסיכון של B גדול מ-3%.'), Pr('x92', 'תרגול בסגנון מבחן 2', 0, ['mxl-9-2'], ['ירדנה', 'כנרת'], [10, 6, 3, 8])];
  const O = (id, t, qs, p) => ({ id, t, ex: 1, qs, hide: ['reg', 'z', 's', 'W', 'Eb'], note: 'בלוח הזה אין נתונים על ייצור ועבודה, ולכן בגרף מופיעה רק AD. הזז את P כדי לנוע עליה. החלק של Y* כבר כלול במספר הראשון של היצוא.', p: { nos: 1, reg: 'f', t: 0, ...p } });
  DS.open = [O('a82', 'תשפ"ב מועד א\', לוח 3', ['mx82a35-6'], { C0: 3000, c: 0.6, T0: 0, t: 0.15, cr: 20000, I0: 16404, iy: 0.04, br: 180000, G: 22240, X0: 1200, xq: 1600, N0: 544, m: 0.05, nq: 400, L0: 200, k: 0.25, h: 10000, M: 27000, is: 6, Ps: 1.6, P: 1 }), O('b82', 'תשפ"ב מועד ב\', לוח 1', ['mx82b35-22'], { C0: 920, c: 0.7, T0: 600, cr: 3000, I0: 2000, iy: 0.2, br: 6000, G: 1500, X0: 1050, xq: 800, N0: 1200, m: 0.15, nq: 200, L0: 120, k: 0.15, h: 9000, M: 3600, is: 6, Ps: 0.9, P: 1.2 })];

  /* which data set holds a question: { key, id, lesson } */
  const LES = { growth: 1, islm: 2, baumol: 3, ad: 4, labor: 5, gen: 6, fx: 8, band: 9, parity: 9, open: 10 };
  D.dsOf = (qid, lid) => { const l = Object.keys(DS).flatMap(k => CF[k].course === (window.COURSE.key === 'macro' ? undefined : window.COURSE.key) ? DS[k].filter(d => d.qs.includes(qid)).map(d => ({ key: k, id: d.id, lesson: LES[k] || CF[k].lesson, q: qid })) : []); return l.find(x => x.lesson === +lid) || l[0]; };
})();
