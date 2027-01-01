(() => {
  const app = window.asiaStudy;
  const en = document.documentElement.lang === 'en';
  const t = (ja,us) => en ? us : ja;
  const $ = s => document.querySelector(s);
  const codes = Object.keys(app.data).sort();
  const state = c => app.data[c].name;
  const capital = c => app.data[c].capital;
  const link = en ? './' : './en.html';
  const lang = t('English','日本語');
  const regionNames = [t('全地域','All'), ...app.regionNames];
  const areas = [codes,...app.regions];
  function map() {
    return `<svg viewBox="0 0 1400 1098" aria-label="${t('アジア30の国・地域','30 Asian countries and regions')}"><g>${codes.map(c=>`<path data-us="${c}" d="${app.paths[c]}"><title>${state(c)}</title></path>`).join('')}</g></svg>`;
  }
  const home = document.createElement('div');
  home.id='usaHome';
  const title = t('タイトルへ','Title');
  const learn = t('白地図で腕試し','Blank map');
  const items = {
    buy:t('購入版','Full version'),series:t('他シリーズ','More quizzes'),
    help:t('使い方','How to play'),install:t('インストール方法','Install'),
    tips:t('覚え方のコツ','Study tips'),about:t('この教材について','About')
  };
  if(!app.trial) delete items.buy;
  home.innerHTML=`<main>
    <div class="us-top"><span>${app.trial?t('体験版','Trial'):t('✓ 購入版','✓ Full version')}</span>
    <b>★ ${t('マルチリンガル版','Multilingual Edition')} ★</b><a href="${link}">◎ ${lang}</a></div>
    <h1>${t('アジア','ASIA')}<strong>${t('地図クイズ','MAP QUIZ')}</strong></h1>
    <button class="us-compass" aria-label="${t('方位磁石を回す','Spin compass')}">
      <svg viewBox="0 0 100 114" aria-hidden="true">
        <defs>
          <linearGradient id="usBrass" x2=".68" y2="1">
            <stop stop-color="#fff3b0"/><stop offset=".4" stop-color="#edb44e"/>
            <stop offset=".74" stop-color="#ba792b"/><stop offset="1" stop-color="#f5c764"/>
          </linearGradient>
        </defs>
        <g stroke="#4a3016" stroke-width="3.5">
          <circle cx="50" cy="10" r="8" fill="none"/>
          <rect x="44" y="15" width="12" height="9" rx="4" fill="#d49836"/>
          <circle cx="50" cy="65" r="47" fill="url(#usBrass)"/>
          <circle cx="50" cy="65" r="40" fill="#fff8e6" stroke-width="2.5"/>
        </g>
        <path d="M50 42L54 61 73 65 54 69 50 88 46 69 27 65 46 61Z" fill="#ddcba9"/>
        <g fill="#432b13" font-family="Arial,sans-serif" font-weight="900" font-size="14" text-anchor="middle">
          <text x="50" y="40">N</text><text x="80" y="70">E</text>
          <text x="50" y="101">S</text><text x="20" y="70">W</text>
        </g>
        <g class="us-needle" stroke="#442b14" stroke-width="2.5" stroke-linejoin="round">
          <path d="M50 44L58 65 42 65Z" fill="#d64939"/>
          <path d="M50 86L42 65 58 65Z" fill="#acb4bf"/>
          <circle cx="50" cy="65" r="5" fill="#ffda85"/>
        </g>
      </svg>
    </button>
    <div class="us-sky" aria-hidden="true"><i>✦</i><i>★</i><i>✦</i><i>★</i><i>✦</i></div>
    <div class="us-atlas">${map()}</div>
    <nav>
      <button data-go="start">${t('はじめる','Start')}<small>${t('初回・続きから','New or continue')}</small></button>
      <button data-go="fresh">${t('もう一度最初から','Restart')}<small>${t('記録を残してやり直す','Keep learning records')}</small></button>
      <button class="us-challenge" data-go="blank"><small>${t('シンプル機能','QUICK PLAY')}</small>${learn} ›</button>
      ${Object.entries(items).map(([k,v])=>`<button data-go="${k}">${v} <i>▸</i>${k==='buy'?'<small>'+t('300円','¥300')+'</small>':''}</button>`).join('')}
    </nav>
<svg class="eu-land" aria-hidden="true" viewBox="0 0 480 300" preserveAspectRatio="none" xmlns="http://www.w3.org/2000/svg" xmlns:xlink="http://www.w3.org/1999/xlink">
<style>
#usaHome .eu-land .asia-night{display:none}
html[data-hybrid-night] #usaHome .eu-land .asia-night{display:inline}
html[data-hybrid-night] #usaHome .eu-land .asia-day{display:none}
html[data-hybrid-night] #usaHome .eu-land .asia-gold{filter:brightness(1.36)}
/* Dim the scenery before painting the illuminated windows. */
html[data-hybrid-night] #usaHome .eu-land{filter:none}
html[data-hybrid-night] #usaHome .asia-scene{filter:brightness(.55) saturate(.78) hue-rotate(12deg)}
</style>
<defs>
 <linearGradient id="asiaLamplight" x2="0" y2="1">
  <stop stop-color="#ffad37"/><stop offset=".45" stop-color="#fff8be"/><stop offset="1" stop-color="#ffbd47"/>
 </linearGradient>
 <radialGradient id="asiaHalo">
  <stop stop-color="#ffad2e" stop-opacity=".58"/><stop offset="1" stop-color="#ff9e1e" stop-opacity="0"/>
 </radialGradient>
 <linearGradient id="asiaDusk" x2="0" y2="1"><stop stop-color="#ffc478" stop-opacity="0"/><stop offset=".64" stop-color="#ffbc7d"/><stop offset="1" stop-color="#ffe7a0"/></linearGradient>
 <linearGradient id="asiaGold"><stop stop-color="#b45b23"/><stop offset=".38" stop-color="#ffc24c"/><stop offset=".55" stop-color="#fff196"/><stop offset="1" stop-color="#db8024"/></linearGradient>
 <linearGradient id="asiaWater" x2="0" y2="1"><stop stop-color="#8ecac0"/><stop offset="1" stop-color="#166880"/></linearGradient>
 <path id="asiaFrond" d="M0 0Q14-18 40-3L30-4 34-1 24-4 28 0 19-3 21 0 12-2 14 1 6 0 2 3Z"/>
 <g id="asiaPalm">
  <path d="M-3 0Q13 39 5 96H14Q17 36 0-2Z" fill="#333e35"/>
  <g fill="#10584d">
   <use xlink:href="#asiaFrond" transform="rotate(-40) scale(.80 1)"/>
   <use xlink:href="#asiaFrond" transform="scale(-.87 1) rotate(-34)"/>
   <use xlink:href="#asiaFrond" transform="rotate(10)"/>
   <use xlink:href="#asiaFrond" transform="scale(-1 1) rotate(6)"/>
  </g>
  <g fill="#073f43"><use xlink:href="#asiaFrond" transform="rotate(42) scale(.86 1)"/>
  <use xlink:href="#asiaFrond" transform="scale(-1 1) rotate(39)"/><use xlink:href="#asiaFrond" transform="scale(-.68 1) rotate(75)"/>
  <circle r="4"/></g>
 </g>
 <g id="asiaChedi" class="asia-gold">
  <path fill="url(#asiaGold)" d="M0 0L3 38H5V44H7V48C7 67 14 72 19 75V79H22V83H25V87H28V97H-28V87H-25V83H-22V79H-19V75C-14 72-7 67-7 48V44H-5V38H-3Z"/>
  <path stroke="#ad6224" stroke-width="1.5" d="M-3 31H3M-4 35H4M-5 40H5M-7 46H7M-8 56H8M-19 75H19M-22 80H22M-25 84H25"/>
  <path fill="#ffed98" d="M0 0Q-4 7 0 9Q4 7 0 0M-18 74H18V76H-18Z"/>
 </g>
 <g id="asiaHall">
  <path fill="#ffe8ac" d="M-21 0H21V32H-21Z"/><path fill="#bb5936" d="M-21 0H-17V32H-21ZM17 0H21V32H17ZM-10 0H-7V32H-10ZM7 0H10V32H7Z"/>
  <path fill="#412843" d="M-6 32V13L0 6 6 13V32ZM-16 24V12L-14 8-11 12V24ZM11 24V12L14 8 16 12V24Z"/>
  <path class="lantern" fill="#995033" d="M-4 31V14L0 9 4 14V31ZM-15 22V13L-13.5 11-12 13V22ZM12 22V13L13.5 11 15 13V22Z"/>
  <path fill="#a83426" stroke="#ffbe48" stroke-width="1.8" d="M0-42Q4-27 18-18L21-23Q20-12 10-13L0-19-10-13Q-20-12-21-23L-18-18Q-4-27 0-42Z"/>
  <path fill="#09736a" stroke="#ffcb55" stroke-width="2" d="M0-30Q10-13 23-9L26-15Q26-6 20-3H-20Q-26-6-26-15L-23-9Q-10-13 0-30Z"/>
  <path fill="#9b2923" stroke="#f7a434" stroke-width="2" d="M0-20Q18 3 29-4L26 3Q15 7 0-9Q-15 7-26 3L-29-4Q-18 3 0-20Z"/>
  <path fill="#e49432" d="M-17 4L0-10 17 4Z"/><path fill="#fff2ac" d="M0-7L3-2 0 2-3-2Z"/>
 </g>
</defs>
<g class="asia-scene">
<g class="asia-day"><rect width="480" height="150" fill="url(#asiaDusk)"/>
<circle class="hybrid-sun" cx="432" cy="83" r="28" fill="#fff4b2"/>
<path fill="#fff6cf" opacity=".66" d="M374 80H462L428 83ZM399 92H480L438 95ZM0 67H95L47 70Z"/></g>
<path fill="#93b7ac" d="M0 108Q32 83 65 107T180 96L349 85Q383 120 413 110T459 89L480 86V177H0Z"/>
<path fill="#518f89" d="M0 123Q38 108 94 128L385 146Q417 136 424 115Q435 106 443 122Q460 131 468 104L480 96V176H0Z"/>
<path fill="#206960" d="M0 142Q27 129 90 150L386 154Q407 136 425 147Q432 134 443 142Q463 124 480 138V175H0Z"/>
<path fill="url(#asiaWater)" d="M0 163H480V300H0Z"/>
<path class="asia-day" fill="#ffe6a0" d="M409 164H456L429 167 451 169 414 171 436 173 408 175 458 176 416 178 449 181 412 184 432 181 405 179 428 176 410 174 418 172 401 169 429 168ZM411 190H441L431 193ZM420 205H452L436 207Z"/>
<path class="asia-night" fill="#c3eaff" opacity=".72" d="M408 165H454L425 168 446 170 409 173 436 174 416 177 448 178 424 181 400 180 422 178 409 175 429 173 414 170Z"/>
<use xlink:href="#asiaChedi" transform="translate(8 82) scale(.56 .8)"/>
<use xlink:href="#asiaChedi" transform="translate(35 31) scale(.9 1.05)"/>
<use xlink:href="#asiaHall" transform="translate(34 134) scale(.94 1)"/>
<path fill="#174c46" d="M0 148Q8 138 18 156L23 164H54Q59 149 69 154T103 169L104 174H0Z"/>
<path fill="#d9944b" d="M19 160H51V163H19ZM16 164H54V167H16ZM12 168H57V171H12Z"/>
<path class="lantern" fill="#ffda7b" opacity=".72" d="M8 176H63L27 180 50 182 14 184 40 187 18 188 54 190 23 193 32 197 11 194 39 191 8 189 25 186 5 183 32 181ZM14 202H47L27 205Z"/>
<use xlink:href="#asiaPalm" transform="translate(454 67) scale(.88 .94)"/>
<use xlink:href="#asiaPalm" transform="translate(478 113) scale(.51 .48)"/>
<path fill="#0d514d" d="M480 146Q457 139 451 155Q442 149 439 163L480 168Z"/>
<g transform="translate(438 204)">
 <path fill="#14516a" d="M-31 2H26L-6 6Z"/>
 <path stroke="#41353b" stroke-width="2" d="M-9-6V-19M14-6V-19M15-10L37-1"/>
 <path fill="#ae472a" d="M-15-16L-10-21H12L19-16Z"/>
 <path fill="#302c40" d="M-33-20Q-23-2 25-10L19-2Q-21 7-33-20"/>
 <path fill="none" stroke="#ffbf53" d="M-29-13Q-23-2 24-9"/>
 <path fill="#f05732" d="M-32-18L-26-15-32-8Z"/>
</g>
<path fill="#165e54" d="M0 215Q39 211 89 247L277 275Q399 229 438 241Q466 217 480 225V300H0Z"/>
<use xlink:href="#asiaPalm" transform="translate(10 201) scale(.64 .48)"/>
<path fill="#0b4146" d="M0 238Q27 223 43 252Q60 242 94 265T240 289Q387 255 420 260Q457 230 480 237V300H0Z"/>
<path fill="#102f44" d="M0 260Q41 288 203 297Q422 292 480 254V300H0Z"/>
</g>
<g class="asia-night" transform="translate(34 134) scale(.94 1)">
 <g fill="url(#asiaHalo)">
  <ellipse cy="19" rx="13" ry="16"/>
  <ellipse cx="-13.5" cy="17" rx="7" ry="10"/>
  <ellipse cx="13.5" cy="17" rx="7" ry="10"/>
 </g>
 <g fill="url(#asiaLamplight)">
  <path d="M-4 26V14L0 9 4 14V26Z"/>
  <path d="M-15 22V13L-13.5 11-12 13V22ZM12 22V13L13.5 11 15 13V22Z"/>
 </g>
</g>
</svg></main>`;
  const compass=home.querySelector('.us-compass');
  compass.onclick=()=>{
    const needle=compass.querySelector('.us-needle');
    if(matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    for(const motion of needle.getAnimations()) if(motion.id==="spin") motion.cancel();
    needle.animate([0,380,348,366,357,360].map((angle,i)=>({
      transform:'rotate('+angle+'deg)',offset:[0,.54,.7,.82,.92,1][i],easing:'ease-out'
    })),{duration:1250,id:"spin"});
  };
  const panel=document.createElement('dialog');
  panel.id='usaPanel';
  document.body.append(home,panel);
  window.mountQuizSeries(home.querySelector('[data-go=series]'));
  window.hybridNight?.mount(home);
  const wrap=$('.wrap');
  function show(on){
    if(on) app.home(); else app.resume();
    home.hidden=!on;
    wrap.inert=on;
    if(on) home.querySelector('[data-go=start]').focus({preventScroll:true});
  }
  const studyRow=$('#autoTourBtn').parentElement;
  {
    const btn=document.createElement('button');
    btn.type='button';
    btn.className='mode-btn asia-home';
    btn.textContent=title;
    btn.onclick=()=>show(true);
    studyRow.append(btn);
  }
  $('.map-card').insertAdjacentHTML('beforeend',`<a class="us-switch" href="${link}?play=1">${t('EN','日本語')}</a>`);
  const params=new URLSearchParams(location.search);
  show(!['play','mode','region'].some(k=>params.has(k)));

  // Great hornbill: alternate a few powerful wing beats with gliding.
  function setupHornbill(){
    const fan=`<path fill="#152438" d="M0-9Q43-24 86 5L112 29Q114 36 100 30Q103 38 89 33Q89 40 77 34Q74 42 64 34Q58 41 52 34Q42 38 36 26L10 11Z"/>
      <path fill="#fff7d6" d="M23-3Q55 4 86 5L96 16Q59 16 26 7Z"/>
      <path fill="#edc353" d="M61 4L86 5 96 16 65 14Z"/>
      <path fill="#fff8df" d="M43 26Q87 33 106 22L112 29Q114 36 100 30Q103 38 89 33Q89 40 77 34Q74 42 64 34Q58 41 52 34Z"/>
      <path fill="none" stroke="#43556a" stroke-width="1.6" d="M60 15L65 34M70 16L78 34M80 16L90 33M91 16L101 30"/>`;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const main=home.querySelector('main');
    const wing=`<path fill="#182437" stroke="#101e30" stroke-width="1.4" d="M-16 7Q-35-12-46-33L-67-58Q-69-63-63-60L-45-48L-58-69Q-58-74-52-70L-35-53L-39-74Q-36-80-31-72L-21-54L-20-73Q-16-78-12-70L-6-48L-1-62Q4-64 5-52L14-14Q16 6 5 9Z"/>
      <path fill="#fff8dd" d="M-16 7Q-35-12-46-33L-51-39Q-31-23-19-9L-6 5Z"/>
      <path fill="#ffe7a2" d="M-32-25Q-13-39 8-36L11-25Q-10-29-25-17Z"/>
      <path fill="#32445a" d="M-18-12Q-10-24 9-20L12-11Q-3-17-18-12Z"/>`;
    main.insertAdjacentHTML('beforeend',`
      <svg class="eu-swan" aria-hidden="true" viewBox="-82 -82 182 150" preserveAspectRatio="xMidYMid meet" style="display:none;overflow:visible">
        <g stroke-linejoin="round">
          <g class="hornbill-fan" style="display:none"><g transform="scale(-1 1)">${fan}</g>${fan}</g>
          <g class="hornbill-portrait" style="display:none">
            <g class="hornbill-tail">
              <path fill="#fff9e8" stroke="#243048" stroke-width="1.8" d="M-10 17L-14 79Q-12 89-7 85Q0 91 7 85Q13 89 14 79L10 17Z"/>
              <path fill="#182237" d="M-12 54H12L13 67H-13Z"/>
              <path stroke="#929da7" stroke-width="1.2" d="M-4 35L-5 85M4 35L5 85"/>
            </g>
            <path fill="#182336" d="M-8-36Q-5-21-17-14Q-30-3-16 22Q0 33 16 22Q30-3 17-14Q6-21 9-36Z"/>
            <path fill="#fff3cd" d="M-16 17Q0 21 16 17L12 26H-12Z"/>
            <path class="hornbill-bib" fill="#ffdd88" d="M-11-33Q-10-21-16-16Q0-7 16-16Q10-23 11-33Z"/>
            <g class="hornbill-back">
              <path fill="#0e1828" d="M-13-43Q-14-55 0-56Q15-55 13-41L9-19H-9Z"/>
              <path fill="#ffc446" d="M-11-50Q-32-54-40-34Q-28-43-10-42Z"/><path fill="#334359" stroke="#101d30" stroke-width="2" d="M0-12C-22-32-33-2 0 24C33-2 22-32 0-12Z"/>
              <path fill="#203049" d="M-19-5Q-15 4 0 15Q15 4 19-5Q15 10 0 22Q-15 10-19-5Z"/>
            </g>
          </g>
          <g class="hornbill-feet" fill="none" stroke="#583a26" stroke-width="4" stroke-linecap="round">
            <path d="M-9 10L-10 23L-5 31H3M8 10L6 23L11 31H19M-6 30L-14 32M10 30L5 32"/>
          </g>
          <g class="hornbill-body">
          <g class="hornbill-far">${wing}</g>
          <path fill="#fff8dd" stroke="#142639" stroke-width="1.5" d="M-23-6L-78 3L-74 19L-22 11Z"/>
          <path fill="#172235" d="M-69 1L-55-1L-52 16L-66 18Z"/>
          <path fill="#172438" d="M-48 5Q-15-23 23-15L41-5Q27 18-6 16Q-29 15-48 5Z"/>
          </g><g class="hornbill-head"><path fill="#ffdd88" d="M14-14Q26-32 45-26L51-6Q44 2 31 6L18 11Q25-2 14-14Z"/>
          <path fill="#131b25" d="M28-17Q41-32 56-19L54-5Q44 2 31-1L37-9Z"/>
          <path class="hornbill-bill" fill="#f2ba54" stroke="#793d21" stroke-width="1.4" d="M51-9Q77-12 93 0Q78-3 70-2L51-4Z"/>
          <path fill="#efa328" stroke="#9d501d" stroke-width="1.2" d="M49-21Q84-27 96 4Q78-10 52-8Z"/>
          <path fill="#fff18b" d="M53-19Q76-24 89-8Q72-16 54-11Z"/>
          <path stroke="#6c3922" stroke-width="1.8" fill="none" d="M52-8Q78-13 93 0"/>
          <path fill="#ffbd19" stroke="#7c4925" stroke-width="1.5" d="M36-23Q43-37 54-34Q66-31 77-35L73-27L78-21Q62-25 49-19Z"/>
          <path fill="#172637" d="M69-33L77-35L73-27L78-21L70-22L67-28Z"/>
          <circle cx="44" cy="-13" r="4.4" fill="#ed6b34"/><circle cx="44" cy="-13" r="2.5" fill="#0a1523"/><circle cx="45" cy="-14" r="1.1" fill="white"/>
          </g><g class="hornbill-sidewing"><g class="hornbill-near">${wing}</g>
          <g class="hornbill-folded">
            <path fill="#142036" d="M-53 7Q-24-20 5-13Q24-9 11 6Q-8 21-53 7Z"/>
            <path fill="#fff3c8" d="M-42 0L-32-6Q-26 5-15 12L-29 11Z"/>
            <path fill="#37465a" d="M-22-5Q1-18 10-6Q4 2-10 4Z"/>
          </g></g>
        </g>
      </svg>`);
    const bird=main.querySelector('.eu-swan'),near=bird.querySelector('.hornbill-near'),far=bird.querySelector('.hornbill-far');
    const startButton=main.querySelector('[data-go="start"]');
    const body=bird.querySelector('.hornbill-body'),feet=bird.querySelector('.hornbill-feet');
    const folded=bird.querySelector('.hornbill-folded');
    const spread=bird.querySelector('.hornbill-fan'),head=bird.querySelector('.hornbill-head'),bill=bird.querySelector('.hornbill-bill');
    const portrait=bird.querySelector('.hornbill-portrait'),back=bird.querySelector('.hornbill-back');
    const tail=bird.querySelector('.hornbill-tail'),sideWing=bird.querySelector('.hornbill-sidewing');
    let timer,frame,resting=false;
    function side(transform){
      body.setAttribute('transform',transform);
      sideWing.setAttribute('transform',transform);
    }
    const range=(a,b)=>a+Math.random()*(b-a);
    const allowed=()=>!window.hybridNight?.active&&!home.hidden&&!panel.open&&!document.hidden&&!reduced.matches;
    const smooth=t=>t*t*(3-2*t);
    function schedule(first=true){
      clearTimeout(timer);cancelAnimationFrame(frame);resting=false;bird.style.display='none';
      if(allowed())timer=setTimeout(fly,first?range(20000,40000):range(24000,42000));
    }
    // The toes are at (0,32) in the bird's coordinate system.
    function geometry(){
      const box=main.getBoundingClientRect(),btn=startButton.getBoundingClientRect();
      const unit=bird.getBoundingClientRect().width/182;
      return {w:box.width,h:box.height,unit,x:btn.left-box.left+btn.width*.085,y:btn.top-box.top-32*unit};
    }
    function pose(g,x,y,facing,angle,feetOut,beat){
      bird.style.transform='translate3d('+(x-82*g.unit)+'px,'+(y-82*g.unit)+'px,0)';
      const attitude='scale('+facing+' 1) rotate('+(angle-21*feetOut)+')';
      side(attitude);
      if(!resting)head.setAttribute('transform',attitude);
      feet.setAttribute('transform','translate(0 11) scale(1 '+feetOut+') translate(0 -11)');
      near.style.display=far.style.display=resting?'none':'';
      folded.style.display=resting?'':'none';
      if(!resting){
        near.setAttribute('transform','scale(1 '+(.34+.63*beat)+') skewX('+(5*(1-beat))+')');
        far.setAttribute('transform','translate(1 -3) scale(.85 '+(-.60+1.32*beat)+')');
      }
    }
    function displayPose(t){
      const ramp=(a,b)=>smooth(Math.max(0,Math.min(1,(t-a)/(b-a))));
      const wings=ramp(.55,1.45)-ramp(3.1,4.05);
      const bow=ramp(4.25,5.18)-ramp(5.85,6.65);
      const up=ramp(6.0,6.82)-ramp(8.4,9.25);
      const gape=ramp(6.7,6.98)-ramp(8.07,8.4);
      spread.style.display=wings>0?'':'none';
      spread.setAttribute('transform','translate(0 -4) scale('+wings+' '+(.52+.48*wings)+')');
      folded.style.opacity=1-wings;
      // Turn on the feet. The white tail hangs over the left margin of the button.
      const front=ramp(10.7,11.6)-ramp(17.95,18.85);
      const away=ramp(13.55,14.35)-ramp(16.9,17.75);
      const face=Math.max(front,wings),standingFront=face>.5;
      const width=1-.36*Math.sin(Math.PI*face);
      const turn=1-.32*Math.sin(Math.PI*away);
      const pose='translate(0 '+(5*bow-3*up)+') scale('+width+' 1) rotate('+(-21+19*bow-6*up)+')';
      side(pose);
      body.style.display=sideWing.style.display=standingFront?'none':'';
      portrait.style.display=standingFront?'':'none';
      portrait.setAttribute('transform','scale('+(width*turn)+' 1)');
      tail.setAttribute('transform','rotate('+(2*Math.sin(3*t)+30*(1-face)+9*Math.sin(Math.PI*away))+' 0 18)');
      back.style.display=away>.5?'':'none';
      head.style.display=away>.5?'none':'';
      if(standingFront){
        const look=ramp(12.1,12.8)-ramp(17.15,17.8);
        head.setAttribute('transform','translate(0 -44) scale('+(1-2*look)+' 1) rotate('+(-7-9*Math.sin(t*2))+') translate(-41 13)');
      }else head.setAttribute('transform',pose+' rotate('+(16*bow-68*up+11*wings)+' 19 -5)');
      bill.setAttribute('transform','rotate('+(gape*32)+' 52 -8)');
    }
    function showOff(){
      const start=performance.now();
      function animate(now){
        if(!resting)return;
        if(!allowed())return schedule();
        const t=(now-start)/1000;
        displayPose(t);
        if(t<18.95)frame=requestAnimationFrame(animate);
      }
      frame=requestAnimationFrame(animate);
    }
    function perch(){
      const g=geometry();
      pose(g,g.x,g.y,1,0,1,0);
      displayPose(0);
    }
    const resize=new ResizeObserver(()=>{if(resting)perch()});
    resize.observe(main);resize.observe(startButton);
    function fly(){
      if(!allowed())return schedule();
      displayPose(0);bird.style.display='block';
      const arrive=range(6500,8200),depart=range(4700,6100);
      function flight(inbound){
        const start=performance.now(),duration=inbound?arrive:depart;
        function move(now){
          if(!allowed())return schedule();
          const u=Math.min(1,Math.max(0,(now-start)/duration));
          if(u===1){
            if(!inbound)return schedule(false);
            resting=true;perch();showOff();
            timer=setTimeout(()=>{resting=false;flight(false)},range(30000,60000));
            return;
          }
          const g=geometry(),t=inbound?1-u:u;
          const turn=smooth(Math.min(1,Math.max(0,(t-.13)/.10)));
          const facing=inbound?(turn<.5?1:-1)*(1-.68*Math.sin(Math.PI*turn)):1;
          const x=inbound?g.x+(g.w+105*g.unit-g.x)*t*t-.095*g.w*Math.sin(Math.PI*t):
            g.x+(g.w+105*g.unit-g.x)*t*(1.45-.45*t);
          const y=g.y-g.h*(.235*(1-Math.pow(1-t,3))+.017*Math.sin(3*Math.PI*t));
          const feetOut=1-smooth(Math.min(1,t*8));
          const beat=.5-.5*Math.cos(duration*2*Math.PI*(Math.min(t,.24)/490+Math.max(0,t-.24)/700));
          pose(g,x,y,facing,(-12+5*Math.sin(t*8))*Math.min(1,t*7),feetOut,beat);
          frame=requestAnimationFrame(move);
        }
        frame=requestAnimationFrame(move);
      }
      flight(true);
    }
    const observer=new MutationObserver(schedule);
    observer.observe(home,{attributes:true,attributeFilter:['hidden']});
    observer.observe(panel,{attributes:true,attributeFilter:['open']});
    document.addEventListener('hybrid-theme-change',schedule);
    document.addEventListener('visibilitychange',schedule);
    reduced.addEventListener('change',schedule);
    schedule();
  }
  setupHornbill();
  if(params.has('play')) history.replaceState(null,'',location.pathname+(['zh-TW','zh-CN','es','pt-BR','fr','de','it','id','vi'].includes(params.get('lang'))?'?lang='+params.get('lang'):params.get('lang')==='ko'&&en?'?lang=ko':''));
  const help=t([
    null, // Render the language instructions in the active locale.
    ['地図クイズ','光る国を見て三択で答えます。国旗・首都・シルエットの問題、逆引きもあります。'],
    ['白地図で腕試し','国名または首都名を見て、その国の場所をタップします。小国の丸印もタップできます。地域別、東西順、ABC順、ランダムに対応します。'],
    ['拡大・縮小','虫眼鏡や2本指で地図を拡大し、1本指で移動します。正解後は元の範囲に戻ります。'],
    ['タイムトライアル','ONにすると最初の回答から最後の正解までを計測。全地域を最初から計測した場合は国名・首都別にベストを記録します。'],
    ['音・印刷','本編はスピーカーを押すたびに正解音が①〜④、消音の順に切り替わります。白地図では♪で正解音を選べます。白地図メニューで正解した場所の表示、白地図・解答の印刷、最近のタイムが使えます。']
  ],[
    null, // Render the language instructions in the active locale.
    ['Map quiz','Choose the highlighted country from three options. Flags, capitals, silhouettes and reverse quizzes are available.'],
    ['Blank map','Tap the country named or the country containing the capital. Small-country markers can also be tapped. Choose a region or question order.'],
    ['Zoom','Use the magnifier or pinch with two fingers, then drag with one finger. After a correct answer, the map returns to the original area.'],
    ['Time trial','Timing starts at the first answer and ends at the last correct answer. Complete all countries from the start to record a best time.'],
    ['Sound and printing','Tap the speaker in the quiz to cycle through sounds 1–4 and mute. Use ♪ on the blank map. The menu includes solved labels, printable worksheets, answers and recent times.']
  ]);
  const tips=t([
    ['東アジア','日本から西へ、海を挟んだ国を探しましょう。'],
    ['東南アジア','大陸側と島々に分けて覚えましょう。'],
    ['南アジア・中央アジア','インドの周辺から北へ、内陸の国をたどりましょう。'],
  ],[
    ['East Asia','Start in Japan and look west across the sea.'],
    ['Southeast Asia','Group the mainland and island countries separately.'],
    ['South and Central Asia','Start around India and trace the landlocked countries to the north.'],
  ]);
  if(['zh-CN','zh-TW'].includes(new URLSearchParams(location.search).get('lang'))) help[5][1]='在測驗中點選喇叭即可依序切換 ①～④ 和靜音。空白地圖可用 ♪ 選擇答對音效，並在選單內列印地圖和答案、查看最近的成績。';
  function info(k){
    let html='';
    if(k==='help') {
      const guide=window.blankHelp();
      html=help.map(item=>{
        const [a,b]=item || [guide.title,guide.language];
        return `<h3>${a}</h3><p>${b}</p>`+(a===learn?window.blankPractice.guide(codes.length)+guide.html:'');
      }).join('');
    }
    if(k==='tips') html=tips.map(([a,b])=>`<h3>${a}</h3><p>${b}</p>`).join('');
    if(k==='about') html=t('<p>東アジア・東南アジア・南アジア・中央アジアの30の国と地域を収録。国名、首都、国旗、白地図で練習できます。</p>','<p>Explore 30 countries and regions in East, Southeast, South and Central Asia. Practice names, capitals and flags, or try the blank map.</p>');
    if(k==='install') html=`
      <button class="pt-ib">📱 ${t('ホーム画面に追加','Add to Home Screen')}</button>
      <div class="pt-msg" role="status"></div>
      <p>${t('ホーム画面やパソコンに地図のアイコンを追加すると、次回からそのアイコンでクイズを開けます。','Add the map icon to your home screen or computer to open the quiz directly next time.')}</p>
      <p>${t('LINEなどのアプリから開いた場合は、下のボタンでURLをコピーしてください。iPhoneではSafari、AndroidではChromeを開き、アドレス欄に貼り付けてこのページを開きます。','If you opened the quiz inside another app, copy the link below. Open Safari on iPhone or Chrome on Android, paste the link into the address bar and open the page.')}</p>
      <button class="pt-cb">📋 ${t('このページのURLをコピー','Copy page URL')}</button>
      <div class="pt-feedback" role="status"></div>
      <input class="pt-url" aria-label="${t('このページのURL','Page URL')}" readonly hidden>
      <h3>iPhone (Safari)</h3>
      <ol>
        <li>${t('Safariの「共有」（四角から上矢印が出たマーク）をタップします。見つからないときは「…」を開きます。','Tap Share (the square with an upward arrow) in Safari. If you don’t see it, tap More (…).')}</li>
        <li>${t('メニューを下にスクロールして「ホーム画面に追加」を選びます。','Scroll down and choose “Add to Home Screen”.')}</li>
        <li>${t('「Webアプリとして開く」が表示されたらオンにして、「追加」をタップします。','Turn on “Open as Web App” if shown, then tap “Add”.')}</li>
      </ol>
      <h3>Android (Chrome)</h3>
      <ol>
        <li>${t('Chromeの右上にある「⋮」をタップします。','Tap the ⋮ menu at the top right of Chrome.')}</li>
        <li>${t('「ホーム画面に追加」または「アプリをインストール」を選びます。','Choose “Add to Home screen” or “Install app”.')}</li>
        <li>${t('確認画面で「インストール」または「追加」をタップします。','Tap “Install” or “Add” to confirm.')}</li>
      </ol>
      <h3>${t('パソコン（Chrome・Edge）','Computer (Chrome or Edge)')}</h3>
      <ol>
        <li>${t('ChromeかEdgeでこのページを開き、アドレス欄の右側にあるインストールのアイコンをクリックします。','Open this page in Chrome or Edge and click the install icon on the right of the address bar.')}</li>
        <li>${t('アイコンが見つからない場合は、右上のメニューでChromeなら「キャスト、保存、共有」、Edgeなら「アプリ」を開き、このページをアプリとしてインストールする項目を選びます。','If the icon is missing, open the top-right menu. In Chrome, choose “Cast, save, and share”. In Edge, choose “Apps”. Select the option to install this site as an app.')}</li>
        <li>${t('「インストール」をクリックします。「デスクトップ ショートカットを作成」が表示されたら、チェックを入れて「許可」を押します。','Click “Install”. If offered, check “Create Desktop shortcut” and click “Allow”.')}</li>
      </ol>
      <p>${t('スマホのアイコンを消すときは、アイコンを長押しして削除します。再インストールに備えて、購入コードは大切に保管してください。','To remove the icon on your phone, press and hold it and choose Remove or Delete. Keep your purchase code safe in case you reinstall the quiz.')}</p>`;
    if(k==='buy') html=`<p>${window.blankHelp().purchase(['アジア', 'Asia', '亞洲', '亚洲', '아시아', 'Asia'])}</p>
      <p>${window.blankHelp().language}</p>
    <a href="${app.buy}" target="_blank" rel="noopener">BOOTH ›</a><form><input aria-label="Code" required inputmode="numeric" placeholder="${t('購入コード','Purchase code')}"><button>${t('アンロック','Unlock')}</button></form><p role="status"></p>`;
    panel.className=k==='install'?'us-guide us-install':'us-guide';
    panel.innerHTML=`<header><button data-close>${title}</button><b>${items[k]}</b></header><article>${html}</article>`;
    panel.querySelector('[data-close]').onclick=()=>panel.close();
    if(k==='buy') window.hybridPurchase.prepareLink(panel.querySelector('a'));
    if(k==='buy') panel.querySelector('form').onsubmit=e=>{e.preventDefault();app.unlock(panel.querySelector('input').value,panel.querySelector('[role=status]'))};
    if(k==='install') window.setupPlainInstall(panel);
    panel.showModal();
  }
  home.onclick=e=>{
    const k=e.target.closest('[data-go]')?.dataset.go;
    if(!k)return;
    if(k==='start') show(false);
    else if(k==='fresh'){
      app.fresh();show(false);
    } else if(k==='blank') blank();
    else info(k);
  };
  // Place labels near their state, keeping callouts clear of other capitals.
  function drawLabels(layer,list,name,numbered=false){
    const boxes=[],lines=[],tags=[];
    const points=list.map(c=>app.capitals[c]);
    const ctx=document.createElement('canvas').getContext('2d');
    ctx.font='bold 16px system-ui';
    list.forEach((c,i)=>{
      const [x,y]=points[i],text=name(c,i);
      const w=numbered?27:Math.ceil(ctx.measureText(text).width)+12;
      let u=x,v=y;
      search:for(let r=numbered?0:22;r<1000;r+=12){
        for(let k=0;k<32;k++){
          const angle=k*Math.PI/16;
          u=x+r*Math.cos(angle);v=y+r*Math.sin(angle);
          if(u<w/2+1||u>1399-w/2||v<13||v>1085)continue;
          if(boxes.some(b=>Math.abs(b.u-u)<(b.w+w)/2+2&&Math.abs(b.v-v)<25))continue;
          if(points.some(([a,b],j)=>(!numbered||i!==j)&&Math.abs(u-a)<w/2+5&&Math.abs(v-b)<17))continue;
          break search;
        }
      }
      boxes.push({u,v,w});
      lines.push(`<line x1="${x}" y1="${y}" x2="${u}" y2="${v}" stroke="#163850" stroke-width="1.6"/>`);
      tags.push(`<rect x="${u-w/2}" y="${v-11}" width="${w}" height="22" rx="6" fill="white" stroke="#215472"/><text x="${u}" y="${v+6}" text-anchor="middle" font-weight="bold" font-size="16" fill="#103b60">${text}</text>`);
    });
    layer.insertAdjacentHTML('beforeend',`<g class="us-labels" pointer-events="none" aria-hidden="true">${lines.join('')}${tags.join('')}</g>`);
  }
  function printMap(list,subject,answers){
    const frame=document.createElement('iframe');
    frame.title=t('白地図の印刷','Print map');
    frame.style.cssText='position:fixed;left:-200vw;top:0;width:800px;height:1120px;border:0';
    document.querySelector('#usPrint')?.remove();
    frame.id='usPrint';
    document.body.append(frame);
    const doc=frame.contentDocument;
    const title=(subject?t('首都','Capitals'):t('国名','Countries'))+' · '+(answers?t('解答','Answers'):t('白地図','Worksheet'));
    doc.open();
    doc.write(`<!doctype html><meta charset="utf-8"><title>${title}</title><style>
      @page{size:A4 portrait;margin:10mm}body{margin:0;font:10pt system-ui;color:#143957}
      svg{width:100%;display:block}section{display:grid;grid-template-columns:repeat(3,1fr);gap:0 3mm}
      div{line-height:7mm;border-bottom:1px solid #9badbc}b{display:inline-block;width:7mm}
      </style><h2>${title}　 ${t('名前','Name')} ______________</h2>
      ${map()}<section>${list.map((c,i)=>`<div><b>${i+1}</b>${answers?(subject?capital(c):state(c)):''}</div>`).join('')}</section>`);
    doc.close();
    for(const path of doc.querySelectorAll('path')){
      path.setAttribute('stroke',list.includes(path.dataset.us)?'#294b62':'#ccd6db');
      path.setAttribute('fill','white');
    }
    drawLabels(doc.querySelector('g'),list,(_,i)=>i+1,true);
    frame.contentWindow.focus();
    frame.contentWindow.print();
  }
  function blank(){
    const {state:prefs,save,watch}=window.openBlankRecords('asia',en);
    prefs.best ||= {};
    const options=(name,list)=>`<div class="us-group">${list.map((x,i)=>`<button data-${name}="${i}">${x}</button>`).join('')}</div>`;
    panel.className='us-blank';
    const zoomLabel=t('拡大・縮小','Zoom');
    panel.innerHTML=`<div class="us-board" role="group" aria-label="${learn}">
      ${map()}
      <button class="us-lens" aria-label="${zoomLabel}">＋</button>
      <div class="us-actions">
        <button id="usReset">${t('リセット','Reset')}</button>
        <button data-close>${title}</button>
      </div>
    </div>
    <section><div class="us-q">
      <select aria-label="${t('出題','Question')}"></select>
      <button class="round-results" hidden>${t('結果','Results')}</button>
      <button class="us-zoom" aria-label="${zoomLabel}">＋</button>
      <b id="usCount"></b>
      <button data-close aria-label="${title}">×</button>
    </div>
    <div class="us-history">
      <div class="us-mask"><div id="usLog" role="log" aria-labelledby="usHeading"></div></div>
      <strong id="usHeading"></strong>
    </div>
    <div class="us-clock">
      <button type="button" id="usNight" role="switch" aria-label="${t('ナイトモード','Night mode')}" title="${t('ナイトモード','Night mode')}">
        <svg aria-hidden="true" viewBox="0 0 24 24" width="16" height="16" fill="currentColor"><path d="M20.8 14.2A9.5 9.5 0 0 1 9.8 3.1A9.6 9.6 0 1 0 20.8 14.2Z"/></svg><span></span>
      </button>
      <button id="usTimer" role="switch" aria-label="${t('タイムトライアル','Time trial')}">
        <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><circle cx="12" cy="14" r="8.5"/><path d="M10 2h4m-2 0v3m6 3 2-2m-8 8 3-4"/></svg><span></span>
      </button>
      <button id="usSound" role="switch" aria-label="${t('効果音','Sound')}"></button>
      <button id="usTone" aria-live="polite"></button>
      <b id="usMiss"></b><button id="usMenu">${t('メニュー','Menu')}</button>
      <div class="us-time"><output role="timer"></output><small></small>
        <button id="usBest">${t('ベストをリセット','Reset best')}</button>
      </div>
    </div>
    ${options('subject',t(['国名','首都'],['Countries','Capitals']))}
    ${options('order',t(['西から','東から','ABC順','地域ランダム','ランダム'],['West first','East first','A–Z','By region','Shuffle']))}
    ${options('area',regionNames)}</section>`;
    const get=s=>panel.querySelector(s);
    const svg=get('svg'),layer=get('g'),lens=get('.us-lens'),pick=get('select'),log=get('#usLog');
    const heading=get('#usHeading');
    const practice=window.blankPractice.create(codes.length,prefs,save);
    let weakRound=false,roundCodes=[];
    const roundName=()=>regionNames[area]+(weakRound?' · '+practice.label:'');
    const weakButton=document.createElement('button');
    weakButton.type='button';
    weakButton.dataset.weak='';
    weakButton.textContent=practice.label;
    weakButton.title=practice.rule;
    get('[data-order="4"]').after(weakButton);
    if(document.documentElement.lang==='ja')
      get('[data-order="3"]').innerHTML='地域<wbr>ランダム';
    const measure=document.createElement('canvas').getContext('2d');
    function fitPrompt(){
      if(pick.clientWidth<=30)return;
      const style=getComputedStyle(pick);
      measure.font='800 27px '+style.fontFamily;
      const width=measure.measureText(pick.selectedOptions[0]?.text || '').width;
      pick.style.fontSize=Math.min(27,Math.floor(27*(pick.clientWidth-30)/Math.max(1,width)))+'px';
    }
    const sizing=new ResizeObserver(fitPrompt);
    sizing.observe(pick);
    pick.onchange=fitPrompt;
    let slide;
    function addAnswer(c){
      const chip=document.createElement('b');
      chip.textContent=subject?capital(c):state(c);
      if(subject){
        const place=document.createElement('small');
        place.textContent=state(c);
        chip.append(place);
      }
      const previous=log.firstElementChild;
      const left=previous?.getBoundingClientRect().left;
      slide?.cancel();
      log.prepend(chip);
      if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
        const dx=previous?left-previous.getBoundingClientRect().left:-chip.offsetWidth;
        slide=log.animate([{transform:'translateX('+dx+'px)'},{transform:'translateX(0)'}],
          {duration:420,easing:'cubic-bezier(.2,.75,.3,1)'});
      }
    }
    const paths=Object.fromEntries([...layer.children].map(p=>[p.dataset.us,p]));
    const tiny=['702','096','462'];
    const locators={};for(const c of tiny){if(!paths[c])continue; const [x,y]=app.data[c].centroid;const marker=document.createElementNS('http://www.w3.org/2000/svg','circle');marker.setAttribute('class','eu-locator');marker.setAttribute('data-us',c);marker.setAttribute('cx',x);marker.setAttribute('cy',y);marker.setAttribute('r','11');layer.append(marker);locators[c]=marker;}
    for(const p of Object.values(paths))p.replaceChildren();
    let zoom;
    function update(z){
      zoom=z;
      layer.setAttribute('transform',`translate(${z.tx} ${z.ty}) scale(${z.scale})`);
      lens.textContent=get('.us-zoom').textContent=z.scale>1?'−':'＋';
    }
    const controller=new AbortController();
    const stop=window.bindJapanMapGestures({signal:controller.signal,svg,layer,toggle:lens,read:()=>zoom,update,refresh(){}});
    function fit(scale=1,x=700,y=549){
      stop();
      const offset=(v,w)=>Math.min(0,Math.max(w*(1-scale),w/2-v*scale));
      update({scale,tx:offset(x,1400),ty:offset(y,1098)});
    }
    lens.onclick=get('.us-zoom').onclick=()=>zoom.scale>1?fitRegion():fit(3,app.data[pick.value]?.centroid[0]||700,app.data[pick.value]?.centroid[1]||549);
    let subject=0,order=0,area=0,total,run,start,elapsed,miss,streak;
    function fitRegion(){if(!area)return fit();const boxes=areas[area].map(c=>app.data[c].bbox);const x0=Math.min(...boxes.map(b=>b[0])),y0=Math.min(...boxes.map(b=>b[1])),x1=Math.max(...boxes.map(b=>b[2])),y1=Math.max(...boxes.map(b=>b[3]));fit(Math.max(1,Math.min(4,1400/(x1-x0+100),1098/(y1-y0+100))),(x0+x1)/2,(y0+y1)/2);}
    const melody=window.quizCorrect.create(en?'_en_blank':'_blank');
    if(window.hybridNight) prefs.night=window.hybridNight.active;
    const night=get('#usNight');
    function syncNight(){
      const active=!!prefs.night;
      panel.classList.toggle('us-night',active);
      night.setAttribute('aria-checked',String(active));
      night.querySelector('span').textContent=active?'ON':'OFF';
    }
    night.onclick=()=>{prefs.night=!prefs.night;window.hybridNight?.set(prefs.night);syncNight();save()};
    syncNight();
    prefs.sound ??= app.sound();
    prefs.history ||= [[],[]];
    prefs.labels ||= 0;
    const subjects=t(['国名','首都'],['Countries','Capitals']);
    const labels=[t('非表示','Off'),...subjects];
    const resetBest=t('ベストをリセット','Reset best');
    let partial=false;
    function play(streak){
      const ctx=app.getAudioCtx();
      if(!ctx || melody.play(ctx,app.playTone,streak,streak!==undefined))return;
      const now=ctx.currentTime;
      [523.25,659.25,783.99].forEach((hz,i)=>app.playTone(hz,now+i*.09,i===2 ? .22 : .14,'sine'));
    }
    function syncSound(){
      const btn=get('#usSound'),tone=get('#usTone');
      btn.setAttribute('aria-checked',prefs.sound);
      btn.textContent=prefs.sound?'🔊 ON':'🔇 OFF';
      tone.textContent='♪ '+melody.current();
      tone.title=t('正解音を変更','Change correct sound')+' · '+melody.label(true);
      tone.setAttribute('aria-label',tone.title);
    }
    function changeSound(preview=false){
      save();
      syncSound();
      if(prefs.sound||preview)play();
    }
    get('#usSound').onclick=()=>{prefs.sound=!prefs.sound;changeSound()};
    get('#usTone').onclick=()=>{melody.selectTone(melody.current()%melody.tones.length+1);changeSound(true)};
    syncSound();
    function clock(ms){
      const n=Math.floor(ms/100);
      return Math.floor(n/600)+':'+String(Math.floor(n/10)%60).padStart(2,'0')+'.'+n%10;
    }
    function tick(){
      if(prefs.timed)get('output').textContent=pick.disabled&&!elapsed?'—':clock(start===null?elapsed:performance.now()-start);
    }
    function stats(){
      get('#usCount').textContent=(total-(pick.disabled?0:pick.length))+'/'+total;
      get('#usMiss').textContent=t('ミス ','Misses ')+miss;
      get('#usTimer span').textContent=prefs.timed?'ON':'OFF';
      get('#usTimer').setAttribute('aria-checked',!!prefs.timed);
      get('.us-time').hidden=!prefs.timed;
      get('.us-time small').textContent=partial?t('参考','Practice'):t('ベスト ','Best ')+(prefs.best[run]?clock(prefs.best[run]):'—');
      get('#usBest').hidden=partial||!prefs.best[run];
      tick();
    }
    get('#usTimer').onclick=()=>{
      prefs.timed=!prefs.timed;
      if(!elapsed){
        start=null;
        partial=weakRound||!!area||pick.length<total||miss>0;
      }
      save();stats();
    };
    function clearBest(){
      const time=prefs.best[run];
      if(!time||!confirm(t(`「${subjects[subject]}」のベスト記録（${clock(time)}）を本当に消しますか？`,
        `Delete the best time for ${subjects[subject]} (${clock(time)})?`)))return;
      delete prefs.best[run];save();stats();
    }
    get('#usBest').onclick=clearBest;
    function refreshLabels(){
      layer.querySelector('.us-labels')?.remove();
      if(prefs.labels)drawLabels(layer,codes.filter(c=>paths[c].classList.contains('done')),prefs.labels===1?state:capital);
    }
    get('#usMenu').onclick=()=>{
      const menu=document.createElement('dialog');
      menu.className=prefs.night?'us-sheet us-night':'us-sheet';
      const history=prefs.history[subject];
      menu.innerHTML=`<h2>${t('白地図メニュー','Map menu')}</h2>
        <div class="us-record"><span></span><button class="clear">${resetBest}</button></div>
        <button class="sound"></button>
        <button class="labels"></button>
        <div class="us-print"><button>${t('白地図を印刷','Print worksheet')}</button><button>${t('解答を印刷','Print answers')}</button></div>
        <small>${t('印刷範囲','Print area')} · ${roundName()} / ${subjects[subject]}</small>
        <h3>${t('直近のタイム','Recent times')} · ${subjects[subject]}</h3>
        <div class="times"></div>
        <small>${t('地域別・途中からの計測は参考記録です。','Regional rounds and late starts count as practice.')}</small>
        <button class="done">${t('地図に戻る','Return to map')}</button>`;
      document.body.append(menu);
      const find=s=>menu.querySelector(s);
      function sync(){
        find('.sound').textContent=t('効果音　','Sound · ')+melody.label(prefs.sound);
        find('.sound').setAttribute('aria-pressed',prefs.sound);
        find('.labels').textContent=t('正解した場所の表示　','Solved labels · ')+labels[prefs.labels];
        find('.us-record span').textContent=(area?t('以前の地域ベスト ','Previous regional best '):t('ベスト ','Best '))+(prefs.best[run]?clock(prefs.best[run]):'—');
        find('.clear').closest('.us-record').hidden=weakRound;
        find('.clear').hidden=weakRound||!prefs.best[run];
      }
      sync();
      find('.sound').onclick=()=>{prefs.sound=melody.next(prefs.sound);changeSound();sync()};
      find('.labels').onclick=()=>{prefs.labels=(prefs.labels+1)%3;refreshLabels();save();sync()};
      find('.clear').onclick=()=>{clearBest();sync()};
      menu.querySelectorAll('.us-print button').forEach((btn,i)=>btn.onclick=()=>printMap(weakRound?roundCodes:areas[area],subject,!!i));
      if(!history.length)find('.times').textContent=t('まだ記録はありません','No times yet');
      for(const h of history){
        const row=document.createElement('div');
        row.textContent=[regionNames[h.area]+(h.weakRound?' · '+practice.label:'')+(h.partial?t('（参考）',' (practice)'):''),t('ミス ','Misses ')+h.miss,clock(h.time)].join('　');
        find('.times').append(row);
      }
      find('.done').onclick=()=>menu.close();
      menu.onclose=()=>menu.remove();
      menu.showModal();
    };
    function shuffled(items){
      const list=items.slice();
      for(let i=list.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [list[i],list[j]]=[list[j],list[i]];
      }
      return list;
    }
    const results=get('.round-results');
    get('[data-area]').parentElement.classList.add('area-grid','eu-area-grid');
    function showFeedback(sheet){
      const badge=document.createElement('span');
      badge.className='us-feedback';
      badge.setAttribute('role','status');
      if(streak<2){
        badge.classList.toggle('incorrect',streak===0);
        badge.textContent=streak?t('正解！','Correct!'):t('不正解','Incorrect');
      }else{
        const count=document.createElement('b');
        count.textContent=streak;
        badge.append(count,t('連続正解！','in a row!'));
      }
      if(sheet)sheet.querySelector('h2').after(badge);
      else {
        get('.us-board').append(badge);
        setTimeout(()=>badge.remove(),1250);
      }
    }
    function summary(){
      const accuracy=Math.round(100*total/(total+miss));
      const time=elapsed?clock(elapsed):'';
      const sheet=document.createElement('dialog');
      sheet.className=prefs.night?'us-sheet us-night':'us-sheet';
      sheet.setAttribute('aria-labelledby','usResultTitle');
      const line=(label,value)=>`<div class="us-record"><span>${label}</span><strong>${value}</strong></div>`;
      sheet.innerHTML=`<h2 id="usResultTitle">${t(total+'問クリア！',total+' completed!')}</h2>
        <p>${roundName()} · ${subjects[subject]}</p>
        ${time?line(partial?t('参考タイム','Practice time'):t('タイム','Time'),time):''}
        ${line(t('ミス','Mistakes'),miss)}
        ${line(t('正答率','Accuracy'),accuracy+'%')}
        <button class="done" autofocus>${t('地図を見る','View map')}</button>
        <button class="again">${t('もう一度','Play again')}</button>`;
      const view=sheet.querySelector('.done');
      if(window.blankShareLink)view.before(window.blankShareLink({
        game:'asia-hybrid',area:roundName(),subject:subjects[subject],total,misses:miss,accuracy,time,practice:partial
      }));
      view.onclick=()=>sheet.close();
      sheet.querySelector('.again').onclick=()=>{
        sheet.close();
        reset(weakRound ? roundCodes : null);
      };
      sheet.onclose=()=>sheet.remove();
      showFeedback(sheet);
      if(window.showBlankResults){
        window.showBlankResults(panel,sheet,':scope > .us-board, :scope > section > :not(.area-grid)');
      }else{
        document.body.append(sheet);
        sheet.showModal();
      }
    }
    results.onclick=summary;
    function reset(subset=null){
      get('.us-board .us-feedback')?.remove();
      results.hidden=true;
      fitRegion(); start=null;elapsed=miss=streak=0;
      weakRound=!!subset;
      partial=weakRound||area!==0;
      layer.querySelector('.us-labels')?.remove();
      run=subject+'-'+area;
      let list=areas[area].slice();
      if(order<2){
        // Put the Pacific insets before the contiguous states on the westward edge.
        const west=app.west.filter(c=>list.includes(c));
        list=order===0?west:west.reverse();
      }
      if(order===2) list.sort((a,b)=>app.data[a].name.localeCompare(app.data[b].name));
      if(order===3) list=shuffled(area?[areas[area]]:app.regions).flatMap(shuffled);
      if(order===4) list=shuffled(list);
      // Keep this round stable when the learner's accuracy changes.
      roundCodes=subset ? list.filter(c=>subset.includes(c)) : list;
      list=roundCodes;
      total=list.length;
      pick.replaceChildren(...list.map(c=>new Option(subject?capital(c):state(c),c)));
      pick.hidden=false;
      pick.disabled=false;
      fitPrompt();
      slide?.cancel();
      log.replaceChildren();
      heading.textContent=subject?t('正解した首都','Correct capitals'):t('正解した国','Correct countries');
      for(const p of Object.values(paths))p.removeAttribute('class');
      layer.querySelectorAll('.us-pin').forEach(c=>c.remove());Object.values(locators).forEach(m=>m.classList.remove('done'));
      for(const c of codes){paths[c].classList.toggle('out-area',!areas[area].includes(c));locators[c]?.classList.toggle('out-area',!areas[area].includes(c));}
      for(const [name,index] of Object.entries({subject,order:weakRound?-1:order,area}))
        panel.querySelectorAll('[data-'+name+']').forEach(b=>b.setAttribute('aria-pressed',+b.dataset[name]===index));
      weakButton.setAttribute('aria-pressed',String(weakRound));
      stats();
    }
    for(const b of panel.querySelectorAll('.us-group button'))b.onclick=()=>{
      const d=b.dataset;
      if('weak' in d){
        const subset=practice.questions(subject,areas[area]);
        if(!subset.length) return practice.showEmpty();
        return reset(subset);
      }
      if('area' in d)area=+d.area;
      if('subject' in d && subject===+d.subject)return;
      if('subject' in d)subject=+d.subject;
      if('order' in d)order=+d.order;
      reset();
    };
    get('#usReset').onclick=()=>reset();
    window.addBlankReset?.(get('#usReset'),()=>{
      practice.clearRecords();
      reset();
    });
    panel.querySelectorAll('[data-close]').forEach(button=>button.onclick=()=>panel.close());
    svg.onclick=e=>{
      let c=e.target.dataset.us;
      if(pick.disabled||!pick.length)return;
      const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const pos=pt.matrixTransform(layer.getScreenCTM().inverse());let dist=13*13;for(const k of tiny){if(!areas[area].includes(k)||paths[k]?.classList.contains('done'))continue;const [x,y]=app.data[k].centroid,d=(x-pos.x)**2+(y-pos.y)**2;if(d<dist){dist=d;c=k;}}
      if(!c||!areas[area].includes(c)||paths[c].classList.contains('done'))return;
      const now=performance.now();
      if(prefs.timed&&start===null)start=now;
      get('.us-board .us-feedback')?.remove();
      practice.record(subject,pick.value,c===pick.value);
      if(c!==pick.value){
        miss++;streak=0;showFeedback();if(prefs.sound)window.playQuizMiss(app.getAudioCtx());stats();
        paths[c].animate([{fill:'#eb6850'},{fill:getComputedStyle(paths[c]).fill}],350);return;
      }
      streak++;
      if(prefs.sound)play(streak);
      paths[c].classList.add('done');locators[c]?.classList.add('done');
      const [x,y]=app.capitals[c];
      layer.insertAdjacentHTML('beforeend',`<circle class="us-pin" cx="${x}" cy="${y}" r="6"/>`);
      melody.ripple(layer,[x,y]);
      refreshLabels();
      addAnswer(c);
      pick.remove(pick.selectedIndex);
      if(pick.length){pick.selectedIndex=0;fitPrompt();showFeedback()}
      else{
        if(start!==null){
          elapsed=Math.max(1,now-start);start=null;
          if(!partial)prefs.best[run]=Math.min(prefs.best[run]||Infinity,elapsed);
          prefs.history[subject].unshift({area,weakRound,partial,miss,time:elapsed});
          prefs.history[subject].splice(5);
          save();
        }
        pick.disabled=true;
        pick.hidden=true;
        results.hidden=false;
        summary();
      }
      if(zoom.scale>1)fitRegion();
      stats();
    };
    reset();
    const interval=setInterval(tick,100);
    // A previous dialog's close event can arrive after this one opens.
    function closeRound(){
      if(panel.open && panel.contains(pick)) return;
      panel.removeEventListener('close',closeRound);
      sizing.disconnect();
      clearInterval(interval);
      controller.abort();
      stop();
      if(panel.contains(pick)) panel.replaceChildren();
    }
    watch(()=>{
      if(panel.open && panel.contains(pick)) {
        panel.close();
        closeRound();
        blank();
      }
    },controller.signal);
    panel.addEventListener('close',closeRound);
    panel.showModal();
  }
})();

/* Language links use the same routes as the quiz, including the installed app. */
(()=>{
 const dir=location.pathname.split('/')[1].replace(/-en$/,'');
 if(!['japan','usa','europe-hybrid','asia-hybrid','asia','europe'].includes(dir))return;
 const en=document.documentElement.lang.startsWith('en');
 const tw=!en&&new URLSearchParams(location.search).get('lang')==='zh-TW';
 const single=dir==='asia'||dir==='europe';
 const next=tw?'ja':en||single?'zh-TW':'en';
 const name={ja:'日本語',en:'English','zh-TW':'繁體中文'}[next];
 if(single){
   const a=document.createElement('a');
   a.id='plainLocale';
   a.style.cssText='color:inherit;font:700 13px system-ui;text-decoration:underline;white-space:nowrap;display:inline-block;padding:3px 0';
   document.querySelector('.header .title')?.append(a);
 }
 for(const a of document.querySelectorAll('.us-top a,.pt-lang,.us-switch,#mapLangSwitch,#plainLocale')){
   const map=a.matches('.us-switch,#mapLangSwitch');
   const dest=new URL('/'+dir+'/'+(next==='en'?'en.html':''),location.href);
   if(next==='zh-TW')dest.searchParams.set('lang','zh-TW');
   if(map)dest.searchParams.set('play','1');
   a.href=dest.href;
   a.lang=a.hreflang=next;
   a.title=name;
   a.setAttribute('aria-label',name);
   a.textContent=map?{ja:'日',en:'EN','zh-TW':'繁中'}[next]:(a.matches('.us-top a')?'◎ ':'🌐 ')+name;
 }
 const badge=document.querySelector('.us-top b');
 if(badge)badge.textContent='★ JA / EN / 繁中 ★';
 if(!tw)return;
 const install=document.createElement('script');install.src='../common/plain-tw-install.js?v=1';install.async=false;document.head.append(install);
 const script=document.createElement('script');
 script.async=false;
 script.src='../common/plain-tw.js?v=6';
 document.head.append(script);
})();