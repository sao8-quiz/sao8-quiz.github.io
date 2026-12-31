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
    ja:['タイ・チェンマイ','タイ北部のイーペン祭りの夜、\n紙の灯籠「コムローイ」を空に放ちます。\n悩みを手放し、家族の幸せを願います。'],
    en:['Chiang Mai, Thailand','At Yi Peng, paper lanterns called khom loi rise into the night. People let go of worries and wish their families health and happiness.'],
    ko:['태국 치앙마이','태국 북부 이펭 축제 때는 종이 풍등 ‘콤로이’를 띄워요. 걱정을 떠나보내며 가족의 건강과 행복을 빌어요.'],
    'zh-TW':['泰國・清邁','泰北伊蓬節的夜晚，人們放飛稱為「Khom Loi」的紙天燈，送走煩惱，祈願家人健康幸福。'],
    'zh-CN':['泰国·清迈','泰北伊蓬节的夜晚，人们放飞叫作“Khom Loi”的纸天灯，送走烦恼，祈愿家人健康幸福。'],
    es:['Chiang Mai, Tailandia','En Yi Peng se sueltan faroles de papel llamados khom loi para dejar atrás las penas y pedir salud y felicidad para la familia.'],
    'pt-BR':['Chiang Mai, Tailândia','No Yi Peng, as pessoas soltam lanternas de papel chamadas khom loi para levar as preocupações e pedir saúde e alegria para a família.'],
    fr:['Chiang Mai, Thaïlande','À Yi Peng, on lâche des lanternes en papier, les khom loi, pour oublier ses soucis et souhaiter santé et bonheur à ses proches.'],
    de:['Chiang Mai, Thailand','Beim Yi-Peng-Fest lässt man Papierlaternen namens Khom Loi steigen, lässt Sorgen los und wünscht der Familie Gesundheit und Glück.'],
    it:['Chiang Mai, Thailandia','A Yi Peng si liberano lanterne di carta chiamate khom loi per lasciare andare le preoccupazioni e augurare salute e felicità ai propri cari.'],
    id:['Chiang Mai, Thailand','Saat Yi Peng, orang menerbangkan lentera kertas khom loi untuk melepas beban dan mendoakan kesehatan serta kebahagiaan keluarga.'],
    vi:['Chiang Mai, Thái Lan','Vào lễ Yi Peng, người dân thả đèn trời bằng giấy gọi là khom loi để gửi đi lo âu và cầu sức khỏe, hạnh phúc cho gia đình.']
  };
  const [chiangMai,description]=festival[locale] || festival.en;
  const kyoto={
    ja:['京都・清水寺','サナちゃんと訪れた春の清水寺。\n舞台のある本堂は1633年に再建。\n1994年に世界文化遺産に登録。'],
    en:['Kyoto · Kiyomizu-dera','Sana shows Deep around Kiyomizu-dera. Its main hall with the famous wooden stage was rebuilt in 1633. The temple joined the UNESCO World Heritage List in 1994 as part of the Historic Monuments of Ancient Kyoto.'],
    ko:['교토 기요미즈데라','사나가 딥에게 기요미즈데라를 소개해요. 나무 무대가 있는 본당은 1633년에 다시 지었어요. 1994년 ‘고도 교토의 문화재’의 일부로 세계유산에 등재됐어요.'],
    'zh-TW':['京都・清水寺','Sana帶小迪遊覽清水寺。設有木造舞臺的本堂於1633年重建。1994年，清水寺作為「古都京都的文化財」之一列入世界遺產。'],
    'zh-CN':['京都·清水寺','Sana带小迪游览清水寺。设有木制舞台的正殿于1633年重建。1994年，清水寺作为“古都京都的文化遗产”之一列入世界遗产。'],
    es:['Kioto · Kiyomizu-dera','Sana guía a Deep por Kiyomizu-dera. El salón principal y su terraza de madera se reconstruyeron en 1633. El templo forma parte del Patrimonio Mundial de la antigua Kioto desde 1994.'],
    'pt-BR':['Quioto · Kiyomizu-dera','Sana mostra o Kiyomizu-dera a Deep. O salão principal com seu terraço de madeira foi reconstruído em 1633. O templo integra o Patrimônio Mundial da antiga Quioto desde 1994.'],
    fr:['Kyoto · Kiyomizu-dera','Sana fait découvrir le Kiyomizu-dera à Deep. Le pavillon principal et sa terrasse en bois ont été reconstruits en 1633. Le temple est inscrit au patrimoine mondial avec les monuments de l’ancienne Kyoto depuis 1994.'],
    de:['Kyoto · Kiyomizu-dera','Sana zeigt Deep den Kiyomizu-dera. Die Haupthalle mit ihrer Holzterrasse wurde 1633 wieder aufgebaut. Seit 1994 zählt der Tempel mit anderen Denkmälern des alten Kyoto zum Welterbe.'],
    it:['Kyoto · Kiyomizu-dera','Sana accompagna Deep al Kiyomizu-dera. La sala principale con la terrazza in legno fu ricostruita nel 1633. Dal 1994 il tempio fa parte del patrimonio mondiale con i monumenti dell’antica Kyoto.'],
    id:['Kyoto · Kiyomizu-dera','Sana mengajak Deep berkeliling Kiyomizu-dera. Aula utama dengan panggung kayunya dibangun kembali pada 1633. Sejak 1994, kuil ini menjadi bagian dari Warisan Dunia bersama monumen Kyoto kuno.'],
    vi:['Kyoto · Kiyomizu-dera','Sana dẫn Deep tham quan chùa Kiyomizu-dera. Chính điện với sân khấu gỗ được xây lại năm 1633. Năm 1994, chùa được công nhận là Di sản thế giới cùng các di tích của cố đô Kyoto.']
  };
  const [kyotoName,kyotoNote]=kyoto[locale] || kyoto.en;
  const canyon={
    'ja':["アメリカ・グランドキャニオン", "ミューちゃんと訪れたグランドキャニオン。\nコロラド川が長い年月をかけて削り出した大峡谷。\nグランドキャニオン国立公園は1979年に世界自然遺産に登録。", "ミューちゃんの全米50州地図クイズの購入版を、このブラウザでアンロックすると観られます。", "ミューちゃんの\n全米50州地図クイズへ"],
    'en':["USA · Grand Canyon", "Mu shows Deep the Grand Canyon. The Colorado River carved it over millions of years. Grand Canyon National Park became a UNESCO World Heritage Site in 1979.", "Unlock the full version of Mu’s US 50 States Map Quiz in this browser to watch.", "Go to Mu’s US 50 States Map Quiz"],
    'ko':["미국 · 그랜드 캐니언", "뮤와 함께 찾은 그랜드 캐니언. 콜로라도강이 수백만 년에 걸쳐 깎아 만든 협곡이에요. 그랜드 캐니언 국립공원은 1979년 세계자연유산에 등재됐어요.", "이 브라우저에서 뮤의 미국 50개 주 지도 퀴즈 정식판을 잠금 해제하면 볼 수 있어요.", "뮤의 미국 50개 주 지도 퀴즈로 이동"],
    'zh-TW':["美國・大峽谷", "跟著 Mu 遊覽美國大峽谷。科羅拉多河歷經數百萬年沖刷出這座峽谷。大峽谷國家公園於 1979 年列入世界自然遺產。", "在此瀏覽器解鎖 Mu 的美國 50 州地圖測驗完整版即可觀看。", "前往 Mu 的美國 50 州地圖測驗"],
    'zh-CN':["美国・大峡谷", "跟着 Mu 游览美国大峡谷。科罗拉多河历经数百万年冲刷出这座峡谷。大峡谷国家公园于 1979 年列入世界自然遗产。", "在此浏览器解锁 Mu 的美国 50 州地图测验完整版即可观看。", "前往 Mu 的美国 50 州地图测验"],
    'es':["EE. UU. · Gran Cañón", "Mu le muestra el Gran Cañón a Deep. El río Colorado lo excavó durante millones de años. El parque nacional es Patrimonio Mundial desde 1979.", "Desbloquea la versión completa del quiz de los 50 estados de EE. UU. de Mu en este navegador para ver el vídeo.", "Ir al quiz de los 50 estados de Mu"],
    'pt-BR':["EUA · Grand Canyon", "Mu mostra o Grand Canyon a Deep. O rio Colorado esculpiu o cânion ao longo de milhões de anos. O parque nacional é Patrimônio Mundial desde 1979.", "Para assistir, desbloqueie a versão completa do quiz dos 50 estados dos EUA da Mu neste navegador.", "Ir para o quiz dos 50 estados da Mu"],
    'fr':["États-Unis · Grand Canyon", "Mu fait découvrir le Grand Canyon à Deep. Le Colorado a creusé ce canyon pendant des millions d’années. Le parc national est inscrit au patrimoine mondial depuis 1979.", "Pour voir la vidéo, débloquez la version complète du quiz de Mu sur les 50 États américains dans ce navigateur.", "Accéder au quiz de Mu sur les 50 États"],
    'de':["USA · Grand Canyon", "Mu zeigt Deep den Grand Canyon. Der Colorado River grub die Schlucht über Millionen von Jahren in den Fels. Der Nationalpark gehört seit 1979 zum Weltnaturerbe.", "Schalte Mus Quiz zu den 50 US-Bundesstaaten in diesem Browser als Vollversion frei, um das Video anzusehen.", "Zu Mus Quiz über die 50 US-Bundesstaaten"],
    'it':["USA · Grand Canyon", "Mu mostra il Grand Canyon a Deep. Il fiume Colorado lo ha scavato in milioni di anni. Il parco nazionale è Patrimonio dell’Umanità dal 1979.", "Per vedere il video, sblocca in questo browser la versione completa del quiz di Mu sui 50 stati americani.", "Vai al quiz di Mu sui 50 stati americani"],
    'id':["AS · Grand Canyon", "Mu mengajak Deep ke Grand Canyon. Sungai Colorado mengikis batuan selama jutaan tahun hingga terbentuk ngarai ini. Taman nasional ini menjadi Situs Warisan Dunia pada 1979.", "Untuk menonton, buka versi lengkap kuis peta 50 negara bagian AS bersama Mu di browser ini.", "Buka kuis 50 negara bagian AS bersama Mu"],
    'vi':["Hoa Kỳ · Grand Canyon", "Mu đưa Deep đến Grand Canyon. Sông Colorado đã tạo nên hẻm núi này qua hàng triệu năm xói mòn. Vườn quốc gia Grand Canyon được công nhận là Di sản thiên nhiên thế giới năm 1979.", "Để xem, hãy mở khóa bản đầy đủ trò đố bản đồ 50 tiểu bang Hoa Kỳ của Mu trong trình duyệt này.", "Đến trò đố 50 tiểu bang Hoa Kỳ của Mu"]
  };
  const [canyonName,canyonNote,canyonLock,canyonLabel]=canyon[locale] || canyon.en;
  const trips=[
    {name:destinations[locale] || destinations.en,poster:'deep-halong.webp?v=2',src:'deep-halong.mp4?v=2',caption:()=>document.getElementById('deep-halong-caption')?.textContent || ''},
    {name:chiangMai,poster:'deep-chiangmai.webp',src:'deep-chiangmai.mp4',caption:()=>description},
    {name:kyotoName,poster:'deep-kyoto.webp',src:'deep-kyoto.bin',friend:'sana',game:'japan-sana',key:'sao8_japansana_unlock',position:'travel_kyoto',caption:()=>kyotoNote},
    {name:canyonName,poster:'deep-canyon.webp',src:'deep-canyon.bin',friend:'muse',game:'usa-muse',key:'sao8_usamuse_unlock',position:'travel_grand_canyon',caption:()=>canyonNote}
  ];
  const dialog=document.createElement('dialog');
  dialog.id='deepTravelPicker';
  dialog.setAttribute('aria-labelledby','deepTravelHeading');
  dialog.innerHTML=`
    <header><button type="button">←</button><strong id="deepTravelHeading"></strong><button type="button">×</button></header>
    <video controls playsinline hidden preload="none" aria-describedby="deepTravelNote"></video>
    <p id="deepTravelNote" hidden></p>
    <a id="deepTravelFriend" class="deep-pop-card" target="_blank" rel="noopener" hidden>
      <img width="52" height="52" alt="">
      <strong></strong><span aria-hidden="true">▶</span>
    </a>`;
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
  const messages={
    ja:['サナちゃんの日本地図クイズの購入版を、このブラウザでアンロックすると観られます。','動画を読み込み中…','動画を開けませんでした。もう一度お試しください。'],
    en:['Unlock the full version of Sana’s Japan map quiz in this browser to watch.','Loading…','Unable to play. Please try again.'],
    ko:['이 브라우저에서 사나의 일본 지도 퀴즈 정식판을 잠금 해제하면 볼 수 있어요.','불러오는 중…','다시 시도해 주세요.'],
    'zh-TW':['在此瀏覽器解鎖 Sana 的日本地圖測驗完整版即可觀看。','載入中…','無法播放，請重試。'],
    'zh-CN':['在此浏览器解锁 Sana 的日本地图测验完整版即可观看。','加载中…','无法播放，请重试。'],
    es:['Desbloquea la versión completa del juego de mapas de Japón de Sana en este navegador.','Cargando…','No se puede reproducir. Inténtalo de nuevo.'],
    'pt-BR':['Desbloqueie a versão completa do quiz do Japão da Sana neste navegador.','Carregando…','Tente novamente.'],
    fr:['Débloquez la version complète du quiz du Japon de Sana dans ce navigateur.','Chargement…','Veuillez réessayer.'],
    de:['Schalte Sanas Japan-Quiz in diesem Browser als Vollversion frei.','Lädt…','Bitte erneut versuchen.'],
    it:['Sblocca la versione completa del quiz sul Giappone di Sana in questo browser.','Caricamento…','Riprova.'],
    id:['Buka versi lengkap kuis peta Jepang Sana di browser ini.','Memuat…','Silakan coba lagi.'],
    vi:['Mở khóa bản đầy đủ trò đố bản đồ Nhật Bản của Sana trong trình duyệt này.','Đang tải…','Vui lòng thử lại.']
  };
  const [lockedText,loadingText,errorText]=messages[locale] || messages.en;
  const sanaLabels={
    ja:'サナちゃんの日本地図クイズへ', en:'Go to Sana’s Japan Map Quiz',
    ko:'사나의 일본 지도 퀴즈로 이동', 'zh-TW':'前往 Sana 的日本地圖測驗', 'zh-CN':'前往 Sana 的日本地图测验',
    es:'Ir al quiz de Japón de Sana', 'pt-BR':'Ir para o quiz do Japão da Sana',
    fr:'Accéder au quiz de Sana sur le Japon', de:'Zu Sanas Japan-Quiz',
    it:'Vai al quiz di Sana sul Giappone', id:'Buka kuis peta Jepang Sana',
    vi:'Đến trò đố bản đồ Nhật Bản của Sana'
  };
  const friendLink=dialog.querySelector('#deepTravelFriend');
  const lang=Object.hasOwn(sanaLabels,locale)?locale:'en';
  let request,objectURL;
  const unlocked=trip=>window.deepRareUnlocked?.(trip.friend)===true;
  function showLock(trip){
    stop();
    video.hidden=true;
    note.hidden=false;
    const muse=trip.friend==='muse';
    note.textContent='🔒 '+(muse?canyonLock:lockedText);
    friendLink.dataset.game=trip.friend;
    friendLink.dataset.gamePosition=trip.position;
    friendLink.querySelector('strong').textContent=muse?canyonLabel:sanaLabels[lang];
    friendLink.querySelector('img').src='./series-'+trip.friend+'.webp';
    const suffix=['ja','zh-TW','zh-CN'].includes(lang)?'':'en.html';
    const destination=new URL('../'+trip.game+'/'+suffix,location.href);
    if(lang!=='ja' && lang!=='en') destination.searchParams.set('lang',lang);
    friendLink.href=destination.href;
    friendLink.hidden=false;
  }
  function refresh(){
    for(const trip of trips){
      if(!trip.friend) continue;
      const allowed=unlocked(trip);
      trip.card.querySelector('small').textContent=allowed?'▶ 0:10':'🔒 0:10';
      if(!dialog.open || selectedCard!==trip.card) continue;
      if(!allowed && friendLink.hidden) showLock(trip);
      else if(allowed && !friendLink.hidden) loadExclusive(trip);
    }
  }
  // Static hosting: the same local entitlement check as rare souvenirs.
  async function loadExclusive(trip){
    if(!unlocked(trip)) return showLock(trip);
    friendLink.hidden=true;
    const controller=request=new AbortController();
    const timer=setTimeout(()=>controller.abort(),30000);
    try {
      video.hidden=true;
      note.hidden=false;
      note.textContent=loadingText;
      const value=localStorage.getItem(trip.key);
      const key=await crypto.subtle.importKey('raw',Uint8Array.from(value.match(/../g),x=>parseInt(x,16)),'AES-GCM',false,['decrypt']);
      const response=await fetch(trip.src,{signal:controller.signal});
      if(!response.ok) throw Error('Video unavailable');
      const bytes=await response.arrayBuffer();
      const movie=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},key,bytes.slice(12));
      if(!dialog.open || request!==controller) return;
      if(!unlocked(trip)){refresh();return;}
      objectURL=URL.createObjectURL(new Blob([movie],{type:'video/mp4'}));
      play(trip,objectURL);
    }catch{
      if(request===controller && dialog.open) note.textContent=errorText;
    }finally{clearTimeout(timer);}
  }
  function stop(){
    request?.abort();
    request=null;
    video.pause();
    video.removeAttribute('src');
    video.load();
    if(objectURL) URL.revokeObjectURL(objectURL);
    objectURL=null;
  }
  function play(trip,src){
    note.textContent=trip.caption();
    note.hidden=!note.textContent;
    video.hidden=false;
    video.setAttribute('aria-label',trip.name);
    video.poster=trip.poster;
    video.src=src;
    video.focus({preventScroll:true});
    dialog.scrollTop=0;
    video.play().catch(()=>{}); // Native controls remain available.
  }
  for (const trip of trips){
    const card=document.createElement('button');
    card.type='button';
    card.className='deep-pop-card trip';
    card.setAttribute('aria-haspopup','dialog');
    card.innerHTML='<img loading="lazy" alt="" width="900" height="600"><span class="deep-pop-name"><strong></strong><small>▶ 0:10</small></span>';
    card.querySelector('img').src=trip.poster;
    card.querySelector('strong').textContent=trip.name.replace('・','・\u200b');
    if(trip.friend==='muse' && lang==='ja'){
      const title=card.querySelector('strong');
      title.textContent='アメリカ';
      title.append(document.createElement('br'),'グランドキャニオン');
      title.style.fontSize='min(2.95cqw,18px)';
    }
    trip.card=card;
    list.append(card);
    card.onclick=()=>{
      heading.textContent=trip.name;
      selectedCard=card;
      button.click(); // Close the shared title popover before opening the player.
      dialog.showModal();
      dialog.scrollTop=0;
      if(trip.friend) loadExclusive(trip);
      else play(trip,trip.src);
    };
  }
  refresh();
  button.addEventListener('click',refresh);
  for(const event of ['storage','pageshow','focus']) window.addEventListener(event,refresh);
  document.addEventListener('visibilitychange',refresh);
  back.onclick=()=>dialog.close('back');
  close.onclick=()=>dialog.close();
  dialog.onclick=e=>{if(e.target===dialog) dialog.close();};
  dialog.onclose=()=>{
    friendLink.hidden=true;
    stop();
    if(dialog.returnValue==='back'){
      dialog.returnValue='';
      button.click();
      selectedCard.focus({preventScroll:true});
    }else button.focus({preventScroll:true});
  };
})();
