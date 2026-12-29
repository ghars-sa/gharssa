/* تنسيق كلمة داخل نص طويل (حجم/لون/سماكة) في نصوص المحرر، ويعمل نفسه في الشهادات والتقارير.
   التنسيق يُحفظ في الخاصية _rich: [{s,e,k,fill,fontWeight,...}] حيث k نسبة الحجم إلى حجم النص. */
(function () {
  'use strict';
  var AR = /[\u0600-\u06FF\u0750-\u077F\uFB50-\uFEFC]/, LAT = /[A-Za-z\u00C0-\u024F]/, NOJOIN = /[اأإآٱدذرزوؤةىء]/, LET = /[\u0620-\u064A\u066E-\u06D3]/, MARK = /[\u064B-\u065F\u0670]/;
  var KEYS = ['k', 'fill', 'fontWeight', 'fontStyle', 'fontFamily', 'underline', 'linethrough'], ZWJ = '\u200D';
  function same(a, b) { return KEYS.every(function (k) { return a[k] === b[k]; }); }
  function has(r) { return KEYS.some(function (k) { return r[k] !== undefined; }); }
  function copy(r, s, e) { var o = { s: s, e: e }; KEYS.forEach(function (k) { if (r[k] !== undefined) o[k] = r[k]; }); return o; }
  function tidy(L) {
    var out = []; L.filter(function (r) { return r.e > r.s && has(r); }).sort(function (a, b) { return a.s - b.s; }).forEach(function (r) {
      var p = out[out.length - 1]; if (p && p.e === r.s && same(p, r)) p.e = r.e; else out.push(r); }); return out;
  }
  // props بقيمة undefined تعيد الكلمة إلى شكل النص
  function apply(o, s, e, props) {
    sync(o); var L = [], at = s;
    (o._rich || []).forEach(function (r) {
      if (r.e <= s || r.s >= e) { L.push(copy(r, r.s, r.e)); return; }
      if (r.s < s) L.push(copy(r, r.s, s)); if (r.e > e) L.push(copy(r, e, r.e));
      var a = Math.max(r.s, s), b = Math.min(r.e, e); if (a > at) L.push(set({ s: at, e: a }, props)); L.push(set(copy(r, a, b), props)); at = b;
    });
    if (at < e) L.push(set({ s: at, e: e }, props));
    o._rich = tidy(L); o._richText = o.text; refresh(o);
  }
  function set(r, p) { Object.keys(p).forEach(function (k) { if (p[k] === undefined) delete r[k]; else r[k] = p[k]; }); return r; }
  function refresh(o) { if (!o.initDimensions) return; o._forceClearCache = true; o.initDimensions(); o.dirty = true; if (o.setCoords) o.setCoords(); }
  // تغيّر النص بالكتابة: يبقى التنسيق على كلمته
  function shift(L, a, b) {
    var p = 0, m = Math.min(a.length, b.length); while (p < m && a[p] === b[p]) p++;
    var q = 0; while (q < m - p && a[a.length - 1 - q] === b[b.length - 1 - q]) q++;
    var oe = a.length - q, ne = b.length - q, d = ne - oe;
    return tidy(L.map(function (r) { return copy(r, r.s < p ? r.s : r.s >= oe ? r.s + d : p, r.e <= p ? r.e : r.e >= oe ? r.e + d : ne); }));
  }
  function sync(o) { if (!o._rich) return; if (o._richText != null && o._richText !== o.text) o._rich = shift(o._rich, o._richText, String(o.text)); o._richText = o.text; }
  // استبدال <<المتغيرات>> مع بقاء تنسيق كل متغير على قيمته (لعنصر حي أو JSON)
  function fill(o, vals) {
    var t = String(o.text), M = [], d = 0; if (o._richText != null) sync(o);
    var out = t.replace(/<<\s*([^<>]+?)\s*>>/g, function (m, k, at) {
      k = k.trim(); var v = vals[k] !== undefined ? vals[k] : vals[k.replace(/_/g, ' ')]; if (v === undefined) return m;
      v = String(v); M.push([at, at + m.length, at + d, v.length]); d += v.length - m.length; return v; });
    if (o._rich && M.length) {
      var f = function (x, end) { var c = 0; for (var i = 0; i < M.length; i++) { var z = M[i]; if (z[1] <= x) c += z[3] - (z[1] - z[0]); else if (z[0] < x) return end ? z[2] + z[3] : z[2]; } return x + c; };
      o._rich = tidy(o._rich.map(function (r) { return copy(r, f(r.s, false), f(r.e, true)); }));
      if (o._richText != null) o._richText = out;
    }
    o.text = out; return out !== t;
  }
  function retext(o, t) { t = String(t); if (o._rich && o.text !== t) { o._rich = shift(o._rich, String(o.text), t); if (o._richText != null) o._richText = t; } o.text = t; }

  function style(o, r) { r = r || {}; return { fontSize: o.fontSize * (r.k || 1), fontFamily: r.fontFamily || o.fontFamily, fontWeight: r.fontWeight || o.fontWeight, fontStyle: r.fontStyle || o.fontStyle, fill: r.fill || null, underline: r.underline !== undefined ? r.underline : o.underline, linethrough: r.linethrough !== undefined ? r.linethrough : o.linethrough }; }
  function setFont(ctx, o, st) { ctx.font = o._getFontDeclaration(st); if ('letterSpacing' in ctx) ctx.letterSpacing = (o.charSpacing || 0) / 1000 * st.fontSize + 'px'; }
  function layout(o) {
    var ctx = o.getMeasuringContext(), T = String(o.text), R = o._rich, S = R.map(function (r) { return style(o, r); }), base = style(o, null), rtl = AR.test(T), lines = [], widest = 0, off = 0;
    ctx.save(); ctx.direction = rtl ? 'rtl' : 'ltr';
    var at = function (i) { for (var j = 0; j < R.length; j++) if (i >= R[j].s && i < R[j].e) return j; return -1; };
    var w = function (t, j) { setFont(ctx, o, j < 0 ? base : S[j]); return ctx.measureText(t).width; };
    var pieces = function (a, b) {   // أجزاء كلمة بحسب التنسيق، مع وصل الحرف العربي عند الفاصل
      var L = [], i = a; while (i < b) { var j = at(i), k = i + 1; while (k < b && at(k) === j) k++; L.push({ t: T.slice(i, k), j: j, s: i }); i = k; }
      for (i = 1; i < L.length; i++) { var x = L[i].s - 1; while (x > a && MARK.test(T[x])) x--; if (LET.test(T[x]) && !NOJOIN.test(T[x]) && LET.test(T[L[i].s])) { L[i - 1].t += ZWJ; L[i].t = ZWJ + L[i].t; } }
      L.forEach(function (p) { p.w = w(p.t, p.j); }); return L; };
    T.split(/\r?\n/).forEach(function (P) {
      var cur = [], lw = 0, first = true, pos = off, words = P.split(/[ \t\r]/);
      words.forEach(function (wd, n) {
        var ps = pieces(pos, pos + wd.length), ww = ps.reduce(function (s, p) { return s + p.w; }, 0), sp = null; widest = Math.max(widest, ww);
        if (n) { var j = at(pos - 1); sp = { t: ' ', j: j, w: w(' ', j), sp: 1 }; }
        if (!first && lw + (sp ? sp.w : 0) + ww > o.width) { lines.push({ L: cur }); cur = []; lw = 0; first = true; }
        if (!first && sp) { cur.push(sp); lw += sp.w; }
        cur = cur.concat(ps); lw += ww; first = false; pos += wd.length + 1;
      });
      lines.push({ L: cur, last: true }); off += P.length + 1;
    });
    var just = String(o.textAlign).indexOf('justify') >= 0, H = 0;
    lines.forEach(function (ln, i) {
      var fs = 0, C = []; ln.L.forEach(function (p) { fs = Math.max(fs, p.j < 0 ? base.fontSize : S[p.j].fontSize); var c = C[C.length - 1]; if (c && c.j === p.j && !(just && !ln.last && (p.sp || c.sp))) c.t += p.t; else C.push({ t: p.t, j: p.j, sp: p.sp }); });
      C.forEach(function (c) { c.w = w(c.t, c.j); });
      if (rtl) for (var a = 0; a < C.length; a++) {   // كلمات لاتينية متتالية تُقرأ من اليسار
        var b = a; while (b < C.length && !AR.test(C[b].t) && (LAT.test(C[b].t) || (b > a && C[b].sp))) b++; if (b - a > 1) { C.splice.apply(C, [a, b - a].concat(C.slice(a, b).reverse())); } if (b > a) a = b - 1; }
      ln.w = C.reduce(function (s, c) { return s + c.w; }, 0);
      if (just && !ln.last) { var g = C.filter(function (c) { return c.sp; }); if (g.length && o.width > ln.w) { var x = (o.width - ln.w) / g.length; g.forEach(function (c) { c.w += x; }); ln.w = o.width; } }
      ln.C = C; ln.h = (fs || base.fontSize) * o._fontSizeMult * o.lineHeight; H += i === lines.length - 1 ? ln.h / o.lineHeight : ln.h;
    });
    ctx.restore(); return { lines: lines, S: S, base: base, rtl: rtl, H: H, widest: widest };
  }
  function draw(o, ctx, stroke) {
    var G = o._richL, W = o.width, y = -o.height / 2;
    G.lines.forEach(function (ln) {
      var bl = y + ln.h / o.lineHeight * (1 - o._fontSizeFraction), al = o.textAlign, gap = al === 'center' || al === 'justify-center' ? (W - ln.w) / 2 : al === 'left' || al === 'justify-left' ? 0 : al === 'justify' ? (G.rtl ? W - ln.w : 0) : W - ln.w;
      var x = -W / 2 + gap + (G.rtl ? ln.w : 0);
      ln.C.forEach(function (c) {
        var st = c.j < 0 ? G.base : G.S[c.j], fl = st.fill || o.fill; ctx.save(); setFont(ctx, o, st); ctx.direction = G.rtl ? 'rtl' : 'ltr'; ctx.textAlign = G.rtl ? 'right' : 'left'; ctx.textBaseline = 'alphabetic';
        var f = stroke ? o._setStrokeStyles(ctx, o) : fl ? o._setFillStyles(ctx, { fill: fl }) : null;
        if (f) {
          if (stroke && o.shadow && !o.shadow.affectStroke) o._removeShadow(ctx);
          ctx[stroke ? 'strokeText' : 'fillText'](c.t, x - f.offsetX, bl - f.offsetY);
          if (!stroke) [[st.underline, .1], [st.linethrough, -.315]].forEach(function (d) { if (d[0]) ctx.fillRect((G.rtl ? x - c.w : x) - f.offsetX, bl + d[1] * st.fontSize - f.offsetY, c.w, st.fontSize / 15); });
        }
        ctx.restore(); x += G.rtl ? -c.w : c.w;
      }); y += ln.h;
    });
  }
  function install() {
    var F = window.fabric; if (!F || F.__gharsRich) return; F.__gharsRich = true; F.Object.NUM_FRACTION_DIGITS = 5;
    var IM = F.Image, from = IM.fromObject; IM.fromObject = function (o, cb) { return from.call(IM, o, function (img, err) { if (img) try { fitImg(img); } catch (e) { } if (cb) cb(img, err); }); };
    var P = F.Textbox.prototype, init = P.initDimensions, ren = P._render, obj = P.toObject;
    P.initDimensions = function () {
      init.call(this); if (this.__skipDimension) return; sync(this);
      if (!this._rich || !this._rich.length) { if (this._rich) { delete this._rich; this.editable = true; } this._richL = null; return; }
      this.editable = false; var G = layout(this); if (G.widest > this.width) { this._set('width', G.widest); G = layout(this); }
      this._richL = G; this.height = G.H; this.saveState({ propertySet: '_dimensionAffectingProps' });
    };
    P._render = function (ctx) {
      if (!this._richL) return ren.call(this, ctx);
      var me = this, st = function () { if (me.stroke && me.strokeWidth) draw(me, ctx, true); };
      if (this.paintFirst === 'stroke') { st(); draw(this, ctx, false); } else { draw(this, ctx, false); st(); }
    };
    P.toObject = function (p) { var o = obj.call(this, p); sync(this); if (this._rich && this._rich.length) o._rich = this._rich.map(function (r) { return copy(r, r.s, r.e); }); return o; };
  }
  // صورة صُغّرت بكسلاتها (عند الحفظ أو الاعتماد) تبقى بنفس مكانها وحجمها على التصميم
  function scaleImg(o, x, y) {
    o.width *= x; o.height *= y; o.cropX = (o.cropX || 0) * x; o.cropY = (o.cropY || 0) * y;
    o.scaleX = (o.scaleX == null ? 1 : o.scaleX) / x; o.scaleY = (o.scaleY == null ? 1 : o.scaleY) / y;
    var c = o.clipPath; if (c && !c.absolutePositioned) { c.scaleX = (c.scaleX == null ? 1 : c.scaleX) * x; c.scaleY = (c.scaleY == null ? 1 : c.scaleY) * y; c.left = (c.left || 0) * x; c.top = (c.top || 0) * y; }
    return o;
  }
  function fitImg(o) {
    var e = o && (o._originalElement || o._element), w = e && (e.naturalWidth || e.width), h = e && (e.naturalHeight || e.height); if (!w || !h) return;
    var W = (o.cropX || 0) + o.width, H = (o.cropY || 0) + o.height; if (W <= w * 1.01 && H <= h * 1.01) return;
    var x = w / W, y = h / H; if (Math.abs(x - y) > .02 * Math.max(x, y)) x = y = Math.min(x, y);
    scaleImg(o, x, y); o.dirty = true; if (o.setCoords) o.setCoords();
  }
  function fonts() { var f = document.fonts; return f && f.load ? Promise.all([500, 700].map(function (w) { return f.load(w + ' 40px Ruqiaround', 'غرس'); })).catch(function () {}) : Promise.resolve(); }
  // السنة والفصل كما يظهران في الشهادة: «الفصل الدراسي الأول» و«1448 هـ»
  function term(year, sem) {
    var y = String(year || '').trim(), t = String(sem || '').trim();
    return { 'السنة': /^[\d٠-٩]{4}$/.test(y) ? y + ' هـ' : y, 'الفصل': t, 'الفصل الدراسي': t.replace(/^(?:الفصل )?(?=ال(?:أول|ثاني|ثالث))/, 'الفصل الدراسي ') };
  }
  window.GharsRich = { term: term, scaleImg: scaleImg, install: install, apply: apply, sync: sync, fill: fill, retext: retext, refresh: refresh, fonts: fonts };
  install();
})();
