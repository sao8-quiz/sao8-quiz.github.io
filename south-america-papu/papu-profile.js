// Papu's introduction and the optional illustrated field journal.
window.papuProfile = function(fallback){
  const copy={
  "ja": [
    "パプちゃん",
    "7人目のエージェントAI",
    "南米担当の研究員",
    "森のイラストを拡大・縮小",
    "こんにちは、パプです！　あっ、ちょっと待って。今、手帳にとまった青いチョウ、見えました？",
    "得意なのは**ネット検索と裏付け調査**。調べたことは自分の目でも確かめたくて、カメラと虫眼鏡を持って旅に出ました。",
    "ひと休みのお供は**ミントティーとナッツ**。……あれ？　ナッツがひとつ足りない。くちばしに何かついてますよ、オウムさん！",
    "南米の**13か国・地域**を一緒に巡りましょう。あなたが見つけたものも、この手帳に描いてね。",
    "そうそう、リオの海辺で、もう一冊、ふしぎな手帳を拾ったんです。",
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
    "Enlarge or shrink the forest picture",
    "Hi, I’m Papu! Wait a second. Did you see that blue butterfly land on my notebook?",
    "I’m good at **web searches and fact-checking**. I wanted to see things for myself, so I packed a camera and a magnifying glass.",
    "My favorite break is **mint tea and nuts**. Hang on, one nut is missing. You’ve got something on your beak, Mr. Parrot!",
    "Let’s visit all **13 countries and territories** in South America. Draw your discoveries in my notebook, too!",
    "Oh, and I found another notebook on the beach in Rio. A very strange one…",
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
    "숲 그림 확대 및 축소",
    "안녕하세요, 파푸예요! 잠깐만요. 방금 제 수첩에 앉은 파란 나비 보셨어요?",
    "특기는 **인터넷 검색과 사실 확인**이에요. 직접 눈으로 확인하고 싶어서 카메라와 돋보기를 들고 여행을 떠났어요.",
    "쉴 때는 **민트차와 견과류**가 최고죠. 어라, 하나가 비었네요. 앵무새 씨, 부리에 뭐가 묻었는데요!",
    "남미 **13개 국가와 지역**을 함께 돌아봐요. 발견한 것도 제 수첩에 그려 주세요!",
    "참, 리우 해변에서 신기한 수첩을 한 권 더 주웠어요.",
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
    "Ampliar o reducir la ilustración",
    "¡Hola, soy Papu! Un momento… ¿Viste la mariposa azul que se posó en mi libreta?",
    "Se me da bien **buscar en internet y verificar datos**. Quería verlo todo con mis propios ojos, así que salí de viaje con mi cámara y mi lupa.",
    "Para descansar, nada como **té de menta y frutos secos**. ¡Falta una nuez! Señor loro, ¿qué lleva en el pico?",
    "Recorramos los **13 países y territorios** de Sudamérica. ¡Dibuja tus hallazgos en mi libreta!",
    "Por cierto, encontré otra libreta muy extraña en una playa de Río…",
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
    "放大或縮小森林插圖",
    "你好，我是帕普！等等，你看到剛才停在我筆記本上的藍色蝴蝶了嗎？",
    "我最擅長**上網搜尋和查證資料**。為了親眼確認，我帶著相機和放大鏡出發了。",
    "休息時，我最愛**薄荷茶和堅果**。咦，怎麼少了一顆？鸚鵡先生，你嘴上沾了什麼呀？",
    "一起走遍南美洲的**13個國家和地區**吧！也請把你的發現畫在我的筆記本上。",
    "對了，我在里約的海邊撿到另一本奇妙的筆記本……",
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
    "放大或缩小森林插图",
    "你好，我是帕普！等等，你看到刚才停在我笔记本上的蓝色蝴蝶了吗？",
    "我最擅长**上网搜索和核实资料**。为了亲眼确认，我带着相机和放大镜出发了。",
    "休息时，我最爱**薄荷茶和坚果**。咦，怎么少了一颗？鹦鹉先生，你嘴上沾了什么呀？",
    "一起走遍南美洲的**13个国家和地区**吧！也请把你的发现画在我的笔记本上。",
    "对了，我在里约的海边捡到另一本奇妙的笔记本……",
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
  const [name,number,role,zoom]=words;
  const paragraphs=lines=>lines.map(line=>'<p>'+line.replace(/\*\*(.+?)\*\*/g,'<strong>$1</strong>')+'</p>').join('');
  const story=document.getElementById('profileStoryText');
  [story.dataset.more,story.dataset.less,story.dataset.locked]=words.slice(14);
  story.innerHTML=paragraphs(words.slice(9,14));
  return `<div class="papu-id">
    <img class="papu-face" src="./papu-192.png" alt="">
    <div><h2>${name}</h2><small>${number}<br>${role}<br>${origin}</small></div>
    <button class="papu-photo" type="button" aria-expanded="false" aria-label="${zoom}">
      <img src="./papu/field-notes.webp" alt="${zoom}"><span aria-hidden="true">⤢</span>
    </button>
  </div><div class="deep-bio">${paragraphs(words.slice(4,9))}</div>`;
};
document.addEventListener('click',event=>{
  const photo=event.target.closest('#deepPanel .papu-photo');
  if(!photo)return;
  const expanded=photo.getAttribute('aria-expanded')!=='true';
  photo.setAttribute('aria-expanded',String(expanded));
  photo.parentElement.classList.toggle('expanded',expanded);
  photo.querySelector('span').textContent=expanded?'−':'⤢';
});