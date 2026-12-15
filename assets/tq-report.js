/* تقارير «قياس المستوى» بهوية غرس — رسم مباشر على Canvas (نص عربي سليم) ثم PDF بلا مكتبات.
   TqRep.parent(kid)            ← صفحات تقرير وليّ الأمر لطفل واحد
   TqRep.general(rows, opt)     ← صفحات التقرير العام للمشرف التعليمي
   TqRep.save(pages, name)      ← تحميل PDF
   يُستخدم في: صفحة التقارير (أولياء الأمور) وبوابة المعلمين (المشرف). */
(function () {
  var me = document.currentScript && document.currentScript.src;
  var BASE = me ? new URL('.', me).href : 'assets/';
  var IMG = { gheras: BASE + 'img/gheras_h.png', ghars: BASE + 'img/ghars_h.png' };
  var NAVY = '#283370', SKY = '#0AA4AD', YEL = '#FDB515', RED = '#DE4A52', SOFT = '#4a5488', MIST = '#EEF3F8', LINE = '#D9E2EE';
  var W = 1240, H = 1754, M = 70, F = 'RuqiaroundImg, Ruqiaround, Tahoma, sans-serif';
  var HM = ['محرم', 'صفر', 'ربيع الأول', 'ربيع الآخر', 'جمادى الأولى', 'جمادى الآخرة', 'رجب', 'شعبان', 'رمضان', 'شوال', 'ذو القعدة', 'ذو الحجة'];
  var AR = function (n) { return String(n).replace(/\d/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'[d]; }).replace(/\./g, '٫'); };
  var GRADE = { 'غير متقن': 0, 'جيد': 5, 'جيد جدًا': 7.5, 'ممتاز': 9.5, 'ممتاز جدًا': 10 };
  var gnum = function (v) { v = String(v == null ? '' : v).trim(); return GRADE.hasOwnProperty(v) ? GRADE[v] : num(v); };
  var num = function (v) { v = String(v == null ? '' : v).replace(/[٠-٩]/g, function (d) { return '٠١٢٣٤٥٦٧٨٩'.indexOf(d); }).replace('٫', '.').trim(); return v === '' || isNaN(+v) ? null : +v; };
  var r1 = function (v) { return Math.round(v * 10) / 10; };
  var sgn = function (v) { return (v > 0 ? '+' : v < 0 ? '−' : '') + AR(r1(Math.abs(v))); };
  var avg = function (a) { a = a.filter(function (v) { return v != null; }); return a.length ? a.reduce(function (s, v) { return s + v; }, 0) / a.length : null; };
  // «1448-07-05هـ» ← «٥ رجب ١٤٤٨هـ»
  var dlab = function (k, short) { var m = String(k || '').match(/(\d{4})-(\d{2})-(\d{2})/); if (!m) return AR(k || ''); return short ? AR(+m[3] + '/' + +m[2]) : AR(+m[3]) + ' ' + HM[+m[2] - 1] + ' ' + AR(m[1]) + 'هـ'; };
  // «ض١\nأخرى: نص» ← ['ض١','أخرى: نص']
  var items = function (v) { return String(v || '').split(/\n+/).map(function (s) { return s.trim(); }).filter(Boolean); };
  var base = function (s) { return /^أخرى/.test(s) ? 'أخرى' : s; };
  var todayH = function () { try { return new Intl.DateTimeFormat('ar-SA-u-ca-islamic-umalqura-nu-arab', { day: 'numeric', month: 'long', year: 'numeric' }).format(new Date()); } catch (e) { return ''; } };

  function loadImg(src) { return new Promise(function (ok) { var im = new Image(); im.crossOrigin = 'anonymous'; im.onload = function () { ok(im); }; im.onerror = function () { ok(null); }; im.src = src; }); }
  function fonts() {
    return Promise.all([['700', 'Ruqiaround-Bold.otf'], ['500', 'Ruqiaround-Medium.otf']].map(function (f) {
      try { var ff = new FontFace('RuqiaroundImg', 'url(' + BASE + 'fonts/' + f[1] + ')', { weight: f[0] }); return ff.load().then(function (x) { document.fonts.add(x); }, function () {}); } catch (e) { return 0; }
    }));
  }

  /* أداة رسم صفحات A4 مع ترقيم تلقائي */
  function Doc(im) {
    var D = { pages: [] }, cv, x;
    D.font = function (sz, w) { x.font = (w || 500) + ' ' + sz + 'px ' + F; };
    D.T = function (s, X, Y, sz, w, col, al) { D.font(sz, w); x.fillStyle = col || NAVY; x.textAlign = al || 'right'; x.fillText(String(s), X, Y); };
    D.fit = function (s, maxW, sz, w) { s = String(s); D.font(sz, w); if (x.measureText(s).width <= maxW) return s; while (s.length > 1 && x.measureText(s + '…').width > maxW) s = s.slice(0, -1); return s + '…'; };
    D.rr = function (X, Y, w, h, r, fill, stroke, lw) { r = Math.min(r, h / 2, w / 2); x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + w, Y, X + w, Y + h, r); x.arcTo(X + w, Y + h, X, Y + h, r); x.arcTo(X, Y + h, X, Y, r); x.arcTo(X, Y, X + w, Y, r); x.closePath(); if (fill) { x.fillStyle = fill; x.fill(); } if (stroke) { x.strokeStyle = stroke; x.lineWidth = lw || 2; x.stroke(); } };
    D.wrap = function (s, maxW, sz, w) { D.font(sz, w); var out = [], line = ''; String(s).split(/\s+/).forEach(function (wd) { var t = line ? line + ' ' + wd : wd; if (x.measureText(t).width > maxW && line) { out.push(line); line = wd; } else line = t; }); if (line) out.push(line); return out; };
    D.stripe = function (Y, h, cols) { cols.forEach(function (c, i) { x.fillStyle = c; x.fillRect(W - (i + 1) * W / cols.length, Y, W / cols.length + 1, h); }); };
    D.page = function (first) {
      cv = document.createElement('canvas'); cv.width = W; cv.height = H; x = cv.getContext('2d'); D.x = x; x.direction = 'rtl'; x.textBaseline = 'middle';
      x.fillStyle = '#FFFFFF'; x.fillRect(0, 0, W, H); D.pages.push(cv);
      D.stripe(H - 20, 20, [RED, YEL, SKY, NAVY]);
      if (!first) { D.stripe(0, 14, [NAVY, SKY, YEL, RED]); D.y = 64; }
    };
    D.need = function (h) { if (D.y + h > H - 80) { D.page(false); return true; } return false; };
    D.section = function (title, after) { D.need(80 + (after || 160)); D.rr(W - M - 8, D.y + 6, 8, 34, 4, SKY); D.T(title, W - M - 24, D.y + 24, 32, 700); D.y += 62; };
    D.head = function (title, sub, right) {
      D.page(true);
      if (im[0]) { var h = 92, w = im[0].width * h / im[0].height; x.drawImage(im[0], W - M - w, 38, w, h); }
      if (im[1]) { var h2 = 100, w2 = im[1].width * h2 / im[1].height; x.drawImage(im[1], M, 34, w2, h2); }
      D.stripe(160, 12, [NAVY, SKY, YEL, RED]);
      x.fillStyle = NAVY; x.fillRect(0, 172, W, 150); x.fillStyle = SKY; x.fillRect(0, 316, W, 8);
      D.T(title, W - M, 228, 50, 700, '#FFFFFF');
      D.T(sub, W - M, 284, 25, 500, 'rgba(255,255,255,.85)');
      if (right) D.T(right, M, 250, 24, 500, '#FFFFFF', 'left');
      D.y = 360;
    };
    D.boxes = function (list) {   // [[عنوان, قيمة, حصة العرض]]
      var gap = 14, avail = W - 2 * M - gap * (list.length - 1), bx = W - M;
      list.forEach(function (b) { var bw = avail * b[2]; D.rr(bx - bw, D.y, bw, 104, 20, MIST); D.T(b[0], bx - 22, D.y + 32, 21, 500, SOFT); D.T(D.fit(b[1] || '—', bw - 44, 30, 700), bx - 22, D.y + 72, 30, 700); bx -= bw + gap; });
      D.y += 128;
    };
    D.ring = function (cx, cy, R0, v, max, label, col) {
      x.lineWidth = 34; x.strokeStyle = MIST; x.beginPath(); x.arc(cx, cy, R0, 0, Math.PI * 2); x.stroke();
      if (v != null) { x.strokeStyle = col || SKY; x.lineCap = 'round'; x.beginPath(); x.arc(cx, cy, R0, -Math.PI / 2, -Math.PI / 2 + Math.PI * 2 * Math.max(0.001, Math.min(1, v / max))); x.stroke(); x.lineCap = 'butt'; }
      D.T(v == null ? '—' : AR(r1(v)) + (max === 100 ? '٪' : ''), cx, cy - 8, 54, 700, NAVY, 'center');
      D.T(label, cx, cy + 44, 21, 500, SOFT, 'center');
    };
    D.tile = function (X, Y, w, h, val, lab, col) {
      D.rr(X, Y, w, h, 22, '#FFFFFF', LINE); D.rr(X + w - 20, Y + 24, 8, h - 48, 4, col || SKY);
      D.T(val, X + w - 44, Y + h / 2 - 18, 40, 700, col === RED ? RED : NAVY); D.T(lab, X + w - 44, Y + h / 2 + 26, 20, 500, SOFT);
    };
    D.chips = function (list, col, txtCol) {   // [[نص, عدد اختياري]]
      var X = W - M, rowH = 50;
      if (!list.length) { D.T('—', X, D.y + 22, 24, 500, SOFT); D.y += 56; return; }
      list.forEach(function (c) {
        var label = c[1] != null ? c[0] + '  ×' + AR(c[1]) : c[0]; D.font(22, 700); var tw = Math.min(W - 2 * M, x.measureText(label).width + 40);
        if (X - tw < M) { X = W - M; D.y += rowH + 10; D.need(rowH); }
        D.rr(X - tw, D.y, tw, rowH, 25, col || MIST); D.T(D.fit(label, tw - 40, 22, 700), X - 20, D.y + rowH / 2, 22, 700, txtCol || NAVY); X -= tw + 12;
      });
      D.y += rowH + 22;
    };
    // جدول: cols=[[عنوان, حصة]], rows=[[خلية أو دالة رسم]]
    D.table = function (cols, rows, rowH) {
      rowH = rowH || 54; var TW = W - 2 * M, X0 = W - M;
      var head = function () { D.rr(M, D.y, TW, rowH, 12, NAVY); var cx = X0; cols.forEach(function (c) { D.T(c[0], cx - 14, D.y + rowH / 2, 20, 700, '#FFFFFF'); cx -= c[1] * TW; }); D.y += rowH; };
      D.need(rowH * 2); head();
      rows.forEach(function (row, ri) {
        if (D.need(rowH)) head();
        if (ri % 2) { x.fillStyle = '#F7F9FC'; x.fillRect(M, D.y, TW, rowH); }
        x.fillStyle = LINE; x.fillRect(M, D.y + rowH - 1, TW, 1);
        var cx = X0; cols.forEach(function (c, i) { var cw = c[1] * TW, cell = row[i]; if (typeof cell === 'function') cell(cx - cw, D.y, cw, rowH); else D.T(D.fit(cell == null ? '' : cell, cw - 24, 20, i === 0 ? 700 : 500), cx - 14, D.y + rowH / 2, 20, i === 0 ? 700 : 500); cx -= cw; });
        D.y += rowH;
      });
      D.y += 24;
    };
    D.stChip = function (st) {
      return function (X, Y, w, h) { if (!st) { D.T('—', X + w - 14, Y + h / 2, 20, 500, SOFT); return; } var c = st === 'تحسن' || st === 'ممتاز' || st === 'جيد جدًا' ? SKY : st === 'تراجع' || st === 'غير متقن' ? RED : YEL; D.font(19, 700); var tw = x.measureText(st).width + 30; D.rr(X + w - 14 - tw, Y + h / 2 - 17, tw, 34, 17, c); D.T(st, X + w - 29, Y + h / 2, 19, 700, st === 'ثابت' || st === 'جيد' ? NAVY : '#FFFFFF'); };
    };
    D.bar = function (v, max, col) {
      return function (X, Y, w, h) { var bw = w - 90; D.rr(X + 16, Y + h / 2 - 9, bw, 18, 9, MIST); if (v) D.rr(X + 16 + bw - bw * Math.min(1, v / max), Y + h / 2 - 9, Math.max(18, bw * Math.min(1, v / max)), 18, 9, col || SKY); D.T(AR(Math.round(v)) + (max === 100 ? '٪' : ''), X + w - 14, Y + h / 2, 19, 700, NAVY); };
    };
    // أعمدة أفقية لتوزيع (نقاط الضعف...)
    D.hbars = function (list, total, col) {
      if (!list.length) { D.T('لا توجد بيانات', W - M, D.y + 20, 22, 500, SOFT); D.y += 60; return; }
      var max = Math.max.apply(null, list.map(function (l) { return l[1]; })), LW = 420, BW = W - 2 * M - LW - 120;
      list.forEach(function (l) {
        D.need(52);
        D.T(D.fit(l[0], LW - 10, 22, 700), W - M, D.y + 22, 22, 700);
        var bx = W - M - LW, bw = BW * l[1] / max;
        D.rr(bx - BW, D.y + 8, BW, 28, 14, MIST); D.rr(bx - Math.max(28, bw), D.y + 8, Math.max(28, bw), 28, 14, col || SKY);
        D.T(AR(l[1]) + (total ? '  (' + AR(Math.round(l[1] / total * 100)) + '٪)' : ''), M, D.y + 22, 20, 700, NAVY, 'left');
        D.y += 52;
      });
      D.y += 20;
    };
    // منحنى القياسات اليومية (القبلي والبعدي) من اليمين إلى اليسار
    D.chart = function (pts, h) {
      h = h || 330; D.need(h + 60);
      var X1 = W - M - 50, X0 = M + 10, Y0 = D.y + 10, Y1 = D.y + h - 50, n = pts.length;
      for (var g = 0; g <= 10; g += 2) { var gy = Y1 - (Y1 - Y0) * g / 10; x.fillStyle = g ? '#EDF1F6' : LINE; x.fillRect(X0, gy, X1 - X0, g ? 1 : 2); D.T(AR(g), X1 + 40, gy, 18, 500, SOFT, 'right'); }
      var px = function (i) { return n === 1 ? (X0 + X1) / 2 : X1 - (X1 - X0) * i / (n - 1); }, py = function (v) { return Y1 - (Y1 - Y0) * v / 10; };
      var line = function (key, col, dash) {
        x.strokeStyle = col; x.lineWidth = 5; x.setLineDash(dash || []); x.beginPath(); var on = false;
        pts.forEach(function (p, i) { var v = p[key]; if (v == null) { on = false; return; } if (!on) { x.moveTo(px(i), py(v)); on = true; } else x.lineTo(px(i), py(v)); });
        x.stroke(); x.setLineDash([]);
        pts.forEach(function (p, i) { if (p[key] == null) return; x.fillStyle = '#FFFFFF'; x.beginPath(); x.arc(px(i), py(p[key]), 9, 0, 7); x.fill(); x.lineWidth = 4; x.strokeStyle = col; x.stroke(); });
      };
      line('pre', YEL, [12, 8]); line('post', SKY);
      var step = Math.max(1, Math.ceil(n / 12));
      pts.forEach(function (p, i) { if (i % step && i !== n - 1) return; D.T(dlab(p.date, true), px(i), Y1 + 26, 17, 500, SOFT, 'center'); });
      // مفتاح الألوان
      var ly = D.y + h - 6; D.rr(W - M - 30, ly - 6, 30, 12, 6, SKY); D.T('القياس البعدي', W - M - 40, ly, 19, 700); D.rr(W - M - 260, ly - 6, 30, 12, 6, YEL); D.T('القياس القبلي', W - M - 270, ly, 19, 700);
      D.y += h + 24;
    };
    return D;
  }
  function start() { return Promise.all([fonts(), loadImg(IMG.gheras), loadImg(IMG.ghars)]).then(function (r) { return Doc([r[1], r[2]]); }); }
  function tally(rows, field, key) {   // عدد الطلاب المختلفين لكل خيار
    var m = {}, order = [];
    rows.forEach(function (r) { var seen = {}; items(r[field]).forEach(function (it) { var b = base(it); if (seen[b]) return; seen[b] = 1; if (!m[b]) { m[b] = {}; order.push(b); } m[b][key(r)] = 1; }); });
    return order.map(function (b) { return [b, Object.keys(m[b]).length]; }).sort(function (a, b) { return b[1] - a[1]; });
  }

  /* ================= تقرير وليّ الأمر ================= */
  function parent(k) {
    return start().then(function (D) {
      var days = (k.days || []).slice(), last = days[days.length - 1] || {};
      var firstPre = null, lastPost = null;
      days.forEach(function (d) { if (firstPre == null && gnum(d.pre) != null) firstPre = gnum(d.pre); if (gnum(d.post) != null) lastPost = gnum(d.post); }); var lastGrade = ''; for (var gi = days.length - 1; gi >= 0; gi--) if (days[gi].post) { lastGrade = String(days[gi].post); break; } var mastered = ['جيد','جيد جدًا','ممتاز','ممتاز جدًا'].indexOf(lastGrade) >= 0; var lastScore = ''; for (var si = days.length - 1; si >= 0; si--) if (days[si].pre) { lastScore = String(days[si].pre); break; }
      var gain = firstPre != null && lastPost != null ? lastPost - firstPre : null;
      D.head('تقرير قياس المستوى', 'برنامج غرس – جمعية غراس لتنمية الطفل', 'تاريخ الإصدار: ' + todayH());
      var lvl = ''; for (var i = days.length - 1; i >= 0; i--) if (days[i].lvl) { lvl = days[i].lvl.replace(/^أخرى:\s*/, ''); break; }
      D.boxes([['اسم الطالب', k.name, 0.4], ['المعلم', k.teacher, 0.24], ['الحلقة', k.room ? (/^\d+$/.test(k.room) ? 'قاعة ' + AR(k.room) : k.room) : '—', 0.16], ['المستوى الحالي', lvl || k.level || '—', 0.2]]);
      D.wrap('نضع بين أيديكم تقرير قياس مستوى ابنكم، ويوضّح مدى تمكّنه من مهارات مستواه وما نعمل معه عليه في المدرسة والبيت، شاكرين لكم متابعتكم ودعمكم.', W - 2 * M, 24).forEach(function (l) { D.T(l, W - M, D.y + 14, 24, 500, SOFT); D.y += 40; });
      D.y += 20;
      if (!days.length) {
        D.rr(M, D.y, W - 2 * M, 160, 26, MIST); D.T('لم يُسجَّل تقييم لابنكم بعد', W / 2, D.y + 60, 34, 700, NAVY, 'center'); D.T('سيظهر التقرير هنا بعد أول تقييم من المعلم.', W / 2, D.y + 110, 24, 500, SOFT, 'center');
        return D.pages;
      }
      D.section('ملخص التقدم', 330);
      var top = D.y; D.ring(M + 160, top + 150, 120, lastPost, 10, lastGrade || 'التقدير', lastPost != null && lastPost < 5 ? RED : SKY);
      var tw = 300, th = 130, gx = W - M - tw * 2 - 20, ty = top;
      D.tile(gx + tw + 20, ty, tw, th, lastScore ? AR(lastScore) + '٪' : '—', 'الدرجة', YEL);
      D.tile(gx, ty, tw, th, lastGrade || '—', 'التقدير', SKY);
      D.tile(gx + tw + 20, ty + th + 20, tw, th, mastered ? 'متمكن ✓' : 'قيد التمكّن', 'حالة التمكّن', mastered ? SKY : YEL);
      D.tile(gx, ty + th + 20, tw, th, AR(days.length), 'أيام التقييم', NAVY);
      D.y = top + 2 * th + 40;
      var vt = mastered ? ['ما شاء الله! ابنكم متمكّن من مهارات مستواه، بارك الله فيه وفيكم 🌟', '#E2F5F6', NAVY] : ['ابنكم في طريقه إلى التمكّن بإذن الله، ونعمل معه خطوة بخطوة، ودعمكم في البيت يصنع الفرق 🌱', '#FFF4DC', NAVY];
      D.rr(M, D.y, W - 2 * M, 70, 20, vt[1]); D.T(vt[0], W - M - 26, D.y + 35, 25, 700, vt[2]); D.y += 100;
      var pts = days.filter(function (d) { return gnum(d.post) != null; }).slice(-30).map(function (d) { return { date: d.date, pre: 0, post: gnum(d.post) }; });
      if (pts.length) { D.section('منحنى التقدم اليومي', 360); D.chart(pts); }
      var w = tally(days, 'weak', function (d) { return d.date; }), dt = tally(days, 'detail', function (d) { return d.date; });
      var rmAll = items(last.remedy), rmS = rmAll.filter(function (s) { return s.indexOf('المدرسة: ') === 0; }).map(function (s) { return [s.slice(9)]; }),
        rmH = rmAll.filter(function (s) { return s.indexOf('البيت: ') === 0; }).map(function (s) { return [s.slice(7)]; }),
        rmO = rmAll.filter(function (s) { return s.indexOf('المدرسة: ') !== 0 && s.indexOf('البيت: ') !== 0; }).map(function (s) { return [s.replace(/^أخرى:\s*/, '')]; });
      D.section('المهارات التي نعمل عليها', 120);
      D.chips(dt.length ? dt.map(function (t) { return [t[0]]; }) : (lvl ? [[lvl]] : []), '#E2F5F6');
      if (w.length) { D.section('نقاط تحتاج إلى تقوية', 120); D.chips(w.map(function (t) { return [t[0]]; }), '#FFF4DC'); }
      if (rmS.length || rmO.length) { D.section('الحل المقترح — دور المدرسة 🏫', 120); D.chips(rmS.concat(rmO), '#E8EAF6'); }
      if (rmH.length) { D.section('الحل المقترح — دور البيت 🏠', 120); D.chips(rmH, '#E2F5F6'); }
      D.section('سجل التقييم اليومي', 200);
      D.table([['اليوم', 0.13], ['التاريخ', 0.21], ['المستوى', 0.2], ['الدرجة', 0.11], ['التقدير', 0.13], ['التمكّن', 0.11], ['الحالة', 0.11]],
        days.slice().reverse().map(function (d) { return [d.day, dlab(d.date), (d.lvl || '—').replace(/^أخرى:\s*/, ''), d.pre ? AR(d.pre) + '٪' : '—', d.post || '—', d.post ? 'متمكن' : 'قيد التمكّن', D.stChip(d.post || d.st)]; }));
      D.need(70); D.T('غراس اليوم.. ثمار الغد', W / 2, D.y + 20, 30, 700, SKY, 'center');
      return D.pages;
    });
  }

  /* ================= التقرير العام للمشرف التعليمي ================= */
  // rows: [التاريخ، اليوم، الفصل، المعلم، الحلقة، الطالب، المستوى، التفصيل، الضعف، السبب، العلاج، القبلي، البعدي، التحسن، الحالة، ملاحظات]
  function general(rows, opt) {
    opt = opt || {};
    return start().then(function (D) {
      var R = rows.map(function (r) { return { date: r[0], day: r[1], term: r[2], teacher: r[3], room: r[4], name: r[5], lvl: r[6], detail: r[7], weak: r[8], cause: r[9], remedy: r[10], pre: gnum(r[11]), post: gnum(r[12]), diff: num(r[13]), st: r[14] }; });
      var kid = function (r) { return r.teacher + '|' + r.room + '|' + r.name; };
      var kids = {}, dates = {};
      R.forEach(function (r) { (kids[kid(r)] = kids[kid(r)] || []).push(r); dates[r.date] = 1; });
      var K = Object.keys(kids), dl = Object.keys(dates).sort();
      var cnt = function (st) { return R.filter(function (r) { return r.st === st; }).length; }, up = cnt('تحسن'), eq = cnt('ثابت'), dn = cnt('تراجع'), judged = up + eq + dn;
      D.head('التقرير العام لقياس المستوى', opt.title || 'برنامج غرس – جمعية غراس لتنمية الطفل', 'تاريخ الإصدار: ' + todayH());
      D.boxes([['الفترة', opt.period || (dl.length ? dlab(dl[0]) + ' – ' + dlab(dl[dl.length - 1]) : '—'), 0.5], ['الفصل الدراسي', opt.term || '—', 0.25], ['أعدّه', opt.by || '—', 0.25]]);
      if (!R.length) { D.rr(M, D.y, W - 2 * M, 140, 26, MIST); D.T('لا توجد تقييمات في هذه الفترة', W / 2, D.y + 70, 32, 700, NAVY, 'center'); return D.pages; }
      D.section('المؤشرات العامة', 330);
      var top = D.y; D.ring(M + 140, top + 148, 112, judged ? up / judged * 100 : null, 100, 'نسبة المتحسنين', SKY);
      var tw = 250, th = 130, cols = 3, gx = W - M;
      [[AR(K.length), 'طالبًا مُقيَّمًا', NAVY], [AR(R.length), 'تقييمًا', NAVY], [AR(dl.length), 'يوم تقييم', NAVY],
        [avg(R.map(function (r) { return r.pre; })) == null ? '—' : AR(r1(avg(R.map(function (r) { return r.pre; })))), 'متوسط القبلي', YEL],
        [avg(R.map(function (r) { return r.post; })) == null ? '—' : AR(r1(avg(R.map(function (r) { return r.post; })))), 'متوسط البعدي', SKY],
        [avg(R.map(function (r) { return r.diff; })) == null ? '—' : sgn(avg(R.map(function (r) { return r.diff; }))), 'متوسط التحسن', NAVY]].forEach(function (t, i) {
        var c = i % cols, rw = Math.floor(i / cols); D.tile(gx - (c + 1) * tw - c * 16, top + rw * (th + 16), tw, th, t[0], t[1], t[2]);
      });
      D.y = top + 2 * th + 40;
      var seg = [[up, 'متحسن', SKY], [eq, 'ثابت', YEL], [dn, 'متراجع', RED]], X = W - M, BW = W - 2 * M;
      D.rr(M, D.y, BW, 40, 20, MIST);
      seg.forEach(function (s) { if (!judged || !s[0]) return; var w2 = BW * s[0] / judged; D.x.fillStyle = s[2]; D.x.fillRect(X - w2, D.y, w2, 40); X -= w2; });
      D.y += 66; X = W - M;
      seg.forEach(function (s) { D.rr(X - 26, D.y - 10, 26, 20, 10, s[2]); D.T(s[1] + ': ' + AR(s[0]) + (judged ? ' (' + AR(Math.round(s[0] / judged * 100)) + '٪)' : ''), X - 38, D.y, 22, 700); X -= 330; });
      D.y += 50;
      // المعلمون
      var T = {}, TO = [];
      R.forEach(function (r) { var k = r.teacher + '|' + r.room; if (!T[k]) { T[k] = { t: r.teacher, room: r.room, rows: [], kids: {} }; TO.push(k); } T[k].rows.push(r); T[k].kids[r.name] = 1; });
      D.section('أداء المعلمين', 220);
      D.table([['المعلم', 0.24], ['الحلقة', 0.1], ['الطلاب', 0.09], ['التقييمات', 0.1], ['القبلي', 0.09], ['البعدي', 0.09], ['التحسن', 0.09], ['نسبة المتحسنين', 0.2]],
        TO.map(function (k) { var t = T[k], rs = t.rows, j = rs.filter(function (r) { return r.st; }).length, u = rs.filter(function (r) { return r.st === 'تحسن'; }).length, a = avg(rs.map(function (r) { return r.pre; })), b = avg(rs.map(function (r) { return r.post; })), d = avg(rs.map(function (r) { return r.diff; }));
          return [t.t, t.room ? (/^\d+$/.test(t.room) ? AR(t.room) : t.room) : '—', AR(Object.keys(t.kids).length), AR(rs.length), a == null ? '—' : AR(r1(a)), b == null ? '—' : AR(r1(b)), d == null ? '—' : sgn(d), D.bar(j ? u / j * 100 : 0, 100)]; }));
      var KK = function (r) { return kid(r); };
      D.section('نقاط الضعف (عدد الطلاب)', 200); D.hbars(tally(R, 'weak', KK), K.length, YEL);
      D.section('الأسباب (عدد الطلاب)', 200); D.hbars(tally(R, 'cause', KK), K.length, RED);
      D.section('العلاج المقترح (عدد الطلاب)', 200); D.hbars(tally(R, 'remedy', KK), K.length, SKY);
      D.section('المستويات (عدد الطلاب)', 200); D.hbars(tally(R, 'lvl', KK), K.length, NAVY);
      // يحتاجون متابعة: آخر حالة تراجع أو آخر بعدي أقل من ٥
      var need = K.map(function (k) { var rs = kids[k].slice().sort(function (a, b) { return a.date < b.date ? -1 : 1; }), l = rs[rs.length - 1]; return l; })
        .filter(function (l) { return l.st === 'تراجع' || (l.post != null && l.post < 5); }).sort(function (a, b) { return (a.post == null ? 99 : a.post) - (b.post == null ? 99 : b.post); });
      D.section('طلاب يحتاجون متابعة', 200);
      if (need.length) D.table([['الطالب', 0.3], ['المعلم', 0.22], ['آخر تقييم', 0.2], ['البعدي', 0.1], ['التحسن', 0.08], ['الحالة', 0.1]],
        need.map(function (l) { return [l.name, l.teacher, dlab(l.date), l.post == null ? '—' : AR(l.post), l.diff == null ? '—' : sgn(l.diff), D.stChip(l.st)]; }));
      else { D.rr(M, D.y, W - 2 * M, 70, 20, '#E2F5F6'); D.T('لا يوجد طلاب متراجعون أو دون ٥ في آخر تقييم ✓', W - M - 26, D.y + 35, 24, 700); D.y += 100; }
      D.section('المتابعة اليومية', 200);
      D.table([['اليوم', 0.16], ['التاريخ', 0.26], ['الطلاب المقيَّمون', 0.2], ['متوسط البعدي', 0.16], ['نسبة المتحسنين', 0.22]],
        dl.slice().reverse().map(function (d) { var rs = R.filter(function (r) { return r.date === d; }), j = rs.filter(function (r) { return r.st; }).length, u = rs.filter(function (r) { return r.st === 'تحسن'; }).length, b = avg(rs.map(function (r) { return r.post; }));
          return [rs[0].day, dlab(d), AR(rs.length), b == null ? '—' : AR(r1(b)), D.bar(j ? u / j * 100 : 0, 100)]; }));
      D.need(70); D.T('غراس اليوم.. ثمار الغد', W / 2, D.y + 20, 30, 700, SKY, 'center');
      return D.pages;
    });
  }

  /* ================= PDF ================= */
  function u8(str) { var b = new Uint8Array(str.length); for (var i = 0; i < str.length; i++) b[i] = str.charCodeAt(i) & 255; return b; }
  function jpegBytes(cv) { return u8(atob(cv.toDataURL('image/jpeg', 0.9).split(',')[1])); }
  function buildPdf(pages) {
    var PW = 595.28, PH = 841.89, parts = [], off = 0, xref = [], add = function (b) { if (typeof b === 'string') b = u8(b); parts.push(b); off += b.length; };
    var n = pages.length, kids = [];
    for (var i = 0; i < n; i++) kids.push((3 + i * 3) + ' 0 R');
    add('%PDF-1.4\n%\xE2\xE3\xCF\xD3\n');
    xref[1] = off; add('1 0 obj\n<< /Type /Catalog /Pages 2 0 R >>\nendobj\n');
    xref[2] = off; add('2 0 obj\n<< /Type /Pages /Kids [' + kids.join(' ') + '] /Count ' + n + ' >>\nendobj\n');
    pages.forEach(function (cv, i) {
      var po = 3 + i * 3, co = po + 1, io = po + 2, img = jpegBytes(cv), cs = 'q ' + PW + ' 0 0 ' + PH + ' 0 0 cm /Im0 Do Q';
      xref[po] = off; add(po + ' 0 obj\n<< /Type /Page /Parent 2 0 R /MediaBox [0 0 ' + PW + ' ' + PH + '] /Resources << /XObject << /Im0 ' + io + ' 0 R >> >> /Contents ' + co + ' 0 R >>\nendobj\n');
      xref[co] = off; add(co + ' 0 obj\n<< /Length ' + cs.length + ' >>\nstream\n' + cs + '\nendstream\nendobj\n');
      xref[io] = off; add(io + ' 0 obj\n<< /Type /XObject /Subtype /Image /Width ' + cv.width + ' /Height ' + cv.height + ' /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length ' + img.length + ' >>\nstream\n'); add(img); add('\nendstream\nendobj\n');
    });
    var total = 3 + n * 3, xs = off, t = 'xref\n0 ' + total + '\n0000000000 65535 f \n';
    for (var j = 1; j < total; j++) t += ('0000000000' + xref[j]).slice(-10) + ' 00000 n \n';
    add(t + 'trailer\n<< /Size ' + total + ' /Root 1 0 R >>\nstartxref\n' + xs + '\n%%EOF');
    return new Blob(parts, { type: 'application/pdf' });
  }
  function save(pages, fname) {
    var b = buildPdf(pages); fname = fname + '.pdf';
    return new Promise(function (ok) {
      var file; try { file = new File([b], fname, { type: b.type }); } catch (e) {}
      var dl = function () { var a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = fname; document.body.appendChild(a); a.click(); setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); ok(); }, 1000); };
      if (file && navigator.canShare && /Android|iPhone|iPad/i.test(navigator.userAgent) && navigator.canShare({ files: [file] })) navigator.share({ files: [file], title: fname }).then(ok, dl); else dl();
    });
  }
  // معاينة الصفحات كصور داخل عنصر
  function preview(host, pages) {
    host.innerHTML = '';
    pages.forEach(function (cv) { var im = new Image(); im.src = cv.toDataURL('image/jpeg', 0.85); im.alt = 'صفحة من التقرير'; im.style.cssText = 'display:block;width:100%;height:auto;border-radius:16px;box-shadow:0 14px 40px -24px rgba(40,51,112,.6);margin:0 0 16px;background:#fff'; host.appendChild(im); });
  }
  window.TqRep = { parent: parent, general: general, save: save, preview: preview, dlab: dlab, AR: AR };
})();
