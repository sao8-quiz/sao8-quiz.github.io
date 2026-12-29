/* Shared character gold medals. Eligibility follows the USA/Muse reference. */
(function(){
  'use strict';
  const FREE=['first','hundred','week','clear','perfect','master'];
  const SECRET=['gold','cowboy','aloha','liberty','space','explorer'];
  const IDS=FREE.concat(SECRET);
  const CONFIGS={"japan-sana":{"count":47,"territories":["01","02","03","04","05","06","07","08","09","10","11","12","13","14","15","16","17","18","19","20","21","22","23","24","25","26","27","28","29","30","31","32","33","34","35","36","37","38","39","40","41","42","43","44","45","46","47"],"modes":["random","typing","regional","silhouette","flag","reverseEasy","reverseBlock","reverseMid","reverse"],"character":["サナちゃん","Sana","紗奈"],"area":["全47都道府県","all 47 prefectures","全日本47都道府縣"],"clear":["日本制覇","Across Japan","日本制霸"],"costumes":[["メイドサナ","おすわりメイドサナ","巫女サナ","月の天女サナ","オフィスサナ","天女サナ"],["Maid Sana","Seated maid Sana","Shrine maiden Sana","Moon fairy Sana","Office Sana","Celestial Sana"],["女僕紗奈","坐姿女僕紗奈","巫女紗奈","月之天女紗奈","辦公室紗奈","天女紗奈"]],"art":[["title-normal.webp","220%","91% 37%"],["title-lookback.webp","220%","91% 36%"],["title-crouch.webp","220%","91% 54%"],["title-peace.webp","220%","91% 37%"],["title-sparkler.webp","215%","80% 55%"],["icon-512.png","100%","50% 50%"],["title-maid.webp","205%","90% 38%"],["title-maid-seated.webp","205%","90% 53%"],["title-miko-seated.webp","150%","50% 12%"],["title-tennyo-moon.webp","115%","50% 22%"],["sana-office.webp","200%","49% 0%"],["title-tennyo.webp","220%","95% 47%"]]},"europe-rock":{"count":49,"territories":["100","112","191","196","203","208","233","246","250","268","276","300","336","348","352","372","380","428","438","440","442","470","492","498","499","528","578","616","620","642","643","674","688","703","705","724","752","756","792","804","807","826","056","040","020","070","008","051","031"],"modes":["random","regionOrder","silhouette","flag","reverseEasy","reverseBlock","reverseMid","reverse"],"character":["ロックちゃん","Rock","洛克"],"area":["全49か国","all 49 countries","全歐洲49國"],"clear":["欧州制覇","Across Europe","歐洲制霸"],"costumes":[["紫ゴスロリロック","メイドロック","シークレットメイドロック","プレミアムロック","オフィスロック","見返りロック"],["Purple gothic Rock","Maid Rock","Secret maid Rock","Premium Rock","Office Rock","Lookback Rock"],["紫色哥德蘿莉洛克","女僕洛克","秘密女僕洛克","珍藏洛克","辦公室洛克","回眸洛克"]],"art":[["rock-title-standard.webp","220%","91% 36%"],["rock-title-black-peace.webp","220%","91% 36%"],["icon-512.png","100%","50% 50%"],["clear-normal.webp","auto 110%","85% 50%"],["clear-perfect.webp","auto 110%","85% 50%"],["clear-best.webp","auto 110%","85% 50%"],["rock-title-purple.webp","220%","91% 36%"],["rock-title-maid.webp","220%","91% 36%"],["rock-title-maid-secret.webp","220%","80% 41%"],["#rockPremiumArt","220%","92% 36%","rock-title-purple.webp"],["rock-office.webp","180%","52% 0%"],["#rockLookbackArt","220%","88% 36%","rock-title-purple.webp"]]},"asia-deep":{"count":30,"territories":["104","116","144","156","158","356","360","392","398","408","410","417","418","458","462","496","524","586","608","626","702","704","762","764","795","860","096","050","064","004"],"modes":["random","regionOrder","silhouette","flag","reverseEasy","reverseBlock","reverseMid","reverse"],"character":["ディープちゃん","Deep","蒂普"],"area":["全30か国・地域","all 30 countries and regions","全亞洲30個國家及地區"],"clear":["アジア制覇","Across Asia","亞洲制霸"],"costumes":[["チャイナディープ","セーラーディープ","アイドルディープ","マーメイドディープ","忍者ディープ","冬の冒険ディープ"],["Qipao Deep","Sailor Deep","Idol Deep","Mermaid Deep","Ninja Deep","Winter explorer Deep"],["旗袍蒂普","水手服蒂普","偶像蒂普","人魚蒂普","忍者蒂普","冬日探險蒂普"]],"art":[["title.webp","220%","91% 37%"],["lookback.webp","220%","91% 36%"],["salute.webp","220%","91% 37%"],["actor.webp","100%","50% 50%"],["actor-seated.webp","100%","50% 50%"],["actor-lotus.webp","100%","50% 50%"],["qipao.webp","220%","90% 37%"],["sailor.webp","220%","90% 37%"],["secret-shore.webp","400% 300%","66.6667% 50%"],["secret-shore.webp","400% 300%","0% 100%"],["secret-sky.webp","400% 300%","66.6667% 0%"],["secret-sky.webp","400% 300%","0% 100%"]]},"south-america-papu":{"count":13,"territories":["CO","VE","GY","SR","GF","EC","PE","BR","BO","PY","CL","AR","UY"],"modes":["random","regionOrder","silhouette","flag","reverseEasy","reverseBlock","reverseMid","reverse"],"character":["パプちゃん","Papu","帕普"],"area":["全13か国・地域","all 13 countries and regions","全13個國家及地區"],"clear":["南米制覇","Across South America","南美洲制霸"],"costumes":[["探検家","探検家","探検家","探検家","探検家","探検家"],["Explorer","Explorer","Explorer","Explorer","Explorer","Explorer"],["探險家","探險家","探險家","探險家","探險家","探險家"]],"art":[["papu/basic.webp","contain","center"],["papu/research.webp","contain","center"],["papu/peace.webp","contain","center"],["papu/jump.webp","contain","center"],["papu/cheek.webp","contain","center"],["papu/hang.webp","contain","center"],["papu/nap.webp","contain","center"],["papu/campfire-still.webp","contain","center"],["papu/basic.webp","contain","center"],["papu/research.webp","contain","center"],["papu/peace.webp","contain","center"],["papu/jump.webp","contain","center"]]}};
  const site=location.pathname.split('/')[1],cfg=CONFIGS[site];
  if(!cfg||window.SeriesBadges)return;
  const KEY=site+'.play-history.v1',GIFT_KEY=site+'.gifts.v1';
  let paid=false;
  const FULL_MODES=cfg.modes;
  const GIFT_LEVELS={week:10,cowboy:50,aloha:100,liberty:250};
  const STATES=cfg.territories;
  const TEXT={
    ja:{heading:'ミューちゃん金メダル',earned:'獲得済み',locked:'未獲得',date:'獲得日',seen:'旧記録からの確認日',toast:'新しい金メダル獲得！',names:['旅の始まり','100問正解','お土産10種類','全米制覇','パーフェクト','地図博士'],rules:['クイズに初めて回答する','累計100問正解する','お土産を10種類集める','全50州のクイズをクリアする','全50州のクイズをノーミスでクリアする','全50州を習熟済みにする（各州3回答以上・正答率80%以上）']},
    en:{heading:'Muse gold medals',earned:'Collected',locked:'Not collected',date:'Earned on',seen:'Confirmed from earlier records on',toast:'New gold medal earned!',names:['First journey','100 correct','10 souvenirs','Across the USA','Perfect run','Map master'],rules:['Answer your first quiz question','Answer 100 questions correctly in total','Collect 10 different souvenirs','Clear a quiz covering all 50 states','Clear all 50 states without a wrong answer','Master all 50 states (at least 3 answers and 80% accuracy per state)']},
    tw:{heading:'繆的金牌收藏',earned:'已獲得',locked:'尚未獲得',date:'獲得日期',seen:'舊紀錄確認日期',toast:'獲得新金牌！',names:['初次旅行','答對100題','10種伴手禮','全美制霸','完美通關','地圖博士'],rules:['首次回答測驗題目','累計答對100題','收集10種不同的伴手禮','完成全美50州測驗','全美50州測驗零錯誤通關','精熟全美50州（每州至少答題3次，正確率80%以上）']}
  };
  const EXTRAS={
    ja:{oldGiftName:'お土産3種類',oldGiftPrefix:'旧条件：',oldWeekName:'7日連続',oldWeekRule:'旧条件：7日連続でクイズに回答する',secret:'シークレット金メダル（購入版限定）',mystery:'シークレット金メダル',trial:'購入版限定',pitch:'購入版で6種類の特別衣装の金メダルを集められます。',buy:'購入版について',progress:'お土産の収集数',names:['ゴールドミュー','カウボーイミュー','アロハミュー','自由の女神ミュー','宇宙飛行士ミュー','大冒険ミュー'],rules:['購入版を解除する','お土産を50種類集める','お土産を100種類集める','お土産を250種類集める','全50州を3種類のクイズモードでクリアする','他の11枚の金メダルをすべて獲得する']},
    en:{oldGiftName:'3 souvenirs',oldGiftPrefix:'Previous condition: ',oldWeekName:'7-day streak',oldWeekRule:'Previous condition: answer on 7 consecutive days',secret:'Secret gold medals (full version)',mystery:'Secret medal',trial:'Full version only',pitch:'Collect six special-costume Muse gold medals in the full version.',buy:'About the full version',progress:'Souvenirs collected',names:['Golden Muse','Cowgirl Muse','Aloha Muse','Liberty Muse','Astronaut Muse','Explorer Muse'],rules:['Unlock the full version','Collect 50 different souvenirs','Collect 100 different souvenirs','Collect 250 different souvenirs','Clear all 50 states in 3 different quiz modes','Collect all the other 11 medals']},
    tw:{oldGiftName:'3種伴手禮',oldGiftPrefix:'原取得條件：',oldWeekName:'連續7天',oldWeekRule:'原取得條件：連續7天回答測驗題目',secret:'秘密金牌（完整版限定）',mystery:'秘密金牌',trial:'完整版限定',pitch:'解鎖完整版即可收集6款繆的特別服裝金牌。',buy:'關於完整版',progress:'已收集伴手禮',names:['黃金繆','牛仔繆','夏威夷繆','自由女神繆','太空人繆','探險家繆'],rules:['解鎖完整版','收集50種不同的伴手禮','收集100種不同的伴手禮','收集250種不同的伴手禮','以3種不同測驗模式完成全美50州','收集其餘11枚金牌']}
  };
  // Extra interface languages already available in the games.
  function extraLanguage(k){
    const n=cfg.count,ja=site==='japan-sana',eu=site==='europe-rock',i=ja?0:eu?1:2;
    if(k==='es'){
      const c=cfg.character[1],area=ja?'las 47 prefecturas':eu?'los 49 países':'los 30 países y regiones';
      return {heading:'Colección de medallas de oro de '+c,earned:'Conseguida',locked:'Sin conseguir',date:'Fecha de obtención',seen:'Confirmada con registros anteriores',toast:'¡Nueva medalla de oro!',secret:'Medallas de oro secretas (versión completa)',mystery:'Medalla secreta',trial:'Solo versión completa',pitch:'Consigue seis medallas de oro de trajes especiales en la versión completa.',buy:'Sobre la versión completa',progress:'Recuerdos coleccionados',names:['Primer viaje','100 aciertos','10 recuerdos',['Todo Japón','Toda Europa','Toda Asia'][i],'Partida perfecta','Maestría del mapa',...[['Sana doncella','Sana doncella sentada','Sana sacerdotisa','Sana hada lunar','Sana de oficina','Sana celestial'],['Rock gótica violeta','Rock doncella','Rock doncella secreta','Rock prémium','Rock de oficina','Rock mirando atrás'],['Deep con qipao','Deep marinera','Deep ídolo','Deep sirena','Deep ninja','Deep exploradora de invierno']][i]],rules:['Responde tu primera pregunta','Acumula 100 respuestas correctas','Colecciona 10 recuerdos diferentes','Completa un quiz de '+area,'Completa '+area+' sin errores','Domina '+area+' (3 respuestas como mínimo y 80% de aciertos por lugar)','Desbloquea la versión completa','Colecciona 50 recuerdos diferentes','Colecciona 100 recuerdos diferentes','Colecciona 250 recuerdos diferentes','Completa '+area+' en 3 modos de juego distintos','Consigue las otras 11 medallas de oro']};
    }
    if(k==='ko'){
      const c=['사나','록','딥'][i],area=ja?'47개 도도부현':eu?'49개국':'30개 국가·지역';
      const costumes=[['메이드 사나','앉은 메이드 사나','무녀 사나','달의 선녀 사나','오피스 사나','선녀 사나'],['보라색 고스로리 록','메이드 록','시크릿 메이드 록','프리미엄 록','오피스 록','뒤돌아보는 록'],['치파오 딥','세일러복 딥','아이돌 딥','인어 딥','닌자 딥','겨울 모험 딥']][i];
      return {heading:c+' 금메달 컬렉션',earned:'획득 완료',locked:'미획득',date:'획득일',seen:'이전 기록 확인일',toast:'새 금메달 획득!',secret:'시크릿 금메달 (정식판 전용)',mystery:'시크릿 금메달',trial:'정식판 전용',pitch:'정식판에서 특별 의상 금메달 6종을 모을 수 있어요.',buy:'정식판 안내',progress:'수집한 기념품',names:['여행의 시작','100문제 정답','기념품 10종',['일본 제패','유럽 제패','아시아 제패'][i],'퍼펙트','지도 박사',...costumes],rules:['첫 퀴즈에 답하기','누적 100문제 맞히기','서로 다른 기념품 10종 모으기',area+' 전체 퀴즈 완료하기',area+' 전체 퀴즈를 오답 없이 완료하기',area+' 모두 숙달하기 (지역별 3회 이상 응답, 정답률 80% 이상)','정식판 잠금 해제하기','서로 다른 기념품 50종 모으기','서로 다른 기념품 100종 모으기','서로 다른 기념품 250종 모으기',area+' 전체 퀴즈를 3가지 모드로 완료하기','나머지 금메달 11개 모두 획득하기']};
    }
    const c=['纱奈','洛克','蒂普'][i],area=ja?'日本47个都道府县':eu?'欧洲49个国家':'亚洲30个国家和地区';
    const costumes=[['女仆纱奈','坐姿女仆纱奈','巫女纱奈','月之天女纱奈','办公室纱奈','天女纱奈'],['紫色哥特萝莉洛克','女仆洛克','秘密女仆洛克','珍藏洛克','办公室洛克','回眸洛克'],['旗袍蒂普','水手服蒂普','偶像蒂普','人鱼蒂普','忍者蒂普','冬日探险蒂普']][i];
    return {heading:c+'金牌收藏',earned:'已获得',locked:'尚未获得',date:'获得日期',seen:'旧记录确认日期',toast:'获得新金牌！',secret:'秘密金牌（完整版限定）',mystery:'秘密金牌',trial:'完整版限定',pitch:'解锁完整版即可收集6款特别服装金牌。',buy:'关于完整版',progress:'已收集伴手礼',names:['初次旅行','答对100题','10种伴手礼',['日本制霸','欧洲制霸','亚洲制霸'][i],'完美通关','地图博士',...costumes],rules:['首次回答测验题目','累计答对100题','收集10种不同的伴手礼','完成'+area+'测验','零错误完成'+area+'测验','熟练掌握'+area+'（每个地区至少答题3次，正确率80%以上）','解锁完整版','收集50种不同的伴手礼','收集100种不同的伴手礼','收集250种不同的伴手礼','以3种不同测验模式完成'+area,'收集其余11枚金牌']};
  }
  function language(){
    const lang=new URLSearchParams(location.search).get('lang')||document.documentElement.lang||(location.pathname.endsWith('/en.html')?'en':'ja');
    const k=lang==='zh-TW'||lang==='zh-Hant'?'tw':lang==='zh-CN'||lang==='zh-Hans'?'cn':lang==='ko'?'ko':lang==='es'?'es':['pt-BR','fr','de','it','id','vi','en'].includes(lang)?'en':'ja';
    if(['cn','ko','es'].includes(k))return extraLanguage(k);
    const idx=['ja','en','tw'].indexOf(k),t=TEXT[k],x=EXTRAS[k];
    const area=cfg.area[idx],unit=site==='japan-sana'?'各都道府県':'各国・地域';
    const rules=t.rules.concat(x.rules).map(rule=>{
      if(k==='ja')return rule.replace(/全50州/g,area).replace(/各州/g,unit);
      if(k==='en')return rule.replace(/all 50 states/g,area).replace(/per state/g,site==='japan-sana'?'per prefecture':'per country or region');
      return rule.replace(/全美50州/g,area).replace(/每州/g,site==='japan-sana'?'每個都道府縣':'每個國家或地區');
    });
    const names=t.names.slice();names[3]=cfg.clear[idx];
    return {...t,...x,heading:k==='ja'?cfg.character[idx]+'金メダル':k==='en'?cfg.character[idx]+' gold medals':cfg.character[idx]+'的金牌收藏',
      pitch:x.pitch.replace('Muse',cfg.character[idx]).replace('繆',cfg.character[idx]),names:names.concat(cfg.costumes[idx]),rules};
  }
  function day(){
    const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  }
  function giftCount(){
    try{
      const ids=JSON.parse(localStorage.getItem(GIFT_KEY)||'[]');
      return Array.isArray(ids)?new Set(ids.filter(id=>typeof id==='string'&&id.trim())).size:0;
    }catch{return 0;}
  }
  function qualified(d,gifts=giftCount()){
    const rows=Object.values(d.history||{}).flat().filter(r=>r&&r.done&&FULL_MODES.includes(r.mode)&&Number(r.total)===cfg.count&&Number(r.answered)===cfg.count);
    const completedModes=new Set(rows.map(r=>r.mode));
    for(const [mode,ms] of Object.entries(d.best||{}))if(FULL_MODES.includes(mode)&&Number(ms)>0)completedModes.add(mode);
    const mastered=STATES.every(ab=>{
      const v=d.states?.[ab];if(!Array.isArray(v))return false;
      const c=Number(v[0]),w=Number(v[1]);return c+w>=3&&c/(c+w)>=.8;
    });
    const free=[Number(d.correct||0)+Number(d.wrong||0)>0,Number(d.correct||0)>=100,gifts>=GIFT_LEVELS.week,completedModes.size>0,rows.some(r=>Number(r.wrong)===0&&Number(r.correct)>=cfg.count),mastered];
    return free.concat([paid,paid&&gifts>=GIFT_LEVELS.cowboy,paid&&gifts>=GIFT_LEVELS.aloha,paid&&gifts>=GIFT_LEVELS.liberty,paid&&completedModes.size>=3,paid&&IDS.slice(0,-1).every(id=>!!d.badges?.[id])]);
  }
  function collect(d,retro=false,gifts=giftCount()){
    if(d.badges&& (typeof d.badges!=='object'||Array.isArray(d.badges)))delete d.badges;
    const eligible=qualified(d,gifts),added=[];
    IDS.forEach((id,i)=>{
      const ready=i===IDS.length-1?paid&&IDS.slice(0,-1).every(k=>!!d.badges?.[k]):eligible[i];
      if(!ready||d.badges?.[id])return;
      if(!d.badges||typeof d.badges!=='object'||Array.isArray(d.badges))d.badges={};
      d.badges[id]={date:day(),retro:!!retro,...(GIFT_LEVELS[id]?{source:'souvenir'+GIFT_LEVELS[id]}:{})};
      added.push(id);
    });
    return added;
  }
  function node(tag,cls,txt){
    const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;
  }
  function pin(id,earned){
    const mystery=SECRET.includes(id)&&!earned;
    const n=node('span','series-pin series-pin-'+id+(earned?' is-earned':' is-locked')+(mystery?' is-mystery':''));
    n.setAttribute('aria-hidden','true');
    const art=node('span',mystery?'series-pin-mystery':'series-pin-art');
    let [file,size,position,fallback]=cfg.art[IDS.indexOf(id)];
    const url=file.startsWith('#')?(document.querySelector(file)?.getAttribute('src')||('/'+site+'/'+fallback)):('/'+site+'/'+file);
    art.style.backgroundImage='url('+JSON.stringify(url)+')';
    art.style.backgroundSize=size;art.style.backgroundPosition=position;
    art.dataset.series=site;n.append(art);
    if(mystery)n.append(node('span','series-pin-lock'));
    n.append(node('span','series-pin-shine'));
    return n;
  }
  function openPurchase(dialog){
    if(dialog.open)dialog.close();
    if((site==='asia-deep'||site==='south-america-papu')){
      const menu=document.querySelector('.deep-menu [data-guide="purchase"]');
      if(menu)menu.click();return;
    }
    const guide=document.getElementById('purchaseGuide'),toggle=document.getElementById('purchaseGuideToggle');
    if(guide&&!guide.open){if(toggle)toggle.click();else guide.open=true;}
  }
  function render(d){
    const dialog=document.getElementById('quizRecordDialog'),filter=dialog?.querySelector('.record-filter');
    if(!filter)return;
    let section=document.getElementById('seriesBadgeCollection');
    if(!section){
      section=node('section','series-pin-collection');section.id='seriesBadgeCollection';filter.before(section);
      // Bring the existing, localized game name into the header beside the title.
      const recordHead=dialog.querySelector('.record-head');
      const gameTitle=dialog.querySelector('.record-inner > .record-sub');
      const close=recordHead?.querySelector('.record-close');
      if(gameTitle&&close){
        gameTitle.className+=' record-title-inline';
        close.before(gameTitle);
      }
      // Keep the title and the 12-pin collection outside the scrolling records.
      const scroll=node('div','series-record-scroll');filter.before(scroll);
      while(scroll.nextSibling)scroll.append(scroll.nextSibling);
      dialog.dataset.pinsFixed='true';dialog.dataset.seriesPins=site;
      // Clear the floating preview when the player begins browsing records.
      scroll.addEventListener('scroll',()=>{
        const selected=section.querySelector('[aria-pressed="true"]');
        if(selected)selected.click();
      },{passive:true});
    }
    const scroll=dialog.querySelector('.series-record-scroll');
    if(!dialog.open&&scroll)scroll.scrollTop=0;
    const t=language(),visibleEarned=id=>!!d.badges?.[id]&&(!SECRET.includes(id)||paid);
    const displayName=(id,i)=>t.names[i];
    const displayRule=(id,i)=>t.rules[i];
    const selected=dialog.open?(section.querySelector('[aria-pressed="true"]')?.dataset.pinId||''):'';
    function header(ids,label){
      const h=node('div','series-pin-head');
      h.append(node('span','series-pin-heading',label),node('span','series-pin-count',ids.filter(visibleEarned).length+' / '+ids.length));
      return h;
    }
    const head=header(FREE,t.heading),secretHead=header(SECRET,t.secret);secretHead.className+=' series-secret-head';
    const row=node('div','series-pin-row'),secretRow=node('div','series-pin-row series-secret-row');
    row.dataset.expanded='false';secretRow.dataset.expanded='false';
    row.setAttribute('aria-label',t.heading);secretRow.setAttribute('aria-label',t.secret);
    const detail=node('div','series-pin-detail');detail.hidden=true;detail.setAttribute('aria-live','polite');
    const rows=[row,secretRow],buttons=[];
    function show(i){
      const id=IDS[i];if(!id||!visibleEarned(id))return;
      const secret=SECRET.includes(id),record=d.badges[id],activeRow=secret?secretRow:row;
      rows.forEach(r=>r.dataset.expanded=String(r===activeRow));
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pinId===id)));
      detail.dataset.zoom='true';
      const name=node('strong','series-pin-detail-name',displayName(id,i)),rule=node('span','series-pin-rule',displayRule(id,i)),date=node('span','series-pin-date',(record.retro?t.seen:t.date)+': '+record.date);
      // Only an earned medal can open its original double-size, sparkling preview.
      const preview=node('span','series-pin-preview'),copy=node('div','series-pin-detail-copy');
      const width=buttons[i].getBoundingClientRect().width;
      if(width>0)detail.style.setProperty('--series-preview-size',(width*2)+'px');
      preview.setAttribute('aria-hidden','true');preview.append(pin(id,true));copy.append(name,rule,date);detail.replaceChildren(preview,copy);
      detail.hidden=false;
    }
    IDS.forEach((id,i)=>{
      const secret=SECRET.includes(id),earned=visibleEarned(id),b=node('button','series-pin-button');
      b.type='button';b.dataset.pinId=id;b.dataset.earned=String(earned);
      b.setAttribute('aria-pressed','false');
      if(earned){
        const label=displayName(id,i);
        b.setAttribute('aria-label',label+' — '+t.earned+' — '+displayRule(id,i));
        b.title=label+' — '+t.earned;
        b.addEventListener('click',()=>{if(b.getAttribute('aria-pressed')==='true'){b.setAttribute('aria-pressed','false');rows.forEach(r=>r.dataset.expanded='false');detail.hidden=true;}else show(i);});
      }else{
        b.disabled=true;
        b.setAttribute('aria-label',secret&&!paid?t.trial:t.locked);
        b.style.setProperty('cursor','default');b.style.setProperty('opacity','1');
      }
      b.append(pin(id,earned));
      buttons.push(b);(secret?secretRow:row).append(b);
    });
    section.replaceChildren(head,row,secretHead,secretRow,detail);
    if(IDS.includes(selected)&&visibleEarned(selected))show(IDS.indexOf(selected));
  }
  let pending=[],timer=0;
  function announce(ids){
    if(!ids?.length)return;
    pending.push(...ids);
    if(timer)return;
    next();
  }
  function next(){
    const id=pending.shift();if(!id){timer=0;return;}
    const t=language(),toast=node('div','series-pin-toast');
    toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');
    const words=node('div','series-pin-toast-words');
    words.append(node('strong','',t.toast),node('span','',t.names[IDS.indexOf(id)]));
    toast.append(pin(id,true),words,node('span','series-pin-spark','✦'));
    document.body.append(toast);
    timer=setTimeout(()=>{toast.remove();timer=0;next();},3000);
  }
  function purchaseState(){
    if((site==='asia-deep'||site==='south-america-papu'))return document.getElementById('deepPanel')?.dataset.paid==='true';
    const el=document.getElementById(site==='japan-sana'?'sanaPaidBadge':'rockPaidBadge');
    return !!el&&!el.hidden;
  }
  function readRecord(){
    try{
      const raw=localStorage.getItem(KEY);
      if(!raw)return {v:1};
      const d=JSON.parse(raw);return d&&d.v===1?d:null;
    }catch{return null;}
  }
  function refresh(_unused,retro=false){
    paid=purchaseState();
    const d=readRecord();if(!d)return [];
    const added=collect(d,retro);
    if(added.length){
      try{localStorage.setItem(KEY,JSON.stringify(d));}catch{return [];}
      if(!retro)announce(added);
    }
    if(document.getElementById('quizRecordDialog')?.open)render(d);
    return added;
  }
  function init(){
    const dialog=document.getElementById('quizRecordDialog'),history=window.QuizPlayHistory;
    if(!dialog||!history||history.key!==KEY)return;
    // Wrap the existing public answer entry point after the original has saved.
    // No changes to gameplay, mode counters, or quiz storage keys.
    const original=history.answer;
    history.answer=function(...args){
      const result=original.apply(this,args);
      try{refresh();}catch(e){console.warn('Series badges:',e);}
      return result;
    };
    refresh(undefined,true);
    const d=readRecord();if(d)render(d);
    new MutationObserver(()=>{
      if(dialog.open){const scroll=dialog.querySelector('.series-record-scroll');if(scroll)scroll.scrollTop=0;refresh(undefined,true);}
      else{const selected=dialog.querySelector('.series-pin-button[aria-pressed="true"]');if(selected)selected.click();}
    }).observe(dialog,{attributes:true,attributeFilter:['open']});
    const status=document.getElementById((site==='asia-deep'||site==='south-america-papu')?'deepPanel':site==='japan-sana'?'sanaPaidBadge':'rockPaidBadge');
    if(status)new MutationObserver(()=>refresh(undefined,true)).observe(status,{attributes:true,attributeFilter:['hidden','data-paid']});
    window.addEventListener('storage',e=>{if(e.key===KEY||e.key===GIFT_KEY||e.key===null)refresh(undefined,true);});
    window.addEventListener('rock-unlocked',()=>refresh(undefined,true));
  }
  window.SeriesBadges={refresh};
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',init,{once:true});
  else init();
})();
