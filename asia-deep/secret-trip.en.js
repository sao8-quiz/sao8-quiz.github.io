// Secret stops use the same map projection for automatic trips and album replays.
window.createSecretTrips=function(stage,actor,closet,replay){
  const entries=[
    ['dragon','156','Above the clouds with a golden dragon',0,6800],
    ['ninja','392','Ninja clone technique',2,5400],
    ['eagle','496','Sky trip with a great eagle',4,6000],
    ['carpet','356','Flying carpet',6,6600],
    ['yeti','524','Photo with a yeti',9,5400],
    ['lotus','704','Hello from a lotus flower',11,5200],
    ['elephant','764','Big jump off an elephant\'s trunk',13,5700],
    ['komodo','360','Run from the Komodo dragon',17,5600],
    ['idol','410','Starry-sky idol',18,7000],
    ['mermaid','608','Sea of mermaids and whales',20,6600],
    ['turtle','462','Riding a sea turtle',22,6100],
    ['merlion','702','Merlion fountain',24,5900],
    ['whale','608','Giant Whale-chan',28,10500],
    ['moon','496','Deep on a moonlit night',30,9600],
    ['palace','392','Invitation to the Dragon Palace',33,11300]
  ].map(([key,code,name,pic,duration],i)=>({key,code,name,pic,duration,rare:i>=12}));
  const assets=['sky','shore','dream'].map(name=>{
    const img=new Image();img.src='./secret-'+name+'.webp';return img;
  });
  const found=new Set();
  try{
    const saved=JSON.parse(localStorage.getItem('deep_trip_book')||'[]');
    for(const e of entries)if(saved.includes(e.key))found.add(e.key);
  }catch{}
  function pick(){
    const roll=Math.random();
    if(roll>=.18)return null;
    const pool=entries.filter(e=>e.rare===(roll<.03));
    const unseen=pool.filter(e=>!found.has(e.key)),options=unseen.length?unseen:pool;
    return options[Math.floor(Math.random()*options.length)];
  }
  const book=document.getElementById('deepBook'),looks=document.getElementById('deepLooks');
  const tabs=closet.querySelectorAll('nav button');
  function tab(open){
    book.hidden=!open;looks.hidden=open;
    tabs[0].setAttribute('aria-pressed',!open);tabs[1].setAttribute('aria-pressed',open);
    tabs[1].textContent='Travel Animations '+found.size+'/'+entries.length;
    closet.querySelector('p').textContent=open?'Tap an animation you found on your travels to play it.':'She reacts in the outfit you chose when you answer right or wrong.';
    if(!open)return;
    book.replaceChildren();
    for(const [i,e] of entries.entries()){
      if(i===0||i===12){
        const h=document.createElement('h3');h.textContent=i?'✦ Super rare':'Travel Secrets';book.append(h);
      }
      const button=document.createElement('button'),pic=document.createElement('span');
      const seen=found.has(e.key);
      button.type='button';button.disabled=!seen;
      if(seen){
        pic.style.backgroundImage='url('+assets[Math.floor(e.pic/12)].src+')';
        pic.style.backgroundPosition=(e.pic%4*100/3)+'% '+Math.floor(e.pic%12/4)*50+'%';
      }else pic.textContent='？';
      const caption=document.createElement('small');
      caption.textContent=seen?'▶ '+e.name:'Not found yet';
      button.append(pic,caption);button.onclick=()=>replay(e);book.append(button);
    }
    book.scrollTop=0;
  }
  tabs[0].onclick=()=>tab(false);tabs[1].onclick=()=>tab(true);
  let raf,canvas;
  function stop(){
    cancelAnimationFrame(raf);canvas?.remove();canvas=null;
    actor.classList.remove('inSecret');
  }
  function play(e,finish,speed=1){
    stop();
    const rect=stage.getBoundingClientRect(),matrix=document.getElementById('mapZoomLayer').getScreenCTM();
    if(!matrix||!rect.width||!assets.every(img=>img.naturalWidth)){finish();return}
    const point=new DOMPoint(...COUNTRY_DATA[e.code].centroid).matrixTransform(matrix);
    canvas=document.createElement('canvas');canvas.className='deepSecret';
    canvas.width=900;canvas.height=Math.round(rect.height*900/rect.width);
    const c=canvas.getContext('2d');
    if(!c){stop();finish();return}
    const fresh=!found.has(e.key);
    if(fresh){
      found.add(e.key);
      try{localStorage.setItem('deep_trip_book',JSON.stringify([...found]))}catch{}
    }
    const caption=(fresh?'New! ':'')+(e.rare?'✦ ':'')+COUNTRY_DATA[e.code].name+' · '+e.name;
    canvas.setAttribute('aria-label',caption);canvas.setAttribute('role','img');
    actor.classList.add('inSecret');stage.append(canvas);
    const start=performance.now(),h=canvas.height;
    const x=Math.max(150,Math.min(730,(point.x-rect.left)*900/rect.width));
    const y=Math.max(205,Math.min(h-180,(point.y-rect.top)*900/rect.width-60));
    function tick(now){
      const u=Math.min(1,Math.max(0,(now-start)*speed/e.duration));
      draw(c,e.key,x,y,h,u,e.duration*u/1000,caption);
      if(u<1)raf=requestAnimationFrame(tick);
      else{stop();finish()}
    }
    tick(start);
  }
  function draw(c,key,x,y,h,u,t,caption){
    const pi=Math.PI,sin=Math.sin,cos=Math.cos;
    const part=(a,b)=>Math.max(0,Math.min(1,(u-a)/(b-a)));
    const smooth=(a,b)=>{const p=part(a,b);return p*p*(3-2*p)};
    const arc=(a,b)=>sin(pi*part(a,b));
    const flip=rate=>Math.floor(t*rate)%2;
    const wave=sin(t*4),pulse=sin(pi*u);
    c.clearRect(0,0,900,h);
    function cel(id,a,b,size,angle=0,reverse=false){
      if(size<1)return;
      const sheet=assets[Math.floor(id/12)];
      c.save();c.translate(a,b);c.rotate(angle);if(reverse)c.scale(-1,1);
      // The extended tongue in the Komodo pose crosses the column boundary.
      const sx=id%4*270,sy=Math.floor(id%12/4)*270;
      const inset=id===18?17:1;
      c.drawImage(sheet,sx+inset,sy+1,269-inset,268,-size/2+size*inset/270,-size/2,size*(269-inset)/270,size);
      c.restore();
    }
    function dot(a,b,r,color){
      c.fillStyle=color;c.beginPath();c.arc(a,b,r,0,2*pi);c.fill();
    }
    function sparkle(a,b,r,color){
      c.fillStyle=color;c.beginPath();
      for(let i=0;i<8;i++){
        const d=i%2?r*.24:r;c.lineTo(a+cos(i*pi/4)*d,b+sin(i*pi/4)*d*1.35);
      }
      c.closePath();c.fill();
    }
    function burst(a,b,p,color){
      for(let i=0;i<14;i++){
        const angle=2*pi*i/14;
        dot(a+cos(angle)*122*p,b+sin(angle)*110*p,48*sin(pi*p),color);
      }
    }
    function sea(a,b){
      for(let i=0;i<4;i++){
        c.beginPath();c.ellipse(a,b+i*7,95+16*i+7*wave,10+i*3,0,0,pi);
        c.lineWidth=4;c.strokeStyle=['#33aede','#fff','#72dafa','#359ac8'][i];c.stroke();
      }
    }
    function shade(color){
      c.save();c.globalAlpha=smooth(0,.13)-smooth(.86,1);c.fillStyle=color;c.fillRect(0,0,900,h);c.restore();
    }
    function sky(){
      shade('rgba(11,21,80,.85)');
      for(let i=0;i<38;i++)sparkle(i*173%900,20+i*79%(h-60),(4+3*sin(t*3+i))*pulse,'#fff4a9');
    }
    switch(key){
    case 'dragon':case 'eagle':case 'carpet':{
      const rug=key==='carpet',dragon=key==='dragon',p=smooth(0,1);
      const dx=rug?Math.min(600,765-x):Math.min(260,x-140);
      const a=x+(rug?1:-1)*dx*sin(pi*p);
      const b=y+((rug?302:198)-y)*pulse+24*sin(4*pi*p);
      if(dragon)for(let i=0;i<4;i++){
        const cx=(i*263+t*70)%1100-90;
        for(let j=-1;j<=1;j++)dot(cx+j*38,245+i*38,42-Math.abs(j)*10,'#d5f2ffca');
      }
      cel((dragon?0:rug?6:4)+flip(rug?1.5:3),a,b,dragon?285:248,.08*wave,dragon?u>.5:u<.5&&!rug||rug&&u>.5);
      break;
    }
    case 'ninja':{
      const p=arc(.1,.91),a=x-390*p;
      for(const i of [-1,1,0]){
        if(i&&p<.08)continue;
        cel(2+flip(6),a+i*149*p,y+i*86*p-14*Math.abs(sin(t*10)),177,0,u<.5);
      }
      burst(a,y,part(.06,.21),'#e1e9f4ba');burst(a,y,part(.82,.96),'#e1e9f4ba');break;
    }
    case 'yeti':
      cel(u<.46?8:9,x,y-10*arc(.05,.3),286);
      if(u>.43&&u<.53)dot(x,y,166,'rgba(255,255,255,'+arc(.43,.53)+')');
      if(u>.5)for(let i=0;i<6;i++)sparkle(x+139*cos(i),y+119*sin(i),11+wave*4,'#ffc33e');
      break;
    case 'lotus':
      sea(x,y+100);cel(u<.43?10:11,x,y+27*(1-smooth(.3,.53)),180+104*smooth(.17,.53));
      if(u>.38)for(let i=0;i<14;i++)sparkle(x+133*sin(i*5),y+90-240*((t*.4+i*.17)%1),8,'#ff90c8');
      break;
    case 'elephant':{
      const p=arc(.19,.81);
      cel(u<.18?12:13,x-84,y+32,214);
      cel(p>.08?14:25,x+35+48*p,y+20-(y-249)*p,155,.37*sin(pi*2*u));break;
    }
    case 'komodo':{
      const p=smooth(0,.76),a=x-186+296*p;
      cel(16+flip(5),a-83,y+12*wave,173);
      const dive=part(.67,.88);
      if(dive<1)cel(dive?14:15,a+69,y-15*Math.abs(sin(t*12))-70*sin(dive*pi)+100*dive,165,dive*1.2);
      if(u>.75){sea(a+58,y+55);burst(a+58,y+39,part(.76,1),'#66dafaab')}break;
    }
    case 'idol':{
      sky();const a=x+36*wave;
      for(const side of [-1,1]){
        c.fillStyle=side<0?'#78e8ff55':'#ff87e566';c.beginPath();
        c.moveTo(x+side*130,0);c.lineTo(a-90,y+107);c.lineTo(a+90,y+107);c.fill();
      }
      c.fillStyle='#7043aa';c.beginPath();c.ellipse(x,y+115,150,19,0,0,2*pi);c.fill();
      cel(18+flip(3),a,y-13*Math.abs(wave),243,.1*wave);
      c.fillStyle='#ffe062';c.font='bold 44px sans-serif';c.fillText('♫',x-136,y-71+15*wave);break;
    }
    case 'mermaid':case 'turtle':{
      const turtle=key==='turtle',a=x+(turtle?260:-235)*pulse,b=y+21*wave;
      sea(a,b+76);
      if(!turtle)cel(27,a-125,b+54,121,.12*wave,u>.5);
      cel((turtle?22:20)+flip(2),a,b,218,.06*wave,turtle?u>.5:u<.5);break;
    }
    case 'merlion':{
      const p=smooth(.08,.26)-smooth(.76,.94);
      cel(24,x+91,y+15,213);
      for(let i=0;i<53*p;i++){
        const f=i/53;dot(x+47-170*f,y-26-146*f+218*f*f+4*sin(t*11+i),9+3*sin(i),'#4ebfee');
      }
      cel(25,x-118,y+19-131*arc(.21,.82),172,.24*wave);sea(x-105,y+83);break;
    }
    case 'whale':{
      const p=smooth(.27,.63),a=480+211*p,b=h*.73-(h*.73-h*.46)*p+9*wave;
      sea(a,b+72);
      if(u<.14||u>.89)cel(26,a,b,218);
      else if(u<.3)cel(27,a,b-98*arc(.14,.25),76+241*smooth(.22,.3),.4*wave,true);
      else cel(28+flip(1.8),a,b,324-240*smooth(.79,.9),.055*wave,true);
      if(u>.56&&u<.83){
        const force=arc(.56,.83);
        ['#ff5264','#ff972e','#ffe550','#49de9e','#4bcdfa','#9e85ff'].forEach((color,i)=>{
          c.beginPath();c.moveTo(a+87,b+3);
          c.quadraticCurveTo(a+87,b-305*force,a+87+(i-2.5)*39*force,b-115*force);
          c.strokeStyle=color;c.lineWidth=7;c.stroke();
        });
      }break;
    }
    case 'moon':{
      sky();const p=smooth(.6,.98);
      if(u<.6)cel(30+flip(2.5),450,292+13*wave,268);
      else{
        const a=450+284*sin(2*pi*p),b=292+p*(h-441);
        for(let i=1;i<10;i++)sparkle(a-i*18*cos(2*pi*p),b-i*6,11-i,'#ffe761');
        cel(32,a,b,213,0,p>.25&&p<.75);
      }break;
    }
    case 'palace':{
      shade('#034c77cc');
      for(let i=0;i<25;i++)dot(i*153%900,h-((t*52+i*81)%h),4+i%8,'#adf5ff81');
      if(u<.23)cel(28,545-80*smooth(0,.23),254+u*h*2,222,-.42);
      else{
        cel(33,350,h*.54,337*smooth(.22,.36));
        cel(u<.54?34:u<.8?35:26,566,h*.59,254,.055*wave);
        burst(566,h*.59,part(.48,.62),'#ffffffdb');
        burst(566,h*.59,part(.74,.88),'#ffffffdb');
      }break;
    }
    }
    c.font='bold 29px sans-serif';c.textAlign='center';
    const width=c.measureText(caption).width+52;
    c.fillStyle='#102955ed';c.beginPath();c.roundRect(450-width/2,h-65,width,53,24);c.fill();
    c.fillStyle='#ffedb5';c.fillText(caption,450,h-28);
  }
  return {pick,play,stop,tab};
};
