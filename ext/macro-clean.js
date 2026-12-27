/* Macro A – a clean explanation tab: every section shows its title, one key sentence and the graph.
   Everything else is still there, behind a "?" row that opens on tap. */
(function () {
  'use strict';
  const C = window.COURSES && window.COURSES.macro; if (!C) return;
  const K = {
    1: ['תוצר הוא כל המוצרים שיוצרו במשק בתקופה, בכסף.', 'שיעורי צמיחה כופלים, לא מחברים. אחורה בזמן מחלקים.', 'במכפלה מחברים את האחוזים, בחלוקה מחסרים.', '2.2% ל-2.7%: עלייה של 0.5 נקודות אחוז, שהיא 22.7%.'],
    2: ['כל מה שקונים במשק: צריכה, השקעה, ממשלה ויצוא, פחות יבוא.', 'הבנק המרכזי קובע כמה כסף יש. הריבית מתאימה את הביקוש אליו.', 'החיתוך של IS ו-LM קובע יחד את התוצר ואת הריבית.', 'כשהתוצר עולה גם הריבית עולה, והיא מבטלת חלק מההשפעה.'],
    3: ['משיכה עולה עמלה, ומזומן מפסיד ריבית. מחפשים את האיזון.', 'ריבית גבוהה: יותר משיכות, ופחות כסף ביד.', 'מוצאים את n, אחר כך את גודל המשיכה, ואז סופרים ימים.'],
    4: ['AD יורדת כי מחירים נמוכים מגדילים את הכסף הריאלי ומורידים את הריבית.', 'IS ו-LM ביחד, בלי i.', 'P מזיז על העקומה. G, T ו-M מזיזים את העקומה.', 'במלכודת נזילות AD אנכית.'],
    5: ['המעסיק מגייס עובדים עד שהתפוקה השולית שווה לשכר הריאלי.', 'W קבוע עד סוף ההסכם. לכן כשהמחירים עולים, השכר הריאלי יורד.', 'טווח קצר: עולה. טווח ארוך: אנכית.'],
    6: ['AD פוגשת את ההיצע. קודם טווח קצר (B), ואז טווח ארוך (Q).', 'כל מכפיל מוסיף עוד קיזוז, ולכן הוא קטן יותר.', 'בטווח הארוך התוצר חוזר ל-Y_F, ורק המחירים והשכר נשארים אחרת.', 'זעזוע היצע מזיז את LRAS, ולכן גם התוצר בטווח הארוך משתנה.'],
    7: ['צריך להבין את המושגים, לא לרשום אירועים.', 'כל הדולרים שנכנסים ויוצאים, מחולקים לסעיפים.', 'דולרים שנכנסו פחות דולרים שיצאו הם השינוי ביתרות.'],
    8: ['E הוא כמה שקלים עולה דולר. E עולה: השקל נחלש.', 'יצוא והון מביאים דולרים. יבוא צריך דולרים.', 'בשער נייד E זז, והיתרות לא.', 'בשער קבוע היתרות זזות, ו-E לא.'],
    9: ['השער חייב להישאר בין שני גבולות.', 'משווים את הריביות אחרי שמוסיפים את השינוי הצפוי במטבע.', 'משקיע דורש תוספת על סיכון. לווה לא.', 'גירעון גדול מעלה את הריבית ודוחק השקעות.'],
    10: ['הריבית בארץ תמיד שווה לריבית בעולם.', 'בשער נייד: M עובד, G לא.', 'בשער קבוע: G עובד, M לא.', 'נייד: AD משוק הכסף. קבוע: AD משוק המוצרים.']
  };
  // titles for the parts that had no title of their own, in order
  const T = {
    '1.0': ['מה התמ"ג לא מודד?'], '2.0': ['הנוסחה', 'ממה מורכבת ההוצאה, ובמה כל חלק תלוי?'], '2.1': ['מה מגדיל ומה מקטין את כמות הכסף?', 'מדיניות מוניטרית מרחיבה ומצמצמת'],
    '3.0': ['מה הפרט צריך להחליט?', 'כמה כסף יש ביד לפי מספר המשיכות?'], '4.1': ['איך מחשבים, בשלושה שלבים'], '4.2': ['M עולה: תזוזה ימינה ותזוזה למעלה', 'G עולה: בכמה AD זזה?'],
    '5.1': ['איך נקבע השכר בהסכם?', 'טבלה: השכר לפי המחיר הצפוי', 'מה קורה כשהמחירים מפתיעים?', 'טבלה: שכר ריאלי ותעסוקה'], '6.0': ['מאיפה באות העקומות?'], '6.1': ['טבלה: ארבעת המכפילים', 'מי גדול ממי?'], '6.3': ['מה משותף לכל זעזועי ההיצע?', 'טבלה: מה קורה ל-L, ל-W/P ול-W'],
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
  .cl-r>.box{margin:0 0 12px}
  </style>`);
  const row = (title, els, keepT) => { const d = document.createElement('details'); d.className = 'cl-r'; const s = document.createElement('summary'), sp = document.createElement('span'); sp.innerHTML = title; s.appendChild(sp); d.appendChild(s); els.forEach(e => { if (!keepT) { const t = e.querySelector(':scope>b.t'); if (t) t.remove(); } d.appendChild(e); }); return d; };
  const clean = (L, tc) => {
    if (tc.dataset.cl) delete tc.dataset.cl;
    const toc = tc.querySelector(':scope>.card'); if (toc) toc.remove(); const end = tc.querySelector(':scope>.box.tip:last-child'); if (end) end.remove();
    [...tc.querySelectorAll(':scope>h2')].forEach((h, si) => {
      const els = []; for (let n = h.nextElementSibling; n && n.tagName !== 'H2'; n = n.nextElementSibling) els.push(n);
      const flat = els.flatMap(e => e.classList.contains('grid2') ? [...e.children] : [e]), names = (T[L.id + '.' + si] || []).slice(), rows = [], ex = [], dyn = [];
      flat.forEach(e => {
        if (e.classList.contains('dyn') || e.classList.contains('dynmount')) return dyn.push(e);
        const t = e.querySelector(':scope>b.t');
        if (e.classList.contains('ex')) return ex.push(e);
        if (t) return rows.push(row(t.innerHTML.replace(/^\s*(💡|⚠|🔤)\s*/, '').replace(/^מלכודת$/, 'איפה טועים'), [e]));
        const nm = names.shift(); if (nm) rows.push(row(nm, [e])); else e.remove();
      });
      const key = document.createElement('p'); key.className = 'cl-key'; key.innerHTML = rich((K[L.id] || [])[si] || '').replace(/Y_F/g, 'Y<sub>F</sub>');
      if (ex.length) rows.push(row(ex.length === 1 ? 'דוגמה פתורה' : `${ex.length} דוגמאות פתורות`, ex, true));
      let at = h; [key, ...dyn, ...rows].forEach(n => { at.after(n); at = n; });
      els.forEach(e => { if (e.classList.contains('grid2') && !e.children.length) e.remove(); });
    });
  };
  C.lessons.forEach(L => { const prev = L.after; L.after = tc => { if (prev) prev(tc); clean(L, tc); }; });
})();
