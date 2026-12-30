/* Macro A – a clean explanation tab: every section shows its title, one key sentence and the graph.
   Everything else is still there, behind a "?" row that opens on tap. */
(function () {
  'use strict';
  const C = window.COURSES && window.COURSES.macro; if (!C) return;
  const K = {
    1: ['תוצר הוא כל המוצרים שיוצרו במשק בתקופה, בכסף.', 'שיעורי צמיחה כופלים, לא מחברים. אחורה בזמן מחלקים.', 'במכפלה מחברים את האחוזים, בחלוקה מחסרים.', '2.2% ל-2.7%: עלייה של 0.5 נקודות אחוז, שהיא 22.7%.'],
    2: ['כל מה שקונים במשק: צריכה, השקעה, ממשלה ויצוא, פחות יבוא.', 'הבנק המרכזי קובע כמה כסף יש. הריבית מתאימה את הביקוש אליו.', 'החיתוך של IS ו-LM קובע יחד את התוצר ואת הריבית.', 'כשהתוצר עולה גם הריבית עולה, והיא מבטלת חלק מההשפעה.'],
    3: ['בכל מבחן יש שאלה אחת על הנושא, ותמיד אחד משני סוגים.', 'כל משיכה עולה עמלה, וכסף ביד מפסיד ריבית. מחפשים את מספר המשיכות הזול ביותר.', 'מציבים בנוסחה. יצא לא שלם? משווים את העלות של שני השלמים שלידו.', 'מחלקים את ההכנסה במספר המשיכות. המשיכה הראשונה תמיד ביום 1.', 'מוצאים את המשיכה האחרונה, וסופרים את הימים שעברו, כולל יום המשיכה.', 'לא צריך שורש. מוצאים את גודל המשיכה, וממשיכים כרגיל.'],
    4: ['AD יורדת כי מחירים נמוכים מגדילים את הכסף הריאלי ומורידים את הריבית.', 'IS ו-LM ביחד, בלי i.', 'P מזיז על העקומה. G, T ו-M מזיזים את העקומה.', 'במלכודת נזילות AD אנכית.'],
    5: ['המעסיק מגייס עובדים עד שהתפוקה השולית שווה לשכר הריאלי.', 'W קבוע עד סוף ההסכם. לכן כשהמחירים עולים, השכר הריאלי יורד.', 'טווח קצר: עולה. טווח ארוך: אנכית.'],
    6: ['AD פוגשת את ההיצע. קודם טווח קצר (B), ואז טווח ארוך (Q).', 'זעזוע היצע מזיז את LRAS, ולכן גם התוצר בטווח הארוך משתנה.', 'כל מכפיל מוסיף עוד קיזוז, ולכן הוא קטן יותר.', 'בטווח הארוך התוצר חוזר ל-Y_F, ורק המחירים והשכר נשארים אחרת.'],
    7: ['צריך להבין את המושגים, לא לרשום אירועים.', 'כל הדולרים שנכנסים ויוצאים, מחולקים לסעיפים.', 'דולרים שנכנסו פחות דולרים שיצאו הם השינוי ביתרות.'],
    8: ['E הוא כמה שקלים עולה דולר. E עולה: השקל נחלש.', 'יצוא והון מביאים דולרים. יבוא צריך דולרים.', 'בשער נייד E זז, והיתרות לא.', 'בשער קבוע היתרות זזות, ו-E לא.'],
    9: ['השער חייב להישאר בין שני גבולות.', 'משווים את הריביות אחרי שמוסיפים את השינוי הצפוי במטבע.', 'משקיע דורש תוספת על סיכון. לווה לא.', 'גירעון גדול מעלה את הריבית ודוחק השקעות.'],
    10: ['הריבית בארץ תמיד שווה לריבית בעולם.', 'בשער נייד: M עובד, G לא.', 'בשער קבוע: G עובד, M לא.', 'נייד: AD משוק הכסף. קבוע: AD משוק המוצרים.']
  };
  // titles for the parts that had no title of their own, in order
  const T = {
    '1.0': ['מה התמ"ג לא מודד?'], '2.0': ['הנוסחה', 'ממה מורכבת ההוצאה, ובמה כל חלק תלוי?'], '2.1': ['מה מגדיל ומה מקטין את כמות הכסף?', 'מדיניות מוניטרית מרחיבה ומצמצמת'],
    '4.1': ['איך מחשבים, בשלושה שלבים'], '4.2': ['M עולה: תזוזה ימינה ותזוזה למעלה', 'G עולה: בכמה AD זזה?'],
    '5.1': ['איך נקבע השכר בהסכם?', 'טבלה: השכר לפי המחיר הצפוי', 'מה קורה כשהמחירים מפתיעים?', 'טבלה: שכר ריאלי ותעסוקה'], '6.0': ['מאיפה באות העקומות?'], '6.2': ['טבלה: ארבעת המכפילים', 'מי גדול ממי?'], '6.1': ['מה משותף לכל זעזועי ההיצע?', 'טבלה: מה קורה ל-L, ל-W/P ול-W'],
    '7.1': ['טבלה: סעיפי המאזן'], '8.1': ['טבלה: במה תלויים הביקוש וההיצע?', 'הכלל בשער נייד'], '8.2': ['טבלה: כל אירוע ומה הוא עושה'], '9.0': ['מתי הבנק המרכזי מתערב?'], '9.3': ['איך מממנים גירעון?'], '10.0': ['למה i = i*?', 'טבלה: שער נייד מול שער קבוע'], '10.3': ['התוצאות משותפות לשני המשטרים']
  };
  document.head.insertAdjacentHTML('beforeend', `<style>
  .cl-key{font-size:18px;font-weight:500;margin:2px 0 10px}
  .cl-r{border-bottom:1px solid var(--line)}
  .cl-r>summary{list-style:none;cursor:pointer;display:flex;align-items:center;gap:10px;padding:10px 2px;min-height:46px;font-size:16px}
  .cl-r>summary::-webkit-details-marker{display:none}
  .cl-r>summary::before{content:'?';flex:0 0 26px;height:26px;border-radius:50%;border:1.5px solid var(--brand);color:var(--brand);display:grid;place-items:center;font-weight:700;font-size:14px}
  .cl-r[open]>summary::before{content:'×';background:var(--brand);color:#fff}
  .cl-r[open]>summary{font-weight:700}
  .xl{padding:7px 0;border-top:1px solid var(--line);line-height:1.6;overflow-x:auto}.ex>b.t+.xl,li>.xl:first-child{border-top:0}
  .xl.xr{padding-right:26px;text-align:right;position:relative;border-top:0;padding-top:0}.xl.xr::before{content:'⇐';position:absolute;right:2px;color:var(--brand);font-weight:700}
  .xl .m .sq,.cl-r .m .sq{display:inline-block;vertical-align:middle;padding-top:2px}
  .ex .steps li{margin:12px 0}
  .cl-r>.box{margin:0 0 12px}
  </style>`);
  /* solved examples: one thing per line. Works on the source text, before the formulas are rendered.
     A new line starts after a sentence, before every "⇒", after ";" and between formulas in a list of data. */
  const INL = /^<\/?(b|i|em|strong|span|a|u|sub|sup|small|bdi)\b/i;
  const split = src => {
    const tk = src.match(/\\\$|\$\$[\s\S]+?\$\$|\$(?:\\\$|[^$])+?\$|<[^>]+>|(?:[^$<\\]|\\(?!\$))+|[$<]/g) || [], out = []; let cur = '', dep = 0, par = 0;
    const flush = () => { const t = cur.trim(); if (t) out.push(`<div class="xl${/^⇒/.test(t) ? ' xr' : ''}">${t.replace(/^⇒\s*/, '')}</div>`); cur = ''; };
    tk.forEach((t, k) => {
      if (t[0] === '<' && t.length > 1) { if (INL.test(t)) { dep += t[1] === '/' ? -1 : 1; cur += t; } else { flush(); dep = 0; par = 0; if (!/^<br/i.test(t)) out.push(t); } return; }
      if (t === '\\$' || (t[0] === '$' && t.length > 1)) { cur += t; return; }
      for (let i = 0; i < t.length; i++) {
        const c = t[i], nx = t[i + 1], free = !dep && par <= 0;
        if (c === '(') par++; if (c === ')') par--;
        if (free && c === '⇒') { flush(); cur = '⇒ '; continue; }
        if (free && c === ';' && !/&#?\w+$/.test(cur)) { flush(); continue; }
        if (free && c === '.' && (nx === undefined ? k === tk.length - 1 || /^</.test(tk[k + 1] || '') || /^\$/.test(tk[k + 1] || '') : /\s/.test(nx))) { flush(); continue; }
        if (free && c === ',' && t.slice(i + 1).trim() === '' && (tk[k + 1] || '')[0] === '$' && /[\$\d%]\s*$/.test(cur)) { flush(); continue; }
        if (free && c === ',' && /\s/.test(nx || '') && /(\$|[\d%])\s*$/.test(cur) && /^\s*(\$|[A-Za-z][*\w]*\s*=|מ'|צמיחה|TC|[A-Z]$)/.test(t.slice(i + 1)) && !/^\s*$/.test(cur)) { flush(); continue; }
        cur += c;
      }
    });
    flush(); return out.join('');
  };
  const airy = html => html.replace(/(<div class="box ex"><b class="t">[\s\S]*?<\/b>)([\s\S]*?)(<\/div>)(?=\s*(?:<div|<p|<\/div>|$))/g, (m, a, b, z) => /<div/.test(b) ? m : a + split(b) + z);
  const row = (title, els, keepT) => { const d = document.createElement('details'); d.className = 'cl-r'; const s = document.createElement('summary'), sp = document.createElement('span'); sp.innerHTML = title; s.appendChild(sp); d.appendChild(s); els.forEach(e => { if (!keepT) { const t = e.querySelector(':scope>b.t'); if (t) t.remove(); } d.appendChild(e); }); return d; };
  // parts with no title: a figure takes its caption, a table its first heading
  const auto = e => { const f = e.querySelector('figcaption'), h = e.querySelector('th'); const t = f ? f.textContent : h ? 'טבלה: ' + h.textContent : ''; const c = (t.split(/[:.–(]/).find(z => /[\u05d0-\u05ea]{3}/.test(z)) || t).trim(); return f ? 'גרף: ' + (c.length > 60 ? c.slice(0, 57) + '…' : c) : t; };
  const clean = (L, tc, K, T, all) => {
    if (tc.dataset.cl) delete tc.dataset.cl;
    const toc = tc.querySelector(':scope>.card'); if (toc) toc.remove(); const end = tc.querySelector(':scope>.box.tip:last-child'); if (end) end.remove();
    [...tc.querySelectorAll(':scope>h2')].forEach((h, si) => {
      const els = []; for (let n = h.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) els.push(n);
      const flat = els.flatMap(e => e.classList.contains('grid2') ? [...e.children] : [e]), names = (T[L.id + '.' + si] || []).slice(), rows = [], ex = [], dyn = []; let loose = null;
      flat.forEach(e => {
        if (e.classList.contains('dyn') || e.classList.contains('dynmount')) return dyn.push(e);
        const t = e.querySelector(':scope>b.t');
        if (e.classList.contains('ex')) return ex.push(e);
        if (t) return rows.push(row(t.innerHTML.replace(/^\s*(💡|⚠|🔤)\s*/, '').replace(/^מלכודת$/, 'איפה טועים').replace(/^תשע"ד מועד ב'$/, 'מתי K\' = K? (נשאל במבחן תשע"ד ב\')').replace(/^דוגמה 7 – קלאסיקה$/, 'הביקוש לכסף לא תלוי ב-Y: מה קורה ל-AD?'), [e]));
        if (!all) { const nm = names.shift(); if (nm) rows.push(row(nm, [e])); else e.remove(); return; }
        if (e.classList.contains('fig') || e.tagName === 'TABLE' || e.querySelector('table,figure')) { rows.push(row((!e.querySelector('figcaption') && T[L.id + '.' + si + 't']) || auto(e) || 'טבלה', [e])); loose = null; return; }
        if (loose) { loose.appendChild(e); return; } loose = row(names.shift() || 'הרעיון בקצרה', [e]); rows.push(loose);
      });
      const key = document.createElement('p'); key.className = 'cl-key'; key.innerHTML = rich((K[L.id] || [])[si] || '').replace(/Y_F/g, 'Y<sub>F</sub>');
      if (ex.length) rows.push(row(ex.length === 1 ? 'דוגמה פתורה' : `${ex.length} דוגמאות פתורות`, ex, true));
      let at = h; [key, ...dyn, ...rows].forEach(n => { at.after(n); at = n; });
      els.forEach(e => { if (e.classList.contains('grid2') && !e.children.length) e.remove(); });
    });
  };
  /* the same clean page for the other courses: CLEAN(course, K, T) */
  window.CLEAN = (CO, K2, T2) => CO.lessons.forEach(L => {
    L.sections.forEach(s => { const b = s.b; s.b = () => airy(typeof b === 'function' ? b() : b); });
    const prev = L.after; L.after = tc => { if (prev) prev(tc); clean(L, tc, K2, T2, true); window.MDYN.ready(tc); window.MDYN.join(tc); }; });
  C.lessons.forEach(L => {
    L.sections.forEach(s => { const b = s.b; s.b = () => airy(typeof b === 'function' ? b() : b); });
    const prev = L.after; L.after = tc => { if (prev) prev(tc); clean(L, tc, K, T); if (L.id === 6) below(tc); window.MDYN.join(tc); }; });
  /* general model: one model for demand and supply together, and all its explanations under it in one list */
  function below(tc) {
    const h = [...tc.querySelectorAll(':scope>h2')].find(x => x.textContent.includes('זעזועי היצע')); if (!h) return;
    const k = h.nextElementSibling; if (k && k.classList.contains('cl-key')) k.remove();
    for (let n = h.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) { const s = n.querySelector(':scope>summary>span'); if (s && /דוגמ/.test(s.textContent)) s.textContent += ': זעזועי היצע'; }
    h.remove();
    // the page is the model, and one row with all the explanations under it
    const m = tc.querySelector(':scope>.dyn'); if (!m) return; const d = document.createElement('details'); d.className = 'cl-r cl-all'; d.innerHTML = '<summary><span>הסברים, טבלאות ודוגמאות</span></summary>';
    while (m.nextSibling) d.appendChild(m.nextSibling); m.after(d);
    const t = tc.querySelector(':scope>h2'); if (t && t.compareDocumentPosition(m) & 4) t.remove(); // the model has its own title
  }
})();
