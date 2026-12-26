window.SanaTennyo=(()=>{
 'use strict';
 const key='japan47_sana_tennyo_lv4';
 const locale=new URLSearchParams(location.search).get('lang')||(location.pathname.endsWith('/en.html')?'en':'ja');
 const labels={
  ja:['羽衣天女サナ','購入版で逆引きLv.4の全国47都道府県をノーミスクリア','羽衣天女サナを解放！ ハンガーから着替えられます。'],
  en:['Celestial Sana','Full version: clear all 47 prefectures in Find Lv.4 without a mistake.','Celestial Sana unlocked! Tap the hanger to change.'],
  'zh-TW':['羽衣天女紗奈','完整版找位置 Lv.4 全國 47 都道府縣零失誤通關','解鎖羽衣天女紗奈！點選衣架即可換裝。'],
  'zh-CN':['羽衣天女纱奈','完整版找位置 Lv.4 全国 47 都道府县零失误通关','已解锁羽衣天女纱奈！点击衣架即可换装。'],
  ko:['선녀 사나','정식판 지도 찾기 Lv.4에서 전국 47개 도도부현을 실수 없이 클리어','선녀 사나가 열렸어요! 옷걸이를 눌러 갈아입으세요.'],
  es:['Sana celestial','Versión completa: supera las 47 prefecturas en el nivel 4 de búsqueda sin fallos.','¡Sana celestial desbloqueada! Toca la percha para cambiarte.']
 };
 const text=labels[locale]||labels.ja;
 const src='tennyo.webp';
 const art=Object.fromEntries(Object.keys(SanaMiko.art).map(k=>[k,src]));
 let earned=false,pending=false;
 try{earned=localStorage.getItem(key)==='1'}catch(_){}
 function award(run,paid,codes){
  if(earned||!paid||!run||run.sanaTrialAnswers||run.mode!=='reverse'||run.wrong!==0||
     run.correct!==47||run.total!==47||codes.length!==47||run.queue?.length!==47||
     !codes.every(c=>run.answered?.[c]===true&&run.queue.includes(c)))return;
  earned=pending=true;
  try{localStorage.setItem(key,'1')}catch(_){}
 }
 function notify(){
  const el=document.getElementById('sanaTennyoNotice');
  el.hidden=!pending;
  if(pending)el.textContent='✨ '+text[2];
  pending=false;
 }
 function add(list,paid,selected,wear){
  const b=document.createElement('button');
  b.type='button';b.id='sanaTennyoLook';b.className='sana-look sana-maid-look';
  b.setAttribute('aria-pressed',String(selected));b.disabled=!paid||!earned;
  const icon=document.createElement(b.disabled?'span':'img');
  if(b.disabled){icon.className='miko-mystery';const stamp=document.createElement('span');stamp.textContent='NOW PRINTING';icon.append(stamp)}
  else{icon.alt='';icon.src=src}
  const label=document.createElement('span'),hint=document.createElement('span');
  label.textContent=b.disabled?"？？？？？":text[0];hint.className='sana-check';
  if(b.disabled)hint.textContent='🔒 '+text[1];
  else SanaMiko.showAchievement(hint,'tennyo',selected);
  b.append(icon,label,hint);b.addEventListener('click',wear);list.append(b);
 }
 const svgEl=tag=>document.createElementNS('http://www.w3.org/2000/svg',tag);
 // Anchor two silk tails behind the sleeves. Their free ends lag behind the glide.
 let silk;
 function trail(img,moving){
  if(!moving||img.style.visibility==='hidden'){
   if(silk)silk.remove();
   return;
  }
  if(!silk){
   silk=svgEl('g');silk.id='sanaSilk';silk.style.pointerEvents='none';
   for(const color of ['#8ce4ddbb','#ffd1ddcc']){
    const tail=svgEl('path');tail.setAttribute('fill',color);tail.setAttribute('stroke','#ffda84');tail.setAttribute('stroke-width','1.6');silk.append(tail);
   }
  }
  if(!silk.isConnected)img.before(silk);
  const mirror=img.style.scale.startsWith('-')?-1:1;
  const x=+img.getAttribute('x')+118,y=+img.getAttribute('y')+160;
  silk.setAttribute('transform','translate('+x+' '+y+') scale('+mirror+' 1)');
  const t=performance.now()/310;
  for(let i=0;i<2;i++){
   const a=20*Math.sin(t+2*i),b=30*Math.sin(t+2*i-1.7),h=45+i*37;
   silk.children[i].setAttribute('d','M55 3 C110 '+(h+a)+' 144 '+(h-65+b)+' 195 '+(h+b)+' C145 '+(h-40+b)+' 115 '+(h+52+a)+' 55 24Z');
  }
 }
 function bloom(){
  const img=document.getElementById('sanaMap'),map=document.getElementById('jpmap');
  const box=(img.style.visibility==='hidden'?map:img).getBoundingClientRect();
  if(!box.width)return;
  const layer=document.createElement('div');layer.className='sana-gold-bloom';
  layer.style.left=(box.left+box.width*.44)+'px';layer.style.top=(box.top+box.height*.47)+'px';
  document.body.append(layer);
  for(let i=0;i<11;i++){
   const flower=svgEl('svg');flower.setAttribute('viewBox','-12 -12 24 24');
   for(let j=0;j<5;j++){
    const p=svgEl('path');p.setAttribute('d','M0 0 Q-6 -5 -2 -10 L0 -8 L2 -10 Q6 -5 0 0');
    p.setAttribute('transform','rotate('+j*72+')');flower.append(p);
   }
   layer.append(flower);
   const a=i*2.4,d=35+i*5,dx=Math.cos(a)*d,dy=Math.sin(a)*d;
   flower.animate([{opacity:0,transform:'scale(.3)'},{opacity:1,offset:.28,transform:'translate('+dx*.65+'px,'+(dy*.65-22)+'px) rotate(60deg)'},{opacity:0,transform:'translate('+dx+'px,'+(dy+25)+'px) rotate(190deg) scale(.55)'}],{duration:1050+i*28,delay:i*19,fill:'both'});
  }
  setTimeout(()=>layer.remove(),1650);
 }
 return {key,art,text,award,notify,add,trail,bloom,canWear:paid=>paid&&earned};
})();
