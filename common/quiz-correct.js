// Each game keeps its original sound switch and classic melody.
window.quizCorrect = (function create(suffix = '') {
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
  const rippleOpacity = 0.7;
  function ripple(target, xy) {
    if (!target || !Element.prototype.animate) return;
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
    wave.animate([{transform:reduced?'scale(.65)':'scale(.22)',opacity:rippleOpacity},
      {transform:reduced?'scale(.65)':'scale(1.35)',opacity:0}],
      {duration:reduced?260:610,easing:'ease-out'}).onfinish=()=>wave.remove();
  }
  function render(button, enabled) {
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
  // Cached blank-map scripts may still call .after(melody.control()).
  const control = () => document.createDocumentFragment();
  return {control,render,next,play,label,create,ripple,tones:names.slice(1),current:()=>choice,selectTone};
})();
