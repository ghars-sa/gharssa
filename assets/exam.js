/* الاختبار النهائي للطلاب — برنامج غرس
   GharsExam.teacher(host, ctx) ← واجهة مؤدي الاختبار في بوابة المعلمين
   GharsExam.admin(host, ctx)   ← النتائج والتصفية والتقارير في لوحة التحكم (للمدير) */
(function () {
const BASE = new URL('.', document.currentScript.src).href;
const lv = a => a.map((t, i) => [t, 5 - i]);
const nums = n => Array.from({ length: n + 1 }, (_, i) => [String(n - i), n - i]);
const LISTEN = 'يتم التقييم أثناء الاستماع للأسئلة السابقة';
const EX5 = lv(['يميّز ويقرأ 5 أمثلة من أصل 5', 'يميّز ويقرأ 4 أمثلة من أصل 5', 'يميّز ويقرأ 3 أمثلة من أصل 5', 'يميّز ويقرأ مثالين من أصل 5', 'يميّز ويقرأ مثالاً من أصل 5', 'لا يميّز ولا يعرف يقرأ الأمثلة']);
const CRIT = {
  L1: { t: 'السرعة في التعرف على الحرف', o: lv(['يعرف 5 حروف من أصل 5 حروف', 'يعرف 4 حروف من أصل 5 حروف', 'يعرف 3 حروف من أصل 5 حروف', 'يعرف حرفين من أصل 5 حروف', 'يعرف حرفاً واحداً من أصل 5 حروف', 'لا يعرف أي حرف']) },
  L2: { t: 'مواضع الحروف', o: lv(['يميّز 5 مواضع من أصل 5', 'يميّز 4 مواضع من أصل 5', 'يميّز 3 مواضع من أصل 5', 'يميّز موضعين من أصل 5', 'يميّز موضعاً واحداً من أصل 5', 'لم يميّز ولا موضع']) },
  L3: { t: 'صحة النطق', h: LISTEN, o: lv(['نطق كل الحروف نطقاً صحيحاً', 'خلط بين حرفين فقط', 'خلط بين 3 أحرف فقط', 'خلط بين 4 أحرف فقط', 'خلط بين 5 أحرف فقط', 'خلط بين 6 أحرف فأكثر']) },
  H1: { t: 'التفريق بين الحركات والمدود (دقة القراءة)', o: EX5 },
  T1: { t: 'التفريق بين التنوينات والسكون والشدّات (دقة القراءة)', o: EX5 },
  R: { t: 'الثبات والقراءة بسرعة مع عدم التردد أو التوقف (الانطلاق في القراءة)', h: LISTEN, o: lv(['يقرأ بدقة دون تردد أو بطء أو توقف', 'يقرأ مع تردد', 'يقرأ مع توقف', 'يقرأ مع بطء', 'يقرأ مع تردد وتوقف وبطء', 'لا يقرأ أصلاً']) },
  K1: { t: 'التعرف على أحكام التجويد والقدرة على استخراجها ومهارة الاستشهاد بالدليل من التحفة (الجانب النظري)', n: 1, o: nums(10) },
  K2: { t: 'القراءة المتصلة دون تهجئة مع سلامة التطبيق (الجانب العملي)', h: LISTEN, n: 1, o: nums(5) }
};
const f = id => 'https://drive.google.com/file/d/' + id + '/view', M1 = f('1YDb42i-DLpOrw5PJyYu-PrJ-jnKn9-Xb');
const ST = {
  'الحروف': { k: ['L1', 'L2', 'L3'], v: [1, 14], pts: ['التعرف على شكل الحرف ونطقه منفرداً', 'التمييز بين الحروف المتشابهة (ب/ت/ث – ج/ح/خ …)'],
    q: 'الفاتحة الناس الفلق الإخلاص المسد النصر الكافرون الكوثر الماعون قريش الفيل الهمزة العصر التكاثر القارعة العاديات الزلزلة البينة', m: M1, qf: f('1ZHWUqv3PKgoU9VLxFAcTK3indycHLcYA'), tf: f('1ufq_1c7lm2-G0VPcMBQ9qgOV1xw44Uk6') },
  'الحركات والمدود': { k: ['H1', 'R'], v: [15, 28], pts: ['التفريق بين الحركات والمدود', 'عدم حذف الحركة أو قلبها', 'عدم حذف حرف المد أو قلبه'],
    q: 'القدر العلق التين الشرح الضحى الليل الشمس البلد الفجر الغاشية الأعلى الطارق البروج الانشقاق المطففين', m: M1, qf: f('13yiHVT95jJTTwjMU9Xu0sGH-jEOgOm6c'), tf: f('13l_oCmnq5CRF-SWluShh0oxtQBRi9kKA') },
  'التنوينات والسكون والشدّات': { k: ['T1', 'R'], v: [29, 61], pts: ['التفريق بين قواعد التنوينات والسكون والشدّات', 'عدم حذف حركة التنوين أو قلبها', 'عدم حذف حركة السكون أو قلبها', 'عدم حذف حركة الشدّات أو قلبها'],
    q: 'الانفطار التكوير عبس النازعات النبأ المرسلات الإنسان القيامة', m: M1, qf: f('1A7NhjqQS4uhH_rnGKuY3O_2jvziNTXr7'), tf: f('1S8O-yoqgudxwJ_pWDHVwyHcsy_h4AreB') },
  'خاتمة التلاوة': { k: ['K1', 'K2'], v: [1, 61], pts: ['التعرف على أحكام التجويد والقدرة على استخراجها مع سلامة التطبيق ومهارة الاستشهاد بالدليل من التحفة', 'القراءة المتصلة دون تهجئة'],
    q: 'المدثر المزمل الجن نوح المعارج الحاقة القلم الملك', m: f('1AVGnW5q955ZA401U8J3YOMrA9VzQRKii'), qf: f('1T39WxlvcPB7_JNByVpj9UPKw4QBfr1K0'), tf: f('1txy2yD6PW3Nqj9JsVV6sP-xRDReBPkMr') }
};
const TERMS = ['الأول', 'الثاني'], XK = ['q1s', 'q1', 'q2s', 'q2', 't1v', 't1', 't2v', 't2'];
const GR = [['ممتاز', 90, '#0AA4AD', '#fff'], ['جيد جداً', 80, '#283370', '#fff'], ['جيد', 70, '#FDB515', '#283370'], ['يحتاج متابعة', -1, '#DE4A52', '#fff']], NOT = 'لم يُختبر';
const grade = p => GR.find(g => p >= g[1]), gOf = n => GR.find(g => g[0] === n);
const r1 = n => Math.round(n * 10) / 10, mean = a => a.length ? r1(a.reduce((s, v) => s + v, 0) / a.length) : null;
const AR = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]).replace(/\./g, '٫');
const lat = s => String(s || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d));
const esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const surs = s => ST[s].q.split(' ');
const qR = s => { const a = surs(s), z = a[a.length - 1]; return s === 'الحروف' ? `سورة الفاتحة، ومن سورة ${a[1]} إلى سورة ${z}` : `من سورة ${a[0]} إلى سورة ${z}`; };
const tR = s => s === 'خاتمة التلاوة' ? 'المتن كاملاً (الأبيات 1 – 61)' : `الأبيات ${ST[s].v[0]} – ${ST[s].v[1]}`;
const hToday = () => { const p = {}; new Intl.DateTimeFormat('en-u-ca-islamic-umalqura-nu-latn', { year: 'numeric', month: '2-digit', day: '2-digit', timeZone: 'Asia/Riyadh' }).formatToParts(new Date()).forEach(x => p[x.type] = x.value); return p.year.replace(/\D/g, '') + '/' + p.month + '/' + p.day; };
const okDate = v => { const m = lat(v).match(/^14\d\d\/(\d\d)\/(\d\d)$/); return !!m && +m[1] >= 1 && +m[1] <= 12 && +m[2] >= 1 && +m[2] <= 30; };
const guess = l => { l = String(l || ''); if (/خاتم/.test(l)) return 'خاتمة التلاوة'; const t = /تنوين|سكون|شد/.test(l), h = /حرك|مد/.test(l); return t && h ? '' : t ? 'التنوينات والسكون والشدّات' : h ? 'الحركات والمدود' : /حروف/.test(l) ? 'الحروف' : ''; };
const cName = c => c.teacher + (c.room ? ' — القاعة ' + AR(c.room) : ''), cKey = c => c.teacher + '|' + c.room;
function calc(stage, r) {
  let left = 0, bp = 0, bm = 0; const x = r.x || {};
  ST[stage].k.forEach(k => { bm += CRIT[k].o[0][1]; if (r.c[k] == null) left++; else bp += r.c[k]; });
  XK.forEach(k => { if (x[k] == null || x[k] === '') left++; });
  const b = r1(bp / bm * 70), q = (x.q1 || 0) + (x.q2 || 0), t = (x.t1 || 0) + (x.t2 || 0);
  return { left, b, q, t, total: r1(b + q + t), empty: left === ST[stage].k.length + 8 };
}
const CSS = `.exw{display:grid;gap:14px}.exw .bx{background:#fff;border-radius:22px;padding:16px}.exw h3{margin:0 0 4px;font-size:21px}.exw small{color:var(--soft);font-weight:700}
.exsteps{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px}.exsteps button{border:3px solid var(--line);background:#fff;border-radius:18px;padding:10px 6px;font-weight:700;font-size:16px;color:var(--navy)}.exsteps small{display:block;font-size:12px}.exsteps button[aria-selected=true]{background:var(--navy);border-color:var(--navy);color:#fff}.exsteps button[aria-selected=true] small{color:#fff}
.exg{display:grid;grid-template-columns:repeat(auto-fit,minmax(220px,1fr));gap:12px;align-items:end;margin-top:12px}.exg label,.exf{display:grid;gap:5px;font-weight:700}.exg input,.exg select,.exw textarea,.exrow select{width:100%;border:2px solid var(--line);border-radius:12px;padding:9px 12px;background:#F4F9FB;font:inherit;color:inherit;min-width:0}.exg input:disabled{background:var(--mist);font-weight:700}
.extd{justify-self:start;border:2px solid var(--sky);background:var(--sky);color:#fff;border-radius:999px;padding:5px 18px;font-weight:700}.exw .miss,.exw .miss input,.exw .miss select{border-color:var(--red)!important}
.exst ul{margin:6px 0;padding-inline-start:20px}.exln{display:flex;gap:8px;flex-wrap:wrap;margin-top:8px}.exln a{border:2px solid var(--sky);color:var(--sky);border-radius:999px;padding:5px 16px;font-weight:700;text-decoration:none}.exrg{background:var(--mist);border-radius:14px;padding:8px 14px;font-weight:700;margin-top:8px}
.exk{background:#fff;border-radius:18px;border:2px solid transparent}.exk.on{border-color:var(--sky)}.exh{width:100%;display:flex;align-items:center;gap:10px;background:none;border:0;padding:10px 12px;text-align:start;color:var(--navy);flex-wrap:wrap}.exh b{background:var(--navy);color:#fff;border-radius:12px;padding:6px 14px;font-size:17px}.exh i{font-style:normal;font-weight:700;margin-inline-start:auto}
.exc{border-radius:999px;padding:2px 12px;font-weight:700;font-size:14px;background:var(--mist);color:var(--soft);white-space:nowrap}.exbd{padding:0 12px 14px;display:grid;gap:12px}.excr{border:2px solid var(--line);border-radius:18px;padding:12px}.excr.dn{border-color:var(--sky)}.excr>p{margin:0 0 8px;font-weight:700;display:flex;justify-content:space-between;gap:10px}.excr>p small{display:block;font-weight:500}.excr>p em{font-style:normal;color:var(--sky);white-space:nowrap}
.exo{display:grid;grid-template-columns:repeat(auto-fit,minmax(230px,1fr));gap:8px}.exo button{display:flex;justify-content:space-between;align-items:center;gap:8px;border:2px solid var(--line);background:#fff;border-radius:14px;padding:10px 12px;font-weight:700;text-align:start;color:var(--navy)}.exo button span{background:var(--mist);border-radius:10px;min-width:34px;text-align:center;padding:2px 6px}.exo button[aria-pressed=true]{background:var(--sky);border-color:var(--sky);color:#fff}.exo button[aria-pressed=true] span{background:#fff;color:var(--sky)}
.exrow{display:grid;grid-template-columns:76px minmax(0,1fr) 130px;gap:8px;align-items:center;margin-top:8px;font-weight:700}@media(max-width:560px){.exrow{grid-template-columns:minmax(0,1fr) 116px}.exrow span{grid-column:1/-1}}.exa{display:flex;gap:10px;justify-content:space-between;flex-wrap:wrap}
.exs{display:grid;grid-template-columns:repeat(auto-fit,minmax(130px,1fr));gap:8px}.exs div{background:var(--mist);border-radius:16px;padding:10px;text-align:center}.exs b{display:block;font-size:25px}.ext{overflow:auto;border:2px solid var(--line);border-radius:14px;margin-top:8px}.ext table{width:100%;border-collapse:collapse}.ext th{background:var(--navy);color:#fff;padding:8px;white-space:nowrap;position:static}.ext td{border-bottom:1px solid var(--line);padding:7px 8px;text-align:center}.ext td:nth-child(2),.ext th:nth-child(2){text-align:right;font-weight:700;white-space:nowrap}
.exsg{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:12px}.exsg canvas{width:100%;height:150px;border:2px dashed var(--line);border-radius:16px;background:#fff;touch-action:none;display:block}.exsg canvas.miss{border-color:var(--red)}.exsg p{margin:0 0 6px;font-weight:700;display:flex;justify-content:space-between}.exsg button{border:0;background:none;color:var(--red);font-weight:700}
.exdone{background:#E2F5F6!important;border:2px solid var(--sky);text-align:center;font-weight:700}.exT{border:2px solid var(--line);border-radius:18px;margin-bottom:12px;overflow:hidden}.exT summary{cursor:pointer;background:var(--mist);padding:12px 14px;font-weight:700;display:flex;gap:10px;flex-wrap:wrap;align-items:center}.exT .ext{border:0;border-radius:0;margin:0}.exT .exa{padding:10px 14px}`;
function css() { if (!document.getElementById('exCss')) { const s = document.createElement('style'); s.id = 'exCss'; s.textContent = CSS; document.head.appendChild(s); } }
const chip = g => { const c = gOf(g); return `<span class="exc"${c ? ` style="background:${c[2]};color:${c[3]}"` : ''}>${esc(g || NOT)}</span>`; };
const optn = (list, v, first) => (first == null ? '' : `<option value="">${first}</option>`) + list.map(o => { const [a, b] = Array.isArray(o) ? o : [o, o]; return `<option value="${esc(a)}" ${String(a) === String(v == null ? '' : v) ? 'selected' : ''}>${esc(b)}</option>`; }).join('');

/* ================= مؤدي الاختبار ================= */
async function teacher(host, ctx) {
  css(); host.innerHTML = '<div class="card">جارٍ تحميل الاختبار النهائي...</div>';
  let D; try { D = await ctx.api('exam.load'); } catch (e) { host.innerHTML = `<div class="card login"><h2>تعذّر فتح الاختبار</h2><p>${esc(e.msg || 'حدث خطأ')}</p></div>`; return; }
  const KEY = 'ghars_exam_' + (ctx.me.email || ''), lastTerm = D.sessions.length ? D.sessions[D.sessions.length - 1].term : '';
  let S = { cls: '', stage: '', term: lastTerm, date: '', r: {}, del: [], notes: '' }, sig = ['', ''], saved = {}, pane = 0, open = -1, showMiss = false, sent = false;
  const cls = () => D.classes.find(c => cKey(c) === S.cls), blank = () => ({ c: {}, x: {} }), rec = n => S.r[n] || (S.r[n] = blank());
  const fp = r => JSON.stringify([S.stage, ST[S.stage].k.map(k => r.c[k]), XK.map(k => r.x[k])]);
  const draft = () => { try { localStorage.setItem(KEY, JSON.stringify(Object.assign({}, S, { d: hToday(), at: Date.now() }))); } catch (e) {} };
  // السجلات المحفوظة سابقًا لهذا الفصل
  function pull(over) {
    saved = {}; const c = cls(); if (!c || !S.term) return;
    const L = D.recs.filter(r => r.term === S.term && r.teacher === c.teacher && r.room === c.room);
    if (over && L.length) S.stage = L[L.length - 1].stage;
    L.forEach(r => { if (r.stage !== S.stage) return; const o = { c: r.c, x: r.x }; saved[r.name] = fp(o); if (over) S.r[r.name] = JSON.parse(JSON.stringify(o)); });
    if (over) { const s = D.sessions.find(z => z.term === S.term && z.teacher === c.teacher && z.room === c.room); S.notes = s ? s.notes : ''; }
  }
  try { let d = JSON.parse(localStorage.getItem(KEY) || 'null'); if (d && D.cleared && +(D.cleared[d.term] || 0) > +(d.at || 0)) { localStorage.removeItem(KEY); d = null; }   // مسحت الإدارة النتائج بعد هذه المسودة
    if (d && D.classes.some(c => cKey(c) === d.cls)) { S = Object.assign(S, d); if (d.d !== hToday()) S.date = ''; delete S.d; delete S.at; pull(false); } } catch (e) {}
  const list = () => { const c = cls(); if (!c || !S.stage) return []; return c.students.map(n => { const r = rec(n), k = calc(S.stage, r); return { n, r, k, ch: !k.empty && fp(r) !== saved[n] }; }); };
  const missI = () => [['cls', !S.cls], ['stage', !S.stage], ['term', !S.term], ['date', !okDate(S.date)]].filter(x => x[1]).map(x => x[0]);
  const touch = () => { sent = false; if (sig[0] || sig[1]) { sig = ['', '']; ctx.toast('تغيّر التقييم بعد التوقيع، يلزم التوقيع من جديد', 1); } draft(); };
  const steps = () => { const L = list(), dn = L.filter(o => !o.k.left).length, m = missI().length, sub = [m ? `بقي ${AR(m)} حقول` : 'مكتملة ✓', !S.stage ? 'اختر المرحلة' : `${AR(dn)} من ${AR(L.length)} طلاب`, 'النتائج والتوقيع'];
    return `<div class="exsteps" role="tablist">${['البيانات الأساسية', 'الاختبار', 'الملخص والملاحظات'].map((t, i) => `<button role="tab" data-p="${i}" aria-selected="${i === pane}">${t}<small>${sub[i]}</small></button>`).join('')}</div>`; };
  const mk = k => showMiss && missI().includes(k) ? 'miss' : '';
  const P0 = () => `<div class="bx"><h3>البيانات الأساسية</h3><small>اختر المعلم فتظهر أسماء طلابه تلقائيًا</small><div class="exg">
    <label>مؤدي الاختبار<input value="${esc(ctx.me.name)}" disabled></label>
    <label class="${mk('cls')}">المعلم<select data-i="cls">${optn(D.classes.map(c => [cKey(c), cName(c)]), S.cls, '— اختر —')}</select></label>
    <label class="${mk('stage')}">المرحلة<select data-i="stage">${optn(Object.keys(ST), S.stage, '— اختر —')}</select></label>
    <label class="${mk('term')}">الفصل الدراسي<select data-i="term">${optn(TERMS, S.term, '— اختر —')}</select></label>
    <div class="exf ${mk('date')}"><button type="button" class="extd" data-today>📅 اليوم</button><label class="exf">التاريخ (هـ)<input data-i="date" value="${esc(S.date)}" placeholder="1448/07/14" inputmode="numeric" dir="ltr" style="text-align:right"></label></div></div></div>
    <div class="exa"><span></span><button class="btn" data-p="1">التالي: الاختبار ←</button></div>`;
  const P1 = () => { const s = ST[S.stage]; return `<div class="bx exst"><h3>مرحلة ${esc(S.stage)}</h3><small>${esc(cName(cls()))}</small><ul><li>يتم تقييم جميع طلاب الفصل</li>${s.pts.map(p => `<li>${p}</li>`).join('')}</ul>
    <div class="exrg">القرآن الكريم: ${qR(S.stage)}<br>تحفة الأطفال: ${tR(S.stage)}</div><div class="exln">${[['نموذج الاختبار', s.m], ['مقرر القرآن الكريم', s.qf], ['مقرر تحفة الأطفال', s.tf]].map(l => `<a href="${l[1]}" target="_blank" rel="noopener">${l[0]}</a>`).join('')}</div></div>
    ${list().map(card).join('')}<div class="exa"><button class="btn g" data-p="0">→ البيانات الأساسية</button><button class="btn" data-p="2">التالي: الملخص ←</button></div>
    <button type="button" class="btn g" data-clrall style="display:block;width:100%;margin-top:14px;color:var(--red);border-color:var(--red)">🗑 مسح تقييم الطلاب</button>`; };
  function card(o, i) {
    const st = o.k.empty ? `<span class="exc">${NOT}</span>` : o.k.left ? `<span class="exc" style="background:#FFF4DC;color:var(--navy)">بقي ${AR(o.k.left)}</span>` : chip(grade(o.k.total)[0]) + (o.ch ? '<span class="exc">لم يُرسل</span>' : '<span class="exc">محفوظ ✓</span>');
    return `<div class="exk ${i === open ? 'on' : ''}" data-k="${i}"><button class="exh" data-open aria-expanded="${i === open}"><b>${AR(i + 1)}. ${esc(o.n)}</b>${st}<i>${o.k.empty ? '' : AR(o.k.total) + ' من ١٠٠'}</i></button>${i === open ? body(o, i) : ''}</div>`;
  }
  function body(o, i) {
    const x = o.r.x, bad = ok => showMiss && !o.k.empty && !ok ? ' miss' : '', [a, b] = ST[S.stage].v, pairs = [];
    for (let n = a; n < b; n++) pairs.push([n + '-' + (n + 1), `البيتان ${n} و${n + 1}`]);
    const sc = (k, m) => `<select data-x="${k}" aria-label="الدرجة">${optn(nums(m).map(v => [v[1], `${v[0]} من ${m}`]), x[k], 'الدرجة')}</select>`;
    const row = (n, k, it, L, m, t) => `<div class="exrow"><span>السؤال ${AR(n)}</span><select data-x="${it}" aria-label="${t}">${optn(L, x[it], `— ${t} —`)}</select>${sc(k, m)}</div>`;
    const sL = surs(S.stage).map(s => [s, 'سورة ' + s]), qd = x.q1s && x.q2s && x.q1 != null && x.q2 != null, td = x.t1v && x.t2v && x.t1 != null && x.t2 != null;
    return `<div class="exbd">${ST[S.stage].k.map(k => { const c = CRIT[k], v = o.r.c[k], mx = c.o[0][1]; return `<div class="excr${v != null ? ' dn' : ''}${bad(v != null)}"><p><span>${c.t}${c.h ? `<small>${c.h}</small>` : ''}</span><em>${v == null ? '' : AR(v)} من ${AR(mx)}</em></p>${c.n ? `<select data-c="${k}" class="exsel" style="width:100%;border:2px solid var(--line);border-radius:12px;padding:9px" aria-label="${c.t}">${optn(c.o.map(z => [z[1], z[0] + ' من ' + mx]), v, '— اختيار الدرجة —')}</select>` : `<div class="exo">${c.o.map(z => `<button type="button" data-c="${k}" data-v="${z[1]}" aria-pressed="${v === z[1]}">${z[0]}<span>${AR(z[1])}</span></button>`).join('')}</div>`}</div>`; }).join('')}
      <div class="excr${qd ? ' dn' : ''}${bad(qd)}"><p><span>اختبار القرآن الكريم<small>سؤالان، لكل سؤال سورة أو 3 أسطر · ${qR(S.stage)}</small></span><em>${AR(o.k.q)} من ٢٠</em></p>${row(1, 'q1', 'q1s', sL, 10, 'اختيار السورة')}${row(2, 'q2', 'q2s', sL, 10, 'اختيار السورة')}</div>
      <div class="excr${td ? ' dn' : ''}${bad(td)}"><p><span>اختبار تحفة الأطفال<small>سؤالان، لكل سؤال بيتان من المحفوظ · ${tR(S.stage)}</small></span><em>${AR(o.k.t)} من ١٠</em></p>${row(1, 't1', 't1v', pairs, 5, 'اختيار البيتين')}${row(2, 't2', 't2v', pairs, 5, 'اختيار البيتين')}</div>
      <div class="exa"><button class="btn g" data-clr>مسح تقييم الطالب</button><button class="btn" data-next>${i < cls().students.length - 1 ? 'الطالب التالي ←' : 'الملخص ←'}</button></div></div>`;
  }
  const P2 = () => { const L = list(), T = L.filter(o => !o.k.left), t = T.map(o => o.k.total), nw = T.filter(o => o.ch).length;
    return `<div class="bx"><h3>نتائج الطلاب</h3><div class="exs">${[['المختبَرون', AR(T.length) + ' من ' + AR(L.length)], ['نتيجة الفصل', t.length ? AR(mean(t)) : '—'], ['أعلى مجموع', t.length ? AR(Math.max(...t)) : '—'], ['أدنى مجموع', t.length ? AR(Math.min(...t)) : '—']].map(z => `<div><small>${z[0]}</small><b>${z[1]}</b></div>`).join('')}</div>
      <div class="ext"><table><tr><th>م</th><th>اسم الطالب</th><th>القراءة (٧٠)</th><th>القرآن (٢٠)</th><th>التحفة (١٠)</th><th>المجموع</th><th>التقدير</th></tr>${L.map((o, i) => `<tr><td>${AR(i + 1)}</td><td>${esc(o.n)}</td>${o.k.empty ? `<td colspan="5">${NOT}</td>` : `<td>${AR(o.k.b)}</td><td>${AR(o.k.q)}</td><td>${AR(o.k.t)}</td><td><b>${AR(o.k.total)}</b></td><td>${o.k.left ? 'لم يكتمل' : chip(grade(o.k.total)[0])}</td>`}</tr>`).join('')}</table></div></div>
      <div class="bx"><label class="exf">ملاحظات عامة<textarea data-notes rows="3" maxlength="1500" placeholder="اختياري">${esc(S.notes)}</textarea></label></div>
      ${sent ? '' : `<div class="bx"><h3>التواقيع</h3><div class="exsg">${[['مؤدي الاختبار', ctx.me.name], ['المعلم', cls().teacher]].map((z, i) => `<div><p><span>توقيع ${z[0]}: ${esc(z[1])}</span><button type="button" data-sc="${i}">مسح</button></p><canvas data-sig="${i}" width="600" height="200" aria-label="توقيع ${z[0]}"></canvas></div>`).join('')}</div></div>`}
      ${sent ? '<div class="bx exdone">تم إرسال النتائج وحفظها في الجدول ✓</div>' : ''}
      <div class="exa"><button class="btn g" data-p="1">→ الاختبار</button>${Object.keys(saved).length ? '<button class="btn g" data-pdf>⬇ تقرير الفصل PDF</button>' : ''}${sent ? '<button class="btn" data-new>اختبار فصل آخر</button>' : `<button class="btn" data-send>إرسال ${nw ? AR(nw) + ' نتائج' : 'النتائج'}</button>`}</div>`; };
  function draw() { host.innerHTML = `<div class="exw">${steps()}${[P0, P1, P2][pane]()}</div>`; if (pane === 2) pads(); }
  function go(p) {
    if (p > 0 && missI().length) { showMiss = true; pane = 0; draw(); ctx.toast('أكمل البيانات الأساسية أولًا', 1); return; }
    pane = p; draw(); scrollTo({ top: Math.max(0, host.getBoundingClientRect().top + scrollY - 10) });
  }
  const paint = i => { const L = list(); host.querySelector(`[data-k="${i}"]`).outerHTML = card(L[i], i); host.querySelector('.exsteps').outerHTML = steps(); };
  function openK(i) { open = i; draw(); const e = host.querySelector(`[data-k="${i}"]`); if (e) e.scrollIntoView({ block: 'start' }); }
  function pads() {
    host.querySelectorAll('canvas[data-sig]').forEach(cv => {
      const i = +cv.dataset.sig, g = cv.getContext('2d'); let p = null; g.lineWidth = 5; g.lineCap = g.lineJoin = 'round'; g.strokeStyle = '#283370';
      if (sig[i]) { const im = new Image(); im.onload = () => g.drawImage(im, 0, 0); im.src = sig[i]; }
      const at = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 600 / r.width, (e.clientY - r.top) * 200 / r.height]; };
      cv.onpointerdown = e => { p = at(e); try { cv.setPointerCapture(e.pointerId); } catch (x) {} e.preventDefault(); };
      cv.onpointermove = e => { if (!p) return; const n = at(e); g.beginPath(); g.moveTo(...p); g.lineTo(...n); g.stroke(); p = n; cv._d = 1; };
      cv.onpointerup = cv.onpointercancel = () => { p = null; if (cv._d) { sig[i] = cv.toDataURL('image/png'); cv.classList.remove('miss'); } };
    });
  }
  async function send(btn) {
    const L = list(), part = L.findIndex(o => !o.k.empty && o.k.left);
    if (part >= 0) { showMiss = true; pane = 1; openK(part); ctx.toast('أكمل تقييم الطالب أو امسحه', 1); return; }
    const rows = L.filter(o => !o.k.left && o.ch), del = S.del.filter(n => saved[n] && L.some(o => o.n === n && o.k.empty));
    if (!rows.length && !del.length) { ctx.toast(L.some(o => !o.k.left) ? 'لا توجد نتائج جديدة لإرسالها' : 'قيّم طالبًا واحدًا على الأقل', 1); return; }
    if (!sig[0] || !sig[1]) { host.querySelectorAll('canvas[data-sig]').forEach(c => c.classList.toggle('miss', !sig[+c.dataset.sig])); ctx.toast('التواقيع غير مكتملة', 1); return; }
    const c = cls(); btn.disabled = true; btn.textContent = 'جارٍ الإرسال...';
    try {
      const r = await ctx.api('exam.save', { term: S.term, stage: S.stage, date: lat(S.date), teacher: c.teacher, room: c.room, notes: S.notes, sig1: sig[0], sig2: sig[1], del, rows: rows.map(o => ({ name: o.n, c: o.r.c, x: o.r.x })) });
      D = r.data; S.del = []; pull(false); sent = true; draft(); draw(); ctx.toast(r.viewOk ? 'تم إرسال النتائج ✓' : 'حُفظت النتائج، وتعذّر تحديث الورقة المرتّبة. أبلغ مدير البرنامج', !r.viewOk);
    } catch (e) { btn.disabled = false; btn.textContent = 'إعادة الإرسال'; ctx.toast((e.msg || 'تعذّر الإرسال') + ' — النتائج محفوظة على الجهاز', 1); }
  }
  // مسح تقييم كل طلاب الفصل المختار مرة واحدة، من الشاشة ومن الجدول إن كانت النتائج مُرسلة
  async function clearAll(btn) {
    const c = cls(), n = D.recs.filter(r => r.term === S.term && r.teacher === c.teacher && r.room === c.room).length, has = list().some(o => !o.k.empty);
    if (!n && !has) { ctx.toast('لا توجد تقييمات لمسحها', 1); return; }
    if (!confirm('مسح تقييم جميع طلاب ' + cName(c) + ' في الفصل الدراسي ' + S.term + '؟' + (n ? '\n\nالنتائج المحفوظة لهذا الفصل (' + AR(n) + ') ستُحذف من الجدول والتقارير مع التواقيع والملاحظات، ولا يمكن التراجع.' : ''))) return;
    if (n) {
      btn.disabled = true; btn.textContent = 'جارٍ المسح...';
      try { const r = await ctx.api('exam.save', { clear: true, term: S.term, teacher: c.teacher, room: c.room }); D = r.data; }
      catch (e) { btn.disabled = false; btn.textContent = '🗑 مسح تقييم الطلاب'; ctx.toast((e.msg || 'تعذّر المسح') + ' — لم يُمسح شيء', 1); return; }
    }
    S.r = {}; S.del = []; S.notes = ''; sig = ['', '']; open = -1; showMiss = sent = false; pull(false); draft(); go(1); ctx.toast('تم مسح تقييم الطلاب ✓');
  }
  host.onclick = e => {
    const q = s => e.target.closest(s); let b;
    if (b = q('[data-clrall]')) return clearAll(b);
    if (b = q('[data-p]')) return go(+b.dataset.p);
    if (q('[data-today]')) { S.date = hToday(); touch(); return draw(); }
    if (b = q('[data-sc]')) { sig[+b.dataset.sc] = ''; return draw(); }
    if (b = q('[data-send]')) return send(b);
    if (q('[data-pdf]')) return classPdf(D, cls(), S.term, ctx);
    if (q('[data-new]')) { S = { cls: '', stage: '', term: S.term, date: S.date, r: {}, del: [], notes: '' }; sig = ['', '']; saved = {}; open = -1; showMiss = sent = false; draft(); return go(0); }
    const k = q('[data-k]'); if (!k) return; const i = +k.dataset.k, n = cls().students[i];
    if (q('[data-open]')) return i === open ? (open = -1, draw()) : openK(i);
    if (b = q('button[data-c]')) { const v = +b.dataset.v, c = rec(n).c; if (c[b.dataset.c] === v) delete c[b.dataset.c]; else c[b.dataset.c] = v; touch(); return paint(i); }
    if (q('[data-clr]')) { if (confirm('مسح تقييم «' + n + '»؟')) { S.r[n] = blank(); if (saved[n] && !S.del.includes(n)) S.del.push(n); touch(); paint(i); } return; }
    if (q('[data-next]')) return i < cls().students.length - 1 ? openK(i + 1) : go(2);
  };
  host.onchange = e => {
    const t = e.target, d = t.dataset;
    if (d.i) {
      const has = Object.values(S.r).some(r => Object.keys(r.c).length || Object.keys(r.x).length), dirty = S.stage && list().some(o => o.ch);
      if (d.i === 'stage' && has && !confirm('تغيير المرحلة يمسح التقييمات المعروضة للطلاب. هل تريد المتابعة؟')) return draw();
      if ((d.i === 'cls' || d.i === 'term') && dirty && !confirm('توجد تقييمات لم تُرسل وستُمسح عند التغيير. هل تريد المتابعة؟')) return draw();
      S[d.i] = d.i === 'date' ? lat(t.value).trim() : t.value;
      if (d.i !== 'date') { S.r = {}; S.del = []; open = -1; if (d.i === 'cls') S.stage = cls() ? guess(cls().level) : ''; pull(d.i !== 'stage'); }
      touch(); return draw();
    }
    if (d.notes != null) { S.notes = t.value; draft(); return; }
    const k = t.closest('[data-k]'); if (!k) return; const i = +k.dataset.k, r = rec(cls().students[i]);
    if (d.c) { if (t.value === '') delete r.c[d.c]; else r.c[d.c] = +t.value; }
    if (d.x) { if (t.value === '') delete r.x[d.x]; else r.x[d.x] = /[sv]$/.test(d.x) ? t.value : +t.value; }
    touch(); paint(i);
  };
  draw();
}

/* ================= التقارير PDF ================= */
let kit = null;
function lib() { return kit || (kit = new Promise((ok, no) => { if (window.TqRep && TqRep.start) return ok(); const s = document.createElement('script'); s.src = BASE + 'tq-report.js?v=exam1'; s.onload = ok; s.onerror = () => { kit = null; no(new Error('lib')); }; document.head.appendChild(s); })); }
const W = 1240, M = 70, NAVY = '#283370', SOFT = '#4a5488', SUB = 'برنامج غرس – جمعية غراس لتنمية الطفل';
const gCell = (d, g) => (X, Y, w, h) => { const c = gOf(g) || [NOT, 0, '#EEF3F8', SOFT]; const k = Math.min(34, h - 6), f = k < 30 ? 16 : 19; d.font(f, 700); const tw = d.x.measureText(c[0]).width + 30; d.rr(X + w - 14 - tw, Y + h / 2 - k / 2, tw, k, k / 2, c[2]); d.T(c[0], X + w - 29, Y + h / 2, f, 700, c[3]); };
function kpi(d, R, n, first) {
  const t = R.map(r => r.total), av = mean(t), top = d.y; d.section(first, 330); const y = d.y;
  d.ring(M + 160, y + 148, 118, av, 100, 'المتوسط من ١٠٠', av == null ? NAVY : grade(av)[2]);
  [['المختبَرون', AR(R.length) + ' من ' + AR(n)], ['ممتاز', AR(R.filter(r => r.grade === 'ممتاز').length)], ['أعلى مجموع', t.length ? AR(Math.max(...t)) : '—'], ['أدنى مجموع', t.length ? AR(Math.min(...t)) : '—']].forEach((z, i) => d.tile(W - M - 330 - (i % 2) * 350, y + (i > 1 ? 150 : 0), 330, 130, z[1], z[0], GR[i][2]));
  d.y = y + 310; if (!R.length) return;
  let X = W - M; const BW = W - 2 * M, L = GR.map(g => [g, R.filter(r => r.grade === g[0]).length]);
  L.forEach(([g, c]) => { const w = BW * c / R.length; d.x.fillStyle = g[2]; d.x.fillRect(X - w, d.y, w, 34); X -= w; }); d.y += 60; X = W - M;
  L.forEach(([g, c]) => { d.rr(X - 26, d.y - 10, 26, 20, 10, g[2]); d.T(g[0] + ': ' + AR(c), X - 38, d.y, 22, 700); X -= 270; }); d.y += 46;
}
// ملخص مختصر في سطر واحد، للفصول الكثيرة حتى يبقى التقرير صفحة A4 واحدة
function kpiRow(d, R, n, bar) {
  const t = R.map(r => r.total), av = mean(t), w = (W - 2 * M - 56) / 5;
  [['المختبَرون', AR(R.length) + ' من ' + AR(n), GR[0][2]], ['المتوسط من ١٠٠', av == null ? '—' : AR(av), av == null ? NAVY : grade(av)[2]], ['ممتاز', AR(R.filter(r => r.grade === 'ممتاز').length), GR[1][2]], ['أعلى مجموع', t.length ? AR(Math.max(...t)) : '—', GR[2][2]], ['أدنى مجموع', t.length ? AR(Math.min(...t)) : '—', GR[3][2]]].forEach((z, i) => d.tile(W - M - w - i * (w + 14), d.y, w, 100, z[1], z[0], z[2]));
  d.y += 116; if (!bar || !R.length) return;
  let X = W - M; const L = GR.map(g => [g, R.filter(r => r.grade === g[0]).length]);
  L.forEach(([g, c]) => { const bw = (W - 2 * M) * c / R.length; d.x.fillStyle = g[2]; d.x.fillRect(X - bw, d.y, bw, 18); X -= bw; }); d.y += 38; X = W - M;
  L.forEach(([g, c]) => { d.rr(X - 26, d.y - 10, 26, 20, 10, g[2]); d.T(g[0] + ': ' + AR(c), X - 38, d.y, 21, 700); X -= 270; }); d.y += 26;
}
const COLS = [['م', .05], ['اسم الطالب', .33], ['القراءة ٧٠', .11], ['القرآن ٢٠', .11], ['التحفة ١٠', .11], ['المجموع', .11], ['التقدير', .18]];
const rowsOf = (d, names, by) => names.map((n, i) => { const r = by[n]; return [AR(i + 1), n].concat(r ? [AR(r.b), AR(r.q), AR(r.t), AR(r.total), gCell(d, r.grade)] : ['—', '—', '—', '—', gCell(d, '')]); });
const hd = s => { const m = String(s || '').split('/'); return m.length === 3 ? TqRep.dlab(m.join('-')) : ''; };
const byName = R => { const o = {}; R.forEach(r => o[r.name] = r); return o; };
async function pdf(ctx, fn, name) { ctx.toast('جارٍ تجهيز التقرير...'); try { await lib(); const d = await TqRep.start(); await fn(d); await TqRep.save(d.pages, name.replace(/[\\/:*?"<>|]/g, '-')); } catch (e) { console.error(e); ctx.toast('تعذّر تجهيز التقرير، حاول مرة أخرى', 1); } }
function classPdf(D, c, term, ctx) {
  const R = D.recs.filter(r => r.term === term && r.teacher === c.teacher && r.room === c.room), s = D.sessions.find(z => z.term === term && z.teacher === c.teacher && z.room === c.room) || {};
  return pdf(ctx, async d => {
    d.head('تقرير نتائج الاختبار النهائي', SUB, hd(s.date));
    d.boxes([['المعلم', c.teacher, .3], ['القاعة', AR(c.room || '—'), .12], ['المرحلة', s.stage, .36], ['الفصل الدراسي', term, .22]]);
    d.boxes([['مؤدي الاختبار', s.by, .6], ['تاريخ الاختبار', hd(s.date), .4]]);
    // كل شيء في صفحة A4 واحدة: التواقيع ثابتة أسفل الصفحة، والجدول والملخص يتكيفان مع عدد الطلاب والملاحظات
    const n = c.students.length, SH = 176, sy = 1754 - 44 - SH, im = await Promise.all([s.sig1, s.sig2].map(z => z ? TqRep.loadImg(z) : null));
    const NT = [[24, 38], [22, 34], [20, 28]].map(z => { const L = s.notes ? d.wrap(s.notes, W - 2 * M, z[0], 500) : []; return { L, z, h: L.length ? 62 + L.length * z[1] + 6 : 0 }; });
    const room = [540, 278, 178].map((top, i) => (sy - 16 - 24 - d.y - top - NT[i].h) / (n + 1));   // ارتفاع السطر المتاح في كل توزيع
    let m = room[0] >= 44 ? 0 : room[1] >= 30 ? 1 : 2; const fits = room[m] >= 27, rowH = fits ? Math.min(54, Math.floor(room[m])) : 44, nt = NT[m];
    m ? kpiRow(d, R, n, m === 1) : kpi(d, R, n, 'ملخص الفصل');
    d.section('نتائج الطلاب', 60); d.table(COLS, rowsOf(d, c.students, byName(R)), rowH);
    if (nt.L.length) { d.section('ملاحظات عامة', 20); nt.L.forEach(l => { if (!fits) d.need(nt.z[1]); d.T(l, W - M, d.y + nt.z[1] / 2 - 4, nt.z[0], 500, SOFT); d.y += nt.z[1]; }); }
    if (!fits && d.y > sy - 16) d.page(false);
    const bw = (W - 2 * M - 40) / 2;
    [['توقيع مؤدي الاختبار', s.by], ['توقيع المعلم', c.teacher]].forEach((z, i) => { const X = i ? M : M + bw + 40; d.rr(X, sy, bw, SH, 20, '#fff', '#D9E2EE'); if (im[i]) d.x.drawImage(im[i], X + (bw - 318) / 2, sy + 6, 318, 106); d.T(z[0], X + bw / 2, sy + 126, 20, 500, SOFT, 'center'); d.T(z[1] || '', X + bw / 2, sy + 154, 22, 700, NAVY, 'center'); });
  }, 'تقرير الاختبار النهائي - ' + c.teacher + ' - الفصل ' + term);
}
function generalPdf(G, opt, ctx) {   // G: [{c, names, R}]
  const all = [].concat(...G.map(g => g.R));
  return pdf(ctx, async d => {
    d.head('التقرير العام للاختبار النهائي', SUB, ''); d.boxes([['الفصل الدراسي', opt.term, .22], ['التصفية', opt.label, .42], ['مؤدي الاختبار', opt.by, .36]]);
    kpi(d, all, G.reduce((s, g) => s + g.names.length, 0), 'المؤشرات العامة');
    d.section('مقارنة الفصول', 160); d.table([['المعلم', .34], ['القاعة', .1], ['المختبَرون', .16], ['المتوسط', .14], ['', .26]], G.map(g => { const a = mean(g.R.map(r => r.total)); return [g.c.teacher, AR(g.c.room || '—'), AR(g.R.length) + ' من ' + AR(g.names.length), a == null ? '—' : AR(a), d.bar(a || 0, 100, a == null ? NAVY : grade(a)[2])]; }));
    G.forEach(g => { d.section(cName(g.c), 200); d.table(COLS, rowsOf(d, g.names, byName(g.R))); });
  }, 'التقرير العام للاختبار النهائي - الفصل ' + opt.term);
}

/* ================= لوحة التحكم ================= */
async function admin(P, ctx) {
  css(); P.innerHTML = '<h2>الاختبار النهائي</h2><p class="help">جارٍ التحميل...</p>';
  let D; try { D = await ctx.api('exam.admin'); } catch (e) { P.innerHTML = `<h2>الاختبار النهائي</h2><p class="help">${esc(e.msg || e.message)}</p>`; return; }
  const F = { term: D.sessions.length ? D.sessions[D.sessions.length - 1].term : TERMS[0], cls: '', stage: '', grade: '', q: '' };
  const cur = () => D.users.find(u => u.exam) || { email: '', name: '' };
  const groups = () => D.classes.filter(c => !F.cls || cKey(c) === F.cls).map(c => {
    const by = byName(D.recs.filter(r => r.term === F.term && r.teacher === c.teacher && r.room === c.room));
    const names = c.students.concat(Object.keys(by).filter(n => !c.students.includes(n))).filter(n => { const r = by[n]; return (!F.stage || (r && r.stage === F.stage)) && (!F.grade || (F.grade === NOT ? !r : r && r.grade === F.grade)) && (!F.q || n.includes(F.q)); });
    return { c, names, by, R: names.filter(n => by[n]).map(n => by[n]) };
  }).filter(g => g.names.length);
  const label = () => [F.cls && F.cls.split('|')[0], F.stage, F.grade, F.q].filter(Boolean).join('، ') || 'كل الفصول والمراحل';
  function res() {
    const G = groups(), t = [].concat(...G.map(g => g.R)).map(r => r.total);
    P.querySelector('#exR').innerHTML = `<div class="exs">${[['المختبَرون', AR(t.length) + ' من ' + AR(G.reduce((s, g) => s + g.names.length, 0))], ['المتوسط', t.length ? AR(mean(t)) : '—'], ['أعلى مجموع', t.length ? AR(Math.max(...t)) : '—'], ['أدنى مجموع', t.length ? AR(Math.min(...t)) : '—']].map(z => `<div><small>${z[0]}</small><b>${z[1]}</b></div>`).join('')}</div><br>` +
      (G.map(g => `<details class="exT" ${g.R.length ? 'open' : ''}><summary>${esc(cName(g.c))}<span class="exc">${AR(g.R.length)} من ${AR(g.names.length)}</span>${g.R.length ? `<span class="exc">المتوسط ${AR(mean(g.R.map(r => r.total)))}</span>` : ''}</summary>
        <div class="ext"><table><tr>${['م', 'اسم الطالب', 'المرحلة', 'القراءة (٧٠)', 'القرآن (٢٠)', 'التحفة (١٠)', 'المجموع', 'التقدير', 'التاريخ', 'مؤدي الاختبار'].map(h => `<th>${h}</th>`).join('')}</tr>${g.names.map((n, i) => { const r = g.by[n]; return `<tr><td>${AR(i + 1)}</td><td>${esc(n)}</td>${r ? `<td>${esc(r.stage)}</td><td>${AR(r.b)}</td><td>${AR(r.q)}</td><td>${AR(r.t)}</td><td><b>${AR(r.total)}</b></td><td>${chip(r.grade)}</td><td>${esc(AR(r.date))}</td><td>${esc(r.by)}</td>` : `<td colspan="8">${NOT}</td>`}</tr>`; }).join('')}</table></div>
        ${g.R.length ? `<div class="exa"><button class="btn y" data-cp="${esc(cKey(g.c))}">⬇ تقرير الفصل PDF</button></div>` : ''}</details>`).join('') || '<p class="help">لا توجد نتائج مطابقة للتصفية.</p>');
  }
  function draw() {
    P.innerHTML = `<h2>الاختبار النهائي</h2><p class="help">نتائج الاختبار النهائي لكل معلم، مع التصفية والتقارير. الاختبار نفسه يُجرى من <a href="../teacher/" target="_blank" rel="noopener">بوابة المعلمين</a>.</p>
      <h3 class="sub">مؤدي الاختبار</h3><p class="help">شخص واحد فقط يظهر له تبويب «الاختبار النهائي»، ويظهر اسمه في التقارير. اختيار شخص جديد يلغي الصلاحية عن السابق.</p>
      <div class="row"><select id="exU" style="flex:1;min-width:220px">${optn(D.users.map(u => [u.email, u.name + (u.pin ? '' : ' (لا يوجد له رمز دخول)')]), cur().email, '— لا أحد —')}</select><button class="btn" id="exUs">حفظ مؤدي الاختبار</button></div>
      <h3 class="sub">النتائج والتصفية</h3><div class="exg" style="margin-bottom:12px"><label>الفصل الدراسي<select data-f="term">${optn(TERMS, F.term)}</select></label><label>المعلم<select data-f="cls">${optn(D.classes.map(c => [cKey(c), cName(c)]), F.cls, 'الكل')}</select></label><label>المرحلة<select data-f="stage">${optn(Object.keys(ST), F.stage, 'الكل')}</select></label><label>التقدير<select data-f="grade">${optn(GR.map(g => g[0]).concat(NOT), F.grade, 'الكل')}</select></label><label>اسم الطالب<input data-f="q" value="${esc(F.q)}" placeholder="ابحث بالاسم"></label></div>
      <div class="row" style="margin-bottom:14px"><button class="btn y" id="exG">⬇ التقرير العام PDF (حسب التصفية)</button><a class="btn g" href="${esc(D.url)}" target="_blank" rel="noopener" style="text-decoration:none">فتح الجدول ↗</a><button class="btn g" id="exB">🔄 تحديث أسماء الطلاب في الجدول</button></div><div id="exR"></div>
      <button class="btn g" id="exC" type="button" style="display:block;width:100%;margin-top:18px;color:var(--red);border-color:var(--red)">🗑 مسح بيانات كل الطلاب</button>`;
    res();
    P.querySelectorAll('[data-f]').forEach(i => i.oninput = () => { F[i.dataset.f] = i.value.trim(); res(); });
    P.querySelector('#exUs').onclick = async e => { const b = e.target, em = P.querySelector('#exU').value; b.disabled = true; try { D = await ctx.api('exam.examiner', { email: em }); ctx.toast(em ? 'مؤدي الاختبار الآن: ' + cur().name + ' ✓' : 'أُلغيت صلاحية الاختبار ✓'); draw(); } catch (x) { ctx.toast(x.msg || 'تعذّر الحفظ', 1); b.disabled = false; } };
    P.querySelector('#exG').onclick = () => { const G = groups(), by = [...new Set([].concat(...G.map(g => g.R.map(r => r.by))))].join('، '); generalPdf(G, { term: F.term, label: label(), by: by || cur().name }, ctx); };
    P.querySelector('#exB').onclick = async e => { const b = e.target; b.disabled = true; try { await ctx.api('exam.build'); ctx.toast('تحدّث الجدول ✓'); } catch (x) { ctx.toast(x.msg || 'تعذّر التحديث', 1); } b.disabled = false; };
    P.querySelector('#exC').onclick = async e => {
      const b = e.target, n = D.recs.filter(r => r.term === F.term).length;
      if (!n && !D.sessions.some(s => s.term === F.term)) return ctx.toast('لا توجد نتائج في الفصل الدراسي ' + F.term + ' لمسحها', 1);
      if (!confirm('هل أنت متأكد من مسح بيانات كل الطلاب في الاختبار النهائي — الفصل الدراسي ' + F.term + '؟\n\nستُحذف كل النتائج المسجّلة (' + AR(n) + ') عند جميع المعلمين مع التواقيع والملاحظات، من لوحة التحكم ومن الجدول ومن التقارير والشهادات.\nأسماء الطلاب تبقى كما هي. لا يمكن التراجع بعد المسح.')) return;
      b.disabled = true; b.textContent = 'جارٍ المسح...';
      try { D = await ctx.api('exam.clearAll', { term: F.term }); draw(); ctx.toast(D.viewOk ? 'مُسحت بيانات كل الطلاب ✓' : 'مُسحت النتائج، وتعذّر تحديث الجدول. اضغط «تحديث أسماء الطلاب في الجدول»', !D.viewOk); }
      catch (x) { ctx.toast((x.msg || 'تعذّر المسح') + ' — حدّث الصفحة وتأكد من النتائج', 1); b.disabled = false; b.textContent = '🗑 مسح بيانات كل الطلاب'; }
    };
    P.querySelector('#exR').onclick = e => { const b = e.target.closest('[data-cp]'); if (b) classPdf(D, D.classes.find(c => cKey(c) === b.dataset.cp), F.term, ctx); };
  }
  draw();
}
window.GharsExam = { teacher, admin };
})();
