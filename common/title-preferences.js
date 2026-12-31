/* Shared title controls. In-game language shortcuts keep their play URLs. */
(()=>{
 'use strict';
 function mount(){
  const base=location.pathname.split('/')[1].replace(/-en$/,'');
  const legacy=['asia','europe'].includes(base);
  const area={"usa-muse":"usa","japan-sana":"japan","europe-rock":"europe","usa":"usa","japan":"japan","europe-hybrid":"europe","asia-hybrid":"asia"}[base];
  const locale=new URLSearchParams(location.search).get('lang');
  const korean=!!area&&locale==='ko'&&location.pathname.endsWith('/en.html');
  const supported=!!area||['asia-deep','south-america-papu'].includes(base);
  const extra={'pt-BR':'Português (Brasil)',fr:'Français',de:'Deutsch',it:'Italiano',id:'Bahasa Indonesia',vi:'Tiếng Việt'};
  const added=supported&&Object.hasOwn(extra,locale)&&location.pathname.endsWith('/en.html');
  if(added&&!document.querySelector('script[data-quiz-locale]')){
   for(const id of ['locale-'+locale,'quiz-locale']){
    const script=document.createElement('script');
    script.async=false;
    script.dataset.quizLocale=id;
    script.src='../common/'+id+'.js?v=facts1';
    document.head.append(script);
   }
  }
  const spanish=supported&&locale==='es'&&location.pathname.endsWith('/en.html');
  if(spanish&&!document.querySelector('script[data-quiz-es]')){
   for(const id of [base==='south-america-papu'?'es-papu':'es-'+(area||'asia'),'quiz-es']){
    const script=document.createElement('script');
    script.async=false;
    script.dataset.quizEs=id;
    script.src='../common/'+id+'.js?v=facts1';
    document.head.append(script);
   }
  }
  const deep=['asia-deep','south-america-papu'].includes(base);
  const cn=(area||deep)&&locale==='zh-CN'&&!/\/(en|ko)\.html$/.test(location.pathname);
  if(cn&&!document.querySelector('script[data-quiz-cn]')){
   // Use the same Chinese translations and game model for both writing systems.
   const modules=['common/quiz-cn'];
   // Papu supplies its own localized tour and country facts in papu-facts.js.
   if(base!=='south-america-papu')modules.push('common/cn-tours');
   if(base==='japan-sana')modules.push('japan-sana/sana-tw');
   else if(deep||/-muse$|-rock$/.test(base))modules.push('common/character-tw');
   else{
    modules.push('common/plain-tw-install');
    if(base==='japan')modules.push('common/plain-tw-tips');
    modules.push('common/plain-tw');
   }
   for(const id of modules){
    const script=document.createElement('script');
    script.async=false;
    script.dataset.quizCn=id;
    script.src='../'+id+'.js?v=facts1';
    document.head.append(script);
   }
  }
  if(area||deep){
   function shortcut(){
    if(!added&&!spanish&&!cn&&locale!=='zh-TW'&&!korean&&!(deep&&document.documentElement.lang==='ko'))return;
    for(const a of document.querySelectorAll('.us-switch,#mapLangSwitch')){
     if(spanish||added){
      const next={es:'pt-BR','pt-BR':'fr',fr:'de',de:'it',it:'id',id:'vi',vi:'ja'}[locale];
      const target=new URL(next==='ja'?'./':'en.html?lang='+next,location.href);
      if(base!=='usa-muse')target.searchParams.set('play','1');
      a.href=target.href;a.lang=a.hreflang=next;a.title=extra[next]||'日本語';
      a.setAttribute('aria-label',a.title);a.textContent=next==='ja'?'日':next.slice(0,2).toUpperCase();
      continue;
     }
     if(korean||deep&&document.documentElement.lang==='ko'){
      const target=new URL('en.html?lang=es',location.href);
      if(base!=='usa-muse')target.searchParams.set('play','1');
      a.href=target.href;
      a.lang=a.hreflang='es';
      a.title='Español';
      a.setAttribute('aria-label',a.title);
      a.textContent='ES';
      continue;
     }
     const url=new URL(korean?'./':cn?(deep?'ko.html':'en.html?lang=ko'):'./?lang=zh-CN',location.href);
     if(base!=='usa-muse')url.searchParams.set('play','1');
     a.href=url.href;
     a.lang=a.hreflang=korean?'ja':cn?'ko':'zh-CN';
     a.title=korean?'日本語':cn?'한국어':'简体中文';
     a.setAttribute('aria-label',a.title);
     a.textContent=korean?'日':cn?'한':'简中';
    }
   }
   shortcut();
   if(document.readyState!=='complete')window.addEventListener('load',shortcut,{once:true});
   if(korean){
    for(const name of ['ko-'+area,'quiz-ko']){
     const script=document.createElement('script');
     script.async=false;
     script.src='../common/'+name+(name==='quiz-ko'?'.js?v=facts1':'.js?v=1');
     document.head.append(script);
    }
   }
  }
  const link=document.querySelector('#langSwitch,.hybrid-switches .pt-lang,.hybrid-switches a,#plainLocale');
  if(!link&&base==='japan'){
   // Direct play keeps the title detached until the player returns.
   document.addEventListener('plain-title-open',mount,{once:true});
   return;
  }
  if(!link||document.getElementById('quizLanguage'))return;
  const current=added?locale:spanish?'es':cn?'zh-CN':korean||deep&&document.documentElement.lang==='ko'?'ko':document.documentElement.lang.startsWith('en')?'en':
   new URLSearchParams(location.search).get('lang')==='zh-TW'?'zh-TW':'ja';
  const names={ja:'日本語',en:'English','zh-TW':'繁體中文'};
  if(deep||area){names['zh-CN']='简体中文';names.ko='한국어'}
  if(supported)Object.assign(names,{es:'Español'},extra);
  const choices=legacy?['ja','zh-TW']:Object.keys(names);
  const flags={'pt-BR':'🇧🇷',fr:'🇫🇷',de:'🇩🇪',it:'🇮🇹',id:'🇮🇩',vi:'🇻🇳',es:'🇪🇸','zh-CN':'🇨🇳',ko:'🇰🇷',ja:'🇯🇵',en:'🇺🇸','zh-TW':'🇹🇼'};
  const label={'pt-BR':'Idioma',fr:'Langue',de:'Sprache',it:'Lingua',id:'Bahasa',vi:'Ngôn ngữ',es:'Idioma','zh-CN':'语言',ko:'언어',ja:'言語',en:'Language','zh-TW':'語言'}[current];
  let stack=link.parentElement;
  if(legacy){
   const head=document.querySelector('.header'), old=document.getElementById('themeBtn');
   if(!head||!old)return;
   stack=document.createElement('div');
   stack.className='mapPreferences';
   const night=document.createElement('button');
   night.type='button';
   night.setAttribute('role','switch');
   night.setAttribute('aria-label',current==='ja'?'ナイトモード':'夜間模式');
   const system=matchMedia('(prefers-color-scheme: dark)');
   const dark=()=>document.documentElement.dataset.theme?document.documentElement.dataset.theme==='dark':system.matches;
   function paint(){
    night.setAttribute('aria-checked',String(dark()));
    night.textContent='🌙 '+(dark()?'ON':'OFF');
   }
   night.onclick=()=>{
    const mode=dark()?'light':'dark';
    // Retain the game's existing handler and its storage key.
    for(let i=0;i<3 && document.documentElement.dataset.theme!==mode;i++)old.click();
    paint();
   };
   old.style.display='none';
   system.addEventListener('change',paint);
   paint();
   stack.append(night,link);
   head.append(stack);
   head.classList.add('hasPreferences');
  }
  const night=stack.querySelector('#cqNight,#deepNight,.hybrid-night,button[role=switch]');
  if(!night)return;
  const style=document.createElement('style');
  style.textContent=`
   .quizLanguageBox{position:relative;box-sizing:border-box;min-width:0;width:100%;display:flex;align-items:center;justify-content:center;gap:.3em;white-space:nowrap;cursor:pointer;border-radius:999px;line-height:1;touch-action:manipulation}
   .quizLanguageBox::after{content:'▼';font-size:.71em}
   .quizLanguageBox:focus-within{outline:3px solid #f1b94a;outline-offset:2px}
   #quizLanguage{position:absolute!important;inset:0!important;width:100%!important;height:100%!important;margin:0!important;padding:0!important;cursor:pointer;opacity:0;appearance:auto;font:16px system-ui;z-index:1;touch-action:manipulation}
   :is(#deepTitle,#sanaTitle,#rockTitle,#museTitle) :is(.cq-switches,.deep-switches){width:19.5cqw!important}
   :is(.cq-switches,.deep-switches) .quizLanguageBox{
    height:6.3cqw;color:#fff4db;border:1px solid #e7c06a;background:linear-gradient(#234372,#071a42);
    box-shadow:0 2px 7px #02081f99;font:800 min(2.75cqw,17px)/1 system-ui,sans-serif
   }
   :is(#plainTitle,#usaHome) .hybrid-switches{width:min(23cqw,130px);grid-template-columns:minmax(0,1fr)}
   :is(#plainTitle,#usaHome) .hybrid-switches .hybrid-night{width:100%;min-width:0}
   .hybrid-switches .quizLanguageBox{height:min(7cqw,38px);background:#fffdf5;color:#153856;border:1px solid #68929b;font:750 min(3.1cqw,17px)/1 system-ui}
   html[data-hybrid-night] .hybrid-switches .quizLanguageBox{background:#203854;color:#f0f6ff;border-color:#7995b3;box-shadow:0 2px #071a32}
   .header.hasPreferences{display:grid;grid-template-columns:minmax(0,1fr) auto auto;grid-template-rows:auto auto;gap:3px 8px}
   .hasPreferences .title{grid-column:1;grid-row:1/3}
   .hasPreferences .stats{grid-column:2;grid-row:1;justify-content:flex-end}
   .hasPreferences .header-controls{grid-column:2;grid-row:2;justify-content:flex-end}
   .mapPreferences{grid-column:3;grid-row:1/3;display:grid;gap:4px;width:clamp(86px,24vw,118px)}
   .mapPreferences :is(button,.quizLanguageBox){width:100%;border:1px solid var(--choice-border);background:var(--choice-bg);color:var(--ink);font:700 clamp(12px,3vw,15px)/1 system-ui;border-radius:99px;box-sizing:border-box;height:28px;padding:0;cursor:pointer}
   @media(max-width:390px){.header.hasPreferences{column-gap:4px}.hasPreferences .title span:first-child{white-space:normal}}
  `;
  document.head.append(style);
  const box=document.createElement('label');
  box.className='quizLanguageBox';
  box.title=label;
  const visible=document.createElement('bdi');
  visible.setAttribute('aria-hidden','true');
  visible.textContent='🌐 '+(current==='pt-BR'?'PT-BR':current==='id'?'Indonesia':names[current]);
  if(added)box.style.setProperty('font-size','min(2.25cqw,14px)','important');
  const select=document.createElement('select');
  select.id='quizLanguage';
  select.setAttribute('aria-label',label);
  for(const code of choices){
   const option=new Option(flags[code]+' '+names[code],code,code===current,code===current);
   option.lang=code;
   select.add(option);
  }
  select.onchange=()=>{
   const to=select.value;
   if(to===current||!choices.includes(to))return;
   const url=new URL('/'+base+'/'+(to==='en'?'en.html':to==='ko'?(deep?'ko.html':'en.html'):''),location.href);
   if(to==='es'||Object.hasOwn(extra,to)){url.pathname+='en.html';url.searchParams.set('lang',to)}
   if(to==='ko'&&!deep)url.searchParams.set('lang','ko');
   if(to==='zh-TW'||to==='zh-CN')url.searchParams.set('lang',to);
   location.assign(url.href);
  };
  window.addEventListener('pageshow',()=>{select.value=current});
  box.append(visible,select);
  // Keep the anchor for existing artwork initialization and the no-script fallback.
  link.style.setProperty('display','none','important');
  stack.prepend(night);
  stack.append(box);
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount,{once:true});
 else mount();
})();