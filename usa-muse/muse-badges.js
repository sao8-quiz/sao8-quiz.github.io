/* Muse learning badges — stored with the existing v1 play record. */
(function(){
  'use strict';
  const IDS=['first','hundred','week','clear','perfect','master'];
  const STATES='AK AL AR AZ CA CO CT DE FL GA HI IA ID IL IN KS KY LA MA MD ME MI MN MO MS MT NC ND NE NH NJ NM NV NY OH OK OR PA RI SC SD TN TX UT VA VT WA WI WV WY'.split(' ');
  const TEXT={
    ja:{heading:'ミューちゃん缶バッジ',earned:'獲得済み',locked:'未獲得',date:'獲得日',seen:'旧記録からの確認日',toast:'新しい缶バッジ獲得！',names:['旅の始まり','100問正解','7日連続','全米制覇','パーフェクト','地図博士'],rules:['クイズに初めて回答する','累計100問正解する','7日連続でクイズに回答する','全50州のクイズをクリアする','全50州のクイズをノーミスでクリアする','全50州を習熟済みにする（各州3回答以上・正答率80%以上）']},
    en:{heading:'Muse pin collection',earned:'Collected',locked:'Not collected',date:'Earned on',seen:'Confirmed from earlier records on',toast:'New pin collected!',names:['First journey','100 correct','7-day streak','Across the USA','Perfect run','Map master'],rules:['Answer your first quiz question','Answer 100 questions correctly in total','Answer quiz questions on 7 consecutive days','Clear a quiz covering all 50 states','Clear all 50 states without a wrong answer','Master all 50 states (at least 3 answers and 80% accuracy per state)']},
    tw:{heading:'繆的圓形徽章收藏',earned:'已獲得',locked:'尚未獲得',date:'獲得日期',seen:'舊紀錄確認日期',toast:'獲得新徽章！',names:['初次旅行','答對100題','連續7天','全美制霸','完美通關','地圖博士'],rules:['首次回答測驗題目','累計答對100題','連續7天回答測驗題目','完成全美50州測驗','全美50州測驗零錯誤通關','精熟全美50州（每州至少答題3次，正確率80%以上）']}
  };
  function language(){
    const lang=new URLSearchParams(location.search).get('lang')||document.documentElement.lang||'ja';
    if(lang==='zh-TW'||lang==='zh-Hant'||lang==='zh-CN'||lang==='zh-Hans')return TEXT.tw;
    return lang==='en'||lang==='ko'||lang==='es'||location.pathname.endsWith('/en.html')?TEXT.en:TEXT.ja;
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
  function qualified(d){
    const rows=Object.values(d.history||{}).flat().filter(r=>r&&r.done&&r.mode!=='weak'&&Number(r.total)===50&&Number(r.answered)===50);
    const best=Object.entries(d.best||{}).some(([mode,ms])=>mode!=='weak'&&Number(ms)>0);
    const mastered=STATES.every(ab=>{
      const v=d.states?.[ab];if(!Array.isArray(v))return false;
      const c=Number(v[0]),w=Number(v[1]);return c+w>=3&&c/(c+w)>=.8;
    });
    return [Number(d.correct||0)+Number(d.wrong||0)>0,Number(d.correct||0)>=100,consecutive(d.days)>=7,rows.length>0||best,rows.some(r=>Number(r.wrong)===0&&Number(r.correct)>=50),mastered];
  }
  function collect(d,retro=false){
    const eligible=qualified(d),added=[];
    IDS.forEach((id,i)=>{
      if(!eligible[i]||d.badges?.[id])return;
      if(!d.badges||typeof d.badges!=='object'||Array.isArray(d.badges))d.badges={};
      d.badges[id]={date:day(),retro:!!retro};
      added.push(id);
    });
    return added;
  }
  function node(tag,cls,txt){
    const n=document.createElement(tag);if(cls)n.className=cls;if(txt!==undefined)n.textContent=txt;return n;
  }
  function pin(id,earned){
    const n=node('span','muse-pin muse-pin-'+id+(earned?' is-earned':' is-locked'));
    n.setAttribute('aria-hidden','true');
    n.append(node('span','muse-pin-art'),node('span','muse-pin-shine'));
    return n;
  }
  function render(d){
    const dialog=document.getElementById('museRecordDialog'),filter=dialog?.querySelector('.record-filter');
    if(!filter)return;
    let section=document.getElementById('museBadgeCollection');
    if(!section){section=node('section','muse-pin-collection');section.id='museBadgeCollection';filter.before(section);}
    const t=language(),count=IDS.filter(id=>d.badges?.[id]).length;
    const selected=dialog.open?(section.querySelector('[aria-pressed="true"]')?.dataset.pinId||''):'';
    const head=node('div','muse-pin-head');
    head.append(node('span','muse-pin-heading',t.heading),node('span','muse-pin-count',count+' / '+IDS.length));
    const row=node('div','muse-pin-row');row.dataset.expanded='false';
    row.setAttribute('aria-label',t.heading);
    const detail=node('div','muse-pin-detail');detail.hidden=true;detail.setAttribute('aria-live','polite');
    function show(i){
      const id=IDS[i],record=d.badges?.[id];
      row.dataset.expanded=String(!!record);
      row.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.pinId===id)));
      detail.replaceChildren(node('strong','muse-pin-detail-name',t.names[i]),node('span','muse-pin-rule',t.rules[i]),node('span','muse-pin-date',record?(record.retro?t.seen:t.date)+': '+record.date:t.locked));
      detail.hidden=false;
    }
    IDS.forEach((id,i)=>{
      const earned=!!d.badges?.[id],b=node('button','muse-pin-button');
      b.type='button';b.dataset.pinId=id;b.dataset.earned=String(earned);
      b.setAttribute('aria-label',t.names[i]+' — '+(earned?t.earned:t.locked)+' — '+t.rules[i]);
      b.setAttribute('aria-pressed','false');b.title=t.names[i]+' — '+(earned?t.earned:t.locked);
      b.append(pin(id,earned));
      b.addEventListener('click',()=>{if(b.getAttribute('aria-pressed')==='true'){b.setAttribute('aria-pressed','false');row.dataset.expanded='false';detail.hidden=true;}else show(i);});
      row.append(b);
    });
    section.replaceChildren(head,row,detail);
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
  window.MuseBadges={collect,render,announce,qualified,consecutive};
})();
