'use strict';
const game=document.querySelector('#game'), screenArea=document.querySelector('#screen'), popup=document.querySelector('#popup');
const langs=['日本語','English','繁體中文','简体中文','한국어','Español'], codes=['ja','en','zh-TW','zh-CN','ko','es'], modes=['random','flag','capital','silhouette','reverse'];
const areas=Object.fromEntries(DATA.map(c=>[c.id,c])), ids=Object.keys(areas), key='sao8_papu_v1';
let s={lang:0,night:false,voice:false,sound:true,stats:{},best:{},bag:[],round:null};
try{Object.assign(s, JSON.parse(localStorage.getItem(key)||'{}'))}catch{}
// Keep old country-keyed collection entries, and use stable IDs for new souvenirs.
s.bag=[...new Set((Array.isArray(s.bag)?s.bag:[]).filter(id=>SOUVENIR_IDS.includes(id)))];
const visitedRegions=()=>ids.filter(id=>SOUVENIRS[id].some(key=>s.bag.includes(key)));
let lang=s.lang, current='title', selected='', camera, ctx, papuMotion=null;
function stopPapu(){stopAdventure();papuMotion?.dispose();papuMotion=null}
const save=()=>{try{localStorage.setItem(key,JSON.stringify(s))}catch{}};
Object.assign(TXT,{
  rio:["リオデジャネイロ","Rio de Janeiro","里約熱內盧","里约热内卢","리우데자네이루","Río de Janeiro"],
  bay:["空に浮かぶ赤い箱、見つけた？ ロープウェイに乗ると、ウルカの丘を経由して、丸い岩山のポン・ヂ・アスーカルまで行けるよ。","Can you spot the little red cabin? The cable car goes via Urca Hill to the top of Sugarloaf Mountain.","找到空中的紅色小車廂了嗎？搭纜車經過烏爾卡山，就能抵達麵包山頂。","看到空中的红色小车厢了吗？乘坐缆车经乌尔卡山，就能到达面包山顶。","하늘에 떠 있는 빨간 칸이 보여? 케이블카를 타고 우르카 언덕을 지나면 팡지아수카르산 정상에 도착해.","¿Ves la cabina roja? El teleférico pasa por el Morro de Urca y llega a la cima del Pan de Azúcar."],
  diary:['パプちゃんの調査手帳','Papu’s journal','帕普的調查手冊','帕普的调查手册','파푸의 탐사 일지','Diario de Papu'],
  journey:['南米を冒険する','Start exploring','探索南美洲','探索南美洲','남아메리카 탐험','Explorar Sudamérica'],
  continue:['冒険の続きから','Resume journey','繼續冒險','继续冒险','이어서 탐험','Continuar la aventura'],
  destination:['次の目的地','Destination','下一站','下一站','다음 목적지','Destino'],
  missing:['未発見','Undiscovered','尚未發現','未发现','미발견','Sin descubrir'],
  done:['結果を見る','See results','查看成果','查看结果','결과 보기','Ver resultados'],
  geo:['南米の独立国12か国とフランス領ギアナを巡ります。ボリビアは憲法上の首都スクレ、フランス領ギアナは中心都市カイエンヌとフランス国旗を使います。','Explore 12 countries plus French Guiana. We use Sucre, the constitutional capital of Bolivia, and Cayenne and the French flag for French Guiana.','探索12個國家與法屬圭亞那。玻利維亞採用憲法首都蘇克雷，法屬圭亞那採用卡宴和法國國旗。','探索12个国家与法属圭亚那。玻利维亚采用宪法首都苏克雷，法属圭亚那采用卡宴和法国国旗。','12개국과 프랑스령 기아나를 탐험해요. 볼리비아는 헌법상 수도 수크레, 프랑스령 기아나는 카옌과 프랑스 국기를 사용해요.','Son 12 países y la Guayana Francesa. Usamos Sucre, capital constitucional de Bolivia, y Cayena y la bandera francesa para la Guayana Francesa.'],
  stars:['手帳に記録したよ！','Saved in your journal!','已寫入手冊！','已写入手册！','일지에 적었어!','¡Anotado!'],
  modeInfo:['場所をタップして調査しよう！','Tap a place to explore!','點選地點來調查！','点击地点来调查！','장소를 눌러 조사해요!','¡Toca un lugar para explorar!'],
  status:['訪問済み','Visited','到訪過','已到访','방문 완료','Visitados'],
  noVoice:['この端末では音声を使えません。','Voice unavailable on this device.','此裝置無法播放語音。','此设备没有语音。','음성 기능을 사용할 수 없어요.','Voz no disponible.']
});
const t=k=>TXT[k][lang], j=k=>JOURNAL[k][lang], n=id=>areas[id].names[lang], cap=id=>areas[id].caps[lang], flag=id=>`<img class="flag" src="${id}.svg" alt="">`, item=(id,c='')=>`<img class="item ${c}" src="items/${id}.webp" alt="">`;
const act=(id,body,cl='btn',extra='')=>`<button class="${cl}" data-do="${id}" ${extra}>${body}</button>`;
const weak=()=>ids.filter(id=>s.stats[id]?.weak), stage=()=>visitedRegions().length===13?3:visitedRegions().length>=10?2:visitedRegions().length>=5?1:0;
const speaker=on=>`<svg width="100%" height="100%" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 9H7L13 4V20L7 15H3Z" fill="#d9ece6"/><path d="M16 8Q20 12 16 16M19 5Q25 12 19 19" stroke="#a2ddcb" fill="none" stroke-width="2"/>${on?'':'<path d="M2 2L22 22" stroke="#ff7661" stroke-width="3"/>'}</svg>`;
function fx(type='tap'){
  if(!s.sound)return;
  try{
    ctx??=new (window.AudioContext||window.webkitAudioContext)();if(ctx.state==='suspended')ctx.resume();
    const o=ctx.createOscillator(),a=ctx.createGain(),now=ctx.currentTime;
    const [from,to,time]=({tap:[710,370,.09],ok:[510,1380,.24],bad:[245,128,.23],win:[610,1840,.54]})[type];
    o.frequency.setValueAtTime(from,now);o.frequency.exponentialRampToValueAtTime(to,now+time);
    o.connect(a);a.connect(ctx.destination);a.gain.setValueAtTime(.09,now);a.gain.exponentialRampToValueAtTime(.0001,now+time);
    o.start();o.stop(now+time);
  }catch{}
}
function say(text){
  if(!s.voice||!('speechSynthesis' in window))return;
  window.speechSynthesis.cancel();const msg=new SpeechSynthesisUtterance(text);msg.lang=codes[lang];msg.pitch=1.17;window.speechSynthesis.speak(msg);
}
function theme(){
  game.className=[s.night?'night':'',lang?'foreign':'',[1,5].includes(lang)?'long':''].join(' ');
  document.documentElement.lang=codes[lang];document.title=[t('by'),t('region'),t('quiz')].join(lang?' ':'');
}
function title(){
  stopPapu();current='title';theme();popup.close();selected='';
  const toggle=`<div class="toggles">${act('night',`<span>☾</span> ${s.night?'ON':'OFF'}`,'pill',`aria-label="${['ナイトモード','Night','夜間','夜间','야간','Noche'][lang]}" aria-pressed="${s.night}"`)}
  <label class="pill lang"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="10"/><ellipse cx="12" cy="12" rx="4.8" ry="10"/><path d="M2 12h20M4 6.5h16M4 17.5h16"/></svg>${langs[lang]}<select aria-label="${langs[lang]}">${langs.map((l,i)=>`<option value="${i}" ${i===lang?'selected':''}>${l}</option>`).join('')}</select></label></div>`;
  const tile=k=>act(k,k==='voice'?`<i>${speaker(s.voice)}</i>${t(k)}${lang?' ':''}${s.voice?'ON':'OFF'}`:t(k),'tile '+k+' '+(['install','records','collection','about','voice'].includes(k)?'compact':''));
  const message=s.round?t('continue'):stage()===3?t('award'):t('greet');
  screenArea.innerHTML=`<div class="full cover"><div class="art" aria-hidden="true"></div><div class="crest" aria-hidden="true"></div>
  ${toggle}<h1 aria-label="${document.title}"><span class="by">${t('by')}</span><span class="region metal" data-name="${t('region')}">${t('region')}</span><span class="quiz metal" data-name="${t('quiz')}">${t('quiz')}</span></h1>
  ${act('rio','','landmark',`aria-label="${t('rio')}"`)}
  <div class="ground"></div><img class="hero" src="hero.webp" alt="${t('about').replace('\n','')}">${act('about','','heroTap',`aria-label="${t('about')}"`)}
  <div class="menu">${act('start',`${t('start')}<small>${s.round?t('continue')+' '+Math.min(s.round.i+1,s.round.order.length)+'/'+s.round.order.length:t('resume')}</small>`,'tile start warm')}
  ${['records','restart','buy','series','help','links','install','voice','collection','about'].map(tile).join('')}</div>
  ${act(stage()===3?'medal':'buy',stage()===3?item('medal'):`<b>${t('trial')}</b>`,'badge',`aria-label="${t(stage()===3?'medal':'trial')}"`)}
  <div id="hello">${act('diary',`<span class="portrait"><img src="papu/basic.webp" alt=""></span><span><b>${t('diary')}</b>${message}</span>`,'message panel')}
  ${act('hide','×','dismiss panel',`aria-label="${t('close')}"`)}</div>
  ${[[13,23],[67,18],[17,30],[49,34],[10,36],[94,57],[55,64],[60,74],[90,22],[8,53],[94,35],[81,29]].map(([x,y],i)=>`<span class="glint" aria-hidden="true" style="left:${x}%;top:${y}%;font-size:${i%3+1.7}cqw;animation-delay:-${i*.73}s">✦</span>`).join('')}</div>`;
  syncPapuInstall();
  screenArea.querySelector('select').onchange=e=>{s.lang=lang=Number(e.target.value);save();title()};
}
function panel(k,body,cls=''){
  stopAdventure();
  popup.className=cls;popup.innerHTML=`<header><h2 id="popTitle">${t(k).replace('\n',' ')}</h2>${act('close','×','exit',`aria-label="${t('close')}"`)}</header><div class="scroll">${body}</div>`;
  papuMotion?.pause();if(!popup.open)popup.showModal();popup.querySelector('.scroll').scrollTop=0;
}
function story(){
  return `<div class="story">${item(stage()===3?'medal':'journal')}<div><strong>${t('diary')} · ${visitedRegions().length}/13</strong><p>${j('stage'+stage())}</p></div></div>`
}
function choose(){
  panel('choose',`<img class="scene" src="rio-papu.webp" alt="">${story()}<div class="choices">${modes.map((m,i)=>act('mode-'+m,`<span class="modeicon">${[item('compass'),flag('PE'),item('journal'),silhouette('BR'),item('medal')][i]}</span>${t(m)}`,'btn '+(i===0?'wide warm':''))).join('')}
  ${act('mode-weak',t('weak')+' · '+weak().length,'btn',weak().length?'':'disabled')}${act('atlas',t('atlas'))}</div><p class="note">${lang===0?'お土産を集めて、太陽のメダルを探そう！':t('goal')}</p>`,'modes');
}
function silhouette(id){return `<svg class="sil" viewBox="${SHAPES[id].box}" role="img" aria-label="${t('silhouette')}"><path fill="currentColor" d="${SHAPES[id].d}"/></svg>`}
function linklist(k){
  const root='https://sao8-quiz.github.io/',suffix=['','en.html','?lang=zh-TW','?lang=zh-CN','en.html?lang=ko','en.html?lang=es'][lang];
  const labels=lang===0?['ディープちゃん · アジア','ロックちゃん · ヨーロッパ','サナちゃん · 日本全国47都道府県','ミューちゃん · 全米50州']:['Deep · Asia','Rock · Europe','Sana · Japan','Muse · USA'];
  const list=k==='series'?['asia-deep','europe-rock','japan-sana','usa-muse'].map((x,i)=>[labels[i],root+x+'/'+(x==='asia-deep'&&lang===4?'ko.html':suffix)]):[['sao8 · Map Quiz',root],['BOOTH','https://sao8.booth.pm/'],['pixiv','https://www.pixiv.net/users/130608902'],['note','https://note.com/alert_okapi4712']];
  panel(k,`<div class="links">${list.map(([label,href])=>`<a target="_blank" rel="noopener noreferrer" href="${href}" class="btn">${label}</a>`).join('')}</div>`);
}
function info(k){
  const art=`<img class="scene" src="rio-papu.webp" alt="">`;
  const contents={
    about:art+`<p>${t('profile')}</p>${act('diary',t('diary'))}`,
    help:`<p>${t('helpMsg')}</p><p>${t('collectHint')}</p><p>${t('goal')}</p><p class="note">${t('geo')}</p>${act('atlas',t('atlas'))}<div class="credits">Natural Earth · <a target="_blank" href="flags-license.txt">flag-icons</a> · <a target="_blank" href="font-license.txt">Noto Serif</a></div>`,
    buy:art+`<p>${t('trialMsg')}</p>${act('start',t('start'),'btn warm')}`,
    rio:`<div class="rioArt"></div><p>${t('bay')}</p>${act('diary',t('diary'))}`,
    diary:art+story()+act('adventure',t('adventure'),'btn warm')+`<div class="chapters">${Array.from({length:stage()},(_,i)=>`<p>${j('stage'+i)}</p>`).join('')}</div>${act('collection',t('collection').replace('\n','')+'　'+s.bag.length+'/'+SOUVENIR_IDS.length)}`,
    medal:item('medal','large')+story()+act('collection',t('collection').replace('\n',''))
  };panel(k,contents[k]);if(k==='about')say(t('greet'));
}
function collection(){
  panel('collection',act('adventure',t('adventure'),'btn warm')+story()+`<p class="souvenir-count">${t('souvenirProgress')}　${s.bag.length}/${SOUVENIR_IDS.length}</p><div class="bag">${[...s.bag,...SOUVENIR_IDS.filter(id=>!s.bag.includes(id))].map(id=>act('item-'+id,`${s.bag.includes(id)?item(id):'<b>?</b>'}<span>${s.bag.includes(id)?t(id):n(SOUVENIR_REGION[id])}</span>`,'collect',s.bag.includes(id)?'':'disabled')).join('')}${act('medal',item('medal')+`<span>${t('medal')}</span>`,'collect medal',stage()===3?'':'disabled')}</div>`);
}
function entry(id){
  const region=SOUVENIR_REGION[id];
  if(!region||!s.bag.includes(id))return;
  panel('diary',`<div class="entry">${item(id,'large')}<h3>${t(id)}</h3><strong>${flag(region)} ${n(region)} · ${cap(region)}</strong><p>${j(id)}</p><p class="note">${areas[region].hints[lang]}</p>${act('replay-'+region,t('localAction')+' · '+LOCAL_TITLES[region][lang])}</div>${act('collection',t('back'))}`);
}
function replayLocal(id){
  if(!ids.includes(id)||!visitedRegions().includes(id))return;
  panel('diary',`<div class="entry"><h3>${n(id)}</h3><p>${LOCAL_TITLES[id][lang]}</p><picture><source media="(prefers-reduced-motion: reduce)" srcset="local/${id}.webp"><img class="local-preview" src="local/${id}.gif" alt="${LOCAL_TITLES[id][lang]}"></picture></div>${act('collection',t('back'))}`);
}
title();

const palette={CO:'#92c974',VE:'#f7c759',GY:'#a6cf78',SR:'#f2ac71',GF:'#e2e47d',EC:'#ffb568',PE:'#f1987b',BR:'#63c794',BO:'#f8d569',PY:'#f3a97b',CL:'#86c68e',AR:'#efbc63',UY:'#a5d787'};
function shuffled(items){
  const a=[...items];for(let i=a.length-1;i>0;i--){const k=Math.floor(Math.random()*(i+1));[a[i],a[k]]=[a[k],a[i]]}return a;
}
function begin(mode,order,review=false){
  if(!order.length)return;
  const r=s.round={mode,order:shuffled(order),i:0,wrong:[],visited:[],review,first:0,choices:[],feedback:'',hint:false};
  makeChoices(r);save();play();
}
function makeChoices(r){
  const id=r.order[r.i];r.choices=shuffled([id,...shuffled(ids.filter(x=>x!==id)).slice(0,3)]);
}
const points=id=>SHAPES[id]||{x:56,y:568};
function art(name,x,y,w,h=w,cl=''){
  return `<image class="${cl}" href="${name.includes('/')?name:'ornaments/'+name}.webp" x="${x-w/2}" y="${y-h/2}" width="${w}" height="${h}" pointer-events="none"/>`;
}
function mapSVG(type,r,move){
  const target=r?.order[r.i], reverse=r?.mode==='reverse', finished=!!r?.feedback;
  const found=r?.visited||[], last=found.at(-1);
  const viewed=type==='records'?visitedRegions():type==='atlas'?[]:found;
  const shapes=ids.map(id=>{
    const record=s.stats[id],p=points(id);
    let color=palette[id];
    if(type==='atlas') color='#fff4ce';
    if(type==='records') color=record?.weak?'#fc997a':record?.first?'#71cc91':'#f3edcb';
    if(type==='quiz'&&reverse&&!finished)color='#80b994';
    const glow=type==='quiz'&&target===id&&(reverse||finished||r.reveal);
    const mark=selected===id||glow;
    return `<path class="land ${mark?'lit':''} ${r?.miss===id?'miss':''}" fill="${color}" d="${p.d}" data-area="${id}" ${reverse||finished?'':`role="button" tabindex="0" aria-label="${n(id)}"`}/>`;
  }).join('');
  const trail=found.slice(-4).map(id=>points(id)).map(p=>p.x+','+p.y).join(' ');
  const actor=r?papuMarkup(lang):'';
  const finds=viewed.map(id=>{
    const p=points(id), w=({GF:24,GY:27,SR:24,CL:23,UY:32,EC:33,BR:82,AR:57,PE:48,BO:53,VE:48,CO:51,PY:39})[id];
    return art('items/'+(move&&id===last&&r.reward?r.reward:id),p.x,p.y,w,w,move&&id===last?'prize':'stamp');
  }).join('');
  const decor=type==='quiz'&& !reverse ? art('mountains',173,365,49,37,'landscape')+art('bird',446,237,62,55,'landscape')+art('bromelia',247,176,48,43,'landscape')+art('flamingos',202,583,34,48,'landscape'):'';
  return `<svg id="atlas" viewBox="0 0 570 730" aria-label="${t('chapter')}" xmlns="http://www.w3.org/2000/svg">
    <g id="world"><g class="coast">${ids.map(id=>`<path d="${points(id).d}"/>`).join('')}</g>
    <g class="seaArt">${art('islet',469,72,111,88)}${art('whale',418,528,133,95)}${art('ship',60,373,93,101)}${art('gulls',395,471,70,60)}${art('waves',59,240,42,38)}${art('waves',307,656,58,48)}${art('waves',457,419,48,38)}${art('waves',80,655,54,42)}</g>
    <g>${shapes}</g>
    <g class="illustrations">${decor}${trail?`<polyline points="${trail}" class="route"/>`:''}${finds}</g></g>${actor}</svg>`;
}
function controls(type){
  const r=s.round,isQuiz=type==='quiz';
  return `<div class="hud">${act('home',t('home'),'small')}<strong>${isQuiz?(r.review?t('weak'):t(r.mode)):t(type).replace('\n',' · ')}</strong>${act('sound',speaker(s.sound),'small audio',`aria-label="${t('sound')}" aria-pressed="${s.sound}"`)}${act('collection',item('journal')+' '+s.bag.length+'/'+SOUVENIR_IDS.length,'small count',`aria-label="${t('collection')} ${s.bag.length}/${SOUVENIR_IDS.length}"`)}</div>`;
}
function viewport(type,r,move=false){
  return `<div class="ocean">${mapSVG(type,r,move)}<div class="tools">${['zoom','smaller','resetZoom'].map((k,i)=>act(k,['＋','−','⛶'][i],'small',`aria-label="${t(k)}"`)).join('')}</div></div>`;
}
function play(move=false){
  stopPapu();popup.close();current='quiz';selected='';
  const r=s.round,id=r.order[r.i],rev=r.mode==='reverse',end=!!r.feedback;
  // Load the current destination's animation while the player answers.
  if(!end&&typeof Image!=='undefined'){
    const preview=new Image();preview.src='local/'+id+(window.matchMedia('(prefers-reduced-motion: reduce)').matches?'.webp':'.gif');
  }
  const q=end?n(id):({random:n(id),flag:flag(id),capital:cap(id),silhouette:silhouette(id),reverse:t('which')})[r.mode];
  const bk=end?(r.feedback==='ok'?t('correct'):t('skip')):rev?t('reverse'):t('find');
  const top=`<div class="question panel"><div class="qcount">${r.i+1}<small> / ${r.order.length}</small></div><div class="ask ${rev?'rev':''}">${end?flag(id):''}${q}</div><div class="instr ${end?'gold':''}">${bk}</div></div>
  <div class="routebar">${r.order.map((a,i)=>`<i class="${i<r.i||i===r.i&&end?r.visited.includes(a)?'visited':'passed':i===r.i?'here':''}"></i>`).join('')}</div>`;
  const hint=`<div class="clue" aria-live="polite">${r.miss?`<b>${t('wrong')}</b> `:''}${r.hint?areas[id].hints[lang]:lang===0?'13か国・地域をめぐって<br>太陽のメダルを手に入れよう！':t('goal')}</div>`;
  let bottom;
  if(end){
    const ok=r.feedback==='ok', reward=r.reward||id;
    bottom=`<div class="reward">${ok?act('item-'+reward,item(reward),'gift',`aria-label="${t(reward)}"`):flag(id)}<div><strong>${ok?(r.newReward?'✦ ':'')+t(reward):n(id)} · ${cap(id)}</strong><p>${ok?(r.chapter?j('stage'+stage()):j(reward)):areas[id].hints[lang]}</p></div></div>
    ${act('next',t(r.i+1===r.order.length?'done':'next'),'btn warm')}`;
  }else{
    const help=act('hint',t('hint'),'btn')+act('skip',t('skip'),'btn');
    bottom=rev?`<div class="answers">${r.choices.map(c=>act('guess-'+c,n(c),'btn',r.miss===c?'disabled':'')).join('')}</div><div class="revbar">${help}</div>`:hint+`<div class="actionrow">${help}</div>`;
  }
  screenArea.innerHTML=`<section class="full board">${controls('quiz')}${top}${viewport('quiz',r,move)}<div class="bottom ${rev&&!end?'reverse':''}" aria-live="polite">${bottom}</div></section>`;
  setupMap(move);scheduleAdventure();
}
function answer(id){
  const r=s.round;if(!r||r.feedback||current!=='quiz')return;
  const goal=r.order[r.i],ok=id===goal;
  const rec=s.stats[goal]??={total:0,first:0,weak:false};
  const clean=!r.wrong.includes(goal);
  if(!ok){
    if(clean)r.wrong.push(goal);
    rec.weak=true;
    if(id!=='skip'){
      r.miss=id;r.hint=true;r.reveal=r.reveal||!clean;save();fx('bad');
      play();
      if(r.mode==='reverse' && !r.reveal)panel('wrong',`<p>${areas[goal].hints[lang]}</p>${act('close',t('again'),'btn warm')}`);
      return;
    }
  }
  rec.total++;
  if(ok&&clean){rec.first++;rec.weak=false;r.first++}
  if(ok){
    const before=stage();r.visited.push(goal);
    const reward=SOUVENIRS[goal].find(id=>!s.bag.includes(id));
    r.newReward=!!reward;
    r.reward=reward||SOUVENIRS[goal].at(-1);
    if(reward)s.bag.push(reward);
    r.chapter=before!==stage();if(stage()===3&&r.chapter)r.medal=true;
  }
  r.miss=null;r.feedback=ok?'ok':'skip';save();fx(ok?'ok':'bad');play(ok);
}
function next(){
  const r=s.round;if(!r?.feedback)return;
  if(r.i+1===r.order.length){result(r);return}
  Object.assign(r,{i:r.i+1,feedback:'',hint:false,reveal:false,chapter:false,miss:null,reward:null,newReward:false});
  makeChoices(r);save();play();
}
function atlas(type,id=''){
  stopPapu();current=type;selected=id;popup.close();
  const count=s.stats[id],record=type==='records';
  const status=record?`<div class="legend"><span>● ${t('score')}</span><span>● ${t('weak')} ${weak().length}</span></div>`:'';
  const note=id?`<div class="reward">${flag(id)}<div><strong>${n(id)} · ${cap(id)} ${record?' · '+(count?.first||0)+'/'+(count?.total||0):''}</strong><p>${areas[id].hints[lang]}</p></div></div>`:`<div class="clue">${t('modeInfo')}</div>`;
  const foot=record?`<div class="actionrow">${act('scores',t('best'))}${act('mode-weak',t('review'),'btn',weak().length?'':'disabled')}</div>`:act('select',t('choose'),'btn warm');
  screenArea.innerHTML=`<section class="full board">${controls(type)}${status}${viewport(type)}<div class="bottom">${note}${foot}</div></section>`;setupMap();
}
let completed;
function result(r){
  stopPapu();current='result';completed=r;
  if(!r.review)s.best[r.mode]=Math.max(s.best[r.mode]||0,r.first);
  s.round=null;save();fx('win');
  const all=r.visited.length===r.order.length;
  screenArea.innerHTML=`<section class="full finale"><div class="wrap panel">
  <img class="scene" src="rio-papu.webp" alt=""><h2>${r.medal?t('award'):all?t('clear'):t('done')}</h2>
  <div class="summary">${r.medal?item('medal'):'<img src="papu/peace.webp" alt="">'}<div><span>${t('score')}</span><strong>${r.first} / ${r.order.length}</strong><p>${t('status')}　${r.visited.length}/${r.order.length}</p></div></div>
  ${story()}<div class="actionrow">${act('again',t('again'),'btn warm')}${act('review',t('review'),'btn',r.wrong.length?'':'disabled')}${act('collection',t('collection'))}${act('home',t('home'))}</div></div></section>`;
}

function setupMap(move=false){
  const svg=screenArea.querySelector('#atlas'), world=svg.querySelector('#world');
  if(current==='quiz'){
    const r=s.round;
    papuMotion=new PapuMotion(svg,{night:s.night,feedback:r.feedback,thinking:!!(r.hint||r.miss),move,localId:r.order[r.i],destination:papuDestination(points(r.visited.at(-1)))});
  }
  const fingers=new Map();let z=1,x=0,y=0,basis,drag=false,pressed;
  const clamp=(a,lo,hi)=>Math.min(hi,Math.max(lo,a));
  function apply(){
    x=clamp(x,570*(1-z),0);y=clamp(y,730*(1-z),0);
    world.setAttribute('transform',`translate(${x} ${y}) scale(${z})`);
    svg.classList.toggle('magnified',z>1);papuMotion?.setZoom(z>1);
  }
  function zoom(scale,cx=285,cy=365){
    stopAdventure();
    const nz=clamp(scale,1,4.5);x=cx-(cx-x)*nz/z;y=cy-(cy-y)*nz/z;z=nz;apply();
  }
  camera=k=>zoom(k==='zoom'?z*1.55:k==='smaller'?z/1.55:1);
  const coords=e=>new DOMPoint(e.clientX,e.clientY).matrixTransform(svg.getScreenCTM().inverse());
  function geometry(){
    const [a,b=a]=fingers.values();return {mx:(a.x+b.x)/2,my:(a.y+b.y)/2,d:Math.hypot(a.x-b.x,a.y-b.y),x,y,z};
  }
  function pick(id){
    if(!id)return;
    if(current==='quiz'){if(s.round.mode!=='reverse')answer(id)}
    else{fx();atlas(current,id)}
  }
  svg.onpointerdown=e=>{
    if(e.button!==0)return;
    stopAdventure();
    if(papuMotion?.dragPointer!=null)return;
    if(!fingers.size&&e.target.closest('#papu-actor')&&papuMotion?.beginPointer(e)){e.preventDefault();return}
    papuMotion?.activity();
    if(!fingers.size){pressed=e.target.dataset.area;drag=false}else drag=true;
    fingers.set(e.pointerId,coords(e));svg.setPointerCapture(e.pointerId);basis=geometry();
  };
  svg.onpointermove=e=>{
    if(papuMotion?.movePointer(e)){e.preventDefault();return}
    if(!fingers.has(e.pointerId))return;
    fingers.set(e.pointerId,coords(e));const v=geometry();
    if(Math.hypot(v.mx-basis.mx,v.my-basis.my)>8)drag=true;
    if(!drag)return;
    z=clamp(basis.z*(basis.d?v.d/basis.d:1),1,4.5);
    x=v.mx-(basis.mx-basis.x)*z/basis.z;y=v.my-(basis.my-basis.y)*z/basis.z;apply();
  };
  svg.onpointercancel=svg.onpointerup=e=>{
    if(papuMotion?.endPointer(e,e.type==='pointercancel'))return;
    if(!fingers.delete(e.pointerId))return;
    if(fingers.size)basis=geometry();
    else if(!drag&&e.type==='pointerup')pick(pressed);
  };
  svg.onlostpointercapture=e=>{papuMotion?.endPointer(e,true)};
  svg.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();if(e.target.closest('#papu-actor'))papuMotion?.celebrate();else pick(e.target.dataset.area)}};
  svg.onwheel=e=>{e.preventDefault();const a=coords(e);zoom(z*Math.exp(-e.deltaY*.002),a.x,a.y)};
}
function startMode(m){
  const review=m==='weak',order=review?weak():ids;
  if(!order.length)return;
  if(s.round){
    panel('restart',`<p>${t('resetMsg')}</p><div class="actionrow">${act('select',t('cancel'))}${act('confirm-'+m,t('start'),'btn warm')}</div>`);return;
  }
  begin(review?'random':m,order,review);
}
function action(k){
  const [op,val]=k.split('-');if(op!=='guess'&&op!=='skip'&&op!=='sound')fx();
  switch(op){
    case 'install':startPapuInstall();break;
    case 'home':title();break;
    case 'start':s.round?play():choose();break;
    case 'close':popup.close();break;
    case 'night':s.night=!s.night;save();theme();title();break;
    case 'voice':if(!window.speechSynthesis){panel('voice',t('noVoice'));break}
      s.voice=!s.voice;save();title();if(s.voice)say(t('greet'));else speechSynthesis.cancel();break;
    case 'hide':document.querySelector('#hello').hidden=true;break;
    case 'series':case 'links':linklist(k);break;
    case 'records':case 'atlas':atlas(op);break;
    case 'scores':panel('best',modes.map(m=>`<p class="best"><strong>${t(m)}</strong> ${s.best[m]??'–'} / 13</p>`).join(''));break;
    case 'restart':case 'select':choose();break;
    case 'mode':startMode(val);break;
    case 'confirm':s.round=null;startMode(val);break;
    case 'guess':answer(val);break;
    case 'collection':collection();break;
    case 'adventure':adventureGallery();break;
    case 'trip':showAdventure(val);break;
    case 'item':entry(val);break;
    case 'replay':replayLocal(val);break;
    case 'sound':s.sound=!s.sound;save();fx();screenArea.querySelector('.audio').innerHTML=speaker(s.sound);screenArea.querySelector('.audio').setAttribute('aria-pressed',s.sound);break;
    case 'zoom':case 'smaller':case 'resetZoom':camera(k);break;
    case 'hint':{
      const r=s.round;r.reveal=r.hint;r.hint=true;save();play();
      if(r.mode==='reverse')panel('hint',`<p>${areas[r.order[r.i]].hints[lang]}</p>${act('close',t('back'))}`);break;
    }
    case 'skip':answer('skip');break;
    case 'next':next();break;
    case 'again':begin(completed.mode,completed.order,completed.review);break;
    case 'review':begin(completed.mode,completed.wrong,true);break;
    default:info(k);
  }
}
game.addEventListener('click',e=>{
  const a=e.target.closest('[data-do]');
  if(a&&!a.disabled){papuMotion?.activity();action(a.dataset.do)}
  if(e.target===popup){const r=popup.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)popup.close()}
});

popup.addEventListener('close',()=>{if(!popup.open){papuMotion?.resume();scheduleAdventure()}});
document.addEventListener?.('visibilitychange',()=>{if(document.hidden)papuMotion?.pause();else if(!popup.open)papuMotion?.resume()});
