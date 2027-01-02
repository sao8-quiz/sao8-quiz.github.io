(() => {
  const button=document.getElementById('museTravel');
  const locale=new URLSearchParams(location.search).get('lang') || window.SAO8_LANG || document.documentElement.lang;
  const canyon={
    'ja':["アメリカ・グランドキャニオン", "ミューちゃんと訪れたグランドキャニオン。\nコロラド川が長い年月をかけて削り出した大峡谷。\nグランドキャニオン国立公園は1979年に世界自然遺産に登録。", "ディープちゃんのアジア地図クイズの購入版を、このブラウザでアンロックすると観られます。", "ディープちゃんの\nアジア地図クイズへ"],
    'en':["USA · Grand Canyon", "Mu shows Deep the Grand Canyon. The Colorado River carved it over millions of years. Grand Canyon National Park became a UNESCO World Heritage Site in 1979.", "Unlock the full version of Deep’s Asia Map Quiz in this browser to watch.", "Go to Deep’s Asia Map Quiz"],
    'ko':["미국 · 그랜드 캐니언", "뮤와 함께 찾은 그랜드 캐니언. 콜로라도강이 수백만 년에 걸쳐 깎아 만든 협곡이에요. 그랜드 캐니언 국립공원은 1979년 세계자연유산에 등재됐어요.", "이 브라우저에서 딥의 아시아 지도 퀴즈 정식판을 잠금 해제하면 볼 수 있어요.", "딥의 아시아 지도 퀴즈로 이동"],
    'zh-TW':["美國・大峽谷", "跟著 Mu 遊覽美國大峽谷。科羅拉多河歷經數百萬年沖刷出這座峽谷。大峽谷國家公園於 1979 年列入世界自然遺產。", "在此瀏覽器解鎖小迪的亞洲地圖測驗完整版即可觀看。", "前往小迪的亞洲地圖測驗"],
    'zh-CN':["美国・大峡谷", "跟着 Mu 游览美国大峡谷。科罗拉多河历经数百万年冲刷出这座峡谷。大峡谷国家公园于 1979 年列入世界自然遗产。", "在此浏览器解锁小迪的亚洲地图测验完整版即可观看。", "前往小迪的亚洲地图测验"],
    'es':["EE. UU. · Gran Cañón", "Mu le muestra el Gran Cañón a Deep. El río Colorado lo excavó durante millones de años. El parque nacional es Patrimonio Mundial desde 1979.", "Desbloquea la versión completa del quiz de Asia de Deep en este navegador para ver el vídeo.", "Ir al quiz de Asia de Deep"],
    'pt-BR':["EUA · Grand Canyon", "Mu mostra o Grand Canyon a Deep. O rio Colorado esculpiu o cânion ao longo de milhões de anos. O parque nacional é Patrimônio Mundial desde 1979.", "Para assistir, desbloqueie a versão completa do quiz da Ásia da Deep neste navegador.", "Ir para o quiz da Ásia da Deep"],
    'fr':["États-Unis · Grand Canyon", "Mu fait découvrir le Grand Canyon à Deep. Le Colorado a creusé ce canyon pendant des millions d’années. Le parc national est inscrit au patrimoine mondial depuis 1979.", "Pour voir la vidéo, débloquez la version complète du quiz de Deep sur l’Asie dans ce navigateur.", "Accéder au quiz de Deep sur l’Asie"],
    'de':["USA · Grand Canyon", "Mu zeigt Deep den Grand Canyon. Der Colorado River grub die Schlucht über Millionen von Jahren in den Fels. Der Nationalpark gehört seit 1979 zum Weltnaturerbe.", "Schalte Deeps Asien-Quiz in diesem Browser als Vollversion frei, um das Video anzusehen.", "Zu Deeps Asien-Quiz"],
    'it':["USA · Grand Canyon", "Mu mostra il Grand Canyon a Deep. Il fiume Colorado lo ha scavato in milioni di anni. Il parco nazionale è Patrimonio dell’Umanità dal 1979.", "Per vedere il video, sblocca in questo browser la versione completa del quiz di Deep sull’Asia.", "Vai al quiz di Deep sull’Asia"],
    'id':["AS · Grand Canyon", "Mu mengajak Deep ke Grand Canyon. Sungai Colorado mengikis batuan selama jutaan tahun hingga terbentuk ngarai ini. Taman nasional ini menjadi Situs Warisan Dunia pada 1979.", "Untuk menonton, buka versi lengkap kuis peta Asia bersama Deep di browser ini.", "Buka kuis peta Asia bersama Deep"],
    'vi':["Hoa Kỳ · Grand Canyon", "Mu đưa Deep đến Grand Canyon. Sông Colorado đã tạo nên hẻm núi này qua hàng triệu năm xói mòn. Vườn quốc gia Grand Canyon được công nhận là Di sản thiên nhiên thế giới năm 1979.", "Để xem, hãy mở khóa bản đầy đủ trò đố bản đồ châu Á của Deep trong trình duyệt này.", "Đến trò đố bản đồ châu Á của Deep"]
  };
  const [name,caption,lock,linkLabel]=canyon[locale] || canyon.en;
  const trip={name,shortName:name.split(/ *[・·] */).pop(),caption:()=>caption,lock,linkLabel,poster:'muse-canyon.webp',src:'muse-canyon.bin',
    friend:'deep',game:'asia-deep',key:'sao8_asia_deep_unlock',position:'travel_grand_canyon'};
  const list=document.getElementById('museTravelPanel');
  const title=button.closest('#museTitle');
  const heading=document.createElement('strong');
  list.append(heading);
  function toggle(open){
    if(open) title.querySelectorAll('details[open]').forEach(menu=>menu.open=false);
    list.hidden=!open;
    button.setAttribute('aria-expanded',String(open));
  }
  button.addEventListener('click',()=>toggle(list.hidden));
  document.addEventListener('click',event=>{
    if(!list.hidden && !button.contains(event.target) && !list.contains(event.target)) toggle(false);
  },true);
  document.addEventListener('keydown',event=>{
    if(event.key==='Escape' && !list.hidden){toggle(false);button.focus();}
  });
  const places=window.albumPlaces[locale] || window.albumPlaces.en;
  function freeTrip(id,index){
    const [name,note]=places[index];
    return {name,caption:()=>note,poster:id+'.webp',src:id+'.mp4'};
  }
  const vegasLabels={
    "ja":["このブラウザでロックちゃんのヨーロッパ地図クイズの購入版をアンロックすると観られます。", "ロックちゃんのヨーロッパ地図クイズへ"],
    "en":["To watch, unlock the full version of Rock’s Europe Map Quiz in this browser.", "Go to Rock’s Europe Map Quiz"],
    "ko":["이 브라우저에서 록의 유럽 지도 퀴즈 정식판을 잠금 해제하면 볼 수 있어요.", "록의 유럽 지도 퀴즈로 이동"],
    "zh-TW":["在此瀏覽器解鎖 Rock 的歐洲地圖測驗完整版後，即可觀看。", "前往 Rock 的歐洲地圖測驗"],
    "zh-CN":["在此浏览器中解锁 Rock 的欧洲地图测验完整版后即可观看。", "前往 Rock 的欧洲地图测验"],
    "es":["Para ver el vídeo, desbloquea la versión completa del juego de mapas de Europa de Rock en este navegador.", "Ir al juego de Europa de Rock"],
    "pt-BR":["Para assistir, desbloqueie a versão completa do jogo de mapas da Europa da Rock neste navegador.", "Ir para o jogo da Europa da Rock"],
    "fr":["Pour voir la vidéo, débloquez la version complète du quiz de Rock sur la carte de l’Europe dans ce navigateur.", "Jeu de Rock sur l’Europe"],
    "de":["Schalte in diesem Browser die Vollversion von Rocks Europa-Quiz frei, um das Video anzusehen.", "Zu Rocks Europa-Quiz"],
    "it":["Per vedere il video, sblocca in questo browser la versione completa del quiz di Rock sulla mappa dell’Europa.", "Quiz di Rock sull’Europa"],
    "id":["Untuk menonton, buka akses ke versi lengkap kuis peta Eropa milik Rock di peramban ini.", "Ke kuis peta Eropa Rock"],
    "vi":["Để xem, hãy mở khóa phiên bản đầy đủ của trò đố bản đồ châu Âu của Rock trên trình duyệt này.", "Trò đố bản đồ châu Âu của Rock"]
  };
  const [vegasLock,rockLink]=vegasLabels[locale]||vegasLabels.en;
  const [vegasName,vegasNote]=places[15];
  const vegas={name:vegasName,caption:()=>vegasNote,poster:'muse-vegas.webp',src:'muse-vegas.bin',
    lock:vegasLock,position:'travel_las_vegas',
    friends:[{friend:'rock',game:'europe-rock',key:'sao8_europe_rock_unlock',linkLabel:rockLink}]};
  const cranberryLabels={
    "ja":["このブラウザでパプちゃんの南米地図クイズの購入版をアンロックすると観られます。", "パプちゃんの南米地図クイズへ"],
    "en":["To watch, unlock the full version of Papu’s South America Map Quiz in this browser.", "Go to Papu’s South America Map Quiz"],
    "ko":["이 브라우저에서 파푸의 남미 지도 퀴즈 정식판을 잠금 해제하면 볼 수 있어요.", "파푸의 남미 지도 퀴즈로 이동"],
    "zh-TW":["在此瀏覽器解鎖帕普的南美洲地圖測驗完整版後，即可觀看。", "前往帕普的南美洲地圖測驗"],
    "zh-CN":["在此浏览器中解锁帕普的南美洲地图测验完整版后即可观看。", "前往帕普的南美洲地图测验"],
    "es":["Para ver el vídeo, desbloquea la versión completa del juego de mapas de Sudamérica de Papu en este navegador.", "Ir al juego de Sudamérica de Papu"],
    "pt-BR":["Para assistir, desbloqueie a versão completa do jogo de mapas da América do Sul da Papu neste navegador.", "Ir para o jogo da América do Sul da Papu"],
    "fr":["Pour voir la vidéo, débloquez la version complète du quiz de Papu sur la carte de l’Amérique du Sud dans ce navigateur.", "Quiz de Papu sur l’Amérique du Sud"],
    "de":["Schalte in diesem Browser die Vollversion von Papus Südamerika-Quiz frei, um das Video anzusehen.", "Zu Papus Südamerika-Quiz"],
    "it":["Per vedere il video, sblocca in questo browser la versione completa del quiz di Papu sulla mappa del Sud America.", "Quiz di Papu sul Sud America"],
    "id":["Untuk menonton, buka akses ke versi lengkap kuis peta Amerika Selatan milik Papu di peramban ini.", "Ke kuis peta Amerika Selatan Papu"],
    "vi":["Để xem, hãy mở khóa phiên bản đầy đủ của trò đố bản đồ Nam Mỹ của Papu trên trình duyệt này.", "Trò đố bản đồ Nam Mỹ của Papu"]
  };
  const [cranberryLock,papuLink]=cranberryLabels[locale]||cranberryLabels.en;
  const [cranberryName,cranberryNote]=places[16];
  const cranberry={name:cranberryName,caption:()=>cranberryNote,poster:'muse-cranberry.webp',src:'muse-cranberry.bin',
    lock:cranberryLock,position:'travel_cranberry',
    friends:[{friend:'papu',game:'south-america-papu',key:'sao8_south_america_papu_unlock',linkLabel:papuLink}]};
  const trips=[freeTrip('muse-liberty',8),freeTrip('muse-waikiki',11),freeTrip('muse-alaska',12),freeTrip('muse-golden-gate',13),trip,vegas,cranberry];
  const label=window.mountTravelPlayer({button,trips,locale,list});
  const help={
    ja:'旅動画から行き先を選ぶと、ミューちゃんの旅を楽しめます。',
    en:'Choose a destination in Travel videos to travel with Mu.',
    ko:'여행 영상에서 목적지를 선택하고 뮤와 함께 떠나 보세요.',
    'zh-TW':'在旅行影片中選擇目的地，跟著 Mu 去旅行。',
    'zh-CN':'在旅行视频中选择目的地，跟着 Mu 去旅行。',
    es:'Elige un destino en Vídeos de viaje para viajar con Mu.',
    'pt-BR':'Escolha um destino em Vídeos de viagem para viajar com Mu.',
    fr:'Choisissez une destination dans Vidéos de voyage pour voyager avec Mu.',
    de:'Wähle unter Reisevideos ein Ziel und reise mit Mu.',
    it:'Scegli una meta in Video di viaggio per viaggiare con Mu.',
    id:'Pilih tujuan di Video wisata untuk bepergian bersama Mu.',
    vi:'Chọn điểm đến trong Video du lịch để cùng Mu đi du lịch.'
  };
  function updateHelp(){
    const note=document.querySelector('[data-muse-travel-help]');
    if(note) note.textContent=help[locale] || help.en;
  }
  updateHelp();
  document.addEventListener('DOMContentLoaded',updateHelp,{once:true});
  heading.textContent=button.firstElementChild.textContent=label;
  const nameElement=trip.card.querySelector('strong');
  nameElement.textContent=trip.shortName;
})();
