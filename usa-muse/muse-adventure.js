(()=>{
'use strict';
const NS='http://www.w3.org/2000/svg';
const root=document.getElementById('museAdventureShow');if(!root)return;
const specs={
 rappel:{label:'アリゾナ・ロープ探検',h:195.6,route:[[204,309,'rappel',5.4,222,478]]},
 canoe:{label:'ミシシッピ川・カヌー',h:147,route:[[552,306,'canoe',6.2,586,484]]},
 balloon:{label:'ニューメキシコ・気球',h:220.8,route:[[305,407,'balloon',6.8,345,406]]},
 horse:{label:'テキサス・乗馬',h:166,route:[[375,445,'horse',5.4,510,480]]},
 dogsled:{label:'アラスカ・犬ぞり',h:153.6,route:[[128,529,'dogsled',5.0,192,548]]},
 bike:{label:'オレゴン・マウンテンバイク',h:171.6,route:[[90,190,'bike',5.2,218,238]]}
};
const clamp=(n,a,b)=>Math.max(a,Math.min(b,n)),mix=(a,b,t)=>a+(b-a)*t;
function node(tag,attrs,parent=root){const n=document.createElementNS(NS,tag);set(n,attrs);parent.appendChild(n);return n}
function set(n,attrs){for(const[k,v]of Object.entries(attrs))n.setAttribute(k,String(v))}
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
const actor=node('g',{},root);
const crop=node('svg',{overflow:'hidden'},actor);
const sheets={};
for(const key of ['air','land']){
 sheets[key]=node('image',{width:1254,height:1254,href:'muse-adventure-'+key+'.webp'},crop);
}
let active='',lastCel=-1;
const clear=()=>{if(active){active='';root.setAttribute('display','none');}};
function render(k,x,y,t,u,quiet=false){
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
const labels=Object.fromEntries(Object.entries(specs).map(([k,s])=>[k,s.label]));
const places=Object.fromEntries(Object.entries(specs).map(([k,s])=>[k,s.route[0].slice(0,2)]));
function group(k){return specs[k]?specs[k].route.map(r=>r.slice()):null}
window.museAdventures={labels,places,keys:Object.keys(specs),has:k=>!!specs[k],group,render,clear};
})();
