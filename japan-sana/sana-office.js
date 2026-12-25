(() => {
  const profile = document.getElementById('titleProfile');
  const header = profile?.querySelector('header');
  if (!header) return;
  const en = document.documentElement.lang.startsWith('en');
  const title = en ? 'Sana at work' : 'お仕事中のサナちゃん';
  const launch = document.createElement('button');
  launch.type = 'button';
  launch.className = 'office-preview';
  launch.setAttribute('aria-label', en ? 'Play Sana at work with sound' : 'お仕事中のサナちゃんを音声付きで再生');
  launch.setAttribute('aria-haspopup','dialog');
  launch.innerHTML = '<video muted playsinline preload="none" poster="sana-office.webp?v=4" aria-hidden="true"></video><span aria-hidden="true">▶</span>';
  header.append(launch);
  launch.style.cssText = 'display:flex;flex-direction:column;padding:0;aspect-ratio:auto;height:auto';
  launch.querySelector('span').style.cssText = 'position:static;width:100%;height:16px;aspect-ratio:auto;border-radius:0;font-size:10px';
  const preview = launch.querySelector('video');
  preview.style.cssText = 'height:auto;aspect-ratio:3/2;object-fit:contain';
  const modal = document.createElement('dialog');
  modal.className = 'office-viewer';
  modal.setAttribute('aria-label',title);
  modal.innerHTML = '<div><strong></strong><button type="button">×</button></div><video playsinline preload="none" poster="sana-office.webp?v=4"></video>';
  modal.querySelector('strong').textContent=title;
  const player = modal.querySelector('video');
  player.setAttribute('aria-label',en ? 'Sana sits on the desktop, checks three appointments on her tablet and tilts her head as if to ask whether you are listening.' : '机の上に座ったサナちゃんが、タブレットで予定を三件確認し、こちらを見て「ちゃんと聞いてますか？」と首をかしげます。');
  // Keep the transport outside the picture, including when paused on iOS.
  const bar = document.createElement('div');
  bar.style.cssText = 'display:flex;align-items:center;gap:6px;padding:4px 8px;font:13px system-ui';
  bar.innerHTML = '<button type="button"></button><input type="range" min="0" max="0" value="0" step="0.01"><span></span><button type="button"></button>';
  const [toggle, seek, time, sound] = bar.children;
  seek.style.cssText = 'flex:1;min-width:0;width:0;height:44px;accent-color:#ffdf96;margin:0';
  time.style.cssText = 'font-variant-numeric:tabular-nums;white-space:nowrap';
  for (const button of [toggle, sound]) {
    button.style.cssText = 'padding:0;width:44px;height:44px;font:20px system-ui';
  }
  modal.append(bar);
  player.style.maxHeight = 'calc(94dvh - 112px)';
  player.style.objectFit = 'contain';
  modal.style.overflowY = 'auto';
  const zh = document.documentElement.lang.startsWith('zh');
  const label = (ja, english, chinese) => en ? english : zh ? chinese : ja;
  seek.setAttribute('aria-label', label('再生位置','Seek','播放位置'));
  const clock = t => Math.floor(t/60) + ':' + String(Math.floor(t%60)).padStart(2,'0');
  function render() {
    const paused = player.paused || player.ended;
    toggle.textContent = paused ? '▶︎' : 'Ⅱ';
    toggle.setAttribute('aria-label', paused ? label('再生','Play','播放') : label('一時停止','Pause','暫停'));
    sound.textContent = player.muted ? '🔇' : '🔊';
    sound.setAttribute('aria-label', player.muted ? label('音を出す','Unmute','開啟聲音') : label('消音','Mute','靜音'));
  }
  function progress() {
    const duration = Number.isFinite(player.duration) ? player.duration : 0;
    seek.disabled = !duration;
    seek.max = duration;
    seek.value = player.currentTime;
    time.textContent = clock(player.currentTime) + ' / ' + clock(duration);
    seek.setAttribute('aria-valuetext', time.textContent);
  }
  toggle.onclick = () => {
    if (player.paused || player.ended) player.play().catch(render);
    else player.pause();
  };
  sound.onclick = () => { player.muted = !player.muted; };
  seek.oninput = () => { player.currentTime = Number(seek.value); };
  for (const event of ['play','pause','ended','volumechange']) player.addEventListener(event,render);
  for (const event of ['durationchange','timeupdate','seeked']) player.addEventListener(event,progress);
  render();
  progress();
  document.body.append(modal);
  function sync() {
    if (!profile.open || modal.open || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      preview.pause();
      return;
    }
    if (!preview.src) preview.src='sana-office.mp4?v=4';
    preview.muted=true;
    preview.currentTime=0;
    preview.play().catch(()=>{});
  }
  profile.addEventListener('toggle',sync);
  document.addEventListener('visibilitychange',sync);
  launch.onclick=()=>{
    preview.pause();
    modal.showModal();
    if (!player.src) player.src='sana-office.mp4?v=4';
    player.currentTime=0;
    player.play().catch(()=>{});
  };
  const close=modal.querySelector('button');
  close.setAttribute('aria-label',en?'Close video':'動画を閉じる');
  close.onclick=()=>modal.close();
  modal.onclick=e=>{
    e.stopPropagation();
    if(e.target===modal)modal.close();
  };
  modal.onclose=()=>{player.pause(); launch.focus({preventScroll:true})};
})();
