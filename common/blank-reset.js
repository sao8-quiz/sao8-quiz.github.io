// Each game supplies its own record cleanup. Keep preferences and other games intact.
window.addBlankReset = (reset, clearRecords) => {
  const labels = {
    ja: ['完全リセット', 'この白地図版の全地域・全モードで、正答率、苦手な問題、タイムアタックのベストタイムや履歴、途中の進捗など、すべての記録を削除します。\n\nこの操作は元に戻せません。完全リセットしますか？'],
    en: ['Reset all', 'Delete all records for this blank map across all regions and modes, including accuracy, weak questions, best times, time history and progress? This cannot be undone.'],
    'zh-TW': ['完全重設', '確定刪除此空白地圖所有地區和模式的全部紀錄嗎？包含正確率、弱項、最佳時間、計時紀錄和進度。此操作無法復原。'],
    'zh-CN': ['完全重置', '确定删除此空白地图所有地区和模式的全部记录吗？包括正确率、弱项、最佳时间、计时记录和进度。此操作无法撤销。'],
    ko: ['전체 초기화', '이 백지도의 모든 지역과 모드에서 정답률, 취약 문제, 최고 시간, 시간 기록 및 진행 상황을 모두 삭제할까요? 되돌릴 수 없습니다.'],
    es: ['Borrar todo', '¿Borrar todos los registros de este mapa mudo en todas las regiones y modos, incluidos aciertos, preguntas difíciles, mejores tiempos, historial y progreso? No se puede deshacer.']
  };
  const [label, warning] = labels[document.documentElement.lang] || labels.en;
  const button = document.createElement('button');
  button.type = 'button';
  button.textContent = label;
  button.title = warning;
  button.className = 'blank-full-reset';
  button.onclick = () => {
    if (window.confirm(warning)) clearRecords();
  };
  reset.before(button);
};
