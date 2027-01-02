window.mountTravelPlayer=function({button,trips,locale,list}){
  const translations={
    ja:['旅動画','閉じる'],
    en:['Travel videos','Close'],
    ko:['여행 영상','닫기'],
    'zh-TW':['旅行影片','關閉'],
    'zh-CN':['旅行视频','关闭'],
    es:['Vídeos de viaje','Cerrar'],
    'pt-BR':['Vídeos de viagem','Fechar'],
    fr:['Vidéos de voyage','Fermer'],
    de:['Reisevideos','Schließen'],
    it:['Video di viaggio','Chiudi'],
    id:['Video wisata','Tutup'],
    vi:['Video du lịch','Đóng']
  };
  const lang=Object.hasOwn(translations,locale)?locale:'en';
  const [label,closeLabel]=translations[lang];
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
  let request,objectURL;
  const required=trip=>trip.friends || (trip.friend?[trip]:[]);
  const missing=trip=>required(trip).find(f=>window.deepRareUnlocked?.(f.friend)!==true);
  const unlocked=trip=>!missing(trip);
  function showLock(trip){
    stop();
    video.hidden=true;
    note.hidden=false;
    const target=missing(trip);
    const deep=target.friend==='deep';
    note.textContent='🔒 '+(trip.lock || lockedText);
    friendLink.dataset.game=target.friend;
    friendLink.dataset.gamePosition=trip.position;
    friendLink.querySelector('strong').textContent=target.linkLabel || sanaLabels[lang];
    friendLink.querySelector('img').src=trip.friends?'../asia-deep/series-'+target.friend+'.webp':deep?'../asia-deep/deep-wink-192.png':'./series-sana.webp';
    const suffix=['ja','zh-TW','zh-CN'].includes(lang)?'':'en.html';
    const page=deep && lang==='ko'?'ko.html':suffix;
    const destination=new URL('../'+target.game+'/'+page,location.href);
    if(lang!=='ja' && lang!=='en' && page!=='ko.html') destination.searchParams.set('lang',lang);
    friendLink.href=destination.href;
    friendLink.hidden=false;
  }
  function refresh(){
    for(const trip of trips){
      if(!required(trip).length) continue;
      const allowed=unlocked(trip);
      trip.card.querySelector('small').textContent=allowed?'▶ 0:10':'🔒 0:10';
      if(!dialog.open || selectedCard!==trip.card) continue;
      if(!allowed && (friendLink.hidden || friendLink.dataset.game!==missing(trip).friend)) showLock(trip);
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
      const response=await fetch(trip.src,{signal:controller.signal});
      if(!response.ok) throw Error('Video unavailable');
      let movie=await response.arrayBuffer();
      for(const target of required(trip)){
        const value=localStorage.getItem(target.key);
        const key=await crypto.subtle.importKey('raw',Uint8Array.from(value.match(/../g),x=>parseInt(x,16)),'AES-GCM',false,['decrypt']);
        movie=await crypto.subtle.decrypt({name:'AES-GCM',iv:movie.slice(0,12)},key,movie.slice(12));
      }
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
    video.dataset.tripId=trip.src.split('.')[0];
    video.src=src;
    video.focus({preventScroll:true});
    dialog.scrollTop=0;
    video.play().catch(()=>{}); // Native controls remain available.
  }
  for (const trip of trips){
    const card=list?document.createElement('button'):button;
    if(list){
      card.type='button';
      card.className='deep-pop-card trip';
      card.setAttribute('aria-haspopup','dialog');
      card.innerHTML='<img loading="lazy" alt="" width="900" height="600"><span class="deep-pop-name"><strong></strong><small>▶ 0:10</small></span>';
      card.querySelector('img').src=trip.poster;
      card.querySelector('strong').textContent=trip.name.replace('・','・\u200b');
      list.append(card);
    }else{
      card.querySelector('img').src=trip.poster;
      card.querySelector('strong').textContent=label;
      card.querySelector('.destination').textContent=trip.shortName || trip.name;
      back.hidden=true;
    }
    trip.card=card;
    card.onclick=()=>{
      heading.textContent=trip.name;
      selectedCard=card;
      if(list) button.click(); // Close the shared title popover before opening the player.
      dialog.showModal();
      dialog.scrollTop=0;
      if(required(trip).length) loadExclusive(trip);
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
  window.travelAlbum?.mount(button,list,video);
  return label;
};
