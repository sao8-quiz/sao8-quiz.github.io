(()=>{
'use strict';
const api='https://reaiafryaxuhdvuoqezn.supabase.co/functions/v1/muse-shared-play',headers={apikey:'sb_publishable_hE5GmxTrSVFB_UCbMrHqiA_1XhJBp-t',Accept:'application/json'};
const guide={
 "ja": [
  "お知らせ",
  "閉じる",
  "Chrome または Edge のメニューから、このサイトをアプリとしてインストールするか、ショートカットを作成します。",
  "Safari の共有メニューから「ホーム画面に追加」→「追加」を選びます。",
  "Chrome の ⋮ から「ホーム画面に追加」を選び、画面の案内に従います。"
 ],
 "en": [
  "News",
  "Close",
  "In the Chrome or Edge menu, install this site as an app or create a shortcut.",
  "In Safari, tap Share → Add to Home Screen → Add.",
  "In Chrome, tap ⋮ → Add to Home screen and follow the prompts."
 ],
 "zh-TW": [
  "公告",
  "關閉",
  "從 Chrome 或 Edge 選單將這個網站安裝為應用程式，或建立捷徑。",
  "在 Safari 點選「分享」→「加入主畫面」→「加入」。",
  "在 Chrome 點選 ⋮ →「加到主畫面」，再依照提示操作。"
 ],
 "zh-CN": [
  "公告",
  "关闭",
  "打开 Chrome 或 Edge 菜单，将此网站安装为应用，或创建快捷方式。",
  "在 Safari 中轻点“分享”→“添加到主屏幕”→“添加”。",
  "在 Chrome 中点按 ⋮ →“添加到主屏幕”，然后按提示操作。"
 ],
 "ko": [
  "공지사항",
  "닫기",
  "Chrome 또는 Edge 메뉴에서 이 사이트를 앱으로 설치하거나 바로가기를 만드세요.",
  "Safari에서 공유 → 홈 화면에 추가 → 추가를 누르세요.",
  "Chrome에서 ⋮ → 홈 화면에 추가를 누르고 안내를 따르세요."
 ],
 "es": [
  "Avisos",
  "Cerrar",
  "En el menú de Chrome o Edge, instala este sitio como aplicación o crea un acceso directo.",
  "En Safari, pulsa Compartir → Añadir a pantalla de inicio → Añadir.",
  "En Chrome, pulsa ⋮ → Añadir a pantalla de inicio y sigue las instrucciones."
 ],
 "pt-BR": [
  "Avisos",
  "Fechar",
  "No menu do Chrome ou Edge, instale este site como aplicativo ou crie um atalho.",
  "No Safari, toque em Compartilhar → Adicionar à Tela de Início → Adicionar.",
  "No Chrome, toque em ⋮ → Adicionar à tela inicial e siga as instruções."
 ],
 "fr": [
  "Annonces",
  "Fermer",
  "Dans le menu de Chrome ou Edge, installez ce site comme application ou créez un raccourci.",
  "Dans Safari, touchez Partager → Sur l’écran d’accueil → Ajouter.",
  "Dans Chrome, touchez ⋮ → Ajouter à l’écran d’accueil et suivez les instructions."
 ],
 "de": [
  "Neuigkeiten",
  "Schließen",
  "Installiere diese Website über das Menü von Chrome oder Edge als App oder erstelle eine Verknüpfung.",
  "Tippe in Safari auf Teilen → Zum Home-Bildschirm → Hinzufügen.",
  "Tippe in Chrome auf ⋮ → Zum Startbildschirm hinzufügen und folge den Anweisungen."
 ],
 "it": [
  "Avvisi",
  "Chiudi",
  "Dal menu di Chrome o Edge, installa questo sito come app o crea una scorciatoia.",
  "In Safari, tocca Condividi → Aggiungi alla schermata Home → Aggiungi.",
  "In Chrome, tocca ⋮ → Aggiungi a schermata Home e segui le istruzioni."
 ],
 "id": [
  "Pengumuman",
  "Tutup",
  "Di menu Chrome atau Edge, instal situs ini sebagai aplikasi atau buat pintasan.",
  "Di Safari, ketuk Bagikan → Tambah ke Layar Utama → Tambah.",
  "Di Chrome, ketuk ⋮ → Tambahkan ke layar utama, lalu ikuti petunjuknya."
 ],
 "vi": [
  "Thông báo",
  "Đóng",
  "Trong trình đơn Chrome hoặc Edge, hãy cài đặt trang web này dưới dạng ứng dụng hoặc tạo lối tắt.",
  "Trong Safari, chạm vào Chia sẻ → Thêm vào MH chính → Thêm.",
  "Trong Chrome, chạm vào ⋮ → Thêm vào màn hình chính rồi làm theo hướng dẫn."
 ]
};
const languages=Object.keys(guide);
const game=location.pathname.split('/')[1].replace(/-en$/,'');
const locale=()=>languages.find(l=>l.toLowerCase()===(new URLSearchParams(location.search).get('lang')||window.SAO8_LANG||document.documentElement.lang).toLowerCase())||'en';
function el(tag,text,cls){
 const node=document.createElement(tag);
 if(text!=null)node.textContent=text;
 if(cls)node.className=cls;
 return node;
}
function button(text,action,cls){
 const b=el('button',text,cls); b.type='button';b.onclick=action;return b;
}
const displayMs=12000,fadeMs=450;
const styles=`
:host{all:initial;font:15px/1.5 system-ui,sans-serif;color:white}
:host([hidden]),[hidden]{display:none!important}
*{box-sizing:border-box;overflow-wrap:anywhere}
button,select,input,textarea{font:inherit;padding:9px;border:1px solid #a3bcd2;border-radius:10px;background:white;color:#122e50}
button{font-weight:700;cursor:pointer;min-height:40px}
button:disabled{opacity:.5;cursor:default}
button:hover{filter:brightness(.94)}
:focus-visible{outline:3px solid #48dcff;outline-offset:1px}
.card{display:flex;align-items:center;border:1px solid #f1c16e;background:linear-gradient(115deg,#173e65,#081938);border-radius:14px;box-shadow:0 3px 10px #00133355;overflow:hidden;max-width:510px;margin:auto}
.card button{background:transparent;border:none;color:white;font-size:14px;line-height:1.3}
.card button:first-child{text-align:left;flex:1;padding:8px 0 8px 12px}
.card button:focus-visible{outline-offset:-3px}
.card strong,header{color:#ffdc91}
.card span{display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;margin-top:2px}
:host(.study){position:absolute;top:35.5%;left:10%;width:80%;transform:translateY(-50%);z-index:4}
:host(.study) .card{max-width:none;border-radius:clamp(12px,2.3cqw,18px)}
:host(.study) .card button{font-size:clamp(14px,2.1cqw,17px)}
:host(.study) .card .x{min-width:40px;font-size:20px}
:host(.hero) .card{height:100%;max-width:none;border:1.5px solid #ffdb8b;border-radius:3.5cqw;background:linear-gradient(150deg,#154965f5,#081e42fa 85%);position:relative;box-shadow:0 1cqw 3cqw #0007}
:host(.hero) .card button:first-child{min-width:0;height:100%;padding:0 2.8cqw 1cqw;display:flex;flex-direction:column;align-items:center;justify-content:space-evenly;text-align:center;font-size:3.85cqw;line-height:1.2}
:host(.hero) .card strong{display:flex;align-items:center;justify-content:center;background:#091f3ff5;border-bottom:1px solid #f8ce7755;width:calc(100% + 5.6cqw);height:9cqw;flex:none;margin-top:-1px;font-size:3.75cqw;letter-spacing:.05em}
:host(.hero) .card span{display:-webkit-box;text-wrap:balance;margin:auto 0;-webkit-line-clamp:3}
:host(.hero) .card small{color:#d0e8ff;font-weight:500;font-size:3.15cqw;line-height:1.32;display:-webkit-box;-webkit-line-clamp:3;-webkit-box-orient:vertical;overflow:hidden;margin-bottom:2cqw;text-wrap:pretty}
:host(.hero) .card .icons{display:flex;width:100%;margin:0 0 1.4cqw;gap:1.5%;justify-content:space-between}
:host(.hero) .card img{width:9.65%;box-shadow:0 0 0 1px #fff4}
:host(.hero) .x{position:absolute;top:0;right:0;width:11cqw;height:9cqw;min-height:0;color:#ffde93;font-size:5cqw!important}
:host(.hero) .card::after{content:"";position:absolute;bottom:0;left:0;width:100%;height:2px;background:#ffdc91;transform-origin:left;animation:countdown ${displayMs}ms linear forwards;pointer-events:none}
@keyframes countdown{to{transform:scaleX(0)}}
@media(prefers-reduced-motion:reduce){:host(.hero) .card::after{display:none}}
:host(.leaving){opacity:0;transition:opacity ${fadeMs}ms ease-out;pointer-events:none}
@media(prefers-reduced-motion:reduce){:host(.leaving){transition:none}}
.x{width:40px;background:none;border:none;color:inherit;font-size:22px!important;padding:2px}
dialog{padding:0;width:min(94vw,500px);max-height:90dvh;border:1px solid #f9d184;border-radius:18px;color:#fff;background:#10294c;box-shadow:0 12px 60px #0006}
dialog::backdrop{background:#021126b8}
header{padding:6px 10px 6px 18px;display:flex;align-items:center;justify-content:space-between;background:#081e3b;font-size:18px;font-weight:bold}
section{padding:16px 19px}
h2{font-size:21px;line-height:1.35;margin:0}
p{white-space:pre-wrap}
.icons{display:flex;justify-content:center;gap:1%;margin:19px 0}
img{width:10%;aspect-ratio:1;border-radius:23%;object-fit:cover}
aside{background:#e3f3ff;color:#092e55;border-radius:12px;padding:13px}
aside strong{display:block;margin-bottom:4px}
.gold{background:linear-gradient(#fff0b7,#ffca65);border-color:#ecbc5f}
section>.gold{width:100%;margin-top:16px}
label{display:block;margin:10px 0}
input,textarea,select{width:100%;font-size:16px;display:block;margin-top:3px}
textarea{resize:vertical}
footer{display:flex;flex-wrap:wrap;gap:6px}
footer button{flex:auto}
output{display:block;color:#ffde99;margin:10px 0}
fieldset{padding:0;margin:0;border:0;min-width:0}
`;
function shadow(host){
 const tree=host.attachShadow({mode:'open'});tree.append(el('style',styles));return tree;
}
const host=el('div'),banner=el('div');
host.style.display='contents';document.body.append(host);
const tree=shadow(host),surface=shadow(banner);
function modal(label,close,lang){
 const d=el('dialog'),h=el('header'),content=el('section');
 d.lang=lang;d.setAttribute('aria-label',label);
 const x=button('×',()=>d.close(),'x');x.ariaLabel=close;
 h.append(el('span','📢 '+label),x);d.append(h,content);tree.append(d);
 d.addEventListener('close',()=>d.remove(),{once:true});
 return [d,content];
}
function iconRow(){
  const row=el('span',null,'icons');
  for(const dir of ['usa-muse','japan-sana','europe-rock','asia-deep','south-america-papu','usa','japan','europe-hybrid','asia-hybrid']){
   const img=el('img');img.alt='';img.src=dir==='usa'?'../common/usa-192.png':'../'+dir+'/icon-192.png';row.append(img);
  }
  return row;
}
function detail(item,l){
 const [label,close,...steps]=guide[l], [title,body]=item.copy[l];
 const [d,c]=modal(label,close,l);
 c.append(el('h2',title),el('p',body));
 if(item.kind==='install'){
  const row=iconRow();
  const ua=navigator.userAgent;
  const i=/Android/i.test(ua)?2:/iPhone|iPad|iPod/i.test(ua)||(/Macintosh/.test(ua)&&navigator.maxTouchPoints>1)?1:0;
  const box=el('aside');box.append(el('strong',['PC · Chrome / Edge','iPhone / iPad · Safari','Android · Chrome'][i]),steps[i]);
  c.append(row,box);
 }
 c.append(button(close,()=>d.close(),'gold'));d.showModal();return d;
}
let noticeId,live,edition,seen,manager,preview,until=0,expires=0,fadeTimer,hideTimer,generation=0;
function track(name){
 try{
  const tag='G-2HFKTQ0J86';
  if(!window['ga-disable-'+tag]&&localStorage.sao8_own_visit!=='1')window.gtag?.('event','notice_'+name,{send_to:tag,game_id:game,game_language:locale(),notice_id:noticeId,notice_edition:edition,notice_kind:live.kind});
 }catch{}
}
const key=()=>storageKey(noticeId,edition);
function quiet(){
 expires=0;until=Date.now()+7*86400000;banner.hidden=true;
 try{localStorage.setItem(key(),String(until))}catch{}
}
const open=button('',()=>{track('click');detail(live,locale());quiet()});
open.setAttribute('aria-haspopup','dialog');
const dismiss=button('×',()=>{track('dismiss');quiet()},'x');
const card=el('div',null,'card');card.append(open,dismiss);surface.append(card);
const titles={'usa-muse':'#museTitle','japan-sana':'#sanaTitle','europe-rock':'#rockTitle','asia-deep':'#deepTitle','south-america-papu':'#deepTitle'};
// The announcement never takes focus or interrupts a title-screen action.
document.addEventListener('click',event=>{
 if(!banner.isConnected||banner.hidden||event.composedPath().includes(banner))return;
 if(event.target.closest?.('button,a,[role=button]')){expires=0;banner.hidden=true}
},true);
const learning=['usa','asia-hybrid','japan','europe-hybrid'].includes(game);
const kinds={
 study:'学習版・学習のヒント',study_mastery:'学習版・習熟度マップ',study_records:'学習版・みんなの記録',promo_study:'学習版・購入版紹介',
 message:'通常のお知らせ',install:'ホーム画面への追加手順付き',album:'旅のアルバム',
 video:'旅動画',gifts:'お土産コレクション',wardrobe:'着せ替え',
 records:'みんなの記録',mastery:'習熟度マップ',
 promo_video:'購入版紹介・旅動画',promo_gifts:'購入版紹介・お土産',promo_friends:'購入版紹介・エージェント友達',
 promo_wardrobe:'購入版紹介・衣装',promo_album:'購入版紹介・アルバム',promo_mastery:'購入版紹介・練習',promo_support:'購入版紹介・開発応援'
};
const character=!!titles[game];
const available=new Set(['message','install']);
if(learning)for(const k of ['study','study_mastery','study_records','promo_study'])available.add(k);
else available.add('album');
if(character||learning)for(const k of ['records','mastery'])available.add(k);
if(character)for(const k of ['video','gifts','wardrobe','promo_video','promo_gifts','promo_friends','promo_wardrobe','promo_album','promo_mastery','promo_support'])available.add(k);
const prefix='quiz-news:'+game+':';
const lastKey=prefix+'last';
const usedKey=k=>'quiz-feature:'+(k==='album'?'shared':game)+':'+k;
function read(k){try{return localStorage.getItem(k)}catch{return null}}
function save(k,value){try{localStorage.setItem(k,String(value))}catch{}}
function used(k){if(available.has(k))save(usedKey(k),1)}
const standalone=()=>navigator.standalone||matchMedia('(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui), (display-mode: window-controls-overlay)').matches;
if(standalone())used('install');
window.addEventListener('appinstalled',()=>{used('install');if(live?.kind==='install'){expires=0;banner.hidden=true}});
const featureSelectors={
 wardrobe:'#closet[open],#sanaCloset[open],#rockWardrobeDialog[open],#deepCloset[open]',
 records:'#muSharedDialog[open]',
 mastery:'[data-record-panel="map"][aria-pressed="true"],#masteryOverlay:not([hidden]).active,#learningRecordDialog[open] [data-view="map"][aria-pressed="true"]',
 gifts:'#muGifts[open],#muGiftOpen[aria-expanded="true"]'
};
function checkFeatures(){
 for(const [k,selector] of Object.entries(featureSelectors)){
  if(available.has(k)&&document.querySelector(selector))used(k);
 }
}
document.addEventListener('toggle',checkFeatures,true);
document.addEventListener('click',e=>{
 if(e.target.closest?.('#masteryBtn,[data-record-panel="map"],.lr-tabs [data-view="map"],#muGiftOpen')){
  used(e.target.closest('#muGiftOpen')?'gifts':'mastery');
 }
 if(e.target.closest?.('button,summary,[role=button]'))setTimeout(checkFeatures,0);
},true);
function hasUsed(k){
 if(read(usedKey(k)))return true;
 return k==='install'&&!!read('sao8.pwa.v1.'+game+'.launch');
}
function storageKey(id,version){
 // The original singleton used the edition alone.
 return prefix+(id===1?'':id+':')+version;
}
// Each series shares one interval across titles. Recheck storage for unlocks in another tab.
function studyTrial(){
 const purchase=window.hybridPurchase;
 if(purchase?.full!==false||!purchase.keys?.length)return false;
 try{return purchase.keys.every(([key,value])=>localStorage.getItem(key)!==value)}
 catch{return false}
}
const seriesKey='quiz-news:'+(learning?'study':'character');
const intervalKey=seriesKey+':ordinary-left';
const lastPromoKey=seriesKey+':last-promo';
const isPromo=k=>k.startsWith('promo_');
function remaining(){
 const value=read(intervalKey);
 return /^[0-3]$/.test(value)?Number(value):Math.floor(Math.random()*4);
}
let ordinaryLeft;
function recordImpression(){
 save(lastKey,noticeId);
 if(character||(learning&&studyTrial())){
  if(isPromo(live.kind))save(lastPromoKey,noticeId);
  save(intervalKey,isPromo(live.kind)?3:Math.max(0,ordinaryLeft-1));
 }
}
function pick(items){
 const trial=learning&&studyTrial();
 const studyMap=learning&&items.some(r=>r.live?.kind==='study_mastery');
 const candidates=items.filter(({id,live:item,edition:v})=>item&&available.has(item.kind)&&
   !(studyMap&&item.kind==='mastery')&&
   (item.kind!=='promo_study'||trial)&&
   !(item.kind==='install'&&(standalone()||hasUsed('install')))&&
   !(Number(read(storageKey(id,v)))>Date.now()));
 const promos=candidates.filter(r=>isPromo(r.live.kind));
 const ordinary=candidates.filter(r=>!isPromo(r.live.kind));
 ordinaryLeft=remaining();
 const promote=ordinaryLeft===0&&promos.length>0;
 const group=promote?promos:ordinary;
 // Never fill an empty ordinary slot with a purchase suggestion.
 if(!group.length)return;
 const last=Number(read(promote?lastPromoKey:lastKey));
 const fresh=group.filter(r=>!hasUsed(r.live.kind.replace(/^(promo|study)_/,'')));
 // Keep every topic in rotation, giving unused features twice the weight.
 const pool=promote||learning?group.concat(fresh):(fresh.length?fresh:group);
 const options=pool.some(r=>r.id!==last)?pool.filter(r=>r.id!==last):pool;
 return options[Math.floor(Math.random()*options.length)];
}
const studyDelayMs=10000;
function tick(){
 const now=Date.now();if(!live||(seen===edition&&now>=expires)){banner.hidden=true;return}const l=locale();
 const title=document.querySelector(titles[game]||'#plainTitle,#usaHome');
 const art=title?.querySelector('.muse-splash,.sana-splash,.rock-splash,.deep-art');
 const hide=()=>{banner.hidden=true};
 if(!live||document.hidden||now<until||tree.querySelector('dialog[open]')||document.querySelector('dialog[open]'))return hide();
 if(live.kind==='install'&&(navigator.standalone||matchMedia('(display-mode: standalone), (display-mode: fullscreen), (display-mode: minimal-ui)').matches))return hide();
 if(title||titles[game]||learning){
  if(!title?.getClientRects().length||title.matches('.pt-hide,[hidden]')||
    (seen!==edition&&title.querySelector('.qs-title-latest:not([hidden]),#tbFriend.in,#deepFriend.in,.tb-gift-tip,.deep-gift-tip')))return hide();
 }
 if(learning){
  if(live.kind==='promo_study'&&!studyTrial())return hide();
  const stage=title.querySelector('.pt-stage,main');
  if(performance.now()<studyDelayMs||!stage||stage.querySelector(':scope > .pt-panel:not([hidden]),.pt-about[open]'))return hide();
  if(banner.parentNode!==stage){
   banner.classList.add('study');
   stage.append(banner);
  }
 }else if(art){
  const menu=art.querySelector('.deep-menu,.muse-splash-menu,.rock-splash-menu,.sana-splash-menu');
  if(!menu||!art.clientHeight)return hide();
  const frame=art.getBoundingClientRect();
  // Several titles split the start buttons and the last row across separate menus.
  const bottom=Math.max(menu.getBoundingClientRect().bottom,art.querySelector('#muGiftOpen')?.getBoundingClientRect().bottom||0);
  const top=Math.max(75.5,(bottom-frame.top)/frame.height*100);
  if(banner.parentNode!==art){
   banner.classList.add('hero');
   banner.style.cssText='position:absolute;z-index:12;inset:auto 3.5% 2%';
   art.append(banner);
  }
  banner.style.top='calc('+top+'% + 2cqw)';
 }else if(!banner.isConnected){
  const anchor=document.querySelector('.mode-toggle');
  if(!title&&anchor){banner.style.cssText='display:block;margin:4px auto;width:96%';anchor.before(banner)}
  else {banner.style.cssText='position:fixed;top:33vh;left:3%;width:94%;z-index:99999';document.body.append(banner)}
 }
 if(banner.lang!==l||banner.dataset.edition!==String(edition)||banner.dataset.notice!==String(noticeId)){
  banner.dataset.notice=noticeId;
  banner.lang=l;banner.dataset.edition=edition;
  open.replaceChildren(el('strong','📢 '+guide[l][0]),el('span',live.copy[l][0]));
  if(art)open.append(live.kind==='install'?iconRow():el('small',live.copy[l][1]));
  dismiss.ariaLabel=guide[l][1];
 }
 banner.hidden=false;
 if(seen!==edition&&banner.getClientRects().length){
  seen=edition;recordImpression();track('view');
  clearTimeout(fadeTimer);clearTimeout(hideTimer);
  banner.classList.remove('leaving');
  expires=Date.now()+displayMs;
  fadeTimer=setTimeout(()=>banner.classList.add('leaving'),displayMs-fadeMs);
  hideTimer=setTimeout(()=>{banner.hidden=true},displayMs);
 }
}
function apply(row){
 generation++;
 const items=row.items||[{...row,id:1}];
 // Background refresh may withdraw an announcement but never start a second one.
 if(seen!==undefined){
  if(!items.some(r=>r.id===noticeId&&r.edition===edition&&r.live)){live=null;banner.hidden=true}
  return;
 }
 const selected=pick(items);
 live=selected?.live;
 if(!live){banner.hidden=true;return}
 noticeId=selected.id;edition=selected.edition;
 until=Number(read(key()))||0;
 tick();
}
async function refresh(){
 const token=++generation;
 try{
  const r=await fetch(api+'?notice=2',{headers,credentials:'omit',cache:'no-store'});
  if(!r.ok)return;
  const row=await r.json();if(token===generation)apply(row);
 }catch{}
}
async function manage(request){
 if(manager?.open)return;
 const [d,c]=modal('お知らせ管理','閉じる','ja');
 manager=d;d.showModal();tick();
 const status=el('div','読み込み中…'),form=el('fieldset'),message=el('output');
 c.append(status,form,message);message.setAttribute('aria-live','polite');
 let id=0,revision=0,draft,active,dirty=false,rows=[];
 const picker=field('登録済みのお知らせ','select');
 const add=button('＋ 新規作成',()=>{
  if(!discard())return;
  selectRow(null);dirty=true;
  message.textContent='保存または配信すると、新しいお知らせが追加されます。';
 });
 form.append(add);
 function selectRow(row){
  id=row?.id||0;revision=row?.revision||0;active=row?.live||null;dirty=false;
  draft=row?structuredClone(row.draft):{kind:'message',copy:Object.fromEntries(languages.map(l=>[l,['','']]))};
  language.value='ja';message.textContent='';
  picker.replaceChildren();
  if(!id)picker.add(new Option('新規のお知らせ','0'));
  for(const r of rows){
   const label=r.draft.copy.ja[0]||r.live?.copy.ja[0]||'無題';
   const state=r.live?'配信中':r.edition?'停止中':'下書き';
   picker.add(new Option('［'+state+'］'+label,r.id));
  }
  picker.value=String(id);load();
 }
 picker.onchange=()=>{
  if(!discard()){picker.value=String(id);return}
  selectRow(rows.find(r=>r.id===Number(picker.value)));
 };
 const names=['日本語','English','繁體中文','简体中文','한국어','Español','Português (Brasil)','Français','Deutsch','Italiano','Bahasa Indonesia','Tiếng Việt'];
 function field(label,tag){
  const wrap=el('label',label),control=el(tag);wrap.append(control);form.append(wrap);return control;
 }
 const kind=field('案内の種類','select');
 for(const [value,label] of Object.entries(kinds))kind.add(new Option(label,value));
 const tip=el('div');form.append(tip);
 const language=field('配信言語','select');
 languages.forEach((l,i)=>language.add(new Option(names[i],l)));
 const title=field('見出し（100文字まで）','input'),body=field('本文（600文字まで）','textarea');
 title.maxLength=100;body.maxLength=600;body.rows=5;
 const footer=el('footer'),count=el('p');
 form.append(count,footer);
 const publish=button('このお知らせを配信',()=>submit('publish'),'gold');
 const stop=button('配信停止',()=>submit('stop'));
 function update(){
  let n=0;
  languages.forEach((l,i)=>{
   const complete=draft.copy[l].every(t=>t.trim());
   if(complete)n++;
   language.options[i].text=(complete?'✓ ':'○ ')+names[i];
  });
  count.textContent=n+' / 12 言語 入力済み'+(n<12?'（全言語を入力すると配信できます）':'');
  publish.disabled=n<12;stop.disabled=!active;
  status.textContent='配信中 '+rows.filter(r=>r.live).length+'件 ／ 登録 '+rows.length+'件';
  tip.textContent=({message:'全ゲーム向け',install:'全ゲーム向け（追加・起動を検知済みの場合は非表示）',album:'全ゲーム向け',records:'みんなの記録があるゲーム向け',mastery:'習熟度マップがあるゲーム向け'}[kind.value]||'キャラクター版5作品向け')+'。'+(kind.value==='message'?'':'未使用の方に優先して表示します。');
  if(isPromo(kind.value))tip.textContent='キャラクター版5作品向け。購入版紹介は全種類を合わせて約4回に1回表示します。';
  if(kind.value.startsWith('study'))tip.textContent='学習版4作品向け。';
  if(kind.value==='promo_study')tip.textContent='学習版4作品の体験版向け。購入版紹介は合計で約4回に1回。アンロック済みの作品では非表示。';
  tip.style.cssText='font-size:13px;color:#bfdef6';
 }
 function load(){
  kind.value=draft.kind;
  const l=language.value;title.lang=body.lang=l;
  [title.value,body.value]=draft.copy[l];update();
 }
 language.onchange=load;
 title.oninput=body.oninput=kind.onchange=()=>{
  draft.kind=kind.value;draft.copy[language.value]=[title.value,body.value];dirty=true;message.textContent='未保存の変更があります';update();
 };
 function discard(){return !dirty||confirm('未保存の変更を破棄しますか？')}
 d.oncancel=e=>{if(!discard())e.preventDefault()};
 d.querySelector('.x').onclick=()=>{if(discard())d.close()};
 footer.append(button('プレビュー',()=>{preview=detail(draft,language.value)}),
  button('下書き保存',()=>submit('draft')),publish,stop,
  button('再読み込み',()=>{if(discard())submit('read')}));
 async function submit(action){
  if(action==='publish'&&!confirm('このお知らせを対象ゲームに12言語で配信しますか？ 他のお知らせの配信は続きます。'))return;
  if(action==='stop'&&!confirm('このお知らせだけ配信を停止しますか？'))return;
  form.disabled=true;message.textContent='通信中…';
  try{
   const row=await request({action,multi:true,id,revision,...(['publish','draft'].includes(action)?{draft}:{})});
   if(!d.open)return;
   if(action==='read'){
    if(!Array.isArray(row.items))throw Error('update required');
    rows=row.items;selectRow(rows.find(r=>r.id===id)||rows[0]);
   }else{
    if(!row.id)throw Error('missing id');
    const previous=rows.findIndex(r=>r.id===row.id);
    if(previous<0)rows.push(row);else rows[previous]=row;
    const pending=action==='stop'&&dirty?draft:null,l=language.value;
    selectRow(row);language.value=l;
    if(pending){draft=pending;dirty=true}
    load();
   }
   apply({items:rows});form.hidden=false;
   message.textContent={read:'',draft:'下書きを保存しました。',publish:'配信を開始しました。',stop:'配信を停止しました。'+(dirty?' 編集内容は未保存です。':'')}[action];
  }catch(e){
   if(action==='read'&&!draft)status.textContent='読み込めませんでした。閉じてもう一度お試しください。';
   message.textContent=e.status===409?'別の画面で更新されました。原稿を控えてから再読み込みしてください。':
   [401,403].includes(e.status)?'作者として再ログインしてください。':'通信に失敗しました。配信状況を再確認してください。';
  }finally{form.disabled=false}
 }
 form.hidden=true;await submit('read');
}
window.quizNews={manage,used,friendDelay:()=>Math.max(0,expires+3000-Date.now()),closeManager(){preview?.close();manager?.close()}};
refresh();setInterval(tick,700);
if(learning)setTimeout(tick,Math.max(0,studyDelayMs-performance.now()));
setInterval(()=>{if(!document.hidden)refresh()},300000);
})();
