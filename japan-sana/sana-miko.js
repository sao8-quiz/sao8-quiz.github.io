// The game supplies its own paid state and canonical list of prefectures.
window.SanaMiko=(()=>{
 'use strict';
 const key='japan47_sana_miko_perfect';
 const locale=new URLSearchParams(location.search).get('lang')||(location.pathname.endsWith('/en.html')?'en':'ja');
 const labels={
  ja:["巫女装束","購入版で逆引きLv.3の全国47都道府県をノーミスクリア",'巫女装束','巫女装束を解放！ ハンガーから着替えられます。','和風メイド服は購入版ですぐに着られます！ さらに秘密の衣装も！','選択中','着替える',"購入版で逆引きLv.3の全国47都道府県をノーミスクリア"],
  en:["Shrine maiden","Full version: clear all 47 prefectures in Find Lv.3 without a mistake.",'Shrine maiden','Shrine maiden outfit unlocked! Tap the hanger to change.','Wear the maid outfit right away in the full version! Plus a secret outfit!','Wearing','Wear',"Full version: clear all 47 prefectures in Find Lv.3 without a mistake."],
  'zh-TW':["巫女服","完整版找位置 Lv.3 全國 47 都道府縣零失誤通關",'巫女服','巫女服已解鎖！點選衣架即可換裝。','購買完整版即可穿上和風女僕裝！ 還有隱藏服裝！','使用中','換裝',"完整版找位置 Lv.3 全國 47 都道府縣零失誤通關"],
  'zh-CN':["巫女服","完整版找位置 Lv.3 全国 47 都道府县零失误通关",'巫女服','巫女服已解锁！点击衣架即可换装。','购买完整版即可穿上和风女仆装！ 还有隐藏服装！','使用中','换装',"完整版找位置 Lv.3 全国 47 都道府县零失误通关"],
  ko:["무녀복","정식판에서 지도 찾기 Lv.3 전국 47개 도도부현을 실수 없이 클리어",'무녀복','무녀복이 열렸어요! 옷걸이를 눌러 갈아입으세요.','정식판에서 메이드복을 바로 입을 수 있어요! 비밀 의상도 있어요!','착용 중','입기',"정식판에서 지도 찾기 Lv.3 전국 47개 도도부현을 실수 없이 클리어"],
  es:["Traje de miko","Versión completa: supera las 47 prefecturas en el nivel 3 de búsqueda sin fallos.",'Traje de miko','¡Traje de miko desbloqueado! Toca la percha para cambiarte.','¡El traje de maid está disponible desde el inicio en la versión completa! ¡Otro traje secreto!','En uso','Usar',"Versión completa: supera las 47 prefecturas en el nivel 3 de búsqueda sin fallos."]
 };
 const text=labels[locale]||labels.ja;
 let earned=false,pending=false,lv3=false;
 try{const saved=localStorage.getItem(key);lv3=saved==='lv3';earned=lv3||saved==='1'}catch(_){}
 const asset=name=>'miko/'+name+'.webp';
 const art={};
 for(const name of ['idle','wave','correct','wrong','think','sleep','clear','cry','lookback','walk','held','presenter'])art[name]=asset(name);
 art.walk+='?v=2';
 Object.assign(art,{idleMotion:art.idle,heldStill:art.held,strollWalk:art.walk,peekBlink:art.think,nod:art.sleep,spin:asset('spin')});
 // Keep the original storage key for players who already earned the outfit.
 function award(run,paid,codes){
  if(!paid||lv3||!run||run.sanaTrialAnswers||run.mode!=='reverseMid')return;
  // A corrected retry in Lv.3 still counts as a miss.
  if(run.wrong!==0||run.correct!==47||run.queue?.length!==47||run.total!==47||codes.length!==47||!run.answered||!Array.isArray(run.queue))return;
  if(!codes.every(c=>run.answered[c]===true&&run.queue.includes(c)))return;
  pending=!earned;
  earned=lv3=true;
  try{localStorage.setItem(key,'lv3')}catch(_){}
 }
 function notify(){
  const el=document.getElementById('sanaMikoNotice');
  el.hidden=!pending;
  if(pending)el.textContent='🌸 '+text[3];
  pending=false;
 }
 const maidHints={"ja": "購入版ですぐに解放", "en": "Included in the full version", "zh-TW": "購買完整版即可解鎖", "zh-CN": "购买完整版即可解锁", "ko": "정식판에서 즉시 해제", "es": "Incluido en la versión completa"};
 const goals={
  ja:{blue:'逆引きLv.1\n全国クリア達成！',violet:'ランダム\n全国クリア達成！',maid:'購入特典・解放済み',miko:'逆引きLv.3全国ノーミスクリア達成！',legacy:'旧条件で解放済み',tennyo:'逆引きLv.4全国ノーミスクリア達成！'},
  en:{blue:'Find Lv.1: all 47 cleared!',violet:'Random: all 47 cleared!',maid:'Full version bonus',miko:'Find Lv.3: all 47 cleared without a mistake!',legacy:'Unlocked under the previous rules',tennyo:'Find Lv.4: all 47 cleared without a mistake!'},
  'zh-TW':{blue:'找位置 Lv.1 全國通關！',violet:'隨機測驗全國通關！',maid:'完整版特典已解鎖',miko:'找位置 Lv.3 全國零失誤通關！',legacy:'已按原條件解鎖',tennyo:'找位置 Lv.4 全國零失誤通關！'},
  'zh-CN':{blue:'找位置 Lv.1 全国通关！',violet:'随机测验全国通关！',maid:'完整版特典已解锁',miko:'找位置 Lv.3 全国零失误通关！',legacy:'已按原条件解锁',tennyo:'找位置 Lv.4 全国零失误通关！'},
  ko:{blue:'지도 찾기 Lv.1 전국 클리어!',violet:'랜덤 퀴즈 전국 클리어!',maid:'정식판 특전 해제 완료',miko:'지도 찾기 Lv.3 전국 무실수 클리어!',legacy:'이전 조건으로 해제 완료',tennyo:'지도 찾기 Lv.4 전국 무실수 클리어!'},
  es:{blue:'Búsqueda N. 1: ¡47 de 47!',violet:'Aleatorio: ¡47 de 47!',maid:'Extra de la versión completa',miko:'Búsqueda N. 3: ¡47 de 47 sin fallos!',legacy:'Desbloqueado con las reglas anteriores',tennyo:'Búsqueda N. 4: ¡47 de 47 sin fallos!'}
 };
 function showAchievement(hint,outfit,selected){
  const goal=document.createElement('span');
  goal.className='sana-achievement';
  goal.textContent='✓ '+(goals[locale]||goals.ja)[outfit];
  hint.replaceChildren(goal,text[selected?5:6]);
 }
 function add(list,paid,selected,wear){
  const locked=!paid||!earned;
  const b=document.createElement('button');
  b.type='button';b.id='sanaMikoLook';b.className='sana-look sana-maid-look';
  b.setAttribute('aria-pressed',String(selected));b.disabled=locked;
  const icon=document.createElement(locked?'span':'img');
  if(locked){icon.className='miko-mystery';icon.setAttribute('aria-hidden','true')}
  else{icon.alt='';icon.src=art.idle}
  const label=document.createElement('span'),hint=document.createElement('span');
  label.textContent=locked?text[0]:text[2];hint.className='sana-check';
  if(locked)hint.textContent='🔒 '+text[1];
  else showAchievement(hint,lv3?'miko':'legacy',selected);
  b.append(icon,label,hint);
  b.addEventListener('click',()=>{if(!locked)wear()});
  list.append(b);
 }
 return {key,art,text,maidHint:maidHints[locale]||maidHints.ja,award,notify,add,showAchievement,canWear:paid=>paid&&earned};
})();
