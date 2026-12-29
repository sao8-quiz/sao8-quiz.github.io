// The first 50 IDs and sprite positions are stable. Additional gifts use separate artwork.
(function(){
  const sheet=new URL('muse-gifts.webp',document.currentScript.src).href;
  const rows=[
    ["AK","アラスカ","紅鮭","Alaska","Sockeye salmon","Alaska","Salmón rojo","알래스카","홍연어","阿拉斯加","紅鮭","阿拉斯加","红鲑"],
    ["AL","アラバマ","ピーカンナッツ","Alabama","Pecans","Alabama","Nueces pecanas","앨라배마","피칸","阿拉巴馬","碧根果","阿拉巴马","碧根果"],
    ["AR","アーカンソー","お米","Arkansas","Rice","Arkansas","Arroz","아칸소","쌀","阿肯色","稻米","阿肯色","稻米"],
    ["AZ","アリゾナ","サボテンの実","Arizona","Prickly pear","Arizona","Higo chumbo","애리조나","선인장 열매","亞利桑那","仙人掌果","亚利桑那","仙人掌果"],
    ["CA","カリフォルニア","ぶどう","California","Grapes","California","Uvas","캘리포니아","포도","加利福尼亞","葡萄","加利福尼亚","葡萄"],
    ["CO","コロラド","ニジマス","Colorado","Rainbow trout","Colorado","Trucha arcoíris","콜로라도","무지개송어","科羅拉多","虹鱒","科罗拉多","虹鳟"],
    ["CT","コネチカット","ロブスターロール","Connecticut","Lobster roll","Connecticut","Bocadillo de bogavante","코네티컷","랍스터 롤","康乃狄克","龍蝦堡","康涅狄格","龙虾卷"],
    ["DE","デラウェア","スクラップル","Delaware","Scrapple","Delaware","Scrapple","델라웨어","스크래플","德拉瓦","香煎肉糕","特拉华","香煎肉糕"],
    ["FL","フロリダ","オレンジ","Florida","Orange","Florida","Naranja","플로리다","오렌지","佛羅里達","柳橙","佛罗利达","橙子"],
    ["GA","ジョージア","桃","Georgia","Peach","Georgia","Melocotón","조지아","복숭아","喬治亞","水蜜桃","佐治亚","水蜜桃"],
    ["HI","ハワイ","パイナップル","Hawaii","Pineapple","Hawái","Piña","하와이","파인애플","夏威夷","鳳梨","夏威夷","菠萝"],
    ["IA","アイオワ","とうもろこし","Iowa","Sweet corn","Iowa","Maíz dulce","아이오와","옥수수","愛荷華","甜玉米","爱荷华","甜玉米"],
    ["ID","アイダホ","じゃがいも","Idaho","Potatoes","Idaho","Patatas","아이다호","감자","愛達荷","馬鈴薯","爱达荷","土豆"],
    ["IL","イリノイ","シカゴピザ","Illinois","Deep-dish pizza","Illinois","Pizza de Chicago","일리노이","시카고 피자","伊利諾","芝加哥深盤披薩","伊利诺伊","芝加哥深盘披萨"],
    ["IN","インディアナ","シュガークリームパイ","Indiana","Sugar cream pie","Indiana","Tarta de crema dulce","인디애나","슈거 크림 파이","印第安納","糖霜奶油派","印第安纳","甜奶油派"],
    ["KS","カンザス","小麦","Kansas","Wheat","Kansas","Trigo","캔자스","밀","堪薩斯","小麥","堪萨斯","小麦"],
    ["KY","ケンタッキー","フライドチキン","Kentucky","Fried chicken","Kentucky","Pollo frito","켄터키","프라이드치킨","肯塔基","炸雞","肯塔基","炸鸡"],
    ["LA","ルイジアナ","ガンボ","Louisiana","Gumbo","Luisiana","Gumbo","루이지애나","검보","路易斯安那","秋葵濃湯","路易斯安那","秋葵浓汤"],
    ["MA","マサチューセッツ","クランベリー","Massachusetts","Cranberries","Massachusetts","Arándanos rojos","매사추세츠","크랜베리","麻薩諸塞","蔓越莓","马萨诸塞","蔓越莓"],
    ["MD","メリーランド","カニ","Maryland","Crab","Maryland","Cangrejo","메릴랜드","게","馬里蘭","螃蟹","马里兰","螃蟹"],
    ["ME","メイン","ロブスター","Maine","Lobster","Maine","Bogavante","메인","랍스터","緬因","龍蝦","缅因","龙虾"],
    ["MI","ミシガン","さくらんぼ","Michigan","Cherries","Michigan","Cerezas","미시간","체리","密西根","櫻桃","密歇根","樱桃"],
    ["MN","ミネソタ","ワイルドライス","Minnesota","Wild rice","Minnesota","Arroz silvestre","미네소타","야생 쌀","明尼蘇達","野米","明尼苏达","野米"],
    ["MO","ミズーリ","バーベキューリブ","Missouri","BBQ ribs","Misuri","Costillas a la barbacoa","미주리","바비큐 립","密蘇里","烤肋排","密苏里","烤肋排"],
    ["MS","ミシシッピ","コットン","Mississippi","Cotton","Misisipi","Algodón","미시시피","목화","密西西比","棉花","密西西比","棉花"],
    ["MT","モンタナ","ハックルベリー","Montana","Huckleberries","Montana","Arándanos silvestres","몬태나","허클베리","蒙大拿","越橘","蒙大拿","越橘"],
    ["NC","ノースカロライナ","さつまいも","North Carolina","Sweet potato","Carolina del Norte","Boniato","노스캐롤라이나","고구마","北卡羅來納","地瓜","北卡罗来纳","红薯"],
    ["ND","ノースダコタ","ひまわり","North Dakota","Sunflower","Dakota del Norte","Girasol","노스다코타","해바라기","北達科他","向日葵","北达科他","向日葵"],
    ["NE","ネブラスカ","ビーフステーキ","Nebraska","Beef steak","Nebraska","Filete de ternera","네브래스카","소고기 스테이크","內布拉斯加","牛排","内布拉斯加","牛排"],
    ["NH","ニューハンプシャー","かぼちゃ","New Hampshire","Pumpkin","Nuevo Hampshire","Calabaza","뉴햄프셔","호박","新罕布夏","南瓜","新罕布什尔","南瓜"],
    ["NJ","ニュージャージー","トマト","New Jersey","Tomato","Nueva Jersey","Tomate","뉴저지","토마토","紐澤西","番茄","新泽西","番茄"],
    ["NM","ニューメキシコ","グリーンチリ","New Mexico","Green chiles","Nuevo México","Chiles verdes","뉴멕시코","풋고추","新墨西哥","青辣椒","新墨西哥","青辣椒"],
    ["NV","ネバダ","シュリンプカクテル","Nevada","Shrimp cocktail","Nevada","Cóctel de gambas","네바다","새우 칵테일","內華達","雞尾酒蝦","内华达","鸡尾酒虾"],
    ["NY","ニューヨーク","ホットドッグ","New York","Hot dog","Nueva York","Perrito caliente","뉴욕","핫도그","紐約","熱狗","纽约","热狗"],
    ["OH","オハイオ","バックアイチョコ","Ohio","Buckeye candies","Ohio","Bombones buckeye","오하이오","벅아이 초콜릿","俄亥俄","花生醬巧克力球","俄亥俄","花生酱巧克力球"],
    ["OK","オクラホマ","オニオンバーガー","Oklahoma","Onion burger","Oklahoma","Hamburguesa con cebolla","오클라호마","어니언 버거","奧克拉荷馬","洋蔥漢堡","俄克拉何马","洋葱汉堡"],
    ["OR","オレゴン","洋梨","Oregon","Pear","Oregón","Pera","오리건","배","奧勒岡","西洋梨","俄勒冈","西洋梨"],
    ["PA","ペンシルベニア","プレッツェル","Pennsylvania","Soft pretzel","Pensilvania","Pretzel blando","펜실베이니아","프레첼","賓夕法尼亞","蝴蝶餅","宾夕法尼亚","扭结面包"],
    ["RI","ロードアイランド","コーヒーミルク","Rhode Island","Coffee milk","Rhode Island","Leche con café","로드아일랜드","커피 우유","羅德島","咖啡牛奶","罗德岛","咖啡牛奶"],
    ["SC","サウスカロライナ","マスタードBBQソース","South Carolina","Mustard BBQ sauce","Carolina del Sur","Salsa BBQ de mostaza","사우스캐롤라이나","머스터드 바비큐 소스","南卡羅來納","芥末烤肉醬","南卡罗来纳","芥末烧烤酱"],
    ["SD","サウスダコタ","チズリック（串肉）","South Dakota","Chislic","Dakota del Sur","Chislic","사우스다코타","치즐릭","南達科他","炸肉串","南达科他","炸肉串"],
    ["TN","テネシー","ナッシュビルチキン","Tennessee","Nashville hot chicken","Tennessee","Pollo picante Nashville","테네시","내슈빌 핫치킨","田納西","納許維爾辣雞","田纳西","纳什维尔辣鸡"],
    ["TX","テキサス","牛肉の燻製","Texas","Smoked brisket","Texas","Pecho de res ahumado","텍사스","훈제 소가슴살","德克薩斯","煙燻牛胸肉","德克萨斯","烟熏牛胸肉"],
    ["UT","ユタ","はちみつ","Utah","Honey","Utah","Miel","유타","꿀","猶他","蜂蜜","犹他","蜂蜜"],
    ["VA","バージニア","ピーナッツ","Virginia","Peanuts","Virginia","Cacahuetes","버지니아","땅콩","維吉尼亞","花生","弗吉尼亚","花生"],
    ["VT","バーモント","メープルシロップ","Vermont","Maple syrup","Vermont","Sirope de arce","버몬트","메이플 시럽","佛蒙特","楓糖漿","佛蒙特","枫糖浆"],
    ["WA","ワシントン","りんご","Washington","Apple","Washington","Manzana","워싱턴","사과","華盛頓","蘋果","华盛顿","苹果"],
    ["WI","ウィスコンシン","チーズ","Wisconsin","Cheese","Wisconsin","Queso","위스콘신","치즈","威斯康辛","乳酪","威斯康星","奶酪"],
    ["WV","ウェストバージニア","ペパロニロール","West Virginia","Pepperoni roll","Virginia Occidental","Pan de pepperoni","웨스트버지니아","페퍼로니 롤","西維吉尼亞","義式辣腸麵包捲","西弗吉尼亚","意式辣肠面包卷"],
    ["WY","ワイオミング","バイソンの置物","Wyoming","Bison figurine","Wyoming","Figura de bisonte","와이오밍","들소 장식품","懷俄明","野牛擺飾","怀俄明","野牛摆件"],
    ["KY-bourbon","ケンタッキー","バーボン","Kentucky","Bourbon","Kentucky","Bourbon","켄터키","버번위스키","肯塔基","波本威士忌","肯塔基","波本威士忌"]
  ];
  const travelSheet=new URL('muse-travel.webp',document.currentScript.src).href;
  // The first 51 slots belong to the original sheet and bourbon.
  // Append only: postcard numbers and travel sprite slots follow this order.
  const travel=[["AK","犬ぞり犬のぬいぐるみ","Sled dog plush","Peluche de husky","썰매개 인형","雪橇犬玩偶","雪橇犬玩偶"],
    ["AL","ツバキ","Camellia","Camelia","동백꽃","山茶花","山茶花"],
    ["AR","ダイヤモンド","Diamond","Diamante","다이아몬드","鑽石","钻石"],
    ["AZ","トルコ石のペンダント","Turquoise pendant","Colgante de turquesa","터키석 펜던트","綠松石吊墜","绿松石吊坠"],
    ["CA","ブルージーンズ","Blue jeans","Vaqueros","청바지","牛仔褲","牛仔裤"],
    ["CO","スキー板","Skis","Esquís","스키","滑雪板","滑雪板"],
    ["CT","潜水艦の模型","Model submarine","Submarino en miniatura","잠수함 모형","潛艇模型","潜艇模型"],
    ["DE","青いめんどり","Blue hen","Gallina azul","푸른 암탉","藍母雞","蓝母鸡"],
    ["FL","キーライムパイ","Key lime pie","Tarta de lima","키라임 파이","萊姆派","青柠派"],
    ["GA","殻付きピーナッツ","Peanuts","Cacahuetes","땅콩","花生","花生"],
    ["HI","ウクレレ","Ukulele","Ukelele","우쿨렐레","烏克麗麗","尤克里里"],
    ["IA","トラクターの模型","Toy tractor","Tractor de juguete","트랙터 모형","曳引機模型","拖拉机模型"],
    ["ID","スターガーネット","Star garnet","Granate estrella","스타 가넷","星光石榴石","星光石榴石"],
    ["IL","摩天楼の模型","Skyscraper","Rascacielos","마천루 모형","摩天樓模型","摩天楼模型"],
    ["IN","チェッカーフラッグ","Checkered flag","Bandera a cuadros","체커기","方格旗","方格旗"],
    ["KS","ひまわり","Sunflower","Girasol","해바라기","向日葵","向日葵"],
    ["LA","ジャズトランペット","Jazz trumpet","Trompeta de jazz","재즈 트럼펫","爵士小號","爵士小号"],
    ["MA","帆船の模型","Tall ship","Velero histórico","범선 모형","帆船模型","帆船模型"],
    ["MD","ボルティモアムクドリモドキ","Baltimore oriole","Oriol de Baltimore","볼티모어꾀꼬리사촌","巴爾的摩擬鸝","巴尔的摩拟鹂"],
    ["ME","灯台の模型","Lighthouse","Faro","등대 모형","燈塔模型","灯塔模型"],
    ["MI","チェリーパイ","Cherry pie","Tarta de cereza","체리 파이","櫻桃派","樱桃派"],
    ["MN","カヌーの模型","Canoe","Canoa","카누 모형","獨木舟模型","独木舟模型"],
    ["MO","ゲートウェイアーチ","Gateway Arch","Arco Gateway","게이트웨이 아치","大拱門","大拱门"],
    ["MS","ブルースギター","Blues guitar","Guitarra de blues","블루스 기타","藍調吉他","蓝调吉他"],
    ["MT","恐竜の化石","Dinosaur fossil","Fósil de dinosaurio","공룡 화석","恐龍化石","恐龙化石"],
    ["NC","ライト兄弟の飛行機","Wright Flyer","Avión de los Wright","라이트 형제의 비행기","萊特兄弟的飛機","莱特兄弟的飞机"],
    ["ND","デュラム小麦","Durum wheat","Trigo duro","듀럼밀","杜蘭小麥","杜兰小麦"],
    ["NE","カナダヅルの置物","Sandhill crane","Grulla canadiense","캐나다두루미","沙丘鶴","沙丘鹤"],
    ["NH","紅葉のしおり","Maple bookmark","Marcapáginas de arce","단풍 책갈피","楓葉書籤","枫叶书签"],
    ["NJ","エジソンの電球","Edison bulb","Bombilla de Edison","에디슨 전구","愛迪生燈泡","爱迪生灯泡"],
    ["NM","熱気球の模型","Hot-air balloon","Globo aerostático","열기구 모형","熱氣球模型","热气球模型"],
    ["NV","銀貨","Silver dollar","Dólar de plata","은화","銀幣","银币"],
    ["NY","自由の女神像","Statue of Liberty","Estatua de la Libertad","자유의 여신상","自由女神像","自由女神像"],
    ["OH","宇宙ヘルメット","Space helmet","Casco espacial","우주 헬멧","太空頭盔","太空头盔"],
    ["OK","ウエスタンブーツ","Cowboy boots","Botas vaqueras","카우보이 부츠","牛仔靴","牛仔靴"],
    ["OR","ポートランドのバラ","Portland rose","Rosa de Portland","포틀랜드 장미","波特蘭玫瑰","波特兰玫瑰"],
    ["PA","自由の鐘","Liberty Bell","Campana de la Libertad","자유의 종","自由鐘","自由钟"],
    ["RI","ヨットの模型","Racing yacht","Yate de regatas","경주용 요트","帆船模型","帆船模型"],
    ["SC","藍の葉と染料","Indigo dye","Tinte de índigo","쪽잎과 염료","藍草與染料","蓝草与染料"],
    ["SD","金の粒","Gold nuggets","Pepitas de oro","사금 덩이","金塊","金块"],
    ["TN","カントリーギター","Country guitar","Guitarra country","컨트리 기타","鄉村吉他","乡村吉他"],
    ["TX","カウボーイハット","Cowboy hat","Sombrero vaquero","카우보이모자","牛仔帽","牛仔帽"],
    ["UT","砂岩のアーチ","Sandstone arch","Arco de arenisca","사암 아치","砂岩拱門","砂岩拱门"],
    ["VA","航海の羅針盤","Mariner’s compass","Brújula marina","항해용 나침반","航海羅盤","航海罗盘"],
    ["VT","テディベア","Teddy bear","Osito de peluche","곰 인형","泰迪熊","泰迪熊"],
    ["WA","シアトルのコーヒー","Seattle coffee","Café de Seattle","시애틀 커피","西雅圖咖啡","西雅图咖啡"],
    ["WI","乳牛のぬいぐるみ","Dairy cow plush","Vaca de peluche","젖소 인형","乳牛玩偶","奶牛玩偶"],
    ["WV","ガラスのビー玉","Glass marbles","Canicas de vidrio","유리구슬","玻璃彈珠","玻璃弹珠"],
    ["WY","間欠泉の模型","Geyser","Géiser","간헐천 모형","間歇泉模型","间歇泉模型"]];
  for(const [code,...products] of travel){
    const row=rows.find(r=>r[0]===code).slice();
    row[0]+='-travel';
    products.forEach((name,i)=>row[2+i*2]=name);
    rows.push(row);
  }
  const bourbon=new URL("muse-bourbon.webp",document.currentScript.src).href;
  const locale=(new URLSearchParams(location.search).get('lang')||'').replace(/^(pt-BR|fr|de|it|id|vi)$/,'en') || (/en\.html$/.test(location.pathname)?'en':'ja');
  const items=rows.map(([id,jp,item,en,food,sp,es,ko,kItem,tw,tItem,cn,cItem],i)=>{
    const labels={
      ja:[jp+'州からお届け！',item+'だよ♪','ミューちゃんのおみやげ：'+jp+'州・'+item,'片づける'],
      en:['From '+en+'!',food,'Gift from Mu: '+en+' · '+food,'Put away'],
      es:['¡De '+sp+'!',es,'Regalo de Mu: '+sp+' · '+es,'Guardar'],
      ko:[ko+'에서 왔어요!',kItem,'뮤의 선물: '+ko+' · '+kItem,'치우기'],
      'zh-TW':['來自'+tw+'！',tItem,'繆的伴手禮：'+tw+'・'+tItem,'收起'],
      'zh-CN':['来自'+cn+'！',cItem,'缪的伴手礼：'+cn+'・'+cItem,'收起']
    };
    const names={
      ja:['アメリカ・'+jp+'州',item],
      en:[en+', USA',food],es:[sp+', EE. UU.',es],ko:['미국 · '+ko+'주',kItem],
      'zh-TW':['美國・'+tw+'州',tItem],'zh-CN':['美国・'+cn+'州',cItem]
    };
    const [place,product]=names[locale] || names.ja;
    const [line,sub,title,close]=labels[locale] || labels.ja;
    return [line,sub,'muse-'+id,title,{i,close,place,product,art:id==='KY-bourbon'?bourbon:null}];
  });
  // Rare collectibles are intentionally separate from normal souvenirs.
  const rareSheet=new URL('rare-series-gifts.webp',document.currentScript.src).href;
  const rareLocale=Math.max(0,['ja','en','es','ko','zh-TW','zh-CN'].indexOf(locale));
  const rareSender=["ミューちゃん","Mu","Mu","뮤","繆","缪"][rareLocale];
  const rareLine=['レアお土産が届いたよ！','A rare gift for you!','¡Un regalo raro!','희귀 선물이에요!','稀有伴手禮來了！','稀有伴手礼来了！'][rareLocale];
  const rareClose=['片づける','Collect','Guardar','수집','收藏','收藏'][rareLocale];
  const rareItems=[["liberty",["金の自由の女神","Golden Statue of Liberty","Estatua de la Libertad dorada","황금 자유의 여신상","金色自由女神像","金色自由女神像"]],["rocket",["金のロケット","Golden Rocket","Cohete dorado","황금 로켓","金色火箭","金色火箭"]],["eagle",["金のハクトウワシ","Golden Bald Eagle","Águila calva dorada","황금 흰머리수리","金色白頭海鵰","金色白头海雕"]]].map(([id,translations],i)=>{
    const product=translations[rareLocale];
    return [rareLine,product,'muse-rare-'+id,rareSender+' · '+product,{rare:true,i:0+i,close:rareClose,place:rareSender,product}];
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
    const {i}=gift[4];
    el.setAttribute('aria-label',gift[3]);
    const icon=document.createElement('span');
    icon.setAttribute('aria-hidden','true');
    icon.style.cssText='display:block;width:100%;height:100%;pointer-events:none;background-size:1000% 500%;background-repeat:no-repeat';
    icon.style.backgroundImage='url("'+sheet+'")';
    icon.style.backgroundPosition=(i%10*100/9)+'% '+Math.floor(i/10)*25+'%';
    if(i>=51){
      const tile=i-51;
      icon.style.backgroundImage='url("'+travelSheet+'")';
      icon.style.backgroundSize='700% 700%';
      icon.style.backgroundPosition=(tile%7*100/6)+'% '+Math.floor(tile/7)*100/6+'%';
    }else if(gift[4].art){
      icon.style.backgroundImage='url("'+gift[4].art+'")';
      icon.style.backgroundSize='contain';
      icon.style.backgroundPosition='center';
    }
    el.appendChild(icon);
  }
  window.MuseGifts={items,rareItems,paint};
})();
