// English game state and answer keys stay intact. Translate presentation only.
(()=>{
'use strict';
const data=window.quizLocaleData;
if(!data || !['pt-BR','fr','de','it','id','vi'].includes(data.locale)||window.QuizLocale)return;
const {locale,dictionary,regions}=data;
const site=location.pathname.split('/')[1],area=site.split('-')[0];
const region=area==='south'?'papu':area;
const names=regions[region];if(!names)return;
const index=['pt-BR','fr','de','it','id','vi'].indexOf(locale);
const moreWords={"estados": ["stati", "negara bagian", "bang"], "províncias": ["prefetture", "prefektur", "tỉnh"], "países e regiões": ["paesi e territori", "negara dan wilayah", "quốc gia và vùng lãnh thổ"], "países": ["paesi", "negara", "quốc gia"], " com ": [" con ", " bersama ", " cùng "], "dia": ["giorno", "hari", "ngày"], "dias": ["giorni", "hari", "ngày"], "Capital de ": ["Capitale di ", "Ibu kota ", "Thủ đô của "], "Resposta: ": ["Risposta: ", "Jawaban: ", "Đáp án: "], ". A pergunta voltará.": [". La domanda tornerà.", ". Soal ini akan muncul lagi.", ". Câu hỏi sẽ xuất hiện lại."], "Quase! ": ["Quasi! ", "Hampir! ", "Gần đúng rồi! "], "De ": ["Da ", "Dari ", "Từ "], "Lembrança de ": ["Ricordo da ", "Oleh-oleh dari ", "Quà từ "], "perguntas": ["domande", "soal", "câu hỏi"], "curiosidades": ["curiosità", "fakta", "thông tin"], "$1 em sequência!": ["$1 di fila!", "$1 berturut-turut!", "$1 lần liên tiếp!"], "Viaje com ": ["Viaggia con ", "Jelajahi bersama ", "Khám phá cùng "], "Compartilhar no X": ["Condividi su X", "Bagikan di X", "Chia sẻ lên X"], "Surpresa!": ["Sorpresa!", "Kejutan!", "Bất ngờ!"], "Feliz Natal!": ["Buon Natale!", "Selamat Natal!", "Giáng sinh vui vẻ!"], "Concluído!": ["Completato!", "Selesai!", "Hoàn thành!"]};
const word=(pt,fr,de)=>index<3?[pt,fr,de][index]:moreWords[pt][index-3];
const dict=Object.assign(Object.create(null),dictionary);
// Supplement the English souvenir keys used by the six translated editions.
dict["Blue morpho specimen"]=["Exemplar de borboleta-morfo-azul","Spécimen de morpho bleu","Blauer Morphofalter im Schaukasten","Esemplare di morfo blu","Spesimen kupu-kupu morpho biru","Tiêu bản bướm Morpho xanh"][index];
dict["A blue jewel I found in the Amazon! Its wings shift colour as the light changes angle."]=["Uma joia azul que encontrei na Amazônia!\nA cor das asas muda com o ângulo da luz.","Un joyau bleu trouvé en Amazonie !\nSes ailes changent de couleur selon l’angle de la lumière.","Ein blaues Juwel aus dem Amazonasgebiet!\nJe nach Lichteinfall wechseln die Flügel ihre Farbe.","Un gioiello blu che ho trovato in Amazzonia!\nLe ali cambiano colore a seconda di come cade la luce.","Permata biru yang kutemukan di Amazon!\nWarna sayapnya berubah sesuai sudut datangnya cahaya.","Viên ngọc xanh mình tìm thấy ở Amazon!\nCánh bướm đổi màu theo góc chiếu của ánh sáng."][index];
const hero={'japan-sana':'Sana','asia-deep':'Deep','south-america-papu':'Papu','usa-muse':'Mu','europe-rock':'Rock'}[site];
if(region==='europe'&&dict['Georgia (country)'])dict.Georgia=dict['Georgia (country)'];
const label={usa:'USA',japan:'Japan',europe:'Europe',asia:'Asia',papu:'South America'}[region];
const game=dict[label+' Map Quiz']||label+' Quiz';
const count={usa:50,japan:47,asia:30,europe:49,papu:13}[region];
const unit=region==='usa'?word('estados','États','Bundesstaaten'):region==='japan'?word('províncias','préfectures','Präfekturen'):region==='papu'||region==='asia'?word('países e regiões','pays et régions','Länder und Regionen'):word('países','pays','Länder');
const title=game+(hero?word(' com ',' avec ',' mit ')+hero:'');
const esc=s=>s.replace(/[.*+?^$()|[\]\\]/g,'\\$&');
const words=Array.from(new Set([...names,'Misses','Menu','Nickname','Correct','Incorrect','Review','Random','Silhouette','Flags','Capital','Capitals','Type it','By region','Find','Hint','Next','Back','Close','Auto tour','Study','Reset','Start','Blank map','Time trial','Progress','Score','Streak','Question','Wrong','Perfect','Best','Time','Mistakes','Flag','Region','Restart','Choose','Sound','Outfits','All regions','Total','Voice','Gift collection','Done','Full version','Play records','Mastery map','Shared records','Free trial','Time','Countries','States','Prefectures','About '+hero,'ON','OFF','Trial','Accuracy','North','South','West','East','USA','Japan','Europe','Asia','South America','Map Quiz',label+' Map Quiz'])).filter(Boolean).sort((a,b)=>b.length-a.length);
const tokens=new RegExp('(?<![\\p{L}])(?:'+words.map(esc).join('|')+')(?![\\p{L}])','gu');
const place=s=>dict[s]||s;
function translate(raw){
 if(raw.includes('　')&&raw.trim().includes('　')&&!dict[raw.trim()])return raw.split('　').map(translate).join('　');
 const s=raw.trim().replace(/\s+/g,' ');
 if((locale==='vi'||locale==='fr') && (region==='usa'||region==='japan') && /^The capital is .+\.$/.test(s)){
  const label=locale==='fr'
   ? (region==='usa'?'Capitale de l’État ':'Chef-lieu de la préfecture ')
   : (region==='usa'?'Thủ phủ bang':'Nơi đặt trụ sở chính quyền địa phương');
  return raw.replace(s,()=>label+': '+place(s.slice(15,-1))+'.');
 }
 if(!s||!/[a-z]/i.test(s)||/^(?:https?:|www\.|data:)/i.test(s))return raw;
 if(/^(?:[^a-zA-Z]*)(?:ON|OFF)$/.test(s))return raw.replace(/ON$|OFF$/,place);
 if(/^[^a-zA-Z]+[a-zA-Z]/.test(s)&&!s.startsWith('(')){
  const cut=s.search(/[a-zA-Z]/);
  if(cut>0&&dict[s.slice(cut)])return raw.replace(s,()=>s.slice(0,cut)+dict[s.slice(cut)]);
 }
 let v=dict[s];
 if(!v){
  const core=s.match(/^([^A-Za-z]*)([A-Za-z].*?[A-Za-z.!?])([^A-Za-z]*)$/);
  if(core&&dict[core[2]])v=core[1]+dict[core[2]]+core[3];
 }
 if(!v&&s.includes(' The capital is '))return raw.split(/ (?=The capital is )/).map(translate).join(' ');
 if(!v&&raw.includes('\n')&&raw.trim().includes('\n'))return raw.split('\n').map(translate).join('\n');
 if(!v&&s.includes(' · ')&&!s.startsWith('The answer is '))return raw.split(' · ').map(translate).join(' · ');
 if(!v&&s.endsWith(' ›'))return translate(s.slice(0,-2))+' ›';
 if(!v)v=s.replace(/^(.*?)(\d+) days?\b/,(_,lead,n)=>lead+n+' '+(n==='1'?word('dia','jour','Tag'):word('dias','jours','Tage')))
 .replace(/^Capital of (.+)\?$/,(_,n)=>word('Capital de ','Capitale de ','Hauptstadt von ')+place(n)+'?')
 .replace(/^The answer is (.+?)(?:\.? \(It will| · it will).*/,(_,n)=>word('Resposta: ','Réponse : ','Antwort: ')+place(n)+word('. A pergunta voltará.','. La question reviendra.','. Die Frage kommt wieder.'))
 .replace(/^Not quite… It.s (.+)\.$/,(_,n)=>word('Quase! ','Presque ! ','Fast! ')+place(n)+'.')
 .replace(/^(?:Hint: the capital is |The capital is )(.+)$/,(_,n)=>place('Capital')+': '+place(n))
 .replace(/^From (.+)!$/,(_,n)=>word('De ','De ','Aus ')+place(n)+'!')
 .replace(/^Gift from (.+?): (.*)$/,(_,a,b)=>word('Lembrança de ','Souvenir de ','Souvenir von ')+a+': '+place(b))
 .replace(/(\d+) (states?|countries and regions|countries|prefectures?|questions?|facts?|days?)\b/g,(_,n,u)=>n+' '+(/day/.test(u)?word('dias','jours','Tage'):/question/.test(u)?word('perguntas','questions','Fragen'):/fact/.test(u)?word('curiosidades','infos','Fakten'):unit))
 .replace(/(\d+) in a row!/g,word('$1 em sequência!','$1 de suite !','$1 in Folge!'))
 .replace(tokens,place);
 return v===s?raw:raw.replace(raw.trim(),()=>v);
}
const cardLabels=[["Cartão-postal", "Carte postale", "Postkarte", "Cartolina", "Kartu pos", "Bưu thiếp"], ["Com carinho, ", "Avec affection, ", "Liebe Grüße, ", "Con affetto, ", "Salam, ", "Thân mến, "], ["TITLE", "TITLE", "TITLE", "TITLE", "TITLE", "TITLE"], ["Uma lembrança da minha viagem com ", "Un souvenir de mon voyage avec ", "Ein Souvenir von meiner Reise mit ", "Un ricordo del viaggio con ", "Kenangan perjalanan bersama ", "Kỷ niệm chuyến đi cùng "], ["#QuizDeGeografia #Lembranças", "#QuizGéo #Souvenirs", "#GeoQuiz #Souvenirs", "#QuizGeografia #Ricordi", "#KuisGeografi #OlehOleh", "#DoVuiDiaLy #QuaLuuNiem"], ["Salvar imagem", "Enregistrer l’image", "Bild speichern", "Salva immagine", "Simpan gambar", "Lưu ảnh"], ["Copiar imagem", "Copier l’image", "Bild kopieren", "Copia immagine", "Salin gambar", "Sao chép ảnh"], ["Abrir X", "Ouvrir X", "X öffnen", "Apri X", "Buka X", "Mở X"], ["Compartilhar no X com imagem", "Publier sur X avec l’image", "Mit Bild auf X teilen", "Condividi su X con immagine", "Bagikan gambar di X", "Chia sẻ ảnh lên X"], ["Selecione X no menu de compartilhamento.", "Choisis X dans le menu de partage.", "Wähle im Teilen-Menü X aus.", "Scegli X nel menu di condivisione.", "Pilih X di menu berbagi.", "Chọn X trong menu chia sẻ."], ["Anexe a imagem salva à publicação no X.", "Ajoute l’image enregistrée à ta publication sur X.", "Hänge das gespeicherte Bild an deinen Beitrag auf X an.", "Allega la foto salvata al post su X.", "Lampirkan gambar tersimpan ke postingan X.", "Đính kèm ảnh đã lưu vào bài đăng trên X."], ["Imagem copiada. Cole na publicação do X.", "Image copiée. Colle-la dans ta publication sur X.", "Bild kopiert. Füge es in deinen Beitrag auf X ein.", "Immagine copiata. Incollala nel post su X.", "Gambar disalin. Tempel di postingan X.", "Đã sao chép ảnh. Dán vào bài đăng trên X."], ["Fechar", "Fermer", "Schließen", "Chiudi", "Tutup", "Đóng"], ["Criando cartão…", "Création de la carte…", "Postkarte wird erstellt…", "Creazione cartolina…", "Membuat kartu pos…", "Đang tạo bưu thiếp…"], ["Não foi possível carregar a imagem. Feche e tente de novo.", "Impossible de charger l’image. Ferme et réessaie.", "Bild konnte nicht geladen werden. Schließe das Fenster und versuche es erneut.", "Impossibile caricare la foto. Chiudi e riprova.", "Gambar gagal dimuat. Tutup dan coba lagi.", "Không tải được ảnh. Hãy đóng và thử lại."], ["Copiar texto", "Copier le texte", "Text kopieren", "Copia testo", "Salin teks", "Sao chép văn bản"], ["Texto copiado.", "Texte copié.", "Text kopiert.", "Testo copiato.", "Teks disalin.", "Đã sao chép văn bản."], ["Selecione o texto para copiar.", "Sélectionne le texte à copier.", "Markiere den Text zum Kopieren.", "Seleziona il testo da copiare.", "Pilih teks untuk disalin.", "Chọn văn bản để sao chép."], ["Outras opções", "Autres options", "Weitere Optionen", "Altre opzioni", "Opsi lainnya", "Tùy chọn khác"]].map(v=>v[index]);
cardLabels[1]+=hero;cardLabels[2]=title;cardLabels[3]+=hero;
window.QuizLocale={locale,translate,word,title,game,cardLabels};
const skip='script,style,noscript,textarea,code,.quizLanguageBox,#langSwitch,#mapLangSwitch,.us-switch,.pt-lang,#plainLocale,.abbr,.mu-share-name,.mu-share-comment,.qs-latest-name,.qs-latest-comment,[contenteditable=true],[data-original-answer],#muCardDialog';
const rendered=new WeakMap();
const routeLang=()=>location.origin+location.pathname+'?lang='+locale;

function localize(n){
 if(window.applyTourCopy?.(n))return;
 const p=n.parentElement;
 if(!p||rendered.get(n)===n.data||p.closest(skip))return;
 const value=translate(n.data).replace(/(\d+) places?\b/g,'$1 '+unit);
 if(value===n.data)return;
 if(p.tagName==='OPTION'&&!p.hasAttribute('value'))p.value=p.textContent;
 if(p.matches('.choice > span:first-child')&&names.includes(n.data.trim())&&!p.querySelector('[data-original-answer]')){
  // Answer highlighting in the country quizzes searches the original text prefix.
  const original=document.createElement('span');
  original.dataset.originalAnswer='';original.hidden=true;original.style.display='none';original.textContent=n.data;n.before(original);
 }
 rendered.set(n,value);n.data=value;
 if(p.matches('.papu-heading .metal'))p.dataset.name=value;
}
const attrs=['aria-label','title','alt','placeholder'];
const route=/^\/(usa|japan|usa-muse|japan-sana|europe-rock|europe-hybrid|asia-hybrid|asia-deep|south-america-papu)(?:-en)?\/(?:en\.html)?$/;
function visit(n){
 if(n.nodeType===3)return localize(n);
 if(n.nodeType!==1||n.matches(skip))return;
 if(n.tagName==='A'&&n.origin===location.origin&&!n.hreflang&&!n.hasAttribute('download')){
  const m=n.pathname.match(route);
  if(m){const u=new URL(n.href);u.pathname='/'+m[1]+'/en.html';u.searchParams.set('lang',locale);if(n.href!==u.href)n.href=u.href}
 }
 for(const a of attrs){
  const old=n.getAttribute(a);if(old){const v=translate(old);if(v!==old)n.setAttribute(a,v)}
 }
 for(const c of Array.from(n.childNodes))visit(c);
}
function logo(){
 if(!hero||region==='papu')return;
 const art=document.querySelector('.muse-en-title,.sana-en-title,.rock-en-title,.deep-en-title');
 if(!art)return;
 const panel=document.createElement('div');
 panel.id='worldLogo';panel.dataset.originalAnswer='';
 const tone={usa:'#173e85',japan:'#891a47',europe:'#521876',asia:'#073b54'}[region];
 panel.style.cssText='position:absolute;pointer-events:none;z-index:3;box-sizing:border-box;display:grid;place-content:center;text-align:center;color:#fff5d6;border:double .85cqw #ffcd77;box-shadow:0 1cqw 2cqw #12002977,inset 0 0 2cqw #16032d;border-radius:44% 44% 26% 26% / 32% 32% 22% 22%;font:900 5.7cqw/1.18 system-ui,sans-serif;white-space:nowrap;text-shadow:0 .4cqw .2cqw #170924;background:radial-gradient(ellipse,'+tone+',#101630);width:80%;left:10%;height:20%;top:'+({usa:5,japan:9.5,europe:9.5,asia:12}[region])+'%';
 for(const [s,size,color] of [['✦ '+word('Viaje com ','Voyage avec ','Reise mit ')+hero+' ✦',3.5,'#fff7da'],[game,5.6,'#ffdf91'],[count+' '+unit,4,'#fff7da']]){
  const line=document.createElement('span');line.style.cssText='color:'+color+';font-size:'+Math.min(size,119/s.length)+'cqw';line.textContent=s;panel.append(line)
 }
 art.style.setProperty('display','none','important');art.after(panel);
}
function mount(){
 document.documentElement.lang=locale;document.title=title;
 const css=document.createElement('style');
 css.textContent=`
 html:lang(${locale}) #deepTitle .papu-heading .metal{font-size:7.25cqw}
 .papu-heading .by{font-size:4.35cqw!important}
 .deep-menu button:not(.major),.muse-plaque:not(.muse-start),.sana-plaque:not(.sana-start),.rock-plaque:not(.rock-start){overflow-wrap:anywhere;white-space:normal}
 #muGiftPanel #muCardOpen,#muGiftPanel #muGiftBrag{overflow-wrap:anywhere}
 .muProduct,.muPlace,.choice span{overflow-wrap:anywhere}
 #muGiftPanel .muProduct,#muGiftPanel .muPlace{font-size:clamp(9px,2.1cqw,15px)}
 .deep-menu #deepStart small{font-size:2.45cqw}
 #deepTitle .deep-menu :is(#deepSeriesToggle,#deepOfficialToggle,#deepAbout,#deepInstall,#muGiftOpen,button[data-guide=help],button[data-guide=purchase]){font-size:clamp(8px,2.47cqw,17px)!important;line-height:1.07}
 button[id$="Fresh"] span{font-size:clamp(8px,2.38cqw,17px);overflow-wrap:anywhere;white-space:normal}
 @media(max-width:540px){.mode-row .mode-btn,button.mode-btn{white-space:normal!important;text-overflow:clip!important;line-height:1.04!important;padding-inline:1px!important;font-size:clamp(9px,2.7vw,12px)!important;overflow-wrap:anywhere}}
 @media(max-width:540px){
  .mode-row:has([data-mode=capital]) button.mode-btn[data-mode]{font-size:clamp(8.5px,2.44vw,11px)!important;letter-spacing:-.02em;line-height:1.02!important;min-height:25px}
  .mode-row button.mode-btn[data-mode]{flex:1 1 0!important;min-width:0;overflow-wrap:normal}
  .mode-row button.mode-btn[data-mode=capital]{flex-grow:1.4!important}
 }
 .mapPreferences .quizLanguageBox{font-size:12px!important}
 `;
 document.head.append(css);logo();
 const blank=window.blankShareLink;
 if(blank)window.blankShareLink=function(info){
  const a=blank(info);if(!a)return a;
  const u=new URL(a.href);
  u.searchParams.set('url',location.origin+location.pathname+'?lang='+locale);
  const {area,subject,total,misses,accuracy,time}=info;
  const msg=[game+' · '+place('Blank map')+' 🎉',translate(area||'')+' · '+translate(subject||'')+' '+total+'/'+total,place('Mistakes')+': '+misses+' · '+place('Accuracy')+': '+accuracy+'%',time?place('Time')+': '+time:'','#MapQuiz'].filter(Boolean).join('\n');
  u.searchParams.set('text',msg);a.href=u.href;a.textContent=word('Compartilhar no X','Publier sur X','Auf X teilen');return a;
 };
 const confirm=window.confirm.bind(window),alert=window.alert.bind(window);
 window.confirm=s=>confirm(translate(String(s)));window.alert=s=>alert(translate(String(s)));
 const copy=document.getElementById('mapHelpCopyField');if(copy)copy.value=routeLang();
 document.addEventListener('click',e=>{
  const a=e.target.closest('a#xShareBtn,#jpStreakShare a');
  if(!a)return;
  const u=new URL(a.href);
  if(!/^(twitter|x)\.com$/.test(u.hostname))return;
  const score=document.querySelector('#finalScore,#completeScore')?.textContent.match(/\d+\s*\/\s*\d+/)?.[0]||'';
  u.searchParams.set('url',routeLang());
  u.searchParams.set('text',title+' · '+word('Concluído!','Terminé !','Geschafft!')+' '+score+' #MapQuiz');
  a.href=u.href;
 });

 if(region==='japan'){
  const normalize=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f\s-]/g,'');
  function typed(e){
   const input=document.querySelector('.type-input');
   if(!input||input.disabled||(e.type==='click'?!e.target.closest('.type-submit'):e.target!==input||e.key!=='Enter'||e.isComposing))return;
   const raw=input.value,name=names.find(k=>normalize(place(k))===normalize(raw));
   if(name){input.value=name;queueMicrotask(()=>{if(input.value===name)input.value=raw})}
  }
  document.addEventListener('click',typed,true);document.addEventListener('keydown',typed,true);
 }
 for(const span of document.querySelectorAll('button[id$="Fresh"] span')){
  if(span.textContent.trim()==='Startover')span.textContent='Start over';
 }
 for(const w of document.querySelectorAll('.deep-menu wbr')){const parent=w.parentElement;w.remove();parent.normalize()}
 visit(document.body);
 new MutationObserver(changes=>{
  for(const m of changes){
   if(m.type==='attributes'){
    const n=m.target,key=m.attributeName;
    if(n.closest(skip))continue;
    const v=n.getAttribute(key);if(v&&translate(v)!==v)n.setAttribute(key,translate(v));
   }else if(m.type==='characterData')localize(m.target);
   else for(const node of m.addedNodes)visit(node);
  }
 }).observe(document.body,{subtree:true,childList:true,characterData:true,attributeFilter:attrs});
}
if(document.readyState==='complete')mount();else window.addEventListener('load',mount,{once:true});
})();
