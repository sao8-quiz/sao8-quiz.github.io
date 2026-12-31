// Reuse the title and game artwork. Previewing them never changes the player's pose or unlocks.
(()=>{
 const guide=document.getElementById('purchaseGuide');
 const panel=document.getElementById('purchaseGuidePanel');
 if(!guide||!panel||panel.querySelector('.muse-extras'))return;
 const content=panel.querySelector('.purchase-guide-content');
 const steps=panel.querySelector('ol');
 const order=panel.querySelector('a.purchase-guide-buy'),unlock=document.getElementById('museUnlockOpen');
 const trigger=document.getElementById('purchaseGuideToggle');
 const lang=new URLSearchParams(location.search).get('lang')||(location.pathname.endsWith('/en.html')?'en':'ja');
 const translations={
  "ja": [
    "購入版の特典",
    "チア衣装",
    "限定ポーズ",
    "全50州クリアで\nチア衣装を解放！",
    "ハンガーで着替えよう！",
    "全モード・全ボイス付き",
    "購入版バッジを押すと\nまれに限定ポーズが登場！"
  ],
  "en": [
    "Full version extras",
    "Cheer outfit",
    "Secret poses",
    "Clear all 50 states to unlock the cheer outfit!",
    "Use the hanger in the game to change.",
    "All modes and voices",
    "Tap the full version badge for a chance to see a secret pose!"
  ],
  "zh-TW": [
    "完整版特典",
    "啦啦隊服",
    "限定姿勢",
    "通關全50州即可解鎖啦啦隊服！",
    "點選遊戲中的衣架換裝！",
    "所有模式與語音",
    "點選完整版徽章，有機會看到隱藏姿勢！"
  ],
  "zh-CN": [
    "完整版特典",
    "啦啦队服",
    "限定姿势",
    "通关全部50州即可解锁啦啦队服！",
    "点击游戏中的衣架换装！",
    "所有模式和语音",
    "点击完整版徽章，有机会看到隐藏姿势！"
  ],
  "ko": [
    "정식판 혜택",
    "치어리더복",
    "한정 포즈",
    "50개 주를 모두 클리어하면 치어리더복이 열려요!",
    "게임 속 옷걸이를 눌러 갈아입으세요!",
    "모든 모드와 음성",
    "정식판 배지를 누르면 가끔 비밀 포즈가 나타나요!"
  ],
  "es": [
    "Extras de la versión completa",
    "Traje de animadora",
    "Poses secretas",
    "¡Completa los 50 estados para desbloquear el traje de animadora!",
    "Usa la percha del juego para cambiarte.",
    "Todos los modos y voces",
    "Toca la insignia de la versión completa y quizá veas una pose secreta."
  ]
};
 const copy=translations[lang]||translations.ja;
 const price=panel.querySelector('.purchase-guide-price'),sub=panel.querySelector('.purchase-guide-sub');
 if(!content||!steps||!order||!unlock||!trigger||!price||!sub)return;
 const make=(tag,cls,value)=>{
  const el=document.createElement(tag);
  el.className=cls;
  if(value)el.textContent=value;
  return el;
 };
 const gallery=make('div','muse-extras');
 ['title-cheer.webp','muse-cheer-sway.webp'].forEach((source,n)=>{
  const card=make('figure',n?'muse-Secret':'muse-Cheer');
  const photo=make('div','muse-crop');
  const img=new Image();
  img.loading='lazy';img.src=source;
  img.alt='';img.draggable=false;
  if(n){
   const mark=make('span','muse-mystery','?');
   mark.setAttribute('aria-hidden','true');
   photo.append(mark);
  }
  photo.append(img);
  card.append(photo,make('figcaption','',copy[n+1]));
  gallery.append(card);
 });
 const note=make('div','muse-conditions');
 note.append(make('strong','',copy[5]),make('div','',copy[6]));
 const bottom=make('div','muse-actions');
 bottom.append(order,unlock);
 if(steps.children.length===4)steps.lastElementChild.remove();
 const info=make('div','muse-benefit-scroll');
 const more=make('div','muse-more',copy[4]);
 const hanger=document.querySelector('#hanger svg')?.cloneNode(true);
 if(hanger){
  hanger.style.cssText='width:1.35em;height:1.35em;vertical-align:middle;background:#285baa;color:white;border-radius:50%;padding:.1em;margin-right:.2em';
  more.prepend(hanger);
 }
 info.append(make('div','muse-extra-heading',copy[0]),gallery,make('div','muse-extra-heading',copy[3]),more,price,sub,note,steps);
 content.replaceChildren(info,bottom);
 guide.addEventListener('toggle',()=>{if(guide.open)info.scrollTop=0});
 const style=make('style','');
 style.textContent=`
 #museTitle #purchaseGuide #purchaseGuidePanel{
  top:32.5%!important;bottom:2.6%!important;left:51.3%!important;right:3.5%!important;
  z-index:1001!important;padding:1.6cqw;border:.27cqw solid #f6d28d;border-radius:2cqw;
  background:linear-gradient(160deg,#204e98,#102d62 52%,#06183c);
  box-shadow:0 1.2cqw 4cqw #190618aa;transform-origin:left 36%;
 }
 #purchaseGuidePanel:before{bottom:auto;top:35%;background:#193976}
 #purchaseGuidePanel .purchase-guide-content{
  padding:0;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:1cqw;
  overflow:hidden;color:#fff6df;font:650 2.8cqw/1.34 system-ui,sans-serif
 }
 #purchaseGuidePanel .muse-extra-heading{white-space:pre-line;text-align:center;line-height:1.22;color:#ffe0a1;font-size:3.35cqw;font-weight:900;margin:0 0 1cqw}
 #purchaseGuidePanel .muse-benefit-scroll{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#c89a63 transparent}
 #purchaseGuidePanel .muse-extras{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1cqw;margin-bottom:.65cqw}
 #purchaseGuidePanel figure{margin:0;min-width:0;overflow:hidden;background:#fff0cf;border:1px solid #ffda88;border-radius:1.45cqw}
 #purchaseGuidePanel .muse-crop{position:relative;overflow:hidden;height:29cqw;background:radial-gradient(ellipse,#fff9ec,#f3e3ff 75%,#deb8ec);pointer-events:none}
 #purchaseGuidePanel .muse-crop img{position:absolute;max-width:none;height:auto;display:block}
 #purchaseGuidePanel .muse-Cheer .muse-crop{background:#08276c}
 #purchaseGuidePanel .muse-Cheer .muse-crop img{width:auto;height:138%;max-height:none;left:50%;top:auto;bottom:0;transform:translateX(-68.5%);clip-path:inset(0 0 0 37%)}
 #purchaseGuidePanel .muse-Cheer .muse-crop:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(#08276c66,transparent 6%,transparent 96%,#08276c55)}
 #purchaseGuidePanel .muse-Secret .muse-crop{background:radial-gradient(ellipse,#5889dc,#071c4e 84%)}
 #purchaseGuidePanel .muse-Secret img{width:303%;height:auto;left:-101%;top:17%;clip-path:inset(0 33.34% 66.67% 33.34%);filter:brightness(0) drop-shadow(0 0 1cqw #ffcc82);opacity:.78}
 #purchaseGuidePanel .muse-mystery{position:absolute;inset:0;z-index:1;display:grid;place-items:center;color:#ffe69e;font:900 12cqw/1 Georgia,serif;text-shadow:0 0 1.5cqw #b35039}
 #purchaseGuidePanel .muse-mystery:before,#purchaseGuidePanel .muse-mystery:after{content:'✦';position:absolute;font-size:3cqw;top:9%;right:8%}
 #purchaseGuidePanel .muse-mystery:after{top:74%;left:9%;right:auto;font-size:2.3cqw}
 #purchaseGuidePanel figcaption{padding:.7cqw 0;color:#102d62;font-size:2.62cqw;font-weight:850;text-align:center;line-height:1.25}
 #purchaseGuidePanel .muse-more{white-space:pre-line;text-wrap:balance;text-align:center;color:#ffe4a4;padding:.4cqw 0 .75cqw;margin-bottom:.5cqw;border-bottom:1px solid #e8c17d77;font-size:3.05cqw}
 #purchaseGuidePanel .muse-conditions{margin:.75cqw 0;padding:.75cqw;background:#03112c50;border-radius:1cqw;line-height:1.29;text-align:center;white-space:pre-line}
 #purchaseGuidePanel .muse-conditions strong{color:#ffdf90}
 #purchaseGuidePanel .purchase-guide-steps{margin:0;padding-left:4.6cqw;font-size:2.8cqw;gap:.32cqw;line-height:1.32}
 #purchaseGuidePanel .purchase-guide-price{font-size:4.05cqw}
 #purchaseGuidePanel .purchase-guide-sub{font-size:2.7cqw}
 #purchaseGuidePanel .muse-actions{display:grid;gap:1.3cqw}
 #purchaseGuidePanel .muse-actions .purchase-guide-buy{margin:0;min-height:9.6cqw;font-size:3.3cqw;border-radius:1.45cqw;padding:.65cqw}
 #purchaseGuidePanel .muse-actions a.purchase-guide-buy{background:linear-gradient(#ffebac,#efb45b);color:#102750;border-color:#ffecb8}
 #purchaseGuidePanel #museUnlockOpen{background:#193976;color:#fff2cb}
 `;
 document.head.append(style);
})();
