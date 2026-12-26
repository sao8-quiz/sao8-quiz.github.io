// Prefecture order matches the 8-column illustration sheet. CN defaults to TW for identical spellings.
(function(){
  const sheet=new URL('sana-gifts.webp',document.currentScript.src).href;
  const rows=[
    ["北海道","カニ","Hokkaido","Crab","Cangrejo","홋카이도","게","北海道","螃蟹"],
    ["青森","りんご","Aomori","Apple","Manzana","아오모리","사과","青森","蘋果","青森","苹果"],
    ["岩手","わんこそば","Iwate","Wanko soba","Soba wanko","이와테","완코소바","岩手","碗子蕎麥麵","岩手","碗子荞麦面"],
    ["宮城","ずんだ餅","Miyagi","Zunda mochi","Mochi de edamame","미야기","즌다모치","宮城","毛豆麻糬","宫城","毛豆麻薯"],
    ["秋田","きりたんぽ","Akita","Kiritanpo","Kiritanpo","아키타","기리탄포","秋田","烤米棒"],
    ["山形","さくらんぼ","Yamagata","Cherries","Cerezas","야마가타","체리","山形","櫻桃","山形","樱桃"],
    ["福島","赤べこ","Fukushima","Akabeko doll","Muñeco akabeko","후쿠시마","아카베코","福島","紅牛玩偶","福岛","红牛玩偶"],
    ["茨城","納豆","Ibaraki","Natto","Natto","이바라키","낫토","茨城","納豆","茨城","纳豆"],
    ["栃木","いちご","Tochigi","Strawberry","Fresa","도치기","딸기","栃木","草莓"],
    ["群馬","だるま","Gunma","Daruma doll","Daruma","군마","다루마","群馬","達摩不倒翁","群马","达摩不倒翁"],
    ["埼玉","せんべい","Saitama","Rice crackers","Galletas de arroz","사이타마","센베이","埼玉","仙貝","埼玉","米饼"],
    ["千葉","落花生","Chiba","Peanuts","Cacahuetes","지바","땅콩","千葉","花生","千叶","花生"],
    ["東京","江戸切子","Tokyo","Edo cut glass","Cristal Edo Kiriko","도쿄","에도 키리코","東京","江戶切子","东京","江户切子"],
    ["神奈川","シウマイ","Kanagawa","Shumai","Siu mai","가나가와","슈마이","神奈川","燒賣","神奈川","烧卖"],
    ["新潟","米俵","Niigata","Rice bale","Fardo de arroz","니가타","쌀가마니","新潟","米俵","新潟","稻草米包"],
    ["富山","ホタルイカ","Toyama","Firefly squid","Calamar luciérnaga","도야마","반딧불오징어","富山","螢烏賊","富山","萤乌贼"],
    ["石川","金箔ソフト","Ishikawa","Gold leaf ice cream","Helado con pan de oro","이시카와","금박 아이스크림","石川","金箔霜淇淋","石川","金箔冰淇淋"],
    ["福井","めがね","Fukui","Glasses","Gafas","후쿠이","안경","福井","眼鏡","福井","眼镜"],
    ["山梨","ぶどう","Yamanashi","Grapes","Uvas","야마나시","포도","山梨","葡萄"],
    ["長野","ざるそば","Nagano","Zaru soba","Soba frío","나가노","자루소바","長野","笊蕎麥麵","长野","笼屉荞麦面"],
    ["岐阜","さるぼぼ","Gifu","Sarubobo doll","Muñeco sarubobo","기후","사루보보","岐阜","猿寶寶","岐阜","猿宝宝"],
    ["静岡","お茶","Shizuoka","Green tea","Té verde","시즈오카","녹차","靜岡","綠茶","静冈","绿茶"],
    ["愛知","味噌カツ","Aichi","Miso katsu","Cerdo con miso","아이치","미소카츠","愛知","味噌豬排","爱知","味噌猪排"],
    ["三重","伊勢えび","Mie","Spiny lobster","Langosta","미에","닭새우","三重","伊勢龍蝦","三重","伊势龙虾"],
    ["滋賀","信楽焼たぬき","Shiga","Shigaraki tanuki","Tanuki de Shigaraki","시가","시가라키 너구리","滋賀","信樂燒狸貓","滋贺","信乐烧狸猫"],
    ["京都","生八つ橋","Kyoto","Nama yatsuhashi","Nama yatsuhashi","교토","나마야쓰하시","京都","生八橋","京都","生八桥"],
    ["大阪","たこ焼き","Osaka","Takoyaki","Takoyaki","오사카","타코야키","大阪","章魚燒","大阪","章鱼烧"],
    ["兵庫","タコ","Hyogo","Octopus","Pulpo","효고","문어","兵庫","章魚","兵库","章鱼"],
    ["奈良","柿の葉寿司","Nara","Persimmon leaf sushi","Sushi en hoja de caqui","나라","감잎 초밥","奈良","柿葉壽司","奈良","柿叶寿司"],
    ["和歌山","梅干し","Wakayama","Pickled plums","Ciruelas en sal","와카야마","우메보시","和歌山","梅干"],
    ["鳥取","梨","Tottori","Pear","Pera","돗토리","배","鳥取","梨","鸟取","梨"],
    ["島根","しじみ","Shimane","Shijimi clams","Almejas shijimi","시마네","재첩","島根","蜆","岛根","蚬"],
    ["岡山","桃","Okayama","Peach","Melocotón","오카야마","복숭아","岡山","水蜜桃","冈山","水蜜桃"],
    ["広島","もみじ饅頭","Hiroshima","Momiji manju","Momiji manju","히로시마","모미지 만주","廣島","楓葉饅頭","广岛","枫叶馒头"],
    ["山口","ふぐ","Yamaguchi","Pufferfish","Pez globo","야마구치","복어","山口","河豚"],
    ["徳島","なると金時","Tokushima","Naruto sweet potato","Boniato de Naruto","도쿠시마","나루토 고구마","德島","鳴門金時地瓜","德岛","鸣门金时红薯"],
    ["香川","うどん","Kagawa","Udon","Udon","가가와","우동","香川","烏龍麵","香川","乌冬面"],
    ["愛媛","みかん","Ehime","Mandarin","Mandarina","에히메","귤","愛媛","蜜柑","爱媛","蜜柑"],
    ["高知","カツオ","Kochi","Bonito","Bonito","고치","가다랑어","高知","鰹魚","高知","鲣鱼"],
    ["福岡","明太子","Fukuoka","Spicy cod roe","Huevas picantes","후쿠오카","명란젓","福岡","明太子","福冈","明太子"],
    ["佐賀","有田焼","Saga","Arita porcelain","Porcelana de Arita","사가","아리타 도자기","佐賀","有田燒","佐贺","有田烧"],
    ["長崎","カステラ","Nagasaki","Castella cake","Bizcocho castella","나가사키","카스텔라","長崎","蜂蜜蛋糕","长崎","蜂蜜蛋糕"],
    ["熊本","スイカ","Kumamoto","Watermelon","Sandía","구마모토","수박","熊本","西瓜"],
    ["大分","かぼす","Oita","Kabosu citrus","Cítrico kabosu","오이타","가보스","大分","香母酢","大分","卡波苏柑橘"],
    ["宮崎","マンゴー","Miyazaki","Mango","Mango","미야자키","망고","宮崎","芒果","宫崎","芒果"],
    ["鹿児島","黒豚","Kagoshima","Black pig","Cerdo negro","가고시마","흑돼지","鹿兒島","黑豬","鹿儿岛","黑猪"],
    ["沖縄","パイナップル","Okinawa","Pineapple","Piña","오키나와","파인애플","沖繩","鳳梨","冲绳","菠萝"]
  ];
  const locale=new URLSearchParams(location.search).get('lang') || (/en\.html$/.test(location.pathname)?'en':'ja');
  const items=rows.map(([jp,item,en,food,es,ko,kItem,tw,tItem,cn=tw,cItem=tItem],i)=>{
    const labels={
      ja:[jp+'からだよ！',item+'をどうぞ！','サナちゃんのおみやげ：'+jp+'・'+item,'片づける'],
      en:['From '+en+'!',food,'Gift from Sana: '+en+' · '+food,'Put away'],
      es:['¡De '+en+'!',es,'Regalo de Sana: '+en+' · '+es,'Guardar'],
      ko:[ko+'에서 왔어요!',kItem,'사나의 선물: '+ko+' · '+kItem,'치우기'],
      'zh-TW':['來自'+tw+'！',tItem,'Sana 的伴手禮：'+tw+'・'+tItem,'收起'],
      'zh-CN':['来自'+cn+'！',cItem,'Sana 的伴手礼：'+cn+'・'+cItem,'收起']
    };
    const suffix=jp==='北海道'?'':jp==='東京'?'都':jp==='京都'||jp==='大阪'?'府':'県';
    const names={
      ja:['日本・'+jp+suffix,item],
      en:[en+', Japan',food], es:[en+', Japón',es],
      ko:['일본 · '+ko+({'県':'현','府':'부','都':'도'}[suffix]||''),kItem],
      'zh-TW':['日本・'+tw+suffix.replace('県','縣'),tItem],
      'zh-CN':['日本・'+cn+suffix.replace('県','县'),cItem]
    };
    const [place,product]=names[locale] || names.ja;
    const [line,sub,title,close]=labels[locale] || labels.ja;
    const fullTitle=location.pathname.includes('/usa-muse/') ? ({
      ja:'サナちゃんのおみやげ：',en:'Gift from Sana: ',es:'Regalo de Sana: ',ko:'사나의 선물: ',
      'zh-TW':'Sana 的伴手禮：','zh-CN':'Sana 的伴手礼：'
    }[locale]||'')+place+' · '+product : title;
    return [line,sub,'sana-'+(i+1),fullTitle,{i,close,place,product}];
  });
  function paint(el,gift){
    const {i}=gift[4];
    el.setAttribute('aria-label',gift[3]);
    const icon=document.createElement('span');
    icon.setAttribute('aria-hidden','true');
    icon.style.cssText='display:block;width:100%;height:100%;pointer-events:none;background-size:800% 600%;background-repeat:no-repeat';
    icon.style.backgroundImage='url("'+sheet+'")';
    icon.style.backgroundPosition=(i%8*100/7)+'% '+Math.floor(i/8)*20+'%';
    el.appendChild(icon);
  }
  window.SanaGifts={items,paint};
})();
