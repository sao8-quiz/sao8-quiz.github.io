(() => {
  const app = window.euStudy;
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
    return `<svg viewBox="0 0 1003 980" aria-label="${t('ヨーロッパ49か国','49 European countries')}"><g>${codes.map(c=>`<path data-us="${c}" d="${app.paths[c]}"><title>${state(c)}</title></path>`).join('')}</g></svg>`;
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
    <h1>${t('ヨーロッパ','EUROPE')}<strong>${t('地図クイズ','MAP QUIZ')}</strong></h1>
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
    <svg class="eu-land" aria-hidden="true" viewBox="0 0 480 300" preserveAspectRatio="none">
      <defs>
        <linearGradient id="euRiver" x1="0" y1="0" x2="0" y2="1">
          <stop stop-color="#b5d2d6"/><stop offset="1" stop-color="#6696ac"/>
        </linearGradient>
      </defs>
      <style>
        #usaHome main > nav{width:60%;left:20%;grid-template-columns:repeat(2,minmax(0,1fr))}
        #usaHome main > nav button:is([data-go=fresh],.us-challenge){font-size:min(3.2cqw,20px);padding-inline:.1em}
        #usaHome main > nav button:not(:first-child,[data-go=fresh],.us-challenge){font-size:min(3.02cqw,20px)}
        #usaHome main > nav button[data-go=fresh] small{font-size:min(2.42cqw,14px)}
        html[data-hybrid-night] #usaHome .eu-land{filter:none}
        html[data-hybrid-night] .eu-land .eu-valley{filter:brightness(.55) saturate(.78) hue-rotate(12deg)}
        .eu-land .abbey-lights{display:none}
        html[data-hybrid-night] .eu-land .abbey-lights{display:inline}
      </style>
      <g class="eu-valley">
      <circle class="hybrid-sun" cx="431" cy="77" r="34" fill="#e9bd72" opacity=".75"/>
      <!-- Soft distant hills, then the river valley. -->
      <path d="M0 121Q50 92 104 106T209 128Q268 104 321 111T480 93V300H0Z" fill="#c6d9cc"/>
      <path d="M0 145Q86 114 151 142T278 141Q367 113 480 133V300H0Z" fill="#9fbbb7"/>
      <path d="M0 173Q80 146 175 169T480 150V300H0Z" fill="#7eaaa5"/>
      <path d="M480 174Q387 168 337 195T285 236Q348 253 480 231V300H262Q210 273 239 246T333 201Q376 182 480 183Z" fill="url(#euRiver)"/>
      <!-- The first 96 units remain visible beside the menu. -->
      <g transform="scale(1.4 1)">
      <defs>
        <linearGradient id="euSlate" x2=".15" y2="1">
          <stop stop-color="#38728a"/><stop offset="1" stop-color="#163952"/>
        </linearGradient>
        <linearGradient id="euLimestone" x2=".2" y2="1">
          <stop stop-color="#ffebbc"/><stop offset="1" stop-color="#e3ac73"/>
        </linearGradient>
        <path id="euLancet" d="M-3 0V-9Q-3-12 0-14Q3-12 3-9V0Z"/>
        <path id="euArc" d="M-3.8 0V-13a3.8 4.8 0 0 1 7.6 0V0Z"/>
        <g id="euCypress">
          <path fill="#184e4b" d="M0 0Q-9 2 0-37Q9 2 0 0"/>
          <path fill="#0b373d" d="M0 0V-37Q9 2 0 0"/>
        </g>
        <g id="euPanes">
          <use href="#euLancet" transform="translate(39 79) scale(1.2 1.48)"/>
          <use href="#euLancet" x="39" y="101"/>
          <use href="#euLancet" transform="translate(24 98) scale(.77 .7)"/>
          <use href="#euLancet" x="11" y="122"/>
          <use href="#euLancet" x="19" y="122"/>
          <use href="#euLancet" x="34" y="135"/>
          <use href="#euLancet" x="44" y="135"/>
          <use href="#euLancet" x="54" y="135"/>
          <use href="#euArc" x="34" y="169"/>
          <use href="#euArc" x="46" y="170"/>
          <use href="#euArc" x="58" y="172"/>
        </g>
        <path id="euTracery" stroke-width=".83" fill="none" d="M39 59V79M35 69H43M39 88V101M24 89V98M11 109V122M19 109V122M34 122V135M44 122V135M54 122V135M30 158H38M42 159H50M54 161H62"/>
      </defs>
      <g transform="translate(0 5)">
        <!-- Pinnacles, choir and faceted bell tower -->
        <path fill="#c99464" d="M46 124V87H59V126"/>
        <path fill="#ffe4ac" d="M46 110V79H50V110M54 110V83H58V110"/>
        <path fill="#183d55" d="M45 80L48 62L51 80ZM53 84L56 70L59 84Z"/>
        <path fill="#906849" d="M9 109V89L19 75L28 89V109"/>
        <path fill="url(#euLimestone)" d="M19 86H41V112H19Z"/>
        <path fill="url(#euSlate)" d="M7 90L18 74H37L42 87H18L15 90Z"/>
        <path fill="#112f49" d="M7 90L18 74L19 87L14 90Z"/>
        <path fill="#25465b" d="M47 92V84Q48 81 49 84V92ZM55 95V88Q56 85 57 88V95Z"/>
        <path fill="#ad7954" d="M29 110V53L34 45V110"/>
        <path fill="url(#euLimestone)" d="M33 52H45V112H33Z"/>
        <path fill="#ffe7ac" d="M32 54H46V57H32ZM32 80H46V83H32Z"/>
        <path fill="#b57a50" d="M32 57H46V58H32ZM32 83H46V84H32Z"/>
        <path fill="#113047" d="M27 57L38 8L46 56L40 51L34 55L31 52Z"/>
        <path fill="#34647a" d="M38 8L40 51L34 55Z"/>
        <path fill="#7195a1" d="M38 8L34 55L32 51Z"/>
        <path stroke="#80562e" stroke-width="1" d="M38 2V12M35.7 5H40.3"/>
        <circle cx="38" cy="10" r="1.35" fill="#dfa445"/>
        <!-- Two sunlit terraces of the abbey -->
        <path fill="#c18b60" d="M0 128V104L7 95L13 103V132Z"/>
        <path fill="url(#euLimestone)" d="M6 103H30V132H6Z"/>
        <path fill="url(#euSlate)" d="M-2 105L7 93H17L27 105Z"/>
        <path fill="#173547" d="M-2 105L7 93L11 105Z"/>
        <path fill="#bc8353" d="M6 105H30V107H6Z"/>
        <path fill="#9d6a51" d="M23 139V116L28 105L32 115V140Z"/>
        <path fill="url(#euLimestone)" d="M28 115H66V143H28Z"/>
        <path fill="url(#euSlate)" d="M22 117L28 102H54L67 117Z"/>
        <path fill="#122f45" d="M22 117L28 102L30 117Z"/>
        <path fill="#b5764d" d="M28 117H66V119H28Z"/>
        <path fill="#fff1cd" d="M28 136H65V138H28Z"/>
        <path fill="#f8d7a0" d="M28 119H30V139H28ZM59 119H61V140H59Z"/>
        <!-- Stepped rampart above the river -->
        <path fill="#a67e62" d="M2 155L17 139H58L99 188H0Z"/>
        <path fill="#dfb181" d="M18 179L25 144H62L84 187Z"/>
        <path fill="#ffe2af" d="M25 144L63 145L64 148L24 147Z"/>
        <path fill="#a28068" d="M15 166L25 144L22 175Z"/>
        <use href="#euPanes" fill="#183e50" stroke="#bd8e61" stroke-width=".7"/>
        <use href="#euTracery" stroke="#e6c38f"/>
        <path fill="#739044" d="M0 148V125Q5 120 10 125Q16 122 19 130Q25 128 29 137Q33 134 39 138L69 140L77 150L30 144Z"/>
        <use href="#euCypress" transform="translate(4 140) scale(.85 1.27)"/>
        <use href="#euCypress" transform="translate(17 149) scale(.73 .86)"/>
        <path fill="#376d4b" d="M0 171V132Q6 124 11 132Q18 130 20 138Q27 136 29 145Q19 147 20 157Z"/>
        <path fill="#164f47" d="M0 185V145Q8 139 12 148Q21 145 23 154Q29 155 29 173L84 188Z"/>
      </g>
      <path fill="#719457" d="M0 187Q19 168 47 177L96 187L196 194Q154 218 81 217T0 228Z"/>
      <path fill="#386d56" d="M0 179Q7 151 19 166Q27 162 34 178L104 197L0 222Z"/>
      <use href="#euCypress" transform="translate(18 198) scale(1.1 1.25)"/>
      <use href="#euCypress" transform="translate(8 200) scale(.9 .9)"/>
      <path fill="#d7813f" d="M0 209V181Q6 173 12 180Q21 175 25 187Q33 183 37 194Z"/>
      <path fill="#236158" d="M0 232V197Q10 188 18 195Q28 185 38 194Q47 192 51 200L135 221Z"/>
      </g>
      <path fill="#507f78" d="M443 211L453 158L463 211ZM461 224L473 143L484 224Z"/>
      <path d="M0 226Q67 206 137 233T273 263Q364 238 480 251V300H0Z" fill="#4c7d83"/>
      <path d="M0 260Q78 240 148 269T292 283Q389 260 480 274V300H0Z" fill="#315e70"/>
      <path d="M0 285Q67 274 141 290T310 294Q423 281 480 290V300H0Z" fill="#183e60"/>
      </g>
      <g class="abbey-lights" pointer-events="none">
        <defs>
          <radialGradient id="abbeyHalo">
            <stop stop-color="#ffce63" stop-opacity=".88"/>
            <stop offset="1" stop-color="#ffac39" stop-opacity="0"/>
          </radialGradient>
          <linearGradient id="abbeyGlass" x2="0" y2="1">
            <stop stop-color="#fffad0"/><stop offset="1" stop-color="#ffa338"/>
          </linearGradient>
        </defs>
        <g transform="scale(1.4 1) translate(0 5)">
          <g fill="url(#abbeyHalo)" opacity=".72">
            <ellipse cx="39" cy="70" rx="12" ry="20"/>
            <ellipse cx="32" cy="96" rx="18" ry="14"/>
            <ellipse cx="16" cy="116" rx="15" ry="14"/>
            <ellipse cx="44" cy="129" rx="22" ry="14"/>
            <ellipse cx="46" cy="161" rx="26" ry="15"/>
          </g>
          <use href="#euPanes" fill="url(#abbeyGlass)" stroke="#ffc15a" stroke-width=".6"/>
          <use href="#euTracery" stroke="#96542d"/>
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
  {
    const btn=document.createElement('button');
    btn.type='button';
    btn.id='plainTitleBack';
    btn.textContent=title;
    btn.onclick=()=>show(true);
    $('#autoTourBtn').parentElement.append(btn);
  }
  $('.map-card').insertAdjacentHTML('beforeend',`<a class="us-switch" href="${link}?play=1">${t('EN','日本語')}</a>`);
  const params=new URLSearchParams(location.search);
  show(!['play','mode','region'].some(k=>params.has(k)));

  // A white swan glides across the title map, with a few slow wing beats.
  function setupSwan(){
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const main=home.querySelector('main');
    const wing=`
      <path fill="#fffefa" stroke="#77919f" stroke-width="1.35" d="M-4 4C-12-9-29-23-40-39L-59-66Q-61-71-56-68L-39-50L-47-72Q-44-77-39-68L-25-47L-30-72Q-26-75-22-65L-12-42L-10-61Q-5-64-2-52L5-28Q13-9 9 5Z"/>
      <path fill="#cbdde4" d="M-4 5Q-10-14-26-32L-39-50L-26-42L-13-31L-20-49L-9-31L0-31Q8-14 6 2Z"/>
      <path fill="none" stroke="#92acb7" stroke-width="1" stroke-linecap="round" d="M-13-18Q-29-31-39-50M-8-20L-25-47M-3-20L-12-42"/>
    `;
    main.insertAdjacentHTML('beforeend',`
      <svg class="eu-swan" aria-hidden="true" viewBox="-82 -82 182 150" preserveAspectRatio="xMidYMid meet" style="display:none">
        <g stroke-linejoin="round">
          <g class="swan-far">${wing}</g>
          <path fill="#f9faf7" stroke="#78939f" stroke-width="1.4" d="M-48-4L-67-12L-58-1L-68 5L-45 7Q-27 16 5 12Q20 10 29 1Q40-3 56-5L73-7Q80-8 80-14Q73-23 64-16L58-12Q39-13 23-10Q11-17-15-14Q-38-13-48-4Z"/>
          <path fill="#d5e4e9" d="M-50 3Q-26 12 6 10Q18 8 29 1L55-5Q34 0 24-1Q16 1 8 4Q-17 6-36 0Z"/>
          <path fill="#24343d" d="M76-15L80-14L82-9L77-7L72-9Z"/>
          <path fill="#f3a247" stroke="#78513c" stroke-width="1" d="M80-14L95-10L82-8Z"/>
          <circle cx="73" cy="-14.3" r="1.7" fill="#172b37"/>
          <path fill="none" stroke="#647d89" stroke-width="2" stroke-linecap="round" d="M-41 4L-54 9L-63 7M-38 5L-52 12L-60 11"/>
          <g class="swan-near">${wing}</g>
        </g>
      </svg>`);
    const bird=main.querySelector('.eu-swan'),near=bird.querySelector('.swan-near'),far=bird.querySelector('.swan-far');
    let timer,frame;
    const range=(a,b)=>a+Math.random()*(b-a);
    const allowed=()=>!window.hybridNight?.active&&!home.hidden&&!panel.open&&!document.hidden&&!reduced.matches;
    function schedule(first=true){
      clearTimeout(timer);cancelAnimationFrame(frame);bird.style.display='none';
      if(allowed())timer=setTimeout(fly,first?range(20000,40000):range(24000,42000));
    }
    function fly(){
      if(!allowed())return schedule();
      bird.style.display='block';
      const start=performance.now(),duration=range(8500,11000),reverse=Math.random()<.5,altitude=range(.30,.38);
      function move(now){
        if(!allowed())return schedule();
        const u=Math.max(0,(now-start)/duration);
        if(u>=1)return schedule(false);
        const w=main.clientWidth,h=main.clientHeight,bw=bird.clientWidth;
        const x=(reverse?1-u:u)*(w+2*bw)-bw;
        const y=h*(altitude+.035*Math.sin(u*2*Math.PI)-.025*u);
        const beat=(.5+.5*Math.cos(u*2*Math.PI*7))*(.7+.3*Math.cos(u*2*Math.PI));
        const lift=.30+.65*beat;
        bird.style.transform=`translate3d(${x}px,${y}px,0) scaleX(${reverse?-1:1}) rotate(${-4+5*Math.sin(u*2*Math.PI)}deg)`;
        near.setAttribute('transform',`scale(1 ${lift}) skewX(${6*(1-lift)})`);
        far.setAttribute('transform',`translate(1 -3) scale(.85 ${-.55-.35*beat})`);
        frame=requestAnimationFrame(move);
      }
      frame=requestAnimationFrame(move);
    }
    const observer=new MutationObserver(schedule);
    observer.observe(home,{attributes:true,attributeFilter:['hidden']});
    observer.observe(panel,{attributes:true,attributeFilter:['open']});
    document.addEventListener('hybrid-theme-change',schedule);
    document.addEventListener('visibilitychange',schedule);
    reduced.addEventListener('change',schedule);
    schedule();
  }
  setupSwan();
  if(params.has('play')) history.replaceState(null,'',location.pathname+(['zh-TW','zh-CN','es'].includes(params.get('lang'))?'?lang='+params.get('lang'):params.get('lang')==='ko'&&en?'?lang=ko':''));
  const help=t([
    null, // Render the language instructions in the active locale.
    ['地図クイズ','光る国を見て三択で答えます。国旗・首都・シルエットの問題、逆引きもあります。'],
    ['白地図で腕試し','国名または首都名を見て、その国の場所をタップします。小国の丸印もタップできます。地域別、東西順、ABC順、ランダムに対応します。'],
    ['拡大・縮小','虫眼鏡や2本指で地図を拡大し、1本指で移動します。正解後は元の範囲に戻ります。'],
    ['タイムトライアル','ONにすると最初の回答から最後の正解までを計測。全地域を最初から計測した場合は国名・首都別にベストを記録します。'],
    ['音・印刷','本編のスピーカーで正解音①〜④と消音を順に切り替えます。白地図では♪で正解音を選べます。白地図メニューで正解した場所の表示、白地図・解答の印刷、最近のタイムが使えます。']
  ],[
    null, // Render the language instructions in the active locale.
    ['Map quiz','Choose the highlighted country from three options. Flags, capitals, silhouettes and reverse quizzes are available.'],
    ['Blank map','Tap the country named or the country containing the capital. Small-country markers can also be tapped. Choose a region or question order.'],
    ['Zoom','Use the magnifier or pinch with two fingers, then drag with one finger. After a correct answer, the map returns to the original area.'],
    ['Time trial','Timing starts at the first answer and ends at the last correct answer. Complete all countries from the start to record a best time.'],
    ['Sound and printing','Tap the speaker to cycle through four sounds and mute. On the blank map, use ♪ to select a sound. The menu includes solved labels, printable worksheets, answers and recent times.']
  ]);
  const tips=t([
    ['北欧・バルト','北欧とバルト地域をまとめて覚えましょう。'],
    ['西欧・南欧','大きな国から周辺の小国へ、位置を関連づけて覚えましょう。'],
    ['東欧・バルカン・コーカサス','地域単位で練習してから全地域に挑戦しましょう。']
  ],[
    ['Nordic and Baltic','Learn these neighboring regions together.'],
    ['Western and Southern','Start with larger countries and connect nearby small countries.'],
    ['Eastern, Balkans and Caucasus','Practice one region at a time, then try the full map.']
  ]);
  if(['zh-CN','zh-TW'].includes(new URLSearchParams(location.search).get('lang'))) help[5][1]='點選喇叭即可依序切換四種答對音效和靜音。空白地圖可用 ♪ 選擇音效，並在選單內列印地圖和答案、查看最近的成績。';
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
    if(k==='about') html=t('<p>既存のヨーロッパ地図クイズの49か国・地域を収録。国名、国旗、首都、白地図の練習を組み合わせられます。地域区分と収録範囲は従来版に準拠します。</p>','<p>Based on the 49 countries and regions in the original Europe Map Quiz. Learn country names, flags, capitals and locations. The areas follow the original edition.</p>');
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
    if(k==='buy') html=`<p>${t('ヨーロッパのマルチリンガル版専用コード（6桁）を入力すると、日本語・英語・繁体字中国語で遊べます。日本語と繁体字中国語は学習記録を共有し、英語の記録は別に保存されます。','One 6-digit Europe Multilingual Edition code unlocks English, Japanese and Traditional Chinese. Japanese and Traditional Chinese share progress. English progress is saved separately.')}</p>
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
      if(confirm(document.documentElement.lang==='zh-CN'?'要保留学习记录并重新开始当前模式吗？':document.documentElement.lang==='zh-TW'?'要保留學習紀錄並重新開始目前的模式嗎？':t('学習記録を残して現在のモードをやり直しますか？','Restart this mode and keep learning records?'))){app.fresh();show(false)}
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
          if(u<w/2+1||u>1002-w/2||v<13||v>967)continue;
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
    const {state:prefs,save,watch}=window.openBlankRecords('europe',en);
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
    const tiny=['470','442','196','492','674','438','020','336'];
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
    function fit(scale=1,x=501.5,y=490){
      stop();
      const offset=(v,w)=>Math.min(0,Math.max(w*(1-scale),w/2-v*scale));
      update({scale,tx:offset(x,1003),ty:offset(y,980)});
    }
    lens.onclick=get('.us-zoom').onclick=()=>zoom.scale>1?fitRegion():fit(3,app.data[pick.value]?.centroid[0]||501.5,app.data[pick.value]?.centroid[1]||490);
    let subject=0,order=0,area=0,total,run,start,elapsed,miss,streak;
    function fitRegion(){if(!area)return fit();const boxes=areas[area].map(c=>app.data[c].bbox);const x0=Math.min(...boxes.map(b=>b[0])),y0=Math.min(...boxes.map(b=>b[1])),x1=Math.max(...boxes.map(b=>b[2])),y1=Math.max(...boxes.map(b=>b[3]));fit(Math.max(1,Math.min(4,1003/(x1-x0+100),980/(y1-y0+100))),(x0+x1)/2,(y0+y1)/2);}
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
        game:'europe-hybrid',area:roundName(),subject:subjects[subject],total,misses:miss,accuracy,time,practice:partial
      }));
      view.onclick=()=>sheet.close();
      sheet.querySelector('.again').onclick=()=>{sheet.close();reset()};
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
 if(!['japan','usa','europe-hybrid','asia','europe'].includes(dir))return;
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
 script.src='../common/plain-tw.js?v=5';
 document.head.append(script);
})();