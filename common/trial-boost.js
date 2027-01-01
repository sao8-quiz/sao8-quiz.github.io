// Title purchase links only. Japan Sana already tracks this event in its HTML.
(function () {
  if(document.currentScript?.hasAttribute('data-rare-only')) return;
  const game = location.pathname.split('/')[1];
  const buttons = {
    'usa-muse': '#purchaseGuidePanel a.purchase-guide-buy',
    'europe-rock': '#purchaseGuidePanel a.purchase-guide-buy',
    'asia-deep': '#deepPanel a#deepShop',
    japan: '.pt-purchase a.pt-gold',
    usa: 'dialog.us-guide article a',
    'europe-hybrid': 'dialog.us-guide article a',
    'asia-hybrid': 'dialog.us-guide article a'
  };
  if (!Object.prototype.hasOwnProperty.call(buttons, game) || window.sao8BoothTracking) return;
  window.sao8BoothTracking = true;
  function trackBoothClick(event) {
    if (event.type === 'auxclick' && event.button !== 1) return;
    const buy = event.target.closest?.(buttons[game]);
    if (!buy || buy.hostname !== 'sao8.booth.pm' || !buy.pathname.startsWith('/items/')) return;
    if (window['ga-disable-G-2HFKTQ0J86'] || typeof window.gtag !== 'function') return;
    try {
      if (localStorage.getItem('sao8_own_visit') === '1') return;
      window.gtag('event', 'booth_buy_click', {
        game_id: game, button_location: 'title_purchase_guide', link_url: buy.href
      });
    } catch (_) { /* Analytics must never interrupt navigation. */ }
  }
  // Some guides replace their links each time the dialog opens.
  document.addEventListener('click', trackBoothClick, true);
  document.addEventListener('auxclick', trackBoothClick, true);
})();
/* 体験版→購入版の工夫と、タイトル画面の友達の来訪（サナ・ミュー・ロック版で共通）
   ディープちゃん版（asia-deep）で試した仕組みを、ほかの版でも使えるようにまとめたもの。
   各ページは window.TB_CONFIG を用意してからこのファイルを読み込み、
   ページ内の処理から TB.lock / TB.isSemi / TB.semiBump / TB.semiBlocked / TB.complete / TB.encyPreview を呼ぶ。 */
(function(){
  var C = window.TB_CONFIG || {};
  // Each pair is a two-line title message. The first four visitors come to Rio.
  function papuVisitors(friends) {
    const home = {'japan-sana':'sana','usa-muse':'muse','europe-rock':'rock','asia-deep':'deep','south-america-papu':'papu'}[C.site];
    if (!home) return friends;
    const lang = new URLSearchParams(location.search).get('lang') ||
      (/ko\.html$/.test(location.pathname)?'ko':/en\.html$/.test(location.pathname)||window.SAO8_LANG==='en'?'en':'ja');
    const messages = {
      ja: [
        'パプちゃん、春だよ🌸|桜と富士山を撮ろう！/お弁当できたよ🍙|探検に持ってってね/パプちゃんの手帳に|もみじを挟んだよ🍁',
        'パプちゃん、見て！|ハワイで虹が二本🌈/カメラの準備はOK？|アラスカのオーロラだよ/パプちゃん、半分こ！|ベリーのパイだよ🥧',
        'パプちゃん、パリで|夜景を撮らない？📷/古城の隠し扉だよ🏰|虫眼鏡の出番だね！/パプちゃんの帽子に|アルプスの雪だよ❄️',
        'パプちゃん、今夜は|ランタンを飛ばそう🏮/虫眼鏡を貸して🔍|茶葉に小さな虫が！/パプちゃん、朝だよ！|遺跡で日の出を見よう',
        'サナちゃん、見て！|リオの花火だよ🎆/桜色のイルカを📷|アマゾンで撮ったよ！/サナちゃん、一緒に|アルパカに会おう🦙',
        'ミューズちゃん、リオで|サンバを踊ろう🎶/カメラを向けたら📷|オオハシもポーズ！/ミューズちゃん、空が|塩湖に映ってるよ✨',
        'ロックちゃん、次は|マチュピチュへ！⛰️/古い手帳を開いたら|宝の地図が出たよ🗺️/ロックちゃん、聴いて|南米のタンゴだよ🎶',
        'ディープちゃん、一緒に|金のハチドリを探そう！/赤道をまたいで📷|記念写真を撮ろう！/ディープちゃん、見て！|青い足の鳥が踊ってる'
      ],
      en: [
        'Spring, Papu! 🌸|Let’s snap Mt Fuji!/Lunch is ready 🍙|For your trek, Papu!/Check your notes!|A maple leaf 🍁',
        'Papu, look! 🌈|Two bows in Hawaii!/Camera ready? 📷|Alaska’s lights!/Half for you, Papu!|Berry pie 🥧',
        'Papu, Paris? 📷|Let’s shoot at night!/A secret door 🏰|Get your lens, Papu!/Snow on your hat!|From the Alps ❄️',
        'Papu, tonight 🏮|Let’s fly lanterns!/Lend me your lens!|A bug in my tea! 🔍/Wake up, Papu!|Dawn at the ruins!',
        'Sana, look! 🎆|Fireworks in Rio!/A pink dolphin!|I got a photo 📷/Come on, Sana!|Meet an alpaca 🦙',
        'Muse, samba? 🎶|Dance with me in Rio!/A toucan posed!|I got the shot 📷/Look down, Muse!|Sky on the salt flat!',
        'Rock, next stop…|Machu Picchu! ⛰️/My old journal hid|a treasure map 🗺️/Listen, Rock! 🎶|Tango in Buenos Aires!',
        'Deep, let’s find|the gold hummingbird!/Equator photo? 📷|One foot each side!/Look, Deep!|Blue feet dancing!'
      ],
      ko: [
        '파푸야, 봄이야🌸|벚꽃과 후지산을 찍자!/도시락 쌌어🍙|탐험 갈 때 가져가!/파푸의 수첩에|단풍잎을 끼웠어🍁',
        '파푸야, 저기 봐🌈|하와이의 쌍무지개야!/카메라 준비해📷|알래스카 오로라야!/파푸야, 반씩 먹자|베리 파이야🥧',
        '파푸야, 파리에서|야경을 찍자📷/성에 비밀 문이 있어🏰|돋보기로 살펴보자!/파푸 모자에 내린 건|알프스의 눈이야❄️',
        '파푸야, 오늘 밤은|풍등을 날리자🏮/돋보기 좀 빌려줘🔍|찻잎에 벌레가 있어!/파푸야, 일어나!|유적에서 해를 보자',
        '사나야, 저기 봐!|리우 불꽃놀이야🎆/분홍 돌고래를📷|아마존에서 찍었어!/사나야, 같이 가자|알파카 만나러🦙',
        '뮤즈야, 리우에서|삼바를 추자🎶/카메라를 보더니📷|왕부리가 포즈를 잡아!/뮤즈야, 소금 호수에|하늘이 비쳐✨',
        '록아, 다음은|마추픽추야⛰️/낡은 수첩에서|보물 지도를 찾았어🗺️/록아, 들어 봐🎶|부에노스아이레스의 탱고!',
        '딥아, 나랑 같이|황금 벌새를 찾자!/적도에 걸터서서|기념사진 찍자📷/딥아, 저기 봐!|파란 발의 새가 춤춰!'
      ],
      es: [
        '¡Papu, mira! 🌸|¡Foto del Fuji!/Tu almuerzo 🍙|¡Para la aventura!/En tu diario hay|una hoja de arce 🍁',
        '¡Mira, Papu! 🌈|¡Doble arco en Hawái!/¡La cámara! 📷|¡Auroras en Alaska!/¡Mitad para ti!|Tarta de bayas 🥧',
        '¿París, Papu? 📷|¡Fotos nocturnas!/¡Puerta secreta!|¡Trae la lupa! 🔍/¡En tu sombrero!|Nieve alpina ❄️',
        'Papu, esta noche|¡lancemos faroles!🏮/¡Tu lupa, Papu!|¡Un bicho en el té!/¡Arriba, Papu!|Amanece en las ruinas',
        '¡Mira, Sana! 🎆|¡Fuegos en Río!/¡Un delfín rosa!|¡Lo fotografié! 📷/¡Ven, Sana!|Hay alpacas 🦙',
        '¡Samba, Muse! 🎶|¡Bailemos en Río!/¡El tucán posó!|¡Tengo la foto! 📷/¡Mira, Muse!|El cielo en el salar',
        '¡Rock, vamos a|Machu Picchu! ⛰️/¡En mi diario hay|un mapa del tesoro!🗺️/¡Escucha, Rock!|Tango porteño 🎶',
        '¡Deep, busquemos|el colibrí de oro!/¡Foto en la línea|del ecuador! 📷/¡Mira, Deep!|¡Bailan patas azules!'
      ],
      'zh-TW': [
        '帕普，春天來了🌸|來拍櫻花和富士山吧！/便當做好了🍙|探險時帶著吧！/帕普的筆記本裡|藏了一片楓葉🍁',
        '帕普，快看🌈|夏威夷的雙彩虹！/相機準備好了嗎？|阿拉斯加的極光！/帕普，一人一半！|莓果派來囉🥧',
        '帕普，來巴黎|拍夜景吧📷/古堡的暗門🏰|拿出放大鏡吧！/帕普的帽子上|有阿爾卑斯山的雪❄️',
        '帕普，今晚一起|放天燈吧🏮/借我放大鏡🔍|茶葉上有小蟲！/帕普，起床囉！|去遺跡看日出吧',
        '莎娜，快看！|里約的煙火🎆/粉紅海豚📷|我在亞馬遜拍到了！/莎娜，一起去|看羊駝吧🦙',
        '繆思，來里約|跳森巴舞吧🎶/我一舉起相機📷|巨嘴鳥就擺好姿勢！/繆思，快看！|鹽湖映著天空✨',
        '洛克，下一站|馬丘比丘⛰️/翻開舊筆記本|發現了藏寶圖🗺️/洛克，聽聽看！|布宜諾斯艾利斯的探戈🎶',
        '迪普，一起去|找黃金蜂鳥吧！/跨過赤道📷|拍張紀念照吧！/迪普，快看！|藍腳的鳥在跳舞！'
      ],
      'zh-CN': [
        '帕普，春天来了🌸|来拍樱花和富士山吧！/便当做好了🍙|探险时带上吧！/帕普的笔记本里|夹了一片枫叶🍁',
        '帕普，快看🌈|夏威夷的双彩虹！/相机准备好了吗？|阿拉斯加的极光！/帕普，一人一半！|莓果派来啦🥧',
        '帕普，来巴黎|拍夜景吧📷/古堡的暗门🏰|拿出放大镜吧！/帕普的帽子上|有阿尔卑斯山的雪❄️',
        '帕普，今晚一起|放天灯吧🏮/借我放大镜🔍|茶叶上有小虫！/帕普，起床啦！|去遗迹看日出吧',
        '莎娜，快看！|里约的烟花🎆/粉红海豚📷|我在亚马孙拍到了！/莎娜，一起去|看羊驼吧🦙',
        '缪斯，来里约|跳桑巴舞吧🎶/我一举起相机📷|巨嘴鸟就摆好姿势！/缪斯，快看！|盐湖映着天空✨',
        '洛克，下一站|马丘比丘⛰️/翻开旧笔记本|发现了藏宝图🗺️/洛克，听听看！|布宜诺斯艾利斯的探戈🎶',
        '迪普，一起去|找黄金蜂鸟吧！/跨过赤道📷|拍张纪念照吧！/迪普，快看！|蓝脚的鸟在跳舞！'
      ]
    };
    const routes = ['sana','muse','rock','deep'];
    return friends.map(f=>{
      const incoming=home==='papu';
      const i=routes.indexOf(incoming?f.k:home);
      if(i<0 || (!incoming && f.k!=='papu')) return f;
      const extra=(Array.isArray(messages[lang])?messages[lang]:messages.en)[incoming?i:i+4].split('/').map(line=>line.split('|'));
      const previous=incoming && f.k!=='deep' ? f.lines : [];
      return {...f,lines:extra.concat(previous)};
    });
  }

  // Match the existing source game's purchase entitlement (same origin/browser).
  const rareEntitlements={"papu":["sao8_south_america_papu_unlock","108b0603bad3ab426fa02f82e77868ed186755fcc64a299c3aa4bd8a653807d9"],"muse":["sao8_usamuse_unlock","073e50cab2a45694c504edef1ce66fedde827a68f3160d22bcfa28ccb2d351d2"],"sana":["sao8_japansana_unlock","e128caffbdeb8823f3064df048a2dee0fc084d17c4a7931cb537856a01b95ca8"],"rock":["sao8_europe_rock_unlock","7c58ab42dfc325d6ec9f16100e223c6efb22d510295d50800facb81736a57ee5"],"deep":["sao8_asia_deep_unlock","1a59b062139ecfcfd81ffa1c2ec1e7a87f5a83651946ba493034b047b4fd29fb"]};
  function rareUnlocked(sender){
    const entry=Object.prototype.hasOwnProperty.call(rareEntitlements,sender)?rareEntitlements[sender]:null;
    if(!entry?.[1])return false;
    try{return localStorage.getItem(entry[0])===entry[1];}catch(e){return false;}
  }
  if(document.currentScript?.hasAttribute('data-travel') || document.currentScript?.hasAttribute('data-deep-album') || document.currentScript?.hasAttribute('data-rare-only')){
    window.deepRareUnlocked=rareUnlocked;
  }
  if(document.currentScript?.hasAttribute('data-rare-only')) return;
  function rarePick(sender,normal,src,album,onGround){
    if(!sender||!C.friendKeys?.includes(sender.k)||!album||!src?.rareItems?.length||!rareUnlocked(sender.k))return normal;
    const pool=album.missingRare(src.rareItems).filter(g=>!onGround.includes(g[2]));
    if(!pool.length||Math.random()>=0.05)return normal;
    return pool[Math.floor(Math.random()*pool.length)];
  }
  // Deep has its own title, visitors and purchase flow. Only install the album here.
  if(document.currentScript?.hasAttribute('data-deep-album')){
    const papu=location.pathname.split('/')[1]==='south-america-papu';
    C={site:papu?'south-america-papu':'asia-deep',titleSel:'#deepTitle',friendKeys:papu?['sana','muse','rock','deep']:['sana','muse','rock','papu']};
    EN=location.pathname.endsWith('/en.html');
    window.deepGiftAlbum=giftAlbum;
    window.papuVisitors=papuVisitors;
    return;
  }
  if(['usa-muse','japan-sana','europe-rock'].includes(C.site)&&Array.isArray(C.friendKeys)&&!C.friendKeys.includes('papu')) C.friendKeys=[...C.friendKeys,'papu'];
  var TB = window.TB = {};
  function semiLimit(mode){
    return (C.semiLimits && C.semiLimits[mode]) || C.semiLimit || 5;
  }
  TB.dailyText = function(mode){
    const n = semiLimit(mode);
    const messages = {
      ja: [`体験版は1日${n}問まで`, "本日分は終了です。明日また遊べます。購入版は回数制限がありません。"],
      en: [`${n} free questions per day`, "You’ve reached today’s limit. Come back tomorrow or unlock unlimited play."],
      "zh-TW": [`每天免費 ${n} 題`, "已達今日上限。明天可繼續遊玩，購買完整版即可不限次數遊玩。"],
      "zh-CN": [`每天免费 ${n} 题`, "已达到今日上限。明天可继续游戏，购买完整版即可不限次数游玩。"],
      ko: [`하루 ${n}문제 무료`, "오늘의 문제를 모두 풀었어요. 내일 다시 도전하거나 정식판으로 무제한 이용하세요."],
      es: [`${n} preguntas gratis al día`, "Has alcanzado el límite de hoy. Vuelve mañana o compra la versión completa para jugar sin límites."],
      "pt-BR": [`${n} perguntas grátis por dia`, "Você atingiu o limite de hoje. Volte amanhã ou compre a versão completa para jogar sem limites."],
      fr: [`${n} questions gratuites par jour`, "Limite atteinte pour aujourd’hui. Revenez demain ou achetez la version complète pour jouer sans limite."],
      de: [`${n} kostenlose Fragen pro Tag`, "Du hast das Tageslimit erreicht. Spiel morgen weiter oder hol dir die Vollversion für unbegrenztes Spielen."],
      it: [`${n} domande gratuite al giorno`, "Hai raggiunto il limite di oggi. Torna domani o acquista la versione completa per giocare senza limiti."],
      id: [`${n} soal gratis per hari`, "Batas hari ini sudah tercapai. Kembali besok atau beli versi lengkap untuk bermain tanpa batas."],
      vi: [`${n} câu hỏi miễn phí mỗi ngày`, "Bạn đã đạt giới hạn hôm nay. Hãy quay lại vào ngày mai hoặc mua bản đầy đủ để chơi không giới hạn."]
    };
    return messages[document.documentElement.lang] || messages.en;
  };
  var lastKey = "";
  function FR(){ return (C.friendKeys||[]).map(function(k){
    var f = TB.FRIENDS[k]; var e = window.SAO8_LANG === "en" && TB.FRIENDS_EN && TB.FRIENDS_EN[k];
    if (!f || !e) return f;
    var o = {}; for (var a in f) o[a] = f[a]; for (var b in e) o[b] = e[b]; if (/\/$/.test(o.url)) o.url += "en.html"; return o;
  }).filter(Boolean); }

  function trial(){ if (typeof C.isTrial === "boolean") return C.isTrial; try { return !localStorage.getItem(C.unlockKey); } catch(e){ return true; } }
  TB.isTrial = trial;
  TB.track = function(name, feature){ try { gtag('event', name, { feature: feature || "unknown" }); } catch(e){} };

  /* ---------- styles ---------- */
  var css = [
    '.tb-semi-host{position:relative;overflow:visible!important}',
    '.tb-semi-lock{position:absolute;top:-5px;left:-3px;line-height:0;filter:drop-shadow(0 1px 1px rgba(0,0,0,.35));pointer-events:none}',
    '.tb-semi-lock svg{width:13px;height:14px}',
    '.mode-btn.tb-semi-used .tb-semi-lock rect{fill:#e8b730}.mode-btn.tb-semi-used .tb-semi-lock path{stroke:#c4931a}',
    '.mode-btn.tb-semi-used{opacity:.62}',
    '.tb-lock-title{font-weight:800}',
    '.tb-lock-desc{display:block;font-weight:500;font-size:.9em;line-height:1.6;margin:6px 0 8px}',
    '.tb-lock-merit{display:block;font-weight:700;font-size:.85em;line-height:1.6;margin:0 0 4px}',
    '.tb-lock-note{display:block;font-weight:500;font-size:.78em;line-height:1.5;opacity:.8}',
    '.tb-next{margin:8px 0 4px;padding:10px 12px;border-radius:12px;background:rgba(52,179,106,.10);border:1px solid rgba(52,179,106,.45);font-size:.85rem;line-height:1.55;text-align:center}',
    '.tb-next p{margin:0 0 8px}',
    '.tb-btn{display:inline-block;padding:7px 16px;border-radius:999px;border:0;background:#c0462f;color:#fff!important;font-weight:700;font-size:.85rem;text-decoration:none;cursor:pointer}',
    '.tb-series{margin:8px 0 4px;font-size:.82rem;text-align:center}',
    '.tb-series p{margin:0 0 6px;font-weight:700}',
    '.tb-series-row{display:grid;grid-template-columns:repeat(3,1fr);gap:6px}',
    '.tb-series-row a{display:flex;flex-direction:column;align-items:center;gap:2px;padding:6px 2px;border-radius:10px;border:1px solid rgba(120,120,160,.35);text-decoration:none;color:inherit;font-weight:700;font-size:.78rem;line-height:1.2;text-align:center}',
    '.tb-series-row img{width:44px;height:44px;border-radius:50%}',
    '.tb-series-row small{display:block;font-weight:500;font-size:.68rem;opacity:.8}',
    '.tb-blur{filter:blur(4px);user-select:none;pointer-events:none}',
    '.tb-ency-banner{margin:0 0 10px;padding:10px 12px;border-radius:12px;background:rgba(192,70,47,.08);border:1px solid rgba(192,70,47,.35);font-size:.84rem;line-height:1.55;text-align:center}',
    '.tb-ency-banner p{margin:0 0 8px}',
    /* title: gold purchase button (trial only) */
    '.tb-buy-gold{background:linear-gradient(#f6d27a,#c8922e 55%,#8f5f14)!important;color:#2a1500!important;text-shadow:0 1px 0 #ffe9b0!important;border-color:#fff0c2!important;box-shadow:inset 0 0 0 1px #a8761f,0 0 7px #ffd47a99,0 2px 4px #0009!important;overflow:hidden;flex-direction:column!important;line-height:1.05!important;padding-top:.5em!important}',
    '.tb-buy-gold .purchase-guide-caret{color:#2a1500!important}',
    '.tb-buy-gold small{display:block;font:800 .78em/1.1 system-ui,sans-serif;margin-top:1px}',
    '.tb-buy-gold::after{content:"";position:absolute;top:0;bottom:0;left:-60%;width:40%;background:linear-gradient(100deg,transparent,#fff8 50%,transparent);animation:tbShine 3.2s ease-in-out infinite;pointer-events:none}',
    '@keyframes tbShine{0%,60%{left:-60%}100%{left:130%}}',
    /* title: friend visit */
    '#tbFriend{position:absolute;z-index:8;display:flex;align-items:center;gap:1.4cqw;box-sizing:border-box;padding:1.6cqw 1.8cqw;border:1.5px solid #edc576;border-radius:7px;box-shadow:0 2px 6px #000b;color:#fff2d2;opacity:0;transform:scale(.08);pointer-events:none}',
    '#tbFriend.in{animation:tbZoom .55s cubic-bezier(.2,1.5,.45,1) forwards;pointer-events:auto}',
    '#tbFriend.out{animation:tbShrink .35s ease-in forwards}',
    '#tbFriend .tb-fr-text{flex:1;min-width:0;color:#fff2d2;text-shadow:0 1px 3px #000a;font:800 clamp(8px,2.35cqw,17px)/1.35 system-ui,sans-serif;text-decoration:none;white-space:normal;text-align:left}',
    '#tbFriend .tb-fr-text small{display:block;font-weight:700;font-size:.86em;color:#ffd98a}',
    '#tbFriend img{flex:none;width:11cqw;height:11cqw;border-radius:50%;border:1.5px solid #edc576;box-shadow:0 1px 4px #0009;cursor:pointer;order:-1}',
    '#tbFriend .tb-fr-close{position:absolute;top:-2.4cqw;right:-2.2cqw;width:5.2cqw;height:5.2cqw;min-width:20px;min-height:20px;border-radius:50%;border:1px solid #edc576;background:#0b1d4a;color:#fff;font:700 clamp(10px,3cqw,18px)/1 system-ui;padding:0;cursor:pointer}',
    '@keyframes tbZoom{0%{opacity:0;transform:scale(.08)}60%{opacity:1;transform:scale(1.08)}100%{opacity:1;transform:scale(1)}}',
    '@keyframes tbShrink{from{opacity:1;transform:scale(1)}to{opacity:0;transform:scale(.08)}}',
    '.tb-lotus{display:inline-block;width:1.4em;height:1.12em;vertical-align:-.18em;background:url("../asia-deep/lotus-float.svg") center/contain no-repeat;pointer-events:none}',
    '.tb-gift .tb-lotus{display:block;width:100%;height:100%}',
    '.tb-gift{position:absolute;z-index:7;width:8cqw;height:8cqw;margin:0;padding:0;border:0;background:none;font-size:6.2cqw;line-height:8cqw;text-align:center;cursor:pointer;filter:drop-shadow(0 .6cqw .5cqw rgba(0,0,0,.55))}',
    '.tb-gift-x{display:none;position:absolute;top:-1.6cqw;right:-1.6cqw;width:4.4cqw;height:4.4cqw;min-width:18px;min-height:18px;border-radius:50%;border:1px solid #edc576;background:#0b1d4a;color:#fff;font:700 clamp(9px,2.6cqw,15px)/1 system-ui;align-items:center;justify-content:center}',
    '.tb-gift.sel .tb-gift-x{display:flex}.tb-gift.sel{outline:1.5px dashed #edc576;outline-offset:.4cqw;border-radius:50%}',
    '.tb-gift.tb-rare{filter:drop-shadow(0 0 1.2cqw #ffe390) drop-shadow(0 .4cqw .4cqw #4e260c);}',
    '.tb-gift.tb-rare::after{content:"✦";position:absolute;pointer-events:none;right:-.35em;top:-.5em;font-size:.7em;color:#fff6c5;text-shadow:0 0 .2em #fff1a0;line-height:1}',
    '@media(prefers-reduced-motion:no-preference){.tb-gift.tb-rare::after{animation:tbRareSpark 1.8s ease-in-out infinite}@keyframes tbRareSpark{0%,100%{opacity:.35;transform:scale(.65)}45%{opacity:1;transform:scale(1.25)}}}',
    '.tb-gift.bye{transition:opacity .3s,transform .3s;opacity:0;transform:scale(.3)}',
    '.tb-gift-tip{position:absolute;z-index:9;padding:1cqw 1.6cqw;border:1px solid #edc576;border-radius:6px;background:#0b1d4af2;color:#fff2d2;font:700 clamp(8px,2.4cqw,16px)/1.4 system-ui,sans-serif;text-align:center}',
    '@media (prefers-reduced-motion:reduce){.tb-buy-gold::after{animation:none}#tbFriend.in{animation:none;opacity:1;transform:none}}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'trial-boost-css'; st.textContent = css; document.head.appendChild(st);

  var EN = window.SAO8_LANG === "en";

  /* 英語版（window.SAO8_LANG="en"）で使う、友達の名前・セリフ・おみやげ。飛び先も英語版（en.html）。 */
  TB.FRIENDS_EN = {papu:{k:"papu",name:"Papu",area:"South America",img:"../south-america-papu/papu-192.png",url:"https://sao8-quiz.github.io/south-america-papu/",gifts:[],lines:[["Explore with Papu!","South America Map Quiz"]]},
    muse: {name:"Mu",area:"US 50 States",
      gifts:[["Have a burger🍔","A taste of America!","🍔","an American burger"],["NY hot dog🌭","A street-food classic!","🌭","a New York hot dog"],["Donut for you🍩","Snack time!","🍩","an American donut"],["Catch! Go long🏈","It's a football!","🏈","an American football"],["Arizona cactus🌵","A little souvenir!","🌵","an Arizona cactus"]],
      lines:[["Hi! It's Mu🇺🇸","How about the USA?"],["Surf in California🏄","Wanna come?"],["NYC at night🗽","Let's see it together!"],["Grand Canyon🏜","It's sooo big!"],["Hula in Hawaii🌺","I'll teach you!"],["Can you name all 50?","Race you!"],["Texas BBQ🤠","The meat's ready!"],["Aurora in Alaska✨","Wanna go see?"],["Rocket in Florida🚀","Let's watch the launch!"],["Chicago pizza🍕","Thick and yummy!"],["Hi, {host}!","Let's go to America🇺🇸"],["{host}, let's swim","in the Hawaiian sea!"],["Look, {host}!","The Statue of Liberty🗽"]]},
    rock: {name:"Rock",area:"Europe",
      gifts:[["Have a pretzel🥨","Bread from Germany!","🥨","a German pretzel"],["Paris croissant🥐","Fresh from the oven!","🥐","a French croissant"],["Swiss cheese🧀","So melty and good!","🧀","Swiss cheese"],["A tulip for you🌷","From the Netherlands!","🌷","a Dutch tulip"],["Kick it here⚽","Let's play soccer!","⚽","a soccer ball"]],
      lines:[["Hey! It's Rock","Come to Europe too!"],["Croissants in Paris🥐","Breakfast time!"],["The Swiss Alps🏔","Let's go hiking!"],["Let's get gelato🍨","The real Italian kind!"],["London's clock tower🕰","Let's see Big Ben!"],["How many countries?","Race you!"],["German castles🏰","Like a fairy tale!"],["Let's dance flamenco💃","Spanish passion!"],["Dutch windmills🌷","On to the tulip fields!"],["Greece's blue sea🌊","Walk the white town!"],["{host}!","Let's go to Europe!"],["{host}, let's tour","the castles🏰"],["{host}, let's dress up","in Paris👗"]]},
    deep: {name:"Deep",area:"Asia, 30 countries",
      gifts:[["Ceylon tea☕","Tea from Sri Lanka","☕","Sri Lankan Ceylon tea"],["Soup dumplings🥟","A Taiwan favorite!","🥟","Taiwanese xiaolongbao"],["Have a mango🥭","Ripe from Thailand!","🥭","a Thai mango"],["Panda plushie🐼","A gift from China!","🐼","a Chinese panda plushie"],["Have some pho🍜","Noodles from Vietnam!","🍜","Vietnamese pho"],["A lotus flower🪷","It bloomed in Vietnam!","🪷","a Vietnamese lotus"]],
      lines:[["It's Deep🐳","Let's travel Asia!"],["Ceylon tea?☕","It's from Sri Lanka"],["Thai street food🍢","Let's go together!"],["Walk the Great Wall!","It's sooo long!"],["Angkor Wat🛕","Let's see the sunrise!"],["Singapore at night✨","The Merlion's there too"],["Can you name all 30?","Race you!"],["Curry in India🍛","The real taste!"],["Vietnamese ao dai👗","Let's match!"],["Let's meet whales🐳","Sea trips are fun!"],["{host}!🐳","Let's go to Asia!"],["{host}, let's snack","at the food stalls"],["Look, {host}!","A whale plushie🐳"]]},
    sana: {name:"Sana",area:"Japan, 47 prefectures",
      gifts:[["I made rice balls🍙","Have one!","🍙","Sana's homemade rice ball"],["Kyoto dango🍡","A little souvenir!","🍡","Kyoto dango"],["A carp streamer🎏","Let it swim in the sky!","🎏","a carp streamer"],["Ehime mandarins🍊","So sweet and juicy!","🍊","Ehime mandarins"],["Shizuoka green tea🍵","Let's take a break!","🍵","Shizuoka green tea"]],
      lines:[["Sana's here🌸","Let's tour Japan next!"],["Dango in Kyoto🍡","Wanna share some?"],["Hokkaido snow festival⛄","Let's go see it!"],["Okinawa's blue sea🐠","Let's swim together!"],["Let's climb Mt. Fuji🗻","Sunrise at the top!"],["Can you name all 47?","Race you!"],["Takoyaki in Osaka🐙","Let's taste-test!"],["Hot spring trip?♨️","Kusatsu, Beppu..."],["From Tokyo Tower🗼","Let's look down on Japan"],["Goldfish scooping🎏","Let's go to a festival!"],["{host}!🌸","Come play in Japan!"],["Hey, {host}","Let's see the cherry blossoms🌸"],["{host}, let's soak","in a hot spring together♨️"]]}
  };
  /* ---------- lock screen ---------- */
  TB.lock = function(key){
    lastKey = key || "";
    TB.track("trial_lock_open", lastKey);
    var ov = document.getElementById("trialLockOverlay"); if (!ov) return;
    var box = ov.querySelector(".confirm-text, .restart-confirm-text, .overlay-card > p");
    if (!box) return;
    if (!box.dataset.tbOrig) box.dataset.tbOrig = box.innerHTML;
    var info = (C.lockInfo || {})[key];
    if (C.semiLimits && TB.isSemi(key)) {
      const [label, detail] = TB.dailyText(key);
      info = [key, detail, "🔒 " + label];
    }
    if (!info) { box.innerHTML = box.dataset.tbOrig; return; }
    var title = info[2] || (EN ? "🔒 “" + info[0] + "” is a full-version feature" : "🔒「" + info[0] + "」は購入版の機能です");
    box.innerHTML = '<span class="tb-lock-title"></span><span class="tb-lock-desc"></span>' +
      '<span class="tb-lock-merit">' + (EN ? "The full version (¥300, one-time purchase) unlocks this and everything else." : "購入版（300円・買い切り）なら、この機能を含めて全部遊べます。") + '</span>' +
      '<span class="tb-lock-note">' + (EN ? "Your free-trial progress carries over.<br>(Enter the code you get after purchase right on this page.)" : "体験版で遊んだ記録は、そのまま引き継がれます。<br>（購入後に届くコードを入れると、このページのまま使えます）") + '</span>';
    box.querySelector(".tb-lock-title").textContent = title;
    box.querySelector(".tb-lock-desc").textContent = info[1];
  };
  document.addEventListener("click", function(e){
    var a = e.target.closest && e.target.closest("#trialLockBuy"); if (a) TB.track("trial_buy_click", lastKey);
  }, true);

  /* ---------- semi-lock (1 day / N questions) ---------- */
  function today(){ var d = new Date(); return d.getFullYear()+"-"+(d.getMonth()+1)+"-"+d.getDate(); }
  function count(mode){ try { var v = JSON.parse(localStorage.getItem(C.semiPrefix+mode)||"null"); return (v && v.d === today()) ? (v.n||0) : 0; } catch(e){ return 0; } }
  TB.isSemi = function(mode){ return trial() && (C.semiModes||[]).indexOf(mode) !== -1; };
  TB.semiBlocked = function(mode){ return TB.isSemi(mode) && count(mode) >= semiLimit(mode); };
  TB.semiBump = function(mode){
    try { localStorage.setItem(C.semiPrefix+mode, JSON.stringify({ d: today(), n: count(mode)+1 })); } catch(e){}
    syncSemi();
  };
  function syncSemi(){
    document.querySelectorAll(".mode-btn[data-mode]").forEach(function(b){
      var m = b.getAttribute("data-mode"); if (!TB.isSemi(m)) return;
      if (!b.querySelector(".tb-semi-lock")) {
        var gl = document.createElement("span"); gl.className = "tb-semi-lock"; gl.setAttribute("aria-label", (EN ? "Free trial: " + semiLimit(m) + " questions a day" : "体験版は1日" + semiLimit(m) + "問まで"));
        gl.innerHTML = '<svg viewBox="0 0 16 18" aria-hidden="true"><path d="M4.5 8V5.5a3.5 3.5 0 0 1 7 0V8" fill="none" stroke="#2e9e5b" stroke-width="2"/><rect x="2" y="7.5" width="12" height="9.5" rx="2" fill="#34b36a"/><circle cx="8" cy="12" r="1.5" fill="#fff"/></svg>';
        if (C.semiLimits) gl.setAttribute("aria-label", TB.dailyText(m)[0]);
        b.classList.add("tb-semi-host"); b.appendChild(gl);
      }
      b.classList.toggle("tb-semi-used", TB.semiBlocked(m));
    });
  }
  TB.syncSemi = syncSemi;

  /* ---------- completion card ---------- */
  TB.complete = function(mode, perfect){
    var card = document.getElementById("completeCard"); if (!card) return;
    var row = card.querySelector(".restart-row");
    var old = card.querySelectorAll(".tb-next,.tb-series"); old.forEach(function(o){ o.remove(); });
    if (trial() && C.nextKey && (C.semiModes||[]).indexOf(mode) === -1 && mode !== C.nextKey) {
      var n = document.createElement("div"); n.className = "tb-next";
      var p = document.createElement("p");
      p.textContent = (EN ? (perfect ? "🎉 Perfect score! " : "🎉 Nice work! ") : (perfect ? "🎉 全問正解おめでとう！" : "🎉 おつかれさま！")) + (C.nextText || "");
      var b = document.createElement("button"); b.type = "button"; b.className = "tb-btn"; b.textContent = EN ? "What the full version adds" : "購入版でできること";
      b.addEventListener("click", function(){ if (C.openLock) C.openLock(C.nextKey); lastKey = "complete_" + mode; });
      n.appendChild(p); n.appendChild(b);
      card.insertBefore(n, row);
    }
    if (!FR().length) return;
    var sr = document.createElement("div"); sr.className = "tb-series";
    sr.innerHTML = '<p></p><div class="tb-series-row"></div>';
    sr.querySelector("p").textContent = EN ? "Travel with " + C.hostName + "'s friends, too!" : C.hostName + "の仲間とも、旅に出てみませんか？";
    FR().forEach(function(f){
      var a = document.createElement("a"); a.href = f.url; a.dataset.gamePosition = "complete"; a.target = "_blank"; a.rel = "noopener";
      a.innerHTML = '<img alt="" width="56" height="56"><span></span>';
      a.querySelector("img").src = f.img;
      var sp = a.querySelector("span"); sp.textContent = f.name; var sm = document.createElement("small"); sm.textContent = f.area; sp.appendChild(sm);
      a.addEventListener("click", function(){ TB.track("series_click", f.k); });
      sr.querySelector(".tb-series-row").appendChild(a);
    });
    card.insertBefore(sr, row);
  };

  /* ---------- encyclopedia preview ---------- */
  TB.encyPreview = function(list){
    if (!list) return;
    TB.track("trial_ency_preview", "ency");
    var shown = 0;
    list.querySelectorAll("li").forEach(function(li){
      if (/^(首都|州都|県庁所在地)は|^The capital is/.test(li.textContent)) return;
      if (shown < 3) { shown++; return; }
      li.classList.add("tb-blur");
    });
    var banner = document.createElement("div"); banner.className = "tb-ency-banner";
    banner.innerHTML = EN ? '<p>🔒 The free trial shows only 3 of the facts you have found.<br>The full version (¥300, one-time purchase) lets you read them all.</p><a class="tb-btn" target="_blank" rel="noopener">Get the full version</a>' : '<p>🔒 体験版で読めるのは、見つけた豆知識のうち3件までです。<br>購入版（300円・買い切り）なら、見つけた豆知識をすべて読めます。</p><a class="tb-btn" target="_blank" rel="noopener">購入版を見る</a>';
    var a = banner.querySelector("a");
    if (window.hybridPurchase) window.hybridPurchase.prepareLink(a);
    else a.href = C.booth;
    a.addEventListener("click", function(){ TB.track("trial_buy_click", "ency_preview"); });
    list.insertBefore(banner, list.firstChild);
    var firstOpen = list.querySelector("details"); if (firstOpen) firstOpen.open = true;
    var firstRow = list.querySelector(".ency-row.has-content"); if (firstRow) firstRow.classList.add("expanded");
  };

  /* ---------- title screen ---------- */
  // Render the lotus in the greeting, gift and tooltip even on older emoji fonts.
  function giftText(node, text){
    var parts = text.split("🪷");
    node.textContent = parts[0];
    if (parts.length === 1) return;
    var flower = document.createElement("span");
    flower.className = "tb-lotus";
    flower.setAttribute("aria-hidden","true");
    node.append(flower, parts[1]);
  }

  function giftAlbum(art, catalog) {
    const deep=['asia-deep','south-america-papu'].includes(C.site);
    const profile=art.querySelector(deep?'#deepAbout':'#titleProfile');
    if(!profile) return;
    const lang=(new URLSearchParams(location.search).get('lang')||'').replace(/^(pt-BR|fr|de|it|id|vi)$/,'en') || (/ko\.html$/.test(location.pathname)?'ko':EN?'en':'ja');
    const [label,hint,close,temporary]=({
      ja:['お土産コレクション','説明を読んで×で片づけると、ここに並ぶよ。','閉じる','この画面を開いている間だけ記録します'],
      en:['Gift collection','Tap a gift to read about it, then tap × to collect it.','Close','Saved only until this page closes'],
      ko:['선물 컬렉션','선물을 눌러 설명을 읽고 ×를 누르면 여기에 모여요.','닫기','이 페이지에서만 저장됩니다'],
      es:['Mis recuerdos','Toca un regalo para leer sobre él y pulsa × para guardarlo.','Cerrar','Solo se guarda en esta página'],
      'zh-TW':['伴手禮收藏','點選伴手禮閱讀介紹，再按 × 就能收藏。','關閉','僅在此頁面暫存'],
      'zh-CN':['伴手礼收藏','点击伴手礼阅读介绍，再按 × 就能收藏。','关闭','仅在此页面暂存']
    })[lang] || ['Gifts','Tap a gift, then × to collect it.','Close','Session only'];
    const localeIndex = Math.max(0,['ja','en','es','ko','zh-TW','zh-CN'].indexOf(lang));
    // Only send fixed interface labels and internal catalog IDs.
    function track(event, id){
      try{
        if(window['ga-disable-G-2HFKTQ0J86'] || typeof window.gtag!=='function')return;
        if(localStorage.getItem('sao8_own_visit')==='1')return;
        const params={game_id:C.site,quiz_language:window.QuizLocale?.locale||['ja','en','es','ko','zh-TW','zh-CN'][localeIndex]};
        if(id)params.gift_id=id;
        window.gtag('event',event,params);
      }catch(e){ /* Analytics must never interrupt play. */ }
    }
    const tapHint = ['お土産をタップすると、豆知識が読めるよ。','Tap a gift to learn about it.','Toca un recuerdo para descubrir un dato curioso.','선물을 누르면 재미있는 이야기를 볼 수 있어요.','點選伴手禮，看看背後的小知識。','点击伴手礼，了解相关小知识。'][localeIndex];
    const sana=C.site==='japan-sana',rock=C.site==='europe-rock';
    const facts = {
      "muse-rare-liberty": ["自由の女神はフランスからの贈り物。\n右手のたいまつは自由の光を表すよ。","France gave the statue to the US.\nHer torch shines for liberty.","Francia regaló la estatua a EE. UU.\nLa antorcha simboliza la libertad.","프랑스가 미국에 선물한 여신상이에요.\n횃불은 자유의 빛을 상징해요.","自由女神像是法國送給美國的禮物。\n她手中的火炬象徵自由之光。","自由女神像是法国送给美国的礼物。\n她手中的火炬象征自由之光。"],
      "muse-rare-rocket": ["燃やしたガスを勢いよく後ろへ噴き出すと、\n反作用でロケットが前に進むんだ。","Hot gas shoots out of the engine.\nThe reaction pushes the rocket forward.","Los gases salen a gran velocidad.\nLa reacción impulsa el cohete.","뜨거운 기체를 뒤로 뿜으면\n반작용으로 로켓이 앞으로 나아가요.","引擎向後噴出高速氣體，\n反作用力推動火箭前進。","引擎向后喷出高速气体，\n反作用力推动火箭前进。"],
      "muse-rare-eagle": ["白い頭と尾が目印のハクトウワシ。\nアメリカの国章にも描かれているよ。","Look for the white head and tail.\nThis eagle appears on the US Great Seal.","Tiene la cabeza y la cola blancas.\nAparece en el Gran Sello de EE. UU.","흰 머리와 꼬리가 특징이에요.\n미국 국장에도 이 독수리가 있어요.","白頭海鵰的頭和尾巴都是白色。\n美國國徽上也能看到牠。","白头海雕的头和尾巴都是白色。\n美国国徽上也能看到牠。"],
      "sana-rare-fuji": ["富士山は噴火を繰り返して育った火山。\n溶岩や火山灰が幾重にも重なっているよ。","Mount Fuji grew through eruptions.\nLava and ash built it up in layers.","El Fuji creció con cada erupción.\nLo forman capas de lava y ceniza.","후지산은 거듭된 분화로 자랐어요.\n용암과 화산재가 층층이 쌓였어요.","富士山經歷多次噴發，\n熔岩與火山灰層層堆積成山。","富士山经历多次喷发，\n熔岩与火山灰层层堆积成山。"],
      "sana-rare-cat": ["前足を上げて福を招く縁起物だよ。\nお店ではお客さんを招く願いも込めるんだ。","A raised paw beckons good fortune.\nShopkeepers hope it draws customers too.","Su pata levantada atrae la suerte.\nEn las tiendas invita a entrar.","앞발을 들어 복을 불러요.\n가게에서는 손님도 부른다고 해요.","招財貓舉起前掌迎接好運，\n店家也盼牠能招來客人。","招财猫举起前掌迎接好运，\n店家也盼牠能招来客人。"],
      "sana-rare-castle": ["日本の城で見かける扇形の石垣。\n下は緩やかで、上ほど急になるよ。","Some castle walls curve like a fan.\nThey grow steeper near the top.","Algunos muros se curvan como un abanico.\nLa pendiente aumenta hacia arriba.","부채꼴로 휜 성의 돌담은\n위로 갈수록 가팔라져요.","有些日本城堡的石牆彎如扇面，\n底部平緩，越往上越陡。","有些日本城堡的石墙弯如扇面，\n底部平缓，越往上越陡。"],
      "rock-rare-eiffel": ["1889年のパリ万博のために建てられたよ。\n鉄の部材をリベットでつないだ塔なんだ。","Built for the 1889 Paris World’s Fair,\nits iron parts are joined by rivets.","Nació para la Exposición de París de 1889.\nLos remaches unen sus piezas de hierro.","1889년 파리 만국 박람회를 위해\n철 부재를 리벳으로 이어 세웠어요.","這座塔為1889年巴黎世界博覽會而建，\n鐵件之間用鉚釘連接。","这座塔为1889年巴黎世界博览会而建，\n铁件之间用铆钉连接。"],
      "rock-rare-crown": ["王冠に宝石を留める技法のひとつが爪留め。\n小さな金属の爪で石の縁を押さえるよ。","One way to set gems is with prongs.\nTiny metal tips grip the stone’s edge.","Las gemas se pueden engastar con garras.\nSus puntas sujetan el borde de la piedra.","왕관에 보석을 고정하는 방법 중 하나는\n작은 금속 발로 돌의 가장자리를 잡는 거예요.","王冠上的寶石可以用爪鑲法固定。\n細小的金屬爪扣住寶石邊緣。","王冠上的宝石可以用爪镶法固定。\n细小的金属爪扣住宝石边缘。"],
      "rock-rare-rose": ["イングランドのテューダー家の紋章は、\n赤いバラの中に白いバラを重ねた形だよ。","England’s Tudor rose joins two roses,\na white flower inside a red one.","La rosa Tudor de Inglaterra combina\nuna rosa blanca dentro de otra roja.","잉글랜드 튜더 왕가의 문장은\n붉은 장미 안에 흰 장미를 겹친 모양이에요.","英格蘭都鐸王朝的玫瑰徽記，\n是在紅玫瑰中央疊上一朵白玫瑰。","英格兰都铎王朝的玫瑰徽记，\n是在红玫瑰中央叠上一朵白玫瑰。"],
      "deep-rare-whale": ["クジラは海で暮らす哺乳類だよ。\n頭の上の鼻の穴を水面に出して息をするんだ。","Whales are mammals that live at sea.\nThey breathe through blowholes on top.","Las ballenas son mamíferos marinos.\nRespiran por orificios sobre la cabeza.","고래는 바다에 사는 포유류예요.\n머리 위의 숨구멍으로 숨을 쉬어요.","鯨魚是生活在海裡的哺乳類，\n靠頭頂的呼吸孔在水面換氣。","鲸鱼是生活在海里的哺乳类，\n靠头顶的呼吸孔在水面换气。"],
      "deep-rare-lotus": ["ハスの葉には細かな突起がびっしり。\n雨粒が丸くなって、汚れと一緒に転がるよ。","Tiny bumps cover lotus leaves.\nRaindrops roll off, taking dirt with them.","La hoja del loto tiene diminutos relieves.\nLas gotas ruedan y arrastran el polvo.","연잎에는 작은 돌기가 많아요.\n빗방울이 굴러가며 먼지도 씻어 내요.","蓮葉表面布滿細小突起，\n雨水凝成圓珠，滾動時帶走灰塵。","莲叶表面布满细小突起，\n雨水凝成圆珠，滚动时带走灰尘。"],
      "deep-rare-temple": ["金色に輝くお寺の装飾には、\n金を薄く打ち延ばした金箔も使われるよ。","Some temples shine with gold leaf.\nArtisans hammer gold into thin sheets.","Algunos templos brillan con pan de oro.\nSe bate el oro hasta formar finas láminas.","금빛 사원 장식에는\n금을 얇게 두드려 만든 금박도 쓰여요.","有些寺廟用金箔裝飾。\n工匠反覆捶打黃金，製成薄片。","有些寺庙用金箔装饰。\n工匠反复捶打黄金，制成薄片。"],

      "papu-CO": ["セヌーの人々が伝えてきた帽子だよ。\n草の繊維を白と黒に編み、渦巻きに縫うんだ。", "Zenú artisans braid dark and pale fibres.\nThey sew the braid into a spiral.", "El pueblo zenú trenza fibras claras y oscuras.\nLuego cose la trenza en espiral.", "세누족은 밝고 어두운 풀 섬유를 땋아\n나선형으로 돌려 가며 꿰매요.", "塞努人將深淺兩色的草纖維編成帶子，\n再沿著螺旋縫成一頂帽子。", "塞努人将深浅两色的草纤维编成带子，\n再沿着螺旋缝成一顶帽子。"],
      "papu-CO-travel": ["ムソの鉱山で採れる緑の宝石だよ。\n原石の色やひびを見て、磨く形を決めるんだ。", "Muzo is famous for green emeralds.\nCutters study each stone before shaping it.", "Muzo es famoso por sus esmeraldas.\nEl tallador estudia la piedra antes de cortarla.", "무소 광산은 에메랄드로 유명해요.\n원석의 빛깔과 균열을 보고 모양을 정해요.", "穆索以盛產祖母綠聞名。\n工匠依原石的顏色和裂紋決定切法。", "穆索以盛产祖母绿闻名。\n工匠依原石的颜色和裂纹决定切法。"],
      "papu-VE": ["コンゴウインコの羽の青は、色素の青じゃないよ。\n羽の細かな構造が青い光を散らすんだ。", "A macaw’s blue comes from tiny structures.\nThey scatter blue light in the feathers.", "El azul del guacamayo no viene de un pigmento.\nLa estructura de la pluma dispersa la luz azul.", "금강앵무의 파란색은 색소가 아니에요.\n깃털의 미세한 구조가 푸른빛을 흩뜨려요.", "金剛鸚鵡的藍色並非來自藍色色素。\n羽毛的細微結構會散射藍光。", "金刚鹦鹉的蓝色并非来自蓝色色素。\n羽毛的细微结构会散射蓝光。"],
      "papu-VE-travel": ["先住民の時代から続くトウモロコシ料理だよ。\n丸く平たく焼き、切れ目に具を詰めるんだ。", "Arepas have Indigenous roots.\nGrill round corn cakes and split them to fill.", "La arepa tiene raíces indígenas.\nSe asa la masa de maíz y se abre para rellenarla.", "원주민에게서 전해진 옥수수 요리예요.\n둥글납작하게 구워 갈라서 속을 채워요.", "這道玉米餅源自原住民的飲食傳統。\n烤成扁圓形後，從側面切開填入餡料。", "这道玉米饼源自原住民的饮食传统。\n烤成扁圆形后，从侧面切开填入馅料。"],
      "papu-GY": ["ガイアナの国花は、大きな葉を浮かべる水草だよ。\n最初の夜は白い花が、次の夜には桃色になるよ。", "Guyana’s national flower opens white.\nOn its second night it turns pink.", "La flor nacional de Guyana se abre blanca.\nLa segunda noche se vuelve rosada.", "가이아나의 국화는 첫날 밤엔 하얗고\n다음 날 밤에는 분홍빛으로 변해요.", "蓋亞那的國花在第一晚綻放白花，\n到了第二晚，花瓣就變成粉紅色。", "圭亚那的国花在第一晚绽放白花，\n到了第二晚，花瓣就变成粉红色。"],
      "papu-GY-travel": ["熱帯雨林を流れるポタロ川にある滝だよ。\n水が一気に約226メートルも落ちるんだ。", "The Potaro River runs through rainforest.\nAt Kaieteur it plunges 226 m in one drop.", "El río Potaro atraviesa la selva.\nEn Kaieteur cae 226 m de un solo salto.", "열대 우림을 흐르는 포타로강의 폭포예요.\n물이 한 번에 약 226m나 떨어져요.", "波塔羅河流經熱帶雨林，\n在這裡一口氣垂直落下約226公尺。", "波塔罗河流经热带雨林，\n在这里一口气垂直落下约226公尺。"],
      "papu-SR": ["森の奥の村を結ぶ道は、川なんだ。\n大木の幹をくりぬいて丸木舟を作るよ。", "Rivers link villages deep in the forest.\nBoatbuilders hollow a single log for a canoe.", "Los ríos unen las aldeas de la selva.\nSe ahueca un solo tronco para hacer la canoa.", "숲속 마을을 잇는 길은 강이에요.\n큰 나무 한 그루를 파내 통나무배를 만들어요.", "河流連接著森林深處的村落。\n工匠挖空一整根樹幹，做成獨木舟。", "河流连接着森林深处的村落。\n工匠挖空一整根树干，做成独木舟。"],
      "papu-SR-travel": ["旧市街には、植民地時代の木の家が残るよ。\n欧州の建築様式と地元の木工技術が出合ったんだ。", "Old Paramaribo’s wooden houses combine\nEuropean designs with local craftsmanship.", "Las casas de madera de Paramaribo combinan\ndiseños europeos con carpintería local.", "파라마리보 구시가지의 목조 주택에는\n유럽식 설계와 현지 목공 기술이 어우러져요.", "帕拉馬里博老城的木造房屋，\n融合了歐洲建築風格和當地木工技術。", "帕拉马里博老城的木造房屋，\n融合了欧洲建筑风格和当地木工技术。"],
      "papu-GF": ["フランス領ギアナの砂浜は産卵場所のひとつ。\n母ガメは後ろ足で砂を掘り、卵を産むよ。", "Green turtles nest on Guiana’s beaches.\nMothers dig egg chambers with rear flippers.", "En las playas de Guayana Francesa, las tortugas\nverdes cavan el nido con las aletas traseras.", "프랑스령 기아나의 해변에서 어미 거북은\n뒷지느러미로 모래를 파고 알을 낳아요.", "法屬圭亞那的海灘是綠蠵龜的產卵地。\n母龜用後鰭挖出沙坑，再產下龜卵。", "法属圭亚那的海滩是绿蠵龟的产卵地。\n母龟用后鳍挖出沙坑，再产下龟卵。"],
      "papu-GF-travel": ["クールーの宇宙基地は赤道のすぐ近く。\n東に打ち上げると地球の自転が後押しするよ。", "Kourou lies close to the equator.\nEarth’s spin gives eastbound rockets a boost.", "Kurú está cerca del ecuador.\nLa rotación terrestre impulsa los vuelos al este.", "쿠루 우주 기지는 적도 가까이에 있어요.\n동쪽으로 쏘면 지구 자전의 도움을 받아요.", "庫魯太空中心靠近赤道，\n向東發射火箭能借助地球自轉的力量。", "库鲁太空中心靠近赤道，\n向东发射火箭能借助地球自转的力量。"],
      "papu-EC": ["ガラパゴス諸島で見られる鳥だよ。\n青い足を片方ずつ高く上げて相手に見せるんだ。", "In the Galápagos, blue-footed boobies court\nby lifting one bright blue foot at a time.", "En las Galápagos, el piquero de patas azules\ncorteja alzando una pata y luego la otra.", "갈라파고스의 푸른발얼가니새는 구애할 때\n파란 발을 한쪽씩 높이 들어 보여 줘요.", "加拉巴哥群島的藍腳鰹鳥求偶時，\n會輪流高抬雙腳，展示鮮豔的藍色。", "加拉巴哥群岛的蓝脚鲣鸟求偶时，\n会轮流高擡双脚，展示鲜艳的蓝色。"],
      "papu-EC-travel": ["国名のエクアドルはスペイン語で「赤道」。\n記念碑は18世紀の測量隊の功績をたたえているよ。", "Ecuador means “equator” in Spanish.\nThe monument honours an 18th-century survey.", "Ecuador debe su nombre a la línea ecuatorial.\nEl monumento recuerda la misión del siglo XVIII.", "에콰도르는 스페인어로 적도라는 뜻이에요.\n기념비는 18세기 측량대의 업적을 기려요.", "厄瓜多在西班牙語中意為赤道。\n紀念碑表揚了18世紀測量隊的貢獻。", "厄瓜多尔在西班牙语中意为赤道。\n纪念碑表扬了18世纪测量队的贡献。"],
      "papu-EC-morpho": ["アマゾンで見つけた青い宝石！\n光の当たる角度で羽の色が変わるんだよ！", "A blue jewel I found in the Amazon!\nIts wings shift colour as the light changes angle.", "¡Una joya azul que encontré en la Amazonía!\nSus alas cambian de color según el ángulo de la luz.", "아마존에서 발견한 푸른 보석이에요!\n빛이 비치는 각도에 따라 날개 색이 달라져요.", "我在亞馬遜找到的藍寶石！\n光線角度一變，翅膀的顏色也會變喔！", "我在亚马孙找到的蓝宝石！\n光线角度一变，翅膀的颜色也会变哦！"],
      "papu-PE": ["アンデスでは昔からアルパカを飼ってきたよ。\n柔らかな毛を紡ぎ、暖かい布を織るんだ。", "Andean herders have long raised alpacas.\nTheir soft fleece is spun and woven into cloth.", "En los Andes se crían alpacas desde hace siglos.\nSe hila su fibra suave para tejer ropa de abrigo.", "안데스에서는 오래전부터 알파카를 길러\n부드러운 털로 실을 잣고 천을 짰어요.", "安地斯山區很早就有人飼養羊駝。\n人們將柔軟的毛紡成線，再織成保暖的布。", "安地斯山区很早就有人饲养羊驼。\n人们将柔软的毛纺成线，再织成保暖的布。"],
      "papu-PE-travel": ["15世紀、インカの人々が山の尾根に築いたよ。\n石をぴたりと合わせ、すき間のない壁を造ったんだ。", "The Inca built this mountain site in the 1400s.\nMany stones fit together without mortar.", "Los incas la levantaron en el siglo XV.\nMuchas piedras encajan sin usar mortero.", "15세기에 잉카인들이 산등성이에 지었어요.\n돌을 정교하게 맞춰 벽을 쌓았어요.", "15世紀，印加人在山脊上建城。\n許多石牆不用灰漿，石塊也能緊密咬合。", "15世纪，印加人在山脊上建城。\n许多石墙不用灰浆，石块也能紧密咬合。"],
      "papu-BR": ["オオハシのくちばしには血管がいっぱい。\n暑いときは血流を増やして熱を逃がすよ。", "A toucan’s bill is full of blood vessels.\nMore blood flows through it to shed heat.", "El pico del tucán tiene muchos vasos sanguíneos.\nCon calor, aumenta el flujo para enfriarse.", "큰부리새의 부리에는 혈관이 많아요.\n더울 때는 피를 더 많이 보내 열을 식혀요.", "巨嘴鳥的喙裡布滿血管。\n天熱時，牠會增加流到喙部的血液來散熱。", "巨嘴鸟的喙里布满血管。\n天热时，牠会增加流到喙部的血液来散热。"],
      "papu-BR-travel": ["サンバのリズムを刻む手で持つ太鼓だよ。\n皮をたたき、手首を返して金属の小皿を鳴らすよ。", "This hand drum keeps time in samba.\nTap the skin and twist your wrist to jingle.", "El pandeiro marca el ritmo de la samba.\nSe golpea el parche y se agitan las sonajas.", "삼바의 장단을 맞추는 손북이에요.\n가죽을 두드리고 손목을 돌려 쇳조각을 울려요.", "這種手鼓為森巴舞打拍子。\n手指敲鼓面，手腕轉動時金屬片便會響。", "这种手鼓为森巴舞打拍子。\n手指敲鼓面，手腕转动时金属片便会响。"],
      "papu-BR-coffee": ["豆はコーヒーの赤い実の中にある種だよ。\nブラジルでは実を丸ごと天日で干す方法もあるよ。", "Coffee beans are seeds inside a fruit.\nSome Brazilian growers sun-dry the fruit whole.", "El grano es la semilla del fruto del café.\nEn Brasil también se seca el fruto entero al sol.", "커피콩은 커피 열매 안의 씨앗이에요.\n브라질에서는 열매를 통째로 햇볕에 말리기도 해요.", "咖啡豆其實是果實裡的種子。\n巴西有些農家把整顆咖啡果放在陽光下曬乾。", "咖啡豆其实是果实里的种子。\n巴西有些农家把整颗咖啡果放在阳光下晒干。"],
      "papu-BO": ["アンデスの高地で寒さをしのぐ帽子だよ。\n耳あてまで編み込み、あごの下でひもを結ぶんだ。", "A chullo keeps out the Andean cold.\nIts knitted earflaps tie under the chin.", "El chullo protege del frío de los Andes.\nSus orejeras se atan bajo la barbilla.", "안데스 고원의 추위를 막아 주는 모자예요.\n귀덮개까지 떠서 턱 밑에 끈을 묶어요.", "這種帽子能抵擋安地斯高原的寒風。\n織出護耳後，再把帶子繫在下巴下方。", "这种帽子能抵挡安地斯高原的寒风。\n织出护耳后，再把带子系在下巴下方。"],
      "papu-BO-travel": ["大昔の湖が干上がり、白い塩の大地が残ったよ。\n雨で浅く水がたまると、空を映す鏡になるんだ。", "Ancient lakes dried up and left a salt flat.\nA thin layer of rainwater mirrors the sky.", "Antiguos lagos se secaron y dejaron el salar.\nUna fina capa de agua refleja el cielo.", "옛 호수가 말라 하얀 소금 평원이 남았어요.\n빗물이 얕게 고이면 하늘을 비추는 거울이 돼요.", "古代湖泊乾涸後留下白色鹽原。\n雨水積成薄薄一層，就像鏡子映出天空。", "古代湖泊干涸后留下白色盐原。\n雨水积成薄薄一层，就像镜子映出天空。"],
      "papu-PY": ["名前はグアラニー語で「クモの巣」の意味。\n放射状に張った糸に、針で模様をかがるよ。", "Ñandutí means “spiderweb” in Guaraní.\nLacemakers stitch patterns over radial threads.", "Ñandutí significa «tela de araña» en guaraní.\nSe borda sobre hilos radiales.", "과라니어로 거미줄이라는 뜻이에요.\n방사형으로 펼친 실에 바늘로 무늬를 놓아요.", "名字在瓜拉尼語中意為蜘蛛網。\n工匠沿著放射狀的底線，用針繡出花紋。", "名字在瓜拉尼语中意为蜘蛛网。\n工匠沿着放射状的底线，用针绣出花纹。"],
      "papu-PY-travel": ["キャッサバの根から取ったでんぷんに、\nチーズや卵を混ぜ、輪の形にして焼くパンだよ。", "Mix cassava starch with cheese and eggs.\nShape the dough into rings and bake.", "Lleva almidón de mandioca, queso y huevo.\nSe forman aros y se hornean.", "카사바 뿌리의 전분에 치즈와 달걀을 섞어\n고리 모양으로 빚은 뒤 구워요.", "把樹薯澱粉、起司和雞蛋揉成麵糰，\n再捏成圓環，放進烤箱烘烤。", "把树薯淀粉、起司和鸡蛋揉成面团，\n再捏成圆环，放进烤箱烘烤。"],
      "papu-CL": ["チリのアンデス山脈で採れる青い石だよ。\n夜空の星のような金色の粒は、黄鉄鉱なんだ。", "Chile’s Andes yield deep blue lapis lazuli.\nThe gold flecks are tiny grains of pyrite.", "En los Andes chilenos se extrae lapislázuli.\nSus puntos dorados son granos de pirita.", "칠레 안데스산맥에서 나는 푸른 돌이에요.\n별처럼 반짝이는 금빛 알갱이는 황철석이에요.", "智利的安地斯山脈出產青金石。\n石頭裡像星星一樣的金色斑點是黃鐵礦。", "智利的安地斯山脉出产青金石。\n石头里像星星一样的金色斑点是黄铁矿。"],
      "papu-CL-travel": ["ラパ・ヌイ島の人々が祖先を表した石像だよ。\n多くは火山灰が固まった岩を彫って作られたよ。", "Moai honour Rapa Nui ancestors.\nMost were carved from hardened volcanic ash.", "Los moáis representan a los ancestros.\nLa mayoría se talló en toba volcánica.", "라파누이 사람들이 조상을 기려 만든 석상이에요.\n대부분 화산재가 굳은 암석을 깎아 만들었어요.", "拉帕努伊人雕刻石像來紀念祖先。\n多數石像用火山灰凝固而成的岩石雕成。", "拉帕努伊人雕刻石像来纪念祖先。\n多数石像用火山灰凝固而成的岩石雕成。"],
      "papu-AR": ["ひょうたんを乾かし、中をくりぬいて器にするよ。\n茶葉をこす穴のついたストローで飲むんだ。", "A dried, hollow gourd becomes a mate cup.\nA filter in the straw keeps out the leaves.", "Se seca y vacía una calabaza para hacer el mate.\nLa bombilla filtra las hojas al beber.", "박을 말리고 속을 파내 잔을 만들어요.\n거름망이 달린 빨대로 찻잎을 걸러 마셔요.", "把葫蘆曬乾挖空，做成馬黛茶杯。\n用末端有濾孔的吸管喝，就能濾掉茶葉。", "把葫芦晒干挖空，做成马黛茶杯。\n用末端有滤孔的吸管喝，就能滤掉茶叶。"],
      "papu-AR-travel": ["ドイツ生まれの楽器が海を渡り、タンゴの主役に。\n蛇腹を押し引きすると、空気で金属の舌が震えるよ。", "Born in Germany, it became a voice of tango.\nAir from the bellows vibrates metal reeds.", "Nació en Alemania y se hizo parte del tango.\nEl aire del fuelle hace vibrar lengüetas metálicas.", "독일에서 태어나 탱고를 대표하는 악기가 됐어요.\n풀무의 바람이 금속 떨림판을 울려요.", "這件樂器從德國傳來，成了探戈的主角。\n推拉風箱，氣流就會帶動金屬簧片振動。", "这件乐器从德国传来，成了探戈的主角。\n推拉风箱，气流就会带动金属簧片振动。"],
      "papu-UY": ["牛乳と砂糖を煮詰めたクリームを、\n丸い焼き菓子で挟むよ。チョコで包むことも！", "Milk and sugar cook down into dulce de leche.\nSpread it between two biscuits.", "Se cuecen leche y azúcar a fuego lento.\nEl dulce de leche se pone entre dos tapas.", "우유와 설탕을 졸여 만든 크림을 과자 사이에 넣고\n겉에 초콜릿을 입히기도 해요.", "把牛奶和糖熬成牛奶糖醬，夾在兩片餅乾中間，\n有時還會裹上一層巧克力。", "把牛奶和糖熬成牛奶糖酱，夹在两片饼干中间，\n有时还会裹上一层巧克力。"],
      "papu-UY-travel": ["1930年、初のサッカーＷ杯が開かれたよ。\n首都での決勝で、地元ウルグアイが初代王者に！", "Uruguay hosted the first World Cup in 1930.\nThe home team won the final in Montevideo.", "Uruguay organizó el primer Mundial en 1930.\nGanó la final en Montevideo.", "1930년 첫 월드컵이 우루과이에서 열렸어요.\n수도에서 열린 결승에서 개최국이 우승했어요.", "1930年，烏拉圭主辦首屆世界盃足球賽。\n地主隊在首都贏得決賽，成為首屆冠軍！", "1930年，乌拉圭主办首届世界杯足球赛。\n地主队在首都赢得决赛，成为首届冠军！"],
      "papu-rare-hummingbird": ["花の前で羽を八の字に動かし、\n空中に止まって蜜を吸うよ。", "Its wings trace a figure eight.\nIt hovers to sip nectar.", "Sus alas dibujan un ocho.\nAsí flota para beber néctar.", "날개로 8자를 그리며 날아\n공중에 멈춰 꿀을 빨아요.", "雙翅劃出八字形，\n就能停在空中吸花蜜。", "双翅划出八字形，\n就能停在空中吸花蜜。"],
      "papu-rare-alpaca": ["アンデスで育てられてきたよ。\n毛は白や茶、黒など色とりどり。", "Raised high in the Andes,\nits fleece can be white, brown or black.", "Se cría en los Andes.\nSu lana puede ser blanca, parda o negra.", "안데스에서 길러 왔어요.\n털빛은 흰색, 갈색, 검은색 등 다양해요.", "羊駝在安地斯高原長大，\n毛色有白、棕、黑等多種。", "羊驼在安地斯高原长大，\n毛色有白、棕、黑等多种。"],
      "papu-rare-inti": ["インカの太陽神の名はインティ。\nクスコでは今も太陽祭を開くよ。", "Inti was the Inca sun god.\nCusco still holds a festival in his honour.", "Inti era el dios solar inca.\nCusco aún celebra el Inti Raymi.", "잉카의 태양신은 인티예요.\n쿠스코에서는 지금도 태양제를 열어요.", "印加太陽神名叫因蒂。\n庫斯科至今仍舉辦太陽祭。", "印加太阳神名叫因蒂。\n库斯科至今仍举办太阳祭。"],

      "muse-AK-travel": ["1925年、雪に閉ざされたノームへ。犬ぞりのリレーで血清を届けたよ。","In 1925, dog teams relayed serum to snowbound Nome.","En 1925, trineos de perros llevaron suero a Nome.","1925년 개썰매가 릴레이로 놈에 혈청을 전했어요.","1925年，狗拉雪橇接力把血清送到諾姆。","1925年，狗拉雪橇接力把血清送到诺姆。"],
      "muse-AL-travel": ["1959年に州花になったツバキ。冬の庭をピンクや赤に染めるよ。","This winter bloomer became the state flower in 1959.","Esta flor de invierno es la flor estatal desde 1959.","1959년 주화로 지정된 겨울꽃이에요.","這朵冬花在1959年成為州花。","这朵冬花在1959年成为州花。"],
      "muse-AR-travel": ["ダイヤモンド・クレーター州立公園では、自分で掘り当てた宝石を持ち帰れるよ。","At Crater of Diamonds State Park, finders keep their gems.","En el parque Cráter de Diamantes puedes quedarte con las gemas que halles.","다이아몬드 분화구 주립공원에서는 찾은 보석을 가져갈 수 있어요.","在鑽石坑州立公園，挖到的寶石可以帶回家。","在钻石坑州立公园，挖到的宝石可以带回家。"],
      "muse-AZ-travel": ["南西部の先住民が古くから大切にしてきた青緑の石。銀細工にもよく合うね。","Native peoples of the Southwest have prized turquoise for centuries.","Los pueblos indígenas del suroeste aprecian esta piedra desde hace siglos.","남서부 원주민들이 오랫동안 아껴 온 보석이에요.","西南部原住民族自古就珍愛這種藍綠色寶石。","西南部原住民族自古就珍爱这种蓝绿色宝石。"],
      "muse-CA-travel": ["1873年、サンフランシスコの商人とネバダの仕立屋が、ポケットを金具で補強する特許を取ったよ。","In 1873, Davis and Strauss patented rivets to reinforce work pants.","En 1873 Davis y Strauss patentaron los remaches para reforzar pantalones.","1873년 작업복 주머니를 금속 리벳으로 보강하는 특허가 나왔어요.","1873年，用金屬鉚釘加固工作褲口袋的設計取得專利。","1873年，用金属铆钉加固工作裤口袋的设计取得专利。"],
      "muse-CO-travel": ["銀鉱山の町だったアスペン。雪深い斜面が今はスキーヤーを呼び寄せるよ。","Aspen grew from a silver mining town into a ski resort.","Aspen pasó de la minería de plata al turismo de esquí.","은광 도시 애스펀이 스키 휴양지로 변했어요.","昔日的銀礦小鎮阿斯彭，如今是滑雪勝地。","昔日的银矿小镇阿斯彭，如今是滑雪胜地。"],
      "muse-CT-travel": ["グロトンで造られた潜水艦ノーチラス号。1958年、北極点の氷の下を通ったよ。","Groton-built Nautilus passed beneath the North Pole in 1958.","El Nautilus, construido en Groton, pasó bajo el Polo Norte en 1958.","그로턴에서 만든 노틸러스호는 1958년 북극점 아래를 지났어요.","格羅頓建造的鸚鵡螺號在1958年穿過北極點下方。","格罗顿建造的鹦鹉螺号在1958年穿过北极点下方。"],
      "muse-DE-travel": ["独立戦争の兵士たちの愛称にもなった青いニワトリ。今は州の鳥だよ。","A Revolutionary War nickname lives on in the state bird, the Blue Hen.","El apodo de soldados de la Independencia perdura en el ave estatal.","독립 전쟁 때 병사들의 별명이던 푸른 암탉은 지금 주의 새예요.","獨立戰爭時士兵的綽號，如今成了州鳥的名字。","独立战争时士兵的绰号，如今成了州鸟的名字。"],
      "muse-FL-travel": ["名前の由来はフロリダキーズ諸島。小さなライムの酸味と練乳の甘さがぴったり！","Named for the Florida Keys, this pie pairs lime juice with condensed milk.","Lleva el nombre de los Cayos y mezcla lima con leche condensada.","플로리다 키스 제도의 이름을 딴 라임과 연유 파이예요.","以佛羅里達群島命名，酸甜來自萊姆汁和煉乳。","以佛罗里达群岛命名，酸甜来自青柠汁和炼乳。"],
      "muse-GA-travel": ["害虫で綿花が大打撃を受けたころ、代わりの作物として落花生が広まったよ。","When boll weevils ravaged cotton, more farmers turned to peanuts.","Al dañarse el algodón por el picudo, muchos cultivaron cacahuetes.","해충이 목화를 망치자 땅콩을 심는 농가가 늘었어요.","棉田遭蟲害後，許多農民改種花生。","棉田遭虫害后，许多农民改种花生。"],
      "muse-HI-travel": ["19世紀にポルトガルからの移民が持ち込んだ小さな弦楽器がルーツだよ。","It grew from small string instruments brought by Portuguese immigrants in the 1800s.","Nació de instrumentos de cuerda que trajeron inmigrantes portugueses en el siglo XIX.","19세기 포르투갈 이민자들이 가져온 현악기에서 유래했어요.","源自19世紀葡萄牙移民帶來的小型弦樂器。","源自19世纪葡萄牙移民带来的小型弦乐器。"],
      "muse-IA-travel": ["とうもろこし畑が広がるアイオワ。ウォータールーでは100年以上もトラクターを造っているよ。","Waterloo has built tractors for over a century in the Corn Belt.","Waterloo lleva más de un siglo fabricando tractores.","옥수수 지대의 워털루에서는 100년 넘게 트랙터를 만들었어요.","滑鐵盧市製造農用曳引機已有百年歷史。","滑铁卢市制造农用拖拉机已有百年历史。"],
      "muse-ID-travel": ["アイダホ北部で採れる州の宝石。丸く磨くと、中の細い結晶が星形の光を描くよ。","Tiny mineral needles create a star of light on this polished state gem.","Diminutas agujas minerales dibujan una estrella de luz en la gema pulida.","보석 속 가느다란 결정이 별 모양으로 빛을 반사해요.","寶石裡的細針狀晶體映出星形光芒。","宝石里的细针状晶体映出星形光芒。"],
      "muse-IL-travel": ["1871年の大火から復興したシカゴ。鉄の骨組みで高く建てる技術が発達したよ。","After the 1871 fire, Chicago pioneered metal-framed high-rises.","Tras el incendio de 1871, Chicago innovó con edificios de estructura metálica.","1871년 대화재 뒤 시카고에서 금속 골조 고층 건물이 발달했어요.","1871年大火後，芝加哥發展出金屬骨架高樓。","1871年大火后，芝加哥发展出金属骨架高楼。"],
      "muse-IN-travel": ["1911年に始まった自動車レース、インディ500。白黒の旗がゴールの合図！","The Indy 500 began in 1911. This flag signals the finish.","Las 500 Millas de Indianápolis nacieron en 1911. Esta bandera marca la meta.","1911년 시작한 인디 500에서 결승을 알리는 깃발이에요.","印第安納波利斯500大賽始於1911年，方格旗代表完賽。","印第安纳波利斯500大赛始于1911年，方格旗代表完赛。"],
      "muse-KS-travel": ["大草原に野生のひまわりが咲くカンザス。愛称は「ひまわりの州」だよ。","Wild prairie sunflowers gave Kansas its nickname, the Sunflower State.","Los girasoles de la pradera dieron a Kansas su apodo, Estado del Girasol.","초원의 야생 해바라기 덕분에 해바라기 주라 불려요.","草原上的野生向日葵讓這裡有了向日葵之州的美稱。","草原上的野生向日葵让这里有了向日葵之州的美称。"],
      "muse-LA-travel": ["ニューオーリンズの街を練り歩いたブラスバンド。その響きもジャズのルーツだよ。","New Orleans brass band parades helped shape jazz.","Las bandas de los desfiles de Nueva Orleans ayudaron a dar forma al jazz.","뉴올리언스 거리의 금관악대도 재즈의 뿌리예요.","紐奧良街頭的銅管樂隊也是爵士樂的源頭之一。","新奥尔良街头的铜管乐队也是爵士乐的源头之一。"],
      "muse-MA-travel": ["1797年にボストンで進水した帆船コンスティチューション号。今も港に浮かんでいるよ。","USS Constitution, launched in Boston in 1797, is still afloat.","La fragata Constitution, botada en Boston en 1797, aún flota.","1797년 보스턴에서 진수한 컨스티튜션호는 아직도 물에 떠 있어요.","1797年在波士頓下水的憲法號至今仍浮在水上。","1797年在波士顿下水的宪法号至今仍浮在水上。"],
      "muse-MD-travel": ["黒とオレンジの羽がボルチモア卿の紋章と同じ配色。そこから名前がついたよ。","Its black and orange feathers recall Lord Baltimore’s heraldic colors.","Su nombre alude al negro y naranja del escudo de lord Baltimore.","검정과 주황 깃털이 볼티모어 경의 문장 색을 닮아 붙은 이름이에요.","黑橙羽色像巴爾的摩勳爵的紋章，因此得名。","黑橙羽色像巴尔的摩勋爵的纹章，因此得名。"],
      "muse-ME-travel": ["岩礁が多く、霧に包まれるメインの海岸。灯台の光と霧笛が船を導いてきたよ。","Lights and foghorns have guided ships along Maine’s rocky coast.","Faros y sirenas han guiado barcos en la costa rocosa de Maine.","등대 불빛과 안개 신호가 메인주의 바위 해안에서 배를 이끌었어요.","燈光和霧笛一直為礁岩密布的緬因州海岸引航。","灯光和雾笛一直为礁岩密布的缅因州海岸引航。"],
      "muse-MI-travel": ["ミシガン湖が春の開花を遅らせ、霜から花を守るよ。酸味のある実はパイにぴったり！","Lake Michigan delays bloom, helping tart pie cherries escape spring frosts.","El lago retrasa la floración y protege las guindas de las heladas.","미시간호가 개화를 늦춰 파이용 체리꽃의 서리 피해를 줄여 줘요.","密西根湖讓花期延後，減少酸櫻桃的春霜損害。","密歇根湖让花期延后，减少酸樱桃的春霜损害。"],
      "muse-MN-travel": ["オジブウェの人々は白樺の皮で軽いカヌーを作り、湖から湖へ担いで運んだよ。","Ojibwe travelers carried light birchbark canoes between lakes.","Los ojibwe transportaban canoas de corteza de abedul entre lagos.","오지브웨 사람들은 가벼운 자작나무 껍질 카누를 메고 호수 사이를 오갔어요.","奧吉布韋人扛著輕巧的樺樹皮舟往來於湖泊之間。","奥吉布韦人扛着轻巧的桦树皮舟往来于湖泊之间。"],
      "muse-MO-travel": ["セントルイスはかつて西への旅の出発地。1965年に大きな銀色のアーチが完成したよ。","The arch was completed in 1965 in St. Louis, once a gateway to the West.","El arco se terminó en 1965 en San Luis, puerta al oeste.","서부로 가는 관문이던 세인트루이스에 1965년 아치가 세워졌어요.","聖路易曾是通往西部的門戶，大拱門於1965年落成。","圣路易斯曾是通往西部的门户，大拱门于1965年落成。"],
      "muse-MS-travel": ["綿畑の広がるデルタ地方。黒人音楽家が暮らしの喜びや悲しみをギターにのせて歌ったよ。","Black musicians in the Delta sang of everyday life to the sound of guitars.","Músicos negros del Delta cantaban su vida cotidiana con guitarra.","델타 지역 흑인 음악가들은 기타에 맞춰 일상의 희로애락을 노래했어요.","三角洲的黑人音樂家用吉他唱出生活的悲歡。","三角洲的黑人音乐家用吉他唱出生活的悲欢。"],
      "muse-MT-travel": ["モンタナ東部のヘルクリーク層では、ティラノサウルスやトリケラトプスが見つかっているよ。","Eastern Montana’s Hell Creek rocks hold fossils of T. rex and Triceratops.","En Hell Creek se hallaron fósiles de tiranosaurio y tricerátops.","헬크리크 지층에서 티라노사우루스와 트리케라톱스 화석이 나왔어요.","地獄溪地層出土過暴龍和三角龍化石。","地狱溪地层出土过霸王龙和三角龙化石。"],
      "muse-NC-travel": ["1903年、海辺の砂丘でライト兄弟が動力飛行に成功。最初の飛行はわずか12秒！","In 1903, the Wright brothers’ first powered flight here lasted 12 seconds.","En 1903 el primer vuelo a motor de los Wright duró 12 segundos.","1903년 라이트 형제의 첫 동력 비행은 12초였어요.","1903年，萊特兄弟首次動力飛行只飛了12秒！","1903年，莱特兄弟首次动力飞行只飞了12秒！"],
      "muse-ND-travel": ["北の大平原で育つ硬い小麦。粗くひいた黄色い粉がパスタのもとになるよ。","This hard northern plains wheat becomes golden semolina for pasta.","Este trigo de las llanuras del norte da la sémola para pasta.","북부 평원의 단단한 밀을 굵게 갈아 파스타를 만들어요.","北部平原的硬麥磨成金黃粗粉，用來製作義大利麵。","北部平原的硬麦磨成金黄粗粉，用来制作意大利面。"],
      "muse-NE-travel": ["春のプラット川に大集結！北へ渡る途中、浅瀬で夜を過ごすツルたちだよ。","In spring, migrating cranes roost in the shallows of the Platte River.","En primavera las grullas migratorias duermen en el río Platte.","봄이면 북상하는 두루미들이 플랫강 여울에서 밤을 보내요.","春天北遷的鶴群在普拉特河淺灘過夜。","春天北迁的鹤群在普拉特河浅滩过夜。"],
      "muse-NH-travel": ["秋のホワイト山地を彩るカエデ。日中は晴れて夜が冷えると、赤が鮮やかになるよ。","Sunny days and cool nights bring out red maples in the White Mountains.","Días soleados y noches frescas avivan el rojo de los arces.","화이트산맥의 단풍은 맑은 낮과 서늘한 밤에 더 붉어져요.","白山山脈日照足、夜晚涼，楓葉就更紅。","白山山脉日照足、夜晚凉，枫叶就更红。"],
      "muse-NJ-travel": ["1879年、メンロパークの研究所でエジソンたちは長く光る白熱電球を開発したよ。","In 1879 Edison’s Menlo Park team developed a long-lasting light bulb.","En 1879 el equipo de Edison logró una bombilla duradera en Menlo Park.","1879년 에디슨 연구팀이 멘로파크에서 오래 가는 전구를 개발했어요.","1879年，愛迪生團隊在門洛帕克研製出耐用的白熾燈。","1879年，爱迪生团队在门洛帕克研制出耐用的白炽灯。"],
      "muse-NM-travel": ["1972年、13機から始まったアルバカーキの気球祭。今では秋の空が気球でいっぱい！","Albuquerque’s balloon fiesta began in 1972 with just 13 balloons.","La fiesta de Albuquerque empezó con 13 globos en 1972.","앨버커키 열기구 축제는 1972년 13대로 시작했어요.","阿布奎基熱氣球節於1972年從13個氣球開始。","阿尔伯克基热气球节于1972年从13个气球开始。"],
      "muse-NV-travel": ["銀山でにぎわったネバダ。カーソンシティ造幣局の銀貨には「CC」の刻印があるよ。","Silver dollars from the Carson City Mint bear the letters CC.","Los dólares de plata de Carson City llevan las letras CC.","카슨시티 조폐국의 은화에는 CC가 새겨져 있어요.","卡森城鑄幣廠的銀幣印有CC字樣。","卡森城铸币厂的银币印有CC字样。"],
      "muse-NY-travel": ["1886年にお披露目されたフランスからの贈り物。銅の表面が年月をかけて緑に変わったよ。","France’s gift was unveiled in 1886. Its copper skin slowly turned green.","Este regalo francés se inauguró en 1886. Su cobre se volvió verde.","1886년 공개된 프랑스의 선물이에요. 구리 표면이 서서히 녹색이 됐어요.","1886年揭幕的法國贈禮，銅製外皮漸漸變綠。","1886年揭幕的法国赠礼，铜制外皮渐渐变绿。"],
      "muse-OH-travel": ["1969年に初めて月に降り立ったニール・アームストロングは、オハイオ州の生まれだよ。","Ohio-born Neil Armstrong became the first person to walk on the Moon in 1969.","Neil Armstrong nació en Ohio y en 1969 fue el primero en pisar la Luna.","1969년 달에 처음 발을 디딘 닐 암스트롱은 오하이오 출신이에요.","1969年首位踏上月球的阿姆斯壯出生於俄亥俄州。","1969年首位踏上月球的阿姆斯特朗出生于俄亥俄州。"],
      "muse-OK-travel": ["牛の群れを北へ追ったカウボーイ。高いかかとは足があぶみをすり抜けるのを防ぐよ。","On cattle drives, high heels helped keep feet from slipping through stirrups.","El tacón alto evitaba que el pie atravesara el estribo al arrear ganado.","높은 굽이 발이 등자 너머로 빠지는 걸 막아 줬어요.","牧牛時，高跟能防止腳滑穿馬鐙。","牧牛时，高跟能防止脚滑穿马镫。"],
      "muse-OR-travel": ["「バラの街」ポートランド。1907年に始まったバラ祭りでは花で飾った山車が走るよ。","Portland’s Rose Festival began in 1907 and features flower-covered floats.","Desde 1907 Portland celebra su festival de rosas con carrozas florales.","1907년 시작한 포틀랜드 장미 축제에는 꽃수레가 등장해요.","波特蘭玫瑰節始於1907年，花車遊行是重頭戲。","波特兰玫瑰节始于1907年，花车游行是重头戏。"],
      "muse-PA-travel": ["フィラデルフィアの鐘に刻まれた「自由」の言葉。奴隷制の廃止を求める人々の象徴になったよ。","The bell’s inscription about liberty made it a symbol for abolitionists.","Su inscripción sobre la libertad la convirtió en símbolo abolicionista.","자유를 새긴 이 종은 노예제 폐지 운동의 상징이 됐어요.","鐘上關於自由的銘文讓它成為廢奴運動的象徵。","钟上关于自由的铭文让它成为废奴运动的象征。"],
      "muse-RI-travel": ["港町ニューポートは1930年から1983年まで、ヨットのアメリカズカップの舞台だったよ。","Newport hosted the America’s Cup races from 1930 to 1983.","Newport acogió la Copa América de vela de 1930 a 1983.","뉴포트에서는 1930년부터 1983년까지 아메리카스컵이 열렸어요.","紐波特從1930年至1983年舉辦美洲盃帆船賽。","纽波特从1930年至1983年举办美洲杯帆船赛。"],
      "muse-SC-travel": ["18世紀の沿岸部で、奴隷にされた人々が葉から青い染料を作ったよ。米に次ぐ輸出品だったんだ。","Enslaved workers produced blue dye from green indigo leaves in the 1700s.","En el siglo XVIII personas esclavizadas producían tinte azul de hojas verdes.","18세기에 노예로 끌려온 사람들이 초록 잎으로 푸른 염료를 만들었어요.","18世紀，被奴役的人們從綠葉製出深藍染料。","18世纪，被奴役的人们从绿叶制出深蓝染料。"],
      "muse-SD-travel": ["1874年、ラコタの人々の聖地ブラックヒルズで金が見つかり、採掘者が押し寄せたよ。","An 1874 gold discovery drew miners to the Black Hills, sacred to the Lakota.","En 1874 el oro atrajo a mineros a las Colinas Negras, sagradas para los lakota.","1874년 라코타족의 성지 블랙힐스에서 금이 발견되자 광부들이 몰려왔어요.","1874年拉科塔人的聖地黑山發現黃金，引來大批礦工。","1874年拉科塔人的圣地黑山发现黄金，引来大批矿工。"],
      "muse-TN-travel": ["1925年、ナッシュビルで始まったラジオ番組が、カントリー音楽を遠くの町まで届けたよ。","A Nashville radio show launched in 1925 brought country music to distant towns.","En 1925 un programa de Nashville empezó a difundir música country por radio.","1925년 내슈빌의 라디오 방송이 컨트리 음악을 멀리 전했어요.","1925年開播的納許維爾廣播節目讓鄉村音樂傳遍遠方。","1925年开播的纳什维尔广播节目让乡村音乐传遍远方。"],
      "muse-TX-travel": ["広いつばが日差しを遮るよ。テキサスの牧畜文化にはメキシコの牧童の伝統が息づいているんだ。","Wide brims shade riders. Texas ranching owes much to Mexican vaqueros.","El ala ancha da sombra. Texas heredó tradiciones de los vaqueros mexicanos.","넓은 챙이 햇볕을 막아요. 텍사스에는 멕시코 목동의 전통이 남아 있어요.","寬帽簷能遮陽，德州牧牛文化傳承了墨西哥牧人的傳統。","宽帽檐能遮阳，得州牧牛文化传承了墨西哥牧人的传统。"],
      "muse-UT-travel": ["ユタの赤い砂岩に水がしみこみ、凍って割れ目が広がるよ。長い年月をかけて天然の門ができるんだ。","Water and ice widen cracks in sandstone, slowly shaping arches.","El agua y el hielo ensanchan las grietas de la arenisca y forman arcos.","물과 얼음이 사암의 틈을 넓혀 오랜 세월에 걸쳐 아치를 만들어요.","水和冰逐漸擴大砂岩裂縫，形成天然拱門。","水和冰逐渐扩大砂岩裂缝，形成天然拱门。"],
      "muse-VA-travel": ["1607年、英国の船がジェームズ川をさかのぼった時代。船乗りは磁針で方角を確かめたよ。","When English ships sailed up the James in 1607, sailors used magnetic compasses.","En 1607, época del viaje inglés por el río James, se usaban brújulas magnéticas.","영국 배가 제임스강을 거슬러 오른 1607년 무렵 선원들은 나침반을 썼어요.","1607年英船駛入詹姆斯河的年代，水手用磁針辨別方向。","1607年英国船驶入詹姆斯河的年代，水手用磁针辨别方向。"],
      "muse-VT-travel": ["1981年、バーリントンの街角の手押し車から、地元のテディベア作りの物語が始まったよ。","A Vermont teddy bear maker began selling bears from a Burlington cart in 1981.","En 1981 un artesano empezó a vender ositos en un carrito en Burlington.","1981년 벌링턴의 손수레에서 지역 곰 인형 판매가 시작됐어요.","1981年，當地熊偶工匠在伯靈頓用手推車賣起了熊偶。","1981年，当地玩具熊工匠在伯灵顿用手推车卖起了小熊。"],
      "muse-WA-travel": ["1971年、シアトルのパイクプレイス市場に開いた小さな豆の店が、世界に広がるチェーンに。","A bean shop opened at Pike Place Market in 1971 grew into a global coffee chain.","Una tienda de café de Pike Place de 1971 se convirtió en cadena mundial.","1971년 파이크 플레이스 시장에 연 원두 가게가 세계적인 체인이 됐어요.","1971年派克市場的小咖啡豆店，後來成了全球連鎖店。","1971年派克市场的小咖啡豆店，后来成了全球连锁店。"],
      "muse-WI-travel": ["かつては小麦の産地。19世紀後半に酪農へ切り替える農家が増え、チーズの名産地になったよ。","In the late 1800s, many wheat farmers switched to dairying, paving the way for cheese.","A fines del siglo XIX muchos cambiaron el trigo por la ganadería lechera.","19세기 후반 밀 농가가 낙농으로 전환하며 치즈 산지가 됐어요.","19世紀後期，許多麥農改養乳牛，帶動起司業。","19世纪后期，许多麦农改养奶牛，带动奶酪业。"],
      "muse-WV-travel": ["ガラス工場が集まった州。20世紀には機械で色とりどりのビー玉を大量に作ったよ。","In the 1900s, local glassworks used machines to mass-produce colorful marbles.","En el siglo XX las fábricas locales producían canicas de colores a máquina.","20세기 지역 유리 공장에서 기계로 알록달록한 구슬을 대량 생산했어요.","20世紀，當地玻璃廠用機器大量製造彩色彈珠。","20世纪，当地玻璃厂用机器大量制造彩色弹珠。"],
      "muse-WY-travel": ["イエローストーンの地下で熱せられた水。蒸気が一気に膨らむと熱湯が空高く噴き上がるよ。","Steam expands beneath Yellowstone, sending hot water high into the air.","El vapor se expande bajo Yellowstone y lanza agua caliente al aire.","옐로스톤 지하에서 수증기가 팽창하면 뜨거운 물이 솟구쳐요.","黃石公園地下的蒸氣膨脹，把熱水噴向高空。","黄石公园地下的蒸气膨胀，把热水喷向高空。"],
      "muse-AK": ["ブリストル湾に注ぐ川には、海で育った紅鮭が産卵のために帰ってくるよ。", "After growing at sea, these salmon swim upriver to spawn.", "Crece en el mar y remonta los ríos para desovar.", "바다에서 자라 알을 낳으러 강을 거슬러 올라요.", "在海裡長大，再逆流而上回到河裡產卵。", "在海里长大，再逆流而上回到河里产卵。"],
      "muse-AL": ["米国南部に自生するピーカン。先住民が古くから食べてきた、コクのある木の実だよ。", "A long shell hides a rich, buttery nut.", "La cáscara alargada esconde una nuez de sabor mantecoso.", "길쭉한 껍데기 안에 버터처럼 고소한 알맹이가 있어요.", "長長的硬殼裡藏著奶油般香濃的果仁。", "长长的硬壳里藏着奶油般香浓的果仁。"],
      "muse-AR": ["平らな土地と豊かな水に恵まれた東部。20世紀初めから稲作が広がったよ。", "Long-grain rice tends to stay separate when cooked.", "Los granos largos suelen quedar sueltos al cocerse.", "긴 쌀은 밥을 지어도 낟알이 잘 달라붙지 않아요.", "長粒米煮熟後容易粒粒分明。", "长粒米煮熟后容易粒粒分明。"],
      "muse-AZ": ["砂漠に育つウチワサボテン。先住民は昔から赤紫の実を食べてきたよ。", "The fruit grows along the edges of flat cactus pads.", "El fruto crece en los bordes planos del nopal.", "납작한 선인장 줄기 가장자리에 열매가 열려요.", "果實長在扁平仙人掌的邊緣。", "果实长在扁平仙人掌的边缘。"],
      "muse-CA": ["雨の少ない夏がぶどう作りにぴったり。セントラルバレーでは天日でレーズンにするよ。", "Drying grapes concentrates their sweetness into raisins.", "Al secar las uvas, el dulzor se concentra en las pasas.", "포도를 말리면 단맛이 진한 건포도가 돼요.", "葡萄曬乾後就成了甜味濃郁的葡萄乾。", "葡萄晒干后就成了甜味浓郁的葡萄干。"],
      "muse-CO": ["ロッキー山脈の冷たい川で人気の釣り魚。太平洋側から移されたマスだよ。", "Look for a shimmering pink stripe along each side.", "Luce una franja rosa brillante en cada costado.", "몸 옆에 무지개처럼 빛나는 분홍색 줄이 있어요.", "身體兩側有閃亮的粉紅色條紋。", "身体两侧有闪亮的粉红色条纹。"],
      "muse-CT": ["温かいロブスターに溶かしバター。冷たいマヨネーズ仕立てとはひと味違う地元流だよ。", "Warm lobster in melted butter fills a split roll.", "El pan se rellena de langosta caliente con mantequilla fundida.", "따뜻한 랍스터에 녹인 버터를 묻혀 빵에 넣어요.", "溫熱的龍蝦肉拌上融化的奶油，夾進麵包裡。", "温热的龙虾肉拌上融化的奶油，夹进面包里。"],
      "muse-DE": ["豚肉の切れ端と穀物の粉を固めた朝食。ドイツ系移民の食文化を受け継いでいるよ。", "Slices of a pork and cornmeal loaf are fried for breakfast.", "Se fríen rebanadas de cerdo y harina de maíz para desayunar.", "돼지고기와 옥수숫가루를 굳혀 얇게 썰고 구워 아침에 먹어요.", "豬肉和玉米粉煮成塊，切片煎香當早餐。", "猪肉和玉米粉煮成块，切片煎香当早餐。"],
      "muse-FL": ["スペイン人が持ち込んだかんきつ類。暖かな気候のもとで果樹園が広がったよ。", "Tiny pockets in the peel release fragrant oil as you peel it.", "Al pelarla, diminutas bolsas de la piel sueltan aceite aromático.", "껍질의 작은 주머니에서 향긋한 기름이 나와요.", "剝開時，果皮裡的小油囊會釋放香氣。", "剥开时，果皮里的小油囊会释放香气。"],
      "muse-GA": ["「桃の州」と呼ばれるジョージア。冷蔵貨車の普及で遠くの町にも桃が届くようになったよ。", "Fuzzy skin covers juicy flesh and a large pit.", "Bajo la piel aterciopelada hay pulpa jugosa y un gran hueso.", "보송한 껍질 안에 과즙 가득한 과육과 큰 씨가 있어요.", "絨毛下是多汁的果肉和大果核。", "绒毛下是多汁的果肉和大果核。"],
      "muse-HI": ["かつて農園で収穫した実を缶詰にして、海の向こうへハワイの味を届けたよ。", "The fruit grows in the center of a rosette of long leaves.", "La fruta crece en el centro de una roseta de hojas largas.", "땅에서 뻗은 긴 잎들 한가운데에 열매가 맺혀요.", "果實長在地面上伸展的長葉中央。", "果实长在地面上伸展的长叶中央。"],
      "muse-IA": ["広大な農地が広がるコーンベルトの中心。飼料や燃料になる品種もたくさん育てているよ。", "Each strand of corn silk leads to one kernel.", "Cada hebra de seda de maíz conecta con un grano.", "옥수수수염 한 가닥마다 낟알 하나가 연결돼요.", "每根玉米鬚都連著一粒玉米。", "每根玉米须都连着一粒玉米。"],
      "muse-ID": ["火山灰を含む土と昼夜の寒暖差。雨の少ない畑には川から水を引いて育てるよ。", "The part we eat is a swollen underground stem.", "Comemos un tallo que se engrosa bajo tierra.", "우리가 먹는 부분은 땅속에서 굵어진 줄기예요.", "我們吃的是地下膨大的莖。", "我们吃的是地下膨大的茎。"],
      "muse-IL": ["1940年代のシカゴで誕生。深い型に生地を敷き、チーズの上からトマトソースを重ねるよ。", "Chicago’s deep pan holds cheese under a layer of tomato sauce.", "En Chicago se hornea en molde hondo con la salsa sobre el queso.", "시카고에서는 깊은 틀에 치즈를 깔고 토마토소스를 올려요.", "芝加哥深盤披薩把番茄醬鋪在起司上面。", "芝加哥深盘披萨把番茄酱铺在起司上面。"],
      "muse-IN": ["果物が手に入らない季節にも、砂糖やクリームで焼けた家庭の味だよ。", "Sugar and cream make a silky pie filling.", "El azúcar y la nata forman un relleno sedoso.", "설탕과 크림으로 부드럽고 달콤한 속을 만들어요.", "糖與鮮奶油做成柔滑香甜的派餡。", "糖与鲜奶油做成柔滑香甜的派馅。"],
      "muse-KS": ["19世紀に移民が持ち込んだ冬小麦。秋にまいて冬を越し、初夏に収穫するよ。", "Grains from golden wheat heads are milled into bread flour.", "Los granos de las espigas doradas se muelen para hacer harina.", "황금빛 이삭의 낟알을 갈아 빵을 만들 밀가루를 얻어요.", "金黃麥穗裡的麥粒磨成粉就能做麵包。", "金黄麦穗里的麦粒磨成粉就能做面包。"],
      "muse-KY-bourbon": ["石灰岩の地層を通った水が湧くケンタッキー。鉄分の少ない水が蒸留所で重宝されたよ。", "This whiskey is made mostly from corn and aged in new oak barrels charred on the inside.", "Este whisky se elabora principalmente con maíz y se añeja en barricas nuevas de roble carbonizadas por dentro.", "옥수수를 주원료로 하는 위스키로, 안쪽을 불에 그을린 새 오크통에서 숙성해요.", "這種威士忌以玉米為主要原料，在內壁經過炭燒的全新橡木桶中熟成。", "这种威士忌以玉米为主要原料，在内壁经过炭烧的全新橡木桶中熟成。"],
      "muse-KY": ["ケンタッキー州コービンの道沿いの店で、サンダースが工夫を重ねた鶏料理だよ。", "Seasoned flour crisps up as the chicken fries.", "La harina especiada se vuelve crujiente al freír el pollo.", "향신료를 섞은 밀가루를 입혀 바삭하게 튀겨요.", "裹上加了香料的麵粉，炸出酥脆外皮。", "裹上加了香料的面粉，炸出酥脆外皮。"],
      "muse-LA": ["ルイジアナの煮込み料理。名前はアフリカの言葉でオクラを指す語に由来するという説があるよ。", "This thick meat or seafood stew is often served over rice.", "Este guiso espeso de carne o marisco suele servirse sobre arroz.", "고기나 해산물을 진하게 끓여 밥에 얹어 먹어요.", "肉或海鮮燉成濃湯，常淋在飯上吃。", "肉或海鲜炖成浓汤，常淋在饭上吃。"],
      "muse-MA": ["先住民が古くから利用した赤い実。実が浮く性質を生かして畑に水を張って収穫するよ。", "The berries float, so growers can flood the bog to gather them.", "Como flotan, se puede inundar el cultivo para recogerlas.", "열매가 물에 떠서 밭에 물을 채워 수확하기도 해요.", "果實會浮起來，所以可以在田裡放水採收。", "果实会浮起来，所以可以在田里放水采收。"],
      "muse-MD": ["チェサピーク湾のワタリガニ。オールのような後ろ脚で泳ぎ、地元の漁業を支えてきたよ。", "Chesapeake Bay blue crabs paddle with flat hind legs.", "El cangrejo azul de la bahía de Chesapeake rema con las patas traseras.", "체서피크만의 블루크랩은 뒷다리가 노처럼 납작해요.", "切薩皮克灣的藍蟹用槳狀的後腿游泳。", "切萨皮克湾的蓝蟹用桨状的后腿游泳。"],
      "muse-ME": ["岩場の多い冷たい海にかごを沈めて漁をするよ。海面の浮きの色は漁師ごとの目印！", "Its dark shell turns bright red when cooked.", "Su caparazón oscuro se vuelve rojo al cocerlo.", "어두운 껍데기가 익으면 선명한 빨간색으로 변해요.", "深色的外殼煮熟後變成鮮紅色。", "深色的外壳煮熟后变成鲜红色。"],
      "muse-MI": ["湖畔の町トラバースシティでは、さくらんぼの収穫を祝うお祭りが開かれるよ。", "Tart cherries give sweet pie fillings a tangy kick.", "Las cerezas ácidas dan un toque fresco a las tartas dulces.", "새콤한 체리가 달콤한 파이 속과 잘 어울려요.", "酸櫻桃很適合搭配甜甜的派餡。", "酸樱桃很适合搭配甜甜的派馅。"],
      "muse-MN": ["オジブウェの人々が大切にしてきた水辺の穀物。カヌーに穂を引き寄せて粒を落とすよ。", "These dark grains are seeds of a grass that grows in shallow water.", "Son semillas de una hierba que crece en aguas poco profundas.", "얕은 물에서 자라는 벼과 식물의 씨앗이에요.", "這是生長在淺水中的禾本科植物的種子。", "这是生长在浅水中的禾本科植物的种子。"],
      "muse-MO": ["セントルイス流はあばら肉を四角く整えるよ。焼き方に加えて切り方にも街の名がついたんだ。", "Slow cooking over wood smoke gives ribs a rich aroma.", "Las costillas se cocinan lentamente al humo de leña.", "갈비를 나무 연기로 향을 내며 천천히 익혀요.", "帶骨排肉用木煙慢烤，帶有濃郁香氣。", "带骨排肉用木烟慢烤，带有浓郁香气。"],
      "muse-MS": ["白い綿は種を包む繊維。19世紀の綿花栽培は奴隷にされた人々の労働に支えられていたよ。", "When a cotton boll opens, fluffy fibers around the seeds appear.", "Al abrirse la cápsula asoman las fibras que rodean las semillas.", "열매가 벌어지면 씨를 감싼 하얀 솜이 보여요.", "棉桃裂開後，包著種子的白色纖維就露出來了。", "棉桃裂开后，包着种子的白色纤维就露出来了。"],
      "muse-MT": ["山に自生する甘酸っぱい実。先住民は夏に摘んで乾かし、冬に備えたよ。", "These wild mountain berries flavor jams and ice cream.", "Estas bayas silvestres de montaña se usan en helados y mermeladas.", "산에서 자라는 작은 열매로 잼과 아이스크림을 만들어요.", "山裡的野生小莓果常用來做果醬和冰淇淋。", "山里的野生小莓果常用来做果酱和冰淇淋。"],
      "muse-NC": ["東部の水はけのよい砂まじりの土で、太った根が育つよ。州の野菜にも選ばれたんだ。", "The edible root swells as it stores nutrients.", "Comemos la raíz que engorda al almacenar nutrientes.", "양분을 저장해 굵어진 뿌리를 먹어요.", "我們吃的是儲存養分後變粗的根。", "我们吃的是储存养分后变粗的根。"],
      "muse-ND": ["大平原に広がるひまわり畑。種はおやつになるほか、油をしぼるためにも育てるよ。", "One big sunflower head is made of many tiny flowers.", "Lo que parece una sola flor reúne muchas flores diminutas.", "큰 꽃 한 송이처럼 보이지만 작은 꽃이 모여 있어요.", "看似一朵大花，其實是許多小花聚在一起。", "看似一朵大花，其实是许多小花聚在一起。"],
      "muse-NE": ["大平原で育つ牛と鉄道が結びつき、オマハは家畜の取引と食肉加工で栄えたよ。", "Searing the surface gives steak a savory crust.", "Al dorar la carne a fuego fuerte se forma una costra sabrosa.", "센 불로 겉을 구우면 고소한 풍미가 나요.", "大火煎出焦褐色的表面，帶來濃郁香氣。", "大火煎出焦褐色的表面，带来浓郁香气。"],
      "muse-NH": ["北米で先住民が育ててきた作物。州の小学生たちの働きかけで州の果物に選ばれたよ。", "In autumn, hollow pumpkins become carved lanterns.", "En otoño se vacían y se tallan para hacer faroles.", "가을에는 속을 파내고 얼굴을 새겨 등을 만들어요.", "秋天會挖空南瓜，刻上表情做成燈籠。", "秋天会挖空南瓜，刻上表情做成灯笼。"],
      "muse-NJ": ["大都市の市場に野菜を届けてきた「庭園の州」。夏は完熟トマトの出番だよ。", "Cut one open to see tiny seeds nestled in jelly.", "Al abrirlo se ven semillas pequeñas rodeadas de gelatina.", "잘라 보면 젤리 같은 부분에 작은 씨가 보여요.", "切開後，能看到果凍般的果肉包著小種子。", "切开后，能看到果冻般的果肉包着小种子。"],
      "muse-NM": ["ハッチ周辺の名物。収穫の季節になると、青唐辛子を直火であぶる香りが街に広がるよ。", "Fire-roasting blisters the skins and brings out a smoky aroma.", "Al asarlos al fuego, la piel se ampolla y surge un aroma ahumado.", "직화로 구우면 껍질이 부풀고 불향이 나요.", "用火烤青辣椒，表皮會起泡，散出煙燻香。", "用火烤青辣椒，表皮会起泡，散出烟熏香。"],
      "muse-NV": ["砂漠のラスベガスで人気を集めた海の幸。カジノがお客を呼ぶために安く出したんだ。", "Chilled shrimp meet a tangy red dipping sauce.", "Se sirven camarones fríos con una salsa roja picante.", "차가운 새우에 매콤한 빨간 소스를 곁들이는 전채예요.", "冰涼的蝦配上微辣的紅色沾醬，是一道前菜。", "冰凉的虾配上微辣的红色沾酱，是一道前菜。"],
      "muse-NY": ["19世紀、ドイツ系移民が広めたソーセージ。パンにはさんで街角の屋台の定番になったよ。", "New York street carts offer toppings like mustard and sauerkraut.", "En Nueva York se le añade mostaza o col fermentada.", "뉴욕 노점에서는 겨자나 양배추 절임을 올려 줘요.", "紐約攤車上可搭配芥末醬或酸菜。", "纽约摊车上可搭配芥末酱或酸菜。"],
      "muse-OH": ["チョコを一部だけかけずに残すと、州の木「オハイオトチノキ」の実にそっくり！", "A dip in chocolate makes peanut butter balls look like buckeye seeds.", "Las bolitas de crema de cacahuete con chocolate imitan semillas de castaño de Ohio.", "땅콩버터 공에 초콜릿을 입혀 칠엽수 열매를 닮게 만들어요.", "花生醬球裹上巧克力，模仿七葉樹種子的樣子。", "花生酱球裹上巧克力，模仿七叶树种子的样子。"],
      "muse-OK": ["肉に薄切り玉ねぎを押しつけて焼くよ。少ない肉でお腹を満たすための工夫といわれるよ。", "Thin onion slices are pressed into the beef as it cooks.", "Se aplastan finas rodajas de cebolla contra la carne al cocinarla.", "얇게 썬 양파를 소고기 패티에 꾹 눌러 함께 구워요.", "把薄洋蔥片壓進牛肉餅裡一起煎。", "把薄洋葱片压进牛肉饼里一起煎。"],
      "muse-OR": ["フッド川流域は洋梨の産地。木から収穫したあとに追熟させて、とろける食感にするよ。", "Pears can soften and ripen after picking.", "Las peras siguen madurando y se ablandan después de la cosecha.", "수확한 뒤에도 점점 부드럽게 익어요.", "西洋梨採收後還會慢慢變軟成熟。", "西洋梨采收后还会慢慢变软成熟。"],
      "muse-PA": ["ドイツ系移民が伝えた結び目の形のパン。フィラデルフィアではやわらかいタイプが人気だよ。", "A rope of dough is twisted into a knot and sprinkled with coarse salt.", "Se anuda una tira de masa y se espolvorea con sal gruesa.", "긴 반죽을 매듭처럼 꼬아 굵은 소금을 뿌려 구워요.", "長麵糰打成結，撒上粗鹽再烤。", "长面团打成结，撒上粗盐再烤。"],
      "muse-RI": ["コーヒーシロップを牛乳に混ぜる地元の味。1993年に州の公式飲料になったよ。", "Sweet coffee syrup stirred into cold milk makes this drink.", "Se prepara mezclando leche fría con jarabe dulce de café.", "찬 우유에 달콤한 커피 시럽을 섞은 음료예요.", "在冰牛奶裡拌入香甜的咖啡糖漿。", "在冰牛奶里拌入香甜的咖啡糖浆。"],
      "muse-SC": ["ドイツ系移民の食文化の影響といわれる黄色いソース。酸味が豚肉によく合うよ。", "Yellow mustard gives this tangy sauce its golden color.", "La mostaza amarilla da a esta salsa ácida su color dorado.", "노란 겨자가 황금빛과 산뜻한 신맛을 내요.", "黃芥末讓醬汁呈金黃色，帶著清爽酸味。", "黄芥末让酱汁呈金黄色，带着清爽酸味。"],
      "muse-SD": ["サウスダコタ南東部に移民が伝えたといわれる肉料理。角切りにして揚げ、串でつまむよ。", "Bite-size fried meat cubes are eaten with skewers or toothpicks.", "Se comen dados de carne frita con brochetas o palillos.", "한입 크기로 깍둑썰어 튀긴 고기를 꼬치로 먹어요.", "肉切成小方塊油炸，用竹籤或牙籤吃。", "肉切成小方块油炸，用竹签或牙签吃。"],
      "muse-TN": ["ナッシュビルの黒人家庭から広まった辛いチキン。揚げた衣に唐辛子入りの油を塗るよ。", "Spicy chili oil coats crunchy fried chicken.", "El pollo frito se cubre con aceite picante de chile.", "튀긴 닭에 매운 고추기름을 입혀요.", "酥炸雞肉裹上火辣的辣椒油。", "酥炸鸡肉裹上火辣的辣椒油。"],
      "muse-TX": ["中部ではドイツ系やチェコ系移民の精肉店が燻製文化を育てたよ。胸肉をじっくりいぶすんだ。", "Hours of gentle smoking tenderize this cut of beef chest.", "El pecho de res se ahúma a fuego lento durante horas.", "소의 가슴살을 낮은 온도에서 몇 시간씩 훈연해요.", "牛胸肉在低溫下煙燻數小時，變得柔嫩。", "牛胸肉在低温下烟熏数小时，变得柔嫩。"],
      "muse-UT": ["州の紋章にある蜂の巣は勤勉のしるし。開拓者たちはミツバチの働きぶりをお手本にしたよ。", "Honey varies in color and aroma with the flowers bees visit.", "El color y el aroma de la miel dependen de las flores que visitan las abejas.", "벌이 찾는 꽃에 따라 꿀의 색과 향이 달라져요.", "蜜蜂採的花不同，蜂蜜的顏色和香氣也不同。", "蜜蜂采的花不同，蜂蜜的颜色和香气也不同。"],
      "muse-VA": ["19世紀、ピーターズバーグは落花生の集散地に。鉄道に乗って各地へ運ばれたよ。", "The flowers bloom above ground, but the pods grow underground.", "Las flores brotan al aire libre, pero las vainas crecen bajo tierra.", "꽃은 땅 위에 피지만 꼬투리는 땅속에서 자라요.", "花開在地面上，豆莢卻長在土裡。", "花开在地面上，豆荚却长在土里。"],
      "muse-VT": ["先住民から受け継がれた春の味。夜に凍り、昼に解けるころカエデの樹液を集めるよ。", "Boiling down maple sap turns it into sweet syrup.", "La savia del arce se hierve hasta obtener un jarabe dulce.", "단풍나무 수액을 졸여 달콤한 시럽을 만들어요.", "把楓樹的樹液熬煮濃縮，就成了楓糖漿。", "把枫树的树液熬煮浓缩，就成了枫糖浆。"],
      "muse-WA": ["山脈の東は晴れの日が多い土地。川の水を果樹園に引き、りんごの大産地になったよ。", "Slice an apple across the middle to see a star of seed chambers.", "Al cortarla de lado se ve una estrella formada por las cavidades de semillas.", "사과를 가로로 자르면 씨방이 별 모양이에요.", "把蘋果橫切，種子的小房間排成星形。", "把苹果横切，种子的小房间排成星形。"],
      "muse-WI": ["移民が伝えたチーズ作り。できたてのチーズカードをかむとキュッと音がするよ。", "Fresh cheese curds squeak against your teeth.", "La cuajada fresca de queso chirría entre los dientes.", "갓 만든 치즈 커드는 씹으면 뽀드득 소리가 나요.", "新鮮的乳酪凝塊咬起來會吱吱響。", "新鲜的乳酪凝块咬起来会吱吱响。"],
      "muse-WV": ["炭鉱で働く人の昼食から広まったパン。中にペパロニが入っていて片手で食べられるよ。", "Bread dough is baked around spicy cured sausage.", "Se hornea una salchicha curada y picante envuelta en masa de pan.", "매콤한 소시지를 빵 반죽으로 감싸 구워요.", "用麵糰包住香辣的腸，再一起烤熟。", "用面团包住香辣的肠，再一起烤熟。"],
      "muse-WY": ["乱獲で激減したバイソン。イエローストーンには野生の群れが生き残ったよ。", "Look for the bison’s high shoulder hump and shaggy beard.", "Fíjate en la joroba sobre los hombros y en la barba del bisonte.", "어깨의 큰 혹과 긴 턱수염이 들소의 특징이에요.", "高聳的肩峰和長鬍鬚是美洲野牛的特徵。", "高耸的肩峰和长胡须是美洲野牛的特征。"],

      "sana-48": ["八雲町の木彫りの熊は、スイスのお土産がお手本。冬の農家の仕事として始まったよ。","A Swiss souvenir inspired Yakumo farmers to carve bears in winter.","Un recuerdo suizo inspiró a los agricultores de Yakumo a tallar osos en invierno.","야쿠모 농민들이 스위스 기념품을 본떠 겨울에 곰을 조각했어요.","八雲町農民冬天仿照瑞士紀念品雕刻木熊。","八云町农民冬天仿照瑞士纪念品雕刻木熊。"],
      "sana-49": ["江戸時代、高価な金魚に憧れた人々が、子どもたちに祭りで持たせる金魚の提灯を作ったんだって。","Paper and bamboo let townsfolk imitate the prized goldfish of Tsugaru lords.","La gente imitó con papel y bambú los peces de los señores de Tsugaru.","쓰가루 영주들의 귀한 금붕어를 종이와 대나무로 본떴대요.","相傳百姓用紙和竹仿製津輕藩主珍愛的金魚。","相传百姓用纸和竹仿制津轻藩主珍爱的金鱼。"],
      "sana-50": ["盛岡の南部鉄器は、南部のお殿様が京都から職人を招き、茶釜を作らせたのが始まりとされるよ。","Morioka’s ironware traces back to a lord who invited a Kyoto kettle maker.","Un señor invitó a un artesano de Kioto a hacer calderos en Morioka.","모리오카 영주가 교토의 장인을 초대해 차솥을 만들게 했대요.","盛岡的鐵器源於藩主邀請京都工匠製作茶釜。","盛冈的铁器源于藩主邀请京都工匠制作茶釜。"],
      "sana-51": ["鳴子温泉のおみやげ。頭をそっと回すと、木と木がこすれてキュッキュッと鳴るよ。","Twist this Naruko hot spring doll’s head and the wood squeaks.","Al girar la cabeza de esta muñeca de Naruko, la madera chirría.","나루코 온천 인형의 머리를 돌리면 나무가 삐걱거려요.","轉動鳴子溫泉木偶的頭，木頭會吱吱作響。","转动鸣子温泉木偶的头，木头会吱吱作响。"],
      "sana-52": ["男鹿の大みそか、家々を訪ねるなまはげ。怖い顔だけど災いをはらう神様なんだよ。","On New Year’s Eve, fierce-looking deities visit Oga homes to drive away misfortune.","En Nochevieja, estas deidades visitan las casas de Oga para alejar el mal.","오가에서 섣달그믐에 집집마다 찾아와 액운을 쫓는 신이에요.","除夕夜，男鹿的神靈戴著嚇人的面具挨家驅厄。","除夕夜，男鹿的神灵戴着吓人的面具挨家驱厄。"],
      "sana-53": ["天童の将棋駒作りは、暮らしを支えるために藩士たちが励んだ内職から広まったよ。","Tendo samurai carved shogi pieces to supplement their pay.","Los samuráis de Tendo tallaban fichas para ganar un dinero extra.","덴도의 무사들이 살림을 보태려고 쇼기 말을 만들었어요.","天童的武士靠製作將棋棋子貼補家用。","天童的武士靠制作将棋棋子贴补家用。"],
      "sana-54": ["会津の少年たちが加わった白虎隊。隊の名は、西を守るとされた伝説の白い虎に由来するよ。","Aizu’s young White Tiger Corps took its name from the mythical guardian of the west.","El cuerpo juvenil de Aizu tomó su nombre del tigre guardián del oeste.","아이즈 소년들의 백호대는 서쪽을 지키는 백호에서 이름을 땄어요.","會津少年白虎隊得名於守護西方的神獸白虎。","会津少年白虎队得名于守护西方的神兽白虎。"],
      "sana-55": ["水戸の偕楽園に梅が多いのは、花を楽しめて、実は保存食にもなるからなんだって。","Mito’s lord prized plum trees for both their blossoms and their preservable fruit.","En Mito se apreciaban las flores y el fruto que podía conservarse.","미토에서는 꽃도 보고 열매도 저장할 수 있는 매화를 많이 심었어요.","水戶的梅樹既可賞花，果實又能做成保存食。","水户的梅树既可赏花，果实又能做成保存食。"],
      "sana-56": ["日光東照宮の眠り猫の裏にはスズメの彫刻があるよ。猫が眠れば鳥も安心、平和の象徴だね。","Sparrows carved behind Nikko’s sleeping cat suggest a world at peace.","Los gorriones tras el gato dormido de Nikko evocan la paz.","닛코의 잠자는 고양이 조각 뒤에는 평화를 떠올리게 하는 참새가 있어요.","日光東照宮眠貓背面的麻雀雕刻象徵和平。","日光东照宫眠猫背面的麻雀雕刻象征和平。"],
      "sana-57": ["1872年に富岡製糸場が開業。各地から集まった女性たちが、繭から糸を取る技術を学んだよ。","Women from across Japan learned silk reeling at Tomioka, opened in 1872.","En 1872 abrió la hilandería de Tomioka, donde mujeres de todo Japón aprendieron a hilar seda.","1872년에 문을 연 도미오카 제사장에서 전국의 여성들이 실 뽑기를 배웠어요.","1872年富岡製絲廠開業，各地女性前來學習繅絲。","1872年富冈制丝厂开业，各地女性前来学习缫丝。"],
      "sana-58": ["たんす作りで出る桐の粉が、人形の材料に！桐細工が盛んな岩槻ならではの工夫だよ。","Iwatsuki doll makers used wood powder left over from making paulownia chests.","En Iwatsuki se aprovechaba el serrín de los muebles de paulonia para hacer muñecas.","이와쓰키에서는 장롱을 만들 때 나오는 오동나무 가루로 인형을 만들었어요.","岩槻人偶用上了製作桐木櫃剩下的木粉。","岩槻人偶用上了制作桐木柜剩下的木粉。"],
      "sana-59": ["かつて検見川の浜に並んだ白い帆。風の力で海底の網を引き、カレイや貝をとったよ。","Off Kemigawa, wind filled white sails and pulled fishing nets along the seabed.","En Kemigawa el viento impulsaba las velas y arrastraba las redes por el fondo.","게미가와 앞바다에서 흰 돛에 바람을 받아 바닥의 그물을 끌었어요.","檢見川沿岸的漁船張開白帆，借風力拖動海底漁網。","检见川沿岸的渔船张开白帆，借风力拖动海底渔网。"],
      "sana-60": ["浅草寺の境内に羽子板がずらり。年の瀬の羽子板市には歌舞伎役者をかたどった品も並ぶよ。","Asakusa’s year-end fair sells decorative paddles featuring kabuki actors.","En la feria de fin de año de Asakusa hay paletas con actores de kabuki.","아사쿠사 연말 시장에는 가부키 배우를 꾸민 장식 채도 나와요.","淺草寺年底的羽子板市也有歌舞伎演員造型的羽子板。","浅草寺年底的羽子板市也有歌舞伎演员造型的羽子板。"],
      "sana-61": ["箱根の山にはいろいろな木が育つよ。木がもともと持つ色の違いを組み合わせて模様を描くんだ。","Hakone artisans combine the natural colors of different woods into patterns.","Los artesanos de Hakone combinan colores naturales de maderas para crear dibujos.","하코네 장인들은 나무 고유의 색을 조합해 무늬를 만들어요.","箱根工匠用不同木材的天然色澤拼出圖案。","箱根工匠用不同木材的天然色泽拼出图案。"],
      "sana-62": ["小千谷や山古志の山あいで、食用のコイに色の違うものが出現。選んで育てたのが錦鯉の始まりだよ。","Farmers near Ojiya bred colorful fish that appeared among carp raised for food.","Cerca de Ojiya se criaron carpas de colores nacidas entre las de consumo.","오지야 일대에서 식용 잉어 중 색이 다른 개체를 골라 길렀어요.","小千谷一帶的農民從食用鯉魚中選育出彩色錦鯉。","小千谷一带的农民从食用鲤鱼中选育出彩色锦鲤。"],
      "sana-63": ["江戸時代の初め、前田利長が高岡に鋳物師を招いたよ。その技はお寺の大きな鐘にも生きているんだ。","Maeda Toshinaga invited metal casters to Takaoka. Their craft lives on in temple bells.","Maeda Toshinaga invitó a fundidores a Takaoka. Su arte perdura en las campanas.","마에다 도시나가가 다카오카에 부른 주물 장인의 기술이 범종에 남아 있어요.","前田利長請來高岡的鑄造師，其技藝傳承至今。","前田利长请来高冈的铸造师，其技艺传承至今。"],
      "sana-64": ["金沢の湿り気は、金箔を扱うときに困る静電気を抑えてくれるよ。薄い箔を一枚ずつ屏風に貼るんだ。","Kanazawa’s humidity reduces static when working with delicate gold leaf.","La humedad de Kanazawa reduce la electricidad estática al trabajar el pan de oro.","가나자와의 습기는 얇은 금박을 다룰 때 정전기를 줄여 줘요.","金澤潮濕的氣候能減少貼金箔時的靜電。","金泽潮湿的气候能减少贴金箔时的静电。"],
      "sana-65": ["勝山市の白亜紀の地層から恐竜の化石が続々。フクイサウルスの名前には県名が入っているよ。","Katsuyama’s Cretaceous rocks yielded Fukuisaurus, named after Fukui.","En las rocas de Katsuyama apareció el Fukuisaurus, llamado así por Fukui.","가쓰야마의 백악기 지층에서 후쿠이현의 이름을 딴 후쿠이사우루스가 발견됐어요.","勝山市的白堊紀地層出土了以福井命名的福井龍。","胜山市的白垩纪地层出土了以福井命名的福井龙。"],
      "sana-66": ["金峰山周辺で水晶が採れた山梨。石を美しく磨く技が、甲府の宝飾産業へつながったよ。","Quartz from around Mount Kinpu helped Kofu grow into a jewelry center.","El cuarzo del monte Kinpu impulsó la joyería de Kofu.","긴푸산 일대의 수정 가공 기술이 고후의 보석 산업으로 이어졌어요.","金峰山一帶的水晶研磨技術帶動甲府珠寶業。","金峰山一带的水晶研磨技术带动甲府珠宝业。"],
      "sana-67": ["善光寺の門前町として栄えた長野。長野駅の大きな提灯が、お参りに向かう人を出迎えるよ。","Giant lanterns welcome visitors at Nagano Station on the way to Zenkoji Temple.","Grandes faroles reciben en la estación de Nagano a quienes van a Zenkoji.","나가노역의 큰 등불이 젠코지로 가는 사람들을 맞아요.","長野車站的大燈籠迎接前往善光寺的旅客。","长野车站的大灯笼迎接前往善光寺的旅客。"],
      "sana-68": ["長良川の舟運で美濃和紙や竹が集まった岐阜。城下町の加納で和傘作りが盛んになったよ。","Riverboats brought Mino paper and bamboo to Gifu’s umbrella makers.","Los barcos traían papel de Mino y bambú a los artesanos de Gifu.","나가라강 뱃길로 미노 종이와 대나무가 모여 우산 산업이 발달했어요.","長良川水運帶來美濃和紙和竹子，促進岐阜製傘業。","长良川水运带来美浓和纸和竹子，促进岐阜制伞业。"],
      "sana-69": ["静岡の三保松原は、松林と海の向こうに富士山が見える景勝地。昔から絵に描かれてきたよ。","Artists have long painted Fuji across the sea from Miho’s pine grove.","Desde Miho se pinta el Fuji al otro lado del mar desde hace siglos.","미호의 소나무 숲에서 바다 너머로 본 후지산은 옛 그림에도 나와요.","從三保松原隔海望富士山，自古就是畫家喜愛的景色。","从三保松原隔海望富士山，自古就是画家喜爱的景色。"],
      "sana-70": ["名古屋城の屋根で輝く一対の金しゃち。北側がオス、南側がメスで、大きさも少し違うよ。","Nagoya Castle’s golden pair differ in size. The male is on the north side.","Los dos shachi del castillo de Nagoya son de distinto tamaño. El macho está al norte.","나고야성 북쪽의 수컷과 남쪽의 암컷은 크기가 조금 달라요.","名古屋城北側的雄金鯱和南側的雌金鯱大小略有不同。","名古屋城北侧的雄金鯱和南侧的雌金鯱大小略有不同。"],
      "sana-71": ["1893年、鳥羽の海で御木本幸吉が半円真珠の養殖に成功。最初はまん丸じゃなかったんだよ。","In 1893 Mikimoto cultured half-round pearls in Toba’s waters.","En 1893 Mikimoto cultivó perlas hemisféricas en Toba.","1893년 미키모토가 도바 앞바다에서 반구형 진주 양식에 성공했어요.","1893年御木本幸吉在鳥羽成功養殖半圓珍珠。","1893年御木本幸吉在鸟羽成功养殖半圆珍珠。"],
      "sana-72": ["琵琶湖の岸で育つヨシは、魚のすみかにもなる植物。中が空洞の茎が笛に変身するよ。","Lake Biwa reeds shelter fish. Their hollow stems make flutes.","Los carrizos del lago Biwa protegen a los peces y sus tallos se vuelven flautas.","비와호 갈대는 물고기의 보금자리예요. 빈 줄기로 피리를 만들어요.","琵琶湖的蘆葦庇護魚群，空心的莖還能做笛子。","琵琶湖的芦苇庇护鱼群，空心的茎还能做笛子。"],
      "sana-73": ["平安時代の宮中で使われた扇は、細いヒノキの板を重ねたもの。紙の扇より先に生まれたよ。","Before paper fans, Heian courtiers used thin strips of cypress.","Antes del papel, la corte de Heian usaba abanicos de ciprés.","헤이안 시대 궁중에서는 종이보다 먼저 얇은 편백판 부채를 썼어요.","平安時代宮廷用的檜木扇比紙扇更早出現。","平安时代宫廷用的桧木扇比纸扇更早出现。"],
      "sana-74": ["豊臣秀吉が築いた大阪城。今の天守閣は市民の寄付をもとに1931年に再建されたよ。","Residents funded the reconstruction of Osaka Castle’s tower in 1931.","La torre del castillo se reconstruyó en 1931 con donativos ciudadanos.","지금의 오사카성 천수각은 시민의 기부로 1931년 재건됐어요.","大阪城現今的天守閣於1931年靠市民捐款重建。","大阪城现今的天守阁于1931年靠市民捐款重建。"],
      "sana-75": ["日本の野生のコウノトリが一度姿を消した豊岡。2005年、飼育した鳥が再び空へ飛び立ったよ。","In 2005, captive-bred storks returned to the wild in Toyooka.","En 2005 Toyooka liberó cigüeñas criadas en cautividad.","2005년 도요오카에서 기른 황새들이 다시 자연으로 돌아갔어요.","2005年，豐岡人工繁育的東方白鸛重返野外。","2005年，丰冈人工繁育的东方白鹳重返野外。"],
      "sana-76": ["春日大社の神様が白い鹿に乗って来たという伝説から、奈良の鹿は神の使いとされてきたよ。","Legend says a deity came to Nara on a white deer, making deer sacred messengers.","Según la leyenda, una deidad llegó a Nara sobre un ciervo blanco.","신이 흰 사슴을 타고 왔다는 전설로 나라의 사슴은 신의 사자로 여겨져요.","傳說神明騎白鹿來到奈良，鹿因而被視為神使。","传说神明骑白鹿来到奈良，鹿因而被视为神使。"],
      "sana-77": ["海南市の黒江は漆器の町。木地を作る人、漆を塗る人、絵を描く人が分業してきたよ。","Kuroe artisans divide the work of shaping, lacquering and decorating bowls.","En Kuroe distintos artesanos dan forma, lacan y decoran los cuencos.","구로에 장인들은 그릇을 깎고 칠하고 꾸미는 일을 나눴어요.","黑江的工匠分工製作木胎、上漆與彩繪。","黑江的工匠分工制作木胎、上漆与彩绘。"],
      "sana-78": ["鳥取砂丘にラクダがやって来たきっかけは童謡『月の沙漠』。歌の景色を思い描いたんだって。","A children’s song about a moonlit desert inspired camel rides in Tottori.","Una canción infantil sobre el desierto inspiró los paseos en camello de Tottori.","달밤의 사막을 노래한 동요가 돗토리 낙타 체험의 계기였어요.","一首描寫月夜沙漠的童謠，促成鳥取沙丘的駱駝體驗。","一首描写月夜沙漠的童谣，促成鸟取沙丘的骆驼体验。"],
      "sana-79": ["出雲大社の神楽殿を飾る大しめ縄。山あいの飯南町で、地元の人たちが力を合わせて作るよ。","Residents of Iinan make the giant sacred rope for Izumo Taisha’s Kaguraden.","Los vecinos de Iinan hacen la gran cuerda sagrada de Izumo Taisha.","이난 주민들이 이즈모타이샤 가구라전의 거대한 금줄을 만들어요.","飯南町居民合力製作出雲大社神樂殿的大注連繩。","饭南町居民合力制作出云大社神乐殿的大注连绳。"],
      "sana-80": ["学生服作りで栄えた倉敷市児島。厚い生地を縫う技が、国産ジーンズ作りに生きたよ。","Kojima’s school uniform makers turned their heavy-fabric sewing skills to denim.","En Kojima la experiencia cosiendo uniformes escolares se aplicó al vaquero.","고지마의 교복 봉제 기술이 두꺼운 청바지 제작에 쓰였어요.","兒島縫製學生制服的技術，後來也用在厚實的牛仔布上。","儿岛缝制学生制服的技术，后来也用在厚实的牛仔布上。"],
      "sana-81": ["農閑期に出稼ぎに出た熊野の人たち。帰り道に筆を仕入れて売ったことが、筆の町の始まりだよ。","Kumano farmers sold brushes on their way home from seasonal work before making their own.","Los campesinos de Kumano vendían pinceles al volver del trabajo estacional.","구마노 농민들이 계절 일을 마치고 돌아오며 붓을 팔던 것이 시작이에요.","熊野農民在農閒打工的歸途中販筆，後來開始製筆。","熊野农民在农闲打工的归途中卖笔，后来开始制笔。"],
      "sana-82": ["萩市に今も残る石造りの三見橋。1914年に萩から下関へ向かう道に架けられたよ。","Hagi’s stone Sanmi Bridge was built in 1914 on the road to Shimonoseki.","El puente de piedra de Sanmi se construyó en 1914 camino de Shimonoseki.","하기에서 시모노세키로 가는 길에 1914년 산미 돌다리가 놓였어요.","萩市的三見橋於1914年建在通往下關的路上。","萩市的三见桥于1914年建在通往下关的路上。"],
      "sana-83": ["吉野川の洪水が運んだ肥えた土で藍が育ったよ。江戸時代、阿波藍は全国に広まったんだ。","Floods on the Yoshino left fertile soil for Awa’s famous indigo.","Las crecidas del Yoshino dejaron tierra fértil para el añil de Awa.","요시노강의 홍수가 실어 온 기름진 흙에서 아와 쪽이 자랐어요.","吉野川氾濫帶來的沃土孕育了阿波藍。","吉野川泛滥带来的沃土孕育了阿波蓝。"],
      "sana-84": ["船で丸亀に着いて、歩いてこんぴら参りへ。道中であおげるうちわは人気のおみやげになったよ。","Pilgrims arriving by boat bought fans for their walk from Marugame to Konpira.","Los peregrinos compraban abanicos para caminar de Marugame a Konpira.","배로 마루가메에 도착한 참배객들이 곤피라로 걸어가며 부채를 썼어요.","乘船到丸龜的香客常買團扇，在步行參拜金刀比羅宮時納涼。","乘船到丸龟的香客常买团扇，在步行参拜金刀比罗宫时纳凉。"],
      "sana-85": ["今治を流れる蒼社川の伏流水はやわらかな水。綿のやわらかさを生かして洗い上げるのに向いているよ。","Soft groundwater from the Soja River helps keep Imabari cotton fluffy.","El agua blanda del río Soja ayuda a mantener suave el algodón de Imabari.","소자강의 부드러운 지하수가 이마바리 면의 포근함을 살려 줘요.","蒼社川的軟水有助保留今治棉織品的柔軟觸感。","苍社川的软水有助保留今治棉织品的柔软触感。"],
      "sana-86": ["よさこい祭りでカチャカチャ鳴らす鳴子。もとは田畑のスズメを追い払う道具だったんだって！","Yosakoi dancers’ clappers came from devices used to scare sparrows from fields.","Las tablillas de los bailarines de Yosakoi nacieron para espantar gorriones.","요사코이 춤의 딱딱이는 원래 논밭에서 참새를 쫓는 도구였어요.","夜來祭舞者的鳴子源自田間驅趕麻雀的工具。","夜来祭舞者的鸣子源自田间驱赶麻雀的工具。"],
      "sana-87": ["福岡藩が江戸幕府に贈ったことから、博多織の代表的な縞模様は「献上柄」と呼ばれるよ。","Hakata’s kenjo pattern recalls cloth presented to the shogunate by Fukuoka’s lords.","El motivo kenjo recuerda las telas ofrecidas al sogunato por Fukuoka.","후쿠오카번이 막부에 바친 데서 헌상 무늬라는 이름이 생겼어요.","福岡藩曾向幕府進獻博多織，因此得名「獻上紋」。","福冈藩曾向幕府进献博多织，因此得名“献上纹”。"],
      "sana-88": ["こまを回すと色の輪が見えるね。有田焼にも、こんな輪を重ねた「独楽筋」という模様があるよ。","The circles of a spinning top echo the komasuji bands on Arita porcelain.","Los anillos de la peonza recuerdan las bandas komasuji de la porcelana de Arita.","팽이를 돌릴 때 보이는 동심원은 아리타 도자기의 고마스지 무늬와 닮았어요.","陀螺旋轉時的圓圈，像有田燒的「獨樂筋」環紋。","陀螺旋转时的圆圈，像有田烧的“独乐筋”环纹。"],
      "sana-89": ["1571年、長崎にポルトガル船が入港。海を渡って砂糖や絹織物が港町に届いたよ。","Portuguese ships reached Nagasaki in 1571, bringing trade in sugar and silk.","En 1571 llegaron barcos portugueses a Nagasaki, con azúcar y seda.","1571년 포르투갈 배가 나가사키에 들어오며 설탕과 비단이 오갔어요.","1571年葡萄牙船駛入長崎，帶來砂糖與絲綢貿易。","1571年葡萄牙船驶入长崎，带来砂糖与丝绸贸易。"],
      "sana-90": ["黒い鉄に金や銀をはめ込む熊本の技。刀のつばを飾った細工が、今はアクセサリーに生きているよ。","Kumamoto’s gold and silver inlay once adorned sword guards and now decorates jewelry.","El arte de incrustar oro en guardas de espadas hoy adorna joyas.","구마모토에서 칼코등이를 장식하던 금은 상감이 지금은 장신구에 남았어요.","熊本曾裝飾刀鐔的金銀鑲嵌工藝，如今用來製作首飾。","熊本曾装饰刀镡的金银镶嵌工艺，如今用来制作首饰。"],
      "sana-91": ["別府の温泉に長く滞在した人たちが、炊事に使った竹かご。帰りにおみやげとして持ち帰ったよ。","Beppu spa visitors cooked with bamboo baskets and took them home as souvenirs.","Los visitantes de los baños de Beppu usaban cestas al cocinar y se las llevaban a casa.","벳푸 온천 손님들은 취사에 쓰던 대바구니를 기념으로 가져갔어요.","別府溫泉的旅客把炊事用的竹籃帶回家當伴手禮。","别府温泉的旅客把做饭用的竹篮带回家当纪念品。"],
      "sana-92": ["高千穂の夜神楽では、神様を迎えて夜通し舞うよ。木彫りのお面をつけて神話の世界を演じるんだ。","In Takachiho, masked dancers perform myths through the night to welcome the gods.","En Takachiho se representan mitos con máscaras toda la noche para recibir a los dioses.","다카치호에서는 나무 탈을 쓰고 밤새 신화를 춤으로 표현해요.","高千穗夜神樂中，舞者戴木雕面具通宵演繹神話。","高千穗夜神乐中，舞者戴木雕面具通宵演绎神话。"],
      "sana-93": ["幕末に薩摩藩が育てたガラス工芸。厚い色ガラスを深く削ると、色の濃淡が美しく浮かぶよ。","Satsuma artisans developed deep cuts in thick colored glass to create shading.","Los artesanos de Satsuma tallan capas gruesas de vidrio para crear degradados.","사쓰마에서는 두꺼운 색유리를 깊이 깎아 색의 농담을 만들어요.","薩摩工匠深刻厚實的彩色玻璃，刻出漸層色澤。","萨摩工匠深刻厚实的彩色玻璃，刻出渐变色泽。"],
      "sana-94": ["沖縄の屋根や門の上から家を見守る魔よけ。シーサーの名前は「獅子」に由来するといわれるよ。","These lion guardians watch over Okinawan homes from rooftops and gates.","Estos leones guardianes protegen las casas de Okinawa desde tejados y puertas.","오키나와의 지붕과 대문에서 집을 지키는 사자 수호상이에요.","沖繩的風獅爺從屋頂和門口守護家宅。","冲绳的风狮爷从屋顶和门口守护家宅。"],
      "sana-1": ["流氷が去ったオホーツク海では毛ガニ漁の季節。春の味を「海明けの毛ガニ」と呼ぶよ。", "Hairy crab is prized for its rich brown meat inside the shell.", "Del cangrejo peludo se aprecia la carne parda del caparazón.", "털게는 다리 살뿐 아니라 고소한 게 내장도 인기예요.", "毛蟹除了蟹腳，殼裡濃郁的蟹膏也很受歡迎。", "毛蟹除了蟹脚，壳里浓郁的蟹膏也很受欢迎。"],
      "sana-2": ["明治時代、青森県が農家に苗木を配ったよ。雪国の工夫でりんごの産地に育ったんだ。", "The sweet, crisp Fuji apple was developed in Aomori.", "La manzana Fuji, dulce y crujiente, nació en Aomori.", "아오모리에서 탄생한 후지 사과는 달고 아삭해요.", "青森培育的富士蘋果，吃起來清脆香甜。", "青森培育的富士苹果，吃起来清脆香甜。"],
      "sana-3": ["岩手では、お客さまにそばを何杯もすすめておもてなし。お椀のふたが「ごちそうさま」の合図だよ。", "Finish a mouthful of noodles and a server refills your bowl.", "Cada vez que terminas un bocado, te sirven otro en el cuenco.", "한입 먹을 때마다 그릇에 메밀국수를 더 담아 줘요.", "每吃完一口蕎麥麵，服務員就會再添一口。", "每吃完一口荞麦面，服务员就会再添一口。"],
      "sana-4": ["宮城ではお盆などに、旬の枝豆をすりつぶした緑のあんでお餅を味わってきたよ。", "Mashed green soybeans and sugar make the bright green topping for mochi.", "La pasta verde que cubre el mochi lleva soja tierna machacada y azúcar.", "풋콩을 으깨 설탕을 섞은 초록색 소를 떡에 묻혀요.", "把毛豆搗碎加糖，做成翠綠的豆泥裹在糯米糕上。", "把毛豆捣碎加糖，做成翠绿的豆泥裹在糯米糕上。"],
      "sana-5": ["秋田の山で働く人たちが、残りご飯をつぶして木の棒に巻き、焼いたのが始まりともいわれるよ。", "Lightly mashed rice is grilled on cedar sticks and often added to hot pots.", "El arroz machacado se asa en palos de cedro y se añade a guisos.", "밥을 살짝 찧어 삼나무 막대에 감아 구워요. 전골에도 넣어요.", "把米飯稍微搗碎，裹在杉木棒上烤，也能放進火鍋。", "把米饭稍微捣碎，裹在杉木棒上烤，也能放进火锅。"],
      "sana-6": ["東根の佐藤栄助さんが、甘さと日持ちのよさを目指して育てたさくらんぼが「佐藤錦」だよ。", "Yamagata’s Sato Nishiki cherries turn red in early summer.", "Las cerezas Sato Nishiki de Yamagata enrojecen a principios del verano.", "야마가타에서 탄생한 사토니시키는 초여름에 빨갛게 익어요.", "山形培育的佐藤錦櫻桃，在初夏轉紅。", "山形培育的佐藤锦樱桃，在初夏转红。"],
      "sana-7": ["会津の言葉で「べこ」は牛。柳津のお寺の再建を助けた赤い牛の伝説が残っているよ。", "Beko means cow in Aizu. Tap the toy’s head and it nods.", "En Aizu, beko significa vaca. Si le tocas la cabeza, asiente.", "아이즈에서 베코는 소를 뜻해요. 머리를 건드리면 끄덕여요.", "在會津方言中，べこ是牛的意思。輕碰玩偶的頭，牠就會點頭。", "在会津方言中，べこ是牛的意思。轻碰玩偶的头，牠就会点头。"],
      "sana-8": ["水戸では明治時代に駅で納豆が売られ、鉄道の旅と一緒に名物として広まったよ。", "These fermented soybeans form sticky threads when stirred.", "Al remover la soja fermentada se forman hilos pegajosos.", "발효한 콩을 저으면 끈끈한 실이 생겨요.", "發酵後的黃豆一攪拌，就會拉出黏絲。", "发酵后的黄豆一搅拌，就会拉出黏丝。"],
      "sana-9": ["冬の栃木は晴れの日が多く、夜はひんやり。昼にできた糖を夜に消費しにくいんだ。", "Tochiotome and Tochiaika are two varieties bred in Tochigi.", "Tochiotome y Tochiaika son dos variedades creadas en Tochigi.", "도치오토메와 도치아이카 모두 도치기에서 개발한 품종이에요.", "栃乙女和栃愛香都是栃木縣培育的草莓品種。", "栃乙女和栃爱香都是栃木县培育的草莓品种。"],
      "sana-10": ["高崎では養蚕農家が繭の豊作を願ってだるまを飾ったよ。眉は鶴、ひげは亀の形！", "On a Takasaki daruma, the eyebrows depict cranes and the whiskers turtles.", "Las cejas del daruma de Takasaki evocan grullas y el bigote, tortugas.", "다카사키 다루마의 눈썹은 학을, 수염은 거북을 나타내요.", "高崎達摩的眉毛代表鶴，鬍鬚代表龜。", "高崎达摩的眉毛代表鹤，胡须代表龟。"],
      "sana-11": ["日光街道の宿場町・草加。地元のお米で焼いたせんべいが旅人のおやつになったよ。", "Soka crackers get their firm crunch from ordinary, nonsticky rice.", "Estas galletas crujientes de Soka se hacen con arroz no glutinoso.", "소카 센베이는 멥쌀로 만든 단단하고 바삭한 과자예요.", "草加煎餅用一般白米製成，口感硬脆。", "草加煎饼用一般白米制成，口感硬脆。"],
      "sana-12": ["水はけのよい火山灰の土が広がる下総台地。地中でさやが育つ落花生にぴったりだよ。", "The flowers bloom above ground, but the pods grow underground.", "Las flores brotan al aire libre, pero las vainas crecen bajo tierra.", "꽃은 땅 위에서 피지만 꼬투리는 땅속에서 자라요.", "花開在地面上，果莢卻在泥土裡長大。", "花开在地面上，果荚却在泥土里长大。"],
      "sana-13": ["江戸の終わりごろ、江戸大伝馬町のガラス商が器に模様を刻んだのが始まりといわれるよ。", "Cutting through a layer of colored glass reveals clear patterns beneath.", "Al tallar la capa de vidrio de color aparecen dibujos transparentes.", "색유리 겉면을 깎아 투명한 무늬를 드러내요.", "切削彩色玻璃的外層，就會露出透明的花紋。", "切削彩色玻璃的外层，就会露出透明的花纹。"],
      "sana-14": ["横浜の駅で売るため、冷めてもおいしく、列車の中でも食べやすいひと口サイズにしたよ。", "In Yokohama, bite-sized steamed dumplings are a favorite in train station lunch boxes.", "En Yokohama son populares en las cajas de comida que venden en la estación.", "요코하마에서는 한입 크기의 슈마이가 역 도시락으로도 인기예요.", "在橫濱，一口大小的蒸燒賣也是車站便當的招牌菜。", "在横滨，一口大小的蒸烧卖也是车站便当的招牌菜。"],
      "sana-15": ["雪国の山に積もった雪は、春になると越後平野の田んぼを潤す水に変わるよ。", "Woven rice straw once served as a sack for storing and carrying rice.", "Antes se tejían sacos de paja de arroz para guardar y transportar el grano.", "볏짚으로 엮은 가마니에 쌀을 담아 보관하거나 운반했어요.", "從前人們用稻草編成袋子，裝米、運米。", "从前人们用稻草编成袋子，装米、运米。"],
      "sana-16": ["深い海が岸近くまで迫る富山湾。春の夜には産卵のためにホタルイカが浅瀬へやってくるよ。", "In spring, these little squid can light up Toyama Bay with a blue glow.", "En primavera, estos calamares iluminan de azul la bahía de Toyama.", "봄이면 도야마만에서 반딧불오징어가 푸른빛을 내기도 해요.", "春天的富山灣，有時能看見螢火魷發出藍光。", "春天的富山湾，有时能看见萤火鱿发出蓝光。"],
      "sana-17": ["加賀藩の工芸文化が花開いた金沢。職人が薄く打ちのばした金箔が、今はソフトクリームにも！", "In Kanazawa, a thin sheet of edible gold wraps around soft serve.", "En Kanazawa se cubre el helado con una fina lámina de oro comestible.", "가나자와에서는 소프트아이스크림에 얇은 식용 금박을 입혀요.", "金澤的霜淇淋外面會包上一層薄薄的食用金箔。", "金泽的冰激凌外面会包上一层薄薄的食用金箔。"],
      "sana-18": ["雪で農作業ができない冬にも働けるように、福井の農村にめがね作りが伝えられたよ。", "In Sabae, different craftspeople specialize in different parts of a frame.", "En Sabae, distintos artesanos se especializan en cada parte de la montura.", "사바에에서는 장인들이 안경테의 각 부분을 나누어 만들어요.", "鯖江的眼鏡工匠分工製作鏡框的各個零件。", "鲭江的眼镜工匠分工制作镜框的各个零件。"],
      "sana-19": ["雨が少なく昼夜の気温差が大きい甲府盆地。明治時代には本格的なワイン造りも始まったよ。", "Koshu grapes have pale purple skins but can make white wine.", "La uva Koshu tiene piel violeta clara y se usa para hacer vino blanco.", "고슈 포도는 껍질이 연보라색이지만 화이트 와인을 만들 때도 써요.", "甲州葡萄的果皮是淡紫色，卻能用來釀白酒。", "甲州葡萄的果皮是淡紫色，却能用来酿白酒。"],
      "sana-20": ["冷涼な信州の山あいはそばの栽培に向いた土地。戸隠ではそばを小分けに盛るよ。", "Cold water firms up the noodles. Dip a few at a time in the sauce.", "Se enfrían los fideos en agua y se mojan en salsa antes de comerlos.", "삶은 메밀국수를 찬물에 헹궈 채반에 담고 장국에 찍어 먹어요.", "蕎麥麵煮好後過冷水，盛在竹簾上，蘸醬汁吃。", "荞麦面煮好后过冷水，盛在竹帘上，蘸酱汁吃。"],
      "sana-21": ["飛騨の言葉で「さるの赤ちゃん」。家族が子どもの健やかな成長を願って手縫いした人形だよ。", "The name of this red cloth charm means baby monkey in the Hida dialect.", "El nombre de este amuleto rojo significa cría de mono en el habla de Hida.", "히다 사투리로 원숭이 아기라는 뜻인 빨간 천 부적이에요.", "這種紅布護身符的名字在飛驒方言裡是小猴子的意思。", "这种红布护身符的名字在飞驒方言里是小猴子的意思。"],
      "sana-22": ["明治維新で職を失った武士たちが、牧之原台地を切り開いて茶畑を作ったよ。", "Extra steaming breaks the leaves into finer pieces for a deep green brew.", "El vapor prolongado fragmenta las hojas y da a la infusión un verde intenso.", "찻잎을 오래 찌면 잘게 부서져 진한 녹색 차가 우러나요.", "茶葉蒸得久一些就容易碎，泡出的茶湯也更翠綠。", "茶叶蒸得久一些就容易碎，泡出的茶汤也更翠绿。"],
      "sana-23": ["大豆を使った豆みその産地、愛知。名古屋では甘辛く仕立てたみそだれをカツにかけるよ。", "Nagoya tops breaded pork cutlets with a sweet and savory soybean miso sauce.", "En Nagoya se sirve el cerdo empanado con una salsa dulce y salada de miso de soja.", "나고야에서는 돈가스에 달콤짭짤한 콩된장 소스를 뿌려요.", "名古屋的炸豬排淋上用豆味噌調成的甜鹹醬汁。", "名古屋的炸猪排淋上用豆味噌调成的甜咸酱汁。"],
      "sana-24": ["岩礁が続く志摩の海はイセエビのすみか。昼は岩の隙間に隠れ、夜になると動き出すよ。", "Look for long antennae and a spiny shell instead of big claws.", "En vez de grandes pinzas, tiene largas antenas y un caparazón espinoso.", "큰 집게 대신 긴 더듬이와 가시 돋친 껍데기가 눈에 띄어요.", "牠沒有大螯，最醒目的是長長的觸鬚和帶刺的外殼。", "牠没有大螯，最醒目的是长长的触须和带刺的外壳。"],
      "sana-25": ["昭和天皇が信楽を訪れたとき、旗を持ったたぬきがずらりと並んでお迎えしたんだって！", "This lucky shop mascot wears a broad hat and carries a sake flask.", "Este amuleto de las tiendas lleva un gran sombrero y una botella de sake.", "큰 삿갓을 쓰고 술병을 든 너구리는 가게에 복을 부르는 장식이에요.", "戴大斗笠、拿著酒壺的狸貓，是店家的吉祥物。", "戴大斗笠、拿着酒壶的狸猫，是店家的吉祥物。"],
      "sana-26": ["京都みやげの八つ橋は、もともと焼いたお菓子。やわらかな生地であんを包む形は後から生まれたよ。", "Soft sheets of steamed rice dough fold into triangles around sweet bean paste.", "La masa de arroz al vapor se dobla en triángulos con pasta dulce de judías.", "찐 쌀 반죽에 팥소를 넣고 세모나게 접어요.", "把米粉蒸成柔軟的薄皮，包入豆餡後摺成三角形。", "把米粉蒸成柔软的薄皮，包入豆馅后折成三角形。"],
      "sana-27": ["大阪で親しまれた「ラヂオ焼き」。具にタコを入れる工夫から、今のたこ焼きが生まれたよ。", "Cooks turn the batter and octopus in round molds to form little balls.", "La masa con pulpo se gira en moldes redondos hasta formar bolitas.", "둥근 홈에 문어와 반죽을 넣고 돌려 가며 구워요.", "把章魚和麵糊放進圓形凹槽，邊烤邊轉成小球。", "把章鱼和面糊放进圆形凹槽，边烤边转成小球。"],
      "sana-28": ["潮の流れが速い明石海峡。タコは岩にしっかり吸いついて、流されないように暮らしているよ。", "In Akashi, fluffy egg balls filled with octopus are dipped in broth.", "En Akashi se mojan en caldo unas bolitas de huevo rellenas de pulpo.", "아카시에서는 문어를 넣은 폭신한 달걀 반죽을 구워 육수에 찍어 먹어요.", "明石人把包著章魚的鬆軟蛋丸蘸高湯吃。", "明石人把包着章鱼的松软蛋丸蘸高汤吃。"],
      "sana-29": ["海から遠い吉野の山里に届いた塩サバ。ご飯にのせて、身近な柿の葉で包んだよ。", "Unwrap the persimmon leaf to find vinegared rice topped with fish.", "Al retirar la hoja de caqui aparece el arroz avinagrado cubierto de pescado.", "감잎을 벗기면 생선을 얹은 초밥이 나와요.", "剝開柿葉，裡面是鋪著魚片的醋飯。", "剥开柿叶，里面是铺着鱼片的醋饭。"],
      "sana-30": ["みなべの山の斜面には梅林が広がるよ。水はけのよい土地を生かして梅を育ててきたんだ。", "Salted plums dry in the sun. Red shiso leaves can tint them red.", "Las ciruelas se salan y se secan al sol. El shiso rojo les da color.", "매실을 소금에 절여 햇볕에 말려요. 붉은 차조기로 물들이기도 해요.", "梅子鹽漬後曬乾，有時用紅紫蘇染色。", "梅子盐渍后晒干，有时用红紫苏染色。"],
      "sana-31": ["千葉で見つかった二十世紀梨。明治時代に鳥取へ苗木が渡り、県を代表する果物になったよ。", "Tottori’s Nijisseiki pear has yellow-green skin and juicy flesh.", "La pera Nijisseiki de Tottori tiene piel verde amarillenta y pulpa jugosa.", "돗토리의 이십세기 배는 껍질이 연둣빛이고 과즙이 많아요.", "鳥取的二十世紀梨有黃綠色的果皮，果肉多汁。", "鸟取的二十世纪梨有黄绿色的果皮，果肉多汁。"],
      "sana-32": ["宍道湖には川の水と中海から来る海水が混じるよ。少し塩気のある水がヤマトシジミにぴったり！", "These clams thrive where fresh and salty water mix in Lake Shinji.", "Estas almejas viven en el lago Shinji, donde se mezclan agua dulce y salada.", "민물과 바닷물이 섞이는 신지호에서 재첩이 자라요.", "宍道湖的淡水和海水交會，適合蜆生長。", "宍道湖的淡水和海水交会，适合蚬生长。"],
      "sana-33": ["岡山では桃に一つずつ袋をかけて日差しを遮るよ。白い肌を大切にする地元の育て方なんだ。", "Growers cover peaches with bags on the tree to keep the skin pale.", "Se cubre cada melocotón en el árbol con una bolsa para que conserve su piel clara.", "나무에서 자라는 복숭아에 봉지를 씌워 껍질을 하얗게 키워요.", "白桃還在樹上時就套上袋子，讓果皮保持白皙。", "白桃还在树上时就套上袋子，让果皮保持白皙。"],
      "sana-34": ["宮島の紅葉谷にちなんだお菓子。明治時代の終わりごろ、宿のお茶菓子として生まれたよ。", "Miyajima’s little maple-leaf cakes hide a sweet filling inside.", "Estos pastelitos de Miyajima con forma de hoja de arce esconden un relleno dulce.", "미야지마의 단풍잎 모양 과자 안에 달콤한 소가 들어 있어요.", "宮島的楓葉形小蛋糕裡藏著甜餡。", "宫岛的枫叶形小蛋糕里藏着甜馅。"],
      "sana-35": ["下関では「福」にかけて「ふく」と呼ぶよ。南風泊市場では袋の中で指を握って値を決めるんだ。", "In Shimonoseki, people also call it fuku, which sounds like good fortune.", "En Shimonoseki también lo llaman fuku, que suena igual que buena fortuna.", "시모노세키에서는 복을 뜻하는 말과 발음이 같은 후쿠라고도 불러요.", "下關人也把河豚叫作「福」，取個好兆頭。", "下关人也把河豚叫作「福」，取个好兆头。"],
      "sana-36": ["徳島の海辺に広がる砂地の畑。水はけのよい砂の中で、ほくほくのさつまいもが育つよ。", "This sweet potato grows in sandy coastal soil and bakes up golden and fluffy.", "Este boniato crece en suelos arenosos junto al mar. Al asarlo queda esponjoso.", "바닷가 모래밭에서 자라는 고구마로 구우면 속이 노랗고 포슬포슬해요.", "在海邊沙地生長的地瓜，烤熟後金黃鬆軟。", "在海边沙地生长的红薯，烤熟后金黄松软。"],
      "sana-37": ["雨の少ない讃岐では、お米を収穫した後の田んぼで小麦も育てたよ。うどんを支えた二毛作だね。", "Some Sanuki noodle makers knead the bagged dough with their feet for extra bounce.", "Para dar elasticidad al udon de Sanuki se pisa la masa dentro de una bolsa.", "사누키 우동은 쫄깃하게 만들려고 봉지에 넣은 반죽을 발로 밟기도 해요.", "為了讓讚岐烏龍麵更有嚼勁，有人把麵糰裝進袋子裡用腳踩。", "为了让赞岐乌冬面更有嚼劲，有人把面团装进袋子里用脚踩。"],
      "sana-38": ["愛媛の段々畑には、空からの日差しに加え、海や石垣からの照り返しも届くよ。", "Terraced citrus groves step down the hills facing the Seto Inland Sea.", "Los mandarinos crecen en terrazas frente al mar Interior de Seto.", "세토 내해가 내려다보이는 비탈에 계단식 귤밭이 펼쳐져요.", "面向瀨戶內海的山坡上，橘子園像階梯一樣排列。", "面向濑户内海的山坡上，橘子园像阶梯一样排列。"],
      "sana-39": ["黒潮に乗って土佐沖へ来るカツオ。高知ではわらの強い炎で表面をさっとあぶるよ。", "In Kochi, a burst of flame from burning straw sears the outside of the fish.", "En Kochi se dora el exterior del pescado con una llama de paja.", "고치에서는 볏짚 불에 가다랑어 겉만 살짝 구워요.", "高知的名菜是用稻草火快速炙烤鰹魚表面。", "高知的名菜是用稻草火快速炙烤鲣鱼表面。"],
      "sana-40": ["朝鮮半島で親しまれた魚卵の漬物をもとに、戦後の博多で辛子明太子が広まったよ。", "Pollock roe marinated with chili makes a spicy topping for rice.", "Las huevas de abadejo marinadas con chile acompañan el arroz.", "명태 알을 고춧가루가 든 양념에 절여 밥과 함께 먹어요.", "明太魚卵用辣椒調味汁醃製，常用來配飯。", "明太鱼卵用辣椒调味汁腌制，常用来配饭。"],
      "sana-41": ["有田の泉山で磁器の原料となる石が見つかり、江戸時代の初めに磁器作りが始まったよ。", "Artists paint white porcelain in blue or decorate it with red and gold.", "La porcelana blanca se decora con dibujos azules o con rojo y oro.", "흰 자기 위에 푸른 무늬를 그리거나 빨강과 금빛으로 꾸며요.", "白瓷上有時畫著青花，有時用紅彩和金色裝飾。", "白瓷上有时画着青花，有时用红彩和金色装饰。"],
      "sana-42": ["長崎にポルトガルから伝わったお菓子。海外から砂糖が入る港町で独自の味に育ったよ。", "A Portuguese cake inspired Nagasaki’s moist sponge cake.", "Un dulce portugués inspiró el jugoso bizcocho de Nagasaki.", "포르투갈에서 전해진 과자가 나가사키에서 촉촉한 카스텔라로 발전했어요.", "從葡萄牙傳來的糕點，在長崎演變成濕潤鬆軟的蛋糕。", "从葡萄牙传来的糕点，在长崎演变成湿润松软的蛋糕。"],
      "sana-43": ["熊本市北区の植木町では、ハウスで暖かさを保ちながら育てて、春からスイカを出荷するよ。", "Greenhouses let Kumamoto farmers ship watermelons as early as spring.", "Los invernaderos permiten vender sandías de Kumamoto ya en primavera.", "구마모토에서는 온실 재배 덕분에 봄부터 수박을 출하해요.", "熊本利用溫室栽培，春天就有西瓜上市。", "熊本利用温室栽培，春天就有西瓜上市。"],
      "sana-44": ["大分では昔から庭先にかぼすを植え、焼き魚や郷土料理のだんご汁に香りを添えてきたよ。", "Often picked green, this citrus adds a fragrant splash to grilled fish.", "Suele recogerse verde. Su zumo perfuma el pescado a la parrilla.", "주로 초록색일 때 따서 생선구이에 즙을 짜 넣어 향을 더해요.", "多在果皮還綠時採收，擠在烤魚上增添清香。", "多在果皮还绿时采收，挤在烤鱼上增添清香。"],
      "sana-45": ["宮崎の農家が工夫したのは実を包むネット。枝から自然に落ちるまで完熟を待てるんだ。", "Small nets catch ripe mangoes as they fall naturally from the tree.", "Pequeñas redes recogen los mangos cuando maduran y caen del árbol.", "망고에 그물을 씌워 잘 익어 저절로 떨어질 때 받아요.", "每顆芒果都套上網袋，熟透自然掉落時剛好接住。", "每颗芒果都套上网袋，熟透自然掉落时刚好接住。"],
      "sana-46": ["薩摩に琉球から豚が伝わったといわれるよ。今のかごしま黒豚はさつまいも入りのえさで育つよ。", "Sweet potatoes are part of the feed for Kagoshima’s black pigs.", "La dieta de los cerdos negros de Kagoshima incluye boniato.", "가고시마 흑돼지는 일정 기간 고구마가 든 사료를 먹고 자라요.", "鹿兒島黑豬在飼養後期會吃到添加地瓜的飼料。", "鹿儿岛黑猪在饲养后期会吃到添加红薯的饲料。"],
      "sana-47": ["石垣島では台湾から伝わった栽培や缶詰作りの技術が、パイン産業の発展を支えたよ。", "Look close to the ground. The fruit grows in the center of spiky leaves.", "La fruta crece cerca del suelo, en medio de hojas puntiagudas.", "땅에서 뻗은 뾰족한 잎 한가운데 열매가 맺혀요.", "鳳梨長在靠近地面的尖葉叢中央。", "菠萝长在靠近地面的尖叶丛中央。"],
      "rock-008-travel": ["国旗の黒いワシは頭が二つ。15世紀の英雄スカンデルベグの旗にも描かれていたよ。","The black eagle also flew on Skanderbeg’s banner in the 1400s.","El águila negra figuraba en la bandera de Skanderbeg en el siglo XV.","15세기 영웅 스칸데르베그의 깃발에도 검은 독수리가 있었어요.","15世紀英雄斯坎德培的旗上也有黑色雙頭鷹。","15世纪英雄斯坎德培的旗上也有黑色双头鹰。"],
      "rock-020-travel": ["フランスとスペインに挟まれた山の国。ピレネーの高い斜面が冬にはゲレンデになるよ。","High in the Pyrenees, skiers glide between France and Spain.","En los Pirineos se esquía entre Francia y España.","프랑스와 스페인 사이 피레네산맥의 비탈이 스키장이 돼요.","法國與西班牙之間的庇里牛斯山坡是冬季滑雪場。","法国与西班牙之间的比利牛斯山坡是冬季滑雪场。"],
      "rock-031-travel": ["ギョイチャイでは秋にザクロの収穫祭が開かれるよ。ぎっしり並ぶ実は豊かさの象徴なんだ。","Goychay celebrates the pomegranate harvest every autumn.","Goychay celebra la cosecha de granadas cada otoño.","괴이차이에서는 가을마다 석류 수확 축제가 열려요.","戈伊恰伊每年秋天舉辦石榴豐收節。","戈伊恰伊每年秋天举办石榴丰收节。"],
      "rock-040-travel": ["1832年のウィーンで、若い料理人フランツ・ザッハーが考案したチョコレートケーキだよ。","Young Franz Sacher created this chocolate cake in Vienna in 1832.","El joven Franz Sacher creó esta tarta en Viena en 1832.","1832년 빈에서 젊은 프란츠 자허가 만든 케이크예요.","1832年，年輕的薩赫在維也納創作了這款蛋糕。","1832年，年轻的萨赫在维也纳创作了这款蛋糕。"],
      "rock-051-travel": ["もう一つのおみやげ、あんずとつながる楽器だよ。アルメニアではあんずの木をくり抜いて作るんだ。","The duduk and your other souvenir share a tree. It’s made of apricot wood.","Este instrumento y el otro regalo vienen del albaricoquero.","또 다른 선물인 살구와 같은 나무로 만든 악기예요.","和另一件禮物杏子來自同一種樹，笛身用杏木製成。","和另一件礼物杏子来自同一种树，笛身用杏木制成。"],
      "rock-056-travel": ["運河の町ブルージュの伝統工芸。ボビンと呼ぶ小さな糸巻きを何本も交差させて模様を編むよ。","Bruges lace makers cross threads wound around little bobbins.","En Brujas se cruzan hilos enrollados en pequeños bolillos.","브뤼허에서는 여러 실패의 실을 교차해 레이스를 짜요.","布魯日工匠交錯小線軸上的絲線織成蕾絲。","布鲁日工匠交错小线轴上的丝线织成蕾丝。"],
      "rock-070-travel": ["ネレトバ川に架かる16世紀の石橋。紛争で壊れたあと、2004年に再び両岸を結んだよ。","Destroyed in war, this 16th-century bridge reopened in 2004.","El puente del siglo XVI, destruido en la guerra, reabrió en 2004.","전쟁으로 무너진 16세기 다리가 2004년 다시 이어졌어요.","戰火中被毀的16世紀石橋於2004年重建通行。","战火中被毁的16世纪石桥于2004年重建通行。"],
      "rock-100-travel": ["3月1日、健康を願って赤と白の糸飾りを贈り合うよ。コウノトリや花を見たら春の合図！","On March 1 people exchange red and white threads for good health.","El 1 de marzo se regalan hilos rojos y blancos para desear salud.","3월 1일에 건강을 빌며 빨강과 흰색 실 장식을 주고받아요.","3月1日人們互贈紅白線飾，祝福彼此健康。","3月1日人们互赠红白线饰，祝福彼此健康。"],
      "rock-112-travel": ["穀物の収穫後に残るわらが、金色の鳥に変身。ベラルーシでは人形や飾りも編むよ。","After harvest, Belarusian artisans weave straw into birds and dolls.","Tras la cosecha, los artesanos tejen aves y muñecas de paja.","수확 뒤 남은 짚으로 새와 인형을 엮어요.","收穫後的麥稈被編成金色的小鳥和人偶。","收获后的麦秆被编成金色的小鸟和人偶。"],
      "rock-191-travel": ["17世紀にフランスで注目されたクロアチア兵の首飾り。ネクタイのルーツの一つだよ。","Croatian soldiers’ scarves inspired the cravat in 17th-century France.","El pañuelo de los soldados croatas inspiró la corbata en la Francia del siglo XVII.","17세기 프랑스에서 크로아티아 병사의 목수건이 유행했어요.","17世紀克羅埃西亞士兵的領巾在法國引領潮流。","17世纪克罗地亚士兵的领巾在法国引领潮流。"],
      "rock-196-travel": ["山の村レフカラに伝わる手仕事。布の糸を抜いたところに、かがり縫いで幾何学模様を描くよ。","Lefkara artisans remove threads and stitch patterns into the gaps.","En Lefkara se retiran hilos y se bordan los huecos.","레프카라에서는 천의 실을 뽑고 빈자리에 무늬를 수놓아요.","萊夫卡拉工匠抽去布線，再於空隙繡出圖案。","莱夫卡拉工匠抽去布线，再于空隙绣出图案。"],
      "rock-203-travel": ["旅回りの人形劇団が町から町へ。チェコ語で物語を伝え、各地の人々を楽しませてきたよ。","Traveling puppeteers brought stories in Czech from town to town.","Los titiriteros ambulantes contaban cuentos en checo de pueblo en pueblo.","떠돌이 인형극단이 마을마다 체코어로 이야기를 전했어요.","巡迴木偶劇團走遍各地，用捷克語說故事。","巡回木偶剧团走遍各地，用捷克语讲故事。"],
      "rock-208-travel": ["ロスキレの入り江で5隻の船が発見されたよ。昔、敵の船を防ぐために沈められたんだ。","Five ships were sunk to block enemy vessels in Roskilde Fjord.","Se hundieron cinco barcos para proteger el fiordo de Roskilde.","로스킬레 피오르에 적을 막으려고 배 다섯 척을 가라앉혔어요.","羅斯基勒峽灣曾沉下五艘船阻擋敵船。","罗斯基勒峡湾曾沉下五艘船阻挡敌船。"],
      "rock-233-travel": ["バルト海の交易で栄えたタリン。中世の商人たちの町を、石の城壁と見張り塔が守ったよ。","Stone towers guarded Tallinn’s medieval Baltic trading port.","Torres de piedra protegían el puerto medieval de Tallin.","돌탑이 발트해의 중세 무역항 탈린을 지켰어요.","石塔曾守護波羅的海的中世紀商港塔林。","石塔曾守护波罗的海的中世纪商港塔林。"],
      "rock-246-travel": ["民族叙事詩『カレワラ』に登場する弦楽器。物語では大きな魚のあごの骨から作られるよ。","In the Kalevala, a giant pike’s jaw becomes a kantele.","En el Kalevala, la mandíbula de un lucio se convierte en kantele.","서사시 칼레발라에서는 큰 물고기 턱뼈로 칸텔레를 만들어요.","史詩中，巨魚的下顎骨被做成了琴。","史诗中，巨鱼的下颌骨被做成了琴。"],
      "rock-250-travel": ["1889年のパリ万博に合わせて建設。取り壊しの予定もあったけれど、無線通信に役立って残ったよ。","Built for the 1889 Paris fair, the tower survived thanks to radio experiments.","La torre de la exposición de 1889 se salvó gracias a la radio.","1889년 파리 만국박람회의 탑은 무선 통신 덕에 남았어요.","為1889年巴黎世博興建的鐵塔因無線通訊用途而保存。","为1889年巴黎世博会兴建的铁塔因无线通信用途而保存。"],
      "rock-268-travel": ["ジョージアのぶどうがワインに変わる場所。大きな素焼きの壺を地面に埋めて発酵させるよ。","Georgian grapes ferment in large clay vessels buried underground.","Las uvas fermentan en grandes vasijas de barro enterradas.","땅에 묻은 커다란 항아리에서 포도를 발효시켜요.","喬治亞人將大陶甕埋在地下發酵葡萄。","格鲁吉亚人将大陶瓮埋在地下发酵葡萄。"],
      "rock-276-travel": ["ドイツ南西部の「黒い森」は時計作りの里。日本で鳩時計と呼ぶ鳥は、実はカッコウだよ。","Germany’s Black Forest is famous for clocks with a calling cuckoo.","La Selva Negra es famosa por sus relojes de cuco.","독일 남서부 검은숲은 뻐꾸기시계로 유명해요.","德國西南部的黑森林以布穀鳥鐘聞名。","德国西南部的黑森林以布谷鸟钟闻名。"],
      "rock-300-travel": ["アテネの丘に建つ神殿は、町の守り神アテナにささげられたよ。オリーブの神話と同じ女神だね。","This temple honors Athena, the goddess in the olive tree legend.","El templo honra a Atenea, la diosa de la leyenda del olivo.","올리브 전설에 나오는 아테나 여신을 위한 신전이에요.","神殿獻給橄欖樹傳說中的雅典娜。","神殿献给橄榄树传说中的雅典娜。"],
      "rock-336-travel": ["国旗に描かれた金と銀の鍵。キリストが聖ペトロに天の国の鍵を授けたという聖書の話にちなむよ。","The flag’s crossed keys recall the keys of heaven given to Peter.","Las llaves de la bandera recuerdan las del cielo entregadas a Pedro.","국기의 열쇠는 베드로에게 준 천국의 열쇠를 뜻해요.","國旗的雙鑰源自聖彼得獲授天國鑰匙的故事。","国旗的双钥源自圣彼得获授天国钥匙的故事。"],
      "rock-348-travel": ["1974年、ブダペストで建築を教えていたルービックさんが、立体の動きを考えて生み出したよ。","Budapest teacher Ernő Rubik invented his cube in 1974.","El profesor Ernő Rubik inventó el cubo en Budapest en 1974.","1974년 부다페스트의 루빅 선생님이 만든 퍼즐이에요.","1974年，布達佩斯的魯比克老師發明了方塊。","1974年，布达佩斯的鲁比克老师发明了魔方。"],
      "rock-352-travel": ["海で冬を過ごしたパフィンは、春になるとアイスランドの海岸に戻り、崖の斜面に巣穴を掘るよ。","Puffins winter at sea and return to Iceland’s cliffs to nest.","Los frailecillos pasan el invierno en el mar y anidan en los acantilados islandeses.","바다에서 겨울을 난 퍼핀이 아이슬란드 절벽에 둥지를 틀어요.","海鸚在海上過冬，春天回冰島峭壁築巢。","海鹦在海上过冬，春天回冰岛峭壁筑巢。"],
      "rock-372-travel": ["昔から詩や語りに寄り添ってきた楽器。アイルランドのユーロ硬貨を裏返すとハープに会えるよ。","Ireland’s euro coins all show a harp, a symbol of its musical past.","Todas las monedas de euro irlandesas llevan un arpa.","아일랜드 유로 동전에는 모두 하프가 새겨져 있어요.","愛爾蘭發行的歐元硬幣都刻著豎琴。","爱尔兰发行的欧元硬币都刻着竖琴。"],
      "rock-380-travel": ["ベネチアの運河を進む黒い小舟。片側だけでこいでもまっすぐ進みやすいよう左右非対称なんだ。","Venetian gondolas are asymmetric to balance rowing on one side.","La góndola veneciana es asimétrica para remar desde un solo lado.","베네치아 곤돌라는 한쪽으로 노를 젓기 위해 좌우가 달라요.","威尼斯貢多拉左右不對稱，方便單側划槳。","威尼斯贡多拉左右不对称，方便单侧划桨。"],
      "rock-428-travel": ["ラトビアでは花嫁が婚礼の贈り物に手袋を編む習慣があったよ。地域ごとに色や模様も違うんだ。","Latvian brides knitted patterned mittens as wedding gifts.","Las novias letonas tejían manoplas para regalar en la boda.","라트비아 신부들은 결혼 선물로 무늬 장갑을 짰어요.","拉脫維亞新娘曾編織花紋手套作為婚禮贈禮。","拉脱维亚新娘曾编织花纹手套作为婚礼赠礼。"],
      "rock-438-travel": ["首都を見下ろす丘のお城。1938年からリヒテンシュタインの侯爵家が暮らしているよ。","The princely family has lived above Vaduz in this castle since 1938.","La familia principesca vive en este castillo desde 1938.","1938년부터 공작 가족이 사는 성이에요.","自1938年起，親王一家住在這座山城。","自1938年起，亲王一家住在这座山城。"],
      "rock-440-travel": ["リトアニアの村や道ばたに立つ十字架。木彫りや太陽のような金属の飾りを組み合わせるよ。","Lithuanian roadside crosses often combine carved wood with metal sunbursts.","Las cruces lituanas combinan madera tallada y soles de metal.","리투아니아 길가의 나무 십자가에는 금속 해 장식도 달아요.","立陶宛路旁的木雕十字架常配金屬太陽飾。","立陶宛路旁的木雕十字架常配金属太阳饰。"],
      "rock-442-travel": ["ルクセンブルクは大公を元首とする国。国章では赤いライオンのいる盾の上に冠が輝くよ。","A crown tops the red lion’s shield on the Grand Duchy’s arms.","Una corona remata el escudo del león rojo del Gran Ducado.","대공국 문장의 붉은 사자 방패 위에 관이 있어요.","大公國國徽的紅獅盾牌上方有一頂冠冕。","大公国国徽的红狮盾牌上方有一顶冠冕。"],
      "rock-470-travel": ["マルタの港に浮かぶ色鮮やかな漁船。船首の両側に、航海の無事を願う目が描かれるよ。","Painted eyes on Maltese fishing boats traditionally guard the crew.","Los ojos pintados en la proa protegen a los pescadores malteses según la tradición.","몰타 어선 뱃머리의 두 눈에는 안전을 바라는 마음이 담겼어요.","馬爾他漁船船頭畫上雙眼，祈求航行平安。","马耳他渔船船头画上双眼，祈求航行平安。"],
      "rock-492-travel": ["モナコのエルキュール港にはヨットがずらり。自動車レースのコースも港のすぐそばを通るよ。","Monaco’s race circuit runs beside the yachts of Port Hercule.","El circuito de Mónaco pasa junto a los yates de Puerto Hércules.","모나코 경주 코스는 에르퀼 항구의 요트 옆을 지나가요.","摩納哥賽道就在赫丘勒港的遊艇旁。","摩纳哥赛道就在赫丘勒港的游艇旁。"],
      "rock-498-travel": ["丘の斜面にぶどう畑が広がるモルドバ。クリコバでは石灰岩を掘った地下道でワインを寝かせるよ。","Cricova wines age in tunnels once quarried for limestone.","En Cricova el vino madura en antiguas canteras de caliza.","크리코바에서는 석회암 채굴 터널에 포도주를 저장해요.","克里科瓦利用舊石灰岩礦道陳放葡萄酒。","克里科瓦利用旧石灰岩矿道陈放葡萄酒。"],
      "rock-499-travel": ["アドリア海の奥深い湾にあるコトル。港町を守る石の壁は、背後の急な山肌をはい上がっているよ。","Stone walls climb the steep slopes behind Kotor’s harbor.","Las murallas suben la empinada montaña del puerto de Kotor.","코토르 항구 뒤 가파른 산을 따라 성벽이 올라가요.","科托爾港的石牆沿著陡峭山坡向上延伸。","科托尔港的石墙沿着陡峭山坡向上延伸。"],
      "rock-528-travel": ["海面より低い土地もあるオランダ。キンデルダイクの風車は水をくみ上げ、洪水から土地を守ったよ。","Kinderdijk’s windmills pumped water to drain low-lying land.","Los molinos de Kinderdijk drenaban las tierras bajas.","킨데르데이크 풍차는 낮은 땅의 물을 퍼 올렸어요.","小孩堤防的風車曾抽水保護低窪農地。","小孩堤防的风车曾抽水保护低洼农地。"],
      "rock-578-travel": ["南部のセーテスダール地方に伝わるセーター。濃い色の地に小さな白い点を編み込むのが特徴だよ。","Setesdal sweaters traditionally have white flecks on dark wool.","El jersey de Setesdal lleva motas blancas sobre lana oscura.","세테스달 스웨터에는 짙은 바탕에 흰 점무늬가 있어요.","塞特斯達爾傳統毛衣在深色羊毛上織出白點。","塞特斯达尔传统毛衣在深色羊毛上织出白点。"],
      "rock-616-travel": ["陶器の町ボレスワヴィエツ。小さなスポンジをスタンプのように押して、青い模様を重ねるよ。","Bolesławiec potters stamp patterns with tiny sponges.","En Bolesławiec se estampan dibujos con pequeñas esponjas.","볼레스와비에츠에서는 작은 스펀지로 무늬를 찍어요.","波蘭陶工用小海綿像蓋印章般印出花紋。","波兰陶工用小海绵像盖印章般印出花纹。"],
      "rock-620-travel": ["ポルトのサン・ベント駅では、青と白のタイルを何枚もつないでポルトガルの歴史を描いているよ。","Blue tiles tell Portugal’s history at Porto’s São Bento station.","Los azulejos de São Bento en Oporto narran la historia del país.","포르투 상벤투역의 푸른 타일은 포르투갈 역사를 보여 줘요.","波多聖本篤車站用藍白瓷磚描繪葡萄牙歷史。","波尔图圣本笃车站用蓝白瓷砖描绘葡萄牙历史。"],
      "rock-642-travel": ["ブコヴィナ地方に伝わる卵の染め方。ろうで線を描いて染めると、線の下に元の色が残るよ。","In Bukovina, wax protects patterns as Easter eggs are dyed.","En Bucovina se dibuja con cera antes de teñir los huevos.","부코비나에서는 밀랍으로 무늬를 그리고 달걀을 물들여요.","布科維納人先用蠟畫紋再染蛋，保留原色。","布科维纳人先用蜡画纹再染蛋，保留原色。"],
      "rock-643-travel": ["金属加工で栄えたトゥーラは湯沸かし器の産地。上の小さなポットで濃い紅茶を保温するよ。","Tula metalworkers made samovars that keep teapots warm on top.","Los samovares de Tula mantienen caliente la tetera encima.","툴라의 금속 장인들이 만든 사모바르 위에 찻주전자를 올려요.","圖拉的金工師製作茶炊，頂端可替茶壺保溫。","图拉的金工师制作茶炊，顶端可替茶壶保温。"],
      "rock-674-travel": ["ティターノ山の尾根に並ぶ三つの塔。国を守った塔は今も国旗の中央の紋章に描かれているよ。","The three towers of Mount Titano also appear on the national flag.","Las tres torres del monte Titano aparecen en la bandera.","티타노산의 세 탑은 국기에도 그려져 있어요.","蒂塔諾山的三座塔也出現在國旗上。","蒂塔诺山的三座塔也出现在国旗上。"],
      "rock-688-travel": ["小さな町グチャでは1961年からトランペットの祭典が開かれ、金管バンドが腕を競うよ。","Guča’s brass band contest began in 1961.","El concurso de bandas de Guča nació en 1961.","구차의 금관악대 경연은 1961년 시작됐어요.","古查的銅管樂隊比賽始於1961年。","古查的铜管乐队比赛始于1961年。"],
      "rock-703-travel": ["スロバキア中央部で羊飼いが吹いた長い縦笛。指穴はたった三つでも豊かな音色を出せるよ。","Shepherds in central Slovakia played this long flute with three finger holes.","Los pastores eslovacos tocaban esta flauta de tres orificios.","슬로바키아 목동들이 불던 긴 피리의 손가락 구멍은 세 개예요.","斯洛伐克牧羊人的長笛只有三個指孔。","斯洛伐克牧羊人的长笛只有三个指孔。"],
      "rock-705-travel": ["スロベニアの養蜂家は巣箱の正面に絵を描いたよ。昔話や村の暮らしまで小さな板に残っているんだ。","Painted hive fronts preserve Slovenian folk tales and village scenes.","Las colmenas pintadas conservan cuentos y escenas de aldea.","벌통 앞 그림에 슬로베니아의 옛이야기와 마을 풍경이 남아 있어요.","蜂箱前的彩繪保存了斯洛維尼亞的傳說與村景。","蜂箱前的彩绘保存了斯洛文尼亚的传说与村景。"],
      "rock-724-travel": ["バレンシア近郊のアルダイアは扇子作りの町。木の骨に透かし彫りを施し、絵を添えるよ。","Aldaia near Valencia is known for carved and painted fans.","Aldaia, cerca de Valencia, destaca por sus abanicos calados y pintados.","발렌시아 근처 알다이아는 조각과 그림을 넣은 부채로 유명해요.","瓦倫西亞附近的阿爾達亞以鏤雕彩扇聞名。","瓦伦西亚附近的阿尔达亚以镂雕彩扇闻名。"],
      "rock-752-travel": ["ダーラナ地方で子どものおもちゃとして彫られた木馬。今ではスウェーデンを代表するおみやげだよ。","Dalarna’s carved wooden horses began as children’s toys.","Los caballitos de madera de Dalarna nacieron como juguetes.","달라르나의 목마는 아이들 장난감에서 시작됐어요.","達拉納的木雕小馬原是兒童玩具。","达拉纳的木雕小马原是儿童玩具。"],
      "rock-756-travel": ["ジュラ山脈の時計の町では、小さな部品が見えるよう、自然光が入る大きな窓の工房が並んだよ。","Jura watchmakers needed big windows for delicate work in daylight.","Los relojeros del Jura usaban grandes ventanales para trabajar con luz natural.","쥐라산맥 시계 공방은 작은 부품을 보려고 창을 크게 냈어요.","汝拉山區的製錶工坊靠大窗採光，看清細小零件。","汝拉山区的制表工坊靠大窗采光，看清细小零件。"],
      "rock-792-travel": ["トルコの家や店先で見かける青いガラスの目。悪いまなざしから身を守るというお守りだよ。","In Türkiye, blue glass eyes are charms against the evil eye.","En Turquía este ojo de vidrio protege del mal de ojo según la tradición.","튀르키예에서는 푸른 유리 눈을 액막이로 걸어요.","土耳其人常掛上藍色玻璃眼睛祈求避邪。","土耳其人常挂上蓝色玻璃眼睛祈求避邪。"],
      "rock-804-travel": ["ウクライナの黒い土が育てるのは小麦だけじゃないよ。広いひまわり畑の種から食用油をしぼるんだ。","Ukraine’s black soils support both wheat and sunflowers for cooking oil.","La tierra negra de Ucrania da trigo y girasoles para aceite.","우크라이나의 흑토에서는 밀과 식용유용 해바라기가 자라요.","烏克蘭黑土也種植用來榨油的向日葵。","乌克兰黑土也种植用来榨油的向日葵。"],
      "rock-807-travel": ["湖の町オフリドの人工真珠。地元の魚のうろこから作る液を塗って、独特の光沢を出すよ。","Ohrid artisans coat beads with a mixture made from local fish scales.","Las perlas artesanales de Ohrid brillan gracias a escamas de pez.","오흐리드의 인공 진주는 물고기 비늘로 만든 액을 발라 빛을 내요.","奧赫里德工匠用魚鱗製成的塗液為人造珍珠增光。","奥赫里德工匠用鱼鳞制成的涂液为人造珍珠增光。"],
      "rock-826-travel": ["ロンドンでは馬が引く乗合馬車の時代から、屋根の上にもお客さんを乗せていたんだよ。","London’s horse-drawn buses already carried passengers on the roof.","Los antiguos ómnibus de caballos de Londres ya llevaban pasajeros en el techo.","런던에서는 말이 끌던 버스 시절에도 지붕에 승객을 태웠어요.","倫敦在公共馬車時代就有乘客坐在車頂。","伦敦在公共马车时代就有乘客坐在车顶。"],
      "rock-008": ["アルバニアのパン屋に並ぶ朝の定番。バルカン各地で親しまれる薄い生地のパイだよ。", "Thin layers of pastry wrap around spinach or cheese.", "Finas capas de masa envuelven espinacas o queso.", "얇은 반죽을 겹쳐 시금치나 치즈를 넣고 구워요.", "薄麵皮層層包住菠菜或起司，再放進烤箱。", "薄面皮层层包住菠菜或奶酪，再放进烤箱。"],
      "rock-020": ["ピレネー山中の冬のごちそう。寒さに強いキャベツとじゃがいもをつぶして焼くよ。", "This Pyrenean winter dish combines mashed potatoes and cabbage.", "Este plato de invierno de los Pirineos lleva patata y col machacadas.", "피레네산맥의 겨울 요리로 양배추와 감자를 으깨 구워요.", "庇里牛斯山區的冬日料理，把高麗菜和馬鈴薯搗碎煎香。", "比利牛斯山区的冬日料理，把卷心菜和土豆捣碎煎香。"],
      "rock-031": ["アゼルバイジャンでは地方ごとにじゅうたんの柄が違うよ。織り方は家族の中で受け継がれてきたんだ。", "Patterns and colors vary from one weaving region to another.", "Los motivos y colores del tejido varían según la región.", "지역마다 실의 색과 짜 넣는 무늬가 달라요.", "不同地區織出的圖案和配色各有特色。", "不同地区织出的图案和配色各有特色。"],
      "rock-040": ["ウィーンでは宮廷や貴族が音楽家を支えたよ。今も舞踏会のワルツを弦の音が彩るんだ。", "Violins carry the lilting tunes of waltzes at Viennese balls.", "Los violines llevan la melodía del vals en los bailes de Viena.", "빈의 무도회에서 바이올린이 경쾌한 왈츠 선율을 연주해요.", "維也納舞會上，小提琴奏出輕快的圓舞曲旋律。", "维也纳舞会上，小提琴奏出轻快的圆舞曲旋律。"],
      "rock-051": ["アルメニアの国旗の一番下は、名産のあんずの実に似たオレンジ色だよ。", "The duduk is an Armenian wind instrument carved from apricot wood.", "Con la madera del albaricoquero se fabrica el duduk, un instrumento de viento.", "살구나무로 전통 관악기 두둑을 만들어요.", "亞美尼亞的傳統管樂器杜杜克笛是用杏木做的。", "亚美尼亚的传统管乐器杜杜克笛是用杏木做的。"],
      "rock-056": ["四角くて軽いブリュッセル風と、砂糖の粒が香ばしいリエージュ風。町の名がついた二つの味だよ。", "Pearl sugar caramelizes into crisp patches in Liège waffles.", "El azúcar perlado se carameliza y da un toque crujiente al gofre de Lieja.", "리에주식은 반죽 속 굵은 설탕이 구워지며 바삭해져요.", "列日鬆餅裡的珍珠糖烤成焦糖，吃起來脆脆的。", "列日华夫饼里的珍珠糖烤成焦糖，吃起来脆脆的。"],
      "rock-070": ["サラエボの旧市街には銅細工の職人通りがあるよ。小さなポットでいれるコーヒーも街の名物なんだ。", "Finely ground coffee foams as it heats in the little pot.", "El café molido muy fino forma espuma al calentarse en la jarrita.", "고운 커피 가루와 물을 주전자에 넣고 데우면 거품이 올라와요.", "細咖啡粉和水在小壺裡加熱，表面會浮起泡沫。", "细咖啡粉和水在小壶里加热，表面会浮起泡沫。"],
      "rock-100": ["バルカン山脈のふもとは「バラの谷」。香りが逃げないよう朝早く花を摘んで香油を作るよ。", "In the Valley of Roses, fragrant petals yield rose oil.", "En el Valle de las Rosas se extrae aceite de los pétalos.", "장미 계곡에서는 향긋한 꽃잎으로 장미 기름을 만들어요.", "玫瑰谷的人們用芬芳的花瓣提煉玫瑰精油。", "玫瑰谷的人们用芬芳的花瓣提炼玫瑰精油。"],
      "rock-112": ["涼しい土地で育つ亜麻から布を織るよ。赤い伝統刺しゅうの模様は国旗にも描かれているんだ。", "Red thread forms diamonds and other patterns on cloth made from flax.", "Sobre la tela de lino se bordan rombos y otros motivos con hilo rojo.", "아마 줄기로 만든 천에 빨간 실로 마름모 같은 무늬를 수놓아요.", "用亞麻莖織成布，再用紅線繡出菱形等圖案。", "用亚麻茎织成布，再用红线绣出菱形等图案。"],
      "rock-191": ["アドリア海沿いのイストリア半島では、古代ローマ時代からオリーブ油が作られてきたよ。", "The Istrian peninsula on the Adriatic is known for its olive oil.", "La península de Istria, en el Adriático, destaca por su aceite de oliva.", "아드리아해에 면한 이스트리아반도는 올리브유로 유명해요.", "面向亞得里亞海的伊斯特拉半島盛產橄欖油。", "面向亚得里亚海的伊斯特拉半岛盛产橄榄油。"],
      "rock-196": ["キプロス島で受け継がれるチーズ。乳を固めたあとに熱を加えるので、焼いても形が残りやすいよ。", "It holds its shape on the grill. In Cyprus, people also eat it with watermelon!", "Conserva su forma a la parrilla. ¡En Chipre también se come con sandía!", "구워도 모양이 잘 유지돼요. 키프로스에서는 수박과 함께 먹기도 해요!", "烤過還能保持形狀，在賽普勒斯也有人配西瓜吃！", "烤过还能保持形状，在塞浦路斯也有人配西瓜吃！"],
      "rock-203": ["ボヘミアの森はガラス炉の燃料や原料になる木灰を供給し、ガラス産業を育てたよ。", "Tiny facets cut into the glass catch the light and sparkle.", "Las pequeñas facetas talladas en el vidrio brillan al recibir la luz.", "유리에 새긴 작은 면들이 빛을 받아 반짝여요.", "玻璃上切磨出的小切面在光線下閃閃發亮。", "玻璃上切磨出的小切面在光线下闪闪发亮。"],
      "rock-208": ["デンマークでは「ウィーンのパン」と呼ぶよ。オーストリアのパン職人が伝えた製法に由来するんだ。", "Folding butter into the dough again and again makes flaky layers.", "Al doblar la masa con mantequilla se forman capas crujientes.", "반죽과 버터를 여러 번 접어 바삭한 층을 만들어요.", "麵糰夾入奶油反覆摺疊，烤出層層酥皮。", "面团夹入黄油反覆折叠，烤出层层酥皮。"],
      "rock-233": ["北の冷涼な気候でも育つライ麦。エストニアの食卓では、酸味のある黒パンが長く親しまれてきたよ。", "Fermentation gives this dark bread a gentle tang.", "La fermentación da a este pan oscuro un toque ácido.", "짙은 색의 빵으로 발효로 생긴 은은한 신맛이 나요.", "這種深色麵包帶著發酵產生的微微酸味。", "这种深色面包带着发酵产生的微微酸味。"],
      "rock-246": ["湖畔の小屋にも街の家にもサウナがあるフィンランド。桶の水を熱い石にかけて蒸気を楽しむよ。", "Water ladled onto hot stones creates steam called löyly.", "Al echar agua sobre piedras calientes se forma un vapor llamado löyly.", "바가지로 뜨거운 돌에 물을 끼얹으면 뢰윌뤼라는 수증기가 피어올라요.", "用勺子舀水澆在熱石上，就會升起稱為 löyly 的蒸氣。", "用勺子舀水浇在热石上，就会升起称为 löyly 的蒸气。"],
      "rock-250": ["フランスではクロワッサンなどを「ウィーン風のパン」と呼ぶよ。オーストリアの菓子パンと縁があるんだ。", "Its French name means crescent moon. Look for the many thin layers.", "Su nombre francés significa luna creciente. Fíjate en sus finas capas.", "프랑스어로 초승달이라는 뜻이에요. 얇은 결이 겹겹이 쌓여 있어요.", "法文名字的意思是新月，剝開能看到層層薄片。", "法文名字的意思是新月，剥开能看到层层薄片。"],
      "rock-268": ["コーカサス地方のジョージアでは、約8000年前の土器からワイン造りの痕跡が見つかったよ。", "Grapes ferment in large clay vessels called qvevri buried in the ground.", "La uva fermenta en grandes vasijas de barro enterradas llamadas qvevri.", "크베브리라는 큰 토기를 땅에 묻고 그 안에서 포도를 발효시켜요.", "把叫做 qvevri 的大陶甕埋進地下，讓葡萄在裡面發酵。", "把叫做 qvevri 的大陶瓮埋进地下，让葡萄在里面发酵。"],
      "rock-276": ["南ドイツのパン屋の看板にもなる結び目の形。ミュンヘンでは白ソーセージのお供にするよ。", "Bakers twist a rope of dough into a loose knot.", "Se cruzan los extremos de una tira de masa para formar un nudo.", "길게 늘인 반죽 양 끝을 꼬아 매듭 모양으로 만들어요.", "把長條麵糰兩端交叉，繞成繩結的形狀。", "把长条面团两端交叉，绕成绳结的形状。"],
      "rock-300": ["古代アテネでは女神アテナがオリーブの木を授けたという神話が伝わるよ。", "Fresh olives taste bitter. Soaking them in brine helps remove the bitterness.", "Las aceitunas recién cogidas son amargas. La salmuera suaviza su sabor.", "갓 딴 올리브는 써서 소금물 등에 담가 쓴맛을 빼요.", "剛摘下的橄欖很苦，泡鹽水可以去掉苦味。", "刚摘下的橄榄很苦，泡盐水可以去掉苦味。"],
      "rock-336": ["バチカンのサン・ピエトロ大聖堂は完成まで約120年。大ドームの設計にはミケランジェロも参加したよ。", "Michelangelo helped design the great dome you see on the model.", "Miguel Ángel participó en el diseño de la gran cúpula que ves en la maqueta.", "모형에서 보이는 커다란 돔은 미켈란젤로도 설계에 참여했어요.", "模型上的大圓頂十分醒目，米開朗基羅也參與了它的設計。", "模型上的大圆顶十分醒目，米开朗基罗也参与了它的设计。"],
      "rock-348": ["セゲドやカロチャはパプリカの産地。赤い実を乾かして粉にし、煮込み料理を彩るよ。", "Dried red peppers are ground into a powder that colors and flavors goulash.", "Los pimientos rojos secos y molidos dan color y sabor al gulás.", "빨간 고추를 말려 가루로 만들어 굴라시에 색과 풍미를 더해요.", "把紅椒曬乾磨成粉，為匈牙利燉湯增添色澤和香氣。", "把红椒晒干磨成粉，为匈牙利炖汤增添色泽和香气。"],
      "rock-352": ["北極圏に近い島でトマトが育つ秘密は火山の熱。地下から湧くお湯で温室を暖めるんだ。", "Geothermal heat keeps tomato greenhouses warm in chilly Iceland.", "En Islandia, el calor de la tierra calienta los invernaderos de tomates.", "추운 아이슬란드에서도 지열로 온실을 데워 토마토를 키워요.", "冰島雖然寒冷，卻能用地熱為番茄溫室保暖。", "冰岛虽然寒冷，却能用地热为番茄温室保暖。"],
      "rock-372": ["聖パトリックが三つの葉を使って教えを説いたという伝説があり、アイルランドの象徴になったよ。", "This three-leaf symbol of Ireland is worn on St Patrick’s Day.", "Este símbolo irlandés de tres hojas se lleva el día de San Patricio.", "성 패트릭의 날에 다는 세 잎 모양의 아일랜드 상징이에요.", "愛爾蘭的象徵有三片小葉，人們在聖派翠克節佩戴它。", "爱尔兰的象征有三片小叶，人们在圣帕特里克节佩戴它。"],
      "rock-380": ["ナポリ生まれのピザ。赤いトマト、白いチーズ、緑のバジルがイタリア国旗の色と同じだね。", "Tomato, mozzarella and basil match the red, white and green of Italy’s flag.", "Tomate, mozzarella y albahaca lucen los tres colores de la bandera italiana.", "토마토와 모차렐라, 바질은 이탈리아 국기의 빨강, 하양, 초록과 같아요.", "紅番茄、白乳酪、綠羅勒，正好是義大利國旗的三種顏色。", "红番茄、白奶酪、绿罗勒，正好是意大利国旗的三种颜色。"],
      "rock-428": ["バルト海岸で見つかる琥珀は大昔の木の樹脂。古代には遠く地中海まで運ばれたよ。", "Amber is fossilized tree resin. Pieces wash up on Baltic shores.", "El ámbar es resina de árbol fosilizada. El mar Báltico lo lleva a la costa.", "호박은 나무 수지가 굳은 화석으로 발트해 연안에 밀려오기도 해요.", "琥珀是遠古樹脂形成的化石，有時會被沖上波羅的海沿岸。", "琥珀是远古树脂形成的化石，有时会被冲上波罗的海沿岸。"],
      "rock-438": ["小さな公国が独自の切手を出したのは1912年。首都ファドゥーツには郵便博物館もあるよ。", "Tiny stamps show local sights such as Alpine peaks and castles.", "En estos sellos caben paisajes de los Alpes y castillos del país.", "작은 우표에 알프스산맥과 성 같은 풍경을 담아요.", "小小的郵票畫著阿爾卑斯山和城堡等風景。", "小小的邮票画着阿尔卑斯山和城堡等风景。"],
      "rock-440": ["リトアニアの婚礼で親しまれるお菓子。回る棒に生地をかけて焼くと木の枝のような角ができるよ。", "Batter drips from a rotating spit and bakes into little branches.", "La masa gotea sobre un asador giratorio y forma pequeñas ramas.", "회전하는 꼬챙이에 반죽을 부어 구우면 나뭇가지 모양이 생겨요.", "一邊轉動烤軸一邊淋麵糊，烤出樹枝般的尖角。", "一边转动烤轴一边淋面糊，烤出树枝般的尖角。"],
      "rock-442": ["ルクセンブルクの冬の市で人気の屋台料理。すりおろしたじゃがいもを丸く揚げ焼きにするよ。", "Grated potatoes and onions are fried in flat, crisp rounds.", "Se fríen tortitas de patata rallada con cebolla.", "감자를 갈아 양파와 섞고 납작하게 부쳐요.", "馬鈴薯刨絲拌入洋蔥，壓成小圓餅煎脆。", "土豆刨丝拌入洋葱，压成小圆饼煎脆。"],
      "rock-470": ["乾いたマルタの畑を囲むウチワサボテン。夏に実る果物を冷やして食べたりジャムにしたりするよ。", "A prickly pear hides sweet flesh under its spiny skin.", "La piel espinosa del higo chumbo esconde una pulpa dulce.", "선인장 열매의 가시 돋친 껍질 속에는 달콤한 과육이 있어요.", "仙人掌果帶刺的外皮下藏著香甜的果肉。", "仙人掌果带刺的外皮下藏着香甜的果肉。"],
      "rock-492": ["1929年に始まったモナコの自動車レース。港やホテルのそばの公道がコースに変わるよ。", "For the Monaco Grand Prix, city streets become a racetrack.", "En el Gran Premio de Mónaco las calles se convierten en un circuito.", "모나코 그랑프리 때는 평소 다니던 시내 도로가 경주장이 돼요.", "摩納哥大獎賽期間，市區街道就變成了賽道。", "摩纳哥大奖赛期间，市区街道就变成了赛道。"],
      "rock-498": ["モルドバの村ホジネシュティは陶芸の里。地元の粘土を使った器作りが家族に受け継がれてきたよ。", "On a spinning wheel, a potter shapes a round belly and narrow neck.", "En el torno se moldea una panza redonda y un cuello estrecho.", "물레를 돌려 둥근 몸통과 좁은 목을 빚어요.", "陶工轉動拉坯機，捏出圓鼓鼓的壺身和細長的壺頸。", "陶工转动拉坯机，捏出圆鼓鼓的壶身和细长的壶颈。"],
      "rock-499": ["海と山の空気が出会うニェグシ村。塩漬けの肉をいぶし、風に当ててじっくり乾かすよ。", "In this mountain village, salted ham is smoked over beech wood and dried.", "En este pueblo de montaña se ahúma el jamón con madera de haya y se seca.", "산골 마을에서 소금에 절인 돼지 뒷다리를 너도밤나무 연기로 훈제해 말려요.", "山村裡的人把豬腿醃好，用山毛櫸木燻香再風乾。", "山村里的人把猪腿腌好，用山毛榉木熏香再风干。"],
      "rock-528": ["16世紀にオランダに伝わったチューリップ。珍しい球根に驚くほど高い値がついた時代もあったよ。", "Bulbs planted in autumn turn fields into stripes of color in spring.", "Los bulbos plantados en otoño llenan los campos de franjas de color en primavera.", "가을에 구근을 심으면 봄에는 들판에 알록달록한 줄무늬가 생겨요.", "秋天種下球根，春天花田就會出現一道道彩色條紋。", "秋天种下球根，春天花田就会出现一道道彩色条纹。"],
      "rock-578": ["氷河が削った深い入り江、フィヨルド。波が穏やかで冷たい海はサーモンの養殖に向いているよ。", "Along Norway’s coast, salmon grow in large floating net pens.", "En la costa noruega se crían salmones en grandes redes flotantes.", "노르웨이 해안에서는 바다에 커다란 그물 가두리를 띄워 연어를 키워요.", "挪威沿海有人在海灣裡用大型浮網箱養鮭魚。", "挪威沿海有人在海湾里用大型浮网箱养三文鱼。"],
      "rock-616": ["ポーランドのクリスマスイブには、肉を使わずキャベツやきのこを包む家庭が多いよ。", "Some dumplings hold potato and cheese. Sweet ones can have fruit inside.", "Hay rellenos de patata y queso y también versiones dulces con fruta.", "감자와 치즈를 넣기도 하고 과일을 넣어 달콤하게 만들기도 해요.", "除了馬鈴薯和乳酪餡，也有包水果的甜口味。", "除了土豆和奶酪馅，也有包水果的甜口味。"],
      "rock-620": ["大西洋に面したポルトガル。港町マトジニョシュでは漁業とともに魚の缶詰作りが発達したよ。", "Colorful wrappers often dress up tins of sardines in oil or tomato sauce.", "Envoltorios de colores adornan las latas de sardinas en aceite o tomate.", "기름이나 토마토소스에 담근 정어리 통조림을 알록달록한 종이로 싸요.", "油漬或茄汁沙丁魚罐頭常包著色彩鮮豔的紙。", "油渍或茄汁沙丁鱼罐头常包着色彩鲜艳的纸。"],
      "rock-642": ["アメリカ大陸から渡ってきた穀物。ルーマニアでは粉を煮て、主食のママリガにするよ。", "Stir cornmeal into boiling water to make a thick dish called mămăligă.", "Al cocer y remover harina de maíz se obtiene la mămăligă.", "옥수숫가루를 저어 가며 끓이면 전통 음식 머멀리거가 돼요.", "玉米粉加水邊煮邊攪，就成了傳統玉米糊 mămăligă。", "玉米粉加水边煮边搅，就成了传统玉米糊 mămăligă。"],
      "rock-643": ["ロシアで最初のマトリョーシカが作られたのは19世紀末。中から次々に小さな人形が出てくるよ。", "Open one wooden doll and a smaller one appears inside.", "Dentro de cada muñeca de madera aparece otra más pequeña.", "나무 인형을 열면 더 작은 인형이 차례로 나와요.", "打開木娃娃，裡面還藏著一個又一個更小的娃娃。", "打开木娃娃，里面还藏着一个又一个更小的娃娃。"],
      "rock-674": ["名前は「三つの山のケーキ」。ティターノ山に立つ三つの塔にちなんだウエハース菓子だよ。", "Round wafers are stacked in layers with chocolate around the rim.", "Se apilan obleas redondas y se cubre el borde con chocolate.", "둥근 웨하스를 겹겹이 쌓고 가장자리에 초콜릿을 입혀요.", "圓形威化餅層層疊起，四周裹上巧克力。", "圆形威化饼层层叠起，四周裹上巧克力。"],
      "rock-688": ["セルビアの果樹園で育つプラム。ジャムのほか、伝統の蒸留酒スリヴォヴィツァにもなるよ。", "Plums cook down into pekmez, a thick spread for bread.", "Las ciruelas se cuecen hasta formar pekmez, una pasta para untar en pan.", "자두를 오래 졸여 만든 페크메즈를 빵에 발라 먹어요.", "李子慢慢熬成濃稠的果醬 pekmez，適合抹在麵包上。", "李子慢慢熬成浓稠的果酱 pekmez，适合抹在面包上。"],
      "rock-703": ["山地で羊を飼ってきたスロバキア。羊乳チーズのブリンザを小さなじゃがいも団子にからめるよ。", "Tiny potato dumplings are coated in tangy sheep’s milk cheese.", "Se mezclan pequeñas bolitas de patata con queso de oveja.", "작은 감자 수제비에 양젖 치즈를 버무려요.", "小巧的馬鈴薯麵疙瘩拌上羊奶乳酪。", "小巧的土豆面疙瘩拌上羊奶奶酪。"],
      "rock-705": ["スロベニアは養蜂の盛んな土地。地元出身の養蜂家の誕生日、5月20日は「世界ミツバチの日」だよ。", "Slovenian beekeepers traditionally paint stories on the front of hives.", "En Eslovenia es tradición pintar escenas de cuentos en las colmenas.", "슬로베니아에는 벌통 앞면에 이야기를 그림으로 그리는 전통이 있어요.", "斯洛維尼亞有在蜂箱正面畫上故事場景的傳統。", "斯洛文尼亚有在蜂箱正面画上故事场景的传统。"],
      "rock-724": ["バレンシアの湖の周りには水田が広がるよ。地元のお米を平たい鍋で炊き上げる料理なんだ。", "In Valencia, rice soaks up broth in a wide, shallow pan.", "En Valencia se cocina el arroz en una sartén ancha y baja para que absorba el caldo.", "발렌시아에서는 넓고 얕은 팬에 쌀을 넣고 육수를 흡수시키며 익혀요.", "瓦倫西亞的米飯料理，用寬而淺的鍋讓米粒吸飽高湯。", "瓦伦西亚的米饭料理，用宽而浅的锅让米粒吸饱高汤。"],
      "rock-752": ["スウェーデンの森に自生するコケモモ。酸味のある赤いジャムを肉団子に添えるのが定番だよ。", "A classic pairing is cream sauce and tart lingonberry jam.", "Se suelen acompañar con salsa de nata y mermelada de arándanos rojos.", "크림소스와 새콤달콤한 링곤베리 잼을 곁들여요.", "常配上奶油醬和酸甜的越橘果醬。", "常配上奶油酱和酸甜的越橘果酱。"],
      "rock-756": ["19世紀のスイスで、ミルクを加えたり、長時間練って口どけをよくしたりする技術が発達したよ。", "A Swiss technique called conching mixes chocolate for hours to make it smooth.", "El conchado suizo mezcla el chocolate durante horas para darle suavidad.", "스위스에서 초콜릿을 오랫동안 섞어 부드럽게 하는 기술이 탄생했어요.", "瑞士發展出長時間攪拌巧克力的精煉技術，讓口感更滑順。", "瑞士发展出长时间搅拌巧克力的精炼技术，让口感更滑顺。"],
      "rock-792": ["トルコ語で「回る」という意味を持つドネル。大きな肉を回転させて焼き、表面から薄くそぐよ。", "Meat turns on a vertical spit. Thin slices are shaved off the cooked outside.", "La carne gira en un asador vertical y se corta en láminas por fuera.", "세로 꼬챙이에 쌓은 고기를 돌려 구우며 익은 겉면부터 얇게 썰어요.", "肉串直立旋轉烤熟，再從外層削下薄片。", "肉串直立旋转烤熟，再从外层削下薄片。"],
      "rock-804": ["腐植を多く含む黒い土、チェルノーゼム。ウクライナの豊かな小麦畑を支えているよ。", "Wheat thrives in Ukraine’s rich black soil, called chernozem.", "El trigo crece en la fértil tierra negra de Ucrania, el chernozem.", "우크라이나의 비옥한 검은 흙인 체르노젬에서 밀이 자라요.", "烏克蘭大片肥沃的黑土適合小麥生長。", "乌克兰大片肥沃的黑土适合小麦生长。"],
      "rock-807": ["北マケドニアでは秋に家族で唐辛子を焼くよ。赤く熟した実で保存食のアイバルを作るんだ。", "Many green peppers are picked before they ripen to red.", "Muchos pimientos verdes se recogen antes de que maduren y se vuelvan rojos.", "풋고추는 보통 빨갛게 익기 전에 수확해요.", "許多青辣椒是在成熟變紅前採收的。", "许多青辣椒是在成熟变红前采收的。"],
      "rock-826": ["17世紀に海を渡って英国に届いたお茶。19世紀には午後に軽食と楽しむ習慣も広まったよ。", "Afternoon tea often includes little sandwiches and scones.", "El té de la tarde suele servirse con pequeños sándwiches y panecillos llamados scones.", "애프터눈 티에는 작은 샌드위치와 스콘을 곁들여요.", "英式下午茶常用小三明治和司康搭配紅茶。", "英式下午茶常用小三明治和司康搭配红茶。"],
      "deep-004-travel": ["北部のトルクメンの人々が織るじゅうたんには、赤い地に幾何学模様が並ぶものがあるよ。","Turkmen weavers in northern Afghanistan repeat geometric motifs on red wool.","En el norte los tejedores turcomanos repiten figuras sobre lana roja.","북부 투르크멘 직공들은 붉은 바탕에 기하학무늬를 짜요.","阿富汗北部的土庫曼人常在紅底織出幾何紋。","阿富汗北部的土库曼人常在红底织出几何纹。"],
      "deep-050-travel": ["ダッカを走る三輪タクシー。背もたれや車体に職人が花や鳥、映画の場面まで描くよ。","Dhaka artists paint flowers, birds and movie scenes on cycle rickshaws.","En Daca se pintan flores, aves y escenas de cine en los triciclos.","다카의 릭샤에는 꽃과 새, 영화 장면까지 그려요.","達卡人力三輪車上畫著花鳥和電影場景。","达卡人力三轮车上画着花鸟和电影场景。"],
      "deep-064-travel": ["ブータンは現地の言葉で「雷龍の国」。国旗の白い龍は、豊かさを表す宝石を握っているよ。","Bhutan’s local name means Land of the Thunder Dragon. Its dragon holds jewels.","En la tierra del dragón del trueno, el dragón de la bandera sostiene joyas.","천둥용의 나라 부탄의 국기에는 보석을 쥔 용이 있어요.","不丹自稱雷龍之國，國旗上的白龍抓著寶珠。","不丹自称雷龙之国，国旗上的白龙抓着宝珠。"],
      "deep-096-travel": ["首都のカンポン・アイールでは、川の上に家や学校が並ぶよ。移動には木の歩道や水上タクシーを使うんだ。","In Kampong Ayer, boardwalks and water taxis link homes and schools on stilts.","En Kampong Ayer las pasarelas y lanchas unen casas y escuelas.","캄퐁아예르에서는 나무 길과 수상 택시로 집과 학교를 오가요.","水上村的住家和學校靠木棧道與水上計程車連接。","水上村的住家和学校靠木栈道与水上出租车连接。"],
      "deep-104-travel": ["仏塔が並ぶバガンは漆器の産地。竹を編んだ器に漆を重ね、細い線を刻んで色を入れるよ。","Bagan artisans lacquer bamboo, then fill fine engraved lines with color.","En Bagán se laca el bambú y se colorean líneas grabadas.","바간에서는 대나무에 옻을 칠하고 새긴 선에 색을 넣어요.","蒲甘工匠在竹胎上髹漆，再刻線填色。","蒲甘工匠在竹胎上髹漆，再刻线填色。"],
      "deep-116-travel": ["12世紀にヒンドゥー教の神ヴィシュヌにささげられた寺院。今はカンボジアの国旗にも描かれているよ。","Built for Vishnu in the 12th century, Angkor Wat also appears on Cambodia’s flag.","Este templo del siglo XII dedicado a Visnú figura en la bandera.","12세기에 비슈누에게 바친 사원이 지금은 국기에도 있어요.","這座12世紀供奉毗濕奴的寺院也出現在國旗上。","这座12世纪供奉毗湿奴的寺院也出现在国旗上。"],
      "deep-144-travel": ["スリランカ南西部で育つ香辛料。職人が枝の内側の薄い皮を何枚も重ね、細い筒に仕上げるよ。","In southwestern Sri Lanka, peelers layer thin inner bark into cinnamon quills.","En el suroeste se enrollan finas capas de corteza interior.","스리랑카 남서부에서는 얇은 속껍질을 여러 겹 말아요.","斯里蘭卡西南部的工匠把薄薄的內樹皮捲成肉桂棒。","斯里兰卡西南部的工匠把薄薄的内树皮卷成肉桂棒。"],
      "deep-156-travel": ["江西省の景徳鎮は磁器の町。白い器にコバルトで絵を描いた青花磁器が、海を渡って世界に広まったよ。","Jingdezhen’s cobalt-painted porcelain traveled overseas by ship.","La porcelana de Jingdezhen decorada con cobalto viajó por mar.","징더전에서 코발트로 그린 청화백자가 바다를 건넜어요.","江西景德鎮用鈷料繪製的青花瓷遠銷海外。","江西景德镇用钴料绘制的青花瓷远销海外。"],
      "deep-158-travel": ["山あいの平渓では、かつて無事を知らせる合図に使ったという天灯。今は願いを書いて空へ送るよ。","Once said to signal safety, Pingxi lanterns now carry wishes skyward.","En Pingxi los faroles antes señalaban seguridad y hoy llevan deseos.","핑시에서 무사함을 알리던 천등에 지금은 소원을 적어요.","平溪天燈相傳曾用來報平安，如今寄託心願。","平溪天灯相传曾用来报平安，如今寄托心愿。"],
      "deep-356-travel": ["ムガル帝国の皇帝シャー・ジャハーンが、亡き皇妃をしのんでアグラに建てた白大理石の墓廟だよ。","Shah Jahan built this marble tomb in Agra in memory of his wife.","Shah Jahan levantó esta tumba de mármol en Agra en memoria de su esposa.","샤 자한이 세상을 떠난 아내를 기리며 아그라에 세운 대리석 무덤이에요.","沙賈汗為紀念亡妻，在阿格拉興建白色大理石陵墓。","沙贾汗为纪念亡妻，在阿格拉兴建白色大理石陵墓。"],
      "deep-360-travel": ["ジャワ島などに伝わるろうけつ染め。布にろうで絵を描くと、そこだけ染料が染み込まないんだ。","Javanese artisans draw with wax to keep dye out of parts of the cloth.","En Java se dibuja con cera para que el tinte no penetre en ciertas zonas.","자바에서는 천에 밀랍으로 그려 염색되지 않을 무늬를 만들어요.","爪哇工匠用蠟畫圖，讓染料無法滲入花紋。","爪哇工匠用蜡画图，让染料无法渗入花纹。"],
      "deep-392-travel": ["広島の平和記念公園には、平和を願って世界中の人が折った千羽鶴が届くよ。","People send folded cranes to Hiroshima Peace Memorial Park as wishes for peace.","Llegan grullas de todo el mundo al Parque de la Paz de Hiroshima.","세계 각지에서 평화를 기원하는 종이학이 히로시마에 도착해요.","世界各地的人把祈願和平的千紙鶴送到廣島。","世界各地的人把祈愿和平的千纸鹤送到广岛。"],
      "deep-398-travel": ["草原に響く二本弦の楽器。カザフの人々は「キュイ」という器楽曲で伝説や歴史を語り継いできたよ。","Kazakh musicians tell stories through küy pieces on this two-stringed lute.","Los músicos kazajos narran historias con las dos cuerdas de la dombra.","카자흐 사람들은 두 줄 돔브라로 전설을 연주해 전했어요.","哈薩克人用兩弦冬不拉演奏樂曲，傳承故事。","哈萨克人用两弦冬不拉演奏乐曲，传承故事。"],
      "deep-408-travel": ["中国との国境にそびえる白頭山。山頂の大きなくぼみに水がたまり、深い湖「天池」ができたよ。","A volcanic crater on the border with China holds a deep lake at Mount Paektu.","En la frontera con China, el cráter del Paektu alberga un lago profundo.","중국과의 국경에 솟은 백두산 분화구에 물이 고여 천지가 생겼어요.","中朝邊境的長白山火山口積水形成天池。","中朝边境的长白山火山口积水形成天池。"],
      "deep-410-travel": ["旧正月のソルラルや結婚式で着る韓服。短い上着はチョゴリ、ふんわり広がるスカートはチマだよ。","For weddings or Lunar New Year, a jeogori jacket pairs with a chima skirt.","En bodas o Año Nuevo lunar se combinan la chaqueta jeogori y la falda chima.","설날이나 결혼식에 입는 한복의 저고리와 치마예요.","春節或婚禮穿的韓服，短上衣搭配寬大的裙子。","春节或婚礼穿的韩服，短上衣搭配宽大的裙子。"],
      "deep-417-travel": ["キルギスの白いフェルト帽。高くとがった形は、天山山脈の雪をかぶった峰に例えられるよ。","This white felt hat recalls the snowy peaks of the Tian Shan.","Este gorro de fieltro blanco recuerda las cumbres nevadas del Tian Shan.","하얀 펠트 모자는 톈산산맥의 눈 덮인 봉우리를 닮았어요.","白氈帽的輪廓讓人聯想到天山雪峰。","白毡帽的轮廓让人联想到天山雪峰。"],
      "deep-418-travel": ["長さの違う竹の管を束ねたラオスの楽器。息を吹いても吸っても音が出るよ。歌や踊りの大切な相棒だね。","This Lao bamboo mouth organ sounds as the player breathes in and out.","Este órgano de bambú laosiano suena al inhalar y exhalar.","라오스 대나무 악기는 숨을 들이쉬고 내쉴 때 모두 소리가 나요.","寮國竹笙吹氣和吸氣時都能發聲。","老挝竹笙吹气和吸气时都能发声。"],
      "deep-458-travel": ["首都クアラルンプールに並ぶ二つの塔。上から見た形はイスラム美術の八つの角を持つ星がもとだよ。","An eight-pointed star inspired the floor plan of Kuala Lumpur’s twin towers.","Una estrella de ocho puntas inspiró la planta de las torres de Kuala Lumpur.","쿠알라룸푸르 쌍둥이 빌딩의 평면은 팔각별에서 따왔어요.","吉隆坡雙峰塔的平面設計來自伊斯蘭八角星。","吉隆坡双子塔的平面设计来自伊斯兰八角星。"],
      "deep-462-travel": ["モルディブの浅い海には海草の草原があるよ。アオウミガメが草を食べにやってくるんだ。","Green turtles graze in the shallow seagrass meadows of the Maldives.","Las tortugas verdes pastan en praderas marinas de las Maldivas.","몰디브의 얕은 바다 풀밭에 푸른바다거북이 먹이를 먹으러 와요.","綠蠵龜在馬爾地夫淺海的海草床覓食。","绿海龟在马尔代夫浅海的海草床觅食。"],
      "deep-496-travel": ["家畜と草原を移動する暮らしに合う家。木の格子を広げて壁にし、羊毛のフェルトで包むよ。","Herders unfold wooden lattice walls and cover them with wool felt.","Los pastores despliegan paredes de madera y las cubren de fieltro.","목동들은 나무 격자 벽을 펴고 양모 펠트로 덮어요.","牧民展開木格牆，再用羊毛氈覆蓋，方便搬遷。","牧民展开木格墙，再用羊毛毡覆盖，方便搬迁。"],
      "deep-524-travel": ["ネパールと中国の国境にそびえる世界最高峰。ネパール語の名前は「サガルマータ」だよ。","Nepal calls the world’s highest peak on its border with China Sagarmatha.","En Nepal la cumbre más alta del mundo se llama Sagarmatha.","네팔에서는 세계 최고봉 에베레스트를 사가르마타라고 불러요.","尼泊爾語稱世界最高峰為薩加瑪塔。","尼泊尔语称世界最高峰为萨加玛塔。"],
      "deep-586-travel": ["パキスタンの街道は走る美術館。職人が荷台に故郷の山や鳥、詩の一節まで描くよ。","Pakistan’s truck artists paint mountains, birds and verses on freight vehicles.","En Pakistán se pintan montañas, aves y versos en los camiones.","파키스탄 장인들은 트럭에 산과 새와 시구를 그려요.","巴基斯坦工匠在卡車上繪出山景、飛鳥和詩句。","巴基斯坦工匠在卡车上绘出山景、飞鸟和诗句。"],
      "deep-608-travel": ["第二次大戦後、残された軍用車を乗り合い用に改造。カラフルな街の足、ジプニーが生まれたよ。","After World War II, surplus military jeeps became passenger vehicles.","Tras la Segunda Guerra Mundial se adaptaron vehículos militares al transporte público.","전쟁 뒤 남은 군용 지프를 승합차로 개조하며 지프니가 탄생했어요.","二戰後剩下的軍用吉普車被改成載客車。","二战后剩下的军用吉普车被改成载客车。"],
      "deep-626-travel": ["東ティモールで婚礼などに贈られる手織りの布。色や模様には、織った人の地域の特徴が表れるよ。","Tais wedding gifts carry colors and patterns specific to each community.","Los tejidos de boda muestran los colores y dibujos de cada comunidad.","결혼 선물인 타이스에 마을마다 다른 색과 무늬가 담겨요.","東帝汶的婚禮織物以不同色彩和紋樣展現家鄉特色。","东帝汶的婚礼织物以不同色彩和纹样展现家乡特色。"],
      "deep-702-travel": ["魚の体は漁村だった昔の姿。ライオンの頭は「ライオンの町」を意味するシンガプーラという名にちなむよ。","The fish recalls a fishing village and the lion recalls Singapura, Lion City.","El pez recuerda la aldea pesquera y el león el nombre de Singapura.","물고기 몸은 어촌을, 사자 머리는 사자의 도시라는 이름을 뜻해요.","魚身代表昔日漁村，獅頭呼應獅城之名。","鱼身代表昔日渔村，狮头呼应狮城之名。"],
      "deep-704-travel": ["古都フエの「詩の笠」は、葉と葉の間に詩や絵を挟むよ。光に透かすと文字が浮かぶんだ。","In Hue, light reveals verses hidden between the leaves of poetry hats.","En Hue la luz revela versos ocultos entre las hojas del sombrero.","후에의 시 모자는 빛에 비추면 잎 사이의 시가 보여요.","順化的詩笠在光下會透出葉片間的詩句。","顺化的诗笠在光下会透出叶片间的诗句。"],
      "deep-762-travel": ["タジキスタンの刺しゅう「チャカン」。花や太陽の模様で、婚礼の衣装やクッションを彩るよ。","Tajik chakan embroidery decorates cushions and wedding clothes with flowers and suns.","El bordado chakan adorna cojines y vestidos de boda con flores y soles.","타지크 차칸 자수는 꽃과 해 무늬로 혼례복과 방석을 꾸며요.","塔吉克查坎刺繡用花朵和太陽裝飾婚服與靠墊。","塔吉克查坎刺绣用花朵和太阳装饰婚服与靠垫。"],
      "deep-764-travel": ["タイがシャムと呼ばれた時代、国旗に白いゾウが描かれていたよ。王室と縁の深い動物なんだ。","A white elephant once appeared on the flag of Siam, now Thailand.","Un elefante blanco figuraba en la bandera de Siam, hoy Tailandia.","태국이 시암이던 시절에는 국기에 흰 코끼리가 있었어요.","泰國舊稱暹羅，國旗上曾有一頭白象。","泰国旧称暹罗，国旗上曾有一头白象。"],
      "deep-795-travel": ["トルクメンの銀細工には赤い石カーネリアンがよく登場するよ。お守りとしても大切にされたんだ。","Turkmen silversmiths set red carnelian in jewelry worn for protection.","La joyería turcomana combina plata y cornalina roja como amuleto.","투르크멘 은장식에는 부적 역할을 한 붉은 홍옥수가 자주 쓰여요.","土庫曼銀飾常鑲入被視為護身石的紅玉髓。","土库曼银饰常镶入被视为护身石的红玉髓。"],
      "deep-860-travel": ["シルクロードの交易都市サマルカンド。ティムールとその子孫の時代に、青いタイルの建物が増えたよ。","Under Timur and his heirs, blue tiles adorned the Silk Road city of Samarkand.","Con Timur y sus herederos Samarcanda se cubrió de azulejos azules.","티무르와 후손들의 시대에 사마르칸트에 푸른 타일 건물이 늘었어요.","帖木兒及其後代讓絲路名城撒馬爾罕增添許多藍瓷磚建築。","帖木儿及其后代让丝路名城撒马尔罕增添许多蓝瓷砖建筑。"],
      "deep-004": ["北東部バダフシャンで採れる青い石。古代には山を越え、遠くエジプトまで運ばれたよ。", "Artists once used this stone to make a deep blue pigment called ultramarine.", "De esta piedra se obtenía el pigmento azul ultramar.", "이 돌을 곱게 갈아 울트라마린이라는 푸른 안료를 만들었어요.", "這種深藍色石頭以前用來製作畫畫用的群青顏料。", "这种深蓝色石头以前用来制作画画用的群青颜料。"],
      "deep-050": ["大河が土を運ぶデルタ地帯でジュートが育つよ。輸出を支えた大切な作物で「黄金の繊維」と呼ばれるんだ。", "Strong fibers from jute stems make bags and ropes.", "Las fibras resistentes del tallo del yute sirven para hacer bolsas y cuerdas.", "황마 줄기에서 뽑은 질긴 섬유로 가방과 밧줄을 만들어요.", "黃麻莖裡的堅韌纖維可以製成袋子和繩索。", "黄麻茎里的坚韧纤维可以制成袋子和绳索。"],
      "deep-064": ["ブータンの山あいでは雨季に松茸が顔を出すよ。ゲネカの村では収穫を祝うお祭りも開かれるんだ。", "Some mountain villages celebrate mushroom season with a matsutake festival.", "Algunas aldeas de montaña celebran la recolección con una fiesta del matsutake.", "부탄의 산골 마을에서는 송이철에 축제가 열리기도 해요.", "不丹有些山村會在松茸採收季舉辦慶典。", "不丹有些山村会在松茸采收季举办庆典。"],
      "deep-096": ["ボルネオ島の湿地に生えるサゴヤシ。幹からとったでんぷんに熱湯を注ぎ、棒に巻いて食べるよ。", "Twirl the sticky sago starch around special sticks and dip it in sauce.", "Se enrolla la masa de sagú en unos palillos especiales y se moja en salsa.", "사고야자 전분을 뜨거운 물에 개어 전용 막대에 감아 소스에 찍어요.", "西谷椰子澱粉用熱水調成黏糊，捲在特製的筷子上蘸醬吃。", "西谷椰子淀粉用热水调成黏糊，卷在特制的筷子上蘸酱吃。"],
      "deep-104": ["モゴックの谷は古くからルビーの産地。鮮やかで深い赤は「鳩の血」の色に例えられるよ。", "The town of Mogok is known for its deep red rubies.", "La ciudad de Mogok es famosa por sus rubíes de color rojo intenso.", "미얀마의 모곡은 짙은 붉은색 루비로 유명한 도시예요.", "緬甸的抹谷以出產深紅色的紅寶石聞名。", "缅甸的抹谷以出产深红色的红宝石闻名。"],
      "deep-116": ["メコン川とトンレサップ湖が育む魚の食文化。香草とココナッツミルクを合わせて蒸し上げるよ。", "Fish steams with coconut milk and spices in a banana leaf cup.", "El pescado se cuece al vapor con leche de coco y especias en hojas de plátano.", "생선에 코코넛밀크와 향신료를 넣고 바나나 잎 그릇에 쪄요.", "魚肉拌入椰奶和香料，裝在香蕉葉摺成的小碗裡蒸熟。", "鱼肉拌入椰奶和香料，装在香蕉叶折成的小碗里蒸熟。"],
      "deep-144": ["セイロンはスリランカの旧名。19世紀にコーヒー農園が病害を受け、紅茶作りが広がったよ。", "Ceylon was Sri Lanka’s former name. It lives on in the name of the tea.", "Ceilán era el antiguo nombre de Sri Lanka y se conserva en el de su té.", "실론은 스리랑카의 옛 이름으로 지금도 차 이름에 남아 있어요.", "錫蘭是斯里蘭卡的舊稱，至今仍保留在茶名裡。", "锡兰是斯里兰卡的旧称，至今仍保留在茶名里。"],
      "deep-156": ["四川省などの山の竹林にすむパンダ。竹の種類や季節に合わせて山を上り下りするよ。", "Wild giant pandas live in bamboo forests in China’s mountains.", "Los pandas gigantes salvajes viven en bosques de bambú de las montañas chinas.", "야생 대왕판다는 중국 산속 대나무 숲에 살아요.", "野生大熊貓生活在中國山區的竹林裡。", "野生大熊猫生活在中国山区的竹林里。"],
      "deep-158": ["上海周辺で親しまれた小籠包。台湾では台北の専門店などを通じて世界中に知られるようになったよ。", "Jellied broth melts as the dumplings steam, filling them with soup.", "Al cocerse al vapor, la gelatina de caldo se derrite y se convierte en sopa.", "소에 넣은 굳힌 육수가 찌는 동안 녹아 만두 속에 국물이 생겨요.", "餡裡的高湯凍蒸熱後融化，就變成皮裡的湯汁。", "馅里的高汤冻蒸热后融化，就变成皮里的汤汁。"],
      "deep-356": ["北インドなどで活躍する土の窯タンドール。生地を内壁に貼りつけ、高温で一気に焼き上げるよ。", "In northern India, naan bakes against the inside wall of a tandoor oven.", "En el norte de la India se pega la masa a la pared interior del horno tandoor.", "인도 북부에서는 탄두르 화덕 안쪽 벽에 반죽을 붙여 난을 구워요.", "印度北部常把麵糰貼在坦都爐的內壁上烤成烤餅。", "印度北部常把面团贴在坦都炉的内壁上烤成烤饼。"],
      "deep-360": ["島ごとに味が違うインドネシアの炒めご飯。ジャワ島では甘いしょうゆのケチャップマニスも活躍するよ。", "In Indonesian, nasi means cooked rice and goreng means fried.", "En indonesio, nasi significa arroz cocido y goreng significa frito.", "인도네시아어로 나시는 밥, 고렝은 기름에 볶거나 튀긴다는 뜻이에요.", "印尼語的 nasi 是米飯，goreng 是用油炒或炸的意思。", "印尼语的 nasi 是米饭，goreng 是用油炒或炸的意思。"],
      "deep-392": ["江戸の町で屋台の早い食事として広まった握りずし。東京湾でとれた魚介に酢やしょうゆで仕事をしたよ。", "Sushi chefs call the vinegared rice shari and the topping neta.", "En el sushi, el arroz avinagrado se llama shari y lo que lleva encima, neta.", "초밥의 식초 밥을 샤리, 그 위에 얹는 재료를 네타라고 불러요.", "壽司師傅把醋飯叫做 shari，上面的配料叫做 neta。", "寿司师傅把醋饭叫做 shari，上面的配料叫做 neta。"],
      "deep-398": ["アルマトイ近くの天山山脈には、今の栽培りんごの祖先とされる野生のりんごが生えているよ。", "Wild ancestors of orchard apples grow in the mountains near Almaty.", "En las montañas de Almaty crecen antepasados silvestres del manzano cultivado.", "알마티 근처 산에는 재배 사과의 조상인 야생 사과나무가 자라요.", "阿拉木圖附近的山裡生長著栽培蘋果的野生祖先。", "阿拉木图附近的山里生长着栽培苹果的野生祖先。"],
      "deep-408": ["寒い平壌で冬にも楽しまれてきた冷麺。そば粉を使った麺を冷たいスープで味わうよ。", "Buckwheat noodles are served in a clear, chilled broth.", "Los fideos de trigo sarraceno se sirven en un caldo frío y claro.", "메밀로 만든 면을 차갑고 맑은 육수에 말아 먹어요.", "蕎麥麵條浸在清澈冰涼的湯裡享用。", "荞麦面条浸在清澈冰凉的汤里享用。"],
      "deep-410": ["寒い冬に備えて、近所や家族で大量のキムチを漬けて分け合う韓国の習慣が「キムジャン」だよ。", "Making and sharing kimchi together for winter is called kimjang.", "La tradición de preparar y compartir kimchi para el invierno se llama kimjang.", "겨울을 앞두고 여럿이 김치를 많이 담가 나누는 풍습을 김장이라고 해요.", "大家一起為過冬醃製和分享泡菜的習俗叫做「Kimjang」。", "大家一起为过冬腌制和分享泡菜的习俗叫做「Kimjang」。"],
      "deep-417": ["山あいのアルスランボブには大きなくるみの森が広がるよ。秋になると家族で実を集めるんだ。", "A vast walnut forest grows around the mountain village of Arslanbob.", "Un gran bosque de nogales rodea el pueblo de montaña de Arslanbob.", "산골 마을 아르슬란보브 주변에는 넓은 호두나무 숲이 있어요.", "山村阿爾斯蘭博布一帶有大片核桃林。", "山村阿尔斯兰博布一带有大片核桃林。"],
      "deep-418": ["メコン川流域で長く育てられてきたもち米。ラオスでは蒸したご飯を竹のかごに入れて食卓へ運ぶよ。", "Pinch off steamed sticky rice, roll it into a ball and dip it in sauce.", "Se hacen bolitas de arroz glutinoso al vapor con los dedos y se mojan en salsa.", "찐 찹쌀밥을 손으로 한입 크기로 뭉쳐 소스에 찍어 먹어요.", "把蒸好的糯米飯用手捏成小球，再蘸醬吃。", "把蒸好的糯米饭用手捏成小球，再蘸酱吃。"],
      "deep-458": ["マレー半島の熱帯の果樹園で育つドリアン。パハン州のラウブは猫山王という品種で有名だよ。", "The spiky shell hides creamy flesh with a powerful smell.", "La cáscara espinosa esconde una pulpa cremosa de olor intenso.", "가시투성이 껍질 안에는 향이 강하고 크림처럼 부드러운 과육이 있어요.", "帶刺的硬殼裡藏著氣味濃烈、口感綿密的果肉。", "带刺的硬壳里藏着气味浓烈、口感绵密的果肉。"],
      "deep-462": ["サンゴ礁の島々に暮らす人たちは、小魚を生き餌にして、竿で一匹ずつカツオを釣るよ。", "Fishers use poles and lines to catch skipjack tuna one at a time.", "Los pescadores capturan los listados uno a uno con caña y sedal.", "몰디브에서는 낚싯대로 가다랑어를 한 마리씩 잡아요.", "馬爾地夫漁民用釣竿一條一條地釣鰹魚。", "马尔代夫渔民用钓竿一条一条地钓鲣鱼。"],
      "deep-496": ["モンゴルの厳しい冬を越すヤギのうぶ毛。春にくしですき取って、軽く暖かな糸にするよ。", "Cashmere comes from the soft undercoat beneath a goat’s longer hair.", "La cachemira procede del suave pelo que crece bajo la capa externa de la cabra.", "캐시미어는 염소의 긴 겉털 아래에 자라는 부드러운 속털로 만들어요.", "喀什米爾羊絨來自山羊長毛下柔軟的細絨。", "山羊绒来自山羊长毛下柔软的细绒。"],
      "deep-524": ["ヒマラヤを越える人々の交流で広まった包み料理。ネパールではトマトや香辛料のたれを添えるよ。", "Steamed dumplings filled with meat or vegetables go with spiced tomato sauce.", "Estos bocados de carne o verduras al vapor se acompañan con salsa de tomate especiada.", "고기나 채소를 싸서 찐 뒤 향신료를 넣은 토마토소스에 찍어 먹어요.", "把肉或蔬菜包進麵皮蒸熟，再蘸香料番茄醬。", "把肉或蔬菜包进面皮蒸熟，再蘸香料番茄酱。"],
      "deep-586": ["港町カラチで人気のごちそう。香辛料と肉のうまみを、細長いバスマティ米にしみ込ませるよ。", "Layers of spiced chicken and long-grain rice steam together.", "Se cocinan al vapor capas de pollo especiado y arroz de grano largo.", "향신료로 양념한 닭고기와 길쭉한 쌀을 층층이 쌓아 쪄요.", "把香料雞肉和長米一層層鋪好，再一起燜熟。", "把香料鸡肉和长米一层层铺好，再一起焖熟。"],
      "deep-608": ["タガログ語で「混ぜこぜ」。暑いフィリピンで、甘い豆や果物を氷と混ぜて楽しむよ。", "The name means mix-mix. Stir sweet beans, fruit and milk into shaved ice.", "Su nombre significa mezcla. Se combina hielo raspado con fruta, leche y judías dulces.", "이름은 섞는다는 뜻이에요. 간 얼음에 단콩과 과일, 우유를 섞어요.", "名字有混合的意思，把刨冰、甜豆、水果和牛奶拌在一起。", "名字有混合的意思，把刨冰、甜豆、水果和牛奶拌在一起。"],
      "deep-626": ["ポルトガルの統治時代に栽培が広まったコーヒー。東ティモールの山地では木陰で実が育つよ。", "Coffee grows in mountain shade. The beans are seeds inside ripe red fruit.", "El café crece a la sombra en las montañas. Los granos son semillas del fruto rojo.", "산지의 나무 그늘에서 자라요. 빨갛게 익은 열매 속 씨앗이 커피콩이에요.", "咖啡樹長在山區樹蔭下，紅色熟果裡的種子就是咖啡豆。", "咖啡树长在山区树荫下，红色熟果里的种子就是咖啡豆。"],
      "deep-702": ["海南島から移り住んだ人々が伝えた鶏料理。シンガポールの屋台でご飯やチリソースと一緒に定着したよ。", "Tender chicken and rice cooked in chicken broth come with chili sauce.", "El arroz cocido en caldo se sirve con pollo tierno y salsa de chile.", "닭 육수로 지은 밥에 부드러운 닭고기를 얹어 칠리소스를 곁들여요.", "用雞湯煮飯，配上嫩雞肉和辣椒醬。", "用鸡汤煮饭，配上嫩鸡肉和辣椒酱。"],
      "deep-704": ["ベトナム北部で生まれたとされる米の麺。南へ広まると、香草やもやしをたっぷり添える食べ方も育ったよ。", "These flat white rice noodles come in beef or chicken broth.", "Estos fideos blancos y planos de arroz se sirven en caldo de ternera o pollo.", "쌀로 만든 하얗고 납작한 면을 소고기나 닭고기 육수에 넣어 먹어요.", "白色扁麵條用米做成，常配牛肉湯或雞湯。", "白色扁面条用米做成，常配牛肉汤或鸡汤。"],
      "deep-762": ["山の雪解け水を水路で乾いた谷へ引き、日差しの強い畑で白い綿を育ててきたよ。", "When a cotton boll opens, it reveals fluffy fibers around the seeds.", "Al abrirse el fruto del algodón aparecen fibras suaves alrededor de las semillas.", "목화 열매가 벌어지면 씨앗을 감싼 하얀 솜털이 보여요.", "棉桃裂開後，會露出包在種子周圍的白色纖維。", "棉桃裂开后，会露出包在种子周围的白色纤维。"],
      "deep-764": ["暑い季節に実るタイのマンゴー。ココナッツミルクを吸わせたもち米と合わせるおやつが人気だよ。", "Ripe mango comes with sticky rice sweetened with coconut milk.", "El mango maduro se acompaña con arroz glutinoso y leche de coco dulce.", "잘 익은 망고에 달콤한 코코넛밀크로 맛을 낸 찹쌀밥을 곁들여요.", "熟芒果配上甜椰奶拌過的糯米飯。", "熟芒果配上甜椰奶拌过的糯米饭。"],
      "deep-795": ["カラクム砂漠の南のオアシスで育まれたアハルテケ。金属のように輝く毛並みの馬もいるよ。", "Some Akhal-Teke horses from Turkmenistan have a coat that shines like gold.", "Algunos caballos akhal-teke de Turkmenistán tienen un pelaje que brilla como el oro.", "투르크메니스탄의 아할테케 말 중에는 털이 금빛으로 빛나는 말도 있어요.", "土庫曼的阿哈爾捷金馬有些毛色閃著金光。", "土库曼斯坦的阿哈尔捷金马有些毛色闪着金光。"],
      "deep-860": ["フェルガナ盆地のリシタンは陶器の町。地元の粘土と植物の灰を使う釉薬で知られているよ。", "Rishtan pottery stands out for blues, turquoise and delicate floral patterns.", "La cerámica de Rishtan destaca por sus tonos azules y turquesas y sus motivos florales.", "리시탄 도자기는 파란색과 청록색, 섬세한 꽃무늬가 돋보여요.", "里什坦陶器以藍色、青綠色和細緻的花紋聞名。", "里什坦陶器以蓝色、青绿色和细致的花纹闻名。"]
    };
    const style=document.createElement('style');
    style.textContent=`
    ${C.titleSel} #titleProfile #titleProfileToggle,${C.titleSel} #muGifts #muGiftOpen{
      width:22.75%!important;top:69.9%!important;height:5.1%!important;min-height:0;
      font-size:clamp(8px,2.9cqw,20px)!important;white-space:normal!important;
      line-height:1.17;text-align:center;overflow-wrap:anywhere;text-wrap:balance;gap:.13em}
    ${C.titleSel} #titleProfile #titleProfileToggle{left:27.25%!important}
    ${C.titleSel} #muGifts #muGiftOpen{left:3.5%!important}
    #muGifts[open] #muGiftOpen{filter:brightness(1.35)}
    #muGifts[open] .official-link-caret{transform:rotate(-90deg)}
    #muGiftPanel{position:absolute;box-sizing:border-box;z-index:35;bottom:31.2%;left:3.5%;width:93%;
      max-height:65%;display:flex;flex-direction:column;background:linear-gradient(155deg,${deep?'#075757,#071a3b':rock?'#492767,#1c0d37':sana?'#75233f,#320f25':'#153870,#071944'} 80%);
      border:1.5px solid #edc576;border-radius:12px;padding:3cqw;color:#fff1d1;
      box-shadow:0 2cqw 6cqw #02081799;font:700 clamp(11px,3.1cqw,19px)/1.45 system-ui,sans-serif;
      transform-origin:12% 100%;text-align:left}
    #muGifts:not([open]) #muGiftPanel{display:none}
    #muGiftPanel header{display:flex;align-items:center;gap:1.6cqw;color:#ffdf95;padding-bottom:2cqw;border-bottom:1px solid #edc57666}
    #muGiftPanel b{flex:1;font-size:1.18em;text-wrap:balance}
    #muGiftPanel output{color:#ffdf95;font-variant-numeric:tabular-nums}
    #muGiftPanel button{cursor:pointer;color:inherit;background:#ffffff0d;border:1px solid #e9c58288;border-radius:9px;padding:0;box-sizing:border-box;min-width:0;touch-action:manipulation}
    #muGiftPanel header button{width:max(30px,7.5cqw);aspect-ratio:1;font:700 1.4em system-ui}
    #muGiftPanel p{margin:2cqw 0;line-height:1.5;text-align:center;color:#fff1d1}
    #muGiftPanel p{flex:none;text-wrap:balance;overflow-wrap:anywhere;font-size:clamp(12px,3.2cqw,22px);font-weight:550}
    #muGiftPanel p strong{display:block;color:#ffdf91;font-weight:800;margin-bottom:.5cqw}
    #muGiftPanel #muCardOpen,#muGiftPanel #muGiftBrag{flex:none;min-width:0;width:auto;height:auto;min-height:32px;aspect-ratio:auto;border-radius:6px;background:#ffe6a4;color:${deep?'#073943':rock?'#391557':sana?'#541329':'#152652'};padding:.32em .55em;font:bold clamp(11px,3cqw,18px)/1.3 system-ui;border:1px solid #ffe8ad}
    #muGiftPanel header{flex-wrap:wrap}
    #muGiftPanel #muCardOpen,#muGiftPanel #muGiftBrag{font-size:16px;white-space:normal;text-wrap:balance}
    @container (max-width:760px){
      #muGiftPanel #muCardOpen,#muGiftPanel #muGiftBrag{order:1;flex:0 0 100%;font-size:clamp(13px,3.5cqw,17px);min-height:36px}
    }
    #muGiftPanel #muCardOpen[hidden],#muGiftPanel #muGiftBrag[hidden],#muRareDetail .muGiftBrag[hidden]{display:none!important}
    #muGiftGrid{min-height:0;display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:1.8cqw .6cqw;overflow:auto;overscroll-behavior:contain;touch-action:pan-y}
    #muGiftGrid button{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;
      gap:.7cqw;padding:1cqw 0;line-height:1.3;white-space:normal;overflow-wrap:anywhere;text-wrap:balance;
      font-family:inherit;font-size:clamp(10px,2.65cqw,16px);font-weight:750;background:transparent;border:0;box-shadow:none}
    #muGiftGrid .muPicture{display:block;width:11cqw;aspect-ratio:1}
    #muGiftGrid .muPlace{color:#ffdf91;text-wrap:pretty}
    #muGiftGrid .muProduct{color:#fff;font-size:clamp(10px,2.5cqw,15px);font-weight:550}
    #muGiftGrid button[aria-pressed=true] .muPicture{filter:drop-shadow(0 0 1.1cqw #ffdf80);transform:scale(1.08)}
    #muGiftGrid button:focus-visible{outline:2px solid white;outline-offset:-3px}
    #muGiftTabs{display:flex;gap:1.2cqw;padding-top:1.5cqw;flex:none}
    #muGiftTabs button{flex:1;min-height:32px;padding:.5em .3em;font:inherit;font-size:clamp(11px,2.9cqw,17px)}
    #muGiftTabs button[aria-selected=true]{background:#f2d18a;color:#221b15;font-weight:850}
    #muGiftPanel [hidden]{display:none!important}
    #muRareGrid{min-height:0;overflow:auto;overscroll-behavior:contain;touch-action:pan-y}
    #muRareGrid .muRareGroup{padding:1.4cqw 0;border-top:1px solid #efce823c}
    #muRareGrid .muRareHeader{display:flex;align-items:center;justify-content:space-between;gap:1cqw;margin:0 0 .8cqw;font-size:clamp(10px,2.75cqw,16px);color:#ffe2a1}
    #muRareGrid .muRareStatus{font-size:.85em;color:#e3e6ef;font-weight:550;text-align:right}
    #muRareGrid .muRareSlots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:1.4cqw}
    #muRareGrid .muRareSlot{position:relative;aspect-ratio:1.4;display:flex;flex-direction:column;align-items:center;justify-content:center;padding:.5cqw;gap:.1cqw;border-color:#e8c58150;background:#06132e55;min-width:0;line-height:1.2;font-family:inherit}
    #muRareGrid .muRareSlot:disabled{cursor:default;opacity:1}
    #muRareGrid .muRareSlot.owned{border-color:#eed17a;background:radial-gradient(ellipse at 50% 35%,#dca43144,#06132e55);box-shadow:inset 0 0 1.8cqw #ecca5833}
    #muRareGrid .muRarePicture{display:block;width:min(15cqw,68%);aspect-ratio:1;flex:none}
    #muRareGrid .muRareSlot:not(.owned) .muRarePicture{filter:grayscale(1) brightness(.75);opacity:.52}
    #muRareGrid .muRareUnknown{display:grid;place-items:center;aspect-ratio:1;width:min(12cqw,55%);border:1px dashed #e7d4a966;border-radius:50%;color:#e7d4a966;font-size:clamp(16px,5cqw,30px)}
    #muRareGrid .muRareName{font-size:clamp(9px,2.5cqw,14px);font-weight:700;overflow-wrap:anywhere;text-align:center}
    #muRareGrid .muRareLock{position:absolute;top:.6cqw;right:.7cqw;font-size:clamp(9px,2.8cqw,15px)}
    #muRareDetail{width:min(84vw,340px);max-width:90vw;border:1.5px solid #e9bd69;border-radius:15px;background:radial-gradient(ellipse at 50% 25%,#46496a,#0e2241 70%);color:#ffe9af;padding:18px;text-align:center;box-shadow:0 0 30px #eab44355}
    #muGiftPanel .papuFact,#muRareDetail .papuFact{display:block;white-space:pre-line;text-wrap:wrap;line-height:1.48;font-size:clamp(11px,3.05cqw,20px)}
    #muRareDetail .papuFact{font-size:clamp(11px,3.25vw,15px);margin:10px auto 0}
    #muRareDetail,#muRareAcquired{max-height:90dvh;overflow:auto}
    #muRareDetail button.muGoldCard,#muRareAcquired button.muGoldCard{background:#ffedb8;color:#302108;line-height:1.35}
    #muRareDetail::backdrop{background:#000a}
    #muRareDetail h2{font:800 19px/1.4 system-ui;margin:0 0 12px}
    #muRareDetail .muRareLarge{display:block;width:min(200px,57vw);aspect-ratio:1;position:relative;margin:0 auto;filter:drop-shadow(0 0 12px #e7b03d88)}
    #muRareDetail .muRareLarge::after{content:"✦";position:absolute;pointer-events:none;right:8px;top:8px;font-size:38px;color:#fff9dc;text-shadow:0 0 9px #ffd56a}
    #muRareDetail button{display:block;width:100%;min-height:42px;padding:8px;margin-top:12px;border:1px solid #e9bd69;border-radius:8px;background:#163255;color:#fff0c8;font:bold 15px system-ui;cursor:pointer}
    @media(prefers-reduced-motion:no-preference){#muRareDetail[open] .muRareLarge{animation:muRareZoom .45s cubic-bezier(.17,.89,.4,1.35) both}#muRareDetail[open] .muRareLarge::after{animation:muRareFlash 1.15s ease-out both}@keyframes muRareZoom{from{transform:scale(.4);opacity:0}to{transform:scale(1);opacity:1}}@keyframes muRareFlash{0%{transform:scale(.2);opacity:0}35%{transform:scale(1.35);opacity:1}100%{transform:scale(.4);opacity:0}}}
    #muRareAcquired{box-sizing:border-box;width:min(86vw,360px);max-width:calc(100vw - 24px);max-height:calc(100dvh - 24px);overflow:auto;padding:18px 20px 16px;border:1.5px solid #f4d178;border-radius:16px;background:radial-gradient(ellipse at 50% 22%,#72522a,#15243f 66%);color:#fff2c9;text-align:center;box-shadow:0 0 32px #e9b34466;font:700 15px/1.45 system-ui,sans-serif}
    #muRareAcquired::backdrop{background:#000a}
    #muRareAcquired h2{margin:0 0 7px;color:#ffdf88;font:850 clamp(17px,5vw,23px)/1.25 system-ui,sans-serif;overflow-wrap:anywhere}
    #muRareAcquired .muAcquiredPicture{position:relative;display:block;width:min(154px,42vw,26dvh);aspect-ratio:1;margin:0 auto 5px;filter:drop-shadow(0 0 12px #fce39599)}
    #muRareAcquired .muAcquiredPicture::after{content:"✦";position:absolute;right:3px;top:3px;font-size:34px;color:#fff9dc;text-shadow:0 0 10px #ffd56a;pointer-events:none;opacity:0}
    #muRareAcquired .muAcquiredName{display:block;font-size:clamp(18px,5vw,23px);color:#ffebaf;overflow-wrap:anywhere}
    #muRareAcquired p{margin:3px 0 15px;font:600 13px/1.35 system-ui,sans-serif;color:#e1ddce;overflow-wrap:anywhere}
    #muRareAcquired button{display:block;box-sizing:border-box;width:100%;min-height:44px;border:1px solid #e9bd69;border-radius:8px;padding:9px 12px;margin-top:8px;font:750 15px/1.3 system-ui,sans-serif;cursor:pointer;white-space:normal;overflow-wrap:anywhere;touch-action:manipulation}
    #muRareAcquired button.muAcquiredShare{background:linear-gradient(#ffe7a5,#dbad54);color:#3a2608}
    #muRareAcquired button.muAcquiredLater{background:#1d344f;color:#fff0c8;border-color:#d5b6777f}
    #muRareAcquired button:disabled{opacity:.6;cursor:default}
    #muRareAcquired button[hidden]{display:none!important}
    @media(prefers-reduced-motion:no-preference){#muRareAcquired[open] .muAcquiredPicture{animation:muRareZoom .45s cubic-bezier(.17,.89,.4,1.35) both}#muRareAcquired[open] .muAcquiredPicture::after{animation:muRareFlash 1.15s ease-out both}}
    @media(prefers-reduced-motion:no-preference){
      #muGifts[open] #muGiftPanel{animation:muRise .23s ease-out}
      #muGiftGrid button{animation:muPop .2s ease-out backwards}
      @keyframes muRise{from{transform:scaleY(.14);opacity:0}}
      @keyframes muPop{from{transform:translateY(1.8cqw) scale(.7);opacity:0}}
    }`;
    document.head.append(style);
    const album=document.createElement('details');
    album.id='muGifts';album.className='official-link-menu';
    album.innerHTML='<summary id="muGiftOpen" class="official-link-trigger" aria-controls="muGiftPanel"><span></span><span class="official-link-caret" aria-hidden="true">▶</span></summary><section id="muGiftPanel"><header><b></b><output></output><button type="button">×</button></header><p aria-live="polite"></p><div id="muGiftGrid"></div><small></small></section>';
    const find=s=>album.querySelector(s), trigger=find('summary'),grid=find('#muGiftGrid'),info=find('p');
    const rt=[
      ['通常のお土産','レアお土産','ほかの4人から金色のお土産を集めよう！','購入版で解放','入手可能','準備中','未解放','コンプリート'],
      ['Souvenirs','Rare souvenirs','Collect gold souvenirs from the other four friends!','Unlock full version','Available','Coming soon','Locked','Complete'],
      ['Recuerdos','Recuerdos raros','¡Colecciona recuerdos dorados de tus cuatro amigas!','Desbloquear versión completa','Disponible','Próximamente','Bloqueado','Completo'],
      ['기념품','희귀 기념품','다른 네 친구의 황금 기념품을 모아요!','정식판에서 해제','획득 가능','준비 중','잠김','완료'],
      ['一般伴手禮','稀有伴手禮','收集另外四位好友的金色伴手禮！','購買完整版解鎖','可以取得','準備中','未解鎖','收集完成'],
      ['普通伴手礼','稀有伴手礼','收集另外四位好友的金色伴手礼！','购买完整版解锁','可以获取','准备中','未解锁','收集完成']
    ][localeIndex];
    // Global postcard numbers R01–R15. Append only. Never filter by the local album's visitors.
    const goldCards={
      "muse-rare-liberty":["Golden Statue of Liberty","/common/rare-series-gifts.webp",3,0],
      "muse-rare-rocket":["Golden Rocket","/common/rare-series-gifts.webp",3,1],
      "muse-rare-eagle":["Golden Bald Eagle","/common/rare-series-gifts.webp",3,2],
      "sana-rare-fuji":["Golden Mount Fuji","/common/rare-series-gifts.webp",3,3],
      "sana-rare-cat":["Golden Lucky Cat","/common/rare-series-gifts.webp",3,4],
      "sana-rare-castle":["Golden Japanese Castle","/common/rare-series-gifts.webp",3,5],
      "rock-rare-eiffel":["Golden Eiffel Tower","/common/rare-series-gifts.webp",3,6],
      "rock-rare-crown":["Golden Royal Crown","/common/rare-series-gifts.webp",3,7],
      "rock-rare-rose":["Golden Rose","/common/rare-series-gifts.webp",3,8],
      "deep-rare-whale":["Golden Whale","/common/rare-deep-gifts.webp",2,0],
      "deep-rare-lotus":["Golden Lotus","/common/rare-deep-gifts.webp",2,1],
      "deep-rare-temple":["Golden Temple","/common/rare-deep-gifts.webp",2,2],
      "papu-rare-hummingbird":["Golden Hummingbird","/common/papu-rare-hummingbird.svg",1,0],
      "papu-rare-alpaca":["Golden Alpaca","/common/papu-rare-alpaca.svg",1,0],
      "papu-rare-inti":["Golden Inca Sun God","/common/papu-rare-inti.svg",1,0]
    };
    const goldIds=Object.keys(goldCards);
    function goldCard(item){
      const id=item[2],index=goldIds.indexOf(id);
      if(index<0)return null;
      const [en,sheet,cols,slot]=goldCards[id];
      const sender=id.split('-')[0];
      const city={muse:'USA',sana:'Japan',rock:'Europe',deep:'Asia',papu:'South America'}[sender];
      const fact=facts[id][localeIndex].replace('\n',['en','es','ko'].includes(lang)?' ':'');
      const n='R'+String(index+1).padStart(2,'0');
      return {id,rare:true,place:rareNames[sender][localeIndex],product:item[4].product,
        fact,rareEntry:[n,city,en],total:goldIds.length,tile:{sheet,cols,slot}};
    }
    const rareNames={
      papu:['パプちゃん','Papu','Papu','파푸','帕普','帕普'],
      muse:['ミューちゃん','Mu','Mu','뮤','繆','缪'],
      sana:['サナちゃん','Sana','Sana','사나','莎娜','莎娜'],
      rock:['ロックちゃん','Rock','Rock','록','洛克','洛克'],
      deep:['ディープちゃん','Deep','Deep','딥','蒂普','蒂普']
    };
    const tabs=document.createElement('div');tabs.id='muGiftTabs';tabs.setAttribute('role','tablist');
    const ordinaryTab=document.createElement('button'),rareTab=document.createElement('button');
    for(const [i,tab] of [ordinaryTab,rareTab].entries()){tab.type='button';tab.textContent=rt[i];tab.setAttribute('role','tab');tabs.append(tab);}
    find('header').after(tabs);
    const rareGrid=document.createElement('div');rareGrid.id='muRareGrid';rareGrid.hidden=true;grid.after(rareGrid);
    let showRare=false;
    ordinaryTab.setAttribute('aria-selected','true');rareTab.setAttribute('aria-selected','false');
    ordinaryTab.onclick=()=>{showRare=false;read();draw();};rareTab.onclick=()=>{showRare=true;read();draw();};
    const rareDetail=document.createElement('dialog');rareDetail.id='muRareDetail';
    const rareHeading=document.createElement('h2'),rareLarge=document.createElement('span'),rareDismiss=document.createElement('button');
    rareLarge.className='muRareLarge';rareDismiss.type='button';rareDismiss.textContent=close;rareDismiss.onclick=()=>rareDetail.close();
    const bragLabel=['🎁 お土産自慢を投稿','🎁 Share a souvenir','🎁 Compartir recuerdo','🎁 기념품 자랑','🎁 分享伴手禮','🎁 分享伴手礼'][localeIndex];
    const rareBrag=document.createElement('button');rareBrag.type='button';rareBrag.textContent=bragLabel;rareBrag.className='muGiftBrag';
    const rareFact=document.createElement('span');rareFact.className='papuFact';
    const rareCard=document.createElement('button');
    rareCard.type='button';rareCard.className='muGoldCard';rareCard.setAttribute('aria-haspopup','dialog');
    rareDetail.append(rareHeading,rareLarge,rareFact,rareBrag,rareCard,rareDismiss);album.append(rareDetail);
    function brag(id){if(!window.QuizShared?.openGift)return;const wasOpen=rareDetail.open;if(wasOpen)rareDetail.close();album.open=false;if(!window.QuizShared.openGift(id)){album.open=true;}}
    function openRare(src,item){rareCard.onclick=()=>showCard(goldCard(item),rareCard);rareHeading.textContent=item[4].product;rareFact.textContent=facts[item[2]]?.[localeIndex]||"";rareFact.style.display=rareFact.textContent?"block":"none";rareLarge.replaceChildren();src.paint(rareLarge,item);rareBrag.onclick=()=>brag(item[2]);rareBrag.hidden=!window.QuizShared?.openGift;rareDetail.showModal();track('rare_gift_album_view',item[2]);}
    // Only a newly collected rare item opens this confirmation. Nothing is
    // posted without the existing community form and the player's consent.
    let rareAcquired=null,acquiredTimer=0;
    const acquireHeading=['レアお土産 GET！','Rare souvenir collected!','¡Recuerdo raro conseguido!','희귀 기념품 획득!','獲得稀有伴手禮！','获得稀有伴手礼！'][localeIndex];
    const acquireLater=['あとで','Later','Más tarde','나중에','稍後','稍后'][localeIndex];
    const acquirePosted=['このお土産は投稿済みです','Already shared','Ya compartido','이미 공유했어요','此伴手禮已分享','此伴手礼已分享'][localeIndex];
    const acquireFrom=['贈り主：','From: ','De: ','보낸 친구: ','送禮者：','送礼者：'][localeIndex];
    function announceRare(sender,src,item,saved){
      if(!src||!item)return;
      clearTimeout(acquiredTimer);
      acquiredTimer=setTimeout(()=>{
        acquiredTimer=0;
        if(!art.isConnected||!art.getClientRects().length||document.hidden||document.querySelector('dialog[open]'))return;
        if(!rareAcquired){
          rareAcquired=document.createElement('dialog');rareAcquired.id='muRareAcquired';rareAcquired.setAttribute('aria-labelledby','muRareAcquiredHeading');
          document.body.append(rareAcquired);
        }
        const h=document.createElement('h2');h.id='muRareAcquiredHeading';h.textContent=acquireHeading;
        const pic=document.createElement('span');pic.className='muAcquiredPicture';src.paint(pic,item);pic.removeAttribute('aria-label');pic.setAttribute('aria-hidden','true');
        const name=document.createElement('strong');name.className='muAcquiredName';name.textContent=item[4].product;
        const donor=document.createElement('p');donor.textContent=acquireFrom+(rareNames[sender]?.[localeIndex]||item[4].place);
        if(!saved)donor.append(document.createElement('br'),temporary);
        const share=document.createElement('button'),later=document.createElement('button');
        share.type=later.type='button';share.className='muAcquiredShare';later.className='muAcquiredLater';
        share.textContent=bragLabel;later.textContent=acquireLater;later.autofocus=true;
        const syncShare=()=>{
          share.hidden=!saved||typeof window.QuizShared?.openGift!=='function';
          share.disabled=!!window.QuizShared?.hasSharedGift?.(item[2]);
          share.textContent=share.disabled?acquirePosted:bragLabel;
        };
        syncShare();
        share.onclick=()=>{
          syncShare();if(share.hidden||share.disabled)return;
          rareAcquired.close();album.open=false;
          if(!window.QuizShared.openGift(item[2]))rareAcquired.showModal();
        };
        later.onclick=()=>rareAcquired.close();
        const card=rareCard.cloneNode(true);
        card.disabled=false;card.onclick=()=>showCard(goldCard(item),card);
        rareAcquired.replaceChildren(h,pic,name,donor,share,card,later);
        rareAcquired.showModal();
      },300);
    }

    find('summary span').textContent=find('b').textContent=label;
    find('header button').setAttribute('aria-label',close);
    if(lang==='ja'){
      find('summary span').innerHTML='お土産<br>コレクション';
      const about=deep?profile:profile.querySelector('summary');
      const name=document.createElement('span');name.innerHTML=(C.site==='south-america-papu'?'パプちゃん':deep?'ディープちゃん':rock?'ロックちゃん':sana?'サナちゃん':'ミューちゃん')+'<br>について';
      about.firstChild.replaceWith(name);
    }
    const cardButton=document.createElement('button');
    cardButton.id='muCardOpen';cardButton.type='button';cardButton.hidden=true;
    cardButton.textContent=['💌 ポストカードにしてXに投稿','💌 Share as a postcard on X','💌 Compartir como postal en X','💌 엽서로 만들어 X에 게시','💌 製作明信片並分享到 X','💌 制作明信片并分享到 X'][localeIndex];
    rareCard.textContent=cardButton.textContent;
    cardButton.setAttribute('aria-haspopup','dialog');
    const bragButton=document.createElement('button');bragButton.id='muGiftBrag';bragButton.type='button';bragButton.hidden=true;bragButton.textContent=bragLabel;bragButton.className='muGiftBrag';bragButton.setAttribute('aria-haspopup','dialog');bragButton.onclick=()=>{if(postcard)brag(postcard.id);};
    find('output').after(bragButton,cardButton);
    let postcard=null;
    cardButton.onclick=()=>showCard(postcard,cardButton);
    async function showCard(selected,opener){
      if(!selected||opener.disabled)return;
      const parent=opener.closest('dialog');
      opener.disabled=true;
      try{
        const mod=C.site==='south-america-papu' ? await import('../south-america-papu/postcard.js?v=world1') : deep ? await import('../asia-deep/postcard.js?v=world1') : rock ? await import('../europe-rock/postcard.js?v=world1') : sana ? await import('../japan-sana/postcard.js?v=world1') : await import('../usa-muse/postcard.js?v=world1');
        if(!opener.isConnected||document.getElementById('muCardDialog'))return;
        if(parent?!parent.open:(!album.open||postcard!==selected))return;
        const ready=mod.openCard(selected,window.QuizLocale?.locale||lang,opener);
        const dialog=document.getElementById('muCardDialog');
        await ready;
        // An error or early dismissal leaves no visible postcard.
        const save=dialog?.querySelector('section:not([hidden]) a[download][href]');
        if(!dialog?.open || !save)return;
        save.addEventListener('click',()=>track('postcard_save_click',selected.id));
        const image=dialog.querySelector('img');
        const shown=()=>{if(dialog.open && image.naturalWidth)track('postcard_view',selected.id);};
        if(image.complete)shown();
        else image.addEventListener('load',shown,{once:true});
      }catch(error){
        const status=parent?.querySelector('p,.papuFact')||info;
        status.textContent=['読み込めませんでした。もう一度お試しください。','Could not load. Please retry.','Error de carga. Vuelve a intentarlo.','다시 시도해 주세요.','載入失敗，請重試。','加载失败，请重试。'][localeIndex];
      }finally{opener.disabled=false;}
    };
    let control=trigger;
    if(deep){
      // Keep the trigger in Deep's two-column menu and the panel outside its stacking context.
      control=document.createElement('button');control.type='button';
      trigger.hidden=true;trigger.removeAttribute('id');
      control.id='muGiftOpen';control.setAttribute('aria-controls','muGiftPanel');
      control.setAttribute('aria-expanded','false');
      control.innerHTML=trigger.innerHTML;
      control.lastElementChild.className='deep-caret';
      control.onclick=()=>{album.open=!album.open;};
      profile.before(control);art.append(album);
      album.addEventListener('toggle',()=>{
        control.setAttribute('aria-expanded',String(album.open));
        if(album.open)document.getElementById('deepPanel').hidden=true;
      });
    }else profile.before(album);
    const key=C.site+'.gifts.v1',rareKey=C.site+'.rare-gifts.v1';
    let ids=[],volatile=false,rareIds=[],rareVolatile=false;
    function readRare(){
      if(rareVolatile)return;
      try{
        // The normal key is also our full-reset sentinel. Keep it present when collecting rare items.
        if(localStorage.getItem(key)===null){localStorage.removeItem(rareKey);rareIds=[];return;}
        const saved=JSON.parse(localStorage.getItem(rareKey)||'[]');
        rareIds=Array.isArray(saved)?[...new Set(saved.filter(x=>typeof x==='string'))]:[];
      }catch(e){rareVolatile=true;}
    }
    function missingRare(pool){readRare();return pool.filter(g=>!rareIds.includes(g[2]));}
    const combined=document.createElement('span');
    combined.id='muGiftCombined';
    combined.style.cssText='display:block;font-size:.8em;text-align:right;white-space:nowrap;color:#fff1cd';
    const counts=document.createElement('div');
    const albumOutput=find('output');albumOutput.replaceWith(counts);
    counts.append(albumOutput,combined);
    function drawCombined(){
      read();readRare();
      const sources=C.friendKeys.map(k=>catalog(k));
      const label=['合計','Total','Total','합계','合計','合计'][localeIndex];
      if(sources.some(src=>!src)){combined.textContent=label+' …';return;}
      const normal=new Set(sources.flatMap(src=>src.items.map(item=>item[2])));
      const rare=new Set(sources.flatMap(src=>(src.rareItems||[]).map(item=>item[2])));
      const owned=ids.filter(id=>normal.has(id)).length+rareIds.filter(id=>rare.has(id)).length;
      combined.textContent=label+' '+owned+' / '+(normal.size+rare.size);
    }
    function drawRare(){
      readRare();rareGrid.replaceChildren();
      let total=0;
      for(const sender of C.friendKeys){
        const src=catalog(sender),items=src?.rareItems||[],owned=items.filter(g=>rareIds.includes(g[2])).length,ready=rareUnlocked(sender);
        total+=owned;
        const group=document.createElement('section');group.className='muRareGroup';
        const head=document.createElement('div');head.className='muRareHeader';
        const name=document.createElement('span');name.textContent=rareNames[sender]?.[localeIndex]||sender;
        const status=document.createElement('span');status.className='muRareStatus';status.textContent=owned+' / 3 · '+(owned===3?rt[7]:!items.length||!rareEntitlements[sender]?.[1]?rt[5]:ready?rt[4]:rt[3]);
        head.append(name,status);group.append(head);
        const slots=document.createElement('div');slots.className='muRareSlots';
        for(let i=0;i<3;i++){
          const item=items[i],have=!!item&&rareIds.includes(item[2]),btn=document.createElement('button');
          btn.type='button';btn.className='muRareSlot'+(have?' owned':'');btn.disabled=!have;
          const pic=document.createElement('span');
          if(have){pic.className='muRarePicture';src.paint(pic,item);pic.removeAttribute('aria-label');}
          else{pic.className='muRareUnknown';pic.textContent='?';}
          pic.setAttribute('aria-hidden','true');
          const caption=document.createElement('span');caption.className='muRareName';caption.textContent=have?item[4].product:'?';btn.append(pic,caption);
          if(!have&&(!ready||!item)){const lock=document.createElement('span');lock.className='muRareLock';lock.textContent='🔒';lock.setAttribute('aria-hidden','true');btn.append(lock);}
          if(have)btn.onclick=()=>openRare(src,item);
          slots.append(btn);
        }
        group.append(slots);rareGrid.append(group);
      }
      find('output').textContent=total+' / '+(C.friendKeys.length*3);
      find('small').textContent=rareVolatile?temporary:'';
      info.textContent=rt[2];
    }
    function read(){
      if(volatile)return;
      try{const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))ids=[...new Set(saved.filter(x=>typeof x==='string'))];}
      catch(e){volatile=true;}
    }
    function draw(){
      drawCombined();
      ordinaryTab.setAttribute('aria-selected',String(!showRare));rareTab.setAttribute('aria-selected',String(showRare));
      grid.hidden=showRare;rareGrid.hidden=!showRare;
      if(showRare){postcard=null;cardButton.hidden=true;bragButton.hidden=true;drawRare();return;}
      const all=new Map();
      for(const k of C.friendKeys){
        const src=catalog(k);
        if(src) for(const item of src.items)all.set(item[2],{src,item});
      }
      postcard=null;cardButton.hidden=true;bragButton.hidden=true;
      grid.replaceChildren();
      // Keep saved IDs newest-first for compatibility. Display oldest first.
      for(const id of ids.slice().reverse()){
        if(!all.has(id))continue;
        const {src,item}=all.get(id),button=document.createElement('button');
        button.type='button';
        const picture=document.createElement('span'),place=document.createElement('span'),product=document.createElement('span');
        picture.className='muPicture';src.paint(picture,item);picture.removeAttribute('aria-label');
        picture.setAttribute('aria-hidden','true');
        place.className='muPlace';place.textContent=item[4].place;
        if(place.textContent.startsWith('日本・'))place.replaceChildren('日本',document.createElement('br'),place.textContent.slice(3));
        if(place.textContent.startsWith('アメリカ・'))place.replaceChildren('アメリカ',document.createElement('br'),place.textContent.slice(5));
        product.className='muProduct';product.textContent=item[4].product;
        button.append(picture,place,product);
        button.setAttribute('aria-label',item[3]);
        button.style.animationDelay=Math.min(grid.childElementCount,14)*18+'ms';
        button.setAttribute('aria-pressed','false');
        button.onclick=()=>{
          grid.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
          button.setAttribute('aria-pressed','true');
          const heading=document.createElement('strong');
          const caption=deep&&lang==='es'?place.textContent:item[4].place;
          heading.textContent=caption+' · '+item[4].product;
          const fact=facts[id]?.[localeIndex] || item[3];
          if(id.startsWith('papu-')){
            const lines=document.createElement('span');
            lines.className='papuFact';
            lines.textContent=fact;
            info.replaceChildren(heading,lines);
          }else info.replaceChildren(heading,fact);
          postcard={id,...item[4],place:caption,product:product.textContent,fact:fact.replace('\n',['en','es','ko'].includes(lang)?' ':'')};
          cardButton.hidden=false;bragButton.hidden=!window.QuizShared?.openGift;
          track('gift_album_item_view',id);
          const keepVisible=()=>{
            if(!album.open||button.getAttribute('aria-pressed')!=='true'||!grid.contains(button))return;
            const b=button.getBoundingClientRect(),g=grid.getBoundingClientRect();
            if(b.bottom>g.bottom) grid.scrollTop+=Math.ceil(b.bottom-g.bottom);
            else if(b.top<g.top) grid.scrollTop-=Math.ceil(g.top-b.top);
          };
          keepVisible();
          requestAnimationFrame(keepVisible);
        };
        grid.append(button);
      }
      find('output').textContent=grid.childElementCount+' / '+(C.friendKeys.every(k=>catalog(k))?all.size:'…');
      find('small').textContent=volatile?temporary:'';
      info.setAttribute('aria-atomic','true');
      info.textContent=grid.childElementCount?tapHint:hint;
      grid.scrollTop=grid.scrollHeight;
      requestAnimationFrame(()=>{if(album.open)grid.scrollTop=grid.scrollHeight;});
    }
    function shut(){if(rareDetail.open)rareDetail.close();album.open=false;control.focus();}
    find('header button:not(#muCardOpen):not(#muGiftBrag)').onclick=shut;
    album.addEventListener('toggle',()=>{
      if(!album.open){if(rareDetail.open)rareDetail.close();return;}
      art.querySelectorAll('details[open]').forEach(d=>{if(d!==album&&!d.closest('section'))d.open=false;});
      read();draw();
      track('gift_album_open');
    });
    document.addEventListener('click',e=>{if(album.open&&!control.contains(e.target)&&!album.contains(e.target))album.open=false;});
    document.addEventListener('keydown',e=>{if(album.open&&e.key==='Escape'&&!rareDetail.open&&!document.getElementById('muCardDialog')?.open)shut();});
    document.addEventListener('load',e=>{if(album.open&&e.target.tagName==='SCRIPT'&&e.target.src.includes('-gifts.js'))draw();},true);
    // Prefer a missing item on 4 of 5 draws. The rest use the whole
    // eligible pool, so the odds of a repeat stay low in a new album.
    function prioritize(pool){
      if(Math.random()>=0.8)return pool;
      read();
      const owned=new Set(ids);
      const missing=pool.filter(item=>!owned.has(item[2]));
      return missing.length ? missing : pool;
    }
    function collect(id){
      // A rare ID is never written to the normal collection or counted for medals.
      if(id.includes('-rare-')){
        const sender=C.friendKeys.find(k=>catalog(k)?.rareItems?.some(g=>g[2]===id));
        if(!sender||!rareUnlocked(sender))return;
        const src=catalog(sender),item=src?.rareItems?.find(g=>g[2]===id);
        readRare();if(rareIds.includes(id))return;
        rareIds.unshift(id);
        let saved=false;
        try{
          if(localStorage.getItem(key)===null)localStorage.setItem(key,'[]');
          localStorage.setItem(rareKey,JSON.stringify(rareIds));saved=true;
        }catch(e){rareVolatile=true;}
        if(album.open)draw();
        if(control.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)control.animate([{filter:'brightness(2)'},{filter:'brightness(1)'}],{duration:550});
        announceRare(sender,src,item,saved);
        return;
      }
      read();if(ids.includes(id))return;
      ids.unshift(id);
      try{localStorage.setItem(key,JSON.stringify(ids));}catch(e){volatile=true;}
      if(C.site==='usa-muse'&&!volatile){try{window.MusePlayHistory?.refreshBadges?.(ids.length-1);}catch(e){}}
      if(!volatile&&['japan-sana','europe-rock','asia-deep','south-america-papu'].includes(C.site)){try{window.SeriesBadges?.refresh?.();}catch(e){}}
      if(album.open)draw();
      if(control.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
        control.animate([{filter:'brightness(2)'},{filter:'brightness(1)'}],{duration:550});
    }
    function reset(){
      ids=[];volatile=false;rareIds=[];rareVolatile=false;album.open=false;postcard=null;
      try{localStorage.removeItem(rareKey);}catch(e){}
      clearTimeout(acquiredTimer);acquiredTimer=0;if(rareAcquired?.open)rareAcquired.close();
      if(rareDetail.open)rareDetail.close();rareGrid.replaceChildren();
      grid.replaceChildren();info.textContent=hint;cardButton.hidden=true;bragButton.hidden=true;
    }
    readRare(); // Reconcile the reset sentinel before any new normal souvenir is collected.
    return {prioritize,collect,reset,track,missingRare,
      pickRare:(sender,normal,onGround)=>rarePick(sender,normal,catalog(sender.k),{missingRare},onGround),
      canDropRare:(sender,item,onGround)=>!!sender&&C.friendKeys.includes(sender.k)&&rareUnlocked(sender.k)&&
        !!catalog(sender.k)?.rareItems?.some(g=>g[2]===item[2])&&missingRare([item]).length>0&&!onGround.includes(item[2])};
  }

  function initTitle(){
    var title = document.querySelector(C.titleSel), art = document.querySelector(C.artSel);
    if (!title || !art) return;
    // gold purchase button (trial only)
    var buy = document.getElementById("purchaseGuideToggle");
    if (buy && trial()) {
      buy.classList.add("tb-buy-gold");
      buy.innerHTML = EN ? '<span>Buy now <span class="purchase-guide-caret" aria-hidden="true">▶</span></span><small>¥300</small>' : '<span>購入版 <span class="purchase-guide-caret" aria-hidden="true">▶</span></span><small>300円</small>';
      buy.addEventListener("click", function(){ TB.track("trial_title_buy", "title"); });
    }
    if (!FR().length) return;
    ["sana","muse","rock","deep","papu"].forEach(function(key){
      if (!(C.friendKeys||[]).includes(key)) return;
      var catalog=document.createElement("script");
      catalog.src="../common/"+key+"-gifts.js?v=rare3";

      document.head.appendChild(catalog);
    });
    var ref = document.querySelector(C.frameRefSel);
    var album = ['usa-muse','japan-sana','europe-rock'].includes(C.site) ? giftAlbum(art,giftCatalog) : null;
    var FIRST = 15000, SHOW = 9000, GAP = 11000, RATE = /[?&]gift=1/.test(location.search) ? 1 : 0.2;
    var force = (location.search.match(/[?&]friend=(\w+)/)||[])[1];
    var order = papuVisitors(FR()); var s0 = Math.floor(Math.random()*order.length);
    order = order.slice(s0).concat(order.slice(0, s0));
    if (force) { var fi = order.map(function(x){return x.k;}).indexOf(force); if (fi > 0) order = order.slice(fi).concat(order.slice(0, fi)); }
    var box = document.createElement("div"); box.id = "tbFriend"; box.setAttribute("role","complementary"); box.setAttribute("aria-label", EN ? "A friend from another map quiz" : "他シリーズの友達");
    var P = C.friendBox; box.style.left = P.left; box.style.top = P.top; box.style.width = P.width;
    if (ref) { var cs = getComputedStyle(ref); box.style.background = cs.backgroundImage !== "none" ? cs.backgroundImage : cs.backgroundColor; box.style.borderColor = cs.borderTopColor; }
    var a = document.createElement("a"); a.className = "tb-fr-text"; a.target = "_blank"; a.rel = "noopener";
    var t1 = document.createElement("span"); var sm = document.createElement("small"); a.appendChild(t1); a.appendChild(sm);
    var img = document.createElement("img"); img.alt = ""; img.width = 112; img.height = 112;
    var x = document.createElement("button"); x.type = "button"; x.className = "tb-fr-close"; x.setAttribute("aria-label", EN ? "Close" : "閉じる"); x.textContent = "×";
    box.appendChild(x); box.appendChild(a); box.appendChild(img); art.appendChild(box);
    var turn = 0, lastLine = {}, timer = null, hideT = null, cur = null, gifts = [];
    function host(s){ return s.replace(/\{host\}/g, C.hostName); }
    function hide(){ clearTimeout(hideT); if (!box.classList.contains("in")) return; box.classList.remove("in"); box.classList.add("out"); }
    function schedule(ms){ clearTimeout(timer); timer = setTimeout(visit, ms); }
    function hidden(){ return title.hidden || getComputedStyle(title).display === "none" || document.hidden; }
    function giftCatalog(key){if(key==="papu")return window.PapuGifts;
      if(key==="deep") return window.DeepGifts;
      if(key==="rock") return window.RockGifts;
      if(key==="muse") return window.MuseGifts;
      if(key==="sana") return window.SanaGifts;
    }
    function visit(){
      var wait=window.quizNews?.friendDelay?.()||0;
      if(wait>0){schedule(wait);return;}
      if(title.querySelector('.qs-title-latest:not([hidden])')){schedule(1500);return;}
      if (hidden()) { schedule(GAP); return; }
      var f = order[turn % order.length]; turn++; cur = f;
      var have = gifts.map(function(g){ return g.e; });
      var pool = ((giftCatalog(f.k)||{}).items || f.gifts||[]).filter(function(g){ return have.indexOf(g[2]) === -1; });
      var line, gift = null;
      if (turn > 1 && gifts.length < 3 && pool.length && Math.random() < RATE) {
        if(album) pool=album.prioritize(pool);
        gift = pool[Math.floor(Math.random()*pool.length)]; gift=rarePick(f,gift,giftCatalog(f.k),album,have); line = gift;
      }
      else {
        var i; do { i = Math.floor(Math.random()*f.lines.length); } while (f.lines.length > 1 && i === lastLine[f.k]);
        if (turn === 1 && !force) i = 0;
        lastLine[f.k] = i; line = f.lines[i];
      }
      giftText(t1, host(line[0])); sm.textContent = host(line[1]);
      img.src = f.img; a.href = f.url;
      img.dataset.gameHref = a.href;
      a.dataset.gamePosition = img.dataset.gamePosition = "title_friend";
      box.classList.remove("out"); void box.offsetWidth; box.classList.add("in");
      TB.track("friend_visit_show", f.k);
      hideT = setTimeout(hide, SHOW);
      schedule(SHOW + GAP);
      if (gift) setTimeout(function(){ toss(f, gift); }, 1600);
    }
    // Settle draws on return, so gameplay needs no extra timer.
    if(album){
      let started=null, played=0;
      if(C.site==='europe-rock')title.addEventListener('rock-full-reset',()=>{
        started=null;played=0;
        album.reset();
        for(const gift of gifts)gift.el.remove();
        gifts=[];
        art.querySelector('.tb-gift-tip')?.remove();
      });
      function updatePlayTime(){
        const now=performance.now();
        if(started!==null)played+=now-started;
        started=null;
        if(document.hidden)return;
        if(title.hidden){
          if(gifts.length<3)started=now;
          return;
        }
        if(played<60000 || hidden())return;
        let draws=Math.floor(played/60000);
        played%=60000;
        while(draws-->0 && gifts.length<3){
          if(Math.random()>=0.30)continue;
          const candidates=[];
          for(const friend of order){
            const catalog=giftCatalog(friend.k);
            if(!catalog)continue;
            for(const item of catalog.items){
              if(!gifts.some(g=>g.e===item[2]))candidates.push(item);
            }
          }
          if(!candidates.length)break;
          const pool=album.prioritize(candidates);
          const item=pool[Math.floor(Math.random()*pool.length)];
          const sender=order.find(friend=>giftCatalog(friend.k)?.items.includes(item));
          if(sender)toss(sender,rarePick(sender,item,giftCatalog(sender.k),album,gifts.map(g=>g.e)),true);
        }
        if(gifts.length>=3)played=0;
      }
      new MutationObserver(updatePlayTime).observe(title,{attributes:true,attributeFilter:['hidden']});
      document.addEventListener('visibilitychange',updatePlayTime);
      updatePlayTime();
    }
    function toss(f, gl, placed=false){
      if (gifts.length >= 3 || hidden() || (!placed && !box.classList.contains("in"))) return;
      if(gl[4]?.rare && !album?.canDropRare(f,gl,gifts.map(g=>g.e)))return;
      var used = gifts.map(function(g){ return g.slot; });
      var slot = C.slots.filter(function(s){ return used.indexOf(s) === -1; })[0];
      var el = document.createElement("button"); el.type = "button"; el.className = "tb-gift"+(gl[4]?.rare?" tb-rare":""); if (gl[4]) giftCatalog(f.k).paint(el,gl); else giftText(el, gl[2]);
      if (!gl[4]) el.setAttribute("aria-label", EN ? "Gift from " + f.name + ": " + gl[3] : f.name + "のおみやげ：" + gl[3]);
      var del = document.createElement("span"); del.className = "tb-gift-x"; del.textContent = "×"; del.setAttribute("role","button"); del.setAttribute("aria-label", EN ? "Put the gift away" : "おみやげを片づける"); if(gl[4]) del.setAttribute("aria-label",gl[4].close); el.appendChild(del);
      art.appendChild(el);
      var dir = Math.random() < .5 ? -1 : 1, roll = dir*(3+Math.random()*3), gt = C.groundTop, sx = parseFloat(P.left) + 6;
      el.style.left = slot + "%"; el.style.top = gt + "%";
      if(!placed)try { el.animate([
        {left: sx+"%", top:(parseFloat(P.top)+2)+"%", transform:"scale(.4) rotate(0deg)", opacity:0},
        {left:(slot-4)+"%", top:(gt-18)+"%", transform:"scale(1.1) rotate("+(dir*120)+"deg)", opacity:1, offset:.35},
        {left:(slot-roll/2)+"%", top:gt+"%", transform:"scale(1) rotate("+(dir*260)+"deg)", opacity:1, offset:.7},
        {left:(slot-roll/2+dir)+"%", top:(gt-1.7)+"%", transform:"scale(1) rotate("+(dir*300)+"deg)", offset:.8},
        {left:slot+"%", top:gt+"%", transform:"scale(1) rotate("+(dir*360)+"deg)", opacity:1}
      ], {duration:1500, easing:"ease-out"}); } catch(e){}
      var g = { e: gl[2], slot: slot, el: el }; gifts.push(g);
      TB.track("friend_gift", f.k);
      el.addEventListener("click", function(ev){
        ev.stopPropagation();
        var tipOld = art.querySelector(".tb-gift-tip");
        if (ev.target === del) {
          if(album && gl[4]){
            if(!el.classList.contains('sel') || !g.read)return;
            album.collect(gl[2]);
          }
          el.classList.add("bye"); gifts = gifts.filter(function(o){ return o !== g; });
          if (tipOld) tipOld.remove(); setTimeout(function(){ el.remove(); }, 300); return;
        }
        album?.track('gift_tap',gl[4] ? gl[2] : null);
        art.querySelectorAll(".tb-gift.sel").forEach(function(o){ if (o !== el) o.classList.remove("sel"); });
        el.classList.toggle("sel"); if (tipOld) tipOld.remove();
        if (el.classList.contains("sel")) {
          var tip = document.createElement("div"); tip.className = "tb-gift-tip"; if(gl[4]) tip.textContent=gl[3]; else giftText(tip, gl[2] + " " + (EN ? "Gift from " + f.name + ": " : f.name + "のおみやげ：") + gl[3]);
          tip.style.left = C.tipBox.left; tip.style.width = C.tipBox.width; tip.style.top = C.tipBox.top;
          art.appendChild(tip); g.read=true;
          if(gl[4])album?.track('gift_fact_view',gl[2]);
          if (tip.offsetTop + tip.offsetHeight > art.clientHeight) {
            tip.style.top = "auto"; tip.style.bottom = "0.5%";
          }
          if(!album) setTimeout(function(){ tip.remove(); el.classList.remove("sel"); }, 3500);
        }
      });
    }
    a.addEventListener("click", function(){ if (cur) TB.track("friend_visit_click", cur.k); });
    img.addEventListener("click", function(){ if (cur) { TB.track("friend_visit_click", cur.k); window.open(a.href, "_blank", "noopener"); } });
    x.addEventListener("click", function(e){ e.stopPropagation(); hide(); schedule(GAP); });
    new MutationObserver(function(){ if (hidden()) { hide(); clearTimeout(timer); } else schedule(FIRST); })
      .observe(title, { attributes: true, attributeFilter: ["hidden","style","class"] });
    schedule(force ? 2500 : FIRST);
  }

  /* ---------- shared friend data ---------- */
  TB.FRIENDS = {papu:{k:"papu",name:"パプちゃん",area:"南米",img:"../south-america-papu/papu-192.png",url:"https://sao8-quiz.github.io/south-america-papu/",gifts:[],lines:[["パプちゃんと行く！","南米地図クイズ"]]},
    sana: {k:"sana",name:"サナちゃん",area:"日本47都道府県",img:"../common/friend-sana.webp",url:"https://sao8-quiz.github.io/japan-sana/",
      gifts:[["おにぎり作ったよ🍙","ひとつどうぞ！","🍙","サナの手作りおにぎり"],["京都のおだんご🍡","おみやげにどうぞ！","🍡","京都のおだんご"],["こいのぼりだよ🎏","空を泳がせてね！","🎏","こいのぼり"],["愛媛のみかん🍊","あまくておいしいよ！","🍊","愛媛のみかん"],["静岡のお茶🍵","ひと息つこ！","🍵","静岡のお茶"]],
      lines:[["サナが来たよ🌸","次は日本一周しよ！"],["京都でおだんご🍡","いっしょに食べない？"],["北海道は雪まつり⛄","見に行こうよ！"],["沖縄の青い海🐠","いっしょに泳ご！"],["富士山のぼろう🗻","てっぺんで初日の出！"],["47都道府県、言える？","サナと勝負しよ！"],["大阪でたこ焼き🐙","食べくらべしよ！"],["温泉めぐりしない？♨️","草津に別府に…"],["東京タワーから🗼","日本地図を見下ろそう"],["金魚すくい得意だよ🎏","お祭りに行こう！"],["{host}ー！🌸","日本に遊びに行こ！"],["{host}、ねえ","お花見しようよ🌸"],["{host}も","いっしょに温泉♨️"]]},
    muse: {k:"muse",name:"ミューちゃん",area:"全米50州",img:"../common/friend-muse.webp",url:"https://sao8-quiz.github.io/usa-muse/",
      gifts:[["バーガーどうぞ🍔","アメリカの味だよ！","🍔","アメリカのハンバーガー"],["NYのホットドッグ🌭","屋台の名物だよ！","🌭","ニューヨークのホットドッグ"],["ドーナツあげる🍩","おやつにどうぞ！","🍩","アメリカのドーナツ"],["パス！受け取って🏈","アメフトだよ！","🏈","アメフトのボール"],["アリゾナのサボテン🌵","おみやげにどうぞ！","🌵","アリゾナのサボテン"]],
      lines:[["Hi！ミューだよ🇺🇸","アメリカ50州もどう？"],["カリフォルニアで🏄","サーフィンしない？"],["ニューヨークの夜景🗽","いっしょに見よう！"],["グランドキャニオン🏜","でっかいよ〜！"],["ハワイでフラダンス🌺","教えてあげる！"],["50州、全部言える？","ミューと勝負しよ！"],["テキサスでBBQ🤠","お肉焼けてるよ！"],["アラスカでオーロラ✨","見に行かない？"],["フロリダでロケット🚀","打ち上げ見よう！"],["シカゴのピザ🍕","分厚くておいしいよ"],["{host}、Hi！","アメリカ行こうよ🇺🇸"],["{host}と","ハワイの海で泳ぎたい"],["{host}、ほら","自由の女神だよ🗽"]]},
    rock: {k:"rock",name:"ロックちゃん",area:"ヨーロッパ",img:"../common/friend-rock.webp",url:"https://sao8-quiz.github.io/europe-rock/",
      gifts:[["プレッツェルどうぞ🥨","ドイツのパンだよ！","🥨","ドイツのプレッツェル"],["パリのクロワッサン🥐","焼きたてだよ！","🥐","フランスのクロワッサン"],["スイスのチーズ🧀","とろ〜りおいしいよ！","🧀","スイスのチーズ"],["チューリップあげる🌷","オランダの花だよ！","🌷","オランダのチューリップ"],["ボール蹴るよ⚽","サッカーしよ！","⚽","サッカーボール"]],
      lines:[["やっほー！ロックだよ","ヨーロッパも行こう！"],["パリでクロワッサン🥐","朝ごはんしよ！"],["スイスのアルプス🏔","ハイキングしない？"],["ジェラート食べよ🍨","イタリアの本場だよ！"],["ロンドンの時計台🕰","ビッグベン見に行こ！"],["何か国、言える？","ロックと勝負しよ！"],["ドイツのお城🏰","おとぎ話みたいだよ"],["フラメンコ踊ろう💃","スペインの情熱だよ！"],["オランダの風車🌷","チューリップ畑へ！"],["ギリシャの青い海🌊","白い街を歩こう！"],["{host}ー！","ヨーロッパ行こうよ！"],["{host}と","お城めぐりしたい🏰"],["{host}と","パリでおしゃれしよ👗"]]},
    deep: {k:"deep",name:"ディープちゃん",area:"アジア30か国",img:"../common/friend-deep.webp",url:"https://sao8-quiz.github.io/asia-deep/",
      gifts:[["セイロンティーどうぞ☕","スリランカの紅茶だよ","☕","スリランカのセイロンティー"],["小籠包あげる🥟","台湾の名物だよ！","🥟","台湾の小籠包"],["マンゴーどうぞ🥭","タイの完熟だよ！","🥭","タイのマンゴー"],["パンダのぬいぐるみ🐼","中国のおみやげ！","🐼","中国のパンダのぬいぐるみ"],["フォーどうぞ🍜","ベトナムの麺だよ！","🍜","ベトナムのフォー"],["蓮の花をどうぞ🪷","ベトナムで咲いたよ！","🪷","ベトナムの蓮の花"]],
      lines:[["ディープだよ🐳","アジアも旅しよう！"],["セイロンティーどう？☕","スリランカの紅茶だよ"],["タイの屋台めぐり🍢","いっしょに行こう！"],["万里の長城、歩こ！","中国の長〜い壁だよ"],["アンコールワット🛕","朝日を見に行こ！"],["シンガポールの夜景✨","マーライオンもいるよ"],["30か国、言える？","ディープと勝負しよ！"],["インドでカレー🍛","本場の味だよ！"],["ベトナムのアオザイ👗","おそろいで着よう！"],["くじらに会いに行こ🐳","海の旅もいいよ！"],["{host}ー！🐳","アジアに行こうよ！"],["{host}と","屋台で食べ歩きしたい"],["{host}、ほら","くじらのぬいぐるみ🐳"]]}
  };
  function ready(fn){ if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", fn); else fn(); }
  ready(function(){ if (trial()) syncSemi(); initTitle(); });

})();

/* Mobile main map controls. The US games have separate zoom styles. */
;(() => {
  if(document.currentScript?.hasAttribute('data-rare-only')) return;
  const game = location.pathname.split('/')[1];
  if (!['japan-sana', 'japan', 'japan-en', 'asia-deep', 'asia-hybrid', 'europe-rock', 'europe-hybrid'].includes(game)) return;
  const style = document.createElement('style');
  style.id = 'mobile-map-zoom';
  style.textContent = `
    @media (max-width: 600px) {
      .map-stage #zoomToggle.zoom-toggle {
        top: 0;
        transform: scale(1.5);
        transform-origin: top right;
        z-index: 5;
      }
      .map-stage .map-tools:has(#zoomToggle:not([hidden])) {
        top: 0;
        gap: 19px;
      }
      .map-stage #zoomToggle:not([hidden]) ~ #sanaStrollToggle { right: 55px; }
      .map-stage #zoomToggle:not([hidden]) ~ #flagPinToggle { top: 50px; }
      .map-stage:has(#zoomToggle:not([hidden])) > .progress-track { right: 54px; }
      ${game === 'japan-sana' ? `
      .map-stage #zoomToggle.zoom-toggle {
        left: clamp(0px, 10vw - 33px, 5px);
        right: auto;
        transform-origin: top left;
      }
      .map-stage #zoomToggle:not([hidden]) ~ #mapLangSwitch { top: 50px; left: clamp(0px, 10vw - 33px, 5px); }
      .map-stage:has(#zoomToggle:not([hidden])) #geoLabels .reg[x="150"][y="52"] { transform: translateX(155px); }
      .map-stage:has(#zoomToggle:not([hidden])) > .progress-track { left: 55px; }
      .map-stage #levelRule {
        left: 56px;
        top: 38px;
        max-width: calc(100% - 64px);
        box-sizing: border-box;
        padding: 6px 9px;
      }
      .map-stage #levelRule .lr-line {
        white-space: normal;
        overflow-wrap: anywhere;
        text-wrap: balance;
      }
      ` : ''}
    }`;
  document.head.appendChild(style);
})();

/* Muse-based pin collection: the three companion character games only. */
(function(){
  if(document.currentScript?.hasAttribute('data-rare-only')) return;
  const site=location.pathname.split('/')[1];
  if(!['japan-sana','europe-rock','asia-deep','south-america-papu'].includes(site)||document.getElementById('seriesBadgeScript'))return;
  const base=new URL('.',document.currentScript?.src||location.origin+'/common/trial-boost.js');
  const css=document.createElement('link');css.rel='stylesheet';css.href=new URL('series-badges.css?v=3',base).href;
  css.id='seriesBadgeStyle';document.head.append(css);
  const js=document.createElement('script');js.id='seriesBadgeScript';js.src=new URL('series-badges.js?v=papu1',base).href;js.async=true;
  document.head.append(js);
})();
