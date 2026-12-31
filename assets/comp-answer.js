/* إجابات أسئلة اليوم: البطل يدخل بآخر 5 أرقام، ويسجّل أو يرفع إجابة كل سؤال صوتًا أو فيديو. تُحفظ في مجلد المسابقة في الدرايف */
(function () {
  'use strict';
  var D = document, B, O, code = '', K = null, I = null, kid = 0, day = '', S = {}, up = 0;   // S: حالة كل سؤال
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var RM = window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches;
  var STAR = 'M12 2.600l2.900 5.900 6.500.9-4.700 4.600 1.100 6.500-5.800-3.100-5.800 3.100 1.100-6.500L2.600 9.400l6.500-.9z';
  var ic = function (d) { return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="' + d + '"/></svg>'; };
  var MIC = 'M12 3a3 3 0 0 1 3 3v5a3 3 0 0 1-6 0V6a3 3 0 0 1 3-3zM6 11a6 6 0 0 0 12 0M12 17v4M9 21h6', UPL = 'M12 16V4M7 9l5-5 5 5M4 16v4h16v-4', OK = 'M5 12.500l4.500 4.500L19 7.500', SEND = 'M20 4L3.500 10.500l6 3 3 6zM20 4L9.500 13.500';
  var wd = function (iso, y) { try { return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-arab', { timeZone: 'UTC', weekday: 'long', day: 'numeric', month: 'long' }).format(new Date(iso + 'T09:00:00Z')).replace('،', ''); } catch (e) { return AR(iso); } };
  var MSG = { badcode: 'اكتب ٥ أرقام بالضبط', nomatch: 'لم نجد هذا الرقم. اكتب آخر ٥ أرقام من الجوال المسجّل في غراس', noreg: 'هذا الاسم غير مسجّل في المسابقة', over: 'انتهت المسابقة، بارك الله في أبطالنا', tries: 'وصلت إجاباتك كلها لهذا السؤال', type: 'اختر مقطعًا صوتيًا أو مقطع فيديو', size: 'المقطع كبير جدًا. اختر مقطعًا أقصر', compday: 'هذه القصة لم تُفتح بعد', locked: 'محاولات كثيرة، حاول بعد قليل' };
  var css = D.createElement('style');
  css.textContent = [
    '.aq{--a:#EB6A6F;--b:#B02F3F;position:relative;isolation:isolate;overflow:hidden;color:#fff;background:linear-gradient(200deg,var(--a),var(--b));border-radius:36px 30px 38px 32px/32px 38px 30px 36px;padding:26px 24px 28px;margin:0 0 26px;text-align:center;box-shadow:0 24px 40px -26px var(--b);scroll-margin-top:90px}.aq:before{content:"";position:absolute;inset:0;z-index:-1;background:radial-gradient(circle at 12% 18%,rgba(255,255,255,.16) 0 34px,transparent 35px),radial-gradient(circle at 90% 82%,rgba(255,255,255,.12) 0 58px,transparent 59px)}',
    '.aq h3{margin:0;font-size:clamp(27px,5vw,36px);line-height:1.45;font-weight:700;outline:none;text-wrap:balance}.aq p{margin:4px auto 0;font-size:18.500px;line-height:1.7;max-width:520px}.aq .y{color:#FFE59A;font-weight:700}',
    '#cpBoard .aq button{font:inherit}#cpBoard .aq .gb{all:unset;box-sizing:border-box;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:10px;min-height:56px;padding:9px 24px 12px;border-radius:99px;background:#262B66;color:#fff;font-weight:700;font-size:20px;line-height:1.4;text-align:center;transition:background .2s,transform .15s}#cpBoard .aq .gb:active{transform:scale(.97)}#cpBoard .aq .gb.w{background:#FFC73A;color:#262B66}#cpBoard .aq .gb.o{background:#fff;color:#262B66;box-shadow:inset 0 0 0 2.500px #C6D3E6}#cpBoard .aq .gb[disabled]{opacity:.65;cursor:wait}#cpBoard .aq .gb svg{flex:none;width:26px;height:26px}#cpBoard .aq button:focus-visible,.aq label.gb:focus-within{outline:4px solid #FFC73A!important;outline-offset:3px}',
    '.aq .ce{position:relative;display:grid;grid-template-columns:repeat(5,minmax(0,60px));justify-content:center;gap:9px;direction:ltr;margin:18px auto 0}.aq .ce i{font-style:normal;display:grid;place-items:center;height:68px;border-radius:18px 16px 19px 15px/16px 19px 15px 18px;background:rgba(255,255,255,.94);border:3px solid transparent;color:#262B66;font-weight:700;font-size:33px;line-height:1;transition:transform .2s,background .2s}.aq .ce i.f{background:#FFF1C4;border-color:#FFC73A;transform:translateY(-3px)}.aq .ce:focus-within i.c{border-color:#262B66}.aq .ce input{position:absolute;inset:0;width:100%;height:100%;opacity:0;border:0;padding:0;font-size:32px;cursor:text}#cpBoard .aq form .gb{width:min(330px,100%);margin:18px auto 0}.aq .er{margin-top:12px;font-weight:700;font-size:18px;line-height:1.6;background:#fff;color:#A32A3B;border-radius:16px;padding:8px 16px 10px;display:table;margin-inline:auto}.aq .er:empty{display:none}',
    '.aq .ks{display:flex;flex-wrap:wrap;gap:10px;justify-content:center;margin-top:16px}#cpBoard .aq .ks .gb{min-width:min(260px,100%)}',
    '.aq .cd1{background:#fff;color:#262B66;border-radius:28px 24px 30px 25px/25px 30px 24px 28px;padding:20px 20px 22px;margin-top:16px;text-align:center}.aq .cd1 .q{display:grid;grid-template-columns:auto minmax(0,1fr);gap:14px;align-items:center;text-align:start}.aq .cd1 .nb{width:52px;height:52px;border-radius:50%;background:#262B66;color:#FFC73A;display:grid;place-items:center;font-weight:700;font-size:26px;line-height:1}.aq .cd1.ok .nb{background:#1F9EA9;color:#fff}.aq .cd1 .nb svg{width:30px;height:30px}.aq .cd1 b.t{font-size:22px;line-height:1.6;text-wrap:pretty}.aq .ac{display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-top:16px}.aq .ac.one{grid-template-columns:1fr}#cpBoard .aq label.gb{position:relative;overflow:hidden}.aq label.gb input{position:absolute;inset:0;opacity:0;font-size:0;cursor:pointer;width:100%;height:100%}',
    '.aq .sn{display:flex;align-items:center;justify-content:center;gap:10px;margin-top:14px;color:#12757E;font-weight:700;font-size:20px;line-height:1.5}#cpBoard .aq .lk{all:unset;cursor:pointer;margin-top:8px;padding:8px 14px;color:#12757E;font-weight:700;font-size:17px;text-decoration:underline;text-underline-offset:6px;border-radius:10px}#cpBoard .aq .lk.w{color:#fff}',
    '.aq .rcd{margin-top:16px}.aq .rcd .m{width:96px;height:96px;margin:0 auto;border-radius:50%;background:#D63F4A;color:#fff;display:grid;place-items:center;box-shadow:0 0 0 calc(var(--v,0)*26px) rgba(214,63,74,.24);transition:box-shadow .1s}.aq .rcd .m svg{width:50px;height:50px}.aq .rcd .tm{font-weight:700;font-size:28px;line-height:1.5;margin:8px 0 10px;font-variant-numeric:tabular-nums}',
    '.aq audio,.aq video{display:block;width:100%;margin-top:14px;border-radius:16px}.aq video{max-height:340px;background:#10122C}.aq .fn{margin-top:12px;font-size:16px;color:#4A4F82;overflow-wrap:anywhere}',
    '.aq .pg{margin-top:18px}.aq .pg div{height:20px;border-radius:99px;background:#E4E9F3;overflow:hidden}.aq .pg i{display:block;height:100%;width:0;border-radius:99px;background:linear-gradient(270deg,#1F9EA9,#25B0B9);transition:width .5s}.aq .pg span{display:block;margin-top:8px;font-weight:700;font-size:18px;line-height:1.6}',
    '.aq .ms{margin-top:20px}.aq .ms b{display:block;font-size:19px}.aq .ms div{display:flex;flex-wrap:wrap;gap:8px;justify-content:center;margin-top:8px}#cpBoard .aq .ms button{all:unset;box-sizing:border-box;cursor:pointer;border-radius:99px;background:rgba(255,255,255,.18);box-shadow:inset 0 0 0 2px rgba(255,255,255,.65);padding:7px 18px 9px;font-weight:700;font-size:17px;line-height:1.5}#cpBoard .aq .ms button[aria-pressed=true]{background:#fff;color:#B02F3F}',
    '.aqs{position:fixed;z-index:60;pointer-events:none;width:26px;height:26px;margin:-13px;animation:aqs 1.100s ease-out forwards}@keyframes aqs{to{transform:translate(var(--x),var(--y)) rotate(var(--r)) scale(.4);opacity:0}}',
    '@media(max-width:560px){.aq{padding:22px 14px 24px;border-radius:30px 26px 32px 28px}.aq .ce{gap:7px}.aq .ce i{height:64px}.aq .cd1{padding:18px 14px 20px}.aq .ac{grid-template-columns:1fr}.aq .cd1 b.t{font-size:21px}#cpBoard .aq .gb{font-size:20px;min-height:58px}}@media(prefers-reduced-motion:reduce){.aq *{transition:none!important;animation:none!important}}'
  ].join('');
  D.head.appendChild(css);

  function call(d) { return fetch(O.api, { method: 'POST', body: JSON.stringify(Object.assign({ a: 'comp.find', id: O.id }, d)) }).then(function (r) { return r.json(); }); }
  function err(e, el) { el.textContent = MSG[e] || 'تعذّر الاتصال، تأكد من الإنترنت وحاول مرة أخرى'; }
  function party(el) {
    if (RM || !el) return; var r = el.getBoundingClientRect(), C = ['#FFC73A', '#fff', '#1F9EA9', '#D63F4A'];
    for (var i = 0; i < 22; i++) { var s = D.createElement('div'), a = Math.PI * 2 * i / 22, d = 80 + i % 4 * 36; s.className = 'aqs'; s.style.cssText = 'left:' + (r.left + r.width / 2) + 'px;top:' + (r.top + r.height / 2) + 'px;--x:' + Math.round(Math.cos(a) * d) + 'px;--y:' + Math.round(Math.sin(a) * d) + 'px;--r:' + (i * 50 - 300) + 'deg'; s.innerHTML = '<svg viewBox="0 0 24 24"><path fill="' + C[i % 4] + '" d="' + STAR + '"/></svg>'; D.body.appendChild(s); setTimeout(function (z) { z.remove(); }, 1150, s); }
  }
  function focus() { var h = B.querySelector('h3'); if (h) { h.tabIndex = -1; h.focus({ preventScroll: true }); } var t = B.getBoundingClientRect().top; if (t < 60 || t > innerHeight * .35) B.scrollIntoView({ behavior: RM ? 'auto' : 'smooth', block: 'start' }); }

  function enter() {
    stopAll(); I = null; code = '';
    B.innerHTML = '<form autocomplete="off"><h3>أجب عن سؤالَي اليوم</h3><p id="aql">اكتب <b>آخر ٥ أرقام</b> من جوال ولي الأمر</p><div class="ce"><i></i><i></i><i></i><i></i><i></i><input type="text" inputmode="numeric" pattern="[0-9٠-٩]*" autocomplete="off" aria-labelledby="aql"></div><button class="gb w" type="submit">دخول البطل</button><div class="er" role="alert"></div></form>';
    var f = B.querySelector('form'), n = f.querySelector('input'), er = f.querySelector('.er'), b = f.querySelector('button'), C = f.querySelectorAll('.ce i');
    var paint = function () { [].forEach.call(C, function (c, i) { c.textContent = n.value[i] || ''; c.className = (n.value[i] ? 'f' : '') + (i === Math.min(n.value.length, 4) ? ' c' : ''); }); }; paint();
    n.oninput = function () { er.textContent = ''; var v = n.value.replace(/[^0-9٠-٩]/g, '').slice(0, 5); if (v !== n.value) n.value = v; paint(); };
    f.onsubmit = function (e) {
      e.preventDefault(); if (b.disabled) return; var v = n.value.replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }); if (v.length !== 5) { er.textContent = MSG.badcode; return n.focus(); }
      b.disabled = true; b.textContent = 'جارٍ الدخول...'; var no = function (x) { b.disabled = false; b.textContent = 'دخول البطل'; err(x, er); };
      call({ op: 'day', code: v }).then(function (r) { if (!r.ok) return no(r.error || 'x'); code = v; I = r; S = {}; K = r.kids.filter(function (k) { return k.reg; }); day = ''; K.length > 1 ? pick() : K.length ? show(0) : none(); }, function () { no('net'); });
    };
  }
  function none() { B.innerHTML = '<h3>لم يُسجّل ابنكم في المسابقة بعد</h3><p>سجّلوه أولًا من رابط التسجيل الذي وصلكم، ثم ادخلوا من هنا.</p><button type="button" class="lk w">الدخول برقم آخر</button>'; B.querySelector('.lk').onclick = enter; focus(); }
  function pick() {
    B.innerHTML = '<h3>من البطل الذي سيجيب؟</h3><div class="ks">' + K.map(function (k, i) { return '<button type="button" class="gb o" data-i="' + i + '">' + esc(k.name) + '</button>'; }).join('') + '</div><button type="button" class="lk w">الدخول برقم آخر</button>';
    [].forEach.call(B.querySelectorAll('[data-i]'), function (b) { b.onclick = function () { show(+b.dataset.i); }; }); B.querySelector('.lk').onclick = enter; focus();
  }
  var sent = function (d, n) { return ((K[kid].sent || {})[d] || [0, 0])[n - 1]; };
  function show(i) { kid = i; S = {}; day = ''; draw(); focus(); }
  function draw() {
    var L = I.days, k = K[kid], fn = k.name.split(' '), nm = /^(عبد|أبو)$/.test(fn[0]) && fn[1] ? fn[0] + ' ' + fn[1] : fn[0];
    var foot = '<button type="button" class="lk w" data-x>' + (K.length > 1 ? 'تغيير البطل' : 'خروج') + '</button>', x;
    if (I.over || !L.length) { B.innerHTML = '<h3>مرحبًا يا ' + esc(nm) + '</h3><p>' + (I.over ? MSG.over : 'أول قصة وسؤالاها يوم ' + wd(I.start) + ' بإذن الله. نراك هنا!') + '</p>' + foot; }
    else {
      if (!day) day = L[L.length - 1].d;
      var c = L.filter(function (z) { return z.d === day; })[0], td = day === I.today, miss = L.filter(function (z) { return z.d !== I.today && !(sent(z.d, 1) && sent(z.d, 2)); }), all = sent(day, 1) && sent(day, 2);
      B.innerHTML = '<h3>' + (all ? 'أحسنت يا ' : 'مرحبًا يا ') + esc(nm) + '</h3><p class="y">' + (all ? 'وصلت إجابتاك عن ' : td ? 'قصة اليوم: ' : 'القصة ' + AR(c.n) + ': ') + esc(c.t) + '</p>' + [1, 2].map(function (n) { return '<div class="cd1" data-n="' + n + '"></div>'; }).join('') +
        (miss.length || !td ? '<div class="ms"><b>' + (miss.length ? 'قصص فاتتك، يمكنك الإجابة عنها الآن' : 'قصة اليوم') + '</b><div>' + (L[L.length - 1].d === I.today && !td ? '<button type="button" data-d="' + I.today + '">قصة اليوم</button>' : '') + miss.map(function (z) { return '<button type="button" data-d="' + z.d + '" aria-pressed="' + (z.d === day) + '">' + AR(z.n) + '. ' + esc(z.t.replace(/\s*(عليه السلام|صلى الله عليه وسلم)/, '')) + '</button>'; }).join('') + '</div></div>' : '') + foot;
      [].forEach.call(B.querySelectorAll('.cd1'), function (el) { card(el, +el.dataset.n, c); });
      [].forEach.call(B.querySelectorAll('[data-d]'), function (b) { b.onclick = function () { if (hold()) return; day = b.dataset.d; S = {}; draw(); focus(); }; });
    }
    x = B.querySelector('[data-x]'); x.onclick = function () { if (hold()) return; stopAll(); K.length > 1 ? pick() : enter(); };
  }
  function hold() { if (up) { alertBar('انتظر حتى يكتمل إرسال الإجابة'); return true; } stopAll(); return false; }
  function alertBar(t) { var e = B.querySelector('.er2') || D.createElement('div'); e.className = 'er er2'; e.setAttribute('role', 'alert'); e.textContent = t; B.appendChild(e); setTimeout(function () { e.remove(); }, 4000); }
  // بطاقة السؤال: اختيار، تسجيل، معاينة، إرسال، تم
  function card(el, n, c) {
    var s = S[n] || (S[n] = { st: '' }), k = K[kid], cnt = sent(day, n), done = cnt && !s.st, q = n === 1 ? c.a : c.b, h;
    var again = function () { card(el, n, c); };
    el.className = 'cd1' + (done ? ' ok' : '');
    h = '<div class="q"><span class="nb">' + (done ? ic(OK) : AR(n)) + '</span><b class="t">' + esc(q) + '</b></div>';
    var can = !!(window.MediaRecorder && navigator.mediaDevices && navigator.mediaDevices.getUserMedia);
    if (done) h += '<div class="sn">وصلت إجابتك، بارك الله فيك</div>' + (cnt < I.tries ? '<button type="button" class="lk" data-a="re">إرسال إجابة أخرى</button>' : '');
    else if (s.st === 'rec') h += '<div class="rcd"><div class="m">' + ic(MIC) + '</div><div class="tm" role="timer" dir="ltr">٠:٠٠</div><button type="button" class="gb" data-a="stop" style="width:100%">إنهاء التسجيل</button></div>';
    else if (s.st === 'pre') h += (/^audio/.test(s.type) ? '<audio controls playsinline src="' + s.url + '"></audio>' : '<video controls playsinline preload="metadata" src="' + s.url + '"></video>') + (s.name ? '<div class="fn">' + esc(s.name) + '</div>' : '') + '<div class="ac"><button type="button" class="gb w" data-a="send">' + ic(SEND) + 'إرسال الإجابة</button><button type="button" class="gb o" data-a="re">إعادة</button></div>';
    else if (s.st === 'up') h += '<div class="pg"><div role="progressbar" aria-valuemin="0" aria-valuemax="100"><i></i></div><span>جارٍ الإرسال، لا تغلق الصفحة</span></div>';
    else h += '<div class="ac' + (can ? '' : ' one') + '">' + (can ? '<button type="button" class="gb" data-a="rec">' + ic(MIC) + 'سجّل بصوتك</button>' : '') + '<label class="gb ' + (can ? 'o' : '') + '">' + ic(UPL) + 'ارفع صوتًا أو فيديو<input type="file" accept="audio/*,video/*"></label></div>';
    el.innerHTML = h + '<div class="er" role="alert" style="background:#FDEBEC">' + esc(s.er || '') + '</div>';
    var on = function (a, f) { var b = el.querySelector('[data-a=' + a + ']'); if (b) b.onclick = f; }, set = function (o) { if (s.url && o.st !== 'up' && o.st !== 'pre') { URL.revokeObjectURL(s.url); s.url = ''; } Object.assign(s, { er: '' }, o); again(); };
    on('re', function () { set({ st: 'new', blob: null }); });
    on('rec', function () {
      if (up || Object.keys(S).some(function (z) { return S[z].st === 'rec'; })) return;
      navigator.mediaDevices.getUserMedia({ audio: true }).then(function (ms) {
        var T = ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm', 'audio/ogg'].filter(function (t) { return MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(t); })[0], R = new MediaRecorder(ms, T ? { mimeType: T, audioBitsPerSecond: 64000 } : {}), P = [], t0 = Date.now(), tm, ax, raf;
        R.ondataavailable = function (e) { if (e.data && e.data.size) P.push(e.data); };
        s.stop = function (drop) { clearInterval(tm); cancelAnimationFrame(raf); if (ax) ax.close(); s.stop = null; R.onstop = function () { ms.getTracks().forEach(function (t) { t.stop(); }); if (drop) return; var ty = (R.mimeType || T || 'audio/webm').split(';')[0], b = new Blob(P, { type: ty }); if (!b.size) return set({ st: 'new', er: 'لم يُسجَّل صوت، حاول مرة أخرى' }); set({ st: 'pre', blob: b, type: ty, name: '', ext: /mp4/.test(ty) ? 'm4a' : /ogg/.test(ty) ? 'ogg' : 'webm', url: URL.createObjectURL(b) }); }; if (R.state !== 'inactive') R.stop(); };
        R.start(1000); set({ st: 'rec' });
        tm = setInterval(function () { var z = Math.floor((Date.now() - t0) / 1000), e = el.querySelector('.tm'); if (e) e.textContent = AR(Math.floor(z / 60) + ':' + String(z % 60).padStart(2, '0')); if (z >= 300 && s.stop) s.stop(); }, 250);
        try { ax = new (window.AudioContext || window.webkitAudioContext)(); var an = ax.createAnalyser(), bf = new Uint8Array(256); an.fftSize = 512; ax.createMediaStreamSource(ms).connect(an); (function lv() { an.getByteTimeDomainData(bf); var m = 0; bf.forEach(function (v) { m = Math.max(m, Math.abs(v - 128)); }); var e = el.querySelector('.m'); if (e) e.style.setProperty('--v', Math.min(1, m / 60).toFixed(2)); raf = requestAnimationFrame(lv); })(); } catch (e) { }
      }, function () { set({ st: 'new', er: 'لم يُسمح باستخدام الميكروفون. اسمح به من إعدادات المتصفح، أو ارفع مقطعًا مسجّلًا' }); });
    });
    on('stop', function () { if (s.stop) s.stop(); });
    var f = el.querySelector('input[type=file]'); if (f) f.onchange = function () {
      var x = f.files[0]; if (!x) return; var e = (x.name.match(/\.([a-z0-9]{2,5})$/i) || [, ''])[1].toLowerCase(), A = { m4a: 'audio/mp4', mp3: 'audio/mpeg', ogg: 'audio/ogg', opus: 'audio/ogg', oga: 'audio/ogg', aac: 'audio/aac', amr: 'audio/amr', wav: 'audio/wav', caf: 'audio/x-caf', mp4: 'video/mp4', mov: 'video/quicktime', '3gp': 'video/3gpp', webm: 'video/webm', mkv: 'video/x-matroska' }, ty = /^(audio|video)\//.test(x.type) ? x.type.split(';')[0].toLowerCase() : A[e];
      if (!ty) return set({ st: s.st, er: MSG.type }); if (!x.size) return set({ st: s.st, er: 'المقطع فارغ، اختر مقطعًا آخر' }); if (x.size > 300 * 1048576) return set({ st: s.st, er: MSG.size });
      set({ st: 'pre', blob: x, type: ty, name: x.name, ext: e, url: URL.createObjectURL(x) });
    };
    on('send', function () { if (up) return alertBar('انتظر حتى يكتمل إرسال الإجابة الأخرى'); send(el, n, s, set, k, day); });
  }
  function send(el, n, s, set, k, dy) {
    up = 1; set({ st: 'up' }); var CH = 3145728, bar = function (v) { var i = el.querySelector('.pg i'); if (i) { i.style.width = Math.max(4, v * 100) + '%'; i.parentNode.setAttribute('aria-valuenow', Math.round(v * 100)); } }, b = s.blob;
    var tryN = function (f, t) { return f().catch(function (e) { if (t < 1) throw e; return new Promise(function (r) { setTimeout(r, 2500); }).then(function () { return tryN(f, t - 1); }); }); };
    var rd = function (p) { return new Promise(function (y, z) { var r = new FileReader(); r.onload = function () { y(String(r.result).split(',')[1]); }; r.onerror = z; r.readAsDataURL(p); }); };
    var bad = function (r) { var e = new Error(r.error); e.code = r.error; return e; };
    bar(.03);
    tryN(function () { return call({ op: 'up', code: code, i: k.i, child: k.name, day: dy, n: n, size: b.size, type: s.type, ext: s.ext }); }, 2).then(function (r) {
      if (!r.ok) throw bad(r);
      var step = function (off) { return rd(b.slice(off, off + CH)).then(function (d) { return tryN(function () { return call({ op: 'part', up: r.up, off: off, data: d }); }, 3); }).then(function (x) { if (!x.ok) throw bad(x); if (x.done) return; bar(x.next / b.size); return step(x.next); }); };
      return step(0);
    }).then(function () { bar(1); up = 0; var z = k.sent[dy] || (k.sent[dy] = [0, 0]); z[n - 1]++; s.st = ''; if (s.url) URL.revokeObjectURL(s.url); s.url = ''; s.blob = null; party(el); if (z[0] && z[1] && !Object.keys(S).some(function (q) { return S[q].st; })) { draw(); } else set({ st: '' }); },
      function (e) { up = 0; set({ st: 'pre', er: MSG[e.code] || 'تعذّر الإرسال، تأكد من الإنترنت ثم اضغط «إرسال الإجابة» مرة أخرى' }); });
  }
  function stopAll() { Object.keys(S).forEach(function (n) { if (S[n].stop) S[n].stop(true); if (S[n].url) URL.revokeObjectURL(S[n].url); }); S = {}; }
  addEventListener('beforeunload', function (e) { if (up) { e.preventDefault(); e.returnValue = ''; } });
  window.GharsAsk = { mount: function (el, o) { if (B === el) return; B = el; O = o; if (o.colors) { B.style.setProperty('--a', o.colors[0]); B.style.setProperty('--b', o.colors[1]); } enter(); }, busy: function () { var f = B && B.querySelector('form input'); return !!(B && B.isConnected && (I || up || (f && (f.value || D.activeElement === f)))); } };
})();
