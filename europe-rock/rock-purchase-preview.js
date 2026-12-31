// Use the same purchase validation as the title dialog before the quiz starts.
// The title page has already removed the PDF fragment from the address bar.
(()=>{
 const key='sao8_rock_pending_code';
 let code;
 try { code=sessionStorage.getItem(key); } catch { return; }
 if(!code || typeof tryUnlock!=='function' || typeof hasRockPurchase!=='function')return;
 try { sessionStorage.removeItem(key); } catch { return; }
 if(!hasRockPurchase())tryUnlock(code,null);
})();

// Use the title portrait for the featured costume. Previewing them never changes the player's pose or unlocks.
(()=>{
 const guide=document.getElementById('purchaseGuide');
 const panel=document.getElementById('purchaseGuidePanel');
 if(!guide||!panel||panel.querySelector('.rock-extras'))return;
 const content=panel.querySelector('.purchase-guide-content');
 const steps=panel.querySelector('ol');
 const order=panel.querySelector('a.purchase-guide-buy'),unlock=document.getElementById('rockUnlockOpen');
 const trigger=document.getElementById('purchaseGuideToggle');
 const lang=new URLSearchParams(location.search).get('lang')||(location.pathname.endsWith('/en.html')?'en':'ja');
 const translations={
  ja:['購入版の特典','紫ゴシック','シンプルメイド服','紫ゴシックは購入後すぐ！','衣装の解放条件は\n本編のハンガーで確認！','全モード・全ボイス付き','バッジで限定ポーズも楽しめます'],
  en:['Full version extras','Purple Gothic','Maid outfit','Wear Purple Gothic right away!','Check the hanger in the game for outfit unlocks.','All modes and voices','Tap the badge for exclusive poses.'],
  'zh-TW':['完整版特典','紫色哥德裝','女僕裝','購買後即可穿上紫色哥德裝！','點選遊戲中的衣架查看服裝解鎖條件。','所有模式與語音','點選徽章欣賞限定姿勢。'],
  'zh-CN':['完整版特典','紫色哥特装','女仆装','购买后即可穿上紫色哥特装！','点击游戏中的衣架查看服装解锁条件。','所有模式和语音','点击徽章欣赏限定姿势。'],
  ko:['정식판 혜택','보라색 고딕 의상','메이드복','보라색 고딕 의상은 구매 즉시 착용 가능!','게임 속 옷걸이에서 의상 해제 조건을 확인하세요.','모든 모드와 음성','배지를 눌러 한정 포즈를 즐겨 보세요.'],
  es:['Extras de la versión completa','Gótico violeta','Traje de maid','¡El traje violeta se incluye desde el inicio!','Consulta la percha del juego para ver cómo desbloquear los trajes.','Todos los modos y voces','Toca la insignia para ver poses exclusivas.']
 };
 const copy=translations[lang]||translations.ja;
 const maid=document.querySelector('#rockWardrobeMaidStatus')?.closest('.rock-wardrobe-row')?.querySelector('img');
 const price=panel.querySelector('.purchase-guide-price'),sub=panel.querySelector('.purchase-guide-sub');
 if(!maid||!content||!steps||!order||!unlock||!trigger||!price||!sub)return;
 const make=(tag,cls,value)=>{
  const el=document.createElement(tag);
  el.className=cls;
  if(value)el.textContent=value;
  return el;
 };
 const gallery=make('div','rock-extras');
 ['./rock-title-purple.webp',maid].forEach((source,n)=>{
  const card=make('figure',n?'rock-Secret':'rock-Purple');
  const photo=make('div','rock-crop');
  const img=n?source.cloneNode(false):new Image();
  if(!n)img.src=source;
  img.alt='';img.draggable=false;
  if(n){
   const mark=make('span','rock-mystery','?');
   mark.setAttribute('aria-hidden','true');
   photo.append(mark);
  }
  photo.append(img);
  card.append(photo,make('figcaption','',copy[n+1]));
  gallery.append(card);
 });
 const note=make('div','rock-conditions');
 note.append(make('strong','',copy[5]),make('div','',copy[6]));
 const bottom=make('div','rock-actions');
 bottom.append(order,unlock);
 if(steps.children.length===4)steps.lastElementChild.remove();
 const info=make('div','rock-benefit-scroll');
 const more=make('div','rock-more',copy[4]);
 const hanger=document.querySelector('#rockDress svg')?.cloneNode(true);
 if(hanger){
  hanger.style.cssText='width:1.35em;height:1.35em;vertical-align:middle;background:#7946a8;color:white;border-radius:50%;padding:.1em;margin-right:.2em';
  more.prepend(hanger);
 }
 info.append(make('div','rock-extra-heading',copy[0]),gallery,make('div','rock-extra-heading',copy[3]),more,price,sub,note,steps);
 content.replaceChildren(info,bottom);
 guide.addEventListener('toggle',()=>{if(guide.open)info.scrollTop=0});
 const style=make('style','');
 style.textContent=`
 #rockTitle #purchaseGuide #purchaseGuidePanel{
  top:32.5%!important;bottom:2.6%!important;left:51.3%!important;right:3.5%!important;
  z-index:1001!important;padding:1.6cqw;border:.27cqw solid #f6d28d;border-radius:2cqw;
  background:linear-gradient(160deg,#592879,#331944 52%,#210e32);
  box-shadow:0 1.2cqw 4cqw #190618aa;transform-origin:left 36%;
 }
 #purchaseGuidePanel:before{bottom:auto;top:35%;background:#432257}
 #purchaseGuidePanel .purchase-guide-content{
  padding:0;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:1cqw;
  overflow:hidden;color:#fff6df;font:650 2.8cqw/1.34 system-ui,sans-serif
 }
 #purchaseGuidePanel .rock-extra-heading{text-align:center;line-height:1.22;color:#ffe0a1;font-size:3.35cqw;font-weight:900;margin:0 0 1cqw}
 #purchaseGuidePanel .rock-benefit-scroll{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#c89a63 transparent}
 #purchaseGuidePanel .rock-extras{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1cqw;margin-bottom:.65cqw}
 #purchaseGuidePanel figure{margin:0;min-width:0;overflow:hidden;background:#fff0cf;border:1px solid #ffda88;border-radius:1.45cqw}
 #purchaseGuidePanel .rock-crop{position:relative;overflow:hidden;height:30cqw;background:radial-gradient(ellipse,#fff9ec,#f3e3ff 75%,#deb8ec);pointer-events:none}
 #purchaseGuidePanel .rock-crop img{position:absolute;max-width:none;height:auto;display:block}
 #purchaseGuidePanel .rock-Purple .rock-crop{background:#450968}
 #purchaseGuidePanel .rock-Purple .rock-crop img{width:auto;height:138%;max-height:none;left:50%;top:auto;bottom:0;transform:translateX(-68.5%);clip-path:inset(0 0 0 37%)}
 #purchaseGuidePanel .rock-Purple .rock-crop:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(#45096866,transparent 6%,transparent 96%,#45096855)}
 #purchaseGuidePanel .rock-Secret .rock-crop{background:radial-gradient(ellipse,#ae78c8,#371441 84%)}
 #purchaseGuidePanel .rock-Secret img{width:156%;height:auto;left:-28%;top:0;filter:brightness(0) drop-shadow(0 0 1cqw #ffcc82);opacity:.78}
 #purchaseGuidePanel .rock-mystery{position:absolute;inset:0;z-index:1;display:grid;place-items:center;color:#ffe69e;font:900 12cqw/1 Georgia,serif;text-shadow:0 0 1.5cqw #b35039}
 #purchaseGuidePanel .rock-mystery:before,#purchaseGuidePanel .rock-mystery:after{content:'✦';position:absolute;font-size:3cqw;top:9%;right:8%}
 #purchaseGuidePanel .rock-mystery:after{top:74%;left:9%;right:auto;font-size:2.3cqw}
 #purchaseGuidePanel figcaption{padding:.7cqw 0;color:#452054;font-size:2.62cqw;font-weight:850;text-align:center;line-height:1.25}
 #purchaseGuidePanel .rock-more{white-space:pre-line;text-wrap:balance;text-align:center;color:#ffe4a4;padding:1cqw 0 1.3cqw;margin-bottom:1cqw;border-bottom:1px solid #e8c17d77;font-size:3.05cqw}
 #purchaseGuidePanel .rock-conditions{margin:.75cqw 0;padding:.75cqw;background:#260b204d;border-radius:1cqw;line-height:1.29;text-align:center;white-space:pre-line}
 #purchaseGuidePanel .rock-conditions strong{color:#ffdf90}
 #purchaseGuidePanel .purchase-guide-steps{margin:0;padding-left:4.6cqw;font-size:2.8cqw;gap:.32cqw;line-height:1.32}
 #purchaseGuidePanel .purchase-guide-price{font-size:4.05cqw}
 #purchaseGuidePanel .purchase-guide-sub{font-size:2.7cqw}
 #purchaseGuidePanel .rock-actions{display:grid;gap:1.3cqw}
 #purchaseGuidePanel .rock-actions .purchase-guide-buy{margin:0;min-height:9.6cqw;font-size:3.3cqw;border-radius:1.45cqw;padding:.65cqw}
 #purchaseGuidePanel .rock-actions a.purchase-guide-buy{background:linear-gradient(#ffebac,#efb45b);color:#39144a;border-color:#ffecb8}
 #purchaseGuidePanel #rockUnlockOpen{background:#4b2469;color:#fff2cb}
 `;
 if(copy===translations.ja)style.textContent+='#purchaseGuidePanel .rock-Secret figcaption{font-size:2.35cqw;letter-spacing:-.055em;white-space:nowrap}';
 document.head.append(style);
})();
