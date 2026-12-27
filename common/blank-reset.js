// Each game supplies its own record cleanup. Keep preferences and other games intact.
window.addBlankReset = (reset, clearRecords) => {
  const labels = {
    ja: ['完全リセット', 'この白地図版の全地域・全モードで、正答率、苦手な問題、タイムアタックのベストタイムや履歴、途中の進捗など、すべての記録を削除します。\n日本語・中国語（簡体字・繁体字）で共有している記録が消えます。\n\nこの操作は元に戻せません。完全リセットしますか？'],
    en: ['Reset all', 'Delete all records for this blank map across all regions and modes, including accuracy, weak questions, best times, time history and progress?\nEnglish, Korean and Spanish share these records.\n\nThis cannot be undone.'],
    'zh-TW': ['完全重設', '確定要刪除這張空白地圖所有地區和模式的全部紀錄嗎？包括正確率、容易答錯的題目、計時挑戰的最佳成績與歷史紀錄，以及目前的進度。\n繁體中文、簡體中文和日文版共用這些紀錄。\n\n刪除後無法復原。'],
    'zh-CN': ['完全重置', '确定要删除这张空白地图所有地区和模式的全部记录吗？包括正确率、易错题、计时挑战的最佳成绩和历史记录，以及当前进度。\n简体中文、繁体中文和日文版共用这些记录。\n\n删除后无法恢复。'],
    ko: ['전체 초기화', '이 백지도의 모든 지역과 모드에서 정답률, 자주 틀린 문제, 타임 어택 최고 기록과 도전 이력, 진행 상황을 포함한 모든 기록을 삭제할까요?\n한국어판, 영어판, 스페인어판이 이 기록을 공유합니다.\n\n삭제한 기록은 복구할 수 없습니다.'],
    es: ['Borrar todo', '¿Quieres borrar todos los registros de este mapa mudo en todas las regiones y modos? Se borrarán el porcentaje de aciertos, las preguntas difíciles, los mejores tiempos, el historial de contrarreloj y el progreso.\nLas versiones en español, inglés y coreano comparten estos registros.\n\nEsta acción no se puede deshacer.']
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
