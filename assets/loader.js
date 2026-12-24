/* مربع التحميل: غرسة تنبت داخل مربع بتدرّج ألوان غرس. يظهر تلقائيًا مكان أي رسالة «جارٍ تحميل...» في الصفحات والاستمارات */
(function () {
  'use strict';
  if (window.GharsLoad) return; var D = document;
  var st = D.createElement('style');
  st.textContent = '.gld{display:grid;gap:24px;justify-items:center;align-items:center;align-content:center;width:100%;min-height:270px;padding:26px 12px;isolation:isolate;opacity:0;animation:gldin .3s .12s ease-out forwards}.gld b{grid-area:3/1;margin-top:-8px;color:#283370;font-weight:700;font-size:16px;line-height:1.7;text-align:center}' +
    '.gldc{position:absolute;inset:0;z-index:8;display:grid;place-items:center;border-radius:inherit;background:#fff;animation:gldin .2s ease-out}' +
    '@keyframes gldin{from{opacity:0}to{opacity:1}}' +
    '.gld i{display:block;animation:none;border-radius:0;background:none}.gld i:nth-child(1){grid-area:1/1;position:relative;width:88px;height:88px;border-radius:26px;background:linear-gradient(120deg,#283370,#0AA4AD 26%,#FDB515 50%,#DE4A52 72%,#283370);background-size:420% 420%;animation:gldg 5.2s linear infinite}.gld i:nth-child(1)::after{content:"";position:absolute;inset:8px 6px -10px;border-radius:26px;background:inherit;background-size:420% 420%;animation:gldg 5.2s linear infinite;filter:blur(16px);opacity:.42;z-index:-1}.gld i:nth-child(2){grid-area:1/1;z-index:1;width:64px;height:64px;background:url("data:image/svg+xml,%3Csvg xmlns=\'http://www.w3.org/2000/svg\' viewBox=\'0 0 64 64\' fill=\'none\' stroke=\'%23fff\' stroke-width=\'3.6\' stroke-linecap=\'round\' stroke-linejoin=\'round\'%3E%3Cstyle%3E.p{transform-origin:32px 53px;animation:p 2.6s ease-in-out infinite}.s{stroke-dasharray:32;animation:s 2.6s ease-out infinite}.l,.r{fill:%23fff;transform-origin:32px 38px;animation:l 2.6s cubic-bezier(.2,1.5,.4,1) infinite}.r{transform-origin:32px 30px;animation-name:r}.g{transform-origin:32px 53px;animation:g 2.6s ease-out infinite}@keyframes p{0%25,55%25{transform:none;opacity:1}65%25{transform:rotate(-4deg)}77%25{transform:rotate(3deg)}88%25{transform:none;opacity:1}98%25,100%25{opacity:0}}@keyframes s{0%25{stroke-dashoffset:32}26%25,100%25{stroke-dashoffset:0}}@keyframes l{0%25,20%25{transform:scale(0)}42%25,100%25{transform:none}}@keyframes r{0%25,31%25{transform:scale(0)}53%25,100%25{transform:none}}@keyframes g{0%25{transform:scaleX(0)}16%25,100%25{transform:none}}@media(prefers-reduced-motion:reduce){*{animation:none!important}}%3C/style%3E%3Cpath class=\'g\' d=\'M20 53h24\'/%3E%3Cg class=\'p\'%3E%3Cpath class=\'s\' d=\'M32 53V22\'/%3E%3Cpath class=\'l\' d=\'M32 38C21 38 14 32 13 22c11 0 19 5 19 16z\'/%3E%3Cpath class=\'r\' d=\'M32 30c0-11 7-17 19-18 0 11-7 18-19 18z\'/%3E%3C/g%3E%3C/svg%3E") center/contain no-repeat;filter:drop-shadow(0 2px 3px rgba(40,51,112,.45))}.gld i:nth-child(3){grid-area:2/1;width:120px;height:6px;border-radius:9px;background:linear-gradient(90deg,transparent,#0AA4AD,#FDB515,#DE4A52,transparent) no-repeat 150% 0/70% 100%,rgba(130,150,185,.28);animation:gldb 1.5s ease-in-out infinite}' +
    '@keyframes gldg{to{background-position:-420% 0}}@keyframes gldb{to{background-position:-60% 0,0 0}}@media(prefers-reduced-motion:reduce){.gld i,.gld i::after{animation:none!important}.gld i:nth-child(3){background-position:50% 0,0 0}}';
  (D.head || D.documentElement).appendChild(st);
  function el(text) {
    var s = D.createElement('span'); s.className = 'gld'; s.setAttribute('role', 'status');
    s.innerHTML = '<i></i><i></i><i></i><b></b>'; s.lastChild.textContent = text || 'جارٍ التحميل...'; return s;
  }
  // غطاء فوق بطاقة أثناء انتظار الخادم، ويعيد دالة تزيله
  function cover(host, text) {
    if (!host) return function () { }; var c = host.querySelector(':scope>.gldc');
    if (!c) { if (getComputedStyle(host).position === 'static') host.style.position = 'relative'; c = D.createElement('div'); c.className = 'gldc'; c.appendChild(el(text)); host.appendChild(c); }
    else c.querySelector('b').textContent = text;
    return function () { c.remove(); };
  }
  // رسائل الفتح والتحميل فقط، أما الأزرار ورسائل الحفظ القصيرة فتبقى كما هي
  var RE = /^\S{0,2}\s*جارٍ (?:ال)?(?:تحميل|فتح|تجهيز|حساب|فحص\.)[^.…]*(?:\.{3}|…)$/, SKIP = 'button,a,select,label,[role=alert],[id*=oast],.toast,.gld,.saved,[data-st],.vpt';
  function test(e) {
    if (!e || e.nodeType !== 1 || e.childElementCount || !/^(P|DIV)$/.test(e.tagName)) return; var t = e.textContent.trim();
    if (t.length < 70 && RE.test(t) && !e.closest(SKIP)) { e.textContent = ''; e.appendChild(el(t.replace(/^[^جa-z]*/, ''))); }
  }
  new MutationObserver(function (L) {
    L.forEach(function (m) { [].forEach.call(m.addedNodes, function (n) { if (n.nodeType === 3) test(n.parentNode); else if (n.nodeType === 1 && n.className !== 'gld') { test(n); if (n.childElementCount) [].forEach.call(n.querySelectorAll('p,div'), test); } }); });
  }).observe(D.documentElement, { childList: true, subtree: true });
  window.GharsLoad = { el: el, cover: cover };
})();
