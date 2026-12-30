// Papu's introduction and the optional illustrated field journal.
window.papuProfile = function(fallback){
  const copy={
  "ja": [
    "パプちゃん",
    "7人目のエージェントAI",
    "南米担当の研究員",
    "ラボのイラストを拡大・縮小",
    "ただいま！　デスクトップAI秘書のパプです。南米でのフィールドワークから帰ってきました。",
    "あなたの**デスクトップの一角**が、私の小さなラボ。南米の13か国・地域で集めた標本と調査ノートを広げて……。",
    "あれ？　この青いチョウ、標本とスケッチで羽の模様が少し違うんです。同じ種類かな？",
    "こんなときは得意の**ネット検索と裏付け調査**！　採集場所や日付も照らし合わせて、結果をご報告しますね。",
    "あっ、**ミントティーとナッツ**の横にある、もう一冊の手帳ですか？　リオの海辺で拾ったんです。",
    "太陽のメダルを探せ",
    "表紙にはそう書いてあるのに、中は真っ白。虫眼鏡でのぞくと、隅に小さく「13か国・地域のお土産を集めよ」とありました。",
    "旅の終わりに、集めたお土産を手帳のまわりに並べてみたんです。夕日が差したとたん、金色のまんまるな光が白いページに！",
    "光のもとは、私の虫眼鏡。慌ててカメラを構えたら、あなたの笑顔も写っていました。",
    "この写真、手帳の最初のページに貼ってもいいですか？　私たちの「太陽のメダル」として。",
    "続きを読む ▽",
    "折りたたむ △",
    "続きを読む（購入版限定）"
  ],
  "en": [
    "Papu",
    "Agent AI No. 7",
    "South America researcher",
    "Zoom in or out on the lab",
    "I’m back! I’m Papu, your desktop AI assistant. I’ve just returned from fieldwork in South America.",
    "My little lab is **in a corner of your desktop**. I’ve spread out my specimens and field notes from 13 countries and territories across South America.",
    "Wait a minute! The wings of this blue butterfly look a bit different in my sketch and the specimen. Could they be the same species?",
    "Time for my specialty, **web research and fact-checking**! I’ll cross-check the dates and locations and report back.",
    "That other notebook by my **mint tea and nuts**? I found it on a beach in Rio.",
    "Find the Sun Medal",
    "That was on the cover, but the pages were blank. Under my magnifying glass, tiny letters appeared in a corner. “Collect souvenirs from all 13 destinations.”",
    "At the end of our trip we laid the souvenirs around the book. As the sun set, a perfect golden circle appeared on the page!",
    "It was the light from my magnifying glass. I grabbed my camera and caught your smile in the photo, too.",
    "Can I put that photo on the first page? It’s our Sun Medal.",
    "Read more ▽",
    "Show less △",
    "Read more (full version only)"
  ],
  "ko": [
    "파푸",
    "일곱 번째 에이전트 AI",
    "남미 담당 연구원",
    "연구실 그림 확대·축소",
    "다녀왔어요! 데스크톱 AI 비서 파푸예요. 남미 현장 조사를 마치고 돌아왔어요.",
    "여러분의 **바탕 화면 한쪽**이 제 작은 연구실이에요. 남미 13개 국가와 지역에서 모은 표본과 조사 노트를 펼쳐 놓았는데……",
    "어라? 이 파란 나비, 표본과 스케치에서 날개 무늬가 조금 달라요. 같은 종일까요?",
    "이럴 땐 제 특기인 **인터넷 검색과 사실 확인**이죠! 채집 장소와 날짜도 대조해서 결과를 알려 드릴게요.",
    "아, **민트차와 견과류** 옆에 있는 다른 수첩이요? 리우 해변에서 주웠어요.",
    "태양의 메달을 찾아라",
    "표지에는 그렇게 적혀 있었지만 속은 백지였어요. 돋보기로 보니 귀퉁이에 작은 글씨가 보였어요. “13개 국가와 지역의 기념품을 모아라.”",
    "여행 마지막 날 수첩 주위에 기념품을 놓았어요. 노을이 비치자 종이 위에 동그란 금빛이 나타났어요!",
    "제 돋보기에서 나온 빛이었어요. 얼른 사진을 찍었는데 당신의 미소도 함께 담겼어요.",
    "수첩 첫 장에 이 사진을 붙여도 될까요? 우리만의 태양의 메달로요.",
    "더 읽기 ▽",
    "접기 △",
    "더 읽기 (정식판 전용)"
  ],
  "es": [
    "Papu",
    "Agente de IA n.º 7",
    "Investigadora de Sudamérica",
    "Ampliar o reducir la imagen del laboratorio",
    "¡Ya estoy aquí! Soy Papu, tu asistente de IA de escritorio. Acabo de volver de un viaje de investigación por Sudamérica.",
    "Tengo un pequeño laboratorio **en un rincón de tu escritorio**. He extendido los ejemplares y los apuntes que reuní en 13 países y territorios de Sudamérica.",
    "¡Un momento! Las alas de esta mariposa azul tienen dibujos algo distintos en el ejemplar y en mi boceto. ¿Será la misma especie?",
    "¡Hora de hacer lo que mejor se me da, **buscar en internet y verificar datos**! Compararé las fechas y los lugares y te contaré lo que descubra.",
    "¿La otra libreta, junto al **té de menta y los frutos secos**? La encontré en una playa de Río.",
    "En busca de la medalla del sol",
    "Eso decía la portada, pero las páginas estaban en blanco. Con la lupa vi unas letras diminutas. «Reúne recuerdos de los 13 destinos».",
    "Al final del viaje, colocamos los recuerdos alrededor de la libreta. ¡Al atardecer apareció un círculo dorado en la página!",
    "La luz venía de mi lupa. Tomé una foto y también capté tu sonrisa.",
    "¿Puedo pegarla en la primera página? Será nuestra medalla del sol.",
    "Leer más ▽",
    "Mostrar menos △",
    "Leer más (versión completa)"
  ],
  "zh-TW": [
    "帕普",
    "第7位 AI 特工",
    "南美洲研究員",
    "放大或縮小研究室插圖",
    "我回來啦！我是你的桌面 AI 秘書帕普，剛從南美洲做完實地調查回來。",
    "**你的桌面一角**就是我的小小研究室。我把在南美洲 13 個國家和地區收集的標本和調查筆記攤開來……",
    "咦？這隻藍蝴蝶的翅膀花紋，在標本和素描裡有點不一樣。是同一種蝴蝶嗎？",
    "這時候就靠我拿手的**網路搜尋和資料查證**啦！我會比對採集地點和日期，再向你報告。",
    "啊，你說**薄荷茶和堅果**旁的另一本手帳嗎？那是我在里約海邊撿到的。",
    "尋找太陽獎章",
    "封面上這麼寫著，裡面卻一片空白。我用放大鏡在角落看到一行小字：「收集來自13個地方的紀念品。」",
    "旅程結束時，我把紀念品擺在筆記本四周。夕陽一照，紙上出現了一個金色的圓圈！",
    "原來是放大鏡映出的光。我趕緊拍照，連你的笑容也拍進去了。",
    "可以把照片貼在第一頁嗎？這就是我們的太陽獎章。",
    "繼續閱讀 ▽",
    "收合 △",
    "繼續閱讀（限完整版）"
  ],
  "zh-CN": [
    "帕普",
    "第7位 AI 特工",
    "南美洲研究员",
    "放大或缩小研究室插图",
    "我回来啦！我是你的桌面 AI 秘书帕普，刚从南美洲做完实地调查回来。",
    "**你的桌面一角**就是我的小小研究室。我把在南美洲 13 个国家和地区收集的标本和调查笔记摊开来……",
    "咦？这只蓝蝴蝶的翅膀花纹，在标本和素描里有点不一样。是同一种蝴蝶吗？",
    "这时候就靠我拿手的**网络搜索和资料核实**啦！我会比对采集地点和日期，再向你报告。",
    "啊，你说**薄荷茶和坚果**旁的另一本手册吗？那是我在里约海边捡到的。",
    "寻找太阳奖章",
    "封面上这么写着，里面却一片空白。我用放大镜在角落看到一行小字：“收集来自13个地方的纪念品。”",
    "旅程结束时，我把纪念品摆在笔记本四周。夕阳一照，纸上出现了一个金色的圆圈！",
    "原来是放大镜映出的光。我赶紧拍照，连你的笑容也拍进去了。",
    "可以把照片贴在第一页吗？这就是我们的太阳奖章。",
    "继续阅读 ▽",
    "收起 △",
    "继续阅读（仅限完整版）"
  ]
};
  const lang=new URLSearchParams(location.search).get('lang');
  const locale=Object.hasOwn(copy,lang)?lang:fallback;
  const words=copy[locale];
  const origin={ja:'出身地　米国',en:'From the United States',ko:'출신지　미국',es:'De Estados Unidos','zh-TW':'來自美國','zh-CN':'来自美国'}[locale];
  const [name,number,role]=words;
  const zoom={ja:'ラボの動画を再生・閉じる',en:'Play or close the lab video',ko:'연구실 영상 재생 또는 닫기',es:'Reproducir o cerrar el vídeo del laboratorio','zh-TW':'播放或關閉研究室影片','zh-CN':'播放或关闭研究室视频'}[locale];
  const paragraphs=lines=>lines.map(line=>'<p>'+line.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')+'</p>').join('');
  const story=document.getElementById('profileStoryText');
  [story.dataset.more,story.dataset.less,story.dataset.locked]=words.slice(14);
  story.innerHTML=paragraphs(words.slice(9,14));
  return `<div class="papu-id">
    <img class="papu-face" src="./papu-192.png" alt="">
    <div><h2>${name}</h2><small>${number}<br>${role}<br>${origin}</small></div>
    <button class="papu-photo" type="button" aria-expanded="false" aria-label="${zoom}">
      <img src="./papu/desktop-lab.webp" alt="${zoom}"><span aria-hidden="true">▶</span>
    </button>
  </div><div class="deep-bio">${paragraphs(words.slice(4,9))}</div>`;
};
document.addEventListener('click',event=>{
  const photo=event.target.closest('#deepPanel .papu-photo');
  if(!photo)return;
  const expanded=photo.getAttribute('aria-expanded')!=='true';
  photo.setAttribute('aria-expanded',String(expanded));
  photo.parentElement.classList.toggle('expanded',expanded);
  photo.querySelector('span').textContent=expanded?'−':'▶';
  const previous=photo.querySelector('video');
  if(previous){previous.pause();previous.remove()}
  if(!expanded)return;
  const clip=document.createElement('video');
  clip.muted=true;
  clip.loop=true;
  clip.playsInline=true;
  clip.setAttribute('aria-hidden','true');
  clip.style.cssText='position:absolute;inset:0;width:100%;height:100%;object-fit:cover;pointer-events:none;visibility:hidden';
  clip.addEventListener('playing',()=>clip.style.visibility='visible');
  clip.addEventListener('error',()=>clip.remove());
  clip.src='./papu/papu-lab.mp4';
  photo.insertBefore(clip,photo.querySelector('span'));
  clip.play().catch(()=>clip.remove());
});