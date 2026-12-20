(()=>{
  const actor=document.getElementById('deepActor'), stage=actor.parentElement;
  const figure=actor.querySelector('.figure'), sprite=actor.querySelector('.sprite');
  const title=document.getElementById('deepTitle'), toggle=document.getElementById('deepActorToggle');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const frames=['jump','cry','wink','think','blush','shock','sleep','point','kiss','walk','stride','held'];
  const timers=new Set();
  let gesture, trip, motion, taps=[], lastTap='', southeast=false, homePose='idle';
  const active=()=>title.hidden&&!actor.hidden&&!document.hidden;
  function later(ms,fn){
    const id=setTimeout(()=>{timers.delete(id);if(active())fn()},ms);
    timers.add(id);
  }
  function cancel(){
    label.textContent="";actor.classList.remove("traveling");
    timers.forEach(clearTimeout); timers.clear();
    motion?.cancel(); trip?.cancel(); trip=null;
    actor.querySelectorAll('i').forEach(el=>el.remove());
    sprite.style.transform='';
    actor.style.translate='';
    if(gesture){
      clearTimeout(gesture.timer);
      if(actor.hasPointerCapture(gesture.id))actor.releasePointerCapture(gesture.id);
      gesture=null;
    }
  }
  function frame(index){
    sprite.style.backgroundPosition=(index%4)*100/3+'% '+Math.floor(index/4)*50+'%';
  }
  function pose(name,hat=southeast){
    actor.classList.toggle('hat',hat);
    actor.dataset.pose=name;
    const i=frames.indexOf(name);
    if(i<0)sprite.style.backgroundPosition='';
    else frame(i);
  }
  function animate(steps,ms,repeat=1){
    if(reduced.matches)return;
    motion=figure.animate(steps.map(transform=>({transform})),{duration:ms,iterations:repeat,easing:'ease-in-out'});
  }
  function burst(symbol,count){
    if(reduced.matches)return;
    for(let i=0;i<count;i++){
      const el=document.createElement('i');
      el.textContent=symbol;
      if(symbol==='♥')el.style.color='#ff5190';
      actor.append(el);
      const dx=(i%2?1:-1)*actor.offsetWidth*(.32+.16*i/count);
      const a=el.animate([{opacity:0,transform:'translateX('+dx+'px)'},{opacity:1,offset:.25},{opacity:0,transform:'translate('+dx+'px,-45px)'}],{duration:900,delay:i*75});
      a.onfinish=()=>el.remove();
    }
  }
  // Costumes in actor-travel.webp, grouped by destination. Vietnam uses the lotus artwork.
  const stops=[
    ['392'],['156'],['410','408'],['496','398'],['524','064','417','762','586'],
    ['356'],['860','795','004'],['462','608','626'],['144','158','104'],
    ['764'],['458','702','096','116'],['050','360','418'],['704']
  ];
  const outfits=new Map(stops.flatMap((codes,index)=>codes.map(code=>[code,index])));
  const label=document.createElement('b');
  label.className='destination';actor.append(label);
  let canTravel=false,bag=[],previous='';
  function nextStop(){
    if(!bag.length){
      bag=Array.from(outfits.keys());
      for(let i=bag.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [bag[i],bag[j]]=[bag[j],bag[i]];
      }
    }
    const i=bag.findIndex(c=>outfits.get(c)!==outfits.get(previous));
    previous=bag.splice(i<0?0:i,1)[0];
    return previous;
  }
  function visit(code){
    const index=outfits.get(code);
    pose(index===12?'lotus':'visit',false);
    if(index!==12)frame(index);
    label.textContent=COUNTRY_DATA[code].name;
    if(index===3||index===4)animate(['none','translateY(-9%)','none'],540,4);
    else if(index===2)animate(['none','rotate(7deg) translateY(5%)','none'],1300);
    else if(index===7||index===11)animate(['none','translate(5%,-5%) rotate(6deg)','none'],1200,2);
    else animate(['none','rotate(-6deg)','rotate(5deg)','none'],1200,2);
  }
  function journey(){
    if(!canTravel||reduced.matches||document.getElementById('worldSvg').classList.contains('zoomed')){
      pose('sleep');return;
    }
    actor.classList.add('traveling');
    const base=actor.getBoundingClientRect(),bounds=stage.getBoundingClientRect();
    let x=0,y=0;
    function leg(remaining){
      const code=remaining?nextStop():null;
      let dx=0,dy=0,local=false;
      if(code){
        const country=COUNTRY_DATA[code];
        const matrix=document.getElementById('mapZoomLayer').getScreenCTM();
        if(!matrix){rest();return}
        const point=new DOMPoint(...country.centroid).matrixTransform(matrix);
        dx=Math.max(bounds.left+9,Math.min(bounds.right-base.width-10,point.x-base.width/2))-base.left;
        dy=Math.max(bounds.top+base.height*1.15,Math.min(bounds.bottom-26,point.y))-base.bottom;
        local=country.region==='東南アジア';
      }
      label.textContent='';
      pose('walk',true);
      sprite.style.transform=dx<x?'scaleX(-1)':'';
      const duration=Math.min(2700,Math.max(850,Math.hypot(dx-x,dy-y)*10));
      for(let t=210;t<duration;t+=210)later(t,()=>frame(9+Math.round(t/210)%2));
      trip=actor.animate([{translate:x+'px '+y+'px'},{translate:dx+'px '+dy+'px'}],{duration,fill:'forwards'});
      trip.onfinish=()=>{
        if(!active()||!actor.classList.contains('traveling'))return;
        x=dx;y=dy;
        actor.style.translate=x+'px '+y+'px';trip.cancel();trip=null;
        sprite.style.transform='';
        if(!code){cancel();pose('sleep');later(11000,rest);return}
        if(local&&code!=='704'){
          pose('lotus',true);label.textContent=COUNTRY_DATA[code].name;
          later(1550,()=>visit(code));
        }else visit(code);
        later(local&&code!=='704'?4300:2800,()=>leg(remaining-1));
      };
    }
    leg(6);
  }
  function wake(e){
    if(!active()||gesture||actor.contains(e.target))return;
    if(actor.classList.contains('traveling')||['think','sleep'].includes(actor.dataset.pose))rest();
  }
  for(const event of ['pointerdown','keydown','wheel'])document.addEventListener(event,wake,{capture:true,passive:true});
  function rest(){
    cancel();pose(homePose);
    if(!active())return;
    later(9000,()=>pose('think'));
    later(canTravel?15000:22000,journey);
  }
  function react(name,hold=1500,big=false){
    cancel();pose(name);
    if(name==='cry')animate(['none','translateX(-4%) rotate(-4deg)','translateX(4%) rotate(4deg)','none'],350,4);
    else if(name==='jump'||name==='shock'){
      animate(['none','translateY(3%)','translateY('+(big?-36:-21)+'%)','none'],580,big?3:1);
      if(name==='jump')burst('★',big?7:3);
    }else{
      animate(['none','rotate(-9deg)','rotate(5deg)','none'],760);
      if(name==='kiss'||name==='blush')burst('♥',3);
    }
    later(hold,rest);
  }
  function answer(correct,streak){
    taps=[];
    if(!active())return;
    if(!correct){react('cry',2100);return}
    if(streak%10===0){react('jump',2300,true);return}
    if(streak%5===0){
      react('wink',1900);
      animate(['none','translateY(-18%) rotate(-14deg)','translateY(-6%) rotate(12deg)','none'],680,2);
      burst('★',5);return;
    }
    react(['jump','wink','point','jump'][(streak%5)-1],1550);
  }
  function tap(){
    const now=performance.now();
    taps=taps.filter(t=>now-t<=2000);taps.push(now);
    if(taps.length===4){taps=[];react('cry',2400);return}
    const pool=['wink','blush','shock','kiss','jump','think'].filter(v=>v!==lastTap);
    lastTap=pool[Math.floor(Math.random()*pool.length)];
    react(lastTap);
  }
  // Test the character's feet in the current SVG coordinate system, including zoom.
  function inSoutheast(x,y){
    const layer=document.getElementById('mapZoomLayer'),matrix=layer.getScreenCTM();
    if(!matrix)return false;
    const pt=new DOMPoint(x,y).matrixTransform(matrix.inverse());
    const hit=Array.from(layer.querySelectorAll('path[data-code]')).find(p=>p.isPointInFill(pt));
    if(hit)return COUNTRY_DATA[hit.dataset.code]?.region==='東南アジア';
    return pt.x>680&&pt.x<1160&&pt.y>665&&pt.y<1085;
  }
  function walkHome(x,y){
    if(reduced.matches||Math.hypot(x,y)<5){rest();return}
    pose('walk',true);
    sprite.style.transform=x>0?'scaleX(-1)':'';
    let step=0;
    function stride(){frame(9+(step++%2));later(210,stride)}
    stride();
    const ms=Math.min(3500,Math.max(840,Math.hypot(x,y)*11));
    trip=actor.animate([{transform:'translate('+x+'px,'+y+'px)'},{transform:'none'}],{duration:ms,easing:'linear'});
    actor.style.translate='';
    trip.onfinish=rest;
  }
  function move(e){
    const g=gesture;
    if(!g||g.id!==e.pointerId)return;
    const dx=e.clientX-g.x,dy=e.clientY-g.y;
    if(!g.held&&Math.hypot(dx,dy)<6)return;
    if(!g.held){clearTimeout(g.timer);lift()}
    const r=g.box,b=stage.getBoundingClientRect();
    g.dx=Math.max(b.left-r.left,Math.min(b.right-r.right,dx));
    g.dy=Math.max(b.top-r.top+r.height*.12,Math.min(b.bottom-r.bottom,dy));
    actor.style.translate=g.dx+'px '+g.dy+'px';
    g.local=inSoutheast(r.left+r.width/2+g.dx,r.bottom+g.dy);
    actor.classList.toggle('hat',g.local);
  }
  function lift(){gesture.held=true;taps=[];pose('held',gesture.local)}
  actor.onpointerdown=e=>{
    if(!e.isPrimary||e.button!==0||gesture||!active())return;
    e.preventDefault();
    const box=actor.getBoundingClientRect();
    cancel();
    const base=actor.getBoundingClientRect();
    actor.style.translate=(box.left-base.left)+'px '+(box.top-base.top)+'px';
    actor.setPointerCapture(e.pointerId);
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,box,base,local:actor.classList.contains('hat'),timer:setTimeout(lift,430)};
  };
  actor.onpointermove=move;
  actor.onpointerup=e=>{
    const g=gesture;
    if(!g||g.id!==e.pointerId)return;
    clearTimeout(g.timer);
    if(!g.held){gesture=null;tap();return}
    move(e);gesture=null;
    const r=actor.getBoundingClientRect();
    pose(g.local?'lotus':'wink',g.local);
    later(g.local?1800:450,()=>walkHome(r.left-g.base.left,r.top-g.base.top));
  };
  actor.onpointercancel=actor.onlostpointercapture=()=>{if(gesture)rest()};
  actor.onclick=e=>{if(e.detail===0&&active())tap()};
  actor.oncontextmenu=e=>e.preventDefault();
  function sync(){
    toggle.setAttribute('aria-pressed',String(!actor.hidden));
    toggle.textContent='🌸 ディープ '+(actor.hidden?'OFF':'ON');
    taps=[];rest();
  }
  try{actor.hidden=localStorage.getItem('deep_actor_visible')==='false'}catch{}
  toggle.onclick=()=>{
    actor.hidden=!actor.hidden;
    try{localStorage.setItem('deep_actor_visible',String(!actor.hidden))}catch{}
    sync();
  };
  new MutationObserver(sync).observe(title,{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('visibilitychange',sync);
  new ResizeObserver(()=>{if(gesture||trip||actor.classList.contains('traveling'))rest()}).observe(stage);
  window.deepMotion={
    round(region,reverse,tour=false,silhouette=false){
      canTravel=!reverse&&!tour&&!silhouette;
      southeast=region==='東南アジア';
      homePose=southeast?'lotus':tour?'point':'idle';
      actor.classList.toggle('compact',reverse);
      taps=[];rest();
    },
    answer,
    clear(){canTravel=false;if(active())react('jump',2600,true)}
  };
  sync();
})();
