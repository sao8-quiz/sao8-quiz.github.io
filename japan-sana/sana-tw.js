// Taiwan edition shares the Japanese quiz engine, saved answers and entitlements.
(()=>{
'use strict';
const $=id=>document.getElementById(id);
const title=$('sanaTitle'),link=$('langSwitch'),map=$('mapLangSwitch');
if(!title||!link||$('sanaLanguages'))return;
const root=document.documentElement;
const english=root.lang.startsWith('en');
const tw=!english&&new URLSearchParams(location.search).get('lang')==='zh-TW';
const current=tw?2:english?1:0;
const style=document.createElement('style');
style.textContent=`
#sanaLanguages{background:#fff9ef;color:#481327;border:2px solid #ca9144;border-radius:18px;padding:14px;width:min(78vw,285px);box-shadow:0 8px 36px #20041c55}
#sanaLanguages::backdrop{background:#18071888}
#sanaLanguages a{display:block;text-align:center;padding:12px;margin:6px;border:1px solid #cfa974;border-radius:11px;background:white;color:#631937;font:bold 17px system-ui;text-decoration:none}
#sanaLanguages a[aria-current]{color:#fff7db;background:#781e41}
#sanaLanguages button{display:block;margin:0 0 0 auto;background:none;color:#611436;border:none;font-size:24px;line-height:1.25;cursor:pointer}
#sanaTWLogo{position:absolute;z-index:3;pointer-events:none;left:11%;width:78%;top:9.65%;height:19.3%;display:grid;place-content:center;text-align:center;color:#fff2bb;background:radial-gradient(ellipse,#a82449 0%,#720f38 60%,#430b27);border:double .85cqw #ffcb72;box-shadow:0 0 0 .35cqw #671534,0 1cqw 1.8cqw #34001888,inset 0 0 1.8cqw #30031b;border-radius:48% 48% 30% 30%/35% 35% 24% 24%;font:900 7.4cqw/1.07 "PingFang TC","Microsoft JhengHei",system-ui,sans-serif;text-shadow:0 .5cqw #450723,0 .7cqw .7cqw #350424;box-sizing:border-box}
#sanaTWLogo small{font-size:4.1cqw;letter-spacing:.16em;color:#fff5de}
#sanaTWLogo strong{font-size:11.6cqw;letter-spacing:.06em;color:#ffda79}
.cq-night #sanaTWLogo{background:radial-gradient(ellipse,#70214d,#320e36 80%)}
html[lang="zh-TW"] .mode-btn{white-space:nowrap;padding-inline:2px}
html[lang="zh-TW"] .map-help-panel p{font-size:15px;line-height:1.65;margin:.6em 0}
html[lang="zh-TW"] #mapLangSwitch{padding:0 4px}
`;
document.head.append(style);
const dialog=document.createElement('dialog');dialog.id='sanaLanguages';
const label=['言語を選択','Choose language','選擇語言'][current];
dialog.setAttribute('aria-label',label);
dialog.innerHTML='<button type="button">×</button><a lang="ja">日本語</a><a lang="en">English</a><a lang="zh-TW">繁體中文</a>';
document.body.append(dialog);
const close=dialog.querySelector('button');
close.setAttribute('aria-label',['閉じる','Close','關閉'][current]);close.onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog)dialog.close()};
for(const anchor of [link,map]){
 if(!anchor)continue;
 anchor.setAttribute('aria-label',label);anchor.setAttribute('aria-haspopup','dialog');anchor.title=label;
 anchor.removeAttribute('hreflang');anchor.lang=['ja','en','zh-TW'][current];
 anchor.textContent=anchor===map?'🌐':['🌐 言語','🌐 Language','🌐 語言'][current];
 if(english&&anchor===link)anchor.style.setProperty('font-size','min(2.42cqw,16px)','important');
 anchor.addEventListener('click',e=>{
  e.preventDefault();e.stopPropagation();
  dialog.querySelectorAll('a').forEach((a,i)=>{
   const url=new URL(['./','en.html','./?lang=zh-TW'][i],location.href);
   if(anchor===map)url.searchParams.set('play','1');
   a.href=url.href;
   if(i===current){a.setAttribute('aria-current','page');a.onclick=ev=>{ev.preventDefault();dialog.close()}}
  });
  dialog.showModal();
 },true);
}
if(!tw)return;
root.lang='zh-TW';
document.title='跟著紗奈玩日本地圖測驗｜日本47都道府縣';
const logo=document.createElement('div');logo.id='sanaTWLogo';
logo.innerHTML='<small>✦ 跟著紗奈遊日本 ✦</small><b>日本47都道府縣</b><strong>地圖測驗</strong>';
link.closest('.sana-splash').append(logo);

const words=new Map("ゲームスタート|開始遊戲\n初回・続きから|初次遊玩或繼續\nもう一度最初から|重新開始\n記録を残してやり直す|保留紀錄，重新挑戰\n完全リセットして|清除全部資料\n最初から|從頭開始\n全記録・設定を消去|刪除所有紀錄與設定\n購入方法|購買方式\n300円|300 日圓\n購入版|完整版\n体験版|體驗版\n買い切り・追加料金なし|一次買斷，無額外費用\nBOOTHで購入。|在 BOOTH 購買。\nPDFで6桁のコードを確認。|查看 PDF 內的六位數解鎖碼。\n「アンロック」で入力。|點選「解鎖」並輸入解鎖碼。\n購入特典|購買特典\n全モード・全ボイス|所有模式與語音\n47都道府県クリアで|完成全日本 47 都道府縣挑戰，\nシークレット衣装を解放！|就能解鎖隱藏服裝！\n購入版バッジを押すと、まれに|點選完整版徽章，有機會看到\nシークレットポーズが登場！|隱藏動作！\nBOOTHで購入する|前往 BOOTH 購買\nアンロック|解鎖\n購入版のアンロック|解鎖完整版\n購入後のPDFに記載された|請輸入購買後在 PDF 中取得的\n6桁のコードを入力してください。|六位數解鎖碼。\n6桁の数字を入力してください。|請輸入六位數字。\nこのブラウザでは確認できません|這個瀏覽器無法驗證解鎖碼\n保存できません。ブラウザの設定を確認してください。|無法儲存，請檢查瀏覽器設定。\nコードが違います。もう一度お確かめください|解鎖碼錯誤，請再確認一次\n他シリーズ|其他系列\nミューちゃん|繆\n全米50州地図クイズ|美國50州地圖測驗\nロックちゃん|洛克\nヨーロッパ地図クイズ|歐洲地圖測驗\nディープちゃん|蒂普\nアジア地図クイズ|亞洲地圖測驗\nサナちゃんについて|認識紗奈\nサナちゃん|紗奈\n5人目のエージェント秘書|第 5 位特務祕書\n出身地|來自\nこんにちは、サナです！|大家好，我是紗奈！\n仲間の中で|在夥伴當中，\n日本国籍|擁有日本國籍的\nなのは私だけなんですよ。|只有我喔！\n泳ぐのが得意です。海にぷかぷか浮かんで、のんびり雲を眺めるのも好きです。|我很會游泳，也喜歡漂在海上，悠閒地看著雲朵。\n大好物は|我最喜歡吃\nお寿司|壽司\n。旅先で食べたお寿司の絵を、地図に描き込んでいるんです。|。每次旅行，我都會把吃過的壽司畫在地圖上。\n富山県にはますずし、奈良県には柿の葉ずし。……見てたらおなかがすいてきちゃった。|富山的鱒魚壽司、奈良的柿葉壽司……看著看著就餓了！\n一緒に|一起走遍\n日本全国47都道府県|日本全國47都道府縣\nを巡りましょう！|吧！\nあなたの町ではどんなお寿司を食べますか？|你的家鄉有什麼樣的壽司呢？\n私の地図にも描かせてくださいね。|也讓我畫在地圖上吧！\n公式リンク|官方連結\n遊び方|遊戲說明\nインストール方法|安裝方式\nナイトモード|夜間模式\n地図クイズ|地圖測驗\n正解|答對\n連続|連對\n県|縣\nクイズ|測驗\nランダム|隨機\n漢字入力|輸入漢字\n地域順|依地區\nシルエット|看輪廓\n県旗|旗幟\n県庁|首府\n50音別|五十音\n50音順|五十音\n苦手県庁|易錯首府\n逆引き|找位置\n学習|學習\n苦手県|易錯題\n自動解説|自動導覽\nタイトル|首頁\n地域|地區\n全国|全國\nハイライトされている都道府県はどこ?|標示的地區是哪個都道府縣？\nハイライトされている都道府県の県庁所在地は?|標示地區的政府所在地在哪裡？\n県庁所在地はどこの都道府県? 地図から探してタップ|這是哪個都道府縣的政府所在地？請點選地圖\n地図から探してタップ|請在地圖上點選正確的位置\nこの県旗はどの都道府県?|這是哪個都道府縣的旗幟？\nこの県旗はどの都道府県？|這是哪個都道府縣的旗幟？\nこのシルエットはどの都道府県?|這是哪個都道府縣的輪廓？\nヒント（県庁所在地）|提示（政府所在地）\n都道府県名を漢字で入力|請輸入都道府縣的漢字名稱\n答える|送出\n惜しい！そこは隣の県です。もう一度どうぞ|差一點！那是相鄰的縣，再試一次。\n惜しい！名前が似ています。もう一度どうぞ|名稱很像，再試一次！\n惜しい！字が少し違います。もう一度どうぞ|有個字不太對，再試一次！\n惜しい！読みが少し違います。もう一度どうぞ|讀音有點不同，再試一次！\n対象|範圍\n隣の都府県|相鄰地區\n目次|目錄\n前のカテゴリ|上一個主題\n次のカテゴリ|下一個主題\n再生・一時停止|播放或暫停\n切り替えの速さ|播放速度\nふつう|普通\nはやい|快\nゆっくり|慢\nつぎへ|下一題\n終了|結束\nこのモード、コンプリート！|完成這個模式了！\nノーミス達成！ おめでとう！|全答對了！恭喜！\n前の地方|上一區\nもう一度|再玩一次\n次の地方|下一區\n制作者を応援する（Ofuse）|支持創作者（Ofuse）\nこのモードを最初からやり直しますか？|要重新開始這個模式嗎？\n（このモードの進捗が消えます）|（將清除這個模式的進度）\nキャンセル|取消\nはい、やり直す|確定重新開始\nすべてのモードの進捗（どこまで進んだか）を|要清除所有模式的遊戲進度，\nリセットして最初からやり直しますか？|從頭開始嗎？\n（苦手県・苦手県庁・豆知識図鑑・習得マップの記録は消えません）|（會保留易錯題、小知識圖鑑與學習地圖的紀錄）\nはい、全消去する|確定清除進度\nこの機能は購入版でお楽しみいただけます|購買完整版即可使用這項功能\n（購入後に届くコードを入れると、このページのまま全部遊べます）|（輸入購買後取得的解鎖碼，即可在這裡使用全部功能）\n購入済みの方はコードを入力|已購買者請輸入解鎖碼\n解除|解鎖\nとじる|關閉\n購入版を見る|查看完整版\n自動解説の目次|自動導覽目錄\n習得マップ|學習地圖\n習得|已掌握\n練習中|練習中\n苦手|待加強\nまだ|未練習\n都道府県をタップすると記録が見られます|點選都道府縣即可查看紀錄\n県名・場所のクイズ（県庁クイズと50音順をのぞく）の正解・まちがいを記録します。|記錄地名與位置測驗的答題結果，不含首府測驗與五十音模式。\n習得＝正解2回以上で正解率8割以上|答對至少兩次，且正確率達 80% 即為已掌握\n豆知識図鑑|小知識圖鑑\nサナちゃんの着せ替え|幫紗奈換裝\nクイズをクリアして衣装を集めよう！|完成挑戰，收集更多服裝！\n閉じる|關閉\n桜色の浴衣|櫻花粉浴衣\n水色の浴衣|水藍色浴衣\n藤色の浴衣|藤紫色浴衣\n和風メイド服|日式女僕裝\n着替える|換裝\n解放済み・着替える|已解鎖，換裝\n選択中|使用中\n探す都道府県が赤く光ります|目標區域會亮紅燈\n間違えても何度でもやり直せます|答錯也可以重試\n近くの3〜4都道府県の中から探します|從附近的 3～4 個地區找出答案\nヒントなし・日本全体から探します|沒有提示，請從全日本找出答案\nタップは1回きり！|只有一次機會！\n拡大表示切替|切換放大顯示\n表示モード切り替え|切換顯示模式\nタイトルに戻る|回到首頁\n全データ消去|清除全部資料\nゲーム開始の選択肢|開始遊戲選項\nサナちゃんの表示|顯示紗奈\nサナちゃんの自動お散歩を切り替える|切換紗奈自動散步\nタイトル画面のボイスを切り替える|切換首頁語音\n体験版：ピースポーズを切り替える|體驗版：切換勝利手勢\n購入版限定のポーズ切替|切換完整版專屬姿勢\n逆引きの出題範囲を地域で絞り込む|選擇找位置的出題地區\n🏔️ 海に面していない県（内陸県）|🏔️ 內陸縣\n🏛️ 世界遺産がある都道府県|🏛️ 擁有世界遺產的地區\n🌊 太平洋に面する県|🌊 面向太平洋\n🌊 日本海に面する県|🌊 面向日本海\n🌊 瀬戸内海に面する県|🌊 面向瀨戶內海\n🏝️ 他の都道府県と陸路で接しない（北海道・沖縄）|🏝️ 與其他都道府縣沒有陸地相連的地區\n🤝 隣接する都道府県が最も多い県|🤝 相鄰縣最多的縣\n🤝 陸上で隣接する県が1つだけの県|🤝 陸地上僅與一縣相鄰的縣\n📏 面積が最も広い都道府県|📏 面積最大的地區\n📏 面積が最も狭い都道府県|📏 面積最小的地區\n👥 人口が最も多い都道府県|👥 人口最多的地區\n👥 人口が最も少ない県|👥 人口最少的縣\n🏙️ 政令指定都市がある道府県|🏙️ 設有政令指定都市的地區\n🏞️ 名前に「川」の字が入る県|🏞️ 名稱含「川」的縣\n🏙️ 県名と県庁所在地の都市名が異なる道県|🏙️ 政府所在地與縣名不同的地區\n🏝️ 名前に「島」の字が入る県|🏝️ 名稱含「島」的縣\n⛰️ 名前に「山」の字が入る県|⛰️ 名稱含「山」的縣\n🏳️ 白地の県旗|🏳️ 白底旗幟\n💜 紫の県旗|💜 紫底旗幟\n🔤 カタカナを図案化した県旗|🔤 以片假名設計的旗幟\n🔡 ひらがなを図案化した県旗|🔡 以平假名設計的旗幟\n🈁 漢字を図案化した県旗|🈁 以漢字設計的旗幟\n🗾 県の形を描いた県旗|🗾 以地形設計的旗幟\n🕊️ 鳥の形の県旗|🕊️ 鳥形旗幟\n🌸 花や植物をかたどった県旗|🌸 花草圖案的旗幟\n海に面していない内陸の県です。日本には全部で8つあります。|日本共有八個不靠海的內陸縣。\n日本には現在26件の世界遺産があり、そのいずれかがある都道府県は全国で28あります。|看看哪些都道府縣擁有世界遺產。\n気象庁の津波予報区分類をもとにした、太平洋沿岸の都道府県です。|這些地區沿著太平洋分布。\n気象庁の津波予報区分類をもとにした、日本海沿岸の道府県です。|這些地區面向日本海。\n環境省「瀬戸内海国立公園」の指定区域にまたがる府県です。|這些府縣涵蓋瀨戶內海國立公園的範圍。\n本州・四国・九州のいずれとも陸続きでない、唯一の道県です。|北海道和沖繩都與其他都道府縣隔海相望。\n長野県は群馬・埼玉・山梨・静岡・愛知・岐阜・富山・新潟の8県に隣接し、全国で最も隣接県が多い県です。|長野與群馬、埼玉、山梨、靜岡、愛知、岐阜、富山及新潟相鄰。\n長崎県が陸上で隣接しているのは佐賀県だけで、北海道・沖縄（隣接0県）を除くと全国で最も隣接県が少ない県です。|長崎在陸地上只與佐賀相鄰。\n北海道は面積約8.3万km²で、全国の都道府県の中で最も広い道です。|北海道的面積約為 8.3 萬平方公里。\n香川県は面積約1,877km²で、全国の都道府県の中で最も狭い県です。|香川的面積約為 1,877 平方公里。\n東京都は人口約1,400万人で、全国で最も人口が多い都道府県です。|東京是日本人口最多的都道府縣。\n鳥取県は人口約54万人で、全国で最も人口が少ない県です。|鳥取是日本人口最少的縣。\n全国20の政令指定都市のうち、いずれかが置かれている15の道府県です。|找出設有政令指定都市的地區。\n都道府県名に「川」の字が入る県です。|看看哪些縣名有「川」字。\n県名と県庁所在地の都市名が異なる道県です（例: 神奈川県の県庁所在地は横浜市）。|例如神奈川縣的政府所在地是橫濱市。\n都道府県名に「島」の字が入る県です。|看看哪些縣名有「島」字。\n都道府県名に「山」の字が入る県です。|看看哪些縣名有「山」字。\n白地の県旗は11県。模様の色は県ごとにさまざまです。|共有 11 面白底旗幟，圖案的顏色各不相同。\n紫（赤紫を含む）を地色にしているのは群馬・東京・山梨・京都・岡山。東京の紫は「江戸紫」です。|群馬、東京、山梨、京都及岡山使用紫色系的底色。\n秋田の「ア」、長野と奈良の「ナ」、和歌山の「ワ」、熊本の「ク」など、県名のカタカナを形にした県旗です。|例如秋田的「ア」與熊本的「ク」。\n宮城と三重の「み」、福島の「ふ」、愛知の「あ」、富山・鳥取・高知の「と」など、県名のひらがなを形にした県旗です。|例如宮城、三重的「み」與福島的「ふ」。\n岩手の「岩」、神奈川の「神」、岐阜の「岐」、兵庫の「兵」、大分の「大」など、県名の漢字を形にした県旗です。|例如岩手的「岩」與岐阜的「岐」。\n青森・静岡・鹿児島の県旗は、県の形（地形）を図案化しています。静岡は富士山も一緒です。|青森、靜岡和鹿兒島的旗幟融入當地輪廓。\n鳥取の「と」、山口の「山口」、徳島の「とく」、長崎の「N」は、どれも飛ぶ鳥の形に図案化されています。|鳥取、山口、德島和長崎的旗幟都有飛鳥的意象。\n宮城はハギ、茨城はバラ、千葉は菜の花、福井は若葉、愛媛はみかんの花、福岡は梅、佐賀はクスの花をかたどっています。|留意茨城的玫瑰與福岡的梅花。\n北海道は、47都道府県の中で最も面積が広い都道府県です。本州とは陸続きではありません。|北海道是面積最大的都道府縣，與本州隔海相望。\n東北地方は、本州の北部にある、6つの県から成る地方です。|東北位於本州北部，由六個縣組成。\n関東地方は、東京都を中心に、日本の人口の約3割が集まる地方です。|關東以東京都為中心。\n中部地方は、日本列島のほぼ中央にある、9県から成る地方区分です（地方区分の中で最多の県数）。|中部位於日本列島中央，包含九個縣。\n近畿地方は、大阪・京都など、かつて都が置かれてきた歴史ある地方です。|近畿有大阪、京都等歷史悠久的城市。\n中国地方は、本州の西側にある地方で、瀬戸内海側と日本海側で気候が大きく異なります。|中國地方位於本州西部，日本海側和瀨戶內海側氣候差異很大。\n四国地方は、本州・北海道・九州と並ぶ日本列島の主要な島のひとつで、4県から成ります。|四國是日本的四大島之一，由四個縣組成。\n九州地方は、本州の南西にある島で、7つの県から成ります。|九州位於本州西南方，包含七個縣。\n沖縄県は、日本最南端・最西端の島々から成る、亜熱帯の気候の県です。|沖繩由許多島嶼組成，氣候溫暖。".split("\n").map(row=>row.split("|")));
const facts=["北海道位於日本最北端，是面積最大的都道府縣。","青森以盛產蘋果聞名。","岩手的面積在日本僅次於北海道。","仙台市是東北地方人口最多的城市。","秋田是秋田犬的故鄉。","山形以盛產櫻桃聞名。","福島盛產水蜜桃與梨子。","茨城縣的水戶市以納豆聞名。","栃木位於關東內陸，沒有海岸線。","群馬是沒有海岸線的內陸縣。","埼玉位於東京北側，是內陸縣。","成田國際機場和東京迪士尼度假區都在千葉縣。","東京是日本的首都。","橫濱中華街就在神奈川縣。","新潟是越光米的著名產地。","富山灣的冬季鰤魚與螢烏賊是當地名產。","金澤市的兼六園是日本三名園之一。","福井縣面向若狹灣。","山梨是四面環山的內陸縣。","長野與八個縣相鄰。","岐阜位於本州內陸。","靜岡是日本主要的綠茶產地之一。","愛知是日本汽車工業的重鎮。","伊勢神宮位於三重縣。","滋賀縣雖然不靠海，卻有琵琶湖。","古都京都以神社與寺院聞名。","大阪曾被稱為「天下的廚房」。","兵庫以神戶港和神戶牛聞名。","奈良位於近畿內陸，以柿葉壽司聞名。","和歌山盛產蜜柑與南高梅。","鳥取是日本人口最少的縣。","出雲大社位於島根縣。","岡山與桃太郎傳說淵源深厚。","廣島市的原爆圓頂館是世界遺產。","山口位於本州最西端。","德島的鳴門海峽以漩渦聞名。","香川是全日本面積最小的縣。","愛媛是日本主要的蜜柑產地之一。","高知是坂本龍馬的故鄉。","福岡市是九州最大的城市。","佐賀以有田燒和伊萬里燒聞名。","鎖國時期，長崎的出島仍是對外貿易的窗口。","熊本的阿蘇山擁有巨大的破火山口。","大分以別府和由布院等溫泉勝地聞名。","宮崎的代表美食有芒果和炭烤土雞。","鹿兒島的櫻島是一座活火山。","沖繩由許多島嶼組成，擁有豐富的海洋景觀。"];

for(const [i,fact] of facts.entries()){
 const code=String(i+1).padStart(2,'0');
 const list=window.TRIVIA_DATA?.[code]?.facts;
 if(list)list.splice(0,list.length,fact);
}

// Keep names in the game model unchanged for scoring, storage, and tour filters.
const chars={'県':'縣','広':'廣','静':'靜','徳':'德','児':'兒','縄':'繩','関':'關','沢':'澤','浜':'濱','横':'橫','戸':'戶','区':'區','国':'國','図':'圖','庁':'廳','栃':'栃','群':'群','愛':'愛','崎':'崎','埼':'埼','島':'島','鳥':'鳥','瀬':'瀨','内':'內','茨':'茨'};
const inverse=Object.fromEntries(Object.entries(chars).map(([a,b])=>[b,a]));
Object.assign(inverse,{'櫪':'栃','枥':'栃','冲':'沖','繩':'縄','﨑':'崎','羣':'群','冈':'岡','东':'東','县':'県','濵':'浜','島':'島'});
function toJP(e){
 if(e.type==='keydown'&&(e.key!=='Enter'||e.isComposing||e.keyCode===229))return;
 if(e.type==='click'&&!e.target.closest('.type-submit'))return;
 const input=document.querySelector('input.type-input');
 if(!input||input.disabled)return;
 const old=input.value;
 const jp=Array.from(old,c=>inverse[c]||c).join('');
 if(old===jp)return;
 input.value=jp;
 queueMicrotask(()=>{if(input.value===jp)input.value=old});
}
document.addEventListener('keydown',toJP,true);
document.addEventListener('click',toJP,true);
const fragments={
 'サナちゃんと行く！日本全国47都道府県地図クイズ':'跟著紗奈玩日本47都道府縣地圖測驗',
 'の県庁所在地「':'的政府所在地「','県庁所在地は「':'政府所在地是「','」です。':'」。',
 '正解は ':'正確答案是：','（また後で出題されます）':'（稍後會再次出題）','不正解…':'答錯了…','正解！':'答對了！','覚えました！':'記住了！','連続正解中!':' 題連續答對！',
 '・地方:':'・地區：','県庁所在地':'政府所在地','さいたま市':'埼玉市','サナちゃん':'紗奈','ボイス':'語音',
 '都道府県の豆知識を収集済み':'個都道府縣的小知識已收集','豆知識図鑑':'小知識圖鑑','習得マップ':'學習地圖','・まちがい':'次・答錯','回（':'次（','・苦手':'・待加強','・まだ':'・未練習','習得 ':'已掌握 ','：正解':'：答對',
 'を解放！ ハンガーから着替えられます。':'已解鎖！點選衣架即可換裝。','和風メイド服':'日式女僕裝','水色の浴衣':'水藍色浴衣','藤色の浴衣':'藤紫色浴衣','桜色の浴衣':'櫻花粉浴衣','未解放':'未解鎖','解放済み':'已解鎖',
 '画像付きでシェア':'分享圖片','クリア記念画像':'通關紀念圖','共有先でXを選ぶと画像付きで投稿できます。':'在分享選單選擇 X，就能附圖發文。','Xが見つからない場合は、共有先を左にスワイプして『その他』から選択してください。':'找不到 X 時，請向左滑動應用程式列表，選擇「更多」。',
 'クリア達成！':'挑戰成功！','ミス':'答錯','回）':'次）','正解率':'正確率','お見事！かなり覚えましたね。':'太棒了！已經記住很多地名了。','次はこちらに挑戦（無料）':'接著挑戰其他免費測驗','購入版でできること':'完整版功能','もう一度挑戦する':'再挑戰一次',
 '4色塗り分け パターン':'四色地圖 範例','出身地':'來自','地図:':'地圖：','県旗:':'旗幟：','火山':'火山','自動お散歩':'自動散步','の県旗':'的旗幟','（県庁所在地）':'（政府所在地）'
};
function translate(value){
 if(!value||!/[\u3040-\u9fff]/.test(value))return value;
 const v=value.trim();
 const core=v.replace(/^[^\p{L}\p{N}]+|[▶›→]+$/gu,'').trim();
 if(words.has(v))return value.replace(v,words.get(v));
 if(core&&words.has(core))return value.replace(core,words.get(core));
 let s=value;
 if(s.startsWith('4色定理'))return '利用四色定理，讓相鄰的區域顏色各不相同。';
 for(const [a,b] of Object.entries(fragments))if(s.includes(a))s=s.split(a).join(b);
 return s.replace(/[県広静徳児縄関沢浜横戸区国図庁瀬内]/g,c=>chars[c]);
}
const attrs=['title','placeholder','alt','aria-label'];
function localize(n){
 if(n.nodeType===3){
  if(!n.parentElement||n.parentElement.closest('style,script,noscript,textarea,#sanaLanguages,#sanaTWLogo'))return;
  const v=translate(n.data);if(v!==n.data)n.data=v;
 }else if(n.nodeType===1){
  if(n.matches('style,script,noscript,textarea,#sanaLanguages,#sanaTWLogo'))return;
  for(const a of attrs)if(n.hasAttribute(a)){const v=n.getAttribute(a),w=translate(v);if(v!==w)n.setAttribute(a,w)}
  for(const child of n.childNodes)localize(child);
 }
}
function guides(){
 const help=$('mapQuizTitleHelpPanel'),install=$('mapQuizTitleInstallPanel');
 if(help&&!help.dataset.tw){
  help.dataset.tw='1';
  help.innerHTML='<h2 class="map-help-title">遊戲說明</h2><p>點選「開始遊戲」即可從上次進度繼續。「重新開始」會保留學習紀錄。</p><h3>認識日本 47 都道府縣</h3><p>觀察地圖標示的位置，從選項中選出正確的地名。遇到小島時，可以用兩指放大地圖。</p><p>「輸入漢字」支援繁體字與日文漢字，例如「廣島縣」或「広島県」。也可以試試看輪廓和旗幟猜地名。</p><h3>找位置</h3><p>看地名，在地圖上點選答案。Lv.1 會標示目標，答錯可以重試。也能選擇單一地區練習。</p><h3>首府與學習</h3><p>首府指都道府縣政府所在地。使用學習地圖查看答題紀錄，點選書本圖示複習已收集的小知識。</p><p>點選衣架幫紗奈換裝。首頁的月亮可切換夜間模式，地球圖示可切換語言。部分進階功能需購買完整版。</p>';
 }
 if(install&&!install.dataset.tw){
  install.dataset.tw='1';
  install.innerHTML='<h2 class="map-help-title">安裝方式</h2><p>可直接用瀏覽器遊玩，也可以將繁體中文版加入主畫面。</p><h3>iPhone / iPad</h3><p>使用 Safari 開啟本頁，點選「分享」→「加入主畫面」→「新增」。</p><h3>Android</h3><p>在 Chrome 選單中選擇「加到主畫面」或「安裝應用程式」。</p><h3>電腦</h3><p>在 Chrome 或 Edge 中開啟本頁，使用網址列或選單中的安裝功能，亦可加入書籤。</p><p>學習紀錄儲存在這個瀏覽器中。清除網站資料可能會遺失紀錄。</p>';
 }
}
guides();
localize(document.body);
new MutationObserver(records=>{
 for(const r of records){
  if(r.type==='childList'){for(const n of r.addedNodes)localize(n)}
  else if(r.type==='attributes'){const k=r.attributeName,s=r.target.getAttribute(k),v=translate(s);if(v!==s)r.target.setAttribute(k,v)}
  else localize(r.target);
 }
 if(!$('mapQuizTitleHelpPanel')?.dataset.tw)guides();
}).observe(document.body,{childList:true,subtree:true,characterData:true,attributes:true,attributeFilter:attrs});
})();