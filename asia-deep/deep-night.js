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
      position:absolute;top:100%;aspect-ratio:1;pointer-events:auto;cursor:pointer;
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
    #deepTitle.deep-night .deep-menu button:not(.start):not(.deep-buy-trial){background:linear-gradient(#142e57,#060f33);border-color:#937b56;color:#ffedca}
    #deepTitle.deep-night .deep-menu .start{border-color:#ffe4a4;box-shadow:inset 0 1px #ffda7e,0 0 2.8cqw #ffcd6040}
    .deep-evening:not(.fx-ready) .mq-lanterns{display:none}
    #deepTitle .deep-evening:not(.fx-ready) :is(.deep-sparkle,.deep-glimmer){animation:none;opacity:.72}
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
  const bubbles=document.createElement('div');
  bubbles.className='deep-bubbles';
  bubbles.setAttribute('aria-hidden','true');
  art.after(bubbles);
  const reduced=matchMedia('(prefers-reduced-motion: reduce)');
  const lanes=[62,87,36];
  // Keep the short sample inline so it is ready on the first tap, even offline.
  const popSound=new Audio('data:audio/wav;base64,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xP/Y//X/DgAlADIANwAvACAACwD0/+L/2v/c/+T/7//+/w8AGgAfACAAGgANAP//9//3/wAAEQAiACwAMAAwACYAFgAHAPf/6P/k/+b/8P/5//3/AwAHAAcA///4//D/7P/p/+v/8f/5/wAADQAbACEAKQAsACkAIQAXABEACQABAP3/9v/3//v//v/7//z/+v/2//T/8f/3//z/BAAQABcAHQAeACAAHQAVAAwAAgAAAAMACAAQABYAGQAVAA4ACQAEAAUAAgD+//b/9P/x/+3/8f/4/wMAEQAjADMAQQBCADUAJAAOAPr/5//e/+D/6f/7/xEAJAAuAC8AKQAfABUACQABAAEACwAXACQAJgAoACUAEgD9/+n/1//Q/9X/5v/5/w4AHwAlABwAEQD7/+v/5v/k/+z/+P8KAB4AKAAqACYAHAARAAYABgAJABIAHAAlACoAJwAeAAcA8//l/9j/1v/d//D//f8FABEAFAASAAwABQAAAAYADwAXACMAJwAhABsAEQABAPX/7f/w//P//P8MABcAGwAXAAwA/v/5//D/8////wsAGQAlACsAIgAYAA0AAQAAAAYAEQAbAB8AJgAlACIAHAATAAMA+v/z/+//8v/4/wcAEQASABEACAD+//j/9//6/wIACAANAA4ACQAFAAEA/P////z///8LABUAHAAmAC8ALgAqACMAGQAOAAYAAwADAAgADgAJAAYABAD///3/9f/w/+7/8f/5////DQAVABYAEgALAAgABQAJAAkADQAUABYAGAAbABcAEQAOAAYABQAEAAUACAALAA0ACQAEAAMABwAHAAcACgAKAA0ADQAQABAAFAAZABcAFgATABAAEQATABgAEwAPAAoABAAEAAIAAwAGAAcABAAGAAcACwAKAAgABQAGAAoADAAQABMAEwAVABUAFAAWAA4ABgAAAP7/+/8AAPr/+v///xcAEQD1/xQA///7/wcADwD+////CQARAA8AEAAPAAwACAAMAA0ACgAIAAEAAAD9//3/AQAEAAYABwACAAEABgAKAAoACgAMAAkACwANAA8AEAARABUAFQAUAA8ADgANAAsACwANAA8ADQAKAAkABwAFAAQAAgAAAAMACAALAAwADAAJAAsACgANAAwADQAJAAQAAwABAAAAAQADAAUABQAJAAkACgAHAAIAAAD+//j/9//8//v//P///wIAAwAFAAkACwAPABEAEwASABEAEAAQAAwACwALAAgACgAFAAIA/v/7//n/+P/8//7/AAABAAQACAAIAAoACwALAAoACgAKAAwACwAMAAwACgAJAAkACAAIAAgABgADAP///f/8//v/+v/9//3/AAACAAUACQAMAA4ADQANAA0ADQAOAA8ADQAMAAgABQACAAAA///5//7//f///wIAAgAJAAgACQALAAwADAALAA4ACgAIAAUAAgD/////AAAAAAAAAQACAAUABwAIAAgACgAJAAcABQAFAAQABAADAAIAAgABAAEAAQACAAEAAgADAAUABwAFAAcABwAHAAkACQAIAAgACAAHAAgACQALAAsADAANAA0ADAALAAkABwAFAAMAAQABAAIAAwAEAAUABgAGAAcABQAFAAQABAADAAIAAAAAAAAA//8AAAEABAAFAAcACAAJAAsADQAOAA8ADgAPAA8ADQAMAAkABgAEAAAAAAD+//z//f/9/wAAAAACAAMABQAIAAoACwALAAsACwAMAAoACgAIAAYABAACAAEAAAAAAAEAAQABAAIAAwACAAQABAAEAAQABAAFAAYABgAGAAUABQAEAAQAAwACAAEAAAAAAAEAAAABAAIABAAFAAcACQAJAAsACwAMAAsACgAKAAkABwAFAAQAAgABAP/////9//z//P/8//7///8BAAIAAwAGAAcACAAIAAgACAAHAAcABgAEAAMAAwACAAMAAQACAAMABAAFAAUABgAGAAYABwAHAAYABgAFAAQABAACAAIAAgABAAEAAQABAAIAAgACAAIAAgACAAEAAgACAAMAAwADAAQABAAFAAUABgAHAAYABgAGAAYABQAFAAQAAgABAAEAAAAAAAAAAAAAAAIAAwADAAUABgAHAAgACQAKAAoACgAJAAkABwAGAAUAAgAAAAAA///+//7//v///wAAAAABAAIAAwAEAAUABgAHAAYABwAHAAYABgAFAAQABAADAAEAAQAAAAAAAAAAAAAAAAABAAEAAwAEAAUABgAGAAcABwAHAAcABgAFAAQAAgAAAAAA///+//7//v/+////AAABAAEAAwAFAAYABwAHAAgACAAIAAcABgAFAAQAAgABAAAAAAAAAAAAAAAAAAEAAQACAAIAAwADAAQABAAEAAUABQAFAAQABAAEAAQABAAEAAMAAwACAAIAAgACAAEAAAAAAAAAAAAAAAAAAQABAAIAAgACAAMABAAEAAQABAAFAAUABAAEAAQAAwADAAMAAgACAAIAAgACAAIAAgACAAIAAgABAAEAAQABAAEAAQABAAEAAgACAAIAAgADAAMAAwADAAMABAADAAMAAgACAAIAAQABAAAAAAAAAAAAAAABAAEAAQACAAMAAwADAAMAAwADAAMAAgACAAIAAgABAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgABAAEAAQAAAAAAAAAAAAAAAAAAAAEAAQABAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAIAAgACAAEAAQABAAEAAQABAAEAAAABAAEAAQABAAEAAQABAAEAAQACAAIAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAQABAAEAAQABAAEAAQABAAEAAQABAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAEAAQABAAEAAQABAAEAAQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA');
  function playBubblePop(){
    const sound=document.getElementById('soundBtn');
    if(sound?.classList.contains('muted')||sound?.textContent==='🔇')return;
    if(!sound?.dataset.rippleSettings){
      try{if(localStorage.getItem('deep_saq_sound_v1')==='false')return;}catch{}
    }
    try{
      popSound.currentTime=0;
      popSound.play()?.catch(()=>{});
    }catch{}
  }
  function spawn(lane,delay=4+Math.random()*4){
    const b=document.createElement('span');
    const duration=20+Math.random()*10;
    const size=6+Math.random()*6;
    b.className='deep-bubble';
    b.style.cssText=`width:${size}%;left:${lanes[lane]-size/2+Math.random()*4-2}%;
      --time:${duration}s;--delay:${delay}s;--sway:${3+Math.random()*2}s;
      --rise:-${Math.random()<.3?78+Math.random()*74:194}cqw`;
    function replace(){
      if(b.parentNode!==bubbles)return;
      b.remove();
      spawn(lane);
    }
    function pop(tapped=false){
      if(b.classList.contains('popped'))return;
      b.classList.add('popped');
      if(tapped)playBubblePop();
      for(let i=0;i<9;i++){
        const drop=document.createElement('i');
        drop.style.cssText=`--angle:${i*40}deg;--tint:${['#a7ffff','#fff6be','#ffc5ee'][i%3]}`;
        b.append(drop);
      }
    }
    b.addEventListener('click',event=>{event.stopPropagation();pop(true);});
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
      // Removing the elements also cancels their pending CSS animations.
      let delay=20+Math.random()*20;
      lanes.forEach((_,index)=>{
        spawn(index,delay);
        delay+=4+Math.random()*4;
      });
    }
  }
  new MutationObserver(syncBubbles).observe(title,{attributes:true,attributeFilter:['hidden']});
  reduced.addEventListener('change',syncBubbles);
  document.addEventListener('visibilitychange',syncBubbles);
  function sync(){
    const mode=document.documentElement.dataset.theme;
    const on=mode==='dark'||(!mode&&system.matches);
    title.classList.toggle('deep-night',on);
    syncNightEffects();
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
