// Cycle through both catalogues inside the title's existing series panel.
(() => {
  const toggle = document.querySelector('#sanaSeries > summary, #museSeriesToggle, #rockSeriesToggle, #deepSeriesToggle');
  if (!toggle) return;
  const menu = toggle.closest('details');
  const panel = menu ? menu.querySelector('nav') : document.getElementById('deepSeriesPanel');
  const template = panel.querySelector('a');
  const en = document.documentElement.lang === 'en';
  const lessons = [
    {ja:['japan','日本全国47都道府県','地図クイズ'], en:['japan-en','JAPAN 47 PREFECTURES','MAP QUIZ']},
    {ja:['usa','全米50州','地図クイズ'], en:['usa-en','50 U.S. STATES','MAP QUIZ'], icon:'../common/usa-192.png'},
    {ja:['europe-hybrid','ヨーロッパ','地図クイズ'], en:['europe-hybrid/en.html','EUROPE','MAP QUIZ'], icon:'../europe-hybrid/icon-192.png?v=2'}
  ];
  const cards = lessons.map(item => {
    const [path,title,subtitle] = en ? item.en : item.ja;
    const card = template.cloneNode(true);
    card.removeAttribute('data-game');
    card.href = '../'+path+(path.endsWith('.html')?'':'/');
    card.setAttribute('aria-label',title+' '+subtitle);
    card.querySelector('span').textContent = '';
    card.querySelector('strong').textContent = title;
    card.querySelector('small').textContent = subtitle;
    card.querySelector('img').src = item.icon || '../'+path+'/icon-192.png';
    return card;
  });
  const label = en?'World Tour Series':'旅する★世界シリーズ';
  const style = document.createElement('style');
  style.textContent = `
    [data-study-toggle] [class*="caret"]{transform:rotate(-90deg)!important}
    nav[data-study] a{display:flex!important;align-items:center;justify-content:space-between;gap:1cqw!important;padding-inline:1.4cqw!important}
    nav[data-study] a>span:first-child{display:none!important}
    nav[data-study] a>span:nth-child(2){flex:1;min-width:0}
    nav.series-catalogue{height:26%!important;grid-template-rows:6cqw repeat(3,minmax(0,1fr))!important}
    nav.series-catalogue[data-study]{height:26%!important;grid-template-rows:6cqw repeat(3,minmax(0,1fr))!important}
    nav.series-catalogue[data-study]::before{top:50%!important}
    nav.series-catalogue .series-heading{display:grid;place-items:center;color:#ffdf8a;font:800 3.6cqw system-ui}
    nav[data-study] a strong{font-size:${en?'2.45':'2.9'}cqw!important;white-space:nowrap}
    nav[data-study] a small{font-size:2.8cqw!important}
  `;
  document.head.append(style);
  const heading = document.createElement('div');
  heading.className='series-heading';
  const characters = heading.cloneNode();
  characters.textContent=label;
  panel.classList.add('series-catalogue');
  panel.setAttribute('aria-label',label);
  panel.prepend(characters);
  heading.textContent=en?'Study series':'学習版シリーズ';
  const open = () => menu ? menu.open : !panel.hidden;
  let originals;
  function restore() {
    if (!originals || open()) return;
    panel.replaceChildren(...originals);
    originals = null;
    delete panel.dataset.study;
    delete toggle.dataset.studyToggle;
    panel.setAttribute('aria-label',label);
  }
  new MutationObserver(restore).observe(menu || panel,{attributes:true,attributeFilter:[menu?'open':'hidden']});
  toggle.style.touchAction='manipulation';
  document.addEventListener('click',event=>{
    if (!toggle.contains(event.target) || !open() || originals) return;
    event.preventDefault();
    event.stopImmediatePropagation();
    originals = [...panel.childNodes];
    panel.dataset.study='';
    toggle.dataset.studyToggle='';
    panel.setAttribute('aria-label',heading.textContent);
    panel.replaceChildren(heading,...cards);
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      panel.animate([{opacity:0,transform:'translateX(-6px)'},{opacity:1,transform:'translateX(0)'}],180);
  },true);
})();
