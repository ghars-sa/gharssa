/* سرعة الكنترول وبوابة المعلمين: تُعرض آخر بيانات محفوظة فورًا، ثم تُحدَّث من الخادم بصمت.
   - تُحفظ نتائج القراءة فقط، على جهاز المستخدم وباسمه، وتُمسح عند الخروج.
   - ما فيه أرقام جوالات يبقى في التبويب المفتوح فقط (sessionStorage) ولا يُحفظ على الجهاز.
   - أي عملية حفظ تُبطل ما يخصها، فلا تظهر بيانات قديمة بعد التعديل. */
(function () {
  'use strict';
  var DAY = 864e5, PRE = 'gf1:';
  function store(p) { try { return p ? sessionStorage : localStorage; } catch (e) { return null; } }
  function wipe(st, test) { try { for (var i = st.length - 1; i >= 0; i--) { var k = st.key(i); if (k && k.indexOf(PRE) === 0 && test(k, st)) st.removeItem(k); } } catch (e) { } }
  function create(o) {   // raw(a,d) · reads{اسم:1 عادي | 2 خاص بالتبويب | 3 ذاكرة فقط} · links{مجموعة:[مجموعات]} · uid() · onFresh(a,data)
    var mem = {}, fly = {}, epoch = {}, busy = 0, bar = null;
    var grp = function (a) { return a.split('.')[0]; }, id = function (a, d) { return PRE + (o.uid() || '-') + ':' + a + ':' + JSON.stringify(d || {}); };
    function get(a, k) {
      if (mem[k]) return mem[k]; if (o.reads[a] === 3) return null;
      try { var v = store(o.reads[a] === 2).getItem(k); if (!v) return null; var i = v.indexOf('|'), t = +v.slice(0, i); if (Date.now() - t > 7 * DAY) return null; return mem[k] = { t: t, s: v.slice(i + 1) }; } catch (e) { return null; }
    }
    function put(a, k, s) { mem[k] = { t: Date.now(), s: s }; if (o.reads[a] === 3 || s.length > 6e5) return; var st = store(o.reads[a] === 2); try { st.setItem(k, Date.now() + '|' + s); } catch (e) { wipe(st, function () { return true; }); } }
    function drop(g) {
      var L = [g].concat((o.links || {})[g] || []); L.forEach(function (x) { epoch[x] = (epoch[x] || 0) + 1; });
      var hit = function (k) { return L.indexOf(grp(k.slice(PRE.length).split(':')[1] || '')) >= 0; };
      Object.keys(mem).forEach(function (k) { if (hit(k)) delete mem[k]; }); wipe(store(0), hit); wipe(store(1), hit);
    }
    function show(n) { busy += n; if (!bar) { bar = document.createElement('div'); bar.className = 'gfbar'; var s = document.createElement('style'); s.textContent = '.gfbar{position:fixed;top:0;inset-inline:0;height:3px;z-index:99;pointer-events:none;opacity:0;transition:opacity .3s;overflow:hidden}.gfbar.on{opacity:1}.gfbar::after{content:"";position:absolute;inset-block:0;width:35%;border-radius:3px;background:linear-gradient(90deg,#0AA4AD,#FDB515);animation:gfb 1.1s ease-in-out infinite}@keyframes gfb{from{left:-35%}to{left:100%}}'; document.head.appendChild(s); document.body.appendChild(bar); } bar.classList.toggle('on', busy > 0); }
    function net(a, d, k) {
      if (fly[k]) return fly[k]; var g = grp(a), ep = epoch[g] || 0; show(1);
      return fly[k] = o.raw(a, d).then(function (r) { var s = JSON.stringify(r), c = get(a, k), ch = !c || c.s !== s; if ((epoch[g] || 0) === ep) put(a, k, s); return { s: s, ch: ch, ok: (epoch[g] || 0) === ep }; }).finally(function () { delete fly[k]; show(-1); });
    }
    function api(a, d) {
      if (!o.reads[a]) return o.raw(a, d).then(function (r) { if (!(o.soft || {})[a]) drop(grp(a)); return r; });
      var k = id(a, d), c = get(a, k);
      if (!c) return net(a, d, k).then(function (x) { return JSON.parse(x.s); });
      if (Date.now() - c.t > 5000) net(a, d, k).then(function (x) { if (x.ch && x.ok && o.onFresh) o.onFresh(a, JSON.parse(x.s)); }, function () { });
      return Promise.resolve(JSON.parse(c.s));
    }
    // تجهيز بقية التبويبات في الخلفية، واحدًا بعد الآخر، لتُفتح فورًا عند الضغط
    function warm(list) { var L = list.slice(); (function next() { var x = L.shift(); if (!x || document.hidden) return; var k = id(x[0], x[1]), c = get(x[0], k); if (c && Date.now() - c.t < 6e5) return next(); net(x[0], x[1], k).catch(function () { }).then(next); })(); }
    function clear() { mem = {}; wipe(store(0), function () { return true; }); wipe(store(1), function () { return true; }); }
    wipe(store(0), function (k, st) { return Date.now() - parseInt(st.getItem(k), 10) > 7 * DAY; });
    return { api: api, warm: warm, clear: clear, drop: drop, busy: function () { return busy; }, latest: function (a, d) { var k = id(a, d); return (fly[k] || Promise.resolve(null)).then(function (x) { return x ? JSON.parse(x.s) : null; }, function () { return null; }); }, put: function (a, d, r) { epoch[grp(a)] = (epoch[grp(a)] || 0) + 1; put(a, id(a, d), JSON.stringify(r)); } };
  }
  /* إعادة رسم الصفحة بالبيانات الجديدة فقط إن لم يبدأ المستخدم بالعمل فيها، وإلا يظهر زر صغير */
  function refresher(o) {   // box() عنصر الصفحة · draw() إعادة الرسم
    var touched = false, timer = 0, pill = null;
    ['pointerdown', 'input', 'keydown'].forEach(function (n) { document.addEventListener(n, function (e) { var b = o.box(); if (b && b.contains(e.target)) touched = true; }, true); });
    function hide() { if (pill) { pill.remove(); pill = null; } }
    return {
      reset: function () { touched = false; clearTimeout(timer); hide(); },
      fresh: function () { clearTimeout(timer); timer = setTimeout(function () { if (!touched) { var y = scrollY; Promise.resolve(o.draw()).then(function () { scrollTo(0, y); }); return; } if (pill || o.quiet) return;
        pill = document.createElement('button'); pill.type = 'button'; pill.textContent = '↻ وصلت بيانات أحدث، اضغط للتحديث'; pill.style.cssText = 'position:fixed;bottom:84px;left:50%;transform:translateX(-50%);z-index:45;border:0;border-radius:999px;background:#0AA4AD;color:#fff;font:700 14px var(--f);padding:10px 20px;box-shadow:0 12px 30px -8px rgba(40,51,112,.6);cursor:pointer';
        pill.onclick = function () { hide(); touched = false; o.draw(); }; document.body.appendChild(pill); }, 120); }
    };
  }
  window.GharsFast = { create: create, refresher: refresher };
})();
