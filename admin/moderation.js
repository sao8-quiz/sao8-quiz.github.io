'use strict';
(() => {
 const BASE='https://reaiafryaxuhdvuoqezn.supabase.co';
 const KEY='sb_publishable_hE5GmxTrSVFB_UCbMrHqiA_1XhJBp-t';
 const TABLE='/rest/v1/muse_shared_records_v1';
 const FIELDS='id,game,total,answered,done,mode,correct,wrong,ms,medals,nickname,comment,country,language,created_at,status,gift_id';
 const PAGE=50, $=id=>document.getElementById(id);
 const GAMES={'usa-muse':'全米・ミュー','japan-sana':'日本・サナ','europe-rock':'欧州・ロック','asia-deep':'アジア・ディープ','usa-learning':'全米・学習版','japan-learning':'日本・学習版','europe-learning':'欧州・学習版','asia-learning':'アジア・学習版'};
 const MODES={random:'ランダム',regional:'地域順',silhouette:'シルエット',flag:'旗',capital:'州都・首都',reverseEasy:'逆引き Lv.1',reverseBlock:'逆引き Lv.2',reverseMid:'逆引き Lv.3',reverse:'逆引き Lv.4',weak:'苦手問題',typing:'漢字入力',capitalRandom:'県庁所在地',capitalKana:'県庁所在地 50音',capitalReverse:'県庁所在地 逆引き',capitalWeak:'苦手県庁所在地'};
 let session=null,offset=0,seq=0,busy=false,refreshPromise=null,timer=null,rows=[];
 const el=(tag,cls,text)=>{const x=document.createElement(tag);if(cls)x.className=cls;if(text!==undefined)x.textContent=String(text);return x;};
 function say(msg){$('notice').textContent=msg}
 function logout(message=''){session=null;seq++;rows=[];if(timer){clearInterval(timer);timer=null;}$('desk').hidden=true;$('logout').hidden=true;$('login').hidden=false;$('posts').replaceChildren();$('password').value='';$('message').textContent=message;}
 function setSession(s){if(!s?.access_token||!s?.refresh_token)throw Error('ログイン応答を確認できませんでした。');session={access:s.access_token,refresh:s.refresh_token,expiry:Date.now()+Number(s.expires_in||3600)*1000};}
 async function authRequest(grant,payload){const r=await fetch(BASE+'/auth/v1/token?grant_type='+grant,{method:'POST',headers:{apikey:KEY,'Content-Type':'application/json'},body:JSON.stringify(payload),cache:'no-store',credentials:'omit'});if(!r.ok)throw Error('ログインできませんでした。メールアドレスとパスワードを確認してください。');return r.json();}
 async function ensureToken(){if(!session)throw Error('ログインが必要です。');if(session.expiry-Date.now()>60000)return session.access;
 if(!refreshPromise){refreshPromise=(async()=>{try{const old=session;const next=await authRequest('refresh_token',{refresh_token:old.refresh});if(session!==old)throw Error('セッション終了');setSession(next);}catch(e){logout('ログインの有効期限が切れました。再ログインしてください。');throw e;}finally{refreshPromise=null;}})();}
 await refreshPromise;return session.access;}
 async function request(path,options={},retry=true){const token=await ensureToken();const res=await fetch(BASE+path,{...options,headers:{apikey:KEY,Authorization:'Bearer '+token,Accept:'application/json',...(options.headers||{})},cache:'no-store',credentials:'omit'});
 if(res.status===401&&retry&&session){session.expiry=0;return request(path,options,false);}
 if(res.status===401||res.status===403){logout('管理者権限が確認できませんでした。');throw Error('アクセスが許可されていません。');}
 if(!res.ok)throw Error('通信に失敗しました。時間を置いて再度お試しください。');return res.json();}
 async function login(event){event.preventDefault();if(busy)return;busy=true;$('signIn').disabled=true;$('message').textContent='認証中…';const password=$('password').value;
 try{setSession(await authRequest('password',{email:$('email').value.trim(),password}));$('password').value='';
 const permitted=await request('/rest/v1/rpc/quiz_moderator_check_v1',{method:'POST',headers:{'Content-Type':'application/json'},body:'{}'});
 if(permitted!==true){logout('このアカウントは管理者ではありません。');return;}
 $('login').hidden=true;$('desk').hidden=false;$('logout').hidden=false;$('message').textContent='';offset=0;await load();
 timer=setInterval(()=>{if(session&&!document.hidden&&!busy&&!$('desk').hidden)load(true);},30000);
 }catch(e){logout(e.message);}finally{busy=false;$('signIn').disabled=false;if(session&&!$('desk').hidden)render();}}
 function flag(c){return /^[A-Z]{2}$/.test(c||'')?String.fromCodePoint(...[...c].map(x=>127397+x.charCodeAt(0)))+' ':'';}
 function formatTime(date){try{return new Intl.DateTimeFormat('ja-JP',{dateStyle:'medium',timeStyle:'short',timeZone:'Asia/Tokyo'}).format(new Date(date));}catch{return '';}}
 let giftNames={};fetch('/common/gift-catalog.json?v=papu3').then(r=>r.ok?r.json():{}).then(d=>{giftNames=d;render();}).catch(()=>{});
 function render(){const p=$('posts');p.replaceChildren();if(!rows.length){p.append(el('div','empty','該当する投稿はありません。'));return;}
 for(const row of rows){const card=el('article','post'),top=el('div','post-top'),meta=el('div');meta.append(el('div','post-name',flag(row.country)+(row.nickname||'旅人')),el('div','date',formatTime(row.created_at)));
 const label=row.status==='published'?'公開中':row.status==='rejected'?'非公開':'承認待ち';top.append(meta,el('span','badge '+(row.status==='rejected'?'hiddenpost':row.status==='pending'?'pendingpost':''),label));card.append(top);
 const stat=el('div','stats');for(const t of row.gift_id?[GAMES[row.game]||row.game,row.gift_id.includes('-rare-')?'レアお土産自慢':'お土産自慢',giftNames[row.gift_id]?.names?.[0]||row.gift_id]:[GAMES[row.game]||row.game,MODES[row.mode]||row.mode,(row.answered??row.total)+' / '+row.total,Math.round(row.correct/Math.max(1,row.correct+row.wrong)*100)+'%','回答 '+(row.correct+row.wrong),'🏅 '+row.medals])stat.append(el('span','',t));card.append(stat);
 if(row.comment)card.append(el('p','comment',row.comment));else card.append(el('p','note','コメントなし'));
 const actions=el('div','actions');const action=el('button',row.status==='published'?'danger':'restore',row.status==='published'?'非公開にする':'公開する');action.type='button';action.disabled=busy;action.addEventListener('click',()=>moderate(row,row.status==='published'?'rejected':'published',action));actions.append(action);card.append(actions);p.append(card);}}
 async function load(silent=false){if(!session)return;const run=++seq;const q=new URLSearchParams({select:FIELDS,order:'created_at.desc,id.desc',limit:String(PAGE+1),offset:String(offset)});if($('filter').value!=='all')q.set('status','eq.'+$('filter').value);if($('game').value!=='all')q.set('game','eq.'+$('game').value);
 if(!silent)say('読み込み中…');
 try{const result=await request(TABLE+'?'+q);if(run!==seq||!session)return;if(!Array.isArray(result))throw Error('記録の読み込みに失敗しました。');rows=result.slice(0,PAGE);render();$('pages').hidden=!offset&&result.length<=PAGE;$('prev').disabled=offset===0;$('next').disabled=result.length<=PAGE;$('page').textContent=(rows.length?offset+1:0)+'〜'+(offset+rows.length)+' 件目';say('最終更新 '+new Date().toLocaleTimeString('ja-JP',{hour:'2-digit',minute:'2-digit'}));}
 catch(e){if(run===seq&&session)say(e.message);}}
 async function moderate(row,target,button){if(busy||!session)return;busy=true;button.disabled=true;seq++;say('変更中…');
 try{const q=new URLSearchParams({id:'eq.'+row.id,status:'eq.'+row.status,select:'id,status'});const updated=await request(TABLE+'?'+q,{method:'PATCH',headers:{'Content-Type':'application/json',Prefer:'return=representation'},body:JSON.stringify({status:target})});
 if(!Array.isArray(updated)||updated.length!==1||updated[0].status!==target){say('他の操作で状態が変更された可能性があります。更新してください。');return;}
 await load();say(target==='published'?'公開しました。':'非公開にしました。');
 }catch(e){if(session)say(e.message);}finally{busy=false;button.disabled=false;if(session)render();}}
 $('loginForm').addEventListener('submit',login);$('logout').addEventListener('click',async()=>{const token=session?.access;logout();if(token)try{await fetch(BASE+'/auth/v1/logout',{method:'POST',headers:{apikey:KEY,Authorization:'Bearer '+token},credentials:'omit'});}catch{}});
 $('reload').addEventListener('click',()=>load());for(const id of ['filter','game'])$(id).addEventListener('change',()=>{offset=0;load();});
 $('next').addEventListener('click',()=>{offset+=PAGE;load();});$('prev').addEventListener('click',()=>{offset=Math.max(0,offset-PAGE);load();});
})();
