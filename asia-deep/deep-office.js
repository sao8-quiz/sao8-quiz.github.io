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
  const preview = launch.querySelector('video');
  const modal = document.createElement('dialog');
  modal.className = 'office-viewer';
  modal.setAttribute('aria-label',title);
  modal.innerHTML = '<div><strong></strong><button type="button">×</button></div><video playsinline controls preload="none" poster="deep-office.webp?v=3"></video>';
  modal.querySelector('strong').textContent=title;
  const player = modal.querySelector('video');
  player.setAttribute("aria-label",en ? "Deep calculates travel expenses and waves as her whale friend disappears into the sky and peeks back in from the right, now enormous." : "ディープちゃんが旅費を計算し、空に一度消えてから窓の右端から大きな顔をのぞかせたくじらちゃんに手を振ります。");
  document.body.append(modal);
  function sync() {
    if (profile.hidden || !launch.isConnected || modal.open || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      preview.pause();
      return;
    }
    if (!preview.src) preview.src='deep-office.mp4?v=4';
    preview.muted=true;
    preview.currentTime=0;
    preview.play().catch(()=>{});
  }
  new MutationObserver(()=>{
    const header=profile.querySelector(".deep-intro");
    if (header && !profile.hidden && !header.contains(launch)) header.append(launch);
    sync();
  }).observe(profile,{childList:true,attributes:true,attributeFilter:["hidden"]});
  document.addEventListener('visibilitychange',sync);
  launch.onclick=()=>{
    preview.pause();
    modal.showModal();
    if (!player.src) player.src='deep-office.mp4?v=4';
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
