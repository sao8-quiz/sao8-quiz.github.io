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
  const bourbon=new URL("muse-bourbon.webp",document.currentScript.src).href;
  const locale=new URLSearchParams(location.search).get('lang') || (/en\.html$/.test(location.pathname)?'en':'ja');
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
  function paint(el,gift){
    const {i}=gift[4];
    el.setAttribute('aria-label',gift[3]);
    const icon=document.createElement('span');
    icon.setAttribute('aria-hidden','true');
    icon.style.cssText='display:block;width:100%;height:100%;pointer-events:none;background-size:1000% 500%;background-repeat:no-repeat';
    icon.style.backgroundImage='url("'+sheet+'")';
    icon.style.backgroundPosition=(i%10*100/9)+'% '+Math.floor(i/10)*25+'%';
    if(gift[4].art){
      icon.style.backgroundImage='url("'+gift[4].art+'")';
      icon.style.backgroundSize='contain';
      icon.style.backgroundPosition='center';
    }
    el.appendChild(icon);
  }
  window.MuseGifts={items,paint};
})();
