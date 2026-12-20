/* واجب اليوم — بطاقة بهوية غرس (مشتركة: بوابة المعلمين + تقارير الموقع العام) */
(function(){
var STAGES=[
 ['الحروف','1c-5FwctXrpi6F9V8WBI0fzxv_3uPrAnP','#FDB515','letters'],
 ['الحركات','1irst-r2w6iUTOMXWXGX_XMhWhPblqWPH','#0AA4AD','harakat'],
 ['المدود','1ugok6zr9JS9McVw_V06wAkhMr02VWC_x','#DE4A52','mudud'],
 ['التنوينات','1GK0TZRqXtE5RJZ-UoEABDfgPWNDqIrAp','#DE4A52','tanwin'],
 ['السكون','1505PP9NRckbObDbgYdy9e7L79oiRN0s-','#283370','sukun'],
 ['الشدات','1vHxBhgXIpjNDnla7znHxthHWT1U0LxRe','#283370','shaddat'],
 ['خاتمة التلاوة','1qRcCa_UV4hmMW2Ta1WyOtgSCAwdZG2EH','#0AA4AD','khatima'],
 ['تمكين التلاوة','16ye9NhJH03Ml3oMRQ9U6ZnXPbYMeVlqR','#DE4A52']];
var SURAHS=[
 ['الفاتحة','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_001.mp3'],
 ['الناس','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_114.mp3'],
 ['الفلق','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_113.mp3'],
 ['الإخلاص','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_112.mp3'],
 ['المسد','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_111.mp3'],
 ['النصر','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_110.mp3'],
 ['الكافرون','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_109.mp3'],
 ['الكوثر','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_108.mp3'],
 ['الماعون','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_107.mp3'],
 ['قريش','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_106.mp3'],
 ['الفيل','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_105.mp3'],
 ['الهمزة','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_104.mp3'],
 ['العصر','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_103.mp3'],
 ['التكاثر','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_102.mp3'],
 ['القارعة','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_101.mp3'],
 ['العاديات','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_100.mp3'],
 ['الزلزلة','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_099.mp3'],
 ['البينة','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_098.mp3'],
 ['القدر','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_097.mp3'],
 ['العلق','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_096.mp3'],
 ['التين','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_095.mp3'],
 ['الشرح','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_094.mp3'],
 ['الضحى','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_093.mp3'],
 ['الليل','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_092.mp3'],
 ['الشمس','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_091.mp3'],
 ['البلد','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_090.mp3'],
 ['الفجر','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_089.mp3'],
 ['الغاشية','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_088.mp3'],
 ['الأعلى','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_087.mp3'],
 ['الطارق','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_086.mp3'],
 ['البروج','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_085.mp3'],
 ['الانشقاق','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_084.mp3'],
 ['المطففين','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_083.mp3'],
 ['الانفطار','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_082.mp3'],
 ['التكوير','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_081.mp3'],
 ['عبس','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_080.mp3'],
 ['النازعات','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_079.mp3'],
 ['النبأ','https://d1.islamhouse.com/data/ar/ih_sounds/chain/Quran_Teacher/Quran_Teacher_Khalifah_Altunijy/Quran_Teacher_Khalifah_Altunijy_078.mp3']];
var SUBJECTS=[
 ['quran','القرآن الكريم','📖','#283370'],
 ['noor','نور البيان',null,'#0AA4AD'],
 ['math','الحساب','🧮','#FDB515'],
 ['tuhfa','تحفة الأطفال','🌿','#DE4A52']];
/* غلاف كتاب المرحلة: رابط lh3 المباشر (Access-Control-Allow-Origin: *) بدل
   drive.google.com/thumbnail الذي يعيد التوجيه بلا CORS فيفشل في Canvas */
var cover=function(stage){var s=STAGES.filter(function(x){return x[0]===stage})[0]||STAGES[0];
 return 'https://lh3.googleusercontent.com/d/'+s[1]+'=w400'};
var normAr=function(s){return String(s==null?'':s).replace(/[\u064B-\u0652\u0670\u0640]/g,'')
 .replace(/[إأآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/\s+/g,' ').trim()};
var findSurah=function(text){var t=' '+normAr(text)+' ';if(t.trim().length<2)return null;
 var best=null;SURAHS.forEach(function(y){var n=normAr(y[0]);
  if(t.indexOf(' سوره '+n+' ')>=0||t.indexOf(' سوره '+n+'-')>=0||t.indexOf(' سوره '+n+':')>=0){if(!best||n.length>normAr(best[0]).length)best=y}});
 if(best)return best;
 SURAHS.forEach(function(y){var n=normAr(y[0]);
  if(t.indexOf(' '+n+' ')>=0||t.indexOf(' '+n+'-')>=0){if(!best||n.length>normAr(best[0]).length)best=y}});
 return best};
var surahOf=function(d){d=d||{};return findSurah(d.surah)||findSurah(d.quran)};
var surahAudio=function(name){var x=findSurah(name);return x?x[1]:''};
var esc=function(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})};
var DAYS=['الأحد','الاثنين','الثلاثاء','الأربعاء','الخميس','الجمعة','السبت'];
function dayLabel(date){if(!date)return'';var d=new Date(date+'T12:00:00');
 try{var s=d.toLocaleDateString('ar-SA-u-ca-islamic',{day:'numeric',month:'long',year:'numeric'}).replace(/\s*(هـ\s*)+$/,'');
  return DAYS[d.getDay()]+' '+s+' هـ'}catch(e){return DAYS[d.getDay()]+' '+date}}
function css(){if(document.getElementById('hwCss'))return;var s=document.createElement('style');s.id='hwCss';
 s.textContent='.hwcard{max-width:640px;margin:0 auto;background:linear-gradient(180deg,#EEF3F8,#fff 30%);border:3px solid #D9E2EE;border-radius:32px;padding:22px 18px;color:#283370;font-family:Ruqiaround,Tahoma,sans-serif;position:relative;overflow:hidden}'
 +'.hwcard:after{content:"⭐";position:absolute;top:10px;inset-inline-start:16px;font-size:20px;opacity:.6}'
 +'.hwbrand{position:absolute;top:14px;left:16px;display:flex;align-items:center;gap:8px;direction:ltr}'
 +'.hwbrand img{height:34px}.hwbrand span{font-size:15px;font-weight:700;color:#283370;white-space:nowrap}'
 +'.hwhead{text-align:center;margin-bottom:16px;padding-top:30px}.hwhead h2{margin:4px 0 0;font-size:34px}'
 +'.hwhead .hwday{display:inline-block;background:#283370;color:#fff;border-radius:999px;padding:3px 18px;font-weight:700;margin-top:6px}'
 +'.hwhead .hwstage{display:inline-block;background:#FDB515;border-radius:999px;padding:3px 18px;font-weight:700;margin-top:6px;margin-inline-start:6px}'
 +'.hwsub{display:flex;gap:14px;background:#fff;border:2px solid #D9E2EE;border-radius:22px;padding:14px;margin-bottom:12px;align-items:flex-start}'
 +'.hwic{flex:none;width:74px;height:74px;border-radius:18px;display:grid;place-items:center;font-size:38px;background:#EEF3F8;overflow:hidden}'
 +'.hwic img{width:100%;height:100%;object-fit:cover}'
 +'.hwsub h3{margin:0 0 4px;font-size:23px}.hwsub p{margin:0;white-space:pre-wrap;line-height:1.9;font-size:17px;color:#333d75}'
 +'.hwmic{background:linear-gradient(135deg,#283370,#0AA4AD);color:#fff;border-radius:22px;padding:16px;text-align:center;font-size:20px;font-weight:700;margin-top:4px}'
 +'.hwaudio{width:100%;max-width:420px;margin-top:8px;height:40px}'
 +'.hwsurah{font-weight:700;color:#0AA4AD}'
 +'.hwfoot{text-align:center;color:#4a5488;font-weight:700;margin-top:12px}';
 document.head.appendChild(s)}
function cardHTML(d,logoBase){css();d=d||{};
 var subs=SUBJECTS.map(function(s){
  var ic=s[0]==='noor'?'<img src="'+cover(d.stage,logoBase)+'" alt="غلاف كتاب نور البيان — '+esc(d.stage||'')+'" onerror="this.outerHTML=\'📘\'">':s[2];
  var sur=s[0]==='quran'?surahOf(d):null;
  var extra=sur?'<p class="hwsurah">🎧 سورة '+esc(sur[0])+' — استمع يا بطل:</p><audio class="hwaudio" controls preload="none" src="'+esc(sur[1])+'"></audio>':'';
  return '<div class="hwsub"><div class="hwic" style="box-shadow:inset 0 0 0 3px '+s[3]+'">'+ic+'</div><div style="flex:1"><h3 style="color:'+s[3]+'">'+s[1]+'</h3><p>'+esc(d[s[0]]||'—')+'</p>'+extra+'</div></div>'}).join('');
 return '<div class="hwcard"><div class="hwbrand">'+(logoBase?'<img src="'+logoBase+'ghars_h.png" alt="غرس" onerror="this.remove()">':'')
  +'<span>غرس GHARS</span></div><div class="hwhead"><h2>واجبات الأبطال 🏆</h2><div><span class="hwday">'+esc(dayLabel(d.date))+'</span><span class="hwstage">مرحلة '+esc(d.stage||'')+'</span></div></div>'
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
 /* الشعار أعلى اليسار بحجم أصغر، و«غرس GHARS» بجواره يمينه بحجم صغير */
 var lw=150,lh=logo?lw*logo.height/logo.width:60;
 if(logo)x.drawImage(logo,70,55,lw,lh);
 x.textAlign='left';x.textBaseline='middle';x.font='700 32px Ruqiaround,Tahoma';x.fillStyle='#283370';
 x.fillText('غرس GHARS',70+(logo?lw+16:0),55+lh/2);
 x.textAlign='center';x.textBaseline='alphabetic';
 x.font='700 76px Ruqiaround,Tahoma';x.fillText('واجبات الأبطال 🏆',W/2,218);
 x.font='700 40px Ruqiaround,Tahoma';x.fillStyle='#0AA4AD';
 x.fillText(dayLabel(d.date)+' — مرحلة '+(d.stage||''),W/2,282);
 var cov=await loadImg(cover(d.stage,logoBase))||await loadImg(cover(d.stage));
 var y=336;
 for(var i=0;i<SUBJECTS.length;i++){var s=SUBJECTS[i];
  x.fillStyle='#fff';round(x,80,y,W-160,178,30);x.fill();
  x.strokeStyle=s[3];x.lineWidth=5;round(x,80,y,W-160,178,30);x.stroke();
  if(s[0]==='noor'&&cov){x.save();round(x,W-260,y+16,150,146,20);x.clip();x.drawImage(cov,W-260,y+16,150,146);x.restore()}
  else{x.font='84px serif';x.fillText(s[2]||'📘',W-185,y+118)}
  x.textAlign='right';x.fillStyle=s[3];x.font='700 48px Ruqiaround,Tahoma';
  x.fillText(s[1],W-300,y+62);
  x.fillStyle='#333d75';x.font='500 38px Ruqiaround,Tahoma';
  var txt=d[s[0]]||'—';/* الاستماع للسورة خاص بالموقع فقط: لا يظهر في الصورة المنزلة */
  wrap(x,txt,W-430).forEach(function(ln,j){x.fillText(ln,W-300,y+118+j*46)});
  x.textAlign='center';y+=190}
 /* التذييل مربوط بأسفل شريط التسجيل بفجوة ثابتة، لا بأسفل الصورة، حتى لا يتداخلا */
 x.fillStyle=g;round(x,80,y,W-160,100,30);x.fill();
 x.fillStyle='#fff';x.font='700 42px Ruqiaround,Tahoma';
 x.fillText('🎙️ يسجل الطالب الدرس تسجيلًا صوتيًا ويرسله على المجموعة',W/2,y+64);
 x.fillStyle='#4a5488';x.font='700 36px Ruqiaround,Tahoma';
 x.fillText('🌱 غراس اليوم.. ثمار الغد',W/2,y+156);
 var a=document.createElement('a');a.download='واجب-اليوم-'+(d.date||'')+'-'+(d.stage||'')+'.png';
 a.href=c.toDataURL('image/png');a.click()}
function round(x,a,b,w,h,r){x.beginPath();x.moveTo(a+r,b);x.arcTo(a+w,b,a+w,b+h,r);x.arcTo(a+w,b+h,a,b+h,r);x.arcTo(a,b+h,a,b,r);x.arcTo(a,b,a+w,b,r);x.closePath()}
window.GharsHw={STAGES:STAGES,SUBJECTS:SUBJECTS,SURAHS:SURAHS,surahAudio:surahAudio,cover:cover,cardHTML:cardHTML,download:download,dayLabel:dayLabel};
})();
