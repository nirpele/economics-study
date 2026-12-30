/* A small practice block at the end of every section of an explanation page.
   PRAC.add(course, lesson, [ids of section 0, ids of section 1, ...]). The questions are the ones that already exist in the course,
   real exam questions first, so an answer given here also counts in the questions tab. */
(function () {
  'use strict';
  const MAP = {};
  document.head.insertAdjacentHTML('beforeend', `<style>
  .pr-r>summary{color:var(--brand);font-weight:600}.pr-r>summary::before{content:'✍'!important}.pr-r[open]>summary::before{content:'×'!important}
  .pr-n{margin-inline-start:auto;font-size:14px;font-weight:500;white-space:nowrap}
  </style>`);
  const find = (C, id) => { const e = Object.values(C.exams || {}).flatMap(x => x.qs).find(q => q.id === id); return e || Object.values(C.questions).flat().find(q => q.id === id); };
  const isExam = (C, id) => { const q = Object.values(C.questions).flat().find(z => z.id === id); return q ? !!q.real : !/^f[xabq]/.test(id); }; // the simulations of the finance course are not real exams
  const nameOf = (C, id) => { const e = Object.values(C.exams || {}).find(x => x.qs.some(q => q.id === id)); return e ? `${e.navTitle.replace(/ \(.*$/, '')} ש' ${id.split('-').pop()}` : ''; };
  const mount = (tc, ck, lid) => {
    const M = (MAP[ck] || {})[lid], C = window.COURSES[ck]; if (!M || tc.querySelector('.pr-r')) return;
    [...tc.querySelectorAll(':scope>h2')].forEach((h, i) => {
      const qs = (M[i] || []).map(id => find(C, id)).filter(Boolean); if (!qs.length) return;
      let at = h; while (at.nextElementSibling && at.nextElementSibling.tagName !== 'H2') at = at.nextElementSibling;
      const d = document.createElement('details'); d.className = 'cl-r pr-r';
      const ex = qs.filter(q => isExam(C, q.id)).length, cnt = () => qs.filter(q => (store.get(quizKey(q.id), null) || {}).ok).length;
      d.innerHTML = `<summary><span>תרגול: ${qs.length === 1 ? 'שאלה אחת' : qs.length + ' שאלות'}${!ex || C.theory ? '' : ex === qs.length ? (ex === 1 ? ' ממבחן' : ' ממבחנים') : ex === 1 ? ', אחת ממבחן' : `, ${ex} ממבחנים`}</span><span class="pr-n"></span></summary><div></div>`;
      const n = d.querySelector('.pr-n'), paint = () => { n.textContent = cnt() ? `${cnt()}/${qs.length} ✓` : ''; }; paint();
      d.addEventListener('toggle', () => { const b = d.lastElementChild; if (!d.open || b.childElementCount) return; qs.forEach((q, k) => b.appendChild(renderQuestion(nameOf(C, q.id) && (!q.src || /^fe/.test(q.id)) ? { ...q, src: nameOf(C, q.id) } : q, k, { onAnswer: paint }))); });
      at.after(d);
    });
  };
  window.PRAC = { MAP, mount, add: (ck, lid, a) => {
    (MAP[ck] = MAP[ck] || {})[lid] = a; const C = window.COURSES[ck]; if (C.theory) return;
    const L = C.lessons.find(l => l.id === lid), prev = L.after; L.after = tc => { if (prev) prev(tc); mount(tc, ck, lid); };
  } };

  const P = window.PRAC.add;
  /* macro 3: Baumol-Tobin, by the steps of the solution */
  P('macro', 3, [[], [], ['mx82b35-8', 'm3-4', 'mxl-3-2'], ['me19-6'], ['me19b-6', 'me20b-8', 'mx81b-7', 'm3-1', 'm3-5'], ['me20-8', 'mx81a-8', 'mx82a35-7', 'm3-8', 'mxl-3-1']]);
  /* finance */
  P('fin', 1, [['fp-1'], ['fe1-11', 'fx-1-2', 'fx-1-3'], ['fe1-3', 'f1-5', 'f1-7'], ['fe2-17', 'fe2-16', 'f1-2'], ['fe3-8', 'fq1-5', 'fx-1-3b'], ['fe1-14', 'f1-1', 'f1-3', 'fa-2'], ['fe1-18', 'fe3-6', 'f1-4', 'f1-6']]);
  P('fin', 2, [['fe1-13', 'fe3-15', 'f2-7'], ['fe1-19', 'fe3-2', 'fe3-5', 'f2-4'], ['fe2-19', 'f2-1', 'f2-2', 'f2-5'], ['fe2-10', 'fe2-6', 'f2-6', 'fx-2-3'], ['fe1-12', 'fe2-18', 'fe1-10', 'f2-8'], ['fe2-8', 'fe3-9', 'fx-2-4']]);
  P('fin', 3, [['fe1-1', 'f3-1', 'f3-2'], ['fe3-14', 'fa-1', 'f3-6', 'fx-3-1'], ['fe1-6', 'fe2-1', 'fe2-7', 'fe2-20', 'fe3-1', 'fe3-16'], ['f3-7', 'fq1-49'], ['fa-6', 'fb-1', 'f3-5', 'fx-3-2']]);
  P('fin', 4, [['fe2-9', 'fe3-7', 'f4-4', 'fx-4-4'], ['fa-8', 'fx-4-2', 'fx-4-3'], ['fe2-2', 'fa-7', 'f4-2', 'fx-4-1'], ['f4-6', 'fp-2'], ['fe2-5', 'fe3-18', 'f4-5', 'f4-7']]);
  P('fin', 5, [['f5-2', 'fx-5-4', 'f5-8'], ['fb-8', 'f5-1'], ['f5-3', 'fp-3'], ['fe2-15', 'fe3-13', 'f5-4', 'f5-6'], ['fa-9', 'fb-10', 'f5-7'], ['fb-11', 'f5-9']]);
  P('fin', 6, [['f6-2', 'fq1-33', 'fq1-30'], ['fe1-2', 'fe2-3', 'fe3-4', 'f6-3'], ['fe2-4', 'fe3-19', 'f6-1'], ['fa-12', 'f6-5', 'fx-6-2'], ['fe3-3', 'fe3-17', 'f6-6', 'fx-6-3']]);
  P('fin', 7, [['fe1-9', 'f7-1', 'fa-16'], ['f7-9', 'f7-7'], ['fe1-5', 'fe1-16', 'f7-2', 'fx-7-3'], ['f7-6', 'fp-4'], ['fa-15', 'f7-3', 'f7-4'], ['fa-14', 'f7-5', 'fx-7-1']]);
  P('fin', 8, [['fe1-7', 'fa-18', 'fa-19', 'f8-7'], ['fe1-4', 'fe1-8', 'fe2-13', 'fe3-10', 'fe3-11', 'f8-1'], ['fe1-15', 'fe2-11', 'fe2-14', 'fe3-12', 'fx-8-3'], ['fa-17', 'fx-8-4', 'fb-18'], ['fe1-17', 'fe2-12', 'f8-9', 'f8-8']]);
  /* finance: the few sections that had no question of their own */
  const F = window.COURSES.fin, addQ = (l, q) => F.questions[l].push({ lvl: 'בינונית', src: 'תרגול', ...q });
  addQ(1, { id: 'fp-1', q: 'פרויקט א\' מגדיל את הרווח של השנה, אבל הענ"נ שלו שלילי. פרויקט ב\' לא משפיע על הרווח השנה, והענ"נ שלו חיובי. מה יבחר מנהל שפועל לפי מטרת הפירמה?', o: ['את פרויקט א\', כי הרווח השנה גדל', 'את פרויקט ב\', כי הוא מגדיל את ערך הפירמה', 'את שניהם', 'אף אחד מהם'], a: 1, s: '<p>המטרה היא להגדיל את <b>ערך הפירמה</b> לבעלי המניות. ענ"נ חיובי מגדיל את הערך, וענ"נ שלילי מקטין אותו, גם אם הרווח של השנה עולה.</p>' });
  addQ(1, { id: 'fx-1-3b', q: 'כמה צריך להפקיד היום ב-5% לשנה, כדי שיהיו 12,000 ₪ בעוד 4 שנים?', o: ['9,600 ₪', '9,872 ₪', '10,000 ₪', '14,586 ₪'], a: 1, s: '<p>$PV = \\frac{12{,}000}{1.05^4} = \\frac{12{,}000}{1.2155} = 9{,}872$.</p><p>14,586 מתקבל אם כופלים במקום לחלק.</p>' });
  addQ(4, { id: 'fp-2', q: 'חברה מציעה לך 50,000 ₪ היום, ובעוד שנתיים תחזיר לה 56,180 ₪ בתשלום אחד. הריבית שלך בבנק 8% לשנה. מה נכון?', o: ['השת"פ 6%, וכדאי לקבל את ההלוואה', 'השת"פ 6%, ולא כדאי כי הוא נמוך מ-8%', 'השת"פ 12.36%, ולא כדאי', 'השת"פ 8%, והלווה אדיש'], a: 0, s: '<p>$\\frac{56{,}180}{50{,}000} = 1.1236 = 1.06^2$, כלומר השת"פ 6%.</p><p>בהלוואה הכלל מתהפך: כדאי ללוות כשהשת"פ <b>נמוך</b> ממחיר ההון. 6% נמוך מ-8%, ולכן כדאי.</p>' });
  addQ(5, { id: 'fp-3', q: 'מכונה רגילה עולה 1,000 ומניבה 700 בכל שנה במשך שנתיים. מכונה משודרגת עולה 1,500 ומניבה 1,000 בכל שנה במשך שנתיים. מחיר ההון 10%. האם כדאי לשלם על השדרוג?', o: ['כן, הענ"נ התוספתי הוא 20.7', 'לא, הענ"נ התוספתי שלילי', 'כן, הענ"נ התוספתי הוא 235.5', 'אי אפשר לדעת בלי השת"פ'], a: 0, s: '<p>ההפרש בין המכונות: משקיעים עוד 500 היום, ומקבלים עוד 300 בכל שנה.</p><p>$-500 + \\frac{300}{1.1} + \\frac{300}{1.1^2} = -500 + 520.7 = 20.7$. חיובי, ולכן השדרוג כדאי.</p><p>235.5 הוא הענ"נ של המכונה המשודרגת כולה, ולא של השדרוג.</p>' });
  addQ(7, { id: 'fp-4', q: 'אג"ח קופון אפס, ערך נקוב 1,000 ₪, 3 שנים לפדיון, נסחרת ב-863.84 ₪. מה התשואה לפדיון?', o: ['4.54%', '5%', '5.25%', '13.6%'], a: 1, s: '<p>$863.84 = \\frac{1{,}000}{(1+r)^3}$, ולכן $(1+r)^3 = 1.1576$ ו-$r = 1.1576^{1/3} - 1 = 5\\%$.</p>' });
  /* analysts: the question numbers of the lesson, by section */
  const A = (l, m) => P('analyst', l, m.map(a => a.map(k => `analyst-${l}-${k}`)));
  A(1, [[1, 'p1', 'p2'], [4, 7, 8], [3, 9, 11], [2, 12, 'p3'], [6, 10, 'p4'], [5, 'p5', 'p6']]);
  A(2, [[9, 11, 'p1'], [2, 3, 'p2'], [6, 'p3', 'p4'], [7, 8, 'p5'], [1, 10, 'p6'], [4, 5, 12]]);
  A(3, [[10, 13, 'p1'], [1, 2, 'p2'], [6, 7, 'p3'], [3, 4, 5], [8, 11, 'p4'], [9, 'p5', 'p6'], [12, 'p7', 'p8']]);
  A(4, [[4, 'p1', 'p2'], [5, 11, 'p3'], [7, 8, 10, 12], [1, 9, 'p4'], [2, 3, 'p5'], [6, 'p6', 'p7'], ['p8', 'p9']]);
  A(5, [[6, 7, 'p1'], [1, 2, 5, 10], [3, 'p2', 'p3'], [4, 9, 'p4'], [8, 'p5']]);
  A(6, [[6, 7, 10, 'p1'], [1, 2, 3, 4, 5, 9], [8, 'p2', 'p3']]);
})();
