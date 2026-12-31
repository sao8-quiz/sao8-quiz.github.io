(()=>{
  const button=document.getElementById('sanaTravel');
  const list=document.getElementById('sanaTravelPanel');
  const title=document.getElementById('sanaTitle');
  const locale=new URLSearchParams(location.search).get('lang')||window.SAO8_LANG||document.documentElement.lang;
  const places=window.albumPlaces[locale]||window.albumPlaces.en;
  const deepLabels={
  "ja": [
    "ディープちゃんのアジア地図クイズの購入版を、このブラウザでアンロックすると観られます。",
    "ディープちゃんの\nアジア地図クイズへ"
  ],
  "en": [
    "Unlock the full version of Deep’s Asia Map Quiz in this browser to watch.",
    "Go to Deep’s Asia Map Quiz"
  ],
  "ko": [
    "이 브라우저에서 딥의 아시아 지도 퀴즈 정식판을 잠금 해제하면 볼 수 있어요.",
    "딥의 아시아 지도 퀴즈로 이동"
  ],
  "zh-TW": [
    "在此瀏覽器解鎖小迪的亞洲地圖測驗完整版即可觀看。",
    "前往小迪的亞洲地圖測驗"
  ],
  "zh-CN": [
    "在此浏览器解锁小迪的亚洲地图测验完整版即可观看。",
    "前往小迪的亚洲地图测验"
  ],
  "es": [
    "Desbloquea la versión completa del quiz de Asia de Deep en este navegador para ver el vídeo.",
    "Ir al quiz de Asia de Deep"
  ],
  "pt-BR": [
    "Para assistir, desbloqueie a versão completa do quiz da Ásia da Deep neste navegador.",
    "Ir para o quiz da Ásia da Deep"
  ],
  "fr": [
    "Pour voir la vidéo, débloquez la version complète du quiz de Deep sur l’Asie dans ce navigateur.",
    "Accéder au quiz de Deep sur l’Asie"
  ],
  "de": [
    "Schalte Deeps Asien-Quiz in diesem Browser als Vollversion frei, um das Video anzusehen.",
    "Zu Deeps Asien-Quiz"
  ],
  "it": [
    "Per vedere il video, sblocca in questo browser la versione completa del quiz di Deep sull’Asia.",
    "Vai al quiz di Deep sull’Asia"
  ],
  "id": [
    "Untuk menonton, buka versi lengkap kuis peta Asia bersama Deep di browser ini.",
    "Buka kuis peta Asia bersama Deep"
  ],
  "vi": [
    "Để xem, hãy mở khóa bản đầy đủ trò đố bản đồ châu Á của Deep trong trình duyệt này.",
    "Đến trò đố bản đồ châu Á của Deep"
  ]
};
  const [lock,linkLabel]=deepLabels[locale]||deepLabels.en;
  const trips=[
    {name:places[6][0],caption:()=>places[6][1],poster:'sana-fuji.webp',src:'sana-fuji.mp4'},
    {name:places[7][0],caption:()=>places[7][1],poster:'sana-itsukushima.webp',src:'sana-itsukushima.bin',
     lock,linkLabel,friend:'deep',game:'asia-deep',key:'sao8_asia_deep_unlock',position:'travel_itsukushima'}
  ];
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
  const label=window.mountTravelPlayer({button,locale,list,trips});
  heading.textContent=button.firstElementChild.textContent=label;
  const help=document.querySelector('[data-sana-trip-help]');
  if(help && window.travelAlbum?.hint)help.textContent=window.travelAlbum.hint;
  button.hidden=false;
})();
