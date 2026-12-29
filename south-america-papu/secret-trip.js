window.createSecretTrips=function(stage,actor,closet,replay){
const lang=Math.max(0,['ja','en','zh-TW','zh-CN','ko','es'].indexOf(new URLSearchParams(location.search).get('lang')||document.documentElement.lang));
const shuffled=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const trips={
 condor:['コンドルと空の旅','Condor flight','與神鷹飛翔','与神鹰飞翔','콘도르 비행','Vuelo en cóndor'],
 balloon:['気球で空中散歩','Balloon ride','熱氣球之旅','热气球之旅','열기구 여행','Paseo en globo'],
 zip:['森のジップライン','Forest zip line','森林滑索','森林滑索','숲속 집라인','Tirolina en la selva'],
 jeep:['ジープで大地を横断','Jeep trek','越野車探險','越野车探险','지프 탐험','Expedición en jeep'],
 llama:['リャマと山道散歩','Llama trek','與駱馬漫步','与羊驼漫步','라마와 산책','Paseo en llama'],
 raft:['急流ラフティング','River rafting','激流泛舟','激流漂流','급류 래프팅','Descenso de rápidos']
};
const commonTrips=Object.keys(trips);
const rareTrips={
 capy:['カピバラと葉っぱの舟','Leaf boat with a capybara','與水豚搭葉舟','和水豚坐叶舟','카피바라와 나뭇잎 배','En una hoja con un capibara'],
 macaw:['コンゴウインコを追って','Chasing a macaw','追拍金剛鸚鵡','追拍金刚鹦鹉','금강앵무를 따라','Tras el guacamayo'],
 sloth:['ナマケモノとつり下がり','Hanging out with a sloth','和樹懶一起盪鞦韆','和树懒一起荡秋千','나무늘보와 매달리기','En la liana con un perezoso']
};
const ultraTrips={
 dolphin:['桃色イルカの大ジャンプ','Pink river dolphin leap','粉紅海豚大跳躍','粉红海豚大跳跃','분홍강돌고래의 도약','Salto del delfín rosado'],
 sunbird:['黄金のハチドリと天空へ','Flight of the golden hummingbird','乘黃金蜂鳥飛向天空','乘黄金蜂鸟飞向天空','황금 벌새와 하늘로','Vuelo del colibrí dorado']
};
const tripGroups=[commonTrips,Object.keys(rareTrips),Object.keys(ultraTrips)];
const tierNames=[['大冒険','Adventures','大冒險','大冒险','대모험','Aventuras'],['レア','Rare','稀有','稀有','레어','Raras'],['超レア','Ultra rare','超稀有','超稀有','초희귀','Ultrarraras']];
Object.assign(trips,rareTrips,ultraTrips);
const tripKeys=Object.keys(trips);
const tierOf=k=>tripGroups.findIndex(group=>group.includes(k));
const queues=[[],[],[]];
function drawTrip(roll=Math.random()){
 const i=roll<.03?2:roll<.18?1:0;
 if(!queues[i].length)queues[i]=shuffled(tripGroups[i]);
 return queues[i].pop()
}
function tierTitle(i){return ['','★ ','✦ '][i]+tierNames[i][lang]}

let tripTimer,tripRun;
function stopAdventure(){
 clearTimeout(tripTimer);
 if(tripRun){cancelAnimationFrame(tripRun.frame);tripRun.el.remove();tripRun.fx?.remove();tripRun.cable?.remove();tripRun.actor?.removeAttribute('opacity');tripRun.actor?.classList.remove('away');tripRun=null}
}
function flyAcross(svg,k,auto){
 stopAdventure();
 const actor=auto?svg.querySelector('#papu-actor'):null;
 const el=document.createElementNS('http://www.w3.org/2000/svg','image');
 const w={condor:180,balloon:158,zip:154,llama:146,jeep:164,raft:159,capy:172,macaw:179,sloth:176,dolphin:197,sunbird:207}[k];
 const reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
 el.setAttribute('href','adventure/'+k+(reduced?'.webp':'.gif'));
 el.setAttribute('width',w);el.setAttribute('height',w);
 el.setAttribute('x',-w/2);el.setAttribute('y',-w/2);
 el.setAttribute('pointer-events','none');el.setAttribute('aria-hidden','true');
 el.setAttribute('visibility','hidden');svg.append(el);
 const run=tripRun={el,actor};
 const tier=tierOf(k);
 if(tier){
  const node=name=>document.createElementNS('http://www.w3.org/2000/svg',name);
  const fx=run.fx=node('g');fx.setAttribute('pointer-events','none');fx.setAttribute('aria-hidden','true');
  svg.insertBefore(fx,el);
  if(auto){
   const label=node('text');label.textContent=tierTitle(tier);
   label.setAttribute('class','trip-label tier'+tier);label.setAttribute('x','285');label.setAttribute('y','42');fx.append(label);
  }
  if(tier===2){
   run.trail=Array.from({length:12},(_,i)=>{
    const star=node('path');star.setAttribute('d','M0 -9 Q1 -1 7 0 Q1 1 0 9 Q-1 1 -7 0 Q-1 -1 0 -9');
    star.setAttribute('fill',i%2?'#fffde1':k==='dolphin'?'#82faff':'#ffca36');star.setAttribute('opacity','0');fx.append(star);return star
   })
  }
 }
 // At the horizontal center of the 352px sprite, the cable is 36px from the top.
 const cableY=x=>61+x*69/282;
 if(k==='zip'){
  const cable=run.cable=document.createElementNS('http://www.w3.org/2000/svg','line');
  for(const [a,v] of Object.entries({x1:0,x2:570,y1:cableY(0),y2:cableY(570),stroke:'#544e4c','stroke-width':2.6,'pointer-events':'none'}))cable.setAttribute(a,v);
  svg.insertBefore(cable,el)
 }
 const duration={condor:6100,balloon:8500,zip:4200,jeep:5200,llama:7300,raft:5600,capy:8200,macaw:5700,sloth:7100,dolphin:6400,sunbird:6900}[k];
 const sin=Math.sin,pi=Math.PI;
 function step(now){
  if(run!==tripRun)return;
  
  run.start??=now;
  const t=Math.min(1,(now-run.start)/duration);
  const u=reduced ? 0.5 : t;
  let x=-w/2+(570+w)*u,y,angle=0;
  switch(k){
   case 'capy':y=234+26*sin(2*pi*u)+5*sin(10*pi*u);angle=2*sin(8*pi*u);break;
   case 'macaw':y=307-122*u-10*Math.abs(sin(13*pi*u));break;
   case 'sloth':x=269+56*sin(4*pi*u);y=-w/2+335*Math.min(1,Math.sin(pi*u)*1.7)+7*sin(6*pi*u);angle=8*sin(4*pi*u);break;
   case 'dolphin':y=398-166*Math.pow(sin(2*pi*u),2);angle=-22*sin(4*pi*u);break;
   case 'sunbird':x=-w/2+(570+w)*(u+.104*sin(2*pi*u));y=522-403*u+42*sin(4*pi*u);angle=6*Math.cos(4*pi*u);break;
   case 'condor':y=410-265*u+68*sin(2*pi*u);angle=9*Math.cos(2*pi*u)-5;break;
   case 'balloon':x=265+103*sin(1.7*pi*u-1);y=730+w/2-(730+w)*u;angle=4*sin(4*pi*u);break;
   case 'zip':y=cableY(x)+(176-36)*w/352;break;
   case 'jeep':y=466-65*sin(pi*u)-6*Math.abs(sin(11*pi*u));angle=3*sin(15*pi*u);break;
   case 'llama':y=382-116*sin(pi*u)+9*sin(6*pi*u)-4*Math.abs(sin(13*pi*u));break;
   case 'raft':y=215+131*u+25*sin(4*pi*u);angle=6*sin(8*pi*u);break;
  }
  if(run.trail)run.trail.forEach((star,i)=>{
   const phase=(u*6+i/12)%1;
   const sx=x-34-phase*115,sy=y+25+Math.sin(i*17)*phase*60+phase*42;
   star.setAttribute('transform','translate('+sx+' '+sy+') scale('+(0.38+0.55*sin(pi*phase))+')');
   star.setAttribute('opacity',String(1-phase));
  });
  el.setAttribute('transform','translate('+x+' '+y+') rotate('+angle+')');
  el.removeAttribute('visibility');
  if(reduced){tripTimer=setTimeout(complete,1800);return;}
  if(t<1)run.frame=requestAnimationFrame(step);
  else if(auto)complete();
  else {run.start=null;run.frame=requestAnimationFrame(step)}
 }
 el.onload=()=>{
  if(run!==tripRun)return;
  if(actor){actor.setAttribute('opacity','0');actor.classList.add('away')}
  run.frame=requestAnimationFrame(step)
 };
 el.onerror=()=>{if(run===tripRun)complete()};
}

const entries=tripKeys.map((key,i)=>({key,code:['PE','BR','EC','AR','BO','CO','UY','VE','SR','GY','GF'][i],name:trips[key][lang]}))
const found=new Set();
try{const saved=JSON.parse(localStorage.getItem('papu_trip_book')||'[]');entries.forEach(e=>{if(saved.includes(e.key))found.add(e.key)})}catch{}
  const book=document.getElementById('deepBook'),looks=document.getElementById('deepLooks');
  const tabs=closet.querySelectorAll('nav button');
  function tab(open){
    book.hidden=!open;looks.hidden=open;
    tabs[0].setAttribute('aria-pressed',!open);tabs[1].setAttribute('aria-pressed',open);
    tabs[1].textContent='旅のアニメ図鑑 '+found.size+'/'+entries.length;
    closet.querySelector('p').textContent=open?'旅で見つけたアニメをタップすると再生できます。':'正解・不正解のときも選んだ衣装で反応します。';
    if(!open)return;
    book.replaceChildren();
    for(const [i,e] of entries.entries()){
      if(i===0||tierOf(e.key)!==tierOf(entries[i-1].key)){
        const h=document.createElement('h3');h.textContent=tierTitle(tierOf(e.key));book.append(h);
      }
      const button=document.createElement('button'),pic=document.createElement('span');
      const seen=found.has(e.key);
      button.type='button';button.disabled=!seen;
      if(seen){
        pic.style.background='center/contain no-repeat url(./adventure/'+e.key+'.webp)';
      }else pic.textContent='？';
      const caption=document.createElement('small');
      caption.textContent=seen?'▶ '+e.name:'未発見';
      button.append(pic,caption);button.onclick=()=>replay(e);book.append(button);
    }
    book.scrollTop=0;
  }
  tabs[0].onclick=()=>tab(false);tabs[1].onclick=()=>tab(true);

let layer,done,timeout;
function stop(){clearTimeout(timeout);stopAdventure();layer?.remove();layer=null;done=null;actor.classList.remove('inSecret')}
function complete(){const f=done;stop();f?.()}
function play(e,finish){
 stop();done=finish;
 layer=document.createElementNS('http://www.w3.org/2000/svg','svg');layer.setAttribute('viewBox','0 0 570 730');
 layer.style.cssText='position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:20';
 stage.append(layer);actor.classList.add('inSecret');found.add(e.key);
 try{localStorage.setItem('papu_trip_book',JSON.stringify([...found]))}catch{}
 timeout=setTimeout(complete,16000);
 flyAcross(layer,e.key,true)
}
return {play,tab,stop,pick(){const roll=Math.random();const t=roll<.03?2:roll<.18?1:0;const options=entries.filter(e=>tierOf(e.key)===t&&!found.has(e.key));const key=drawTrip(roll);return options.length?options[Math.floor(Math.random()*options.length)]:entries.find(e=>e.key===key)}}
};
