// The game supplies its own paid state and canonical list of prefectures.
window.SanaMiko=(()=>{
 'use strict';
 const key='japan47_sana_miko_perfect';
 const locale=new URLSearchParams(location.search).get('lang')||(location.pathname.endsWith('/en.html')?'en':'ja');
 const labels={
  ja:["巫女サナ","購入版で逆引きLv.4を全国クリア（ミスありでもOK）",'巫女服','巫女服を解放！ ハンガーから着替えられます。','さらに秘密の衣装も！','選択中','着替える',"逆引きLv.4で全国クリア\n巫女サナを解放！\nミスありでもOK"],
  en:["Miko Sana","Full version: clear all 47 prefectures in Find Lv.4. Mistakes are OK!",'Shrine maiden','Shrine maiden outfit unlocked! Tap the hanger to change.','Plus a secret outfit!','Wearing','Wear',"Unlock Miko Sana by clearing all 47 prefectures in Find Lv.4. Mistakes are OK!"],
  'zh-TW':["巫女紗奈","完整版找位置 Lv.4 全國 47 都道府縣通關（答錯也可以）",'巫女服','巫女服已解鎖！點選衣架即可換裝。','還有隱藏服裝！','使用中','換裝',"找位置 Lv.4 全國 47 都道府縣通關即可解鎖巫女紗奈！答錯也可以。"],
  'zh-CN':["巫女纱奈","完整版找位置 Lv.4 全国 47 都道府县通关（答错也可以）",'巫女服','巫女服已解锁！点击衣架即可换装。','还有隐藏服装！','使用中','换装',"找位置 Lv.4 全国 47 都道府县通关即可解锁巫女纱奈！答错也可以。"],
  ko:["무녀 사나","정식판에서 지도 찾기 Lv.4 전국 47개 도도부현 클리어 (실수해도 OK)",'무녀복','무녀복이 열렸어요! 옷걸이를 눌러 갈아입으세요.','비밀 의상도 있어요!','착용 중','입기',"지도 찾기 Lv.4에서 전국 47개 도도부현을 클리어하면 무녀 사나가 열려요! 실수해도 괜찮아요."],
  es:["Sana de miko","Versión completa: supera las 47 prefecturas en el nivel 4 de búsqueda. Se permiten errores.",'Traje de miko','¡Traje de miko desbloqueado! Toca la percha para cambiarte.','¡Otro traje secreto!','En uso','Usar',"Desbloquea a Sana de miko al completar las 47 prefecturas en el nivel 4 de búsqueda. ¡Puedes cometer errores!"]
 };
 const text=labels[locale]||labels.ja;
 let earned=false,pending=false;
 try{earned=localStorage.getItem(key)==='1'}catch(_){}
 const asset=name=>'miko/'+name+'.webp';
 const art={};
 for(const name of ['idle','wave','correct','wrong','think','sleep','clear','cry','lookback','walk','held','presenter'])art[name]=asset(name);
 art.walk+='?v=2';
 Object.assign(art,{idleMotion:art.idle,heldStill:art.held,strollWalk:art.walk,peekBlink:art.think,nod:art.sleep,spin:art.lookback});
 // Keep the original storage key for players who already earned the outfit.
 function award(run,paid,codes){
  if(!paid||earned||!run||run.sanaTrialAnswers||run.mode!=='reverse')return;
  // Lv.4 requeues missed questions, so a nationwide run may exceed 47 attempts.
  if(run.total!==47||codes.length!==47||!run.answered||!Array.isArray(run.queue))return;
  if(!codes.every(c=>run.answered[c]===true&&run.queue.includes(c)))return;
  pending=earned=true;
  try{localStorage.setItem(key,'1')}catch(_){}
 }
 function notify(){
  const el=document.getElementById('sanaMikoNotice');
  el.hidden=!pending;
  if(pending)el.textContent='🌸 '+text[3];
  pending=false;
 }
 function add(list,paid,selected,wear){
  const locked=!paid||!earned;
  const b=document.createElement('button');
  b.type='button';b.id='sanaMikoLook';b.className='sana-look sana-maid-look';
  b.setAttribute('aria-pressed',String(selected));b.disabled=locked;
  const icon=document.createElement(locked?'span':'img');
  if(locked){icon.className='miko-mystery';icon.textContent='？';icon.setAttribute('aria-hidden','true')}
  else{icon.alt='';icon.src=art.idle}
  const label=document.createElement('span'),hint=document.createElement('span');
  label.textContent=locked?text[0]:text[2];hint.className='sana-check';
  hint.textContent=locked?'🔒 '+text[1]:selected?'✓ '+text[5]:text[6];
  b.append(icon,label,hint);
  b.addEventListener('click',()=>{if(!locked)wear()});
  list.append(b);
 }
 return {key,art,text,award,notify,add,canWear:paid=>paid&&earned};
})();
