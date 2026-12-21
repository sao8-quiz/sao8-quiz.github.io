(()=>{
'use strict';
const NS='http://www.w3.org/2000/svg';
const root=document.getElementById('museAdventureShow');if(!root)return;
const specs={
 rappel:{label:'Arizona rope adventure',h:195.6,route:[[204,309,'rappel',5.4,222,478]]},
 canoe:{label:'Mississippi River canoe',h:147,route:[[552,306,'canoe',6.2,586,484]]},
 balloon:{label:'New Mexico balloon',h:220.8,route:[[305,407,'balloon',6.8,345,406]]},
 horse:{label:'Texas horseback ride',h:166,route:[[375,445,'horse',5.4,510,480]]},
 dogsled:{label:'Alaska dog sled',h:153.6,route:[[128,529,'dogsled',5.0,192,548]]},
 bike:{label:'Oregon mountain bike',h:171.6,route:[[90,190,'bike',5.2,218,238]]}
};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),mix=(a,b,t)=>a+(b-a)*t;
function node(tag,attrs,parent=root){const n=document.createElementNS(NS,tag);set(n,attrs);parent.appendChild(n);return n}
function set(n,attrs){for(const[k,v]of Object.entries(attrs))n.setAttribute(k,String(v))}
const original=node('g',{});
const shadow=node('ellipse',{opacity:0,fill:'#2c4053','pointer-events':'none'});
const ropeBack=node('path',{fill:'none',stroke:'#74532b','stroke-width':5.8,'stroke-linecap':'round',display:'none'});
const rope=node('path',{fill:'none',stroke:'#d9ab61','stroke-width':3.5,'stroke-linecap':'round',display:'none'});
const ripples=node('g',{display:'none',fill:'none',stroke:'#56b9df','stroke-linecap':'round','stroke-width':2.4});
const waves=Array.from({length:4},()=>node('path',{},ripples));
const trail=node('g',{display:'none'});const bursts=Array.from({length:10},()=>node('circle',{},trail));
// Crop origins follow the rope, hull, basket or wheels rather than the character's head.
const clips={
 rappel: {sheet:'air',  x:[72,470,897],y:16,w:320,h:382,ms:390,anchor:120},
 canoe:  {sheet:'air',  x:[21,429,839],y:428,w:395,h:326,ms:335},
 balloon:{sheet:'air',  x:[72,480,890],y:785,w:292,h:458,ms:470},
 horse:  {sheet:'land', x:[24,421,838],y:20,w:394,h:382,ms:145,loop:[0,1,2]},
 dogsled:{sheet:'land', x:[17,427,835],y:463,w:407,h:288,ms:128,loop:[0,2,1]},
 bike:   {sheet:'land', x:[30,441,847],y:824,w:374,h:406,ms:160}
};
const actor=node('g',{},original);
const crop=node('svg',{overflow:'hidden'},actor);
const sheets={};
for(const key of ['air','land']){
 sheets[key]=node('image',{width:1254,height:1254,href:'muse-adventure-'+key+'.webp'},crop);
}
for(const n of [shadow,ropeBack,rope,ripples,trail])original.insertBefore(n,actor);
let active='',lastCel=-1;
const clear=()=>{if(active){active='';root.setAttribute('display','none');}};
function render(k,x,y,t,u,quiet=false){
 if(Object.hasOwn(events,k)){
  if(active!==k){
   active=k;set(root,{display:'inline','data-adventure':k});
   set(original,{display:'none'});set(stage,{display:'inline',transform:''});
  }
  eventFrame(k,t,u,quiet);
  return true;
 }
 const spec=specs[k],clip=clips[k];if(!spec||!clip){clear();return false;}
 const h=spec.h,w=h*clip.w/clip.h;
 const switching=active!==k;active=k;
 const loop=clip.loop||[0,1,2,1];
 const cel=quiet?0:loop[Math.floor(t*1000/clip.ms)%loop.length];
 if(switching||cel!==lastCel){
  lastCel=cel;
  set(crop,{viewBox:[clip.x[cel],clip.y,clip.w,clip.h].join(' ')});
 }
 if(switching){
  set(original,{display:'inline'});set(stage,{display:'none'});
  set(root,{display:'inline','data-adventure':k});
  set(crop,{width:w,height:h,x:-w/2,y:-h});
  for(const [key,image] of Object.entries(sheets))set(image,{display:key===clip.sheet?'inline':'none'});
  set(rope,{display:k==='rappel'?'inline':'none'});set(ropeBack,{display:k==='rappel'?'inline':'none'});
  set(ripples,{display:k==='canoe'?'inline':'none'});set(trail,{display:['horse','dogsled','bike'].includes(k)?'inline':'none'});
 }
 // Geometry is in the same 960 × 600 map coordinates as the main avatar.
 x=clamp(x,w/2+8,952-w/2);const ground=clamp(y,h+8,590);
 let xx=x,yy=ground,angle=0,alt=0;
 const q=quiet?0:1;
 if(k==='rappel'){angle=q*10*Math.sin(t*3.3)*Math.sin(Math.PI*u);xx+=q*13*Math.sin(t*3.3)*Math.sin(Math.PI*u)}
 if(k==='canoe'){xx+=q*8*Math.sin(t*2.2);yy+=q*3*Math.sin(t*4.8);angle=q*5*Math.sin(t*4.8)}
 if(k==='balloon'){alt=q*102*Math.sin(Math.PI*u);xx+=q*12*Math.sin(t*1.6)*Math.sin(Math.PI*u);yy-=alt;angle=q*3.6*Math.sin(t*2)}
 if(k==='horse'){yy-=q*8*Math.sin(Math.PI*(t/.435%1))**2;angle=q*2*Math.sin(t*8)}
 if(k==='dogsled'){yy-=q*3*Math.abs(Math.sin(t*9));angle=q*2.3*Math.sin(t*7)}
 if(k==='bike'){yy-=q*3*Math.abs(Math.sin(t*7));angle=q*2*Math.sin(t*5)}
 xx=clamp(xx,w/2+8,952-w/2);yy=clamp(yy,h+7,590);
 let pivotX=0,pivotY=0;
 if(k==='rappel'){
  pivotX=-w/2+w*clip.anchor/clip.w;pivotY=-h;
  const tx=xx+pivotX,ty=yy+pivotY,anchorX=204,anchorY=108;
  const d='M'+anchorX+' '+anchorY+' Q'+mix(anchorX,tx,.56)+' '+mix(anchorY,ty,.53)+' '+tx+' '+ty;
  set(ropeBack,{d});set(rope,{d});
 }
 set(actor,{transform:'translate('+xx+' '+yy+') rotate('+angle+' '+pivotX+' '+pivotY+')'});
 const groundShadow=k!=='rappel'&&k!=='canoe';
 set(shadow,{cx:xx,cy:ground+1,rx:w*(k==='balloon'?0.20:0.32)*(1-alt/330),ry:5,opacity:groundShadow?0.16:0});
 if(k==='canoe')for(let i=0;i<waves.length;i++){
  const ph=quiet?.2:(t*.62+i*.27)%1,ww=20+34*ph,rx=xx-w*.38-16*i,ry=ground+5+7*i;
  set(waves[i],{d:'M'+(rx-ww)+' '+ry+' q'+ww+' -8 '+ww*2+' 0',opacity:quiet?.25:.7*(1-ph)});
 }
 if(['horse','dogsled','bike'].includes(k)){
  const snow=k==='dogsled';for(let i=0;i<bursts.length;i++){
   const ph=quiet?1:(t*1.4+i*.19)%1;
   set(bursts[i],{cx:xx-w*.36-(15+(i%4)*8)*ph,cy:ground-3-(5+i%4*6)*Math.sin(Math.PI*ph),r:2+(i%3)*1.3+3*ph,fill:snow?'#e9f9ff':k==='horse'?'#c6a575':'#cbd2be',stroke:snow?'#a1d1e6':'none',opacity:quiet?0:.64*(1-ph)});
  }
 }
 return true;
}
// Map coordinates mark the start and end of the walk, even when a prop flies offscreen.
const events={
 coffee:['Washington hot coffee',115,76,4.4],
 director:['California film director',105,322,4],
 pizza:['New York stretchy pizza',820,157,4.8],
 jazz:['Louisiana jazz',584,493,5.4],
 lasso:['Texas lasso mishap',421,459,4.8],
 rushmore:['South Dakota photo op',405,180,5],
 ski:['Colorado snowball ski',270,253,5,362,327],
 volcano:['Hawaii volcano soot',285,565,5],
 fish:['Michigan big catch',654,198,5.4],
 salmon:['Alaska bear and salmon',121,550,5],
 lobster:['Maine lobster chase',913,107,4.5,728,229],
 geyser:['Wyoming geyser',272,192,4.8],
 ufo:['★ Nevada UFO ride',142,276,6.4,236,263],
 tornado:['★ Kansas tornado ride',428,297,5.6,497,321],
 rocket:['★ Florida space trip',783,537,6.6]
};
const secrets=['ufo','tornado','rocket'];
for(const [key,[label,x,y,seconds,X=x,Y=y]] of Object.entries(events)){
 specs[key]={label,route:[[x,y,key,seconds,X,Y]]};
}
const stage=node('g',{display:'none','pointer-events':'none'});
const defs=node('defs',{},stage);
for(const name of ['town','wild','sky']){
 node('image',{id:'trip-'+name,href:'muse-trip-'+name+'.webp',width:1080,height:810},defs);
}
function layer(){
 const view=node('svg',{overflow:'hidden'},stage),pic=node('use',{},view);
 let last=-1;
 return (id,x,y,size,angle=0)=>{
  if(id!==last){
   if(id>=36){
    set(view,{viewBox:'836 836 418 418'});
    set(pic,{href:id===36?'#localPic':'#localAlt'});
   }else{
   const sheet=['town','wild','sky'][Math.floor(id/12)],row=Math.floor(id%12/4);
   const [top,h]=sheet==='sky'?[[0,264],[269,240],[515,290]][row]:[row*270,270];
   set(view,{viewBox:[id%4*270,top,270,h].join(' ')});
   set(pic,{href:'#trip-'+sheet});
   }
   last=id;
  }
  set(view,{display:size>0?'inline':'none',x:x-size/2,y:y-size,width:size,height:size,transform:'rotate('+angle+' '+x+' '+(y-size/2)+')'});
 };
}
const backdrop=layer();
const beam=node('path',{fill:'#51e3ef',opacity:.52},stage);
const hero=layer(),front=layer();
const accents=Array.from({length:7},()=>node('text',{'text-anchor':'middle','paint-order':'stroke',stroke:'white','stroke-width':3,'font-weight':900},stage));
const flash=node('circle',{fill:'white'},stage);
function eventFrame(k,t,u,quiet){
 const [,sx,sy,,ex,ey]=events[k];
 if(quiet){t=0;u=0}
 const span=(a,b)=>clamp((u-a)/(b-a),0,1);
 const ease=(a,b)=>{const p=span(a,b);return p*p*(3-2*p)};
 const pulse=Math.sin(Math.PI*u),wave=Math.sin(t*6),flip=ms=>Math.floor(t*1000/ms)%2;
 const x=clamp(sx,103,857),y=clamp(sy,201,574);
 let used=0;
 function mark(symbol,a,b,color='#ff8a12',size=28){
  const n=accents[used++];n.textContent=symbol;set(n,{x:a,y:b,fill:color,'font-size':size,display:'inline'});
 }
 function spray(a,b,symbol,color){
  for(let j=0;j<6;j++){
   const p=(t*1.45+j/6)%1;
   mark(symbol,a+(j%2?1:-1)*(30+j*12)*p,b-75*Math.sin(p*Math.PI),color,17-8*p);
  }
 }
 // Keep the rear and front layers independent of the character.
 backdrop(0,0,0,0);front(0,0,0,0);set(beam,{display:'none'});set(flash,{display:'none'});
 switch(k){
 case 'coffee':{
  const hot=u>.52&&u<.81;
  hero(hot?24:u>.23&&u<.52?1:0,x,y-(hot?25*Math.sin(span(.52,.81)*Math.PI):0),190,hot?wave*6:0);
  if(hot)mark('Hot!',x+112,y-149,'#db4219',22);
  break;
 }
 case 'director':{
  const clap=t%1.3>.78;
  hero(clap?3:2,x,y,195);
  if(clap)mark('Clink!',x+82,y-140,'#1c5895',22);
  break;
 }
 case 'pizza':hero(flip(950)?5:4,x,y,188,3*wave);break;
 case 'jazz':{
  const plays=t%1.8>.36;
  hero(plays?7:6,x,y-6*Math.abs(wave),185,4*wave);
  if(plays)for(let j=0;j<4;j++){
   const p=(t*.65+j/4)%1;
   mark(j%2?'♫':'♪',x+86+94*p,y-114-96*p+10*wave,['#ec4b72','#1186b8'][j%2],32-13*p);
  }
  break;
 }
 case 'lasso':hero(u<.62?8:9,x,y,202,u<.62?9*Math.sin(10*t):4*wave);break;
 case 'rushmore':{
  backdrop(23,x-21,y,228);
  hero(u<.49?10:11,x+82,y-55*ease(.35,.58),144);
  if(!quiet&&Math.abs(u-.49)<.046)set(flash,{display:'inline',cx:x+88,cy:y-90,r:116,opacity:1-Math.abs(u-.49)/.046});
  break;
 }
 case 'ski':{
  const p=ease(0,.69),a=mix(sx,ex,p),b=mix(sy,ey,p);
  hero(u<.69?12:13,a,b,171,u<.69?9+wave*5:6*wave*(1-span(.69,1)));
  if(u<.83)spray(a-46,b-6,'✦','#54bdef');break;
 }
 case 'volcano':{
  if(u>.32)backdrop(22,x-64,y,166);
  hero(u<.54?14:15,x+44,y-42*Math.sin(Math.PI*span(.38,.69)),165,5*wave);
  if(u>.32&&u<.7)spray(x-62,y-114,'●','#ff611c');break;
 }
 case 'fish':{
  const pull=ease(.36,.55)-ease(.66,.84);
  hero(u>.36&&u<.85?17:16,x+49*pull,y,209,7*pull);
  if(pull>.3)spray(x+108,y-28,'●','#219ddf');break;
 }
 case 'salmon':hero(u<.48?18:19,x,y-10*Math.abs(wave),225);if(u>.48)mark('★',x+4,y-192,'#ffb000');break;
 case 'lobster':{
  const a=mix(833,ex,u),b=mix(177,ey,u);

  // Reflect the running pose and lobster together to chase west.
  set(stage,{transform:'translate('+(2*a)+' 0) scale(-1 1)'});
  backdrop(20+flip(190),a-79,b-8*Math.abs(wave),88);
  hero(36+flip(175),a,b-19*Math.abs(Math.sin(t*9)),151,-8);break;
 }
 case 'geyser':{
  const lift=ease(.19,.38)-ease(.64,.84),base=231;
  if(lift>0)backdrop(31,x,base,144*lift);
  hero(lift>.08?(flip(360)?28:29):u>.8?26:24,x,base-100*lift,122,12*wave*lift);
  if(lift>.5)spray(x,base-100*lift,'●','#5cbeff');break;
 }
 case 'ufo':{
  const shipX=mix(sx,ex,ease(.44,.63)),ground=mix(sy,ey,ease(.44,.63));
  const lift=ease(.2,.43)-ease(.65,.83);
  const shipY=110-185*(1-ease(0,.18)+ease(.82,1));
  if(lift>0)set(beam,{display:'inline',d:'M'+(shipX-18)+' 79h36L'+(shipX+74)+' '+ground+'h-148Z'});
  hero(u>.82?26:lift>0?25:24,shipX,mix(ground,79,lift),158*(1-lift),lift*36);
  front(27,shipX,shipY,135);break;
 }
 case 'tornado':{
  const a=mix(sx,ex,u),lift=ease(.08,.3)-ease(.72,.94),spin=8*Math.PI*span(.1,.92);
  if(lift>0)backdrop(30,a,y,236*lift,9*wave);
  hero(u>.93?26:lift>0?29:24,a+126*lift*Math.sin(spin),y-90*lift+18*lift*Math.cos(spin),151,spin*180/Math.PI);
  break;
 }
 case 'rocket':{
  if(u<.17)hero(32,x,y,166);
  else if(u<.55){
   const rise=span(.28,.54);
   hero(u<.28?33:34,x+2*wave,y-740*rise*rise,226);
   if(u>.26&&u<.4)spray(x,y,'●','#ff8524');
  }else hero(u>.94?32:35,x+40*Math.sin(t*3)*pulse,mix(-10,y,ease(.55,.94)),u>.94?166:210,6*wave);
  break;
 }
 }
 for(;used<accents.length;used++)accents[used].setAttribute('display','none');
}

const labels=Object.fromEntries(Object.entries(specs).map(([k,s])=>[k,s.label]));
const places=Object.fromEntries(Object.entries(specs).map(([k,s])=>[k,s.route[0].slice(0,2)]));
function group(k){return specs[k]?specs[k].route.map(r=>r.slice()):null}
window.museAdventures={labels,places,keys:Object.keys(clips),events:Object.keys(events).filter(k=>!secrets.includes(k)),secrets,has:k=>!!specs[k],group,render,clear};
})();
