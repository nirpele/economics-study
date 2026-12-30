/* Macro A – what happened on every graph, and why.
   pn.why(S, B, P, base)  => the explanation of each point (by its key: b, m, k, l, s, q): the calculation, then the logic.
   pn.flow(S, B, P, base, list) => the arrow model of that graph, one stage for every move between two points.
   Every number and every arrow is taken from the computed equilibrium (S = after, B = before), not assumed. */
(function () {
  'use strict';
  const H = window.MDYN && window.MDYN.h, CF = window.MDYN && window.MDYN.cfgs; if (!CF || !CF.gen) return;
  const { n, pc, T, dirOf, islm, mid, kays, kPt, yv } = H;
  const MP = '<span class="ltr" dir="ltr">(M/P)ˢ</span>', p3 = v => n(v, 3), p2 = v => n(v, 2), i2 = v => pc(v, 2), n1 = v => n(v, 1), n0 = v => n(v, 0), wv = v => n(v, Math.abs(v) < 20 ? 2 : 1);
  const ud = d => d > 0 ? '↑' : '↓', side = d => d > 0 ? 'ימינה' : 'שמאלה';
  const c0 = v => Math.abs(v) < 1e-9 ? '0' : n(v, 4), pm = (v, f = c0) => v < 0 ? ` − ${f(-v)}` : ` + ${f(v)}`;
  // "Y↑: from a to b", or "Y does not change"
  const mv = (nm, a, b, f) => { const d = dirOf(b, a); return d ? `${nm}${ud(d)}: מ-${f(a)} ל-${f(b)}` : `${nm} לא משתנה`; };
  const J = l => l.filter(Boolean).join(' ⇒ ');
  // an explanation: title, lines of calculation, the logic
  const W = (t, calc, why) => `<b>${t}</b>${calc.filter(Boolean).map(x => `<div class="cal">${x}</div>`).join('')}<div class="tw">${why}</div>`;
  const Q = "<bdi dir=\"ltr\">K'</bdi>", QQ = "<bdi dir=\"ltr\">K''</bdi>", Q3 = "<bdi dir=\"ltr\">K'''</bdi>", AA = "<bdi dir=\"ltr\">A'</bdi>";

  /* ---------- what was changed ---------- */
  const CZ = {
    G: 'G{+} ⇒ AE{+}', X: 'יצוא X{+} ⇒ AE{+}', C0: 'C₀{+} ⇒ AE{+}', I0: 'I₀{+} ⇒ AE{+}', N0: 'יבוא N₀{+} ⇒ AE{-}', T0: 'T{+} ⇒ הכנסה פנויה{-} ⇒ C{-} ⇒ AE{-}', t: 't{+} ⇒ הכנסה פנויה{-} ⇒ C{-} ⇒ AE{-}', c: 'c{+} ⇒ C{+} ⇒ AE{+}', iy: 'MPI{+} ⇒ I{+} ⇒ AE{+}', m: 'MPM{+} ⇒ יבוא{+} ⇒ AE{-}', br: 'הרגישות של I לריבית{+} ⇒ I{-} ⇒ AE{-}', cr: 'הרגישות של C לריבית{+} ⇒ C{-} ⇒ AE{-}',
    M: `M{+} ⇒ ${MP}{+}`, P: `P{+} ⇒ ${MP}{-}`, k: 'k{+} ⇒ ביקוש לכסף{+}', h: 'h{+} ⇒ ביקוש לכסף{-}', L0: 'L₀{+} ⇒ ביקוש לכסף{+}',
    W: 'W{+} ⇒ W/P{+}', Bp: 'פריון{+} ⇒ MPL{+}', As: 'תוספת קבועה לתוצר{+} ⇒ MPL לא משתנה', s: 'היצע עבודה{+}'
  };
  const IS = ['G', 'X', 'C0', 'I0', 'N0', 'T0', 't', 'c', 'iy', 'm', 'br', 'cr'], LM = ['M', 'P', 'k', 'h', 'L0'], SU = ['W', 'Bp', 'As'];
  const chg = (P, b) => Object.keys(P).filter(k => typeof P[k] === 'number' && typeof b[k] === 'number' && Math.abs(P[k] - b[k]) > 1e-12).map(k => ({ id: k, d: Math.sign(P[k] - b[k]) }));
  const cause = (ch, ids) => { const l = ch.filter(c => ids.includes(c.id)); return l.length === 1 ? T(CZ[l[0].id], l[0].d) : l.length ? l.map(c => T(CZ[c.id].split(' ⇒ ')[0], c.d)).join(' ו-') + ' יחד' : ''; };
  const has = (ch, ids) => ch.some(c => ids.includes(c.id));

  /* =====================================================================
     the general model, closed economy
     ===================================================================== */
  const st = (S, B, P, b) => {
    const ch = chg(P, b), md = mid(S, B), P0 = B.PB, sA = islm({ ...S.q, P: P0 }), kk = kays(S, B), Y0 = S.K * (S.sB.A - S.sB.R * B.iB), isK = !B.sB.trap && Math.abs(Y0 / B.YB - 1) > 1e-4;
    return { ch, md, P0, sA, kk, Y0, isK, q: S.q, okQ: isFinite(S.PQ), CI: S.q.cr ? 'C{+}, I{+}' : 'I{+}' };
  };
  const adc = (q, s) => s.trap ? `AD:  Y = K·A = ${yv(s.Y)}   (i = 0)` : `AD:  Y = ${n0((s.A - s.R * q.L0 / q.h) * s.Kp)}${pm(s.R * q.M / q.h * s.Kp, n0)}/P`;
  const src = (q, w) => `SRAS:  Y = ${n0(q.As)}${pm(q.Bp * q.Bp / (2 * w), n0)}·P`;
  const kl = (nm, v) => `${nm} = ΔY/ΔA = ${p3(v)}`;
  const upd = (S, B) => S.temp && has2(S, B) ? 'הטכנולוגיה חוזרת לקדמותה' : dirOf(S.WQ, S.q.W) ? `W מתעדכן: מ-${wv(S.q.W)} ל-${wv(S.WQ)}` : 'W לא משתנה';
  const has2 = (S, B) => Math.abs(S.q.Bp - B.q.Bp) > 1e-9 || Math.abs(S.q.As - B.q.As) > 1e-9;
  const noQ = { k: 'q', h: 'טווח ארוך: אין נקודה Q', s: 'AD אנכית ⇒ P יורד בלי שהביקוש גדל ⇒ Y לא מגיע ל-Y_F' };
  const same = (a, b) => !dirOf(a, b);

  const gen = CF.gen.panels;
  gen[0].why = (S, B, P, b) => {
    const z = st(S, B, P, b), { q, md, P0, kk } = z, o = B.q, w = {};
    w.b = W('A: נקודת המוצא', [adc(o, B.sB), src(o, o.W), `P = ${p3(B.PB)},  Y = ${yv(B.YB)}`], 'כאן AD הישנה חותכת את SRAS הישנה. מה שרוצים לקנות שווה למה שהפירמות רוצות לייצר.');
    const dem = W(`${AA}: הביקוש כבר השתנה, ו-P עוד לא`, [adc(q, z.sA), `P = ${p3(P0)}  ⇒  Y = ${yv(md.Yd)}`, kk && `ΔY = K'·ΔA = ${p3(kk.K1)}·${n0(kk.dA)} = ${n0(kk.K1 * kk.dA)}`], `מציבים את המחיר הישן ב-AD החדשה. ${kk ? `הריבית כבר הגיבה (הקיזוז הראשון), ולכן המכפיל הוא ${Q}. ` : ''}זה מה שרוצים לקנות. הפירמות עוד מייצרות ${yv(B.YB)}, ולכן יש ${md.Yd > B.YB ? 'עודף ביקוש והמחירים יעלו' : 'עודף היצע והמחירים ירדו'}.`);
    const sup = W(`${AA}: ההיצע כבר השתנה, ו-P עוד לא`, [src(q, q.W), `P = ${p3(P0)}  ⇒  Y = ${yv(md.Ys)}`], `מציבים את המחיר הישן ב-SRAS החדשה. זה מה שהפירמות רוצות לייצר. ${md.d ? 'משווים את זה למה שרוצים לקנות על AD החדשה.' : `הביקוש עוד ${yv(B.YB)}, ולכן יש ${md.Ys > B.YB ? 'עודף היצע והמחירים ירדו' : 'עודף ביקוש והמחירים יעלו'}.`}`);
    if (md.d) w.k = dem; if (md.s) w[md.d ? 'm' : 'k'] = sup;
    if (md.l) w.l = W(`${AA}: התוצר החדש בתעסוקה מלאה, לפני ש-P זז`, [`Y<sub>F</sub> = ${n0(S.lsk ? q.As : 0)}${pm(q.Bp, n0)}·√${n1(S.Lf)} = ${yv(S.YF)}`], 'מספר העובדים בשיווי משקל השתנה, ולכן LRAS זזה. המחירים עוד לא הגיבו.');
    w.s = W('B: שיווי משקל בטווח הקצר', [adc(q, S.sB), src(q, q.W), `P = ${p3(S.PB)},  Y = ${yv(S.YB)}`, kk && `${kl("K''", kk.K2)}`], same(S.PB, B.PB) && same(S.YB, B.YB) ? 'בטווח הקצר שום עקומה לא זזה: W קבוע, והפירמות קובעות כמה עובדים להעסיק. לכן B נמצאת על A.' : `כאן AD${md.d ? ' החדשה' : ''} חותכת את SRAS${md.s ? ' החדשה' : ''}, כש-W עוד קבוע (${wv(q.W)}). ${same(S.PB, B.PB) ? 'P לא השתנה.' : `P ${S.PB > B.PB ? 'עלה' : 'ירד'}, והכסף הריאלי ${S.PB > B.PB ? 'קטן' : 'גדל'}.`}${kk ? ` זה הקיזוז השני, ולכן ${QQ} קטן מ-${Q}.` : ''}`);
    if (z.okQ) w.q = W('Q: שיווי משקל בטווח הארוך', [`Y = Y<sub>F</sub> = ${yv(S.YF)}`, `${adc(q, S.sQ)}  ⇒  P = ${p3(S.PQ)}`, `W = (W/P)*·P = ${wv(S.ws)}·${p3(S.PQ)} = ${wv(S.WQ)}`, kk && kl("K'''", kk.K3)], `השכר התעדכן, W/P חזר לשיווי המשקל, והתוצר הוא של תעסוקה מלאה. לכן LRAS קובעת את Y, ו-AD קובעת את P.${kk ? ' Y חזר למקום שממנו התחלנו, ולכן כל ההשפעה על התוצר התקזזה.' : ''}`);
    return w;
  };
  gen[0].flow = (S, B, P, b) => {
    const z = st(S, B, P, b), { ch, md, q } = z, o = [];
    if (!ch.length) return [{ h: 'למה AD יורדת', s: `P↓ ⇒ ${MP}↑ ⇒ i↓ ⇒ C↑, I↑ ⇒ Y↑` }, { h: 'למה SRAS עולה (W קבוע)', s: 'P↑ ⇒ W/P↓ ⇒ L↑ ⇒ Y↑' }, { h: 'למה LRAS אנכית', s: 'W מתעדכן ⇒ W/P = (W/P)* ⇒ Y = Y_F' }];
    if (md.d) o.push({ k: 'k', h: `הביקוש, מ-A ל-A'${z.kk ? ` (המכפיל K' = ${p3(z.kk.K1)})` : ''}`, s: J([cause(ch, IS.concat(LM)), `AD זזה ${side(md.Yd - B.YB)}`, mv('Y', B.YB, md.Yd, yv)]), n: 'P עוד לא זז.' });
    if (md.s) o.push({ k: md.d ? 'm' : 'k', h: "ההיצע, מ-A ל-A'", s: J([cause(ch, SU), `SRAS זזה ${side(md.Ys - B.YB)}`, mv('Y', B.YB, md.Ys, yv)]), n: 'זה מה שהפירמות רוצות לייצר לפני ש-P זז.' });
    const mvB = !same(S.PB, B.PB) || !same(S.YB, B.YB), fr = md.d ? md.Yd : md.Ys;
    if (!mvB) o.push({ k: 's', h: 'טווח קצר: B נשארת על A', s: J([md.any && !md.l ? 'השינויים מתקזזים' : cause(ch, ['s']), 'SRAS לא זזה', 'P לא משתנה', 'Y לא משתנה']) });
    else o.push({ k: 's', h: `טווח קצר, מ-A' ל-B${z.kk ? ` (המכפיל K'' = ${p3(z.kk.K2)})` : ''}`, s: md.d && md.s ? J([mv('P', B.PB, S.PB, p3), mv('Y', B.YB, S.YB, yv)]) : J([(md.d ? md.Yd > B.YB : md.Ys < B.YB) ? 'עודף ביקוש' : 'עודף היצע', mv('P', B.PB, S.PB, p3), mv('Y', fr, S.YB, yv)]) });
    if (!z.okQ) return o.concat(noQ);
    if (md.l) o.push({ k: 'l', h: "חידוש החוזה, מ-A ל-A'", s: J([cause(ch, ['s']), mv('L*', B.Lf, S.Lf, n1), `LRAS זזה ${side(S.YF - B.YF)}`, mv('Y', B.YB, S.YF, yv)]) });
    const s2 = dirOf(S.SRQ(z.P0), S.SR(z.P0, q.W));
    o.push({ k: 'q', h: `טווח ארוך, ${md.l ? "מ-A'" : 'מ-B'} ל-Q${z.kk ? ` (המכפיל K''' = ${p3(z.kk.K3)})` : ''}`, s: J([upd(S, B), s2 && `SRAS זזה ${side(s2)}`, !md.l && dirOf(S.YF, B.YF) && `LRAS זזה ${side(S.YF - B.YF)}`, mv('P', S.PB, S.PQ, p3), md.l ? 'Y = Y_F' : mv('Y', S.YB, S.YQ, yv)]) });
    return o;
  };

  /* IS-LM */
  const isT = s => `IS:  Y = ${n(s.K, 3)}·(${n0(s.A)} − ${n0(s.R)}·i)`, lmT = (q, s) => `LM:  M/P = ${n0(q.L0)}${pm(q.k)}Y − ${n0(q.h)}·i`, mpT = (q, Pv) => `M/P = ${n0(q.M)}/${p3(Pv)} = ${n0(q.M / Pv)}`;
  const mpe = s => `K = 1/(1 − MPE) = 1/${c0(1 - s.MPE)} = ${p3(s.K)}`, kpT = (q, s) => `K' = 1/(1 − MPE + ${n0(s.R)}·${c0(q.k)}/${n0(q.h)}) = ${p3(s.Kp)}`;
  gen[1].why = (S, B, P, b) => {
    const z = st(S, B, P, b), { q, md, P0, kk } = z, o = B.q, w = {}, dA = S.sB.A - B.sB.A, sameK = same(S.K, B.K) && same(S.sB.R, B.sB.R);
    w.b = W('A: נקודת המוצא', [isT(B.sB), lmT(o, B.sB), mpT(o, B.PB), `Y = ${yv(B.YB)},  i = ${i2(B.iB)}`], 'כאן שוק המוצרים ושוק הכסף בשיווי משקל יחד: IS הישנה חותכת את LM הישנה.');
    if (z.isK) w.m = W('K: המכפיל המלא, בלי שום קיזוז', [mpe(S.sB), sameK ? `ΔY = K·ΔA = ${p3(S.K)}·${n(dA, 0)} = ${n0(S.K * dA)}` : `Y = K·(A − R·i) = ${p3(S.K)}·(${n0(S.sB.A)} − ${n0(S.sB.R)}·${n(B.iB, 4)})`, `Y = ${yv(z.Y0)},  i = ${i2(B.iB)}`], `כמה IS זזה הצידה. זה מה שהיה קורה ל-Y אם הריבית הייתה נשארת ${i2(B.iB)}. ${sameK && has(z.ch, ['T0']) ? 'ΔA הוא השינוי בהוצאה: T משנה אותה רק דרך C, ולכן ΔA = −c·ΔT.' : 'ΔA הוא השינוי בהוצאה שלא תלויה ב-Y וב-i.'} זו לא נקודת שיווי משקל, כי היא לא על LM.`);
    if (md.d) w.k = W(`${kk ? `<bdi dir="ltr">A' (K')</bdi>` : AA}: הריבית הגיבה, ו-P עוד לא`, [z.sA.trap ? '' : kpT(q, S.sB), kk && `ΔY = K'·ΔA = ${p3(kk.K1)}·${n0(kk.dA)} = ${n0(kk.K1 * kk.dA)}`, mpT(q, P0), z.sA.trap ? 'i = 0' : `i = (${n0(q.L0)}${pm(q.k)}·${yv(md.Yd)} − ${n0(z.sA.mp)})/${n0(q.h)} = ${i2(z.sA.i)}`], z.isK ? `${same(z.sA.i, B.iB) ? `הריבית לא זזה, ולכן אין קיזוז ראשון.` : `כש-Y ${z.Y0 > B.YB ? 'עולה צריך יותר כסף, אבל כמות הכסף לא גדלה. לכן הריבית עולה ו-C ו-I יורדות' : 'יורד צריך פחות כסף, אבל כמות הכסף לא קטנה. לכן הריבית יורדת ו-C ו-I עולות'}. זה הקיזוז הראשון${kk ? `, ולכן ${Q} קטן מ-K` : ''}.`}` : `שוק הכסף השתנה, הריבית ${z.sA.i < B.iB ? 'ירדה ו-C ו-I גדלו' : 'עלתה ו-C ו-I קטנו'}. לכן זזים לאורך IS.`);
    else if (md.any) w[md.l ? 'l' : 'k'] = W(`${AA}: הביקוש עוד לא השתנה`, [`Y = ${yv(B.YB)},  i = ${i2(B.iB)}`], 'השינוי הוא בצד ההיצע. הוא מגיע לשוק הכסף רק דרך P, ו-P עוד לא זז.');
    w.s = W(`${kk ? `<bdi dir="ltr">B (K'')</bdi>` : 'B'}: טווח קצר, אחרי ש-P זז`, [mpT(q, S.PB), isT(S.sB), lmT(q, S.sB), `Y = ${yv(S.YB)},  i = ${i2(S.iB)}`, kk && kl("K''", kk.K2)], same(S.PB, B.PB) ? 'P לא זז, ולכן LM לא זזה בגלל המחירים.' : `P ${S.PB > B.PB ? 'עלה, ולכן הכסף הריאלי קטן ו-LM זזה שמאלה' : 'ירד, ולכן הכסף הריאלי גדל ו-LM זזה ימינה'}, גם אם M לא השתנה. ${same(S.iB, z.sA.i) ? 'הריבית לא משתנה.' : `הריבית ${S.iB > z.sA.i ? 'עולה ו-C ו-I יורדות' : 'יורדת ו-C ו-I עולות'}.`}${kk ? ' זה הקיזוז השני.' : ''}`);
    if (z.okQ) w.q = W(`${kk ? `<bdi dir="ltr">Q (K''')</bdi>` : 'Q'}: טווח ארוך`, [`Y = Y<sub>F</sub> = ${yv(S.YF)}`, mpT(q, S.PQ), S.sQ.trap ? 'i = 0' : `i = (${n0(S.sQ.A)} − ${c0(1 - S.sQ.MPE)}·${yv(S.YF)})/${n0(S.sQ.R)} = ${i2(S.iQ)}`, kk && `${kl("K'''", kk.K3)}`, kk && `Δ(C + I) = ${n0(S.CIQ - B.CIB)}`], kk ? (has(z.ch, ['G']) && z.ch.length === 1 ? `Y חזר ל-Y<sub>F</sub>, אבל G נשאר שונה. לכן הריבית זזה עד ש-C + I משתנה בדיוק ב-ΔG בכיוון ההפוך (דחיקה מלאה).` : `Y חזר ל-Y<sub>F</sub>. הריבית זזה עד שההוצאה המתוכננת שוב שווה ל-Y<sub>F</sub>.`) : `Y נקבע לפי LRAS. P זז עד ש-LM עוברת בחיתוך של IS עם Y<sub>F</sub>.`);
    return w;
  };
  const viaP = (z, P1, P2, i1, i2_, Y1, Y2) => { const dp = dirOf(P2, P1), g = -dp; return dp ? J([mv('P', P1, P2, p3), T(`${MP}{-}`, dp), `LM זזה ${side(g)}`, mv('i', i1, i2_, i2), dirOf(i2_, i1) && T(z.CI, -dirOf(i2_, i1)), mv('Y', Y1, Y2, yv)]) : J(['P לא משתנה', 'LM לא זזה', 'i לא משתנה']); };
  gen[1].flow = (S, B, P, b) => {
    const z = st(S, B, P, b), { ch, md, kk } = z, o = [], ci = (a, c) => dirOf(c, a) ? T(z.CI, -dirOf(c, a)) : 'אין קיזוז';
    if (!ch.length) return [{ h: 'למה IS יורדת', s: 'i↓ ⇒ C↑, I↑ ⇒ AE↑ ⇒ Y↑' }, { h: 'למה LM עולה', s: 'Y↑ ⇒ ביקוש לכסף↑ ⇒ i↑' }];
    if (z.isK) o.push({ k: 'm', h: `מ-A ל-K, בלי קיזוז: K = ${p3(S.K)}`, s: J([cause(ch, IS), `IS זזה ${side(z.Y0 - B.YB)}`, mv('Y', B.YB, z.Y0, yv)]), n: 'i עוד לא זז.' });
    if (md.d) {
      const mny = cause(ch, LM), lmD = has(ch, LM) ? dirOf(z.sA.Y, islm({ ...S.q, M: B.q.M, k: B.q.k, h: B.q.h, P: z.P0 }).Y) : 0;
      o.push(z.isK ? { k: 'k', h: `הקיזוז הראשון, הריבית: מ-K ל-A'${kk ? ` (המכפיל K' = ${p3(kk.K1)})` : ''}`, s: J([T('Y{+}', dirOf(z.Y0, B.YB)), T('ביקוש לכסף{+}', dirOf(z.Y0, B.YB)), mny, mv('i', B.iB, z.sA.i, i2), ci(B.iB, z.sA.i), mv('Y', z.Y0, md.Yd, yv)]), n: 'P עוד לא זז.' }
        : { k: 'k', h: "שוק הכסף: מ-A ל-A'", s: J([mny, lmD && `LM זזה ${side(lmD)}`, mv('i', B.iB, z.sA.i, i2), ci(B.iB, z.sA.i), mv('Y', B.YB, md.Yd, yv)]), n: 'P עוד לא זז.' });
    }
    const Y1 = md.d ? md.Yd : B.YB, i1 = md.d ? z.sA.i : B.iB;
    o.push({ k: 's', h: `${md.d && z.isK ? 'הקיזוז השני, המחירים' : 'המחירים'}: ${md.d ? "מ-A'" : 'מ-A'} ל-B${kk ? ` (המכפיל K'' = ${p3(kk.K2)})` : ''}`, s: viaP(z, B.PB, S.PB, i1, S.iB, Y1, S.YB) });
    if (!z.okQ) return o.concat(noQ);
    o.push({ k: 'q', h: `טווח ארוך: מ-B ל-Q${kk ? ` (המכפיל K''' = ${p3(kk.K3)})` : ''}`, s: J([upd(S, B), viaP(z, S.PB, S.PQ, S.iB, S.iQ, S.YB, S.YQ)]), n: ch.length === 1 && ch[0].id === 'M' ? 'P השתנה באותו אחוז כמו M, ולכן הכסף הריאלי והריבית חזרו למה שהיו.' : '' });
    return o;
  };

  /* the labor market */
  const ldT = (q, w) => `L<sub>d</sub> = (${n0(q.Bp)}/(2·${wv(w)}))² = ${n1(Math.pow(q.Bp / (2 * w), 2))}`, wpT = (w, Pv) => `W/P = ${wv(w)}/${p3(Pv)} = ${p2(w / Pv)}`, mplT = q => `MPL = ${n0(q.Bp / 2)}/√L = W/P`;
  gen[2].why = (S, B, P, b) => {
    const z = st(S, B, P, b), { q, md, P0 } = z, o = B.q, w = {}, mplD = dirOf(q.Bp, o.Bp);
    w.b = W('A: נקודת המוצא', [mplT(o), wpT(o.W, B.PB), ldT(o, B.wB)], 'הפירמה מעסיקה עד שהעובד האחרון מוסיף בדיוק את מה שהוא עולה: MPL = W/P.');
    if (md.s) w.k = W(`${AA}: לפני ש-P זז`, [mplT(q), wpT(q.W, P0), ldT(q, md.w)], mplD ? `כל עובד ${mplD > 0 ? 'מוסיף יותר' : 'מוסיף פחות'}, ולכן L<sub>d</sub> זזה ${side(mplD)}. באותו שכר ריאלי רוצים ${mplD > 0 ? 'יותר' : 'פחות'} עובדים.` : dirOf(q.W, o.W) ? `W ${q.W > o.W ? 'עלה' : 'ירד'} ו-P עוד לא זז, ולכן העבודה ${q.W > o.W ? 'יקרה יותר ומעסיקים פחות' : 'זולה יותר ומעסיקים יותר'}. זזים לאורך L<sub>d</sub>.` : 'תוספת קבועה לתוצר לא משנה את MPL. לכן L<sub>d</sub> לא זזה, ומעסיקים אותו מספר עובדים.');
    else if (md.d) w.k = W(`${AA}: הביקוש השתנה, ו-P עוד לא`, [wpT(q.W, P0), `L = ${n1(B.LB)}`], 'W ו-P לא זזו, ולכן השכר הריאלי והתעסוקה עוד לא השתנו. שוק העבודה מגיב רק כש-P זז.');
    else if (md.l) w.l = W(`${AA}: החוזה החדש`, [`(W/P)* = ${p2(S.ws)},  L* = ${n1(S.Lf)}`], `${S.Lf > B.Lf ? 'יש יותר עובדים, ולכן השכר הריאלי יורד' : 'יש פחות עובדים, ולכן השכר הריאלי עולה'} עד שהביקוש שוב שווה להיצע.`);
    w.s = W('B: טווח קצר', [wpT(q.W, S.PB), ldT(q, S.wB)], `W קבוע בהסכם, ו-P ${same(S.PB, B.PB) ? 'לא זז' : S.PB > B.PB ? 'עלה' : 'ירד'}. ${same(S.wB, B.wB) ? 'השכר הריאלי לא השתנה.' : `לכן העבודה ${S.wB < B.wB ? 'זולה יותר' : 'יקרה יותר'} לפירמות.`} הפירמות קובעות את התעסוקה, ולכן B תמיד על L<sub>d</sub>, ולא חייבת להיות על L<sub>s</sub>.`);
    if (z.okQ) w.q = W('Q: טווח ארוך', [S.lsk === 'v' ? `L = ${n1(S.L0)}` : S.lsk === 'h' ? `W/P = ${p2(S.w0)}` : `L<sub>s</sub> = ${c0(q.s)}·(W/P)`, 'L<sub>d</sub> = L<sub>s</sub>', `(W/P)* = ${p2(S.ws)},  L* = ${n1(S.Lf)}`, `W = ${p2(S.ws)}·${p3(S.PQ)} = ${wv(S.WQ)}`], `השכר התעדכן, ולכן חזרנו לחיתוך של הביקוש והיצע העבודה. ${same(S.ws, B.ws) && same(S.Lf, B.Lf) ? 'אף אחת מהעקומות לא זזה בטווח הארוך, ולכן השכר הריאלי והתעסוקה כמו ב-A.' : 'אחת העקומות זזה, ולכן שיווי המשקל חדש.'}`);
    return w;
  };
  gen[2].flow = (S, B, P, b) => {
    const z = st(S, B, P, b), { ch, md, q } = z, o = [], mplD = dirOf(q.Bp, B.q.Bp), wW = 'W/P';
    if (!ch.length) return [{ h: 'למה L_d יורדת', s: 'W/P↓ ⇒ העבודה זולה יותר ⇒ L↑' }, { h: 'למה L_s עולה', s: 'W/P↑ ⇒ כדאי יותר לעבוד ⇒ L_s↑' }];
    if (md.s) o.push({ k: 'k', h: "לפני ש-P זז: מ-A ל-A'", s: J([cause(ch, SU), mplD ? `L_d זזה ${side(mplD)}` : 'L_d לא זזה', mv('L', B.LB, md.L, n1)]) });
    else if (md.d) o.push({ k: 'k', h: "לפני ש-P זז: A' = A", s: J(['P לא משתנה', 'W/P לא משתנה', 'L לא משתנה']) });
    o.push({ k: 's', h: `טווח קצר: ${md.s ? "מ-A'" : 'מ-A'} ל-B`, s: J([mv('P', B.PB, S.PB, p3), mv(wW, md.w, S.wB, p2), mv('L', md.s ? md.L : B.LB, S.LB, n1)]), n: 'W קבוע בהסכם.' });
    if (!z.okQ) return o.concat(noQ);
    const sD = dirOf(q.s, B.q.s) || 0;
    o.push({ k: 'q', h: 'טווח ארוך: מ-B ל-Q', s: J([md.l && cause(ch, ['s']), sD && !S.lsk.match(/v|h/) && `L_s זזה ${side(sD)}`, upd(S, B), mv(wW, S.wB, S.wQ, p2), mv('L', S.LB, S.LQ, n1)]), n: same(S.ws, B.ws) && same(S.Lf, B.Lf) ? 'השכר הריאלי והתעסוקה חזרו למה שהיו ב-A.' : `שיווי המשקל החדש: ${dirOf(S.ws, B.ws) ? `W/P ${S.ws > B.ws ? 'גבוה' : 'נמוך'} מ-A` : 'W/P כמו ב-A'}, ${dirOf(S.Lf, B.Lf) ? `L ${S.Lf > B.Lf ? 'גבוה' : 'נמוך'} מ-A` : 'L כמו ב-A'}.` });
    return o;
  };

  /* the production function */
  const prT = (q, L, y) => `Y = ${n0(q.As)}${pm(q.Bp, n0)}·√${n1(L)} = ${yv(y)}`;
  gen[3].why = (S, B, P, b) => {
    const z = st(S, B, P, b), { q, md } = z, o = B.q, w = {}, tech = has2(S, B);
    w.b = W('A: נקודת המוצא', [prT(o, B.LB, B.YB)], 'מציבים בפונקציית הייצור את מספר העובדים ששוק העבודה קבע.');
    if (md.s) w.k = W(`${AA}: לפני ש-P זז`, [prT(q, md.L, md.Ys)], tech ? `${same(md.L, B.LB) ? 'אותו מספר עובדים, על הפונקציה החדשה.' : 'שתי סיבות יחד: הפונקציה עצמה זזה, וגם מספר העובדים שכדאי להעסיק השתנה.'}` : 'הטכנולוגיה לא השתנתה. השכר שינה את מספר העובדים, ולכן זזים לאורך הפונקציה.');
    else if (md.d) w.k = W(`${AA}: הפירמות עוד לא הגיבו`, [prT(q, B.LB, B.YB)], 'P עוד לא זז, ולכן מספר העובדים והתוצר לא השתנו.');
    else if (md.l) w.l = W(`${AA}: תעסוקה מלאה חדשה`, [prT(q, S.Lf, S.YF)], 'הטכנולוגיה לא השתנתה. מספר העובדים השתנה, ולכן זזים לאורך הפונקציה.');
    w.s = W('B: טווח קצר', [prT(q, S.LB, S.YB)], `${tech ? 'על הפונקציה החדשה. ' : 'הפונקציה לא זזה, רק הנקודה עליה. '}${same(S.LB, B.LB) ? 'מספר העובדים כמו ב-A.' : `בטווח הקצר מעסיקים ${S.LB > B.LB ? 'יותר' : 'פחות'} עובדים מאשר ב-A, כי השכר הריאלי ${dirOf(S.wB, B.wB) ? (S.wB < B.wB ? 'ירד' : 'עלה') : 'או MPL השתנו'}.`}`);
    if (z.okQ) { const lr = S.temp ? B.q : q; w.q = W('Q: טווח ארוך', [prT(lr, S.LQ, S.YQ)], `מציבים את התעסוקה המלאה L*. ${S.temp && tech ? 'השינוי היה זמני, ולכן חזרנו לפונקציה הישנה.' : 'זה Y<sub>F</sub>, המקום של LRAS.'}`); }
    return w;
  };
  gen[3].flow = (S, B, P, b) => {
    const z = st(S, B, P, b), { ch, md, q } = z, o = [], tech = has2(S, B), up = S.f(B.LB) - B.f(B.LB);
    if (!ch.length) return [{ h: 'למה העקומה עולה ומתמתנת', s: 'L↑ ⇒ Y↑ ⇒ כל עובד נוסף מוסיף פחות (MPL↓)' }];
    if (md.s) o.push({ k: 'k', h: "לפני ש-P זז: מ-A ל-A'", s: J([cause(ch, SU), tech ? `הפונקציה זזה ${up > 0 ? 'למעלה' : 'למטה'}` : 'הפונקציה לא זזה', mv('L', B.LB, md.L, n1), mv('Y', B.YB, md.Ys, yv)]) });
    o.push({ k: 's', h: `טווח קצר: ${md.s ? "מ-A'" : 'מ-A'} ל-B`, s: J([!md.s && 'הפונקציה לא זזה', mv('L', md.s ? md.L : B.LB, S.LB, n1), mv('Y', md.s ? md.Ys : B.YB, S.YB, yv)]) });
    if (!z.okQ) return o.concat(noQ);
    o.push({ k: 'q', h: 'טווח ארוך: מ-B ל-Q', s: J([upd(S, B), mv('L', S.LB, S.LQ, n1), mv('Y', S.YB, S.YQ, yv)]), n: md.l ? 'הטכנולוגיה לא השתנתה: זזים לאורך אותה פונקציה.' : '' });
    return o;
  };

  /* =====================================================================
     lessons 2 and 4: IS-LM with a given P
     ===================================================================== */
  const ilWhy = (S, B, P, b, q, o) => {
    const y = kPt(S, B), dA = S.A - B.A, pure = same(S.K, B.K) && same(S.R, B.R), oneM = pure && Math.abs(S.mp - B.mp) < 1e-9, w = {}, eq = (s, z) => [isT(s), lmT(z, s), `M/P = ${n(z.M, 0)}/${p2(z.P)} = ${n1(s.mp)}`, s.trap ? 'i = 0  ⇒  Y = K·A' : kpT(z, s), `Y = ${n1(s.Y)},  i = ${i2(s.i)}`];
    w.b = W('לפני: נקודת המוצא', eq(B, o), 'כאן IS חותכת את LM: שוק המוצרים ושוק הכסף בשיווי משקל יחד.');
    if (isFinite(y)) w.m = W('K: המכפיל המלא, בלי קיזוז', [mpe(S), pure ? `ΔY = K·ΔA = ${p2(S.K)}·${n1(dA)} = ${n1(S.K * dA)}` : '', `Y = ${n1(y)},  i = ${i2(B.i)}`], 'כמה IS זזה הצידה. זה מה שהיה קורה ל-Y אם הריבית לא הייתה זזה. זו לא נקודת שיווי משקל, כי היא לא על LM.');
    w.s = W('אחרי: שיווי המשקל החדש', eq(S, q).concat(oneM && Math.abs(dA) > 1e-9 ? [`ΔY = ${n1(S.Y - B.Y)} = ${p2((S.Y - B.Y) / dA)}·${n1(dA)}`] : []), isFinite(y) ? `כש-Y ${y > B.Y ? 'עולה' : 'יורד'} הביקוש לכסף ${y > B.Y ? 'גדל, הריבית עולה ו-C ו-I יורדות' : 'קטן, הריבית יורדת ו-C ו-I עולות'}. לכן Y משתנה רק ב-${Q}, ולא ב-K.` : same(S.i, B.i) ? 'הריבית לא זזה, ולכן אין קיזוז.' : `הריבית ${S.i > B.i ? 'עלתה, ולכן C ו-I קטנו' : 'ירדה, ולכן C ו-I גדלו'}. זה מה ששינה את Y.`);
    return w;
  };
  const ilFlow = (S, B, P, b) => {
    const ch = chg(P, b), y = kPt(S, B), o = [], CI = S.R ? 'C{+}, I{+}' : 'אין תגובה לריבית', isM = has(ch, IS), ci = dirOf(S.i, B.i) ? T(CI, -dirOf(S.i, B.i)) : '';
    if (!ch.length) return [{ h: 'למה IS יורדת', s: 'i↓ ⇒ C↑, I↑ ⇒ AE↑ ⇒ Y↑' }, { h: 'למה LM עולה', s: `Y↑ ⇒ ביקוש לכסף↑ ⇒ i↑` }];
    const y1 = S.K * (S.A - S.R * B.i);
    if (isM) o.push({ k: 'm', h: `בלי קיזוז: K = ${p2(S.K)}`, s: J([cause(ch, IS), `IS זזה ${side(y1 - B.Y)}`, mv('Y', B.Y, y1, n1)]), n: 'i עוד לא זז.' });
    if (isM && !has(ch, LM)) o.push({ k: 's', h: same(S.i, B.i) ? "אין קיזוז: K' = K" : `הקיזוז דרך הריבית: K' = ${p2(S.Kp)}`, s: J([T('Y{+}', dirOf(y1, B.Y)), S.trap ? 'הריבית ב-0' : T('ביקוש לכסף{+}', dirOf(y1, B.Y)), mv('i', B.i, S.i, i2), ci, mv('Y', y1, S.Y, n1)]) });
    if (has(ch, LM)) o.push({ k: 's', h: 'שוק הכסף', s: J([cause(ch, LM), mv('i', B.i, S.i, i2), ci, mv('Y', isM ? y1 : B.Y, S.Y, n1)]) });
    return o;
  };
  const p2d = CF.islm.panels;
  p2d[2].why = (S, B, P, b) => ilWhy(S, B, P, b, P, b); p2d[2].flow = ilFlow;
  p2d[0].why = (S, B, P, b) => { const f = (s, t, y) => W(t, [`AE = ${n1(s.AEint)}${pm(s.MPE)}·Y`, `Y = ${n1(s.AEint)}/(1 − ${c0(s.MPE)}) = ${n1(s.Y)}`], y);
    return { b: f(B, 'לפני: נקודת המוצא', 'על קו 45° ההוצאה שווה לתוצר: כל מה שמייצרים נקנה.'), s: f(S, 'אחרי: שיווי המשקל החדש', `המספר החופשי של AE כבר כולל את הריבית החדשה, ${i2(S.i)}. ${same(S.MPE, B.MPE) ? `AE זזה ${S.AEint > B.AEint ? 'למעלה' : S.AEint < B.AEint ? 'למטה' : 'במקום'}, ו-Y משתנה פי K = ${p2(S.K)} מהתזוזה.` : 'גם השיפוע של AE השתנה, ולכן גם המכפיל K.'}`) }; };
  p2d[0].flow = (S, B, P, b) => { const ch = chg(P, b), y1 = S.K * (S.A - S.R * B.i), isM = has(ch, IS), o = []; if (!ch.length) return [{ h: 'מה קורה מחוץ לשיווי משקל', s: 'AE > Y ⇒ קונים יותר ממה שמייצרים ⇒ המלאי יורד ⇒ Y↑' }];
    if (isM) o.push({ k: 'm', h: 'ההוצאה משתנה', s: J([cause(ch, IS), mv('Y', B.Y, y1, n1)]), n: `K = ${p2(S.K)}. הריבית עוד לא זזה.` });
    o.push({ k: 's', h: 'הריבית משפיעה על ההוצאה', s: J([!isM && cause(ch, LM), mv('i', B.i, S.i, i2), dirOf(S.i, B.i) && T('C{+}, I{+} ⇒ AE{+}', -dirOf(S.i, B.i)), mv('Y', isM ? y1 : B.Y, S.Y, n1)]) }); return o; };
  p2d[1].why = (S, B, P, b) => { const f = (s, z, t, y) => W(t, [`M/P = ${n0(z.M)}/${p2(z.P)} = ${n1(s.mp)}`, `L = ${n0(z.L0)}${pm(z.k)}·${n1(s.Y)} − ${n0(z.h)}·i`, s.trap ? 'i = 0' : `i = (${n1(z.L0 + z.k * s.Y)} − ${n1(s.mp)})/${n0(z.h)} = ${i2(s.i)}`], y);
    return { b: f(B, b, 'לפני: נקודת המוצא', 'הריבית היא המחיר שבו הציבור רוצה להחזיק בדיוק את הכסף שיש.'), s: f(S, P, 'אחרי: הריבית החדשה', `${same(S.mp, B.mp) ? 'כמות הכסף הריאלית לא השתנתה.' : `כמות הכסף הריאלית ${S.mp > B.mp ? 'גדלה' : 'קטנה'}.`} ${same(S.Y, B.Y) ? '' : `התוצר ${S.Y > B.Y ? 'עלה, ולכן צריך יותר כסף לקניות' : 'ירד, ולכן צריך פחות כסף לקניות'}.`} יחד זה קובע את הריבית.`) }; };
  p2d[1].flow = (S, B, P, b) => { const ch = chg(P, b); return ch.length ? [{ k: 's', h: 'מה קרה לריבית', s: J([has(ch, LM) && cause(ch, LM), mv('Y', B.Y, S.Y, n1), dirOf(S.Y, B.Y) && P.k > 0 && T('ביקוש לכסף{+}', dirOf(S.Y, B.Y)), mv('i', B.i, S.i, i2)]) }] : [{ h: 'איך הריבית מגיעה לשיווי משקל', s: 'עודף היצע כסף ⇒ קונים אג"ח ⇒ i↓' }]; };
  const adp = CF.ad.panels;
  adp[0].why = (S, B, P, b) => ilWhy(S, B, P, b, S.adA, B.adA); adp[0].flow = ilFlow;
  adp[1].why = (S, B, P) => { const f = (s, t, y) => W(t, [adc(s.adA, s), `P = ${p2(s.adA.P)}  ⇒  Y = ${n1(s.Y)}`], y), mvd = Math.abs(islm({ ...S.adA, P: B.adA.P }).Y - B.Y) > 1e-6 * B.Y;
    return { b: f(B, 'לפני: נקודת המוצא', 'מציבים את P במשוואת AD ומקבלים כמה רוצים לקנות.'), s: f(S, 'אחרי', !mvd ? `המשוואה לא השתנתה, רק P. לכן זזים <b style="display:inline">על</b> העקומה: P ${S.adA.P < B.adA.P ? 'ירד, הכסף הריאלי גדל, הריבית ירדה וקונים יותר' : 'עלה, הכסף הריאלי קטן, הריבית עלתה וקונים פחות'}.` : `המשוואה עצמה השתנתה, ולכן כל העקומה זזה. באותו P רוצים לקנות כמות אחרת.`) }; };
  adp[1].flow = (S, B, P, b, list) => list.length ? list.map(c => ({ ...c, k: 's' })) : CF.ad.idle(S);

  /* =====================================================================
     lesson 5: the labor market and SRAS
     ===================================================================== */
  const lbp = CF.labor.panels, SU5 = { P: 'P{+}', W: 'W{+}', A: 'פריון{+} ⇒ MPL{+} ⇒ L_d זזה {r+}', add: 'תוספת קבועה לתוצר{+} ⇒ MPL לא משתנה ⇒ L_d לא זזה' };
  const cz5 = (P, b) => { const l = chg(P, b).filter(c => SU5[c.id]); return l.length === 1 ? T(SU5[l[0].id], l[0].d) : l.map(c => T(SU5[c.id].split(' ⇒ ')[0], c.d)).join(' ו-') + (l.length ? ' יחד' : ''); };
  const mpl5 = (S, p) => S.sq ? `MPL = ${c0(p.A / 2)}/√L = W/P` : `MPL = ${c0(p.A)} − 4L = W/P`, l5 = (S, p) => S.sq ? `L = (${c0(p.A)}/(2·${p2(S.w)}))² = ${p2(S.L)}` : `L = (${c0(p.A)} − ${p2(S.w)})/4 = ${p2(S.L)}`, y5 = (S, p, L, y) => S.sq ? `Y = ${p.add ? n0(p.add) + ' + ' : ''}${c0(p.A)}·√${n1(L)} = ${n0(y)}` : `Y = ${p.add ? n0(p.add) + ' + ' : ''}${c0(p.A)}·${n1(L)} − 2·${n1(L)}² = ${n0(y)}`;
  lbp[0].why = (S, B, P, b) => { const f = (s, p, t, y) => W(t, [`W/P = ${n0(p.W)}/${p2(p.P)} = ${p2(s.w)}`, mpl5(s, p), l5(s, p)], y);
    return { b: f(B, b, 'לפני: נקודת המוצא', 'הפירמה מעסיקה עד ש-MPL שווה לשכר הריאלי. לכן הנקודה על L<sub>d</sub>.'), s: f(S, P, 'אחרי, בטווח הקצר', `${same(S.w, B.w) ? 'השכר הריאלי לא השתנה.' : `השכר הריאלי ${S.w < B.w ? 'ירד. העבודה זולה יותר, ולכן מעסיקים יותר' : 'עלה. העבודה יקרה יותר, ולכן מעסיקים פחות'}.`}${S.U > 1e-6 ? ` ב-W/P הזה ${n1(S.Lsup)} רוצים לעבוד ורק ${n1(S.L)} מועסקים, ולכן יש ${n1(S.U)} מובטלים.` : ''}`),
      q: W('E*: אחרי שהשכר מתעדכן', [`L<sub>s</sub> = ${P.a ? c0(P.a) + ' + ' : ''}${c0(P.s)}·(W/P)`, 'L<sub>d</sub> = L<sub>s</sub>', `(W/P)* = ${p2(S.ws)},  L* = ${p2(S.Ls)}`, `W = ${p2(S.ws)}·${p2(P.P)} = ${n1(S.Wlr)}`], 'בהסכם החדש W נקבע כך שהביקוש לעבודה שווה להיצע. אין אבטלה.') }; };
  lbp[0].flow = (S, B, P, b) => { const ch = chg(P, b); if (!ch.length) return [{ h: 'למה L_d יורדת', s: 'W/P↓ ⇒ העבודה זולה יותר ⇒ L↑' }];
    const sup = ch.filter(c => c.id === 'a' || c.id === 's');
    return [{ k: 's', h: 'טווח קצר (W קבוע בהסכם)', s: J([cz5(P, b) || 'W ו-P לא משתנים', mv('W/P', B.w, S.w, p2), mv('L', B.L, S.L, p2)]) }, { k: 'q', h: 'טווח ארוך, עד E*', s: J([sup.length && T('היצע עבודה{+} ⇒ L_s זזה {r+}', sup[0].d), dirOf(S.Wlr, S.W) ? `W מתעדכן: מ-${n1(S.W)} ל-${n1(S.Wlr)}` : 'W לא משתנה', mv('W/P', S.w, S.ws, p2), mv('L', S.L, S.Ls, p2)]) }]; };
  lbp[1].why = (S, B, P, b) => { const f = (s, p, t, y) => W(t, [`P = ${p2(p.P)}  ⇒  W/P = ${p2(s.w)}  ⇒  L = ${p2(s.L)}`, y5(s, p, s.L, s.Y)], y), sh = Math.abs(S.sras(B.Pv) / B.Y - 1) > 1e-6;
    return { b: f(B, b, 'לפני: נקודת המוצא', 'כל נקודה על SRAS: P קובע את W/P, הוא קובע את L, ו-L קובע את Y.'), s: f(S, P, 'אחרי, בטווח הקצר', sh ? 'גם באותו P מייצרים כמות אחרת, ולכן SRAS עצמה זזה.' : same(S.Y, B.Y) ? 'SRAS לא זזה והתוצר לא השתנה.' : 'רק P השתנה. לכן זזים לאורך SRAS, והיא לא זזה.'), q: W('ארוך: אחרי שהשכר מתעדכן', [`L* = ${p2(S.Ls)}`, y5(S, P, S.Ls, S.YF)], 'מציבים את התעסוקה המלאה בפונקציית הייצור. התוצאה לא תלויה ב-P, ולכן LRAS אנכית.') }; };
  lbp[1].flow = (S, B, P, b) => { const ch = chg(P, b); if (!ch.length) return CF.labor.idle(S); const sd = dirOf(S.sras(B.Pv), B.sras(B.Pv)), s2 = dirOf(S.srasQ(P.P), S.sras(P.P));
    return [{ k: 's', h: 'טווח קצר (W קבוע בהסכם)', s: J([(cz5(P, b) || 'W ו-P לא משתנים').split(' ⇒ ')[0], sd ? `SRAS זזה ${side(sd)}` : 'SRAS לא זזה', mv('L', B.L, S.L, p2), mv('Y', B.Y, S.Y, n0)]) }, { k: 'q', h: 'טווח ארוך', s: J([dirOf(S.YF, B.YF) && `LRAS זזה ${side(S.YF - B.YF)}`, dirOf(S.Wlr, S.W) ? `W מתעדכן: מ-${n1(S.W)} ל-${n1(S.Wlr)}` : 'W לא משתנה', s2 && `SRAS זזה ${side(s2)}`, mv('Y', S.Y, S.YF, n0)]) }]; };

  /* =====================================================================
     the other macro graphs
     ===================================================================== */
  CF.growth.panels[0].why = (S, B) => { const f = (s, t, y) => W(t, [`Y₅ = ${n1(s.path[0])}·${s.g.map(x => n(1 + x, 3)).join('·')} = ${p2(s.Y5)}`, `ממוצע: (1 + ${n(s.cum, 4)})<sup>1/5</sup> − 1 = ${pc(s.geo, 3)}`], y); return { b: f(B, 'לפני', 'כל שנה גדלה מהרמה של השנה הקודמת. לכן כופלים ולא מחברים.'), s: f(S, 'אחרי', 'שינוי בשנה אחת כופל את כל מה שבא אחריה, ולכן הוא משנה את הסוף ואת הממוצע.') }; };
  const bm = CF.baumol.panels;
  bm[0].why = (S, B) => { const f = (s, t) => W(t, [`Y/n = ${n0(s.Yv)}/${s.best} = ${n1(s.per)}`, `כל ${p2(s.gapD)} ימים, ${n1(s.daily)} ליום`, `ביום ${n0(s.day)} נשאר ${n1(Math.max(0, s.left))}`], 'מוצאים את המשיכה האחרונה לפני היום הזה, וסופרים כמה ימים עברו, כולל יום המשיכה. מורידים את ההוצאה של הימים האלה.'); return { b: f(B, 'לפני'), s: f(S, 'אחרי') }; };
  bm[0].flow = (S, B, P, b) => chg(P, b).length ? [{ k: 's', h: 'כמה כסף מחזיקים', s: J([mv('n', B.best, S.best, n0), mv('כל משיכה', B.per, S.per, n1), mv('M̄', B.Mbar, S.Mbar, n1)]) }] : [{ h: 'למה המסור יורד וקופץ', s: 'מושכים Y/n ⇒ מוציאים אותו סכום בכל יום ⇒ הכסף נגמר ⇒ מושכים שוב' }];
  bm[1].why = (S, B) => { const f = (s, t) => W(t, [`n* = √(Y·i/2b) = √(${n0(s.Yv)}·${n(s.iv, 4)}/${c0(2 * s.bv)}) = ${p3(s.ns)}`, s.lo !== s.hi && `TC(${s.lo}) = ${p2(s.TClo)},  TC(${s.hi}) = ${p2(s.TChi)}`, `TC(${s.best}) = ${c0(s.bv)}·${s.best} + ${n(s.iv, 4)}·${n0(s.Yv)}/(2·${s.best}) = ${p2(s.TCb)}`], `זו הנקודה הנמוכה של TC. עוד משיכה תוסיף עמלה גדולה מהריבית שהיא חוסכת.${s.lo !== s.hi ? ' מכיוון ש-n* לא שלם, משווים את שני השלמים שלידו.' : ''}`); return { b: f(B, 'לפני: מספר המשיכות הזול'), s: f(S, 'אחרי: מספר המשיכות הזול') }; };
  bm[1].flow = (S, B, P, b, list) => list.length ? list.map(c => ({ ...c, k: 's' })) : CF.baumol.idle(S);
  CF.fx.panels[0].why = (S, B) => { const f = (s, t, y) => W(t, [`S:  X$ + F = ${n0(s.Sf(0))}${pm((s.m.xq) * s.k, p2)}·E`, `D:  N$ = ${n0(s.Df(0))} − ${p2(s.m.nq * s.k)}·E`, `S = D  ⇒  E = ${p3(s.Eeq)}`, s.reg === 'x' && `ב-Ē = ${p2(s.Eb)}:  ΔR = ${n1(s.dR)}`], y);
    return { b: f(B, 'לפני: נקודת המוצא', 'בשער הזה כל הדולרים שנכנסים (יצוא והון) שווים לדולרים שצריך ליבוא.'), s: f(S, S.reg === 'x' ? 'אחרי: השער שהשוק היה מגיע אליו' : 'אחרי: השער החדש', S.reg === 'x' ? 'בשער קבוע לא מגיעים לכאן. הבנק המרכזי קונה או מוכר את ההפרש, ולכן היתרות זזות ולא השער.' : S.Eeq === B.Eeq ? 'השער לא זז.' : `${S.Eeq > B.Eeq ? 'בשער הישן חסרו דולרים, ולכן הדולר התייקר (פיחות)' : 'בשער הישן היו יותר מדי דולרים, ולכן הדולר הוזל (ייסוף)'}, עד שהיצע וביקוש שוב שווים.`) }; };
  // the band has three points of each kind, so each point carries its own explanation (in macro-dyn.js)

  /* open economy, lesson 10 */
  const op = CF.open.panels, m10 = S => S.m, adO = S => { const p = S.m, c = S.co, i = p.is / 100; return S.reg === 'f' ? `AD (מ-LM):  Y = (${n0(p.M)}/P − ${n0(c.L0)} + ${n0(c.hh)}·${n(i, 4)})/${c0(c.k)}` : `AD (מ-IS):  Y = (${n0(c.A0 + p.G - c.Rr * i)}${pm(c.xq * p.Eb * p.Ps, n0)}/P)/${c0(c.oneMPE)}`; }, srO = S => `SRAS:  Y = 5,000${pm(S.m.z * S.m.z / (2 * S.W), n0)}·P`;
  const ltr = s => s.replace(/מ-LM/, 'LM').replace(/מ-IS/, 'IS');
  op[0].why = (S, B) => {
    if (S.nos) { const f = (s, t) => W(t, [ltr(adO(s)), `P = ${p2(s.PB)}  ⇒  Y = ${n0(s.YB)}`], s.reg === 'f' ? 'בשער נייד שוק הכסף קובע את Y, כי הריבית חייבת להיות i*.' : 'בשער קבוע שוק המוצרים קובע את Y, ו-M מסתגלת.'); return { b: f(B, 'לפני'), s: f(S, 'אחרי') }; }
    const md = mid(S, B), P0 = B.PB, w = {}, who = S.reg === 'f' ? 'בשער נייד AD באה מ-LM: הריבית היא תמיד i*, ולכן הכסף הריאלי קובע את Y.' : 'בשער קבוע AD באה מ-IS: P קובע את השער הריאלי, והוא קובע את היצוא נטו.';
    w.b = W('A: נקודת המוצא', [ltr(adO(B)), srO(B), `P = ${p3(B.PB)},  Y = ${n0(B.YB)}`], who);
    const dem = W(`${AA}: הביקוש השתנה, ו-P עוד לא`, [ltr(adO(S)), `P = ${p3(P0)}  ⇒  Y = ${n0(md.Yd)}`], 'מציבים את המחיר הישן ב-AD החדשה.'), sup = W(`${AA}: ההיצע השתנה, ו-P עוד לא`, [srO(S), `P = ${p3(P0)}  ⇒  Y = ${n0(md.Ys)}`], 'מציבים את המחיר הישן ב-SRAS החדשה.');
    if (md.d) w.k = dem; if (md.s) w[md.d ? 'm' : 'k'] = sup; if (md.l) w.l = W(`${AA}: התוצר החדש בתעסוקה מלאה`, [`Y<sub>F</sub> = ${n0(S.YF)}`], 'מספר העובדים בשיווי משקל השתנה. P עוד לא זז.');
    w.s = W('B: טווח קצר', [ltr(adO(S)), srO(S), `P = ${p3(S.PB)},  Y = ${n0(S.YB)}`], !md.any || md.l ? 'בטווח הקצר AD ו-SRAS לא זזו, ולכן B נמצאת על A.' : `כאן AD חותכת את SRAS, כש-W עוד קבוע (${p2(S.W)}).`);
    if (isFinite(S.PQ)) w.q = W('Q: טווח ארוך', [`(W/P)* = ${p2(S.ws)},  L* = ${n1(S.Lf)}`, `Y<sub>F</sub> = 5,000 + ${n0(S.m.z)}·√${n1(S.Lf)} = ${n0(S.YF)}`, `P = ${p3(S.PQ)},  W = ${p2(S.WQ)}`], 'השכר התעדכן והתוצר הוא של תעסוקה מלאה. AD קובעת את P.');
    return w;
  };
  const czO = (S, B) => { const a = S.m, b = B.m, l = [], d = k => dirOf(a[k], b[k]), f = S.reg === 'f';
    if (d('M') && f) l.push(T(`M{+} ⇒ ${MP}{+}`, d('M'))); if (d('G')) l.push(T(f ? 'G{+} ⇒ הון נכנס או יוצא ⇒ E{-} ⇒ X − N{-}' : 'G{+} ⇒ AE{+}', d('G')).replace('נכנס או יוצא', d('G') > 0 ? 'נכנס' : 'יוצא'));
    if (d('is')) l.push(T(f ? 'i*{+} ⇒ ביקוש לכסף{-}' : 'i*{+} ⇒ C{-}, I{-}', d('is'))); if (d('Eb') && !f) l.push(T('Ē{+} ⇒ q{+} ⇒ X − N{+}', d('Eb'))); if (d('Ps')) l.push(T(f ? 'P*{+} ⇒ E{-} באותו אחוז ⇒ q לא משתנה' : 'P*{+} ⇒ q{+} ⇒ X − N{+}', d('Ps'))); return l; };
  op[0].flow = (S, B, P, b, list) => {
    if (!list.length) return CF.open.idle(S); const l = czO(S, B), many = l.length > 1 ? 'כל השינויים בביקוש יחד' : l[0], o = [];
    if (S.nos) return [{ k: 's', h: 'מה קורה ל-AD', s: J([many || mv('P', B.PB, S.PB, p2), dirOf(S.AD(B.PB), B.AD(B.PB)) ? `AD זזה ${side(S.AD(B.PB) - B.AD(B.PB))}` : 'AD לא זזה', mv('Y', B.YB, S.YB, n0)]) }];
    const md = mid(S, B), sup = [dirOf(S.m.z, B.m.z) && T('פריון{+} ⇒ MPL{+}', dirOf(S.m.z, B.m.z)), dirOf(S.W, B.W) && T('W{+} ⇒ W/P{+}', dirOf(S.W, B.W))].filter(Boolean), hs = dirOf(S.Lf / S.ws, B.Lf / B.ws);
    if (l.length) o.push({ k: 'k', h: md.d ? "הביקוש: מ-A ל-A'" : 'הביקוש', s: J([many, md.d ? `AD זזה ${side(md.Yd - B.YB)}` : 'AD לא זזה', mv('Y', B.YB, md.d ? md.Yd : B.YB, n0)]), n: md.d ? 'P עוד לא זז.' : 'השער הנייד מקזז את כל ההשפעה.' });
    if (md.s) o.push({ k: md.d ? 'm' : 'k', h: "ההיצע: מ-A ל-A'", s: J([sup.length > 1 ? 'כל השינויים בהיצע יחד' : sup[0], `SRAS זזה ${side(md.Ys - B.YB)}`, mv('Y', B.YB, md.Ys, n0)]), n: 'P עוד לא זז.' });
    o.push({ k: 's', h: 'טווח קצר, עד B', s: J([!md.d && !md.s && 'SRAS לא זזה', mv('P', B.PB, S.PB, p3), mv('Y', md.d ? md.Yd : md.s ? md.Ys : B.YB, S.YB, n0)]) });
    if (isFinite(S.PQ)) { const s2 = dirOf(S.SR(B.PB, S.WQ), S.SR(B.PB, S.W)); o.push({ k: 'q', h: 'טווח ארוך: מ-B ל-Q', s: J([hs && T('היצע עבודה{+}', hs), dirOf(S.YF, B.YF) && `LRAS זזה ${side(S.YF - B.YF)}`, dirOf(S.WQ, S.W) ? `W מתעדכן: מ-${p2(S.W)} ל-${p2(S.WQ)}` : 'W לא משתנה', s2 && `SRAS זזה ${side(s2)}`, mv('P', S.PB, S.PQ, p3), mv('Y', S.YB, S.YQ, n0)]) }); }
    return o;
  };
  op[1].why = (S, B) => {
    const one = (s, x) => { const c = s.co, i = x.i; return [`i = i* = ${i2(i)}`, `M/P = ${n0(x.M)}/${p3(x.P)} = ${n0(x.M / x.P)}`, `LM:  Y = (${n0(x.M / x.P)} − ${n0(c.L0)} + ${n0(c.hh)}·${n(i, 4)})/${c0(c.k)} = ${n0(x.Y)}`, `q = E·P*/P = ${p3(x.E)}·${p2(s.m.Ps)}/${p3(x.P)} = ${p3(x.q)}`, `X − N = ${n0(x.NX)}`]; };
    const who = S.reg === 'f' ? 'בשער נייד M קבועה, ו-IS מסתגלת דרך E, q ו-X − N.' : 'בשער קבוע E קבוע, ו-LM מסתגלת: הבנק המרכזי קונה או מוכר מט"ח ו-M משתנה.';
    const w = { b: W('A: נקודת המוצא', one(B, B.b), 'IS ו-LM נחתכות בדיוק בגובה i*. אחרת היה זורם הון.'), s: W('B: טווח קצר', one(S, S.b), who) };
    if (S.nos) return w; const md = mid(S, B); if (md.any) w[md.l ? 'l' : 'k'] = W(`${AA}: P עוד לא זז`, [md.d ? `Y = ${n0(md.Yd)}` : `Y = ${n0(B.YB)}`, `i = ${i2(md.d ? S.iB : B.iB)}`], md.d ? 'זה מה שרוצים לקנות במחיר הישן.' : 'השינוי בצד ההיצע מגיע לכאן רק דרך P.');
    if (isFinite(S.PQ)) w.q = W('Q: טווח ארוך', one(S, S.qd), `Y חזר ל-Y<sub>F</sub>. ${who}`); return w;
  };
  op[1].flow = (S, B, P, b, list) => { if (!list.length) return []; const o = list.map(c => ({ ...c, k: 's' })), x = (h, k, a, c) => ({ k, h, s: J([mv('P', a.P, c.P, p3), mv('E', a.E, c.E, p3), mv('q', a.q, c.q, p3), mv('X − N', a.NX, c.NX, n0), mv('M', a.M, c.M, n0), mv('Y', a.Y, c.Y, n0)]) });
    o.push(x('המספרים בטווח הקצר: מ-A ל-B', 's', B.b, S.b)); if (!S.nos && isFinite(S.PQ)) o.push(x('המספרים בטווח הארוך: מ-B ל-Q', 'q', S.b, S.qd)); return o; };
})();
