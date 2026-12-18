(function(){
  'use strict';
  const $=id=>document.getElementById(id);
  const screen=$('museTitle'),art=$('museTitleArt'),badge=$('musePaidBadge'),series=$('museSeries'),status=$('museTitleStatus'),confirmBox=$('museTitleConfirm');
  const paths={lookback:'title-lookback.webp?v=20261219-2',normal:'title-normal.webp',cheer:'title-cheer.webp',jump:'title-jump.webp'};
  let app=null,pose='lookback',paid=false,loadingPose=0;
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
  function mainWrap(){return document.querySelector('.wrap');}
  function show(){
    const wrap=mainWrap();if(wrap){wrap.setAttribute('data-muse-title-hidden','');wrap.setAttribute('inert','');}
    document.documentElement.classList.add('muse-title-open');
    screen.hidden=false;series.open=false;confirmBox.hidden=true;badge.hidden=!paid;showStatus('');
    setPose('lookback');
  }
  function hide(){
    const wrap=mainWrap();if(wrap){wrap.removeAttribute('data-muse-title-hidden');wrap.removeAttribute('inert');}
    document.documentElement.classList.remove('muse-title-open');
    screen.hidden=true;series.open=false;confirmBox.hidden=true;showStatus('');
    window.scrollTo(0,0);
  }
  function request(mode){if(!app)return;showStatus('');series.open=false;if(mode==='full'){confirmBox.hidden=false;$('museTitleCancel').focus();return;}hide();app.launch(mode);}
  $('museStart').addEventListener('click',()=>request('resume'));
  $('museFresh').addEventListener('click',()=>request('fresh'));
  $('museFull').addEventListener('click',()=>request('full'));
  $('museTitleCancel').addEventListener('click',()=>{confirmBox.hidden=true;$('museFull').focus();});
  $('museTitleConfirmYes').addEventListener('click',()=>{if(app){confirmBox.hidden=true;app.fullReset();}});
  $('musePoseTap').addEventListener('click',()=>{if(!series.open)setPose(pose==='lookback'?'normal':'lookback');});
  badge.addEventListener('click',()=>{
    if(!paid)return;
    const cycle=['lookback','cheer','jump','normal'];setPose(cycle[(cycle.indexOf(pose)+1)%cycle.length]);badge.classList.remove('is-sparkling');void badge.offsetWidth;badge.classList.add('is-sparkling');
  });
  document.addEventListener('click',e=>{if(series.open&&!series.contains(e.target))series.open=false;});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'){if(!confirmBox.hidden){confirmBox.hidden=true;$('museFull').focus();}else if(series.open){series.open=false;$('museSeriesToggle').focus();}}});
  window.museTitleController={
    ready:function(config){
      app=config;paid=config.paid===true;badge.hidden=!paid;
      let skip=false;try{skip=sessionStorage.getItem('museTitleSkipOnce')==='1';sessionStorage.removeItem('museTitleSkipOnce');}catch(e){}
      try{const q=new URLSearchParams(location.search);if(q.has('mode')||q.has('region'))skip=true;}catch(e){}
      if(!skip)show();else hide();
      // Preload only accessible artwork; do not display paid variants in the trial.
      (paid?['normal','cheer','jump']:['normal']).forEach(p=>{const i=new Image();i.src=paths[p];});
    },
    show:show,hide:hide
  };
})();
