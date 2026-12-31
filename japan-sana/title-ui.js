function sanaResetNotice(){
 const messages={"ja": "学習記録・設定と、集めたお土産がすべて消えます。購入版の解放状態は残ります。", "en": "All learning records, settings and collected souvenirs will be erased. Your purchase stays unlocked.", "es": "Se borrarán el progreso, los ajustes y todos los recuerdos. La compra seguirá activa.", "ko": "학습 기록, 설정과 모은 선물이 모두 삭제됩니다. 구매 내역은 유지됩니다.", "zh-TW": "將清除所有學習紀錄、設定與收集的伴手禮。已購買的解鎖狀態會保留。", "zh-CN": "将清除所有学习记录、设置与收集的伴手礼。已购买的解锁状态会保留。"};
 return messages[new URLSearchParams(location.search).get('lang')] || messages[document.documentElement.lang] || messages.ja;
}
;/* PWA manifest for this title. Keep the game HTML and save data unchanged. */
(()=>{
 if(!document.head.querySelector('link[rel="manifest"]')){
  const manifest=document.createElement('link');manifest.rel='manifest';manifest.href=new URLSearchParams(location.search).get('lang')==='zh-TW'?'./manifest-tw.webmanifest':'./manifest.webmanifest?v=2';document.head.appendChild(manifest);
 }
})();
/* Title interactions, attached before the large game bundle is parsed. */
(function(){
  'use strict';
  const $ = id => document.getElementById(id);
  const screen=$('sanaTitle'), start=$('sanaStart'), badge=$('sanaPaidBadge'), look=$('sanaTitleLookback'), crouch=$('sanaTitleCrouch'), peace=$('sanaTitlePeace'), wink=$('sanaTitleWink'), maid=$('sanaTitleMaid'), maidWink=$('sanaTitleMaidWink'), status=$('sanaTitleStatus'), series=$('sanaSeries');
  const kyushu=$('sanaKyushu');
  const kyushuTaps=[];
  function countKyushuTap(event){
    if(!paid||screen.hidden||event.target!==kyushu||event.button!==0){
      kyushuTaps.length=0;
      return;
    }
    const now=event.timeStamp;
    while(kyushuTaps.length&&now-kyushuTaps[0]>2000)kyushuTaps.shift();
    kyushuTaps.push(now);
    if(kyushuTaps.length===4){
      kyushuTaps.length=0;
      app.relock();
    }
  }
  // Count a physical tap once, even if a browser suppresses the follow-up click.
  if(window.PointerEvent){
    window.addEventListener('pointerup',event=>{
      if(event.isPrimary)countKyushuTap(event);
    },true);
    window.addEventListener('pointercancel',()=>{kyushuTaps.length=0;},true);
  }
  window.addEventListener('click',event=>{
    if(!window.PointerEvent||event.detail===0)countKyushuTap(event);
  },true);
  const normal=$('sanaTitleNormal');
  const mikoTitle=new Image();
  mikoTitle.id='sanaTitleMiko';mikoTitle.className='sana-splash-art';
  mikoTitle.hidden=true;mikoTitle.alt='';mikoTitle.setAttribute('aria-hidden','true');
  const sky=document.createElement('div'),celestial=new Image();
  sky.id='sanaTitleTennyo';sky.className='sana-splash-art';sky.hidden=true;
  celestial.alt='';sky.append(celestial);
  const miniSky=sky.cloneNode(false),chibi=new Image();
  miniSky.id='sanaTitleTennyoMini';
  chibi.alt='';miniSky.append(chibi);
  const moonSky=sky.cloneNode(false),moon=new Image();
  moonSky.id='sanaTitleTennyoMoon';
  moon.alt='';moonSky.append(moon);
  const mikoLayer=sky.cloneNode(false),mikoBack=new Image();
  mikoLayer.id='sanaTitleMikoSeated';
  mikoBack.alt='';mikoLayer.append(mikoBack);
  normal.after(mikoTitle,mikoLayer,sky,miniSky,moonSky);
  // Soft displacement fields follow the ribbon, leaving the face and crown still.
  function addSilkMotion(layer){
    if(layer.querySelector('svg'))return;
    const full=layer===sky, lunar=layer===moonSky,shrine=layer===mikoLayer;
    const [width,height]=shrine?[300,300]:lunar?[400,600]:full?[470,835]:[340,495];
    const ns='http://www.w3.org/2000/svg';
    function svg(parent,name,attrs){
      const el=document.createElementNS(ns,name);
      for(const [key,value] of Object.entries(attrs))el.setAttribute(key,value);
      parent.append(el);
      return el;
    }
    const defs=svg(layer,'svg',{width:0,height:0,'aria-hidden':'true'});
    const filter=svg(defs,'filter',{id:shrine?'sanaMikoSilk':lunar?'sanaMoonSilk':full?'sanaFullSilk':'sanaSilk','color-interpolation-filters':'sRGB',x:'-10%',y:'-10%',width:'120%',height:'120%'});
    function wave(input,result,duration,points){
      const map=document.createElement('canvas');
      map.width=width*1.2;map.height=height*1.2;
      const ctx=map.getContext('2d');
      ctx.fillStyle='#808080';ctx.fillRect(0,0,map.width,map.height);
      ctx.translate(width*.1,height*.1);
      for(const [x,y,rx,ry,color] of points){
        ctx.save();ctx.translate(x,y);ctx.scale(rx,ry);
        const g=ctx.createRadialGradient(0,0,.16,0,0,1);
        g.addColorStop(0,color);g.addColorStop(1,'#808080');
        ctx.fillStyle=g;ctx.fillRect(-1,-1,2,2);ctx.restore();
      }
      svg(filter,'feImage',{href:map.toDataURL(),preserveAspectRatio:'none',result:result+'Map'});
      const move=svg(filter,'feDisplacementMap',{in:input,in2:result+'Map',xChannelSelector:'R',yChannelSelector:'G',result});
      svg(move,'animate',{attributeName:'scale',values:'-10;10;-10',dur:duration,repeatCount:'indefinite',calcMode:'spline',keySplines:'.42 0 .58 1;.42 0 .58 1'});
    }
    if(shrine){
      // Keep the wink, sash, knees and sandals still.
      wave('SourceGraphic','locks','3.4s',[
        [66,131,40,33,'#cbcf80'],[40,172,48,45,'#eac480'],
        [36,213,32,34,'#c84980']
      ]);
      wave('locks','sleeve','4.1s',[
        [82,239,41,21,'#73e780'],[229,211,24,11,'#c6c480']
      ]);
      return;
    }
    if(lunar){
      // The crescent, blossom and hands stay anchored to the floating portrait.
      wave('SourceGraphic','halo','4.2s',[
        [94,80,65,46,'#aaf880'],[28,150,48,62,'#f3b680'],
        [59,220,57,19,'#acd880'],[268,60,24,20,'#9a2080'],
        [306,115,27,42,'#e72580']
      ]);
      wave('halo','tails','3.6s',[
        [35,439,23,41,'#f3a580'],[351,439,50,39,'#ef3480'],
        [348,511,45,62,'#26b580'],[286,489,31,46,'#fed980'],
        [270,562,36,41,'#14a680']
      ]);
      wave('tails','hair','3.1s',[
        [68,263,43,38,'#c6bd80'],[31,315,43,34,'#ebac80'],
        [308,213,37,48,'#de6580'],[300,272,27,24,'#bd4b80']
      ]);
      return;
    }
    if(full){
      // Poster coordinates before the title crop. Keep the fingers and hair still.
      wave('SourceGraphic','loop','4.8s',[
        [277,351,42,32,'#93ff80'],[232,401,31,43,'#fba880'],
        [442,392,24,39,'#512580'],[424,615,33,29,'#12dc80']
      ]);
      wave('loop','silk','3.8s',[
        [413,333,30,27,'#61f580'],[433,361,22,24,'#1bb080'],
        [211,557,29,26,'#eeda80'],[229,585,23,22,'#da2680'],
        [400,638,19,21,'#e4ff80']
      ]);
      return;
    }
    wave('SourceGraphic','loop','4.8s',[[26,98,58,74,'#ffdc80'],[90,42,60,38,'#aaff80'],[311,115,54,72,'#002080'],[264,385,51,51,'#ff3280']]);
    wave('loop','silk','3.8s',[[244,43,70,34,'#54ff80'],[312,326,51,73,'#06dc80'],[55,337,65,36,'#da1080']]);
  }
  function tennyoSelected(){return paid&&app?.isTennyo?.();}
  function mikoSelected(){return !!(paid&&app&&app.isMiko&&app.isMiko());}
  const seated=$('sanaTitleSeated');
  if(seated)seated.src=new URL('title-maid-seated.webp?v=5',document.baseURI).href;
  const sparkler=$('sanaTitleSparkler'), fire=$('sanaFire');
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  const rareChance=.08;
  const isSecret=()=>pose==='seated'||pose==='sparkler'||pose==='tennyoMoon'||pose==='mikoSeated';
  let fireFrame=0;
  function syncFire(){
    cancelAnimationFrame(fireFrame);
    fire.hidden=screen.hidden||document.hidden||sparkler.hidden||reducedMotion.matches;
    if(fire.hidden)return;
    const ctx=fire.getContext('2d');
    if(!ctx)return;
    const glow=ctx.createRadialGradient(0,0,1,0,0,68);
    glow.addColorStop(0,'#fffce2');
    glow.addColorStop(.18,'#ffb124b0');
    glow.addColorStop(1,'#ff520000');
    const sparks=[];
    let next=0;
    function draw(now){
      ctx.setTransform(1,0,0,1,120,120);
      ctx.clearRect(-120,-120,240,240);
      ctx.globalCompositeOperation='lighter';
      ctx.globalAlpha=.72+.21*Math.sin(now*.024)+.06*Math.cos(now*.079);
      ctx.fillStyle=glow;
      ctx.fillRect(-70,-70,140,140);
      if(now>=next){
        next=now+65+Math.random()*160;
        for(let i=0;i<6;i++){
          const a=Math.random()*Math.PI*2,v=140+Math.random()*190;
          sparks.push({start:now,vx:v*Math.cos(a),vy:v*Math.sin(a),life:.17+.11*Math.random()});
        }
      }
      for(let i=sparks.length-1;i>=0;i--){
        const s=sparks[i],t=(now-s.start)/1000;
        if(t>=s.life){sparks.splice(i,1);continue;}
        const prev=Math.max(0,t-.052);
        ctx.globalAlpha=1-(t/s.life)**2;
        ctx.lineWidth=1.8;
        ctx.strokeStyle=t<.09?'#fffcca':'#ffac30';
        ctx.beginPath();
        ctx.moveTo(s.vx*prev,s.vy*prev+240*prev*prev);
        ctx.lineTo(s.vx*t,s.vy*t+240*t*t);
        ctx.stroke();
      }
      fireFrame=requestAnimationFrame(draw);
    }
    fireFrame=requestAnimationFrame(draw);
  }
  reducedMotion.addEventListener('change',syncFire);
  document.addEventListener('visibilitychange',syncFire);
  let poseSeen=false;
  const trial=$('sanaTrialBadge'), unlock=$('sanaUnlockOpen'), dialog=$('sanaUnlockDialog');
  const code=$('sanaUnlockCode'), msg=$('sanaUnlockMsg');
  unlock.addEventListener('click',()=>{
    code.value='';msg.textContent='';dialog.showModal();
  });
  $('sanaUnlockCancel').addEventListener('click',()=>dialog.close());
  $('sanaUnlockForm').addEventListener('submit',event=>{
    event.preventDefault();
    if(!app){msg.textContent='読み込み中です。もう一度お試しください。';return;}
    app.unlock(code.value,msg);
  });
  let app=null, pending=null, paid=false, pose="normal", winkTimer=0, winkEnd=0;
  const poseKey='japan47_sana_title_pose';
  try{const saved=localStorage.getItem(poseKey);poseSeen=saved!==null;}catch(e){}
  function remember(key,value){try{localStorage.setItem(key,value);}catch(e){}}
  let glintEnd=0,firstGlint=0;
  function sparkleBadge(){
    if(screen.hidden||document.hidden||reducedMotion.matches)return;
    const target=paid?badge:trial;
    clearTimeout(firstGlint);
    if(target.classList.contains('is-sparkling')){
      target.classList.remove('is-sparkling');
      void target.offsetWidth;
    }
    clearTimeout(glintEnd);
    target.classList.add('is-sparkling');
    glintEnd=setTimeout(()=>target.classList.remove('is-sparkling'),1200);
  }
  function stopWink(){
    clearInterval(winkTimer);
    clearTimeout(firstGlint);
    clearTimeout(winkEnd);
    clearTimeout(glintEnd);
    for(const el of [trial,badge])el.classList.remove('is-sparkling');
    for(const el of [wink,maidWink])el.classList.remove('is-winking');
  }
  function maidSelected(){return !!(paid&&app&&typeof app.isMaid==='function'&&app.isMaid());}
  function titleCycle(){
    const list=['normal'];
    if(!paid)return list.concat('peace');
    if(app.canMaid())list.push('maid');
    if(app.canMiko())list.push('miko');
    if(app.canTennyo())list.push('tennyo','tennyoMini');
    return list.concat('lookback','crouch','peace');
  }
  function syncWardrobe(){
    const chosen=tennyoSelected()?'tennyo':mikoSelected()?'miko':maidSelected()?'maid':'normal';
    pose=titleCycle().includes(chosen)?chosen:'normal';
  }
  function scheduleWink(){
    stopWink();
    if(screen.hidden||document.hidden||reducedMotion.matches)return;
    firstGlint=setTimeout(sparkleBadge,1200);
    let winkNext=false;
    winkTimer=setInterval(function(){
      if(screen.hidden||document.hidden)return;
      sparkleBadge();
      if(winkNext&&(pose==='normal'||pose==='maid')&&!screen.hasAttribute('data-loading')){
        const frame=maid.hidden?wink:maidWink;
        frame.classList.add('is-winking');
        winkEnd=setTimeout(()=>frame.classList.remove('is-winking'),650);
      }
      winkNext=!winkNext;
    },4000);
  }
  reducedMotion.addEventListener('change',scheduleWink);
  let currentArt=null;
  function showArt(next){
    if(currentArt===next){syncFire();return;}
    currentArt=next;
    clearTimeout(winkEnd);
    for(const el of [wink,maidWink])el.classList.remove('is-winking');
    next.fetchPriority='high';
    function reveal(){
      if(currentArt!==next)return;
      const selected=next.naturalWidth?next:normal;
      for(const art of [normal,maid,mikoTitle,look,crouch,peace,seated,sparkler]){
        art.hidden=art!==selected;
      }
      mikoLayer.hidden=selected!==mikoBack;
      if(selected===mikoBack)addSilkMotion(mikoLayer);
      sky.hidden=selected!==celestial;
      if(selected===celestial)addSilkMotion(sky);
      if(selected===chibi)addSilkMotion(miniSky);
      miniSky.hidden=selected!==chibi;
      if(selected===moon)addSilkMotion(moonSky);
      moonSky.hidden=selected!==moon;
      portrait.dataset.shape=selected===chibi||selected===moon||selected===mikoBack?'miniSky':selected===celestial?'sky':selected===seated?'seated':selected===sparkler||selected===crouch?'low':'standing';
      screen.removeAttribute('data-loading');
      syncFire();
    }
    if(next.complete)reveal();
    else next.decode().then(reveal,reveal);
  }
  function update(){
    const showMaid=pose==='maid';
    maidWink.hidden=!showMaid;
    const unlocked=titleCycle();
    if(unlocked.includes('miko')&&!mikoTitle.hasAttribute('src'))mikoTitle.src='miko/title.webp';
    if(unlocked.includes('miko')&&!mikoBack.hasAttribute('src'))mikoBack.src='title-miko-seated.webp';
    if(unlocked.includes('tennyo')&&!celestial.hasAttribute('src'))celestial.src='title-tennyo.webp';
    if(unlocked.includes('tennyoMini')&&!chibi.hasAttribute('src'))chibi.src='tennyo.webp';
    if(unlocked.includes('tennyo')&&!moon.hasAttribute('src'))moon.src='title-tennyo-moon.webp';
    const art={normal,maid,miko:mikoTitle,mikoSeated:mikoBack,tennyo:celestial,tennyoMini:chibi,tennyoMoon:moon,lookback:look,crouch,peace,seated,sparkler};
    showArt(art[pose]||normal);
    kyushu.hidden=!paid;
    trial.hidden=paid;
    trial.setAttribute('aria-pressed',String(!paid&&pose==='peace'));
    unlock.disabled=paid;
    if(paid){
      document.title=document.title.replace('｜無料体験版','｜購入版');
      $('sanaUnlockStep').textContent='この端末では解除済みです。';
    }
    unlock.querySelector('span').textContent=paid?'✓ 解除済み':'アンロック';
    badge.hidden=!paid;
    badge.setAttribute('aria-pressed',String(paid&&pose!=="normal"));
  }
  function changePose(){
    if(!paid){
      pose=pose==='normal'?'peace':'normal';
      update();sparkleBadge();return;
    }
    const cycle=titleCycle();
    const wasPeace=pose==='peace';
    // A bonus after the matching unlocked outfit. Resume the normal cycle on the next tap.
    const from=pose==='mikoSeated'?'miko':pose==='tennyoMoon'?'tennyoMini':pose;
    const next=cycle[(cycle.indexOf(from)+1)%cycle.length];
    const bonus=pose==='miko'?'mikoSeated':pose==='tennyoMini'?'tennyoMoon':null;
    pose=bonus&&cycle.includes(pose)&&Math.random()<rareChance?bonus:next;
    if(next==='normal'&&cycle.includes('maid')&&poseSeen&&wasPeace){
      const roll=Math.random();
      if(roll<rareChance/2&&seated.naturalWidth)pose='seated';
      else if(roll<rareChance&&sparkler.naturalWidth)pose='sparkler';
    }
    poseSeen=true;
    remember(poseKey,isSecret()?'normal':pose);
    update();sparkleBadge();
  }
  const portrait=document.createElement('button');
  portrait.type='button';
  portrait.id='sanaChangePose';
  const poseLabels={ja:'サナちゃんの衣装・ポーズを切り替える',en:'Change Sana’s outfit or pose',ko:'사나의 의상과 포즈 변경',es:'Cambiar el atuendo o la pose de Sana','zh-CN':'切换纱奈的服装或姿势','zh-TW':'切換紗奈的服裝或姿勢'};
  const lang=new URLSearchParams(location.search).get('lang')||document.documentElement.lang;
  portrait.setAttribute('aria-label',poseLabels[lang]||poseLabels.en);
  trial.before(portrait);
  for(const control of [trial,badge,portrait])control.addEventListener('click',changePose);
  function request(mode){
    if(mode==='full'&&!window.confirm(sanaResetNotice()))return;
    if(!app){pending=mode;status.hidden=false;status.textContent='準備中です…';start.setAttribute('aria-busy','true');return;}
    pending=null;status.hidden=true;start.removeAttribute('aria-busy');stopWink();series.open=false;
    app.launch(mode);
  }
  start.addEventListener('click',()=>request('resume'));
  $('sanaFresh').addEventListener('click',()=>request('fresh'));
  $('sanaFull').addEventListener('click',()=>request('full'));
  document.addEventListener('visibilitychange',()=>{if(document.hidden){stopWink();}else scheduleWink();});
  window.addEventListener('pageshow',event=>{if(event.persisted)scheduleWink();});
  window.addEventListener('pagehide',()=>{stopWink();});
  window.sanaTitleController={
    ready:function(config){
      app=config;paid=!!config.paid;if(!paid)pose='normal';syncWardrobe();update();scheduleWink();
      window.showProfileStory?.($('titleProfilePanel'),paid,dialog);
      if(pending){const m=pending;pending=null;status.hidden=true;start.removeAttribute('aria-busy');stopWink();series.open=false;app.launch(m);}
      else if(config.launchOnce){stopWink();app.launch('resume');}
    },
    hide:function(){screen.hidden=true;syncFire();series.open=false;stopWink();},
    show:function(){screen.hidden=false;series.open=false;syncWardrobe();update();scheduleWink();},
    resetSettings:function(){poseSeen=false;pose='normal';remember(poseKey,'normal');}
  };
})();

;/* Map quiz title guide and home-screen help (title only). */
(function(){
'use strict';
const rootId="sanaTitle", seriesId="sanaSeries", styleText="\n#sanaTitle .sana-splash .sana-splash-menu{bottom:49%!important;grid-template-rows:repeat(2,minmax(0,1fr))!important;gap:clamp(4px,.7dvh,8px)!important}\n#sanaTitle #purchaseGuide .purchase-guide-trigger{top:52.5%!important;height:5.1%!important;left:3.5%!important;right:73.65%!important}\n#sanaTitle #sanaSeries .sana-series-trigger{top:52.5%!important;height:5.1%!important;left:27.15%!important;right:50%!important}\n#sanaTitle .sana-series-panel{top:51.4%!important;bottom:33.3%!important}\n#sanaTitle #purchaseGuide .purchase-guide-panel{top:clamp(24%,calc(72.1% - clamp(264px,76cqw,410px)),32.5%)!important;bottom:27.9%!important}\n#sanaTitle #officialLinks .official-link-panel{top:36.8%!important;bottom:32%!important}\n#sanaTitle #mapQuizTitleHelpToggle{left:3.5%!important;width:22.85%!important;top:58.3%!important;height:5.1%!important;min-height:0}\n#sanaTitle #officialLinksToggle{left:27.15%!important;width:22.85%!important;top:58.3%!important;height:5.1%!important;min-height:0}\n#sanaTitle #sanaTravel{left:27.15%!important;width:22.85%!important;top:64.1%!important;height:5.1%!important;min-height:0!important}\n#sanaTitle #mapQuizTitleInstallToggle{left:3.5%!important;width:22.85%!important;top:64.1%!important;height:5.1%!important;min-height:0!important;font-size:clamp(7px,2.15cqw,15px)!important;padding:1px 3px!important;gap:.12em!important;letter-spacing:0!important;white-space:nowrap}\n#sanaTitle #mapQuizTitleInstall:not([open]) .map-help-panel{display:none!important}\n#sanaTitle #mapQuizTitleInstall[open] .official-link-caret{transform:rotate(90deg)}\n#sanaTitle #mapQuizTitleInstallPanel{bottom:34.7%!important}\n\n#sanaTitle #sanaTravel button{min-height:0!important}\n#sanaTitle #mapQuizTitleHelp:not([open]) .map-help-panel{display:none!important}\n#sanaTitle #mapQuizTitleHelp[open] .official-link-caret{transform:rotate(90deg)}\n#sanaTitle .map-help-panel{position:absolute;z-index:12;top:5%;bottom:41.6%;left:4%;right:4%;box-sizing:border-box;padding:clamp(7px,1.5cqw,12px);overflow:auto;overscroll-behavior:contain;touch-action:pan-y;border:1.5px solid #e1b568;border-radius:8px;background:linear-gradient(160deg,#813a60,#44182f);box-shadow:0 5px 18px #120c28aa;color:#fff1ce;font:550 clamp(12px,3.3cqw,18px)/1.5 system-ui,sans-serif;text-align:left}\n#sanaTitle .map-help-panel .map-help-title{text-align:center;margin:0 0 .6em;font-size:1.3em;color:#ffe4a8}\n#sanaTitle .map-help-panel h3{font-size:1.05em;color:#ffe4a8;margin:.9em 0 .3em;padding-bottom:.1em;border-bottom:1px solid #a97c58}\n#sanaTitle .map-help-panel p{margin:0 0 .45em}\n#sanaTitle .map-help-panel ul,#sanaTitle .map-help-panel ol{padding-left:1.4em;margin:.35em 0 .7em}\n#sanaTitle .map-help-panel li{margin:.25em 0}\n#sanaTitle .map-help-panel a{color:#ffe29b;text-decoration:underline}\n#sanaTitle .map-help-panel .map-help-list{padding:0;list-style:none}\n#sanaTitle .map-help-panel .map-help-list li{display:grid;grid-template-columns:minmax(3.7em,22%) 1fr;align-items:start;gap:.6em;margin:.45em 0}\n#sanaTitle .map-help-icon{display:flex;align-items:center;justify-content:center;min-height:1.85em;box-sizing:border-box;padding:.15em .2em;border:1px solid #a98c63;border-radius:6px;background:#44182f;color:#fff1ce;font-size:.95em;font-weight:800;text-align:center;line-height:1.15}\n#sanaTitle .map-help-icon svg{width:1.5em;height:1.5em;flex:none}\n#sanaTitle .map-help-home-icon{display:block;width:clamp(72px,24cqw,132px);height:auto;margin:0 auto .5em;border-radius:22%;box-shadow:0 3px 10px #14091e88}\n#sanaTitle .map-help-install{display:block;box-sizing:border-box;width:100%;padding:.65em;margin:.6em 0;border:1px solid #ffe39a;border-radius:7px;background:linear-gradient(#b58437,#62451c);color:#fff9dd;font:800 1em system-ui;cursor:pointer;touch-action:manipulation}\n#sanaTitle .map-help-copy{background:transparent;border-color:currentColor;color:inherit}\n#sanaTitle .map-help-copy-field{display:block;box-sizing:border-box;width:100%;padding:.55em;border-radius:6px;font:inherit;font-size:max(16px,.9em);background:#fff;color:#222}\n#sanaTitle [hidden]{display:none!important}\n\n#sanaTitle #sanaFull{display:none!important}\n#sanaTitle #mapHelpFullReset{background:linear-gradient(#743749,#4c1b2a);border-color:#e1a3aa;color:#fff0e8}\n", html="<summary id=\"mapQuizTitleHelpToggle\" class=\"official-link-trigger\" aria-controls=\"mapQuizTitleHelpPanel\">遊び方 <span class=\"official-link-caret\" aria-hidden=\"true\">▶</span></summary><section id=\"mapQuizTitleHelpPanel\" class=\"map-help-panel\" aria-label=\"遊び方\"><h2 class=\"map-help-title\">遊び方</h2><h3>地図クイズ・学習</h3><ul><li><b>クイズ：</b>ランダム、漢字入力、地域順、シルエット、県旗。</li><li><b>学習：</b>50音順・苦手県・自動解説。</li><li><b>逆引き：</b>都道府県を地図から選ぶLv.1〜4。</li></ul><h3>ゲーム画面上部のアイコン</h3><ul class=\"map-help-list\"><li><span class=\"map-help-icon\" aria-hidden=\"true\">🌸 ON</span><span><b>サナちゃんの表示：</b>ON/OFFでキャラクターの表示を切り替えます。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\"><svg viewBox=\"-24 -24 48 48\" aria-hidden=\"true\"><path d=\"M-6 -10a6 6 0 1 1 6 6v4L-19 12H19L0 0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg></span><span><b>着せ替え：</b>衣装一覧から利用できる衣装に変更します。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">🔊／🔇</span><span><b>効果音：</b>クイズなどの効果音をON/OFFします。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">🌓／☀️／🌙</span><span><b>テーマ・ナイトモード：</b>自動・明るい昼・暗い夜の3種類を切り替えます。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">📊</span><span><b>習得マップ：</b>学習した都道府県の習得状況を確認できます。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">📖</span><span><b>豆知識図鑑：</b>正解した都道府県の豆知識を復習します。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">🔄</span><span><b>やり直す：</b>現在のモードを最初からやり直します。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">🗑️</span><span><b>全データ消去：</b>確認画面を開きます。消去範囲を確認してから実行してください。</span></li></ul><h3>地図・クイズのアイコン</h3><ul class=\"map-help-list\"><li><span class=\"map-help-icon\" aria-hidden=\"true\">🔍</span><span><b>地図の拡大：</b>地図を拡大・縮小して見やすくします。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">🚶</span><span><b>自動お散歩：</b>サナちゃんが自動でお散歩するかを切り替えます。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">🔒</span><span><b>購入版限定：</b>「購入方法」→「アンロック」で購入後のPDFにある6桁のコードを入力してください。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">タイトル</span><span><b>タイトルに戻る：</b>タイトル画面へ戻ります。</span></li></ul><h3>自動解説の操作アイコン</h3><ul class=\"map-help-list\"><li><span class=\"map-help-icon\" aria-hidden=\"true\">🎬</span><span><b>自動解説：</b>都道府県を順番に学習します。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">☰</span><span><b>目次：</b>見たい説明を一覧から選べます。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">⏮</span><span><b>前の解説：</b>前のカテゴリに戻る。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">⏸／▶</span><span><b>一時停止・再開：</b>自動解説を一時停止・再開します。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">⏭</span><span><b>次の解説：</b>次のカテゴリに進みます。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">⏱</span><span><b>再生速度：</b>ふつう・はやい・ゆっくりを切り替えます。</span></li></ul><h3>タイトル画面・結果画面</h3><ul class=\"map-help-list\"><li><span class=\"map-help-icon\" aria-hidden=\"true\">🎬</span><span data-sana-trip-help>旅動画を最後まで観ると、旅のアルバムに記念写真が保存されます。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">🏅</span><span><b>バッジ：</b>赤い封蝋で通常とピースを切り替えます。購入版の金色バッジには限定ポーズもあります。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">✕</span><span><b>閉じる：</b>図鑑や目次などを閉じます。</span></li></ul><p>サナちゃんはタップやドラッグでもリアクションを楽しめます。</p><div id=\"mapHelpInstallSection\"><h3>スマホ・PCにアイコンを追加</h3>\n        <p>次回からアプリのようにアイコンをタップして開けます。</p><button id=\"mapHelpInstall\" class=\"map-help-install\" type=\"button\">📱 ホーム画面に追加の手順</button><p id=\"mapHelpInstallStatus\" role=\"status\" hidden></p><p id=\"mapHelpInstallFallback\" hidden><a href=\"./install.html\">専用インストールページを開く</a></p>\n        <p>まず、<a href=\"https://sao8-quiz.github.io/japan-sana/\" target=\"_blank\" rel=\"noopener noreferrer\">ゲームの公開ページ</a>をスマホのブラウザで開きます。</p><p>SafariやChromeで開けない場合は、下のボタンでURLをコピーして、ブラウザのアドレス欄に貼り付けてください。</p><button id=\"mapHelpCopyUrl\" class=\"map-help-install map-help-copy\" type=\"button\">📋 ゲームのURLをコピー</button><p id=\"mapHelpCopyStatus\" role=\"status\" hidden></p><input id=\"mapHelpCopyField\" class=\"map-help-copy-field\" type=\"url\" aria-label=\"ゲームの公開URL\" readonly value=\"https://sao8-quiz.github.io/japan-sana/\" hidden>\n        <p><b>iPhone（Safari）</b></p>\n        <ol><li>共有メニューを開く。</li><li>ホーム画面への追加を選ぶ。</li><li>表示される場合はウェブアプリとして開く設定をオンにして、追加する。</li></ol>\n        <p><b>Android（Chrome）</b></p>\n        <ol><li>右上の「︙」メニューを開く。</li><li>インストールやホーム画面への追加を選ぶ。</li><li>画面の案内に従って確定する。</li></ol>\n        <p><b>PC（Chrome・Edge）</b></p><ol><li>公開ページを開き、少し待ってからインストールボタンを押すか、アドレス欄やブラウザメニューからアプリのインストールを選びます。</li><li>画面の案内に従って確定します。作成されたアプリアイコンから起動できます。</li></ol><p>※機種やブラウザのバージョンにより、メニュー名が異なる場合があります。ChatGPT内ではなく、SafariやChromeで操作するのがおすすめです。</p>\n        <h3>アンインストール方法（削除）</h3><p><b>PCの場合</b></p><ol><li>インストールした地図クイズを起動します。</li><li>画面右上の「⋯（︙）」を押し、「アンインストール」を選んで削除を確定します。</li></ol><p>※Edgeで項目が見つからない場合は、アドレス欄に <code>edge://apps</code> と入力して対象アプリを削除できます。</p><p><b>iPhone・iPad</b></p><ol><li>ホーム画面のアイコンを長押しします。</li><li>「ブックマークを削除」または「アプリを削除」など、表示される削除操作を選びます。</li></ol><p><b>Android</b></p><ol><li>設定のアプリ一覧で地図クイズを選び、アンインストールします。</li><li>ショートカットだけの場合は、ホーム画面のアイコンを長押しして取り除きます。</li></ol><p><b>注意：</b>アンインストールすると、学習記録や設定、購入解除状態が消える場合があります。購入時の解除コードは保管してください。</p><figure class=\"map-help-icon-example\" style=\"margin:1em 0 .4em;text-align:center\">\n          <img src=\"./apple-touch-icon.png\" alt=\"サナちゃんの地図クイズのホーム画面アイコン\" width=\"180\" height=\"180\" class=\"map-help-home-icon\">\n          <figcaption>このアイコンをタップして、いつでも遊べます！</figcaption>\n        </figure></div><h3 id=\"mapHelpResetSectionTitle\">記録・設定の管理</h3><p>すべての学習記録や設定を消去する場合のみ使用してください。</p><button id=\"mapHelpFullReset\" class=\"map-help-install\" type=\"button\">完全リセット</button>\n      </section>";
let pendingInstall=null;
window.addEventListener('beforeinstallprompt',event=>{event.preventDefault();pendingInstall=event;});
function setup(){
 const root=document.getElementById(rootId), links=document.getElementById('officialLinks');
 if(!root||!links||document.getElementById('mapQuizTitleHelp'))return;
 const style=document.createElement('style');style.id='map-quiz-title-guide-style';style.textContent=styleText+'#mapHelpCopyUrl.copied{background:#116052;color:#fff;border-color:#8ff1d5}';document.head.appendChild(style);
 const help=document.createElement('details');help.id='mapQuizTitleHelp';help.className='official-link-menu';help.innerHTML=html;links.before(help);
 const installGuide=document.createElement('details');installGuide.id='mapQuizTitleInstall';installGuide.className='official-link-menu';
 installGuide.innerHTML='<summary id="mapQuizTitleInstallToggle" class="official-link-trigger" aria-controls="mapQuizTitleInstallPanel">インストール方法 <span class="official-link-caret" aria-hidden="true">▶</span></summary><section id="mapQuizTitleInstallPanel" class="map-help-panel" aria-label="インストール方法"><h2 class="map-help-title">インストール方法</h2></section>';
 links.before(installGuide);
 const helpPanel=help.querySelector('.map-help-panel'),installPanel=installGuide.querySelector('.map-help-panel'),installSection=help.querySelector('#mapHelpInstallSection');
 const resetHeading=helpPanel.querySelector('#mapHelpResetSectionTitle');
 function moveInstall(to){
  if(!installSection||installSection.parentElement===to)return;
  to.insertBefore(installSection,to===helpPanel?resetHeading:null);
 }
 const profile=document.getElementById('titleProfile');
 const origin=profile.querySelector('#titleProfileName + small');
 if(origin){
  const aside=document.createElement('span');
  const copy={ja:'でも実は....',en:'But actually....','zh-CN':'但其实....','zh-TW':'但其實....',ko:'그런데 사실....',es:'Pero en realidad....'};
  aside.textContent=copy[new URLSearchParams(location.search).get('lang')||document.documentElement.lang]||copy.ja;
  aside.className='sana-profile-hint';
  aside.style.cssText='display:block;text-align:center;color:#ffde8c;font-size:.77em;line-height:1.32;margin-top:.12em;font-weight:600';
  origin.after(aside);
 }
 profile.querySelector('button').addEventListener('click',()=>{
  profile.open=false;
  profile.querySelector('summary').focus();
 });
 const menus=[help,installGuide,profile,links,document.getElementById(seriesId),document.getElementById('purchaseGuide')].filter(Boolean);
 for(const menu of menus)menu.addEventListener('toggle',()=>{
  if(menu.open){
   for(const other of menus)if(other!==menu)other.open=false;
   if(menu===profile)profile.querySelector("section").scrollTop=0;
   else if(menu===installGuide){moveInstall(installPanel);installPanel.scrollTop=0;}
   else if(menu===help){moveInstall(helpPanel);helpPanel.scrollTop=0;}
  }else if(menu===installGuide&&!installGuide.open)moveInstall(helpPanel);
 });
 document.addEventListener('click',event=>{for(const menu of [help,installGuide,profile])if(menu.open&&!menu.contains(event.target))menu.open=false;});
 document.addEventListener('keydown',event=>{if(event.key==='Escape')for(const menu of [help,installGuide,profile])if(menu.open){menu.open=false;menu.querySelector('summary').focus();}});
 new MutationObserver(()=>{if(root.hidden){help.open=false;installGuide.open=false;profile.open=false;}}).observe(root,{attributes:true,attributeFilter:['hidden']});

 const fullReset=document.getElementById('sanaFull'),fullResetProxy=document.getElementById('mapHelpFullReset');
 if(fullResetProxy)fullResetProxy.previousElementSibling.textContent=sanaResetNotice();
 if(fullReset&&fullResetProxy)fullResetProxy.addEventListener('click',()=>{help.open=false;fullReset.click();});
 else if(fullResetProxy)fullResetProxy.hidden=true;
 // The Chinese guide replaces the original panel contents after setup.
 const locale=new URLSearchParams(location.search).get('lang');
 if(fullResetProxy && ['zh-CN','zh-TW'].includes(locale)){
  const note=document.createElement('p');
  note.textContent=sanaResetNotice();
  fullResetProxy.textContent=locale==='zh-TW'?'完全重設':'完全重置';
  function ensureReset(){
   const panel=help.querySelector('.map-help-panel');
   if(panel && !panel.contains(fullResetProxy))panel.append(note,fullResetProxy);
  }
  help.addEventListener('toggle',ensureReset);
  window.addEventListener('load',ensureReset);
 }
 const copyButton=document.getElementById('mapHelpCopyUrl'),copyStatus=document.getElementById('mapHelpCopyStatus'),copyField=document.getElementById('mapHelpCopyField');
 if(copyButton&&copyStatus&&copyField){
  const feedback=message=>{copyStatus.textContent=message;copyStatus.hidden=false;};
  const copyLabel=copyButton.textContent;
  let resetTimer;
  function resetCopyLabel(){
   copyButton.classList.remove('copied');
   copyButton.textContent=copyLabel;
  }
  function showCopied(){
   copyField.hidden=true;
   copyButton.textContent='✓ URLをコピーしました';
   copyButton.classList.add('copied');
   feedback('URLをコピーしました。SafariまたはChromeのアドレス欄に貼り付けて開いてください。');
   clearTimeout(resetTimer);
   resetTimer=setTimeout(resetCopyLabel,3000);
  }
  copyButton.addEventListener('click',async()=>{
   clearTimeout(resetTimer);
   resetCopyLabel();
   copyStatus.hidden=true;
   try{
    if(navigator.clipboard&&typeof navigator.clipboard.writeText==='function'){
     await navigator.clipboard.writeText(copyField.value);
     showCopied();return;
    }
   }catch(error){}
   copyField.hidden=false;copyField.focus();copyField.select();copyField.setSelectionRange(0,copyField.value.length);
   let copied=false;try{copied=document.execCommand('copy');}catch(error){}
   if(copied){showCopied();}
   else feedback('自動コピーできませんでした。表示されたURLを長押ししてコピーしてください。');
  });
 }
 const button=document.getElementById('mapHelpInstall'),status=document.getElementById('mapHelpInstallStatus');
 if(button&&status){
  const standalone=()=>window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
  const ua=window.navigator.userAgent||'';
  const desktop=!(window.navigator.userAgentData?.mobile===true||/Android|iPhone|iPad|iPod|Mobile/i.test(ua)||(/Macintosh/i.test(ua)&&window.navigator.maxTouchPoints>1));
  const say=message=>{status.textContent=message;status.hidden=false;};
  if(desktop)button.textContent='💻 PCにインストール';
  if(standalone())button.hidden=true;
  const fallbackLink=document.getElementById('mapHelpInstallFallback');
  if(fallbackLink)fallbackLink.hidden=!desktop||standalone();
  window.addEventListener('appinstalled',()=>{if(fallbackLink)fallbackLink.hidden=true;});
  window.addEventListener('beforeinstallprompt',()=>{if(desktop&&!status.hidden&&!button.hidden)say('インストールの準備ができました。もう一度ボタンを押してください。');});
  window.addEventListener('appinstalled',()=>{pendingInstall=null;button.hidden=true;say(desktop?'PCへのインストールが完了しました。':'ホーム画面への追加が完了しました。');});
  button.addEventListener('click',async()=>{
   if(standalone()){button.hidden=true;return;}
   if(button.disabled)return;
   if(pendingInstall){
    const event=pendingInstall;pendingInstall=null;button.disabled=true;
    try{
     await event.prompt();const choice=await event.userChoice;
     if(!button.hidden)say(choice.outcome==='accepted'?(desktop?'インストールがリクエストされました。':'追加がリクエストされました。'):(desktop?'インストールを中止しました。':'追加を中止しました。'));
     return;
    }catch(error){}finally{button.disabled=false;}
   }
   if(desktop&&fallbackLink)fallbackLink.hidden=false;
   say(desktop?'インストール確認が表示されない場合は、少し待って再度押すか、Chrome・Edgeのアドレス欄またはメニューから「アプリをインストール」を選んでください。':'お使いのブラウザの追加方法は、この下の手順をご覧ください。');
  });
 }
}
try{if(document.getElementById(rootId))setup();else document.addEventListener('DOMContentLoaded',setup,{once:true});}catch(error){console.warn('Title guide setup',error);}
})();

;(()=>{
 const preview=document.createElement('script');
 preview.src='./sana-purchase-preview.js?v=travel1';
 document.head.append(preview);
})();
