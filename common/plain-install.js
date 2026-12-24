// Capture the browser prompt before the title screen finishes loading.
(() => {
  const en = document.documentElement.lang === 'en';
  const t = (ja, english) => en ? english : ja;
  const desktop = !(navigator.userAgentData?.mobile || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
    || (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1));
  const url = new URL(location.pathname.endsWith('/en.html') ? './en.html' : './', location.href).href;
  let installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let pending, refresh;
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js', {scope:'./', updateViaCache:'none'}).catch(console.warn);
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    pending = event;
    refresh?.();
  });
  window.addEventListener('appinstalled', () => {
    installed = true;
    pending = null;
    refresh?.();
  });

  window.setupPlainInstall = panel => {
    const button = panel.querySelector('.pt-ib');
    const status = panel.querySelector('.pt-msg');
    const fallback = panel.querySelector('.pt-fallback');
    const copy = panel.querySelector('.pt-cb');
    const field = panel.querySelector('.pt-url');
    const feedback = panel.querySelector('.pt-feedback');
    const label = copy.textContent;
    field.value = url;
    if (desktop) button.textContent = t('💻 PCにインストール', '💻 Install on this computer');
    refresh = () => {
      button.hidden = installed;
      if (fallback) fallback.hidden = installed || !desktop;
      if (installed) status.textContent = t('インストール済みです。', 'Already installed.');
      else if (pending && status.textContent) status.textContent = t('準備ができました。もう一度押してください。', 'Ready to install. Tap again.');
    };
    refresh();
    button.onclick = async () => {
      if (installed || button.disabled) return;
      const event = pending;
      if (event) {
        pending = null;
        button.disabled = true;
        try {
          await event.prompt();
          const choice = await event.userChoice;
          if (!installed) status.textContent = choice.outcome === 'accepted'
            ? t('インストールをリクエストしました。', 'Installation requested.')
            : t('インストールをキャンセルしました。', 'Installation canceled.');
          return;
        } catch {
          // The browser may have expired the prompt. Show manual steps below.
        } finally {
          button.disabled = false;
        }
      }
      status.textContent = desktop
        ? t('Chrome・Edgeのアドレス欄のインストールアイコン、またはメニューから追加してください。', 'Use the install icon in the address bar or the Chrome or Edge menu.')
        : t('この下の手順でホーム画面に追加してください。', 'Follow the steps below to add the app to your home screen.');
    };
    let timer;
    copy.onclick = async () => {
      clearTimeout(timer);
      copy.textContent = label;
      field.hidden = true;
      let copied = false;
      try {
        await navigator.clipboard.writeText(url);
        copied = true;
      } catch {
        field.hidden = false;
        field.focus();
        field.select();
        field.setSelectionRange(0, url.length);
        try { copied = document.execCommand('copy'); } catch {}
      }
      if (!copied) {
        feedback.textContent = t('表示されたURLを長押ししてコピーしてください。', 'Select and copy the URL shown below.');
        return;
      }
      field.hidden = true;
      copy.textContent = t('✓ URLをコピーしました', '✓ URL copied');
      feedback.textContent = t('SafariまたはChromeのアドレス欄に貼り付けて開いてください。', 'Paste the URL into the address bar of Safari or Chrome.');
      timer = setTimeout(() => { copy.textContent = label; }, 3000);
    };
  };
})();

/* Title, quiz and blank-map theme for the three bilingual editions. */
(() => {
  const edition=location.pathname.split('/')[1].replace(/-en$/,'');
  if(!['japan','usa','europe-hybrid'].includes(edition))return;
  const en=document.documentElement.lang==='en', jp=edition==='japan';
  const key='hybrid-theme-v1:'+edition;
  const root=document.documentElement, system=matchMedia('(prefers-color-scheme: dark)');
  const legacy=jp?(en?'jpqen_study_v1':'jpq_study_v1'):edition==='usa'?
    (en?'usqen_blank_v1':'usq_blank_v1'):(en?'eu_hybrid_en_blank_v1':'eu_hybrid_ja_blank_v1');
  let main,button,updating=false;
  function paint(){
    const mode=root.dataset.theme||'auto';
    const night=mode==='dark'||(mode==='auto'&&system.matches);
    const changed=root.hasAttribute('data-hybrid-night')!==night;
    root.toggleAttribute('data-hybrid-night',night);
    button.setAttribute('aria-checked',String(night));
    button.textContent=night?'🌙 ON':'🌙 OFF';
    if(changed)document.dispatchEvent(new Event('hybrid-theme-change'));
  }
  function remember(){
    if(updating)return;
    try{localStorage.setItem(key,root.dataset.theme||'auto')}catch{}
    paint();
  }
  function choose(mode){
    // Use the quiz's own theme cycle so its stored value, icon and next click stay in sync.
    updating=true;
    try{
      for(let i=0;i<3 && (root.dataset.theme||'auto')!==mode;i++)main.click();
    }finally{updating=false}
    remember();
  }
  window.hybridNight={
    get active(){return root.hasAttribute('data-hybrid-night')},
    set(on){choose(on?'dark':'light')},
    mount(title){
      const link=title.querySelector(jp?'.pt-lang':'.us-top a');
      if(!link||button)return;
      const stack=document.createElement('div');
      stack.className='hybrid-switches';
      button=document.createElement('button');
      button.type='button';
      button.className='hybrid-night';
      button.title=en?'Night mode':'ナイトモード';
      button.setAttribute('role','switch');
      button.setAttribute('aria-label',button.title);
      link.before(stack);
      stack.append(link,button);
      paint();
      const init=()=>{
        main=document.querySelector('#themeToggle,#themeBtn');
        if(!main)return;
        main.addEventListener('click',remember);
        button.onclick=()=>this.set(!this.active);
        system.addEventListener('change',paint);
        let mode;
        try{
          mode=localStorage.getItem(key);
          if(!mode){
            const saved=JSON.parse(localStorage.getItem(legacy)||'{}');
            const previous=jp?saved.blankNight:saved.night;
            if(typeof previous==='boolean')mode=previous?'dark':'light';
          }
        }catch{}
        if(['auto','dark','light'].includes(mode))choose(mode);
        else remember();
      };
      if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',()=>queueMicrotask(init),{once:true});
      else init();
    }
  };
  const style=document.createElement('style');
  style.textContent=`

  .hybrid-switches{display:grid;gap:min(1cqw,5px);text-align:center;z-index:4}
  #usaHome .us-top{z-index:3;align-items:flex-start;top:1.7%}
  #usaHome .us-top b{padding-top:.4em}
  #usaHome .us-top a,#usaHome .hybrid-night,#plainTitle .hybrid-night,#plainTitle .hybrid-switches .pt-lang{
    display:flex;align-items:center;justify-content:center;box-sizing:border-box;
    height:min(7cqw,38px);border-radius:99px;padding:0 2.5cqw;
    background:#fffdf5;color:#153856;border:1px solid #68929b;
    font:750 min(3.25cqw,17px)/1 system-ui;white-space:nowrap;cursor:pointer
  }
  #plainTitle .hybrid-switches{position:absolute;top:1.35%;right:3.5%}
  #plainTitle .hybrid-switches .pt-lang{position:static}
  #plainTitle .pt-stage:has(.hybrid-switches) .pt-heading{top:15.25%}
  #plainTitle .pt-stage:has(.hybrid-switches) .pt-t1{font-size:5.65cqw}
  #plainTitle .pt-stage:has(.hybrid-switches) .pt-t2{font-size:9.6cqw}
  html[lang=en] #usaHome h1{font-size:5.5cqw;letter-spacing:.04em}
  html[data-hybrid-night] #plainTitle .pt-map .pt-hl{fill:#ffab5c!important}
  html[data-hybrid-night] :is(#plainTitle,#usaHome){background:#060e1c}
  html[data-hybrid-night] #plainTitle .pt-stage,html[data-hybrid-night] #usaHome main{
    background:
      radial-gradient(circle at 18% 27%,#ffe4aa 0 1px,transparent 1.6px) 0 0/36cqw 31cqw,
      radial-gradient(circle at 65% 47%,#bbdaef 0 .7px,transparent 1.4px) 0 0/23cqw 19cqw,
      linear-gradient(#081329 2%,#19395b 43%,#263a58 68%,#101a2e)
  }
  html[data-hybrid-night] :is(.pt-crane,.us-flight,.eu-swan,.hybrid-sun){display:none!important}
  html[data-hybrid-night] :is(.us-land,.eu-land,.pt-land){filter:brightness(.55) saturate(.78) hue-rotate(12deg)}
  html[data-hybrid-night] #plainTitle .pt-map path,html[data-hybrid-night] #plainTitle .pt-map polygon{fill:#45b9af!important;stroke:#173759!important}
  html[data-hybrid-night] #usaHome .us-atlas path{fill:#42b9ac;stroke:#153553}
  html[data-hybrid-night] #usaHome .us-atlas path:is([data-us=KY],[data-us="250"]){fill:#ffab5c}
  html[data-hybrid-night] #usaHome h1,html[data-hybrid-night] #usaHome .us-top b,html[data-hybrid-night] #plainTitle .pt-t1{color:#ffda91}
  html[data-hybrid-night] #usaHome h1 strong,html[data-hybrid-night] #plainTitle .pt-t2{color:#f2f8ff;text-shadow:0 .6cqw #122540,0 1cqw #08152b}
  html[data-hybrid-night] #usaHome .us-top a,html[data-hybrid-night] #plainTitle .hybrid-switches .pt-lang,
  html[data-hybrid-night] #plainTitle .study-kana,html[data-hybrid-night] #usaHome nav button:not(:first-child,.us-challenge,[data-go=buy]),
  html[data-hybrid-night] #plainTitle .pt-menu .pt-b:not(.pt-start,.pt-row-blank,.pt-buy){
    background:#203854;color:#f0f6ff;border-color:#7995b3;box-shadow:0 2px #071a32
  }
  html[data-hybrid-night] #plainTitle .hybrid-night,html[data-hybrid-night] #usaHome .hybrid-night{
    background:#11686d;color:white;border-color:#78dacf
  }
  html[data-hybrid-night] #plainTitle .pt-menu .pt-buy,html[data-hybrid-night] #usaHome nav button[data-go=buy]{background:#59432b;color:#ffe7b3;border-color:#dfb66b}
  `;
  document.head.append(style);
})();
