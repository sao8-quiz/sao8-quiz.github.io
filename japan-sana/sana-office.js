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
  const preview = launch.querySelector('video');
  const modal = document.createElement('dialog');
  modal.className = 'office-viewer';
  modal.setAttribute('aria-label',title);
  modal.innerHTML = '<div><strong></strong><button type="button">×</button></div><video playsinline controls preload="none" poster="sana-office.webp?v=4"></video>';
  modal.querySelector('strong').textContent=title;
  const player = modal.querySelector('video');
  player.setAttribute('aria-label',en ? 'Sana sits on the desktop, checks three appointments on her tablet and tilts her head as if to ask whether you are listening.' : '机の上に座ったサナちゃんが、タブレットで予定を三件確認し、こちらを見て「ちゃんと聞いてますか？」と首をかしげます。');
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
