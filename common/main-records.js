// Resolve one immutable learner per page before opening any of the record stores.
// A keeps the original keys. Switching reloads the quiz so in-memory rounds cannot cross slots.
window.studyLearner = (() => {
  const game=document.currentScript.dataset.game;
  const base='study.learners.'+game+'.';
  const selected=base+'active';
  const read=k=>{try{return localStorage.getItem(k)}catch{return null}};
  const paid=()=>window.hybridPurchase?.full===true &&
    window.hybridPurchase.keys.some(([k,v])=>read(k)===v);
  function active(){
    const choice=read(selected);
    return paid()&&/^[B-E]$/.test(choice||'')?choice:'A';
  }
  const id=active();
  const scoped=(k,letter)=>letter==='A'?k:k+':learner:'+letter;
  const key=k=>scoped(k,id);
  // Older tabs must never save their in-memory rounds over a fresh start.
  const revision=letter=>base+'reset.'+letter;
  const opened=read(revision(id));
  const current=()=>read(revision(id))===opened;
  function reset(letter){
    if(typeof letter!=='string'||!canUse(letter)||!current())return false;
    const before=[];
    try{
      // Empty shared records also prevent importing earlier language-specific saves again.
      const changes=[
        [revision(letter),String(Number(read(revision(letter))||0)+1)],
        [scoped('blank_records_'+game+'_v1',letter),'{}'],
        [scoped('main_records_'+game+'_v1',letter),JSON.stringify(mainRecords.empty())],
        [scoped('learning_records_'+game+'_v1',letter),JSON.stringify(learningRecords.empty())]
      ];
      for(const [k,value] of changes){
        const old=localStorage.getItem(k);
        localStorage.setItem(k,value);
        before.push([k,old]);
      }
    }catch{
      for(const [k,old] of before.reverse()){
        try{if(old===null)localStorage.removeItem(k);else localStorage.setItem(k,old)}catch{}
      }
      return false;
    }
    return true;
  }
  const canUse=letter=>letter==='A'||(/^[B-E]$/.test(letter)&&paid());
  function select(letter){
    if(!canUse(letter))return false;
    try{localStorage.setItem(selected,letter)}catch{return false}
    location.reload();
    return true;
  }
  // Store stable IDs, independent of language and display name.
  const animals=Object.freeze('dog cat rabbit panda bear fox koala tiger lion monkey hamster frog pig cow penguin chick owl wolf mouse dragon alien-green alien-purple alien-pink alien-blue alien-star robot-blue robot-red robot-yellow robot-mint robot-purple'.split(' '));
  const iconKey=letter=>base+'animal.'+letter;
  function icon(letter){
    const index=canUse(letter)?animals.indexOf(read(iconKey(letter))):-1;
    return index<0?Math.max(0,'ABCDE'.indexOf(letter)):index;
  }
  function setIcon(letter,animal){
    if(!canUse(letter)||!animals.includes(animal))return false;
    try{localStorage.setItem(iconKey(letter),animal);return true}catch{return false}
  }
  const nameKey=letter=>base+'name.'+letter;
  function rename(letter,name){
    if(!canUse(letter))return false;
    try{
      if(name)localStorage.setItem(nameKey(letter),name);
      else localStorage.removeItem(nameKey(letter));
      return true;
    }catch{return false}
  }
  // An open tab continues writing its own slot. Invalidate it if the purchase is reset.
  window.addEventListener('storage',e=>{
    if(e.key===revision(id)||window.hybridPurchase?.keys.some(([k])=>k===e.key||e.key===null))location.reload();
  });
  window.addEventListener('pageshow',e=>{if(e.persisted&&(id!==active()||!current()))location.reload()});
  return Object.freeze({id,key,canUse,select,rename,reset,current,animals,icon,setIcon,name:letter=>read(nameKey(letter))});
})();
// The main quiz has its own store, independent of the blank map and user settings.
window.mainRecords = (() => {
  const game=document.currentScript.dataset.game;
  const en=document.documentElement.lang==='en';
  const key=studyLearner.key('main_records_'+game+'_v1');
  const prefixes={
    japan:['jpq_','jpqen_'], usa:['usq_','usqen_'],
    asia:['asia_hybrid_ja_','asia_hybrid_en_'], europe:['eu_hybrid_ja_','eu_hybrid_en_']
  };
  const regions={
    japan:[['北海道地方','東北','関東','中部','近畿','中国','四国','九州','沖縄'],
           ['Hokkaido','Tohoku','Kanto','Chubu','Kinki','Chugoku','Shikoku','Kyushu','Okinawa']],
    asia:[['東アジア','東南アジア','南アジア','中央アジア'],
          ['East Asia','Southeast Asia','South Asia','Central Asia']],
    europe:[['北欧','バルト','西欧','南欧','東欧','バルカン','コーカサス'],
            ['Nordic','Baltic','Western','Southern','Eastern','Balkans','Caucasus']]
  }[game];
  const hybrid=game==='asia'||game==='europe';
  const regionModes=['reverse','reverseEasy','reverseBlock','reverseMid'];
  function region(value,english=true) {
    if(!regions || value==='all') return value;
    const index=Math.max(regions[0].indexOf(value),regions[1].indexOf(value));
    return index<0?'all':regions[+english][index];
  }
  function read(k) {
    try { return JSON.parse(localStorage.getItem(k)); } catch { return null; }
  }
  function legacy(prefix,empty) {
    if(empty||studyLearner.id!=='A')return {get:()=>({}),modes:{},area:'all'};
    const get=name=>read(prefix+name+'_v1')||{};
    let state=get('state');
    if(game==='usa') {
      state=read(prefix+'state_v6');
      if(!state?.states) {
        const old=read(prefix+'state_v5');
        state=old?.mode && Array.isArray(old.queue)?{currentMode:old.mode,states:{[old.mode]:old}}:{};
      }
    }
    const modes=hybrid?state:state.states||{};
    let selected;
    try { selected=hybrid?get('reverse_region'):localStorage.getItem(prefix+'reverse_region_v1'); } catch {}
    return {get,modes,mode:state.mode||state.currentMode,area:region(typeof selected==='string'?selected:'all')};
  }
  const score=s=>Object.keys(s?.answered||{}).length*10000+(s?.idx||0)+(s?.wrong||s?.miss||0);
  function migrate(empty=false) {
    const [a,b]=prefixes[game].map(prefix=>legacy(prefix,empty));
    const result={}, modes={};
    // A saved queue, its timer and its answers must move together.
    const regionScore=s=>Math.max(...regionModes.map(m=>score(s.modes[m])));
    const regional=regionScore(b)>regionScore(a)?b:regionScore(a)>regionScore(b)?a:
      a.area==='all'?b:a;
    result.reverse_region=regional.area;
    for(const mode of new Set([...Object.keys(a.modes),...Object.keys(b.modes)])) {
      const left=a.modes[mode], right=b.modes[mode];
      const chosen=regionModes.includes(mode) && a.area!==b.area?regional.modes[mode]:
        !left || score(right)>score(left)?right:left;
      if(Array.isArray(chosen?.queue)) modes[mode]=chosen;
    }
    const active=score(b.modes[b.mode])>score(a.modes[a.mode])?b:a;
    const mode=active.mode||b.mode||'random';
    result.state=hybrid?modes:{states:modes,[game==='usa'?'currentMode':'mode']:mode};
    const weak=game==='usa'?'weakness':'weak';
    for(const name of game==='japan'?[weak,'capital_weak']:[weak]) {
      const merged=result[name]={};
      for(const source of [a,b]) for(const [code,n] of Object.entries(source.get(name))) {
        merged[code]=(merged[code]||0)+Number(n||0);
      }
    }
    if(!hybrid) {
      const totals=result.mastery={};
      for(const source of [a,b]) for(const [code,pair] of Object.entries(source.get('mastery'))) {
        if(!Array.isArray(pair)) continue;
        const row=totals[code] ||= [0,0];
        row[0]+=Number(pair[0]||0);
        row[1]+=Number(pair[1]||0);
      }
    }
    if(game==='japan') {
      result.learned={...a.get('learned'),...b.get('learned')};
      const x=a.get('study'),y=b.get('study');
      result.study={places:{...x.places,...y.places},capitals:{...x.capitals,...y.capitals},missed:{...x.missed,...y.missed}};
      for(const [code,status] of Object.entries(x.missed||{})) if(status===1) result.study.missed[code]=1;
    } else {
      const x=a.get('streak'),y=b.get('streak');
      result.streak=(y.lastDate||'')>(x.lastDate||'') || (x.lastDate===y.lastDate && y.streak>x.streak)?y:x;
      // Fact lists vary by language. Preserve the actual discoveries, not array positions.
      const book=result.encyclopedia={};
      for(const source of [a,b]) for(const [code,entry] of Object.entries(source.get('encyclopedia'))) {
        const row=book[code] ||= {capital:false,facts:[]};
        row.capital ||= !!entry.capital;
        row.facts=[...new Set([...row.facts,...(entry.facts||[])])];
      }
    }
    if(hybrid) {
      const best=result.best={};
      for(const source of [a,b]) for(const [id,time] of Object.entries(source.get('best'))) {
        const [m,r]=id.split(':');
        const k=r?m+':'+region(r):m;
        if(Number.isFinite(time)) best[k]=Math.min(best[k]??Infinity,time);
      }
    }
    return result;
  }
  // The shared object itself is the migration marker, including after a progress reset.
  let records=read(key);
  function persist() {
    if(!studyLearner.current())return;
    try { localStorage.setItem(key,JSON.stringify(records)); } catch {}
  }
  if(!records) { records=migrate(); persist(); }
  function get(name) {
    if(name==='reverse_region') return region(records.reverse_region,en);
    return records[name];
  }
  function set(name,value) {
    records=read(key)||records;
    if(value===undefined) delete records[name];
    else records[name]=name==='reverse_region'?region(value):value;
    persist();
  }
  window.addEventListener('pageshow',event=>{
    if(event.persisted && JSON.stringify(read(key))!==JSON.stringify(records)) location.reload();
  });
  return {get,set,region,empty:()=>migrate(true)};
})();
// Learning editions only: a cumulative, language-independent learning journal.
// Existing quiz progress, purchases and blank-map records remain untouched.
(() => {
  'use strict';
  const game=document.currentScript?.dataset.game;
  if(!['japan','usa','europe','asia'].includes(game)||!window.mainRecords||window.learningRecords)return;
  const hybrid=game==='europe'||game==='asia';
  const count={japan:47,usa:50,europe:49,asia:30}[game];
  const key=studyLearner.key('learning_records_'+game+'_v1'), stateKey=studyLearner.key('main_records_'+game+'_v1');
  const locales=['ja','en','zh-TW','zh-CN','ko','es'];
  const locale=()=>{const q=new URLSearchParams(location.search).get('lang');return ['pt-BR','fr','de','it','id','vi'].includes(q)?'en':locales.includes(q)?q:locales.includes(document.documentElement.lang)?document.documentElement.lang:'ja';};
  const tr=(...words)=>words[locales.indexOf(locale())]||words[1]||words[0];
  const labels={
    record:['学習記録','Learning records','學習紀錄','学习记录','학습 기록','Registro de estudio'],
    map:['習熟度マップ','Mastery map','熟練度地圖','熟练度地图','숙련도 지도','Mapa de dominio'],
    all:['全モード総合','All modes','所有模式','所有模式','전체 모드','Todos los modos'],
    mode:['モード・レベル','Mode / level','模式／等級','模式／等级','모드 / 레벨','Modo / nivel'],
    plays:['累計学習回数','Total sessions','累計學習次數','累计学习次数','누적 학습 횟수','Sesiones'],
    time:['累計回答時間','Total answer time','累計作答時間','累计答题时间','누적 응답 시간','Tiempo de respuesta'],
    clears:['クリア回数','Clears','完成次數','完成次数','완료 횟수','Completadas'],
    perfect:['ノーミスクリア','Perfect clears','全對完成','全对完成','무오답 완료','Sin errores'],
    accuracy:['累計正答率','Overall accuracy','累計正確率','累计正确率','누적 정답률','Precisión'],
    last:['最終学習日','Last studied','最後學習日','最后学习日','마지막 학습일','Último estudio'],
    graph:['成長グラフ','Progress chart','成長圖表','成长图表','성장 그래프','Progreso'],
    history:['学習履歴','Study history','學習歷史','学习历史','학습 이력','Historial'],
    trend:['正答率の推移（直近7学習日）','Accuracy trend (last 7 study days)','正確率變化（最近7個學習日）','正确率变化（最近7个学习日）','정답률 추이 (최근 7일)','Precisión (últimos 7 días)'],
    answer:['回答正答率','Answer accuracy','作答正確率','答题正确率','응답 정답률','Precisión total'],
    first:['初回正答率','First-attempt accuracy','首次作答正確率','首次答题正确率','첫 답안 정답률','Primer intento'],
    best:['自己ベスト（全地域）','Personal best (all regions)','個人最佳（全區域）','个人最佳（全区域）','개인 최고 기록 (전체)','Mejor tiempo (todas las regiones)'],
    empty:['まだ記録がありません','No records yet','尚無紀錄','暂无记录','아직 기록이 없습니다','Sin registros aún'],
    master:['習得','Mastered','已掌握','已掌握','습득','Dominado'],
    practice:['練習中','Practicing','練習中','练习中','연습 중','En práctica'],
    weak:['苦手','Needs practice','需加強','需加强','복습 필요','Por reforzar'],
    none:['未回答','Unanswered','未作答','未作答','미응답','Sin responder'],
    select:['地域を選択（地図もタップできます）','Select a region (or tap the map)','選擇地區（也可點選地圖）','选择地区（也可点击地图）','지역 선택 (지도 터치 가능)','Elige una región (o toca el mapa)'],
    correct:['正解','Correct','答對','答对','정답','Aciertos'],
    wrong:['不正解','Wrong','答錯','答错','오답','Errores'],
    weakList:['苦手な地域','Regions to review','需複習的地區','需复习的地区','복습할 지역','Regiones para repasar'],
    done:['クリア','Completed','已完成','已完成','완료','Completada'],
    ongoing:['途中','In progress','進行中','进行中','진행 중','En curso'],
    partial:['途中から記録','Recorded from midway','途中開始紀錄','途中开始记录','중간부터 기록','Registro parcial'],
    close:['閉じる','Close','關閉','关闭','닫기','Cerrar'],
    intro:['本編クイズの学習記録。言語を変更しても記録は共通です。','Records of the main quiz are shared across languages.','本篇測驗的學習紀錄，各語言共用。','本篇测验的学习记录，各语言共用。','본편 퀴즈 기록은 모든 언어에서 공유됩니다.','Los registros del cuestionario se comparten entre idiomas.'],
    notes:['累計・モード別の記録は機能追加後の回答から集計します。白地図と自動解説・順番に覚える学習は別扱いです。最初からやり直しても記録は残ります。回答時間は操作中の目安です。','Totals and mode records start with answers after this update. Blank maps, guided tours and ordered study are separate. Restarting keeps records. Answer time estimates active study time.','累計及各模式紀錄從本次更新後的作答開始統計。空白地圖、自動解說與順序學習另計。重新開始仍保留紀錄。作答時間為估計值。','累计及各模式记录从本次更新后的答题开始统计。空白地图、自动讲解与顺序学习另计。重新开始仍保留记录。答题时间为估计值。','누적 및 모드 기록은 업데이트 후 답변부터 집계합니다. 백지도, 자동 해설 및 순서 학습은 별도입니다. 다시 시작해도 기록은 남습니다. 응답 시간은 추정치입니다.','Los totales se registran desde esta actualización. Mapas mudos, visitas guiadas y estudio ordenado son independientes. Reiniciar conserva los registros. El tiempo es aproximado.'],
    legacy:['全モードの地図には以前の習得記録も含みます。','The all-modes map includes earlier mastery records.','全模式地圖亦包含先前的熟練度紀錄。','全模式地图也包含之前的熟练度记录。','전체 모드 지도에는 이전 습득 기록도 포함됩니다.','El mapa general incluye registros anteriores.'],
    rule:['習得：3回以上回答・正答率80%以上／苦手：正答率50%未満','Mastered: 3+ answers and 80%+ accuracy. Needs practice: below 50%.','已掌握：作答3次以上且正確率達80%；需加強：低於50%。','已掌握：答题3次以上且正确率达80%；需加强：低于50%。','습득: 3회 이상, 정답률 80% 이상. 복습 필요: 50% 미만.','Dominado: 3+ respuestas y 80%+ de precisión. Por reforzar: menos del 50%.'],
    notSaved:['ブラウザの保存設定により記録を保存できません。','Browser storage is unavailable; records cannot be saved.','無法儲存紀錄，請確認瀏覽器設定。','无法保存记录，请检查浏览器设置。','브라우저 저장 설정으로 기록을 저장할 수 없습니다.','No se pueden guardar los registros en el navegador.']
  };
  const L=k=>tr(...labels[k]);
  const modeWords={
    random:['ランダム','Random','隨機','随机','무작위','Aleatorio'],
    regional:['地域順','Region order','地區順序','地区顺序','지역 순서','Por región'],
    regionOrder:['地域順','Region order','地區順序','地区顺序','지역 순서','Por región'],
    typing:['漢字入力','Typing','漢字輸入','汉字输入','입력','Escribir'],
    silhouette:['シルエット','Silhouette','輪廓','轮廓','실루엣','Silueta'],
    flag:['旗当て','Flag quiz','旗幟測驗','旗帜测验','깃발 퀴즈','Banderas'],
    capital:['州都・首都','Capitals','首府／首都','首府／首都','수도','Capitales'],
    capitalRandom:['県庁ランダム','Prefectural capitals','縣廳所在地','县厅所在地','현청 소재지','Capitales prefecturales'],
    capitalKana:['県庁50音別','Prefectural capitals A–Z','縣廳所在地順序','县厅所在地顺序','현청 소재지 순서','Capitales prefecturales A–Z'],
    capitalWeak:['苦手県庁','Weak capitals','需複習縣廳','需复习县厅','취약 현청','Repasar capitales'],
    capitalReverse:['県庁逆引き','Find capital','反向尋找縣廳','反向查找县厅','현청 찾기','Encontrar capital'],
    weak:['苦手問題','Weak regions','弱項複習','弱项复习','취약 지역','Repaso'],
    reverseEasy:['逆引き Lv.1','Find Lv.1','反向 Lv.1','反向 Lv.1','찾기 Lv.1','Ubicar Lv.1'],
    reverseBlock:['逆引き Lv.2','Find Lv.2','反向 Lv.2','反向 Lv.2','찾기 Lv.2','Ubicar Lv.2'],
    reverseMid:['逆引き Lv.3','Find Lv.3','反向 Lv.3','反向 Lv.3','찾기 Lv.3','Ubicar Lv.3'],
    reverse:['逆引き Lv.4','Find Lv.4','反向 Lv.4','反向 Lv.4','찾기 Lv.4','Ubicar Lv.4']
  };
  const modes=game==='japan'?['random','typing','regional','silhouette','flag','capitalRandom','capitalKana','capitalWeak','capitalReverse','weak','reverseEasy','reverseBlock','reverseMid','reverse']:['random',hybrid?'regionOrder':'regional','silhouette','flag','capital','weak','reverseEasy','reverseBlock','reverseMid','reverse'];
  const modeName=m=>m==='flag'?(game==='japan'?tr('県旗','Prefectural flags','縣旗','县旗','현기','Banderas prefecturales'):game==='usa'?tr('州旗','State flags','州旗','州旗','주기','Banderas estatales'):tr('国旗','Flags','國旗','国旗','국기','Banderas')):m==='capital'?(game==='usa'?tr('州都','State capitals','州首府','州首府','주도','Capitales estatales'):tr('首都','Capitals','首都','首都','수도','Capitales')):tr(...(modeWords[m]||[m,m]));
  const num=n=>Number.isFinite(+n)&&+n>=0?+n:0;
  const copy=o=>JSON.parse(JSON.stringify(o??null));
  const read=k=>{try{return JSON.parse(localStorage.getItem(k));}catch(_){return null;}};
  const stats=()=>({plays:0,clears:0,perfect:0,ms:0,correct:0,wrong:0,last:'',days:{},firstDays:{},states:{}});
  const seed=(empty=false)=>({v:1,all:stats(),byMode:{},history:{},active:{},best:{},legacyMap:empty||hybrid?{}:copy(mainRecords.get('mastery')||{})});
  let memory=read(key)||seed(),failed=false;
  const save=d=>{if(!studyLearner.current())return;memory=d;try{localStorage.setItem(key,JSON.stringify(d));failed=false;}catch(_){failed=true;}};
  const journal=()=>failed?memory:read(key)||memory;
  if(!read(key))save(memory);
  const stateMap=s=>hybrid?s||{}:s?.states||{};
  const stateMode=s=>s?.currentMode||s?.mode;
  const totals=s=>[num(s?.correct),num(s?.wrong??s?.miss)];
  const answered=s=>Object.keys(s?.answered||{}).length;
  const day=()=>{const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');};
  let previous=copy(mainRecords.get('state')),clock={ms:0,last:performance.now(),mode:stateMode(previous)};
  function tick(){
    const now=performance.now();
    if(modes.includes(clock.mode)&&!document.hidden&&document.body&&!document.querySelector('#plainTitle:not(.pt-hide),#usaHome:not([hidden]),dialog[open],.feedback.show,.complete-card.show,.overlay.show,.trial-lock-overlay.show')){
      clock.ms=Math.min(120000,clock.ms+Math.max(0,Math.min(now-clock.last,1500)));
    }
    clock.last=now;
  }
  setInterval(tick,400);
  document.addEventListener('visibilitychange',()=>{clock.last=performance.now();});
  function observe(old,next){
    tick();
    const d=journal(), before=stateMap(old), after=stateMap(next), mode=stateMode(next);
    let dirty=false;
    for(const m of Object.keys(d.active)){
      const a=before[m],b=after[m], x=totals(a),y=totals(b);
      if(!b||!a||y[0]<x[0]||y[1]<x[1]||num(b.idx)<num(a.idx)){
        delete d.active[m];dirty=true;
      }
    }
    if(!modes.includes(mode)||!after[mode]){
      if(dirty)save(d);clock={ms:0,last:performance.now(),mode};return;
    }
    const a=before[mode],b=after[mode],x=totals(a),y=totals(b), dc=y[0]-x[0],dw=y[1]-x[1];
    const changedQuestion=clock.mode!==mode||num(a?.idx)!==num(b.idx);
    // An actual answer changes exactly one game counter. Progress saves,
    // language switches, study mode and queue resets must not add answers.
    if((dc===1&&dw===0)||(dc===0&&dw===1)){
      const code=String(b.queue?.[b.idx]??a?.queue?.[a.idx]??'');
      if(code&&/^[A-Za-z0-9_-]{1,12}$/.test(code)){
        const ok=dc===1,elapsed=changedQuestion?0:Math.round(clock.ms);
        let run=d.active[mode];
        const group=d.byMode[mode]||=stats();
        if(!run||run.done){
          run=d.active[mode]={id:Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,10),firstSeen:{},ms:0,correct:0,wrong:0,partial:x[0]+x[1]>0};
          d.all.plays++;group.plays++;
        }
        run.ms+=elapsed;run[ok?'correct':'wrong']++;
        const date=day(), first=!run.partial&&!Object.prototype.hasOwnProperty.call(run.firstSeen,code);
        if(first)run.firstSeen[code]=ok;
        const total=num(b.total)||count,done=answered(b)>=total;
        for(const s of [d.all,group]){
          s.ms+=elapsed;s[ok?'correct':'wrong']++;s.last=date;
          (s.days[date]||=[0,0])[ok?0:1]++;
          (s.states[code]||=[0,0])[ok?0:1]++;
          if(first)(s.firstDays[date]||=[0,0])[ok?0:1]++;
          for(const k of Object.keys(s.days).sort().slice(0,-90)){delete s.days[k];delete s.firstDays[k];}
          if(done&&!run.done){s.clears++;if(!y[1])s.perfect++;}
        }
        if(done&&!run.done&&total===count&&!run.partial&&!y[1]&&!['weak','capitalWeak'].includes(mode)&&run.ms>0){
          d.best[mode]=Math.min(d.best[mode]||Infinity,run.ms);
        }
        if(done&&!run.done&&total===count){(d.medalFullModes||={})[mode]=true;if(y[1]===0)d.medalPerfect=true;}
        run.done=done;
        const row={id:run.id,updated:Date.now(),mode,correct:run.correct,wrong:run.wrong,ms:run.ms,answered:Math.min(total,answered(b)),total,done,partial:run.partial};
        const rows=d.history[mode]||[];
        d.history[mode]=[row,...rows.filter(r=>r.id!==row.id)].slice(0,10);
        dirty=true;clock.ms=0;
      }
    }else if(changedQuestion||dc<0||dw<0)clock.ms=0;
    clock.mode=mode;clock.last=performance.now();
    if(dirty){collectLearningMedals(d);save(d);}
  }
  const originalSet=mainRecords.set;
  mainRecords.set=function(name,value){
    // Persist the original game state first; the extra journal can never
    // prevent a quiz answer or overwrite a purchase/blank-map store.
    const old=name==='state'?(read(stateKey)?.state??previous):null;
    originalSet.call(mainRecords,name,value);
    if(name==='state'){
      try{observe(old,value);}catch(e){console.warn('Learning record update skipped',e);}
      previous=copy(value);
    }
  };
  window.learningRecords={get:journal,empty:()=>seed(true)};
  const el=(tag,cls,txt)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;};
  const S='http://www.w3.org/2000/svg',svgEl=(tag,attrs)=>{const n=document.createElementNS(S,tag);Object.entries(attrs).forEach(([k,v])=>n.setAttribute(k,v));return n;};
  const pct=(a,b)=>a+b?Math.round(100*a/(a+b)):null;
  const percent=n=>n==null?'—':n+'%';
  const duration=ms=>{const sec=Math.floor(num(ms)/1000);return locale()==='ja'?Math.floor(sec/60)+'分 '+sec%60+'秒':Math.floor(sec/60)+'m '+sec%60+'s';};
  const titleName=()=>({japan:tr('全国47都道府県','Japan · 47 prefectures','日本47都道府縣','日本47都道府县','일본 47도도부현','47 prefecturas de Japón'),usa:tr('全米50州','50 U.S. states','美國50州','美国50州','미국 50개 주','50 estados de EE. UU.'),europe:tr('ヨーロッパ','Europe','歐洲','欧洲','유럽','Europa'),asia:tr('アジア','Asia','亞洲','亚洲','아시아','Asia')})[game];
  let dialog,selected='all',view='graph',regionSelected='';
  const colors=['#8b9bb0','#f1cd73','#ed8992','#7dd5be'];
  function classification(pair){const [a,b]=pair||[0,0];return a+b===0?0:a+b>=3&&pct(a,b)>=80?3:pct(a,b)<50?2:1;}
  function mergedMap(data){
    const out=copy(data.all.states);
    for(const [code,pair] of Object.entries(data.legacyMap||{})){
      const row=out[code]||=[0,0];row[0]+=num(pair?.[0]);row[1]+=num(pair?.[1]);
    }return out;
  }
  // Keep the mastery labels consistent with the quiz's existing Traditional Chinese names.
  const twRegionNames={"usa":{"AK":"阿拉斯加","AL":"阿拉巴馬","AR":"阿肯色","AZ":"亞利桑那","CA":"加利福尼亞","CO":"科羅拉多","CT":"康乃狄克","DE":"德拉瓦","FL":"佛羅里達","GA":"喬治亞","HI":"夏威夷","IA":"愛荷華","ID":"愛達荷","IL":"伊利諾","IN":"印第安納","KS":"堪薩斯","KY":"肯塔基","LA":"路易斯安那","MA":"麻薩諸塞","MD":"馬里蘭","ME":"緬因","MI":"密西根","MN":"明尼蘇達","MO":"密蘇里","MS":"密西西比","MT":"蒙大拿","NC":"北卡羅來納","ND":"北達科他","NE":"內布拉斯加","NH":"新罕布夏","NJ":"紐澤西","NM":"新墨西哥","NV":"內華達","NY":"紐約","OH":"俄亥俄","OK":"奧克拉荷馬","OR":"奧勒岡","PA":"賓夕法尼亞","RI":"羅德島","SC":"南卡羅來納","SD":"南達科他","TN":"田納西","TX":"德克薩斯","UT":"猶他","VA":"維吉尼亞","VT":"佛蒙特","WA":"華盛頓","WI":"威斯康辛","WV":"西維吉尼亞","WY":"懷俄明"},"europe":{"100":"保加利亞","112":"白俄羅斯","191":"克羅埃西亞","196":"賽普勒斯","203":"捷克","208":"丹麥","233":"愛沙尼亞","246":"芬蘭","250":"法國","268":"喬治亞","276":"德國","300":"希臘","336":"梵蒂岡","348":"匈牙利","352":"冰島","372":"愛爾蘭","380":"義大利","428":"拉脫維亞","438":"列支敦斯登","440":"立陶宛","442":"盧森堡","470":"馬爾他","492":"摩納哥","498":"摩爾多瓦","499":"蒙特內哥羅","528":"荷蘭","578":"挪威","616":"波蘭","620":"葡萄牙","642":"羅馬尼亞","643":"俄羅斯","674":"聖馬利諾","688":"塞爾維亞","703":"斯洛伐克","705":"斯洛維尼亞","724":"西班牙","752":"瑞典","756":"瑞士","792":"土耳其","804":"烏克蘭","807":"北馬其頓","826":"英國","056":"比利時","040":"奧地利","020":"安道爾","070":"波士尼亞與赫塞哥維納","008":"阿爾巴尼亞","051":"亞美尼亞","031":"亞塞拜然"},"asia":{"104":"緬甸","116":"柬埔寨","144":"斯里蘭卡","156":"中國","158":"臺灣","356":"印度","360":"印尼","392":"日本","398":"哈薩克","408":"北韓","410":"南韓","417":"吉爾吉斯","418":"寮國","458":"馬來西亞","462":"馬爾地夫","496":"蒙古","524":"尼泊爾","586":"巴基斯坦","608":"菲律賓","626":"東帝汶","702":"新加坡","704":"越南","762":"塔吉克","764":"泰國","795":"土庫曼","860":"烏茲別克","096":"汶萊","050":"孟加拉","064":"不丹","004":"阿富汗"}};
  // World-atlas uses ISO numeric keys; Intl.DisplayNames needs alpha-2 for countries.
  const isoRegion={"100":"BG","104":"MM","112":"BY","116":"KH","144":"LK","156":"CN","158":"TW","191":"HR","196":"CY","203":"CZ","208":"DK","233":"EE","246":"FI","250":"FR","268":"GE","276":"DE","300":"GR","336":"VA","348":"HU","352":"IS","356":"IN","360":"ID","372":"IE","380":"IT","392":"JP","398":"KZ","408":"KP","410":"KR","417":"KG","418":"LA","428":"LV","438":"LI","440":"LT","442":"LU","458":"MY","462":"MV","470":"MT","492":"MC","496":"MN","498":"MD","499":"ME","524":"NP","528":"NL","578":"NO","586":"PK","608":"PH","616":"PL","620":"PT","626":"TL","642":"RO","643":"RU","674":"SM","688":"RS","702":"SG","703":"SK","704":"VN","705":"SI","724":"ES","752":"SE","756":"CH","762":"TJ","764":"TH","792":"TR","795":"TM","804":"UA","807":"MK","826":"GB","860":"UZ","008":"AL","020":"AD","031":"AZ","040":"AT","051":"AM","056":"BE","070":"BA","004":"AF","050":"BD","064":"BT","096":"BN"};
  function geographic(){
    if(game==='japan'){
      const svg=document.querySelector('#jpmap');
      return {box:svg?.getAttribute('viewBox')||'0 0 1000 1000',items:Array.from({length:47},(_,i)=>{
        const code=String(i+1).padStart(2,'0'),p=document.getElementById('pref-'+code),info=window.__jpqMapPref?.(code);
        return {code,name:info?.name||info?.romaji||code,d:p?.getAttribute('d'),transform:p?.getAttribute('transform')};
      }).filter(p=>p.d)};
    }
    const app=game==='usa'?window.usStudy:game==='asia'?window.asiaStudy:window.euStudy;
    const map=document.querySelector('#usaHome .us-atlas svg');
    return {box:map?.getAttribute('viewBox')||(game==='usa'?'0 0 960 600':'0 0 1400 1098'),items:Object.entries(app?.data||{}).map(([code,info])=>{
      const path=map?.querySelector('[data-us="'+code+'"]');
      const lang=locale();
      let name=game==='usa'?(lang==='ja'?info.nameJa||info.name:info.name||info.nameJa):info.name;
      if(lang==='zh-TW'||lang==='zh-CN'){
        const tw=twRegionNames[game]?.[code];
        if(tw)name=lang==='zh-CN'&&typeof window.quizHans==='function'?window.quizHans(tw):tw;
      }else if(hybrid&&!['ja','en'].includes(lang)&&isoRegion[code]){
        try{name=new Intl.DisplayNames([lang],{type:'region'}).of(isoRegion[code])||name;}catch(_){}
      }
      return {code,name:name||code,d:path?.getAttribute('d')||app.paths?.[code]||document.getElementById('st-'+code)?.getAttribute('d'),transform:path?.getAttribute('transform')};
    }).filter(p=>p.d)};
  }
  function renderMap(body,data,s){
    const {box,items}=geographic(), pairs=selected==='all'?mergedMap(data):s.states;
    body.append(el('h3','',L('map')+' · '+titleName()));
    const order=[3,1,2,0], keys=['none','practice','weak','master'],tally=[0,0,0,0];
    for(const p of items)tally[classification(pairs[p.code])]++;
    const legend=el('div','lr-legend');
    for(const i of order){const item=el('span');const dot=el('i');dot.style.background=colors[i];item.append(dot,document.createTextNode(L(keys[i])+' '+tally[i]));legend.append(item);}
    body.append(legend);
    const map=svgEl('svg',{viewBox:box,role:'img','aria-label':L('map'),class:'lr-map'});
    const selector=el('select'),detail=el('div','lr-detail');selector.setAttribute('aria-label',L('select'));
    const undef=el('option','',L('select'));undef.value='';selector.append(undef);const shapes=new Map();
    function choose(code){regionSelected=code;selector.value=code;const p=items.find(o=>o.code===code), pair=pairs[code]||[0,0];
      for(const [c,n] of shapes)n.classList.toggle('lr-chosen',c===code);
      detail.textContent=p?p.name+' · '+L(keys[classification(pair)])+' · '+L('correct')+': '+pair[0]+' / '+L('wrong')+': '+pair[1]+' · '+percent(pct(...pair)):L('select');
    }
    for(const p of items){
      const n=svgEl('path',{d:p.d,fill:colors[classification(pairs[p.code])],stroke:'#233d67','stroke-width':'1.2','vector-effect':'non-scaling-stroke'});
      if(p.transform)n.setAttribute('transform',p.transform);
      const t=svgEl('title',{});t.textContent=p.name;n.append(t);n.addEventListener('click',()=>choose(p.code));map.append(n);shapes.set(p.code,n);
    }
    for(const p of [...items].sort((a,b)=>a.name.localeCompare(b.name,locale()))){const op=el('option','',p.name+' ('+p.code+')');op.value=p.code;selector.append(op);}
    selector.addEventListener('change',()=>choose(selector.value));body.append(map,selector,detail,el('p','lr-note',L('rule')));
    choose(regionSelected);
    if(selected==='all'&&Object.keys(data.legacyMap||{}).length)body.append(el('p','lr-note',L('legacy')));
    body.append(el('h3','',L('weakList')));
    const weak=items.filter(p=>num(pairs[p.code]?.[1])>0).sort((a,b)=>{const x=pairs[a.code],y=pairs[b.code];return y[1]-x[1]||pct(...x)-pct(...y);}).slice(0,10);
    if(!weak.length)body.append(el('p','lr-note',L('empty')));
    for(const p of weak){const pair=pairs[p.code];const row=el('div','lr-list');row.append(el('span','',p.name+' ('+pair[1]+')'),el('b','',percent(pct(pair[1],pair[0]))));body.append(row);}
  }
  function renderGraph(body,data,s){
    body.append(el('h3','',L('trend')));
    const legend=el('div','lr-legend');for(const [k,c] of [['answer','#f1cd73'],['first','#7dd5be']]){const a=el('span'),i=el('i');i.style.background=c;a.append(i,document.createTextNode(L(k)));legend.append(a);}body.append(legend);
    const days=Object.keys(s.days).sort().slice(-7);
    if(!days.length)body.append(el('p','lr-note',L('empty')));
    else{
      const chart=svgEl('svg',{viewBox:'0 0 440 190',class:'lr-chart',role:'img','aria-label':L('trend')});
      for(const v of [0,50,100]){const y=155-v*1.3;chart.append(svgEl('line',{x1:47,x2:424,y1:y,y2:y,stroke:'#527099','stroke-width':1}));const t=svgEl('text',{x:40,y:y+4,'text-anchor':'end',fill:'#d4e3ff','font-size':12});t.textContent=v+'%';chart.append(t);}
      for(const [series,color] of [[s.days,'#f1cd73'],[s.firstDays,'#7dd5be']]){
        let points=[];for(let i=0;i<days.length;i++){const d=days[i],pair=series[d],v=pair?pct(...pair):null;if(v!==null)points.push([days.length===1?235:55+i*360/(days.length-1),155-v*1.3]);}
        if(points.length>1)chart.append(svgEl('polyline',{points:points.map(p=>p.join(',')).join(' '),fill:'none',stroke:color,'stroke-width':2.5}));
        points.forEach(([x,y])=>chart.append(svgEl('circle',{cx:x,cy:y,r:4.5,fill:color})));
      }
      days.forEach((d,i)=>{const t=svgEl('text',{x:days.length===1?235:55+i*360/(days.length-1),y:178,'text-anchor':'middle',fill:'#d4e3ff','font-size':12});t.textContent=d.slice(5).replace('-','/');chart.append(t);});body.append(chart);
    }
    body.append(el('h3','',L('best')));
    const best=Object.entries(data.best).filter(([m])=>selected==='all'||m===selected);
    if(!best.length)body.append(el('p','lr-note',L('empty')));
    for(const [m,ms] of best){const row=el('div','lr-list');row.append(el('span','',modeName(m)),el('b','',duration(ms)));body.append(row);}
  }
  function renderHistory(body,data){
    body.append(el('h3','',L('history')));
    const rows=Object.entries(data.history).filter(([m])=>selected==='all'||m===selected).flatMap(([,r])=>r).sort((a,b)=>b.updated-a.updated).slice(0,20);
    if(!rows.length)body.append(el('p','lr-note',L('empty')));
    for(const r of rows){const line=el('div','lr-history');const head=el('div','lr-list');head.append(el('b','',modeName(r.mode)),el('span','',new Date(r.updated).toLocaleDateString(locale())));line.append(head,el('div','lr-note',L(r.done?'done':'ongoing')+' · '+r.answered+'/'+r.total+' · '+L('correct')+' '+r.correct+' / '+L('wrong')+' '+r.wrong+' · '+percent(pct(r.correct,r.wrong))+' · '+duration(r.ms)+(r.partial?' · '+L('partial'):'')));body.append(line);}
  }
// Learning-edition gold medals reuse the character editions' original souvenir atlas art.
  const usaLearningMedals=[
    {id:'start',sheet:'food',tile:8,n:['フロリダのオレンジ','Florida orange','佛州柳橙','佛州柳橙','플로리다 오렌지','Naranja de Florida'],r:['初めてクイズに回答する','Answer your first quiz question','首次回答測驗題目','首次回答测验题目','첫 문제에 답하기','Responde tu primera pregunta']},
    {id:'fifty',sheet:'food',tile:37,n:['プレッツェル','Pretzel','蝴蝶餅','蝴蝶饼','프레첼','Pretzel'],r:['累計50問正解する','Answer 50 questions correctly','累計答對50題','累计答对50题','누적 50문제 정답','50 respuestas correctas']},
    {id:'hundred',sheet:'travel',tile:41,n:['カウボーイハット','Cowboy hat','牛仔帽','牛仔帽','카우보이 모자','Sombrero vaquero'],r:['累計100問正解する','Answer 100 questions correctly','累計答對100題','累计答对100题','누적 100문제 정답','100 respuestas correctas']},
    {id:'clear',sheet:'travel',tile:30,n:['大空の熱気球','Hot-air balloon','熱氣球','热气球','열기구','Globo aerostático'],r:['全50州をクリアする','Complete all 50 states in one quiz','完成全美50州測驗','完成全美50州测验','50개 주 전체 완료','Completa los 50 estados']},
    {id:'perfect',sheet:'travel',tile:22,n:['ゲートウェイアーチ','Gateway Arch','大拱門','大拱门','게이트웨이 아치','Arco Gateway'],r:['全50州をノーミスでクリアする','Complete all 50 states without a mistake','全美50州全部答對','全美50州全部答对','50개 주 무오답 완료','Completa los 50 estados sin errores']},
    {id:'master',sheet:'travel',tile:25,n:['ライト兄弟の飛行機','Wright Flyer','萊特兄弟的飛機','莱特兄弟的飞机','라이트 형제의 비행기','Avión de los Wright'],r:['50州すべてを習得する（各州3回答以上・正答率80%以上）','Master all 50 states (3+ answers and 80%+ accuracy per state)','掌握全美50州（每州作答3次以上、正確率80%以上）','掌握全美50州（每州作答3次以上、正确率80%以上）','50개 주 모두 습득 (각 3회 이상, 80% 이상)','Domina los 50 estados (3+ respuestas y 80%+ por estado)']},
    {id:'gold',sheet:'travel',tile:39,n:['黄金の鉱石','Gold nuggets','金塊','金块','금덩이','Pepitas de oro'],r:['購入版を解除する','Unlock the full version','解鎖完整版','解锁完整版','정식판 잠금 해제','Desbloquea la versión completa']},
    {id:'lighthouse',sheet:'travel',tile:19,n:['海を照らす灯台','Lighthouse','指引航向的燈塔','指引航向的灯塔','등대','Faro'],r:['累計250問正解する','Answer 250 questions correctly','累計答對250題','累计答对250题','누적 250문제 정답','250 respuestas correctas']},
    {id:'skyline',sheet:'travel',tile:13,n:['摩天楼','Skyscraper','摩天樓','摩天楼','마천루','Rascacielos'],r:['累計500問正解する','Answer 500 questions correctly','累計答對500題','累计答对500题','누적 500문제 정답','500 respuestas correctas']},
    {id:'liberty',sheet:'travel',tile:32,n:['自由の女神','Statue of Liberty','自由女神像','自由女神像','자유의 여신상','Estatua de la Libertad'],r:['3種類のモードで全50州をクリアする','Complete all 50 states in 3 different modes','以3種不同模式完成全美50州','以3种不同模式完成全美50州','서로 다른 3개 모드에서 50개 주 완료','Completa los 50 estados en 3 modos']},
    {id:'space',sheet:'travel',tile:33,n:['宇宙飛行士','Astronaut','太空人頭盔','太空人头盔','우주비행사','Astronauta'],r:['累計1000問正解する','Answer 1,000 questions correctly','累計答對1000題','累计答对1000题','누적 1000문제 정답','1.000 respuestas correctas']},
    {id:'rocket',sheet:'rocket',tile:0,n:['栄光の宇宙ロケット','Rocket to the stars','榮耀太空火箭','荣耀太空火箭','우주 로켓','Cohete hacia las estrellas'],r:['他の11枚の金メダルをすべて獲得する','Collect all other 11 gold medals','收集其餘11枚金牌','收集其余11枚金牌','나머지 금메달 11개 획득','Consigue las otras 11 medallas']}
  ];

  // The same award IDs and thresholds across four independent learning records.
  const regionalLearningArt={"japan":[{"sheet":"food","tile":1,"n":["青森のりんご","Aomori apple","青森蘋果","青森苹果","아오모리 사과","Manzana de Aomori"]},{"sheet":"food","tile":6,"n":["赤べこ","Akabeko doll","紅牛玩偶","红牛玩偶","아카베코","Muñeco akabeko"]},{"sheet":"travel","tile":25,"n":["京扇子","Kyoto folding fan","京扇子","京扇子","교토 부채","Abanico de Kioto"]},{"sheet":"travel","tile":8,"n":["日光の眠り猫","Nikko sleeping cat","日光眠貓","日光眠猫","닛코의 잠자는 고양이","Gato dormido"]},{"sheet":"food","tile":12,"n":["江戸切子","Edo cut glass","江戶切子","江户切子","에도 키리코","Cristal Edo Kiriko"]},{"sheet":"travel","tile":31,"n":["大しめ縄","Sacred straw rope","大注連繩","大注连绳","금줄","Cuerda sagrada"]},{"sheet":"travel","tile":16,"n":["金箔の屏風","Gold-leaf screen","金箔屏風","金箔屏风","금박 병풍","Biombo dorado"]},{"sheet":"travel","tile":23,"n":["真珠の首飾り","Pearl necklace","珍珠項鍊","珍珠项链","진주 목걸이","Collar de perlas"]},{"sheet":"travel","tile":41,"n":["南蛮船の模型","Portuguese ship","南蠻船模型","南蛮船模型","포르투갈 범선","Barco portugués"]},{"sheet":"travel","tile":22,"n":["金のしゃちほこ","Golden shachi","金鯱","金鯱","금빛 샤치호코","Shachi dorado"]},{"sheet":"travel","tile":26,"n":["大阪城","Osaka Castle","大阪城","大阪城","오사카성","Castillo de Osaka"]},{"sheet":"travel","tile":21,"n":["富士山","Mount Fuji","富士山","富士山","후지산","Monte Fuji"]}],"europe":[{"sheet":"food","tile":15,"n":["クロワッサン","Croissant","可頌","可颂","크루아상","Cruasán"]},{"sheet":"food","tile":32,"n":["チューリップ","Tulip","鬱金香","郁金香","튤립","Tulipán"]},{"sheet":"food","tile":3,"n":["バイオリン","Violin","小提琴","小提琴","바이올린","Violín"]},{"sheet":"travel","tile":23,"n":["ゴンドラ","Gondola","貢多拉船","贡多拉船","곤돌라","Góndola"]},{"sheet":"travel","tile":12,"n":["バイキング船","Viking ship","維京船","维京船","바이킹 배","Barco vikingo"]},{"sheet":"travel","tile":25,"n":["ファドゥーツ城","Vaduz Castle","瓦杜茲城堡","瓦杜兹城堡","파두츠성","Castillo de Vaduz"]},{"sheet":"travel","tile":27,"n":["大公の冠","Grand ducal crown","大公冠冕","大公冠冕","대공의 관","Corona gran ducal"]},{"sheet":"travel","tile":44,"n":["スイスの腕時計","Swiss watch","瑞士手錶","瑞士手表","스위스 시계","Reloj suizo"]},{"sheet":"travel","tile":32,"n":["風車の模型","Windmill","風車","风车","풍차","Molino de viento"]},{"sheet":"travel","tile":18,"n":["パルテノン神殿","Parthenon","帕德嫩神殿","帕特农神庙","파르테논 신전","Partenón"]},{"sheet":"food","tile":19,"n":["サン・ピエトロ大聖堂","St. Peter’s Basilica","聖伯多祿大殿","圣伯多禄大殿","성 베드로 대성전","Basílica de San Pedro"]},{"sheet":"travel","tile":15,"n":["エッフェル塔","Eiffel Tower","艾菲爾鐵塔","埃菲尔铁塔","에펠탑","Torre Eiffel"]}],"asia":[{"sheet":"food","tile":8,"n":["小籠包","Xiaolongbao","小籠包","小笼包","샤오룽바오","Xiaolongbao"]},{"sheet":"food","tile":7,"n":["パンダのぬいぐるみ","Panda plushie","熊貓玩偶","熊猫玩偶","판다 인형","Panda de peluche"]},{"sheet":"travel","tile":7,"n":["景徳鎮の青花磁器","Blue and white porcelain","景德鎮青花瓷","景德镇青花瓷","징더전 청화백자","Porcelana azul y blanca"]},{"sheet":"travel","tile":8,"n":["平渓の天灯","Pingxi sky lantern","平溪天燈","平溪天灯","핑시 천등","Farol de Pingxi"]},{"sheet":"travel","tile":24,"n":["マーライオン","Merlion","魚尾獅","鱼尾狮","멀라이언","Merlión"]},{"sheet":"travel","tile":17,"n":["ペトロナスツインタワー","Petronas Towers","雙峰塔","双峰塔","페트로나스 트윈 타워","Torres Petronas"]},{"sheet":"food","tile":28,"n":["黄金の馬の置物","Golden horse figurine","金馬擺飾","金马摆件","황금 말 장식품","Figura de caballo dorado"]},{"sheet":"food","tile":4,"n":["ルビー","Ruby","紅寶石","红宝石","루비","Rubí"]},{"sheet":"travel","tile":29,"n":["サマルカンドの青いドーム","Samarkand dome","撒馬爾罕藍穹頂","撒马尔罕蓝穹顶","사마르칸트 돔","Cúpula de Samarcanda"]},{"sheet":"travel","tile":5,"n":["アンコールワット","Angkor Wat","吳哥窟","吴哥窟","앙코르와트","Angkor Wat"]},{"sheet":"travel","tile":9,"n":["タージ・マハル","Taj Mahal","泰姬瑪哈陵","泰姬陵","타지마할","Taj Mahal"]},{"sheet":"travel","tile":20,"n":["エベレスト","Everest","聖母峰","珠穆朗玛峰","에베레스트","Everest"]}]};
  const regionalNames={
    japan:['全47都道府県','all 47 prefectures','全日本47都道府縣','全日本47都道府县','47개 도도부현 전체','las 47 prefecturas'],
    europe:['全49か国・地域','all 49 countries and regions','歐洲全部49個國家與地區','欧洲全部49个国家与地区','49개 국가 및 지역 전체','los 49 países y regiones'],
    asia:['全30か国・地域','all 30 countries and regions','亞洲全部30個國家與地區','亚洲全部30个国家与地区','30개 국가 및 지역 전체','los 30 países y regiones']
  };
  function regionalRules(i,fallback){
    const names=regionalNames[game];if(!names)return fallback;
    const [ja,en,tw,cn,ko,es]=names;
    if(i===3)return [ja+'をクリアする','Complete '+en+' in one quiz','完成'+tw+'的測驗','完成'+cn+'的测验',ko+' 완료','Completa '+es];
    if(i===4)return [ja+'をノーミスでクリアする','Complete '+en+' without a mistake',tw+'全部答對',cn+'全部答对',ko+' 무오답 완료','Completa '+es+' sin errores'];
    if(i===5)return [ja+'を習得する（各地域3回答以上・正答率80%以上）','Master '+en+' (3+ answers and 80%+ accuracy per region)','掌握'+tw+'（每地區作答3次以上、正確率80%以上）','掌握'+cn+'（每地区作答3次以上、正确率80%以上）',ko+' 습득 (각 3회 이상, 80% 이상)','Domina '+es+' (3+ respuestas y 80%+ por región)'];
    if(i===9)return ['3種類のモードで'+ja+'をクリアする','Complete '+en+' in 3 different modes','以3種不同模式完成'+tw,'以3种不同模式完成'+cn,'서로 다른 3개 모드에서 '+ko+' 완료','Completa '+es+' en 3 modos'];
    return fallback;
  }
  const learningMedals=game==='usa'?usaLearningMedals:usaLearningMedals.map((m,i)=>({...m,...regionalLearningArt[game][i],r:regionalRules(i,m.r)}));
  const paidLearning=()=>window.hybridPurchase?.full===true||({usa:window.usStudy,europe:window.euStudy,asia:window.asiaStudy}[game]?.trial===false);
  const learningMedalAtlases={
    usa:{prefix:'muse',food:[10,5],travel:[7,7]},
    japan:{prefix:'sana',food:[8,6],travel:[7,7]},
    europe:{prefix:'rock',food:[7,7],travel:[7,7]},
    asia:{prefix:'deep',food:[5,6],travel:[5,6]}
  };

  function collectLearningMedals(d){
    const before=JSON.stringify([d.learningMedals,d.medalFullModes,d.medalPerfect]);
    const earned=d.learningMedals||={},completed=d.medalFullModes||={};
    // Backfill genuine full-map completions from the existing journal; never count a short regional run.
    for(const [m,rows] of Object.entries(d.history||{}))for(const r of rows||[]){
      if(r.done&&r.total===count){completed[m]=true;if(!r.partial&&r.wrong===0) d.medalPerfect=true;}
    }
    const a=d.all||{},n=Object.keys(completed).length;
    const pairs=mergedMap(d),mastered=Object.values(pairs).filter(v=>classification(v)===3).length>=count;
    const paid=paidLearning();
    const requirements=[num(a.correct)+num(a.wrong)>0,num(a.correct)>=50,num(a.correct)>=100,n>0,!!d.medalPerfect,mastered,paid,num(a.correct)>=250,num(a.correct)>=500,n>=3,num(a.correct)>=1000];
    learningMedals.forEach((m,i)=>{
      if(i>=6&&!paid)return;
      if((i===11?learningMedals.slice(0,11).every(x=>!!earned[x.id]):requirements[i])&&!earned[m.id])earned[m.id]=day();
    });
    return before!==JSON.stringify([d.learningMedals,d.medalFullModes,d.medalPerfect]);
  }
  function learningMedalArt(m,earned,locked){
    const coin=el('span','lr-medal-coin'+(earned?' is-earned':'')+(locked?' is-paid-lock':'')+(m.id==='rocket'?' is-rocket':''));
    const center=el('span','lr-medal-face');
    if(m.sheet==='rocket'){
      const rocket=el('span','lr-medal-rocket');
      for(const c of ['lr-rocket-flame','lr-rocket-fins','lr-rocket-body','lr-rocket-window'])rocket.append(el('span',c));
      center.append(rocket);
    }else{
      const image=el('span','lr-medal-sprite'),atlas=learningMedalAtlases[game],[n,rows]=atlas[m.sheet];
      image.style.backgroundImage='url("/common/'+atlas.prefix+'-'+(m.sheet==='food'?'gifts':'travel')+'.webp")';
      image.style.backgroundSize=(n*100)+'% '+(rows*100)+'%';
      image.style.backgroundPosition=(m.tile%n*100/(n-1))+'% '+(Math.floor(m.tile/n)*100/(rows-1))+'%';
      center.append(image);
    }
    center.append(el('span','lr-medal-sheen'));coin.append(center);
    if(locked){const lock=el('span','lr-medal-lock','🔒');lock.setAttribute('aria-hidden','true');coin.append(lock);}
    coin.setAttribute('aria-hidden','true');return coin;
  }
  const medalName=m=>tr(...m.n),medalRule=m=>tr(...m.r);
  function learningMedalCollection(data){
    const root=el('section','lr-medals'),paid=paidLearning(),earned=m=>!!data.learningMedals?.[m.id]&&(learningMedals.indexOf(m)<6||paid);
    const status=m=>earned(m)?tr('獲得済み','Earned','已獲得','已获得','획득','Conseguida'):learningMedals.indexOf(m)>=6&&!paid?tr('購入版限定','Full version only','完整版限定','完整版限定','정식판 전용','Solo versión completa'):tr('未獲得','Not earned','尚未獲得','尚未获得','미획득','Sin conseguir');
    const headings=[tr('学習金メダル','Learning gold medals','學習金牌','学习金牌','학습 금메달','Medallas de aprendizaje'),tr('シークレット金メダル（購入版限定）','Secret medals (full version)','秘密金牌（完整版限定）','秘密金牌（完整版限定）','비밀 금메달 (정식판)','Medallas secretas (versión completa)')];
    const backdrop=el('div','lr-medal-overlay');backdrop.hidden=true;
    backdrop.setAttribute('role','dialog');backdrop.setAttribute('aria-modal','true');
    let origin;
    function hide(){backdrop.hidden=true;backdrop.replaceChildren();origin?.focus({preventScroll:true});}
    backdrop.onclick=e=>{if(e.target===backdrop)hide();};
    backdrop.onkeydown=e=>{if(e.key==='Escape'){e.preventDefault();e.stopPropagation();hide();}else if(e.key==='Tab'){
      const a=[...backdrop.querySelectorAll('button')],first=a[0],last=a[a.length-1];
      if(e.shiftKey&&document.activeElement===first){e.preventDefault();last.focus();}
      if(!e.shiftKey&&document.activeElement===last){e.preventDefault();first.focus();}
    }};
    function show(m,button){
      if(!earned(m))return;
      origin=button;
      const panel=el('div','lr-medal-pop'),close=el('button','lr-medal-pop-close','×');
      close.type='button';close.setAttribute('aria-label',L('close'));close.onclick=hide;
      const art=el('div','lr-medal-preview is-earned');
      const w=button.getBoundingClientRect().width;art.style.setProperty('--lm-size',Math.round(w*2)+'px');
      art.append(learningMedalArt(m,true,false));
      const name=el('h3','lr-medal-pop-name',medalName(m)),rule=el('p','lr-medal-pop-rule',medalRule(m));
      const info=el('p','lr-medal-pop-status',status(m)+(earned(m)?' · '+data.learningMedals[m.id].replaceAll('-','/'):''));
      panel.append(close,art,name,rule,info);
      backdrop.setAttribute('aria-label',medalName(m));backdrop.replaceChildren(panel);backdrop.hidden=false;close.focus({preventScroll:true});
    }
    for(let r=0;r<2;r++){
      const medals=learningMedals.slice(r*6,r*6+6),head=el('div','lr-medal-head'),row=el('div','lr-medal-row');
      head.append(el('span','',headings[r]),el('b','',medals.filter(earned).length+' / 6'));
      row.setAttribute('aria-label',headings[r]);
      for(const m of medals){const button=el('button','lr-medal-btn'),hasEarned=earned(m);button.type='button';button.dataset.medal=m.id;button.dataset.earned=String(hasEarned);
        button.setAttribute('aria-label',hasEarned?medalName(m)+' — '+status(m)+' — '+medalRule(m):status(m));
        if(hasEarned){button.title=medalName(m);button.onclick=()=>show(m,button);}else{button.disabled=true;}
        button.append(learningMedalArt(m,hasEarned,r===1&&!paid));row.append(button);}
      root.append(head,row);
    }
    root.append(backdrop);return root;
  }

  function render(){
    const data=journal(),s=selected==='all'?data.all:data.byMode[selected]||stats();
    if(collectLearningMedals(data))save(data);
    dialog.replaceChildren();
    const head=el('header','lr-head'),title=el('h2','',L('record')),sub=el('span','',titleName()),close=el('button','lr-close','×');close.type='button';close.setAttribute('aria-label',L('close'));close.onclick=()=>dialog.close();head.append(title,sub,close);
    const inner=el('div','lr-scroll'),label=el('label','lr-label',L('mode')),select=el('select');select.id='learningRecordMode';label.htmlFor=select.id;
    for(const m of ['all',...modes]){const o=el('option','',m==='all'?L('all'):modeName(m));o.value=m;select.append(o);}
    select.value=selected;select.onchange=()=>{selected=select.value;regionSelected='';render();};
    inner.append(label,select,el('p','lr-note',L('intro')));
    const summary=el('div','lr-summary');for(const [k,value] of [['plays',s.plays],['time',duration(s.ms)],['clears',s.clears],['perfect',s.perfect],['accuracy',percent(pct(s.correct,s.wrong))],['last',s.last?s.last.replaceAll('-','/'):'—']]){const n=el('div','lr-stat');n.append(el('span','',L(k)),el('strong','',value));summary.append(n);}
    const tabs=el('nav','lr-tabs');tabs.setAttribute('aria-label',L('record'));for(const k of ['graph','history','map']){const button=el('button','',L(k));button.type='button';button.dataset.view=k;button.setAttribute('aria-pressed',String(view===k));button.onclick=()=>{view=k;render();};tabs.append(button);}
    const body=el('section','lr-content');
    if(view==='graph')renderGraph(body,data,s);else if(view==='history')renderHistory(body,data);else renderMap(body,data,s);
    inner.append(summary,tabs,body,el('p','lr-note',L('notes')));
    if(failed)inner.append(el('p','lr-note',L('notSaved')));
    dialog.append(head,learningMedalCollection(data),inner);
  }
  let returnFocus;
  function open(button){
    if(!dialog){dialog=el('dialog');dialog.id='learningRecordDialog';dialog.setAttribute('aria-label',L('record'));document.body.append(dialog);dialog.addEventListener('close',()=>returnFocus?.focus?.({preventScroll:true}));}
    returnFocus=button;selected='all';view='graph';regionSelected='';render();if(!dialog.open)dialog.showModal();
  }
  function mount(){
    const series=document.querySelector('#plainTitle .pt-series,#usaHome [data-go=series]');
    if(!series)return false;
    if(series.parentElement.querySelector('.lr-title-button'))return true;
    const menu=series.parentElement,buy=menu.querySelector('.pt-buy,[data-go=buy]'),plain=!!series.closest('#plainTitle');
    menu.classList.add('lr-menu');if(buy){menu.classList.add('lr-with-buy');buy.classList.add('lr-buy');}
    series.classList.remove('pt-wide');series.classList.add('lr-series');
    const rec=el('button',(plain?'pt-b ':'')+'lr-title-button');rec.type='button';rec.setAttribute('aria-haspopup','dialog');
    rec.append(el('span','',L('record')),el('span','',L('map')));rec.onclick=()=>open(rec);series.before(rec);
    return true;
  }
  function setup(){
    const style=el('style');style.textContent=`
      #usaHome nav.lr-menu{grid-template-rows:1.8fr 1.2fr repeat(3,1fr)!important}
      #usaHome nav.lr-menu.lr-with-buy{grid-template-rows:1.8fr 1.2fr repeat(4,1fr)!important;gap:min(1.5cqw,1.1dvh) min(2cqw,12px)}
      #usaHome nav.lr-menu .lr-buy,#plainTitle .pt-menu.lr-menu .lr-buy{grid-column:1/-1!important}
      #usaHome nav.lr-menu .lr-series,#plainTitle .pt-menu.lr-menu .lr-series{grid-column:2!important}
      #usaHome nav.lr-menu .lr-title-button,#plainTitle .pt-menu.lr-menu .lr-title-button{grid-column:1!important;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;line-height:1.12;white-space:nowrap;font-size:clamp(10px,3.1cqw,17px)!important;min-width:0;padding-inline:2px}
      #plainTitle .pt-menu.lr-menu{height:calc(97dvh - var(--menu-top));grid-template-rows:1.8fr 1.2fr repeat(3,1fr);gap:min(1.5cqw,1.1dvh)}
      #plainTitle .pt-menu.lr-menu.lr-with-buy{grid-template-rows:1.8fr 1.2fr repeat(4,1fr)}
      #plainTitle .pt-menu.lr-menu .pt-b{height:100%;min-height:0!important;padding-block:2px!important}
      #plainTitle .pt-menu.lr-menu .pt-about{min-height:0}
      #learningRecordDialog{box-sizing:border-box;position:fixed;inset:0;margin:auto;width:min(96vw,600px);height:min(96dvh,1000px);max-width:96vw;max-height:96dvh;overflow:hidden;padding:14px;background:linear-gradient(150deg,#183b67,#10254c 60%,#0b1b3b);color:#f4f0e4;border:1.5px solid #e2bd70;border-radius:16px;box-shadow:0 10px 40px #0007;font:500 14px/1.45 system-ui,'Noto Sans JP',sans-serif}
      #learningRecordDialog[open]{display:flex;flex-direction:column;gap:10px}
      #learningRecordDialog::backdrop{background:#081225bc}
      #learningRecordDialog *{box-sizing:border-box}
      #learningRecordDialog .lr-head{display:flex;align-items:center;gap:8px;flex:none;min-width:0}
      #learningRecordDialog h2{margin:0;color:#ffd98d;font-size:clamp(18px,4.6vw,25px);white-space:nowrap;flex:none}
      #learningRecordDialog .lr-head span{color:#cedbf4;font-size:clamp(10px,2.8vw,13px);line-height:1.25;flex:1;min-width:0}
      #learningRecordDialog button,#learningRecordDialog select{font:inherit;color:#fff3d6;border:1px solid #6683a4;border-radius:9px;background:#112c56;padding:8px;min-height:38px;cursor:pointer}
      #learningRecordDialog .lr-close{font-size:22px;line-height:1;min-width:40px;border-color:#e2bd70;flex:none}
      #learningRecordDialog .lr-scroll{overflow:auto;overscroll-behavior:contain;min-height:0;flex:1;scrollbar-width:thin;padding-right:2px}
      #learningRecordDialog .lr-label{display:block;color:#ffda94;font-weight:750;margin-bottom:4px}
      #learningRecordDialog select{display:block;width:100%;border-color:#d1ac65;font-weight:700}
      #learningRecordDialog .lr-summary{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:6px;margin:10px 0}
      #learningRecordDialog .lr-stat{display:flex;align-items:center;justify-content:space-between;gap:5px;min-height:36px;padding:6px 8px;background:#0d2650;border:1px solid #476789;border-radius:8px}
      #learningRecordDialog .lr-stat span{font-size:clamp(10px,2.8vw,13px);color:#d4e3f8;line-height:1.2}
      #learningRecordDialog .lr-stat strong{font-size:clamp(12px,3.3vw,17px);color:#ffebc3;text-align:right;white-space:nowrap}
      #learningRecordDialog .lr-tabs{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:5px;margin-bottom:10px}
      #learningRecordDialog .lr-tabs button{padding:7px 3px;font-size:clamp(11px,3vw,14px);line-height:1.2;font-weight:700}
      #learningRecordDialog .lr-tabs button[aria-pressed=true]{background:#195277;border-color:#e5c37c;box-shadow:inset 0 -2px #e5c37c}
      #learningRecordDialog h3{font-size:16px;color:#ffda94;border-bottom:1px solid #d8ba7440;padding-bottom:5px;margin:12px 0 8px}
      #learningRecordDialog .lr-note{font-size:12px;color:#c6d6f0;margin:7px 0;line-height:1.45}
      #learningRecordDialog .lr-legend{display:flex;flex-wrap:wrap;gap:5px 13px;color:#e4eafa;font-size:12px;margin:6px 0}
      #learningRecordDialog .lr-legend i{display:inline-block;width:10px;height:10px;border-radius:2px;margin-right:4px}
      #learningRecordDialog .lr-chart,#learningRecordDialog .lr-map{display:block;width:100%;height:auto;margin:8px 0}
      #learningRecordDialog .lr-map{max-height:350px;border:1px solid #476789;border-radius:10px;background:#10294c;padding:3px}
      #learningRecordDialog .lr-map path{cursor:pointer;transition:fill .15s}
      #learningRecordDialog .lr-map .lr-chosen{stroke:#fff5c5;stroke-width:3}
      #learningRecordDialog .lr-detail{background:#1b3d62;padding:8px;border-radius:8px;margin-top:6px;font-size:13px}
      #learningRecordDialog .lr-list{display:flex;justify-content:space-between;align-items:center;gap:10px;padding:6px 2px;border-bottom:1px solid #9ab6d32b}
      #learningRecordDialog .lr-history{border:1px solid #466183;border-radius:8px;padding:5px 8px;margin:6px 0;background:#142f54}
      @media(max-width:370px){#learningRecordDialog{padding:10px}#learningRecordDialog .lr-stat{padding:5px 4px;gap:3px}}
/* Compact fixed two-row gold souvenir collection; intentionally no hanging ribbons. */
#learningRecordDialog .lr-medals{flex:none;padding:7px 8px 9px;background:linear-gradient(145deg,#28466c,#122747);border:1px solid #b29a665f;border-radius:12px;min-width:0}
#learningRecordDialog .lr-medal-head{display:flex;align-items:center;justify-content:space-between;gap:3px;color:#ffe1a0;font-weight:750;font-size:clamp(10px,2.65vw,14px);line-height:1.18;margin:0 1px 6px}
#learningRecordDialog .lr-medal-head b{white-space:nowrap;color:#ffebc3}
#learningRecordDialog .lr-medal-row{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:5px;align-items:center}
#learningRecordDialog .lr-medal-row+.lr-medal-head{border-top:1px solid #d2ad633c;margin-top:8px;padding-top:7px}
#learningRecordDialog .lr-medal-btn{padding:0;border:0;background:none;display:block;aspect-ratio:1;min-height:0;width:100%;margin:0;cursor:pointer;border-radius:50%;transition:transform .18s}
#learningRecordDialog .lr-medal-btn:not(:disabled){touch-action:manipulation}
#learningRecordDialog .lr-medal-btn:not(:disabled):hover{transform:translateY(-2px)}
#learningRecordDialog .lr-medal-btn:disabled{cursor:default;opacity:1;transform:none}
#learningRecordDialog .lr-medal-btn:focus-visible{outline:2px solid #fff3b0;outline-offset:2px}
#learningRecordDialog .lr-medal-coin{display:block;position:relative;width:100%;height:100%;aspect-ratio:1;border-radius:50%;padding:7%;border:1px solid #efcb73;background:repeating-conic-gradient(from 9deg,#fff0ab4a 0deg 1.3deg,#6c431d3a 1.3deg 3deg),conic-gradient(from 20deg,#fff4b0,#d79b37,#9a5b13,#f8d56f,#fff4ba,#c78b25,#805018,#f3cc61,#fff4b0);box-shadow:0 3px 5px #0007,inset 0 0 0 1px #fff7cb,inset 0 0 0 2px #94641d;isolation:isolate}
#learningRecordDialog .lr-medal-face{display:block;position:relative;width:100%;height:100%;overflow:hidden;border-radius:50%;background:radial-gradient(ellipse at 40% 26%,#fff1bd,#d29d39 55%,#8f511b 92%);box-shadow:0 0 0 1px #784a16,0 0 0 2px #ffe8a2,inset 0 1px 4px #0007}
#learningRecordDialog .lr-medal-sprite{position:absolute;inset:3%;display:block;background-repeat:no-repeat;filter:sepia(.17) saturate(1.14) drop-shadow(0 1px 1px #48260066)}
#learningRecordDialog .lr-medal-sheen{position:absolute;inset:0;border-radius:50%;pointer-events:none;background:linear-gradient(145deg,#fff1ac70 0%,#fff4c32b 20%,transparent 47%,#ffc75230 92%);box-shadow:inset 0 0 5px #ffe6a4a0}
#learningRecordDialog .lr-medal-coin:not(.is-earned){filter:grayscale(1);opacity:.64}
#learningRecordDialog .lr-medal-coin.is-paid-lock{opacity:.83;filter:none;background:repeating-conic-gradient(#eee5 0deg 1.3deg,#3333 1.3deg 3deg),conic-gradient(#ddd,#686868,#eee,#7b7b7b,#ddd);border-color:#b9b9b9;box-shadow:0 3px 4px #0007,inset 0 0 0 1px #eee,inset 0 0 0 2px #707070}
#learningRecordDialog .lr-medal-coin.is-paid-lock .lr-medal-face{filter:grayscale(1);box-shadow:0 0 0 1px #565656,0 0 0 2px #ddd,inset 0 1px 4px #0008}
#learningRecordDialog .lr-medal-lock{position:absolute;right:1%;bottom:2%;width:31%;aspect-ratio:1;display:grid;place-items:center;border-radius:50%;font-size:clamp(9px,3vw,17px);background:#10264b;color:#ffcf60;border:1px solid #efc962;filter:none;line-height:1}
#learningRecordDialog .lr-medal-coin.is-rocket .lr-medal-face{background:radial-gradient(ellipse at 30% 27%,#6d81ae,#304a80 43%,#152758 75%,#091935)}
#learningRecordDialog .lr-medal-rocket{position:absolute;inset:8% 22%;transform:rotate(25deg);filter:drop-shadow(0 1px 2px #201147)}
#learningRecordDialog .lr-medal-rocket span{position:absolute;display:block}
#learningRecordDialog .lr-rocket-body{width:42%;height:67%;left:29%;top:0%;border-radius:60% 60% 26% 26% / 48% 48% 16% 16%;background:linear-gradient(90deg,#c99a3e,#fff8d5 26%,#f5e5a0 53%,#b67a24 91%);border:1px solid #ffe0a1;box-shadow:inset 2px 0 3px #fff7be}
#learningRecordDialog .lr-rocket-window{width:19%;aspect-ratio:1;left:40.5%;top:28%;border-radius:50%;background:radial-gradient(circle at 35% 25%,#fff,#78c8fa 27%,#184780 65%);border:1px solid #97601d;box-shadow:0 0 0 1px #fff6c8}
#learningRecordDialog .lr-rocket-fins{height:36%;width:72%;left:14%;top:42%;clip-path:polygon(0 88%,23% 0,77% 0,100% 88%,67% 65%,33% 65%);background:linear-gradient(90deg,#ab3433,#ffbb72,#8d3639)}
#learningRecordDialog .lr-rocket-flame{width:35%;height:37%;left:32.5%;bottom:0;clip-path:polygon(0 0,100% 0,65% 65%,50% 100%,32% 65%);background:linear-gradient(#fff7d3,#ffd669 35%,#f88c48 64%,#ca4434 95%);filter:drop-shadow(0 0 6px #ffcf77)}
#learningRecordDialog .lr-medal-overlay{position:absolute;inset:0;z-index:50;display:flex;align-items:center;justify-content:center;background:#061123c7;padding:15px;backdrop-filter:blur(2px)}
#learningRecordDialog .lr-medal-overlay[hidden]{display:none}
#learningRecordDialog .lr-medal-pop{position:relative;text-align:center;width:min(93%,350px);max-height:95%;overflow:auto;padding:21px 14px 18px;background:linear-gradient(145deg,#2e497a,#142747 65%);border:1.5px solid #ffd98a;border-radius:15px;box-shadow:0 15px 44px #000a}
#learningRecordDialog .lr-medal-pop-close{position:absolute;right:8px;top:8px;width:34px;min-height:34px;line-height:1;padding:4px;color:#ffeac3;font-size:21px}
#learningRecordDialog .lr-medal-preview{position:relative;width:min(var(--lm-size,140px),43vw,35dvh,190px);aspect-ratio:1;margin:6px auto 14px}
#learningRecordDialog .lr-medal-preview.is-earned{animation:lr-medal-pop .56s cubic-bezier(.17,.74,.2,1.3) both}
#learningRecordDialog .lr-medal-preview.is-earned .lr-medal-sheen{background:linear-gradient(115deg,transparent 35%,#fff9c97d 44%,#fffef3ed 50%,#ffe6a675 54%,transparent 66%);background-size:300% 100%;animation:lr-medal-sweep .8s .28s ease-out both}
#learningRecordDialog .lr-medal-preview.is-earned::before,#learningRecordDialog .lr-medal-preview.is-earned::after{content:"✦";position:absolute;z-index:3;color:#fffbe9;pointer-events:none;font-size:30px;line-height:1;text-shadow:0 0 5px #fff,0 0 12px #ffcc49,0 0 23px #e99a17;opacity:0;animation:lr-medal-spark .95s .32s ease-out both}
#learningRecordDialog .lr-medal-preview.is-earned::before{top:0;right:0}
#learningRecordDialog .lr-medal-preview.is-earned::after{bottom:5%;left:-2%;font-size:23px;animation-delay:.46s}
#learningRecordDialog .lr-medal-pop-name{font-size:clamp(15px,4.2vw,23px);margin:0 0 8px;border:0}
#learningRecordDialog .lr-medal-pop-rule{font-weight:700;color:#fff2d3;margin:8px 0}
#learningRecordDialog .lr-medal-pop-status{font-size:12px;color:#b9d1ec;margin:7px 0}
@keyframes lr-medal-pop{0%{transform:scale(.5);opacity:.65}72%{transform:scale(1.06)}100%{transform:scale(1);opacity:1}}
@keyframes lr-medal-sweep{0%{background-position:100% 0;opacity:0}16%{opacity:1}85%{opacity:.85}100%{background-position:0 0;opacity:0}}
@keyframes lr-medal-spark{0%{opacity:0;transform:scale(.15) rotate(-30deg)}33%{opacity:1;transform:scale(1.25) rotate(10deg)}68%{opacity:.9;transform:scale(.8)}100%{opacity:0;transform:scale(.25) rotate(40deg)}}
@media(max-height:620px){#learningRecordDialog .lr-medals{padding:5px 6px}#learningRecordDialog .lr-medal-row{gap:4px;grid-template-columns:repeat(6,minmax(0,1fr))}#learningRecordDialog .lr-medal-btn{max-width:12dvh;margin-inline:auto}#learningRecordDialog .lr-medal-row+.lr-medal-head{margin-top:4px;padding-top:4px}}
@media(prefers-reduced-motion:reduce){#learningRecordDialog .lr-medal-preview.is-earned,#learningRecordDialog .lr-medal-preview.is-earned .lr-medal-sheen{animation:none}#learningRecordDialog .lr-medal-preview.is-earned::before,#learningRecordDialog .lr-medal-preview.is-earned::after{animation:none;display:none}}

    `;document.head.append(style);
    if(!mount()){
      const observer=new MutationObserver(()=>{if(mount())observer.disconnect();});observer.observe(document.body,{childList:true,subtree:true});
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();

/* Eight-game moderated community records. Load separately from the existing quiz logic. */
(()=>{
  const site=location.pathname.split('/')[1];
  if(!['japan','japan-en','usa','usa-en','europe-hybrid','asia-hybrid'].includes(site)||window.__quizSharedLoading)return;
  window.__quizSharedLoading=true;
  const base=new URL('.',document.currentScript.src);
  const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('shared-records.css?v=mod7dd7f2',base).href;document.head.append(css);
  const js=document.createElement('script');js.src=new URL('shared-records.js?v=profiles1',base).href;js.async=true;document.head.append(js);
})();
