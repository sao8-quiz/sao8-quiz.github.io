/* Character editions: result sharing and a downloadable commemorative card. */
(() => {
  'use strict';
  const editions = {
    'usa-muse': {name:'ミューちゃん', game:'全米50州地図クイズ', dark:'#102b68', light:'#285bb0', gold:'#ffda80', arts:['icon-512.png'], unit:'州'},
    'japan-sana': {name:'サナちゃん', game:'日本全国47都道府県地図クイズ', dark:'#702744', light:'#c35d7e', gold:'#ffdfb4', arts:['icon-512.png'], unit:'都道府県'},
    'europe-rock': {name:'ロックちゃん', game:'ヨーロッパ地図クイズ', dark:'#311347', light:'#7742a5', gold:'#ffd879', arts:['icon-512.png'], unit:'か国'},
    'asia-deep': {name:'ディープちゃん', game:'アジア地図クイズ', dark:'#10244e', light:'#286a80', gold:'#ffe095', arts:['deep-wink-512.png'], unit:'の国・地域'}
  };
  const path = location.pathname.split('/')[1], ed = editions[path];
  const ko = path!=='asia-deep' && location.pathname.endsWith('/en.html') && new URLSearchParams(location.search).get('lang')==='ko';
  const esGame={
 "usa-muse": "Los 50 estados de EE. UU.",
 "japan-sana": "Japón · 47 prefecturas",
 "europe-rock": "Europa · 49 países",
 "asia-deep": "Asia · 30 países y regiones"
}[path];
  const es = !!ed && location.pathname.endsWith('/en.html') && new URLSearchParams(location.search).get('lang')==='es';
  const en = !!window.QuizLocale || es || ko || document.documentElement.lang === 'en';
  const locale=new URLSearchParams(location.search).get('lang');
  const cn=locale==='zh-CN'&&!en;
  const tw = !!ed && !en && (cn||locale==='zh-TW');
  if(tw){
    const [name,game,unit,place]={
      'japan-sana':['紗奈','日本47都道府縣地圖測驗','個都道府縣','日本'],
      'usa-muse':['繆','美國50州地圖測驗','州','美國'],
      'europe-rock':['洛克','歐洲地圖測驗','國','歐洲'],
      'asia-deep':['蒂普','亞洲地圖測驗','個國家與地區','亞洲']
    }[path];
    Object.assign(ed,{name,game,unit,place});
  }
  if (en && ed) {
    const [name, game, unit, tag] = {
      'usa-muse':['Mu','USA 50 States Map Quiz','states','USA'],
      'japan-sana':['Sana','Japan Map Quiz','prefectures','Japan'],
      'europe-rock':['Rock','Europe Map Quiz','countries','Europe'],
      'asia-deep':['Deep','Asia Map Quiz','countries and regions','Asia']
    }[path];
    Object.assign(ed, {name,game,unit,tag});
  }
  if(ko&&ed){
    const [name,game,unit]={
      'usa-muse':['뮤','미국 50개 주 지도 퀴즈','개 주'],
      'japan-sana':['사나','일본 47개 도도부현 지도 퀴즈','개 도도부현'],
      'europe-rock':['록','유럽 지도 퀴즈','개국']
    }[path];
    Object.assign(ed,{name,game,unit});
  }
  const card = document.getElementById('completeCard');
  if (!ed || !card || card.querySelector('[data-clear-share]')) return;
  const canonical = 'https://sao8-quiz.github.io/' + path + (['pt-BR','fr','de','it','id','vi'].includes(locale)?'/en.html?lang='+locale:es ? '/en.html?lang=es' : ko ? '/en.html?lang=ko' : en ? '/en.html' : tw ? '/?lang='+locale : '/');
  const get = id => document.getElementById(id);
  const txt = id => (get(id)?.textContent || '').trim();
  const labels = es ? {typing:'Escribir',kana:'Orden alfabético',capitalRandom:'Capitales',capitalKana:'Capitales A–Z',capitalWeak:'Repaso de capitales',capitalReverse:'Buscar capitales',random:'Al azar',regional:'Por regiones',regionOrder:'Por regiones',alpha:'Orden alfabético',weak:'Repaso',silhouette:'Siluetas',flag:'Banderas',capital:'Capitales',reverseEasy:'Buscar · Nivel 1',reverseBlock:'Buscar · Nivel 2',reverseMid:'Buscar · Nivel 3',reverse:'Buscar · Nivel 4'} : ko ? {regionOrder:'지역순',alpha:'ABC순',capital:path==='usa-muse'?'주도':'수도',random:'무작위',regional:'지역순',typing:'직접 입력',silhouette:'윤곽',flag:'깃발',reverseEasy:'찾기 Lv.1',reverseBlock:'찾기 Lv.2',reverseMid:'찾기 Lv.3',reverse:'찾기 Lv.4',kana:'ABC순',weak:'복습',capitalRandom:'소재지 무작위',capitalKana:'소재지 ABC순',capitalWeak:'소재지 복습',capitalReverse:'소재지 찾기'} : tw ? {regionOrder:'依地區',alpha:'ABC順序',capital:'州首府',random:'隨機',regional:'依地區',typing:'輸入漢字',silhouette:'看輪廓',flag:'旗幟',reverseEasy:'找位置 Lv.1',reverseBlock:'找位置 Lv.2',reverseMid:'找位置 Lv.3',reverse:'找位置 Lv.4',kana:'五十音',weak:'易錯題',capitalRandom:'首府隨機',capitalKana:'首府五十音',capitalWeak:'易錯首府',capitalReverse:'首府找位置'} : en ? {
    random:'Random',regional:'By region',regionOrder:'By region',typing:'Typing',silhouette:'Silhouettes',
    flag:path==='usa-muse'?'State flags':path==='japan-sana'?'Prefectural flags':'Flags',
    reverseEasy:'Reverse Quiz Lv.1',reverseBlock:'Reverse Quiz Lv.2',reverseMid:'Reverse Quiz Lv.3',reverse:'Reverse Quiz Lv.4',
    alpha:'A–Z',kana:path==='usa-muse'?'A–Z (JP)':'A–Z',weak:'Review',capitalRandom:'Prefectural capitals',
    capitalKana:'Capitals A–Z',capitalWeak:'Capitals review',capitalReverse:'Find the capital',capital:'State capitals'
  } : {random:'ランダム',regional:'地域順',regionOrder:'地域順',typing:'漢字入力',silhouette:'シルエット',flag:path==='usa-muse'?'州旗':path==='japan-sana'?'県旗':'国旗',reverseEasy:'逆引き Lv.1',reverseBlock:'逆引き Lv.2',reverseMid:'逆引き Lv.3',reverse:'逆引き Lv.4',alpha:'ABC順',kana:'50音順',weak:'苦手復習',capitalRandom:'県庁所在地・ランダム',capitalKana:'県庁所在地・50音順',capitalWeak:'苦手県庁所在地',capitalReverse:'県庁所在地・逆引き',capital:'州都'};
  function readSana(mode) {
    try { return JSON.parse(localStorage.getItem('jpq_state_v1') || '{}').states?.[mode]; } catch (_) { return null; }
  }
  // USA and Japan originally tracked mistakes but not elapsed time. Track new
  // quiz runs only, without altering the game's saved progress or other apps.
  const timedEdition=path==='usa-muse'||path==='japan-sana';
  const specialEdition=path==='europe-rock'||path==='asia-deep'||timedEdition;
  const museTimingKey=path==='japan-sana'?'sana_clear_timing_v1':'muse_clear_timing_v1';
  let museTiming={runs:{},bests:{}}, museRunning=null, museClock=0, museLastSave='';
  if(timedEdition) {
    try { const saved=JSON.parse(localStorage.getItem(museTimingKey)||'{}'); if(saved.runs&&saved.bests)museTiming=saved; } catch(_) {}
    museClock=performance.now();
  }
  function museState(mode) {
    if(path==='japan-sana')return readSana(mode)||null;
    try { return JSON.parse(localStorage.getItem('museDemo_usq_state_v6')||'{}').states?.[mode] || null; } catch(_) { return null; }
  }
  function museContext() {
    const mode=document.querySelector('.mode-btn[data-mode].active, [data-mode].active')?.dataset.mode;
    if(!mode || ['alpha','kana','autoTour','capitalKana'].includes(mode))return null;
    const selet=get('reverseRegionSelect');
    const region=/^reverse/.test(mode)&&selet?.value&&selet.value!=='all'&&!selet.disabled?selet.value:'';
    const state=museState(mode);
    const progress=state?Number(state.correct||0)+Number(state.wrong||0)+Number(state.idx||0):0;
    const complete=!!(state?.queue?.length&&(Number(state.idx)>=state.queue.length||Object.keys(state.answered||{}).length>=Number(state.total||50)));
    return {mode,region,key:mode+':'+region,state,progress,complete};
  }
  function museFingerprint(state) {
    return state?JSON.stringify([state.queue,state.correct,state.wrong,state.total,Object.keys(state.answered||{}).sort()]):'';
  }
  function persistMuseTiming() { try{const value=JSON.stringify(museTiming);if(value!==museLastSave){localStorage.setItem(museTimingKey,value);museLastSave=value;}}catch(_){} }
  function museTick() {
    if(!timedEdition)return;
    const now=performance.now();
    if(museRunning&&museTiming.runs[museRunning]&&!museTiming.runs[museRunning].done) {
      museTiming.runs[museRunning].elapsed+=Math.max(0,Math.min(now-museClock,1500));
    }
    museClock=now;museRunning=null;
    const ctx=museContext(), title=get(path==='japan-sana'?'sanaTitle':'museTitle');
    const titleOpen=path==='japan-sana'?!!document.querySelector('.wrap[data-sana-title-hidden]'):(title&&!title.hidden&&getComputedStyle(title).display!=='none');
    if(!ctx||titleOpen||document.documentElement.classList.contains('muse-title-boot')||document.visibilityState==='hidden'){persistMuseTiming();return;}
    const shown=card.classList.contains('show');
    let run=museTiming.runs[ctx.key];
    const fingerprint=museFingerprint(ctx.state);
    if(!run||ctx.progress<run.progress||(run.done&&(!ctx.complete||run.fingerprint!==fingerprint))) {
      run=museTiming.runs[ctx.key]={id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,9),elapsed:0,valid:ctx.progress===0,progress:ctx.progress,done:false};
    }
    run.progress=ctx.progress;
    if(shown&&ctx.complete&&!run.done) {
      run.done=true;run.fingerprint=fingerprint;
      run.seconds=run.valid&&run.elapsed>=500?Math.max(1,Math.round(run.elapsed/1000)):null;
      run.best=false;run.updated=false;
      if(run.seconds!==null&&Number(ctx.state?.wrong)===0&&ctx.mode!=='weak'&&ctx.mode!=='capitalWeak') {
        const bestKey=ctx.key+':'+ctx.state.total,previous=museTiming.bests[bestKey];
        if(previous==null||run.seconds<previous){
          museTiming.bests[bestKey]=run.seconds;run.best=true;run.updated=previous!=null;
        }
      }
    } else if(!shown&&!run.done&&!ctx.complete&&!get('feedback')?.classList.contains('show')) {
      museRunning=ctx.key;
    }
    persistMuseTiming();
  }
  function museOutcome(mode,region) {
    if(!timedEdition)return null;
    museTick();
    const state=museState(mode),run=museTiming.runs[mode+':'+region];
    return run?.done&&run.fingerprint===museFingerprint(state)?run:null;
  }
  function result() {
    const active = document.querySelector('.mode-btn[data-mode].active, [data-mode].active');
    const key = active?.dataset.mode || '';
    const label = labels[key] || active?.textContent.trim() || (en && 'Map Quiz') || txt('completeTitle').replace(/終了[！!]?$/, '') || '地図クイズ';
    const study = ['alpha','kana','capitalKana'].includes(key);
    const score = (txt('finalScore') || txt('completeScore')).match(/(\d+)\s*\/\s*(\d+)/);
    if (!score || Number(score[2]) < 1) return null;
    const detail = txt('completeDetail'), accuracy = txt('finalAccuracy');
    const reg = get('reverseRegionSelect');
    const region = /^reverse/.test(key) && reg?.value && reg.value !== 'all' && !reg.disabled
      ? reg.options[reg.selectedIndex]?.textContent.trim() || '' : '';
    const mode = label + (region ? (en ? ' ('+region+')' : '（'+region+'）') : '');
    let miss = null, time = '';
    if (!study) {
      const mm = (detail + ' ' + accuracy).match(en ? /(?:mistakes|misses|erros|erreurs|fehler|errores|오답)\s*:?\s*(\d+)/i : /(?:答[錯错](?:次[數数]\s*[:：])?\s*|ミス\s*|間違えた回数\s*[:：]\s*)(\d+)/);
      if (mm) miss = Number(mm[1]);
      else if (en ? /no mistakes|sin errores|모두 정답/i.test(accuracy) : /全部答对|全部答對|一度も間違えませんでした/.test(accuracy)) miss = 0;
      else if (path === 'japan-sana') {
        const saved = readSana(key);
        if (Number.isInteger(saved?.wrong) && saved.wrong >= 0) miss = saved.wrong;
        else if (get('sanaPerfect') && !get('sanaPerfect').hidden) miss = 0;
      }
      const tm = detail.match(en ? /(?:Time|Tempo|Temps|Zeit|Tiempo|시간)\s+(\d+:\d{2})/i : /(?:タイム|用時|用时)\s*(\d+分\s*\d+秒)/);
      if (tm && tm[1]!=='0:00' && !/^0分\s*0秒$/.test(tm[1])) time = tm[1];
    }
    const museRun=timedEdition&&!study?museOutcome(key,region?reg.value:''):null;
    if(museRun?.seconds!=null){const sec=museRun.seconds;time=en?Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0'):Math.floor(sec/60)+'分'+(sec%60)+'秒';}
    if(window.QuizLocale){
      const {word,translate,title}=window.QuizLocale;
      const best=!study&&miss===0&&(/personal best|novo recorde|record personnel|persönlicher rekord/i.test(detail)||!!museRun?.best);
      const count=score[2]+' '+word('perguntas','questions','Fragen');
      const metrics=[time&&translate('Time')+': '+time,miss!==null&&(miss===0?translate('No mistakes!'):translate('Mistakes')+': '+miss),best&&translate('Personal best!')].filter(Boolean);
      const message=[title+' · '+word('Concluído!','Terminé !','Geschafft!'),translate(mode)+' · '+count,...metrics,'#MapQuiz'].join('\n');
      return {mode:translate(mode),count,metrics,message,study,miss,best,key,regionValue:region?reg.value:''};
    }
    if(ko){
      const best=!study&&miss===0&&(/personal best!|최고 기록(?: 경신)?!/i.test(detail)||!!museRun?.best);
      const count=score[2]+(key.startsWith('capital')?'문제':ed.unit);
      const metrics=[time&&'시간 '+time,miss!==null&&(miss===0?'모두 정답!':'오답 '+miss+'개'),best&&'최고 기록 경신!'].filter(Boolean);
      const message=[ed.game+(study?' 학습 완료!':' 도전 완료!'),mode+' · '+count,...metrics,'함께 도전해 보세요!','#지도퀴즈 #지리 #'+ed.name].join('\n');
      return {mode,count,metrics,message,study,miss,best,key,regionValue:region?reg.value:''};
    }
    if(es){
      const best=!study&&miss===0&&(/personal best!|récord personal/i.test(detail)||!!museRun?.best);
      const count=score[2]+(key.startsWith('capital')?' preguntas':' '+({'usa-muse':'estados','japan-sana':'prefecturas','europe-rock':'países','asia-deep':'lugares'}[path]));
      const metrics=[time&&'Tiempo '+time,miss!==null&&(miss===0?'¡Sin errores!':'Errores: '+miss),best&&'¡Récord personal!'].filter(Boolean);
      const message=[esGame+' · '+(study?'¡Terminé el repaso':'¡Completé el mapa')+' con '+ed.name+'!',mode+' · '+count,...metrics,'¿Te animas a jugar?','#Geografía #'+ed.name].join('\n');
      return {mode,count,metrics,message,study,miss,best,key,regionValue:region?reg.value:''};
    }
    if (en) {
      const best = !study && miss===0 && (/personal best!/i.test(detail)||!!museRun?.best);
      const count = score[2]+' '+(key.startsWith('capital') ? 'questions' : ed.unit);
      const metrics = [time && 'Time: '+time, miss!==null && (miss===0?'No mistakes!':'Mistakes: '+miss), best && 'Personal best!'].filter(Boolean);
      const title = (study?'I finished studying the ':'I completed the ')+ed.game+' with '+ed.name+'!';
      const message = [title,'Mode: '+mode,count,...metrics,study?'Try it for free!':'Can you beat my score?', '#MapQuiz #Geography #'+ed.tag+' #'+ed.name+'Chan'].join('\n');
      return {mode,count,metrics,message,study,miss,best,key,regionValue:region ? reg.value : ''};
    }
    const best = !study && miss===0 && (/刷新个人记录|刷新個人紀錄|自己ベスト(?:更新|記録)/.test(detail)||!!museRun?.best);
    if(tw){
      const count=score[2]+(key.startsWith('capital')?'題':ed.unit);
      const metrics=[time&&'用時 '+time,miss!==null&&(miss===0?'全部答對！':'答錯 '+miss+' 次'),best&&'個人最佳紀錄！'].filter(Boolean);
      const message=['我和'+ed.name+'一起完成了「'+ed.game+'」！','模式：'+mode,'範圍：'+count,...metrics,'#地圖測驗 #'+ed.place+'旅遊 #'+ed.name].join('\n');
      return {mode,count,metrics,message:cn&&window.quizHans?window.quizHans(message):message,study,miss,best,key,regionValue:region?reg.value:''};
    }
    const count = score[2] + (key.startsWith('capital') ? '問' : ed.unit);
    const metrics = [time && 'タイム '+time, miss!==null && (miss===0?'ノーミス達成！':'ミス '+miss+'回'), best && '自己ベスト！'].filter(Boolean);
    const title = ed.name+'と「'+ed.game+'」を'+(study?'学習完了！':'クリア！');
    const message = [title, 'モード：'+mode, '対象：'+count, ...metrics, '#地図クイズ #'+ed.name].join('\n');
    return {mode, count, metrics, message, study, miss, best, key, regionValue:region ? reg.value : ''};
  }
  const style = document.createElement('style');
  style.textContent = `
    [data-clear-share]{width:100%;max-width:560px;display:grid;gap:7px;margin:6px auto;box-sizing:border-box}
    [data-clear-share] .cs-row{display:grid;grid-template-columns:1fr 1fr;gap:7px;align-items:stretch}
    [data-clear-share] button,[data-clear-share] a.cs-button{font:700 13px/1.35 system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:40px;box-sizing:border-box;padding:8px 6px;border-radius:8px;border:1px solid #b88f44;cursor:pointer;text-align:center;text-decoration:none;color:#fff;background:${ed.dark};margin:0;max-width:none;width:100%}
    [data-clear-share] a.cs-x{background:#151515;border-color:#555}
    [data-clear-share] a.cs-x[aria-busy=true]{opacity:.65}
    [data-clear-share] .cs-fallback{display:flex;gap:7px;justify-content:center;flex-wrap:wrap}
    [data-clear-share] .cs-fallback a,[data-clear-share] .cs-fallback button{width:auto;flex:1;min-width:120px}
    [data-clear-share] button:disabled{opacity:.6;cursor:default}
    [data-clear-share] .cs-panel{display:grid;gap:8px}
    [data-clear-share] .cs-panel[hidden],[data-clear-share] [hidden]{display:none!important}
    [data-clear-share] img{width:100%;height:auto;max-width:100%;display:block;border-radius:8px}
    [data-clear-share] .cs-status{white-space:pre-line;font:12px/1.5 system-ui,sans-serif;color:inherit;margin:0;text-align:center}
    [data-clear-share] .cs-panel .cs-row{grid-template-columns:1fr 1fr}
  `;
  document.head.append(style);
  const wrap = document.createElement('section');
  wrap.dataset.clearShare = '1';
  wrap.setAttribute('aria-label',en?'Share your results':'クリア結果の共有');
  wrap.innerHTML = '<div class="cs-row"><a class="cs-button cs-x" target="_blank" rel="noopener noreferrer">𝕏 画像付きでシェア</a><button type="button" class="cs-photo" aria-expanded="false">📷 クリア記念画像</button></div><p class="cs-status" role="status" aria-live="polite"></p><div class="cs-fallback" hidden><a class="cs-button cs-direct" target="_blank" rel="noopener noreferrer">Xを開く</a><button class="cs-download" type="button">画像を保存してXを開く</button></div><div class="cs-panel" hidden><img alt="キャラクター入りクリア記念画像" hidden><div class="cs-row"><a class="cs-button cs-save" download hidden>画像を保存</a><button type="button" class="cs-native" hidden>画像を共有</button></div></div>';
  const x = wrap.querySelector('.cs-x'), photo = wrap.querySelector('.cs-photo'), panel = wrap.querySelector('.cs-panel'), preview = panel.querySelector('img'), save = wrap.querySelector('.cs-save'), native = wrap.querySelector('.cs-native'), status = wrap.querySelector('.cs-status');
  const fallback=wrap.querySelector('.cs-fallback'), direct=wrap.querySelector('.cs-direct'), download=wrap.querySelector('.cs-download');
  if (en) {
    x.textContent='𝕏 Share with image';
    photo.textContent='📷 Result card';
    direct.textContent='Open X';
    download.textContent='Save image and open X';
    preview.alt=ed.game+' result card';
    save.textContent='Save image';
    native.textContent='Share image';
  }
  const old = get('xShareBtn');
  // The old score-only X button is replaced only in the four character editions.
  if (old) { old.before(wrap); old.hidden = true; old.style.display='none'; }
  else { const support = card.querySelector('.support-link'); if (support) support.before(wrap); else card.append(wrap); }
  let file = null, imageURL = '', signature = '', generation = 0, preparing = null, failed = false, artChoice = null, shareBusy = false;
  const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent || '') || (navigator.maxTouchPoints > 1 && /Mac/i.test(navigator.platform || '')) || !!window.matchMedia?.('(pointer: coarse)').matches;
  function publicURL(r) { const url=new URL(canonical); url.searchParams.set('utm_source','x');url.searchParams.set('utm_medium','share');url.searchParams.set('utm_campaign','clear'); if(path!=='japan-sana'&&r.regionValue)url.searchParams.set('region',r.regionValue); return url.href; }
  function href(r) { return 'https://x.com/intent/tweet?text='+encodeURIComponent(r.message)+'&url='+encodeURIComponent(publicURL(r)); }
  function syncLink() {
    const r = result(); if (r) { x.href=href(r); direct.href=x.href; } else { x.removeAttribute('href'); direct.removeAttribute('href'); }
    return r;
  }
  function payload(r) { return {files:[file],text:r.message+'\n'+publicURL(r)}; }
  function canNative(r) { try { return !!(file && navigator.share && navigator.canShare?.(payload(r))); } catch (_) { return false; } }
  function canCopy() { return !!(navigator.clipboard?.write && typeof ClipboardItem === 'function' && (!ClipboardItem.supports || ClipboardItem.supports('image/png'))); }
  function guidance(r) {
    if (mobile && canNative(r)) return (en?'Choose X to share your result and image.\nOn iPhone, swipe left through the apps and tap “More” if X is missing.':'共有先でXを選ぶと画像付きで投稿できます。\nXが見つからない場合は、共有先を左にスワイプして『その他』から選択してください。');
    if (canCopy()) return (en?'The image will be copied. Paste it into X with Ctrl+V (⌘+V on Mac).':'画像をコピーしてXを開きます。投稿欄でCtrl+V（Macは⌘+V）を押してください。');
    if (canNative(r)) return (en?'Choose X to share your image.':'共有先でXを選択してください。');
    return (en?'Save the image and attach it to your post on X.':'画像を保存してXを開きます。投稿欄で保存した画像を添付してください。');
  }
  function openX(r) {
    direct.href=href(r); fallback.hidden=false;direct.hidden=false;
    try {
      const tab=window.open('about:blank','_blank');
      if(tab){tab.opener=null;tab.location.replace(direct.href);return true;}
    } catch (_) {}
    status.textContent+=(en?' If X does not open, tap “Open X”.':' Xが開かなければ「Xを開く」を押してください。');
    return false;
  }
  function saveAndOpen(r) {
    if (file) { panel.hidden=false;photo.setAttribute('aria-expanded','true');save.click();status.textContent=(en?'Attach the saved image to your post on X.':'保存した画像をXの投稿欄に添付してください。'); }
    else status.textContent=(en?'Image unavailable. Sharing text only.':'画像の準備ができていません。今回は文章のみ共有します。');
    fallback.hidden=false;direct.hidden=false;download.hidden=!file;
    openX(r);
  }
  function shareNative(r) {
    shareBusy=true;
    try {
      Promise.resolve(navigator.share(payload(r))).then(()=>{
        shareBusy=false;status.textContent=(en?'Check your image and post text in X.':'共有先でXを選び、画像と投稿文を確認してください。');
      },e=>{
        shareBusy=false;
        if(e?.name==='AbortError'){status.textContent=guidance(r);return;}
        fallback.hidden=false;direct.hidden=true;download.hidden=false;
        status.textContent=(en?'Image sharing is unavailable. Save the image and open X.':'画像付き共有が利用できませんでした。画像を保存してXを開けます。');
      });
    } catch (_) { shareBusy=false;fallback.hidden=false;direct.hidden=true;download.hidden=false;status.textContent=(en?'Save the image and open X.':'画像を保存してXを開いてください。'); }
  }
  x.addEventListener('click', e => {
    e.preventDefault();
    const r = syncLink(); if (!r || shareBusy) return;
    if (!file || signature!==JSON.stringify(r)) {
      if (failed && signature===JSON.stringify(r)) { status.textContent=(en?'Image unavailable. Tap “Result card” to retry or open X to share text only.':'画像の準備に失敗しました。記念画像から再試行するか、文章のみ共有できます。');fallback.hidden=false;direct.hidden=false;download.hidden=true;return; }
      prepare(r);return;
    }
    try { window.gtag?.('event','share',{method:'x',content_type:'quiz_result',item_id:path}); } catch (_) {}
    fallback.hidden=true;
    if (mobile && canNative(r)) { shareNative(r);return; }
    if (canCopy()) {
      shareBusy=true;
      let write;
      try { write=navigator.clipboard.write([new ClipboardItem({'image/png':file})]); }
      catch (_) { shareBusy=false;saveAndOpen(r);return; }
      Promise.resolve(write).then(()=>{
        shareBusy=false;status.textContent=(en?'Image copied! Paste it into X with Ctrl+V (⌘+V on Mac).':'画像をコピーしました。Xの投稿欄でCtrl+V（Macは⌘+V）を押してください。');
        download.hidden=false;openX(r);
      },()=>{
        shareBusy=false;fallback.hidden=false;direct.hidden=true;download.hidden=false;
        status.textContent=(en?'Could not copy the image. Save it and open X instead.':'画像のコピーが許可されませんでした。画像を保存してXを開けます。');
      });
    } else if (canNative(r)) shareNative(r);
    else saveAndOpen(r);
  });
  download.addEventListener('click',()=>{const r=syncLink();if(r)saveAndOpen(r);});
  function reset() {
    generation++; file=null; signature='';preparing=null;failed=false;artChoice=null;shareBusy=false;
    if (imageURL) URL.revokeObjectURL(imageURL);
    imageURL=''; preview.removeAttribute('src');preview.hidden=true;save.hidden=true;save.removeAttribute('href');native.hidden=true;status.textContent='';
    fallback.hidden=true;panel.hidden=true;photo.setAttribute('aria-expanded','false');x.removeAttribute('aria-busy');
  }
  function rounded(ctx,x,y,w,h,r) {
    ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
  }
  function fit(ctx,s,x,y,size,max,bold=true) {
    if(cn&&window.quizHans)s=window.quizHans(s);
    do {ctx.font=(bold?'bold ':'')+size+'px "Hiragino Sans","Yu Gothic",Meiryo,"Noto Sans CJK JP","Noto Sans JP",system-ui,sans-serif';size-=2;} while(ctx.measureText(s).width>max && size>16);
    ctx.fillText(s,x,y);
  }
  function loadArt(selected = artChoice || ed.arts[0]) {
    return new Promise((resolve,reject)=>{
      const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('image'));
      img.src=new URL(selected,canonical).href;
    });
  }
  // Rock's special clear cards. Store the selection for the completed run so
  // reopening the result or retrying a failed image fetch does not reroll it.
  const specialArt = {normal:'clear-normal.webp',perfect:'clear-perfect.webp',best:'clear-best.webp',secret:'clear-secret.webp',christmas:'clear-christmas.webp'};
  function specialVariant(r) {
    const key=r.key+':'+r.regionValue;
    const storage=path==='asia-deep'?'deep_clear_card_choices_v1':path==='japan-sana'?'sana_clear_card_choices_v1':path==='usa-muse'?'muse_clear_card_choices_v1':'rock_clear_card_choices_v1';
    let memo={}, fingerprint='';
    try {
      const muse=timedEdition;
      const state=muse?museState(r.key):JSON.parse(localStorage.getItem(path==='asia-deep'?'deep_saq_state_v1':'rock_wq_state_v1')||'{}')[r.key];
      if(muse&&state&&Array.isArray(state.queue)&&(state.idx>=state.queue.length||Object.keys(state.answered||{}).length>=Number(state.total||50))) {
        const run=museOutcome(r.key,r.regionValue);
        fingerprint=JSON.stringify([museFingerprint(state),run?.id||'legacy']);
      } else if(!muse&&state&&Array.isArray(state.queue)&&state.idx>=state.queue.length)
        fingerprint=JSON.stringify([state.queue,state.idx,state.timeMs,state.miss,state.total]);
      memo=JSON.parse(localStorage.getItem(storage)||'{}')||{};
      if(fingerprint && memo[key]?.fingerprint===fingerprint && Object.prototype.hasOwnProperty.call(specialArt,memo[key].variant))return memo[key].variant;
    } catch (_) {}
    const now=new Date(), roll=Math.random();
    const christmas=now.getMonth()===11 && now.getDate()>=20 && now.getDate()<=25;
    const updated=r.best && (timedEdition?!!museOutcome(r.key,r.regionValue)?.updated:(en?/new personal best!/i:/自己ベスト更新！/).test(txt('completeDetail')));
    const variant=r.study?'normal':roll<.03?'secret':christmas&&roll<.23?'christmas':updated?'best':r.miss===0?'perfect':'normal';
    if(fingerprint) {
      try { memo[key]={fingerprint,variant};localStorage.setItem(storage,JSON.stringify(memo)); } catch (_) {}
    }
    return variant;
  }
  function makeSpecialCard(r,img,variant) {
    // Preserve the approved art's aspect ratio and provide a 1.9:1 social card.
    const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=630;
    const c=canvas.getContext('2d');if(!c)throw Error('canvas');
    const w=1160,h=w*img.height/img.width,x=20,y=(584-h)/2+5;
    const backdrop=c.createLinearGradient(0,0,1200,630);
    backdrop.addColorStop(0,path==='asia-deep'?'#061535':path==='japan-sana'?'#410419':path==='usa-muse'?'#061744':'#180d29');backdrop.addColorStop(1,path==='asia-deep'?'#155566':path==='japan-sana'?'#8e294e':path==='usa-muse'?'#153e8d':'#3b1e53');c.fillStyle=backdrop;c.fillRect(0,0,1200,630);
    c.strokeStyle='#e8c46a';c.lineWidth=2;rounded(c,8,8,1184,614,12);c.stroke();
    c.drawImage(img,x,y,w,h);
    c.textBaseline='middle';
    if(en) {
      // Replace only the Japanese heading area; preserve the character illustration.
      const left=x+11, top=y+11, width=w*.54-11, hh=h-22;
      const mask=c.createLinearGradient(left,0,left+width,0);
      const maskColor=path==='asia-deep'?'#071939':path==='japan-sana'?'#4b081f':path==='usa-muse'?'#071e61':'#28152e';mask.addColorStop(0,maskColor);mask.addColorStop(.88,maskColor);mask.addColorStop(1,maskColor+'00');
      c.fillStyle=mask;c.fillRect(left,top,width,hh);
      c.fillStyle='#ffe39a';
      fit(c,window.QuizLocale?window.QuizLocale.title:es?'¡Viaja con '+ed.name+'!':ko?ed.name+'의 지도 여행':path==='asia-deep'?'Travel with Deep!':path==='japan-sana'?'Travel with Sana!':path==='usa-muse'?'Travel with Mu!':'Travel with Rock!',x+w*.075,y+h*.11,32,w*.36);
      fit(c,window.QuizLocale?window.QuizLocale.game:es?esGame:ko?ed.game:path==='asia-deep'?'Asia Map Quiz':path==='japan-sana'?'Japan 47 Prefectures Map Quiz':path==='usa-muse'?'USA 50 States Map Quiz':'Europe Map Quiz',x+w*.075,y+h*.20,31,w*.36);
      const headings=window.QuizLocale?{normal:window.QuizLocale.word('Concluído!','Terminé !','Geschafft!'),perfect:window.QuizLocale.translate('No mistakes!'),best:window.QuizLocale.translate('Personal best!'),secret:window.QuizLocale.word('Surpresa!','Surprise !','Überraschung!'),christmas:window.QuizLocale.word('Feliz Natal!','Joyeux Noël !','Frohe Weihnachten!')}:es?{normal:r.study?'¡REPASO COMPLETO!':'¡LO LOGRASTE!',perfect:'¡SIN ERRORES!',best:'¡RÉCORD PERSONAL!',secret:'SORPRESA',christmas:'¡FELIZ NAVIDAD!'}:ko?{normal:r.study?'학습 완료!':'퀴즈 완료!',perfect:'모두 정답!',best:'최고 기록 경신!',secret:'비밀 카드',christmas:'크리스마스 특별판'}:{normal:r.study?'STUDY COMPLETE!':'QUIZ COMPLETE!',perfect:'NO MISTAKES!',best:'NEW PERSONAL BEST!',secret:'SECRET',christmas:'CHRISTMAS SPECIAL'};
      fit(c,headings[variant],x+w*.065,y+h*.34,44,w*.38);
      c.strokeStyle='#e8c46a';c.lineWidth=2;c.beginPath();c.moveTo(x+w*.065,y+h*.47);c.lineTo(x+w*.39,y+h*.47);c.stroke();
    }
    // The approved layout intentionally leaves the lower-left dark panel free.
    const lines=[(es?'Modo: ':ko?'모드 · ':tw?'模式：':en?'Mode: ':'モード：')+r.mode,(en||tw)?r.count:'対象：'+r.count,...r.metrics];
    const compact=timedEdition||path==='asia-deep';
    const deepCard=path==='asia-deep';
    const start=y+h*.555,step=h*(deepCard?.057:compact?.069:.078);
    if(deepCard&&!en){
      const left=x+w*.095, width=w*.38, fade=c.createLinearGradient(left,0,left+width,0);
      fade.addColorStop(0,'#061535c9');fade.addColorStop(.72,'#061535b0');fade.addColorStop(1,'#06153500');
      c.fillStyle=fade;c.fillRect(left,start-step*.52,width,step*Math.min(5,lines.length));
    }
    c.shadowColor='#160b25';c.shadowBlur=3;
    lines.slice(0,5).forEach((line,i)=>{c.fillStyle=i===0?'#ffe6ac':'#fff';fit(c,line,x+w*(deepCard?.105:compact?.07:.05),start+i*step,Math.min(30,step*(deepCard?.92:compact?.86:.82)),w*.335);});
    c.shadowBlur=0;c.fillStyle='#ffe5a6';
    c.textAlign='center';fit(c,canonical.slice(8),600,599,25,1110,false);
    return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('blob')),'image/png'));
  }
  async function make(r) {
    let img;
    const selected=artChoice;
    if(specialEdition && selected && Object.values(specialArt).includes(selected)) {
      try { img=await loadArt(selected);const variant=Object.keys(specialArt).find(k=>specialArt[k]===selected);return await makeSpecialCard(r,img,variant); }
      catch (_) { img=await loadArt(ed.arts[0]); }
    } else img=await loadArt();
    const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=675;
    const c=canvas.getContext('2d'); if(!c)throw Error('canvas');
    const grad=c.createLinearGradient(0,0,1200,675);grad.addColorStop(0,ed.dark);grad.addColorStop(1,ed.light);c.fillStyle=grad;c.fillRect(0,0,1200,675);
    c.fillStyle='#ffffff08';for(let i=0;i<12;i++){c.beginPath();c.arc(30+i*111,25+(i%4)*184,48+(i%3)*28,0,Math.PI*2);c.fill();}
    c.strokeStyle=ed.gold;c.lineWidth=4;rounded(c,20,20,1160,635,26);c.stroke();c.lineWidth=1;rounded(c,30,30,1140,615,20);c.stroke();
    c.fillStyle='#ffffff';c.textBaseline='middle';fit(c,window.QuizLocale?window.QuizLocale.title:es?'¡Viaja con '+ed.name+'!':ko?ed.name+'의 지도 여행':tw?'跟著'+ed.name+'遊'+ed.place:en?'Play with '+ed.name:ed.name+'と行く！',72,82,34,720);fit(c,window.QuizLocale?window.QuizLocale.game:es?esGame:ed.game,72,132,45,1040);
    c.save();rounded(c,72,188,386,386,40);c.clip();c.drawImage(img,72,188,386,386);c.restore();
    c.strokeStyle=ed.gold;c.lineWidth=5;rounded(c,72,188,386,386,40);c.stroke();
    c.fillStyle=ed.gold;fit(c,es?'¡Lo lograste!':ko?(r.study?'학습 완료!':'퀴즈 완료!'):tw?(r.study?'學習完成！':'挑戰成功！'):en?(r.study?'Study complete!':'Quiz complete!'):r.study?'学習完了！':'クリア達成！',505,226,58,620);
    c.fillStyle='#fff';fit(c,r.mode,505,301,34,620);fit(c,en?r.count:'対象：'+r.count,505,358,34,620);
    const items=r.metrics.length?r.metrics:[es?'¡Muy bien!':ko?'잘했어요!':en?'Well done!':'おめでとう！'];
    items.forEach((m,i)=>{c.fillStyle=i===0&&r.miss===0?ed.gold:'#fff';fit(c,m,505,421+i*49,35,620);});
    c.fillStyle='#fff';fit(c,canonical.slice(8),72,621,25,1050,false);
    return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('blob')),'image/png'));
  }
  function prepare(r, retry=false) {
    if(!r)return;
    const sig=JSON.stringify(r);
    if(sig===signature && (file||preparing||(!retry&&failed)))return preparing;
    const sameResult=signature===sig;
    const token=++generation;
    signature=sig;failed=false;file=null;
    if(imageURL)URL.revokeObjectURL(imageURL);
    imageURL='';preview.hidden=true;save.hidden=true;native.hidden=true;fallback.hidden=true;
    artChoice=specialEdition ? (artChoice&&sameResult&&retry?artChoice:specialArt[specialVariant(r)]) : ed.arts[Math.floor(Math.random()*ed.arts.length)];
    x.setAttribute('aria-busy','true');status.textContent=en?'Preparing your result card…':'クリア記念画像を準備中…';
    preparing=(async()=>{
      try {
        const blob=await make(r);if(token!==generation)return;
        imageURL=URL.createObjectURL(blob);file=new File([blob],path+'-clear.png',{type:'image/png'});
        preview.src=imageURL;preview.hidden=false;save.href=imageURL;save.download=file.name;save.hidden=false;
        native.hidden=!canNative(r);status.textContent=guidance(r);
      } catch (_) {
        if(token!==generation)return;
        failed=true;status.textContent=en?'Could not create the image. Tap “Result card” to retry.':'画像を準備できませんでした。「クリア記念画像」で再試行できます。';
      } finally { if(token===generation){preparing=null;x.removeAttribute('aria-busy');} }
    })();
    return preparing;
  }
  photo.addEventListener('click', () => {
    if(!panel.hidden){panel.hidden=true;photo.setAttribute('aria-expanded','false');return;}
    const r=syncLink();if(!r)return;
    panel.hidden=false;photo.setAttribute('aria-expanded','true');prepare(r,true);
  });
  native.addEventListener('click',()=>{const r=result();if(r&&canNative(r)&&!shareBusy)shareNative(r);});
  let wasShown=card.classList.contains('show');
  const observer=new MutationObserver(()=>{
    const shown=card.classList.contains('show');
    if(!shown&&wasShown)reset();
    if(shown){const r=syncLink();if(signature&&r&&JSON.stringify(r)!==signature)reset();prepare(r);}
    wasShown=shown;
  });
  observer.observe(card,{attributes:true,attributeFilter:['class']});
  for(const id of ['completeScore','finalScore','completeTitle','finalAccuracy','completeDetail']) { const field=get(id); if(field) observer.observe(field,{childList:true,characterData:true,subtree:true}); }
  // The result fields can be filled immediately after the show class is set.
  if(timedEdition) {
    museTick();
    setInterval(museTick,500);
    document.addEventListener('visibilitychange',museTick);
    document.addEventListener('click',()=>queueMicrotask(museTick),true);
    window.addEventListener('pagehide',()=>{museTick();museRunning=null;});
    const feedback=get('feedback');if(feedback)new MutationObserver(museTick).observe(feedback,{attributes:true,attributeFilter:['class']});
    const title=path==='japan-sana'?document.querySelector('.wrap'):get('museTitle');if(title)new MutationObserver(()=>{museTick();if(card.classList.contains('show')){const r=syncLink();if(signature&&r&&JSON.stringify(r)!==signature)reset();prepare(r);}}).observe(title,{attributes:true,attributeFilter:['hidden','style','class','data-sana-title-hidden']});
  }
  if(wasShown)prepare(syncLink());
})();