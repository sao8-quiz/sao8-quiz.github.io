// The title badge changes poses independently of the in-game wardrobe.
(()=>{
 const panel=document.getElementById('deepPanel');
 const button=document.querySelector('.deep-menu [data-guide="purchase"]');
 if(!panel||!button)return;
 const labels={
  ja:['購入版の特典','チャイナドレス','ひみつの衣装','購入版バッジで着せ替え！','逆引きLv.3（全地域）で\n全30問ノーミスで解放！','全モード・全ボイス付き','まれに限定ポーズも！'],
  en:['Full version extras','Qipao','Secret outfit','Tap the full version badge on the title screen to change outfits!','Unlock the secret outfit with 30/30 and no mistakes in Find Lv.3 (all regions).','All modes and voices','A rare pose may appear when you change outfits!'],
  'zh-TW':['完整版特典','旗袍','神祕服裝','點選標題畫面的完整版徽章即可換裝！','反查 Lv.3（全部地區）30 題零失誤，解鎖神祕服裝！','所有模式與語音','換裝時偶爾會出現限定姿勢！'],
  'zh-CN':['完整版特典','旗袍','神秘服装','点击标题画面的完整版徽章即可换装！','反查 Lv.3（全部地区）30 题零失误，解锁神秘服装！','所有模式和语音','换装时偶尔会出现限定姿势！'],
  ko:['정식판 혜택','치파오','비밀 의상','타이틀 화면에서 정식판 배지를 눌러 옷을 갈아입으세요!','역찾기 Lv.3(전체 지역) 30문제를 실수 없이 모두 맞히면 비밀 의상 해제!','모든 모드와 음성','갈아입을 때 가끔 한정 포즈가 나와요!'],
  es:['Extras de pago','Qipao','Traje secreto','Toca la insignia de la versión completa en la portada para cambiar de traje.','Desbloquea el traje secreto con 30 aciertos sin errores en Buscar Niv. 3 (todas las regiones).','Todos los modos y voces','¡Al cambiarte, puede aparecer una pose especial!']
 };
 const lang=new URLSearchParams(location.search).get('lang')||(location.pathname.endsWith('/en.html')?'en':'ja');
 const copy=labels[lang]||labels.ja;
 const style=document.createElement('style');
 style.textContent=`
 #deepTitle #deepPanel[data-key="purchase"].has-outfits{
  top:35.1%;bottom:2.1%;height:auto;max-height:none;overflow:hidden;display:grid;grid-template-rows:minmax(0,1fr) auto;
  background:linear-gradient(155deg,#105078,#0a2a55 52%,#061538);border-radius:2cqw;
  padding:1.5cqw;border:.26cqw solid #ffda90;font:650 2.8cqw/1.32 system-ui,sans-serif}
 #deepPanel[data-key="purchase"].has-outfits .deep-close{z-index:1;margin:0;padding:0;width:4.8cqw;height:4.8cqw;line-height:1}
 #deepPanel .deep-extras{overflow:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#dcbc77 transparent}
 #deepPanel .deep-extras h3{color:#ffe29b;margin:0 4cqw 1cqw;font-size:3.27cqw;text-align:center;line-height:1.35}
 #deepPanel .deep-gallery{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:1cqw}
 #deepPanel .deep-gallery figure{margin:0;overflow:hidden;border-radius:1.4cqw;background:#fff0cc;border:1px solid #ffd88a}
 #deepPanel .deep-gallery figcaption{color:#143354;text-align:center;font-size:2.52cqw;font-weight:850;padding:.6cqw 0}
 #deepPanel .deep-shot{position:relative;height:28cqw;overflow:hidden;background:#0a2151}
 #deepPanel .deep-shot img{display:block;position:absolute;max-width:none;height:auto}
 #deepPanel .deep-shot:not(.deep-mystery){background:#081743}
 #deepPanel .deep-shot:not(.deep-mystery) img{width:auto;height:142%;max-height:none;left:50%;top:auto;bottom:0;transform:translateX(-71%);clip-path:inset(0 0 0 42%)}
 #deepPanel .deep-shot:not(.deep-mystery):after{content:'';position:absolute;inset:0;pointer-events:none;background:linear-gradient(#08174366,transparent 6%,transparent 96%,#08174355)}
 #deepPanel .deep-mystery{background:radial-gradient(ellipse,#439db0,#082043 82%)}
 #deepPanel .deep-mystery img{width:321%;left:-3.5%;top:4%;clip-path:inset(0 66.67% 66.67% 0);filter:brightness(0) drop-shadow(0 0 1.2cqw #ffd480);opacity:.8}
 #deepPanel .deep-mystery:after{content:'?';display:grid;place-items:center;font:900 12cqw/1 Georgia,serif;color:#ffe698;text-shadow:0 0 1.3cqw #d08735;background:none}
 #deepPanel .deep-mystery:before{content:'✦';position:absolute;top:6%;right:7%;color:#ffebac;font-size:3.2cqw;text-shadow:-14cqw 18cqw #ffe69c}
 #deepPanel .deep-badge-hint,#deepPanel .deep-unlock-hint,#deepPanel .deep-bonus{text-align:center;text-wrap:balance}
 #deepPanel .deep-badge-hint{font-size:2.91cqw;font-weight:850;color:#ffe5a5;margin-top:1cqw}
 #deepPanel .deep-unlock-hint{white-space:pre-line;margin:.45cqw 0;padding-bottom:.7cqw;border-bottom:1px solid #ffd78a88}
 #deepPanel.has-outfits .deep-steps{margin-bottom:0;line-height:1.21;gap:.08em}
 #deepPanel .deep-bonus{margin:.4cqw 0;padding:.4cqw 0;background:#03112b50;border-radius:1cqw}
 #deepPanel .deep-bonus strong{display:block;color:#ffdf8c}
 #deepPanel.has-outfits .deep-actions{margin:0;gap:1cqw}
 #deepPanel.has-outfits .deep-actions>*{display:flex;align-items:center;justify-content:center;font-size:3.24cqw;min-height:9.5cqw;border-radius:1.45cqw;box-sizing:border-box;padding:.55cqw}
 #deepPanel.has-outfits #deepShop{background:linear-gradient(#ffefb0,#edb457);color:#12294e}
 `;
 document.head.append(style);
 // The existing menu creates a fresh panel on every open.
 button.addEventListener('click',()=>{
  if(panel.hidden||panel.dataset.key!=='purchase'||panel.querySelector('.deep-extras'))return;
  const steps=panel.querySelector('.deep-steps'),actions=panel.querySelector('.deep-actions');
  const price=panel.querySelector('h2'),note=panel.querySelector('.deep-price-note');
  if(!steps||!actions||!price||!note)return;
  const instructions={
   es:['Pago único, sin cargos extra','Compra en BOOTH.','Busca el código de 6 cifras en el PDF.','Introdúcelo en «Desbloquear».','Ya está desbloqueado en este dispositivo.'],
   ko:['한 번 구매하면 추가 요금 없음','BOOTH에서 구매하세요.','PDF에서 6자리 코드를 확인하세요.','잠금 해제 버튼을 눌러 입력하세요.','이 기기에서는 이미 잠금이 해제되었어요.'],
   'zh-TW':['一次買斷，無額外費用','在 BOOTH 購買。','查看 PDF 中的 6 位數代碼。','點選「解鎖」並輸入代碼。','此裝置已解鎖。'],
   'zh-CN':['一次买断，无额外费用','在 BOOTH 购买。','查看 PDF 中的 6 位数字代码。','点击“解锁”并输入代码。','此设备已解锁。']
  }[lang];
  if(instructions){
   note.textContent=instructions[0];
   steps.children[0].textContent=instructions[1];
   steps.children[1].textContent=instructions[2];
   steps.children[2].textContent=instructions[panel.dataset.paid==='true'?4:3];
  }
  const scroll=document.createElement('div');
  scroll.className='deep-extras';
  scroll.innerHTML=`<h3>${copy[0]}</h3>
   <div class="deep-gallery">
    <figure><div class="deep-shot"><img src="./qipao.webp" alt=""></div><figcaption>${copy[1]}</figcaption></figure>
    <figure><div class="deep-shot deep-mystery"><img src="./actor-sailor.webp" alt=""></div><figcaption>${copy[2]}</figcaption></figure>
   </div>
   <div class="deep-badge-hint">${copy[3]}</div><div class="deep-unlock-hint">${copy[4]}</div>`;
  const bonus=document.createElement('div');
  bonus.className='deep-bonus';
  bonus.innerHTML=`<strong>${copy[5]}</strong>${copy[6]}`;
  if(steps.children.length===4)steps.lastElementChild.remove();
  panel.querySelector('.deep-secret-note')?.remove();
  scroll.append(price,note,bonus,steps);
  panel.insertBefore(scroll,actions);
  panel.classList.add('has-outfits');
 });
})();
