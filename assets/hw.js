/* واجب اليوم — بطاقة بهوية غرس (مشتركة: بوابة المعلمين + تقارير الموقع العام) */
(function(){
var STAGES=[
 ['الحروف','1c-5FwctXrpi6F9V8WBI0fzxv_3uPrAnP','#FDB515'],
 ['الحركات','1irst-r2w6iUTOMXWXGX_XMhWhPblqWPH','#0AA4AD'],
 ['المدود','1ugok6zr9JS9McVw_V06wAkhMr02VWC_x','#DE4A52'],
 ['التنوينات','1GK0TZRqXtE5RJZ-UoEABDfgPWNDqIrAp','#DE4A52'],
 ['السكون','1505PP9NRckbObDbgYdy9e7L79oiRN0s-','#283370'],
 ['الشدات','1vHxBhgXIpjNDnla7znHxthHWT1U0LxRe','#283370'],
 ['خاتمة التلاوة','1qRcCa_UV4hmMW2Ta1WyOtgSCAwdZG2EH','#0AA4AD'],
 ['تمكين التلاوة','16ye9NhJH03Ml3oMRQ9U6ZnXPbYMeVlqR','#DE4A52']];
var SUBJECTS=[
 ['quran','القرآن الكريم','📖','#283370'],
 ['noor','نور البيان',null,'#0AA4AD'],
 ['math','الحساب','🧮','#FDB515'],
 ['tuhfa','تحفة الأطفال','🌿','#DE4A52']];
var cover=function(stage,sz){var s=STAGES.filter(function(x){return x[0]===stage})[0]||STAGES[0];
 return 'https://drive.google.com/thumbnail?id='+s[1]+'&sz=w'+(sz||400)};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function dayLabel(date){if(!date)return'';var d=new Date(date+'T12:00:00');
 try{return DAYS[d.getDay()]+' '+d.toLocaleDateString('ar-SA-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'})+'هـ'}catch(e){return DAYS[d.getDay()]+' '+date}}
function css(){if(document.getElementById('hwCss'))return;var s=document.createElement('style');s.id='hwCss';
 s.textContent='.hwcard{max-width:640px;margin:0 auto;background:linear-gradient(180deg,#EEF3F8,#fff 30%);border:3px solid #D9E2EE;border-radius:32px;padding:22px 18px;color:#283370;font-family:Ruqiaround,Tahoma,sans-serif;position:relative;overflow:hidden}'
 +'.hwcard:before{content:"🌱";position:absolute;top:8px;inset-inline-start:14px;font-size:26px;opacity:.5}'
 +'.hwcard:after{content:"⭐";position:absolute;top:10px;inset-inline-end:16px;font-size:20px;opacity:.6}'
 +'.hwhead{text-align:center;margin-bottom:16px}.hwhead img{height:52px}.hwhead h2{margin:4px 0 0;font-size:34px}'
 +'.hwhead .hwday{display:inline-block;background:#283370;color:#fff;border-radius:999px;padding:3px 18px;font-weight:700;margin-top:6px}'
 +'.hwhead .hwstage{display:inline-block;background:#FDB515;border-radius:999px;padding:3px 18px;font-weight:700;margin-top:6px;margin-inline-start:6px}'
 +'.hwsub{display:flex;gap:14px;background:#fff;border:2px solid #D9E2EE;border-radius:22px;padding:14px;margin-bottom:12px;align-items:flex-start}'
 +'.hwic{flex:none;width:74px;height:74px;border-radius:18px;display:grid;place-items:center;font-size:38px;background:#EEF3F8;overflow:hidden}'
 +'.hwic img{width:100%;height:100%;object-fit:cover}'
 +'.hwsub h3{margin:0 0 4px;font-size:23px}.hwsub p{margin:0;white-space:pre-wrap;line-height:1.9;font-size:17px;color:#333d75}'
 +'.hwmic{background:linear-gradient(135deg,#283370,#0AA4AD);color:#fff;border-radius:22px;padding:16px;text-align:center;font-size:20px;font-weight:700;margin-top:4px}'
 +'.hwfoot{text-align:center;color:#4a5488;font-weight:700;margin-top:12px}';
 document.head.appendChild(s)}
function cardHTML(d,logoBase){css();d=d||{};
 var subs=SUBJECTS.map(function(s){
  var ic=s[0]==='noor'?'<img src="'+cover(d.stage)+'" alt="غلاف كتاب نور البيان — '+esc(d.stage||'')+'" onerror="this.outerHTML=\'📘\'">':s[2];
  return '<div class="hwsub"><div class="hwic" style="box-shadow:inset 0 0 0 3px '+s[3]+'">'+ic+'</div><div><h3 style="color:'+s[3]+'">'+s[1]+'</h3><p>'+esc(d[s[0]]||'—')+'</p></div></div>'}).join('');
 return '<div class="hwcard"><div class="hwhead">'+(logoBase?'<img src="'+logoBase+'ghars_h.png" alt="غرس" onerror="this.remove()">':'')
  +'<h2>واجبات الأبطال 🏆</h2><div><span class="hwday">'+esc(dayLabel(d.date))+'</span><span class="hwstage">مرحلة '+esc(d.stage||'')+'</span></div></div>'
  +subs+'<div class="hwmic">🎙️ يسجل الطالب الدرس تسجيلًا صوتيًا ويرسله على المجموعة</div>'
  +'<div class="hwfoot">🌱 غراس اليوم.. ثمار الغد'+(d.teacher?' — '+esc(d.teacher):'')+'</div></div>'}
/* صورة قابلة للتنزيل 1080×1350 بهوية غرس */
function loadImg(src){return new Promise(function(res){var im=new Image();im.crossOrigin='anonymous';im.onload=function(){res(im)};im.onerror=function(){res(null)};im.src=src})}
function wrap(x,text,maxW){var words=String(text||'—').split(/\s+/),lines=[],cur='';
 words.forEach(function(w){var t=cur?cur+' '+w:w;if(x.measureText(t).width>maxW&&cur){lines.push(cur);cur=w}else cur=t});
 if(cur)lines.push(cur);return lines.slice(0,4)}
async function download(d,logoBase){
 try{await document.fonts.load('700 60px Ruqiaround')}catch(e){}
 var W=1080,H=1350,c=document.createElement('canvas');c.width=W;c.height=H;var x=c.getContext('2d');
 var g=x.createLinearGradient(0,0,W,H);g.addColorStop(0,'#283370');g.addColorStop(1,'#0AA4AD');
 x.fillStyle=g;x.fillRect(0,0,W,H);
 x.fillStyle='#EEF3F8';round(x,36,36,W-72,H-72,48);x.fill();
 x.textAlign='center';x.fillStyle='#283370';
 var logo=logoBase?await loadImg(logoBase+'ghars_h.png'):null;
 if(logo){var lw=300,lh=lw*logo.height/logo.width;x.drawImage(logo,(W-lw)/2,58,lw,lh)}
 x.font='700 76px Ruqiaround,Tahoma';x.fillText('واجبات الأبطال 🏆',W/2,logo?270:170);
 x.font='700 40px Ruqiaround,Tahoma';x.fillStyle='#0AA4AD';
 x.fillText(dayLabel(d.date)+' — مرحلة '+(d.stage||''),W/2,logo?330:235);
 var cov=await loadImg(cover(d.stage,400));
 var y=logo?370:280;
 for(var i=0;i<SUBJECTS.length;i++){var s=SUBJECTS[i];
  x.fillStyle='#fff';round(x,80,y,W-160,178,30);x.fill();
  x.strokeStyle=s[3];x.lineWidth=5;round(x,80,y,W-160,178,30);x.stroke();
  if(s[0]==='noor'&&cov){x.save();round(x,W-260,y+16,150,146,20);x.clip();x.drawImage(cov,W-260,y+16,150,146);x.restore()}
  else{x.font='84px serif';x.fillText(s[2]||'📘',W-185,y+118)}
  x.textAlign='right';x.fillStyle=s[3];x.font='700 48px Ruqiaround,Tahoma';
  x.fillText(s[1],W-300,y+62);
  x.fillStyle='#333d75';x.font='500 38px Ruqiaround,Tahoma';
  wrap(x,d[s[0]],W-430).forEach(function(ln,j){x.fillText(ln,W-300,y+118+j*46)});
  x.textAlign='center';y+=198}
 x.fillStyle=g;round(x,80,y,W-160,104,30);x.fill();
 x.fillStyle='#fff';x.font='700 42px Ruqiaround,Tahoma';
 x.fillText('🎙️ يسجل الطالب الدرس تسجيلًا صوتيًا ويرسله على المجموعة',W/2,y+66);
 x.fillStyle='#4a5488';x.font='700 36px Ruqiaround,Tahoma';
 x.fillText('🌱 غراس اليوم.. ثمار الغد',W/2,H-72);
 var a=document.createElement('a');a.download='واجب-اليوم-'+(d.date||'')+'-'+(d.stage||'')+'.png';
 a.href=c.toDataURL('image/png');a.click()}
function round(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
window.GharsHw={STAGES:STAGES,SUBJECTS:SUBJECTS,cover:cover,cardHTML:cardHTML,download:download,dayLabel:dayLabel};
})();
