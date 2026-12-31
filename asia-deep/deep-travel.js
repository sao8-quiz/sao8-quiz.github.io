(() => {
  const button=document.getElementById('deepTravel');
  if (!button) return;
  const translations={
    ja:['旅動画','旅動画から行き先を選んで、ディープちゃんの旅を楽しめます。','閉じる'],
    en:['Travel videos','Choose a destination in Travel videos to travel with Deep.','Close'],
    ko:['여행 영상','여행 영상에서 목적지를 선택하고 딥과 함께 떠나 보세요.','닫기'],
    'zh-TW':['旅行影片','在旅行影片中選擇目的地，跟著小迪去旅行。','關閉'],
    'zh-CN':['旅行视频','在旅行视频中选择目的地，跟着小迪去旅行。','关闭'],
    es:['Vídeos de viaje','Elige un destino en Vídeos de viaje y viaja con Deep.','Cerrar'],
    'pt-BR':['Vídeos de viagem','Escolha um destino em Vídeos de viagem e viaje com Deep.','Fechar'],
    fr:['Vidéos de voyage','Choisissez une destination dans Vidéos de voyage et partez avec Deep.','Fermer'],
    de:['Reisevideos','Wähle unter Reisevideos ein Ziel und reise mit Deep.','Schließen'],
    it:['Video di viaggio','Scegli una meta in Video di viaggio e parti con Deep.','Chiudi'],
    id:['Video wisata','Pilih tujuan di Video wisata dan ikuti perjalanan Deep.','Tutup'],
    vi:['Video du lịch','Chọn điểm đến trong Video du lịch và cùng Deep khám phá.','Đóng']
  };
  const locale=new URLSearchParams(location.search).get('lang') || window.SAO8_LANG || document.documentElement.lang;
  const [label,help,closeLabel]=translations[locale] || translations.en;
  button.querySelector('.travel-label').textContent=label;
  button.style.fontSize=label.length>11?'2.7cqw':'';
  document.querySelector('[data-guide="help"]').addEventListener('click',()=>{
    const note=document.querySelector('#deepPanel [data-deep-travel-help]');
    if (note) note.textContent=help;
  });
  const destinations={
    ja:'ベトナム・ハロン湾',en:'Hạ Long Bay, Vietnam',ko:'베트남 하롱베이',
    'zh-TW':'越南・下龍灣','zh-CN':'越南·下龙湾',es:'Bahía de Hạ Long, Vietnam',
    'pt-BR':'Baía de Hạ Long, Vietnã',fr:'Baie d’Hạ Long, Vietnam',de:'Hạ-Long-Bucht, Vietnam',
    it:'Baia di Hạ Long, Vietnam',id:'Teluk Hạ Long, Vietnam',vi:'Vịnh Hạ Long, Việt Nam'
  };
  const place=destinations[locale] || destinations.en;
  const dialog=document.createElement('dialog');
  dialog.id='deepTravelPicker';
  dialog.setAttribute('aria-labelledby','deepTravelHeading');
  dialog.innerHTML=`
    <header><strong id="deepTravelHeading"></strong><button type="button">×</button></header>
    <button class="trip" type="button"><img loading="lazy" alt="" width="900" height="600" src="deep-halong.webp?v=2"><span><b></b><small>▶ 0:10</small></span></button>
    <video controls playsinline hidden preload="none" aria-describedby="deepTravelNote"></video>
    <p id="deepTravelNote" hidden></p>`;
  const close=dialog.querySelector('header button');
  const trip=dialog.querySelector('.trip');
  const video=dialog.querySelector('video');
  const note=dialog.querySelector('p');
  const heading=dialog.querySelector('strong');
  trip.querySelector('b').textContent=place;
  close.setAttribute('aria-label',closeLabel);
  video.setAttribute('aria-label',place);
  document.body.append(dialog);
  button.onclick=()=>{
    heading.textContent=label;
    trip.hidden=false;
    video.hidden=note.hidden=true;
    dialog.showModal();
    trip.focus();
  };
  trip.onclick=()=>{
    heading.textContent=place;
    trip.hidden=true;
    note.textContent=document.getElementById('deep-halong-caption')?.textContent || '';
    note.hidden=!note.textContent;
    video.hidden=false;
    video.poster='deep-halong.webp?v=2';
    video.src='deep-halong.mp4?v=2';
    video.focus();
    video.play().catch(()=>{}); // Native controls remain available.
  };
  close.onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog) dialog.close();};
  dialog.onclose=()=>{
    video.pause();
    video.removeAttribute('src');
    video.load();
    button.focus({preventScroll:true});
  };
})();
