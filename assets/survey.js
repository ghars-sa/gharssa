/* استبيان الشهادة بهوية غرس: سؤال واحد واضح في كل شاشة، وغرسة صغيرة تكبر مع كل إجابة.
   الرسومات من assets/ghars-id.js (يُحمَّل قبله) */
(function () {
  'use strict';
  if (window.GharsSurvey || !window.GharsID) return; var D = document, ID = window.GharsID;
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var css = D.createElement('style');
  css.textContent = [
    '.sv{max-width:560px;margin:0 auto;background:#fff;border:2px solid #D9E2EE;border-radius:30px;color:#283370;padding:18px 20px 24px}',
    '.sv-top{display:flex;align-items:center;gap:14px;min-height:44px}.sv-top[hidden]{display:none}.sv-top small{font-weight:700;font-size:16px;color:#4a5488;white-space:nowrap}.sv-bar{flex:1;height:8px;border-radius:9px;background:#EEF3F8;overflow:hidden}.sv-bar i{display:block;height:100%;width:0;border-radius:9px;background:#0AA4AD;transition:width .5s}',
    '.sv-bk{all:unset;cursor:pointer;width:44px;height:44px;border-radius:50%;display:grid;place-items:center;background:#EEF3F8;font-size:19px;font-weight:700}.sv-bk:hover{background:#D9E2EE}.sv-bk:focus-visible{outline:3px solid #FDB515}',
    '.sv-pl{display:block;width:92px;height:92px;margin:10px auto 4px;border-radius:52% 48% 55% 45%/48% 54% 46% 52%;background:#E7F6F7;overflow:hidden}.sv-ln{fill:none;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}',
    '.sv-stem{stroke-dasharray:100;transition:stroke-dashoffset .8s cubic-bezier(.4,0,.2,1)}.sv-pop{transform-box:fill-box;transform:scale(0);transition:transform .5s .2s cubic-bezier(.2,1.5,.4,1)}.sv-pop.on{transform:none}',
    '.sv-b{text-align:center;animation:svi .3s ease-out}@keyframes svi{from{opacity:0;transform:translateX(-16px)}}.sv-b.back{animation-name:svk}@keyframes svk{from{opacity:0;transform:translateX(16px)}}',
    '.sv-b h2{margin:0;font-size:clamp(22px,5.8vw,28px);line-height:1.6;outline:none;text-wrap:balance}.sv-b .sv-s{margin:4px auto 0;color:#4a5488;font-size:17px;line-height:1.8;max-width:430px;text-wrap:pretty}',
    '.sv-g{display:grid;gap:12px;margin-top:20px;grid-template-columns:repeat(var(--n),minmax(0,1fr))}@media(max-width:520px){.sv-g.four{grid-template-columns:1fr 1fr}}',
    '.sv-a{all:unset;box-sizing:border-box;cursor:pointer;display:grid;justify-items:center;align-content:center;gap:8px;padding:18px 8px 16px;background:#fff;border:2px solid #D9E2EE;border-radius:22px;font-weight:700;font-size:20px;line-height:1.4;transition:border-color .2s,background .2s,color .2s;-webkit-tap-highlight-color:transparent}',
    '.sv-a svg{width:50px;height:50px;color:var(--k);transition:color .2s}@media(hover:hover){.sv-a:hover{border-color:var(--k)}}.sv-a:focus-visible{outline:3px solid #283370;outline-offset:3px}.sv-a.on{background:var(--k);border-color:var(--k);color:var(--t)}.sv-a.on svg{color:var(--t)}',
    '.sv-in{font:inherit;font-size:19px;width:100%;box-sizing:border-box;color:#283370;border:2px solid #B9C8DE;border-radius:20px;background:#fff;padding:14px 18px;margin-top:18px;min-height:124px;line-height:1.8;resize:vertical}.sv-in:focus{outline:none;border-color:#0AA4AD}',
    '.sv-e{color:#C93640;font-weight:700;margin:12px 0 0}.sv-e:empty{display:none}',
    '.sv-go{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:min(320px,100%);margin:20px auto 0;padding:14px 26px 17px;text-align:center;font-weight:700;font-size:21px;color:#fff;background:' + ID.ribbonURI('#283370') + ' center/100% 100% no-repeat}.sv-go:hover{opacity:.92}.sv-go:focus-visible{outline:3px solid #FDB515;outline-offset:3px;border-radius:30px}',
    '.sv-sk{all:unset;cursor:pointer;margin-top:14px;padding:8px 18px;font-weight:700;color:#4a5488;text-decoration:underline;text-underline-offset:5px}.sv-sk:focus-visible{outline:3px solid #283370;border-radius:10px}',
    '.sv-k{display:grid;gap:10px;margin-top:18px}.sv-k .sv-a{grid-template-columns:auto 1fr auto;justify-items:start;align-items:center;gap:14px;padding:14px 18px;text-align:right}.sv-k .sv-a svg{width:36px;height:36px}.sv-k .sv-a u{text-decoration:none;color:var(--k);font-size:22px}',
    '@media(prefers-reduced-motion:reduce){.sv *,.sv-b{animation:none!important;transition:none!important}}'
  ].join('');
  D.head.appendChild(css);

  var W = '#FFFFFF', G = ['#0AA4AD', W], Y = ['#FDB515', '#283370'], R = ['#DE4A52', W], N = ['#283370', W];
  // وجوه مرسومة بنفس يد أيقونات الهوية
  var FACE = { grin: 'M33 41c1-7 9-8 11-1M57 40c2-7 10-7 11 0M29 54c9 4 31 5 42-1-1 15-10 24-21 24S30 69 29 54z', smile: 'M37 39v5M63 38v5M31 58c9 14 28 15 38 0', flat: 'M37 41v5M63 40v5M35 64c9-3 20-3 30-2M30 31c4-4 9-4 12-2', sad: 'M37 43v5M63 42v5M34 70c7-11 24-12 32-1M29 34c4 0 8-1 11-4M71 33c-4 0-8-1-11-4' };
  function face(n) { return '<svg viewBox="0 0 100 100" aria-hidden="true"><path fill="none" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" d="M51 6c26-1 44 19 43 44-1 26-20 45-45 44C24 93 5 74 6 49 7 25 26 7 51 6z' + FACE[n] + '"/></svg>'; }
  function pic(n) { return FACE[n] ? face(n) : ID.svg(n); }
  var YN = [['نعم', 'grin', G], ['لا', 'sad', R]], YNM = [['نعم', 'grin', G], ['ربما', 'flat', Y], ['لا', 'sad', R]];
  var Q = {
    who: { t: 'من يجيب عن الأسئلة؟', o: [['ولي أمر المستفيد', 'family', G, 'ولي الأمر'], ['المستفيد', 'child', Y, 'الطالب']] },
    mood: { t: 'ما شعورك تجاه برنامج غرس؟', o: [['سعيد', 'grin', G], ['راضي', 'smile', Y], ['غير راضي', 'flat', N], ['حزين', 'sad', R]] },
    why: { t: 'ما الذي لم يعجبك في البرنامج؟', s: 'رأيك يساعدنا على التحسين.', x: 'اكتب رأيك هنا', need: 1 },
    stayK: { k: 'stay', t: 'هل ستكمل معنا الفصل الدراسي القادم؟', o: YN },
    value: { t: 'هل استفاد ابنك من برنامج غرس؟', o: YNM },
    back: { t: 'هل ستسجّل في برامج جمعية غراس مرة أخرى؟', o: YNM },
    tell: { t: 'هل تنصح الآخرين ببرامج جمعية غراس؟', o: YNM },
    stay: { t: 'هل سيكمل ابنك معنا الفصل الدراسي القادم؟', o: YN },
    note: { t: 'هل لديك ملاحظة أو اقتراح؟', s: 'هذا السؤال اختياري.', x: 'اكتب ملاحظتك هنا' }
  };
  var last = null;   // إجابات ولي الأمر السابقة، ليكملها بضغطة واحدة لبقية أبنائه

  function scene() {
    var ln = function (d, c, cl, st) { return '<path class="sv-ln ' + cl + '" stroke="' + c + '" d="' + d + '"' + st + '/>'; };
    var lf = [['M50 74c-15 1-24-5-26-17 14-2 24 5 26 17z', '#0AA4AD', '100% 100%'], ['M50 62c0-13 8-21 23-22 1 13-8 21-23 22z', '#0AA4AD', '0% 100%'], ['M50 50c-12 1-20-5-22-15 12-2 20 5 22 15z', '#FDB515', '100% 100%'], ['M50 40c0-11 6-17 18-18 1 11-6 17-18 18z', '#0AA4AD', '0% 100%']];
    return '<svg class="sv-pl" viewBox="0 0 100 100" aria-hidden="true">' + ln('M22 90c18-3 38-3 56 0', '#283370', '', '') + ln('M50 88C49 70 51 50 50 26', '#0AA4AD', 'sv-stem', ' pathLength="100"') +
      lf.map(function (l, i) { return ln(l[0], l[1], 'sv-pop', ' data-l="' + (i + 1) + '" style="transform-origin:' + l[2] + '"'); }).join('') + '<g transform="translate(35 5) scale(.3)"><path class="sv-pop" data-l="9" fill="#DE4A52" d="' + ID.I.flower + '"/></g></svg>';
  }

  // o: kids الأبناء الذين لم يُعبّأ استبيانهم، send(الابن، الإجابات) ← وعد، done(الرد)، back
  function open(box, o) {
    var kid = o.kids.length === 1 ? o.kids[0] : null, a = {}, at = -1, busy = false;
    box.innerHTML = '<button class="rp-back" type="button">' + (o.backText || '→ رجوع') + '</button><section class="sv" aria-label="استبيان الشهادة"><div class="sv-top" hidden><button type="button" class="sv-bk" aria-label="السؤال السابق">→</button><div class="sv-bar"><i></i></div><small></small></div>' + scene() + '<div class="sv-w"></div></section>';
    box.querySelector('.rp-back').onclick = o.back;
    var root = box.querySelector('.sv'), w = root.querySelector('.sv-w'), top = root.querySelector('.sv-top'), bar = root.querySelector('.sv-bar i'), bk = top.querySelector('.sv-bk');
    bk.onclick = function () { if (!busy) go(at - 1, 1); };
    // مسار الأسئلة حسب من يعبّئ وإجاباته
    var path = function () { return a.who === 'المستفيد' ? ['who', 'mood'].concat(/^(غير راضي|حزين)$/.test(a.mood || '') ? ['why'] : [], ['stayK']) : ['who', 'value', 'back', 'tell', 'stay', 'note']; };
    function grow(p, fin) {
      root.querySelector('.sv-stem').style.strokeDashoffset = 100 - Math.min(100, 30 + p * 74);
      [].forEach.call(root.querySelectorAll('[data-l]'), function (l) { var n = +l.dataset.l; l.classList.toggle('on', n === 9 ? !!fin : p >= (n - 1) / 4.01); });
    }
    function body(h, back) { w.innerHTML = '<div class="sv-b' + (back ? ' back' : '') + '">' + h + '</div>'; var t = w.querySelector('h2'); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } var y = root.getBoundingClientRect().top; if (y < 50 || root.getBoundingClientRect().bottom > innerHeight) window.scrollTo({ top: y + scrollY - 66, behavior: 'smooth' }); return w.lastChild; }
    function intro(back) {
      at = -1; top.hidden = true; grow(0); var many = o.kids.length > 1;
      var b = body('<h2>' + (many ? 'اختر اسم ابنك' : 'قبل عرض شهادة ' + esc(kid.name)) + '</h2><p class="sv-s">' + (many ? 'نسألك بعض الأسئلة القصيرة، ثم تظهر الشهادة مباشرة.' : 'أجب عن أسئلة قصيرة، ثم تظهر الشهادة مباشرة.') + '</p>' +
        (many ? '<div class="sv-k">' + o.kids.map(function (k, i) { return '<button type="button" class="sv-a" data-i="' + i + '" style="--k:' + ID.C4[i % 3] + ';--t:#fff">' + ID.svg('cert') + '<span>' + esc(k.name) + '</span><u>←</u></button>'; }).join('') + '</div>' :
          '<div class="sv-e" role="alert"></div><button type="button" class="sv-go" data-go>ابدأ</button>' + (last ? '<button type="button" class="sv-sk" data-same>استخدام إجاباتي السابقة نفسها</button>' : '')), back);
      b.onclick = function (e) {
        var i = e.target.closest('[data-i]'); if (i) { kid = o.kids[+i.dataset.i]; return go(0); }
        if (e.target.closest('[data-go]')) return go(0);
        if (e.target.closest('[data-same]')) { a = JSON.parse(JSON.stringify(last)); submit(b.querySelector('.sv-e')); }
      };
    }
    function go(i, back) {
      if (i < 0) return intro(1); var P = path(), id = P[i], q = Q[id], k = q.k || id, last1 = i === P.length - 1; at = i;
      top.hidden = false; grow(i / P.length); bar.style.width = i / P.length * 100 + '%'; top.querySelector('small').textContent = 'السؤال ' + AR(i + 1) + ' من ' + AR(P.length);
      var h = '<h2>' + q.t + '</h2>' + (q.s ? '<p class="sv-s">' + q.s + '</p>' : '');
      if (q.o) h += '<div class="sv-g' + (q.o.length === 4 ? ' four' : '') + '" style="--n:' + q.o.length + '">' + q.o.map(function (x) { return '<button type="button" class="sv-a' + (a[k] === x[0] ? ' on' : '') + '" data-v="' + x[0] + '" style="--k:' + x[2][0] + ';--t:' + x[2][1] + '">' + pic(x[1]) + (x[3] || x[0]) + (x[4] ? '<small>' + x[4] + '</small>' : '') + '</button>'; }).join('') + '</div><div class="sv-e" role="alert"></div>';
      else h += '<textarea class="sv-in" maxlength="1000" aria-label="' + esc(q.t) + '" placeholder="' + q.x + '"></textarea><div class="sv-e" role="alert"></div><button type="button" class="sv-go">' + (last1 ? 'إرسال وعرض الشهادة' : 'التالي') + '</button>' + (q.need ? '' : '<button type="button" class="sv-sk">' + (last1 ? 'تخطّي وعرض الشهادة' : 'تخطّي') + '</button>');
      var b = body(h, back), inp = b.querySelector('.sv-in'), err = b.querySelector('.sv-e');
      if (q.o) b.onclick = function (e) {
        var c = e.target.closest('.sv-a'); if (!c || busy) return; busy = true; err.textContent = ''; a[k] = c.dataset.v;
        [].forEach.call(b.querySelectorAll('.sv-a'), function (x) { x.classList.toggle('on', x === c); }); b.querySelector('.sv-g').classList.add('done'); grow((i + 1) / path().length); bar.style.width = (i + 1) / path().length * 100 + '%';
        setTimeout(function () { busy = false; if (i === path().length - 1) submit(err); else go(i + 1); }, 420);
      };
      if (!inp) return; inp.value = a[k] || '';
      var next = function () {
        if (busy) return; var v = inp.value.trim(); a[k] = v;
        if (q.need && !v) { err.textContent = 'اكتب سطرًا واحدًا على الأقل'; return inp.focus(); } if (last1) return submit(err); go(i + 1);
      };
      b.querySelector('.sv-go').onclick = next; inp.oninput = function () { err.textContent = ''; };
      var sk = b.querySelector('.sv-sk'); if (sk) sk.onclick = function () { if (busy) return; a[k] = ''; if (last1) return submit(err); go(i + 1); };
    }
    function undone() { var g = w.querySelector('.sv-g'); if (g) g.classList.remove('done'); }
    function submit(err) {
      if (busy) return; busy = true; grow(1, 1); bar.style.width = '100%'; var off = window.GharsLoad ? GharsLoad.cover(w.lastChild, 'شكرًا لكم، جارٍ عرض الشهادة...') : function () { };
      var t = a.who === 'المستفيد' ? { who: a.who, mood: a.mood, why: a.why, stay: a.stay } : { who: a.who, value: a.value, back: a.back, tell: a.tell, stay: a.stay, note: a.note };
      o.send(kid, t).then(function (r) {
        busy = false; if (r && r.ok) { last = a.who === 'المستفيد' ? null : Object.assign({}, a, { note: '' }); return o.done(r, kid, t); }
        off(); grow(.9); undone(); err.textContent = 'تعذّر الإرسال الآن، إجاباتك محفوظة هنا، اضغط مرة أخرى';
      }, function () { busy = false; off(); grow(.9); undone(); err.textContent = 'تعذّر الاتصال، إجاباتك محفوظة هنا، اضغط مرة أخرى'; });
    }
    intro();
  }
  window.GharsSurvey = { open: open };
})();
