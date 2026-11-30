// Kimya modülü — kullanıcı tarafından sağlanan ders fotoğraflarındaki kelimeler.
window.CHEMISTRY_WORDS = [["das Laborgerät","laboratuvar cihazı / aracı","Laborgeräte"],["das Becherglas","beher (laboratuvar bardağı)","Laborgeräte","die Bechergläser"],["der Messzylinder","dereceli silindir","Laborgeräte"],["das Reagenzglas","deney tüpü","Laborgeräte","die Reagenzgläser"],["die Reagenzglasklammer","deney tüpü maşası / tutacağı","Laborgeräte","die Reagenzglasklammern"],["der Reagenzglasständer","deney tüpü standı","Laborgeräte"],["die Pipette","pipet","Laborgeräte","die Pipetten"],["das Pistill","havaneli tokmağı","Laborgeräte","die Pistille"],["der Mörser","havan","Laborgeräte"],["der Trichter","huni","Laborgeräte"],["die Spritzflasche","yıkama / püskürtme şişesi","Laborgeräte","die Spritzflaschen"],["der Rundkolben","yuvarlak dipli balon","Laborgeräte"],["der Korkring","mantar halka","Laborgeräte","die Korkringe"],["der Spatel","spatül","Laborgeräte"],["der Erlenmeyerkolben","Erlenmeyer balonu","Laborgeräte"],["der Stopfen","tıpa","Laborgeräte"],["der Haargummi","saç lastiği","Sicherheit und Feuer","die Haargummis"],["die Sicherheit","güvenlik","Sicherheit und Feuer","die Sicherheiten"],["das Feuerzeug","çakmak","Sicherheit und Feuer","die Feuerzeuge"],["die Kerze","mum","Sicherheit und Feuer","die Kerzen"],["das Streichholz","kibrit çöpü","Sicherheit und Feuer","die Streichhölzer"],["die Streichholzschachtel","kibrit kutusu","Sicherheit und Feuer","die Streichholzschachteln"],["die Flamme","alev","Sicherheit und Feuer","die Flammen"],["anzünden","yakmak / tutuşturmak","Sicherheit und Feuer"],["brennen","yanmak","Sicherheit und Feuer"],["auspusten","üfleyerek söndürmek","Sicherheit und Feuer"],["die Tiegelzange","pota maşası","Sicherheit und Feuer","die Tiegelzangen"],["verbrennen","yanmak; yakmak / yakılarak tüketmek","Sicherheit und Feuer"],["die Asche","kül","Sicherheit und Feuer"],["der Rauch","duman","Sicherheit und Feuer"],["löschen","söndürmek","Sicherheit und Feuer"],["das Feuer","ateş; yangın","Sicherheit und Feuer"],["heiß","sıcak (çok sıcak)","Temperatur"],["kalt","soğuk","Temperatur"],["die Temperatur","sıcaklık / ısı","Temperatur","die Temperaturen"],["das Thermometer","termometre","Temperatur","die Thermometer"],["der Meniskus","menisküs; sıvı yüzeyinin eğriliği","Messen und Beobachten","die Menisken"],["zerdrücken","ezmek","Experimentieren"],["schließen","kapatmak","Experimentieren"],["schütteln","sallamak / çalkalamak","Experimentieren"],["der Zucker","şeker","Experimentieren"],["der Puderzucker","pudra şekeri","Experimentieren"],["das Wasser","su","Experimentieren"],["°C (Grad Celsius)","Santigrat derece","Temperatur"]];
(function(){
 const KEY='chemistry';
 const words=()=>window.CHEMISTRY_WORDS||[];
 const esc=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
 function progress(){
  if(!data.moduleProgress)data.moduleProgress={};
  if(!data.moduleProgress[KEY])data.moduleProgress[KEY]={known:[],missed:[],index:0,mode:'cards',category:'all',answered:0,correct:0,quizIndex:0,revealed:false};
  const p=data.moduleProgress[KEY];
  ['known','missed'].forEach(k=>{if(!Array.isArray(p[k]))p[k]=[]});
  return p;
 }
 function list(p,modeOverride){
  const mode=modeOverride||p.mode;
  let a=words().map((w,i)=>({id:'chem_'+i,word:w[0],tr:w[1],group:w[2],plural:w[3]||'',i}));
  if(p.category!=='all')a=a.filter(w=>w.group===p.category);
  if(mode==='missed')a=a.filter(w=>p.missed.includes(w.id));
  return a;
 }
 function current(p){const a=list(p);if(!a.length)return null;p.index=Math.max(0,Math.min(Number(p.index)||0,a.length-1));return a[p.index]}
 function button(label,call,cls='secondary'){return '<button class="'+cls+'" onclick="'+call+'">'+label+'</button>'}
 function remember(p,id,ok){
  p.answered++;
  if(ok){if(!p.known.includes(id))p.known.push(id);p.missed=p.missed.filter(x=>x!==id);p.correct++}
  else{p.missed=p.missed.filter(x=>x!==id);p.missed.push(id);p.known=p.known.filter(x=>x!==id)}
  p.revealed=false;save();
 }
 window.chemistryModule=function(){
  const p=progress(),all=words(),w=current(p),groups=['all',...Array.from(new Set(all.map(x=>x[2])))];
  const pct=all.length?Math.round(p.known.length/all.length*100):0;
  const groupOptions=groups.map(g=>'<option value="'+esc(g)+'" '+(p.category===g?'selected':'')+'>'+(g==='all'?'Tüm başlıklar':esc(g))+'</option>').join('');
  const header='<section class="panel"><div class="row between"><div><span class="tag">ÖZEL KONU MODÜLÜ</span><h2>⚗️ Kimya</h2><p class="muted">Laboratuvar araçları, deneyler, ateş ve sıcaklık</p></div><span class="pill">'+all.length+' terim</span></div><div class="row between"><b>'+p.known.length+' / '+all.length+' öğrenildi</b><span class="tiny muted">%'+pct+'</span></div><div class="bar"><span style="width:'+pct+'%"></span></div><p class="tiny muted">Tekrar listesi: '+p.missed.length+' · Çalışılan soru: '+p.answered+' · Doğru cevap: '+p.correct+'</p><label>Konu başlığı<select onchange="chemistrySetCategory(this.value)">'+groupOptions+'</select></label><div class="row">'+button('🃏 Kelime kartları',"chemistrySetMode('cards')",p.mode==='cards'?'':'secondary')+button('✍️ Yazma',"chemistrySetMode('write')",p.mode==='write'?'':'secondary')+button('✅ Test',"chemistrySetMode('quiz')",p.mode==='quiz'?'':'secondary')+button('🔁 Tekrar listesi',"chemistrySetMode('missed')",p.mode==='missed'?'':'secondary')+'</div></section>';
  if(p.mode==='quiz'){
   const q=quizItem(p),opts=quizOptions(p,q);
   return header+'<section class="panel"><h3>Çoktan seçmeli test</h3><p class="muted">Türkçe anlamın Almancasını seç. İsimlerde artikel de cevabın parçasıdır.</p><div class="topic"><b>'+esc(q.tr)+'</b></div><div class="options">'+opts.map(x=>'<button onclick="chemistryAnswer(\''+x.id+'\')">'+esc(x.word)+'</button>').join('')+'</div><div id="chemistryQuizFeedback"></div><div class="row">'+button('Yeni soru','chemistryNewQuestion()')+'</div></section>';
  }
  if(!w)return header+'<section class="panel"><h3>Tekrar listen boş 🎉</h3><p>Yanlış cevapladığın kelimeler burada birikir.</p></section>';
  const position=p.index+1,total=list(p).length;
  if(p.mode==='cards')return header+'<section class="panel"><div class="row between"><span class="pill">'+esc(w.group)+'</span><span class="tiny muted">'+position+' / '+total+'</span></div><div class="card" onclick="chemistryReveal()"><div class="big">'+esc(w.word)+'</div>'+(p.revealed?'<div class="sub">'+esc(w.tr)+'</div>'+(w.plural?'<p class="tiny muted">Çoğul: '+esc(w.plural)+'</p>':''):'<div class="sub">Türkçe anlamı görmek için karta dokun</div>')+'</div><div class="row">'+button(p.revealed?'Anlamı gizle':'Türkçesini göster','chemistryReveal()')+button('← Önceki','chemistryMove(-1)')+button('Sonraki →','chemistryMove(1)','')+'</div><div class="row" style="margin-top:12px">'+button('✓ Öğrendim','chemistryMark(true)','')+button('↻ Tekrar etmeliyim','chemistryMark(false)')+'</div></section>';
  return header+'<section class="panel"><h3>Almancasını yaz</h3><p class="muted">Türkçe karşılığı Almanca yaz. İsimlerde doğru artikeli de seç.</p><div class="topic"><b>'+esc(w.tr)+'</b><p class="tiny muted">'+esc(w.group)+'</p></div><div class="row">'+['der','die','das'].map(a=>button(a,"chemistryInsertArticle('"+a+"')")).join('')+'</div><input id="chemistryAnswer" placeholder="Almanca cevap" autocomplete="off" onkeydown="if(event.key==='Enter')chemistryCheckWrite()"><div class="row" style="margin-top:10px">'+button('Kontrol et','chemistryCheckWrite()','')+button('Cevabı göster','chemistryShowAnswer()')+button('Sonraki →','chemistryMove(1)')+'</div><div id="chemistryFeedback"></div></section>';
 };
 window.chemistrySetMode=function(mode){const p=progress();p.mode=mode;p.index=0;p.revealed=false;save();render()};
 window.chemistrySetCategory=function(category){const p=progress();p.category=category;p.index=0;p.revealed=false;save();render()};
 window.chemistryReveal=function(){const p=progress();p.revealed=!p.revealed;render()};
 window.chemistryMove=function(delta){const p=progress(),a=list(p);if(!a.length)return;p.index=(p.index+delta+a.length)%a.length;p.revealed=false;save();render()};
 window.chemistryMark=function(ok){const p=progress(),w=current(p);if(!w)return;remember(p,w.id,ok);const a=list(p);p.index=a.length?Math.min(p.index,a.length-1):0;save();render()};
 window.chemistryInsertArticle=function(article){const el=document.getElementById('chemistryAnswer');if(el){el.value=article+' '+el.value.replace(/^(der|die|das)\s+/i,'');el.focus()}};
 window.chemistryCheckWrite=function(){
  const p=progress(),w=current(p),el=document.getElementById('chemistryAnswer');if(!w||!el)return;
  const answer=el.value.trim().toLocaleLowerCase('de'),target=w.word.toLocaleLowerCase('de');
  const noun=/^(der|die|das)\s/.test(target),ok=noun?answer===target:answer===target;
  remember(p,w.id,ok);
  const feedback=document.getElementById('chemistryFeedback');
  if(feedback)feedback.innerHTML='<div class="feedback '+(ok?'goodtext':'badtext')+'">'+(ok?'✓ Doğru!':'✗ Doğru cevap: <b>'+esc(w.word)+'</b>')+' — '+esc(w.tr)+'</div>';
 };
 window.chemistryShowAnswer=function(){const p=progress(),w=current(p),el=document.getElementById('chemistryFeedback');if(el&&w)el.innerHTML='<div class="feedback">Doğru cevap: <b>'+esc(w.word)+'</b></div>'};
 function quizItem(p){const a=list(p,'cards');if(!a.length)return {id:'',word:'',tr:'Bu başlıkta kelime yok'};return a[(p.quizIndex||0)%a.length]}
 function quizOptions(p,q){
  const a=list(p,'cards').filter(x=>x.id!==q.id);
  const distractors=a.slice().sort((x,y)=>x.i-y.i).filter((x,i)=>i%Math.max(1,Math.floor(a.length/3))===((p.quizIndex||0)%Math.max(1,Math.floor(a.length/3)))).slice(0,3);
  return [q,...distractors].sort((x,y)=>x.word.localeCompare(y.word,'de'));
 }
 window.chemistryNewQuestion=function(){const p=progress(),a=list(p,'cards');p.quizIndex=a.length?(p.quizIndex+1)%a.length:0;save();render()};
 window.chemistryAnswer=function(id){
  const p=progress(),q=quizItem(p);if(!q.id)return;
  const ok=id===q.id;remember(p,q.id,ok);const el=document.getElementById('chemistryQuizFeedback');
  if(el)el.innerHTML='<div class="feedback '+(ok?'goodtext':'badtext')+'">'+(ok?'✓ Doğru!':'✗ Doğru cevap: <b>'+esc(q.word)+'</b>')+' — '+esc(q.tr)+'</div>';
 };
})();
