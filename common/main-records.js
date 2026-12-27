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
