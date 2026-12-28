// Blank-map practice for the three character-free US, Europe and Asia quizzes.
window.blankPractice = (() => {
  const locales = {
    ja: (us,n) => [
      '苦手のみ','おすすめの練習方法',
      `まずは「${us?'全米':'全地域'}」で${us?'全50州':n===30?'アジアの30か国・地域':'ヨーロッパの49か国'}を最後まで解いてみましょう。3〜5周すると、よく間違える${us?'州':'国'}が見えてきます。`,
      '一番右の「苦手のみ」で集中練習したら、もう一度全問に挑戦！ ミスは前より減りましたか？',
      '各問題の直近10回の正答率が90％未満なら出題します。10回未満は回答済みの分で判定し、未回答は除きます。途中でやめても回答は記録されます。',
      'この範囲には苦手な問題がありません。','閉じる'
    ],
    en: (us,n) => [
      'Weak only','How to practice',
      `Choose All and try all ${n} ${us?'states':n===30?'countries and areas':'countries'}. After three to five rounds, notice which ones you often miss.`,
      'Choose Weak only on the far right to practice them. Then try the full map again. Can you make fewer mistakes?',
      'Practice questions below 90% accuracy over the last 10 attempts per question, or all attempts if fewer. Unanswered questions are excluded. Each answer counts even if you stop early.',
      'No weak questions in this area.','Close'
    ],
    'zh-TW': (us,n) => [
      '只練弱項','建議的練習方法',
      `先答完${us?'全美50州':n===30?'亞洲30個國家和地區':'歐洲49國'}的題目。練習3到5輪，看看哪些地方經常答錯。`,
      '選擇「只練弱項」集中練習，再挑戰全部題目，看看錯誤有沒有減少！',
      '每題只看最近10次作答，正確率低於90%才會出題。不滿10次按實際次數計算，未作答的不計。中途離開也會保留紀錄。',
      '這個範圍沒有需要加強的題目。','關閉'
    ],
    'zh-CN': (us,n) => [
      '只练弱项','推荐的练习方法',
      `先答完${us?'全美50州':n===30?'亚洲30个国家和地区':'欧洲49国'}的题目。练习3到5轮，看看哪些地方经常答错。`,
      '选择“只练弱项”集中练习，再挑战全部题目，看看错误有没有减少！',
      '每题只看最近10次作答，正确率低于90%才会出题。不足10次按实际次数计算，未作答的不计。中途退出也会保留记录。',
      '这个范围没有需要加强的题目。','关闭'
    ],
    ko: (us,n) => [
      '약점만','추천 연습 방법',
      `${us?'미국 50개 주':n===30?'아시아 30개 국가와 지역':'유럽 49개국'} 문제를 끝까지 풀어 보세요. 3~5회 반복하면 자주 틀리는 곳을 알 수 있어요.`,
      '‘약점만’을 눌러 집중적으로 연습한 뒤 전체 문제에 다시 도전하세요. 실수가 줄었나요?',
      '문제별로 최근 10회 정답률이 90% 미만인 문제만 나옵니다. 10회 미만은 실제 답한 횟수로 계산하며 풀지 않은 문제는 제외합니다. 도중에 그만두어도 기록이 남습니다.',
      '이 지역에는 복습할 문제가 없습니다.','닫기'
    ],
    es: (us,n) => [
      'Difíciles','Cómo practicar',
      `Completa el mapa de ${us?'los 50 estados de EE. UU.':n===30?'los 30 países y territorios de Asia':'los 49 países de Europa'} entre 3 y 5 veces para ver dónde te equivocas más.`,
      'Pulsa «Difíciles» para practicar esas preguntas. Vuelve al mapa completo. ¿Cometes menos errores?',
      'Se incluyen preguntas con menos del 90 % de aciertos en los últimos 10 intentos o los que lleves. Se excluyen las preguntas sin responder. Cada respuesta cuenta aunque salgas antes de terminar.',
      'No hay preguntas difíciles en esta zona.','Cerrar'
    ]
  };
  function labels(n) {
    return (locales[document.documentElement.lang] || locales.en)(n===50,n);
  }
  function guide(n) {
    const [,title,first,second,rule]=labels(n);
    return `<h3 class="blank-guide">${title}</h3><p>${first}</p><p>${second}</p><p>${rule}</p>`;
  }
  function create(n,prefs,save) {
    const [label,,,,rule,empty,close]=labels(n);
    const recent=prefs.recent ||= [{},{}];
    return {
      label,rule,
      clearRecords() {
        // Keep the same array for record() and questions() after the reset.
        recent.splice(0,recent.length,{},{});
        prefs.best={};
        prefs.history=[[],[]];
        save();
      },
      record(subject,code,correct) {
        window.quizLanguagePlayed?.();
        const history=recent[subject];
        history[code]=((history[code]||'')+(correct?'1':'0')).slice(-10);
        save();
      },
      questions(subject,areaCodes) {
        return areaCodes.filter(code=>{
          const history=recent[subject][code];
          return history && (history.split('1').length-1)*10 < history.length*9;
        });
      },
      showEmpty() {
        const dialog=document.createElement('dialog');
        dialog.className=prefs.night?'us-sheet us-night':'us-sheet';
        dialog.setAttribute('aria-label',label);
        dialog.innerHTML=`<h2>${label}</h2><p>${empty}</p><p>${rule}</p><button class="done" autofocus>${close}</button>`;
        dialog.querySelector('button').onclick=()=>dialog.close();
        dialog.onclose=()=>dialog.remove();
        document.body.append(dialog);
        dialog.showModal();
      }
    };
  }
  return {guide,create};
})();
