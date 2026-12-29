// Papu's title uses the game theme, including the system setting.
(()=>{
  const title=document.getElementById('deepTitle'),language=document.getElementById('langSwitch');
  const art=document.getElementById('deepTitleArt');
  if(!title||!language||!art||document.getElementById('deepNight'))return;
  const system=matchMedia('(prefers-color-scheme: dark)');
  const style=document.createElement('style');
  style.textContent=`
    #deepTitle .deep-switches{
      position:absolute;right:3%;top:1%;z-index:8;width:18cqw;
      display:grid;grid-template-columns:minmax(0,1fr);gap:.72cqw;
    }
    #deepTitle .deep-switches > :is(#langSwitch,#deepNight){
      position:static;display:flex;align-items:center;justify-content:center;
      box-sizing:border-box;width:100%;min-width:0;margin:0;height:6.3cqw;padding:0;white-space:nowrap;
      border:1px solid #e7c06a;border-radius:999px;cursor:pointer;touch-action:manipulation;
      font:800 min(3cqw,17px)/1.15 system-ui,sans-serif;box-shadow:0 2px 7px #02081f99
    }
    #deepTitle .deep-switches > #langSwitch{font-size:min(2.75cqw,17px)}
    #deepTitle #deepNight{color:#fff4db;background:linear-gradient(#234372,#071a42)}
    #deepTitle #deepNight[aria-checked=true]{background:linear-gradient(#176477,#092c53);color:#fff5ba;border-color:#ffe5a3}
    #deepNight:focus-visible{outline:3px solid white;outline-offset:2px}
    #deepTitle .deep-evening{display:none;position:absolute;inset:0;width:100%;height:100%;pointer-events:none}
    #deepTitle.deep-night{background:#02051b}
    #deepTitle.deep-night .deep-evening{display:block}
    #deepTitle.deep-night .deep-menu button:not(.start):not(.deep-buy-trial){background:linear-gradient(#142e57,#060f33);border-color:#937b56;color:#ffedca}
    #deepTitle.deep-night .deep-menu .start{border-color:#ffe4a4;box-shadow:inset 0 1px #ffda7e,0 0 2.8cqw #ffcd6040}
    .deep-evening:not(.fx-ready) .mq-lanterns{display:none}
    #deepTitle .deep-evening:not(.fx-ready) :is(.deep-sparkle,.deep-glimmer){animation:none;opacity:.72}
    @media(prefers-reduced-motion:reduce){.mq-lanterns{display:none}}
    @media(prefers-reduced-motion:no-preference){
      /* Coordinates use the title SVG's 800 x 1421 viewBox. Two paths drift behind the menu, the others pass beside the face. */
      .mq-lanterns .paper{opacity:0;animation:mqRise 35s linear var(--launch) infinite}
      @keyframes mqRise{
        0%{opacity:0;transform:translate(var(--foot),1340px) scale(.88)}
        3%{opacity:1}
        9%{transform:translate(var(--hem),1240px) rotate(-5deg) scale(1.1)}
        23%{transform:translate(var(--lane),1000px) rotate(5deg)}
        39%{transform:translate(var(--mid,448px),720px) rotate(-5deg)}
        55%{transform:translate(var(--exit,var(--lane)),445px) rotate(4deg) scale(.92)}
        70%{transform:translate(var(--sky),195px) rotate(-6deg) scale(.8)}
        75%{opacity:1}
        82%,100%{opacity:0;transform:translate(var(--end),18px) rotate(4deg) scale(.52)}
      }
      #deepTitle .deep-sparkle{animation:deepStarlight 4.7s ease-in-out infinite alternate}
      #deepTitle .deep-glimmer{animation:deepStarlight 2.9s ease-in-out -1.3s infinite alternate}
      @keyframes deepStarlight{from{opacity:.48}to{opacity:1}}
    }
  `;
  document.head.append(style);
  art.insertAdjacentHTML('afterend',`<svg xmlns="http://www.w3.org/2000/svg" class="deep-evening" viewBox="0 0 800 1421" preserveAspectRatio="none" aria-hidden="true" focusable="false">
<defs>
  <linearGradient id="deepEdge"><stop offset=".06" stop-color="white" stop-opacity="0"/><stop offset=".21" stop-color="white"/></linearGradient><mask id="deepPalms"><rect width="800" height="220" fill="url(#deepEdge)"/></mask>
  <linearGradient id="deepTwilight" x2="0" y2="1">
    <stop stop-color="#03082c" stop-opacity=".97"/><stop offset=".52" stop-color="#0d1955" stop-opacity=".93"/><stop offset=".85" stop-color="#263570" stop-opacity=".81"/><stop offset="1" stop-color="#543e88" stop-opacity=".56"/>
  </linearGradient>
  <linearGradient id="deepShade" x2="0" y2="1">
    <stop stop-color="#020730" stop-opacity=".29"/><stop offset=".73" stop-color="#070836" stop-opacity=".17"/><stop offset="1" stop-color="#070836" stop-opacity="0"/>
  </linearGradient>
  <radialGradient id="deepHalo"><stop stop-color="#fff1be" stop-opacity=".63"/><stop offset=".43" stop-color="#d0e9ff" stop-opacity=".22"/><stop offset="1" stop-color="#79b3ff" stop-opacity="0"/></radialGradient>
  <radialGradient id="deepGold"><stop stop-color="#fffede"/><stop offset=".19" stop-color="#ffdb73" stop-opacity=".8"/><stop offset="1" stop-color="#ffad27" stop-opacity="0"/></radialGradient>
  <path id="deepTwinkle" d="M0-8L1.5-1.5 7 0 1.5 1.5 0 8-1.5 1.5-7 0-1.5-1.5Z" fill="#fff7ca"/>
</defs>
<rect width="800" height="275" fill="url(#deepShade)"/>
<g mask="url(#deepPalms)" fill="url(#deepTwilight)">
 <path d="M46 100L78 48 100 39 132 19 154 13 185 12H329Q378 16 398 54Q425 15 470 12H689L720 38 743 59 775 80 782 99 753 84 719 88 700 96 723 112 703 105 677 110 704 124 699 147 690 125 675 122 662 134 664 149 648 157 647 74Q693 55 624 55L613 59 580 61 518 67 476 81Q469 94 500 90L496 145 485 138 484 125 477 119 469 123 468 130 463 132 461 109 444 106 441 130 437 110 426 104 414 109 414 120 402 115 396 116 395 141 375 155 358 149 348 138 321 136 304 146 297 102 291 92 284 113 281 139 270 125 245 132 233 110 223 66 217 58 214 30 209 15 204 30 201 55 193 72 187 112 176 121 159 135 150 120 146 90 139 80 132 93 129 133 115 134 110 114 104 99 99 128 80 104 57 120Z"/>
 <path d="M531 89L550 86 551 156 539 162Z M585 81L603 78 605 156 594 159Z"/>
</g>
<circle cx="333" cy="69" r="64" fill="url(#deepHalo)"/>
<path fill="#fff3c5" d="M343 44A26 26 0 1 0 358 78A23 23 0 0 1 343 44Z"/>
<g fill="#d8f5ff">
<circle cx="172" cy="42" r="1.25"/><circle cx="153" cy="65" r="1.7"/><circle cx="243" cy="56" r="2.15"/><circle cx="267" cy="39" r="1.25"/><circle cx="290" cy="70" r="1.7"/><circle cx="311" cy="27" r="2.15"/><circle cx="299" cy="101" r="1.25"/><circle cx="355" cy="111" r="1.7"/><circle cx="375" cy="71" r="2.15"/><circle cx="409" cy="78" r="1.25"/><circle cx="423" cy="56" r="1.7"/><circle cx="454" cy="31" r="2.15"/><circle cx="469" cy="92" r="1.25"/><circle cx="491" cy="46" r="1.7"/><circle cx="543" cy="32" r="2.15"/><circle cx="592" cy="48" r="1.25"/><circle cx="620" cy="25" r="1.7"/><circle cx="241" cy="102" r="2.15"/><circle cx="260" cy="83" r="1.25"/><circle cx="383" cy="101" r="1.7"/><circle cx="160" cy="101" r="2.15"/><circle cx="452" cy="83" r="1.25"/><circle cx="102" cy="75" r="1.7"/>
</g>
<g class="deep-sparkle"><use href="#deepTwinkle" x="179" y="76"/><use href="#deepTwinkle" x="247" y="35"/><use href="#deepTwinkle" x="269" y="111"/><use href="#deepTwinkle" x="372" y="48"/><use href="#deepTwinkle" x="425" y="92"/><use href="#deepTwinkle" x="515" y="43"/><use href="#deepTwinkle" x="209" y="21"/><use href="#deepTwinkle" x="98" y="197"/><use href="#deepTwinkle" x="674" y="193"/><use href="#deepTwinkle" x="411" y="480"/><use href="#deepTwinkle" x="767" y="453"/><use href="#deepTwinkle" x="483" y="690"/><use href="#deepTwinkle" x="424" y="988"/><use href="#deepTwinkle" x="92" y="1194"/><use href="#deepTwinkle" x="351" y="1292"/><use href="#deepTwinkle" x="752" y="1150"/></g>
<g fill="url(#deepGold)" class="deep-glimmer">
<circle cx="208" cy="24" r="17"/><circle cx="137" cy="91" r="10"/><circle cx="291" cy="100" r="8"/><circle cx="77" cy="169" r="20"/><circle cx="218" cy="163" r="18"/><circle cx="243" cy="153" r="14"/><circle cx="337" cy="171" r="13"/><circle cx="608" cy="170" r="10"/><circle cx="736" cy="182" r="15"/><circle cx="51" cy="180" r="12"/>
<ellipse cx="143" cy="207" rx="5" ry="18"/><ellipse cx="116" cy="214" rx="4" ry="22"/><ellipse cx="192" cy="205" rx="4" ry="13"/><ellipse cx="731" cy="212" rx="4" ry="13"/>
</g>
<defs><linearGradient id="mqPaper" x2="0" y2="1"><stop stop-color="#eb5024"/><stop offset=".66" stop-color="#ffb436"/><stop offset="1" stop-color="#ffed99"/></linearGradient></defs>
<g class="mq-lanterns">
  <defs><g id="deepPaper" transform="scale(1.25)">
    <circle r="33" fill="url(#deepGold)" opacity=".6"/>
    <path d="M-8 11L-12-9Q-12-17 0-17T12-9L8 11Q0 15-8 11Z" fill="url(#mqPaper)" stroke="#ffe396"/>
    <path d="M-4-15L-3 11M4-15L3 11" stroke="#ffeda2" opacity=".52"/>
    <ellipse cy="11" rx="8" ry="2.8" fill="#c24716" stroke="#ffd569"/><path d="M0 12Q-5 12 1 4Q5 12 0 12" fill="#fff7bf"/>
  </g></defs>
  <g class="paper" style="--launch:0s;--foot:523px;--hem:431px;--lane:336px;--mid:269px;--exit:299px;--sky:267px;--end:285px"><use href="#deepPaper" transform="scale(1)"/></g>
  <g class="paper" style="--launch:7s;--foot:669px;--hem:717px;--lane:500px;--sky:446px;--end:464px"><use href="#deepPaper" transform="scale(0.85)"/></g>
  <g class="paper" style="--launch:14s;--foot:482px;--hem:337px;--lane:192px;--mid:115px;--exit:157px;--sky:181px;--end:199px"><use href="#deepPaper" transform="scale(0.78)"/></g>
  <g class="paper" style="--launch:21s;--foot:634px;--hem:697px;--lane:490px;--sky:380px;--end:398px"><use href="#deepPaper" transform="scale(1)"/></g>
  <g class="paper" style="--launch:28s;--foot:545px;--hem:487px;--lane:471px;--sky:315px;--end:333px"><use href="#deepPaper" transform="scale(0.72)"/></g>
</g>
</svg>`);
  const toggle=document.createElement('button');
  toggle.type='button';toggle.id='deepNight';
  toggle.setAttribute('role','switch');
  toggle.title=document.documentElement.lang==='en'?'Night mode':'ナイトモード';
  toggle.setAttribute('aria-label',toggle.title);
  const switches=document.createElement('div');
  switches.className='deep-switches';
  language.before(switches);
  switches.append(language,toggle);
  // Night scenery is immediate. Start the moving effects once per title visit.
  const sky=title.querySelector('svg.deep-evening');
  let nightTimer=null;
  function syncNightEffects(){
    if(title.hidden||document.hidden||!title.classList.contains('deep-night')){
      clearTimeout(nightTimer);
      nightTimer=null;
      sky.classList.remove('fx-ready');
    }else if(nightTimer===null&&!sky.classList.contains('fx-ready')){
      nightTimer=setTimeout(()=>{
        nightTimer=null;
        sky.classList.add('fx-ready');
      },20000+Math.random()*20000);
    }
  }
  new MutationObserver(syncNightEffects).observe(title,{attributes:true,attributeFilter:['hidden','class']});
  document.addEventListener('visibilitychange',syncNightEffects);
  function sync(){
    const mode=document.documentElement.dataset.theme;
    const on=mode==='dark'||(!mode&&system.matches);
    title.classList.toggle('deep-night',on);
    syncNightEffects();
    toggle.textContent=on?'🌙 ON':'🌙 OFF';
    toggle.setAttribute('aria-checked',String(on));
  }
  toggle.onclick=()=>document.dispatchEvent(new CustomEvent('deep-title-theme',{
    detail:title.classList.contains('deep-night')?'light':'dark'
  }));
  new MutationObserver(sync).observe(document.documentElement,{attributes:true,attributeFilter:['data-theme']});
  system.addEventListener('change',sync);
  sync();
})();

// Daytime visitor. Coordinates are fractions of the title art, not the window.
(()=>{
  const title=document.getElementById('deepTitle'), stage=title?.querySelector('.deep-art');
  if(!stage||stage.querySelector('.papu-hummer'))return;
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const bird=document.createElement('button');
  bird.type='button';bird.className='papu-hummer';bird.hidden=true;
  bird.style.cssText='position:absolute;z-index:2;left:0;top:0;width:16%;aspect-ratio:1;min-width:44px;background:none;border:0;padding:0;cursor:pointer;touch-action:manipulation;filter:drop-shadow(0 2px 2px #00243888)';
  bird.innerHTML=`<svg viewBox="0 0 140 140" width="100%" aria-hidden="true" style="display:block;overflow:visible">
    <defs>
      <linearGradient id="papuPlume" x2=".3" y2="1"><stop stop-color="#fffbc0"/><stop offset=".22" stop-color="var(--a)"/><stop offset=".62" stop-color="var(--b)"/><stop offset="1" stop-color="var(--c)"/></linearGradient>
      <linearGradient id="papuFlight" x2="1" y2=".3"><stop stop-color="var(--a)"/><stop offset=".52" stop-color="var(--b)"/><stop offset="1" stop-color="var(--c)"/></linearGradient>
      <g id="papuWing" stroke="#142944" stroke-width="1.3" stroke-linejoin="round">
        <path fill="url(#papuFlight)" d="M79 78 Q75 40 132 7 Q129 27 118 39 L123 37 Q118 51 105 59 L111 58 Q97 78 79 78Z"/>
        <path fill="none" stroke="#fffece" opacity=".64" d="M81 71Q93 42 129 12 M85 70Q97 54 118 39 M88 70L105 59"/>
      </g>
    </defs>
    <g class="flight">
      <use href="#papuWing" opacity=".7" class="far"/>
      <g stroke="#112843" stroke-width="1.6" stroke-linejoin="round">
        <path fill="url(#papuFlight)" d="M86 90Q107 107 131 111L114 114L127 126Q100 118 83 95Z"/>
        <path fill="url(#papuPlume)" d="M46 69C37 47 68 41 76 59Q82 68 104 104Q62 103 52 81Z"/>
        <path fill="#fff7c2" stroke="none" d="M51 70Q63 76 77 61Q65 84 94 101Q60 98 51 70Z"/>
        <path fill="#ee335d" stroke="none" d="M47 68Q58 70 68 65L57 84Q49 79 47 68"/>
        <path fill="#132340" d="M49 62Q27 59 2 64L49 66Z"/>
        <circle cx="57" cy="59" r="5.6" fill="#061129" stroke="#fff9d6"/>
        <circle cx="55.4" cy="57" r="2" fill="white" stroke="none"/>
      </g>
      <use href="#papuWing" class="near"/>
    </g>
    <path class="spark" fill="#fffad0" stroke="#ffb417" d="M28 26L31 38 41 41 31 44 28 56 25 44 15 41 25 38Z M108 75L110 82 117 84 110 86 108 94 106 86 99 84 106 82Z"/>
  </svg>`;
  stage.append(bird);
  const flight=bird.querySelector('.flight'),spark=bird.querySelector('.spark');
  const wings=['far','near'].map(k=>bird.querySelector('.'+k));
  const route=[[0,-.1,.12],[1.3,.37,.075],[2,.53,.09],[3.2,.92,.21],[4,.94,.36],[5,.84,.49],[5.9,.657,.461],[8.9,.657,.461],[9.7,.79,.54],[10.7,.94,.42],[11.8,1.14,.15]];
  let timer,frame,start,exit,x,y;
  function active(){return !title.hidden&&!document.hidden&&!reduced.matches&&!title.classList.contains('deep-night')}
  function stop(){
    clearTimeout(timer);cancelAnimationFrame(frame);timer=frame=exit=null;bird.hidden=true;
  }
  function schedule(){
    if(!active()){stop();return}
    if(timer||frame)return;
    timer=setTimeout(()=>{
      timer=null;if(!active())return;
      const gold=Math.random()<.05;
      const palette=gold?['#fff376','#ffa311','#a44104']:['#96ff74','#00b5a6','#263eac'];
      palette.forEach((v,i)=>bird.style.setProperty('--'+'abc'[i],v));
      spark.style.display=gold?'':'none';
      const lang=document.documentElement.lang.split('-')[0];
      bird.setAttribute('aria-label',({ja:(gold?'金色の':'')+'ハチドリを飛ばす',ko:'벌새 날려 보내기',zh:'讓蜂鳥飛走',es:'Hacer volar al colibrí'})[lang]||'Send the hummingbird flying');
      start=performance.now();frame=requestAnimationFrame(draw);
    },20000+Math.random()*20000);
  }
  function draw(now){
    const t=Math.max(0,(now-start)/1000);
    if(!active()||t>=11.8||(exit&&now-exit.time>=700)){stop();schedule();return}
    if(exit){
      const u=Math.max(0,(now-exit.time)/700);
      x=exit.x+(1.15-exit.x)*u;y=exit.y-(exit.y+.2)*u*u;
    }else{
      const i=route.findIndex(p=>p[0]>t),a=route[i-1],b=route[i];
      const u=(t-a[0])/(b[0]-a[0]),s=u*u*(3-2*u);
      x=a[1]+(b[1]-a[1])*s+.008*Math.sin(t*6);
      y=a[2]+(b[2]-a[2])*s+.005*Math.sin(t*9);
    }
    bird.hidden=false;
    bird.style.transform='translate('+x*stage.clientWidth+'px,'+y*stage.clientHeight+'px) translate(-50%,-50%)';
    const right=exit||t<3.95||t>8.9;
    flight.setAttribute('transform',(right?'translate(140 0) scale(-1 1) ':'')+'rotate('+(exit?27:6*Math.sin(5*t))+' 70 70)');
    wings.forEach((wing,i)=>{
      const beat=Math.sin(2*Math.PI*13*t+i*.8);
      wing.setAttribute('transform','translate(79 76) rotate('+((i?18:-23)+beat*30)+') scale(1 '+(.6-.48*beat)+') translate(-79 -76)');
    });
    spark.style.opacity=.55+.45*Math.sin(t*10);
    frame=requestAnimationFrame(draw);
  }
  bird.onclick=e=>{e.stopPropagation();if(!bird.hidden&&!exit)exit={time:performance.now(),x,y}};
  new MutationObserver(schedule).observe(title,{attributes:true,attributeFilter:['class','hidden']});
  document.addEventListener('visibilitychange',schedule);
  reduced.addEventListener('change',schedule);
  schedule();
})();
