// Capture the browser prompt before the title screen finishes loading.
(() => {
  const en = document.documentElement.lang === 'en';
  const t = (ja, english) => en ? english : ja;
  const desktop = !(navigator.userAgentData?.mobile || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
    || (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1));
  const tw = !en && new URLSearchParams(location.search).get('lang') === 'zh-TW';
  const url = new URL(location.pathname.endsWith('/en.html') ? (new URLSearchParams(location.search).get('lang')==='es'?'./en.html?lang=es':new URLSearchParams(location.search).get('lang')==='ko'?'./en.html?lang=ko':'./en.html') : new URLSearchParams(location.search).get('lang')==='zh-CN' ? './?lang=zh-CN' : tw ? './?lang=zh-TW' : './', location.href).href;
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
  if(!['japan','usa','europe-hybrid','asia-hybrid'].includes(edition))return;
  const en=document.documentElement.lang==='en', jp=edition==='japan';
  const key='hybrid-theme-v1:'+edition;
  const root=document.documentElement, system=matchMedia('(prefers-color-scheme: dark)');
  const legacy=jp?(en?'jpqen_study_v1':'jpq_study_v1'):edition==='usa'?
    (en?'usqen_blank_v1':'usq_blank_v1'):edition==='asia-hybrid'?(en?'asia_hybrid_en_blank_v1':'asia_hybrid_ja_blank_v1'):(en?'eu_hybrid_en_blank_v1':'eu_hybrid_ja_blank_v1');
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

  function mountSky(title){
    const stage=title.querySelector(jp?'.pt-stage':'main');
    const start=stage?.querySelector(jp?'.pt-start':'[data-go="start"]');
    if(!start)return;
    const reduced=matchMedia('(prefers-reduced-motion: reduce)');
    stage.insertAdjacentHTML('beforeend',`<svg xmlns="http://www.w3.org/2000/svg" class="hybrid-owl" aria-hidden="true" focusable="false" viewBox="-112 -112 224 148" style="position:absolute;left:0;top:0;pointer-events:none;z-index:4;display:none;overflow:visible;height:auto">
  <defs>
    <linearGradient id="owlChest" x1="0" y1="0" x2="0" y2="1">
      <stop stop-color="#fff3cc"/><stop offset="1" stop-color="#c9824d"/>
    </linearGradient>
    <g id="owlWing" stroke="#321f2c" stroke-width="1.8" stroke-linejoin="round">
      <path fill="#84503e" d="M-4 1Q8-20 38-22L81-27Q80-20 64-14L79-16Q78-9 61-5L73-6Q70 1 51 4L62 4Q57 12 39 11Q43 17 23 15Q6 16-4 9Z"/>
      <path fill="#553544" stroke="none" d="M45-21L79-26Q76-20 58-13L77-15Q73-9 55-5L70-5Q65 2 46 4L59 5Q50 11 34 10Z"/>
      <path fill="#c08453" d="M0-5Q12-22 53-22L43-15L49-15L36-7L40-7Q28 2 9 4Z"/>
      <path fill="none" stroke="#f7cf89" stroke-width="3" d="M20-14l6-2m7-1 5-1M12-7l7-2m8-1 4-1"/>
    </g>
    <g id="owlEye">
      <circle r="11.4" fill="#402433"/><circle r="9.6" fill="#ffbd48"/>
      <circle r="7" fill="#17182b"/><circle cx="-2.6" cy="-3" r="2.9" fill="white"/><circle cx="3" cy="2.6" r="1.3" fill="#fff9da"/>
    </g>
  </defs>
  <g class="owl-body" stroke-linejoin="round">
    <path d="M-10-18L-9 0L0-3L9 0L10-18" fill="#60384a" stroke="#311f30" stroke-width="2"/>
    <g class="owl-wings"><g><use href="#owlWing"/></g><g><use href="#owlWing"/></g></g>
    <ellipse cy="-25" rx="24" ry="23" fill="#9d6144" stroke="#372435" stroke-width="2"/>
    <ellipse cy="-23" rx="18.5" ry="19" fill="url(#owlChest)"/>
    <path stroke="#925641" stroke-width="2.4" fill="none" stroke-linecap="round" d="M-11-23l3 3 3-3M5-23l3 3 3-3M-3-16l3 3 3-3"/>
    <g fill="#754237" stroke="#40253a" stroke-width="1.7">
      <path d="M-19-37Q-33-28-21-8Q-13-18-15-34Z"/><path d="M19-37Q33-28 21-8Q13-18 15-34Z"/>
    </g>
    <g class="owl-head">
      <path fill="#ae6940" stroke="#382738" stroke-width="2" d="M-26-55Q-30-62-29-74L-15-67Q0-73 15-67L29-74Q30-62 26-55C36-18-36-18-26-55Z"/>
      <clipPath id="owlMask"><ellipse cx="0" cy="-49" rx="26.5" ry="19.5"/></clipPath>
      <g clip-path="url(#owlMask)">
        <g class="owl-nape" opacity="0">
          <path fill="#8c4d38" d="M-27-48Q-14-36 0-44Q14-36 27-48V-27H-27Z"/>
          <path fill="none" stroke="#e9af71" stroke-width="2.5" stroke-linecap="round" d="M-18-56l4 3 4-3M-4-52l4 3 4-3M10-56l4 3 4-3M-12-45l4 3 4-3M4-45l4 3 4-3M-3-38l3 2 3-2"/>
        </g>
        <g class="owl-face">
      <path fill="#fff0cf" d="M0-53C-17-75-37-48-17-35Q-9-30 0-30Q9-30 17-35C37-48 17-75 0-53Z"/>
      <path stroke="#754236" stroke-width="2.5" stroke-linecap="round" d="M-6-65l2 3M0-66v3M6-65l-2 3"/>
      <g class="owl-eyes"><use href="#owlEye" x="-12" y="-48"/><use href="#owlEye" x="12" y="-48"/></g>
      <path fill="#ffad37" stroke="#793b23" stroke-width="1.2" d="M-4-42Q0-46 4-42L0-35Z"/>
      <path stroke="#ee9a72" stroke-linecap="round" stroke-width="3" d="M-19-38h5M14-38h5"/>
        </g>
      </g>
    </g>
    <g class="owl-feet" fill="none" stroke="#ffbc56" stroke-width="4" stroke-linecap="round">
      <path d="M-13 0q1-9 4-2q3-6 4 2M5 0q1-9 4-2q3-6 4 2"/>
    </g>
  </g>
</svg>`);
    const owl=stage.querySelector('.hybrid-owl');
    const [left,right]=owl.querySelector('.owl-wings').children;
    const body=owl.querySelector('.owl-body'), head=owl.querySelector('.owl-head');
    const eyes=owl.querySelector('.owl-eyes'), feet=owl.querySelector('.owl-feet');
    const clamp=x=>Math.max(0,Math.min(x,1));
    const ease=x=>{x=clamp(x);return x*x*(3-2*x)};
    const move=(node,t)=>node.setAttribute('transform',t);
    const face=owl.querySelector('.owl-face'),nape=owl.querySelector('.owl-nape');
    const duration=()=>30+30*Math.random();
    let frame,timer,epoch,stay,turnAt,direction,blinks;
    function titleVisible(){
      return title.isConnected && !title.hidden && !title.inert &&
        !document.hidden && !document.querySelector('#usaPanel[open],.study-dialog[open]') &&
        !title.querySelector('.pt-stage > .pt-panel:not([hidden]),details[open]');
    }
    const visible=()=>window.hybridNight.active&&titleVisible();
    const daytime=()=>!window.hybridNight.active&&!reduced.matches&&titleVisible();
    let visitor;
    function clearVisitor(){
      visitor?.getAnimations().forEach(animation=>animation.cancel());
      visitor?.remove();
      visitor=null;
    }
    function rareSky(){
      if(!daytime())return;
      timer=setTimeout(rareSky,60000+30000*Math.random());
      const roll=Math.random();
      if(roll>=.2||visitor)return;
      const rainbow=roll<.1;
      const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
      svg.setAttribute('aria-hidden','true');
      svg.setAttribute('focusable','false');
      svg.setAttribute('class','hybrid-visitor');
      svg.style.cssText='position:absolute;pointer-events:none;opacity:0';
      if(rainbow){
        svg.setAttribute('viewBox','0 0 500 270');
        svg.style.cssText+=';left:-3%;width:106%;top:21%;mask-image:linear-gradient(black 60%,transparent 98%)';
        svg.innerHTML=['#ff7969','#ffac4c','#f9df55','#59cd93','#58c6ed','#728ce4','#ba82df'].map((color,i)=>{
          const r=257-i*5;
          return `<path d="M${250-r} 264a${r} ${r} 0 0 1 ${2*r} 0" fill="none" stroke="${color}" stroke-width="5.4"/>`;
        }).join('');
      }else{
        svg.setAttribute('viewBox','0 0 84 112');
        svg.style.cssText+=';width:10%;right:4%;top:0';
        svg.innerHTML=`<g stroke-linejoin="round">
          <path d="M30 76L36 97H48L54 76M42 79V98" stroke="#754520" stroke-width="2" fill="none"/>
          <path d="M42 3C-9 3-5 50 24 74L32 82H52L60 74C89 50 93 3 42 3" fill="#df5834" stroke="#a74327" stroke-width="1.6"/>
          <path d="M42 3C8 4 9 51 34 80H50C75 51 76 4 42 3" fill="#ffdc82"/>
          <path d="M42 3C29 5 28 44 39 80H45C56 44 55 5 42 3" fill="#148380"/>
          <path d="M5 45Q42 60 79 45L76 53Q42 67 8 53Z" fill="#fffbdf" opacity=".86"/>
          <ellipse cx="22" cy="22" rx="6" ry="13" transform="rotate(35 22 22)" fill="white" opacity=".29"/>
          <path d="M31 78H53L51 84H33Z" fill="#954228"/>
          <path d="M34 96H50L48 108H36Z" fill="#ce8639" stroke="#78401f" stroke-width="2"/>
          <path d="M35 99H49" stroke="#ffe692" stroke-width="2"/>
        </g>`;
      }
      // Behind the map and controls, above the Japanese background artwork.
      if(jp)stage.querySelector('.pt-map').before(svg);
      else stage.prepend(svg);
      visitor=svg;
      const flight=rainbow?svg.animate([
        {opacity:0},{opacity:.54,offset:.25},{opacity:.54,offset:.68},{opacity:0}
      ],{duration:16000,easing:'ease-in-out'}):svg.animate([
        {top:'76%',right:'3%',opacity:0},{top:'64%',right:'6%',opacity:1,offset:.18},
        {top:'48%',right:'2%',opacity:1,offset:.48},{top:'32%',right:'7%',opacity:1,offset:.78},
        {top:'17%',right:'4%',opacity:0}
      ],{duration:29000,easing:'ease-in-out'});
      flight.onfinish=()=>{if(visitor===svg)clearVisitor()};
    }
    function cancel(){
      clearVisitor();
      clearTimeout(timer);cancelAnimationFrame(frame);owl.style.display='none';
    }
    function draw(now){
      if(!visible())return cancel();
      const t=reduced.matches?5:(now-epoch)/1000;
      const launch=3.6+stay;
      if(t>=launch+3.1){
        cancel();timer=setTimeout(begin,duration()*1000);return;
      }
      const box=stage.getBoundingClientRect(), card=start.getBoundingClientRect();
      const w=box.width,h=box.height,unit=.8*Math.min(w*.0023,1.57);
      const px=card.right-box.left-24*unit, py=card.top-box.top;
      let x=px,y=py,spread=0,beat=0,roll=0,tilt=0,squash=0,turn=0;
      if(t<3.6){
        // Long glide, then flare and settle on the upper edge.
        const u=t/3.6, progress=1-Math.pow(1-u,1.48);
        x=(-110*unit)*(1-progress)+px*progress;
        y=py-h*(.19*(1-u)+.092*Math.sin(Math.PI*u))+
          h*.048*Math.sin(2*Math.PI*u)*(1-u);
        spread=1-ease((t-3.18)/.42);
        beat=Math.sin(2*Math.PI*(2.05*t+.20*t*t));
        roll=9*(1-u);tilt=-7*(1-u);
      }else if(t<launch){
        const a=t-3.6,remaining=stay-a;
        // Turn the head over one shoulder, pause, then look forward again.
        turn=ease((a-turnAt)/.58)-ease((a-turnAt-2.1)/.65);
        const glance=a%12;
        squash=.14*Math.sin(Math.PI*clamp(a/.32))+.014*Math.sin(a*4)+.15*ease(1-remaining/.32);
        tilt=(1-turn)*(15*(ease((glance-.6)/.36)-ease((glance-1.9)/.5))-10*(ease((glance-2.65)/.4)-ease((glance-3.8)/.4)))*ease(remaining);
        spread=ease(1-remaining/.28);beat=-spread;
      }else{
        // Push off, climb and bank back across the sky.
        const u=(t-launch)/3.1;
        x=px+unit*13*Math.sin(Math.PI*u)-(px+130*unit)*Math.pow(u,1.36);
        y=py-h*(.18*(1-Math.pow(1-u,5))+.09*u+.052*Math.sin(Math.PI*u));
        squash=.14*(1-ease(u*18));spread=1;beat=-Math.cos(2*Math.PI*(4.6*u*3.1-3.1*u*u));
        roll=-13*ease(u*4);tilt=-8;
      }
      y+=beat*unit*3.6*spread;
      owl.style.width=(224*unit)+'px';
      owl.style.transform='translate3d('+(x-112*unit)+'px,'+(y-112*unit)+'px,0)';
      move(body,'rotate('+roll+') scale(1 '+(1-squash)+')');
      const blink=blinks.reduce((v,b)=>Math.max(v,1-ease((Math.abs(t-b)-.035)/.09)),0);
      const angle=Math.PI*turn,side=direction*Math.sin(angle);
      move(face,'translate('+(side*24)+' 0) scale('+(1-.48*turn)+' 1)');
      face.setAttribute('opacity',1-ease((turn-.42)/.2));
      move(nape,'translate('+(-side*24)+' 0)');
      nape.setAttribute('opacity',ease((turn-.28)/.35));
      move(eyes,'translate(0 -48) scale(1 '+(1-.94*blink)+') translate(0 48)');
      move(head,'translate('+(side*2)+' '+(side*side*2)+') rotate('+(tilt+side*6)+' 0 -46)');
      move(feet,'translate(0 '+(-5*spread)+')');
      for(const side of [-1,1]){
        const angle=(1-spread)*88+spread*(beat*43+4);
        move(side===1?right:left,'translate('+(side*(14+4*spread))+' -32) scale('+side+' 1) rotate('+angle+') scale('+(.15+.85*spread)+' '+(.2+.8*spread)+')');
      }
      owl.style.display='block';
      if(!reduced.matches){
        if(t>3.65&&t<launch-.35)timer=setTimeout(()=>{frame=requestAnimationFrame(draw)},30);
        else frame=requestAnimationFrame(draw);
      }
    }
    function begin(){
      stay=duration();
      turnAt=stay*(.32+.3*Math.random());
      direction=Math.random()<.5?-1:1;
      blinks=[];
      for(let a=1.9;a<stay-.45;a+=3+Math.random()*3){
        blinks.push(3.6+a);
        if(Math.random()<.25)blinks.push(3.6+a+.32);
      }
      epoch=performance.now();
      draw(epoch);
      if(reduced.matches&&visible())timer=setTimeout(()=>{
        cancel();timer=setTimeout(begin,duration()*1000);
      },stay*1000);
    }
    function restart(){
      cancel();
      if(visible())timer=setTimeout(begin,20000+20000*Math.random());
      else if(daytime())timer=setTimeout(rareSky,20000+20000*Math.random());
    }
    const obs=new MutationObserver(restart);
    obs.observe(title,{attributes:true,attributeFilter:['hidden','inert']});
    obs.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open']});
    for(const p of title.querySelectorAll('.pt-panel'))obs.observe(p,{attributes:true,attributeFilter:['hidden']});
    for(const ev of ['visibilitychange','hybrid-theme-change','plain-title-open','plain-title-close'])
      document.addEventListener(ev,restart);
    reduced.addEventListener('change',restart);
    window.addEventListener('resize',()=>{if(reduced.matches&&owl.style.display==='block')draw(performance.now())});
    restart();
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
      mountSky(title);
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

/* Shared two-row title preferences */
(()=>{
 const script=document.createElement('script');
 script.src='../common/title-preferences.js?v=quality1';
 document.head.appendChild(script);
})();