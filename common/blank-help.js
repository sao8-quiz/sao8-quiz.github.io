// Use the button names shown on the map, including the localized ordinary reset.
window.blankHelp = () => {
  const text = {
    ja: [
      '言語の切り替え',
      '表紙で言語を切り替えられます。同じブラウザでは、本編と白地図の記録はそれぞれ地図ごとに全言語で共通です。',
      'リセット', '今の範囲を最初からやり直します。正答率、苦手な問題、ベストタイム、タイム履歴は残ります。',
      '完全リセット', 'ピンクのボタンを押して確認画面で承認すると、途中の進捗を含め、この白地図の全地域・全モードの記録が全言語で消えます。元に戻せません。他の地図の記録は残ります。'
    ],
    en: [
      'Switch languages',
      'Choose a language on the title screen. In this browser, each map shares progress across all languages. The main quiz and blank map keep separate records.',
      'Reset', 'Start the selected area over. You keep your accuracy, weak questions, best times and time history.',
      'Reset all', 'Tap the pink button and confirm to erase all records for this blank map across all regions, modes and languages, including your current progress. This cannot be undone. Other maps keep their records.'
    ],
    'zh-TW': [
      '切換語言',
      '可在首頁切換語言。使用同一個瀏覽器時，每張地圖的主測驗與空白地圖分開記錄，各自的紀錄由所有語言版本共用。',
      '重設', '從頭練習目前選擇的範圍。正確率、易錯題、最佳時間和計時紀錄都會保留。',
      '完全重設', '點選粉紅色按鈕並確認後，這張空白地圖所有地區、模式和語言版本的紀錄都會刪除，包括目前的進度。刪除後無法復原，其他地圖的紀錄會保留。'
    ],
    'zh-CN': [
      '切换语言',
      '可在首页切换语言。使用同一个浏览器时，每张地图的主测验与空白地图分别记录，各自的记录由所有语言版本共用。',
      '重设', '从头练习当前选择的范围。正确率、易错题、最佳时间和计时记录都会保留。',
      '完全重置', '点击粉色按钮并确认后，这张空白地图所有地区、模式和语言版本的记录都会删除，包括当前进度。删除后无法恢复，其他地图的记录会保留。'
    ],
    ko: [
      '언어 전환',
      '첫 화면에서 언어를 바꿀 수 있습니다. 같은 브라우저에서는 지도별로 모든 언어 버전이 기록을 공유합니다. 본편과 백지도의 기록은 따로 저장됩니다.',
      '초기화', '선택한 범위를 처음부터 다시 풉니다. 정답률, 자주 틀린 문제, 최고 기록과 시간 기록은 그대로 남습니다.',
      '전체 초기화', '분홍색 버튼을 누르고 확인하면 이 백지도의 모든 지역과 모드에서 진행 상황을 포함한 기록이 모든 언어 버전에서 삭제됩니다. 삭제한 기록은 복구할 수 없습니다. 다른 지도의 기록은 그대로 남습니다.'
    ],
    es: [
      'Cambiar de idioma',
      'Elige el idioma en la pantalla de inicio. En este navegador, cada mapa comparte el progreso entre todos los idiomas. El cuestionario principal y el mapa mudo guardan registros independientes.',
      'Borrar', 'Vuelve a empezar la zona seleccionada. Se conservan el porcentaje de aciertos, las preguntas difíciles, los mejores tiempos y el historial de tiempos.',
      'Borrar todo', 'Pulsa el botón rosa y confirma para borrar todos los registros de este mapa mudo, incluido tu progreso actual, en todas las regiones, modos e idiomas. No se puede deshacer. Los demás mapas conservan sus registros.'
    ]
  };
  const [title,language,reset,keep,full,erase] = text[document.documentElement.lang] || text.en;
  return {
    title,language,
    purchase([ja,en,tw,cn,ko,es]) {
      const messages={
        ja:`${ja}のマルチリンガル版専用の購入コード（6桁）を入力してください。${en==='Asia'?'従来版のコードは使えません。':''}`,
        en:`Enter the 6-digit code for the ${en} Multilingual Edition.${en==='Asia'?' Codes from previous editions do not work.':''}`,
        'zh-TW':`請輸入${tw}多語版專屬的六位數購買碼。${en==='Asia'?'舊版購買碼不適用。':''}`,
        'zh-CN':`请输入${cn}多语言版专用的六位数购买码。${en==='Asia'?'旧版购买码不适用。':''}`,
        ko:`${ko} 다국어판 전용 6자리 구매 코드를 입력하세요.${en==='Asia'?' 이전 버전의 코드는 사용할 수 없습니다.':''}`,
        es:`Introduce el código de 6 dígitos de la edición multilingüe de ${es}.${en==='Asia'?' Los códigos de ediciones anteriores no son válidos.':''}`
      };
      return messages[document.documentElement.lang]||messages.en;
    },
    html: `<div class="blank-reset-help"><p><strong>${reset}</strong><br>${keep}</p><p><strong>${full}</strong><br>${erase}</p></div>`
  };
};
