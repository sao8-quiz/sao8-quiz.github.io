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
  const mangoLabels={
    "ja":["このブラウザでミューちゃんの全米地図クイズの購入版をアンロックすると観られます。", "ミューちゃんの全米地図クイズへ"],
    "en":["To watch, unlock the full version of Mu’s US Map Quiz in this browser.", "Go to Mu’s US Map Quiz"],
    "ko":["이 브라우저에서 뮤의 미국 지도 퀴즈 정식판을 잠금 해제하면 볼 수 있어요.", "뮤의 미국 지도 퀴즈로 이동"],
    "zh-TW":["在此瀏覽器解鎖 Mu 的美國地圖測驗完整版後，即可觀看。", "前往 Mu 的美國地圖測驗"],
    "zh-CN":["在此浏览器中解锁 Mu 的美国地图测验完整版后即可观看。", "前往 Mu 的美国地图测验"],
    "es":["Para ver el vídeo, desbloquea la versión completa del juego de mapas de EE. UU. de Mu en este navegador.", "Ir al juego de EE. UU. de Mu"],
    "pt-BR":["Para assistir, desbloqueie a versão completa do jogo de mapas dos EUA da Mu neste navegador.", "Ir para o jogo dos EUA da Mu"],
    "fr":["Pour voir la vidéo, débloquez la version complète du quiz de Mu sur la carte des États-Unis dans ce navigateur.", "Quiz de Mu sur les États-Unis"],
    "de":["Schalte in diesem Browser die Vollversion von Mus USA-Quiz frei, um das Video anzusehen.", "Zu Mus USA-Quiz"],
    "it":["Per vedere il video, sblocca in questo browser la versione completa del quiz di Mu sulla mappa degli Stati Uniti.", "Quiz di Mu sugli Stati Uniti"],
    "id":["Untuk menonton, buka akses ke versi lengkap kuis peta AS milik Mu di peramban ini.", "Ke kuis peta AS Mu"],
    "vi":["Để xem, hãy mở khóa phiên bản đầy đủ của trò đố bản đồ Mỹ của Mu trên trình duyệt này.", "Trò đố bản đồ Mỹ của Mu"]
  };
  const [mangoLock,muLink]=mangoLabels[locale]||mangoLabels.en;
  const [mangoName,mangoNote]=(window.albumPlaces[locale]||window.albumPlaces.en)[17];
  const trips=[
    {name:destinations[locale] || destinations.en,poster:'deep-halong.webp?v=2',src:'deep-halong.mp4?v=3',caption:()=>document.getElementById('deep-halong-caption')?.textContent || ''},
    {name:chiangMai,poster:'deep-chiangmai.webp',src:'deep-chiangmai.mp4?v=2',caption:()=>description},
    {name:kyotoName,poster:'deep-kyoto.webp',src:'deep-kyoto.bin?v=2',friend:'sana',game:'japan-sana',key:'sao8_japansana_unlock',position:'travel_kyoto',caption:()=>kyotoNote},
    {name:mangoName,poster:'deep-mango.webp',src:'deep-mango.bin',caption:()=>mangoNote,
      lock:mangoLock,position:'travel_mango',
      friends:[{friend:'muse',game:'usa-muse',key:'sao8_usamuse_unlock',linkLabel:muLink}]},
  ];
  const list=document.getElementById('deepTravelPanel');
  const listTitle=document.createElement('strong');
  listTitle.className='travel-heading';
  listTitle.textContent=label;
  list.append(listTitle);
  window.mountTravelPlayer({button,trips,locale,list});
})();
