// Both completion screens use the same highlight, even before the blank map opens.
if (!document.getElementById('blank-retry-style')) {
  const style = document.createElement('style');
  style.id = 'blank-retry-style';
  style.textContent = `
    .round-summary button.again,
    button#restartBtn.restart-btn {
      box-shadow: 0 0 0 3px #f3af32;
    }
    @media (prefers-reduced-motion: no-preference) {
      .round-summary button.again,
      button#restartBtn.restart-btn {
        animation: blank-retry-glow 1.6s ease-in-out infinite;
      }
      @keyframes blank-retry-glow {
        0%, 100% { box-shadow: 0 0 0 1px #ffbb3426, 0 0 0 #ffb52600; }
        50% { box-shadow: 0 0 0 3px #ffbb34, 0 0 12px #ffb526b3; }
      }
    }
  `;
  document.head.append(style);
}

// The blank map is already a modal dialog. Keep the region picker interactive
// inside it while the score is open, without enabling other map controls.
window.showBlankResults = function (map, panel, blockedControls) {
  const grid = map.querySelector('.area-grid');
  const blocked = map.querySelectorAll(blockedControls ||
    ':scope > .exit, :scope > footer, .blank-main > :not(.blank-controls), .blank-controls > :not(.area-grid)'
  );
  blocked.forEach(node => node.inert = true);
  map.append(panel);
  grid.classList.add('choose-next');
  panel.classList.add('round-summary');

  function fit() {
    const rect = grid.getBoundingClientRect();
    // On wide screens the map and the region controls sit side by side.
    const width = document.documentElement.clientWidth;
    const side = rect.left >= 350 && rect.left > width / 2;
    panel.style.inset = side ? '0 ' + (width - rect.left + 8) + 'px 0 0'
                             : '0 0 ' + (map.clientHeight - rect.top + 6) + 'px';
    panel.style.maxHeight = (side ? map.clientHeight - 16 : rect.top - 16) + 'px';
    panel.style.maxWidth = (side ? rect.left - 16 : map.clientWidth - 16) + 'px';
  }
  const observer = new ResizeObserver(fit);
  observer.observe(map);
  observer.observe(grid);
  function cancel(event) {
    event.preventDefault();
    panel.close();
  }
  function escape(event) {
    if (event.key === "Escape") cancel(event);
  }
  map.addEventListener("keydown", escape, true);
  map.addEventListener('cancel', cancel);
  grid.addEventListener('click', closeForRegion, true);
  function closeForRegion(event) {
    if (event.target.closest('[data-area]')) panel.close();
  }
  panel.addEventListener('close', () => {
    observer.disconnect();
    map.removeEventListener('cancel', cancel);
    map.removeEventListener("keydown", escape, true);
    grid.removeEventListener('click', closeForRegion, true);
    grid.classList.remove('choose-next');
    blocked.forEach(node => node.inert = false);
  }, {once:true});
  fit();
  panel.show();
};
