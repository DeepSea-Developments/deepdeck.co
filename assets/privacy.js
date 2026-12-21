// Share a single opt-in across the homepage and documentation.
(() => {
  const id = 'G-1WMF7F09F0';
  const storageKey = 'deepdeck.analytics';
  const control = document.querySelector('.dd-privacy');
  if (!control) return;
  let enabled = false;
  try { enabled = localStorage.getItem(storageKey) === 'yes'; } catch {}
  const update = () => {
    control.textContent = enabled ? 'Disable Google Analytics' : 'Allow Google Analytics';
    control.title = 'Optional usage statistics for deepdeck.co';
    window['ga-disable-' + id] = !enabled;
    if (!enabled || location.hostname !== 'deepdeck.co' || window.gtag) return;
    window.dataLayer = window.dataLayer || [];
    window.gtag = function() { window.dataLayer.push(arguments); };
    window.gtag('js',new Date());
    window.gtag('config',id);
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + id;
    document.head.append(script);
  };
  control.onclick = () => {
    enabled = !enabled;
    try { localStorage.setItem(storageKey,enabled ? 'yes' : 'no'); } catch {}
    update();
  };
  update();
})();
