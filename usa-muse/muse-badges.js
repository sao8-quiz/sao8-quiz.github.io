/* Muse learning badges — stored with the existing v1 play record. */
(function(){
  'use strict';
  const FREE=['first','hundred','week','clear','perfect','master'];
  const SECRET=['gold','cowboy','aloha','liberty','space','explorer'];
  const IDS=FREE.concat(SECRET);
  let paid=false;
  const FULL_MODES=['random','regional','silhouette','flag','capital','reverseEasy','reverseBlock','reverseMid','reverse'];
  const GIFT_LEVELS={week:10,cowboy:50,aloha:100,liberty:250};
  const OLD_GIFT_LEVELS={week:3,cowboy:5,aloha:20,liberty:50};
  const STATES='AK AL AR AZ CA CO CT DE FL GA HI IA ID IL IN KS KY LA MA MD ME MI MN MO MS MT NC ND NE NH NJ NM NV NY OH OK OR PA RI SC SD TN TX UT VA VT WA WI WV WY'.split(' ');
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
  function language(){
    const lang=new URLSearchParams(location.search).get('lang')||document.documentElement.lang||'ja';
    const k=lang==='zh-TW'||lang==='zh-Hant'||lang==='zh-CN'||lang==='zh-Hans'?'tw':lang==='en'||lang==='ko'||lang==='es'||location.pathname.endsWith('/en.html')?'en':'ja';
    const t=TEXT[k],x=EXTRAS[k];
    return {...t,...x,names:t.names.concat(x.names),rules:t.rules.concat(x.rules)};
  }
  function day(){
    const d=new Date();return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  }
  function consecutive(days){
    let longest=0,run=0,previous=null;
    for(const k of Object.keys(days||{}).sort()){
      if(!/^\d{4}-\d{2}-\d{2}$/.test(k)||!Array.isArray(days[k])||!(Number(days[k][0])+Number(days[k][1])>0))continue;
      const n=Date.parse(k+'T00:00:00Z')/86400000;
      if(!Number.isFinite(n))continue;
      run=n===previous+1?run+1:1;
      longest=Math.max(longest,run);previous=n;
    }
    return longest;
  }
  function giftCount(){
    try{
      const ids=JSON.parse(localStorage.getItem('usa-muse.gifts.v1')||'[]');
      return Array.isArray(ids)?new Set(ids.filter(id=>typeof id==='string'&&id.trim())).size:0;
    }catch{return 0;}
  }
  function qualified(d,gifts=giftCount()){
    const rows=Object.values(d.history||{}).flat().filter(r=>r&&r.done&&FULL_MODES.includes(r.mode)&&Number(r.total)===50&&Number(r.answered)===50);
    const completedModes=new Set(rows.map(r=>r.mode));
    for(const [mode,ms] of Object.entries(d.best||{}))if(FULL_MODES.includes(mode)&&Number(ms)>0)completedModes.add(mode);
    const mastered=STATES.every(ab=>{
      const v=d.states?.[ab];if(!Array.isArray(v))return false;
      const c=Number(v[0]),w=Number(v[1]);return c+w>=3&&c/(c+w)>=.8;
    });
    const free=[Number(d.correct||0)+Number(d.wrong||0)>0,Number(d.correct||0)>=100,gifts>=GIFT_LEVELS.week,completedModes.size>0,rows.some(r=>Number(r.wrong)===0&&Number(r.correct)>=50),mastered];
    return free.concat([paid,paid&&gifts>=GIFT_LEVELS.cowboy,paid&&gifts>=GIFT_LEVELS.aloha,paid&&gifts>=GIFT_LEVELS.liberty,paid&&completedModes.size>=3,paid&&IDS.slice(0,-1).every(id=>!!d.badges?.[id])]);
  }
  function collect(d,retro=false,gifts=giftCount()){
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
    const n=node('span','muse-pin muse-pin-'+id+(earned?' is-earned':' is-locked')+(mystery?' is-mystery':''));
    n.setAttribute('aria-hidden','true');
    if(mystery)n.append(node('span','muse-pin-mystery','?'),node('span','muse-pin-lock'));
    else n.append(node('span','muse-pin-art'));
    n.append(node('span','muse-pin-shine'));
    return n;
  }
  function openPurchase(dialog){
    if(dialog.open)dialog.close();
    const guide=document.getElementById('purchaseGuide'),toggle=document.getElementById('purchaseGuideToggle');
    if(guide&&!guide.open){if(toggle)toggle.click();else guide.open=true;}
  }
  function render(d){
    const dialog=document.getElementById('museRecordDialog'),filter=dialog?.querySelector('.record-filter');
    if(!filter)return;
    let section=document.getElementById('museBadgeCollection');
    if(!section){
      section=node('section','muse-pin-collection');section.id='museBadgeCollection';filter.before(section);
      // Bring the existing, localized game name into the header beside the title.
      const recordHead=dialog.querySelector('.record-head');
      const gameTitle=dialog.querySelector('.record-inner > .record-sub');
      const close=recordHead?.querySelector('.record-close');
      if(gameTitle&&close){
        gameTitle.className+=' record-title-inline';
        close.before(gameTitle);
      }
      // Keep the title and the 12-pin collection outside the scrolling records.
      const scroll=node('div','muse-record-scroll');filter.before(scroll);
      while(scroll.nextSibling)scroll.append(scroll.nextSibling);
      dialog.dataset.pinsFixed='true';
      // Clear the floating preview when the player begins browsing records.
      scroll.addEventListener('scroll',()=>{
        const selected=section.querySelector('[aria-pressed="true"]');
        if(selected)selected.click();
      },{passive:true});
    }
    const scroll=dialog.querySelector('.muse-record-scroll');
    if(!dialog.open&&scroll)scroll.scrollTop=0;
    const t=language(),visibleEarned=id=>!!d.badges?.[id]&&(!SECRET.includes(id)||paid);
    const oldWeek=id=>id==='week'&&!!d.badges?.week&&!String(d.badges.week.source||'').startsWith('souvenir');
    const oldGift=id=>visibleEarned(id)&&!!OLD_GIFT_LEVELS[id]&&!oldWeek(id)&&d.badges[id].source!=='souvenir'+GIFT_LEVELS[id];
    const displayName=(id,i)=>oldWeek(id)?t.oldWeekName:id==='week'&&oldGift(id)?t.oldGiftName:t.names[i];
    const displayRule=(id,i)=>oldWeek(id)?t.oldWeekRule:oldGift(id)?t.oldGiftPrefix+t.rules[i].replace(String(GIFT_LEVELS[id]),String(OLD_GIFT_LEVELS[id])):t.rules[i];
    const selected=dialog.open?(section.querySelector('[aria-pressed="true"]')?.dataset.pinId||''):'';
    function header(ids,label){
      const h=node('div','muse-pin-head');
      h.append(node('span','muse-pin-heading',label),node('span','muse-pin-count',ids.filter(visibleEarned).length+' / '+ids.length));
      return h;
    }
    const head=header(FREE,t.heading),secretHead=header(SECRET,t.secret);secretHead.className+=' muse-secret-head';
    const row=node('div','muse-pin-row'),secretRow=node('div','muse-pin-row muse-secret-row');
    row.dataset.expanded='false';secretRow.dataset.expanded='false';
    row.setAttribute('aria-label',t.heading);secretRow.setAttribute('aria-label',t.secret);
    const detail=node('div','muse-pin-detail');detail.hidden=true;detail.setAttribute('aria-live','polite');
    const rows=[row,secretRow],buttons=[];
    function show(i){
      const id=IDS[i],secret=SECRET.includes(id),record=visibleEarned(id)?d.badges[id]:null,activeRow=secret?secretRow:row;
      rows.forEach(r=>r.dataset.expanded=String(r===activeRow&&!!record));
      buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pinId===id)));
      detail.dataset.zoom=String(!!record);
      if(secret&&!paid){
        const buy=node('button','muse-pin-buy',t.buy);buy.type='button';buy.addEventListener('click',e=>{e.stopPropagation();openPurchase(dialog);});
        detail.replaceChildren(node('strong','muse-pin-detail-name',t.mystery+' '+(i+1)+' — '+t.trial),node('span','muse-pin-rule',t.rules[i]));
        if(GIFT_LEVELS[id])detail.append(node('span','muse-pin-progress',t.progress+': '+Math.min(giftCount(),GIFT_LEVELS[id])+' / '+GIFT_LEVELS[id]));
        detail.append(node('span','muse-pin-date',t.pitch),buy);
      }else{
        const name=node('strong','muse-pin-detail-name',secret&&!record?t.mystery:displayName(id,i)),rule=node('span','muse-pin-rule',displayRule(id,i)),date=node('span','muse-pin-date',record?(record.retro?t.seen:t.date)+': '+record.date:t.locked);
        if(record){
          // A double-size preview grows forward without covering any of the twelve slots.
          const preview=node('span','muse-pin-preview'),copy=node('div','muse-pin-detail-copy');
          const width=buttons[i].getBoundingClientRect().width;
          if(width>0)detail.style.setProperty('--muse-preview-size',(width*2)+'px');
          preview.setAttribute('aria-hidden','true');preview.append(pin(id,true));copy.append(name,rule,date);detail.replaceChildren(preview,copy);
        }else{
          detail.replaceChildren(name,rule,date);
          if(GIFT_LEVELS[id])detail.append(node('span','muse-pin-progress',t.progress+': '+Math.min(giftCount(),GIFT_LEVELS[id])+' / '+GIFT_LEVELS[id]));
        }
      }
      detail.hidden=false;
    }
    IDS.forEach((id,i)=>{
      const secret=SECRET.includes(id),earned=visibleEarned(id),b=node('button','muse-pin-button');
      const label=secret&&!earned?t.mystery+' '+(i+1):displayName(id,i);
      const description=secret&&!paid?t.trial+' — '+displayRule(id,i):displayRule(id,i);
      b.type='button';b.dataset.pinId=id;b.dataset.earned=String(earned);
      b.setAttribute('aria-label',label+' — '+(earned?t.earned:t.locked)+' — '+description);
      b.setAttribute('aria-pressed','false');b.title=label+' — '+(secret&&!paid?t.trial:earned?t.earned:t.locked);
      b.append(pin(id,earned));
      b.addEventListener('click',()=>{if(b.getAttribute('aria-pressed')==='true'){b.setAttribute('aria-pressed','false');rows.forEach(r=>r.dataset.expanded='false');detail.hidden=true;}else show(i);});
      buttons.push(b);(secret?secretRow:row).append(b);
    });
    section.replaceChildren(head,row,secretHead,secretRow,detail);
    if(IDS.includes(selected))show(IDS.indexOf(selected));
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
    const t=language(),toast=node('div','muse-pin-toast');
    toast.setAttribute('role','status');toast.setAttribute('aria-live','polite');
    const words=node('div','muse-pin-toast-words');
    words.append(node('strong','',t.toast),node('span','',t.names[IDS.indexOf(id)]));
    toast.append(pin(id,true),words,node('span','muse-pin-spark','✦'));
    document.body.append(toast);
    timer=setTimeout(()=>{toast.remove();timer=0;next();},3000);
  }
  window.MuseBadges={collect,render,announce,qualified,consecutive,giftCount,setPaid(v){paid=v===true;}};
})();
