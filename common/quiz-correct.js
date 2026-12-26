// Each game keeps its original sound switch and classic melody.
window.quizCorrect = (function create(suffix = '', fixedRipple = document.currentScript?.hasAttribute('data-fixed-ripple')) {
  const en = document.documentElement.lang === 'en';
  const names = en ? ['Muted','Streak scale','Soft duo','Sparkle','Classic'] : ['消音','連続正解で音階アップ','やわらかい2音','きらめく4音','ド・ミ・ソ'];
  const key = 'quiz_correct_' + location.pathname.split('/')[1] + suffix + '_v1';
  let choice = 1;
  try {
    // Old preset 4 played the entire scale. Migrate it to the new default.
    const saved = Number(localStorage.getItem(key + '_streak') ?? localStorage.getItem(key));
    if (saved === 4 && localStorage.getItem(key + '_streak') !== null) choice = 4;
    if (saved === 2 || saved === 3) choice = saved;
  } catch {}
  const waveKey = key + '_ripple';
  let intensity = 70;
  if (!fixedRipple) {
    try {
      const value = localStorage.getItem(waveKey);
      if (value !== null && Number(value) >= 0 && Number(value) <= 100) intensity = Number(value);
    } catch {}
    intensity = intensity === 0 ? 0 : intensity < 55 ? 35 : intensity < 88 ? 70 : 100;
  }
  function ripple(target, xy) {
    if (!target || !intensity || !Element.prototype.animate) return;
    if (!xy || !target.getScreenCTM) return;
    const wave = document.createElement('span');
    wave.className = 'quiz-ripple';
    wave.setAttribute('aria-hidden','true');
    wave.style.cssText = 'position:fixed;pointer-events:none;z-index:2147483647;width:88px;height:88px;box-sizing:border-box;border:4px solid #ff7500;border-radius:50%;background:#ff96152b;box-shadow:0 0 0 1px #fff9;';
    // Follow the capital while the map zooms after an answer.
    function position() {
      const matrix=target.getScreenCTM();
      if (!matrix || !target.isConnected) {wave.remove();return}
      const point=new DOMPoint(xy[0],xy[1]).matrixTransform(matrix);
      wave.style.left=(point.x-44)+'px';
      wave.style.top=(point.y-44)+'px';
      if (wave.isConnected) requestAnimationFrame(position);
    }
    (target.closest('dialog[open]') || document.body).append(wave);
    position();
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    wave.animate([{transform:reduced?'scale(.65)':'scale(.22)',opacity:intensity/100},
      {transform:reduced?'scale(.65)':'scale(1.35)',opacity:0}],
      {duration:reduced?260:610,easing:'ease-out'}).onfinish=()=>wave.remove();
  }
  function control() {
    const row=document.createElement('label');
    row.style.cssText='display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:12px;background:#fff8e8;color:#163956;font:bold 14px system-ui;white-space:nowrap';
    const name=en?'Ripple':'波紋の濃さ';
    row.textContent=name;
    const levels=[0,35,70,100];
    const titles=en?['Off','Light','Medium','Strong']:['なし','薄め','標準','濃い'];
    const input=document.createElement('input'), value=document.createElement('span');
    input.type='range';input.min=0;input.max=3;input.step=1;input.value=levels.indexOf(intensity);
    input.setAttribute('aria-label',name);
    input.style.cssText='flex:1;min-width:0;width:110px;height:32px;accent-color:#e66808;margin:0';
    value.style.cssText='width:60px;text-align:right';
    function sync(){value.textContent=titles[input.value];input.setAttribute('aria-valuetext',value.textContent)}
    input.oninput=()=>{
      intensity=levels[input.value];sync();
      try{localStorage.setItem(waveKey,String(intensity))}catch{}
    };

    sync();row.append(input,value);return row;
  }
  let panel, timer;
  function showSettings(button) {
    panel?.remove();
    panel=control();
    panel.style.cssText+=';position:fixed;z-index:2147483645;box-shadow:0 3px 14px #10294740;border:1px solid #e9bb70';
    document.body.append(panel);
    const r=button.getBoundingClientRect();
    panel.style.top=(r.bottom+6)+'px';
    panel.style.left=Math.max(4,Math.min(innerWidth-panel.offsetWidth-4,r.right-panel.offsetWidth))+'px';
    const hide=()=>{clearTimeout(timer);timer=setTimeout(()=>panel.remove(),3800)};
    panel.onpointerdown=()=>clearTimeout(timer);
    panel.onpointerup=panel.onpointercancel=panel.oninput=panel.onfocusout=hide;
    panel.onkeydown=e=>{if(e.key==='Escape'){button.focus();panel.remove()}};
    hide();

  }
  if (!fixedRipple && !suffix) document.addEventListener('pointerdown',e=>{
    if(panel?.isConnected && !panel.contains(e.target))panel.remove();
  },true);
  function render(button, enabled) {
    if (!fixedRipple && !button.dataset.rippleSettings) {
      button.dataset.rippleSettings = "1";
      button.addEventListener("click",()=>showSettings(button));
    }
    const mode = enabled ? choice : 0;
    button.textContent = enabled ? '🔊' : '🔇';
    button.classList.toggle('muted', !enabled);
    button.title = (en ? 'Correct sound · ' : '正解音・') + names[mode] +
      (en ? ' (tap to change)' : '（タップで切り替え）');
    button.setAttribute('aria-label', button.title);
    if (enabled) {
      const badge = document.createElement('span');
      badge.setAttribute('aria-hidden','true');
      badge.style.cssText = 'position:absolute;right:-2px;bottom:-2px;background:#145673;color:white;border:1px solid white;border-radius:50%;font:700 10px/13px system-ui;width:13px;height:13px;text-align:center;pointer-events:none';
      if (getComputedStyle(button).position === 'static') button.style.position = 'relative';
      badge.textContent = choice;
      button.append(badge);
    }
  }
  function next(enabled) {
    const mode = enabled ? (choice + 1) % names.length : 1;
    choice = mode || 1;
    try { localStorage.setItem(key + '_streak', String(choice)); } catch {}
    return mode !== 0;
  }
  // Start a fresh audible run when sound is enabled mid-game or a saved game resumes.
  let lastStreak=0, scaleIndex=0;
  function play(ctx,tone,streak,answerScale=false) {
    if (ctx.state === 'suspended' || ctx.state === 'interrupted') ctx.resume().catch(()=>{});
    if (choice === 4) return false;
    const start = ctx.currentTime;
    if (choice === 1) {
      const scale = [523.25,587.33,659.25,698.46,783.99,880,987.77,1046.5];
      if (streak === undefined) {
        lastStreak=0;
        // Preview the scale in character editions and blank maps.
        if (!answerScale || suffix === '_blank') for (let i=0; i<4; i++) tone(scale[i],start+i*.16,i === 3 ? .32 : .21,'sine',.075);
        return true;
      }
      if (!answerScale) {
        tone(scale[(Math.max(1,streak)-1)%scale.length],start,.36,'sine',.075);
        return true;
      }
      scaleIndex=lastStreak>0 && streak===lastStreak+1 ? (scaleIndex+1)%scale.length : 0;
      lastStreak=streak;
      tone(scale[scaleIndex],start,.36,'sine',.075);
    } else if (choice === 2) {
      tone(659.25,start,.22,'sine',.065);
      tone(880,start+.105,.31,'sine',.06);
    } else {
      [523.25,783.99,1046.5,1318.51].forEach((hz,i) =>
        tone(hz,start+i*.073,.25,'sine',.065-i*.009));
    }
    return true;
  }
  function label(enabled) {
    return enabled ? choice + ' · ' + names[choice] : names[0];
  }
  function selectTone(n) {
    if (!Number.isInteger(n) || n<1 || n>=names.length) return;
    choice=n;
    try {localStorage.setItem(key + '_streak',String(choice))} catch {}
  }
  return {render,next,play,label,create: suffix => create(suffix, fixedRipple),ripple,control: fixedRipple ? undefined : control,tones:names.slice(1),current:()=>choice,selectTone};
})();
