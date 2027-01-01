// Local learning profiles. Display names never enter quiz results, URLs or analytics.
(() => {
  const profile=window.studyLearner;
  if(!profile)return;
  const words={
    ja:['学習者の切り替え','%さん','名前を変更','保存','キャンセル','閉じる','購入版なら最大5人まで、学習記録を別々に保存できます。','名前はこのブラウザにだけ保存されます。空欄で元の名前に戻ります。','保存できませんでした。ブラウザの保存設定をご確認ください。'],
    en:['Switch learner','Learner %','Rename','Save','Cancel','Close','The full version keeps separate records for up to 5 learners.','Names stay in this browser. Leave blank to restore the default.','Could not save. Check your browser storage settings.'],
    'zh-TW':['切換學習者','學員 %','更改名稱','儲存','取消','關閉','完整版可分別儲存最多 5 位學習者的學習紀錄。','名稱只儲存在這個瀏覽器中。留空即可還原預設名稱。','無法儲存，請檢查瀏覽器的儲存設定。'],
    'zh-CN':['切换学习者','学员 %','修改名称','保存','取消','关闭','完整版最多可为 5 位学习者分别保存学习记录。','名称仅保存在此浏览器中。留空可恢复默认名称。','无法保存，请检查浏览器的存储设置。'],
    ko:['학습자 전환','학습자 %','이름 변경','저장','취소','닫기','정식판에서는 최대 5명의 학습 기록을 따로 저장할 수 있어요.','이름은 이 브라우저에만 저장돼요. 비워 두면 기본 이름으로 돌아가요.','저장할 수 없어요. 브라우저 저장 설정을 확인해 주세요.'],
    es:['Cambiar de estudiante','Estudiante %','Cambiar nombre','Guardar','Cancelar','Cerrar','La versión completa guarda el progreso de hasta 5 estudiantes por separado.','Los nombres solo se guardan en este navegador. Deja el campo vacío para restaurar el nombre original.','No se pudo guardar. Revisa el almacenamiento del navegador.'],
    'pt-BR':['Trocar de aluno','Aluno %','Alterar nome','Salvar','Cancelar','Fechar','A versão completa salva o progresso de até 5 alunos separadamente.','Os nomes ficam apenas neste navegador. Deixe em branco para restaurar o nome padrão.','Não foi possível salvar. Confira as opções de armazenamento do navegador.'],
    fr:['Changer de profil','Élève %','Renommer','Enregistrer','Annuler','Fermer','La version complète enregistre séparément les progrès de 5 élèves au maximum.','Les noms restent dans ce navigateur. Laissez le champ vide pour rétablir le nom par défaut.','Enregistrement impossible. Vérifiez les paramètres de stockage du navigateur.'],
    de:['Profil wechseln','Profil %','Umbenennen','Speichern','Abbrechen','Schließen','Die Vollversion speichert den Lernfortschritt für bis zu 5 Personen getrennt.','Namen bleiben in diesem Browser. Leer lassen, um den Standardnamen wiederherzustellen.','Speichern fehlgeschlagen. Prüfe die Speichereinstellungen des Browsers.'],
    it:['Cambia profilo','Studente %','Rinomina','Salva','Annulla','Chiudi','La versione completa salva separatamente i progressi di un massimo di 5 studenti.','I nomi restano solo in questo browser. Lascia il campo vuoto per ripristinare il nome originale.','Salvataggio non riuscito. Controlla le impostazioni di archiviazione del browser.'],
    id:['Ganti pelajar','Pelajar %','Ubah nama','Simpan','Batal','Tutup','Versi lengkap menyimpan kemajuan hingga 5 pelajar secara terpisah.','Nama hanya disimpan di browser ini. Kosongkan untuk kembali ke nama awal.','Gagal menyimpan. Periksa pengaturan penyimpanan browser.'],
    vi:['Đổi người học','Học viên %','Đổi tên','Lưu','Hủy','Đóng','Bản đầy đủ lưu riêng tiến độ của tối đa 5 người học.','Tên chỉ được lưu trong trình duyệt này. Để trống để khôi phục tên mặc định.','Không lưu được. Hãy kiểm tra cài đặt lưu trữ của trình duyệt.']
  };
  const lang=new URLSearchParams(location.search).get('lang')||window.SAO8_LANG||document.documentElement.lang;
  const [title,pattern,edit,save,cancel,close,info,privacy,error]=words[lang]||words.en;
  const animalText={
    ja:'アイコンを選ぶ|イヌ|ネコ|ウサギ|パンダ|クマ|キツネ|コアラ|トラ|ライオン|サル|ハムスター|カエル|ブタ|ウシ|ペンギン|ヒヨコ|フクロウ|オオカミ|ネズミ|ドラゴン|宇宙人 1|宇宙人 2|宇宙人 3|宇宙人 4|宇宙人 5|ロボット 1|ロボット 2|ロボット 3|ロボット 4|ロボット 5',
    en:'Choose an icon|Dog|Cat|Rabbit|Panda|Bear|Fox|Koala|Tiger|Lion|Monkey|Hamster|Frog|Pig|Cow|Penguin|Chick|Owl|Wolf|Mouse|Dragon|Alien 1|Alien 2|Alien 3|Alien 4|Alien 5|Robot 1|Robot 2|Robot 3|Robot 4|Robot 5',
    'zh-TW':'選擇頭像|狗|貓|兔子|貓熊|熊|狐狸|無尾熊|老虎|獅子|猴子|倉鼠|青蛙|豬|乳牛|企鵝|小雞|貓頭鷹|狼|老鼠|龍|外星人 1|外星人 2|外星人 3|外星人 4|外星人 5|機器人 1|機器人 2|機器人 3|機器人 4|機器人 5',
    'zh-CN':'选择头像|狗|猫|兔子|熊猫|熊|狐狸|考拉|老虎|狮子|猴子|仓鼠|青蛙|猪|奶牛|企鹅|小鸡|猫头鹰|狼|老鼠|龙|外星人 1|外星人 2|外星人 3|外星人 4|外星人 5|机器人 1|机器人 2|机器人 3|机器人 4|机器人 5',
    ko:'아이콘 선택|강아지|고양이|토끼|판다|곰|여우|코알라|호랑이|사자|원숭이|햄스터|개구리|돼지|젖소|펭귄|병아리|부엉이|늑대|쥐|용|외계인 1|외계인 2|외계인 3|외계인 4|외계인 5|로봇 1|로봇 2|로봇 3|로봇 4|로봇 5',
    es:'Elige un icono|Perro|Gato|Conejo|Panda|Oso|Zorro|Koala|Tigre|León|Mono|Hámster|Rana|Cerdo|Vaca|Pingüino|Pollito|Búho|Lobo|Ratón|Dragón|Extraterrestre 1|Extraterrestre 2|Extraterrestre 3|Extraterrestre 4|Extraterrestre 5|Robot 1|Robot 2|Robot 3|Robot 4|Robot 5',
    'pt-BR':'Escolha um ícone|Cachorro|Gato|Coelho|Panda|Urso|Raposa|Coala|Tigre|Leão|Macaco|Hamster|Sapo|Porco|Vaca|Pinguim|Pintinho|Coruja|Lobo|Rato|Dragão|Alienígena 1|Alienígena 2|Alienígena 3|Alienígena 4|Alienígena 5|Robô 1|Robô 2|Robô 3|Robô 4|Robô 5',
    fr:'Choisir une icône|Chien|Chat|Lapin|Panda|Ours|Renard|Koala|Tigre|Lion|Singe|Hamster|Grenouille|Cochon|Vache|Manchot|Poussin|Hibou|Loup|Souris|Dragon|Extraterrestre 1|Extraterrestre 2|Extraterrestre 3|Extraterrestre 4|Extraterrestre 5|Robot 1|Robot 2|Robot 3|Robot 4|Robot 5',
    de:'Symbol auswählen|Hund|Katze|Kaninchen|Panda|Bär|Fuchs|Koala|Tiger|Löwe|Affe|Hamster|Frosch|Schwein|Kuh|Pinguin|Küken|Eule|Wolf|Maus|Drache|Alien 1|Alien 2|Alien 3|Alien 4|Alien 5|Roboter 1|Roboter 2|Roboter 3|Roboter 4|Roboter 5',
    it:'Scegli un’icona|Cane|Gatto|Coniglio|Panda|Orso|Volpe|Koala|Tigre|Leone|Scimmia|Criceto|Rana|Maiale|Mucca|Pinguino|Pulcino|Gufo|Lupo|Topo|Drago|Alieno 1|Alieno 2|Alieno 3|Alieno 4|Alieno 5|Robot 1|Robot 2|Robot 3|Robot 4|Robot 5',
    id:'Pilih ikon|Anjing|Kucing|Kelinci|Panda|Beruang|Rubah|Koala|Harimau|Singa|Monyet|Hamster|Katak|Babi|Sapi|Penguin|Anak ayam|Burung hantu|Serigala|Tikus|Naga|Alien 1|Alien 2|Alien 3|Alien 4|Alien 5|Robot 1|Robot 2|Robot 3|Robot 4|Robot 5',
    vi:'Chọn biểu tượng|Chó|Mèo|Thỏ|Gấu trúc|Gấu|Cáo|Gấu túi|Hổ|Sư tử|Khỉ|Chuột hamster|Ếch|Lợn|Bò sữa|Chim cánh cụt|Gà con|Cú mèo|Sói|Chuột|Rồng|Người ngoài hành tinh 1|Người ngoài hành tinh 2|Người ngoài hành tinh 3|Người ngoài hành tinh 4|Người ngoài hành tinh 5|Rô-bốt 1|Rô-bốt 2|Rô-bốt 3|Rô-bốt 4|Rô-bốt 5'
  };
  const [choose,...animalLabels]=(animalText[lang]||animalText.en).split('|');
  const art=new URL('learner-animals.svg?v=2',document.currentScript.src).href;
  const animalStyle=`.animal{display:block;flex:none;aspect-ratio:1;background:url("${art}") no-repeat;background-size:500% 600%;pointer-events:none}`;
  function face(index){
    const icon=make('b','animal');
    icon.setAttribute('aria-hidden','true');
    icon.style.backgroundPosition=(index%5*25)+'% '+Math.floor(index/5)*20+'%';
    return icon;
  }
  const resetText={
    ja:'完全リセット|このゲームの本編と白地図の学習記録を、全言語分すべて消去します。名前とアイコン、ほかの学習者の記録は残ります。元には戻せません。|記録を消去',
    en:'Reset all records|Erase this learner’s main quiz and blank map records in all languages for this game? Their name, icon and other learners’ records will stay. This cannot be undone.|Erase records',
    'zh-TW':'完全重設|要清除此學員在本遊戲所有語言版本中的主測驗和空白地圖紀錄嗎？姓名、頭像和其他學員的紀錄都會保留。此操作無法復原。|清除紀錄',
    'zh-CN':'完全重置|要清除此学员在本游戏所有语言版本中的主测验和空白地图记录吗？姓名、头像和其他学员的记录会保留。此操作无法撤销。|清除记录',
    ko:'기록 전체 초기화|이 게임의 모든 언어에서 이 학습자의 본편과 백지도 기록을 삭제할까요? 이름과 아이콘, 다른 학습자의 기록은 유지됩니다. 삭제 후 복구할 수 없습니다.|기록 삭제',
    es:'Restablecer todo|¿Borrar los registros de este estudiante en el cuestionario principal y el mapa mudo de este juego en todos los idiomas? Se conservarán su nombre, su icono y los registros de los demás. Esta acción es irreversible.|Borrar registros',
    'pt-BR':'Zerar registros|Apagar os registros deste aluno no quiz principal e no mapa mudo deste jogo em todos os idiomas? O nome, o ícone e os registros dos outros alunos serão mantidos. Não é possível desfazer esta ação.|Apagar registros',
    fr:'Tout réinitialiser|Effacer les résultats de cet élève pour le quiz principal et la carte muette de ce jeu dans toutes les langues ? Son nom, son icône et les résultats des autres élèves seront conservés. Cette action est irréversible.|Effacer',
    de:'Alles zurücksetzen|Alle Lernstände dieses Profils im Hauptquiz und auf der stummen Karte dieses Spiels in allen Sprachen löschen? Name, Symbol und die Lernstände anderer Profile bleiben erhalten. Dies lässt sich nicht rückgängig machen.|Daten löschen',
    it:'Azzera i progressi|Cancellare i progressi di questo studente nel quiz principale e nella carta muta di questo gioco in tutte le lingue? Il nome, l’icona e i progressi degli altri studenti resteranno invariati. L’operazione è irreversibile.|Cancella',
    id:'Atur ulang semua|Hapus semua catatan pelajar ini untuk kuis utama dan peta buta dalam semua bahasa di game ini? Nama, ikon, dan catatan pelajar lain tetap tersimpan. Tindakan ini tidak dapat dibatalkan.|Hapus catatan',
    vi:'Đặt lại toàn bộ|Xóa kết quả của người học này trong phần đố chính và bản đồ trống của trò chơi này ở mọi ngôn ngữ? Tên, biểu tượng và kết quả của người học khác vẫn được giữ lại. Không thể hoàn tác.|Xóa kết quả'
  };
  const [resetTitle,warning,erase]=(resetText[lang]||resetText.en).split('|');
  const label=id=>profile.name(id)||pattern.replace('%',id);
  const make=(tag,cls,text)=>{
    const el=document.createElement(tag);
    el.className=cls;
    if(text!==undefined)el.textContent=text;
    return el;
  };
  const button=(cls,text,action)=>{
    const b=make('button',cls,text);
    b.type='button'; b.onclick=action;
    return b;
  };
  function mount(){
    const start=document.querySelector('#plainTitle .pt-start,#usaHome [data-go="start"]');
    const stage=start?.closest('.pt-stage,main');
    if(!stage||stage.querySelector('.learner-switch'))return;
    const host=make('div','learner-switch');
    host.style.cssText='position:absolute;z-index:3;display:block;translate:0 -50%';
    host.translate=false;
    stage.append(host);
    const tree=host.attachShadow({mode:'open'});
    const trigger=button('trigger','',show);
    trigger.setAttribute('aria-haspopup','dialog');
    trigger.setAttribute('aria-expanded','false');
    trigger.innerHTML='<span></span><i></i>';
    tree.append(make('style','',`
      button{display:flex;align-items:center;justify-content:center;flex-direction:column;gap:1px;
        color:#143b60;background:linear-gradient(#fffef880,#fff1cb66);border:1px solid #aa783b80;
        box-shadow:0 1px 3px #041f3814;cursor:pointer;padding:3px 2px;
        width:100%;box-sizing:border-box;height:var(--h);border-radius:22%;font:750 var(--f)/1.2 system-ui,sans-serif;touch-action:manipulation}
      :host([data-night]) button{color:#fff1c5;background:linear-gradient(#294e7059,#10233c73);border-color:#ffda8666;box-shadow:0 1px 3px #041f3826}
      button:focus-visible{outline:3px solid #17bbd1;outline-offset:2px}
      ${animalStyle}
      .animal{height:52%}
      span{max-width:100%;white-space:nowrap;text-overflow:ellipsis;overflow:hidden}
      i{border:4px solid transparent;border-top-color:currentColor;border-bottom:0}
    `),trigger);
    function update(){
      const name=label(profile.id);
      trigger.querySelector('span').textContent=profile.name(profile.id)||(lang==='ja'?name:profile.id);
      const index=profile.icon(profile.id);
      trigger.querySelector('.animal')?.remove();
      trigger.prepend(face(index));
      trigger.title=name+' · '+animalLabels[index];
      trigger.setAttribute('aria-label',title+' · '+trigger.title);
      host.toggleAttribute('data-night',document.documentElement.hasAttribute('data-hybrid-night'));
    }
    function position(){
      const frame=stage.getBoundingClientRect(),r=start.getBoundingClientRect();
      if(!frame.width||!r.width)return;
      const gap=r.left-frame.left;
      const width=Math.min(84,gap-4,Math.max(44,gap*.81));
      host.style.width=width+'px';
      host.style.left=(gap-width)/2+'px';
      host.style.top=(r.top-frame.top+r.height/2)+'px';
      host.style.setProperty('--h',Math.max(44,Math.min(96,r.height-2,width*1.35))+'px');
      host.style.setProperty('--f',Math.max(10,Math.min(18,(width-6)/3.1))+'px');
      if(dialog.open)place();
    }
    const dialog=make('dialog','learner-dialog');
    dialog.translate=false;
    dialog.setAttribute('aria-label',title);
    dialog.style.cssText='position:fixed;inset:auto;margin:0;padding:0;width:min(310px,calc(100vw - 20px));max-width:none;max-height:calc(100dvh - 20px);overflow:auto;border:1px solid #e0b65d;border-radius:16px;background:#fffaf0;color:#163855;box-shadow:0 9px 35px #00132966;box-sizing:border-box';
    document.body.append(dialog);
    const box=make('div','');
    dialog.append(box);
    const panel=box.attachShadow({mode:'open'});
    const content=make('div','content');
    panel.append(make('style','',`
      *{box-sizing:border-box}
      .content{font:15px/1.45 system-ui,sans-serif;padding:0 9px 9px;overflow-wrap:anywhere}
      header,.row,.actions{display:flex;align-items:center;gap:4px}
      header{background:#173d5e;color:#fff0c5;margin:0 -9px 8px;padding:2px 5px 2px 15px;font-weight:bold}
      header span,.name,.actions button{flex:1;min-width:0}
      button,input{font:inherit;color:inherit;border:0;background:transparent}
      button{cursor:pointer;min-height:42px;min-width:42px;font-weight:650;border-radius:9px}
      button:focus-visible,input:focus-visible{outline:3px solid #0dadbf;outline-offset:-3px}
      .x{font-size:22px}
      .row{margin:3px 0;border-radius:10px}
      .row.active{background:#d8f1ed;color:#085c56}
      .name{text-align:left;display:flex;align-items:center;padding:6px 8px;gap:6px;overflow-wrap:anywhere}
      .mark{flex:0 0 21px;text-align:center}
      ${animalStyle}
      .avatar,.choice{border:1px solid #d6c49c;background:#fff;padding:3px;position:relative}
      .avatar{width:44px;margin:2px 0 2px 3px;border-radius:50%}
      .avatar:disabled{opacity:.5}
      .animals{display:grid;grid-template-columns:repeat(5,1fr);gap:4px}
      .choice{aspect-ratio:1;min-width:0;min-height:0;border-radius:12px}
      .choice[aria-pressed=true]{box-shadow:inset 0 0 0 2px #11746e;background:#d8f1ed;border-color:#11746e}
      .choice[aria-pressed=true]::after{content:'✓';position:absolute;bottom:-1px;right:-1px;background:#11746e;color:white;border-radius:50%;width:17px;font:700 13px/17px system-ui}
      .pencil{font-size:22px;color:#176774}
      button:disabled{color:#666e76;cursor:default}
      button:enabled:hover{background:#4ba4b329}
      p{font-size:14px;margin:8px 3px 2px}
      .info{padding:10px;background:#ffedbe;border-radius:9px}
      input{width:100%;padding:10px;background:white;border:1px solid #69869a;border-radius:8px;font-size:16px}
      .actions{margin-top:12px}
      .actions button{background:#e7edf2}
      .actions .save{background:#126e6b;color:white}
      .reset{width:100%;margin-top:14px;background:#fff0f1;color:#a32341;border:1px solid #cd6980}
      .actions .erase{background:#af2342;color:white}
      .actions .erase:hover{background:#891732}
      .target{display:flex;align-items:center;gap:8px;font-weight:bold}
      .target .animal{width:40px}
      [role=alert]{color:#ae3227}
    `),content);
    function place(){
      const r=host.getBoundingClientRect(),d=dialog.getBoundingClientRect();
      dialog.style.left=Math.max(8,Math.min(innerWidth-d.width-8,r.left))+'px';
      const top=r.bottom+6+d.height<innerHeight-8?r.bottom+6:r.top-d.height-6;
      dialog.style.top=Math.max(8,Math.min(innerHeight-d.height-8,top))+'px';
    }
    function header(text){
      const h=make('header','');
      const x=button('x','×',()=>dialog.close());
      x.setAttribute('aria-label',close);
      h.append(make('span','',text),x);
      content.replaceChildren(h);
    }
    function fail(){
      if(content.querySelector('[role=alert]'))return;
      const msg=make('p','',error);msg.setAttribute('role','alert');content.append(msg);place();
    }
    function rename(id){
      header(edit+' · '+id);
      const field=make('input','');
      field.setAttribute('aria-label',edit);
      field.autocomplete='off';field.maxLength=16;field.spellcheck=false;
      field.placeholder=pattern.replace('%',id);
      field.value=profile.name(id)||'';
      const commit=()=>{
        if(!profile.rename(id,field.value.trim()))return fail();
        update();list();
      };
      field.onkeydown=e=>{if(e.key==='Enter'&&!e.isComposing)commit()};
      const actions=make('div','actions');
      actions.append(button('',cancel,list),button('save',save,commit));
      const reset=button('reset',resetTitle,()=>{
        const previous=[...content.children];
        header(resetTitle);
        const target=make('div','target');
        const saved=label(id);
        target.append(face(profile.icon(id)),make('span','',profile.name(id)?id+' · '+saved:saved));
        const buttons=make('div','actions');
        const back=button('',cancel,()=>{
          content.replaceChildren(...previous);
          place();field.focus();
        });
        const remove=button('erase',erase,()=>{
          if(label(id)!==saved||!profile.reset(id))return fail();
          remove.disabled=true;
          if(id===profile.id)location.reload();
          else list();
        });
        buttons.append(back,remove);
        content.append(target,make('p','',warning),buttons);
        place();back.focus();
      });
      content.append(field,make('p','',privacy),actions,reset);
      place();field.focus();field.select();
    }
    function chooseIcon(id){
      header(choose+' · '+id);
      const grid=make('div','animals');
      const selected=profile.icon(id);
      profile.animals.forEach((animal,index)=>{
        const option=button('choice','',()=>{
          if(!profile.setIcon(id,animal))return fail();
          update();list();
          content.querySelectorAll('.avatar')['ABCDE'.indexOf(id)].focus();
        });
        option.title=animalLabels[index];
        option.setAttribute('aria-label',option.title);
        option.setAttribute('aria-pressed',String(index===selected));
        option.append(face(index));
        grid.append(option);
      });
      const actions=make('div','actions');
      actions.append(button('',cancel,list));
      content.append(grid,actions);
      place();grid.children[selected].focus();
    }
    function list(){
      header(title);
      for(const id of 'ABCDE'){
        const current=profile.id===id,locked=!profile.canUse(id);
        const row=make('div',current?'row active':'row');
        const pick=button('name','',()=>{
          if(current)dialog.close();
          else if(!profile.select(id))fail();
        });
        pick.disabled=locked;
        pick.setAttribute('aria-pressed',String(current));
        const name=locked?pattern.replace('%',id):profile.name(id)?id+' · '+label(id):label(id);
        pick.append(make('span','mark',locked?'🔒':current?'✓':''),make('span','',name));
        const avatar=button('avatar','',()=>chooseIcon(id));
        avatar.disabled=locked;
        const index=profile.icon(id);
        avatar.title=choose+' · '+name+' · '+animalLabels[index];
        avatar.setAttribute('aria-label',avatar.title);
        avatar.append(face(index));
        row.append(avatar,pick);
        if(!locked){
          const pen=button('pencil','✎',()=>rename(id));
          pen.setAttribute('aria-label',edit+' · '+name);
          row.append(pen);
        }
        content.append(row);
      }
      if(!profile.canUse('B'))content.append(make('p','info',info));
      if(dialog.open){place();content.querySelector('.active .name')?.focus()}
    }
    function show(){
      list();dialog.showModal();trigger.setAttribute('aria-expanded','true');place();
      content.querySelector('.active .name')?.focus({preventScroll:true});
    }
    dialog.addEventListener('close',()=>trigger.setAttribute('aria-expanded','false'));
    dialog.addEventListener('click',e=>{if(e.target===dialog)dialog.close()});
    const observer=new ResizeObserver(position);
    observer.observe(stage);observer.observe(start);
    document.addEventListener('hybrid-theme-change',update);
    window.addEventListener('storage',update);
    update();position();
  }
  document.addEventListener('plain-title-open',mount);
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',mount);
  else mount();
})();
