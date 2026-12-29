'use strict';
const installCopy=[
 ['アプリをインストール','インストール済みです','ゲームのURLをコピー','コピーしました','右上の︙ → キャスト、保存、共有 → ページをアプリとしてインストール。','右上の … → アプリ → このサイトをアプリとしてインストール。','デスクトップにアイコンがないとき','アドレス欄に下のアドレスを入力し、パプちゃんのメニューからデスクトップのショートカットを作成します。','共有 → ホーム画面に追加 → 追加。「Webアプリとして開く」があればオンにします。','︙ → ホーム画面に追加 → インストールまたはショートカットを作成。','削除方法','PCはアプリのメニューからアンインストール。スマホはアイコンを長押しして削除。保存した記録が消える場合があります。','お使いのブラウザの手順を確認してください。'],
 ['Install app','App installed','Copy game URL','Copied','Open ⋮ → Cast, save, and share → Install page as app.','Open … → Apps → Install this site as an app.','Missing desktop icon?','Enter the address below and use Papu’s menu to create a desktop shortcut.','Share → Add to Home Screen → Add. Enable Open as Web App if shown.','⋮ → Add to Home screen → Install or Create shortcut.','Remove app','Uninstall from the app menu on desktop or hold the icon on mobile to remove. Progress may be lost.','Follow the steps below for your browser.'],
 ['安裝應用程式','已安裝','複製遊戲網址','已複製','⋮ → 投放、儲存及分享 → 將網頁安裝為應用程式。','… → 應用程式 → 將此網站安裝為應用程式。','桌面沒有圖示？','輸入下方網址，從帕普的選單建立桌面捷徑。','分享 → 加入主畫面 → 新增。若有「以網頁 App 打開」請開啟。','⋮ → 加入主畫面 → 安裝或建立捷徑。','移除','電腦從應用程式選單解除安裝，手機長按圖示移除。紀錄可能會消失。','請依瀏覽器的步驟操作。'],
 ['安装应用','已安装','复制游戏网址','已复制','⋮ → 投放、保存和分享 → 将网页安装为应用。','… → 应用 → 将此站点安装为应用。','桌面没有图标？','输入下方地址，从帕普的菜单创建桌面快捷方式。','分享 → 添加到主屏幕 → 添加。如有“作为网页 App 打开”，请开启。','⋮ → 添加到主屏幕 → 安装或创建快捷方式。','卸载','电脑从应用菜单卸载，手机长按图标移除。记录可能会丢失。','请按浏览器的步骤操作。'],
 ['앱 설치','설치됨','게임 주소 복사','복사됨','⋮ → 전송, 저장, 공유 → 페이지를 앱으로 설치.','… → 앱 → 이 사이트를 앱으로 설치.','바탕 화면에 아이콘이 없나요?','아래 주소를 입력하고 파푸 메뉴에서 바탕 화면 바로가기를 만드세요.','공유 → 홈 화면에 추가 → 추가. 웹 앱으로 열기가 있으면 켜세요.','⋮ → 홈 화면에 추가 → 설치 또는 바로가기 만들기.','삭제 방법','PC는 앱 메뉴에서 제거하고 휴대폰은 아이콘을 길게 눌러 삭제하세요. 기록이 사라질 수 있습니다.','아래 브라우저별 안내를 확인하세요.'],
 ['Instalar la aplicación','Aplicación instalada','Copiar URL del juego','Copiada','⋮ → Enviar, guardar y compartir → Instalar página como aplicación.','… → Aplicaciones → Instalar este sitio como una aplicación.','¿Falta el icono en el escritorio?','Escribe la dirección indicada y crea un acceso directo desde el menú de Papu.','Compartir → Añadir a pantalla de inicio → Añadir. Activa Abrir como app web si aparece.','⋮ → Añadir a pantalla de inicio → Instalar o Crear acceso directo.','Desinstalar','Usa el menú de la aplicación en el PC o mantén pulsado el icono en el móvil. Podrías perder tu progreso.','Sigue las instrucciones de tu navegador.']
];
const papuDesktop=!(navigator.userAgentData?.mobile||/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)||(/Macintosh/.test(navigator.userAgent)&&navigator.maxTouchPoints>1));
const pcLabels=['PCにインストール','Install on PC','安裝到電腦','安装到电脑','PC에 설치','Instalar en PC'];
const moreLabels=['インストール方法','Instructions','安裝方式','安装方式','설치 방법','Cómo instalar'];
const pageLabels=['専用インストールページを開く','Open install page','開啟安裝頁面','打开安装页面','설치 페이지 열기','Abrir página de instalación'];
const readyLabels=['準備ができました。上のボタンを押してください。','Ready. Press the button above.','準備好了，請按上方按鈕。','准备好了，请按上方按钮。','준비되었습니다. 위 버튼을 누르세요.','Listo. Pulsa el botón de arriba.'];
const waitLabels=['確認画面が開かないときは、専用ページか下の手順をお試しください。','If no prompt opens, try the install page or instructions below.','若未顯示提示，請開啟安裝頁面或查看下方說明。','若未显示提示，请打开安装页面或查看下方说明。','창이 뜨지 않으면 설치 페이지나 아래 안내를 이용하세요.','Si no aparece el aviso, usa la página de instalación o las instrucciones.'];
const cancelledLabels=['インストールをキャンセルしました。','Installation cancelled.','已取消安裝。','已取消安装。','설치를 취소했습니다.','Instalación cancelada.'];
const dedicated=document.documentElement.hasAttribute('data-installer');
let papuPrompt=null,papuBusy=false,papuInstalled=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
const installLang=()=>dedicated?0:lang;
function syncPapuInstall(){
 const tile=document.querySelector('[data-do="install"]'),b=document.getElementById('papu-install');
 if(!tile&&!b)return;
 const l=installLang(),a=installCopy[l];
 if(tile&&(papuInstalled||papuDesktop))tile.textContent=papuInstalled?uninstallGuide(l).label:pcLabels[l];
 if(tile)tile.disabled=papuBusy;
 if(b){
  b.disabled=papuInstalled||papuBusy;
  b.textContent=papuInstalled?a[1]:papuDesktop?'💻 '+pcLabels[l]:a[0];
  const note=document.getElementById('install-note');
  if(note)note.textContent=papuInstalled?a[1]:papuPrompt?readyLabels[l]:dedicated||!papuDesktop?a[12]:waitLabels[l];
 }
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();papuPrompt=e;syncPapuInstall()});
window.addEventListener('appinstalled',()=>{papuInstalled=true;papuPrompt=null;syncPapuInstall()});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(console.warn);
async function startPapuInstall(){
 if(papuBusy)return;
 if(papuInstalled&&!dedicated){showPapuUninstall();return}
 if(papuInstalled||!papuPrompt){
  if(!dedicated&&!document.getElementById('papu-install')?.closest('dialog[open]'))showPapuInstall();
  else {syncPapuInstall();const details=document.getElementById('papu-help');if(details)details.open=true}
  return
 }
 const request=papuPrompt;
 papuPrompt=null;papuBusy=true;
 let cancelled=false,failed=false;
 try{
  const result=request.prompt();
  syncPapuInstall();
  await result;
  cancelled=(await request.userChoice).outcome==='dismissed';
 }catch{failed=true}
 finally{papuBusy=false;syncPapuInstall()}
 if(!papuInstalled&&(cancelled||failed)){
  if(!dedicated&&!document.getElementById('papu-install')?.closest('dialog[open]'))showPapuInstall();
  const note=document.getElementById('install-note');
  if(note&&cancelled)note.textContent=cancelledLabels[installLang()];
 }
}
function showPapuInstall(){
 const a=installCopy[lang],url='https://sao8-quiz.github.io/south-america-papu/';
 const pc='<section><h3>Windows · Chrome</h3><p>'+a[4]+'</p></section><section><h3>Windows · Edge</h3><p>'+a[5]+'</p></section><section><h3>'+a[6]+'</h3><p>'+a[7]+'</p><p style="user-select:text">Chrome → <code>chrome://apps</code><br>Edge → <code>edge://apps</code></p></section>';
 const mobile='<section><h3>iPhone / iPad · Safari</h3><p>'+a[8]+'</p></section><section><h3>Android · Chrome</h3><p>'+a[9]+'</p></section>';
 const link=papuDesktop&&!papuInstalled?'<a class="btn" href="./install.html?v=papu-id1" target="_blank" rel="noopener">'+pageLabels[lang]+'</a>':'';
 panel('install','<div style="display:flex;align-items:center;gap:3cqw"><img width="64" height="64" style="border-radius:18%" src="papu-192.png" alt=""><b>'+document.title+'</b></div><button class="btn warm" id="papu-install"></button><p role="status" id="install-note"></p>'+link+'<details id="papu-help" '+(!papuDesktop?'open':'')+'><summary>'+moreLabels[lang]+'</summary>'+(papuDesktop?pc+mobile:mobile+pc)+'</details><button id="copy-game" class="btn">'+a[2]+'</button><input readonly hidden aria-label="URL" value="'+url+'"><button class="btn" id="papu-remove">'+uninstallGuide(lang).label+'</button>');
 syncPapuInstall();
 popup.querySelector('#papu-install').onclick=startPapuInstall;
 popup.querySelector('#papu-remove').onclick=showPapuUninstall;
 popup.querySelector('#copy-game').onclick=async e=>{
  const b=e.currentTarget;
  try{await navigator.clipboard.writeText(url);b.textContent=a[3]}catch{const input=b.nextElementSibling;input.hidden=false;input.select()}
 }
}
if(dedicated){
 document.getElementById('papu-install').onclick=startPapuInstall;
 syncPapuInstall()
}

function uninstallGuide(l){
 const [label,warning,app,chrome,edge,phone,copy,copied]=[
 ['アンインストール','「パプちゃん」以外の名前が表示されたら、削除せずキャンセルしてください。プレイ記録を残すには「サイトのデータも削除」などの項目にチェックを入れないでください。同じサイトの他作品の記録にも影響する場合があります。','パプちゃんのアプリ右上の「︙」または「…」からアンインストールを選び、アプリ名を確認して削除します。','Chromeのアドレス欄に貼り付けて開き、パプちゃんを右クリックして削除します。','Edgeのアドレス欄に貼り付けて開き、パプちゃんの「詳細」からアンインストールします。','ホーム画面でパプちゃんを長押しし、削除またはアンインストールを選びます。','管理画面のアドレスをコピー','コピーしました'],
 ['Uninstall','Cancel if the name is not Papu. Leave site data deletion unchecked to protect saved games across this site.','Open the app menu (⋮ or …), select Uninstall and confirm the app name.','Paste in Chrome’s address bar. Right-click Papu and remove it.','Paste in Edge’s address bar. Open Papu’s Details and choose Uninstall.','Hold the Papu icon and choose Remove or Uninstall.','Copy apps address','Copied'],
 ['解除安裝','若不是帕普，請取消。請勿勾選清除網站資料，以保留此網站的遊戲進度。','在帕普的選單中選擇解除安裝並確認名稱。','貼到 Chrome 網址列，右鍵點選帕普並移除。','貼到 Edge 網址列，在帕普的詳細資料中解除安裝。','長按帕普圖示並移除或解除安裝。','複製管理網址','已複製'],
 ['卸载','如果不是帕普，请取消。请勿勾选清除网站数据，以保留本站游戏进度。','在帕普的菜单中选择卸载并确认名称。','粘贴到 Chrome 地址栏，右键点击帕普并移除。','粘贴到 Edge 地址栏，在帕普的详情中卸载。','长按帕普图标并移除或卸载。','复制管理地址','已复制'],
 ['앱 제거','파푸가 아니면 취소하세요. 게임 기록을 유지하려면 사이트 데이터 삭제를 선택하지 마세요.','앱 메뉴에서 제거를 선택하고 앱 이름을 확인하세요.','Chrome 주소창에 붙여넣고 파푸를 우클릭하여 삭제하세요.','Edge 주소창에 붙여넣고 파푸의 세부 정보에서 제거하세요.','파푸 아이콘을 길게 눌러 삭제 또는 제거하세요.','관리 주소 복사','복사됨'],
 ['Desinstalar','Si no es Papu, cancela. No borres los datos del sitio si quieres conservar las partidas.','En el menú de la aplicación, selecciona Desinstalar y verifica el nombre.','Pega la dirección en Chrome, haz clic derecho en Papu y quítala.','Pega la dirección en Edge y desinstala Papu desde Detalles.','Mantén pulsado el icono y elige Eliminar o Desinstalar.','Copiar dirección','Copiada']
 ][l];
 const browser=(name,msg)=>'<section><h3>'+name+'</h3><p>'+msg+'</p><div class="papu-address"><input aria-label="'+name+'" readonly value="'+name.toLowerCase()+'://apps"><button type="button" data-copy-apps>'+copy+'</button></div></section>';
 const pc='<section><h3>PC</h3><p>'+app+'</p></section>'+browser('Chrome',chrome)+browser('Edge',edge);
 const mobile='<section><h3>iPhone / Android</h3><p>'+phone+'</p></section>';
 return {label,copied,body:'<div class="papu-remove"><p class="save-warning">'+warning+'</p>'+(papuDesktop?pc+mobile:mobile+pc)+'</div>'};
}
function showPapuUninstall(){
 const guide=uninstallGuide(installLang());
 let root;
 if(dedicated){
  root=document.getElementById('remove-guide');
  root.querySelector('#remove-body').innerHTML=guide.body;
  root.showModal();
 }else{
  TXT.uninstall=installCopy.map((_,i)=>uninstallGuide(i).label);
  panel('uninstall',guide.body);
  root=popup;
 }
 for(const button of root.querySelectorAll('[data-copy-apps]')){
  button.onclick=async()=>{
   const field=button.previousElementSibling;
   try{await navigator.clipboard.writeText(field.value);button.textContent=guide.copied}
   catch{field.focus();field.select()}
  };
 }
}
if(dedicated){
 document.getElementById('papu-remove').onclick=showPapuUninstall;
 if(location.hash==='#uninstall')showPapuUninstall();
}
