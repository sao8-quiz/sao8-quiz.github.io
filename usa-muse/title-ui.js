;/* PWA manifest for this title. Keep the game HTML and save data unchanged. */
(()=>{
 if(!document.head.querySelector('link[rel="manifest"]')){
  const manifest=document.createElement('link');manifest.rel='manifest';manifest.href='./manifest.webmanifest?v=2';document.head.appendChild(manifest);
 }
})();
(function(){
  'use strict';
  const $=id=>document.getElementById(id);
  const screen=$('museTitle'),art=$('museTitleArt'),badge=$('musePaidBadge'),series=$('museSeries'),status=$('museTitleStatus'),confirmBox=$('museTitleConfirm'),voice=$('museTitleVoice');
  const liberty=$('museLiberty');
  const libertyTaps=[];
  function resetTaps(){libertyTaps.length=0;}
  document.addEventListener('click',event=>{
    if(!paid||screen.hidden||event.target!==liberty){resetTaps();return;}
    const now=event.timeStamp;
    while(libertyTaps.length&&now-libertyTaps[0]>2000)libertyTaps.shift();
    libertyTaps.push(now);
    if(libertyTaps.length===4){
      resetTaps();
      app.relock();
    }
  },true);
  document.addEventListener('visibilitychange',resetTaps);
  const trial=$('museTrialBadge'), unlock=$('museUnlockOpen'), dialog=$('museUnlockDialog');
  const code=$('museUnlockCode'), msg=$('museUnlockMsg');
  unlock.addEventListener('click',()=>{
    code.value='';msg.textContent='';dialog.showModal();
  });
  $('museUnlockCancel').addEventListener('click',()=>dialog.close());
  $('museUnlockForm').addEventListener('submit',event=>{
    event.preventDefault();
    if(!app){msg.textContent='読み込み中です。もう一度お試しください。';return;}
    app.unlock(code.value,msg);
  });
  const reducedMotion=matchMedia('(prefers-reduced-motion: reduce)');
  let firstGlint,glintTimer,glintEnd;
  function sparkleBadge(){
    if(screen.hidden||document.hidden||reducedMotion.matches)return;
    clearTimeout(firstGlint);
    clearTimeout(glintEnd);
    const target=paid?badge:trial;
    target.classList.remove('is-sparkling');
    void target.offsetWidth;
    target.classList.add('is-sparkling');
    glintEnd=setTimeout(()=>target.classList.remove('is-sparkling'),1200);
  }
  function syncGlints(){
    clearInterval(glintTimer);clearTimeout(firstGlint);clearTimeout(glintEnd);
    for(const el of [trial,badge])el.classList.remove('is-sparkling');
    if(screen.hidden||document.hidden||reducedMotion.matches)return;
    firstGlint=setTimeout(sparkleBadge,1200);
    glintTimer=setInterval(sparkleBadge,4000);
  }
  reducedMotion.addEventListener('change',syncGlints);
  document.addEventListener('visibilitychange',syncGlints);
  window.addEventListener('pageshow',event=>{if(event.persisted)syncGlints();});
  const paths={lookback:'title-lookback.webp?v=20261219-2',normal:'title-normal.webp',cheer:'title-cheer.webp',jump:'title-jump.webp',ice:'title-ice.webp',pompoms:'title-pompoms.webp'};
  let app=null,pose='lookback',paid=false,loadingPose=0,voiceOn=false,audio=null,pendingMode=null;
  const voiceKey='usa50_muse_title_voice';
  const voiceFiles={cheer:'title-voice-cheer.mp3?v=20261219-5',jump:'title-voice-jump.mp3?v=20261219-5'};
  try{voiceOn=localStorage.getItem(voiceKey)==='on';}catch(e){}
  function stopVoice(){if(audio){try{audio.pause();audio.currentTime=0;}catch(e){}audio=null;}}
  function syncVoice(){voice.hidden=false;voice.setAttribute('aria-pressed',String(voiceOn));voice.textContent=voiceOn?'🔊 ボイスON':'🔇 ボイスOFF';}
  function isSecret(next){return next==='ice'||next==='pompoms';}
  function playVoice(next){
    stopVoice();if(!voiceOn||screen.hidden||document.hidden)return;
    try{audio=new Audio(!paid?'title-voice-shy.mp3':isSecret(next)?'title-voice-secret.mp3':next==='jump'?voiceFiles.jump:voiceFiles.cheer);audio.volume=.9;const p=audio.play();if(p&&p.catch)p.catch(()=>{});}catch(e){}
  }
  voice.addEventListener('click',()=>{voiceOn=!voiceOn;try{localStorage.setItem(voiceKey,voiceOn?'on':'off');}catch(e){}if(!voiceOn)stopVoice();syncVoice();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoice();});
  window.addEventListener('pagehide',stopVoice);
  const labels={lookback:'通常衣装・見返り',normal:'通常衣装・正面',cheer:'購入特典・チア衣装',jump:'購入特典・チアジャンプ',ice:'トリプルアイス',pompoms:'チア・ポンポンを抱えてひと休み'};
  function showStatus(msg){status.textContent=msg;status.hidden=!msg;}
  // The six illustrations fill the same stage. Coordinates are on a 600 x 1066 canvas.
  function installBlueButterfly(){
    const hats={lookback:[470,302],normal:[446,292],cheer:[466,302],
                jump:[418,332],ice:[448,292],pompoms:[414,350]};
    const wing=`<path fill="url(#museAzure)" stroke="#092350" stroke-width="2.5" d="M0 0 C-8-19-38-37-35-20 Q-34-5-17-2 C-35 0-23 23-11 14 Q-4 12 0 0Z"/>
      <path fill="none" stroke="#0d4598" stroke-width=".9" d="M0 0Q-13-10-31-21M0 0L-24-8M0 0L-19 10M0 0L-11 13"/>
      <path fill="#072350" d="M-34-15Q-41-41-13-16Q-32-25-34-15"/>
      <g fill="#edffff"><circle cx="-31" cy="-24" r="1.8"/><circle cx="-26" cy="-23" r="1.3"/><circle cx="-21" cy="-20" r="1"/><circle cx="-18" cy="10" r="1.6"/></g>`;
    const layer=document.createElementNS('http://www.w3.org/2000/svg','svg');
    layer.setAttribute('viewBox','0 0 600 1066');
    layer.setAttribute('preserveAspectRatio','none');
    layer.setAttribute('aria-hidden','true');
    layer.setAttribute('focusable','false');
    layer.style.cssText='position:absolute;inset:0;width:100%;height:100%;z-index:4;pointer-events:none;display:none';
    layer.innerHTML=`<defs><linearGradient id="museAzure" x1="0" y1="1" x2=".4" y2="0">
      <stop stop-color="#1837ac"/><stop offset=".5" stop-color="#028aff"/><stop offset=".78" stop-color="#5af7ff"/><stop offset="1" stop-color="#d4ffff"/>
    </linearGradient></defs>
    <g stroke="#dcfbff" stroke-width="1.6" paint-order="stroke">
      <g>${wing}</g><g>${wing}</g>
      <path d="M-2-4Q-4-12-10-14M2-4Q4-12 10-14" fill="none" stroke="#092350" stroke-width="1.4"/>
      <ellipse cy="3" rx="2.4" ry="9" fill="#061942"/><circle cy="-5" r="3" fill="#0a2350"/>
    </g>`;
    art.parentElement.appendChild(layer);
    const body=layer.lastElementChild, left=body.children[0], right=body.children[1];
    const hit=document.createElement('button');
    hit.type='button';
    hit.setAttribute('aria-label',document.documentElement.lang.startsWith('en')?'Let the butterfly fly away':new URLSearchParams(location.search).get('lang')==='zh-TW'?'讓蝴蝶飛走':'蝶を飛ばす');
    hit.style.cssText='position:absolute;z-index:5;transform:translate(-50%,-50%);width:max(44px,12%);height:max(44px,6.76%);border-radius:50%;background:transparent;border:0;padding:0;cursor:pointer;touch-action:manipulation';
    hit.hidden=true;
    art.parentElement.appendChild(hit);
    let frame, timer, start, escapeAt, origin;
    hit.addEventListener('click',event=>{
      event.stopPropagation();
      if(hit.hidden||start==null)return;
      escapeAt=performance.now();
      origin=hats[art.dataset.pose]||hats.lookback;
      hit.hidden=true;
    });
    const smooth=t=>t*t*(3-2*t);
    function fly(now){
      if(start==null)start=now;
      const t=(now-start)/1000;
      if(escapeAt==null&&t>=31){schedule(18000);return;}
      const [x,y]=origin||hats[art.dataset.pose]||hats.lookback;
      // Glide in for 9 s, rest for 15 s and leave over the right edge in 7 s.
      const u=Math.min(1,t/9), v=escapeAt==null?Math.max(0,(t-24)/7):Math.max(0,(now-escapeAt)/2300);
      if(v>=1){schedule(18000);return;}
      const resting=escapeAt==null&&t>=9&&t<24;
      if(hit.hidden===resting)hit.hidden=!resting;
      if(resting){
        hit.style.left=x/6+'%';
        hit.style.top=(y-9)*100/1066+'%';
      }
      const approach=1-smooth(u), depart=smooth(v);
      const px=x-(x+65)*approach+(670-x)*depart+44*Math.sin(4*Math.PI*u)*Math.sin(Math.PI*u)-88*Math.sin(Math.PI*v);
      const py=y-9+(31*Math.sin(2*Math.PI*u)+21*Math.sin(6*Math.PI*u))*Math.sin(Math.PI*u)+(277-y)*approach-104*Math.sin(Math.PI*v)-98*depart+22*Math.sin(4*Math.PI*v);
      const air=smooth(Math.min(1,escapeAt==null?Math.max(9-t,t-24,0):v*14));
      const tilt=-12+air*(22*Math.sin(t*2.1)+21);
      const spread=.65+(.22-.17*air)*Math.sin(t*2.6)+.34*air*Math.sin(t*23);
      body.setAttribute('transform',`translate(${px} ${py}) rotate(${tilt}) scale(${.91-.25*approach-.34*depart})`);
      left.setAttribute('transform',`scale(${spread} 1)`);
      right.setAttribute('transform',`scale(${-spread} 1)`);
      frame=requestAnimationFrame(fly);
    }
    function schedule(delay){
      hit.hidden=true;layer.style.display='none';
      start=escapeAt=origin=null;
      timer=setTimeout(()=>{layer.style.display='block';frame=requestAnimationFrame(fly);},delay);
    }
    function sync(){
      clearTimeout(timer);cancelAnimationFrame(frame);
      hit.hidden=true;layer.style.display='none';
      if(!screen.hidden&&!screen.classList.contains('cq-night')&&!document.hidden&&!reducedMotion.matches)schedule(20000+Math.random()*20000);
    }
    new MutationObserver(sync).observe(screen,{attributes:true,attributeFilter:['hidden','class']});
    document.addEventListener('visibilitychange',sync);
    reducedMotion.addEventListener('change',sync);
    sync();
  }
  installBlueButterfly();
  function cheerUnlocked(){return paid&&app?.canCheer();}
  function setPose(next){
    if(['cheer','jump','pompoms'].includes(next)&&!cheerUnlocked())next='lookback';
    if(!Object.prototype.hasOwnProperty.call(paths,next))return;
    if(!paid&&next!=='normal'&&next!=='lookback')next='lookback';
    let ticket=++loadingPose;
    const img=new Image();img.onload=()=>{
      if(ticket!==loadingPose)return;
      art.src=paths[next];art.alt='ミューちゃんと行く！全米50州地図クイズ '+labels[next];
      art.dataset.pose=next;
      pose=next;
      screen.removeAttribute('data-loading');
      trial.setAttribute('aria-pressed',String(next==='normal'));
    };
    img.onerror=()=>{if(ticket===loadingPose){screen.removeAttribute('data-loading');showStatus('画像を読み込めませんでした。もう一度お試しください。');}};
    img.src=paths[next];
  }
  function cheerfulDefault(){return !!(paid&&app&&typeof app.isCheer==='function'&&app.isCheer());}
  function mainWrap(){return document.querySelector('.wrap');}
  function finishBoot(){document.documentElement.classList.remove('muse-title-boot','muse-title-direct');}
  function show(){
    const wrap=mainWrap();if(wrap){wrap.setAttribute('data-muse-title-hidden','');wrap.setAttribute('inert','');}
    document.documentElement.classList.add('muse-title-open');
    screen.hidden=false;series.open=false;confirmBox.hidden=true;badge.hidden=!paid;syncVoice();showStatus('');
    liberty.hidden=!paid;trial.hidden=paid;unlock.disabled=paid;
    if(paid){
      $('museUnlockStep').textContent='この端末では解除済みです。';
      unlock.querySelector('span').textContent='✓ 解除済み';
    }
    setPose(cheerfulDefault()?'cheer':'lookback');finishBoot();syncGlints();
  }
  function hide(){
    resetTaps();
    stopVoice();
    const wrap=mainWrap();if(wrap){wrap.removeAttribute('data-muse-title-hidden');wrap.removeAttribute('inert');}
    document.documentElement.classList.remove('muse-title-open');
    screen.hidden=true;syncGlints();series.open=false;confirmBox.hidden=true;showStatus('');
    finishBoot();window.scrollTo(0,0);
  }
  function request(mode){if(!app){pendingMode=mode;showStatus('ゲームを読み込み中…');return;}showStatus('');series.open=false;if(mode==='full'){confirmBox.hidden=false;$('museTitleCancel').focus();return;}hide();app.launch(mode);}
  $('museStart').addEventListener('click',()=>request('resume'));
  $('museFresh').addEventListener('click',()=>request('fresh'));
  $('museFull').addEventListener('click',()=>request('full'));
  $('museTitleCancel').addEventListener('click',()=>{confirmBox.hidden=true;$('museFull').focus();});
  $('museTitleConfirmYes').addEventListener('click',()=>{if(app){confirmBox.hidden=true;app.fullReset();}});
  function changePose(next){setPose(next);playVoice(next);sparkleBadge();}
  let resumePose='lookback';
  function nextMusePose(){
    if(!app||series.open)return;
    if(!paid){changePose(pose==='lookback'?'normal':'lookback');return;}
    const cycle=cheerUnlocked()?['lookback','cheer','jump','normal']:['lookback','normal'];
    if(isSecret(pose)){changePose(resumePose);return;}
    resumePose=cycle[(cycle.indexOf(pose)+1)%cycle.length];
    const roll=Math.random();
    changePose(roll<.04?'ice':roll<.08&&cheerUnlocked()?'pompoms':resumePose);
  }
  for(const control of [$('musePoseTap'),trial,badge])control.addEventListener('click',nextMusePose);
  document.addEventListener('click',e=>{if(series.open&&!series.contains(e.target))series.open=false;});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!confirmBox.hidden){confirmBox.hidden=true;$('museFull').focus();}else if(series.open){series.open=false;$('museSeriesToggle').focus();}}});
  window.museTitleController={
    ready:function(config){
      app=config;paid=config.paid===true;badge.hidden=!paid;syncVoice();
      window.showProfileStory?.($('titleProfilePanel'),paid,dialog);
      let skip=false;try{skip=sessionStorage.getItem('museTitleSkipOnce')==='1';sessionStorage.removeItem('museTitleSkipOnce');}catch(e){}
      try{const q=new URLSearchParams(location.search);if(q.has('mode')||q.has('region'))skip=true;}catch(e){}
      if(!skip){show();const pending=pendingMode;pendingMode=null;if(pending)request(pending);}else{pendingMode=null;hide();}
      // Preload only accessible artwork; do not display paid variants in the trial.
      (cheerUnlocked()?['normal','cheer','jump','ice','pompoms']:paid?['normal','ice']:['normal']).forEach(p=>{const i=new Image();i.src=paths[p];});
    },
    show:show,hide:hide
  };
})();

;/* Map quiz title guide and home-screen help (title only). */
(function(){
'use strict';
const rootId="museTitle", seriesId="museSeries", styleText="\n#museTitle .muse-splash .muse-splash-menu{bottom:49%!important;grid-template-rows:repeat(2,minmax(0,1fr))!important;gap:clamp(4px,.7dvh,8px)!important}\n#museTitle #purchaseGuide .purchase-guide-trigger{top:52.5%!important;height:5.1%!important;left:3.5%!important;right:73.65%!important}\n#museTitle #museSeries .muse-series-trigger{top:52.5%!important;height:5.1%!important;left:27.15%!important;right:50%!important}\n#museTitle .muse-series-panel{top:51.4%!important;bottom:33.3%!important}\n#museTitle #purchaseGuide .purchase-guide-panel{top:clamp(24%,calc(72.1% - clamp(264px,76cqw,410px)),32.5%)!important;bottom:27.9%!important}\n#museTitle #officialLinks .official-link-panel{top:36.8%!important;bottom:32%!important}\n#museTitle #mapQuizTitleHelpToggle{left:3.5%!important;width:22.85%!important;top:58.3%!important;height:5.1%!important;min-height:0}\n#museTitle #officialLinksToggle{left:27.15%!important;width:22.85%!important;top:58.3%!important;height:5.1%!important;min-height:0}\n#museTitle #museTitleVoice{left:27.15%!important;width:22.85%!important;top:64.1%!important;height:5.1%!important;min-height:0!important}\n#museTitle #mapQuizTitleInstallToggle{left:3.5%!important;width:22.85%!important;top:64.1%!important;height:5.1%!important;min-height:0!important;font-size:clamp(7px,2.15cqw,15px)!important;padding:1px 3px!important;gap:.12em!important;letter-spacing:0!important;white-space:nowrap}\n#museTitle #mapQuizTitleInstall:not([open]) .map-help-panel{display:none!important}\n#museTitle #mapQuizTitleInstall[open] .official-link-caret{transform:rotate(90deg)}\n#museTitle #mapQuizTitleInstallPanel{bottom:34.7%!important}\n\n#museTitle #museTitleVoice button{min-height:0!important}\n#museTitle #mapQuizTitleHelp:not([open]) .map-help-panel{display:none!important}\n#museTitle #mapQuizTitleHelp[open] .official-link-caret{transform:rotate(90deg)}\n#museTitle .map-help-panel{position:absolute;z-index:12;top:5%;bottom:39%;left:4%;right:4%;box-sizing:border-box;padding:clamp(7px,1.5cqw,12px);overflow:auto;overscroll-behavior:contain;touch-action:pan-y;border:1.5px solid #e1b568;border-radius:8px;background:linear-gradient(160deg,#173c80,#071b55);box-shadow:0 5px 18px #120c28aa;color:#fff1ce;font:550 clamp(12px,3.3cqw,18px)/1.5 system-ui,sans-serif;text-align:left}\n#museTitle .map-help-panel .map-help-title{text-align:center;margin:0 0 .6em;font-size:1.3em;color:#ffe4a8}\n#museTitle .map-help-panel h3{font-size:1.05em;color:#ffe4a8;margin:.9em 0 .3em;padding-bottom:.1em;border-bottom:1px solid #a97c58}\n#museTitle .map-help-panel p{margin:0 0 .45em}\n#museTitle .map-help-panel ul,#museTitle .map-help-panel ol{padding-left:1.4em;margin:.35em 0 .7em}\n#museTitle .map-help-panel li{margin:.25em 0}\n#museTitle .map-help-panel a{color:#ffe29b;text-decoration:underline}\n#museTitle .map-help-panel .map-help-list{padding:0;list-style:none}\n#museTitle .map-help-panel .map-help-list li{display:grid;grid-template-columns:minmax(3.7em,22%) 1fr;align-items:start;gap:.6em;margin:.45em 0}\n#museTitle .map-help-icon{display:flex;align-items:center;justify-content:center;min-height:1.85em;box-sizing:border-box;padding:.15em .2em;border:1px solid #a98c63;border-radius:6px;background:#071b55;color:#fff1ce;font-size:.95em;font-weight:800;text-align:center;line-height:1.15}\n#museTitle .map-help-icon svg{width:1.5em;height:1.5em;flex:none}\n#museTitle .map-help-home-icon{display:block;width:clamp(72px,24cqw,132px);height:auto;margin:0 auto .5em;border-radius:22%;box-shadow:0 3px 10px #14091e88}\n#museTitle .map-help-install{display:block;box-sizing:border-box;width:100%;padding:.65em;margin:.6em 0;border:1px solid #ffe39a;border-radius:7px;background:linear-gradient(#b58437,#62451c);color:#fff9dd;font:800 1em system-ui;cursor:pointer;touch-action:manipulation}\n#museTitle .map-help-copy{background:transparent;border-color:currentColor;color:inherit}\n#museTitle .map-help-copy-field{display:block;box-sizing:border-box;width:100%;padding:.55em;border-radius:6px;font:inherit;font-size:max(16px,.9em);background:#fff;color:#222}\n#museTitle [hidden]{display:none!important}\n\n#museTitle #museFull{display:none!important}\n#museTitle #mapHelpFullReset{background:linear-gradient(#743749,#4c1b2a);border-color:#e1a3aa;color:#fff0e8}\n", html="<summary id=\"mapQuizTitleHelpToggle\" class=\"official-link-trigger\" aria-controls=\"mapQuizTitleHelpPanel\">遊び方 <span class=\"official-link-caret\" aria-hidden=\"true\">▶</span></summary><section id=\"mapQuizTitleHelpPanel\" class=\"map-help-panel\" aria-label=\"遊び方\"><h2 class=\"map-help-title\">遊び方</h2><h3>地図クイズ・学習</h3><ul><li><b>クイズ：</b>ランダム、地域順、シルエット、州旗、州都。</li><li><b>学習：</b>ABC順・50音順・苦手州・自動解説。</li><li><b>逆引き：</b>州の位置を地図から選ぶLv.1〜4。</li></ul><h3>ゲーム画面上部のアイコン</h3><ul class=\"map-help-list\"><li><span class=\"map-help-icon\" aria-hidden=\"true\">😎 ON</span><span><b>ミューちゃんの表示：</b>ON/OFFでキャラクターの表示を切り替えます。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\"><svg viewBox=\"-24 -24 48 48\" aria-hidden=\"true\"><path d=\"M-6 -10a6 6 0 1 1 6 6v4L-19 12H19L0 0\" fill=\"none\" stroke=\"currentColor\" stroke-width=\"4\" stroke-linejoin=\"round\" stroke-linecap=\"round\"/></svg></span><span><b>着せ替え：</b>衣装一覧から利用できる衣装に変更します。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">🔊／🔇</span><span><b>効果音：</b>クイズなどの効果音をON/OFFします。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">🌓／☀️／🌙</span><span><b>テーマ・ナイトモード：</b>自動・明るい昼・暗い夜の3種類を切り替えます。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">📊</span><span><b>習得マップ：</b>学習した州の習得状況を確認できます。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">📖</span><span><b>豆知識図鑑：</b>正解した州の豆知識を復習します。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">🔄</span><span><b>やり直す：</b>現在のモードを最初からやり直します。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">🗑️</span><span><b>全データ消去：</b>確認画面を開きます。消去範囲を確認してから実行してください。</span></li></ul><h3>地図・クイズのアイコン</h3><ul class=\"map-help-list\"><li><span class=\"map-help-icon\" aria-hidden=\"true\">🔍</span><span><b>地図の拡大：</b>地図を拡大・縮小して見やすくします。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">ヒント</span><span><b>ヒント：</b>表示される場合、州都のヒントを確認できます。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">🔒</span><span><b>購入版限定：</b>「購入方法」→「アンロック」で購入後の6桁のコードを入力します。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">タイトル</span><span><b>タイトルに戻る：</b>タイトル画面へ戻ります。</span></li></ul><h3>自動解説の操作アイコン</h3><ul class=\"map-help-list\"><li><span class=\"map-help-icon\" aria-hidden=\"true\">🎬</span><span><b>自動解説：</b>州を順番に学習します。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">☰</span><span><b>目次：</b>見たい説明を一覧から選べます。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">⏪</span><span><b>前のグループ：</b>前のグループに移動します。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">⏮</span><span><b>前の解説：</b>前のカテゴリに戻る。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">⏸／▶</span><span><b>一時停止・再開：</b>自動解説を一時停止・再開します。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">⏭</span><span><b>次の解説：</b>次のカテゴリに進みます。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">⏩</span><span><b>次のグループ：</b>次のグループに移動します。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">⏱</span><span><b>再生速度：</b>ふつう・はやい・ゆっくりを切り替えます。</span></li></ul><h3>タイトル画面・結果画面</h3><ul class=\"map-help-list\"><li><span class=\"map-help-icon\" aria-hidden=\"true\">🔊／🔇</span><span><b>ボイス：</b>タイトル画面でポーズを変えたときの声をON/OFF。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">🏅</span><span><b>バッジ：</b>体験版では見返りと正面、購入版では限定ポーズも切り替えられます。</span></li><li><span class=\"map-help-icon\" aria-hidden=\"true\">✕</span><span><b>閉じる：</b>図鑑や目次などを閉じます。</span></li></ul><p>ミューちゃんはタップやドラッグでもリアクションを楽しめます。</p><div id=\"mapHelpInstallSection\"><h3>スマホ・PCにアイコンを追加</h3>\n        <p>次回からアプリのようにアイコンをタップして開けます。</p><button id=\"mapHelpInstall\" class=\"map-help-install\" type=\"button\">📱 ホーム画面に追加の手順</button><p id=\"mapHelpInstallStatus\" role=\"status\" hidden></p><p id=\"mapHelpInstallFallback\" hidden><a href=\"./install.html\">専用インストールページを開く</a></p>\n        <p>まず、<a href=\"https://sao8-quiz.github.io/usa-muse/\" target=\"_blank\" rel=\"noopener noreferrer\">ゲームの公開ページ</a>をスマホのブラウザで開きます。</p><p>SafariやChromeで開けない場合は、下のボタンでURLをコピーして、ブラウザのアドレス欄に貼り付けてください。</p><button id=\"mapHelpCopyUrl\" class=\"map-help-install map-help-copy\" type=\"button\">📋 ゲームのURLをコピー</button><p id=\"mapHelpCopyStatus\" role=\"status\" hidden></p><input id=\"mapHelpCopyField\" class=\"map-help-copy-field\" type=\"url\" aria-label=\"ゲームの公開URL\" readonly value=\"https://sao8-quiz.github.io/usa-muse/\" hidden>\n        <p><b>iPhone（Safari）</b></p>\n        <ol><li>共有メニューを開く。</li><li>ホーム画面への追加を選ぶ。</li><li>表示される場合はウェブアプリとして開く設定をオンにして、追加する。</li></ol>\n        <p><b>Android（Chrome）</b></p>\n        <ol><li>右上の「︙」メニューを開く。</li><li>インストールやホーム画面への追加を選ぶ。</li><li>画面の案内に従って確定する。</li></ol>\n        <p><b>PC（Chrome・Edge）</b></p><ol><li>公開ページを開き、少し待ってからインストールボタンを押すか、アドレス欄やブラウザメニューからアプリのインストールを選びます。</li><li>画面の案内に従って確定します。作成されたアプリアイコンから起動できます。</li></ol><p>※機種やブラウザのバージョンにより、メニュー名が異なる場合があります。ChatGPT内ではなく、SafariやChromeで操作するのがおすすめです。</p>\n        <h3>アンインストール方法（削除）</h3><p><b>PCの場合</b></p><ol><li>インストールした地図クイズを起動します。</li><li>画面右上の「⋯（︙）」を押し、「アンインストール」を選んで削除を確定します。</li></ol><p>※Edgeで項目が見つからない場合は、アドレス欄に <code>edge://apps</code> と入力して対象アプリを削除できます。</p><p><b>iPhone・iPad</b></p><ol><li>ホーム画面のアイコンを長押しします。</li><li>「ブックマークを削除」または「アプリを削除」など、表示される削除操作を選びます。</li></ol><p><b>Android</b></p><ol><li>設定のアプリ一覧で地図クイズを選び、アンインストールします。</li><li>ショートカットだけの場合は、ホーム画面のアイコンを長押しして取り除きます。</li></ol><p><b>注意：</b>アンインストールすると、学習記録や設定、購入解除状態が消える場合があります。購入時の解除コードは保管してください。</p><figure class=\"map-help-icon-example\" style=\"margin:1em 0 .4em;text-align:center\">\n          <img src=\"./apple-touch-icon.png\" alt=\"ミューちゃんの地図クイズのホーム画面アイコン\" width=\"180\" height=\"180\" class=\"map-help-home-icon\">\n          <figcaption>このアイコンをタップして、いつでも遊べます！</figcaption>\n        </figure></div><h3 id=\"mapHelpResetSectionTitle\">記録・設定の管理</h3><p>すべての学習記録や設定を消去する場合のみ使用してください。</p><button id=\"mapHelpFullReset\" class=\"map-help-install\" type=\"button\">完全リセット</button>\n      </section>";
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
 function moveInstall(to){
  if(!installSection)return;
  if(to===helpPanel){
   const resetTitle=helpPanel.querySelector('#mapHelpResetSectionTitle');
   if(resetTitle){if(installSection.parentElement!==to||installSection.nextElementSibling!==resetTitle)to.insertBefore(installSection,resetTitle);return;}
  }
  if(installSection.parentElement!==to)to.appendChild(installSection);
 }
 const profile=document.getElementById('titleProfile');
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

 const fullReset=document.getElementById('museFull'),fullResetProxy=document.getElementById('mapHelpFullReset');
 if(fullReset&&fullResetProxy)fullResetProxy.addEventListener('click',()=>{help.open=false;fullReset.click();});
 else if(fullResetProxy)fullResetProxy.hidden=true;
 const resetCancel=document.getElementById('museTitleCancel');if(resetCancel)resetCancel.addEventListener('click',()=>help.querySelector('summary').focus());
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
