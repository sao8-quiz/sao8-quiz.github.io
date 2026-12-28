// The main quiz has its own store, independent of the blank map and user settings.
window.mainRecords = (() => {
  const game=document.currentScript.dataset.game;
  const en=document.documentElement.lang==='en';
  const key='main_records_'+game+'_v1';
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
  function legacy(prefix) {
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
  function migrate() {
    const [a,b]=prefixes[game].map(legacy);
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
  return {get,set,region};
})();
// Learning editions only: a cumulative, language-independent learning journal.
// Existing quiz progress, purchases and blank-map records remain untouched.
(() => {
  'use strict';
  const game=document.currentScript?.dataset.game;
  if(!['japan','usa','europe','asia'].includes(game)||!window.mainRecords||window.learningRecords)return;
  const hybrid=game==='europe'||game==='asia';
  const count={japan:47,usa:50,europe:49,asia:30}[game];
  const key='learning_records_'+game+'_v1', stateKey='main_records_'+game+'_v1';
  const locales=['ja','en','zh-TW','zh-CN','ko','es'];
  const locale=()=>{const q=new URLSearchParams(location.search).get('lang');return locales.includes(q)?q:locales.includes(document.documentElement.lang)?document.documentElement.lang:'ja';};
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
  const seed=()=>({v:1,all:stats(),byMode:{},history:{},active:{},best:{},legacyMap:hybrid?{}:copy(mainRecords.get('mastery')||{})});
  let memory=read(key)||seed(),failed=false;
  const save=d=>{memory=d;try{localStorage.setItem(key,JSON.stringify(d));failed=false;}catch(_){failed=true;}};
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
        run.done=done;
        const row={id:run.id,updated:Date.now(),mode,correct:run.correct,wrong:run.wrong,ms:run.ms,answered:Math.min(total,answered(b)),total,done,partial:run.partial};
        const rows=d.history[mode]||[];
        d.history[mode]=[row,...rows.filter(r=>r.id!==row.id)].slice(0,10);
        dirty=true;clock.ms=0;
      }
    }else if(changedQuestion||dc<0||dw<0)clock.ms=0;
    clock.mode=mode;clock.last=performance.now();
    if(dirty)save(d);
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
  window.learningRecords={get:journal};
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
  function render(){
    const data=journal(),s=selected==='all'?data.all:data.byMode[selected]||stats();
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
    dialog.append(head,inner);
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
    `;document.head.append(style);
    if(!mount()){
      const observer=new MutationObserver(()=>{if(mount())observer.disconnect();});observer.observe(document.body,{childList:true,subtree:true});
    }
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',setup,{once:true});else setup();
})();
