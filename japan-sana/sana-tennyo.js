window.SanaTennyo=(()=>{
 'use strict';
 const key='japan47_sana_tennyo_lv4';
 const locale=new URLSearchParams(location.search).get('lang')||(location.pathname.endsWith('/en.html')?'en':'ja');
 const labels={
  ja:['羽衣天女サナ','購入版で逆引きLv.4の全国47都道府県をノーミスクリア','羽衣天女サナを解放！'],
  en:['Celestial Sana','Full version: clear all 47 prefectures in Find Lv.4 without a mistake.','Celestial Sana unlocked!'],
  'zh-TW':['羽衣天女紗奈','完整版找位置 Lv.4 全國 47 都道府縣零失誤通關','解鎖羽衣天女紗奈！'],
  'zh-CN':['羽衣天女纱奈','完整版找位置 Lv.4 全国 47 都道府县零失误通关','已解锁羽衣天女纱奈！'],
  ko:['선녀 사나','정식판 지도 찾기 Lv.4에서 전국 47개 도도부현을 실수 없이 클리어','선녀 사나가 열렸어요!'],
  es:['Sana celestial','Versión completa: supera las 47 prefecturas en el nivel 4 de búsqueda sin fallos.','¡Sana celestial desbloqueada!']
 };
 const text=labels[locale]||labels.ja;
 const src='tennyo.webp';
 const art={idle:src,idleMotion:src};
 for(const k of ['wave','correct','wrong','think','sleep','clear','cry','lookback','walk','held','presenter','nod'])art[k]='tennyo/'+k+'.webp';
 Object.assign(art,{heldStill:art.held,strollWalk:art.walk,peekBlink:art.nod,spin:'tennyo/spin.webp'});
 const motionOK=()=>!matchMedia('(prefers-reduced-motion: reduce)').matches;
 let warmed=false;
 // Both poses share the SVG clock. Keep the face, hands and body still.
 function tennyoBreeze(){
  const root=svgEl('svg');
  root.setAttribute('width','0');root.setAttribute('height','0');
  root.setAttribute('aria-hidden','true');root.style.position='absolute';
  function add(parent,tag,attrs){
   const el=svgEl(tag);
   for(const [k,v] of Object.entries(attrs))el.setAttribute(k,v);
   parent.append(el);return el;
  }
  function makeSway(id,idle){
   const bounds=idle?{x:'-5%',y:'-5%',width:'110%',height:'110%'}:{x:'0%',y:'0%',width:'100%',height:'100%'};
   const filter=add(root,'filter',{id,'color-interpolation-filters':'sRGB',...bounds});
   return function sway(input,name,period,amplitude,points){
    const map=document.createElement('canvas');map.width=idle?631:362;map.height=idle?832:362;
    const ctx=map.getContext('2d');
    ctx.fillStyle='#808080';ctx.fillRect(0,0,map.width,map.height);
    // Right-aligned portrait in a 235 × 310 frame with 5% margins.
    if(idle)ctx.translate(235*756/310-520+29,38);
    for(const [x,y,rx,ry,color] of points){
     ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);
     const g=ctx.createRadialGradient(0,0,.12,0,0,1);
     g.addColorStop(0,color);g.addColorStop(1,'#808080');
     ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
    }
    add(filter,'feImage',{href:map.toDataURL(),preserveAspectRatio:'none',result:name+'Map'});
    const move=add(filter,'feDisplacementMap',{in:input,in2:name+'Map',xChannelSelector:'R',yChannelSelector:'G',result:name});
    add(move,'animate',{attributeName:'scale',values:[-amplitude,amplitude,-amplitude].join(';'),dur:period,repeatCount:'indefinite',calcMode:'spline',keySplines:'.42 0 .58 1;.42 0 .58 1'});
   }
  }
  const sway=makeSway('sanaPrayerBreeze',false);
  sway('SourceGraphic','veil','3.4s',16,[
   [104,48,53,44,'#cafa80'],[259,48,53,44,'#c91080'],
   [65,114,55,67,'#eece80'],[297,112,55,65,'#ee3280']
  ]);
  sway('veil','locks','2.9s',12,[
   [75,211,69,66,'#e9de80'],[286,207,69,64,'#fd5680']
  ]);
  // Half-resolution coordinates of the tall idle portrait (520 × 756).
  const idleSway=makeSway('sanaIdleBreeze',true);
  idleSway('SourceGraphic','veil','3.4s',16,[
   [145,71,105,70,'#cafa80'],[364,63,103,65,'#c91080'],
   [35,163,82,73,'#e4ce80'],[473,172,91,100,'#ee3280'],
   [44,457,64,79,'#d6eb80'],[486,506,86,91,'#ff3980'],
   [401,590,67,72,'#27de80']
  ]);
  idleSway('veil','locks','2.9s',12,[
   [44,310,56,50,'#e9de80'],[16,369,47,47,'#efaf80'],
   [133,461,49,45,'#d2ec80'],[459,298,72,62,'#fd5680'],
   [482,383,29,60,'#ef2680']
  ]);
  const style=add(root,'style',{});
  style.textContent=`@media(prefers-reduced-motion:no-preference){
   #sanaMap[data-tennyo][href="tennyo/nod.webp"]{filter:url(#sanaPrayerBreeze)}
   #sanaMap[data-tennyo].sana-idle[href="tennyo.webp"]{filter:url(#sanaIdleBreeze)}
  }`;
  document.body.append(root);
 }
 function warm(){
  if(warmed)return;
  warmed=true;
  tennyoBreeze();
  for(const path of new Set(Object.values(art))){const image=new Image();image.src=path}
 }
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
  const card=document.getElementById('completeCard');
  card.classList.toggle('sana-sky-award',pending);
  el.replaceChildren();
  if(!pending)return;
  pending=false;
  warm();
  const preview=new Image();
  preview.alt='';preview.src=art.clear;
  const message=document.createElement('strong');
  message.textContent='✦ '+text[2]+' ✦';
  const action=document.createElement('button');
  action.type='button';
  action.textContent=({ja:'羽衣に着替える',en:'Wear the celestial robe',ko:'날개옷 입기',es:'Vestir el traje celestial','zh-CN':'换上羽衣','zh-TW':'換上羽衣'})[locale]||'Wear the celestial robe';
  action.onclick=()=>{
   document.getElementById('sanaHanger').click();
   const wear=document.getElementById('sanaTennyoLook');
   if(wear&&!wear.disabled){wear.click();action.hidden=true}
  };
  el.append(preview,message,action);
  if(motionOK())preview.onload=()=>{if(el.isConnected&&el.offsetWidth)bloom(preview)};

 }
 function add(list,paid,selected,wear){
  const b=document.createElement('button');
  b.type='button';b.id='sanaTennyoLook';b.className='sana-look sana-maid-look';
  b.setAttribute('aria-pressed',String(selected));b.disabled=!paid||!earned;
  const icon=document.createElement(b.disabled?'span':'img');
  if(b.disabled)icon.className='miko-mystery';
  else{icon.alt='';icon.src=src}
  const label=document.createElement('span'),hint=document.createElement('span');
  label.textContent=b.disabled?"？？？？？":text[0];hint.className='sana-check';
  if(b.disabled)hint.textContent='🔒 '+text[1];
  else SanaMiko.showAchievement(hint,'tennyo',selected);
  b.append(icon,label,hint);b.addEventListener('click',()=>{warm();wear()});list.append(b);
 }
 const svgEl=tag=>document.createElementNS('http://www.w3.org/2000/svg',tag);
 // The same journey token as ordinary walking owns the entire flight.
 function flyAway(img,journey,start,home,phase,place,finish,current){
  const cloud=svgEl('g');
  cloud.setAttribute('pointer-events','none');
  const mist=svgEl('path');
  mist.setAttribute('d','M8 33 Q-9 25 3 12 Q9 5 30 9 Q35 -11 65 -7 Q85 -40 115 -12 Q139 -20 148 2 Q173 -4 182 14 Q207 9 211 25 Q209 40 179 38 L29 38Z');
  mist.setAttribute('fill','#fff6e6');mist.setAttribute('stroke','#e8b563');mist.setAttribute('stroke-width','2');
  const curl=svgEl('path');
  curl.setAttribute('d','M22 22H87C112 22 101 1 89 9Q84 12 89 15M123 26H174');
  curl.setAttribute('stroke','#eac489');curl.setAttribute('stroke-width','3');curl.setAttribute('fill','none');
  cloud.append(mist,curl);
  journey.cleanup=()=>{cloud.remove();img.style.removeProperty('clip-path')};
  const ease=u=>u*u*(3-2*u);
  function frame(now){
   if(!current())return;
   const t=now-start;
   let x=home.x,y=home.y;
   if(t<1100)phase('cry','cry');
   else if(t<2750){
    const u=(t-1100)/1650;
    phase('walk','cry');
    x-=95*Math.sin(Math.PI*u)+110*u;
    y-=(home.y+home.h+20)*u*u;
   }else if(t<7950){
    phase('away','wrong');y=-home.h-20;img.style.opacity='0';
   }else if(t<13950){
    const u=ease(Math.min(1,(t-7950)/1100));
    phase('peek',t>11200&&t<11750?'nod':'think');
    img.style.opacity='1';
    img.style.clipPath='inset(0 0 30% 0) fill-box';
    x=475+15*Math.sin((t-7950)/900);
    y=-340+295*u+5*Math.sin((t-7950)/550);
    if(!cloud.isConnected)img.after(cloud);
    cloud.setAttribute('transform','translate('+(x+6)+' '+(y+195)+') scale(1.08 1)');
   }else if(t<16850){
    if(cloud.isConnected)journey.cleanup();
    img.style.opacity='1';
    const u=ease((t-13950)/2900);
    phase('walk',u<.84?'walk':'wave');
    x=481+(home.x-481)*u-122*Math.sin(u*Math.PI);
    y=-50+(home.y+50)*u;
   }else{finish();return}
   place(x,y);
   journey.frame=requestAnimationFrame(frame);
  }
  journey.frame=requestAnimationFrame(frame);
 }
 // Anchor two silk tails behind the sleeves. Their free ends lag behind the glide.
 let silk;
 function trail(img,moving){
  if(!moving||img.getAttribute("href")!==art.walk||img.style.visibility==='hidden'){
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
 function bloom(target){
  const img=document.getElementById('sanaMap'),map=document.getElementById('jpmap');
  const box=(target||(img.style.visibility==='hidden'?map:img)).getBoundingClientRect();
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
 if(earned){try{if(localStorage.getItem("japan47_sana_look")==="tennyo")warm()}catch(_){}}
 return {flyAway,key,art,text,award,notify,add,trail,bloom,canWear:paid=>paid&&earned};
})();
