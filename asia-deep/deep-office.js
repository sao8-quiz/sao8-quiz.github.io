(() => {
  const profile = document.getElementById('deepPanel');
  if (!profile) return;
  const en = document.documentElement.lang.startsWith('en');
  const paid = profile.dataset.paid === 'true';
  const movieTitle = ({ja:'ディープちゃんとくじらちゃん',ko:'딥과 고래 친구',zh:'小迪与鲸鱼朋友',es:'Deep y su amiga la ballena',pt:'Deep e sua amiga baleia',fr:'Deep et la baleine',de:'Deep und der Wal',it:'Deep e la balena',id:'Deep dan paus',vi:'Deep và bạn cá voi'})[document.documentElement.lang.split('-')[0]] || 'Deep and her whale friend';
  const title = paid ? movieTitle : en ? 'Deep at work' : 'お仕事中のディープちゃん';
  const launch = document.createElement('button');
  launch.type = 'button';
  launch.className = 'office-preview';
  launch.setAttribute('aria-label', en ? 'Play Deep at work with sound' : 'お仕事中のディープちゃんを音声付きで再生');
  launch.setAttribute('aria-haspopup','dialog');
  launch.innerHTML = '<video muted playsinline preload="none" poster="deep-office.webp?v=3" aria-hidden="true"></video><span aria-hidden="true">▶</span>';
  launch.style.cssText = 'display:flex;flex-direction:column;padding:0;aspect-ratio:auto;height:auto';
  launch.querySelector('span').style.cssText = 'position:static;width:100%;height:16px;aspect-ratio:auto;border-radius:0;font-size:10px';
  const videoUrl = paid ? 'deep-smile.mp4' : 'deep-office.mp4?v=6';
  const preview = launch.querySelector('video');
  preview.style.cssText = 'height:auto;aspect-ratio:3/2;object-fit:contain';
  const modal = document.createElement('dialog');
  modal.className = 'office-viewer';
  modal.setAttribute('aria-label',title);
  modal.innerHTML = '<div><strong></strong><button type="button">×</button></div><video playsinline preload="auto" poster="deep-office.webp?v=3"></video>';
  modal.querySelector('strong').textContent=title;
  const player = modal.querySelector('video');
  player.setAttribute("aria-label",en ? "Deep calculates travel expenses and waves as her whale friend disappears into the sky and peeks back in from the right, now enormous." : "ディープちゃんが旅費を計算し、空に一度消えてから窓の右端から大きな顔をのぞかせたくじらちゃんに手を振ります。");
  if (paid) {
    launch.setAttribute('aria-label', '▶ ' + title);
    player.setAttribute('aria-label', title);
    preview.poster = player.poster = 'deep-smile.webp';
  }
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
  const lang = document.documentElement.lang.toLowerCase();
  const messages = lang.startsWith('ko') ? ['동영상 불러오는 중…','재생을 다시 눌러 주세요','다시 불러오는 중…'] :
    lang.startsWith('zh') ? ['正在載入影片…','請再次按下播放鍵','正在重新載入…'] :
    lang.startsWith('es') ? ['Cargando vídeo…','Pulsa reproducir de nuevo','Recargando vídeo…'] :
    lang.startsWith('en') ? ['Loading video…','Press play to retry','Recovering playback…'] :
    ['動画を読み込み中…','再生ボタンで再試行','再生を復旧中…'];
  const clock = t => Math.floor(t/60) + ':' + String(Math.floor(t%60)).padStart(2,'0');
  // The whole movie is downloaded once, before playback. Both video
  // elements share this in-memory file instead of making HTTP range requests.
  let sourceUrl = '', sourcePromise = null;
  function loadVideo() {
    if (sourceUrl) return Promise.resolve(sourceUrl);
    if (sourcePromise) return sourcePromise;
    const controller = new AbortController();
    const timeout = setTimeout(()=>controller.abort(),20000);
    sourcePromise = fetch(videoUrl,{cache:'no-store',signal:controller.signal})
      .then(response=>{
        if (response.status !== 200) throw Error('Video download failed: '+response.status);
        return response.blob();
      }).then(blob=>{
        // Do not play a truncated response or an HTML failover page.
        if (blob.size !== (paid ? 2854193 : 735146)) throw Error('Incomplete video download');
        sourceUrl=URL.createObjectURL(new Blob([blob],{type:'video/mp4'}));
        return sourceUrl;
      }).finally(()=>{ clearTimeout(timeout); sourcePromise=null; });
    return sourcePromise;
  }
  let loading = false, message = '', wantsPlay = false, generation = 0;
  let watchdog = null, lastTime = 0, lastProgress = 0, recoveries = 0;
  function render() {
    const paused = player.paused || player.ended || !!player.error;
    toggle.textContent = paused ? '▶︎' : 'Ⅱ';
    toggle.setAttribute('aria-label', paused ? label('再生','Play','播放') : label('一時停止','Pause','暫停'));
    toggle.disabled = loading;
    sound.textContent = player.muted ? '🔇' : '🔊';
    sound.setAttribute('aria-label', player.muted ? label('音を出す','Unmute','開啟聲音') : label('消音','Mute','靜音'));
  }
  function progress() {
    const duration = Number.isFinite(player.duration) ? player.duration : 0;
    seek.disabled = !duration || loading;
    seek.max = duration;
    seek.value = player.currentTime;
    time.textContent = message || (clock(player.currentTime) + ' / ' + clock(duration));
    seek.setAttribute('aria-valuetext', time.textContent);
  }
  function display(status) { message=status; render(); progress(); }
  function resetWatch() { lastTime=player.currentTime; lastProgress=Date.now(); }
  function playCurrent() {
    if (!modal.open || !wantsPlay || !sourceUrl) return;
    const token=generation;
    resetWatch();
    player.play().catch(()=>{
      if (token!==generation || !wantsPlay) return;
      wantsPlay=false;
      display(messages[1]);
    });
  }
  function reloadAt(time) {
    // load() discards the media decoder state, not the downloaded movie.
    generation++;
    player.load();
    if (time > 0) player.currentTime=time;
    playCurrent();
  }
  function startPlayer(reset) {
    wantsPlay=true; recoveries=0; generation++;
    const token=generation;
    function ready(url) {
      if (!modal.open || token!==generation) return;
      loading=false;
      if (player.getAttribute('src') !== url) player.src=url;
      if (reset || player.ended) player.currentTime=0;
      display('');
      if (player.error) reloadAt(player.currentTime);
      else playCurrent();
    }
    if (sourceUrl) { ready(sourceUrl); return; }
    loading=true; display(messages[0]);
    loadVideo().then(ready).catch(()=>{
      if (token!==generation || !modal.open) return;
      loading=false; wantsPlay=false; display(messages[1]);
    });
  }
  function monitor() {
    if (!modal.open || !wantsPlay || loading || document.hidden || player.seeking || player.ended) {
      resetWatch(); return;
    }
    if (Math.abs(player.currentTime-lastTime)>0.02) {
      resetWatch(); recoveries=0;
      if (message) display('');
      return;
    }
    if (Date.now()-lastProgress<3500) return;
    if (recoveries>=2) {
      wantsPlay=false; player.pause(); display(messages[1]); return;
    }
    recoveries++;
    display(messages[2]);
    reloadAt(player.currentTime);
  }
  toggle.onclick = () => {
    if (!wantsPlay || player.paused || player.ended || player.error) startPlayer(false);
    else { wantsPlay=false; generation++; player.pause(); display(''); }
  };
  sound.onclick = () => { player.muted = !player.muted; };
  seek.oninput = () => { player.currentTime = Number(seek.value); resetWatch(); };
  for (const event of ['play','pause','volumechange']) player.addEventListener(event,render);
  player.addEventListener('playing',()=>{if (message) display('');resetWatch();});
  player.addEventListener('ended',()=>{wantsPlay=false;display('');});
  player.addEventListener('error',()=>{if (modal.open && wantsPlay) { resetWatch(); display(messages[2]); } else render();});
  for (const event of ['durationchange','timeupdate','seeked']) player.addEventListener(event,progress);
  render();
  progress();
  document.body.append(modal);
  // Offer the existing purchase guide only after the trial clip finishes.
  if (!paid) {
    const labels = {
      ja:'続きを見る（購入版）', en:'Watch more (full version)', ko:'이어서 보기 (구매판)',
      'zh-TW':'繼續觀看（購買版）','zh-CN':'继续观看（购买版）',es:'Ver más (versión completa)',
      pt:'Ver mais (versão completa)',fr:'Voir la suite (version complète)',de:'Weitersehen (Vollversion)',
      it:'Continua a guardare (versione completa)',id:'Tonton selanjutnya (versi lengkap)',vi:'Xem tiếp (bản đầy đủ)'
    };
    function offer() {
      const btn=document.createElement('button');
      btn.type='button';
      btn.className='deep-video-more';
      const locale=window.SAO8_LANG || document.documentElement.lang;
      btn.textContent=labels[locale] || labels[locale.split('-')[0]] || labels.en;
      btn.style.cssText='position:static;display:block;box-sizing:border-box;width:92%;height:auto;min-height:44px;margin:8px auto;padding:9px 10px;border:1px solid #ffe39e;border-radius:10px;background:linear-gradient(#fff0b4,#e9b54f);color:#392441;font:bold clamp(14px,3.7vw,19px)/1.35 system-ui;cursor:pointer;white-space:normal';
      btn.onclick=e=>{
        e.stopPropagation();
        const guide=document.querySelector('.deep-menu [data-guide="purchase"]');
        if (!guide) return;
        if (modal.open) modal.close();
        guide.click();
        guide.focus({preventScroll:true});
      };
      return btn;
    }
    const next=offer(), inline=offer();
    preview.addEventListener('ended',()=>{
      const header=profile.querySelector('.deep-intro');
      if (header && !profile.hidden && !modal.open) header.after(inline);
    });
    preview.addEventListener('play',()=>inline.remove());
    player.addEventListener('ended',()=>{
      if (!modal.open) return;
      modal.append(next);
      modal.scrollTop=modal.scrollHeight;
    });
    player.addEventListener('play',()=>next.remove());
    player.addEventListener('seeking',()=>{if(!player.ended) next.remove();});
    modal.addEventListener('close',()=>next.remove());
  }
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
    if (!sourceUrl) {
      // Start downloading as soon as the profile opens. If the network fails,
      // retain the poster and allow the explicit play button to retry.
      loadVideo().then(()=>sync()).catch(()=>{});
      return;
    }
    if (!previewSession) {
      previewSession = true;
      if (preview.getAttribute('src')!==sourceUrl) preview.src=sourceUrl;
      else if (preview.error) preview.load();
      else if (preview.currentTime > 0) preview.currentTime = 0;
    }
    preview.muted = true;
    if (preview.paused && !preview.ended && !preview.error) preview.play().catch(()=>{});
  }
  new MutationObserver(sync).observe(profile,{childList:true,attributes:true,attributeFilter:['hidden']});
  document.addEventListener('visibilitychange',()=>{resetWatch();sync();});
  launch.onclick=()=>{
    preview.pause();
    modal.showModal();
    if (watchdog!==null) clearInterval(watchdog);
    watchdog=setInterval(monitor,750);
    startPlayer(true);
  };
  const close=modal.querySelector('button');
  close.setAttribute('aria-label',en?'Close video':'動画を閉じる');
  close.onclick=()=>modal.close();
  modal.onclick=e=>{
    e.stopPropagation();
    if(e.target===modal)modal.close();
  };
  modal.onclose=()=>{
    wantsPlay=false; generation++; loading=false; message='';
    if (watchdog!==null) {clearInterval(watchdog);watchdog=null;}
    player.pause(); sync(); if(launch.isConnected) launch.focus({preventScroll:true});
  };
  sync();
})();
