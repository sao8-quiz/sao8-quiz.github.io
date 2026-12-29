// Country codes match COUNTRY_DATA and the 5-column sprite sheet.
(function(){
  const sheet=new URL('deep-gifts.webp',document.currentScript.src).href;
  const rows=[
    ["004","アフガニスタン","ラピスラズリ","Afghanistan","Lapis lazuli","Afganistán","Lapislázuli","아프가니스탄","청금석","阿富汗","青金石","阿富汗","青金石"],
    ["050","バングラデシュ","ジュートのバッグ","Bangladesh","Jute bag","Bangladés","Bolso de yute","방글라데시","황마 가방","孟加拉","黃麻提袋","孟加拉国","黄麻手提袋"],
    ["064","ブータン","松茸","Bhutan","Matsutake mushrooms","Bután","Setas matsutake","부탄","송이버섯","不丹","松茸","不丹","松茸"],
    ["096","ブルネイ","アンブヤット","Brunei","Ambuyat","Brunéi","Ambuyat","브루나이","암부얏","汶萊","西米糊","文莱","西米糊"],
    ["104","ミャンマー","ルビー","Myanmar","Ruby","Myanmar","Rubí","미얀마","루비","緬甸","紅寶石","缅甸","红宝石"],
    ["116","カンボジア","魚のアモック","Cambodia","Fish amok","Camboya","Amok de pescado","캄보디아","생선 아목","柬埔寨","阿莫克蒸魚","柬埔寨","阿莫克蒸鱼"],
    ["144","スリランカ","セイロンティー","Sri Lanka","Ceylon tea","Sri Lanka","Té de Ceilán","스리랑카","실론티","斯里蘭卡","錫蘭紅茶","斯里兰卡","锡兰红茶"],
    ["156","中国","パンダのぬいぐるみ","China","Panda plushie","China","Panda de peluche","중국","판다 인형","中國","熊貓玩偶","中国","熊猫玩偶"],
    ["158","台湾","小籠包","Taiwan","Xiaolongbao","Taiwán","Xiaolongbao","대만","샤오룽바오","臺灣","小籠包","台湾","小笼包"],
    ["356","インド","カレーとナン","India","Curry and naan","India","Curry con naan","인도","커리와 난","印度","咖哩和烤餅","印度","咖喱和烤饼"],
    ["360","インドネシア","ナシゴレン","Indonesia","Nasi goreng","Indonesia","Nasi goreng","인도네시아","나시고렝","印尼","印尼炒飯","印度尼西亚","印尼炒饭"],
    ["392","日本","にぎり寿司","Japan","Nigiri sushi","Japón","Sushi nigiri","일본","니기리즈시","日本","握壽司","日本","握寿司"],
    ["398","カザフスタン","りんご","Kazakhstan","Apple","Kazajistán","Manzana","카자흐스탄","사과","哈薩克","蘋果","哈萨克斯坦","苹果"],
    ["408","北朝鮮","平壌冷麺","North Korea","Pyongyang cold noodles","Corea del Norte","Fideos fríos de Pionyang","북한","평양냉면","北韓","平壤冷麵","朝鲜","平壤冷面"],
    ["410","韓国","キムチ","South Korea","Kimchi","Corea del Sur","Kimchi","대한민국","김치","南韓","韓式泡菜","韩国","韩式泡菜"],
    ["417","キルギス","くるみ","Kyrgyzstan","Walnuts","Kirguistán","Nueces","키르기스스탄","호두","吉爾吉斯","核桃","吉尔吉斯斯坦","核桃"],
    ["418","ラオス","カオニャオ（もち米）","Laos","Sticky rice","Laos","Arroz glutinoso","라오스","찹쌀밥","寮國","糯米飯","老挝","糯米饭"],
    ["458","マレーシア","ドリアン","Malaysia","Durian","Malasia","Durián","말레이시아","두리안","馬來西亞","榴槤","马来西亚","榴莲"],
    ["462","モルディブ","カツオ","Maldives","Skipjack tuna","Maldivas","Atún listado","몰디브","가다랑어","馬爾地夫","鰹魚","马尔代夫","鲣鱼"],
    ["496","モンゴル","カシミヤマフラー","Mongolia","Cashmere scarf","Mongolia","Bufanda de cachemira","몽골","캐시미어 목도리","蒙古","羊絨圍巾","蒙古","羊绒围巾"],
    ["524","ネパール","モモ（蒸し餃子）","Nepal","Momo dumplings","Nepal","Momos al vapor","네팔","모모 만두","尼泊爾","尼泊爾蒸餃","尼泊尔","尼泊尔蒸饺"],
    ["586","パキスタン","チキンビリヤニ","Pakistan","Chicken biryani","Pakistán","Biryani de pollo","파키스탄","치킨 비리야니","巴基斯坦","雞肉香料飯","巴基斯坦","鸡肉香料饭"],
    ["608","フィリピン","ハロハロ（かき氷）","Philippines","Halo-halo","Filipinas","Halo-halo","필리핀","할로할로","菲律賓","菲律賓什錦刨冰","菲律宾","菲律宾什锦刨冰"],
    ["626","東ティモール","コーヒー豆","Timor-Leste","Coffee beans","Timor Oriental","Café en grano","동티모르","커피 원두","東帝汶","咖啡豆","东帝汶","咖啡豆"],
    ["702","シンガポール","海南鶏飯","Singapore","Hainanese chicken rice","Singapur","Arroz con pollo de Hainan","싱가포르","하이난 치킨라이스","新加坡","海南雞飯","新加坡","海南鸡饭"],
    ["704","ベトナム","フォー","Vietnam","Phở","Vietnam","Phở","베트남","퍼 쌀국수","越南","越南河粉","越南","越南河粉"],
    ["762","タジキスタン","コットン","Tajikistan","Cotton","Tayikistán","Algodón","타지키스탄","목화","塔吉克","棉花","塔吉克斯坦","棉花"],
    ["764","タイ","マンゴー","Thailand","Mango","Tailandia","Mango","태국","망고","泰國","芒果","泰国","芒果"],
    ["795","トルクメニスタン","黄金の馬の置物","Turkmenistan","Golden horse figurine","Turkmenistán","Figura de caballo dorado","투르크메니스탄","황금 말 장식품","土庫曼","金馬擺飾","土库曼斯坦","金马摆件"],
    ["860","ウズベキスタン","リシタン陶器の絵皿","Uzbekistan","Rishtan ceramic plate","Uzbekistán","Plato de cerámica de Rishtán","우즈베키스탄","리슈탄 도자기 접시","烏茲別克","里什坦彩繪陶盤","乌兹别克斯坦","里什坦彩绘陶盘"]
  ];
  // Keep the first 30 IDs and tile positions stable. The second sheet
  // uses the same country order, with a distinct ID for each new souvenir.
  const travelSheet=new URL('deep-travel.webp',document.currentScript.src).href;
  const travel=[["手織りじゅうたん","Afghan carpet","Alfombra afgana","아프간 융단","阿富汗地毯","阿富汗地毯"],
    ["ダッカのリキシャ","Dhaka rickshaw","Riksha de Daca","다카 릭샤","達卡三輪車","达卡三轮车"],
    ["雷龍の置物","Thunder Dragon","Dragón del trueno","천둥용","雷龍","雷龙"],
    ["水上集落の家","Stilt house","Casa sobre pilotes","수상 가옥","水上屋","水上屋"],
    ["バガンの漆器","Bagan lacquerware","Laca de Bagán","바간 칠기","蒲甘漆器","蒲甘漆器"],
    ["アンコールワット","Angkor Wat","Angkor Wat","앙코르와트","吳哥窟","吴哥窟"],
    ["セイロンシナモン","Ceylon cinnamon","Canela de Ceilán","실론 계피","錫蘭肉桂","锡兰肉桂"],
    ["景徳鎮の青花磁器","Blue and white porcelain","Porcelana azul y blanca","징더전 청화백자","景德鎮青花瓷","景德镇青花瓷"],
    ["平渓の天灯","Pingxi sky lantern","Farol de Pingxi","핑시 천등","平溪天燈","平溪天灯"],
    ["タージ・マハル","Taj Mahal","Taj Mahal","타지마할","泰姬瑪哈陵","泰姬陵"],
    ["バティック","Batik","Batik","바틱","蠟染布","蜡染布"],
    ["折り鶴","Paper crane","Grulla de papel","종이학","紙鶴","纸鹤"],
    ["ドンブラ","Dombra","Dombra","돔브라","冬不拉","冬不拉"],
    ["白頭山の天池","Crater lake","Lago del cráter","백두산 천지","長白山天池","长白山天池"],
    ["韓服","Hanbok","Hanbok","한복","韓服","韩服"],
    ["アク・カルパク","Ak-kalpak","Ak-kalpak","아크칼파크","白氈帽","白毡帽"],
    ["ケーン","Khaen","Khaen","캔","笙","笙"],
    ["ツインタワー","Petronas Towers","Torres Petronas","페트로나스 타워","雙峰塔","双子塔"],
    ["ウミガメ","Sea turtle","Tortuga marina","바다거북","海龜","海龟"],
    ["ゲルの模型","Mongolian ger","Ger mongol","몽골 게르","蒙古包","蒙古包"],
    ["エベレスト","Everest","Everest","에베레스트","聖母峰","珠穆朗玛峰"],
    ["装飾トラック","Painted truck","Camión pintado","장식 트럭","彩繪卡車","彩绘卡车"],
    ["ジプニー","Jeepney","Yipni","지프니","吉普尼","吉普尼"],
    ["タイスの織物","Tais textile","Tejido tais","타이스 직물","泰斯織布","泰斯织布"],
    ["マーライオン","Merlion","Merlión","멀라이언","魚尾獅","鱼尾狮"],
    ["ノンラー","Conical hat","Sombrero cónico","논라","越南斗笠","越南斗笠"],
    ["チャカン刺しゅう","Chakan embroidery","Bordado chakan","차칸 자수","查坎刺繡","查坎刺绣"],
    ["ゾウの置物","Elephant figurine","Elefante","코끼리 모형","大象擺飾","大象摆件"],
    ["銀のペンダント","Silver pendant","Colgante de plata","은 펜던트","銀墜飾","银吊坠"],
    ["サマルカンドの青いドーム","Samarkand dome","Cúpula de Samarcanda","사마르칸트 돔","撒馬爾罕藍穹頂","撒马尔罕蓝穹顶"]];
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
      ja:[jp+'から♪',item,'ディープちゃんのおみやげ：'+jp+'・'+item,'片づける'],
      en:['From '+en+'!',food,'Gift from Deep: '+en+' · '+food,'Put away'],
      es:['¡De '+sp+'!',es,'Regalo de Deep: '+sp+' · '+es,'Guardar'],
      ko:[ko+'에서 왔어요!',kItem,'딥의 선물: '+ko+' · '+kItem,'치우기'],
      'zh-TW':['來自'+tw+'！',tItem,'蒂普的伴手禮：'+tw+'・'+tItem,'收起'],
      'zh-CN':['来自'+cn+'！',cItem,'蒂普的伴手礼：'+cn+'・'+cItem,'收起']
    };
    const names={
      ja:[jp,item],en:[en,food],es:[sp,es],ko:[ko,kItem],
      'zh-TW':[tw,tItem],'zh-CN':[cn,cItem]
    };
    const [place,product]=names[locale] || names.ja;
    const [line,sub,title,close]=labels[locale] || labels.ja;
    const tile=i>=originalCount?{sheet:travelSheet,slot:i-originalCount,cols:5}:null;
    return [line,sub,'deep-'+id,title,{i,close,place,product,...(tile?{tile}:{})}];
  });
  // Separately tracked: rare gifts never change the original souvenir or medal count.
  const rareSheet=new URL('rare-deep-gifts.webp',document.currentScript.src).href;
  const rareNames=[
    ['金のくじらちゃん','Golden Whale','Ballena dorada','황금 고래','金色鯨魚','金色鲸鱼'],
    ['金の蓮の花','Golden Lotus','Loto dorado','황금 연꽃','金色蓮花','金色莲花'],
    ['金の寺院','Golden Temple','Templo dorado','황금 사원','金色寺院','金色寺院']
  ];
  const li=Math.max(0,['ja','en','es','ko','zh-TW','zh-CN'].indexOf(locale));
  const rareSender=['ディープちゃん','Deep','Deep','딥','蒂普','蒂普'][li];
  const rareLine=['レアお土産が届いたよ！','A rare gift for you!','¡Un regalo raro!','희귀 선물이에요!','稀有伴手禮來了！','稀有伴手礼来了！'][li];
  const rareClose=['片づける','Collect','Guardar','수집','收藏','收藏'][li];
  const rareItems=rareNames.map((names,i)=>{
    const product=names[li];
    return [rareLine,product,'deep-rare-'+['whale','lotus','temple'][i],rareSender+' · '+product,{rare:true,i,close:rareClose,place:rareSender,product}];
  });
  function paint(el,gift){
    const {tile,rare}=gift[4],i=tile?tile.slot:gift[4].i;
    el.setAttribute('aria-label',gift[3]);
    const icon=document.createElement('span');
    icon.setAttribute('aria-hidden','true');
    icon.style.cssText='display:block;width:100%;height:100%;pointer-events:none;background-size:500% 600%;background-repeat:no-repeat';
    icon.style.backgroundImage='url("'+(rare?rareSheet:tile?tile.sheet:sheet)+'")';
    if(rare){
      icon.style.backgroundSize='200% 200%';
      icon.style.backgroundPosition=(i%2*100)+'% '+Math.floor(i/2)*100+'%';
    }else icon.style.backgroundPosition=(i%5*25)+'% '+Math.floor(i/5)*20+'%';
    el.appendChild(icon);
  }
  window.DeepGifts={items,rareItems,paint};
})();
