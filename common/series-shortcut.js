// Keep the first activation native so the series menu opens immediately.
(() => {
  const toggle = document.querySelector('#sanaSeries > summary, #museSeriesToggle, #rockSeriesToggle, #deepSeriesToggle');
  if (!toggle) return;
  toggle.style.touchAction = 'manipulation';
  const en = document.documentElement.lang === 'en';
  const lessons = [
    { ja:['japan','日本全国47都道府県<br>地図クイズ','白地図・県庁所在地'], en:['japan-en','JAPAN 47 PREFECTURES<br>MAP QUIZ','Blank map and capitals'] }
  ];
  const shelf = document.createElement('dialog');
  shelf.id = 'studySeries';
  shelf.setAttribute('aria-labelledby','studySeriesHeading');
  const color = document.getElementById('sanaTitle') ? '#702549' :
    document.getElementById('rockTitle') ? '#50256a' :
    document.getElementById('museTitle') ? '#163e82' : '#103956';
  shelf.style.setProperty('--tone',color);
  const style = document.createElement('style');
  style.textContent = `
    #studySeries{position:fixed;inset:0;margin:auto;box-sizing:border-box;width:min(90vw,424px);height:fit-content;max-height:88dvh;overflow:auto;padding:18px;background:linear-gradient(var(--tone),#111731);border:1px solid #edc574;border-radius:16px;color:#ffda84;box-shadow:0 12px 48px #0007;font:700 16px/1.45 system-ui,sans-serif}
    #studySeries::backdrop{background:#09092396}
    #studySeries header{display:flex;justify-content:space-between;align-items:center;margin-bottom:14px}
    #studySeries h2{margin:0;color:inherit;font-size:21px}
    #studySeries button{background:#ffffff0d;border:1px solid #eec47a;color:#fff6d8;border-radius:9px;width:40px;height:40px;font:inherit;cursor:pointer}
    #studySeries a{display:flex;align-items:center;gap:12px;padding:12px 10px;border-radius:10px;background:linear-gradient(#ffffff21,#ffffff04);border:1px solid #dfbd75;color:#fff7dc;text-align:left;text-decoration:none}
    #studySeries a+a{margin-top:10px}
    #studySeries a:hover,#studySeries a:focus-visible{background-color:#ffffff20}
    #studySeries img{width:clamp(40px,13vw,60px);border-radius:10px}
    #studySeries a span{font-size:clamp(12px,3.9vw,17px)}
    #studySeries small{display:block;font-size:12px;color:#ffda84;margin-top:3px}
    #studySeries a::after{content:"›";margin-left:auto;font-size:25px;color:#ffda84}
  `;
  document.head.append(style);
  shelf.innerHTML = `<header><h2 id="studySeriesHeading">${en?'Study series':'学習版シリーズ'}</h2>
    <button type="button" aria-label="${en?'Close':'閉じる'}">×</button></header>`+
    lessons.map(item=>{
      const [path,name,subtitle]=en?item.en:item.ja;
      return `<a href="../${path}/"><img src="../${path}/icon-192.png" loading="lazy" alt=""><span>${name}<small>${subtitle}</small></span></a>`;
    }).join('');
  document.body.append(shelf);
  shelf.querySelector('button').onclick=()=>shelf.close();
  shelf.addEventListener('click',event=>{
    if(event.target.closest('a')) shelf.close();
    else if(event.target===shelf) {
      const rect=shelf.getBoundingClientRect();
      if(event.clientX<rect.left || event.clientX>rect.right || event.clientY<rect.top || event.clientY>rect.bottom) shelf.close();
    }
  });
  let first = -Infinity;
  const clear = () => { first = -Infinity; };
  document.addEventListener('pointerdown', event => {
    if (!toggle.contains(event.target) || event.button !== 0 || !event.isPrimary) clear();
  }, true);
  document.addEventListener('pointercancel', clear, true);
  document.addEventListener('keydown', clear, true);
  document.addEventListener('visibilitychange', clear);
  window.addEventListener('pagehide', clear);
  document.addEventListener('click', event => {
    if (!toggle.contains(event.target) || event.detail === 0 || event.button !== 0) {
      clear();
      return;
    }
    const now = performance.now();
    if (now - first > 500) {
      first = now;
      return;
    }
    clear();
    event.preventDefault();
    event.stopImmediatePropagation();
    const menu = toggle.closest('details');
    if (menu) menu.open = false;
    else if (toggle.getAttribute('aria-expanded') === 'true') toggle.click();
    shelf.showModal();
  }, true);
})();
