/* One moderated community feed for all nine map quizzes. No changes to local progress. */
(function(root){
'use strict';
const BASE=['random','regional','silhouette','flag','reverseEasy','reverseBlock','reverseMid','reverse','weak'];
const GAMES={
 'south-america-papu':{count:13,path:'south-america-papu/',modes:BASE,names:['パプちゃん・南米','Papu · South America','帕普・南美洲','帕普・南美洲','파푸 · 남미','Papu · Sudamérica']},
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
 common:['全9作品共通','All 9 games','9款作品共用','9款作品共用','9개 작품 공통','9 juegos conectados'],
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
 consent:['この記録とコメントを他のプレイヤーに公開することに同意します。','I agree to publish this record and comment for other players to see.','我同意向其他玩家公開此紀錄及留言。','我同意向其他玩家公开此记录及留言。','다른 플레이어에게 이 기록과 댓글을 공개하는 데 동의합니다.','Acepto publicar este registro y comentario.'],
 submit:['記録を送信する','Submit record','送出紀錄','提交记录','기록 보내기','Enviar registro'],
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
Object.assign(WORDS,{"gift":["お土産自慢","Share a souvenir","炫耀伴手禮","炫耀伴手礼","기념품 자랑","Compartir recuerdo"],"rareGift":["レアお土産","Rare souvenir","稀有伴手禮","稀有伴手礼","희귀 기념품","Recuerdo raro"],"normalGift":["通常のお土産","Souvenir","一般伴手禮","普通伴手礼","기념품","Recuerdo"],"type":["投稿の種類","Post type","貼文類型","帖子类型","게시물 종류","Tipo"],"allTypes":["すべての投稿","All posts","所有貼文","所有帖子","모든 게시물","Todas"],"recordType":["プレイ記録","Play records","遊玩紀錄","游玩记录","플레이 기록","Registros"],"giftType":["お土産自慢","Souvenir posts","伴手禮分享","伴手礼分享","기념품 자랑","Recuerdos"],"rareType":["レアお土産","Rare souvenirs","稀有伴手禮","稀有伴手礼","희귀 기념품","Recuerdos raros"],"chooseGift":["自慢するお土産","Souvenir to share","選擇伴手禮","选择伴手礼","자랑할 기념품","Recuerdo para compartir"],"noGifts":["お土産を回収すると、ここから自慢できます。","Collect a souvenir to share it here.","收集伴手禮後即可分享。","收集伴手礼后即可分享。","기념품을 모으면 공유할 수 있어요.","Recoge un recuerdo para compartirlo."],"allSent":["獲得済みのお土産はすべて投稿済みです。","All collected souvenirs have already been shared.","已分享所有收集到的伴手禮。","已分享所有收集到的伴手礼。","모은 기념품을 모두 공유했어요.","Ya compartiste todos tus recuerdos."],"giftDuplicate":["このお土産は投稿済みです。","This souvenir has already been shared.","此伴手禮已分享。","此伴手礼已分享。","이미 공유한 기념품입니다.","Ya compartiste este recuerdo."],"giftConsent":["このお土産とコメントを他のプレイヤーに公開することに同意します。","I agree to share this souvenir and comment publicly.","我同意公開分享此伴手禮及留言。","我同意公开分享此伴手礼及留言。","이 기념품과 댓글의 공개에 동의합니다.","Acepto compartir este recuerdo y comentario públicamente."],"giftSubmit":["お土産自慢を投稿する","Share souvenir","分享伴手禮","分享伴手礼","기념품 공유","Compartir recuerdo"],"newGift":["最新のお土産自慢","Latest souvenir post","最新伴手禮分享","最新伴手礼分享","최신 기념품 자랑","Último recuerdo compartido"],"fromGift":["贈り主","From","送禮者","送礼者","보낸 친구","De"],"giftUnverified":["プレイ記録・お土産の獲得状況は自己申告です。","Play records and souvenir collections are self-reported.","遊玩紀錄及伴手禮收藏為自行申報。","游玩记录及伴手礼收藏为自行申报。","플레이 기록과 기념품 수집은 자체 보고입니다.","Los registros y recuerdos son autodeclarados."]});
const locales=['ja','en','zh-TW','zh-CN','ko','es'], apiLang=['ja','en','tw','cn','ko','es'];
const aliases={'usa':'usa-learning','usa-en':'usa-learning','japan':'japan-learning','japan-en':'japan-learning','europe-hybrid':'europe-learning','asia-hybrid':'asia-learning'};
const normalize=m=>m==='regionOrder'?'regional':m;
const number=(v,a,b)=>Number.isInteger(v)&&v>=a&&v<=b;
const validGame=g=>Object.prototype.hasOwnProperty.call(GAMES,g);
const str=v=>typeof v==='string'?v:'';
const clean=v=>str(v).trim().normalize('NFC');
const safe=s=>!/[<>\u0000-\u001f\u007f]/u.test(s);
const postingText={
 ja:['本名・住所・学校名・連絡先・SNS ID、外部サイトへの誘導、解除コードは書かないでください。','投稿を受け付けました。'],
 en:['Do not post real names, addresses, schools, contact details, social handles, external links or unlock codes.','Post received.'],
 'zh-TW':['請勿填寫真實姓名、地址、學校、聯絡方式、社群帳號、外部連結或解鎖碼。','已收到你的投稿。'],
 'zh-CN':['请勿填写真实姓名、地址、学校、联系方式、社交账号、外部链接或解锁码。','已收到你的投稿。'],
 ko:['실명, 주소, 학교명, 연락처, SNS 아이디, 외부 링크, 잠금 해제 코드는 올리지 마세요.','게시글을 접수했습니다.'],
 es:['No publiques nombres reales, direcciones, centros escolares, datos de contacto, cuentas de redes sociales, enlaces externos ni códigos de desbloqueo.','Hemos recibido tu publicación.'],
 'pt-BR':['Não publique nomes reais, endereços, escolas, contatos, perfis de redes sociais, links externos ou códigos de desbloqueio.','Recebemos sua publicação.'],
 fr:['Ne publiez pas de nom réel, d’adresse, de nom d’école, de coordonnées, de pseudo sur les réseaux sociaux, de lien externe ou de code de déverrouillage.','Votre message a bien été reçu.'],
 de:['Bitte keine echten Namen, Adressen, Schulnamen, Kontaktdaten, Social-Media-Profile, externen Links oder Freischaltcodes posten.','Dein Beitrag ist eingegangen.'],
 it:['Non pubblicare nomi reali, indirizzi, nomi di scuole, contatti, profili social, link esterni o codici di sblocco.','Abbiamo ricevuto il tuo messaggio.'],
 id:['Jangan bagikan nama asli, alamat, nama sekolah, kontak, akun media sosial, tautan eksternal, atau kode buka kunci.','Kirimanmu sudah diterima.'],
 vi:['Không đăng tên thật, địa chỉ, tên trường, thông tin liên hệ, tài khoản mạng xã hội, liên kết ngoài hoặc mã mở khóa.','Đã nhận bài đăng của bạn.']
};
function postingLabel(index){
 const l=new URLSearchParams(root.location.search).get('lang')||root.QuizLocale?.locale||doc.documentElement.lang;
 return (Object.hasOwn(postingText,l)?postingText[l]:postingText[locales[locale()]])[index];
}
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
function countryName(c){if(!validCountry(c))return '';try{if(!countryDisplay||countryDisplay.lang!==locale())countryDisplay={lang:locale(),display:new Intl.DisplayNames([root.QuizLocale?.locale||locales[locale()]],{type:'region'})};return countryDisplay.display.of(c)||COUNTRY_NAMES[c];}catch{return COUNTRY_NAMES[c];}}
const countryFlag=c=>validCountry(c)?String.fromCodePoint(...Array.from(c,ch=>ch.charCodeAt(0)+127397)):'';
const countryLabel=c=>validCountry(c)?countryFlag(c)+' '+countryName(c):'';
const journalKey='learning_records_'+cfg.key+'_v1';
const key=isLearning?(root.studyLearner?.key(journalKey)??journalKey):game+'.play-history.v1';
const oldSent='usa-muse.share-pilot.sent.v1',sentKey='quiz-shared.sent.v2.'+game,clientKey='usa-muse.shared-client.v1',mem={};
const read=(k,f)=>{try{return JSON.parse(root.localStorage.getItem(k)||'null')??mem[k]??f;}catch{return mem[k]??f;}};
const save=(k,v)=>{mem[k]=v;try{root.localStorage.setItem(k,JSON.stringify(v));}catch{}};
const rows=()=>Object.values(read(key,{}).history||{}).flat().filter(x=>x&&typeof x==='object').sort((a,b)=>Number(b.updated||0)-Number(a.updated||0));
const latest=()=>rows().find(r=>eligible(r,game))||null;
const medals=()=>Math.min(12,Object.values(read(key,{})[isLearning?'learningMedals':'badges']||{}).filter(Boolean).length);
const submitted=r=>r&&(read(sentKey,[]).includes(r.id)||(game==='usa-muse'&&read(oldSent,[]).includes(r.id)));
function mark(r){save(sentKey,[r.id,...read(sentKey,[])].slice(0,200));}
function clientId(){let id=read(clientKey,null);if(typeof id==='string'&&/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/.test(id))return id;id=root.crypto.randomUUID();save(clientKey,id);return id;}
function url(g){let c=GAMES[g],lang=locale();if(root.QuizLocale)return '/'+c.path+'en.html?lang='+root.QuizLocale.locale;return '/'+(lang===1?c.english||c.path+'en.html':c.path)+(lang>1?'?lang='+locales[lang]:'');}
const senderGames={muse:'usa-muse',sana:'japan-sana',rock:'europe-rock',deep:'asia-deep',papu:'south-america-papu'};
let giftCatalog=null,giftLoading=null;
async function catalog(){if(giftCatalog)return giftCatalog;if(!giftLoading)giftLoading=fetch('/common/gift-catalog.json?v=papu3',{credentials:'same-origin'}).then(r=>{if(!r.ok)throw Error('error');return r.json();}).then(d=>{giftCatalog=d;return d;}).finally(()=>giftLoading=null);return giftLoading;}
const giftData=id=>typeof id==='string'&&giftCatalog&&Object.prototype.hasOwnProperty.call(giftCatalog,id)?giftCatalog[id]:null;
const giftName=id=>giftData(id)?.names[locale()]||'';
const giftSentKey='quiz-shared.gift-sent.v1.'+game;
const giftSent=id=>read(giftSentKey,[]).includes(id);
function markGift(id){save(giftSentKey,[...new Set([id,...read(giftSentKey,[])])]);}
function ownedGifts(){if(isLearning||!giftCatalog)return [];const normal=read(game+'.gifts.v1',null);if(!Array.isArray(normal))return [];const rare=read(game+'.rare-gifts.v1',[]);return [...new Set([...normal,...(Array.isArray(rare)?rare:[])])].filter(id=>{const g=giftData(id);return g&&senderGames[g.sender]!==game&&(g.rare?Array.isArray(rare)&&rare.includes(id):normal.includes(id));});}
function canGift(id){return !!id&&!giftSent(id)&&ownedGifts().includes(id);}
function publicRow(r){if(!r)return false;if(r.gift_id){const g=giftData(r.gift_id);return !!g&&validGame(r.game)&&!GAMES[r.game].key&&senderGames[g.sender]!==r.game&&r.mode==='souvenir';}return validScore({...r,answered:r.answered??r.total,done:r.done??true},r.game)&&number(r.medals,0,12);}
async function get(g='all',mode='all',type='all',mine=false){const u=new URL(api);u.searchParams.set('game',g);u.searchParams.set('mode',mode);u.searchParams.set('type',type);let r=await fetch(u,{headers:mine&&read(clientKey,null)?{...headers,'X-Quiz-Client':clientId()}:headers,credentials:'omit',cache:'no-store'});if(!r.ok)throw Error('error');let d=await r.json(),items=Array.isArray(d.records)?d.records:[];if(items.some(r=>r?.gift_id))await catalog();return items.filter(publicRow).map(r=>({...r,answered:r.answered??r.total,done:r.done??true}));}
async function postGift(id,nick,comment,countryCode){const p={kind:'gift',game,gift_id:id,nickname:nick,comment,country:validCountry(countryCode)?countryCode:null,consent:true,language:apiLang[locale()],client_id:clientId()};const res=await fetch(api,{method:'POST',headers:{...headers,'Content-Type':'application/json'},credentials:'omit',body:JSON.stringify(p)});if(!res.ok)throw Error(res.status===409?'giftDuplicate':res.status===400?'invalid':res.status===429?'limit':'error');const d=await res.json();if(d.status!=='published')throw Error('error');}
async function post(r,nick,comment,countryCode){const p={id:r.id,game,topic,mode:normalize(r.mode),total:r.total,answered:r.answered,correct:r.correct,wrong:r.wrong,ms:r.ms,done:r.done,partial:false,medals:medals(),nickname:nick,comment,country:validCountry(countryCode)?countryCode:null,consent:true,language:apiLang[locale()],client_id:clientId()};const res=await fetch(api,{method:'POST',headers:{...headers,'Content-Type':'application/json'},credentials:'omit',body:JSON.stringify(p)});if(!res.ok)throw Error(res.status===409?'duplicate':res.status===400?'invalid':res.status===429?'limit':'error');const data=await res.json();if(!['pending','published'].includes(data.status))throw Error('error');}
const el=(tag,cls,txt)=>{let x=doc.createElement(tag);if(cls)x.className=cls;if(txt!==undefined)x.textContent=txt;return x;};
const button=(txt,fn,cls='mu-share-btn')=>{let b=el('button',cls,txt);b.type='button';b.addEventListener('click',fn);return b;};
const duration=ms=>{let s=Math.round(ms/1000);return Math.floor(s/60)+':'+String(s%60).padStart(2,'0');};
const date=s=>{try{return new Intl.DateTimeFormat(root.QuizLocale?.locale||locales[locale()],{month:'short',day:'numeric',hour:'2-digit',minute:'2-digit'}).format(new Date(s));}catch{return '';}};
let dialog,banner,listView,formView,list,gameFilter,modeFilter,typeFilter,listTab,postTab,giftTab,score,nick,country,comment,consent,consentText,submit,status,countText,active,origin,busy=false,seq=0,viewSeq=0,currentView='list',giftSelection='';
function giftArt(id){const g=giftData(id),pic=el('span','qs-gift-art');pic.setAttribute('aria-hidden','true');if(g){pic.style.backgroundImage='url("'+g.img+'")';pic.style.backgroundSize=g.size;pic.style.backgroundPosition=g.pos;}return pic;}
function giftDisplay(id){const g=giftData(id),wrap=el('div','qs-gift-display'+(g.rare?' qs-rare-gift':'')),meta=el('div','qs-gift-meta');meta.append(el('span','qs-gift-kind',T(g.rare?'rareGift':'normalGift')),el('strong','',giftName(id)),el('span','',T('fromGift')+': '+N(senderGames[g.sender])));wrap.append(giftArt(id),meta);return wrap;}
const topicText={
 "ja": [
  "投稿の種類",
  "感想",
  "ご要望",
  "不具合報告",
  "お土産自慢",
  "ご要望・不具合報告を含め、投稿内容は他のプレイヤーにも公開されます。",
  "ひとこと（必須・80文字以内）"
 ],
 "en": [
  "Post category",
  "Feedback",
  "Suggestion",
  "Bug report",
  "Souvenir showcase",
  "Other players can see your post, including suggestions and bug reports.",
  "Comment (required, up to 80 characters)"
 ],
 "zh-TW": [
  "投稿類別",
  "心得",
  "建議",
  "問題回報",
  "曬紀念品",
  "所有貼文都會公開給其他玩家查看，包括建議與問題回報。",
  "留言（必填，最多 80 字）"
 ],
 "zh-CN": [
  "投稿类型",
  "感想",
  "建议",
  "问题反馈",
  "晒纪念品",
  "所有帖子都会向其他玩家公开，包括建议和问题反馈。",
  "留言（必填，最多 80 字）"
 ],
 "ko": [
  "게시물 유형",
  "소감",
  "건의 사항",
  "오류 신고",
  "기념품 자랑",
  "건의 사항과 오류 신고를 포함한 모든 게시물이 다른 플레이어에게 공개됩니다.",
  "한마디 (필수, 최대 80자)"
 ],
 "es": [
  "Tipo de publicación",
  "Opinión",
  "Sugerencia",
  "Informe de error",
  "Mostrar recuerdos",
  "Los demás jugadores pueden ver tu publicación, incluidas las sugerencias y los informes de errores.",
  "Comentario obligatorio (máx. 80 caracteres)"
 ],
 "pt-BR": [
  "Tipo de publicação",
  "Opinião",
  "Sugestão",
  "Relatar erro",
  "Mostrar lembranças",
  "Outros jogadores podem ver sua publicação, inclusive sugestões e relatos de erros.",
  "Comentário obrigatório (até 80 caracteres)"
 ],
 "fr": [
  "Type de publication",
  "Avis",
  "Suggestion",
  "Signaler un bug",
  "Mes souvenirs",
  "Les autres joueurs voient toutes les publications, y compris les suggestions et les signalements de bugs.",
  "Commentaire obligatoire (80 caractères maximum)"
 ],
 "de": [
  "Beitragsart",
  "Feedback",
  "Wunsch",
  "Fehler melden",
  "Souvenir zeigen",
  "Andere Spieler sehen alle Beiträge, auch Wünsche und Fehlermeldungen.",
  "Kommentar erforderlich (max. 80 Zeichen)"
 ],
 "it": [
  "Tipo di post",
  "Opinione",
  "Proposta",
  "Segnala un errore",
  "Mostra souvenir",
  "Gli altri giocatori possono vedere tutti i post, incluse le proposte e le segnalazioni di errori.",
  "Commento obbligatorio (max 80 caratteri)"
 ],
 "id": [
  "Jenis kiriman",
  "Kesan",
  "Saran",
  "Laporkan bug",
  "Pamer oleh-oleh",
  "Pemain lain dapat melihat semua kiriman, termasuk saran dan laporan bug.",
  "Komentar wajib (maks. 80 karakter)"
 ],
 "vi": [
  "Loại bài đăng",
  "Cảm nhận",
  "Góp ý",
  "Báo lỗi",
  "Khoe quà lưu niệm",
  "Người chơi khác có thể xem mọi bài đăng, kể cả góp ý và báo lỗi.",
  "Bình luận bắt buộc (tối đa 80 ký tự)"
 ]
};
const topics=['feedback','request','bug','souvenir'];
const topicIcons=['💬','💡','🐞','🎁'];
let topic='feedback', topicButtons=[], commentLabel;
function topicWords(){
 const lang=new URLSearchParams(location.search).get('lang')||doc.documentElement.lang;
 return Object.hasOwn(topicText,lang)?topicText[lang]:topicText[locales[locale()]];
}
function topicLabel(id){
 const i=topics.indexOf(id);
 return i<0?'':topicIcons[i]+' '+topicWords()[i+1];
}
function topicField(){
 const group=el('fieldset','qs-topics');
 group.setAttribute('aria-describedby','qsPublicNotice');
 group.append(el('legend','',topicWords()[0]));
 const grid=el('div','qs-topic-grid');
 topicButtons=topics.map(id=>{
  const b=button(topicLabel(id),()=>{
   if(busy||id===topic)return;
   consent.checked=false;
   topic=id;
   view(id==='souvenir'&&!isLearning?'gift':'form');
  });
  b.dataset.topic=id;
  grid.append(b);
  return b;
 });
 const note=el('p','qs-public',topicWords()[5]);note.id='qsPublicNotice';
 group.append(grid,note);
 return group;
}
function setTopic(which){
 const next=which==='gift'?'souvenir':topic==='souvenir'&&!isLearning?'feedback':topic;
 if(next!==topic)consent.checked=false;
 topic=next;
 for(const b of topicButtons)b.setAttribute('aria-pressed',String(b.dataset.topic===topic));
 comment.required=which!=='gift'&&topic!=='feedback';
 commentLabel.textContent=comment.required?topicWords()[6]:T('comment');
}
const replyLabels={
 ja:['作者','未対応','確認中','対応予定','対応済み','作者ログイン'],
 en:['Developer','Open','Under review','Planned','Resolved','Developer login'],
 'zh-TW':['作者','待處理','確認中','預計處理','已處理','作者登入'],
 'zh-CN':['作者','待处理','确认中','计划处理','已处理','作者登录'],
 ko:['개발자','미처리','검토 중','처리 예정','처리 완료','개발자 로그인'],
 es:['Autor','Pendiente','En revisión','Previsto','Resuelto','Acceso del autor'],
 'pt-BR':['Autor','Pendente','Em análise','Planejado','Resolvido','Acesso do autor'],
 fr:['Auteur','En attente','En cours d’examen','Prévu','Résolu','Connexion auteur'],
 de:['Entwickler','Offen','In Prüfung','Geplant','Erledigt','Entwickler-Login'],
 it:['Autore','In attesa','In esame','In programma','Risolto','Accesso autore'],
 id:['Pengembang','Terbuka','Ditinjau','Direncanakan','Selesai','Masuk pengembang'],
 vi:['Tác giả','Chưa xử lý','Đang xem xét','Đã lên kế hoạch','Đã xử lý','Đăng nhập tác giả']
};
const states=['open','review','planned','done'], dots=['⚪','🔵','🟡','🟢'];
function labels(){
 const l=new URLSearchParams(location.search).get('lang')||doc.documentElement.lang;
 return Object.hasOwn(replyLabels,l)?replyLabels[l]:replyLabels[locales[locale()]]||replyLabels.en;
}
const authBase=new URL(api).origin+'/auth/v1/';
const sessionKey='sao8.quiz.author.v1',week=7*86400000;
let authorId='',authorTimer,authorPanel,volatileSession=null;
const expired=()=>Object.assign(Error('session'),{status:401});
function storedSession(){
 try{
  const s=JSON.parse(root.localStorage.getItem(sessionKey));
  return s&&typeof s.id==='string'&&typeof s.access==='string'&&typeof s.refresh==='string'&&Number.isFinite(s.until)&&Number.isFinite(s.expires)?s:null;
 }catch{return null}
}
function currentSession(){return volatileSession||storedSession()}
function writeSession(s){
 try{root.localStorage.setItem(sessionKey,JSON.stringify(s));volatileSession=null}
 catch{volatileSession=s}
}
function forgetSession(id){
 if(volatileSession?.id===id)volatileSession=null;
 try{if(storedSession()?.id===id)root.localStorage.removeItem(sessionKey)}catch{}
}
function activate(s){
 clearTimeout(authorTimer);authorId=s.id;
 authorTimer=setTimeout(()=>leaveAuthor('ログインの有効期限が切れました。'),Math.max(0,Math.min(week,s.until-Date.now())));
}
function remember(session,keep){
 const now=Date.now(),expires=now+1000*(session.expires_in||3600);
 const s={id:crypto.randomUUID(),access:session.access_token,refresh:session.refresh_token||'',expires,until:keep&&session.refresh_token?now+week:expires};
 if(keep&&s.refresh)writeSession(s);else volatileSession=s;
 activate(s);
}
async function accessFor(id){
 const run=async()=>{
  const s=currentSession();
  if(!s||s.id!==id||s.until<=Date.now())throw expired();
  if(s.expires>Date.now()+(s.refresh?60000:0))return s.access;
  if(!s.refresh)throw expired();
  let next;
  try{next=await sendAuthor(authBase+'token?grant_type=refresh_token',{refresh_token:s.refresh})}
  catch(e){if(e.status===400)throw expired();throw e}
  if(!next.access_token||!next.refresh_token||currentSession()?.id!==id||Date.now()>=s.until)throw expired();
  const updated={...s,access:next.access_token,refresh:next.refresh_token,expires:Date.now()+1000*(next.expires_in||3600)};
  if(volatileSession)volatileSession=updated;else writeSession(updated);
  return updated.access;
 };
 return navigator.locks?navigator.locks.request(sessionKey,run):run();
}
async function authorized(url,data,id){
 const access=await accessFor(id);
 if(currentSession()?.id!==id)throw expired();
 return sendAuthor(url,data,access);
}
function syncSession(){
 if(!authorPanel)return;
 const s=currentSession();
 if(authorId&&s?.id===authorId&&s.until>Date.now())return;
 if(!authorId&&!s)return;
 clearTimeout(authorTimer);authorId='';resetModeration();renderLogin();
 if(dialog.open&&currentView==='list')refresh();
}
root.addEventListener('storage',e=>{if(e.key===sessionKey||e.key===null)syncSession()});
root.addEventListener('pageshow',e=>{if(e.persisted)syncSession()});
doc.addEventListener('visibilitychange',()=>{if(!doc.hidden&&authorId)syncSession()});

async function sendAuthor(url,data,token=''){
 const res=await fetch(url,{method:'POST',credentials:'omit',cache:'no-store',redirect:'error',
 headers:{...headers,'Content-Type':'application/json',...(token?{Authorization:'Bearer '+token}:{})},body:JSON.stringify(data)});
 if(!res.ok)throw Object.assign(Error('request'),{status:res.status});
 return res.status===204?{}:res.json();
}
function leaveAuthor(note=''){
 const saved=currentSession(),old=saved?.id===authorId?saved.access:'';forgetSession(authorId);authorId='';clearTimeout(authorTimer);resetModeration();
 if(old)sendAuthor(authBase+'logout?scope=local',{},old).catch(()=>{});
 renderLogin(note);
 if(dialog.open&&currentView==='list')refresh();
}
function renderLogin(note=''){
 const msg=el('div','mu-share-small',note);msg.setAttribute('role','status');
 authorPanel.replaceChildren();
 if(authorId){
  const s=currentSession();
  msg.textContent=volatileSession||!s?'この画面でのみログイン中':'ログイン保持期限 '+new Date(s.until).toLocaleString('ja-JP');
  authorPanel.append(button('👑 sao8 · ログアウト',()=>leaveAuthor()),msg);return;
 }
 const entry=button(labels()[5],()=>{form.hidden=!form.hidden;if(!form.hidden)email.focus()});
 const form=el('form','qs-owner-form');form.hidden=true;
 const email=el('input');email.type='email';email.required=true;email.autocomplete='email';
 const code=el('input');code.type='password';code.autocomplete='one-time-code';code.required=true;
 const verify=field('確認コード、またはメール内の確認リンクを開かずにコピーして貼り付け',code);
 const start=button('確認メールを送る',()=>{});start.type='submit';
 const back=button('戻る',()=>renderLogin());
 const rememberLabel=el('label','mu-share-small'),keep=el('input');
 keep.type='checkbox';keep.checked=true;keep.style.cssText='width:auto;margin-right:6px';rememberLabel.style.gridColumn='1/-1';
 rememberLabel.append(keep,'このブラウザで全9作品のログインを7日間保持（共用端末ではオフ）');
 form.append(field('作者用メールアドレス',email),rememberLabel,start,back);
 authorPanel.append(entry,form,msg);
 form.onsubmit=async e=>{
  e.preventDefault();if(start.disabled)return;
  start.disabled=back.disabled=true;msg.textContent='確認中…';
  const address=email.value.trim().toLowerCase();
  try{
   if(!code.isConnected){
    email.readOnly=true;
    await sendAuthor(api+'?author=email',{email:address});
    form.insertBefore(verify,start);start.textContent='ログイン';code.focus();
    msg.textContent='登録済みの作者アドレスにのみ送信します。メールをご確認ください。リンクは他の人に渡さないでください。';return;
   }
   const raw=code.value.trim();code.value='';
   let data={email:address,token:raw,type:'email'};
   if(!/^\d{6,10}$/.test(raw)){
    const u=new URL(raw);
    if(u.origin!==new URL(api).origin||u.pathname!=='/auth/v1/verify'||!['signup','magiclink','email'].includes(u.searchParams.get('type'))||!u.searchParams.get('token'))throw Error();
    data={type:'email',token_hash:u.searchParams.get('token')};
   }
   const session=await sendAuthor(authBase+'verify',data);
   const token=session.access_token;
   if(!token)throw Error();
   try{
    if(!(await sendAuthor(api+'?author=login',{},token)).author||!form.isConnected||!dialog.open)throw Error();
   }catch(err){sendAuthor(authBase+'logout?scope=local',{},token).catch(()=>{});throw err}
   remember(session,keep.checked);
   renderLogin();refresh();
  }catch(err){
   if(!code.isConnected)email.readOnly=false;
   msg.textContent=err.status===429?'送信制限中です。時間をおいてください。':code.isConnected?'ログインできません。作者のメールと最新の確認コードまたはリンクをご確認ください。':'送信できません。メールアドレスと送信設定をご確認ください。';
  }finally{start.disabled=back.disabled=false}
 };
}
function authorSection(box,r){
 if(!['request','bug'].includes(r.topic)||!r.thread_id)return;
 const area=el('div','qs-owner'),words=labels();
 box.append(area);
 function paint(){
  const i=Math.max(0,states.indexOf(r.author_state));
  area.replaceChildren(el('strong','qs-state',dots[i]+' '+words[i+1]));
  if(r.author_reply){
   const answer=el('div','qs-answer');
   answer.append(el('strong','','👑 '+words[0]+' sao8'),el('div','',r.author_reply));
   if(r.author_updated_at)answer.append(el('small','',date(r.author_updated_at)));
   area.append(answer);
  }
  if(authorId)area.append(button('返信・対応状況を編集',edit));
 }
 function edit(){
  const token=authorId;if(!token)return;
  const form=el('form','qs-owner-form'),state=el('select'),text=el('textarea');
  states.forEach((s,i)=>{const opt=el('option','',dots[i]+' '+words[i+1]);opt.value=s;state.append(opt)});
  state.value=r.author_state;text.rows=4;text.maxLength=400;text.value=r.author_reply||'';
  const save=button('公開して保存',()=>{},'mu-share-btn primary');save.type='submit';
  const cancel=button('キャンセル',paint),info=el('div','mu-share-small');info.setAttribute('role','status');
  form.append(field('対応状況',state),field('作者の返信（400文字まで・全員に公開）',text));
  if(r.author_reply)form.append(button('返信を空にする',()=>{text.value='';text.focus()}));
  form.append(save,cancel,info);area.replaceChildren(form);
  form.onsubmit=async e=>{
   e.preventDefault();if(save.disabled||token!==authorId)return;
   const message=text.value.trim();
   if(!message&&r.author_reply&&!confirm('返信を削除して対応状況を保存しますか？'))return;
   const controls=Array.from(form.elements);controls.forEach(x=>x.disabled=true);
   try{
    const result=await authorized(api+'?author=save',{thread:r.thread_id,version:r.author_version,state:state.value,message},token);
    if(result.thread_id!==r.thread_id)throw Error();
    Object.assign(r,result);paint();
   }catch(err){
    if([401,403].includes(err.status)&&token===authorId)leaveAuthor('再ログインしてください。');
    info.textContent=err.status===409?'投稿が変更されました。返信を控えてから一覧を更新してください。':'保存できません。再度お試しください。';
   }finally{controls.forEach(x=>x.disabled=false)}
  };
 }
 paint();
}

function card(r){let box=el('article','mu-share-card'),top=el('div','mu-share-card-top'),name=clean(r.nickname)||T('anon'),av=el('span','mu-share-avatar',countryFlag(r.country)||'🌐'),meta=el('div','mu-share-meta');av.style.fontSize='22px';av.setAttribute('aria-hidden','true');av.title=countryName(r.country)||T('unspecified');meta.append(el('div','mu-share-name',name+(countryName(r.country)?' · '+countryName(r.country):'')),el('div','mu-share-date',date(r.created_at)));top.append(av,meta);if(r.gift_id){const g=giftData(r.gift_id);box.classList.add('qs-gift-card');if(g.rare)box.classList.add('qs-rare-card');top.append(el('strong','qs-gift-badge',g.rare?'✦ '+T('rareGift'):T('gift')));let link=el('a','qs-game-link',N(r.game));link.href=url(r.game);box.append(top,link,giftDisplay(r.gift_id));if(r.comment)box.append(el('p','mu-share-comment',r.comment));return box;}top.append(el('strong','mu-share-card-score',accuracy(r)+'%'));let link=el('a','qs-game-link',N(r.game));link.href=url(r.game);let tags=el('div','mu-share-tags');if(topics.includes(r.topic))tags.append(el('span','qs-topic-label',topicLabel(r.topic)));for(const t of [M(r.mode),r.answered+'/'+r.total+' '+T(r.done?'clear':'ongoing'),T('responses')+' '+(r.correct+r.wrong),duration(r.ms),'🏅 '+r.medals+' '+T('medal')])tags.append(el('span','',t));box.append(top,link,tags);if(r.comment)box.append(el('p','mu-share-comment',r.comment));authorSection(box,r);return box;}
function modeOptions(){let g=gameFilter.value,prior=modeFilter.value;modeFilter.replaceChildren();for(const m of ['all',...(g==='all'?Object.keys(MODES):GAMES[g].modes)]){let o=el('option','',m==='all'?T('allMode'):M(m));o.value=m;modeFilter.append(o);}if([...modeFilter.options].some(o=>o.value===prior))modeFilter.value=prior;}
let modBar,modNotice,hiddenList=false,pageOffset=0,resetTeaser=()=>{};
function resetModeration(){
 root.quizNews?.closeManager();
 hiddenList=false;pageOffset=0;seq++;
 list.replaceChildren();modBar.replaceChildren();modNotice.textContent='';
}
function moderationBar(){
 modBar.replaceChildren();
 if(!authorId)return;
 const id=authorId;
 modBar.append(button('📢 お知らせ管理',()=>root.quizNews?.manage(data=>authorized(api+'?author=notice',data,id))));
 for(const [hidden,label] of [[false,'公開中'],[true,'非表示の投稿']]){
  const b=button(label,()=>{hiddenList=hidden;refresh()});
  b.setAttribute('aria-pressed',String(hidden===hiddenList));modBar.append(b);
 }
}
function moderateCard(r){
 const box=card(r);
 if(!authorId||!r.thread_id)return box;
 const token=authorId,hidden=hiddenList,controls=el('div','qs-mod-actions');
 if(hidden&&r.shadow_reason){
  const reasons={personal:'個人情報',contact:'連絡先',social:'SNS・外部誘導',link:'外部リンク',code:'解除コードの可能性'};
  box.append(el('p','mu-share-small','自動非公開 ・ '+(reasons[r.shadow_reason]||'要確認')));
 }
 if(hidden)box.querySelector('.qs-owner button')?.remove();
 const note=el('div','mu-share-small');note.setAttribute('role','status');
 async function change(action){
  if(token!==authorId||!box.isConnected)return;
  if(action==='restore'&&r.shadow_reason&&!window.confirm('自動非公開の投稿です。個人情報・外部誘導・解除コードが含まれないことを確認しましたか？'))return;
  const removing=action==='delete';
  const data={thread:r.thread_id,version:r.author_version,from:hidden?'hidden':'published'};
  if(removing){
   const summary=[N(r.game),clean(r.nickname)||T('anon'),date(r.created_at),r.gift_id?giftName(r.gift_id):topicLabel(r.topic)||T('recordType'),r.comment].filter(Boolean).join(' · ');
   if(!window.confirm('この投稿を削除しますか？\n\n'+summary+'\n\n作者の返信も削除され、元に戻せません。'))return;
   data.confirm=r.thread_id;
  }
  controls.querySelectorAll('button').forEach(b=>b.disabled=true);
  try{
   const result=await authorized(api+'?author='+action,data,token);
   if(result.thread_id!==r.thread_id)throw Error();
   resetTeaser();
   if(token!==authorId||!box.isConnected)return;
   await refresh(pageOffset);
   if(token===authorId)modNotice.textContent=removing?'投稿を削除しました。':hidden?'投稿を再公開しました。':'投稿を非表示にしました。';
  }catch(err){
   if(token!==authorId)return;
   if([401,403].includes(err.status)){leaveAuthor('再ログインしてください。');return}
   note.textContent=err.status===409?'投稿が変更されています。一覧を更新してください。':'変更できませんでした。一覧を更新してください。';
   controls.querySelectorAll('button').forEach(b=>b.disabled=false);
  }
 }
 controls.append(button(hidden?'再公開する':'非表示にする',()=>change(hidden?'restore':'hide')),button('削除する',()=>change('delete'),'mu-share-btn qs-delete'));
 box.append(controls,note);return box;
}
async function refresh(offset=0){
 const n=++seq;
 const saved=currentSession();
 if(saved&&saved.until<=Date.now()){forgetSession(saved.id);clearTimeout(authorTimer);authorId='';renderLogin('ログインの有効期限が切れました。')}
 const token=authorId||currentSession()?.id||'';
 pageOffset=Number.isInteger(offset)?offset:0;
 moderationBar();modNotice.textContent='';
 list.replaceChildren(el('div','mu-share-empty',T('loading')));
 try{
  let items,more=false;
  if(token){
   const u=new URL(api);
   u.search=new URLSearchParams({author:'list',visibility:hiddenList?'hidden':'published',offset:String(pageOffset),game:gameFilter.value,mode:modeFilter.value,type:typeFilter.value});
   const d=await authorized(u.href,{},token);
   if(n!==seq||currentSession()?.id!==token)return;
   if(!authorId){activate(currentSession());renderLogin();moderationBar()}
   if(d.records.some(r=>r.gift_id))await catalog();
   items=d.records.filter(publicRow);more=d.more;
  }else items=await get(gameFilter.value,modeFilter.value,typeFilter.value,true);
  if(n!==seq||token!==authorId)return;
  if(!items.length&&pageOffset&&!more)return refresh(pageOffset-50);
  list.replaceChildren(...items.map(moderateCard));
  if(!items.length)list.append(el('div','mu-share-empty',T('empty')));
  if(token&&(more||pageOffset)){
   const nav=el('div','qs-mod-actions');
   function move(step){refresh(pageOffset+step);modBar.scrollIntoView({block:'start'})}
   if(pageOffset)nav.append(button('前の50件',()=>move(-50)));
   if(more)nav.append(button('次の50件',()=>move(50)));
   list.append(nav);
  }
 }catch(err){
  if(n!==seq)return;
  if(token&&[401,403].includes(err.status)){
   if(!authorId)forgetSession(token);
   leaveAuthor('再ログインしてください。');return;
  }
  list.replaceChildren(el('div','mu-share-empty',T('error')));
 }
}

function enable(){if(!submit)return;submit.disabled=busy||(comment.required&&!clean(comment.value))||!consent.checked||(currentView==='gift'?!canGift(giftSelection):!eligible(active,game)||submitted(active));}
async function giftForm(preferred,token){
 score.replaceChildren(el('span','',T('loading')));giftSelection='';enable();
 try{await catalog();if(currentView!=='gift'||token!==viewSeq)return;
 const owned=ownedGifts(),available=owned.filter(id=>!giftSent(id));score.replaceChildren();
 if(!available.length){score.append(el('span','',T(owned.length?'allSent':'noGifts')));enable();return;}
 const sel=el('select');sel.id='muSharedGiftSelect';for(const id of available){const g=giftData(id),o=el('option','',(g.rare?'✦ ':'')+giftName(id)+' · '+g.places[locale()]);o.value=id;sel.append(o);}
 if(available.includes(preferred))sel.value=preferred;else if(preferred&&giftSent(preferred))status.textContent=T('giftDuplicate');
 const preview=el('div','qs-gift-preview');const change=()=>{giftSelection=sel.value;preview.replaceChildren(giftDisplay(giftSelection));enable();};sel.onchange=()=>{status.textContent='';change();};score.append(field(T('chooseGift'),sel),preview);change();
 }catch{if(token===viewSeq){score.replaceChildren(el('span','',T('error')));enable();}}
}
function view(which,preferred=''){if(busy)return;if(which==='gift'&&isLearning)which='form';const token=++viewSeq;currentView=which;let f=which!=='list';banner.hidden=f;if(f){banner.textContent=T('banner');setTopic(which);}listView.hidden=f;formView.hidden=!f;listTab.setAttribute('aria-pressed',String(!f));postTab.setAttribute('aria-pressed',String(f));if(giftTab){giftTab.hidden=f;giftTab.parentElement.classList.toggle('qs-three-tabs',!f);}submit.textContent=T(which==='gift'?'giftSubmit':'submit');consentText.textContent=T(which==='gift'?'giftConsent':'consent');status.textContent='';if(which==='gift'){giftForm(preferred,token);}else if(f){score.replaceChildren();if(active&&eligible(active,game))score.append(el('span','',N(game)+' · '+M(normalize(active.mode))),el('strong','mu-share-big',active.answered+'/'+active.total+' · '+accuracy(active)+'%'),el('span','',T(active.done?'clear':'ongoing')+' · '+T('responses')+' '+(active.correct+active.wrong)+' · '+duration(active.ms)+'　🏅 '+medals()));else score.append(el('span','',T('previous')));status.textContent=submitted(active)?T('duplicate'):'';enable();}else refresh();}
function field(a,b){let l=el('label','mu-share-field');l.append(el('span','',a),b);return l;}
function build(){if(dialog)return;
 dialog=el('dialog');dialog.id='muSharedDialog';dialog.setAttribute('aria-label',T('title'));
 const inner=el('div','mu-share-inner'),head=el('header','mu-share-head'),heading=el('div');heading.append(el('h2','',T('title')),el('p','',T('common')));let close=button('×',()=>dialog.close(),'');close.id='muSharedClose';close.setAttribute('aria-label',T('close'));head.append(heading,close);
 const scroll=el('div','mu-share-scroll'),actions=el('div','mu-share-actions');listTab=button(T('list'),()=>view('list'));postTab=button(T('post'),()=>{if(currentView!=='list')return;active=latest();view('form');});actions.append(listTab,postTab);if(!isLearning){giftTab=button(T('gift'),()=>view('gift'));actions.append(giftTab);actions.classList.add('qs-three-tabs');}
 listView=el('section','mu-share-view');const filters=el('div','qs-filters');gameFilter=el('select');for(const g of ['all',...Object.keys(GAMES)]){let o=el('option','',g==='all'?T('all'):N(g));o.value=g;gameFilter.append(o);}modeFilter=el('select');modeOptions();gameFilter.onchange=()=>{modeOptions();refresh();};modeFilter.onchange=refresh;typeFilter=el('select');typeFilter.id='muSharedType';
 const filterNames={all:T('allTypes'),records:T('recordType'),rare:T('rareType')};
 for(const value of ['all',...topics,'records','rare']){
  const option=el('option','',topicLabel(value)||filterNames[value]);
  option.value=value;
  typeFilter.append(option);
 }
 typeFilter.onchange=()=>{
  const gifts=['souvenir','rare'].includes(typeFilter.value);
  if(gifts)modeFilter.value='all';
  modeFilter.disabled=gifts;
  refresh();
 };
 const typeField=field(topicWords()[0],typeFilter);typeField.classList.add('qs-type-filter');filters.append(typeField,field(T('game'),gameFilter),field(T('mode'),modeFilter));list=el('div','mu-share-list');list.setAttribute('aria-live','polite');modBar=el('div','qs-mod-actions');modNotice=el('div','mu-share-small');modNotice.setAttribute('role','status');listView.append(filters,modBar,modNotice,button(T('refresh'),refresh,'mu-share-btn qs-refresh'),list,el('p','mu-share-small',T('giftUnverified')));
 authorPanel=el('div','qs-login');listView.append(authorPanel);renderLogin();
 formView=el('section','mu-share-view');let form=el('form','mu-share-form');score=el('div','mu-share-scorebox');nick=el('input');nick.type='text';nick.maxLength=16;nick.autocomplete='off';country=el('select');country.id='muSharedCountry';const unspecified=el('option','',T('unspecified'));unspecified.value='';country.append(unspecified);for(const c of Object.keys(COUNTRY_NAMES).sort((a,b)=>countryName(a).localeCompare(countryName(b),locales[locale()]))){const o=el('option','',countryLabel(c));o.value=c;country.append(o);}comment=el('textarea');comment.rows=3;comment.maxLength=80;countText=el('div','mu-share-count','0 / 80');comment.oninput=()=>{countText.textContent=Array.from(comment.value).length+' / 80';enable();};consent=el('input');consent.type='checkbox';consent.onchange=enable;let c=el('label','mu-share-consent');consentText=el('span','',T('consent'));c.append(consent,consentText);submit=el('button','mu-share-btn primary',T('submit'));submit.type='submit';status=el('div','mu-share-status');status.setAttribute('role','status');const commentField=field(T('comment'),comment);commentLabel=commentField.firstElementChild;form.append(topicField(),score,field(T('nickname'),nick),field(T('country'),country),commentField,countText,el('p','mu-share-safety',postingLabel(0)),c,submit,status);
 form.onsubmit=async e=>{e.preventDefault();const gift=currentView==='gift',selected=giftSelection,record=active;if(busy||(comment.required&&!clean(comment.value))||!consent.checked||(gift?!canGift(selected):!eligible(record,game)||submitted(record)))return;let n=clean(nick.value),m=clean(comment.value);if(Array.from(n).length>16||Array.from(m).length>80||!safe(n)||!safe(m)){status.textContent=T('invalid');return;}busy=true;enable();try{if(gift){await postGift(selected,n,m,country.value);markGift(selected);}else{await post(record,n,m,country.value);mark(record);}nick.value='';country.value='';comment.value='';countText.textContent='0 / 80';consent.checked=false;gameFilter.value='all';typeFilter.value='all';modeOptions();modeFilter.value='all';modeFilter.disabled=false;banner.textContent=postingLabel(1);busy=false;topic='feedback';view('list');}catch(e){if(e.message==='giftDuplicate')markGift(selected);else if(e.message==='duplicate')mark(record);status.textContent=T(WORDS[e.message]?e.message:'error');}finally{busy=false;enable();}};
 formView.append(form,button(T('back'),()=>view('list')));banner=el('div','mu-share-banner',T('banner'));banner.setAttribute('aria-live','polite');scroll.append(banner,actions,listView,formView);inner.append(head,scroll);dialog.append(inner);doc.body.append(dialog);
 dialog.addEventListener('close',()=>{resetModeration();if(!authorId)renderLogin();const d=origin;origin=null;if(d?.isConnected&&!d.open)d.showModal();});
}
function open(which='list',record=null,from=null,preferred=''){build();if(busy)return;topic='feedback';active=eligible(record,game)?record:latest();origin=from;nick.value='';country.value='';comment.value='';countText.textContent='0 / 80';consent.checked=false;gameFilter.value='all';typeFilter.value='all';modeOptions();modeFilter.value='all';modeFilter.disabled=false;banner.textContent=T('banner');if(!dialog.open)dialog.showModal();view(which,preferred);}
function openGift(id){if(isLearning||busy)return false;open('gift',null,null,id);return true;}
let observed=null,clearButton,titleObserved=null;
function labelTitle(){
 const b=doc.querySelector(isLearning?'.lr-title-button':game==='usa-muse'?'#musePlayRecordBtn':'#quizPlayRecordBtn');
 if(!b)return false;
 const words=[T(isLearning?'study':'play'),T('open')];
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
function setupTitle(){const names={'usa-muse':'#museTitle .muse-splash','japan-sana':'#sanaTitle .sana-splash','europe-rock':'#rockTitle .rock-splash','asia-deep':'#deepTitle .deep-art','south-america-papu':'#deepTitle .deep-art'};const art=doc.querySelector(names[game]),title=art?.parentElement;if(!art||!title)return;
 const teaser=button('',()=>open('list'),'qs-title-latest');teaser.hidden=true;const pos=root.TB_CONFIG?.friendBox||{left:'4%',top:'76.5%',width:'46%'};teaser.style.left=pos.left;teaser.style.top=pos.top;teaser.style.width=pos.width;art.append(teaser);
 let current=null,loaded=0,fetching=false,showUntil=0,nextShow=Date.now()+12000,wasGift=false;
 async function update(){if(fetching)return;fetching=true;loaded=Date.now();try{let data=await get();if(!loaded)return;current=data[0]||null;if(current){const g=giftData(current.gift_id);teaser.classList.toggle('qs-latest-rare',!!g?.rare);
   teaser.classList.toggle('qs-latest-gift',!!g);
   teaser.replaceChildren(...(g?[giftArt(current.gift_id)]:[]),el('strong','',topicLabel(current.topic)||T(g?'newGift':current.comment?'latest':'latestRecord')),el('span','qs-latest-name',(countryFlag(current.country)?countryFlag(current.country)+' ':'')+(clean(current.nickname)||T('anon'))+' · '+N(current.game)),el('span','qs-latest-comment',g?(g.rare?'✦ ':'')+(root.QuizLocale?.translate(giftName(current.gift_id))||giftName(current.gift_id))+(clean(current.comment)?' · '+clean(current.comment):''):clean(current.comment)||(current.answered+'/'+current.total+' · '+T(current.done?'clear':'ongoing')+' · '+accuracy(current)+'%')));}}catch{current=null;}finally{fetching=false;}}
 function tick(){const now=Date.now(),visible=!title.hidden&&title.getClientRects().length>0&&!doc.hidden;const gift=!!art.querySelector('#tbFriend.in,#deepFriend.in,.tb-gift-tip,.deep-gift-tip')||[...art.querySelectorAll('.tb-gift,.deep-gift')].some(e=>e.getAnimations?.().some(a=>a.playState==='running'));if(!visible||gift){teaser.hidden=true;showUntil=0;if(gift||wasGift)nextShow=now+1800;wasGift=gift;return;}if(now-loaded>300000)update();if(wasGift){nextShow=now+1800;wasGift=false;}if(!current){teaser.hidden=true;return;}if(now>=nextShow&&now>=showUntil){showUntil=now+6500;nextShow=now+35000;}teaser.hidden=now>=showUntil;}
 resetTeaser=()=>{current=null;teaser.hidden=true;loaded=0;};setInterval(tick,1000);tick();}
root.QuizShared={open,openGift,hasSharedGift:giftSent,latest,eligible,game};
if(doc.readyState==='loading')doc.addEventListener('DOMContentLoaded',init,{once:true});else init();
})(typeof window!=='undefined'?window:globalThis);



