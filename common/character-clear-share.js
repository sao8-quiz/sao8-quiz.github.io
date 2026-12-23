/* Character editions: result sharing and a downloadable commemorative card. */
(() => {
  'use strict';
  const editions = {
    'usa-muse': {name:'ミューちゃん', game:'全米50州地図クイズ', dark:'#102b68', light:'#285bb0', gold:'#ffda80', icon:'icon-512.png', unit:'州'},
    'japan-sana': {name:'サナちゃん', game:'日本全国47都道府県地図クイズ', dark:'#702744', light:'#c35d7e', gold:'#ffdfb4', icon:'icon-512.png', unit:'都道府県'},
    'europe-rock': {name:'ロックちゃん', game:'ヨーロッパ地図クイズ', dark:'#311347', light:'#7742a5', gold:'#ffd879', icon:'icon-512.png', unit:'か国'},
    'asia-deep': {name:'ディープちゃん', game:'アジア地図クイズ', dark:'#10244e', light:'#286a80', gold:'#ffe095', icon:'deep-wink-512.png', unit:'の国・地域'}
  };
  const path = location.pathname.split('/')[1], ed = editions[path];
  const card = document.getElementById('completeCard');
  if (!ed || !card || document.documentElement.lang === 'en' || card.querySelector('[data-clear-share]')) return;
  const canonical = 'https://sao8-quiz.github.io/' + path + '/';
  const get = id => document.getElementById(id);
  const txt = id => (get(id)?.textContent || '').trim();
  const labels = {random:'ランダム',regional:'地域順',regionOrder:'地域順',typing:'漢字入力',silhouette:'シルエット',flag:path==='usa-muse'?'州旗':path==='japan-sana'?'県旗':'国旗',reverseEasy:'逆引き Lv.1',reverseBlock:'逆引き Lv.2',reverseMid:'逆引き Lv.3',reverse:'逆引き Lv.4',alpha:'ABC順',kana:'50音順',weak:'苦手復習',capitalRandom:'県庁所在地・ランダム',capitalKana:'県庁所在地・50音順',capitalWeak:'苦手県庁所在地',capitalReverse:'県庁所在地・逆引き',capital:'州都'};
  function readSana(mode) {
    try { return JSON.parse(localStorage.getItem('jpq_state_v1') || '{}').states?.[mode]; } catch (_) { return null; }
  }
  function result() {
    const active = document.querySelector('.mode-btn[data-mode].active, [data-mode].active');
    const key = active?.dataset.mode || '';
    const label = labels[key] || active?.textContent.trim() || txt('completeTitle').replace(/終了[！!]?$/, '') || '地図クイズ';
    const study = ['alpha','kana','capitalKana'].includes(key);
    const score = (txt('finalScore') || txt('completeScore')).match(/(\d+)\s*\/\s*(\d+)/);
    if (!score || Number(score[2]) < 1) return null;
    const detail = txt('completeDetail'), accuracy = txt('finalAccuracy');
    const reg = get('reverseRegionSelect');
    const region = /^reverse/.test(key) && reg?.value && reg.value !== 'all' && !reg.disabled
      ? reg.options[reg.selectedIndex]?.textContent.trim() || '' : '';
    const mode = label + (region ? '（'+region+'）' : '');
    let miss = null, time = '';
    if (!study) {
      const mm = (detail + ' ' + accuracy).match(/(?:ミス\s*|間違えた回数\s*[:：]\s*)(\d+)/);
      if (mm) miss = Number(mm[1]);
      else if (/一度も間違えませんでした/.test(accuracy)) miss = 0;
      else if (path === 'japan-sana') {
        const saved = readSana(key);
        if (Number.isInteger(saved?.wrong) && saved.wrong >= 0) miss = saved.wrong;
        else if (get('sanaPerfect') && !get('sanaPerfect').hidden) miss = 0;
      }
      const tm = detail.match(/タイム\s*(\d+分\s*\d+秒)/);
      if (tm && !/^0分\s*0秒$/.test(tm[1])) time = tm[1];
    }
    const best = !study && miss===0 && /自己ベスト(?:更新|記録)/.test(detail);
    const count = score[2] + (key.startsWith('capital') ? '問' : ed.unit);
    const metrics = [time && 'タイム '+time, miss!==null && (miss===0?'ノーミス達成！':'ミス '+miss+'回'), best && '自己ベスト！'].filter(Boolean);
    const title = ed.name+'と「'+ed.game+'」を'+(study?'学習完了！':'クリア！');
    const message = [title, 'モード：'+mode, '対象：'+count, ...metrics, '#地図クイズ #'+ed.name].join('\n');
    return {mode, count, metrics, message, study, miss, best, key, regionValue:region ? reg.value : ''};
  }
  const style = document.createElement('style');
  style.textContent = `
    [data-clear-share]{width:100%;max-width:560px;display:grid;gap:7px;margin:6px auto;box-sizing:border-box}
    [data-clear-share] .cs-row{display:grid;grid-template-columns:1fr 1fr;gap:7px;align-items:stretch}
    [data-clear-share] button,[data-clear-share] a.cs-button{font:700 13px/1.35 system-ui,sans-serif;display:flex;align-items:center;justify-content:center;min-height:40px;box-sizing:border-box;padding:8px 6px;border-radius:8px;border:1px solid #b88f44;cursor:pointer;text-align:center;text-decoration:none;color:#fff;background:${ed.dark};margin:0;max-width:none;width:100%}
    [data-clear-share] a.cs-x{background:#151515;border-color:#555}
    [data-clear-share] button:disabled{opacity:.6;cursor:default}
    [data-clear-share] .cs-panel{display:grid;gap:8px}
    [data-clear-share] .cs-panel[hidden],[data-clear-share] [hidden]{display:none!important}
    [data-clear-share] img{width:100%;height:auto;max-width:100%;display:block;border-radius:8px}
    [data-clear-share] .cs-status{font:12px/1.5 system-ui,sans-serif;color:inherit;margin:0;text-align:center}
    [data-clear-share] .cs-panel .cs-row{grid-template-columns:1fr 1fr}
  `;
  document.head.append(style);
  const wrap = document.createElement('section');
  wrap.dataset.clearShare = '1';
  wrap.setAttribute('aria-label','クリア結果の共有');
  wrap.innerHTML = '<div class="cs-row"><a class="cs-button cs-x" target="_blank" rel="noopener noreferrer">𝕏 結果をシェア</a><button type="button" class="cs-photo" aria-expanded="false">📷 クリア記念画像</button></div><div class="cs-panel" hidden><img alt="キャラクター入りクリア記念画像" hidden><div class="cs-row"><a class="cs-button cs-save" download hidden>画像を保存</a><button type="button" class="cs-native" hidden>画像を共有</button></div><p class="cs-status" role="status"></p></div>';
  const x = wrap.querySelector('.cs-x'), photo = wrap.querySelector('.cs-photo'), panel = wrap.querySelector('.cs-panel'), preview = panel.querySelector('img'), save = wrap.querySelector('.cs-save'), native = wrap.querySelector('.cs-native'), status = wrap.querySelector('.cs-status');
  const old = get('xShareBtn');
  // The old score-only X button is replaced only in the four Japanese character editions.
  if (old) { old.before(wrap); old.hidden = true; old.style.display='none'; }
  else { const support = card.querySelector('.support-link'); if (support) support.before(wrap); else card.append(wrap); }
  let file = null, imageURL = '', signature = '', generation = 0;
  function publicURL(r) { const url=new URL(canonical); url.searchParams.set('utm_source','x');url.searchParams.set('utm_medium','share');url.searchParams.set('utm_campaign','clear'); if(path!=='japan-sana'&&r.regionValue)url.searchParams.set('region',r.regionValue); return url.href; }
  function href(r) { return 'https://x.com/intent/tweet?text='+encodeURIComponent(r.message)+'&url='+encodeURIComponent(publicURL(r)); }
  function syncLink() {
    const r = result(); if (r) x.href=href(r); else x.removeAttribute('href');
    return r;
  }
  x.addEventListener('click', e => {
    const r = syncLink(); if (!r) {e.preventDefault();return;}
    try { window.gtag?.('event','share',{method:'x',content_type:'quiz_result',item_id:path}); } catch (_) {}
  });
  function reset() {
    generation++; file=null; signature='';
    if (imageURL) URL.revokeObjectURL(imageURL);
    imageURL=''; preview.removeAttribute('src');preview.hidden=true;save.hidden=true;save.removeAttribute('href');native.hidden=true;status.textContent='';
    panel.hidden=true;photo.setAttribute('aria-expanded','false');
  }
  function rounded(ctx,x,y,w,h,r) {
    ctx.beginPath();ctx.moveTo(x+r,y);ctx.arcTo(x+w,y,x+w,y+h,r);ctx.arcTo(x+w,y+h,x,y+h,r);ctx.arcTo(x,y+h,x,y,r);ctx.arcTo(x,y,x+w,y,r);ctx.closePath();
  }
  function fit(ctx,s,x,y,size,max,bold=true) {
    do {ctx.font=(bold?'bold ':'')+size+'px "Hiragino Sans","Yu Gothic",Meiryo,system-ui,sans-serif';size-=2;} while(ctx.measureText(s).width>max && size>16);
    ctx.fillText(s,x,y);
  }
  function loadArt() {
    return new Promise((resolve,reject)=>{
      const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('image'));
      img.src=new URL(ed.icon,canonical).href;
    });
  }
  async function make(r) {
    const img=await loadArt(), canvas=document.createElement('canvas');canvas.width=1200;canvas.height=675;
    const c=canvas.getContext('2d'); if(!c)throw Error('canvas');
    const grad=c.createLinearGradient(0,0,1200,675);grad.addColorStop(0,ed.dark);grad.addColorStop(1,ed.light);c.fillStyle=grad;c.fillRect(0,0,1200,675);
    c.fillStyle='#ffffff08';for(let i=0;i<12;i++){c.beginPath();c.arc(30+i*111,25+(i%4)*184,48+(i%3)*28,0,Math.PI*2);c.fill();}
    c.strokeStyle=ed.gold;c.lineWidth=4;rounded(c,20,20,1160,635,26);c.stroke();c.lineWidth=1;rounded(c,30,30,1140,615,20);c.stroke();
    c.fillStyle='#ffffff';c.textBaseline='middle';fit(c,ed.name+'と行く！',72,82,34,720);fit(c,ed.game,72,132,45,1040);
    c.save();rounded(c,72,188,386,386,40);c.clip();c.drawImage(img,72,188,386,386);c.restore();
    c.strokeStyle=ed.gold;c.lineWidth=5;rounded(c,72,188,386,386,40);c.stroke();
    c.fillStyle=ed.gold;fit(c,r.study?'学習完了！':'クリア達成！',505,226,58,620);
    c.fillStyle='#fff';fit(c,r.mode,505,301,34,620);fit(c,'対象：'+r.count,505,358,34,620);
    const items=r.metrics.length?r.metrics:['おめでとう！'];
    items.forEach((m,i)=>{c.fillStyle=i===0&&r.miss===0?ed.gold:'#fff';fit(c,m,505,421+i*49,35,620);});
    c.fillStyle='#fff';fit(c,'sao8-quiz.github.io/'+path+'/',72,621,25,1050,false);
    return new Promise((resolve,reject)=>canvas.toBlob(b=>b?resolve(b):reject(Error('blob')),'image/png'));
  }
  photo.addEventListener('click', async () => {
    if(!panel.hidden){panel.hidden=true;photo.setAttribute('aria-expanded','false');return;}
    const r=syncLink(); if(!r)return;
    panel.hidden=false;photo.setAttribute('aria-expanded','true');
    const sig=JSON.stringify(r);
    if (sig===signature && file) return;
    const token=++generation;
    if(imageURL) URL.revokeObjectURL(imageURL);
    file=null;imageURL='';preview.hidden=true;save.hidden=true;native.hidden=true;
    status.textContent='記念画像を作成中…';
    try {
      const blob=await make(r);if(token!==generation)return;
      imageURL=URL.createObjectURL(blob);file=new File([blob],path+'-clear.png',{type:'image/png'});signature=sig;
      preview.src=imageURL;preview.hidden=false;save.href=imageURL;save.download=file.name;save.hidden=false;
      try{native.hidden=!(navigator.share&&navigator.canShare?.({files:[file]}));}catch(_){native.hidden=true;}
      status.textContent='画像を保存してXの投稿に添付できます。'+(!native.hidden?'「画像を共有」から共有先を選ぶこともできます。':'');
    } catch (_) { if(token===generation)status.textContent='画像の作成に失敗しました。通信を確認して、閉じてからもう一度お試しください。'; }
  });
  native.addEventListener('click',()=>{
    const r=result();if(!file||!r)return;
    navigator.share({files:[file],text:r.message+'\n'+publicURL(r)}).catch(e=>{if(e.name!=='AbortError')status.textContent='共有できませんでした。「画像を保存」からXに添付してください。';});
  });
  let wasShown=card.classList.contains('show');
  const observer=new MutationObserver(()=>{
    const shown=card.classList.contains('show');
    if(!shown&&wasShown)reset();
    if(shown){const r=syncLink();if(signature&&r&&JSON.stringify(r)!==signature)reset();}
    wasShown=shown;
  });
  observer.observe(card,{attributes:true,attributeFilter:['class']});
  for(const id of ['completeScore','finalScore','completeTitle','finalAccuracy','completeDetail']) { const field=get(id); if(field) observer.observe(field,{childList:true,characterData:true,subtree:true}); }
  // The result fields can be filled immediately after the show class is set.
  syncLink();
})();
