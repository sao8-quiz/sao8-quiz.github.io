/* Title interactions, attached before the large game bundle is parsed. */
(function(){
  'use strict';
  const $ = id => document.getElementById(id);
  const screen=$('sanaTitle'), start=$('sanaStart'), badge=$('sanaPaidBadge'), voice=$('sanaTitleVoice'), look=$('sanaTitleLookback'), wink=$('sanaTitleWink'), status=$('sanaTitleStatus'), series=$('sanaSeries');
  let app=null, pending=null, paid=false, lookback=false, enabled=false, audio=null, winkTimer=0, winkEnd=0;
  const poseKey='japan47_sana_title_pose', voiceKey='japan47_sana_title_voice';
  try{lookback=localStorage.getItem(poseKey)==='lookback';enabled=localStorage.getItem(voiceKey)==='on';}catch(e){}
  function remember(key,value){try{localStorage.setItem(key,value);}catch(e){}}
  function stopVoice(){if(audio){try{audio.pause();audio.currentTime=0;}catch(e){}audio=null;}}
  function stopWink(){clearTimeout(winkTimer);clearTimeout(winkEnd);wink.classList.remove('is-winking');}
  function scheduleWink(){
    stopWink();
    if(screen.hidden||lookback&&paid||document.hidden||window.matchMedia('(prefers-reduced-motion: reduce)').matches)return;
    winkTimer=setTimeout(function(){
      if(screen.hidden||document.hidden||lookback&&paid)return;
      wink.classList.add('is-winking');
      winkEnd=setTimeout(function(){wink.classList.remove('is-winking');scheduleWink();},650);
    },3300+Math.random()*3000);
  }
  function update(){
    badge.hidden=!paid;voice.hidden=!paid;look.hidden=!(paid&&lookback);
    badge.setAttribute('aria-pressed',String(paid&&lookback));
    voice.setAttribute('aria-pressed',String(enabled));
    voice.textContent=enabled?'🔊 ボイスON':'🔇 ボイスOFF';
    scheduleWink();
  }
  // Voice: 効果音ラボ (https://soundeffect-lab.info/sound/voice/line-girl1.html), 音枝優日.
  // Same recorded interaction voice family already used by Rock; never played in the quiz.
  function playVoice(){
    stopVoice();if(!paid||!enabled||screen.hidden||document.hidden||typeof Audio!=='function')return;
    try{audio=new Audio(lookback?'title-voice-laugh.mp3':'title-voice-shy.mp3');audio.volume=.65;let p=audio.play();if(p&&p.catch)p.catch(function(){});}catch(e){}
  }
  badge.addEventListener('click',function(){
    if(!paid)return;lookback=!lookback;remember(poseKey,lookback?'lookback':'normal');
    update();badge.classList.remove('is-sparkling');void badge.offsetWidth;badge.classList.add('is-sparkling');playVoice();
  });
  voice.addEventListener('click',function(){
    if(!paid)return;enabled=!enabled;remember(voiceKey,enabled?'on':'off');if(!enabled)stopVoice();update();
  });
  function request(mode){
    if(mode==='full'&&!window.confirm('本当に良いですか？ すべての学習記録・設定がリセットされます。購入解除は保持します。'))return;
    if(mode==='fresh'&&!window.confirm('学習記録は残したまま、すべてのクイズの進捗を最初からやり直しますか？'))return;
    if(!app){pending=mode;status.hidden=false;status.textContent='準備中です…';start.setAttribute('aria-busy','true');return;}
    pending=null;status.hidden=true;start.removeAttribute('aria-busy');stopWink();stopVoice();series.open=false;
    app.launch(mode);
  }
  start.addEventListener('click',()=>request('resume'));
  $('sanaFresh').addEventListener('click',()=>request('fresh'));
  $('sanaFull').addEventListener('click',()=>request('full'));
  document.addEventListener('visibilitychange',()=>{if(document.hidden){stopVoice();stopWink();}else scheduleWink();});
  window.addEventListener('pagehide',()=>{stopVoice();stopWink();});
  window.sanaTitleController={
    ready:function(config){
      app=config;paid=!!config.paid;if(!paid)lookback=false;update();
      if(pending){const m=pending;pending=null;status.hidden=true;start.removeAttribute('aria-busy');stopWink();stopVoice();series.open=false;app.launch(m);}
      else if(config.launchOnce){stopWink();stopVoice();app.launch('resume');}
    },
    hide:function(){screen.hidden=true;series.open=false;stopWink();stopVoice();},
    show:function(){screen.hidden=false;series.open=false;update();},
    resetSettings:function(){enabled=false;lookback=false;stopVoice();remember(voiceKey,'off');remember(poseKey,'normal');}
  };
})();
