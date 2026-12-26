// The game supplies its own paid state and canonical list of prefectures.
window.SanaMiko=(()=>{
 'use strict';
 const key='japan47_sana_miko_perfect';
 const locale=new URLSearchParams(location.search).get('lang')||(location.pathname.endsWith('/en.html')?'en':'ja');
 const labels={
  ja:['シークレット衣装','購入版で47都道府県をノーミスクリア','巫女服','巫女服を解放！ ハンガーから着替えられます。','さらに秘密の衣装も！','選択中','着替える'],
  en:['Secret outfit','Clear all 47 prefectures without mistakes in the full version.','Shrine maiden','Shrine maiden outfit unlocked! Tap the hanger to change.','Plus a secret outfit!','Wearing','Wear'],
  'zh-TW':['隱藏服裝','在完整版中一次答對全部47都道府縣，零失誤','巫女服','巫女服已解鎖！點選衣架即可換裝。','還有隱藏服裝！','使用中','換裝'],
  'zh-CN':['隐藏服装','在完整版中一次答对全部47都道府县，零失误','巫女服','巫女服已解锁！点击衣架即可换装。','还有隐藏服装！','使用中','换装'],
  ko:['비밀 의상','정식판에서 47개 도도부현을 실수 없이 클리어','무녀복','무녀복이 열렸어요! 옷걸이를 눌러 갈아입으세요.','비밀 의상도 있어요!','착용 중','입기'],
  es:['Traje secreto','Completa las 47 prefecturas sin errores en la versión completa.','Traje de miko','¡Traje de miko desbloqueado! Toca la percha para cambiarte.','¡Otro traje secreto!','En uso','Usar']
 };
 const text=labels[locale]||labels.ja;
 let earned=false,pending=false;
 try{earned=localStorage.getItem(key)==='1'}catch(_){}
 const asset=name=>'miko/'+name+'.webp';
 const art={};
 for(const name of ['idle','wave','correct','wrong','think','sleep','clear','cry','lookback','walk','held','presenter'])art[name]=asset(name);
 art.walk+='?v=2';
 Object.assign(art,{idleMotion:art.idle,heldStill:art.held,strollWalk:art.walk,peekBlink:art.think,nod:art.sleep,spin:art.lookback});
 function award(run,paid,codes,modes){
  if(!paid||earned||!run||run.sanaTrialAnswers||!modes.includes(run.mode))return;
  if(run.wrong!==0||run.correct!==47||run.total!==47||run.streak!==47||codes.length!==47)return;
  if(!run.answered||!Array.isArray(run.queue)||run.queue.length!==47||
   !codes.every(c=>run.answered[c]===true&&run.queue.includes(c)))return;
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
