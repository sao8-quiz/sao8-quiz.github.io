(() => {
  const app = window.usStudy;
  const en = document.documentElement.lang === 'en';
  const t = (ja,us) => en ? us : ja;
  const $ = s => document.querySelector(s);
  const codes = Object.keys(app.data).sort();
  const state = c => app.data[c].nameJa + t('州','');
  const capital = c => app.data[c].capital;
  const link = en ? '../usa/' : './en.html';
  const lang = t('English','日本語');
  const regionNames = t(['全米','北東部','中西部','南部','西部'],['All','Northeast','Midwest','South','West']);
  const areas = [codes,...app.regions];
  function map() {
    return `<svg viewBox="0 0 960 600" aria-label="${t('アメリカ合衆国50州','50 US states')}"><g>${codes.map(c=>
      `<path data-us="${c}" d="${$('#st-'+c).getAttribute('d')}"><title>${state(c)}</title></path>`).join('')}</g></svg>`;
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
    <h1>${t('全米50州','50 U.S. STATES')}<strong>${t('地図クイズ','MAP QUIZ')}</strong></h1>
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
    <svg class="us-land" aria-hidden="true" viewBox="0 0 480 165" preserveAspectRatio="none">
      <circle class="hybrid-sun" cx="425" cy="74" r="40" fill="#ffbf54"/>
      <path fill="#eda469" d="M0 56L28 69 71 42 175 103 318 95 380 63 426 92 480 55V165H0"/>
      <path fill="#ce6241" d="M0 25H32L36 57 42 60 49 85 124 110 378 116 406 99 414 68 421 65 423 39H432L434 62 441 64 443 77 480 88V165H0"/>
      <path fill="#993d32" d="M0 77L32 93 94 119 303 140 380 118 453 100 459 59 480 58V165H0"/>
      <path fill="#224b60" d="M0 94Q64 104 102 127L263 144 390 137 480 104V165H0"/>
      <path fill="#132f49" d="M0 120Q87 128 168 148T480 122V165H0"/>
      <path fill="none" stroke="#132f49" stroke-width="8" stroke-linecap="round" d="M36 142V56M36 101Q17 101 17 87V75M36 87Q53 87 53 76V66M454 149V96M454 124Q441 124 441 111"/>
      <path fill="#f8cf88" d="M182 165L267 134 228 165M263 165L274 134 328 165"/>
    </svg>
    <svg class="us-land us-headlights" aria-hidden="true" focusable="false" viewBox="0 0 480 165" preserveAspectRatio="none">
      <style>
        #usaHome .us-headlights{display:none;filter:none;pointer-events:none}
        html[data-hybrid-night] #usaHome .us-headlights{display:block}
        /* The lane runs between the two ochre shoulders toward the lower left. */
        @keyframes usApproach{
          0%{transform:translate(268px,137px) scale(.18);opacity:0}
          12%{opacity:1}
          70%{transform:translate(251px,158px) scale(.88);opacity:1}
          82%,100%{transform:translate(238px,174px) scale(1.42);opacity:0}
        }
        @media(prefers-reduced-motion:no-preference){
          .us-headlights .us-car{animation:usApproach 10s cubic-bezier(.48,.1,.76,.52) -5s infinite}
        }
      </style>
      <defs>
        <radialGradient id="usLamp">
          <stop stop-color="white"/><stop offset=".2" stop-color="#fff8d2"/>
          <stop offset=".4" stop-color="#ffe6a0" stop-opacity=".65"/>
          <stop offset="1" stop-color="#ffbf63" stop-opacity="0"/>
        </radialGradient>
        <linearGradient id="usBeam" x2="0" y2="1">
          <stop stop-color="#fff2bb" stop-opacity=".9"/><stop offset="1" stop-color="#ffda8a" stop-opacity="0"/>
        </linearGradient>
      </defs>
      <g class="us-car" transform="translate(256 152) scale(.7)">
        <path fill="url(#usBeam)" d="M-9 0H-5L-8 22H-37ZM5 0H9L10 22H-17Z" fill-rule="nonzero"/>
        <path fill="#080f1c" d="M-10 2V-2L-7-3L-3-7H7L10-3V2Z"/>
        <path fill="#40576e" d="M-5-3L-2-6H6L8-3Z"/>
        <g fill="url(#usLamp)"><circle cx="-7" r="9"/><circle cx="7" r="9"/></g>
        <path stroke="#fffdf2" stroke-width="2.4" stroke-linecap="round" d="M-8 0H-6M6 0H8"/>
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
    if(on) app.home();
    home.hidden=!on;
    wrap.inert=on;
    if(on) home.querySelector('[data-go=start]').focus({preventScroll:true});
  }
  for(const parent of [$('#autoTourBtn').parentElement,$('.map-stage')]){
    const btn=document.createElement('button');
    btn.type='button';
    if(parent.matches('.mode-row')) btn.id='plainTitleBack';
    else btn.className='us-return';
    btn.textContent=title;
    btn.onclick=()=>show(true);
    parent.append(btn);
  }
  $('.map-card').insertAdjacentHTML('beforeend',`<a class="us-switch" href="${link}?play=1">${t('EN','日本語')}</a>`);
  const params=new URLSearchParams(location.search);
  show(!['play','mode','region'].some(k=>params.has(k)));
  // A single bald eagle seen from above, with independently banking wings.
  function setupEagle(){
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    const wing=`
      <path fill="#33231f" d="M18 0Q22 -16 19 -37Q19 -55 12 -67L8 -86Q4 -86 5 -69L-2 -91Q-6 -92 -4 -71L-14 -91Q-18 -90 -12 -70L-26 -87Q-30 -85 -19 -66L-36 -79Q-39 -76 -25 -60L-40 -69Q-42 -64 -27 -53L-36 -55Q-35 -51 -26 -46Q-31 -42 -25 -39Q-29 -35 -24 -32Q-28 -28 -23 -25Q-27 -20 -21 -18Q-25 -14 -19 -11L-15 0Z"/>
      <path fill="#65412b" d="M15 -1Q25 -44 7 -69L7 -57L0 -68L0 -56L-10 -65L-7 -53L-18 -59L-12 -49L-21 -52L-13 -43L-23 -43L-15 -37L-22 -36L-14 -30L-21 -29L-13 -23L-20 -22L-11 -16L-16 -14L-5 -3Z"/>
      <path fill="#96643d" d="M15 0Q24 -39 10 -60Q15 -40 3 -31L-6 -28L2 -25L-9 -20L0 -18L-9 -12L3 -6Z"/>
      <path fill="#c18c54" d="M15 -7Q23 -39 11 -57Q18 -34 10 -23Z"/>`;
    home.querySelector('main').insertAdjacentHTML('beforeend',`
      <svg aria-hidden="true" class="us-flight" style="display:none">
        <g stroke-linejoin="round">
          <path fill="#fff9e8" stroke="#503c32" stroke-width="1.4" d="M-20 0L-53 -16L-55 -7L-52 -6L-56 -5V5L-52 6L-55 7L-53 16Z"/>
          <g class="far-wing">${wing}</g>
          <g class="near-wing">${wing}</g>
          <path fill="#39261e" d="M-34 -7Q-8 -17 22 -10L31 0L22 10Q-8 17 -34 7L-31 0Z"/>
          <path fill="#815338" d="M-25 0Q-8 -12 20 -8L13 6Q-4 11 -25 0"/>
          <path fill="#fffdf3" stroke="#493224" stroke-width="1.4" d="M13 -10Q33 -19 42 -5V5Q33 19 13 10L17 6L9 4L14 0L9 -4L17 -6Z"/>
          <path fill="#ffb527" stroke="#7d4213" stroke-width="1.5" d="M37 -5Q55 -4 51 6L47 3L37 5Z"/>
          <path fill="#231911" d="M29 -8L37 -6Q31 -2 29 -8M29 8L37 6Q31 2 29 8"/>
        </g>
        <g class="perched" stroke-linejoin="round">
          <path fill="#fff8e4" stroke="#432924" d="M-11 -25L-26 2L-20 5L-18 3L-18 6L-12 7L-2 -19Z"/>
          <g fill="none" stroke="#e7991f" stroke-width="3" stroke-linecap="round">
            <path d="M-5 -12L-3 -2Q-6 -3 -6 0M3 -10L2 -2Q6 -4 6 0M1 -2L0 0"/>
          </g>
          <path fill="#44291f" d="M-11 -27Q-10 -42 5 -39Q18 -34 11 -16L6 -7L1 -9L-4 -7L-11 -12Z"/>
          <path fill="#815235" d="M4 -34Q17 -32 9 -18L7 -22L4 -16L1 -20Z"/>
          <path fill="#302122" d="M-18 -4Q-18 -43 -2 -36Q8 -32 -2 -15L-7 -10L-7 -14L-13 -6L-12 -10Z"/>
          <path fill="#76482c" d="M-14 -16Q-13 -40 -2 -35Q5 -32 -3 -22L-4 -26L-9 -18L-8 -24Z"/>
          <path fill="#b17b46" d="M-11 -24Q-9 -37 -2 -34L-7 -30L-5 -30Z"/>
          <g class="eagle-head">
            <path fill="#fffcf1" stroke="#4e3325" d="M-11 -31Q-7 -38 -7 -44Q-5 -55 10 -51Q17 -49 15 -39L12 -37L11 -30L7 -33L5 -28L1 -33L-4 -30L-4 -34Z"/>
            <path fill="#ffbc29" stroke="#9c501c" d="M13 -44Q24 -43 21 -36L18 -39L11 -39Z"/>
            <circle cx="9" cy="-44" r="2.25" fill="#2a1a15"/>
            <path stroke="#422716" stroke-width="1.5" d="M5 -47L13 -45"/>
          </g>
          <g class="brake-wing">${wing}</g>
        </g>
      </svg>`);
    const sky=home.querySelector('.us-flight');
    const bird=sky.firstElementChild;
    const far=sky.querySelector('.far-wing'),near=sky.querySelector('.near-wing');
    const range=(a,b)=>a+Math.random()*(b-a);
    let timer,frame;
    function schedule(){
      clearTimeout(timer);
      cancelAnimationFrame(frame);
      sky.style.display='none';
      if(!window.hybridNight?.active&&!home.hidden&&!panel.open&&!document.hidden&&!reduced.matches)
        timer=setTimeout(fly,range(20000,40000));
    }
    // Use the same 480-unit width as the desert illustration, even in tall windows.
    const main=home.querySelector('main');
    const perched=sky.querySelector('.perched'),head=sky.querySelector('.eagle-head');
    const brake=sky.querySelector('.brake-wing');
    let height;
    function resize(){
      if(!main.clientWidth)return;
      height=480*main.clientHeight/main.clientWidth;
      sky.setAttribute('viewBox',`0 0 480 ${height}`);
    }
    new ResizeObserver(resize).observe(main);
    const clamp=v=>Math.max(0,Math.min(1,v));
    const smooth=v=>clamp(v)**2*(3-2*clamp(v));
    const curve=(a,b,c,d,u)=>a*(1-u)**3+3*b*u*(1-u)**2+3*c*u*u*(1-u)+d*u**3;
    function fly(){
      if(window.hybridNight?.active||home.hidden||panel.open||document.hidden||reduced.matches) return;
      resize();
      const start=performance.now(),pace=range(.94,1.08);
      const radius=range(130,159),center=range(229,256),rest=range(4,7);
      const turn=2*Math.PI;
      sky.style.display='block';
      function route(t){
        const y=height*.345,ry=Math.min(89,height*.079),left=center-radius;
        // Approach and leave the ellipse on its downward tangent.
        if(t<4){
          return [curve(540,410,left,left,t/4),curve(y-ry*.5,y-ry*1.36,y-ry,y,t/4)];
        }
        if(t<12){
          const a=(t-4)*turn/8;
          return [center-radius*Math.cos(a),y+ry*Math.sin(a)];
        }
        const u=clamp((t-12)/5);
        return [curve(left,left,28,36,u),curve(y,y+ry*1.3,landing-height*.045,landing,u)];
      }
      // The left cactus stem ends at (36,56) with a four-unit round cap.
      let landing;
      function glide(now){
        const t=Math.max(0,(now-start)*.001*pace);
        const launch=t-17-rest;
        if(launch>=1.9){
          sky.style.display='none';
          timer=setTimeout(fly,range(40000,85000));
          return;
        }
        landing=height*(.77+.23*52/165);
        const [x,y]=route(t);
        const settle=smooth((t-16.15)/.68);
        bird.style.opacity=1-settle;
        if(settle<1){
          const [nx,ny]=route(t+.01);
          const heading=Math.atan2(ny-y,nx-x)*180/Math.PI;
          const bank=.55*smooth((t-3)/1.6)*smooth((13-t)/1.6);
          const flap=(at,beats)=>Math.sin((t-at)*turn/.86)*smooth((t-at)/.3)*smooth((at+beats*.86-t)/.3);
          const stroke=flap(.4,3)+flap(11.7,2)+flap(14.1,3);
          const size=.43+.06*Math.sin((t-4)*turn/8)-.085*smooth((t-12)/2)+.1*settle;
          bird.setAttribute('transform',`translate(${x} ${y-21*settle}) rotate(${heading-85*settle}) scale(${size})`);
          // Foreshorten the inside wing and sweep the primaries back on the upstroke.
          for(const [side,w] of [[1,far],[-1,near]]){
            const angle=.32+side*bank+stroke*1.06;
            w.setAttribute('transform',`scale(1 ${side*Math.cos(angle)}) skewX(${12*Math.max(0,stroke)})`);
          }
        }
        perched.style.opacity=settle;
        if(settle>0){
          const lift=Math.max(0,launch);
          const bounce=1-.13*Math.sin(Math.PI*clamp((t-17)/.42))-.1*Math.sin(Math.PI*clamp((launch+.28)/.28));
          const turnHead=smooth((launch+1.3)/.18);
          const look=7*Math.sin((t-17)*2.3)+10*Math.sin(Math.PI*turnHead);
          head.setAttribute('transform',`translate(3 -37) scale(${turnHead<.5?1:-1} 1) rotate(${look}) translate(-3 37)`);
          perched.setAttribute('transform',`translate(${x-53*lift*lift} ${y-56*lift-39*lift*lift}) rotate(${-50*smooth(lift/.55)}) scale(1 ${bounce})`);
          const spread=1-smooth((t-16.99)/.52)+smooth((launch+.22)/.38);
          const sweep=launch<-.3 ? -52+29*Math.cos((t-16.15)*turn/.78) : 38+72*Math.sin(launch*turn/.84);
          brake.setAttribute('transform',`translate(-4 -29) rotate(${sweep}) scale(${spread*.69} ${spread*.76})`);
        }
        frame=requestAnimationFrame(glide);
      }
      frame=requestAnimationFrame(glide);
    }
    const observer=new MutationObserver(schedule);
    observer.observe(home,{attributes:true,attributeFilter:['hidden']});
    observer.observe(panel,{attributes:true,attributeFilter:['open']});
    document.addEventListener('hybrid-theme-change',schedule);
    document.addEventListener('visibilitychange',schedule);
    reduced.addEventListener('change',schedule);
    schedule();
  }
  setupEagle();
  if(params.has('play')) history.replaceState(null,'',location.pathname+(['zh-TW','zh-CN','es','pt-BR','fr','de','it','id','vi'].includes(params.get('lang'))?'?lang='+params.get('lang'):params.get('lang')==='ko'&&en?'?lang=ko':''));
  const help=t([
    null, // Render the language instructions in the active locale.
    ['地図から州を当てよう','赤く光る州を見て、下の3枚から名前を選びます。正解すると緑色に変わります。州をタップして名前を確認してみましょう。'],
    ['逆引きと拡大','逆引きでは、表示された州名を地図でタップ。小さな州は2本指で広げ、1本指で移動できます。虫眼鏡は北東部を拡大します。'],
    ['白地図で腕試し','州名ならその州、州都ならその都市がある州をタップ。正解すると州都の位置にオレンジの点がつきます。全米の「西から」はアラスカ州、ハワイ州、ワシントン州の順に始まり、「東から」はメイン州から逆にたどります。「地域ランダム」は地域の順番と各地域内の出題順を混ぜます。地域や出題順を選ぶと最初から始まります。'],
    ['タイムトライアル','計測をONにすると最初に地図で答えた瞬間から最後の正解までを計測します。全米を最初から計測すると、州名と州都別にベストを記録します。地域別や途中からの計測は参考記録です。'],
    ['白地図の音とメニュー','スピーカーで効果音をオン・オフ、♪で正解音を選べます。本編とは別に保存されます。メニューでは正解した州や州都の表示、白地図と解答の印刷、直近5回のタイムを確認できます。'],
    ['復習と音','📊で習得状況を確認。スピーカーを押すと正解音を変更できます。購入版には州都の三択、苦手州の復習などがあります。']
  ],[
    null, // Render the language instructions in the active locale.
    ['Read the map','Choose the highlighted state from three options. Correct states turn green. Tap a state to check its name.'],
    ['Find a state','In reverse mode, tap the named state. Pinch to zoom and drag to pan. The magnifier enlarges the Northeast.'],
    ['Blank map','Tap the named state or the state containing the capital. An orange dot marks the capital after a correct answer. For all 50 states, “West first” starts with Alaska, Hawaii and Washington. “East first” reverses the order, starting with Maine. “By region” shuffles the regions and the states within each region. Changing the region or order restarts the round.'],
    ['Time trial','Timing starts with your first map answer and ends with the last correct answer. Full rounds keep separate best times for states and capitals. Regional rounds and late starts count as practice.'],
    ['Blank map controls','Use the speaker to mute or enable effects and ♪ to change the correct sound. These settings are separate from the main quiz. Open Menu to show solved labels, print worksheets and answers, or see your last five times.'],
    ['Review','Check progress with 📊. Tap the speaker to change the sound. The full version includes capital questions and review of missed states.']
  ]);
  const tips=t([
    ['西海岸を北からたどる','ワシントン、オレゴン、カリフォルニアの順です。ワシントン州は北西の端。首都ワシントンD.C.は東部にあります。','WA OR CA'],
    ['四つの州が出会う場所','左上がユタ、右上がコロラド、左下がアリゾナ、右下がニューメキシコ。4州の境が一点で接するフォー・コーナーズです。','UT CO AZ NM'],
    ['有名な都市と州都を区別しよう','ニューヨーク州の州都はオールバニ、カリフォルニア州はサクラメント、テキサス州はオースティンです。','NY CA TX'],
    ['五大湖を目印に','ミシガン州は二つの半島に分かれています。ミシガン湖をはさんで西側にあるのがウィスコンシン州です。','MI WI']
  ],[
    ['Follow the Pacific coast','From north to south, find Washington, Oregon and California. Washington State is in the Northwest. Washington, D.C. is in the East.','WA OR CA'],
    ['Four Corners','Utah is northwest, Colorado northeast, Arizona southwest and New Mexico southeast. Their borders meet at one point.','UT CO AZ NM'],
    ['Big city or capital?','Remember Albany for New York, Sacramento for California and Austin for Texas.','NY CA TX'],
    ['Use the Great Lakes','Michigan has two peninsulas. Look across Lake Michigan to the west to find Wisconsin.','MI WI']
  ]);
  // Label endpoints in the map viewBox. Leave the highlighted states visible.
  const tipLabels={
    WA:[243,51],OR:[217,142],CA:[189,241],
    UT:[165,182],CO:[460,239],AZ:[232,483],NM:[441,407],
    NY:[727,65],TX:[586,513],WI:[494,125],MI:[721,257]
  };
  function info(k){
    let html='';
    if(k==='help') {
      const guide=window.blankHelp();
      html=help.map(item=>{
        const [a,b]=item || [guide.title,guide.language];
        return `<h3>${a}</h3><p>${b}</p>`+(a===learn?window.blankPractice.guide(codes.length)+guide.html:'');
      }).join('');
    }
    if(k==='tips') html=tips.map(([a,b,list])=>`<h3>${a}</h3><div class="tip-map" data-list="${list}"></div><p>${b}</p>`).join('');
    if(k==='about') html=t('<p>天気予報に出てくるフロリダ、映画の舞台になったニューヨーク。名前を知っている州を地図で探すところから始めてみましょう。</p><p>まず三択で形と名前を結びつけ、次に白地図で位置を思い出します。州都の問題では、都市と州の関係も確かめられます。</p><p>アラスカとハワイは左下に移して表示しています。位置や縮尺は実際とは異なります。地域区分は米国国勢調査局の4地域です。</p>','<p>Start with a state you know from a film, a trip or the news. Find its outline, then try locating it from memory on the blank map.</p><p>The capital challenge connects cities to states. Alaska and Hawaii appear as insets. Their position and scale differ from reality. The four regions follow the US Census Bureau.</p>');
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
    if(k==='buy') html=`<p>${window.blankHelp().purchase(['アメリカ50州', 'US', '美國50州', '美国50州', '미국 50개 주', 'Estados Unidos'])}</p>
      <p>${window.blankHelp().language}</p>
    <a href="${app.buy}" target="_blank" rel="noopener">BOOTH ›</a><form><input aria-label="Code" required inputmode="numeric" placeholder="${t('購入コード','Purchase code')}"><button>${t('アンロック','Unlock')}</button></form><p role="status"></p>`;
    panel.className=k==='install'?'us-guide us-install':'us-guide';
    panel.innerHTML=`<header><button data-close>${title}</button><b>${items[k]}</b></header><article>${html}</article>`;
    panel.querySelector('[data-close]').onclick=()=>panel.close();
    if(k==='buy') window.hybridPurchase.prepareLink(panel.querySelector('a'));
    if(k==='buy') panel.querySelector('form').onsubmit=e=>{e.preventDefault();app.unlock(panel.querySelector('input').value,panel.querySelector('[role=status]'))};
    if(k==='install') window.setupPlainInstall(panel);
    for(const box of panel.querySelectorAll('.tip-map')){
      box.innerHTML=map();
      for(const c of box.dataset.list.split(' ')){
        const path=box.querySelector('[data-us='+c+']');
        const {cx,cy}=app.data[c];
        const [x,y]=tipLabels[c];
        const side=c==="AZ"||x<cx?-1:1;
        const svg=box.querySelector('svg');
        svg.insertAdjacentHTML('beforeend',`<g class="tip-label">
          <line x1="${cx}" y1="${cy}" x2="${x}" y2="${y}"/>
          <circle cx="${cx}" cy="${cy}" r="8"/>
          <text x="${x+side*10}" y="${y}" text-anchor="${side>0?'start':'end'}" dy=".35em">${state(c)}</text>
        </g>`);
        const label=svg.lastElementChild;
        const b=document.createElement('button');
        b.textContent=state(c);
        function show(active){
          path.classList.toggle('spot',active);
          label.style.display=active?'':'none';
          b.setAttribute('aria-pressed',String(active));
        }
        show(true);
        b.onclick=()=>show(!path.classList.contains('spot'));
        box.append(b);
      }
    }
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
          if(u<w/2+1||u>959-w/2||v<13||v>587)continue;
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
    const title=(subject?t('州都','Capitals'):t('州名','States'))+' · '+(answers?t('解答','Answers'):t('白地図','Worksheet'));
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
    const {state:prefs,save,watch}=window.openBlankRecords('usa',en);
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
    ${options('subject',t(['州名','州都'],['States','Capitals']))}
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
    for(const p of Object.values(paths))p.replaceChildren();
    let zoom;
    function update(z){
      zoom=z;
      layer.setAttribute('transform',`translate(${z.tx} ${z.ty}) scale(${z.scale})`);
      lens.textContent=get('.us-zoom').textContent=z.scale>1?'−':'＋';
    }
    const controller=new AbortController();
    const stop=window.bindJapanMapGestures({signal:controller.signal,svg,layer,toggle:lens,read:()=>zoom,update,refresh(){}});
    function fit(scale=1,x=480,y=300){
      stop();
      const offset=(v,w)=>Math.min(0,Math.max(w*(1-scale),w/2-v*scale));
      update({scale,tx:offset(x,960),ty:offset(y,600)});
    }
    lens.onclick=get('.us-zoom').onclick=()=>zoom.scale>1?fit():fit(2.6,790,180);
    let subject=0,order=0,area=0,total,run,start,elapsed,miss,streak;
    const melody=window.quizCorrect.create('_blank');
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
    const subjects=t(['州名','州都'],['States','Capitals']);
    const labels=[t('非表示','Off'),...subjects];
    const resetBest=t('ベストをリセット','Reset best');
    let partial=false;
    function play(streak){
      const ctx=app.getAudioCtx();
      if(!ctx || melody.play(ctx,app.playTone,streak,true))return;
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
    get('[data-area]').parentElement.classList.add('area-grid');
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
        game:'usa',area:roundName(),subject:subjects[subject],total,misses:miss,accuracy,time,practice:partial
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
      fit(); start=null;elapsed=miss=streak=0;
      weakRound=!!subset;
      partial=weakRound||area!==0;
      layer.querySelector('.us-labels')?.remove();
      run=subject+'-'+area;
      let list=areas[area].slice();
      if(order<2){
        // Put the Pacific insets before the contiguous states on the westward edge.
        const mainland=app.west.flat().filter(c=>c!=='AK'&&c!=='HI');
        const west=['AK','HI',...mainland].filter(c=>list.includes(c));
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
      heading.textContent=subject?t('正解した州都','Correct capitals'):t('正解した州','Correct states');
      for(const p of Object.values(paths))p.removeAttribute('class');
      layer.querySelectorAll('circle').forEach(c=>c.remove());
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
      const c=e.target.dataset.us;
      if(!c||pick.disabled||!pick.length||paths[c].classList.contains('done'))return;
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
      paths[c].classList.add('done');
      const [x,y]=app.capitals[c];
      layer.insertAdjacentHTML('beforeend',`<circle cx="${x}" cy="${y}" r="6"/>`);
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
      if(zoom.scale>1)fit();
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
 const locale=new URLSearchParams(location.search).get('lang');
 const tw=!en&&locale==='zh-TW';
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
 if(badge && locale && locale!=='ja' && locale!=='en')badge.textContent='★ JA / EN / 繁中 ★';
 if(!tw)return;
 const install=document.createElement('script');install.src='../common/plain-tw-install.js?v=1';install.async=false;document.head.append(install);
 const script=document.createElement('script');
 script.async=false;
 script.src='../common/plain-tw.js?v=natural1';
 document.head.append(script);
})();