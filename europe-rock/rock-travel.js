(() => {
  const button=document.getElementById('rockTravel');
  const locale=new URLSearchParams(location.search).get('lang') || window.SAO8_LANG || document.documentElement.lang;
  const mont={
    'ja':["フランス・モンサンミッシェル", "ロックちゃんと訪れたモンサンミッシェル。\n大潮の満潮時には海に囲まれ、島の姿が際立ちます。\n周囲の湾とともに1979年に世界文化遺産に登録。", "ディープちゃんのアジア地図クイズの購入版を、このブラウザでアンロックすると観られます。", "ディープちゃんの\nアジア地図クイズへ"],
    'en':["France · Mont-Saint-Michel", "Rock shows Deep Mont-Saint-Michel. At high spring tides, the sea surrounds the island. The island and its bay joined the UNESCO World Heritage List in 1979.", "Unlock the full version of Deep’s Asia Map Quiz in this browser to watch.", "Go to Deep’s Asia Map Quiz"],
    'ko':["프랑스 · 몽생미셸", "록과 함께 찾은 몽생미셸. 사리 때 밀물이 차오르면 바다가 섬을 둘러싸요. 주변 만과 함께 1979년 세계문화유산에 등재됐어요.", "이 브라우저에서 딥의 아시아 지도 퀴즈 정식판을 잠금 해제하면 볼 수 있어요.", "딥의 아시아 지도 퀴즈로 이동"],
    'zh-TW':["法國・聖米歇爾山", "跟著洛克遊覽聖米歇爾山。大潮滿潮時，海水環繞整座島。聖米歇爾山與周圍的海灣於 1979 年列入世界文化遺產。", "在此瀏覽器解鎖小迪的亞洲地圖測驗完整版即可觀看。", "前往小迪的亞洲地圖測驗"],
    'zh-CN':["法国・圣米歇尔山", "跟着洛克游览圣米歇尔山。大潮涨满时，海水环绕整座岛。圣米歇尔山与周围的海湾于 1979 年列入世界文化遗产。", "在此浏览器解锁小迪的亚洲地图测验完整版即可观看。", "前往小迪的亚洲地图测验"],
    'es':["Francia · Mont-Saint-Michel", "Rock le muestra el Mont-Saint-Michel a Deep. Durante las grandes mareas, el mar rodea la isla. El monte y su bahía son Patrimonio Mundial desde 1979.", "Desbloquea la versión completa del quiz de Asia de Deep en este navegador para ver el vídeo.", "Ir al quiz de Asia de Deep"],
    'pt-BR':["França · Mont-Saint-Michel", "Rock apresenta o Monte Saint-Michel a Deep. Nas marés mais altas, o mar cerca a ilha. O monte e sua baía são Patrimônio Mundial desde 1979.", "Para assistir, desbloqueie a versão completa do quiz da Ásia da Deep neste navegador.", "Ir para o quiz da Ásia da Deep"],
    'fr':["France · Mont-Saint-Michel", "Rock fait découvrir le Mont-Saint-Michel à Deep. Lors des grandes marées, la mer entoure le Mont. Le Mont et sa baie sont inscrits au patrimoine mondial de l’UNESCO depuis 1979.", "Pour voir la vidéo, débloquez la version complète du quiz de Deep sur l’Asie dans ce navigateur.", "Accéder au quiz de Deep sur l’Asie"],
    'de':["Frankreich · Mont-Saint-Michel", "Rock zeigt Deep den Mont-Saint-Michel. Bei besonders hoher Flut umgibt das Meer die Insel. Der Mont und seine Bucht gehören seit 1979 zum UNESCO-Weltkulturerbe.", "Schalte Deeps Asien-Quiz in diesem Browser als Vollversion frei, um das Video anzusehen.", "Zu Deeps Asien-Quiz"],
    'it':["Francia · Mont-Saint-Michel", "Rock mostra Mont-Saint-Michel a Deep. Durante le grandi maree il mare circonda l’isola. Il monte e la sua baia sono Patrimonio dell’Umanità dal 1979.", "Per vedere il video, sblocca in questo browser la versione completa del quiz di Deep sull’Asia.", "Vai al quiz di Deep sull’Asia"],
    'id':["Prancis · Mont-Saint-Michel", "Rock mengajak Deep ke Mont-Saint-Michel. Saat pasang besar, laut mengelilingi pulau ini. Pulau dan teluknya menjadi Situs Warisan Dunia UNESCO pada 1979.", "Untuk menonton, buka versi lengkap kuis peta Asia bersama Deep di browser ini.", "Buka kuis peta Asia bersama Deep"],
    'vi':["Pháp · Mont-Saint-Michel", "Rock dẫn Deep đến Mont-Saint-Michel. Khi triều cường lên cao, biển bao quanh đảo. Đảo và vịnh được UNESCO công nhận là Di sản văn hóa thế giới năm 1979.", "Để xem, hãy mở khóa bản đầy đủ trò đố bản đồ châu Á của Deep trong trình duyệt này.", "Đến trò đố bản đồ châu Á của Deep"]
  };
  const [name,caption,lock,linkLabel]=mont[locale] || mont.en;
  const trip={name,shortName:name.split(/ *[・·] */).pop(),caption:()=>caption,lock,linkLabel,poster:'rock-mont.webp',src:'rock-mont.bin?v=soft1',
    friend:'deep',game:'asia-deep',key:'sao8_asia_deep_unlock',position:'travel_mont_saint_michel'};
  const list=document.getElementById('rockTravelPanel');
  const title=button.closest('#rockTitle');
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
  const [veniceName,veniceCaption]=(window.albumPlaces[locale]||window.albumPlaces.en)[9];
  const venice={name:veniceName,caption:()=>veniceCaption,poster:'rock-venice.webp',src:'rock-venice.mp4'};
  const label=window.mountTravelPlayer({button,trips:[venice,trip],locale,list});
  heading.textContent=button.firstElementChild.textContent=label;
  venice.card.querySelector('strong').textContent=veniceName.split(/ *[・·] */).pop();
  trip.card.querySelector('strong').textContent=trip.shortName;
})();
