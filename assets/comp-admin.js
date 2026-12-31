/* صفحة «المسابقات» في لوحة التحكم: المسابقات المؤقتة، روابط التسجيل، المسجّلون */
(function () {
  'use strict';
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var link = function (id) { return new URL('../comp.html?id=' + encodeURIComponent(id), location.href).href; };
  var ART = [['quran', 'الكتاب والغرسة (قرآن)'], ['book', 'كتاب'], ['cup', 'كأس'], ['star', 'نجمة'], ['flower', 'زهرة']];
  var css = document.createElement('style');
  css.textContent = '.cp{background:#fff;border:1px solid var(--line);border-radius:20px;padding:16px 18px;margin-bottom:14px}.cp h3{margin:0;font-size:18px}.cp .hd{display:flex;flex-wrap:wrap;align-items:center;gap:10px}.cp .bd{border-radius:99px;padding:2px 14px;font-size:13px;font-weight:700;background:#E3F5F6;color:#0B6E75}.cp .bd.no{background:#FDEBEC;color:#B92F3A}.cp .bd.n{background:var(--mist);color:var(--navy)}.cp .ln{display:flex;gap:8px;margin:12px 0}.cp .ln input{flex:1;min-width:0;direction:ltr;text-align:left;border:1px solid var(--line);border-radius:11px;padding:8px 12px;background:#F7FAFC;color:var(--navy);font-size:13.500px}.cp .ac{display:flex;flex-wrap:wrap;gap:8px}.cp .btn,.cpf .btn{padding:8px 16px;font-size:14px;text-decoration:none}.btn.cpx{background:#fff;color:#C93640;border:1px solid #F0B9BD}.cp .rg{margin-top:14px}.cp .rg td{vertical-align:middle}.cpd{all:unset;cursor:pointer;width:34px;height:34px;border-radius:11px;display:inline-grid;place-items:center;background:#FDEBEC}.cpd:focus-visible{outline:3px solid #0AA4AD}.cpf .two{display:grid;grid-template-columns:1fr 1.300fr auto;gap:8px;margin-bottom:8px}.cpf .two input{border:1px solid var(--line);border-radius:11px;padding:8px 12px;background:#F7FAFC;color:var(--navy);font-size:14px;width:100%;min-width:0}.cpf .f{display:block;margin-bottom:12px}.cpf .cps{border:1px solid var(--line);border-radius:16px;padding:12px 14px 2px;margin-bottom:10px;background:#fff}.cpf h4{margin:18px 0 8px;font-size:15px}.cpf label.ck{display:flex;gap:10px;align-items:center;font-weight:700;margin:6px 0 16px}.cpf label.ck input{width:20px;height:20px}@media(max-width:560px){.cp .ln{flex-wrap:wrap}.cp .ln input{flex:1 0 100%}.cpf .two{grid-template-columns:1fr auto}.cpf .two input:first-child{grid-column:1/-1}}';
  document.head.appendChild(css);

  function copy(t, inp) { if (navigator.clipboard && navigator.clipboard.writeText) return navigator.clipboard.writeText(t).catch(old); return Promise.resolve(old()); function old() { inp.select(); document.execCommand('copy'); } }

  // ctx: api بلا ذاكرة محفوظة، toast
  function mount(P, ctx) {
    var L = [];
    var err = function (e) { ctx.toast(e.code === 'compdup' ? 'توجد مسابقة أخرى بالاسم نفسه' : e.code === 'svgone' || e.code === 'nocomp' ? 'تغيّرت البيانات، حُدّثت القائمة فأعد المحاولة' : e.msg || 'تعذّر الحفظ، حاول مرة أخرى', 1); };
    function load() {
      P.innerHTML = '<h2>المسابقات</h2><p class="help">جارٍ تحميل المسابقات...</p>';
      return ctx.api('comp.list').then(function (r) { L = r.list; draw(); }, function (e) { P.innerHTML = '<h2>المسابقات</h2><p class="help">' + esc(e.msg || 'تعذّر تحميل المسابقات') + '</p><button type="button" class="btn g">إعادة المحاولة</button>'; P.querySelector('button').onclick = load; });
    }
    function draw(openId) {
      P.innerHTML = '<h2>المسابقات</h2><p class="help">المسابقات المؤقتة. لا تظهر في الموقع العام، ولا يصل إليها إلا من ترسل له الرابط. إذا أردت عرض مسابقة لاحقًا فأضف رابطها من «القائمة العلوية» أو «الصفحة الرئيسية». المسجّلون يُحفظون في الجدول في ورقة «المسجلون في المسابقات».</p><div class="row" style="margin-bottom:14px"><button type="button" class="btn y" data-new>＋ مسابقة جديدة</button></div>' +
        (L.length ? '' : '<p class="note">لا توجد مسابقات الآن.</p>') + L.map(function (c, i) {
          return '<div class="cp" data-c="' + i + '"><div class="hd"><h3>' + esc(c.title) + '</h3><span class="bd' + (c.live ? '' : ' no') + '">' + (c.live ? 'التسجيل مفتوح' : c.open ? 'انتهى موعد التسجيل' : 'التسجيل مغلق') + '</span><span class="bd n">المسجّلون: ' + AR(c.count) + '</span></div><div class="ln"><input readonly aria-label="رابط التسجيل" value="' + esc(link(c.id)) + '"><button type="button" class="btn y" data-a="copy">نسخ الرابط</button></div><div class="ac"><button type="button" class="btn" data-a="regs">عرض المسجّلين</button><a class="btn g" target="_blank" rel="noopener" href="' + esc(link(c.id)) + '">فتح الاستمارة ↗</a><button type="button" class="btn g" data-a="edit">تعديل</button><button type="button" class="btn g" data-a="tog">' + (c.live ? 'إغلاق التسجيل' : 'فتح التسجيل') + '</button><button type="button" class="btn cpx" data-a="del">حذف</button></div><div class="rg"></div></div>';
        }).join('');
      P.querySelector('[data-new]').onclick = function () { edit(null); };
      [].forEach.call(P.querySelectorAll('.cp'), function (B) {
        var c = L[+B.dataset.c], inp = B.querySelector('.ln input'); inp.onfocus = function () { inp.select(); };
        [].forEach.call(B.querySelectorAll('[data-a]'), function (b) {
          b.onclick = function () {
            var a = b.dataset.a;
            if (a === 'copy') return copy(inp.value, inp).then(function () { ctx.toast('نُسخ رابط التسجيل ✓'); });
            if (a === 'regs') return regs(c, B); if (a === 'edit') return edit(c);
            if (a === 'tog') {
              var o = Object.assign({}, c, { open: !c.live }); if (o.open && c.until && c.until < new Date().toLocaleDateString('en-CA', { timeZone: 'Asia/Riyadh' })) o.until = '';
              b.disabled = true; return ctx.api('comp.save', { id: c.id, comp: o }).then(function (r) { L = r.list; draw(); ctx.toast(o.open ? 'فُتح التسجيل ✓' : 'أُغلق التسجيل ✓'); }, function (e) { b.disabled = false; err(e); });
            }
            if (a === 'del' && confirm('حذف «' + c.title + '»؟\nسيتوقف رابط التسجيل. أسماء المسجّلين تبقى محفوظة في الجدول.')) { b.disabled = true; ctx.api('comp.del', { id: c.id }).then(function (r) { L = r.list; draw(); ctx.toast('حُذفت المسابقة ✓'); }, function (e) { b.disabled = false; err(e); }); }
          };
        });
        if (openId === c.id) regs(c, B);
      });
    }
    function regs(c, B) {
      var H = B.querySelector('.rg'), bt = B.querySelector('[data-a=regs]'); if (H.innerHTML) { H.innerHTML = ''; bt.textContent = 'عرض المسجّلين'; return; }
      H.innerHTML = '<p class="help">جارٍ تحميل الأسماء...</p>'; bt.textContent = 'إخفاء المسجّلين';
      ctx.api('comp.regs', { id: c.id }).then(function (r) {
        var W = r.rows, G = {}; W.forEach(function (x) { var s = x.stage || 'بلا مرحلة'; G[s] = (G[s] || 0) + 1; }); var ev = r.max > 0; c.count = W.length; B.querySelector('.bd.n').textContent = 'المسجّلون: ' + AR(W.length);
        if (!W.length) { H.innerHTML = '<p class="note">لم يسجّل أحد حتى الآن.</p>'; return; }
        H.innerHTML = '<div class="astats">' + Object.keys(G).map(function (s) { return '<div><b>' + AR(G[s]) + '</b> ' + esc(s) + '</div>'; }).join('') + '</div><div class="tscroll"><table class="lt"><thead><tr><th>م</th><th class="nm">اسم الطالب</th><th>المرحلة</th><th>المعلم</th>' + (ev ? '<th>المجموع من ' + AR(r.max) + '</th><th>أيام المشاركة</th>' : '') + '<th>وقت التسجيل</th><th>حذف</th></tr></thead><tbody>' + W.map(function (x, i) { return '<tr><td>' + AR(W.length - i) + '</td><td class="nm">' + esc(x.name) + '</td><td>' + esc(x.stage || '—') + '</td><td>' + esc(x.teacher || '—') + '</td>' + (ev ? '<td><b>' + (x.total == null ? '—' : AR(x.total)) + '</b></td><td>' + AR(x.days || 0) + '</td>' : '') + '<td dir="ltr">' + esc(x.at) + '</td><td><button type="button" class="cpd" data-d="' + i + '" aria-label="حذف تسجيل ' + esc(x.name) + '">🗑</button></td></tr>'; }).join('') + '</tbody></table></div>';
        [].forEach.call(H.querySelectorAll('[data-d]'), function (b) { b.onclick = function () { var x = W[+b.dataset.d]; if (!confirm('حذف تسجيل «' + x.name + '» من المسابقة ومن الجدول؟')) return; b.disabled = true; var re = function () { H.innerHTML = ''; regs(c, B); }; ctx.api('comp.regdel', { id: c.id, row: x.row, name: x.name, at: x.at }).then(function () { ctx.toast('حُذف التسجيل ✓'); re(); }, function (e) { err(e); re(); }); }; });
      }, function (e) { H.innerHTML = '<p class="help">' + esc(e.msg || 'تعذّر تحميل الأسماء') + '</p>'; });
    }
    function edit(c) {
      var o = c ? JSON.parse(JSON.stringify(c)) : { title: '', date: '', sub: 'لطلاب غراس فقط', idea: '', art: 'cup', open: true, until: '', from: '', to: '', board: false, secs: [{ t: 'طريقة المشاركة', items: [] }], stages: [{ name: 'مرحلة الحروف', part: '' }, { name: 'مرحلة الحركات', part: '' }, { name: 'مرحلة المدود والتنوينات', part: '' }, { name: 'مرحلة السكون والشدات', part: '' }], howT: '', how: '', prizes: [{ name: '', part: '' }], end: '' };
      var two = function (k, a, b) { return (o[k] || []).map(function (z) { return '<div class="two" data-k="' + k + '"><input maxlength="80" placeholder="' + a + '" aria-label="' + a + '" value="' + esc(z.name) + '"><input maxlength="160" placeholder="' + b + '" aria-label="' + b + '" value="' + esc(z.part) + '"><button type="button" class="cpd" data-x aria-label="حذف السطر">✕</button></div>'; }).join(''); };
      var F = function (k, l, ph, n) { return '<label class="f">' + l + '<input data-f="' + k + '" maxlength="' + (n || 120) + '" placeholder="' + (ph || '') + '" value="' + esc(o[k]) + '"></label>'; };
      P.innerHTML = '<h2>' + (c ? 'تعديل المسابقة' : 'مسابقة جديدة') + '</h2><form class="cpf">' + F('title', 'اسم المسابقة', 'مثال: مسابقة غراس لحفظ القرآن', 80) + '<div class="grid2">' + F('date', 'الموعد كما يظهر للناس', 'مثال: ٢٥ رجب – ٧ شعبان ١٤٤٨هـ', 80) + '<label class="f">آخر يوم للتسجيل (اختياري، ثم يُغلق وحده)<input type="date" data-f="until" value="' + esc(o.until) + '"></label></div>' + F('sub', 'سطر تحت الموعد', '') +
        '<label class="f">فكرة المسابقة<textarea data-f="idea" rows="3" maxlength="600">' + esc(o.idea) + '</textarea></label><label class="f">الرسمة في أعلى الصفحة<select data-f="art">' + ART.map(function (a) { return '<option value="' + a[0] + '"' + (a[0] === o.art ? ' selected' : '') + '>' + a[1] + '</option>'; }).join('') + '</select></label>' +
        '<h4>التقييم اليومي ولوحة المتصدرين</h4><p class="help">يقيّم المعلم طلابه في بوابة المعلمين من الأحد إلى الخميس بين هذين التاريخين، لكل يوم ١٠ درجات. اتركهما فارغين إذا كانت المسابقة بلا تقييم يومي.</p><div class="grid2"><label class="f">أول يوم للتقييم<input type="date" data-f="from" value="' + esc(o.from) + '"></label><label class="f">آخر يوم للتقييم<input type="date" data-f="to" value="' + esc(o.to) + '"></label></div><label class="ck"><input type="checkbox" data-board' + (o.board ? ' checked' : '') + '>إظهار لوحة المتصدرين للجميع في صفحة «مسابقات غرس»</label><h4>المراحل والمقرر</h4><p class="help">يظهر لكل طفل مقرر مرحلته. ابقِ كلمة المرحلة في الاسم (حروف، حركات، مدود، سكون) ليُعرف الطفل من جدول التحضير.</p><div data-l="stages">' + two('stages', 'المرحلة', 'المقرر') + '</div><button type="button" class="btn g" data-add="stages">＋ مرحلة</button>' +
        '<h4>بنود المسابقة</h4><p class="help">كل بند في سطر. لتمييز بداية البند بعنوان اكتب العنوان ثم علامة | ثم الشرح.</p>' + [0, 1, 2].map(function (i) { var s = (o.secs || [])[i] || { t: '', items: [] }; return '<div class="cps"><label class="f">عنوان القسم<input maxlength="80" value="' + esc(s.t) + '"></label><label class="f">البنود<textarea rows="' + Math.max(2, s.items.length + 1) + '" maxlength="2000">' + esc(s.items.join('\n')) + '</textarea></label></div>'; }).join('') +
        '<h4>الجوائز</h4><div data-l="prizes">' + two('prizes', 'الجائزة', 'لمن؟') + '</div><button type="button" class="btn g" data-add="prizes">＋ جائزة</button><div style="height:14px"></div>' + F('end', 'السطر الختامي', 'مثال: التكريم الختامي عند بداية الفصل الثاني', 160) +
        '<label class="ck"><input type="checkbox" data-open' + (o.open ? ' checked' : '') + '>التسجيل مفتوح</label><div class="row"><button type="submit" class="btn y">' + (c ? 'حفظ التعديلات' : 'إنشاء المسابقة') + '</button><button type="button" class="btn g" data-back>رجوع بدون حفظ</button></div></form>';
      var f = P.querySelector('form'), read = function () { [].forEach.call(f.querySelectorAll('[data-f]'), function (x) { o[x.dataset.f] = x.value.trim(); }); o.open = f.querySelector('[data-open]').checked; o.board = f.querySelector('[data-board]').checked; o.secs = [].map.call(f.querySelectorAll('.cps'), function (s) { return { t: s.querySelector('input').value.trim(), items: s.querySelector('textarea').value.split('\n').map(function (x) { return x.trim(); }).filter(Boolean) }; }).filter(function (s) { return s.t && s.items.length; }); ['stages', 'prizes'].forEach(function (k) { o[k] = [].map.call(f.querySelectorAll('.two[data-k=' + k + ']'), function (r) { var i = r.querySelectorAll('input'); return { name: i[0].value.trim(), part: i[1].value.trim() }; }); }); };
      f.onclick = function (e) { var x = e.target.closest('[data-x]'), a = e.target.closest('[data-add]'); if (x) x.parentNode.remove(); if (a) { var k = a.dataset.add; o[k] = [{ name: '', part: '' }]; f.querySelector('[data-l=' + k + ']').insertAdjacentHTML('beforeend', two(k, k === 'stages' ? 'المرحلة' : 'الجائزة', k === 'stages' ? 'المقرر' : 'لمن؟')); } };
      f.querySelector('[data-back]').onclick = function () { draw(); };
      f.onsubmit = function (e) {
        e.preventDefault(); read(); if (!o.title) { ctx.toast('اكتب اسم المسابقة', 1); return f.querySelector('[data-f=title]').focus(); } if (!o.from !== !o.to || o.from > o.to) { ctx.toast('راجع أول يوم وآخر يوم للتقييم', 1); return f.querySelector('[data-f=from]').focus(); }
        var b = f.querySelector('[type=submit]'), t = b.textContent; b.disabled = true; b.textContent = 'جارٍ الحفظ...';
        ctx.api('comp.save', { id: c ? c.id : '', comp: o }).then(function (r) { L = r.list; draw(); window.scrollTo({ top: 0 }); ctx.toast(c ? 'حُفظت التعديلات ✓' : 'أُنشئت المسابقة ✓ انسخ رابطها وأرسله'); }, function (x) { b.disabled = false; b.textContent = t; err(x); });
      };
      window.scrollTo({ top: 0 });
    }
    return load();
  }
  window.GharsCompAdmin = { mount: mount };
})();
