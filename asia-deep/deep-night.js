// Deep's title uses the game theme, including the system setting.
(()=>{
  const title=document.getElementById('deepTitle'),language=document.getElementById('langSwitch');
  const art=document.getElementById('deepTitleArt');
  if(!title||!language||!art||document.getElementById('deepNight'))return;
  const system=matchMedia('(prefers-color-scheme: dark)');
  const style=document.createElement('style');
  style.textContent=`
    /* Below the title menu, above the pose button. Only the circles take taps. */
    .deep-bubbles{position:absolute;inset:0;overflow:hidden;z-index:2;pointer-events:none}
    .deep-night .deep-bubbles{display:none}
    .deep-bubble{
      position:absolute;top:102%;aspect-ratio:1;pointer-events:auto;cursor:pointer;
      border-radius:50%;touch-action:manipulation;-webkit-tap-highlight-color:transparent;
      animation:deepRise var(--time) linear var(--delay) both,deepDrift var(--sway) ease-in-out infinite alternate;
    }
    .deep-bubble::before,.deep-bubble::after{
      content:"";position:absolute;inset:0;border-radius:50%;pointer-events:none;
    }
    .deep-bubble::before{
      background:
        radial-gradient(ellipse 13% 6% at 32% 16%,white 12%,#ffffffae 65%,transparent 98%),
        radial-gradient(circle at 20% 28%,white 2%,transparent 5%),
        radial-gradient(circle at 73% 83%,#fff7c9 1%,transparent 6%),
        radial-gradient(circle,transparent 46%,#93faff26 57%,#ffffffae 68%,transparent 71%),
        conic-gradient(from 30deg,#77edff40,#afa0ff20,#ff8ed768,#ffef8e37,#6bffdf42,#91acff16,#77edff40);
      box-shadow:inset 0 0 0 1px #ffffffe0,inset .45cqw .35cqw .85cqw #adffffb0,
        inset -.4cqw -.3cqw .7cqw #ffa4ebcc,0 0 1cqw #bbffff50;
      animation:deepPearl 4s ease-in-out infinite alternate;
    }
    .deep-bubble::after{inset:13%;border:1px solid transparent;border-top:2px solid #ffffffdd;transform:rotate(-32deg)}
    @keyframes deepRise{from{transform:translateY(0)}to{transform:translateY(var(--rise))}}
    @keyframes deepDrift{from{translate:-3cqw 0}to{translate:3cqw 0}}
    @keyframes deepPearl{to{filter:hue-rotate(100deg);transform:rotate(26deg)}}
    .deep-bubble:active,.deep-bubble.popped{animation-play-state:paused}
    .deep-bubble.popped{pointer-events:none}
    .deep-bubble.popped::before{animation:deepRing .32s ease-out forwards}
    .deep-bubble.popped::after{display:none}
    .deep-bubble i{position:absolute;left:46%;top:46%;width:8%;height:8%;border-radius:50%;
      background:var(--tint);box-shadow:0 0 3px white;animation:deepDrop .48s ease-out forwards}
    @keyframes deepRing{to{transform:scale(1.45);opacity:0}}
    @keyframes deepDrop{
      from{transform:rotate(var(--angle)) translateY(-450%)}
      to{transform:translateY(200%) rotate(var(--angle)) translateY(-1020%) scale(.2);opacity:0}
    }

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
    #deepTitle.deep-night .deep-menu button:not(.start){background:linear-gradient(#142e57,#060f33);border-color:#937b56;color:#ffedca}
    #deepTitle.deep-night .deep-menu .start{border-color:#ffe4a4;box-shadow:inset 0 1px #ffda7e,0 0 2.8cqw #ffcd6040}
    @media(prefers-reduced-motion:reduce){.mq-lanterns{display:none}}
    @media(prefers-reduced-motion:no-preference){
      @keyframes mqRise{
        0%{opacity:0;transform:translate(0,0) scale(.72)}
        7%{opacity:1}
        25%{transform:translate(-18px,-50px) rotate(-6deg)}
        45%{opacity:1;transform:translate(13px,-94px) rotate(5deg) scale(.82)}
        62%,100%{opacity:0;transform:translate(18px,-160px) scale(.52)}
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
  <g transform="translate(270 147) scale(1)"><g style="animation:mqRise 17s -0s ease-in-out infinite;opacity:0">
    <circle r="33" fill="url(#deepGold)" opacity=".6"/>
    <path d="M-8 11L-12-9Q-12-17 0-17T12-9L8 11Q0 15-8 11Z" fill="url(#mqPaper)" stroke="#ffe396"/>
    <path d="M-4-15L-3 11M4-15L3 11" stroke="#ffeda2" opacity=".52"/>
    <ellipse cy="11" rx="8" ry="2.8" fill="#c24716" stroke="#ffd569"/><path d="M0 12Q-5 12 1 4Q5 12 0 12" fill="#fff7bf"/>
  </g></g>
  <g transform="translate(377 161) scale(0.73)"><g style="animation:mqRise 17s -3s ease-in-out infinite;opacity:0">
    <circle r="33" fill="url(#deepGold)" opacity=".6"/>
    <path d="M-8 11L-12-9Q-12-17 0-17T12-9L8 11Q0 15-8 11Z" fill="url(#mqPaper)" stroke="#ffe396"/>
    <path d="M-4-15L-3 11M4-15L3 11" stroke="#ffeda2" opacity=".52"/>
    <ellipse cy="11" rx="8" ry="2.8" fill="#c24716" stroke="#ffd569"/><path d="M0 12Q-5 12 1 4Q5 12 0 12" fill="#fff7bf"/>
  </g></g>
  <g transform="translate(191 128) scale(0.6)"><g style="animation:mqRise 17s -6.5s ease-in-out infinite;opacity:0">
    <circle r="33" fill="url(#deepGold)" opacity=".6"/>
    <path d="M-8 11L-12-9Q-12-17 0-17T12-9L8 11Q0 15-8 11Z" fill="url(#mqPaper)" stroke="#ffe396"/>
    <path d="M-4-15L-3 11M4-15L3 11" stroke="#ffeda2" opacity=".52"/>
    <ellipse cy="11" rx="8" ry="2.8" fill="#c24716" stroke="#ffd569"/><path d="M0 12Q-5 12 1 4Q5 12 0 12" fill="#fff7bf"/>
  </g></g>
  <g transform="translate(433 141) scale(0.9)"><g style="animation:mqRise 17s -9.6s ease-in-out infinite;opacity:0">
    <circle r="33" fill="url(#deepGold)" opacity=".6"/>
    <path d="M-8 11L-12-9Q-12-17 0-17T12-9L8 11Q0 15-8 11Z" fill="url(#mqPaper)" stroke="#ffe396"/>
    <path d="M-4-15L-3 11M4-15L3 11" stroke="#ffeda2" opacity=".52"/>
    <ellipse cy="11" rx="8" ry="2.8" fill="#c24716" stroke="#ffd569"/><path d="M0 12Q-5 12 1 4Q5 12 0 12" fill="#fff7bf"/>
  </g></g>
  <g transform="translate(311 146) scale(0.55)"><g style="animation:mqRise 17s -13s ease-in-out infinite;opacity:0">
    <circle r="33" fill="url(#deepGold)" opacity=".6"/>
    <path d="M-8 11L-12-9Q-12-17 0-17T12-9L8 11Q0 15-8 11Z" fill="url(#mqPaper)" stroke="#ffe396"/>
    <path d="M-4-15L-3 11M4-15L3 11" stroke="#ffeda2" opacity=".52"/>
    <ellipse cy="11" rx="8" ry="2.8" fill="#c24716" stroke="#ffd569"/><path d="M0 12Q-5 12 1 4Q5 12 0 12" fill="#fff7bf"/>
  </g></g>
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
  const bubbles=document.createElement('div');
  bubbles.className='deep-bubbles';
  bubbles.setAttribute('aria-hidden','true');
  art.after(bubbles);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const lanes=[64,88,39,75,55,24,84,60];
  function spawn(lane,initial=false){
    const b=document.createElement('span');
    const duration=14+Math.random()*9;
    const delay=initial?-duration*lane/lanes.length:Math.random()*1.8;
    const size=6+Math.random()*6;
    b.className='deep-bubble';
    b.style.cssText=`width:${size}%;left:${lanes[lane]-size/2+Math.random()*4-2}%;
      --time:${duration}s;--delay:${delay}s;--sway:${2+Math.random()*2}s;
      --rise:-${Math.random()<.3?78+Math.random()*74:194}cqw`;
    function replace(){
      if(b.parentNode!==bubbles)return;
      b.remove();
      spawn(lane);
    }
    function pop(){
      if(b.classList.contains('popped'))return;
      b.classList.add('popped');
      for(let i=0;i<9;i++){
        const drop=document.createElement('i');
        drop.style.cssText=`--angle:${i*40}deg;--tint:${['#a7ffff','#fff6be','#ffc5ee'][i%3]}`;
        b.append(drop);
      }
    }
    b.addEventListener('click',event=>{event.stopPropagation();pop();});
    b.addEventListener('animationend',event=>{
      if(event.animationName==='deepRise'){
        if(b.getBoundingClientRect().bottom>bubbles.getBoundingClientRect().top)pop();
        else replace();
      }else if(event.animationName==='deepDrop')replace();
    });
    bubbles.append(b);
  }
  function syncBubbles(){
    if(title.hidden||document.hidden||reduced.matches||title.classList.contains('deep-night')){
      bubbles.replaceChildren();
    }else if(!bubbles.childElementCount){
      lanes.forEach((_,index)=>spawn(index,true));
    }
  }
  new MutationObserver(syncBubbles).observe(title,{attributes:true,attributeFilter:['hidden']});
  reduced.addEventListener('change',syncBubbles);
  document.addEventListener('visibilitychange',syncBubbles);
  function sync(){
    const mode=document.documentElement.dataset.theme;
    const on=mode==='dark'||(!mode&&system.matches);
    title.classList.toggle('deep-night',on);
    syncBubbles();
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
