(() => {
  const button=document.getElementById('deepTravel');
  const locale=new URLSearchParams(location.search).get('lang') || window.SAO8_LANG || document.documentElement.lang;
  const machu={
    'ja':["ペルー・マチュピチュ", "パプちゃんと訪れたペルーのマチュピチュ。\n標高約2,430メートルに築かれたインカ帝国の天空都市。\n1983年に世界複合遺産に登録されました。", "ディープちゃんのアジア地図クイズの購入版を、このブラウザでアンロックすると観られます。", "ディープちゃんの\nアジア地図クイズへ"],
    'en':["Peru · Machu Picchu", "Papu shows Deep around Machu Picchu in Peru. The Incas built this city about 2,430 metres above sea level. UNESCO listed it in 1983 for both its cultural and natural heritage.", "Unlock the full version of Deep’s Asia Map Quiz in this browser to watch.", "Go to Deep’s Asia Map Quiz"],
    'ko':["페루 · 마추픽추", "파푸와 함께 찾은 페루의 마추픽추. 잉카인들이 해발 약 2,430m에 세운 공중 도시예요. 1983년 세계복합유산으로 등재됐어요.", "이 브라우저에서 딥의 아시아 지도 퀴즈 정식판을 잠금 해제하면 볼 수 있어요.", "딥의 아시아 지도 퀴즈로 이동"],
    'zh-TW':["秘魯・馬丘比丘", "跟著帕普來到秘魯的馬丘比丘。印加人在海拔約 2,430 公尺的山上建起這座天空之城。1983 年，這裡被列為世界文化與自然雙重遺產。", "在此瀏覽器解鎖小迪的亞洲地圖測驗完整版即可觀看。", "前往小迪的亞洲地圖測驗"],
    'zh-CN':["秘鲁・马丘比丘", "跟着帕普来到秘鲁的马丘比丘。印加人在海拔约 2,430 米的山上建起这座天空之城。1983 年，这里被列为世界文化与自然双重遗产。", "在此浏览器解锁小迪的亚洲地图测验完整版即可观看。", "前往小迪的亚洲地图测验"],
    'es':["Perú · Machu Picchu", "Papu guía a Deep por Machu Picchu, en Perú. Los incas construyeron esta ciudad a unos 2430 metros sobre el nivel del mar. En 1983 la UNESCO la declaró Patrimonio Mundial por su valor cultural y natural.", "Desbloquea la versión completa del quiz de Asia de Deep en este navegador para ver el vídeo.", "Ir al quiz de Asia de Deep"],
    'pt-BR':["Peru · Machu Picchu", "Papu leva Deep a Machu Picchu, no Peru. Os incas construíram a cidade a cerca de 2.430 metros de altitude. Em 1983, a UNESCO a reconheceu como Patrimônio Mundial por seu valor cultural e natural.", "Para assistir, desbloqueie a versão completa do quiz da Ásia da Deep neste navegador.", "Ir para o quiz da Ásia da Deep"],
    'fr':["Pérou · Machu Picchu", "Papu fait découvrir le Machu Picchu à Deep, au Pérou. Les Incas ont bâti cette cité à environ 2 430 mètres d’altitude. L’UNESCO l’a inscrite en 1983 au patrimoine mondial pour sa richesse culturelle et naturelle.", "Pour voir la vidéo, débloquez la version complète du quiz de Deep sur l’Asie dans ce navigateur.", "Accéder au quiz de Deep sur l’Asie"],
    'de':["Peru · Machu Picchu", "Papu zeigt Deep Machu Picchu in Peru. Die Inka erbauten die Stadt auf rund 2.430 Metern Höhe. Seit 1983 zählt sie zum Weltkultur- und Weltnaturerbe der UNESCO.", "Schalte Deeps Asien-Quiz in diesem Browser als Vollversion frei, um das Video anzusehen.", "Zu Deeps Asien-Quiz"],
    'it':["Perù · Machu Picchu", "Papu accompagna Deep a Machu Picchu, in Perù. Gli Inca costruirono la città a circa 2.430 metri di quota. Nel 1983 l’UNESCO l’ha riconosciuta come patrimonio mondiale culturale e naturale.", "Per vedere il video, sblocca in questo browser la versione completa del quiz di Deep sull’Asia.", "Vai al quiz di Deep sull’Asia"],
    'id':["Peru · Machu Picchu", "Papu mengajak Deep ke Machu Picchu di Peru. Bangsa Inka membangun kota ini di ketinggian sekitar 2.430 meter. Pada 1983, UNESCO menetapkannya sebagai Situs Warisan Dunia budaya dan alam.", "Untuk menonton, buka versi lengkap kuis peta Asia bersama Deep di browser ini.", "Buka kuis peta Asia bersama Deep"],
    'vi':["Peru · Machu Picchu", "Papu đưa Deep đến Machu Picchu ở Peru. Người Inca xây dựng thành phố này ở độ cao khoảng 2.430 mét. Năm 1983, UNESCO công nhận nơi đây là Di sản thế giới hỗn hợp về văn hóa và thiên nhiên.", "Để xem, hãy mở khóa bản đầy đủ trò đố bản đồ châu Á của Deep trong trình duyệt này.", "Đến trò đố bản đồ châu Á của Deep"]
  };
  const [name,caption,lock,linkLabel]=machu[locale] || machu.en;
  const trip={name,shortName:name.split(/ *[・·] */).pop(),caption:()=>caption,lock,linkLabel,poster:'papu-machu.webp',src:'papu-machu.bin?v=soft1',
    friend:'deep',game:'asia-deep',key:'sao8_asia_deep_unlock',position:'travel_machu_picchu'};
  const list=document.getElementById('deepTravelPanel');
  const heading=document.createElement('strong');
  heading.className='travel-heading';
  list.append(heading);
  const [uyuniName,uyuniCaption]=(window.albumPlaces[locale]||window.albumPlaces.en)[10];
  const uyuni={name:uyuniName,caption:()=>uyuniCaption,poster:'papu-uyuni.webp',src:'papu-uyuni.mp4'};
  const rioLabels={
  "ja": [
    "このブラウザでミューちゃんの全米地図クイズとロックちゃんのヨーロッパ地図クイズの購入版を両方アンロックすると観られます。",
    "ミューちゃんの全米地図クイズへ",
    "ロックちゃんのヨーロッパ地図クイズへ"
  ],
  "en": [
    "To watch, unlock both Muse’s US Map Quiz and Rock’s Europe Map Quiz in this browser.",
    "Go to Muse’s US Map Quiz",
    "Go to Rock’s Europe Map Quiz"
  ],
  "ko": [
    "이 브라우저에서 뮤의 미국 지도 퀴즈와 록의 유럽 지도 퀴즈 정식판을 모두 잠금 해제하면 볼 수 있어요.",
    "뮤의 미국 지도 퀴즈로 이동",
    "록의 유럽 지도 퀴즈로 이동"
  ],
  "zh-TW": [
    "在此瀏覽器解鎖 Muse 的美國地圖測驗和 Rock 的歐洲地圖測驗兩款完整版後，即可觀看。",
    "前往 Muse 的美國地圖測驗",
    "前往 Rock 的歐洲地圖測驗"
  ],
  "zh-CN": [
    "在此浏览器中解锁 Muse 的美国地图测验和 Rock 的欧洲地图测验两款完整版后即可观看。",
    "前往 Muse 的美国地图测验",
    "前往 Rock 的欧洲地图测验"
  ],
  "es": [
    "Para verlo, desbloquea en este navegador las versiones completas de los dos juegos de mapas, el de EE. UU. de Muse y el de Europa de Rock.",
    "Ir al juego de EE. UU. de Muse",
    "Ir al juego de Europa de Rock"
  ],
  "pt-BR": [
    "Para assistir, desbloqueie neste navegador as versões completas dos dois jogos de mapas, o dos EUA da Muse e o da Europa da Rock.",
    "Ir para o jogo dos EUA da Muse",
    "Ir para o jogo da Europa da Rock"
  ],
  "fr": [
    "Pour voir la vidéo, débloquez les deux jeux complets dans ce navigateur, celui de Muse sur les États-Unis et celui de Rock sur l’Europe.",
    "Jeu de Muse sur les États-Unis",
    "Jeu de Rock sur l’Europe"
  ],
  "de": [
    "Schalte in diesem Browser sowohl Muses USA-Quiz als auch Rocks Europa-Quiz in der Vollversion frei, um das Video anzusehen.",
    "Zu Muses USA-Quiz",
    "Zu Rocks Europa-Quiz"
  ],
  "it": [
    "Per vedere il video, sblocca in questo browser le versioni complete di entrambi i quiz, quello di Muse sugli Stati Uniti e quello di Rock sull’Europa.",
    "Quiz di Muse sugli Stati Uniti",
    "Quiz di Rock sull’Europa"
  ],
  "id": [
    "Untuk menonton, buka akses ke versi lengkap kedua kuis di peramban ini, yaitu kuis peta AS milik Muse dan kuis peta Eropa milik Rock.",
    "Ke kuis peta AS Muse",
    "Ke kuis peta Eropa Rock"
  ],
  "vi": [
    "Để xem, hãy mở khóa cả hai phiên bản đầy đủ trên trình duyệt này gồm trò đố bản đồ Mỹ của Muse và trò đố bản đồ châu Âu của Rock.",
    "Trò đố bản đồ Mỹ của Muse",
    "Trò đố bản đồ châu Âu của Rock"
  ]
};
  const [rioLock,museLink,rockLink]=rioLabels[locale]||rioLabels.en;
  const [rioName,rioCaption]=(window.albumPlaces[locale]||window.albumPlaces.en)[14];
  const rio={name:rioName,caption:()=>rioCaption,poster:'papu-rio.webp',src:'papu-rio.bin',
    lock:rioLock,position:'travel_rio',friends:[
      {friend:'muse',game:'usa-muse',key:'sao8_usamuse_unlock',linkLabel:museLink},
      {friend:'rock',game:'europe-rock',key:'sao8_europe_rock_unlock',linkLabel:rockLink}
    ]};
  const label=window.mountTravelPlayer({button,trips:[uyuni,trip,rio],locale,list});
  heading.textContent=button.firstElementChild.textContent=label;
  if(label.length>11)button.style.fontSize='2.65cqw';
  uyuni.card.querySelector('strong').textContent=uyuniName.split(/ *[・·] */).pop();
  trip.card.querySelector('strong').textContent=trip.shortName;
})();
