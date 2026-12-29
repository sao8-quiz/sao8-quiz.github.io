'use strict';
const installCopy=[
 ['アプリをインストール','インストール済みです','ゲームのURLをコピー','コピーしました','右上の︙ → キャスト、保存、共有 → ページをアプリとしてインストール。','右上の … → アプリ → このサイトをアプリとしてインストール。','デスクトップにアイコンがないとき','アドレス欄に下のアドレスを入力し、パプちゃんのメニューからデスクトップのショートカットを作成します。','共有 → ホーム画面に追加 → 追加。「Webアプリとして開く」があればオンにします。','︙ → ホーム画面に追加 → インストールまたはショートカットを作成。','削除方法','PCはアプリのメニューからアンインストール。スマホはアイコンを長押しして削除。保存した記録が消える場合があります。','お使いのブラウザの手順を確認してください。'],
 ['Install app','App installed','Copy game URL','Copied','Open ⋮ → Cast, save, and share → Install page as app.','Open … → Apps → Install this site as an app.','Missing desktop icon?','Enter the address below and use Papu’s menu to create a desktop shortcut.','Share → Add to Home Screen → Add. Enable Open as Web App if shown.','⋮ → Add to Home screen → Install or Create shortcut.','Remove app','Uninstall from the app menu on desktop or hold the icon on mobile to remove. Progress may be lost.','Follow the steps below for your browser.'],
 ['安裝應用程式','已安裝','複製遊戲網址','已複製','⋮ → 投放、儲存及分享 → 將網頁安裝為應用程式。','… → 應用程式 → 將此網站安裝為應用程式。','桌面沒有圖示？','輸入下方網址，從帕普的選單建立桌面捷徑。','分享 → 加入主畫面 → 新增。若有「以網頁 App 打開」請開啟。','⋮ → 加入主畫面 → 安裝或建立捷徑。','移除','電腦從應用程式選單解除安裝，手機長按圖示移除。紀錄可能會消失。','請依瀏覽器的步驟操作。'],
 ['安装应用','已安装','复制游戏网址','已复制','⋮ → 投放、保存和分享 → 将网页安装为应用。','… → 应用 → 将此站点安装为应用。','桌面没有图标？','输入下方地址，从帕普的菜单创建桌面快捷方式。','分享 → 添加到主屏幕 → 添加。如有“作为网页 App 打开”，请开启。','⋮ → 添加到主屏幕 → 安装或创建快捷方式。','卸载','电脑从应用菜单卸载，手机长按图标移除。记录可能会丢失。','请按浏览器的步骤操作。'],
 ['앱 설치','설치됨','게임 주소 복사','복사됨','⋮ → 전송, 저장, 공유 → 페이지를 앱으로 설치.','… → 앱 → 이 사이트를 앱으로 설치.','바탕 화면에 아이콘이 없나요?','아래 주소를 입력하고 파푸 메뉴에서 바탕 화면 바로가기를 만드세요.','공유 → 홈 화면에 추가 → 추가. 웹 앱으로 열기가 있으면 켜세요.','⋮ → 홈 화면에 추가 → 설치 또는 바로가기 만들기.','삭제 방법','PC는 앱 메뉴에서 제거하고 휴대폰은 아이콘을 길게 눌러 삭제하세요. 기록이 사라질 수 있습니다.','아래 브라우저별 안내를 확인하세요.'],
 ['Instalar la aplicación','Aplicación instalada','Copiar URL del juego','Copiada','⋮ → Enviar, guardar y compartir → Instalar página como aplicación.','… → Aplicaciones → Instalar este sitio como una aplicación.','¿Falta el icono en el escritorio?','Escribe la dirección indicada y crea un acceso directo desde el menú de Papu.','Compartir → Añadir a pantalla de inicio → Añadir. Activa Abrir como app web si aparece.','⋮ → Añadir a pantalla de inicio → Instalar o Crear acceso directo.','Desinstalar','Usa el menú de la aplicación en el PC o mantén pulsado el icono en el móvil. Podrías perder tu progreso.','Sigue las instrucciones de tu navegador.']
];
let papuPrompt=null,papuInstalled=matchMedia('(display-mode: standalone)').matches||navigator.standalone===true;
function syncPapuInstall(){
 const b=document.getElementById('papu-install');
 if(!b)return;
 b.disabled=papuInstalled;
 b.textContent=installCopy[lang][papuInstalled?1:0]
}
window.addEventListener('beforeinstallprompt',e=>{e.preventDefault();papuPrompt=e;syncPapuInstall()});
window.addEventListener('appinstalled',()=>{papuInstalled=true;papuPrompt=null;syncPapuInstall()});
if('serviceWorker' in navigator&&location.protocol==='https:')navigator.serviceWorker.register('./sw.js',{scope:'./',updateViaCache:'none'}).catch(console.warn);
function showPapuInstall(){
 const a=installCopy[lang],url='https://sao8-quiz.github.io/south-america-papu/';
 const pc='<section><h3>Windows · Chrome</h3><p>'+a[4]+'</p></section><section><h3>Windows · Edge</h3><p>'+a[5]+'</p></section><section><h3>'+a[6]+'</h3><p>'+a[7]+'</p><p style="user-select:text">Chrome → <code>chrome://apps</code><br>Edge → <code>edge://apps</code></p></section>';
 const mobile='<section><h3>iPhone / iPad · Safari</h3><p>'+a[8]+'</p></section><section><h3>Android · Chrome</h3><p>'+a[9]+'</p></section>';
 const touch=/iPhone|iPad|Android/i.test(navigator.userAgent)||navigator.maxTouchPoints>1&&/Macintosh/.test(navigator.userAgent);
 panel('install','<div style="display:flex;align-items:center;gap:3cqw"><img width="64" height="64" style="border-radius:18%" src="papu-192.png" alt=""><b>'+document.title+'</b></div><button class="btn warm" id="papu-install"></button><p role="status" id="install-note" hidden></p>'+(touch?mobile+pc:pc+mobile)+'<button id="copy-game" class="btn">'+a[2]+'</button><input readonly hidden aria-label="URL" value="'+url+'"><details><summary>'+a[10]+'</summary><p class="note">'+a[11]+'</p></details>');
 syncPapuInstall();
 const note=popup.querySelector('#install-note');
 popup.querySelector('#papu-install').onclick=async()=>{
  const e=papuPrompt;
  note.hidden=true;
  if(e){
   papuPrompt=null;
   try{await e.prompt();if((await e.userChoice).outcome==='accepted')return}catch{}
  }
  note.textContent=a[12];note.hidden=false;
 };
 popup.querySelector('#copy-game').onclick=async e=>{
  const b=e.currentTarget;
  try{await navigator.clipboard.writeText(url);b.textContent=a[3]}catch{const input=b.nextElementSibling;input.hidden=false;input.select()}
 }
}
