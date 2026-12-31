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
  const festival={
    ja:['タイ・チェンマイ','タイ北部のイーペン祭りでは、紙のランタン「コムローイ」を夜空に放ちます。不運や悩みを手放し、家族の健康や幸せを願う人もいます。'],
    en:['Chiang Mai, Thailand','At the Yi Peng festival in northern Thailand, people release paper lanterns called khom loi into the night sky. Some let go of worries and bad luck and wish for health and happiness for their families.'],
    ko:['태국 치앙마이','태국 북부의 이펭 축제에서는 종이 풍등 ‘콤로이’를 밤하늘에 띄워요. 걱정과 불운을 떠나보내고 가족의 건강과 행복을 비는 사람도 있어요.'],
    'zh-TW':['泰國・清邁','泰北的伊蓬節期間，人們將稱為「Khom Loi」的紙天燈放上夜空。有人藉此送走煩惱和厄運，祈願家人健康幸福。'],
    'zh-CN':['泰国·清迈','泰国北部的伊蓬节期间，人们把叫作“Khom Loi”的纸天灯放上夜空。有人借此送走烦恼和厄运，祈愿家人健康幸福。'],
    es:['Chiang Mai, Tailandia','En la fiesta de Yi Peng, en el norte de Tailandia, se sueltan faroles de papel llamados khom loi. Hay quienes dejan atrás las preocupaciones y la mala suerte y piden salud y felicidad para su familia.'],
    'pt-BR':['Chiang Mai, Tailândia','No festival Yi Peng, no norte da Tailândia, as pessoas soltam lanternas de papel chamadas khom loi. Algumas deixam para trás as preocupações e o azar e pedem saúde e felicidade para a família.'],
    fr:['Chiang Mai, Thaïlande','Au festival de Yi Peng, dans le nord de la Thaïlande, on lâche des lanternes en papier appelées khom loi. Certains laissent ainsi partir leurs soucis et la malchance et souhaitent santé et bonheur à leurs proches.'],
    de:['Chiang Mai, Thailand','Beim Yi-Peng-Fest in Nordthailand steigen Papierlaternen namens Khom Loi in den Nachthimmel. Manche Menschen lassen damit Sorgen und Pech ziehen und wünschen ihren Familien Gesundheit und Glück.'],
    it:['Chiang Mai, Thailandia','Durante la festa di Yi Peng, nel nord della Thailandia, si fanno volare lanterne di carta chiamate khom loi. C’è chi lascia andare le preoccupazioni e la sfortuna e augura salute e felicità alla propria famiglia.'],
    id:['Chiang Mai, Thailand','Saat festival Yi Peng di Thailand utara, orang-orang menerbangkan lentera kertas bernama khom loi. Ada yang melepas kekhawatiran dan kesialan sambil memohon kesehatan dan kebahagiaan bagi keluarga.'],
    vi:['Chiang Mai, Thái Lan','Trong lễ hội Yi Peng ở miền Bắc Thái Lan, người dân thả đèn trời bằng giấy gọi là khom loi. Có người gửi theo đèn những lo âu và vận rủi, cầu chúc gia đình mạnh khỏe, hạnh phúc.']
  };
  const [chiangMai,description]=festival[locale] || festival.en;
  const trips=[
    {name:destinations[locale] || destinations.en,poster:'deep-halong.webp?v=2',src:'deep-halong.mp4?v=2',caption:()=>document.getElementById('deep-halong-caption')?.textContent || ''},
    {name:chiangMai,poster:'deep-chiangmai.webp',src:'deep-chiangmai.mp4',caption:()=>description}
  ];
  const dialog=document.createElement('dialog');
  dialog.id='deepTravelPicker';
  dialog.setAttribute('aria-labelledby','deepTravelHeading');
  dialog.innerHTML=`
    <header><button type="button">←</button><strong id="deepTravelHeading"></strong><button type="button">×</button></header>
    <video controls playsinline hidden preload="none" aria-describedby="deepTravelNote"></video>
    <p id="deepTravelNote" hidden></p>`;
  const [back,heading,close]=dialog.querySelector('header').children;
  const list=document.getElementById('deepTravelPanel');
  const listTitle=document.createElement('strong');
  listTitle.className='travel-heading';
  listTitle.textContent=label;
  list.append(listTitle);
  let selectedCard;
  const video=dialog.querySelector('video');
  const note=dialog.querySelector('p');
  close.setAttribute('aria-label',closeLabel);
  back.setAttribute('aria-label',label);
  document.body.append(dialog);
  function stop(){
    video.pause();
    video.removeAttribute('src');
    video.load();
  }
  for (const trip of trips){
    const card=document.createElement('button');
    card.type='button';
    card.className='deep-pop-card trip';
    card.setAttribute('aria-haspopup','dialog');
    card.innerHTML='<img loading="lazy" alt="" width="900" height="600"><span class="deep-pop-name"><strong></strong><small>▶ 0:10</small></span>';
    card.querySelector('img').src=trip.poster;
    card.querySelector('strong').textContent=trip.name.replace('・','・\u200b');
    list.append(card);
    card.onclick=()=>{
      heading.textContent=trip.name;
      selectedCard=card;
      button.click(); // Close the shared title popover before opening the player.
      dialog.showModal();
      note.textContent=trip.caption();
      note.hidden=!note.textContent;
      video.hidden=false;
      video.setAttribute('aria-label',trip.name);
      video.poster=trip.poster;
      video.src=trip.src;
      video.focus({preventScroll:true});
      dialog.scrollTop=0;
      video.play().catch(()=>{}); // Native controls remain available.
    };
  }
  back.onclick=()=>dialog.close('back');
  close.onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog) dialog.close();};
  dialog.onclose=()=>{
    stop();
    if(dialog.returnValue==='back'){
      dialog.returnValue='';
      button.click();
      selectedCard.focus({preventScroll:true});
    }else button.focus({preventScroll:true});
  };
})();
