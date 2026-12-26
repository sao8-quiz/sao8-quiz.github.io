/* 体験版→購入版の工夫と、タイトル画面の友達の来訪（サナ・ミュー・ロック版で共通）
   ディープちゃん版（asia-deep）で試した仕組みを、ほかの版でも使えるようにまとめたもの。
   各ページは window.TB_CONFIG を用意してからこのファイルを読み込み、
   ページ内の処理から TB.lock / TB.isSemi / TB.semiBump / TB.semiBlocked / TB.complete / TB.encyPreview を呼ぶ。 */
(function(){
  var C = window.TB_CONFIG || {};
  var TB = window.TB = {};
  var SEMI_LIMIT = C.semiLimit || 5;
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
    '.tb-gift.bye{transition:opacity .3s,transform .3s;opacity:0;transform:scale(.3)}',
    '.tb-gift-tip{position:absolute;z-index:9;padding:1cqw 1.6cqw;border:1px solid #edc576;border-radius:6px;background:#0b1d4af2;color:#fff2d2;font:700 clamp(8px,2.4cqw,16px)/1.4 system-ui,sans-serif;text-align:center}',
    '@media (prefers-reduced-motion:reduce){.tb-buy-gold::after{animation:none}#tbFriend.in{animation:none;opacity:1;transform:none}}'
  ].join('\n');
  var st = document.createElement('style'); st.id = 'trial-boost-css'; st.textContent = css; document.head.appendChild(st);

  var EN = window.SAO8_LANG === "en";

  /* 英語版（window.SAO8_LANG="en"）で使う、友達の名前・セリフ・おみやげ。飛び先も英語版（en.html）。 */
  TB.FRIENDS_EN = {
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
  TB.semiBlocked = function(mode){ return TB.isSemi(mode) && count(mode) >= SEMI_LIMIT; };
  TB.semiBump = function(mode){
    try { localStorage.setItem(C.semiPrefix+mode, JSON.stringify({ d: today(), n: count(mode)+1 })); } catch(e){}
    syncSemi();
  };
  function syncSemi(){
    document.querySelectorAll(".mode-btn[data-mode]").forEach(function(b){
      var m = b.getAttribute("data-mode"); if (!TB.isSemi(m)) return;
      if (!b.querySelector(".tb-semi-lock")) {
        var gl = document.createElement("span"); gl.className = "tb-semi-lock"; gl.setAttribute("aria-label", (EN ? "Free trial: " + SEMI_LIMIT + " questions a day" : "体験版は1日" + SEMI_LIMIT + "問まで"));
        gl.innerHTML = '<svg viewBox="0 0 16 18" aria-hidden="true"><path d="M4.5 8V5.5a3.5 3.5 0 0 1 7 0V8" fill="none" stroke="#2e9e5b" stroke-width="2"/><rect x="2" y="7.5" width="12" height="9.5" rx="2" fill="#34b36a"/><circle cx="8" cy="12" r="1.5" fill="#fff"/></svg>';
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
      var a = document.createElement("a"); a.href = f.url + "?utm_source=" + C.site + "&utm_medium=complete"; a.target = "_blank"; a.rel = "noopener";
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

  function museAlbum(art, catalog) {
    const profile=art.querySelector('#titleProfile');
    if(!profile) return;
    const lang=new URLSearchParams(location.search).get('lang') || (EN?'en':'ja');
    const [label,hint,close,temporary]=({
      ja:['お土産コレクション','説明を読んで×で片づけると、ここに並ぶよ。','閉じる','この画面を開いている間だけ記録します'],
      en:['Gift collection','Tap a gift to read about it, then tap × to collect it.','Close','Saved only until this page closes'],
      ko:['선물 컬렉션','선물을 눌러 설명을 읽고 ×를 누르면 여기에 모여요.','닫기','이 페이지에서만 저장됩니다'],
      es:['Mis recuerdos','Toca un regalo para leer sobre él y pulsa × para guardarlo.','Cerrar','Solo se guarda en esta página'],
      'zh-TW':['伴手禮收藏','點選伴手禮閱讀介紹，再按 × 就能收藏。','關閉','僅在此頁面暫存'],
      'zh-CN':['伴手礼收藏','点击伴手礼阅读介绍，再按 × 就能收藏。','关闭','仅在此页面暂存']
    })[lang] || ['Gifts','Tap a gift, then × to collect it.','Close','Session only'];
    const style=document.createElement('style');
    style.textContent=`
    #museTitle #titleProfile #titleProfileToggle,#museTitle #muGifts #muGiftOpen{
      width:22.75%!important;top:69.9%!important;height:5.1%!important;min-height:0;
      font-size:clamp(8px,2.9cqw,20px)!important;white-space:normal!important;
      line-height:1.17;text-align:center;overflow-wrap:anywhere;text-wrap:balance;gap:.13em}
    #museTitle #titleProfile #titleProfileToggle{left:27.25%!important}
    #museTitle #muGifts #muGiftOpen{left:3.5%!important}
    #muGifts[open] #muGiftOpen{filter:brightness(1.35)}
    #muGifts[open] .official-link-caret{transform:rotate(-90deg)}
    #muGiftPanel{position:absolute;box-sizing:border-box;z-index:35;bottom:31.2%;left:3.5%;width:93%;
      max-height:65%;display:flex;flex-direction:column;background:linear-gradient(155deg,#153870,#071944 80%);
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
    #muGiftGrid{display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:1.8cqw .6cqw;overflow:auto;overscroll-behavior:contain;touch-action:pan-y}
    #muGiftGrid button{display:flex;flex-direction:column;align-items:center;justify-content:flex-start;
      gap:.7cqw;padding:1cqw 0;line-height:1.3;white-space:normal;overflow-wrap:anywhere;text-wrap:balance;
      font-family:inherit;font-size:clamp(10px,2.65cqw,16px);font-weight:750;background:transparent;border:0;box-shadow:none}
    #muGiftGrid .muPicture{display:block;width:11cqw;aspect-ratio:1}
    #muGiftGrid .muPlace{color:#ffdf91;text-wrap:pretty}
    #muGiftGrid .muProduct{color:#fff;font-size:clamp(10px,2.5cqw,15px);font-weight:550}
    #muGiftGrid button[aria-pressed=true] .muPicture{filter:drop-shadow(0 0 1.1cqw #ffdf80);transform:scale(1.08)}
    #muGiftGrid button:focus-visible{outline:2px solid white;outline-offset:-3px}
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
    find('summary span').textContent=find('b').textContent=label;
    find('header button').setAttribute('aria-label',close);
    if(lang==='ja'){
      find('summary span').innerHTML='お土産<br>コレクション';
      const about=profile.querySelector('summary');
      const name=document.createElement('span');name.innerHTML='ミューちゃん<br>について';
      about.firstChild.replaceWith(name);
    }
    profile.before(album);
    const key='usa-muse.gifts.v1';
    let ids=[],volatile=false;
    function read(){
      if(volatile)return;
      try{const saved=JSON.parse(localStorage.getItem(key)||'[]');if(Array.isArray(saved))ids=[...new Set(saved.filter(x=>typeof x==='string'))];}
      catch(e){volatile=true;}
    }
    function draw(){
      const all=new Map();
      for(const k of C.friendKeys){
        const src=catalog(k);
        if(src) for(const item of src.items)all.set(item[2],{src,item});
      }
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
        product.className='muProduct';product.textContent=item[4].product;
        button.append(picture,place,product);
        button.setAttribute('aria-label',item[3]);
        button.style.animationDelay=Math.min(grid.childElementCount,14)*18+'ms';
        button.setAttribute('aria-pressed','false');
        button.onclick=()=>{
          grid.querySelector('[aria-pressed=true]')?.setAttribute('aria-pressed','false');
          button.setAttribute('aria-pressed','true');info.textContent=item[3];
        };
        grid.append(button);
      }
      find('output').textContent=grid.childElementCount+' / '+(all.size===126?all.size:'…');
      find('small').textContent=volatile?temporary:'';
      info.textContent=hint;
      grid.scrollTop=grid.scrollHeight;
      requestAnimationFrame(()=>{if(album.open)grid.scrollTop=grid.scrollHeight;});
    }
    function shut(){album.open=false;trigger.focus();}
    find('header button').onclick=shut;
    album.addEventListener('toggle',()=>{
      if(!album.open)return;
      art.querySelectorAll('details[open]').forEach(d=>{if(d!==album&&!d.closest('section'))d.open=false;});
      read();draw();
    });
    document.addEventListener('click',e=>{if(album.open&&!album.contains(e.target))album.open=false;});
    document.addEventListener('keydown',e=>{if(album.open&&e.key==='Escape')shut();});
    document.addEventListener('load',e=>{if(album.open&&e.target.tagName==='SCRIPT'&&e.target.src.includes('-gifts.js'))draw();},true);
    return id=>{
      read();if(ids.includes(id))return;
      ids.unshift(id);
      try{localStorage.setItem(key,JSON.stringify(ids));}catch(e){volatile=true;}
      if(album.open)draw();
      if(trigger.animate&&!matchMedia('(prefers-reduced-motion: reduce)').matches)
        trigger.animate([{filter:'brightness(2)'},{filter:'brightness(1)'}],{duration:550});
    };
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
    ["sana","muse","rock","deep"].forEach(function(key){
      if (!(C.friendKeys||[]).includes(key)) return;
      var catalog=document.createElement("script");
      catalog.src="../common/"+key+"-gifts.js"+(C.site==='usa-muse'?'?v=geo1':'');

      document.head.appendChild(catalog);
    });
    var ref = document.querySelector(C.frameRefSel);
    var collect = C.site==='usa-muse' ? museAlbum(art,giftCatalog) : null;
    var FIRST = 6000, SHOW = 9000, GAP = 11000, RATE = /[?&]gift=1/.test(location.search) ? 1 : 0.2;
    var force = (location.search.match(/[?&]friend=(\w+)/)||[])[1];
    var order = FR().slice(); var s0 = Math.floor(Math.random()*order.length);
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
    function giftCatalog(key){
      if(key==="deep") return window.DeepGifts;
      if(key==="rock") return window.RockGifts;
      if(key==="muse") return window.MuseGifts;
      if(key==="sana") return window.SanaGifts;
    }
    function visit(){
      if (hidden()) { schedule(GAP); return; }
      var f = order[turn % order.length]; turn++; cur = f;
      var have = gifts.map(function(g){ return g.e; });
      var pool = ((giftCatalog(f.k)||{}).items || f.gifts||[]).filter(function(g){ return have.indexOf(g[2]) === -1; });
      var line, gift = null;
      if (turn > 1 && gifts.length < 3 && pool.length && Math.random() < RATE) { gift = pool[Math.floor(Math.random()*pool.length)]; line = gift; }
      else {
        var i; do { i = Math.floor(Math.random()*f.lines.length); } while (f.lines.length > 1 && i === lastLine[f.k]);
        if (turn === 1 && !force) i = 0;
        lastLine[f.k] = i; line = f.lines[i];
      }
      giftText(t1, host(line[0])); sm.textContent = host(line[1]);
      img.src = f.img; a.href = f.url + "?utm_source=" + C.site + "&utm_medium=title_friend";
      box.classList.remove("out"); void box.offsetWidth; box.classList.add("in");
      TB.track("friend_visit_show", f.k);
      hideT = setTimeout(hide, SHOW);
      schedule(SHOW + GAP);
      if (gift) setTimeout(function(){ toss(f, gift); }, 1600);
    }
    function toss(f, gl){
      if (gifts.length >= 3 || hidden() || !box.classList.contains("in")) return;
      var used = gifts.map(function(g){ return g.slot; });
      var slot = C.slots.filter(function(s){ return used.indexOf(s) === -1; })[0];
      var el = document.createElement("button"); el.type = "button"; el.className = "tb-gift"; if (gl[4]) giftCatalog(f.k).paint(el,gl); else giftText(el, gl[2]);
      if (!gl[4]) el.setAttribute("aria-label", EN ? "Gift from " + f.name + ": " + gl[3] : f.name + "のおみやげ：" + gl[3]);
      var del = document.createElement("span"); del.className = "tb-gift-x"; del.textContent = "×"; del.setAttribute("role","button"); del.setAttribute("aria-label", EN ? "Put the gift away" : "おみやげを片づける"); if(gl[4]) del.setAttribute("aria-label",gl[4].close); el.appendChild(del);
      art.appendChild(el);
      var dir = Math.random() < .5 ? -1 : 1, roll = dir*(3+Math.random()*3), gt = C.groundTop, sx = parseFloat(P.left) + 6;
      el.style.left = slot + "%"; el.style.top = gt + "%";
      try { el.animate([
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
          if(collect && gl[4]){
            if(!el.classList.contains('sel') || !g.read)return;
            collect(gl[2]);
          }
          el.classList.add("bye"); gifts = gifts.filter(function(o){ return o !== g; });
          if (tipOld) tipOld.remove(); setTimeout(function(){ el.remove(); }, 300); return;
        }
        art.querySelectorAll(".tb-gift.sel").forEach(function(o){ if (o !== el) o.classList.remove("sel"); });
        el.classList.toggle("sel"); if (tipOld) tipOld.remove();
        if (el.classList.contains("sel")) {
          var tip = document.createElement("div"); tip.className = "tb-gift-tip"; if(gl[4]) tip.textContent=gl[3]; else giftText(tip, gl[2] + " " + (EN ? "Gift from " + f.name + ": " : f.name + "のおみやげ：") + gl[3]);
          tip.style.left = C.tipBox.left; tip.style.width = C.tipBox.width; tip.style.top = C.tipBox.top;
          art.appendChild(tip); g.read=true;
          if (tip.offsetTop + tip.offsetHeight > art.clientHeight) {
            tip.style.top = "auto"; tip.style.bottom = "0.5%";
          }
          if(!collect) setTimeout(function(){ tip.remove(); el.classList.remove("sel"); }, 3500);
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
  TB.FRIENDS = {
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
