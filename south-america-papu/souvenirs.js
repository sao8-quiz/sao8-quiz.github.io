'use strict';
// Stable IDs preserve the original 13 discoveries and existing saves.
const SOUVENIRS = Object.fromEntries(DATA.map(({id})=>[id,[id,id+'2',...(id==='BR'?['BR3']:[])]]));
const SOUVENIR_IDS=Object.values(SOUVENIRS).flat();
const SOUVENIR_REGION=Object.fromEntries(Object.entries(SOUVENIRS).flatMap(([id,items])=>items.map(item=>[item,id])));
const LOCAL_TITLES={
 CO:['エメラルドを調査','Inspecting an emerald','調查祖母綠','调查祖母绿','에메랄드 조사','Examinar una esmeralda'],
 VE:['アレパを味見','Tasting an arepa','品嚐阿雷帕','品尝阿雷帕','아레파 맛보기','Probar una arepa'],
 GY:['滝を撮影','Photographing a waterfall','拍攝瀑布','拍摄瀑布','폭포 촬영','Fotografiar la cascada'],
 SR:['カヌーで探検','Canoe expedition','獨木舟探險','独木舟探险','카누 탐험','Explorar en canoa'],
 GF:['ロケットの打ち上げ見学','Watching a rocket launch','觀看火箭升空','观看火箭升空','로켓 발사 관찰','Ver un lanzamiento'],
 EC:['アオアシカツオドリのダンス','Blue-footed booby dance','藍腳鰹鳥之舞','蓝脚鲣鸟之舞','푸른발얼가니새 춤','Baile del piquero patiazul'],
 PE:['アルパカとふれあい','Meeting an alpaca','與羊駝互動','与羊驼互动','알파카 만나기','Conocer a una alpaca'],
 BR:['パンデイロでサンバ','Samba with a pandeiro','潘德羅鼓森巴舞','潘德罗鼓桑巴舞','판데이루 삼바','Samba con pandeiro'],
 BO:['ウユニ塩湖でジャンプ','Jumping at Salar de Uyuni','在烏尤尼鹽湖跳躍','在乌尤尼盐湖跳跃','우유니 소금사막에서 점프','Saltar en el salar de Uyuni'],
 PY:['ニャンドゥティを手作り','Making ñandutí lace','製作蜘蛛網蕾絲','制作蜘蛛网蕾丝','냐두티 레이스 만들기','Tejer ñandutí'],
 CL:['星空観察','Stargazing','觀察星空','观察星空','별 관측','Observar las estrellas'],
 AR:['バンドネオンを演奏','Playing the bandoneon','演奏班多鈕手風琴','演奏班多钮手风琴','반도네온 연주','Tocar el bandoneón'],
 UY:['サッカーボールでリフティング','Keepie-uppies','足球顛球','足球颠球','축구공 리프팅','Dar toques al balón']
};
Object.assign(TXT,{
 souvenirProgress:['お土産コレクション','Souvenirs','紀念品收藏','纪念品收藏','기념품 컬렉션','Recuerdos'],
 newSouvenir:['新しいお土産！','New souvenir!','新紀念品！','新纪念品！','새 기념품!','¡Nuevo recuerdo!'],
 localAction:['ご当地アクション','Local activity','當地活動','当地活动','현지 활동','Actividad local'],
 CO2:['エメラルドの原石','Emerald crystal','祖母綠原石','祖母绿原石','에메랄드 원석','Cristal de esmeralda'],
 VE2:['アレパ','Arepa','阿雷帕玉米餅','阿雷帕玉米饼','아레파','Arepa'],
 GY2:['カイエトゥール滝の絵はがき','Kaieteur Falls postcard','凱厄圖爾瀑布明信片','凯厄图尔瀑布明信片','카이에투르 폭포 엽서','Postal de las cataratas Kaieteur'],
 SR2:['パラマリボの木造家屋模型','Paramaribo wooden house model','巴拉馬利波木屋模型','帕拉马里博木屋模型','파라마리보 목조 가옥 모형','Maqueta de una casa de madera de Paramaribo'],
 GF2:['宇宙ロケットの模型','Space rocket model','太空火箭模型','太空火箭模型','우주 로켓 모형','Maqueta de un cohete espacial'],
 EC2:['赤道記念碑の模型','Equator monument model','赤道紀念碑模型','赤道纪念碑模型','적도 기념비 모형','Maqueta del monumento al ecuador'],
 PE2:['マチュピチュの模型','Machu Picchu model','馬丘比丘模型','马丘比丘模型','마추픽추 모형','Maqueta de Machu Picchu'],
 BR2:['パンデイロ','Pandeiro','潘德羅鼓','潘德罗鼓','판데이루','Pandeiro'],
 BR3:['ブラジルコーヒー','Brazilian coffee','巴西咖啡','巴西咖啡','브라질 커피','Café brasileño'],
 BO2:['ウユニ塩湖の絵はがき','Salar de Uyuni postcard','烏尤尼鹽湖明信片','乌尤尼盐湖明信片','우유니 소금사막 엽서','Postal del salar de Uyuni'],
 PY2:['チパ','Chipá cheese bread','奇帕起司麵包','奇帕芝士面包','치파 치즈빵','Chipá'],
 CL2:['モアイ像のレプリカ','Moai replica','摩艾石像複製品','摩艾石像复制品','모아이 석상 모형','Réplica de un moái'],
 AR2:['バンドネオン','Bandoneon','班多鈕手風琴','班多钮手风琴','반도네온','Bandoneón'],
 UY2:['サッカーボール','Soccer ball','足球','足球','축구공','Balón de fútbol']
});
Object.assign(JOURNAL,{
 CO2:['コロンビアのエメラルド。虫眼鏡で緑色の結晶をじっくり観察したよ。','A Colombian emerald. I admired its green crystals through my magnifier.','哥倫比亞的祖母綠。我用放大鏡仔細觀察綠色晶體。','哥伦比亚的祖母绿。我用放大镜仔细观察绿色晶体。','콜롬비아의 에메랄드. 돋보기로 초록빛 결정을 자세히 관찰했어.','Una esmeralda colombiana. Observé sus cristales verdes con mi lupa.'],
 VE2:['トウモロコシの粉で作るアレパ。具をたっぷりはさんで、探検のお昼ごはんにしたよ。','An arepa made with corn flour. I filled it for my expedition lunch.','用玉米粉做的阿雷帕，夾滿餡料當探險午餐。','用玉米粉做的阿雷帕，夹满馅料当探险午餐。','옥수수가루로 만든 아레파에 속을 채워 탐험 점심으로 먹었어.','Una arepa de harina de maíz, bien rellena para almorzar durante la expedición.'],
 GY2:['ガイアナのカイエトゥール滝。壮大な水しぶきを写真に残したよ。','Guyana’s Kaieteur Falls. I photographed its spectacular spray.','蓋亞那的凱厄圖爾瀑布。我拍下壯觀的水花。','圭亚那的凯厄图尔瀑布。我拍下壮观的水花。','가이아나의 카이에투르 폭포. 장대한 물보라를 사진에 담았어.','Las cataratas Kaieteur de Guyana. Fotografié su espectacular caída de agua.'],
 SR2:['パラマリボで出会った美しい木造建築。小さな模型も記念に持ち帰ったよ。','I saw beautiful wooden buildings in Paramaribo and brought home a little model.','在巴拉馬利波見到美麗的木造建築，我帶回一個小模型。','在帕拉马里博见到美丽的木造建筑，我带回一个小模型。','파라마리보의 아름다운 목조 건축을 보고 작은 모형도 가져왔어.','Vi hermosos edificios de madera en Paramaribo y traje una maqueta.'],
 GF2:['フランス領ギアナの宇宙センター。空へ旅立つロケットにわくわくしたよ。','At the space centre in French Guiana, I was thrilled to see a rocket head skyward.','在法屬圭亞那的太空中心，看火箭飛向天空真令人興奮。','在法属圭亚那的太空中心，看火箭飞向天空真令人兴奋。','프랑스령 기아나의 우주 센터에서 하늘로 날아가는 로켓을 보고 신났어.','En el centro espacial de la Guayana Francesa me emocionó ver un cohete rumbo al cielo.'],
 EC2:['赤道にちなんだ記念碑。地球の真ん中を旅する記念だよ。','A monument celebrating the equator, a reminder of our journey around the middle of the Earth.','紀念赤道的紀念碑，是地球中央之旅的回憶。','纪念赤道的纪念碑，是地球中央之旅的回忆。','적도를 기념하는 기념비. 지구 한가운데를 여행한 추억이야.','Un monumento al ecuador, recuerdo de nuestro viaje por la mitad del mundo.'],
 PE2:['アンデスの山にあるマチュピチュ。石造りの遺跡と段々畑を小さな模型にしたよ。','Machu Picchu in the Andes, with stone ruins and terraces in a miniature model.','安地斯山中的馬丘比丘。小模型重現石造遺跡與梯田。','安第斯山中的马丘比丘。小模型展现石造遗迹与梯田。','안데스산맥의 마추픽추. 석조 유적과 계단식 밭을 작은 모형에 담았어.','Machu Picchu en los Andes, con sus ruinas de piedra y terrazas en miniatura.'],
 BR2:['ブラジルの音楽でおなじみの打楽器。リズムに乗ってサンバを踊ったよ。','A percussion instrument familiar in Brazilian music. I danced to the samba rhythm.','巴西音樂中熟悉的打擊樂器，我跟著森巴節奏跳舞。','巴西音乐中熟悉的打击乐器，我跟着桑巴节奏跳舞。','브라질 음악의 타악기. 삼바 리듬에 맞춰 춤췄어.','Un instrumento de percusión de la música brasileña. Bailé al ritmo de la samba.'],
 BR3:['ブラジルのコーヒー豆。赤い実から香ばしい豆になるんだね。','Brazilian coffee beans. The red coffee cherries become fragrant roasted beans.','巴西咖啡豆。紅色咖啡果實會變成香氣四溢的烘焙豆。','巴西咖啡豆。红色咖啡果实会变成香气四溢的烘焙豆。','브라질 커피콩. 붉은 열매에서 향긋한 원두가 되는구나.','Café brasileño. Las cerezas rojas se convierten en granos tostados aromáticos.'],
 BO2:['雨水がたまったウユニ塩湖。空が鏡みたいに映る景色を絵はがきにしたよ。','Rainwater turns the Salar de Uyuni into a mirror of the sky. I saved the view on a postcard.','雨水讓烏尤尼鹽湖像鏡子般映出天空。我把景色留在明信片上。','雨水让乌尤尼盐湖像镜子般映出天空。我把景色留在明信片上。','빗물이 고인 우유니 소금사막에 하늘이 거울처럼 비쳤어. 엽서에 담았지.','El agua de lluvia hace del salar de Uyuni un espejo del cielo. Guardé la vista en una postal.'],
 PY2:['パラグアイで親しまれるチーズ入りの焼き菓子。いい香りにつられて一休み。','A baked cheese bread enjoyed in Paraguay. Its aroma called me to take a break.','巴拉圭常見的起司烤麵包。香氣讓我停下來休息。','巴拉圭常见的芝士烤面包。香气让我停下来休息。','파라과이에서 즐기는 치즈 빵. 고소한 향에 잠시 쉬었어.','Un pan de queso muy querido en Paraguay. Su aroma me invitó a tomar un descanso.'],
 CL2:['チリ領ラパ・ヌイのモアイ像。太平洋の島の文化を伝えるレプリカだよ。','A replica of a moai from Rapa Nui, a Chilean island in the Pacific.','來自智利領拉帕努伊島的摩艾石像模型，展現太平洋島嶼文化。','来自智利领拉帕努伊岛的摩艾石像模型，展现太平洋岛屿文化。','태평양의 칠레령 라파누이 모아이 석상 모형이야.','Una réplica de un moái de Rapa Nui, isla chilena en el Pacífico.'],
 AR2:['タンゴの音色を彩るバンドネオン。蛇腹を開いたり閉じたりして演奏するよ。','The bandoneon colours the sound of tango. You play it by opening and closing the bellows.','班多鈕手風琴為探戈增添音色，靠開合風箱演奏。','班多钮手风琴为探戈增添音色，靠开合风箱演奏。','탱고의 소리를 장식하는 반도네온. 주름통을 열고 닫으며 연주해.','El bandoneón da color al tango; se toca abriendo y cerrando el fuelle.'],
 UY2:['ウルグアイのサッカー文化にちなんで、ボールを記念に。リフティングにも挑戦したよ。','A ball to remember Uruguay’s football culture. I tried keeping it in the air.','用足球紀念烏拉圭的足球文化。我也挑戰了顛球。','用足球纪念乌拉圭的足球文化。我也挑战了颠球。','우루과이의 축구 문화를 기념해 공을 가져왔어. 리프팅에도 도전했지.','Un balón en recuerdo de la cultura futbolística de Uruguay. Probé a darle toques sin dejarlo caer.']
});

// The Sun Medal still celebrates visiting all 13 destinations, independently
// of the expanded souvenir collection.
JOURNAL.stage1=['虫眼鏡で手帳を見たら、小さな文字が。「13か国・地域すべてのお土産を集めよ」','My magnifying glass revealed tiny writing: “Collect a souvenir from every one of the 13 destinations.”','用放大鏡一看，手帳上有行小字：「收集全部13個地區的紀念品。」','用放大镜一看，手账上有行小字：“收集全部13个地区的纪念品。”','돋보기로 수첩을 보니 작은 글씨가 보여. ‘13곳 모두의 기념품을 모아라.’','Con la lupa leí unas letras diminutas: «Reúne un recuerdo de cada uno de los 13 destinos».'];
JOURNAL.stage3=['13か国・地域の記録がそろった！ リオの海に手帳をかざすと、ページの間から太陽のメダルが！','All 13 destinations are recorded! I held the journal up to the bay in Rio and out slipped the Sun Medal!','13個地區的紀錄齊了！我朝里約的海灣舉起手帳，太陽獎章從書頁間滑了出來！','13个地区的记录齐了！我朝里约的海湾举起手账，太阳奖章从书页间滑了出来！','13곳의 기록을 모두 모았어! 리우 바다를 향해 수첩을 들자 책장 사이에서 태양 메달이 나왔어!','¡Registré los 13 destinos! Alcé el diario frente al mar de Río y cayó la Medalla del Sol.'];
TXT.collectHint=['正解するたび、その地域の未発見のお土産を1つ獲得。ブラジルは3種類、それ以外は2種類で、全部で27種類！','Each correct answer earns one undiscovered souvenir from that destination. Brazil has three; every other destination has two, for 27 in total!','每次答對可獲得當地一件尚未發現的紀念品。巴西3種、其他各2種，共27種！','每次答对可获得当地一件尚未发现的纪念品。巴西3种、其他各2种，共27种！','정답을 맞힐 때마다 그 지역의 미발견 기념품을 하나 얻어요. 브라질 3종, 나머지 2종씩 총 27종!','Cada acierto da un recuerdo aún no descubierto de ese destino. Brasil tiene tres y los demás dos: ¡27 en total!'];
