// Only prepare an X draft. Never include the current URL's query or fragment.
window.blankShareLink = function ({game, area, subject, total, misses, accuracy, time, practice}) {
  const en = document.documentElement.lang === 'en';
  const japan = game === 'japan';
  const title = en ? (japan ? 'Japan' : 'USA') : (japan ? '日本' : '全米');
  const lines = en ? [
    `I cleared the ${title} blank map quiz! 🎉`,
    `${area} · ${subject} · ${total}/${total}`,
    `Mistakes: ${misses} · Accuracy: ${accuracy}%`
  ] : [
    `${title}地図クイズ「白地図で腕試し」クリア！🎉`,
    `${area}・${subject}　${total}/${total}問`,
    `ミス ${misses}回｜正答率 ${accuracy}%`
  ];
  if (!misses) lines.splice(2, 0, en ? 'Perfect round! 🏆' : `🏆 ${total}問連続正解！`);
  if (time) {
    const label = en ? (practice ? 'Practice time' : 'Time') : (practice ? '参考タイム' : 'タイム');
    lines.push(label+' '+time);
  }
  lines.push(en ? '#MapQuiz #Geography' : '#地図クイズ #白地図');
  const intent = new URL('https://x.com/intent/tweet');
  intent.searchParams.set('text', lines.join('\n'));
  intent.searchParams.set('url', `https://sao8-quiz.github.io/${game}${en ? '-en' : ''}/`);
  const link = document.createElement('a');
  link.className = 'blank-share';
  link.href = intent.href;
  link.target = '_blank';
  link.rel = 'noopener noreferrer';
  link.textContent = en ? '𝕏  Post on X' : '𝕏 に投稿する';
  link.style.cssText = 'display:block;text-align:center;background:#101820;color:white;border-radius:10px;padding:10px;margin:8px 0;text-decoration:none;font:700 16px/1.4 system-ui';
  return link;
};
