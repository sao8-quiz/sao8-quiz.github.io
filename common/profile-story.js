// Use each title's existing entitlement check and unlock dialog.
function showProfileStory(panel, paid, dialog) {
  const template = document.getElementById('profileStoryText');
  const {more = (window.SAO8_LANG==='en'?'Read more ▽':'続きを読む ▽'), less = (window.SAO8_LANG==='en'?'Show less △':'折りたたむ △'), locked = (window.SAO8_LANG==='en'?'Read more (full version only)':'続きを読む（購入版限定）')} = template.dataset;
  const old = panel.querySelector('.profile-story');
  if (old) old.remove();
  const story = document.createElement(paid ? 'details' : 'button');
  story.className = 'profile-story';
  if (paid) {
    const toggle = document.createElement('summary');
    toggle.textContent = more;
    story.append(toggle, template.content.cloneNode(true));
    story.addEventListener('toggle', () => {
      toggle.textContent = story.open ? less : more;
      panel.scrollTop = story.open
        ? panel.scrollTop + story.getBoundingClientRect().top - panel.getBoundingClientRect().top
        : 0;
    });
    const profile = panel.closest('details');
    if (profile) profile.addEventListener('toggle', () => {
      if (!profile.open) story.open = false;
    });
  } else {
    story.type = 'button';
    story.setAttribute('aria-haspopup', 'dialog');
    story.innerHTML = '<svg width="1em" height="1em" viewBox="0 0 24 24" aria-hidden="true"><path d="M6 11V8a6 6 0 0 1 12 0v3" fill="none" stroke="#ffedb0" stroke-width="3"/><rect x="3" y="10" width="18" height="13" rx="3" fill="#ffcf63"/><path d="M11 17a2.4 2.4 0 1 1 2 0l.6 3h-3.2Z" fill="#452351"/></svg>';
    story.append(' ' + locked);
    story.onclick = () => {
      dialog.querySelector('form').reset();
      dialog.querySelector('[role="status"],[role="alert"]').textContent = '';
      dialog.showModal();
    };
  }
  panel.append(story);
}
