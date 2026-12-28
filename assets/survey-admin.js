/* نتائج استبيان الشهادات في لوحة التحكم: ملخص، ملاحظات، جدول الردود مع الحذف، وتقرير PDF بهوية غرس */
(function () {
  'use strict';
  var ME = document.currentScript && document.currentScript.src, BASE = ME ? new URL('.', ME).href : '../assets/';
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var SKY = '#0AA4AD', YEL = '#FDB515', RED = '#DE4A52', NAVY = '#283370', SOFT = '#4a5488';
  var E = { 'نعم': ['😍', SKY], 'ربما': ['🤔', YEL], 'لا': ['😔', RED], 'سعيد': ['😄', SKY], 'راضي': ['🙂', YEL], 'غير راضي': ['😕', NAVY], 'حزين': ['😢', RED] };
  var YN = ['نعم', 'لا'], YNM = ['نعم', 'ربما', 'لا'];
  var QS = [['هل حقق البرنامج فائدة وقيمة مضافة للمستفيد؟', 'value', YNM], ['هل ستعود للتسجيل في برامج الجمعية مرة أخرى؟', 'back', YNM], ['هل ستوصي ببرامج الجمعية للآخرين؟', 'tell', YNM], ['الاستمرار الفصل القادم', 'stay', YN], ['تجربة الطلاب مع البرنامج', 'mood', ['سعيد', 'راضي', 'غير راضي', 'حزين']]];
  var kidRow = function (r) { return r.who === 'المستفيد'; };
  var stats = function (W, q) { var V = W.filter(function (r) { return r[q[1]]; }); return { n: V.length, L: q[2].map(function (a) { return [a, V.filter(function (r) { return r[q[1]] === a; }).length]; }) }; };
  var css = document.createElement('style');
  css.textContent = '.sva{display:flex;flex-wrap:wrap;gap:8px;margin:0 0 14px}.sva .btn[disabled]{opacity:.55;cursor:wait}.svd{all:unset;cursor:pointer;width:36px;height:36px;border-radius:11px;display:inline-grid;place-items:center;background:#FDEBEC;font-size:16px;transition:background .15s}.svd:hover{background:#F8C9CC}.svd:focus-visible{outline:3px solid #0AA4AD}.svd[disabled]{opacity:.4}.btn.svx{background:#fff;color:#C93640;border:1px solid #F0B9BD}.svt td{vertical-align:middle}.svt tr.gone{opacity:.35}';
  document.head.appendChild(css);

  // ctx: api بلا ذاكرة محفوظة، toast
  function mount(H, ctx) {
    var R = null;
    function load() {
      H.innerHTML = '<p class="help">جارٍ تحميل النتائج...</p>';
      return ctx.api('cert.surveys').then(function (r) { R = r; draw(); }, function (e) { H.innerHTML = '<p class="help">' + esc(e.msg || 'تعذّر تحميل النتائج') + '</p><button type="button" class="btn g">إعادة المحاولة</button>'; H.querySelector('button').onclick = load; });
    }
    function draw() {
      var W = R.rows || [], T = W.filter(function (r) { return r.note || r.why; }), pa = W.filter(function (r) { return !kidRow(r); }).length;
      var warn = R.year && R.term ? '' : '<p class="note">السنة والفصل الدراسي غير محفوظين. اخترهما في أعلى الصفحة واضغط «حفظ إعدادات الشهادات»، ليُحسب الاستبيان لكل فصل على حدة.</p>';
      if (!W.length) { H.innerHTML = warn + '<p class="note">لا توجد ردود الآن. ستظهر النتائج هنا فور تعبئة أول ولي أمر.</p><div class="sva"><button type="button" class="btn g" data-r>↻ تحديث النتائج</button></div>'; H.querySelector('[data-r]').onclick = load; return; }
      H.innerHTML = warn + '<div class="sva"><button type="button" class="btn y" data-p>⬇ تنزيل التقرير PDF</button><button type="button" class="btn g" data-r>↻ تحديث النتائج</button><button type="button" class="btn svx" data-all>🗑 حذف كل الردود</button></div>' +
        '<div class="astats"><div><b>' + AR(W.length) + '</b> ردًا من ' + AR(R.total) + ' طالبًا</div><div><b>' + AR(pa) + '</b> من أولياء الأمور</div><div><b>' + AR(W.length - pa) + '</b> من الطلاب</div></div>' +
        '<div class="svqs">' + QS.map(function (q) { var s = stats(W, q); if (!s.n) return ''; return '<div class="svq"><b>' + q[0] + '</b><div class="svb">' + s.L.map(function (z) { return z[1] ? '<i style="flex:' + z[1] + ';background:' + E[z[0]][1] + (E[z[0]][1] === YEL ? ';color:' + NAVY : '') + '" title="' + z[0] + '">' + AR(Math.round(z[1] / s.n * 100)) + '٪</i>' : ''; }).join('') + '</div><small>' + s.L.map(function (z) { return E[z[0]][0] + ' ' + z[0] + ' ' + AR(z[1]); }).join(' &nbsp; ') + '</small></div>'; }).join('') + '</div>' +
        (T.length ? '<details class="czg" open><summary>الملاحظات (' + AR(T.length) + ')</summary><div class="czgb" style="padding:12px 16px">' + T.map(function (r) { return '<p style="margin:0 0 10px;padding-bottom:10px;border-bottom:1px solid var(--line)"><b>' + esc(r.name) + '</b> <small>' + (r.why ? 'لم يعجبه' : 'ملاحظة') + '</small><br>' + esc(r.why || r.note) + '</p>'; }).join('') + '</div></details>' : '') +
        '<details class="czg" open><summary>كل الردود (' + AR(W.length) + ')</summary><div class="tscroll" style="border:0"><table class="lt svt"><thead><tr><th class="nm">الطالب</th><th>حذف</th><th>من عبّأ</th><th>التجربة</th><th>الفائدة</th><th>العودة</th><th>التوصية</th><th>الاستمرار</th><th>الوقت</th></tr></thead><tbody>' +
        W.map(function (r, i) { var c = function (v) { return v ? (E[v] ? E[v][0] + ' ' : '') + esc(v) : '—'; }; return '<tr><td class="nm">' + esc(r.name) + '<br><small>' + esc(r.teacher) + '</small></td><td><button type="button" class="svd" data-d="' + i + '" aria-label="حذف رد ' + esc(r.name) + '" title="حذف الرد">🗑</button></td><td>' + (kidRow(r) ? 'الطالب' : 'ولي الأمر') + '</td><td>' + c(r.mood) + '</td><td>' + c(r.value) + '</td><td>' + c(r.back) + '</td><td>' + c(r.tell) + '</td><td>' + c(r.stay) + '</td><td dir="ltr">' + esc(r.at) + '</td></tr>'; }).join('') + '</tbody></table></div></details>';
      H.querySelector('[data-r]').onclick = load;
      H.querySelector('[data-p]').onclick = function (e) { var b = e.currentTarget, t = b.textContent; b.disabled = true; b.textContent = 'جارٍ إعداد التقرير...'; report(R).catch(function (x) { console.error(x); ctx.toast('تعذّر تجهيز التقرير، حاول مرة أخرى', 1); }).then(function () { b.disabled = false; b.textContent = t; }); };
      H.querySelector('[data-all]').onclick = function (e) { if (confirm('حذف كل الردود (' + AR(W.length) + ')؟\nستُمسح من اللوحة ومن الجدول، ويُطلب الاستبيان من هؤلاء الطلاب من جديد. لا يمكن التراجع.')) del({ all: true, count: W.length }, e.currentTarget, 'حُذفت كل الردود ✓'); };
      [].forEach.call(H.querySelectorAll('[data-d]'), function (b) { b.onclick = function () { var r = W[+b.dataset.d]; if (confirm('حذف رد «' + r.name + '»؟\nسيُمسح من اللوحة ومن الجدول، ويُطلب منه الاستبيان من جديد عند فتح الشهادة.')) { b.closest('tr').classList.add('gone'); del({ row: r.row, name: r.name, at: r.at }, b, 'حُذف الرد ✓'); } }; });
    }
    function del(q, b, ok) {
      b.disabled = true; ctx.api('cert.survey.del', q).then(function (r) { R = r; draw(); ctx.toast(ok); }, function (e) { ctx.toast(e.code === 'svgone' || e.message === 'svgone' ? 'تغيّر الجدول قبل الحذف، حُدّثت القائمة فأعد المحاولة' : e.msg || 'تعذّر الحذف، حاول مرة أخرى', 1); load(); });
    }
    return load();
  }

  /* ---------- تقرير PDF ---------- */
  var kit = null;
  function lib() { return window.TqRep && TqRep.start ? Promise.resolve() : kit || (kit = new Promise(function (ok, no) { var s = document.createElement('script'); s.src = BASE + 'tq-report.js?v=exam1'; s.onload = ok; s.onerror = function () { kit = null; no(new Error('lib')); }; document.head.appendChild(s); })); }
  function report(R) {
    var W = 1240, M = 70, rows = R.rows.slice().sort(function (a, b) { return a.teacher.localeCompare(b.teacher, 'ar') || a.name.localeCompare(b.name, 'ar'); }), P = rows.filter(function (r) { return !kidRow(r); }), K = rows.filter(kidRow);
    return lib().then(function () { return TqRep.start(); }).then(function (d) {
      var today = ''; try { today = new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-arab', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()); } catch (e) { }
      d.head('نتائج استبيان الشهادات', 'برنامج غرس – جمعية غراس لتنمية الطفل', today);
      d.boxes([['السنة الدراسية', R.year ? AR(R.year) : '—', .3], ['الفصل الدراسي', R.term || '—', .3], ['نسبة المشاركة', R.total ? AR(Math.round(rows.length / R.total * 100)) + '٪ من الطلاب' : '—', .4]]);
      var tw = (W - 2 * M - 28) / 3; [['عدد الردود', AR(rows.length) + ' من ' + AR(R.total), SKY], ['أولياء الأمور', AR(P.length), YEL], ['الطلاب', AR(K.length), RED]].forEach(function (z, i) { d.tile(W - M - tw - i * (tw + 14), d.y, tw, 116, z[1], z[0], z[2]); }); d.y += 146;
      d.section('ملخص الإجابات', 130);
      QS.forEach(function (q) {
        var s = stats(rows, q); if (!s.n) return; d.need(124); d.T(q[0], W - M, d.y + 14, 23, 700); d.T(AR(s.n) + ' إجابة', M, d.y + 14, 19, 500, SOFT, 'left');
        var X = W - M, BW = W - 2 * M; d.x.save(); d.rr(M, d.y + 36, BW, 34, 17, '#EEF3F8'); d.x.clip();
        s.L.forEach(function (z) { var w = BW * z[1] / s.n; if (!w) return; d.x.fillStyle = E[z[0]][1]; d.x.fillRect(X - w, d.y + 36, w + 1, 34); if (w > 60) d.T(AR(Math.round(z[1] / s.n * 100)) + '٪', X - w / 2, d.y + 53, 19, 700, E[z[0]][1] === YEL ? NAVY : '#fff', 'center'); X -= w; }); d.x.restore();
        X = W - M; s.L.forEach(function (z) { var t = z[0] + ': ' + AR(z[1]); d.rr(X - 22, d.y + 84, 22, 16, 8, E[z[0]][1]); d.T(t, X - 32, d.y + 92, 19, 500, NAVY); d.font(19, 500); X -= d.x.measureText(t).width + 78; }); d.y += 122;
      });
      var chip = function (v) { return function (X, Y, w, h) { var cx = X + w / 2; if (!v || !E[v]) return d.T('—', cx, Y + h / 2, 20, 500, SOFT, 'center'); d.font(18, 700); var k = Math.max(58, d.x.measureText(v).width + 28), c = E[v][1]; d.rr(cx - k / 2, Y + h / 2 - 16, k, 32, 16, c); d.T(v, cx, Y + h / 2, 18, 700, c === YEL ? NAVY : '#fff', 'center'); }; };
      if (P.length) { d.section('ردود أولياء الأمور', 150); d.table([['م', .06], ['اسم الطالب', .3], ['المعلم', .2], ['الفائدة', .11], ['العودة', .11], ['التوصية', .11], ['الاستمرار', .11]], P.map(function (r, i) { return [AR(i + 1), r.name, r.teacher].concat([r.value, r.back, r.tell, r.stay].map(chip)); }), 52); }
      if (K.length) { d.section('ردود الطلاب', 150); d.table([['م', .06], ['اسم الطالب', .38], ['المعلم', .26], ['التجربة', .16], ['الاستمرار', .14]], K.map(function (r, i) { return [AR(i + 1), r.name, r.teacher, chip(r.mood), chip(r.stay)]; }), 52); }
      var T = rows.filter(function (r) { return r.note || r.why; });
      if (T.length) { d.section('الملاحظات', 130); T.forEach(function (r) { var L = []; String(r.why || r.note).split(/\n+/).forEach(function (p) { if (p.trim()) L = L.concat(d.wrap(p, W - 2 * M - 60, 22, 500)); }); var h = 62 + Math.min(L.length, 40) * 36; d.need(h + 14); d.rr(M, d.y, W - 2 * M, h, 18, '#F7F9FC', '#D9E2EE'); d.rr(W - M - 12, d.y + 18, 6, h - 36, 3, r.why ? RED : SKY);
        d.T(r.name, W - M - 30, d.y + 30, 21, 700); d.T(r.why ? 'ما لم يعجبه' : 'ملاحظة ولي الأمر', M + 24, d.y + 30, 18, 500, SOFT, 'left'); L.slice(0, 40).forEach(function (l, i) { d.T(l, W - M - 30, d.y + 66 + i * 36, 22, 500, SOFT); }); d.y += h + 14; }); }
      return TqRep.save(d.pages, 'نتائج استبيان الشهادات' + (R.year ? ' - ' + R.year.replace(/\//g, '-') : '') + (R.term ? ' - ' + R.term : ''));
    });
  }
  window.GharsSurveyAdmin = { mount: mount, report: report };
})();
