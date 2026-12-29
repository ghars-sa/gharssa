/* استبيان الشهادة بهوية غرس: سؤال واحد في كل شاشة، ومع كل إجابة تُسقى الغرسة فتنمو ويتلوّن شريط الرسومات، حتى تُزهر وتُفتح الشهادة.
   الرسومات من assets/ghars-id.js (يُحمَّل قبله) */
(function () {
  'use strict';
  if (window.GharsSurvey || !window.GharsID) return; var D = document, ID = window.GharsID, me = D.currentScript && D.currentScript.src, BASE = me ? new URL('.', me).href : 'assets/';
  var esc = function (s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); };
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }); };
  var css = D.createElement('style');
  var PAT = ID.uri(ID.stripSVG(640, 420, { rows: 6, colors: ['#FFFFFF'], alpha: .17 }));
  css.textContent = [
    // اللوحة: لون واحد يقود التصميم، تركوازي لولي الأمر وأصفر للطالب
    '.sv{--l:#0AA4AD;--on:#fff;max-width:620px;margin:0 auto;border-radius:36px;overflow:hidden;color:#283370;position:relative;background:var(--l) ' + PAT + ' center top/640px 420px;transition:background-color .7s;padding:16px 16px 0;box-shadow:0 26px 54px -34px rgba(40,51,112,.75)}.sv.y{--l:#FDB515;--on:#283370}',
    '.sv-top{display:grid;grid-template-columns:1fr auto 1fr;align-items:center;min-height:62px;padding:0 6px}.sv-top img{height:58px;width:auto;display:block}.sv-top small{justify-self:end;font-weight:700;font-size:17px;color:var(--on);white-space:nowrap}.sv-top small:empty{display:none}',
    '.sv-bk{all:unset;cursor:pointer;width:46px;height:46px;border-radius:52% 48% 55% 45%/48% 54% 46% 52%;display:grid;place-items:center;background:#fff;color:#283370;font-size:20px;font-weight:700}.sv-bk:focus-visible{outline:3px solid #283370;outline-offset:2px}.sv-bk[hidden]{display:none}.sv-top small{grid-column:3}.sv-top img{grid-column:2}.sv-top .sv-bk{grid-column:1;grid-row:1}',
    // الغيمة والغرسة
    '.sv-sky{display:block;width:min(400px,94%);margin:4px auto calc(33px - min(56px,13.16%));overflow:visible}.sv-ln{fill:none;stroke-width:5;stroke-linecap:round;stroke-linejoin:round}',
    '.sv-stem{stroke-dasharray:100;transition:stroke-dashoffset .9s .35s cubic-bezier(.4,0,.2,1)}.sv-pop{transform-box:fill-box;transform:scale(0);transition:transform .6s .5s cubic-bezier(.2,1.7,.4,1)}.sv-pop.on{transform:none}',
    '.sv-plant{transform-box:view-box;transform-origin:200px 150px;animation:svw 4.6s ease-in-out infinite alternate}@keyframes svw{from{transform:rotate(-1.8deg)}to{transform:rotate(1.8deg)}}.sv-spin{transform-box:fill-box;transform-origin:center;animation:svs 26s linear infinite}@keyframes svs{to{transform:rotate(360deg)}}',
    '.sv-can{transform-box:fill-box;transform-origin:70% 60%;transition:transform .45s cubic-bezier(.3,1.4,.5,1)}.sv-dr{opacity:0}.sv.pour .sv-can{transform:translate(-14px,-8px) rotate(-26deg)}.sv.pour .sv-dr{animation:svr .5s ease-in 2}.sv.pour .sv-dr+.sv-dr{animation-delay:.14s}@keyframes svr{0%{opacity:0;transform:translateY(-8px)}30%{opacity:1}100%{opacity:0;transform:translateY(42px)}}',
    // بطاقة السؤال
    '.sv-w{position:relative;background:#fff;border:3.5px solid #283370;border-radius:30px 25px 32px 24px/25px 32px 24px 30px;padding:46px 18px 22px;text-align:center}',
    '.sv-ic{position:absolute;top:-33px;left:50%;margin-left:-33px;width:66px;height:66px;border-radius:52% 48% 55% 45%/48% 54% 46% 52%;background:#283370;color:#fff;display:grid;place-items:center}.sv-ic svg{width:40px;height:40px}',
    '.sv-b{animation:svi .38s cubic-bezier(.2,.9,.3,1)}@keyframes svi{from{opacity:0;transform:translateX(-24px)}}.sv-b.back{animation-name:svk}@keyframes svk{from{opacity:0;transform:translateX(24px)}}',
    '.sv-b h2{margin:0;font-size:clamp(20px,5.2vw,26px);line-height:1.6;outline:none;text-wrap:balance}.sv-b .sv-s{margin:4px auto 0;color:#4a5488;font-size:16px;line-height:1.8;max-width:450px;text-wrap:pretty}',
    '.sv-g{display:grid;gap:12px;margin-top:18px;grid-template-columns:repeat(var(--n),minmax(0,1fr))}.sv-g.four{grid-template-columns:repeat(4,minmax(0,1fr))}@media(max-width:520px){.sv-g.four{grid-template-columns:1fr 1fr}}',
    '.sv-a{all:unset;box-sizing:border-box;cursor:pointer;display:grid;justify-items:center;align-content:center;gap:8px;padding:16px 8px 14px;background:#fff;border:3px solid var(--k);border-radius:24px 19px 26px 18px/19px 26px 18px 24px;font-weight:700;font-size:19px;line-height:1.4;transition:transform .2s cubic-bezier(.2,1.5,.4,1),background .2s,color .2s,opacity .25s;-webkit-tap-highlight-color:transparent}.sv-a:nth-child(even){border-radius:19px 25px 18px 24px/25px 18px 24px 19px}',
    '.sv-a svg{width:62px;height:62px;color:var(--k);transition:transform .3s cubic-bezier(.2,1.7,.4,1),color .2s}.sv-a small{font-weight:500;font-size:14.5px;color:#4a5488;line-height:1.6}',
    '@media(hover:hover){.sv-a:hover{transform:translateY(-4px)}.sv-a:hover svg{transform:scale(1.08) rotate(-5deg)}}.sv-a:focus-visible{outline:4px solid #283370;outline-offset:3px}',
    '.sv-a.on{background:var(--k);color:var(--t);transform:scale(1.03)}.sv-a.on svg,.sv-a.on small{color:var(--t)}.sv-a.on svg{animation:svp .5s}@keyframes svp{40%{transform:scale(1.25) rotate(8deg)}70%{transform:scale(.95)}}.sv-g.done .sv-a:not(.on){opacity:.35}',
    '.sv-in{font:inherit;font-size:19px;width:100%;box-sizing:border-box;color:#283370;border:3px solid #0AA4AD;border-radius:22px 18px 24px 17px/18px 24px 17px 22px;background:#fff;padding:14px 18px;margin-top:16px}.sv-in:focus{outline:none;box-shadow:0 0 0 5px rgba(10,164,173,.16)}textarea.sv-in{min-height:124px;line-height:1.8;resize:vertical}',
    '.sv-e{color:#C93640;font-weight:700;min-height:1.6em;margin:6px 0 0}',
    '.sv-go{all:unset;box-sizing:border-box;cursor:pointer;display:block;width:min(340px,100%);margin:6px auto 0;padding:14px 26px 17px;text-align:center;font-weight:700;font-size:21px;color:#fff;background:' + ID.ribbonURI('#DE4A52') + ' center/100% 100% no-repeat;transition:transform .16s}.sv-go:hover{transform:scale(1.02)}.sv-go:active{transform:scale(.97)}.sv-go:focus-visible{outline:4px solid #283370;outline-offset:3px;border-radius:30px}',
    '.sv-sk{all:unset;cursor:pointer;margin-top:12px;padding:8px 18px;font-weight:700;color:#4a5488;text-decoration:underline;text-underline-offset:5px}.sv-sk:focus-visible{outline:3px solid #283370;border-radius:10px}',
    '.sv-k{display:grid;gap:10px;margin-top:14px}.sv-k .sv-a{grid-template-columns:auto 1fr auto;justify-items:start;align-items:center;padding:12px 18px;text-align:right}.sv-k .sv-a svg{width:42px;height:42px}.sv-k .sv-a u{text-decoration:none;color:var(--k);font-size:24px}',
    // شريط الرسومات: يتلوّن رسمٌ مع كل إجابة
    '.sv-dots{display:flex;justify-content:center;gap:clamp(8px,2.6vw,18px);padding:16px 0 18px}.sv-dots i{width:clamp(32px,9.4vw,42px);aspect-ratio:1;display:grid;place-items:center;color:var(--on);opacity:.5;border-radius:52% 48% 55% 45%/48% 54% 46% 52%;transition:background .4s,color .4s,opacity .4s,transform .5s cubic-bezier(.2,1.7,.4,1)}.sv-dots i svg{width:76%;height:76%}.sv-dots i:nth-child(odd){transform:rotate(-8deg)}.sv-dots i:nth-child(even){transform:rotate(7deg)}.sv-dots i.on{opacity:1;background:#fff;color:var(--k)}.sv-dots i.now{opacity:1}',
    '.sv-cf{position:fixed;inset:0;pointer-events:none;z-index:60;overflow:hidden}.sv-cf i{position:absolute;top:-60px;animation:svd linear forwards}.sv-cf svg{width:100%;height:100%;display:block}@keyframes svd{to{transform:translate(var(--x),112vh) rotate(var(--r))}}',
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
    who: { i: 'question', t: 'مَن يعبّئ الاستبيان؟', s: 'اختر ليظهر لك السؤال المناسب', o: [['ولي أمر المستفيد', 'family', G, 'أنا ولي الأمر', 'أب أو أحد الأقارب'], ['المستفيد', 'child', Y, 'أنا الطالب', 'بطل برنامج غرس']] },
    mood: { i: 'heart', t: 'كيف كانت تجربتك مع برنامج جمعية غراس؟', s: 'نسعد بانضمامك إلينا، أخبرنا برأيك بكل شفافية', o: [['سعيد', 'grin', G], ['راضي', 'smile', Y], ['غير راضي', 'flat', N], ['حزين', 'sad', R]] },
    why: { i: 'chat', t: 'ما الذي لم يعجبك؟', s: 'نتأسف لعدم الوصول لمستوى رضاك، وكلامك يساعدنا على التحسين', x: 'اكتب هنا ما الذي لم يعجبك...', need: 1 },
    stayK: { i: 'sprout', k: 'stay', t: 'هل ستستمر معنا الفصل القادم؟', s: 'مكانك محفوظ بيننا', o: YN },
    value: { i: 'star', t: 'هل حقق البرنامج فائدة وقيمة مضافة للمستفيد؟', s: 'شريك النجاح، رأيك نبراس لنا في التطوير والارتقاء', o: YNM },
    back: { i: 'house', t: 'شريكنا العزيز، هل ستعود للتسجيل في برامج جمعية غراس مرة أخرى؟', o: YNM },
    tell: { i: 'like', t: 'شريكنا العزيز، هل ستوصي ببرامج الجمعية للآخرين؟', o: YNM },
    stay: { i: 'flower', t: 'هل سيستمر الابن معنا الفصل القادم؟', o: YN },
    note: { i: 'pencil', t: 'مساحة حرة لملاحظاتك', s: 'اكتب ما تحب، أو تخطَّ هذه الخطوة', x: 'ملاحظة، اقتراح، أو كلمة لمعلم ابنك...' }
  };
  var last = null;   // إجابات ولي الأمر السابقة، ليكملها بضغطة واحدة لبقية أبنائه

  function scene() {
    var ln = function (d, c, cl, st) { return '<path class="sv-ln' + (cl ? ' ' + cl : '') + '" stroke="' + c + '" d="' + d + '"' + (st || '') + '/>'; };
    var ic = function (n, x, y, s, c, cl, k) { return '<g transform="translate(' + (x - s / 2) + ' ' + (y - s / 2) + ') scale(' + s / 100 + ')"><path class="' + (cl || '') + '"' + (k ? ' data-l="' + k + '"' : '') + ' fill="' + c + '" d="' + ID.I[n] + '"/></g>'; };
    var lf = [['M200 128c-19 2-31-6-34-21 18-3 31 6 34 21zM200 128l-19-12', '#0AA4AD', '100% 100%'], ['M201 113c0-17 10-27 28-29 2 17-9 28-28 29zM201 113l15-16', '#0AA4AD', '0% 100%'], ['M200 98c-17 1-28-7-30-21 17-2 28 7 30 21zM200 98l-17-12', '#DE4A52', '100% 100%'], ['M200 84c0-16 9-25 26-27 1 16-9 26-26 27zM200 84l14-15', '#0AA4AD', '0% 100%'], ['M199 72c-15 1-24-6-26-19 15-2 24 6 26 19zM199 72l-14-11', '#FDB515', '100% 100%'], ['M200 62c0-13 8-21 22-22 1 13-7 21-22 22zM200 62l12-13', '#0AA4AD', '0% 100%']];
    return '<svg class="sv-sky" viewBox="0 0 400 206" aria-hidden="true"><path fill="#fff" stroke="#283370" stroke-width="4" stroke-linejoin="round" d="M74 176C36 182 8 158 14 128c3-22 21-35 42-35C48 58 76 32 106 38c10-24 42-34 66-18 22-20 62-18 78 8 26-12 58 0 64 28 32-4 58 16 58 44 24 10 26 46 2 60-14 10-32 12-46 8-12 14-36 18-52 8-16 14-44 14-58 2-18 12-44 12-60 0-22 14-62 14-84-2z"/>' +
      '<g class="sv-spin">' + ic('sun', 92, 82, 46, '#FDB515') + '</g>' + ic('cloud', 142, 52, 32, '#0AA4AD') + ic('star4', 60, 134, 20, '#DE4A52', 'sv-pop', 21) + ic('heart', 118, 128, 25, '#DE4A52', 'sv-pop', 23) + ic('star', 340, 134, 24, '#FDB515', 'sv-pop', 24) + ic('spark', 258, 52, 20, '#0AA4AD', 'sv-pop', 22) +
      '<path fill="#0AA4AD" class="sv-dr" d="M247 100c5 8 6 12 0 13-6-1-5-5 0-13z"/><path fill="#0AA4AD" class="sv-dr" d="M239 104c5 8 6 12 0 13-6-1-5-5 0-13z"/><g class="sv-can">' + ic('can', 292, 98, 62, '#283370') + '</g>' +
      '<g class="sv-plant">' + ln('M200 158C198 126 202 92 200 56', '#0AA4AD', 'sv-stem', ' pathLength="100"') + lf.map(function (l, i) { return ln(l[0], l[1], 'sv-pop', ' data-l="' + (i + 1) + '" style="stroke-width:4.4;transform-origin:' + l[2] + '"'); }).join('') + ic('flower', 200, 42, 46, '#DE4A52', 'sv-pop', 9) + '</g></svg>';
  }
  function confetti() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion:reduce)').matches) return;
    var c = D.createElement('div'); c.className = 'sv-cf'; c.setAttribute('aria-hidden', 'true'); var E = ['sprout', 'star', 'flower', 'leaf', 'cert', 'heart', 'star4', 'apple', 'sun'], h = '';
    for (var i = 0; i < 34; i++) { var z = 22 + Math.random() * 26; h += '<i style="left:' + Math.random() * 100 + '%;width:' + z + 'px;height:' + z + 'px;--x:' + (Math.random() * 160 - 80) + 'px;--r:' + (Math.random() * 540 - 270) + 'deg;animation-duration:' + (2.4 + Math.random() * 1.9) + 's;animation-delay:' + Math.random() * .7 + 's">' + ID.svg(E[i % 9], ID.C4[i % 4]) + '</i>'; }
    c.innerHTML = h; D.body.appendChild(c); setTimeout(function () { c.remove(); }, 5400);
  }

  // o: kids الأبناء الذين لم يُعبّأ استبيانهم، send(الابن، الإجابات) ← وعد، done(الرد)، back
  function open(box, o) {
    var kid = o.kids.length === 1 ? o.kids[0] : null, a = {}, at = -1, busy = false;
    box.innerHTML = '<button class="rp-back" type="button">' + (o.backText || '→ رجوع') + '</button><section class="sv" aria-label="استبيان الشهادة"><div class="sv-top"><button type="button" class="sv-bk" aria-label="السؤال السابق" hidden>→</button><img src="' + BASE + 'img/ghars_w.png" alt="برنامج غرس"><small></small></div>' + scene() + '<div class="sv-w"></div><div class="sv-dots" aria-hidden="true"></div></section>';
    box.querySelector('.rp-back').onclick = o.back;
    var root = box.querySelector('.sv'), w = root.querySelector('.sv-w'), top = root.querySelector('.sv-top'), row = root.querySelector('.sv-dots'), bk = top.querySelector('.sv-bk');
    bk.onclick = function () { if (!busy) go(at - 1, 1); };
    // مسار الأسئلة حسب من يعبّئ وإجاباته
    var path = function () { return a.who === 'المستفيد' ? ['who', 'mood'].concat(/^(غير راضي|حزين)$/.test(a.mood || '') ? ['why'] : [], ['stayK']) : ['who', 'value', 'back', 'tell', 'stay', 'note']; };
    function grow(p, fin) {
      root.querySelector('.sv-stem').style.strokeDashoffset = 100 - Math.min(100, 26 + p * 78);
      [].forEach.call(root.querySelectorAll('[data-l]'), function (l) { var n = +l.dataset.l; l.classList.toggle('on', n === 9 ? !!fin : n > 20 ? p >= (n - 20) / 5 : p >= n / 6.01 || n === 1); });
    }
    function pour() { root.classList.remove('pour'); void root.offsetWidth; root.classList.add('pour'); setTimeout(function () { root.classList.remove('pour'); }, 1150); }
    // شريط الرسومات أسفل اللوحة: رسم لكل سؤال، يتلوّن بعد الإجابة
    function dots(i, n) { row.innerHTML = ['can', 'sprout', 'pot', 'leaf', 'flower', 'apple'].slice(0, n).map(function (x, j) { return '<i class="' + (j < i ? 'on' : j === i ? 'now' : '') + '" style="--k:' + [ID.C4[0], ID.C4[1], ID.C4[2]][j % 3] + '">' + ID.svg(x) + '</i>'; }).join(''); }
    function body(h, back, ic) { w.innerHTML = '<div class="sv-ic" aria-hidden="true">' + ID.svg(ic) + '</div><div class="sv-b' + (back ? ' back' : '') + '">' + h + '</div>'; var t = w.querySelector('h2'); if (t) { t.tabIndex = -1; t.focus({ preventScroll: true }); } var y = root.getBoundingClientRect().top; if (y < 50 || root.getBoundingClientRect().bottom > innerHeight) window.scrollTo({ top: y + scrollY - 66, behavior: 'smooth' }); return w.lastChild; }
    function intro(back) {
      at = -1; bk.hidden = true; top.querySelector('small').textContent = ''; root.classList.remove('y'); grow(0); dots(-1, 6); var many = o.kids.length > 1;
      var b = body('<h2>' + (kid ? 'شهادة ' + esc(kid.name) + ' بانتظاركم' : 'شهادات أبطالنا بانتظاركم') + '</h2><p class="sv-s">استبيان قصير لا يأخذ دقيقة. مع كل إجابة نسقي الغرسة فتكبر، وحين تُزهر تُفتح الشهادة.</p>' +
        (many ? '<p class="sv-s"><b>اختر الطالب لنبدأ</b></p><div class="sv-k">' + o.kids.map(function (k, i) { return '<button type="button" class="sv-a" data-i="' + i + '" style="--k:' + ID.C4[i % 3] + ';--t:#fff">' + ID.svg('cert') + '<span>' + esc(k.name) + '</span><u>←</u></button>'; }).join('') + '</div>' :
          '<div class="sv-e" role="alert"></div><button type="button" class="sv-go" data-go>لنبدأ</button>' + (last ? '<button type="button" class="sv-sk" data-same>إجاباتي نفسها التي كتبتها قبل قليل</button>' : '')), back, 'cert');
      b.onclick = function (e) {
        var i = e.target.closest('[data-i]'); if (i) { kid = o.kids[+i.dataset.i]; return go(0); }
        if (e.target.closest('[data-go]')) return go(0);
        if (e.target.closest('[data-same]')) { a = JSON.parse(JSON.stringify(last)); submit(b.querySelector('.sv-e')); }
      };
    }
    function go(i, back) {
      if (i < 0) return intro(1); var P = path(), id = P[i], q = Q[id], k = q.k || id, last1 = i === P.length - 1; at = i;
      bk.hidden = false; root.classList.toggle('y', a.who === 'المستفيد' && i > 0); grow(i / P.length); dots(i, P.length); top.querySelector('small').textContent = AR(i + 1) + ' من ' + AR(P.length);
      var h = '<h2>' + q.t + '</h2>' + (q.s ? '<p class="sv-s">' + q.s + '</p>' : '');
      if (q.o) h += '<div class="sv-g' + (q.o.length === 4 ? ' four' : '') + '" style="--n:' + q.o.length + '">' + q.o.map(function (x) { return '<button type="button" class="sv-a' + (a[k] === x[0] ? ' on' : '') + '" data-v="' + x[0] + '" style="--k:' + x[2][0] + ';--t:' + x[2][1] + '">' + pic(x[1]) + (x[3] || x[0]) + (x[4] ? '<small>' + x[4] + '</small>' : '') + '</button>'; }).join('') + '</div><div class="sv-e" role="alert"></div>';
      else h += '<textarea class="sv-in" maxlength="1000" aria-label="' + esc(q.t) + '" placeholder="' + q.x + '"></textarea><div class="sv-e" role="alert"></div><button type="button" class="sv-go">' + (last1 ? 'افتح الشهادة' : 'التالي') + '</button>' + (q.need ? '' : '<button type="button" class="sv-sk">' + (last1 ? 'تخطّي وفتح الشهادة' : 'تخطّي') + '</button>');
      var b = body(h, back, q.i), inp = b.querySelector('.sv-in'), err = b.querySelector('.sv-e');
      if (q.o) b.onclick = function (e) {
        var c = e.target.closest('.sv-a'); if (!c || busy) return; busy = true; err.textContent = ''; a[k] = c.dataset.v;
        [].forEach.call(b.querySelectorAll('.sv-a'), function (x) { x.classList.toggle('on', x === c); }); b.querySelector('.sv-g').classList.add('done'); grow((i + 1) / path().length); dots(i + 1, path().length); pour();
        setTimeout(function () { busy = false; if (i === path().length - 1) submit(err); else go(i + 1); }, 780);
      };
      if (!inp) return; inp.value = a[k] || '';
      var next = function () {
        if (busy) return; var v = inp.value.trim(); a[k] = v;
        if (q.need && !v) { err.textContent = 'اكتب سطرًا واحدًا على الأقل'; return inp.focus(); } pour(); if (last1) return submit(err); go(i + 1);
      };
      b.querySelector('.sv-go').onclick = next; inp.oninput = function () { err.textContent = ''; };
      var sk = b.querySelector('.sv-sk'); if (sk) sk.onclick = function () { if (busy) return; a[k] = ''; if (last1) return submit(err); go(i + 1); };
    }
    function undone() { var g = w.querySelector('.sv-g'); if (g) g.classList.remove('done'); }
    function submit(err) {
      if (busy) return; busy = true; grow(1, 1); dots(9, 6); var off = window.GharsLoad ? GharsLoad.cover(w.lastChild, 'شكرًا لكم، جارٍ فتح الشهادة...') : function () { };
      var t = a.who === 'المستفيد' ? { who: a.who, mood: a.mood, why: a.why, stay: a.stay } : { who: a.who, value: a.value, back: a.back, tell: a.tell, stay: a.stay, note: a.note };
      o.send(kid, t).then(function (r) {
        busy = false; if (r && r.ok) { last = a.who === 'المستفيد' ? null : Object.assign({}, a, { note: '' }); confetti(); return o.done(r, kid, t); }
        off(); grow(.9); undone(); err.textContent = 'تعذّر الإرسال الآن، إجاباتك محفوظة هنا، اضغط مرة أخرى';
      }, function () { busy = false; off(); grow(.9); undone(); err.textContent = 'تعذّر الاتصال، إجاباتك محفوظة هنا، اضغط مرة أخرى'; });
    }
    intro();
  }
  window.GharsSurvey = { open: open };
})();
