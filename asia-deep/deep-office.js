(() => {
  const profile = document.getElementById('deepPanel');
  if (!profile) return;
  const en = document.documentElement.lang.startsWith('en');
  const title = en ? 'Deep at work' : 'お仕事中のディープちゃん';
  const launch = document.createElement('button');
  launch.type = 'button';
  launch.className = 'office-preview';
  launch.setAttribute('aria-label', en ? 'Play Deep at work with sound' : 'お仕事中のディープちゃんを音声付きで再生');
  launch.setAttribute('aria-haspopup','dialog');
  launch.innerHTML = '<video muted playsinline preload="none" poster="deep-office.webp?v=3" aria-hidden="true"></video><span aria-hidden="true">▶</span>';
  launch.style.cssText = 'display:flex;flex-direction:column;padding:0;aspect-ratio:auto;height:auto';
  launch.querySelector('span').style.cssText = 'position:static;width:100%;height:16px;aspect-ratio:auto;border-radius:0;font-size:10px';
  const videoUrl = 'deep-office.mp4?v=5';
  const preview = launch.querySelector('video');
  preview.style.cssText = 'height:auto;aspect-ratio:3/2;object-fit:contain';
  const modal = document.createElement('dialog');
  modal.className = 'office-viewer';
  modal.setAttribute('aria-label',title);
  modal.innerHTML = '<div><strong></strong><button type="button">×</button></div><video playsinline preload="none" poster="deep-office.webp?v=3"></video>';
  modal.querySelector('strong').textContent=title;
  const player = modal.querySelector('video');
  player.setAttribute("aria-label",en ? "Deep calculates travel expenses and waves as her whale friend disappears into the sky and peeks back in from the right, now enormous." : "ディープちゃんが旅費を計算し、空に一度消えてから窓の右端から大きな顔をのぞかせたくじらちゃんに手を振ります。");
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
    const paused = player.paused || player.ended || !!player.error;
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
    if (player.paused || player.ended || player.error) {
      if (player.error) {
        const resumeAt = player.currentTime;
        player.load();
        if (resumeAt > 0) player.addEventListener('loadedmetadata', () => {
          if (resumeAt < player.duration) player.currentTime = resumeAt;
        }, {once:true});
      } else if (player.ended) player.currentTime = 0;
      player.play().catch(render);
    }
    else player.pause();
  };
  sound.onclick = () => { player.muted = !player.muted; };
  seek.oninput = () => { player.currentTime = Number(seek.value); };
  for (const event of ['play','pause','ended','volumechange','error']) player.addEventListener(event,render);
  for (const event of ['durationchange','timeupdate','seeked']) player.addEventListener(event,progress);
  render();
  progress();
  document.body.append(modal);
  let previewSession = false;
  function sync() {
    const header = profile.querySelector('.deep-intro');
    if (profile.hidden || !header) {
      previewSession = false;
      preview.pause();
      return;
    }
    if (!header.contains(launch)) header.append(launch);
    if (modal.open || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      preview.pause();
      return;
    }
    // Begin once per profile opening, not on every mutation or visibility change.
    if (!previewSession) {
      previewSession = true;
      if (!preview.getAttribute('src')) preview.src = videoUrl;
      else if (preview.error) preview.load();
      else if (preview.currentTime > 0) preview.currentTime = 0;
    }
    preview.muted = true;
    if (preview.paused && !preview.ended && !preview.error) preview.play().catch(()=>{});
  }
  new MutationObserver(sync).observe(profile,{childList:true,attributes:true,attributeFilter:['hidden']});
  document.addEventListener('visibilitychange',sync);
  launch.onclick=()=>{
    preview.pause();
    modal.showModal();
    if (!player.getAttribute('src')) player.src = videoUrl;
    else if (player.error) player.load();
    if (player.currentTime > 0) player.currentTime = 0;
    player.play().catch(render);
  };
  const close=modal.querySelector('button');
  close.setAttribute('aria-label',en?'Close video':'動画を閉じる');
  close.onclick=()=>modal.close();
  modal.onclick=e=>{
    e.stopPropagation();
    if(e.target===modal)modal.close();
  };
  modal.onclose=()=>{player.pause(); sync(); launch.focus({preventScroll:true})};
  sync();
})();
