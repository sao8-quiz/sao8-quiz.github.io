// Each game keeps its original sound switch and first melody.
window.quizCorrect = (function create(suffix = '') {
  const en = document.documentElement.lang === 'en';
  const names = en ? ['Muted','Classic','Soft duo','Sparkle'] : ['消音','ド・ミ・ソ','やわらかい2音','きらめく4音'];
  const key = 'quiz_correct_' + location.pathname.split('/')[1] + suffix + '_v1';
  let choice = 1;
  try {
    const saved = Number(localStorage.getItem(key));
    if (saved === 2 || saved === 3) choice = saved;
  } catch {}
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
    try { localStorage.setItem(key, String(choice)); } catch {}
    return mode !== 0;
  }
  function play(ctx,tone) {
    if (ctx.state === 'suspended' || ctx.state === 'interrupted') ctx.resume().catch(()=>{});
    if (choice === 1) return false;
    const start = ctx.currentTime;
    if (choice === 2) {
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
  return {render,next,play,label,create};
})();
