/* One moderated community feed for all eight map quizzes. No changes to local progress. */
(function(root){
'use strict';
const BASE=['random','regional','silhouette','flag','reverseEasy','reverseBlock','reverseMid','reverse','weak'];
const GAMES={
 'usa-muse':{count:50,path:'usa-muse/',modes:[...BASE,'capital'],names:['ミューちゃん・全米','Mu · USA','繆・美國','缪・美国','뮤 · 미국','Mu · EE. UU.']},
 'japan-sana':{count:47,path:'japan-sana/',modes:[...BASE,'typing'],names:['サナちゃん・日本','Sana · Japan','紗奈・日本','纱奈・日本','사나 · 일본','Sana · Japón']},
 'europe-rock':{count:49,path:'europe-rock/',modes:BASE,names:['ロックちゃん・欧州','Rock · Europe','洛克・歐洲','洛克・欧洲','록 · 유럽','Rock · Europa']},
 'asia-deep':{count:30,path:'asia-deep/',modes:BASE,names:['ディープちゃん・アジア','Deep · Asia','蒂普・亞洲','蒂普・亚洲','딥 · 아시아','Deep · Asia']},
 'usa-learning':{count:50,path:'usa/',english:'usa-en/',key:'usa',modes:[...BASE,'capital'],names:['全米・学習版','USA · Learning','美國・學習版','美国・学习版','미국 · 학습판','EE. UU. · Estudio']},
 'japan-learning':{count:47,path:'japan/',english:'japan-en/',key:'japan',modes:[...BASE,'typing','capitalRandom','capitalKana','capitalReverse','capitalWeak'],names:['日本・学習版','Japan · Learning','日本・學習版','日本・学习版','일본 · 학습판','Japón · Estudio']},
 'europe-learning':{count:49,path:'europe-hybrid/',key:'europe',modes:[...BASE,'capital'],names:['欧州・学習版','Europe · Learning','歐洲・學習版','欧洲・学习版','유럽 · 학습판','Europa · Estudio']},
 'asia-learning':{count:30,path:'asia-hybrid/',key:'asia',modes:[...BASE,'capital'],names:['アジア・学習版','Asia · Learning','亞洲・學習版','亚洲・学习版','아시아 · 학습판','Asia · Estudio']}
};
const MODES={weak:['苦手問題','Weak regions','弱項複習','弱项复习','취약 지역','Repaso'],capitalWeak:['苦手県庁','Weak capitals','需複習縣廳','需复习县厅','취약 현청','Repasar capitales'],random:['ランダム','Random','隨機','随机','무작위','Aleatorio'],regional:['地域順','Region order','地區順序','地区顺序','지역 순서','Por región'],silhouette:['シルエット','Silhouette','輪廓','轮廓','실루엣','Silueta'],flag:['旗当て','Flags','旗幟','旗帜','깃발','Banderas'],capital:['州都・首都','Capitals','首府／首都','首府／首都','수도','Capitales'],typing:['漢字入力','Typing','漢字輸入','汉字输入','입력','Escribir'],capitalRandom:['県庁ランダム','Prefectural capitals','縣廳所在地','县厅所在地','현청 소재지','Capitales prefecturales'],capitalKana:['県庁50音別','Pref. capitals order','縣廳所在地順序','县厅所在地顺序','현청 순서','Capitales por orden'],capitalReverse:['県庁逆引き','Find capital','反向尋找縣廳','反向查找县厅','현청 찾기','Encontrar capital'],reverseEasy:['逆引き Lv.1','Find Lv.1','反查 Lv.1','反查 Lv.1','찾기 Lv.1','Ubicar Lv.1'],reverseBlock:['逆引き Lv.2','Find Lv.2','反查 Lv.2','反查 Lv.2','찾기 Lv.2','Ubicar Lv.2'],reverseMid:['逆引き Lv.3','Find Lv.3','反查 Lv.3','反查 Lv.3','찾기 Lv.3','Ubicar Lv.3'],reverse:['逆引き Lv.4','Find Lv.4','反查 Lv.4','反查 Lv.4','찾기 Lv.4','Ubicar Lv.4']};
const COUNTRY_NAMES={"AD":"Andorra","AE":"United Arab Emirates","AF":"Afghanistan","AG":"Antigua and Barbuda","AI":"Anguilla","AL":"Albania","AM":"Armenia","AO":"Angola","AQ":"Antarctica","AR":"Argentina","AS":"American Samoa","AT":"Austria","AU":"Australia","AW":"Aruba","AX":"Åland Islands","AZ":"Azerbaijan","BA":"Bosnia and Herzegovina","BB":"Barbados","BD":"Bangladesh","BE":"Belgium","BF":"Burkina Faso","BG":"Bulgaria","BH":"Bahrain","BI":"Burundi","BJ":"Benin","BL":"Saint Barthélemy","BM":"Bermuda","BN":"Brunei Darussalam","BO":"Bolivia, Plurinational State of","BQ":"Bonaire, Sint Eustatius and Saba","BR":"Brazil","BS":"Bahamas","BT":"Bhutan","BV":"Bouvet Island","BW":"Botswana","BY":"Belarus","BZ":"Belize","CA":"Canada","CC":"Cocos (Keeling) Islands","CD":"Congo, The Democratic Republic of the","CF":"Central African Republic","CG":"Congo","CH":"Switzerland","CI":"Côte d'Ivoire","CK":"Cook Islands","CL":"Chile","CM":"Cameroon","CN":"China","CO":"Colombia","CR":"Costa Rica","CU":"Cuba","CV":"Cabo Verde","CW":"Curaçao","CX":"Christmas Island","CY":"Cyprus","CZ":"Czechia","DE":"Germany","DJ":"Djibouti","DK":"Denmark","DM":"Dominica","DO":"Dominican Republic","DZ":"Algeria","EC":"Ecuador","EE":"Estonia","EG":"Egypt","EH":"Western Sahara","ER":"Eritrea","ES":"Spain","ET":"Ethiopia","FI":"Finland","FJ":"Fiji","FK":"Falkland Islands (Malvinas)","FM":"Micronesia, Federated States of","FO":"Faroe Islands","FR":"France","GA":"Gabon","GB":"United Kingdom","GD":"Grenada","GE":"Georgia","GF":"French Guiana","GG":"Guernsey","GH":"Ghana","GI":"Gibraltar","GL":"Greenland","GM":"Gambia","GN":"Guinea","GP":"Guadeloupe","GQ":"Equatorial Guinea","GR":"Greece","GS":"South Georgia and the South Sandwich Islands","GT":"Guatemala","GU":"Guam","GW":"Guinea-Bissau","GY":"Guyana","HK":"Hong Kong","HM":"Heard Island and McDonald Islands","HN":"Honduras","HR":"Croatia","HT":"Haiti","HU":"Hungary","ID":"Indonesia","IE":"Ireland","IL":"Israel","IM":"Isle of Man","IN":"India","IO":"British Indian Ocean Territory","IQ":"Iraq","IR":"Iran, Islamic Republic of","IS":"Iceland","IT":"Italy","JE":"Jersey","JM":"Jamaica","JO":"Jordan","JP":"Japan","KE":"Kenya","KG":"Kyrgyzstan","KH":"Cambodia","KI":"Kiribati","KM":"Comoros","KN":"Saint Kitts and Nevis","KP":"Korea, Democratic People's Republic of","KR":"Korea, Republic of","KW":"Kuwait","KY":"Cayman Islands","KZ":"Kazakhstan","LA":"Lao People's Democratic Republic","LB":"Lebanon","LC":"Saint Lucia","LI":"Liechtenstein","LK":"Sri Lanka","LR":"Liberia","LS":"Lesotho","LT":"Lithuania","LU":"Luxembourg","LV":"Latvia","LY":"Libya","MA":"Morocco","MC":"Monaco","MD":"Moldova, Republic of","ME":"Montenegro","MF":"Saint Martin (French part)","MG":"Madagascar","MH":"Marshall Islands","MK":"North Macedonia","ML":"Mali","MM":"Myanmar","MN":"Mongolia","MO":"Macao","MP":"Northern Mariana Islands","MQ":"Martinique","MR":"Mauritania","MS":"Montserrat","MT":"Malta","MU":"Mauritius","MV":"Maldives","MW":"Malawi","MX":"Mexico","MY":"Malaysia","MZ":"Mozambique","NA":"Namibia","NC":"New Caledonia","NE":"Niger","NF":"Norfolk Island","NG":"Nigeria","NI":"Nicaragua","NL":"Netherlands","NO":"Norway","NP":"Nepal","NR":"Nauru","NU":"Niue","NZ":"New Zealand","OM":"Oman","PA":"Panama","PE":"Peru","PF":"French Polynesia","PG":"Papua New Guinea","PH":"Philippines","PK":"Pakistan","PL":"Poland","PM":"Saint Pierre and Miquelon","PN":"Pitcairn","PR":"Puerto Rico","PS":"Palestine, State of","PT":"Portugal","PW":"Palau","PY":"Paraguay","QA":"Qatar","RE":"Réunion","RO":"Romania","RS":"Serbia","RU":"Russian Federation","RW":"Rwanda","SA":"Saudi Arabia","SB":"Solomon Islands","SC":"Seychelles","SD":"Sudan","SE":"Sweden","SG":"Singapore","SH":"Saint Helena, Ascension and Tristan da Cunha","SI":"Slovenia","SJ":"Svalbard and Jan Mayen","SK":"Slovakia","SL":"Sierra Leone","SM":"San Marino","SN":"Senegal","SO":"Somalia","SR":"Suriname","SS":"South Sudan","ST":"Sao Tome and Principe","SV":"El Salvador","SX":"Sint Maarten (Dutch part)","SY":"Syrian Arab Republic","SZ":"Eswatini","TC":"Turks and Caicos Islands","TD":"Chad","TF":"French Southern Territories","TG":"Togo","TH":"Thailand","TJ":"Tajikistan","TK":"Tokelau","TL":"Timor-Leste","TM":"Turkmenistan","TN":"Tunisia","TO":"Tonga","TR":"Türkiye","TT":"Trinidad and Tobago","TV":"Tuvalu","TW":"Taiwan, Province of China","TZ":"Tanzania, United Republic of","UA":"Ukraine","UG":"Uganda","UM":"United States Minor Outlying Islands","US":"United States","UY":"Uruguay","UZ":"Uzbekistan","VA":"Holy See (Vatican City State)","VC":"Saint Vincent and the Grenadines","VE":"Venezuela, Bolivarian Republic of","VG":"Virgin Islands, British","VI":"Virgin Islands, U.S.","VN":"Viet Nam","VU":"Vanuatu","WF":"Wallis and Futuna","WS":"Samoa","YE":"Yemen","YT":"Mayotte","ZA":"South Africa","ZM":"Zambia","ZW":"Zimbabwe"};
const WORDS={
 title:['みんなのプレイ記録','Community play records','大家的遊玩紀錄','大家的游玩记录','모두의 플레이 기록','Registros de la comunidad'],
 common:['全8作品共通','All 8 games','8款作品共用','8款作品共用','8개 작품 공통','8 juegos conectados'],
 play:['プレイ記録','Play records','遊玩紀錄','游玩记录','플레이 기록','Registro de juego'],
 study:['学習記録','Learning records','學習紀錄','学习记录','학습 기록','Registro de estudio'],
 mastery:['習熟度マップ','Mastery map','熟練度地圖','熟练度地图','숙련도 지도','Mapa de dominio'],
 open:['みんなの記録','Shared records','共享紀錄','共享记录','공유 기록','Registros compartidos'],
 share:['🌏 記録を共有する','🌏 Share my record','🌏 分享遊玩紀錄','🌏 分享游玩记录','🌏 기록 공유','🌏 Compartir registro'],
 list:['みんなの記録','Community records','大家的紀錄','大家的记录','모두의 기록','Registros'],
 post:['記録・コメントを残す','Leave a record','留下紀錄','留下记录','기록·댓글 남기기','Dejar un registro'],
 all:['全作品','All games','所有作品','所有作品','모든 작품','Todos los juegos'],
 allMode:['すべてのモード','All modes','所有模式','所有模式','모든 모드','Todos los modos'],
 game:['作品','Game','作品','作品','작품','Juego'],
 mode:['モード・レベル','Mode / level','模式／等級','模式／等级','모드 / 레벨','Modo / nivel'],
 refresh:['更新','Refresh','更新','更新','새로고침','Actualizar'],
 banner:['投稿はすぐに公開されます。','Your post appears immediately.','投稿後立即公開。','投稿后立即公开。','게시물은 즉시 공개됩니다.','Tu publicación se muestra de inmediato.'],
 empty:['まだ公開された記録はありません。','No public records yet.','目前沒有公開紀錄。','目前没有公开记录。','공개된 기록이 아직 없습니다.','Aún no hay registros públicos.'],
 loading:['読み込み中…','Loading…','讀取中…','读取中…','불러오는 중…','Cargando…'],
 country:['国・地域（任意）','Country / region (optional)','國家／地區（選填）','国家／地区（选填）','국가 / 지역 (선택)','País / región (opcional)'],
 unspecified:['未選択','Not specified','未選擇','未选择','선택 안 함','Sin especificar'],
 nickname:['ニックネーム（任意・16文字）','Nickname (optional, 16 characters)','暱稱（選填，16字）','昵称（选填，16字）','닉네임 (선택, 16자)','Apodo (opcional, 16 caracteres)'],
 anon:['旅人','Traveler','旅人','旅人','여행자','Viajero'],
 comment:['ひとこと（任意・80文字）','Comment (optional, 80 characters)','留言（選填，80字）','留言（选填，80字）','댓글 (선택, 80자)','Comentario (opcional, 80 caracteres)'],
 safety:['本名、住所、学校名、連絡先、SNS IDなどの個人情報は書かないでください。','Do not include real names, addresses, school names, contacts or social handles.','請勿輸入真實姓名、地址、學校名稱、聯絡方式或社群帳號。','请勿输入真实姓名、地址、学校名称、联系方式或社交账号。','실명, 주소, 학교, 연락처, SNS 계정 등 개인정보를 입력하지 마세요.','No incluyas nombres reales, direcciones, escuelas ni contactos.'],
 consent:['この記録とコメントを他のプレイヤーに公開することに同意します。','I agree to publish this record and comment for other players to see.','我同意向其他玩家公開此紀錄及留言。','我同意向其他玩家公开此记录及留言。','다른 플레이어에게 이 기록과 댓글을 공개하는 데 동의합니다.','Acepto publicar este registro y comentario.'],
 submit:['記録を送信する','Submit record','送出紀錄','提交记录','기록 보내기','Enviar registro'],
 pending:['投稿しました！みんなの記録に公開されました。','Posted! Your record is now public.','投稿成功！已公開至大家的紀錄。','投稿成功！已公开至大家的记录。','게시 완료! 모두의 기록에 공개되었습니다.','¡Publicado! Tu registro ya es público.'],
 previous:['10問以上回答すると、途中でも記録・コメントを共有できます。','Answer at least 10 questions to share your record and comment, even before finishing.','作答至少10題，即使尚未完成，也可以分享紀錄及留言。','作答至少10题，即使尚未完成，也可以分享记录及留言。','10문제 이상 답하면 완료 전에도 기록과 댓글을 공유할 수 있습니다.','Responde al menos 10 preguntas para compartir tu registro y comentario, aun sin terminar.'],
 error:['通信できませんでした。時間を置いて再度お試しください。','Connection failed. Try again later.','無法連線，請稍後再試。','无法连接，请稍后再试。','연결에 실패했습니다. 잠시 후 다시 시도하세요.','Error de conexión. Inténtalo más tarde.'],
 duplicate:['このプレイ記録は送信済みです。','This play record has already been submitted.','這次遊玩紀錄已送出。','这次游玩记录已提交。','이미 제출한 기록입니다.','Este registro ya fue enviado.'],
 invalid:['入力内容を確認してください。リンク・連絡先などは投稿できません。','Check your input. Links and contact details are not allowed.','請確認輸入內容，不可包含連結或聯絡方式。','请确认输入内容，不可包含链接或联系方式。','입력 내용을 확인하세요. 링크와 연락처는 허용되지 않습니다.','Revisa el texto; no se permiten enlaces ni contactos.'],
 limit:['投稿が集中しています。時間を置いて再度お試しください。','Too many submissions. Try again later.','投稿較多，請稍後再試。','投稿较多，请稍后再试。','잠시 후 다시 시도하세요.','Demasiados envíos. Inténtalo más tarde.'],
 close:['閉じる','Close','關閉','关闭','닫기','Cerrar'],
 unverified:['プレイ記録は自己申告です。','Play records are self-reported.','遊玩紀錄為自行申報。','游玩记录为自行申报。','플레이 기록은 자체 보고입니다.','Los registros son autodeclarados.'],
 back:['一覧に戻る','Back to records','返回列表','返回列表','목록으로','Volver'],
 clear:['クリア','Completed','完成','完成','완료','Completado'],
 ongoing:['途中','In progress','進行中','进行中','진행 중','En curso'],
 responses:['回答数','Answers','作答數','作答数','응답 수','Respuestas'],
 latest:['最新のコメント','Latest comment','最新留言','最新留言','최신 댓글','Último comentario'],
 latestRecord:['最新の記録','Latest record','最新紀錄','最新记录','최신 기록','Último registro'],
 medal:['金メダル','gold medals','金牌','金牌','금메달','medallas'],
 run:['共有するプレイ記録','Record to share','分享的遊玩紀錄','分享的游玩记录','공유할 플레이 기록','Registro para compartir']
};
const locales=['ja','en','zh-TW','zh-CN','ko','es'], apiLang=['ja','en','tw','cn','ko','es'];
const aliases={'usa':'usa-learning','usa-en':'usa-learning','japan':'japan-learning','japan-en':'japan-learning','europe-hybrid':'europe-learning','asia-hybrid':'asia-learning'};
const normalize=m=>m==='regionOrder'?'regional':m;
const number=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
const validGame=g=>Object.prototype.hasOwnProperty.call(GAMES,g);
const str=v=>typeof v==='string'?v:'';
const clean=v=>str(v).trim().normalize('NFC');
const safe=s=>!(/(?:https?:|www\.|[\w.%+\-]+@[\w.\-]+\.[a-z]{2,}|(?:\+?\d[\s()\-]*){7,}|[<>]|[\u0000-\u001f\u007f])/iu.test(s));
const accuracy=r=>Math.round(100*r.correct/(r.correct+r.wrong));
const weakMode=m=>m==='weak'||m==='capitalWeak';
const validScore=(r,g)=>!!(r&&validGame(g)&&GAMES[g].modes.includes(normalize(r.mode))&&number(r.total,1,GAMES[g].count)&&number(r.answered,0,r.total)&&number(r.correct,0,weakMode(r.mode)?5000:r.answered)&&number(r.wrong,0,5000)&&r.correct+r.wrong>=10&&r.answered<=r.correct+r.wrong&&typeof r.done==='boolean'&&(!r.done||r.answered===r.total)&&number(r.ms,0,86400000));
const eligible=(r,g)=>validScore(r,g)&&r.partial!==true&&/^[a-zA-Z0-9_-]{6,60}$/.test(str(r.id));
function locale(){const q=new URLSearchParams(root.location?.search||'').get('lang')||root.document?.documentElement.lang||'';if(/^zh/i.test(q))return /CN|Hans/i.test(q)?3:2;if(/^(ko|es|en)/i.test(q))return /^ko/i.test(q)?4:/^es/i.test(q)?5:1;return /(?:-en\/|\/en\.html$)/.test(root.location?.pathname||'')?1:0;}
if(typeof module!=='undefined'&&module.exports)module.exports={GAMES,eligible,normalize,accuracy,locale};
if(!root.document||root.QuizShared)return;
const doc=root.document,path=root.location.pathname.split('/')[1],game=aliases[path]||path;if(!validGame(game))return;
const cfg=GAMES[game],isLearning=!!cfg.key;
const api='https://reaiafryaxuhdvuoqezn.supabase.co/functions/v1/muse-shared-play',headers={apikey:'sb_publishable_hE5GmxTrSVFB_UCbMrHqiA_1XhJBp-t',Accept:'application/json'};
const T=k=>WORDS[k][locale()]||WORDS[k][0],N=g=>GAMES[g].names[locale()],M=m=>MODES[m]?.[locale()]||m;
const validCountry=c=>typeof c==='string'&&Object.prototype.hasOwnProperty.call(COUNTRY_NAMES,c);
let countryDisplay;
function countryName(c){if(!validCountry(c))return '';try{if(!countryDisplay||countryDisplay.lang!==locale())countryDisplay={lang:locale(),display:new Intl.DisplayNames([locales[locale()]],{type:'region'})};return countryDisplay.display.of(c)||COUNTRY_NAMES[c];}catch{return COUNTRY_NAMES[c];}}
const countryFlag=c=>validCountry(c)?String.fromCodePoint(...Array.from(c,ch=>ch.charCodeAt(0)+127397)):'';
const countryLabel=c=>validCountry(c)?countryFlag(c)+' '+countryName(c):'';
const key=cfg.key?'learning_records_'+cfg.key+'_v1':game+'.play-history.v1';
const oldSent='usa-muse.share-pilot.sent.v1',sentKey='quiz-shared.sent.v2.'+game,clientKey='usa-muse.shared-client.v1',mem={};
const read=(k,f)=>{try{return JSON.parse(root.localStorage.getItem(k)||'null')??mem[k]??f;}catch{return mem[k]??f;}};
const save=(k,v)=>{mem[k]=v;try{root.localStorage.setItem(k,JSON.stringify(v));}catch{}};
const rows=()=>Object.values(read(key,{}).history||{}).flat().filter(x=>x&&typeof x==='object').sort((a,b)=>Number(b.updated||0)-Number(a.updated||0));
const latest=()=>rows().find(r=>eligible(r,game))||null;
const medals=()=>Math.min(12,Object.values(read(key,{})[isLearning?'learningMedals':'badges']||{}).filter(Boolean).length);
const submitted=r=>r&&(read(sentKey,[]).includes(r.id)||(game==='usa-muse'&&read(oldSent,[]).includes(r.id)));
function mark(r){save(sentKey,[r.id,...read(sentKey,[])].slice(0,200));}
function clientId(){let id=read(clientKey,null);if(typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id))return id;id=root.crypto.randomUUID();save(clientKey,id);return id;}
function url(g){let c=GAMES[g],lang=locale();return '/'+(lang===1?c.english||c.path+'en.html':c.path)+(lang>1?'?lang='+locales[lang]:'');}
function publicRow(r){return r&&validScore({...r,answered:r.answered??r.total,done:r.done??true},r.game)&&number(r.medals,0,12);}
async function get(g='all',mode='all'){const u=new URL(api);u.searchParams.set('game',g);u.searchParams.set('mode',mode);let r=await fetch(u,{headers,credentials:'omit',cache:'no-store'});if(!r.ok)throw Error('error');let d=await r.json();return (Array.isArray(d.records)?d.records:[]).filter(publicRow).map(r=>({...r,answered:r.answered??r.total,done:r.done??true}));}
async function post(r,nick,comment,countryCode){const p={id:r.id,game,mode:normalize(r.mode),total:r.total,answered:r.answered,correct:r.correct,wrong:r.wrong,ms:r.ms,done:r.done,partial:false,medals:medals(),nickname:nick,comment,country:validCountry(countryCode)?countryCode:null,consent:true,language:apiLang[locale()],client_id:clientId()};const res=await fetch(api,{method:'POST',headers:{...headers,'Content-Type':'application/json'},credentials:'omit',body:JSON.stringify(p)});if(!res.ok)throw Error(res.status===409?'duplicate':res.status===400?'invalid':res.status===429?'limit':'error');const data=await res.json();if(!['pending','published'].includes(data.status))throw Error('error');}
const el=(tag,cls,txt)=>{let x=doc.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x;};
const button=(txt,fn,cls='mu-share-btn')=>{let b=el('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b;};
const duration=ms=>{let s=Math.round(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
const date=s=>{try{return new Intl.DateTimeFormat(locales[locale()],{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date(s));}catch{return '';}};
let dialog,banner,listView,formView,list,gameFilter,modeFilter,listTab,postTab,score,nick,country,comment,consent,submit,status,countText,active,origin,busy=false,seq=0;
function card(r){let box=el('article','mu-share-card'),top=el('div','mu-share-card-top'),name=clean(r.nickname)||T('anon'),av=el('span','mu-share-avatar',countryFlag(r.country)||'🌐'),meta=el('div','mu-share-meta');av.style.fontSize='22px';av.setAttribute('aria-hidden','true');av.title=countryName(r.country)||T('unspecified');meta.append(el('div','mu-share-name',name+(countryName(r.country)?' · '+countryName(r.country):'')),el('div','mu-share-date',date(r.created_at)));top.append(av,meta,el('strong','mu-share-card-score',accuracy(r)+'%'));let link=el('a','qs-game-link',N(r.game));link.href=url(r.game);let tags=el('div','mu-share-tags');for(const t of [M(r.mode),r.answered+'/'+r.total+' '+T(r.done?'clear':'ongoing'),T('responses')+' '+(r.correct+r.wrong),duration(r.ms),'🏅 '+r.medals+' '+T('medal')])tags.append(el('span','',t));box.append(top,link,tags);if(r.comment)box.append(el('p','mu-share-comment',r.comment));return box;}
function modeOptions(){let g=gameFilter.value,prior=modeFilter.value;modeFilter.replaceChildren();for(const m of ['all',...(g==='all'?Object.keys(MODES):GAMES[g].modes)]){let o=el('option','',m==='all'?T('allMode'):M(m));o.value=m;modeFilter.append(o);}if([...modeFilter.options].some(o=>o.value===prior))modeFilter.value=prior;}
async function refresh(){let n=++seq;list.replaceChildren(el('div','mu-share-empty',T('loading')));try{let items=await get(gameFilter.value,modeFilter.value);if(n!==seq)return;list.replaceChildren(...items.map(card));if(!items.length)list.append(el('div','mu-share-empty',T('empty')));}catch{if(n===seq)list.replaceChildren(el('div','mu-share-empty',T('error')));}}
function enable(){submit.disabled=busy||!eligible(active,game)||submitted(active)||!consent.checked;}
function view(which){let f=which==='form';if(f&&banner)banner.textContent=T('banner');listView.hidden=f;formView.hidden=!f;listTab.setAttribute('aria-pressed',String(!f));postTab.setAttribute('aria-pressed',String(f));if(f){score.replaceChildren();if(active&&eligible(active,game))score.append(el('span','',N(game)+' · '+M(normalize(active.mode))),el('strong','mu-share-big',active.answered+'/'+active.total+' · '+accuracy(active)+'%'),el('span','',T(active.done?'clear':'ongoing')+' · '+T('responses')+' '+(active.correct+active.wrong)+' · '+duration(active.ms)+'　🏅 '+medals()));else score.append(el('span','',T('previous')));status.textContent=submitted(active)?T('duplicate'):'';enable();}else refresh();}
function field(a,b){let l=el('label','mu-share-field');l.append(el('span','',a),b);return l;}
function build(){if(dialog)return;
 dialog=el('dialog');dialog.id='muSharedDialog';dialog.setAttribute('aria-label',T('title'));
 const inner=el('div','mu-share-inner'),head=el('header','mu-share-head'),heading=el('div');heading.append(el('h2','',T('title')),el('p','',T('common')));let close=button('×',()=>dialog.close(),'');close.id='muSharedClose';close.setAttribute('aria-label',T('close'));head.append(heading,close);
 const scroll=el('div','mu-share-scroll'),actions=el('div','mu-share-actions');listTab=button(T('list'),()=>view('list'));postTab=button(T('post'),()=>{active=latest();view('form');});actions.append(listTab,postTab);
 listView=el('section','mu-share-view');const filters=el('div','qs-filters');gameFilter=el('select');for(const g of ['all',...Object.keys(GAMES)]){let o=el('option','',g==='all'?T('all'):N(g));o.value=g;gameFilter.append(o);}modeFilter=el('select');modeOptions();gameFilter.onchange=()=>{modeOptions();refresh();};modeFilter.onchange=refresh;filters.append(field(T('game'),gameFilter),field(T('mode'),modeFilter));list=el('div','mu-share-list');list.setAttribute('aria-live','polite');listView.append(filters,button(T('refresh'),refresh,'mu-share-btn qs-refresh'),list,el('p','mu-share-small',T('unverified')));
 formView=el('section','mu-share-view');let form=el('form','mu-share-form');score=el('div','mu-share-scorebox');nick=el('input');nick.type='text';nick.maxLength=16;nick.autocomplete='off';country=el('select');country.id='muSharedCountry';const unspecified=el('option','',T('unspecified'));unspecified.value='';country.append(unspecified);for(const c of Object.keys(COUNTRY_NAMES).sort((a,b)=>countryName(a).localeCompare(countryName(b),locales[locale()]))){const o=el('option','',countryLabel(c));o.value=c;country.append(o);}comment=el('textarea');comment.rows=3;comment.maxLength=80;countText=el('div','mu-share-count','0 / 80');comment.oninput=()=>countText.textContent=Array.from(comment.value).length+' / 80';consent=el('input');consent.type='checkbox';consent.onchange=enable;let c=el('label','mu-share-consent');c.append(consent,el('span','',T('consent')));submit=el('button','mu-share-btn primary',T('submit'));submit.type='submit';status=el('div','mu-share-status');status.setAttribute('role','status');form.append(score,field(T('nickname'),nick),field(T('country'),country),field(T('comment'),comment),countText,el('p','mu-share-safety',T('safety')),c,submit,status);
 form.onsubmit=async e=>{e.preventDefault();if(busy||!eligible(active,game)||submitted(active)||!consent.checked)return;let n=clean(nick.value),m=clean(comment.value);if(Array.from(n).length>16||Array.from(m).length>80||!safe(n)||!safe(m)){status.textContent=T('invalid');return;}busy=true;enable();try{await post(active,n,m,country.value);mark(active);status.textContent=T('pending');nick.value='';country.value='';comment.value='';countText.textContent='0 / 80';consent.checked=false;gameFilter.value='all';modeOptions();modeFilter.value='all';banner.textContent=T('pending');view('list');}catch(e){if(e.message==='duplicate')mark(active);status.textContent=T(WORDS[e.message]?e.message:'error');}finally{busy=false;enable();}};
 formView.append(form,button(T('back'),()=>view('list')));banner=el('div','mu-share-banner',T('banner'));banner.setAttribute('aria-live','polite');scroll.append(banner,actions,listView,formView);inner.append(head,scroll);dialog.append(inner);doc.body.append(dialog);
 dialog.addEventListener('close',()=>{const d=origin;origin=null;if(d?.isConnected&&!d.open)d.showModal();});
}
function open(which='list',record=null,from=null){build();active=eligible(record,game)?record:latest();origin=from;nick.value='';country.value='';comment.value='';countText.textContent='0 / 80';consent.checked=false;gameFilter.value='all';modeOptions();modeFilter.value='all';if(!dialog.open)dialog.showModal();view(which);}
let observed=null,clearButton,titleObserved=null;
function labelTitle(){
 const b=doc.querySelector(isLearning?'.lr-title-button':game==='usa-muse'?'#musePlayRecordBtn':'#quizPlayRecordBtn');
 if(!b)return false;
 const words=[T(isLearning?'study':'play'),T('mastery'),T('open')];
 if(!b.querySelector('.qs-title-three-lines')){
  const wrap=el('span','qs-title-three-lines');for(const word of words)wrap.append(el('span','',word));b.replaceChildren(wrap);b.classList.add('qs-three-line-button');
 }
 if(b!==titleObserved){titleObserved=b;new MutationObserver(()=>labelTitle()).observe(b,{childList:true});}
 return true;
}
function updateClear(){if(!clearButton)return;let r=rows()[0];clearButton.hidden=!(eligible(r,game)&&r.done);}
function mount(){labelTitle();const rd=doc.getElementById(isLearning?'learningRecordDialog':game==='usa-muse'?'museRecordDialog':'quizRecordDialog');const tabs=rd?.querySelector(isLearning?'.lr-tabs':'.record-tabs');if(tabs&&!tabs.querySelector('#muSharedOpen')){const b=button(T('open'),()=>{rd.close();open('list',null,rd);},'');b.id='muSharedOpen';tabs.classList.add('qs-has-shared');tabs.append(b);}if(isLearning&&rd&&rd!==observed){observed=rd;new MutationObserver(mount).observe(rd,{childList:true});}
 const cc=doc.getElementById('completeCard');if(cc&&!doc.getElementById('muShareClear')){clearButton=button(T('share'),()=>open('form',rows()[0]),'');clearButton.id='muShareClear';clearButton.hidden=true;const anchor=cc.querySelector('.restart-row')||cc.firstElementChild;if(anchor)anchor.after(clearButton);else cc.append(clearButton);updateClear();}
}
function init(){mount();if(!labelTitle()){const observer=new MutationObserver(()=>{if(labelTitle())observer.disconnect();});observer.observe(doc.body,{childList:true,subtree:true});}doc.addEventListener('click',e=>{if(e.target.closest?.('.lr-title-button,.lr-tabs button'))setTimeout(mount,0);},true);
 if(isLearning){const h=root.mainRecords;if(h&&typeof h.set==='function'){const orig=h.set;h.set=function(name,value){const r=orig.apply(this,arguments);if(name==='state')try{updateClear();}catch{}return r;};}}
 else{const h=game==='usa-muse'?root.MusePlayHistory:root.QuizPlayHistory;if(h&&typeof h.answer==='function'){const orig=h.answer;h.answer=function(){const r=orig.apply(this,arguments);try{updateClear();}catch{}return r;};}setupTitle();}
}
function setupTitle(){const names={'usa-muse':'#museTitle .muse-splash','japan-sana':'#sanaTitle .sana-splash','europe-rock':'#rockTitle .rock-splash','asia-deep':'#deepTitle .deep-art'};const art=doc.querySelector(names[game]),title=art?.parentElement;if(!art||!title)return;
 const teaser=button('',()=>open('list'),'qs-title-latest');teaser.hidden=true;const pos=root.TB_CONFIG?.friendBox||{left:'24%',top:'78%',width:'41%'};teaser.style.left=pos.left;teaser.style.top=pos.top;teaser.style.width=pos.width;art.append(teaser);
 let current=null,loaded=0,fetching=false,showUntil=0,nextShow=Date.now()+12000,wasGift=false;
 async function update(){if(fetching)return;fetching=true;loaded=Date.now();try{let data=await get();current=data.find(r=>clean(r.comment))||data[0]||null;if(current){teaser.replaceChildren(el('strong','',T(current.comment?'latest':'latestRecord')),el('span','qs-latest-name',(countryFlag(current.country)?countryFlag(current.country)+' ':'')+(clean(current.nickname)||T('anon'))+' · '+N(current.game)),el('span','qs-latest-comment',clean(current.comment)||(current.answered+'/'+current.total+' · '+T(current.done?'clear':'ongoing')+' · '+accuracy(current)+'%')));}}catch{current=null;}finally{fetching=false;}}
 function tick(){const now=Date.now(),visible=!title.hidden&&title.getClientRects().length>0&&!doc.hidden;const gift=!!art.querySelector('#tbFriend.in,#deepFriend.in,.tb-gift-tip,.deep-gift-tip')||[...art.querySelectorAll('.tb-gift,.deep-gift')].some(e=>e.getAnimations?.().some(a=>a.playState==='running'));if(!visible||gift){teaser.hidden=true;showUntil=0;if(gift||wasGift)nextShow=now+1800;wasGift=gift;return;}if(now-loaded>300000)update();if(wasGift){nextShow=now+1800;wasGift=false;}if(!current){teaser.hidden=true;return;}if(now>=nextShow&&now>=showUntil){showUntil=now+6500;nextShow=now+35000;}teaser.hidden=now>=showUntil;}
 setInterval(tick,1000);tick();}
root.QuizShared={open,latest,eligible,game};
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window!=='undefined'?window:globalThis);



