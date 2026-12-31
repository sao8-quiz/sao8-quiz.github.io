(()=>{
  const button=document.getElementById('sanaTravel');
  const list=document.getElementById('sanaTravelPanel');
  const title=document.getElementById('sanaTitle');
  const locale=new URLSearchParams(location.search).get('lang')||window.SAO8_LANG||document.documentElement.lang;
  const [name,caption]=(window.albumPlaces[locale]||window.albumPlaces.en)[6];
  const heading=document.createElement('strong');
  list.append(heading);
  function toggle(open){
    if(open)title.querySelectorAll('details[open]').forEach(menu=>menu.open=false);
    list.hidden=!open;
    button.setAttribute('aria-expanded',String(open));
  }
  button.addEventListener('click',()=>toggle(list.hidden));
  document.addEventListener('click',e=>{
    if(!list.hidden && !button.contains(e.target) && !list.contains(e.target))toggle(false);
  },true);
  document.addEventListener('keydown',e=>{
    if(e.key==='Escape'&&!list.hidden){toggle(false);button.focus()}
  });
  const label=window.mountTravelPlayer({button,locale,list,trips:[{name,caption:()=>caption,poster:'sana-fuji.webp',src:'sana-fuji.mp4'}]});
  heading.textContent=button.firstElementChild.textContent=label;
  const help=document.querySelector('[data-sana-trip-help]');
  if(help && window.travelAlbum?.hint)help.textContent=window.travelAlbum.hint;
  button.hidden=false;
})();
