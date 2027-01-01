// One blank-map record per game. Keep ordinary quiz data and display preferences local.
window.openBlankRecords = (() => {
  const legacyKeys = {
    japan: ['jpq_study_v1','jpqen_study_v1'],
    usa: ['usq_blank_v1','usqen_blank_v1'],
    asia: ['asia_hybrid_ja_blank_v1','asia_hybrid_en_blank_v1'],
    europe: ['eu_hybrid_ja_blank_v1','eu_hybrid_en_blank_v1']
  };
  const roundFields = ['blank','blankCapitals','blankSubject','blankTimers','mapRound',
    'blankMode','capitalBlankMode','blankOrder','capitalBlankOrder'];
  const japanFields = [...roundFields,'blankRecent','blankBest','blankHistory'];
  const otherFields = ['recent','best','history'];

  // Old saves lack timestamps. Alternate newest entries, preserving order within each source.
  function combine(a=[], b=[], limit) {
    const result=[];
    for(let i=0; i<Math.max(a.length,b.length) && result.length<limit; i++) {
      if(i<a.length) result.push(a[i]);
      if(i<b.length) result.push(b[i]);
    }
    return result.slice(0,limit);
  }
  function attempts(a={}, b={}) {
    const result={...a,...b};
    for(const code of Object.keys(result)) {
      const left=[...(a[code]||'')].reverse(), right=[...(b[code]||'')].reverse();
      result[code]=combine(left,right,10).reverse().join('');
    }
    return result;
  }
  function best(a={}, b={}) {
    const result={};
    for(const source of [a,b]) for(const [k,time] of Object.entries(source)) {
      if(Number.isFinite(time) && time>0) result[k]=Math.min(result[k]||Infinity,time);
    }
    return result;
  }
  function japanRecent(s) {
    if(s.blankRecent) return s.blankRecent;
    const recent={places:{},capitals:{}};
    const capitals=s.blankSubject==='capitals';
    const filled=(capitals?s.blankCapitals:s.blank)||{}, wrong=s.mapRound?.wrong||{};
    for(const c of Object.keys({...filled,...wrong})) {
      recent[capitals?'capitals':'places'][c]=
        ('0'.repeat(Math.min(10,wrong[c]||0))+(filled[c]?'1':'')).slice(-10);
    }
    return recent;
  }
  function merge(a,b,japan) {
    if(!japan) return {
      recent:[0,1].map(i=>attempts(a.recent?.[i],b.recent?.[i])),
      history:[0,1].map(i=>combine(a.history?.[i],b.history?.[i],5)),
      best:best(a.best,b.best)
    };
    // Keep the timer, question order and filled map from a single consistent round.
    const progress=s=>Object.keys(s.blank||{}).length+Object.keys(s.blankCapitals||{}).length;
    const source=(progress(b)>progress(a) || (!progress(a) && !a.mapRound && b.mapRound)) ? b : a;
    const result={blank:{},blankCapitals:{},blankRecent:{},blankHistory:{},blankBest:best(a.blankBest,b.blankBest)};
    for(const field of roundFields) if(field in source) result[field]=source[field];
    const left=japanRecent(a),right=japanRecent(b);
    for(const subject of ['places','capitals']) {
      result.blankRecent[subject]=attempts(left[subject],right[subject]);
      result.blankHistory[subject]=combine(a.blankHistory?.[subject],b.blankHistory?.[subject],5);
    }
    return result;
  }
  return function open(game,en) {
    const scope=window.studyLearner?.key || (k=>k);
    const key=scope('blank_records_'+game+'_v1'), keys=legacyKeys[game].map(scope);
    const fields=game==='japan'?japanFields:otherFields;
    const local=s=>Object.fromEntries(Object.entries(s).filter(([k])=>!fields.includes(k)));
    const shared=s=>Object.fromEntries(Object.entries(s).filter(([k])=>fields.includes(k)));
    function read(k) {
      try { return JSON.parse(localStorage.getItem(k)||'{}')||{}; }
      catch { return {}; }
    }
    const state={};
    let snapshot;
    try {
      const previous=keys.map(read);
      snapshot=localStorage.getItem(key);
      const records=snapshot===null?merge(...previous,game==='japan'):JSON.parse(snapshot);
      Object.assign(state,local(previous[+en]),records);
      if(snapshot===null) {
        // Commit before retiring old records. An empty shared record also counts as migrated.
        const data=JSON.stringify(records);
        localStorage.setItem(key,data);
        snapshot=data;
        previous.forEach((s,i)=>{
          if(fields.some(k=>k in s)) localStorage.setItem(keys[i],JSON.stringify(local(s)));
        });
      }
    } catch { /* Storage can be disabled. The current session still works in memory. */ }
    function save() {
      if(window.studyLearner?.current?.()===false)return;
      try {
        // A tab left open before a reset must not restore its old copy.
        if(localStorage.getItem(key)===snapshot) {
          const data=JSON.stringify(shared(state));
          if(data!==snapshot) {
            localStorage.setItem(key,data);
            snapshot=data;
          }
        }
        if(snapshot!=null) localStorage.setItem(keys[+en],JSON.stringify(local(state)));
      } catch {}
    }
    // A language switch may return to an older tab via the browser's back cache.
    function watch(redraw,signal) {
      function refresh() {
        let data;
        try { data=localStorage.getItem(key); } catch { return; }
        if(!data || data===snapshot) return;
        const records=JSON.parse(data);
        snapshot=data;
        for(const field of fields) delete state[field];
        Object.assign(state,records);
        redraw();
      }
      window.addEventListener('storage',e=>{ if(e.key===key) refresh(); },{signal});
      window.addEventListener('pageshow',refresh,{signal});
    }
    return {state,save,watch};
  };
})();
