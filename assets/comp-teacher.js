/* تقييم المسابقات في بوابة المعلمين: كل يوم من ١٠، وكل خطأ ينقص درجة. يُحفظ وحده بعد كل لمسة */
(function () {
  'use strict';
  var D = document, AR = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var WD = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'], KC = { L: ['#1F9EA9', '#fff'], H: ['#F0B414', '#262B66'], M: ['#D63F4A', '#fff'], S: ['#262B66', '#fff'] };
  var dt = function (iso) { return new Date(iso + 'T09:00:00Z'); }, hj = function (iso, o) { try { return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-arab', Object.assign({ timeZone: 'UTC' }, o)).format(dt(iso)); } catch (e) { return AR(iso.slice(8)); } };
  var css = D.createElement('style');
  css.textContent = [
    '.ct-h{background:#fff;border-radius:22px;padding:16px 18px;margin-bottom:12px}.ct-h h2{margin:0;font-size:22px;line-height:1.5}.ct-h p{margin:4px 0 0;color:var(--soft)}.ct-h a{color:#0B6E75;font-weight:700}',
    '.ct-d{display:flex;gap:8px;overflow-x:auto;padding:4px 2px 10px;scrollbar-width:none}.ct-d::-webkit-scrollbar{display:none}.ct-d button{flex:1 0 74px;border:2px solid var(--line);background:#fff;border-radius:18px;padding:8px 4px 9px;line-height:1.35;color:var(--navy)}.ct-d b{display:block;font-size:21px}.ct-d small{display:block;font-size:13px;color:var(--soft);font-weight:700}.ct-d i{display:block;font-style:normal;font-size:12.500px;font-weight:700;color:#0B6E75;min-height:17px}.ct-d button[aria-pressed=true]{background:var(--navy);border-color:var(--navy);color:#fff}.ct-d button[aria-pressed=true] small,.ct-d button[aria-pressed=true] i{color:#fff}.ct-d button[disabled]{opacity:.5;cursor:not-allowed}.ct-d button:focus-visible,.ct-k button:focus-visible{outline:3px solid #FDB515;outline-offset:2px}',
    '.ct-r{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin:0 0 12px}.ct-r span{background:#fff;border-radius:99px;padding:5px 16px;font-weight:700;font-size:15px}.ct-r .sv{margin-inline-start:auto}.ct-r .sv.w{background:#FFF4D6}.ct-r .sv.e{background:#FDEBEC;color:#B92F3A}.ct-r button{font-size:15px;padding:5px 16px}',
    '.ct-k{--k:#1F9EA9;background:#fff;border-radius:22px;border-inline-start:9px solid var(--k);padding:14px 16px 16px;margin-bottom:12px}.ct-t{display:flex;align-items:center;gap:12px}.ct-t>div:first-child{flex:1;min-width:0}.ct-t h3{margin:0;font-size:20px;line-height:1.5}.ct-t p{margin:0;color:var(--soft);font-size:15.500px;line-height:1.6}.ct-t p b{color:var(--navy)}',
    '.ct-s{flex:none;width:66px;height:66px;border-radius:50%;display:grid;place-content:center;text-align:center;background:var(--mist);color:var(--soft);font-weight:700;line-height:1.1;transition:background .2s}.ct-s b{font-size:27px}.ct-s small{font-size:11.500px}.ct-s.on{background:var(--k);color:var(--t,#fff)}.ct-s.no{background:#E3E7F0;color:var(--navy)}',
    '.ct-q{margin:12px 0 8px;font-weight:700;font-size:15.500px}.ct-e{display:grid;grid-template-columns:repeat(11,minmax(0,1fr));gap:6px}.ct-e button,.ct-a button{border:2px solid var(--line);background:#fff;border-radius:14px;min-height:46px;font-weight:700;font-size:19px;padding:0;color:var(--navy)}.ct-e button[aria-pressed=true],.ct-a [data-x][aria-pressed=true]{background:var(--navy);border-color:var(--navy);color:#fff}.ct-a{display:flex;gap:8px;margin-top:8px}.ct-a button{font-size:15.500px;padding:0 18px;min-height:42px}.ct-a [data-c]{border-color:transparent;background:none;color:var(--soft);text-decoration:underline;text-underline-offset:5px}.ct-g{margin:18px 4px 8px;font-size:18px}',
    '@media(max-width:560px){.ct-e{grid-template-columns:repeat(6,minmax(0,1fr))}}'
  ].join('');
  D.head.appendChild(css);

  var P = {}, timer = 0, busy = null, S = null;   // P: ما لم يُحفظ بعد {معرّف|يوم|طالب: ..}
  var pend = function () { return Object.keys(P).length; };
  addEventListener('beforeunload', function (e) { if (pend()) { e.preventDefault(); e.returnValue = ''; } });

  function open(H, ctx) {
    H.innerHTML = '<div class="card login"><p>جارٍ تحميل المسابقة...</p></div>';
    var me = S = { H: H, ctx: ctx, c: 0, d: 0, f: '' };
    flush().then(function () { return ctx.raw('comp.tload'); }).then(function (r) {
      if (S !== me || !H.isConnected) return; me.r = r; me.now = r.today; var L = r.list;
      if (!L.length) { H.innerHTML = '<div class="card login"><h2>لا توجد مسابقة الآن</h2><p>ستظهر هنا المسابقة وأسماء طلابك المسجّلين عند بدايتها.</p></div>'; return; }
      me.d = pick(L[0]); draw();
    }, function (e) { if (S !== me) return; H.innerHTML = '<div class="card login"><h2>تعذّر فتح التقييم</h2><p>' + esc(e.msg || 'حاول مرة أخرى') + '</p><button class="btn" type="button">إعادة المحاولة</button></div>'; H.querySelector('button').onclick = function () { open(H, ctx); }; });
  }
  // آخر يوم بدأ من أيام المسابقة
  function pick(c) { var i = 0; c.days.forEach(function (d, j) { if (d <= S.now) i = j; }); return i; }
  function kids(c) { return c.kids.filter(function (k) { return !S.f || k.teacher === S.f; }); }
  function val(k, day) { return k.m[day]; }
  function draw() {
    var r = S.r, c = r.list[S.c], day = c.days[S.d], fut = day > S.now, K = kids(c), H = S.H, TT = c.kids.map(function (k) { return k.teacher; }).filter(function (t, i, a) { return a.indexOf(t) === i; });
    H.innerHTML = '<div class="ct-h">' + (r.list.length > 1 ? '<select class="ct-c" aria-label="المسابقة">' + r.list.map(function (x, i) { return '<option value="' + i + '"' + (i === S.c ? ' selected' : '') + '>' + esc(x.title) + '</option>'; }).join('') + '</select>' : '<h2>' + esc(c.title) + '</h2>') +
      '<p>لكل يوم ١٠ درجات، وكل خطأ في التسجيل ينقص درجة واحدة. لا خصم على التردد أو البطء أو إعادة الكلمة.</p>' + (c.board ? '<p><a href="../competitions.html" target="_blank" rel="noopener">لوحة المتصدرين ↗</a></p>' : '') + '</div>' +
      '<div class="ct-d" role="group" aria-label="أيام المسابقة">' + c.days.map(function (d, i) { return '<button type="button" data-d="' + i + '" aria-pressed="' + (i === S.d) + '"' + (d > S.now && i ? ' disabled' : '') + '><small>' + WD[dt(d).getUTCDay()] + '</small><b>' + hj(d, { day: 'numeric' }) + '</b><small>' + hj(d, { month: 'long' }) + '</small><i></i></button>'; }).join('') + '</div>' +
      '<div class="ct-r"><span class="ct-n"></span>' + (r.all && TT.length > 1 ? '<select class="ct-f" aria-label="المعلم"><option value="">كل المعلمين</option>' + TT.map(function (t) { return '<option' + (t === S.f ? ' selected' : '') + '>' + esc(t) + '</option>'; }).join('') + '</select>' : '') + '<span class="sv" role="status"></span></div>' +
      (fut ? '<div class="card login"><h2>يبدأ التقييم يوم ' + WD[dt(day).getUTCDay()] + ' ' + hj(day, { day: 'numeric', month: 'long' }) + '</h2><p>هؤلاء طلابك المسجّلون في المسابقة، وعددهم ' + AR(K.length) + '. يُفتح رصد الدرجات في أول يوم.</p></div>' : '') +
      (K.length ? '<div class="ct-l"></div>' : '<div class="card login"><h2>لا يوجد مسجّلون من طلابك</h2><p>من يسجّل في المسابقة يظهر اسمه هنا.</p></div>');
    var lt = '', B = H.querySelector('.ct-l');
    if (B) B.innerHTML = K.map(function (k, i) { var g = ''; if (r.all && !S.f && k.teacher !== lt) { lt = k.teacher; g = '<h3 class="ct-g">' + esc(lt || 'بلا معلم') + '</h3>'; } return g + '<div class="ct-k" data-k="' + i + '" style="--k:' + (KC[k.cat] || KC.L)[0] + ';--t:' + (KC[k.cat] || KC.L)[1] + '"></div>'; }).join('');
    K.forEach(function (k, i) { card(k, i, fut); }); counts(); state();
    [].forEach.call(H.querySelectorAll('[data-d]'), function (b) { b.onclick = function () { S.d = +b.dataset.d; draw(); }; });
    var on = H.querySelector('.ct-d [aria-pressed=true]'), bar = H.querySelector('.ct-d'); if (on) bar.scrollLeft += on.getBoundingClientRect().left + on.offsetWidth / 2 - bar.getBoundingClientRect().left - bar.clientWidth / 2;
    var f = H.querySelector('.ct-f'); if (f) f.onchange = function () { S.f = f.value; draw(); };
    var s = H.querySelector('.ct-c'); if (s) s.onchange = function () { S.c = +s.value; S.f = ''; S.d = pick(S.r.list[S.c]); draw(); };
  }
  function card(k, i, fut) {
    var c = S.r.list[S.c], day = c.days[S.d], v = val(k, day), B = S.H.querySelector('[data-k="' + i + '"]'), pl = c.plan && c.plan[k.cat] && c.plan[k.cat][S.d], sum = 0; for (var x in k.m) if (k.m[x] > 0) sum += k.m[x];
    B.innerHTML = '<div class="ct-t"><div><h3>' + esc(k.name) + '</h3><p>' + esc(k.stage || 'بلا مرحلة') + '</p>' + (pl ? '<p>مقرر اليوم: <b>' + esc(pl) + '</b></p>' : '') + (fut ? '' : '<p>المجموع حتى الآن: <b>' + AR(sum) + '</b></p>') + '</div>' + (fut ? '' : '<div class="ct-s' + (v == null ? '' : v < 0 ? ' no' : ' on') + '">' + (v == null ? '<small>لم يُقيَّم</small>' : v < 0 ? '<small>لم<br>يشارك</small>' : '<b>' + AR(v) + '</b><small>من ١٠</small>') + '</div>') + '</div>' +
      (fut ? '' : '<div class="ct-q">كم خطأ في التسجيل؟</div><div class="ct-e" role="group" aria-label="عدد الأخطاء">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10].map(function (n) { return '<button type="button" data-v="' + (10 - n) + '" aria-pressed="' + (v === 10 - n) + '" aria-label="' + (n ? AR(n) + ' أخطاء' : 'بلا أخطاء') + '">' + AR(n) + '</button>'; }).join('') + '</div><div class="ct-a"><button type="button" data-x aria-pressed="' + (v === -1) + '">لم يشارك</button>' + (v == null ? '' : '<button type="button" data-c>مسح التقييم</button>') + '</div>');
    [].forEach.call(B.querySelectorAll('button'), function (b) { b.onclick = function () { var n = b.hasAttribute('data-x') ? -1 : b.hasAttribute('data-c') ? null : +b.dataset.v; if (n === null) delete k.m[day]; else k.m[day] = n; P[c.id + '|' + day + '|' + k.name + '|' + k.teacher] = { id: c.id, day: day, row: { name: k.name, teacher: k.teacher, v: n } }; card(k, i, fut); counts(); state(); clearTimeout(timer); timer = setTimeout(flush, 1100); }; });
  }
  function counts() {
    var c = S.r.list[S.c], K = kids(c), dn = function (d) { return K.filter(function (k) { return val(k, d) != null; }).length; }, n = dn(c.days[S.d]);
    S.H.querySelector('.ct-n').textContent = c.days[S.d] > S.now ? 'المسجّلون: ' + AR(K.length) : 'قُيّم ' + AR(n) + ' من ' + AR(K.length);
    [].forEach.call(S.H.querySelectorAll('.ct-d button'), function (b) { var d = c.days[+b.dataset.d], x = dn(d); b.querySelector('i').textContent = d > S.now || !K.length ? '' : x === K.length ? '✓ اكتمل' : x ? AR(x) + ' من ' + AR(K.length) : ''; });
  }
  function state(e) {
    var s = S && S.H.querySelector('.sv'); if (!s) return; s.className = 'sv' + (e ? ' e' : pend() ? ' w' : ''); s.hidden = !(e || pend() || S.saved);
    if (e) { s.innerHTML = 'لم يُحفظ بعد <button type="button" class="btn g">حفظ الآن</button>'; s.querySelector('button').onclick = flush; } else s.textContent = pend() ? 'جارٍ الحفظ...' : 'حُفظت الدرجات ✓';
  }
  // حفظ كل ما تغيّر، مجموعة لكل يوم. ما يتغيّر أثناء الحفظ يُحفظ بعده
  function flush() {
    clearTimeout(timer); if (busy) return busy.then(function () { return pend() ? flush() : null; }); if (!pend() || !S) return Promise.resolve();
    var me = S, G = {}, snap = {}; Object.keys(P).forEach(function (k) { var x = P[k]; snap[k] = x; var g = x.id + '|' + x.day; (G[g] = G[g] || { id: x.id, day: x.day, rows: [] }).rows.push(x.row); });
    var bad = false; state();
    busy = Object.keys(G).reduce(function (p, g) { return p.then(function () { return me.ctx.raw('comp.tsave', G[g]); }).then(function () { Object.keys(snap).forEach(function (k) { if (k.indexOf(g + '|') === 0 && P[k] === snap[k]) delete P[k]; }); }); }, Promise.resolve()).then(function () { me.saved = 1; }, function (e) { bad = true; if (/^(compkid|compday|nocomp)$/.test(e.message)) { bad = false; Object.keys(snap).forEach(function (k) { if (P[k] === snap[k]) delete P[k]; }); } me.ctx.toast(e.msg || 'تعذّر حفظ الدرجات، حاول مرة أخرى', 1); }).then(function () { busy = null; if (S) state(bad); });
    return busy;
  }
  window.GharsCompTeach = { open: open, flush: flush };
})();
