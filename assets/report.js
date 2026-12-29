/* تقرير إتقان الحروف بهوية غرس — يُستخدم في صفحة أولياء الأمور وبوابة المعلمين */
function drawGharsReport(o){
  var F=o.font||'Ruqi';
  // رسومات الهوية (الأيقونات وشريط العنوان وشريط الرسومات) من موقع البرنامج
  var idn=window.GharsID?Promise.resolve():new Promise(function(ok,no){var s=document.createElement('script');s.src='https://ghars-sa.github.io/gharssa/assets/ghars-id.js?v=2';s.onload=ok;s.onerror=no;document.head.appendChild(s);});
  return Promise.all([idn,document.fonts.load('700 40px "'+F+'"'),document.fonts.load('500 30px "'+F+'"')]).then(function(){
    var G=window.GharsID,L=o.letters,mk=o.marks,ok=0,no=0;mk.forEach(function(v){if(v===1)ok++;else if(v===0)no++;});
    var W=1240,H=540+Math.ceil(L.length/7)*174+20+110+60+90,cv=document.createElement('canvas');cv.width=W;cv.height=H;var x=cv.getContext('2d');x.direction='rtl';
    var NAVY='#283370',SKY='#0AA4AD',RED='#DE4A52',YEL='#FDB515',MIST='#EEF3F8';
    var rr=function(X,Y,w,h,r,fill,stroke,lw){x.beginPath();x.moveTo(X+r,Y);x.arcTo(X+w,Y,X+w,Y+h,r);x.arcTo(X+w,Y+h,X,Y+h,r);x.arcTo(X,Y+h,X,Y,r);x.arcTo(X,Y,X+w,Y,r);x.closePath();if(fill){x.fillStyle=fill;x.fill();}if(stroke){x.strokeStyle=stroke;x.lineWidth=lw||2;x.stroke();}};
    var T=function(t,X,Y,size,col,w,al){x.font=(w||700)+' '+size+'px "'+F+'"';x.fillStyle=col;x.textAlign=al||'right';x.fillText(t,X,Y);};
    x.fillStyle='#fff';x.fillRect(0,0,W,H);
    var gh=o.gheras,gs=o.ghars;
    G.head(x,{W:W,M:80,title:'تقرير إتقان الحروف',sub:'برنامج غرس – جمعية غراس لتنمية الطفل',date:new Date().toLocaleDateString('ar-SA-u-ca-gregory-nu-latn',{year:'numeric',month:'long',day:'numeric'}),gheras:gh,ghars:gs,font:'"'+F+'"',icon:'alef'});
    G.card(x,80,204,W-160,186,SKY,'#fff',4,30);
    T('البطل: '+o.name,W-120,284,46,NAVY);T('المعلم: '+o.teacher,W-120,346,30,'#4a5488',500);
    var pct=L.length?ok/L.length:0,cx=230,cy=297,R=66;
    x.lineWidth=20;x.strokeStyle=MIST;x.beginPath();x.arc(cx,cy,R,0,Math.PI*2);x.stroke();
    x.strokeStyle=SKY;x.lineCap='round';x.beginPath();x.arc(cx,cy,R,-Math.PI/2,-Math.PI/2+Math.PI*2*pct);x.stroke();x.lineCap='butt';
    T(Math.round(pct*100)+'%',cx,cy+14,40,NAVY,700,'center');
    var cw=320,cg=24;G.ribbon(x,W/2+cg/2,420,cw,82,SKY);T('أتقن: '+ok,W/2+cg/2+cw/2,472,32,'#fff',700,'center');G.ribbon(x,W/2-cg/2-cw,420,cw,82,RED);T('لم يتقن بعد: '+no,W/2-cg/2-cw/2,472,32,'#fff',700,'center');
    var cols=7,gx=24,tw=(W-160-gx*(cols-1))/cols,th=150,top=540;
    L.forEach(function(Lt,i){var r=Math.floor(i/cols),k=i%cols,X=W-80-tw-(k*(tw+gx)),Y=top+r*(th+gx),v=mk[i];
      rr(X,Y,tw,th,24,v===1?SKY:v===0?RED:'#fff',v===1||v===0?null:'#D9E2EE',3);
      var col=v===1||v===0?'#fff':NAVY;T(Lt,X+tw/2,Y+(Lt.length>3?86:92),Lt.length>3?44:64,col,700,'center');
      T(v===1?'أتقن ✓':v===0?'لم يتقن':'—',X+tw/2,Y+132,24,col,500,'center');});
    var endY=top+Math.ceil(L.length/cols)*(th+gx);
    var msg=ok===L.length?'ما شاء الله! أتقن جميع الحروف، بارك الله فيه وجعله من أهل القرآن.':ok>=L.length*0.7?'أداء رائع! نسأل الله أن يتمّ عليه إتقان بقية الحروف.':'بداية طيبة، ومع التدريب في البيت سيتقن الحروف بإذن الله.';
    G.card(x,80,endY+20,W-160,110,YEL,'#FFF9EA',4,28);G.icon(x,ok===L.length?'cup':'sprout',W-140,endY+75,62,NAVY);T(msg,W/2-30,endY+85,30,NAVY,700,'center');
    G.strip(x,W,H-94,84);
    return cv;
  });
}
function loadImg(src){return new Promise(function(ok,no){var i=new Image();i.onload=function(){ok(i)};i.onerror=no;i.src=src;});}

/* كليشة التقارير المفتوحة في صفحة مستقلة (تقييم المعلمين والخدمات المساندة): الشعاران أعلى اليسار، والعنوان يمينًا، وشريط الرسومات أسفل الصفحة */
function gharsPage(base,title,sub,date){
  var A=base+'assets/',rb='url("data:image/svg+xml,'+encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 600 100" preserveAspectRatio="none"><path fill="#283370" d="M40 4C78-2 92 8 160 7 300 6 430-3 545 2c38 1 57 20 55 52-3 36-28 49-62 45C430 90 300 95 76 97 28 100 1 82 0 50 0 22 14 7 40 4z"/></svg>')+'")';
  return{css:'@font-face{font-family:Ruqiaround;src:url("'+A+'fonts/Ruqiaround-Bold.otf") format("opentype");font-weight:700}@font-face{font-family:Ruqiaround;src:url("'+A+'fonts/Ruqiaround-Medium.otf") format("opentype");font-weight:500}'
    +'body{font-family:Ruqiaround,Tahoma,Arial,sans-serif!important;-webkit-print-color-adjust:exact;print-color-adjust:exact}'
    +'.gh{display:flex;justify-content:space-between;align-items:center;gap:16px;padding:26px 28px 0}.gt{display:inline-flex;align-items:center;background:'+rb+' center/100% 100% no-repeat;color:#fff;margin-right:30px;padding:9px 40px 11px 30px;min-height:54px}.gt i{width:64px;height:64px;flex:none;margin:-8px -72px -8px 14px;border-radius:52% 48% 55% 45%/48% 54% 46% 52%;background:#FDB515 url('+A+'img/id-cert.svg) center/40px no-repeat}.gt h1{margin:0;font-size:25px;line-height:1.35}'
    +'.gl{display:flex;align-items:center;gap:14px;flex:none}.gl img{width:115px;height:auto;display:block}.gl img+img{width:109px;border-right:1px solid #D9E2EE;padding-right:14px;box-sizing:border-box}.gs{display:flex;justify-content:space-between;flex-wrap:wrap;gap:4px 16px;padding:8px 102px 0 28px;font-size:15px;color:#4a5488}.gs b{color:#0AA4AD}.gf{height:52px;background:url('+A+'img/id-strip.svg?v=1) center/794px 52px repeat-x;margin:0 0 6px}'
    +'@media(max-width:640px){.gh{flex-direction:column-reverse;align-items:stretch}.gl{justify-content:flex-end}.gs{padding-right:28px}}',
    head:'<div class="gh"><div class="gt"><i></i><h1>'+title+'</h1></div><div class="gl"><img src="'+A+'img/gheras_h.png" alt="جمعية غراس لتنمية الطفل"><img src="'+A+'img/ghars_h.png" alt="برنامج غرس"></div></div><div class="gs"><span>'+sub+'</span><b>'+date+'</b></div>',foot:'<div class="gf"></div>'};
}
