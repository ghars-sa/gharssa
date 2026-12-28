/* استبيان الشهادة: سؤال واحد في كل شاشة، وغرسة تنمو مع كل إجابة حتى تُزهر فتُفتح الشهادة */
(function () {
  'use strict';
  if (window.GharsSurvey) return; var D = document;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var css = D.createElement('style');
  css.textContent = [
    '.sv{--c:#0AA4AD;max-width:600px;margin:0 auto;background:#fff;border-radius:32px;overflow:hidden;box-shadow:0 26px 60px -34px rgba(40,51,112,.7);border:2px solid #E3EAF3;color:#283370;position:relative}',
    '.sv-sky{position:relative;height:178px;overflow:hidden;background:linear-gradient(180deg,#DDF3F5,#FFF7E3 88%);transition:background .6s}',
    '.sv-sky svg{position:absolute;inset:auto 0 0;margin:auto;height:172px;width:260px;overflow:visible}',
    '.sv-sun{position:absolute;right:9%;font-size:38px;line-height:1;transition:top 1s cubic-bezier(.3,1.3,.5,1)}',
    '.sv-cl{position:absolute;font-size:26px;opacity:.85;animation:svc 9s ease-in-out infinite alternate}.sv-cl.b{font-size:19px;animation-duration:12s}@keyframes svc{to{transform:translateX(-34px)}}',
    '.sv-fr{position:absolute;z-index:1;font-size:22px;opacity:0;transform:scale(.2);transition:opacity .4s,transform .6s cubic-bezier(.2,1.6,.4,1)}.sv-fr.on{opacity:1;transform:none}.sv-fr.on.fly{animation:svf 3.4s ease-in-out infinite alternate}@keyframes svf{50%{transform:translate(-12px,-9px) rotate(-8deg)}to{transform:translate(9px,4px) rotate(7deg)}}',
    '.sv-stem{stroke-dasharray:100;transition:stroke-dashoffset .9s cubic-bezier(.4,0,.2,1)}',
    '.sv-lf{transform-box:fill-box;transform:scale(0);transition:transform .65s .25s cubic-bezier(.2,1.7,.4,1)}.sv-lf.on{transform:none}',
    '.sv-plant{transform-origin:130px 150px;animation:svw 4.5s ease-in-out infinite alternate}@keyframes svw{from{transform:rotate(-1.6deg)}to{transform:rotate(1.6deg)}}',
    '.sv-top{display:flex;align-items:center;gap:12px;padding:14px 20px 0}.sv-top[hidden]{display:none}.sv-dots{flex:1;display:flex;gap:6px}.sv-dots i{flex:1;height:8px;border-radius:9px;background:#E7EDF5;transition:background .4s}.sv-dots i.on{background:var(--c)}.sv-top small{font-weight:700;color:#4a5488;white-space:nowrap}',
    '.sv-bk{all:unset;cursor:pointer;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:#EEF3F8;color:#283370;font-size:20px;font-weight:700}.sv-bk:focus-visible{outline:3px solid #FDB515}.sv-bk[hidden]{display:none}',
    '.sv-b{padding:18px 20px 26px;text-align:center;animation:svi .38s cubic-bezier(.2,.9,.3,1)}@keyframes svi{from{opacity:0;transform:translateX(-26px)}}.sv-b.back{animation-name:svk}@keyframes svk{from{opacity:0;transform:translateX(26px)}}',
    '.sv-b h2{margin:0;font-size:clamp(21px,5.4vw,27px);line-height:1.55;outline:none}.sv-b .sv-s{margin:6px auto 0;color:#4a5488;font-size:16px;line-height:1.8;max-width:460px}',
    '.sv-g{display:grid;gap:12px;margin-top:20px;grid-template-columns:repeat(var(--n),minmax(0,1fr))}.sv-g.four{grid-template-columns:repeat(4,minmax(0,1fr))}@media(max-width:520px){.sv-g.four{grid-template-columns:1fr 1fr}}',
    '.sv-a{all:unset;box-sizing:border-box;cursor:pointer;display:grid;justify-items:center;gap:8px;padding:18px 8px 16px;border-radius:24px;background:var(--t,#F1FAFB);border:3px solid transparent;font-weight:700;font-size:19px;line-height:1.4;transition:transform .2s cubic-bezier(.2,1.5,.4,1),border-color .2s,opacity .25s,box-shadow .2s;-webkit-tap-highlight-color:transparent}',
    '.sv-a em{font-style:normal;font-size:52px;line-height:1.1;transition:transform .3s cubic-bezier(.2,1.7,.4,1)}.sv-a small{font-weight:500;font-size:14.5px;color:#4a5488;line-height:1.6}',
    '.sv-a:hover{transform:translateY(-4px);border-color:var(--k);box-shadow:0 14px 26px -18px rgba(40,51,112,.7)}.sv-a:hover em{transform:scale(1.12) rotate(-5deg)}.sv-a:focus-visible{outline:4px solid #FDB515;outline-offset:3px}',
    '.sv-a.on{border-color:var(--k);transform:scale(1.04);background:#fff;box-shadow:0 0 0 5px var(--t)}.sv-a.on em{animation:svp .5s}@keyframes svp{40%{transform:scale(1.35) rotate(9deg)}70%{transform:scale(.94)}}.sv-g.done .sv-a:not(.on){opacity:.35}',
    '.sv-in{font:inherit;font-size:19px;width:100%;box-sizing:border-box;color:#283370;border:2px solid #D9E2EE;border-radius:20px;background:#F6F9FC;padding:15px 18px;margin-top:18px}.sv-in:focus{outline:none;border-color:var(--c);background:#fff;box-shadow:0 0 0 5px rgba(10,164,173,.13)}textarea.sv-in{min-height:128px;line-height:1.8;resize:vertical}.sv-in.em{direction:ltr;text-align:center;font-family:"Segoe UI",Tahoma,sans-serif}',
    '.sv-ch{display:flex;flex-wrap:wrap;justify-content:center;gap:8px;margin-top:10px;direction:ltr}.sv-ch button{all:unset;cursor:pointer;background:#EEF3F8;border-radius:99px;padding:9px 15px;font:600 15px "Segoe UI",Tahoma,sans-serif;color:#283370}.sv-ch button:hover,.sv-ch button:focus-visible{background:#0AA4AD;color:#fff}',
    '.sv-e{color:#C93640;font-weight:700;min-height:1.7em;margin:8px 0 0}',
    '.sv-go{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:100%;margin-top:8px;padding:16px;border-radius:99px;text-align:center;font-weight:700;font-size:21px;background:#FDB515;color:#283370;box-shadow:0 6px 0 #D99600;transition:transform .15s,box-shadow .15s}.sv-go:active{transform:translateY(4px);box-shadow:0 2px 0 #D99600}.sv-go:focus-visible{outline:4px solid #283370;outline-offset:3px}',
    '.sv-sk{all:unset;cursor:pointer;margin-top:16px;padding:8px 18px;font-weight:700;color:#4a5488;text-decoration:underline;text-underline-offset:5px}.sv-sk:focus-visible{outline:3px solid #FDB515;border-radius:10px}',
    '.sv-cert{position:relative;width:min(250px,72%);margin:2px auto 16px;aspect-ratio:1.414;border-radius:14px;background:#FFFDF5;border:3px solid #FDB515;box-shadow:0 16px 30px -20px rgba(40,51,112,.8);display:grid;place-items:center;overflow:hidden}.sv-cert div{width:100%;filter:blur(4px);display:grid;gap:9px;justify-items:center}.sv-cert div i{height:9px;border-radius:9px;background:#0AA4AD;width:52%}.sv-cert div i:first-child{height:14px;width:64%;background:#DE4A52}.sv-cert div i:nth-child(3){width:70%;background:#C9D3E4}.sv-cert div i:nth-child(4){width:46%;background:#C9D3E4}.sv-cert b{position:absolute;font-size:50px;animation:svl 2.4s ease-in-out infinite}@keyframes svl{0%,60%,100%{transform:none}70%{transform:rotate(-12deg)}80%{transform:rotate(10deg)}90%{transform:rotate(-6deg)}}',
    '.sv-k{display:grid;gap:10px;margin-top:16px}.sv-k .sv-a{grid-template-columns:auto 1fr auto;justify-items:start;align-items:center;padding:14px 18px;text-align:right}.sv-k .sv-a em{font-size:34px}.sv-k .sv-a u{text-decoration:none;color:#0AA4AD;font-size:24px}',
    '.sv-cf{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden}.sv-cf i{position:absolute;top:-50px;font-style:normal;animation:svd linear forwards}@keyframes svd{to{transform:translate(var(--x),112vh) rotate(var(--r))}}',
    '@media(prefers-reduced-motion:reduce){.sv *,.sv-b{animation:none!important;transition:none!important}}'
  ].join('');
  D.head.appendChild(css);

  var G = ['#0AA4AD', '#E2F5F6'], Y = ['#F0A500', '#FFF4DA'], R = ['#DE4A52', '#FDEBEC'], N = ['#283370', '#E9ECF7'];
  var YN = [['نعم', '😍', G], ['لا', '😔', R]], YNM = [['نعم', '😍', G], ['ربما', '🤔', Y], ['لا', '😔', R]];
  var Q = {
    who: { t: 'مَن يعبّئ الاستبيان؟', s: 'اختر ليظهر لك السؤال المناسب', o: [['ولي أمر المستفيد', '👨', G, 'أنا ولي الأمر', 'أب أو أحد الأقارب'], ['المستفيد', '👦', Y, 'أنا الطالب', 'بطل برنامج غرس']] },
    mood: { t: 'كيف كانت تجربتك مع برنامج جمعية غراس؟', s: 'نسعد بانضمامك إلينا 🌹 أخبرنا برأيك بكل شفافية', o: [['سعيد', '😄', G], ['راضي', '🙂', Y], ['غير راضي', '😕', N], ['حزين', '😢', R]] },
    why: { t: 'ما الذي لم يعجبك؟', s: 'نتأسف لعدم الوصول لمستوى رضاك 💔 كلامك يساعدنا على التحسين', x: 'اكتب هنا ما الذي لم يعجبك...', need: 1 },
    stayK: { k: 'stay', t: 'هل ستستمر معنا الفصل القادم؟', s: 'مكانك محفوظ بيننا 🌱', o: YN },
    value: { t: 'هل حقق البرنامج فائدة وقيمة مضافة للمستفيد؟', s: 'شريك النجاح، رأيك نبراس لنا في التطوير والارتقاء 🌹', o: YNM },
    back: { t: 'شريكنا العزيز، هل ستعود للتسجيل في برامج جمعية غراس مرة أخرى؟', o: YNM },
    tell: { t: 'شريكنا العزيز، هل ستوصي ببرامج الجمعية للآخرين؟', o: YNM },
    stay: { t: 'هل سيستمر الابن معنا الفصل القادم؟', o: YN },
    note: { t: 'مساحة حرة لملاحظاتك', s: 'اكتب ما تحب، أو تخطَّ هذه الخطوة ✨', x: 'ملاحظة، اقتراح، أو كلمة لمعلم ابنك...' },
    email: { t: 'أين نرسل نسخة الشهادة؟ 📬', s: 'اكتب البريد الإلكتروني، وستظهر الشهادة هنا أيضًا مباشرة' }
  };
  var last = null;   // إجابات ولي الأمر السابقة، ليكملها بضغطة واحدة لبقية أبنائه

  function scene() {
    var lf = [['M130 118c-24 2-38-8-41-26 21-3 37 7 41 26z', '#0AA4AD', '100% 100%'], ['M130 104c0-21 12-33 34-35 1 20-12 33-34 35z', '#FDB515', '0% 100%'], ['M130 88c-20 1-33-8-35-24 19-2 32 7 35 24z', '#DE4A52', '100% 100%'], ['M130 74c0-18 11-28 30-30 0 17-10 28-30 30z', '#0AA4AD', '0% 100%'], ['M130 60c-17 1-27-7-29-21 16-2 27 6 29 21z', '#FDB515', '100% 100%'], ['M130 50c0-14 8-23 23-25 1 14-8 23-23 25z', '#283370', '0% 100%']];
    return '<div class="sv-sky" aria-hidden="true"><span class="sv-sun">☀️</span><span class="sv-cl" style="left:12%;top:20px">☁️</span><span class="sv-cl b" style="left:52%;top:46px">☁️</span>' +
      '<span class="sv-fr fly" data-a="2" style="left:20%;top:62px">🦋</span><span class="sv-fr" data-a="3" style="right:17%;bottom:14px">🌷</span><span class="sv-fr fly" data-a="4" style="right:26%;top:70px">🐝</span><span class="sv-fr" data-a="5" style="left:16%;bottom:12px">🌼</span>' +
      '<svg viewBox="0 0 260 172"><path d="M-300 156c140-20 290-22 430-22s290 2 430 22v40h-860z" fill="#BFE6D3"/><ellipse cx="130" cy="149" rx="34" ry="8" fill="#8A6A4F"/><g class="sv-plant"><path class="sv-stem" pathLength="100" d="M130 148C128 118 132 86 130 36" fill="none" stroke="#1E9C78" stroke-width="7" stroke-linecap="round"/>' +
      lf.map(function (l, i) { return '<path class="sv-lf" data-l="' + (i + 1) + '" d="' + l[0] + '" fill="' + l[1] + '" style="transform-origin:' + l[2] + '"/>'; }).join('') + '<text class="sv-lf" data-l="9" x="130" y="42" font-size="40" text-anchor="middle" style="transform-origin:50% 100%">🌸</text></g></svg></div>';
  }
  function confetti() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var c = D.createElement('div'); c.className = 'sv-cf'; c.setAttribute('aria-hidden', 'true'); var E = ['🌱', '⭐', '🎉', '🌸', '🎓', '💛', '🍃'], h = '';
    for (var i = 0; i < 34; i++) h += '<i style="left:' + Math.random() * 100 + '%;font-size:' + (18 + Math.random() * 20) + 'px;--x:' + (Math.random() * 160 - 80) + 'px;--r:' + (Math.random() * 720 - 360) + 'deg;animation-duration:' + (2.2 + Math.random() * 1.8) + 's;animation-delay:' + Math.random() * .7 + 's">' + E[i % 7] + '</i>';
    c.innerHTML = h; D.body.appendChild(c); setTimeout(function () { c.remove(); }, 5200);
  }

  // o: kids الأبناء الذين لم يُعبّأ استبيانهم، send(الابن، الإجابات) ← وعد، done(الرد)، back
  function open(box, o) {
    var kid = o.kids.length === 1 ? o.kids[0] : null, a = {}, at = -1, busy = false;
    box.innerHTML = '<button class="rp-back" type="button">→ التقارير</button><section class="sv" aria-label="استبيان الشهادة">' + scene() + '<div class="sv-top" hidden><button type="button" class="sv-bk" aria-label="السؤال السابق">→</button><div class="sv-dots"></div><small></small></div><div class="sv-w"></div></section>';
    box.querySelector('.rp-back').onclick = o.back;
    var root = box.querySelector('.sv'), w = root.querySelector('.sv-w'), top = root.querySelector('.sv-top');
    top.querySelector('.sv-bk').onclick = function () { if (!busy) go(at - 1, 1); };
    // مسار الأسئلة حسب من يعبّئ وإجاباته
    var path = function () { return a.who === 'المستفيد' ? ['who', 'mood'].concat(/^(غير راضي|حزين)$/.test(a.mood || '') ? ['why'] : [], ['stayK', 'email']) : ['who', 'value', 'back', 'tell', 'stay', 'note', 'email']; };
    function grow(p, fin) {
      root.querySelector('.sv-stem').style.strokeDashoffset = 100 - Math.min(100, 30 + p * 75); root.querySelector('.sv-sun').style.top = (92 - p * 74) + 'px';
      [].forEach.call(root.querySelectorAll('[data-l]'), function (l) { var n = +l.dataset.l; l.classList.toggle('on', n === 9 ? !!fin : p >= n / 6.01 || (n === 1 && p >= 0)); });
      [].forEach.call(root.querySelectorAll('[data-a]'), function (f) { f.classList.toggle('on', p >= +f.dataset.a / 6.2); });
    }
    function body(h, back) { w.innerHTML = '<div class="sv-b' + (back ? ' back' : '') + '">' + h + '</div>'; var t = w.querySelector('h2'); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } var y = root.getBoundingClientRect().top; if (y < 0 || y > innerHeight * .5) window.scrollTo({ top: y + scrollY - 90, behavior: 'smooth' }); return w.firstChild; }
    function intro(back) {
      at = -1; top.hidden = true; grow(0); var many = o.kids.length > 1;
      var b = body('<div class="sv-cert"><div><i></i><i></i><i></i><i></i></div><b>🔒</b></div><h2>' + (kid ? 'شهادة ' + esc(kid.name) + ' بانتظاركم 🎓' : 'شهادات أبطالنا بانتظاركم 🎓') + '</h2><p class="sv-s">استبيان قصير، أقل من دقيقة، ومع كل إجابة تكبر غرستنا حتى تُفتح الشهادة وتصلكم نسخة منها على البريد.</p>' +
        (many ? '<p class="sv-s"><b>اختر الطالب لنبدأ</b></p><div class="sv-k">' + o.kids.map(function (k, i) { return '<button type="button" class="sv-a" data-i="' + i + '" style="--k:#0AA4AD;--t:#F1FAFB"><em>🎓</em><span>' + esc(k.name) + '</span><u>←</u></button>'; }).join('') + '</div>' :
          '<div class="sv-e" role="alert"></div><button type="button" class="sv-go" data-go>لنبدأ 🌱</button>' + (last ? '<button type="button" class="sv-sk" data-same>إجاباتي نفسها التي كتبتها قبل قليل</button>' : '')), back);
      b.onclick = function (e) {
        var i = e.target.closest('[data-i]'); if (i) { kid = o.kids[+i.dataset.i]; return go(0); }
        if (e.target.closest('[data-go]')) return go(0);
        if (e.target.closest('[data-same]')) { a = JSON.parse(JSON.stringify(last)); submit(b.querySelector('.sv-e')); }
      };
    }
    function go(i, back) {
      if (i < 0) return intro(1); var P = path(), id = P[i], q = Q[id], k = q.k || id, last1 = i === P.length - 1; at = i;
      top.hidden = false; root.style.setProperty('--c', ['#0AA4AD', '#F0A500', '#DE4A52', '#283370'][i % 4]); grow(i / P.length);
      top.querySelector('.sv-dots').innerHTML = P.map(function (x, j) { return '<i class="' + (j <= i ? 'on' : '') + '"></i>'; }).join(''); top.querySelector('small').textContent = AR(i + 1) + ' من ' + AR(P.length);
      var h = '<h2>' + q.t + '</h2>' + (q.s ? '<p class="sv-s">' + q.s + '</p>' : '');
      if (q.o) h += '<div class="sv-g' + (q.o.length === 4 ? ' four' : '') + '" style="--n:' + q.o.length + '">' + q.o.map(function (x) { return '<button type="button" class="sv-a' + (a[k] === x[0] ? ' on' : '') + '" data-v="' + x[0] + '" style="--k:' + x[2][0] + ';--t:' + x[2][1] + '"><em aria-hidden="true">' + x[1] + '</em>' + (x[3] || x[0]) + (x[4] ? '<small>' + x[4] + '</small>' : '') + '</button>'; }).join('') + '</div>';
      else if (id === 'email') h += '<input class="sv-in em" type="email" inputmode="email" autocomplete="email" maxlength="120" placeholder="name@gmail.com" aria-label="البريد الإلكتروني"><div class="sv-ch">' + ['@gmail.com', '@hotmail.com', '@icloud.com'].map(function (x) { return '<button type="button">' + x + '</button>'; }).join('') + '</div><div class="sv-e" role="alert"></div><button type="button" class="sv-go">افتح الشهادة 🎓</button>';
      else h += '<textarea class="sv-in" maxlength="1000" aria-label="' + esc(q.t) + '" placeholder="' + q.x + '"></textarea><div class="sv-e" role="alert"></div><button type="button" class="sv-go">التالي</button>' + (q.need ? '' : '<button type="button" class="sv-sk">تخطّي</button>');
      var b = body(h, back), inp = b.querySelector('.sv-in'), err = b.querySelector('.sv-e');
      if (q.o) b.onclick = function (e) {
        var c = e.target.closest('.sv-a'); if (!c || busy) return; busy = true; a[k] = c.dataset.v;
        [].forEach.call(b.querySelectorAll('.sv-a'), function (x) { x.classList.toggle('on', x === c); }); b.querySelector('.sv-g').classList.add('done'); grow((i + 1) / path().length);
        setTimeout(function () { busy = false; go(i + 1); }, 520);
      };
      if (!inp) return; inp.value = a[k] || '';
      var next = function () {
        if (busy) return; var v = inp.value.trim(); a[k] = v;
        if (id === 'email') { if (!/^[^@\s,;<>"]+@[^@\s,;<>"]+\.[A-Za-z]{2,}$/.test(v)) { err.textContent = v ? 'تأكد من كتابة البريد كاملًا، مثل name@gmail.com' : 'اكتب البريد الإلكتروني لنرسل الشهادة إليه'; return inp.focus(); } return submit(err); }
        if (q.need && !v) { err.textContent = 'اكتب سطرًا واحدًا على الأقل'; return inp.focus(); } go(i + 1);
      };
      b.querySelector('.sv-go').onclick = next; inp.oninput = function () { err.textContent = ''; };
      if (id === 'email') { inp.onkeydown = function (e) { if (e.key === 'Enter') { e.preventDefault(); next(); } }; [].forEach.call(b.querySelectorAll('.sv-ch button'), function (x) { x.onclick = function () { inp.value = inp.value.trim().split('@')[0] + x.textContent; err.textContent = ''; inp.focus(); }; }); }
      var sk = b.querySelector('.sv-sk'); if (sk) sk.onclick = function () { a[k] = ''; go(i + 1); };
    }
    function submit(err) {
      if (busy) return; busy = true; grow(1, 1); var off = window.GharsLoad ? GharsLoad.cover(w.firstChild, 'شكرًا لكم 💛 جارٍ فتح الشهادة...') : function () { };
      var t = a.who === 'المستفيد' ? { who: a.who, mood: a.mood, why: a.why, stay: a.stay } : { who: a.who, value: a.value, back: a.back, tell: a.tell, stay: a.stay, note: a.note }; t.email = a.email;
      o.send(kid, t).then(function (r) {
        busy = false; if (r && r.ok) { last = a.who === 'المستفيد' ? null : Object.assign({}, a, { note: '' }); confetti(); return o.done(r, kid, t); }
        off(); grow(.9); err.textContent = r && r.error === 'svmail' ? 'تأكد من كتابة البريد كاملًا، مثل name@gmail.com' : 'تعذّر الإرسال الآن، إجاباتك محفوظة هنا، اضغط مرة أخرى';
      }, function () { busy = false; off(); grow(.9); err.textContent = 'تعذّر الاتصال، إجاباتك محفوظة هنا، اضغط مرة أخرى'; });
    }
    intro();
  }
  window.GharsSurvey = { open: open };
})();
