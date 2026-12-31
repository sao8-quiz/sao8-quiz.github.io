// Show other character titles first when browsing from a character game.
window.mountQuizSeries = function(button, host = null) {
  const stage = button.closest(host ? '.muse-splash,.sana-splash,.rock-splash,.deep-art' : '.pt-stage,main');
  const pop = host && host.id==='deepSeriesPanel';
  const togglePop = pop ? button.onclick : null;
  const current = location.pathname.split('/')[1].replace(/-en$/, '');
  const cn=new URLSearchParams(location.search).get('lang')==='zh-CN';
  const lang = (window.QuizLocale||document.documentElement.lang.startsWith('en')) ? 1 :
    cn || new URLSearchParams(location.search).get('lang') === 'zh-TW' ? 2 : 0;
  const tr = (ja,en,tw) => [ja,en,tw][lang];
  const study = [
    ['usa','全米50州','50 U.S. States','美國50州'],
    ['japan','日本全国47都道府県','Japan · 47 Prefectures','日本47都道府縣'],
    ['europe-hybrid','ヨーロッパ','Europe','歐洲'],
    ['asia-hybrid','アジア','Asia','亞洲']
  ];
  const journey = [
    ['usa-muse','ミューちゃん','Mu','繆'],
    ['japan-sana','サナちゃん','Sana','紗奈'],
    ['europe-rock','ロックちゃん','Rock','洛克'],
    ['asia-deep','ディープちゃん','Deep','蒂普'],
    ['south-america-papu','パプちゃん','Papu','帕普']
  ];
  const style = document.createElement('style');
  style.textContent = `
    #quizSeriesBox{position:absolute;z-index:40;width:min(94%,446px);box-sizing:border-box;
      background:#0d1b46;color:#fff5e2;border:1px solid #d9b25f;border-radius:16px;
      box-shadow:0 8px 24px #0005;padding:9px 12px;overflow:auto;overscroll-behavior:contain;
      container-type:inline-size;text-align:left;font:700 16px/1.4 system-ui,sans-serif}
    #quizSeriesBox[hidden]{display:none!important}
    #quizSeriesBox .qs-heading{font-size:clamp(14px,4.8cqw,19px);color:#ffda82;text-align:center;padding:2px 0 4px}
    #quizSeriesBox a{display:flex;align-items:center;justify-content:space-between;gap:2cqw;
      padding:0 1cqw;min-height:clamp(44px,13cqw,60px);color:#fff5e2;text-decoration:none;
      font-weight:700;font-size:min(4.6cqw,18px);white-space:nowrap;border-radius:0}
    #quizSeriesBox a+a{border-top:1px solid #ffffff40}
    #quizSeriesBox a:hover,#quizSeriesBox a:focus-visible{background:#203973;outline:1px solid #ffda82}
    #quizSeriesBox .qs-label{display:block;min-width:0;flex:1;white-space:nowrap;line-height:1.35}
    #quizSeriesBox img{width:min(12cqw,48px);height:min(12cqw,48px);border-radius:50%;object-fit:cover}
    #quizSeriesBox small{display:block;font:inherit;font-size:.9em;color:#c5e3ff}
    #quizSeriesBox .qs-guide{padding-block:6px}
    #quizSeriesBox .qs-arrow{flex:none;font:500 17px system-ui}
    #usaHome [data-go=series] i{display:inline-block;font-style:normal}
    #usaHome [data-go=series][aria-expanded=true],#plainTitle .pt-menu .pt-series[aria-expanded=true]{outline:2px solid #cf5835;outline-offset:2px}
  `;
  document.head.append(style);
  const box=document.createElement('div');
  box.id='quizSeriesBox';box.hidden=true;box.setAttribute('role','navigation');
  if(host){
    if(pop){
      // Let Deep's existing guide controller manage dismissal and other panels.
      button.onclick=null;
      host.replaceChildren(box);
      new MutationObserver(()=>{if(host.hidden&&page)show(0)})
        .observe(host,{attributes:true,attributeFilter:['hidden']});
    }else{
      host.querySelector('nav').replaceWith(box);
      host.addEventListener('toggle',()=>{if(!host.open&&page)show(0)});
    }
    button.style.touchAction='manipulation';
    style.textContent+=`
      #deepSeriesPanel:not([hidden]){display:contents!important}
      #deepSeriesPanel::before,#deepSeriesPanel::after{display:none!important}
      :is(#museSeries,#sanaSeries,#rockSeries,#deepSeriesPanel) #quizSeriesBox{z-index:60;pointer-events:auto;width:auto;right:1.4%;padding:5px 1.4cqw;
        border-radius:12px;max-height:78%;overflow-x:hidden}
      :is(#museSeries,#sanaSeries,#rockSeries,#deepSeriesPanel) #quizSeriesBox .qs-heading{font-size:clamp(12px,8.4cqw,19px);line-height:1.3}
      :is(#museSeries,#sanaSeries,#rockSeries,#deepSeriesPanel) #quizSeriesBox a{white-space:normal;box-sizing:border-box;min-height:44px;
        font-size:clamp(12px,8.6cqw,18px);padding:6px 0;gap:2cqw}
      :is(#museSeries,#sanaSeries,#rockSeries,#deepSeriesPanel) #quizSeriesBox .qs-label{white-space:normal;overflow-wrap:anywhere;line-height:1.32;text-wrap:pretty}
      :is(#museSeries,#sanaSeries,#rockSeries,#deepSeriesPanel) #quizSeriesBox small{font-size:max(11px,.9em)}
      :is(#museSeries,#sanaSeries,#rockSeries,#deepSeriesPanel) #quizSeriesBox .qs-sana small{white-space:nowrap;font-size:min(16px,7.55cqw)}
      :is(#museSeries,#sanaSeries,#rockSeries,#deepSeriesPanel) #quizSeriesBox .qs-sana:lang(en) small{font-size:min(16px,6.1cqw)}
      :is(#museSeries,#sanaSeries,#rockSeries,#deepSeriesPanel) #quizSeriesBox img{width:20cqw;height:20cqw;flex:none}
      :is(#museSeries,#sanaSeries,#rockSeries,#deepSeriesPanel) #quizSeriesBox .qs-arrow{font-size:clamp(10px,6.5cqw,15px)}
      :is(#museSeries,#sanaSeries,#rockSeries,#deepSeriesPanel) #quizSeriesBox .qs-guide .qs-arrow{display:none}
      @container (max-width:185px){:is(#museSeries,#sanaSeries,#rockSeries,#deepSeriesPanel) #quizSeriesBox .qs-arrow{display:none}}
      @media(prefers-reduced-motion:no-preference){
        :is(#museSeries,#sanaSeries,#rockSeries,#deepSeriesPanel) #quizSeriesBox{animation:museSlideRight .18s ease-out}
        @keyframes museSlideRight{from{opacity:0;transform:translateX(-8px)}}
      }
      :is(#museSeries,#sanaSeries,#rockSeries,#deepTitle) [data-series-page="1"] :is(.muse-series-caret,.sana-series-caret,.rock-series-caret,.deep-caret){transform:rotate(90deg)}
      :is(#museSeries,#sanaSeries,#rockSeries,#deepTitle) [data-series-page="2"] :is(.muse-series-caret,.sana-series-caret,.rock-series-caret,.deep-caret){transform:rotate(-90deg)}
      :is(#museSeries,#sanaSeries,#rockSeries,#deepTitle) [data-series-page="3"] :is(.muse-series-caret,.sana-series-caret,.rock-series-caret,.deep-caret){transform:rotate(180deg)}
    `;
  }else stage.append(box);
  button.setAttribute('aria-controls',box.id);
  button.setAttribute('aria-expanded','false');
  const groups = journey.some(([dir]) => dir === current)
    ? ['characters', 'study', 'japan']
    : ['study', 'characters', 'japan'];
  // Follow the main quiz's mute switch for each title and language.
  const en = lang===1;
  const soundKey = host ? ({
    museSeries:'cheer_usq_sound_v1', sanaSeries:'jpq_sound_v1',
    rockSeries:'rock_wq_sound_v1', deepSeriesPanel:'deep_saq_sound_v1'
  })[host.id] : ({
    japan:en?'jpqen_sound_v1':'jpq_sound_v1',
    usa:en?'usqen_sound_v1':'usq_sound_v1',
    'asia-hybrid':en?'asia_hybrid_en_sound_v1':'asia_hybrid_ja_sound_v1',
    'europe-hybrid':en?'eu_hybrid_en_sound_v1':'eu_hybrid_ja_sound_v1'
  })[current];
  // Japan wraps its caption, and Deep has a word break in the original label.
  const labelRoot = button.matches('.pt-series') ? button.firstElementChild : button;
  const original = [...labelRoot.childNodes];
  const caret = labelRoot.querySelector('[aria-hidden="true"],i');
  if(caret)caret.setAttribute('aria-hidden','true');
  let pulse;
  style.textContent+=`
    #quizSeriesBox .qs-heading {display:flex; align-items:center; gap:2cqw}
    :is(#museSeries,#sanaSeries,#rockSeries,#deepSeriesPanel) #quizSeriesBox .qs-heading {
      font-size:clamp(11px,7.35cqw,18px);
    }
    #quizSeriesBox .qs-name {flex:1; min-width:0; text-wrap:balance}
    #quizSeriesBox .qs-count {
      flex:none; align-self:flex-start; border-radius:1em; padding:.12em .5em;
      font:800 clamp(11px,7cqw,16px)/1.25 system-ui,sans-serif;
      font-variant-numeric:tabular-nums; background:#ffda82; color:#10234c; white-space:nowrap;
    }
    :is(#museTitle #museSeries,#sanaTitle #sanaSeries,#rockTitle #rockSeries,#deepTitle) [data-series-page][aria-expanded="true"] {
      white-space:nowrap; gap:.18em; font-size:min(2.95cqw,18px); letter-spacing:0;
    }
    :is(#museTitle #museSeries,#sanaTitle #sanaSeries,#rockTitle #rockSeries,#deepTitle) [data-series-page][aria-expanded="true"] [aria-hidden="true"] {transform:none}
  `;
  let page=0;
  function seriesSuffix(dir){
    const selected=new URLSearchParams(location.search).get('lang');
    const code=selected || (/\/ko\.html$/.test(location.pathname)?'ko':document.documentElement.lang);
    if(code==='ko')return ['asia-deep','south-america-papu'].includes(dir)?'ko.html':'en.html?lang=ko';
    if(['es','pt-BR','fr','de','it','id','vi'].includes(code))return 'en.html?lang='+code;
    if(code==='zh-TW'||code==='zh-CN')return '?lang='+code;
    return tr('','en.html',cn?'?lang=zh-CN':'?lang=zh-TW');
  }
  function row(dir,name,area,suffix=seriesSuffix(dir)){
    const link=document.createElement('a');
    link.href='../'+dir+'/'+suffix;
    link.target='_blank'; link.rel='noopener noreferrer';
    if(area){
      link.className='qs-guide';
      const img=document.createElement('img');
      img.alt='';img.src='../'+dir+'/icon-192.png';link.append(img);
    }
    const label=document.createElement('span');
    label.className='qs-label';label.textContent=name;
    if(host&&!area){
      const split=name.search(/[（(]/);
      if(split>0){area=name.slice(split);label.textContent=name.slice(0,split).trim()}
    }
    if(host&&dir==='japan-sana'&&area){
      label.className+=' qs-sana';
      const split=area.search(/[（(]/);
      for(const line of [area.slice(0,split).trim(),area.slice(split)]){
        const small=document.createElement('small');small.textContent=line;label.append(small);
      }
    }else if(area){const small=document.createElement('small');small.textContent=area;label.append(small)}
    const arrow=document.createElement('span');
    arrow.className='qs-arrow';arrow.setAttribute('aria-hidden','true');arrow.textContent='↗';
    link.append(label,arrow);box.append(link);
  }
  function place(){
    if(!page||!stage.isConnected)return;
    const b=button.getBoundingClientRect(),s=stage.getBoundingClientRect();
    if(host){
      box.style.left=(b.right-s.left+Math.max(4,s.width*.014))+'px';
      const mid=(b.top+b.bottom)/2-s.top;
      const height=box.offsetHeight;
      box.style.top=Math.max(4,Math.min(mid-height/2,s.height-height-4))+'px';
      return;
    }
    box.style.left=Math.max(0,(s.width-box.offsetWidth)/2)+'px';
    box.style.bottom=(s.bottom-b.top+8)+'px';
    box.style.maxHeight=Math.max(64,b.top-Math.max(0,s.top)-16)+'px';
    const labels=[...box.querySelectorAll('.qs-label')];
    labels.forEach(n=>n.style.fontSize='');
    let scale=1;
    for(const n of labels)if(n.scrollWidth>n.clientWidth)scale=Math.min(scale,(n.clientWidth-1)/n.scrollWidth);
    if(scale<1)labels.forEach(n=>n.style.fontSize=scale+'em');
  }
  function show(next){
    page=next;
    if(pop){
      if(host.hidden===!!page)togglePop.call(button);
    }else if(host)host.open=!!page;
    button.dataset.seriesPage=String(page);
    button.setAttribute('aria-expanded',String(!!page));
    {
      const more = page>0 && page<groups.length;
      if(!page) labelRoot.replaceChildren(...original);
      else if(more) labelRoot.replaceChildren(tr('次のシリーズ','Next series','下一系列'),...(caret?[caret]:[]));
      else labelRoot.replaceChildren(tr('閉じる','Close',cn?'关闭':'關閉'));
      pulse?.cancel();
      if(more && matchMedia('(prefers-reduced-motion: no-preference)').matches)
        pulse=button.animate?.([{filter:'brightness(1)'},{filter:host?'brightness(1.38)':'brightness(.84)'},{filter:'brightness(1)'}],
          {duration:1100,iterations:2,easing:'ease-in-out'});
    }
    box.hidden=!page;
    if(!page)return;
    const group = groups[page - 1];
    const heading=document.createElement('div');
    heading.className='qs-heading';
    heading.textContent=group==='study'?tr('学習版シリーズ','Study series','學習版系列'):
      group==='characters'?tr('旅する★世界シリーズ','World Tour Series','環遊世界★系列'):
      tr('旅する★日本シリーズ','Japan Tour Series','環遊日本★系列');
    {
      const name=document.createElement('span'), count=document.createElement('span');
      name.className='qs-name';name.textContent=heading.textContent;
      count.className='qs-count';count.textContent=page+'/'+groups.length;
      heading.replaceChildren(name,' ',count);
    }
    box.setAttribute('aria-label',heading.textContent);box.replaceChildren(heading);
    if(window.travelAlbum && !document.querySelector('[id$="TravelPanel"]')) box.append(window.travelAlbum.series());
    if(group==='study'){
      for(const [dir,ja,en,tw] of study)if(dir!==current){
        row(dir,tr(ja+'地図クイズ（マルチリンガル版）',en+' Map Quiz (Multilingual Edition)',tw+'地圖測驗（多語版）'));
      }
    }else if(group==='characters') journey.forEach((g,i)=>g[0]!==current&&row(g[0],g[lang+1],(i===4?tr('南米','South America','南美洲'):study[i][lang+1])+tr('（マルチリンガル版）',' (Multilingual Edition)','（多語版）')));
    else {
      row('tokyo',tr('東京都地図クイズ（62市区町村）','Tokyo Map Quiz (Japanese)','東京都地圖測驗（日文）'),null,'');
      row('saitama',tr('埼玉県地図クイズ（63市町村）','Saitama Map Quiz (Japanese)','埼玉縣地圖測驗（日文）'),null,'');
      row('aichi',tr('愛知県地図クイズ（54市町村）','Aichi Map Quiz (Japanese)','愛知縣地圖測驗（日文）'),null,'');
      row('kanagawa',tr('神奈川県地図クイズ（33市町村）','Kanagawa Map Quiz (Japanese)','神奈川縣地圖測驗（日文）'),null,'');
    }
    box.scrollTop=0;place();
    if(document.fonts)document.fonts.ready.then(place);
  }
  // Match the correct-answer scale without advancing its streak.
  let seriesAudio;
  function playSeriesStep(step){
    try {
      const saved=localStorage.getItem(soundKey);
      if(saved==='0'||saved==='false')return;
    } catch {}
    try {
      const Audio=window.AudioContext||window.webkitAudioContext;
      if(!Audio)return;
      if(!seriesAudio||seriesAudio.state==='closed')seriesAudio=new Audio();
      const ctx=seriesAudio;
      if(ctx.state!=='running')ctx.resume().catch(()=>{});
      const t=ctx.currentTime, osc=ctx.createOscillator(), gain=ctx.createGain();
      osc.frequency.value=[523.25,587.33,659.25,698.46][step];
      gain.gain.setValueAtTime(.0001,t);
      gain.gain.exponentialRampToValueAtTime(.06,t+.015);
      gain.gain.exponentialRampToValueAtTime(.0001,t+(step===3 ? .32 : .21));
      osc.connect(gain);gain.connect(ctx.destination);
      osc.onended=()=>{osc.disconnect();gain.disconnect()};
      osc.start(t);osc.stop(t+.34);
    } catch {} // Navigation still works if audio is unavailable.
  }
  button.addEventListener('click',e=>{
    if(host)e.preventDefault();
    e.stopPropagation();
    if(soundKey)playSeriesStep(page);
    show((page+1)%(groups.length+1));
  });
  document.addEventListener('click',e=>{if(page&&!button.contains(e.target)&&(!box.contains(e.target)||e.target.closest('a')))show(0)});
  document.addEventListener('keydown',e=>{
    if(!page)return;
    if(e.key==='Escape'){show(0);button.focus()}
    else if(e.target===button&&['Tab','ArrowDown'].includes(e.key)&&!e.shiftKey){e.preventDefault();box.querySelector('a').focus()}
  });
  if(host && (pop ? !host.hidden : host.open))show(1);
  window.addEventListener('resize',place);
  if(window.ResizeObserver){const observer=new ResizeObserver(place);observer.observe(stage);observer.observe(button)}
};