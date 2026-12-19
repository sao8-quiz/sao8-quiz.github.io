(function(){
  'use strict';
  const $=id=>document.getElementById(id);
  const screen=$('museTitle'),art=$('museTitleArt'),badge=$('musePaidBadge'),series=$('museSeries'),status=$('museTitleStatus'),confirmBox=$('museTitleConfirm'),voice=$('museTitleVoice');
  const paths={lookback:'title-lookback.webp?v=20261219-2',normal:'title-normal.webp',cheer:'title-cheer.webp',jump:'title-jump.webp'};
  let app=null,pose='lookback',paid=false,loadingPose=0,voiceOn=false,audio=null,pendingMode=null;
  const voiceKey='usa50_muse_title_voice';
  const voiceFiles={cheer:'title-voice-cheer.mp3?v=20261219-5',jump:'title-voice-jump.mp3?v=20261219-5'};
  try{voiceOn=localStorage.getItem(voiceKey)==='on';}catch(e){}
  function stopVoice(){if(audio){try{audio.pause();audio.currentTime=0;}catch(e){}audio=null;}}
  function syncVoice(){voice.hidden=!paid;voice.setAttribute('aria-pressed',String(voiceOn));voice.textContent=voiceOn?'🔊 ボイスON':'🔇 ボイスOFF';}
  function playVoice(next){
    stopVoice();if(!paid||!voiceOn||screen.hidden||document.hidden)return;
    try{audio=new Audio(next==='jump'?voiceFiles.jump:voiceFiles.cheer);audio.volume=.9;const p=audio.play();if(p&&p.catch)p.catch(()=>{});}catch(e){}
  }
  voice.addEventListener('click',()=>{if(!paid)return;voiceOn=!voiceOn;try{localStorage.setItem(voiceKey,voiceOn?'on':'off');}catch(e){}if(!voiceOn)stopVoice();syncVoice();});
  document.addEventListener('visibilitychange',()=>{if(document.hidden)stopVoice();});
  window.addEventListener('pagehide',stopVoice);
  const labels={lookback:'通常衣装・見返り',normal:'通常衣装・正面',cheer:'購入特典・チア衣装',jump:'購入特典・チアジャンプ'};
  function showStatus(msg){status.textContent=msg;status.hidden=!msg;}
  function setPose(next){
    if(!Object.prototype.hasOwnProperty.call(paths,next))return;
    if(!paid&&(next==='cheer'||next==='jump'))next='lookback';
    let ticket=++loadingPose;
    const img=new Image();img.onload=()=>{
      if(ticket!==loadingPose)return;
      art.src=paths[next];art.alt='ミューちゃんと行く！全米50州地図クイズ '+labels[next];
      pose=next;
    };
    img.onerror=()=>{if(ticket===loadingPose)showStatus('画像を読み込めませんでした。もう一度お試しください。');};
    img.src=paths[next];
  }
  function cheerfulDefault(){return !!(paid&&app&&typeof app.isCheer==='function'&&app.isCheer());}
  function mainWrap(){return document.querySelector('.wrap');}
  function finishBoot(){document.documentElement.classList.remove('muse-title-boot','muse-title-direct');}
  function show(){
    const wrap=mainWrap();if(wrap){wrap.setAttribute('data-muse-title-hidden','');wrap.setAttribute('inert','');}
    document.documentElement.classList.add('muse-title-open');
    screen.hidden=false;series.open=false;confirmBox.hidden=true;badge.hidden=!paid;syncVoice();showStatus('');
    setPose(cheerfulDefault()?'cheer':'lookback');finishBoot();
  }
  function hide(){
    stopVoice();
    const wrap=mainWrap();if(wrap){wrap.removeAttribute('data-muse-title-hidden');wrap.removeAttribute('inert');}
    document.documentElement.classList.remove('muse-title-open');
    screen.hidden=true;series.open=false;confirmBox.hidden=true;showStatus('');
    finishBoot();window.scrollTo(0,0);
  }
  function request(mode){if(!app){pendingMode=mode;showStatus('ゲームを読み込み中…');return;}showStatus('');series.open=false;if(mode==='full'){confirmBox.hidden=false;$('museTitleCancel').focus();return;}hide();app.launch(mode);}
  $('museStart').addEventListener('click',()=>request('resume'));
  $('museFresh').addEventListener('click',()=>request('fresh'));
  $('museFull').addEventListener('click',()=>request('full'));
  $('museTitleCancel').addEventListener('click',()=>{confirmBox.hidden=true;$('museFull').focus();});
  $('museTitleConfirmYes').addEventListener('click',()=>{if(app){confirmBox.hidden=true;app.fullReset();}});
  $('musePoseTap').addEventListener('click',()=>{if(!series.open)setPose(cheerfulDefault()?(pose==='cheer'?'jump':'cheer'):(pose==='lookback'?'normal':'lookback'));});
  badge.addEventListener('click',()=>{
    if(!paid)return;
    const cycle=['lookback','cheer','jump','normal'];const next=cycle[(cycle.indexOf(pose)+1)%cycle.length];setPose(next);playVoice(next);badge.classList.remove('is-sparkling');void badge.offsetWidth;badge.classList.add('is-sparkling');
  });
  document.addEventListener('click',e=>{if(series.open&&!series.contains(e.target))series.open=false;});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!confirmBox.hidden){confirmBox.hidden=true;$('museFull').focus();}else if(series.open){series.open=false;$('museSeriesToggle').focus();}}});
  window.museTitleController={
    ready:function(config){
      app=config;paid=config.paid===true;badge.hidden=!paid;syncVoice();
      let skip=false;try{skip=sessionStorage.getItem('museTitleSkipOnce')==='1';sessionStorage.removeItem('museTitleSkipOnce');}catch(e){}
      try{const q=new URLSearchParams(location.search);if(q.has('mode')||q.has('region'))skip=true;}catch(e){}
      if(!skip){show();const pending=pendingMode;pendingMode=null;if(pending)request(pending);}else{pendingMode=null;hide();}
      // Preload only accessible artwork; do not display paid variants in the trial.
      (paid?['normal','cheer','jump']:['normal']).forEach(p=>{const i=new Image();i.src=paths[p];});
    },
    show:show,hide:hide
  };
})();
