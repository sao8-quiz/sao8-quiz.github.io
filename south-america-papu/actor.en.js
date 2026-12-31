(()=>{
  const actor=document.getElementById('deepActor'), stage=actor.parentElement;
  const figure=actor.querySelector('.figure'), sprite=actor.querySelector('.sprite');
  const title=document.getElementById('deepTitle'), toggle=document.getElementById('deepActorToggle');
  const reduced=matchMedia('(prefers-reduced-motion:reduce)');
  const frames=['jump','cry','wink','think','blush','shock','sleep','point','kiss','walk','stride','held'];
  const timers=new Set();
  let gesture, trip, motion, taps=[], lastTap='', southeast=false, homePose='idle';
  const active=()=>!closet.open&&title.hidden&&!actor.hidden&&!document.hidden;
  const closet=document.getElementById('deepCloset'), list=document.getElementById('deepLooks');
  const notice=document.getElementById('deepGift');
  // Stable keys keep saved choices valid when the list is reordered.
  const qLang=new URLSearchParams(location.search).get('lang')||document.documentElement.lang;
  const qLabels={
    ja:['チャイナドレス','購入者限定・購入直後に解放','着る','✓ 着用中'],
    en:['Qipao','Included in the full version','Wear','✓ Wearing'],
    es:['Qipao','Incluido en la versión completa','Vestir','✓ En uso'],
    ko:['치파오','정식판에서 즉시 해제','입기','✓ 착용 중'],
    'zh-TW':['旗袍','購買完整版即可穿上','穿上','✓ 穿著中'],
    'zh-CN':['旗袍','购买完整版即可穿上','穿上','✓ 穿戴中']
  };
  const qText=qLabels[qLang]||qLabels.en;
  const aoDaiLabels={
    ja:['花刺繍の黒アオザイ','全13か国クリアで解放','着る','✓ 着用中','🎁 花刺繍の黒アオザイを獲得！'],
    en:['Black embroidered Ao dai','Complete all 13 countries to unlock','Wear','✓ Wearing','🎁 Black embroidered Ao dai unlocked!'],
    es:['Áo dài negro bordado','Completa los 30 países para desbloquear','Vestir','✓ En uso','🎁 ¡Áo dài negro bordado desbloqueado!'],
    ko:['꽃 자수 검은 아오자이','13개국 모두 완료하면 해제','입기','✓ 착용 중','🎁 꽃 자수 검은 아오자이 획득!'],
    'zh-TW':['花卉刺繡黑色奧黛','完成全部30個國家即可解鎖','穿上','✓ 穿著中','🎁 獲得花卉刺繡黑色奧黛！'],
    'zh-CN':['花卉刺绣黑色奥黛','完成全部30个国家即可解锁','穿上','✓ 穿戴中','🎁 获得花卉刺绣黑色奥黛！']
  };
  const aoText=aoDaiLabels[qLang]||aoDaiLabels.en;

  const sailorLabels={
    "ja": [
        "ひみつの衣装",
        "購入版で逆引きLv.3（全地域）を全30問ノーミスクリア"
    ],
    "en": [
        "Secret outfit",
        "Full version: Get all 30 right on the first try in Find Lv.3 (all regions)."
    ],
    "zh-TW": [
        "神祕服裝",
        "完整版：反查 Lv.3（全部地區）30 題全對，零失誤"
    ],
    "zh-CN": [
        "神秘服装",
        "完整版：反查 Lv.3（全部地区）30 题全对，零失误"
    ],
    "ko": [
        "비밀 의상",
        "정식판에서 역찾기 Lv.3(전체 지역) 30문제를 실수 없이 모두 맞히세요."
    ],
    "es": [
        "Traje secreto",
        "Versión completa: acierta las 30 a la primera en Buscar Niv. 3 (todas las regiones)."
    ]
};
  const [secretName,sailorHint]=sailorLabels[qLang]||sailorLabels.en;
  const looks=[["auto","Explorer",0]].map(([key,name,min,cell])=>({key,name,min,cell}));
  const andesLabels={
    ja:['アンデスの民族衣装','体験版でも全13か国・地域クリアで獲得','🎁 アンデスの民族衣装を獲得！ タイトルのハンガーから着替えよう。'],
    en:['Andean outfit','Finish all 13 countries and territories, even in the trial','🎁 Andean outfit unlocked! Use the hanger on the title screen.'],
    ko:['안데스 전통 의상','체험판에서도 13개 국가·지역 클리어 시 획득','🎁 안데스 의상 획득! 타이틀 화면의 옷걸이를 눌러 보세요.'],
    es:['Traje andino','Completa los 13 países y territorios, incluso en la demo','🎁 ¡Traje andino desbloqueado! Usa la percha de la pantalla de inicio.'],
    'zh-TW':['安地斯傳統服飾','體驗版也能通關全部13個國家及地區獲得','🎁 獲得安地斯傳統服飾！點選標題畫面的衣架換裝。'],
    'zh-CN':['安第斯传统服饰','体验版也能通关全部13个国家及地区获得','🎁 获得安第斯传统服饰！点击标题画面的衣架换装。']
  };
  const andesText=andesLabels[qLang]||andesLabels.en;
  looks.push({key:'andes',name:andesText[0],min:Infinity});
  const tangoNames={ja:'タンゴドレス',en:'Tango dress',ko:'탱고 드레스',es:'Vestido de tango','zh-TW':'探戈舞裙','zh-CN':'探戈舞裙'};
  looks.push({key:'tango',name:tangoNames[qLang]||tangoNames.en,min:Infinity});
  const carnivalText=({
    ja:['リオのカーニバル','購入版で全13問クリア（ミスOK）'],
    en:['Rio Carnival','Full version: finish all 13, mistakes allowed'],
    'zh-TW':['里約嘉年華','購買版完成全部13題（可答錯）'],
    'zh-CN':['里约狂欢节','购买版完成全部13题（可答错）'],
    ko:['리우 카니발','구매판에서 13문제 완료 (오답 허용)'],
    es:['Carnaval de Río','Versión completa: termina las 13, se permiten errores'],
    pt:['Carnaval do Rio','Versão completa: conclua as 13, erros permitidos'],
    fr:['Carnaval de Rio','Version complète : terminez les 13, erreurs permises'],
    de:['Karneval in Rio','Vollversion: alle 13 abschließen, Fehler erlaubt'],
    it:['Carnevale di Rio','Versione completa: completa tutte e 13, errori ammessi'],
    id:['Karnaval Rio','Versi penuh: selesaikan 13 soal, boleh salah'],
    vi:['Lễ hội Rio','Bản đầy đủ: hoàn thành 13 câu, được phép sai']
  })[qLang.split('-')[0]==='pt'?'pt':qLang]||['Rio Carnival','Full version: finish all 13, mistakes allowed'];
  looks.push({key:'carnival',name:carnivalText[0],min:Infinity});
  function unlockCarnival(){
    if(!paid||earned.has('carnival'))return '';
    earned.add('carnival');
    saveLook('carnival_clear',1);
    return carnivalText[0];
  }
  const prizes={
    ja:['インカの太陽姫','モルフォ蝶のドレス','購入版・逆引き','全13か国・地域をノーミス'],
    en:['Inca Sun Princess','Blue Morpho Dress','Full version · Reverse','All 13 without mistakes'],
    ko:['잉카의 태양 공주','모르포나비 드레스','구매판 · 역방향','13개 전 지역 무오답'],
    'zh-TW':['印加太陽公主','藍閃蝶禮服','購買版・反查','全部13個國家和地區零失誤'],
    'zh-CN':['印加太阳公主','蓝闪蝶礼服','购买版・反查','全部13个国家和地区零失误'],
    es:['Princesa inca del Sol','Vestido de mariposa morfo','Versión completa · Inverso','Los 13 sin errores'],
    pt:['Princesa do Sol inca','Vestido de borboleta-morfo','Versão completa · Inverso','Todos os 13 sem erros'],
    fr:['Princesse du Soleil inca','Robe morpho bleu','Version complète · Inversé','Les 13 sans erreur'],
    de:['Inka-Sonnenprinzessin','Morphofalter-Kleid','Vollversion · Umkehrquiz','Alle 13 fehlerfrei'],
    it:['Principessa del Sole inca','Abito farfalla morfo','Completa · Inverso','Tutti e 13 senza errori'],
    id:['Putri Matahari Inka','Gaun kupu-kupu morfo','Versi penuh · Terbalik','Semua 13 tanpa salah'],
    vi:['Công chúa Mặt Trời Inca','Váy bướm Morpho','Bản đầy đủ · Đảo ngược','Đúng cả 13, không sai']
  };
  const prize=prizes[qLang]||prizes.en;
  const midGoal=({ja:'全13か国・地域クリア（ミスOK）',en:'Clear all 13 (mistakes allowed)',ko:'13개 전 지역 클리어 (오답 허용)','zh-TW':'完成全部13題（可答錯）','zh-CN':'完成全部13题（可答错）',es:'Completa los 13 (se permiten errores)',pt:'Complete os 13 (erros permitidos)',fr:'Terminez les 13 (erreurs permises)',de:'Alle 13 lösen (Fehler erlaubt)',it:'Completa tutti e 13 (errori ammessi)',id:'Selesaikan semua 13 (boleh salah)',vi:'Hoàn thành cả 13 (được phép sai)'})[qLang]||'Clear all 13 (mistakes allowed)';
  const earned=new Set();
  looks.push({key:'inca',name:prize[0],level:3,min:Infinity},{key:'morpho',name:prize[1],level:4,min:Infinity});
  function earnDress(mode){
    const key=mode==='reverseMid'?'inca':mode==='reverse'?'morpho':null;
    if(!paid||!key||earned.has(key))return '';
    earned.add(key);saveLook(key+'_clear',1);
    return looks.find(item=>item.key===key).name;
  }
  let andesCleared=false;
  function unlockAndes(){
    if(andesCleared)return false;
    andesCleared=true;
    saveLook('andes_clear',1);
    return true;
  }
  const sailorFrames={idle:0,jump:1,cry:2,wink:3,think:4,shock:5,sleep:6,point:7,blush:8,kiss:8,held:5};
  let wins=0,paid=false,cleared=false,aoDaiCleared=false,look=looks[0],giftTimer;
  function read(k){try{return localStorage.getItem('papu_'+k)}catch{return null}}
  function saveLook(k,v){try{localStorage.setItem('papu_'+k,String(v))}catch{}}
  function available(item){if(item.level||item.key==='carnival')return paid&&earned.has(item.key);if(item.key==='tango')return paid;if(item.key==='andes')return andesCleared;if(item.key==='aoDaiBlack')return aoDaiCleared;if(item.key==='qipao')return paid;return item.key==='sailor'?paid&&cleared:wins>=item.min}
  function selectLook(key){
    const item=looks.find(entry=>entry.key===key);
    if(!item||!available(item))return false;
    look=item;
    saveLook('look',look.key);
    return true;
  }
  function setupCloset(isPaid,prior,priorFullClear=false){
    paid=isPaid;
    for(const key of ['inca','morpho','carnival'])if(read(key+'_clear')==='1')earned.add(key);
    if(paid)try{
      const best=JSON.parse(localStorage.getItem('papu_wq_best_v1')||'{}');
      for(const mode of ['reverseMid','reverse'])if(Number.isFinite(best[mode])&&best[mode]>=0)earnDress(mode);
    }catch{}
    const stored=read('wins');
    wins=stored===null?prior:Number(stored)||0;
    if(stored===null)saveLook('wins',wins);
    cleared=read('sailor_clear')==='1';
    andesCleared=read('andes_clear')==='1';
    if(priorFullClear)unlockAndes();
    aoDaiCleared=read('ao_dai_black_clear')==='1';
    if(aoDaiCleared)saveLook('ao_dai_black_clear',1);
    const saved=read('look');
    look=looks.find(item=>item.key===saved&&available(item))||looks[0];
  }
  function gift(item){
    if(!item)return;
    clearTimeout(giftTimer);
    notice.textContent='🎁 '+item.name+' earned!';
    giftTimer=setTimeout(()=>notice.textContent='',3200);
  }
  function earn(){
    wins++;saveLook('wins',wins);
    gift(looks.find(item=>item.min===wins));
  }
  function unlockAoDai(){return false}
  const isAoDai=()=>look.key==='aoDaiBlack';
  function unlockSailor(){
    if(!paid||cleared)return;
    cleared=true;saveLook('sailor_clear',1);
    gift(looks.find(item=>item.key==='sailor'));
  }
  function atlasPosition(i,columns=4){
    return (i%columns)*100/(columns-1)+'% '+Math.floor(i/columns)*50+'%';
  }
  let replay=null;
  const secrets=window.createSecretTrips(stage,actor,closet,e=>{replay=e;closet.close()});
  document.getElementById('deepDress').onclick=()=>{
    cancel();
    document.getElementById('deepWinCount').textContent='Total '+wins+' correct';
    list.replaceChildren();
    for(const item of looks){
      const btn=document.createElement('button'),pic=document.createElement('span');
      const name=document.createElement('strong'),hint=document.createElement('small');
      const special=item.key==='sailor',selected=look===item;
      btn.type='button';btn.disabled=!available(item);btn.dataset.look=item.key;
      btn.setAttribute('aria-pressed',String(selected));
      pic.setAttribute('aria-hidden','true');
      if(item.cell!=null)pic.style.backgroundPosition=atlasPosition(item.cell);
      name.textContent=special&&btn.disabled?secretName:item.name;
      hint.textContent=selected?'✓ Wearing':!btn.disabled?'Wear':special?sailorHint:(item.min-wins)+' more to go';
      if(item.key==='qipao'||item.key==='tango')hint.textContent=qText[selected?3:paid?2:1];
      if(item.key==='aoDaiBlack')hint.textContent=aoText[selected?3:aoDaiCleared?2:1];
      if(item.key==='carnival')hint.textContent=btn.disabled?carnivalText[1]:qText[selected?3:2];
      if(item.key==='andes')hint.textContent=andesCleared?qText[selected?3:2]:andesText[1];
      if(item.level){
        if(btn.disabled){
          name.textContent=secretName+' '+(item.level-2);
          pic.textContent='?';
          hint.textContent=prize[2]+' Lv.'+item.level+'\n'+(item.level===3?midGoal:prize[3]);
        }else hint.textContent=qText[selected?3:2];
      }
      btn.append(pic,name,hint);
      if(special&&btn.disabled){btn.disabled=false;btn.dataset.locked='1'}
      btn.onclick=()=>{
        if(!available(item)){
          if(special){
            btn.classList.remove('peek');void btn.offsetWidth;btn.classList.add('peek');
            hint.textContent=sailorHint;
            try{gtag('event','trial_secret_peek',{feature:'sailor'})}catch(e){}
          }
          return;
        }
        selectLook(item.key);
        if(actor.hidden){actor.hidden=false;saveLook('actor_visible',true)}
        closet.close();
      };
      list.append(btn);
    }
    secrets.tab(false);closet.showModal();list.scrollTop=0;
  };
  closet.onclose=()=>{
    const e=replay;replay=null;
    if(!e||presenting||!title.hidden){sync();return}
    cancel();
    actor.classList.add('traveling');
    secrets.play(e,sync);
  };
  function later(ms,fn){
    const id=setTimeout(()=>{timers.delete(id);if(active())fn()},ms);
    timers.add(id);
  }
  // Hair tips trail the roots. Each band leaves the face, hand and dress fixed.
  // Source, width relative to the actor, [side, inner edge, top, bottom].
  const hairArt={
    idle:['actor.webp',1.32,[-1,.36,.47,.73],[1,.64,.34,.73]],
    lookback:['actor-lookback.webp',600/656*1.25,[-1,.40,.30,.76]],
    sailor:['actor-sailor.webp',1,[-1,.34,.44,.61],[1,.67,.31,.61]],
    lotus:['actor-lotus.webp',1,[1,.60,.35,.72]]
  };
  const hairCanvas=document.createElement('canvas');
  hairCanvas.className='idle-hair';
  hairCanvas.setAttribute('aria-hidden','true');
  const hairCtx=hairCanvas.getContext('2d');
  const hairImages=new Map();
  let hairTimer;
  function stopHair(){
    clearTimeout(hairTimer);
    hairCanvas.remove();
    sprite.classList.remove('hair-ready');
  }
  function startHair(){return;
    stopHair();
    if(actor.dataset.outfit==='qipao'||actor.dataset.outfit==='aoDaiBlack')return;
    const key=actor.dataset.outfit==='sailor'?'sailor':actor.dataset.pose;
    if(!hairCtx||!hairArt[key]||reduced.matches)return;
    const [file,ratio,...bands]=hairArt[key];
    let img=hairImages.get(file);
    if(!img){
      img=new Image();
      img.src='./'+file;
      hairImages.set(file,img);
    }
    const w=320,h=400;
    const base=document.createElement('canvas');
    base.width=hairCanvas.width=w;
    base.height=hairCanvas.height=h;
    const ctx=base.getContext('2d');
    if(!ctx)return;
    function draw(){
      if(!active()||!actor.hasAttribute('data-breathing')||reduced.matches){stopHair();return}
      if(!img.complete){hairTimer=setTimeout(draw,80);return}
      if(!img.naturalWidth)return;
      if(!hairCanvas.parentNode){
        const cols=key==='sailor'?3:1;
        const height=w*ratio*img.naturalHeight/img.naturalWidth;
        ctx.drawImage(img,0,0,img.naturalWidth/cols,img.naturalHeight/cols,(1-ratio)*w/2,h-height,w*ratio,height);
        sprite.append(hairCanvas);
        sprite.classList.add('hair-ready');
      }
      hairCtx.clearRect(0,0,w,h);
      hairCtx.drawImage(base,0,0);
      const t=performance.now()/1000;
      for(const [side,edge,top,bottom] of bands){
        const x=Math.round(edge*w),left=side<0?0:x,width=side<0?x:w-x;
        const first=Math.round(top*h),last=Math.round(bottom*h);
        hairCtx.clearRect(left,first,width,last-first);
        for(let y=first;y<last;y++){
          const u=(y-first)/(last-first);
          const wind=Math.sin(t*2.3-u*2+side*.35)+.35*Math.sin(t*4.4-u*3);
          const d=side*wind*Math.sin(Math.PI*u)*u*19;
          hairCtx.drawImage(base,left,y,width,1,side<0?-d:left,y,width+d,1);
        }
      }
      hairTimer=setTimeout(draw,65);
    }
    draw();
  }
  function cancel(){
    stopHair();
    delete actor.dataset.breathing;
    secrets.stop();
    stopDance();
    stage.querySelector(".deepWhale")?.remove();
    delete actor.dataset.scene;
    label.textContent="";actor.classList.remove("traveling","leaving");
    timers.forEach(clearTimeout); timers.clear();
    motion?.cancel(); trip?.cancel(); trip=null;
    actor.querySelectorAll('i').forEach(el=>el.remove());
    sprite.style.transform='';
    actor.style.translate='';
    if(gesture){
      clearTimeout(gesture.timer);
      if(actor.hasPointerCapture(gesture.id))actor.releasePointerCapture(gesture.id);
      gesture=null;
    }
  }
  function frame(index){
    sprite.style.backgroundPosition=atlasPosition(index);
  }
  // First nine frames mirror the sailor sheet. The second sheet starts at 9.
  const qFrames={...sailorFrames,walk:9,blink:12,nap:13,held:14,fanReady:15,fanOpen:16,fanDance:17,
    yawn:6,kick:15,seated:13,breather:4};
  let qExtra,aoExtra;
  function qFrame(i){
    if(!qExtra){qExtra=new Image();qExtra.src='./actor-qipao-extra.webp';}
    actor.dataset.outfit='qipao';
    actor.toggleAttribute('data-q-extra',i>=9);
    sprite.style.backgroundPosition=atlasPosition(i%9,3);
  }
  // Approved black-and-red Ao dai: nine unique illustrations, with a
  // separate landscape atlas for the two resting poses.
  const aoFrames={idle:0,jump:1,cry:2,wink:3,point:3,blush:3,kiss:3,
    think:0,shock:5,held:5,twirl:7,walk:8,seated:2,breather:0,
    yawn:6,sleep:6,nap:6,kick:4,blink:0};
  function aoFrame(name){
    actor.dataset.outfit='aoDaiBlack';
    actor.removeAttribute('data-q-extra');
    const wide=['nap','sleep','yawn','kick'].includes(name);
    actor.toggleAttribute('data-ao-rest',wide);
    if(wide){
      if(!aoExtra){aoExtra=new Image();aoExtra.src='./actor-ao-dai-black-extra.webp';}
      sprite.style.backgroundPosition=name==='kick'?'100% 0%':'0% 0%';
    }else{
      sprite.style.backgroundPosition=atlasPosition(aoFrames[name]??0,3);
    }
  }
  const sailorExtra={walk:0,smileWave:3,whaleNap:4,held:5,whaleReady:6,whaleLift:7,whaleHug:8};
  let sailorArt;
  // Papu's five-column atlas. The last row also includes the original poses.
  const papuFrames={wave:0,yawn:1,shock:2,point:3,blush:4,kiss:5,cry:6,trophy:7,
    walk:8,smile:11,bow:12,lookback:13,photo:14,thumb:15,leap:16,idle:17,wink:18,jump:19};
  function papuFrame(i){
    sprite.style.setProperty('--papu-position',((i%5)*25)+'% '+(Math.floor(i/5)*100/3)+'%');
  }
  function walkFrame(step){
    if(actor.dataset.pose==='walk'){papuFrame([8,9,10,9][step%4]);return}

    if(actor.dataset.outfit==='sailor'){
      sprite.style.backgroundPosition=atlasPosition([0,1,2,1][step%4],3);
      return;
    }
    if(actor.dataset.outfit==='aoDaiBlack')aoFrame('walk');
    else if(actor.dataset.outfit==='qipao')qFrame([9,10,11,10][step%4]);
    else frame(9+step%2);
  }
  function pose(name,hat=southeast,result=false){
    sprite.style.removeProperty('--papu-stop');delete actor.dataset.papuStop;
    stopHair();
    delete actor.dataset.breathing;
    delete actor.dataset.papuFrame;
    actor.dataset.look=look.key;
    if(presenting){hat=false;result=false}
    delete actor.dataset.scene;
    delete actor.dataset.idle;
    delete actor.dataset.outfit;
    delete actor.dataset.travelFrame;
    delete actor.dataset.result;
    actor.removeAttribute('data-q-extra');
    actor.removeAttribute('data-ao-rest');
    delete actor.dataset.sailorExtra;
    if((look.key==='andes'||look.key==='tango'||look.key==='carnival'||look.level)&&name!=='visit'&&!Object.hasOwn(papuFrames,name)){
      actor.dataset.pose=name;
      actor.dataset.papuFrame='';
      actor.classList.remove('hat');
      papuFrame(({held:16,think:14,nap:11,sleep:11,kick:14,seated:14,breather:11,guide:3})[name]??17);
      return;
    }
    if(Object.hasOwn(papuFrames,name)){
      actor.dataset.pose=name;
      actor.dataset.papuFrame='';
      actor.classList.remove('hat');
      if(result)actor.dataset.result=name==='cry'?'miss':'win';
      papuFrame(papuFrames[name]);
      return;
    }
    if(!presenting&&look.key==='sailor'){
      if(!sailorArt){sailorArt=new Image();sailorArt.src='./actor-sailor-extra.webp';}
      const key=({seated:'whaleNap',breather:'whaleReady'})[name]||name;
      if(Object.hasOwn(sailorExtra,key)){
        actor.dataset.pose=key;
        actor.dataset.outfit='sailor';
        actor.dataset.sailorExtra='';
        actor.classList.remove('hat');
        sprite.style.backgroundPosition=atlasPosition(sailorExtra[key],3);
        return;
      }
    }
    if(!presenting&&isAoDai()&&Object.hasOwn(aoFrames,name)){
      actor.dataset.pose=({yawn:'nap',sleep:'nap',seated:'cry',breather:'idle'})[name]||name;
      actor.classList.remove('hat');
      if(result)actor.dataset.result=name==='cry'?'miss':'win';
      aoFrame(name);
      return;
    }
    if(!presenting&&look.key==='qipao'&&Object.hasOwn(qFrames,name)){
      actor.dataset.pose=({yawn:'sleep',kick:'fanReady',seated:'nap',breather:'think'})[name]||name;
      actor.classList.remove('hat');
      if(result)actor.dataset.result=name==='cry'?'miss':'win';
      qFrame(qFrames[name]);
      return;
    }
    // Answer art is separate from the idle trip, even for the same costume.
    if(result && (look.cell!=null || look.key==='lotus' || (look.key==='auto' && southeast))){
      actor.classList.remove('hat');
      actor.dataset.pose=name;
      actor.dataset.result=name==='cry'?'miss':'win';
      if(look.cell!=null){
        actor.dataset.outfit='travel';
        frame(look.cell);
      }else{
        actor.dataset.outfit='lotus';
        sprite.style.backgroundPosition=name==='cry'?'100% 0':'0 0';
      }
      return;
    }
    const personal=!presenting&&!actor.classList.contains('traveling')&&name!=='walk'&&name!=='visit'&&name!=='lotus';
    if(personal&&look.key==='sailor'&&name in sailorFrames){
      actor.dataset.pose=name;
      actor.dataset.outfit='sailor';
      if(result && name!=='cry')actor.dataset.result='win';
      actor.classList.remove('hat');
      sprite.style.backgroundPosition=atlasPosition(sailorFrames[name],3);
      return;
    }
    if(personal&&name==='idle'&&look.cell!=null){
      actor.dataset.pose='visit';
      actor.classList.remove('hat');
      frame(look.cell);
      return;
    }
    actor.classList.toggle('hat',hat);
    actor.dataset.pose=name;
    const i=frames.indexOf(name);
    if(i<0)sprite.style.backgroundPosition='';
    else frame(i);
  }
  function animate(steps,ms,repeat=1){
    if(reduced.matches)return;
    motion=figure.animate(steps.map(transform=>({transform})),{duration:ms,iterations:repeat,easing:'ease-in-out'});
  }
  function burst(symbol,count){
    if(reduced.matches)return;
    for(let i=0;i<count;i++){
      const el=document.createElement('i');
      el.textContent=symbol;
      if(symbol==='♥')el.style.color='#ff5190';
      actor.append(el);
      const dx=(i%2?1:-1)*actor.offsetWidth*(.32+.16*i/count);
      const a=el.animate([{opacity:0,transform:'translateX('+dx+'px)'},{opacity:1,offset:.25},{opacity:0,transform:'translate('+dx+'px,-45px)'}],{duration:900,delay:i*75});
      a.onfinish=()=>el.remove();
    }
  }
  // Costumes in actor-travel.webp, grouped by destination. Vietnam uses the lotus artwork.
  const stops=[["CO"],["VE"],["GY"],["SR"],["GF"],["EC"],["PE"],["BR"],["BO"],["PY"],["CL"],["AR"],["UY"]];
  const outfits=new Map(stops.flatMap((codes,index)=>codes.map(code=>[code,index])));
  const label=document.createElement('b');
  label.className='destination';actor.append(label);
  let presenting=false,canTravel=false,reverseMap=false,bag=[],previous='',firstTrip=true;
  function nextStop(){
    if(!bag.length){
      bag=Array.from(outfits.keys());
      for(let i=bag.length-1;i>0;i--){
        const j=Math.floor(Math.random()*(i+1));
        [bag[i],bag[j]]=[bag[j],bag[i]];
      }
    }
    // Show all new scenes over the first two trips, with other stops mixed in.
    const featured=firstTrip && ![27,23,20].includes(bag.length);
    let i=bag.findIndex(c=>(!firstTrip || Boolean(scenes[c])===featured)&&outfits.get(c)!==outfits.get(previous));
    if(i<0)i=bag.findIndex(c=>Boolean(scenes[c])===featured);
    if(i<0)i=bag.findIndex(c=>outfits.get(c)!==outfits.get(previous));
    if(bag.length===19)firstTrip=false;
    previous=bag.splice(i<0?0:i,1)[0];
    return previous;
  }
  // Keep walking, pose changes and destination effects on one clock.
  const tripSpeed=0.8;
  actor.style.setProperty('--trip-speed',tripSpeed);
  const tripLater=(ms,fn)=>later(ms/tripSpeed,fn);
  const tripAnimate=(steps,ms,repeat)=>animate(steps,ms/tripSpeed,repeat);

  // The boat, diver and tea picker repeat a two-frame action.
  // Other stops include a third, smiling frame. Never use the quiz miss sheet.
  function travelFrames(index){
    const sequence=index===12?['smile','rest','smile','rest']:
      [7,8,11].includes(index)?['action','rest','action','rest']:
      ['action','smile','action','rest'];
    sequence.forEach((key,i)=>tripLater(490+i*550,()=>{
      if(actor.classList.contains('traveling'))actor.dataset.travelFrame=key;
    }));
  }
  const scenes={
    '156':{name:'taichi',frames:[],duration:6100},
    '356':{name:'yoga',frames:[],duration:4900},
    '764':{name:'elephant',frames:['rest','action','action','smile','smile','action','rest']},
    '704':{name:'lotusBoat',frames:['rest','action','action','rest','action','rest','action']},
    '462':{name:'reef',frames:['action','rest','action','rest','action','rest','action']},
    '144':{name:'tea',frames:['action','rest','action','action','action','action','smile']},
    '496':{name:'steppe',frames:['action','rest','action','smile','rest','action','smile']},
    '410':{name:'fan',frames:['action','action','smile','action','action','rest','smile']},
    '398':{name:'launch',frames:['rest','action','rest','smile','smile','action','smile']}
  };
  function playScene(scene){
    actor.dataset.scene=scene.name;
    scene.frames.forEach((key,i)=>tripLater(400+i*450,()=>actor.dataset.travelFrame=key));
    if(scene.name==='taichi'){
      // Full-body cloud hands. Pause on the extended palms, then settle.
      frame(0);
      const poses=[[400,1],[800,2],[1160,5],[1460,3],[1720,4],
        [2400,3],[2680,5],[3030,6],[3400,7],[3740,8],
        [4420,9],[4750,6],[5060,10],[5480,11]];
      poses.forEach(([ms,index])=>tripLater(ms,()=>frame(index)));
    }else if(scene.name==='yoga'){
      tripLater(4100,()=>{delete actor.dataset.scene;actor.dataset.travelFrame='smile'});
    }else if(scene.name==='elephant'){
      tripLater(1430,()=>tripAnimate(['none','rotate(13deg) translateX(8%)','rotate(-4deg)','none'],800));
    }else if(scene.name==='lotusBoat'){
      frame(11);
      tripAnimate(['none','rotate(3deg)','rotate(-3deg)','none'],1900,2);
    }else if(scene.name==='reef'){
      tripAnimate(['none','translate(-10%,-13%) rotate(8deg)','translate(5%,2%)','none'],1800,2);
    }else if(scene.name==='tea'){
      tripLater(1900,()=>tripAnimate(['none','rotate(5deg)','rotate(5deg)','none'],1080));
    }else if(scene.name==='steppe'){
      tripAnimate(['translateX(26%)','translateX(-23%)','translateX(-23%)','translateX(26%)','none'],3700);
    }else if(scene.name==='fan'){
      tripAnimate(['none','rotate(-10deg)','rotate(8deg)','rotate(-9deg)','none','scaleY(.88)','none'],3550);
    }else{
      tripLater(1700,()=>tripAnimate(['none','rotate(-8deg)','none'],850,2));
    }
  }
  function visit(code){
    pose('visit',false);actor.dataset.papuStop=code;
    label.textContent=COUNTRY_DATA[code].name;
    sprite.style.setProperty('--papu-stop','url(./local/'+code+(reduced.matches?'.webp':'.gif')+')');
  }
  function journey(){
    if(!canTravel||reduced.matches||document.getElementById('worldSvg').classList.contains('zoomed')){
      rest();return;
    }
    actor.classList.add('traveling');
    pose('walk',true);
    const base=actor.getBoundingClientRect(),bounds=stage.getBoundingClientRect();
    let x=0,y=0;
    const surprise=secrets.pick();
    // One break between two countries, never on the way home.
    const breakAt=1+Math.floor(Math.random()*3);
    function walk(dx,dy,duration,done){
      label.textContent='';
      pose('walk',true);
      sprite.style.transform=dx<x?'scaleX(-1)':'';
      for(let t=210;t<duration;t+=210)tripLater(t,()=>walkFrame(Math.round(t/210)));
      trip=actor.animate([{translate:x+'px '+y+'px'},{translate:dx+'px '+dy+'px'}],{duration:duration/tripSpeed,fill:'forwards'});
      trip.onfinish=()=>{
        if(!active()||!actor.classList.contains('traveling'))return;
        x=dx;y=dy;
        actor.style.translate=x+'px '+y+'px';trip.cancel();trip=null;
        sprite.style.transform='';
        done();
      };
    }
    function leg(remaining){
      const special=remaining===4&&surprise;
      const code=special?special.code:remaining?nextStop():null;
      let dx=0,dy=0,local=false;
      if(code){
        const country=COUNTRY_DATA[code];
        const matrix=document.getElementById('mapZoomLayer').getScreenCTM();
        if(!matrix){rest();return}
        const point=new DOMPoint(...country.centroid).matrixTransform(matrix);
        dx=Math.max(bounds.left+9,Math.min(bounds.right-base.width-10,point.x-base.width/2))-base.left;
        if(['398','764','462'].includes(code))dx=Math.max(dx,bounds.left+base.width*.48-base.left);
        const tools=stage.querySelector('.map-tools').getBoundingClientRect();
        const top=base.right+dx+base.width*.35>tools.left?tools.bottom:bounds.top;
        dy=Math.min(bounds.bottom-26,Math.max(top+base.height*1.15,point.y))-base.bottom;
        local=country.region==='Southeast South America';
      }
      const duration=Math.min(2700,Math.max(850,Math.hypot(dx-x,dy-y)*10));
      if(remaining===breakAt){
        walk((x+dx)/2,(y+dy)/2,duration/2,()=>{
          pose(Math.random()<.5?'seated':'breather',false);
          later(20000,()=>walk(dx,dy,duration/2,arrive));
        });
      }else{
        walk(dx,dy,duration,arrive);
      }
      function arrive(){
        if(!code){
          delayJourney();
          rest();
          return;
        }
        if(special){
          secrets.play(special,()=>leg(remaining-1),tripSpeed);
          return;
        }
        if(local){
          pose('lotus',true);label.textContent=COUNTRY_DATA[code].name;
          tripLater(540,()=>actor.dataset.travelFrame='smile');
          tripLater(1230,()=>actor.dataset.travelFrame='rest');
          tripLater(1550,()=>visit(code));
        }else visit(code);
        const stay=scenes[code]?(scenes[code].duration||3900):2800;
        tripLater(stay+(local?1550:0),()=>leg(remaining-1));
      }
    }
    leg(6);
  }
  function wake(e){
    if(active()&&canTravel)delayJourney();
    if(actor.classList.contains('inSecret')){rest();return}
    if(!active()||gesture||actor.contains(e.target))return;
    if(actor.classList.contains('leaving'))return;
    if(actor.classList.contains('traveling')||actor.dataset.idle||['sleep','kick','nap','yawn'].includes(actor.dataset.pose))rest();
  }
  for(const event of ['pointerdown','keydown','wheel'])document.addEventListener(event,wake,{capture:true,passive:true});
  const swimDuration=18000;
  function swim(aoDai){
    const map=document.getElementById('worldSvg');
    if(reduced.matches)return;
    if(map.classList.contains("zoomed")){pose("kick",false);return}
    const matrix=map.getScreenCTM();
    if(!matrix)return;
    // Indian Ocean, between the Maldives and Sumatra.
    const sea=new DOMPoint(590,976).matrixTransform(matrix);
    const base=stage.getBoundingClientRect(), arms=actor.getBoundingClientRect();
    const whale=document.createElement('div');
    whale.className='deepWhale';
    whale.setAttribute('aria-hidden','true');
    for(let i=0;i<3;i++)whale.append(document.createElement('i'));
    const surface=document.createElement('span'),surf=document.createElement('span');
    surface.className='whaleSurface';
    surf.className='whaleSurf';
    const spray=document.createElement('span');
    spray.className='whaleSpout';
    whale.append(surface,surf,spray);
    stage.append(whale);
    const w=whale.offsetWidth;
    whale.style.left=(sea.x-base.left-w/2)+'px';
    whale.style.top=(sea.y-base.top-whale.offsetHeight/2)+'px';
    const dx=arms.left+arms.width*.45-sea.x,dy=arms.top+arms.height*.54-sea.y;
    const home='translate('+dx+'px,'+dy+'px)';
    const arc='translate('+dx*.5+'px,'+(dy*.5-w*.68)+'px)';
    // Swim south of Indonesia, then up the Philippine Sea to Okinawa.
    const stop=(x,y,offset,scale)=>{
      const pt=new DOMPoint(x,y).matrixTransform(matrix);
      const tx=pt.x-sea.x,ty=Math.min(pt.y,base.bottom-w*.32)-sea.y;
      return {transform:'translate('+tx+'px,'+ty+'px) scale('+scale+','+Math.abs(scale)+')',offset};
    };
    whale.style.setProperty('--swim',swimDuration+'ms');
    // Raise the toy between her hands, then follow a parabolic path into the sea.
    const release=[
      {transform:home+' scale(.73)',offset:0},
      {transform:'translate('+dx+'px,'+(dy+arms.height*.035)+'px) scale(.73)',offset:.014}
    ];
    for(let n=0;n<=20;n++){
      const t=n/20,x=(dx+arms.width*.30)*(1-t);
      const y=(dy-arms.height*.26)*(1-t)-4*t*(1-t)*arms.height*.42;
      release.push({transform:'translate('+x+'px,'+y+'px) rotate('+(42*t-25)+'deg) scale('+(.76+.24*t)+')',offset:.032+t*.048});
    }
    whale.animate([
      ...release,
      stop(590,976,.08,1),stop(590,976,.20,1),
      stop(810,1100,.23,.57),stop(1110,1100,.26,.57),
      stop(1200,966,.285,.57),stop(1215,765,.31,.62),
      stop(1180,615,.35,-.78),stop(1140,563,.39,-.9),
      // Dive near Okinawa, surface in the Sea of Japan, then retrace the route.
      stop(1130,565,.46,-.9),stop(1135,436,.485,-.65),
      stop(1225,326,.51,-.63),stop(1225,326,.68,-.63),
      stop(1135,436,.71,-.65),stop(1140,563,.74,-.8),
      stop(1210,710,.78,-.62),stop(1200,960,.82,-.57),
      stop(1110,1100,.85,-.57),stop(790,1100,.90,-.57),stop(590,976,.94,-.85),
      {transform:arc+' scaleX(-1)',offset:.965},
      {transform:home+' scale(-.65,.65)',offset:1}
    ],{duration:swimDuration,easing:'linear',fill:'both'});
    function sendOff(name){
      pose(name,false);
      actor.dataset.idle='release';
    }
    sendOff('shock');
    animate(['none','scaleY(.93)','none'],480);
    later(410,()=>{sendOff('jump');animate(['none','translateY(-8%) rotate(7deg)','none'],540)});
    later(1010,()=>sendOff('point'));
    later(2100,()=>{
      if(aoDai)sendOff('idle');
      else pose('kick',false);
    });
    later(swimDuration,()=>{
      whale.remove();
      pose(look.key==='sailor'?'whaleHug':(look.key==='qipao'||isAoDai())?'nap':'sleep',false);
      actor.dataset.idle='hug';
      burst('♥',2);
    });
  }
  // Nine hand-keyed poses, with the shoes aligned to the idle baseline.
  const danceArt=new Image();
  
  // Single swings alternate with a second pulse on the same side.
  const swings=[0,-1,1,-1,-1,1,1,-1,1,-1,1,1,0];
  const beatMs=414, cycleMs=(swings.length-1)*beatMs;
  const danceMs=3*cycleMs;
  let danceFrame=0;
  function stopDance(){
    cancelAnimationFrame(danceFrame);
    figure.querySelector('canvas')?.remove();
  }
  function sailorDance(){
    if(!danceArt.naturalWidth||reduced.matches)return;
    pose('idle',false);
    actor.dataset.idle='dance';
    const canvas=document.createElement('canvas');
    canvas.width=360;canvas.height=380;
    canvas.setAttribute('aria-hidden','true');
    const ctx=canvas.getContext('2d');
    if(!ctx)return;
    figure.append(canvas);
    const start=performance.now();
    function draw(now){
      const elapsed=Math.max(0,now-start);
      if(elapsed>=danceMs){stopDance();pose('idle',false);return}
      ctx.setTransform(1,0,0,1,36,20);
      ctx.clearRect(-36,-20,360,380);
      drawStep(ctx,(elapsed%cycleMs)/beatMs);
      danceFrame=requestAnimationFrame(draw);
    }
    draw(start);
  }
  // Shoe midpoints in the 3 x 3 sheet. The center row is slightly taller.
  const footCenters=[233,631,1048,230,634,1044,219,619,1035];
  const baselines=[409,827,1246];
  const tops=[8,420,840];
  // Cache each cel once. Keep the face full width and taper below the chin.
  const danceCels=[];
  // Left and right ankle centers at row 316 of each rendered cel.
  const ankles=[[115,245],[118,243],[121,238],[125,233],[123,236],
    [123,234],[123,233],[117,239],[117,244]];
  function danceCel(frame){
    const cel=document.createElement('canvas');
    cel.width=360;cel.height=354;
    const ctx=cel.getContext('2d');
    const row=Math.floor(frame/3);
    const left=frame%3*418,top=tops[row]-2;
    const height=baselines[row]-top+2;
    const scale=354/height;
    // Counterbalance the shoulder lean, keeping the head and shoes anchored.
    const hipShift=18*(4-frame)/4;
    const rows=frame===4?354:316;
    for(let y=0;y<rows;y++){
      const t=Math.max(0,Math.min(1,(y-144)/58));
      const widthScale=scale*(1-.14*t*t*(3-2*t));
      const weight=Math.max(0,1-Math.abs(y-232)/90);
      const offset=hipShift*weight*weight*(3-2*weight);
      const x=180+offset+(left-footCenters[frame])*widthScale;
      if(frame===4||y<275){
        ctx.drawImage(danceArt,left,top+y/scale,418,1/scale,x,y,418*widthScale,1);
      }else{
        // Ease each shin into the neutral stance at the ankle.
        const u=(y-275)/41;
        for(let side=0;side<2;side++){
          const dx=ankles[4][side]-ankles[frame][side];
          ctx.drawImage(danceArt,left+209*side,top+y/scale,209,1/scale,
            x+209*side*widthScale+dx*u*u*(3-2*u),y,209*widthScale,1);
        }
      }
    }
    if(frame!==4){
      if(!danceCels[4])danceCels[4]=danceCel(4);
      ctx.drawImage(danceCels[4],0,316,360,38,0,316,360,38);
    }
    return cel;
  }
  function drawStep(c,beat){
    const i=Math.floor(beat),t=beat-i;
    const ease=(1-Math.cos(Math.PI*t))/2;
    const sway=swings[i]===swings[i+1]
      ?swings[i]*(1-.55*Math.sin(Math.PI*t)**2)
      :swings[i]*(1-ease)+swings[i+1]*ease;
    const frame=Math.round(4+4*sway);
    if(!danceCels[frame])danceCels[frame]=danceCel(frame);
    c.drawImage(danceCels[frame],-36,5);
  }
  let lastActivity=null, napAfter=Infinity, nextJourneyAt=Infinity;
  // Only real input, a new round, resuming play or returning home resets the wait.
  function delayJourney(){
    const seconds=30+Math.floor(Math.random()*31);
    nextJourneyAt=performance.now()+seconds*1000;
  }
  // Each cue is [time in ms, pose, optional particle, count]. All cues share
  // the same cancellation path as drag, wardrobe, title and quiz reactions.
  const routines={
    dance:{
      duration:1800,
      cues:[[0,'wave'],[390,'point','♪',2],[850,'wave'],[1260,'leap','♫',2],[1530,'wink']],
      moves:[[0,0,0,0],[.12,-6,-5,-9],[.24,-10,0,-5],[.38,-6,-5,7],[.5,0,0,5],[.62,-4,-4,-6],[.7,-5,2,0],[.8,-4,-15,6],[.9,0,1,0],[1,0,0,0]]
    },
    shy:{
      duration:1850,
      cues:[[0,'lookback'],[580,'blush'],[1130,'kiss','♥',3],[1610,'smile']],
      moves:[[0,0,0,0],[.23,-4,0,-8],[.42,0,2,5],[.6,0,0,0],[.74,-4,-5,-6],[1,0,0,0]]
    },
    encore:{
      duration:1500,
      cues:[[0,'smile'],[150,'jump','★',3],[540,'thumb'],[730,'leap','✦',3],[1160,'wink']],
      moves:[[0,0,0,0],[.1,0,3,0],[.22,-5,-19,-9],[.36,-6,1,0],[.47,-6,3,0],[.61,-3,-26,8],[.77,0,2,0],[.88,0,-2,-3],[1,0,0,0]]
    },
    turn:{
      duration:1850,
      cues:[[0,'leap','★',3],[365,'lookback'],[735,'jump','✦',5],[1110,'thumb']],
      moves:[[0,0,0,0],[.09,0,3,0],[.19,-4,-17,-5,.24],[.29,-6,-25,0],[.4,-5,-18,5,.24],[.54,0,2,0],[.64,0,-4,-4],[.78,0,0,0],[1,0,0,0]]
    },
    retry:{
      duration:2000,
      cues:[[0,'shock'],[360,'cry'],[1110,'thumb'],[1640,'smile']],
      moves:[[0,0,0,0],[.08,0,-8,0],[.18,0,0,0],[.29,0,3,-6],[.42,0,3,4],[.54,0,4,0],[.64,0,-6,-4],[.75,0,0,0],[1,0,0,0]]
    }
  };
  function perform(name,finish,result){
    const {duration,cues,moves}=routines[name];
    for(const [ms,frame,symbol,count] of cues){
      const play=()=>{
        pose(frame,false);
        if(result)actor.dataset.result=result;
        if(symbol)burst(symbol,count);
      };
      if(ms)later(ms,play);else play();
    }
    motion=figure.animate(moves.map(([offset,x,y,angle,width=1])=>({
      offset,transform:'translate('+x+'%,'+y+'%) rotate('+angle+'deg) scaleX('+width+')',
      easing:'ease-in-out'
    })),{duration});
    later(duration,finish);
  }
  let nextGreeting='dance';
  function rest(){
    cancel();
    if(presenting){pose('guide',false);return}
    if(look.key==='auto')pose(homePose);
    else pose(look.key==='lotus'?'lotus':'idle',false);
    if(!active())return;
    actor.dataset.breathing="";
    startHair();
    if((look.key==='auto'||(look.key==='andes'||look.key==='tango'||look.key==='carnival'||look.level))&&!reduced.matches){
      // Reuse the actor's cancellable timers so an answer or a drag takes priority.
      function still(name){
        pose(name,false);
        actor.dataset.breathing='';
      }
      later(3700,()=>{
        pose('wave',false);
        animate(['none','rotate(-6deg)','rotate(4deg)','none'],600,2);
        later(1350,()=>still('idle'));
      });
      later(9200,()=>{
        pose('think',false);
        later(1400,()=>{pose('photo',false);later(420,()=>burst('✦',2))});
        later(2700,()=>still('idle'));
      });
      later(15500,()=>{
        const greeting=nextGreeting;
        nextGreeting=greeting==='dance'?'shy':'dance';
        perform(greeting,()=>still('lookback'));
      });
      later(21200,()=>still('idle'));
      later(24500,()=>{pose('smile',false);later(1150,()=>still('idle'))});
      later(30000,()=>later(canTravel?Math.max(200,nextJourneyAt-performance.now()):200,chooseActivity));
      return;
    }
    if(look.key==='sailor'&&!reduced.matches){
      const wave=()=>{
        if(actor.dataset.pose!=='idle'||actor.dataset.idle)return;
        pose('smileWave',false);
        later(360,()=>{
          if(actor.dataset.pose!=='smileWave')return;
          pose('idle',false);
          actor.dataset.breathing='';
          startHair();
          later(4300+Math.random()*2400,wave);
        });
      };
      later(3000,wave);
    }
    if(look.key==='qipao'&&!reduced.matches){
      const blink=()=>{
        if(actor.dataset.pose!=='idle'||actor.dataset.outfit!=='qipao')return;
        qFrame(qFrames.blink);
        later(145,()=>{
          if(actor.dataset.pose!=='idle'||actor.dataset.outfit!=='qipao')return;
          qFrame(0);
          later(3300+Math.random()*2400,blink);
        });
      };
      later(3000,blink);
    }
    const quietMs=20000+Math.random()*8000;
    const untilTrip=nextJourneyAt-performance.now();
    later(canTravel&&untilTrip>0?Math.max(quietMs,untilTrip):quietMs,chooseActivity);
  }

  function campfire(){pose('campfire',false);later(7400,rest)}
  function chooseActivity(){
    const fullMap=!reduced.matches&&!document.getElementById('worldSvg').classList.contains('zoomed');
    // Separate 5% ranges keep rare actions rare even after a trip.
    const chance=Math.random();
    const canSwim=fullMap&&canTravel&&(!reverseMap||look.key==='auto');
    if(chance<.05&&canSwim&&lastActivity!==campfire){
      lastActivity=campfire;
      campfire();
      return;
    }
    if(chance>=.05&&chance<.10&&performance.now()>=napAfter&&lastActivity!==nap){
      lastActivity=nap;
      nap();
      return;
    }

    const options=[[thinkBreak,10],[kickBreak,10]];
    if(look.key==='qipao'&&!reduced.matches)options.push([fanDance,22]);
    if(look.key==='sailor'&&!reduced.matches)options.push([danceBreak,20],[whalePlay,18]);
    if(fullMap&&canTravel&&performance.now()>=nextJourneyAt)options.unshift([journey,55]);
    const pool=options.filter(([activity])=>activity!==lastActivity);
    let roll=Math.random()*pool.reduce((sum,[,weight])=>sum+weight,0);
    for(const [activity,weight] of pool){
      roll-=weight;
      if(roll<0){
        lastActivity=activity;
        activity();
        return;
      }
    }
  }

  function whaleTrip(){
    pose(look.key==='sailor'?'whaleHug':(look.key==='qipao'||isAoDai())?'nap':'sleep',false);
    actor.dataset.idle='hug';
    burst('♥',3);
    later(2200,()=>swim(look.key==='auto'));
    later(2200+swimDuration+1300,rest);
  }

  function whalePlay(){
    cancel();
    pose('whaleReady',false);
    later(420,()=>{
      pose('whaleLift',false);
      animate(['none','translateY(-10%)','none'],470);
    });
    later(1090,()=>{
      pose('whaleHug',false);
      animate(['none','rotate(-6deg)','rotate(4deg)','none'],1020);
      burst('♥',3);
    });
    later(2400,rest);
  }
  function fanDance(){
    cancel();
    pose('fanReady',false);
    later(420,()=>pose('fanOpen',false));
    later(980,()=>{
      pose('fanDance',false);
      animate(['none','translateY(-9%) rotate(-8deg)','rotate(6deg)','none'],950);
      burst('★',4);
    });
    later(2370,rest);
  }
  function danceBreak(){
    sailorDance();
    later(danceMs+800,rest);
  }

  function thinkBreak(){
    pose('think',false);
    actor.dataset.idle='curious';
    later(2600,rest);
  }

  function kickBreak(){
    pose('kick',false);
    later(4800,rest);
  }

  function nap(){
    pose('yawn',false);
    later(2000,()=>{
      pose(look.key==='sailor'&&Math.random()<.5?'whaleNap':'nap',false);
      const seconds=30+Math.floor(Math.random()*91);
      later(seconds*1000,chooseActivity);
    });
  }
  function react(name,hold=1500,{big=false,result=false,finish=rest}={}){
    cancel();pose(name,southeast,result);
    if(name==='trophy'){
      burst('★',7);
      animate(['none','translateY(-18%) rotate(-6deg)','translateY(0)','translateY(-11%) rotate(6deg)','none'],1100);
      later(1200,()=>burst('✦',4));
    }else if(name==='leap'){
      animate(['none','translateY(3%)','translateY(-30%) rotate(-8deg)','none'],680);
      burst('★',5);
      later(710,()=>pose('thumb',false,true));
    }else if(name==='photo'){
      animate(['none','rotate(-5deg)','none'],470);
      later(480,()=>burst('✦',3));
    }else if(name==='cry')animate(['none','translateX(-4%) rotate(-4deg)','translateX(4%) rotate(4deg)','none'],350,4);
    else if(name==='jump'||name==='shock'){
      animate(['none','translateY(3%)','translateY('+(big?-36:-21)+'%)','none'],580,big?3:1);
      if(name==='jump')burst('★',big?7:3);
    }else if(name!=='think'){
      animate(['none','rotate(-9deg)','rotate(5deg)','none'],760);
      if(name==='kiss'||name==='blush')burst('♥',3);
    }
    later(hold,finish);
  }
  function answer(correct,streak){
    if(correct)earn();
    taps=[];
    if(!active()||actor.classList.contains('leaving'))return;
    if(!reduced.matches&&!presenting){
      let show;
      if(!correct)show='retry';
      else if(streak===3)show='encore';
      else if(streak%10===5)show='turn';
      if(show){cancel();perform(show,rest,correct?'win':'miss');return}
    }
    if(!correct){react('cry',2100,{result:true});return}
    if(streak>0&&streak%10===0){react('trophy',2350,{result:true});return}
    if(streak>0&&streak%5===0){react('leap',1850,{result:true});return}
    const wins=['jump','wink','point','thumb','jump','blush','kiss','leap'];
    const n=Math.max(0,(streak||1)-1);
    react(wins[(n%5)+4*(Math.floor(n/5)%2)],1550,{result:true});
  }
  function cryAndLeave(){
    const delay=950, fade=850, wait=5000+Math.random()*5000;
    react('cry',delay+fade+wait,{result:true,finish:peek});
    actor.classList.add('leaving');
    const edge=actor.closest('.wrap').getBoundingClientRect().left;
    const box=actor.getBoundingClientRect();
    const outside=reduced.matches?'0px':(edge-box.right-box.width*.25)+'px';
    trip=actor.animate([{translate:'0px',opacity:1},{translate:outside,opacity:0}],
      {delay,duration:fade,easing:'ease-in',fill:'forwards'});

    function peek(){
      trip.cancel();
      pose('think',false);
      if(presenting)frame(frames.indexOf("blush")); // The narrowed eyes align with the hands-on-cheeks pose.
      const hold=presenting?4000:900;
      if(reduced.matches){later(presenting?hold:1000,rest);return}
      const enter=presenting?750:460, duration=enter+hold+(presenting?1050:640);
      const lean={translate:(edge-box.left-box.width*(presenting ? .54 : .61))+'px',
        rotate:presenting?'18deg':'26deg',opacity:1};
      trip=actor.animate([
        {translate:outside,rotate:'0deg',opacity:0,offset:0,easing:presenting?'ease-out':'linear'},
        {...lean,offset:enter/duration},
        {...lean,offset:(enter+hold)/duration,easing:presenting?'ease-in-out':'linear'},
        {translate:'0px',rotate:'0deg',opacity:1,offset:1}
      ],{duration,easing:presenting?'linear':'ease-in-out',fill:'forwards'});
      trip.onfinish=rest;
    }
  }
  function tap(){
    if(look.key==='morpho')window.papuFlutter?.(actor);
    const now=performance.now();
    taps=taps.filter(t=>now-t<=2000);taps.push(now);
    window.deepPlayAvatarTapSound?.(taps.length);
    if(taps.length===4){taps=[];cryAndLeave();return}
    if(['nap','whaleNap','yawn','sleep'].includes(actor.dataset.pose)&&!actor.dataset.idle){
      react('shock',1400);
      burst('!',2);
      return;
    }
    if(presenting||look.key==='auto'||(look.key==='andes'||look.key==='tango'||look.key==='carnival'||look.level)){
      if(taps.length===1){
        const pool=['bow','wave','blush','kiss','photo','wink','thumb','lookback'].filter(p=>p!==lastTap);
        lastTap=pool[Math.floor(Math.random()*pool.length)];
        react(lastTap,1400);
        if(lastTap==='bow'||lastTap==='wave')burst('♥',2);
      }else if(taps.length===2){
        if(!presenting&&!reduced.matches){cancel();perform('dance',rest)}
        else{react('wink',1150);burst('★',3)}
      }else{
        react('shock',1200);burst('!',2);
      }
      return;
    }
    if(look.key==='sailor'&&!reduced.matches&&taps.length===1){whalePlay();return}
    if(look.key==='qipao'&&!reduced.matches&&taps.length===1){fanDance();return}
    const pool=['wink','blush','shock','kiss','jump','think'].filter(v=>v!==lastTap);
    lastTap=pool[Math.floor(Math.random()*pool.length)];
    react(lastTap);
  }
  // Test the character's feet in the current SVG coordinate system, including zoom.
  function inSoutheast(x,y){
    const layer=document.getElementById('mapZoomLayer'),matrix=layer.getScreenCTM();
    if(!matrix)return false;
    const pt=new DOMPoint(x,y).matrixTransform(matrix.inverse());
    const hit=Array.from(layer.querySelectorAll('path[data-code]')).find(p=>p.isPointInFill(pt));
    if(hit)return COUNTRY_DATA[hit.dataset.code]?.region==='Southeast South America';
    return pt.x>680&&pt.x<1160&&pt.y>665&&pt.y<1085;
  }
  function walkHome(x,y){
    if(reduced.matches||Math.hypot(x,y)<5){rest();return}
    pose('walk',true);
    sprite.style.transform=x>0?'scaleX(-1)':'';
    let step=0;
    function stride(){walkFrame(step++);later(210,stride)}
    stride();
    const ms=Math.min(3500,Math.max(840,Math.hypot(x,y)*11));
    trip=actor.animate([{transform:'translate('+x+'px,'+y+'px)'},{transform:'none'}],{duration:ms,easing:'linear'});
    actor.style.translate='';
    trip.onfinish=rest;
  }
  function move(e){
    const g=gesture;
    if(!g||g.id!==e.pointerId)return;
    const dx=e.clientX-g.x,dy=e.clientY-g.y;
    if(!g.held&&Math.hypot(dx,dy)<6)return;
    if(!g.held){clearTimeout(g.timer);lift()}
    const r=g.box,b=stage.getBoundingClientRect();
    g.dx=Math.max(b.left-r.left,Math.min(b.right-r.right,dx));
    g.dy=Math.max(b.top-r.top+r.height*.12,Math.min(b.bottom-r.bottom,dy));
    actor.style.translate=g.dx+'px '+g.dy+'px';
    g.local=inSoutheast(r.left+r.width/2+g.dx,r.bottom+g.dy);
    actor.classList.toggle('hat',g.local&&look.key!=='qipao'&&!isAoDai()&&look.key!=='sailor');
  }
  function lift(){gesture.held=true;taps=[];pose('held',gesture.local)}
  actor.onpointerdown=e=>{
    if(presenting||!e.isPrimary||e.button!==0||gesture||!active())return;
    e.preventDefault();
    const box=actor.getBoundingClientRect();
    cancel();
    const base=actor.getBoundingClientRect();
    actor.style.translate=(box.left-base.left)+'px '+(box.top-base.top)+'px';
    actor.setPointerCapture(e.pointerId);
    gesture={id:e.pointerId,x:e.clientX,y:e.clientY,box,base,local:actor.classList.contains('hat'),timer:setTimeout(lift,430)};
  };
  actor.onpointermove=move;
  actor.onpointerup=e=>{
    const g=gesture;
    if(!g||g.id!==e.pointerId)return;
    clearTimeout(g.timer);
    if(!g.held){gesture=null;tap();return}
    move(e);gesture=null;
    const r=actor.getBoundingClientRect();
    pose(g.local?'lotus':'wink',g.local);
    later(g.local?1800:450,()=>walkHome(r.left-g.base.left,r.top-g.base.top));
  };
  actor.onpointercancel=actor.onlostpointercapture=()=>{if(gesture)rest()};
  actor.onclick=e=>{if((presenting||e.detail===0)&&active()&&!actor.classList.contains('leaving'))tap()};
  actor.oncontextmenu=e=>e.preventDefault();
  function sync(){
    if(active())delayJourney();
    toggle.setAttribute('aria-pressed',String(!actor.hidden));
    toggle.querySelector('span').textContent=actor.hidden?'OFF':'ON';
    toggle.title=actor.hidden?'Show Papu':'Hide Papu';
    taps=[];rest();
  }
  try{actor.hidden=localStorage.getItem('papu_actor_visible')==='false'}catch{}
  toggle.onclick=()=>{
    actor.hidden=!actor.hidden;
    try{localStorage.setItem('papu_actor_visible',String(!actor.hidden))}catch{}
    sync();
  };
  new MutationObserver(()=>{
    if(title.hidden){
      napAfter=performance.now()+60000;
      lastActivity=null;
    }
    sync();
  }).observe(title,{attributes:true,attributeFilter:['hidden']});
  document.addEventListener('visibilitychange',sync);
  new ResizeObserver(()=>{if(gesture||trip||actor.classList.contains('traveling'))rest()}).observe(stage);
  window.deepMotion={
    pauseTour(paused){actor.classList.toggle('paused',paused||reduced.matches)},
    round(region,reverse,tour=false,silhouette=false){
      // Changing slides must not interrupt a tap sequence or the return animation.
      if(tour&&presenting)return;
      const wasPresenting=presenting;
      presenting=tour;
      actor.classList.toggle('presenting',tour);
      actor.title=tour?'Tap to react':'Tap to react · hold to move';
      actor.setAttribute('aria-label',tour?'Touch Papu while she\'s guiding':'Touch Papu');
      document.getElementById('deepDress').hidden=tour;
      if(!tour)actor.classList.remove('paused');
      reverseMap=reverse&&!tour&&!silhouette;
      canTravel=!tour&&!silhouette;
      if(canTravel)delayJourney();
      southeast=region==='Southeast South America';
      homePose=southeast?'lotus':'idle';
      taps=[];
      if(tour||wasPresenting||!actor.classList.contains("leaving"))rest();
    },
    answer,earnDress,unlockCarnival,setupCloset,unlockAndes,andesUnlocked:()=>andesCleared,andesReward:()=>andesText[2],unlockSailor,unlockAoDai,aoDaiUnlocked:()=>aoDaiCleared,aoDaiTitle:()=>aoText[0],aoDaiReward:()=>aoText[4],
    tangoUnlocked:()=>paid,selectLook,currentLook:()=>look.key,sailorUnlocked:()=>paid&&cleared,
    clear(){reverseMap=false;canTravel=false;if(active())react('trophy',2600,{big:true,result:true})}
  };
  sync();
})();
