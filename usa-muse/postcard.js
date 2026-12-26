// Stable album numbers, postmarks and English captions.
const entries={
  "sana-1":[1, "Hokkaido", "Crab"],
  "sana-2":[2, "Aomori", "Apple"],
  "sana-3":[3, "Iwate", "Wanko soba"],
  "sana-4":[4, "Miyagi", "Zunda mochi"],
  "sana-5":[5, "Akita", "Kiritanpo"],
  "sana-6":[6, "Yamagata", "Cherries"],
  "sana-7":[7, "Fukushima", "Akabeko doll"],
  "sana-8":[8, "Ibaraki", "Natto"],
  "sana-9":[9, "Tochigi", "Strawberry"],
  "sana-10":[10, "Gunma", "Daruma doll"],
  "sana-11":[11, "Saitama", "Rice crackers"],
  "sana-12":[12, "Chiba", "Peanuts"],
  "sana-13":[13, "Tokyo", "Edo cut glass"],
  "sana-14":[14, "Kanagawa", "Shumai"],
  "sana-15":[15, "Niigata", "Rice bale"],
  "sana-16":[16, "Toyama", "Firefly squid"],
  "sana-17":[17, "Ishikawa", "Gold leaf ice cream"],
  "sana-18":[18, "Fukui", "Glasses"],
  "sana-19":[19, "Yamanashi", "Grapes"],
  "sana-20":[20, "Nagano", "Zaru soba"],
  "sana-21":[21, "Gifu", "Sarubobo doll"],
  "sana-22":[22, "Shizuoka", "Green tea"],
  "sana-23":[23, "Aichi", "Miso katsu"],
  "sana-24":[24, "Mie", "Spiny lobster"],
  "sana-25":[25, "Shiga", "Shigaraki tanuki"],
  "sana-26":[26, "Kyoto", "Nama yatsuhashi"],
  "sana-27":[27, "Osaka", "Takoyaki"],
  "sana-28":[28, "Hyogo", "Octopus"],
  "sana-29":[29, "Nara", "Persimmon leaf sushi"],
  "sana-30":[30, "Wakayama", "Pickled plums"],
  "sana-31":[31, "Tottori", "Pear"],
  "sana-32":[32, "Shimane", "Shijimi clams"],
  "sana-33":[33, "Okayama", "Peach"],
  "sana-34":[34, "Hiroshima", "Momiji manju"],
  "sana-35":[35, "Yamaguchi", "Pufferfish"],
  "sana-36":[36, "Tokushima", "Naruto sweet potato"],
  "sana-37":[37, "Kagawa", "Udon"],
  "sana-38":[38, "Ehime", "Mandarin"],
  "sana-39":[39, "Kochi", "Bonito"],
  "sana-40":[40, "Fukuoka", "Spicy cod roe"],
  "sana-41":[41, "Saga", "Arita porcelain"],
  "sana-42":[42, "Nagasaki", "Castella cake"],
  "sana-43":[43, "Kumamoto", "Watermelon"],
  "sana-44":[44, "Oita", "Kabosu citrus"],
  "sana-45":[45, "Miyazaki", "Mango"],
  "sana-46":[46, "Kagoshima", "Black pig"],
  "sana-47":[47, "Okinawa", "Pineapple"],
  "rock-008":[48, "Albania", "Byrek"],
  "rock-020":[49, "Andorra", "Trinxat"],
  "rock-031":[50, "Azerbaijan", "Handwoven rug"],
  "rock-040":[51, "Austria", "Violin"],
  "rock-051":[52, "Armenia", "Apricots"],
  "rock-056":[53, "Belgium", "Waffle"],
  "rock-070":[54, "Bosnia and Herzegovina", "Copper coffee pot"],
  "rock-100":[55, "Bulgaria", "Damask rose"],
  "rock-112":[56, "Belarus", "Embroidered linen"],
  "rock-191":[57, "Croatia", "Olive oil"],
  "rock-196":[58, "Cyprus", "Halloumi"],
  "rock-203":[59, "Czechia", "Bohemian glass vase"],
  "rock-208":[60, "Denmark", "Danish pastry"],
  "rock-233":[61, "Estonia", "Rye bread"],
  "rock-246":[62, "Finland", "Sauna bucket"],
  "rock-250":[63, "France", "Croissant"],
  "rock-268":[64, "Georgia", "Grapes"],
  "rock-276":[65, "Germany", "Pretzel"],
  "rock-300":[66, "Greece", "Olives"],
  "rock-336":[67, "Vatican City", "St. Peter’s Basilica model"],
  "rock-348":[68, "Hungary", "Paprika peppers"],
  "rock-352":[69, "Iceland", "Greenhouse tomato"],
  "rock-372":[70, "Ireland", "Shamrock"],
  "rock-380":[71, "Italy", "Margherita pizza"],
  "rock-428":[72, "Latvia", "Amber pendant"],
  "rock-438":[73, "Liechtenstein", "Souvenir stamp"],
  "rock-440":[74, "Lithuania", "Šakotis tree cake"],
  "rock-442":[75, "Luxembourg", "Potato fritters"],
  "rock-470":[76, "Malta", "Prickly pear"],
  "rock-492":[77, "Monaco", "Model race car"],
  "rock-498":[78, "Moldova", "Ceramic jug"],
  "rock-499":[79, "Montenegro", "Njeguši prosciutto"],
  "rock-528":[80, "Netherlands", "Tulip"],
  "rock-578":[81, "Norway", "Salmon"],
  "rock-616":[82, "Poland", "Pierogi"],
  "rock-620":[83, "Portugal", "Tinned sardines"],
  "rock-642":[84, "Romania", "Corn"],
  "rock-643":[85, "Russia", "Matryoshka doll"],
  "rock-674":[86, "San Marino", "Torta Tre Monti"],
  "rock-688":[87, "Serbia", "Plums"],
  "rock-703":[88, "Slovakia", "Bryndzové halušky"],
  "rock-705":[89, "Slovenia", "Honey"],
  "rock-724":[90, "Spain", "Paella"],
  "rock-752":[91, "Sweden", "Meatballs"],
  "rock-756":[92, "Switzerland", "Chocolate"],
  "rock-792":[93, "Turkey", "Döner kebab"],
  "rock-804":[94, "Ukraine", "Wheat"],
  "rock-807":[95, "North Macedonia", "Green peppers"],
  "rock-826":[96, "United Kingdom", "Black tea"],
  "deep-004":[97, "Afghanistan", "Lapis lazuli"],
  "deep-050":[98, "Bangladesh", "Jute bag"],
  "deep-064":[99, "Bhutan", "Matsutake mushrooms"],
  "deep-096":[100, "Brunei", "Ambuyat"],
  "deep-104":[101, "Myanmar", "Ruby"],
  "deep-116":[102, "Cambodia", "Fish amok"],
  "deep-144":[103, "Sri Lanka", "Ceylon tea"],
  "deep-156":[104, "China", "Panda plushie"],
  "deep-158":[105, "Taiwan", "Xiaolongbao"],
  "deep-356":[106, "India", "Curry and naan"],
  "deep-360":[107, "Indonesia", "Nasi goreng"],
  "deep-392":[108, "Japan", "Nigiri sushi"],
  "deep-398":[109, "Kazakhstan", "Apple"],
  "deep-408":[110, "North Korea", "Pyongyang cold noodles"],
  "deep-410":[111, "South Korea", "Kimchi"],
  "deep-417":[112, "Kyrgyzstan", "Walnuts"],
  "deep-418":[113, "Laos", "Sticky rice"],
  "deep-458":[114, "Malaysia", "Durian"],
  "deep-462":[115, "Maldives", "Skipjack tuna"],
  "deep-496":[116, "Mongolia", "Cashmere scarf"],
  "deep-524":[117, "Nepal", "Momo dumplings"],
  "deep-586":[118, "Pakistan", "Chicken biryani"],
  "deep-608":[119, "Philippines", "Halo-halo"],
  "deep-626":[120, "Timor-Leste", "Coffee beans"],
  "deep-702":[121, "Singapore", "Hainanese chicken rice"],
  "deep-704":[122, "Vietnam", "Phở"],
  "deep-762":[123, "Tajikistan", "Cotton"],
  "deep-764":[124, "Thailand", "Mango"],
  "deep-795":[125, "Turkmenistan", "Golden horse figurine"],
  "deep-860":[126, "Uzbekistan", "Rishtan ceramic plate"]
};
const strings={
 ja:['お土産ポストカード','ミューより','ミューちゃんと行く！ 全米50州地図クイズ','ミューちゃんと集めたお土産','#地図クイズ #お土産コレクション','画像を保存','画像をコピー','X の投稿画面へ','画像付きでXに投稿','共有先でXを選んでください。','保存した画像をXの投稿画面で添付してください。','画像をコピーしました。Xの投稿画面で貼り付けてください。','閉じる','カードを作っています…','画像を読み込めませんでした。閉じてもう一度お試しください。','投稿文をコピー','投稿文をコピーしました。','コピーできませんでした。投稿文を選択してコピーしてください。'],
 en:['Souvenir postcard','With love, Muse','50 States Map Quiz with Muse','A souvenir from my travels with Muse','#MapQuiz #Souvenirs','Save image','Copy image','Open X composer','Post on X with image','Choose X in the share sheet.','Attach the saved image in the X composer.','Image copied. Paste it into your post on X.','Close','Making your postcard…','Could not load the image. Close and try again.','Copy text','Text copied.','Select the text to copy it manually.'],
 es:['Postal de recuerdo','Con cariño, Muse','Los 50 estados con Muse','Un recuerdo de mis viajes con Muse','#Geografía #Recuerdos','Guardar imagen','Copiar imagen','Abrir X','Publicar en X con imagen','Elige X en el menú para compartir.','Adjunta la imagen guardada al publicar en X.','Imagen copiada. Pégala en tu publicación en X.','Cerrar','Creando la postal…','No se pudo cargar la imagen. Cierra e inténtalo de nuevo.','Copiar texto','Texto copiado.','Selecciona el texto y cópialo manualmente.'],
 ko:['기념 엽서','뮤가 보냄','뮤와 함께하는 미국 50개 주 지도 퀴즈','뮤와 함께 모은 선물','#지도퀴즈 #기념품','이미지 저장','이미지 복사','X 작성 화면 열기','이미지와 함께 X에 게시','공유 메뉴에서 X를 선택하세요.','X에서 저장한 이미지를 첨부하세요.','이미지를 복사했어요. X에 붙여 넣으세요.','닫기','엽서를 만드는 중…','이미지를 불러오지 못했어요. 닫고 다시 시도해 주세요.','글 복사','글을 복사했어요.','글을 선택해 직접 복사해 주세요.'],
 'zh-TW':['伴手禮明信片','來自 Muse','和 Muse 一起玩美國 50 州地圖測驗','和 Muse 一起收集的伴手禮','#地圖測驗 #伴手禮','儲存圖片','複製圖片','開啟 X 發文頁面','在 X 發佈圖文','請在分享選單中選擇 X。','請在 X 發文時附上儲存的圖片。','圖片已複製，請貼到 X 貼文中。','關閉','製作明信片中…','無法載入圖片，請關閉後重試。','複製貼文','已複製貼文。','請選取貼文手動複製。'],
 'zh-CN':['伴手礼明信片','来自 Muse','和 Muse 一起玩美国 50 州地图测验','和 Muse 一起收集的伴手礼','#地图测验 #伴手礼','保存图片','复制图片','打开 X 发帖页面','在 X 发布图文','请在分享菜单中选择 X。','请在 X 发帖时附上保存的图片。','图片已复制，请粘贴到 X 帖子中。','关闭','正在制作明信片…','无法加载图片，请关闭后重试。','复制帖子','已复制帖子。','请选择文字手动复制。']
};
const pictures=new Map();
function load(name){
 if(!pictures.has(name)){
  const img=new Image();
  img.src=new URL(name,import.meta.url).href;
  pictures.set(name,img.decode().then(()=>img).catch(e=>{pictures.delete(name);throw e}));
 }
 return pictures.get(name);
}
const navy='#172954',red='#b13f28';
const serif='"Yu Mincho","Hiragino Mincho ProN","Noto Serif CJK JP",Georgia,serif';
function pen(c,size,weight=600,family=serif){c.font=weight+' '+size+'px '+family}
function label(c,text,x,y,size,width,color=navy,weight=600){
 pen(c,size,weight);
 c.fillStyle=color;
 if(c.measureText(text).width>width)pen(c,Math.floor(size*width/c.measureText(text).width),weight);
 c.fillText(text,x,y,width);
}
function lines(c,text,width){
 const parts=text.match(/[a-zA-ZÀ-ž0-9’'–-]+\s*|[^\s]\s*/gu)||[];
 const result=[];let line='';
 for(const part of parts){
  if(line&&c.measureText(line+part).width>width&&!/^[。、，！,.!?）]/.test(part)){
   result.push(line.trim());line='';
  }
  line+=part;
 }
 if(line.trim())result.push(line.trim());
 return result;
}
function paragraph(c,text,x,y,width,maxH,size,maxLines,weight){
 let rows;
 for(;size>=20;size--){
  pen(c,size,weight);rows=lines(c,text,width-24);
  if(rows.length<=maxLines&&rows.length*size*1.32<=maxH&&rows.every(r=>c.measureText(r).width<=width))break;
 }
 if(rows.length>1){
  for(let w=width-48;w>=width*.57;w-=12){
   const alt=lines(c,text,w);
   if(alt.length!==rows.length)break;
   if(alt.every(r=>c.measureText(r).width<=width))rows=alt
  }
 }
 c.fillStyle=navy;
 rows.forEach((s,i)=>c.fillText(s,x,y+i*size*1.32,width));
}
function cancelStamp(c,city,n){
 c.save();c.translate(1148,172);c.rotate(-.21);
 c.strokeStyle=c.fillStyle='#85422e';c.globalAlpha=.88;c.lineWidth=4;
 for(const r of [96,88]){c.beginPath();c.arc(0,0,r,0,2*Math.PI);c.stroke()}
 c.textAlign='center';c.textBaseline='middle';
 const letters=Array.from(city.toUpperCase()),arc=Math.min(3.68,letters.length*.42);
 pen(c,Math.min(28,Math.floor(76*arc/letters.length)),700,'Georgia,serif');
 for(let i=0;i<letters.length;i++){
  c.save();c.rotate(arc*((i+.5)/letters.length-.5));c.fillText(letters[i],0,-69,72*arc/letters.length);c.restore()
 }
 for(let i=0;i<5;i++){c.rotate(2*Math.PI/5);c.beginPath();c.ellipse(0,-20,10,16,0,0,Math.PI*2);c.fill()}
 pen(c,16,700,'Georgia,serif');c.fillText('Nº '+n,0,58);
 for(let i=0;i<4;i++){
  const y=i*13-17;c.beginPath();c.moveTo(-310,y);
  c.bezierCurveTo(-250,y-36,-225,y+30,-170,y);
  c.bezierCurveTo(-124,y-29,-107,y+24,-58,y);c.stroke()
 }
 c.restore()
}
async function render(d,lang,t){
 const [number,city,en]=entries[d.id],n=String(number).padStart(3,'0');
 const canvas=document.createElement('canvas');canvas.width=1536;canvas.height=1024;
 const c=canvas.getContext('2d');c.imageSmoothingQuality='high';canvas.lang=lang;
 const tokyo=d.id==='sana-13';
 if(tokyo&&lang==='ja'){
  c.drawImage(await load('edo-kiriko.webp'),0,0,1536,1024);
 }else{
  const key=d.id.split('-')[0],cols={sana:8,rock:7,deep:5}[key];
  const [base,pic]=await Promise.all([load('postcard.webp'),load(tokyo?'edo-kiriko.webp':key+'-art.webp')]);
  c.drawImage(base,0,0,1536,1024);
  if(tokyo){
   c.drawImage(pic,0,0,791,909,0,0,791,909);
  }else{
   const tile=pic.width/cols;
   c.save();
   c.shadowColor='rgba(91,53,18,.28)';c.shadowBlur=22;c.shadowOffsetY=20;
   c.drawImage(pic,d.i%cols*tile,Math.floor(d.i/cols)*tile,tile,tile,141,270,536,536);
   c.restore()
  }
  cancelStamp(c,city,n);
  c.textBaseline='top';
  label(c,d.place,806,296,48,401);
  paragraph(c,d.product,806,366,651,164,108,2,800);
  label(c,lang==='en'?city.toUpperCase():en.toUpperCase(),808,526,30,645,red,700);
  c.fillStyle=navy;c.fillRect(804,574,646,3);c.fillRect(804,582,646,1);
  paragraph(c,d.fact,807,606,653,185,44,4,500);
  c.save();c.translate(1356,820);c.rotate(-.05);c.textAlign='right';
  const origin=d.place.startsWith('日本・')?d.place.slice(3).replace(/[都府県]$/,''):d.place;
  const sign=lang==='ja'?origin+'から、ミューより':t[1];
  label(c,sign,0,0,46,494,navy,500);label(c,'♡',68,-7,58,60,red);c.restore();
  label(c,'No. '+n+' / 126',87,928,34,380);
  c.textAlign='right';label(c,t[2],1449,928,32,945);
 }
 const blob=await new Promise((ok,fail)=>canvas.toBlob(b=>b?ok(b):fail(Error('PNG')),'image/png'));
 return {blob,name:'Muse-'+n+'-'+city.replace(/[^a-zA-Z]+/g,'-')+'.png'};
}
const shareHints={
 ja:['Xが見つからないときは、アプリの列を左にスワイプして「その他」をタップしてください。','Xが見つからないときは、共有先の一覧をスクロールしてください。'],
 en:['If X is missing, swipe left on the app row and tap More.','If X is missing, scroll through the list of apps.'],
 es:['Si no ves X, desliza la fila de apps a la izquierda y toca Más.','Si no ves X, desplázate por la lista de aplicaciones.'],
 ko:['X가 안 보이면 앱 목록을 왼쪽으로 쓸어넘겨 더 보기를 누르세요.','X가 안 보이면 공유 앱 목록을 스크롤하세요.'],
 'zh-TW':['如果找不到 X，請在 App 那一列向左滑動，點一下「更多」。','如果找不到 X，請捲動分享應用程式清單。'],
 'zh-CN':['如果找不到 X，请向左滑动应用栏，轻点“更多”。','如果找不到 X，请滚动共享应用列表。']
};
const desktopLabels={
 ja:['画像をコピーしてXを開く','画像をコピーできませんでした。'],
 en:['Copy image and open X','Could not copy the image.'],
 es:['Copiar imagen y abrir X','No se pudo copiar la imagen.'],
 ko:['이미지 복사 후 X 열기','이미지를 복사하지 못했어요.'],
 'zh-TW':['複製圖片並開啟 X','無法複製圖片。'],
 'zh-CN':['复制图片并打开 X','无法复制图片。']
};
const desktopHelp={
 ja:['Xの本文の末尾をクリックして {key}。画像が出なければ、下の「画像を保存」を使ってください。','Xの画像アイコンから次のファイルを選択','画像・投稿文のコピー'],
 en:['Click at the end of the post and press {key}. If no image appears, save it below.','Use the image icon on X to attach','More copy options'],
 es:['Haz clic al final del texto y pulsa {key}. Si no ves la imagen, guárdala abajo.','Usa el icono de imagen de X para adjuntar','Más opciones de copia'],
 ko:['X 본문 끝을 클릭하고 {key}를 누르세요. 이미지가 안 보이면 아래에서 저장하세요.','X 이미지 아이콘에서 선택할 파일','다른 복사 방법'],
 'zh-TW':['在 X 貼文末尾點一下，再按 {key}。若沒有圖片，請在下方儲存。','在 X 點選圖片圖示，選擇以下檔案','其他複製方式'],
 'zh-CN':['点击 X 帖子正文末尾，再按 {key}。如果没有图片，请在下方保存。','在 X 点击图片图标，选择以下文件','其他复制方式']
};
const manualLabels={
 ja:'ほかの方法（画像保存・手動添付）',en:'More options (save or attach manually)',
 es:'Otras opciones (guardar o adjuntar a mano)',ko:'다른 방법 (이미지 저장 및 직접 첨부)',
 'zh-TW':'其他方式（儲存圖片或手動附圖）','zh-CN':'其他方式（保存图片或手动附图）'
};
const css=`
#muCardDialog{position:fixed;inset:0;margin:auto;padding:clamp(11px,2vw,20px);box-sizing:border-box;width:min(94vw,720px);height:fit-content;max-height:94vh;max-height:94dvh;overflow:auto;overscroll-behavior:contain;border:1px solid #e9c67d;border-radius:16px;background:linear-gradient(160deg,#183966,#06173a);color:#ffedc6;font:550 clamp(13px,2vw,16px)/1.45 system-ui;text-align:left;box-shadow:0 12px 48px #0007}
#muCardDialog::backdrop{background:#010617bf}
#muCardDialog [hidden]{display:none!important}
#muCardDialog .muTop,#muCardDialog .muActions{display:flex;align-items:center;gap:8px;flex-wrap:wrap}
#muCardDialog h2{font:700 1.14em system-ui;flex:1;margin:0;color:#ffdf91}
#muCardDialog img{display:block;width:100%;height:auto;max-height:49vh;object-fit:contain;margin:10px auto;user-select:auto;-webkit-touch-callout:default}
#muCardDialog .muText{margin:8px 0 12px;color:#fff6e6;white-space:pre-wrap;overflow-wrap:anywhere;user-select:text;-webkit-user-select:text;font-size:.94em}
#muCardDialog button,#muCardDialog a{flex:1 1 28%;display:flex;box-sizing:border-box;align-items:center;justify-content:center;cursor:pointer;background:#153561;color:#ffedc6;border:1px solid #dcc68c99;border-radius:8px;min-height:42px;padding:6px;font:650 .95em/1.25 system-ui;text-align:center;text-decoration:none;touch-action:manipulation}
#muCardDialog .muClose{min-width:36px;min-height:36px;flex:none;font-size:18px}
#muCardDialog .muPrimary{color:#112753;background:#ffd98c;border-color:#ffebaa;width:100%;font-size:1.08em;font-weight:750;min-height:48px}
#muCardDialog .muFile{margin:10px 0 6px;padding-top:10px;border-top:1px solid #edd19e55}
#muCardDialog .muFile small{display:block;text-align:center;overflow-wrap:anywhere;margin:.45em 0;color:#ffedc6}
#muCardDialog .muFile small b{display:block;font-size:1.12em}
#muCardDialog .muPrimary:disabled{opacity:.65}
#muCardDialog .muGuide{text-align:center;margin:.5em 0;color:#ffe4a1}
#muCardDialog details{margin:0;padding:0;border:0;border-top:1px solid #edd19e55}
#muCardDialog summary{display:list-item;text-align:center;cursor:pointer;padding:10px 0;color:#fbe4b4;font-size:.94em}
#muCardDialog summary:focus-visible{outline:2px solid white}
#muCardDialog .muIntent{width:100%}
#muCardDialog .muIntent{background:#fff1d1;color:#0b2348;font-weight:750}
#muCardDialog .muNote{margin:9px 0;color:#ffdf91;font-size:.94em}
#muCardDialog :is(button,a):focus-visible{outline:3px solid white}
#muCardDialog :is(button,a):hover{filter:brightness(1.15)}
`;
export async function openCard(d,lang,opener){
 if(document.getElementById('muCardDialog'))return;
 const t=Object.prototype.hasOwnProperty.call(strings,lang)?strings[lang]:strings.ja;
 const dialog=document.createElement('dialog');
 dialog.id='muCardDialog';dialog.lang=lang;dialog.setAttribute('aria-labelledby','muCardTitle');
 dialog.innerHTML=`
  <div class="muTop"><h2 id="muCardTitle"></h2><button class="muClose" autofocus type="button">×</button></div>
  <section hidden>
   <img><div class="muText"></div>
   <button class="muPrimary" type="button" aria-describedby="muShareGuide" hidden></button>
   <div id="muShareGuide" class="muGuide" hidden></div>
   <details open>
    <summary></summary>
    <div class="muActions">
     <a download></a><button class="muCopy" type="button" hidden></button><button class="muTextCopy" type="button" hidden></button>
    </div>
    <div class="muNote" role="status"></div>
    <a class="muIntent" target="_blank" rel="noopener noreferrer"></a>
   </details>
  </section><div class="muWait" role="status"></div>`;
 const style=document.createElement('style');style.textContent=css;dialog.prepend(style);
 const q=s=>dialog.querySelector(s),close=q('.muClose'),wait=q('.muWait'),note=q('.muNote');
 q('h2').textContent=t[0];close.setAttribute('aria-label',t[12]);wait.textContent=t[13];
 let objectURL='';
 close.onclick=()=>dialog.close();
 dialog.addEventListener('click',e=>e.stopPropagation());
 dialog.addEventListener('close',()=>{
  dialog.remove();if(objectURL)URL.revokeObjectURL(objectURL);
  if(opener.isConnected)opener.focus({preventScroll:true});
 },{once:true});
 document.body.append(dialog);
 try{dialog.showModal()}catch(e){dialog.remove();throw e}
 const path=['en','es','ko'].includes(lang)?'en.html':'';
 const url='https://sao8-quiz.github.io/usa-muse/'+path+(lang==='ja'?'':'?lang='+encodeURIComponent(lang));
 const text=t[3]+' ✈️\n'+d.place+' · '+d.product+'\n'+d.fact+'\n'+t[4];
 const message=text+'\n'+url;
 try{
  const {blob,name}=await render(d,lang,t);
  if(!dialog.open)return;
  objectURL=URL.createObjectURL(blob);
  const img=q('img');img.src=objectURL;img.alt=d.place+' · '+d.product;
  q('.muText').textContent=message;
  const save=q('[download]'),copy=q('.muCopy'),copyText=q('.muTextCopy'),share=q('.muPrimary'),intent=q('.muIntent');
  save.textContent=t[5];save.download=name;save.href=objectURL;save.onclick=()=>{note.textContent=t[10]};
  intent.textContent=t[7];intent.href='https://x.com/intent/tweet?text='+encodeURIComponent(text)+'&url='+encodeURIComponent(url);
  const copyImage=()=>navigator.clipboard.write([new ClipboardItem({'image/png':blob})]);
  if(navigator.clipboard?.write && typeof ClipboardItem==='function' &&
     (!ClipboardItem.supports || ClipboardItem.supports('image/png'))){
   copy.hidden=false;copy.textContent=t[6];copy.onclick=async()=>{
    try{await copyImage();note.textContent=t[11]}
    catch{note.textContent=t[10]}
   };
  }
  if(navigator.clipboard?.writeText){
   copyText.hidden=false;copyText.textContent=t[15];copyText.onclick=async()=>{
    try{await navigator.clipboard.writeText(message);note.textContent=t[16]}catch{note.textContent=t[17]}
   };
  }
  const manual=q('details'),guide=q('.muGuide');
  q('summary').textContent=manualLabels[lang]||manualLabels.ja;
  note.textContent=t[10];
  // File sharing support alone does not mean X is available in the system share sheet.
  const mobile=/Android|iPhone|iPad|iPod/i.test(navigator.userAgent) ||
    (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1);
  if(!mobile){
   const [label,error]=desktopLabels[lang]||desktopLabels.ja;
   const [help,attach,options]=desktopHelp[lang]||desktopHelp.ja;
   const shortcut=/Mac/i.test(navigator.platform)?'⌘ + V':'Ctrl + V';
   const files=document.createElement('div');
   files.className='muFile';
   files.innerHTML='<div class="muActions"></div><small></small>';
   manual.before(files);
   files.firstChild.append(save,intent);
   const fileName=document.createElement('b');
   fileName.textContent=name;
   files.lastChild.append(attach,fileName);
   q('summary').textContent=options;
   manual.open=false;
   manual.hidden=copy.hidden&&copyText.hidden;
   note.textContent='';
   save.onclick=null;
   if(!copy.hidden){
    share.hidden=false;share.textContent=label;
    guide.hidden=false;guide.setAttribute('role','status');
    guide.textContent=help.replace('{key}',shortcut);
    share.onclick=async()=>{
     share.disabled=true;
     try{
      await copyImage();
      if(dialog.open)intent.click();
     }catch{
      if(dialog.open){
       guide.textContent=error+' '+t[10];
       save.focus();files.scrollIntoView({block:'nearest'});
      }
     }finally{share.disabled=false}
    };
   }
  }
  if(mobile && navigator.share && navigator.canShare && typeof File==='function'){
   const payload={files:[new File([blob],name,{type:'image/png'})],text:message};
   let supported=false;
   try{supported=navigator.canShare({files:payload.files})&&navigator.canShare(payload)}catch{}
   if(supported){
    manual.open=false;
    share.hidden=false;share.textContent=t[8];
    const hint=(shareHints[lang]||shareHints.ja)[/Android/i.test(navigator.userAgent)?1:0];
    guide.hidden=false;guide.replaceChildren(t[9],document.createElement('br'),hint);
    share.onclick=async()=>{
     share.disabled=true;
     try{await navigator.share(payload)}
     catch(e){
      if(e?.name!=='AbortError' && dialog.open){
       manual.open=true;note.textContent=t[10];
       save.focus();manual.scrollIntoView({block:'nearest'});
      }
     }
     finally{share.disabled=false}
    };
   }
  }
  if(mobile && share.hidden){
   manual.replaceWith(...Array.from(manual.children).slice(1));
  }
  wait.hidden=true;q('section').hidden=false;
 }catch(e){wait.textContent=t[14]}
}
