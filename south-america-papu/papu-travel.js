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
  const label=window.mountTravelPlayer({button,trips:[uyuni,trip],locale,list});
  heading.textContent=button.firstElementChild.textContent=label;
  if(label.length>11)button.style.fontSize='2.65cqw';
  uyuni.card.querySelector('strong').textContent=uyuniName.split(/ *[・·] */).pop();
  trip.card.querySelector('strong').textContent=trip.shortName;
})();
