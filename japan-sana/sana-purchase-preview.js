// Use the title portrait for the featured costume. Previewing them never changes the player's pose or unlocks.
(()=>{
 const guide=document.getElementById('purchaseGuide');
 const panel=document.getElementById('purchaseGuidePanel');
 if(!guide||!panel||panel.querySelector('.sana-extras'))return;
 const content=panel.querySelector('.purchase-guide-content');
 const steps=panel.querySelector('ol');
 const order=panel.querySelector('a.purchase-guide-buy'),unlock=document.getElementById('sanaUnlockOpen');
 const trigger=document.getElementById('purchaseGuideToggle');
 const lang=new URLSearchParams(location.search).get('lang')||(location.pathname.endsWith('/en.html')?'en':'ja');
 const translations={
  ja:['購入版の特典','和風メイド服','秘密のポーズ','バッジでまれに登場！','全モード・全ボイス付き','全国47都道府県クリアで\n和風メイド服を解放！','見返りポーズも楽しめます'],
  en:['Full version extras','Maid outfit','Secret pose','A rare badge surprise!','All modes and voices','Clear all 47 prefectures to unlock the outfit.','Tap badge to pose.'],
  'zh-TW':['完整版特典','和風女僕裝','隱藏姿勢','點徽章有機會出現！','所有模式與語音','通關全日本47都道府縣即可解鎖服裝！','點選完整版徽章切換姿勢'],
  'zh-CN':['完整版特典','和风女仆装','隐藏姿势','点击徽章有机会出现！','所有模式和语音','通关全日本47都道府县即可解锁服装！','点击完整版徽章切换姿势'],
  ko:['정식판 혜택','메이드복','비밀 포즈','배지를 누르면 가끔 등장!','모든 모드와 음성','전국 47개 도도부현을 클리어하면 의상이 열려요!','배지로 포즈 전환'],
  es:['Extras de Sana','Traje de maid','Pose secreta','¡A veces al tocar la insignia!','Todos los modos y voces','Completa las 47 prefecturas para desbloquear el traje.','Cambia con la insignia.']
 };
 const copy=translations[lang]||translations.ja;
 if(window.SanaMiko){
  copy[2]=SanaMiko.text[0];
  copy[3]=({
   ja:'衣装の解放条件は\n本編のハンガーで確認！',
   en:'Select the hanger in the game to see how to unlock each outfit.',
   'zh-TW':'在遊戲中點選衣架圖示，查看服裝解鎖條件。',
   'zh-CN':'在游戏中点击衣架图标，查看服装解锁条件。',
   ko:'게임에서 옷걸이 아이콘을 눌러 의상 해제 조건을 확인하세요.',
   es:'Selecciona la percha en el juego para ver cómo desbloquear cada traje.'
  })[lang]||'衣装の解放条件は\n本編のハンガーで確認！';
 }
 if(!copy||!content||!steps||!order||!unlock||!trigger)return;
 const make=(tag,cls,value)=>{
  const el=document.createElement(tag);
  el.className=cls;
  if(value)el.textContent=value;
  return el;
 };
 const gallery=make('div','sana-extras');
 ['Maid','Secret'].forEach((id,n)=>{
  const card=make('figure','sana-'+id);
  const photo=make('div','sana-crop');
  const img=new Image();
  img.alt='';
  img.draggable=false;
  const useClosetArt=()=>{
   const art=id==='Maid'?'./title-maid.webp':window.SanaMiko?.art?.idle||window.SANA_MAID_ASSETS?.idle;
   if(!art)return;
   img.src=art;
  };
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',useClosetArt,{once:true});
  else useClosetArt();
  if(id==='Secret'){
   const mark=make('span','sana-mystery','?');
   mark.setAttribute('aria-hidden','true');
   photo.append(mark);
  }
  photo.append(img);
  card.append(photo,make('figcaption','',copy[n+1]));
  gallery.append(card);
 });
 const note=make('div','sana-conditions');
 note.append(make('strong','',copy[4]),make('div','',copy[6]));
 const bottom=make('div','sana-actions');
 bottom.append(order,unlock);
 const price=content.querySelector('.purchase-guide-price');
 const sub=content.querySelector('.purchase-guide-sub');
 const shortSteps={
  en:['Buy on BOOTH.','Find the code in the PDF.','Enter it in “Unlock”.'],
  es:['Compra en BOOTH.','Busca el código en el PDF.','Usa «Desbloquear».'],
  'zh-TW':['在 BOOTH 購買。','查看 PDF 的 6 位數代碼。','點「解鎖」輸入代碼。'],
  'zh-CN':['在 BOOTH 购买。','查看 PDF 的 6 位数代码。','点「解锁」输入代码。'],
  ko:['BOOTH에서 구매','PDF의 6자리 코드 확인','잠금 해제에서 입력']
 }[lang];
 if(shortSteps)shortSteps.forEach((v,i)=>{if(i!==2||!unlock.disabled)steps.children[i].textContent=v});
 if(lang==='es')price.textContent='Completa · 300 ¥';
 if(lang==='en')sub.textContent='One-time purchase';
 if(steps.children.length===4)steps.lastElementChild.remove();
 const info=make('div','sana-benefit-scroll');
 const more=make('div','sana-more',copy[3]);
 function showHanger(){
 const hanger=document.querySelector('#sanaHanger svg')?.cloneNode(true);
 if(hanger){
  hanger.style.cssText='width:1.35em;height:1.35em;vertical-align:middle;background:#b54767;color:white;border-radius:50%;padding:.1em;margin-right:.2em';
  more.prepend(hanger);
 }
 }
 if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',showHanger,{once:true});else showHanger();
 info.append(make('div','sana-extra-heading',copy[0]),gallery,make('div','sana-extra-heading',window.SanaMiko?.text[4]||''),more,price,sub,note,steps);
 content.replaceChildren(info,bottom);
 guide.addEventListener('toggle',()=>{if(guide.open)info.scrollTop=0});
 const style=make('style','');
 style.textContent=`
 #sanaTitle #purchaseGuide #purchaseGuidePanel{
  top:32.5%!important;bottom:2.6%!important;left:51.3%!important;right:3.5%!important;
  z-index:1001!important;padding:1.6cqw;border:.27cqw solid #f6d28d;border-radius:2cqw;
  background:linear-gradient(160deg,#772343,#43142f 52%,#301027);
  box-shadow:0 1.2cqw 4cqw #190618aa;transform-origin:left 36%;
 }
 #purchaseGuidePanel:before{bottom:auto;top:35%;background:#581933}
 #purchaseGuidePanel .purchase-guide-content{
  padding:0;display:grid;grid-template-rows:minmax(0,1fr) auto;gap:1cqw;
  overflow:hidden;color:#fff6df;font:650 2.8cqw/1.34 system-ui,sans-serif
 }
 #purchaseGuidePanel .sana-extra-heading{text-align:center;line-height:1.22;color:#ffe0a1;font-size:3.35cqw;font-weight:900;margin:0 0 1cqw}
 #purchaseGuidePanel .sana-benefit-scroll{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#c89a63 transparent}
 #purchaseGuidePanel .sana-extras{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1cqw}
 #purchaseGuidePanel figure{margin:0;min-width:0;overflow:hidden;background:#fff0cf;border:1px solid #ffda88;border-radius:1.45cqw}
 #purchaseGuidePanel .sana-crop{position:relative;overflow:hidden;height:30cqw;background:radial-gradient(ellipse,#fff9ec,#fbe4de 75%,#f4c6be);pointer-events:none}
 #purchaseGuidePanel .sana-crop img{position:absolute;max-width:none;height:auto;display:block}
 #purchaseGuidePanel .sana-Maid .sana-crop{background:#77082c}
 #purchaseGuidePanel .sana-Maid .sana-crop img{width:auto;height:140%;max-height:none;left:50%;top:auto;bottom:0;transform:translateX(-69.5%);clip-path:inset(0 0 0 39%)}
 #purchaseGuidePanel .sana-Maid .sana-crop:after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(#77082c66,transparent 6%,transparent 96%,#77082c55)}
 #purchaseGuidePanel .sana-Secret .sana-crop{background:radial-gradient(ellipse,#ad5780,#4a133f 84%)}
 #purchaseGuidePanel .sana-Secret img{width:100%;height:94%;left:0;top:3%;object-fit:contain;filter:brightness(0) drop-shadow(0 0 1cqw #ffcc82);opacity:.78}
 #purchaseGuidePanel .sana-mystery{position:absolute;inset:0;z-index:1;display:grid;place-items:center;color:#ffe69e;font:900 12cqw/1 Georgia,serif;text-shadow:0 0 1.5cqw #b35039}
 #purchaseGuidePanel .sana-mystery:before,#purchaseGuidePanel .sana-mystery:after{content:'✦';position:absolute;font-size:3cqw;top:9%;right:8%}
 #purchaseGuidePanel .sana-mystery:after{top:74%;left:9%;right:auto;font-size:2.3cqw}
 #purchaseGuidePanel figcaption{padding:.7cqw 0;color:#68203b;font-size:2.62cqw;font-weight:850;text-align:center;line-height:1.25}
 #purchaseGuidePanel .sana-more{white-space:pre-line;text-wrap:balance;text-align:center;color:#ffe4a4;padding:1cqw 0 1.3cqw;margin-bottom:1cqw;border-bottom:1px solid #e8c17d77;font-size:3.05cqw}
 #purchaseGuidePanel .sana-conditions{margin:.75cqw 0;padding:.75cqw;background:#260b204d;border-radius:1cqw;line-height:1.29;text-align:center;white-space:pre-line}
 #purchaseGuidePanel .sana-conditions strong{color:#ffdf90}
 #purchaseGuidePanel .purchase-guide-steps{margin:0;padding-left:4.6cqw;font-size:2.8cqw;gap:.32cqw;line-height:1.32}
 #purchaseGuidePanel .purchase-guide-price{font-size:4.05cqw}
 #purchaseGuidePanel .purchase-guide-sub{font-size:2.7cqw}
 #purchaseGuidePanel .sana-actions{display:grid;gap:1.3cqw}
 #purchaseGuidePanel .sana-actions .purchase-guide-buy{margin:0;min-height:9.6cqw;font-size:3.3cqw;border-radius:1.45cqw;padding:.65cqw}
 #purchaseGuidePanel .sana-actions a.purchase-guide-buy{background:linear-gradient(#ffebac,#efb45b);color:#501334;border-color:#ffecb8}
 #purchaseGuidePanel #sanaUnlockOpen{background:#54233f;color:#fff2cb}
 `;
 document.head.append(style);
})();
