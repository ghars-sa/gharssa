/* صفحة «التقارير» لأولياء الأمور: تقرير إتقان الحروف + تقرير الحضور والغياب + تقرير متابعة التقوية (آخر ٥ أرقام من الجوال) */
(function () {
  var ME = document.currentScript && document.currentScript.src, DIR = ME ? new URL('.', ME).href : 'assets/';
  var D = document, box = D.getElementById('repPage'); if (!box || !window.GharsRep) return;
  var API = window.GHARS_API || '', AR = GharsRep.AR, R = GharsRep;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var DAYS = ['الأحد', 'الاثنين', 'الثلاثاء', 'الأربعاء', 'الخميس', 'الجمعة', 'السبت'];
  R.css();
  var css = D.createElement('style');
  css.textContent =
    '.rp-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:18px}' +
    '.rp-card{all:unset;box-sizing:border-box;cursor:pointer;display:flex;flex-direction:column;align-items:flex-start;gap:10px;padding:24px;border-radius:26px;background:#FFFFFF;border:2px solid #D9E2EE;color:#283370;transition:transform .2s,border-color .2s,box-shadow .2s}' +
    '.rp-card:hover{transform:translateY(-3px);border-color:#0AA4AD;box-shadow:0 14px 30px -18px rgba(40,51,112,.5)}.rp-card:focus-visible{outline:3px solid #FDB515;outline-offset:3px}' +
    '.rp-ic{width:64px;height:64px;border-radius:20px;display:grid;place-items:center}.rp-ic svg{width:34px;height:34px;fill:none;stroke:#FFFFFF;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}' +
    '.rp-card b{font-size:22px}.rp-card span{font-size:16px;line-height:1.7;color:#4a5488}' +
    '.rp-form{max-width:460px;margin:0 auto;background:#FFFFFF;border-radius:26px;padding:26px;text-align:center;display:grid;gap:12px;border:2px solid #D9E2EE}' +
    '.rp-form h2{margin:0;font-size:24px}.rp-form p{margin:0;color:#4a5488;line-height:1.8}' +
    '.rp-code{font:inherit;font-size:30px;letter-spacing:10px;text-align:center;direction:ltr;border:2px solid #D9E2EE;border-radius:16px;padding:10px;width:100%;box-sizing:border-box;color:#283370}' +
    '.rp-code:focus{outline:none;border-color:#0AA4AD}.rp-err{color:#DE4A52;font-weight:700;min-height:1.5em}' +
    '.rp-back{all:unset;cursor:pointer;color:#0AA4AD;font-weight:700;margin-bottom:14px;display:inline-block}' +
    '.rp-top{display:flex;flex-wrap:wrap;gap:12px;align-items:center;justify-content:space-between;margin-bottom:18px}.rp-top .rp-back{margin:0}.rp-ref{display:flex;align-items:center;gap:10px;flex-wrap:wrap}.rp-ref small{color:#4a5488}' +
    '.rp-top .btn,.rp-dl .btn{font-size:15px;padding:8px 18px;box-shadow:0 4px 0 rgba(0,0,0,.12)}' +
    '.rp-kid{margin-bottom:28px}.rp-bar{display:flex;flex-wrap:wrap;gap:10px;align-items:center;justify-content:space-between;margin-bottom:12px}' +
    '.rp-bar h2{margin:0;font-size:22px}.rp-dl{display:flex;flex-direction:column;align-items:flex-end;gap:4px}.rp-dl small{color:#4a5488}' +
    '.rp-dl .btn[disabled]{opacity:.5;cursor:not-allowed;animation:none}' +
    '.rp-view{overflow:hidden;border-radius:18px;box-shadow:0 14px 40px -24px rgba(40,51,112,.6);background:#FFFFFF}' +
    '.rp-view>.grp{transform-origin:top right}' +
    '.rp-pages{max-width:820px;margin:0 auto}';
  D.head.appendChild(css);
  var ICON = {
    letters: '<svg viewBox="0 0 24 24"><path d="M4 19V6a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2"/><path d="M8 8h6M8 12h4"/></svg>',
    att: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M8.5 15l2 2 4-4"/></svg>',
    hw: '<svg viewBox="0 0 24 24"><path d="M4 19V6a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2"/><path d="m9 10 2 2 4-4"/></svg>',
    tq: '<svg viewBox="0 0 24 24"><path d="M4 20V4M4 20h16"/><path d="M7.5 15.5l3.5-4 3 2.5 5-6"/><path d="M15.5 8h3.5v3.5"/></svg>'
  };
  function home() {
    box.innerHTML = '<div class="rp-grid">' +
      '<a class="rp-card" href="' + esc(API) + '" target="_blank" rel="noopener"><span class="rp-ic" style="background:#FDB515">' + ICON.letters + '</span><b>تقرير إتقان الحروف</b><span>متابعة الحروف التي أتقنها ابنك مع معلمه.</span></a>' +
      '<button class="rp-card" type="button" id="rpAtt"><span class="rp-ic" style="background:#0AA4AD">' + ICON.att + '</span><b>تقرير الحضور والغياب</b><span>نسبة حضور ابنك وأيام غيابه وتأخره وحضوره عن بعد منذ التحاقه بالبرنامج.</span></button>' +
      '<button class="rp-card" type="button" id="rpHw"><span class="rp-ic" style="background:#DE4A52">' + ICON.hw + '</span><b>واجب اليوم</b><span>واجبات أبطالنا اليوم في القرآن ونور البيان والحساب وتحفة الأطفال.</span></button>' +
      '<button class="rp-card" type="button" id="rpTq"><span class="rp-ic" style="background:#283370">' + ICON.tq + '</span><b>تقرير قياس المستوى</b><span>مدى تمكّن ابنك من مهارات مستواه يومًا بيوم، وكيف نساعده معًا في المدرسة والبيت.</span></button></div>';
    D.getElementById('rpAtt').onclick = function () { mode = 'att'; form(); };
    D.getElementById('rpHw').onclick = function () { showHw(); };
    D.getElementById('rpTq').onclick = function () { mode = 'tq'; form(); };
  }

  function showHw() {
    box.innerHTML = '<button class="rp-back" type="button">→ التقارير</button><p style="text-align:center">جارٍ تحميل واجب اليوم...</p>';
    box.querySelector('.rp-back').onclick = home;
    var lib = window.GharsHw ? Promise.resolve() : new Promise(function (ok, no) {
      var sc = D.createElement('script'); sc.src = DIR + 'hw.js?v=1'; sc.onload = ok; sc.onerror = no; D.head.appendChild(sc); });
    Promise.all([lib, fetch(API, { method: 'POST', body: JSON.stringify({ a: 'hw.public' }) }).then(function (r) { return r.json(); })])
      .then(function (rs) {
        var items = (rs[1] && rs[1].items) || [];
        var stages = GharsHw.STAGES.map(function (s) { return s[0]; });
        var latest = {};
        items.forEach(function (it) { if (!latest[it.stage] || it.date > latest[it.stage].date) latest[it.stage] = it; });
        var avail = stages.filter(function (st) { return latest[st]; });
        if (!avail.length) { box.innerHTML = '<button class="rp-back" type="button">→ التقارير</button><div class="rp-form"><h2>واجب اليوم 📚</h2><p>لم يُنشر واجب اليوم بعد، عودوا لاحقًا يا أبطال 🌱</p></div>'; box.querySelector('.rp-back').onclick = home; return; }
        box.innerHTML = '<button class="rp-back" type="button">→ التقارير</button>' +
          '<div style="text-align:center;margin-bottom:16px"><label style="font-weight:700">المرحلة <select id="rpHwStage" style="font:inherit;border:2px solid #D9E2EE;border-radius:12px;padding:8px 12px">' +
          avail.map(function (st) { return '<option>' + esc(st) + '</option>'; }).join('') + '</select></label></div><div id="rpHwCard"></div>' +
          '<div style="text-align:center;margin-top:16px"><button class="btn y" type="button" id="rpHwDl">⬇ تحميل صورة الواجب</button></div>';
        box.querySelector('.rp-back').onclick = home;
        var sel = D.getElementById('rpHwStage');
        var draw = function () { D.getElementById('rpHwCard').innerHTML = GharsHw.cardHTML(latest[sel.value], DIR + 'img/'); };
        sel.onchange = draw; draw();
        D.getElementById('rpHwDl').onclick = function () { GharsHw.download(latest[sel.value], DIR + 'img/'); };
      }).catch(function () {
        box.innerHTML = '<button class="rp-back" type="button">→ التقارير</button><div class="rp-form"><h2>واجب اليوم 📚</h2><p>تعذّر تحميل واجب اليوم الآن، حاولوا لاحقًا.</p></div>';
        box.querySelector('.rp-back').onclick = home;
      });
  }
  var lastCode = '', mode = 'att';
  function load(v, btn) {
    lastCode = v;
    return fetch(API, { method: 'POST', body: JSON.stringify({ a: mode === 'tq' ? 'rep.tq' : 'rep.att', code: v }) }).then(function (r) { return r.json(); }).then(function (r) {
      if (r.ok) return mode === 'tq' ? showTq(r) : show(r);
      form(r.error === 'locked' ? 'محاولات كثيرة غير صحيحة، حاول بعد ربع ساعة' : r.error === 'nomatch' ? 'الرقم غير مطابق لأي طالب مسجّل، تأكد من الرقم' : 'تعذّر عرض التقرير الآن، حاول لاحقًا');
    }).catch(function () { if (btn) { btn.disabled = false; btn.textContent = 'تعذّر التحديث، حاول مرة أخرى'; } else form('تعذّر الاتصال، تأكد من الإنترنت وحاول مرة أخرى'); });
  }
  function form(err) {
    box.innerHTML = '<button class="rp-back" type="button">→ التقارير</button><form class="rp-form" autocomplete="off"><h2>' + (mode === 'tq' ? 'تقرير قياس المستوى' : 'تقرير الحضور والغياب') + '</h2>' +
      '<p>اكتب <b>آخر ٥ أرقام</b> من رقم الجوال المسجّل لابنك في برنامج غرس.</p>' +
      '<input class="rp-code" inputmode="numeric" maxlength="5" placeholder="•••••" aria-label="آخر ٥ أرقام من الجوال">' +
      '<button class="btn y" type="submit" style="justify-content:center">عرض التقرير</button><div class="rp-err" role="alert">' + (typeof err === 'string' ? esc(err) : '') + '</div>' +
      '<p style="font-size:14px">مثال: إذا كان الرقم 0551234567 فاكتب 34567</p></form>';
    box.querySelector('.rp-back').onclick = home;
    var f = box.querySelector('form'), inp = f.querySelector('input'); inp.focus();
    f.onsubmit = function (e) {
      e.preventDefault();
      var v = inp.value.replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace(/\D/g, '');
      if (v.length !== 5) { f.querySelector('.rp-err').textContent = 'اكتب ٥ أرقام بالضبط'; return; }
      var b = f.querySelector('button[type=submit]'); b.disabled = true; b.textContent = 'جارٍ التحقق...';
      load(v);
    };
  }
  function fit() {
    [].forEach.call(box.querySelectorAll('.rp-view'), function (v) {
      var g = v.firstChild, s = Math.min(1, v.clientWidth / 794);
      g.style.transform = 'scale(' + s + ')'; v.style.height = (g.offsetHeight * s) + 'px';
    });
  }
  function show(r) {
    r.canDownload = true;   // التحميل متاح دائماً
    var days = (r.cfg.downloadDays || []).map(function (d) { return DAYS[d]; }).join(' و ');
    var t = new Date(), tm = AR(t.getHours() % 12 || 12) + ':' + AR(String(t.getMinutes()).padStart(2, '0')) + (t.getHours() < 12 ? ' ص' : ' م');
    box.innerHTML = '<div class="rp-top"><button class="rp-back" type="button">→ التقارير</button><div class="rp-ref"><small>آخر تحديث: ' + tm + '</small><button class="btn y" type="button" id="rpRef">↻ تحديث التقرير</button></div></div>' + r.kids.map(function (k, i) {
      return '<div class="rp-kid"><div class="rp-bar"><h2>' + esc(k.name) + '</h2><div class="rp-dl"><button class="btn y" type="button" data-i="' + i + '" ' + (r.canDownload ? '' : 'disabled') + '>تحميل التقرير PDF</button>' +
        (r.canDownload ? '' : '<small>يُتاح التحميل أيام: ' + esc(days) + '</small>') + '</div></div><div class="rp-view">' + R.kidHTML(k, r.cfg) + '</div></div>';
    }).join('');
    box.querySelector('.rp-back').onclick = home;
    var rb = D.getElementById('rpRef'); rb.onclick = function () { rb.disabled = true; rb.textContent = 'جارٍ التحديث...'; load(lastCode, rb); };
    [].forEach.call(box.querySelectorAll('.rp-dl .btn'), function (b) {
      b.onclick = function () {
        var k = r.kids[+b.dataset.i], t = b.textContent; b.disabled = true; b.textContent = 'جارٍ التجهيز...';
        R.kidPdf(k, r.cfg, 'ghars-attendance-report-' + (+b.dataset.i + 1)).then(function () { b.disabled = false; b.textContent = t; }, function () { b.disabled = false; b.textContent = 'تعذّر التحميل، حاول مرة أخرى'; });
      };
    });
    fit(); setTimeout(fit, 400); window.scrollTo(0, box.getBoundingClientRect().top + window.scrollY - 90);
  }
  /* ===== تقرير قياس المستوى ===== */
  function tqLib() { return window.TqRep ? Promise.resolve() : new Promise(function (ok, no) { var s = D.createElement('script'); s.src = DIR + 'tq-report.js?v=2'; s.onload = ok; s.onerror = no; D.head.appendChild(s); }); }
  function showTq(r) {
    if (!r.kids.length) {
      box.innerHTML = '<button class="rp-back" type="button">→ التقارير</button><div class="rp-form"><h2>تقرير قياس المستوى</h2><p>لم يُقيَّم ابنكم في قياس المستوى بعد 🌱<br>سيظهر التقرير هنا بعد أول تقييم من المعلم بإذن الله.</p></div>';
      box.querySelector('.rp-back').onclick = home; return;
    }
    var t = new Date(), tm = AR(t.getHours() % 12 || 12) + ':' + AR(String(t.getMinutes()).padStart(2, '0')) + (t.getHours() < 12 ? ' ص' : ' م');
    box.innerHTML = '<div class="rp-top"><button class="rp-back" type="button">→ التقارير</button><div class="rp-ref"><small>آخر تحديث: ' + tm + '</small><button class="btn y" type="button" id="rpRef">↻ تحديث التقرير</button></div></div>' + r.kids.map(function (k, i) {
      return '<div class="rp-kid"><div class="rp-bar"><h2>' + esc(k.name) + '</h2><div class="rp-dl"><button class="btn y" type="button" data-i="' + i + '" disabled>تحميل التقرير PDF</button></div></div><div class="rp-pages" data-p="' + i + '"><p style="text-align:center;color:#4a5488">جارٍ تجهيز التقرير...</p></div></div>';
    }).join('');
    box.querySelector('.rp-back').onclick = home;
    var rb = D.getElementById('rpRef'); rb.onclick = function () { rb.disabled = true; rb.textContent = 'جارٍ التحديث...'; load(lastCode, rb); };
    window.scrollTo(0, box.getBoundingClientRect().top + window.scrollY - 90);
    tqLib().then(function () {
      r.kids.forEach(function (k, i) {
        TqRep.parent(k).then(function (pages) {
          var host = box.querySelector('[data-p="' + i + '"]'), b = box.querySelector('.rp-dl .btn[data-i="' + i + '"]'); if (!host) return;
          TqRep.preview(host, pages); b.disabled = false;
          b.onclick = function () { var tx = b.textContent; b.disabled = true; b.textContent = 'جارٍ التجهيز...'; TqRep.save(pages, 'ghars-tqwia-report-' + (i + 1)).then(function () { b.disabled = false; b.textContent = tx; }); };
        });
      });
    }, function () { [].forEach.call(box.querySelectorAll('.rp-pages'), function (h) { h.innerHTML = '<p class="rp-err">تعذّر تحميل التقرير، حدّث الصفحة وحاول مرة أخرى</p>'; }); });
  }
  addEventListener('resize', fit);
  home();
})();
