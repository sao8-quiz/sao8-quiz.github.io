/* タイトル画面の「ゲームスタート」を大きくして、赤く光らせる（押しやすくするため）。
   キャラ版4作品（日英）共通。ボタンの高さを測って1.3倍にする。 */
(function () {
  var IDS = ["sanaStart", "museStart", "rockStart", "deepStart"];
  var css = ".sg-start{animation:sgBlink 2.2s ease-in-out infinite}" +
    "@keyframes sgBlink{0%,100%{box-shadow:inset 0 0 0 300px rgba(235,60,40,0),0 0 0 0 rgba(235,60,40,0)}50%{box-shadow:inset 0 0 0 300px rgba(235,60,40,.30),0 0 18px 6px rgba(235,60,40,.75)}}" +
    "@media (prefers-reduced-motion:reduce){.sg-start{animation:none;box-shadow:inset 0 0 0 300px rgba(235,60,40,.2),0 0 12px 3px rgba(235,60,40,.6)}}";
  // クリア画面の再挑戦ボタン。白地図版と同じ金色の点滅。
  css += `
      #restartBtn.restart-btn {
        box-shadow: 0 0 0 3px #f3af32;
      }
      @media (prefers-reduced-motion: no-preference) {
        #restartBtn.restart-btn {
          animation: quiz-retry-glow 1.6s ease-in-out infinite;
        }
        @keyframes quiz-retry-glow {
          0%, 100% { box-shadow: 0 0 0 1px #ffbb3426, 0 0 0 #ffb52600; }
          50% { box-shadow: 0 0 0 3px #ffbb34, 0 0 12px #ffb526b3; }
        }
      }
  `;
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
  function grow() {
    IDS.forEach(function (id) {
      var b = document.getElementById(id); if (!b) return;
      b.classList.add("sg-start");
      b.style.minHeight = ""; b.style.fontSize = ""; if (b.parentElement) b.parentElement.style.removeProperty("grid-template-rows");
      var m = b.parentElement, mc = getComputedStyle(m);
      var fs = parseFloat(getComputedStyle(b).fontSize) || 14;
      var vis = [].filter.call(m.children, function (c) { return c.offsetParent !== null; });
      var fr0 = b.nextElementSibling; if (fr0) { var sp0 = fr0.querySelector("span"); if (sp0 && /最初から/.test(sp0.textContent)) { sp0.style.fontSize = ""; sp0.style.whiteSpace = "nowrap"; var f1 = parseFloat(getComputedStyle(sp0).fontSize) || 16; sp0.style.fontSize = (f1 * 0.82).toFixed(2) + "px"; } }
      if (mc.position === "absolute" && mc.display === "grid" && vis.length === 2) {
        // メニューの高さが決まっている版（サナ・ミュー・ロック）：上の段を広く、下の段を狭くする
        m.style.setProperty("grid-template-rows", "1.45fr 1fr", "important");
      } else if (id === "deepStart" && mc.display === "grid") {
        // ディープ版：1段目（ゲームスタート）を広く、2段目を少し狭くする
        m.style.setProperty("grid-template-rows", "1.9fr 1.3fr repeat(4,1fr)", "important");
      } else {
      }
      b.style.fontSize = (fs * 1.15).toFixed(2) + "px";
    });
  }
  function run() { grow(); setTimeout(grow, 600); }
  if (document.readyState === "complete") run(); else window.addEventListener("load", run);
  var t; window.addEventListener("resize", function () { clearTimeout(t); t = setTimeout(grow, 200); });
})();

/* The character editions all include this entry point after the map. */
(function () {
  const source = document.currentScript;
  if (!source || !document.querySelector('#sanaStart,#museStart,#rockStart,#deepStart') ||
      !document.getElementById('mapZoomLayer')) return;
  const script = document.createElement('script');
  script.src = new URL('japan-map-gestures.js?v=character2',source.src).href;
  script.dataset.characterMap = '1';
  document.head.appendChild(script);
})();


/* Result-share enhancements for the four character editions in Japanese and English. */
(function () {
  const source = document.currentScript;
  if (!source || !document.getElementById("completeCard") || !document.querySelector("#sanaStart,#museStart,#rockStart,#deepStart")) return;
  const script = document.createElement("script");
  script.src = new URL(location.pathname.split('/')[1]==='south-america-papu'?'../south-america-papu/clear-share.js?v=1':document.getElementById("deepStart") && document.documentElement.lang==='ko' ? "../asia-deep/clear-share.ko.js?v=1" : document.getElementById("deepStart") ? "character-clear-share.js?v=8" : document.getElementById("sanaStart") ? "character-clear-share.js?v=7" : document.getElementById("museStart") ? "character-clear-share.js?v=6" : document.getElementById("rockStart") ? "character-clear-share.js?v=5" : "character-clear-share.js?v=4", source.src).href;
  document.head.appendChild(script);
})();

/* Character title night scenes. Reuse each game's existing theme and storage. */
(function () {
  const id=['muse','sana','rock'].find(key=>document.getElementById(key+'Title'));
  if (!id || document.getElementById('cqNight')) return;
  const title=document.getElementById(id+'Title');
  const language=title.querySelector('#langSwitch');
  const main=document.getElementById(id==='rock'?'themeBtn':'themeToggle');
  if (!language || !main) return;
  const stage=language.parentElement;
  const root=document.documentElement;
  const system=matchMedia('(prefers-color-scheme: dark)');
  const scenes={
    muse:{
      sky:'#102976',accent:'#87dfff',moon:[213,36,18],
      skyline:'M10 94L9 56 45 46 51 32 61 36 61 55 78 70 99 59 105 77 108 109 137 100 150 79 209 63 270 57 300 56 385 60 449 79 470 103 533 53 550 48 570 59 591 98 592 54 539 23 491 6 378 6 336 10 337 21 328 44 333 56 321 51 308 50 296 55 279 49 266 42 261 26 266 8 175 10 126 7 80 15 48 31Z',
      stars:[[118,48],[163,26],[181,54],[242,23],[253,45],[350,27],[391,43],[423,25],[130,74],[26,85]],
      lamps:[[54,41,14],[49,165,9],[537,67,8],[558,66,8],[553,137,8],[527,140,6],[507,143,6],[579,134,6]],
      glints:[[122,65],[366,43],[43,295],[338,303],[566,404],[38,823],[296,955]]
    },
    sana:{
      sky:'#3a1759',accent:'#ffaacb',moon:[208,46,20],
      skyline:'M20 65L53 40 100 27 153 16 190 12 230 16 254 8 295 27 315 24 345 13 387 11 447 15 485 25 488 54 455 72 463 84 434 87 435 113 356 102 264 99 212 81 150 49 119 56 76 76Z',
      stars:[[100,40],[153,36],[173,25],[246,36],[218,73],[279,56],[315,35],[388,65],[416,36],[443,56]],
      lamps:[[481,78,8],[509,76,8],[488,99,8],[515,98,8],[484,118,10],[513,117,10],[499,20,7],[562,132,9]],
      glints:[[135,39],[263,60],[407,46],[37,312],[537,332],[363,490],[78,879],[390,937]]
    },
    rock:{
      sky:'#241053',accent:'#cdb7ff',moon:[190,42,21],
      skyline:'M16 80L76 31 112 25 168 16 209 8 276 1 245 36 221 63 198 101 164 77 143 45 105 42 55 57 33 107Z M374 7L416 12 473 29 478 54 457 99 418 78Z',
      stars:[[91,41],[158,26],[142,36],[214,20],[228,48],[183,82],[202,68],[413,42],[440,64],[460,37]],
      lamps:[[57,104,7],[77,94,7],[98,85,7],[128,80,8],[64,128,8],[92,116,8],[113,110,8],[145,106,8],[490,31,9],[483,88,8],[493,89,8],[509,113,7]],
      glints:[[144,38],[217,61],[438,44],[55,314],[327,345],[564,485],[315,885],[121,971]]
    }
  };
  const effects={
    muse:`<defs><linearGradient id="mqTrail"><stop stop-color="white"/><stop offset="1" stop-color="#8de5ff" stop-opacity="0"/></linearGradient></defs>
<g transform="translate(435 14) scale(1)"><g style="animation:mqMeteor 15s 0s infinite ease-in;opacity:0"><path d="M0 0L92-22 1 3Z" fill="url(#mqTrail)"/><circle r="9" fill="url(#cqMoonlight)"/><circle r="2.5" fill="white"/></g></g>
<g transform="translate(205 13) scale(0.76)"><g style="animation:mqMeteor 15s 5.4s infinite ease-in;opacity:0"><path d="M0 0L92-22 1 3Z" fill="url(#mqTrail)"/><circle r="9" fill="url(#cqMoonlight)"/><circle r="2.5" fill="white"/></g></g>
<g transform="translate(370 23) scale(0.68)"><g style="animation:mqMeteor 15s 10s infinite ease-in;opacity:0"><path d="M0 0L92-22 1 3Z" fill="url(#mqTrail)"/><circle r="9" fill="url(#cqMoonlight)"/><circle r="2.5" fill="white"/></g></g>
<g transform="translate(54 42)"><g style="animation:mqFlame .85s ease-in-out infinite alternate"><circle r="23" fill="url(#cqLamp)" opacity=".65"/><path d="M0 3Q-10 0 -3-10L-2-5Q3-8 2-17Q12-2 0 3" fill="#ffab31"/><path d="M0 3Q-5 0 2-8Q5 1 0 3" fill="#fffbc3"/></g></g>`,
    sana:`<defs><radialGradient id="mqGlow"><stop stop-color="#feffae"/><stop offset=".24" stop-color="#d8ff69" stop-opacity=".7"/><stop offset="1" stop-color="#a6ff52" stop-opacity="0"/></radialGradient></defs><g transform="translate(49 352)"><g style="animation:mqFloat 5s -0s ease-in-out infinite alternate"><g style="animation:mqPulse 2.2s -0s ease-in-out infinite"><circle r="16" fill="url(#mqGlow)"/><circle r="2.7" fill="#ffffd9"/></g></g></g>
<g transform="translate(215 332)"><g style="animation:mqFloat 6s -1.7s ease-in-out infinite alternate"><g style="animation:mqPulse 2.85s -0.7s ease-in-out infinite"><circle r="16" fill="url(#mqGlow)"/><circle r="2.7" fill="#ffffd9"/></g></g></g>
<g transform="translate(355 80)"><g style="animation:mqFloat 7s -3.4s ease-in-out infinite alternate"><g style="animation:mqPulse 3.5s -1.4s ease-in-out infinite"><circle r="16" fill="url(#mqGlow)"/><circle r="2.7" fill="#ffffd9"/></g></g></g>
<g transform="translate(71 101)"><g style="animation:mqFloat 8s -5.1s ease-in-out infinite alternate"><g style="animation:mqPulse 2.2s -2.0999999999999996s ease-in-out infinite"><circle r="16" fill="url(#mqGlow)"/><circle r="2.7" fill="#ffffd9"/></g></g></g>
<g transform="translate(307 389)"><g style="animation:mqFloat 5s -6.8s ease-in-out infinite alternate"><g style="animation:mqPulse 2.85s -2.8s ease-in-out infinite"><circle r="16" fill="url(#mqGlow)"/><circle r="2.7" fill="#ffffd9"/></g></g></g>
<g transform="translate(93 836)"><g style="animation:mqFloat 6s -8.5s ease-in-out infinite alternate"><g style="animation:mqPulse 3.5s -3.5s ease-in-out infinite"><circle r="16" fill="url(#mqGlow)"/><circle r="2.7" fill="#ffffd9"/></g></g></g>
<g transform="translate(215 924)"><g style="animation:mqFloat 7s -10.2s ease-in-out infinite alternate"><g style="animation:mqPulse 2.2s -4.199999999999999s ease-in-out infinite"><circle r="16" fill="url(#mqGlow)"/><circle r="2.7" fill="#ffffd9"/></g></g></g>
<g transform="translate(539 790)"><g style="animation:mqFloat 8s -11.9s ease-in-out infinite alternate"><g style="animation:mqPulse 2.85s -4.8999999999999995s ease-in-out infinite"><circle r="16" fill="url(#mqGlow)"/><circle r="2.7" fill="#ffffd9"/></g></g></g>`,
    // Keep about six petals airborne while earlier petals rest along the bottom.
    sanaDay:id==='sana'?Array.from({length:17},(_,i)=>{
      const x=103+(i*163)%394;
      const ground=933+(i*13)%37;
      const drift=(i%2?1:-1)*(58+i%5*7);
      const delay=i*100/17;
      return `<g transform="translate(${x} 0)" style="--ground:${ground}px;--drift:${drift}px;--delay:calc(var(--sana-wait, 20s) + ${delay}s)">
        <g style="animation:mqPetal 100s var(--delay) linear infinite backwards">
          <g style="animation:mqSway 100s var(--delay) ease-in-out infinite backwards">
            <path transform="rotate(${i*47%180}) scale(1.25)" d="M0 9Q-12-1-4-8L0-5 3-9Q10-2 0 9" fill="#ffc0d9" stroke="#fff0f4" stroke-width=".9"/>
          </g>
        </g>
      </g>`;
    }).join(''):'',
    rock:`<defs><path id="mqWing" d="M2 0Q11-16 28-9Q21-6 24 2Q16-2 14 6Q9 2 4 8Z"/></defs><g transform="translate(0 0)"><g style="opacity:0;animation:mqBat 14s 0s infinite linear"><g transform="scale(1)" fill="#100c29" stroke="#dbafff" stroke-width=".75"><g style="animation:mqBeat .17s ease-in-out infinite alternate"><use href="#mqWing"/><use href="#mqWing" transform="scale(-1 1)"/></g><path d="M-5-7L-1-4H1L5-7Q5 7 0 10Q-5 7-5-7"/></g></g></g>
<g transform="translate(0 10)"><g style="opacity:0;animation:mqBat 14s 0.56s infinite linear"><g transform="scale(0.69)" fill="#100c29" stroke="#dbafff" stroke-width=".75"><g style="animation:mqBeat .18s ease-in-out infinite alternate"><use href="#mqWing"/><use href="#mqWing" transform="scale(-1 1)"/></g><path d="M-5-7L-1-4H1L5-7Q5 7 0 10Q-5 7-5-7"/></g></g></g>
<g transform="translate(0 20)"><g style="opacity:0;animation:mqBat 14s 1.4s infinite linear"><g transform="scale(0.81)" fill="#100c29" stroke="#dbafff" stroke-width=".75"><g style="animation:mqBeat .19s ease-in-out infinite alternate"><use href="#mqWing"/><use href="#mqWing" transform="scale(-1 1)"/></g><path d="M-5-7L-1-4H1L5-7Q5 7 0 10Q-5 7-5-7"/></g></g></g><g transform="translate(57 104)" style="animation:mqPulse 4s -0s ease-in-out infinite"><circle r="13" fill="url(#cqLamp)"/><rect x="-2" y="-4" width="4" height="8" rx="2" fill="#ffedab"/></g>
<g transform="translate(77 94)" style="animation:mqPulse 5s -1s ease-in-out infinite"><circle r="13" fill="url(#cqLamp)"/><rect x="-2" y="-4" width="4" height="8" rx="2" fill="#ffedab"/></g>
<g transform="translate(98 85)" style="animation:mqPulse 6s -2s ease-in-out infinite"><circle r="13" fill="url(#cqLamp)"/><rect x="-2" y="-4" width="4" height="8" rx="2" fill="#ffedab"/></g>
<g transform="translate(128 80)" style="animation:mqPulse 4s -3s ease-in-out infinite"><circle r="13" fill="url(#cqLamp)"/><rect x="-2" y="-4" width="4" height="8" rx="2" fill="#ffedab"/></g>
<g transform="translate(64 128)" style="animation:mqPulse 5s -4s ease-in-out infinite"><circle r="13" fill="url(#cqLamp)"/><rect x="-2" y="-4" width="4" height="8" rx="2" fill="#ffedab"/></g>
<g transform="translate(92 116)" style="animation:mqPulse 6s -5s ease-in-out infinite"><circle r="13" fill="url(#cqLamp)"/><rect x="-2" y="-4" width="4" height="8" rx="2" fill="#ffedab"/></g>
<g transform="translate(113 110)" style="animation:mqPulse 4s -6s ease-in-out infinite"><circle r="13" fill="url(#cqLamp)"/><rect x="-2" y="-4" width="4" height="8" rx="2" fill="#ffedab"/></g>
<g transform="translate(145 106)" style="animation:mqPulse 5s -7s ease-in-out infinite"><circle r="13" fill="url(#cqLamp)"/><rect x="-2" y="-4" width="4" height="8" rx="2" fill="#ffedab"/></g>`
  };
  function nightSky(scene){
    const {sky,accent,moon:[x,y,r],skyline,stars,glints,lamps}=scene;
    return `<svg xmlns="http://www.w3.org/2000/svg" class="cq-evening" aria-hidden="true" focusable="false" viewBox="0 0 600 1066" preserveAspectRatio="none">
      <defs>
        <linearGradient id="cqSky" x2="0" y2="1"><stop stop-color="#030622"/><stop offset=".56" stop-color="${sky}"/><stop offset="1" stop-color="${sky}" stop-opacity=".28"/></linearGradient>
        <linearGradient id="cqDusk" x2="0" y2="1"><stop stop-color="#03092b" stop-opacity=".51"/><stop offset=".64" stop-color="#090d35" stop-opacity=".22"/><stop offset="1" stop-color="#060927" stop-opacity="0"/></linearGradient>
        <radialGradient id="cqShade" cx=".78" cy=".45" r=".78"><stop stop-color="#050831" stop-opacity="0"/><stop offset=".32" stop-color="#050831" stop-opacity=".09"/><stop offset=".82" stop-color="#030522" stop-opacity=".48"/><stop offset="1" stop-color="#030522" stop-opacity=".6"/></radialGradient>
        <linearGradient id="cqFade" x2="0" y2="1"><stop stop-color="white" stop-opacity="0"/><stop offset=".37" stop-color="white"/></linearGradient>
        <mask id="cqFadeMask"><rect width="600" height="1066" fill="url(#cqFade)"/></mask>
        <radialGradient id="cqMoonlight"><stop stop-color="#fff4cb" stop-opacity=".79"/><stop offset=".56" stop-color="${accent}" stop-opacity=".25"/><stop offset="1" stop-color="${accent}" stop-opacity="0"/></radialGradient>
        <radialGradient id="cqLamp"><stop stop-color="#fffedd"/><stop offset=".24" stop-color="#ffdf8a" stop-opacity=".92"/><stop offset="1" stop-color="#ffaf47" stop-opacity="0"/></radialGradient>
        <filter id="cqSoft" x="-10%" y="-35%" width="120%" height="170%"><feGaussianBlur stdDeviation="5"/></filter>
        <path id="cqStar" d="M0-8L1.4-1.5 7 0 1.4 1.5 0 8-1.4 1.5-7 0-1.4-1.5Z" fill="#fff7d7"/>
      </defs>
      <rect width="600" height="1066" fill="url(#cqShade)" mask="url(#cqFadeMask)"/>
      <rect width="600" height="204" fill="url(#cqDusk)"/>
      <path d="${skyline}" fill="url(#cqSky)" opacity=".93" filter="url(#cqSoft)"/>
      <g transform="translate(${x} ${y}) scale(${r/20})">
        <circle r="46" fill="url(#cqMoonlight)"/>
        <path d="M8-18.33A20 20 0 1 0 19 6.24A17.5 17.5 0 0 1 8-18.33Z" fill="#ffedbd"/>
      </g>
      ${stars.map(([u,v],i)=>`<circle cx="${u}" cy="${v}" r="${1+i%3*.42}" fill="#e2f9ff"/>`).join('')}
      <g class="cq-stars">${glints.map(([u,v])=>`<use href="#cqStar" x="${u}" y="${v}"/>`).join('')}</g>
      <g class="cq-lights" fill="url(#cqLamp)">${lamps.map(([u,v,r])=>`<circle cx="${u}" cy="${v}" r="${r}"/>`).join('')}</g>
      <g class="mq-night-fx">${effects[id]}</g>
    </svg>`;
  }
  const style=document.createElement('style');
  style.textContent=`
    .cq-stage{container-type:inline-size}
    :is(#museTitle,#rockTitle,#sanaTitle) .cq-stage .cq-switches{
      position:absolute;right:3%;top:1%;z-index:8;width:18cqw;
      display:grid;grid-template-columns:minmax(0,1fr);gap:.72cqw
    }
    :is(#museTitle,#rockTitle,#sanaTitle) .cq-stage .cq-switches > :is(#langSwitch,#cqNight){
      position:static;display:flex;align-items:center;justify-content:center;
      box-sizing:border-box;width:100%;min-width:0;max-width:none;margin:0;height:6.3cqw;padding:0;white-space:nowrap;
      border:1px solid #e7c06a;border-radius:999px;cursor:pointer;touch-action:manipulation;
      font:800 min(3cqw,17px)/1.15 system-ui,sans-serif;box-shadow:0 2px 7px #02081f99;
      color:#fff4db;background:linear-gradient(#234372,#071a42)
    }
    :is(#museTitle,#rockTitle,#sanaTitle) .cq-stage .cq-switches > #langSwitch{font-size:min(2.75cqw,17px);text-decoration:none}
    :is(#museTitle,#rockTitle,#sanaTitle) .cq-stage .cq-switches > #cqNight[aria-checked=true]{background:linear-gradient(#176477,#092c53);color:#fff5ba;border-color:#ffe5a3}
    #cqNight:focus-visible{outline:3px solid white;outline-offset:2px}
    .cq-evening:not(.fx-ready) .mq-night-fx{display:none}
    .cq-evening:not(.fx-ready) :is(.cq-stars,.cq-lights){animation:none;opacity:.72}
    @media(prefers-reduced-motion:reduce){.mq-night-fx{display:none}}
    .cq-stage > svg:is(.cq-evening,.cq-petals){display:none;position:absolute;inset:0;width:100%;height:100%;z-index:2;pointer-events:none}
    .cq-night .cq-stage > svg.cq-evening{display:block}
    @media(prefers-reduced-motion:no-preference){
      #sanaTitle:not(.cq-night) .cq-stage > svg.cq-petals{display:block}
    }
    :is(#sanaTitle,#museTitle,#rockTitle).cq-night{background:#030822!important}
    .cq-night .cq-stage{box-shadow:0 0 30px #182552}
    @media(prefers-reduced-motion:no-preference){

      @keyframes mqMeteor{0%{transform:translate(0,0);opacity:0}1.5%{opacity:1}6%,100%{transform:translate(-161px,40px);opacity:0}}
      @keyframes mqFlame{from{transform:scale(.88,.8) skewX(-9deg)}to{transform:scale(1.07,1.13) skewX(5deg)}}
      @keyframes mqPulse{0%,100%{opacity:.1}45%{opacity:1}}
      @keyframes mqFloat{0%{transform:translate(-15px,12px)}35%{transform:translate(19px,0)}65%{transform:translate(6px,-18px)}100%{transform:translate(32px,-26px)}}
      /* Independent vertical motion keeps the descent smooth at each turn.
         36 seconds falling, 60 seconds still, then fade in place. */
      @keyframes mqPetal{
        0%{transform:translateY(-16px);opacity:0}
        2%{opacity:.96}
        32%{transform:translateY(calc(var(--ground) - 72px));animation-timing-function:ease-out}
        36%,96%,100%{transform:translateY(var(--ground))}
        36%,96%{opacity:.96}
        100%{opacity:0}
      }
      @keyframes mqSway{
        0%{transform:translateX(0) rotate(0deg) scale(1)}
        6%{transform:translateX(var(--drift)) rotate(84deg) scale(.64,1)}
        15%{transform:translateX(calc(-1 * var(--drift))) rotate(186deg) scale(1)}
        24%{transform:translateX(var(--drift)) rotate(267deg) scale(.68,1)}
        32%{transform:translateX(calc(-.6 * var(--drift))) rotate(340deg) scale(1)}
        36%,100%{transform:translateX(0) rotate(360deg) scale(1,.55)}
      }
      @keyframes mqBeat{from{transform:scaleY(-.65)}to{transform:scaleY(1.25)}}
      @keyframes mqBat{0%{opacity:0;transform:translate(54px,54px)}3%{opacity:1}8%{transform:translate(182px,39px) rotate(6deg)}14%{transform:translate(276px,56px) rotate(-12deg)}21%{transform:translate(393px,24px) rotate(9deg);opacity:1}25%,100%{opacity:0;transform:translate(470px,61px)}}
      .cq-evening .cq-lights{animation:cqShine 2.8s ease-in-out infinite alternate}
      .cq-evening .cq-stars{animation:cqShine 1.9s ease-in-out infinite alternate-reverse}
      @keyframes cqShine{from{opacity:.46}to{opacity:1}}
    }`;
  document.head.appendChild(style);
  stage.classList.add('cq-stage');
  stage.insertAdjacentHTML('beforeend',nightSky(scenes[id]));
  // Night scenery is immediate. Start the moving effects once per title visit.
  const sky=title.querySelector('svg.cq-evening');
  let nightTimer=null;
  function syncNightEffects(){
    if(title.hidden||document.hidden||!title.classList.contains('cq-night')){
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
  if(id==='sana'){
    // Share one initial wait so the petals keep their original spacing.
    let daytime=false;
    function resetPetalDelay(){
      const visible=!title.hidden&&!title.classList.contains('cq-night');
      if(visible&&!daytime)stage.style.setProperty('--sana-wait',(20+Math.random()*20)+'s');
      daytime=visible;
    }
    new MutationObserver(resetPetalDelay).observe(title,{attributes:true,attributeFilter:['hidden','class']});
    resetPetalDelay();
    stage.insertAdjacentHTML('beforeend',`<svg class="cq-petals" aria-hidden="true" focusable="false" viewBox="0 0 600 1066" preserveAspectRatio="none">${effects.sanaDay}</svg>`);
  }
  const toggle=document.createElement('button');
  toggle.type='button';
  toggle.id='cqNight';
  toggle.setAttribute('role','switch');
  toggle.title=root.lang.startsWith('en')?'Night mode':'ナイトモード';
  toggle.setAttribute('aria-label',toggle.title);
  const switches=document.createElement('div');
  switches.className='cq-switches';
  language.before(switches);
  switches.append(language,toggle);
  function active(){
    const mode=root.dataset.theme;
    return mode==='dark'||((!mode||mode==='auto')&&system.matches);
  }
  function sync(){
    const on=active();
    title.classList.toggle('cq-night',on);
    syncNightEffects();
    toggle.textContent=on?'🌙 ON':'🌙 OFF';
    toggle.setAttribute('aria-checked',String(on));
  }
  // Sana and Rock bind the game switch only on first launch.
  const key={sana:'jpq_theme_v1',rock:'rock_wq_theme_v1'}[id];
  let pending=null, storageUnavailable=false;
  function selectInGame(target){
    for(let i=0;i<3 && root.dataset.theme!==target;i++){
      const previous=root.dataset.theme;
      main.click();
      if(root.dataset.theme===previous)break;
    }
  }
  if(key){
    try{
      const raw=localStorage.getItem(key);
      const saved=id==='rock'?JSON.parse(raw):raw;
      if(saved==='dark'||saved==='light')root.dataset.theme=saved;
    }catch(e){}
    // Both games render their theme icon after binding its click handler.
    // Sana reads the initial preference earlier, before the title appears.
    const ready=new MutationObserver(()=>{
      ready.disconnect();
      if(pending && (id==='sana'||storageUnavailable))selectInGame(pending);
      pending=null;
      sync();
    });
    ready.observe(main,{childList:true});
  }
  toggle.onclick=()=>{
    const target=active()?'light':'dark';
    selectInGame(target);
    if(key && root.dataset.theme!==target){
      pending=target;
      root.dataset.theme=target;
      try{
        localStorage.setItem(key,id==='rock'?JSON.stringify(target):target);
      }catch(e){storageUnavailable=true;}
    }
    sync();
  };
  new MutationObserver(sync).observe(root,{attributes:true,attributeFilter:['data-theme']});
  system.addEventListener('change',sync);
  sync();
  if(id==='rock')installVioletVisitor();
  function installVioletVisitor(){
    // Anchor the feet to the current ribbon, rose or lace headpiece.
    const poses=[
      ['MaidSecret',408,360],['Lookback',483,338],['Secret',496,334],
      ['Premium',496,334],['Peace',496,334],['MaidTitle',452,328],
      ['Standard',500,337]
    ].map(([name,x,y])=>[document.getElementById('rock'+name+'Art'),x,y]);
    const motion=matchMedia('(prefers-reduced-motion: reduce)');
    const wing=`<path fill="url(#rockIris)" stroke="#401455" stroke-width="3.6" d="M0 0C-5-15-23-28-34-26Q-35-6-19-2Q-31 4-19 13L-19 19L-14 14Q-3 17 0 0Z"/>
      <path fill="none" stroke="#ffdb84" stroke-width="1.6" d="M0 0C-5-15-23-28-34-26Q-35-6-19-2Q-31 4-19 13L-19 19L-14 14Q-3 17 0 0Z"/>
      <path stroke="#501881" fill="none" d="M0 0Q-12-14-29-20M0 0L-21-5M0 0L-15 11"/>
      <g fill="#fff4c0"><circle cx="-29" cy="-21" r="2"/><circle cx="-24" cy="-20" r="1.3"/><circle cx="-28" cy="-15" r="1.1"/><circle cx="-17" cy="8" r="2.5" stroke="#4b1661"/></g>`;
    const layer=document.createElementNS('http://www.w3.org/2000/svg','svg');
    layer.setAttribute('viewBox','0 0 600 1066');
    layer.setAttribute('aria-hidden','true');
    layer.setAttribute('focusable','false');
    layer.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none;display:none';
    layer.innerHTML=`<defs><linearGradient id="rockIris" x1="0" y1="1" x2=".45" y2="0">
      <stop stop-color="#491080"/><stop offset=".39" stop-color="#9336ed"/><stop offset=".7" stop-color="#ebbdff"/><stop offset="1" stop-color="#6c189f"/>
    </linearGradient></defs>
    <g><g>${wing}</g><g>${wing}</g>
      <path d="M0-4Q-3-13-9-14M0-4Q3-13 9-14" stroke="#ffdf90" stroke-width="1.3" fill="none"/>
      <ellipse cy="3" rx="2.4" ry="9" fill="#271339" stroke="#ffe29a"/>
      <circle cy="-5" r="3" fill="#351648" stroke="#ffe29a"/>
    </g>`;
    stage.appendChild(layer);
    const body=layer.lastElementChild, [left,right]=body.children;
    let frame,timer,start,x,y;
    const smooth=u=>u*u*(3-2*u);
    function anchor(){
      const pose=poses.find(([img])=>img&&!img.hidden);
      x=pose?pose[1]:496;
      y=pose?pose[2]:334;
    }
    function fly(now){
      if(start==null)start=now;
      const t=(now-start)/1000;
      if(t>=31){schedule(18000);return;}
      const u=Math.min(1,t/9),v=Math.max(0,(t-24)/7);
      const approach=1-smooth(u),depart=smooth(v);
      const px=x-(x+48)*approach+(650-x)*depart+32*Math.sin(4*Math.PI*u)*Math.sin(Math.PI*u)-42*Math.sin(Math.PI*v);
      const py=y-10+(296-y)*approach+(33*Math.sin(2*Math.PI*u)+18*Math.sin(6*Math.PI*u))*Math.sin(Math.PI*u)-96*Math.sin(Math.PI*v)-62*depart;
      const air=smooth(Math.min(1,Math.max(9-t,t-24,0)));
      const tilt=-14+air*(24+19*Math.sin(2*t));
      const spread=.72+(.2-.16*air)*Math.sin(2.3*t)+.23*air*Math.sin(t*22);
      body.setAttribute('transform',`translate(${px} ${py}) rotate(${tilt}) scale(${.94-.22*approach-.34*depart})`);
      left.setAttribute('transform',`scale(${spread} 1)`);
      right.setAttribute('transform',`scale(${-spread} 1)`);
      frame=requestAnimationFrame(fly);
    }
    function schedule(delay){
      layer.style.display='none';
      start=null;
      timer=setTimeout(()=>{layer.style.display='block';frame=requestAnimationFrame(fly);},delay);
    }
    function refresh(){
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      layer.style.display='none';
      if(!title.hidden&&!title.classList.contains('cq-night')&&!document.hidden&&!motion.matches)schedule(20000+Math.random()*20000);
    }
    const changes=new MutationObserver(anchor);
    for(const [img] of poses)if(img)changes.observe(img,{attributes:true,attributeFilter:['hidden']});
    new MutationObserver(refresh).observe(title,{attributes:true,attributeFilter:['hidden','class']});
    document.addEventListener('visibilitychange',refresh);
    motion.addEventListener('change',refresh);
    anchor();
    refresh();
  }

})();

/* The Japanese and English Sana pages share direct language links. */
if (document.getElementById('sanaTitle') && document.getElementById('sanaStart') && new URLSearchParams(location.search).get('lang')!=='zh-CN') {
  const localeScript = document.createElement('script');
  localeScript.src = new URL('../japan-sana/sana-tw.js?v=quality1', document.currentScript.src).href;
  document.head.appendChild(localeScript);
}

/* Rock's two title pages use one dialog for both restart and full reset.
   Send only the keep-records action directly through the standard launcher. */
(function () {
  if (!document.getElementById('rockFresh') ||
      typeof window.requestRockReset !== 'function' ||
      typeof window.enterRockGame !== 'function') return;
  const original = window.requestRockReset;
  window.requestRockReset = function (kind) {
    if (kind === 'fresh') return window.enterRockGame('fresh');
    return original.call(this, kind);
  };
})();

/* Cycle directly between the three languages without replacing native play links. */
(()=>{
  const id=['muse','rock','deep'].find(k=>document.getElementById(k+'Title'));
  if(!id)return;
  const en=document.documentElement.lang.startsWith('en');
  const tw=!en&&new URLSearchParams(location.search).get('lang')==='zh-TW';
  const korean=id==='deep'&&document.documentElement.lang==='ko';
  const label=korean?'日本語':tw?'日本語':en?'繁體中文':'English';
  for(const key of ['langSwitch','mapLangSwitch']){
    const a=document.getElementById(key);
    if(!a)continue;
    const map=key==='mapLangSwitch';
    const toKorean=map&&id==='deep'&&tw;
    const url=new URL(toKorean?'ko.html':korean||tw?'./':en?'./?lang=zh-TW':'en.html',location.href);
    if(map&&id!=='muse')url.searchParams.set('play','1');
    a.href=url.href;
    a.lang=a.hreflang=toKorean?'ko':korean||tw?'ja':en?'zh-TW':'en';
    a.title=toKorean?'한국어':label;
    a.setAttribute('aria-label',a.title);
    a.textContent=map?(toKorean?'한':korean||tw?'日':en?'繁中':'EN'):'🌐 '+label;
  }
  if(!tw)return;
  const script=document.createElement('script');
  script.src=new URL('character-tw.js?v=quality1',document.currentScript.src).href;
  document.head.appendChild(script);
})();

/* Shared two-row title preferences */
(()=>{
 const script=document.createElement('script');
 script.src='../common/title-preferences.js?v=quality2';
 document.head.appendChild(script);
})();

/* Keep Japanese home screen suggestions consistent with the character manifests. */
(()=>{
 if(document.documentElement.lang!=='ja'||new URLSearchParams(location.search).get('lang')==='zh-TW')return;
 const name={
  "japan-sana": "サナちゃん 日本地図クイズ",
  "usa-muse": "ミューちゃん 全米地図クイズ",
  "europe-rock": "ロックちゃん 欧州地図クイズ",
  "south-america-papu": "パプちゃん 南米地図クイズ",
  "asia-deep": "ディープちゃん アジア地図クイズ"
}[location.pathname.split('/')[1]];
 if(!name)return;
 for(const key of ['apple-mobile-web-app-title','application-name']){
  let meta=document.head.querySelector('meta[name="'+key+'"]');
  if(!meta){meta=document.createElement('meta');meta.name=key;document.head.append(meta)}
  meta.content=name;
 }
})();

/* Open the character's own wardrobe from the title, below the language selector. */
(()=>{
  function mount(){
    // Older localized Papu titles still toggle hidden when refreshing the outfit.
    const papu=document.getElementById('papuTitleDress');
    if(papu){
      const reveal=()=>{if(papu.hidden)papu.hidden=false};
      reveal();
      new MutationObserver(reveal).observe(papu,{attributes:true,attributeFilter:['hidden']});
      return;
    }
    const config={
      'japan-sana':['sana','sanaHanger','sanaCloset'],
      'usa-muse':['muse','hanger','closet'],
      'europe-rock':['rock','rockDress','rockWardrobeDialog'],
      'asia-deep':['deep','deepDress','deepCloset']
    }[location.pathname.split('/')[1]];
    if(!config)return;
    const [who,sourceId,dialogId]=config;
    const byId=id=>document.getElementById(id);
    const title=byId(who+'Title'),source=byId(sourceId),dialog=byId(dialogId);
    const stage=title?.querySelector('.'+(who==='deep'?'deep-art':who+'-splash'));
    if(!stage||!source||!dialog||byId('quizTitleDress'))return;
    const button=document.createElement('button');
    button.id='quizTitleDress';
    button.type='button';
    button.title=source.title||source.getAttribute('aria-label')||'着せ替え';
    button.setAttribute('aria-label',source.getAttribute('aria-label')||button.title);
    button.setAttribute('aria-controls',dialog.id);
    button.setAttribute('aria-haspopup','dialog');
    const icon=source.querySelector('svg, [aria-hidden=true]');
    if(icon)button.append(icon.cloneNode(true));
    else button.textContent='👗';
    const style=document.createElement('style');
    style.textContent=`
      #quizTitleDress{
        position:absolute;z-index:7;right:3%;top:9.2%;display:grid;place-items:center;
        box-sizing:border-box;width:clamp(36px,8cqw,54px);height:auto;aspect-ratio:1;
        padding:0;margin:0;border-radius:50%;border:1px solid #ecd393;
        background:linear-gradient(#195576,#091d42);color:#fff0c8;
        cursor:pointer;touch-action:manipulation;box-shadow:0 2px 5px #0006
      }
      #quizTitleDress svg{width:70%;height:70%;pointer-events:none}
      #quizTitleDress:focus-visible{outline:3px solid white;outline-offset:2px}
      #quizTitleDress:active{filter:brightness(1.25)}
      dialog[data-title-wardrobe][open]{visibility:visible!important;pointer-events:auto!important}
    `;
    document.head.append(style);
    stage.append(button);

    // Rock normally attaches the wardrobe handlers only after entering a quiz.
    function firstRockMenu(){
      const options=['Black','Purple','Maid'].map(key=>byId('rockWardrobe'+key));
      const paid=hasRockPurchase();
      const allowed=[true,paid,paid&&rockWardrobe.maidClear];
      const selected=rockTitleMaidSelected()?2:rockTitlePurpleSelected()?1:0;
      const controls=new AbortController();
      const action=options[0].textContent;
      const original=options.map(item=>[item.textContent,item.disabled]);
      const listen=(el,fn)=>el.addEventListener('click',fn,{signal:controls.signal});
      options.forEach((item,i)=>{
        item.disabled=!allowed[i];
        if(!allowed[i])return;
        item.textContent=(selected===i?'✓ ':'')+action;
        listen(item,()=>{
          try{localStorage.setItem('rockCostume',String(i))}catch{}
          dialog.close();
        });
      });
      listen(byId('rockWardrobeClose'),()=>dialog.close());
      dialog.addEventListener('close',()=>{
        controls.abort();
        options.forEach((item,i)=>{[item.textContent,item.disabled]=original[i]});
      },{once:true});
      dialog.showModal();
    }
    button.addEventListener('click',event=>{
      event.stopPropagation();
      if(dialog.open||title.hidden)return;
      const details=who==='muse'?byId('suitList')?.closest('details'):null;
      const wasOpen=details?.open;
      if(details)details.open=true;
      dialog.dataset.titleWardrobe='';
      if(who==='rock'&&!window.rockGameInitialized){
        firstRockMenu();
      }else{
        source.click();
        // Sana registers its native wardrobe on first resume. Return before paint.
        if(who==='sana'&&!dialog.open){
          byId('sanaStart').click();
          if(title.hidden)byId('sanaTitleBack').click();
          source.click();
        }
      }
      if(!dialog.open){delete dialog.dataset.titleWardrobe;if(details)details.open=wasOpen;return}
      // A modal inside a display:none game panel needs a visible parent.
      let marker;
      if(!dialog.getClientRects().length){
        marker=document.createComment('wardrobe');
        dialog.before(marker);
        document.body.append(dialog);
        if(!dialog.open)dialog.showModal();
      }
      if(details)requestAnimationFrame(()=>{if(dialog.open)details.scrollIntoView({block:'start'})});
      dialog.addEventListener('close',()=>{
        if(marker)marker.replaceWith(dialog);
        delete dialog.dataset.titleWardrobe;
        if(details)details.open=wasOpen;
        if(title.hidden)return;
        if(who==='rock'){resetRockTitleDefault();updateRockTitlePurchase()}
        if(who==='sana')window.sanaTitleController.show();
        if(who==='muse')window.museTitleController.show();
        if(who==='deep')byId('deepBack').click();
        button.focus({preventScroll:true});
      },{once:true});
    });
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
  else mount();
})();

/* Costume cards use each quiz's own map artwork. */
(()=>{
  const game=location.pathname.split('/')[1];
  const css={
    'japan-sana':`
      #sanaCloset{width:min(96vw,490px);padding:12px}
      #sanaLookList{gap:6px}
      #sanaLookList .sana-look{display:flex;flex-direction:column;grid-column:auto;align-items:center;justify-content:start;text-align:center;gap:4px;padding:6px 2px;font-size:clamp(11px,3vw,14px);overflow-wrap:anywhere;min-width:0}
      #sanaLookList .sana-look img{width:100%;height:clamp(70px,12svh,112px);object-fit:contain}
      #sanaLookList .sana-check{font-size:clamp(10px,2.7vw,12px);line-height:1.4;white-space:normal;overflow-wrap:anywhere}
      #sanaLookList .miko-mystery{align-self:center;max-width:95%;margin:auto 0 0}
    `,
    'europe-rock':`
      #rockWardrobeDialog[open]{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;width:min(96vw,490px);padding:10px}
      #rockWardrobeDialog h2,#rockWardrobeClose{grid-column:1/-1}
      #rockWardrobeDialog .rock-wardrobe-row{display:flex;flex-direction:column;gap:4px;text-align:center;margin:0;min-width:0;padding:6px 2px;overflow-wrap:anywhere}
      #rockWardrobeDialog .rock-wardrobe-row img{object-fit:contain;object-position:center;height:clamp(70px,12svh,112px)}
      #rockWardrobeDialog .rock-wardrobe-row>div{display:flex;flex:1;flex-direction:column;width:100%}
      #rockWardrobeDialog strong{font-size:clamp(11px,3vw,14px)}
      #rockWardrobeDialog .rock-wardrobe-status{font-size:clamp(10px,2.7vw,12px)}
      #rockWardrobeDialog .rock-wardrobe-row button{margin-top:auto;padding:5px 1px;white-space:normal}
    `,
    'asia-deep':`
      #deepLooks>button{justify-content:flex-start;text-align:center;min-width:0;overflow-wrap:anywhere}
      #deepLooks>button>span{flex-shrink:0}
      #deepLooks>button>strong{white-space:normal}
    `,
    'usa-muse':`
      #closet{width:min(96vw,490px);padding:12px;box-sizing:border-box}
      #suitList{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;padding:4px}
      #suitList button{display:flex;flex-direction:column;align-items:center;gap:4px;width:100%;min-width:0;margin:0;padding:6px 2px;border:1px solid var(--line,#a5b8c9);background:var(--surface-2,#eef6ff);color:var(--ink,#16315d);font-size:clamp(11px,3vw,14px);white-space:normal;overflow-wrap:anywhere}
      #suitList button[aria-pressed=true]{background:#dfedff;color:#16315d;box-shadow:inset 0 0 0 2px #2063bb}
      #suitList button:disabled{opacity:1;cursor:default}
      #suitList button:disabled svg{filter:saturate(.55)}
      #suitList button>svg{display:block;width:100%;height:clamp(70px,11svh,102px);pointer-events:none}
      #suitList small{font-size:clamp(10px,2.7vw,12px);line-height:1.4}
      #suitList button:last-child:nth-child(7){grid-column:2}
    `
  }[game];
  if(!css)return;
  const style=document.createElement('style');
  style.textContent=css;
  document.head.append(style);
  if(game!=='usa-muse')return;
  const list=document.getElementById('suitList');
  if(!list)return;
  const ns='http://www.w3.org/2000/svg';
  const cells=[-1,1,0,6,4,5,-2];
  function portraits(){
    Array.from(list.children).forEach((button,i)=>{
      const cell=cells[i];
      if(cell==null||button.querySelector('svg'))return;
      const src=document.getElementById(cell===-1?'yaySheet':cell===-2?'museCheerSuit':'localPic');
      if(!src)return;
      const svg=document.createElementNS(ns,'svg'),pic=document.createElementNS(ns,'image');
      const w=cell===-1?2172:cell===-2?206:1254;
      const h=cell===-1?724:cell===-2?212:1254;
      svg.setAttribute('viewBox',cell===-1?'1547 0 471 724':cell===-2?'0 0 206 212':[(cell%3)*418,Math.floor(cell/3)*418,418,418].join(' '));
      svg.setAttribute('aria-hidden','true');
      svg.setAttribute('preserveAspectRatio','xMidYMid meet');
      pic.setAttribute('width',w);pic.setAttribute('height',h);
      pic.setAttribute('href',src.getAttribute('href'));
      svg.append(pic);
      // Clip to the selected cell even in a non-square card.
      const frame=document.createElementNS(ns,'svg');
      frame.setAttribute('viewBox',svg.getAttribute('viewBox'));
      frame.setAttribute('aria-hidden','true');
      const [x,y,width,height]=svg.getAttribute('viewBox').split(' ');
      for(const [k,v] of Object.entries({x,y,width,height,overflow:'hidden'}))svg.setAttribute(k,v);
      frame.append(svg);
      const [name,...hint]=button.textContent.split('　');
      const label=document.createElement('span');label.textContent=name;
      button.replaceChildren(frame,label);
      if(hint.length){const small=document.createElement('small');small.textContent=hint.join('　');button.append(small)}
    });
  }
  new MutationObserver(portraits).observe(list,{childList:true});
  portraits();
})();
