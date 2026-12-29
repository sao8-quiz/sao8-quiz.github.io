// Country codes match COUNTRY_DATA and the 7-column sprite sheet.
(function(){
  const sheet=new URL('rock-gifts.webp',document.currentScript.src).href;
  const rows=[
    ["008","アルバニア","バイレク（パイ）","Albania","Byrek","Albania","Byrek","알바니아","뷔레크","阿爾巴尼亞","酥皮餡餅","阿尔巴尼亚","酥皮馅饼"],
    ["020","アンドラ","トリンチャット","Andorra","Trinxat","Andorra","Trinxat","안도라","트린차트","安道爾","甘藍馬鈴薯餅","安道尔","卷心菜土豆饼"],
    ["031","アゼルバイジャン","手織りじゅうたん","Azerbaijan","Handwoven rug","Azerbaiyán","Alfombra artesanal","아제르바이잔","수제 카펫","亞塞拜然","手織地毯","阿塞拜疆","手织地毯"],
    ["040","オーストリア","バイオリン","Austria","Violin","Austria","Violín","오스트리아","바이올린","奧地利","小提琴","奥地利","小提琴"],
    ["051","アルメニア","あんず","Armenia","Apricots","Armenia","Albaricoques","아르메니아","살구","亞美尼亞","杏桃","亚美尼亚","杏子"],
    ["056","ベルギー","ワッフル","Belgium","Waffle","Bélgica","Gofre","벨기에","와플","比利時","鬆餅","比利时","华夫饼"],
    ["070","ボスニア・ヘルツェゴビナ","銅のコーヒーポット","Bosnia and Herzegovina","Copper coffee pot","Bosnia y Herzegovina","Cafetera de cobre","보스니아 헤르체고비나","구리 커피포트","波士尼亞與赫塞哥維納","銅咖啡壺","波斯尼亚和黑塞哥维那","铜咖啡壶"],
    ["100","ブルガリア","ダマスクローズ","Bulgaria","Damask rose","Bulgaria","Rosa de Damasco","불가리아","다마스크 장미","保加利亞","大馬士革玫瑰","保加利亚","大马士革玫瑰"],
    ["112","ベラルーシ","刺しゅう入りリネン","Belarus","Embroidered linen","Bielorrusia","Lino bordado","벨라루스","자수 리넨","白俄羅斯","刺繡亞麻布","白俄罗斯","刺绣亚麻布"],
    ["191","クロアチア","オリーブオイル","Croatia","Olive oil","Croacia","Aceite de oliva","크로아티아","올리브유","克羅埃西亞","橄欖油","克罗地亚","橄榄油"],
    ["196","キプロス","ハルーミチーズ","Cyprus","Halloumi","Chipre","Queso halloumi","키프로스","할루미 치즈","賽普勒斯","哈魯米起司","塞浦路斯","哈罗米奶酪"],
    ["203","チェコ","ボヘミアガラスの花瓶","Czechia","Bohemian glass vase","Chequia","Jarrón de Bohemia","체코","보헤미아 유리 꽃병","捷克","波希米亞玻璃花瓶","捷克","波希米亚玻璃花瓶"],
    ["208","デンマーク","デニッシュ","Denmark","Danish pastry","Dinamarca","Bollo danés","덴마크","데니시 페이스트리","丹麥","丹麥酥","丹麦","丹麦酥"],
    ["233","エストニア","ライ麦パン","Estonia","Rye bread","Estonia","Pan de centeno","에스토니아","호밀빵","愛沙尼亞","黑麥麵包","爱沙尼亚","黑麦面包"],
    ["246","フィンランド","サウナの木桶","Finland","Sauna bucket","Finlandia","Cubo de sauna","핀란드","사우나 나무통","芬蘭","桑拿木桶","芬兰","桑拿木桶"],
    ["250","フランス","クロワッサン","France","Croissant","Francia","Cruasán","프랑스","크루아상","法國","可頌","法国","可颂"],
    ["268","ジョージア","ぶどう","Georgia","Grapes","Georgia","Uvas","조지아","포도","喬治亞","葡萄","格鲁吉亚","葡萄"],
    ["276","ドイツ","プレッツェル","Germany","Pretzel","Alemania","Pretzel","독일","프레첼","德國","扭結麵包","德国","扭结面包"],
    ["300","ギリシャ","オリーブ","Greece","Olives","Grecia","Aceitunas","그리스","올리브","希臘","橄欖","希腊","橄榄"],
    ["336","バチカン","サン・ピエトロ大聖堂の置物","Vatican City","St. Peter’s Basilica model","Ciudad del Vaticano","Miniatura de San Pedro","바티칸 시국","성 베드로 대성당 모형","梵蒂岡","聖伯多祿大殿模型","梵蒂冈","圣彼得大教堂模型"],
    ["348","ハンガリー","パプリカ","Hungary","Paprika peppers","Hungría","Pimientos para pimentón","헝가리","파프리카","匈牙利","紅椒","匈牙利","红椒"],
    ["352","アイスランド","温室トマト","Iceland","Greenhouse tomato","Islandia","Tomate de invernadero","아이슬란드","온실 토마토","冰島","溫室番茄","冰岛","温室番茄"],
    ["372","アイルランド","シャムロック（三つ葉）","Ireland","Shamrock","Irlanda","Trébol","아일랜드","세잎클로버","愛爾蘭","三葉草","爱尔兰","三叶草"],
    ["380","イタリア","マルゲリータピザ","Italy","Margherita pizza","Italia","Pizza margarita","이탈리아","마르게리타 피자","義大利","瑪格麗特披薩","意大利","玛格丽特披萨"],
    ["428","ラトビア","琥珀のペンダント","Latvia","Amber pendant","Letonia","Colgante de ámbar","라트비아","호박 펜던트","拉脫維亞","琥珀墜飾","拉脱维亚","琥珀吊坠"],
    ["438","リヒテンシュタイン","記念切手","Liechtenstein","Souvenir stamp","Liechtenstein","Sello conmemorativo","리히텐슈타인","기념우표","列支敦斯登","紀念郵票","列支敦士登","纪念邮票"],
    ["440","リトアニア","シャコティス（木の形のケーキ）","Lithuania","Šakotis tree cake","Lituania","Pastel šakotis","리투아니아","샤코티스 케이크","立陶宛","樹形蛋糕","立陶宛","树形蛋糕"],
    ["442","ルクセンブルク","じゃがいもの揚げ焼き","Luxembourg","Potato fritters","Luxemburgo","Tortitas de patata","룩셈부르크","감자전","盧森堡","香煎馬鈴薯餅","卢森堡","香煎土豆饼"],
    ["470","マルタ","サボテンの実","Malta","Prickly pear","Malta","Higo chumbo","몰타","선인장 열매","馬爾他","仙人掌果","马耳他","仙人掌果"],
    ["492","モナコ","ミニレーシングカー","Monaco","Model race car","Mónaco","Coche de carreras mini","모나코","레이싱카 모형","摩納哥","賽車模型","摩纳哥","赛车模型"],
    ["498","モルドバ","陶器の水差し","Moldova","Ceramic jug","Moldavia","Jarra de cerámica","몰도바","도자기 물병","摩爾多瓦","陶製水壺","摩尔多瓦","陶制水壶"],
    ["499","モンテネグロ","ニェグシの生ハム","Montenegro","Njeguši prosciutto","Montenegro","Jamón de Njeguši","몬테네그로","네구시 생햄","蒙特內哥羅","內古希火腿","黑山","内古希火腿"],
    ["528","オランダ","チューリップ","Netherlands","Tulip","Países Bajos","Tulipán","네덜란드","튤립","荷蘭","鬱金香","荷兰","郁金香"],
    ["578","ノルウェー","サーモン","Norway","Salmon","Noruega","Salmón","노르웨이","연어","挪威","鮭魚","挪威","三文鱼"],
    ["616","ポーランド","ピエロギ（水餃子）","Poland","Pierogi","Polonia","Pierogi","폴란드","피에로기","波蘭","波蘭餃子","波兰","波兰饺子"],
    ["620","ポルトガル","イワシの缶詰","Portugal","Tinned sardines","Portugal","Sardinas en lata","포르투갈","정어리 통조림","葡萄牙","沙丁魚罐頭","葡萄牙","沙丁鱼罐头"],
    ["642","ルーマニア","とうもろこし","Romania","Corn","Rumanía","Maíz","루마니아","옥수수","羅馬尼亞","玉米","罗马尼亚","玉米"],
    ["643","ロシア","マトリョーシカ","Russia","Matryoshka doll","Rusia","Matrioshka","러시아","마트료시카","俄羅斯","俄羅斯套娃","俄罗斯","俄罗斯套娃"],
    ["674","サンマリノ","トルタ・トレ・モンティ","San Marino","Torta Tre Monti","San Marino","Torta Tre Monti","산마리노","토르타 트레 몬티","聖馬利諾","三山威化蛋糕","圣马力诺","三山威化蛋糕"],
    ["688","セルビア","プラム","Serbia","Plums","Serbia","Ciruelas","세르비아","자두","塞爾維亞","李子","塞尔维亚","李子"],
    ["703","スロバキア","羊乳チーズのハルシュキ","Slovakia","Bryndzové halušky","Eslovaquia","Halušky con queso","슬로바키아","브린조베 할루슈키","斯洛伐克","羊乳酪馬鈴薯麵疙瘩","斯洛伐克","羊奶酪土豆面疙瘩"],
    ["705","スロベニア","はちみつ","Slovenia","Honey","Eslovenia","Miel","슬로베니아","꿀","斯洛維尼亞","蜂蜜","斯洛文尼亚","蜂蜜"],
    ["724","スペイン","パエリア","Spain","Paella","España","Paella","스페인","파에야","西班牙","西班牙海鮮飯","西班牙","西班牙海鲜饭"],
    ["752","スウェーデン","ミートボール","Sweden","Meatballs","Suecia","Albóndigas","스웨덴","미트볼","瑞典","瑞典肉丸","瑞典","瑞典肉丸"],
    ["756","スイス","チョコレート","Switzerland","Chocolate","Suiza","Chocolate","스위스","초콜릿","瑞士","巧克力","瑞士","巧克力"],
    ["792","トルコ","ドネルケバブ","Turkey","Döner kebab","Turquía","Kebab döner","튀르키예","되네르 케밥","土耳其","旋轉烤肉堡","土耳其","旋转烤肉堡"],
    ["804","ウクライナ","小麦","Ukraine","Wheat","Ucrania","Trigo","우크라이나","밀","烏克蘭","小麥","乌克兰","小麦"],
    ["807","北マケドニア","青とうがらし","North Macedonia","Green peppers","Macedonia del Norte","Pimientos verdes","북마케도니아","풋고추","北馬其頓","青辣椒","北马其顿","青辣椒"],
    ["826","イギリス","紅茶","United Kingdom","Black tea","Reino Unido","Té negro","영국","홍차","英國","紅茶","英国","红茶"]
  ];
  // Keep the first 49 IDs and tile positions stable. The second sheet
  // uses the same country order, with a distinct ID for each new souvenir.
  const travelSheet=new URL('rock-travel.webp',document.currentScript.src).href;
  const travel=[["双頭のワシの盾","Two-headed eagle","Águila bicéfala","쌍두독수리","雙頭鷹盾","双头鹰盾"],
    ["スキー板","Skis","Esquís","스키","滑雪板","滑雪板"],
    ["ザクロ","Pomegranate","Granada","석류","石榴","石榴"],
    ["ザッハトルテ","Sachertorte","Tarta Sacher","자허토르테","薩赫蛋糕","萨赫蛋糕"],
    ["ドゥドゥク","Duduk","Duduk","두두크","杜杜克笛","杜杜克笛"],
    ["ブルージュのレース","Bruges lace","Encaje de Brujas","브뤼허 레이스","布魯日蕾絲","布鲁日蕾丝"],
    ["モスタルの古橋","Mostar’s Old Bridge","Puente de Mostar","모스타르 다리","莫斯塔爾古橋","莫斯塔尔古桥"],
    ["マルテニツァ","Martenitsa","Martenitsa","마르테니차","紅白手繩","红白手绳"],
    ["わら細工の鳥","Straw bird","Pájaro de paja","짚으로 만든 새","麥稈鳥","麦秆鸟"],
    ["ネクタイ","Necktie","Corbata","넥타이","領帶","领带"],
    ["レフカラの刺しゅう","Lefkara lace","Encaje de Lefkara","레프카라 자수","萊夫卡拉刺繡","莱夫卡拉刺绣"],
    ["操り人形","Marionette","Marioneta","줄인형","提線木偶","提线木偶"],
    ["バイキング船","Viking ship","Barco vikingo","바이킹 배","維京船","维京船"],
    ["タリンの塔","Tallinn tower","Torre de Tallin","탈린의 탑","塔林古塔","塔林古塔"],
    ["カンテレ","Kantele","Kantele","칸텔레","康特勒琴","康特勒琴"],
    ["エッフェル塔","Eiffel Tower","Torre Eiffel","에펠탑","艾菲爾鐵塔","埃菲尔铁塔"],
    ["クヴェヴリ","Qvevri","Qvevri","크베브리","陶製釀酒甕","陶制酿酒瓮"],
    ["鳩時計","Cuckoo clock","Reloj de cuco","뻐꾸기시계","布穀鳥鐘","布谷鸟钟"],
    ["パルテノン神殿","Parthenon","Partenón","파르테논 신전","帕德嫩神殿","帕特农神庙"],
    ["聖ペトロの鍵","Keys of St Peter","Llaves de san Pedro","성 베드로의 열쇠","聖彼得之鑰","圣彼得之钥"],
    ["立体パズル","Puzzle cube","Cubo rompecabezas","큐브 퍼즐","魔術方塊","魔方"],
    ["パフィンの置物","Puffin","Frailecillo","퍼핀","海鸚","海鹦"],
    ["アイリッシュハープ","Irish harp","Arpa irlandesa","아일랜드 하프","愛爾蘭豎琴","爱尔兰竖琴"],
    ["ゴンドラ","Gondola","Góndola","곤돌라","貢多拉船","贡多拉船"],
    ["模様編みの手袋","Latvian mittens","Manoplas letonas","라트비아 벙어리장갑","花紋手套","花纹手套"],
    ["ファドゥーツ城","Vaduz Castle","Castillo de Vaduz","파두츠성","瓦杜茲城堡","瓦杜兹城堡"],
    ["木彫りの十字架","Carved cross","Cruz tallada","나무 십자가","木雕十字架","木雕十字架"],
    ["大公の冠","Grand ducal crown","Corona gran ducal","대공의 관","大公冠冕","大公冠冕"],
    ["漁船ルッツ","Luzzu boat","Barca luzzu","루추 어선","彩色漁船","彩色渔船"],
    ["ヨットの模型","Sailing yacht","Velero","요트 모형","帆船模型","帆船模型"],
    ["ぶどう","Grapes","Uvas","포도","葡萄","葡萄"],
    ["コトルの城壁","Kotor walls","Murallas de Kotor","코토르 성벽","科托爾城牆","科托尔城墙"],
    ["風車の模型","Windmill","Molino de viento","풍차","風車","风车"],
    ["ノルウェーセーター","Norwegian sweater","Jersey noruego","노르웨이 스웨터","挪威毛衣","挪威毛衣"],
    ["絵付けポット","Polish pottery","Tetera polaca","폴란드 도자기","彩繪茶壺","彩绘茶壶"],
    ["アズレージョ","Azulejo tile","Azulejo","아줄레주","彩繪瓷磚","彩绘瓷砖"],
    ["復活祭の卵","Easter egg","Huevo de Pascua","부활절 달걀","復活節彩蛋","复活节彩蛋"],
    ["サモワール","Samovar","Samovar","사모바르","俄式茶炊","俄式茶炊"],
    ["ティターノ山の三塔","Three Towers","Tres torres","세 개의 탑","三座塔","三座塔"],
    ["トランペット","Trumpet","Trompeta","트럼펫","小號","小号"],
    ["フヤラ","Fujara","Fujara","푸야라","富雅拉長笛","富雅拉长笛"],
    ["巣箱の絵板","Beehive panel","Tabla de colmena","벌통 그림판","蜂箱彩繪板","蜂箱彩绘板"],
    ["スペイン扇子","Spanish fan","Abanico español","스페인 부채","西班牙摺扇","西班牙折扇"],
    ["ダーラナホース","Dala horse","Caballo de Dalarna","달라호스","達拉木馬","达拉木马"],
    ["スイスの腕時計","Swiss watch","Reloj suizo","스위스 시계","瑞士手錶","瑞士手表"],
    ["ナザールのお守り","Nazar bead","Ojo turco","나자르","藍眼護身符","蓝眼护身符"],
    ["ひまわり","Sunflower","Girasol","해바라기","向日葵","向日葵"],
    ["オフリドパール","Ohrid pearls","Perlas de Ohrid","오흐리드 진주","奧赫里德珍珠","奥赫里德珍珠"],
    ["赤い二階建てバス","Double-decker bus","Autobús de dos pisos","이층 버스","紅色雙層巴士","红色双层巴士"]];
  const originalCount=rows.length;
  travel.forEach((names,index)=>{
    const row=rows[index].slice();
    row[0]+='-travel';
    names.forEach((name,i)=>row[2+2*i]=name);
    rows.push(row);
  });
  const locale=(new URLSearchParams(location.search).get('lang')||'').replace(/^(pt-BR|fr|de|it|id|vi)$/,'en') || (/en\.html$/.test(location.pathname)?'en':'ja');
  const items=rows.map(([id,jp,item,en,food,sp,es,ko,kItem,tw,tItem,cn,cItem],i)=>{
    const labels={
      ja:[jp+'から♪',item,'ロックちゃんのおみやげ：'+jp+'・'+item,'片づける'],
      en:['From '+en+'!',food,'Gift from Rock: '+en+' · '+food,'Put away'],
      es:['¡De '+sp+'!',es,'Regalo de Rock: '+sp+' · '+es,'Guardar'],
      ko:[ko+'에서 왔어요!',kItem,'록의 선물: '+ko+' · '+kItem,'치우기'],
      'zh-TW':['來自'+tw+'！',tItem,'洛克的伴手禮：'+tw+'・'+tItem,'收起'],
      'zh-CN':['来自'+cn+'！',cItem,'洛克的伴手礼：'+cn+'・'+cItem,'收起']
    };
    const names={
      ja:[jp,item],en:[en,food],es:[sp,es],ko:[ko,kItem],
      'zh-TW':[tw,tItem],'zh-CN':[cn,cItem]
    };
    const [place,product]=names[locale] || names.ja;
    const [line,sub,title,close]=labels[locale] || labels.ja;
    const tile=i>=originalCount?{sheet:travelSheet,slot:i-originalCount,cols:7}:null;
    return [line,sub,'rock-'+id,title,{i,close,place,product,...(tile?{tile}:{})}];
  });
  // Rare collectibles are intentionally separate from normal souvenirs.
  const rareSheet=new URL('rare-series-gifts.webp',document.currentScript.src).href;
  const rareLocale=Math.max(0,['ja','en','es','ko','zh-TW','zh-CN'].indexOf(locale));
  const rareSender=["ロックちゃん","Rock","Rock","록","洛克","洛克"][rareLocale];
  const rareLine=['レアお土産が届いたよ！','A rare gift for you!','¡Un regalo raro!','희귀 선물이에요!','稀有伴手禮來了！','稀有伴手礼来了！'][rareLocale];
  const rareClose=['片づける','Collect','Guardar','수집','收藏','收藏'][rareLocale];
  const rareItems=[["eiffel",["金のエッフェル塔","Golden Eiffel Tower","Torre Eiffel dorada","황금 에펠탑","金色艾菲爾鐵塔","金色埃菲尔铁塔"]],["crown",["金の王冠","Golden Royal Crown","Corona real dorada","황금 왕관","金色王冠","金色王冠"]],["rose",["金のバラ","Golden Rose","Rosa dorada","황금 장미","金色玫瑰","金色玫瑰"]]].map(([id,translations],i)=>{
    const product=translations[rareLocale];
    return [rareLine,product,'rock-rare-'+id,rareSender+' · '+product,{rare:true,i:6+i,close:rareClose,place:rareSender,product}];
  });
  function paint(el,gift){
    if(gift[4].rare){
      const i=gift[4].i,icon=document.createElement('span');
      el.setAttribute('aria-label',gift[3]);
      icon.setAttribute('aria-hidden','true');
      icon.style.cssText='display:block;width:100%;height:100%;pointer-events:none;background-size:300% 300%;background-repeat:no-repeat';
      icon.style.backgroundImage='url("'+rareSheet+'")';
      icon.style.backgroundPosition=(i%3*50)+'% '+Math.floor(i/3)*50+'%';
      el.appendChild(icon);
      return;
    }
    const {tile}=gift[4],i=tile?tile.slot:gift[4].i;
    el.setAttribute('aria-label',gift[3]);
    const icon=document.createElement('span');
    icon.setAttribute('aria-hidden','true');
    icon.style.cssText='display:block;width:100%;height:100%;pointer-events:none;background-size:700% 700%;background-repeat:no-repeat';
    icon.style.backgroundImage='url("'+(tile?tile.sheet:sheet)+'")';
    icon.style.backgroundPosition=(i%7*100/6)+'% '+Math.floor(i/7)*100/6+'%';
    el.appendChild(icon);
  }
  window.RockGifts={items,rareItems,paint};
})();
