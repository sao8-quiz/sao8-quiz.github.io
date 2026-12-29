'use strict';
// Game sprite positions use the map's 570 x 730 view box, anchored at the feet.
const PAPU_HOME={x:421,y:715};
const PAPU_POSES={
 basic:{file:'basic.webp',w:100,h:134},
 jump:{file:'jump.webp',w:108,h:140},
 research:{file:'research.webp',w:100,h:134},
 nap:{file:'nap.webp',w:148,h:77},
 cheek:{file:'cheek.webp',w:148,h:77},
 hang:{file:'hang.webp',w:106,h:148},
 peace:{file:'peace.webp',w:100,h:134},
 campfire:{file:'campfire.gif',still:'campfire-still.webp',w:140,h:140}
};
for(const id of Object.keys(LOCAL_TITLES))PAPU_POSES['local-'+id]={file:'../local/'+id+'.gif',still:'../local/'+id+'.webp',w:156,h:156};
let papuDayIdle=0,papuNightIdle=0;
const PAPU_LABELS=['ちびパプちゃん（タップ・ドラッグ）','Papu (tap or drag)','小帕普（點擊或拖曳）','小帕普（点击或拖动）','꼬마 파푸 (탭 또는 드래그)','Papu (toca o arrastra)'];
function papuMarkup(language){
 const p=PAPU_POSES.basic;
 return `<g id="papu-actor" role="button" tabindex="0" aria-label="${PAPU_LABELS[language]}" data-pose="basic" transform="translate(${PAPU_HOME.x} ${PAPU_HOME.y})"><image class="papu-sprite" href="papu/${p.file}" x="${-p.w/2}" y="${-p.h}" width="${p.w}" height="${p.h}" preserveAspectRatio="xMidYMax meet"/><rect class="papu-hit" x="${-p.w/2}" y="${-p.h}" width="${p.w}" height="${p.h}" rx="12"/></g>`;
}
function papuDestination(p){
 const x=Math.max(82,Math.min(488,p.x+(p.x<175?-49:54)));
 return {x,y:Math.max(164,Math.min(695,p.y+32))};
}
class PapuMotion {
 constructor(svg,{night=false,feedback='',thinking=false,move=false,localId='',destination=PAPU_HOME}={}){
  this.svg=svg;this.actor=svg.querySelector('#papu-actor');
  if(!this.actor)return;
  this.sprite=this.actor.querySelector('image');this.hit=this.actor.querySelector('rect');
  this.pos={...PAPU_HOME};this.reduced=window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  this.night=night;this.campFirst=night;this.thinking=thinking;this.zoomed=false;this.paused=false;this.disposed=false;
  this.dragPointer=null;this.dragging=false;this.idle=false;this.reacting=false;
  this.base=feedback==='ok'?'peace':feedback==='skip'||thinking?'research':'basic';
  this.pose(this.base);
  if(feedback==='ok'&&move){
   this.reacting=true;this.pose('jump');this.travel(destination,650,52);
   this.afterReaction(850,()=>{this.pose(PAPU_POSES['local-'+localId]?'local-'+localId:'peace');this.afterReaction(3600,()=>{this.pose('peace');this.travel(PAPU_HOME,400,0);this.afterReaction(400,()=>{this.reacting=false;this.schedule()})})});
  }else this.schedule();
 }
 pose(name){
  if(this.disposed||!this.actor)return;
  const p=PAPU_POSES[name],file=this.reduced&&p.still?p.still:p.file;
  this.actor.dataset.pose=name;this.sprite.setAttribute('href','papu/'+file);
  for(const el of [this.sprite,this.hit]){
   el.setAttribute('x',-p.w/2);el.setAttribute('y',-p.h);el.setAttribute('width',p.w);el.setAttribute('height',p.h)
  }
 }
 position(x,y){
  this.pos={x,y};this.actor.setAttribute('transform',`translate(${x} ${y})`);
 }
 stopTravel(){if(this.frame!=null)cancelAnimationFrame(this.frame);this.frame=null}
 travel(dest,duration,hop){
  this.stopTravel();
  if(this.reduced||!duration){this.position(dest.x,dest.y);return}
  const origin={...this.pos},start=performance.now();
  const frame=now=>{
   if(this.disposed)return;
   const p=Math.min(1,(now-start)/duration),q=p*p*(3-2*p);
   this.position(origin.x+(dest.x-origin.x)*q,origin.y+(dest.y-origin.y)*q-hop*Math.sin(Math.PI*p));
   this.frame=p<1?requestAnimationFrame(frame):null;
  };
  this.frame=requestAnimationFrame(frame)
 }
 afterReaction(ms,fn){clearTimeout(this.reactionTimer);this.reactionTimer=setTimeout(()=>{if(!this.disposed)fn()},ms)}
 clearReaction(){clearTimeout(this.reactionTimer);this.reacting=false;this.stopTravel()}
 canIdle(){return !this.disposed&&!this.paused&&!this.zoomed&&!document.hidden&&!this.reacting&&this.dragPointer===null}
 stopIdle(restore=true){
  clearTimeout(this.idleTimer);
  if(this.idle&&restore){this.idle=false;this.pose(this.base)}
  else this.idle=false;
 }
 schedule(){
  clearTimeout(this.idleTimer);
  if(!this.canIdle())return;
  this.idleTimer=setTimeout(()=>this.startIdle(),20000+Math.random()*20000)
 }
 startIdle(){
  if(!this.canIdle())return;
  let pose;
  if(this.campFirst){pose='campfire';this.campFirst=false}
  else if(this.night)pose=['nap','cheek','campfire','research'][papuNightIdle++%4];
  else pose=['nap','cheek','research'][papuDayIdle++%3];
  this.idle=true;this.pose(pose);
  this.idleTimer=setTimeout(()=>{this.stopIdle();this.schedule()},pose==='campfire'?16000:9000+Math.random()*4000)
 }
 activity(){
  if(!this.actor||this.disposed)return;
  this.stopIdle();this.schedule();
 }
 pause(){
  this.paused=true;this.stopIdle();
  if(this.dragPointer!==null)this.endPointer(null,true)
 }
 resume(){this.paused=false;this.schedule()}
 setZoom(zoomed){
  if(this.zoomed===zoomed)return;this.zoomed=zoomed;
  if(zoomed){
   this.stopIdle();this.actor.setAttribute('visibility','hidden');this.actor.setAttribute('tabindex','-1');this.actor.setAttribute('aria-hidden','true')
  }else{
   this.actor.removeAttribute('visibility');this.actor.setAttribute('tabindex','0');this.actor.removeAttribute('aria-hidden');this.schedule()
  }
 }
 point(e){return new DOMPoint(e.clientX,e.clientY).matrixTransform(this.svg.getScreenCTM().inverse())}
 beginPointer(e){
  if(this.zoomed||this.dragPointer!==null||this.paused)return false;
  this.dragPointer=e.pointerId;this.down={x:e.clientX,y:e.clientY};this.dragging=false;
  this.stopIdle();this.clearReaction();this.svg.setPointerCapture(e.pointerId);
  return true
 }
 movePointer(e){
  if(e.pointerId!==this.dragPointer)return false;
  if(!this.dragging&&Math.hypot(e.clientX-this.down.x,e.clientY-this.down.y)>6){
   this.dragging=true;this.pose('hang');this.actor.classList.add('papu-dragging')
  }
  if(this.dragging){
   const p=this.point(e);
   this.position(Math.max(56,Math.min(514,p.x)),Math.max(150,Math.min(719,p.y+137)))
  }
  return true;
 }
 celebrate(){
  this.stopIdle();this.clearReaction();this.pose('peace');this.reacting=true;
  this.travel(PAPU_HOME,300,0);
  this.afterReaction(2200,()=>{this.reacting=false;this.pose(this.base);this.schedule()})
 }
 endPointer(e,cancel=false){
  if(this.dragPointer===null||(e&&e.pointerId!==this.dragPointer))return false;
  const wasDragging=this.dragging;this.dragPointer=null;this.dragging=false;this.actor.classList.remove('papu-dragging');
  if(wasDragging||cancel){this.pose(this.base);this.travel(PAPU_HOME,300,12);this.schedule()}
  else this.celebrate();
  return true;
 }
 dispose(){
  this.disposed=true;clearTimeout(this.idleTimer);clearTimeout(this.reactionTimer);this.stopTravel();
 }
}
