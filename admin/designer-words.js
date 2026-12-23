/* محرر التصاميم: لوحة «تنسيق كلمة» — تغيير حجم ولون كلمة داخل نص طويل */
(function () {
'use strict';
var R = window.GharsRich, stage = document.querySelector('#stage'), fbar = document.querySelector('#fontBar');
if (!R || !stage || !fbar) return;
var obj = null, picked = {}, custom = null, toks = [], drag = null, open = false;
var css = document.createElement('style');
css.textContent = '#wordBar{position:fixed;bottom:64px;left:50%;transform:translateX(-50%);z-index:60;display:none;width:min(94vw,760px);background:#fff;color:#283370;border:2px solid #FDB515;border-radius:18px;padding:12px 14px;box-shadow:0 18px 50px rgba(0,0,0,.4);direction:rtl}'
+ '#wordBar.on{display:block}#wordBar header{display:flex;align-items:center;gap:8px;font-weight:700;font-size:16px;cursor:move;touch-action:none}#wordBar header small{flex:1;font-weight:500;color:#4a5488;font-size:13px}'
+ '#wordBar button{border:2px solid #D9E2EE;background:#fff;color:#283370;border-radius:10px;padding:5px 11px;font-weight:700}#wordBar button:hover{border-color:#0AA4AD}#wordBar button.on{background:#283370;color:#fff;border-color:#283370}'
+ '#wbT{max-height:24vh;overflow:auto;margin:10px 0;padding:8px;background:#EEF3F8;border-radius:12px;line-height:2.3;user-select:none;-webkit-user-select:none}'
+ '#wbT span{display:inline-block;background:#fff;border:2px solid #D9E2EE;border-radius:9px;padding:0 9px;margin:2px;line-height:1.8;cursor:pointer;font-size:17px;unicode-bidi:isolate}#wbT span.on{background:#FFF1CC;border-color:#FDB515;box-shadow:0 0 0 2px #FDB515}'
+ '#wbC{display:flex;flex-wrap:wrap;gap:8px;align-items:center}#wbC.off{opacity:.4;pointer-events:none}#wbC input[type=number]{width:70px;text-align:center;border:2px solid #D9E2EE;border-radius:10px;padding:5px;background:#fff;color:#283370;font-weight:700}#wbC input[type=color]{width:42px;height:36px;border:2px solid #D9E2EE;border-radius:10px;background:#fff}'
+ '#wordBar .wbs{width:30px;height:30px;padding:0;border-radius:50%}#fbWord.on{background:#FDB515!important;color:#283370!important}#fontBar{z-index:61!important}#fontBar.words{outline:3px solid #FDB515}';
document.head.appendChild(css);
var btn = document.createElement('button'); btn.id = 'fbWord'; btn.type = 'button'; btn.textContent = '🖍 تنسيق كلمة'; btn.title = 'تغيير حجم ولون كلمة داخل النص';
fbar.insertBefore(btn, fbar.firstChild);
var bar = document.createElement('div'); bar.id = 'wordBar';
bar.innerHTML = '<header>🖍 تنسيق كلمة<small>اضغط الكلمة أو الكلمات التي تريد تغييرها، ثم اختر الحجم واللون</small><button type="button" id="wbX" aria-label="إغلاق">✕</button></header><div id="wbT"></div>'
+ '<div id="wbC"><b>الحجم</b><button type="button" data-w="-">−</button><input id="wbS" type="number" min="8" max="400" aria-label="حجم الكلمة"><button type="button" data-w="+">＋</button><b>اللون</b>'
+ ['#283370', '#0AA4AD', '#FDB515', '#DE4A52', '#FFFFFF', '#4A5488'].map(function (c) { return '<button type="button" class="wbs" data-c="' + c + '" style="background:' + c + '" aria-label="لون"></button>'; }).join('')
+ '<input id="wbF" type="color" aria-label="لون مخصص"><button type="button" data-w="b">عريض</button><button type="button" data-w="u"><u>تسطير</u></button><button type="button" data-w="r">↺ مثل باقي النص</button></div>';
document.body.appendChild(bar);
var $w = function (s) { return bar.querySelector(s); };
function isT(o) { return o && o.type === 'textbox'; }
function esc(s) { return s.replace(/[&<>]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;' }[c]; }); }
function ranges() {
 if (custom) return [custom];
 var L = []; toks.forEach(function (t, i) { if (!picked[i]) return; var p = L[L.length - 1]; if (p && p.i === i - 1 && !/\n/.test(obj.text.slice(p.e, t.s))) { p.e = t.e; p.i = i; } else L.push({ s: t.s, e: t.e, i: i }); });
 return L;
}
function look(i) { var r = (obj._rich || []).filter(function (r) { return i >= r.s && i < r.e; })[0] || {}; return { size: Math.round(obj.fontSize * (r.k || 1)), fill: r.fill || (typeof obj.fill === 'string' ? obj.fill : '#283370'), w: r.fontWeight || obj.fontWeight, u: r.underline !== undefined ? r.underline : obj.underline, rich: r }; }
function paint() {
 R.sync(obj); toks = []; var m, re = /<<[^<>]*>>|[^\s<]+|</g, T = obj.text, h = '', last = 0;
 while ((m = re.exec(T))) {
  var i = toks.length, t = { s: m.index, e: m.index + m[0].length }; toks.push(t); if (/\n/.test(T.slice(last, t.s))) h += '<br>'; last = t.e;
  var k = look(t.s), r = k.rich, on = custom ? t.s < custom.e && t.e > custom.s : picked[i];
  h += '<span data-i="' + i + '" class="' + (on ? 'on' : '') + '" style="' + (r.fill ? 'color:' + r.fill + ';' + (/^#f{3,6}$/i.test(r.fill) ? 'background:#283370;' : '') : '') + (r.k ? 'font-size:' + Math.max(12, Math.min(28, 17 * r.k)) + 'px;' : '') + 'font-weight:' + (+k.w >= 700 || k.w === 'bold' ? 700 : 500) + (k.u ? ';text-decoration:underline' : '') + '">' + esc(m[0]) + '</span>';
 }
 $w('#wbT').innerHTML = h || 'النص فارغ';
 var g = ranges(); $w('#wbC').classList.toggle('off', !g.length); fbar.classList.toggle('words', open && !!g.length);
 if (g.length) { var z = look(g[0].s); $w('#wbS').value = z.size; if (/^#[0-9a-f]{6}$/i.test(z.fill)) { $w('#wbF').value = z.fill; fbar.querySelector('#fbColor').value = z.fill; } $w('[data-w=b]').classList.toggle('on', +z.w >= 700 || z.w === 'bold'); $w('[data-w=u]').classList.toggle('on', !!z.u); fbar.querySelector('#fbSize').value = z.size; }
}
function show(o, sel) {
 if (obj !== o) picked = {}; obj = o; custom = sel || null; if (custom) picked = {}; open = true; if (o.isEditing) o.exitEditing();
 bar.classList.add('on'); btn.classList.add('on'); paint();
}
function hide() { open = false; obj = null; picked = {}; custom = null; bar.classList.remove('on'); btn.classList.remove('on'); fbar.classList.remove('words'); if (window.GharsFontBar) window.GharsFontBar.sync(); }
function put(fn, quiet) {
 var g = ranges(); if (!obj || !g.length) return;
 g.forEach(function (r) { R.apply(obj, r.s, r.e, typeof fn === 'function' ? fn(look(r.s)) : fn); });
 canvas.requestRenderAll(); if (!quiet) pushHistory(); paint();
}
function size(v) { v = Math.max(8, Math.min(400, Math.round(v) || 36)); put({ k: v === Math.round(obj.fontSize) ? undefined : v / obj.fontSize }); }
function act(a) {
 var g = ranges(); if (!g.length) return; var z = look(g[0].s), bold = +z.w >= 700 || z.w === 'bold';
 if (a === '+') size(z.size * 1.1 + 1); else if (a === '-') size(z.size / 1.1 - 1); else if (a === 'b') put({ fontWeight: bold ? 500 : 700 }); else if (a === 'u') put({ underline: !z.u });
 else if (a === 'i') put({ fontStyle: z.rich.fontStyle === 'italic' ? 'normal' : 'italic' }); else if (a === 's') put({ linethrough: !z.rich.linethrough });
 else put({ k: undefined, fill: undefined, fontWeight: undefined, fontStyle: undefined, fontFamily: undefined, underline: undefined, linethrough: undefined });
}
btn.onclick = function () { if (open) return hide(); var o = active(); if (isT(o)) show(o); else toast('حدّد نصًا أولًا'); };
$w('#wbX').onclick = hide;
/* سحب اللوحة من عنوانها حتى لا تغطي التصميم */
$w('header').onpointerdown = function (e) { if (e.target.closest('button')) return; var r = bar.getBoundingClientRect(), dx = e.clientX - r.left, dy = e.clientY - r.top; e.preventDefault();
 var mv = function (v) { bar.style.transform = 'none'; bar.style.bottom = 'auto'; bar.style.left = Math.max(0, Math.min(innerWidth - r.width, v.clientX - dx)) + 'px'; bar.style.top = Math.max(0, Math.min(innerHeight - 60, v.clientY - dy)) + 'px'; }, up = function () { removeEventListener('pointermove', mv); removeEventListener('pointerup', up); };
 addEventListener('pointermove', mv); addEventListener('pointerup', up); };
bar.addEventListener('click', function (e) { var b = e.target.closest('[data-w],[data-c]'); if (!b) return; if (b.dataset.c) put({ fill: b.dataset.c }); else act(b.dataset.w); });
$w('#wbS').onchange = function () { size(+this.value); };
$w('#wbF').oninput = function () { put({ fill: this.value }, true); }; $w('#wbF').onchange = function () { pushHistory(); };
var hit = function (e) { var t = document.elementFromPoint(e.clientX, e.clientY); t = t && t.closest && t.closest('#wbT span'); return t ? +t.dataset.i : -1; };
$w('#wbT').addEventListener('pointerdown', function (e) { var i = hit(e); if (i < 0) return; if (custom) { custom = null; picked = {}; } drag = !picked[i]; picked[i] = drag; paint(); });
$w('#wbT').addEventListener('pointermove', function (e) { if (drag === null || !e.buttons || e.pointerType === 'touch') return; var i = hit(e); if (i >= 0 && !!picked[i] !== drag) { picked[i] = drag; paint(); } });
addEventListener('pointerup', function () { drag = null; });
/* تظليل كلمة داخل مربع الكتابة يفتح اللوحة عليها مباشرة */
document.addEventListener('select', function (e) {
 var t = e.target, ed = textEditor && textEditor.ta === t; if (!ed && t.id !== 'pText') return; var o = ed ? textEditor.obj : active(), s = t.selectionStart, n = t.selectionEnd; if (!isT(o)) return;
 if (o.text !== t.value) { R.retext(o, t.value); } while (s < n && /\s/.test(t.value[s])) s++; while (n > s && /\s/.test(t.value[n - 1])) n--;
 if (n > s && n - s < t.value.trim().length) show(o, { s: s, e: n });
}, true);
/* ما دامت كلمة محددة فأزرار الحجم واللون المعتادة تعمل عليها وحدها */
var MAP = { fbPlus: '+', fbMinus: '-', fbBold: 'b', fbItalic: 'i', fbUnder: 'u', fbStrike: 's', pBold: 'b' };
function live() { return open && obj && ranges().length; }
document.addEventListener('click', function (e) { var b = e.target.closest && e.target.closest('button'); if (b && MAP[b.id] && live()) { e.stopPropagation(); act(MAP[b.id]); } }, true);
['input', 'change'].forEach(function (ev) { document.addEventListener(ev, function (e) {
 var id = e.target.id; if (['fbSize', 'pSize', 'fbColor', 'pFill', 'fbFont', 'pFont'].indexOf(id) < 0 || !live()) return; e.stopPropagation(); var v = e.target.value;
 if (/Size/.test(id)) { if (ev === 'change') size(+v); } else if (/Font/.test(id)) { if (ev === 'change') put({ fontFamily: v === obj.fontFamily ? undefined : v }); } else put({ fill: v }, ev === 'input');
}, true); });
['selection:created', 'selection:updated', 'selection:cleared'].forEach(function (n) { canvas.on(n, function () { if (open && active() !== obj) hide(); }); });
canvas.on('after:render', function () { if (open && obj && obj._wbT !== obj.text) { var was = obj._wbT; obj._wbT = obj.text; if (was !== undefined) { if (!custom) picked = {}; else if (custom.e > obj.text.length) custom = null; paint(); } } });
R.fonts().then(function () { canvas.getObjects().forEach(function (o) { if (o._rich) R.refresh(o); }); canvas.requestRenderAll(); });
window.GharsWords = { show: show, hide: hide };
})();
