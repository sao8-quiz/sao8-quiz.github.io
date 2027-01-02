(() => {
  const copy={
    ja:['旅の思い出アルバム','アルバム','旅動画を最後まで観ると、記念写真がこのブラウザに保存されます。','旅動画を観る','アルバムに追加しました！','アルバムを保存・表示できません。ブラウザの空き容量と保存設定をご確認ください。','閉じる'],
    en:['Travel memories','Album','Watch a travel video to the end to save a photo in this browser.','Watch travel videos','Added to your album!','Album unavailable. Check browser storage and permissions.','Close'],
    ko:['여행 추억 앨범','앨범','여행 영상을 끝까지 보면 이 브라우저에 기념사진이 저장돼요.','여행 영상 보기','앨범에 추가했어요!','브라우저 저장 공간과 권한을 확인하세요.','닫기'],
    'zh-TW':['旅行回憶相簿','相簿','看完旅行影片，紀念照就會存到這個瀏覽器。','觀看旅行影片','已加入相簿！','請檢查瀏覽器的儲存空間與權限。','關閉'],
    'zh-CN':['旅行回忆相册','相册','看完旅行视频，纪念照就会保存到此浏览器。','观看旅行视频','已加入相册！','请检查浏览器的存储空间与权限。','关闭'],
    es:['Recuerdos de viaje','Álbum','Mira un vídeo de viaje hasta el final para guardar la foto en este navegador.','Ver vídeos de viaje','¡Foto añadida!','Revisa el espacio y los permisos del navegador.','Cerrar'],
    'pt-BR':['Memórias de viagem','Álbum','Assista ao vídeo até o fim para salvar a foto neste navegador.','Ver vídeos de viagem','Foto adicionada!','Confira o espaço e as permissões do navegador.','Fechar'],
    fr:['Souvenirs de voyage','Album','Regardez une vidéo jusqu’au bout pour enregistrer la photo dans ce navigateur.','Voir les vidéos','Photo ajoutée !','Vérifiez le stockage et les autorisations du navigateur.','Fermer'],
    de:['Reiseerinnerungen','Album','Sieh ein Reisevideo bis zum Ende an, um das Foto in diesem Browser zu speichern.','Reisevideos ansehen','Foto hinzugefügt!','Prüfe Speicherplatz und Browserberechtigungen.','Schließen'],
    it:['Ricordi di viaggio','Album','Guarda un video fino alla fine per salvare la foto in questo browser.','Guarda i video','Foto aggiunta!','Controlla lo spazio e le autorizzazioni del browser.','Chiudi'],
    id:['Kenangan perjalanan','Album','Tonton video sampai selesai untuk menyimpan foto di peramban ini.','Tonton video perjalanan','Foto ditambahkan!','Periksa ruang penyimpanan dan izin peramban.','Tutup'],
    vi:['Kỷ niệm du lịch','Album','Xem hết video du lịch để lưu ảnh trong trình duyệt này.','Xem video du lịch','Đã thêm ảnh!','Kiểm tra dung lượng và quyền lưu trữ của trình duyệt.','Đóng']
  };
  const locale=new URLSearchParams(location.search).get('lang') || window.SAO8_LANG || document.documentElement.lang;
  const lang=Object.keys(copy).find(k=>k.toLowerCase()===locale.toLowerCase())||'en';
  const [title,short,hint,watch,added,error,close]=copy[lang];
  const [prevLabel,nextLabel]={
    ja:['前へ','次へ'],en:['Previous','Next'],ko:['이전','다음'],
    'zh-CN':['上一张','下一张'],'zh-TW':['上一張','下一張'],
    es:['Anterior','Siguiente'],'pt-BR':['Anterior','Próxima'],
    fr:['Précédente','Suivante'],de:['Zurück','Weiter'],it:['Precedente','Successiva'],
    id:['Sebelumnya','Berikutnya'],vi:['Ảnh trước','Ảnh sau']
  }[lang];
  const ids=['deep-halong','deep-chiangmai','deep-kyoto','muse-canyon','rock-mont','papu-machu','sana-fuji','sana-itsukushima','muse-liberty','rock-venice','papu-uyuni','muse-waikiki','muse-alaska','muse-golden-gate','papu-rio','muse-vegas','muse-cranberry','deep-mango'];
  // The event name identifies the trip even without custom dimensions in GA4.
  function track(action,id,params={}){
    if(action==='album_open')window.quizNews?.used?.('album');
    if(action==='video_start')window.quizNews?.used?.('video');
    if(location.hostname!=='sao8-quiz.github.io' || window.top!==window)return;
    const tag='G-2HFKTQ0J86';
    if(window['ga-disable-'+tag] || (id && !ids.includes(id)))return;
    try{if(localStorage.getItem('sao8_own_visit')==='1')return}catch{}
    try{
      const suffix=id?'_'+id.replaceAll('-','_'):'';
      window.gtag?.('event','travel_'+action+suffix,{
        send_to:tag, game_id:location.pathname.split('/')[1].replace(/-en$/,''),
        game_language:lang, ...(id?{trip_id:id}:{}), ...params
      });
    }catch{} // Analytics must never interrupt playback or storage.
  }
  // Lossless, unrotated stills. Protected originals use the same entitlement
  // as the corresponding movie. Only acquired photos persist in IndexedDB.
  const sourceDir=new URL('album-originals/',document.currentScript.src);
  const protectedBy={
    'deep-kyoto':'sao8_japansana_unlock',
    'muse-canyon':'sao8_asia_deep_unlock',
    'rock-mont':'sao8_asia_deep_unlock',
    'sana-itsukushima':'sao8_asia_deep_unlock',
    'deep-mango':'sao8_usamuse_unlock',
    'muse-cranberry':'sao8_south_america_papu_unlock',
    'muse-vegas':'sao8_europe_rock_unlock',
    'papu-rio':['sao8_usamuse_unlock','sao8_europe_rock_unlock'],
    'papu-machu':'sao8_asia_deep_unlock'
  };
  async function original(id){
    const keyName=protectedBy[id];
    const values=keyName?[].concat(keyName).map(k=>localStorage.getItem(k)):[];
    if(values.some(v=>!v))return null;
    const url=new URL(id+(keyName?'.bin':'.webp'),sourceDir);
    const controller=new AbortController();
    const timer=setTimeout(()=>controller.abort(),15000);
    try{
      const response=await fetch(url,{signal:controller.signal});
      if(!response.ok)return null;
      let bytes=await response.arrayBuffer();
      for(const value of values){
        const raw=Uint8Array.from(value.match(/../g),x=>parseInt(x,16));
        const key=await crypto.subtle.importKey('raw',raw,'AES-GCM',false,['decrypt']);
        bytes=await crypto.subtle.decrypt({name:'AES-GCM',iv:bytes.slice(0,12)},key,bytes.slice(12));
      }
      const blob=new Blob([bytes],{type:'image/webp'});
      const test=el('img');
      test.src=URL.createObjectURL(blob);
      try{await test.decode()}finally{URL.revokeObjectURL(test.src)}
      if(test.naturalWidth<1296 || test.naturalWidth*2!==test.naturalHeight*3)return null;
      return blob;
    }finally{clearTimeout(timer)}
  }
  // Only legacy prints need correction while the original is unavailable.
  function drawLevel(photo,width,height){
    const frame=el('canvas');
    frame.width=width;frame.height=height;
    const ctx=frame.getContext('2d');
    ctx.translate(width/2,height/2);
    ctx.rotate(-Math.PI/60);
    ctx.drawImage(photo,-width/2,-height/2,width,height);
    return frame;
  }
  function hasPrint(photo){
    const sample=drawLevel(photo,324,216);
    const pixels=sample.getContext('2d').getImageData(0,0,324,216).data;
    // Sample both long edges of the 1340 × 926 print scaled to 82%.
    for(const y of [15,199]){
      let hits=0;
      for(let x=32;x<292;x+=5){
        const i=(324*y+x)*4;
        if(pixels[i]>235 && pixels[i+1]>226 && pixels[i+2]>210)hits++;
      }
      if(hits<45)return false;
    }
    return true;
  }
  async function straighten(photo,framed,animate){
    if(await framed){
      if(!photo.isConnected)return;
      const frame=drawLevel(photo,1296,864);
      const upright=el('canvas');
      upright.width=1056;upright.height=704;
      upright.getContext('2d').drawImage(frame,120,73,1056,704,0,0,1056,704);
      photo.src=upright.toDataURL('image/png');
    }
    if(!animate)return;
    await photo.decode();
    if(!photo.isConnected)return;
    if(!matchMedia('(prefers-reduced-motion: reduce)').matches){
      photo.animate([{transform:'rotate(3deg) scale(.82)'},{transform:'none'}],{duration:320,easing:'ease-out'});
    }
  }
  const places=window.albumPlaces?.[lang];
  function store(photo,upgradeOnly=false){
    return new Promise((resolve,reject)=>{
      const req=indexedDB.open('sao8-travel-album',1);
      req.onupgradeneeded=()=>req.result.createObjectStore('photos',{keyPath:'id'});
      req.onerror=req.onblocked=()=>reject();
      req.onsuccess=()=>{
        const db=req.result;
        const tx=db.transaction('photos',photo?'readwrite':'readonly');
        const photos=tx.objectStore('photos');
        const query=photo?photos.get(photo.id):photos.getAll();
        if(photo) query.onsuccess=()=>{
          const old=query.result;
          if(!old && !upgradeOnly)photos.add(photo);
          else if(old && !old.original && photo.original){
            photos.put({...old,blob:photo.blob,original:true,level:true});
          }
        };
        tx.oncomplete=()=>resolve(photo?!query.result:query.result);
        tx.onabort=()=>reject(tx.error);
        db.close();
      };
    });
  }
  function el(tag,text,cls){
    const node=document.createElement(tag);
    if(text)node.textContent=text;
    if(cls)node.className=cls;
    if(tag==='button')node.type='button';
    return node;
  }
  let opener,tripButton,dialog,detail,urls=[];
  function cleanup(){urls.forEach(url=>URL.revokeObjectURL(url));urls=[]}
  function openAlbum(origin){
    if(dialog?.open)return;
    opener=origin;
    dialog=el('dialog');
    dialog.id='travelAlbum';
    dialog.setAttribute('aria-label',title);
    const head=el('div',null,'ta-head'),end=el('button','×'),back=el('button','←');
    end.ariaLabel=close;
    back.ariaLabel=title;
    back.hidden=true;
    const count=el('span','…');
    head.append(back,el('strong',title),count,end);
    const gallery=el('div',null,'ta-gallery'),grid=el('div',null,'ta-grid');
    const info=el('div',hint,'ta-info');
    const go=el(tripButton?'button':'a',watch+' ▶','ta-watch');
    if(tripButton)go.onclick=()=>{dialog.close();if(tripButton.getAttribute('aria-expanded')!=='true')tripButton.click()};
    else go.href='../asia-deep/'+(lang==='ja'?'':lang==='ko'?'ko.html':'en.html?lang='+lang);
    go.addEventListener('click',()=>track('album_watch'));
    gallery.append(grid,info,go);
    detail=el('div',null,'ta-detail');
    detail.hidden=true;
    dialog.append(head,gallery,detail);
    document.body.append(dialog);
    const current=dialog;
    end.onclick=()=>dialog.close();
    dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
    dialog.oncancel=e=>{if(!detail.hidden){e.preventDefault();back.click()}};
    dialog.onclose=()=>{current.remove();if(current===dialog){cleanup();opener?.focus({preventScroll:true})}};
    dialog.showModal();
    track('album_open',null,{album_entry:origin===tripButton?'menu':
      origin.classList.contains('ta-notice')?'video':origin.classList.contains('ta-series')?'series':'icon'});
    function update(){
      store().then(rows=>{
        if(!current.open)return;
        const items=rows.filter(r=>ids.includes(r.id)).sort((a,b)=>b.time-a.time);
        if(!detail.hidden)return;
        cleanup();
        count.textContent=items.length+' / '+ids.length;
        grid.replaceChildren();
        const slides=[];
        const photoButton=el('button',null,'ta-photo-back');
        const caption=el('button',null,'ta-caption-back');
        const controls=el('div',null,'ta-controls');
        const prev=el('button','◀ '+prevLabel),next=el('button',nextLabel+' ▶');
        const position=el('span');
        controls.append(prev,position,next);
        controls.hidden=items.length<2;
        photoButton.ariaLabel=title;
        caption.setAttribute('aria-live','polite');
        let index;
        function show(i,method){
          index=(i+slides.length)%slides.length;
          position.textContent=(index+1)+' / '+slides.length;
          slides[index](method==='grid');
          track('album_view',items[index].id,{album_method:method,photo_count:items.length});
          current.scrollTop=0;
        }
        prev.onclick=()=>show(index-1,'previous');
        next.onclick=()=>show(index+1,'next');
        let start=null,dragged=false;
        photoButton.onpointerdown=e=>{
          if(!e.isPrimary || e.button!==0){
            start=null;
            dragged=true;
            return;
          }
          dragged=false;
          start={id:e.pointerId,x:e.clientX,y:e.clientY};
          photoButton.setPointerCapture(e.pointerId);
        };
        photoButton.onpointermove=e=>{
          if(start?.id===e.pointerId && Math.hypot(e.clientX-start.x,e.clientY-start.y)>10)dragged=true;
        };
        photoButton.onpointercancel=photoButton.onlostpointercapture=e=>{
          if(start?.id!==e.pointerId)return;
          start=null;
          dragged=true;
        };
        photoButton.onpointerup=e=>{
          if(start?.id!==e.pointerId)return;
          const dx=e.clientX-start.x,dy=e.clientY-start.y;
          start=null;
          if(Math.hypot(dx,dy)>10)dragged=true;
          if(slides.length>1 && Math.abs(dx)>=40 && Math.abs(dx)>1.5*Math.abs(dy)){
            show(index+(dx<0?1:-1),e.pointerType==='mouse'?'drag':'swipe');
          }
        };
        // Prevent horizontal flings from swallowing the next tap.
        photoButton.addEventListener('touchmove',e=>{
          if(!start || e.touches.length!==1 || !e.cancelable)return;
          const {clientX,clientY}=e.touches[0];
          if(Math.abs(clientX-start.x)>1.5*Math.abs(clientY-start.y))e.preventDefault();
        },{passive:false});
        // Ignore the click after a drag, but allow keyboard activation.
        photoButton.onclick=e=>{if(!dragged || e.detail===0)back.click()};
        current.onkeydown=e=>{
          if(detail.hidden || slides.length<2 || e.altKey || e.ctrlKey || e.metaKey)return;
          if(e.key!=='ArrowLeft' && e.key!=='ArrowRight')return;
          e.preventDefault();
          e.stopPropagation();
          show(index+(e.key==='ArrowLeft'?-1:1),'keyboard');
        };
        for(const [i,item] of items.entries()){
          const [name,description]=places?.[ids.indexOf(item.id)] || [item.name,""];
          const btn=el('button'),img=el('img'),date=el('time',new Date(item.time).toLocaleDateString(lang));
          const thumb=el('span',null,'ta-thumb');
          img.alt='';
          thumb.append(img);
          let framed;
          function display(blob,level){
            const url=URL.createObjectURL(blob);
            urls.push(url);
            img.src=url;
            framed=level?Promise.resolve(false):img.decode().then(()=>hasPrint(img)).catch(()=>null);
            framed.then(value=>{
              if(value===false && img.src===url){
                thumb.classList.add('ta-flat');
                thumb.style.backgroundImage='url("'+url+'")';
              }
            });
          }
          display(item.blob,item.level);
          if(!item.original){
            original(item.id).then(async blob=>{
              if(!blob)return;
              await store({id:item.id,blob,original:true},true);
              if(!current.open || !btn.isConnected)return;
              display(blob,true);
              if(detail.dataset.trip===item.id && !detail.hidden){
                detail.querySelector('img').src=img.src;
              }
            }).catch(()=>{}); // Offline or re-locked: keep the saved photo.
          }
          btn.append(thumb,el('strong',name),date);
          grid.append(btn);
          slides.push(animate=>{
            detail.dataset.trip=item.id;
            const photo=img.cloneNode();
            photo.alt=name;
            photo.draggable=false;
            photoButton.replaceChildren(photo);
            caption.replaceChildren(el('strong',name),date.cloneNode(true),el('span',description));
            straighten(photo,framed,animate).catch(()=>{}); // Keep the original if decoding fails.
          });
          btn.onclick=()=>{
            const scroll=current.scrollTop;
            gallery.hidden=true;back.hidden=detail.hidden=false;
            detail.replaceChildren(photoButton,controls,caption);
            show(i,'grid');
            back.focus({preventScroll:true});
            caption.onclick=back.onclick=()=>{
              gallery.hidden=false;back.hidden=detail.hidden=true;
              detail.replaceChildren();btn.focus({preventScroll:true});dialog.scrollTop=scroll;
            };
          };
        }
      }).catch(()=>{info.textContent=error;count.textContent='!'});
    }
    update();
    current.refresh=update;
  }
  window.addEventListener('focus',()=>{if(dialog?.open)dialog.refresh()});
  function entry(label,cls){
    const b=el('button',label,cls);
    b.title=title;b.setAttribute('aria-label',title);b.setAttribute('aria-haspopup','dialog');
    b.onclick=()=>openAlbum(b);
    return b;
  }
  function mount(button,list,video){
    tripButton=button;
    if(list){
      queueMicrotask(()=>{
        const label=button.firstElementChild;
        const journal={
          ja:'旅の記録',en:'Travel log',ko:'여행 기록','zh-TW':'旅行紀錄','zh-CN':'旅行记录',
          es:'Mis viajes','pt-BR':'Viagens',fr:'Voyages',de:'Reisen',it:'Viaggi',id:'Catatan',vi:'Nhật ký'
        }[lang];
        button.classList.add('ta-launch');
        label.textContent=journal;
        label.style.fontSize=(lang==='ja'?3.65:journal.length>8?2.8:3.2)+'cqw';
        button.setAttribute('aria-label',journal);
      });
      const tabs=el('div',null,'ta-tabs');
      list.prepend(tabs);
      const b=entry(short,'ta-tab');
      tabs.append(tabs.nextElementSibling,b);
      b.onclick=()=>{button.click();openAlbum(button)};
    }
    const notice=el('button',null,'ta-notice');
    notice.hidden=true;
    notice.setAttribute('aria-live','polite');
    video.after(notice);
    notice.onclick=()=>openAlbum(notice);
    let pending,backup,run;
    // played is cumulative across replays. Track gaps separately for each run.
    video.addEventListener('seeking',()=>{
      if(run)run.seeking=true;
    });
    video.addEventListener('seeked',()=>{
      if(!run)return;
      run.skipped+=Math.max(0,video.currentTime-run.position);
      run.position=video.currentTime;
      run.seeking=false;
    });
    video.addEventListener('emptied',()=>{notice.hidden=true;pending=backup=run=null});
    video.addEventListener('playing',()=>{
      const id=video.dataset.tripId;
      if(!ids.includes(id))return;
      if(!run || run.id!==id){
        run={id,position:video.currentTime,skipped:video.currentTime,seeking:false};
        track('video_start',id);
      }
      if(pending)return;
      pending=store().then(rows=>rows.find(r=>r.id===id && r.original)?.blob || original(id)).catch(()=>null);
    });
    // Keep a level frame in memory in case the still cannot be downloaded.
    video.addEventListener('timeupdate',()=>{
      if(run && !run.seeking && !video.seeking)run.position=video.currentTime;
      if(backup || video.seeking || video.currentTime<8.05 || video.currentTime>8.39)return;
      const canvas=el('canvas');
      canvas.width=video.videoWidth;canvas.height=video.videoHeight;
      canvas.getContext('2d').drawImage(video,0,0);
      backup=new Promise(done=>canvas.toBlob(done,'image/png'));
    });
    video.addEventListener('play',()=>notice.hidden=true);
    video.addEventListener('ended',async()=>{
      const src=video.currentSrc;
      const id=video.dataset.tripId;
      if(!run || run.id!==id || !video.ended)return;
      const watched=run;
      run=null;
      // A seek straight to the last frame does not count as watching the film.
      let seconds=0;
      for(let i=0;i<video.played.length;i++)seconds+=video.played.end(i)-video.played.start(i);
      if(seconds<video.duration-.25)return;
      if(watched.skipped<=.25)track('video_complete',id);
      let message;
      try{
        const time=Date.now(),name=video.getAttribute('aria-label'),fallback=backup;
        const master=await pending;
        const blob=master || await fallback;
        if(!blob)throw Error();
        const saved=await store({id,blob,name,time,level:true,original:!!master});
        if(saved)track('album_save',id);
        message=saved?added:title;
      }catch{message=error}
      if(video.currentSrc===src&&video.ended){
        notice.textContent='📷 '+message+' ›';notice.hidden=false;
      }
    });
  }
  window.travelAlbum={mount,hint,series:()=>entry('📷 '+title,'ta-series')};
  if(!document.querySelector('[id$="TravelPanel"],script[src*="quiz-series.js"],script[src*="series-shortcut.js"]')){
    document.querySelector('.header-controls,.icon-row')?.append(entry('📷','icon-btn ta-icon'));
  }
})();
