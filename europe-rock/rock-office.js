(() => {
  const profile = document.getElementById('titleProfile');
  const header = profile?.querySelector('header');
  if (!header) return;
  const en = document.documentElement.lang.startsWith('en');
  const title = en ? 'Rock at work' : 'お仕事中のロックちゃん';
  const launch = document.createElement('button');
  launch.type = 'button';
  launch.className = 'office-preview';
  launch.setAttribute('aria-label', en ? 'Play Rock at work with sound' : 'お仕事中のロックちゃんを音声付きで再生');
  launch.setAttribute('aria-haspopup','dialog');
  launch.innerHTML = '<video muted playsinline preload="none" poster="rock-office.webp?v=1" aria-hidden="true"></video><span aria-hidden="true">▶</span>';
  header.append(launch);
  const preview = launch.querySelector('video');
  const modal = document.createElement('dialog');
  modal.className = 'office-viewer';
  modal.setAttribute('aria-label',title);
  modal.innerHTML = '<div><strong></strong><button type="button">×</button></div><video playsinline controls preload="none" poster="rock-office.webp?v=1"></video>';
  modal.querySelector('strong').textContent=title;
  const player = modal.querySelector('video');
  player.setAttribute("aria-label",en ? "Rock marks your destinations on a map of Europe and shyly offers you dark chocolate." : "ロックちゃんがヨーロッパの地図に星をつけ、照れながらブラックチョコを差し出します。");
  document.body.append(modal);
  function sync() {
    if (!profile.open || modal.open || document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) {
      preview.pause();
      return;
    }
    if (!preview.src) preview.src='rock-office.mp4?v=1';
    preview.muted=true;
    preview.currentTime=0;
    preview.play().catch(()=>{});
  }
  profile.addEventListener('toggle',sync);
  document.addEventListener('visibilitychange',sync);
  launch.onclick=()=>{
    preview.pause();
    modal.showModal();
    if (!player.src) player.src='rock-office.mp4?v=1';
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
