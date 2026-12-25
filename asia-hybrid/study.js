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
    <b>★ ${t('日英ハイブリッド','JA / EN')} ★</b><a href="${link}">◎ ${lang}</a></div>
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
<svg class="eu-land" aria-hidden="true" viewBox="0 0 480 300" preserveAspectRatio="none">
<defs>
 <linearGradient id="mist" x2="0" y2="1"><stop stop-color="#8cc1be"/><stop offset="1" stop-color="#e4efdd"/></linearGradient>
 <g id="eave"><path fill="#bd5332" d="M-13 0H13V25H-13Z"/><path fill="#803c32" d="M0 0H13V25H0Z"/>
 <path class="lantern" fill="#ffe0a3" d="M-10 4h4v11h-4zM-2 4h4v11h-4zM6 4h4v11H6z"/>
 <path fill="#163f50" d="M0-18Q-10-4-30-8L-23 0Q0 5 23 0L30-8Q10-4 0-18"/><path d="M-30-8Q0 4 30-8" fill="none" stroke="#e6aa52" stroke-width="2"/></g>
 <path id="pine" fill="#125254" d="M-2 0v-12l-16 2 12-11-9 2 12-13-8 2L0-53 11-30 4-32 15-19 7-21 18-10 2-12V0Z"/>
</defs>
<circle class="hybrid-sun" cx="433" cy="81" r="34" fill="#ffbb52"/>
<path fill="url(#mist)" d="M0 92L22 72 60 103 157 67 297 140 380 85 412 102 475 48 480 57V300H0Z"/>
<path fill="#629d99" d="M0 147Q90 108 211 166T422 118Q457 77 480 107V300H0Z"/>
<path d="M0 198Q93 128 223 193T480 138V300H0" fill="#327779"/>
<g transform="translate(37 101)"><path stroke="#995531" stroke-width="2" d="M0-40V0"/><circle cy="-32" r="3" fill="#d69f3b"/>
<use href="#eave" transform="scale(.74)"/><use href="#eave" transform="translate(0 18) scale(.82)"/><use href="#eave" transform="translate(0 38) scale(.9)"/><use href="#eave" y="60"/><use href="#eave" transform="translate(0 84) scale(1.12)"/></g>
<path d="M0 216Q55 184 129 221T330 235L480 180V300H0" fill="#29645e"/>
<use href="#pine" transform="translate(9 219) scale(.8 1.24)"/><use href="#pine" x="465" y="207"/><use href="#pine" transform="translate(443 211) scale(.75)"/>
<path fill="#153f54" d="M0 238Q99 208 221 263T480 221V300H0Z"/><path fill="#142e48" d="M0 262Q207 315 480 257V300H0Z"/>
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
  window.hybridNight?.mount(home);
  const wrap=$('.wrap');
  function show(on){
    if(on) app.home(); else app.resume();
    home.hidden=!on;
    wrap.inert=on;
    if(on) home.querySelector('[data-go=start]').focus({preventScroll:true});
  }
  for(const parent of [$('.title'),$('.map-stage')]){
    const btn=document.createElement('button');
    btn.className='us-return';
    btn.textContent=title;
    btn.onclick=()=>show(true);
    parent.append(btn);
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
  if(params.has('play')) history.replaceState(null,'',location.pathname+(params.get('lang')==='zh-TW'?'?lang=zh-TW':''));
  const help=t([
    ['言語の切り替え','タイトル右上で日本語・English・繁體中文を選べます。日本語と繁體中文は学習記録と白地図のベストを共有し、英語は別に保存します。'],
    ['地図クイズ','光る国を見て三択で答えます。国旗・首都・シルエットの問題、逆引きもあります。'],
    ['白地図で腕試し','国名または首都名を見て、その国の場所をタップします。小国の丸印もタップできます。地域別、東西順、ABC順、ランダムに対応します。'],
    ['拡大・縮小','虫眼鏡や2本指で地図を拡大し、1本指で移動します。正解後は元の範囲に戻ります。'],
    ['タイムトライアル','ONにすると最初の回答から最後の正解までを計測。全地域を最初から計測した場合は国名・首都別にベストを記録します。'],
    ['音・印刷','スピーカーで効果音、♪で正解音を切替。白地図メニューで正解した場所の表示、白地図・解答の印刷、最近のタイムが使えます。']
  ],[
    ['Choose a language','Select Japanese, English or Traditional Chinese at the top right. Japanese and Traditional Chinese share progress and best times. English saves them separately.'],
    ['Map quiz','Choose the highlighted country from three options. Flags, capitals, silhouettes and reverse quizzes are available.'],
    ['Blank map','Tap the country named or the country containing the capital. Small-country markers can also be tapped. Choose a region or question order.'],
    ['Zoom','Use the magnifier or pinch with two fingers, then drag with one finger. After a correct answer, the map returns to the original area.'],
    ['Time trial','Timing starts at the first answer and ends at the last correct answer. Complete all countries from the start to record a best time.'],
    ['Sound and printing','Use the speaker and ♪ buttons. The menu includes solved labels, printable worksheets, answers and recent times.']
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
  function info(k){
    let html='';
    if(k==='help') html=help.map(([a,b])=>`<h3>${a}</h3><p>${b}</p>`).join('');
    if(k==='tips') html=tips.map(([a,b])=>`<h3>${a}</h3><p>${b}</p>`).join('');
    if(k==='about') html=t('<p>東アジア・東南アジア・南アジア・中央アジアの30の国と地域を収録。国名、首都、国旗、白地図で練習できます。</p>','<p>Explore 30 countries and regions in East, Southeast, South and Central Asia. Practice names, capitals and flags, or try the blank map.</p>');
    if(k==='series') html=`<h3>${t('学習版シリーズ','Study series')}</h3><a href="../japan/${en?'en.html':''}">${t('日本全国47都道府県 地図クイズ','Japan 47 Prefectures Map Quiz')} ›</a><a href="../usa/${en?'en.html':''}">${t('全米50州地図クイズ','USA 50 States Map Quiz')} ›</a><a href="../europe-hybrid/${en?'en.html':''}">${t('ヨーロッパ地図クイズ','Europe Map Quiz')} ›</a><h3>${t('旅する★世界シリーズ','Travel ★ World')}</h3>${['usa-muse','japan-sana','europe-rock','asia-deep'].map((d,i)=>`<a href="../${d}/${en?'en.html':''}">${t(['ミューちゃんと全米50州','サナちゃんと日本全国','ロックちゃんとヨーロッパ','ディープちゃんとアジア'],['USA','Japan','Europe','Asia'])[i]} ›</a>`).join('')}`;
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
    if(k==='buy') html=`<p>${t('従来のアジア地図クイズの購入コード（6桁）で3言語とも遊べます。日本語と繁體中文は学習記録を共有し、英語は別に保存します。','Your original Asia Map Quiz purchase code unlocks all three languages. Japanese and Traditional Chinese share progress. English progress is saved separately.')}</p>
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
    const key=en?'asia_hybrid_en_blank_v1':'asia_hybrid_ja_blank_v1';
    let prefs={};
    try{prefs=JSON.parse(localStorage.getItem(key))||{}}catch{}
    prefs.best ||= {};
    function save(){try{localStorage.setItem(key,JSON.stringify(prefs))}catch{}}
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
        partial=!!area||pick.length<total||miss>0;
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
        <small>${t('印刷範囲','Print area')} · ${regionNames[area]} / ${subjects[subject]}</small>
        <h3>${t('直近のタイム','Recent times')} · ${subjects[subject]}</h3>
        <div class="times"></div>
        <small>${t('地域別・途中からの計測は参考記録です。','Regional rounds and late starts count as practice.')}</small>
        <button class="done">${t('地図に戻る','Return to map')}</button>`;
      document.body.append(menu);
      const find=s=>menu.querySelector(s);
      find('.sound').after(melody.control());
      function sync(){
        find('.sound').textContent=t('効果音　','Sound · ')+melody.label(prefs.sound);
        find('.sound').setAttribute('aria-pressed',prefs.sound);
        find('.labels').textContent=t('正解した場所の表示　','Solved labels · ')+labels[prefs.labels];
        find('.us-record span').textContent=(area?t('以前の地域ベスト ','Previous regional best '):t('ベスト ','Best '))+(prefs.best[run]?clock(prefs.best[run]):'—');
        find('.clear').hidden=!prefs.best[run];
      }
      sync();
      find('.sound').onclick=()=>{prefs.sound=melody.next(prefs.sound);changeSound();sync()};
      find('.labels').onclick=()=>{prefs.labels=(prefs.labels+1)%3;refreshLabels();save();sync()};
      find('.clear').onclick=()=>{clearBest();sync()};
      menu.querySelectorAll('.us-print button').forEach((btn,i)=>btn.onclick=()=>printMap(areas[area],subject,!!i));
      if(!history.length)find('.times').textContent=t('まだ記録はありません','No times yet');
      for(const h of history){
        const row=document.createElement('div');
        row.textContent=[regionNames[h.area]+(h.partial?t('（参考）',' (practice)'):''),t('ミス ','Misses ')+h.miss,clock(h.time)].join('　');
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
        <p>${regionNames[area]} · ${subjects[subject]}</p>
        ${time?line(partial?t('参考タイム','Practice time'):t('タイム','Time'),time):''}
        ${line(t('ミス','Mistakes'),miss)}
        ${line(t('正答率','Accuracy'),accuracy+'%')}
        <button class="done" autofocus>${t('地図を見る','View map')}</button>
        <button class="again">${t('もう一度','Play again')}</button>`;
      const view=sheet.querySelector('.done');
      if(window.blankShareLink)view.before(window.blankShareLink({
        game:'asia-hybrid',area:regionNames[area],subject:subjects[subject],total,misses:miss,accuracy,time,practice:partial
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
    function reset(){
      get('.us-board .us-feedback')?.remove();
      results.hidden=true;
      fitRegion(); start=null;elapsed=miss=streak=0;
      partial=area!==0;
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
      for(const [name,index] of Object.entries({subject,order,area}))
        panel.querySelectorAll('[data-'+name+']').forEach(b=>b.setAttribute('aria-pressed',+b.dataset[name]===index));
      stats();
    }
    for(const b of panel.querySelectorAll('.us-group button'))b.onclick=()=>{
      const d=b.dataset;
      if('area' in d)area=+d.area;
      if('subject' in d && subject===+d.subject)return;
      if('subject' in d)subject=+d.subject;
      if('order' in d)order=+d.order;
      reset();
    };
    get('#usReset').onclick=()=>reset();
    panel.querySelectorAll('[data-close]').forEach(button=>button.onclick=()=>panel.close());
    svg.onclick=e=>{
      let c=e.target.dataset.us;
      if(pick.disabled||!pick.length)return;
      const pt=svg.createSVGPoint();pt.x=e.clientX;pt.y=e.clientY;const pos=pt.matrixTransform(layer.getScreenCTM().inverse());let dist=13*13;for(const k of tiny){if(!areas[area].includes(k)||paths[k]?.classList.contains('done'))continue;const [x,y]=app.data[k].centroid,d=(x-pos.x)**2+(y-pos.y)**2;if(d<dist){dist=d;c=k;}}
      if(!c||!areas[area].includes(c)||paths[c].classList.contains('done'))return;
      const now=performance.now();
      if(prefs.timed&&start===null)start=now;
      get('.us-board .us-feedback')?.remove();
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
          prefs.history[subject].unshift({area,partial,miss,time:elapsed});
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
    panel.onclose=()=>{sizing.disconnect();clearInterval(interval);controller.abort();stop();panel.replaceChildren();panel.onclose=null};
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
 script.src='../common/plain-tw.js?v=4';
 document.head.append(script);
})();
