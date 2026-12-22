// Capture the browser prompt before the title screen finishes loading.
(() => {
  const en = document.documentElement.lang === 'en';
  const t = (ja, english) => en ? english : ja;
  const desktop = !(navigator.userAgentData?.mobile || /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent)
    || (/Macintosh/i.test(navigator.userAgent) && navigator.maxTouchPoints > 1));
  const url = new URL('./', location.href).href;
  let installed = matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;
  let pending, refresh;
  if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('./sw.js', {scope:'./', updateViaCache:'none'}).catch(console.warn);
  }
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();
    pending = event;
    refresh?.();
  });
  window.addEventListener('appinstalled', () => {
    installed = true;
    pending = null;
    refresh?.();
  });

  window.setupPlainInstall = panel => {
    const button = panel.querySelector('.pt-ib');
    const status = panel.querySelector('.pt-msg');
    const fallback = panel.querySelector('.pt-fallback');
    const copy = panel.querySelector('.pt-cb');
    const field = panel.querySelector('.pt-url');
    const feedback = panel.querySelector('.pt-feedback');
    const label = copy.textContent;
    field.value = url;
    if (desktop) button.textContent = t('💻 PCにインストール', '💻 Install on this computer');
    refresh = () => {
      button.hidden = installed;
      if (fallback) fallback.hidden = installed || !desktop;
      if (installed) status.textContent = t('インストール済みです。', 'Already installed.');
      else if (pending && status.textContent) status.textContent = t('準備ができました。もう一度押してください。', 'Ready to install. Tap again.');
    };
    refresh();
    button.onclick = async () => {
      if (installed || button.disabled) return;
      const event = pending;
      if (event) {
        pending = null;
        button.disabled = true;
        try {
          await event.prompt();
          const choice = await event.userChoice;
          if (!installed) status.textContent = choice.outcome === 'accepted'
            ? t('インストールをリクエストしました。', 'Installation requested.')
            : t('インストールをキャンセルしました。', 'Installation canceled.');
          return;
        } catch {
          // The browser may have expired the prompt. Show manual steps below.
        } finally {
          button.disabled = false;
        }
      }
      status.textContent = desktop
        ? t('Chrome・Edgeのアドレス欄のインストールアイコン、またはメニューから追加してください。', 'Use the install icon in the address bar or the Chrome or Edge menu.')
        : t('この下の手順でホーム画面に追加してください。', 'Follow the steps below to add the app to your home screen.');
    };
    let timer;
    copy.onclick = async () => {
      clearTimeout(timer);
      copy.textContent = label;
      field.hidden = true;
      let copied = false;
      try {
        await navigator.clipboard.writeText(url);
        copied = true;
      } catch {
        field.hidden = false;
        field.focus();
        field.select();
        field.setSelectionRange(0, url.length);
        try { copied = document.execCommand('copy'); } catch {}
      }
      if (!copied) {
        feedback.textContent = t('表示されたURLを長押ししてコピーしてください。', 'Select and copy the URL shown below.');
        return;
      }
      field.hidden = true;
      copy.textContent = t('✓ URLをコピーしました', '✓ URL copied');
      feedback.textContent = t('SafariまたはChromeのアドレス欄に貼り付けて開いてください。', 'Paste the URL into the address bar of Safari or Chrome.');
      timer = setTimeout(() => { copy.textContent = label; }, 3000);
    };
  };
})();
