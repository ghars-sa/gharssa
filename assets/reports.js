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
    '.rp-form .btn{border:0;font-family:inherit}' +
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
    '.rp-pages{max-width:820px;margin:0 auto}' +
    '.rp-thx{display:flex;align-items:center;justify-content:center;gap:16px;border:3px solid #0AA4AD;border-radius:26px 21px 28px 20px/21px 28px 20px 26px;background:#fff;padding:16px 20px;margin-bottom:22px;font-weight:700;font-size:21px}.rp-thx small{display:block;font-size:15.5px;font-weight:500;color:#4a5488}.rp-thx i{width:62px;height:62px;flex:none;border-radius:52% 48% 55% 45%/48% 54% 46% 52%;background:#DE4A52;display:grid;place-items:center}.rp-thx svg{width:40px;height:40px}' +
    '.rp-ci{position:relative;z-index:9;width:84px;height:84px;margin:-64px auto 0;border-radius:52% 48% 55% 45%/48% 54% 46% 52%;background:#FDB515;display:grid;place-items:center}.rp-ci svg{width:52px;height:52px}.rp-form.ct{margin-top:54px;border:3px solid #283370;border-radius:32px 26px 34px 25px/26px 34px 25px 32px;padding-bottom:0;overflow:visible}.rp-st{height:56px;margin:4px -10px 6px}' +
    '.rp-lock{display:flex;flex-wrap:wrap;gap:12px 16px;align-items:center;background:#fff;border:3px solid #FDB515;border-radius:24px 19px 26px 18px/19px 26px 18px 24px;padding:18px 20px;margin-bottom:28px}.rp-lock>b{width:54px;height:54px}.rp-lock>div{flex:1;min-width:180px}.rp-lock h2{margin:0;font-size:20px}.rp-lock p{margin:2px 0 0;color:#4a5488}.rp-lock .btn{font-size:17px}.rp-lock .btn,.rp-dl .btn{border:0;font-family:inherit}';
  D.head.appendChild(css);
  var ICON = {
    letters: '<svg viewBox="0 0 24 24"><path d="M4 19V6a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2"/><path d="M8 8h6M8 12h4"/></svg>',
    att: '<svg viewBox="0 0 24 24"><rect x="3.5" y="5" width="17" height="15.5" rx="3"/><path d="M3.5 10h17M8 3v4M16 3v4M8.5 15l2 2 4-4"/></svg>',
    hw: '<svg viewBox="0 0 24 24"><path d="M4 19V6a2 2 0 0 1 2-2h12v15H6a2 2 0 0 0-2 2"/><path d="m9 10 2 2 4-4"/></svg>',
    tq: '<svg viewBox="0 0 24 24"><path d="M4 20V4M4 20h16"/><path d="M7.5 15.5l3.5-4 3 2.5 5-6"/><path d="M15.5 8h3.5v3.5"/></svg>'
  };
  // صفحة «شهادة ابني» (cert.html) مستقلة عن التقارير، وزرها في الواجهة الرئيسية
  var CERT = D.body.dataset.page === 'cert', BK = CERT ? '→ الرئيسية' : '→ التقارير';
  function home() {
    if (CERT) { location.href = 'index.html'; return; }
    box.innerHTML = '<div class="rp-grid">' +
      '<a class="rp-card" href="' + esc(API) + '" target="_blank" rel="noopener"><span class="rp-ic" style="background:#FDB515">' + ICON.letters + '</span><b>تقرير إتقان الحروف</b><span>متابعة الحروف التي أتقنها ابنك مع معلمه.</span></a>' +
      '<button class="rp-card" type="button" id="rpAtt"><span class="rp-ic" style="background:#0AA4AD">' + ICON.att + '</span><b>تقرير الحضور والغياب</b><span>نسبة حضور ابنك وأيام غيابه وتأخره وحضوره عن بعد منذ التحاقه بالبرنامج.</span></button>' +
      '<button class="rp-card" type="button" id="rpHw"><span class="rp-ic" style="background:#DE4A52">' + ICON.hw + '</span><b>واجب اليوم</b><span>واجب ابنك اليوم الذي أنزله معلمه، بآخر ٥ أرقام من الجوال المسجّل.</span></button>' +
      '<button class="rp-card" type="button" id="rpTq"><span class="rp-ic" style="background:#283370">' + ICON.tq + '</span><b>تقرير قياس المستوى</b><span>مدى تمكّن ابنك من مهارات مستواه يومًا بيوم، وكيف نساعده معًا في المدرسة والبيت.</span></button></div>';
    D.getElementById('rpAtt').onclick = function () { mode = 'att'; form(); };
    D.getElementById('rpHw').onclick = function () { mode = 'hw'; form(); };
    D.getElementById('rpTq').onclick = function () { mode = 'tq'; form(); };
  }

  function showHw(r) {
    var hw = r.hw || null;   /* الخادم v62: hw.parent يعيد {ok:true,hw:<أحدث واجب أو null>,subjects} */
    if (!hw) {
      box.innerHTML = '<button class="rp-back" type="button">' + BK + '</button><div class="rp-form"><h2>واجب اليوم 📚</h2><p>لم يُنشر واجب ابنك بعد، عودوا لاحقًا يا أبطال 🌱</p></div>';
      box.querySelector('.rp-back').onclick = home; return;
    }
    var lib = new Promise(function (ok, no) {
      var sc = D.createElement('script'); sc.src = DIR + 'hw.js?v=29'; sc.onload = ok; sc.onerror = no; D.head.appendChild(sc); });
    lib.then(function () {
      box.innerHTML = '<button class="rp-back" type="button">' + BK + '</button>' +
        '<div class="rp-kid"><div class="rp-bar"><h2>واجب اليوم 📚</h2><div class="rp-dl"><button class="btn y" type="button" id="rpHwDl">⬇ تحميل صورة الواجب</button></div></div>' +
        GharsHw.cardHTML(hw, DIR + 'img/') + '</div>';
      box.querySelectorAll('.hwbook:not([data-done])').forEach(GharsHw.renderBookPages);
      box.querySelector('.rp-back').onclick = home;
      D.getElementById('rpHwDl').onclick = function () { GharsHw.download(hw, DIR + 'img/'); };
      window.scrollTo(0, box.getBoundingClientRect().top + window.scrollY - 90);
    }).catch(function () { form('تعذّر تحميل واجب اليوم الآن، حاول لاحقًا'); });
  }

  // رسومات الهوية أولًا، ثم الملف المطلوب
  function js(f, name) {
    var one = function (u, n) { return window[n] ? Promise.resolve() : new Promise(function (ok, no) { var s = D.createElement('script'); s.src = DIR + u; s.onload = ok; s.onerror = no; D.head.appendChild(s); }); };
    return one('ghars-id.js?v=2', 'GharsID').then(function () { return f && one(f, name); });
  }
  function survey(kids, r, back) {
    var go = function () {
      GharsSurvey.open(box, { kids: kids, back: back || home, backText: back ? '→ شهادات أبنائي' : BK,
        send: function (k, a) { return fetch(API, { method: 'POST', body: JSON.stringify({ a: 'cert.survey', code: lastCode, child: k.name, teacher: k.teacher, a1: a }) }).then(function (x) { return x.json(); }); },
        done: function (n) { showCert(n, true); } });
    };
    js('survey.js?v=4', 'GharsSurvey').then(go, function () { form('تعذّر فتح الاستبيان، تأكد من الإنترنت وحاول مرة أخرى'); });
  }
  function ID(n, c) { return window.GharsID ? GharsID.svg(n, c) : ''; }
  function ctHead() { return CERT ? '<div class="rp-ci" aria-hidden="true">' + ID('cert', '#283370') + '</div>' : ''; }
  function ctFoot() { return CERT && window.GharsID ? '<div class="rp-st" aria-hidden="true" style="background:' + esc(GharsID.uri(GharsID.stripSVG(440, 56))) + ' center/440px 56px repeat-x"></div>' : ''; }
  function showCert(r, sent) {
    var design = r.template && r.template.design;
    if (typeof design === 'string') { try { design = JSON.parse(design); } catch (e) { design = null; } }
    if (r.off) {
      box.innerHTML = '<button class="rp-back" type="button">' + BK + '</button><div class="rp-form ct">' + ctHead() + '<h2>شهادة ابني</h2><p>الشهادات غير متاحة حاليًا، وستظهر هنا فور إتاحتها بإذن الله.</p>' + ctFoot() + '</div>';
      box.querySelector('.rp-back').onclick = home; return;
    }
    // الاستبيان أولًا: الخادم لا يرسل الشهادة قبل تعبئته (assets/survey.js)
    var LK = (r.kids || []).filter(function (k) { return k.sv === false; });
    if (r.survey && LK.length === r.kids.length) return survey(LK, r);
    if (!design || !design.pages || !r.kids || !r.kids.length) {
      box.innerHTML = '<button class="rp-back" type="button">' + BK + '</button><div class="rp-form ct">' + ctHead() + '<h2>شهادة ابني</h2><p>لم تُعتمد شهادة بعد، عودوا لاحقًا يا أبطال.</p>' + ctFoot() + '</div>';
      box.querySelector('.rp-back').onclick = home; return;
    }
    var year = r.year || '', sem = r.semester || r.term || '', reason = r.reason || '';
    box.innerHTML = '<button class="rp-back" type="button">' + BK + '</button>' + (sent ? '<div class="rp-thx" role="status"><i>' + ID('flower', '#fff') + '</i><div>شكرًا لكم، وصلتنا إجاباتكم<small>الشهادة جاهزة، حمّلوها من الزر بالأسفل</small></div></div>' : '') + r.kids.map(function (k, i) {
      if (k.sv === false) return '<div class="rp-lock"><b>' + ID('pot', '#0AA4AD') + '</b><div><h2>شهادة ' + esc(k.name) + '</h2><p>بقي استبيان قصير لتُفتح</p></div><button class="btn y" type="button" data-open="' + i + '">افتح الشهادة</button></div>';
      return '<div class="rp-kid"><div class="rp-bar"><h2>شهادة ' + esc(k.name) + '</h2><div class="rp-dl"><button class="btn y" type="button" data-cert="' + i + '">⬇ تحميل الشهادة</button><small data-certmsg="' + i + '"></small></div></div><div data-certprev="' + i + '"><p style="text-align:center;color:#4a5488">جارٍ تجهيز الشهادة...</p></div></div>';
    }).join('');
    box.querySelector('.rp-back').onclick = home;
    [].forEach.call(box.querySelectorAll('[data-open]'), function (b) { b.onclick = function () { survey([r.kids[+b.dataset.open]], r, function () { showCert(r); }); }; });
    if (sent) window.scrollTo({ top: box.getBoundingClientRect().top + window.scrollY - 90, behavior: 'smooth' });
    var fab = window.fabric ? Promise.resolve() : new Promise(function (ok, no) { var sc = D.createElement('script'); sc.src = 'https://cdnjs.cloudflare.com/ajax/libs/fabric.js/5.3.0/fabric.min.js'; sc.onload = ok; sc.onerror = no; D.head.appendChild(sc); });
    fab = fab.then(function () { return window.GharsRich || new Promise(function (ok, no) { var sc = D.createElement('script'); sc.src = DIR + 'rich-text.js?v=3'; sc.onload = ok; sc.onerror = no; D.head.appendChild(sc); }); }).then(function () { return window.GharsRich.fonts(); });
    // المرحلة والدرجة من قياس المستوى لنفس الرقم
    var tqx = fetch(API, { method: 'POST', body: JSON.stringify({ a: 'rep.tq', code: lastCode }) }).then(function (x) { return x.json(); }).then(function (t) {
      var m = {}; ((t && t.ok && t.kids) || []).forEach(function (q) { var o = { level: q.level || '' }, ds = q.days || [];
        for (var j = ds.length - 1; j >= 0; j--) { if (!o.level && ds[j].lvl) o.level = ds[j].lvl; if (o.score == null && (String(ds[j].pre || '') || String(ds[j].post || ''))) { o.score = ds[j].pre; o.grade = ds[j].post; } }
        m[nmK(q.name)] = o; }); return m; }).catch(function () { return {}; });
    Promise.all([fab, tqx]).then(function (z) { var TX = z[1];
      r.kids.forEach(function (k, i) { if (k.sv === false) return;
        renderCert(design, Object.assign({}, k, TX[nmK(k.name)] || {}), year, sem, reason).then(function (urls) {
          var host = box.querySelector('[data-certprev="' + i + '"]');
          if (host) host.innerHTML = urls.map(function (u) { return '<img src="' + u + '" style="max-width:100%;border:2px solid #D9E2EE;border-radius:18px;margin-bottom:10px">'; }).join('');
          var b = box.querySelector('[data-cert="' + i + '"]');
          if (b) b.onclick = function () {
            urls.forEach(function (u, j) {
              var fn = (k.name + ' - ' + year + ' - ' + sem).replace(/[\\/:*?"<>|]/g, '-') + (urls.length > 1 ? '-' + (j + 1) : '') + '.png';
              var a = D.createElement('a'); a.href = u; a.download = fn; a.click();
              fetch(API, { method: 'POST', body: JSON.stringify({ a: 'cert.uploadParent', code: lastCode, child: k.name, year: year, semester: sem, filename: fn, data: u.split(',')[1] }) })
                .then(function (x) { return x.json(); }).then(function (rr) {
                  var m = box.querySelector('[data-certmsg="' + i + '"]');
                  if (m) m.textContent = rr.ok ? 'حُفظت نسخة في ملف البرنامج ✓' : '';
                }).catch(function () {});
            });
          };
        }).catch(function () { var h = box.querySelector('[data-certprev="' + i + '"]'); if (h) h.innerHTML = '<p class="rp-err">تعذّر تجهيز الشهادة، حدّث الصفحة وحاول مرة أخرى</p>'; });
      });
    });
  }
  function nmK(x) { return String(x || '').replace(/\s+/g, ' ').trim(); }
  function stageOf(l) { l = String(l || '').replace(/^أخرى:\s*/, '').trim(); if (!l || /^\d/.test(l)) return l ? 'المستوى ' + l : '';
    return l.split(' ').map(function (w) { if (!/^[\u0621-\u064A]{3,}$/.test(w) || /^(ال|وال)/.test(w)) return w; return w.charAt(0) === 'و' ? 'وال' + w.slice(1) : 'ال' + w; }).join(' '); }
  function gradeOf(sc, gr) { sc = String(sc == null ? '' : sc).trim(); gr = String(gr || '').trim(); var A = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
    return sc && gr ? A(sc) + '٪ بتقدير ' + gr : sc ? A(sc) + '٪' : gr ? 'تقدير ' + gr : ''; }
  function renderCert(design, k, year, sem, reason) {
    var lv = stageOf(k.level || k.stage || '');
    var vals = { 'مجموع الاختبار النهائي': String(k.exTotal || '').replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }), 'تقدير الاختبار النهائي': k.exGrade || '', 'الاسم': k.name, 'اسم الطفل': k.name, 'اسم الطالب': k.name, 'المعلم': k.teacher || '', 'المرحلة': lv, 'المستوى': lv, 'التقدير': String(k.grade || '').trim(), 'السنة': year, 'الفصل': sem, 'الفصل الدراسي': sem, 'السبب': reason, 'العنوان': reason, 'اسم المعلم': k.teacher || '', 'الدرجة': gradeOf(k.score, k.grade), 'الفترة': '', 'رقم التقرير': '', 'التاريخ': new Date().toLocaleDateString('ar-SA') };
    Object.assign(vals, window.GharsRich.term(year, sem));
    var urls = [], chain = Promise.resolve();
    design.pages.forEach(function (snap) {
      chain = chain.then(function () {
        var d = typeof snap === 'string' ? JSON.parse(snap) : snap;
        var json = JSON.parse(JSON.stringify(d.json));
        (function walk(o) { if (!o || typeof o !== 'object') return;
          if (typeof o.text === 'string') { window.GharsRich.fill(o, vals); var t = o.text;
            var nm = String(o._name || ''); if (nm === 'اسم الطالب' || nm === 'اسم الطفل' || nm === 'الاسم') t = k.name;
            window.GharsRich.retext(o, t); }
          (o.objects || []).forEach(walk); })(json);
        var c = D.createElement('canvas'); c.width = d.w; c.height = d.h;
        var fc = new fabric.StaticCanvas(c, { width: d.w, height: d.h });
        return new Promise(function (res) { fc.loadFromJSON(json, function () { fc.renderAll(); urls.push(c.toDataURL('image/png')); fc.dispose(); res(); }); });
      });
    });
    return chain.then(function () { return urls; });
  }
  var lastCode = '', mode = 'att';
  function load(v, btn) {
    lastCode = v; if (!btn && window.GharsLoad) GharsLoad.cover(box.querySelector('.rp-form'), mode === 'hw' ? 'جارٍ فتح واجب اليوم...' : mode === 'cert' ? 'جارٍ تجهيز الشهادة...' : 'جارٍ تجهيز التقرير...');
    return fetch(API, { method: 'POST', body: JSON.stringify({ a: mode === 'tq' ? 'rep.tq' : mode === 'hw' ? 'hw.parent' : mode === 'cert' ? 'cert.parent' : 'rep.att', code: v }) }).then(function (r) { return r.json(); }).then(function (r) {
      if (r.ok) return mode === 'tq' ? showTq(r) : mode === 'hw' ? showHw(r) : mode === 'cert' ? showCert(r) : show(r);
      var ec = String(r.error || '').replace(/[^A-Za-z0-9_.-]/g, '').slice(0, 40);
      form(r.error === 'locked' ? 'محاولات كثيرة غير صحيحة، حاول بعد ربع ساعة' : r.error === 'nomatch' ? 'الرقم غير مطابق لأي طالب مسجّل، تأكد من الرقم' : r.error === 'badcode' ? 'اكتب آخر ٥ أرقام من الجوال المسجّل بالضبط' : 'تعذّر عرض ' + (mode === 'hw' ? 'واجب اليوم' : mode === 'cert' ? 'الشهادة' : 'التقرير') + ' الآن من الخادم، حاول لاحقًا' + (ec ? ' (رمز الخطأ: ' + ec + ')' : ''));
    }).catch(function () { if (btn) { btn.disabled = false; btn.textContent = 'تعذّر التحديث، حاول مرة أخرى'; } else form('تعذّر الاتصال، تأكد من الإنترنت وحاول مرة أخرى'); });
  }
  function form(err) {
    box.innerHTML = '<button class="rp-back" type="button">' + BK + '</button><form class="rp-form' + (CERT ? ' ct' : '') + '" autocomplete="off">' + ctHead() + '<h2>' + (mode === 'tq' ? 'تقرير قياس المستوى' : mode === 'hw' ? 'واجب اليوم 📚' : mode === 'cert' ? 'اعرض شهادة ابنك' : 'تقرير الحضور والغياب') + '</h2>' +
      '<p>اكتب <b>آخر ٥ أرقام</b> من رقم الجوال المسجّل لابنك في برنامج غرس.</p>' +
      '<input class="rp-code" inputmode="numeric" maxlength="5" placeholder="•••••" aria-label="آخر ٥ أرقام من الجوال">' +
      '<button class="btn y" type="submit" style="justify-content:center">' + (mode === 'hw' ? 'عرض الواجب' : mode === 'cert' ? 'عرض الشهادة' : 'عرض التقرير') + '</button><div class="rp-err" role="alert">' + (typeof err === 'string' ? esc(err) : '') + '</div>' +
      '<p style="font-size:14px">مثال: إذا كان الرقم 0551234567 فاكتب 34567</p>' + ctFoot() + '</form>';
    box.querySelector('.rp-back').onclick = home;
    var f = box.querySelector('form'), inp = f.querySelector('input'); inp.focus({ preventScroll: true });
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
    box.innerHTML = '<div class="rp-top"><button class="rp-back" type="button">' + BK + '</button><div class="rp-ref"><small>آخر تحديث: ' + tm + '</small><button class="btn y" type="button" id="rpRef">↻ تحديث التقرير</button></div></div>' + r.kids.map(function (k, i) {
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
  function tqLib() { return window.TqRep ? Promise.resolve() : new Promise(function (ok, no) { var s = D.createElement('script'); s.src = DIR + 'tq-report.js?v=id2'; s.onload = ok; s.onerror = no; D.head.appendChild(s); }); }
  function showTq(r) {
    if (!r.kids.length) {
      box.innerHTML = '<button class="rp-back" type="button">' + BK + '</button><div class="rp-form"><h2>تقرير قياس المستوى</h2><p>لم يُقيَّم ابنكم في قياس المستوى بعد 🌱<br>سيظهر التقرير هنا بعد أول تقييم من المعلم بإذن الله.</p></div>';
      box.querySelector('.rp-back').onclick = home; return;
    }
    var t = new Date(), tm = AR(t.getHours() % 12 || 12) + ':' + AR(String(t.getMinutes()).padStart(2, '0')) + (t.getHours() < 12 ? ' ص' : ' م');
    box.innerHTML = '<div class="rp-top"><button class="rp-back" type="button">' + BK + '</button><div class="rp-ref"><small>آخر تحديث: ' + tm + '</small><button class="btn y" type="button" id="rpRef">↻ تحديث التقرير</button></div></div>' + r.kids.map(function (k, i) {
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
  if (CERT) { mode = 'cert'; js().then(form, form); } else home();
})();
